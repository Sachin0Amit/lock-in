# SPEC md203 — seat 2.3 'Stress Concentration in Design' (machine-design ch.2, ENG RUN 55)

## Output contract
File: `docs/research/md-ch02-wip/part-md203.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M12, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdI` (palette `c732`, font `f732`, the mdG pattern
renamed), body figures F1..F6 as local functions, then
`export const lessonMd203: Lesson = { ... }` and `export default lessonMd203`.
Lesson: `id: 'md-stress-concentration-design'`, `number: '2.3'`,
`title: 'Stress Concentration in Design'`,
`concepts: ['stress concentration', 'Kt', 'Kirsch', 'finite-width correction', 'notch sensitivity', 'Kf', 'fillet', 'redistribution', 'brittle design']`,
`prerequisites: ['md-tresca-von-mises-priced']`,
`sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-notch-web', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus']`.

## The pins (scripts/pin_check_md2.py 74/74 — write EXACTLY)
- The definition (callout, carried and deepened): the stress concentration factor
  Kt is said to be the ratio of the highest local stress at a geometric
  discontinuity to the nominal stress: sigma_max = Kt · sigma_nominal; Kt is a
  property of GEOMETRY alone.
- The Kirsch 1898 register carried: the small circular hole in a wide plate
  reads Kt = 3 EXACT.
- The finite-width correction (the Roark chart fit, OUR register):
  Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ with q = d/D: at q = 0.2 ->
  Kt = 2.506464; at q = 0.5 -> Kt = 2.155875 — the crowd eases as the hole
  fills the plate.
- The elliptical law carried (Kt = 1 + 2a/b, a across the load): 5 / 3 / 2 EXACT
  for a/b = 2 / 1 / 0.5; the slit limit named again (b -> 0 sends Kt up without
  bound).
- The notch-sensitivity walk (callout): Kf = 1 + q·(Kt − 1), with q the notch
  sensitivity, 0 <= q <= 1; the register readings: ductile steel q = 0.9 ->
  Kf = 2.8 EXACT at Kt = 3; gray cast iron q = 0.2 -> Kf = 1.4 EXACT; at
  Kt = 5: 4.6 EXACT / 1.8 EXACT. The honest rule: when q is unknown, use
  Kf = Kt (safe side).
- The ch.1 tie re-priced (carried, not re-derived): the 40 × 8 tie, 8 mm hole,
  gross 75 MPa EXACT, peak 225 MPa EXACT, n_eff = 10/9 = 1.111111 — and the NEW
  beat: the hole edge is locally UNIAXIAL, so ALL THREE theories read the SAME
  margin there (Rankine = Mises = 1.111111; Tresca also 1.111111 after the
  uniaxial scaling) — the theories only diverge in COMBINED states (2.2's table).
- THE design law of the lesson (the redistribution register): a DUCTILE part at
  a notch local-yields first, sheds load to its neighbours, and holds — the
  reason static design of ductile parts may often IGNORE Kt and price the gross
  section; a BRITTLE part carries its geometry raw, so Kt (or Kf with its own
  q) MUST be priced; and fatigue (ch.3's hook) feels the notch in every metal.
- The fillet-mercy census: radii at shoulders, generous hole spacing, the
  elliptical-hole trick (elongate ALONG the load: Kt 2 not 5) — geometry is
  the designer's cheapest material.

## Quiz (key [0,4,2,1,1] — answer index per item, 5 options each)
Q1 the finite-width trend (Kt falls as d/D grows) -> index 0
Q2 the Kf reading for ductile steel at Kt = 3 (q = 0.9) -> index 4
Q3 which material may often ignore Kt in STATIC design -> index 2
Q4 the elliptical trick: which orientation relieves -> index 1
Q5 the tie's margin at the hole (1.111111) -> index 1
(Write the 5 options so the keyed index is right; every explain >= 60 chars.)

## Exercise census (EXACTLY 3/3/3/3/2/1 = 15, step-array solutions, Sol. start,
## Now,/So,/Hence connectives, terminal '∴' line, >= 3 steps each)
L1 x3: the sigma_max = Kt·sigma_nominal walk on a mini plate; the definition
  restated (geometry alone); the Kirsch 3 named with its year.
L2 x3: the finite-width fit walked at q = 0.2 (2.506464) and q = 0.5
  (2.155875); the elliptical readings (5/3/2) and the slit warning; the Kf
  walk at Kt = 5 (4.6 / 1.8 EXACT).
L3 x3: the tie re-priced (75 -> 225 EXACT -> 1.111111) with the all-three-
  theories-agree beat; the ductile redistribution essay (local yield sheds
  load, gross section priced); the brittle-honesty essay (CI carries its Kt).
L4 x3: the fillet-mercy census essay (radii, spacing, the elongated hole);
  the Kf = Kt safe-side rule applied (a q unknown case); the finite-width
  essay (why a bigger hole RELATIVELY eases the crowd).
L5 x2: the design-law essay (when Kt matters: brittle static, everything
  fatigue; when it may not: ductile static); the ch.1 audit re-read essay
  (the 1.111111 margin was the hole's, not the bar's — the two audits named).
L6 x1: the examiner close — the chapter receipt restated, the handoff to ch.3
  (fatigue feels every notch: the S-N diagram next).
Solution figures: >= 2 (the finite-width curve sketch in L2; the tie re-pricing
panel in L3).

## Figures (>= 6 body figures, YOUR OWN code, amendment-16 clean)
F1 the Kt = 3 hole field re-drawn OURS (flow lines crowding, the peak plate).
F2 the finite-width curve (Kt vs d/D = 0.2/0.5 with the 2.506464 / 2.155875
  readings, axes and trend, declared schematic).
F3 the elliptical family carried (a/b = 2/1/0.5 with Kt = 5/3/2).
F4 the notch-sensitivity panel (q = 0.9 vs 0.2 -> Kf 2.8 vs 1.4 at Kt = 3;
  the safe-side rule stamped).
F5 the redistribution sketch (a ductile plate's local yield zone shading the
  load to neighbours vs a brittle plate's crack line; labels on plates).
F6 the tie re-pricing panel (75 -> 225 EXACT, the three theories' single
  margin 1.111111 at the uniaxial edge).
Voice: born ELI5 (home-first: the doorway crowd again, the bully who only
pushes the stiff kid, the group project where one student yields and carries
less); >= 3 definition callouts with formal openings + 'In five-year-old
words:' glosses; >= 1 terms block (>= 7 entries, every def glossed). HARD
LAWS: no `^` anywhere, no `$` in any text field, aria on every svg, svg text
no LaTeX commands, word floor >= 6000 (aim 6300+), never thin.
