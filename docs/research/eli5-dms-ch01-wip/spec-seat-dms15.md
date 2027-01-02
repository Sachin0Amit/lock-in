# SEAT dms15 — chapter 01 — lesson 1.5 "The Engine Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch01-wip/part-eli5-dms15.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch01-wip/pins-dms15.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch01-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the engine census: the storage manager, the query processor, the transaction manager
  - the storage sub-census: file manager, buffer manager, authorization and integrity manager, DDL interpreter
  - the query sub-census: DML compiler, query interpreter, query optimizer
  - the transaction sub-census: concurrency control, recovery, the deadlock echo
  - the architecture census: centralized, client/server two-tier, three-tier
  - the history echo: the tape and disk ancestors to the relational turn

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - storage manager
  - query processor
  - transaction manager
  - buffer manager
  - optimizer
  - three-tier

MECHANICAL FACTS: 62 blocks, quiz key [2, 1, 3, 4, 0], 7 exercise answers pinned, 16 terms.
WORD FLOOR: 9619 (aim +2-5%, ~9907).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 01 15
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch01-wip/part-eli5-dms15.ts
