# SPEC_CORE — fchem-ch03 part-file contract (every seat obeys this; the seat brief adds the seat's own arc)

## Output
ONE TypeScript file at `docs/research/fchem-ch03-wip/part-fchem3XX.ts`. No other files. No shell commands.

## File shape (mirror `docs/research/fchem-ch02-wip/part-fchem201.ts` — read it once as the shape mirror)
1. First line: `import type { Lesson } from '../../../src/data/library/types'` — the ONLY import.
2. A palette const + SVG helper functions (see below), named with your seat suffix.
3. `export const lessonFchem3XX: Lesson = { ... }` (export name given in the brief).

## Helpers (exact pattern; suffix varies per seat, e.g. fcA/fB3/fchem3ASvg for seat 301)
```ts
const fcA = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fB3 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const fchem3ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const fA3Txt = (x: number, y: number, s: string, size = 13, color = fcA.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${fB3}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const fA3Line = (x1: number, y1: number, x2: number, y2: number, color = fcA.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const fA3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const fA3Circle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const fA3Arrow = (x1: number, y1: number, x2: number, y2: number, color = fcA.ink, w = 2.5): string =>
  fA3Line(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
```
Suffix rule: seat 301 uses `fcA`/`fB3` + `fchem3ASvg`+`fA3*` helpers; 302 → `fcB`/`fC3` + `fchem3BSvg`+`fB3*` (text helper `fB3Txt`, line `fB3Line`, box `fB3Box`, circle `fB3Circle`, arrow `fB3Arrow`); 303 → `fcC`/`fD3` + `fchem3CSvg`+`fC3*`; 304 → `fcD`/`fE3` + `fchem3DSvg`+`fD3*`; 305 → `fcE`/`fF3` + `fchem3ESvg`+`fE3*`; 3R → `fcR`/`fR3` + `fchemRSvg3`+`fR3*`. NEVER reuse another seat's const names (the assembler keeps all preambles in one file).

## Lesson interface (the fields you may set)
- `id` (exact string from brief), `number` (exact), `title` (exact), `concepts` (exact list from brief),
  `objectives` (3-5 strings), `prerequisites` (exact id list from brief),
  `sources` (exact keys from brief), `blocks` (the body).

## Block vocabulary (the ONLY kinds)
- `{ kind: 'para', text }`
- `{ kind: 'heading', text }`
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title, text }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex, note? }` — raw KaTeX WITHOUT $ delimiters; escape backslashes for TS strings
- `{ kind: 'derivation', title?, statement?, steps: [{ label, formula?, explanation }], result? }`
- `{ kind: 'example', title, steps: string[], answer }` — steps may mix words and $math$
- `{ kind: 'figure', caption, svg }` — inline SVG string from the helpers
- `{ kind: 'image', src, alt, caption }` — the AI-generated raster (src given in the brief; caption starts straight with the teaching line; alt describes the actual picture)
- `{ kind: 'table', caption?, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], ordered?, marker? }`
- `{ kind: 'quiz', items: [{ q, options: [4 strings], answer: 0-3, explain }] }`
- `{ kind: 'exercises', sets: [{ level: 'L1'|'L2'|'L3'|'L4'|'L5'|'L6', questions: [...] }] }`
- `{ kind: 'formula', name, latex, note? }`
- `{ kind: 'algorithm', title?, lines: [{ code, note? }] }` (only where a procedure needs it)

Exercise question shape: `{ q, solution: string[] (Cengage chain — short worked lines led by connectives Split / Take / Check / Now, / So, / or / Hence; words + $math$ mixed), answer, figures? (≤ 2 per question, only where a diagram genuinely aids THAT solution) }`.

## Math + text rules (hard)
- Inline math in ANY text field: `$...$` KaTeX pairs. `equation`/`derivation.formula`/`formula` carry raw KaTeX (no $).
- NEVER write a bare `$` followed by a digit in prose (no currency amounts). Use words.
- Escape backslashes for TS: `'\\frac{1}{2}'` renders \frac{1}{2}.
- No Markdown syntax anywhere in text fields. No `**` bold inside SVG strings.
- Units: °C is fine as prose; scientific notation in prose: `$6.022 \\times 10^{23}$` style.
- Minus sign in SVG text: use U+2212 `−` (never a hyphen before a digit). Ranges use the en dash `–`.
- Subscripts in SVG text: plain digits (H2O, CO2, 1s2 2s2 2p6) — never `<tspan>` math.

## SVG rules (hard)
- Every svg: `role="img"` + honest `aria-label`; ALL text ≥ 8px inside the viewBox; ~0.6 × fontSize px per character for width planning; no overlapping labels; palette fills only (dark-mode safe, warm hues only, no blue/indigo); ≥ 8px margins; viewBox with explicit width/height numbers.
- Caption rule: the site renderer prepends its own `Figure N —` to every caption, so caption text must NOT begin with 'Figure N.' — start straight with the teaching line.
- Figures must be referenced by the surrounding prose; captions are one accurate line each.
- NO `$` characters anywhere inside an SVG string (labels are plain text; configurations write as plain `1s2 2s2 2p6`, energy values as plain `−13.6 eV`).
- Equations inside SVG text: write them plain (e.g. `E n = −13.6/n2 eV` uses the U+2212 minus and plain digits; subscripts as plain digits after the letter).

## Raster rules (the v9.7 three-instrument law, hard)
- The AI-generated image is embedded with `{ kind: 'image', src, alt, caption }` — the src path is given EXACTLY in the brief; never invent another path.
- The raster carries NO text/math/labels — all precise labels, captions and numbers live in the surrounding SVG/HTML/KaTeX. The caption asserts structure only, never exact counts printed inside the picture.
- The image block sits right after the paragraph that references it (the prose names the scene and why the picture helps).

## Quality bar (hard)
- Quiz: exactly 5 items × 4 plausible options; the answer indexes match the brief's EXACT key, in order; every `explain` ≥ 60 chars; the correct option carries the pinned value/phrase.
- Exercises: three sets — L1, L3, L5 (2 questions each = 6 per lesson; the set `level` values are exactly 'L1','L3','L5') — every question fully worked with a verified `answer` matching the pinned arithmetic.
- Word floor (the registry's countLessonWords counter): lessons 3.1–3.5 ≥ 6,000 — write ~6,900; the review seat ≥ 4,000 — write ~4,600. Full teaching paragraphs (3-6 sentences), no filler, no bullet-only sections. Headings open sections; every section carries real prose.
- Accuracy law: use ONLY the pinned numbers in the brief; every arithmetic claim must be true; never invent dates, names or statistics beyond the brief's own. Where a school register simplifies (e.g. 'the Rydberg check gives 656.5 nm against the observed 656.3 nm — the air-wavelength subtlety sits beyond school depth'), say the honest precise value beside it.
- Exam honesty: items styled like exam questions may be labelled 'exam-style'; never claim an official paper as source.
- Cross-chapter honesty: prerequisites are lesson ids (ch.1 ids like fchem-particulate-nature, ch.2 ids like fchem-mole-ledger exist as written lessons); the physics shelf's foundation book deepens the same story from the measurement side — mention it in prose at most, never as a lesson link.
