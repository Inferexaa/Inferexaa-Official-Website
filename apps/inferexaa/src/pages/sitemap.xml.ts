// sitemap.xml with Telugu/Hindi alternates for the home page.
import type { APIRoute } from 'astro';
export const GET: APIRoute = ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const alt = ['en', 'te', 'hi'].map(l => `<xhtml:link rel="alternate" hreflang="${l}" href="${u(l === 'en' ? '/' : `/${l}/`)}"/>`).join('') + `<xhtml:link rel="alternate" hreflang="x-default" href="${u('/')}"/>`;
  const home = ['/', '/te/', '/hi/'].map(p => `<url><loc>${u(p)}</loc>${alt}</url>`).join('');
  const legal = ['/privacy/', '/terms/'].map(p => `<url><loc>${u(p)}</loc></url>`).join('');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${home}${legal}</urlset>\n`, { headers: { 'content-type': 'application/xml' } });
};
