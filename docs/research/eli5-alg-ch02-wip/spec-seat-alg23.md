# SEAT alg23 — chapter 02 — lesson 2.3 "Growth Rates: the Census Table"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch02-wip/part-eli5-alg23.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch02-wip/pins-alg23.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch02-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The census table: six families priced at n = 10 through 10⁶ — lg [3, 7, 10, 13, 17, 20], √n [3, 10, 32, 100, 316, 1,000], n lg n [33, 664, 9,966, 132,877, 1,660,964, 19,931,569], the polynomial rows scaling by degree, the exponential leaving at 10³⁰
  - The row read and the column read — what each family is, and what it costs where you live
  - The constant family Θ(1) with no column, and the square-root row between log and linear
  - The doubling census: +1, ×2, ×2.2 (22,528/10,240 at n = 2¹⁰), ×4, ×8 — and the exponential squaring itself off every panel
  - The one-second census at 10⁸ ops/s: 100,000,000 / about 4.5 million / 10,000 / 464 — with 465³ already over the line
  - The technology revisit: 10¹² / 19,931,569 = 50,171.7 = n / lg n — machine-independent, growing without limit
  - The monotonicity census: eventually monotone families are why every "for all n ≥ n₀" promise stands
  - The estimation craft: name the family, pull the row, take one root or one division


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 132,877
  - 19,931,569
  - 2.2
  - 22,528
  - 464³
  - 465³
  - 50,171.7
  - monotonically increasing
  - 10,000
  - 100,000,000
  - 3, 7, 10, 13, 17, 20
  - 33, 664, 9,966, 132,877, 1,660,964, 19,931,569
  - Sara
  - [47, 33, 91, 28, 55, 12]
  - if and only if
  - only $\\Theta$ pins
  - only Θ pins
  - the register

MECHANICAL FACTS: 42 blocks, quiz key [0, 1, 3, 4, 0], 13 exercise answers pinned, 9 terms.
WORD FLOOR: 7326 (aim +2-5%, ~7545).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 02 23
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch02-wip/part-eli5-alg23.ts
