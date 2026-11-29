# SPEC_CORE — pf-ch01 part-file contract (every seat obeys this; the brief adds the seat's own arc)

## Output
ONE TypeScript file at `docs/research/pf-ch01-wip/part-pf1XX.ts`. No other files. No shell commands.

## File shape (mirror `docs/research/wh-ch03-wip/part-wh304.ts` — read it once as the shape mirror)
1. First line: `import type { Lesson } from '../../../src/data/library/types'` — the ONLY import.
2. A palette const + SVG helper functions (see below), named with your seat suffix.
3. `export const lessonPf1XX: Lesson = { ... }` (export name given in the brief).

## Helpers (exact pattern; suffix varies per seat, e.g. c1/f1/pf1Svg for seat 101)
```ts
const c1 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f1 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf1Svg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf1Txt = (x: number, y: number, s: string, size = 13, color = c1.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f1}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf1Line = (x1: number, y1: number, x2: number, y2: number, color = c1.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf1Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf1Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf1Arrow = (x1: number, y1: number, x2: number, y2: number, color = c1.ink, w = 2.5): string =>
  pf1Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
```

## Lesson interface (the fields you may set)
- `id` (exact string from brief), `number` (exact), `title` (exact), `concepts` (exact list from brief),
  `objectives` (3-5 strings), `prerequisites?` (only if the brief lists any), `sources` (exact keys from brief),
  `blocks` (the body).

## Block vocabulary (the ONLY kinds)
- `{ kind: 'para', text }`
- `{ kind: 'heading', text }`
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title, text }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex, note? }` — raw KaTeX WITHOUT $ delimiters; escape backslashes for TS strings
- `{ kind: 'derivation', title?, steps: [{ label, formula?, explanation }] }`
- `{ kind: 'example', title, steps: string[], answer }` — steps may mix words and $math$
- `{ kind: 'figure', caption, svg }` — inline SVG string from the helpers
- `{ kind: 'table', caption?, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], ordered?, marker? }`
- `{ kind: 'quiz', items: [{ q, options: [4 strings], answer: 0-3, explain }] }`
- `{ kind: 'formula', name, latex, note? }`

## Math + text rules (hard)
- Inline math in ANY text field: `$...$` KaTeX pairs. `equation`/`derivation.formula`/`formula` carry raw KaTeX (no $).
- NEVER write a bare `$` followed by digits in prose (no currency amounts). Use words.
- Escape backslashes for TS: `'\\frac{1}{2}'` renders \frac{1}{2}.
- No Markdown syntax anywhere in text fields.
- Scientific notation in prose: `$9.4607 \\times 10^{15}\\ \\text{m}$` style.

## SVG rules (hard)
- Every svg: `role="img"` + honest `aria-label`; ALL text ≥ 8px inside the viewBox; ~0.6 × fontSize px per character for width planning; no overlapping labels; palette fills only (dark-mode safe, no pure black/white text except `white` on colored fills); ≥ 8px margins.
- Figures must be referenced by surrounding prose; captions are one accurate line each.

## Quality bar (hard)
- Quiz: exactly 5 items × 4 plausible options; the answer indexes match the brief's EXACT key, in order; every `explain` ≥ 60 chars; the correct option carries the pinned value/phrase.
- Exercises: the brief's exact set structure (three sets × two questions at L1..L6 = 12 per lesson unless the brief says otherwise); every question: `q`, `solution` as `string[]` (short worked lines, Cengage connective style — 'Split / Take / Check / Now, / So, / Hence' — words + $math$ mixed), `answer` (exact final result), optional `figures` (≤ 2 per question, only where the diagram genuinely aids THAT solution).
- Word floors (the registry's countLessonWords counter): lessons 1.1–1.5 ≥ 6,000 — write ~6,900; the review seat ≥ 4,000 — write ~4,600. Full teaching paragraphs (3-6 sentences), no filler, no bullet-only sections.
- Accuracy law: use ONLY the pinned numbers in the brief; every arithmetic claim must be true; never invent dates, names or statistics beyond the brief's own.
