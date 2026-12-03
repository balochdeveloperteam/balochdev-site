import { Link } from 'react-router-dom';
import { SiTrustpilot } from 'react-icons/si';
import { TbArrowUpRight } from 'react-icons/tb';
import { STUDIO_PROFILES, STUDIO_PUBLICATIONS } from '../data/studio';
import { BALOCHDEV_COMMUNITY_LINKS, BALOCHDEV_SOCIAL_LINKS } from '../lib/socialLinks';

const PROFILE_MARKS = {
  Clutch: 'clutch',
  Sortlist: 'sortlist',
  TechBehemoths: 'techbehemoths',
  'Top Software Companies': 'topsoftwarecompanies',
  'App Development Companies': 'appdevelopmentcompanies',
};

export function StudioListings() {
  return (
    <nav className="ndx-front-listings" aria-label="BalochDev company listings">
      {STUDIO_PROFILES.map(({ name, url }) => (
        <a key={url} href={url}>
          {PROFILE_MARKS[name] ? <img src={`/profile-marks/${PROFILE_MARKS[name]}.webp`} width={30} height={30} alt="" loading="lazy" /> : <SiTrustpilot size={24} aria-hidden />}
          <span>{name}</span>
        </a>
      ))}
    </nav>
  );
}

export default function StudioProfiles() {
  return (
    <section className="ndx-front-section" aria-labelledby="studio-profiles">
      <div className="ndx-container ndx-front-wide ndx-front-social">
        <div>
          <h2 className="ndx-h2" id="studio-profiles">Follow our work</h2>
          <p>Product updates, articles from the studio, and open-source projects on GitHub.</p>
          <nav className="ndx-front-social__links" aria-label="BalochDev social profiles">
            {BALOCHDEV_SOCIAL_LINKS.map((profile) => (
              <a key={profile.id} href={profile.url}><profile.Icon aria-hidden /><span>{profile.label}</span><TbArrowUpRight aria-hidden /></a>
            ))}
          </nav>
          <div className="ndx-front-community" id="balochdev-community">
            <h3 id="balochdev-community-title">Join our community</h3>
            <nav className="ndx-front-social__links" aria-labelledby="balochdev-community-title">
              {BALOCHDEV_COMMUNITY_LINKS.map((link) => (
                <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer">
                  <link.Icon aria-hidden />
                  <span>{link.label}</span>
                  <TbArrowUpRight aria-hidden />
                </a>
              ))}
            </nav>
          </div>
        </div>
        <div className="ndx-front-social__publications">
          <h3>Beyond AI Chatbots</h3>
          <p>Read the BalochDev article on all-in-one AI platforms.</p>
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
