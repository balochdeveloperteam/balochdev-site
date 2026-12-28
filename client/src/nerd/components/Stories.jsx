import { useState } from 'react';
import { Link } from 'react-router-dom';
import MistMark from './MistMark';
import { editions } from '../data/projectEditions.mjs';
import './storyEditions.css';
import { TbCake,TbPlant,TbFileSearch,TbHeartbeat,TbMapPin,TbMessages,TbPackage,TbDeviceMobile,TbCode,TbMusic,TbChefHat,TbSchool,TbNeedleThread,TbBook,TbLock,TbShoppingBag,TbArrowUpRight } from 'react-icons/tb';
import projects from '../data/projects';
import ImageLightbox from './ImageLightbox';
import Seo from '../seo/Seo';
import { isSitemapExcludedPath } from '../seo/siteSeo';

const school = { slug:'gbhsh', liveUrl:'https://www.gbhsh.edu.pk/', title:'Result day in Hoshab', industry:'Education', category:'client',
  cover:'/portfolio/gbhsh/cover.png', tagline:'A school takes charge of exam results, from the first class list to a parent’s phone.' };
const priority = ['gbhsh','kebriya','darman','rimdan','doha-gardening','mango-restaurant','doch','findus'];
const all = [school,...projects.filter(p=>p.slug)].sort((a,b)=>
  (priority.indexOf(a.slug) < 0 ? 99 : priority.indexOf(a.slug)) - (priority.indexOf(b.slug) < 0 ? 99 : priority.indexOf(b.slug)));
const path = p=>p===school?'/portfolio/gbhsh/':'/projects/'+p.slug+'/';
const palettes=['#e2edff','#faebda','#d7edeb','#e9e6fa','#f6e1d5','#e7edcc'];
const stories = {
  kebriya:['A bakery window on a phone'],
  'doha-gardening':['Finding a gardener in Doha'],
  rimdan:['A record worth keeping'],
  darman:['A doctor on the other end'],
  findus:['Finding a tradesperson in Karachi'],
  'bezan-ai':['A conversation in Balochi'],
  'baloch-mart':['One order across several products'],
  'balochdev-app':['The studio in your pocket'],
  'codemaster-pro':['Learning between sessions'],
  soroz:['A song in your language'], 'mango-restaurant':['From the order to the kitchen'],
  'theory-of-you':['A first lesson in AI'], doch:['Embroidery, told in two languages'],
  iinta:['A magazine with a marketplace'], 'toledo-locks':['Finding the right lock'], shabash:['A second visit to the store'],
};
function StoryLink({p,children,...props}) {
  return p===school?<a href={path(p)} {...props}>{children}</a>:<Link to={path(p)} {...props}>{children}</Link>;
}
const services = {
  kebriya:'web', 'doha-gardening':'web', rimdan:'documents', darman:'hospital', findus:'appointments',
  'mango-restaurant':'restaurant', 'theory-of-you':'learning', doch:'ecommerce', shabash:'ecommerce',
  'toledo-locks':'ecommerce-management', iinta:'cms', 'bezan-ai':'ai-development', soroz:'ai-development',
  'codemaster-pro':'android-app-development', 'baloch-mart':'delivery', 'balochdev-app':'mobile-app-development'
};
const number = i=>String(i).padStart(2,'0');
function ScreenHeading({children}){
  const words=children.split(' ');
  return <>{words.slice(0,-2).join(' ')} <em>{words.slice(-2).join(' ')}</em><span>.</span></>;
}
export function Gallery({home=false}) {
  const [filter,set]=useState('all');
  const list=home?all.slice(1,3):all.slice(1).filter(p=>filter==='all'||p.category===filter);
  return <section className="v15 v-index" id="selected-work">
    <div className="v-wrap v-space">
      <div className="v-between">{home?<h2>Selected work<span>.</span></h2>:<h1>Project <em>stories</em><span>.</span></h1>}
        {home?<Link className="v-link" to="/portfolio/">All projects ↗</Link>:<div className="v-tabs" role="group" aria-label="Filter projects">
          {Object.entries({all:'All work',client:'Client projects',balochdev:'Our products'}).map(([k,label])=><button type="button" key={k} aria-pressed={filter===k} onClick={()=>set(k)}>{label}</button>)}
        </div>}
      </div>
      {filter!=='balochdev'&&<div className="story-feature"><StoryLink p={school} className="v-feature">
        <img src={school.cover} width="1200" height="630" alt="The Hoshab school portal on a laptop and phone" loading={home?'lazy':'eager'}/>
        <div><small>01 / Education · Hoshab</small><h2>From the class list to a <em>parent’s phone.</em></h2>
          <p>How a school took charge of publishing exam results, one class at a time.</p><strong>Read the story ↗</strong>
        </div>
      </StoryLink><div className="story-out"><Destinations p={school}/></div></div>}
      <div className="v-gallery">{list.map((p,i)=><div key={p.slug}><StoryLink p={p} className="v-story">
        <div className="v-scene" style={{backgroundColor:palettes[all.indexOf(p)%palettes.length]}}>
          <img src={p.cover||p.images?.[0]||p.logo} alt={p.title+(p.coverIsConcept?' concept':' project')} loading={home||i>1?'lazy':'eager'}/>
        </div>
        <div className="v-caption"><div><small>{number(all.indexOf(p)+1)} / {p.industry}{p.coverIsConcept?' · Concept':p.underDevelopment?' · In development':''}</small>
          <h3>{p.title}</h3><p>{stories[p.slug]?.[0]}</p></div><TbArrowUpRight aria-hidden/></div>
      </StoryLink><div className="story-out"><Destinations p={p}/></div></div>)}</div>
    </div>
  </section>;
}
export function Portfolio(){
  return <><Seo title="Software projects & case studies | BalochDev" description="Explore BalochDev client projects, from a school results portal in Hoshab to restaurant operations, mobile health, e-commerce and multilingual software." canonicalPath="/portfolio/"
    ogImage={school.cover} jsonLd={{'@context':'https://schema.org','@type':'ItemList',itemListElement:all.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:'https://balochdev.com'+path(p)}))}}/>
    <Gallery/><div className="v15 v-wrap v-between v-space"><a className="v-link" href="/portfolio/balochdev-monograph-2026.pdf">Read the portfolio PDF ↗</a><Link className="v-button" to="/contact/">Discuss a project ↗</Link></div></>;
}
const motifs={
  kebriya:TbCake, 'doha-gardening':TbPlant, rimdan:TbFileSearch, darman:TbHeartbeat, findus:TbMapPin,
  'bezan-ai':TbMessages, 'baloch-mart':TbPackage, 'balochdev-app':TbDeviceMobile, 'codemaster-pro':TbCode,
  soroz:TbMusic, 'mango-restaurant':TbChefHat, 'theory-of-you':TbSchool, doch:TbNeedleThread,
  iinta:TbBook, 'toledo-locks':TbLock, shabash:TbShoppingBag
};
function Destinations({p}) {
  return <>
    {p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noopener noreferrer">{p===school?'Visit GBHS Hoshab':p.underDevelopment?'Open preview':'Visit live site'} ↗</a>}
    {p.androidUrl&&<a href={p.androidUrl} target="_blank" rel="noopener noreferrer">Google Play ↗</a>}
    {p.previewRequiresAccess&&<Link to={'/contact/?project='+p.slug+'#contact-form'}>Request a demo ↗</Link>}
  </>;
}

export function CaseStudy({project:p,seoHead}) {
  const [zoom,set]=useState(null);
  const pictures=[...new Set([p.cover,...(p.images||[]),p.caseStudyPanel?.image].filter(Boolean))];
  const heading=stories[p.slug][0];
  const [title,note,intro,...chapters]=editions[p.slug];
  const index=all.indexOf(p), next=all[(index+1)%all.length];
  const details=[['Project brief',p.challenge],['Implementation',p.solution],['Features',p.features],['Delivery notes',p.results]]
    .filter(([,body])=>body?.length);
  function picture(i){
    if (!pictures[i]) return null;
    return <button key={i} type="button" className="story-picture" onClick={()=>set(i)} aria-label={'Enlarge '+p.title+' image '+(i+1)}>
      <img src={pictures[i]} alt={i===0?title+(p.coverIsConcept?' artwork':' on desktop and mobile'):p.title+' project screen '+(i+1)} loading={i?'lazy':'eager'}/></button>;
  }
  return <article className="v15 v-case">
    <Seo {...seoHead} type="article" ogImage={p.cover} noindex={isSitemapExcludedPath(path(p))}/>
    <header className="v-paper">
      <div className="v-wrap">
        <nav className="story-bar" aria-label="Case study"><Link to="/portfolio/">← All projects</Link>
          <Destinations p={p}/>
          {!p.liveUrl&&!p.androidUrl&&!p.previewRequiresAccess&&<Link to="/contact/#contact-form">Ask about this project ↗</Link>}
        </nav>
        <div className="v-center">
          <small>{p.title} · {p.coverIsConcept?'Concept':p.industry}</small>
          <h1>{heading}<span>.</span></h1>
          <p>{intro}</p>
          <nav className="v-links v-read" aria-label="Explore this project">
            <a className="v-button" href="#story">Read the case ↓</a>
            <button type="button" className="v-link" onClick={()=>set(0)}>{pictures.length>1?'View '+pictures.length+' screens':'View concept'} ↗</button>
          </nav>
          <div className="story-stage">
            <div className="story-note" aria-hidden="true">{note}
              <svg viewBox="0 0 100 56" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M8 3Q13 59 87 39M69 30l22 8-14 15"/>
              </svg>
            </div>
            {picture(0)}
            <MistMark Icon={motifs[p.slug]}/>
          </div>
        </div>
      </div>
    </header>
    <nav id="story" className="story-strip" aria-label="Story chapters"><div className="v-wrap">
      {chapters.map(([name],i)=><a key={name} href={'#chapter-'+i}><small>{number(i+1)} / {['The brief','Design','In practice'][i]}</small>{name} ↘</a>)}
    </div></nav>
    <div className="v-wrap">
      {chapters.map(([name,body],i)=><section key={name} id={'chapter-'+i} className={'story-spread '+(pictures[i+1]?'':'story-text')}>
        <div><small><b>{number(i+1)}</b> {p.title}</small><h2><ScreenHeading>{name}</ScreenHeading></h2><p>{body}</p></div>
        {picture(i+1)}
      </section>)}
      {pictures.length>4&&<div className="v-gallery">{pictures.map((_,i)=>i>=4?picture(i):null)}</div>}
      <section className="story-desk">
        <div><small>{p.industry}</small><h2>Project <em>notes</em><span>.</span></h2>
          <p>{[p.year,p.clientLocation,p.duration,p.coverIsConcept?'Concept artwork':p.underDevelopment?'In development':null].filter(Boolean).join(' / ')}</p>
          <nav className="v-links" aria-label="Project links"><Destinations p={p}/>
            {p.instagramUrl&&<a href={p.instagramUrl}>Instagram ↗</a>}
            {p.articlePath&&<Link to={p.articlePath}>Read article ↗</Link>}
          </nav>
        </div>
        <div>
          {details.map(([label,body])=><details key={label}><summary>{label}</summary>
            {(Array.isArray(body)?body:[body]).map((line,i)=><p key={i}>{line}</p>)}</details>)}
          {p.stack?.length>0&&<details><summary>Technology</summary><p>{p.stack.join(' · ')}</p></details>}
          {p.team?.length>0&&<details><summary>Credits</summary>{p.team.map(m=><p key={m.name}>{m.name} · {m.role}</p>)}</details>}
          {p.coverIsConcept&&<p>{p.tagline}</p>}
        </div>
      </section>
      <div className="v-links story-end"><Link className="v-button" to="/contact/#contact-form">Plan a similar project ↗</Link>
        <Link to={'/services/'+services[p.slug]+'/'}>Related service ↗</Link><Link to="/pricing/">Explore pricing ↗</Link></div>
      <StoryLink className="v-next" p={next}><div><small>Next story / {next.industry}</small><h2>{next.title} ↗</h2></div>
        <img loading="lazy" src={next.cover} alt=""/></StoryLink>
    </div>
    {zoom!==null&&<ImageLightbox images={pictures} index={zoom} alt={p.title} onClose={()=>set(null)} onIndexChange={set}/>}
  </article>;
}
