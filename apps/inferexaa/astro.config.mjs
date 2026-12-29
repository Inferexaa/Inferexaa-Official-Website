import { defineConfig } from 'astro/config';
import { siteUrls } from '../../packages/brand/sites.js';
// The canonical address, sitemap and robots.txt use this (PUBLIC_INFEREXAA_SITE_URL in Vercel; packages/brand/sites.js).
export default defineConfig({ output: 'static', site: siteUrls(process.env).inferexaa, build: { inlineStylesheets: 'always' } });
