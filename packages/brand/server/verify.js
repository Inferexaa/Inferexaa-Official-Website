// GET /api/verify/:id: checks a Capability Passport Evidence ID against the
// Qubirex app, server to server (the app's own API only allows its own origin).
// OFF unless VERIFY_LIVE=true. APP_URL is the app (default https://mvp-v4.vercel.app).
// Returns only { status } so no personal details pass through this site.
import { json, visitorKey, rateLimit } from './util.js';

const ALPHA = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const check = (body) => { let f = 2, sum = 0; for (let i = body.length - 1; i >= 0; i--) { let a = f * ALPHA.indexOf(body[i]); f = f === 2 ? 1 : 2; a = Math.floor(a / 32) + (a % 32); sum += a; } return ALPHA[(32 - (sum % 32)) % 32]; };
export const validId = (id) => /^QBX-[0-9A-HJKMNP-TV-Z]{12}$/.test(id) && check(id.slice(4, 15)) === id[15];

export async function handleVerify(request, id, env = process.env, fetchImpl = fetch) {
  if (env.VERIFY_LIVE !== 'true') return json(404, { error: 'off' });
  if (request.method !== 'GET') return json(405, { error: 'method' }, { allow: 'GET' });
  id = String(id || '').toUpperCase();
  if (!validId(id)) return json(400, { status: 'malformed' });
  const rl = rateLimit('verify', visitorKey(request), 20, 3600_000);
  if (!rl.ok) return json(429, { error: 'rate_limited' }, { 'retry-after': String(rl.retryAfter) });
  const app = (env.APP_URL || 'https://mvp-v4.vercel.app').replace(/\/$/, '');
  try {
    const r = await fetchImpl(`${app}/api/verify/${id}`, { signal: AbortSignal.timeout(8000), headers: { accept: 'application/json' } });
    if (r.status === 404) return json(404, { status: 'not_found' });
    if (r.status === 429) return json(429, { error: 'rate_limited' });
    if (!r.ok) return json(502, { error: 'upstream' });
    const d = await r.json().catch(() => ({}));
    return json(200, { status: d.status || 'found' }, { 'cache-control': 'public, max-age=60' });
  } catch { return json(502, { error: 'upstream' }); }
}
