// packages/brand/company.js — one source for company facts used by both sites.
// Items marked TODO(founder) need the founder's confirmation before launch.
export const COMPANY = {
  legalName: 'Inferexaa Private Limited',
  shortName: 'Inferexaa',
  cin: 'U62099TS2026PTC221078',
  incorporated: 'August 2026',
  city: 'Hyderabad',
  email: 'hello@inferexaa.com',
  // TODO(founder): confirm. Taken from the current inferexaa.com.
  phone: '+91 99639 99836',
  phoneHref: 'tel:+919963999836',
  // TODO(founder): confirm the WhatsApp number (same as phone on the current site).
  whatsapp: '919963999836',
  // TODO(founder): show the registered office? It is the founder's home. Off until approved.
  showAddress: false,
  address: 'Chandanagar, Hyderabad, Telangana 500050, India',
  inferexaaUrl: 'https://inferexaa.com',
  // TODO(founder): the Qubirex domain. qubriex.com is attached in Vercel today (note the spelling).
  qubirexUrl: 'https://qubriex.com'
};
// TODO(founder): confirm names, one-line roles and photos (taken from the current site).
export const FOUNDERS = [
  { name: 'Kakani Mouli Nuthana Sasivadan', role: 'Founder & CEO', photo: '/brand/team-sasivadan.webp' },
  { name: 'Osolla Garapathi', role: 'Co-founder', photo: '/brand/team-garapathi.webp' }
];
