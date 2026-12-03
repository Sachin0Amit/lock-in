# SPEC_CORE — pf-ch02 part-file contract (every seat obeys this; the brief adds the seat's own arc)

## Output
ONE TypeScript file at `docs/research/pf-ch02-wip/part-pf2XX.ts`. No other files. No shell commands.

## File shape (mirror `docs/research/pf-ch01-wip/part-pf101.ts` — read it once as the shape mirror)
1. First line: `import type { Lesson } from '../../../src/data/library/types'` — the ONLY import.
2. A palette const + SVG helper functions (see below), named with YOUR seat letter suffix (A/B/C/D/E/F per the brief).
3. `export const lessonPf2XX: Lesson = { ... }` (export name given in the brief).

## Helpers (exact pattern; YOUR seat letter L replaces X everywhere: cA/fA/pf2ASvg for seat 201, cB/fB/pf2BSvg for 202, ... cF for 206)
```ts
const cA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fA = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf2ATxt = (x: number, y: number, s: string, size = 13, color = cA.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${fA}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf2ALine = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf2ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf2ACircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf2AArrow = (x1: number, y1: number, x2: number, y2: number, color = cA.ink, w = 2.5): string =>
  pf2ALine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
```
(Swap every A for your seat letter. The palette values stay identical.)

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
- `{ kind: 'exercises', title, sets: [{ level: 'L1'..'L6', questions: [{ q, solution: string[], answer, figures?: [{ caption, svg }] }] }] }`

## Math + text rules (hard)
- Inline math in ANY text field: `$...$` KaTeX pairs. `equation`/`derivation.formula`/`formula` carry raw KaTeX (no $).
- NEVER write a bare `$` followed by digits in prose (no currency amounts). Use words.
- Escape backslashes for TS: `'\\frac{1}{2}'` renders \frac{1}{2}. (KaTeX needs `\\ ` for thin space in text fields.)
- No Markdown syntax anywhere in text fields.
- Scientific notation in prose: `$9.4607 \\times 10^{15}\\ \\text{m}$` style.
- Dimensional formulas in prose/equations: use `[M^{1}L^{1}T^{-2}]` KaTeX bracket style.

## SVG rules (hard)
- Every svg: `role="img"` + honest `aria-label`; ALL text ≥ 8px inside the viewBox; ~0.6 × fontSize px per character for width planning; no overlapping labels; palette fills only (dark-mode safe, no pure black/white text except `white` on colored fills); ≥ 8px margins.
- Figures must be referenced by surrounding prose; captions are one accurate line each.
- Superscripts inside SVG text: use Unicode-free plain forms like 'M L T-2' or 'L2' (e.g. '10-3 kg'), never raw `<` `>` inside attribute strings; keep labels short.

## Quality bar (hard)
- Quiz: exactly 5 items × 4 plausible options; the answer indexes match the brief's EXACT key, in order; every `explain` ≥ 60 chars; the correct option carries the pinned value/phrase.
- Exercises: the brief's exact set structure (six levels L1..L6, two questions each = 12 per lesson); every question: `q`, `solution` as `string[]` (short worked lines, Cengage connective style — 'Split / Take / Check / Now, / So, / Hence' — words + $math$ mixed), `answer` (exact final result), optional `figures` (≤ 2 per question, only where the diagram genuinely aids THAT solution).
- Word floors (the registry's countLessonWords counter): every seat ≥ 6,000 — write ~6,900. Full teaching paragraphs (3-6 sentences), no filler, no bullet-only sections.
- Accuracy law: use ONLY the pinned numbers in the brief; every arithmetic claim must be true; never invent dates, names or statistics beyond the brief's own. The brief's numbers are pre-verified by scripts/pin_check_pf2.py (84/84 green).
