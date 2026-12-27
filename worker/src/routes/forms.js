import { notifyLead } from '../services/leads.js';
import { readFiles } from '../services/leadMessage.js';
import { Hono } from 'hono';
import { getAdmin } from '../db.js';
import { rateLimit } from '../middleware/rateLimit.js';
import {
  appendGoogleSheetRow,
  sheetRowFromPayload,
} from '../services/notify.js';
import { clientIp, safeError, isValidEmail } from '../utils.js';

async function handleFormPayload(c, form_type, body) {
  const admin = getAdmin(c);
  const {
    name,
    email,
    phone,
    company,
    message,
    budget,
    timeline,
    details, attachments, projectType,
    form_type: _formTypeIgnored,
    website, // honeypot
    ...rest
  } = body || {};

  // Silent reject for bots
  if (website) return c.json({ ok: true });

  if (typeof name !== 'string' || !name.trim() || !isValidEmail(email) || typeof message !== 'string' || !message.trim() || message.length > 15000) {
    return c.json({ error: 'name, email, and message are required' }, 400);
  }

  if (!admin) return c.json({error:'Could not save submission'},503);
  let files;
  try { files = readFiles(attachments); }
  catch (error) { return c.json({error:error.message},400); }
  const id = crypto.randomUUID();
  const ticket = 'BD-'+id.replaceAll('-','').slice(0,12).toUpperCase();
  const meta = { ...rest, ticket };
  if (projectType) meta.projectType = String(projectType).slice(0,300);
  if (files.length) meta.files = files.map(({name,type,size})=>({name,type,size}));
  if (budget) meta.budget = budget;
  if (timeline) meta.timeline = timeline;
  if (details) meta.details = details;

  const payload = {
    form_type,
    name: String(name).slice(0, 500),
    email: String(email).slice(0, 500),
    phone: phone ? String(phone).slice(0, 100) : null,
    company: company ? String(company).slice(0, 300) : null,
    message: String(message).slice(0, 15000),
    meta,
    client_ip: clientIp(c),
  };

  const { error } = await admin.from('form_submissions').insert(payload);
  if (error) return safeError(c, 500, error.message, 'Could not save submission');
  const queued = await notifyLead(c,{
    id, ticket, kind:form_type, name:payload.name, email:email.trim(), phone:payload.phone, company:payload.company,
    telegram:meta.telegram, message:payload.message, projectType:meta.projectType || meta.project_type || meta.shape,
    budget, timeline, details:typeof details === 'object' && details ? Object.entries(details).map(([k,v])=>k+' · '+String(v)).join('\n') : details, files,
  });
  if (!queued && files.length) return c.json({error:'Message saved. Please email the files to hello@balochdev.com.'},503);
  const sheet = await appendGoogleSheetRow(c.env, sheetRowFromPayload(payload));

  return c.json({
    ok: true,
    ticket,
    notifications: queued ? 'accepted' : 'failed',
    sheets: sheet.skipped ? 'disabled' : sheet.ok ? 'appended' : 'failed',
  });
}

const formLimiter = rateLimit({
  windowMs: 10 * 60 * 1000,
  max: 5,
  scope: 'form',
  message: { error: 'Too many submissions. Please try again later.' },
});

const forms = new Hono();

forms.post('/submit', formLimiter, async (c) => {
  const body = await c.req.json().catch(() => ({}));
  const form_type = body?.form_type || 'contact';
  if (!['contact', 'proposal', 'estimate'].includes(form_type)) {
    return c.json({ error: 'Invalid form_type' }, 400);
  }
  return handleFormPayload(c, form_type, body);
});

// Backward-compatible alias mounted directly on /api/contact in index.js
export async function legacyContactHandler(c) {
  const body = await c.req.json().catch(() => ({}));
  return handleFormPayload(c, 'contact', body);
}

export { formLimiter };
export default forms;
