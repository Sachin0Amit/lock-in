# SPEC dm106 — Discrete Mathematics 1.6 "Cartesian Products and Power Sets" (DM RUN 1, seat F — the chapter synthesis close; rebuilt after the recycle)

**Deliverable (the ONLY file you write): `/home/z/my-project/docs/research/dm-ch01-wip/part-dm106.ts`**
Export `export const lessonDm106: Lesson` — TypeScript-clean, the house voice. This lesson is the CHAPTER SYNTHESIS CLOSE. **At least 4 STAGED SAVES.** Do NOT write any other file.

READ FIRST: /home/z/my-project/docs/research/DM_CH01_MASTER_PLAN.md; /home/z/my-project/scripts/pins_dm1.py (the dm106 section — ALL GREEN); /home/z/my-project/docs/research/cg-ch01-wip/part-cg101.ts (THE FORMAT EXEMPLAR); /home/z/my-project/docs/research/dm-ch01-wip/part-dm101.ts (a DM sibling, if present); /home/z/my-project/src/data/library/types.ts.

## 1. IDENTITY (verbatim)
id 'dm-cartesian-products-and-power-sets', number '1.6', title 'Cartesian Products and Power Sets', concepts: ['ordered pair', 'cartesian product', 'tuples and coordinates', 'relations as subsets of a product', 'the power set', 'the bit-string bijection', 'the subset census 2ⁿ'], prerequisites ['dm-sets-functions-and-sequences-at-work', 'dm-surjections-injections-inverses-and-composition', 'aa-the-fundamental-principle-of-counting'], sources ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'], 6 verb-led objectives 25–45 words.

## 2. THE ENGINE — every pinned number in pins_dm1.py's `dm106` section MUST appear exactly
A = {1,2,3}, B = {x,y}: **|A × B| = 6 = 3·2** with (1,x) and (3,y) in the roster; the order law **(1,x) ≠ (x,1)**. A × A for {0,1,2}: **9 pairs, diagonal 3, off-diagonal 6 = 3·2**. The outfit census: **2·3·4 = 24** (the multiplication principle, aa-the-fundamental-principle-of-counting by lesson name). The chessboard: **8×8 = 64**. The power-set ladder: |℘(∅)| = **1**; |℘({1})| = **2**; |℘({1,2})| = **4** (all four listed: ∅, {1}, {2}, {1,2}); |℘({1,2,3})| = **8** (all eight listed); the doubling census 2⁰, 2¹, 2², 2³ = **1, 2, 4, 8**. The bit-string bijection: **{1,3} ↔ 101, {2} ↔ 010, ∅ ↔ 000, {1,2,3} ↔ 111** — THE bridge to ch.8's Boolean algebra. The divisibility relation on D = {1,2,3,4,6,12}: **18 pairs** — 1 divides all **6**, 2 divides **4** (2,4,6,12), 3 divides **3** (3,6,12), 4 divides **2** (4,12), 6 divides **2** (6,12), 12 divides **1**. The identity relation on a 3-set: **3 pairs**; the full relation: **9 = |A × A|**. The order-vs-set law: **{1,2} = {2,1} as sets but (1,2) ≠ (2,1) as pairs**. The handshakes contrast: 6 people — ordered **6·5 = 30**, unordered **C(6,2) = 15**. FOLD (synthesis close): the final sections harvest the whole chapter (the toolkit, the proof costumes, the machines, the census) and name the book ahead (ch.2 algorithms, ch.3 induction, ch.4 counting, ch.5 relations — whose ground is THIS lesson, ch.6 graphs); the plane ℝ × ℝ is the continuous neighbour (cg-axes-quadrants-and-the-address-of-a-point by lesson name).

## 3. STRUCTURE
(i) "The Ordered Pair and the Product" — A × B formal ("The cartesian product A × B is said to be … if …") + Thus-line; the roster of {1,2,3} × {x,y}; the ORDER law vs the set law; |A × B| = mn.
(ii) "Tuples, Coordinates, Grids" — A × B × C; the outfit census 24; coordinates as addresses (the ℝ × ℝ plane named, the coordinate-geometry address machine cross-referenced by lesson name); the chessboard 64; the grid as a picture of a product.
(iii) "Relations Live in Products" — a relation ON A to B defined as a SUBSET of A × B; the divisibility witness (the 18-pair census worked, the per-row counts 6/4/3/2/2/1); the identity relation (3) and the full relation (9) as the extremes; ch.5 NAMED FORWARD.
(iv) "The Power Set" — ℘(A) formal; the ladder with ALL rosters listed (1, 2, 4, 8); |℘(A)| = 2ⁿ with the doubling table (the INDUCTION proof is ch.3's ground — here the census and the bijection argument).
(v) "The Bit-String Bijection" — the subset ↔ bit-string dictionary; WHY it works (each element independently in/out — 2 × 2 × 2); the ch.8 Boolean door NAMED; the characteristic function recalled from 1.3 (2³ = 8 functions = 8 subsets — the SAME census read twice).
(vi) "The Chapter in One Page" — the synthesis census table (what 1.1–1.6 installed) as a REQUIRED table block; the handshakes contrast 30 vs 15 (ch.4's door); the book's map re-issued; the exam callout (GATE CS: |A × B|, power-set sizes, relation pair-counts; L5, exam-style).

## 4. FIGURES — ≥ 8 BODY + ≥ 3 SOLUTION, code-computed SVG, viewBox 760, vivid palette EXACT hexes, helpers prefixed `dm106` (palette const dm106c, font f106 — never bare dm/fdm).
REQUIRED: F1 the product grid (a 3×2 dot grid with the six (a,b) labels); F2 the 9-cell A×A grid with the diagonal 3 tinted and the 6 off-diagonal ringed; F3 the outfit census (the 2×3×4 branching tree to 24 leaves); F4 the power-set ladder (1→2→4→8 with the rosters at rung two); F5 the bit-string bijection (the 8 subsets paired with 000…111); F6 the divisibility relation (the 6×6 zero-one matrix with 18 filled cells, row counts annotated); F7 the ordered-pair contrast ((1,2) ≠ (2,1) as two grid dots; {1,2} = {2,1} as one blob); F8 the chapter synthesis map (1.1→1.6 stations + the book's ch.2–ch.9 doors). Solution figures: the 18 count worked on the matrix; the 8-roster listing vs the doubling; the 30 vs 15 handshakes contrast. No bare `<` in SVG text (use &lt; or reword); no carets (2ⁿ Unicode); U+2212.

## 5. QUIZ (key [4,3,2,4,1] — PINNED 43241) — 5 × 5; explains refute with the 6/9/18/24 registers, the bit-string dictionary.

## 6. EXERCISES — 15: L1x2 L2x2 L3x3 L4x3 L5x3 L6x2, steps-arrays, ≥ 3 solution figures; L4/L5 exam-style (GATE register); L6 research-flavoured (the 2ⁿ power-set law argued via the bit-string bijection — the induction door named to ch.3).

## 7. LAWS — no carets; U+2212; formal definitions + Thus-lines; terms ≥ 8 (ordered pair, cartesian product, tuple, relation, power set, bit string, characteristic function, the subset census); formula cards 5–6 (|A × B| = mn, the tuple census, |℘(A)| = 2ⁿ, the bit-string dictionary, the ordered/unordered contrast, the extremes identity/full); ≥ 2 tables (the chapter-synthesis census table REQUIRED); word floor ≥ 8,000 REAL (aim 9,000–11,000); coordinate geometry by lesson name; ch.5/ch.8/ch.4 named forward by chapter.

## 8. SELF-GATES
1. `cd /home/z/my-project && bunx tsc --noEmit --skipLibCheck --target es2020 --module esnext --moduleResolution bundler docs/research/dm-ch01-wip/part-dm106.ts` — exit 0.
2. `cd /home/z/my-project && bun -e "const {lessonDm106} = await import('./docs/research/dm-ch01-wip/part-dm106.ts'); const {countLessonWords} = await import('./src/data/library/types.ts'); console.log('words:', countLessonWords(lessonDm106))"` — ≥ 8000.
3. `grep -n 'TODO\|XXX\|【' docs/research/dm-ch01-wip/part-dm106.ts` — empty.
Report: word count, figures, exercise census, quiz key, tsc result, pinned-number confirmation.
