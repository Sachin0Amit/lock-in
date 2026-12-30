# SEAT os51 — chapter 05 — lesson 5.1 "The Four Conditions, Derived"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch05-wip/part-eli5-os51.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch05-wip/pins-os51.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the system model: request, use, release; sharable vs dedicated, preemptible vs not
  - the deadlock witness: P1 holds R1 and waits for R2, P2 holds R2 and waits for R1
  - the four conditions: mutual exclusion, hold and wait, no preemption, circular wait
  - the counterfactual escapes: share it, ask atomically, preempt it, order the total
  - the necessity logic: all four necessary, break any one and the deadlock cannot form
  - the starvation distinction: indefinite waiting without a cycle against the frozen set

MECHANICAL FACTS: 57 blocks, quiz key [1, 0, 4, 3, 2], 6 exercise answers pinned, 18 terms.
WORD FLOOR: 8465 (aim +2-5%, ~8718).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 05 51
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch05-wip/part-eli5-os51.ts
