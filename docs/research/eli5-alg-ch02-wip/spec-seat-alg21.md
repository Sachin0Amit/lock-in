# SEAT alg21 — chapter 02 — lesson 2.1 "The RAM Model and What We Count"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch02-wip/part-eli5-alg21.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch02-wip/pins-alg21.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch02-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The unit of the calculus: one step under the random-access machine contract — one instruction at a time, no concurrency, each a constant tick
  - The honest instruction set: arithmetic, data movement, control — and the honesty band named (caches, unequal prices, compiler rewrites) rather than hidden
  - Running time = the number of primitive operations executed — counted, never timed in seconds
  - The input-size census: a register by length, a polynomial by degree, a graph by |V| and |E| jointly
  - The worst/average/best trichotomy with the worst case as the usual contract — bounding from above for any input
  - The insertion walk priced line by line on the witness [47, 33, 91, 28, 55, 12]: 15 · 15 worst, 12 · 10 ours, 5 · 0 best — the inner sum n(n−1)/2 derived by the pairing argument
  - The cost model: name the charged operation, count its frequency, let the leading term carry the story — the triple hunt's 56-test guard on eight values


MECHANICAL FACTS: 39 blocks, quiz key [0, 0, 1, 3, 4], 13 exercise answers pinned, 11 terms.
WORD FLOOR: 7456 (aim +2-5%, ~7679).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 02 21
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch02-wip/part-eli5-alg21.ts
