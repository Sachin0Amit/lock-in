# SEAT os61 — chapter 06 — lesson 6.1 "Contiguous Allocation and Its Disease"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch06-wip/part-eli5-os61.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch06-wip/pins-os61.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the two addresses: logical versus physical, the MMU as the run-time mapper
  - the base and limit registers: the simplest MMU, the relocation walk
  - the three fit policies: first-fit, best-fit, worst-fit
  - external fragmentation: the holes sum to enough, no single hole fits
  - internal fragmentation: the allocated-but-unused inside fixed partitions
  - the 50-percent rule: first-fit leaves about half the holes unusably small
  - compaction: sliding the blocks together, possible only with dynamic relocation

MECHANICAL FACTS: 55 blocks, quiz key [0, 1, 3, 2, 4], 6 exercise answers pinned, 18 terms.
WORD FLOOR: 8903 (aim +2-5%, ~9170).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 06 61
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch06-wip/part-eli5-os61.ts
