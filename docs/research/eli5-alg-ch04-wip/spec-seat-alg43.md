# SEAT alg43 — chapter 04 — lesson 4.3 "Linear-Time Sorting: Counting, Radix, Bucket"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch04-wip/part-eli5-alg43.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch04-wip/pins-alg43.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch04-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The escape named: the lg(n!) bound binds the COMPARISON model; counting, radix and bucket sort by reading keys directly
  - Counting sort walked: [4,1,3,4,2,1,0,4] → [0,1,1,2,3,4,4,4] in 13 cell touches (n + (k+1) prefix cells + n writes), Θ(n + k) priced
  - Stability defined and why it is the hinge: radix's LSD passes are stable counting sorts on one digit
  - Radix on OUR witness [329,457,657,839,436,720,355]: three passes, the stability argument read from the pass registers
  - Bucket's assumption named: uniformity buys E[Σn_i²]/n − 1 = 1 − 1/n (7/8 at n = 8); the degenerate lane pays insertion's quadratic 28
  - The honesty census: lg(10⁶!) ≈ 18,488,885 vs 10⁶ touches, lg(10⁴!) = 118,458 — the model shift priced


MECHANICAL FACTS: 52 blocks, quiz key [1, 3, 1, 0, 4], 12 exercise answers pinned, 5 terms.
WORD FLOOR: 8921 (aim +2-5%, ~9188).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 04 43
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch04-wip/part-eli5-alg43.ts
