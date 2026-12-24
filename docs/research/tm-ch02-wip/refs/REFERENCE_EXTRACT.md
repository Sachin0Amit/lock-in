# TM_CH02 REFERENCE EXTRACT — ENG RUN 38 (2026-12-24, the 07:35 IST fire)
# Theory of Machines ch.2 'Velocity Analysis' — the v9.2 amendment-9
# multi-book reference ground, banked BEFORE any prose (the bank-first law).
# Study-never-reproduce absolute: everything below is OUR OWN paraphrase of
# concepts/structures read for verification — no figure, example text,
# roster or number list is copied from any source; every number the lessons
# carry is engine-computed in scripts/pin_check_tm2.py from OUR OWN carried
# registers (the ch.1 carried workshop four-bar + engine slider-crank are
# REUSED per the book's continuity law; the NEW registers are ours alone).

## REF 1 — THE REAL BOOK (primary): Khurmi & Gupta, `Theory of Machines`
(R.S. Khurmi & J.K. Gupta, 14th ed., S. Chand; the downloaded PDF working
copy `khurmi-tom.pdf` in this refs/ dir, ch.6 'Velocity in Mechanisms
(Instantaneous Centre Method)' printed pp. 119-142 + ch.7 'Velocity in
Mechanisms (Relative Velocity Method)' from p. 143, read this pass; delete
at unit completion per the standing step-(2d) law). Structure read (our
paraphrase of the arc):

### ch.6 — the instantaneous-centre register (grounds seat 2.1)
- 6.1-6.3 frame: plane displacement of a rigid link = pure rotation about
  some centre for that configuration — the instantaneous (virtual) centre.
  Two methods named for velocity analysis: 1. instantaneous centre method
  (fast but needs the configuration drawn to scale), 2. relative velocity
  method (works for ANY configuration diagram — their own honest scoping
  note; we adopt the same honest scoping).
- 6.4 velocity of a point on a link: A, B on a rigid link, vA known in
  magnitude+direction, vB in direction only; erect AI ⟂ vA-direction and
  BI ⟂ vB-direction; their intersection I is the instantaneous centre.
  Resolution along AB gives vA cos α = vB cos β; Lami on triangle ABI
  gives AI/BI = sin(90−β)/sin(90−α); hence
  vA/AI = vB/BI = vC/CI = ω — the velocity read of ANY point C on the
  link is vC = ω·CI, direction perpendicular to CI.
- 6.5 properties: the link rotates instantaneously about I relative to
  the other link; the two links have NO linear velocity relative to each
  other AT I; the velocity of I relative to any third link is the same
  whether I is read on the first or the second link (the property that
  drives Kennedy's proof).
- 6.6 counting: N = n(n−1)/2 instantaneous centres for n links.
- 6.7 types: FIXED centres (stay put for all configurations — pin at the
  frame), PERMANENT centres (move with the mechanism but stay at the
  pin), NEITHER-fixed-nor-permanent (configuration-dependent); the first
  two classes together = PRIMARY centres, the third = SECONDARY centres.
  Four-bar: 6 centres, I12/I14 fixed, I23/I34 permanent, I13/I24 secondary.
- 6.8 location rules: pin joint → centre at the pin axis; pure rolling
  contact → at the contact point; sliding contact → on the common normal
  at the contact, three cases: straight surface → at infinity along the
  normal (all slider points share one velocity); curved surface → at the
  centre of curvature of the path for that configuration; constant-radius
  circular path → at the circle's centre for all configurations.
- 6.9 Aronhold Kennedy (Three Centres in Line) theorem: for three bodies
  in relative plane motion the three centres Iab, Iac, Ibc lie on ONE
  straight line; their proof sketch reads the shared velocity of Ibc —
  as a point of B it moves ⟂ to Iab-Ibc, as a point of C it moves ⟂ to
  Iac-Ibc; both perpendicularity demands hold simultaneously only when
  Ibc sits on the line Iab-Iac.
- 6.10 the locating procedure (their canonical pipeline, OUR OWN
  re-expression): 1. count N = n(n−1)/2; 2. the book-keeping table
  (list every pair 12, 23, 34, 13, 14, 24); 3. the primary centres by
  inspection; 4. the secondary centres by Kennedy, driven by the CIRCLE
  DIAGRAM — mark n points on a circle, join the known centres as solid
  lines, then each UNKNOWN centre is the common side of two adjacent
  triangles whose other sides are already known (I13 completes triangles
  123 and 341: it lies on the intersection of I12-I23 and I14-I34
  produced; I24 completes 234 and 124: intersection of I23-I34 and
  I12-I14).
- Their worked-example archetypes (read for STRUCTURE only; our numbers
  differ): four-bar AB 300 / BC 360 / CD 360 / AD 600, angle BAD 60°,
  crank 100 rpm → ωAB 10.47 rad/s, vB = ω·AB, then ωBC = vB/I13B by
  measurement; slider-crank OB 100 / AB 400, ω 10 rad/s → vB 1 m/s,
  I14 at infinity (straight-slider case), vA = vB·(I13A/I13B),
  ωAB = vB/I13B; similar-triangles cross-check (I13I23I34 ~ I12I23I24)
  giving the algebraic shortcut I12·I24 = I13·I34-type relations.
- 6.12 (their section list) angular velocity ratio theorem and the
  slider-crank IC read — the ratio ωA/ωB = Iab-Ic/... read; the
  relative-velocity method deferred to their ch.7.

### ch.7 — the relative-velocity register (grounds seat 2.2)
- 7.1-7.2 relative velocity of two bodies on parallel/inclined lines;
  vector subtraction vBA = vB − vA; the polygon pole convention: the
  vector ab = velocity of B relative to A (tail at a = absolute vA head).
- 7.3 motion of a link: no relative motion ALONG the link between its
  own points; relative velocity of B w.r.t. A is ALWAYS ⟂ AB;
  vBA = ω·AB; any point C on AB divides the vector ab in the same ratio
  C divides AB (ac/ab = AC/AB) — the ONE-LINK velocity image seed.
- 7.4 the velocity-diagram pipeline (pole o; oa parallel/equal to vA;
  through a the line ⟂ AB for vBA; through o the line parallel to vB's
  known direction; intersection b closes the polygon; ob = vB; the
  vector ab = the velocity IMAGE of link AB; ωAB = ab/AB with the sense
  read from the vector's rotation direction).
- 7.5 slider-crank velocities: ob ⟂ OB (perpendicular to the crank) =
  ωr; ba ⟂ AB; oa along the line of stroke; the intersection closes
  the polygon; ωAB = ba/AB anticlockwise in their drawn case; points E
  on the rod found by dividing ba in the BE/BA ratio (or the parallel-line
  construction).
- 7.6 velocities in a four-bar mechanism: vB = ω1·AB... the polygon for
  the four-bar (ob, oc, od from the pole; bc ⟂ BC, cd ⟂ CD close the
  links' images; ωCB = bc/BC, ωDC = cd/CD); the velocity image of EACH
  link read in the polygon (their worked archetypes carry our STRUCTURE:
  given the four links + one crank speed, draw the polygon to scale, read
  the unknowns, cross-check with the image ratios).
- 7.7 (their list) velocity image principle named as a section: the
  triangle abc of the polygon is SIMILAR to the link triangle ABC with
  the same lettering sense (Mehmke's principle per the METU OCW naming);
  a point outside a two-point segment is closed as a similar triangle.
- Their worked-example archetypes (STRUCTURE only): four-bar ABCD with
  crank AB, find vC/vD and the three ω's; slider-crank with the rod
  mid-point E; the pantograph/indicator-diagram image applications.

## REF 2 — THE INTERNET (real course): METU OCW ch.4 'Velocity and
Acceleration Analysis of Mechanisms' (ocw.metu.edu.tr, ME 301 theory of
machines register, 4-2-1 page) — the vector equation family
VB = VA + VB/A, VC = VB + VC/B; points at revolute axes chosen because
coincident points on different links share velocity there; the polygon
scale factor kv; the velocity-image principle named MEHMKE'S THEOREM
(triangles abc ~ ABC, sense preserved); the loop-closure/Cramer-rule
analytical cross-road named as the third road (we keep the two graphical
roads as the chapter's spine and name the analytical road honestly).

## REF 3 — THE INTERNET: Wikipedia `Specific speed` (metric turbine
register): Ns = N·√P/H^1.25 (N rpm, P kW, H m); impulse turbines lowest
(Ns 1-10), Francis mid, Kaplan/propeller ≥ 100 (imperial census there;
the metric textbook census we adopt is REF 4's).
Wikipedia `Pelton wheel`: impulse turbine; the jet makes near u-turn in
the bucket; Vi = √(2gH); Vr1 = Vi − u at inlet (no friction ideal);
η_h = 4u(Vi − u)/Vi² for the ideal u-turn bucket; optimum u = Vi/2;
T = ρQ·R(Vi − u)-family; P = 2ρQ(Vi − u)u; Pmax = ρQVi²/2 at u = Vi/2;
heads 15-1,800 m; Bieudron > 400 MW per unit.

## REF 4 — THE INTERNET: Thermopedia `Hydraulic turbines` (J.H. Gummer):
classification by specific speed: Pelton/impulse Ns < 60; Francis
60 < Ns < 400; Propeller/Kaplan 300 < Ns < 1200 — the metric ranges we
adopt (the Indian-textbook census Pelton 8.5-30 single-jet sits inside
the impulse band; we carry the Thermopedia bands as the honest span and
name the textbook sub-ranges as indicative).

## REF 5 — SEAT 2.3 GROUND (turbo machinery as the velocity capstone):
the GATE 2026 ME register (live-confirmed RUN 36 x4, carried) names
'Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And' — the fluid-
machinery line inside the theory-of-machines syllabus. OUR framing (the
no-duplication contract): the sibling book fluid-mechanics is PLANNED
(zero written; its future ch.10 'The Turbomachinery Principle and the
Doorstep' owns the control-volume derivations) — so seat 2.3 reads the
machines as VELOCITY-STORY MACHINES: the velocity triangle at a turbine
bucket IS the relative-velocity polygon of 2.2 with the bucket frame
replacing the link frame (V absolute = V_rel + u blade point, the same
vector subtraction), and the reciprocating pump's piston ride IS the
slider-crank of ch.1 with the discharge read from the piston law
(Q = A·x(θ) swept) — every number engine-pinned from OUR carried
registers (the ch.1 engine slider-crank r 50 / l 200 reused; NEW: the
pelton register, the kaplan register, the reciprocating-pump register).
Sources: the Wikipedia pair + Thermopedia (above) + the carried GATE
register line. Study-never-reproduce: no book figure or example copied;
the velocity triangles are drawn to scale from OUR registers.

## SOURCES LOGGED (SOURCE_LOG.md key: eng-tm-ch02-ground)
1. Khurmi & Gupta, Theory of Machines, 14th ed. — THE REAL BOOK, ch.6 +
   ch.7 read from the downloaded working copy docs/research/tm-ch02-wip/
   refs/khurmi-tom.pdf (delete at unit completion).
2. METU OCW ME301 ch.4 4-2-1 (velocity analysis: relative velocity +
   Mehmke image) — live fetch 2026-12-24.
3. Wikipedia `Specific speed` + `Pelton wheel` — live fetch 2026-12-24.
4. Thermopedia `Hydraulic turbines` — live fetch 2026-12-24 (search
   snippet verified; page fetched this pass).
