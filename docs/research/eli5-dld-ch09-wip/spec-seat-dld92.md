# SEAT dld92 — chapter 09 — lesson 9.2 "From PLA to FPGA: the Programmable Ladder"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch09-wip/part-eli5-dld92.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch09-wip/pins-dld92.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch09-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the PLA: programmable AND plane and programmable OR plane, the shared product-term economy
  - the 82S100 census: 16 inputs x 48 product terms x 8 outputs
  - the PAL trade: programmable AND, fixed OR — faster, cheaper, no sharing
  - the CPLD: PAL macrocell blocks plus a programmable interconnect
  - the LUT law: a k-input LUT holds 2^k configuration bits read by 2^k − 1 muxes
  - the FPGA fabric: LUT and flip-flop elements, routing sea, IO blocks, block RAM and DSP
  - the fracturable pair: two 4-LUTs and a mux cover any 5-input function
  - the ladder census: which rung still wins which job

MECHANICAL FACTS: 61 blocks, quiz key [3, 3, 0, 1, 2], 7 exercise answers pinned, 15 terms.
WORD FLOOR: 8295 (aim +2-5%, ~8543).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 09 92
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch09-wip/part-eli5-dld92.ts
