// packages/brand/sites.js — the one place each site's address comes from (Fault 3, Sasi's fix list).
// Set PUBLIC_QUBIREX_SITE_URL / PUBLIC_INFEREXAA_SITE_URL in each Vercel project
// once the company's own domain is confirmed and attached. Until then the
// addresses are the working Vercel URLs: never a domain we have not confirmed.
export const DEFAULT_SITES = {
  qubirex: 'https://qubirex-website.vercel.app',
  inferexaa: 'https://inferexaa-official-website.vercel.app'
};
const clean = (u, fallback) => {
  const v = String(u || '').trim().replace(/\/+$/, '');
  return /^https:\/\/[a-z0-9.-]+$/i.test(v) ? v : fallback;
};
/** { qubirex, inferexaa } base URLs (no trailing slash) from an env object. */
export const siteUrls = (env = {}) => ({
  qubirex: clean(env.PUBLIC_QUBIREX_SITE_URL, DEFAULT_SITES.qubirex),
  inferexaa: clean(env.PUBLIC_INFEREXAA_SITE_URL, DEFAULT_SITES.inferexaa)
});
