# COMMON_SPEC — DBMS ch.7 'Query Processing and Optimization' (EXAM-GAP LANE RUN 64, job 555249)

Every seat MUST read this file in full, plus `GROUND.md`, before writing anything.
You are one seat of a 3-lesson whole-chapter swarm. Your deliverables:
1. `docs/research/dbms-ch07-wip/v-db7X.ts` — YOUR engine (a bun-runnable TS
   script with numbered checks that RECOMPUTE every derived number your
   lesson ships). Write it FIRST, run it GREEN (`bun run
   docs/research/dbms-ch07-wip/v-db7X.ts`), print a `TOTAL: n pass, m fail`
   line, save often. If a check fails, fix the PROSE PLAN (or the check) —
   never ship a number the engine contradicts.
2. `docs/research/dbms-ch07-wip/part-db7X.ts` — YOUR lesson as a TS part file
   exporting exactly `const lessonDb7X: Lesson` (see the shape below).

## THE BORN-ELI5 LAW (amendment 17/18 — binding, this chapter is NEW)

Every paragraph is written in ELI5 pedagogy per `docs/project/ELI5_PEDAGOGY.md`
from the FIRST draft: tiny sentences (aim <= 15 words, hard cap ~25), one idea
per sentence; home-first analogies from a child's world before the technical
name arrives; name-and-gloss at every technical term's first use (the bold
name + a one-line plain gloss right beside it); warm coach voice (direct
"you", tiny questions, steady encouragement — never baby talk); show-then-tell
(a tiny concrete scene before every formal statement). THE CENGAGE ANCHORS
STAY: every `definition` callout opens formally ("X is said to be ... if ...")
and carries, INSIDE the same callout, a second line beginning exactly
"In five-year-old words: ..." with the plain gloss; solution chains keep the
Sol./Now,/So,/Hence staircase with the terminal `answer:` line, no step
numbers. Math, figures, quiz keys, answers and pinned facts stay exact — only
the words around them simplify. Never thin: >= 6,300 counted words of body
prose per lesson (write ~7,000 raw to be safe).

## The world (pinned by pin_check_db7.py 107/107 GREEN — never invent a digit)

Read `GROUND.md` for the full number census. The short form:

- The club archive (ch.6 carried): fee 10,000 rows / 79 pages (32-B records,
  127/page, clustered on slip); member 400 rows / 4 pages (36 B, in mid order);
  film 120 rows / 2 pages; hallinfo 3 rows / 1 page; page 4096 B usable 4072 B;
  buffer pool M = 64 pages; random read 8 ms; sequential 0.041 ms/page; B+ tree
  on slip (fanout 509, height 2, lookup 2 reads); hash on mid (64 buckets,
  339 entries/page, bucket read 1); amounts: 27 multiples of 10 in [0,260],
  370 per value + 380 at 0; exactly 25 slips per member.
- NEW: cities Pune 120 / Delhi 110 / Nashik 90 / Mumbai 80; amount > 200 gives
  2,220 slips (6 x 370), selectivity 0.222.

## THE OPTIMIZER'S LESSON ARC (the chapter's spine)

The club's counter keeps asking questions. The DBMS must answer them FAST —
and it must choose HOW to answer them. Ch.7 is the choosing: what an operator
costs (7.1), how the big join is done cheapest (7.2), and how the optimizer
rewrites and prices plans to pick the winner (7.3). The spine query, priced in
7.3: "the name of every member whose season fees exceed 200" — written
`pi_mname(sigma_amount>200(fee join member))`.

## Format contract (BOOK_FORMAT essentials)

- Block types you may use: para, heading, callout (insight/warn/definition/
  theorem/historical/exam), terms, equation, derivation, example, figure
  (inline SVG string), table, list (marker 'roman' for example runs),
  quiz (5 questions), exercises (15 questions L1..L6 = 2/3/3/3/2/2 with
  steps-array solutions), formula, algorithm.
- Every exercise `solution` is a steps ARRAY (Cengage chain: first line sets
  up with "Sol. ...", one move per line, connective-led lines get the tag
  column, final `answer:` line — never "Answer:" prefix text, no step
  numbers). >= 4 of the 15 questions must be labeled "exam-style" in their
  question text (GATE CSE / UGC-NET / university DBMS paper style).
- Quiz: 5 items, `answer` = option INDEX, `explain` says why wrong options
  fail (>= 80 chars each). YOUR KEY IS PINNED — arrange the options so the
  correct answers sit at the pinned indices. Never mention "answer" in the q text.
- The result-box convention: derivation `result` math inside `$...$` with
  SHORT clauses; derivation `title`s and step `label`s render PLAIN (no $...$).
  THE DERIVATIONSTEP LAW: derived results ride the BLOCK level (derivation
  `result`), step math rides the step `formula` field (KaTeX, no $ delimiters)
  — never bury a result inside a step's formula.
- Inline math in paras/table cells: `$...$` KaTeX. TeX commands in TS string
  literals need DOUBLE backslashes (`\\rightarrow`). In SVG text: PLAIN text
  only — no $, no markup; minus is U+2212 '−'; no caret `^` (superscripts in
  plain text use Unicode superscripts like 2ⁿ, 10¹²; in math use KaTeX).
- Long inline math: split `$...$` spans into short clauses so 390px never
  overflows (the long-inline-math clause law).
- Figures: self-contained SVG strings (viewBox, `role="img"`, aria-label),
  the DLD slate palette ONLY (11 hexes below), font ui-sans-serif system-ui,
  every `<text>` carries the white halo (`stroke="#ffffff" stroke-width="3"
  paint-order="stroke"`; the ONLY exempt text is pure white fill on dark fills).
  Strokes >= 1.2. >= 4 body figures + exactly 3 solution figures (attached to
  3 distinct exercise questions via `figures: [{caption, svg}]`, 0-2 per
  question). Every figure referenced by surrounding prose; captions teach.
- Terms: 5-8 term/def pairs per lesson (feeds flashcards). concepts: 5-8
  phrases. objectives: "by the end you will..." list, >= 4 items.
- sources: exactly ['cs-db-sks7e-ch9-10', 'cs-db-gate-s9', 'cs-db-ch07-ground'].
- >= 18 paras, >= 6 headings, every heading followed by >= 2 paras; >= 4
  callouts; >= 1 terms block; >= 1 derivation with >= 3 steps; >= 2 examples
  with >= 3 steps each; >= 1 table; >= 1 roman list; >= 3 formula cards;
  >= 1 equation block.

## THE DLD SLATE PALETTE (11 hexes — the ONLY colors any figure may use)

ink #1e293b, mid #64748b, slate #334155, sep #94a3b8, panel #e2e8f0,
teal #059669, blue #2563eb, violet #7c3aed, amber #d97706, red #dc2626,
white #ffffff. NO other hex anywhere in your SVGs. The no-blue/indigo rule
does NOT apply to the CS shelf (the slate census is the CS palette — blue
#2563eb IS a member). NO retired hexes (#3f6212 #6b7a72 #b45309 #9a6b2f etc.).

## Hard floors (the verifier enforces)

- >= 6,300 counted words of body prose per lesson (the site's counter counts
  words in para/heading/callout/terms/example/table/list/quiz/exercise/
  derivation text — write ~7,000 raw to be safe).
- 15 exercises, levels exactly L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6
  (2/3/3/3/2/2), every one with a full steps-array solution (>= 3 steps) and
  an `answer`.
- 5 quiz items with the pinned key. >= 4 body figures; exactly 3 solution
  figures total, spread over >= 3 questions.
- Lesson id and prerequisites exactly as pinned in your seat spec —
  prerequisites MUST resolve to WRITTEN lessons.

## Part-file shape (the assembler stitches on this)

```ts
import type { Lesson } from '../../../src/data/library/types'

const lessonDb7X: Lesson = { id, number: '7.N', title, concepts, objectives, prerequisites, sources, blocks }
export { lessonDb7X }
```
- Keep your helper consts (palette, svg helpers) module-private with your
  seat suffix (db7ATxt, db7AFig1...) so no cross-seat name can collide.
- No lone backslash-letter anywhere; TeX inside TS strings double-backslashed.
- Word count: aim 6,800-7,500 raw words. Quality > padding: every number from
  the pinned census, every claim earned.

## Hygiene laws (amendments 15/16 + the raw-TeX repair)

- No caret `^` in any PLAIN text (SVG text, table cells, quiz fields,
  captions, concepts, objectives, titles). Use Unicode superscripts (2¹⁰,
  10⁹) or wrap in $...$ KaTeX. XOR is ⊕ if you ever need it.
- SVG text elements: plain text, U+2212 minus '−', no raw tags inside, no
  `->` (use → or words), no `##`.
- No retired hexes; the DLD slate 11 only. No emoji anywhere. No "TODO". No
  placeholders. No markdown symbols (**, ##, |---|) outside block text where
  the reader renders them.
- Labels >= 11px font-size; never overlap text on strokes (the white halo
  helps); audit your own figure layout at 390px AND 1280px mentally.
- Byte-honesty: the engines re-run inside the chapter verifier — a number
  the engine cannot reproduce must NOT appear in the prose.
- STAGE EARLY: write your engine first, run it, then write the part file in
  sections, SAVING after every major section (the staged-window law — a seat
  that dies must leave a staged engine + partial part behind).
