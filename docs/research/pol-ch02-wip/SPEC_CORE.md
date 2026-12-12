# SPEC CORE — Political Science ch.2 'The Concepts of Political Theory' (EXAM-GAP LANE RUN 15)

You are ONE SEAT of a four-seat swarm. You own exactly ONE lesson. No other seat's
file may be touched; no cross-seat references are allowed. The orchestrator assembles
the chapter from your part file, so the contract below is byte-binding.

## Your deliverables (in priority order — SAVE OFTEN, never hold everything in memory)

1. `docs/research/pol-ch02-wip/v-pol2X.ts` — your ENGINE (write it FIRST, run it, iterate).
2. `docs/research/pol-ch02-wip/part-pol2X.ts` — the lesson part (the big file).

(Replace `X` with your seat letter A/B/C/D.) Work in staged windows: get the engine
green on a skeleton, then grow the part block by block, re-running the engine after
every 2-3 blocks. A seat that dies after staging is relaunched on its remains — files
on disk are the only thing that survives.

## Part-file anatomy (copy the shipped ch-01.ts conventions exactly)

```ts
import type { Lesson } from '../../../src/data/library/types'

const c2X = { ink:'#1e293b', mid:'#64748b', teal:'#059669', tealInk:'#334155',
  amber:'#d97706', orange:'#7c3aed', red:'#dc2626', green:'#2563eb',
  panel:'#e2e8f0', panel2:'#e2e8f0', sep:'#94a3b8', faint:'#94a3b8',
  white:'#ffffff', paper:'#ffffff' }
const f2X = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2X = (v: number): number => Math.round(v * 10) / 10
// helpers pol2XTxt / pol2ALine … pol2XSvg — see the template below
// figure builders pol2XFig1({aria}), pol2XFig2({aria}), …  (each returns ONE svg string)

export const lessonPol2X: Lesson = { id, number, title, concepts, objectives,
  prerequisites, sources, blocks: [ … ] }
```

Palette law: the DLD slate 11-hex set ONLY — `#1e293b #334155 #64748b #94a3b8
#e2e8f0 #059669 #2563eb #7c3aed #d97706 #dc2626 #ffffff` (the shipped ch-01
census law; the c2X mapping above is the byte-honest role mapping). NO other hex
anywhere in the file, no retired muted hexes. Structure strokes ≥1.2 px.

`pol2XTxt` template (the halo is the house style; text stays dark ink on light
fills — never white fill on a light plate):

```ts
const pol2XTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2X.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2X(x)}" y="${r2X(y)}" font-family="${f2X}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
```

plus (same shapes as ch-01):

```ts
const pol2XLine = (x1,y1,x2,y2,color=c2X.ink,w=2.4,dash='') => `<line …/>`
const pol2XDot  = (x,y,color=c2X.ink,r=4) => `<circle …/>`
const pol2XRrect = (x,y,w,h,rad,fill,stroke,sw=1.8) => `<rect rx=… />`
const pol2XRect = (x,y,w,h,fill,stroke,sw=1.8) => `<rect … />`
const pol2XBar = pol2XRect
const pol2XArrow = (x1,y1,x2,y2,color=c2X.ink,w=2.4,dash='') => line + `<polygon …/>`
const pol2XSvg = (w,h,label,body) => `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body)?body.join(''):body}</svg>`
```

Figure builders take `{ aria: string }` and return the svg string; each figure block
is `{ kind: 'figure', caption: '…', svg: pol2XFigN({ aria: '…' }) }`.

## SVG hygiene laws (each enforced by your engine + the chapter verifier)

- Amendment-16 NUMBERING VISIBILITY: every step number / list number / percentage
  chip reads at page scale — number badges ≥ 10.5 units, dark ink on a light disc,
  the semantic colour on the disc's RING, anchored beside the item it numbers;
  chip/pill labels ≥ 9.5 units with the pill width COMPUTED from its label;
  a label riding a saturated fill is bold ≥ 10.5 white with no halo or dark ink on a
  light plate. No white-on-white self-halo text ever.
- No caret `^` anywhere in SVG text args (superscript law): powers are Unicode
  superscripts (2³, 10⁻³) or reworded; XOR written ⊕. No raw `$…$` LaTeX inside SVG
  strings — SVG text is PLAIN text only.
- Minus sign U+2212 (`−`) in every SVG numeric context where a minus appears
  (never the hyphen); keep at least one real `−` or `\u2212` in your figure strings
  where it genuinely occurs (the verifier checks presence in the file).
- Every TeX command in TS strings is DOUBLE-backslashed (`\\times`, `\\subseteq`);
  no lone backslash-letter anywhere in the file.
- aria-labels on every figure; viewBox with generous margins; nothing may overlap
  text at 390px or 1280px (compute pill widths; spread rows ≥ 18px apart).

## Lesson contract (the Z census, byte-binding)

- `id`: your seat's assigned id; `number` '2.k'; kebab-case; globally unique.
- `concepts`: exactly 5–8 short phrases; `objectives`: exactly 5
  ("By the end you can …" verbs); `prerequisites`: ids of WRITTEN lessons only —
  use from: `pol-power-and-its-faces`, `pol-authority-and-legitimacy`,
  `pol-state-and-sovereignty`, `pol-approaches-census`, `pol-research-methods`
  (pol ch.1, all written) and any other already-written lesson id you are sure of;
  keep to pol-* ids to be safe.
- `sources`: ≥ 2 keys from this run's SOURCE_LOG block: `heywood-politics`,
  `ncert-political-theory`, `berlin-1958`, `rawls-1971`, `nozick-1974`,
  `ambedkar-aoc-1936`, `poona-pact-1932`, `hohfeld-1913`, `vasak-1977`,
  `udhr-1948`, `india-constitution`, `marshall-1950`, `renan-1882`,
  `gellner-1983`, `anderson-1983`, `herder-volksgeist`, `tagore-1917`,
  `france-laicite`, `us-first-amendment`, `hind-swaraj-1909`, `dandi-1930`,
  `bhargava-principled-distance`. Pick the ones your lesson actually uses.
- Word floor: **≥ 6,300 honest words** by countLessonWords (the floor the engine
  checks; aim 6,500–7,500; the census counts ALL human strings incl. quiz explains
  and exercise solutions).
- Blocks (in this order-feel, woven, never mechanical):
  opening `para`s → `heading`s organising 4–6 theory sections → `callout`s
  (`{kind:'callout', tone:'definition'|'theorem'|'insight'|'warn'|'historical'|'exam',
  title, text}` — ALWAYS `tone:`, never the bare-shorthand) → `terms` (5–8
  term/def pairs feeding the glossary) → 1–2 `table`s (sage header, real census
  data) → `list` blocks with `marker:'roman'` for example-runs → ≥ 4 body
  `figure` blocks → 2–3 `example` blocks (Cengage illustrations: crisp problem
  statement title + `steps: string[]` one move per line + terminal `answer`) →
  ONE `quiz` block → ONE `exercises` block.
- Quiz: exactly 5 items × 5 options; `answer` = the pinned key index per question;
  `explain` ≥ 40 chars, states why the wrong options fail. YOUR KEY IS PINNED IN
  YOUR SPEC — never reorder options after keying.
- Exercises: exactly 15 questions across 6 `sets` of level L1..L6 with sizes
  **2/3/3/3/2/2** in that order; EVERY question: `solution` as a `string[]`
  steps-array (≥ 2 lines, one move per line, connective-led: 'Now,' 'So,' 'Hence …'),
  an `answer` field (the terminal ∴ result), and ≥ 3 questions across the lesson
  carry `figures?: SolutionFigure[]` (0–2 per question, each `{caption, svg}`
  built with your pol2X helpers, caption = what THIS diagram shows for THIS
  solution). Solution figures use the same hygiene laws.
- Captions: PLAIN teaching sentences — the reader auto-numbers figures, so never
  begin a caption with 'Figure N —'. Every figure label appears in the prose
  terminology; every figure is referenced by surrounding prose.
- No `words` field on the lesson (honest count). No trailing newline issues; the
  file ends with the lesson export.
- Cengage voice: definitions open formally and get a symbolic restatement on its
  own line; properties lists are bullets with a verified instance; notes/cautions
  are short boxed single-ideas; exam corners map to real examinations honestly.

## Engine contract (`v-pol2X.ts`, on the v-pol1A pattern)

```ts
import { countLessonWords } from '../../../src/data/library/types'
import { lessonPol2X as lesson } from './part-pol2X'
```

- ENGINE section: recompute YOUR pinned numbers in code (echeck lines) — every
  number your spec pins must be recomputed, not string-matched.
- PINS section: audit the part — P01 id, P02 number/title, P03 prerequisites array,
  P04 sources ≥ 2, P05 concepts 5-8 + objectives 5, P06 words ≥ 6300, P07b quiz
  block present, P07 5×5, P08 key == pinned, P09 explains, P10 15 questions,
  P10b answers, P10c steps arrays ≥ 2 lines, P11+P12 census 2/3/3/3/2/2,
  P13 body figures ≥ 4, P14 figure builders ≥ 4, P15 solution figures ≥ 3
  embedded (count `q.figures` non-empty), P16 palette census (every `#rrggbb` in
  the 11-slate set), P17 no caret in `pol2XTxt(` args, P18 U+2212 present,
  P19 no lone backslash-letter TeX, P20 namespace self-containment (c2X/f2X/pol2X
  only — no c2A|c2B|c2C|c2D cross-refs beyond your own letter), P21 no words field.
- Report `pol2X TOTAL: N pass, M fail`; exit 1 on any fail.
- Run: `cd /home/z/my-project && bun run docs/research/pol-ch02-wip/v-pol2X.ts`

## Return (your final message)

Report: the two file paths, the engine score line, the countLessonWords number,
the quiz key, and a 6-line content summary (the censuses you pinned, the figures
you drew). No token, no credentials, no commit — the orchestrator ships.
