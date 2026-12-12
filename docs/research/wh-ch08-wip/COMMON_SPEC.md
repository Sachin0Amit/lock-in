# COMMON_SPEC.md — the shared laws for the four ch.8 seat agents (HSS RUN 13)

You are ONE authoring seat of a four-seat swarm writing world-history chapter 8
'Nationalism and Imperialism' for the LockIn Library. Your spec file (spec-wh80N.md)
names YOUR seat's identity, sections, pinned numbers, figure plan, quiz key and
exercise plan. Your deliverable: ONE TypeScript part file, staged-saved to disk.

## Deliverable and its exact path

- Seat 1: `/home/z/my-project/lock-in/docs/research/wh-ch08-wip/part-wh801.ts`
- Seat 2: `/home/z/my-project/lock-in/docs/research/wh-ch08-wip/part-wh802.ts`
- Seat 3: `/home/z/my-project/lock-in/docs/research/wh-ch08-wip/part-wh803.ts`
- Seat 4: `/home/z/my-project/lock-in/docs/research/wh-ch08-wip/part-wh804.ts`

The file's ONLY import line:
`import type { Lesson, Block } from '../../../src/data/library/types'`
and its ONLY export: `export const lessonWh80N: Lesson = { ... }` (N = 1..4).

## STAGED SAVES (binding)

Write the file to disk EARLY and re-save as each stage completes:
1. helpers + figure functions, 2. opening + body sections, 3. terms + formula
+ quiz blocks, 4. exercise blocks + the lesson export. Never hold the whole
file in memory waiting for "done" — a dead agent with a partial file on disk
beats a dead agent with nothing.

## The structure (exactly the part-wh701.ts shape — read it if needed)

1. helpers: `const c8N = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }` — note ALL colors are the 11 DLD slate hexes; the panel/sep/faint values ARE slate values. Font const `f8N = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"`.
2. SVG helper functions named `wh8NSvg`, `wh8NTxt`, `wh8NLine`, `wh8NRect`, `wh8NBox`, `wh8NDot`, `wh8NPoly`, `wh8NArrow`, `wh8NTri` (if needed), `wh8NBadge` — the RUN 12 badge law: light disc `fill="#ffffff"`, the ring in a slate color at stroke-width 2.5, the digit in dark ink `#1e293b`, radius >= 13, digit y+4.5 offset, font-size 12.5, weight 700 (amendment 16).
3. Body figure functions `wh8NF1()..wh8NF6/7()` each returning ONE `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 W H" role="img" aria-label="...">...</svg>` string built from the helpers.
4. Solution figure functions `wh8NS1(), wh8NS2(), wh8NS3()`.
5. Block arrays in this order: `openingBlocks`, then 4-5 named section arrays (e.g. `enginesBlocks`), `termsBlocks`, `formulaBlocks`, `quizBlocks`, `exerciseBlocks`.
6. The export: `lessonWh80N` with `id`, `number`, `title`, `concepts` (8 items), `objectives` (5-6 items, each recomputing numbers), `prerequisites` (from your spec), `sources` (from your spec), `blocks: [...all the arrays in order...]`.

## Block kinds (the Block union — no invented kinds)

`heading` (text), `para` (text), `figure` (caption + svg), `callout` with `{kind:'callout', tone:'exam', title, text}` (NEVER `kind:'historical'` — the RUN 12 law), `terms` (items: [{term, def}]), `formula` (name, latex, note), `quiz` (title: 'Self-check quiz', items: 5 x {q, options: 4 strings, answer: number, explain}), `exercises` (title: 'Exercises', sets: L1..L6).

KaTeX: in `formula.latex` DOUBLE every backslash (`\\div`, `\\approx`, `\\;`, `\\text{...}`). In para/quiz/explain text, inline math renders via `$...$` ONLY in the site's math-span fields — for history, plain prose with Unicode minus '−' (U+2212) for subtractions in TEXT, but the minus in SVG text must be '−' too (never a hyphen-minus before a digit — the P08f law).

## The word floor

`countLessonWords(lesson) >= 6500` — target 6,700-7,200. Body paragraphs are
3-5 sentences, dense, arithmetic-recomputing. The count includes everything.

## Figure plan (per seat)

- 6 BODY figures minimum (F1..F6): each a precise, code-computed SVG — timelines
  to scale in years, panels, arcs, towers, wheels. Every caption >= 2 sentences,
  does NOT begin 'Figure N.' (the site prepends its own), and NAMES the numbers
  drawn (the P07 caption pins from your spec must appear verbatim in captions).
- 3 SOLUTION figures (S1..S3): attached to the figures:[] field of the exercises
  that need them (L2Q1, L3Q1, L5Q1 by the RUN 12 convention).

## SVG laws (P08 — the harness checks each)

- root: role="img" + aria-label + viewBox="0 0 W H".
- NO '$', NO backslash, NO '^', NO hyphen-minus before a digit inside <text> (use '−' U+2212 for negatives, '·' for multiplication dots).
- stroke-width >= 1.2 everywhere; font-size within 11-14.5; NO white-on-white text; number badges per amendment 16 (>= 10.5 radius light disc, dark digit, color ring).
- ONLY the 11 DLD slate hexes anywhere in the file: #ffffff #1e293b #334155 #64748b #94a3b8 #e2e8f0 #2563eb #059669 #7c3aed #d97706 #dc2626. NO warm palette (no #f59e0b, #ea580c, #fef3c7...). The amber SLOT carries #d97706, the orange SLOT #7c3aed, the red SLOT #dc2626, the green SLOT #2563eb, the teal SLOT #059669.

## Exercise law (P03)

- 15 questions: L1 x3, L2 x3, L3 x3, L4 x2, L5 x2, L6 x2.
- Every solution is an ARRAY of >= 3 non-empty lines, in the 'Sol. / Now, / Then, / So, / Hence:' voice (the RUN 12 shape).
- Every `answer` is a non-empty string whose digits appear in its own solution text (the containment law P03f).
- Questions recompute the seat's pinned numbers (dates subtracted, counts summed, ratios divided) — history exercises are arithmetic-grade graded.

## Quiz law (P02)

- Exactly 5 items, 4 options each, `answer` = YOUR SPEC's quiz key digit in order.
- Options are plausibly wrong-but-tempting distractors; the correct option contains the spec's token anchor.
- Every explain >= 60 chars and recomputes the number.

## Terms law (P04): >= 9 items, term + 1-2-sentence def.

## Formula law (P05): >= 4 cards named EXACTLY as your spec's P05b-P05e anchors say (the harness greps the names).

## Identity law (P10): id/number/title/prerequisites/sources EXACTLY as your spec says.

## Ordering law (P11): the exercises block is the LAST block of the lesson.

## Palette pin (P12): EVERY hex literal in the part file is one of the 11 slate values.

## Honesty

Never fabricate: every date/count in your spec comes from the banked ground
(NCERT PDFs + Britannica + AP register — see SOURCE_LOG hss-wh-web-ground-ch08).
If a number is not in your spec and not in the ground, do not invent it — write
around it. STUDY-NEVER-REPRODUCE: our own rosters, our own figures, our own quiz
and exercise wording.
