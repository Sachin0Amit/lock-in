# MECH_CH03_MASTER_PLAN — ENGINEERING-MECHANICS ch.3 "Structural Analysis" (ENG RUN 4, 2026-11-29)

On the MECH_CH02 pattern. Whole-chapter cadence: the chapter closes COMPLETE this run.

## The arc

Beer & Johnston's ch.6 'Analysis of Structures' compressed to three lessons (the full section register re-verified LIVE this run at catdir.loc.gov: 6.1-6.12):

| # | id | title | Beer register |
|---|---|---|---|
| 3.1 | `mech-trusses-the-method-of-joints` | Trusses: the Method of Joints | 6.2-6.6 (definition of a truss, simple trusses, the method of joints, joints under special loading — zero-force members, space trusses named) |
| 3.2 | `mech-trusses-the-method-of-sections` | Trusses: the Method of Sections | 6.7-6.8 (the method of sections, compound trusses) |
| 3.3 | `mech-frames-and-machines-multi-force-members` | Frames and Machines: Multi-force Members | 6.9-6.12 (structures containing multiforce members, analysis of a frame, frames non-rigid when detached, machines) |

**The census reconcile (pointer (b), RECORDED — the KNOWN LEAK TRIMMED THIS RUN):** ch.3's plannedLessons carried FOUR lines; the fourth — 'Engineering Aptitude Covering Logical Reasoning And Analytical Ability' — is a Drive-TOC leak, not a mechanics lesson (the MECH_CH01 trim law, deferred from ENG RUN 2/3). The honest shape is the THREE lessons above, no unit-review seat; the verifier's Z census asserts plannedLessons [] after close AND that the leak line is gone from book.ts.

## The pin register (pin_check_mech301.py — 62/62 GREEN, engine-truth; the first draft of the CHECKS had 4 catches — all check-line slips, not physics: a Fraction type test, two receipt constants, a sign)

**3.1 (method of joints):**
- Starter triangle A(0,0) B(4,0) C(2,3), 600 N at C, pin A / roller B: R_Ay = R_By = 300; F_AB = **+200 T**; F_AC = F_BC = **−100√13 = −360.555128 C** (the √13 cancels exactly in AB; cosines 2/√13 = 0.554700, 3/√13 = 0.832050).
- King post A(0,0) B(3,0) C(6,0) D(3,4) (3-4-5 rafters, 4 m post), pin A / roller C. Apex 1200 only: R = 600/600; AD = CD = **−750 C**; AB = BC = **+450 T**; the post **BD = 0** (the zero-force member: AB, BC collinear at the unloaded B). With +600 N at B: R = 900/900; AD = CD = **−1125**, AB = BC = **+675**, the post **BD = +600 T** — the same member now working.
- Census: m + 3 = 2j (king post 5 + 3 = 8 = 2·4; the triangle 3 + 3 = 6). Zero-force rules (two non-collinear at an unloaded joint → both zero; three members two collinear unloaded → the third zero).

**3.2 (method of sections):**
- The Pratt bridge: A(0,0) B(3,0) C(6,0) D(9,0), E(3,4) F(6,4); 600 at B, 1200 at C; pin A / roller D: R_D = **1000**, R_Ay = **800**. Full-joints census (all integers): AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C.
- The section cutting EF, BF, BC (left body): ΣM_B → **F_EF = −600 C**; ΣM_F → **F_BC = +750 T**; ΣFy → **F_BF = −250 C**; ΣFx receipt −600 + 750 − 150 = 0; right-body receipts (600 + 150 − 750 = 0; 1000 − 1200 + 200 = 0).
- The overhang truss (same shape, roller at C, 1800 N at D(9,0)): R_C = **2700**, R_Ay = **−900** (the hold-down). Census: AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T. Section: **EF 675 T, BC −1350 C, BF 1125 T**; receipts ΣM_B 2700 − 4·675 = 0; ΣM_F 4·(−1350) + 5400 = 0.
- Compound read: a new joint with two members keeps m + 3 = 2j.

**3.3 (frames and machines):**
- Three-hinged PORTAL frame A(0,0) pin → vertical leg to (0,4) → beam to the crown hinge C(3,4) → mirrored right half to B(6,0) pin (the mech303 engine's catch: straight legs A→C would make each half a pure two-force member with ZERO bending), 900 N (+x) at C: **C = (450, 600)**, A = (−450, −600), B = (−450, 600); the design moment in the portal's left vertical leg at mid-height **900 N·m**; determinate because the crown hinge adds an equation (4 unknowns, 3 + 1).
- Pulley bracket A(0,0.6) pin, B(0,0) roller_x, C(0.8,0.6) the pulley pin; 600 N rope both sides: pulley pin resultant **600√2 = 848.528137 N**; the two-force member AC = **+1400 T** (horizontal; the rope's +600 x-component enters joint C's ΣFx — the mech303 engine's catch, my first draft wrote 800); the link BC = **−1000 C**; reactions A = (−1400, 0), B = (800, 600).
- The bent bracket (same 600 N rope incl. its +600 x-part, no link): Bx = 800, Ax = −1400, Ay = 600, design moment at A **480 N·m** — the SAME load the two-force frame routes axially.
- Pliers: 50 N hand, arms 0.10 / 0.02 → **Q = 250 N** (ratio 5). Toggle press (3-4-5 handle and link, P = 100 N): F_link = 100, **Q = 80 N** (an honest DISadvantage at this open geometry), guide reaction 60 N.

**Exercise registers:** every exercise answer in the three specs is engine-verified (the agents' engines recompute each) — and the seats' engines REFUSED nine of my first-draft pins (all legitimate, all corrected in the pin file above and in the shipped prose): mech303 — the pulley bracket's AC = 1400 (not 800: the rope's x-component), the bent bracket's Ax = −1400, the portal-frame shape for the bending, the bell crank's zero-arm C, Ex14's Bx = +75, Ex15's Ay = −150; mech302 — Ex3/Ex11's left body is 1500/1200/−1125/900/375 (my symmetric guess was wrong; E sits directly above B so Ex11 ≡ Ex3 on the left body), the E influence coefficient is −1/2 (not −0.375), and the 4-member cut 'EF/BF/FC/BC' is not a section (FC is internal to the right body). Quiz keys (pinned, pairwise distinct, ≠ ch.1's 12031/20312/03120 and ch.2's 31023/10231): **3.1 [2,3,1,0,2] · 3.2 [0,1,3,2,0] · 3.3 [3,2,0,1,3]**.

## The figure register (v9.2 amendments 10-11)

All computed SVG in the vivid palette (the ch.1 c11 values, renamed c31; paper #fffdf5). 3.1 body: F1 the starter triangle with T/C member colours + reactions; F2 the king post apex-only with BD = 0 highlighted; F3 the king post with the +600 load and BD = 600 T; F4 the joint-order decision diagram (the ≤2-unknown rule); F5 the zero-force rules panel. 3.2 body: F1 the Pratt full census (all nine forces); F2 the section cut through EF/BF/BC with the moment centres B and F marked; F3 the moment-arm diagram for ΣM_B / ΣM_F; F4 the overhang truss with the hold-down reaction; F5 the valid-cut rules panel. 3.3 body: F1 the three-hinged frame with reactions + the crown hinge force; F2 the multi-force left-half FBD (the bending); F3 the pulley bracket (two-force AC + link BC + rope forces); F4 the bent-bracket contrast (480 N·m); F5 the pliers + toggle press. Every lesson ≥ 4 body + ≥ 3 solution figures (joint FBDs, section FBDs, frame half-FBDs, machine lever FBDs). SVG text PLAIN (minus = U+2212, never a hyphen before a digit); aria-labels; every figure referenced by the prose; labels computed clear of strokes (the RUN 3 lesson). NO AI rasters.

## Reference ground (amendment 9 — SOURCE_LOG eng-mech-ground-ch03 block)

beer-johnston-9e-toc (banked + TODAY's live catdir.loc.gov full ch.6 register 6.1-6.12) · hibbeler-14e-statics (banked ch.5-6 'Structural Analysis' + 'Centroids' registers) · nptel-noc-engmech (the banked live course page 112106286: Week 2 Trusses I, Week 3 Trusses II/III then Beams) · gate2026-me-section2 (banked: 'trusses and frames') · sibling scan (engineering-mechanics ch.1-2 — the equilibrium + resultant machinery the chapter consumes; the civil shelf's structural-engineering book planned — forward cross-reference only). Books AND internet both. STUDY-NEVER-REPRODUCE absolute.

## Integration plan (the orchestrator's contract)

1. Agents write `docs/research/mech-ch03-wip/v-mech301.ts`/`v-mech302.ts`/`v-mech303.ts` (engine + pins, ALL GREEN) and `part-mech301.ts`/`part-mech302.ts`/`part-mech303.ts` (the Lesson), prefix conventions: palette `const c31 = {...}` (the c11 values), font `f31`, helpers `mech3A*` (3.1) / `mech3B*` (3.2) / `mech3C*` (3.3); exports `lessonMech301/302/303`. THE KATEX ESCAPE LAW (RUN 3's catch): every TeX command in TS strings double-backslashed (`\\Sigma`, `\\vec`, `\\times`) — a lone `\v` is a vertical tab and produces live KaTeX errors.
2. `scripts/assemble_eng3.py` (the assemble_eng2.py pattern): builds `ch-03.ts` from the three parts (drop parts 2-3's byte-identical c31/f31 re-definitions), chapter tail status 'complete' + plannedLessons [], rebuilds `scripts/verify-eng-mech-ch03.ts` (three v-file harnesses as async sections re-reading the SHIPPED chapter + Z: the CLOSED 3-of-3 census incl. the leak-line-gone assertion), book.ts swap (chapter3 import replaces the inline ch.3 object WITH its leak line; STATUS refreshed).
3. Gates: verifier ALL GREEN; tsc lane-scoped 0 NEW engineering errors; lint 0; `bun run lib:pack` + `lib:check` (263 written lessons); three routes 200 (repack first, restart the server); e2e pairs ×3 viewports (gen-eng3-e2e.py on the eng2 pattern with live-DOM-calibrated pins); the chapter-wide VLM light+dark sweep (sweep_vlm_eng3.sh + audit_vlm_eng3.sh; expect a label-fix round).
4. Ledgers + pointer re-point (ch.4 'Friction and Its Applications' with its five plannedLessons reconciled at that run's step (b)) + PAT push per chapter close.
