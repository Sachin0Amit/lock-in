# SEAT os52 — chapter 05 — lesson 5.2 "The Resource-Allocation Graph"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch05-wip/part-eli5-os52.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch05-wip/pins-os52.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch05-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the RAG grammar: circles for processes, rectangles with instance dots for resources, request and assignment edges
  - the single-instance law: a cycle in the RAG is deadlock
  - the multiple-instance honesty: a cycle is necessary but not sufficient
  - the wait-for projection: delete the resource nodes, keep process-to-process edges
  - the depth-first cycle walk: mark, recurse, unmark
  - the verdict table: on a cycle dead, off a cycle at worst starving

MECHANICAL FACTS: 61 blocks, quiz key [4, 0, 3, 2, 1], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 8185 (aim +2-5%, ~8430).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 05 52
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch05-wip/part-eli5-os52.ts
