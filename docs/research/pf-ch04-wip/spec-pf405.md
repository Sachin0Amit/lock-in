# BRIEF seat 405 — lesson 4.5 'Blocks, Planes and Pulleys' (part-pf405.ts, letter K)

Read `docs/research/pf-ch04-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch04-wip/part-pf405.ts`; export `lessonPf405`; harness `v-pf405.ts`.
- id `pf-blocks-planes-and-pulleys`, number `4.5`, title `Blocks, Planes and Pulleys`.
- concepts (exact, 7): `['inclined plane', 'pull versus push', 'minimum force to move', 'two-block systems', 'rolling without net force', 'pulley constraint', 'Atwood machine']`
- sources (exact): `['cengage-p1-newton-friction', 'cengage-p1-newton-nofriction']`
- prerequisites: `['pf-friction-at-first-pass']`

## Arc (sections in order)
1. **Opening (2 paras):** all four laws and both frictions are now in hand — this seat is the PROBLEM ENGINE: the classic configurations every exam draws. Link to `pf-friction-at-first-pass`.
2. **The inclined plane, smooth then rough (figure-driven):** tilt gravity: mg sin θ along, mg cos θ into the plane; N = mg cos θ. Smooth 30°: a = g sin 30° = 5 m/s², N = 86.6 N (10 kg). Rough 37° with μ_k = 0.25: a = g(sin θ − μ_k cos θ) = 10(0.6 − 0.2) = 4 m/s². Holding at rest needs μ_s ≥ tan 37° = 0.75 (the angle-of-repose twin from 4.4).
3. **Pull is easier than push (the 37° register, worked):** same 50 N force at 37°, same 10 kg block, μ_k = 0.3: PULL (37° above horizontal) lifts: N = 100 − 30 = 70 N, f_k = 21 N, net = 40 − 21 = 19 N → a = 1.9 m/s²; PUSH (37° below) presses: N = 130 N, f_k = 39 N, net = 1 N → a = 0.1 m/s². The pull wins because its vertical component UNLOADS the contact. Full worked example with both FBDs.
4. **Minimum force to move a block (derivation block):** force F at angle α above horizontal on a block (mass m, friction μ): motion impends when F cos α = μ(mg − F sin α) ⇒ F = μmg/(cos α + μ sin α); minimise over α: dF/dα = 0 ⇒ tan α = μ ⇒ α = φ (the angle of friction!); then F_min = mg sin φ = μmg/√(1+μ²). For 10 kg and μ = 0.5: F_min = 100 × 0.5/√1.25 = 44.72 N at α = 26.57°. The answer USES the angle of friction — 4.4's φ returns as the optimal pull angle.
5. **Two blocks in contact (the friction-existence law):** the stacked pair on a SMOOTH 37° incline: both would slide at g sin 37° = 6 m/s² even with zero contact friction, so NO contact friction exists between them (their accelerations match; nothing to resist). But on a smooth floor with F = 24 N applied to the lower block B (4 kg) with A (2 kg) on top: both move at a = 24/6 = 4 m/s², and A can only accelerate if friction drags it: f = 2 × 4 = 8 N forward, needing μ_s ≥ 8/20 = 0.4. THE LAW (callout): contact friction between two bodies exists exactly when their accelerations WOULD otherwise differ. This is planned-title 8's honest core.
6. **Rolling without net force:** an object already rolling on a level ideal surface needs NO net force to KEEP rolling (constant velocity is an equilibrium state — the first law again, wearing wheels); force is needed only to CHANGE the rolling (speed up, slow, turn). The "something must be pushing it along" intuition is the Aristotelian ghost — named and exorcised.
7. **Pulleys and constraints (figure-driven):** fixed pulley redirects tension (T same throughout the massless rope); movable pulley shares the load: 20 kg load on a movable pulley → each strand carries 100 N, and the hand moves twice the load's speed (the constraint: rope length is constant, so the hand pays 2:1). The Atwood machine: 6 kg and 4 kg → a = (6−4)×10/10 = 2 m/s², T = 48 N; the 5+3 register from 4.3 (a = 2.5, T = 37.5) cross-referenced.
8. **Close (1 para):** the engine is warm — the chapter's last seat collects every law and every configuration into one working register (`pf-the-chapter-in-one-register`).

## Quiz key [0,1,3,2,0] — item plan
1. (key 0) Smooth 30° incline, 10 kg: a = 5 m/s².
2. (key 1) Pull beats push at the same angle because the pull's vertical component reduces the normal reaction.
3. (key 3) The minimum force to move a 10 kg block (μ = 0.5) is 44.72 N, applied at 26.57° above the horizontal.
4. (key 2) Two blocks stacked on a smooth 37° incline slide together at g sin 37° with zero contact friction between them.
5. (key 0) Atwood 6 kg + 4 kg: a = 2 m/s².

## Exercises (12, L1..L6 × 2)
L1: component reads (mg sin 30°, mg cos 30°); fixed-pulley tension statement; L2: smooth 30° (a = 5, N = 86.6 N); rough 37° μ_k 0.25 (a = 4 m/s²); L3: pull vs push (1.9 vs 0.1 m/s²); hold-on-incline μ_s ≥ 0.75; L4: minimum force 44.72 N at 26.57°; two-block floor register (a = 4, f = 8 N, μ_s ≥ 0.4); L5: movable pulley (100 N per strand, hand 2× speed); Atwood 6+4 (a = 2, T = 48); L6: the friction-existence law applied to a new pair (the stacked-on-incline zero-friction case explained); rolling-needs-no-force reasoning (the Aristotelian ghost).

## Figure plan (body ≥ 2; solution figures where they aid)
- BODY 1 (the incline component machine): one 37° incline with the weight triangle resolved (mg sin θ along, mg cos θ into), N drawn perpendicular, friction arrow up the plane — the chapter's master figure.
- BODY 2 (pull vs push, two panels): same block, pull at 37° above (N = 70, f = 21) vs push at 37° below (N = 130, f = 39), both FBDs side by side with the nets 19 N and 1 N.
- BODY 3 (optional pulley constraint): the movable-pulley register with the two strands at 100 N and the 2:1 motion note.
- SOLUTION figures: the minimum-force FBD at the optimal angle α = 26.57° for the L4 item; the two-block FBD pair (A dragged by 8 N friction) for the L4/L6 items.

## Pinned numbers (pre-verified; quote exactly)
Smooth 30°, 10 kg: a = 5 m/s², N = 86.6 N; rough 37°, μ_k 0.25: a = 4 m/s²; hold needs μ_s ≥ tan 37° = 0.75; pull/push 50 N at 37°, 10 kg, μ_k 0.3: N 70/130, f 21/39, net 19/1, a 1.9/0.1; F_min = 44.72 N at 26.57° (μ 0.5, 10 kg); stacked on smooth 37°: a = 6 m/s² both, contact f = 0; floor pair A 2 kg on B 4 kg, F = 24 N: a = 4, f = 8 N, μ_s ≥ 0.4; movable pulley 20 kg: 100 N per strand; Atwood 6+4: a = 2, T = 48 N; Atwood 5+3 cross-ref: a = 2.5, T = 37.5 N. g = 10 m/s².
