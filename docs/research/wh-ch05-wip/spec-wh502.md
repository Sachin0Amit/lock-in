# spec-wh502 — HSS RUN 8 seat 5.2 'The Columbian Exchange' (Task ID 8-2)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch05-wip/part-wh502.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch05-wip/v-wh502.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch04-wip/v-wh404.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.4 exemplars)
- `docs/research/wh-ch04-wip/part-wh404.ts` — the part exemplar: palette const, SVG helpers, figure functions F1..Fn, section arrays, final `export const lessonWh404: Lesson = {...}` with blocks [ ...section arrays..., terms, formulas, quiz, exercises ]
- `docs/research/wh-ch04-wip/v-wh404.ts` — the harness exemplar: Chk/engine/pins collectors, E01..E14 engine checks, runPins() with P01..P11, the bottom harness (report + process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch05-wip/WH_CH05_MASTER_PLAN.md` — the chapter plan + pinned numbers

## Lesson identity (EXACT)
- export name `lessonWh502`; `id: 'wh-columbian-exchange'`; `number: '5.2'`; `title: 'The Columbian Exchange'`
- `prerequisites: ['wh-voyages-and-their-instruments']`
- `sources: ['wh-web-exchange', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): Crosby's term; the two cargo lists; the smallpox catastrophe; the demographic earthquake; syphilis the return leg; the potato dividend; the maize dividend; the exchange as the world's biggest biological event
- 6 objectives that carry the pinned numbers below

## Part-file conventions (exactly as part-wh404.ts)
- palette const `const c52 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }` — ONLY these 14 hexes in any SVG
- font const `const f52 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh5BSvg/wh5BTxt/wh5BLine/wh5BBox/wh5BRect/wh5BDot/wh5BArrow` (same signatures as the wh4D ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO hyphen-minus immediately before a digit inside SVG <text> (use 'from 1700 to 1900' or the en dash); true-to-scale where scale is claimed
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX commands double-backslashed in TS; no raw `$` outside math spans
- STAGED SAVES: part-wh502.ts written in 3 stages (helpers + figures / body / quiz + exercises + export), each a valid TS file on disk (Write then Edit/append)

## Raster slot (SKIP — all-SVG this run; the orchestrator's image path is unverified in this sandbox and a dangling src would break the e2e imgs-broken gate)

## Body outline (5 sections, each >= 3 substantive paragraphs of 3-5 sentences; >= 6,000 words total via countLessonWords)
1. 'A name for the biggest biological event' — Crosby coins 'the Columbian exchange' in his 1972 book (1972 − 1492 = 480 years after the landfall); what the term buys: goods, germs and people as one system; the ch.4 bridge (this is the cargo the new sea lanes made cheap); F1 the Crosby timeline figure
2. 'The two cargo lists' — west→east: maize, potato, cassava, tomato, cacao, peanut, tobacco, turkey; east→west: wheat, sugarcane, rice, coffee, cattle, pigs, sheep, goats, horse, donkey, chicken; why calories traveled better than conquerors; F2 the two-way exchange diagram (both lists)
3. 'The disease catastrophe' — Old-World communicable disease drove an 80 to 95 percent Indigenous reduction from the 15th century onward; smallpox the deadliest: in 1520 it killed an estimated 40 percent of the 200,000 inside Tenochtitlan (0.40 × 200,000 = 80,000) the year before the city fell (29 years after the landfall); ~90 percent decline within 150 years of 1492 sits inside the band; F3 the smallpox panel; F4 the 90-percent-in-150-years band chart
4. 'The return leg and the dividends' — syphilis likely traveled west→east (possibly with Columbus's crew) as the exchange's dark mirror; the potato and maize dividend: scholars credit the potato with 12 to 25 percent of Afro-Eurasian population growth from 1700 to 1900 (a 200-year window) and 47 percent of its urbanization increase; maize the other staple that crossed everywhere
5. 'Why the exchange rewrote the world' — population mixes (the Americas repopulated from Africa and Europe — the bridge to 5.3's Atlantic system), cuisines rewritten (Italian tomato, Indian chili, Irish potato, Chinese sweet potato), the honest accounting: the exchange enriched the Old World and devastated the New; the bridge to the plantation and silver seats

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[0, 3, 1, 2, 0]`; correct options must contain: item1 'Crosby' (the 1972 term), item2 'smallpox' (40% of 200,000 in 1520), item3 'maize' (west→east list), item4 'potato' (12-25% of 1700-1900 growth), item5 'syphilis' (the return leg).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; e.g. 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh404 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '80,000 bar' (40% of 200,000), the '90-percent band chart', the '12-25% potato share chart'); every solution figure referenced by its solution text

## Also required blocks
- `terms` block with >= 8 items (Columbian exchange, smallpox, the demographic earthquake, potato dividend, maize, syphilis, Old World, New World)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'disease toll', 'growth share', 'term gap' plus one more
- the LAST block of the lesson must be the exercises block

## v-wh502.ts — mirror v-wh404.ts exactly
- same imports (`'../../../src/data/library/types'`), `export {}`
- ENGINE E01..E14 recomputing YOUR pins: 0.40 × 200,000 = 80,000; 80 <= 95; 90 inside the band; 1492 + 150 = 1642; 1972 − 1492 = 480; 1521 − 1492 = 29; 12 <= 25; 1900 − 1700 = 200; 47; quiz key [0,3,1,2,0]
- PINS P01..P11 auditing part-wh502.ts (P01 load/lessonWh502; P02 quiz 5×4 + keys + tokens Crosby/smallpox/maize/potato/syphilis + explains >= 60; P03 exercises L1..L6/15/solutions >= 3/answers + P08 numeric containment; P04 >= 4 body + >= 3 solution figures + the three caption names + P04e; P05 terms >= 8; P06 >= 4 formula cards incl. 'disease toll'/'growth share'/'term gap'; P07 >= 6000 words; P09 the full SVG law (>= 6 svgs, role+aria+viewBox, no $, no backslash, no -digit, ONLY the 14 palette hexes, strokes >= 1.2, fonts 11-14.5); P10 no $$ / no \qquad / derivation titles no $; P11 exercises LAST)
- bottom harness identical in shape (report + exit)

## Quality bar
Original prose only; never fabricate (every number above is verified). No emoji. Dense paragraphs; every figure referenced by its prose. Honest labels; the disease and demographic material treated with gravity and precision.

RETURN: the two file paths, the countLessonWords figure, the figure census, the quiz key, and the final harness verdict line.
