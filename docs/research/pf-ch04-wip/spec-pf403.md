# BRIEF seat 403 — lesson 4.3 'The Free-Body Ledger' (part-pf403.ts, letter I)

Read `docs/research/pf-ch04-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.

## Identity
- File: `docs/research/pf-ch04-wip/part-pf403.ts`; export `lessonPf403`; harness `v-pf403.ts`.
- id `pf-the-free-body-ledger`, number `4.3`, title `The Free-Body Ledger`.
- concepts (exact, 7): `['free-body diagram', 'weight', 'normal reaction', 'tension', 'equilibrium of a particle', "Lami's theorem", 'apparent weight']`
- sources (exact): `['cengage-p1-newton-nofriction', 'ncert-keph105-laws-motion']`
- prerequisites: `['pf-f-ma-and-action-reaction']`

## Arc (sections in order)
1. **Opening (2 paras):** F = ma is a law; the free-body diagram is the LEDGER that makes it usable. Link to `pf-f-ma-and-action-reaction`. Isolate the body, draw every EXTERNAL force on it (never the forces it exerts on others), resolve, apply ΣF = ma per axis.
2. **The common-force census (table):** weight W = mg (down; 5 kg → 50 N), normal reaction N (perpendicular to the contact surface, a PUSH — can never pull), tension T (along a string, a PULL — a string can never push), friction (tangential — preview of 4.4). One row each: symbol, direction rule, the classic mistake.
3. **Normal reaction in different situations (figure-driven):** block on a floor (N = 50 N for the 5 kg), block on a 37° incline (N = mg cos θ = 80 N for 10 kg — register cos 37° = 0.8), sphere against a wall on a 30° incline (N_incline = 100/cos 30° = 115.47 N, N_wall = 57.74 N — the wall exists because the incline pushes the sphere INTO it), two blocks stacked (each interface owns its own N). The lesson: N is whatever the surface must push with — it is COMPUTED from ΣF = ma, never assumed equal to mg.
4. **Tension through strings and pulleys (figure-driven):** massless string ⇒ same T throughout; over a frictionless pulley T is unchanged, and the pulley's hook feels 2T₁ = T₃; two-pulley gallery from the register. The man-in-cabin worked example: man 60 kg in a 40 kg cabin holding the rope that carries the cabin over an overhead pulley: 2T = (60+40)×10 ⇒ T = 500 N; the floor pushes the man N = 600 − 500 = 100 N.
5. **Equilibrium and Lami's theorem:** ΣF = 0 ⇔ rest; concurrent forces; Lami: P/sin α = Q/sin β = R/sin γ (α opposite P etc.). Worked: the three-string knot holds 30 kg — C vertical (T_C = 300 N), B at 37° above the horizontal (T_B = 300/0.6 = 500 N), A horizontal (T_A = 500 × 0.8 = 400 N); Lami cross-check with angles 143°/90°/127° and the register sin 37° = 0.6, cos 37° = 0.8 (state the register rounding openly; exact trig gives 498.5, the 3-4-5 register says 500).
6. **The five-step method (numbered list, the Cengage problem-solving ladder):** draw the system; choose axes per body; isolate and draw the FBD; write ΣF = ma per axis; solve and CHECK (extreme values, signs, units).
7. **Apparent weight (the elevator register):** N = m(g ± a): 50 kg person, a = 2 m/s² up → 600 N; down → 400 N; free fall (a = g) → 0 N (weightlessness taster — honest note: gravity still acts; the SCALE reads zero because it is in free fall with you). The Atwood machine as the two-body elevator twin: 5 kg and 3 kg over a frictionless pulley → a = (5−3)×10/8 = 2.5 m/s², T = 2×5×3×10/8 = 37.5 N.
8. **Close (1 para):** the ledger complete for smooth contacts; the one force deliberately deferred — friction, self-adjusting and sly — owns the next lesson (`pf-friction-at-first-pass`).

## Quiz key [3,1,0,2,3] — item plan
1. (key 3) A string can exert → only a pull (tension), never a push.
2. (key 1) 10 kg block on a 37° incline: normal reaction 80 N (register cos 37° = 0.8).
3. (key 0) Elevator 50 kg accelerating down at 2 m/s²: scale reads 400 N.
4. (key 2) Three-string knot of the register: tension in the 37° string → 500 N.
5. (key 3) The V-groove cylinder (walls at 60°): each wall pushes with N = W.

## Exercises (12, L1..L6 × 2)
L1: W = mg evaluations (5 kg → 50 N); normal-direction statements; L2: FBD drawing census (which forces on a block on an incline); Atwood a and T (2.5 m/s², 37.5 N); L3: sphere-on-incline-against-wall (115.47 N, 57.74 N); man-in-cabin (T = 500 N, N = 100 N); L4: three-string Lami (300/500/400 N); elevator ladder (600/400/0 N); L5: pulley-hook T₃ = 2T₁ arithmetic with the register numbers; L6: two Atwood variants (6 kg + 4 kg → a = 2 m/s², T = 48 N; and the 5+3 register) + a scale-in-lift reasoning item (40 kg at a = 5 down → 200 N, half weight).

## Figure plan (body ≥ 2; solution figures where they aid)
- BODY 1 (normal-reaction gallery, 3 panels): floor contact (N up = 50 N), 37° incline (N = 80 N perpendicular), sphere-in-corner (N_incline 115.47 N, N_wall 57.74 N) — one caption naming the law: N is computed, never assumed.
- BODY 2 (tension through the pulleys): the two-pulley two-block register with T₁, T₂, T₃ labelled and the hook balance T₃ = 2T₁.
- BODY 3 (optional elevator ladder): three elevator states (up 2, down 2, free fall) with the N values 600/400/0 N.
- SOLUTION figures: the three-string knot FBD with the 143°/90°/127° angles for the L4 item; the Atwood pair FBDs (5 kg, 3 kg, a = 2.5, T = 37.5) for the L2 item.

## Pinned numbers (pre-verified; quote exactly)
5 kg → W = 50 N; 10 kg on 37° → N = 80 N (cos 37° = 0.8 register); sphere: N_incl = 115.47 N, N_wall = 57.74 N; three strings: 300/500/400 N with sin 37° = 0.6 (exact trig 498.5 stated); elevator 50 kg: 600/400/0 N; Atwood 5+3: a = 2.5 m/s², T = 37.5 N; man-in-cabin: T = 500 N, N = 100 N; V-groove 60°: N = W; Atwood 6+4: a = 2, T = 48 N; 40 kg at a = 5 down → 200 N. g = 10 m/s².
