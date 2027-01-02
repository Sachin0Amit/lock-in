# SEAT alg84 — chapter 08 — lesson 8.4 "Bloom Filters and the Birthday Paradox"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch08-wip/part-eli5-alg84.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch08-wip/pins-alg84.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch08-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The birthday crossover: P(collision) crosses 1/2 at n = 23 (0.507297) for d = 365; 22 stays under; 100 people give 0.9999997
  - The pair census explains the speed: n(n−1)/2 pairs each carry a 1/365 chance — the threshold scales like √d (1.178√d ≈ 22.5, table says 23)
  - The Bloom witness m=100, k=3, n=10: 0.99³⁰ = 0.739700 dark, 0.260300 lit, expected 26.03 set bits
  - FP pricing: exact (1 − 0.99³⁰)³ = 0.017637; the e-approximation 0.017411 sits within 2.2%
  - The Goldilocks dial k* = (m/n)ln2 = 6.931472 → 7 hashes; the sweep floors at 0.008194; k = 3 pays 2.12× the floor
  - The honesty law: zero false negatives (insertion only sets bits); plain filters cannot delete; counting counters are the honest cousin


MECHANICAL FACTS: 43 blocks, quiz key [0, 1, 4, 3, 3], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 3702 (aim +2-5%, ~3813).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 08 84
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch08-wip/part-eli5-alg84.ts
