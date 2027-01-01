# SEAT dld53 — chapter 05 — lesson 5.3 "Magnitude Comparators and Decimal Adders"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch05-wip/part-eli5-dld53.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch05-wip/pins-dld53.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch05-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - two jobs of judgement: compare and count in tens
  - the 1-bit comparator cell and the exactly-one law
  - the MSB-first algorithm and the equality bits
  - the 2-bit ladder and the 4-bit identity (256/256)
  - the 7485 and the cascade contract
  - the decimal adder: the 512-row table and the iterative escape
  - the BCD correction rule C = K + Z8Z4 + Z8Z2 on all 200 rows
  - the digit-serial ripple and the double carry

MECHANICAL FACTS: 64 blocks, quiz key [2, 0, 4, 1, 3], 7 exercise answers pinned, 8 terms.
WORD FLOOR: 8012 (aim +2-5%, ~8252).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 05 53
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch05-wip/part-eli5-dld53.ts
