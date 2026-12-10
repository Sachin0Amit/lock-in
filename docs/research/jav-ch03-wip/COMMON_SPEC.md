# COMMON SPEC — Java ch.3 swarm (CS RUN 48). Every seat agent reads THIS plus its own spec-jav3X.md plus pins-jav3.txt (docs/research/jav-ch03-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 47 whole-chapter swarm for **java-programming** (the CS shelf's book #18; ch.1 and ch.2 are COMPLETE and shipped — 10 lessons; THIS IS THE THIRD CHAPTER: 'Objects and Classes', a FOUR-seat chapter: three content lessons plus the Unit 3 review). The owner directive paused DBMS (2 of 10) and opened this lane: author the Java book COMPLETE. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/jav-ch03-wip/part-jav3X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/jav-ch03-wip/part-jav3X-b.ts` — the MIDDLE third
- `docs/research/jav-ch03-wip/part-jav3X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (31, 32, 33, 3R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks31a: Block[] = [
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
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 3.R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-jav3.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — Java code lives here (declarations, statements, loops, methods) as `code:` lines

## The Java-source law (this book's specificity)
Java code renders in `algorithm` `code:` lines (plain text, no `$`) and program OUTPUT as `table` blocks or example steps — never as screenshots-in-prose. Angle-bracket generics (`List<String>`) appear in `code:` lines and SVG strings (escaped `&lt;` there) ONLY — in RichText prose write generics in words ("a List of Booking"). Keywords in prose render plain lowercase (int, boolean, while, switch); class names keep their case (String, Integer, StringBuilder). Strings inside code use double quotes (`"Kalsubai"`) — prefer the single-quote TS delimiter for code-carrying lines. NO raw `$` glyph anywhere in rendered text (not in prose, not in SVG text, not in code lines): shell prompts render as `>` if a terminal panel is drawn; jshell result lines render without the `$1` scratch-var name (the note may describe it in words). KaTeX math stays in `$...$` only where real math appears (the mean $304.0$, $2^{31} - 1$).

## The design-system SVG law (absolute — the DLD slate palette, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function jav21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the two-worlds panel, the wraparound circle, the loop censuses, the string-pool plate, the immutable-chain, the array memory map, the 2D trip grid, the search probes, the sort passes, the recursion stack).
- 2-3 body figures per content seat (3.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE OBJECTS CHAPTER: the roster becomes classes (Member with 6 fields, Trail with 3), the constructor census, equals and hashCode PROVED inseparable on the HashSet, records as the honest data carrier, and the package census. The standing worlds carried forward: the roster table (Asha 34 Pune G 2,400 412 · Bala 28 Nashik T 1,800 265 · Chetan 41 Pune M 2,000 388 · Divya 25 Delhi T 1,800 154 · Esha 31 Delhi G 2,400 301; fees sum 10,400), the trails (Kalsubai 1,646 m fee 500, Harishchandragad 1,422 m fee 450, Rajgad 1,318 m fee 400), the NEW class census (Member with fields name/age/city/tier/fee/km; Trail with name/altitude/fee; the record Trail), the 3-constructor census, the static counter reaching 5, the HashSet proof (1 entry WITH hashCode overridden, 2 without), the record census (6 generated artifacts, the compact constructor), and the package/JAR/javadoc walks (package stc.roster). The standing cross-references: Object-Oriented Programming owns the OO CONCEPTS (class, object, encapsulation as an idea — cross-referenced, never duplicated; this chapter owns the JAVA of them); ch.2's two worlds echo at every reference field; the DBMS book's key/identity craft (ch.2.4) parallels equals/hashCode (cross-referenced); ch.1's platform census rides the package/JAR/toolchain walks. The OCA/OCP registers are the exam lens (the equals/hashCode contract questions, the constructor-order predict-the-output, the record trivia are standing exams; the AP CS A Class-and-Object units ride here). Every number you print must be in pins-jav2.txt or derivable from it in one step. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, programs, outputs, figures, quiz items, exercises. The ground (Horstmann Core Java 12e vol 1 ch.4 'Objects and Classes' = docs/research/jav-src/cj12e-v1-ch4.txt; Bloch Effective Java 3e items 1-10 = docs/research/jav-src/ej3e-full.txt; Eckel's initialization WHY pole = docs/research/jav-src/tij4e-full.txt ch.5) is the REAL BOOK — read your seat's ground, absorb its arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a version number, a release date or an API not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
