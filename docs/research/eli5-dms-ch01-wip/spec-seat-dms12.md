# SEAT dms12 — chapter 01 — lesson 1.2 "Schemas, Instances and Data Models"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch01-wip/part-eli5-dms12.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch01-wip/pins-dms12.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch01-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the type-vs-value contract: schema the type, instance the values at a moment
  - the instructor relation: ID, name, dept_name, salary — 4 columns
  - the instance walk: 4 tuples at t1, 5 at t2, the schema held
  - the model census: relational the spine, network and hierarchical the ancestors, object-based the fourth
  - the relational dictionary: relations the tables, attributes the columns, tuples the rows
  - the keys preview: the candidate key as a schema promise

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - instructor
  - dept_name
  - schema
  - t_1
  - t_2

MECHANICAL FACTS: 54 blocks, quiz key [1, 4, 2, 3, 0], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 8163 (aim +2-5%, ~8407).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 01 12
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch01-wip/part-eli5-dms12.ts
