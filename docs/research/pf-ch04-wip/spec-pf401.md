# BRIEF seat 401 — lesson 4.1 'Inertia and the First Law' (part-pf401.ts, letter G)

Read `docs/research/pf-ch04-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch04-wip/part-pf401.ts`; export `lessonPf401`; harness `v-pf401.ts`.
- id `pf-inertia-and-the-first-law`, number `4.1`, title `Inertia and the First Law`.
- concepts (exact, 7): `['force', 'inertia', "Newton's first law", 'inertial frame', 'equilibrium', 'contact and field forces', 'mass as the measure of inertia']`
- sources (exact): `['cengage-p1-newton-nofriction', 'ncert-class9-force-laws']`
- prerequisites: `['pf-motion-graphs-read-honestly']` (ch.3's graph reading feeds the equilibrium-of-motion idea)

## Arc (sections in order)
1. **Opening (2 paras):** motion described (ch.3) vs motion EXPLAINED — the cause question. The chapter hand-off: ch.3's kinematics asked where/when; this chapter asks why motion changes. Link explicitly to `pf-motion-graphs-read-honestly` (slopes showed acceleration; now we ask what PRODUCES it).
2. **What a force is:** interaction of a body with its environment; a push or a pull; the four tries (produces/tries to produce motion; stops/tries to stop; changes/tries to change direction; changes shape — the "tries to" is the honest qualifier: force does not always cause motion). Classification: contact forces (tension, normal reaction, friction) vs field forces (weight/gravity, electrostatic) — a two-column table with one everyday example each.
3. **Inertia, the three dresses:** inertia of rest (bus starts → passengers thrown backward; coin on card over glass — strike the card, the coin drops in), inertia of motion (jumping off a moving train → fall forward; athlete's run-up before a long jump), inertia of direction (mud off a rotating wheel flies tangentially; car turns, passengers slew outward). Mass measures inertia — heavier body, greater inertia.
4. **The first law, verbatim and read honestly:** "a body continues in its state of rest or of uniform motion in a straight line unless acted upon by an external unbalanced force." Rest and constant velocity are EQUIVALENT states — neither needs a force to sustain it (the Aristotle-vs-Galileo-vs-Newton arc, one historical callout: Galileo's inclined-plane thought experiment as the law's seed, Newton's 1687 Principia as its print debut).
5. **Inertial frames:** a frame where the first law holds; any frame moving at constant velocity relative to an inertial frame is inertial; the Earth is a good approximation; an accelerating frame is NOT (coffee tilts in a train braking at 2 m/s²). Ties to the relativity preview (honest one-liner: the deep book owns the full story).
6. **Equilibrium, both dresses:** ΣF = 0 ⇔ a = 0 covers BOTH rest (static) and uniform motion (dynamic). The 1500 kg car at a constant 20 m/s has NET force zero — engine force balancing drag and friction — motion needs no NET force, only a CHANGE of motion does.
7. **Worked examples (2-3, Cengage connective style):** (a) the bus brakes from 20 m/s to rest in 4 s → deceleration 5 m/s²; a frictionless passenger keeps 20 m/s (first law) — hence seat belts: a 60 kg passenger needs a belt force of 300 N to decelerate with the bus; (b) the two-string snap: mass M = 2 kg hangs from string A, string B below it; a steady pull breaks A (T_A = T_B + Mg → tension in A exceeds B by 20 N) while a sudden jerk breaks B (inertia of rest stops the force from transmitting) — the classic dinner-table physics; (c) the coin-on-card arithmetic: card yanked in 0.15 s, friction 0.4 N on a 20 g coin → coin speed just 3 m/s while the card flies away.
8. **Close (1 para):** the first law defines the stage (inertia + inertial frames); the QUANTITATIVE law — how much force for how much change — is the second law, the very next lesson (`pf-f-ma-and-action-reaction`).

## Quiz key [2,0,3,1,2] — item plan
1. (key 2) Why passengers lurch backward when a bus starts → inertia of rest. 
2. (key 0) Mud leaving a wheel travels → tangentially (inertia of direction).
3. (key 3) A crate slides at constant velocity across a frictionless floor → net force on it is zero.
4. (key 1) Mass measures → inertia.
5. (key 2) The two-string pull: steady pull breaks → the upper string A.

## Exercises (12, L1..L6 × 2) — every answer uses ONLY pinned numbers
L1: definitions (inertia; first law statement check); L2: classify forces contact/field; bus-passenger direction; L3: 1500 kg constant-velocity car net force (0); coin-card 0.4 N × 0.15 s on 20 g → 3 m/s; L4: two-string M = 2 kg (T_A − T_B = 20 N; steady breaks A, jerk breaks B); L5: belt force 60 kg × 5 m/s² = 300 N; inertial-frame census (train at constant 25 m/s vs accelerating 2 m/s²); L6: p = mv taster (4 kg at 2.5 m/s → 10 kg m/s) + the 10 N on 2 kg vs 5 kg comparison (a = 5 vs 2 m/s² — mass as inertia measure).
≥2 of the 12 carry a solution figure (see below).

## Figure plan (body ≥ 2; solution figures where they aid)
- BODY 1 (three-panel inertia strip): three mini-scenes side by side — bus start (passenger lurch), wheel with tangential mud arrow, train jump (forward fall) — one honest caption.
- BODY 2 (two-string snap): the M-on-strings A/B setup with both break modes labelled (steady → A; jerk → B) and the T_A = T_B + Mg ledger.
- SOLUTION figures: the coin-card timing strip (0.15 s contact, 3 m/s coin) for the L3 item; the belt-force FBD (60 kg, 300 N) for the L5 item.

## Pinned numbers (all pre-verified 66/66 in scripts/pin_check_pf4.py — quote them exactly)
20 m/s→rest in 4 s ⇒ 5 m/s²; belt 60 kg × 5 = 300 N; T_A − T_B = Mg = 20 N (M = 2 kg); wheel rim 0.5 m at 4 rad/s → 2 m/s tangential; 1500 kg at constant 20 m/s → net force 0; p = 4 × 2.5 = 10 kg m/s; 10 N on 2 kg → 5 m/s², on 5 kg → 2 m/s²; train 25 m/s constant (inertial) vs 2 m/s² (not); coin 20 g, 0.4 N, 0.15 s → 3 m/s. g = 10 m/s² stated openly.
