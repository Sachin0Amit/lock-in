# SEAT os73 — chapter 07 — lesson 7.3 "The Write Path and Disk Scheduling"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch07-wip/part-eli5-os73.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch07-wip/pins-os73.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the I/O stack: system call to page cache to driver to controller to device
  - the DMA honesty: the controller moves the block, the CPU waits once
  - the write path: write-through safe and slow, write-back fast and lazy
  - the four schedulers: FCFS 324, SSTF 112, SCAN 131, C-SCAN 84 on our queue
  - the starvation honesty: SSTF and the far request
  - the SSD honesty: no seek arm, the scheduler degenerates

MECHANICAL FACTS: 52 blocks, quiz key [3, 0, 4, 1, 2], 6 exercise answers pinned, 19 terms.
WORD FLOOR: 8879 (aim +2-5%, ~9145).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 07 73
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch07-wip/part-eli5-os73.ts
