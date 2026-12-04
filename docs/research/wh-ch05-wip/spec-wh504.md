# spec-wh504 — HSS RUN 8 seat 5.4 'The First Global Silver Economy' (Task ID 8-4)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch05-wip/part-wh504.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch05-wip/v-wh504.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch04-wip/v-wh404.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.4 exemplars)
- `docs/research/wh-ch04-wip/part-wh404.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch04-wip/v-wh404.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch05-wip/WH_CH05_MASTER_PLAN.md` — chapter plan + pinned numbers

## Lesson identity (EXACT)
- export name `lessonWh504`; `id: 'wh-first-global-silver-economy'`; `number: '5.4'`; `title: 'The First Global Silver Economy'`
- `prerequisites: ['wh-columbian-exchange', 'wh-atlantic-system-begins']`
- `sources: ['wh-web-silver', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): Potosí and Cerro Rico; the patio process; the census mountain; Zacatecas and Mexico's mines; the Manila galleon; Acapulco and the 129-day run; China's silver hunger; the first global trade loop
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh404.ts)
- palette const `const c54 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }` — ONLY these 14 hexes in any SVG
- font const `const f54 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh5DSvg/wh5DTxt/wh5DLine/wh5DBox/wh5DRect/wh5DDot/wh5DArrow` (same signatures as the wh4D ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- STAGED SAVES: 3 stages (helpers + figures / body / quiz + exercises + export), each a valid TS file on disk

## Raster slot (SKIP — all-SVG this run; the orchestrator's image path is unverified in this sandbox and a dangling src would break the e2e imgs-broken gate)

## Body outline (5 sections, each >= 3 substantive paragraphs of 3-5 sentences; >= 6,000 words total via countLessonWords)
1. 'The mountain of silver' — Potosí founded 1 April 1545 (53 years after the landfall) after Diego Huallpa's discovery; Cerro Rico the world's largest silver deposit; the rich surface ores and their 1565 exhaustion; the patio process (invented 1554, mercury amalgamation from Huancavelica) unlocking the low-grade ore from the 1570s; F1 the census mountain figure
2. 'A city above every city but one' — the 1603 census: at least 131,000 residents (6,000 Europeans + 5,000 Africans + 120,000 native Andeans = 131,000), second largest city in the world after London (1603 − 1545 = 58 years from camp to cosmopolis); Cerro Rico produced an estimated 60 percent of ALL silver mined globally in the second half of the 16th century; the mita labour drafts (ch.3's Andes link) and the refinery economy; F2 the 131,000 stacked bar
3. 'Mexico joins the ledger' — Zacatecas (1546) and the Mexican mines; the mining economy's inputs (mercury, mule trains, maize and chile feeding the camps — the exchange's crops at work); two viceroyalties, one metal
4. 'The Manila galleon' — Andrés de Urdaneta's 1565 return route opens the Pacific line (1565 − 1545 = 20 years after Potosí); Manila → Acapulco about 129 days eastward against the westerlies, the return 2 to 3 months (60 to 90 days); ships of 1,700 to 2,000 tons; 108 galleons served the line, 26 captured or sunk (108 − 26 = 82), 20 wrecked in Philippine waters across a 1576 to 1798 window (222 years); the run lasted 250 years (1815 − 1565), ending with Mexico's independence war; F3 the 250-year galleon bar with the 129-day crossing marked
5. 'China's hunger and the first global loop' — Ming China ran its money on silver; the single-whip tax reforms of the 1570s ordered taxes settled in it; Asian silver prices ran higher than American, so the metal flowed east: American silver via Europe AND via Manila (silk and porcelain riding home); historians' quip that the world's silver ended up in China; the shock that Spanish-American silver swings helped break the Ming (contributing to its end); the loop diagram: Potosí → Seville/Acapulco → Manila → China, with Europe, Africa, the Americas and Asia all priced in one metal — the first global economy; the chapter's honest close (the connections chapter's payoff) and the bridge to ch.6's revolutions; F4 the Potosí-and-Manila loop map (the silver-flow diagram)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[3, 2, 1, 0, 3]`; correct options must contain: item1 'Cerro' (Cerro Rico / the mountain), item2 'patio' (the mercury amalgamation process), item3 'Manila' (the galleon line), item4 'Acapulco' (the 129-day eastern terminus), item5 'silver' (the Ming silver standard).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; e.g. 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh404 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '131,000 census bar', the '108-minus-26 galleon ledger', the '1565-to-1815 span chart'); every solution figure referenced by its solution text

## Also required blocks
- `terms` block with >= 8 items (Cerro Rico, patio process, amalgamation, the mita, the Manila galleon, the single-whip reform, bullionism, the trade loop)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'galleon span', 'census sum', 'crossing clock' plus one more
- the LAST block of the lesson must be the exercises block

## v-wh504.ts — mirror v-wh404.ts exactly
- same imports (`'../../../src/data/library/types'`), `export {}`
- ENGINE E01..E14 recomputing YOUR pins: 6000 + 5000 + 120000 = 131000; 1545 − 1492 = 53; 1554 − 1545 = 9; 1603 − 1545 = 58; 1815 − 1565 = 250; 1565 − 1545 = 20; 108 − 26 = 82; 1798 − 1576 = 222; 129; 60 <= 90; 1700 <= 2000; quiz key [3,2,1,0,3]
- PINS P01..P11 auditing part-wh504.ts (P01 load/lessonWh504; P02 quiz 5×4 + keys + tokens Cerro/patio/Manila/Acapulco/silver + explains >= 60; P03 exercises L1..L6/15/solutions >= 3/answers + P08 numeric containment; P04 >= 4 body + >= 3 solution figures + the three caption names + P04e; P05 terms >= 8; P06 >= 4 formula cards incl. 'galleon span'/'census sum'/'crossing clock'; P07 >= 6000 words; P09 the full SVG law (>= 6 svgs, role+aria+viewBox, no $, no backslash, no -digit, ONLY the 14 palette hexes, strokes >= 1.2, fonts 11-14.5); P10 no $$ / no \qquad / derivation titles no $; P11 exercises LAST)
- bottom harness identical in shape (report + exit)

## Quality bar
Original prose only; never fabricate (every number above is verified). No emoji. Dense paragraphs; every figure referenced by its prose. Honest labels.

RETURN: the two file paths, the countLessonWords figure, the figure census, the quiz key, and the final harness verdict line.
