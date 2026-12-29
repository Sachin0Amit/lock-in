# SEAT ds55 — chapter 05 — lesson 5.5 "The Threaded Binary Tree, Named"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch05-wip/part-eli5-ds55.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch05-wip/pins-ds55.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch05-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The null-link census: a binary tree with n nodes carries n + 1 null links
  - The thread idea: null right → inorder successor, null left → predecessor
  - The stackless walk: the inorder traversal rides the threads, no stack, no recursion
  - The tag census: child-or-thread per link, 2 bits per node
  - The representation cost named honestly: memory against the recursion’s walk cost

MECHANICAL FACTS: 56 blocks, quiz key [3, 2, 4, 3, 1], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 10586 (aim +2-5%, ~10904).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 05 55
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch05-wip/part-eli5-ds55.ts
