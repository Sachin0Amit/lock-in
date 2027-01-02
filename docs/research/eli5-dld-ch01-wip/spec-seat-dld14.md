# SEAT dld14 — chapter 01 — lesson 1.4 "Floating-Point: the Fraction and the Exponent"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch01-wip/part-eli5-dld14.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch01-wip/pins-dld14.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch01-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - IEEE 754 fields
  - bias 127/1023
  - normalization
  - machine epsilon
  - the 0.1+0.2 witness
  - exactness ceilings 2²⁴/2⁵³
  - subnormals

MECHANICAL FACTS: 69 blocks, quiz key [1, 0, 1, 1, 1], 6 exercise answers pinned, 0 terms.
WORD FLOOR: 7400 (aim +2-5%, ~7622).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 01 14
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch01-wip/part-eli5-dld14.ts
