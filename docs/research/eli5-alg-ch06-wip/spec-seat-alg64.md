# SEAT alg64 — chapter 06 — lesson 6.4 "Maximum Flow, Named"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch06-wip/part-eli5-alg64.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch06-wip/pins-alg64.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch06-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The capacity question: throughput priced, not movement — cap/flow stamps on network N
  - The flow contract: capacity constraint, conservation, value — and the 20 vs 17 a-priori bounds
  - Edmonds-Karp's four pinned BFS rounds: bottlenecks 7 + 6 + 1 + 3 = 17, shortest-first
  - The residual graph: forward slack and undo arrows — one instrument behind augmenting, terminating and the min cut
  - Max-flow = min-cut priced: all 8 cuts enumerated, unique minimum {s,a,b,c}|{t} at 17
  - The named census: bipartite matching rides unit flows; integrality; the min cut as bottleneck certificate


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 57 blocks, quiz key [0, 4, 1, 2, 3], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 7797 (aim +2-5%, ~8030).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 06 64
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch06-wip/part-eli5-alg64.ts
