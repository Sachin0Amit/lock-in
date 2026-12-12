# COMMON SPEC — Java ch.1 swarm (CS RUN 46). Every seat agent reads THIS plus its own spec-jav1X.md plus pins-jav1.txt (docs/research/jav-ch01-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 46 whole-chapter swarm for **java-programming** (the CS shelf's book #18; ALL chapters are planned — THIS IS THE BOOK'S FIRST CHAPTER: 'The Java Idea', a FOUR-seat chapter: three content lessons plus the Unit 1 review). The DBMS book is PAUSED per the owner directive (it stands 2 of 10 chapters, ch.3 banked for its next fire); this lane now serves the owner's directive: author the Java book COMPLETE, chapter by chapter, push each close. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/jav-ch01-wip/part-jav1X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/jav-ch01-wip/part-jav1X-b.ts` — the MIDDLE third
- `docs/research/jav-ch01-wip/part-jav1X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `1X` with your seat suffix (11, 12, 13, 1R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks11a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks11a`, b→`blocks11b`, c→`blocks11c` (seat 12 → blocks12a/b/c, 13 likewise; seat 1R → blocks1Ra/b/c); the orchestrator concatenates `[...blocks11a, ...blocks11b, ...blocks11c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }`
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: jav11NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — program OUTPUT and tool censuses live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 1.R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-jav1.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — Java code lives here (the source file, the commands, the REPL session) as `code:` lines

## The Java-source law (this book's specificity)
Java code (types, statements, commands, REPL walks) renders in `algorithm` `code:` lines (plain text, no `$`) and program OUTPUT as `table` blocks or example steps — never as screenshots-in-prose. Angle-bracket generics (`List<String>`) appear in `code:` lines and SVG strings (escaped `&lt;` there) ONLY — in RichText prose write generics in words ("a List of Booking" / "an ArrayList of String"). Keywords in prose render plain lowercase (public, static, void); class names keep their case (WelcomeStc, String). Strings inside code use double quotes (`"kalsubai"`) — prefer the single-quote TS delimiter for code-carrying lines and escape apostrophes in prose as the curly `’`. NEVER a bare `$` in RichText prose — KaTeX math stays in `$...$` only where real math appears.

## The design-system SVG law (absolute — the DLD slate palette, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function jav11NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the compile-run pipeline, the three machines one banner, the bets ledger, the buzzword census, the toolchain bench, the bytecode stack walk).
- 2-3 body figures per content seat (1.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE PLATFORM CHAPTER: what the JVM promises, what the language's design bets bought and cost, and the first program through the real toolchain. OUR OWN trek-club world (the Sahyadri Trek Club: Asha, Bala, Chetan, Divya, Esha; the trails Kalsubai 1,646 m, Harishchandragad 1,422 m, Rajgad 1,318 m; the club year 2026) REPLACES the book's university examples — every program walks club data. The standing cross-references: Operating Systems owns the scheduling/memory theory the JVM exercises (cross-referenced, never duplicated); Object-Oriented Programming owns the OO concepts (this book owns the LANGUAGE — ch.3 onward implements them); the DLD book's two-worlds honesty echoes at primitives (ch.2); the AP CS A unit census + the OCA/OCP certification registers are the exam lens (call out where your seat serves them: predict-the-output starts ch.2, find-the-bug at equality/concurrency). Every number you print must be in pins-jav1.txt or derivable from it in one step. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, programs, outputs, figures, quiz items, exercises. The four Drive extracts (Horstmann Core Java 12e vol 1 ch.1-2 = cj12e-v1-ch1/ch2.txt; Bloch Effective Java 3e; Goetz JCiP; Eckel Thinking in Java 4e — all in docs/research/jav-src/) are the REAL BOOKS — read your seat's ground, absorb their arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. The class-file magic number (0xCAFEBABE, 4 bytes, JVM spec §4.1) and the release-cadence/LTS line are web-register facts pinned in the engine. Never fabricate a version number, a release date or a CVE not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
