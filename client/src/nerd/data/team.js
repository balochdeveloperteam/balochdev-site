import imgAdeel from '../../assets/our team/portraits/adeel-azeem.webp';
import imgShaban from '../../assets/our team/portraits/shaban-rashid.webp';
import imgMeerDost from '../../assets/our team/portraits/meerdost-rahim.webp';
import imgShamuddin from '../../assets/our team/portraits/shamuddin-baluch.webp';
import imgNazanin from '../../assets/our team/portraits/nazanin-kamali.webp';
import imgSadia from '../../assets/our team/portraits/sadia-baloch.webp';
import imgHalima from '../../assets/our team/portraits/halima-baloch.webp';
import imgTayaab from '../../assets/our team/portraits/tayaab-baloch.webp';
import imgHamed from '../../assets/our team/portraits/hamed-raeisi.webp';
import imgSardar from '../../assets/our team/portraits/sardar-askani.webp';

/** @typedef {{ name: string, role: string, bio: string, image: string | null }} TeamMember */
/** @type {TeamMember[]} */
export const TEAM_MEMBERS = [
  {
    name: 'Adeel Azeem',
    role: 'Founder & CEO',
    bio: 'Sets BalochDev’s strategy, leads the team and gives final approval on project priorities and releases.',
    image: imgAdeel,
  },
  {
    name: 'Shaban Rashid',
    role: 'Front-End Developer & Designer',
    bio: 'Designs and builds client websites and publishes approved updates on the studio’s social channels.',
    image: imgShaban,
  },
  {
    name: 'MeerDost Rahim',
    role: 'App Developer',
    bio: 'Develops and tests the Bezan AI app and edits videos that show how its features work.',
    image: imgMeerDost,
  },
  {
    name: 'Shamuddin Baluch',
    role: 'SEO & Content Specialist',
    bio: 'Writes blog posts, builds links to our work and manages LinkedIn. He also answers customer questions.',
    image: imgShamuddin,
  },
  {
    name: 'Nazanin Kamali',
    role: 'Lead Video Creator',
    bio: 'Leads video production and helps the team find new clients through its content.',
    image: imgNazanin,
  },
  {
    name: 'Sadia Baloch',
    role: 'Lead Generation Executive',
    bio: 'Identifies potential clients, follows up on enquiries and connects businesses with the right people at BalochDev.',
    image: imgSadia,
  },
  {
    name: 'Halima Baloch',
    role: 'Education Sales Representative',
    bio: 'Visits schools, demonstrates our software and guides staff through trials. She also creates videos for educators.',
    image: imgHalima,
  },
  {
    name: 'Tayaab Baloch',
    role: 'Iran Sales & Operations',
    bio: 'Develops new business in Iran, coordinates payments and paperwork, and records Balochi voice-overs.',
    image: imgTayaab,
  },
  {
    name: 'Hamed Raeisi',
    role: 'Iran Sales Representative',
    bio: 'Finds new clients in Iran, follows up on project enquiries and creates videos about our services.',
    image: imgHamed,
  },
  {
    name: 'Sardar Askani',
    role: 'Sales Representative',
    bio: 'Works with businesses in Iranshahr, from the first visit through project discussions and ongoing client support.',
    image: imgSardar,
  },
];

export const TEAM_STATS = [
  {
    value: '20+',
    label: 'Specialists',
    sub: 'Senior engineers, designers & creators',
  },
  {
    value: String(TEAM_MEMBERS.length),
    label: 'Core team',
    sub: 'The people you meet on every project',
  },
  {
    value: '2024',
    label: 'Operating since',
    sub: 'Balochistan · remote-first worldwide',
  },
  {
    value: '100%',
    label: 'Client ownership',
    sub: 'Code in your repo from day one',
  },
];

const [founder] = TEAM_MEMBERS;
export const FOUNDER_PORTRAIT = imgAdeel;
export const FOUNDER = { ...founder, portrait: FOUNDER_PORTRAIT };
