# COMMON SPEC — Data Structures ch.8 swarm (CS RUN 63). Every seat agent reads THIS plus its own spec-ds8X.md plus pins-ds8.txt (docs/research/ds-ch08-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 63 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1-7 are COMPLETE and shipped — 31 lessons; the book stands 7 of 9 chapters written; THIS IS THE EIGHTH CHAPTER: 'Graphs and Sets' — the connectivity chapter: the network as a structure). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch08-wip/part-ds8X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch08-wip/part-ds8X-b.ts` — the MIDDLE third
- `docs/research/ds-ch08-wip/part-ds8X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `8X` with your seat suffix (81, 82, 83, 84, 8R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks81a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks81a`, b→`blocks81b`, c→`blocks81c` (seat 82 → blocks82a/b/c, 83 and 84 likewise; seat 8R → blocks8Ra/b/c); the orchestrator concatenates `[...blocks81a, ...blocks81b, ...blocks81c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds81NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — degree censuses, the matrix/list choice table and the walk ledgers live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 8R: 12+ across 3 sets spanning all four content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds8.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the handshake law (Σ deg = 2E), the space prices (V² against V + 2E) live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — BFS/DFS walks and FIND/UNION live here (`code:` lines)

## The walk law (this chapter's specificity)
Every traversal is walked hop by hop: the BFS frontier census (which station enters the queue at which step, the levels named), the DFS walk named vertex by vertex (the deepest-first discipline), the union-find walked union by union with the refused ring track named. The network renders in SVG with the stations as labelled nodes and the tracks as edges; walks in `table` blocks (the ledger) or `example` steps; pseudocode in `algorithm` `code:` lines. NEVER a bare caret in plain-rendered text, never HTML entities in RichText.
## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds81NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the paint-order halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the 8 stations, the 11 tracks, the degree census, the walk orders, the flood's 2 components).
- 2-3 body figures per content seat (8R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the Greek alpha `α` — NEVER HTML entities. The apostrophe in prose is the curly `’` (a straight apostrophe inside a single-quoted TS string also breaks the parse). Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (V², n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE CONNECTIVITY CHAPTER: ch.5's tree was the first branching structure (the tree law n − 1); the graph drops the law — cycles allowed, one parent replaced by any adjacency; ch.4's queue returns as BFS's frontier discipline and the stack as DFS's depth; ch.3's pointer craft rides the adjacency list; the union-find answers the flood's connectivity question with the near-constant craft. The standing cross-references: the Mathematics shelf's Discrete Mathematics owns the graph THEORY (isomorphism, the theorems — cross-referenced, never duplicated); the Algorithms book owns the graph ALGORITHM families (Kruskal's MST rides the union-find, Dijkstra rode the priority queue at 6.3 — cross-referenced, never duplicated); the GATE CSE Section 4 register carries BFS/DFS order censuses, representation arithmetic and after-state unions as standing MCQ families. Every number you print must be in pins-ds8.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley monsoon maintenance map: the 8 stations with the 11 tracks, the ring of five, the flood's four severed cross-zone tracks) REPLACES the books' examples (CLRS's graph diagrams and pseudocode, Sedgewick's connectivity examples) — never used. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: the network, the walks, the figures, quiz items, exercises. The banked extracts are the REAL BOOKS — read them, absorb their arcs (CLRS 3e ch.22.1-22.3 'Elementary Graph Algorithms': the representations, BFS, DFS — the banked extract; Sedgewick & Wayne 1.5 'Case Study: Union-Find' — the banked extract), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a formula, a walk order or an attribution not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
