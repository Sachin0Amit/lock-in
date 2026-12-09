# SPEC_CORE — pf-ch09 part-file contract (every seat obeys this; the brief adds the seat's own arc)

## Output
ONE TypeScript file at `docs/research/pf-ch09-wip/part-pf9XX.ts`. No other files. No shell commands except the self-check below. Write the file INCREMENTALLY (write what you have every ~10 blocks; the write-early-often law) — a seat killed mid-run must leave its finished thirds on disk.

## File shape (mirror `docs/research/pf-ch08-wip/part-pf801.ts` — read it once as the shape mirror)
1. First line: `import type { Lesson } from '../../../src/data/library/types'` — the ONLY import.
2. A palette const + SVG helper functions (see below), named with YOUR seat letter suffix (S/T/U/V/W/X per the brief — all six parts concatenate into one ch-09.ts, so the letters must be DISTINCT per seat).
3. `export const lessonPf9XX: Lesson = { ... }` (export name given in the brief).

## Helpers (exact pattern; YOUR seat letter L replaces X everywhere (S for 901, T for 902, U for 903, V for 904, W for 905, X for 906): cS/fS/pf9SSvg for seat 901, cT for 902, cU for 903, cV for 904, cW for 905, cX for 906)
```ts
const cS = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const fS = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const pf9SSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const pf9STxt = (x: number, y: number, s: string, size = 13, color = cS.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${fS}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const pf9SLine = (x1: number, y1: number, x2: number, y2: number, color = cS.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const pf9SBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const pf9SCircle = (cx: number, cy: number, r: number, fill: string, stroke = 'none', sw = 0): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke !== 'none' ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const pf9SArrow = (x1: number, y1: number, x2: number, y2: number, color = cS.ink, w = 2.5): string =>
  pf9SLine(x1, y1, x2, y2, color, w) + `<circle cx="${x2}" cy="${y2}" r="3.5" fill="${color}"/>`
```
(Swap every S for your seat letter. **THE PALETTE IS THE DLD SLATE SCHEME — the library-wide standard since the 2284c81f migration; the values above are already the 11 slate colors.** NOTE: the label stroke is CONDITIONAL on the fill not being white — the RUN 5 halo law; copy the helpers exactly as written, never the unconditional-halo variant. NO hex outside this 11-color set may appear anywhere in your file.)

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
- NEVER write a bare `$` followed by digits in prose (no currency amounts). Use words for money.
- Escape backslashes for TS: `'\\frac{1}{2}'` renders \frac{1}{2}. (KaTeX needs `\\ ` for thin space in text fields.)
- No Markdown syntax anywhere in text fields.
- Scientific notation in prose: `$3 \\times 10^{5}\\ \\text{m/s}$` style.
- **SUPERSCRIPT NOTATION LAW (amendment 15, ABSOLUTE):** in every PLAIN-TEXT field — SVG figure text (including aria-labels), table cells, quiz q/options/explain, captions, objectives, terms, `answer` strings, `example.answer` — a power renders as a true Unicode superscript: `m/s²`, `m s⁻²`, `cm²`, `10⁻⁵`, `10⁸`, `3 × 10⁸` — NEVER `m/s2` or `m/s^2`. Carets live ONLY inside `$...$` KaTeX spans and latex:/formula: fields. In prose text fields, prefer `$3 \times 10^{8}$` KaTeX; in SVG labels and short `answer` strings use the Unicode `²`/`³`/`⁻¹`/`⁻²`/`⁸` glyphs (they render fine in the site fonts).
- The degree symbol ° is a plain character, always fine (30°, 45°).

## SVG rules (hard)
- Every svg: `role="img"` + honest `aria-label`; ALL text ≥ 8px inside the viewBox; ~0.6 × fontSize px per character for width planning; no overlapping labels AND no line/stroke/axis crossing through any text (the RUN 5/6 VLM-sweep law: keep every label inside a clear rectangle of whitespace — check each label's left/right/top/bottom neighbours before placing it; a label riding near a stroke needs ≥ 8px clearance on every side).
- **NUMBERING-VISIBILITY LAW (amendment 16):** step-number badges ≥ 10.5px with a dark digit on a light disc (semantic colour on the ring); chip/pill labels ≥ 9.5px with the pill width computed from its label length; no white-on-white self-halo text ever (the conditional-halo helper above already enforces it — never hand-write a `<text>` with both a light fill and a light stroke).
- **THE DLD SLATE PALETTE (the only 11 hexes allowed — the library-wide law since the 2284c81f migration):** ink `#1e293b`, ink2 `#334155`, mid `#64748b`, light `#94a3b8`, panel `#e2e8f0`, blue `#2563eb`, emerald `#059669`, violet `#7c3aed`, amber `#d97706`, red `#dc2626`, white `#ffffff` (ONLY as text on filled shapes and as the paint-order halo). The reader renders every figure on a white plate in BOTH light and dark themes.
- Figures must be referenced by surrounding prose; captions are one accurate line each.
- Superscripts inside SVG text: Unicode glyphs only (`m/s²`, `cm²`, `10⁸`) — NEVER caret forms and NEVER plain `m/s2` (amendment 15).
- Ray-diagram figures (the chapter's spine art): draw the mirror arc or lens outline with honest geometry — a concave mirror as a TRUE circular arc (compute the arc points), the principal axis dashed, F and C marked at true proportional distances (R = 2f), object and image arrows with heads, at least two construction rays with arrowheads, every label in clear whitespace. LENS figures: biconvex/biconcave outlines as two honest arcs meeting at the rim, F1/F2/2F1/2F2 ticks at true distances, construction rays straight and true. A glass-slab or prism figure: the boundary lines solid, normals dashed with right-angle ticks, the bent ray recomputed (Snell) before drawing, angles labelled with arcs.

## Quality bar (hard)
- Quiz: exactly 5 items × 4 plausible options; the answer indexes match the brief's EXACT key, in order; every `explain` ≥ 60 chars; the correct option carries the pinned value/phrase.
- Exercises: the brief's exact set structure (six levels L1..L6, two questions each = 12 per lesson); every question: `q`, `solution` as `string[]` (short worked lines, Cengage connective style — 'Split / Take / Check / Now, / So, / Hence' — words + $math$ mixed), `answer` (exact final result), optional `figures` (≤ 2 per question, only where the diagram genuinely aids THAT solution; ≥ 2 of the 12 solutions must carry a figure).
- Word floors (the registry's countLessonWords counter): every seat ≥ 6,000 — write ~7,000 (seat 905 ~8,000, it carries the fold). Full teaching paragraphs (3-6 sentences), no filler, no bullet-only sections.
- Accuracy law: use ONLY the pinned numbers in the brief; every arithmetic claim must be true; never invent dates, names or statistics beyond the brief's own. The brief's numbers are pre-verified by scripts/pin_check_pf9.py (100/100 green). School-depth only: this is the FIRST-PASS book — no lensmaker's formula, no total-internal-reflection quantitative work, no wave optics, no polarization beyond the named doorstep, no prism minimum-deviation formula (those belong to the deep optics book).
- Continuity law: your lesson OPENS by linking to its named predecessor (the brief names it) and CLOSES by handing to its successor; lesson ids and titles of siblings are exact.
- House voice: long-form textbook prose, honest and connective — paragraphs of 3-6 sentences, every term defined at first use, cross-references to earlier seats/chapters by their exact ids, exam-style callouts where the GATE/NEET register genuinely touches the seat.

## Self-check before returning
Run `cd /home/z/my-project/lock-in && bun run docs/research/pf-ch09-wip/v-pf9XX.ts` (your harness) — it must print ENGINE ALL GREEN and PINS ALL GREEN. Fix your part file until both lines are green, then return the file path + a 6-line content summary.
