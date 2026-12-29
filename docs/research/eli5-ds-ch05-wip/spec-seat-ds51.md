# SEAT ds51 — chapter 05 — lesson 5.1 "The Tree Idea and the Traversal Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch05-wip/part-eli5-ds51.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch05-wip/pins-ds51.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch05-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - The branching idea: a node may own many children — the hierarchy arrives
  - The tree law: n nodes carry exactly n − 1 edges (one parent each, no cycles)
  - The vocabulary census: root, parent, child, leaf, sibling, depth, height
  - The three general-tree traversals: preorder, postorder, level order
  - The recursive census: a tree is a node and zero or more subtrees
  - The inorder honesty: the inorder walk is a binary-tree census (5.2’s arrival)

MECHANICAL FACTS: 55 blocks, quiz key [0, 0, 2, 4, 3], 7 exercise answers pinned, 11 terms.
WORD FLOOR: 10553 (aim +2-5%, ~10870).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 05 51
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch05-wip/part-eli5-ds51.ts
