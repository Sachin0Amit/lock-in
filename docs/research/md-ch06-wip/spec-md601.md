# SPEC md601 — seat 6.1 'Journal Bearings: Petroff and Beyond' (machine-design ch.6, ENG RUN 60)

## Output contract
File: `docs/research/md-ch06-wip/part-md601.ts`. Shape: begins
`import type { Block, Lesson } from '../../../types'`, comment header (seat id,
register digest M24, born-ELI5 line, STUDY-NEVER-REPRODUCE line), YOUR OWN
helper family prefix `mdT` (palette `c842`, font `f842`; copy the helper PATTERN
from `docs/research/md-ch05-wip/part-md501.ts` — the mdQ family lines ~35-66 —
renamed mdT*: the Svg/Txt/Halo/Line/Circ/Dot/Arrow/Poly/Rect/Pill helpers with
`c842 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#92400e', rust: '#9a3412', red: '#b91c1c', green: '#15803d', panel: '#e8ece7', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }`,
`f842 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`;
no template literals, no `$` anywhere; the dot helper uses `cy=` for centers),
body figures F1..F6 as local functions (mdTF1..mdTF6), then
`export const lessonMd601: Lesson = { ... }` and
`export default lessonMd601`.
Lesson: `id: 'md-journal-petroff-beyond'`, `number: '6.1'`,
`title: 'Journal Bearings: Petroff and Beyond'`,
`concepts: ['journal bearing', 'sliding contact', 'Petroff equation', 'bearing characteristic number', 'Sommerfeld number', 'lubrication regimes', 'bearing materials', 'oil flow and heat']`,
`prerequisites: ['md-couplings-flexibility']`,
`sources: ['eng-md-ch6-shigley-bearings', 'eng-md-ch6-khurmi-bearings', 'eng-md-ch6-mrcet-bearings', 'eng-md-ch6-gate-lines']`.

## The pins (scripts/pin_check_md6.py 77/77 — write EXACTLY)
- Open INSIDE the child's world (a rolling pin resting on a puddle of syrup —
  the pin rides UP on the syrup film and turns almost freely; spin it fast
  enough and the syrup lifts the whole weight) BEFORE any formal term;
  home-first analogies; name-and-gloss at every term's first use; the formal
  definition callout carries the 'In five-year-old words: ...' gloss inside
  it; warm coach voice.
- Chapter-arc beats: ch.5 priced the shaft spine and its couplings; ch.6
  turns to what lets every spinning part turn EASILY — the bearing. 6.1 owns
  the SLIDING world: the journal (the shaft's own surface) riding on a film
  of oil inside a bush.
- OUR register: full-film journal **d = 50 mm (r = 25), L = 75 mm (L/D 1.5),
  radial clearance c = 0.05 mm (c/r = 0.002)**, n = 1440 rpm (**n_s = 24
  rev/s**, omega **150.796447 rad/s**), W = 3000 N, mu = 0.028 Pa·s (28
  mPa·s — the SAE 10 at 60 degrees C band, DECLARED).
- **P = W/(d·L) = 3000/(0.05·0.075) = 800,000 Pa = 0.8 MPa EXACT** (projected
  area d·L, the honest bearing-pressure convention; name why projected:
  the film pressure acts over the projected rectangle of the journal).
- **BCN = mu·n_s/P = 0.028·24/800,000 = 8.4e-7 EXACT** (dimensionless —
  Pa·s·(1/s)/Pa cancels); THE REGIME CHART beat: BCN on the x-axis, friction
  on the y-axis, the curve's knee named (boundary -> mixed -> full film as
  BCN grows).
- **Sommerfeld S = (r/c)²·(mu·n_s/P) = 500²·8.4e-7 = 0.21 EXACT** — the
  geometry-scaled BCN; OUR S = 0.21 sits DEEP in the full-film regime.
- **Petroff f = 2*pi²·(mu·n_s/P)·(r/c) = 2*pi²·8.4e-7·500 = 0.008290467696915061
  -> shipped 0.008290** (a friction coefficient UNDER one percent of the
  load — the whole point of the film).
- v = pi·d·n_s = **3.769911 m/s** (journal surface speed).
- **T_f = f·W·r = 0.621785 N·m**; the DIRECT form T_f = 4*pi²·mu·n_s·r³·L/c
  lands the **SAME 0.6217850772686296 EXACT** — two forms, one physics
  (derive both honestly in a derivation block).
- **Q_gen = T_f·omega = 93.762981 W**, cross-checked f·W·v = the same EXACT.
- HEAT WALK: c_oil = 1900 J/(kg·degrees C) declared, delta-T = 30 degrees C
  declared (the oil warms 30 degrees crossing the bearing): **m_dot =
  Q_gen/(c_oil·delta-T) = 93.762981/57,000 = 0.001644965 kg/s =
  1.644965 g/s = 5.921872 kg/h** — the oil must circulate ~6 kg per hour
  to hold that temperature band.
- Petroff linearity (engine truth, NEVER shipped as a number): double P ->
  f halves — the friction coefficient falls as the load rises, the signature
  of full-film running (name it, no number walk).
- THE BEARING MODULUS grammar (Khurmi pole): the older Z·N/P bookkeeping
  names a CRITICAL value below which the film collapses; OUR register rides
  the SI Sommerfeld bookkeeping — same physics, different grammar; translate,
  never mix.
- VOCABULARY TO OWN (name-and-gloss): journal, bush, radial clearance,
  eccentricity ratio (named — the loaded journal settles OFF-CENTER and
  h_min = c(1-eps) at the squeeze side; Petroff's concentric assumption is
  the honest simplification, the charts name the rest), boundary/mixed/full
  film, wedge film (the converging gap pumps the oil), L/D and side leakage.
- BEARING MATERIALS beat: babbitt (the soft tin/lead alloy that embeds dirt
  and conforms — sacrificial), bronze, the bearing-lining idea; the materials
  table is a LIST or TABLE block with declared properties (embeddability,
  conformability, the soft-on-hard pairing), NO book table reproduced.
- LUBRICATION REGIMES beat: boundary (the asperities touch), mixed, full
  film (hydrodynamic); the wedge mechanism: the converging gap + the
  viscosity + the speed pump the pressure; why START-UP rides boundary
  (the film builds only above some speed) and why that is where wear lives.
- THE CLOSE: the journal's oil film is a stiffness and a damping in the
  shaft line — cross-reference OUR OWN sibling lesson `tom-critical-speed-whirling`
  by name (film stiffness joins the shaft stiffness the whirling arc prices).
- The equation blocks carry: Petroff f-form and torque-form; the Sommerfeld
  definition; P = W/(d·L). Every equation block uses KaTeX via the `latex`
  field (no raw $ in text; unicode superscripts fine — c², r³, pi² as words
  or the caret-FREE forms).

## Figure plan (body F1..F6, all mdT*, all aria-label, fontSize >= 9.5, in-viewBox)
- F1 the journal anatomy: the shaft (journal) inside the bush, the clearance
  exaggerated (a visible crescent gap), the load arrow W down, the oil film
  highlighted, the rotation arrow; labels haloed/plate-backed.
- F2 the three lubrication regimes: three mini-panels — boundary (asperity
  contact points drawn), mixed (partial film), full film (the complete
  film, the load carried by pressure) — with a regime cursor between them.
- F3 the regime curve: BCN on the x-axis (log-style axis with ticks named),
  friction on the y-axis, the curve with its knee, OUR operating point
  plotted at BCN 8.4e-7, S 0.21, f 0.008290 (the curve drawn honestly as a
  schematic shape, OUR point pinned to the numbers).
- F4 the wedge film: two surfaces with a converging gap, the wedge angle,
  pressure arrows that grow into the wedge and peak inside it, the flow
  arrow; the 'converging gap pumps' caption.
- F5 the heat ledger: friction power 93.762981 W in, the two exits (oil
  flow out warmed by delta-T 30, conduction to the housing declared) with
  the m_dot 1.644965 g/s / 5.921872 kg/h walk as a flow strip.
- F6 the eccentricity picture: the concentric Petroff circle vs the loaded
  journal shifted by e, h_min at the squeeze side marked, c marked at the
  widest, the eps formula h_min = c(1-eps) named (declared vocabulary, no
  computed eps).

## Exercises (15, census 3/3/3/3/2/1 on L1..L6, Sol./Now,/So,/Hence/∴ staircase)
- L1 x3: definition-flavored (why projected area; why BCN dimensionless;
  which regime carries the load by pressure alone).
- L2 x3: arithmetic (P for OUR W 3000 on 50x75 = 0.8 MPa EXACT; BCN =
  8.4e-7 EXACT; S = 0.21 EXACT).
- L3 x3: Petroff walk (f = 0.008290467696915061 -> 0.008290; T_f = 0.621785
  N·m; the direct-form cross 4*pi²·mu·n_s·r³·L/c = the same EXACT).
- L4 x3: heat walk (Q_gen 93.762981 W; v = 3.769911 m/s cross; m_dot =
  1.644965 g/s = 5.921872 kg/h) — ONE of these carries solution figure mdTS1
  (the heat flow strip).
- L5 x2: regime/materials reasoning (why start-up wears; which material
  embeds dirt and why soft-on-hard) — ONE carries solution figure mdTS2
  (the eccentricity/e-shift picture).
- L6 x1: the synthesis (OUR bearing at 1440 rpm priced end-to-end: P, BCN,
  S, f, T_f, Q_gen, m_dot with the verdict 'full-film, ~6 kg/h oil').

## HARD LAWS
>= 6,000 counted words; exercises 3/3/3/3/2/1 (L1..L6) with Sol./Now,/So,/
Hence/∴ step-array solutions (no step numbers), >= 2 with worked solution
FIGURES (mdTS1, mdTS2); >= 6 body figures (mdTF1..mdTF6) in the c842 design
system; aria-label on every svg, fontSize >= 9.5, in-viewBox, labels on
plates or haloed never on strokes, NO `^` (unicode superscripts only — mm²,
m³, degrees fine as unicode), no `$`, no LaTeX commands inside svg text;
quiz 5 questions x 5 options with the seated key [0,3,2,3,1] (answers
EXACTLY in that order — option index, zero-based) and every explain >= 60
chars; prereq chip md-couplings-flexibility.
