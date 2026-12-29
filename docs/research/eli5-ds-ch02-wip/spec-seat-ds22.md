# SEAT ds22 — chapter 02 — lesson 2.2 "The Address Arithmetic"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-ds-ch02-wip/part-eli5-ds22.ts
PINS: /home/z/my-project/docs/research/eli5-ds-ch02-wip/pins-ds22.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-ds-ch02-wip/SPEC-CORE.md (the RUN-7 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - Memory as a numbered byte street: base, offset, element width w
  - The 1D law: LOC(A[i]) = base + w·(i−1)
  - Row-major and column-major: the two flattening dialects
  - The 0-based and 1-based formula families
  - The w-trap and the 3D extension

MECHANICAL FACTS: 77 blocks, quiz key [2, 4, 2, 0, 3], 6 exercise answers pinned, 6 terms.
WORD FLOOR: 9919 (aim +2-5%, ~10217).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_ds_check_seat.py 02 22
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-ds-ch02-wip/part-eli5-ds22.ts
