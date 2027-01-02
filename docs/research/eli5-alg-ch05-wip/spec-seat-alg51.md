# SEAT alg51 — chapter 05 — lesson 5.1 "Symbol Tables and the BST Claims"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-alg-ch05-wip/part-eli5-alg51.ts
PINS: /home/z/my-project/docs/research/eli5-alg-ch05-wip/pins-alg51.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-alg-ch05-wip/SPEC-CORE.md (the RUN-15 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The symbol-table contract: nine operations the ADT owes (get, put, contains, min, max, floor, ceiling, rank, select) — ch.3 priced the hunt, this seat prices the whole contract
  - The witness tree built in insert order fork, bash, kill, cron, nice, grep, tar — depths 0,1,1,2,2,2,3, height 3, average successful depth 11/7 = 1.571429
  - The unsuccessful hunt census: aaa 2, dog 3, heap 3, quark 4, sed 4, zoo 4 — max = height + 1, one honest step over the lg(n+1) = 3 floor
  - The ordered operations priced on the size-free tree: rank(grep) = 3, rank(kill) = 4, select(4) = grep, select(7) = tar, floor(heap) = grep, ceiling(heap) = kill
  - The disease named: the sorted-insert chain reaches height 6 = n − 1 — the worst case the next seat buys down
  - The decision-tree floor: ceil lg(n+1) at n = 7/15/63/1000 → 3/4/6/10; the random-BST frame 2 ln n = 1.3863 lg n → 13.815511 at n = 1000, the average above the floor


MUST-KEEP VERIFIER TOKENS (the chapter verifier greps the shipped prose
for these strings - weave every one into your re-voiced prose, exact;
the ones marked CHAPTER-LEVEL may live anywhere in your lesson):
  - 4/4/4
  - <svg
  - aria-label=

MECHANICAL FACTS: 68 blocks, quiz key [0, 1, 2, 4, 3], 12 exercise answers pinned, 5 terms.
WORD FLOOR: 9324 (aim +2-5%, ~9603).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_alg_check_seat.py 05 51
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-alg-ch05-wip/part-eli5-alg51.ts
