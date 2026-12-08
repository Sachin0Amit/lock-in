# MACROECONOMICS CH.1 — MASTER PLAN + COMMON SPEC (EXAM-GAP LANE RUN 5)

Book: `src/data/library/books/economics-commerce/macroeconomics/book.ts`
Chapter 1 `national-income-accounting` — 'National Income Accounting' — FOUR planned lessons, no folds.
Pin engine: `docs/research/macroeconomics-ch01-wip/pin_check_macro1.py` — **88/88 ALL GREEN** (run before any prose; it caught two quiz-key collisions with the shipped cell-biology keys and forced the re-key).
Reference ground (logged SOURCE_LOG run-5 block): NCERT Introductory Macroeconomics ch.2 (leec102, ncert.nic.in) · MoSPI PE press note 30 May 2025 · MoSPI New Series press note 27 Feb 2026 · ies.gov.in arthapedia GVA concept · UGC NET Economics unit-2 register.

## SEAT MAP

| seat | lesson id | title | quiz key | target words |
|---|---|---|---|---|
| A | `macro-nia-three-lenses` | The Three Lenses | [3,0,1,4,2] | ~6,600 |
| B | `macro-nia-deflator-arithmetic` | The Deflator Arithmetic | [1,2,4,0,3] | ~6,300 |
| C | `macro-nia-gdp-honest-limits` | GDP's Honest Limits | [2,1,4,3,0] | ~6,100 |
| D | `macro-nia-indian-register` | The Indian Register | [0,3,1,2,4] | ~6,900 |

## THE PART CONTRACT (binding, verbatim)

1. File: `docs/research/macroeconomics-ch01-wip/part-macro1<SEAT>.ts` (A/B/C/D). Self-contained: NO imports except
   `import type { Lesson } from '../../../src/data/library/types'`.
2. Namespace discipline: your own palette const `c1A`/`c1B`/`c1C`/`c1D` (exact vivid-palette hexes below), font const
   `f1A`/`f1B`/`f1C`/`f1D` = `"'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, rounder `r1A`… = `(v:number)=>Math.round(v*10)/10`,
   helpers `macro1ATxt`/`macro1ALine`/`macro1ADot`/`macro1ARing`/`macro1ARrect`/`macro1AArrow`/`macro1ABar`… all prefixed
   `macro1A`… `macro1D`. NEVER reference another seat's helpers (c31/c1B/mech3/part-stat patterns fail the engine).
   Text helper pattern (white halo for readability — copy the stat101 shape):
   `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x=".." y=".." font-family="${f1X}" font-size=".." fill=".." text-anchor=".." font-weight="..">${s}</text>`
3. Export: `export const lessonMacro1A: Lesson = { ... }` (lessonMacro1B/1C/1D).
4. Lesson shape (exact fields): `id`, `number` ('1.1'…'1.4'), `title`, `concepts` (5–8 phrases), `objectives` (5),
   `prerequisites` (from the pin engine's PREREQ map), `sources` (source keys: 'ncert-12-macro-leec102',
   'mospi-pe-fy2024-25', 'mospi-new-series-2022-23', 'ies-arthapedia-gva', 'ugc-net-econ-syllabus' — the ones YOUR lesson
   actually leans on), `blocks` (the lesson body), and — LAST — `exercises` (15 questions, levels L1..L6 = 2/3/3/3/2/2,
   every `solution` a **steps array**, every question with an `answer` field).
5. THE Z CENSUS: >= 6000 words counted prose. Write DEEP: every section developed in full paragraphs (3-5 sentences),
   definitions formal ("X is said to be … if …"), symbolic restatements, example runs with `list marker:'roman'`,
   derivation blocks for every non-trivial formula, worked Illustrations with Cengage-style steps.
6. Quiz: ONE `kind:'quiz'` block, 5 items, 5 options each, `answer` = the seat's pinned key index, `explain` on every
   item says why each wrong option fails. The key is PINNED — the option order must be authored around it.
7. Figures: >= 4 body SVG figures + >= 3 solution figures (inside exercise solutions). Every figure: vivid palette
   hexes ONLY, `viewBox` self-contained, text = PLAIN string (no `$`, no TeX), minus sign U+2212 '−' in SVG text,
   NO caret '^' (superscripts as Unicode ⁻¹ ² ³ ⁿ etc.), labels match the prose wording, every figure referenced by
   surrounding prose. NO raster images this chapter (all four lessons are diagram-shaped; SVG is the instrument).
8. KaTeX escape law: in TS strings every TeX command is DOUBLE-backslashed (`\\times`, `\\ldots`, `\\tag{1}`); no lone
   `\t`-style accidents; `$inline math$` for short clauses; result/derivation `title`s and step `label`s render PLAIN.
9. Vivid palette (hard-coded hexes ONLY; NEVER blue/indigo; NEVER the retired set
   `#3f6212 #365314 #6b7a52 #b45309 #9a6b2f #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #7c5a2e`):
   ink `#166534`, mid `#65a30d`, teal `#0d9488`, tealInk `#0f766e`, amber `#d97706`, orange `#ea580c`, red `#dc2626`,
   green `#16a34a`, panel `#fef3c7`, panel2 `#ffedd5`, sep `#fcd34d`, faint `#5eead4`, white `#ffffff`, paper `#fffdf5`.
10. Callout tones: `insight|warn|definition|theorem|historical|exam` only. Exam corners label items "exam-style" unless
    quoting the official syllabus line (UGC NET unit-2 / NCERT section names are quotable).
11. Save EARLY, save OFTEN (the seat may be killed mid-run; staged remains are relaunched from). Run your OWN engine
    checks at the end (see the harness section of your spec).

## THE PINNED NUMBERS (verbatim from pin_check_macro1.py — 88/88 GREEN)

Seat A (1.1): three-firm chain farm 500 → mill (in 500, out 1,100) → bakery (in 1,100, out 1,800); VA 500/600/700;
sum VA 1,800 = final value; output-sum trap 3,400; overcount 1,600 = intermediates. Expenditure instance
C 6,200 + I 1,750 + G 1,480 + X 940 − M 1,170 = Y 9,200; NX −230. Income instance 900+240+180+480 = 1,800.
OFFICIAL (real, FY25 PE, ₹ crore): PFCE 1,06,19,579 + GFCE 17,07,730 + GFCF 63,33,084 + CIS 3,19,228 +
Valuables 2,70,758 + Exports 40,68,098 − Imports 42,29,390 + Discrepancies −2,92,131 = GDP 1,87,96,955 (1-crore rounding);
shares 56.5/9.1/33.7/1.7/1.4/21.6/22.5/−1.6; NX share −0.9%; real GDP 187.97 lakh crore (+6.5%), FY24 FRE 176.51;
GNI 185.23 lakh crore; NNI 161.51 lakh crore; per-capita GDP ₹1,33,501; per-capita NNI ₹1,14,710; population 1,408 million.
Official identity lines: GDP = PFCE + GFCE + GFCF + CIS + Valuables + Exports − Imports; GDP = GVA at basic prices + net taxes on products.

Seat B (1.2): deflator = nominal/real × 100. Tea census: 10 kg @₹200 → 2,000; 12 kg @₹260 → 3,120; real 2,400;
deflator 130 exactly; real +20%, nominal +56%. OFFICIAL: nominal 330.68 / real 187.97 → deflator 175.92 (base 2011-12);
decomposition 1.098/1.065 − 1 = 3.10%; new-series SAE FY26: nominal 345.47 / real 322.58 → 107.10 (base 2022-23);
contrast 175.92 vs 107.10 — levels are base-relative, growth rates travel; new series nominal FY25 318.07 → FY26 345.47 = +8.6%;
real FY26 +7.6%; nominal growth FY24 11.0%, FY25 9.7%. Two-goods census: Laspeyres 2,200/2,000 = 110.0;
Paasche 2,480/2,300 = 107.826 (quote 107.83); Paasche < Laspeyres here. Fisher: 1.08/1.05 − 1 = 2.86% exact vs 3% approx.

Seat C (1.3): island census 3,000 + 1,200 home = 4,200 (+40%); the meal that moves home −150; twin means 10,000 with
medians 4,000 vs 8,000 (median/mean 0.4 vs 0.8); externality ledger 3,000 − 300 = 2,700; composition census 2,000 tanks
vs 2,000 schools — same GDP. NCERT GDP-and-welfare register: non-monetary exchanges, externalities, distribution.

Seat D (1.4): CSO 1951; National Income Committee (Mahalanobis); NSO 2019 (CSO+NSSO, MoSPI); base ladder 1948-49/1960-61/
1970-71/1980-81/1993-94/1999-2000/2004-05/2011-12/2022-23 = 9 bases; 2015 revision (30 Jan 2015: base 2011-12, GVA at
basic prices, SNA 2008; real GVA growth 2013-14 6.6% new vs 4.9% old); arthapedia identities (GVA_FC + production taxes −
production subsidies = GVA_BP; GDP_MP = GVA_BP + product taxes − product subsidies) with the official tax/subsidy examples;
FY25 stack: nominal GVA 300.22 + net product taxes 30.46 = GDP 330.68; real GVA 171.87 (+6.4%); sectors primary 4.4 /
construction 9.4 / public-admin 8.9 / financial 7.2; PFCE 7.2 (prev 5.6), GFCF 7.1; new series 27 Feb 2026, base 2022-23
("a recent normal year after COVID, robust data availability"), PE FY26 29 May 2026; SAE FY26 real 322.58 (+7.6%),
nominal 345.47 (+8.6% vs 318.07).

## QUIZ KEYS (pinned; pairwise distinct; disjoint from all 14 shipped exam-gap keys — the engine caught cell 1.1/1.2 collisions in the first draft)

A [3,0,1,4,2] · B [1,2,4,0,3] · C [2,1,4,3,0] · D [0,3,1,2,4]
