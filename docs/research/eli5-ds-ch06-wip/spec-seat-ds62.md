# SEAT ds62 — chapter 06 — lesson 6.2 "Sift Up, Sift Down, Build-Heap"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch06-wip/part-eli5-ds62.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch06-wip/pins-ds62.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch06-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - THE SIFT-UP WITNESS: Kiran 91 rides 2 swaps up — over Jayant 26, then over Bhaskar 87 — stopping under Indrayani 96
  - THE EXTRACT-MAX WITNESS: serving Indrayani 96 moves Jayant 26 to the root and sifts 2 swaps — Kiran landing at the root
  - THE BUILD-HEAP WITNESS: the scrambled arrival heapified bottom-up costs exactly 7 swaps
  - The honest O(n) build bound against the naive insert’s 8
  - The heapsort hand-off: the sorting families live in the Algorithms book

MECHANICAL FACTS: 57 blocks, quiz key [1, 0, 0, 2, 3], 7 exercise answers pinned, 8 terms.
WORD FLOOR: 11261 (aim +2-5%, ~11599).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 06 62
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch06-wip/part-eli5-ds62.ts
