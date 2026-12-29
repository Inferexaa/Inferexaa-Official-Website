// node --test packages/brand/server/accessGate.test.mjs — Fault 4: the private-preview gate
// for both websites. The code here is a test value, not a real one.
import test from 'node:test'; import assert from 'node:assert/strict';
import { accessGate, tokenFor, COOKIE, PATH } from './accessGate.js';
import inferexaa from '../../../middleware.js';
import qubirex from '../../../apps/qubirex/middleware.js';

const CODE = 'test-only-code-7f3a9c2e';
const page = (p, headers = {}) => new Request(`https://qubirex-website.vercel.app${p}`, { headers: { accept: 'text/html', ...headers } });
const post = (fields) => new Request(`https://qubirex-website.vercel.app${PATH}`, { method: 'POST', headers: { 'content-type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(fields).toString() });

test('both sites: the gate is off until ACCESS_GATE_CODE is set', async () => {
  delete process.env.ACCESS_GATE_CODE;
  assert.equal(await inferexaa(page('/')), undefined);
  assert.equal(await qubirex(page('/te/')), undefined);
});

test('both sites: on, a visitor without the code sees only the private form', async () => {
  process.env.ACCESS_GATE_CODE = CODE;
  for (const [mw, name] of [[inferexaa, 'Inferexaa'], [qubirex, 'Qubirex']]) {
    const r = await mw(page('/privacy/'));
    assert.equal(r.status, 401);
    const body = await r.text();
    assert.match(body, new RegExp(`${name} is not public yet`));
    assert.ok(!body.includes(CODE));
  }
  delete process.env.ACCESS_GATE_CODE;
});

test('the right code lets the browser in for 30 days; a wrong one does not', async () => {
  const env = { ACCESS_GATE_CODE: CODE };
  assert.equal((await accessGate(post({ code: 'wrong', next: '/' }), env)).status, 401);
  const ok = await accessGate(post({ code: CODE, next: '/te/' }), env);
  assert.equal(ok.status, 303);
  assert.equal(ok.headers.get('location'), '/te/');
  assert.match(ok.headers.get('set-cookie'), /HttpOnly; Secure; SameSite=Lax/);
  assert.equal(await accessGate(page('/te/', { cookie: `${COOKIE}=${await tokenFor(CODE)}` }), env), undefined);
  assert.equal((await accessGate(post({ code: CODE, next: '//evil.example' }), env)).headers.get('location'), '/');
});
