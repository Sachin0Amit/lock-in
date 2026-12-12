# COMMON SPEC — Java ch.2 swarm (CS RUN 47). Every seat agent reads THIS plus its own spec-jav2X.md plus pins-jav2.txt (docs/research/jav-ch02-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 47 whole-chapter swarm for **java-programming** (the CS shelf's book #18; ch.1 'The Java Idea' is COMPLETE and shipped — 4 lessons; THIS IS THE SECOND CHAPTER: 'The Fundamental Structures', a SIX-seat chapter: five content lessons plus the Unit 2 review). The owner directive paused DBMS (2 of 10) and opened this lane: author the Java book COMPLETE. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/jav-ch02-wip/part-jav2X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/jav-ch02-wip/part-jav2X-b.ts` — the MIDDLE third
- `docs/research/jav-ch02-wip/part-jav2X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (21, 22, 23, 24, 25, 2R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks21a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks21a`, b→`blocks21b`, c→`blocks21c` (seat 22 → blocks22a/b/c, 23..25 likewise; seat 2R → blocks2Ra/b/c); the orchestrator concatenates `[...blocks21a, ...blocks21b, ...blocks21c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: jav21NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — program OUTPUT, the roster tables and the trip matrices live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 2.R: 10+ across 3 sets spanning all five content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-jav2.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — Java code lives here (declarations, statements, loops, methods) as `code:` lines

## The Java-source law (this book's specificity)
Java code renders in `algorithm` `code:` lines (plain text, no `$`) and program OUTPUT as `table` blocks or example steps — never as screenshots-in-prose. Angle-bracket generics (`List<String>`) appear in `code:` lines and SVG strings (escaped `&lt;` there) ONLY — in RichText prose write generics in words ("a List of Booking"). Keywords in prose render plain lowercase (int, boolean, while, switch); class names keep their case (String, Integer, StringBuilder). Strings inside code use double quotes (`"Kalsubai"`) — prefer the single-quote TS delimiter for code-carrying lines. NO raw `$` glyph anywhere in rendered text (not in prose, not in SVG text, not in code lines): shell prompts render as `>` if a terminal panel is drawn; jshell result lines render without the `$1` scratch-var name (the note may describe it in words). KaTeX math stays in `$...$` only where real math appears (the mean $304.0$, $2^{31} - 1$).

## The design-system SVG law (absolute — the DLD slate palette, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function jav21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the two-worlds panel, the wraparound circle, the loop censuses, the string-pool plate, the immutable-chain, the array memory map, the 2D trip grid, the search probes, the sort passes, the recursion stack).
- 2-3 body figures per content seat (2.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE LANGUAGE'S VOCABULARY CHAPTER: the club gets its data. The roster (Asha 34 Pune G 2,400 412 · Bala 28 Nashik T 1,800 265 · Chetan 41 Pune M 2,000 388 · Divya 25 Delhi T 1,800 154 · Esha 31 Delhi G 2,400 301) and the trails (Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m from ch.1) carry EVERY example; the km array {412, 265, 388, 154, 301} (sum 1,520, mean 304.0, max 412, min 154) and the trips matrix 3 trails × {2025, 2026} = {{7, 5}, {2, 4}, {2, 3}} (2026 = 12 the ch.1 pin, 2025 = 11, rows 12/6/5, grand 23) are the standing worlds. The standing cross-references: the DLD book's two-worlds honesty echoes at primitives/references; the Algorithms shelf owns the sorting/searching/Big-O THEORY (cross-referenced, never duplicated — this chapter owns the JAVA of the loops); Object-Oriented Programming owns the OO concepts (ch.3 implements them in Java); ch.1's platform census (the JVM, the bets) rides every forward reference. The AP CS A unit census (types, boolean logic, if/else, while/for, arrays incl. 2D, searching/sorting/recursion — the exact roster of seats 2.1-2.5) + the OCA/OCP registers are the exam lens (predict-the-output questions are THIS chapter's signature: walk them honestly). Every number you print must be in pins-jav2.txt or derivable from it in one step. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, programs, outputs, figures, quiz items, exercises. The ground (Horstmann Core Java 12e vol 1 ch.3 'Fundamental Programming Structures in Java' = docs/research/jav-src/cj12e-v1-ch3.txt; Eckel's WHY pole = docs/research/jav-src/tij4e-full.txt ch.3-4) is the REAL BOOK — read your seat's ground, absorb its arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a version number, a release date or an API not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
