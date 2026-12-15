# MECH_CH10_MASTER_PLAN.md — engineering-mechanics ch.10 'Lagrange's Equations
# and the Doorstep' (ENG RUN 17, banked 2026-12-16 BEFORE any prose)

The book's CLOSING chapter — 4 planned lessons, NO unit-review line (the
registry carries none). Whole-chapter cadence per the pointer; the seats are
authored one agent per lesson (swarm law; orchestrator-writes is the standing
fallback after any empty death — ten consecutive empty deaths on this gateway
at runs 12-16 + anatomy-22).

## Verify-first ground (banked BEFORE any prose)

scripts/pin_check_mech10.py — 78/78 ALL GREEN (it caught 18 hand-slip
roundings pre-prose; every expected value now equals the brute-force value).
Quiz keys searched deterministically against all 25 banked keys of chs 1-9,
spread >= 3, within-key variety enforced:

  10.1 [0,1,1,4,2]   10.2 [0,1,4,0,1]   10.3 [0,2,2,0,4]   10.4 [0,3,0,1,1]

## Seat specs

### Seat 10.1 'Generalised Coordinates and Constraints' (mech1001)
- Spine: coordinates vs constraints; the complete-and-independent test; the
  holonomic count d = 3N - k for particles (and the Gruebler register
  F = 3(n-1) - 2j for linkages); non-holonomic named honestly (the rolling
  bond of ch.8 is integrable only because it ties speeds to a config — the
  general rolling disk is not; one honest paragraph, no deep water).
- Witnesses (pinned): W1 simple pendulum 1 dof (2 coords - 1 constraint);
  W2 double pendulum 2 dof (4 - 2); W3 the crank-slider via Gruebler (n=4,
  j=4 -> 1; four-bar -> 1; five-bar -> 2; cam-follower n=3 j=2 -> 2) + the
  position closure r=0.10, l=0.30 at theta=50 deg -> phi = 14.7942 deg,
  x = 0.3543 m (and 0.3828 at theta=90, 0.4000 at theta=0); W4 bead-on-hoop
  1 dof; W5 particle-on-sphere 2 dof; W6 the rod-against-wall register
  (ch.6's witness) — theta fixes everything.
- Figures (6 body): the pendulum's coordinate census (two panels), the double
  pendulum, the crank-slider with the closure dims, the bead-on-hoop, the
  sphere coords, the complete/independent test chart. 2 solution figures
  (L1 crank closure, L2 the dof-count table drawing).
- Quiz key [0,1,1,4,2]; 13 exercises L1..L6 3/3/2/2/2/1.

### Seat 10.2 'Lagrange's Equations, Derived and Worked' (mech1002)
- Spine: the virtual-work route (delta-T + delta-V = delta-W_nc from the MIT
  register, re-derived OUR way), L = T - V, d/dt(dT/dqdot) - dT/dq + dV/dq =
  Q_nc,j (dV/dqdot = 0 named honestly for mechanical systems), the five-step
  procedure, generalized forces Q_j = sum F_i . (dr_i/dq_j), the advantages/
  disadvantages register (the constraint forces retire themselves; formulation
  errors hide — always sanity-check the physics).
- Witnesses (pinned): W1 the simple pendulum (m=2, L=0.8): omega = 3.501785
  rad/s (g/L = 12.2625 — the 8.1 rod number wearing new clothes), period
  1.7943 s, f = 0.5573 Hz; thddot(20 deg) = -4.1940; E(release at 20 deg) =
  0.9466 J; v(bottom) = 0.9729 m/s with the energy closure. W2 the hanging
  spring-mass (m=2, k=400): omega = 14.1421, T = 0.4443 s, static stretch
  0.04905 m, the coordinate-from-equilibrium trick folding gravity out.
  W3 the massive-pulley Atwood (m1=2, m2=3, I=0.4, R=0.15): I/R^2 = 17.7778,
  M_eq = 22.7778, a = 0.430683 m/s^2; the tensions Lagrange never needed:
  T2 = 28.1380, T1 = 20.4815 N with the torque-row closure. W4 the energy
  cross-check (v after 1 m = 0.9281 m/s) + the small-angle honesty band:
  exact/small period ratio at 0.35 rad = 1.007709 (the small-angle period
  undersells by 0.771 pct) — the honesty chip the whole book runs on.
- Figures (6 body): the derivation map (virtual work -> Lagrange), the
  pendulum T/V anatomy, the spring-mass coordinate-choice panels, the Atwood
  with the retired tensions, the generalized-force geometry, the five-step
  flow. 2 solution figures (L2 the pendulum swing ledger, L4 the honesty
  band chart).
- Quiz key [0,1,4,0,1]; 13 exercises 3/3/2/2/2/1.

### Seat 10.3 'The Synthesis: Four Formulations, One Mechanics' (mech1003)
- Spine: the ONE witness solved four ways to the same digits — the 10.2 Atwood
  (a = 0.430683 by Newton's three rows; v(1 m) = 0.9281 by work-energy;
  v(2 s) = 0.8614 by impulse-momentum with s(2 s) = 0.8614 m and the pulley
  sweeping 5.7424 rad; the equation of motion by Lagrange) — then the census:
  which engine each question species deserves (forces/reactions -> Newton;
  speed-vs-position -> work-energy; speed-vs-time -> impulse-momentum;
  constraint-heavy multi-body -> Lagrange). The rod promise re-read: omega =
  4.952272 via energy = via Lagrange = the 8.1 acceleration number kept.
- Figures (6 body): the four-engine map, the Atwood four-panel read, the
  census table drawing, the rod promise closure, the decision chart, the
  exam-register pricing chart. 2 solution figures.
- Quiz key [0,2,2,0,4]; 13 exercises 3/3/2/2/2/1.

### Seat 10.4 'The Doorstep: from Rigid to Deformable' (mech1004)
- Spine: the book's closing register. What the rigid model answered (one
  number per member) and what it refuses (sigma, eps, delta) — the witness:
  steel rod A = 200 mm^2, F = 40 kN, E = 200 GPa, L = 2 m -> sigma = 200 MPa,
  eps = 0.001, delta = 2.000 mm (Strength of Materials picks up exactly here);
  the vibration prototype (the pendulum ODE IS the spring-mass ODE —
  sqrt(g/L) = 3.501785 vs sqrt(k/m) = 14.1421, same mathematics); Theory of
  Machines named (the crank-slider's 1 dof NOW solvable by Lagrange); the
  variational principle named honestly (delta-integral L dt = 0 — the deeper
  form, one paragraph, no derivation); the whole-book census close.
- Figures (6 body): the rigid-vs-deformable panel, the stress/strain/elongation
  anatomy, the vibration prototype pair, the shelf map, the whole-book spine,
  the closing census chart. 2 solution figures.
- Quiz key [0,3,0,1,1]; 13 exercises 3/3/2/2/2/1.

## Continuity ties (the library's own ground)
- ch.6 6.2 virtual work: the DOF language + the workless-reaction register —
  10.1 names it as the statics seed Lagrange grows.
- ch.8 8.5 rolling bond: 10.1's honest non-holonomic paragraph.
- ch.8 8.1 W4 rod preview: omega = sqrt(3g/L) = 4.952272 — 10.3 re-reads it.
- ch.9 9.1 W6 kept promise + 9.2 W3 brake flywheel (I ledger) — the Atwood
  pulley wears the same inertia discipline.
- hand-offs: strength-of-materials ch.1 (the shelf's next book), theory-of-
  machines, the mathematics shelf's variational arc.

## Gates (post-assembly, per the standing battery)
assemble_eng10.py -> ch-10.ts + book.ts chapter10 swap (status complete,
plannedLessons folded out, the book status -> complete) + verify-eng-mech-ch10.ts
(censuses, key seating, banked-key disjointness, figure floors 6+2 per seat,
word floors via countLessonWords, caret law, integration) + scoped tsc
(tsconfig.eng-ch10.json) + lint + lib:pack (+4 exactly) + build + prod routes
200 x4 + the P17 sweep on all four slugs + e2e 4 lessons x desktop/mobile/dark.
