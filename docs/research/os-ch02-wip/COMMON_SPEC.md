# COMMON SPEC — OS ch.2 swarm (CS RUN 34). Every seat agent reads THIS plus its own spec-os2X.md plus pins-os2.txt (docs/research/os-ch02-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 34 whole-chapter swarm for **operating-systems** (the CS shelf's book #9; ch.1 'What an Operating System Is' is COMPLETE and shipped — you continue from it; DLD is now COMPLETE too, and COA follows). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/os-ch02-wip/part-os2X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/os-ch02-wip/part-os2X-b.ts` — the MIDDLE third
- `docs/research/os-ch02-wip/part-os2X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (21, 22, 23, 24, 2R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks21a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c` (seat 22 → blocks22a/b/c, 23, 24, 2R likewise); the orchestrator concatenates `[...blocks21a, ...blocks21b, ...blocks21c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: os21NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 2.R: 10+ across 3 sets spanning all four content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match pins-os2.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters (the fork walk, the state machine, the bounded buffer, the pthread lifecycle)

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function os21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE VIVID WARM FIGURE PALETTE (BOOK_FORMAT.md + FIGURE_VERIFICATION_PROTOCOL.md §7 — blue/indigo FORBIDDEN)**: structure strokes `#16a34a` (vivid green), primary text `#166534` (rich green ink), mid text/formulas `#65a30d` (bright lime), captions/light strokes `#0d9488` (vivid teal), teal primary text `#0f766e`, connectors/ticks/leaf text `#d97706` (bright amber), accent (key values, arrows) `#ea580c` (vivid orange), refusal/warning `#dc2626`, tinted panel fills `#fef3c7` / `#ffedd5`, light separators `#fcd34d`, faint grids/dots `#5eead4`, white `#ffffff` ONLY as text inside filled bars. The reader renders every figure on a warm paper plate `#fffdf5`, ink `#1c1917`, in BOTH light and dark themes. font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area fills 10-20% opacity
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape or a band
- Dark-mode safe: no white backgrounds, no `#000`-only text
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (the state diagram, the PCB census, the fork tree, the thread own/share map, the bounded buffer — whatever the pins give) — never decoration-only; 2-3 body figures per content seat (2.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (state walks, fork trees, thread layouts, ring-buffer walks, unit-dependency graphs)

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, ⊕, Σ — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe `'` inside `$...$` math is KaTeX and renders fine (x′ can be written as `$x'$`). HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.). NEVER a bare `$` in RichText prose — write 'a display task' or reword, never a dollar-prefixed task name.

## The superscript law (owner directive 2026-12-03, absolute)
NO caret powers in plain-rendered text (SVG figure text INCLUDING aria-labels, table cells, quiz fields, captions, objectives, concepts). Powers render as true Unicode superscripts (2⁴, 2¹⁰) or as `$...$` KaTeX inside RichText fields (use `$2^{n}$`). Carets live ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines. The fork-count arithmetic in this chapter (2ⁿ, 2ⁿ − 1) follows this law.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — ch.1 named the manager's services and structures (1.2's system calls are the doorway fork() and exec() walk through; 1.4's boot tour ends at systemd, this chapter's process-tree root); the shelf's *computer-fundamentals* ch.5 named system software (cross-reference, never repeat); DLD built the gates, COA owns the machine beneath (cross-reference); the Java-side concurrency craft belongs to Java Programming (cross-reference by name, never repeat); synchronization's solutions belong to ch.4 here (name the rendezvous, do not solve it); scheduling's discipline belongs to ch.3 (name the queues, do not schedule); the GATE CSE S8 + UGC NET U5 exam lines are live for this book (call out where your seat serves them — fork counting, state transitions and the own/share census are repeat marks). Every number you print must be in pins-os2.txt or derivable from it in one step. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The Silberschatz OSC 10e extracts (osc-ch3-ref.txt, osc-ch4-ref.txt) are the REAL BOOK references banked in THIS directory — read them, absorb their arcs and verify every factual claim against them, but never copy their sentences, their figures, their tables-as-formatted or their exercises. Where a classic structure exists (OSC's Figure 3.2 state diagram, Figure 3.3 PCB, the fork example of Figure 3.8, the thread anatomy of 4.1, the models of 4.3), compose OUR OWN diagram with OUR OWN layout and labels from the pin table. Never fabricate a datasheet number, a pid, a release date or a log line that is not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
