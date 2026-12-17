// POST /api/contact: the contact form on both sites.
// Sends the enquiry to the team by email (Resend) and, if set, also saves it
// to a sheet or CRM by webhook. Needs at least one of them configured in
// Vercel environment variables (never in the repo):
//   RESEND_API_KEY        Resend API key (email delivery)
//   CONTACT_TO            where enquiries go (default hello@inferexaa.com)
//   CONTACT_FROM          verified sender, e.g. "Inferexaa website <website@inferexaa.com>"
//   CONTACT_WEBHOOK_URL   optional: a Google Apps Script / Zapier / CRM URL that saves the row
// Honeypot field "website" and a 5-per-hour-per-visitor limit stop bots.
import { json, visitorKey, rateLimit, sameOrigin, readJson, clean } from './util.js';

const EMAIL = /^[^\s@]{1,64}@[^\s@]{1,190}\.[^\s@]{2,}$/;

export function validate(body) {
  const d = {
    site: body.site === 'qubirex' ? 'qubirex' : 'inferexaa',
    name: clean(body.name, 100), org: clean(body.org, 140), phone: clean(body.phone, 30),
    email: clean(body.email, 200), topic: clean(body.topic, 60), message: clean(body.message, 3000), lang: ['en', 'te', 'hi'].includes(body.lang) ? body.lang : ''
  };
  if (!d.name || !d.message) return { error: 'missing' };
  if (!d.phone && !d.email) return { error: 'missing_contact' };
  if (d.email && !EMAIL.test(d.email)) return { error: 'bad_email' };
  if (d.phone && !/^[+()\d\s-]{7,30}$/.test(d.phone)) return { error: 'bad_phone' };
  return { data: d };
}

const text = (d) => {
  const lines = [`New enquiry from the ${d.site === 'qubirex' ? 'Qubirex' : 'Inferexaa'} website`, '', `Name: ${d.name}`];
  if (d.org) lines.push(`College / company: ${d.org}`);
  if (d.topic) lines.push(`I am: ${d.topic}`);
  if (d.phone) lines.push(`Phone / WhatsApp: ${d.phone}`);
  if (d.email) lines.push(`Email: ${d.email}`);
  if (d.lang) lines.push(`Page language: ${d.lang}`);
  lines.push('', d.message);
  return lines.join('\n');
};

export async function handleContact(request, env = process.env, fetchImpl = fetch) {
  if (request.method !== 'POST') return json(405, { error: 'method' }, { allow: 'POST' });
  if (!sameOrigin(request)) return json(403, { error: 'origin' });
  const body = await readJson(request);
  if (!body) return json(400, { error: 'bad_request' });
  if (clean(body.website, 200)) return json(200, { ok: true }); // honeypot: pretend success, send nothing
  const rl = rateLimit('contact', visitorKey(request), 5, 3600_000);
  if (!rl.ok) return json(429, { error: 'rate_limited' }, { 'retry-after': String(rl.retryAfter) });
  const { data, error } = validate(body);
  if (error) return json(400, { error });

  const jobs = [];
  if (env.RESEND_API_KEY) {
    jobs.push(fetchImpl('https://api.resend.com/emails', {
      method: 'POST', headers: { authorization: `Bearer ${env.RESEND_API_KEY}`, 'content-type': 'application/json' },
      body: JSON.stringify({
        from: env.CONTACT_FROM || 'Inferexaa website <onboarding@resend.dev>', to: [env.CONTACT_TO || 'hello@inferexaa.com'],
        ...(data.email ? { reply_to: data.email } : {}),
        subject: `Website enquiry: ${data.name}${data.org ? `, ${data.org}` : ''} (${data.site})`, text: text(data)
      })
    }).then(r => { if (!r.ok) throw new Error(`email ${r.status}`); }));
  }
  if (env.CONTACT_WEBHOOK_URL) {
    jobs.push(fetchImpl(env.CONTACT_WEBHOOK_URL, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...data, receivedAt: new Date().toISOString() }) })
      .then(r => { if (!r.ok) throw new Error(`webhook ${r.status}`); }));
  }
  if (!jobs.length) { console.error('contact: no delivery configured (set RESEND_API_KEY or CONTACT_WEBHOOK_URL)'); return json(503, { error: 'not_configured' }); }
  const results = await Promise.allSettled(jobs);
  const delivered = results.some(r => r.status === 'fulfilled');
  // Log only the outcome, never the enquiry itself.
  results.forEach(r => r.status === 'rejected' && console.error('contact: delivery failed:', r.reason?.message));
  return delivered ? json(200, { ok: true }) : json(502, { error: 'delivery_failed' });
}
