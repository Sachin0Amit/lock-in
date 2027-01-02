# SEAT alg71 — chapter 07 — lesson 7.1 "Overlapping Subproblems: the Disease"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch07-wip/part-eli5-alg71.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch07-wip/pins-alg71.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch07-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The naive fib tree: 25 calls for 7 distinct questions — the disease made visible (multiplicity 5, 8, 5, 3, 2, 1, 1)
  - The call census C(n) = 1 + C(n-1) + C(n-2): 177 at n = 10, 2,692,537 at n = 30, climbing about 1.62× per step
  - The sticky-note cure: memo calls exactly 2n − 1 (misses n − 1, seeds 2, repeat hits n − 2) — 59 calls at n = 30
  - The tree folds into a 7-node, 10-arrow DAG — dynamic programming sees the map instead of the tree
  - fib(2) is invoked 34 times inside fib(10): repeats walk the fibonacci ladder backwards
  - The two-condition gate: optimal substructure + overlapping subproblems — both green or no table


MECHANICAL FACTS: 103 blocks, quiz key [0, 1, 2, 4, 3], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 7137 (aim +2-5%, ~7351).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 07 71
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch07-wip/part-eli5-alg71.ts
