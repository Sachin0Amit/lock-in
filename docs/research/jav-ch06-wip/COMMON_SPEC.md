# COMMON SPEC — Java ch.6 swarm (CS RUN 51). Every seat agent reads THIS plus its own spec-jav6X.md plus pins-jav6.txt (docs/research/jav-ch06-wip/). Nothing else.

## Mission
You are ONE authoring agent in the CS RUN 51 whole-chapter swarm for **java-programming** (the CS shelf's book #18; ch.1-5 are COMPLETE and shipped — 22 lessons; THIS IS THE SIXTH CHAPTER: 'The Collections and Streams', a FOUR-seat chapter: three content lessons plus the Unit 5 review). The owner directive paused DBMS (2 of 10) and opened this lane: author the Java book COMPLETE. You own exactly ONE lesson (your seat). Deliver it as THREE section files (one `Write` each — never one giant write; write each file the moment it is done):

- `docs/research/jav-ch06-wip/part-jav6X-a.ts` — SVG builder functions used anywhere in your lesson (self-contained, no cross-file imports) + the FIRST third of the lesson blocks
- `docs/research/jav-ch06-wip/part-jav6X-b.ts` — the MIDDLE third
- `docs/research/jav-ch06-wip/part-jav6X-c.ts` — the LAST third, ending with the quiz block and the exercises block

Replace `5X` with your seat suffix (61, 62, 63, 6R). File form (each section file):

```ts
import type { Block } from '../../../src/data/library/types'

export const blocks61a: Block[] = [
  { kind: 'heading', text: '...' },
  ...
]
```

(section suffix: a→`blocks61a`, b→`blocks51b`, c→`blocks51c` (seat 52 → blocks52a/b/c, 53 likewise; seat 5R → blocks5Ra/b/c); the orchestrator concatenates `[...blocks61a, ...blocks51b, ...blocks51c]` into the lesson object — you do NOT write the lesson object header; that is orchestrator work.)

## Block types available (verbatim TS from src/data/library/types.ts)
- `{ kind: 'para', text: string }` — plain prose; inline math in `$...$` (KaTeX); **bold** with `**...**`; *italic* with `*...*`
- `{ kind: 'heading', text: string }` — section headings (3-6 per lesson)
- `{ kind: 'callout', tone: 'insight'|'warn'|'definition'|'theorem'|'historical'|'exam', title: string, text: string }`
- `{ kind: 'terms', items: [{ term, def }] }`
- `{ kind: 'equation', latex: string, note?: string }` — the note renders RichText; KaTeX commands carry DOUBLE backslashes in the TS source (`\\times`, `\\le`)
- `{ kind: 'derivation', title: string, statement: string, steps: [{ label: string, formula?: string, explanation: string }], result: string }` — labels render PLAIN (no `$`); result renders RichText
- `{ kind: 'example', title: 'Illustration N. <task>', steps: string[], answer?: string }` — steps led by natural connectives (Take / So, / Now, / Check / Hence), math inline `$...$`
- `{ kind: 'figure', caption: string, svg: jav61NameSvg() }` — call the SVG builder function; caption is one to three accurate lines describing exactly what is drawn
- `{ kind: 'table', caption?: string, head: string[], rows: string[][] }` — program OUTPUT, the refund ledgers and the IO door census live BEST in table blocks
- `{ kind: 'list', items: string[], marker?: 'disc'|'decimal'|'roman' }`
- `{ kind: 'quiz', title: 'Check yourself', items: [{ q, options: [5 strings], answer: <pin>, explain: string }] }` — EXACTLY 5 items; 5 options each; `answer` is the pinned key index from your spec; `explain` covers why the right option is right AND why each distractor fails
- `{ kind: 'exercises', title: 'Exercises', sets: [{ level: 'L1'|'L2'|'L3', questions: [{ q, solution: string[], answer?: string, figures?: [{ caption, svg: fn() }] }] }] }` — 5-7 questions across 2-3 sets (seat 5.R: 10+ across 3 sets spanning all three content seats); solutions are worked step chains (Take/So,/Now,/Check/Hence) of at least 4 steps; every number in a solution must match pins-jav6.txt
- `{ kind: 'formula', name: string, latex: string, note?: string }`
- `{ kind: 'algorithm', title, lines: [{ code, note? }], note? }` — Java code lives here (declarations, statements, try blocks, method headers) as `code:` lines

## The Java-source law (this book's specificity)
Java code renders in `algorithm` `code:` lines (plain text, no `$`) and program OUTPUT as `table` blocks or example steps — never as screenshots-in-prose. Angle-bracket generics (`List<String>`) appear in `code:` lines and SVG strings (escaped `&lt;` there) ONLY — in RichText prose write generics in words ("a List of Member"). Keywords in prose render plain lowercase (try, catch, finally, throw, throws); class names keep their case (Exception, RuntimeException, Scanner). Strings inside code use double quotes (`"roster.txt"`) — prefer the single-quote TS delimiter for code-carrying lines. NO raw `$` glyph anywhere in rendered text (not in prose, not in SVG text, not in code lines, not in quiz fields): shell prompts render as `>` if a terminal panel is drawn. The printf format specifiers render as `%,d` / `%n` INSIDE code lines only. KaTeX math stays in `$...$` only where real math appears (the mean $2{,}080$, the refund arithmetic $500 \times 50/100 = 250$).

## The design-system SVG law (absolute — the DLD slate palette, the library-wide standard since the 2026-12-09 migration)
- Pure computed SVG strings inside the builder function: `function jav61NameSvg(): string { const ... return `<svg viewBox="0 0 W H" role="img" aria-label="...">...</svg>` }`
- viewBox with >= 8 px margin; **THE DLD SLATE FIGURE PALETTE (the 11 library-wide colors)**: ink `#1e293b`, mid-ink `#334155`, secondary `#64748b`, light `#94a3b8`, panel `#e2e8f0`, structure `#2563eb`, emerald `#059669`, accent `#7c3aed`, amber `#d97706`, warning `#dc2626`, white `#ffffff` ONLY as text inside filled bars and as the `paint-order` halo. NO other hex anywhere. The reader renders on a white plate in BOTH themes; dark-mode safe; font-family `ui-sans-serif, system-ui, sans-serif`, font-size 12-14; stroke-width 1.0-2.0; XML-escape bare `<` and `&` in SVG text; no overlap, nothing clipped; every figure references real pinned values (the exception tree, the refund ladder, the close-order stack, the IO door census, the roster file plate, the wiring read).
- 2-3 body figures per content seat (5.R: 2), plus 2-3 SOLUTION figures in `figures:` where a diagram genuinely aids THAT solution

## The entity law (absolute)
RichText fields (para, heading, callout title/text, terms def, equation note, derivation labels/result, example steps, figure captions, table cells, quiz q/options/explain, exercise q/solution/answer) use REAL Unicode — the em dash `—`, the middle dot `·`, the arrow `→`, the ellipsis `…`, the multiplication sign `×`, Σ, ⊕ — NEVER HTML entities. The apostrophe in prose is the curly `’`. Entities ONLY inside SVG builder strings.

## The superscript law (absolute)
NO caret powers in plain-rendered text (SVG text INCLUDING aria-labels, table cells, quiz fields, captions). Powers render as true Unicode superscripts (2¹⁰) or `$...$` KaTeX (`$2^{10}$`). Carets ONLY inside `$...$` spans, `latex:`/`formula:` fields and algorithm `code:` lines.

## The escape law (RUN 49’s lesson, absolute)
Inside every TS string literal the backslash must be DOUBLED (`\\times`, `\\le`, `\\end{cases}`) — a single backslash before a letter is eaten at TS parse time (`\t` becomes a TAB, `\e` vanishes) and the scan fails the file. Doubles everywhere in code AND prose strings.

## Prose bar (the house voice)
Long-form textbook prose, Cengage-meets-GEB honesty: paragraphs of 3-6 sentences, each section 2-4 paragraphs + an example/callout/figure; define every term at first use; connect back and forward — THIS IS THE LIBRARY-SPINE CHAPTER: the collections census with costs (the two-family split, the List/Set/Map censuses with their orders and their O-tables, the fail-fast discipline), the streams as declarative pipelines (the lazy census, filter/map/collect priced against the loop, the grouping walk), and the Optional honesty (the absence carried in the type system). The standing worlds carried forward + the NEW pinned walks: the collections census — the roster in an ArrayList of 5 (insertion order Asha, Bala, Chetan, Divya, Esha), the trails in a TreeMap keyed on altitude (Rajgad 1,318 → Harishchandragad 1,422 → Kalsubai 1,646, the 4,386-meter census, firstKey Rajgad, lastKey Kalsubai), the HashSet proof of 3.2 cashed (the contract the sets ride); the O-table census (ArrayList get O(1) / middle-insert O(n), LinkedList ends O(1) / get O(n), HashSet contains O(1), TreeSet/TreeMap O(log n)); the fail-fast trap (the for-each remove refused: ConcurrentModificationException; the Iterator's own remove the legal door); the streams — the lazy pipeline census (source → intermediates → terminal), the guides filter (2 of 5, fees 4,800), the whole-roster terminals (count 5, sum 10,400, mean 2,080), the grouping census (Pune 2 / Delhi 2 / Nashik 1), the ratings pipeline (mapToInt sum 21 / average 4.2); the Optional — the three factories, the findFirst walks (Asha the first guide, Divya the first Delhi member), the first tier-M Chetan, the anti-pattern census (never get blind / never a field / never a parameter), EJ item 55. The standing cross-references: ch.2’s for-each loop cashed as the iterator in disguise; ch.3’s equals/hashCode contract cashed as the sets’ and maps’ key discipline; 4.2’s functional interfaces cashed as what the pipelines consume; 4.3’s parameterized world cashed (a List of Integer, never a List of int); 5.2’s Files.lines cashed as a stream source; Data Structures owns the THEORY of the structures (cross-referenced, never duplicated — this chapter owns the JAVA of them); ch.7’s concurrency receives the concurrent-collections doorstep. The OCA/OCP registers are the exam lens (the which-collection-for-this-job recognition, the O-table questions, the fail-fast trivia, the pipeline predict-the-output, the Optional anti-pattern recognition are standing exams). Every number you print must be in pins-jav6.txt or derivable from it in one step. Illustrations numbered per lesson ("Illustration 1.", "Illustration 2."...). Word floor: **7,300 words** per seat (engine floor 7,000 — build margin). Illustrations, quiz and exercises all count.

## Discipline (the study-never-reproduce law)
Everything is OUR OWN: rosters, programs, outputs, figures, quiz items, exercises. The ground (Horstmann Core Java 12e vol 1 ch.9 'Collections' = docs/research/jav-src/cj12e-v1-ch9.txt; Bloch Effective Java 3e ch.7 items 42-48 + item 55 = docs/research/jav-src/ej3e-full.txt) is the REAL BOOK — read your seat's ground, absorb its arcs, verify every factual claim, never copy their sentences, figures, tables-as-formatted or exercises. Never fabricate a version number, a release date or an API not in the pins or the extracts.

## Report back
Return: the three file paths + one-line section summaries + the quiz keys as written (they must equal the spec's pinned tuple) + figure count + word estimate.
