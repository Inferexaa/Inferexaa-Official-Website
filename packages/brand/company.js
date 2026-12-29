// packages/brand/company.js — one source for company facts used by both sites.
import { siteUrls } from './sites.js';
const SITES = siteUrls(import.meta.env || {});
// Items marked TODO(founder) need the founder's confirmation before launch.
export const COMPANY = {
  legalName: 'Inferexaa Private Limited',
  shortName: 'Inferexaa',
  cin: 'U62099TS2026PTC221078',
  incorporated: 'August 2026',
  city: 'Hyderabad',
  email: 'inferexaa@gmail.com',
  // Confirmed by the founder (December 2026).
  phone: '+91 99639 99173',
  phoneHref: 'tel:+919963999173',
  // Same number on WhatsApp.
  whatsapp: '919963999173',
  // TODO(founder): show the registered office? It is the founder's home. Off until approved.
  showAddress: false,
  address: 'Chandanagar, Hyderabad, Telangana 500050, India',
  // Site addresses come from packages/brand/sites.js (one setting per site).
  // TODO(founder): confirm which domains the company owns; until then, the working Vercel URLs.
  inferexaaUrl: SITES.inferexaa,
  qubirexUrl: SITES.qubirex
};
// Names and titles confirmed by the founder (December 2026). `initials` show if a photo fails to load.
export const FOUNDERS = [
  { name: 'Kakani Mouli Nuthana Sasivadan', role: 'Founder & CEO', photo: '/brand/team-sasivadan.webp', initials: 'KS' },
  { name: 'Osolla Ganapathi', role: 'Co-founder & CTO', photo: '/brand/team-ganapathi.webp', initials: 'OG' }
];
