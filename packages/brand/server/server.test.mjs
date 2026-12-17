// node --test packages/brand/server  — checks the three functions without network.
import test from 'node:test'; import assert from 'node:assert/strict';
import { handleContact, validate } from './contact.js';
import { handleMentor, MAX_ANSWER_CHARS } from './mentor.js';
import { handleVerify, validId } from './verify.js';

let ipN = 0;
const req = (body, { method = 'POST', origin = 'https://inferexaa.com', ip } = {}) => new Request('https://inferexaa.com/api/x', {
  method, headers: { 'content-type': 'application/json', host: 'inferexaa.com', origin, 'x-forwarded-for': ip || `10.0.0.${++ipN}` }, body: method === 'POST' ? JSON.stringify(body) : undefined });
const good = { site: 'qubirex', name: 'Test Person', org: 'Test College', phone: '+91 90000 00000', email: 'test@example.com', topic: 'College', message: 'Hello', lang: 'te' };

test('contact: validation', () => {
  assert.equal(validate({ ...good, name: '' }).error, 'missing');
  assert.equal(validate({ ...good, phone: '', email: '' }).error, 'missing_contact');
  assert.equal(validate({ ...good, email: 'nope' }).error, 'bad_email');
  assert.equal(validate(good).data.site, 'qubirex');
});

test('contact: sends email and webhook, never without config', async () => {
  const calls = []; const f = async (url, o) => { calls.push({ url, body: JSON.parse(o.body), auth: o.headers.authorization }); return new Response('{}', { status: 200 }); };
  let r = await handleContact(req(good), {}, f); assert.equal(r.status, 503); assert.equal(calls.length, 0);
  r = await handleContact(req(good), { RESEND_API_KEY: 'k', CONTACT_WEBHOOK_URL: 'https://hook.test/x' }, f);
  assert.equal(r.status, 200); assert.equal(calls.length, 2);
  const mail = calls.find(c => c.url.includes('resend')); assert.equal(mail.body.to[0], 'hello@inferexaa.com'); assert.equal(mail.body.reply_to, 'test@example.com');
  assert.match(mail.body.text, /Test College/); assert.match(mail.body.subject, /qubirex/);
});

test('contact: honeypot, origin, rate limit, failure', async () => {
  const calls = []; const f = async (u) => { calls.push(u); return new Response('{}'); };
  assert.equal((await handleContact(req({ ...good, website: 'spam' }), { RESEND_API_KEY: 'k' }, f)).status, 200); assert.equal(calls.length, 0);
  assert.equal((await handleContact(req(good, { origin: 'https://evil.example' }), { RESEND_API_KEY: 'k' }, f)).status, 403);
  const codes = []; for (let i = 0; i < 6; i++) codes.push((await handleContact(req(good, { ip: '9.9.9.9' }), { RESEND_API_KEY: 'k' }, f)).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 200, 429]);
  const bad = async () => new Response('x', { status: 500 });
  assert.equal((await handleContact(req(good), { RESEND_API_KEY: 'k' }, bad)).status, 502);
});

test('mentor: off by default, key only on server, limits', async () => {
  let seen; const f = async (url, o) => { seen = { url, o }; return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: 'x'.repeat(2000) }] } }] })); };
  assert.equal((await handleMentor(req({ q: 'hi', lang: 'te' }), {}, f)).status, 404);
  assert.equal((await handleMentor(req({ q: 'hi' }), { LIVE_MENTOR: 'false', GEMINI_API_KEY: 'k' }, f)).status, 404);
  const env = { LIVE_MENTOR: 'true', GEMINI_API_KEY: 'k' };
  const r = await handleMentor(req({ q: 'What is a loop?', lang: 'te' }, { ip: '8.8.8.8' }), env, f);
  assert.equal(r.status, 200); const { answer } = await r.json(); assert.ok(answer.length <= MAX_ANSWER_CHARS + 1);
  assert.equal(seen.o.headers['x-goog-api-key'], 'k'); assert.ok(!seen.url.includes('key='));
  assert.match(JSON.parse(seen.o.body).systemInstruction.parts[0].text, /Telugu/);
  const codes = []; for (let i = 0; i < 5; i++) codes.push((await handleMentor(req({ q: 'q' }, { ip: '8.8.8.8' }), env, f)).status);
  assert.deepEqual(codes, [200, 200, 200, 200, 429]);
});

test('verify: off by default, validates, passes only status', async () => {
  assert.ok(validId('QBX-7K2M9P4R8T1K')); assert.ok(!validId('QBX-7K2M9P4R8T1L'));
  const get = () => req(null, { method: 'GET' });
  assert.equal((await handleVerify(get(), 'QBX-7K2M9P4R8T1K', {})).status, 404);
  const env = { VERIFY_LIVE: 'true', APP_URL: 'https://app.test' };
  assert.equal((await handleVerify(get(), 'QBX-7K2M9P4R8T1L', env)).status, 400);
  let url; const found = async (u) => { url = u; return new Response(JSON.stringify({ status: 'valid', holder: 'Private Name' })); };
  const r = await handleVerify(get(), 'qbx-7k2m9p4r8t1k', env, found);
  assert.equal(url, 'https://app.test/api/verify/QBX-7K2M9P4R8T1K'); assert.deepEqual(await r.json(), { status: 'valid' });
  assert.equal((await handleVerify(get(), 'QBX-7K2M9P4R8T1K', env, async () => new Response('{}', { status: 404 }))).status, 404);
});
