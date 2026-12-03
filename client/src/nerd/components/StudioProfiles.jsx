import { Link } from 'react-router-dom';
import { SiTrustpilot } from 'react-icons/si';
import { STUDIO_GITHUB, STUDIO_PROFILES, STUDIO_PUBLICATIONS } from '../data/studio';
import { BALOCHDEV_SOCIAL_LINKS } from '../lib/socialLinks';

const PROFILE_MARKS = {
  Clutch: 'clutch',
  Sortlist: 'sortlist',
  TechBehemoths: 'techbehemoths',
  'Top Software Companies': 'topsoftwarecompanies',
  'App Development Companies': 'appdevelopmentcompanies',
};

export default function StudioProfiles() {
  return (
    <section className="ndx-studio-section" aria-labelledby="studio-profiles">
      <div className="ndx-container">
        <h2 className="ndx-h2" id="studio-profiles">Find BalochDev online</h2>
        <nav className="ndx-profile-grid" aria-label="Company listings and social profiles">
          {STUDIO_PROFILES.map(({ name, url }) => (
            <a key={url} href={url}>
              {PROFILE_MARKS[name] ? <img src={`/profile-marks/${PROFILE_MARKS[name]}.webp`} width={30} height={30} alt="" loading="lazy" /> : <SiTrustpilot size={24} aria-hidden="true" />}
              <span>{name}</span>
            </a>
          ))}
          {BALOCHDEV_SOCIAL_LINKS.map(({ id, label, url, Icon }) => (
            <a key={id} href={url}><Icon size={22} aria-hidden="true" /><span>{label}</span></a>
          ))}
        </nav>
        <p className="ndx-studio-github-intro">Explore our public starter templates, sample apps, and tools for developers. <a href={STUDIO_GITHUB}>Visit BalochDev on GitHub</a></p>
        <div className="ndx-studio-publishing">
          <h3>Beyond AI chatbots</h3>
          <p>Read our article on all-in-one AI platforms.</p>
          <nav className="ndx-studio-links" aria-label="Editions of Beyond AI Chatbots">
            <Link to="/blog/beyond-ai-chatbots-exploring-the-future-of-all-in-one-ai-platforms/">Original article</Link>
            <a href={STUDIO_PUBLICATIONS.substack}>Substack</a>
            <a href={STUDIO_PUBLICATIONS.ghost}>Ghost</a>
            <a href={STUDIO_PUBLICATIONS.medium}>Medium</a>
            <a href={STUDIO_PUBLICATIONS.dev}>DEV Community</a>
            <a href={STUDIO_PUBLICATIONS.blogger}>Blogger</a>
          </nav>
          <nav className="ndx-studio-links" aria-label="More BalochDev articles and posts">
            <a href={STUDIO_PUBLICATIONS.bloggerDarman}>Darman article on Blogger</a>
            <a href={STUDIO_PUBLICATIONS.bluesky}>Post on Bluesky</a>
            <a href={STUDIO_PUBLICATIONS.x}>Post on X</a>
          </nav>
        </div>
      </div>
    </section>
  );
}
