# SEAT ds53 — chapter 05 — lesson 5.3 "BST: Search Organised as Structure"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch05-wip/part-eli5-ds53.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch05-wip/pins-ds53.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch05-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The BST law: left < node < right, recursively — ch.1’s binary search standing upright
  - The degenerate witness: sorted insertion builds a right spine (height 14, Kiran at 11 hops)
  - The balanced witness: median-first insertion builds height 3 (Kiran at 4 hops)
  - The search path: too small / too large / found, hop by hop
  - The inorder law: both trees’ inorder = the identical sorted roster
  - The delete census: leaf detach, one-child splice, two-children successor swap

MECHANICAL FACTS: 72 blocks, quiz key [1, 2, 0, 2, 3], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 12340 (aim +2-5%, ~12710).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 05 53
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch05-wip/part-eli5-ds53.ts
