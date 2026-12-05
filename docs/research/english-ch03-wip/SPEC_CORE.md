# SPEC_CORE — the shared contract for all four english ch.3 seats (LANG RUN 5; rebuilt post-rollback 2026-12-06)

Every seat author reads THIS file + their spec-eng30N.md. You write ONE TypeScript
part file and nothing else. You never see the repo, the protocol or the other seats.

## Output file (exact)

- Seat 3.1 → `docs/research/english-ch03-wip/part-eng301.ts`
- Seat 3.2 → `docs/research/english-ch03-wip/part-eng302.ts`
- Seat 3.3 → `docs/research/english-ch03-wip/part-eng303.ts`
- Seat 3.4 → `docs/research/english-ch03-wip/part-eng304.ts`

(3.2 and 3.3 are SHIPPED this run — their specs are folded into their part files;
only 3.1 and 3.4 remain to be authored from their specs.)

## File skeleton (exact — the import line and the helper block are LAW)

```ts
import type { Block, Lesson } from '../../../src/data/library/types'

const c31 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const eng3T = (x: number, y: number, s: string, size = 13, color = c31.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng3Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng3Line = (x1: number, y1: number, x2: number, y2: number, color = c31.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"/>`
const eng3Dot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng3Svg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`
```

Seat 3.1 owns these definitions verbatim; seat 3.4 also defines them verbatim in its
part file — the assembler strips seat 3.4's copy at assembly, keeping 3.1's. The shipped
3.2/3.3 parts ALSO carry the block; the assembler drops theirs too (byte-identical).

## The Lesson export (exact shape)

```ts
export const lessonEng30N: Lesson = {
  id: '<seat id from your spec>',
  number: '3.N',
  title: '<seat title from your spec>',
  concepts: [ /* exactly 8 short chips */ ],
  objectives: [ /* exactly 6, each a can-do sentence */ ],
  sources: [ /* the source keys your spec names */ ],
  prerequisites: [ /* from your spec */ ],
  blocks: [ /* the whole lesson, ordered per your spec */ ],
}
```

- `concepts` exactly 8, `objectives` exactly 6, `sources` exactly as your spec pins.
- Block order mirrors the shipped 3.2/3.3: open paras → sections (heading + paras +
  figure + callout/table/example) → the image block → terms (9) → formula (4) → quiz
  (5 items) → exercises (15) → close paras (2-3; the final para bridges to the next seat).

## Block kinds you may use

`para`, `heading`, `callout` (tone: insight | warn | definition | theorem | historical | exam),
`terms` (items: {term, def}), `equation` (latex, note), `figure` {caption, svg},
`image` {caption, src, alt}, `table` {head, rows, caption?}, `list` {items},
`quiz` {title?, items: [{q, options: [4], answer: number, explain}]},
`exercises` {title?, sets: [{level: 'L1'..'L6', questions: [{q, solution: string[], answer, figures?: [{svg, caption, alt}]}]}]},
`formula` {name, latex, note?}, `example` {title, steps, answer?}.

## The hard gates your part must pass (the verifier re-reads them)

1. **Word floor ≥ 6,000 real counted words** (countLessonWords counts every human string).
   Target 6,300–6,900. The shipped 3.2/3.3 landed at 6,008/6,012 — the floor is REAL.
2. **≥ 10 blocks, ≥ 8 paras, ≥ 1 terms block (≥ 8 terms), ≥ 4 formula cards** (grammar
   patterns as latex with DOUBLED backslashes; note text plain).
3. **Exactly ONE image block** — the raster your spec names: src `/figures/english/<file>.webp`
   (the orchestrator generates the raster; you still WRITE the image block with teaching
   alt + caption and reference the scene once in the prose).
4. **≥ 4 body figure blocks** (kind 'figure'; caption never starts with "Figure N" —
   the renderer prepends numbering). Every SVG: viewBox + role="img" + aria-label.
   NO `$` character anywhere inside SVG strings.
5. **Quiz: exactly 5 items × 4 options, answer index = your spec's pinned key digit
   (the PIN CHECKER asserts the exact string), every explain ≥ 60 characters.**
6. **Exercises: exactly 15 questions spanning L1..L6** (your spec's split), every question
   carries `solution` (≥ 3 array lines) + `answer` (≥ 2 chars); **≥ 3 questions carry
   solution figures** ({svg, caption, alt}).
7. **Palette law: ONLY the 14 hexes in c31** anywhere in the file (SVG fills/strokes included).
8. **KaTeX escape law:** inside TS template strings every TeX backslash is doubled; NO
   `$...$` math spans in prose; no visible caret `^`; no Markdown symbols.
9. **Numbering-visibility law (amendment 16):** numbered badges = light disc + dark digit
   ≥ 10.5px; label/pill text ≥ 9.5px with box widths computed from label length; NEVER
   near-white text on a near-white plate.
10. **Study-never-reproduce absolute:** every example sentence, figure, quiz item and
    exercise is OUR OWN (everyday Indian contexts welcome) — never copy any textbook.

## Voice and register

Warm, exact, second-person teaching prose; the chapter's own metaphors (the register,
the ladder, the shift, the small words); honest about hard cases; the Indian learner's
difficulties named with affection and drilled with method. Paragraphs 3-5 sentences.
Every figure referenced by the nearby prose (never "Figure N —" inside the caption).

## Staged writes (the anti-wall law)

Write the file EARLY and OFTEN: skeleton + first section first, then Edit-append the
rest; the full export last. Final reply states: file path, block census, honest word
count, quiz key, any spec number you could not honor honestly.
