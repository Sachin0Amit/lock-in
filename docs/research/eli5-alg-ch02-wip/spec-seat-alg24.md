# SEAT alg24 — chapter 02 — lesson 2.4 "Logarithms: the Slow Miracle"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch02-wip/part-eli5-alg24.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch02-wip/pins-alg24.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch02-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The slowest-growing useful function: coverage doubling per look is why halving methods pay lg
  - The three laws priced on worked numbers — products to sums, quotients to differences, powers out front — with lg 1000 = 9.9658 bracketed between 2⁹ and 2¹⁰
  - The base-irrelevance law: log_b(n) = lg(n)/lg(b), the constant priced as lg 10 = 29.90/9 = 3.32 — one Θ class, any base
  - The handy conversion lg(n) ≈ 3·log₁₀(n) and its honesty: 27 against the true 29.90 — a field tool, never a pin
  - The halving census: ⌊lg n⌋ + 1 — the quartet 16 → 5, 1,000 → 10, 10⁶ → 20, 10⁹ → 30 — with doubling adding exactly one look, forever
  - The floor/ceiling census: the four worked pairs with the negative trap, and the bracket chain that keeps brackets honest in arithmetic
  - The exponential asymmetry: every polynomial O(aⁿ), every lg n under every polynomial — proved by the doubling census
  - The factorial's logarithm: lg(n!) = Θ(n lg n) — ratios 0.656 / 0.79 / 0.856 climbing to 1 (Stirling) — and the courier's 6! = 120 tours
  - The mod census: a mod n = a − ⌊a/n⌋·n priced on the banked 30,031 = 59 × 509


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 0.856
  - 29.90
  - 3.32
  - 59 × 509
  - 9.9658
  - lg 16 + lg 8
  - n lg n
  - ⌈−2.1⌉ = −2
  - ⌊−2.7⌋ = −3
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

MECHANICAL FACTS: 46 blocks, quiz key [0, 2, 1, 3, 1], 13 exercise answers pinned, 10 terms.
WORD FLOOR: 7306 (aim +2-5%, ~7525).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 02 24
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch02-wip/part-eli5-alg24.ts
