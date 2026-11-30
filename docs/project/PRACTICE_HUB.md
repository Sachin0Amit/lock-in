# Practice — ONE unified surface: Launch Deck · Mistake Bank · Progress

Added 2026-11-08 (feature run, after the Revision Hub and the palette
brightening), advanced 2026-11-09 (per-exam sections, numerical type-in
questions, the CAT calculator, per-question timing and refresh-safe
sittings), advanced 2026-11-30 twice — first the **Exam Composer**
(owner chat directive "implement exam composer"), then the
**CONSOLIDATION** (owner chat directive: "remove those 4 [tabs] and make a
single which have all those features integrated, removing the useless
things and keeping the useful things"). The fifth primary surface of the
app (`/practice`, nav "Practice") is now ONE page with three zones and
**no tabs**: a **Launch Deck** (scope × mode → one Start button — every
launch path the old Compose / Mock exams / Drill tabs had, plus new
unit-scoped drills), the **Mistake Bank**, and **Progress** (readiness +
attempt history) — all fed by the same data spine as the Revision Hub.

**CORE PRINCIPLE: NO NEW CONTENT, ONLY NEW COMBINATION.** Papers are
re-combinations of the written library's own quiz and exercise
questions (referenced by stable keys), graded server-side, with every
derived number traceable to a pure function. Nothing is copied from
real past papers; exam formats are approximate and labelled; scopes are
provisional and their gaps are listed, never hidden.

## The consolidation (2026-11-30, owner directive: one single feature)

The five former tabs (Compose · Mock exams · Adaptive drill · Mistake
Bank · Readiness) became **one surface**. Kept: every launch path, the
honest unit map, the SRS mistake review, the readiness arithmetic, the
sitting resume, the attempt history. Removed as duplicative: the tab
shell and its cross-tab launch plumbing, the 28-card preset census wall
(the deck's exam census + real-format panel carry the same facts at the
moment of choice), the separate Readiness exam cards, the intro
paragraph per tab, and the **duplicated difficulty-band selector**
(exactly one now, inside the deck). The deck's matrix is honest about
where modes exist: timed papers need an exam format (any registry exam
with a researched preset, or the whole-library Library Sweep); weakest
chapters and one book are drill-only scopes; **unit-scoped drills**
(new) let the exam syllabus scope pair with the quick-drill mode too.
Real-format papers never depend on unit selection — the preset's
researched chapter scope owns the draw (most registry exams map 0 units
through the fine matcher while their preset chapters are written);
My-format papers and unit drills draw lesson-precise from the selected
units.

## The Exam Composer capability (2026-11-30, now the deck's exam scope + My format)

Map any researched exam's syllabus to your written library and compose
your own paper from it:

- **Syllabus → lesson mapping (honest):** every registry exam with a
  researched mathematics section (44 exams / 215 syllabus units at the
  2026-11-30 census, from `EXAM_REGISTRY.json` via the generated
  `src/data/exams/registry-units.ts` — regenerate with
  `bun run scripts/gen-exam-units.ts`) has each unit matched against
  the written library by the Custom Book Builder's own discovery
  matcher (exact title → academic synonyms → concept/term hits →
  partial overlap; whole-chapter/book expansions included). Each unit
  shows its status chip (covered / partly covered / not written yet),
  its matched lessons with locations and scores, and its question-pool
  count. Unwritten units are listed openly and contribute nothing.
- **Compose your format:** pick the units (covered ones pre-selected),
  set MCQ count (5–60), numerical-value count (0–20, type-in graded),
  duration (5–240 min), marks per correct (1–8), negative marking
  (0–4), and the difficulty band — then compose. The paper draws ONLY
  from the selected units' lessons (lesson-precision scope, not
  chapter-wide).
- **The composed key codec** (`src/data/exams/composed.ts`): the whole
  spec serializes into one stable preset key
  (`composed:<examId>:<unitMaskB36>:<mcq>-<numeric>:<mins>:<marks>-<negative>`)
  — so the existing machinery works unchanged: deterministic seeded
  generation, server-side re-grading on submit (per-section marking),
  refresh-safe sittings, attempt history (`findExamPreset` parses
  composed keys back into a full preset view).
- **Per-unit coverage report:** every finished composed attempt reports
  per-syllabus-unit tallies (correct/wrong/total with accuracy bars) in
  the results screen — `unitBreakdownOf` maps each question's lesson
  back to its owning unit.
- **Engine:** `src/lib/practice/composer.ts` (server, memoised; also
  exports `lessonsOfUnits` — the lesson-precision scope shared by
  composed papers AND unit-scoped drills); API `GET
  /api/practice/compose` (the overview), papers via the existing
  `POST /api/practice/paper` with the composed key; UI the Launch Deck
  (`src/components/practice/launch-deck.tsx` — exam scope + Timed paper
  + My format). Honesty rules unchanged: exam-style items only, never
  past-paper questions; formats are the learner's own and labelled
  "Custom · <exam>" everywhere. **Codec fix (2026-11-30):** `composeKey`
  had emitted `composed::<examId>:…` (double colon) since its landing —
  keys built by the UI failed to parse back and every UI-composed paper
  400'd while hand-built API keys worked; the unified-deck e2e (which
  clicks the real button) caught it, the codec now joins parts AFTER the
  prefix, and `verify-practice` B2g asserts the round-trip forever.

## What the user gets

1. **Timed papers** (the deck's paper mode) — **28 preset papers
   (2026-11-15 census)** across every exam family the registry research
   covers, selectable in the deck's exam census (searchable, grouped by
   family, readiness chips) (General practice · University entrance · Engineering
   entrance · School-leaving · Postgraduate · Management · Government &
   defence · Professional · Mathematics entrance · Olympiad & contests):
   the original six (Library Sweep, JEE Main, CUET UG, CAT, SSC CGL,
   NDA) plus the 2026-11-15 exam-topic coverage pass — JEE Advanced,
   UPSC CSAT, GATE (1-mark/2-mark MCQ + NAT type-in), UGC NET Paper 1,
   CA Foundation, ISI B.Stat/B.Math, SAT (MCQ + grid-in type-in), ACT
   (half-length), GRE, GMAT, A-Level Pure, IB AA/AI core, Gaokao
   (choice + fill-in), Korean CSAT, EJU Course 1, TMUA Paper 1, Oxford
   MAT (the multiple-choice sheet), STEP (answers-only), AMC 12, AIME
   (integer-answer set), Euclid, and an IMO topic set — each served in an
   authentic **CBT (computer-based test) shell** modelled on the real
   exam interfaces (the NTA/JEE/NEET/SSC conventions): an instructions
   screen with the palette legend explained and a declaration checkbox
   (the timer does not start until "I am ready to begin"); a primary-
   coloured header strip with the paper name, candidate chip and a
   HH:MM:SS countdown (red + pulse in the last 5 minutes, auto-submit
   at zero); a two-column body with the question pane (radio options
   numbered 1–4, marks +4/−1 per question, and the classic **Clear
   Response / Mark for Review &amp; Next / Save &amp; Next** action
   bar) beside a right-hand **question palette** with the real CBT
   button states — answered (green), not answered (red), marked for
   review (violet), answered &amp; marked (violet + green tick), not
   visited (grey), current (highlight ring) — plus a live-count legend
   and an NTA-style submit-confirmation modal (state-count table,
   negative-marking warning). Mobile keeps the palette behind a
   floating drawer button. Keyboard: ←/→ move · 1–4 answer · M mark ·
   C clear. Honest negative marking graded SERVER-side (`scorePaper`:
   correct +marks, wrong −|negative|, skipped 0; self-marked free
   responses never score). Results view: score + percent + time, the
   **difficulty calibration read-out** (band, pool difficulty,
   difficulty-weighted accuracy, calibrated-question count), per-
   chapter weakness breakdown (weakest first), full question review
   with per-question difficulty chips, wrong answers sent to the
   Mistake Bank, attempt persisted to history.

   **Per-exam sections (2026-11-09):** papers now carry the real exams'
   own section structures, generated and scored per section — **JEE
   Main** is Section A · 20 MCQ (+4/−1) + **Section B · 5 numerical
   value questions you TYPE IN** (+4/−1), **CAT** is 14 MCQ (+3/−1) +
   8 **TITA "type-in-the-answer" questions (+3, no negative)** with
   the real exam's on-screen calculator; the CBT shell shows section
   tabs like the real clients, and the palette lists the ACTIVE
   section's questions. Numerical questions draw from the library's
   own exercise questions whose answer carries exactly ONE number
   (`numericAnswerOf` — 234 questions qualify today; multi-number
   prose answers are honestly excluded) and are auto-graded numerically
   (`parseNumericInput` accepts decimals, thousands commas and simple
   fractions like 3/4; matching is exact to 1e-6 relative — decimals
   and fractions both count). Per-question marks chips show each
   section's own marking, the submit modal counts states PER SECTION,
   and the results carry a per-section scores table.

   **Per-question timing + refresh-safe sittings (2026-11-09):** the
   runner banks seconds per question (flushed on every navigation and
   at submit); the attempt stores them and the results show a time
   analysis (mean per question, slowest three with their outcomes) plus
   per-question time chips in the review. The whole sitting autosaves
   to localStorage — an accidental refresh offers **Resume paper** with
   answers, marks, visits and per-question time restored and the
   countdown honestly recomputed from the wall clock (time away
   counts, like a real CBT; a fully-expired sitting is discarded at
   load).

   **Exam-topic coverage census (2026-11-15, owner directive: “make
   sure different exams topics are also covered”):** every registry
   entry with a researched mathematics section now ships a preset the
   moment at least one of its units has meaningful written coverage —
   26 of the 30 researched-maths ids are served by 27 registry-backed
   presets; the four whose maths is entirely unwritten (IIT JAM, AP,
   Putnam, FE/NCEES) sit in the NOT_YET_SERVED ledger inside
   `scripts/verify-exam-coverage.ts` with reasons, and the 13
   not-applicable + 13 adjacent entries are accounted for as such.
   Section shapes reuse the existing machinery: GATE mirrors its real
   1-mark/2-mark MCQ + NAT tiers, SAT its multiple-choice + grid-in
   modules, Gaokao its choice + fill-in volumes, AIME/STEP/Euclid run
   answers-only type-in papers. Scopes stay provisional chapter maps
   over the WRITTEN library (FM · ANS · EA · AA) with every pending
   topic in `caveats`; explicit scope lists are reviewed per library
   expansion.
2. **Quick drills** (the deck's drill mode) — targets the study
   ledger's weakest chapters (server-side `autoFocusChapters` reuses
   `scoreQueueItem`: forgetting risk, overdue days, low mastery — top 5,
   with the queue's own reason strings shown), one book, the whole
   library, **or the selected syllabus units of any registry exam (NEW
   2026-11-30: `drill.focus: 'units'` scopes lesson-precise through
   `lessonsOfUnits`, the same mapping the composer uses — attempts store
   the stable `drill:units:<examId>:<maskB36>` key and the runner names
   the chosen units honestly)**; 5/10/20 questions, MCQ + free-response
   mix. One question at a time: MCQs grade
   instantly with the explanation; exercises reveal the worked solution
   and trust an honest self-mark ("I got it" / "I missed it"). End
   summary: accuracy, chapters touched, misses → Mistake Bank,
   per-lesson quiz-quality signals → the study ledger (same path as
   reader quizzes).
3. **Mistake Bank** (a zone of the unified surface) — every wrong quiz
   answer in the reader, every drill/exam miss, and every self-reported
   exercise miss becomes ONE spaced-repetition card per question
   (SM-2-lite via the same `srs.ts`; Again/Hard/Good/Easy buttons;
   "Again" resets, two CONSECUTIVE good reviews retire a card; a correct
   retake in the reader retires it immediately — same stable question
   key). Due / upcoming / retired views with stats and a resolution
   progress bar.
4. **Progress** (a zone of the unified surface, merging the old
   Readiness tab with attempt history) — per book and per library:
   **readiness = coverage × mastery × freshness** (coverage = share of
   lessons in the ledger, a chapter-level mark covers its whole chapter;
   freshness = 100 − forgetting risk; unstudied → exactly 0, the number
   never flatters). Per-chapter drill-down per book (compact rows); the
   exam-side readiness numbers (plain + difficulty-weighted, pool mix,
   calibrated count, YOUR weighted accuracy, caveats) ride the deck's
   census rows and the real-format panel at the moment of choice instead
   of separate cards. The **difficulty-weighted readiness** re-weighs
   chapter scores by question-pool difficulty (harder chapters weigh up
   to 2×). Recent attempts from BOTH modes (papers + drills) share one
   history list; a saved sitting surfaces as the page-level resume
   banner.

5. **Difficulty calibration (data-derived)** — no new data collection:
   every finished `PracticeAttempt` already stores per-question
   outcomes, and those are pooled into per-question difficulty scores
   — the classic inverted p-value (1 − correct-rate) smoothed toward a
   prior with Bayesian pseudo-counts (α = 3). The prior is honest by
   construction: exercise levels L1..L6 map to a correctness ladder
   (0.85 → 0.30), quiz MCQs default to 0.55; zero attempts → the prior
   exactly, labelled "est." in the UI. Skips are excluded — an
   unanswered question is not evidence. Difficulty feeds three places:
   **paper bands** (Warm-up / Standard / Exam-level — "the JEE-level
   set"; each chapter contributes its easiest or hardest questions
   first, papers stay chapter-balanced and duplicate-free), **weighted
   accuracy** (each answered question weighs max(1, difficulty) — hard
   questions count more, shown on results and readiness), and the
   **difficulty-weighted readiness** above. Pooled stats are
   install-wide (a property of the question, not the user; only
   aggregate correct-rates, never identities) with a 15-second cache.

## Honesty rules (the feature's contract)

- Questions come ONLY from written library content; presets declare
  `scope: '*' | explicit chapter keys` over WRITTEN chapters — pending
  topics appear in `caveats` and in the UI, never silently.
- Formats (duration/questions/marking) are approximate public shapes,
  labelled `formatNote`; EXAM_REGISTRY.json research stays the backlog.
- Answers travel with the paper (self-study trust model, same as reader
  quizzes) but the SUBMIT endpoint re-grades server-side and stores the
  authoritative score; attempts store answers + derived numbers only
  (papers regenerate deterministically from presetKey + seed).
- Self-marked free responses count toward accuracy but never toward the
  score (prose is never graded).

## Architecture

```
src/data/exams/presets.ts      28 exam presets across every registry
                               family (formats, provisional scopes,
                               caveats, registryId links) with
                               per-section question types + marking
                               (JEE A/B, CAT MCQ/TITA + calculator,
                               GATE 1/2-mark + NAT, SAT MCQ + grid-in,
                               Gaokao choice + fill-in, AIME/STEP/Euclid
                               answers-only) + EXAM_CATEGORY_GROUPS
                               display grouping (2026-11-30: extended to
                               the registry-only categories —
                               law-entrance → University, banking →
                               Government & defence, pg-entrance-
                               mathematics → Mathematics entrance — so
                               the deck's 44-exam census never shows an
                               'Other' bucket; the preset partition the
                               coverage verifier pins stays exact)
src/data/exams/composed.ts     the composed-key codec (composeKey /
                               parseComposedKey / composedPreset; the
                               2026-11-30 double-colon fix + B2g
                               round-trip gate)
src/lib/practice/
  types.ts                     isomorphic contracts (+ DifficultyBand,
                               DifficultyInfo, difficulty fields on
                               PaperMeta / QuestionResult /
                               SubmitResponse / ExamReadiness; sections
                               on PaperMeta / ExamPresetView; value /
                               section / secs on AnswerOutcome;
                               SectionScore / PaperSection shapes)
  engine.ts                    pure: mulberry32 RNG, chapter-balanced
                               paper generation (no duplicates, seeded,
                               OPTIONAL band targeting — warmup/challenge
                               sort each chapter pool by calibrated
                               difficulty; numericOnly pools for type-in
                               sections), scorePaper marking (flat OR
                               per-section bySection with paper-index
                               ranges so skipped questions still land in
                               their own section), parseNumericInput /
                               numericAnswerOf / numericMatches (type-in
                               grading), chapterBreakdown, difficultyPrior /
                               difficultyOf (p-value + shrinkage) /
                               bandOfDifficulty / weightedAccuracyOf /
                               aggregateReadinessWeighted,
                               computeChapterReadiness / aggregate
  questions.ts                 server-side extraction of every quiz +
                               exercise question into ONE pool, keyed
                               `${lessonId}#q<block>.<i>` /
                               `${lessonId}#x<block>.<set>.<i>`
  sitting-store.ts             client-side autosave of an in-progress
                               exam (localStorage; resume + honest
                               wall-clock countdown; expiry discard)
  mistake-service.ts           record/review/resolve/list + validation
                               (questionKey must belong to lessonId)
  practice-service.ts          paper building (exam + drill/auto-focus
                               + UNITS drills (lesson-precision via
                               composer.lessonsOfUnits, stable
                               drill:units:<examId>:<mask> attempt keys),
                               band parameter + difficulty targeting;
                               per-section generation without cross-
                               section repeats), pooledDifficultyStats
                               (aggregate over stored attempts, 15s
                               cache), submit (per-section grade →
                               attempt + mistakes + ledger signals +
                               difficulty enrichment + section scores +
                               time analytics), attempts history,
                               readiness read model (plain +
                               difficulty-weighted)
  client-api.ts                typed fetch helpers (fail-soft nulls)
prisma/schema.prisma           PracticeAttempt (answers+scores, meta
                               seed/questionIds, per-question value/secs
                               in results JSON), Mistake (SRS state +
                               snapshots, unique per user+questionKey)
src/app/api/practice/          readiness · paper (+band) · submit · attempts
src/app/api/mistakes/          list+record · review · resolve
src/components/practice/       the unified surface (2026-11-30
                               consolidation): practice-hub.tsx (the
                               shell — data spine, sitting resume
                               banner, runner overlays), launch-deck.tsx
                               (scope × mode × format + the ONE band
                               selector), mistakes-zone.tsx (SRS
                               review), progress-zone.tsx (readiness +
                               attempts), the CBT exam runner
                               (instructions → paper → results) with
                               section tabs, numeric type-in + keypad,
                               the CAT on-screen calculator, per-question
                               timing and sitting autosave/resume, drill
                               runner, shared bits (dials, option grid,
                               DifficultyChip, formatHMS). The five
                               former tab files are GONE.
Integration: site-chrome (nav + footer), reader blocks.tsx (quiz
finish → wrong answers recorded, correct retakes resolve; exercise
solutions → honest self-report buttons), Revision Progress
recommendations deep-link /practice?book=<id> → the deck opens with
that book pre-selected (One-book scope).
```

### Question keys — the shared spine

`PracticeQuestion.id` IS the Mistake Bank `questionKey` IS the reader's
report key. One wrong answer from any surface lands on ONE card; one
proven retake from any surface retires it.

### Drill auto-focus

`autoFocusChapters` builds chapter-level candidates from the ledger
(chapter entries, or orphan lesson entries aggregated weaker-wins) and
ranks them with the revision queue's own `scoreQueueItem` — the drill
targets exactly what the Revision Hub would prompt. Empty ledger →
honest fallback to the whole library with a stated reason.

### Difficulty calibration

`difficultyOf` is the whole model: `p = (correct + α·prior) /
(attempts + α)` with α = 3, `difficulty = round(100·(1 − p))`.
Data-driven when attempts > 0, prior-only otherwise (honestly labelled
"est." with the attempt count shown as n=…). Papers target a band by
SORTING (not filtering) each chapter pool — warm-up ascending,
challenge descending, tie-broken by question id — so papers never come
up short and stay chapter-balanced. Pooled stats aggregate every
stored attempt on the install; a skip is never evidence. The submit
endpoint re-derives difficulty server-side and attaches it to every
question result; the band on the submit request is display-only
(scores are computed from the answers alone).

### Readiness formula

Per chapter: `readiness = coverage × (mastery/100) × (freshness/100)`.
Books/exams/library: mean over chapters (unstudied drag included).
Components shown separately — the headline number decomposes visibly.
The difficulty-weighted variant re-weighs chapters by `1 + mean
chapter difficulty/100` (up to 2×) — shown beside the plain number,
never replacing it.

## Quality gates (updated 2026-11-30 for the consolidation)

- `bun run scripts/verify-practice.ts` — **286/286 ALL GREEN**
  (2026-11-30; the historical 208/208 + the B2g composed-key
  round-trip gate + the B3g units-drill block: determinism,
  lesson-precision draw, count clamps, the b36-mask attempt key,
  honest focus labels, empty/unknown/unwritten rejections). NOTE: the
  B7d band-ordering check is data-dependent (it re-reads the pooled
  attempt stats and can drift on a dev install with accumulated
  attempts — it failed 2026-11-30 mid-session and passed again after
  the e2e attempts shifted the pool): pool shape + key
  uniqueness, determinism (same seed → same paper; different seed →
  different), count clamps, no duplicates, mcqOnly, chapter balance,
  marking (negative, skips, self-marks unscored), breakdown ordering,
  readiness arithmetic (coverage scaling, mean-of-chapters, zeros),
  **difficulty calibration** (level-ladder priors, shrinkage math
  hand-computed, band boundaries, weighted-accuracy arithmetic,
  weighted-readiness aggregation, band-targeted generation ordering +
  determinism, service band parameters, pooled-stats aggregation,
  skips-excluded, answered-attempts-counted, submit enrichment,
  weighted accuracy, readiness difficulty fields), preset integrity,
  the live-DB Mistake Bank lifecycle (create → re-open →
  Again/Good sequencing → consecutive-good retirement → reopen →
  retake-retire → validation + isolation), and **the sectioned upgrade**
  (A10: parseNumericInput / numericAnswerOf / numericMatches tables,
  numericOnly generation + determinism, type-in grading incl. fractions
  + whitespace-skip + unparseable-wrong, hand-computed per-section
  marking + tallies + skipped-section attribution + no-negative TITA;
  B8: JEE 20+5 two-section layout + tiling + determinism, CAT 14+8 with
  calculator flag, submitted sectioned paper graded 40/100 with
  sectionScores 30/80 + 10/20, avgSecsPerQuestion, typed/secs echo,
  attempt JSON value+secs, wrong-TITA Mistake card carrying the typed
  value, typed answers as difficulty evidence).
- API E2E over HTTP (`scripts/smoke-practice-http.ts`): sectioned paper
  shape + submit → per-section scores, time analytics, typed echo;
  paper/submit/mistakes/review/attempts/resolve flows, negative
  marking math, ledger quiz signals, band parameter.
- Browser E2E via agent-browser (`scripts/e2e-practice-sections.sh`,
  **88/88, rewritten for the unified surface 2026-11-30**): the deck
  (scope/mode steps, zero tablists), the exam census + unit map +
  real-format panel, then the same CBT coverage as before — JEE
  per-section chips, full sectioned
  CBT sitting (instructions with sections table + type-in explainer →
  declaration → begin → section tabs → palette scoped to the ACTIVE
  section → answer (green) → mark (violet) → Section B numeric entry
  with input + on-screen keypad → submit modal with per-section state
  table → results with section-scores table + time analysis + typed
  answer echo + time chips), CAT calculator (FAB → dialog → 7×6=42 →
  close) + TITA no-negative chip, sitting autosave → reload → resume
  banner → resume with answers/timer restored → abandon clears,
  mobile 390px (floating palette drawer with its own section tabs,
  numeric keypad, 44px touch targets, no horizontal overflow), zero
  console errors at 1280px and 390px.
- **Exam-topic coverage pass (2026-11-15):**
  `bun run scripts/verify-exam-coverage.ts` — **2,433/2,433**:
  registry completeness (56 entries accounted: 26 of 30
  researched-maths ids served by presets; IIT JAM / AP / Putnam /
  FE-NCEES in the NOT_YET_SERVED ledger with reasons; 13
  not-applicable + 13 adjacent), preset↔registry consistency (region +
  category match exactly; scopes resolve over written chapters; the
  hand-authored EXPECTED table pins every preset's exact scope set +
  caveat themes; the display-group mapping is total), paper topic
  spread across 28 presets × 3 seeds × 3 bands (scope fidelity, no
  repeats, sections fill to min(count, pool), the round-robin
  guarantee — distinct chapters per section == min(count, eligible
  chapters), book breadth vs the pigeonhole bound), determinism on
  the new presets, numeric-pool sufficiency, and the AIME 15-question
  answers-only shape.
- Browser E2E `scripts/e2e-exam-presets.sh` — **68/68, rewritten for
  the deck 2026-11-30**: the 44-exam registry census grouped by family
  (9 headings, no 'Other' bucket, registry-only exams CLAT/IBPS/IIT
  JAM listed), census search narrows honestly, sampled real-format
  panels carry their section chips + caveats (SAT grid-in, GATE NAT
  tiers, Gaokao fill-in, JEE Advanced matrices, IMO proof honesty,
  UPSC alligation) + the census presence sweep, the AMC-ladder
  two-preset picker (AMC 12 + AIME), a full SAT sitting (instructions
  → module tabs → 15 MCQ palette → grid-in module with numeric entry
  and no radios), a full AIME sitting (15 type-in questions, on-screen
  keypad, no radios), zero console errors at 1280px, mobile 390px
  with the full census + no horizontal overflow.
- Browser E2E `scripts/e2e-compose.sh` — **10/10, rewritten for the
  deck 2026-11-30** (and the script that EXPOSED the double-colon
  composed-key bug by clicking the real Compose button): deck census +
  13-unit JEE map + covered pre-selection + unit expand, My-format
  inputs bound, a REAL composed paper through the UI (Custom · JEE
  Main, 5 questions from the selected units only), the same key
  regenerating deterministically through the API, server re-grading
  with negative marking, per-unit syllabus breakdown, attempt history
  name, zero console errors.
- `scripts/e2e-revision-progress.sh` — the `/practice?book=` deep-link
  checks updated for the deck (One-book scope pre-selected, the book
  pre-chosen).
- Regression: `verify-revision` 88/88 · `smoke-revision` 42/42 ·
  `bunx tsc --noEmit` 0 new errors (pre-existing docs/research WIP +
  wh-ch03 lane errors on HEAD untouched) · `bunx eslint .` 0 errors on
  the practice surface. `verify-exam-coverage` 2417/2433 — all 16
  failures PRE-EXIST identically on HEAD before this turn's diff: the
  registry census grew 56 → 61 researched exams and AA ch.4–10 shipped
  after the EXPECTED tables were pinned (10 preset-scope rows +
  6 registry-accounting rows), all awaiting the coverage lane's next
  EXPECTED refresh.

## Known limitations (honest)

- Exam scopes are provisional chapter maps; they grow automatically
  when '*' scope books gain chapters, but explicit lists (CAT, SAT,
  GATE, GMAT, UPSC, UGC NET, CA, ISI, EJU, TMUA, MAT, the olympiad
  set) are reviewed per library expansion —
  verify-exam-coverage.ts's EXPECTED table is the review checklist.
  The registry's official-syllabus research stays the backlog; the
  four NOT_YET_SERVED exams (IIT JAM, AP, Putnam, FE/NCEES) ship
  presets as soon as their units land in writing.
- The CBT shell imitates the shared NTA/JEE/NEET/SSC conventions
  (palette states, action bar, submit modal) plus the real section
  structures of JEE (A/B) and CAT (MCQ/TITA + calculator) — it is a
  practice trainer, not a pixel clone of any vendor's client, and the
  formats stay approximate + labelled.
- Numerical/type-in questions are the library's own exercise questions
  whose answer carries exactly one number (234 of 1,261 free questions
  today — `numericAnswerOf`); answers wrapped in multi-number prose
  ("2 h 30 min") are honestly excluded from type-in sections.
- Difficulty calibration is honest but young: with zero attempts
  every MCQ sits at the prior (45/100), so bands only differentiate
  once the install has attempt data. Pooled stats evolve as attempts
  accumulate — the same seed may regenerate a slightly different
  band-targeted paper later (attempts store their questionIds, so
  history never rewrites).
- The paper's answers ship to the client (self-study trust model);
  authoritative scores come from the server-side submit only.
- Free-response scoring in DRILLS is self-reported by design — counts
  toward accuracy and the Mistake Bank, never toward exam marks
  (type-in sections of exams are auto-graded numerically instead).
- Per-question timing is the client's honest self-report (banked on
  navigation/submit); it survives refresh via the sitting snapshot
  but cannot be audited server-side.
- The sitting snapshot is device-local (localStorage): a paper started
  on one device cannot be resumed on another, and a fully-expired
  snapshot is discarded rather than auto-submitted.
