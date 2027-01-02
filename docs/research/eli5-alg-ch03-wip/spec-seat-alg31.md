# SEAT alg31 — chapter 03 — lesson 3.1 "The Divide Idea and Its Checklist"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch03-wip/part-eli5-alg31.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch03-wip/pins-alg31.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch03-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - From growth classes to the family that builds them: the recursive split as the design move the ch.2 census prices
  - The three-step census: divide into smaller instances of the same problem, conquer recursively (directly when small), combine into the original answer — the recurrence frame T(n) = a·T(n/b) + f(n) names the three costs
  - The archetype priced exactly: mergesort T(n) = 2T(n/2) + n with T(1) = 1 — the quartet T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80
  - The level-sum audit at n = 16: four internal levels each summing 16 (16, 2×8, 4×4, 8×2) + 16 unit leaves = 64 + 16 = 80 = n·lg n + n
  - The checklist: divide wins when the subproblems are smaller instances of the SAME problem (self-similarity), independent (no shared work to double-charge), and the combine is cheap
  - The level count rides the halving census: ⌊lg n⌋ + 1 levels — ch.2's logarithm made structural


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 64 + 16 = 80
  - T(2) = 4, T(4) = 12, T(8) = 32, T(16) = 80
  - lg n⌋ + 1
  - smaller instances of the same problem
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

MECHANICAL FACTS: 42 blocks, quiz key [0, 2, 0, 3, 1], 13 exercise answers pinned, 10 terms.
WORD FLOOR: 7423 (aim +2-5%, ~7645).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 03 31
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch03-wip/part-eli5-alg31.ts
