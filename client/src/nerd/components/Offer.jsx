import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TbArrowUpRight,TbBrowser,TbDeviceMobile,TbDeviceDesktop,TbCloud,TbBuildingStore,TbAutomation } from 'react-icons/tb';
import { TbCheck } from 'react-icons/tb';
import { FaWhatsapp, FaTelegramPlane } from 'react-icons/fa';
import { WHATSAPP_CHAT_URL } from '../lib/socialLinks';
import { core,solutions,solutionBySlug } from '../data/solutions.mjs';
import { StudioListings } from './StudioProfiles';
import { PARTNER_BRANDS } from '../data/partnerBrands';
import { studioIntro } from '../data/studioIntro.mjs';
import Seo from '../seo/Seo';
import projects from '../data/projects';
import FaqAccordion from './FaqAccordion';
import { HOME_FAQS } from '../data/homeFaqs';

export const plans=[
 ['Website','$200','For a business that needs a clear place to send potential customers.',['One landing page','Mobile and desktop layouts','Customer enquiry form']],
 ['Business app','$1,400','For a team ready to move one daily task out of spreadsheets.',['One core workflow','User sign-in','Admin view for your team']],
 ['Custom platform','$2,200','For a service with several user roles and connected tools.',['Role-based access','Reporting for your team','Integration plan']],
];
const icons=[TbBrowser,TbDeviceMobile,TbDeviceDesktop,TbCloud,TbBuildingStore,TbAutomation];
export function Banner(){
  return <section className="v15 v-hero v-paper"><div className="v-wrap">
    <small>Custom software studio · Est. 2024</small>
    <h1>Websites, apps and<br/> <em>business software</em><span>.</span></h1>
    <p>{studioIntro}</p>
    <div className="v-links"><Link to="/contact/#contact-form" className="v-button">Start a project ↗</Link><Link to="/pricing/">See pricing ↗</Link><a href="#our-products">Try our products ↓</a></div>
    <div className="v-mist" aria-hidden="true"/>
  </div></section>;
}
export function Proof(){
  return <section id="home-trust" className="v15 v-wrap v-proof">
    <div><small>Clients & collaborators</small><p>Founded in Balochistan in 2024. <Link className="v-link" to="/about/">Meet the team ↗</Link></p></div>
    <div>{PARTNER_BRANDS.slice(0,7).map(b=><a href={b.href} key={b.id} target="_blank" rel="noreferrer" title={b.name}><img src={b.src} width="88" height="52" alt={b.alt}/></a>)}</div>
  </section>;
}
export function Reviews(){
  return <section className="v15 v-wrap v-reviews"><h2>Reviews & profiles<span>.</span></h2>
    <StudioListings/></section>;
}
export function Capabilities({home=false}){
  return <section className="v15 v-wrap v-space" id="services">
    {home?<div className="v-between"><h2>What we build<span>.</span></h2><Link to="/services/" className="v-link">All services ↗</Link></div>:<div className="v-between"><h1>Software <em>services</em><span>.</span></h1><div aria-hidden="true" className="v-thread"/></div>}
    <div className="v-core">{core.map(([slug,name,desc],i)=>{
      const Icon=icons[i];
      return <Link key={slug} to={'/services/'+slug+'/'}><Icon aria-hidden/><h3>{name} <TbArrowUpRight/></h3><p>{desc}</p></Link>;
    })}</div>
    {home?<nav aria-label="Popular systems" className="v-links v-quick">
      {Object.entries({school:'Schools',restaurant:'Restaurants',hospital:'Clinics',pos:'Retail POS',inventory:'Inventory',crm:'CRM',hrms:'HRMS',erp:'ERP'}).map(([k,label])=><Link key={k} to={solutionBySlug[k].path}>{label}</Link>)}
      <Link to="/services/#solutions">All systems →</Link></nav>:<div className="v-links"><a href="#solutions" className="v-button">Find a system ↓</a><a href="#pricing">See pricing ↓</a></div>}
  </section>;
}
export function Pricing({page=false}){
  const Heading=page?'h1':'h2';
  return <section id="pricing" className="v15 v-pricing v-space"><div className="v-wrap">
    {page&&<Seo title="Website, app and custom software pricing | BalochDev" description="Compare starting prices for websites from $200, business apps from $1,400 and custom platforms from $2,200. Request a scoped quote without paying online." canonicalPath="/pricing/"/>}
    <div className="v-between"><div><small>Starting prices · USD</small><Heading>Plan your <em>budget</em><span>.</span></Heading></div><div aria-hidden="true" className="v-thread"/></div>
    <div className="v-plans">{plans.map(([name,price,desc,features],i)=><div key={name}>
      <h3>{name}</h3><strong>{price}</strong><p>{desc}</p>
      <ul>{features.map(text=><li key={text}><TbCheck aria-hidden/>{text}</li>)}</ul>
      <Link to={'/contact/?plan='+i+'#contact-form'} className="v-button" aria-label={'Request a quote for '+name}>Request a quote ↗</Link>
    </div>)}</div>
    <p>Large ERP and CRM systems can cost $25,000 or more, depending on the features and systems you need. We’ll confirm a written quote first. No payment is taken here.</p>
    {page&&<Channels/>}
  </div></section>;
}
export function Channels(){
  return <div className="v-links"><a href={WHATSAPP_CHAT_URL}><FaWhatsapp/> WhatsApp</a><a href="https://t.me/balochdev"><FaTelegramPlane/> Telegram community</a><Link to="/contact/#contact-form">Private enquiry ↗</Link></div>;
}
export function Directory(){
  const [query,search]=useState('');
  const term=query.trim().toLowerCase();
  const filtered=solutions.filter(s=>(s.title+' '+s.modules.join(' ')).toLowerCase().includes(term));
  const hints={'Business management':'ERP, CRM, HR and stock','Industry software':'Schools, clinics, retail and more',Applications:'Desktop and mobile'};
  return <section id="solutions" className="v15 v-paper v-space"><div className="v-wrap">
    <div className="v-between"><h2>Find your system<span>.</span></h2>
      <input type="search" aria-label="Search software solutions" placeholder="Try school, ERP or stock" value={query} onChange={e=>search(e.target.value)}/></div>
    {!filtered.length&&<p>No match. Try a shorter search or <Link className="v-link" to="/contact/">describe your workflow</Link>.</p>}
    {[...new Set(filtered.map(s=>s.group))].map(group=><details className="v-group" key={group+Boolean(term)} open={term?true:undefined}>
      <summary><strong>{group}</strong><span>{term?filtered.filter(s=>s.group===group).length+' found':hints[group]}</span></summary><div>
      {filtered.filter(s=>s.group===group).map(s=><Link to={s.path} key={s.slug}>{s.name} {s.abbr&&'('+s.abbr+')'} <TbArrowUpRight/></Link>)}
    </div></details>)}
  </div></section>;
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
  const project=proof[s.slug];
  return <article className="v15">
    <Seo title={s.title+' | BalochDev'} description={s.intro+' Explore the workflow and request a quote.'} canonicalPath={s.path}
      jsonLd={{'@context':'https://schema.org','@type':'Service',name:s.title,description:s.intro,url:'https://balochdev.com'+s.path,provider:{'@type':'Organization',name:'BalochDev',url:'https://balochdev.com/'}}}/>
    <header className="v-paper v-space"><div className="v-wrap"><Link className="v-link" to="/services/#solutions">← {s.group}</Link>
      <h1>{s.title}<span>.</span></h1><p>{s.intro}</p>
      <Link className="v-button" to={'/contact/?service='+s.slug+'#contact-form'}>Discuss this system ↗</Link></div></header>
    <div className="v-wrap">
      <section className="v-chapter"><h2>A typical day<span>.</span></h2><div><p>{s.flow}</p><small>What we can build</small>{s.modules.map(m=><p key={m}>↳ {m}</p>)}</div></section>
      {project&&<WorkExample slug={s.slug}/>}
      <section className="v-chapter"><h2>Before we quote<span>.</span></h2><div><p>{s.question}</p><p>Bring an example of how you handle {s.modules[0].toLowerCase()} today. Remove personal data. Together we’ll decide who needs access and what to build first.</p>
        <Link to="/pricing/" className="v-link">Compare starting prices ↗</Link></div></section>
      <div className="v-links v-space"><Link className="v-button" to={'/contact/?service='+s.slug+'#contact-form'}>Request a quote ↗</Link>
        {s.related.map(k=><Link key={k} to={solutionBySlug[k].path}>{solutionBySlug[k].name} ↗</Link>)}</div>
    </div></article>;
}
