# spec-wh701 — HSS RUN 12 seat 7.1 'Why Britain First: the Engines' (Task ID 12-1)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch07-wip/part-wh701.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch07-wip/v-wh701.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch06-wip/v-wh602.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.6 exemplars)
- `docs/research/wh-ch06-wip/part-wh602.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch06-wip/v-wh602.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch07-wip/WH_CH07_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 127-pins GREEN in scripts/pin_check_wh7.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh701`; `id: 'wh-why-britain-first'`; `number: '7.1'`; `title: 'Why Britain First: the Engines'`
- `prerequisites: ['wh-abolition-wave-and-the-echoes']`
- `sources: ['wh-web-engines', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the ten-year hand-off from Waterloo; coal islands and colonies; the patent culture; Newcomen to Watt's Patent 913; the textile machine census; coke to puddling iron; the railway census; the shrinking telegraph world
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh602.ts EXCEPT the palette is the DLD slate)
- palette const `const c71 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }` — the 2284c81f DLD slate law: ONLY these hex values (11 unique) in any SVG; NO warm palette anywhere
- font const `const f71 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh7ASvg/wh7ATxt/wh7ALine/wh7ABox/wh7ARect/wh7ADot/wh7APoly/wh7AArrow/wh7ABadge` (same signatures as the wh6B ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO caret `^`, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh602.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN
- ALL-SVG this run: no image blocks, no raster slot

## Body outline (6 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,500 words total via countLessonWords; target 7,000-7,800)
0. openingBlocks — 4 paragraphs (the frame: Waterloo 1815 to Locomotion No 1's maiden run 1825 = 10 years — the revolutions hand the baton to the engines; Smith 1776 to the Great Exhibition 1851 = 75 years; the chapter's question 'why Britain first' and the honest five-part answer; the exam stakes AP Unit 5 topics 5.3-5.5 + NCERT class XI Theme 9 + NCERT class X ch.4 + UPSC GS-I; how to read the figures) + F1 the hand-off span
1. 'The five engines' — coal islands (the coal fields under the iron, the ports close by); colonies (cotton, captive markets, the ch.6 abolition echo handled honestly); capital (Bank of England 1694 → 1769 = 75 years of accumulated finance); the patent culture (the Statute of Monopolies 1624 → Patent No. 913 of 9 January 1769 = 145 years of law; the 1801 census ≈ 9 million England+Wales + 1.6 million Scotland as the demand side); the agricultural precondition (enclosure, the Norfolk rotation); F2 the five-engines panel
2. 'The steam line' — Newcomen 1712; Watt's separate condenser Patent 913 of 9 Jan 1769 (fuel cut about three-quarters: one quarter of the coal does the same work); Boulton & Watt 1775 (1775 − 1769 = 6); the rotative patent 1781 (1781 − 1769 = 12); Watt dies 1819 (1819 − 1769 = 50); F3 the fuel panel (4 units Newcomen vs 1 unit Watt)
3. 'The textile and iron lines' — jenny ~1764; the water frame invented 1765, patented 1769, Cromford mill 1771 (1771 − 1764 = 7); the mule 1779 (1779 − 1771 = 8); the power loom 1785 (1785 − 1779 = 6; 1785 − 1764 = 21); Darby's coke smelting 1709 → Cort's puddling 1784 (1784 − 1709 = 75); the 1850 census: ~50M tons coal (→ ~225M by 1900, 225/50 = 4.5×), 2.25M tons pig iron, ~50,000 tons steel (50,000 ÷ 2,250,000 ≈ 2.2%), about half the world's pig iron; F4 the three invention tracks (textile 1764-1785, steam 1712-1781, iron 1709-1784) + F5 the 1850 census bars
4. 'The railway and telegraph lines' — Stockton-Darlington 27 Sept 1825 (Locomotion No 1); the Rainhill trials 6-14 Oct 1829 (£500 prize; Rocket the only finisher, averaging 12 mph, top 30 mph); Liverpool-Manchester opened 15 Sept 1830 (Huskisson MP the first railway death); 1830 → 1851 = 21 years to 6,336 miles open (6336/21 ≈ 302 miles/year average; the two bursts 1837-38 and 1845-47); Cooke-Wheatstone's needle telegraph patented 1837 (dominant until 1870 = 33 years); Morse's first message 24 May 1844 Washington → Baltimore ('What hath God wrought'); the durable transatlantic cable 1866 (1866 − 1837 = 29); F6 the railway timeline (1825 → 1829 → 1830 → 1851)
5. 'The honest ledger' — why the five engines mattered TOGETHER (no single engine suffices; the counterfactuals — the continent had coal, capital and science too); NCERT Theme 9's own frame ('why Britain first, the industrial changes, the coming of the railways, the case of the colonies'); Landes's register named honestly; the exam register (AP 5.3 'Industrial Revolution Begins' + 5.4 'Industrialization Spreads'); the bridge to 7.2 (the engines made a new world of work — 7.2 walks its streets)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[3, 1, 2, 0, 2]`; correct options must contain: item1 'Patent 913' (9 Jan 1769, the separate condenser), item2 'Cromford' (1771, the water frame's first mill), item3 'Darby' (1709 coke smelting at Coalbrookdale), item4 'Cort' (1784 puddling and rolling), item5 'Rainhill' (6-14 Oct 1829, Rocket).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh602 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the 'patent-interval bars' (6 and 12 years), the 'jenny-to-loom 21-year ladder', the '6,336-mile span'); every solution figure referenced by its solution text
- pin the arithmetic: 1825 − 1815 = 10, 1851 − 1776 = 75, 1775 − 1769 = 6, 1781 − 1769 = 12, 1771 − 1764 = 7, 1779 − 1771 = 8, 1785 − 1779 = 6, 1785 − 1764 = 21, 1784 − 1709 = 75, 225/50 = 4.5, 50000/2250000 ≈ 2.2%, 6336/21 ≈ 302, 1870 − 1837 = 33, 1866 − 1837 = 29

## Also required blocks
- `terms` block with >= 8 items (the separate condenser; Patent 913; the water frame; the spinning mule; the power loom; coke smelting; puddling; the Rainhill trials; the needle telegraph)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'the patent intervals', 'the fuel quarter', 'the iron census of 1850', 'the railway census' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh701.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh602 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [3,1,2,0,2], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6500 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no caret, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; PLUS a palette pin: every hex in the file is one of the 11 DLD slate values; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch07-wip/v-wh701.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
