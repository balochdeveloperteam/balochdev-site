import test from 'node:test';
import assert from 'node:assert/strict';
import { readFiles, formatLead } from '../src/services/leadMessage.js';
import { deliver } from '../src/services/leads.js';
import app from '../src/index.js';

const sample = {id:'12345678-0000',created:'2026-12-27T00:00:00Z',name:'A & B',email:'qa@example.com',
  message:'Please help <b>us</b>',budget:'$2k',timeline:'2 months',projectType:'Web',kind:'contact',attempts:0,sent:0};
const file = {name:'brief.md',base64:Buffer.from('test').toString('base64')};

test('separate titles, human readable data, escaped fields and no internal identifiers',()=>{
  const titles = new Set();
  for (const kind of ['contact','proposal','chat','comment','reply','estimate']) {
    const {telegram} = formatLead({...sample,kind,client_ip:'private-ip',visitor_key:'private-id'});
    titles.add(telegram.split('\n')[0]);
    assert.match(telegram,/A &amp; B/);
    assert.match(telegram,/&lt;b&gt;us/);
    assert.doesNotMatch(telegram,/private-ip|private-id|undefined|null|Meta:/);
    assert.match(telegram,/BD-12345678/);
  }
  assert.equal(titles.size,6);
  assert.match(formatLead({...sample,name:''}).telegram,/name not provided/);
});
test('long messages keep full text in attachment and email',()=>{
  const message = '💡'.repeat(7000)+'final';
  const alert = formatLead({...sample,message});
  assert.ok(alert.telegram.length < 4096);
  assert.ok(alert.text.includes(message));
  assert.ok(Buffer.from(alert.docs[0].base64,'base64').toString().includes(message));
});
test('reject invalid and oversized files, convert code to plain text',()=>{
  assert.equal(readFiles([file])[0].name,'brief.md.txt');
  assert.throws(()=>readFiles([file,file,file,file]));
  assert.throws(()=>readFiles([{...file,name:'file.png'}]));
  assert.throws(()=>readFiles([{...file,base64:'!###'}]));
  assert.throws(()=>readFiles([{...file,base64:'A'.repeat(4000004)}]));
});
test('AI estimate separates budget, one-time, monthly, and readable report',()=>{
  const report={totals:{low:500,high:1000,monthlyLow:20,monthlyHigh:50},
    lineItems:[{label:'Hosting',billing:'monthly',low:20,high:50}],summary:'Web project'};
  const alert = formatLead({...sample,kind:'estimate',report});
  for (const s of ['$2k','$500 – $1,000','$20 – $50','Web project']) assert.ok(alert.telegram.includes(s));
  assert.match(Buffer.from(alert.docs[0].base64,'base64').toString(),/Hosting.*per month/);
});
test('retry only unfinished documents, scoped recipient and reply address',async t=>{
  let emails=0,alerts=0,files=0;
  const job = {...sample,files:readFiles([file])};
  const env = {LEAD_EMAIL:{send: async mail=>{
    emails++;
    assert.equal(mail.replyTo,sample.email);
    assert.equal(mail.to,'balochdeveloperteam505@gmail.com');
    assert.equal(mail.attachments[0].content.toString(),'test');
  }}};
  t.mock.method(globalThis,'fetch',async(url,{body})=>{
    if(url.endsWith('/sendMessage')) alerts++;
    else {
      assert.equal(JSON.parse(body.get('reply_parameters')).message_id,12);
      if(++files===1) return Response.json({ok:false},{status:429});
    }
    return Response.json({ok:true,result:{message_id:12}});
  });
  assert.equal(await deliver(env,null,job),false);
  assert.equal(await deliver(env,null,job),true);
  assert.deepEqual([emails,alerts,files],[1,1,2]);
});
test('legacy contact never reports success when storage is unconfigured',async()=>{
  const r=await app.fetch(new Request('https://example.com/api/contact',{method:'POST',body:JSON.stringify(sample)}),{});
  assert.equal(r.status,503);
});

test('blog comment and reply notify privately without exposing the email in the response',async t=>{
  const sent=[], messages=[], pending=[];
  const env = {
    SUPABASE_URL:'https://test.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'fake',
    LEAD_EMAIL:{send:async m=>sent.push(m)},
    TELEGRAM_BOT_TOKEN:'test',TELEGRAM_CHAT_ID:'test',
  };
  t.mock.method(globalThis,'fetch',async(input,opts)=>{
    const u = String(input.url||input);
    if(u.includes('/rest/v1/blog_posts')) return Response.json([{id:'post'}]);
    if(u.includes('/rest/v1/blog_comments')) {
      if(opts.method==='POST') return Response.json({id:'c',author_name:'Tester',content:'Sample comment'});
      return Response.json(u.includes('parent_id') ? [{id:'parent',parent_id:null}] : []);
    }
    if(u.includes('/storage/v1/')) return Response.json({});
    if(u.includes('/sendMessage')) {
      messages.push(opts.body.get('text'));
      return Response.json({ok:true,result:{message_id:1}});
    }
    throw Error('Unexpected request');
  });
  for (const parent_id of [null,'parent']) {
    const body = {author_name:'Tester',author_email:'tester@example.com',content:'Sample comment',parent_id};
    const res = await app.fetch(new Request('https://example.com/api/blog/sample/comments',
      {method:'POST',body:JSON.stringify(body)}),env,{waitUntil:p=>pending.push(p)});
    assert.equal(res.status,201);
    assert.ok(!(await res.text()).includes(body.author_email));
    await Promise.all(pending);
  }
  assert.equal(sent.length,2);
  assert.match(messages[0],/Blog comment/);
  assert.match(messages[1],/Blog reply/);
  assert.match(messages[1],/tester@example.com/);
  assert.match(messages[1],/balochdev.com\/blog\/sample\//);
});

test('contact actions use supplied addresses and never infer usernames from phones',()=>{
  const phone='+1 202 555 0146';
  const alert=formatLead({...sample,phone,telegram:'@sample_user'});
  assert.match(alert.telegram,/href="mailto:qa@example.com"/);
  assert.match(alert.telegram,/href="https:\/\/t.me\/sample_user"/);
  assert.ok(alert.text.includes(phone));
  assert.ok(alert.telegram.includes(phone));
  assert.ok(alert.text.includes('https://t.me/sample_user'));
  assert.doesNotMatch(formatLead({...sample,phone}).telegram,/t\.me\//);
  assert.doesNotMatch(formatLead({...sample,telegram:'bad" URL',email:'unsafe"@example.com'}).telegram,/href=/);
});

test('a ticket is shared by the client, the saved record, private chat and email',async t=>{
  const pending=[], saved=[], alerts=[], emails=[];
  const env = {
    SUPABASE_URL:'https://test.supabase.co',SUPABASE_SERVICE_ROLE_KEY:'fake',
    LEAD_EMAIL:{send:async m=>emails.push(m)},TELEGRAM_BOT_TOKEN:'test',TELEGRAM_CHAT_ID:'test',
  };
  t.mock.method(globalThis,'fetch',async(input,opts)=>{
    const u=String(input.url||input);
    if(u.includes('/rest/v1/form_submissions')) {
      saved.push(JSON.parse(opts.body));return Response.json({});
    }
    if(u.includes('/storage/v1/'))return Response.json({});
    if(u.includes('/sendMessage')){
      alerts.push(opts.body.get('text'));return Response.json({ok:true,result:{message_id:4}});
    }
    throw Error('Unexpected request');
  });
  for (const form_type of ['proposal','contact']) {
    const body={form_type,name:'Tester',email:'qa@example.com',phone:'+1 202 555 0146',message:'Test only',projectType:'Business app from $1,400',ticket:'override'};
    const res=await app.fetch(new Request('https://example.com/api/forms/submit',{method:'POST',body:JSON.stringify(body)}),env,{waitUntil:p=>pending.push(p)});
    await Promise.all(pending);
    assert.equal(res.status,200);
    const {ticket}=await res.json();
    assert.match(ticket,/^BD-[A-F0-9]{12}$/);
    assert.equal(ticket,saved.at(-1).meta.ticket);
    assert.ok(emails.at(-1).subject.includes(ticket));
    assert.ok(alerts.at(-1).includes(ticket));
    assert.ok(alerts.at(-1).includes(body.projectType));
  }
  assert.notEqual(saved[0].meta.ticket,saved[1].meta.ticket);
});
