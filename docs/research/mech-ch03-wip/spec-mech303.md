# SPEC mech303 — lesson 3.3 "Frames and Machines: Multi-force Members" (ENG RUN 4, engineering-mechanics ch.3)

You are authoring agent mech303 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch03-wip/v-mech303.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch03-wip/part-mech303.ts` — the lesson object, >= 6,000 words (target 9,000+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech303.ts` ALL GREEN before any prose). Then `part-mech303.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch03-wip/v-mech303.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH03_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number is engine-verified there, 62/62 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/pin_check_mech301.py`
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch02-wip/part-mech201.ts` + `v-mech201.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.6 sections 6.9-6.12 (section register verified live at catdir.loc.gov): structures containing multiforce members (the definition — a member with forces at more than two points, or a member with a load between its pins); analysis of a frame (disassemble at the pins, FBD per member, action-reaction at the pins — ch.1's third law cashing in); frames which cease to be rigid when detached from their supports (the honest note: some frames are only rigid WITH their supports — count the unknowns); machines (a frame designed to transmit/modify force — moving parts, the input-output ratio). OUR OWN words throughout.
- Hibbeler 14e ch.6 'Frames and Machines' register (banked — the second pole): the same analysis arc.
- NPTEL IIT Madras NOC (K. Ramesh) Week 3 — the frame/machine arc after trusses and beams.
- Sibling cross-reference: engineering-mechanics 3.1/3.2 (being written in parallel — cite `mech-trusses-the-method-of-sections` in prerequisites); ch.1's third law and ch.2's moment machinery are the working tools.

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-frames-and-machines-multi-force-members'`, `number: '3.3'`, `title: 'Frames and Machines: Multi-force Members'`
- `concepts` (5-8): frame, machine, multi-force member, two-force member, crown hinge, action-reaction at pins, mechanical advantage, pulley force
- `prerequisites: ['mech-trusses-the-method-of-sections']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [3,2,0,1,3].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech301.py)
1. **Opening motivation**: a truss carries loads at its joints through two-force bars — real structures do not: a frame carries a load BETWEEN its pins, a machine moves. The multi-force member is the new object, and the truss's joint-by-joint method no longer suffices.
2. **Multi-force members defined** (formal): a member with forces acting at three or more points, or a load between its pins, is a MULTI-FORCE member (it carries shear and bending, not just axial force); a member pinned at two points with no load between them is a two-force member (ch.2's theorem) — the TEST stated and applied. Figure F2 (the multi-force left-half FBD with the bending).
3. **The frame method**: disassemble at the pins; draw an FBD per member (or per part); Newton's third law at each pin (equal, opposite, on DIFFERENT bodies — ch.1's law); count unknowns vs equations (a frame with two pins is indeterminate UNLESS a hinge adds an equation — the three-hinged frame is determinate because the crown hinge contributes a moment equation). Figure F1 (the three-hinged frame).
4. **The three-hinged frame witness** (the lesson's signature, exact integers): A(0,0) pin, B(6,0) pin, crown hinge C(3,4); a 900 N horizontal (+x) load at C. Left half ΣM_A: 3·Cy − 4·Cx = 0 → Cy = 4Cx/3. Right half ΣM_B: 3Cy + 4Cx − 3600 = 0 → 4Cx + 4Cx = 3600 → **Cx = 450**, **Cy = 600**. Then A = (−450, −600), B = (−450, 600). Global receipts: ΣFx −450 + 900 − 450 = 0; ΣFy −600 + 600 = 0; ΣM_A 6·600 − 4·900 = 0. The design moment in the left leg at mid-height (0, 2): **|−2·Ax| = 900 N·m** — a multi-force member carries bending, and that is the whole difference from a truss. Figure F1.
5. **The pulley bracket** (one two-force member + one link + a rope): A(0, 0.6) pin at the wall, B(0,0) roller against the wall (horizontal reaction), C(0.8, 0.6) the pulley pin; a rope over a frictionless pulley carries 600 N on both sides (ch.1's pulley law), one side hanging vertically, one leaving horizontally → the pulley pin resultant **600√2 = 848.528137 N at 45°**. Member AC (pin at A, pin at C, no load between) is a TWO-FORCE member — horizontal; the link BC (3-4-5 in disguise, |BC| = 1.0 m, unit (−0.8, −0.6)) is a two-force link. Joint C: ΣFy: −0.6·F_BC − 600 = 0 → **F_BC = −1000 N (C)**; ΣFx: −F_AC + 800 = 0 → **F_AC = +800 N (T)**. Reactions: A = (−800, 0), B = (800, 600). Figure F3.
6. **The bent bracket — the SAME load, the honest contrast**: one bent member B(0,0) → A(0,0.6) → C(0.8,0.6), the same 600 N at C: ΣM_A: 0.6·Bx − 0.8·600 = 0 → **Bx = 800**, **Ax = −800**, **Ay = 600**; the design moment at A: **0.8·600 = 480 N·m**. The two-force frame routes the load axially; the bent bracket must bend — the lesson's core insight. Figure F4.
7. **Frames that are really trusses**: a frame whose members are ALL two-force members is a truss — the test applied to the A(0,0)/B(6,0)/C(3,4) two-member frame with 1000 N at C: both members two-force → the joint solve gives F = −625 C each, A = (375, 500), B = (−375, 500) — the honest read: the method of joints is a special case of the frame method. (One paragraph + the numbers.)
8. **Machines** (a frame designed to transmit and modify force): the pliers — pivot C, handle arm 0.10 m, jaw arm 0.02 m, hand force 50 N → ΣM_C: 50·0.10 = Q·0.02 → **Q = 250 N** (ratio 5). The toggle press — handle AB (3-4-5, 0.5 m) pinned at A, hand force P = 100 N perpendicular at B, link BC (3-4-5, 0.5 m) to a slider pushing along +x: the handle's moment arms are equal (0.5 = 0.5) → F_link = 100 N; the slider: **Q = 0.8·100 = 80 N** — an honest DISadvantage at this open geometry (the toggle's gain comes near its singular geometry, where the arms nearly vanish); the guide reaction 60 N. Figure F5.
9. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the three-hinged frame end to end; (b) the pulley bracket with the two-force tests; (c) the bent bracket's bending; (d) the pliers + toggle.
10. **Exam callout** (tone 'exam'): test every member for two-force status BEFORE drawing its FBD; apply the third law at every pin; count unknowns vs equations (a hinge adds one); the machine's ratio is geometry, not magic; the pulley's rope tension is uniform (frictionless) — the pulley force is the vector sum.
11. **Quiz** (5 MCQs, key [3,2,0,1,3]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the frame half-FBD, the pulley joint FBD, the pliers lever FBD).

**The exercise register (pinned answers; engine-verify each):** Ex1: the two-force test on four members (conceptual) + the pliers with a 40 N hand force → Q = 200 N. Ex2: the pliers with the jaw arm 0.025 m → Q = 200 N. Ex3: the three-hinged frame with 1200 N (+x) at C → C = (600, 800), A = (−600, −800), B = (−600, 800). Ex4: the frame with a 900 N vertical load at the crown C → C = (−337.5, 450), A = (337.5, 450), B = (−337.5, 450). Ex5: the pulley bracket with a 1000 N rope → F_BC = −1666.666667 C, F_AC = 1333.333333 T, A = (−1333.333333, 0), B = (1333.333333, 1000). Ex6: the bent bracket with an 800 N rope → Bx = 1066.666667, Ax = −1066.666667, Ay = 800, M_A = 640. Ex7: the three-hinged frame with 600 N down at the left leg's mid (1.5, 2) → C = (−112.5, 150), A = (112.5, 450), B = (−112.5, 150). Ex8: the toggle press with P = 250 → F_link = 250, Q = 200, N = 150. Ex9: the two-member frame A(0,0) B(6,0) C(3,4), 1000 N at C → both members two-force, F = −625 C each, A = (375, 500), B = (−375, 500). Ex10: the pulley bracket with both rope sides vertical (1200 N down at the pin) → F_BC = −2000 C, F_AC = 1600 T, A = (−1600, 0), B = (1600, 1200). Ex11: the bent bracket with w = 1500 N/m over the 0.8 m top → R = 1200 at 0.4 m; Bx = 800, Ax = −800, Ay = 1200, M_A = 480 (the SAME 480 — equal resultant at the same centroid). Ex12: the three-hinged frame with a 900 N (+x) load at the right leg's quarter point (3.75, 3) → C = (337.5, 450), A = (−337.5, −450), B = (−562.5, 450). Ex13: the bell crank — lever ABC pinned at B(0,0), input 200 N down at A(0.3, 0.4), rod at C(−0.3, 0) horizontal → F_rod = 200 N, pin B = (200, 200). Ex14: the three-hinged frame with a 600 N·m couple on the left half → C = (75, −100), A = (−75, 100), B = (−75, −100). Ex15: the three-hinged frame with 900 N (+x) at C AND 600 N down at (1.5, 2) → C = (337.5, 750), A = (−337.5, 150), B = (−562.5, 750).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 the three-hinged frame with the crown hinge force, F2 the multi-force half-FBD with the bending, F3 the pulley bracket, F4 the bent bracket contrast, F5 the pliers + toggle press) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212, never a hyphen-minus before a digit); aria-labels; true-to-scale geometry from the coordinates; pin circles, the cut-apart FBDs with the third-law pairs; LABEL CLEARANCE computed from the coordinates (the RUN 3 VLM round caught 9 label collisions — give labels real clearance from every stroke). NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (the two-force test; ΣM about a pin; the crown-hinge condition; the pulley force as a vector sum; the machine ratio); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks; >= 6,000 words; palette `const c31 = {...}` (the SAME values as the c11 exemplar — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5 — the assembler drops this block from part-mech303, keeping the one from part-mech301), font `const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech3C`; export `export const lessonMech303: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. CAUTION: part-mech303 must NOT reference any `mech3A*`/`mech3B*` helpers or other lessons — it compiles standalone (palette + own helpers only).
**THE KATEX ESCAPE LAW (RUN 3's catch, BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma M_A`, `\\sqrt{2}`, `\\times` — a lone `\S`, `\v`, `\t`, `\b` is a JS escape and produces live KaTeX errors. Scan your part for lone backslash-letter sequences before finishing and fix every hit.

## ENGINE LAW (verify-first)
`v-mech303.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy v-mech201.ts), then the ENGINE section (NO part import): an exact rational 2D rigid-body equilibrium helper (ΣFx, ΣFy, ΣM about a point) and recompute EVERY pin: the three-hinged frame (Cx 450, Cy 600, A (−450, −600), B (−450, 600), the three global receipts, the 900 N·m leg moment, the 4 = 3 + 1 equation count); the pulley bracket (600√2 = 848.528137; F_BC = −1000, F_AC = +800; A (−800, 0), B (800, 600); |BC| = 1.0); the bent bracket (Bx 800, Ax −800, Ay 600, M_A 480); the pliers (Q = 250, ratio 5); the toggle press (F = 100, Q = 80, N = 60); the two-member "truss" frame (−625 each, A (375, 500), B (−375, 500)); every exercise witness Ex1..Ex15 (the 1200 and the vertical-crown frames, the 1000 N bracket, the 800 N bracket, the mid-leg load, the vertical-ropes bracket, the distributed-load bracket 1200-at-0.4 → 480, the quarter-point load, the bell crank, the couple case, the combined case); quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech303')`) auditing: identity fields exact; word floor >= 6,000; quiz key [3,2,0,1,3]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech201.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.


## ENGINE CORRECTIONS (recorded post-run — the shipped lesson carries these, the register above was the first draft)
- Pulley bracket: F_AC = +1400 T, A = (−1400, 0) — the rope's +600 x-component enters joint C's ΣFx (800 ignored it); cascades to Ex5 (2333.333333 / −2333.333333) and the bent brackets' Ax (−1400 / −1866.666667).
- The three-hinged frame is a PORTAL (vertical legs, horizontal beam): straight legs would carry zero bending; loads relocated to (1.5, 4) / (6, 3) with identical moments.
- Ex13 bell crank: C at (−0.4, 0.3) so BC ⊥ BA (the spec's C(−0.3, 0) had a zero arm about B); F_rod = 200, B = (200, 200) unchanged.
- Ex14: B = (+75, −100), not (−75, −100).
- Ex15: A = (−337.5, −150), not (−337.5, +150).
