# spec-wh603 — HSS RUN 10 seat 6.3 'The Abolition Wave and the Echoes' (Task ID 10-3)

You are ONE authoring agent in the LockIn Library swarm. Your TWO deliverables (write BOTH, never anyone else's files):

1. `docs/research/wh-ch06-wip/part-wh603.ts` — the whole lesson as ONE TS part file
2. `docs/research/wh-ch06-wip/v-wh603.ts` — its seat harness, an EXACT structural mirror of `docs/research/wh-ch05-wip/v-wh503.ts`

## READ FIRST (shape is law — your files must be indistinguishable in shape from the ch.5 exemplars)
- `docs/research/wh-ch05-wip/part-wh503.ts` — part exemplar (palette, SVG helpers, figure functions, section arrays, final lesson export)
- `docs/research/wh-ch05-wip/v-wh503.ts` — harness exemplar (Chk/engine/pins, E01..E14, runPins() P01..P11, bottom harness with process.exit(1))
- `src/data/library/types.ts` — the Lesson/Block contract
- `docs/research/wh-ch06-wip/WH_CH06_MASTER_PLAN.md` — chapter plan + pinned numbers (the spine is 118-pins GREEN in scripts/pin_check_wh6.py — never contradict it)

## Lesson identity (EXACT)
- export name `lessonWh603`; `id: 'wh-abolition-wave-and-the-echoes'`; `number: '6.3'`; `title: 'The Abolition Wave and the Echoes'`
- `prerequisites: ['wh-enlightenment-and-its-ideas', 'wh-america-and-france']`
- `sources: ['wh-web-abolition', 'wh-ncert-canon', 'wh-survey-ground']`
- concepts (8): the richest colony; the Haitian Revolution; Toussaint and Dessalines; the independence indemnity; the juntas of 1810; Bolívar and Ayacucho; the abolition wave; the sovereignty census
- 6 objectives carrying the pinned numbers below

## Part-file conventions (exactly as part-wh503.ts)
- palette const `const c63 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }` — ONLY these 14 hexes in any SVG
- font const `const f63 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`
- helpers named `wh6CSvg/wh6CTxt/wh6CLine/wh6CBox/wh6CRect/wh6CDot/wh6CPoly/wh6CArrow` (same signatures as the wh5C ones)
- SVG LAWS: every root `role="img"` + `aria-label` + `viewBox="0 0 W H"`; font-size 11-14.5; stroke-width >= 1.2; no overlap at 390px/1280px; NO `$`, NO backslash, NO hyphen-minus immediately before a digit inside SVG <text> (en dash or words); true-to-scale where scale is claimed; amendment 16 — any step-number badge >= 10.5 units, dark ink on a light disc with the colour on the disc's RING; any pill/label >= 9.5 units with pill width computed from the label; NO white-on-white halo text
- CAPTION LAW: no caption begins 'Figure N.'
- KaTeX: `$...$` sparingly; TeX double-backslashed in TS; no raw `$` outside math spans
- curly apostrophes in prose (the possessive-apostrophe law — follow part-wh503.ts)
- STAGED SAVES: 3 stages (helpers + figures / body sections / quiz + exercises + export), each stage a valid TS file on disk — WRITE EARLY, OFTEN

## Raster slot (SKIP — all-SVG this run)

## Body outline (5 sections + the opening, each section >= 3 substantive paragraphs of 3-5 sentences; >= 6,500 words total via countLessonWords; target 7,000-7,800)
0. openingBlocks — 4 paragraphs (the frame: 6.2's revolutions wrote sovereignty in documents; 6.3 carries it to the people the documents excluded — the enslaved of Saint-Domingue, the colonised of Spanish America, the publics of the abolition wave; 1791 − 1789 = 2 years after the Bastille; the exam stakes AP Unit 5 topic 5.2's Haitian + Latin American registers + NCERT + UPSC GS-I; how to read the figures) + F1 the Haiti arc figure
1. 'The richest colony on earth' — Saint-Domingue's ledger: France legally holds the western third of Hispaniola from the 1697 Treaty of Ryswick (1697 → 1804 = 107 years); by the 1780s the colony supplied ~40% of the sugar and ~60% of the coffee consumed in Europe and ~40% of the Atlantic slave trade; the 1790 census: 520,000 people of whom 425,000 enslaved (~81.7%; 425,000 + 95,000 = 520,000); 800,000 enslaved Africans brought across 1697-1804 (the mortality arithmetic that made the trade a continuous engine); goods = 30% of French colonial trade; the three-caste order (whites, free people of colour, the enslaved) and its brutal inequalities; F2 the colony ledger panel figure
2. 'The only successful slave revolution' — Bois Caïman 14 Aug 1791 (the ceremony), the northern-plain uprising 22 Aug 1791 (8 days after the ceremony); Toussaint Louverture (from 1794 the leader; the 1801 constitution abolishing slavery permanently in Saint-Domingue — 1801 − 1791 = 10 years of war); Napoleon's answer: Leclerc's expedition lands Feb 1802 (tens of thousands — the largest trans-Atlantic force Europe had yet sent); Toussaint arrested June 1802, deported, dies at Fort de Joux 7 Apr 1803; the war's turn under Dessalines; Vertières 18 Nov 1803 (Rochambeau defeated); independence proclaimed 1 Jan 1804 at Gonaïves — 44 days after Vertières, 13 years after the uprising (1804 − 1791 = 13), 107 after Ryswick; the Taino name Haiti restored; Dessalines crowned 6 Oct 1804, assassinated 17 Oct 1806; the first state founded by a successful slave revolt — and the price: the 1825 indemnity (21 years after independence; 150 million francs in five payments of 30 million, delivered by French warships; the 1838 accord — 1838 − 1825 = 13 — cutting the balance; ~112 million actually paid; the loan tail running to 1947 — 1947 − 1825 = 122 years); F3 the Haiti arc 1791-1804 figure; F4 the indemnity timeline figure
3. 'Latin America: the empire that fell apart' — the trigger: Napoleon's 1808 takeover of Spain (Bayonne) leaves Spanish America governing itself; the juntas of 1810 (Caracas 19 Apr, Buenos Aires 25 May, Bogotá 20 Jul, Dolores 16 Sept, Santiago 18 Sept — five juntas); Venezuela's declaration 5 Jul 1811 (the first republic, broken by 1812); Bolívar's Jamaica letter 6 Sept 1815; Boyacá 7 Aug 1819 (New Granada freed; the Republic of Colombia proclaimed 17 Dec 1819 at Angostura — 132 days after Boyacá); Carabobo 24 June 1821 (Venezuela); Pichincha 24 May 1822 (Ecuador, under Sucre); the Guayaquil meeting 26-27 Jul 1822 (Bolívar and San Martín); Peru's declaration 28 Jul 1821; Ayacucho 9 Dec 1824 — Sucre's last great battle, the viceroy La Serna captured (1824 − 1810 = 14 years junta-to-Ayacucho); Bolivia 6 Aug 1825 (named for Bolívar); Brazil's quieter path 7 Sept 1822 (1822 − 1808 = 14); ~15 Spanish American states by 1830 (by most counts); Bolívar's death 17 Dec 1830; F5 the Latin American arc figure
4. 'The abolition wave' — the campaign: Quakers from 1758; the Somersett ruling 22 Jun 1772 (slavery has no basis in English common law); the Zong massacre of 1781 and its 1783 trial; the Society for Effecting the Abolition of the Slave Trade 22 May 1787; the Dolben Act 1788; Equiano's Narrative 1789 (the Bastille year); the French Convention's first abolition 4 Feb 1794 and Napoleon's restoration 20 May 1802 (1794 → 1802 = 8 years); the trade acts: the US ban effective 1 Jan 1808, Britain's Slave Trade Act royal assent 25 Mar 1807 (1807 − 1787 = 20 years of campaigning); the West Africa Squadron from 1808; the Slavery Abolition Act — assent 28 Aug 1833, effective 1 Aug 1834 (338 days; 1833 − 1807 = 26 from trade to slavery; 1833 − 1787 = 46 from society to slavery; £20 million compensation ≈ 40% of the government's annual budget; ~800,000 freed across the empire; the loan finally paid off in 2015 — 2015 − 1833 = 182 years); Haiti 1804 as the decade's abolition by revolt (1807 − 1804 = 3 years before the British act); F6 the abolition ladder figure
5. 'The echoes and the honest close' — the sovereignty census: by 1830 the Atlantic's map carries the USA (1776), Haiti (1804), Brazil (1822) and ~15 Spanish American states — sovereignty living in the people as a claim, whatever the practice; Poland's 3 May 1791 constitution (1791 − 1787 = 4 after Philadelphia; erased by the partitions from 1795 to 1918 — 123 years); Paine (Common Sense Jan 1776; the Rights of Man 1791-92); Wollstonecraft 1792; the Greek revolt 1821 (1821 − 1804 = 17); the Monroe Doctrine 1823 (1823 − 1804 = 19); the 1848 wave (1848 − 1789 = 59); the honest close: the gap between the idea and its practice (the vote's limits, slavery's survival in the United States and Brazil, the colonies that stayed colonised); the bridge to ch.7 (the industrial revolution grows inside these revolutions' markets — the same 50-year frame 1765-1815 that opened 6.2 closes the chapter)

## Quiz (kind 'quiz', exactly 5 items, 4 options each, explain >= 60 chars each)
Key `[0, 1, 3, 0, 1]`; correct options must contain: item1 'Bois Caïman' (the 14 Aug 1791 ceremony), item2 'Ayacucho' (9 Dec 1824, Sucre), item3 'Somersett' (22 June 1772 ruling), item4 '1833' (the Slavery Abolition Act's assent year), item5 'indemnity' (the 1825 debt, the tail to 1947).

## Exercises (kind 'exercises', exactly 15 questions spanning L1..L6, all six levels; distribution 3/3/3/2/2/2)
- solutions as arrays of >= 3 lines in the part-wh503 voice ('Sol. …', 'Now, …', 'Then, …', 'So, …', 'Hence …')
- every answer non-empty; every multi-digit number in an answer appears in its solution text
- >= 3 solution figures (captions must name: the '13-years-of-revolution bar', the '14-years junta-to-Ayacucho bar', the '46-years society-to-slavery ladder'); every solution figure referenced by its solution text
- pin the arithmetic: 1804 − 1697 = 107, 425/520 ≈ 81.7%, 425000 + 95000 = 520000, 1804 − 1791 = 13, 18 Nov 1803 → 1 Jan 1804 = 44 days, 1825 − 1804 = 21, 30 × 5 = 150, 1838 − 1825 = 13, 1947 − 1825 = 122, 1824 − 1810 = 14, 1822 − 1808 = 14, 1807 − 1787 = 20, 1833 − 1807 = 26, 1833 − 1787 = 46, 2015 − 1833 = 182, 1918 − 1795 = 123

## Also required blocks
- `terms` block with >= 8 items (Saint-Domingue; Bois Caïman; Toussaint Louverture; Vertières; the indemnity; the junta; Gran Colombia; Ayacucho; the Somersett ruling; the Slavery Abolition Act)
- >= 4 `formula` cards (latex double-backslashed) — pin the names 'the colony ledger', 'the 13-year revolution', 'the junta-to-Ayacucho span', 'the abolition ladder' plus one more
- the LAST block of the lesson must be the exercises block

## Harness (v-wh603.ts)
- Engine section E01..E14 recomputing every number above (plain TS arithmetic, the v-wh503 pattern)
- Pins section P01..P11 auditing the part file: P01 loads; P02 quiz (5 items x 4 options, key [0,1,3,0,1], tokens, explains >= 60 chars); P03 exercises (L1..L6, 15 questions, solutions >= 3 lines, >= 3 solution figures with the caption tokens, answer-containment); P04 >= 8 terms; P05 >= 4 formula cards; P06 word count >= 6500 via countLessonWords; P07 >= 6 body figure blocks; P08 SVG laws (no '$', no backslash, no '-digit' in text, every svg block has aria-label); P09 caption law (no caption starts 'Figure '); P10 prerequisites + sources exact; P11 last block is exercises; bottom harness prints verdict + process.exit(1) on any fail
- Run with: cd /home/z/my-project/lock-in && bun run docs/research/wh-ch06-wip/v-wh603.ts — must print ALL GREEN

Return: the two file paths + a content summary (word count, figure count, the quiz key).
