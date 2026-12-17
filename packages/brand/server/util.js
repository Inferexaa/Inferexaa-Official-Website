// Small helpers shared by the serverless functions (/api/contact, /api/mentor,
// /api/verify). Web-standard Request/Response, so they run on Vercel's Node
// runtime and can be tested locally without Vercel.
//
// Privacy: nothing here logs names, messages, phone numbers, emails or IPs.
// The rate limiter keys on a salted hash of the IP and keeps it in memory only.
import { createHash, randomBytes } from 'node:crypto';

const SALT = randomBytes(16).toString('hex'); // per instance, never stored

export const json = (status, body, extra = {}) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', ...extra } });

export const visitorKey = (request) => {
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  return createHash('sha256').update(SALT + ip).digest('hex').slice(0, 24);
};

// Best-effort sliding-window limiter. Each serverless instance has its own
// memory, so the real ceiling can be a little higher under heavy load; that
// is acceptable for a contact form and a demo. Upstash/KV can replace it later.
const buckets = new Map();
export const rateLimit = (name, key, max, windowMs) => {
  const now = Date.now(); const k = `${name}:${key}`;
  const hits = (buckets.get(k) || []).filter(t => now - t < windowMs);
  if (hits.length >= max) { buckets.set(k, hits); return { ok: false, retryAfter: Math.ceil((windowMs - (now - hits[0])) / 1000) }; }
  hits.push(now); buckets.set(k, hits);
  if (buckets.size > 5000) for (const [bk, v] of buckets) if (!v.length || now - v[v.length - 1] > windowMs) buckets.delete(bk);
  return { ok: true };
};

// Only accept requests sent by our own pages (blocks most drive-by spam).
export const sameOrigin = (request) => {
  const origin = request.headers.get('origin');
  if (!origin) return true; // same-origin fetch from some browsers omits it
  try { return new URL(origin).host === (request.headers.get('x-forwarded-host') || request.headers.get('host')); } catch { return false; }
};

export const readJson = async (request, maxBytes = 10_000) => {
  if (!(request.headers.get('content-type') || '').includes('application/json')) return null;
  const text = await request.text();
  if (text.length > maxBytes) return null;
  try { const v = JSON.parse(text); return v && typeof v === 'object' && !Array.isArray(v) ? v : null; } catch { return null; }
};

export const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max) : '');
