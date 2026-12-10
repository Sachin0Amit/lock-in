# spec-wh704 — HSS RUN 12 seat 7.4 'The Industrial-Military Engine' (Task ID 12-4)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch07-wip/part-wh704.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch07-wip/v-wh704.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch06-wip/v-wh602.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.6 exemplars)
- `docs/research/wh-ch06-wip/part-wh602.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch06-wip/v-wh602.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch07-wip/WH_CH07_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 127-pins GREEN in scripts/pin_check_wh7.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh704`; `id: 'wh-industrial-military-engine'`; `number: '7.4'`; `title: 'The Industrial-Military Engine'`
- `prerequisites: ['wh-why-britain-first', 'wh-factory-world-and-its-cities', 'wh-capitalism-socialism-debate']`
- `sources: ['wh-web-spread', 'wh-web-arms', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the spread across the continent; the Zollverein and the Adler; the Waltham system; Japan's state mills; the Crimean rehearsal; the ironclad race; Sedan's railway armies; the conquest engine
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh602.ts EXCEPT the palette is the DLD slate)
- palette const `const c74 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }` — the 2284c81f DLD slate law: ONLY these hex values (11 unique) in any SVG; NO warm palette anywhere
- font const `const f74 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh7DSvg/wh7DTxt/wh7DLine/wh7DBox/wh7DRect/wh7DDot/wh7DPoly/wh7DArrow/wh7DBadge` (same signatures as the wh6B ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO caret `^`, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh602.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN
- ALL-SVG this run: no image blocks, no raster slot

## Body outline (6 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,000 words total via countLessonWords; target 6,800-7,600)
0. openingBlocks — 4 paragraphs (the frame: the engines did not stay English; the chapter section's route — the spread, the steel gate, the rehearsal, the American and European industrial wars, the conquest engine; AP Unit 5.4 'Industrialization Spreads' + Unit 6 'Consequences of Industrialization' as the exam register + UPSC GS-I; how to read the figures) + F1 the spread panel
1. 'The spread across the continent and the ocean' — Belgium first on the continent (keep qualitative, no invented numbers); Germany: the Zollverein customs union 1834 → the first German steam railway Nuremberg-Fürth opened 7 December 1835 (the English-built Adler, ~1,200 passengers at the opening, ~500,000 in the first year — 1835 − 1834 = 1); the USA: the Boston Manufacturing Company organized 1813 at Waltham on the Charles ($400,000 capital, the world's first integrated spinning-and-weaving factory, the Waltham-Lowell system) and Lowell's mill city after; Japan: Tomioka Silk Mill 1872 (Brunat commissioned 1870, 1872 − 1870 = 2, French machine-silk technology, the Meiji state's model factory) → Yawata's iron works opening 1901 (1901 − 1872 = 29); Russia: the Trans-Siberian begun 1891; the honest pattern: the state as entrepreneur (Germany's union, Japan's mills, Russia's railway) versus Britain's private-first path; F2 the Adler panel
2. 'The steel gate' — Bessemer's process 1856 (1856 − 1848 = 8 after the Manifesto); the 1850 census recall: of Britain's 2.25 million tons of pig iron only ~50,000 tons (~2.2%) became steel — the gate the Bessemer converter opens; the open-hearth named; steel's century: rails, ships, guns, girders (qualitative — no fabricated tonnages beyond the pinned 1850 census); F3 the steel-gate panel
3. 'The Crimean rehearsal' — 1853-56, the first high-technology conflict: railways, the telegraph, photography in the field; the ledger: 450,015 dead = 73,125 combat + 376,890 non-combat (73,125 + 376,890 = 450,015) — disease the mass killer, at points ten times the wounds; Nightingale's sanitary reform named honestly; the lesson armies learned: logistics and hygiene are industrial problems; F4 the Crimean ledger (the composition bar)
4. 'The American and European industrial wars' — the American Civil War 1861-65 as the first fully industrial war (railways, telegraph, the ironclads): the ironclad race — France's Gloire 1859, Britain's Warrior 1860 (1860 − 1859 = 1), then Monitor vs CSS Virginia at Hampton Roads 9 March 1862, the first ironclad-vs-ironclad battle, a stalemate; Gatling patented 4 November 1862 (first model six barrels); Europe's turn: Königgrätz/Sadowa 3 July 1866 (the Dreyse needle gun's breech-loading rate decides against Austria); Sedan 1-2 September 1870 — the railway-borne mobilisation, Napoleon III captured with about 104,000 trapped, the losses: 17,000 casualties + 21,000 captured + 83,000 surrendered = 121,000 against ~9,000 German (17000 + 21000 + 83000 = 121000), the empire fell two days on; 1866 → 1870 = 4; F5 the Sedan funnel
5. 'The conquest engine' — Maxim 1884: the first fully automatic machine gun ('the weapon most associated with imperial conquest' — the historians' phrase carried honestly); the industrial-military complex named: steel, railways, telegraph and the arms industries as ONE system; the honest close: the Berlin Conference 1884-85 opens the Scramble — and that scramble, with the Raj's consolidation and China's century, is ch.8 'Nationalism and Imperialism's WHOLE subject (the deferral is honest, not a tease); the exam register (AP 6.1-6.5); the bridge sentence back to 7.1 (the engines Britain built first armed the world's next fifty years); F6 the arms timeline (Bessemer 1856 → Gatling 1862 → Königgrätz 1866 → Maxim 1884 → Berlin 1884-85)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[2, 0, 3, 1, 2]`; correct options must contain: item1 'Zollverein' (1834, the customs union before the railways), item2 'Waltham' (1813, the Boston Manufacturing Company, $400,000), item3 'Crimean' (1853-56, 450,015 dead, disease the mass killer), item4 'Königgrätz' (3 July 1866, the needle gun), item5 'Maxim' (1884, the first fully automatic machine gun).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh602 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '450,015 composition bar' (73,125 combat + 376,890 disease), the '121,000 Sedan sum bar' (17,000 + 21,000 + 83,000), the 'arms-gap ladder' (1856 → 1862 = 6, 1862 → 1884 = 22)); every solution figure referenced by its solution text
- pin the arithmetic: 1835 − 1834 = 1, 1872 − 1870 = 2, 1901 − 1872 = 29, 1856 − 1848 = 8, 73125 + 376890 = 450015, 376890/73125 ≈ 5.2, 1860 − 1859 = 1, 1866 → 1870 = 4, 17000 + 21000 + 83000 = 121000, 1884 − 1862 = 22, 1866 → 1884 = 18

## Also required blocks
- `terms` block with >= 8 items (the Zollverein; the Adler; the Waltham-Lowell system; the Tomioka model; the Bessemer converter; the needle gun; the ironclad; the Maxim gun; the Berlin Conference)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'the Crimean composition', 'the Sedan sum', 'the arms intervals', 'the spread clock' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh704.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh602 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [2,0,3,1,2], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6000 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no caret, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; PLUS a palette pin: every hex in the file is one of the 11 DLD slate values; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch07-wip/v-wh704.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
