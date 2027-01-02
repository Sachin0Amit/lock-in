# SEAT alg63 — chapter 06 — lesson 6.3 "Shortest Paths: Dijkstra Derived"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch06-wip/part-eli5-alg63.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch06-wip/pins-alg63.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch06-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The weighted question: from cheap connections to cheap routes — dist(v) as the minimum-weight walk
  - Dijkstra's settle-minimum discipline on SP: 7 improvements over 8 edge scans, route src->hub2->hub1->hub3->dst = 11
  - The settle seal proved: at settle time every unsettled key is already >= k, and non-negative suffixes only add cost
  - The negative-edge trap SPN: hub2 sealed at 2, the -5 correction one extraction too late, every wrong answer short by EXACTLY 7
  - Bellman-Ford's ripple: 3 changing passes inside a 5-pass budget, 48 worst-case slots, no precondition
  - Floyd-Warshall's all-pairs rule: try k as an intermediate — 48 cell updates on the 4x4, four priced improvements


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 52 blocks, quiz key [3, 4, 0, 2, 1], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 7716 (aim +2-5%, ~7947).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 06 63
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch06-wip/part-eli5-alg63.ts
