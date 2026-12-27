import { useReducedMotion } from 'framer-motion';
import StudioOrbit from '../components/home/StudioOrbit';
import { LanguageHead, LanguageHint } from '../components/Languages';
import { TbFileText, TbArrowUpRight } from 'react-icons/tb';
import { Banner, Proof, Reviews, Capabilities, Pricing } from '../components/Offer';
import { Gallery } from '../components/Stories';
import { studioIntro } from '../data/studioIntro.mjs';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchPublishedPosts } from '../../lib/blogData';
import { blogImageUrl } from '../lib/blogImages.js';
import BookCallButton from '../components/bookCall/BookCallButton';
import FaqAccordion, { faqPageJsonLd } from '../components/FaqAccordion';
import HomeNetwork from '../components/home/HomeNetwork';
import HomeProducts from '../components/home/HomeProducts';
import PaymentMethods from '../components/PaymentMethods';
import PortfolioMonograph from '../components/PortfolioMonograph';
import StudioProfiles from '../components/StudioProfiles';
import { HOME_FAQS } from '../data/homeFaqs';
import { CLIENT_DOCUMENTS } from '../data/studio';
import Seo from '../seo/Seo';
import { organizationJsonLd } from '../seo/siteSeo';
import './home.css';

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

const phrases = ['business software', 'online stores', 'booking systems', 'SaaS platforms'];
function HomeBanner(){
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  useEffect(()=>{
    if (paused || reduced) return;
    const timer = setInterval(()=>setIndex(i=>(i+1)%phrases.length), 3600);
    return ()=>clearInterval(timer);
  },[paused, reduced]);
  return <Banner phrase={phrases[reduced ? 0 : index]}><StudioOrbit paused={paused} setPaused={setPaused}/></Banner>;
}

export default function NHome() {
  return (
    <div className="ndx-home ndx-studio-home">
      <Seo
        title="BalochDev | Custom software, websites, apps & ERP"
        description={studioIntro}
        canonicalPath="/"
        jsonLd={[organizationJsonLd, faqPageJsonLd(HOME_FAQS)]}
      />
      <LanguageHead/><LanguageHint/><HomeBanner/>
      <Proof />
      <Capabilities home />
      <Pricing />
      <Gallery home />
      <Reviews />
      <HomeProducts />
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
