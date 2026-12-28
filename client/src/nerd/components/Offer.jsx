import MistMark from './MistMark';
import { scope, singleWorkflow, decisions } from '../data/serviceScope.mjs';
import ErpExample from './ErpExample';
import './serviceScope.css';
import { Link } from 'react-router-dom';
import { TbArrowUpRight,TbBrowser,TbDeviceMobile,TbDeviceDesktop,TbCloud,TbBuildingStore,TbAutomation } from 'react-icons/tb';
import { TbCheck } from 'react-icons/tb';
import { FaWhatsapp, FaTelegramPlane } from 'react-icons/fa';
import { WHATSAPP_CHAT_URL } from '../lib/socialLinks';
import { core,solutionBySlug } from '../data/solutions.mjs';
import { StudioListings } from './StudioProfiles';
import { PARTNER_BRANDS } from '../data/partnerBrands';
import { studioIntro } from '../data/studioIntro.mjs';
import Seo from '../seo/Seo';
import projects from '../data/projects';
import FaqAccordion from './FaqAccordion';
import { HOME_FAQS } from '../data/homeFaqs';

export const plans=[
 ['Website','$200','Introduce your business and turn visitors into enquiries. A small site might start with Home and Contact.',['Page layout and navigation','Mobile and desktop design','Contact form','Page titles and descriptions','Launch checks']],
 ['Business app','$1,400','Run one everyday task in one place. For example, take bookings and let staff manage them.',['One process from start to finish','Sign-in for your team','Forms to add and edit records','Admin view to track requests','Testing of the main workflow']],
 ['Custom platform','$2,200','Connect teams that share work. For example, let sales pass orders to the warehouse and track delivery.',['Access by team or role','Shared customer or order records','Status updates between teams','Reports for managers','Plan for connecting your tools']],
];
const icons=[TbBrowser,TbDeviceMobile,TbDeviceDesktop,TbCloud,TbBuildingStore,TbAutomation];
export function Banner({children, phrase}){
  return <section className="v15 v-hero v-paper"><div className="v-wrap"><div className="v-banner"><div>
    <small>Custom software studio · Est. 2024</small>
    <h1 aria-label="Websites, apps and business software">Websites, apps and<br/> <em key={phrase} aria-hidden="true">{phrase}<span>.</span></em></h1>
    <p>{studioIntro}</p>
    <div className="v-links"><Link to="/contact/#contact-form" className="v-button">Start a project ↗</Link><Link to="/pricing/">See pricing ↗</Link><a href="#our-products">Try our products ↓</a></div>
    </div>{children}</div>
    <div className="v-mist" aria-hidden="true"/>
  </div></section>;
}
export function Proof(){
  return <section id="home-trust" className="v15 v-wrap v-proof">
    <div><small>Clients & collaborators</small><Link className="v-link" to="/about/">Meet the team ↗</Link></div>
    <div>{PARTNER_BRANDS.slice(0,7).map(b=><a data-logo={b.id} href={b.href} key={b.id} target="_blank" rel="noreferrer" title={b.name}><img src={b.src} width="112" height="66" alt={b.alt}/></a>)}</div>
  </section>;
}
export function Reviews(){
  return <section className="v15 v-wrap v-reviews"><h2>Reviews & profiles<span>.</span></h2>
    <StudioListings/></section>;
}
export function Capabilities({home=false}){
  return <section className="v15 v-wrap v-space" id="services">
    {home?<div className="v-between"><h2>What we build<span>.</span></h2><Link to="/services/#directory" className="v-link">All services ↗</Link></div>:<div className="v-between"><h1>Software <em>services</em><span>.</span></h1><div aria-hidden="true" className="v-thread"/></div>}
    <div className="v-core">{core.map(([slug,name,desc],i)=>{
      const Icon=icons[i];
      return <Link key={slug} to={'/services/'+slug+'/'}><MistMark Icon={Icon}/><h3>{name} <TbArrowUpRight/></h3><p>{desc}</p></Link>;
    })}</div>
    {home?<nav aria-label="Popular systems" className="v-quick">
      {Object.entries({school:'Schools',restaurant:'Restaurants',hospital:'Clinics',pos:'Retail POS',inventory:'Inventory',crm:'CRM',hrms:'HRMS',erp:'ERP'}).map(([k,label])=><Link key={k} to={solutionBySlug[k].path}>{label}</Link>)}
      <Link to="/services/#solutions">All systems →</Link></nav>:<div className="v-links"><a href="#directory" className="v-button">Browse all services ↓</a><a href="#solutions">Business & industry software ↓</a><a href="#pricing">See pricing ↓</a></div>}
  </section>;
}
export function Pricing({page=false}){
  const Heading=page?'h1':'h2';
  return <section id="pricing" className="v15 v-pricing v-space"><div className="v-wrap">
    {page&&<Seo title="Website, app and custom software pricing | BalochDev" description="Compare starting prices for websites from $200, business apps from $1,400 and custom platforms from $2,200. Request a scoped quote without paying online." canonicalPath="/pricing/"/>}
    <div className="v-between"><div><small>Starting prices · USD</small><Heading>Plan your <em>budget</em><span>.</span></Heading></div><div aria-hidden="true" className="v-thread"/></div>
    <p>Choose the closest example. Tell us which pages or features you need and we’ll send a written quote before work begins.</p>
    <div className="v-plans">{plans.map(([name,price,desc,features],i)=><div key={name}>
      <h3>{name}</h3><strong>{price}</strong><p>{desc}</p>
      <ul>{features.map(text=><li key={text}><TbCheck aria-hidden/>{text}</li>)}</ul>
      <Link to={'/contact/?plan='+i+'#contact-form'} className="v-button" aria-label={'Request a quote for '+name}>Request a quote ↗</Link>
    </div>)}</div>
    <p>Need five or six pages, an online shop or a data import? We’ll price the extra work separately. Large ERP and CRM projects can reach $25,000 or more. Requesting a quote is free.</p>
    {page ? <div className="v-quote-guide">
      <h2>How your quote works<span>.</span></h2>
      <ol>
        <li><h3>Choose a starting point</h3><p>Pick the closest plan. Your choice follows you to the contact form. Tell us what someone should be able to do on your site or app.</p></li>
        <li><h3>Agree on what to build</h3><p>For a website, list the pages you need. For an app, describe who signs in, what they can change and which tools it should connect to.</p></li>
        <li><h3>Review the written quote</h3><p>Save your ticket number. We’ll confirm the features, timeline and price with you before you decide. No payment is taken here.</p></li>
      </ol>
      <Channels/>
    </div> : <Link to="/pricing/" className="v-link">How your quote works ↗</Link>}
  </div></section>;
}
export function Channels(){
  return <div className="v-links"><a href={WHATSAPP_CHAT_URL}><FaWhatsapp/> WhatsApp</a><a href="https://t.me/balochdev"><FaTelegramPlane/> Telegram community</a><Link to="/contact/#contact-form">Private enquiry ↗</Link></div>;
}
const proof={school:['gbhsh','Result day in Hoshab'],hospital:['darman','Darman'],restaurant:['mango-restaurant','ManGo Restaurant'],documents:['rimdan','Rimdan DMS'],pos:['shabash','Shbash'],learning:['theory-of-you','Theory of You'],appointments:['findus','FindUs'],cms:['doch','DOCH'],'ecommerce-management':['toledo-locks','Toledo & Co.'],'mobile-app-development':['darman','Darman']};
const evidence={
 school:'School staff set the release time. Families look up a result with the year, class and roll number from the exam slip.',
 hospital:'Darman connects a doctor directory to booking, video and chat. The patient app shows one part of a larger clinic workflow.',
 restaurant:'ManGo tracks incoming orders, sends Telegram alerts and records orders in Google Sheets.',
 documents:'Rimdan lets a team create, search and track documents with controlled access on desktop and mobile.',
 pos:'Shbash connects a Bahrain storefront with an admin area, rewards and BenefitPay. This example covers the online side of retail.',
 learning:'Theory of You organises introductory AI lessons into an online academy for developers and creators.',
 appointments:'FindUs lets households in Karachi compare offers from local tradespeople before booking.',
 cms:'DOCH presents the stories behind Balochi embroidery in two languages, English and Balochi.',
 'ecommerce-management':'Toledo & Co. lets trade buyers browse hardware by category and download a PDF catalogue.',
 'mobile-app-development':'Darman brings doctor discovery, booking and remote consultations together in an Android app.'
};
function WorkExample({slug}){
  const [id,name]=proof[slug];
  const src=id==='gbhsh'?'/portfolio/gbhsh/cover.png':projects.find(p=>p.slug===id)?.cover;
  return <a className="v-example" href={id==='gbhsh'?'/portfolio/gbhsh/':'/projects/'+id+'/'}>
    <img alt={name+' project'} src={src} loading="lazy"/><div><small>From our portfolio</small><h3>{name} ↗</h3><p>{evidence[slug]}</p></div>
  </a>;
}
export function ServiceExamples(){
  return <section className="v15 v-wrap v-space"><div className="v-between"><h2>See the work<span>.</span></h2><Link className="v-link" to="/portfolio/">All projects ↗</Link></div>
    <div className="v-examples">{['school','restaurant','hospital'].map(slug=><WorkExample key={slug} slug={slug}/>)}</div>
    <div className="v-chapter"><h2>Before you start<span>.</span></h2><FaqAccordion items={HOME_FAQS.slice(0,5)} defaultOpenIndex={null}/></div>
    <div className="v-links"><Link className="v-button" to="/contact/#contact-form">Request a quote ↗</Link><Link to="/apps/">Explore our products ↗</Link></div>
  </section>;
}
export function Solution({item:s}){
  const project = proof[s.slug];
  const erp = s.slug === 'erp';
  const [pilot, costs] = scope[s.slug];
  const [plan, price] = plans[singleWorkflow.has(s.slug) ? 1 : 2];
  const quote = '/contact/?service='+s.slug+'#contact-form';
  const title = erp ? 'Custom ERP software development' : s.title;
  const intro = erp ? 'BalochDev builds enterprise resource planning (ERP) software that connects sales, purchasing, inventory and accounting across branches.' : s.intro;
  return <article className="v15 service-scope">
    <Seo title={title+' | BalochDev'} description={erp ? intro : intro+' Explore the workflow and request a quote.'} canonicalPath={s.path}
      jsonLd={{'@context':'https://schema.org','@type':'Service',name:title,serviceType:s.title,description:intro,url:'https://balochdev.com'+s.path,provider:{'@type':'Organization',name:'BalochDev',url:'https://balochdev.com/'}}}/>
    <header className="v-paper v-space"><div className="v-wrap">
      <Link className="v-link" to="/services/#solutions">← {s.group}</Link>
      <h1>{title}<span>.</span></h1><p>{intro}</p>
      <div className="v-links"><Link className="v-button" to={quote}>Request a quote ↗</Link><a href="#pricing">What it costs ↓</a></div>
    </div></header>
    <section className="v-wrap v-chapter">
      <div><small>Proposed first release</small><h2>{decisions[s.slug]}</h2></div>
      <div><p>{pilot}</p><ul>{s.modules.map(m=><li key={m}><TbCheck aria-hidden/>{m}</li>)}</ul></div>
    </section>
    {project && <div className="v-wrap service-proof"><WorkExample slug={s.slug}/></div>}
    {s.slug==='school' && <nav className="v-wrap v-links" aria-label="School project resources">
      <a href="https://www.gbhsh.edu.pk/" target="_blank" rel="noopener noreferrer">Visit GBHS Hoshab ↗</a>
      <a href="/portfolio/gbhsh/checklist/">Printable result day checklist ↗</a>
    </nav>}
    {erp ? <ErpExample/> : <section className="v-wrap service-day"><small>Example workflow</small><p>{s.flow}</p></section>}
    <section id="pricing" className="v-pricing"><div className="v-wrap v-chapter">
      <div><small>{plan} · Starting price in USD</small><h2>From {price}</h2></div>
      <div><p>{costs}</p>
        <p>{erp ? 'The starting price covers a focused first phase. A full ERP rollout across several branches can cost $25,000 or more.' : 'This is a guide for the first version. We’ll confirm the features, timeline and total in writing before work begins.'}</p>
        <div className="v-links"><Link className="v-button" to={quote}>Request a quote ↗</Link>
        <Link to="/pricing/" className="v-link">Compare plans ↗</Link></div>
      </div>
    </div></section>
    <section className="v-wrap v-chapter"><h2>Where to start<span>.</span></h2>
      <div><p>{s.question}</p>
        <Link className="v-link" to={quote}>Tell us about your project ↗</Link></div></section>
    <nav aria-label="Related services" className="v-wrap v-links service-related">
      <strong>Related services</strong>
      {[...new Set([...s.related,...(erp?['crm','supply-chain']:[])])].map(k=><Link key={k} to={solutionBySlug[k].path}>{solutionBySlug[k].name} ↗</Link>)}
    </nav>
  </article>;
}
