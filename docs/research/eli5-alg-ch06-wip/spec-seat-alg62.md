# SEAT alg62 — chapter 06 — lesson 6.2 "Minimum Spanning Trees: Prim and Kruskal"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch06-wip/part-eli5-alg62.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch06-wip/pins-alg62.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch06-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - From the free tree to the weighted question: the MST contract on witness W (8 vertices, 12 distinct weights)
  - Kruskal's cheapest-first ledger: 7 takes (a-b 1 ... g-h 8), 5 refusals, cost 32 — union-find as the instrument
  - Prim's grow-one-tree discipline: keys 1, 3, 2, 5, 7, 6, 8, improvements [2,1,2,1,2,2,1] = 11, 84 plain scans
  - The cut property PROVED by exchange: ({a,b,c,d}|rest) crossed by d-e 5 + c-e 12, the minimum in the MST
  - The cycle property as the dual: the triangle a-b-c (1,3,4) — the maximum b-c 4 refused
  - Uniqueness from distinct weights: two greedy licences, one tree, cost 32 both ways


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 63 blocks, quiz key [2, 1, 0, 1, 4], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 7387 (aim +2-5%, ~7608).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 06 62
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch06-wip/part-eli5-alg62.ts
