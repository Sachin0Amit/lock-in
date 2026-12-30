# SEAT os64 — chapter 06 — lesson 6.4 "Thrashing and Working Sets"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch06-wip/part-eli5-os64.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch06-wip/pins-os64.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the frame-allocation ladder: equal, proportional, working-set demand
  - thrashing defined: more time paging than executing
  - the deadly feedback: low CPU usage admits more processes, which makes it worse
  - the working-set window: the delta-10 walk, the peak of 5 pages
  - the admission arithmetic: the union of working sets is the demand
  - the PFF alternative: the two-threshold control loop

MECHANICAL FACTS: 59 blocks, quiz key [0, 2, 3, 4, 1], 6 exercise answers pinned, 14 terms.
WORD FLOOR: 8709 (aim +2-5%, ~8970).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 06 64
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch06-wip/part-eli5-os64.ts
