# SPEC — SEAT B: lesson 2.2 'The Closed-System Energy Balance'
# Thermodynamics ch.2 'The First Law for Closed Systems' — EXAM-GAP LANE RUN 16.
# You are ONE authoring seat. You see NOTHING except this spec (read it fully)
# plus the three exemplar files named below. Output = TWO files (write the
# ENGINE first, then the PART in stages; save often).

## OUTPUT FILES (exact)
1. `/home/z/my-project/docs/research/thermodynamics-ch02-wip/v-therm2B.ts` — your per-lesson
   engine. Must end printing `therm2B TOTAL: N pass, 0 fail` and exit 0. Run:
   `bun run docs/research/thermodynamics-ch02-wip/v-therm2B.ts`
2. `/home/z/my-project/docs/research/thermodynamics-ch02-wip/part-therm2B.ts` — the lesson part.
   Starts `import type { Lesson } from '../../../src/data/library/types'` and ends with
   `export const lessonTherm2B: Lesson = { ... }`.

## EXEMPLARS (read all three before writing anything)
- FORMAT + helper/palette/figure conventions: `/home/z/my-project/docs/research/pol-ch02-wip/part-pol2A.ts`
- ENGINE shape: `/home/z/my-project/docs/research/pol-ch02-wip/v-pol2A.ts`
- THIS BOOK's voice + the DLD slate palette census: `/home/z/my-project/src/data/library/books/engineering/thermodynamics/ch-01.ts`
- Also skim your sibling seat's spec for continuity: `/home/z/my-project/docs/research/thermodynamics-ch02-wip/spec-therm2A.md`

## LESSON IDENTITY (exact)
- id: `therm-closed-system-energy-balance`
- number: `'2.2'`, title: `'The Closed-System Energy Balance'`
- concepts (6): 'the energy balance', 'internal energy', 'enthalpy', 'specific heats', 'ideal-gas relations', 'cyclic processes'
- objectives: exactly 5 lines.
- prerequisites: ['therm-work-heat-path-functions', 'therm-systems-boundaries-properties', 'therm-processes-and-cycles'] (2.1 is your sibling seat — it WILL be written; the others are ch.1).
- sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent']
- NO `words` field.

## BOOK-FORMAT CONTRACT (binding — identical to seat A's)
- Quiz IS A BLOCK (kind: 'quiz', 5 items x 5 options, explains >= 40 chars). NEVER a lesson field.
- Exercises: ONE kind-exercises block; L1..L6 counts 2/3/3/3/2/2 = 15; steps-array solutions
  (>= 2 lines, connective-led) + `answer` on every question; >= 3 questions carry figures.
- Derivation `result`: math inside `$...$` clause-wise; titles/labels PLAIN.
- Captions never start with 'Figure N'. Every figure referenced by prose.
- Exam callout: GATE ME Section 3's "zeroth and first laws of thermodynamics, calculation
  of work and heat in various processes" + FE item 11 topics B/C as scope evidence only.

## THE DLD SLATE PALETTE (byte law — nothing outside these 11 hexes)
ink #1e293b; mid #64748b; teal #059669; tealInk #334155; amber #d97706; orange #7c3aed;
red #dc2626; green #2563eb; panel #e2e8f0; sep #94a3b8; white #ffffff (paper #ffffff).
Prefix every const `c2B`, `f2B`, `r2B`, `therm2B` (seat B owns therm2B*/c2B; seat A owns
therm2A*/c2A — the assembler's SEEN guard rejects collisions). Copy the helper set from
part-pol2A.ts renamed therm2B*. SVG TEXT LAW: plain text, no `$`/TeX, minus U+2212,
Unicode superscripts (kJ/kg·K, m², s⁻¹, v³ — NEVER ^), labels >= 9.5, badges >= 10.5
dark-on-light, no overlaps, r2A-style 0.1 rounding (your own r2B).

## THE PINNED NUMBERS (pin_check_thermo2.py 50/50 GREEN — engine wins over prose)
- THE BALANCE: E2 − E1 = Q − W (net energy transferred = net energy rise); per mass
  e2 − e1 = q − w. Stationary closed system (ΔKE = ΔPE = 0): ΔU = Q − W. The two sign
  conventions translate: ΔU = Q + W_on ≡ Q − W_by (the same physics, both taught).
- ENERGY FORMS: E = U + KE + PE; KE = mV²/2, PE = mgz (g = 9.81 m/s²).
  KE CENSUS: 1200 kg at 90 km/h = 25 m/s → KE = 375 kJ. PE CENSUS: 800 kg raised 40 m →
  PE = 313.92 kJ; at 85% motor efficiency the lift needs 313.92/0.85 = 369.32 kJ.
- THE CONSTANT-PRESSURE TRIO (the crown census): 2 kg air heated at constant pressure
  300 → 400 K: Q = m·cp·ΔT = 2 × 1.005 × 100 = 201.0 kJ; W = m·R·ΔT = 2 × 0.287 × 100 =
  57.4 kJ; ΔU = Q − W = 143.6 kJ; CHECK: m·cv·ΔT = 2 × 0.718 × 100 = 143.6 kJ — EXACT.
  ΔH = m·cp·ΔT = 201.0 kJ = Q at constant pressure (the enthalpy reading).
- CONSTANT-VOLUME COOLING: 1.5 kg air, 500 → 300 K, rigid tank: W = 0;
  Q = ΔU = 1.5 × 0.718 × (−200) = −215.4 kJ (heat OUT).
- AIR REGISTER (Cengel Table A-2 at 300 K, three web copies corroborate): cp = 1.005,
  cv = 0.718, R = 0.2870 kJ/kg·K, k = 1.400; M = 28.97 kg/kmol; R_u = 8.314 kJ/kmol·K;
  R_air = 8.314/28.97 = 0.2870 ✓.
- THE RELATIONS: cp − cv = R (1.005 − 0.718 = 0.287 ✓); k = cp/cv = 1.3997 ≈ 1.400.
  DERIVATION (the h = u + Pv fold): h ≡ u + Pv → for an ideal gas Pv = RT → h = u + RT →
  dh = du + R·dT → cp·dT = cv·dT + R·dT → cp − cv = R. Also h = u + Pv is a COMBINATION:
  Pv carries units of energy (1 kPa·m³ = 1 kJ); H = U + PV; per mass h = u + Pv.
- THE CYCLE CENSUS: three processes 1 → 2 → 3 → 1 on P-V: 1 (100 kPa, 1.00 m³) →
  constant-V to 2 (200 kPa, 1.00 m³), W12 = 0 → constant-P compression to 3 (200 kPa,
  0.50 m³), W23 = 200 × (0.5 − 1.0) = −100 kJ → straight line back to 1, W31 = average
  pressure × ΔV = 150 × 0.5 = 75 kJ. W_net = 0 − 100 + 75 = −25 kJ; the triangle area =
  ½ × 0.5 × 100 = 25 kJ = |W_net|; ∮dE = 0 over a cycle (state function!) so
  Q_net = W_net = −25 kJ (net heat OUT — the counterclockwise loop is a net-work-IN
  refrigerator-shaped cycle; clockwise would be net-work-OUT engine-shaped).
- STIRRED INSULATED TANK: 0.5 kg air, Q = 0, Wb = 0, shaft work IN = 25 kJ:
  ΔU = +25 kJ → ΔT = 25000/(0.5 × 718) = 69.64 K (the Joule bridge: stirring work
  becomes internal energy).
- BRAKE CENSUS: the 375 kJ KE of the 1200-kg car (90 km/h → rest) dumped into 3 kg of
  air at constant volume: ΔT = 375/(3 × 0.718) = 174.10 K.
- ADIABATIC EXPANSION: 0.8 kg air expands doing Wb = 45 kJ with Q = 0:
  ΔU = −45 kJ → ΔT = −45000/(0.8 × 718) = −78.34 K (the gas pays for the work from u).
- ISOTHERMAL-MASS WORK (cross-reference seat A): 0.5 kg air at 350 K doubling its volume:
  W = mRT ln 2 = 34.8133 kJ.
- POLYTROPIC IDENTITY: P2V2 − P1V1 = mR(T2 − T1) = 4.1257 kJ on seat A's census states.
- THE U-VS-H CENSUS: for the trio, ΔU = 143.6 kJ but ΔH = 201.0 kJ — the difference
  57.4 kJ IS the boundary work (that is WHY enthalpy appears in constant-P accounting).
- THE BOILING-POint CAUTION (a warn callout): heat does not always raise temperature —
  at 1 atm boiling water stays at 100 °C while Q flows (the latent side; the pure-
  substances chapter and the chemistry shelf's physical-chemistry book own that depth).

## BODY FIGURE PLAN (>= 4 kind-figure blocks; code-computed SVG, slate palette)
1. The closed-system energy box: the system boundary, Q arrows in (heat) and W arrows
   out (work), the E = U + KE + PE stack inside — the balance as a picture.
2. The constant-pressure trio bar chart: Q 201.0 / ΔU 143.6 / W 57.4 kJ with the
   143.6 + 57.4 = 201.0 additive read drawn in.
3. The h = u + Pv relation diagram: the u block + the Pv block joined into h (with the
   1 kPa·m³ = 1 kJ bridge labelled); or the cp − cv = R ladder.
4. The three-process cycle P-V plot: the three state points labelled with (P, V), the
   three paths named, the triangular net-work area shaded with the −25 kJ badge and the
   loop direction arrow (counterclockwise = net work IN).
## SOLUTION FIGURE PLAN (>= 3 of the 15 questions carry figures)
- the cycle's three-work ledger sketch (each leg's W badge around the triangle);
- the KE → brake-heat bar (375 kJ flowing into the air's u);
- the adiabatic expansion sketch (the −45 kJ ΔU arrow and the −78.34 K read).

## QUIZ KEY (pinned, library-fresh): answer indices [1,1,0,2,3]
Item 1 → option 1; item 2 → option 1; item 3 → option 0; item 4 → option 2; item 5 → option 3.
Design the 5 questions so these are the CORRECT answers (5 plausible options each;
distractors fail honestly and the explains say why).

## EXERCISE PLAN (15 questions; L1/L2/L3/L4/L5/L6 = 2/3/3/3/2/2; answers pinned)
L1-1 the trio's Q: 2 kg air, 300 → 400 K at constant P: Q = 201.0 kJ.
L1-2 KE of the 1200-kg car at 90 km/h: 375 kJ.
L2-1 the constant-volume cooling: Q = ΔU = −215.4 kJ.
L2-2 cp − cv for air: 0.287 kJ/kg·K (and its name: the gas constant R).
L2-3 PE of 800 kg raised 40 m: 313.92 kJ (g = 9.81).
L3-1 the trio's consistency: ΔU = 143.6 kJ, and m·cv·ΔT = 143.6 kJ — the check.
L3-2 k for air: 1.005/0.718 = 1.3997 ≈ 1.400.
L3-3 the cycle: W_net = −25 kJ and Q_net = −25 kJ (with the area = 25 kJ read).
L4-1 the stirred insulated tank: ΔT = 69.64 K.
L4-2 the U-vs-H census: ΔH − ΔU = 201.0 − 143.6 = 57.4 kJ = the boundary work — why.
L4-3 the brake census: ΔT = 375/(3 × 0.718) = 174.10 K.
L5-1 the 85%-efficient lift: 369.32 kJ of electrical energy for the 313.92 kJ rise.
L5-2 the adiabatic expansion: ΔT = −78.34 K (the gas pays for the work from u).
L6-1 prove ∮dE = 0 on the cycle: the three legs' ΔU sum to zero because U is a state
     function (enumerate the legs' ΔU signs from Q − W per leg: leg 12 constant-V
     heating Q12 = ΔU12 > 0; leg 23 constant-P compression ΔU23 = m·cv·(T3 − T2);
     leg 31 the straight-line return; the sum must close to 0 — argue it, then show
     Q_net = W_net = −25 kJ).
L6-2 the two-convention translation on the trio: Q = 201 kJ, W_by = 57.4 kJ, W_on =
     −57.4 kJ; ΔU = Q + W_on = 201 − 57.4 = 143.6 kJ — the same physics either way.

## ENGINE CONTRACT (v-therm2B.ts)
Mirror v-pol2A.ts: E-checks recomputing EVERY pinned number (KE, PE, the trio's four
numbers, the cooling Q, the relations cp−cv/k/R_air, the cycle's four reads, the stir ΔT,
the brake ΔT, the adiabatic ΔT, the isothermal-mass work, the polytropic identity, the
U-vs-H difference) + P-checks auditing the part (id; number/title; prerequisites include
'therm-work-heat-path-functions'; sources; concepts 6 + objectives 5;
countLessonWords >= 6300; quiz block 5x5 with the pinned key [1,1,0,2,3] + explains;
exercises 15 with the 2/3/3/3/2/2 census + steps solutions + answers; >= 4 body figures
+ >= 3 solution-figure questions; no 'Figure N' captions; no caret/`$` inside
therm2BTxt(...) args; U+2212 present; no 'words' field; only the 11 slate hexes; no
lone backslash-letter escapes outside \n \t). Print `therm2B TOTAL: N pass, 0 fail`,
exit 0 only when green.
## STAGED SAVES + WINDOW
Hard window ~35 minutes. Engine first (E-checks standalone), part in stages (helpers +
figures → prose → quiz + exercises → run + fix). NEVER below the word floor; NEVER thin
the census. Report back: both file paths, the TOTAL line, countLessonWords, corrections.
