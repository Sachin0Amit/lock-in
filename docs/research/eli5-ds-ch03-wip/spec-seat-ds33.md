# SEAT ds33 — chapter 03 — lesson 3.3 "The Application Census: Polynomials and Sparse Matrices"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch03-wip/part-eli5-ds33.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch03-wip/pins-ds33.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch03-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Sparse in the index: most exponents absent, most cells empty
  - The sum walk: 6 + 3x + 6x², both lists walked once
  - The product walk: 8 + 6x + 22x² + 15x³ + 5x⁴, nine term-products
  - The sparse witness: 576 cells dense against 26 x 3 = 78, the 498 saved
  - The density law: sparse wins under the one-third line (192 of 576)

MECHANICAL FACTS: 65 blocks, quiz key [2, 0, 4, 1, 0], 6 exercise answers pinned, 17 terms.
WORD FLOOR: 9745 (aim +2-5%, ~10037).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 03 33
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch03-wip/part-eli5-ds33.ts
