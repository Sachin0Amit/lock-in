# POLITICAL-SCIENCE CH.1 — MASTER PLAN + COMMON SPEC (EXAM-GAP LANE RUN 6)

Book: `src/data/library/books/humanities/political-science/book.ts` — chapter 1 `what-is-politics` — 'What Is Politics?' — FIVE planned lessons, no folds in the ledger (the fifth planned lesson 'Unit 2: Research Methodology and Methods' hosts the UGC-NET PS unit-2 fold verbatim as its own lesson).
Pin engine: `docs/research/pol-ch01-wip/pin_check_pol1.py` — **36/36 ALL GREEN** before prose (it caught one quiz-key collision with a shipped anatomy key and re-keyed 1.1).
Reference ground: Heywood Politics ch.1 (the book's register) · NCERT Political Theory class 11 · the Montevideo Convention treaty text (jus.uio.no official mirror) · the faces-of-power dates (Dahl 1957 / Bachrach-Baratz 1962 / Lukes 1974, Baldwin-corroborated) · the Constituent Assembly census (constitutionofindia.net) · UGC NET PS unit 2 · SOURCE_LOG run-6 block.

## SEAT MAP

| seat | lesson id | title | quiz key | target words |
|---|---|---|---|---|
| A | `pol-power-and-its-faces` | Power and Its Faces | [4,1,3,2,0] | ~6,200 |
| B | `pol-authority-and-legitimacy` | Authority and Legitimacy | [2,4,0,1,3] | ~6,100 |
| C | `pol-state-and-sovereignty` | The State and Sovereignty | [1,0,3,4,2] | ~6,900 |
| D | `pol-approaches-census` | The Approaches' Census | [3,2,0,1,4] | ~6,100 |
| E | `pol-research-methods` | Unit 2: Research Methodology and Methods | [0,1,2,3,4] | ~6,100 |

## THE PART CONTRACT (binding, verbatim — the run-5 lessons LEARNED these)

1. File: `docs/research/pol-ch01-wip/part-pol1<SEAT>.ts`. Self-contained: NO imports except
   `import type { Lesson } from '../../../src/data/library/types'`.
2. Namespace: palette `c1A..c1E`, font `f1A..f1E` = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
   rounder `r1A..r1E`, helpers `pol1ATxt/Line/Dot/Ring/Rrect/Rect/Bar/Arrow/Svg` (prefix pol1X). NEVER reference another seat's helpers.
3. Export: `export const lessonPol1A: Lesson = {...}` (…B/C/D/E).
4. **THE QUIZ IS A BLOCK** (NOT a lesson-level field — the reader renders blocks only):
   the LAST blocks are `{ kind: 'heading', text: 'Check yourself before moving on' }` then
   `{ kind: 'quiz', title: '<Lesson title> — five questions', items: [ 5 items x 5 options, answer = the pinned key index, explain on every distractor ] },`.
   NO `quiz:` lesson field anywhere.
5. **THE EXERCISES ARE A BLOCK**: `{ kind: 'exercises', title: '<Lesson title> — exercise set', sets: [ { level: 'L1', questions: [ { q, solution: [ 'Sol. …', …lines ], answer: '…', figures?: [{caption, svg}] } ] } … ] }` — 15 questions, levels L1..L6 = 2/3/3/3/2/2, every solution a STRING ARRAY + `answer` field.
6. Figures: >= 4 body SVG figures (in blocks) + >= 3 solution figures EMBEDDED in exercise `figures` arrays. Vivid palette hexes ONLY (no blue/indigo, no retired set); SVG text = plain strings (no $/TeX, minus U+2212, NO caret — Unicode superscripts); every label matches prose; every figure referenced by prose.
7. KaTeX escape law: every TeX command double-backslashed in TS strings; no lone backslash-letter; `\u2019`-style unicode escapes for apostrophes inside single-quoted strings (never a bare quote).
8. Word floors: >= 6,000 counted words per lesson (targets 6,100-6,900). The canonical counter = countLessonWords.
9. Lesson fields: id, number ('1.1'..'1.5'), title (EXACTLY the planned title — 1.5 verbatim 'Unit 2: Research Methodology and Methods'), concepts 5-8, objectives 5, prerequisites (1.5: ['stat-populations-samples-data-types']; others: [] or one written lesson), sources (the keys YOUR lesson leans on: 'heywood-politics', 'montevideo-1933', 'ncert-political-theory', 'faces-of-power-dates', 'constituent-assembly-census', 'ugc-net-ps-unit2'), and blocks LAST with the quiz block at the very end.
10. The pinned numbers (from the engine): the faces dates 1957/1962/1974; the island council 9 members/5 votes/7 agenda/2 suppressed = 28.6%; Weber 1864-1920, the three pure types, Economy and Society posthumous 1922; Montevideo signed 26 Dec 1933, in force 26 Dec 1934, Article 1's four qualifications, the US signed-not-ratified; UN 193 members; microstate ~10,000 vs India 1,408 million; Vatican 0.44 km2 vs Russia 17.1 million km2; the Assembly census (9 Dec 1946 first sat, 389→299 seats, 2y 11m 18d, 167 sitting days, adopted 26 Nov 1949, effective 26 Jan 1950, Sinha/Prasad/Rau/Ambedkar, 395 articles/22 parts/8 schedules); Lasswell 1936; Easton 1965 + the post-behavioural call 1969; the shelf census 40 = 22+13+5 (55% quantitative); the survey census 800/100/12.5%/85 usable = 85%; the 2×2×2 design 8 cells; reliability 0.9 ≠ validity.

## QUIZ KEYS (pinned; pairwise distinct; disjoint from all 18 shipped exam-gap keys)
A [4,1,3,2,0] · B [2,4,0,1,3] · C [1,0,3,4,2] · D [3,2,0,1,4] · E [0,1,2,3,4]

## HARNESS (each part carries its engine checks at the file bottom OR a separate v-file)
v-pol1X.ts pattern (the macro v-file template): ENGINE (recompute every pinned number) + PINS (id/title/number/prereqs/sources/concepts/objectives; word floor; the quiz BLOCK 5x5 on the pinned key + explains; the exercises block 15 with census {L1:2,L2:3,L3:3,L4:3,L5:2,L6:2} + string-array solutions + answers; body figures >= 4; palette hygiene: no retired hexes/blue/indigo, no caret in SVG text, U+2212 present; no lone backslash-letter; namespace purity; words field omitted).
