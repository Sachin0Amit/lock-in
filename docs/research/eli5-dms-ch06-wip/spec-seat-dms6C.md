# SEAT dms6C — chapter 06 — lesson 6.3 "Ordered versus Hashed Indexing"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch06-wip/part-eli5-dms6C.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch06-wip/pins-dms6C.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch06-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - static hashing
  - bucket arithmetic
  - extendible hashing
  - directory doubling
  - clustered versus unclustered
  - the range-scan trap
  - the verdict matrix
  - the LSM echo

MECHANICAL FACTS: 46 blocks, quiz key [0, 1, 4, 2, 0], 15 exercise answers pinned, 8 terms.
WORD FLOOR: 6378 (aim +2-5%, ~6569).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 06 6C
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch06-wip/part-eli5-dms6C.ts
