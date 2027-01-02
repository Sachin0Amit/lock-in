# SEAT alg14 — chapter 01 — lesson 1.4 "Modeling: from Story to Structure"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch01-wip/part-eli5-alg14.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch01-wip/pins-alg14.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch01-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Skiena's discipline: the algorithm is the easy part — the modeling is the craft
  - The combinatorial-objects census: permutations, subsets, trees, graphs, points, polygons, strings, sets
  - Recursive descriptions need basis cases — the empty set, the single vertex, the triangle, the empty string
  - The film festival modelled as intervals: earliest-end 4 of 8 against the longest-film trap 2 of 8
  - The exam clash modelled as a graph: two triangles, three exam slots forced
  - The courier story modelled as a permutation question — 120 orderings at 6 stops


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 120 tours
  - 2 of 8
  - 4 of 8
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

MECHANICAL FACTS: 58 blocks, quiz key [3, 4, 0, 2, 3], 7 exercise answers pinned, 5 terms.
WORD FLOOR: 8499 (aim +2-5%, ~8753).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 01 14
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch01-wip/part-eli5-alg14.ts
