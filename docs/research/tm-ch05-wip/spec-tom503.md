# SPEC tom503 — seat 5.3 'Velocity Ratio Bookkeeping'
# slug: tom-velocity-ratio-bookkeeping | id: tom503 | quiz key [4,0,1,4,2]
# Engine truth: scripts/pin_check_tm5.py (77 checks, 0 FAILURES).
# Palette/font family c503/f503. Word floor 6000. 6 body + 2 solution
# figures, code-computed SVG. STUDY-NEVER-REPRODUCE absolute.

## THE REGISTER (same SPUR-PAIR; the bookkeeping seat)
ω₁ = 20 rad s⁻¹ (190.986 rpm); t = 20, T = 40; ω₂ = 10 rad s⁻¹
(95.493 rpm); VR = T/t = 2 exactly; r = 50, R = 100 mm; a = 150 mm;
rb = 46.985, Rb = 93.969; v = ω₁·r = 1.0 m/s; p = 15.708 mm;
pb = πm·cosφ = 14.761 mm.
Contact ledger: KP = 12.646, PL = 11.490, KL = 24.136 mm; arc of
contact = KL/cosφ = 25.685 mm; ε = KL/pb = 1.635 (band 1.2–2.0 green;
stub ε = 1.347).
Sliding ledger: vs = (ω₁+ω₂)·QP = 30·QP — zero at P, linear; 0.379 m/s
at K (engagement start), 0.344 m/s at L (disengage), mid-approach
0.190 m/s. K > L (the approach tip slides faster).
Bookkeeping glance (lossless): torque ratio 2:1 — T_wheel = 2·T_pinion;
power identity P = ωT balances exactly (engine green); friction's real
tax rides the sliding legs (the lubrication case).

## NARRATIVE ARC (8-10 blocks + lead)
1. LEAD: the gearbox as a ledger — every mesh is an entry: speed in,
   torque out, a little sliding friction as the fee. This seat closes
   the chapter by pricing the whole mesh.
2. THE RATIO LAWS: ω₁/ω₂ = N₂/N₁ = D₂/D₁ = T₂/T₁ — four readings of one
   fact (inverse teeth). Our pair: 40/20 = 2 exactly; ω₂ = 20·(20/40) =
   10 rad s⁻¹; the rpm ledger 190.986 → 95.493. Internal gears: the same
   law with a sign flip; rack: the rotary-to-linear special case.
3. WHY THE RATIO IS EXACT: the pitch circles roll without slip at P —
   v = ω₁·r = ω₂·R = 1.0 m/s. The identity is the definition of the
   pitch circles; the involute's base-circle radii carry it (the 6%
   stretch identity stays 2.000 — the ratio is centre-distance-proof).
4. THE CONTACT LEDGER: the engagement window priced — path of approach
   KP = 12.646 mm (wheel tip K to P), path of recess PL = 11.490 mm,
   path of contact KL = 24.136 mm; arc of contact = KL/cosφ = 25.685 mm
   (the angle form); the window vs the base pitch pb = 14.761 mm:
   ε = KL/pb = 1.635 tooth-pairs in mesh — more than one pair always
   engaged, the load-sharing insurance.
5. THE SLIDING LEDGER: vs = (ω₁+ω₂)·QP — zero at the pitch point, linear
   to 0.379 m/s at the approach tip and 0.344 m/s at the recess tip; the
   sliding is the friction fee's driver and the reason lubricant rides
   the mesh; the approach leg slides faster than the recess leg (K > L).
6. THE TORQUE-POWER LEDGER (the lossless glance): P = ω·T conserved —
   T_wheel = T_pinion·(ω₁/ω₂) = 2·T_pinion; the engine identity green.
   The real tax: friction along the sliding legs; efficiency rides the
   profile finish and the lubrication regime (the qualitative glance the
   chapter promised — the full η ledger is ch.6's gear-train ground).
7. THE RATIO LADDER BEYOND THE PAIR: one pair's 2:1 as the unit of
   bookkeeping; compound trains multiply the entries; idlers change
   direction, not ratio; the stage-count decision (few big steps vs many
   small) is ch.6's opening question.
8. OBJECTIVES + TERMS recap (velocity ratio, pitch-line velocity, path
   of contact, arc of contact, contact ratio, sliding velocity, torque
   ratio, load sharing).

## FIGURES (6 body + 2 solution)
- f1 "the four readings of one ratio": one mesh drawn with the four
  ratio expressions pinned to their spots (teeth, diameters, rpm,
  angular rates) — the ledger card.
- f2 "the rolling pitch circles": both circles with v = 1.0 m/s arrows
  at P, the no-slip instant marked; the base circles behind them.
- f3 "the contact window": the line of action with KP/PL/KL segments to
  scale (12.646/11.490/24.136) and the base-pitch ticks (14.761) laid
  along it — ε = 1.635 made visible (2nd tick inside the window).
- f4 "the sliding profile": vs vs position (QP from −17.101 to +12.646),
  the linear V with zero at P, K/L values pinned (mm→m/s scale).
- f5 "the torque-power ledger": ω halved, torque doubled, power flat —
  the balance bar chart at constant P (lossless).
- f6 "the ratio ladder": the 2:1 unit, then a compound sketch (2×2 = 4:1
  and 2×3 = 6:1 entries) — the ch.6 bridge.
- s1 (L3 flagship): the ε arithmetic diagram — KL 24.136 laid against
  pb 14.761 with the 1.635 readout (the load-sharing picture).
- s2 (L5/L6): the sliding-fee picture — the mesh with the sliding zones
  shaded by the vs law (darker near the tips, zero band at P).

## EXERCISES (15, L1..L6 census 3/3/3/3/2/1; steps-array solutions)
L1 recall (the four ratio readings; the pitch-point no-slip law; which
quantity is zero at P). L2 register arithmetic (ω₂ = 10; n₂ = 95.493
rpm; v = 1.0 m/s; pb = 14.761). L3 the contact ledger (KL = 24.136;
arc = 25.685; ε = 1.635; why ε > 1 matters). L4 the sliding law (vs at
QP = 10 mm → 0.300 m/s; K 0.379 vs L 0.344; which leg is dearer). L5
the torque ledger (T_wheel = 2·T_pinion at constant power; the P = ωT
identity; the direction of the friction fee). L6 capstone: the
bookkeeping chain — given 5 kW at ω₁ = 20, the wheel torque 500 N·m
(lossless: T = P/ω = 5000/10 = 500), the ratio ladder to 6:1 with a
second 3:1 stage. Solution figures s1 on L3, s2 on L4/L5.

## QUIZ (5 items, key [4,0,1,4,2], explains ≥ 60 chars)
Cover: the inverse-teeth law, the no-slip point, the contact-ratio
arithmetic, the sliding-velocity law's zero, the torque-power balance.

## SOURCES ARRAY
khurmi-gupta-theory-of-machines-ch12 / khk-involute-gear-reference /
wikipedia-involute-gear / gate-2026-me-syllabus. Engine:
scripts/pin_check_tm5.py; SOURCE_LOG key eng-tm-ch05-ground.
