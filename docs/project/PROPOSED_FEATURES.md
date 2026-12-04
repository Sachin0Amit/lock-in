# PROPOSED FEATURES — awaiting owner decision

**Directive (owner chat, 2026-11-11, verbatim):** "creat ai generated image for the books cover and add features or maths interactivity things dont add the features just give the list first then i will tell what to add and what to not."

**Approval (owner chat, 2026-11-11, later turn, verbatim):** "wire the cover image and and add feature to hightlight of text with diffrent color highliter advanced features" — **CV-01 and the highlighter are now IMPLEMENTED** (see "Implemented" below). Everything else on this list is still awaiting the owner's add/skip decision.

**How to decide:** reply with the IDs to add and the IDs to skip, e.g. *"add CV-01, CV-02, IN-06, IN-13, DR-01; skip the rest"* — or *"add all IN"* / *"add nothing yet"*. Approved items will be implemented in run order (they queue behind the standing authoring cadence unless the owner reorders); skipped items stay parked here.

**Batch 2 (owner chat, 2026-11-11, later still, verbatim):** "list more such features" — sections **F–L below add 24 more proposals** on top of the original 46, under the same decision workflow (3 items done, **67 now awaiting add/skip**). Every batch-2 item was duplicate-checked against the 44 pending batch-1 items and the "already on the site" inventory, and each builds on a subsystem that really exists (highlight store, revision ledger, knowledge graph, mistake bank, exam presets, formula sheets, glossary mastery, flashcards, command palette).

**Batch-2 approval (owner chat, 2026-11-11, latest, verbatim):** "fx 02 implement" — **FX-02 is IMPLEMENTED** (see "Implemented" below). Everything else on this list still awaits the owner's add/skip decision.

---

## IMPLEMENTED (2026-12-04 — the owner chat directive "in focus make few more thing if i mark any chapter/ lesson as complete it should automatically a to do task and be mark as complete in focus section with it time stamp already mention in that lesson same for if give any exam or practice paper , or if i revise a lessson from revise section")

- **FOCUS · THE AUTO-LOG BRIDGE (study milestones mirrored as completed to-dos) — DONE.** Every study milestone the learner logs anywhere in the app now ALSO lands in the Focus Hub as a to-do task that is ALREADY completed, carrying the exact timestamp the ledger/attempt recorded (verified millisecond-equal to the ledger's `lastAt`): marking a chapter/lesson studied (reader complete button, chapter quick-mark, knowledge graph, the sign-in migration path) → "Completed · 1.2 Comparing and Ordering Numbers"; a revision from any marking surface (Revision Hub queue/sweeps/cram, reader "Log revision now", graph, session runner) → "Revised · …" + "Revision pass N"; a submitted exam / composed practice paper → "Gave exam · <preset>" / "Practice paper · <preset>" with the marks line; a submitted adaptive drill → "Practice drill · <name>" with the same 8/10 · 33% · 5m framing the practice history shows. Rows are origin **'auto'** with planKey namespaced `auto:` (complete/revise/exam/paper/drill — provably disjoint from the planner's PLAN_KEY_RE, pinned by verifier), created done at the study timestamp with `createdAt`/`completedAt` both set to it, linked to the chapter/lesson for one-click jumps. Unmarking a chapter/lesson removes its completion row (the mirror never claims a dropped mark); re-marking refreshes the SAME row at the new timestamp (stable planKey per item, no duplicates); each revision event is its own row keyed by the event timestamp; each attempt id is one row (re-submit-safe). The pomodoro→ledger bridge (kind 'focus') is deliberately NOT mirrored — a focus bell is already tracked as a session on the task it focused. UI: Completed rows gained kind icons (BookOpenCheck/RotateCcw/ClipboardCheck/FileText/Target), the library link chip, notes (score/pass lines) and the full **date + time** stamp, plus the emerald "Auto · Completed/Revised/Exam/Practice paper/Drill" chip; reopened auto rows carry the chip in the open list too. Engine: `src/lib/focus/auto-tasks.ts` (server writer) + `autoLogKindOf`/`AUTO_LOG_LABELS` in the pure engine (writer and UI parse the same strings, verify-first).
- **Gates:** verify-focus-planner **132/132** (12 new auto-log asserts); eslint 0/0 on all touched files; tsc 0 new errors (40 pre-existing src errors on both the clean and the feature tree, all in authoring-lane content files — the goal-engine fixture gap in the verifier's task() helper found and fixed in passing); full browser e2e on the live dev server — lesson complete → Focus row with chip + "12/4/2026 · 08:25 AM" stamp, reader revision → "Revised · … pass 3", 10-question adaptive drill submitted → "Practice drill · Adaptive drill · 8/10 correct · 33% · 5 min" (framing verified identical to the practice history row), unmark → completion row gone while revision/drill rows stay, re-mark → row recreated at the fresh timestamp, pomodoro bridge logged its ledger pass but wrote NO auto row; no console/page errors, no dev.log errors, 390px mobile check clean (no horizontal overflow).

---

## IMPLEMENTED (2026-11-30 — the owner chat directive "implement exam composer and enhance already implemented features book builder, my book, revision, and focus make them more advanced and powerfull and very fully functional")

- **EXAM COMPOSER (from the 2026-11-30 feature-list chat, item 10) — DONE**, then **CONSOLIDATED** the same day (owner directive: "remove those 4 and make a single") into the unified Practice deck's **exam scope** (the former five tabs — Compose · Mock exams · Adaptive drill · Mistake Bank · Readiness — are ONE surface now: Launch Deck + Mistake Bank + Progress; unit-scoped drills are new, the double-colon composed-key bug the old tab shipped with was found and fixed). Every registry exam with a researched mathematics section (44 exams / 215 syllabus units) has each syllabus unit mapped to the written library by the builder's own discovery matcher (honest status chips: covered / partly covered / not written yet, with matched lessons + pool counts); the learner picks units and their own format (MCQ + numerical counts, duration, marks, negative marking, difficulty band) and composes a paper that draws ONLY from those units' lessons. The whole spec serializes into one stable `composed:` preset key so deterministic generation, server-side re-grading, sittings and attempt history all work unchanged; every finished attempt reports per-unit syllabus coverage. Full documentation in `PRACTICE_HUB.md` ("The consolidation" + "The Exam Composer capability"). Engine: `src/lib/practice/composer.ts` + `src/data/exams/composed.ts` (codec) + `scripts/gen-exam-units.ts` (registry → `src/data/exams/registry-units.ts`).
- **MY BOOKS SHELF TOOLS — DONE.** Live search (titles + descriptions), four sort orders (recent · title · reading progress · coverage), and the honest shelf-overview stats strip (books, curated topics, average reading, average coverage with the not-in-library count) — plus a dedicated no-match empty state.
- **CUSTOM BOOKS · LIBRARY-GROWTH RE-MATCH — DONE.** "New library content" on the book detail page re-runs the book's original topic request against the current written library (same matcher) and offers newly-matched lessons in a curated checklist; picks land in a dated "Library growth" chapter, saved explicitly. Books grow as the authoring lanes write more lessons — nothing auto-added, the honesty rule stands.
- **REVISION · CRAM SWEEPS — DONE.** "Weakest 10" (lowest-mastery queued items, any book) and per-book sweep buttons (up to 12 items of the most-queued books) — schedule-free pre-exam practice that still feeds the SRS ledger normally.
- **FOCUS · DAILY GOAL — DONE.** A daily focus-minutes goal (settings popover presets Off/30/60/90/120/180; clamped 15–480 in 5-minute steps, 0 = hidden) with the honest Today's-goal progress card in the hub rail (today's focus minutes vs the goal, "stopped sessions count their honest seconds too"); the pure engine's clampSettings is pinned by six new verifier asserts (verify-focus-planner 120/120).
- Gates: tsc 0 new errors, eslint 0 errors, focus verifier 120/120, full browser e2e on all five surfaces (compose tab census/unit map/paper/submit/unit-breakdown; shelf search+sort+stats; rematch dialog → 13 lessons added → structure saved; goal set → card renders; cram buttons present), 390px + 1280px layout audits clean, 0 console errors.

---

## IMPLEMENTED (2026-11-11, the "wire the cover" + highlighter turn; FX-02 later the same day)

- **FX-02 — "Graph it" button. DONE** (owner directive: "fx 02 implement"). A small plot icon on every rendered display equation that honestly parses — equation blocks, "Remember —" formula cards, derivation steps, glossary formula sheets all render through `<Math display>` — opens an inline canvas grapher with a slider for each free constant (Latin + Greek letters, π excepted; default 1, ±5 range). Four modes from the new pure parser `latex-plot.ts`: function (`y`/`f(x)` heads, chained equalities plot the head relation), line (two-variable relations linear in y — the shelf's `ax + by = c` graphs without solving), identity (both sides as two curves that visually coincide when the identity holds), vertical (solved forms `x = (c-b)/a`); side-remarks after `\qquad`/`\quad` and one trailing `(x \neq 0)`-style clause are dropped before parsing; the ungraphable (\text, \iff chains, subscripts, `\frac{dy}{dx}`, matrices, inequalities, `P(x)`/`d(x)` named-function heads, >8 constants) yields null → no icon, never a wrong plot. Grapher (`graph-it.tsx`): paper-palette card (dark-mode-proof like book figures), nice-step grid/axes, percentile y-auto-fit, asymptote-aware curve sampling, drag-pan, zoom/reset, Escape/X close, LHS/RHS legend chips. Gates: census script scanned all 1,326 display latex on the shelf → 37 plottable (30 with sliders), 50+ unit asserts + 17-entry refusal list green; browser e2e across three lessons (icon counts match the census — the `R(x) = P(x)/Q(x)` equation carries none), slider redraw + exact-reset ink counts, 0 console errors; served-CSS assert + full covers/highlights/palette-undo regression green; VLM light/dark/identity PASS. New files: `src/components/library/latex-plot.ts`, `src/components/library/graph-it.tsx`; wired in `math.tsx` + `.graphit-*` CSS.

- **CV-01 — wire the AI covers into the site. DONE.** `BookCover` renders the generated art via the `src/data/library/covers.ts` manifest (book id → `/covers/<id>.webp`) with CSS typography overlaid (title/subtitle/level/discipline; scrim for legibility; accent frame per book), per-variant text budgets (thumbnail: eyebrow + clamped title; large: full clamped hierarchy) and automatic gradient fallback for books without art. Verified: 28/28 thumbnails + 28/28 book pages, programmatic ink-overflow audit clean, VLM layout checks pass, dark + mobile clean.
- **ST-02 — highlight text …, upgraded to a full multi-colour highlighter. DONE** (the highlighting half + notes): six highlighter colours (yellow/green/blue/pink/purple/orange); select text in any lesson prose (incl. inline KaTeX math, callouts, solution chains, exercise questions) → floating palette; click an existing highlight → popover to recolour / add-edit a private note / copy the quote / erase; lesson-footer **Highlights panel** (count badge, list with jump-to + flash, note editing, erase, copy-all, clear-all with confirm); persistence on the device via `lockin-highlights` (zustand persist, the bookmarks pattern — no account needed); per-RichText-host anchoring so quiz/collapsible interactivity can never shift a highlight; repaint on DOM mutations (collapsible solutions reopening restore their marks); dark-mode variants; mobile 390px tested. New files: `highlight-store.ts`, `highlight-dom.ts`, `highlight-layer.tsx`; `RichText` gained the `host` anchor prop (math.tsx) threaded through every prose call site in blocks.tsx + lesson objectives. **Follow-up owner directive (2026-11-11, same day):** "where you have addede to choose color ad there only to undo the selected highlite" — the selection palette itself now carries the undo: an eraser button after the six swatches (hairline divider), faded-disabled at 40% opacity when the selection carries no highlight, live when it does; one click erases every highlight the selection touches (partial overlaps included), from the prose and the persisted store in the same action (`highlight-layer.tsx` `overlapping` computation + `.hl-undo-btn` CSS; e2e palette-undo phase green, VLM crop check PASS).

---

## Cover art status (DONE 2026-11-11, assets — now also WIRED, see CV-01 above)

- **28/28 covers generated** by `scripts/gen_covers.py` (z-ai image CLI, 864×1152 = exact 3:4 book-cover portrait, one art per book, motif keyed to the book's own subject, palette from the book's own `accent` pair — the shelf gradient family).
- **No-text contract, machine-verified:** every cover passed a vision-model sweep (`… check` phase) for text/letters/numbers — 28/28 clean (the art carries no titles; typography will be a CSS overlay so AI-rendered text can never be wrong). Three covers were regenerated until clean; two were regenerated for motif fidelity (linear-algebra, topology) and re-verified.
- **Locations:** full-quality PNGs for review in `download/covers/` (+ `contact-sheet.png` montage); repo-ready optimized WebP in `public/covers/` (28 files, 2.8 MB total). `download/` is git-ignored, so only the WebP set is committed.
- **The site's cover rendering is WIRED (CV-01 above, 2026-11-11 approval turn)** — `BookCover` renders the art with the typography overlay; the gradient remains only as the fallback for books without art.

---

## A. CV — Cover & shelf visuals (uses the new AI art)

| ID | Feature | Status |
|---|---|---|
| **CV-01** | **Wire the AI covers into the site** — `BookCover` renders the generated art with title/subtitle/level/discipline overlaid as clean CSS typography (the art is text-free by design); automatic fallback to the current gradient for any book without art. | **✅ DONE (2026-11-11)** |
| **CV-02** | **Hero shelf visual with real art** — the home-page `ShelfVisual` shows miniature front-facing real covers (spines use the accent gradients), with a subtle hover tilt. | awaiting decision |
| **CV-03** | **Cover lightbox** — click a cover on the book page to view the full artwork enlarged. | awaiting decision |
| **CV-04** | **Social share images** — per-book 1200×630 `og:image` (cover art + typographic title) so shared links preview properly. | awaiting decision |
| **CV-05** | **PDF/print export** — per-chapter print stylesheet with the cover as the title-page art. | awaiting decision |
| **CV-06** | **Cover regeneration studio** — a small admin utility to re-roll any single cover (motif/palette knobs, regenerate-and-compare) without touching the rest. | awaiting decision |

## B. IN — Interactive math tools, one flagship per book (a new `interactive` block type)

All client-side canvas/SVG; no external service. Each embeds in the lessons of its book at the natural teaching moment.

| ID | Book (prefix) | Interactive |
|---|---|---|
| **IN-01** | Foundation Mathematics (`fm-`) | **Fraction bars & number line** — drag 1/4 and 1/6 bars onto a common ruler; watch the common denominator light up; compare/order fractions visually. |
| **IN-02** | Arithmetic & Number Systems (`ans-`) | **Place-value / base converter** — group dots into bundles of 2/10/16; the same quantity re-written in binary/decimal/hexidecimal as you regroup. |
| **IN-03** | Elementary Algebra (`al-`) | **Balance-scale solver** — drag tiles onto both pans; the beam stays level only while the equation holds; "do the same to both sides" made physical. |
| **IN-04** | Advanced Algebra (`aa-`) | **Polynomial root explorer** — drag the coefficients of a quadratic/cubic; roots slide along the axis live with the Viète relations read out. |
| **IN-05** | Advanced Mathematical Foundations (`af-`) | **Proof-idea canvas** — domino induction animation and an implication-arrow chain you build step by step (if p→q, q→r …). |
| **IN-06** | Trigonometry (`tr-`) | **Unit-circle explorer** — drag the angle around the circle; sin/cos/tan segments update live and the point traces the sine wave beside it. |
| **IN-07** | Geometry (`geo-`) | **Construction canvas** — drag a triangle's vertices; centroid/circumcircle/orthocentre/Euler line track in real time; compass-and-straightedge steps replayable. |
| **IN-08** | Coordinate Geometry (`cg-`) | **Conics & transformations studio** — drag the focus/directrix to grow an ellipse/parabola/hyperbola with its equation live; slide/reflect/rotate the whole picture. |
| **IN-09** | Differential Calculus (`dc-`) | **Tangent-line explorer** — drag a point along a curve; slope value + tangent line follow; animate the secant→tangent limit. |
| **IN-10** | Integral Calculus (`ic-`) | **Riemann-sum stepper** — slide n from 4→200, switch left/right/midpoint; watch the bars close in on the true area. |
| **IN-11** | Multivariable Calculus (`mc-`) | **3-D surface viewer** — rotate z=f(x,y) surfaces with level curves projected beneath; gradient arrows toggleable. |
| **IN-12** | Differential Equations (`de-`) | **Phase-plane playground** — a vector field you click to seed initial conditions; trajectories trace themselves; equilibrium types color-coded. |
| **IN-13** | Linear Algebra (`la-`) | **Transformation studio** — drag î and ĵ; the whole grid shears/rotates with you; determinant, area scale and eigen-directions read out live. |
| **IN-14** | Abstract Algebra (`ab-`) | **Symmetry playground** — apply rotations/reflections of a motif as group elements; the orbit diagram and Cayley-style composition table build themselves. |
| **IN-15** | Number Theory (`nt-`) | **Modular clock & Euclid's GCD** — spin the modulus on a residue clock; run the Euclidean algorithm as an animated rectangle-squaring. |
| **IN-16** | Combinatorics (`co-`) | **Pascal's triangle explorer** — hover any cell for its binomial coefficient and the lattice paths that fill it; identity proofs light up row-wise. |
| **IN-17** | Probability Theory (`pr-`) | **Chance simulator** — dice/coins/Galton board; run up to a million trials and watch the empirical bars converge on the theoretical curve. |
| **IN-18** | Statistics (`stat-`) | **Data playground** — drag points on the scatter; mean/median/σ/box-plot/regression line all move together; leverage points glow. |
| **IN-19** | Discrete Mathematics (`dm-`) | **Graph sandbox** — add/drag nodes and edges, then animate BFS, Dijkstra, MST, colourings and Euler/Hamiltonian walks over your own graph. |
| **IN-20** | Mathematical Logic (`ml-`) | **Truth-table builder** — compose a proposition from gates/quantifiers; the truth table fills live; tautology/contradiction verdicts shown. |
| **IN-21** | Set Theory (`st-`) | **Venn playground** — drag set circles; live cardinalities for every region; set-algebra identities verified region-by-region. |
| **IN-22** | Topology (`top-`) | **Deformation studio** — rubber-sheet drag of shapes (tearing forbidden, the surface simply refuses); mug↔doughnut morph slider; genus counter. |
| **IN-23** | Real Analysis (`ra-`) | **ε–δ squeeze demo** — choose ε, hunt for δ; the band around L narrows on screen; the formal statement assembles itself from your moves. |
| **IN-24** | Complex Analysis (`ca-`) | **Complex-plane explorer** — drag z; watch z², 1/z, e^z orbits trace; domain-colouring toggle that paints the plane as a function's range. |
| **IN-25** | Numerical Analysis (`na-`) | **Iteration lab** — cobweb diagram + Newton's method; change x₀ and watch convergence order, basins and the occasional divergence. |
| **IN-26** | Optimization & OR (`or-`) | **Simplex stepper** — a small LP's tableau walks pivot-by-pivot with the feasible polytope and the objective's path highlighted; network-flow animation. |
| **IN-27** | Math Methods for Engineering (`em-`) | **Fourier mixer** — sum sines with amplitude/phase sliders; the composite wave and its spectrum bars update together; square-wave approximation included. |
| **IN-28** | Quantitative Aptitude (`qa-`) | **Exam-speed widgets** — clock-angle dial you drag; speed–time–distance animator (two runners, live meeting point); percentage-of-number slider. |

## C. DR — Derivation & proof interactivity

| ID | Feature |
|---|---|
| **DR-01** | **Step-through derivations** — every `derivation` block becomes reveal-on-click: "next step" buttons, each step's *why-this-step* note on hover, "reveal all" for revision. |
| **DR-02** | **Formula-sheet live derivations** — tap any formula card in a book's formula sheet to open its mini-derivation in place. |
| **DR-03** | **Try-first examples** — worked examples start with the statement and a "attempt it" box; solution steps unfold one at a time after you try. |

## D. PR — Practice & assessment interactivity

| ID | Feature |
|---|---|
| **PR-01** | **Typed-answer checking in lesson exercises** — type your final answer beneath each exercise; instant tolerance-aware check; auto-feeds the existing Mistake Bank (today the reader only self-marks). |
| **PR-02** | **Hint ladders** — a 3-level progressive hint per exercise question (nudge → setup → half-solution), with hint-usage tracked. |
| **PR-03** | **Drag-to-order solution drill** — scrambled Cengage solution-chain lines you re-order as a drag exercise; the reader grades the sequence. |
| **PR-04** | **Misconception tagging** — mistakes get a why-it-was-wrong tag (sign slip / formula recall / setup error / misread); the mistakes tab grows pattern analytics. |

## E. ST — Site & reader experience

| ID | Feature | Status |
|---|---|---|
| **ST-01** | **LaTeX-aware search** — type `b^2-4ac` or "sin" in the command palette and formula cards + owning lessons surface directly. | awaiting decision |
| **ST-02** | **Lesson annotations** — highlight text and attach private notes per lesson (persisted like bookmarks). | **✅ DONE (2026-11-11)** — implemented as the full multi-colour highlighter with notes (see "IMPLEMENTED" above). |
| **ST-03** | **Streaks & XP layer** — daily streak, per-book XP, badges for chapter completions on top of the existing progress store. | awaiting decision |
| **ST-04** | **Keyboard navigation** — j/k next/prev lesson, `/` to search, `b` to bookmark, plus scroll-position resume per lesson. | awaiting decision |
| **ST-05** | **Offline PWA** — service-worker caching so written lessons read offline on the phone. | awaiting decision |

---

## BATCH 2 (added 2026-11-11, the "list more such features" turn — 24 more proposals, all awaiting decision)

## F. RD — Reader comfort & focus

| ID | Feature |
|---|---|
| **RD-01** | **Focus mode** — one click (or `F`) strips the chrome to full-screen reading: bigger type, everything else dimmed, lesson footer stays; `Esc` exits. |
| **RD-02** | **Typography controls** — an "Aa" popover with text-size steps, line-height, page width, and a dyslexia-friendly font toggle; persisted per device (the bookmarks pattern). |
| **RD-03** | **Reading ruler** — a movable translucent band that dims everything outside the current lines; aimed at the dense pages (`ra-` proofs, `top-` arguments). |
| **RD-04** | **Listen mode (TTS)** — a play button per lesson; sentences highlight as they are spoken; KaTeX is spoken as math ("the fraction b over 2a", never "b slash 2a"); speed 0.75×–2×. |
| **RD-05** | **Notation drawer** — a side drawer of every symbol/notation a book uses (∀ ∃ ⊆ ∑ ∫ ‖x‖ ≅ …), grouped by book, each linked to its first-use lesson. |

## G. GL — Glossary engine

| ID | Feature |
|---|---|
| **GL-01** | **Auto-linked terms** — every occurrence of a glossary term in lesson prose gets a dotted underline hover-card (definition, book, mastery state, "add to revision"); zero authoring cost, purely automatic. |
| **GL-02** | **Term quiz mode** — "quiz me" inside the glossary: active-recall flips on definitions, propagating into the existing mastery tracking. |
| **GL-03** | **Bilingual definitions** — English ↔ Hindi glossary entries for the exam-heavy books (`qa-`, `ans-`, `al-`), one tap to switch. |

## H. FX — Formula mastery

| ID | Feature |
|---|---|
| **FX-01** | **Formula SRS** — every book's formula sheet becomes a spaced-repetition deck (recognize → state → derive ladder) sharing the existing revision ledger, so formulas come due exactly like lessons. |
| **FX-02** | **"Graph it" button** — a small plot icon on rendered display equations opens an inline grapher with sliders for the formula's constants — works on any book's equations, complementing the per-book IN tools. **✅ DONE 2026-11-11** |
| **FX-03** | **Formula trap cards** — each formula gains "spot the misuse" micro-exercises (wrong use vs right use), auto-fed into the practice hub. |

## I. CH — Chapter & daily challenges

| ID | Feature |
|---|---|
| **CH-01** | **Chapter boss quiz** — a mixed quiz auto-built from every lesson in a chapter; passing stamps chapter mastery and feeds the knowledge graph. |
| **CH-02** | **Daily warm-up** — a 10-minute mixed set auto-composed each day from completed lessons + due revision items; one command-palette action. |
| **CH-03** | **Exam-day OMR mode** — OMR-style bubble sheet with section timers and negative-marking discipline on top of the existing exam presets (the 56-exam EXAM_REGISTRY). |

## J. AN — Analytics & self-knowledge

| ID | Feature |
|---|---|
| **AN-01** | **Study analytics dashboard** — words read, minutes, quiz accuracy, highlights & notes, per book, trended over time. |
| **AN-02** | **Readiness projection** — the practice hub's readiness scores plotted over time with an honest "exam-ready by `<date>`" pace projection. |
| **AN-03** | **Shelf-wide weakness heat map** — mistake bank + quiz errors + self-marks melted into one cross-book topic heat map ("you are red in eigenvalues"). |

## K. AI — AI study aids

| ID | Feature |
|---|---|
| **AI-01** | **Explain this step** — on any derivation/solution step, a button re-explains that one step in plainer terms, in the lesson's own context. |
| **AI-02** | **Doubt box** — ask a question about the current lesson; grounded answers citing the lesson's own paragraphs. |
| **AI-03** | **Fresh-number twin** — regenerate the current exercise with new numbers and a full worked solution (same template, fresh data). |
| **AI-04** | **Deck from highlights** — auto-draft flashcards from your own highlights and notes of a lesson into a review deck. |
| **AI-05** | **Mistake post-mortem** — for each mistake in the bank, an auto "why it happened" analysis plus one similar practice item. |

## L. EX — Export & sharing (device-local)

| ID | Feature |
|---|---|
| **EX-01** | **Study-pack export** — a lesson's (or book's) highlights + notes as a clean colour-coded PDF study pack (quotes carry their highlight colour). |
| **EX-02** | **Flashcard export** — any flashcard deck (authored or highlight-generated) as CSV/Anki. |

---

## Already on the site (NOT re-proposed — for the owner's reference)

KaTeX typesetting · in-lesson MCQ quizzes with why-wrong explanations · Cengage-style stepped exercise solutions with self-marking into the Mistake Bank · flashcards · auto formula-sheet pages · glossary with mastery tracking · bookmarks + reading progress + resume pointer · SRS revision hub (ledger, knowledge graph, mastery, insights) · practice surface (ONE unified deck: scope × mode — quick drills with difficulty bands incl. unit-scoped drills, timed real-format exam papers, custom compositions; the CBT runner with honest countdown; Mistake Bank; readiness + attempt history) · custom-book builder (PDF upload, TOC matcher, my-books reader with notes) · command palette search · dark mode · **AI-generated book-cover art with CSS typography overlay (CV-01)** · **the multi-colour highlighter with notes, jump-to list, persistence and the palette's own undo button (ST-02)**.

---

**Reaffirmed while this list is pending:** the standing authoring cadence is untouched — run 90 still opens Advanced Algebra 1.1 + 1.2. Approved features queue behind it (or the owner may promote any of them to a dedicated run).
