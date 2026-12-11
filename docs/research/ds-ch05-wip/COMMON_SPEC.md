# COMMON SPEC — Data Structures ch.5 swarm (CS RUN 60). Every seat agent reads THIS plus its own spec-ds5X.md plus pins-ds5.txt (docs/research/ds-ch05-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 60 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1-4 are COMPLETE and shipped — 16 lessons; the book stands 4 of 9 chapters written; THIS IS THE FIFTH CHAPTER: 'Trees' — THE SEVEN-SEAT CHAPTER (the book's biggest): six content lessons plus the Unit 5 review). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch05-wip/part-ds5X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch02-wip/part-ds2X-b.ts` — the MIDDLE third
- `docs/research/ds-ch02-wip/part-ds2X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (51, 52, 53, 54, 55, 56, 5R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks51a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c` (seat 52 → blocks52a/b/c, 53/54/55/56 likewise; seat 5R → blocks5Ra/b/c); the orchestrator concatenates `[...blocks51a, ...blocks51b, ...blocks51c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds51NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — offset ledgers, cost tables and the row/column-major census live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 5R: 12+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds5.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the address-arithmetic laws (1D, row-major, column-major) live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — array walks and string scans live here (`code:` lines)

## The walk law (this chapter's specificity)
Every tree walk is drawn node by node: the traversal censuses (preorder, postorder, level — and pre/in/post for the binary trees) listed as explicit sequences; the BST search/insert paths named hop by hop with the verdict at each hop (too small / too large / found); the rotation walks drawn with the before/after trees and the balance factor at each node; the B-tree census drawn with the degree arithmetic. Trees render in SVG with parent-child edges and clear node labels; walks in `table` blocks or `example` steps; pseudocode in `algorithm` `code:` lines. NEVER a bare caret in plain-rendered text (powers as $2^h$ inside $...$ or Unicode superscripts), never HTML entities in RichText.
## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds51NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the 72-berth coach strip, the offsets 144/284, the 67-shift insert trap, the grid dialect map 168 vs 194, the 2,304-byte grid, the string boards with their byte counts).
- 2-3 body figures per content seat (2R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⌈ ⌉ for ceilings — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE BOOK’S BIGGEST CHAPTER: the tree is the first BRANCHING structure (a node may own many children) — six seats walk the idea, the binary census, the BST (ch.1’s binary search standing upright), the AVL balance, the threaded variant, and the disk’s B-family (the DBMS cross-reference). The standing cross-references: ch.1's probe walks and the ADT contract ride underneath (the berth arithmetic WAS the $O(1)$ witness); the Mathematics shelf's Discrete Mathematics owns the matrix theory (cross-referenced, never duplicated); the Algorithms book owns the sorting families that ride arrays; the red-black tree lives in the Algorithms book (the shelf’s no-duplication contract); the B+ tree grows onto disk in Database Management Systems (cross-referenced at 5.6); ch.6’s heaps are the named doorstep (the complete tree’s array representation is the heap’s address) (the coupling answers the fixed-capacity honesty); the CS:APP ground owns the machine-level view (the memory as bytes, locality named honestly and lightly). The GATE CSE Section 4 'Programming and Data Structures' line is live (traversal traces, BST insert/search/delete walks, rotation identification and B-tree arithmetic are the standing MCQ families). Every number you print must be in pins-ds2.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley Railway: the zone hierarchy — HQ, three zones, eight stations — the 15-PNR roster BSTs, the AVL rotation walks, the reservation archive) REPLACES the books' examples (CLRS's tree diagrams and pseudocode, any textbook BST/AVL/B-tree) — never used. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: offsets, walks, figures, quiz items, exercises. The banked extracts are the REAL BOOKS — read them, absorb their arcs (the rooted-tree representation of CLRS ch.10.4 and the binary search trees of CLRS ch.12, the banked extracts; the containers frame of Skiena ch.3), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. The AVL, threaded and B-tree seats ride the same law — OUR OWN rotation walks and degree censuses. Never fabricate a formula, a byte count or an attribution not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
