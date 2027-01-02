# SEAT alg44 — chapter 04 — lesson 4.4 "Selection: the Median in Linear Time"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch04-wip/part-eli5-alg44.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch04-wip/pins-alg44.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch04-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Order statistics named: sorting to find one statistic pays the whole census; selection pays linear
  - The min/max tournament: ⌈3n/2⌉ − 2 (1/3/4/6/7/9/10 at n = 2..8), the pairwise-pairing argument, odd n's lone survivor
  - The second smallest: n − 1 + the winner's path ⌈lg n⌉ − 1 → n + ⌈lg n⌉ − 2 (4/7/9 at n = 4/6/8)
  - Randomized select: the quicksort partition with ONE side recursed; the (pivot, target) DP with t = r allowed — E(3) = 22/9, E(100) = 271.086 < 4n
  - Median-of-medians: groups of 5 at ⌈lg 5!⌉ = 7 comparisons, the discard ≥ 3·⌊g/2⌋ (3/6/15/30), the decay 1/5 + 7/10 = 0.9 < 1 capped at 10 levels
  - The ch.3 register returns: [12,28,33,47,55,91,7,3] — median 30.5, 3rd statistic 12, upper median 33


MECHANICAL FACTS: 50 blocks, quiz key [4, 1, 0, 4, 3], 12 exercise answers pinned, 8 terms.
WORD FLOOR: 8467 (aim +2-5%, ~8721).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 04 44
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch04-wip/part-eli5-alg44.ts
