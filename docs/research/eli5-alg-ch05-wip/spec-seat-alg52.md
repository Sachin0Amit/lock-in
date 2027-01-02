# SEAT alg52 — chapter 05 — lesson 5.2 "Red-Black Trees: the Guarantees Proved"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch05-wip/part-eli5-alg52.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch05-wip/pins-alg52.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch05-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The cure proved: five color clauses as a height CONTRACT — every node red or black, the root black, NIL black, red nodes have black children, every root-to-NIL path carries the same black count
  - The witness register 23, 41, 8, 36, 55, 3, 47, 61, 14 runs PURE RECOLOR: per-insert ops (1,0),(0,0),(0,0),(3,0),(0,0),(0,0),(2,0),(0,0),(0,0) — 6 recolors, 0 rotations
  - The final tree: in-order colors 3R 8B 14R 23B 36B 41R 47R 55B 61R — 5 red, 4 black, black-height 3, height 4 levels (3 edges)
  - The rotation mini-witnesses: [10,5,1] straight-line costs (1,0),(0,0),(1,1); [10,1,5] zigzag costs (1,0),(0,0),(1,2) — both end in-order 1R 5B 10R, at most 2 rotations per insert
  - The guarantee proved in four steps: bh >= h/2, so n ≥ 2ᵇʰ − 1, so bh <= lg(n+1), so h <= 2 lg(n+1) — 2 lg(n+1) = 6/8/20 at n = 7/15/1023 against perfect floors 3/4/10
  - At n = 1,000,000 the ceiling reads 39.863137 edges against the perfect floor 20 — the price of the guarantee never exceeds double the perfect shape


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 58 blocks, quiz key [4, 0, 2, 3, 1], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 10571 (aim +2-5%, ~10888).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 05 52
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch05-wip/part-eli5-alg52.ts
