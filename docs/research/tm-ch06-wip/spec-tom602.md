# spec-tom602.md — seat 6.2 'Torque in Planetary Drives' (tom602, ENG RUN 46)

SELF-CONTAINED SPEC. Output: docs/research/tm-ch06-wip/part-tom602.ts — exporting
`const lessonTom602: Lesson` (block grammar of ch-05.ts; helper family `tomV`,
palette `c405`, font `f404`, self-contained helpers in the part file).

## Lesson identity
- id 'tom-torque-planetary-drives', number '6.2', title 'Torque in Planetary Drives'
- prerequisites: ['tom-epicyclic-craft']
- sources: ['khurmi-gupta-theory-of-machines-ch13','roymech-epicyclic-gears','wikipedia-epicyclic-gearing','gate-2026-me-syllabus']
- concepts (8): 'the torque balance','the power ledger','the housing reaction','the reaction share','the carrier-input flip','torque economy of overdrives','the applications census','the chapter hand-off'
- objectives (4): 'assemble the three-torque balance on a planetary set from the mesh geometry'; 'price the output and housing torques from the no-loss power ledger'; 'flip the drive and read the torque economy of the overdrive'; 'place the register arithmetic in the automotive applications census'

## THE REGISTER (engine truth — same 50/50 engine; torque seat)
Kinematics carried from 6.1 (ω_S = 20, ω_C = 100/19 = 5.263157895, ring fixed, ratio 19:5).
Torque ledger at T_S = 120 N m: T_C = −456 N m EXACT (= −(19/5)T_S); T_R = +336 N m EXACT
(= (TR/TS)T_S = 2.8·T_S); balance T_S+T_R+T_C = 0 EXACT. Power ledger: P_in = 2400 W EXACT;
P_out = 2400 W EXACT; housing reaction power T_R·ω_R = 0. Reaction share |T_R|/|T_C| =
14/19 (73.7% of the output torque rides the housing). Automotive flip (carrier input
120 N m at ω_C): T_S = −600/19 = −31.5789474 N m; T_R = −1680/19 = −88.4210526 N m;
P_in = P_out = 12000/19 = 631.578947 W — the overdrive torque economy (output torque 600/19
per 120 in). Second register for the solution figure: S 36, P 24, R 84, T_S = 100 N m →
ratio 10/3; T_C = −1000/3 = −333.333333 N m; T_R = 700/3 = 233.333333 N m; P = 2000 W EXACT.

## The arc (write ~6,300 words; floor ≥ 6,000)
1. Opening para: 6.1 priced the speeds; the user of a planetary wants the FORCES — the
   torque balance is three lines and it closes exactly; everything else is consequence.
2. heading 'The torque balance' — the three external torques (sun, ring, carrier), no
   couple (the meshes are internal), T_S + T_R + T_C = 0; derive each ratio from the
   kinematics: T_C = −(ω_S/ω_C)T_S = −(19/5)T_S; T_R = (TR/TS)T_S = 2.8·T_S. fig F1 (the
   torque free-body with the 120/−456/+336 arrows closing to zero) + callout (theorem):
   'the balance is exact because the power ledger is exact — one equation hides in the
   other'.
3. heading 'The power ledger' — T_Sω_S + T_Rω_R + T_Cω_C = 0; the fixed ring's term dies;
   P_in = 120×20 = 2400 W; P_out = 456×(100/19) = 2400 W EXACT; conservation read twice.
   fig F2 (the power-flow strip: 2400 in → 2400 out, 0 W through the housing). Para: the
   reaction torque is NOT idle — it transmits no power because it rides a zero-speed
   member; the housing is a structural path, not a loss.
4. heading 'The housing as a loaded member' — T_R = 336 N m; the share |T_R|/|T_C| = 14/19;
   what 73.7% of output torque in the housing means for the ring's mounts and the gearbox
   casing; the honest note that losses change the split, not the balance (the no-loss law
   stated as ideal; losses glance at the close). fig F5 (the housing-reaction bars
   120/336/456 with the 14/19 read). Callout (warn): the most common exam trap — computing
   the output torque from the ratio and forgetting the ring reaction (the balance fails by
   exactly T_R).
5. heading 'The automotive flip' — carrier input, sun output: 120 N m in at ω_C; T_S =
   −600/19 = −31.5789474; T_R = −1680/19 = −88.4210526; P = 12000/19 = 631.578947 W both
   ways; the overdrive economy (31.58 N m output per 120 in — the torque thins as the
   speed rises). fig F4 (the flip ledger panel). Para: one gearset, two gearboxes — the
   flip is why a single planetary serves both reduction and overdrive duties in automatic
   gearboxes (the clutch-craft named, not designed — machine-design's lane).
6. heading 'The applications census' — fig F6 (three panels: the simple-planetary gear
   set of an automatic gearbox with the clutch positions named; the differential's
   carrier-craft (the carrier as the input, the suns as the outputs — the speed-division
   reading); the power-split eCVT glance (engine→carrier, generator→sun, ring→wheels —
   the arithmetic ours, the architecture named honestly as a glance). Paras developing
   each from OUR register's arithmetic (the 19:5, the 14/19 share, the flip).
7. heading 'The chapter's ledger closed' — the hand-off: the trains' arithmetic now feeds
   the dynamics — ch.7's flywheels absorb what governors regulate; the epicyclic craft and
   its torques are the shelf's bridge from kinematics to the turning-moment world.
8. terms block, quiz (5×5, key [4,2,2,1,3]), exercises census 3/3/3/3/2/1 (13 questions;
   solution step-arrays; solution figures: S1 the second register's torque ledger
   (S 36/P 24/R 84, T_S 100 → T_C = −1000/3, T_R = 700/3, P = 2000 W) on the L2 question;
   S2 the power-split verification panel on the L4 question).

## Figure bar
Same law as spec-tom601 (SVG default, zero-overlap absolute, pinned numbers only, badges
≥ 10.5, labels ≥ 9.5, no caret powers, aria-labels, dark-safe). All torque/power numbers
from THIS spec's pinned ledger; the second register's numbers derived exactly
(10/3 = 1 + 84/36; T_C = −(10/3)·100 = −1000/3; T_R = (84/36)·100 = 700/3;
P = 100·20 = 2000 W; output speed ω_C = 6 rad s⁻¹; planet −15 rad s⁻¹).

## Output contract
Write early, enrich often. Return: file path + word count + seated key + figure census
(6 body + 2 solution). Never touch any other file. Never change a pinned number.
