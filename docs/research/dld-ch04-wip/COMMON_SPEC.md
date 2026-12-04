# COMMON SPEC — DLD ch.4 swarm (CS RUN 24). Every seat agent reads THIS plus its own spec-dld4X.md plus pins-dld4.txt (docs/research/dld-ch04-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 24 whole-chapter swarm for **digital-logic-design**, chapter 4 'Combinational Design' (the CS shelf's book #2; ch.1 'Binary Systems', ch.2 'Boolean Algebra and Logic Gates' AND ch.3 'Simplification of Boolean Functions' are COMPLETE and shipped — you continue from them). The owner has RELEASED the 2026-12-04 hold: this run resumes the DLD book at ch.4, whole-chapter. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/dld-ch04-wip/part-dld4X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/dld-ch04-wip/part-dld4X-b.ts` — the MIDDLE third
- `docs/research/dld-ch04-wip/part-dld4X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `4X` with your seat suffix (41, 42, 43, 44, 45, 4R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks41a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks41a`, b→`blocks41b`, c→`blocks41c`; the orchestrator concatenates `[...blocks41a, ...blocks41b, ...blocks41c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText: math inside `$...$`, clause-wise short clauses
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: dld41NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets; solutions are worked step chains (Take/So,/Now,/Check/Hence); every number in a solution must match the pin table
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function: `function dld41NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; house palette: background transparent, ink `#1e293b`, muted `#64748b`, accent `#2563eb`, accent2 `#7c3aed`, success `#059669`, warn `#d97706`, danger `#dc2626`, fills 10-20% opacity versions; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14 for labels
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area-bands exempt
- NO text overlap: place labels with real coordinates you check mentally against the box; shorten labels rather than collide; nothing clipped at the viewBox edge; add `paint-order="stroke"` white halo (`stroke="#ffffff" stroke-width="3"` on the text) when text sits over a shape
- Dark-mode safe: no white backgrounds, no `#000`-only text (use the ink `#1e293b` / muted palette)
- XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;` (entities allowed ONLY inside SVG builder strings — see the entity law below)
- Every figure references real values from YOUR lesson (truth-table columns, gate networks, register traces, code tables from the pins) — never decoration-only; 2-3 body figures per content seat (4R: 2), plus 2-3 SOLUTION figures (in `figures:` of exercise questions) where a diagram genuinely aids THAT solution (adder cell panels, borrow cascades, Booth register tables, converter truth-table grids, NAND/NOR transformation panels, parity trees)

## The entity law (RUN 18 defect class — absolute)
Text fields that render through RichText (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) MUST use REAL Unicode characters — the em dash `—`, the middle dot `·`, the prime `'`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, the circle-plus `⊕`, Σ, Π — NEVER HTML entities like `&#8212;` or `&#39;` (they display literally to the reader). The apostrophe-as-prime `'` inside `$...$` math is KaTeX and renders fine. HTML entities are permitted ONLY inside SVG builder strings (XML escapes `&lt;` `&amp;` etc.).

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back to ch.1 (1.3's complement method, 1.5's parity and Hamming, 1.6's BCD, excess-3 and Gray codes), ch.2 (2.3's minterms and Σ/Π lists, 2.4's NAND/NOR universality and the 4-NAND XOR) and ch.3 (3.1/3.2's map readings, 3.3's TWO-LEVEL NAND/NOR law — your multilevel work goes BEYOND it, say so explicitly, 3.4's don't-cares on the BCD codes and the tabulation method), and forward to ch.5 (the MSI blocks: decoders, multiplexers, ROM/PLA), Computer Organization and Architecture, the GATE exam's Digital Logic section (combinational design and arithmetic are the most-asked GATE circuit skills); every number you print must be in pins-dld4.txt or derivable from it in one step (say "log2" style one-step derivations are fine, the engine pins the exact value). Illustrations are numbered per lesson: "Illustration 1.", "Illustration 2."... Word floor: **7,300 words** per seat (the engine floor is 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, examples, figures, quiz items, exercises. The reference extracts (docs/research/dld-ch04-wip/mano-ch4-ref.txt, mano-ch8-arith-ref.txt, stallings-ch11-arith-ref.txt, nptel-comb-ref.txt) informed the arcs; never copy their sentences, tables-as-formatted, or exercises. Where a classic construction exists (the half adder, the Booth rule, the BCD-to-excess-3 converter), compose OUR OWN derivation path with OUR OWN pinned numbers, tables and captions. Mano's exact worked functions (his analysis example, his F = A(B + CD) + BC′ NAND transformation, his 7-by-3 Booth demonstration) are NOT reused — our own flagship functions are pinned in pins-dld4.txt and DIFFER. Never fabricate a datasheet number.

## Self-gate before reporting (RUN 23 discipline — the clean-sweep law)
Before you report done: read your three part files once more and check by hand: (1) no HTML entities in any RichText text field; (2) every `$...$` has its closing `$`; (3) quiz block has exactly 5 items × 5 options, `answer` indexes equal your spec's pinned tuple in order; (4) SVGs: every `<text>` coordinate sits inside the viewBox with >= 8 px margin, no two labels share a box, halo on any text over shapes; (5) word count >= 7,300 across the three files (count prose words in text fields, illustrations and exercises included); (6) primes are `'` inside math only. The orchestrator will re-run all of these by machine — a seat that fails its self-gate is re-authored.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
