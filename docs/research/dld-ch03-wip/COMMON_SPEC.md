# COMMON SPEC — DLD ch.3 swarm (CS RUN 21). Every seat agent reads THIS plus its own spec-dld3X.md plus pins-dld3.txt (docs/research/dld-ch03-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 21 whole-chapter swarm for **digital-logic-design**, chapter 3 'Simplification of Boolean Functions' (the CS shelf's book #2; ch.1 'Binary Systems' AND ch.2 'Boolean Algebra and Logic Gates' are COMPLETE and shipped — you continue from them). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/dld-ch03-wip/part-dld3X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch03-wip/part-dld3X-b.ts` — the MIDDLE third
- `docs/research/dld-ch03-wip/part-dld3X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `3X` with your seat suffix (21, 22, 23, 24, 2R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks21a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c`; the orchestrator concatenates `[...blocks21a, ...blocks21b, ...blocks21c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: dld21NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function dld21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area-bands exempt
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape
- Dark-mode safe: no white backgrounds, no `#000`-only text (use the ink `#1e293b` / muted palette)
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (truth-table columns, expressions, theorems, series designations from the pins) — never decoration-only; 2-3 body figures per content seat (2R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (truth-table grids, gate-symbol panels, rewrite chains, minterm maps, universality constructions, IC-family comparison charts)

## The entity law (RUN 18 defect class — absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the prime `'`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the circle-plus `⊕`, Σ, Π — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe-as-prime `'` inside `$...$` math is KaTeX and renders fine. HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.).

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back to ch.2 seats (2.2's theorems/De Morgan/consensus, 2.3's minterms/Sigma-Pi lists, 2.4's NAND-NOR universality and the 4-NAND XOR) and ch.1 (1.3's complement method, 1.6's BCD and excess-3 codes — 3.4's don't-cares live on exactly those codes) and forward to ch.4 combinational design, Computer Organization, the GATE exam's Digital Logic section (minimization is the most-asked GATE skill); every number you print must be in pins-dld3.txt or derivable from it in one step (say "log2" style one-step derivations are fine, the engine pins the exact value). Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The Mano ch.3 extract (banked at docs/research/dld-ch03-wip/mano-ch2-ref.txt) informed the arcs; never copy its sentences, tables-as-formatted, or exercises. Where a classic worked example exists (Mano's F1/F2 functions, Example 2-2 simplifications), compose OUR OWN variant with OUR OWN numbers from the pin table. Never fabricate a datasheet number — the IC-family values in the pins are Mano's typicals and are labeled 'typical' in prose.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
