# SEAT dld54 — chapter 05 — lesson 5.4 "ROM and PLA: Logic as Memory"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch05-wip/part-eli5-dld54.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch05-wip/pins-dld54.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch05-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - stop wiring gates: program the wires
  - logic as memory — the two honest readings of one fabric
  - ROM anatomy: decoder, word grid, OR plane
  - the sizing trio: words, width, bits
  - the flagship 8x4 ROM: binary to Gray + odd parity, the eight-word census
  - the converter ROM: BCD to excess-3 as ten words
  - the permanence ladder: mask, PROM, EPROM, electrically erasable
  - the PLA: shared product terms and the program-table ritual
  - the honest XOR case: no discount for the checkerboard

MECHANICAL FACTS: 64 blocks, quiz key [2, 4, 1, 3, 0], 7 exercise answers pinned, 13 terms.
WORD FLOOR: 7887 (aim +2-5%, ~8123).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 05 54
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch05-wip/part-eli5-dld54.ts
