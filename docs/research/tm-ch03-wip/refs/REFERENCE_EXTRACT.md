# TM_CH03 REFERENCE EXTRACT — ENG RUN 41 (2026-12-25, the 07:35 IST fire)
# Theory of Machines ch.3 'Acceleration Analysis' — the v9.2 amendment-9
# multi-book reference ground, banked BEFORE any prose (the bank-first law).
# Study-never-reproduce absolute: everything below is OUR OWN paraphrase of
# concepts/structures read for verification — no figure, example text,
# roster or number list is copied from any source; every number the lessons
# carry is engine-computed in scripts/pin_check_tm3.py from OUR OWN carried
# registers (the ch.1/ch.2 carried workshop four-bar + engine slider-crank
# are REUSED per the book's continuity law; the NEW registers are ours alone).

## REF 1 — THE REAL BOOK (primary): Khurmi & Gupta, `Theory of Machines`
(R.S. Khurmi & J.K. Gupta, 14th ed., S. Chand; the downloaded working copy
`khurmi-tom.pdf` in this refs/ dir — 17,852,376 bytes, byte-size-identical to
the RUN 38 working copy, ch.8 'Acceleration in Mechanisms' printed pp. 174+
+ ch.15 'Inertia Forces in Reciprocating Parts' arts 15.1-15.9, read this
pass; delete at unit completion per the standing step-(2d) law). Structure
read (our paraphrase of the arc):

### ch.8 — the acceleration register (grounds seats 3.1 + 3.2)
- 8.1-8.2 acceleration diagram for a link: A, B on a rigid link, B moving
  wrt A at ω with angular acceleration α. The two components of a_BA:
  RADIAL (centripetal) a_BA^r = ω²·AB = v_BA²/AB, acting PARALLEL TO THE
  LINK (⟂ to v_BA); TANGENTIAL a_BA^t = α·AB, acting PERPENDICULAR TO THE
  LINK (parallel to v_BA). Construction: from b' lay b'x ∥ BA for the
  radial, from x lay xa' ⟂ BA for the tangential; b'a' is the total a_BA —
  the ACCELERATION IMAGE of the link. A point moving with constant ω has
  NO tangential component; a point moving along a straight line has NO
  radial component (the two scoping notes we adopt).
- 8.3 acceleration of a point on a link: the o' pipeline — o'a' ∥ a_A,
  then the two components of a_BA, the o'b' line ∥ path of B closes the
  polygon; α_AB = a_BA^t / AB. The image triangle a'b'c' ~ ABC for any
  third point C (the ACCELERATION IMAGE — the ch.2 velocity-image idea at
  one derivative higher; the same ratio law a'image/image = scale).
- 8.4 acceleration in the slider crank: a_B = ω²·OB (radial, B→O, no
  tangential for uniform ω); a_AB^r = v_AB²/BA ∥ rod; a_AB^t unknown ⟂
  rod; o'a' ∥ stroke line closes. a^t/AB = α_AB (sense read from the
  polygon). Worked archetypes read for STRUCTURE only (crank+rod+30/45°
  poses, velocity diagram first, radial components computed, polygon
  closes, midpoint by image division; their numbers are theirs — ours
  ride our carried register in pin_check_tm3.py).
- 8.5 Coriolis component: when a point slides along a ROTATING link
  (quick-return, slotted-lever), the relative-velocity DIRECTION rotates.
  The δt bookkeeping on slider B (along link OA at radius r, link at ω):
  radial component a^r = dv/dt − ω²r (the −ω²r centripetal of the
  coincident point), tangential a^t = 2vω + rα — the 2vω term is the
  CORIOLIS COMPONENT: it arises because (i) the direction of the
  relative velocity v rotates with the link and (ii) the peripheral
  velocity ωr grows as the slider moves out (both change-velocity terms
  appear in the tangential bookkeeping). Magnitude 2ωv; direction: rotate
  the relative-velocity vector v by 90° in the SENSE OF ω (their fig. 8.26
  four-case rule, ours re-drawn). Their quick-return worked structure read
  (velocity diagram first: the pin's velocity splits along/perpendicular
  to the slot; then the acceleration polygon carries the extra 2ωv side).

### ch.15 — the Klein + D'Alembert register (grounds seats 3.3 + 3.4)
- 15.1-15.2 inertia force FI = −m·a (imaginary force, numerically equal to
  the accelerating force, opposite in direction — brings the body to
  equilibrium); inertia torque analogous. 15.2 the resultant-effect
  machinery: a force F at offset h from G ≡ force F through G + couple
  F·h — the bookkeeping the general linkage force analysis rides.
- 15.5 KLEIN'S CONSTRUCTION (velocity and acceleration read DIRECTLY on
  the configuration diagram, no separate polygon): crank OC, rod CP,
  stroke line PO, crank at θ, uniform ω.
  * Velocity diagram = triangle OCM: draw OM ⟂ OP (vertical through O)
    meeting PC PRODUCED at M. Triangle OCM ~ the velocity triangle
    revolved 90°: v_CO = ω·OC, v_PO = ω·OM, v_PC = ω·CM.
  * Acceleration diagram = quadrilateral CQNO: (1) circle centre C radius
    CM; (2) circle with PC as diameter — they meet at K and L; (3) join
    KL, PRODUCE it to meet PO at N; KL meets PC at Q. Quadrilateral CQNO
    ~ the acceleration quadrilateral o'c'xp' with ratio ω²:
    a_CO^r = ω²·OC; a_PC^r = ω²·CQ; a_PC^t = ω²·QN; a_PO = ω²·NO;
    a_PC = ω²·CN.
  * Point D on the rod: velocity v_D = ω·OD1 with D1 on CM (CD1/CM =
    CD/CP); acceleration a_D = ω²·OD2 with DD2 ∥ PO meeting CN at D2.
  * Their honest notes (adopted): N to the RIGHT of O ⇒ piston
    DECELERATING; a_P = 0 (v_P max) when N coincides with O — crank-rod
    angle slightly under 90°, practical assumption crank ⟂ rod; no simple
    graphical construction for that exact pose.
- 15.4-15.9 the analytic companion laws (derived via x(θ) = r(1−cos θ) +
  l(1−cos φ)): v_P = ω·r(sin θ + sin 2θ/(2n)); a_P = ω²·r(cos θ +
  cos 2θ/n) with n = l/r (the approximate law — the exact differentiated
  law carries the small λ³ correction we compute honestly in the engine);
  sin φ = sin θ/n; ω_PC = ω·cos θ/(n·cos φ). These are the two-roads
  witnesses for the polygon and Klein reads.

## REF 2 (INTERNET, real course): METU OCW ME301 ch.4 4-2-2 'Velocity and
Acceleration Analysis of Mechanisms-2', https://ocw.metu.edu.tr/pluginfile.php/5791/mod_resource/content/10/ch4/4-2-2.htm
— live-fetched 2026-12-25: the acceleration loop equation for the four-bar
(second derivative of the position vector; unknowns isolated one per side),
the acceleration-polygon construction for the INVERTED slider-crank
(slotted-lever) with the Coriolis slot named explicitly:
at_A4 + an_A4 = at_A3 + an_A3 + ac_A4/3 + at_A4/3 — one unknown magnitude
per side; the Coriolis component ac = 2·ω·V with direction = rotate the
relative velocity V by 90° in the sense of ω; the normal components an =
ω²·(distance to the pivot) aimed AT the pivots. (The direct successor of
the 4-2-1 page read at ch.2.)

## REF 3 (INTERNET, canonical reference set): carried from the book's
research phase — GATE 2026 ME Section 2 'Theory of Machines' line
(live-confirmed x4 at RUN 36; the 'displacement, velocity and acceleration
analysis of plane mechanisms; dynamic analysis of linkages' line names this
chapter's arc); the no-duplication contract read against engineering-
mechanics (COMPLETE: owns the bare ω/α kinematics theorems and particle
Coriolis on the rotating frame) — TM ch.3 reads the CORIOLIS COMPONENT AS
THE MECHANISM SLIDE-ALONG-ROTATING-LINK term and the D'ALEMBERT linkage
force bookkeeping, both mechanism-native, no duplication.

## THE FOUR SEATS THE GROUND SHAPES
3.1 (tom301) Acceleration Polygons — Khurmi 8.2-8.4 structure + METU four-
    bar loop equation; the carried registers at the acceleration station;
    the acceleration image; α extraction; the analytic two-roads witness.
3.2 (tom302) The Coriolis Engine — Khurmi 8.5's δt bookkeeping + METU's
    inverted-slider polygon; a NEW quick-return register computed whole.
3.3 (tom303) Klein's Construction — Khurmi 15.5 whole (velocity triangle
    OCM + acceleration quadrilateral CQNO) on the carried engine register;
    every Klein length circle-intersection computed at double precision.
3.4 (tom304) Inertia Forces in Linkages: D'Alembert — Khurmi 15.1-15.2 +
    the analytic companion laws; the offset inertia-force machinery; the
    piston-inertia and turning-moment reads leading into balancing.
All lesson numbers engine-computed in scripts/pin_check_tm3.py from OUR
OWN registers; study-never-reproduce absolute; no figure, example text or
number list copied from any source.
