# SEAT dld63 — chapter 06 — lesson 6.3 "State Reduction and Assignment"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch06-wip/part-eli5-dld63.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch06-wip/pins-dld63.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch06-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the two independent cost levers: fewer states and smarter codes
  - the equivalence law and the partition-refinement procedure
  - the 6-to-4 reduction flagship that actually removes a flip-flop
  - the excitation tables of the RS, JK, D and T families (the designer’s reverse gear)
  - the assignment-orbit census: 3, 140, 420, 840 distinct assignments
  - the 15/10/13 pricing table: the coding IS logic
  - unused codes after assignment as don’t-cares with an audit duty

MECHANICAL FACTS: 96 blocks, quiz key [3, 2, 4, 0, 1], 7 exercise answers pinned, 10 terms.
WORD FLOOR: 11703 (aim +2-5%, ~12054).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 06 63
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch06-wip/part-eli5-dld63.ts
