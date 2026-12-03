import { Link, useParams } from 'react-router-dom';
import { RESOURCE_PAGES } from '../data/resourcePages';
import { absoluteCanonicalUrl } from '../seo/canonicalUrl';
import Seo from '../seo/Seo';
import { ORGANIZATION_GRAPH_ID, organizationJsonLd } from '../seo/siteSeo';
import NNotFound from './NNotFound';
import './resourceGuide.css';

const GUIDE_RELEASE_DATE = '2026-12-03';

export default function NResourcePage() {
  const { slug } = useParams();
  if (!Object.hasOwn(RESOURCE_PAGES, slug)) return <NNotFound />;

  const guide = RESOURCE_PAGES[slug];
  const canonicalPath = `/resources/${slug}/`;
  const url = absoluteCanonicalUrl(canonicalPath);
  const article = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    '@id': `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline: guide.title,
    description: guide.description,
    datePublished: GUIDE_RELEASE_DATE,
    dateModified: GUIDE_RELEASE_DATE,
    inLanguage: 'en',
    author: { '@id': ORGANIZATION_GRAPH_ID },
    publisher: { '@id': ORGANIZATION_GRAPH_ID },
  };

  return (
    <>
      <Seo
        title={`${guide.metaTitle || guide.title} | BalochDev`}
        description={guide.description}
        canonicalPath={canonicalPath}
        type="article"
        articleDates={{ published: GUIDE_RELEASE_DATE, modified: GUIDE_RELEASE_DATE }}
        jsonLd={[organizationJsonLd, article]}
      />
      <article className="ndx-section ndx-resource">
        <div className="ndx-container ndx-resource__body">
          <header>
            <p className="ndx-eyebrow"><Link to="/about/">BalochDev guide</Link></p>
            <h1 className="ndx-h1">{guide.title}</h1>
            <p className="ndx-lead">{guide.intro}</p>
            <p className="ndx-resource__date">Published <time dateTime={GUIDE_RELEASE_DATE}>December 3, 2026</time></p>
          </header>

          <nav className="ndx-resource__contents" aria-label="On this page">
            <h2>On this page</h2>
            <ul>
              {guide.sections.map(({ heading }, index) => (
                <li key={heading}><a href={`#guide-section-${index + 1}`}>{heading}</a></li>
              ))}
              <li><a href="#guide-questions">Common questions</a></li>
            </ul>
          </nav>

          {guide.sections.map(({ heading, body }, index) => (
            <section key={heading} id={`guide-section-${index + 1}`} className="ndx-resource__section">
              <h2>{heading}</h2>
              <p>{body}</p>
            </section>
          ))}

          <aside className="ndx-resource__example">
            <h2>See an example</h2>
            <p>{guide.example.detail}</p>
            <Link to={guide.example.path}>{guide.example.label}</Link>
          </aside>

          <section id="guide-questions" className="ndx-resource__section">
            <h2>Common questions</h2>
            <dl className="ndx-resource__questions">
              {guide.questions.map(({ question, answer }) => (
                <div key={question}>
                  <dt>{question}</dt>
                  <dd>{answer}</dd>
                </div>
              ))}
            </dl>
          </section>

          <div className="ndx-resource__services">
            <Link to={`/services/${guide.service.slug}/`} className="ndx-btn ndx-btn-primary">{guide.service.label}</Link>
            <Link to="/contact/" className="ndx-btn">Talk to the team</Link>
          </div>

          <nav className="ndx-resource__related" aria-label="Related guides">
            <h2>Related guides</h2>
            <ul>
              {guide.related.map((relatedSlug) => (
                <li key={relatedSlug}>
                  <Link to={`/resources/${relatedSlug}/`}>{RESOURCE_PAGES[relatedSlug].title}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </article>
    </>
  );
}
