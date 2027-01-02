# SEAT alg42 — chapter 04 — lesson 4.2 "Mergesort and Quicksort Honestly"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch04-wip/part-eli5-alg42.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch04-wip/pins-alg42.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch04-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The honest spine: mergesort's guarantee vs quicksort's gamble — both priced EXACTLY against the lg(n!) floor
  - Mergesort's census C(n) = C(⌊n/2⌋) + C(⌈n/2⌉) + (n−1): powers of two give n lg n − n + 1 (1/5/17/49/129), odd sizes 3/8/11/14 exactly
  - The Lomuto walk on [3,6,1,7,2]: 6 comparisons (partition 4 + 1 + 1) → [1,2,3,6,7]
  - The worst priced honestly: W(n) = (n−1) + W(n−1) → n(n−1)/2 — 15 at n = 6, 28 at n = 8, the cane tree
  - The best and the average: B(4) = 4 / B(7) = 10 / B(8) = 13; A(n) = (n−1) + (1/n)Σ_k[A(k)+A(n−1−k)] with A(8) = 16.9214 and the closed form 2(n+1)H_n − 4n exact
  - The finite-n honesty: A(500)/(2n ln n) = 0.773 — ≈ 1.39 n lg n is ASYMPTOTIC; the build-heap sift bill 14 is OUR census


MECHANICAL FACTS: 55 blocks, quiz key [2, 0, 4, 2, 3], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 8295 (aim +2-5%, ~8543).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 04 42
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch04-wip/part-eli5-alg42.ts
