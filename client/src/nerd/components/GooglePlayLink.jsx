import { SiGoogleplay } from 'react-icons/si';

export default function GooglePlayLink({ href, label, newTab = false }) {
  return (
    <a className="ndx-btn ndx-play-link" href={href} aria-label={label} target={newTab ? '_blank' : undefined} rel={newTab ? 'noopener noreferrer' : undefined}>
      <SiGoogleplay size={20} aria-hidden />
      <span>Google Play</span>
    </a>
  );
}
