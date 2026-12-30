# SEAT os41 — chapter 04 — lesson 4.1 "The Race Problem, Computed"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch04-wip/part-eli5-os41.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch04-wip/pins-os41.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the race condition: outcome depends on the interleaving order
  - the 12-counter census: 20 schedules, outcomes 11/12/13, correct-in-2
  - the lost-update witness: both loads before both stores doom the pair
  - one statement, three machine steps: the register decomposition
  - the critical-section requirements: mutual exclusion, progress, bounded waiting
  - the four-section structure: entry, critical, exit, remainder
  - the kernel honesty: nonpreemptive runs to completion, preemptive needs the discipline

MECHANICAL FACTS: 62 blocks, quiz key [4, 1, 3, 2, 0], 9 exercise answers pinned, 9 terms.
WORD FLOOR: 7511 (aim +2-5%, ~7736).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 04 41
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch04-wip/part-eli5-os41.ts
