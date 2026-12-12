# SPEC — SEAT A: lesson 2.1 'Work and Heat as Path Functions'
# Thermodynamics ch.2 'The First Law for Closed Systems' — EXAM-GAP LANE RUN 16.
# You are ONE authoring seat. You see NOTHING except this spec (read it fully)
# plus the three exemplar files named below. Output = TWO files (write the
# ENGINE first, then the PART in stages; save often).

## OUTPUT FILES (exact)
1. `/home/z/my-project/docs/research/thermodynamics-ch02-wip/v-therm2A.ts` — your per-lesson
   engine (recomputes every pinned number + audits the part). Must end printing a line
   `therm2A TOTAL: N pass, 0 fail` and exit 0. Run: `bun run docs/research/thermodynamics-ch02-wip/v-therm2A.ts`
2. `/home/z/my-project/docs/research/thermodynamics-ch02-wip/part-therm2A.ts` — the lesson part.
   Starts `import type { Lesson } from '../../../src/data/library/types'` and ends with
   `export const lessonTherm2A: Lesson = { ... }`.

## EXEMPLARS (read all three before writing anything)
- FORMAT + helper/palette/figure conventions: `/home/z/my-project/docs/research/pol-ch02-wip/part-pol2A.ts`
- ENGINE shape (E-checks recompute; P-checks audit the part; the TOTAL line): `/home/z/my-project/docs/research/pol-ch02-wip/v-pol2A.ts`
- THIS BOOK's voice + the DLD slate palette census: `/home/z/my-project/src/data/library/books/engineering/thermodynamics/ch-01.ts` (seats therm1A..1C)

## LESSON IDENTITY (exact)
- id: `therm-work-heat-path-functions`
- number: `'2.1'`, title: `'Work and Heat as Path Functions'`
- concepts (6): 'boundary work', 'path functions', 'quasi-equilibrium', 'sign conventions', 'heat transfer modes', 'the mechanical equivalent of heat'
- objectives: exactly 5 lines ("By the end you will be able to …").
- prerequisites: ['therm-systems-boundaries-properties', 'therm-zeroth-law-temperature', 'therm-processes-and-cycles'] (all WRITTEN — resolve to ch.1).
- sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent']
- NO `words` field (honest counts are computed).

## BOOK-FORMAT CONTRACT (binding)
- Blocks available: para (supports `$inline math$` + **bold**), heading, callout (tone: insight/warn/definition/theorem/historical/exam), terms, equation (latex field, no $ delimiters), derivation {title, statement, steps[{label, formula, explanation}], result}, example {title, steps[], answer?}, figure {caption, svg}, table {caption?, head, rows}, list {items, marker: 'roman'|'disc'|'decimal'}, quiz {items}, exercises {sets}, formula {name, latex, note?}.
- THE QUIZ IS A BLOCK: `{ kind: 'quiz', title: 'Self-check', items: [...] }` appended near the end of blocks — NEVER a lesson-level `quiz:` field (the reader never renders that; the macro-book bug precedent).
- Quiz: exactly 5 items x 5 options each; `answer` = the pinned key; every `explain` >= 40 chars and says why the WRONG options fail.
- Exercises: ONE `{ kind: 'exercises' }` block; sets L1..L6 with question counts 2/3/3/3/2/2 = 15 total; EVERY question carries `solution` as a STEPS ARRAY (>= 2 short lines, one move per line, led by natural connectives Split/Take/Check/Now,/So,/or/Hence) + an `answer` string (the terminal ∴ line). At least 3 questions carry `figures: [{caption, svg}]` (solution figures).
- Derivation `result` fields render RichText: write math inside `$...$` clause-wise (short clauses); derivation `title`s and step `label`s are PLAIN (no $...$).
- Captions: NEVER begin with 'Figure N' (the reader auto-numbers). Caption teaches.
- Every figure/example/solution figure is referenced by the surrounding prose; nothing decoration-only.
- Exam honesty: label invented numeric problems 'exam-style'; include at least one `callout tone: 'exam'` mapping this lesson to GATE ME Section 3's line ("calculation of work and heat in various processes") and the FE Mechanical item 11 topics B/C. The GATE line is quoted only inside the callout as scope evidence.

## THE DLD SLATE PALETTE (this book's 11-hex census — byte law; NOTHING outside it)
ink #1e293b; mid #64748b; teal #059669; tealInk #334155; amber #d97706; orange #7c3aed;
red #dc2626; green #2563eb; panel #e2e8f0; sep #94a3b8; white #ffffff (paper #ffffff).
Prefix every const with `c2A`, `f2A`, `r2A`, `therm2A` (helper names must be globally unique
within the assembled chapter file — your seat owns the therm2A*/c2A namespace; seat B owns
therm2B*/c2B; never use a bare name like `Txt` or `Line`). Copy the helper set from
part-pol2A.ts renamed to therm2A*: Txt (white 3px stroke halo, paint-order stroke), Line,
Dot, Rrect, Rect, Arrow (shaft + polygon head), Svg (viewBox, role img, aria-label, xmlns).
SVG TEXT LAW: plain text only — no `$`, no TeX; minus is U+2212 (−); powers are Unicode
superscripts (10⁻³, m³, s⁻¹, k² — NEVER a caret ^); labels >= 9.5 units; number badges
>= 10.5 units dark ink on a light disc; no label may overlap a stroke or another label;
computed coordinates rounded to 0.1 (the r2A helper).

## THE PINNED NUMBERS (pin_check_thermo2.py 50/50 GREEN — engine wins over prose; use these EXACT values)
- 1 kPa·m³ = 1 kJ (the Pa·m³ = N·m bridge).
- ISOTHERMAL CENSUS: gas at P1 = 150 kPa, V1 = 0.06 m³ expands isothermally to V2 = 0.18 m³
  (ratio 3): W = P1V1 ln(V2/V1) = 9 × ln 3 = 9.8875 kJ (work OUT, positive).
- PATH-DEPENDENCE CENSUS: the same endpoints (400 kPa, 0.02 m³) → (100 kPa, 0.06 m³):
  path A isothermal W = 8 × ln 3 = 8.7889 kJ; path B constant-pressure-first then
  constant-volume W = 400 × 0.04 = 16.0 kJ; path C constant-volume-first then
  constant-pressure W = 100 × 0.04 = 4.0 kJ. Three different works, same states — the
  path-function proof. Ranking 16.0 > 8.7889 > 4.0; B beats A by 7.21 kJ.
- POLYTROPIC CENSUS: air compressed 100 kPa, 0.08 m³ → 0.02 m³, n = 1.3:
  P2 = 100 × 4^1.3 = 606.29 kPa; W = (P2V2 − P1V1)/(1 − n) = −13.7525 kJ (work IN);
  T2/T1 = 4^0.3 = 1.5157; T1 = 300 K → T2 = 454.72 K. Consistency identity:
  P2V2 − P1V1 = mR(T2 − T1) = 4.1257 kJ.
- USEFUL-WORK CENSUS: a piston at 500 kPa (gas) expands ΔV = 0.01 m³ against P_atm =
  100 kPa: W_boundary = 5.0 kJ; W_useful = 4.0 kJ; the atmosphere takes 1.0 kJ.
- CONSTANT VOLUME: Wb = 0 (the rigid-tank census), whatever the pressure does.
- JOULE CENSUS (our replication): a 5.0 kg mass falls 2.00 m stirring 400 g of water:
  W = 5.0 × 9.81 × 2.00 = 98.1 J; ΔT = 98.1/(0.400 × 4184) = 0.0586 K (measurable).
  History: Joule presented 'On the Mechanical Equivalent of Heat' to the Royal Society in
  1849 (Philosophical Transactions vol. 140 (1850), pp. 61-82); his most-correct figure
  772.692 ft·lbf per Btu; the modern equivalence is 1055.06/1.355818 = 778.169 ft·lbf/Btu
  (Joule within 0.7%); the modern thermochemical calorie is exactly 4.184 J (the
  International Table calorie 4.1868 J). Two falling masses stirred water between
  stationary vanes — work became heat, the caloric fluid died.
- SIGN LEDGER (table): 6 situations × 2 transfer columns (Q, W) = 12 verdict cells —
  rows: gas heated at constant volume; gas compressed adiabatically; gas heated while
  expanding against a piston; insulated expansion; paddle-wheel stirring a rigid tank;
  gas cooled at constant pressure. Columns: Q sign, W sign, and what ΔU must be.
- WORK-MODE CENSUS: boundary (moving, the ∫P dV mode), shaft (paddle/turbine), electrical
  (the resistor), plus magnetic and surface-tension named; boundary work needs
  quasi-equilibrium for ∫P dV to mean the area; stirring work is NOT ∫P dV.
- HEAT MODES: conduction, convection, radiation — named with one line each; the RATES
  belong to the heat-transfer book (cross-reference); adiabatic = zero heat transfer
  (Q = 0), diathermal = heat passes freely.

## BODY FIGURE PLAN (>= 4 kind-figure blocks; all code-computed SVG, slate palette)
1. The piston-cylinder boundary-work schematic: cylinder, gas region, piston with load,
   the shaded ∫P dV strip, arrow labels (gas pressure, piston area, displacement) —
   the ∫P dV = area-under-curve teaching picture.
2. The path-dependence P-V plot: both states dotted, three labelled paths (A smooth
   isotherm-like curve, B up-then-right, C right-then-up), the three works as shaded
   regions or badges — caption teaches "same states, different works".
3. The polytropic dial: P-V curves for n = 0 (horizontal), n = 1 (hyperbola), n = 1.3,
   n = 1.4 (steeper), n → ∞ (vertical) through one common state point.
4. The Joule paddle-wheel schematic: two falling masses, rope/pulley, paddle shaft in an
   insulated water vessel, stationary vanes; arrow labels (weight, stir, water warms).
   PLUS the sign-convention diagram (Q in +, W out +, the system box) as a 5th figure or
   fold it into figure 1 — at least 4 distinct body figures total.
## SOLUTION FIGURE PLAN (>= 3 of the 15 questions carry figures)
- the path-census P-V sketch with the two rectangles (B vs C areas) visible;
- the polytropic compression sketch with the −13.75 kJ area shaded;
- the useful-work split bar (5.0 total = 4.0 useful + 1.0 to the atmosphere).

## QUIZ KEY (pinned, library-fresh): answer indices [0,0,1,3,4]
Item 1 → option 0; item 2 → option 0; item 3 → option 1; item 4 → option 3; item 5 → option 4.
Design the 5 questions so these indices are the CORRECT answers (each with 5 plausible
options; distractors must fail honestly — explain why).

## EXERCISE PLAN (15 questions; L1/L2/L3/L4/L5/L6 = 2/3/3/3/2/2; answers pinned)
L1-1 constant-P expansion 200 kPa, 0.02 → 0.06 m³: W = 200 × 0.04 = 8.0 kJ (out, +).
L1-2 the rigid tank: any process at constant volume has Wb = 0 (concept + numeric check).
L2-1 the isothermal census: 150 kPa, 0.06 → 0.18 m³ → 9.89 kJ (two decimals of ln 3).
L2-2 constant-P compression 100 kPa, 0.08 → 0.02 m³: W = −6.0 kJ (work IN).
L2-3 the path census, B vs C: same endpoints; W_B − W_C = 16.0 − 4.0 = 12.0 kJ.
L3-1 the polytropic census: W = −13.75 kJ and P2 = 606.29 kPa.
L3-2 the useful-work census: 5.0 / 4.0 / 1.0 kJ split.
L3-3 the Joule replication: ΔT = 0.0586 K (and the 4.184 J/cal bridge).
L4-1 the polytropic T2: 4^0.3 × 300 = 454.72 K.
L4-2 B vs A on the path census: 16.0 − 8.7889 = 7.21 kJ more work on path B, and WHY
     (the upper rectangle rides the higher pressure).
L4-3 the sign-ledger row: heating while compressing: Q > 0, W < 0, ΔU = Q − W > 0 —
     both transfers raise the internal energy (numeric instance: Q = 30 kJ in,
     W = 20 kJ in → ΔU = 50 kJ).
L5-1 the isothermal-mass form: 0.5 kg air at 350 K doubles its volume:
     W = mRT ln 2 = 0.5 × 0.287 × 350 × ln 2 = 34.8133 kJ (R = 0.287 kJ/kg·K).
L5-2 the three-path ranking with reasons: 16.0 > 8.7889 > 4.0 — the high-pressure ride.
L6-1 prove P2V2 − P1V1 = mR(T2 − T1) on the polytropic census: 4.1257 kJ, and hence
     W = mR(T1 − T2)/(n − 1).
L6-2 the two-convention translation: the same compression's W = −13.75 kJ (work-by)
     reads W′ = +13.75 kJ (work-on, the older convention); Q unchanged; ΔU identical.
## ENGINE CONTRACT (v-therm2A.ts)
Mirror v-pol2A.ts: E-checks recomputing EVERY pinned number above in code (isothermal
work, the three path works, polytropic P2/W/T2, useful split, Joule W and ΔT, the
ft·lbf conversions, the sign-ledger cell count, the work-mode count) + P-checks auditing
the part (P01 id; P02 number/title; P03 prerequisites; P04 sources; P05 concepts 6 +
objectives 5; P06 countLessonWords >= 6300; quiz block 5x5 with the pinned key
[0,0,1,3,4] + explains >= 40 chars; exercises 15 questions with the 2/3/3/3/2/2 census
+ steps-array solutions >= 2 lines + answer fields; >= 4 body figure blocks + >= 3
solution-figure-bearing questions; no 'Figure N' caption prefix; no caret inside any
therm2ATxt(...) argument; no '$' inside therm2ATxt(...) arguments; the part source
contains U+2212; no 'words' field; only the 11 slate hexes appear — no retired hexes;
no lone backslash-letter escapes outside the whitelist \n \t). Print
`therm2A TOTAL: N pass, 0 fail` and exit 0 ONLY when everything passes.
## STAGED SAVES + WINDOW
Hard window ~35 minutes. Write v-therm2A.ts FIRST (it can pass its E-checks before the
part exists — guard the PINS section until the part is written). Then write the part in
stages: helpers + figures → theory prose → quiz + exercises → engine run + fixes.
NEVER end below the word floor; NEVER thin the exercises census. Report back: the two
file paths, the engine TOTAL line, countLessonWords, and any pin you had to correct.
