# SEAT dms21 — chapter 02 — lesson 2.1 "Relations, Tuples and Keys"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dms-ch02-wip/part-eli5-dms21.ts
PINS: /home/z/my-project/docs/research/eli5-dms-ch02-wip/pins-dms21.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dms-ch02-wip/SPEC-CORE.md (the RUN-14 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the film club: member(mid, name, city) 5 tuples degree 3 and loan(mid, film, genre, due) 5 tuples degree 4 — the chapter world walked row by row
  - the relation as a SET: no duplicates, order carries no meaning — the retype refused at the door
  - the domain discipline: every attribute draws from a declared set of permitted values, the atomic-value law against set-valued cells
  - the tuple as the ordered value list matching the schema’s arity — every member tuple 3 values, one per well
  - the keys first pass: mid’s 5 distinct values name every member row, the primary-key underline convention, loan’s (mid, film) pairs
  - the schema-vs-instance contract repriced on the club: the schema declared once, the instance these 5 rows today

MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings — weave every one into your re-voiced prose, exact):
  - member(mid
  - loan(mid
  - degree 3
  - the set law
  - atomic
  - mid

MECHANICAL FACTS: 65 blocks, quiz key [2, 3, 4, 0, 1], 6 exercise answers pinned, 14 terms.
WORD FLOOR: 9208 (aim +2-5%, ~9484).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dms_check_seat.py 02 21
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dms-ch02-wip/part-eli5-dms21.ts
