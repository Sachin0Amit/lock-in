# TM_CH01 REFERENCE EXTRACT — ENG RUN 36 (2026-12-23, the 13:35 IST fire)
# Theory of Machines ch.1 'Mechanisms and Inversion' — the v9.2 amendment-9
# multi-book reference ground, banked BEFORE any prose (the bank-first law).
# Study-never-reproduce absolute: everything below is OUR OWN paraphrase of
# concepts/structures read for verification — no figure, example text,
# roster or number list is copied from any source; every number the lessons
# carry is engine-computed in scripts/pin_check_tm1.py from OUR OWN carried
# registers, and the worked-example dimensions are ours (never the books').

## REF 1 — THE REAL BOOK (primary): Khurmi & Gupta, `Theory of Machines`
(R.S. Khurmi & J.K. Gupta, Eurasia/S.Chand multi-edition standard; the
downloaded PDF ch.5 'Simple Mechanisms' read this pass, pp. 93-112 area).
Chapter structure read (our paraphrase of the arc):
- Kinematic link/element: each machine part that moves relative to another;
  a link may be several parts fastened rigid (their steam-engine example
  bundles piston+piston-rod+crosshead as one link); a link need not be rigid
  but must be a RESISTANT body (transmits required forces with negligible
  deformation). Two characteristics: relative motion + resistant body.
- Three link types: rigid / flexible (belts, ropes, chains — tension-only)
  / fluid (liquid links, hydraulic jacks, presses).
- Kinematic pair = two links in contact with completely or successfully
  constrained relative motion. Three constrained-motion classes:
  completely constrained (square bar in square hole; shaft with collars in
  circular hole — direction fixed regardless of force direction);
  incompletely constrained (plain shaft in circular hole — may turn OR
  slide); successfully constrained (shaft in footstep bearing kept down by
  load; spring-loaded valve — restraint completed by an outside means).
- Pair classification axes: (a) by relative motion: sliding, turning,
  rolling, screw, spherical; (b) by contact: LOWER pairs (surface contact —
  sliding/turning/screw) vs HIGHER pairs (point/line contact, partly
  turning partly sliding — friction discs, toothed gearing, cam-follower,
  belt/rope, ball-roller bearings); (c) by closure: self-closed (mechanical
  form closure — the lower pairs) vs force-closed (spring/gravity held —
  cam-follower).
- Kinematic chain: pairs coupled so the last link joins the first with
  completely/successfully constrained relative motion; each link part of
  two pairs. Their relations for a binary-jointed chain: l = 2p − 4 and
  j = 3(l−2)/2 (verified on l=4: p=4, j=4 → chain of ONE dof; l=5
  arrangement p=5 fails → unconstrained; l=6 p=5 j=7 arrangement → locked
  structure read). Four-link loop with one link fixed = the basis chain.
- DOF (movability) = number of independent inputs to bring the mechanism
  to useful purpose. Four-bar needs one θ; five-bar needs two (θ1, θ2).
  Their derivation path: free link in plane has 3 dof; a turning pair
  destroys 2. Kutzbach criterion (their eq.): n = 3(l−1) − 2j − h.
  Their application census: (l=3,j=3) n=0 structure; (l=4,j=4) n=1 single
  input; (l=5,j=5) n=2 two inputs (their automobile-differential footnote:
  a differential has 2 dof); (l=5,j=6-equivalent-binary) n=0; (l=6,j=8)
  n=−1 redundant-constraint indeterminate structure. Higher-pair reads:
  (l=3,j=2,h=1) n=1; (l=4,j=3,h=1) n=2 (with the no-slip caveat: friction-
  locked rolling contact counts as a lower pair, n drops to 1).
- Grubler criterion (their 5.14): for mechanisms with only 1-dof joints at
  unit movability: 3l − 2j − 4 = 0.
- Four-bar chain (quadric cycle): four turning pairs; Grashof's law (their
  wording paraphrased): for continuous relative rotation between two
  links, the shortest+longest must not exceed the remaining two sum; the
  shortest link (when Grashof) rotates fully relative to the other three =
  crank/driver; the partial-rotation link = rocker/lever/follower; the
  connecting link = coupler.
- Inversions of the four bar chain (their exemplars, structural roles
  only): beam engine / crank-and-lever (rotary→reciprocating via the
  beam-end piston rod); coupling rod of a locomotive (double crank — two
  equal cranks on the wheel axles, the rod transmits rotation wheel to
  wheel); Watt's indicator (double lever — the tracing point E rides an
  approximate straight line, plunger displacement read as steam pressure).
- Single slider crank chain: one sliding + three turning pairs; the engine
  reading: frame 1, crank 2, connecting rod 3, cross-head 4.
- Their four inversions of the single slider crank chain (structure only):
  fix cylinder (link 4) → pendulum pump / bull engine (duplex feed pump
  exemplar); fix connecting rod (link 3) → oscillating cylinder engine;
  fix crank (link 2) → rotary IC / Gnome engine (seven cylinders about a
  fixed centre, now historical); fix link AC (rod position) → crank and
  slotted lever QUICK RETURN (shaper/slotter; the oscillating slotted bar
  AP driven by the block on crank pin B, short link PR to the ram, stroke
  line perpendicular to AC produced; at extremes AP1/AP2 tangent to the
  crank circle; cutting arc β > return arc α ⇒ return faster; their
  timing relation time-cut/time-return = β/α = (360−α)/α; stroke =
  2·AP·(CB/AC) via sin(90°−α/2) = CB/AC); fix crank position CD (link 2)
  → Whitworth QUICK RETURN (slotted bar PA oscillates about D, ram stroke
  = 2·PD; cutting time ∝ the larger swept angle; ratio α/β form).
- Their worked-example archetype (read for STRUCTURE only — our numbers
  differ): given centre distance AC and crank radius CB of a slotted-lever
  shaper mechanism, find sin(90°−α/2) = CB/AC, invert to α, then the
  time ratio (360−α)/α. We re-build this archetype with OUR carried
  register (AC 240, CB 90 → α 135.9514°, ratio 1.6481445) inside
  pin_check_tm1.py C4.

## REF 2 — THE INTERNET (NPTEL, real course): IIT Kharagpur
`Kinematics of Mechanisms and Machines` (nptel.ac.in/courses/112105268,
Prof. Anirvan DasGupta, 8 weeks / 40 lessons) — lecture map confirms the
canonical ordering we adopt: nomenclature and classification of links and
pairs → kinematic diagram → degree of freedom (incl. 'failure of DOF
calculation' — the overconstrained-exception honesty) → Grashof criterion
(3 lectures incl. a problems lecture) → displacement analysis → steering
mechanisms. Also logged: the NPTEL IIT Kanpur 'Kinematics of Machines'
series (Prof. Asok Kumar Mallik) as the second NPTEL pole.

## REF 3 — THE INTERNET (mobility criterion): Wikipedia
`Chebychev–Grübler–Kutzbach criterion` — the general planar/spherical
mobility M = 3(N−1−j) + Σf_i; the space→plane transformation (constraints
c = 3 − f per joint); the four-bar as the planar simple closed chain with
M = 1; the OVErCONSTRAINED caveat (linkages that beat the formula by
special geometry — e.g. the joint-count blind spots) — logged as the
honest-limitation note the lessons carry.

## REF 4 — THE EXAM REGISTER: GATE 2026 ME syllabus, Section 2
'Theory of Machines' line, live-confirmed via four independent web
snippets this pass (scribd ME-2026-Syllabus PDF, selfstudys GATE ME 2026
page, engineersinstitute syllabus page, careers360 GATE-2026 article):
"Displacement, velocity and acceleration analysis of plane mechanisms;
dynamic analysis of linkages; cams; gears and gear trains; flywheels and
governors; balancing of reciprocating and rotating masses; gyroscope"
— ch.1 is the register's opening vocabulary (displacement analysis rides
ch.2-3; this chapter feeds everything downstream).

## REF 5 — THE SIBLING BOOKS (the library's own, no-duplication contract):
- engineering-mechanics ch.6 friction + ch.8/9 plane-motion arcs: the bare
  kinetics theorems live there; this book owns the MACHINE vocabulary
  (pairs, chains, inversions) — cross-referenced, never re-derived.
- strength-of-materials ch.9 (closed RUN 35): the column story handed the
  shelf to machine design; TM ch.1 opens the DYNAMICS side the som book
  named in its positioning notes.

## REF 6 — SEAT 4 GROUND (Maintenance/Reliability seat): the planned
lesson title 'Maintenance — Failure Concepts And Characteristics,
Reliability, Failure' carries the GATE PI/industrial register. Grounded
this pass on the standard reliability identities (exponential failure law
R(t) = e^(−λt), MTBF = 1/λ, availability A = MTBF/(MTBF+MTTR), the
bath-tub curve's three regimes) — the SAME arithmetic the engine pins in
pin_check_tm1.py C5 (carried bearing register λ = 2e−5 /h, MTTR 40 h).
Sources: the NPTEL industrial/reliability lecture register (web-confirmed)
+ the GATE PI syllabus 'maintenance' line. The TM framing is ours: the
pairs of ch.1 (turning pairs → bearing wear; sliding pairs → guide/way
wear; higher pairs → contact fatigue) are where machine failure manifests
— the vocabulary lesson closes the chapter on the machine-in-service view.

## SOURCES LOGGED (SOURCE_LOG.md key: eng-tm-ch01-ground)
1. Khurmi & Gupta, Theory of Machines — the real book, ch.5 read
   (downloaded PDF, working copy in this refs/ dir; delete at unit
   completion per the standing step-(2d) law).
2. NPTEL IIT Kharagpur 112105268 (DasGupta) — course map live-fetched.
3. Wikipedia CGK criterion — live-fetched.
4. GATE 2026 ME syllabus line — four independent live snippets.
5. The library's sibling books (engineering-mechanics, strength-of-materials)
   — the no-duplication register.
Two independent references minimum: SATISFIED (the real book + the
internet set); at least one a real book: SATISFIED.
