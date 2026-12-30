# SEAT os83 — chapter 08 — lesson 8.3 "Signals and the Local IPC Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch08-wip/part-eli5-os83.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch08-wip/pins-os83.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the signal census: 2 SIGINT, 9 SIGKILL, 15 SIGTERM, 18 SIGCONT, 19 SIGSTOP
  - the disposition census: default, catch, block, ignore — the two exceptions
  - the kill walk: the polite 15 against the uncatchable 9
  - the local IPC census: pipe, FIFO, unix domain socket
  - the pipeline trace: 4,096 bytes, 1 pipe write, 7 matches
  - the exit honesty: the pipeline status is the LAST command exit

MECHANICAL FACTS: 64 blocks, quiz key [1, 0, 2, 4, 3], 6 exercise answers pinned, 10 terms.
WORD FLOOR: 8475 (aim +2-5%, ~8729).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 08 83
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch08-wip/part-eli5-os83.ts
