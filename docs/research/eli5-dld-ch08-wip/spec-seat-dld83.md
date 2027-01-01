# SEAT dld83 — chapter 08 — lesson 8.3 "Analysis of Fundamental-Mode Circuits"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch08-wip/part-eli5-dld83.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch08-wip/pins-dld83.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch08-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the six-step analysis procedure: from labelled loops to the flow table
  - the flagship analysis: Y = S + Ey, the set-dominant gated cell
  - the stability census: the enabled-hold column with two stable states
  - the five-leg analysis walk read straight off the census
  - from transition table to flow table: naming states and merging rows
  - the output map and the Mealy/Moore honesty at async level
  - latches as the honest async subset: the sync cures for async diseases

MECHANICAL FACTS: 65 blocks, quiz key [1, 2, 4, 0, 3], 6 exercise answers pinned, 16 terms.
WORD FLOOR: 12037 (aim +2-5%, ~12398).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 08 83
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch08-wip/part-eli5-dld83.ts
