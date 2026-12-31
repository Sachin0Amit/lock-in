# SEAT os102 — chapter 10 — lesson 10.2 "The Craft Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch10-wip/part-eli5-os102.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch10-wip/pins-os102.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch10-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the four GATE numerical types: Gantt traces, banker’s tables, fault arithmetic, fork counts
  - the Gantt cousin: W/X/Y/Z at 13.5 vs 9.5 average wait
  - the Banker cousin: the P2 -> P3 -> P1 safe walk and the stuck state
  - the EAT cousin: 140 ns at the 80-percent hit
  - the fork cousin: 4 forks, 16 processes, 15 children

MECHANICAL FACTS: 63 blocks, quiz key [0, 3, 2, 1, 4], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 8554 (aim +2-5%, ~8810).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 10 102
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch10-wip/part-eli5-os102.ts
