# SEAT dld91 — chapter 09 — lesson 9.1 "Hardware Description Languages: the RTL Idea"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch09-wip/part-eli5-dld91.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch09-wip/pins-dld91.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch09-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the RTL idea: registers and the combinational clouds between them, written as code
  - the standards census: Verilog IEEE 1364 with the 1364.1 synthesis subset, SystemVerilog IEEE 1800, VHDL IEEE 1076
  - the three description styles: structural, dataflow, behavioural
  - the register flagship: a 4-bit register with synchronous reset inferred as 4 D flip-flops
  - the counter flagship: the 3-bit up counter’s next-state equations re-derived from code
  - the two readers: simulator and synthesiser, the synthesizable-subset law
  - HDL as specification, not program

MECHANICAL FACTS: 68 blocks, quiz key [0, 1, 2, 0, 4], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 8440 (aim +2-5%, ~8693).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 09 91
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch09-wip/part-eli5-dld91.ts
