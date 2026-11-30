# ENGLISH CH01 MASTER PLAN — "The Ladder and the Basics"

LANG RUN 1 (2026-12-01, the language lane's first fire). Book #1 of the Languages
shelf: `english` (10 chapters / 173 planned lessons, `eng-` id prefix verified
unused). This chapter opens the whole shelf.

## 1. THE CENSUS RECONCILE — the honest FOUR-lesson shape

`book.ts` ch.1 carries 14 plannedLessons lines. The chapter summary names exactly
four pedagogical moves (the ladder / the placement / the sentence / the method);
the other ten lines are TOC leaks from other registers, dispositioned here:

| Planned line | Verdict | Disposition |
| --- | --- | --- |
| The CEFR's Six Rungs | KEEP | seat 1.1 |
| Where the Reader Starts | KEEP | seat 1.2 |
| The Sentence's First Anatomy | KEEP | seat 1.3 |
| The Learning Method's Register | KEEP | seat 1.4 |
| Ing and to … | Murphy-unit leak (EGU units 53-54 territory) | trim — ch.3 grammar-core territory |
| Be/get used to … (I'm used to …) | Murphy-unit leak (EGU unit 94) | trim — ch.3 |
| Countable and uncountable | Murphy-unit leak (EGU units 69-70) | trim — ch.2 |
| The phonetic alphabet | cross-register leak | trim — ch.7 'The Pronunciation Engine' territory |
| Apposition | Murphy-unit leak | trim — ch.2/3 |
| Fractions and decimals | Murphy-unit leak | trim — ch.2 numbers territory |
| Addresses | Murphy-unit leak | trim — ch.2 |
| The order of other elements in the sentence: general principles | Murphy word-order unit leak (EGU unit 49) | trim — ch.2 |
| Points | Drive-TOC leak (math artifact) | trim |
| Describing Where Things Are | Drive-TOC leak (ESL picture-dictionary section header; ch.2 carries the sibling 'Describing Two Activities') | trim |

At the close the Z census asserts `plannedLessons: []` and every trimmed line
GONE from `book.ts` (the wh-ch01 / mech-ch04 reconcile law). 4 seats, no unit
review (the chapter plan calls none — the wh ch.1-3 precedent).

## 2. RESEARCH GROUND (v9.2 amendment 9 — books AND internet, ≥2 independent refs, ≥1 real book; all verified LIVE this run, URLs in SOURCE_LOG.md)

Real books (the three poles named by the 2026-11-16 planning pass, re-grounded):
- `murphy-egu-5e` — Raymond Murphy, *English Grammar in Use* 5th edition (Cambridge
  2019): **145 units**, one point per unit, "self-study reference and practice book
  for intermediate learners"; the diagnostic study guide ("Which units do you need").
  Confirms the Murphy-unit leaks above are EGU register lines, not chapter-1 content.
- `swan-peu` — Michael Swan, *Practical English Usage*: the usage-reference pole.
- `norman-lewis-wpme` — Norman Lewis, *Word Power Made Easy*: the vocabulary pole,
  the session teach-test-retest structure.
- `krashen-principles-practice` — Stephen Krashen, *Principles and Practice in
  Second Language Acquisition* (1982, sdkrashen.com hosts the full text): the
  acquisition-learning hypothesis, the input hypothesis (comprehensible input i+1),
  the affective filter. The method lesson's spine.

Web ground (all opened/verified 2026-12-01):
- `cefr-coe-table1` — coe.int global scale Table 1: the six can-do summaries
  (A1 "Can introduce him/herself and others…" through C2 "Can understand with ease
  virtually everything heard or read"); six levels A1-C2, three broad bands
  (Basic / Independent / Proficient User). STUDY-NEVER-REPRODUCE: paraphrase, short
  attributed phrases only.
- `cefr-companion-2020` — Companion Volume 2020: added mediation, online
  communication, plurilingual/pluricultural competence (recorded on ielts.org's
  CEFR page).
- `ielts-scoring` — ielts.org scoring page: band 0-9 with the skill labels
  (9 Expert, 8 Very good, 7 Good, 6 Competent, 5 Modest, 4 Limited, 3 Extremely
  limited, 2 Intermittent, 1 Non-user, 0 Did not attempt); overall = average of the
  four skills rounded to the nearest half band, **.25 rounds UP to the half band,
  .75 rounds UP to the whole band**; official worked examples A/B/C (pinned in the
  pin checker); scores valid 2 years.
- `ielts-cefr` — ielts.org "IELTS and the CEFR": overall-band mapping 4.0-5.0 → B1,
  5.5-6.5 → B2, 7.0-8.0 → C1, 8.5-9.0 → C2; no official mapping below B1; mapping
  is for OVERALL bands (not skill bands); IELTS is deliberately not a level-based
  test; C1 = "the most widely accepted level for admission to universities in
  English-speaking countries".
- `toefl-2026-scale` — ets.org score-scale update: **January 2026** TOEFL iBT moved
  to a 1-6 scale in half-band steps aligned to CEFR (1/1.5→A1, 2/2.5→A2, 3/3.5→B1,
  4/4.5→B2, 5/5.5→C1, 6→C2); total = average of the four sections rounded to the
  nearest half band (5.125→5, 5.25→5.5); comparable 0-120 totals (the legacy
  sum-of-four-0-30-sections scale) ride score reports for two years.
- `cambridge-glh` — Cambridge English support page: cumulative guided learning
  hours from beginner: A1 90-100, A2 180-200, B1 350-400, B2 500-600, C1 700-800,
  C2 1,000-1,200; ~200 hours per level step; exam ladder A2 Key / B1 Preliminary /
  B2 First / C1 Advanced / C2 Proficiency; C1 Advanced scale score 180-199.
- `wals-81a` — WALS feature 81A (Order of Subject, Object and Verb), total 1,376
  languages: SOV 564 (40.99%), SVO 488 (35.47%), VSO 95 (6.90%), VOS 25 (1.82%),
  OVS 11 (0.80%), OSV 4 (0.29%), no dominant order 189 (13.74%). English SVO;
  Hindi/Japanese/Korean SOV; Modern Standard Arabic canonically VSO; German SVO
  with the V2 wrinkle.
- `ebbinghaus-murre-dros-2015` — Murre & Dros, PLOS ONE 2015: successful replication
  of Ebbinghaus' savings method (one subject, 70 hours, intervals 20 min - 31 days);
  the classic savings table: 58% (20 min), 44% (1 h), 36% (9 h), 34% (1 day),
  28% (2 days), 25% (6 days), 21% (31 days).
- `sm2-wozniak` — the SM-2 spaced-repetition algorithm (Wozniak 1987, the Anki
  default): intervals 1 day, 6 days, then previous interval × ease factor
  (default 2.5).

Drive census: the 2026-11-16 survey's honest record stands — **no
language-learning collection on the Drive**; `temporary-references/` is empty
(this run's sandbox recycled it). The internet + the banked survey records are
the ground.

## 3. THE FOUR SEATS

Every seat: `part-eng10N.ts` ≥ 6,000 words (house floor), ≥ 4 body figures +
≥ 3 solution figures (computed SVGs; no text in raster; KaTeX double-backslash
law), quiz 5 items / 4 options (keys pinned below), exercises L1-L6 with worked
solutions (Cengage chain), `sources` keys from §2, concepts 5-8, objectives.

- **1.1 `eng-cefr-six-rungs` — The CEFR's Six Rungs** — quiz key [1,3,0,2,3].
  The framework: 2001 → 2020 Companion Volume; six levels, three broad bands;
  the global-scale can-dos per rung (paraphrased, attributed); the ladder as
  can-do not years; the exam ladder mapped on the rungs (Cambridge GLH table +
  exam ladder; IELTS 0-9 + rounding + official mapping + the not-level-based
  honesty; TOEFL's Jan-2026 1-6 scale + legacy 0-120); the 200-hour step
  arithmetic; this book's own chapters placed on the ladder.
  Figures: (F1) the six-rung staircase with the three bands; (F2) the GLH
  cumulative-hours bar chart (computed from the table); (F3) the exam↔rung
  mapping chart (Cambridge + IELTS ranges + TOEFL 1-6); (F4) the IELTS rounding
  flowchart (.25→half-up, .75→whole-up) with the three official worked examples;
  solution figures per the L-set.
- **1.2 `eng-where-the-reader-starts` — Where the Reader Starts** — quiz key
  [2,0,1,3,0]. The placement question: the can-do self-test (mark what you can
  DO against the descriptors, not years studied); the false-ceiling and
  false-floor traps; the instruments (the GLH table as a rough clock, the exam
  score as evidence — IELTS overall band → rung; the borderline honesty — 6.5
  sits on the B2/C1 border); the starting-rung decision for THIS book (grammar
  core B1-B2 territory — Murphy's own book is intermediate; vocabulary from A2;
  exam chapters B2+); the honest overestimation census; the two-year score
  validity note.
  Figures: (F1) the self-test decision tree; (F2) the borderline-zones chart
  (the B2/C1 border at 6.5-7.0 IELTS); (F3) the placement-instruments comparison
  table-figure; (F4) the "hours are a clock, not a promise" chart (GLH ranges as
  bands, the variance note).
- **1.3 `eng-sentence-first-anatomy` — The Sentence's First Anatomy** — quiz key
  [3,1,2,0,2]. The sentence as the unit; the SVO core; the capital-and-full-stop
  covenant; word order carries meaning in English ("Dog bites man" vs "Man bites
  dog") — the analytic-language point; the world's word orders (WALS 81A counts,
  computed bar chart; English SVO; Hindi/Japanese/Korean SOV, MSA VSO, German's
  V2 wrinkle — the contrastive notes); the clause's expansion (the five basic
  patterns SV / SVO / SVC / SVA / SVOO + the two compounds SVOC / SVOA — OUR OWN
  teaching census, pin-checkable); the parts-of-speech cast preview (the full
  census is ch.2's seat).
  Figures: (F1) the SVO anatomy diagram; (F2) the WALS word-order bar chart
  (computed 564/488/95/25/11/4/189 of 1,376); (F3) the five-pattern gallery;
  (F4) the boundary covenant panel (capital … full stop) with the run-on repair;
  solution figures per the L-set.
- **1.4 `eng-learning-method-register` — The Learning Method's Register** — quiz
  key [0,2,3,1,1]. The method's ground: Krashen's acquisition vs learning and
  comprehensible input i+1 (paraphrase + attribute); the forgetting curve
  (Ebbinghaus savings table + the 2015 replication) and the spaced-repetition
  counter (SM-2: 1 day, 6 days, × ease factor ~2.5 — computed interval table);
  the four skills from day one; the daily-hours arithmetic (30 min × 365 =
  182.5 h/year ≈ one ~200-hour rung — brute-forced); the tools' honest census
  (graded readers, SRS, shadowing, the monolingual-dictionary turn); the three
  poles named (Murphy 145 units as the grammar pole with the diagnostic guide;
  Lewis's sessions as the vocabulary pole; Swan as the usage pole); the book's
  own method (each chapter an instrument; input + drills + the exam door).
  Figures: (F1) the forgetting-curve plot (computed exponential-savings points
  from the table); (F2) the SM-2 interval timeline (1, 6, 15, 37, 94 days at EF
  2.5 — computed); (F3) the i+1 input diagram; (F4) the four-skills wheel with
  the input/output split; solution figures per the L-set.

## 4. INTEGRATION PLAN

1. `scripts/assemble_eng1.py` (the assemble_hss1.py pattern): wrap each
   `part-eng10N.ts` whole as lesson N of `src/data/library/books/languages/english/ch-01.ts`;
   byte-identical palette/helper re-definitions dropped from parts 2-4 (part 1
   owns the shared helpers; the later parts reuse `c11`/`f11` names as their own
   scoped consts ONLY if renamed — the assembler enforces); chapter tail para;
   `chapter1` export with status 'complete', `lessons: [lessonEng101..104]`,
   `plannedLessons: []`.
2. `scripts/verify-english-ch01.ts` wraps the four v-files as sections + the Z
   census (import present, plannedLessons [], the 10 trimmed lines ABSENT from
   book.ts, quiz keys, word counts ≥ floor, figure counts ≥ 4 body + 3 solution).
3. `book.ts` swap: chapter1 import replaces the inline ch.1 object; status
   'in-progress'; the 10 trimmed lines gone.
4. Gates: `bun run lint`; `tsc --noEmit` (0 NEW english errors; sibling wip
   blocks ride untouched); verifier green; `bun run lib:pack` + `lib:check`;
   dev server restart + lesson routes 200 ×4 + KaTeX-error probe 0; e2e ×4
   lessons ×3 viewports (quiz keys 5/5, solutions expand, figures render, no
   overflow 390/1280, dark); VLM light+dark sweep (labels ≥ 30 px off strokes).

## 5. RUN DISCIPLINE

Bank-first COMMIT-EARLY (master plan + pin checker + specs) before the swarm.
At most TWO seats in flight; staged writes (skeleton, then append); empty/dead
seat → SOLO relaunch; 35-minute law ends the run clean; push per step 7 with the
one-time-URL PAT; WORKLOG records everything token-free.
