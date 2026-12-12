# COMMON SPEC — Data Structures ch.9 swarm (CS RUN 64). Every seat agent reads THIS plus its own spec-ds9X.md plus pins-ds9.txt (docs/research/ds-ch09-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 64 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1-8 are COMPLETE and shipped — 36 lessons; the book stands 8 of 9 chapters written; THIS IS THE NINTH AND FINAL CHAPTER: 'The Synthesis and the Doorstep' — the closing chapter, followed by the book close). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch09-wip/part-ds9X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch09-wip/part-ds9X-b.ts` — the MIDDLE third
- `docs/research/ds-ch09-wip/part-ds9X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `9X` with your seat suffix (91, 92, 93, 9R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks91a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks91a`, b→`blocks91b`, c→`blocks91c` (seat 92 → blocks92a/b/c, 93 likewise; seat 9R → blocks9Ra/b/c); the orchestrator concatenates `[...blocks91a, ...blocks91b, ...blocks91c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds91NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — THE STRUCTURE MAP AND THE COST TABLE live BEST in table blocks (this chapter is the book's census chapter — tables carry it)
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 9R: 12+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds9.txt or the shipped chapters' own pinned numbers
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the book's standing laws live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — the craft census's trace families may ride pseudocode blocks

## The walk law (this chapter's specificity)
THE SYNTHESIS LAW: every number this chapter prints is a number an earlier chapter already pinned — the array's base + 144, the 67-shift ripple, the reversal M4-M3-M2-M1, the ring's (7+1) mod 8 = 0, the fares 104 and 64, the spine's 14 against the median-first 3, Kiran's 11 hops against 4, the RR rotation 41207-43952-46546, the AVL's height-4 build, the 7-swap heap build, the 49,752-slot waste, the m = 7 chains, the probe ledgers 2.0 vs 1.53, the handshake 22 = 2E, the flood's 6+1 unions. The census tables DRAW these side by side; the prose RE-DERIVES their logic in one step; NOTHING new is invented. NEVER a bare caret in plain-rendered text, never HTML entities in RichText.
## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds91NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references the book's real pinned values.
- 2-3 body figures per content seat (9R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the Greek alpha `α`, ⌈ ⌉ for ceilings — NEVER HTML entities. The apostrophe in prose is the curly `’` (a straight apostrophe inside a single-quoted TS string also breaks the parse). Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (V², n², 2⁶, 2⁴ − 1) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE BOOK'S CLOSING CHAPTER: the synthesis plate re-prices every structure the book built, the craft census re-names every trace family the exercises drilled, and the doorstep hands each structure to its rider in the Algorithms book (heapsort, Dijkstra's priority queue, Kruskal's union-find, the red-black tree — cross-referenced, never duplicated). The standing cross-references: the Discrete Mathematics book owns the graph theory and the logarithm algebra; the Database Management Systems book owns the B+ on disk; the Operating Systems book owns the scheduler that rides the priority queue; the CS:APP ground owns the machine's memory view; the GATE CSE Section 4 register carries the whole synthesis as its standing families. Every number you print must be in pins-ds9.txt or the shipped chapters' own pinned numbers. OUR OWN railway world (the Amba Valley Railway — every witness from berth 37 to the flood) rides the census one last time. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: the census tables, the re-derivations, the figures, quiz items, exercises. This chapter re-cites the book's own shipped numbers — never the source books' examples. Never fabricate a number: every figure traces to pins-ds9.txt or a shipped chapter's pinned witness.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
