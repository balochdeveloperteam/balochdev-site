import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { TbArrowUpRight } from 'react-icons/tb';
import { Capabilities, Pricing, ServiceExamples } from '../components/Offer';
import { specialties as services } from '../data/specialties.mjs';
import { solutions } from '../data/solutions.mjs';
import Seo from '../seo/Seo';

const practices = {build:'Product development', design:'Design', automate:'Automation', ai:'AI development'};
const groups = [...new Set(solutions.map(s => s.group))];
const normalize = text => text.toLowerCase().replace(/[-/\s]+/g, ' ').trim();

function Directory(){
  const [query, setQuery] = useState('');
  const term = normalize(query);
  const matches = text => normalize(text).includes(term);
  const specialties = Object.entries(practices).map(([id, name]) => ({
    id, name, items: Object.entries(services).filter(([,item])=>item.group===id).map(([slug,item])=>({slug,title:item.title})).filter(item =>
      matches([name, item.title, item.slug].join(' ')))
  })).filter(group => group.items.length);
  const systems = solutions.filter(s => matches([s.group, s.title, s.slug, ...s.modules].join(' ')));
  const count = systems.length + specialties.reduce((sum, group) => sum + group.items.length, 0);

  return <section id="directory" className="v15 v-paper v-space"><div className="v-wrap">
    <div className="v-between">
      <h2>All services<span>.</span></h2>
      <input type="search" aria-label="Search all services" placeholder="Search web, design, CRM…" value={query} onChange={e => setQuery(e.target.value)}/>
    </div>
    <div role="status">{term && (count ? count + (count === 1 ? ' service' : ' services') : 'No matches. Try a shorter search.')}</div>
    {term && <button className="v-clear" type="button" onClick={() => setQuery('')}>Show all services <span aria-hidden>→</span></button>}
    {specialties.length > 0 && <div className="v-specialties">
      {specialties.map(({id, name, items}) => <div key={id}>
        <h3><Link to={'/services/practice/'+id+'/'}>{name} ↗</Link></h3>
        {items.map(item => <Link to={'/services/'+item.slug+'/'} key={item.slug}>{item.title}</Link>)}
      </div>)}
    </div>}
    <div id="solutions">
      {groups.map(group => {
        const items = systems.filter(s => s.group === group);
        return items.length > 0 && <section className="v-group" key={group}>
          <h3>{group}</h3>
          <div>{items.map(s => <Link to={s.path} key={s.slug}>
            {s.name} {s.abbr && '('+s.abbr+')'} <TbArrowUpRight aria-hidden/>
          </Link>)}</div>
        </section>;
      })}
    </div>
  </div></section>;
}

export default function NServices(){
  const {hash} = useLocation();
  return <>
    <Seo title="Custom software, ERP, CRM and app development | BalochDev" canonicalPath="/services/" description="Choose web, mobile or desktop development, SaaS, ERP, CRM and industry software for schools, clinics, retail, restaurants and other businesses."/>
    <Capabilities/>
    <Directory key={hash}/>
    <Pricing/>
    <ServiceExamples/>
  </>;
}
