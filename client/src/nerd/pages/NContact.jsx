import { specialties } from '../data/specialties.mjs';
import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { FaWhatsapp, FaTelegramPlane } from 'react-icons/fa';
import { TbCalendar, TbMail, TbPaperclip, TbArrowUpRight } from 'react-icons/tb';

import { plans } from '../components/Offer';
import { solutionBySlug } from '../data/solutions.mjs';
import Ticket from '../components/Ticket';
import { acceptedFiles, readLeadFiles, filePayload } from '../components/LeadAttachments';
import BookCallButton from '../components/bookCall/BookCallButton';
import Seo from '../seo/Seo';
import { WHATSAPP_CHAT_URL } from '../lib/socialLinks';
import { track } from '../lib/analytics';
import { apiUrl } from '../../lib/api';
import './contact15.css';

const EMAIL = 'team@balochdev.com';
const options = [
  ['shape', 'Project type', ['Website', 'Mobile app', 'Desktop app', 'Business software', 'AI or automation', 'Design', 'Other']],
  ['budget', 'Budget in USD', ['$200–$1,399', '$1,400–$2,199', '$2,200–$4,999', '$5,000–$24,999', '$25,000 or more']],
  ['timeline', 'When do you need it?', ['As soon as possible', 'Within a month', 'In 1–3 months', 'In 3–6 months', 'Just planning']],
];

export default function NContact({ proposal = false }) {
  const kind = proposal ? 'proposal' : 'contact';
  const [params] = useSearchParams();
  const plan = plans.find((_, i) => String(i) === params.get('plan'));
  const key = params.get('service');
  const service = solutionBySlug[key]?.title ?? specialties[key]?.title;
  const selected = plan ? plan[0] + ' from ' + plan[1] : service;
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function onSubmit(event) {
    event.preventDefault();
    if (busy) return;
    const fd = new FormData(event.currentTarget);
    const field = key => String(fd.get(key) || '').trim();
    if (!field('name') || !field('message')) {
      setError('Please enter your name and a short message.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const res = await fetch(apiUrl('/api/forms/submit'), {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          form_type: kind,
          name: field('name'), email: field('email'), message: field('message'),
          phone: field('phone'), telegram: field('telegram'), company: field('company'),
          budget: field('budget'), timeline: field('timeline'),
          projectType: [selected, field('shape')].filter(Boolean).join(' · '),
          attachments: filePayload(await readLeadFiles(fd.getAll('attachments'))),
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok !== true) {
        setError(data.error || 'We couldn’t confirm your message. Please try again or email us.');
        return;
      }
      setSent(data.ticket || true);
      track('generate_lead', kind);
    } catch (err) {
      setError(err instanceof TypeError ? 'Check your connection or email ' + EMAIL + '.' : err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="v15 reach">
      <Seo title={proposal ? "Send a project brief | BalochDev" : "Contact BalochDev | Request a quote or book a call"}
        description={proposal ? "Send BalochDev your goals, budget and timing. Attach a brief or describe the work in a few words to request a proposal." : "Ask BalochDev about a website, app or business system. Send a message, share a project brief, chat on WhatsApp or book a call with our team."}
        canonicalPath={proposal ? "/proposal/" : "/contact/"} noindex={proposal} />
      <section className="v-wrap reach-layout" id="contact-form">
        <header>
          <small>Contact BalochDev</small>
          <h1>{proposal ? <>Send a <em>project brief.</em></> : <>How can<br/> we <em>help?</em></>}</h1>
          <p>{proposal ? 'Tell us who will use it and what they need to do. You can also attach your brief.' : 'Tell us what you need. We’ll reply by email with the next step.'}</p>
          <div className="v-thread" aria-hidden="true"/>
        </header>
        {sent ? (
          <section className="reach-form" tabIndex={-1} ref={node => { if (node) node.focus(); }}>
            <h2>Message received<span>.</span></h2>
            <Ticket value={sent}/>
            <Link className="v-link" to="/portfolio/">Explore our work ↗</Link>
          </section>
        ) : (
          <form className="reach-form" onSubmit={onSubmit} aria-label="Send a message" aria-busy={busy}>
            {selected && <div className="reach-choice"><strong>{selected}</strong>
              <Link to={proposal ? "/proposal/#contact-form" : "/contact/#contact-form"}>Clear selection</Link></div>}
            <div className="reach-pair">
              <label>Name<input name="name" autoComplete="name" required maxLength={500}/></label>
              <label>Email<input name="email" type="email" autoComplete="email" required maxLength={500}/></label>
            </div>
            <label>Message<textarea name="message" rows={4} maxLength={15000} required placeholder="What would you like to build or change?"/></label>
            <details>
              <summary>Add contact or project details <span>(optional)</span></summary>
              <div className="reach-pair">
                <label>Phone<input name="phone" type="tel" autoComplete="tel" maxLength={100}/></label>
                <label>Telegram<input name="telegram" placeholder="@username" pattern="@?[a-zA-Z][a-zA-Z0-9_]{3,31}" title="Enter your Telegram username"/></label>
                <label>Company<input name="company" autoComplete="organization" maxLength={300}/></label>
                {options.map(([key,label,values]) => <label key={key}>{label}
                  {proposal && key !== "shape" ? <input name={key}/> : <select name={key}><option value="">Not sure yet</option>
                    {values.map(value => <option key={value}>{value}</option>)}
                  </select>}
                </label>)}
              </div>
            </details>
            <details>
              <summary><TbPaperclip aria-hidden/> Attach files <span>(optional)</span></summary>
              <label>Up to 3 files, 3 MB total
                <input type="file" name="attachments" multiple accept={acceptedFiles}/>
              </label>
            </details>
            <p className="reach-note">Our team receives your message and files by email and private Telegram. Leave out passwords and sensitive information.</p>
            {error && <div role="alert">{error}</div>}
            <div className="reach-send">
              <button type="submit" className="v-button" disabled={busy}>
                {busy ? 'Sending…' : <>{proposal ? 'Send brief' : 'Send message'} <TbArrowUpRight aria-hidden/></>}
              </button>
              <span>No payment required.</span>
            </div>
          </form>
        )}
        <nav className="reach-other" aria-label="Other ways to contact us">
          <a href={'mailto:'+EMAIL}><TbMail aria-hidden/>{EMAIL}</a>
          <a href={WHATSAPP_CHAT_URL}><FaWhatsapp aria-hidden/>WhatsApp</a>
          <BookCallButton className="reach-call"><TbCalendar aria-hidden/>Book a call</BookCallButton>
          <a href="https://t.me/balochdev"><FaTelegramPlane aria-hidden/>Telegram community</a>
        </nav>
      </section>
      <section className="v-paper">
        <div className="v-wrap reach-answers">
          <h2>Quick answers<span>.</span></h2>
          <div>
            <details><summary>Do I need a budget?</summary><p>No. Tell us your goal and we’ll help you choose a starting point. Websites start at $200. The pages and features you need determine the quote. <Link className="v-link" to="/pricing/">See prices ↗</Link></p></details>
            <details><summary>Can you work on an existing app or website?</summary><p>Yes. Send a public link or a screenshot and tell us what you want to improve. We’ll review it with you.</p></details>
            <details><summary>What happens after I send a message?</summary><p>You’ll get a ticket number to save. We’ll email you to discuss the work, timing and cost before you decide.</p></details>
            <Link className="v-link" to="/estimate/">Get a quick estimate ↗</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
