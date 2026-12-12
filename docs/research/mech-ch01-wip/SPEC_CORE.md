# SPEC_CORE — MECHANICS ch.1 'Kinematics in One Dimension' (PHYSICS RUN 15)

Self-contained contract for every seat. You write ONE file:
`/home/z/my-project/lock-in/docs/research/mech-ch01-wip/part-mechNNN.ts`.
The orchestrator owns harnesses, assembly, verification, book swap, gates.

## File anatomy (exact)

```ts
import type { Lesson } from '../../../src/data/library/types'

const <FAM>C = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const <FAM>F = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const <FAM>Svg = (w, h, label, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${...body}</svg>`
const <FAM>Txt = (x, y, s, size=13, color, anchor='middle', weight='600') => `<text${color==='#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x=... font-family=... fill=... >${s}</text>`
const <FAM>Line / <FAM>Box / <FAM>Circle / <FAM>Arrow (arrow = line + head dot)

export const lessonMechNNN: Lesson = { id, number, title, concepts, objectives, prerequisites, sources, blocks: [...] }
```

- Seat helper families (prefix EVERY const with your family letters — the assembler
  asserts zero duplicate consts across the six parts):
  - 1.1 → `mech1A` (palette const `mech1AC`, font `mech1AF`, fns `mech1ASvg/Txt/Line/Box/Circle/Arrow`)
  - 1.2 → `mech1B` · 1.3 → `mech1C` · 1.4 → `mech1D` · 1.5 → `mech1E` · 1.R → `mech1R`
- Type the helper fns concretely (strings: string | string[]) like pf10 — the file must pass `tsc --noEmit`.

## Lesson object law

- `id` (seat brief gives it), `number` ('1.1'...'1.6'), `title` exact per brief.
- `concepts`: 5–8 short chips. `objectives`: 4–6 sentences with pinned numbers inside.
- `prerequisites`: seat brief gives the exact id. `sources`: seat brief's exact array.
- `blocks`: narrative prose. Kinds: `heading` (text), `para` (text), `list` (ordered?, items),
  `figure` (caption + svg), `table` (caption, head, rows), `quiz`, `exercises`.

## The laws (absolute — the harness scans all of them)

1. **Word floor >= 6,000** per lesson (countLessonWords over all block text).
2. **Dollar law**: every `$` in prose pairs into `$...$` KaTeX spans (odd count = fail);
   ZERO `$` inside any svg string. Formula-heavy display math goes in `$...$`.
3. **Caret law (amendment 15)**: NO `^` anywhere in plain text (SVG labels, captions,
   quiz, tables, objectives). Powers are Unicode superscripts (t², m s⁻², 10⁻³, v²) or
   `$...$` KaTeX. Never write `m/s2` (use m/s²). XOR is ⊕, never ^.
4. **Palette law**: ONLY the 11 slate hexes above. No other `#rrggbb` anywhere.
5. **No placeholders**: TODO/FIXME/XXX/undefined/NaN/【 anywhere = fail.
6. **Figures**: >= 3 body `figure` blocks (1.2 and 1.5: >= 4) — precise code-computed
   SVG in the design system, referenced by the surrounding prose ("Figure 1 ..."),
   each with teaching caption; every svg has `role="img"` + `aria-label`.
   Graph axes drawn as real SVG lines with tick labels; physically honest shapes.
7. **Quiz**: one `quiz` block, 5 items, each 4 options, answer per brief's key,
   every explain >= 60 chars. Keys are banked library-wide — DO NOT deviate.
8. **Exercises**: one `exercises` block, `sets` at levels L1..L6 (six sets), 12 questions
   total (2 per set), each question: `q`, `solution` >= 3 steps (strings), `answer` string.
   >= 2 questions across the sets carry `figures` (solution SVGs, same palette + role=img
   + no-$ + no-caret laws; caption accurate; figure referenced by the solution steps).
9. **Voice**: match foundation-physics — rich narrative prose, honest registers, terms
   defined on first use, no bullet-only sections, every number from the pin register.
10. **No raw book text**: NCERT informs structure; every sentence is ours. Study-never-reproduce.

## Chapter ladder (seat 1.1 lists it in its opening `list` block)

1. The Derivative Definitions — `pmech-derivative-definitions`
2. Graphs by Slope and Area — `pmech-graphs-slope-area`
3. Deriving the Equations — `pmech-deriving-the-equations`
4. Variable-Acceleration Problems — `pmech-variable-acceleration`
5. Acceleration Due to Gravity — `pmech-acceleration-due-to-gravity`
6. The Kinematics Register — `pmech-the-kinematics-register`

## Pinned number register (pin_check_mech1.py 46/46 ALL GREEN — engine-checked)

- **A-world (seat 1.1)**: x(t) = 2t³ − 3t² + 5 m → v(t) = 6t² − 6t, a(t) = 12t − 6;
  x(0)=5, x(1)=4, x(2)=9, x(3)=32 m; v(0)=0, v(1)=0, v(2)=12, v(3)=36 m/s;
  a(0)=−6, a(1)=6, a(2)=18, a(3)=30 m/s²; turning instant t=1 s;
  secant witnesses at t=2: h=0.1 → 12.92, h=0.01 → 12.09 → v(2)=12 m/s;
  v-secant h=0.1 → 18.6 → a(2)=18 m/s²;
  displacement [0,3] = 27 m; distance = 1 + 28 = 29 m; avg velocity 9 m/s; avg speed 29/3 ≈ 9.67 m/s.
- **Van graph (seat 1.2)**: 0→12 m/s in 4 s (a = +3 m/s²), hold 12 m/s for 3 s,
  12→0 in 5 s (a = −2.4 m/s²); distances 24 + 36 + 30 = 90 m; T = 12 s; avg 7.5 m/s;
  a-t areas +12 / −12 m/s. Sprinter triangle: 0→10 in 2 s (a = 5), hold to t = 12 s:
  10 m + 100 m = 110 m; avg 110/12 ≈ 9.17 m/s. x(t)=t² slope at t=3 is 6.
- **Brake world (seat 1.3)**: u = 20 m/s, a = −4 m/s²: t_stop = 5 s, s = 50 m;
  s(t) = 20t − 2t², s(5) = 50; v² = u² + 2as → 0 = 400 − 8·50.
  Free world u = 5, a = 2, t = 6: v = 17 m/s, s = 66 m, v² = 289 = 25 + 264.
  nth-second: sₙ = u + a(2n−1)/2; u=5, a=2 → s₃ = 10 = s(3)−s(2);
  odd-number law u=0, a=2: 1, 3, 5, 7 per second.
- **Variable-a (seat 1.4)**: boat v = 20e^(−0.5t) m/s, a = −0.5v; v(2) = 20/e ≈ 7.36 m/s;
  s(2) = 40(1−1/e) ≈ 25.28 m; total 40 m. Spring a(x) = −2x from rest at x = 3:
  v² = 18 − 2x², v(0) = √18 ≈ 4.24 m/s, stops at x = 3. Sled a(t) = 3t² from rest:
  v = t³, s = t⁴/4; v(2) = 8 m/s, s(2) = 4 m. Reaction braking: 25 m/s, 0.5 s thinking
  = 12.5 m; a = −5 m/s² → 62.5 m; total 75 m.
- **Gravity (seat 1.5)**: g = 9.8 m/s² (honest note: 9.81 official value); drop 45 m:
  t = 3.03 s, v = 29.70 m/s; up at 29.4: t_up = 3 s, h = 44.1 m, T = 6 s;
  odd law from rest: 4.9, 14.7, 24.5, 34.3 m (1:3:5:7); drop 20 m: t = 2.02 s, v = 19.80 m/s;
  thrown down at 5 from 30 m: 4.9t² + 5t − 30 = 0 → t = 2.02 s, v = 24.76 m/s.

## Quiz keys (banked-disjoint, pairwise distinct — mech1_key_census.ts green)

1.1 [0,0,0,1,2] · 1.2 [0,0,1,3,3] · 1.3 [0,0,3,1,2] · 1.4 [0,1,0,3,3] · 1.5 [0,1,3,1,2] · 1.R [0,2,0,3,3]

## References on disk (use them — never author from memory)

- `docs/research/mech-ch01-wip/keph102.txt` — NCERT class 11 'Motion in a Straight Line'
  (real book: instantaneous velocity/speed §2.2, acceleration §2.3, kinematic equations §2.4,
  relative velocity §2.5, Galileo's law of odd numbers Example 2.5).
- `docs/research/mech-ch01-wip/keph103.txt` — NCERT class 11 'Motion in a Plane' (the door ahead).
- JEE register (web, logged in SOURCE_LOG): kinematics unit = frame of reference, motion in a
  straight line, position-time graphs, uniform/non-uniform acceleration, kinematic equations;
  sₙ = u + a(2n−1)/2 cross-checked.
- foundation-physics ch.3 (school first-pass motion) — preview not repetition: mechanics
  owns the CALCULUS register; reference 'pf-classic-one-dimensional-problems' as prereq.
