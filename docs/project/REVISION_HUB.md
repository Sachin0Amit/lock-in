# Revision & Mastery (Revision Hub) — feature documentation

Added 2026-11-08 (feature run, after the Custom Book Builder).
A product feature inside the existing LockIn Library application: **track
what you have studied, and get autonomously prompted to revise it** — with
a spaced-repetition schedule, a knowledge graph of the whole library, and
honest per-chapter / per-topic / per-book revision analytics.

**CORE PRINCIPLE: ONE STUDY LEDGER, FEED FROM EVERYWHERE, PROMPT
EVERYWHERE.** The Main Academic Library remains the single source of
academic content; the study ledger stores only references to canonical
ids (chapters as `${bookId}:${chapterNumber}` — the catalog key — and
lessons by their stable lesson ids) plus derived scheduling state. No
content is ever copied, generated or invented.

## What the user gets

1. **Mark studied, on the go — per section OR per chapter** — every TOC
   lesson row on a book page carries its own compact `QuickMarkLesson`
   (owner directive 2026-11-08: sections like 1.1 / 1.2 are the primary
   marking unit — you mark exactly what you studied, never forced to
   mark the whole chapter), and each chapter header keeps
   `QuickMarkChapter` for whole-chapter study. No account needed: the
   mark lands straight in the study ledger (cross-session persistence
   server-side; see “No sign-in” below). Both controls then show live
   state: mastery chip, due badge, quick "Revise" and "Undo" actions.
   Section marks write audit events of kind `lesson-mark` (distinct from
   `lesson-complete`, which reader completion writes). Legacy
   device-local marks from the guest era migrate up into the ledger
   once, on the next book-page visit. The per-book due badge counts due
   chapters plus due sections of untracked chapters (the queue's orphan
   rule — never double-counted).
2. **One ledger, many entry points** — chapter marks, per-section marks
   from the book TOC, lesson completion in the library reader,
   completion in the custom-book reader, and quiz results (score ratio →
   SRS quality) all feed the same study ledger. Reading a custom book is
   studying its underlying library lesson.
3. **Autonomous revision prompts** — a header chip ("N due") on every
   page, a library-home banner, per-book due badges, and the Revision
   Hub hero. The queue ranks items by an explainable urgency score:
   forgetting risk, overdue days and weak mastery; every item carries a
   human reason ("Due 5 days ago — revised 2×", "High forgetting risk
   (78%) — last revised 12 days ago").
4. **The Revision Hub (`/revision`)** — three tabs:
   - *Overview*: stat tiles (due, watch list, chapters studied, average
     mastery, revisions this week, active days), the ranked queue with
     per-item revise/open actions, a 12-week activity calendar, mastery
     distribution across all chapters, and a "needs your attention"
     callout.
   - *Knowledge graph*: an interactive, hand-rolled force-directed map of
     every lesson (deterministic seeded layout — stable mental map).
     Solid arrows = author-declared prerequisites (the real dependency
     structure); dotted faint links = in-chapter reading order; dashed
     amber = concept bridges (cross-chapter lessons sharing concepts,
     Jaccard ≥ 0.3, capped at 80). Node colour = mastery state, size =
     revision passes, rose dashed ring = overdue. Pan/zoom, book & state
     filters, search, edge toggles, chapter hulls, and a detail panel
     with prerequisite chains ("Builds on" / "Unlocks") and one-click
     marking.
   - *Insights*: per-book standing (coverage, passes, due, last
     activity), least-revised chapters AND lessons (the neglect
     rankings), the study log tail, and a transparent "how these numbers
     work" explainer.
5. **Guided revision session** — walks the queue item by item: why now,
   mastery/risk bars, an "open the material" link, and four honest
   self-ratings (Again / Hard / Good / Easy; keyboard 1–4) that feed the
   schedule immediately and show the next revision date. Skip advances
   without writing; the end screen summarises what was cleared.
   **Cram sweeps (2026-11-30):** alongside the full session and the
   time-boxed 10/20-minute subsets, the hero now offers schedule-free
   pre-exam practice — **Weakest 10** (the queue's ten lowest-mastery
   items, any book) and one-click **book sweeps** (up to 12 queued
   items of the most-queued books). A sweep is a normal session over a
   chosen subset: every rating still feeds the SRS ledger normally —
   only the item selection ignores the schedule.
6. **The reader shows its promise** — completing a lesson in the library
   or custom-book reader displays "Revision pass N · next revision
   {date} (mastery M/100)" with a "Log revision now" action.

## The engine (fully explainable, no black boxes)

- **Scheduling — SM-2-lite** (`src/lib/revision/srs.ts`): first study →
  1-day interval; "Again" (q ≤ 2) resets to 1 day; "Hard" (q 3) grows
  ×1.3; "Good/Easy" (q ≥ 4) walk the classic ladder 1 → 3 → 7 →
  interval × ease. Ease follows the SM-2 formula, clamped [1.3, 3.0].
  Quiz scores map onto the same quality scale (ratio × 5).
- **Mastery 0–100** = 50% revision depth (saturating log of passes) +
  30% memory freshness + 20% answer quality. Buckets: Learning < 40 ≤
  Familiar < 65 ≤ Strong < 85 ≤ Mastered.
- **Forgetting risk 0–100** = logistic curve in the overdue ratio
  (elapsed ÷ interval): ≈3% right after study, ≈14% on the due day, 50%
  at twice the interval, ≈86% at three times.
- **Revision minutes** ≈ 40% of a first read (floor 2 min) — the queue's
  honest time estimate.

## Architecture

```
prisma/schema.prisma        StudyEntry (userId+scope+refId unique, SRS
                            state, mastery), StudyEvent (audit trail —
                            first/revision/quiz/chapter-mark/lesson-mark/
                            lesson-complete)
src/lib/revision/
  types.ts                  isomorphic contracts
  srs.ts                    the pure engine (unit-tested)
  ledger-service.ts         persistence + overview/graph assembly +
                            validation (unknown refIds rejected, batches
                            answered per-item, idempotent by design)
  client-api.ts             typed fetch helpers
src/app/api/revision/
  overview/route.ts         GET — full dashboard; ?summary=1 → compact
                            counts for the header chip
  mark/route.ts             POST — the single write endpoint
  graph/route.ts            GET — nodes/edges + mastery overlay
  entry/route.ts            GET — one entry (reader schedule line)
src/components/revision/    hub shell, overview/insights tabs, knowledge
                            graph, revision session, quick-mark, due chip,
                            home banner, mastery visual vocabulary
Integration points: site-chrome (nav/chip/footer), home-view (banner),
book-view (chapter anchors + chapter AND per-section quick-mark +
per-book due), lesson-view (completion sync + schedule line), blocks.tsx
(quiz → quality), builder reader-view (completion sync), command palette
(hub action).
```

### Queue composition rule

Chapters are the primary revision unit (as requested). Lesson entries
surface in the queue only when their chapter has no chapter-level entry
("orphan lessons") — so nothing is tracked twice and nothing is missed.
With per-section marking (2026-11-08) this rule matters more than ever:
mark 1.1 and 1.2 individually and they queue independently; the moment
the whole chapter is marked, the chapter entry takes over the schedule
and the section entries stop queueing (they still count toward the
chapter's `lessonsStudied`).

### No sign-in (2026-11-08 update)

The Revision Hub, the Builder and My Custom Books are fully open — no
account, no walls, no redirects. API routes resolve the acting user via
`resolveUser(req)` in `src/lib/auth.ts`: a valid session cookie wins
(cross-device continuity for real accounts), otherwise the request is
served as **the local learner** (`local@lockin.library`, lazily created,
never signable-in). A one-time migration moves device-local chapter marks
from the guest era into that ledger.

### Data isolation & honesty

- Every ledger query is scoped by `userId`; foreign data is unreachable
  (account ↔ account, account ↔ local learner).
- refIds are validated against the live catalog; unknown ids → 400.
- `study` on an existing entry is a no-op (no double counting);
  `unmark` deletes the entry and its events; both are idempotent.
- All displayed numbers derive from these two tables via the documented
  formulas; nothing is decorative or invented.

## Quality gates (all green, 2026-11-08)

- `bun run scripts/verify-revision.ts` — **88/88** checks: the pure
  engine (ladder, ease clamps, mastery bounds/monotonicity, risk curve,
  queue ranking & reasons) + service semantics on the live DB
  (idempotency, quiz quality, unmark, isolation, overview aggregation,
  graph invariants: every declared prerequisite is an edge, bridges
  cross chapters only, deterministic builds).
- `bun run scripts/smoke-revision.ts` — **42/42** API checks (open
  access via the local learner, validation, marking flows, payload
  shapes, isolation, logout falls back to the local learner).
- `bash scripts/e2e-revision-hub.sh` — **49/49** browser E2E via
  agent-browser: guest surfaces (hub explainer, on-device marking with
  sync hint) → registered marking (chip/counter/due/revise/undo) →
  reader schedule line → ledger backdate (time travel) → header chip +
  home banner + queue with reasons → guided session (skip, restart,
  rating) → knowledge graph (render, filters, node panel) → insights →
  unmark → 0 console errors, mobile 390 no-overflow, dark mode.
  Screenshots + programmatic ink/chroma sanity on 11 captures.
- Regression: `verify-custom-book-builder` **78/78** ·
  `smoke-custom-books` **57/57** · `e2e-custom-book-builder` **62/62**
  (the reader integration did not disturb the builder flows).
- `bunx tsc --noEmit` clean · `bunx eslint` 0 errors · all routes 200.

## Known limitations (honest)

- **The local learner is shared per install** — anonymous marks live on
  this device/browser-server pair (one stable `local@lockin.library`
  identity, no cookie). Signing in switches to a separate per-account
  ledger; the two are never merged (deliberate: no silent cross-device
  guessing). The account system stays reachable at `/signin` by direct
  URL for cross-device continuity; nothing in the UX pushes it.
- The knowledge-graph layout is computed client-side on tab open
  (~100 nodes — instant); it is deterministic, not animated.
- Concept bridges use declared `concepts` arrays (5–8 phrases per
  lesson) with a 0.3 Jaccard threshold — a curated approximation of
  topical relatedness, not semantic AI.
- Activity-calendar dates use server-local day boundaries (UTC in this
  sandbox).
- No notifications outside the app (no email/push) — prompts live on
  the header chip, the home banner, book pages and the hub.
- Quiz→ledger logging happens for finished quizzes only (the existing
  best-score hook); untimed partial attempts are not counted.
