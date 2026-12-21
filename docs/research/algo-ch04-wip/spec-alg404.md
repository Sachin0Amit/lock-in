# SPEC alg404 — seat 4.4 'Selection: the Median in Linear Time' (algorithms ch.4)

Self-contained spec. Write to `docs/research/algo-ch04-wip/part-alg44-a.ts`
(order statistics named + the min/max census), `-b.ts` (randomized select +
the DP), `-c.ts` (median-of-medians + exercises + solutions). Module-scope
law. Word floor 7,000 counted. **Every number engine-verified by
`pin_check_alg4.py` (88/88 GREEN) — copy EXACTLY.**

## Lesson identity
- id `alg-selection-median-linear` (probe uniqueness)
- The thesis: sorting to FIND one order statistic pays the whole census
  (n lg n); selection pays linear — first the pairwise-tournament census
  (min/max in ⌈3n/2⌉ − 2), then randomized select (expected linear, the
  quicksort DP minus the both-sides sum), then the deterministic guarantee
  (median-of-medians: T(n) = T(n/5) + T(7n/10) + Θ(n), the level-sum decay
  1/5 + 7/10 = 9/10 < 1). This closes ch.4: the census bounded, the sorts
  priced, the escape walked, the statistic selected.

## Pinned register (copy exactly)
- min/max: ⌈3n/2⌉ − 2: n=2→**1**, 3→**3**, 4→**4**, 5→**6**, 6→**7**,
  7→**9**, 8→**10** (the pairwise-pairing argument; odd n carries the
  lone survivor).
- Second smallest: the tournament n − 1 + the winner's path ⌈lg n⌉ − 1 →
  total **n + ⌈lg n⌉ − 2**: n=4→**4**, 6→**7**, 8→**9**.
- Randomized select expected comparisons (the (pivot, target) DP, model
  allows t = r — state the model): E(2) = **1**, E(3) = **22/9 ≈ 2.4444**,
  E(5) = **6.0800**, E(8) = **12.5393**, E(100) = **271.086** (< 4n),
  E(200) = **565.741** (in (2n, 4n)).
- Median-of-medians discards: g = ⌊n/5⌋ groups, eliminated ≥ 3·⌊g/2⌋:
  n=10→**3**, 25→**6**, 50→**15**, 100→**30** (= 0.30n; recurse ≤ 70).
- The decay: 1/5 + 7/10 = **0.9 < 1**; the geometric cap 1/(1−0.9) = **10**
  levels — the linear-time engine named.
- The group-of-5 census: sorting each group optimally = ⌈lg 5!⌉ =
  **7 comparisons** (the seat-4.1 bound returning).
- The ch.3 register returns: OUR witness [12, 28, 33, 47, 55, 91, 7, 3]
  sorts to [3, 7, 12, 28, 33, 47, 55, 91]; the true median (even) =
  **30.5**; the 3rd order statistic = **12**; the upper median = **33**.

## Figure plan (BODY, 3 builders + 2 solution SVGs)
1. `alg44MinMaxTournamentSvg` — the pairwise tournament on 8 keys: the
   pairing bracket, winners/losers lanes, the census 10 boxed (badges
   ≥ 10.5 units, dark ink on light discs).
2. `alg44SelectDPPanelSvg` — the select DP panel: the pivot-rank strip with
   the side-containment arrows, E(3) = 22/9 boxed beside the enumeration
   (3×3 case grid compressed to the three pivot cases).
3. `alg44MoMDecaySvg` — the median-of-medians decay: n → n/5 + 7n/10 with
   the 3n/10 discard shaded, the 0.9 level-sum decay bar strip, the '≤ 10
   levels' cap labeled.
- SOLUTION figures: the tournament strip for the second-smallest exercise;
  the discard census strip for the L3 median-of-medians exercise.
- Same palette/caret/numbering laws.

## Census
4 + 4 + 4 = 12 exercises; quiz 5 items, key **[4,1,0,4,3]** (probed FREE;
re-probe at assembly). The chapter close: the final callout names the four
seats' arc (bound → sorts → escape → select) and hands to ch.5 'Searching:
Structures as Machinery'.
