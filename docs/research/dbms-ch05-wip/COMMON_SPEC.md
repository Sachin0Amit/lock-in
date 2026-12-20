# COMMON_SPEC — DBMS ch.5 'Normalization' (EXAM-GAP LANE RUN 38, job 555249)

Every seat MUST read this file in full before writing anything. You are one
seat of a 4-lesson whole-chapter swarm. Your deliverables:
1. `docs/research/dbms-ch05-wip/v-db5X.ts` — YOUR engine (a bun-runnable TS
   script with ~45 numbered checks that RECOMPUTE every derived number your
   lesson ships). Write it FIRST, run it GREEN (`bun run
   docs/research/dbms-ch05-wip/v-db5X.ts`), print the pass/fail census, save
   often. If a check fails, fix the PROSE PLAN (or the check) — never ship a
   number the engine contradicts.
2. `docs/research/dbms-ch05-wip/part-db5X.ts` — YOUR lesson as a TS part file
   exporting exactly `const lessonDb5X: Lesson` (see the shape below).

## The world (pinned by pin_check_db5.py 191/191 GREEN — never invent a digit)

The club is the film-club world shipped in ch.1-4 (one census across chapters):
- members: m1 Ana (Pune), m2 Bala (Delhi), m3 Cara (Pune), m4 Divya (Nashik),
  m5 Esha (Delhi), m6 Farid (null city). Ana has a landline and a mobile
  (the member_phone table holds two rows for m1).
- films: Sahib (classic, 141 min), Ravan (drama, 128 min), Vastra (drama,
  155 min) — minutes are OUR ch.5 extension, pinned.
- halls: Alpha (120 seats, caretaker Meera c1), Beta (80 seats, caretaker
  Joseph c2), Gamma (150 seats, caretaker Leela c3) — seats/caretakers are
  OUR ch.5 extension, pinned. One caretaker per hall (ch.4's N:1 CARES).
- the shipped fee census (ch.3): 5 rows — Ana's Sahib 60, Bala's Ravan 260,
  Cara's Vastra 70, Cara's Ravan 120, Divya's Sahib 0; sum 510, avg 102,
  max 260, min 0; the update example walked the m3 pair 40->70 and 90->120;
  fee's key is (mid, film).
- shipped loan dues: Ana's Sahib 2026-03-02, Bala's Ravan 2026-03-05,
  Cara's Vastra and Ravan 2026-03-12, Divya's Sahib 2026-03-02.
- club year 2026. Nashik is the longest city name (6 letters).

## THE SEASON LEDGER (the chapter's vehicle — 5 rows x 13 columns)

The club's door desk keeps ONE wide sheet: one row per fee slip, the clerk
copies member + film + season-screening facts onto it. THE INSTANCE (verbatim):

| slip | mid | mname | mcity | ftitle | fgenre | fminutes | hall | hour | seats | cname  | amount | paid_on    |
|------|-----|-------|-------|--------|--------|----------|------|------|-------|--------|--------|------------|
| 1    | m1  | Ana   | Pune  | Sahib  | classic| 141      | Alpha| 6    | 120   | Meera  | 60     | 2026-03-03 |
| 2    | m2  | Bala  | Delhi | Ravan  | drama  | 128      | Beta | 8    | 80    | Joseph | 260    | 2026-03-06 |
| 3    | m3  | Cara  | Pune  | Vastra | drama  | 155      | Gamma| 6    | 150   | Leela  | 70     | 2026-03-13 |
| 4    | m3  | Cara  | Pune  | Ravan  | drama  | 128      | Beta | 8    | 80    | Joseph | 120    | 2026-03-13 |
| 5    | m4  | Divya | Nashik| Sahib  | classic| 141      | Alpha| 6    | 120   | Meera  | 0      | 2026-03-12 |

paid_on values are OUR OWN pins (the shipped fee DDL has `paid_on date`).

## THE FD SET (the club's business rules, minimal cover, 6 FDs)

- F1: mid -> mname, mcity
- F2: ftitle -> fgenre, fminutes
- F3: hall -> seats, cname
- F4: (mid, ftitle) -> amount, paid_on, slip   [the fee key + slip is 1:1 with the fee]
- F5: slip -> mid, ftitle
- F6: ftitle -> hall, hour   [THE SEASONAL RULE: one fixed screening per film this season]

PINNED CENSUS (all computed by pin_check_db5.py — your engine recomputes):
- closures: mid+ = 3 attrs {mid, mname, mcity}; ftitle+ = 7 attrs {ftitle,
  fgenre, fminutes, hall, hour, seats, cname}; (mid,ftitle)+ = ALL 13;
  slip+ = ALL 13; hall+ = 3 attrs {hall, seats, cname}.
- candidate keys (full lattice walk): EXACTLY TWO — {slip} and {mid, ftitle}.
  Prime attrs = {slip, mid, ftitle} (3); non-prime = the other 10.
- 2NF: exactly 3 partial FDs w.r.t. {mid, ftitle}: mid -> mname, mcity;
  ftitle -> fgenre, fminutes; ftitle -> hall, hour (6 non-prime RHS columns
  total). No partial is possible w.r.t. {slip}. The ledger is NOT 2NF.
- 2NF decomposition: member2(mid, mname, mcity) 3 attrs; film2(ftitle,
  fgenre, fminutes, hall, hour, seats, cname) 7; fee2(slip, mid, ftitle,
  amount, paid_on) 5. Union covers all 13. member/fee split lossless (common
  mid; mid -> member); film/fee split lossless (common ftitle; ftitle ->
  film); the DIRECT member/film pair has an empty common (the fee bridge
  carries the 3-way union).
- 3NF: film2 carries exactly ONE violation: hall -> seats, cname (hall not a
  superkey, seats/cname non-prime). Split film3(ftitle, fgenre, fminutes,
  hall, hour) 5 + hallinfo(hall, seats, cname) 3 — lossless via hall.
  member2, fee2 are 3NF-clean.
- BCNF: every table clean (each FD's LHS is a superkey of its table). The
  BCNF schema = 4 tables: 3+5+3+5 = 16 attr slots.
- FD preservation: ALL 6 FDs survive the BCNF projection (6 of 6) — this
  schema is dependency-preserving.
- THE SEASONAL PROBE (drop F6, add slip -> hall, hour): the key census HOLDS
  at two ({slip}, {mid, ftitle} — the slip bridges the screening); ftitle+
  drops to 3; hall/hour migrate to the slip's side; the partial census drops
  to 2. The FD set is the schema's argument.
- ANOMALY ARITHMETIC: Cara's city move touches 2 rows (Ana's touches 1);
  the missed-row update leaves Pune on slip 4 vs Mumbai on slip 3. Redundant
  fact-copies: city 2 (5 cells / 3 distinct), genre 3, minutes 2, hall 2,
  hour 3, seats 2, caretaker 2, member-name 1 — TOTAL 17. BCNF storage on
  the same world: member 4x3=12 cells, film 3x5=15, hallinfo 3x3=9, fee
  5x5=25 = 61 cells vs the ledger's 65. SCALING LAW: ledger 13S cells vs
  BCNF 36+5S; crossover S = 4.5 (S >= 5 wins); at S=20: 260 vs 136; at
  S=100: 1300 vs 536; per-new-slip ratio 13/5 = 2.6x.
- INSERT anomaly: an unscheduled film fills only 3 cells (10 of 13 null);
  a scheduled film with no fee fills 7 (6 null); the BCNF film table takes
  the same film with ZERO nulls (a full 5-cell row).
- DELETE anomaly: deleting slip 5 (Divya's 0 fee) loses the ONLY Nashik row
  and Divya's name; Sahib survives via slip 1.
- 1NF: the ledger IS 1NF (every cell atomic) — the problem is redundancy,
  not atomicity. Anti-example: Ana's phones packed as "555-0101, 555-0102"
  in one cell defeats where phone = '555-0102'.

## THE CIRCLE WITNESS (BCNF's dependency-loss, lesson 5.3 only)

circle(mid, genre, cid): (mid, genre) -> cid; cid -> genre. Instance (5 rows):
(m1, classic, c1), (m1, drama, c2), (m2, drama, c2), (m3, classic, c1),
(m3, drama, c2). The club's film circles: each membership names its circle's
curator; each curator (staff, NOT a member) leads exactly one genre's circle.
PINNED: exactly 2 candidate keys {mid, genre} and {mid, cid}; cid alone is
NOT a key (cid+ = 2 attrs); all 3 attributes are prime; exactly ONE BCNF
violation (cid -> genre). BCNF split: R1(cid, genre) + R2(mid, cid) —
lossless (common cid; cid -> R1). Preservation: cid -> genre survives (in
R1); (mid, genre) -> cid is LOST — the census is 1 of 2. The 3NF route keeps
the whole circle at the redundancy price. THE EXAM TRADE: BCNF = lossless
always, preservation NOT guaranteed; 3NF = both, at the price of redundancy.

## THE 4NF ECHO (lesson 5.4 only)

member_sheet(mid, mname, phone, companion) for Ana: phones 555-0101
(landline) + 555-0102 (mobile) x companions Ria + Tavish = 4 rows; each
phone co-occurs with each companion (the cartesian signature); the two
independent fact sets need only 2 + 2 = 4 stored facts; the 4NF split
member_phone(mid, phone) + companion(mid, name) stores 4 rows with zero
co-occurrence redundancy and RECOVERS the shipped ch.4 tables.

## Format contract (BOOK_FORMAT essentials)

- Block types you may use: para, heading, callout (insight/warn/definition/
  theorem/historical/exam), terms, equation, derivation, example, figure
  (inline SVG string), table, list (marker 'roman' for example runs),
  quiz (5 questions), exercises (15 questions L1..L6 = 2/3/3/3/2/2 with
  steps-array solutions), formula, algorithm.
- Every exercise `solution` is a steps ARRAY (Cengage chain: first line sets
  up, one move per line, connective-led lines get the tag column, final
  `answer:` line — never "Answer:" prefix text, no step numbers).
- Quiz: 5 items, `answer` = option INDEX, `explain` says why wrong options
  fail. YOUR KEY IS PINNED in your spec — arrange the options so the correct
  answers sit at the pinned indices.
- The result-box convention: derivation `result` math inside `$...$` with
  SHORT clauses; `title`s and step `label`s render PLAIN (no $...$).
- Inline math in paras/table cells: `$...$` KaTeX. TeX commands in TS string
  literals need DOUBLE backslashes (`\\rightarrow`). In SVG text: PLAIN text
  only — no $, no markup; minus is U+2212 '−'; no caret `^` (superscripts in
  plain text use Unicode superscripts like 2ⁿ; in math use KaTeX).
- Figures: self-contained SVG strings (viewBox, aria-label), the DLD slate
  palette ONLY (11 hexes below), font ui-sans-serif system-ui, text with
  white stroke halo (stroke #ffffff stroke-width 3 paint-order stroke).
  >= 4 body figures + >= 3 SOLUTION figures per lesson.
- Terms: 5-8 term/def pairs per lesson (feeds flashcards).
- concepts: 5-8 phrases. objectives: "by the end you will..." list.
- sources: cite the keys cs-db-sks7e-ch7, cs-db-gate-s9, cs-db-ugcnet-u4.

## THE DLD SLATE PALETTE (11 hexes — the ONLY colors any figure may use)

ink #1e293b, mid #64748b, slate #334155, sep #94a3b8, panel #e2e8f0,
teal #059669, blue #2563eb, violet #7c3aed, amber #d97706, red #dc2626,
white #ffffff. NO other hex anywhere in your SVGs. No blue/indigo rule does
NOT apply to the CS shelf (the slate census is the CS palette — blue
#2563eb IS a member).

## Hard floors (the verifier enforces)

- >= 6300 counted words of body prose per lesson (the site's counter counts
  words in para/heading/callout/terms/example/table/list/quiz/exercise/
  derivation text — write ~7000 raw to be safe).
- 15 exercises, levels exactly L1,L1,L2,L2,L2,L3,L3,L3,L4,L4,L4,L5,L5,L6,L6
  (2/3/3/3/2/2), every one with a full steps-array solution.
- 5 quiz items with the pinned key. >= 4 body + >= 3 solution figures.
- Lesson id as pinned in your spec; prerequisites exactly as pinned.

## Part-file shape (the assembler stitches on this)

```ts
import type { Lesson } from '../../../src/data/library/types'

const lessonDb5X: Lesson = { id, number: '5.N', title, ...blocks }
export { lessonDb5X }
```
- Keep your helper consts (palette, svg helpers) module-private with your
  seat suffix (c5A, db5ATxt, ...) so no cross-seat name can collide.
- SVG helper pattern (copy and suffix-rename):
  `const db5XTxt = (x,y,s,size=12.5,color=c5X.ink,anchor='middle',weight='600') => ...`
  building `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" ...>`.
- No lone backslash-letter anywhere; TeX inside TS strings double-backslashed.
- Word count: aim 6800-7500 raw words. Quality > padding: every number from
  the pinned census, every claim earned.

## Hygiene laws (amendments 15/16 + the raw-TeX repair)

- No caret `^` in any PLAIN text (SVG text, table cells, quiz fields,
  captions, concepts, objectives, titles). Use Unicode superscripts (2ⁿ, 10²)
  or wrap in $...$ KaTeX.
- SVG text elements: plain text, U+2212 minus '−', no raw tags inside.
- No retired hexes; no olive/gray muted palette; the DLD slate 11 only.
- Labels >= 11px font-size; never overlap text on strokes (the white halo
  helps); audit your own figure layout at 390px AND 1280px mentally.
- Every figure referenced by surrounding prose; captions teach.
- No emoji anywhere. No "TODO". No placeholders.
