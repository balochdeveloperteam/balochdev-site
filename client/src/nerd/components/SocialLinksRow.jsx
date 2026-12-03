import { BALOCHDEV_SOCIAL_LINKS } from '../lib/socialLinks';

/**
 * @param {{ className?: string, iconClassName?: string, label?: string, showLabel?: boolean, links?: typeof BALOCHDEV_SOCIAL_LINKS }} props
 */
export default function SocialLinksRow({
  className = '',
  iconClassName = 'ndx-social-link',
  label = "We're also on",
  showLabel = true,
  links = BALOCHDEV_SOCIAL_LINKS,
}) {
  return (
    <div className={`ndx-social-links${className ? ` ${className}` : ''}`}>
      {showLabel ? <span className="ndx-social-links__label">{label}</span> : null}
      <div className="ndx-social-links__icons">
        {links.map((link) => (
          <a
            key={link.id}
            href={link.url}
            className={iconClassName}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.label}
            title={link.label}
          >
            <link.Icon size={16} aria-hidden />
          </a>
        ))}
      </div>
    </div>
  );
}
