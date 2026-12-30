# SEAT os82 — chapter 08 — lesson 8.2 "Devices as Files"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch08-wip/part-eli5-os82.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch08-wip/pins-os82.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the device-file census: reads and writes routed to drivers
  - block devices against character devices
  - the major-minor census: major 8 the sd family, the minor the instance
  - the dd honesty: the byte mover that never asks
  - mount and fstab: the graft and the ledger
  - udev: the dynamic /dev built from hotplug events

MECHANICAL FACTS: 60 blocks, quiz key [3, 0, 4, 2, 1], 6 exercise answers pinned, 11 terms.
WORD FLOOR: 8989 (aim +2-5%, ~9258).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 08 82
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch08-wip/part-eli5-os82.ts
