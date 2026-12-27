import { Link } from 'react-router-dom';
import { TbUsers, TbCode, TbDeviceMobile, TbWorld, TbSparkles, TbServer, TbComponents } from 'react-icons/tb';
import Seo from '../seo/Seo';
import { aboutPageJsonLd, organizationJsonLd } from '../seo/siteSeo';
import { studioIntro } from '../data/studioIntro.mjs';
import { TEAM_MEMBERS, FOUNDER } from '../data/team';
import { FOUNDER_PROFILE_LINKS } from '../lib/socialLinks';
import { ABOUT_FAQ_TEASER } from '../data/siteFaqs';
import BookCallButton from '../components/bookCall/BookCallButton';
import FaqAccordion from '../components/FaqAccordion';
import MistMark from '../components/MistMark';
import AboutWorldMap, { MEET_LOCATIONS, CLIENT_LOCATIONS, usePresenceHover } from '../components/AboutWorldMap';
import './aboutStudio.css';

const title = 'About BalochDev | Software studio in Balochistan';
const description = 'Meet the team behind BalochDev, a software studio in Balochistan building websites, apps, business systems and tools for Balochi speakers since 2024.';
const schema = {
  '@context': 'https://schema.org',
  '@graph': [aboutPageJsonLd({headline:title, description}), {
    ...organizationJsonLd,
    foundingDate: '2024',
    founder: { '@type':'Person', name: FOUNDER.name, sameAs: FOUNDER_PROFILE_LINKS.map(link => link.url) },
    member: TEAM_MEMBERS.map(member => ({'@type':'Person', name:member.name, jobTitle:member.role})),
  }],
};
const timeline = [
  ['2024', 'A studio in Balochistan', 'Adeel started BalochDev to bring local engineers and designers into international projects and fund tools for Balochi speakers.'],
  ['2025', 'Language and mobile tools', 'We began work on keyboards and office tools with Balochi Academy and the Taheer team. Our mobile work expanded to React Native and Flutter.'],
  ['2026', 'From classrooms to conversations', 'Our work includes a results portal for a school in Hoshab and a multilingual assistant that lets people ask questions in Balochi.'],
];
const disciplines = [
  [TbCode, 'Web interfaces', 'React, Next.js and TypeScript for websites and dashboards.', '/technologies/#frontend'],
  [TbDeviceMobile, 'Mobile apps', 'React Native and Flutter for Android and iOS.', '/services/mobile-app-development/'],
  [TbServer, 'Business systems', 'Node.js, Python and PostgreSQL for shared records and APIs.', '/services/erp/'],
  [TbSparkles, 'AI tools', 'Document search, multilingual assistants and workflow automation.', '/services/ai-development/'],
  [TbWorld, 'Hosting', 'Cloudflare, Supabase and Vercel for staging and production.', '/technologies/#ops'],
  [TbComponents, 'Delivery', 'GitHub Actions, code review and release checks in your repository.', '/technologies/'],
] as const;
const principles = [
  ['Agree on the work', 'We map one task with the people who do it. You get a written scope, milestones and a price before work begins.'],
  ['Review each milestone', 'The team shows working software in weekly demos. You can try it on a staging site and give feedback before release.'],
  ['Take ownership', 'The code goes into your repository from the start. At handover we walk your team through the features, access and deployment.'],
];

function Team() {
  return <section className="v-wrap v-space people" id="team">
    <div className="v-between"><h2>Meet the <em>team</em><span>.</span></h2><i className="v-thread" aria-hidden="true"/></div>
    <div className="people-list">{TEAM_MEMBERS.map(member => (
      <article key={member.name}>
        <div className="people-photo">
          {member.image ? <img src={member.image} alt={member.name} width="360" height="360" loading="lazy"/> :
            <div className="people-initials"><strong aria-hidden="true">{member.name.split(' ').map(part=>part[0]).join('')}</strong>Photo coming soon</div>}
        </div>
        <h3>{member.name}</h3>
        <p>{member.role}</p>
        <details><summary>About {member.name.split(' ')[0]}</summary><p>{member.bio}</p></details>
      </article>
    ))}</div>
  </section>;
}

function Locations() {
  const presence = usePresenceHover();
  return <section className="v-wrap v-space studio-split places" id="locations">
    <div><small>04 / Locations</small><h2>Where we <em>work</em><span>.</span></h2>
      <p>We work remotely with clients worldwide. You can also arrange a meeting with us in one of our four office cities.</p>
      {[MEET_LOCATIONS, CLIENT_LOCATIONS].map((locations, i) => <div key={i}>
        <h3>{i ? 'Client markets' : 'Our offices'}</h3>
        <div className="places-list">{locations.map(loc=>
          <button type="button" key={loc.id} aria-label={'Show '+loc.name+' on the map'}
            onMouseEnter={()=>presence.onEnter(loc.id)} onMouseLeave={presence.onLeave}
            onFocus={()=>presence.onEnter(loc.id)} onBlur={presence.onLeave}
            onClick={()=>presence.onEnter(loc.id)} className={presence.activeId===loc.id?'is-active':''}>{loc.name}</button>
        )}</div>
      </div>)}
    </div>
    <AboutWorldMap activeId={presence.activeId}/>
  </section>;
}

export default function AboutPage() {
  const portraits = TEAM_MEMBERS.filter(member=>member.image);
  // Place the founder and engineering lead in the middle of the group.
  const middle = Math.floor((portraits.length - 2) / 2);
  const lineup = [...portraits.slice(2,2+middle), ...portraits.slice(0,2), ...portraits.slice(2+middle)];
  return <article className="v15 studio-about">
    <Seo title={title} description={description} canonicalPath="/about/" jsonLd={schema}/>
    <header className="v-paper studio-cover">
      <div className="v-wrap">
        <small>About BalochDev · Est. 2024</small>
        <h1>Built in <em>Balochistan</em><span>.</span></h1>
        <p>{studioIntro}</p>
        <nav className="v-links" aria-label="About the studio"><a className="v-button" href="#team">Meet the team ↓</a><Link to="/portfolio/">See our work ↗</Link></nav>
        <div className="studio-lineup" aria-hidden="true">
          {lineup.map(m=><img key={m.name} className={portraits.indexOf(m)<2?'studio-leads':undefined} src={m.image!} width={280} height={280} alt=""/>)}
        </div>
      </div>
    </header>
    <nav className="story-strip" aria-label="About sections"><div className="v-wrap">
      <a href="#story"><small>01 / Our story</small>Why we started ↘</a>
      <a href="#team"><small>02 / People</small>{TEAM_MEMBERS.length} core team members ↘</a>
      <a href="#process"><small>03 / Delivery</small>How we work ↘</a>
      <a href="#locations"><small>04 / Locations</small>{MEET_LOCATIONS.length} offices ↘</a>
    </div></nav>
    <section className="v-wrap v-space studio-split founder" id="story">
      <figure><img src={FOUNDER.portrait} alt={FOUNDER.name+', founder of BalochDev'} loading="lazy"/>
        <figcaption>{FOUNDER.name} · {FOUNDER.role}</figcaption></figure>
      <div>
        <small>01 / Our story</small>
        <h2>Why we started <em>BalochDev</em><span>.</span></h2>
        <blockquote>“I started BalochDev in 2024 because I was done watching talent from our region get treated as a footnote.”</blockquote>
        <p>Our client projects help fund work on Balochi language technology. That connection shapes what we build, from a school results portal that parents can use on a phone to software that understands a question in Balochi.</p>
        <div className="v-links"><a href="/portfolio/gbhsh/">Hoshab school ↗</a><Link to="/projects/bezan-ai/">Bezan AI ↗</Link></div>
        <nav className="founder-profiles" aria-label="Adeel Baloch’s profiles">
          {FOUNDER_PROFILE_LINKS.map(link=><a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer"><link.Icon aria-hidden/>{link.label}</a>)}
        </nav>
      </div>
    </section>
    <ol className="v-wrap studio-years" aria-label="Studio history">
      {timeline.map(([year,label,body])=><li key={year}><time dateTime={year}>{year}</time><h3>{label}</h3><p>{body}</p></li>)}
    </ol>
    <Team/>
    <section className="studio-method" id="process">
      <div className="v-wrap v-space">
        <small>03 / Delivery</small><h2>Working <em>together</em><span>.</span></h2>
        <ol>{principles.map(([name,body],i)=><li key={name}><small>0{i+1}</small><h3>{name}</h3><p>{body}</p></li>)}</ol>
        <div className="v-links"><Link to="/services/">Browse services ↗</Link><Link to="/pricing/">See starting prices ↗</Link></div>
      </div>
    </section>
    <section className="v-wrap v-space">
      <div className="v-between"><h2>Tools we <em>use</em><span>.</span></h2><Link to="/technologies/" className="v-link">All technologies ↗</Link></div>
      <div className="v-core">{disciplines.map(([Icon,name,body,path])=>
        <Link to={path} key={name}><MistMark Icon={Icon}/><h3>{name} ↗</h3><p>{body}</p></Link>)}</div>
    </section>
    <Locations/>
    <section className="v-wrap v-space studio-split studio-questions">
      <div><h2>Before we <em>start</em><span>.</span></h2><Link to="/faq/" className="v-link">All questions ↗</Link></div>
      <FaqAccordion items={ABOUT_FAQ_TEASER}/>
    </section>
    <section className="v-wrap studio-contact">
      <MistMark Icon={TbUsers}/><h2>Talk to the <em>team</em><span>.</span></h2>
      <div className="v-links"><Link className="v-button" to="/contact/">Start a project ↗</Link><BookCallButton className="v-link">Book a call ↗</BookCallButton><Link to="/estimate/">Get an estimate ↗</Link></div>
    </section>
  </article>;
}
