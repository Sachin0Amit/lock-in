# SEAT dms34 — chapter 03 — lesson 3.4 "Aggregation, Grouping and Subqueries"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch03-wip/part-eli5-dms34.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch03-wip/pins-dms34.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch03-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Group by: the group-then-count discipline
  - The join-then-group pipe and the having gate
  - The nest: in, not in, exists, not exists, the scalar subquery
  - Some and all: the quantifier discipline
  - Derived tables and the with clause

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - 170

MECHANICAL FACTS: 81 blocks, quiz key [2, 0, 3, 4, 4], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 10289 (aim +2-5%, ~10597).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 03 34
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch03-wip/part-eli5-dms34.ts
