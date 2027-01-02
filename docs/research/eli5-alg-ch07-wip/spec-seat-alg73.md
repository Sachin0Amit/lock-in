# SEAT alg73 — chapter 07 — lesson 7.3 "The Canonical Census: LCS, Matrix-Chain, Knapsack"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch07-wip/part-eli5-alg73.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch07-wip/pins-alg73.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch07-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - LCS witness: riverbed × driver fills 63 cells with 48 comparisons and walks the diagonal r-i-v-e-r to length 5
  - The two-branch c-rule: diagonal-plus-one on a match, max-of-above-and-left otherwise — a proved sentence per cell
  - Matrix-chain witness: dimensions (20, 15, 40, 10, 25, 5, 30) — optimum 10,750 scalars via ((A1(A2(A3(A4A5))))A6)
  - The order spread priced: left-to-right 30,500, worst 79,750, 41 distinct costs — a 7.4× lever closed by 15 cells
  - Knapsack witness: capacity 11, items A(2,7) B(3,11) C(5,16) D(7,24) E(4,14) — optimum 38 at the exactly-full pack {D,E}
  - The census table: states first, cells second, neighbours third — Θ(mn), Θ(n³), Θ(nW) as three growth personalities


MECHANICAL FACTS: 92 blocks, quiz key [0, 2, 1, 4, 3], 12 exercise answers pinned, 0 terms.
WORD FLOOR: 7218 (aim +2-5%, ~7434).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 07 73
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch07-wip/part-eli5-alg73.ts
