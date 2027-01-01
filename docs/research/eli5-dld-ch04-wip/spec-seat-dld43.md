# SEAT dld43 — chapter 04 — lesson 4.3 "Multiplication and Division: the Shift-and-Add Discipline"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch04-wip/part-eli5-dld43.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch04-wip/pins-dld43.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch04-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - multiply and divide as microoperation sequences
  - shift-and-add multiplication
  - the register machine view
  - the Booth pair rule
  - runs of ones and the string recoding
  - signed multiplication without correction
  - restoring division
  - the all-combinational array alternative

MECHANICAL FACTS: 59 blocks, quiz key [3, 1, 4, 2, 0], 7 exercise answers pinned, 8 terms.
WORD FLOOR: 8139 (aim +2-5%, ~8383).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 04 43
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch04-wip/part-eli5-dld43.ts
