import { Link } from 'react-router-dom';

import Seo from '../../seo/Seo';
import { STATIC_PUBLIC_PAGES_SEO } from '../../seo/staticPublicPagesSeo.js';
import { capDescription, metaTitleFromPublicBrief } from '../../seo/seoFromData';

const PRIVACY_SEO = STATIC_PUBLIC_PAGES_SEO['/privacy'];

export default function NPrivacy() {
  const title = metaTitleFromPublicBrief(PRIVACY_SEO.metaTitle);
  const description = capDescription(PRIVACY_SEO.metaDescription);

  return (
    <>
      <Seo title={title} description={description} canonicalPath={PRIVACY_SEO.canonicalPath} />
      <section className="ndx-section" style={{ paddingTop: '3rem' }}>
      <div className="ndx-container" style={{ maxWidth: '720px' }}>
        <p className="ndx-eyebrow">Legal</p>
        <h1 className="ndx-h1">Privacy policy</h1>
        <p className="ndx-lead" style={{ marginBottom: '1.5rem' }}>
          This policy explains how BalochDev uses data to operate balochdev.com, provide services, and respond to enquiries.
        </p>
        <div className="ndx-card" style={{ marginBottom: '1rem' }}>
          <h3>What we collect</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--ndx-muted)' }}>
            We collect contact details, project briefs and submitted files. Our team receives form submissions, blog comments (including private email addresses), AI questions, replies and estimates via email and private Telegram. Files are held in private storage during delivery. Our AI provider receives submitted questions, project details and text excerpts for estimates. Please omit sensitive data. Analytics may log page paths and
            coarse technical data. Auth users (admins) have account metadata managed by Supabase Auth.
          </p>
        </div>
        <div className="ndx-card" style={{ marginBottom: '1rem' }}>
          <h3>Cookies, analytics and sponsored links</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--ndx-muted)' }}>
            We use Cloudflare and Google Analytics 4 to measure visits and actions such as opening the booking
            dialog, following a WhatsApp link and submitting an inquiry. Choose Allow analytics or Decline in the
            analytics prompt. You can change this anytime using Analytics settings in the footer. Your browser
            stores the choice under <code>bd-analytics-v1</code>. We do not include form answers in our analytics events.
          </p>
          <p style={{ marginTop: '0.5rem', color: 'var(--ndx-muted)' }}>
            Blog pages may display labeled sponsor placements. If you follow a sponsor or community link, the linked service’s own privacy policy applies.
          </p>
        </div>
        <div className="ndx-card" style={{ marginBottom: '1rem' }}>
          <h3>Why we use it</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--ndx-muted)' }}>
            To reply to leads, deliver projects, secure our systems, and improve performance. With your consent where required, we
            may reference engagements in portfolio materials (never confidential details without agreement).
          </p>
        </div>
        <div className="ndx-card" style={{ marginBottom: '2rem' }}>
          <h3>Retention & security</h3>
          <p style={{ marginTop: '0.5rem', color: 'var(--ndx-muted)' }}>
            We store enquiries, estimates and comments in Supabase. We remove temporary delivery copies after successful
            delivery. If delivery fails repeatedly, we keep the copy for manual follow-up. Messages and files remain in
            our team inbox and private Telegram chat. You can contact us to request deletion.
          </p>
        </div>
        <p style={{ fontSize: '0.875rem', color: 'var(--ndx-dim)' }}>
          Questions: <a href="mailto:support@balochdev.com">support@balochdev.com</a>
        </p>
        <Link to="/" className="ndx-btn" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
          Home
        </Link>
      </div>
    </section>
    </>
  );
}
