# COMMON SPEC — DLD ch.7 swarm (CS RUN 30). Every seat agent reads THIS plus its own spec-dld7X.md plus pins-dld7.txt (docs/research/dld-ch07-wip/). Nothing else.

## Mission
You are ONE authoring agent in the whole-chapter swarm for **digital-logic-design**, chapter 7 'Registers, Counters and the Memory Unit' (the CS shelf's book #2; ch.1-6 are COMPLETE and shipped — you continue from them). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/dld-ch07-wip/part-dld7X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch07-wip/part-dld7X-b.ts` — the MIDDLE third
- `docs/research/dld-ch07-wip/part-dld7X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `7X` with your seat suffix (71, 72, 73, 74, 75, 7R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks71a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks71a`, b→`blocks71b`, c→`blocks71c`; the orchestrator concatenates `[...blocks71a, ...blocks71b, ...blocks71c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

SINGLE-PART LAW (proven RUN 28-29): you may be assigned PART a/b/c ONLY (one file). If your prompt says "you own PART a/b/c ONLY", write that one file only — but keep the export names the COMMON form above (your part carries the builder functions assigned by the orchestrator in its prompt; other parts only CALL them, so names must match exactly).

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: dld71NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }` — `name` is PLAIN text (no `$`), e.g. name: 'The ripple settling law'
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function dld71NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area-bands exempt
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape
- Dark-mode safe: no white backgrounds, no `#000`-only text (use the ink `#1e293b` / muted palette)
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (register traces, timing charts, decode tables, memory arrays from the pins) — never decoration-only; 2-3 body figures per content seat (7.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution
- Timing charts: CP traces as step squares with the pulse indices 0..n under them, flip-flop waveforms aligned in shared x-grid columns, labels left of each trace (never above the wires); highlight the counted edges with small accent dots
- Register diagrams: boxes with bit positions labelled (A4 A3 A2 A1 or Q3 Q2 Q1 Q0), arrows left-to-right = shift direction, the serial input/output named SI/SO on the outside; every arrowhead distinct from text by >= 6 px

## The entity law (RUN 18 defect class — absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the prime `′` (or `'` inside math), the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the circle-plus `⊕`, Σ, Π — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe-as-prime `'` inside `$...$` math is KaTeX and renders fine. HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.).

## The plain-field law (RUN 29 defect class — absolute)
`formula` NAME fields and `terms` TERM fields render PLAIN text: never put `$...$`, `^`, `′`-free math or LaTeX in them. Write 'Modulo-n counter' not 'Mod-$N$ counter'; write 'The ripple settling law' not '$t_{settle}$ law'. Math belongs in the `latex` field or inside `$...$` of para/derivation/example/quiz/exercise fields.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back to ch.1 (1.6's storage-register idea, 1.7's digital families), ch.2 (2.4's gate census), ch.3 (3.4's don't-cares), ch.4 (4.1's six-step discipline, 4.2's full adder, 4.3's shift-and-add), ch.5 (5.3's decoders, 5.4's ROM/PLA 'logic as memory', 5.5's package census), ch.6 (6.1's flip-flops, 6.2's analysis, 6.3's assignment orbits, 6.4's counter design and the T law) — ch.7 BANKS THOSE ATOMS INTO MACHINES: registers, counters, the memory unit, and the language that describes them; forward to ch.8 (asynchronous circuits — removing the clock), ch.9 (HDL/FPGA — RTL's descendants), Computer Organization and Architecture (the register-transfer machine), and the GATE exam's Digital Logic section (counters, timing, memory expansion are repeat marks); every number you print must be in pins-dld7.txt or derivable from it in one step. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The reference extract (docs/research/dld-ch07-wip/mano-ch7-ref.txt, Mano ch.7) and pins-dld7.txt informed the arcs; never copy Mano's sentences, tables-as-formatted, or exercises. Where a classic construction exists (the parallel-load register, the shift chain, the ripple counter, the RAM cell), compose OUR OWN derivation path with OUR OWN pinned numbers, tables and captions. Mano's exact worked examples are NOT reused as prose — our own flagships are pinned in pins-dld7.txt and DIFFER (ours: the 32-row mux-law census; the witness word 1011 with the 0000→1000→1100→0110→1011 trace; the circulation law A rotates home; the 64-row universal-register census; the serial-adder flagship 0111+0011=1010 with carries 1,1,1,0 and the overflow witness 1011+0110=10001; the four-fall witness and the 200-vs-70 ns timing law; the BCD ripple transient 1010; the BCD synchronous D-quartet with the two-pulse self-correction; the load-1100/RCO witness; the 8-row RAM-cell census; the 4×3 RAM with words 101/011/110/100; the 8-chip 16K×8 expansion with the 14=12+2 split; the four-shift distinction table on 1011; the 2's-complement subtraction witness 0110−0011; the doubling program with the truncation-overflow witness; the rotation-orbit census 1,1,2,4,4,4; the Johnson two-orbit census; the boundary-decode table with the uniform-state honesty; the 3-bit mod-6 Johnson with the 010↔101 stuck pair and the forced-reset correction; the duty-25% word-time law; the frequency-division census 16/8/4/2 toggles). Never fabricate a datasheet number; IC numbers named in prose must match the pinned census only.

## Self-gate before reporting (RUN 23 discipline — the clean-sweep law)
Before you report done: read your part file(s) once more and check by hand: (1) no HTML entities in any RichText text field; (2) every `$...$` has its closing `$`; (3) quiz block has exactly 5 items × 5 options, `answer` indexes equal your spec's pinned tuple in order; (4) SVGs: every `<text>` coordinate sits inside the viewBox with >= 8 px margin, no two labels share a box, halo on any text over shapes; (5) word count >= 7,300 across the three files (your part's share per your prompt — if you own one part, your share is the part of the arc assigned); (6) primes are `'` inside math only; (7) NO `^` outside `$...$` math (KaTeX superscripts only). The orchestrator will re-run all of these by machine — a seat that fails its self-gate is re-authored.

## Report back
Return: the file path(s) + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
