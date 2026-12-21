# SPEC alg402 — seat 4.2 'Mergesort and Quicksort Honestly' (algorithms ch.4)

Self-contained spec. Write to `docs/research/algo-ch04-wip/part-alg42-a.ts`
(opening + mergesort), `-b.ts` (quicksort + its honest worst case),
`-c.ts` (heapsort cross-ref + exercises + solutions). Module-scope law
(verbatim helper copies per part). Word floor 7,000 counted. **Every number
engine-verified by `pin_check_alg4.py` (88/88 GREEN) — copy EXACTLY.**

## Lesson identity
- id `alg-mergesort-quicksort-honestly` (probe uniqueness)
- The honest spine: ch.3 taught divide-and-conquer; this seat prices its two
  sorting champions EXACTLY and names the gap between their promises:
  mergesort's guarantee vs quicksort's gamble. The honest part is the THESIS:
  quicksort's worst case is n(n−1)/2 — quadratic — and the average is the
  repair, priced by the pivot-rank recursion.

## Pinned register (copy exactly)
- Mergesort exact comparison count C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n−1):
  powers of two C(n) = **n lg n − n + 1**: n=2→1, 4→5, 8→**17**, 16→**49**,
  32→**129**. Odd sizes (engine exact): n=3→**3**, 5→**8**, 6→**11**,
  7→**14**.
- The walk witness: [5, 2, 8, 1] sorts in **5 comparisons** (C(4) = 5,
  engine-verified by the recursive walk).
- Quicksort worst (sorted input, last-element pivot): n(n−1)/2 — n=6→**15**,
  n=8→**28**; the recurrence W(n) = (n−1) + W(n−1).
- Quicksort best (balanced): n=4→**4**, 7→**10**, 8→**13** (B(n) = (n−1) +
  B(⌊(n−1)/2⌋) + B(⌈(n−1)/2⌉)).
- Quicksort average: the pivot-rank DP A(n) = (n−1) + (1/n)Σ_k [A(k) +
  A(n−1−k)]; A(3) = 8/3 ≈ 2.6667; A(8) = **16.9214**; the closed form
  **2(n+1)H_n − 4n** matches the DP EXACTLY (n=8 and n=500 both
  engine-checked); the ratio A(500)/(2·500·ln 500) = **0.773** — the
  −(4−2γ)n term is still priced at n = 500; the honest asymptotic statement:
  A(n) ~ 2n ln n + O(n), i.e. ≈ 1.39 n lg n as n → ∞ (state it as asymptotic,
  NOT as an n=8 identity).
- The walk witness: [3, 6, 1, 7, 2] with Lomuto last-pivot: **6 comparisons**
  (partition 4 + 1 + 1), result [1, 2, 3, 6, 7].
- Heapsort cross-ref (the ds book owns the structure; this seat prices the
  census): build-heap on [4,1,3,2,16,9,10,14,8,7] = **14 comparisons**
  (OUR sift bill, engine-computed — do NOT attribute it to CLRS's figure),
  ≤ 2n generally.

## Figure plan (BODY, 4 builders + 2 solution SVGs)
1. `alg42MergeLedgerSvg` — the mergesort ledger on [5,2,8,1]: the split tree
   with per-node run sizes and the n−1 merge bill at each internal node,
   totals 5 boxed (viewBox ≈ 1000x440; annotation strip at bottom — the
   ch.3 tree-ledger lesson learned).
2. `alg42QuicksortGambleSvg` — the gamble panel: three input lanes (sorted /
   witness / reversed-feel) with their partition-tree shapes (cane vs balanced)
   and the bills 15 / 6 / the balanced 13 beside them.
3. `alg42HarmonicCurveSvg` — A(n)/n vs n (n = 2..64 engine values) with the
   asymptote 2 ln n·(approach) dashed; the '1.39 n lg n' asymptotic labeled
   honestly as asymptotic.
4. `alg42HeapSiftSvg` — the build-heap sift census on the 10-key witness:
   the array-as-tree with the sift path arrows and the per-sift comparison
   counts, total 14 boxed.
- SOLUTION figures: a merge-walk strip for the merge-bill exercise; a
  partition walk strip for the Lomuto exercise.
- Same palette/caret/numbering laws as spec-alg401.

## Census
4 + 4 + 4 = 12 exercises; quiz 5 items, key **[2,0,4,2,3]** (probed FREE vs
the live bank; re-probe at assembly). Ladder: L1 the formulas, L2 walks on
OUR witnesses, L3 the average-case craft (compute A(4) by the DP by hand —
engine value 16/4·? — NO: A(4) = 4.9167? — the spec pins ONLY the engine
values printed by pin_check_alg4.py at ship time; RUN 71's verifier re-runs
the engine and the seat copies from ITS output).
