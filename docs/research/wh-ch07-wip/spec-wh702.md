# spec-wh702 — HSS RUN 12 seat 7.2 'The Factory World and Its Cities' (Task ID 12-2)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch07-wip/part-wh702.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch07-wip/v-wh702.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch06-wip/v-wh602.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.6 exemplars)
- `docs/research/wh-ch06-wip/part-wh602.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch06-wip/v-wh602.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch07-wip/WH_CH07_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 127-pins GREEN in scripts/pin_check_wh7.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh702`; `id: 'wh-factory-world-and-its-cities'`; `number: '7.2'`; `title: 'The Factory World and Its Cities'`
- `prerequisites: ['wh-why-britain-first']`
- `sources: ['wh-web-factories', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the factory as machine; the clock and the shift; the children's ledger; Chadwick's table; the cholera years; Snow and the pump; Manchester's doubling stair; the census and the Exhibition
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh602.ts EXCEPT the palette is the DLD slate)
- palette const `const c72 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }` — the 2284c81f DLD slate law: ONLY these hex values (11 unique) in any SVG; NO warm palette anywhere
- font const `const f72 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh7BSvg/wh7BTxt/wh7BLine/wh7BBox/wh7BRect/wh7BDot/wh7BPoly/wh7BArrow/wh7BBadge` (same signatures as the wh6B ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO caret `^`, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh602.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN
- ALL-SVG this run: no image blocks, no raster slot

## Body outline (6 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,000 words total via countLessonWords; target 6,800-7,600)
0. openingBlocks — 4 paragraphs (the frame: the engines of 7.1 made a new world of WORK; 1833 − 1771 = 62 years from Cromford to the first Factory Act with teeth; the chapter section's route — the machine, the children, the sanitary awakening, the cities, the Exhibition; the exam stakes AP 5.9 'Society and the Industrial Age' + NCERT class X ch.4's factory pages + UPSC GS-I; how to read the figures) + F1 the factory clock
1. 'The factory as machine' — Cromford 1771 as the first factory village (the water frame demands water power, the building shapes the workforce); the clock and the shift replace the season and the task; discipline, fines, the gate; why the factory WON (power, supervision, the division of labour — Smith's pin works here honestly); the honest note: handloom weavers' long twilight (no fabricated numbers — keep qualitative)
2. 'The children's ledger' — the 1833 Factory Act: under-9s barred from the textile mills; ages 9-13 max 48 h/week limited to 8 h/day (48 ÷ 8 = 6 days); ages 13-18 max 12 h/day; the first factory inspectorate (four inspectors) — law with teeth at last; 1833 − 1771 = 62; what the act did NOT touch (mines, homes, the non-textile trades); F2 the three age bands
3. 'The sanitary awakening' — Chadwick's Report July 1842: the average AGE AT DEATH table (Manchester 38 professional / 20 tradesmen / 17 labourers; Liverpool 35 / 22 / 15; Rutland 52 / 41 / 38); the gaps: 52 − 38 = 14, 38 − 17 = 21, Liverpool 35 − 15 = 20; cholera: autumn 1831 first cases → the summer 1832 epidemic → Britain 32,000 dead, London 6,536 ('King Cholera') → the second epidemic 1848-49 → the Public Health Act 1848 (1848 − 1842 = 6); Snow September 1854: more than 500 deaths around Broad Street, the handle removed 8 September, cases already falling — the honest clause; F3 the Chadwick table + F4 the cholera timeline
4. 'The new cities' — Manchester: under 75,000 (1801) → more than 300,000 (1851) → 600,000+ (1901) — 4× in 50 years, another doubling on; the mills peaked at 108 (1853); the municipal borough 1838 (1838 − 1801 = 37); the census of 30 March 1851: 17,922,768 for Great Britain, about double the 1801 count (17,922,768 ÷ 9,000,000 ≈ 2.0), the FIRST urban-majority census (over half in towns); F5 Manchester's doubling stair + F6 the census panel
5. 'The Great Exhibition' — Hyde Park, 1 May → 15 October 1851 = 167 days (30+30+31+31+30+15); 13,000 exhibits; 6,039,722 visitors (6,039,722 ÷ 17,922,768 ≈ 33.7% ≈ one third of the census population); the average day 42,831, the peak 109,915 on 7 Oct; the shilling days the most popular — 4.5 million shilling admissions ≈ 74.5% of attendance; the Crystal Palace ~92,000 m² ≈ 23 acres, 5,000 labourers about five months; the honest reading: the century's self-portrait (machines, colonies, the raj's contributions) — and the exam register (AP 5.9/6.4 + NCERT + GS-I); the bridge to 7.3 (the factory world made new rich and new poor — 7.3 is their debate)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[0, 2, 1, 0, 3]`; correct options must contain: item1 'Chadwick' (July 1842, the age-at-death table), item2 '48' (the 9-13 band's weekly maximum, 8 h/day), item3 'Snow' (September 1854, the Broad Street pump), item4 '1851' (the census of 30 March 1851, the first urban-majority count), item5 'Exhibition' (1 May to 15 Oct 1851, six million visitors).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/2/2/3/2 or any mix totalling 15 across L1..L6)
- solutions as arrays of >= 3 lines in the part-wh602 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '48 ÷ 8 = 6 days bar', the '14-and-21 gap ladder', the 'one-third bar' (6,039,722 against 17,922,768)); every solution figure referenced by its solution text
- pin the arithmetic: 48 ÷ 8 = 6, 1833 − 1771 = 62, 52 − 38 = 14, 38 − 17 = 21, 35 − 15 = 20, 1848 − 1842 = 6, 300000/75000 = 4, 1838 − 1801 = 37, 17922768/9000000 ≈ 2.0, 167 = 30+30+31+31+30+15, 6039722/17922768 ≈ 33.7%, 4500000/6039722 ≈ 74.5%

## Also required blocks
- `terms` block with >= 8 items (the shift; the 1833 Factory Act; the factory inspectorate; age at death; 'King Cholera'; the Broad Street pump; the Public Health Act; the municipal borough; the Crystal Palace)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'the act's three bands', 'the age-at-death gaps', 'the doubling stair', 'the one-third census' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh702.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh602 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [0,2,1,0,3], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6000 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no caret, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; PLUS a palette pin: every hex in the file is one of the 11 DLD slate values; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch07-wip/v-wh702.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
