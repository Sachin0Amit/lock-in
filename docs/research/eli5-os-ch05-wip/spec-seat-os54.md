# SEAT os54 — chapter 05 — lesson 5.4 "Detection and Recovery"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch05-wip/part-eli5-os54.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch05-wip/pins-os54.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the wait-for ring: the 3-cycle with hungry P4 outside it
  - the detection matrix walk: Work and Finish, scan, add, repeat
  - the twin shapes: the detection walk is the safety walk wearing current requests
  - the two states: healthy to Work (4,4,3), stuck at (1,0,0) with four deadlocked
  - the recovery census: abort all, abort one at a time, preempt a victim
  - the victim rules: select by cost, roll back, guard the victim against starvation

MECHANICAL FACTS: 64 blocks, quiz key [3, 2, 4, 1, 0], 7 exercise answers pinned, 18 terms.
WORD FLOOR: 10067 (aim +2-5%, ~10369).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 05 54
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch05-wip/part-eli5-os54.ts
