# SEAT dld55 — chapter 05 — lesson 5.5 "Combinational Functions Available as ICs"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch05-wip/part-eli5-dld55.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch05-wip/pins-dld55.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch05-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the iterative method and the escape from the 512-row classical table
  - the 74283 as the MSI archetype
  - the stated delay model: the ripple’s n stages vs the look-ahead’s three flat levels
  - generate and propagate signals and the four carry expansions
  - the adder as a universal primitive: BCD-to-excess-3 by a wired constant
  - the three-block BCD adder as an IC composition and the 82S83
  - the package census: seven parts, book facts only
  - the 16-bit chain and the block-level ripple

MECHANICAL FACTS: 75 blocks, quiz key [3, 2, 1, 4, 0], 6 exercise answers pinned, 8 terms.
WORD FLOOR: 10034 (aim +2-5%, ~10335).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 05 55
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch05-wip/part-eli5-dld55.ts
