# COMMON SPEC — DBMS ch.2 swarm (CS RUN 44). Every seat agent reads THIS plus its own spec-db2X.md plus pins-db2.txt (docs/research/db-ch02-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 44 whole-chapter swarm for **database-management-systems** (the CS shelf's book #10; ch.1 'The Database Idea' is COMPLETE and shipped — 6 lessons; THIS IS THE SECOND CHAPTER: 'The Relational Model', the book's spine — six seats, five content lessons plus the Unit 2 review). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/db-ch02-wip/part-db2X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/db-ch02-wip/part-db2X-b.ts` — the MIDDLE third
- `docs/research/db-ch02-wip/part-db2X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (21, 22, 23, 24, 25, 2R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks21a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c` (seat 22 → blocks22a/b/c, 23, 24, 25 likewise; seat 2R → blocks2Ra/b/c); the orchestrator concatenates `[...blocks21a, ...blocks21b, ...blocks21c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: db21NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 1.R: 10+ across 3 sets spanning all five content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-db1.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters (the sigma/pi expression walks, the join step, the key-minimality test)

## The design-system SVG law (absolute — the DLD scheme, post-2026-12-09 library-wide migration)
- Pure computed SVG strings inside the builder function: `function db21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the library-wide standard since the 2026-12-09 owner-directed migration — every authored book ships exactly these 11 colors)**: primary text ink `#1e293b` (slate ink), secondary text ink `#334155` (slate mid-ink), mid text/formulas `#64748b` (slate secondary), captions/light strokes/faint grids and dots `#94a3b8` (slate light), tinted panel fills `#e2e8f0` (light slate), structure strokes `#2563eb` (blue), secondary structure strokes `#059669` (emerald), accent for key values and arrows `#7c3aed` (violet), connectors/ticks/leaf text `#d97706` (amber highlight), refusal/warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. The reader renders every figure on a white plate, in BOTH light and dark themes. NO other hex may appear anywhere in your SVG strings. font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area fills 10-20% opacity
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape or a band
- Dark-mode safe: no white backgrounds, no `#000`-only text
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (the film-club roster, the set-law panels, the sigma/pi walks, the set-operation boards, the join with its drop-out, the key ladder, the composite-key grid, the foreign-key arrow, the Codd rule ledger, the unit concept map — whatever the pins give) — never decoration-only; 2-3 body figures per content seat (1.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (film-club tables, set-law panels, sigma/pi walks, set-operation boards, join ladders, key ladders, composite-key grids, foreign-key arrows, rule ledgers, unit concept graphs)

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⊕, Σ — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe `'` inside `$...$` math is KaTeX and renders fine (x′ can be written as `$x'$`). HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.). NEVER a bare `$` in RichText prose — write 'a display task' or reword, never a dollar-prefixed task name.

## The superscript law (owner directive 2026-12-03, absolute)
NO caret powers in plain-rendered text (SVG figure text INCLUDING aria-labels, table cells, quiz fields, captions, objectives, concepts). Powers render as true Unicode superscripts (2⁴, 2¹⁰) or as `$...$` KaTeX inside RichText fields (use `$2^{n}$`). Carets live ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines. This chapter's arithmetic (the 5-member film club, the 25-tuple cartesian product, the 5-tuple join, the 3-genre projection collapse) renders in $...$ math or plain integer values.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE BOOK'S SPINE CHAPTER: it sets the relational model as mathematics — relations as sets of tuples with the domain discipline, the key identification craft from superkeys to foreign keys, the relational algebra PROVED operation by operation on OUR OWN film-club roster (sigma and pi, the set operations with the arity discipline, the cartesian product and the join with its drop-out witness, the rename and the assignment, the closure that composes them), the relational calculus as the declarative mirror (tuple and domain flavors, the completeness equivalence), and Codd's twelve rules audited as the model's compliance census; ch.1's two-schema contract, three-schema ladder and engine census are the standing cross-references; the OS book's ch.7 file systems echo at the internal level; the Mathematics shelf owns the set-theory and first-order-logic ground (cross-referenced, never duplicated — Set Theory for the algebra's operations, Mathematical Logic for the calculus's quantifiers); ch.3 SQL is named as the algebra's industrial voice (the doorstep, never opened early). The GATE CSE Section 9 + UGC NET Unit 4 exam lines are live for this book — the ledger names them: 'ER model, relational algebra, SQL, normalization, transactions, concurrency control' (call out where your seat serves them). Every number you print must be in pins-db1.txt or derivable from it in one step. OUR OWN film-club rosters (member, loan, patron, screening), algebra walks, calculus mirrors, key ladders and rule audits REPLACE the books' examples (the university instructor/teaches schema is NEVER used). Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The Silberschatz, Korth and Sudarshan 'Database System Concepts' 7e extracts (sks7e-ch2-3-rel-sql-ref.txt — banked in THIS directory, ch.2 'Introduction to the Relational Model' grounds THIS chapter; ch.3 'Introduction to SQL' is the NEXT chapter's bank — do not spend it) are the REAL BOOK reference — read them, absorb their arcs and verify every factual claim against them, but never copy their sentences, their figures, their tables-as-formatted or their exercises. Where a classic structure exists (the file-problem census, the three-schema ladder, the engine components), compose OUR OWN diagram with OUR OWN layout and labels from the pin table. Never fabricate a datasheet number, a CVE, a release date or a log line that is not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
