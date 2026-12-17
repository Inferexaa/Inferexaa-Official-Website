# Telugu and Hindi review

Every Telugu and Hindi string on both sites was written for this build and is
marked `needs_review: true` until a native speaker approves it.

Files (open in Excel or Google Sheets; UTF-8):

- `inferexaa-strings.csv`: the Inferexaa site (inferexaa.com, /te/, /hi/)
- `inferexaa-new-strings-redesign.csv`: only the strings that are new or changed in the December redesign
- `qubirex-strings.csv`: the Qubirex site, including the five Ask Professor
  Qubirex demo answers (`professor-demo.*` rows)
- `shared-ui-strings.csv`: header, footer and form words used on both sites

For each row, put "yes" in **Approved?**, or write the better wording in the
**Corrected** column. Rows that are the same in every language (names, email,
code, the sample Evidence ID) are left out.

Notes for the reviewer:

- Aim for everyday spoken Telugu/Hindi, the way a student or parent talks.
  Technical words (Python, SQL, loop, WhatsApp, Passport) stay in English on purpose.
- The English lecture note in Priya's story ("A loop is a control-flow
  construct…") stays English on purpose: it shows what confused her.
- The Inferexaa WhatsApp demo is Telugu/English only, so its Hindi column is empty.

When the sheets come back, the corrections are copied into
`apps/*/src/i18n/{te,hi}.json`, `apps/qubirex/src/i18n/professor.json` and
`packages/brand/i18n/ui.js`, and `needs_review` is set to false.
