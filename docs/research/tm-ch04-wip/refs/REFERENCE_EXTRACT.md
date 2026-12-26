# TM_CH04 REFERENCE EXTRACT — ENG RUN 44 (2026-12-26, the 07:35 IST fire)
# Theory of Machines ch.4 'Cams and Followers' — the v9.2 amendment-9
# multi-book reference ground, banked BEFORE any prose (the bank-first law).
# Study-never-reproduce absolute: everything below is OUR OWN paraphrase of
# concepts/structures read for verification — no figure, example text,
# roster or number list is copied from any source; every number the lessons
# carry is engine-computed in scripts/pin_check_tm4.py from OUR OWN new
# VALVE-CAM register (designed for this chapter; it carries the book's
# continuity ω = 20 rad s⁻¹ from the engine slider-crank).

## REF 1 — THE REAL BOOK (primary): Khurmi & Gupta, `Theory of Machines`
(R.S. Khurmi & J.K. Gupta, 14th ed., S. Chand; the downloaded working copy
`khurmi-tom.pdf` in this refs/ dir — 17,852,376 bytes, byte-size-identical
to the RUN 38/41 working copies, ch.20 'Cams' printed pp. 775+ read this
pass; delete at unit completion per the standing step-(2d) law). Structure
read (our paraphrase of the arc):
- 20.1-20.2 follower classification: by CONTACT (knife-edge — cheapest,
  highest wear, never lubricated properly; roller — the standard, rolling
  contact, side-thrust moderate; flat-faced/mushroom — the side-thrust
  minimized, needs a bigger cam, the automobile-valve standard;
  spherical-faced — the flat-face compromise), by MOTION (reciprocating/
  translating vs oscillating), by PATH (radial — the axis passes through
  or offset from the cam centre).
- 20.3 cam classification: radial/plate cams, wedge cams, cylindrical
  cams; the radial plate cam is this chapter's register.
- 20.4 TERMS (the nomenclature register, read verbatim-for-structure):
  base circle (the smallest circle to the cam profile), trace point (the
  roller CENTRE for a roller follower), pitch curve (the trace point's
  locus), prime circle (the smallest circle to the PITCH curve), pressure
  angle (the angle between the direction of follower motion and a normal
  to the pitch curve — too large jams a reciprocating follower in its
  bearings), pitch point (the pitch-curve point of maximum pressure
  angle), pitch circle (through the pitch point), stroke.
- 20.5-20.9 THE MOTION LAWS: uniform velocity (the raw law carries
  infinite acceleration jumps at the leg ends — the modified constant-
  velocity with ramped ends is the practical form), SHM (the projecting
  circle construction; v_max = πωS/(2θ_o), a_max = π²ω²S/(2θ_o²)),
  uniform acceleration-retardation (v_max = 2ωS/θ_o, a_max = 4ω²S/θ_o²),
  cycloidal (the rolling-circle locus; v_max = 2ωS/θ_o, a_max =
  2πω²S/θ_o², ZERO acceleration at both ends). Their worked-example
  STRUCTURE read (rise/dwell/return/dwell programs, outstroke/return
  spans priced separately) — their numbers are theirs; ours ride the
  VALVE-CAM register in pin_check_tm4.py.
- 20.10 the profile construction: base circle first, the follower axis
  (central or offset — the offset circle drawn at radius e), the
  angular divisions marked on the cam, the displacement stations
  transferred ALONG THE ROTATED AXIS (the inversion), the roller
  positions drawn, the profile through them tangent to every roller.
  Their knife-edge/roller/offset/flat-face worked structures read for
  construction order only.
- The exercises census (question archetypes): draw-the-profile programs,
  the max-velocity/max-acceleration pricing, the terms quiz — the
  archetypes our exercise decks re-create with OUR registers.

## REF 2 (INTERNET, real course): METU OCW ME301 ch.8 8-4a 'Determination
of Cam Size', https://ocw.metu.edu.tr/pluginfile.php/6886/mod_resource/
content/1/ch8/8-4a.htm — live-fetched 2026-12-26: the velocity-triangle
pressure-angle derivation for a radial cam with translating roller
follower (vB3 = ds/dt along the axis, vB2 = rω ⟂ OB with r = s + rb + rr
the roller-centre distance; the follower velocity = the component of the
cam-surface velocity along the axis), the OFFSET form tan α =
(ds/dθ − e)/√(r² − (ds/dθ − e)²) naming the offset's role, the radius-
of-curvature conditions (pitch curve ρ = (r²+r′²)^1.5/(r²+2r′²−r·r″);
flat-face ρ = r + s″), the undercutting condition ρ < rr with the
mitigations named (smaller roller — contact-stress limited; larger cam;
internal cam), and their worked sizing example structure (cycloidal rise,
α_max limit, the required base circle back-solved — read for STRUCTURE;
our sizing lever is engine-computed on OUR register).

## REF 3 (INTERNET, open-web formula corroboration): the cam-design
formula pages live-read 2026-12-26 — (a) the 3dmechanism cam-calculator
page (tan φ = (ds/dθ)/(Rp + s) for the radial inline follower; the pitch
curvature formula; 'a bigger base circle lowers the pressure angle'), (b)
the mechsimulator cam-follower design guide (the tan α = (ds/dθ)/(r₀ + s)
family and the PRACTICE LIMITS: α ≤ 30° translating roller followers, ≤
35° beyond) — both corroborate the analytic laws the engine verifies
two-roads; no number of theirs enters the book.

## REF 4 (EXAM REGISTER, carried): GATE 2026 ME Section 2 'Theory of
Machines' line (live-confirmed x4 at RUN 36) — the 'cams' line inside the
kinematics/dynamics arc names this chapter's register; the no-duplication
contract read against engineering-mechanics (COMPLETE: owns the bare
kinematics; cams are TM-native) and machine-design (PLANNED: owns the
follower SPRING design and the cam-shaft as a loaded shaft; this chapter
stops at kinematics + the pressure-angle/undercutting geometry).

## THE THREE SEATS THE GROUND SHAPES
4.1 (tom401) Displacement Diagrams and Their Prices — Khurmi 20.5-20.9
    law structure + the price ledger on the SAME leg (the engine's C1);
    the carried program assembled.
4.2 (tom402) Constructing the Cam Profile — Khurmi 20.4 terms + 20.10
    construction order; the inversion, the pitch curve, the roller
    envelope on the VALVE-CAM register (the engine's C2).
4.3 (tom403) Pressure Angle and Undercutting — Khurmi 20.4 pressure-angle
    definition + METU 8-4a sizing/curvature structure; the α census, the
    base-circle and offset levers, the ρ census and the stressed
    undercutter (the engine's C3).
All lesson numbers engine-computed in scripts/pin_check_tm4.py from OUR
OWN register; study-never-reproduce absolute; no figure, example text or
number list copied from any source.
