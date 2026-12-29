# Inferexaa and Qubirex websites: hand-over

Two static sites in one repository (Astro, npm workspaces):

| Site | Folder | Domain | Vercel project |
|---|---|---|---|
| Inferexaa (company) | `apps/inferexaa` | not confirmed; today inferexaa-official-website.vercel.app (`PUBLIC_INFEREXAA_SITE_URL`) | `inferexaa-official-website` (root of repo, see `vercel.json`) |
| Qubirex (product) | `apps/qubirex` | not confirmed; today qubirex-website.vercel.app (`PUBLIC_QUBIREX_SITE_URL`) | `qubirex-website` (root directory `apps/qubirex`) |

Shared design system, components, legal pages and server code live in `packages/brand`.
Each site has English (`/`), Telugu (`/te/`) and Hindi (`/hi/`) home pages, plus
`/privacy/`, `/terms/`, a 404 page, `robots.txt`, `sitemap.xml` and a share image.

```
npm install
npm run dev:inferexaa      # or dev:qubirex
npm run build              # both sites
npm test                   # server functions (contact, mentor, verify)
```

## Environment variables (set in Vercel only, never in the repo)

Everything works without any of these; features stay off or in demo mode.

| Variable | Project | What it does | Default |
|---|---|---|---|
| `RESEND_API_KEY` | both | Sends contact-form enquiries by email (resend.com) | not set: form shows an error and points to WhatsApp |
| `CONTACT_TO` | both | Where enquiries go | `inferexaa@gmail.com` |
| `CONTACT_FROM` | both | Sender, from a domain verified in Resend, e.g. `Inferexaa website <website@inferexaa.com>` | Resend test sender (only delivers to the Resend account's own email) |
| `CONTACT_WEBHOOK_URL` | both | Optional: also save each enquiry to a Google Sheet / CRM (POSTs JSON) | not set |
| `LIVE_MENTOR` | Qubirex | `true` turns on the real AI mentor (server side) | off |
| `PUBLIC_LIVE_MENTOR` | Qubirex | `true` makes the page call it (needs a rebuild) | off: demo answers |
| `GEMINI_API_KEY` | Qubirex | Gemini key, used only inside `/api/mentor` | not set |
| `GEMINI_MODEL` | Qubirex | Model name | `gemini-2.5-flash` |
| `VERIFY_LIVE` | Qubirex | `true` turns on `/api/verify/:id` (server side) | off |
| `PUBLIC_VERIFY_LIVE` | Qubirex | `true` makes the Verify box use it (needs a rebuild) | off: shows the sample |
| `APP_URL` | Qubirex | The Qubirex app the proxy asks | `https://mvp-v4.vercel.app` |
| `PUBLIC_APP_URL` | Qubirex | Where the Verify box sends people for the full result | `https://mvp-v4.vercel.app` |

Safety built in: the AI key never reaches the browser; the mentor allows
5 questions per visitor per hour, 500-character questions and a short answer
(max 400 tokens, cut at 900 characters); the contact form has a honeypot, a
same-origin check and 5 enquiries per visitor per hour; nothing logs
questions, enquiries, names, contacts or IP addresses (the limiter keeps a
salted hash in memory for an hour). The verify proxy passes back only
`{ status }`.

## TODO(founder)

1. **Email delivery:** create a Resend account, verify the `inferexaa.com` domain (DNS records), add `RESEND_API_KEY`, `CONTACT_FROM` (and optionally `CONTACT_WEBHOOK_URL`) to both Vercel projects. Until then the contact form cannot deliver.
2. **Phone and WhatsApp:** done. +91 99639 99173 confirmed for both.
3. **Founders:** done. Kakani Mouli Nuthana Sasivadan (Founder & CEO) and Osolla Ganapathi (Co-founder & CTO). Photos fall back to initials if they fail to load.
4. **Address:** hidden (as decided). If the lawyer needs the registered office on the privacy page, set `showAddress: true`.
5. **Legal:** privacy policy and terms are drafts marked "for legal review". Lawyer to approve, then remove the banner in `packages/brand/components/LegalPage.astro`.
6. **Translations:** Telugu and Hindi need a native speaker's approval (`docs/translation-review/`). Then set `needs_review` to false.
7. **Qubirex domain:** the brand is Qubirex (q-u-b-i-r-e-x). The earlier misspelt domain was removed from the code (fault 3 of Sasi's fix list, 26 Dec 2026). Once the company's own domain is confirmed and attached in Vercel, set `PUBLIC_QUBIREX_SITE_URL` on both website projects (the Inferexaa site links to Qubirex too) and redeploy. Every link, canonical tag, sitemap and robots.txt follows it (`packages/brand/sites.js`).
8. **inferexaa.com:** the domain is **not attached** to the `inferexaa-official-website` Vercel project (its only domain is `inferexaa-official-website.vercel.app`). If the company owns `inferexaa.com`, add it (and `www`) under Project → Settings → Domains, update DNS at the registrar as Vercel shows, then set `PUBLIC_INFEREXAA_SITE_URL=https://inferexaa.com` on both website projects and redeploy. Nothing in the site blocks indexing. The old `index.html`, `privacy.html`, `terms.html` and `assets/` at the repo root can then be deleted.
9. **AI mentor:** only after approving Gemini billing: set `GEMINI_API_KEY`, `LIVE_MENTOR=true`, `PUBLIC_LIVE_MENTOR=true` on the Qubirex project and redeploy. Update the privacy page sentence about the mentor at the same time (it already describes this case).
10. **Verify:** when the app's Passport verification is live for real students, set `VERIFY_LIVE=true` and `PUBLIC_VERIFY_LIVE=true`.
11. **Analytics:** none installed. If wanted, Vercel Web Analytics (cookie-free) can be turned on; update the privacy page first.
12. **Share image text:** `apps/*/public/og-*.png` (1200×630). Re-render if the headline changes.

## Design tokens

Defined in `packages/brand/styles/brand.css` (values mirrored in `tokens.js`);
shown live on `/brand/` of each site (not indexed). Each site uses its own logo's colours.

**Inferexaa** (`[data-brand="inferexaa"]`)

| Token | Value | Use |
|---|---|---|
| `--accent` | `#ec7128` | Flame orange: links, kickers, key lines (6.4:1 on background) |
| `--primary` / `--gold` | `#fab029` | Crest gold: the one primary button only; text on it `#0f0d0c` (10.4:1) |
| `--crimson` | `#911529` | Stamps, fills, thin lines; never text |
| `--wine` | `#700d26` | Large quiet fills |
| `--s0…--s3`, `--ink` | `#0f0d0c #161312 #1c1817 #242020`, `#0a0908` | Surfaces |
| `--text` / `--muted` | `#ece5dd` / `#9c9691` | 15.5:1 / 6.6:1 |

**Qubirex** (`[data-brand="qubirex"]`)

| Token | Value | Use |
|---|---|---|
| `--accent` | `#F89833` | Logo orange: links, kickers, key lines |
| `--primary` | `#C4302A` (hover `#A8203C`) | The one primary button; text white |
| `--crimson` | `#BC1F3D` | Stamps, fills; never text |
| `--wine` | `#7D1A2E` | Large quiet fills |
| `--gold` | `#c79a57` | Only the Passport card edge and seal |
| `--s0…--s3`, `--ink` | `#121A21 #17222B #1B252E #22303B`, `#0d1318` | Surfaces |
| `--text` / `--muted` | `#F5F1EC` / `#A9B4BD` | |

**Shared:** type: Outfit 600/700 (headings, Latin), Anek 400/500/600 Latin and
400/600 Telugu and Devanagari (body), "Anek UI" tiny subsets for language labels and
decorative words, size-matched Arial fallbacks; sizes `--fs-hero` clamp(2.4–4.4rem),
`--fs-h2` clamp(1.7–2.5rem), `--fs-body` 1.0625rem; spacing 4px steps
(`--space-1` … `--space-24`); radius 8 / 14 / 22 / pill; motion 200–400 ms,
`cubic-bezier(.2,.7,.2,1)`; every animation has a reduced-motion end state.
All text pairs meet WCAG AA (lowest 5.5:1).

## Lighthouse (mobile, local build served with compression), 17 December 2026

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS |
|---|---|---|---|---|---|---|
| Inferexaa `/` (redesign) | 97 | 100 | 100 | 100 | 2.3 s | 0.00 |
| Inferexaa `/te/` (redesign) | 97 | 100 | 100 | 100 | 2.4 s | 0.00 |
| Inferexaa `/hi/` (redesign) | 92 | 100 | 100 | 100 | 3.2 s | 0.00 |
| Qubirex `/` | 97 | 100 | 100 | 100 | 2.2 s | 0.00 |
| Qubirex `/te/` | 97 | 100 | 100 | 100 | 2.6 s | 0.00 |
| Qubirex `/hi/` | 92 | 100 | 100 | 100 | 3.2 s | 0.00 |

Inferexaa rows re-measured after the redesign. Hindi pages stay the slowest to
paint (LCP 3.2 s) because of the two ~90 KB Devanagari font files.

## Inferexaa redesign (December 2026)

The Inferexaa site keeps the new words and rules and brings back the old site's
look: own header with "Book a call", two-column hero with the glass "one evening"
panel, glass service cards with chat examples, the six-part grid, the "Watch one
evening" simulator (Trace view / Chat view), the radar, the timeline, client
cards, About with a facts panel, the CTA band, a two-column contact and a
four-column footer. All Inferexaa-only components live in
`apps/inferexaa/src/components/Ix*.astro`; the Qubirex site is unchanged.
New Telugu/Hindi strings for review: `docs/translation-review/inferexaa-new-strings-redesign.csv`.

## Private until publication (Fault 4, Sasi's fix list, 26 Dec 2026)

- Every page is `noindex` (header, robots.txt, meta) until `PUBLIC_ALLOW_INDEXING=true` is set in the Vercel project and the `X-Robots-Tag` header is removed from `vercel.json` / `apps/qubirex/vercel.json`.
- Access-code gate: `middleware.js` (Inferexaa project) and `apps/qubirex/middleware.js` (Qubirex project), logic in `packages/brand/server/accessGate.js`. OFF until `ACCESS_GATE_CODE` (16+ random characters, Sensitive, Production and Preview) is set in each project and it is redeployed. Full steps: `docs/qa/FAULT4_PRIVATE_ACCESS.md` in the app repo.
- The privacy and terms pages still say "Draft for legal review" while the contact form is live: needs the lawyer's sign-off, or keep the gate on until then.
