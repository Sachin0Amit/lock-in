# SEAT alg32 — chapter 03 — lesson 3.2 "Recurrences: Substitution, Tree, Master"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch03-wip/part-eli5-alg32.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch03-wip/pins-alg32.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch03-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The frame is a promise, not an answer: three instruments turn T(n) = a·T(n/b) + f(n) into a Θ class
  - Substitution: the guess T(n) ≤ c·n·lg n closes because 2c(n/2)·lg(n/2) + n = c·n·lg n − cn + n ≤ c·n·lg n exactly when c ≥ 1 — the honest base needs the witness c = 2
  - The strengthened-guess trap: when the guess misses by a lower-order term, subtract d·n and re-induct — too-weak guesses fail in ways strengthening fixes
  - The recursion tree as a level-sum ledger: the 4T(n/2)+n tree at n = 16 prices internal sums 16 + 32 + 64 + 128 = 240 plus 256 unit leaves = 496 — the leaves dominate, the Θ(n²) verdict (n^lg 4 = n²)
  - The master method: three cases comparing f(n) against the watershed n^lg a — case 1 below, case 2 on (the ridge Θ(n^lg a · lg n)), case 3 above with the regularity condition
  - The four verdicts priced on OUR recurrences: 2T(n/2)+n → Θ(n lg n) (case 2); 2T(n/2)+1 → Θ(n) (case 1); 4T(n/2)+n → Θ(n²) (case 1, the tree audit); 7T(n/2)+n² → Θ(n^lg 7) — Strassen's exponent lg 7 = 2.807355


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 2.807355
  - 240
  - 256
  - 496
  - c = 2
  - c ≥ 1
  - regularity
  - Θ(n lg n)
  - Θ(n²)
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

MECHANICAL FACTS: 40 blocks, quiz key [1, 0, 4, 3, 1], 13 exercise answers pinned, 9 terms.
WORD FLOOR: 7306 (aim +2-5%, ~7525).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 03 32
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch03-wip/part-eli5-alg32.ts
