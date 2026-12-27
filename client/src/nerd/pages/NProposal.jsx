import Ticket from '../components/Ticket';
import LeadAttachments, { readLeadFiles, filePayload } from '../components/LeadAttachments';
import { track } from '../lib/analytics';
import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import Seo from '../seo/Seo';
import { STATIC_PUBLIC_PAGES_SEO } from '../seo/staticPublicPagesSeo.js';
import { capDescription, metaTitleFromPublicBrief } from '../seo/seoFromData';
import { apiUrl } from '../../lib/api';

const PROPOSAL_SEO = STATIC_PUBLIC_PAGES_SEO['/proposal'];

const inputStyle = {
  padding: '0.85rem 1rem',
  borderRadius: 10,
  border: '1px solid var(--ndx-border)',
  background: 'var(--ndx-surface)',
  color: 'var(--ndx-text)',
  fontFamily: 'var(--ndx-font-sans)',
};

export default function NProposal() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [err, setErr] = useState(null);

  const seoTitle = useMemo(() => metaTitleFromPublicBrief(PROPOSAL_SEO.metaTitle), []);

  const seoDescription = useMemo(() => capDescription(PROPOSAL_SEO.metaDescription), []);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (busy) return;
    setBusy(true);
    setErr(null);
    const fd = new FormData(e.target);
    try {
      const res = await fetch(apiUrl('/api/forms/submit'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_type: 'proposal',
          name: fd.get('name'),
          attachments: filePayload(await readLeadFiles(fd.getAll('attachments'))),
          email: fd.get('email'),
          phone: fd.get('phone'),
          telegram: fd.get('telegram'),
          company: fd.get('company'),
          message: fd.get('message'),
          budget: fd.get('budget'),
          timeline: fd.get('timeline'),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data?.ok !== true) {
        setErr(data?.error || 'We could not confirm submission. Please try again.');
        return;
      }
      setSent(data.ticket || true);
      track('generate_lead', 'proposal');
    } catch (error) {
      setErr(error instanceof TypeError ? 'Network error — try again or email team@balochdev.com' : error.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        canonicalPath={PROPOSAL_SEO.canonicalPath}
        noindex
      />
      <section className="ndx-section" style={{ paddingTop: '3rem' }}>
      <div className="ndx-container" style={{ maxWidth: '640px' }}>
        <p className="ndx-eyebrow">Proposal</p>
        <h1 className="ndx-h1">
          Send a <em>project brief</em>.
        </h1>
        <p className="ndx-lead">
          Describe outcomes, constraints, and links — we&apos;ll respond with clarifications or a scoping path. Partner work on
          Balochi language &amp; culture is especially welcome.
        </p>

        {!sent ? (
          <form onSubmit={onSubmit} style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {err ? (
              <p role="alert" style={{ color: '#fecaca', fontSize: '0.9rem' }}>
                {err}
              </p>
            ) : null}
            <input name="name" required placeholder="Your name" style={inputStyle} />
            <input name="email" type="email" required placeholder="Email" style={inputStyle} />
            <input name="phone" type="tel" autoComplete="tel" placeholder="Phone / WhatsApp with country code (optional)" style={inputStyle} />
            <input name="telegram" placeholder="Telegram @username (optional)" pattern="@?[a-zA-Z][a-zA-Z0-9_]{3,31}" title="Enter your Telegram username, e.g. @username" style={inputStyle} />
            <input name="company" placeholder="Organisation (optional)" style={inputStyle} />
            <input name="budget" placeholder="Budget or funding stage (optional)" style={inputStyle} />
            <input name="timeline" placeholder="Ideal launch window (optional)" style={inputStyle} />
            <textarea
              name="message"
              required
              rows={8}
              placeholder="Problem statement, users, must-haves, links to references or docs…"
              style={{ ...inputStyle, resize: 'vertical', minHeight: '180px' }}
            />
            <LeadAttachments />
            <button disabled={busy} type="submit" className="ndx-btn ndx-btn-primary">
              Submit proposal
            </button>
            <p style={{ fontSize: '0.8125rem', color: 'var(--ndx-dim)' }}>
              No payment is taken. Save the ticket number after you submit.
            </p>
          </form>
        ) : (
          <>
            <Ticket value={sent}/>
            <p className="ndx-lead" style={{ marginTop: '2rem' }}>
              Received. A project lead will reach out shortly. For urgent support:{' '}
              <a href="mailto:support@balochdev.com" style={{ color: 'var(--ndx-accent)' }}>
                support@balochdev.com
              </a>
              .
            </p>
            <Link to="/services/" className="ndx-btn" style={{ marginTop: '1rem' }}>
              Explore services
            </Link>
          </>
        )}
      </div>
    </section>
    </>
  );
}
