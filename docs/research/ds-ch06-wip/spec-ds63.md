# SPEC seat 63 — 'The Priority Queue in Practice' (part-ds63-a/b/c.ts, blocks63a/b/c)

**Lesson meta:** id ds-priority-queue-practice, number 6.3. Sources: cs-ds-clrs3e + cs-ds-gate-s4. Prereq: ds-sift-up-down-build-heap.

**Arc:** (1) the ADT census: insert, extract-max, peek, isEmpty — and the change-priority verb; ch.1's operations-named, representation-hidden contract riding a heap for the first time; (2) THE IMPROVEMENT PROMISE KEPT: 4.2's waitlist scanned all n = 10 candidates per serve; the heap serves the root in one read and repairs in at most ⌊log₂ 10⌋ = 3 levels — on Indrayani's serve: the scan 10 against the heap's 2 swaps; (3) THE CHANGE-PRIORITY WITNESS: Harsh 31 at index 8 (condition worsens, re-scored 92) rides exactly 2 sift-up swaps — over Divya 65 (8 → 4), then over Bhaskar 87 (4 → 2) — landing under the root; the heap reads [96, 92, 74, 87, 26, 53, 19, 65, 42, 8]; (4) the scheduler cross-reference (the Operating Systems book's ready queue rides a priority structure — highest-first is extract-max in another coat; cross-referenced, never duplicated); the Dijkstra cross-reference (the Algorithms book's shortest path rides the min form); the two dialects named honestly (max/min — the same machinery, the comparison flipped); (5) the after-state census — the standing exam register; close to ch.7 (the hash table's O(1) promise named as the next door). GATE lens: after-state census.

**Quiz key (V-DS63): [2, 0, 0, 1, 3]**
**Pins:** C01-C07.
**Builders:** ds63AdtCensusSvg() (the ADT verbs priced on the heap), ds63PromotionSvg() (Harsh's two-hop promotion drawn), + ds63CostCurveSvg() (solution — the O(n) scan against the O(log n) sift), ds63CrossRefSvg() (solution).
**Figures:** body: the ADT census; the promotion walk. Solution: the cost curve; the cross-reference map.
