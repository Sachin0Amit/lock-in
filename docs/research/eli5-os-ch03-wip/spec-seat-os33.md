# SEAT os33 — chapter 03 — lesson 3.3 "Multilevel Feedback and the Linux Reality"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch03-wip/part-eli5-os33.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch03-wip/pins-os33.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch03-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the multilevel queue census: partitioned queues and the among-queues question
  - the feedback flagship: promotion of the starved, demotion of the long
  - the honest verdict: approximating SJF without clairvoyance
  - the CFS idea: the ideal multi-tasking CPU and vruntime
  - the red-black tree and the leftmost pick
  - the nice census: weights 1024, the 1.25x steps, the 55.5/44.5 race
  - the policy census: SCHED_OTHER, FIFO, RR, BATCH, IDLE

MECHANICAL FACTS: 59 blocks, quiz key [1, 3, 2, 0, 4], 6 exercise answers pinned, 10 terms.
WORD FLOOR: 8622 (aim +2-5%, ~8880).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 03 33
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch03-wip/part-eli5-os33.ts
