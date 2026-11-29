# SPEC mech401 — lesson 4.1 "Dry Friction: Tipping versus Sliding" (ENG RUN 5, engineering-mechanics ch.4)

You are authoring agent mech401 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch04-wip/v-mech401.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch04-wip/part-mech401.ts` — the lesson object, >= 6,000 words (target 9,500+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech401.ts` ALL GREEN before any prose). Then `part-mech401.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech401.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH04_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number is engine-verified there, 120/120 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/pin_check_mech401.py` (the Python ground truth — your TS engine mirrors it)
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/part-mech301.ts` + `v-mech301.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.8 sections 8.1-8.4 (register verified live at catdir.loc.gov): 8.1 Introduction; 8.2 The Laws of Dry Friction. Coefficients of Friction; 8.3 Angles of Friction; 8.4 Problems Involving Dry Friction. The laws: friction acts tangent to the contact surface opposing motion; max static friction F_m = μ_s N just before slip; kinetic F_k = μ_k N once sliding (μ_k < μ_s); the coefficients are (roughly) independent of contact area. Angles of friction: φ_s = arctan μ_s; the total reaction R lies within the friction cone; at impending motion R sits ON the cone surface. OUR OWN words throughout.
- Hibbeler 14e ch.8 sections 8.1-8.2 (banked): characteristics of dry friction, problems involving dry friction (the three problem classes).
- NPTEL 112103108 M4 L9 (Coulomb dry friction laws, simple surface contact problems, friction angles, types of problems).
- Sibling cross-reference: engineering-mechanics ch.2 (written) — the moment and couple machinery the tipping analysis consumes; cite `mech-moments-couples-and-their-algebra` and `mech-the-free-body-diagram-the-engineers-first-instrument` in prerequisites.

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-dry-friction-tipping-versus-sliding'`, `number: '4.1'`, `title: 'Dry Friction: Tipping versus Sliding'`
- `concepts` (5-8): Coulomb friction, coefficient of static friction, coefficient of kinetic friction, angle of friction, friction cone, impending motion, tipping, three problem classes
- `prerequisites: ['mech-moments-couples-and-their-algebra', 'mech-the-free-body-diagram-the-engineers-first-instrument']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [1,3,0,2,3].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech401.py and your TS engine)
1. **Opening motivation**: the frictionless idealization of ch.1's pulleys is a gift that must now be priced honestly; friction is the force that makes brakes, wedges and screws POSSIBLE and makes bearings EXPENSIVE. The Coulomb law stated with its honest limits (dry surfaces, moderate pressures; no lubricant film).
2. **The laws of dry friction**: F ≤ μ_s N (static), F = μ_k N (kinetic, μ_k < μ_s); the demo numbers: W = 500 N, μ_s = 0.4 → starts at **200 N**, μ_k = 0.3 → keeps moving at **150 N**. The area-independence honesty (a brick flat or on edge slides the same, to first order). Figure F1 could belong here or in §3.
3. **The angle of friction and the cone**: tan φ_s = μ_s; φ = **26.565051°** at μ = 0.5, **19.290046°** at μ = 0.35; the total reaction R stays inside the cone; the incline verge PROOF: R vertical when slipping is imminent ⇒ tan θ = μ. Figure F3 (the incline verge + cone). The factor-of-safety read: on a 15° incline at μ = 0.35, FOS = tan φ/tan θ = **1.306218**; 15° < 19.29° ⇒ stable.
4. **The three problem classes** (Hibbeler's census): (a) equilibrium with unknown friction (0 ≤ F ≤ μN — a RANGE); (b) impending motion (F = μ_s N, direction opposes the impending slip — the sign discipline); (c) motion (F = μ_k N). The decision procedure as a flow: draw the FBD → guess the impending slip direction → set F = μ_s N there → solve → CHECK the normal stays compressive and N acts where assumed.
5. **The tipping-versus-sliding duel** (the lesson's heart): block b = 0.4 m, h = 0.6 m, W = 500 N, μ_s = 0.5, P horizontal at height d. Sliding: P = μW = **250 N**. Tipping about the front edge when the normal crowds into the edge: P·d = W·b/2 → P_tip = Wb/(2d). The simultaneous point **d* = b/(2μ) = 0.4 m**. At d = 0.5 m (above d*): **tips first at 200 N** (friction demand 200 ≤ 250 ✓). At d = 0.3 m: P_tip = **1000/3 = 333.333 N** > 250 → **slides first at 250 N**. Figure F1 + F2 (the decision diagram). The design read: keep the push point LOW (d ≤ 0.4 m) and the block slides before it tips.
6. **The incline as the friction laboratory**: the range-of-P problem (W = 800 N, θ = 30°, μ = 0.3): **P_min = 192.153903 N** (hold it from sliding down), **P_max = 607.846097 N** (push it to the verge up) — friction makes equilibrium a RANGE, not a value; μ = tan 30° = 0.577350 makes EVERY angle the verge (P = 0). The horizontal-push variant (W = 500, θ = 20°, μ = 0.3): P(cos θ + μ sin θ) = W(μ cos θ + sin θ) → **P = 299.303813 N**.
7. **The pull-at-angle optimum**: crate W = 1000 N, μ = 3/4, pull at α above horizontal: P(α) = μW/(cos α + μ sin α); the denominator maximized at α* = arctan μ (derivation: cos α + μ sin α = √(1+μ²)·cos(α − φ)); **P_min = μW/√(1+μ²) = 3W/5 = 600 N at α* = 36.869898°** vs 750 N horizontal — pull UP 150 N cheaper; √(1+μ²) = 5/4 exactly. Pushing DOWN does the opposite (price it honestly: α = −30° gives a LARGER P). Figure F4.
8. **The ladder** (the classic two-surface problem): L = 5 m, W_L = 200 N, smooth wall, μ_floor = 0.4: ΣM_A gives tan θ_min = 1/(2μ) → **θ_min = 51.340192°**. Person (600 N) at the top: tan θ_min = (W_L/2 + W_P)/(μ(W_L+W_P)) = **35/16 = 2.1875 → 65.432829°**. Person climbing fraction x at θ = 60°: verge when μ(W_L+W_P)tan θ = W_L/2 + W_P·x → **x_max = 0.757094** — he can climb 75.7% of the ladder. Figure F5 (the ladder FBD with all four floor/wall forces).
9. **Two-block stacks** (friction decides the failure mode): A = 200 N on B = 300 N, μ_AB = 0.35, μ_ground = 0.45, P on B: verge when A is about to slip: **P = μ_AB·W_A + μ_gnd·(W_A+W_B) = 70 + 225 = 295 N**; P on A instead: A slides alone at **70 N** (ground holds B: 225 > 70) — the same two blocks, the force applied one level higher, a different failure.
10. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the tipping duel end to end (both d values); (b) the ladder with the person at the top; (c) the range-of-P incline; (d) the two-block stack.
11. **Exam callout** (tone 'exam'): guess the slip direction FIRST and put F = μ_s N against it; check N ≥ 0 everywhere (a negative normal means your FBD assumed the wrong contact); tipping is a MOMENT equation — take moments where the normal has crowded to; μ_k < μ_s always for the kinetic phase; ranges of equilibrium are honest answers.
12. **Quiz** (5 MCQs, key [1,3,0,2,3]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — a tip-verge block FBD, the ladder FBD, the stack FBD).

**The exercise register (pinned answers; engine-verify each):** Ex1: block W = 600 N, b = 0.45 m, h = 0.7 m, μ = 0.45, P at d = 0.35 m → d* = 0.5 m, d < d* → **slides at 270 N**. Ex2: same block, P at d = 0.6 m > 0.5 → **tips at 225 N**. Ex3: incline verge μ = tan 25° → tan 25° = **0.466308**, P = 0. Ex4: range of P (W = 1200, θ = 25°, μ = 0.25) → **235.249574 / 779.034252 N**. Ex5: optimum pull (W = 800, μ = 0.6) → **411.596604 N at 30.963757°**. Ex6: ladder no man (L = 4, W_L = 150, μ = 0.35) → **55.007980°**. Ex7: ladder with man at top (L = 5, W_L = 200, W_P = 600, μ = 0.4) → **65.432829°**. Ex8: climb fraction at θ = 60° → **0.757094**. Ex9: two-block stack (the W8 census) → **295 N**. Ex10: P on top block → **70 N**. Ex11: kinetic drop → 200 then 150. Ex12: horizontal push on 20° incline → **299.303813 N**. Ex13: friction angle μ = 0.35 → **19.290046°**, FOS on 15° = **1.306218**. Ex14: cabinet (W = 900, b = 0.5, h = 1.2, d = 0.9): P_tip = **250 N**; tile μ = 0.2 → slides at **180**; carpet μ = 0.35 → **tips at 250** (the honest read: the same cabinet tips on carpet, slides on tile). Ex15: design — choose d so sliding governs at exactly μW = 250 for W = 500, b = 0.4, μ = 0.5: need P_tip ≥ 250 → **d ≤ 0.4 m** (d* IS the design boundary).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 the tipping/sliding block with both thresholds and the reaction crowding to the edge; F2 the d* decision diagram; F3 the incline verge with the friction cone; F4 the pull-angle optimum geometry; F5 the ladder FBD) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212, never a hyphen-minus before a digit); aria-labels; true-to-scale geometry computed from the coordinates; LABEL CLEARANCE ≥ 30 px from every stroke (the RUN 3-4 VLM lessons). NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (the Coulomb laws; tan φ = μ; P_tip = Wb/(2d); d* = b/(2μ); tan θ_min ladder = 1/(2μ)); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks (the incline verge proof; the pull-angle optimum); >= 6,000 words; palette `const c41 = {...}` (the c11 values — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5), font `const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech4A`; export `export const lessonMech401: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c41 + f41 at its top (the assembler keeps it once).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma F_x = 0`, `\\times`, `\\mu`, `\\tan^{-1}` — a lone `\S`, `\v`, `\t`, `\m` is a JS escape (vertical tab, tab) and produces live KaTeX errors. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit.

## ENGINE LAW (verify-first)
`v-mech401.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy the harness skeleton from v-mech301.ts), then the ENGINE section (NO part import): recompute EVERY pin in TypeScript — the tipping duel (P_slide, P_tip at both d's, d*, the tip-verge friction demand); the incline verge (P = 0 at μ = tan θ); the range-of-P pair; the pull-angle optimum (evaluate P(α) numerically at α* to confirm the closed form, to 6-dp); the ladder trio (θ_min, the man-at-top verge, the climb fraction); the kinetic drop; the friction angles and FOS; the two-block stack both directions; every exercise witness Ex1..Ex15; quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech401')`) auditing: identity fields exact; word floor >= 6,000; quiz key [1,3,0,2,3]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech301.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
