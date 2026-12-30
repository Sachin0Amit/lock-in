# SEAT os23 — chapter 02 — lesson 2.3 "Threads: Sharing the Address Space"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch02-wip/part-eli5-os23.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch02-wip/pins-os23.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch02-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the own/share census: owned stack, registers, PC; shared code, data, heap, files
  - the four benefits: responsiveness, resource sharing, economy, scalability
  - concurrency versus parallelism: the appearance and the actuality
  - the single-core interleaving honesty
  - the switch-cost honesty: no address-space change for a thread switch
  - the heavyweight/lightweight pair: process and thread

MECHANICAL FACTS: 67 blocks, quiz key [3, 4, 2, 0, 1], 6 exercise answers pinned, 12 terms.
WORD FLOOR: 9939 (aim +2-5%, ~10237).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 02 23
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch02-wip/part-eli5-os23.ts
