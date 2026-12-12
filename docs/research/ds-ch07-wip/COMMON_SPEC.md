# COMMON SPEC — Data Structures ch.7 swarm (CS RUN 62). Every seat agent reads THIS plus its own spec-ds7X.md plus pins-ds7.txt (docs/research/ds-ch07-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 62 whole-chapter swarm for **data-structures** (the CS shelf's book #5; ch.1-6 are COMPLETE and shipped — 27 lessons; the book stands 6 of 9 chapters written; THIS IS THE SEVENTH CHAPTER: 'Hash Tables' — the O(1)-honest chapter: the roster found in one probe). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/ds-ch07-wip/part-ds7X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/ds-ch07-wip/part-ds7X-b.ts` — the MIDDLE third
- `docs/research/ds-ch07-wip/part-ds7X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `7X` with your seat suffix (71, 72, 73, 7R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks71a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks71a`, b→`blocks71b`, c→`blocks71c` (seat 72 → blocks72a/b/c, 73 likewise; seat 7R → blocks7Ra/b/c); the orchestrator concatenates `[...blocks71a, ...blocks71b, ...blocks71c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: ds71NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — slot censuses, probe ledgers and cost tables live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 7R: 12+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-ds7.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }` — the hash laws (h(k) = k mod m, the load factor α = n/m, the probe-cost bound 1/(1−α)) live here
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — probe walks and rehash loops live here (`code:` lines)

## The walk law (this chapter's specificity)
Every probe walk is drawn hop by hop: the division hash named per key (the slot census with the chains drawn), the linear probe sequence named hop by hop (the home slot, then the walk, then the landing), the double-hash step named per key; the rehash re-seating walked key by key; probe ledgers in `table` blocks; pseudocode in `algorithm` `code:` lines. NEVER a bare caret in plain-rendered text (powers as $2^h$ inside $...$ or Unicode superscripts), never HTML entities in RichText.
## The design-system SVG law (absolute — the DLD slate scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function ds71NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the 15-PNR roster, the m = 7 census, the m = 31 probe ledgers, the birthday 50.7%).
- 2-3 body figures per content seat (7R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution
- The numbering-visibility law (amendment 16): step badges >= 10.5 units with dark ink on a light disc; chip labels >= 9.5 units with the pill width COMPUTED from its label; no self-halo text

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the Greek alpha `α`, ⌈ ⌉ for ceilings — NEVER HTML entities. The apostrophe in prose is the curly `’` (a straight apostrophe inside a single-quoted TS string also breaks the parse). Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (n², 2⁶) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE O(1)-HONEST CHAPTER: ch.5's BST walked log n probes and ch.6's heap paid ch.4's O(n) waitlist debt; the hash table promises ONE probe, honestly priced (the load factor, the collision, the birthday arithmetic). The standing cross-references: ch.2's array is the substrate (direct addressing IS the array with the key as the index — the 49,752-slot waste named); ch.1's complexity contract rides underneath (the probe as the unit); the Database Management Systems book owns the disk-scale indexes (the B+ hand-off from 5.6 named); the Algorithms book owns the hash-based families' analysis beyond this register; the GATE CSE Section 4 register carries hash-function identification, probe-sequence traces and the α arithmetic as standing MCQ families. Every number you print must be in pins-ds7.txt or derivable from it in one step. OUR OWN railway world (the Amba Valley Railway's PNR roster: Anaya 41207 through Omkar 49751; the seven-slot table with its chains of three; the thirty-one-slot table with the probe ledgers; the birthday census) REPLACES the books' examples (CLRS's hash tables and pseudocode, any textbook probing diagrams) — never used. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: the slot censuses, the probe walks, the figures, quiz items, exercises. The banked extract is the REAL BOOK — read it, absorb its arcs (CLRS 3e ch.11 'Hash Tables': direct-address tables, hash functions, open addressing, perfect hashing — the banked extract), verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a formula, a probe count or an attribution not in the pins or the extract.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
