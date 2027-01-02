# SEAT alg72 — chapter 07 — lesson 7.2 "From Recursion to Tables"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch07-wip/part-eli5-alg72.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch07-wip/pins-alg72.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch07-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The rod-cutter witness: prices 1, 5, 8, 9, 10, 17, 17, 20, 24, 30 — revenues 1, 5, 8, 10, 13, 17, 18, 22, 25, 30
  - The naive census T(n) = 2ⁿ doubles per inch: 1,024 calls at n = 10 against 55 bottom-up inner loops
  - The memo-to-table discipline: same answers, one chosen fill order, dependency arrows respected
  - The split table s = 1, 2, 3, 2, 2, 6, 1, 2, 3, 10 reconstructs n = 9 as pieces 3 + 6 worth 25
  - The n = 4 snap: two 2-inch pieces pay 10, beating the 9-dollar sticker — the table finds what instinct splits wrong
  - The per-inch trap priced: for n = 6 the whole 6-inch piece (17/6 ≈ 2.83 per inch) is the best single buy


MECHANICAL FACTS: 89 blocks, quiz key [0, 1, 4, 3, 2], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 7613 (aim +2-5%, ~7841).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 07 72
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch07-wip/part-eli5-alg72.ts
