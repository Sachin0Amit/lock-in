# SPEC dm104 — Discrete Mathematics 1.4 "Implication, Contrapositive and Contradiction" (DM RUN 1, seat D; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch01-wip/part-dm104.ts`**
Export `export const lessonDm104: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH01_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm1.py (the dm104 section — ALL GREEN); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a DM sibling, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-implication-contrapositive-and-contradiction', number '1.4', title 'Implication, Contrapositive and Contradiction', concepts: ['the contrapositive equivalence', 'converse and inverse', 'direct proof', 'proof by contrapositive', 'proof by contradiction', 'the counterexample craft'], prerequisites ['dm-the-logic-toolkit-assembled', 'dm-sets-functions-and-sequences-at-work'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm1.py's `dm104` section MUST appear exactly
The four-way census on the 4 rows: **p→q equals its contrapositive ¬q→¬p on ALL rows; the converse q→p equals the inverse ¬p→¬q on ALL rows; the original differs from the converse EXACTLY at the disagreement rows (T,F) and (F,T)**. √2 = **1.4142136** (7dp) = **1.4142135624** (10dp); the bracketing **1.4² = 1.96 < 2 < 2.25 = 1.5²** (exact decimal witnesses). The odd-square lemma: **(2k+1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1** verified at k = 1, 4, 10 — the witness **9² = 81 = 2·40 + 1**. The even-square lemma: **(2k)² = 4k² = 2(2k²)**, witness k = 6: **144 = 2·72**. The parity census: **36 even (6 even), 49 odd (7 odd)**. The descent step of the √2 proof: p = 2m → **4m² = 2q² → q² = 2m²**. The prime counterexample: **2** witnesses "not all primes are odd". The vacuous truth witness: ∀x ∈ ∅ (x > 100) is TRUE. The 100-people census: 51 tea, 45 coffee, 30 both → **66** at least one, **34** neither. FOLD: the proof TECHNIQUES in working form; Mathematical Logic owns the formal theory (BOOK name); arithmetic induction is aa-mathematical-induction-the-domino-principle (lesson name) and ch.3 industrializes it — cross-referenced, never duplicated.

## 3. STRUCTURE
(i) "The Four-Way Census" — p→q, converse, inverse, contrapositive on the four rows (a derivation block: the contrapositive equivalence row by row); the two equivalence classes; the disagreement rows (T,F), (F,T); the trap: proving the converse proves nothing about the original.
(ii) "The Three Costumes of Proof" — direct (assume p, derive q), contrapositive (assume ¬q, derive ¬p), contradiction (assume the goal false, derive an impossibility) — one flowchart census of which costume fits which statement shape.
(iii) "The Classic Contrapositive: Parity" — "for all integers n, n² even → n even" proved by contrapositive: n odd → n = 2k+1 → n² = (2k+1)² = 2(2k²+2k)+1 odd (the lemma worked at k = 1, 4, 10 with the 81 witness); the census 36/49; the even-square lemma as the twin direction.
(iv) "The Classic Contradiction: √2" — the full Euclid argument as a derivation block: assume √2 = p/q lowest terms → p² = 2q² → p² even → p even (the iii lemma!) → p = 2m → 4m² = 2q² → q² = 2m² → q even → both even CONTRADICTS lowest terms; the bracketing 1.96 < 2 < 2.25 with the honest decimals; why contradiction was the right costume (the goal is a NEGATION).
(v) "Quantified Statements and the Counterexample Craft" — the negation law ¬∀x(P(x) → Q(x)) = ∃x(P(x) ∧ ¬Q(x)); the prime-2 counterexample; the vacuous truth recalled; the 100-people census worked (66/34).
(vi) "The exam shape" — the exam callout (GATE CS register: contrapositive recognition, √2 argument structure, counterexample items; L5, exam-style); the arc naming (1.5 the function census; 1.6 the close).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes, helpers prefixed `dm104` (palette const dm104c, font dm104f — never bare dm/fdm).
REQUIRED: F1 the four-way compass (the two equivalence classes boxed, the disagreement rows marked); F2 the three-costume flowchart (ASSUME → CONCLUDE routes); F3 the parity machine (the two lanes even→even² and odd→odd², the (2k+1)² expansion annotated); F4 the √2 ladder (the argument as a rung-ladder ending in the both-even contradiction stamp); F5 the number-line bracketing (1.4 and 1.5 with their squares, √2 pinned at 1.4142136); F6 the counterexample dart (the wall pierced by 2); F7 the vacuous-truth empty room; F8 the proof-decision tree (which costume when). Solution figures: the contrapositive row-by-row table; the descent step drawn (p = 2m → q² = 2m² with both arrows); the 66/34 census Venn. No bare `<` in SVG text (use &lt; or reword); (2k+1)² Unicode or $...$; U+2212.

## 5. QUIZ (key [1,3,2,4,3] — PINNED 13243) — 5 × 5; explains refute with the 81/144 registers, the four-way census, the √2 costume choice.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, ≥ 3 solution figures; L4/L5 exam-style (GATE register); L6 research-flavoured (prove √3 irrational on the √2 template — the descent step generalized honestly: p² = 3q² → p divisible by 3 (3 prime) → p = 3m → 9m² = 3q² → q² = 3m² → contradiction).

## 7. LAWS — no carets in plain text ((2k+1)² Unicode; general exponents $...$); U+2212; formal definitions + Thus-lines; terms ≥ 8 (converse, inverse, contrapositive, direct proof, proof by contrapositive, proof by contradiction, counterexample, vacuous truth); formula cards 5–6; ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–11,000); Mathematical Logic by BOOK name; aa induction by lesson name.

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch01-wip/part-dm104.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm104} = await import('./docs/research/dm-ch01-wip/part-dm104.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm104))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch01-wip/part-dm104.ts` — empty.
Report: word count, figures, exercise census, quiz key, tsc result, pinned-number confirmation.
