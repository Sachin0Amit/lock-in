# SEAT alg82 — chapter 08 — lesson 8.2 "Huffman Coding Derived"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch08-wip/part-eli5-alg82.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch08-wip/pins-alg82.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch08-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The roster: S 320, T 190, A 150, N 110, E 80, O 60, I 50, X 40 — 1000 letters, 8 kinds
  - n − 1 merges, always: each merge shrinks the queue by one — 7 merges for 8 letters, outputs [90,140,200,290,390,610,1000]
  - Code lengths [2,2,3,3,4,4,4,4]: the rarest (X, I) sit deepest as siblings, the commonest (S) rides a 2-bit code
  - The cost identity: merge outputs sum to 2720 = the per-letter book 640+380+450+330+240+320+160+200
  - Fixed 3-bit costs 3000; Huffman saves 280 bits = 9.33%; average length 2.72 bits per letter
  - The Kraft ladder closes at exactly 1 (full binary tree), and the sibling-swap lemma pays the proof duty


MECHANICAL FACTS: 43 blocks, quiz key [3, 1, 2, 0, 4], 12 exercise answers pinned, 6 terms.
WORD FLOOR: 4098 (aim +2-5%, ~4220).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 08 82
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch08-wip/part-eli5-alg82.ts
