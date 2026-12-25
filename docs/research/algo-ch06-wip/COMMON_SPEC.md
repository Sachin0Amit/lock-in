# COMMON SPEC — algorithms ch.6 'Graph Algorithms' (CS RUN 75)

READ THIS FILE FIRST, then your seat spec (`spec-alg601.md` / `spec-alg602.md` /
`spec-alg603.md` / `spec-alg604.md`). You are ONE authoring agent for the
LockIn Library. Your spec is your full contract; this file carries the shared
laws. Everything you write is TypeScript data for the platform's lesson reader.

## Your three output files (staged, written in order, one Write each)

- `docs/research/algo-ch06-wip/part-alg6X-a.ts` → `export const blocks6Xa: Block[]`
- `docs/research/algo-ch06-wip/part-alg6X-b.ts` → `export const blocks6Xb: Block[]`
- `docs/research/algo-ch06-wip/part-alg6X-c.ts` → `export const blocks6Xc: Block[]`
(X = your seat number: 1..4.)

- First line of EVERY part file, exactly:
  `import type { Block } from '../../../src/data/library/types'`
- NEVER import anything else. Never export builders (module-private functions).
- Write part-a FIRST to disk, then part-b, then part-c (staged-seats law) —
  each stage lands as its own file so partial work survives.

## The library's Block union (what each part carries)

- `para` — body prose; inline math in `$...$` pairs; `**bold**`, `*italic*`.
  TS string escapes: a LaTeX backslash is written `\\lg` in the source.
- `heading` — section heading, Title Case (reader uppercases it).
- `callout` — `{ kind: 'callout', tone, title, text }`; tone EXACTLY one of
  `'key' | 'warning' | 'note' | 'honesty' | 'definition' | 'theorem' | 'historical' | 'exam'`.
- `terms` — `{ kind: 'terms', items: [{ term, def }] }`, 4-6 terms per lesson.
- `equation` — `{ kind: 'equation', latex, note }` — latex field is BARE LaTeX,
  NO `$` wrappers, never `\text{...}` with prose inside except where the spec
  says; note carries the "where..." prose.
- `derivation` — `{ kind: 'derivation', title, steps: [string] }` — one move per
  step, words + `$math$` mixed, connective-led (Now, / So, / Hence / Thus...).
- `example` — `{ kind: 'example', title, steps: [string], answer }` — the worked
  Illustration; title is a crisp problem statement; steps = the Cengage solution
  chain (first step states the setup, one move per step, final step "Hence ...");
  answer is the terminal result.
- `figure` — `{ kind: 'figure', caption, svg }` where svg comes from a builder
  function call (see SVG law). Caption teaches, 1-2 sentences.
- `table` — `{ kind: 'table', head: [...], rows: [[...]] }`.
- `list` — `{ kind: 'list', items: [...] }`; `marker: 'roman'` for the
  (i)(ii)(iii) example runs.
- `formula` — `{ kind: 'formula', name, latex, note }` — bare LaTeX, lands on
  the auto formula sheet. Use for EVERY must-recall formula.
- `quiz` — `{ kind: 'quiz', items: [{ q, options: [5 strings], answer: index,
  explain }] }` — EXACTLY 5 items, EXACTLY 5 options each, explain >= 60 chars
  saying WHY the right option wins and what each wrong option confuses. The
  answer indices MUST match your seat's pinned key EXACTLY.
- `exercises` — `{ kind: 'exercises', sets: [{ level: 'L1'|'L2'|'L3',
  questions: [{ q, solution: [strings], answer, figures?: [{caption, svg}] }] }] }`
  — 12 questions total across three sets 4/4/4. Every solution 3-5 steps, each
  a full sentence; every numeric claim from the pinned register; at least 2
  questions carry SOLUTION figures (svg from your builders).

## Word floor

7,000 counted words ACROSS YOUR THREE PARTS (counted words exclude SVG markup
and math). Write full paragraphs, 3-6 sentences each; never one-line filler;
never "In this lesson we..." throat-clearing; no streak/gamification language.

## The SVG law (absolute)

- Builder functions: module-private `function alg6X<Name>Svg(): string` in the
  part file that uses them (no cross-part imports — if two parts need the same
  builder, each carries its own verbatim copy).
- DLD slate palette ONLY: `#1e293b #334155 #64748b #94a3b8 #e2e8f0 #ffffff`
  plus accents `#2563eb` (blue), `#059669` (green), `#7c3aed` (violet),
  `#dc2626` (red-as-failure). NO other hex anywhere.
- viewBox width 860-1060, height 300-460. `font-family` ui-sans-serif via the
  svg tag. Every figure starts
  `<svg viewBox="0 0 W H" role="img" aria-label="<full-sentence reading>" font-family="ui-sans-serif, system-ui, sans-serif">`
  and ends `</svg>`.
- HARD ESCAPE LAW: every raw `<` inside `<text>` is written `&lt;` (a label
  like 'a < b' MUST be 'a &lt; b') — a raw '<' swallows the rest of the SVG.
- CARET LAW: NO `^` anywhere in SVG text or prose — powers are Unicode
  superscripts (2⁵, 10⁶, 2ⁿ, V²) or `$...$` KaTeX. XOR is ⊕, never `^`.
  (Carets are allowed ONLY in bare latex fields and algorithm code lines.)
- Layout discipline: labels never overlap lines/boxes/each other; generous
  spacing; arrows carry small arrowheads; text sizes 11-16 units; number badges
  >= 10.5 units tall on light discs with dark ink.
- Diagrams must be TRUE TO THE PINNED REGISTER: the graphs you draw are the
  witness graphs with the pinned vertices/edges/weights/distances — never
  invent a layout that contradicts the numbers.

## Hard laws (all binding)

- STUDY-NEVER-REPRODUCE: the registers are OUR OWN engine output; never quote
  book prose. You may TEACH the standard ideas (BFS queue discipline, the cut
  property, Dijkstra's greedy step) in our own words.
- Copy pinned numbers EXACTLY — never round differently, never "approximately"
  where the register gives exact digits.
- No `$` wrappers in equation/formula latex fields. Raw '<' escaped in SVG text.
  No '^' outside latex/code.
- BARE LaTeX in latex fields: e.g. `latex: '\\lg(n+1)'` renders display math.
  Inline prose math uses `$...$` inside para/step strings.
- File paths EXACT as given. No other files. Return as your final message:
  the three file paths + one-line summaries of the sections each part carries
  + the word count you estimate per part.
- The chapter continuity arc (read your seat spec for where you sit): ch.1-5
  taught the algorithm idea, the growth census, divide-and-conquer, sorting,
  and searching-structures. This chapter is THE GRAPH BLOCK. The Data
  Structures sibling book owns graph STORAGE and representation craft (its
  maintenance-map witness walks V + E = 19 touches); THIS book prices the
  ALGORITHMS on graphs — cross-reference it by name once, never re-teach
  storage.
