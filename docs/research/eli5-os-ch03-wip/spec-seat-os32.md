# SEAT os32 — chapter 03 — lesson 3.2 "The Algorithm Census with Gantt Arithmetic"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch03-wip/part-eli5-os32.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch03-wip/pins-os32.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch03-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the flagship workload: A 20, B 4, C 6 ms, priced on every algorithm
  - FCFS 44/3 with the convoy witness 14/3
  - SJF optimality and its clairvoyance caveat
  - the SRTF remaining-time rule and the preemption witness
  - the priority trio with starvation and the aging cure
  - RR-5 29/3 with the quantum trade and the 80-percent rule
  - the census table: one workload, three honest prices

MECHANICAL FACTS: 69 blocks, quiz key [0, 1, 4, 2, 3], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 8759 (aim +2-5%, ~9021).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 03 32
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch03-wip/part-eli5-os32.ts
