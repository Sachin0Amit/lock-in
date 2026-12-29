# SEAT ds54 — chapter 05 — lesson 5.4 "The Balance Problem: AVL"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch05-wip/part-eli5-ds54.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch05-wip/pins-ds54.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch05-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The balance problem: the degenerate spine is the linked list
  - The balance factor census: height(left) − height(right), legal −1/0/+1
  - The rotation witness: 41207 → 43952 → 46546 and the RR left rotation
  - The four cases: LL, RR, LR, RL — read from the two steps of imbalance
  - The AVL law: |BF| ≤ 1 at every node, height within 1.44·log₂(n+2)
  - The red-black hand-off: the exam’s other balanced tree lives in Algorithms

MECHANICAL FACTS: 53 blocks, quiz key [2, 3, 0, 0, 1], 6 exercise answers pinned, 7 terms.
WORD FLOOR: 9737 (aim +2-5%, ~10029).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 05 54
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch05-wip/part-eli5-ds54.ts
