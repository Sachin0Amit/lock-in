# COMMON SPEC — OS ch.6 swarm (CS RUN 38). Every seat agent reads THIS plus its own spec-os6X.md plus pins-os6.txt (docs/research/os-ch06-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 38 whole-chapter swarm for **operating-systems** (the CS shelf's book #9; ch.1 'What an Operating System Is', ch.2 'Processes and Threads', ch.3 'CPU Scheduling', ch.4 'Synchronization', ch.5 'Deadlocks' are COMPLETE and shipped — you continue from them). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/os-ch06-wip/part-os6X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/os-ch06-wip/part-os6X-b.ts` — the MIDDLE third
- `docs/research/os-ch06-wip/part-os6X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `6X` with your seat suffix (61, 62, 63, 64, 6R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks61a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks61a`, b→`blocks51b`, c→`blocks51c` (seat 52 → blocks52a/b/c, 53, 54, 5R likewise); the orchestrator concatenates `[...blocks61a, ...blocks51b, ...blocks51c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: os51NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 5.R: 10+ across 3 sets spanning all four content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match pins-os5.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters (the safety walk, the resource-request protocol, the detection walk, the victim selection)

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function os51NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE VIVID WARM FIGURE PALETTE (BOOK_FORMAT.md + FIGURE_VERIFICATION_PROTOCOL.md §7 — blue/indigo FORBIDDEN)**: structure strokes `#16a34a` (vivid green), primary text `#166534` (rich green ink), mid text/formulas `#65a30d` (bright lime), captions/light strokes `#0d9488` (vivid teal), teal primary text `#0f766e`, connectors/ticks/leaf text `#d97706` (bright amber), accent (key values, arrows) `#ea580c` (vivid orange), refusal/warning `#dc2626`, tinted panel fills `#fef3c7` / `#ffedd5`, light separators `#fcd34d`, faint grids/dots `#5eead4`, white `#ffffff` ONLY as text inside filled bars. The reader renders every figure on a warm paper plate `#fffdf5`, ink `#1c1917`, in BOTH light and dark themes. font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area fills 10-20% opacity
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape or a band
- Dark-mode safe: no white backgrounds, no `#000`-only text
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (the four conditions, the RAG cycles, the Banker tables, the detection walks — whatever the pins give) — never decoration-only; 2-3 body figures per content seat (5.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (condition panels, RAG/wait-for graphs, work-vector walks, victim-selection ledgers, unit-dependency graphs)

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⊕, Σ — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe `'` inside `$...$` math is KaTeX and renders fine (x′ can be written as `$x'$`). HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.). NEVER a bare `$` in RichText prose — write 'a display task' or reword, never a dollar-prefixed task name.

## The superscript law (owner directive 2026-12-03, absolute)
NO caret powers in plain-rendered text (SVG figure text INCLUDING aria-labels, table cells, quiz fields, captions, objectives, concepts). Powers render as true Unicode superscripts (2⁴, 2¹⁰) or as `$...$` KaTeX inside RichText fields (use `$2^{n}$`). Carets live ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines. The matrix arithmetic in this chapter (the Banker tables, the detection walks) renders in $...$ math or plain integer vectors where it is not plain integers.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — ch.2's fork/exec and the address-space concept named this chapter's subject (the address space now walks through an MMU); ch.5's resource-allocation tables priced dedicated resources, THIS chapter owns the biggest preemptible one (the page frame — memory is what makes preemption cheap); ch.4's monitors and ch.3's scheduling meet the page-fault trap here (the fault blocks a process just as a wait does); ch.7's file systems are where the backing store lives (cross-reference forward). The GATE CSE S8 + UGC NET U5 exam lines are live for this book (call out where your seat serves them — the address-translation arithmetic, the TLB effective-access-time, the replacement-census fault counts and Belady's anomaly, the working-set arithmetic are repeat marks with numerical answers). Every number you print must be in pins-os6.txt or derivable from it in one step. OUR OWN page tables, reference strings and allocation walks (the translation walks, the Belady witness on OUR OWN spaced symbols, the working-set traces) REPLACE the book's examples — never print the book's own tables or its exact listings. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The Silberschatz OSC 10e extract (osc-ch9-10-ref.txt) is the REAL BOOK reference banked in THIS directory — read it, absorb its arcs and verify every factual claim against it, but never copy its sentences, its figures, its tables-as-formatted or its exercises. Where a classic structure exists (OSC's four conditions of 8.3.1, the RAG census of 8.3.2, the methods-for-handling census of 8.4, the prevention arcs of 8.5, the Banker's algorithm of 8.6.3, the detection algorithm of 8.7, the recovery census of 8.8), compose OUR OWN diagram with OUR OWN layout and labels from the pin table. Never fabricate a datasheet number, a pid, a release date or a log line that is not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
