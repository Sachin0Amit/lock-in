# COMMON SPEC — DLD ch.9 swarm (CS RUN 32). Every seat agent reads THIS plus its own spec-dld9X.md plus pins-dld9.txt (docs/research/dld-ch09-wip/). Nothing else.

## Mission

You are ONE authoring agent in the whole-chapter swarm for **digital-logic-design**, chapter 9 'Programmable and Modern Logic' (the CS shelf's book #2; ch.1-8 are COMPLETE and shipped — you continue from them). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/dld-ch09-wip/part-dld9X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch09-wip/part-dld9X-b.ts` — the MIDDLE third
- `docs/research/dld-ch09-wip/part-dld9X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `9X` with your seat suffix (91, 92, 93, 9R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks91a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks91a`, b→`blocks91b`, c→`blocks91c`; the orchestrator concatenates `[...blocks91a, ...blocks91b, ...blocks91c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

SINGLE-PART LAW: you may be assigned PART a/b/c ONLY (one file). If your prompt says "you own PART a/b/c ONLY", write that one file only — but keep the export names the COMMON form above (your part carries the builder functions assigned by the orchestrator in its prompt; other parts only CALL them, so names must match exactly).

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: dld9XNameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }` — `name` is PLAIN text (no `$`), e.g. name: 'The LUT law'
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function dld9XNameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area-bands exempt
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape
- Dark-mode safe: no white backgrounds, no `#000`-only text (use the ink `#1e293b` / muted palette)
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (HDL listings, LUT truth tables, plane diagrams, flow stations, timing budgets from the pins) — never decoration-only; 2-3 body figures per content seat (9.R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution
- HDL text in figures: short code excerpts as monospace `<text>` runs (font-family `ui-monospace, monospace`, font-size 11-12), keyword in accent, comments in muted — max ~10 lines per panel, aligned on a shared x grid, never colliding with shapes
- Ladder/plane diagrams: stacked boxes with the programmable element highlighted (a small dot or a fuse cell), input rails left, output rails right, arrows distinct from text by >= 6 px

## The entity law (absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the prime `′` (or `'` inside math), the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the circle-plus `⊕`, Σ, Π — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe-as-prime `'` inside `$...$` math is KaTeX and renders fine. HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.).

## The plain-field law (absolute)
`formula` NAME fields and `terms` TERM fields render PLAIN text: never put `$...$`, `^`, `′`-free math or LaTeX in them. Write 'Modulo-n counter' not 'Mod-$N$ counter'; write 'The LUT law' not '$2^k$ law'. Math belongs in the `latex` field or inside `$...$` of para/derivation/example/quiz/exercise fields.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back to ch.5 (5.4's ROM and PLA program tables — the 82S100's 16 x 48 x 8 plane; 5.2's mux law), ch.6 (6.1's flip-flops the HDL register infers; 6.4's counter equations), ch.7 (7.1's registers; 7.4's register-transfer notation — the RTL of 9.1 IS that notation, written as code; 7.5's timing), ch.8 (8.2's hazards — the synthesis flow's timing analysis is what catches them at scale) — ch.9 MODERNISES the craft: the same logic you built by hand is now specified in an HDL and the tools map it onto programmable fabric; forward to ch.10 (the whole-book map), COA (the data path this logic becomes), and the GATE exam's Digital Logic section (HDL basics, PLD architectures, and the design flow are named in the modern syllabus); every number you print must be in pins-dld9.txt or derivable from it in one step. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The reference ground (pins-dld9.txt and the banked Mano ch.5 extract) informed the arcs; never copy a textbook's sentences, tables-as-formatted, or exercises. Where a classic construction exists (the 82S100-style PLA, the LUT, the 7-station flow), compose OUR OWN derivation path with OUR OWN pinned numbers, tables and captions. Verilog/VHDL snippets are OUR OWN short teaching excerpts (a register, a counter, a testbench skeleton) — never a vendor's or textbook's listing. Never fabricate a datasheet number; chip names and standards numbers named in prose must match the pinned census only.

## Self-gate before reporting (the clean-sweep law)
Before you report done: read your part file(s) once more and check by hand: (1) no HTML entities in any RichText text field; (2) every `$...$` has its closing `$`; (3) quiz block has exactly 5 items × 5 options, `answer` indexes equal your spec's pinned tuple in order; (4) SVGs: every `<text>` coordinate sits inside the viewBox with >= 8 px margin, no two labels share a box, halo on any text over shapes; (5) word count >= 7,300 across the three files (your part's share per your prompt — if you own one part, your share is the part of the arc assigned); (6) primes are `'` inside math only; (7) NO `^` outside `$...$` math (KaTeX superscripts only). The orchestrator will re-run all of these by machine — a seat that fails its self-gate is re-authored.

## Report back
Return: the file path(s) + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
