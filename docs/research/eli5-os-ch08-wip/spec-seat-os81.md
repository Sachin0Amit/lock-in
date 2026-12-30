# SEAT os81 — chapter 08 — lesson 8.1 "The Hierarchy and the Shell Lever"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch08-wip/part-eli5-os81.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch08-wip/pins-os81.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch08-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the single tree: one root, mount grafts, the drive-letter contrast
  - the path resolution walk: /var/log/syslog read root down
  - the FHS census: bin, etc, home, var, usr, tmp, proc, dev
  - the PATH walk: the first match wins, the shadow attack
  - the permissions trio: r4 w2 x1, the 755/644/700 arithmetic
  - the shell lever: read, expand, resolve, fork, exec, wait

MECHANICAL FACTS: 72 blocks, quiz key [2, 0, 1, 4, 3], 6 exercise answers pinned, 15 terms.
WORD FLOOR: 10048 (aim +2-5%, ~10349).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 08 81
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch08-wip/part-eli5-os81.ts
