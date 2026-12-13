# MECH CH.6 'VIRTUAL WORK' — MASTER PLAN + SEAT SPECS (ENG RUN 10 banked ground)

The next honored fire (ENG RUN 11) opens ch.6 WHOLE per the pointer: three planned
lessons, NO unit-review line in the registry. The verify-first engine
`scripts/pin_check_mech6.py` is 26/26 GREEN (banked this run). Authoring wave:
ONE agent per lesson on the specs below; orchestrator-writes on any empty
response; assemble per `scripts/assemble_eng5.py`'s pattern (adapt: const names
c61/c62/c63, helper families mech6A/mech6B/mech6C, disjoint; section consts
named per part; Block[] annotations; book.ts swap: import chapter6, planned
object replaced, status 'planned' -> the registry wording used by ch.5's close).

## Ground (SOURCE_LOG eng-mech-ch06-ground, 2026-12-13)
- Chula 42-111 ch.6 'Virtual Work' PDF (temporary-references/vw-ch6-ebook.pdf +
  vw-ch6.txt): Boresi-register worked examples (bell crank, rod against smooth
  wall, scissor mechanism, pulley-crank, pliers), AFD (active-force diagram)
  vocabulary, DOF language, potential energy + stable/neutral/unstable criteria.
- IIT Guwahati ME101 (L01-03.pdf + me101.txt): unit arc = virtual displacement,
  principle, applications to machines, mechanical efficiency, work of a
  force/couple (springs), potential energy and equilibrium, stability.
- Hibbeler Statics ch.11 + Beer & Johnston ch.10 registers (the survey's poles).
- Study-never-reproduce absolute: our own witnesses, figures, exercises.

## FORMAT (from the shipped ch.5)
- File skeleton per part: DLD slate const (copy ch-05's c5X slate pattern under
  c61/c62/c63 — value-identical palettes), helper family (SVG/Txt/Line/Rect/
  Circ/Poly/Dim/Badge/Pill/Arrow/Bar), openingBlocks/secNBlocks/terms/formula/
  quiz (5 q, key 5 digits)/exercises (13: L1:3 L2:3 L3:2 L4:2 L5:2 L6:1), each
  solution block with a 'show solution' expand and ≥1 solution figure where a
  diagram aids it; 6 body figures + 2 solution figures per lesson minimum;
  word floor 6000 counted words per lesson (countLessonWords).
- Quiz keys must be pairwise distinct AND disjoint from all 16 banked keys of
  chs 1-5. Reserve (engine-checked free at RUN 11 pre-prose): 6.1 [1,4,2,0,3],
  6.2 [4,1,3,2,0], 6.3 [2,0,4,1,3] — VERIFY disjointness vs PROGRESS/key ledger
  before pinning; adjust if collision.
- Amendment-15 caret law: no caret notation outside $...$ in quiz/captions.
- Every figure code-computed, true to scale, palette-only colors, aria-label,
  dark-safe, P17 detector 0 issues (scripts/audit-eng-ch5-svg.sh pattern with
  the ch.6 slugs), solution figures included.

## SEAT 6.1 — 'The Principle Stated and First Applied' (part-mech601.ts)
Sections: (1) the virtual displacement (delta-r, delta-theta; imaginary,
infinitesimal, constraint-compatible) and why Newton's laws need a work-form;
(2) active vs reaction/constraint forces (reactions do NO virtual work — the
free ride that makes the method); (3) the principle delta-U = sum F·delta-r = 0
stated for particles and rigid bodies, the couple form M·delta-theta; (4) the
AFD (active-force diagram) and the 1-DOF workflow: AFD -> virtual-move the
mechanism -> relate the deltas -> delta-U = 0; (5) first applications: the bell
crank (P = bW/a = 120·600/80 = 900 N) and the rod against smooth wall+floor
(P = (W/2)·cot(theta) = 57.735 N at W=200 N, theta=60°) derived BOTH ways (trig
expansion AND differentiate-the-coordinate); (6) the scissor linkage
P/Q = (c/d)(1+b/a) = (40/30)(1+3) = 16/3 = 5.333333, so Q = 90 N lifts at
P = 480 N. Figures: F1 bell crank AFD (true to scale, arms 80/120, P 900 vs W
600), F2 rod-wall geometry with delta-relations, F3 scissor linkage ratios;
solution figures for Ex bell-crank and Ex rod. Quiz key [1,4,2,0,3] (verify).
Census 13 exercises L1:3 L2:3 L3:2 L4:2 L5:2 L6:1.

## SEAT 6.2 — 'Machines and Linked Bodies by Virtual Work' (part-mech602.ts)
Sections: (1) machines as force multipliers — the ideal-machine law from
delta-U = 0 (F·delta_f = W·delta_w: what you gain in force you pay in motion);
(2) the pliers (F = P·a/b = 150·180/60 = 450 N) and the pulley-crank
(P = W·delta_4/delta_1 = 400·0.5/2 = 100 lb) worked by virtual ratios;
(3) the screw jack: P = W·p/(2·pi·r) = 10000·6/(2·pi·150) = 63.662 N; one turn
raises the 500 N table load 6 mm (work balance 3 J); (4) real machines: friction
enters, efficiency e = tan(lambda)/tan(lambda+phi) = tan(0.365°)/tan(6.075°) =
0.060 at mu = 0.10 — the honest reading that virtual work prices the IDEAL and
friction taxes it; (5) linked bodies: multi-link chains where each link's
internal forces cancel pairwise (Newton's third law does the bookkeeping);
(6) the couple/spring work terms: delta-U = M·delta-theta, spring
delta-U = -k·x·delta-x. Figures: F1 pliers linkage with virtual-rotation arcs,
F2 pulley-crank with the rope deltas, F3 screw jack cross-section; solution
figures for Ex pliers and Ex screw jack. Quiz key [4,1,3,2,0] (verify). Census 13.

## SEAT 6.3 — 'The Potential-Energy Reading' (part-mech603.ts)
Sections: (1) conservative forces and the potential function V(q) (weight: V =
W·y; spring: V = (1/2)k·x²); delta-U = -delta-V for conservative systems;
(2) equilibrium = stationarity: dV/dq = 0 (the principle's calculus form); (3)
the spring-board witness OUR OWN: k = 4 N/mm arm 150 mm, W = 40 N at 200 mm —
V(q) = (1/2)k(arm·q)² − W·armW·sin(q), dV/dq = 90000·q − 8000·cos(q) = 0 at
q = 0.088541 rad (bisection, 6-dp), d²V/dq² = 90000 + 8000·sin(q) > 0 STABLE;
(4) stability by the second derivative: d²V > 0 stable (a valley), d²V < 0
unstable (a crest), d²V = 0 neutral (a level rail) — the vocabulary walkers;
(5) the quadratic well V = (1/2)c(q−q0)² as the prototype valley (c = 12: dV(q0)
= 0, d²V = 12); (6) what the energy reading buys: no reaction-solving, direct
position finding, and the doorway to analytical mechanics (ch.7's kinematics
cross-ref). Figures: F1 the V(q) curve with the stable minimum true to scale,
F2 the three seats (valley/crest/rail) side by side, F3 the spring-board
geometry; solution figures for Ex stable-angle and Ex well. Quiz key [2,0,4,1,3]
(verify). Census 13.

## RUN 11 EXECUTION ORDER
1. pull-first, re-read pointer; 2. re-run pin_check_mech6.py (must stay green);
3. verify quiz keys disjoint vs the 16 banked; 4. launch the 3-seat wave (one
agent per spec above; spec text = the seat section + the FORMAT block); 5.
assemble (adapt assemble_eng5.py), book.ts swap, verify-eng-mech-ch06.ts
(engine re-run + per-seat TS witnesses + census), gates (scoped tsc, lint,
pack, routes), e2e + P17 + VLM battery, ledgers, push per chapter close.
