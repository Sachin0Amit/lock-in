# SPEC dm102 — Discrete Mathematics 1.2 "The Logic Toolkit, Assembled" (DM RUN 1, seat B; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch01-wip/part-dm102.ts`**
Export `export const lessonDm102: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES** (palette + helpers + opening first ending with `    /* -- APPEND SECTIONS ABOVE THIS LINE -- */` before `  ],\n}`; Edit-append later sections). Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH01_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm1.py (the dm102 section — ALL GREEN); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a DM sibling, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-the-logic-toolkit-assembled', number '1.2', title 'The Logic Toolkit, Assembled', concepts: ['proposition', 'truth table', 'logical connectives', 'implication and its anatomy', 'tautology, satisfiability and contradiction', 'quantifiers over finite domains'], prerequisites ['dm-continuous-versus-discrete'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm1.py's `dm102` section MUST appear exactly
The 4-row census of (p, q): **(T,T), (T,F), (F,T), (F,F)**. The implication p→q is false **ONLY at (T,F)**; p→q ≡ ¬p∨q **row by row on all four rows**. XOR (written **⊕**, never a caret) true at **exactly 2 of 4 rows**; ⊕(T,F) = T, ⊕(T,T) = F. De Morgan on the parity witness: an integer cannot be both even and odd — ¬(E ∧ O) ≡ ¬E ∨ ¬O. The row census grows as 2ⁿ: 3 variables → **8 rows**, 4 → **16**. The connective census: **16 binary connectives** (2^(2²) in $...$ KaTeX or reworded) and **4 unary connectives**. Tautology witness: p ∨ ¬p; contradiction: p ∧ ¬p. The quantifier scan on D = {1,2,3,4,5,6}: ∀x D(x > 0) TRUE; ∀x D(x > 2) FALSE with **x = 1** the witness; ¬∀x(x > 2) ≡ ∃x(x ≤ 2); ∃x(x = 4) TRUE; ∃x(x = 9) FALSE. Biconditional p↔q true **only at (T,T) and (F,F)**. Satisfiability: (p ⊕ q) ∧ (p ∨ q) true at **exactly 2 rows**. FOLD: the WORKING toolkit only — the formal theory belongs to the Mathematical Logic book (BOOK name), never taught here.

## 3. STRUCTURE
(i) "Propositions" — what counts (declarative, truth-valued) and what does not (questions, commands, open sentences); atomic vs compound.
(ii) "The Connectives and Their Truth Tables" — ¬, ∧, ∨, ⊕, →, ↔ each with its table; the ONE monolith table (all six on the four rows — the reference table + a figure); precedence; XOR is ⊕ in prose AND figures, never a caret.
(iii) "The Implication, Read Honestly" — the false row (T,F) alone; vacuous truth (F→anything = T) priced with the empty-room witness; the anatomy named: converse, inverse, contrapositive (naming only — the proof techniques are 1.4's ground, cross-referenced by lesson number); p→q ≡ ¬p∨q derived row by row.
(iv) "Tautology, Contradiction, Satisfaction" — the three verdict classes; (p ∨ ¬p) tautology, (p ∧ ¬p) contradiction; the satisfiability census (p⊕q)∧(p∨q) at exactly 2 rows; De Morgan verified on the table AND the parity witness.
(v) "Quantifiers over Finite Domains" — ∀ and ∃ as honest loops over finite sets (an algorithm block: the scan loop pseudocode); the negation laws ¬∀ = ∃¬, ¬∃ = ∀¬; the D = {1,2,3,4,5,6} scan witnesses (all six pinned); the counterexample craft named forward to 1.4.
(vi) "The Toolkit at Work" — reading definitions symbolically ("n is even" means ∃k (n = 2k); "odd" means ∃k (n = 2k+1)); the connective census table (16 binary, 4 unary — the counting argument); the exam callout (GATE CS logic items — L5, exam-style); the arc naming (1.3 puts the toolkit to work on sets and sequences).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes, helpers prefixed `dm102` (palette const dm102c-style, font const f102 — never bare dm/fdm).
REQUIRED: F1 the proposition sorter (a two-bin gate); F2 the truth-table monolith (4 rows × 6 connectives, the implication's lone F row highlighted); F3 the implication arrow diagram (the (T,F) leak marked in red); F4 the vacuous-truth empty room (the TRUE verdict stamped); F5 De Morgan's two panels (shaded grid-cell regions); F6 the quantifier scan (six dots 1..6, the ∀ sweep bar and the ∃ spotlight on 1 and 4); F7 the connective census (16 binary connectives as a 4×4 panel of output columns); F8 the row-count doubling (2, 4, 8, 16 rows for 1–4 variables). Solution figures: the ¬p∨q equivalence row-by-row; the satisfiability census; the quantifier-negation sweep. No carets; ⊕ not ^; U+2212; aria + title + desc.

## 5. QUIZ (key [2,0,4,1,2] — PINNED 20412) — 5 × 5; explains refute with pinned witnesses.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, terminal answers, ≥ 3 solution figures; L4/L5 exam-style (GATE register); L6 research-flavoured (e.g. argue the connective census 2^(2²) = 16 by the four-row output choice).

## 7. LAWS — no carets in plain text; XOR is ⊕; U+2212; formal definitions + Thus-lines; terms ≥ 8 (proposition, truth value, connective, implication, vacuous truth, tautology, satisfiability, quantifier); formula cards 5–6 (De Morgan pair, p→q ≡ ¬p∨q, the negation laws, the row census 2ⁿ, the connective census); ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–11,000); Mathematical Logic by BOOK name only.

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch01-wip/part-dm102.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm102} = await import('./docs/research/dm-ch01-wip/part-dm102.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm102))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch01-wip/part-dm102.ts` — empty.
Report: word count, figures, exercise census, quiz key, tsc result, pinned-number confirmation.
