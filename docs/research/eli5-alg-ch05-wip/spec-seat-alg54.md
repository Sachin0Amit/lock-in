# SEAT alg54 — chapter 05 — lesson 5.4 "Hashing as a Randomized Analysis"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch05-wip/part-eli5-alg54.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch05-wip/pins-alg54.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch05-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The comparison floor attacked: hashing computes the slot from the key's value — the decision-tree law ceil lg(n+1) no longer applies
  - The progression register 7, 15, 23, 31, 39, 47, 55: division m = 8 rains all seven keys into slot 7; m = 7 (prime) spreads them perfectly — the prime-table law priced
  - The multiplicative method at A = (sqrt(5)-1)/2, m = 8: slots [2,2,1,1,0,0,7] — four distinct; the golden constant does not cure this register
  - The universal family h_{a,b}(k) = ((a·k + b) mod 17) mod 6 on keys [2,5,10,14]: 272 functions, expected collision pairs 12/17 = 0.705882 <= C(4,2)/m = 1, 112 zero-collision functions, 0 collapses
  - The exact chaining census (n = 6, m = 4, all 4⁶ = 4096 assignments): E[unsuccessful probes] = 2.5, E[successful probes per key] = 1.625, E[max chain] = 2.818359375
  - The occupancy census: E[max load] = 2.408179012 at n = m = 6 exact; the frame lg n/lg lg n reads 3.004472 at 1000, 4.610671 at 10⁶, 6.105410 at 10⁹ against comparison floors 10/20/30 — expectation, never guarantee


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 66 blocks, quiz key [1, 3, 4, 2, 0], 12 exercise answers pinned, 8 terms.
WORD FLOOR: 11283 (aim +2-5%, ~11621).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 05 54
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch05-wip/part-eli5-alg54.ts
