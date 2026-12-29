# SEAT ds52 — chapter 05 — lesson 5.2 "Binary Trees and Their Properties"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch05-wip/part-eli5-ds52.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch05-wip/pins-ds52.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch05-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The binary constraint: at most two named children, left and right
  - The level census: level i holds at most 2ⁱ nodes (1/2/4/8)
  - The perfect tree: height 3 holds 2⁴ − 1 = 15 nodes (1+2+4+8)
  - The height law: n nodes force height at least ⌈log₂(n+1)⌉ − 1
  - The full/complete census: the complete tree’s shape is the array representation’s
  - The skew witness: a chain of n nodes has height n − 1 — the linked list in disguise

MECHANICAL FACTS: 66 blocks, quiz key [0, 3, 1, 4, 1], 6 exercise answers pinned, 12 terms.
WORD FLOOR: 10314 (aim +2-5%, ~10623).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 05 52
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch05-wip/part-eli5-ds52.ts
