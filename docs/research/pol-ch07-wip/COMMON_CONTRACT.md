# COMMON CONTRACT — pol-ch07 swarm seats (READ FIRST, binding)

You are ONE seat of a 5-seat authoring swarm for political-science chapter 7
"The Indian State at Work" (LockIn Library, exam-gap lane RUN 62). Your spec
file (spec-pol70X.md) carries YOUR lesson's content plan and pinned register.
This file carries the FORMAT LAW every seat obeys. Read, then write your part.

## Output files (EXACT paths)

1. YOUR LESSON PART: `/home/z/my-project/docs/research/pol-ch07-wip/part-pol70X.ts`
   (X = your seat letter A..E; the spec gives your exact filename)
   - imports: `import type { Lesson } from '../../../src/data/library/types'`
   - exports EXACTLY ONE const: `export const lessonPol70X: Lesson = {...}`
   - every helper/figure-function name carries your seat prefix (e.g. `pol7Ac`,
     `pol7Ahalo`, `pol7AFederalSvg`) — helpers are hoisted by the assembler.
2. YOUR ENGINE: `/home/z/my-project/docs/research/pol-ch07-wip/v-pol70X.ts`
   - `import { lessonPol70X } from './part-pol70X'` + `import { countLessonWords } from '../../../src/data/library/types'`
   - `const src = readFileSync(import.meta.dir + '/part-pol70X.ts', 'utf-8')` for
     string-presence pins.
   - ends with EXACTLY `console.log(`ENGINE: ${PASS} PASS / ${FAIL} FAIL`)` and
     `process.exit(1)` if FAIL > 0.
   - STAGE BOTH FILES EARLY and re-save often: write the full part file skeleton
     with all blocks present FIRST (even if some paragraphs are short), then
     deepen. A seat that dies with nothing staged loses everything.

Run your engine until green: `cd /home/z/my-project && bun run docs/research/pol-ch07-wip/v-pol70X.ts`

## The Lesson object

```
{
  id: '<from spec>', number: '7.X', title: '<from spec>',
  concepts: [5-8 short key phrases],
  objectives: [4-6 "you can ..." lines],
  prerequisites: [<from spec>],
  sources: ['source:pol-ch7-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: [...],
}
```
NO `words` field (honest count is computed).

## Block types you MUST use (the craft floors, checked per lesson)

- >= 1 `terms` block (term+def pairs; feeds the glossary)
- >= 1 `derivation` block (title, statement, steps[] with `label` + `explanation`
  + optional `result` in `$...$`; NO step numbers; no `$...$` in titles/labels)
- >= 1 `formula` block (name + latex + note)
- >= 1 `example` block (Illustration: crisp problem-statement title + `steps`
  solution chain; may carry `figures: [{caption, svg}]`)
- >= 1 `table` block (caption + header[] + rows[][]; cells may carry `$math$`)
- callouts with tones `definition`, `exam`, `warn`, `insight` (>= 1 each ACROSS
  the chapter; include >= 2 of these per seat; `definition` callouts follow the
  Cengage anchor: formal one-liner + "In five-year-old words: ..." gloss line)
- >= 4 body `figure` blocks (self-contained SVG strings, viewBox ~"0 0 760 H",
  `role="img"`, `aria-label=`, caption that teaches, NO "Figure " prefix)
- >= 3 solution figures TOTAL across your lesson (example.figures + exercise
  question figures count)
- 1 `quiz` block: `title: 'Quiz: ...'`, EXACTLY 5 items, each
  `{ q, options: [5 strings], answer: <pinned index>, explain: 'why the wrong
  ones fail' }` — the answer INDICES spell YOUR PINNED KEY in order.
- 1 `exercises` block: EXACTLY 15 questions in sets L1:2, L2:3, L3:3, L4:3,
  L5:2, L6:2; every question `q` + `solution` = ARRAY of short worked lines
  (the Cengage chain: first line led by `Sol. — `, later moves `Now, — ` /
  `Then, — ` / `So, — ` / `Hence, — `, final line MUST start with `Hence`),
  + non-empty `answer` string.
- para / heading blocks for the body (see word floor).

## Word floor

countLessonWords(lesson) >= 6000 (your engine asserts it). Aim 6200-7200.
Real prose paragraphs (3-5 sentences, each sentence short), not lists of
fragments. Every section heading is followed by real paragraphs.

## ELI5 PEDAGOGY LAW (owner directive 2026-12-28, BINDING — born-ELI5)

- Tiny sentences: aim <= 15 words, hard cap ~25. One idea per sentence.
- Home-first analogies from a child's world BEFORE the technical name arrives
  ("A class monitor is picked to keep the game fair. The Constitution picked
  the courts for that job. The job is called **judicial review**.").
- Name-and-gloss at every technical term's first use; the `terms` entry
  repeats the official meaning.
- Warm coach voice, direct "you", tiny questions, steady encouragement.
- Show-then-tell: the concrete scene first, the formal statement after.
- The Cengage anchors stay: formal definition opens its callout, the
  "In five-year-old words: ..." gloss follows INSIDE the same callout;
  solution chains keep the Sol./Now,/So,/Hence staircase with a terminal
  answer line; NO step numbers anywhere.
- Math, dates, article numbers, quiz keys, answers, pinned facts stay EXACT —
  only the words around them simplify. Depth is untouched: never thin.

## SVG LAW (checked by audit-svg-overlaps + the verifier)

- Vivid warm palette ONLY (no blue/indigo, no retired muted hexes). Use the
  palette const from your spec:
  green #16a34a, ink-green #166534, lime #65a30d, teal #0d9488, teal-ink
  #0f766e, amber #d97706, orange #ea580c, red #dc2626, panels #fef3c7 /
  #ffedd5, separator #fcd34d, faint #5eead4, white #ffffff, ink #1c1917.
- Structure strokes >= 1.2px; text uses the halo pattern
  `paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round"`.
- EVERY body figure: `<svg viewBox="0 0 760 H" role="img" aria-label="...">`.
  Keep text INSIDE the plate (pad >= 24px from edges), label rows >= 22px
  apart, no overlapping labels; boxes >= 110x56 when text sits inside.
- SVG <text> is PLAIN TEXT: no `$`, no `^`, no `\u` escapes — write minus as
  the Unicode minus "−", superscripts as Unicode superscripts (² ³ ⁻¹), or
  reword. No HTML entities.
- No `<image>` rasters, no external refs. Whole-figure ink may use
  `currentColor` only if the caption explains it — default to explicit hexes.

## TS STRING ESCAPE LAW (the verifier's KaTeX hygiene checks)

- In single-quoted TS strings, EVERY backslash in `$...$` KaTeX is DOUBLE
  (`'$A \\Rightarrow B$'`). NEVER write a lone `\word` — the verifier fails
  any lone backslash-letter (`\\[a-zA-Z]`) outside `\\` and `\uXXXX`.
- Use `\u2019` for the right single quote (') in prose strings, or plain
  ASCII `'` inside double-safe quoting. No raw curly quotes needed.
- NO carets `^` outside `$...$`/latex/formula fields. Exponents in plain
  text are Unicode superscripts or reworded.
- Apostrophe discipline: TS strings are single-quoted, so escape internal
  apostrophes as `\\'` or use `\u2019`. Prefer `\u2019` in prose.

## Anti-overlap discipline (the 12-finding run-61 lesson)

- Figure titles top-centre, subtitles 20-22px below, content starts lower.
- White-ink labels on dark fills get the halo too; never rely on white text
  for tiny labels on light fills.
- Verify your SVGs by eyeballing coordinates: no text pair closer than 20px
  vertically in the same column.

## The STAGING discipline (binding)

1. FIRST write `part-pol70X.ts` COMPLETE in skeleton (every block present,
   figures stubbed as small real SVGs, prose marked to deepen), + engine.
2. Then deepen the prose to the word floor, keeping every pinned token.
3. Then run your engine; fix to green; RE-RUN it once more at the end.
4. Never leave the part file half-written: it must ALWAYS parse as valid TS
   (`bun run` the engine to prove it).

Do NOT touch any other file. Do NOT run git. Do NOT modify shared ledgers.
Report back: engine PASS count, word count, the block census, and any
deviation from the spec.
