import { settingsEvent } from '../lib/analytics';
import { NavLink, useLocation } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import CommunitySection from './CommunitySection';
import SocialLinksRow from './SocialLinksRow';
import PaymentMethods from './PaymentMethods';
import { useBookCall } from './bookCall/BookCallContext';
import { toTrailingSlashHref } from '../seo/canonicalUrl';
import { isPrivateSitePath } from '../seo/siteSeo';
import { STUDIO_PROFILES } from '../data/studio';
import { RESOURCE_PAGES } from '../data/resourcePages';

const cols = [
  {
    title: 'Company',
    links: [
      { to: '/about', label: 'About us' },
      { to: '/portfolio', label: 'Portfolio' },
      { to: '/faq', label: 'FAQ' },
      { to: '/apps', label: 'Apps & software' },
      { to: '/blog', label: 'Blog' },
      { to: '/advertise', label: 'Advertise' },
      { to: '/contact', label: 'Contact us' },
      { to: '/estimate', label: 'AI estimate' },
      ...STUDIO_PROFILES.map(({ name, url }) => ({ to: url, label: name, external: true })),
    ],
  },
  {
    title: 'Services',
    links: [
      { to: '/services/ai-development', label: 'AI development' },
      { to: '/services/ai-agents', label: 'AI agent development' },
      { to: '/services/rag-llm', label: 'RAG LLM development' },
      { to: '/services/chatbots', label: 'Chatbot development' },
      { to: '/services/ux-ui', label: 'UX/UI design' },
      { to: '/services/web', label: 'Web development' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { to: '/brand', label: 'Brand guidelines' },
      ...Object.entries(RESOURCE_PAGES).map(([slug, guide]) => ({ to: `/resources/${slug}/`, label: guide.label })),
    ],
  },
  {
    title: 'Contact',
    links: [
      { bookCall: true, label: 'Book a call' },
      { to: '/estimate', label: 'AI estimate' },
      { to: 'mailto:team@balochdev.com', label: 'team@balochdev.com', external: true },
      { to: 'mailto:support@balochdev.com', label: 'support@balochdev.com', external: true },
    ],
  },
];

function ColLink({ to, label, external, bookCall }) {
  const { openBookCall } = useBookCall();
  if (bookCall) {
    return (
      <button type="button" className="ndx-footer-book" onClick={openBookCall}>
        {label}
      </button>
    );
  }
  if (external) {
    return (
      <a href={to} rel="noopener noreferrer" target="_blank">
        {label}
      </a>
    );
  }
  return <NavLink to={toTrailingSlashHref(to)}>{label}</NavLink>;
}

export default function ShellFooter() {
  const { pathname } = useLocation();

  return (
    <>
      {!isPrivateSitePath(pathname.toLowerCase()) && <CommunitySection />}
      <div className="v-mist v-footer-mist" aria-hidden="true"/>
      <footer className="ndx-footer">
        <div className="ndx-footer-inner">
          <div>
            <BrandLogo variant="footer" />
            <SocialLinksRow className="ndx-social-links--footer" showLabel={false} />
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              {col.links.map((link) => (
                <ColLink key={link.label + (link.to || 'book')} {...link} />
              ))}
            </div>
          ))}
        </div>
        <div className="ndx-footer-payments">
          <PaymentMethods compact />
        </div>
        <div className="ndx-footer-bottom">
          <span>© {new Date().getFullYear()} BalochDev</span>
          <span className="ndx-footer-legal">
            <NavLink to="/privacy/">Privacy</NavLink>
            <NavLink to="/terms/">Terms</NavLink>
            <NavLink to="/refund/">Refund</NavLink>
            <NavLink to="/fulfilment/">Fulfilment</NavLink>
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer">Sitemap</a>
            <button type="button" className="bd-preferences" onClick={() => window.dispatchEvent(new Event(settingsEvent))}>
              Analytics settings
            </button>
          </span>
        </div>
      </footer>
    </>
  );
}
