# SEAT os93 — chapter 09 — lesson 9.3 "Virtual Machines: the Manager Managed"

FILE (input = output, edit in place):
/home/z/my-project/docs/research/eli5-os-ch09-wip/part-eli5-os93.ts
PINS: /home/z/my-project/docs/research/eli5-os-ch09-wip/pins-os93.txt
STANDARD: /home/z/my-project/docs/project/ELI5_PEDAGOGY.md
+ /home/z/my-project/docs/research/eli5-os-ch09-wip/SPEC-CORE.md (the RUN-9 seat contract — same laws, read it first)

THE LESSON'S ARC (know it before you re-voice):
  - the definition: one machine as many, the identical interface, Popek and Goldberg (1974)
  - the history: CP/67, the collapse, the 1998 return
  - the building blocks: trap-and-emulate, the popf honesty, binary translation, VT-x/AMD-V
  - the type census: 0 firmware, 1 bare-metal, 2 hosted — the named products
  - the life cycle: create, clone, sprawl, delete (the type-0 refusal)
  - the overcommit ledger: 24 GB on 16 GB, ratio 1.5, the 4-GB dedup saving
  - the 4-crossing type-2 round trip
  - the container: namespaces + cgroups, the 5-layer image walk, the 6th COW layer, no guest kernel
  - the pitfalls and the JVM runtime pole (the Cloud Computing doorstep declared)

MECHANICAL FACTS: 71 blocks, quiz key [1, 4, 0, 2, 3], 6 exercise answers pinned, 17 terms.
WORD FLOOR: 12298 (aim +2-5%, ~12666).

CHECKER: cd /home/z/my-project && python3 scripts/eli5_os_check_seat.py 09 93
WORD COUNT: cd /home/z/my-project && bun run scripts/wordcheck-one-lesson.ts docs/research/eli5-os-ch09-wip/part-eli5-os93.ts
