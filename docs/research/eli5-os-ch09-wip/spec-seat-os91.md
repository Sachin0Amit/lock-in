# SEAT os91 — chapter 09 — lesson 9.1 "Protection Domains and Access Matrices"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch09-wip/part-eli5-os91.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch09-wip/pins-os91.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch09-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - protection vs security: the internal law against the external war
  - mechanism vs policy: the split that makes both thinkable
  - the ring census: 4 defined, 2 mainstream-used, the gate arithmetic (5 crossings)
  - the domain: a set of object-right pairs, the UNIX uid echo
  - the 4x5 access-matrix roster: 14 non-empty cells, the row and column questions
  - the two readings: the ACL column [4,4,2,2,2] and the capability row [3,3,4,4] — 14 both ways
  - the copy-and-switch portals: transfer and switch, the 0-crossing rebind
  - revocation: the ACL one-edit against the capability chase (14 worst case)
  - the policy families: RBAC, MAC, capability systems, language-based

MECHANICAL FACTS: 75 blocks, quiz key [1, 2, 0, 4, 3], 6 exercise answers pinned, 21 terms.
WORD FLOOR: 10534 (aim +2-5%, ~10850).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 09 91
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch09-wip/part-eli5-os91.ts
