# TM_CH03_MASTER_PLAN.md — ENG RUN 41 verify-first bank
# theory-of-machines ch.3 'Acceleration Analysis' — the whole-chapter swarm
# ground. 4 seats (the registry's planned ch.3 carries FOUR lessons, read
# verbatim). BANKED BEFORE ANY PROSE (the bank-first law). Engine:
# scripts/pin_check_tm3.py — every witness number computed from the raw
# registers at double precision (no rounded intermediates), printed at the
# 7-decimal rounding, 119/119 ALL GREEN incl. the machine-precision
# cross-road pins (polygon == Klein == exact analytic law).
# Keys probed FREE by scripts/probe_tm3_keys.py vs the FRESH LIVE census
# (docs/research/tm-ch03-wip/quiz_census.json, dumped 2026-12-25T02:13:46Z,
# 1119 lessons, 780 distinct keys) + the tm bank (ch.1's four + ch.2's
# three keys seated). Reference ground:
# docs/research/tm-ch03-wip/refs/REFERENCE_EXTRACT.md (the real book
# Khurmi & Gupta ch.8 'Acceleration in Mechanisms' + ch.15 arts 15.1-15.9
# 'Inertia Forces in Reciprocating Parts' incl. 15.5 Klein's Construction,
# read from the downloaded working copy + METU OCW ME301 ch.4 4-2-2 —
# logged in SOURCE_LOG.md, key eng-tm-ch03-ground).

## THE REGISTRY ROSTER (book.ts planned ch.3 object, verbatim)
1. 'Acceleration Polygons'                        (tom301)
2. 'The Coriolis Engine'                          (tom302)
3. 'Klein\u2019s Construction'                    (tom303)
4. 'Inertia Forces in Linkages: D\u2019Alembert'  (tom304)
No unit-review line — the chapter plan calls none; the whole-chapter cadence
closes the registry's plan (the ch.1/ch.2 precedent logged).

## THE CHAPTER ARC (one sentence per seat)
3.1 (tom301) earns the acceleration polygon — every point's acceleration
     splits into the radial component (ω²·r = v²/r, along the link) and
     the tangential component (α·r, across it); the o'-pipeline from the
     crank pin's known a = ω²·AB, the polygon closing on the rocker's
     path direction, the ACCELERATION IMAGE (the a'b'c' ~ ABC similarity
     one derivative above ch.2's velocity image), α read as a^t/length
     with honest speed-up/slow-down senses, and the WORKED CARRIED READS:
     the workshop four-bar at θ = 60° (aB 9.4748202, radials 1.7723256 /
     2.2325311, tangentials 6.3056089 / 9.1269719, α3 52.5467408 SLOWING
     and α4 91.2697195 SPEEDING, |aC| 9.396053, midpoint image |aE|
     8.8489296) and the engine slider-crank at θ = 60° (aB 20 EXACT, rod
     radial 1.3114754, tangential 17.4504693, α_rod 87.2523467, |aA|
     7.5022314 against the exact analytic law 7.5022314 — machine-EQUAL —
     and the approximate law 7.5 missing by 0.0022314);
3.2 (tom302) earns the Coriolis engine — the δt bookkeeping on a slider
     moving ALONG a rotating link: the tangential change-of-velocity
     ledger lands 2vω + rα, and the 2vω term — the CORIOLIS COMPONENT —
     is priced (magnitude 2ωv, direction = the relative velocity rotated
     90° in the sense of ω); it appears ONLY when the slide rides a
     rotating link (slotted lever, quick-return); the NEW quick-return
     register worked whole: crank 50 mm at 120 rpm, pivot 100 mm below
     the crank centre, θ = 60° (O2P 145.4656456 mm, the slide/perp split
     0.215968 / 0.5900356, ω_lever 4.0561851, a_Cor 1.7520125, the full
     inverted-slider polygon closed: relative-slide 5.0213123, lever
     tangential 4.4659466, α_lever 30.7010399, |aQ| 5.066807);
3.3 (tom303) earns Klein's construction — the velocity triangle OCM (OM ⟂
     stroke line meets PC produced at M; vP = ω·OM, vPC = ω·CM) and the
     acceleration quadrilateral CQNO (circle centre C radius CM ∩ circle
     PC-as-diameter at K, L; chord KL produced meets the stroke line at
     N and PC at Q; a^r = ω²·CQ, a^t = ω²·QN, aP = ω²·NO, aPC = ω²·CN)
     — every Klein length on the carried engine register computed from
     circle geometry at double precision and CROSS-CHECKED machine-equal
     against seat 3.1's polygon AND the exact analytic law (OM 48.8454297
     mm → vP 0.9769086 = ch.2's two roads; CM 25.607376 → vPC 0.5121475;
     CQ 3.2786885 → a^r 1.3114754; QN 43.6261734 → a^t 17.4504694; NO
     18.7555784 → aP 7.5022314 EXACT-equal; CN 43.7492034 → aPC
     17.4996814; the D-midpoint images OD1 47.7389105 → vD 0.9547782 =
     ch.2's rod-midpoint velocity, OD2 30.7796631 → aD 12.3118652 = the
     image road) — three roads, one answer, no separate diagram drawn;
3.4 (tom304) earns D'Alembert's dynamic Statics — the reversed effective
     force FI = −m·aG and torque TI = −IG·α (the imaginary force/couple
     that bring the accelerating body to equilibrium), the offset
     construction (a force at offset h ≡ force through G + couple F·h;
     the combined inertia effect carried by FI applied at h = TI/FI
     from G, ⟂ aG), the piston inertia on the carried engine (FI = m·aP:
     11.2533471 N at θ = 60°, the extremes 37.5 EXACT at IDC and 22.5
     reversed at ODC, the top-speed pose honest at 76.7209779° exact vs
     77.0121239° approximate), the turning-moment identity T = F_p·OM
     (0.5496746 N·m, two roads machine-equal — the power balance wearing
     Klein's OM), and the linkage capstone: the four-bar coupler's
     inertia (m 3 kg at the midpoint: FI3 26.5467888 N, TI3 0.6305609
     N·m, offset h 23.7528122 mm) and the engine rod's (m 2.5 kg: FI_rod
     30.7796631 N, TI_rod 0.8725235 N·m, h_rod 28.3474015 mm) — the
     chapter closes where balancing (ch.10) begins.

## THE CARRIED + NEW REGISTERS (OURS — the carried registers reused per
## the book's continuity law; the new register authored for this chapter)
THE WORKSHOP FOUR-BAR (carried, at the NEW acceleration station): ground
     AD = 150 mm; crank AB = 60 mm; coupler BC = 120 mm; rocker CD =
     100 mm; crank angle θ = 60° from AD; crank speed 120 rpm →
     ω2 = 12.5663706 rad/s. Velocity field recomputed from primitives in
     the engine (vB 0.7539822, vCB 0.4611714, vC 0.4724967, ω3
     3.8430951, ω4 4.7249668 — machine-equal to ch.2's seated values).
THE ENGINE SLIDER-CRANK (carried, at the NEW acceleration station): r 50
     mm; l 200 mm; λ 0.25; θ = 60°; ω = 20 rad/s → vB = 1.0 m/s EXACT.
THE QUICK-RETURN REGISTER (new): crank-and-slotted-lever — crank centre
     O1 at the origin, crank 50 mm at 120 rpm; slotted-lever pivot O2
     100 mm directly BELOW O1; crank pin P slides in the lever's slot;
     θ = 60° measured from the vertical O1O2 line; lever free to swing
     about O2, pin free to slide along the slot.
THE D'ALEMBERT MASSES (new, riding the carried machines): piston +
     reciprocating parts m_R = 1.5 kg; engine rod m = 2.5 kg with CG at
     its midpoint and I_G = 0.010 kg·m²; four-bar coupler m3 = 3 kg with
     CG at its midpoint E and I_G3 = 0.012 kg·m² (gas force zero at the
     worked pose — the honest inertia-only first model).

## WITNESS LEDGER (every number engine-pinned; pin_check_tm3.py 119/119)
C1a THE FOUR-BAR VELOCITY RE-DERIVE (3.1): vB 0.7539822; vCB 0.4611714;
   vC 0.4724967; ω3 3.8430951; ω4 4.7249668 (machine-equal to ch.2 — the
   continuity witness).
C1b THE FOUR-BAR ACCELERATION READS (3.1): aB = ω2²·AB = 9.4748202 m/s²
   (directed B→A); a^r_C/B = vCB²/BC = 1.7723256 (C→B); a^r_C/D =
   vC²/CD = 2.2325311 (C→D); tangentials by the 2×2 polygon solve:
   a^t_C/B = 6.3056089, a^t_C/D = 9.1269719 (magnitudes; the engine's
   signed components ride the pCB/pDC directions); α3 = 6.3056089/0.120
   = 52.5467408 rad/s² (the coupler SLOWING — a^t·v read −2.9079666);
   α4 = 9.1269719/0.100 = 91.2697195 rad/s² (the rocker SPEEDING UP —
   the read +4.3124639); |aC| 9.396053 (components −8.8634707,
   −3.1184451); the midpoint image |aE| 8.8489296 (−6.8004404,
   −5.6619401).
C2a THE SLIDER-CRANK POLYGON (3.1): aB = ω²·r = 20 m/s² EXACT (B→O);
   vAB 0.5121475; a^r_A/B = vAB²/l = 1.3114754 (A→B); a^t_A/B
   17.4504693; α_rod = 17.4504693/0.2 = 87.2523467 rad/s²; |aA|
   7.5022314 m/s²; |a_A/B| = √(1.3114754² + 17.4504693²) = 17.4996814;
   the rod midpoint |aD| 12.3118652 (−8.7511157, −8.660254); the piston
   SPEEDING UP at this pose (a·v read +7.3289943).
C2b THE ANALYTIC TWO-LAW COMPARISON (3.1): n = l/r = 4; the approximate
   law aP = ω²r(cos θ + cos 2θ/n) reads 7.5 m/s²; the exact
   differentiated law reads 7.5022314 — the miss 0.0022314 m/s² (0.03
   percent at this pose, n = 4); the exact zero-crossing (top speed)
   pose 76.7209779°.
C3a THE QUICK-RETURN GEOMETRY + VELOCITY SPLIT (3.2): P = (25,
   43.3012702) mm; O2P = 145.4656456 mm; vP = 0.6283185 m/s; the slide
   component v_slide = 0.215968 m/s (outward along the slot); the
   perpendicular component 0.5900356 m/s; ω_lever = 0.5900356/0.1454656
   = 4.0561851 rad/s.
C3b THE CORIOLIS READ + THE FULL POLYGON (3.2): a_Cor = 2·ω_L·v_slide =
   1.7520125 m/s² (direction by the 90°-in-ω-sense rule; the engine's
   vector components (−1.7259444, 0.3011042) in the register frame); aP
   = ω2²·crank = 7.8956835 (P→O1); a^r_Q/O2 = ω_L²·O2P = 2.3932936 (Q→
   O2); the polygon closes: relative-slide acceleration 5.0213123 (along
   the slot), lever tangential 4.4659466 (⟂ slot); α_lever =
   4.4659466/0.1454656 = 30.7010399 rad/s²; |aQ| 5.066807 (−4.810814,
   −1.5901579).
C4a THE KLEIN VELOCITY TRIANGLE (3.3): OM = 48.8454297 mm (M on the
   vertical through O where PC produced crosses it); CM = 25.607376 mm;
   vP = ω·OM = 0.9769086 m/s (machine-EQUAL to ch.1's analytic road AND
   ch.2's two graphical roads — the three-chapter witness); vPC =
   ω·CM = 0.5121475 m/s (machine-equal to the polygon road).
C4b THE KLEIN ACCELERATION QUADRILATERAL (3.3): CP = 200 mm EXACT (the
   l·1 read); circle-centre gap 100 mm; K = (33.6994498, 67.3856485), L
   = (22.7023942, 17.7971781) mm; N = (18.7555784, 0) on the stroke
   line; Q = (28.200922, 42.5914133) on PC; CQ = 3.2786885 mm; QN =
   43.6261734 mm; NO = 18.7555784 mm; CN = 43.7492034 mm. The ω²-scaled
   reads: a^r_CO = ω²·OC = 20 EXACT (matches the polygon's aB); a^r_PC =
   ω²·CQ = 1.3114754 (machine-equal to the polygon road); a^t_PC =
   ω²·QN = 17.4504694 (machine-equal); aP = ω²·NO = 7.5022314
   (machine-equal to the polygon AND the exact law — THREE ROADS, ONE
   ANSWER, the chapter's capstone witness); aPC = ω²·CN = 17.4996814
   (machine-equal to √(a^r² + a^t²)).
C4c THE KLEIN D-MIDPOINT IMAGES (3.3): D1 on CM at the 0.5 ratio → OD1 =
   47.7389105 mm → vD = ω·OD1 = 0.9547782 m/s (machine-equal to ch.2's
   rod-midpoint velocity — the cross-chapter witness); DD2 ∥ stroke
   line meets CN at D2 → OD2 = 30.7796631 mm → aD = ω²·OD2 = 12.3118652
   m/s² (machine-equal to the polygon image road).
C5a THE PISTON INERTIA (3.4): m_R 1.5 kg; FI = m_R·aP at θ = 60°:
   11.2533471 N exact-law (11.25 by the approximate law); the IDC
   extreme a = ω²r(1 + 1/n) = 25 m/s² EXACT → FI 37.5 N EXACT (the
   maximum, directed toward the crank); the ODC extreme a = ω²r(−1 +
   1/n) = −15 → FI 22.5 N reversed; the top-speed pose (aP = 0): exact
   76.7209779°, approximate law 77.0121239° (the approximate law
   misplaces it by 0.2911461° — the honest teaching note).
C5b THE TURNING-MOMENT IDENTITY (3.4): F_p = m_R·aP = 11.2533471 N (the
   inertia-only first model, gas zero at the pose); T = F_p·OM =
   11.2533471 × 0.0488454297 = 0.5496746 N·m, cross-checked by
   T = F_p·v_P/ω (machine-EQUAL — the instantaneous power balance
   wearing Klein's OM).
C5c THE LINKAGE INERTIA CAPSTONE (3.4): four-bar coupler (m3 3 kg, I_G3
   0.012, CG at the midpoint E riding C1's image read): FI3 = 3 ×
   8.8489296 = 26.5467888 N (at E, opposite aE); TI3 = 0.012 × 52.5467408
   = 0.6305609 N·m; the offset h = TI3/FI3 = 23.7528122 mm (⟂ aE). The
   engine rod (m 2.5 kg, I_G 0.010, CG at the midpoint D riding C2's
   image read): FI_rod = 2.5 × 12.3118652 = 30.7796631 N; TI_rod =
   0.010 × 87.2523467 = 0.8725235 N·m; h_rod = 28.3474015 mm (⟂ aD).

## KEY CONTRACT (probed FREE — scripts/probe_tm3_keys.py)
Four keys tom301..tom304 probed vs the FRESH LIVE 780-distinct census +
the tm bank: pairwise spread 4/4/4/5/4/4 (≥ 3), ≥ 4 distinct digits per
key, zero collisions vs the LIVE census; the recorded achievable optimum
min-spread vs LIVE is 1 (the LIVE-grown bank law, the RUN 31 record).
The seated contract rides docs/research/tm-ch03-wip/seated_keys.json:
tom301 [2,4,1,1,0]; tom302 [1,0,4,2,0]; tom303 [4,3,1,0,1]; tom304
[4,1,2,4,0]. (The engine and the verifier read it; the verifier re-checks
the seating against the LIVE registry.)

## FIGURE PLAN (per seat: ≥ 6 body figures + ≥ 2 solution figures)
3.1 the two-component anatomy of a_BA (radial ∥ link / tangential ⟂ link
   drawn on the four-bar's coupler), the polygon pipeline stages (the
   o' seed, the radial laid, the tangential sweep, the closure), the
   four-bar acceleration polygon drawn to scale at θ = 60° with all six
   labelled components, the acceleration-image triangle read (a'b'c' ~
   ABC with the midpoint division), the slider-crank polygon to scale,
   the two-law comparison strip (approximate 7.5 vs exact 7.5022314 with
   the miss marked); solution figures: the radial-seed recipe strip +
   the sense-check deck (speeding up vs slowing from the a^t·v dot).
3.2 the δt bookkeeping figure (the slider's velocity triangle at t and
   t+δt with the radial/tangential change components named), the 2ωv
   anatomy (where each factor lives: ω rotates the direction, v grows
   the peripheral speed), the four-case direction-rule deck (rotate the
   relative velocity 90° in the sense of ω: both senses × inward/outward
   slide), the quick-return register drawn to scale at θ = 60° (crank,
   slot line O2P, the velocity split along/perp), the Coriolis-vector
   overlay on the register (a_Cor ⟂ slot at P), the full acceleration
   polygon to scale (aP seed → a^r_Q/O2 → unknowns closed by the
   Coriolis side); solution figures: the when-does-it-appear census
   strip + the polygon-with-Coriolis recipe.
3.3 the Klein velocity triangle OCM drawn on the engine configuration
   (OM ⟂ stroke, PC produced, the similarity note), the two-circle
   construction at the heart of the acceleration diagram (circle C-CM +
   circle PC-diameter, the K/L intersections), the full CQNO quadrilateral
   to scale with N, Q named and the ω²-scaling table, the D-midpoint
   image construction (OD1/OD2), the three-roads-one-answer strip (polygon
   = Klein = exact law at 7.5022314), the N-side sign deck (N left/right
   of O ↔ accelerate/retard at the poses); solution figures: the
   construction recipe (five moves) + the OM identity strip (T = F_p·OM
   preview).
3.4 the D'Alembert free-body idea (the block with F − m·a declared
   balanced), the offset inertia-force construction (FI at G + the
   couple F·h → the offset application point h = TI/FI), the piston
   inertia extremes strip (IDC 37.5 N / top-speed zero at 76.72° / ODC
   22.5 reversed — the ω²r(1+1/n) anatomy), the engine register with
   FI_piston and the rod's offset inertia drawn at θ = 60°, the T =
   F_p·OM identity figure (Klein's OM carrying the moment arm), the
   four-bar coupler inertia read (FI3 at E, the offset point marked);
   solution figures: the D'Alembert procedure checklist + the
   balancing-preview strip.
All figures code-computed SVG on the DLD slate (amendment 12a's
always-instrument for diagrams); badges/pills per amendment 16 (dark
digits ≥ 10.5 on light discs, computed pill widths, halo plates); caret
law (Unicode superscripts, carets only inside $...$); study-never-
reproduce absolute — every construction and machine drawing is OUR OWN
schematic drawn from OUR registers, no book figure reproduced, rasters
NOT planned this chapter (all figures are SVG-expressible diagrams).

## SEAT → SPEC → PART FILE MAP
spec-tom301.md → docs/research/tm-ch03-wip/part-tom301.ts → lessonTom301
  id 'tom-acceleration-polygons'
spec-tom302.md → part-tom302.ts → lessonTom302  id 'tom-coriolis-engine'
spec-tom303.md → part-tom303.ts → lessonTom303  id 'tom-kleins-construction'
spec-tom304.md → part-tom304.ts → lessonTom304  id 'tom-inertia-forces-dalembert'
(ids verified unused across the live registry; kebab-case, stable.)
Prereq chain: tom301 ← tom-velocity-images-worked-mechanisms (ch.2's
polygon vocabulary); tom302 ← tom301; tom303 ← tom301; tom304 ← tom303.
Sources keys (minted): 'khurmi-gupta-theory-of-machines-ch08-ch15',
'metu-ocw-me301-acceleration', 'gate-2026-me-syllabus' (carried).
