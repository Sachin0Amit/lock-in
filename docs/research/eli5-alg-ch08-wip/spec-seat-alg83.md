# SEAT alg83 — chapter 08 — lesson 8.3 "Randomized Algorithms: the Hiring Analysis"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch08-wip/part-eli5-alg83.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch08-wip/pins-alg83.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch08-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The best-so-far hiring policy hires candidate i exactly when i is the best of the first i arrivals — probability 1/i by pure symmetry
  - The indicator trick: flags X_i per day, summed by linearity of expectation with NO independence needed
  - E[hires] = H_n: H_8 = 761/280 = 2.717857, H_10 = 7381/2520 = 2.928968, H_100 = 5.187378 — the ln n crawl
  - The bill ladder at ci=1, ch=4, n=8: best 12, expected 18.871429, worst 40 — all 28 of the gap lives in the hire column
  - The worst order is 1 of 40320 equally likely shuffles — probability 0.000025, a 1-in-40,320 tail
  - The seeded census (778899, 100k weeks): mean 2.712810 vs theory 2.717857; the hump sits at 2-3 hires


MECHANICAL FACTS: 38 blocks, quiz key [0, 1, 4, 0, 2], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 3441 (aim +2-5%, ~3544).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 08 83
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch08-wip/part-eli5-alg83.ts
