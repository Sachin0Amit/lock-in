# BRIEF seat 404 — lesson 4.4 'Friction at First Pass' (part-pf404.ts, letter J)

Read `docs/research/pf-ch04-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch04-wip/part-pf404.ts`; export `lessonPf404`; harness `v-pf404.ts`.
- id `pf-friction-at-first-pass`, number `4.4`, title `Friction at First Pass`.
- concepts (exact, 7): `['static friction', 'kinetic friction', 'coefficient of friction', 'self-adjusting friction', 'angle of friction', 'angle of repose', 'direction of friction']`
- sources (exact): `['cengage-p1-newton-friction', 'ncert-class9-force-laws']`
- prerequisites: `['pf-the-free-body-ledger']`

## Arc (sections in order)
1. **Opening (2 paras):** the ledger of 4.3 drew smooth contacts — an idealisation. Real surfaces grip. Link to `pf-the-free-body-ledger`. Friction is the tangential component of the contact force; the normal reaction was its perpendicular sibling.
2. **Where friction comes from (honest microscopic view):** surfaces touch only at scattered peaks (microscopic contact area thousands of times smaller than the apparent one); the peaks cold-weld; sliding snaps the welds — friction is ultimately electrical interaction between atoms. One figure: the magnified-contact schematic (two rough plates, welded peaks highlighted).
3. **Static vs kinetic — the three properties:** (1) at rest, static friction exactly balances the applied tangential force; (2) it has a ceiling: f_s ≤ μ_s N, equality at the verge of slipping; (3) once sliding, friction drops to f_k = μ_k N, usually μ_k < μ_s. THE F–f GRAPH (body figure): applied force on the x-axis, friction on the y — a 45° line to the peak μ_s N = 30 N, then the drop to the μ_k N = 25 N plateau (10 kg block, μ_s = 0.3, μ_k = 0.25).
4. **Self-adjusting static friction (worked example):** the 10 kg block: push 12 N → f = 12 N; push 25 N → f = 25 N (both below the 30 N ceiling — the block stays put); push 40 N → breaks away, slides under f_k = 25 N, net 15 N, a = 1.5 m/s². μ_s from breakaway: a 100 N block first moves at 25 N ⇒ μ_s = 0.25.
5. **Direction rules:** kinetic friction opposes RELATIVE motion (velocity of the body relative to the surface); static friction opposes IMPENDING relative motion. The block-on-accelerating-truck register: truck accelerates at 3 m/s², μ_s = 0.4 ⇒ friction is the ONLY horizontal force on the block; needed f = 3m, ceiling 4m — holds; past a = 4 m/s² the block slides backward relative to the truck. Friction can point FORWARD (it accelerates) — the "friction always opposes motion" misconception, named and killed.
6. **Walking and the wiper (the everyday register):** walking: the shoe pushes the ground backward, the ground pushes the shoe FORWARD (static — the foot does not slide); max walking acceleration = μ_s g = 5 m/s² for μ_s = 0.5; ice (μ ≈ 0) makes the push unanswerable. The windshield wiper: the blade must PRESS on the glass so kinetic friction can sweep the water film — no normal press, no friction, no cleaning; and the wiper arm's pivot survives the drag because STATIC friction holds its fastenings — one everyday machine, both frictions at once.
7. **Angle of friction and angle of repose:** tan φ = μ (φ = 26.57° for μ = 0.5 — the angle the total contact force makes with the normal at the slipping verge); angle of repose: the incline angle at which a block just starts to slide, θ_r = φ — μ_s = tan 30° = 0.577 ⇒ the block rests on any incline up to 30° and slides past it. The two angles are the same physics seen twice.
8. **Close (1 para):** with friction lawed, the full problem engine can run — blocks, planes, pulleys, the classics — next lesson (`pf-blocks-planes-and-pulleys`).

## Quiz key [1,2,0,3,1] — item plan
1. (key 1) Push 25 N on the 10 kg block (μ_s = 0.3): friction is 25 N and the block stays at rest.
2. (key 2) Once sliding, kinetic friction is independent of speed.
3. (key 0) Block on a truck accelerating at 3 m/s² (μ_s = 0.4): static friction acts FORWARD and the block rides along.
4. (key 3) μ = 0.5: angle of repose ≈ 26.57°... careful — make this one about tan φ: the angle of friction φ satisfies tan φ = μ.
5. (key 1) Walking is possible because the ground pushes the shoe forward (static friction).

## Exercises (12, L1..L6 × 2)
L1: f_s vs f_k statements; μ from f/N; L2: the 100 N breakaway at 25 N → μ_s = 0.25; the f–F graph read; L3: the 12/25/40 N self-adjusting ladder (12, 25, then break: f_k = 25, net 15, a = 1.5 m/s²); 100 N push on 10 kg with μ_k = 0.25 → a = 7.5 m/s²; L4: truck-at-3 m/s² register (holds; slips past 4); walking max a = 5 m/s² (μ 0.5); L5: angle of repose θ_r with μ_s = 0.577 → 30°; angle of friction for μ = 0.5 → 26.57°; L6: kinetic friction speed-independence (30 N at any speed for μ_k = 0.3 on 10 kg); the wiper two-friction analysis.

## Figure plan (body ≥ 2; solution figures where they aid)
- BODY 1 (the f–F graph): axes honest (F applied horizontal, f friction vertical), 45° static line to the 30 N peak at F = 30 N, the vertical drop to the 25 N kinetic plateau — the chapter's most-quoted graph, drawn to scale.
- BODY 2 (magnified contact): two rough surfaces in section, welded peaks marked, arrow showing the shear — caption on the cold-weld origin.
- BODY 3 (optional walking FBD): shoe, ground, the backward push and forward friction pair.
- SOLUTION figures: the self-adjusting ladder (three mini-FBDs at F = 12, 25, 40 N) for the L3 item; the incline at the angle of repose with the component ledger for the L5 item.

## Pinned numbers (pre-verified; quote exactly)
μ_s = 0.25 (100 N block, 25 N breakaway); 10 kg register: μ_s 0.3 (ceiling 30 N), μ_k 0.25 (f_k = 25 N): F = 12 → f 12; F = 25 → f 25; F = 40 → slides, net 15, a = 1.5 m/s²; 100 N push, μ_k 0.25, 10 kg → a = 7.5 m/s²; truck a = 3, μ_s 0.4 → holds (3 ≤ 4), slips past 4; walking max a = μ_s g = 5 m/s² (μ 0.5); φ = 26.57° for μ = 0.5; repose: μ_s = tan 30° = 0.577 → 30°; μ_k 0.3 on 10 kg → f_k = 30 N at ANY speed. g = 10 m/s².
