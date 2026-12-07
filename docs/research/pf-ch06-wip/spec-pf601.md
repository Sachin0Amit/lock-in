# BRIEF seat 601 — lesson 6.1 'Work and Its Angle' (part-pf601.ts, letter S)

Read `docs/research/pf-ch06-wip/SPEC_CORE.md` FIRST and obey every rule. This brief adds YOUR arc.
REFERENCE EXTRACTS ON DISK (study before writing; study-never-reproduce absolute): `docs/research/pf-ch06-wip/p1-ch8-ref.txt` (Cengage P1 ch.8 'Work, Energy and Power' scan transcription — sections 8.1-8.3 cover work done, nature of work done, frame dependence) + `docs/research/pf-ch06-wip/ncert-class9-work-energy-register.txt` (the NCERT class 9 ch.11 register). Quote only the PINNED numbers below; the extracts are for structure, register and verification.

## Identity
- File: `docs/research/pf-ch06-wip/part-pf601.ts`; export `lessonPf601`; harness `v-pf601.ts`.
- id `pf-work-and-its-angle`, number `6.1`, title `Work and Its Angle`.
- concepts (exact, 7): `['work', 'joule', 'work by a constant force', 'angle between force and displacement', 'positive negative zero work', 'frame of reference', 'dot product register']`
- sources (exact): `['cengage-p1-work-energy-power', 'ncert-class9-work-energy']`
- prerequisites: `['pf-f-ma-and-action-reaction']`

## Arc (sections in order)
1. **Opening (2 paras):** ch.5 closed with gravity's pull; now the ledger that prices every push and pull — work. Link to `pf-f-ma-and-action-reaction` (force) and name the everyday-vs-physics gap (holding a load is tiring but does zero physics-work). Ch.6's map: work → energy → power → the machines that trade force for distance.
2. **The definition, verbatim:** constant force F at angle θ to displacement s: W = F s cos θ. Equation block + both readings (force-component times displacement; displacement-component times force) + the dot-product register W = F·s. 1 joule = 1 N m (definition callout).
3. **The sign census:** positive (0° ≤ θ < 90°, force favors motion — the lifted load's lift), negative (90° < θ ≤ 180°, friction on a slide, gravity on the way up), zero (three ways: F ⊥ s — the head-load coolie and the circular-motion centripetal pair; s = 0 — the wall push; F = 0 — free space). Table of the sign census.
4. **Angle arithmetic (worked):** 10 N at 60° over 5 m → 25 J; 100 N at 30° over 5 m → 433 J; friction 4 N over 3 m against → −12 J; the 20 kg crate flat-pull (gravity 0, normal 0 — both perpendicular).
5. **Work depends on the frame (Cengage 8.2 register):** the force stays, the displacement changes between observers — the same push read from the ground and from a moving trolley gives different work. The honest one-line law: work is not frame-invariant; energy bookkeeping must stay in one frame at a time.
6. **Worked examples (2-3, Cengage connective style):** (a) the 25 J angle push digit by digit; (b) the sign census sorted; (c) the two-observer trolley read (pinned numbers only).
7. **Close (1 para):** work deposited where? Energy — the account it fills: `pf-energy-forms-and-conservation`.

## Quiz key [1,0,3,2,0] — item plan
1. (key 1) θ = 90° → work zero regardless of force size.
2. (key 0) W = F s cos θ (the angle enters as cosine).
3. (key 3) Friction on a sliding block does negative work.
4. (key 2) 10 N at 60° over 5 m = 25 J.
5. (key 0) Work depends on the observer's frame (displacement changes).

## Exercises (12, L1..L6 x 2)
L1: definition checks; 1 J = 1 N m; the three zero-work ways. L2: simple W = Fs (aligned) reads; sign sorts. L3: the 25 J and 433 J angle registers; the −12 J friction read. L4: doubling s or F (linearity); θ ladders (0°, 60°, 90°, 180°) on the same 10 N/5 m pair. L5: component decomposition W = (F cos θ)s vs F(s cos θ) same result; the net-work linearity (ΣF)·s for two pinned forces. L6: the frame-dependence reflection (a box on a moving belt: friction's work in ground vs belt frame, pinned numbers); the two-traps warn (cos not sin; s is displacement not distance-along-path).

## Figure plan (body >= 2; solution figures where they aid)
- BODY 1 (the angle geometry): force vector F at θ above a horizontal displacement s, the F cos θ and F sin θ components dashed, the W = Fs cos θ chip.
- BODY 2 (the sign census strip): three mini-panels — θ < 90° (+), θ = 90° (0), θ > 90° (−) with one-line captions inside the SVG.
- SOLUTION figures: the angle-push ledger for the L3 item; the θ-ladder for the L4 item.

## Pinned numbers (pre-verified 68/68; quote exactly)
W = F s cos θ; 1 J = 1 N m; 10 N at 60° over 5 m → 25 J; 100 N at 30° over 5 m → 433 J; friction 4 N over 3 m against → −12 J; θ = 90° → 0; θ = 180° → −F s; doubling s doubles W; work frame-dependent (inertial frames).
