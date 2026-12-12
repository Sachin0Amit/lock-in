# spec-wh703 — HSS RUN 12 seat 7.3 'Capitalism, Socialism and the Century's Debate' (Task ID 12-3)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch07-wip/part-wh703.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch07-wip/v-wh703.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch06-wip/v-wh602.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.6 exemplars)
- `docs/research/wh-ch06-wip/part-wh602.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch06-wip/v-wh602.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch07-wip/WH_CH07_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 127-pins GREEN in scripts/pin_check_wh7.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh703`; `id: 'wh-capitalism-socialism-debate'`; `number: '7.3'`; `title: 'Capitalism, Socialism and the Century's Debate'`
- `prerequisites: ['wh-why-britain-first', 'wh-factory-world-and-its-cities']`
- `sources: ['wh-web-debate', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the classical voice; the Corn Laws repeal; Owen's humane count; the protest ladder; the Charter's six points; the three petitions; the Manifesto and Kapital; the Reform Acts' slow wins
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh602.ts EXCEPT the palette is the DLD slate)
- palette const `const c73 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }` — the 2284c81f DLD slate law: ONLY these hex values (11 unique) in any SVG; NO warm palette anywhere
- font const `const f73 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh7CSvg/wh7CTxt/wh7CLine/wh7CBox/wh7CRect/wh7CDot/wh7CPoly/wh7CArrow/wh7CBadge` (same signatures as the wh6B ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO caret `^`, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh602.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN
- ALL-SVG this run: no image blocks, no raster slot

## Body outline (6 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,500 words total via countLessonWords; target 7,000-7,800)
0. openingBlocks — 4 paragraphs (the frame: 7.1 built the engines, 7.2 walked the streets — this seat is the ARGUMENT about what both made; Smith 1776 as the century's founding text and the Manifesto of Feb 1848 as its rebuke: 1848 − 1776 = 72 years between the two books; the UPSC GS-I line 'political philosophies like Communism, Capitalism, Socialism — their forms and effect on society' as the exam register; how to read the figures) + F1 the classical timeline
1. 'The classical voice' — Smith 1776 (the division of labour, the invisible hand, free trade); Malthus 1798 (1798 − 1776 = 22; population vs subsistence — the century's gloomiest arithmetic); Ricardo 1817 (1817 − 1776 = 41; comparative advantage, rent); the kit in power: the Anti-Corn Law League formed in Manchester 1839 → repeal June 1846 (1846 − 1839 = 7) — free trade wins; the honest clause: the same classical kit read wages as a floor, and the factory world of 7.2 read that floor harshly
2. 'The humane count' — Owen: the eight-hour-day campaign from 1810 (1816 − 1810 = 6 to the Institute); the hours cut 11 → 10.5; no children under 10 in the mills; the Institute for the Formation of Character opened 1 January 1816; schooling urged to 12; New Lanark as the PROOF THAT IT PAID (the honest note: the profits stayed because discipline and order improved output — Owen's own case); the utopian satellite failures (the American colonies) kept honest and brief; F2 Owen's ledger
3. 'The protest ladder' — the Luddites 1811-13 (the Frame Breaking Act 1812 made frame-breaking capital); Peterloo 16 Aug 1819: about 60,000 gathered at St Peter's Fields, the cavalry charged, estimates 11-18 dead and 400-700 injured — 'Peterloo' coined in contempt of Waterloo; the Combination Acts 1799/1800 → repeal 1824 (1824 − 1800 = 24 years of illegality); Tolpuddle 1834: six men transported, the pardon campaign of 1836 (1836 − 1834 = 2); F3 the protest ladder (1811 → 1819 → 1824 → 1834 → 1838)
4. 'The Charter and the petitions' — the People's Charter 1838: six points (manhood suffrage, the secret ballot, no property qualification for MPs, payment of MPs, equal constituencies, annual parliaments); the three petitions: June 1839 over 1.25 million signatures rejected, 1842 3.3 million (about a third of Britain's adults — the largest of the century), 1848 the claimed 5 million discredited when counted; the honest clause: Chartism FAILED as law in its decade; the longer echo: the six points largely became law over the next decades (the ballot 1872, payment of MPs 1911 — named qualitatively as the 'slow wins' thread picked up in section 6); F4 the petition bars (1.25M / 3.3M / the claimed 5M with the honest clause)
5. 'The socialist answer' — the Manifesto: written late 1847 as the Communist League's programme (its Second Congress, London), first published February 1848 in London — 1848 − 1776 = 72 after Smith, 1848 − 1838 = 10 after the Charter; the historical-materialism frame and the class map (bourgeoisie/proletariat) taught as the century's answer; Das Kapital vol. 1 1867 (1867 − 1848 = 19); Marx dies London 1883 (1883 − 1867 = 16); the First International 1864 (1864 − 1848 = 16); the honest note: 1848's revolutions FAILED across Europe, and the Manifesto's prophecy outran its decade; F5 the Manifesto-to-Kapital span
6. 'The debate's slow wins and the honest close' — the Reform Acts 1832 / 1867 / 1884 (1832 abolishing Old Sarum and the rotten boroughs, the industrial towns entering Parliament; 1867 − 1832 = 35, 1884 − 1867 = 17); the ballot and payment arrive; the exam register (GS-I's forms-and-effects line; AP 5.7 'Economic Developments' + 5.8 'Reactions to the Industrial Economy'); the bridge to 7.4 (while the debate ran, the engines went multinational and military — 7.4 follows the spread and the arms)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[1, 3, 0, 2, 1]`; correct options must contain: item1 'Owen' (New Lanark, the Institute of 1 January 1816), item2 'Manifesto' (first published February 1848 London), item3 '3.3' (million signatures, the 1842 petition — the largest), item4 'Peterloo' (16 August 1819, St Peter's Fields), item5 '1846' (June, the Corn Laws repealed).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh602 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '22-and-41 book bars' (Malthus and Ricardo after Smith), the '3.3 million petition bar', the '1848-to-1867 span bar'); every solution figure referenced by its solution text
- pin the arithmetic: 1848 − 1776 = 72, 1798 − 1776 = 22, 1817 − 1776 = 41, 1846 − 1839 = 7, 1816 − 1810 = 6, 1824 − 1800 = 24, 1836 − 1834 = 2, 1848 − 1838 = 10, 1867 − 1848 = 19, 1864 − 1848 = 16, 1883 − 1867 = 16, 1867 − 1832 = 35, 1884 − 1867 = 17

## Also required blocks
- `terms` block with >= 8 items (the invisible hand; comparative advantage; the Anti-Corn Law League; the Institute for the Formation of Character; Peterloo; the Combination Acts; the People's Charter; the Communist Manifesto; the First International)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'the book intervals', 'the petition ladder', 'the Manifesto-to-Kapital span', 'the Reform Acts stair' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh703.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh602 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [1,3,0,2,1], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6500 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no caret, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; PLUS a palette pin: every hex in the file is one of the 11 DLD slate values; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch07-wip/v-wh703.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
