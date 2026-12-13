# SPEC CORE — ANATOMY ch.3 "The Thorax" (exam-gap lane, the 555249 cycle run)

Read this file COMPLETELY before writing anything. It is the binding format contract for every seat of this chapter. Then read your OWN brief file (`BRIEF-3X.md` for your seat letter).

## Your mission (all seats)

Author ONE lesson of anatomy chapter 3 as TWO staged files, written EARLY and OFTEN (write the ENGINE first, then the lesson part in sections — never hold a draft in your head):

1. `docs/research/anatomy-ch03-wip/v-anat30X.ts` — the verify-first engine harness (WRITE THIS FIRST, run it with `cd /home/z/my-project && bun run docs/research/anatomy-ch03-wip/v-anat30X.ts` as you stage the part).
2. `docs/research/anatomy-ch03-wip/part-anat30X.ts` — the lesson part file (a single `export const lessonAnat30X: Lesson`).

You may READ any repo file for reference (the exemplars: `docs/research/anatomy-ch02-wip/part-anat201.ts` for the TS pattern, `src/data/library/books/medical-sciences/anatomy/ch-02.ts` for the shipped voice). You may WRITE only your own two output files. Do not touch `src/`, do not touch other seats' files, do not run git commands.

## The Lesson object contract (from src/data/library/types.ts — the machine contract)

```ts
import type { Lesson } from '../../../src/data/library/types'

export const lessonAnat30X: Lesson = {
  id: '<exact id from your brief>',
  number: '3.X',
  title: '<exact title from your brief>',
  concepts: [6 strings, lowercase exam-searchable terms],
  objectives: [4-5 strings, each an actionable "State/Use/Name/Build/Avoid ..." sentence],
  prerequisites: [<exact lesson ids from your brief, in order>],
  blocks: [ ... ] as shown below,
}
```

Block kinds available (use them all judiciously; every figure MUST be referenced by the surrounding prose):

- `{ kind: 'para', text: '...' }` — 3-6 sentence teaching paragraphs. Bold inside text with `**term**` (the renderer supports it).
- `{ kind: 'heading', text: '...' }` — section headings (5-8 per lesson).
- `{ kind: 'callout', tone: 'definition'|'insight'|'warn'|'theorem'|'exam', title: '...', text: '...' }` — boxed notes. Use `tone: 'exam'` for the exam-relevance notes (NEET PG / USMLE Step 1 / FMGE ground — name the exam honestly, no fabricated past-paper claims).
- `{ kind: 'terms', items: [{ term: '...', def: '...' }, ...] }` — 4-6 entry glossary blocks (1-2 per lesson).
- `{ kind: 'figure', caption: 'Figure N · ...', svg: anat3XSvg(...) }` — numbered body figures.
- `{ kind: 'table', caption?: '...', head: [...], rows: [[...], ...] }` — comparison tables.
- `{ kind: 'list', items: [...], ordered?: boolean }` — sparingly.
- `{ kind: 'derivation', title: '...', steps: [{ label: '...', result: '...' }, ...] }` — the book's reasoned-argument presentation (1+ per lesson; the census ladders and the WHY-proofs go here; results carry `$...$` KaTeX clause-wise, titles/labels plain words only).
- `{ kind: 'formula', name: '...', latex: '...', note: '...' }` — revision formula cards (1+ per lesson; for anatomy this is the counted rule/landmark formula, e.g. the recess-depth rule or the VAN order law).
- `{ kind: 'example', title: '...', steps: ['...'], answer?: '...', figures?: [{ caption, svg }] }` — worked clinical walkthroughs (1-2 per lesson).
- `{ kind: 'quiz', title: 'Check yourself — 5 items', items: [{ q, options: [5 strings], answer: <pinned index>, explain: '...why each wrong option fails...' }] }` — EXACTLY 5 items, EXACTLY 5 options each, the answer indexes are PINNED in your brief — build the options so the pinned index is the unique correct one. The `explain` must cover why EVERY wrong option fails.
- `{ kind: 'exercises', title: '<Drills — ...>', sets: [{ level: 'L1', questions: [...] }, ...] }` — EXACTLY 6 sets labelled 'L1'..'L6' in order with EXACTLY 2/3/3/3/2/2 questions (= 15). Each question: `{ q: '...', solution: ['Setup: ...', 'Now ...', 'So ...', 'Check ...', 'Hence ...'], answer: '...', figures?: [{ caption: '...', svg: '...' }] }` — solution is a 4-6 element ARRAY of short worked lines led by the natural connectives, `answer` is the terminal result line (no "Answer:" prefix).

## Numbers law (absolute)

- Every number you print (censuses, levels, surface lines, branch counts) is PINNED in your brief's PINNED NUMBERS list. Copy them exactly; never round, never restate a different value.
- Anatomy counts are census claims — the engine recomputes them from primitive lists, so your prose and the primitives must agree exactly.
- Vertebral levels and rib numbers are PINNED: never write a level the brief does not pin. If a clinical rule varies by convention, present ONLY the brief's pinned convention and say "the teaching convention".

## SVG figure law (house style — copy the seat anat1A/2A pattern)

Define your own collision-safe helpers with YOUR seat prefix (anat3A/anat3B/anat3C/anat3D/anat3E). Copy this proven palette verbatim (dark-mode safe, audit-clean from ch.1/ch.2) changing only the prefix:

```ts
const anat3XPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const anat3XFONT = 'system-ui, sans-serif'
function anat3XSvg(w, h, aria, inner) { ... } // rect paper fill + inner, role="img" aria-label="${aria}"
// plus anat3XTxt / anat3XLine / anat3XDot / anat3XArrow / anat3XPlate helpers on the anat2A pattern (see part-anat201.ts)
```

- Every `<svg>` gets `role="img"` + a teaching `aria-label`.
- Text in SVG: font-size >= 10 for labels; step-number badges: dark digit on a light disc with the disc RING carrying the color, badge >= 10.5 units, anchored BESIDE its item; pill/chip labels >= 9.5 with the pill width COMPUTED from the label. NO white-on-white or near-white-on-near-white text, no halo tricks.
- NO blue or indigo hexes anywhere (#3b82f6, #6366f1, #2563eb, #4f46e5, #1d4ed8, #60a5fa...). Use the palette above only.
- Minus in SVG text/math = U+2212 '−', never hyphen-minus. Arrows in SVG text = '→'.
- NO `^` caret anywhere in plain text: powers render as Unicode superscripts or reworded. Carets only inside `$...$` KaTeX (and in TS strings a TeX backslash is written `\\`).
- No emoji anywhere. No watermark-style decorations. Labels never overlap strokes or each other — lay out generously (figures ~ 620-720 wide, >= 260 tall, >= 8px margins).
- Every figure's caption: `Figure N · <one accurate sentence>` continuing the chapter's numbering WITHIN the lesson (Figure 1..5+).

## Hygiene law (the engine enforces; violations fail the run)

- TS strings: apostrophes in prose are fine inside single-quoted strings ONLY if escaped — prefer the Unicode right single quote ’ (U+2019) for possessives (Gray’s, patient’s) exactly like ch.1/ch.2 do; NEVER put a raw `'` inside a single-quoted string.
- Every TeX command inside `$...$` is double-backslashed in TS source (`\\frac{1}{2}`); no lone backslash-letter outside `$...$`.
- No `undefined` interpolation, no TODO/XXX markers, no console.log in shipped files.
- No fabricated claims: named exams only for honest exam-style framing ("this is the NEET PG / FMGE register"), no invented paper citations, no invented date sets.

## Engine contract (v-anat30X.ts)

The engine has TWO sections and prints one final line:

1. **ENGINE section** — recompute EVERY pinned number from primitives you declare yourself (const lists of ribs/spaces/parts/contents/lobes...; arithmetic like 7+3+2=12, 2+3+3+3+2+2=15). The lesson object is NOT consulted here. Print each check as `[PASS]/[FAIL] name` and count them.
2. **PIN section** — import the part lesson (`import { lessonAnat30X } from './part-anat30X'` — relative) and `countLessonWords` + `type Lesson` from `'../../../src/data/library/types'`, then audit:
   - identity: id/number/title exactly as pinned;
   - prerequisites: EXACTLY the pinned id list (they must resolve to WRITTEN lessons);
   - word floor: `countLessonWords(lessonAnat30X) >= 6000` (target 6,500-7,600);
   - quiz: exactly 5 items, every options array length 5, answers === the pinned key array (element-wise);
   - exercises: one exercises block with 6 sets L1..L6, counts exactly 2/3/3/3/2/2 in order; every question has a solution ARRAY (length 4-6) and a non-empty answer string;
   - body figures: `blocks` contain >= 4 `kind: 'figure'` blocks, each caption starting `Figure ` and each svg containing `aria-label="`;
   - solution figures: >= 3 SolutionFigure entries across the exercise questions' `figures` arrays (if your brief pins more, that counts too);
   - craft floors: >= 1 terms, >= 1 derivation, >= 1 formula, >= 1 example, >= 1 table;
   - hygiene scans on the part's RAW SOURCE (readFileSync): no retired hexes (3b82f6|6366f1|2563eb|4f46e5|1d4ed8|60a5fa|3b82f), no `\^` caret outside `$...$` spans in prose/captions/labels, no lone backslash-letter outside `$...$`, no emoji (non-ASCII excluding ’ — · × ⁻ ¹ ² ³ ⁿ ° →), no 'undefined' string, no `aria-label` containing '^' and no `<text>` containing a bare ` - ` between digits;
   - every figure block's caption starts `Figure `.
3. Final line: `console.log(\`ENGINE: ${pass} PASS / ${fail} FAIL\`)` with fail === 0; exit process non-zero on any fail. Aim for >= 60 checks total.

Engine first: stage `v-anat30X.ts` (ENGINE section + PIN section stubs) within the first ~8 minutes, then grow the part section by section (heading by heading), re-running the engine after every big append. SAVE OFTEN — a seat that dies must leave staged remains.

## Voice & register (match ch.1/ch.2 exactly)

- The book speaks in the "professional register": every mechanism earns its clinical consequence; every list is counted aloud ("exactly 5 components"); the honesty titles ("...walked once", "...priced", "...named", "...held") carry the chapter's voice.
- British anatomical spelling where conventional (oesophagus, haemothorax, cubital) — plain English prose, no em-dash spam (use " — " like ch.1/ch.2), no emoji, no markdown lists inside para text.
- Each lesson: 5-8 headings, 12-20 paras, 2-4 callouts (at least one `tone: 'exam'`), 1-2 terms blocks, 1-2 tables, 1-2 examples, >= 4 figures, then the drills + the quiz.
- The final para ties the lesson to the chapter's promise and hands to the next lesson's title (the ch.1/ch.2 seam pattern; 3.5 hands to the chapter's close).
