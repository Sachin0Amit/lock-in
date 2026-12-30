# SEAT os31 — chapter 03 — lesson 3.1 "The Criteria, Defined Honestly"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch03-wip/part-eli5-os31.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch03-wip/pins-os31.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch03-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the five criteria: utilization, throughput, turnaround, waiting, response
  - the optimization directions: maximize two, minimize three
  - the variance honesty: predictable beats occasionally-fast for interactive systems
  - the CPU-I/O burst cycle: short bursts dominate the histogram
  - the preempt census: when the scheduler may act
  - the dispatcher and its latency
  - the scheduler’s lever: only the ready-queue waiting time moves

MECHANICAL FACTS: 71 blocks, quiz key [1, 4, 3, 0, 2], 7 exercise answers pinned, 13 terms.
WORD FLOOR: 8348 (aim +2-5%, ~8598).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 03 31
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch03-wip/part-eli5-os31.ts
