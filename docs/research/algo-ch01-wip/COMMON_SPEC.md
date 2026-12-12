# COMMON SPEC — algorithms ch.1 swarm  (CS RUN 65). Every seat agent reads THIS plus its own spec-alg1X.md plus pins-alg1.txt (docs/research/algo-ch01-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 65 whole-chapter swarm for **algorithms** (the CS shelf's book #6; ch.1 'The Algorithm Idea' opens the book — no prior chapter exists; you write the book's opening voice). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/algo-ch01-wip/part-alg1X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/algo-ch01-wip/part-alg1X-b.ts` — the MIDDLE third
- `docs/research/algo-ch01-wip/part-alg1X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `1X` with your seat suffix (11, 12, 13, 14, 15, 1R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks11a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks11a`, b→`blocks11b`, c→`blocks11c` (seat 12 → blocks12a/b/c, 13, 14, 15, 1R likewise); the orchestrator concatenates `[...blocks11a, ...blocks11b, ...blocks11c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: alg11NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 1.R: 10+ across 3 sets spanning all five content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match pins-alg1.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters (the insertion walk, the maximum hunt, the earliest-end rule)

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function alg11NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE VIVID WARM FIGURE PALETTE (BOOK_FORMAT.md + FIGURE_VERIFICATION_PROTOCOL.md §7 — blue/indigo FORBIDDEN)**: structure strokes `#16a34a` (vivid green), primary text `#166534` (rich green ink), mid text/formulas `#65a30d` (bright lime), captions/light strokes `#0d9488` (vivid teal), teal primary text `#0f766e`, connectors/ticks/leaf text `#d97706` (bright amber), accent (key values, arrows) `#ea580c` (vivid orange), refusal/warning `#dc2626`, tinted panel fills `#fef3c7` / `#ffedd5`, light separators `#fcd34d`, faint grids/dots `#5eead4`, white `#ffffff` ONLY as text inside filled bars. The reader renders every figure on a warm paper plate `#fffdf5`, ink `#1c1917`, in BOTH light and dark themes. font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area fills 10-20% opacity
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape or a band
- Dark-mode safe: no white backgrounds, no `#000`-only text
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (the shelf hunt, the invariant walk, the tour map, the film timeline, the trace table — whatever the pins give) — never decoration-only; 2-3 body figures per content seat (1.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (timeline strips, adjacency panels, trace-grid rows, tour maps)

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⊕, Σ — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe `'` inside `$...$` math is KaTeX and renders fine (x′ can be written as `$x'$`). HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.). NEVER a bare `$` in RichText prose — write 'a display task' or reword, never a dollar-prefixed task name.

## The superscript law (owner directive 2026-12-03, absolute)
NO caret powers in plain-rendered text (SVG figure text INCLUDING aria-labels, table cells, quiz fields, captions, objectives, concepts). Powers render as true Unicode superscripts (2⁴, 2¹⁰) or as `$...$` KaTeX inside RichText fields (use `$2^{n}$`). Carets live ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines. The step counts in this chapter ($n^2$ versus $n \lg n$) render in $...$ math or as the engine's integer values where plain.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-CLRS honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect forward — this is the OPENING chapter: seed ch.2's analysis (the step counts priced here grow into asymptotics there), ch.3's divide-and-conquer (the halving pattern previewed here), ch.4's sorting census (the insertion-sort walk here is its warm-up), ch.8's greedy proofs (the earliest-end rule previewed without proof), the Data Structures book (the structures this book rides), Theory of Computation (the limits). The GATE CSE + UGC NET + Cambridge 9618/IB lines are live for this chapter (computational thinking, pseudocode/flowcharts/trace tables, the five-property census — repeat marks with direct answers). Every number you print must be in pins-alg1.txt or derivable from it in one step. OUR OWN shelves, arrays, maps, festivals and rosters REPLACE the books' examples — never print CLRS's own insertion-sort trace, Skiena's own tour distances or his film list. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The CLRS 3e extract (clrs-ch1-2-ref.txt — ch.1-2) and the Skiena 3e extract (skiena-ch1-ref.txt — ch.1) are the REAL BOOK references banked in THIS directory — read them, absorb their arcs and verify every factual claim against them, but never copy their sentences, their figures, their tables-as-formatted or their exercises. Where a classic structure exists (CLRS's five conventions of 2.1, the loop-invariant discipline, Skiena's combinatorial-object census, his proof anatomy), compose OUR OWN diagram with OUR OWN layout and labels from the pin table. Never fabricate a datasheet number, a name, a date or a claim that is not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
