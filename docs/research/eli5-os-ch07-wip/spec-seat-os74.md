# SEAT os74 — chapter 07 — lesson 7.4 "The Durability Ledger: Journaling and Recovery"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch07-wip/part-eli5-os74.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch07-wip/pins-os74.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the crash-consistency witness: the two-structure write and the window between
  - the two corruptions: the orphaned block, the garbage claim
  - the fsck honesty: walk the disk on every boot, slow
  - the write-ahead journal: the intent, the commit, the checkpoint
  - the replay: tx1 and tx2 re-applied, tx3 ignored, idempotent
  - the journal modes: metadata-only against full-data
  - the flush honesty: the FTL reorders, fsync is the barrier

MECHANICAL FACTS: 58 blocks, quiz key [4, 0, 1, 2, 3], 6 exercise answers pinned, 9 terms.
WORD FLOOR: 9762 (aim +2-5%, ~10054).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 07 74
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch07-wip/part-eli5-os74.ts
