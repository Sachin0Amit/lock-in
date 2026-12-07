# COMMON SPEC — DLD ch.6 swarm (CS RUN 29). Every seat agent reads THIS plus its own spec-dld6X.md plus pins-dld6.txt (docs/research/dld-ch06-wip/). Nothing else.

## Mission
You are ONE authoring agent in the whole-chapter swarm for **digital-logic-design**, chapter 6 'Sequential Logic' (the CS shelf's book #2; ch.1-5 are COMPLETE and shipped — you continue from them). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/dld-ch06-wip/part-dld6X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch06-wip/part-dld6X-b.ts` — the MIDDLE third
- `docs/research/dld-ch06-wip/part-dld6X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `6X` with your seat suffix (61, 62, 63, 64, 6R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks61a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks61a`, b→`blocks61b`, c→`blocks61c`; the orchestrator concatenates `[...blocks61a, ...blocks61b, ...blocks61c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

SINGLE-PART LAW (proven RUN 28): you may be assigned PART a/b/c ONLY (one file). If your prompt says "you own PART a/b/c ONLY", write that one file only — but keep the export names the COMMON form above (your part carries the builder functions assigned by the orchestrator in its prompt; other parts only CALL them, so names must match exactly).

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: dld61NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function dld61NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area-bands exempt
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape
- Dark-mode safe: no white backgrounds, no `#000`-only text (use the ink `#1e293b` / muted palette)
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (latch truth rows, characteristic tables, state diagrams, K-map groupings, excitation columns, timing traces from the pins) — never decoration-only; 2-3 body figures per content seat (6R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution
- State diagrams: circles ~34-40 px radius, at least 110 px apart, edge labels as `input/output` (e.g. `1/0`) placed beside the arrow midpoints with halo; self-loops as small outward arcs; NEVER an edge crossing a state circle or another label

## The entity law (RUN 18 defect class — absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the prime `′` (or `'` inside math), the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the circle-plus `⊕`, Σ, Π — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe-as-prime `'` inside `$...$` math is KaTeX and renders fine. HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.).

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back to ch.1 (1.6's storage-register idea), ch.2 (2.3's minterms and Σ/Π lists, 2.4's gate census), ch.3 (3.1/3.2's map readings, 3.4's don't-cares), ch.4 (4.1's six-step design procedure, 4.2's full adder), ch.5 (5.4's ROM/PLA 'logic as memory', 5.5's package census) — ch.6 GIVES THOSE MEMORYLESS MACHINES A PAST: circuits that remember; forward to ch.7 (registers, counters, the memory unit), Computer Organization and Architecture (the register-transfer machine), and the GATE exam's Digital Logic section (flip-flop conversions, state reduction and counter design are repeat marks); every number you print must be in pins-dld6.txt or derivable from it in one step. Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The reference extract (docs/research/dld-ch06-wip/mano-ch6-ref.txt, Mano ch.6) and pins-dld6.txt informed the arcs; never copy Mano's sentences, tables-as-formatted, or exercises. Where a classic construction exists (the SR latch, the characteristic tables, the JK race-around), compose OUR OWN derivation path with OUR OWN pinned numbers, tables and captions. Mano's exact worked examples are NOT reused as prose — our own flagships are pinned in pins-dld6.txt and DIFFER (ours: the 8-route conversion census; the double-1 detector DA=xB, DB=x, y=xB; the XOR machine JA=KA=x, JB=KB=A; the 6→4 reduction p0..p5 with the flip-flop actually saved; the pricing table 15/10/13; the reflected-Gray 6-state counter J2=Q1Q0, K2=Q1′Q0′, J1=Q0, K1=Q1Q0′, J0=Q2′, K0=Q2Q1 with 010→001 and 101→111; the D-route trio D2=Q2Q1+Q2Q0+Q1Q0, D1=Q0, D0=Q1′Q0+Q2′Q1+Q2′Q0′; the 4-bit T law TAk = product of all lower bits). Never fabricate a datasheet number.

## Self-gate before reporting (RUN 23 discipline — the clean-sweep law)
Before you report done: read your part file(s) once more and check by hand: (1) no HTML entities in any RichText text field; (2) every `$...$` has its closing `$`; (3) quiz block has exactly 5 items × 5 options, `answer` indexes equal your spec's pinned tuple in order; (4) SVGs: every `<text>` coordinate sits inside the viewBox with >= 8 px margin, no two labels share a box, halo on any text over shapes; (5) word count >= 7,300 across the three files (your part's share per your prompt — if you own one part, your share is the part of the arc assigned); (6) primes are `'` inside math only; (7) NO `^` outside `$...$` math (KaTeX superscripts only). The orchestrator will re-run all of these by machine — a seat that fails its self-gate is re-authored.

## Report back
Return: the file path(s) + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
