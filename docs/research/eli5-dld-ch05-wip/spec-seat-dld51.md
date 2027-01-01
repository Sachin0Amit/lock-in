# SEAT dld51 — chapter 05 — lesson 5.1 "Decoders and Encoders"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch05-wip/part-eli5-dld51.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch05-wip/pins-dld51.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch05-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the catalogue inversion: packages and wires replace gate counts
  - the decoder as a minterm factory
  - the one-hot and one-cold readings
  - the enable as the growth seam and the chip-select
  - decoders realize logic: the minterm-generator law
  - the full adder as two catalogue purchases
  - the BCD-to-decimal decoder and its don't-care covers
  - encoders and their two honest defects
  - the priority encoder and the valid bit
  - the demux = decoder + enable equivalence

MECHANICAL FACTS: 70 blocks, quiz key [1, 0, 3, 2, 4], 7 exercise answers pinned, 0 terms.
WORD FLOOR: 7613 (aim +2-5%, ~7841).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 05 51
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch05-wip/part-eli5-dld51.ts
