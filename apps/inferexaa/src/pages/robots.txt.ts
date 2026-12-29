import type { APIRoute } from 'astro';
// Private until publication is approved (Fault 4, Sasi's fix list): nothing is indexed
// unless PUBLIC_ALLOW_INDEXING=true is set in the Vercel project.
const open = import.meta.env.PUBLIC_ALLOW_INDEXING === 'true';
export const GET: APIRoute = ({ site }) => new Response(open
  ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${new URL('/sitemap.xml', site).href}\n`
  : 'User-agent: *\nDisallow: /\n', { headers: { 'content-type': 'text/plain' } });
