# SEAT dms6B — chapter 06 — lesson 6.2 "B+ Trees: the Structure Disk Wants"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch06-wip/part-eli5-dms6B.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch06-wip/pins-dms6B.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch06-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - B+ tree
  - fanout arithmetic
  - copy-up versus move-up
  - leaf split
  - borrow before merge
  - root contraction
  - bulk loading
  - the height bound

MECHANICAL FACTS: 53 blocks, quiz key [0, 1, 3, 0, 4], 15 exercise answers pinned, 8 terms.
WORD FLOOR: 6396 (aim +2-5%, ~6587).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 06 6B
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch06-wip/part-eli5-dms6B.ts
