# SEAT dld73 — chapter 07 — lesson 7.3 "The Memory Unit at Logic Level"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch07-wip/part-eli5-dld73.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch07-wip/pins-dld73.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch07-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - operational versus storage registers; the memory unit as banked storage
  - RAM honestly named read-write memory; the ROM distinction
  - the binary cell: the 8-row census on select, input and state
  - the address law 2^k and the decoder literal law 2^k times k
  - the 4x3 RAM flagship: write then read back in any order
  - the expansion flagship: 16Kx8 from 4Kx4 chips (8 chips, 14 = 12 + 2)
  - the coincident-current law of the magnetic-core honesty

MECHANICAL FACTS: 61 blocks, quiz key [0, 2, 4, 3, 1], 6 exercise answers pinned, 12 terms.
WORD FLOOR: 10534 (aim +2-5%, ~10850).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 07 73
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch07-wip/part-eli5-dld73.ts
