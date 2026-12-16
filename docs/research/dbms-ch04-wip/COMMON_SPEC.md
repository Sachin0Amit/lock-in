# COMMON SPEC — DBMS ch.4 'Database Design and E-R Modeling' (EXAM-GAP LANE RUN 26)

Every seat reads this file plus its own spec-db4X.md. The pin engine
`pin_check_db4.py` is 99/99 GREEN — every number below is pinned; the TS engine
must RECOMPUTE (never transcribe) every derived line.

## The book + the world

- Book: `database-management-systems` (the CS shelf's book #10), lesson ids use
  the `db-` prefix. Chapters 1–3 are shipped; ch.4 adds 3 lessons.
- THE WORLD: the film club from ch.1–3 — member m1 Ana Pune, m2 Bala Delhi,
  m3 Cara Pune, m4 Divya Nashik, m5 Esha Delhi, m6 Farid Pune (Farid's city was
  null in the 3.6 exercise but the m6 declaration reads "Pune"); the shipped
  DDLs: `member (mid varchar(4), name varchar(20), city varchar(15), PK mid)`,
  `loan (mid, film, genre, due, PK (mid, film), FK mid→member)`,
  `fee (mid, film, amount, paid_on)`, `screening (hall, hour)` toy row ("Alpha", 6).
  The fee aggregate census (ch.3): sum 510, count 5, avg 102, max 260, min 0;
  add_fine 510→580. Club year 2026. Films seen: Kantara (action), Sahib, Navrang.
- Study-never-reproduce: every roster, figure, Illustration, quiz item, exercise
  is OUR OWN. Ground: Silberschatz/Korth/Sudarshan 7e ch.7 absorbed, never copied.

## Output paths (exact)

- Part: `/home/z/my-project/docs/research/dbms-ch04-wip/part-db4A.ts` (or 4B/4C)
- Engine: `/home/z/my-project/docs/research/dbms-ch04-wip/v-db4A.ts` (or 4B/4C)
- Engine runs: `cd /home/z/my-project && bun docs/research/dbms-ch04-wip/v-db4A.ts`

## The Lesson object (export const lessonDb4A / 4B / 4C)

```ts
import type { Lesson } from '../../../src/data/library/types'
export const lessonDb4A: Lesson = { id, number: '4.1', title, concepts: [...5-8],
  objectives: [...4-6], prerequisites: [...], sources: ['cs-db-sks7e-ch7', 'cs-db-gate-s9'],
  blocks: [ ... ] }
```

- 4.1 `db-er-model-cardinality` prereqs: `db-relations-tuples-keys`, `db-identification-craft`
- 4.2 `db-reducing-er-to-relations` prereqs: `db-er-model-cardinality`, `db-relational-algebra-proved`
- 4.3 `db-design-issues-census` prereqs: `db-er-model-cardinality`, `db-reducing-er-to-relations`
- Word floor: **>= 6,300 honest counted words** (countLessonWords) per lesson.

## Block contract (per lesson)

- Opening `para` + `heading` sections through the whole outline.
- ≥ 1 `callout` of each relevant tone: definition, insight, warn, historical
  (Chen 1976), exam (GATE S9 'ER-model' + UGC-NET U4 'entity-relationship diagram').
- 1 `terms` block (4–6 entries).
- 1–2 `equation` blocks where notation is introduced (KaTeX, `\tag{n}`).
- 1–2 `derivation` blocks (e.g. the fold arithmetic; the phantom count).
- ≥ 2 `table` blocks (teaching tables with real data).
- ≥ 2 `example` blocks (Illustrations) with Cengage `steps` solutions.
- ≥ 1 `algorithm` block (the reduction procedure / the design checklist).
- 1 `quiz` BLOCK (kind: 'quiz', NOT a lesson field) — 5 items × 5 options,
  `answer` = the PINNED key from your spec, each with `explain`.
- 1 `exercises` BLOCK — exactly 15 questions, levels L1..L6 with counts
  2/3/3/3/2/2, every question a full `solution` as a **steps array** (one move
  per line, Cengage chain: Sol. pill implicit; lead lines with Now,/So,/Hence…;
  terminal `answer:` string).
- ≥ 3 `formula` blocks (revision cards).
- Figure floors: **>= 4 body figures + >= 3 solution figures** (SVG builders in
  the part, referenced by the prose). Solution figures sit inside exercise
  solutions' discussion or beside them in the body (the run-6 precedent: builders
  embedded, not placeholders).

## The palette — the DLD slate 11-hex census (byte-honest, the book standard)

`#1e293b #334155 #64748b #94a3b8 #e2e8f0 #059669 #2563eb #7c3aed #d97706 #dc2626 #ffffff`
NO other hex anywhere in the part (the verifier counts). Font:
`const f = 'ui-sans-serif, system-ui, sans-serif'` (the db-ch03 house font).
Structure strokes >= 1.2 px. Text on saturated fills: light plate + dark ink,
or bold white >= 10.5 with NO same-color halo. The white halo pattern is legal
ONLY as `stroke="#ffffff" stroke-width="3" paint-order="stroke"` under DARK ink.

## SVG hygiene (amendment 16 + the raw-TeX law)

- SVG `<text>` carries PLAIN text only — never `$…$`, never a caret `^`.
  Minus is U+2212 `−`, superscripts are Unicode (`2³`, `10⁻³`) or reworded.
- No lone backslash-letter outside `latex:`/KaTeX fields; every TeX command in
  a TS string is double-backslashed (`\\frac`).
- Badge/chip text >= 9.5–10.5 units; pill width computed from label length.
- Every SVG has a `role="img"` + honest `aria-label`.
- viewBox sized so nothing clips; labels never collide (leave >= 6 units gap).

## The engine (v-db4X.ts) — ENGINE + PINS

```ts
import { countLessonWords } from '../../../src/data/library/types'
import { lessonDb4A as lesson } from './part-db4A'
```
- ENGINE section: recompute EVERY pinned number (the reduction census, the
  phantom census, the fold arithmetic, the aggregate probes) from primitives.
- PINS section: audit the part — id/number/title, concepts 5–8, quiz = BLOCK
  with 5×5 and the EXACT pinned key, exercises = 15 with the L1..L6 2/3/3/3/2/2
  census and every solution a steps array ending with `answer:`, figure floors
  (count `kind: 'figure'` occurrences in the blocks >= 4 body; count the
  solution-figure builders embedded >= 3), palette census (every `#hex` in the
  file ∈ the 11), no lone `\-letter` outside latex strings, U+2212 present in
  SVG text, no `$` inside SVG text strings, no caret in SVG text/plain prose,
  word count >= 6300 via countLessonWords.
- Final line exactly `db4X TOTAL: N pass, M fail` — exit 1 on any fail.

## Provenance keys (lesson `sources`)

`cs-db-sks7e-ch7` (the E-R model ground), `cs-db-gate-s9` (the GATE line),
`cs-db-chen1976` (Chen 1976 TODS 1(1) 9–36, web-verified 2026-12-16).

## Staged saving law

Write the part file EARLY and OFTEN (complete the Lesson skeleton first with
all blocks present, then deepen). Write the engine next to it. A partial but
green-census part beats a perfect unstaged draft.
