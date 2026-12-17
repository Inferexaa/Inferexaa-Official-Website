// POST /api/mentor: "Ask Professor Qubirex" with the real AI mentor.
// OFF unless LIVE_MENTOR=true is set in Vercel (founder approves billing first).
// The browser never calls the AI API; only this function does, with the key
// held in Vercel env vars:
//   LIVE_MENTOR=true, GEMINI_API_KEY, optional GEMINI_MODEL (default gemini-2.5-flash)
// Limits: 5 questions per visitor per hour, 500-character question, short answer.
// No logging of questions, answers or visitor details.
import { json, visitorKey, rateLimit, sameOrigin, readJson, clean } from './util.js';

const LANG = { en: 'simple English', te: 'everyday spoken Telugu (keep code and technical words like loop, function, SQL in English)', hi: 'everyday spoken Hindi (keep code and technical words like loop, function, SQL in English)' };
export const MAX_ANSWER_CHARS = 900;

const system = (lang) => `You are Professor Qubirex, a warm, patient programming teacher for Indian college students.
Answer in ${LANG[lang]}. Keep it under 120 words: one clear idea, one everyday Indian example (a classroom, a shop, cricket, a bus), and if useful a tiny code snippet.
Only answer questions about programming, computer science, data, or studying and careers in tech. For anything else, say politely that you can only help with learning to code.
Never ask for or repeat personal details. Plain text, no markdown headings.`;

export async function handleMentor(request, env = process.env, fetchImpl = fetch) {
  if (env.LIVE_MENTOR !== 'true' || !env.GEMINI_API_KEY) return json(404, { error: 'off' });
  if (request.method !== 'POST') return json(405, { error: 'method' }, { allow: 'POST' });
  if (!sameOrigin(request)) return json(403, { error: 'origin' });
  const body = await readJson(request, 4000);
  const q = clean(body?.q, 500); const lang = ['en', 'te', 'hi'].includes(body?.lang) ? body.lang : 'en';
  if (!q) return json(400, { error: 'bad_request' });
  const rl = rateLimit('mentor', visitorKey(request), 5, 3600_000);
  if (!rl.ok) return json(429, { error: 'rate_limited' }, { 'retry-after': String(rl.retryAfter) });

  const model = (env.GEMINI_MODEL || 'gemini-2.5-flash').replace(/[^\w.-]/g, '');
  try {
    const r = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', signal: AbortSignal.timeout(15_000),
      headers: { 'content-type': 'application/json', 'x-goog-api-key': env.GEMINI_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: system(lang) }] },
        contents: [{ role: 'user', parts: [{ text: q }] }],
        generationConfig: { maxOutputTokens: 400, temperature: 0.4, thinkingConfig: { thinkingBudget: 0 } }
      })
    });
    if (!r.ok) { console.error('mentor: upstream', r.status); return json(502, { error: 'upstream' }); }
    const data = await r.json();
    let answer = (data?.candidates?.[0]?.content?.parts || []).map(p => p.text || '').join('').trim();
    if (!answer) return json(502, { error: 'empty' });
    if (answer.length > MAX_ANSWER_CHARS) answer = answer.slice(0, MAX_ANSWER_CHARS).replace(/\s+\S*$/, '') + '…';
    return json(200, { answer });
  } catch (e) { console.error('mentor: failed', e?.name); return json(502, { error: 'upstream' }); }
}
