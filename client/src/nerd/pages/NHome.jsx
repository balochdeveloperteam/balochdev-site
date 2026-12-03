import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TbArrowUpRight, TbBrain, TbBrowser, TbDeviceMobile, TbFileText, TbShoppingBag } from 'react-icons/tb';
import { fetchPublishedPosts } from '../../lib/blogData';
import { blogImageUrl } from '../lib/blogImages.js';
import BookCallButton from '../components/bookCall/BookCallButton';
import FaqAccordion, { faqPageJsonLd } from '../components/FaqAccordion';
import HomeHero from '../components/home/HomeHero';
import HomeNetwork from '../components/home/HomeNetwork';
import HomeProducts from '../components/home/HomeProducts';
import RecognitionBadges from '../components/home/RecognitionBadges';
import PartnerBrandsGrid from '../components/PartnerBrandsGrid';
import PaymentMethods from '../components/PaymentMethods';
import PortfolioMonograph from '../components/PortfolioMonograph';
import StudioProfiles, { StudioListings } from '../components/StudioProfiles';
import { HOME_FAQS } from '../data/homeFaqs';
import projects from '../data/projects';
import { CLIENT_DOCUMENTS } from '../data/studio';
import Seo from '../seo/Seo';
import { organizationJsonLd } from '../seo/siteSeo';
import './home.css';

const SERVICES = [
  { title: 'Website development', href: '/services/web/', Icon: TbBrowser, description: 'Custom websites, SaaS products, customer portals, and dashboards.' },
  { title: 'Mobile app development', href: '/apps/', Icon: TbDeviceMobile, description: 'Android, iOS, and cross-platform apps, from design to store release.' },
  { title: 'AI & automation', href: '/services/ai-development/', Icon: TbBrain, description: 'AI assistants, document search, multilingual features, and workflow automation.' },
  { title: 'E-commerce', href: '/services/ecommerce/', Icon: TbShoppingBag, description: 'Storefronts, checkout, payment integrations, and order management.' },
];

const WORK = ['kebriya', 'doha-gardening', 'rimdan', 'shabash']
  .map((slug) => projects.find((project) => project.slug === slug))
  .filter(Boolean);

function HomeTrust() {
  return (
    <section className="ndx-front-section ndx-front-trust" aria-labelledby="home-trust">
      <div className="ndx-container ndx-front-wide">
        <h2 className="ndx-h2" id="home-trust">Clients, collaborators &amp; platforms</h2>
        <RecognitionBadges />
        <PartnerBrandsGrid className="ndx-front-partner-logos" />
        <StudioListings />
      </div>
    </section>
  );
}

function HomeServices() {
  return (
    <section className="ndx-front-section" aria-labelledby="our-services">
      <div className="ndx-container ndx-front-wide">
        <header className="ndx-front-section__head">
          <div>
            <h2 className="ndx-h2" id="our-services">Website, app &amp; software development</h2>
            <p>Launch a new product or improve the one you have. We handle design, development, and ongoing support.</p>
          </div>
          <Link className="ndx-btn ndx-btn-primary" to="/services/">Explore all services <TbArrowUpRight aria-hidden /></Link>
        </header>
        <div className="ndx-front-services__list">
          {SERVICES.map((service) => (
            <Link to={service.href} key={service.href} className="ndx-front-service">
              <span className="ndx-front-service__icon"><service.Icon aria-hidden /></span>
              <div><h3>{service.title}</h3><p>{service.description}</p></div>
              <TbArrowUpRight className="ndx-front-service__arrow" aria-hidden />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeProjects() {
  return (
    <section className="ndx-front-section" aria-labelledby="selected-work">
      <div className="ndx-container ndx-front-wide">
        <header className="ndx-front-section__head">
          <h2 className="ndx-h2" id="selected-work">Selected client projects</h2>
          <Link className="ndx-btn" to="/portfolio/">See all projects <TbArrowUpRight aria-hidden /></Link>
        </header>
        <div className="ndx-front-projects">
          {WORK.map((project) => (
            <article key={project.slug}>
              <Link to={'/projects/' + project.slug + '/'} className="ndx-front-project">
                <div className="ndx-front-project__art">
                  {project.cover && <img src={project.cover} alt="" loading="lazy" decoding="async" />}
                </div>
                <div className="ndx-front-project__copy">
                  <p className="ndx-front-kicker">{project.industry}</p>
                  <h3>{project.title}</h3>
                  <p className="ndx-front-project__summary">{project.tagline}</p>
                </div>
                <TbArrowUpRight className="ndx-front-project__arrow" aria-hidden />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomeFaq() {
  return (
    <section className="ndx-front-section" aria-labelledby="home-faq">
      <div className="ndx-container ndx-front-wide ndx-front-faq">
        <div>
          <h2 className="ndx-h2" id="home-faq">Before we work together</h2>
          <div className="ndx-front-documents">
            <h3>What you receive</h3>
            <ul>
              {CLIENT_DOCUMENTS.map(({ title }) => <li key={title}><TbFileText aria-hidden /> {title}</li>)}
            </ul>
          </div>
        </div>
        <FaqAccordion items={HOME_FAQS} defaultOpenIndex={0} />
      </div>
    </section>
  );
}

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
    <section className="ndx-front-section" aria-labelledby="recent-articles">
      <div className="ndx-container ndx-front-wide">
        <header className="ndx-front-section__head">
          <h2 className="ndx-h2" id="recent-articles">Recent articles</h2>
          <Link className="ndx-btn" to="/blog/">Read the blog <TbArrowUpRight aria-hidden /></Link>
        </header>
        <div className="ndx-front-articles">
          {articles.map((article) => (
            <article key={article.slug}>
              {article.cover_image_url && <img src={blogImageUrl(article.cover_image_url, 640)} alt={article.cover_image_alt || ''} loading="lazy" width={640} height={360} />}
              <h3><Link to={'/blog/' + article.slug + '/'}>{article.title}</Link></h3>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function NHome() {
  return (
    <div className="ndx-home ndx-studio-home">
      <Seo
        title="BalochDev | Custom Web, Mobile App & AI Development"
        description="BalochDev is a Balochistan-based studio for custom websites, mobile apps, and multilingual AI. Explore our projects or request an estimate."
        canonicalPath="/"
        jsonLd={[organizationJsonLd, faqPageJsonLd(HOME_FAQS)]}
      />
      <HomeHero />
      <HomeTrust />
      <HomeServices />
      <HomeProducts />
      <HomeProjects />
      <PortfolioMonograph />
      <HomeNetwork />
      <section className="ndx-front-section" aria-labelledby="payment-options">
        <div className="ndx-container ndx-front-wide">
          <header className="ndx-front-section__head"><h2 className="ndx-h2" id="payment-options">How you can pay</h2></header>
          <PaymentMethods />
        </div>
      </section>
      <HomeFaq />
      <StudioProfiles />
      <RecentArticles />
      <section className="ndx-front-section ndx-front-cta" aria-labelledby="home-contact">
        <div className="ndx-container ndx-front-wide">
          <h2 className="ndx-h2" id="home-contact">Tell us what you want to build</h2>
          <p>We build software for clients worldwide and make Balochi easier to use in digital life.</p>
          <div className="ndx-front-actions">
            <BookCallButton className="ndx-btn ndx-btn-primary" />
            <Link className="ndx-btn" to="/proposal/">Send a project brief</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
