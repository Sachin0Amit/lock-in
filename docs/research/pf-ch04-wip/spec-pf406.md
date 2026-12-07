# BRIEF seat 406 — lesson 4.6 'The Chapter in One Register' (part-pf406.ts, letter L)

Read `docs/research/pf-ch04-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc. This seat is the CHAPTER REVIEW (the whole-chapter cadence's closing lesson) — it collects, re-works and cross-links; it does NOT introduce new laws.

## Identity
- File: `docs/research/pf-ch04-wip/part-pf406.ts`; export `lessonPf406`; harness `v-pf406.ts`.
- id `pf-the-chapter-in-one-register`, number `4.6`, title `The Chapter in One Register`.
- concepts (exact, 7): `['force', "Newton's laws", 'free-body diagram', 'friction', 'inclined plane', 'momentum conservation', 'apparent weight']`
- sources (exact): `['cengage-p1-newton-nofriction', 'cengage-p1-newton-friction', 'ncert-class9-force-laws', 'ncert-keph105-laws-motion']`
- prerequisites: `['pf-inertia-and-the-first-law', 'pf-f-ma-and-action-reaction', 'pf-the-free-body-ledger', 'pf-friction-at-first-pass', 'pf-blocks-planes-and-pulleys']`

## Arc (sections in order)
1. **Opening (2 paras):** four lessons built a machine — first law (the stage), second law (the ledger), FBD (the bookkeeping), friction (the grip), the configurations (the engine). This register collects the whole chapter the way a workshop wall collects its tools. Links named to all five siblings by exact id.
2. **The formula wall (table, ≥ 14 rows, the chapter's one-stop reference):** each row: name | statement | one-line use. Rows: W = mg; ΣF = ma (component form); p = mv; J = Δp = ∫F dt; recoil V = mv/M; thrust F = v_rel(dm/dt); f_s ≤ μ_s N; f_k = μ_k N; tan φ = μ; angle of repose θ_r = φ; N = m(g ± a) (apparent weight); Atwood a = (m₁−m₂)g/(m₁+m₂), T = 2m₁m₂g/(m₁+m₂); smooth incline a = g sin θ, N = mg cos θ; rough incline a = g(sin θ − μ_k cos θ); minimum force F_min = mg sin φ at α = φ. KaTeX in the statement column (plain-text cells may use Unicode superscripts per the law).
3. **The classic five (worked examples, one per seat, all numbers pinned):**
   (a) the three-block train: 2+3+5 kg in a row on a smooth floor, F = 40 N on the first: a = 4 m/s²; contact forces 32 N (between 1-2) and 20 N (between 2-3) — the "push a train, feel the chain" register;
   (b) the elevator scale: 60 kg person, elevator accelerating UP at 1.5 m/s²: reads 60 × 11.5 = 690 N; the down-and-half register cross-ref (40 kg at a = 5 down → 200 N);
   (c) the braking stop: 800 kg car at 20 m/s, μ_k = 0.5: a = 5 m/s², stopping distance 40 m — the four-times law preview (double the speed, four times the distance: 20→40 m, 40→160 m);
   (d) the rocket ledger: 1000 kg at liftoff, exhaust 2000 m/s, burn 5 kg/s: thrust 10,000 N, net at start = 0 (weight 10,000 N — the hover), after burning to 800 kg: a = (10,000 − 8,000)/800 = 2.5 m/s² — mass loss means growing acceleration;
   (e) the pulled crate: 20 kg crate, 60 N at 30° above horizontal, μ_k = 0.2: N = 170 N, f_k = 34 N, F cos 30° = 51.96 N, a = 0.90 m/s².
4. **The friction-existence law revisited (callout):** the chapter's subtlest idea — contact friction between two bodies exists exactly when their accelerations would otherwise differ (the stacked-on-incline zero case vs the dragged-top-block 8 N case from 4.5). One paragraph, both cases named.
5. **Misconception sweep (list, ≥ 6):** "motion needs force" (no — CHANGE of motion does); "action-reaction cancel" (different bodies); "friction always opposes motion" (it opposes RELATIVE motion — it can drive you forward); "heavier objects fall faster" (ch.3's register, re-anchored); "N always equals mg" (computed, never assumed); "a rolling ball needs a push to keep rolling" (no net force needed on the ideal level).
6. **Where the chapter hands off (close, 2 paras):** the school first-pass on force is complete: the next chapter (`gravitation-first-pass` — book.ts ch.5) turns the same ledger on the sky; the deep books (mechanics owns the calculus deepening: constraint relations, springs, variable-mass rockets; the positioning contract from book.ts quoted honestly — foundation previews, never pre-derives).
7. **Terms block** (6-8 terms): inertia, inertial frame, impulsive force, free-body diagram, angle of repose, apparent weight, coefficient of friction, Atwood machine.

## Quiz key [3,2,1,0,3] — item plan (one item per seat, in seat order)
1. (key 3) Seat 4.1: a crate sliding at constant velocity on a frictionless floor → net force zero.
2. (key 2) Seat 4.2: the 800 kg braking car stops in 40 m from 20 m/s (μ_k = 0.5).
3. (key 1) Seat 4.3: elevator 60 kg accelerating up at 1.5 m/s² reads 690 N.
4. (key 0) Seat 4.4: friction between two stacked blocks on a smooth incline is zero because their accelerations match.
5. (key 3) Seat 4.5: the 1000 kg rocket at liftoff with thrust 10,000 N has a = 0 (thrust balances weight).

## Exercises (12, L1..L6 × 2) — REVIEW sets, spanning all five seats
L1: formula-wall lookups (which law answers which question); unit checks (N, kg m/s², N s); L2: three-block train contact forces (32 N, 20 N); scale readings (690 N); L3: braking stop (a = 5, d = 40 m); pulled crate (a = 0.90 m/s²); L4: rocket ledger (a = 0 → 2.5 m/s² as mass falls); 40 kg at a = 5 down → 200 N; L5: mixed FBD problems combining incline + friction + pulley (use ONLY pinned numbers; e.g. the 10 kg on rough 37° register → a = 4 m/s²); L6: two synthesis items (the friction-existence law on a new configuration; the four-times braking law with the pinned 20→40 m / 40→160 m ladder).
≥ 2 solutions carry figures.

## Figure plan (body ≥ 2; solution figures where they aid)
- BODY 1 (the chapter map): a five-node flow diagram — one node per lesson (4.1→4.6) with each node's one-line law and the hand-off arrows; the review's own position marked. Labels ≥ 10px, no overlaps.
- BODY 2 (the classic five strip): five mini-panels, one per worked classic (train, elevator, braking, rocket, crate) with the key number in each.
- SOLUTION figures: the three-block train FBD chain (40 N → 32 N → 20 N) for the L2 item; the rocket mass-vs-acceleration ladder (a = 0 at 1000 kg → 2.5 at 800 kg) for the L4 item.

## Pinned numbers (pre-verified; quote exactly)
Train: 2+3+5 kg, F = 40 N → a = 4, N₁₂ = 32 N, N₂₃ = 20 N; elevator: 60 kg, +1.5 → 690 N; 40 kg, −5 → 200 N; braking: 800 kg, 20 m/s, μ 0.5 → a = 5, d = 40 m (double speed → 160 m); rocket: 1000 kg, 2000 m/s, 5 kg/s → thrust 10,000 N, a = 0 at start, 2.5 m/s² at 800 kg; crate: 20 kg, 60 N at 30°, μ_k 0.2 → N 170, f 34, a = 0.90 m/s²; incline register: 10 kg rough 37° μ_k 0.25 → a = 4 m/s²; formula wall ≥ 14 rows. g = 10 m/s².
