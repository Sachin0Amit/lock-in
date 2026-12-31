# SEAT os103 — chapter 10 — lesson 10.3 "The Doorsteps: Distributed and Cloud"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch10-wip/part-eli5-os103.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch10-wip/pins-os103.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch10-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the definition census: loosely coupled nodes, local against remote
  - the advantages census: resource sharing, computation speedup, reliability
  - the transport census: UDP against TCP; the migration trio
  - the five design issues: failure detection, reconfiguration, recovery, transparency, scalability
  - the five-nines ladder: 3.65 days to 5.256 minutes, the 1,000x span
  - the doorsteps: Distributed Systems networks the managers, Cloud Computing rents them

MECHANICAL FACTS: 79 blocks, quiz key [0, 4, 1, 2, 3], 7 exercise answers pinned, 30 terms.
WORD FLOOR: 12191 (aim +2-5%, ~12556).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 10 103
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch10-wip/part-eli5-os103.ts
