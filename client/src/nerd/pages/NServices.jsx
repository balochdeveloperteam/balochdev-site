import { Capabilities, Directory, Pricing, ServiceExamples } from '../components/Offer';
import { SERVICE_PRACTICE_LANDINGS } from '../data/servicePracticeLandings';
import Seo from '../seo/Seo';
import { Link } from 'react-router-dom';
export default function NServices(){
  return <>
    <Seo title="Custom software, ERP, CRM and app development | BalochDev" canonicalPath="/services/" description="Choose web, mobile or desktop development, SaaS, ERP, CRM and industry software for schools, clinics, retail, restaurants and other businesses."/>
    <Capabilities/><Directory/>
    <section className="v15 v-wrap v-space"><h2>Specialist services<span>.</span></h2>
      <div className="v-specialties">{['build','design','automate','ai'].map(id=>{
        const p=SERVICE_PRACTICE_LANDINGS[id];
        return <div key={p.id}><h3><Link to={'/services/practice/'+p.id+'/'}>{{build:'Product development',design:'Design',automate:'Automation',ai:'AI development'}[id]} ↗</Link></h3>
          {p.offerings.map(d=><Link to={'/services/'+d.slug+'/'} key={d.slug}>{d.title}</Link>)}</div>
      })}</div></section><Pricing/><ServiceExamples/>
  </>;
}
