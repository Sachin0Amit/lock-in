# SEAT os63 — chapter 06 — lesson 6.3 "Virtual Memory and the Replacement Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch06-wip/part-eli5-os63.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch06-wip/pins-os63.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - demand paging: the resident set does not have to be the whole address space
  - the page-fault walk: trap, check, find, read, update, restart
  - the effective-access-time honesty: even a tiny fault rate destroys the average
  - copy-on-write: fork shares read-only, the first write copies one page
  - the replacement census: FIFO 12, LRU 15, clock 15 on our own string
  - the Belady anomaly: FIFO 9 faults on 3 frames but 10 on 4, never LRU
  - OPT the yardstick, not a policy

MECHANICAL FACTS: 65 blocks, quiz key [0, 3, 2, 4, 1], 6 exercise answers pinned, 18 terms.
WORD FLOOR: 8451 (aim +2-5%, ~8704).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 06 63
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch06-wip/part-eli5-os63.ts
