# SPEC mech404 — lesson 4.4 "Rolling Resistance Priced" (ENG RUN 5, engineering-mechanics ch.4)

You are authoring agent mech404 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch04-wip/v-mech404.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch04-wip/part-mech404.ts` — the lesson object, >= 6,000 words (target 9,500+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech404.ts` ALL GREEN before any prose). Then `part-mech404.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech404.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH04_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number engine-verified, 120/120 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/pin_check_mech401.py` (the Python ground truth — the 4.4 section)
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/part-mech301.ts` + `v-mech301.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.8 sections 8.7-8.9 (register verified live at catdir.loc.gov): 8.7 Journal Bearings—Axle Friction; 8.8 Thrust Bearings—Disk Friction; 8.9 Wheel Friction—Rolling Resistance. OUR OWN words throughout.
- Hibbeler 14e ch.8 sections 8.7-8.8 (banked): frictional forces on journal bearings; rolling resistance.
- NPTEL 112103108: M4 L10 (disk friction/thrust bearing) + M5 L12-L13 (journal bearings; wheel friction and rolling resistance).
- GATE 2026 ME Section 2 (banked): 'rolling friction, vehicles' — the vehicle pricing is THIS lesson's application census.
- Sibling cross-reference: 4.1's Coulomb law; 4.3's disc-clutch integrals (the thrust-bearing disc friction uses the SAME integrals — cite the family); cite `mech-dry-friction-tipping-versus-sliding`, `mech-belt-pulley-systems-and-brake-clutch-friction` and `mech-moments-couples-and-their-algebra` in prerequisites.

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-rolling-resistance-priced'`, `number: '4.4'`, `title: 'Rolling Resistance Priced'`
- `concepts` (5-8): rolling resistance, coefficient of rolling resistance, journal bearing, axle friction, thrust bearing, disc friction, vehicle resistance, friction pricing
- `prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-belt-pulley-systems-and-brake-clutch-friction', 'mech-moments-couples-and-their-algebra']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [3,1,2,0,3].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech401.py and your TS engine)
1. **Opening motivation**: why does the wheel exist? Sliding a 500 N crate on dry tile costs 150 N of pull; rolling the same crate costs 0.833 N — **180× cheaper, exactly**. The wheel is not a friction-eliminator: it CONVERTS sliding friction (μ ~ 0.3) into rolling resistance (δ ~ 0.5 mm against r ~ 300 mm), and the lesson prices that conversion honestly.
2. **The rolling-resistance mechanism**: a real wheel and ground both deform; the ground reaction N shifts FORWARD by the lever arm δ (the coefficient of rolling resistance — a LENGTH, in mm: the honesty note that δ carries units). The couple W·δ must be overcome by the pull's moment P·r → **P = W·δ/r**. Derivation block from the shifted-reaction FBD. Figure F1 (the wheel with the shifted reaction, δ, the couple). The chapter wheel (r = 300 mm, W = 500 N, δ = 0.5 mm): couple **0.25 N·m**, pull **P = 5/6 = 0.833333 N**; vs sliding at μ = 0.3 = 150 N → **180× exactly**.
3. **The journal-bearing wheel** (rolling + axle friction combined): the classic Beer-style census: **P = W(δ + μ_j·a)/r** (derivation: the axle friction couple μ_j·W·a adds to the rolling couple). The chapter wheel (r = 400 mm, axle radius a = 20 mm, μ_j = 0.12, δ = 0.4 mm, W = 800 N): **P = 5.6 N exactly**; the honesty read: the journal term μ_j·a = **2.4 mm dominates δ = 0.4 mm** — 6× of the total pull is bearing friction, not ground rolling. Figure F2 (the pull budget: the two couples stacked). The upgrade: μ_j → 0.001 (a ball bearing) → **P = 0.84 N, a 6.666667× saving** — why the ball bearing exists.
4. **Thrust bearings and disc friction**: the SAME integrals as 4.3's clutch, worn faces: uniform wear **M = μW(r_o + r_i)/2**; uniform pressure **M = (2/3)μW(r_o³ − r_i³)/(r_o² − r_i²)**; end bearing r_i = 0 variants. The chapter collar (μ = 0.2, W = 900 N, r_o = 50 mm, r_i = 25 mm): **6.75 N·m (wear) vs 7.0 N·m (pressure)** — all exact rationals; end bearing: **6.0 / 4.5 N·m**. Figure F3 (the annulus, both assumptions marked).
5. **Vehicles priced** (the GATE census): the resistance budget on a grade: grade force W·sin θ + rolling W·δ/r (+ aero named, not modeled). The chapter car (W = 12 kN, r = 300 mm, δ = 0.6 mm, 1-in-10 grade: sin θ = 1/√101): grade **1194.044628 N** vs rolling **24 N** — **the grade costs 49.75× the rolling resistance**; on the flat the rolling force is the whole honest story at low speed. Figure F4 (the car on the grade with the force budget).
6. **Braking without tipping**: the tip threshold a_tip = g·(b/h) (deceleration that moves the normal to the front edge); the μ-limited deceleration a = μg. The chapter car (b = 1.2 m, h = 0.55 m): **a_tip = 21.396327 m/s²** vs **a_μ = 6.864655 m/s²** at μ = 0.7 — **a passenger car SLIDES before it TIPS**; the b/h margin is the design's tip guard; note when it flips (tall, narrow, top-heavy vehicles; the honesty note).
7. **The rail wheel**: steel on steel: r = 450 mm, W = 100 kN, δ = 0.25 mm → **P = 55.555556 N** per wheel vs sliding the same 100 kN at μ = 0.2 = 20 kN — **360× cheaper (exact)**; a 4-axle wagon: 222.22 N of rolling resistance total vs 80 kN of sliding — why 1000-tonne trains move. Figure F5 (the pricing bars: rail vs crate vs sliding).
8. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the shifted-reaction derivation + the 180× pricing; (b) the journal-bearing wheel budget + the bearing upgrade; (c) the disc-friction collar both assumptions; (d) the vehicle grade + brake margin.
9. **Exam callout** (tone 'exam'): δ is a LENGTH (convert mm to m — the classic unit slip); P = W(δ + μ_j·a)/r is ONE formula carrying both couples; the tip-vs-slide brake check compares g·b/h against μg; rolling resistance never causes slip — it is a couple, not a surface force; the uniform-wear assumption for run-in faces.
10. **Quiz** (5 MCQs, key [3,1,2,0,3]) + **Exercises** (14, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the shifted-reaction FBD, the pull-budget stack, the grade budget).

**The exercise register (pinned answers; engine-verify each):** Ex1: pure rolling (r = 200 mm, W = 300 N, δ = 0.4 mm) → **P = 0.6 N**; sliding at μ = 0.4 → 120 N; ratio **200×**. Ex2: the couple read (W = 800, δ = 0.6 mm) → **0.48 N·m**. Ex3: journal wheel (r = 350 mm, a = 15 mm, μ_j = 0.1, δ = 0.5 mm, W = 600 N) → engine 6-dp (P = 600(0.0005+0.0015)/0.35 = **3.428571 N**). Ex4: bearing upgrade on Ex3 (μ_j → 0.002) → **0.908571 N**. Ex5: disc friction wear (μ = 0.15, W = 1200, r_o = 60, r_i = 30 mm) → **8.1 N·m** exact. Ex6: same under uniform pressure → **8.4 N·m** exact ((2/3)·0.15·1200·((60³−30³)/(60²−30²)) = 120·0.070 — engine confirms). Ex7: end bearing (r_i = 0): pressure (2/3)μW·r_o → **7.2 N·m**; wear μW·r_o/2 → **5.4 N·m**. Ex8: vehicle grade (W = 16 kN, r = 350 mm, δ = 0.5 mm, 1-in-8 grade: sin θ = 1/√65) → grade **1984.555753 N**, rolling **22.857143 N**, ratio **86.824314**. Ex9: brake margin (b = 1.3 m, h = 0.6 m, μ = 0.8): a_tip = **21.247742 m/s²**, a_μ = **7.845320 m/s²** → slides first. Ex10: rail wheel (r = 500 mm, W = 120 kN, δ = 0.2 mm) → **48 N**; sliding at μ = 0.18 → 21.6 kN; ratio **450×**. Ex11: design — choose r so P ≤ 1.5 N for W = 900 N, δ = 0.5 mm → **r ≥ 0.3 m**. Ex12: trolley with four 80 mm casters, δ = 0.3 mm, W = 1200 N → P = **4.5 N** total (the per-wheel W shares evenly). Ex13: the same trolley with plain journals (a = 8 mm, μ_j = 0.15) → P = 1200(0.0003 + 0.0012)/0.08 = **22.5 N** — the 5× tax of cheap wheels. Ex14: the honest-scope read — which resistance is NOT modeled here (aerodynamic drag; answer: named, priced qualitatively, never computed — the honest boundary).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 the shifted-reaction wheel with δ; F2 the journal-wheel pull budget; F3 the disc-friction annulus; F4 the car on the grade; F5 the pricing bars) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; true-to-scale; LABEL CLEARANCE ≥ 30 px from every stroke. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (P = W·δ/r; P = W(δ + μ_j·a)/r; uniform wear M = μW(r_o+r_i)/2; uniform pressure M = (2/3)μW(r_o³−r_i³)/(r_o²−r_i²); a_tip = g·b/h); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks (the shifted reaction; the journal-bearing budget); >= 6,000 words; palette `const c41 = {...}` (the c11 values — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5), font `const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech4D`; export `export const lessonMech404: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c41 + f41 at its top (the assembler keeps it once).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma`, `\\times`, `\\mu`, `\\delta`, `\\theta` — a lone `\t`, `\d`, `\m`, `\f` is a JS escape (tab, form feed) and produces live KaTeX errors. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit.

## ENGINE LAW (verify-first)
`v-mech404.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy the harness skeleton from v-mech301.ts), then the ENGINE section (NO part import): recompute EVERY pin in TypeScript — the pure-rolling pricing (P = W·δ/r exact rationals: 5/6 N, 180×); the journal wheel (P = W(δ+μ_j·a)/r exact: 5.6 N; the term dominance; the bearing upgrade 0.84 N, 6.666667×); the disc friction (exact Fractions as float receipts: 6.75, 7.0, 6.0, 4.5 N·m); the vehicle budget (sin θ = 1/√101, the grade/rolling ratio, the brake margins a_tip vs μg); the rail pricing (55.555556 N, 360×); every exercise witness Ex1..Ex14 (each recomputed, not copied); quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech404')`) auditing: identity fields exact; word floor >= 6,000; quiz key [3,1,2,0,3]; 14 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech301.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
