# SEAT alg74 — chapter 07 — lesson 7.4 "Recognising DP in the Wild"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch07-wip/part-eli5-alg74.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch07-wip/pins-alg74.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch07-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The two-question gate: optimal substructure plus overlapping subproblems — both green or no table
  - Coin witness: coins {1, 3, 4} fill T[0..8] = 0, 1, 2, 1, 1, 2, 2, 2, 2 — greedy takes 3 coins at 6, the table 2 (3+3)
  - LIS witness: [5, 2, 8, 6, 3, 9] fills L = 1, 1, 2, 2, 2, 3 with witness chain 5→8→9 and honest ties named
  - The state-space census: 31, 10, 63, 21, 72, 9, 6 cells across the seven witnesses — states × neighbours = work
  - The three state shapes: index (fib, coin), pair (LCS, pack), interval (chain) — write the state sentence first
  - The boundaries: strangers vs overlaps splits D&C from DP; proved vs plausible splits greedy from DP; memo changes bookkeeping, never maths


MECHANICAL FACTS: 98 blocks, quiz key [0, 2, 3, 1, 4], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 7144 (aim +2-5%, ~7358).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 07 74
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch07-wip/part-eli5-alg74.ts
