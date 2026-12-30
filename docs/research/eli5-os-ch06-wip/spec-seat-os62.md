# SEAT os62 — chapter 06 — lesson 6.2 "Paging: the Translation Walked"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch06-wip/part-eli5-os62.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch06-wip/pins-os62.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch06-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the move: pages on one side, frames on the other, any page in any frame
  - the page table and the translation walk: split, look up, re-glue
  - the offset invariance law: the offset never changes
  - the table-size census: 1,048,576 entries, the two-level split
  - the TLB: the cache of translations, a hit costs one memory access
  - the EAT arithmetic: 130 ns at 90 percent, 121 ns at 99
  - segmentation named: division by meaning against division by frame

MECHANICAL FACTS: 62 blocks, quiz key [0, 2, 1, 3, 4], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 8597 (aim +2-5%, ~8854).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 06 62
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch06-wip/part-eli5-os62.ts
