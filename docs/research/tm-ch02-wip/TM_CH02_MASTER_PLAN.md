# TM_CH02_MASTER_PLAN.md — ENG RUN 38 verify-first bank
# theory-of-machines ch.2 'Velocity Analysis' — the whole-chapter swarm
# ground. 3 seats (the registry's planned ch.2 carries THREE lessons, read
# verbatim). BANKED BEFORE ANY PROSE (the bank-first law). Engine:
# scripts/pin_check_tm2.py — every witness number engine-computed at double
# precision, printed at the 7-decimal rounding, 110/110 ALL GREEN. Keys
# probed FREE by scripts/probe_tm2_keys.py vs the FRESH LIVE census
# (docs/research/tm-ch02-wip/quiz_census.json, dumped
# 2026-12-24T02:33:07Z, 1107 lessons, 773 distinct keys) + the tm bank
# (ch.1's four keys seated). Reference ground:
# docs/research/tm-ch02-wip/refs/REFERENCE_EXTRACT.md (the real book
# Khurmi & Gupta ch.6 'Velocity in Mechanisms (Instantaneous Centre
# Method)' + ch.7 'Relative Velocity Method' read from the downloaded
# working copy + METU OCW ME301 ch.4 + Wikipedia specific-speed/Pelton +
# Thermopedia — logged in SOURCE_LOG.md, key eng-tm-ch02-ground).

## THE REGISTRY ROSTER (book.ts planned ch.2 object, verbatim)
1. 'The Instantaneous-Centre Method'                        (tom201)
2. 'Velocity Images and Worked Mechanisms'                 (tom202)
3. 'Turbo Machinery \u2014 Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And' (tom203)
No unit-review line — the chapter plan calls none; the whole-chapter cadence
closes the registry's plan (the ch.1 precedent logged).

## THE CHAPTER ARC (one sentence per seat)
2.1 (tom201) earns the instantaneous-centre machinery — plane displacement
     as pure rotation about the virtual centre, the velocity read
     v = ω·(distance to I), the counting law N = n(n−1)/2, the three
     centre types (fixed / permanent / neither — primary vs secondary),
     the location rules (pin → the pin axis; rolling → the contact point;
     sliding → the common normal, the straight-slider case landing I14 AT
     INFINITY), Kennedy's three-centres-in-line theorem with the circle
     diagram pipeline, and the WORKED CARRIED READS: the workshop four-bar
     at θ = 60° (all six centres located, ω3 = 3.8430951 rad/s, ω4 =
     4.7249668 rad/s by THREE agreeing roads) and the engine slider-crank
     at θ = 60° (I14 at infinity, I13 on the vertical through the piston
     pin, vA = 0.9769086 m/s against the analytic road at machine
     precision);
2.2 (tom202) earns the relative-velocity method — no relative motion
     ALONG a link between its own points (vBA always ⟂ AB), the polygon
     pipeline from the pole, the MEHMKE VELOCITY IMAGE (the polygon
     triangle of a link's points similar to the link's own triangle at
     scale ω — three ratio reads landing on one number), the image
     division law for intermediate points (ac/ab = AC/AB), and the worked
     polygons for BOTH carried machines: the four-bar polygon (ω3 −3.8431
     / ω4 +4.7250 — the SAME numbers the IC method gave, the chapter's
     two-methods-one-answer witness), the coupler midpoint image (vE
     0.5854070 m/s, ratio 0.5 EXACT), the slider-crank polygon (rod −2.56
     rad/s, vA 0.9769086 m/s again) and the rod midpoint (vE 0.9547782
     m/s, ratio 0.5 EXACT);
2.3 (tom203) carries the method to the MACHINES the GATE register names —
     the velocity triangle at a turbine bucket as the relative-velocity
     polygon with the blade frame replacing the link frame: the PELTON
     wheel register (V1 47.5517167 m/s from H 120 m at Cv 0.98, u/V1 0.46,
     Vr1 25.6779270, the k-0.85 outlet triangle, η_h 0.9046912 against
     the ideal 0.9936, jet ratio 10.9864294, two jets, 319.5007293 kW),
     the KAPLAN register (Ns 537.2849659 in the 300-1200 band, Q
     94.3859252 m³/s, D 5.3491408 m, the inlet triangle at α 30°: Vw1
     8.6602540, Vr1 25.4454714, blade angle β1 11.3322821° — the twist
     story), and the RECIPROCATING-PUMP register that reuses the ch.1
     engine slider-crank AS the pump (bore 100 = stroke 100 = 2r EXACT,
     Q_th = ALN/60 0.5235988 L/s, Cd 0.97, slip 3% EXACT, the
     double-acting identity 2 − a/A = 1.99 EXACT, peak/mean piston speed
     π/2 EXACT) + the gear pump's displacement census (16 cm³/rev at 1450
     rpm → 23.2 L/min, η_vol 0.95) — the chapter's honest capstone: the
     same relative-velocity arithmetic, three machine costumes.

## THE CARRIED REGISTERS (OURS — the ch.1 registers reused per the book's
## continuity law; the new registers authored for this chapter)
THE WORKSHOP FOUR-BAR (from ch.1, at the NEW velocity station): ground
     AD = 150 mm; crank AB = 60 mm; coupler BC = 120 mm; rocker CD =
     100 mm; crank angle θ = 60° from AD; crank speed 120 rpm →
     ω2 = 12.5663706 rad/s.
THE ENGINE SLIDER-CRANK (from ch.1, at the NEW velocity station): r 50
     mm; l 200 mm; λ 0.25; θ = 60°; ω = 20 rad/s → vB = 1.0 m/s EXACT.
THE PELTON REGISTER (new): H 120 m; Cv 0.98; u/V1 = 0.46; k = 0.85;
     outlet deviation 15°; N 600 rpm; Q 0.15 m³/s per jet × 2 jets.
THE KAPLAN REGISTER (new): N 120 rpm; P 10,000 kW; H 12 m; η_o 0.90;
     Vf 5 m/s; boss ratio 0.4; guide-vane α 30°.
THE PUMP REGISTER (new): bore 100 mm; stroke 100 mm (the ch.1 stroke
     identity 2r EXACT); N 40 rpm; Cd 0.97; rod 10 mm; gear pump 16
     cm³/rev at 1450 rpm, η_vol 0.95.

## WITNESS LEDGER (every number engine-pinned; pin_check_tm2.py 110/110)
C1a THE IC CENSUS (2.1): N = n(n−1)/2 → n 3/4/6 gives 3/6/15; the
   four-bar's 6 centres = 4 primary (2 fixed I12/I14 + 2 permanent
   I23/I34) + 2 secondary (I13, I24).
C1b THE FOUR-BAR AT θ = 60°: B (30, 51.9615242); the configuration
   diagonal BD 130.7669683; C (140.1751063, 99.5161869) (upper assembly,
   closures re-verified 120/100 EXACT); I13 = line AB × line DC =
   (128.0957029, 221.8682657); I24 = line BC × line AD = (−90.3849660, 0)
   — BEHIND A, outside the drawing (a teaching moment); I13B
   196.1914059; I13C 122.9469120; I24A 90.3849660; I24D 240.3849660;
   vB = ω2·AB = 0.7539822 m/s; ω3 = vB/I13B = 3.8430951 rad/s; vC =
   ω3·I13C = 0.4724967 m/s; ω4 = vC/CD = 4.7249668 rad/s; the I24 ratio
   road: v(I24) = ω2·I24A = ω4·I24D = 1.1358110 m/s (machine precision
   AGREE) → ω4 = ω2·I24A/I24D = 4.7249668 (machine precision EQUAL).
C1c THE ENGINE SLIDER-CRANK AT θ = 60°, ω 20: B (25, 43.3012702); rod
   angle φ 12.5039166°; xA 220.2562419 mm; I13 = (220.2562419,
   381.4950017) on the crank line at the vertical through the piston pin;
   I13B 390.5124838; I13A 381.4950017; vB 1.0 m/s EXACT; vA = vB·I13A/
   I13B = 0.9769086 m/s; ω_rod = vB/I13B = 2.5607376 rad/s; the ANALYTIC
   road dx/dθ of the exact piston law × ω = 0.9769086 (machine precision
   AGREE — the two-roads witness).
C2a THE FOUR-BAR POLYGON + IMAGE (2.2): vB vector (−0.6529678,
   0.3769911); polygon solve ω3 −3.8430951 (clockwise), ω4 +4.7249668 —
   magnitude-EQUAL to the IC roads at machine precision; vC 0.4724967;
   |vC/B| = |ω3|·BC = 0.4611714; the MEHMKE image: |bc|/|BC| =
   |bo|/|BI13| = |co|/|CI13| = 3.8430951 (three reads, one number);
   coupler midpoint E: vE 0.5854070 m/s with the image ratio |vE−vB|/
   |vC−vB| = 0.5 EXACT.
C2b THE SLIDER-CRANK POLYGON + ROD IMAGE (2.2): vB vector (−0.8660254,
   0.5); rod polygon road ω −2.5607376 (clockwise; magnitude machine-
   EQUAL to the IC road); vA −0.9769086 (toward the inner dead centre;
   magnitude machine-EQUAL); rod midpoint E: vE −0.9214670x + 0.25y →
   |vE| 0.9547782 m/s; image ratio 0.5 EXACT.
C3a THE PELTON REGISTER (2.3): √(2gH) 48.5221599; V1 = 0.98× = 47.5517167;
   u = 0.46·V1 = 21.8737897; Vr1 = V1 − u = 25.6779270; Vr2 = 0.85·Vr1 =
   21.8262380; Vw2 = u − Vr2·cos15° = 0.7912627; η_h = 2u(V1−Vw2)/V1² =
   0.9046912; the ideal u-turn η = 4u(V1−u)/V1² = 0.9936 (the honest
   friction price 0.089); D = 60u/(πN) = 0.6962644 m; d_jet =
   √(4Q/πV1) = 0.0633749 m; jet ratio m = D/d = 10.9864294 (the
   efficient band); water power per jet 176.58 kW; shaft power both
   jets 319.5007293 kW (= η_h × 351.16).
C3b THE KAPLAN REGISTER (2.3): 12^1.25 = 22.3345166; Ns = N√P/H^1.25 =
   537.2849659 (in the 300-1200 propeller band); Q = P/(ρgHη_o) =
   94.3859252 m³/s; D = √(Q/((π/4)(1−boss²)Vf)) = 5.3491408 m; u_tip =
   πDN/60 = 33.6096431 m/s; the inlet triangle at α 30°: Vw1 = Vf/tan30
   = 8.6602540; Vr1 whirl = u − Vw1 = 24.9493891; Vr1 = 25.4454714;
   blade inlet angle β1 = asin(Vf/Vr1) = 11.3322821° (the blade-twist
   teaching read); Euler work u·Vw1 = 291.0680476 J/kg.
C3c THE PUMP REGISTER (2.3): A = (π/4)d² = 0.0078540 m²; stroke = 2r =
   100 mm EXACT (the ch.1 identity); Q_th = ALN/60 = 0.0005236 m³/s =
   0.5235988 L/s; Q_act = Cd·Q_th = 0.5078908 L/s; slip = 1 − Cd = 3%
   EXACT; rod area 0.0000785 m²; Q_th double-acting = (2A−a)LN/60 =
   1.0419616 L/s; the ratio 2 − a/A = 1.99 EXACT (the identity); pump
   crank ω 4.1887902 rad/s; v_piston(90°) = ωr = 0.2094395 m/s (the rod
   term is ZERO at 90° — the exact law re-read); mean piston speed 2LN/60
   = 0.1333333 m/s; peak/mean = π/2 EXACT (the SHM identity); the gear
   pump: Q_th = Vd·N/60 = 23.2 L/min; Q_act = 0.95× = 22.04 L/min; the
   volumetric loss 5% = the rotary cousin's "slip".

## KEY CONTRACT (probed FREE — scripts/probe_tm2_keys.py)
Three keys tom201..tom203 probed vs the FRESH LIVE 773-distinct census +
the tm bank: pairwise spread 4/5/3 (≥ 3), ≥ 4 distinct digits per key,
zero collisions vs the LIVE census; the recorded achievable optimum
min-spread vs LIVE is 1 (the LIVE-grown bank law, the RUN 31 record).
The seated contract rides docs/research/tm-ch02-wip/seated_keys.json (the
engine and the verifier read it; the verifier re-checks the seating
against the LIVE registry).

## FIGURE PLAN (per seat: ≥ 6 body figures + ≥ 2 solution figures)
2.1 the four-bar drawn to scale at θ = 60° with all six ICs located (the
   two Kennedy crossings marked), the N = n(n−1)/2 counting strip, the
   three centre types deck (fixed/permanent/neither), the location-rules
   deck (pin/rolling/sliding × 3 sliding cases incl. the infinity case),
   the Kennedy line proof deck, the slider-crank IC read with I14 at
   infinity and I13 on the vertical; solution figures: a circle-diagram
   deck + the I24 ratio-road strip.
2.2 the velocity polygon for the four-bar to scale (pole o, ob/oc/od),
   the vBA ⟂ AB principle deck, the Mehmke image triangle (polygon b,c,o
   ~ B,C,I13), the image-division read for the midpoint, the slider-crank
   polygon to scale, the rod midpoint image; solution figures: the
   two-methods-one-answer strip + the polygon-construction recipe.
2.3 the Pelton inlet triangle to scale (V1, u, Vr1), the Pelton outlet
   triangle with k and the 15° deviation, the η curve shape 4ρ(1−ρ) with
   the 0.46 register dot, the Kaplan inlet triangle at the tip (Vw1, Vf,
   Vr1, β1), the specific-speed census strip (Pelton < 60 / Francis
   60-400 / Kaplan 300-1200), the pump piston-discharge deck (the ch.1
   piston law re-costumed as instantaneous discharge); solution figures:
   the Pelton η-honesty strip + the pump slip ladder.
All figures code-computed SVG on the DLD slate (amendment 12a's
always-instrument for diagrams); badges/pills per amendment 16 (dark
digits ≥ 10.5 on light discs, computed pill widths, halo plates); caret
law (Unicode superscripts, carets only inside $...$); study-never-
reproduce absolute — every triangle and machine drawing is OUR OWN
schematic drawn from OUR registers, no book figure reproduced, rasters
NOT planned this chapter (all figures are SVG-expressible diagrams).

## SEAT → SPEC → PART FILE MAP
spec-tom201.md → docs/research/tm-ch02-wip/part-tom201.ts → lessonTom201
  id 'tom-instantaneous-centre-method'
spec-tom202.md → part-tom202.ts → lessonTom202  id 'tom-velocity-images-worked-mechanisms'
spec-tom203.md → part-tom203.ts → lessonTom203  id 'tom-turbo-machinery-pumps-pelton-kaplan'
(ids verified unused across the live registry; kebab-case, stable.)
Prereq chain: tom201 ← tom102 (the four-bar family; the ch.1 vocabulary);
tom202 ← tom201; tom203 ← tom202.
Sources keys (minted): 'khurmi-gupta-theory-of-machines-ch06-ch07',
'metu-ocw-me301-velocity', 'wikipedia-specific-speed-pelton',
'thermopedia-hydraulic-turbines', 'gate-2026-me-syllabus' (carried).
