# SEAT dld82 — chapter 08 — lesson 8.2 "Races and the Essential Hazards"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch08-wip/part-eli5-dld82.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch08-wip/pins-dld82.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch08-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the race defined: two secondaries commanded to change simultaneously
  - non-critical versus critical: the order-sensitivity taxonomy
  - the two witnesses: both orders to 11 versus the diversion to different basins
  - the race-free assignment: adjacency at Hamming distance 1
  - the essential hazard: unequal delays along two paths from one input
  - the essential-hazard cure: make the affected path the longest
  - the combinational cousins: static-1, static-0 and dynamic hazards with the consensus cure

MECHANICAL FACTS: 59 blocks, quiz key [1, 4, 0, 3, 2], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 10295 (aim +2-5%, ~10603).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 08 82
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch08-wip/part-eli5-dld82.ts
