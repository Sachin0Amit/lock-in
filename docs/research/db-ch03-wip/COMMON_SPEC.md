# COMMON SPEC — DBMS ch.3 swarm (CS RUN 45). Every seat agent reads THIS plus its own spec-db3X.md plus pins-db3.txt (docs/research/db-ch03-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 45 whole-chapter swarm for **database-management-systems** (the CS shelf's book #10; ch.1 'The Database Idea' and ch.2 'The Relational Model' are COMPLETE and shipped — 12 lessons; THIS IS THE THIRD CHAPTER: 'SQL: the Standard Voice' — the algebra's industrial voice, an EIGHT-seat chapter on the DLD precedent: seven content lessons plus the Unit 3 review). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/db-ch03-wip/part-db3X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/db-ch03-wip/part-db3X-b.ts` — the MIDDLE third
- `docs/research/db-ch03-wip/part-db3X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `3X` with your seat suffix (31, 32, 33, 34, 35, 36, 37, 3R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks31a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks31a`, b→`blocks31b`, c→`blocks31c` (seat 32 → blocks32a/b/c, 33..37 likewise; seat 3R → blocks3Ra/b/c); the orchestrator concatenates `[...blocks31a, ...blocks31b, ...blocks31c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: db31NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — SQL code and query results live BEST in table blocks (head = the result columns) and in `algorithm` blocks (the query itself as lines)
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 3.R: 10+ across 3 sets spanning all seven content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-db3.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — SQL statements, procedures and trigger bodies live here (the query, the create-table, the grant — `code:` lines)

## The SQL-source law (this chapter's specificity)
SQL code renders in `algorithm` `code:` lines (plain text, no `$`), and query RESULTS render as `table` blocks (head = the result's columns, rows = the result's tuples) — never as screenshots-in-prose. SQL keywords in prose (select, where, group by, distinct, join) render plain lowercase like the house's SQL tradition; table/column names plain (`member`, `mid`, `amount`). Strings inside SQL code use single quotes (`'Pune'`) — inside a TS single-quoted string, either escape them (`\\'`) or prefer the double-quote TS delimiter for code-carrying lines. NEVER a bare `$` in RichText prose — SQL has no dollars; KaTeX math stays in `$...$` only where real math appears (the average $102$, the datediff arithmetic).

## The design-system SVG law (absolute — the DLD scheme, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function db31NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the query pipes, the join boards, the group-by ledgers, the subquery nests, the view plates, the grant trees, the trigger flows, the injection tautology panels).
- 2-3 body figures per content seat (3.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE ALGEBRA'S INDUSTRIAL VOICE: ch.2 proved σ, π, ∪, −, ×, ⋈ as mathematics; THIS chapter writes them as SQL and the engine runs them on the same film club (member, loan, FEE the new fines ledger, screening — the club year 2026 declared). The standing cross-references: ch.2's algebra mirrors every query seat (σ = where, π = select, ⋈ = the from-join, the set ops = union/intersect/except, the bag-vs-set honesty priced at distinct); ch.1's schema/instance contract rides the DDL seat; the Cybersecurity shelf owns the injection-risk arc (cross-referenced at seat 3.6, never duplicated); Backend Engineering owns the application-side usage; ch.4 E-R design is the named doorstep (never opened early). The GATE CSE Section 9 + UGC NET Unit 4 lines are live (the ledger names SQL + nested subqueries explicitly — call out where your seat serves them). Every number you print must be in pins-db3.txt or derivable from it in one step. OUR OWN film-club SQL world (member/loan/fee/screening) REPLACES the book's university schema (instructor/teaches/section NEVER used). Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, queries, results, figures, quiz items, exercises. The Silberschatz/Korth/Sudarshan 7e extracts (sks7e-ch2-3-rel-sql-ref.txt ch.3 lines 1268+ = THIS chapter's SQL ground; sks7e-ch4-5-sql-ground.txt = the views/constraints/authorization/procedures/triggers ground for seats 3.5-3.6; ch.2's relational-model lines are the standing cross-reference) are the REAL BOOK — read them, absorb their arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. The MySQL 8 reference-manual function census (dev.mysql.com/doc/refman/8.0/en/built-in-function-reference.html) and the OWASP SQL Injection Prevention Cheat Sheet (cheatsheetseries.owasp.org) are the web register for seats 3.3/3.6 — cited as sources, their content always OUR OWN walkthrough on the club. Never fabricate a version number, a release date or a CVE not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
