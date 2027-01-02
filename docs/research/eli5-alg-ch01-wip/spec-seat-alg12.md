# SEAT alg12 — chapter 01 — lesson 1.2 "Correctness Reasoning: Induction and Invariants"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch01-wip/part-eli5-alg12.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch01-wip/pins-alg12.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch01-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The proof census: precise statement, assumptions, chain of reasoning, QED
  - The loop invariant walk: initialization, maintenance, termination
  - The witness array walked state by state — 12 comparisons, 10 shifts
  - Induction: the invariant walk is induction on the iteration count
  - Recursion as induction turned inward — decomposition rules and basis cases
  - Contradiction: Euclid's unbounded primes with the honest 30031 wording
  - The counterexample craft: small decisive witnesses break pretenders


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 10 element shifts
  - 12 comparisons
  - 46-block
  - loop invariant
  - nearest-neighbour 58
  - Arjun
  - Ashfall
  - Blue Umbrella
  - Crimson Tide
  - DECISION
  - INPUT/OUTPUT
  - Meera
  - PROCESS
  - Sara
  - definiteness
  - diamond
  - effectiveness
  - finiteness
  - input
  - output
  - parallelogram
  - rectangle

MECHANICAL FACTS: 59 blocks, quiz key [1, 0, 2, 4, 0], 6 exercise answers pinned, 12 terms.
WORD FLOOR: 7822 (aim +2-5%, ~8056).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 01 12
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch01-wip/part-eli5-alg12.ts
