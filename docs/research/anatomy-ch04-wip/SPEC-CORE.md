# SPEC-CORE — anatomy ch.4 'The Abdomen and the Pelvis' (the shared law for all 4 seats)

EXAM-GAP LANE run 22, the 555249 fire, 2026-12-15. Rotation slot 8 SKIP (DBMS is the cs lane's
paused book) -> fallback slot 3: medical-sciences. The anatomy book's fourth exam-gap chapter.
The orchestrator's pin register `pin_check_anat401.py` is 101/101 GREEN — prose may begin.

## Deliverables (exact paths — write BOTH, save after EVERY stage)

1. `docs/research/anatomy-ch04-wip/part-anat40X.ts` — the full lesson part (helpers + lesson export).
2. `docs/research/anatomy-ch04-wip/v-anat40X.ts` — the engine harness (ENGINE + PIN sections, exits 1 on any fail).
Run: `cd /home/z/my-project && bun run docs/research/anatomy-ch04-wip/v-anat40X.ts` — must print `ENGINE: N PASS / 0 FAIL`.

## Part file shape (byte-exact contract)

```ts
import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 4.X · <title> — seat <letter>
   Vivid palette + svg helpers, all prefixed anat4<letter> (collision-safe).
   ================================================================ */

const anat4<LPal = { structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5', sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5' } as const
// helpers: anat4<LSvg(w,h,aria,inner), anat4<LTxt(x,y,s,o?{size,fill,anchor,bold}), anat4<LLine(...), anat4<LDot(...), anat4<LArrow(...), anat4<LBadge(...) / anat4<LRrect(...) / anat4<LPill(...) — copy the exact bodies from docs/research/anatomy-ch03-wip/part-anat301.ts (lines 20-110), renaming the prefix.
// figure builders: anat4<LFig1..4 (body) + anat4<LSol1..3 (solution) — every figure built through the helpers.
// then: export const lessonAnat40X: Lesson = { id, number, title, concepts, objectives, prerequisites, blocks }
```

- EVERY top-level `const`/`function` name MUST start with your prefix `anat4<L` except the single
  lesson export `lessonAnat40X`. No other export.
- The engine re-reads the part raw source and asserts the prefix law — a stray name FAILS the gate.

## Lesson metadata fields

- `id`: your brief's id (kebab-case, `anat-` prefix) — STABLE FOREVER.
- `number`: `'4.X'`. `title`: your brief's title.
- `concepts`: 5-8 phrases. `objectives`: exactly 4-5 strings.
- `prerequisites`: exactly the one id in your brief.
- `sources`: omit.

## The Z census (hard floors — the engine asserts each)

- Word floor: `countLessonWords(L) >= 6000` (import { countLessonWords, type Lesson } from '../../../src/data/library/types').
- Body figure blocks (kind 'figure') >= 4, every caption starts 'Figure '.
- Solution figures >= 3 TOTAL across `example.figures` + exercise `question.figures` (figure objects `{ svg, caption }`; captions start 'Figure ').
- Exercises: ONE exercises block, census L1=2 L2=3 L3=3 L4=3 L5=2 L6=2 (15 total). Every `solution` is a
  steps ARRAY of 4-6 strings: first starts 'Setup', last starts 'Hence', middles start with Now/So/Check/or.
  Every question carries a non-empty `answer` string (the terminal ∴ line — no 'Answer:' prefix).
- Quiz: ONE quiz block, 5 items, each exactly 5 options, `answer` = your pinned key index,
  `explain` >= 200 chars with >= 4 '(a)'..'(e)'-style markers (the wrong-option autopsy).
- Block census: callout tones must include definition + exam + warn + insight; terms blocks 1-2 with 4-6 entries;
  examples >= 1 (each >= 4 steps); tables >= 1; derivations >= 1 (each >= 3 steps + non-empty result);
  formulas >= 1; headings 5-8; paras 12-20.
- KaTeX: use `\\( ... \\)`-free plain `$...$` inline math inside para/callout/terms/table strings ONLY where
  genuinely needed (anatomy is mostly census — most math is counts, not equations). Every TeX command in TS
  strings is DOUBLE-BACKSLASHED (`\\text{...}`), never a lone backslash-letter. Prefer Unicode superscripts
  (m³, cm²) over carets — a caret ANYWHERE in the part source FAILS the engine.
- SVG text nodes: PLAIN text only — no `$`, no TeX, no `<`, no ASCII hyphen `-` (use U+2212 '−' for minus or
  reword). No emoji. Allowed non-ASCII set ONLY: ’ — · × → − ° (plus digits/letters). No other glyph.
- SVG hygiene: every `<svg>` has `aria-label`; viewBox present; stroke-width >= 1.2; all coordinates keep
  >= 8px margins inside the viewBox; only the vivid palette hexes above (NO blue/indigo, NO retired hexes:
  #3b82f6 #6366f1 #2563eb #4f46e5 #1d4ed8 #60a5fa #4338ca #3f6212 #365314 #6b7a72 #b45309 #7c5a2e #4d7c0f
  #1f5c4d #123f35 #7c2d12 #9a3412 #fdf8ef #f5eddd #d8d2c2 #b9c6bd #b9c4bd #9a6b2f).
- Numbers law: EVERY numeral printed anywhere in the lesson (prose, tables, quiz, exercises, captions) must be
  one of YOUR brief's pinned numbers (the engine builds its own allowed set from the brief — a stray numeral
  FAILS). Spell numbers as words when they are not pinned (e.g. 'three layers').
- No 'undefined', no TODO/XXX/FIXME/PLACEHOLDER anywhere in the part source.

## Engine harness shape (v-anat40X.ts)

```ts
import { readFileSync } from 'node:fs'
import { lessonAnat40X } from './part-anat40X'
import { countLessonWords, type Lesson } from '../../../src/data/library/types'
// check(name, ok, detail?) helper -> [PASS]/[FAIL] lines, pass/fail counters, exit 1 on fail.
// ENGINE section: recompute EVERY pinned number of your brief from primitives (constants + arithmetic)
//   — 25-30 checks, names E01..E30. The lesson object is NOT consulted here.
// PIN section: audit the lesson object + the raw part source — 40-55 checks, names P01..P57:
//   metadata (id/number/title/prereq/concepts 5-8/objectives 4-5), prose-has checks for each pinned
//   register (the prose must print every pinned census), word floor, figure floors, exercise census +
//   steps-chain shape, quiz key + 5 options + explain autopsies, block census, raw-source audits
//   (forbidden hexes, carets, lone backslash-letter via /(?<!\\)\\[a-zA-Z]/, 'undefined', TODO markers,
//   non-ASCII allow-list, prefix law, figure builders defined, svg inventory, per-svg aria/viewBox/
//   text-plain/palette/stroke/margin audits), the numbers law, prereq id resolution.
```
Copy the audit mechanics from `docs/research/anatomy-ch03-wip/v-anat301.ts` (the house pattern).

## The Cengage voice (owner directive — the reader renders the look; you write the voice)

- Definitions open formally ('*X* is said to be … if …') + a symbolic restatement line where one fits.
- Example runs after a definition: `list` with `marker: 'roman'` — items (i) (ii) (iii).
- Derivations reason step by step to a boxed result; never memorize what a census can derive.
- Notes/Cautions are short boxed single-idea (`insight`/`warn` callouts).
- The exam corner: one `exam` callout mapping the lesson to NEET PG / FMGE / USMLE Step 1 stem shapes
  (honest framing — never claim a specific paper printed a stem), plus a closing honesty para.
- Prose paragraphs 3-5 sentences, one idea each; every figure's caption teaches; every figure label appears
  in the prose. Hand off to the next lesson by name in the final para.
- Write in the warm counting voice of anatomy ch.3 ('the census closes' / 'read the register') — concise,
  concrete, zero filler.

## BOOK_FORMAT excerpt (the block toolkit you may use)

para (supports $inline math$, **bold**, *italic*), heading, callout (tone: insight|warn|definition|theorem|historical|exam),
terms (items: {term, def} — feeds flashcards), equation, derivation (title, statement, steps[{label, explanation}], result),
example (title, steps[], answer?, figures?), figure (caption, svg), image (only if told), table (caption?, head, rows),
list (items, marker?), quiz (title, items[{q, options[5], answer, explain}]), exercises (title, sets[{level, questions[{q, solution[], answer, figures?}]}]),
formula (name, latex, note).

- Formula `latex` fields: double-backslashed TeX (`\\text{safe entry} = \\text{...}`).
- Result-box law: derivation `result` renders through RichText — write math inside `$...$` clause-wise
  (short clauses), never bare LaTeX; titles/labels render PLAIN (no `$...$`).

## Staged saves (the gateway-wall law — save after every stage, the file is your only persistence)

Stage 1: helpers + metadata + first 2 headings of prose -> WRITE the part file.
Stage 2: finish prose + tables + terms -> WRITE.
Stage 3: figure builders (Fig1..4) wired into blocks -> WRITE.
Stage 4: exercises (15, steps arrays) + quiz (5, pinned key) -> WRITE.
Stage 5: the engine harness -> run it -> fix every FAIL at the source -> re-run to 0 FAIL -> WRITE.
Never leave the part file unparseable TS between stages. No @@TAIL@@ markers.
