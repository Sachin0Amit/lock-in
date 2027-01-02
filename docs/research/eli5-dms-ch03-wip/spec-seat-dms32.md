# SEAT dms32 — chapter 03 — lesson 3.2 "DDL and DML: CREATE, ALTER, DROP, INSERT, UPDATE, DELETE"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch03-wip/part-eli5-dms32.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch03-wip/pins-dms32.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch03-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The schema-instance contract as the DDL/DML split
  - The seven-type census with the char/varchar and numeric-precision laws
  - The create-table walk with composite and foreign keys
  - The DML trio: insert, the insert-select, update, delete
  - Alter and drop: renovating and retiring the structure

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - Farid
  - 44.5

MECHANICAL FACTS: 55 blocks, quiz key [0, 3, 3, 4, 2], 9 exercise answers pinned, 0 terms.
WORD FLOOR: 7380 (aim +2-5%, ~7601).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 03 32
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch03-wip/part-eli5-dms32.ts
