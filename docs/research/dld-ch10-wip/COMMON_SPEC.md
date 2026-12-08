# COMMON SPEC — DLD ch.10 swarm (CS RUN 33). Every seat agent reads THIS plus its own spec-dld10X.md plus pins-dld10.txt (docs/research/dld-ch10-wip/). Nothing else.

## Mission

You are ONE authoring agent in the whole-chapter swarm for **digital-logic-design**, chapter 10 "The Synthesis and the Doorstep" (the CS shelf's book #2; ch.1-9 are COMPLETE and shipped — you close the book). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/dld-ch10-wip/part-dld10X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch10-wip/part-dld10X-b.ts` — the MIDDLE third
- `docs/research/dld-ch10-wip/part-dld10X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `10X` with your seat suffix (101, 102, 103). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks101a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks101a`, b→`blocks101b`, c→`blocks101c` (seat 102 → blocks102a/b/c, seat 103 → blocks103a/b/c); the orchestrator concatenates `[...blocks101a, ...blocks101b, ...blocks101c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: dld10XNameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }` — `name` is PLAIN text (no `$`), e.g. name: 'The LUT law'
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function dld10XNameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area-bands exempt
- NO text overlap; nothing clipped at the viewBox edge; `paint-order="stroke"` white halo on text over shapes
- Dark-mode safe: no white backgrounds, no `#000`-only text
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings)
- Every figure references real values from YOUR lesson (layer maps, K-maps, timing ladders, register machines from the pins) — never decoration-only; 2-3 body figures per seat, plus 2-3 SOLUTION figures where a diagram genuinely aids THAT solution

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the prime `′` (or `'` inside math), the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the circle-plus `⊕`, Σ, Π — NEVER HTML entities. The apostrophe-as-prime `'` inside `$...$` math is KaTeX and renders fine. HTML entities are permitted ONLY inside SVG builder strings.

## The plain-field law (absolute)
`formula` NAME fields and `terms` TERM fields render PLAIN text: never put `$...$`, `^`, math or LaTeX in them. Math belongs in the `latex` field or inside `$...$` of para/derivation/example/quiz/exercise fields.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use. This chapter SYNTHESISES the whole book, so the cross-references are the point: ch.1 (1.1's two levels, 1.3's complements, 1.5's parity), ch.2 (2.1's Huntington postulates P1-P6 and the duality craft, 2.4's gate census), ch.3 (3.1-3.2's map method and the grouping law), ch.4 (4.1's six-step discipline, 4.2's adders), ch.5 (5.2's mux law, 5.4's ROM/PLA), ch.6 (6.1's flip-flops, 6.2's analysis, 6.3's state assignment, 6.4's counter design), ch.7 (7.1's registers, 7.2's 200-vs-70 ns law, 7.3's memory unit, 7.4's register-transfer notation, 7.5's mod-6 timing), ch.8 (8.2's hazards), ch.9 (9.1's RTL, 9.2's LUT law, 9.3's flow) — ch.10 ASSEMBLES the map and hands you to COA at register-level machines, Theory of Computation at what machines can never do, the C book at compiling to transfers, the OS book at the manager that runs on this machine, and the GATE exam's Digital Logic section; every number you print must be in pins-dld10.txt or derivable from it in one step. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The reference ground (pins-dld10.txt and the banked Mano ch.5 extract) informed the arcs; never copy a textbook's sentences, tables-as-formatted, or exercises. Never fabricate a datasheet number; chip names and standards numbers named in prose must match the pinned census only.

## Self-gate before reporting (the clean-sweep law)
Before you report done: read your part file(s) once more and check by hand: (1) no HTML entities in any RichText text field; (2) every `$...$` has its closing `$`; (3) quiz block has exactly 5 items × 5 options, `answer` indexes equal your spec's pinned tuple in order; (4) SVGs: every `<text>` coordinate sits inside the viewBox with >= 8 px margin, no two labels share a box, halo on any text over shapes; (5) word count >= 7,300 across the three files; (6) primes are `'` inside math only; (7) NO `^` outside `$...$` math. The orchestrator will re-run all of these by machine — a seat that fails its self-gate is re-authored.

## Report back
Return: the file path(s) + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
