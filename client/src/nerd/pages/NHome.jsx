import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPublishedPosts } from '../../lib/blogData';
import { blogImageUrl } from '../lib/blogImages.js';
import BookCallButton from '../components/bookCall/BookCallButton';
import ProductDirectory from '../components/ProductDirectory';
import PortfolioMonograph from '../components/PortfolioMonograph';
import StudioProfiles from '../components/StudioProfiles';
import projects from '../data/projects';
import { CLIENT_DOCUMENTS, PRODUCTS, STUDIO_OFFICES } from '../data/studio';
import Seo from '../seo/Seo';
import { organizationJsonLd } from '../seo/siteSeo';

const SERVICES = [
  { title: 'Web and SaaS development', href: '/services/web/', description: 'Custom websites, customer portals, dashboards, and full-stack applications.' },
  { title: 'Mobile app development', href: '/apps/', description: 'Android, iOS, and cross-platform development, from design to store release.' },
  { title: 'AI development and integration', href: '/services/ai-development/', description: 'AI assistants, document search, multilingual features, and workflow automation.' },
  { title: 'E-commerce development', href: '/services/ecommerce/', description: 'Storefronts, checkout, payment integrations, and order management.' },
];

const WORK = ['kebriya', 'doha-gardening', 'rimdan', 'shabash']
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(Boolean);

function RecentArticles() {
  const [articles, setArticles] = useState([]);
  useEffect(() => {
    let active = true;
    fetchPublishedPosts().then((posts) => {
      if (!active) return;
      setArticles([...posts]
        .filter((post) => post.slug && post.title)
        .sort((a, b) => new Date(b.published_at || 0) - new Date(a.published_at || 0))
        .slice(0, 3));
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  return (
    <section className="ndx-studio-section" aria-labelledby="recent-articles">
      <div className="ndx-container">
        <h2 className="ndx-h2" id="recent-articles">Recent articles</h2>
        <div className="ndx-studio-grid">
          {articles.map((article) => (
            <article key={article.slug} className="ndx-studio-card">
              {article.cover_image_url && <img src={blogImageUrl(article.cover_image_url, 640)} alt={article.cover_image_alt || ''} loading="lazy" width={640} height={360} />}
              <h3><Link to={'/blog/' + article.slug + '/'}>{article.title}</Link></h3>
            </article>
          ))}
        </div>
        <Link className="ndx-btn" to="/blog/">Read the blog</Link>
      </div>
    </section>
  );
}

export default function NHome() {
  return (
    <div className="ndx-studio-home">
      <Seo
        title="BalochDev | Custom Web, Mobile App & AI Development"
        description="BalochDev builds custom websites, mobile apps, and multilingual AI products. See our work, meet the team, or request a project estimate."
        canonicalPath="/"
        jsonLd={organizationJsonLd}
      />
      <section className="ndx-studio-hero">
        <div className="ndx-container">
          <h1 className="ndx-h1">Custom web, mobile, and AI development</h1>
          <p className="ndx-lead">We help businesses turn a brief into a working product. Get a clear scope, meet the team doing the work, and keep ownership of your code.</p>
          <div className="ndx-rich-actions">
            <BookCallButton className="ndx-btn ndx-btn-primary" />
            <Link to="/portfolio/" className="ndx-btn">See our work</Link>
            <Link to="/estimate/" className="ndx-btn">Get a project estimate</Link>
          </div>
        </div>
      </section>

      <section className="ndx-studio-section" aria-labelledby="bezan-launch">
        <div className="ndx-container">
          <div className="ndx-studio-banner">
            <div>
              <img className="ndx-studio-banner__logo" src={PRODUCTS.bezan.logo} alt="" width={48} height={48} loading="lazy" />
              <h2 className="ndx-h2" id="bezan-launch">Meet Bezan AI</h2>
              <p>{PRODUCTS.bezan.description}</p>
              <a className="ndx-btn ndx-btn-primary" href={PRODUCTS.bezan.website}>Open Bezan AI</a>
            </div>
            <img className="ndx-studio-banner__art" src="/project-media/bezan-ai/01.webp" alt="Bezan AI workspace on a laptop and phone" width={1366} height={768} loading="lazy" />
          </div>
        </div>
      </section>

      <section className="ndx-studio-section" aria-labelledby="our-mission">
        <div className="ndx-container ndx-studio-split">
          <h2 className="ndx-h2" id="our-mission">Useful software in more languages</h2>
          <div>
            <p className="ndx-lead">Our mission is to build practical products for clients worldwide and make Balochi easier to use in digital life. Our work spans multilingual AI, music, healthcare, and local services.</p>
            <Link to="/about/" className="ndx-btn">Meet BalochDev</Link>
          </div>
        </div>
      </section>

      <section className="ndx-studio-section" aria-labelledby="our-services">
        <div className="ndx-container">
          <h2 className="ndx-h2" id="our-services">Services</h2>
          <div className="ndx-studio-grid">
            {SERVICES.map(({ title, href, description }) => (
              <article className="ndx-studio-card" key={href}>
                <h3><Link to={href}>{title}</Link></h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <Link className="ndx-btn" to="/services/">Explore all services</Link>
        </div>
      </section>

      <section className="ndx-studio-section" aria-labelledby="our-products">
        <div className="ndx-container">
          <h2 className="ndx-h2" id="our-products">Our products</h2>
          <ProductDirectory compact />
          <Link className="ndx-btn" to="/apps/#studio-apps">See all products and apps</Link>
        </div>
      </section>

      <section className="ndx-studio-section" aria-labelledby="selected-work">
        <div className="ndx-container">
          <h2 className="ndx-h2" id="selected-work">Selected projects</h2>
          <div className="ndx-studio-grid">
            {WORK.map((project) => (
              <article className="ndx-studio-card" key={project.slug}>
                {project.cover && <img src={project.cover} alt={project.title} loading="lazy" />}
                <h3><Link to={'/projects/' + project.slug + '/'}>{project.title}</Link></h3>
                <p>{project.industry}</p>
              </article>
            ))}
          </div>
          <Link className="ndx-btn" to="/portfolio/">See all projects</Link>
        </div>
      </section>

      <PortfolioMonograph />

      <section className="ndx-studio-section" aria-labelledby="client-documents">
        <div className="ndx-container">
          <h2 className="ndx-h2" id="client-documents">What you receive as a client</h2>
          <div className="ndx-studio-grid">
            {CLIENT_DOCUMENTS.map(({ title, description }) => (
              <article className="ndx-studio-card" key={title}>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ndx-studio-section" aria-labelledby="our-offices">
        <div className="ndx-container">
          <h2 className="ndx-h2" id="our-offices">Where to meet us</h2>
          <div className="ndx-studio-locations">
            {STUDIO_OFFICES.map(({ id, city, region }) => <div key={id}><strong>{city}</strong><p>{region}</p></div>)}
          </div>
        </div>
      </section>

      <StudioProfiles />

      <RecentArticles />

      <section className="ndx-studio-section">
        <div className="ndx-container">
          <h2 className="ndx-h2">Tell us what you want to build</h2>
          <div className="ndx-rich-actions">
            <BookCallButton className="ndx-btn ndx-btn-primary" />
            <Link className="ndx-btn" to="/proposal/">Send a project brief</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
