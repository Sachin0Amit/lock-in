# COMMON_SPEC — macroeconomics ch.2 "Money and the Economy: The Macro View"
EXAM-GAP LANE RUN 13 (2026-12-12). Five seats, one lesson each. Every seat
reads THIS file plus its own spec-macro20N.md. Nothing else.

## Mission
The macroeconomics book advances one chapter: ch.2 money's measures, the
money-demand trio, the LM groundwork, the central bank's rate ladder, and
the NCERT money-and-banking synthesis. Ch.1 "National Income Accounting"
(4 lessons, `macro-nia-*`) is written; its lessons are legal prerequisites.
Exam ground: CUET economics, UGC-NET Economics unit 2, IES, RBI Grade B,
NCERT Introductory Macroeconomics ch.3 (money and banking), BA/MA cores.

## Exact output paths (seat N writes BOTH files, nothing else)
- Part:   `/home/z/my-project/docs/research/macro-ch02-wip/part-macro201.ts` (…202/203/204/205)
- Engine: `/home/z/my-project/docs/research/macro-ch02-wip/v-macro201.ts`   (…202/203/204/205)

## Part-file skeleton
```ts
import type { Lesson } from '../../../src/data/library/types'

/** part-macro201.ts — one-line lesson statement (seat 13-a) ... */

// palette macro2A (seat B -> macro2B, C -> macro2C, D -> macro2D, E -> macro2E)
const macro2A = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const macro2AFONT = 'system-ui, sans-serif'
const r2A = (v: number): number => Math.round(v * 10) / 10
// svg helpers: macro2ASvg(w,h,aria,body) wraps `<svg viewBox="0 0 w h" xmlns=... role="img" aria-label="${aria}" font-family="${macro2AFONT}">`
// macro2ATxt(x,y,s,size=12.5,color=ink,anchor='middle',weight='600'), macro2ALine, macro2ADot,
// macro2ARect(x,y,w,h,fill,stroke,sw,rx), macro2AArrow(x1,y1,x2,y2,color,w), macro2ABadge(cx,cy,digit,color) [r=9 disc #fef3c7 ring color, digit 11px #1c1917],
// macro2APill(x,y,label,color,size=10) [width = label.length*size*0.56+16]

export const lessonMacro201: Lesson = { ... }
```
Copy the helper bodies verbatim from `docs/research/anatomy-ch02-wip/part-anat202.ts`
lines 33–83 (the proven zero-overlap helper set) renaming the prefix.

## Lesson object contract (types.ts is law)
- `id` / `number` / `title` / `concepts` (5–8) / `objectives` (4–6) /
  `prerequisites` (EXACTLY the ids pinned in your spec) / `sources` (the
  keys pinned in your spec) / `blocks`.
- Block kinds available: para, heading, callout (tone: definition | insight
  | warn | exam | theorem | historical), terms, equation (latex, note?),
  derivation (title, statement, steps[{label, formula?, explanation}],
  result), example (title, steps: string[], figures?, answer?), figure
  (caption, svg), table (head, rows), list (items, marker 'roman' for the
  Cengage (i)(ii)(iii) runs), quiz, exercises, formula, algorithm.
- Quiz: exactly ONE quiz block, 5 items, 5 options each, every item has an
  `explain`, the key EXACTLY as pinned.
- Exercises: exactly ONE exercises block, sets for L1..L6 with question
  counts 2/3/3/3/2/2 (15 total). Every question: `answer: '...'` (string)
  and `solution: [ 'line', 'line', ... ]` — an ARRAY of short worked lines,
  Cengage style (one move per line; open with the natural connective —
  Split / Take / Check / Now, / So, / or / Hence — and end the chain with a
  `∴`-style conclusion; the `answer` prints as the terminal ∴ line).
  ≥ 6 of the 15 questions carry `figures: [{ caption, svg }]` across the
  lesson (the solution-figure floor is 3; aim 3–4).
- Derivation `result` fields render RichText: write math inside `$...$`,
  clause-wise, never bare LaTeX; derivation titles and step labels render
  PLAIN (no `$...$`).
- WORD FLOOR: countLessonWords(lesson) >= 6000. Aim 6,200–7,200. The
  counter includes quiz explains and exercise solutions, excludes KaTeX.

## The hygiene laws (all machine-checked — violate none)
1. KaTeX in TS strings: EVERY TeX command double-backslashed
   (`\\frac{a}{b}`, `\\times`, `\\text{M}_1`); NO lone backslash-letter
   anywhere in the file outside `\\` and `\\uXXXX` escapes; subscripts via
   `$\\text{M}_1$` inside `$...$` spans or Unicode ₁ in plain text.
2. Superscript law: NO caret `^` in any plain-rendered string (svg text,
   table cells, quiz q/options/explain, captions, concepts, objectives,
   callout text). Use Unicode superscripts (10², 10⁻³, x², m², s⁻¹) or
   wrap in `$...$`. XOR written ⊕ if ever needed. Carets ONLY inside
   `$...$` spans and `formula:`/`latex:` fields.
3. SVG figures: `<text>` content is PLAIN — no `$`, no TeX, no caret, no
   hyphen-minus before a digit (write the Unicode minus U+2212 `−` for
   negatives: `−230`, `8 − 1.5 = 6.5`). font-size >= 10.5 everywhere.
   Strokes >= 1.2. role="img" + aria-label on every `<svg>` (no caret in
   the aria). NO text/geometry overlaps: never let a text bbox touch a
   rect edge, circle rim, line or polygon — labels ride fully INSIDE a box
   (with margin) or fully OUTSIDE it; leader lines start BELOW/OUTSIDE
   their label's bbox; pill/chip widths computed from the label
   (the anat2BPill formula); number badges = the macro2ABadge pattern.
   Palette: warm vivid hexes from the const ONLY (green/lime/teal/amber/
   orange/red family above) — NO blue (#2563eb, #3b82f6, #60a5fa…), NO
   indigo, NO retired muted hexes (#3f6212 #365314 #6b7a72 #b45309 #7c5a2e
   #4d7c0f #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2
   #b9c6bd #b9c4bd #9a6b2f). White text inside filled bars carries NO
   white halo (never paint-order stroke with white on white).
4. Body figures: 4–5 per lesson, captions start exactly `Figure N · `.
   Figures teach what the prose says — every label appears in the prose.
5. Prerequisites resolve to WRITTEN lessons only (the ids in your spec).
6. Global id uniqueness: the ids are grep-verified unused — do not invent
   others.
7. No image blocks (no rasters this fire); no `kind: 'algorithm'` needed.

## Engine contract (v-macro20N.ts)
```ts
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'
import { lessonMacro201 } from './part-macro201'

export {}
const checks: Array<{ ok: boolean; name: string; detail: string }> = []
const check = (name: string, ok: boolean, detail = ''): void => { checks.push({ok, name, detail}) }
// ENGINE section: recompute EVERY pinned number of your spec from
// primitives declared HERE (do not read the lesson object in this section).
// PIN section: audit the part object — block counts, quiz key exact,
//   5x5 quiz + explains, 15-exercise census 2/3/3/3/2/2, every solution
//   an array, word count >= 6000, figure counts, caption prefixes,
//   svg hygiene (plain text, U+2212, no caret, aria, palette hexes only,
//   font sizes >= 10.5), prerequisites exact, prerequisites resolve.
// print a summary of every check, then:
console.log(`ENGINE: ${pass} PASS / ${fail} FAIL`)
```
Run: `cd /home/z/my-project && bun run docs/research/macro-ch02-wip/v-macro201.ts`
GREEN = `ENGINE: N PASS / 0 FAIL` with N >= 55. Iterate until green.

## Seat discipline (the gateway-death law)
- Write the part file EARLY and OFTEN: after every completed section, save
  (Write/Edit the file). A seat that dies must leave a loadable part file.
- Order: palette+helpers first, then blocks top-to-bottom, then exercises,
  then quiz, then the engine, then iterate to green.
- Report back: the file paths, the engine line, the word count, the figure
  counts, and any pinned number you had to adapt (never adapt silently).
