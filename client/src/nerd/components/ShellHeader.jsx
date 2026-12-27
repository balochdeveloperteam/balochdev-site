import { TbMenu2, TbX } from 'react-icons/tb';
import { Languages } from './Languages';
import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { PRODUCTS } from '../data/studio';
import BrandLogo from './BrandLogo';
import ThemeToggle from './ThemeToggle';
import SocialLinksRow from './SocialLinksRow';
import BookCallButton from './bookCall/BookCallButton';

const nav = [
  {
    to: '/services/',
    label: 'Services',
    children: [
      { to: '/services/web/', label: 'Websites & SaaS' },
      { to: '/services/mobile-app-development/', label: 'Mobile app development' },
      { to: '/services/desktop-development/', label: 'Desktop software' },
      { to: '/services/#solutions', label: 'ERP, CRM & industry software' },
      { to: '/services/ai-development/', label: 'AI & automation' },
      { to: '/services/ecommerce/', label: 'E-commerce' },
      { to: '/services/ux-ui/', label: 'UX and UI design' },
      { to: '/#payment-options', label: 'Payment options' },
      { to: '/services/#directory', label: 'View all services', viewAll: true },
    ],
  },
  {
    to: '/technologies/',
    label: 'Technologies',
    children: [
      { to: '/technologies/#ai', label: 'AI & Intelligence' },
      { to: '/technologies/#frontend', label: 'Frontend' },
      { to: '/technologies/#backend', label: 'Backends & APIs' },
      { to: '/technologies/#data', label: 'Databases' },
      { to: '/technologies/#ops', label: 'Deploy & Ops' },
      { to: '/technologies/', label: 'View all technologies', viewAll: true },
    ],
  },
  {
    to: '/apps/#studio-apps',
    label: 'Products & apps',
    children: [
      ...[PRODUCTS.bezan, PRODUCTS.suroz, PRODUCTS.darman, PRODUCTS.findus, PRODUCTS.codemaster, PRODUCTS.mart]
        .map(({ name, project }) => ({ to: project, label: name })),
      { to: '/apps/#studio-apps', label: 'View all products', viewAll: true },
    ],
  },
  {
    to: '/portfolio/',
    label: 'Projects',
    children: [
      { to: '/portfolio/gbhsh/', label: 'Hoshab school', external: true },
      { to: '/projects/kebriya/', label: 'Kebriya' },
      { to: '/projects/doha-gardening/', label: 'Doha Gardening' },
      { to: '/projects/rimdan/', label: 'Rimdan DMS' },
      { to: '/projects/shabash/', label: 'Shbash' },
      { to: '/projects/mango-restaurant/', label: 'ManGo Restaurant' },
      { to: '/#portfolio-monograph', label: 'Portfolio presentation' },
      { to: '/portfolio/', label: 'View all projects', viewAll: true },
    ],
  },
  {
    to: '/about/',
    label: 'About',
    children: [
      { to: '/about/', label: 'Meet the team' },
      { to: '/#home-network', label: 'Global reach' },
      { to: '/#home-trust', label: 'Clients & platforms' },
      { to: '/#balochdev-community', label: 'Community' },
      { to: '/faq/', label: 'FAQ' },
      { to: '/contact/', label: 'Contact us' },
    ],
  },
  { to: '/pricing/', label: 'Pricing' },
  { to: '/blog/', label: 'Blog' },
];

export default function ShellHeader() {
  const [open, setOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(null);
  const [desktopMenu, setDesktopMenu] = useState(null);
  const menuToggle = useRef(null);
  const drawerClose = useRef(null);
  const loc = useLocation();

  useEffect(() => {
    setOpen(false);
    setMobileOpen(null);
    setDesktopMenu(null);
  }, [loc.pathname, loc.hash, loc.search]);

  useEffect(() => {
    if (open) drawerClose.current?.focus();
  }, [open]);

  const closeDrawer = () => {
    setOpen(false);
    setMobileOpen(null);
    menuToggle.current?.focus();
  };

  return (
    <>
      <div
        className={`ndx-mobile-backdrop ${open ? 'open' : ''}`}
        onClick={closeDrawer}
        role="presentation"
      />
      <header className="ndx-header">
        <div className="ndx-header-inner">
          <BrandLogo />

          <nav className="ndx-nav ndx-nav-desktop" aria-label="Primary">
            {nav.map((item) =>
              item.children ? (
                <div
                  key={item.to}
                  className={`ndx-nav-item ndx-nav-item--has-menu${desktopMenu === item.to ? ' is-open' : ''}`}
                  onMouseEnter={() => setDesktopMenu(item.to)}
                  onMouseLeave={(event) => {
                    if (!event.currentTarget.contains(document.activeElement)) setDesktopMenu(null);
                  }}
                  onFocus={() => setDesktopMenu(item.to)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) setDesktopMenu(null);
                  }}
                  onKeyDown={(event) => {
                    if (event.key !== 'Escape') return;
                    event.currentTarget.querySelector('.ndx-nav-link')?.focus();
                    setDesktopMenu(null);
                  }}
                >
                  <NavLink
                    to={item.to}
                    className={({ isActive }) => `ndx-nav-link${isActive ? ' active' : ''}`}
                    onClick={() => setDesktopMenu(null)}
                    aria-expanded={desktopMenu === item.to}
                  >
                    {item.label}
                    <span className="bx bx-chevron-down ndx-nav-caret" aria-hidden />
                  </NavLink>
                  <div className="ndx-nav-dropdown">
                    {item.children.map((child) => {
                      const fragment = child.to.split('#')[1];
                      const matchingSection = !fragment || loc.hash === `#${fragment}`;
                      return (
                        <NavLink
                          key={`${child.to}-${child.label}`}
                          to={child.to} reloadDocument={child.external}
                          aria-current={fragment ? (matchingSection ? 'location' : false) : 'page'}
                          onClick={() => setDesktopMenu(null)}
                          className={({ isActive }) => {
                            const modifier = child.viewAll ? ' ndx-nav-dropdown__link--all' : '';
                            const active = isActive && matchingSection && !child.viewAll ? ' active' : '';
                            return `ndx-nav-dropdown__link${modifier}${active}`;
                          }}
                        >
                          <span>{child.label}</span>
                          {child.viewAll ? <span className="bx bx-right-arrow-alt" aria-hidden /> : null}
                        </NavLink>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) => `ndx-nav-link${isActive ? ' active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ),
            )}
          </nav>

          <div className="ndx-header-right">
            <Languages/>
            <div className="ndx-nav-cta">
              <BookCallButton className="ndx-btn">Book a call</BookCallButton>
              <NavLink to="/estimate/" className="ndx-btn ndx-btn-primary">
                Estimate
              </NavLink>
              <button
                ref={menuToggle}
                type="button"
                className="ndx-menu-toggle"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? 'Close menu' : 'Open menu'}
                onClick={() => setOpen((v) => !v)}
              >
                {open ? <TbX aria-hidden/> : <TbMenu2 aria-hidden/>}
              </button>
            </div>
          </div>
        </div>
      </header>

      <aside className="ndx-theme-float" aria-label="Site theme">
        <ThemeToggle />
      </aside>

      <nav className={`ndx-mobile-drawer ${open ? 'open' : ''}`} id="mobile-nav" aria-label="Mobile navigation" inert={!open} onKeyDown={(event) => event.key === 'Escape' && closeDrawer()}>
        <button
          ref={drawerClose}
          type="button"
          className="ndx-mobile-drawer__close"
          onClick={closeDrawer}
          aria-label="Close menu"
        >
          <span className="bx bx-x" aria-hidden />
        </button>

        {nav.map((item) =>
          item.children ? (
            <div key={item.to} className="ndx-mobile-nav-group">
              <div className="ndx-mobile-nav-group__head">
                <NavLink to={item.to} onClick={() => setOpen(false)}>
                  {item.label}
                </NavLink>
                <button
                  type="button"
                  className="ndx-mobile-nav-group__toggle"
                  aria-expanded={mobileOpen === item.to}
                  aria-label={`${mobileOpen === item.to ? 'Hide' : 'Show'} ${item.label} links`}
                  onClick={() => setMobileOpen((cur) => (cur === item.to ? null : item.to))}
                >
                  <span className={`bx ${mobileOpen === item.to ? 'bx-chevron-up' : 'bx-chevron-down'}`} aria-hidden />
                </button>
              </div>
              {mobileOpen === item.to ? (
                <div className="ndx-mobile-nav-group__list">
                  {item.children.map((child) => (
                    <NavLink
                      key={`${child.to}-${child.label}`}
                      to={child.to} reloadDocument={child.external}
                      onClick={() => setOpen(false)}
                      className={child.viewAll ? 'ndx-mobile-nav-group__all' : undefined}
                    >
                      {child.label}
                      {child.viewAll ? ' →' : ''}
                    </NavLink>
                  ))}
                </div>
              ) : null}
            </div>
          ) : (
            <NavLink key={item.to} to={item.to} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ),
        )}

        <div className="ndx-mobile-drawer__ctas">
          <BookCallButton
            className="ndx-btn ndx-btn-primary ndx-mobile-drawer__cta"
            onClick={() => setOpen(false)}
          >
            Book a call
          </BookCallButton>
          <NavLink
            to="/estimate/"
            className="ndx-btn ndx-mobile-drawer__cta"
            onClick={() => setOpen(false)}
          >
            AI estimate
          </NavLink>
          <NavLink
            to="/proposal/"
            className="ndx-btn ndx-mobile-drawer__cta"
            onClick={() => setOpen(false)}
          >
            Send proposal
          </NavLink>
        </div>

        <div className="ndx-mobile-drawer__social">
          <BrandLogo />
          <SocialLinksRow
            className="ndx-social-links--drawer"
            label="Follow us"
            showLabel
          />
        </div>

        <NavLink to="/login/" className="ndx-mobile-drawer__admin" onClick={() => setOpen(false)}>
          Admin
        </NavLink>
      </nav>
    </>
  );
}
