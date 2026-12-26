# TM_CH06_MASTER_PLAN.md — theory-of-machines ch.6 'Gear Trains' (ENG RUN 46)

## The chapter (book.ts truth)

Ch.6 `gear-trains` 'Gear Trains' carries TWO planned lessons (the live census of record —
the payload's "expect 3" superseded by book.ts):

- 6.1 'The Epicyclic Craft' → id `tom601`, slug `tom-epicyclic-craft`
- 6.2 'Torque in Planetary Drives' → id `tom602`, slug `tom-torque-planetary-drives`

Prereq chain: 6.1 ← `tom-velocity-ratio-bookkeeping` (ch.5's seat; simple/compound/idler
bookkeeping lives there); 6.2 ← 6.1. Chapter summary (verbatim from book.ts): simple,
compound and reverted trains with train-value arithmetic; the epicyclic craft — tabular and
algebraic methods worked on planetary drives; torque relations in epicyclic trains; the
applications census. The simple/compound/reverted arithmetic opens seat 6.1 as its first
movement (recapped from 5.3's ledger, not re-derived), then the chapter's weight is the
epicyclic craft and the torque ledger — exactly what the summary names.

## THE REGISTER (ours — the PLANETARY-SET)

Carries ω = 20 rad s⁻¹ from the engine slider-crank / VALVE-CAM / SPUR-PAIR continuity line.

| item | value | note |
| --- | --- | --- |
| sun teeth TS | 30 | module 4 mm |
| planet teeth TP | 27 | module 4 mm (one planet drawn; the census of planets rides the text) |
| ring teeth TR | 84 | module 4 mm; TR = TS + 2·TP = 30 + 54 = 84 EXACT (the assembly law) |
| pitch radii | 60 / 54 / 168 mm | both centre distances 114 mm (the assembly law at module 4) |
| input | sun at ω_S = 20 rad s⁻¹ | ring FIXED (the standard planetary reduction) |
| row 1 (arm fixed, sun +1 rev) | planet −10/9 rev, ring −5/14 rev | external sun→planet flips; internal planet→ring does not |
| ring-fixed solve | y = 5/14 rev; sun 19/14 rev | carrier/sun = 5/19 → reduction 19:5 = 3.8 EXACT = 1 + TR/TS |
| ω_C | 100/19 = 5.263157895 rad s⁻¹ | the output |
| ω_P | −100/9 = −11.111111 rad s⁻¹ | the planet's own backwards spin (the tabular ledger's free gift) |
| Willis cross-check | (ω_S−ω_C)/(ω_R−ω_C) = −TR/TS = −3.8 | and sun→ring arm-fixed = −TS/TR = −5/14 |
| arrangement B (sun fixed, ring in) | ring→carrier 14/19; ω_C = 280/19 = 14.7368421 rad s⁻¹ | the overdrive flip |
| arrangement C (carrier fixed, star) | ring→sun −5/14; |ratio| = 2.8 reverse reduction; planet spins 45/7 rad s⁻¹ at ring 20 |
| torque ledger (ring fixed, T_S = 120 N m) | T_C = −456 N m EXACT; T_R = +336 N m EXACT; balance 0 EXACT | T_C = −(19/5)T_S; T_R = (TR/TS)T_S |
| power ledger | P_in = 2400 W EXACT = P_out; housing reaction T_R·ω_R = 0 | no-loss conservation |
| reaction share | |T_R|/|T_C| = 14/19 | the housing carries 73.7% of the output torque |
| automotive flip (carrier in 120 N m) | T_S = −600/19 = −31.5789474 N m; T_R = −1680/19 = −88.4210526 N m; P = 12000/19 = 631.578947 W both ways | the overdrive torque economy |

Engine truth: `scripts/pin_check_tm6.py` — **50/50 ALL GREEN** (the engine caught 4 real
drifts in the orchestrator's first flip-ledger draft — the wants, not the register, were
wrong; all re-derived at double precision).

## Keys (probed FREE vs the FRESH LIVE census)

`probe_tm6_keys.py`: census dumped 2026-12-26T21:21:58Z (1142 lessons, 800 distinct);
tm bank 17 keys. Seated: **tom601 [3,0,3,2,1]**, **tom602 [4,2,2,1,3]** — pairwise spread 4,
4 distinct digits each, zero collisions vs LIVE census + tm bank. Written to
`seated_keys.json`.

## Reference ground (the v9.2 amendment-9 law: books AND internet both)

- REF 1 (THE REAL BOOK): Khurmi & Gupta, *Theory of Machines* — ch.13 'Gear Trains'
  (printed pp. 428–479; the section arc Introduction / Types / Simple / Compound / Design of
  Spur Gears / Reverted / Epicyclic / Epicyclic-bevel; 24 worked examples 13.1–13.24 on
  pp. 432–471) — census + example STRUCTURE read from the FOSSEE Textbook Companion
  notebook (`ch13.ipynb`, https://tbc-python.fossee.in/book-details/206 → /get-zip/206,
  fetched 2026-12-27): the examples' x-y tabular craft (fourth-row linear system solve),
  the compound-ratio ledgers, the epicyclic torque structure. Study-never-reproduce
  absolute: no book example, number list or exercise enters the chapter — OUR OWN
  PLANETARY-SET register carries every number.
- REF 2 (INTERNET, real engineering reference): Roy Mech, 'Epicyclic Gears'
  https://roymech.org/Useful_Tables/Drive/Epi_cyclic_gears.html — live-fetched 2026-12-27:
  the tabular two-step + sum structure, the algebraic train value r_f = (ω_y−ω_L)/(ω_x−ω_L),
  the assembly law NA = NS + 2NP, the three fixed-member arrangements (planetary 1+NA/NS;
  star −NS/NA; solar 1+NS/NA). Corroborates REF 1's method class.
- REF 3 (search-confirmed, open encyclopaedia): Wikipedia 'Epicyclic gearing' — the planet
  ratio structure (search hit 2026-12-27; corroborates the sign conventions, not fetched
  in full this fire — logged honestly).
- REF 4 (EXAM REGISTER, carried): GATE 2026 ME Section 2 'Theory of Machines' — the gear
  trains line (live-confirmed x4 at RUN 36).

Full provenance: SOURCE_LOG key `eng-tm-ch06-ground` (appended this run).

## The seats

### 6.1 tom601 'The Epicyclic Craft' (spec-tom601.md)
Arc: the compound ledger recap (5.3's arithmetic, one paragraph of recall) → the epicyclic
difference (a gear whose axis MOVES; why compound arithmetic breaks) → the tabular craft
(the 3-row ledger on OUR planetary set: row 1 arm-fixed, row 2 +y, the ring-fixed solve) →
the algebraic route (the Willis equation, derived and cross-checked) → the three
arrangements priced (planetary 19:5 / star −5:14 / solar 14:19 with ω_C = 280/19) → the
planet's own spin (−100/9 rad s⁻¹; why planets idle-hold the fastest internal speed) →
the assembly law as the design constraint (TR = TS + 2TP; the 114 mm identity) → hand-off
to 6.2 (the torques that ride this kinematics).
Figures (6 body + 2 solution): F1 the planetary anatomy to scale (sun 60 / planet 54 /
ring 168 pitch circles, the carrier arm, both 114 mm centre distances); F2 the tabular
ledger strip (the three rows as a table-figure with the ring-fixed solve highlighted);
F3 the three arrangements compared (sun/ring/carrier roles swapped, ratios 19/5, −5/14,
14/19); F4 the planet-spin graph (ω_P vs TP/TS at fixed ω_S, ω_C — showing −100/9);
F5 the assembly-law geometry (TR = TS + 2TP from the pitch-circle tangency identity);
F6 the Willis-equation derivation strip (the arm-frame subtraction, three panels);
S1 a second planetary solved by tabular (S = 36, P = 24, R = 84 → ratio 13/3) as a
solution figure; S2 the star-arrangement ratio panel.
Quiz key [3,0,3,2,1]; exercises census 3/3/3/3/2/1 (13 questions, never thinner).

### 6.2 tom602 'Torque in Planetary Drives' (spec-tom602.md)
Arc: the kinematics→dynamics hand-off → the torque balance (T_S + T_R + T_C = 0, three
external torques, no couple) → the power ledger (T_Sω_S + T_Rω_R + T_Cω_C = 0; ring fixed
kills the reaction term) → OUR register's torque table (120 in → −456 out, +336 housing,
2400 W conserved) → the reaction share (14/19; why the housing is a loaded member) → the
automotive flip (carrier input overdrive: 120 → −31.579/−88.421, 631.579 W) → the
applications census (automatic gearboxes' simple-planetary sets, the differential's
carrier-craft, the power-split eCVT glance — each honest and ours) → the closing hand-off
to ch.7 (flywheels absorb what governors regulate; the trains' arithmetic now feeds the
dynamics).
Figures (6 body + 2 solution): F1 the torque free-body (sun/planet/ring/carrier torque
arrows at the meshes, the balance 120 − 456 + 336 = 0); F2 the power-flow strip (2400 W
in → 2400 W out, 0 W through the housing); F3 the torque ratio graph (T_C/T_S and T_R/T_S
vs TR/TS); F4 the flip ledger panel (carrier-input overdrive with the torque economy
1680/19); F5 the applications census strip (gearbox / differential / power-split, three
panels, no text garbling); F6 the housing-reaction bars (120/336/456 with the 14/19 read);
S1 the torque-balance worked panel for a second register (S = 36, P = 24, R = 84,
T_S = 100 → T_C = −1300/3, T_R = 1000/3); S2 the power-split verification panel.
Quiz key [4,2,2,1,3]; exercises census 3/3/3/3/2/1.

## Gates (the RUN-46 chain)

verify-tm-ch06 grown per seat (word floors ≥ 6000, keys vs the seated contract, quiz 5×5
explains ≥ 60, exercise censuses, figure floors 6+2, prereq chains, caret law, raw-$ law,
aria-labels, witness numbers, assembly integration) → scoped tsc (tsconfig.tm-ch06.json) →
lib:pack +N → lib:check → BUILD + routes → the chapter-close SVG audit + e2e-tm6 ride
RUN 47 DEBT-FIRST alongside the ch.5 fix pass (the honest deferral law).
