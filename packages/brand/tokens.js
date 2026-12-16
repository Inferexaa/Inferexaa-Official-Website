// packages/brand/tokens.js — the token values in brand.css, for the /brand
// page and the report. Keep in step with styles/brand.css.
export const ACCENTS = [
  { name: '--gold', hex: '#c79a57', use: 'Primary button, key lines, highlights. Text-safe on every surface.' },
  { name: '--gold-strong', hex: '#d9b374', use: 'Hover only.' },
  { name: '--crimson', hex: '#7a1b26', use: 'Stamps, fills, thin lines. Never text on dark.' },
  { name: '--crimson-ink', hex: '#9c4a2f', use: 'Stamp ink edge.' }
];
export const SURFACES = {
  inferexaa: [['--s0', '#0f0d0c'], ['--s1', '#161312'], ['--s2', '#1c1817'], ['--s3', '#242020'], ['--ink', '#0a0908']],
  qubirex: [['--s0', '#121A21'], ['--s1', '#17222B'], ['--s2', '#1B252E'], ['--s3', '#22303B'], ['--ink', '#0d1318']]
};
export const TEXT = {
  inferexaa: [['--text', '#ece5dd'], ['--muted', '#9c9691'], ['--gold', '#c79a57']],
  qubirex: [['--text', '#F5F1EC'], ['--muted', '#A9B4BD'], ['--gold', '#c79a57']]
};
const lum = (h) => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
export const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return Math.round(((x + 0.05) / (y + 0.05)) * 100) / 100; };
