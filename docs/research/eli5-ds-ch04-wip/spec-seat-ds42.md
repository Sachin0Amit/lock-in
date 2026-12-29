# SEAT ds42 — chapter 04 — lesson 4.2 "The Queue Family: FIFO, the Deque, the Priority Queue"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch04-wip/part-eli5-ds42.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch04-wip/pins-ds42.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch04-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The two-ended discipline: enqueue at the rear, dequeue at the front
  - The ring: the circular array queue and the wrap arithmetic
  - The false-full trap: both dialects named (the sacrificed slot vs the count)
  - The deque: four verbs, both ends live
  - The priority queue: the ADT named, the heap deferred to ch.6

MECHANICAL FACTS: 69 blocks, quiz key [3, 0, 2, 1, 3], 7 exercise answers pinned, 21 terms.
WORD FLOOR: 12653 (aim +2-5%, ~13033).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 04 42
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch04-wip/part-eli5-ds42.ts
