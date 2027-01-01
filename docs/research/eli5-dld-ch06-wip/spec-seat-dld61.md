# SEAT dld61 — chapter 06 — lesson 6.1 "Flip-Flops and Their Triggering"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch06-wip/part-eli5-dld61.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch06-wip/pins-dld61.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch06-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the memoryless ceiling: why combinational machines cannot remember
  - the sequential block diagram: combinational circuit plus memory elements plus the feedback path
  - the SR latch from cross-coupled NOR and NAND gates and its forbidden pair
  - the clocked family census: RS, D, JK and T characteristic tables and equations
  - the race-around condition and its three cures: pulse-width discipline, master-slave, edge triggering
  - direct asynchronous preset and clear: the master-reset ritual
  - the 8-route flip-flop conversion census: gate by Q or feed the XOR

MECHANICAL FACTS: 99 blocks, quiz key [2, 0, 3, 1, 4], 6 exercise answers pinned, 22 terms.
WORD FLOOR: 13347 (aim +2-5%, ~13747).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 06 61
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch06-wip/part-eli5-dld61.ts
