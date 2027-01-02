# SEAT alg41 — chapter 04 — lesson 4.1 "The Sorting Census and Its Bound"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch04-wip/part-eli5-alg41.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch04-wip/pins-alg41.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch04-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The comparison model named: a census counts comparisons between keys — the only act that reveals order — not moves, writes or seconds
  - The insertion warm-up priced exactly: 5 / 7 / 15 comparisons on the sorted / pi-prefix / reversed lanes, same keys, same method
  - The inversion bridge: comparisons = inversions + (n − 1) − early stops, exact on all three lanes; comparisons ≥ inversions for every comparison sort
  - The decision-tree bound: n! outcomes force height ≥ lg(n!) — ⌈lg 4!⌉ = 5 met by the optimal four-key tree, ⌈lg 12!⌉ = 29
  - Stirling's census: lg n! ≈ n lg n − n lg e + ½ lg(2πn), gaps under one bit at n = 10/100/1000 — the bound's shape is n lg n
  - The honesty census: lg(10⁶!) ≈ 18,488,885 comparisons vs 10⁶ counting touches — the bound binds a model, not the world


MECHANICAL FACTS: 50 blocks, quiz key [0, 4, 4, 1, 3], 12 exercise answers pinned, 5 terms.
WORD FLOOR: 7009 (aim +2-5%, ~7219).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 04 41
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch04-wip/part-eli5-alg41.ts
