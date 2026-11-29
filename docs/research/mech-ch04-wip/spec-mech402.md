# SPEC mech402 — lesson 4.2 "Wedges and the Screw Jack" (ENG RUN 5, engineering-mechanics ch.4)

You are authoring agent mech402 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch04-wip/v-mech402.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch04-wip/part-mech402.ts` — the lesson object, >= 6,000 words (target 9,500+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech402.ts` ALL GREEN before any prose). Then `part-mech402.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech402.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH04_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number engine-verified, 120/120 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/pin_check_mech401.py` (the Python ground truth — the wedge solver + screw algebra live in the 4.2 section)
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/part-mech302.ts` + `v-mech302.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.8 sections 8.5-8.6 (register verified live at catdir.loc.gov): 8.5 Wedges; 8.6 Square-Threaded Screws. OUR OWN words throughout.
- Hibbeler 14e ch.8 sections 8.3-8.4 (banked): wedges; frictional forces on screws (the self-locking register).
- NPTEL 112103108: M4 L9 (wedges) + L11 (square-threaded screw — self-locking, screw jack).
- Sibling cross-reference: engineering-mechanics ch.4 lesson 4.1's friction cone and the ch.2 moment machinery; cite `mech-dry-friction-tipping-versus-sliding` and `mech-moments-couples-and-their-algebra` in prerequisites.

## THE WEDGE GEOMETRY CONTRACT (BINDING — self-consistent, engine-mirrored, figure-true)
Base horizontal; wedge top face rising to the LEFT at angle α (tan α rational); wedge driven RIGHT by P to raise; block B bears against a VERTICAL wall on its LEFT (friction μ2); μ1 on the incline, μ3 under the wedge. Kinematics: wedge +v right, B rises u = v·tan α; B slips UP-slope RELATIVE to the wedge → friction on B acts DOWN-slope; B moves UP the wall → wall friction on B acts DOWN. Lowering: wedge retreats LEFT, B descends, slips DOWN-slope relative → friction on B acts UP-slope; wall friction UP (if contact held); ground friction on the wedge acts RIGHT. All equilibria LINEAR once the directions fix → EXACT rationals when tan α and the μ's are rational.
- Raise (B): N2 = N1(sin α + μ1 cos α); (B vertical): N1 cos α − μ1 N1 sin α − μ2 N2 − W = 0 → N1 = W/{cos α[(1 − μ1μ2) − tan α(μ1 + μ2)]}; (wedge): N3 = N1 cos α(1 − μ1 tan α); P = N1 cos α[(tan α + μ1) + μ3(1 − μ1 tan α)].
- Lower: if tan α < μ1 the wall SEPARATES (N2 = 0) and P_pull = N1 cos α[(tan α − μ1) − μ3(1 + μ1 tan α)] with N1 = W/[cos α(1 + μ1 tan α)]; NEGATIVE P_pull ⟹ SELF-LOCKING (a push is needed to back the wedge out).
- The self-locking boundary: P_pull = 0 ⟺ tan α* = (μ1 + μ3)/(1 − μ1μ3) = tan(φ1 + φ3) — EXACT, and independent of μ2 (say so honestly: the wall is out of the play).

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-wedges-and-the-screw-jack'`, `number: '4.2'`, `title: 'Wedges and the Screw Jack'`
- `concepts` (5-8): wedge, self-locking, friction angle, square thread, helix angle, lead, screw jack, collar friction
- `prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [2,0,3,1,3].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech401.py and your TS engine)
1. **Opening motivation**: a 20 kN load lifted by a hand-sized wedge and a 10 kN load carried by a screw you can turn with two fingers — both are the inclined plane wearing friction as armor; self-locking is the property that turns friction from a loss into a LOCK.
2. **The wedge mechanics** (the contract above stated in prose + FBD): the direction set (which way each friction acts and WHY — the relative-slip argument), the three unknowns N1, N2, N3 and P, the LINEAR system once directions fix. Figure F1 (true-to-scale wedge geometry) + F2 (the raise-direction FBD set for B and the wedge).
3. **The chapter wedge solved exactly** (W = 20 kN, tan α = 1/8, α = 7.125016°, μ1 = μ2 = μ3 = 1/4): the exact cos-factors **N1 cos α = 160000/7, N2 cos α = 60000/7, N3 cos α = 155000/7, P cos α = 98750/7** (cos α = 8/√65); numerically **N1 = 23035.022138 N, N2 = 8638.133302 N, N3 = 22315.177696 N, P_raise = 14216.927726 N** — the push is 0.71× the load, the wedge multiplies your hand by 1.41×; and the closure receipts.
4. **Lowering and self-locking**: the same wedge lowered — the wall separates (tan α = 0.125 < μ1 = 0.25), the pull comes out NEGATIVE: **P_hold = 7482.019501 N** must PUSH the wedge right; the wedge holds the 20 kN with NO force applied. Figure F5 (the self-locking boundary diagram).
5. **The self-locking law derived**: P_pull = 0 ⟺ tan α* = (μ1 + μ3)/(1 − μ1μ3) = tan(φ1 + φ3); for μ = 0.25: t* = **8/15**, α* = **28.072487°** = 2 × 14.036243°; our 7.125° wedge sits far inside the lock; the derivation block (exact rationals end to end). The honesty note: μ2 never enters the boundary.
6. **The screw thread is the wedge wrapped in a circle**: the thread UNWRAPPED to an inclined plane at the helix angle tan θ = lead/(2πr_mean). Figure F3 (the unwrapped thread profile). Square threads chosen for power screws (the V-thread's radial bursting force and higher friction — one honest paragraph).
7. **The screw jack algebra**: raising Q = W·tan(θ + φ) = W(tan θ + tan φ)/(1 − tan θ tan φ); lowering Q′ = W·tan(θ − φ); self-locking ⟺ θ < φ ⟺ tan θ < tan φ. The chapter jack (p = 6 mm, r = 24 mm, μ = 0.10, W = 10 kN): tan θ = 1/(8π) = **0.039789**; **Q_raise = 1403.471594 N, Q_lower = 599.726407 N > 0 → self-locking**; torques **M_raise = 33.683318 N·m, M_lower = 14.393434 N·m** at r = 24 mm.
8. **Efficiency and the collar's tax**: eff = W·p/(2πM) = tan θ/tan(θ+φ) = **0.283502 (28.35%)**; the collar (r_c = 30 mm, μ_c = 0.12) adds **M_collar = μ_c·W·r_c = 36 N·m EXACTLY**; M_total = **69.683318 N·m** and efficiency falls to **0.137038 (13.70%)** — the honest pricing: the collar nearly HALVES the jack. Figure F4 (the jack with both torque contributions).
9. **Lead vs pitch** (multiple-start threads): double-start lead = 2p = 12 mm → tan θ = 1/(4π) = 0.079577, **Q_raise = 1810.179668 N** — faster, still self-locking here, efficiency better; the design trade.
10. **The backdrive case**: lubricated μ = 0.03 < tan θ = 0.0398 → Q_lower < 0: the load UNSCREWS the jack; the brake force **97.770653 N** — when a screw must NOT self-lock (screw presses, turnbuckles under control) and when it MUST.
11. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the chapter wedge end to end (raise, then lower, then the boundary); (b) the jack with collar; (c) the C-clamp (M = 6 N·m, r = 4 mm, p = 1.25 mm, μ = 0.15: tan θ = 0.049736, tan(θ+φ) = 0.201239, **W = 7453.889216 N**); (d) the lever jack (200 N hand at 500 mm: M = 100 N·m, Q = 4166.666667 N, **W = 29688.286426 N ≈ 29.7 kN**).
12. **Exam callout** (tone 'exam'): fix the friction directions from the RELATIVE slip, never from the absolute motion; self-locking is read from the SIGN of the lowering force (negative = locked); keep tan algebra rational (no π until the end); the collar torque is μ_c·W·r_c — add it AFTER the thread torque; check N2 ≥ 0 (wall contact) before trusting the lowering branch.
13. **Quiz** (5 MCQs, key [2,0,3,1,3]) + **Exercises** (12, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the wedge raise FBD set, the unwrapped thread incline, the jack torque stack).

**The exercise register (pinned answers; engine-verify each):** Ex1: wedge raise with W = 15 kN, tan α = 1/10, μ1 = μ2 = μ3 = 0.3 → engine exact (report N1, P to 6-dp). Ex2: the chapter wedge lowering → **P_hold = 7482.019501 N** (self-locking proof by number). Ex3: self-locking boundary for μ = 0.2 → tan α* = 0.4/0.96 = **5/12**, α* = **22.619865°**. Ex4: jack raise (p = 5 mm, r = 25 mm, μ = 0.12, W = 8 kN) → engine 6-dp. Ex5: jack lower/self-locking check for Ex4's jack → engine. Ex6: efficiency of the chapter jack → **0.283502**. Ex7: double-start lead → **1810.179668 N**. Ex8: collar torque (r_c = 30 mm, μ_c = 0.12, W = 10 kN) → **36 N·m**. Ex9: lever jack (200 N at 500 mm) → **29688.286426 N**. Ex10: jack lowering torque WITH collar → M_lower + 36 = **50.393434 N·m**. Ex11: wedge with DIFFERENT μ per face (μ1 = 0.2, μ2 = 0.15, μ3 = 0.25, W = 20 kN, tan α = 1/8) → engine exact. Ex12: C-clamp → **7453.889216 N**. (13) design — max W for a 150 N hand on a 400 mm lever with the chapter jack's thread → engine.

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 true-to-scale wedge geometry with the wall; F2 the raise FBD set — B and the wedge separately, friction directions explicit; F3 the thread unwrapped to the incline with θ and φ marked; F4 the jack with thread + collar torques; F5 the self-locking boundary: P_lower vs tan α crossing zero at tan(φ1+φ3)) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; true-to-scale; LABEL CLEARANCE ≥ 30 px from every stroke. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (Q_raise = W tan(θ+φ); self-locking ⟺ tan θ < tan φ; tan α* = (μ1+μ3)/(1−μ1μ3); M_collar = μ_c W r_c; eff = tan θ/tan(θ+φ)); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks (the wedge linear system solve; the self-locking boundary); >= 6,000 words; palette `const c41 = {...}` (the c11 values — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5), font `const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech4B`; export `export const lessonMech402: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c41 + f41 at its top (the assembler keeps it once).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma F_x = 0`, `\\times`, `\\mu`, `\\tan^{-1}`, `\\theta`, `\\phi`, `\\alpha` — a lone `\t`, `\v`, `\m`, `\f` is a JS escape (tab, vertical tab, form feed) and produces live KaTeX errors. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit.

## ENGINE LAW (verify-first)
`v-mech402.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy the harness skeleton from v-mech301.ts), then the ENGINE section (NO part import): write the EXACT wedge solver in TypeScript with rational arithmetic (numerator/denominator integer pairs for the cos-factors, ×cos = 8/√65 numeric at the boundary) mirroring pin_check_mech401.py's wedge_raise_exact/wedge_lower_exact; recompute EVERY pin: the chapter wedge raise (the four exact fractions AND the 6-dp numerics), the lowering (P_hold, self-locking), the boundary (tan α* = 8/15, α* = 28.072487°); the screw-jack algebra (tan θ = lead/(2πr), Q_raise/Q_lower, torques, efficiency, collar, double-start, backdrive); the clamp; the lever jack; every exercise witness Ex1..Ex13; quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech402')`) auditing: identity fields exact; word floor >= 6,000; quiz key [2,0,3,1,3]; 12+ exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech301.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
