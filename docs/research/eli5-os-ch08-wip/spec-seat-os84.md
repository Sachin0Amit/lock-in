# SEAT os84 — chapter 08 — lesson 8.4 "The Windows Pole: Registry, NTFS, Terminal Services"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch08-wip/part-eli5-os84.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch08-wip/pins-os84.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the design census: HAL, kernel, executive, subsystems — the hybrid honesty
  - the registry: five HKEY roots, keys and values, against /etc scattered text
  - NTFS: the MFT, the small-file win, the journaling bridge to ch.7
  - terminal services: sessions, fast user switching, the remote-desktop line
  - the two-pole ledger: file-tree-text-pipes against object-registry-graph

MECHANICAL FACTS: 64 blocks, quiz key [4, 1, 2, 0, 3], 7 exercise answers pinned, 17 terms.
WORD FLOOR: 9895 (aim +2-5%, ~10191).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 08 84
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch08-wip/part-eli5-os84.ts
