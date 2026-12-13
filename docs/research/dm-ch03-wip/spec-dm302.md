# SPEC dm302 — Discrete Mathematics 3.2 "Strong Induction, Well-Ordering and the Proof Census" (DM RUN 3, seat B)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch03-wip/part-dm302.ts`**
Export `export const lessonDm302: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES** (palette + helpers + opening first, ending with `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` before `  ],\n}`; Edit-append later sections above the marker). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH03_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm3.py (the dm302 section — ALL GREEN, honor EVERY value); /home/z/my-project/docs/research/dm-ch02-wip/part-dm202.ts (THE house sibling); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-strong-induction-well-ordering-and-the-proof-census', number '3.2', title 'Strong Induction, Well-Ordering and the Proof Census', concepts: ['strong induction', 'well-ordering', 'the minimal counterexample', 'the postage register', 'the first-n-odds law', 'infinite descent'], prerequisites ['dm-recursive-definitions'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm3.py's `dm302` section MUST appear exactly
The postage register: 4- and 5-cent stamps make **every n ≥ 12** — **12 = 4+4+4**, **13 = 4+4+5**, **14 = 4+5+5**, **15 = 5+5+5**, then the inductive step **n ≥ 16 → pay n − 4 first, add one more 4**; the not-payable set **{1, 2, 3, 6, 7, 11}** with the **Frobenius number 11**. The first-n-odds law **1+3+5+⋯+(2n−1) = n²** with **25 = 5²** at n = 5 and **100 = 10²** at n = 10. The FTA witnesses: **30 = 2·3·5**, **60 = 2²·3·5**, **360 = 2³·3²·5**, **97 prime**; the two-step decomposition **30 = 2·15 → 15 = 3·5**. Well-ordering: every nonempty set of nonnegative integers has a least element (the anchor); the minimal-counterexample method named. Polygon triangulation **n − 2** (the pentagon **3** triangles, the decagon **8**) with interior angles **(n−2)·180°** (the pentagon **540°**, the decagon **1440°**). The descent witness **√2 = 1.4142136** (7dp) — the irrationality of 1.4 re-run as infinite descent.

## 3. STRUCTURE
(i) "From Weak to Strong" — Advanced Algebra's domino principle recalled by book name (the weak form: P(1) + P(k) → P(k+1)); the strong form defined: P(1) + (P(1) ∧ ⋯ ∧ P(k)) → P(k+1) — ALL earlier dominoes available, not just the last; the definition-callout with the symbolic Thus-line; when each costume wins (the census table: weak for telescoping one-step chains, strong for decompositions).
(ii) "The Postage Register" — the 4/5 problem worked in full: the base block 12–15 paid explicitly, the inductive step n ≥ 16 = (n − 4) + one 4; the not-payable set {1, 2, 3, 6, 7, 11} and the Frobenius number 11; why the strong step fits (n − 4 needs ALL earlier payability, not just n − 1).
(iii) "Well-Ordering, the Anchor" — the principle stated (every nonempty set of nonnegative integers has a least element); the equivalence sketched (strong induction ⟺ well-ordering, the two-way bridge); the minimal-counterexample method: assume counterexamples exist → a least one exists → its predecessors all satisfy P → build a smaller counterexample or a contradiction — the descent.
(iv) "The Classic Witnesses" — the first-n-odds law proved BOTH ways (weak induction on the telescoping step; and the direct Gauss-style pairing); the FTA existence by strong induction (30 = 2·15 → 15 = 3·5; 60, 360, 97); the polygon triangulation (n − 2, the angles 540° and 1440°); the √2 descent re-run from 1.4 (the least-denominator contradiction).
(v) "The Proof Census" — the methods table: direct, contrapositive, contradiction (1.4's census), weak induction, strong induction, minimal counterexample — when each wins, with this chapter's witnesses as the rows.
(vi) "The exam shape" — the GATE CS callout (postage/Frobenius items, base-block identification, method selection — L5 exam-style); the chapter-arc naming (3.3 puts the methods to work proving ALGORITHMS correct).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes (see master plan), helpers prefixed `dm302` with palette const `dm302c` and font const `f302`.
REQUIRED: F1 the two domino machines (weak: one domino tips the next; strong: all fallen dominoes behind tip the next); F2 the postage base block (12, 13, 14, 15 paid in 4s and 5s) + the step (n − 4 + one 4); F3 the not-payable number line (1, 2, 3, 6, 7, 11 marked red, 12+ all green, the Frobenius 11 walled); F4 the first-n-odds staircase (1+3+5+7+9 = 25 = 5² as the nested L-shapes); F5 the FTA decomposition tree (30 → 2·15 → 2·3·5); F6 the triangulation (pentagon 3 triangles, decagon 8); F7 the descent ladder (√2's least-denominator contradiction as the descending chain); F8 the proof-census table-figure (the six methods × when each wins). Solution figures: a postage value paid two ways; a base block verified; an odds square drawn.

## 5. QUIZ (key [0,0,3,2,4] — PINNED 00324) — 5 × 5; explains refute with the pinned registers.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register: Frobenius items, base blocks, method selection); L6 research-flavoured (e.g. prove the Frobenius formula for coprime a, b = ab − a − b on small cases; prove every n ≥ 2 factors into primes by strong induction with the least counterexample descent).

## 7. LAWS — no carets in plain text (n², 2³ Unicode; general exponents $...$); minus U+2212; LaTeX in TS strings uses DOUBLE backslashes (the eaten-latex law); formal definitions + Thus-lines; terms ≥ 8 (strong induction, well-ordering, the minimal counterexample, the Frobenius number, the postage register, infinite descent, the base block, structural definition cross-ref); formula cards 5–6 (the strong-induction schema, the well-ordering principle, the first-n-odds law, the Frobenius number ab − a − b, the triangulation law n − 2, the interior-angle law); ≥ 2 tables (the proof census REQUIRED); word floor ≥ 8,000 REAL (aim 9,000–12,000).

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch03-wip/part-dm302.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm302} = await import('/home/z/my-project/docs/research/dm-ch03-wip/part-dm302.ts'); const {countLessonWords} = await import('/home/z/my-project/src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm302))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch03-wip/part-dm302.ts` — empty.
4. SVG XML audit (svg_dump.ts + svg_audit_json.py) — zero parse errors.
5. Eaten-latex scan — clean.
Report: word count, body figures, solution figures, exercise census per level, quiz key, tsc result, pinned-number confirmation.
