# DISCRETE MATHEMATICS — CHAPTER 1 MASTER PLAN (DM RUN 1, maths lane — the owner's 2026-12-13 whole-book directive; REBUILT VERBATIM after the sandbox-recycle loss)

The Discrete Viewpoint (slug `the-discrete-viewpoint`), the FIRST chapter of the
discrete-mathematics book. Six planned lessons (the last carries the chapter
synthesis). Whole-chapter swarm, one authoring agent per lesson, launched at most
TWO at a time. The OWNER DIRECTIVE of 2026-12-13: author the mathematics books one
by one, same method and precision as the shipped books, push each completed book to
GitHub, keep going — starting with discrete mathematics completely.

## Lesson map (ids, numbers, titles, keys)

| # | id | number | title | key | tuple |
|---|----|--------|-------|-----|-------|
| 1.1 | dm-continuous-versus-discrete | 1.1 | Continuous versus Discrete | 03413 | [0,3,4,1,3] |
| 1.2 | dm-the-logic-toolkit-assembled | 1.2 | The Logic Toolkit, Assembled | 20412 | [2,0,4,1,2] |
| 1.3 | dm-sets-functions-and-sequences-at-work | 1.3 | Sets, Functions and Sequences at Work | 24021 | [2,4,0,2,1] |
| 1.4 | dm-implication-contrapositive-and-contradiction | 1.4 | Implication, Contrapositive and Contradiction | 13243 | [1,3,2,4,3] |
| 1.5 | dm-surjections-injections-inverses-and-composition | 1.5 | Surjections, Injections, Inverses and Composition | 40314 | [4,0,3,1,4] |
| 1.6 | dm-cartesian-products-and-power-sets | 1.6 | Cartesian Products and Power Sets | 43241 | [4,3,2,4,1] |

Prefix `dm-` verified unused. Quiz keys pinned by the library census
(scripts/dm1_key_census.ts): 832 written lessons / 518 distinct keys / the
distinct-digit pool EXHAUSTED — the six keys from the ONE-REPEATED-DIGIT fallback
class, all free, pairwise distinct.

## Reference ground (SOURCE_LOG rows to log at the rebuilt RUN 1 close: dm-ch01-rosen-8e-scope + dm-ch01-web-ground)

Rosen 8e TOC + scope register (the banked DRIVE_TOC_SURVEY extract — ch. 1
Foundations, ch. 2 Basic Structures) as SCOPE only, study-never-reproduce absolute;
the web register (OpenStax listings + GATE CS syllabus); the library's own siblings:
arithmetic-number-systems ch.1 (ans-architecture-of-counting-successors-order,
ans-induction-proving-for-every-number, ans-least-number-principle-recursion,
ans-division-with-rest-the-division-algorithm, ans-the-algebra-of-divisibility),
advanced-algebra ch.1/ch.5/ch.6/ch.7 (the aa- lesson ids: relations, machines,
composition, inverses; AP/GP/sigma/special series; the fundamental counting
principle; the induction domino), coordinate-geometry ch.1
(cg-axes-quadrants-and-the-address-of-a-point), foundation-mathematics ch.1
(fm-numbers-digits-place-value). The Mathematical Logic, Set Theory, Number Theory
and Combinatorics books are PLANNED — referenced by BOOK name, never by lesson id.

## The spine world (engine-pinned: scripts/pins_dm1.py — 107 checks ALL GREEN)

The powers-of-two census 2⁰..2¹⁰ (the dm101 census, dm103's geometric sum 2047 =
2¹¹−1, dm106's power-set ladder); the density witness 7/12 between 1/2 and 2/3
(dm101); the floor/ceil quartet ⌊2.7⌋=2, ⌈2.7⌉=3, ⌊−2.7⌋=−3, ⌈−2.7⌉=−2 (dm101); the
40-student census 22+18−9 = 31 / 9 neither (dm103); the 4-row truth table + the
four-way census (dm102/dm104); √2 = 1.4142136 with 1.96 < 2 < 2.25 and the even/odd
square lemmas (dm104); g∘f(3) = 16 vs f∘g(3) = 10 (dm105); the bit-string bijection
{1,3} ↔ 101 and the divisibility relation's 18 pairs on {1,2,3,4,6,12} (dm106).

## Seat plan (the laws — every seat)

≥ 8 body figures + ≥ 3 solution figures (code-computed SVG, vivid palette exact
hexes, helpers prefixed dm10N, palette const dm10Nc-style per-seat names — NEVER a
bare `dm`/`fdm` (the cross-seat collision law), badge law disc r ≥ 17 digit ≥ 10.5,
no carets in plain text — Unicode superscripts, U+2212 minus, ⊕ for XOR, viewBox
760, aria + title + desc); countLessonWords ≥ 8,000 REAL (aim 9,000–11,000); 15
exercises L1x2 L2x2 L3x3 L4x3 L5x3 L6x2 with steps-array Cengage solutions; 5-item
quiz on the pinned key; terms ≥ 8; formula cards 5–6; ≥ 2 tables; formal definitions
+ Thus-lines; exam callout (GATE-CS/university, L5, exam-style); prerequisites
pinned:
- dm101: ['fm-numbers-digits-place-value', 'ans-architecture-of-counting-successors-order']
- dm102: ['dm-continuous-versus-discrete']
- dm103: ['dm-continuous-versus-discrete', 'dm-the-logic-toolkit-assembled', 'aa-sigma-notation-and-the-classical-power-sums']
- dm104: ['dm-the-logic-toolkit-assembled', 'dm-sets-functions-and-sequences-at-work']
- dm105: ['dm-sets-functions-and-sequences-at-work', 'aa-one-one-and-onto-classifying-the-machines', 'aa-composition-machines-in-series', 'aa-inverse-functions-the-machine-undone']
- dm106: ['dm-sets-functions-and-sequences-at-work', 'dm-surjections-injections-inverses-and-composition', 'aa-the-fundamental-principle-of-counting']

Per-seat engine sections in scripts/pins_dm1.py (all 107 green — the dm101..dm106
sections carry every witness listed there verbatim).

## The whole-chapter cadence

specs spec-dm101..106.md; the swarm (pairs); harness v-dm101.ts (six seats, the
v-cg101 pattern, includes the field-walking caret law + SVG census); assemble_dm1.py
→ ch-01.ts + book.ts chapter1 swap; tsconfig.dm-ch01.json; the full gate battery
(pins re-run, harness, scoped tsc, eslint, SVG XML audit via dm1_svg_dump.ts +
ElementTree, lib:pack + lib:check — THE DEPLOY BRIDGE, routes 200 on the standalone,
VLM samples via Playwright element captures); ledgers + the push attempt. Then ch.2
per DM_CH02_MASTER_PLAN.md.
