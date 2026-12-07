# BRIEF seat 402 — lesson 4.2 'F = ma and Action-Reaction' (part-pf402.ts, letter H)

Read `docs/research/pf-ch04-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch04-wip/part-pf402.ts`; export `lessonPf402`; harness `v-pf402.ts`.
- id `pf-f-ma-and-action-reaction`, number `4.2`, title `F = ma and Action-Reaction`.
- concepts (exact, 7): `["Newton's second law", 'linear momentum', "Newton's third law", 'impulse', 'conservation of momentum', 'recoil', 'rocket thrust']`
- sources (exact): `['cengage-p1-newton-nofriction', 'ncert-class9-force-laws']`
- prerequisites: `['pf-inertia-and-the-first-law']`

## Arc (sections in order)
1. **Opening (2 paras):** the first law told WHEN force acts (net zero ⇔ no change); the second law says HOW MUCH change a given force buys. Opens by linking to `pf-inertia-and-the-first-law` (the stage is set; now the ledger of motion).
2. **Momentum first:** p = mv, vector, direction of v; the "quantity of motion"; 4 kg at 2.5 m/s carries 10 kg m/s.
3. **The second law, honestly derived:** verbatim intent — rate of change of momentum is proportional to the net force, in the force's direction: F = dp/dt; constant mass ⇒ F = ma. Derivation block (kind 'derivation'): from Δp/Δt through proportionality to F = kma and the definition of the newton (1 N = 1 kg m/s², k = 1 by unit choice). Vector law: components ΣFx = max etc. The 2.5 kg under 12 N → 4.8 m/s² worked check.
4. **Impulse:** J = ∫F dt = Δp; area under the F-t curve; the F-t triangle (40 N peak over 0.5 s → J = 10 N s; on 4 kg → Δv = 2.5 m/s). Why impulses dominate collisions: huge forces, tiny times, weight negligible during contact.
5. **Collision arithmetic (2 worked examples):** (a) crash: 1200 kg hits a wall at 15 m/s and rebounds at 3 m/s, contact 0.15 s → |Δp| = 1200 × 18 = 21,600 kg m/s, F_avg = 144,000 N (impulse approximation, sign bookkeeping shown); (b) ball 0.5 kg falls 20 m (g = 10) → lands at 20 m/s, Δp = 10 kg m/s, 0.02 s contact → F_avg = 500 N upward.
6. **The third law:** action-reaction equal, opposite, ON DIFFERENT BODIES — the pair never cancels inside one free-body diagram. Walking, swimming, a gun's kick. The recoil register: gun 4 kg fires 10 g bullet at 400 m/s → V = 1 m/s backward; astronaut 80 kg throws 2 kg wrench at 6 m/s → 0.15 m/s recoil; girl 60 kg leaps from a 120 kg boat at 3 m/s → boat 1.5 m/s.
7. **Conservation of momentum:** ΣF_ext = 0 ⇒ Σp constant (follows from the second law alone). The marble-stream hover (worked): a 20 g disc hovers under a stream of 10 marbles/s, each 2 g, rebounding at the same speed — the rate-of-momentum ledger 2 × (10/s) × 0.002 kg × v = 0.02 kg × 10 ⇒ v = 5 m/s.
8. **Rockets:** thrust F = v_rel (dm/dt) — 2000 m/s exhaust at 2.5 kg/s → 5,000 N; the system LOSES mass so a constant thrust means GROWING acceleration; conservation-of-momentum reading (burnt gas down, rocket up); honest note that the deep treatment (variable-mass integration) belongs to the mechanics book, this is the first pass.
9. **Close (1 para):** with F = ma in hand, the next lesson builds the physicist's bookkeeping tool — the free-body diagram — and the common forces it draws (`pf-the-free-body-ledger`).

## Quiz key [0,3,1,2,0] — item plan
1. (key 0) 2.5 kg under a net 12 N → 4.8 m/s².
2. (key 3) Action-reaction pair forces act on → different bodies (never cancel on one FBD).
3. (key 1) Impulse of the 40 N-peak, 0.5 s triangle → 10 N s.
4. (key 2) Gun 4 kg fires 10 g at 400 m/s → recoil speed 1 m/s.
5. (key 0) Rocket thrust 2000 m/s × 2.5 kg/s = 5,000 N.

## Exercises (12, L1..L6 × 2)
L1: p = mv evaluations (4 kg at 2.5 → 10; 0.5 kg at 20 → 10); second-law statement check; L2: 12 N on 2.5 kg → 4.8 m/s²; F-t triangle J = 10 N s, Δv on 4 kg = 2.5 m/s; L3: crash numbers (21,600 / 144,000 N); ball-drop (20 m/s, 10 kg m/s, 500 N); L4: gun recoil 1 m/s; astronaut 0.15 m/s; boat 1.5 m/s; L5: marble hover v = 5 m/s (the rate ledger); L6: rocket thrust 5,000 N + the mass-loss note (acceleration grows as mass falls); a two-collision comparison (same Δp, different Δt → different F_avg).

## Figure plan (body ≥ 2; solution figures where they aid)
- BODY 1 (F = dp/dt → F = ma panel): the p-t graph with two tangent slopes (α at t₁, β at t₂) labelled as the forces at those instants — honest slopes drawn from pinned points.
- BODY 2 (action-reaction pair strip): gun+bullet, swimmer+water, walking shoe — each pair with the two opposite arrows on the TWO bodies, caption: pairs never cancel one FBD.
- BODY 3 (optional rocket ledger): exhaust down / rocket up with the thrust formula and the 2,000 × 2.5 = 5,000 N ledger.
- SOLUTION figures: the crash Δp number line (+15 → −3 with the 18 m/s swing bracketed) for the L3 item; the F-t triangle with J as the shaded area for the L2 item.

## Pinned numbers (pre-verified; quote exactly)
2.5 kg, 12 N → 4.8 m/s²; 1 N = 1 kg m/s²; crash 1200 kg, 15→−3 m/s, 0.15 s → 21,600 / 144,000 N; ball 0.5 kg, 20 m, 20 m/s, 10 kg m/s, 0.02 s → 500 N; marbles: 20 g disc, 10/s × 2 g, v = 5 m/s; gun 4 kg / 10 g / 400 m/s → 1 m/s; astronaut 80 kg / 2 kg / 6 m/s → 0.15 m/s; boat 60 kg / 120 kg / 3 m/s → 1.5 m/s; F-t triangle 40 N × 0.5 s → J = 10 N s, on 4 kg → 2.5 m/s; thrust 2000 m/s × 2.5 kg/s = 5,000 N. g = 10 m/s².
