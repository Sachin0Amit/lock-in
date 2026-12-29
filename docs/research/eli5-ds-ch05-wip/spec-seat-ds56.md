# SEAT ds56 — chapter 05 — lesson 5.6 "External Balance: B, B+ and B* Trees"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch05-wip/part-eli5-ds56.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch05-wip/pins-ds56.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch05-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The disk demand: disk reads blocks, the tree must fan out (the 3-probe archive)
  - The B-tree census: degree t, t−1..2t−1 keys, t..2t children per node
  - The height law: height at most ⌈logₜ((n+1)/2)⌉
  - The B+ variant: all data in the linked leaves, pure-index internals
  - The B* variant: nodes at least 2/3 full — shallower trees
  - The DBMS hand-off: B+ trees as indexes are the DBMS book’s subject

MECHANICAL FACTS: 56 blocks, quiz key [4, 2, 3, 1, 1], 6 exercise answers pinned, 18 terms.
WORD FLOOR: 10420 (aim +2-5%, ~10733).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 05 56
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch05-wip/part-eli5-ds56.ts
