# SEAT alg22 — chapter 02 — lesson 2.2 "Asymptotic Notation: Big-Oh Honestly, Definitions Priced"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch02-wip/part-eli5-alg22.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch02-wip/pins-alg22.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch02-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Why "about n², eventually, up to a constant" needs three symbols, not one
  - O priced: the set definition with the constants c and n₀ — the upper bound, eventually, up to a constant
  - Ω priced: the lower-bound mirror — and the blanket Ω(n) every input of the insertion walk inherits from its sorted floor
  - Θ priced: the sandwich c₁g ≤ f ≤ c₂g — our exhibit ½n² − 3n held between ¼n² and ½n² from the verified n₀ = 22, the naive n₀ = 10 having failed at 25 > 20
  - The second exhibit caught failing: 2n² + 3n + 1 = O(n²) with c = 4 — the naive n₀ = 1 fails at 6 > 4, repaired at n₀ = 4 with 45 ≤ 64
  - The Θ theorem: f = Θ(g) iff f = O(g) and f = Ω(g), welded at n₀ = max
  - The duality mirror: f = O(g) iff g = Ω(f) — one inequality, two honest sentences
  - The property census: O and Ω transitive and reflexive but not symmetric; Θ the equivalence relation; transpose symmetry the bridge
  - The abuse of notation — f = O(g) as one-way membership over a set — and the exam trap: O is not the tight bound; only Θ pins


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 121 ≤ 176 ≤ 242
  - 45 ≤ 64
  - 6 \\le 4
  - if and only if g = Ω(f)
  - n₀ = 22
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

MECHANICAL FACTS: 44 blocks, quiz key [0, 1, 1, 3, 2], 13 exercise answers pinned, 10 terms.
WORD FLOOR: 7333 (aim +2-5%, ~7552).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 02 22
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch02-wip/part-eli5-alg22.ts
