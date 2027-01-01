# SEAT dld93 — chapter 09 — lesson 9.3 "The Synthesis Flow and Verification Craft"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch09-wip/part-eli5-dld93.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch09-wip/pins-dld93.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch09-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the 7-station flow: elaboration, synthesis, technology mapping, placement, routing, static timing, bitstream
  - the arithmetic of mapping: the full adder as a one-bit 2-LUT slice
  - the ripple flagship: 64 LUTs at carry depth 32
  - the timing budget: 32 stages x 0.5 ns + 1.2 + 0.8 = 18.0 ns
  - the verification census: testbench, coverage, equivalence, static timing, gate-level simulation
  - the open-tool roster: Yosys, nextpnr, Verilator, Icarus Verilog
  - mappings followed by verifiers: the flow as a chain of proof obligations

MECHANICAL FACTS: 73 blocks, quiz key [4, 0, 4, 2, 1], 7 exercise answers pinned, 15 terms.
WORD FLOOR: 9570 (aim +2-5%, ~9857).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 09 93
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch09-wip/part-eli5-dld93.ts
