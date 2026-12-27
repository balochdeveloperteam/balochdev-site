import { Buffer } from 'node:buffer';

const titles = {
  contact: '📩 Contact enquiry', proposal: '📋 Proposal request',
  estimate: '✨ AI estimate', chat: '💬 AI chat',
  comment: '📝 Blog comment', reply: '↩️ Blog reply',
};
const clean = v => String(v ?? '').replace(/[\u0000-\u0008\u000b-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g, '').trim();
const line = v => clean(v).replace(/\s+/g, ' ');
const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const currency = n => '$' + Number(n).toLocaleString('en-US');
const range = (a,b) => [a,b].every(Number.isFinite) ? currency(a) + (a === b ? '' : ' – ' + currency(b)) : '';
export const replyAddress = value => typeof value === 'string' && /^[a-z0-9._%+'-]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(value.trim()) ? value.trim() : '';
export const telegramHandle = value => typeof value === 'string'
  ? value.trim().match(/^(?:@|https?:\/\/t\.me\/)?([a-z][a-z0-9_]{3,31})\/?$/i)?.[1] || ''
  : '';

export function readFiles(files = []) {
  if (!Array.isArray(files) || files.length > 3) throw Error('Attach up to 3 files.');
  let bytes = 0;
  return files.map(f => {
    let name = line(f?.name).replace(/[\\/"<>:|?*]/g, '_');
    const data = f?.base64;
    if (!name || name.length > 120 || typeof data !== 'string' || !data || data.length > 4000000 || data.length % 4) {
      throw Error('Choose a non-empty file. The total limit is 3 MB.');
    }
    const buf = Buffer.from(data, 'base64');
    bytes += buf.length;
    if (bytes > 3000000 || data !== buf.toString('base64')) throw Error('Check your files. The total limit is 3 MB.');
    const magic = buf.subarray(0,12).toString('hex');
    let type;
    if (/\.pdf$/i.test(name) && magic.startsWith('255044462d')) type = 'application/pdf';
    else if (/\.png$/i.test(name) && magic.startsWith('89504e470d0a1a0a')) type = 'image/png';
    else if (/\.jpe?g$/i.test(name) && magic.startsWith('ffd8ff')) type = 'image/jpeg';
    else if (/\.webp$/i.test(name) && /^52494646.{8}57454250/.test(magic)) type = 'image/webp';
    else if (/\.(txt|md|markdown|csv|json|html?|css|jsx?|tsx?|mjs|cjs|xml|ya?ml|log|sql|tsv)$/i.test(name) && !buf.includes(0)) {
      type = 'text/plain';
      if (!/\.txt$/i.test(name)) name += '.txt';
    } else throw Error('Choose a valid PDF, PNG, JPG, WebP or text file.');
    return {name, type, size:buf.length, base64:data};
  });
}

function note(name, text) {
  return { name, type:'text/plain', base64: Buffer.from(text).toString('base64') };
}

export function formatLead(job) {
  const {kind, id, created, report, files = []} = job;
  const title = titles[kind];
  const name = line(job.name) || 'Visitor (name not provided)';
  const ref = job.ticket || 'BD-' + id.slice(0,8).toUpperCase();
  const stamp = created.slice(0,16).replace('T',' ') + ' UTC';
  const docs = [...files];
  const rows = [];
  function field(icon, label, value, block=false) {
    const text = block ? clean(value) : line(value);
    if (text) rows.push({icon,label,text,block});
  }
  field('👤','Name',name);
  field('📧','Email',job.email);
  field('📞','Phone',job.phone);
  const handle = telegramHandle(job.telegram);
  if (handle) field('✈️','Telegram','https://t.me/'+handle);
  field('🏢','Company',job.company);
  field('🔗','Article',job.article);
  field('🛠','Project',job.projectType || report?.meta?.projectType);
  field('💰','Budget',job.budget);
  field('🗓','Timeline',job.timeline);
  field('🗒',({chat:'Question',estimate:'Brief',proposal:'Brief',comment:'Comment',reply:'Reply'})[kind] || 'Message', job.message,true);
  field('📌','Details',job.details,true);
  field('🤖','AI reply',job.answer,true);
  field('⚠️','Needs follow-up',job.issue,true);
  if (report) {
    const t = report.totals || {};
    field('✨','Estimate', report.meta?.projectTitle);
    if (t.high) field('💵','One-time USD',range(t.low,t.high));
    if (t.monthlyHigh) field('🔁','Monthly USD',range(t.monthlyLow,t.monthlyHigh));
    if (t.requiresCall) field('📞','Pricing','Scoping call required');
    field('⏱','Delivery estimate',report.timeframe?.label);
    field('📄','AI summary',report.summary,true);
    field('🤖','Model',job.model);
  }
  if (files.length) field('📎','Uploads',files.map(f=>f.name).join(' • '));
  const body = rows.map(r=>r.label + (r.block ? '\n' : ' · ') + r.text).join('\n\n');
  const text = ['BalochDev · '+title,body,ref+' · '+stamp].join('\n\n');
  if (report) {
    const breakdown = (report.lineItems || []).map(item =>
      '• '+item.label+'  ·  '+(item.requiresCall ? 'Scoping call required' : range(item.low,item.high))+
      (item.billing === 'monthly' ? ' per month' : ''));
    const advice = (report.recommendations || []).map(r=>r.title+'\n'+r.detail);
    docs.push(note(ref+'-estimate.txt', [
      text, 'SCOPE & PRICING (USD)', ...breakdown, report.totals?.notes,
      report.market?.audience, report.market?.sizeNote, report.market?.monetization,
      ...advice, report.nextStep?.title, report.nextStep?.detail,
    ].filter(Boolean).join('\n\n')));
  }
  const html = ['<b>BalochDev  ·  '+title+'</b>\n'];
  let clipped = false;
  const compact = text.length > 3600;
  for (const {icon,label,text:value,block} of rows) {
    const max = !compact ? Infinity : block ? 340 : 112;
    const short = value.length > max ? Array.from(value).slice(0,max/2).join('') + '…' : value;
    if (short !== value) clipped = true;
    let display = escape(short);
    if (label === 'Email' && replyAddress(job.email)) {
      display = '<a href="mailto:'+escape(job.email.trim())+'">'+escape(job.email.trim())+'</a>';
    }
    if (label === 'Telegram') display = '<a href="https://t.me/'+handle+'">@'+handle+'</a>';
    html.push((block ? '\n' : '')+icon+' <b>'+label+'</b>'+(block ? '\n<blockquote>'+display+'</blockquote>' : '  '+display));
  }
  if (clipped && !report) docs.push(note(ref+'-full-message.txt',text));
  if (docs.length) html.push('\n📎 <b>'+docs.length+' document'+(docs.length===1?'':'s')+'</b> below'+(clipped?' · full text included':''));
  html.push('\n<code>'+ref+'</code>  ·  <i>'+stamp+'</i>');
  return { text, telegram:html.join('\n'), docs, ref,
    subject:['BalochDev',title,name.slice(0,80),ref].join(' · ') };
}
