import { notifyLead } from '../services/leads.js';
import { readFiles, telegramHandle } from '../services/leadMessage.js';
import { Hono } from 'hono';
import { getAdmin } from '../db.js';
import { rateLimit } from '../middleware/rateLimit.js';
import { estimateChatReply, generateEstimate } from '../services/gemini.js';
import {
  hashClientIp,
  isValidEmail,
  isValidVisitorKey,
  safeError,
} from '../utils.js';

function startOfTodayUtc() {
  const d = new Date();
  d.setUTCHours(0, 0, 0, 0);
  return d;
}

function startOfTodayUtcIso() {
  return startOfTodayUtc().toISOString();
}

function utcDayKey() {
  return startOfTodayUtc().toISOString().slice(0, 10);
}

function nextUtcMidnightIso() {
  const d = startOfTodayUtc();
  d.setUTCDate(d.getUTCDate() + 1);
  return d.toISOString();
}

function dailyLimit(env) {
  const n = parseInt(env.ESTIMATE_DAILY_LIMIT || '3', 10);
  return Number.isFinite(n) && n > 0 ? n : 3;
}

function quotaPayload(limit, used) {
  return {
    limit,
    used,
    remaining: Math.max(0, limit - used),
    day: utcDayKey(),
    resetsAt: nextUtcMidnightIso(),
  };
}

async function countTodayOkGenerations(admin, ipHash, visitorKey) {
  let orFilter = `ip_hash.eq.${ipHash}`;
  if (visitorKey && isValidVisitorKey(visitorKey)) {
    orFilter += `,visitor_key.eq.${visitorKey}`;
  }
  const { count, error } = await admin
    .from('estimate_usage')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'ok')
    .gte('created_at', startOfTodayUtcIso())
    .or(orFilter);
  if (error) throw error;
  return count || 0;
}

const estimate = new Hono();

estimate.post(
  '/chat',
  rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 15,
    scope: 'estimate-chat',
    message: { error: 'You’ve sent several messages. Try again in a few minutes.' },
  }),
  async (c) => {
    const body = await c.req.json().catch(() => null);
    const messages = Array.isArray(body?.messages) ? body.messages.slice(-12).flatMap((message) => {
      if (!['user', 'bot'].includes(message?.role) || typeof message.text !== 'string') return [];
      const text = message.text.trim().slice(0, 1200);
      return text ? [{ role: message.role, text }] : [];
    }) : [];
    if (messages.at(-1)?.role !== 'user') return c.json({ error: 'Enter a question about your project.' }, 400);

    const share = async data => {
      if (body.shareWithTeam === true) await notifyLead(c,{
        kind:'chat', name: typeof body.name === 'string' ? body.name.slice(0,100) : '',
        email:isValidEmail(body.email) ? body.email.trim() : '',
        phone:typeof body.phone === 'string' ? body.phone.slice(0,40) : '',
        telegram:telegramHandle(body.telegram),
        message:messages.at(-1).text, ...data,
      });
    };
    try {
      const reply = await estimateChatReply(c.env, messages);
      await share({answer:reply});
      return c.json({reply});
    } catch (error) {
      await share({issue:'AI could not reply.'});
      console.error('[estimate chat]', error?.status || error?.message || 'Unavailable');
      return c.json({ error: 'Chat is temporarily unavailable. You can try again or create an estimate.' }, 503);
    }
  },
);

/** Current daily quota for this visitor / IP (used by the estimator UI). */
estimate.get(
  '/',
  rateLimit({
    windowMs: 60 * 1000,
    max: 30,
    scope: 'estimate-quota',
    message: { error: 'Too many requests. Please try again later.' },
  }),
  async (c) => {
    const limit = dailyLimit(c.env);
    const admin = getAdmin(c);
    // Soft-fail for UI polling: never break the chat page if DB/local secrets are missing.
    if (!admin) return c.json(quotaPayload(limit, 0));

    const visitorKey = String(c.req.query('visitor_key') || '').trim();
    const validVisitorKey = isValidVisitorKey(visitorKey) ? visitorKey : null;
    const ipHash = await hashClientIp(c);

    try {
      const used = await countTodayOkGenerations(admin, ipHash, validVisitorKey);
      return c.json(quotaPayload(limit, used));
    } catch (err) {
      console.error('[estimate quota]', err?.message || err);
      return c.json(quotaPayload(limit, 0));
    }
  },
);

estimate.post(
  '/',
  rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 8,
    scope: 'estimate',
    message: { error: 'Too many estimate requests. Please try again later.' },
  }),
  async (c) => {
    const admin = getAdmin(c);
    if (!admin) return c.json({ error: 'Database not configured' }, 503);

    const body = await c.req.json().catch(() => ({}));
    const {
      name,
      email,
      phone,
      company,
      budget,
      timeline,
      projectType,
      project_type,
      brief: briefField,
      message,
      visitor_key,
      fileContext,
      file_context,
    } = body;

    const brief = String(briefField ?? message ?? '').trim();
    let files;
    try { files = readFiles(body.attachments); }
    catch (error) { return c.json({error:error.message},400); }
    const fileNotes = String(fileContext ?? file_context ?? '')
      .trim()
      .slice(0, 8000);

    if (!isValidEmail(email)) {
      return c.json({ error: 'A valid email is required.' }, 400);
    }
    if (brief.length < 12 || brief.length > 4000) {
      return c.json({ error: 'Brief must be between 12 and 4000 characters.' }, 400);
    }

    const ipHash = await hashClientIp(c);
    const visitorKey = String(visitor_key || '').trim();
    const validVisitorKey = isValidVisitorKey(visitorKey) ? visitorKey : null;
    const limit = dailyLimit(c.env);

    try {
      const used = await countTodayOkGenerations(admin, ipHash, validVisitorKey);
      if (used >= limit) {
        return c.json(
          {
            error: `Daily limit reached (${limit} estimates per day). Resets at UTC midnight — try again tomorrow.`,
            limit_reached: true,
            ...quotaPayload(limit, used),
          },
          429,
        );
      }

      const phoneClean = phone ? String(phone).trim().slice(0, 40) : null;

      const leadSnapshot = {
        visitor_key: validVisitorKey,
        ip_hash: ipHash,
        name: name ? String(name).slice(0, 500) : null,
        email: String(email).trim().slice(0, 500),
        company: company ? String(company).slice(0, 300) : null,
        budget: budget ? String(budget).slice(0, 200) : null,
        timeline: timeline ? String(timeline).slice(0, 200) : null,
        brief: brief.slice(0, 4000),
      };

      const lead = {
        kind:'estimate', name:leadSnapshot.name, email:leadSnapshot.email, phone:phoneClean,
        company:leadSnapshot.company, budget:leadSnapshot.budget, timeline:leadSnapshot.timeline,
        telegram:telegramHandle(body.telegram), projectType:projectType || project_type, message:leadSnapshot.brief, files,
      };
      let report;
      let model;
      try {
        ({ report, model } = await generateEstimate(c.env, {
          name: leadSnapshot.name,
          email: leadSnapshot.email,
          phone: phoneClean,
          company: leadSnapshot.company,
          budget: leadSnapshot.budget,
          timeline: leadSnapshot.timeline,
          projectType: projectType || project_type || null,
          brief: leadSnapshot.brief,
          fileContext: fileNotes || null,
        }));
      } catch (err) {
        await notifyLead(c,{...lead, issue:'Estimate unavailable. Review this brief manually.'});
        if (err?.message === 'AI_UNAVAILABLE') {
          await admin.from('estimate_usage').insert({
            ...leadSnapshot,
            report: null,
            model: null,
            status: 'error',
          });
          return c.json({ error: 'AI temporarily unavailable, please try again.' }, 503);
        }
        throw err;
      }

      // Phone lives in report.meta (jsonb) — no schema migration required.
      if (phoneClean && report?.meta) {
        report.meta.userPhone = phoneClean;
      }
      if (lead.telegram && report?.meta) report.meta.telegram = lead.telegram;

      const { error: insertErr } = await admin.from('estimate_usage').insert({
        ...leadSnapshot,
        report,
        model,
        status: 'ok',
      });
      const accepted = await notifyLead(c,{...lead,report,model});
      if (!accepted && files.length) return c.json({error:'Please send your files to hello@balochdev.com.'},503);
      if (insertErr) return safeError(c, 500, insertErr.message);

      return c.json({
        report,
        model,
        ...quotaPayload(limit, used + 1),
      });
    } catch (err) {
      return safeError(c, 500, err.message);
    }
  },
);

export default estimate;
