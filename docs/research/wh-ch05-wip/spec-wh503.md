# spec-wh503 — HSS RUN 8 seat 5.3 'The Atlantic System Begins' (Task ID 8-3)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch05-wip/part-wh503.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch05-wip/v-wh503.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch04-wip/v-wh404.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.4 exemplars)
- `docs/research/wh-ch04-wip/part-wh404.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch04-wip/v-wh404.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch05-wip/WH_CH05_MASTER_PLAN.md` — chapter plan + pinned numbers

## Lesson identity (EXACT)
- export name `lessonWh503`; `id: 'wh-atlantic-system-begins'`; `number: '5.3'`; `title: 'The Atlantic System Begins'`
- `prerequisites: ['wh-voyages-and-their-instruments', 'wh-columbian-exchange']`
- `sources: ['wh-web-atlantic', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the first slaving voyages; sugar the engine; the plantation complex; the triangle route; the Middle Passage; Brazil the biggest customer; the system's institutions; the demographic remaking of the Atlantic
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh404.ts)
- palette const `const c53 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }` — ONLY these 14 hexes in any SVG
- font const `const f53 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh5CSvg/wh5CTxt/wh5CLine/wh5CBox/wh5CRect/wh5CDot/wh5CArrow` (same signatures as the wh4D ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words instead); true-to-scale where scale is claimed
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- STAGED SAVES: 3 stages (helpers + figures / body / quiz + exercises + export), each a valid TS file on disk

## Raster slot (SKIP — all-SVG this run; the orchestrator's image path is unverified in this sandbox and a dangling src would break the e2e imgs-broken gate)

## Body outline (5 sections, each >= 3 substantive paragraphs of 3-5 sentences; >= 6,000 words total via countLessonWords)
1. 'Before 1492: the Atlantic's African edge' — the first Portuguese slaving voyages began in the 1440s (1441 the first recorded cargo), 51 years before Columbus; the sugar-factory model transfers from the Mediterranean (Madeira, then São Tomé); the Atlantic islands as the rehearsal stage
2. 'Sugar the engine' — why sugar paid: the calorie-to-price ratio, the mill's capital demands, the planter-credit network; the diffusion chain Madeira → São Tomé → Brazil (from the 1530s) → the Caribbean; disease + the exchange (5.2) emptied the labour pool; the plantation complex defined (land, mill, gang labour, credit, ship)
3. 'The triangle and the Middle Passage' — the route map: manufactured goods and guns to Africa, captives to the Americas, sugar and tobacco home; the arithmetic: about 12.75 million Africans embarked, up to 2 million died at sea, about 10.75 million disembarked (12.75 − 10.75 = 2.0); the crossing's horror in honest, grave prose; F1 the triangle route map; F2 the Middle Passage funnel (12.75 → 10.75 with the 2.0 loss band)
4. 'Where the system's people went' — Brazil the trade's largest single customer (close to half of those who disembarked), the Caribbean the second pole, Spanish America the smallest of the three; the demographic remaking: the Americas repopulated from Africa and Europe — the exchange's people-leg; the 1441-to-peak timeline (the volume curve climbs for three centuries); F3 the sugar diffusion chain map; F4 the 1441 timeline
5. 'Institutions and the honest ledger' — the system's machinery: the factory posts, the asiento contracts, plantation codes, the insurance and credit chains; resistance and maroon communities named honestly; the system's begins-status: this seat carries the story to the silver seat's door (5.4) — the system's profits were already flowing toward Asia's silver hunger; the bridge to 5.4

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[1, 0, 3, 1, 2]`; correct options must contain: item1 '1441' (the first slaving voyage / 1440s), item2 'sugar' (the engine crop), item3 'Middle Passage' (the 2.0 million sea deaths), item4 '12.75' (embarked millions), item5 'Brazil' (the largest single customer).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; e.g. 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh404 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '2.0 million loss bar', the 'Brazil share bar', the 'sugar chain map'); every solution figure referenced by its solution text

## Also required blocks
- `terms` block with >= 8 items (the plantation complex, the Middle Passage, the triangle, asiento, factory post, maroon, gang labour, the diffusion chain)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'middle passage loss', 'survival rate', 'trade years' plus one more
- the LAST block of the lesson must be the exercises block

## v-wh503.ts — mirror v-wh404.ts exactly
- same imports (`'../../../src/data/library/types'`), `export {}`
- ENGINE E01..E14 recomputing YOUR pins: 1492 − 1441 = 51; 12.75 − 10.75 = 2.0; 10.75/12.75 ≈ 84.3%; 1530s Brazil within the 16th century; quiz key [1,0,3,1,2]; the 1440s window 1440 <= 1441 <= 1449
- PINS P01..P11 auditing part-wh503.ts (P01 load/lessonWh503; P02 quiz 5×4 + keys + tokens 1441/sugar/Middle Passage/12.75/Brazil + explains >= 60; P03 exercises L1..L6/15/solutions >= 3/answers + P08 numeric containment; P04 >= 4 body + >= 3 solution figures + the three caption names + P04e; P05 terms >= 8; P06 >= 4 formula cards incl. 'middle passage loss'/'survival rate'/'trade years'; P07 >= 6000 words; P09 the full SVG law (>= 6 svgs, role+aria+viewBox, no $, no backslash, no -digit, ONLY the 14 palette hexes, strokes >= 1.2, fonts 11-14.5); P10 no $$ / no \qquad / derivation titles no $; P11 exercises LAST)
- bottom harness identical in shape (report + exit)

## Quality bar
Original prose only; never fabricate. No emoji. Dense paragraphs; every figure referenced by its prose. The slave-trade content treated with gravity and precision — numbers exact, language plain, no sensationalism.

RETURN: the two file paths, the countLessonWords figure, the figure census, the quiz key, and the final harness verdict line.
