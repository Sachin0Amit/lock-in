# SEAT dld103 — chapter 10 — lesson 10.3 "The Doorstep: Register-Level Machines"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch10-wip/part-eli5-dld103.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch10-wip/pins-dld103.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch10-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the register census: PC, IR, MAR, MDR, ACC plus the ALU and the control unit
  - the fetch cycle’s four register transfers walked transfer by transfer
  - the seven-transfer add-from-memory census
  - the control unit as a state machine at machine scale
  - the encoding-width census and the hardwired-versus-microcoded trade
  - the machine on the flow: the same machine in an HDL, mapped to fabric
  - the doorstep census: COA, ToC, the C book, the OS book

MECHANICAL FACTS: 73 blocks, quiz key [3, 1, 2, 4, 3], 6 exercise answers pinned, 12 terms.
WORD FLOOR: 11337 (aim +2-5%, ~11677).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 10 103
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch10-wip/part-eli5-dld103.ts
