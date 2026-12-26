# SPEC tom501 — seat 5.1 'The Law of Gearing and the Involute'
# slug: tom-gearing-law-involute | id: tom501 | quiz key [0,2,4,3,3]
# Every number below is ENGINE TRUTH from scripts/pin_check_tm5.py (77
# checks, 0 FAILURES) — never recompute in prose, never round differently.
# Palette/font family: per-seat c501/f501 (the ch.4 helper-family pattern).
# Word floor 6000 counted. Figures: 6 body + 2 solution, all code-computed
# SVG in the design system (no rasters; labels plain text, powers as
# Unicode superscripts, math in $...$ KaTeX spans only).

## THE REGISTER (SPUR-PAIR, OUR OWN — carries ω = 20 rad s⁻¹)
pinion 20 teeth @ ω₁ = 20 rad s⁻¹ (190.986 rpm); wheel 40 teeth; ω₂ = 10 rad s⁻¹ (95.493 rpm);
module m = 5 mm; φ = 20°; r = 50, R = 100, a = 150 mm; rb = 46.985, Rb = 93.969 mm;
20° full-depth: addendum 1m = 5, dedendum 1.25m = 6.25; addendum circles 55/105; roots 43.75/93.75;
p = πm = 15.708 mm; tooth thickness 7.854 mm; pb = πm·cosφ = 14.761 mm; v = ω₁·r = 1.0 m/s;
inv 20° = tan φ − φ = 0.014904 rad; inv 14.5° = 0.005545 rad;
line of action NM = a·sinφ = 51.303 mm; PN = R·sinφ = 34.202 mm; PM = r·sinφ = 17.101 mm;
VR from base radii insensitive to centre distance (6% stretch identity green).

## NARRATIVE ARC (8-10 blocks + lead)
1. LEAD: the friction-wheel failure — smooth discs slip exactly when the
   load bites; teeth convert the friction drive into a positive drive.
   The chapter's promise: the one profile family that keeps the ratio
   honest at every instant — the involute.
2. THE LAW OF GEARING: ω₁/ω₂ must stay CONSTANT through the mesh (not on
   average — instant by instant). Geometric form: the common normal at the
   contact point must pass through the pitch point P (the fixed crossing of
   the line of centres). Why: the contact point velocity components along
   the normal must agree (no penetration/no separation), and that
   constraint forces r·ω projected through P. Conjugate profiles: infinitely
   many profile pairs satisfy the law; practice keeps two (cycloidal,
   involute).
3. THE PITCH-POINT PROOF, PRICED: with our register, a 2:1 ratio needs
   r/R = t/T = 1/2 — the pitch circles roll without slip: v = ω₁·r =
   20×0.05 = 1.0 m/s exactly = ω₂·R. Sliding enters between the pitch
   point and the tips: vs = (ω₁+ω₂)·QP = 30·QP — zero at P, linear
   outward, 0.379 m/s at the approach tip, 0.344 m/s at the recess tip
   (all engine numbers).
4. THE INVOLUTE CONSTRUCTION: the taut string unwinding from the base
   circle. Base circle rb = r·cosφ = 46.985 mm (the string's reel).
   Trace points: roll angle θ vs unwrap length rb·θ — compute the actual
   (x, y) coordinates in the figure generator (parametric involute, drawn
   to scale for rb = 46.985). The involute function inv α = tan α − α
   (radians): our 20° gives 0.014904, 14½° gives 0.005545 — the bookkeeping
   dollar of profile geometry.
5. THE LINE OF ACTION: the common tangent to BOTH base circles; it crosses
   the line of centres at P; length NM = a·sinφ = 51.303 mm split
   PN = 34.202 (wheel side) / PM = 17.101 (pinion side); identity NM =
   PN+PM green. The pressure angle is FIXED for the pair: the normal at
   every contact point IS this line — the involute's signature. Drive
   force rides this line: a constant-direction thrust (the bearing-load
   gift of the involute).
6. THE CENTRE-DISTANCE GIFT (12.12's law): stretch the centre distance 6%
   and the ratio still reads exactly 2.0 — VR rides the BASE radii
   rb/Rb (engine identity). The pressure angle shifts, the working
   geometry shifts, the ratio does not. (Cycloidal teeth cannot say this.)
7. WHY THE INVOLUTE WON: one cutter per module+φ cuts every tooth count;
   straight-flank rack cutting; centre-distance tolerance free; the
   constant pressure direction. The cycloidal counterpoint: convex-vs-
   concave contact (lower Hertz stress) and small tooth counts — clocks
   keep it. The law both satisfy: common normal through P.
8. THE SLIDING PRICE: vs = 30·QP linear law drawn; the sliding is why
   lubrication rides the mesh; the pitch point is the only pure-roll
   instant.
9. OBJECTIVES + TERMS recap (law of gearing, conjugate, pitch point, base
   circle, involute, line of action, pressure angle, inv function).

## FIGURES (6 body + 2 solution, code-computed SVG; computed coordinates!)
- f1 "friction wheels vs teeth": two smooth discs slipping (load arrow) vs
  the same discs toothed — the positive drive.
- f2 "the law of gearing": two pitch circles rolling, contact point Q with
  the common normal through P (obeying) and a second Q′ where the normal
  misses P (the law broken — ratio wobbles). Computed geometry.
- f3 "the involute construction": base circle rb = 46.985 (scaled), the
  taut string at several roll angles, the traced involute from computed
  parametric points (x = rb(sinθ−θcosθ), y = rb(cosθ+θsinθ) transformed to
  canvas).
- f4 "the line of action": both base circles, the common tangent, PN/PM
  segments labelled with the engine lengths, φ marked.
- f5 "inv α bookkeeping": the inv function curve α → tanα − α computed,
  our 20° point 0.014904 and 14½° 0.005545 marked.
- f6 "centre-distance insensitivity": the pair at a = 150 vs a = 159 (6%)
  — the ratio readout 2.000 stays, φ shifts (draw both lines of action).
- s1 (solution fig, L3 exercise): the sliding-velocity line vs = 30·QP
  from QP = −17.101 to +12.646 with the zero at P marked (mm→m/s scale).
- s2 (solution fig, L5/L6 exercise): the base-ratio proof diagram — both
  stretched base circles with rb/Rb = 46.985/93.969 unchanged radii.

## EXERCISES (15, L1..L6 census 3/3/3/3/2/1; steps-array solutions)
L1 recall (law of gearing statement; conjugate definition; base-circle
string law). L2 read-the-register (rb from r·cosφ; pb from πm·cosφ; NM
from a·sinφ). L3 the sliding-velocity law (vs at QP = 8 mm → 0.240 m/s;
linearity). L4 inv-function arithmetic (inv 20° + why radians; inv 14½°
smaller — thinner/flatter profile obliquity). L5 the centre-distance
proof (why rb/Rb fixes VR; the 6% stretch). L6 capstone: derive v = 1.0
m/s both wheels and the torque-ratio consequence T₂/T₁ = 2 at constant
power (lossless). Solution figures s1 on the L3 flagship, s2 on L5/L6.

## QUIZ (5 items, key [0,2,4,3,3], explains ≥ 60 chars)
Item keys land exactly: [0,2,4,3,3]. Cover: the law's geometric form, the
base-circle/unwinding definition, line-of-action identity, the
centre-distance law, the sliding-velocity zero point.

## SOURCES ARRAY (minted keys)
khurmi-gupta-theory-of-machines-ch12 (real book, 14e, ch.12 pp. 382+,
read 2026-12-26, study-never-reproduce) / khk-involute-gear-reference
(live-fetched 2026-12-26) / wikipedia-involute-gear (live-fetched
2026-12-26) / gate-2026-me-syllabus (the gearing line). Engine:
scripts/pin_check_tm5.py; SOURCE_LOG key eng-tm-ch05-ground.
