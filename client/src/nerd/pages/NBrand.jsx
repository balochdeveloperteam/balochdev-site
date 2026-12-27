import {studioIntro} from '../data/studioIntro.mjs';
import { useMemo } from 'react';
import { Link } from 'react-router-dom';

import Seo from '../seo/Seo';
import { ORGANIZATION_GRAPH_ID, SITE_URL, organizationJsonLd } from '../seo/siteSeo';
import { absoluteCanonicalUrl } from '../seo/canonicalUrl';
import { STATIC_PUBLIC_PAGES_SEO } from '../seo/staticPublicPagesSeo.js';
import { capDescription, metaTitleFromPublicBrief } from '../seo/seoFromData';

const BRAND_META = STATIC_PUBLIC_PAGES_SEO['/brand'];

/** Same-origin paths for downloads and in-app links. */
const BASE = import.meta.env.BASE_URL || '/';

/** Absolute URLs cited on this page for partners, citations, and tools. Production: balochdev.com. */
function relBrand(u) {
  return `${BASE}brand/${u.replace(/^\//, '')}`;
}

/** Absolute URLs cited on this page for partners, citations, and tools. Production: balochdev.com. */
function absoluteBrand(u) {
  const path = `/brand/${u.replace(/^\//, '')}`;
  const basePath = BASE === '/' ? '' : BASE.replace(/\/?$/, '');
  return `${SITE_URL}${basePath}${path}`;
}

const BRAND_PAGE_URL = absoluteCanonicalUrl(BRAND_META.canonicalPath);

export default function NBrand() {
  const seoTitle = useMemo(() => metaTitleFromPublicBrief(BRAND_META.metaTitle), []);
  const seoDescription = useMemo(() => capDescription(BRAND_META.metaDescription), []);

  const brandJsonLd = useMemo(
    () => [organizationJsonLd, {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      url: BRAND_PAGE_URL,
      name: seoTitle,
      description: seoDescription,
      about: { '@id': ORGANIZATION_GRAPH_ID },
      publisher: { '@id': ORGANIZATION_GRAPH_ID },
    }],
    [seoTitle, seoDescription],
  );

  const logos = [
    {
      title: 'Mark — light backgrounds',
      subtitle: 'Use on mist / light interfaces',
      downloadName: 'logo-black.svg',
      file: relBrand('logo-black.svg'),
      bg: '#e8ecff',
    },
    {
      title: 'Mark — dark backgrounds',
      subtitle: 'Use on charcoal / dark interfaces',
      downloadName: 'logo-white.svg',
      file: relBrand('logo-white.svg'),
      bg: '#181818',
    },
    {
      title: 'Mark — dusk / violet',
      subtitle: 'Use with purple “dusk” theme and gradients',
      downloadName: 'logo-orange.svg',
      file: relBrand('logo-orange.svg'),
      bg: '#2a1f4a',
    },
  ];

  const swatches = [
    { name: 'Accent coral', hex: '#ff6b4a', themes: 'Light UI, dusk' },
    { name: 'Ink', hex: '#0b1340', themes: 'Light UI (primary text)' },
    { name: 'Teal accent', hex: '#2dd4bf', themes: 'Dark UI' },
    { name: 'Mist surface', hex: '#e8ecff', themes: 'Light UI (background)' },
    { name: 'Charcoal surface', hex: '#181818', themes: 'Dark UI (background)' },
    { name: 'Dusk violet', hex: '#2a1f4a', themes: 'Dusk UI (background)' },
  ];

  return (
    <>
      <Seo
        title={seoTitle}
        description={seoDescription}
        canonicalPath={BRAND_META.canonicalPath}
        jsonLd={brandJsonLd}
      />
      <section className="ndx-section" style={{ paddingTop: '3rem', paddingBottom: '4rem' }}>
      <div className="ndx-container" style={{ maxWidth: '860px' }}>
        <h1 className="ndx-h1">BalochDev brand guidelines</h1>

        <p className="ndx-lead" style={{ marginBottom: '1.25rem' }}>
          {studioIntro} Download the official BalochDev logos and find the colours, typography, and usage rules for partner websites, press coverage, and event materials.
        </p>

        <h2 className="ndx-h2">Logo 5.0</h2>
        <div className="v-logos">{["artboard-1.png","balochdev-black.png","balochdev-white.png","balochdev.png","orgenge-white.png","orging-black1.png","orginge.png","small-png-1_.png","small-png-2.png","small-png-black.png","small-png-black1.png","small-png.png"].map((asset,i)=><a key={asset} href={"/brand/v5/"+asset} download>
          <img loading="lazy" src={"/brand/v5/"+asset} style={{background: /white/.test(asset)?"#0c1543":"#e8ecff"}} alt={"BalochDev official logo 5.0 variant "+(i+1)}/>Download PNG · {i+1} ↓</a>)}</div>
        <div className="ndx-hero-btns" style={{ marginBottom: '1.5rem' }}>
          <a href={relBrand('brand-kit.json')} download className="ndx-btn ndx-btn-primary">Download the brand kit JSON</a>
          <a href={relBrand('favicon.svg')} download className="ndx-btn">Download the favicon</a>
        </div>

        <div className="ndx-card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="ndx-h2" style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
            Logo mark — SVG assets
          </h2>
          <p style={{ color: 'var(--ndx-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
            Hub-and-spoke marks as SVGs. Pick the file that contrasts clearly with your layout; retain original colours when
            using these official files. The “Baloch / Dev.” lettering next to the mark uses the typeface described under Typography.
          </p>

          <div
            style={{
              display: 'grid',
              gap: '1rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 220px), 1fr))',
            }}
          >
            {logos.map((L) => (
              <figure
                key={L.title}
                className="ndx-card"
                style={{
                  margin: 0,
                  padding: '1rem',
                  background: L.bg,
                  border: '1px solid var(--ndx-border)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', padding: '0.75rem 0' }}>
                  <img src={L.file} alt={`BalochDev logo — ${L.title}`} width={72} height={72} draggable={false} />
                </div>
                <figcaption
                  style={{
                    marginTop: '0.35rem',
                    fontWeight: 600,
                    color: L.bg === '#e8ecff' ? '#0b1340' : '#f5f3ff',
                  }}
                >
                  {L.title}
                </figcaption>
                <p
                  style={{
                    color:
                      L.bg === '#e8ecff' ? 'rgba(11, 19, 64, 0.72)' : 'rgba(245, 243, 255, 0.78)',
                    fontSize: '0.85rem',
                    marginTop: '0.35rem',
                  }}
                >
                  {L.subtitle}
                </p>
                <p
                  style={{
                    fontFamily: 'var(--ndx-font-mono)',
                    fontSize: '0.72rem',
                    marginTop: '0.65rem',
                    wordBreak: 'break-all',
                    color: L.bg === '#e8ecff' ? 'rgba(11, 19, 64, 0.62)' : 'rgba(245, 243, 255, 0.65)',
                  }}
                >
                  {absoluteBrand(L.downloadName)}
                </p>
                <a
                  href={L.file}
                  download
                  className="ndx-btn ndx-btn-primary"
                  style={{ marginTop: '0.85rem', display: 'inline-flex', fontSize: '0.875rem' }}
                >
                  Download SVG
                </a>
              </figure>
            ))}
          </div>
        </div>

        <div className="ndx-card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="ndx-h2" style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
            Colour reference
          </h2>
          <p style={{ color: 'var(--ndx-muted)', marginBottom: '1rem', lineHeight: 1.6 }}>
            Core hues used across BalochDev’s Light, Dark, and Dusk presentation modes. Suitable for mocks, decks, and artwork
            that should feel on-brand alongside <a href={SITE_URL}>{SITE_URL}</a>.
          </p>
          <ul
            style={{
              display: 'grid',
              gap: '0.75rem',
              gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 200px), 1fr))',
              listStyle: 'none',
              padding: 0,
            }}
          >
            {swatches.map((s) => (
              <li key={s.name} className="ndx-card" style={{ padding: '0.85rem', margin: 0 }}>
                <div
                  style={{
                    height: '48px',
                    borderRadius: '8px',
                    background: s.hex,
                    border: '1px solid var(--ndx-border)',
                    marginBottom: '0.5rem',
                  }}
                />
                <strong>{s.name}</strong>
                <div style={{ fontFamily: 'var(--ndx-font-mono)', fontSize: '0.85rem', color: 'var(--ndx-muted)', marginTop: '0.25rem' }}>
                  {s.hex}
                </div>
                <div style={{ fontSize: '0.8rem', color: 'var(--ndx-dim)', marginTop: '0.35rem' }}>{s.themes}</div>
              </li>
            ))}
          </ul>
        </div>

        <div className="ndx-card" style={{ marginBottom: '1.25rem' }}>
          <h2 className="ndx-h2" style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
            Typography
          </h2>
          <p style={{ color: 'var(--ndx-muted)', marginBottom: '0.85rem', lineHeight: 1.65 }}>
            <strong>Neue Machina</strong> — primary identity type for headings, primary UI copy, and the wordmark beside the
            mark. Fallbacks include Syne, DM Sans, and Chakra Petch. <strong>Newsreader</strong> for editorial text;{' '}
            <strong>JetBrains Mono</strong> for code. Respect your font licence whenever you reproduce or distribute files.
          </p>
          <div style={{ fontFamily: 'var(--ndx-font-brand)', fontSize: '1.5rem', marginTop: '0.65rem', lineHeight: 1.2 }}>
            BalochDev · Custom software for the way you work.
          </div>
          <div style={{ fontFamily: 'var(--ndx-font-sans)', marginTop: '0.65rem', color: 'var(--ndx-muted)' }}>
            Body and UI typography sample (same stack).
          </div>
        </div>

        <div className="ndx-card" style={{ marginBottom: '2rem' }}>
          <h2 className="ndx-h2" style={{ fontSize: '1.35rem', marginBottom: '0.75rem' }}>
            Logo use and attribution
          </h2>
          <p style={{ color: 'var(--ndx-muted)', marginBottom: '0.9rem', lineHeight: 1.65 }}>
            Use the dark mark on light backgrounds and the white mark on dark backgrounds. Keep clear space of roughly half the mark’s width around it. Preserve its proportions and use one of the supplied colours.
          </p>
          <ul style={{ paddingLeft: '1.2rem', color: 'var(--ndx-muted)', lineHeight: 1.85, marginBottom: '0.75rem' }}>
            <li>
              Credit BalochDev and link to <a href="/">the BalochDev website</a> when citing our work.
            </li>
            <li>
              When mentioning the studio in text, use BalochDev. See the <Link to="/about/">company and team page</Link> for background.
            </li>
            <li>
              Contact the team before using the logo in a way that suggests endorsement.
            </li>
          </ul>
        </div>

        <div className="ndx-hero-btns">
          <Link to="/contact/" className="ndx-btn ndx-btn-primary">
            Licensing and usage enquiries
          </Link>
          <Link to="/" className="ndx-btn">
            Return home
          </Link>
        </div>
      </div>
    </section>
    </>
  );
}
