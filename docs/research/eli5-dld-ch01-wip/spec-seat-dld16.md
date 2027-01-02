# SEAT dld16 — chapter 01 — lesson 1.6 "Binary Codes and Storage Registers"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-dld-ch01-wip/part-eli5-dld16.ts
PINS: /home/z/my-project/docs/research/eli5-dld-ch01-wip/pins-dld16.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-dld-ch01-wip/SPEC-CORE.md (the RUN-13 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - weighted vs non-weighted codes
  - BCD 8421
  - the six invalid BCD words
  - BCD +6 correction
  - excess-3 self-complementing
  - Gray code single-step property
  - binary-Gray conversion
  - ASCII and UTF-8
  - register transfer

MECHANICAL FACTS: 71 blocks, quiz key [0, 3, 4, 2, 1], 6 exercise answers pinned, 13 terms.
WORD FLOOR: 7305 (aim +2-5%, ~7524).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_dld_check_seat.py 01 16
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-dld-ch01-wip/part-eli5-dld16.ts
