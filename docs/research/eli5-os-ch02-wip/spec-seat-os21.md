# SEAT os21 — chapter 02 — lesson 2.1 "The Process Concept and Its State Diagram"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch02-wip/part-eli5-os21.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch02-wip/pins-os21.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the program versus the process: the passive file and the active entity
  - the five-state census: new, ready, running, waiting, terminated
  - the six named transitions of the state diagram
  - the single-core law: one running process per core at any instant
  - the eight-field PCB census: the repository for restart
  - the Linux ground: task_struct, pid, systemd at the root
  - the queue preview: ready queue, device queues, the scheduler pair named

MECHANICAL FACTS: 59 blocks, quiz key [4, 1, 0, 4, 2], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 8702 (aim +2-5%, ~8963).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 02 21
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch02-wip/part-eli5-os21.ts
