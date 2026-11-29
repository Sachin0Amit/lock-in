# SPEC mech403 — lesson 4.3 "Belt-Pulley Systems and Brake/Clutch Friction" (ENG RUN 5, engineering-mechanics ch.4)

You are authoring agent mech403 for the LockIn Library. Your ONLY deliverables:
1. `docs/research/mech-ch04-wip/v-mech403.ts` — the verify-first ENGINE + PIN harness, ALL GREEN
2. `docs/research/mech-ch04-wip/part-mech403.ts` — the lesson object, >= 6,000 words (target 9,500+)

Report (final message): file paths, engine score X/X GREEN, word count, quiz key (5 indices), figure counts (body + solution), any catches where the engine overruled the spec.

## WORKING DISCIPLINE (v9.1 staged law — BINDING)
- Hard working window: ~35 minutes from now. ENGINE FIRST (`v-mech403.ts` ALL GREEN before any prose). Then `part-mech403.ts` SECTION BY SECTION (skeleton first, append as you draft); SAVE OFTEN — a partial file can be salvaged, an empty one cannot.
- Run command: `cd /home/z/my-project/lock-in && bun run docs/research/mech-ch04-wip/v-mech403.ts`

## READ FIRST (in this order)
- `/home/z/my-project/lock-in/docs/project/BOOK_FORMAT.md`
- `/home/z/my-project/lock-in/docs/research/MECH_CH04_MASTER_PLAN.md` (arc + THE PIN REGISTER — every number engine-verified, 120/120 GREEN)
- `/home/z/my-project/lock-in/docs/research/mech-ch04-wip/pin_check_mech401.py` (the Python ground truth — the 4.3 section)
- `/home/z/my-project/lock-in/src/data/library/types.ts`
- `/home/z/my-project/lock-in/docs/research/mech-ch03-wip/part-mech303.ts` + `v-mech303.ts` (exemplars — house voice, harness contract, palette/helper conventions; NOTE the parts use double-backslashed TeX in TS strings)

## REFERENCE GROUND (v9.2 amendment 9 — author AGAINST these, never memory alone)
- Beer & Johnston 9e ch.8 section 8.10 Belt Friction (register verified live at catdir.loc.gov) + the brake/clutch application census from the GATE register. The capstan law T1/T2 = e^{μβ}: derive from the differential element (dN = T·dθ, dF = μ·dN) — OUR OWN derivation. OUR OWN words throughout.
- Hibbeler 14e ch.8 sections 8.5-8.6 (banked): frictional forces on flat belts; frictional forces on V-belts (the groove normal-force factor).
- NPTEL 112103108 M4 L10 (disk friction (thrust bearing); belt friction (flat, V)).
- GATE 2026 ME Section 2 (banked): 'friction and its applications including rolling friction, belt-pulley, brakes, clutches, screw jack, wedge, vehicles' — brakes and clutches are THIS lesson's application census; belt-drive power-TRANSMISSION design (multi-stage, idlers, creep) is the future theory-of-machines book's (cross-referenced, one paragraph, not duplicated).
- Sibling cross-reference: 4.1's Coulomb law and friction cone; cite `mech-dry-friction-tipping-versus-sliding` and `mech-moments-couples-and-their-algebra` in prerequisites.

## LESSON OBJECT (pinned — verbatim)
- `id: 'mech-belt-pulley-systems-and-brake-clutch-friction'`, `number: '4.3'`, `title: 'Belt-Pulley Systems and Brake/Clutch Friction'`
- `concepts` (5-8): belt friction, capstan law, contact angle, band brake, disc clutch, uniform wear, uniform pressure, V-belt groove factor
- `prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra']`
- `sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech']`
- quiz key PINNED: [0,2,1,3,3].

## CONTENT OUTLINE (pinned — EVERY number engine-verified in pin_check_mech401.py and your TS engine)
1. **Opening motivation**: a rope wrapped twice around a post holds a ship; a belt grips a pulley; a clutch carries an engine's torque through nothing but axial squeeze — all one law: the capstan exponential. Friction here is not a nuisance; it is the TRANSMISSION.
2. **The capstan law derived**: the belt element over a drum: dN = T dθ, μ dN = dT → dT/T = μ dθ → **T1/T2 = e^{μβ}** (the derivation block, OUR OWN words); the numbers: β = π, μ = 0.3 → **2.566332**; β = π, μ = 0.25 → **2.193280**; 3 wraps at μ = 0.15 → **16.902024** (the dock capstan: 500 N of pull holds **8451.012086 N ≈ 8.45 kN**); a full turn at μ = 0.5 → **23.140693**. The exponential's honesty: doubling the WRAP multiplies the ratio; doubling μ multiplies the exponent. Figure F1 (the belt over a drum, tension arc, T1/T2, the element forces).
3. **Holding a load on a fixed drum**: 5 kN held by the rope's slack end (β = π, μ = 0.25): hold force **2279.690639 N**; the drum feels the torque (T1 − T2)·r = **680.077340 N·m** at r = 250 mm — the bearing must carry it.
4. **The band brake**: torque capacity (T1 − T2)·r; the chapter band (r = 200 mm, capacity 600 N·m → ΔT = 3000 N; β = 270° = 3π/2, μ = 0.3): ratio e^{0.3·1.5π} = **4.111207**; **T2 = 964.255950, T1 = 3964.255950 N**; the simple band brake (slack end anchored at the pivot; tight side on an 80 mm lever arm; actuator at 400 mm): **F_act = T1·a/L = 792.851190 N**. Figure F2 (the band brake geometry with anchor, actuator, wrap).
5. **The disc clutch**: axial W squeezes the annulus; torque from the friction integrated over the face. Two wear assumptions priced: uniform wear (p·r = const) **T = μW(r_o + r_i)/2**; uniform pressure **T = (2/3)μW(r_o³ − r_i³)/(r_o² − r_i²)**. The chapter clutch (μ = 0.25, W = 2000 N, r_o = 100 mm, r_i = 60 mm): **40 N·m (wear) vs 40.833333 N·m (pressure)** — a 2% design spread, and WHICH to trust (uniform wear for run-in faces); n pairs of surfaces multiply by n (two pairs: **80 N·m**). Figure F3 (the clutch annulus with the element).
6. **The flat-belt drive**: equal 300 mm pulleys, 1000 rpm, μ = 0.25, T_max = 1200 N, β = π: T2 = **547.125753**, ΔT = **652.874247 N**; belt speed v = ωr = **15.707963 m/s**; **P_max = ΔT·v = 10255.324685 W ≈ 10.26 kW**; torque (T1 − T2)r = **97.931137 N·m**; the cross-check P = T·ω agrees to 1e-9. Figure F4 (the drive with contact angles and the tight/slack sides).
7. **Unequal pulleys and the governing wrap**: open belt D = 400, d = 200, C = 600 mm: α = arcsin((D−d)/2C) = **9.594068°**; contact angles: small pulley **160.811864° (2.806696 rad)**, large **199.188136°** — the SMALLER wrap governs slip; say the honest design rule (check the small pulley first).
8. **The V-belt's wedge action**: the groove's normal-force multiplication: each side carries N = T/(2 sin(half-angle)); the effective μ′ = μ/sin(half-angle); groove half-angle 20°, μ = 0.25: μ′ = **0.730951**; traction ratio e^{μ′π} = **9.937849** vs the flat belt's 2.193280 — **4.531044× the traction at the same μ**. Figure F5 (the V-groove normal-force decomposition). The trade priced honestly: V-belts run hotter, bend-loss higher — one sentence.
9. **Worked Illustrations** (>= 3, >= 4 steps each): (a) the capstan derivation + the dock hold; (b) the band brake end to end; (c) the clutch both assumptions; (d) the flat-belt drive max power.
10. **Exam callout** (tone 'exam'): T1 is ALWAYS the tight side (the larger tension); β in RADIANS; the ratio depends only on the wrap and μ — never on the drum radius; the governing contact angle is the SMALLER of the two pulleys'; torque capacity is (T1 − T2)r; uniform wear is the design assumption for run-in clutches.
11. **Quiz** (5 MCQs, key [0,2,1,3,3]) + **Exercises** (15, L1-L6, full Cengage step solutions; >= 3 solutions carry SVG figures — the drum with the tension arc, the band brake lever, the clutch annulus).

**The exercise register (pinned answers; engine-verify each):** Ex1: capstan ratio at β = 180°, μ = 0.2 → **e^{0.2π} = 1.874460**. Ex2: 2 wraps, μ = 0.3 → **e^{0.3·4π} = 43.376212**. Ex3: hold 3 kN on a drum (β = π, μ = 0.3) → **1168.983412 N**. Ex4: band brake 180° wrap, μ = 0.35, torque 450 N·m at r = 150 mm → engine 6-dp (ΔT = 3000, ratio e^{0.35π} = 3.002837 → T2 = 1497.875443). Ex5: the chapter band brake's actuating force → **792.851190 N**. Ex6: clutch uniform wear (μ = 0.3, W = 1500, r_o = 90, r_i = 50 mm) → engine 6-dp (T = 0.3·1500·0.07 = 31.5 N·m). Ex7: same under uniform pressure → engine 6-dp (**32.357143**). Ex8: three pairs of surfaces → ×3. Ex9: flat-belt drive max power (equal 200 mm pulleys, 1200 rpm, μ = 0.3, T_max = 800 N) → engine 6-dp. Ex10: unequal pulleys (D = 300, d = 150, C = 450) → α = arcsin(1/6), wraps **160.811864° / 199.188136°** (the arcsin(1/6) family again). Ex11: V-belt μ′ (half-angle 15°, μ = 0.2) → μ/sin 15° = **0.772736**. Ex12: dock capstan 4 wraps μ = 0.12: 300 N holds → engine 6-dp (e^{0.12·8π} = **20.408040** → **6122.412040 N**). Ex13: torque the drum bearing carries in Ex3 (r = 200 mm) → (3000 − 1168.983412)·0.2 = **366.203318 N·m**. Ex14: design — max power for the chapter drive with a 2.2 kW budget → the required T_max. Ex15: the honest scope read — which parts of a belt-DRIVE system (idler placement, belt creep, multi-stage layout) belong to the theory-of-machines book (answer: all three — cross-referenced, not computed here).

## FIGURE PLAN (v9.2 amendments 10-11)
>= 4 body figures (F1 belt over drum with the tension arc + element forces; F2 band brake geometry; F3 clutch annulus; F4 flat-belt drive with wraps; F5 V-groove decomposition) + >= 3 solution figures. ALL computed SVG; vivid palette; SVG text PLAIN (minus = U+2212); aria-labels; true-to-scale arcs (compute the wrap arc endpoints from the contact angle); LABEL CLEARANCE ≥ 30 px from every stroke. NO AI rasters.

## FORMAT LAW (binding)
Cengage voice; formal definitions + symbolic restatement; result math in `$...$` clause-wise; no `\qquad` in `$...$`; no `$$`; headings plain; `terms` (5-8); `formula` cards (T1/T2 = e^{μβ}; torque = (T1−T2)r; uniform wear T = μW(r_o+r_i)/2; uniform pressure T = (2/3)μW(r_o³−r_i³)/(r_o²−r_i²); μ′ = μ/sin half-angle); >= 3 `example` blocks >= 4 steps; >= 2 `derivation` blocks (the capstan law; the clutch torque integrals); >= 6,000 words; palette `const c41 = {...}` (the c11 values — ink #166534, mid #65a30d, teal #0d9488, tealInk #0f766e, amber #d97706, orange #ea580c, red #dc2626, green #16a34a, panel #fef3c7, panel2 #ffedd5, sep #fcd34d, faint #5eead4, white #ffffff, paper #fffdf5), font `const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`, helpers prefixed `mech4C`; export `export const lessonMech403: Lesson`; import line EXACT: `import type { Lesson } from '../../../src/data/library/types'`. The part defines c41 + f41 at its top (the assembler keeps it once).
**THE KATEX ESCAPE LAW (BINDING):** in TS string literals EVERY TeX command is written double-backslashed — `\\Sigma`, `\\times`, `\\mu`, `\\beta`, `\\theta`, `\\e^{\\mu\\beta}` written as `e^{\\mu\\beta}` — a lone `\t`, `\b`, `\m`, `\f` is a JS escape (tab, backspace, form feed) and produces live KaTeX errors. Before you finish, scan your part for lone backslash-letter sequences (regex `(?<!\\)\\[a-zA-Z]` excluding genuine `\uXXXX` escapes) and fix every hit.

## ENGINE LAW (verify-first)
`v-mech403.ts` starts with EXACTLY:
```
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
```
then `export {}`, Chk + collectors + helpers (copy the harness skeleton from v-mech301.ts), then the ENGINE section (NO part import): recompute EVERY pin in TypeScript — the capstan ratios (Math.exp(μ·β) to 6-dp: 2.566332, 2.193280, 16.902024, 4.111207, 23.140693, and every exercise ratio); the drum hold + torque; the band brake (T1, T2, F_act with the receipt ΔT = 3000 exact); the clutch both assumptions (rational mm→m arithmetic: 40 vs 40.833333, pairs ×n); the belt drive (T2, ΔT, v, P, torque, the P = T·ω cross-check); the unequal-pulley wraps (Math.asin to 6-dp); the V-belt μ′ and ratio; every exercise witness Ex1..Ex15; quiz-key self-check. Then `async function runPins()` (with `mod = await import('./part-mech403')`) auditing: identity fields exact; word floor >= 6,000; quiz key [0,2,1,3,3]; 15 exercises L1-L6 with full steps solutions; >= 4 body + >= 3 solution figures; terms + formula blocks; >= 3 examples >= 4 steps; >= 2 derivations; hygiene scans (no `\qquad`, no `$$`, no raw TeX outside math, headings plain, no `words` field, SVG text has no `$`, no hyphen-minus before a digit inside SVG text, NO lone backslash-letter TeX command in TS string literals outside `\uXXXX`). End with EXACTLY:
```
/* ------------------------------------------------------------------ */
/* bottom harness                                                      */
/* ------------------------------------------------------------------ */
```
plus the report/exit harness copied from v-mech301.ts. ENGINE wins over prose — where they disagree, fix the prose and flag the catch in your report.
