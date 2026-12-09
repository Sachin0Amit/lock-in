# COMMON SPEC — DBMS ch.1 swarm (CS RUN 43). Every seat agent reads THIS plus its own spec-db1X.md plus pins-db1.txt (docs/research/db-ch01-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 42 whole-chapter swarm for **operating-systems** (the CS shelf's book #9; ch.1 'What an Operating System Is', ch.2 'Processes and Threads', ch.3 'CPU Scheduling', ch.4 'Synchronization', ch.5 'Deadlocks', ch.6 'Memory Management', ch.7 'File Systems and I/O', ch.8 'The Linux Practice Pole' and ch.9 'Protection, Security and Virtual Machines' are COMPLETE and shipped — you continue from them; THIS IS THE FINAL CHAPTER: the synthesis that closes the whole book). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/db-ch01-wip/part-db1X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/db-ch01-wip/part-db1X-b.ts` — the MIDDLE third
- `docs/research/db-ch01-wip/part-db1X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `1X` with your seat suffix (11, 12, 13, 14, 15, 1R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks91a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks11a`, b→`blocks11b`, c→`blocks11c` (seat 12 → blocks12a/b/c, 13, 14, 15, 1R likewise); the orchestrator concatenates `[...blocks91a, ...blocks91b, ...blocks91c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: ' heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: os11NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 1.R: 10+ across 3 sets spanning all five content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-db1.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters (the matrix copy/switch rules, the PAM stack verdict, the layer lookup)

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function os11NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE VIVID WARM FIGURE PALETTE (BOOK_FORMAT.md + FIGURE_VERIFICATION_PROTOCOL.md §7 — blue/indigo FORBIDDEN)**: structure strokes `#16a34a` (vivid green), primary text `#166534` (rich green ink), mid text/formulas `#65a30d` (bright lime), captions/light strokes `#0d9488` (vivid teal), teal primary text `#0f766e`, connectors/ticks/leaf text `#d97706` (bright amber), accent (key values, arrows) `#ea580c` (vivid orange), refusal/warning `#dc2626`, tinted panel fills `#fef3c7` / `#ffedd5`, light separators `#fcd34d`, faint grids/dots `#5eead4`, white `#ffffff` ONLY as text inside filled bars. The reader renders every figure on a warm paper plate `#fffdf5`, ink `#1c1917`, in BOTH light and dark themes. font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area fills 10-20% opacity
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape or a band
- Dark-mode safe: no white backgrounds, no `#000`-only text
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (the matrix, the ring ladder, the stack frame, the salt arithmetic, the hypervisor types, the layer stack — whatever the pins give) — never decoration-only; 2-3 body figures per content seat (1.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (matrix panels, ring crossings, the smash frame, the PAM stack, the overcommit ledger, the layer walk, unit-dependency graphs)

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⊕, Σ — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe `'` inside `$...$` math is KaTeX and renders fine (x′ can be written as `$x'$`). HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.). NEVER a bare `$` in RichText prose — write 'a display task' or reword, never a dollar-prefixed task name.

## The superscript law (owner directive 2026-12-03, absolute)
NO caret powers in plain-rendered text (SVG figure text INCLUDING aria-labels, table cells, quiz fields, captions, objectives, concepts). Powers render as true Unicode superscripts (2⁴, 2¹⁰) or as `$...$` KaTeX inside RichText fields (use `$2^{n}$`). Carets live ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines. The arithmetic in this chapter (the canary guess space, the salt space, the overcommit ratio) renders in $...$ math or plain integer values.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE OPENING CHAPTER OF A NEW BOOK: it prices the file problem on OUR OWN two-file payroll, sets the schema-vs-instance contract, walks the three-schema architecture with its two independences, censuses the data-model families (relational the spine, the enhanced families named with their cross-references declared — Distributed Systems, Big Data Engineering, Big Data own the arcs beyond), and maps the engine's components (the storage manager, the query processor, the transaction manager — the DBMS book's whole arc previewed); the OS book's ch.4/5 deadlocks and ch.7 file systems are the standing cross-references; the Mathematics shelf owns the relational-algebra theory (cross-referenced, never duplicated). The GATE CSE S8 + UGC NET U5 exam lines are live for this book — the ledger names them: 'Security: protection, access matrix, program threats, system and network threats, cryptography, user authentication' + 'Virtual machines: types and implementations, virtualization' (call out where your seat serves them). Every number you print must be in pins-db1.txt or derivable from it in one step. OUR OWN matrices, smash arithmetic, salt arithmetic, PAM stacks, overcommit ledgers and layer walks REPLACE the books' examples. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The Silberschatz OSC 10e extracts (db7e-ch1-intro-ref.txt — banked in THIS directory) is the REAL BOOK reference — read them, absorb their arcs and verify every factual claim against them, but never copy their sentences, their figures, their tables-as-formatted or their exercises. Where a classic structure exists (the file-problem census, the three-schema ladder, the engine components), compose OUR OWN diagram with OUR OWN layout and labels from the pin table. Never fabricate a datasheet number, a CVE, a release date or a log line that is not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
