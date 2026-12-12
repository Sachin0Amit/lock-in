# COMMON SPEC — Java ch.4 swarm (CS RUN 49). Every seat agent reads THIS plus its own spec-jav4X.md plus pins-jav4.txt (docs/research/jav-ch04-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 47 whole-chapter swarm for **java-programming** (the CS shelf's book #18; ch.1-3 are COMPLETE and shipped — 14 lessons; THIS IS THE FOURTH CHAPTER: 'Inheritance, Interfaces, Generics', a FOUR-seat chapter: three content lessons plus the Unit 4 review). The owner directive paused DBMS (2 of 10) and opened this lane: author the Java book COMPLETE. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/jav-ch04-wip/part-jav4X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/jav-ch04-wip/part-jav4X-b.ts` — the MIDDLE third
- `docs/research/jav-ch04-wip/part-jav4X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `2X` with your seat suffix (41, 42, 43, 4R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks41a: Block[] = [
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
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 4.R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-jav4.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — Java code lives here (declarations, statements, loops, methods) as `code:` lines

## The Java-source law (this book's specificity)
Java code renders in `algorithm` `code:` lines (plain text, no `$`) and program OUTPUT as `table` blocks or example steps — never as screenshots-in-prose. Angle-bracket generics (`List<String>`) appear in `code:` lines and SVG strings (escaped `&lt;` there) ONLY — in RichText prose write generics in words ("a List of Booking"). Keywords in prose render plain lowercase (int, boolean, while, switch); class names keep their case (String, Integer, StringBuilder). Strings inside code use double quotes (`"Kalsubai"`) — prefer the single-quote TS delimiter for code-carrying lines. NO raw `$` glyph anywhere in rendered text (not in prose, not in SVG text, not in code lines): shell prompts render as `>` if a terminal panel is drawn; jshell result lines render without the `$1` scratch-var name (the note may describe it in words). KaTeX math stays in `$...$` only where real math appears (the mean $304.0$, $2^{31} - 1$).

## The design-system SVG law (absolute — the DLD slate palette, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function jav21NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the two-worlds panel, the wraparound circle, the loop censuses, the string-pool plate, the immutable-chain, the array memory map, the 2D trip grid, the search probes, the sort passes, the recursion stack).
- 2-3 body figures per content seat (4.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE TYPE MACHINERY CHAPTER: the roster grows its first subtype (Guide extends Member — the constructor chain traced through super, dynamic dispatch, the abstract Trip with DayTrip and Expedition), the contracts (interfaces, default methods, the diamond of defaults resolved, sealed permits), and generics with the type-erasure honesty (the compiler checks, the JVM forgets). The standing worlds carried forward + the NEW subtype census: Guide extends Member (the two tier-G members Asha and Esha; the constructor chain Guide(...) calling super(..., 'G', ...) FIRST; the Guide discount 20 percent giving 1,920 on both; the dispatch verdict — Member m = new Guide(...); m.annualFee() runs the Guide override); the abstract Trip (DayTrip cost = fee x seats: Kalsubai 500 x 12 = 6,000; Expedition cost = fee x seats + the 2,500 base: Harishchandragad 450 x 10 + 2,500 = 7,000); the interfaces (Permitted with canLead(), Refundable with the default refundPercent: days 8 giving 100, days 3 giving 50; the diamond of defaults; the functional census of one abstract method; sealed permits Guide, Trekker; MAX_SEATS = 24); the generics (an ArrayList of Trail with 3 elements, an ArrayList of Member with 5, THE ERASURE VERDICT — at runtime both are java.util.ArrayList; the raw type with its warning; the wildcard PECS census; the generic method; the heap pollution). The standing cross-references: Object-Oriented Programming owns the OO CONCEPTS (inheritance, polymorphism, interfaces as ideas — cross-referenced, never duplicated; this chapter owns the JAVA of them); ch.1's single-inheritance-with-interfaces bet is CASHED here; ch.3's constructor census and equals craft ride every walk; ch.6's collections receive the generics ground. The OCA/OCP registers are the exam lens (the constructor-order predict-the-output with super, the override-vs-overload recognition, the default-method diamond, the erasure trivia are standing exams; the AP CS A inheritance units ride here). Every number you print must be in pins-jav2.txt or derivable from it in one step. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, programs, outputs, figures, quiz items, exercises. The ground (Horstmann Core Java 12e vol 1 ch.5 'Inheritance' = docs/research/jav-src/cj12e-v1-ch5.txt + ch.6 'Interfaces, Lambda Expressions, and Inner Classes' = cj12e-v1-ch6.txt + ch.8 'Generic Programming' = cj12e-v1-ch8.txt; Bloch Effective Java 3e ch.4-5 = docs/research/jav-src/ej3e-full.txt; Eckel's polymorphism WHY pole = tij4e-full.txt ch.8-9) is the REAL BOOK — read your seat's ground, absorb its arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a version number, a release date or an API not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
