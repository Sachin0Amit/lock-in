# COMMON SPEC — algorithms ch.3 swarm  (CS RUN 68). Every seat agent reads THIS plus its own spec-alg3X.md plus pins-alg3.txt (docs/research/algo-ch03-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 68 whole-chapter swarm for **algorithms** (the CS shelf's book #6; ch.3 'Divide and Conquer' — ch.2 is shipped: its RAM model, asymptotic notation, growth census and halving quartet ⌊lg n⌋+1 are BANKED ground you build on; pins_alg3.py carries them). You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/algo-ch03-wip/part-alg3X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports; ABSOLUTE COORDINATES ONLY — never nest `<g transform>` groups, getBBox() reads local frames and the DOM audit false-positives) + the FIRST third of the lesson blocks
- `docs/research/algo-ch03-wip/part-alg3X-b.ts` — the MIDDLE third
- `docs/research/algo-ch03-wip/part-alg3X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `3X` with your seat suffix (31, 32, 33, 34). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks31a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks31a`, b→`blocks31b`, c→`blocks31c`; the orchestrator concatenates the three arrays into the lesson object — you do NOT write the lesson object header.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title, statement, steps: [{ label, formula?, explanation }], result }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence)
- `{ kind: 'figure', caption: string, svg: alg3XNameSvg() }` — caption one to three accurate lines
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }`
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned index; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?, figures? }] }] }` — 13 questions across 3 sets (4/5/4); solutions are worked step chains; every number in a solution must match pins_alg3.py
- `{ kind: 'formula', name, latex, note? }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — pseudocode where procedure matters

## The design-system SVG law (absolute)
- Pure computed SVG strings inside the builder function; viewBox with ≥ 8 px margin; **THE DLD SLATE PALETTE** (eleven hexes only: `#1e293b #334155 #64748b #94a3b8 #e2e8f0 #2563eb #059669 #7c3aed #d97706 #dc2626 #ffffff`)
- **ABSOLUTE COORDINATES ONLY** — no nested `<g transform>` groups (the getBBox local-frame law: the DOM audit reads local frames inside transforms and false-positives)
- Thin-line law: stroke-width 1.0-2.0 typical, never above 2.5; translucent area fills 10-20% opacity
- NO text overlap; labels with real coordinates checked mentally; shorten rather than collide; nothing clipped at the viewBox edge; `paint-order="stroke"` white halo when text sits over shapes
- Dark-mode safe; XML-escape bare `<` and `&` inside SVG text as `&lt;` `&amp;`; font-size 11-13 for labels
- Every figure references real values from YOUR lesson (the recursion tree's 80, the strip census, the seven products) — never decoration; 2-3 body figures per content seat + 2-3 SOLUTION figures where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields use REAL Unicode (— · → … × ⊕ Σ), never HTML entities; entities ONLY inside SVG builder strings. NEVER a bare `$` in RichText prose. The apostrophe `'` inside `$...$` is KaTeX and fine.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions, objectives, concepts). Powers render as true Unicode superscripts (2⁴, 2¹⁰) or `$...$` KaTeX in RichText. Carets live ONLY inside `$...$`, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-CLRS honesty: paragraphs of 3-6 sentences; each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect BACK to ch.1-2's banked witnesses (the shelf hunt, the witness register [47, 33, 91, 28, 55, 12], the halving quartet 5/10/20/30, the census rows, the Θ machinery) and forward (ch.4's sorting census rides the recurrence verdicts). The GATE CSE + UGC NET lines are live (the master method, recursion trees, binary search are repeat marks with direct answers). Every number you print must be in pins_alg3.py or derivable from it in one step. OUR OWN registers, point sets and matrices REPLACE the books' examples — never print CLRS's own stock prices or their 2×2 matrices. Illustrations numbered per lesson. Word floor: **7,300 words** per seat (build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN. The banked extracts (clrs3e-ch4-ref.txt — ch.4 divide-and-conquer incl. the maximum subarray, Strassen, the substitution/recursion-tree/master methods; clrs3e-ch34-ref.txt — the closest pair) are the REAL BOOK references: read them, absorb their arcs, verify every factual claim against them, but never copy their sentences, figures, tables-as-formatted or exercises. Where a classic structure exists (the recursion tree, the master theorem's three cases, the δ-strip), compose OUR OWN diagram from the pin table.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written + figure count + word estimate.
