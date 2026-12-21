# SPEC alg403 — seat 4.3 'Linear-Time Sorting: Counting, Radix, Bucket' (algorithms ch.4)

Self-contained spec. Write to `docs/research/algo-ch04-wip/part-alg43-a.ts`
(the escape named: the model shift), `-b.ts` (counting + radix walks),
`-c.ts` (bucket + exercises + solutions). Module-scope law. Word floor
7,000 counted. **Every number engine-verified by `pin_check_alg4.py`
(88/88 GREEN) — copy EXACTLY.**

## Lesson identity
- id `alg-linear-time-sorting` (probe uniqueness)
- The thesis: the decision-tree bound of seat 4.1 (lg(n!)) binds the
  COMPARISON model; the linear-time families ESCAPE by not comparing keys —
  they read the key's DIGITS/VALUES directly. The escape is priced honestly:
  counting pays k, radix pays d·(n+k), bucket pays an assumption
  (uniformity). The model shift is the intellectual spine; the three walks
  are the body.

## Pinned register (copy exactly)
- Counting sort witness [4,1,3,4,2,1,0,4], k = 4 (values 0..4):
  result **[0,1,1,2,3,4,4,4]**; the census n + (k+1) prefix cells + n
  writes = **13 cell touches** on the 8-key/5-cell register (state the
  Θ(n + k) reading next to it).
- Radix (LSD, base 10) witness **[329, 457, 657, 839, 436, 720, 355]**
  (the CLRS-shaped digit family, OUR exact witness), d = 3 passes:
  - pass 1 (ones): **[720, 355, 436, 457, 657, 329, 839]**
  - pass 2 (tens): **[720, 329, 436, 839, 355, 457, 657]**
  - pass 3 (hundreds): **[329, 355, 436, 457, 657, 720, 839]** — sorted.
  Each pass a STABLE counting sort on one digit; stability argued from the
  pass-1→pass-2 register (457 before 657 survives because the sort is
  stable).
- Bucket: n uniform keys into n buckets; E[collisions] = n(n−1)/(2n) =
  (n−1)/2 — at n = 8: **3.5**; the expected insertion census
  E[Σn_i²]/n − 1 = **1 − 1/n** (at n = 8: 7/8 = 0.875); the assumption
  named (uniformity), the worst case named (all in one bucket → the
  insertion sort's quadratic).
- The honesty census (the bound's escape priced): lg(10⁶!) ≈
  **18,488,885** comparisons vs 10⁶ counting touches; lg(10⁴!) =
  **118,458**.

## Figure plan (BODY, 4 builders + 2 solution SVGs)
1. `alg43CountingRegisterSvg` — the counting sort's three registers on the
   witness: the count row, the prefix row, the placement row (lane cells
   with arrows), census 13 boxed.
2. `alg43RadixPassesSvg` — the three radix passes as three lanes of the
   same 7 keys re-ordering, the digit column highlighted per pass, the
   stability arrow noted between passes.
3. `alg43BucketUniformitySvg` — the bucket panel: 8 keys dropped into 8
   buckets under uniformity (spread) vs the degenerate lane (all one
   bucket), the expected census beside each.
4. `alg43ModelShiftSvg` — the model-shift panel: the decision tree (the
   comparison world) vs the direct-address row (the counting world), the
   18.5M vs 1M honesty census as the panel's bottom line.
- SOLUTION figures: the placement walk strip (counting exercise); one
  digit-table for the radix exercise.
- Same palette/caret/numbering laws.

## Census
4 + 4 + 4 = 12 exercises; quiz 5 items, key **[1,3,1,0,4]** (probed FREE;
re-probe at assembly).
