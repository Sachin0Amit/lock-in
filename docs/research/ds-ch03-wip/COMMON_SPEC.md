# COMMON SPEC — Data Structures ch.3 swarm (CS RUN 58). Every seat agent reads THIS plus its own spec-ds3X.md plus pins-ds3.txt (docs/research/ds-ch03-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 58 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1-2 'The Organisation of Data' and 'Arrays and Strings' are COMPLETE and shipped — 8 lessons; the book stands 2 of 9 chapters written; THIS IS THE THIRD CHAPTER: 'Linked Lists' — a FOUR-seat chapter: three content lessons plus the Unit 3 review). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch03-wip/part-ds3X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch02-wip/part-ds2X-b.ts` — the MIDDLE third
- `docs/research/ds-ch02-wip/part-ds2X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (31, 32, 33, 3R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks31a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c` (seat 32 → blocks32a/b/c, 33 likewise; seat 3R → blocks3Ra/b/c); the orchestrator concatenates `[...blocks31a, ...blocks31b, ...blocks31c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds31NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — offset ledgers, cost tables and the row/column-major census live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 3R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds3.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the address-arithmetic laws (1D, row-major, column-major) live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — array walks and string scans live here (`code:` lines)

## The coupling law (this chapter's specificity)
Every list walk is drawn on the couplings: each node = (the coach's data, the coupling to next); insertions and deletions drawn as link re-directions (the two re-couplings vs the array's 67 shifts — the ch.2 contrast carried); THE REVERSAL walked step by step with prev/curr named at every hop. Pointer-rewiring pseudocode renders in `algorithm` `code:` lines; the before/after coupling states render as `table` blocks or figures; the polynomial walks render the coefficient lists as tables with the sum/product arithmetic shown term by term. NEVER a bare caret (powers as $x^2$ inside $...$ or Unicode ²), never HTML entities in RichText.
## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds31NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the 72-berth coach strip, the offsets 144/284, the 67-shift insert trap, the grid dialect map 168 vs 194, the 2,304-byte grid, the string boards with their byte counts).
- 2-3 body figures per content seat (2R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⌈ ⌉ for ceilings — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE SECOND STRUCTURE: ch.2's array priced access $O(1)$ against the 67-shift insert; THIS chapter flips the price (insert $O(1)$ at a known node against the $O(n)$ walk) — the two columns of the cost table now stand side by side. The standing cross-references: ch.1's probe walks and the ADT contract ride underneath (the berth arithmetic WAS the $O(1)$ witness); the Mathematics shelf's Discrete Mathematics owns the matrix theory (cross-referenced, never duplicated); the Algorithms book owns the sorting families that ride arrays; the C Programming and Java books own the language-level list libraries; ch.4's stacks and queues are the named doorstep (the plate dispenser and the tea-stall line return, implemented on both structures) (the coupling answers the fixed-capacity honesty); the CS:APP ground owns the machine-level view (the memory as bytes, locality named honestly and lightly). The GATE CSE Section 4 'Programming and Data Structures' line is live (reversal traces, pointer-rewiring and sparse-cell counting are the standing MCQ families). Every number you print must be in pins-ds2.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley Railway: the 8-coach coupled rake, the 4-coach maintenance rake, the fare polynomials, the off-season sparse booking grid) REPLACES the books' examples (CLRS's linked-list object diagrams, Skiena's search-list listings, any textbook polynomial/matrix) — never used. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: offsets, walks, figures, quiz items, exercises. The banked extracts are the REAL BOOKS — read them, absorb their arcs (the linked-list representation, the sentinel, the insertion/deletion walks of CLRS ch.10.2; the contiguous-vs-linked comparison of Skiena ch.3), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. The application census (polynomial arithmetic, sparse matrices) rides the same law — OUR OWN fare polynomials and booking grids. Never fabricate a formula, a byte count or an attribution not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
