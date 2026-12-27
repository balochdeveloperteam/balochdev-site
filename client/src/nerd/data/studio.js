import surozScreen from '../../assets/Projects/Soroz.ai/1.webp';
export const STUDIO_OFFICES = [
  { id: 'quetta', city: 'Quetta', region: 'Balochistan, Pakistan', lat: 30.18, lon: 66.98 },
  { id: 'chabahar', city: 'Chabahar', region: 'Iran', lat: 25.29, lon: 60.64 },
  { id: 'doha', city: 'Doha', region: 'Qatar', lat: 25.29, lon: 51.53 },
  { id: 'chelyabinsk', city: 'Chelyabinsk', region: 'Russia', lat: 55.16, lon: 61.40 },
];

export const CLIENT_DOCUMENTS = [
  { title: 'Contract', description: 'Records the agreement, responsibilities, milestones, and terms.' },
  { title: 'Order confirmation', description: 'Confirms the work ordered and the agreed delivery milestones.' },
  { title: 'Invoice', description: 'Shows the amount due and the milestone it covers.' },
  { title: 'Functionality document', description: 'Describes the features, workflows, and expected behavior.' },
];

const GOOGLE_PLAY = 'https://play.google.com/store/apps/';
export const STUDIO_GITHUB = 'https://github.com/BalochDevOrg';

export const STUDIO_PUBLICATIONS = {
  substack: 'https://balochdev.substack.com/p/ai-is-becoming-more-than-a-chatbot',
  ghost: 'https://baloch-dev.ghost.io/beyond-ai-chatbots-the-rise-of-all-in-one-ai-platforms/',
  medium: 'https://medium.com/@balochdev/beyond-ai-chatbots-the-future-of-all-in-one-ai-balochdev-1de4340ad036',
  dev: 'https://dev.to/baloch_dev/beyond-ai-chatbots-building-the-next-generation-of-all-in-one-ai-platforms-4kpf',
  blogger: 'https://balochdev.blogspot.com/2026/11/beyond-ai-chatbots-exploring-future-of.html',
  bloggerDarman: 'https://balochdev.blogspot.com/2026/11/the-future-of-digital-healthcare-how.html',
  bluesky: 'https://bsky.app/profile/balochdev.bsky.social/post/3n3ki3rheik2i',
  x: 'https://x.com/BalochDev404/status/2121709912170668512',
};

export const PRODUCTS = {
  bezan: {
    name: 'Bezan AI',
    description: 'A multilingual workspace for AI chat, media creation, and file tools with a focus on Balochi.',
    project: '/projects/bezan-ai/',
    website: 'https://www.bezanai.com/',
    instagram: 'https://www.instagram.com/bezan.ai/',
    logo: '/project-media/bezan-ai/logo.webp',
    phone: '/project-media/bezan-ai/phone.webp',
  },
  suroz: {
    name: 'Suroz AI',
    description: 'Multilingual AI music creation with dedicated support for Balochi music.',
    project: '/projects/soroz/',
    website: 'https://surozai.com/',
    instagram: 'https://www.instagram.com/suroz.ai/',
    logo: '/project-media/suroz-ai/logo.webp',
    phone: surozScreen,
    phoneFrame: 'suroz',
  },
  darman: {
    name: 'Darman',
    description: 'An Android app for finding doctors, booking consultations, and talking by video or chat.',
    project: '/projects/darman/',
    android: `${GOOGLE_PLAY}details?id=com.user.darman`,
    instagram: 'https://www.instagram.com/darmanhealth/',
    logo: '/project-media/darman/logo.webp',
    phone: '/project-media/darman/phone.webp',
  },
  findus: {
    name: 'FindUs',
    description: 'Find nearby tradespeople in Karachi and compare offers before booking.',
    project: '/projects/findus/',
    website: 'https://findus.com.pk/',
    android: `${GOOGLE_PLAY}details?id=com.users.findus`,
    logo: '/project-media/findus/logo.webp',
    phone: '/project-media/findus/phone.webp',
  },
  mart: {
    name: 'Baloch Mart',
    description: 'In development. A shared system for orders, delivery, and customer support across BalochDev products.',
    project: '/projects/baloch-mart/',
    logo: '/project-media/baloch-mart/logo.webp',
    concept: '/project-media/baloch-mart/concept.webp',
    phone: '/project-media/baloch-mart/concept.webp',
    phoneFrame: 'mart',
  },
  codemaster: {
    name: 'CodeMaster Pro',
    description: 'Offline Android quizzes and practice for beginner programmers.',
    project: '/projects/codemaster-pro/',
    android: `${GOOGLE_PLAY}details?id=com.baloch.codemaster`,
    logo: '/project-media/codemaster-pro/logo.webp',
    phone: '/project-media/codemaster-pro/phone.webp',
  },
  balochdev: {
    name: 'BalochDev app',
    description: 'App details and store links are pending.',
    project: '/projects/balochdev-app/',
    logo: '/brand/logo-orange.svg',
    concept: '/project-media/balochdev-app/concept.webp',
  },
};

export const ANDROID_PUBLISHERS = [
  { name: 'Baloch devs on Google Play', url: `${GOOGLE_PLAY}dev?id=9098748007667158314` },
  { name: 'FindUs developer on Google Play', url: `${GOOGLE_PLAY}dev?id=7836059851803871923` },
];

export const STUDIO_PROFILES = [
  { name: 'Clutch', url: 'https://clutch.co/profile/balochdev' },
  { name: 'Sortlist', url: 'https://www.sortlist.com/agency/balochdev' },
  { name: 'Trustpilot', url: 'https://www.trustpilot.com/review/balochdev.com' },
  { name: 'TechBehemoths', url: 'https://techbehemoths.com/company/balochdev' },
  { name: 'Top Software Companies', url: 'https://topsoftwarecompanies.co/firms/balochdev' },
  { name: 'App Development Companies', url: 'https://appdevelopmentcompanies.co/firms/balochdev' },
];
