# SEAT dld52 — chapter 05 — lesson 5.2 "Multiplexers: the Data Selector"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch05-wip/part-eli5-dld52.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch05-wip/pins-dld52.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch05-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the addressable data switch: data lines carry the payload, selects carry the decision
  - the AND-OR skeleton and the select law Y = I(2s1+s0)
  - the mux as a decoder with the OR gate pre-wired
  - the 8-to-1 realization: the truth-table column as the data word
  - the residual method and the {0, 1, z, z′} alphabet
  - the size law: an (n+1)-variable function on a 2^n-to-1 mux
  - the quad 2-to-1: word-wide selection under one common select and enable

MECHANICAL FACTS: 72 blocks, quiz key [4, 1, 0, 2, 3], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 9903 (aim +2-5%, ~10200).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 05 52
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch05-wip/part-eli5-dld52.ts
