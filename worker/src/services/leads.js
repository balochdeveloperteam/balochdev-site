import { Buffer } from 'node:buffer';
import { formatLead } from './leadMessage.js';
import { getAdmin } from '../db.js';

const destination = 'balochdeveloperteam505@gmail.com';
const bucket = 'lead-notifications';

async function telegram(env, method, body) {
  const res = await fetch('https://api.telegram.org/bot'+env.TELEGRAM_BOT_TOKEN+'/'+method, {
    method:'POST', body, signal:AbortSignal.timeout(8000),
  });
  const result = await res.json();
  if (!res.ok || !result.ok || !result.result?.message_id) throw Error('Telegram '+res.status);
  return result.result.message_id;
}

async function save(store, job) {
  const {error} = await store.upload('pending/'+job.id+'.json', Buffer.from(JSON.stringify(job)),
    {contentType:'application/json',upsert:true,cacheControl:'0'});
  if (error) throw Error('Queue write failed');
}

export async function deliver(env, store, job) {
  const {subject,text,telegram:html,docs,ref} = formatLead(job);
  const path = 'pending/'+job.id+'.json';
  job.attempts++;
  const checkpoint = async () => {
    if (store) await save(store,job);
  };
  if (!job.emailSent) {
    try {
      await env.LEAD_EMAIL.send({
        from:{email:'hello@balochdev.com',name:'BalochDev Website'},
        to:destination, subject,text,
        ...(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(job.email || '') ? {replyTo:job.email} : {}),
        attachments:docs.map(f=>({filename:f.name,content:Buffer.from(f.base64,'base64'),type:f.type,disposition:'attachment'})),
      });
      job.emailSent = true;
    } catch (e) {
      console.warn('[leads] email failed',ref,e.name, String(e.code||'').slice(0,40));
    }
    await checkpoint();
  }
  try {
    if (!job.messageId) {
      job.messageId = await telegram(env,'sendMessage',new URLSearchParams({
        chat_id:env.TELEGRAM_CHAT_ID, text:html, parse_mode:'HTML',disable_web_page_preview:'true',
      }));
      await checkpoint();
    }
    while (job.sent < docs.length) {
      const file = docs[job.sent];
      const data = new FormData();
      data.set('chat_id',env.TELEGRAM_CHAT_ID);
      data.set('document',new Blob([Buffer.from(file.base64,'base64')],{type:file.type}),file.name);
      data.set('caption','📎 '+ref+' · '+(job.sent+1)+' of '+docs.length+' · '+file.name);
      data.set('reply_parameters',JSON.stringify({message_id:job.messageId,allow_sending_without_reply:true}));
      await new Promise(resolve=>setTimeout(resolve,1050));
      await telegram(env,'sendDocument',data);
      job.sent++;
      await checkpoint();
    }
  } catch (e) {
    console.warn('[leads] telegram failed',ref,/^Telegram \d+$/.test(e.message) ? e.message : e.name);
  }
  const done = Boolean(job.emailSent && job.messageId && job.sent === docs.length);
  console.log('[leads]',ref,'email',!!job.emailSent,'telegram',!!job.messageId,'documents',job.sent,'of',docs.length);
  if (store) {
    if (done) {
      const {error} = await store.remove([path]);
      if (error) console.warn('[leads] cleanup failed',ref);
    } else {
      await checkpoint();
      if (job.attempts >= 6) {
        const {error} = await store.move(path,'failed/'+job.id+'.json');
        console.error('[leads] manual follow-up required',ref,error?'pending':'failed');
      }
    }
  }
  return done;
}

export async function notifyLead(c, data) {
  const job = {...data,id:crypto.randomUUID(),created:new Date().toISOString(),attempts:0,sent:0};
  const store = getAdmin(c)?.storage.from(bucket);
  try {
    await save(store,job);
  } catch {
    console.error('[leads] queue unavailable',job.id);
    return deliver(c.env,null,job);
  }
  c.executionCtx.waitUntil(deliver(c.env,store,job).catch(()=>console.error('[leads] retry pending',job.id)));
  return true;
}

export async function retryLeads(event, env) {
  const store = getAdmin({env}).storage.from(bucket);
  const {data,error} = await store.list('pending',{limit:3,sortBy:{column:'updated_at',order:'asc'}});
  if (error) throw Error('Cannot read notification queue');
  for (const item of data) {
    if (!/^[a-f0-9-]{36}\.json$/.test(item.name) || Date.now()-Date.parse(item.updated_at)<120000) continue;
    try {
      const res = await store.download('pending/'+item.name);
      const job = JSON.parse(await res.data.text());
      if (job.id+'.json' !== item.name) throw Error('Invalid job');
      await deliver(env,store,job);
    } catch {
      console.error('[leads] retry failed',item.name);
    }
  }
}
