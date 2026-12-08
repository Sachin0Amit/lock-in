# spec-wh602 — HSS RUN 10 seat 6.2 'America and France' (Task ID 10-2)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch06-wip/part-wh602.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch06-wip/v-wh602.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch05-wip/v-wh502.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.5 exemplars)
- `docs/research/wh-ch05-wip/part-wh502.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch05-wip/v-wh502.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch06-wip/WH_CH06_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 118-pins GREEN in scripts/pin_check_wh6.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh602`; `id: 'wh-america-and-france'`; `number: '6.2'`; `title: 'America and France'`
- `prerequisites: ['wh-enlightenment-and-its-ideas']`
- `sources: ['wh-web-revolutions', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the Stamp Act decade; the Declaration of 1776; the Philadelphia invention; the Bastille summer; the Rights of Man; the Terror's ledger; Napoleon the heir and gravedigger; the Waterloo endgame
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh502.ts)
- palette const `const c62 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }` — ONLY these 14 hexes in any SVG
- font const `const f62 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh6BSvg/wh6BTxt/wh6BLine/wh6BBox/wh6BRect/wh6BDot/wh6BPoly/wh6BArrow` (same signatures as the wh5B ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh502.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN

## Raster slot (SKIP — all-SVG this run)

## Body outline (6 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,500 words total via countLessonWords; target 7,000-7,800)
0. openingBlocks — 4 paragraphs (the frame: 1815 − 1765 = 50 years from the Stamp Act to Waterloo; 1789 − 1776 = 13 from the Declaration to the Bastille; the same Enlightenment kit landing in two very different institutions; the exam stakes AP Unit 5 topic 5.2 + NCERT class IX ch.1 + UPSC GS-I; how to read the figures) + F1 the twin-revolution timeline
1. 'The American arc: taxes to independence' — the Stamp Act 1765 (1776 − 1765 = 11); the Boston Tea Party 16 Dec 1773; Lexington and Concord 19 Apr 1775; Paine's Common Sense Jan 1776; the Declaration 4 Jul 1776 (56 signers; Jefferson; Locke's rights re-worded to life, liberty and the pursuit of happiness — 87 years after 1689); Saratoga 17 Oct 1777 and the French alliance 6 Feb 1778 (1778 − 1777 = 1); Yorktown 19 Oct 1781 (1781 − 1776 = 5); the Treaty of Paris 3 Sept 1783 (1783 − 1776 = 7)
2. 'The constitutional invention' — the Articles of Confederation's failure; the Convention 25 May to 17 Sept 1787 = 115 days, 55 delegates, 39 signed (39/55 ≈ 70.9%); ratification 21 June 1788 (1788 − 1787 = 1); Washington inaugurated 1789; the Bill of Rights 15 Dec 1791 — 10 of 12 proposed (1791 − 1787 = 4); the invention read as a machine (federalism, the separation Montesquieu theorised, checks and balances, the amendment rule — the idea written down so revolutions would not need to repeat); F2 the Philadelphia panel (115 days, 55 delegates, 39 signed)
3. 'The French arc: the Estates to the republic' — the deficit (the American war's loans) and the tax wall; the Estates-General 5 May 1789 (first since 1614 — 1789 − 1614 = 175 years); the National Assembly 17 June; the Tennis Court Oath 20 June (3 days later); the Bastille 14 July (7 prisoners freed); the August 4 night; the Rights of Man 26 Aug 1789 (17 articles); the women's march 5-6 Oct (83 days after the Bastille); Varennes June 1791 (1791 − 1789 = 2); the war declared 20 Apr 1792; the Tuileries 10 Aug 1792; the republic proclaimed 21/22 Sept 1792 (1792 − 1789 = 3); Louis XVI executed 21 Jan 1793 (1793 − 1789 = 4)
4. 'The Terror and the Directory' — the Terror Sept 1793 to July 1794 (5 Sept 1793 to 27-28 July 1794 = 325 days, ~10 months); the ledger: 16,594 death sentences by the tribunals, ~10,000 more dead in prison or without trial, ~300,000 arrested suspects; Thermidor 27-28 July 1794 (Robespierre falls); the Directory 1795-1799 — the revolution eating its own; F3 the Bastille-to-Terror ledger figure
5. 'Napoleon: the heir and the gravedigger' — 18 Brumaire 9-10 Nov 1799; the Code civil 21 Mar 1804; Emperor 2 Dec 1804 (1804 − 1799 = 5; emperor at 35 — 1804 − 1769 = 35; a 20-year-old at the Bastille — 1789 − 1769 = 20); Trafalgar 21 Oct 1805; Austerlitz 2 Dec 1805 — one year to the day after the coronation; the revolution exported (the Code, merit, schools — and the crowns handed to brothers); the backfires: the Continental System 1806, Spain 1808; Russia: crossed the Neman 24 June 1812 with >450,000, Moscow 14 Sept (82 days later), the retreat 19 Oct (35 days in Moscow), ~112,000 back to the frontier (~24.9%); Leipzig 16-19 Oct 1813; abdication 6 Apr 1814; the Hundred Days 20 Mar to 8 Jul 1815 = 110 days; Waterloo 18 June 1815 — nine days after Vienna's Final Act 9 June 1815; St Helena death 5 May 1821 (age 51); F4 the Russia retreat funnel; F5 the Dec-2-to-Dec-2 bar with Trafalgar marked; F6 the endgame timeline (Leipzig → abdication → the 110 Hundred Days → Vienna 9 June → Waterloo 18 June)
6. 'The honest comparison' — same kit, different institutions: a constitution written in peace (115 days in Philadelphia) versus a revolution consumed by war (the war that radicalised France into the Terror); the exam register (AP Unit 5's comparison prompts; NCERT class IX ch.1's register; UPSC GS-I's causes-and-consequences line); the bridge to 6.3 (the revolutions' unfinished claim — slavery — is 6.3's whole subject)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[3, 0, 1, 2, 3]`; correct options must contain: item1 'Declaration' (4 July 1776, 56 signers), item2 'Bastille' (14 July 1789), item3 'Terror' (16,594 sentences, 1793-94), item4 'Napoleon' (Emperor 2 Dec 1804), item5 'Waterloo' (18 June 1815, nine days after Vienna's Final Act).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh502 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '55 of 55 signed bar', the '16,594-plus-10,000 Terror ledger', the '450-to-112 retreat funnel'); every solution figure referenced by its solution text
- pin the arithmetic: 1776 − 1765 = 11, 1783 − 1776 = 7, 115 = 6 + 30 + 31 + 31 + 17, 39/55 ≈ 70.9%, 1791 − 1787 = 4, 1789 − 1614 = 175, 83 = 17 + 31 + 30 + 5, 1793 − 1789 = 4, the 325-day Terror, 16,594 + ~10,000, 1804 − 1799 = 5, 82 + 35 (Moscow days), 112000/450000 ≈ 24.9%, 110 = 11 + 30 + 31 + 30 + 8, 18 June − 9 June = 9

## Also required blocks
- `terms` block with >= 8 items (the Stamp Act; the Declaration of Independence; ratification; the Tennis Court Oath; the Rights of Man; the Terror; Thermidor; the Code civil; the Hundred Days)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'the convention clock', 'the Terror ledger', 'the retreat funnel', 'the Hundred Days' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh602.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh502 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [3,0,1,2,3], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6500 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch06-wip/v-wh602.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
