# SEAT dms13 — chapter 01 — lesson 1.3 "The Three-Schema Architecture and Data Independence"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch01-wip/part-eli5-dms13.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch01-wip/pins-dms13.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch01-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the levels census: external views, conceptual whole, internal files
  - logical data independence: the conceptual changes without breaking the external views
  - physical data independence: the internal changes without breaking the conceptual
  - the direction census: physical the everyday one, logical the rarer one
  - the language census: DDL defines, DML manipulates
  - the SQL preview named as chapter 3’s subject

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - external
  - conceptual
  - internal
  - independence
  - DDL
  - DML

MECHANICAL FACTS: 52 blocks, quiz key [2, 0, 3, 4, 1], 6 exercise answers pinned, 6 terms.
WORD FLOOR: 7718 (aim +2-5%, ~7949).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 01 13
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch01-wip/part-eli5-dms13.ts
