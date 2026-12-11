# COMMON SPEC — Data Structures ch.2 swarm (CS RUN 57). Every seat agent reads THIS plus its own spec-ds2X.md plus pins-ds2.txt (docs/research/ds-ch02-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 57 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1 'The Organisation of Data' is COMPLETE and shipped — 4 lessons; the book stands 1 of 9 chapters written; THIS IS THE SECOND CHAPTER: 'Arrays and Strings' — a FOUR-seat chapter: three content lessons plus the Unit 2 review). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch02-wip/part-ds2X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch02-wip/part-ds2X-b.ts` — the MIDDLE third
- `docs/research/ds-ch02-wip/part-ds2X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (21, 22, 23, 2R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks21a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c` (seat 22 → blocks22a/b/c, 23 likewise; seat 2R → blocks2Ra/b/c); the orchestrator concatenates `[...blocks21a, ...blocks21b, ...blocks21c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds21NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — offset ledgers, cost tables and the row/column-major census live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 2R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds2.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the address-arithmetic laws (1D, row-major, column-major) live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — array walks and string scans live here (`code:` lines)

## The arithmetic law (this chapter's specificity)
Every address walk is COMPUTED and shown as arithmetic: $\mathrm{LOC}(\text{berth } i) = \mathrm{base} + w \cdot (i - 1)$ with $w = 4$ bytes pinned; the grid dialects walked on the SAME berth — row-major $(3,25) \to 168$ elements $= 672$ bytes, column-major $\to 194$ elements $= 776$ bytes, the 104-byte disagreement named. Formulas render in `formula` blocks with `latex:` KaTeX; walked arithmetic in `derivation` steps or `example` steps; offset ledgers as `table` blocks. The subscript form $A[i][j]$ renders inline KaTeX in prose. NEVER a bare caret (use $2^5$ or Unicode ²), never HTML entities in RichText.

## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the 72-berth coach strip, the offsets 144/284, the 67-shift insert trap, the grid dialect map 168 vs 194, the 2,304-byte grid, the string boards with their byte counts).
- 2-3 body figures per content seat (2R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⌈ ⌉ for ceilings — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE FIRST STRUCTURE ON THE TABLE: ch.1 promised the cost table; this chapter pays the first rows (access $O(1)$, the insert shift, the address arithmetic, the string boards). The standing cross-references: ch.1's probe walks and the ADT contract ride underneath (the berth arithmetic WAS the $O(1)$ witness); the Mathematics shelf's Discrete Mathematics owns the matrix theory (cross-referenced, never duplicated); the Algorithms book owns the sorting families that ride arrays; the C Programming and Java books own the language-level string libraries; ch.3's linked lists are the named doorstep (the coupling answers the fixed-capacity honesty); the CS:APP ground owns the machine-level view (the memory as bytes, locality named honestly and lightly). The GATE CSE Section 4 'Programming and Data Structures' line is live (arrays, address arithmetic and string walks are the standing MCQ families). Every number you print must be in pins-ds2.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley Railway: the 72-berth coaches C1-C8, the reservation grid, the station-name board, the 15-roster) REPLACES the books' examples (CLRS's 10.1 array walks, Skiena's array/pointer listings, CS:APP's P&A[E] disassembly examples, any textbook matrix) — never used. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: offsets, walks, figures, quiz items, exercises. The banked extracts are the REAL BOOKS — read them, absorb their arcs (the contiguous-vs-linked trade-off of Skiena ch.3; the machine-level array allocation and pointer arithmetic of CS:APP §3.8; the elementary-structures frame of CLRS ch.10), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. The internet register (csapp-style row/column-major formula censuses and the null-terminated-vs-length-prefixed trade-off, URLs in web-register.txt) is cited as sources, its content always OUR OWN walkthrough on the railway world. Never fabricate a formula, a byte count or an attribution not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
