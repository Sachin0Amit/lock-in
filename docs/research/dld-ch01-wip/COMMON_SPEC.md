# COMMON SPEC — DLD ch.1 swarm (CS RUN 16). Every seat agent reads THIS plus its own spec-dld1X.md plus pins-dld1.txt. Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 16 whole-chapter swarm for **digital-logic-design**, chapter 1 'Binary Systems' (the CS shelf's book #2). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write):

- `docs/research/dld-ch01-wip/part-dld1X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch01-wip/part-dld1X-b.ts` — the MIDDLE third
- `docs/research/dld-ch01-wip/part-dld1X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `1X` with your seat suffix (11, 12, 13, 14, 15, 16, 17, 1R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks11a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks11a`, b→`blocks11b`, c→`blocks11c`; the orchestrator concatenates `[...blocks11a, ...blocks11b, ...blocks11c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: cfNNSvgName() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (the Cengage pattern: Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }` — for formulas worth recalling cold
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function cfNNNameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge
- Every figure references real values from YOUR lesson (bit strings, hex codes, voltage levels from the pins) — never decoration-only; 2-3 body figures per content seat (1R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (bit grids, conversion ladders, number lines, truth tables, waveforms, register layouts, Hamming bit-position maps)
- Dark-mode safe: no white backgrounds, no `#000`-only text (use the ink `#1e293b` / muted palette)

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back to earlier seats and forward to the shelf (Computer Organization, Networks, Cryptography doorsteps named when relevant); every number you print must be in pins-dld1.txt or derivable from it in one step (say "log2(10) is about 3.322" style rounding is fine, the engine pins the exact value). Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: 7,000 words (your seat's spec states its own floor; 1R floor 5,000).

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The Mano and CS:APP extracts informed the arcs; never copy their sentences, tables-as-formatted, or exercises. Where a classic worked example exists in many books, compose OUR OWN variant with OUR OWN numbers from the pin table.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
