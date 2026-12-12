# COMMON SPEC — Data Structures ch.1 swarm (CS RUN 56). Every seat agent reads THIS plus its own spec-ds1X.md plus pins-ds1.txt (docs/research/ds-ch01-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 56 whole-chapter swarm for **data-structures** (the CS shelf's book #5; the OPENER chapter — nothing before it; the book stands 0 of 9 chapters written, 31 planned lessons; THIS IS THE FIRST CHAPTER: 'The Organisation of Data' — a FOUR-seat chapter: three content lessons plus the Unit 1 review). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch01-wip/part-ds1X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch01-wip/part-ds1X-b.ts` — the MIDDLE third
- `docs/research/ds-ch01-wip/part-ds1X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `1X` with your seat suffix (11, 12, 13, 1R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks11a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks11a`, b→`blocks11b`, c→`blocks11c` (seat 12 → blocks12a/b/c, 13 likewise; seat 1R → blocks1Ra/b/c); the orchestrator concatenates `[...blocks11a, ...blocks11b, ...blocks11c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds11NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — cost tables, op censuses and probe ladders live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 1R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds1.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode walks (the binary-search walk, the linear scan) live here (`code:` lines)

## The walk law (this chapter's specificity)
Every probe walk is drawn on the OUR-OWN roster and counted aloud: the linear scan reads positions 1, 2, 3, ... aloud; the binary walk names low/high/mid at every probe with the PNR read and the verdict (too small / too large / found). Pseudocode renders in `algorithm` `code:` lines (plain text, no `$`); probe ledgers render as `table` blocks (head = the probe / position / PNR / verdict columns). Complexity notation renders as `$O(1)$`, `$O(\\log n)$`, `$O(n)$`, `$O(n \\log n)$`, `$O(n^2)$` in prose and table cells (KaTeX inline math), NEVER as a bare caret. Superscript 2 in prose may also render as the Unicode `n²` where KaTeX is not used — but never a caret.

## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds11NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the roster PNRs, the probe mids 8/12/10/11, the 60/30.5/6 census, the doubling ladder, the handshake 1,770, the ADT op plates, the two-prices table).
- 2-3 body figures per content seat (1R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⌈ ⌉ for ceilings — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE OPENER: the book's whole claim is announced here (organisation is an engineering discipline; every later chapter prices a structure on ONE honest cost table). The standing cross-references: the Mathematics shelf's Discrete Mathematics owns sets/relations/graph theory as mathematics (cross-referenced at ch.8, never duplicated); the **Algorithms** book owns the algorithm families that ride these structures (red-black trees live THERE) and the analysis craft itself (recurrences, master method, lower bounds) — complexity here is BORROWED briefly and the boundary named honestly; Database Management Systems owns the disk-scale structures (B+ trees grow THERE, cross-referenced at ch.5); the Java and Python books own the language-level containers. The GATE CSE Section 4 'Programming and Data Structures' line is live (the ledger names arrays, stacks, queues, linked lists, trees, BSTs, heaps — call out where this chapter opens that roster). Every number you print must be in pins-ds1.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley Railway: 8 stations, the 15-passenger 8:05 Ambavane roster, the 60-passenger Diwali Special, the 1,200-passenger Mela Special) REPLACES the books' examples (CLRS's sorting/insertion-sort examples, Skiena's robot-tour/job-selection war stories, Sedgewick's FixedCapacityStack/whitelisting examples are NEVER used). Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, walks, figures, quiz items, exercises. The three banked extracts (CLRS 3e ch.1 + ch.3 + ch.10 opening: `clrs3e-ch1-role.txt`, `clrs3e-ch3-growth.txt`, `clrs3e-ch10-elementary.txt`; Skiena 3e ch.2 + ch.3: `skiena3e-ch2-analysis.txt`, `skiena3e-ch3-structures.txt`; Sedgewick & Wayne 4e §1.2-1.5: `sedgewick4e-12-data-abstraction.txt`, `sedgewick4e-13-bags-queues-stacks.txt`, `sedgewick4e-14-analysis.txt`, `sedgewick4e-15-union-find.txt`) are the REAL BOOKS — read them, absorb their arcs (the ADT contract, the contiguous-vs-linked trade-off, the big-Oh register, the bags/queues/stacks API design, the union-find case study), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a theorem, a bound or an attribution not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
