import { TbArrowUpRight } from 'react-icons/tb';
import { BALOCHDEV_COMMUNITY_LINKS } from '../lib/socialLinks';

export default function CommunitySection() {
  return (
    <section className="ndx-community" id="balochdev-community" aria-labelledby="balochdev-community-title">
      <div className="ndx-container">
        <h2 className="ndx-h2" id="balochdev-community-title">Join our community</h2>
        <p>Meet the people building Balochi technology and follow new apps, releases, and studio updates.</p>
        <nav className="ndx-community__links" aria-labelledby="balochdev-community-title">
          {BALOCHDEV_COMMUNITY_LINKS.map((link) => (
            <a key={link.id} href={link.url} target="_blank" rel="noopener noreferrer" className="ndx-btn">
              <link.Icon aria-hidden />
              {link.label}
              <TbArrowUpRight aria-hidden />
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}
