# SEAT alg81 — chapter 08 — lesson 8.1 "The Greedy Idea and Its Proof Duty"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch08-wip/part-eli5-alg81.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch08-wip/pins-alg81.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch08-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The booking game: one room, half-open slices [s, f), touching is compatible — 32 subsets brute-forced on W1, 8 on W2
  - The earliest-start trap: grabbing A [0,10) first books 1 showing against the unique optimum 4 {B,C,D,E}
  - The shortest-first trap on W2: booking the 2-wide B blocks both neighbours — 1 against the optimum 2 {A,C}
  - Earliest-finish wins by proof: f* = 2 (B) heads the unique optimum, and the remainder is a smaller booking game
  - The exchange argument: any optimum swaps into the greedy's choices one head at a time, never shrinking
  - Fractional knapsack by density: B(7.0), A(6.0), C(3.0) fills 10 exactly for 57 — provable; the 0/1 optimum is 51, gap 6, no proof


MECHANICAL FACTS: 47 blocks, quiz key [3, 1, 0, 4, 2], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 4409 (aim +2-5%, ~4541).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 08 81
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch08-wip/part-eli5-alg81.ts
