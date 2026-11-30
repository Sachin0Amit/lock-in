# Practice — exam composer, mock exams, adaptive drills, Mistake Bank, readiness

Added 2026-11-08 (feature run, after the Revision Hub and the palette
brightening), advanced 2026-11-09 (per-exam sections, numerical type-in
questions, the CAT calculator, per-question timing and refresh-safe
sittings), advanced 2026-11-30 (the **Exam Composer** tab — owner chat
directive "implement exam composer"). The fifth primary surface of the app
(`/practice`, nav "Practice"): **practice the library's own questions under
honest exam conditions, compose your own syllabus-scoped paper, drill your
weakest chapters, and never lose a mistake again** — all fed by the same
data spine as the Revision Hub.

**CORE PRINCIPLE: NO NEW CONTENT, ONLY NEW COMBINATION.** Papers are
re-combinations of the written library's own quiz and exercise
questions (referenced by stable keys), graded server-side, with every
derived number traceable to a pure function. Nothing is copied from
real past papers; exam formats are approximate and labelled; scopes are
provisional and their gaps are listed, never hidden.

## The Exam Composer (added 2026-11-30, the Compose tab)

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
- **Engine:** `src/lib/practice/composer.ts` (server, memoised);
  API `GET /api/practice/compose` (the overview), papers via the
  existing `POST /api/practice/paper` with the composed key; UI
  `src/components/practice/compose-tab.tsx`. Honesty rules unchanged:
  exam-style items only, never past-paper questions; formats are the
  learner's own and labelled "Custom · <exam>" everywhere.

## What the user gets

1. **Mock exams** — **28 preset papers (2026-11-15 census)** across
   every exam family the registry research covers, grouped on the tab
   by family (General practice · University entrance · Engineering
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
2. **Adaptive drill** — targets the study ledger's weakest chapters
   (server-side `autoFocusChapters` reuses `scoreQueueItem`: forgetting
   risk, overdue days, low mastery — top 5, with the queue's own reason
   strings shown), or one book, or the whole library; 5/10/20 questions,
   MCQ + free-response mix. One question at a time: MCQs grade
   instantly with the explanation; exercises reveal the worked solution
   and trust an honest self-mark ("I got it" / "I missed it"). End
   summary: accuracy, chapters touched, misses → Mistake Bank,
   per-lesson quiz-quality signals → the study ledger (same path as
   reader quizzes).
3. **Mistake Bank** — every wrong quiz answer in the reader, every
   drill/exam miss, and every self-reported exercise miss becomes ONE
   spaced-repetition card per question (SM-2-lite via the same
   `srs.ts`; Again/Hard/Good/Easy buttons; "Again" resets, two
   CONSECUTIVE good reviews retire a card; a correct retake in the
   reader retires it immediately — same stable question key). Due /
   upcoming / retired views with stats and a resolution progress bar.
4. **Readiness** — per book and per exam: **readiness = coverage ×
   mastery × freshness** (coverage = share of lessons in the ledger, a
   chapter-level mark covers its whole chapter; freshness = 100 −
   forgetting risk; unstudied → exactly 0, the number never flatters).
   Per-chapter drill-down per book; exam cards carry provisional-scope
   caveats (pending topics listed) and launch straight into a mock
   paper. A second, **difficulty-weighted readiness** re-weighs those
   chapter scores by question-pool difficulty (harder chapters weigh
   up to 2×), alongside the pool difficulty mix, the calibrated-
   question count and YOUR difficulty-weighted accuracy on attempted
   in-scope questions.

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
                               display grouping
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
  practice-service.ts          paper building (exam + drill/auto-focus,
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
src/components/practice/       hub shell, 4 tabs, the CBT exam runner
                               (instructions → paper → results) with
                               section tabs, numeric type-in + keypad,
                               the CAT on-screen calculator, per-question
                               timing and sitting autosave/resume, drill
                               runner, shared bits (dials, option grid,
                               DifficultyChip, formatHMS)
Integration: site-chrome (nav + footer), reader blocks.tsx (quiz
finish → wrong answers recorded, correct retakes resolve; exercise
solutions → honest self-report buttons), readiness CTA launches the
exams tab.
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

## Quality gates (all green, 2026-11-15)

- `bun run scripts/verify-practice.ts` — **208/208**: pool shape + key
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
  **72/72**): hub + tabs, JEE card per-section chips, full sectioned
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
- Browser E2E `scripts/e2e-exam-presets.sh` — **66/66**: grouped
  census renders (10 family headings, 28 cards, no orphan fallback
  group), sampled new cards carry their section chips + caveats
  (SAT grid-in, GATE NAT tiers, Gaokao fill-in, JEE Advanced
  matrices, IMO proof honesty), a full SAT sitting (instructions →
  module tabs → 15 MCQ palette → grid-in module with numeric entry
  and no radios), a full AIME sitting (15 type-in questions, on-screen
  keypad, no radios), zero console errors at 1280px, mobile 390px
  with 28 cards + no horizontal overflow. VLM visual review of the
  grouped tab and the AIME runner: PASS.
- Regression: `verify-practice` 274/274 · `verify-revision` 88/88 ·
  `smoke-revision` 42/42 · `bunx tsc --noEmit` (only the 3 pre-existing
  app-shell.tsx TS2322 errors documented on HEAD) · `bunx eslint .`
  0 errors (5 pre-existing warnings).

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
