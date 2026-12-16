// packages/brand/tokens.js — the token values in brand.css, for the /brand
// page and the report. Keep in step with styles/brand.css. Each site uses
// its own logo's colours; gold is only for the most important element.
export const ACCENTS = {
  inferexaa: [
    { name: '--accent', hex: '#ec7128', use: 'Phoenix flame orange. Links, kickers, key lines.' },
    { name: '--primary / --gold', hex: '#fab029', use: 'Phoenix crest gold. Only the one primary button.' },
    { name: '--crimson', hex: '#911529', use: 'Phoenix crimson. Stamps, fills, thin lines. Never text.' },
    { name: '--wine', hex: '#700d26', use: 'Phoenix wine. Large quiet fills.' }
  ],
  qubirex: [
    { name: '--accent', hex: '#F89833', use: 'Logo orange. Links, kickers, key lines.' },
    { name: '--primary', hex: '#C4302A', use: 'Logo red (app button token). The one primary button.' },
    { name: '--crimson', hex: '#BC1F3D', use: 'Logo crimson. Stamps, fills. Never text.' },
    { name: '--gold', hex: '#c79a57', use: 'Special: the Passport card edge and seal only.' }
  ]
};
export const PRIMARY = { inferexaa: ['#fab029', '#0f0d0c'], qubirex: ['#C4302A', '#ffffff'] };
export const CRIMSON = { inferexaa: ['#911529', '#ffffff'], qubirex: ['#BC1F3D', '#ffffff'] };
export const SURFACES = {
  inferexaa: [['--s0', '#0f0d0c'], ['--s1', '#161312'], ['--s2', '#1c1817'], ['--s3', '#242020'], ['--ink', '#0a0908']],
  qubirex: [['--s0', '#121A21'], ['--s1', '#17222B'], ['--s2', '#1B252E'], ['--s3', '#22303B'], ['--ink', '#0d1318']]
};
export const TEXT = {
  inferexaa: [['--text', '#ece5dd'], ['--muted', '#9c9691'], ['--accent', '#ec7128']],
  qubirex: [['--text', '#F5F1EC'], ['--muted', '#A9B4BD'], ['--accent', '#F89833']]
};
const lum = (h) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
