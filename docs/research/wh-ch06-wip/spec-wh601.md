# spec-wh601 — HSS RUN 10 seat 6.1 'The Enlightenment and Its Ideas' (Task ID 10-1)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch06-wip/part-wh601.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch06-wip/v-wh601.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch05-wip/v-wh501.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.5 exemplars)
- `docs/research/wh-ch05-wip/part-wh501.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch05-wip/v-wh501.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch06-wip/WH_CH06_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 118-pins GREEN in scripts/pin_check_wh6.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh601`; `id: 'wh-enlightenment-and-its-ideas'`; `number: '6.1'`; `title: 'The Enlightenment and Its Ideas'`
- `prerequisites: ['wh-first-global-silver-economy']`
- `sources: ['wh-web-enlightenment', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the republic of letters; Locke's natural rights; the separation of powers; Rousseau's general will; the Encyclopédie; Beccaria's reforms; the gaps and the exclusions; the fuse into the revolutions
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh501.ts)
- palette const `const c61 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }` — ONLY these 14 hexes in any SVG
- font const `const f61 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh6ASvg/wh6ATxt/wh6ALine/wh6ABox/wh6ARect/wh6ADot/wh6APoly/wh6AArrow` (same signatures as the wh5A ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh501.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN

## Raster slot (SKIP — all-SVG this run)

## Body outline (5 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,500 words total via countLessonWords; target 7,000-7,800)
0. openingBlocks — 4 paragraphs (the ch.5 hand-off cashed in: 1492 → 1789 = 297 years; the lesson's lane map; the exam stakes AP Unit 5 topic 5.1 + NCERT + UPSC GS-I; how to read the figures) + F1 the hand-off span figure
1. 'The century of ideas' — the Enlightenment as the Atlantic world's fourth network (the ch.5 trade loops also carried print and profit); what the republic of letters was (print, salons, coffeehouses, correspondence); the eighteenth-century reading public; F2 the century-of-ideas timeline (1689 Locke → 1748 Montesquieu → 1751 the Encyclopédie begins → 1762 Rousseau → 1764 Beccaria → 1776 Smith → 1784 Kant → 1792 Wollstonecraft)
2. 'The kit of ideas' — Locke's Two Treatises (1689: natural rights to life, liberty, property; government by consent, the right to replace it); Montesquieu's Spirit of the Laws (1748: the separation of powers); Voltaire (toleration); Rousseau's Social Contract (1762: the general will, sovereignty living in the people); Beccaria's Crimes and Punishments (1764: against torture and the death penalty); Smith's Wealth of Nations (1776: the market's self-organising order — the Declaration's year); F3 the idea-to-document map (each idea → the later document that carries it)
3. 'The Encyclopédie and the machine of print' — Diderot and d'Alembert's project (17 text volumes 1751-1765, 11 plates by 1772 — 17 + 11 = 28 total; ~25,000 sets sold by 1789; the bans that failed; subscription economics); salons and coffeehouses as the relay stations; the print culture that let one argument reach three continents; F4 the Encyclopédie ledger figure
4. 'The gaps the Enlightenment ran' — Kant 1784 ('What is Enlightenment?' — Sapere aude); Wollstonecraft 1792 (A Vindication of the Rights of Woman — 1792 − 1784 = 8 years after Kant); Diderot's own anti-colonial register (the Histoire des Deux Indes); the honest exclusions (enslaved people, women, the colonised — who the 'men born free' of 1789 did not yet include); the first abolitionist uses of the same kit (Quakers from 1758); F5 the exclusions panel
5. 'The fuse' — the ideas as ammunition: rights → the Declaration of Independence (1776, 87 years after Locke) and the Rights of Man (26 Aug 1789, 17 articles); separation → Philadelphia 1787; sovereignty → Poland's 3 May 1791 constitution and Haiti's 1801/1805 constitutions; toleration → the First Amendment (15 Dec 1791, 10 of 12 amendments ratified); the fuse law: ideas × taxes × crisis = revolution (a diagram, not a slogan — the tax rows of the American arc and the deficit rows of the French arc both arrive in 6.2); the honest bridge to 6.2; F6 the fuse diagram

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[1, 2, 0, 3, 2]`; correct options must contain: item1 'Locke' (natural rights, 1689), item2 'Montesquieu' (the separation of powers, 1748), item3 'Rousseau' (the general will, 1762), item4 'Encyclopédie' (the 28-volume project), item5 'Sapere aude' (Kant 1784).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh501 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '28-volume stack bar', the 'gaps-between ladder', the '25,000-sets bar'); every solution figure referenced by its solution text
- pin the arithmetic: 1748 − 1689 = 59, 1762 − 1748 = 14, 1764 − 1762 = 2, 1776 − 1764 = 12, 1784 − 1776 = 8, 1792 − 1784 = 8, 1776 − 1689 = 87, 17 + 11 = 28, 1772 − 1751 = 21, 1789 − 1751 = 38, 1789 − 1492 = 297

## Also required blocks
- `terms` block with >= 8 items (the republic of letters; natural rights; the separation of powers; the general will; Sapere aude; the Encyclopédie; salon; toleration)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'Locke to the Declaration', 'the Encyclopédie ledger', 'the gaps-between ladder', 'the hand-off span' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh601.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh501 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [1,2,0,3,2], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6500 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch06-wip/v-wh601.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
