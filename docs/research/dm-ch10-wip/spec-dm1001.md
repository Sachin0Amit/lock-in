# SPEC dm1001 — Discrete Mathematics 10.1 "The Craft Census" (DM RUN 10, seat A — the book's closing chapter)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch10-wip/part-dm1001.ts`** — export `export const lessonDm1001: Lesson`, >= 4 STAGED SAVES with the append-marker protocol, house voice, TypeScript-clean.

READ FIRST: /home/z/my-project/docs/research/DM_CH10_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm10.py (dm1001 — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch09-wip/part-dm901.ts (the house sibling — SHAPE only); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-the-craft-census', number '10.1', title 'The Craft Census', concepts: ['which structure, which question — the census table', 'the proof-method census — seven methods, each with its home', 'the induction certificate', 'the exhaustion craft (the Boolean world)', 'the exchange argument (the MST craft)', 'the synthesis habit: registers before laws'], prerequisites ['dm-finite-state-machines-without-output', 'dm-boolean-algebra-minimization'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25-45 words.

## 2. THE ENGINE — every pinned number in pins_dm10.py's dm1001 section MUST appear exactly
The re-pinned registers: **the friendship register 5 vertices, 7 edges, degrees 3, 3, 3, 2, 3, the handshake sum 14 = 2 x 7**; **the mod-3 classes {0, 3, 6, 9} / {1, 4, 7, 10} / {2, 5, 8, 11}**; **the pigeonhole kn + 1 (16 = 3 x 5 + 1)**; **the recurrence spine 1, 5, 19, 65, 211, 665 = 3^(n+1) - 2^(n+1) (n = 5: 729 - 64 = 665)**; **the derangement ratio 265/720 = 0.3680556 -> 1/e = 0.3678794**; **the Hanoi law 2^n - 1 (n = 10: 1023)**; **the proof census: seven methods — direct, contrapositive, contradiction, induction, strong induction, well-ordering, the two-line exhaustion — each named with its home chapter (contradiction: the irrationality and the bridge law; exhaustion: the Boolean laws; the exchange argument: the MST properties)**; **the induction template: base, hypothesis, step, conclusion — the four-part certificate**; **the strong-form equivalence: well-ordering and strong induction prove each other**.

## 3. STRUCTURE
(i) "The Question Before the Tool" — the craft reading: mathematics as tool selection; the census table introduced (the question classes: count it, prove it, compute it, decide it — each with its chapters).
(ii) "The Structure Census" — the re-pinned registers walked one by one (the friendship graph, the mod-3 classes, the pigeonhole, the recurrence spine, the derangement ratio, the Hanoi law) — each register: which chapter shipped it, which question it answers, why the structure fits.
(iii) "The Proof Census" — the seven methods, each with its home chapter and its signature example (the induction certificate's four parts; the contradiction register; the exhaustion craft); the method-selection heuristic (a universal claim -> induction on the natural number in sight; a nonexistence claim -> contradiction; a finite small world -> exhaustion).
(iv) "The Exchange Argument" — the craft 7.3 added: the swap that lowers the total — the method behind the cut/cycle properties; why greedy proofs are exchange proofs in disguise.
(v) "The Synthesis Habit" — registers before laws, count before you walk, census before search — the book's standing disciplines assembled into one habit list.
(vi) "The exam shape" — the GATE CS callout (the synthesis items: which method fits which claim; the register-census mixed items — L4/L5); the chapter arc naming (10.2 the map, 10.3 the doorsteps).

## 4. FIGURES — >= 8 BODY + >= 3 SOLUTION, viewBox 760, exact palette, helpers `dm1001c`/`f1001`.
REQUIRED: F1 the census table (questions x chapters); F2 the structure register wall (the eight registers drawn small, chapter-labelled); F3 the proof-method panel (seven methods with home chapters); F4 the induction certificate (the four parts drawn on the Hanoi example); F5 the contradiction register (the bridge law's two directions); F6 the exhaustion craft (the Boolean law on its input table); F7 the exchange argument (the MST swap drawn); F8 the synthesis habit list as a figure. Solution figures: a method-selection audit on a new claim; a register re-read (the handshake audit on a new graph); the induction certificate filled for a new claim.

## 5. QUIZ (key [0,1,4,2,1] — PINNED 01421) — 5 x 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, >= 3 solution figures; L4/L5 GATE exam-style; L6 research (write the full induction certificate for the Hanoi law 2^n - 1; prove the strong-induction/well-ordering equivalence in both directions).

## 7. LAWS — Unicode superscripts in plain text (no carets); minus U+2212; LaTeX backslashes DOUBLED; formal definitions + Thus-lines; terms >= 8 (the census table, the seven proof methods, the exchange argument, the induction certificate, the synthesis habit); formula cards 5-6; >= 2 tables; word floor >= 8,000 REAL (aim 9,000-12,000).

## 8. SELF-GATES — tsc exit 0; words >= 8000; placeholder grep empty; SVG XML audit zero errors; eaten-latex clean; quiz key exactly 0, 1, 4, 2, 1. Report: word count, figures, exercise census, quiz key, tsc, pinned-number confirmation.
