# SPEC dm103 — Discrete Mathematics 1.3 "Sets, Functions and Sequences at Work" (DM RUN 1, seat C; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch01-wip/part-dm103.ts`**
Export `export const lessonDm103: Lesson` — TypeScript-clean, the house voice. **At least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH01_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm1.py (the dm103 section — ALL GREEN); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a DM sibling, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-sets-functions-and-sequences-at-work', number '1.3', title 'Sets, Functions and Sequences at Work', concepts: ['roster and set-builder notation', 'the algebra of sets', 'cardinality and inclusion-exclusion for two sets', 'functions as machines', 'the function census', 'arithmetic and geometric sequences', 'sigma notation and telescoping'], prerequisites ['dm-continuous-versus-discrete', 'dm-the-logic-toolkit-assembled', 'aa-sigma-notation-and-the-classical-power-sums'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm1.py's `dm103` section MUST appear exactly
The 40-student census: 22 maths, 18 computer science, 9 both → |M ∪ C| = 22 + 18 − 9 = **31**, **9** in neither. The symmetric difference: A = {1,2,3,4}, B = {3,4,5,6} → A △ B = **{1,2,5,6}**, size **4 = 4 + 4 − 2·2** (△ is SET XOR — the 1.2 ⊕ bridge). The check 4 + 4 − 2 = **6** = |A ∪ B|. The function census: {a,b,c} → {0,1} has **2³ = 8** functions (the bit-string census listed). The AP 3, 7, 11, …: a₁₀ = 3 + 9·4 = **39**, S₁₀ = 10·(3+39)/2 = **210**. The GP: 1 + 2 + 4 + ⋯ + 2¹⁰ = **2047 = 2¹¹ − 1**; the r = 3 witness 1 + 3 + 9 = **13** = (3³−1)/2. Telescoping: 1/(k(k+1)) = **1/k − 1/(k+1)** (verified at k = 4: 1/20 = 1/4 − 1/5), so ∑_{k=1}^{4} 1/(k(k+1)) = **4/5 = 0.8000000**. Power sums: 1² + ⋯ + 10² = **385** = 10·11·21/6; 1³ + ⋯ + 4³ = **100 = (4·5/2)²**. The evens census: **{0,2,4,6,8}**, the odds are U − E, |U − A| = 10 − 4 = **6**. FOLD: sets are WORKING objects (axiomatics belong to Set Theory by BOOK name); the AP/GP ground was banked by Advanced Algebra ch.5 (cross-referenced by lesson name: aa-arithmetic-progressions-the-constant-climb, aa-geometric-progressions-and-the-infinite-tail, aa-sigma-notation-and-the-classical-power-sums, aa-special-series-and-the-method-of-differences) — this lesson RUNS them as the discrete world's running totals, recursion named forward to ch.3.

## 3. STRUCTURE
(i) "Reading and Writing Sets" — roster vs set-builder; membership; the empty set; U honest and local; subsets; the builder read as 1.2's logic.
(ii) "The Algebra of Sets" — union, intersection, difference, complement, symmetric difference, each formal + a Thus-line; the two-panel De Morgan (the 1.2 laws read again on sets — the ch.8 door named); the identity census table.
(iii) "Cardinality and the First Counting Law" — |A ∪ B| = |A| + |B| − |A ∩ B| derived (the double-count honesty); the 40-student census worked in full (31 at least one, 9 neither — the Venn with counts); the three-set version NAMED FORWARD to ch.4; |A △ B| = |A| + |B| − 2|A ∩ B| on the witness.
(iv) "Functions as Machines" — the machine census recalled from Advanced Algebra ch.1 by lesson name; the function count nᵐ: the 2³ = 8 roster listed as the bit-string census (the 1.6 bridge); one algorithm block (the membership-scan).
(v) "Sequences and Summations" — arithmetic with the Sₙ = n/2·(first + last) and the Gauss 5050 priced as banked by 1.1; geometric with 2047 = 2¹¹ − 1 and the r = 3 register; sigma notation with index shifts (the re-indexing craft); the telescoping machine with the 4/5 collapse; power sums 385 and 100 = 10² (Advanced Algebra cross-referenced).
(vi) "The exam shape" — the exam callout (GATE CS; L5; set algebra, two-set counting, sequence sums; exam-style); the arc naming (1.4 the proofs move; 1.5 the function census grows).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes, helpers prefixed `dm103` (palette const dm103c, font dm103f — never bare dm/fdm).
REQUIRED: F1 the two notations (roster list vs the builder gate); F2 the algebra four-panel (A∪B, A∩B, A−B, A△B as shaded region panels on the pinned rosters); F3 the 40-student Venn with the four region counts (9/13/9/9 — the census's own double-9 joke); F4 the 8-function census (arrow bundles labelled by bit strings 000…111); F5 the AP ladder 3..39 with the 210 bracket; F6 the geometric doubling bars with the 2047 callout; F7 the telescoping collapse (1/2, 1/6, 1/12, 1/20 cancelling to 1 − 1/5 = 4/5); F8 the sigma index-shift picture. Solution figures: the inclusion-exclusion arithmetic drawn; the △ computation; the GP sum checked against 2¹¹ − 1.

## 5. QUIZ (key [2,4,0,2,1] — PINNED 24021) — 5 × 5; explains refute with pinned witnesses.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, ≥ 3 solution figures; L4/L5 exam-style (GATE register); L6 research-flavoured (the △-as-XOR algebra into the Boolean door).

## 7. LAWS — no carets (2³, 2¹⁰, 2¹¹−1, nᵐ Unicode; general exponents in $...$); U+2212; △ for symmetric difference; formal definitions + Thus-lines; terms ≥ 8; formula cards 5–6 (|A∪B| law, |A△B| law, AP nth + sum, GP sum, telescoping, the nᵐ census); ≥ 2 tables; word floor ≥ 8,000 REAL (aim 9,000–11,000); Set Theory by BOOK name; Advanced Algebra by lesson name.

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch01-wip/part-dm103.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm103} = await import('./docs/research/dm-ch01-wip/part-dm103.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm103))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch01-wip/part-dm103.ts` — empty.
Report: word count, figures, exercise census, quiz key, tsc result, pinned-number confirmation.
