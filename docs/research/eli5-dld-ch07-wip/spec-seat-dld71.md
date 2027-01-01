# SEAT dld71 — chapter 07 — lesson 7.1 "The Register Family and Shift Registers"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch07-wip/part-eli5-dld71.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch07-wip/pins-dld71.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch07-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the register as a bank of flip-flops plus the gates that effect their transition
  - the latch-versus-register honesty: pulse duration versus pulse transition
  - the parallel-load mux law $d = L \cdot I + L′ \cdot Q$ on the 32-row census
  - the shift-register chain and the witness word 1011 fed LSB-first
  - serial transfer with the circulation law: the sender rotates home after n pulses
  - the universal register: hold, shift-right, shift-left, parallel load behind two select lines
  - the serial adder flagship: one full adder plus one carry flip-flop

MECHANICAL FACTS: 67 blocks, quiz key [1, 3, 0, 4, 2], 6 exercise answers pinned, 6 terms.
WORD FLOOR: 11164 (aim +2-5%, ~11498).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 07 71
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch07-wip/part-eli5-dld71.ts
