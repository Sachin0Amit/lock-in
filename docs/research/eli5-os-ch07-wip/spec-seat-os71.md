# SEAT os71 — chapter 07 — lesson 7.1 "Files, Metadata and the Inode Census"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch07-wip/part-eli5-os71.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch07-wip/pins-os71.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the file census: name, identifier, type, location, size, protection, owner, times
  - the open-file table: the descriptor, the offset pointer, the share count
  - the name-inode split: the name in the directory, everything else in the inode
  - the rename witness: one directory edit, the inode untouched
  - the inode reach ladder: 12 direct reach 48 KB, single-indirect adds 4 MB, double-indirect adds 4 GB
  - the small-file honesty: the direct pointers cover most files with one metadata read
  - hard links and symbolic links: the link count, the dangling symlink

MECHANICAL FACTS: 58 blocks, quiz key [2, 0, 1, 3, 4], 6 exercise answers pinned, 21 terms.
WORD FLOOR: 9189 (aim +2-5%, ~9464).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 07 71
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch07-wip/part-eli5-os71.ts
