# MECH CH08 MASTER PLAN — 'Kinetics: Force and Acceleration' (ENG RUN 15)

REBUILT after the ninth sandbox recycle erased the first ground commit locally
(never pushed — re-derived with the same numbers; everything is now pushed at
every stage per the recycle-proofing law).

Book: engineering-mechanics (the Engineering shelf's first book). Chapter 8 has
**2 planned lessons** in the registry (`book.ts plannedLessons`), NO unit-review
line. The whole-chapter cadence closes BOTH seats this run.

## The chapter's contract (from book.ts + the GATE register)

"Newton's second law for particles and for rigid bodies in plane motion
(translation, fixed-axis rotation, general plane motion with the kinetic diagram
drawn beside the free-body diagram), angular momentum of a rigid body, and the
gyroscopic effect named here and priced fully in Theory of Machines."

- Seat 8.1 'The Kinetic Diagram Beside the Free-Body' — the F=ma engine in its
  two-diagram form: the FBD carries the forces, the kinetic diagram beside it
  carries the m·a resultants (particle: m·a; rigid body: m·a_G + I_G·α), the
  three motion species each get their equations-of-motion read (translation
  ΣF = m a_G with ΣM_G = 0; fixed axis ΣM_O = I_O α; general plane motion
  ΣM_G = I_G α), the n-t form for curvilinear translation (ΣFn = m v²/ρ),
  the connected-body read.
- Seat 8.2 'Angular Momentum and the Gyroscopic Glimpse' — the momentum
  formulation's angular side: L = r × p for a particle (constant along a
  straight line), H_O = I_O ω for fixed-axis rotation, τ_ext = dL/dt,
  conservation when τ_ext = 0 (the stool-rider read with the honest KE rise),
  and the gyroscopic couple C = I ω_s φ̇ as the GLIMPSE (full pricing lives in
  Theory of Machines — the hand-off named in the chapter summary).

## Verify-first ground (REBUILT, committed, pushed)

- `scripts/pin_check_mech8.py` — **123/123 GREEN** pre-prose. Every witness and
  exercise number brute-forced; quiz keys **8.1 → [0,0,1,1,4]**,
  **8.2 → [0,0,2,2,3]** — pairwise distinct, disjoint from all 21 banked keys
  of chs 1–7, spread ≥ 3 everywhere, within-key variety enforced (≥3 distinct
  values, no value >2×, no 3-run).
- No caret powers anywhere outside $...$ (amendment 15); unicode superscripts
  in plain text (v², m s⁻¹, kg·m² s⁻¹).

## Reference ground (SOURCE_LOG eng-mech-ch08-ground)

1. NCERT class XI **keph104 'Laws of Motion'** (REAL BOOK leg 1, downloaded
   2026-12-15, docs/research/mech-ch08-wip/keph104-laws-of-motion.txt) —
   F = dp/dt = ma, the second law's vector/local/external-force reading,
   inertia, momentum.
2. NCERT class XI **keph106 'Systems of Particles and Rotational Motion'**
   (REAL BOOK leg 2, re-downloaded post-recycle) — τ = rF sinθ, τ_ext = dL/dt,
   L = Iω on the fixed-axis-symmetry register, Lz = Iω = constant
   conservation, the swivel-chair archetype, P = τω, K = Iω²/2.
3. Univ. of Washington **ME230 week7 'Planar kinetics of a rigid body'**
   (the Hibbeler Dynamics ch.17 register, re-downloaded post-recycle) — the
   FBD + kinetic-diagram procedure (steps 1–5), translation equations
   (ΣFx = m(aG)x, ΣFy = m(aG)y, ΣMG = 0), the n-t form for curvilinear
   translation, fixed-axis rotation, general plane motion (ΣMG = IG α),
   applications (oil-pump crank, Charpy pendulum, Catherine wheel).
4. **aerostudents Dynamics summary** (the Beer & Johnston 12e register
   skeleton) — the chs 12–19 kinetics arc, the kinetic-diagram pairing.
5. **Hibbeler Statics+Dynamics SI TOC + Beer & Johnston** (banked in
   docs/research/ENGINEERING_TOC_SURVEY.md, web-checked 2026-11-16).
6. **GATE 2026 ME Section 2** register (book.ts header) — "kinematics and
   dynamics of rigid bodies in plane motion" is this chapter's line.

STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise
is OUR OWN engine-checked arithmetic on OUR OWN values.

## Seat specs (the swarm's two deliverables — swarm died empty 7th+8th time at
## launch; ORCHESTRATOR-WRITES per the pointer's standing fallback law)

### SEAT 8.1 — 'The Kinetic Diagram Beside the Free-Body'
- File: `docs/research/mech-ch08-wip/part-mech801.ts`, helper family `mech8A`,
  palette `c81`, font `f81` (value-identical DLD slate; clone part-mech701.ts
  structure exactly).
- id `mech-kinetic-diagram-free-body`, number '8.1', quiz key [0,0,1,1,4],
  13 exercises census 3/3/2/2/2/1, 6 body figures mech8AF1..F6, 3 solution
  figures (L3-1, L3-2, L4-1), word floor ≥ 6000 (aim 6100–6300).
- prereqs: 'mech-curvilinear-motion-components', 'mech-general-plane-motion-velocity'
  (ch.7 written seats), 'mech-force-vectors-and-their-resultants'.
- sources: ncert-keph104-laws-of-motion, ncert-keph106-particles-rotation,
  hibbeler-14e-dynamics, beer-johnston-dynamics.
- Witness roster (all pinned): W1 crate on incline m=12, θ=25°, μk=0.25, P=90
  up-slope → N=106.691, f=26.673, a=1.131395 m s⁻². W2 crest read m=1400,
  ρ=60, v=12 → a_n=2.4, N=10374 = 0.7554 mg, weightless √(gρ)=24.261080.
  W3 slab translation + N-shift m=60, P=300 at h=0.5, μk=0.3 → f=176.58,
  a_G=2.057, N=588.6, x=0.254842 m in front of G. W4 rod released horizontal
  m=6, L=1.2 → I_O=2.88, τ=35.316, α=12.2625 = 3g/2L, a_G=7.3575 = 3g/4,
  O_y=14.715 = mg/4, O_x=0, ω(vert)=4.952272. W5 rolling cylinder pulled at
  center m=20, R=0.3, F=48 → I_G=0.9, a=1.6, f=16, α=5.333333, μ_min=0.081549.
  W6 pulley pair mA=8 table, mB=5 hanging → a=3.773077, T=30.184615.
- Exercise roster (pinned): L1-1 incline variant 15 kg/30°/0.2/120 N →
  N=127.435638, f=25.487128, a=1.395858; L1-2 elevator 70 kg ±2 → 826.7/546.7;
  L1-3 horizontal push 40 kg/150/0.35 → a=0.3165; L2-1 crest variant
  1000/45/15 → N=4810, v_wl=21.010712; L2-2 valley 800/40/12 → N=10728;
  L2-3 braking-on-curve 18/75/2 → a_n=4.32, |a|=4.760504; L3-1 slab variant
  240/80/0.25/0.6 → a=0.5475, x=0.183486; L3-2 rod variant 4 kg/0.9 m →
  α=16.35, a_G=7.3575, O_y=9.81; L4-1 cylinder variant 30/0.2/90 → a=2, f=30,
  μ_min=0.101937; L4-2 pulley variant 6/4 → a=3.924, T=23.544; L5-1 flywheel
  drum 24@0.3, bearing 1.2, I=1.8 → α=3.333333; L5-2 swing bottom 50/5/6 →
  N=850.5 = 1.7339 mg; L6-1 sphere pulled at center 10/0.25/36 → I=0.25,
  a=2.571429, f=10.285714, μ_min=0.104849.

### SEAT 8.2 — 'Angular Momentum and the Gyroscopic Glimpse'
- File: `docs/research/mech-ch08-wip/part-mech802.ts`, helper family `mech8B`,
  palette `c82`, font `f82` (byte-identical design to mech8A, disjoint names).
- id `mech-angular-momentum-gyroscopic-glimpse`, number '8.2', quiz key
  [0,0,2,2,3], 13 exercises census 3/3/2/2/2/1, 6 body figures mech8BF1..F6,
  3 solution figures (L3-2, L4-2, L5-1), word floor ≥ 6000.
- prereq 'mech-kinetic-diagram-free-body' (this chapter's 8.1) +
  'mech-general-plane-motion-velocity'.
- sources: ncert-keph106-particles-rotation, ncert-keph104-laws-of-motion,
  hibbeler-14e-dynamics, beer-johnston-dynamics.
- Witness roster (all pinned): W1 straight-line puck m=0.5, v=4, d=1.5 →
  L=3.0 kg·m² s⁻¹ CONSTANT; at 2.5 along: r=2.915476, sinφ=0.514496, L still
  3.0, φ=30.963757°. W2 circular bead m=0.2, r=0.8, v=2.4 → L=0.384 = mωr²,
  ω=3. W3 spinning disc m=9, R=0.4, ω=12 → I=0.72, L=8.64, K=51.84; ring same
  m,R: I=1.44, L=17.28 (the geometry lever). W4 stool-rider conservation
  I₁=4.2, ω₁=2.0, I₂=1.6 → ω₂=5.25; K₁=8.4, K₂=22.05, ΔK=+13.65 (the rider's
  own muscles). W5 torque→L rate M=6, I=2.5 → α=2.4, ω(3)=7.2, L(3)=18=M·t
  exactly. W6 gyroscopic glimpse I=0.5, ω_s=120, φ̇=0.25 → C=15 N·m
  (L_spin=60); at φ̇=0.5 → C=30. THE HAND-OFF: full pricing in Theory of
  Machines.
- Exercise roster (pinned): L1-1 puck variant 0.8/3.5/1.2 → L=3.36; L1-2 arm
  read 0.4/5/0.9/1.5 → L=1.8 both ways, φ=36.869898°; L1-3 orbit variant
  0.3/1.0/2.5 → L=0.75, ω=2.5; L2-1 disc variant 6/0.5/8 → I=0.75, L=6, K=24;
  L2-2 ring I=1.5, L=12, K=48; L2-3 shaft pair 0.5+0.9 at ω=10 → L=14;
  L3-1 skater variant 5.0/1.8/2.0 → ω₂=4.5, ΔK=12.15; L3-2 clay capture rod
  0.8 + clay 0.3@0.5@10 → L_in=1.5, ω_f=1.714286, K_in=15, K_f=1.2857 —
  L conserved, K not; L4-1 τ=dL/dt variant 3.0/9 → α=3, L(4)=36, ω(4)=12;
  L4-2 brake 2.4/15/6 → L₀=36, t=6 s; L5-1 gyroscopic variant 0.8/150/0.2 →
  C=24; L5-2 bicycle wheel 0.12/60/1.5 → C=10.8; L6-1 ship glimpse
  1.2/90/0.15 → C=16.2, L_spin=108.

## Assembly + gates (after both seats land)

- `scripts/assemble_eng8.py` (on the assemble_eng7.py pattern): ch-08.ts from
  the two parts (section-const rename + Block[] annotation + import strip;
  palette value-identity guard), book.ts swap (planned ch.8 object → chapter8
  import; STATUS refresh), touch per amendment 7.
- `scripts/verify-eng-mech-ch08.ts`: engine subprocess + both seats' census,
  key seating, figure floors, word floors (countLessonWords), banked-key
  disjointness, caret law.
- Gate battery: scoped tsc, lint, lib:pack, build, serve + routes 200,
  audit-svg-overlaps (P17 flags) on both slugs, e2e × desktop/mobile/dark.
- Ledgers + pointer → RUN 16 (ch.9 'Work, Energy and Impulse-Momentum'),
  commit, push, ls-remote verify.
