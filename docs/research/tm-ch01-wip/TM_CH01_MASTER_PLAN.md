# TM_CH01_MASTER_PLAN.md — ENG RUN 36 verify-first bank
# theory-of-machines ch.1 'Mechanisms and Inversion' — the registry's THIRD
# engineering book OPENS here. 4 seats, no unit-review line in the registry's
# planned ch.1 object (read verbatim, 4 entries). BANKED BEFORE ANY PROSE
# (the bank-first law). Engine: scripts/pin_check_tm1.py — every witness
# number engine-computed at double precision, printed at the 7-decimal
# rounding. Keys probed FREE by scripts/probe_tm1_keys.py vs the FRESH LIVE
# all-books census (docs/research/tm-ch01-wip/quiz_census.json, dumped
# 2026-12-23T08:16:09Z, 1091 lessons, 765 distinct keys) + the tm bank
# (currently EMPTY — this book's first banked keys). Reference ground:
# docs/research/tm-ch01-wip/refs/REFERENCE_EXTRACT.md (the real book
# Khurmi & Gupta ch.5 read + NPTEL IIT KGP 112105268 + the CGK criterion +
# GATE 2026 ME Section 2 — logged in SOURCE_LOG.md, key eng-tm-ch01-ground).

## THE REGISTRY ROSTER (book.ts planned ch.1 object, verbatim)
1. 'Kinematic Pairs and Chains'                 (tom101)
2. 'The Four-Bar Family and Grashof\u2019s Law'  (tom102)
3. 'The Slider-Crank and Its Inversions'        (tom103)
4. 'Maintenance \u2014 Failure Concepts And Characteristics, Reliability, Failure' (tom104)
No unit-review line — the chapter plan calls none; the whole-chapter cadence
closes the registry's plan (the HSS RUN 11 precedent logged).

## THE CHAPTER ARC (one sentence per seat)
1.1 (tom101) mints the vocabulary the whole book speaks — link and resistant
     body, the three constrained motions, the pair families (lower/higher,
     self/force-closed), the kinematic chain and its counting relations
     (l = 2p − 4, j = (3l−4)/2), and the mobility engine itself: Kutzbach
     n = 3(l−1) − 2j − h with the structure/one-input/two-input/redundant
     census and Grubler's 3l − 2j − 4 = 0 — every read engine-computed;
1.2 (tom102) earns the four-bar family — the carried workshop chain
     (ground 150 / crank 60 / coupler 120 / rocker 100 mm), Grashof's
     s + l ≤ p + q read (210 ≤ 220, margin 10 mm), the inversion family
     census (which link grounded → crank-rocker / double-crank /
     double-rocker / triple-rocker), the beam-engine, locomotive-coupling
     and Watt-indicator structural roles, and the transmission angle at
     the two crank-collinear stations (μ reads 47.2214423° / 34.8316992°
     → the honest μ_min 34.8316992° < 40° verdict);
1.3 (tom103) opens the slider-crank — the carried engine register
     (r 50 mm, l 200 mm, λ 0.25), the exact piston law against its
     two-term approximation (the 90° read 56.3508 vs 56.25 mm, Δ 0.1008 mm
     — two roads agreeing at 0.18%), the stroke identity 2r = 100 mm EXACT,
     the four inversions with their mechanism names (pendulum pump,
     oscillating cylinder, Gnome rotary, the quick-return pair) and the
     DOF-invariance law, then the quick-return timing engine on OUR
     register (AC 240 / CB 90 / AP 600: α 135.9513743°, ratio 1.6480056,
     stroke 450 mm EXACT);
1.4 (tom104) closes the chapter on the machine in service — the planned
     registry title read honestly as the maintenance register: failure
     concepts and characteristics read through the PAIRS of 1.1 (turning
     pairs → bearing wear, sliding pairs → guide wear, higher pairs →
     contact fatigue), the reliability engine (exponential law, MTBF,
     availability, the bath-tub regimes) on the carried bearing register
     (λ = 2e−5 /h → MTBF 50,000 h, availability 0.9992006, the four-bearing
     series identity R⁴ = e^(−0.8) EXACT) — the vocabulary lesson that
     hands ch.2 (velocity analysis) its machines.

## THE CARRIED REGISTERS (OURS — every dimension authored for this book)
THE WORKSHOP FOUR-BAR: ground d = 150 mm; input crank a = 60 mm; coupler
     b = 120 mm; rocker c = 100 mm. s = 60, l = 150, p = 100, q = 120.
THE ENGINE SLIDER-CRANK: crank r = 50 mm; rod l = 200 mm; λ = r/l = 0.25.
THE QUICK-RETURN REGISTER: centres AC = 240 mm; crank CB = 90 mm; lever
     AP = 600 mm.
THE BEARING RELIABILITY REGISTER: failure rate λ = 2×10⁻⁵ per hour;
     MTTR = 40 h; a four-bearing series read.
THE SLIDING-PAIR WEAR REGISTER: guide wear rate 0.002 mm per 1,000 h;
     clearance limit 0.15 mm.

## WITNESS LEDGER (every number engine-pinned; pin_check_tm1.py)
C1 THE CHAIN RELATIONS + MOBILITY CENSUS (1.1):
   - binary four-loop: l 4, p 4, j 4 — l = 2p−4 holds, j = (3l−4)/2 = 4
     holds, n = 3(4−1) − 2×4 = 1 (all three roads agree: a 1-dof chain);
   - five-loop: l 5, p 5, j 5 — 5 < 6 fails the chain relation, n = 2
     (two inputs — the unconstrained-chain read);
   - the structure census (Kutzbach): (l 3, j 3) → 0; (l 5, j 6 equiv
     binary) → 0; (l 6, j 8 equiv) → −1 (redundant constraints);
   - the higher-pair reads: (l 3, j 2, h 1) → 1; (l 4, j 3, h 1) → 2;
   - Grubler identity: n = 1 ∧ h = 0 ⇒ 3l − 2j − 4 = 0; j = (3l−4)/2:
     l 4 → j 4; l 6 → j 7 (the six-bar seat, named for ch.2);
   - slider-crank: l 4, j 4 (three turning + one sliding lower pair) →
     n = 1; the DOF-INVARIANCE law: all four inversions carry n = 1
     (fixing a link changes the mechanism, never the count);
   - the carried workshop four-bar (150/60/120/100): n = 1.
C2 THE GRASHOF CENSUS (1.2), carried four-bar:
   - s + l = 60 + 150 = 210 ≤ p + q = 100 + 120 = 220 → GRASHOF, margin
     10 mm; s is the input crank → crank-rocker;
   - the inversion family census (RUN 37 correction — the family law reads
     the ADJACENCY of the shortest link to the fixed one; s = crank is
     ADJACENT to l = ground here, so fixing l IS the carried crank-rocker
     itself): ground = s (60) → double crank; ground = ground (150) →
     crank-rocker (the carried mechanism); ground = coupler (120) →
     crank-rocker; ground = rocker (100) → double rocker (the rotating-
     coupler class); a NON-Grashof variant (60/200/100/150: s + l = 260 >
     p + q = 250) → triple rocker at every ground choice (all four reads
     engine-computed; the RUN 36 table's two mislabeled entries caught at
     authoring time and re-seated, engine 72/72 GREEN on the adjacency law);
   - the transmission-angle stations: crank-ground collinear, g = d − a
     = 90: cos μ = (b² + c² − g²)/(2bc) → μ₁ 47.2214423°; g = d + a = 210:
     μ₂ line-angle 145.1683008° → the acute transmission read 34.8316992°;
     μ_min = 34.8316992° < 40° — the honest verdict the carried geometry
     FAILS the 40° guideline (a teaching moment, priced in prose).
C3 THE SLIDER-CRANK ENGINE (1.3), r 50, l 200, λ 0.25:
   - the exact piston law from inner dead centre:
     x(θ) = r(1 − cosθ) + l(1 − sqrt(1 − λ² sin²θ)):
     x(0°) 0; x(30°) 8.2673814 mm; x(45°) 17.7944641 mm; x(60°) 29.7437581 mm;
     x(90°) 56.3508327 mm; x(120°) 79.7437581 mm;
     x(180°) 100 mm;
   - the STROKE IDENTITY: x(180°) − x(0°) = 2r = 100 mm EXACT;
   - the two-roads read: the two-term approximation
     x ≈ r(1 − cosθ) + (rλ/4)(1 − cos 2θ) lands 56.25 mm at 90° vs the
     exact 56.3508 — Δ 0.1008 mm (0.18% of the 56.35 read, 0.10% of
     stroke);
   - the rod-angle amplitude: φ_max = asin(λ) = 14.4775°;
   - the inversion census: four inversions (fix frame → the engine; fix
     crank → Gnome rotary; fix rod → oscillating cylinder; fix cylinder →
     pendulum pump), every one n = 1 (invariance);
   - THE QUICK-RETURN ENGINE (our register AC 240, CB 90, AP 600):
     sin(90° − α/2) = CB/AC = 0.375 → 90° − α/2 = 22.0243128° → α =
     135.9513743°; time ratio = (360 − α)/α = 224.0486257/135.9513743 =
     1.6480056;
     stroke = 2·AP·(CB/AC) = 2×600×0.375 = 450 mm EXACT; the Whitworth
     cousin named (crank grounded, stroke 2·PD, the ratio α/β form).
C4 THE PAIR-FAILURE + RELIABILITY REGISTER (1.4):
   - the exponential law: R(t) = e^(−λt), λ = 2×10⁻⁵ /h;
     MTBF = 1/λ = 50,000 h EXACT;
   - R(10,000) = 0.8187308; R(20,000) = 0.6703200; R(50,000) = 0.3678794
     (the e⁻¹ station);
   - the four-bearing series identity: R_sys = R⁴ = e^(−4λt):
     at t = 10,000 h → e^(−0.8) = 0.4493290 EXACT (the two roads
     R⁴ vs e^(−4λt) agree to machine precision);
   - availability: A = MTBF/(MTBF + MTTR) = 50000/50040 = 0.9992006;
   - the sliding-pair wear-life read: 0.002 mm per 1,000 h against a
     0.15 mm clearance limit → life 75,000 h EXACT — the wear-out regime
     of the bath-tub curve priced in hours;
   - the bath-tub regimes named honestly as the qualitative frame (no
     invented constants: the three regimes carry the carried registers
     only).

## KEY CONTRACT (probed FREE — scripts/probe_tm1_keys.py)
Four keys tom101..tom104 probed vs the FRESH LIVE 765-distinct census +
the empty tm bank: pairwise spread ≥ 3, ≥ 4 distinct digits per key, zero
LIVE collisions; the probe maximizes min-spread. The seated contract rides
docs/research/tm-ch01-wip/seated_keys.json (the engine and the verifier
read it; the verifier re-checks the seating against the LIVE registry).

## FIGURE PLAN (per seat: ≥ 6 body figures + ≥ 2 solution figures)
1.1 pair families (the three constrained motions deck), link types, the
    l = 2p−4 counting diagram, the Kutzbach census ladder, lower-vs-higher
    contact deck, the chain→mechanism→machine ladder; solution figures: a
    joint-census diagram + a DOF-ladder bar read.
1.2 the carried four-bar labelled, the Grashof margin strip, the
    inversion family 4-panel, the transmission-angle stations (the two
    collinear triangles drawn to scale), the beam-engine structural role;
    solution figures: a Grashof-test deck + the μ_min triangle.
1.3 the engine slider-crank at three stations, the x(θ) curve to scale
    with the approximation overlaid, the four inversions 4-panel, the
    quick-return geometry with α marked, the Gnome rotary role;
    solution figures: the 90° two-roads deck + the timing-ratio arc.
1.4 the bath-tub curve to scale, the pair-failure map (which pair fails
    how), the R(t) exponential decay with the three stations, the series
    system deck, the wear-life bar; solution figures: the availability
    deck + the wear-limit ladder.
All figures code-computed SVG on the DLD slate (amendment 12a's
always-instrument for diagrams); badges/pills per amendment 16 (dark
digits ≥ 10.5 on light discs, computed pill widths, halo plates); caret
law (Unicode superscripts, carets only inside $...$); study-never-reproduce
absolute — every mechanism drawing is OUR OWN schematic, no book figure
reproduced, rasters NOT planned this chapter (all six+ figures per seat
are SVG-expressible diagrams).

## SEAT → SPEC → PART FILE MAP
spec-tom101.md → docs/research/tm-ch01-wip/part-tom101.ts → lessonTom101
  id 'tom-kinematic-pairs-and-chains'
spec-tom102.md → part-tom102.ts → lessonTom102  id 'tom-four-bar-family-grashof-law'
spec-tom103.md → part-tom103.ts → lessonTom103  id 'tom-slider-crank-inversions'
spec-tom104.md → part-tom104.ts → lessonTom104  id 'tom-maintenance-failure-reliability'
(ids verified unused across the live registry; kebab-case, stable.)
Prereq chain: tom101 ← nothing in-book (cross-refs engineering-mechanics
ch.6/9 in prose only); tom102 ← tom101; tom103 ← tom101; tom104 ← tom101.
Sources keys (minted): 'khurmi-gupta-theory-of-machines',
'rattan-theory-of-machines' (the second pole, named in the survey),
'nptel-iitkgp-kom', 'gate-2026-me-syllabus' (+ 'gate-pi-syllabus' on 1.4).
