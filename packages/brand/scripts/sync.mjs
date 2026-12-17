// packages/brand/scripts/sync.mjs — copies the shared fonts and brand images
// into an app's public folder before dev/build, so both sites serve the same
// self-hosted files from /fonts and /brand.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
const HERE = path.dirname(fileURLToPath(import.meta.url));
const BRAND = path.resolve(HERE, '..');
const app = path.resolve(process.argv[2] || process.cwd());
const FONTS = {
  '@fontsource/outfit': ['outfit-latin-600-normal.woff2', 'outfit-latin-700-normal.woff2'],
  '@fontsource/anek-latin': ['anek-latin-latin-400-normal.woff2', 'anek-latin-latin-500-normal.woff2', 'anek-latin-latin-600-normal.woff2'],
  '@fontsource/anek-telugu': ['anek-telugu-telugu-400-normal.woff2', 'anek-telugu-telugu-600-normal.woff2'],
  '@fontsource/anek-devanagari': ['anek-devanagari-devanagari-400-normal.woff2', 'anek-devanagari-devanagari-600-normal.woff2']
};
const find = (pkg) => { for (let d = BRAND; d !== path.dirname(d); d = path.dirname(d)) { const p = path.join(d, 'node_modules', pkg, 'files'); if (fs.existsSync(p)) return p; } throw new Error(`missing ${pkg}`); };
fs.mkdirSync(path.join(app, 'public/fonts'), { recursive: true });
fs.mkdirSync(path.join(app, 'public/brand'), { recursive: true });
for (const [pkg, files] of Object.entries(FONTS)) for (const f of files) fs.copyFileSync(path.join(find(pkg), f), path.join(app, 'public/fonts', f));
// Tiny committed subsets (language labels + decorative words), made with pyftsubset; see packages/brand/fonts/README.md
for (const f of fs.readdirSync(path.join(BRAND, 'fonts')).filter(f => f.endsWith('.woff2'))) fs.copyFileSync(path.join(BRAND, 'fonts', f), path.join(app, 'public/fonts', f));
for (const f of fs.readdirSync(path.join(BRAND, 'assets'))) fs.copyFileSync(path.join(BRAND, 'assets', f), path.join(app, 'public/brand', f));
console.log(`brand: fonts and images synced to ${path.relative(process.cwd(), app) || '.'}/public`);
