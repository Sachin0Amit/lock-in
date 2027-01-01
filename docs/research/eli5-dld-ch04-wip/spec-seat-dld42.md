# SEAT dld42 — chapter 04 — lesson 4.2 "Adders and Subtractors"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch04-wip/part-eli5-dld42.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch04-wip/pins-dld42.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch04-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the half adder
  - the full adder and its two carry forms
  - the two-half-adder construction
  - gate censuses XOR-form versus SOP-form
  - the ripple carry chain and its structural delay
  - half and full subtractors
  - the borrow cascade
  - subtraction as two-complement addition
  - the adder-subtractor

MECHANICAL FACTS: 68 blocks, quiz key [2, 4, 0, 3, 1], 7 exercise answers pinned, 13 terms.
WORD FLOOR: 9754 (aim +2-5%, ~10046).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 04 42
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch04-wip/part-eli5-dld42.ts
