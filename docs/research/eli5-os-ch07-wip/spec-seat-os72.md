# SEAT os72 — chapter 07 — lesson 7.2 "Allocation Methods and Directories"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch07-wip/part-eli5-os72.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch07-wip/pins-os72.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch07-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the three methods priced: contiguous, linked, indexed
  - the FAT echo: the chain pulled into one table
  - the free-space bit vector: the 16-block walk, the 9 free runs
  - the first-fit refusal: a 5-block file against the longest run of 4
  - the directory census: the linear list and the hash table
  - the dentry cache and the DAG honesty

MECHANICAL FACTS: 63 blocks, quiz key [1, 0, 2, 3, 4], 7 exercise answers pinned, 12 terms.
WORD FLOOR: 10098 (aim +2-5%, ~10400).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 07 72
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch07-wip/part-eli5-os72.ts
