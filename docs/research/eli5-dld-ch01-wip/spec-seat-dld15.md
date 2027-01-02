# SEAT dld15 — chapter 01 — lesson 1.5 "Error Detection and Correction: Parity, Hamming"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch01-wip/part-eli5-dld15.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch01-wip/pins-dld15.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch01-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - parity even and odd
  - XOR as the parity computer
  - Hamming distance
  - the d >= t+1 and d >= 2t+1 laws
  - Hamming(7,4) construction
  - syndrome decoding
  - sphere-packing bound
  - reliability arithmetic

MECHANICAL FACTS: 71 blocks, quiz key [4, 0, 2, 1, 3], 5 exercise answers pinned, 0 terms.
WORD FLOOR: 7213 (aim +2-5%, ~7429).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 01 15
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch01-wip/part-eli5-dld15.ts
