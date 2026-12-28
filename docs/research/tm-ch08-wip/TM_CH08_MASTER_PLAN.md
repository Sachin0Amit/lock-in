# TM_CH08_MASTER_PLAN.md — 'Balancing of Rotating and Reciprocating Masses' (ENG RUN 50)

Registry order: theory-of-machines ch.8, THREE planned lessons (book.ts plannedLessons,
read this fire): 8.1 'Two-Plane Correction of Rotating Masses' (tom801),
8.2 'Reciprocating Engines: Primary and Secondary' (tom802),
8.3 'Partial Balancing and the Honest Residue' (tom803).
Whole-chapter cadence; BORN ELI5 per amendment 17 (docs/project/ELI5_PEDAGOGY.md voice,
formal anchors + Cengage staircases kept); the 35-minute law may honestly stage a seat.

## REFERENCE GROUND (reference-scan-first, amendment 9; ≥2 sources, ≥1 real book)
1. `eng-tm-ch08-rotating-masses-ground` — 'Balancing of Rotating Masses' lecture PDF
   (uomustansiriyah.edu.iq, 46 pp, fetched live 2026-12-28, transcribed /tmp/tm8-refs/rot.txt):
   static vs dynamic conditions (ΣF = 0 AND ΣM = 0), single mass by two masses in different
   planes (both cases: disturbing plane between / outside the correction planes), the
   reference-plane craft (couple polygon first, force polygon closes), several masses in
   different planes. Arc anchors + definitional ground only.
2. `eng-tm-ch08-reciprocating-ground` — VTU EDUSAT 'Dynamics of Machines' Unit 5
   'Balancing of Reciprocating Masses' (Vijayavithal Bongale, ramadossegsp.weebly.com
   unit5-vvb.pdf, 43 pp, fetched live 2026-12-28, transcribed /tmp/tm8-refs/recip.txt):
   slider-crank acceleration a = r·ω²(cos θ + cos 2θ/n), primary m·r·ω²·cos θ, secondary
   m·r·ω²·cos 2θ/n (frequency 2×, magnitude 1/n), partial balancing with fraction c
   (residual (1−c)·m·r·ω²·cos θ along the stroke + c·m·r·ω²·sin θ perpendicular),
   inline engines, firing orders, the four balancing conditions (primary/secondary force
   and couple polygons). Arc anchors + definitional ground only.
3. `eng-tm-ch08-wiki-engine-balance` — Wikipedia 'Engine balance' (live-fetched 2026-12-28):
   primary = one-times-crank-speed forces, secondary = two-times; a single-cylinder engine
   cannot be fully balanced (no counter-moving piston); counterweights give rotating-mass
   balance + PARTIAL reciprocating balance; Lanchester balance shafts (a counter-rotating
   pair at twice engine speed) kill inline-4 secondary shake; straight-three perfect
   reciprocating-plane force balance; straight-four perfect primary; straight-six all four.
   Framing + real-engine context only.
4. The GATE 2026 ME syllabus line carried from ENGINEERING_TOC_SURVEY.md ('balancing of
   reciprocating and rotating masses'), Khurmi & Gupta + Rattan named as the chapter poles
   in book.ts.
STUDY-NEVER-REPRODUCE absolute: every roster, witness and exercise below is OUR OWN,
engine-pinned in scripts/pin_check_tm8.py (156/156 ALL GREEN pre-prose).

## THE REGISTERS (engine truth — all pinned in pin_check_tm8.py, g = 9.81 m/s²)

### Register R1 — the rotor (seat 8.1)
Shaft at N = 600 rpm (ω = 62.831853 rad/s, ω² = 3947.841760). Three unbalanced masses:
m₁ = 7 kg @ r₁ = 0.20 m (= 1.4 kg·m) at 0°, plane 0.30 m from L;
m₂ = 8 kg @ r₂ = 0.10 m (= 0.8 kg·m) at 90°, plane 0.75 m;
m₃ = 4 kg @ r₃ = 0.20 m (= 0.8 kg·m) at 180°, plane 1.20 m.
Correction planes L (0 m) and R (1.50 m). Static resultant: (0.6, 0.8) → 1.0 kg·m EXACT
at 53.130102°. Couple sum about L: (−0.54, 0.60) → 0.807217 kg·m² at 131.987212°.
Two-plane solution: R carries the couple closure — m_R·r_R = 0.538145 kg·m at
311.987212° (components (0.36, −0.4) EXACT); L closes the force polygon —
m_L·r_L = 1.04 kg·m EXACT at 202.619865° (components (−0.96, −0.4) EXACT).
Both polygons close EXACTLY (1e−12). Physical forces at 600 rpm: unbalance resultant
3947.841760 N @ 53.130102°; F_L = 4105.755431 N; F_R = 2124.511154 N; F₁ = 5526.978464 N;
F₂ = F₃ = 3158.273408 N. Real correction masses at r = 0.20 m: m_L = 5.2 kg EXACT,
m_R = 2.690725 kg. Variants: R-plane at 1.8 m → m_R·r_R = 0.448454 (components (0.3, −⅓)),
m_L·r_L = 1.013794 at 207.431704°; R-plane at 2.4 m → m_R·r_R = 0.336341, m_L·r_L = 0.991527
— wider planes shrink BOTH corrections (the design law).

### Register R2 — the lever rule (seat 8.1)
Single unbalance m·r = 2.0 kg·m at 90° in a plane 0.60 m from L; correction planes L (0)
and R (1.20 m). Lever rule: m_R·r_R = 2.0 × 0.60/1.20 = 1.0 kg·m EXACT at 270° and
m_L·r_R = 2.0 × 0.60/1.20 = 1.0 kg·m EXACT at 270° — equal corrections, both opposite the
unbalance. Both polygons close EXACTLY. Forces at 600 rpm: unbalance 7895.683521 N,
each correction 3947.841760 N.

### Register C1b — the static-vs-dynamic witness (seat 8.1)
Two 1.0 kg·m masses opposite (0° / 180°) in planes 0.5 m and 1.1 m about mid 0.8 m:
force sum 0 EXACT (statically balanced); couple about mid −0.6 kg·m² EXACT (dynamically
UNbalanced) → 2368.705056 N·m at 600 rpm; bearing reactions on a 2.0 m span
1184.352528 N opposite pair.

### Register E8 — the single-cylinder engine (seat 8.2, reused in 8.3)
m = 5 kg reciprocating, r = 0.10 m, l = 0.40 m, n = l/r = 4, N = 600 rpm
(ω² = 3947.841760). r·ω² = 394.784176; primary ceiling F = m·r·ω² = 1973.920880 N
(= 200π²); secondary ceiling F/n = 493.480220 N (= 50π²). F_P(θ) = F·cos θ;
F_S(θ) = (F/4)·cos 2θ. Samples: θ=0: F_P 1973.920880, F_S +493.480220, total 2467.401100 N;
θ=60°: F_P 986.960440, F_S −246.740110; θ=90°: F_P 0, F_S −493.480220; θ=45°: F_P
1395.772840, F_S 0. a = r·ω²(cos θ + cos 2θ/n); a_max = 493.480220 m·s⁻² at θ=0
(= (F_P+F_S)/m EXACT). Speed scaling: 3000 rpm → ω² ×25 EXACT → F_P max 49348.022005 N,
F_S max 12337.005501 N. Obliquity variants: n=3 → F_S max 657.973627, total at 0°
2631.894507 N; n=6 → F_S max 328.986813, total 2302.907694 N.

### Register I4 — the inline-4 (seat 8.2)
4 cylinders, spacing a = 0.12 m, m = 2 kg/cyl, r = 0.045 m (m·r = 0.09), n = 3.4,
N = 6000 rpm (ω = 628.318531, ω² = 394784.176036). Crank throws 0°/180°/180°/0°
(firing order 1-3-4-2), arms 0/a/2a/3a. Primary forces Σcos θ = 0 EXACT;
primary couples ΣL·cos θ = 0 EXACT; secondary forces Σcos 2θ = 4 EXACT →
per-cylinder primary peak m·r·ω² = 35530.575843 N; secondary per cylinder 10450.169366 N;
TOTAL secondary shaking force 41800.677463 N through the center; secondary couples about
the center 0 EXACT. Lanchester fix: two counter-rotating shafts at 2ω = 12000 rpm
(1256.637061 rad/s), m_b·r_b = m·r/(2n) = 0.013235 kg·m each (0.264706 kg @ 0.05 m);
cancellation 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT match.

### Register I3 — the inline-3 glance (seat 8.2, exercise)
Three throws 0°/120°/240°, equal m, arms 0/a/2a: primary forces 0 EXACT; secondary
forces 0 EXACT (cos 2θ: 1, −½, −½); primary couple Σz·e^{iθ} = −1.5 − 0.866025i,
|C| = √3 = 1.732051·m·r·ω²·a (physical at I4 numbers: 7384.891510 N·m); secondary
couple about center −1.5·m·r·(ω²/n)·a·cos-units (physical 1881.030486 N·m).

### Register B8 — the partial balance (seat 8.3)
On the E8 engine (F = 1973.920880 N ceiling). Balance mass c·m opposite the crank
(m_B·r_B = c·m·r). Residual along bore (1−c)·F·cos θ; perpendicular c·F·sin θ.
Resultant magnitude F·√((1−c)²cos²θ + c²sin²θ); max over θ = F·max(c, 1−c) —
verified numerically for c ∈ {1/3, 1/2, 2/3, 3/4}. c = ½: the residue is a
CONSTANT-magnitude rotating vector of F/2 = 986.960440 N at EVERY angle (the min-max
optimum); m_B = 2.5 kg @ 0.10 m (m_B·r_B = 0.25 kg·m EXACT). c = ⅔: bore residue peak
657.973627 N, perpendicular peak 1315.947253 N (max > c=½'s 986.960440). Hammer-blow
glance: vertical component c·F·sin θ peaks at 986.960440 N (c=½).

### Registers V90 / R5 — the glances (seat 8.3)
V-90° twin, shared crank, bores along x̂/ŷ: F_net = F(cos θ, sin θ) — magnitude F
CONSTANT (1973.920880 N) at all θ, verified at 0/30/45/60/90/137°; fully balanceable by
ONE counter-mass m_B·r_B = m·r = 0.5 kg·m opposite the crank; residue = secondary
(F/n)·cos 2θ·(x̂ − ŷ), peak (F/4)·√2 = 697.886420 N along the diagonal.
Radial-5 (5 cylinders at 72° spacing, equal m): resultant = (n/2)·F·e^{iθ} = 2.5·F
rotating = 4934.802201 N, verified EXACT at θ = 0/30/45°; fully balanceable by
m_B·r_B = (n/2)·m·r = 1.25 kg·m opposite the crank.

## THE SEATS
- 8.1 tom801 'Two-Plane Correction of Rotating Masses' (id tom-two-plane-correction,
  key [4,3,0,0,2], helper family tomX, palette c409/font f409): static vs dynamic
  unbalance (C1b witness) → single-plane static correction (resultant 1.0 EXACT) → why
  one plane cannot do both (the contradiction) → the two-plane craft (R from the couple
  polygon, L from the force polygon; both close EXACTLY) → the lever rule (R2) → the
  design law (wider planes, smaller corrections — C1c/C1d variants). 6 body figures +
  2 solution figures. See spec-tom801.md.
- 8.2 tom802 'Reciprocating Engines: Primary and Secondary' (id
  tom-reciprocating-primary-secondary, key [3,0,2,2,1], helper tomY, c410/f410):
  the slider-crank motion → primary force → secondary force (frequency 2×, size 1/n) →
  the speed-squared law → the inline-4 ledger (I4) → the inline-3 glance (I3) → hand-off.
  6 body + 2 solution figures. See spec-tom802.md.
- 8.3 tom803 'Partial Balancing and the Honest Residue' (id
  tom-partial-balancing-honest-residue, key [0,2,0,4,1], helper tomZ, c411/f411):
  the fraction c → the constant-residue result at c=½ → the min-max choice → the hammer
  blow → the V-90 glance → the radial-5 glance → the Lanchester shafts → the honest
  residue + the chapter close. 6 body + 2 solution figures. See spec-tom803.md.
Quiz keys seated FREE vs the LIVE census (1160 lessons, 818 distinct, dumped
2026-12-28T02:26Z): pairwise Hamming 5/4/4, disjoint from the tm bank + ch.7 keys.
Exercise census per seat: L1..L6 = 3/3/3/3/2/1 (15 questions, every one with a worked
solution on the Cengage staircase). Word floor ≥ 6500 counted words per seat.
