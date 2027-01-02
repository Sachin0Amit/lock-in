# SEAT alg33 — chapter 03 — lesson 3.3 "Binary Search: the Minimal Case"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch03-wip/part-eli5-alg33.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch03-wip/pins-alg33.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch03-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The minimal divide-and-conquer: ONE subproblem, the constant combine — the discard of half
  - The minimal recurrence T(n) = T(n/2) + 1 with T(1) = 1 priced by the master method: n^lg 1 = 1, f = Θ(1) rides the watershed, case 2 → Θ(lg n); the closed form ⌊lg n⌋ + 1
  - The walk ledger on OUR register [12, 28, 33, 47, 55, 91]: hunting 91, 28 and 47 takes 3 looks, 12 takes only 2, the absent 50 takes exactly 3 — every walk opens at index 2 (33), the register's middle
  - The invariant: if the key is present it lies in the live range [lo, hi] — initialization (the full range), maintenance (the discard is lawful only because the register is sorted), termination (the range empties or the key is found)
  - The decision-tree honesty: n sorted keys → n + 1 outcomes → tree height ≥ lg(n+1) — binary search within one look of the floor
  - The off-by-one cliff: the ceiling steps at the powers of two — 4 looks at n = 15, 5 at n = 16, 5 at n = 17


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - (2, 33)
  - (4, 55) → (3, 47)
  - 4 at n = 15
  - T(n/2) + 1
  - lg(n+1)
  - lo > hi
  - (2,3)-(3,4)
  - (2,3)–(3,4)
  - [12, 28, 33, 47, 55, 91]
  - [4, -2, 3, -7, 6, -1, 2, -3, 5, -4, 3, -6, 8, -2, 1, -5]
  - [[3, 1], [2, 4]]
  - [[3,1],[2,4]]
  - [[5, 2], [1, 6]]
  - [[5,2],[1,6]]
  - case 1
  - case 2
  - presort
  - sqrt{26}
  - watershed

MECHANICAL FACTS: 34 blocks, quiz key [2, 4, 1, 0, 2], 13 exercise answers pinned, 0 terms.
WORD FLOOR: 7522 (aim +2-5%, ~7747).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 03 33
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch03-wip/part-eli5-alg33.ts
