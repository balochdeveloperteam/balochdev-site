import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { specialties, practices } from '../data/specialties.mjs';
import projects from '../data/projects';
import { plans } from '../components/Offer';
import Seo from '../seo/Seo';
import './serviceGuide.css';

const paths = {
  ai:['ai-development','rag-llm','ai-agents','chatbots','voice-ai'],
  design:['ux-ui','branding','design-systems'],
  automate:['workflow-automation','api-integrations','maintenance-support'],
  build:['web','ecommerce','android-app-development','saas-development','mvp-development','no-code-custom-code']
};
const trials = [
  ['“Where is order 482?”','Look up a record','Use a verified account and read the order status directly. A language model can recognise the question, but the order system supplies the answer.','api-integrations'],
  ['“Can I return an opened item?”','Find the current policy','Retrieve the policy that applies to the product. Show its effective date and the relevant paragraph. If the policy is silent, refer the decision to staff.','rag-llm'],
  ['“Change my delivery date.”','Prepare an action','Check the available dates and ask the customer to confirm one. If the change affects a charge, hold it for approval before writing to the order system.','ai-agents']
];
function TaskPicker(){
  const [selected, setSelected]=useState(0);
  const [,title,body,slug]=trials[selected];
  return <section className="task-picker">
    <small>Illustrative support requests</small>
    <h2>Which tool fits the question?</h2>
    <div className="guide-columns">
      <div>{trials.map(([label],i)=><button type="button" key={label} aria-pressed={i===selected}
        onClick={()=>setSelected(i)}>{label}<span aria-hidden>→</span></button>)}</div>
      <div aria-live="polite"><h3>{title}</h3><p>{body}</p><Link to={'/services/'+slug+'/'}>{specialties[slug].title} ↗</Link></div>
    </div>
  </section>;
}
function Evidence({service, project}){
  return <section className="guide-proof">
    <Link to={'/projects/'+project.slug+'/'} aria-label={'View '+project.title}>
      <img src={project.cover} alt={project.title+' project preview'} width="1200" height="675"/>
    </Link>
    <div><small>From our portfolio</small><h2>{project.title}</h2><p>{service.proof}</p>
      <div className="v-links"><Link to={'/projects/'+project.slug+'/'}>View the project ↗</Link>
        {project.articlePath&&<Link to={project.articlePath}>Read the story ↗</Link>}
        {project.androidUrl&&<a href={project.androidUrl}>Google Play ↗</a>}
      </div>
    </div>
  </section>;
}
function Options({group, current}){
  return <nav className="guide-options" aria-label="Compare services">
    {paths[group].filter(k=>k!==current).map(k=><Link key={k} to={'/services/'+k+'/'}>
      <span>{specialties[k].question}</span><strong>{specialties[k].title} ↗</strong>
    </Link>)}
  </nav>;
}
export function PracticeGuide(){
  const {practiceId:id}=useParams();
  if(!Object.hasOwn(practices,id))return <Missing/>;
  const [title,question,intro]=practices[id];
  const url='/services/practice/'+id+'/';
  return <article className="v15 guide">
    <Seo title={title+' services | BalochDev'} description={question+' '+intro.split('. ')[0]+'.'} canonicalPath={url}/>
    <header className="v-paper v-space"><div className="v-wrap">
      <Link to="/services/#directory">← All services</Link>
      <h1>{title}<span>.</span></h1><p>{intro}</p>
    </div></header>
    <div className="v-wrap v-space"><h2>{question}</h2><Options group={id}/>
      <div className="v-links"><Link className="v-button" to="/contact/">Discuss a project ↗</Link><Link to="/pricing/">Compare starting prices ↗</Link></div>
    </div>
  </article>;
}
function Missing(){
  return <div className="v15 v-wrap v-space"><Seo title="Service not found | BalochDev" noindex/><h1>Service not found</h1><Link to="/services/">Browse services ↗</Link></div>;
}
export default function ServiceGuide(){
  const {slug}=useParams();
  if (!Object.hasOwn(specialties,slug))return <Missing/>;
  const s=specialties[slug];
  const project=projects.find(p=>p.slug===s.project);
  const url='/services/'+slug+'/';
  const hub='/services/practice/'+s.group+'/';
  const price=s.plan===null?null:plans[s.plan??2];
  const quote='/contact/?service='+slug+'#contact-form';
  const isAi=slug==='ai-development';
  const proof=<Evidence service={s} project={project}/>;
  const trial=<section className="guide-trial">
    <div><small>Proposed first step</small><h2>{s.question}</h2><p>{s.brief}</p></div>
    <aside><h3>How to test it</h3><p>{s.test}</p></aside>
  </section>;
  return <article className={'v15 guide guide-'+s.group}>
    <Seo title={s.title+' | BalochDev'} description={s.intro} canonicalPath={url} ogImage={project.cover}
      jsonLd={{'@context':'https://schema.org','@type':'Service',name:s.title,description:s.intro,
        serviceType:s.title,url:'https://balochdev.com'+url,provider:{'@type':'Organization',name:'BalochDev',url:'https://balochdev.com/'}}}/>
    <header className="v-paper v-space"><div className="v-wrap">
      <nav className="v-links"><Link to="/services/#directory">All services</Link><Link to={hub}>{practices[s.group][0]} ↗</Link></nav>
      <h1>{s.title}<span>.</span></h1><p>{s.intro}</p>
      <div className="v-links"><Link className="v-button" to={quote}>Discuss your project ↗</Link><a href="#pricing">Pricing ↓</a></div>
    </div></header>
    <div className="v-wrap">
      {isAi && <TaskPicker/>}
      {s.group==='automate'||slug==='voice-ai'||slug==='rag-llm'?<>{trial}{proof}</>:<>{proof}{trial}</>}
    </div>
    <section id="pricing" className="v-pricing v-space"><div className="v-wrap guide-columns">
      <div><small>Project pricing · USD</small><h2>{price?price[0]+' from '+price[1]:'Request an estimate'}</h2>
        <p>{s.cost}</p>{price&&s.plan!==0&&<p>This is the studio’s starting price for a {price[0].toLowerCase()}. We quote this service separately once we know the scope.</p>}</div>
      <div><h3>{s.ask}</h3><p>Send a short example without personal data. We’ll confirm the work, price and timeline in writing.</p>
        <div className="v-links"><Link className="v-button" to={quote}>Request a quote ↗</Link><Link to="/pricing/">See plans ↗</Link></div>
      </div>
    </div></section>
    <div className="v-wrap v-space">
      <h2>Related services</h2><Options group={s.group} current={slug}/>
      <div className="v-links"><Link to="/services/#directory">Browse all services ↗</Link>
        {s.guide&&<Link to={'/resources/'+s.guide+'/'}>Read the {s.guide==='rag'?'RAG':s.guide.replaceAll('-',' ')} guide ↗</Link>}
        {slug==='branding'&&<Link to="/brand/">Explore our brand kit ↗</Link>}
      </div>
    </div>
  </article>;
}
