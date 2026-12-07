# SPEC_CORE — pf-ch05 part-file contract (every seat obeys this; the brief adds the seat's own arc)

## Output
ONE TypeScript file at `docs/research/pf-ch05-wip/part-pf5XX.ts`. No other files. No shell commands except the self-check below.

## File shape (mirror `docs/research/pf-ch04-wip/part-pf401.ts` — read it once as the shape mirror)
1. First line: `import type { Lesson } from '../../../src/data/library/types'` — the ONLY import.
2. A palette const + SVG helper functions (see below), named with YOUR seat letter suffix (M/N/O/P/Q/R per the brief — all six parts concatenate into one ch-05.ts, so the letters must be DISTINCT per seat).
3. `export const lessonPf5XX: Lesson = { ... }` (export name given in the brief).

## Helpers (exact pattern; YOUR seat letter L replaces X everywhere (M for 501, N for 502, O for 503, P for 504, Q for 505, R for 506): cM/fM/pf5MSvg for seat 501, cN for 502, cO for 503, cP for 504, cQ for 505, cR for 506)
```ts
const cM = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const fM = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf5MSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf5MTxt = (x: number, y: number, s: string, size = 13, color = cM.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fM}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf5MLine = (x1: number, y1: number, x2: number, y2: number, color = cG.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf5MBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf5MCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf5MArrow = (x1: number, y1: number, x2: number, y2: number, color = cM.ink, w = 2.5): string =>
  pf5MLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
```
(Swap every M for your seat letter. The palette values stay identical. NOTE: the label stroke is CONDITIONAL on the fill not being white — the RUN 5 halo law; copy the helpers exactly as written, never the unconditional-halo variant.)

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
- **SUPERSCRIPT NOTATION LAW (amendment 15, ABSOLUTE):** in every PLAIN-TEXT field — SVG figure text (including aria-labels), table cells, quiz q/options/explain, captions, objectives, terms, `answer` strings, `example.answer` — a power renders as a true Unicode superscript: `m/s²`, `m s⁻²`, `kg m/s²`, `cm²`, `2ⁿ` — NEVER `m/s2` or `m/s^2`. Carets live ONLY inside `$...$` KaTeX spans and latex:/formula: fields. In prose text fields, prefer `$m/s^2$` KaTeX; in SVG labels and short `answer` strings use the Unicode `²`/`³`/`⁻¹`/`⁻²` glyphs (they render fine in the site fonts).
- g = 9.8 m/s² throughout chapter 5 (stated openly in your seat's opening; the chapter's pinned convention — the briefs' numbers assume it: 50 kg → 490 N, 1 kgf = 9.8 N, 2.5 kg → 24.5 N).

## SVG rules (hard)
- Every svg: `role="img"` + honest `aria-label`; ALL text ≥ 8px inside the viewBox; ~0.6 × fontSize px per character for width planning; no overlapping labels AND no line/stroke/axis crossing through any text (the RUN 5/6 VLM-sweep law: keep every label inside a clear rectangle of whitespace — check each label's left/right/top/bottom neighbours before placing it; a label riding near a stroke needs ≥ 8px clearance on every side).
- **NUMBERING-VISIBILITY LAW (amendment 16):** step-number badges ≥ 10.5px with a dark digit on a light disc (semantic colour on the ring); chip/pill labels ≥ 9.5px with the pill width computed from its label length (label length × 0.62 × fontSize + 16px padding); no white-on-white self-halo text ever (the conditional-halo helper above already enforces it — never hand-write a `<text>` with both a light fill and a light stroke).
- Palette fills only (dark-mode safe, no pure black/white text except `white` on colored fills); ≥ 8px margins.
- Figures must be referenced by surrounding prose; captions are one accurate line each.
- Superscripts inside SVG text: Unicode glyphs only (`m/s²`, `kg m/s²`, `s⁻²`) — NEVER caret forms and NEVER plain `m/s2` (amendment 15; the RUN-6 rider closed exactly this class in ch.3 — do not reintroduce it).
- Graph figures: draw axes with pf5?Line, tick marks + numeric labels at honest scale, the curve as a polyline of pf5?Line segments at TRUE SLOPES (recompute before drawing), and area shading (if used) as `<polygon>` with a faint fill from the palette (e.g. fill '#fef3c7' opacity 0.55 — never a text-bearing fill).

## Quality bar (hard)
- Quiz: exactly 5 items × 4 plausible options; the answer indexes match the brief's EXACT key, in order; every `explain` ≥ 60 chars; the correct option carries the pinned value/phrase.
- Exercises: the brief's exact set structure (six levels L1..L6, two questions each = 12 per lesson); every question: `q`, `solution` as `string[]` (short worked lines, Cengage connective style — 'Split / Take / Check / Now, / So, / Hence' — words + $math$ mixed), `answer` (exact final result), optional `figures` (≤ 2 per question, only where the diagram genuinely aids THAT solution; ≥ 2 of the 12 solutions must carry a figure).
- Word floors (the registry's countLessonWords counter): every seat ≥ 6,000 — write ~6,900. Full teaching paragraphs (3-6 sentences), no filler, no bullet-only sections.
- Accuracy law: use ONLY the pinned numbers in the brief; every arithmetic claim must be true; never invent dates, names or statistics beyond the brief's own. The brief's numbers are pre-verified by scripts/pin_check_pf5.py (63/63 green).
- Continuity law: your lesson OPENS by linking to its named predecessor (the brief names it) and CLOSES by handing to its successor; lesson ids and titles of siblings are exact.
- SELF-CHECK before returning: run `cd /home/z/my-project/lock-in && bun run docs/research/pf-ch05-wip/v-pf5XX.ts` (your harness) — it must print ENGINE ALL GREEN and PINS ALL GREEN. Fix your part file until both lines are green, then return the file path + a 6-line content summary.
