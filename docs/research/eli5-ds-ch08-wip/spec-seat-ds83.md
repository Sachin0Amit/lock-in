# SEAT ds83 — chapter 08 — lesson 8.3 "Traversals as Structure Discipline"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch08-wip/part-eli5-ds83.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch08-wip/pins-ds83.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch08-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE BFS: the queue’s discipline — from Ambavane the pinned order with the frontier levels 1/3/4
  - THE DFS: the stack’s discipline — from Ambavane the pinned deepest-first order
  - The order honesty: both walks visit all 8 — the same reachability, two disciplines
  - Both O(V + E): every station and every track touched once
  - The traversals as structure discipline: BFS’s frontier IS the level census, DFS’s walk IS the recursion

MECHANICAL FACTS: 50 blocks, quiz key [2, 1, 0, 0, 3], 6 exercise answers pinned, 8 terms.
WORD FLOOR: 10176 (aim +2-5%, ~10481).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 08 83
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch08-wip/part-eli5-ds83.ts
