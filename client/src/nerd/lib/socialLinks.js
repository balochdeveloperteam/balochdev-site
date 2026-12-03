/**
 * BalochDev public social profiles — single source of truth for footer + blog.
 */

import {
  FaDev,
  FaFacebookF,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaMedium,
  FaTelegramPlane,
  FaWhatsapp,
} from 'react-icons/fa';
import { FaBluesky, FaTiktok, FaXTwitter } from 'react-icons/fa6';
import { SiBlogger, SiGhost, SiSubstack } from 'react-icons/si';
import { TbBriefcase } from 'react-icons/tb';
import { STUDIO_GITHUB } from '../data/studio';

/** @typedef {{ id: string, label: string, url: string, Icon: import('react').ComponentType<{ size?: number, 'aria-hidden'?: boolean }> }} SocialLink */

export const WHATSAPP_CHAT_URL = 'https://wa.me/79512488443';

/** @type {SocialLink[]} */
export const BALOCHDEV_COMMUNITY_LINKS = [
  { id: 'whatsapp-community', label: 'WhatsApp community', url: 'https://chat.whatsapp.com/CraIXDIX0wBEmPLY5xU1Bc', Icon: FaWhatsapp },
  { id: 'telegram-community', label: 'Telegram community', url: 'https://t.me/balochdev', Icon: FaTelegramPlane },
  { id: 'instagram-channel', label: 'Instagram channel', url: 'https://www.instagram.com/channel/xcfYrwphmDMvAlem/', Icon: FaInstagram },
];

/** @type {SocialLink[]} */
export const FOUNDER_PROFILE_LINKS = [
  { id: 'founder-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/azeemadeel/', Icon: FaLinkedinIn },
  { id: 'founder-instagram', label: 'Instagram', url: 'https://www.instagram.com/mir_baloch404/', Icon: FaInstagram },
  { id: 'founder-profi', label: 'Profi.ru', url: 'https://profi.ru/profile/AzeemAB/', Icon: TbBriefcase },
];

/** @type {SocialLink[]} */
export const BALOCHDEV_SOCIAL_LINKS = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/company/balochdev/',
    Icon: FaLinkedinIn,
  },
  {
    id: 'github',
    label: 'GitHub',
    url: STUDIO_GITHUB,
    Icon: FaGithub,
  },
  {
    id: 'x',
    label: 'X (Twitter)',
    url: 'https://x.com/BalochDev404',
    Icon: FaXTwitter,
  },
  {
    id: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/balochdev_',
    Icon: FaInstagram,
  },
  {
    id: 'medium',
    label: 'Medium',
    url: 'https://medium.com/@balochdev',
    Icon: FaMedium,
  },
  {
    id: 'dev',
    label: 'DEV Community',
    url: 'https://dev.to/baloch_dev',
    Icon: FaDev,
  },
  {
    id: 'bluesky',
    label: 'Bluesky',
    url: 'https://bsky.app/profile/balochdev.bsky.social',
    Icon: FaBluesky,
  },
  {
    id: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@baloch.dev/',
    Icon: FaTiktok,
  },
  {
    id: 'substack',
    label: 'Substack',
    url: 'https://balochdev.substack.com/',
    Icon: SiSubstack,
  },
  {
    id: 'ghost',
    label: 'Ghost',
    url: 'https://baloch-dev.ghost.io/',
    Icon: SiGhost,
  },
  {
    id: 'blogger',
    label: 'Blogger',
    url: 'https://balochdev.blogspot.com/',
    Icon: SiBlogger,
  },
  {
    id: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/Balochdev/',
    Icon: FaFacebookF,
  },
];
