# SEAT ds21 — chapter 02 — lesson 2.1 "Arrays: the Contiguous Contract"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch02-wip/part-eli5-ds21.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch02-wip/pins-ds21.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch02-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The contiguous contract: berth i+1 immediately after berth i
  - The fixed capacity: 72 declared at build time, no growth mid-journey
  - The O(1) access: berth i computed as base + 4·(i−1), never searched
  - The insert trap: 67 shifts for one berth, the 73rd passenger refused
  - The trade named: contiguity buys the arithmetic and charges the shifting

MECHANICAL FACTS: 58 blocks, quiz key [3, 0, 1, 4, 3], 7 exercise answers pinned, 10 terms.
WORD FLOOR: 8929 (aim +2-5%, ~9197).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 02 21
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch02-wip/part-eli5-ds21.ts
