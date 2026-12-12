# COMMON SPEC — Data Structures ch.6 swarm (CS RUN 61). Every seat agent reads THIS plus its own spec-ds6X.md plus pins-ds6.txt (docs/research/ds-ch06-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 61 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1-5 are COMPLETE and shipped — 23 lessons; the book stands 5 of 9 chapters written; THIS IS THE SIXTH CHAPTER: 'Heaps and Priority Queues' — the four-seat chapter: three content lessons plus the Unit 6 review — the unit that pays ch.4's O(n) waitlist debt). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch06-wip/part-ds6X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch06-wip/part-ds6X-b.ts` — the MIDDLE third
- `docs/research/ds-ch06-wip/part-ds6X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `6X` with your seat suffix (61, 62, 63, 6R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks61a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks61a`, b→`blocks61b`, c→`blocks61c` (seat 62 → blocks62a/b/c, 63 likewise; seat 6R → blocks6Ra/b/c); the orchestrator concatenates `[...blocks61a, ...blocks61b, ...blocks61c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds61NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — swap ledgers, cost tables and the O(n)-vs-O(log n) census live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 6R: 12+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds6.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the index laws (parent ⌊i/2⌋, children 2i/2i+1, the leaf band ⌊n/2⌋+1..n) live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — sift walks and build-heap live here (`code:` lines)

## The walk law (this chapter's specificity)
Every sift walk is drawn swap by swap: the insert (sift up) named hop by hop with the two passengers swapped at each hop; the extract (sift down) with the comparisons and the chosen child at each hop; the build-heap walked i = ⌊n/2⌋ down to 1 with the swap count per step. Heaps render in SVG as the complete tree beside its array (the same node in both, the index arithmetic visible); walks in `table` blocks (the swap ledger) or `example` steps; pseudocode in `algorithm` `code:` lines. NEVER a bare caret in plain-rendered text (powers as $2^h$ inside $...$ or Unicode superscripts), never HTML entities in RichText.
## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds61NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the 10-passenger waitlist, the 7-swap build, the 2-swap insert/extract/promotion).
- 2-3 body figures per content seat (6R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⌊ ⌋ for floors — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE DEBT-PAYING CHAPTER: ch.4's priority waitlist scanned O(n) per serve and named ch.6 as its promise; ch.5's complete-tree shape (B06/B07: the array representation parent ⌊i/2⌋, children 2i/2i+1) is the heap's address — the doorstep law kept. The standing cross-references: the heapsort families live in the Algorithms book (cross-referenced at the extract-max close, never duplicated); the Operating Systems book's ready queue rides the priority structure (the scheduler's highest-first serve); Dijkstra's frontier rides the min form (the Algorithms book again); the Mathematics shelf owns the logarithm algebra; the GATE CSE Section 4 register carries the array-representation arithmetic, the heapify traces and the build-heap counts as standing MCQ families. Every number you print must be in pins-ds6.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley Railway's monsoon waitlist: Anaya 42, Bhaskar 87, Chinmay 19, Divya 65, Esha 8, Farid 53, Gauri 74, Harsh 31, Indrayani 96, Jayant 26 — the 10-passenger arrival list; Kiran 91 the emergency insert; the 7-swap build, the 8-swap naive path) REPLACES the books' examples (CLRS's heaps and pseudocode, any textbook heapify) — never used. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: the waitlist, the swaps, the figures, quiz items, exercises. The banked extracts are the REAL BOOKS — read them, absorb their arcs (CLRS 3e ch.6 'Heapsort' 6.1-6.5: the heap property, MAX-HEAPIFY, BUILD-MAX-HEAP, heapsort, the priority-queue procedures, the banked extract), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a formula, a swap count or an attribution not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
