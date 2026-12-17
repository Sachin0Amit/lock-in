# REF_LOG — Chemical Kinetics (the fold) reference fetches

Retrieval date for all sources: **2026-12-17**. Fetch agent: research subagent, sandbox shell (curl + pdftotext + lxml).

---

## Source 1 — NCERT Class 12 Chemistry, Unit 3 "Chemical Kinetics" — ✅ LANDED

- **Full URL used (final successful fetch):** `https://ncert.nic.in/textbook/pdf/lech103.pdf`
- **Attempts:**
  1. `https://ncert.nic.in/textbook/pdf/lech103.pdf` (plain curl) — FAILED: TLS certificate verification failure (sandbox trust store rejects ncert.nic.in chain), HTTP 000, 0 bytes.
  2. `https://ncert.nic.in/ncerts/l/lech103.pdf` (curl -k) — returned HTTP 200 but 371 kB of **HTML (NCERT homepage)**, not the PDF; wrong path in the current site layout.
  3. `https://ncert.nic.in/textbook/pdf/lech103.pdf` (curl -k) — **HTTP 200, `application/pdf`, 3,984,702 bytes, PDF 1.6 — SUCCESS.**
- **Saved as:** `refs/ncert-lech103.pdf`; text extracted with `pdftotext -layout` → `refs/ncert-lech103.txt` (1,575 lines, clean text layer).
- **Edition:** Chemistry Part I, Unit 3, "Rationalised 2022-23" (PDF metadata + "Reprint 2026-27" footers), book pages 62–88, exercises 3.1–3.30.
- **Licence/use note:** NCERT textbook published by the National Council of Educational Research and Training, Government of India. Not an open licence; NCERT grants free access for study/personal and educational use. Treat as *study reference / quotation-with-attribution* material: cite the unit and page numbers, paraphrase and re-derive rather than reproducing long passages wholesale in the chapter.
- **Honesty note:** What was fetched vs failed — the PDF itself and its full text layer were obtained, and everything recorded in `extract-ncert-lech103.md` (section list, Examples 3.1–3.10, Tables 3.1–3.4, equations 3.1–3.23, exercise themes 3.1–3.30, book-given intext answers) was read directly from the extracted text. Nothing was reconstructed from memory; every number in the extract was taken from the text file. Caveats: pdftotext occasionally garbles inline math symbols (e.g. log exponents split across lines, `®` for →, some ×10⁻ⁿ spacing); values were sanity-checked in context. The rationalised edition lacks the old catalysis sections (homogeneous/heterogeneous/enzyme) — that absence is real, not a fetch failure.

---

## Source 2 — OpenStax Chemistry 2e, Chapter 12 "Kinetics" — ✅ LANDED

- **Full URLs used (all 8 fetched, HTTP 200 each):**
  - `https://openstax.org/books/chemistry-2e/pages/12-introduction`
  - `https://openstax.org/books/chemistry-2e/pages/12-1-chemical-reaction-rates`
  - `https://openstax.org/books/chemistry-2e/pages/12-2-factors-affecting-reaction-rates`
  - `https://openstax.org/books/chemistry-2e/pages/12-3-rate-laws`
  - `https://openstax.org/books/chemistry-2e/pages/12-4-integrated-rate-laws`
  - `https://openstax.org/books/chemistry-2e/pages/12-5-collision-theory`
  - `https://openstax.org/books/chemistry-2e/pages/12-6-reaction-mechanisms`
  - `https://openstax.org/books/chemistry-2e/pages/12-7-catalysis`
- **Site build served:** REX v4 web app, archive version `20260604.144757`, book/content version `3be4b60` (read from `window.__PRELOADED_STATE__` in the returned HTML).
- **Dead ends tried (logged for honesty):** the OpenStax archive content API (`https://openstax.org/apps/archive/20260604.144757/contents/<uuid>(.json|@.json|:version.json)`) returned 404/SPA fallback for every pattern probed, and legacy `https://archive.cnx.org/contents/<uuid>` returned connection failure (000) — the CNX archive is defunct. Fallback method that worked: the openstax.org section pages are **server-rendered**; full section HTML (including MathML, tables, examples) is embedded in the response body. Extracted `<main class="page-content">` with lxml and linearized to text (special-casing examples, solutions, tables, and MathML). Raw converted text kept in working scratch files (`/home/z/tmp-oswork/*.txt`), deliverable is `refs/extract-openstax-ch12.md`.
- **Licence/use note:** OpenStax Chemistry 2e is licensed **CC BY 4.0** (© Rice University). Free to reuse, adapt, and quote with attribution; ideal anchor for the chapter — recommend citing e.g. "OpenStax Chemistry 2e, §12.4 (CC BY 4.0)" and linking section URLs.
- **Honesty note:** All seven sections plus the chapter introduction were fetched and read in full; every worked example (12.1–12.15), both summary tables (12.1, 12.2), the enzyme-class table (12.3), and the Arrhenius k/T data table were captured with their real numbers, as recorded in `extract-openstax-ch12.md`. **Not fetched:** the chapter *Exercises* page (separate URL; not required by the task) and embedded figures (images not needed). Caveats: (a) MathML was linearized, so 2-D constructs (fractions, stacked units) appear flattened — e.g. `«rate = k [ NO 2 ] 2»` means rate = k[NO₂]²; fraction bars were read positionally, so values were cross-checked against surrounding prose (all checked numbers are self-consistent); (b) Example 12.13's check-your-learning prints the N₂O₅ decomposition as "2N₂O₅ → 4NO + 3O₂" (non-standard stoichiometry as printed on the page; the k values and Ea = 110 kJ/mol are what the source gives); (c) a few pages drop spaces oddly around inline math ("…decays to Xe-131 according…" fine; "order in H 2 = 1" style artifacts) — re-read carefully when quoting.

---

## Coverage gaps in both sources (for the chapter author, not fetch failures)

- **Chain reactions / branching chains:** covered by NEITHER source (not in NCERT rationalised unit, not in OpenStax 12). If the fold needs chain-reaction grounding (H₂ + Br₂, explosions), a third source must be fetched (e.g. LibreTexts / Atkins excerpt) — do NOT invent from memory.
- **Steady-state approximation by name:** absent from both. OpenStax Example 12.14 (pre-equilibrium intermediate elimination) is the nearest accessible analogue at bridge level.
- **Pseudo-first-order / inversion of cane sugar:** NCERT §3.3 (pseudo first order + cane sugar inversion) is the anchor; OpenStax does not cover it.
- **Units & order-vs-molecularity comparison tables:** NCERT Tables 3.3/3.4 + prose conclusions; OpenStax Table 12.1/12.2. Both captured.
