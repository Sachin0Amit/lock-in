# COMMON SPEC — Java ch.7 swarm (CS RUN 52). Every seat agent reads THIS plus its own spec-jav7X.md plus pins-jav7.txt (docs/research/jav-ch07-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 52 whole-chapter swarm for **java-programming** (the CS shelf's book #18; ch.1-5 are COMPLETE and shipped — 22 lessons; THIS IS THE SIXTH CHAPTER: 'The Collections and Streams', a FOUR-seat chapter: three content lessons plus the Unit 5 review). The owner directive paused DBMS (2 of 10) and opened this lane: author the Java book COMPLETE. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/jav-ch07-wip/part-jav7X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/jav-ch07-wip/part-jav7X-b.ts` — the MIDDLE third
- `docs/research/jav-ch07-wip/part-jav7X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `5X` with your seat suffix (71, 72, 73, 74, 7R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks71a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks71a`, b→`blocks51b`, c→`blocks51c` (seat 52 → blocks52a/b/c, 53 likewise; seat 5R → blocks5Ra/b/c); the orchestrator concatenates `[...blocks71a, ...blocks51b, ...blocks51c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }` — the note renders RichText; KaTeX commands carry DOUBLE backslashes in the TS source (`\\times`, `\\le`)
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: jav71NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — program OUTPUT, the refund ledgers and the IO door census live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 5.R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-jav7.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — Java code lives here (declarations, statements, try blocks, method headers) as `code:` lines

## The Java-source law (this book's specificity)
Java code renders in `algorithm` `code:` lines (plain text, no `$`) and program OUTPUT as `table` blocks or example steps — never as screenshots-in-prose. Angle-bracket generics (`List<String>`) appear in `code:` lines and SVG strings (escaped `&lt;` there) ONLY — in RichText prose write generics in words ("a List of Member"). Keywords in prose render plain lowercase (try, catch, finally, throw, throws); class names keep their case (Exception, RuntimeException, Scanner). Strings inside code use double quotes (`"roster.txt"`) — prefer the single-quote TS delimiter for code-carrying lines. NO raw `$` glyph anywhere in rendered text (not in prose, not in SVG text, not in code lines, not in quiz fields): shell prompts render as `>` if a terminal panel is drawn. The printf format specifiers render as `%,d` / `%n` INSIDE code lines only. KaTeX math stays in `$...$` only where real math appears (the mean $2{,}080$, the refund arithmetic $500 \times 50/100 = 250$).

## The design-system SVG law (absolute — the DLD slate palette, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function jav71NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the exception tree, the refund ladder, the close-order stack, the IO door census, the roster file plate, the wiring read).
- 2-3 body figures per content seat (5.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## The escape law (RUN 49’s lesson, absolute)
Inside every TS string literal the backslash must be DOUBLED (`\\times`, `\\le`, `\\end{cases}`) — a single backslash before a letter is eaten at TS parse time (`\t` becomes a TAB, `\e` vanishes) and the scan fails the file. Doubles everywhere in code AND prose strings.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE CONCURRENCY CHAPTER: the atomicity/visibility lesson priced on a broken counter (two registration desks sharing one sign-up counter — the lost-update walk, the silent wrong number), the memory model's happens-before contract (the five rules, the data race defined, the improperly published half-built object), immutability as the design escape (the recipe, the four safe-publication doors, the this-escape), and the executor craft (tasks not threads, the Futures, the deadlock warning, the concurrent collections census). The standing worlds carried forward + the NEW pinned walks: TWO registration desks (threads) sharing ONE sign-up counter — each desk stamps 1,000 sign-ups, the honest total 2,000, the broken counter++ observes FEWER (varying run to run — that variance IS the lesson); the atomicity census (counter++ is THREE operations: read, add, write); THE TINY LOST-UPDATE WALK: both desks read 41, both write 42, one of the two sign-ups lost (the honest 43 never arrives); the synchronized fix (the intrinsic lock, one lock per object, the serialised total 2,000 exact); the CAS door (AtomicLong / compare-and-swap, 2,000 exact without a lock); the volatile verdict (visibility and ordering yes, atomicity never — volatile counter++ still breaks); the stop-flag walk (the un-seen false looping forever); the happens-before census (program order, unlock→lock, volatile write→read, start, join); the data race defined (two conflicting accesses unordered by happens-before); the half-built improperly published object; the final-field guarantee; the immutability recipe (no setters / all fields final / class final / defensive copies); the four safe-publication doors (static initializer, volatile field, final field, lock-guarded); the this-escape; the three treatments (confine, guard, remove); the executor craft (tasks not threads, the pool of 2, the Futures carrying the Kalsubai DayTrip 6,000 and the Harishchandragad Expedition 7,000 to the 13,000 merge, the shutdown discipline); the deadlock warning (opposite lock orders); the concurrent census (ConcurrentHashMap with putIfAbsent, CopyOnWriteArrayList, BlockingQueue); the virtual-thread doorstep (Java 21). The standing cross-references: Operating Systems owns the SCHEDULING theory (the queue, the quantum, the dispatch — cross-referenced, never duplicated; this chapter owns the JAVA memory contract and craft); ch.1’s platform bets cashed (the threads exist because the JVM is a platform); 3.3’s records cashed as the immutable carriers; 4.2’s Runnable cashed as the one-abstract-method task contract; 6.1’s fail-fast cashed against the concurrent collections; 6.2’s laziness echoed in CompletableFuture; ch.8 receives the effective-craft doorstep. The OCA/OCP registers are the exam lens (the happens-before rule recognition, the data-race identification, the volatile-versus-synchronized distinction, the executor lifecycle questions are standing OCP exams). Every number you print must be in pins-jav7.txt or derivable from it in one step. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, programs, outputs, figures, quiz items, exercises. The ground (Horstmann Core Java 12e vol 1 ch.12 'Concurrency' = docs/research/jav-src/cj12e-v1-ch12.txt; Goetz et al. Java Concurrency in Practice = docs/research/jav-src/jcip-full.txt; Bloch Effective Java 3e items 17 + 78 = docs/research/jav-src/ej3e-full.txt) is the REAL BOOK — read your seat's ground, absorb its arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a version number, a release date or an API not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
