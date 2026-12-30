# SEAT os42 — chapter 04 — lesson 4.2 "Semaphores and Locks Traced"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch04-wip/part-eli5-os42.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch04-wip/pins-os42.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch04-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the memory-model census: strongly vs weakly ordered, the barrier as the visibility cure
  - the test_and_set witness: one atomic swap, one false per episode
  - the compare_and_swap witness: the returned original is the verdict
  - the bounded-waiting exit walk: the j-cycle reaches every waiter in one turn
  - the mutex and the spinlock: the multicore honesty and the contention census
  - the semaphore census: S=2, four waiters, the dial to −2, FIFO wakeup
  - the Pathfinder witness: the three tiers, the VxWorks flag flip, Sha-Rajkumar-Lehoczky 1990
  - the liveness preview: the two-lock reversal closes the cycle

MECHANICAL FACTS: 57 blocks, quiz key [3, 2, 1, 0, 4], 9 exercise answers pinned, 10 terms.
WORD FLOOR: 7586 (aim +2-5%, ~7813).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 04 42
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch04-wip/part-eli5-os42.ts
