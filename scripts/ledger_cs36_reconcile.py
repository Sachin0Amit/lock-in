#!/usr/bin/env python3
"""ledger_cs36_reconcile.py — the FIRST-SHIPPED-STANDS ledger batch after
the dual close: the parallel fire's orchestrator-solo chapter SHIPPED
(0c10b174); this session's swarm draft (bb3c582, in the reflog + backup)
stands down. Records the honest dual-close story, closes the RUN 33-35
ledger gap, advances the pointer to RUN 37 (OS ch.5 'Deadlocks')."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
P = ROOT / 'docs/project/PROGRESS.json'

d = json.loads(P.read_text())
if 'csRun36' in d:
    d.pop('csRun36')  # never fork the ledger; re-write honestly
d['updated'] = ("2026-12-09 (CS RUN 36 DUAL CLOSE, FIRST-SHIPPED-STANDS: operating-systems ch.4 "
                "'Synchronization' shipped by the parallel fire's orchestrator-solo pass (36,663 words, "
                "33 figures, 51 exercises); the swarm draft stood down unshipped; the OS book stands 4 of 10)")
d['csRun36'] = {
    "date": "2026-12-09",
    "fire": "owner-directed continuous authoring (push after each chapter/book; PAT one-time URL)",
    "chapter": "operating-systems ch.4 'Synchronization'",
    "shape": "WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 — DUAL CLOSE, FIRST-SHIPPED-STANDS",
    "shipped": ("the parallel fire's ORCHESTRATOR-SOLO close (7 empty Task launches at the degraded-gateway wall "
                "there; commit 0c10b174, already on origin/main): 4.1 7,511 words / 6 figures / 9 exercises; "
                "4.2 7,586 / 8 / 9; 4.3 7,260 / 8 / 9; 4.4 7,202 / 7 / 11; 4.R 7,104 / 4 / 13 — 36,663 chapter "
                "words, 33 figures, 51 exercises, ch-04.ts 1,908 lines; verify-cs-os-ch04 204/204 ALL GREEN, "
                "lint 0, touched-surface tsc 0, lib:pack 574 lessons PASS, e2e-cs36 ALL PASS, DOM overlap 0 "
                "on 21 svgs x 5 lessons after the 115-issue fix grind"),
    "stoodDown": ("THIS session's swarm close (commit bb3c582, preserved in the reflog + /tmp/dual-close-backup, "
                  "never pushed): 15 part files (14 swarm-landed + seat 4.4's c-part relaunched green), "
                  "51,119 words, 28 figures, 40 exercises, verify-cs-os-ch04 192/192, e2e ALL PASS — the push was "
                  "rejected non-fast-forward (the solo close had landed); FIRST-SHIPPED-STANDS, the shipped "
                  "chapter untouched"),
    "reconcile": ("reset to origin/main 1bd89904 (the shipped line); the ch01/02/03 regression planned-chapter "
                  "censuses advanced honestly to the ch.4 close (ch01's Z43 to ch.1-4 complete, its Z44 DLD-HOLD "
                  "lifted to DLD COMPLETE per the RUN 32 close; ch02's ch.3/ch.4 assertions; ch03's ch.4 assertion; "
                  "all lesson counts to 19) — re-verified green on the merged line: ch01 82/0, ch02 196/196, "
                  "ch03 156/156, ch04 204/204"),
    "ledgerGapClosed": ("the RUN 33-35 OS ch.2/ch.3 closes landed their chapters + verifiers + gates "
                        "(commits 79a4e784, 785f653, d34b830) but their fires ended before their WORKLOG/pointer "
                        "entries were written — the commit messages carry their records; this batch re-points the "
                        "pointer from RUN 31's stale position to the true head"),
    "push": "ledger batch + regression advances pushed per the owner directive"
}
P.write_text(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
print('PROGRESS.json: csRun36 written (the dual-close record)')

DL = ROOT / 'docs/project/DETAILED_LOG.md'
DL.write_text(DL.read_text() + '''

## 2026-12-09 — CS RUN 36 (owner-directed continuous authoring): operating-systems ch.4 'Synchronization' DUAL CLOSE — FIRST-SHIPPED-STANDS — ch.1-4 COMPLETE, 19 lessons

- **The dual close, told honestly:** the RUN 36 bank (OSC 10e ch.6 extract 2,803 lines, pins_os4.py ALL GREEN 22/22 with the counter=5 race brute-forced over all 20 interleavings and the N=4 buffer walk engine-checked, COMMON_SPEC + five seat specs, book.ts ch.4 TOC repaired) seeded TWO parallel continuations on the same lane. The parallel fire's Task launches died empty seven times (the degraded-gateway wall) and it authored the whole chapter ORCHESTRATOR-SOLO — shipping and pushing it as 0c10b174 (36,663 chapter words / 33 figures / 51 exercises; verify-cs-os-ch04 204/204 ALL GREEN; e2e-cs36 ALL PASS; DOM overlap 0 after the 115-issue fix grind). THIS session continued the swarm: 14 of 15 part files were already landed, seat 4.4's c-part was relaunched green (the liveness census, the 1997 Pathfinder priority-inversion case, the priority-inheritance cure, six exercises), the chapter assembled (51,119 words / 28 figures / 40 exercises; its own verify-cs-os-ch04 192/192; e2e ALL PASS with quiz live-scored 5/5 on the pinned keys) — but its push was REJECTED non-fast-forward: the solo close had landed first. **FIRST-SHIPPED-STANDS:** the shipped chapter stands untouched; the swarm draft is preserved (commit bb3c582 in the reflog + /tmp/dual-close-backup), never overwriting the shipped line.
- **The reconcile:** reset to origin/main 1bd89904; the re-gates on the merged line: verify-cs-os-ch04 **204/204 ALL GREEN** (the shipped census: 7,511/7,586/7,260/7,202/7,104 counted words vs floor 7,000, figures 6/8/8/7/4, exercises 9/9/9/11/13); the ch01/02/03 regression planned-chapter censuses advanced honestly to the ch.4 close (ch01 Z43 -> ch.1-4 complete + its Z44 DLD-HOLD lifted to DLD COMPLETE; ch02's ch.3/ch.4 + lesson-count assertions; ch03's ch.4 assertion) — **ch01 82/0, ch02 196/196, ch03 156/156**.
- **The RUN 33-35 ledger gap closed:** the OS ch.2/ch.3 closes landed their chapters, verifiers and gates (commits 79a4e784, 785f653, d34b830) but their fires ended before their WORKLOG/pointer entries were written — the commit messages carry their records; this batch re-points the CS pointer from RUN 31's stale position (DLD ch.9) to the true head (OS ch.4 complete).
- **Ledgers:** PROGRESS.json += csRun36 (the dual-close record); DETAILED_LOG.md += this entry; WORK_INVENTORY regenerated; CS pointer advanced to RUN 37.

Files changed (this batch):
- scripts/verify-cs-os-ch01.ts / ch02 / ch03 (the planned-chapter censuses advanced to the RUN 36 close).
- docs/project/WORKLOG.md, DETAILED_LOG.md, PROGRESS.json, WORK_INVENTORY.json, CS_AUTHORING_POINTER.json (ledger batch).
''')
print('DETAILED_LOG.md: the reconcile entry appended')

PTR = ROOT / 'docs/project/CS_AUTHORING_POINTER.json'
p = json.loads(PTR.read_text())
p['updated'] = '2026-12-09'
p['nextAction'] = ("CS RUN 37 (next owner-directed fire): OPEN operating-systems ch.5 'Deadlocks' at lesson 1 "
                   "(the os- prefix; the book.ts TOC's plannedLessons for ch.5 are the seat spine; the ch.4 close "
                   "verified 204/204 on the shipped line). The pattern is proven through OS ch.4: verify-first (grow "
                   "scripts/pins_os5.py — ground: OSC 10e ch.7-8 (Drive cs-02; the four deadlock conditions, the "
                   "resource-allocation graph, the Banker's algorithm with OUR OWN ledger, detection and recovery) "
                   "+ the banked osc-ch6-ref.txt deadlock passages — BEFORE any prose), then the single-part swarm "
                   "(one seat one agent; part-a/b/c per COMMON_SPEC; orchestrator-solo only after the sanctioned "
                   "empty-death count), then assemble_cs37.py + the Z census (verify-cs-os-ch04.ts pattern; advance "
                   "the ch.1-4 regressions' planned-chapter censuses to the ch.5 close) + lint + touched-surface tsc "
                   "+ lib:pack + the e2e-cs37.sh harness. After ch.5: ch.6 'Memory Management', ch.7 'File Systems "
                   "and I/O', ch.8 'The Linux Practice Pole', ch.9 'Protection, Security and Virtual Machines', "
                   "ch.10 'The Synthesis and the Doorstep' — the OS book closes at 10 chapters (35 lessons), then "
                   "PUSH the whole book per the owner directive and proceed to the next CS book per the shelf order "
                   "(CS_TOC_SURVEY.md).")
p['lastCompleted'] = ("CS RUN 36 (2026-12-09, owner-directed continuous authoring): operating-systems ch.4 "
                      "'Synchronization' DUAL CLOSE — the parallel fire's orchestrator-solo chapter SHIPPED "
                      "(0c10b174: 36,663 words, 33 figures, 51 exercises, verify 204/204, e2e ALL PASS, DOM 0); this "
                      "session's swarm draft (51,119 words, 192/192) stood down per FIRST-SHIPPED-STANDS (preserved "
                      "bb3c582 + /tmp backup); the ch01-03 regression censuses advanced and re-verified green on the "
                      "merged line (82/0 + 196/196 + 156/156); the RUN 33-35 ledger gap closed; the pointer re-pointed "
                      "from the stale RUN 31 position to the true head. The OS book stands 4 of 10 chapters, 19 lessons.")
PTR.write_text(json.dumps(p, indent=1, ensure_ascii=False) + '\n')
print('CS_AUTHORING_POINTER.json: re-pointed to RUN 37 (OS ch.5)')
