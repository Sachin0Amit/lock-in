# SEAT os44 — chapter 04 — lesson 4.4 "The Classic Problems, Solved Honestly"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch04-wip/part-eli5-os44.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch04-wip/pins-os44.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the bounded-buffer census: (8,0,1) → (3,5,1) → (6,2,1) and the partition invariant
  - the mutex-guards-the-touch law: the ordering trap named
  - the readers-writers census: (0,1,1) → (3,1,0) → (0,1,1) with the guarded readcount
  - the starvation honesty: reader-priority vs writer-preference, the trade moved never removed
  - the five-chopstick cycle: the deadlock witness and the three cures
  - the kernel echo: Windows dispatcher objects, Linux futexes, POSIX named semaphores

MECHANICAL FACTS: 53 blocks, quiz key [1, 2, 3, 4, 0], 11 exercise answers pinned, 10 terms.
WORD FLOOR: 7202 (aim +2-5%, ~7418).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 04 44
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch04-wip/part-eli5-os44.ts
