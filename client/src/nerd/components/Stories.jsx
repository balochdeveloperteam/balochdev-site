import { useState } from 'react';
import { Link } from 'react-router-dom';
import { TbArrowUpRight } from 'react-icons/tb';
import projects from '../data/projects';
import ImageLightbox from './ImageLightbox';
import Seo from '../seo/Seo';
import { isSitemapExcludedPath } from '../seo/siteSeo';

const school = { slug:'gbhsh', title:'Result day in Hoshab', industry:'Education', category:'client',
  cover:'/portfolio/gbhsh/cover.png', tagline:'A school takes charge of exam results, from the first class list to a parent’s phone.' };
const priority = ['gbhsh','kebriya','darman','rimdan','doha-gardening','mango-restaurant','doch','findus'];
const all = [school,...projects.filter(p=>p.slug)].sort((a,b)=>
  (priority.indexOf(a.slug) < 0 ? 99 : priority.indexOf(a.slug)) - (priority.indexOf(b.slug) < 0 ? 99 : priority.indexOf(b.slug)));
const path = p=>p===school?'/portfolio/gbhsh/':'/projects/'+p.slug+'/';
const palettes=['#e2edff','#faebda','#d7edeb','#e9e6fa','#f6e1d5','#e7edcc'];
const stories = {
  kebriya:['A bakery window on a phone','How can someone browse the counter before they walk through the door?','The catalogue gives each product room on a small screen and keeps the larger desktop layout easy to scan.'],
  'doha-gardening':['Finding a gardener in Doha','What does a customer need to know before asking for a visit?','The service pages separate landscape projects from ongoing garden care, giving each enquiry a starting point.'],
  rimdan:['A record worth keeping','Which copy is current, and where did it go?','A document starts with a record. The team can organise it, find it again and follow its status without hunting through folders.'],
  darman:['A doctor on the other end','How does a patient get from a name in a directory to a conversation?','Darman connects doctor discovery and appointment booking with video and chat in the same Android app.'],
  findus:['Finding a tradesperson in Karachi','How can a household find the right trade and arrange a visit?','The marketplace brings local discovery and booking together so a customer can move from a search to a service request.'],
  'bezan-ai':['A conversation in Balochi','What changes when the language of a question matters as much as the answer?','Bezan puts Balochi alongside Persian, Arabic, Urdu and English in a multilingual assistant.'],
  'baloch-mart':['One order across several products','Where should an order go when it starts inside another product?','The proposed service brings ordering, fulfilment and support together. This is a concept, with the delivery workflow still in development.'],
  'balochdev-app':['The studio in your pocket','What should a mobile companion make easier?','This project is in planning. The illustration shows a direction for the product rather than a released screen.'],
  'codemaster-pro':['Learning between sessions','What can a developer learn in a short session on a phone?','CodeMaster Pro brings programming practice to Android. The store listing gives learners the current release and device requirements.'],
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
      {filter!=='balochdev'&&<StoryLink p={school} className="v-feature">
        <img src={school.cover} width="1200" height="630" alt="The Hoshab school portal on a laptop and phone" loading={home?'lazy':'eager'}/>
        <div><small>01 / Education · Hoshab</small><h2>From the class list to a <em>parent’s phone.</em></h2>
          <p>How a school took charge of publishing exam results, one class at a time.</p><strong>Read the story ↗</strong>
        </div>
      </StoryLink>}
      <div className="v-gallery">{list.map((p,i)=><StoryLink key={p.slug} p={p} className="v-story">
        <div className="v-scene" style={{backgroundColor:palettes[all.indexOf(p)%palettes.length]}}>
          <img src={p.cover||p.images?.[0]||p.logo} alt={p.title+(p.coverIsConcept?' concept':' project')} loading={home||i>1?'lazy':'eager'}/>
        </div>
        <div className="v-caption"><div><small>{number(all.indexOf(p)+1)} / {p.industry}{p.coverIsConcept?' · Concept':p.underDevelopment?' · In development':''}</small>
          <h3>{p.title}</h3><p>{stories[p.slug]?.[0]}</p></div><TbArrowUpRight aria-hidden/></div>
      </StoryLink>)}</div>
    </div>
  </section>;
}
export function Portfolio(){
  return <><Seo title="Software projects & case studies | BalochDev" description="Explore BalochDev client projects, from a school results portal in Hoshab to restaurant operations, mobile health, e-commerce and multilingual software." canonicalPath="/portfolio/"
    ogImage={school.cover} jsonLd={{'@context':'https://schema.org','@type':'ItemList',itemListElement:all.map((p,i)=>({'@type':'ListItem',position:i+1,name:p.title,url:'https://balochdev.com'+path(p)}))}}/>
    <Gallery/><div className="v15 v-wrap v-between v-space"><a className="v-link" href="/portfolio/balochdev-monograph-2026.pdf">Read the portfolio PDF ↗</a><Link className="v-button" to="/contact/">Discuss a project ↗</Link></div></>;
}
export function CaseStudy({project:p,seoHead}) {
  const [zoom,set]=useState(null);
  const pictures=[...new Set([p.cover,...(p.images||[]),p.caseStudyPanel?.image].filter(Boolean))];
  const [heading,ask,answer]=stories[p.slug]||[p.title];
  const index=all.indexOf(p), next=all[(index+1)%all.length];
  const parts=[['The challenge',ask||'The brief',p.challenge],['The approach',!p.challenge&&ask?ask:'How it works',p.solution||answer],['The product','Inside '+p.title,p.features],['The outcome','What changed',p.results]].filter(r=>r[2]?.length);
  function picture(i){
    if (!pictures[i]) return null;
    return <button key={i} className="v-scene" onClick={()=>set(i)} aria-label={'Enlarge '+p.title+' image '+(i+1)} style={{backgroundColor:palettes[(index+i)%palettes.length]}}>
      <img src={pictures[i]} alt={p.title+(p.coverIsConcept?' concept':' interface '+(i+1))} loading={i?'lazy':'eager'}/></button>;
  }
  return <article className="v15 v-case">
    <Seo {...seoHead} ogImage={p.cover} noindex={isSitemapExcludedPath(path(p))}/>
    <header className="v-paper"><div className="v-wrap">
      <Link to="/portfolio/" className="v-link">← All projects</Link>
      <div className="v-center"><small>{p.title} · {p.industry}</small><h1><ScreenHeading>{heading}</ScreenHeading></h1>
      <p>{p.tagline}</p>
      <div className="v-links">{[p.year,p.clientLocation,p.duration,p.coverIsConcept?'Concept artwork':p.underDevelopment?'In development':null].filter(Boolean).join('  /  ')}</div>
      <nav className="v-links v-read"><a className="v-button" href="#story">Read the story ↓</a>{pictures.length>1&&<button type="button" className="v-link" onClick={()=>set(0)}>View {pictures.length} screens ↗</button>}</nav>
      {picture(0)}</div></div></header>
    <div className="v-wrap" id="story">
      <div className="v-links v-space">
        {p.liveUrl&&<a href={p.liveUrl} target="_blank" rel="noreferrer">{p.previewRequiresAccess?'Request preview access':p.underDevelopment?'Open preview':'Visit website'} ↗</a>}
        {p.androidUrl&&<a href={p.androidUrl}>Google Play ↗</a>}{p.instagramUrl&&<a href={p.instagramUrl}>Instagram ↗</a>}
        {p.articlePath&&<Link to={p.articlePath}>Read article ↗</Link>}<Link to="/contact/#contact-form">Plan a similar project ↗</Link>
      </div>
      {parts.map(([label,title,content],i)=><section key={label} className="v-chapter">
        <div><small><b>{number(i+1)}</b> {label}</small><h2>{title}<span>.</span></h2></div>
        <div>{(Array.isArray(content)?content:[content]).map((line,j)=><p key={j}>{line}</p>)}</div>
        {picture(i+1)}
      </section>)}
      {p.caseStudyPanel&&<section className="v-chapter"><h2>{p.caseStudyPanel.heading}</h2><p>{p.caseStudyPanel.body}</p></section>}
      {pictures.length>parts.length+1&&<div className="v-gallery">{pictures.map((_,i)=>i>parts.length?picture(i):null)}</div>}
      <div className="v-chapter">{p.stack?.length>0&&<div><small>Technology</small><p>{p.stack.join(' · ')}</p></div>}
      {p.team?.length>0&&<div><small>Credits</small>{p.team.map(m=><p key={m.name}>{m.name} · {m.role}</p>)}</div>}</div>
      <div className="v-between v-space"><Link className="v-link" to={'/services/'+services[p.slug]+'/'}>Related service ↗</Link><Link className="v-button" to="/pricing/">Explore pricing ↗</Link></div>
      <StoryLink className="v-next" p={next}><div><small>Next story / {next.industry}</small><h2>{next.title} ↗</h2></div>
        <img loading="lazy" src={next.cover} alt=""/></StoryLink>
    </div>
    {zoom!==null&&<ImageLightbox images={pictures} index={zoom} alt={p.title} onClose={()=>set(null)} onIndexChange={set}/>}
  </article>;
}
