#!/usr/bin/env python3
"""ledger_cs37.py — CS RUN 37 ledger batch: PROGRESS.json += csRun37;
DETAILED_LOG.md += the run (the mid-run sandbox recycle + recovery told
honestly); CS_AUTHORING_POINTER.json -> RUN 38 (OS ch.6)."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
P = ROOT / 'docs/project/PROGRESS.json'

d = json.loads(P.read_text())
d['updated'] = ("2026-12-09 (CS RUN 37: operating-systems ch.5 'Deadlocks' whole-chapter close 5-of-5 "
                "through a mid-run sandbox recycle — the OS book stands 5 of 10 chapters, 24 lessons)")
d['csRun37'] = {
    "date": "2026-12-09",
    "fire": "owner-directed continuous authoring (push after each chapter/book; PAT one-time URL)",
    "chapter": "operating-systems ch.5 'Deadlocks'",
    "shape": "WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (5.1, 5.2, 5.3, 5.4, 5.R); OS ch.1-5 COMPLETE, 24 lessons",
    "seats": {
        "5.1": "SHIPPED — 8,465 counted words, 5 figures, 6 exercises, quiz [1,0,4,3,2]",
        "5.2": "SHIPPED — 8,185 counted words, 6 figures, 6 exercises, quiz [4,0,3,2,1]",
        "5.3": "SHIPPED — 8,926 counted words, 5 figures, 7 exercises, quiz [2,4,3,0,1] (the flagship: OUR OWN Banker ledger)",
        "5.4": "SHIPPED — 10,067 counted words, 8 figures, 7 exercises, quiz [3,2,4,1,0]",
        "5.R": "SHIPPED — 10,582 counted words, 5 figures, 14 exercises, quiz [0,3,1,2,4]"
    },
    "verifyFirst": ("pins_os5.py ALL GREEN 31/31 BEFORE any prose — OUR OWN Banker ledger (A9/B4/C7, available "
                    "(4,1,2), need P0 (2,2,1)/P1 (2,0,3)/P2 (5,1,2)/P3 (2,1,1)/P4 (3,2,2), P3 the ONLY first move, "
                    "the safe sequence P3-P0-P1-P2-P4 with work (4,1,2) growing to (9,4,7), the unsafe witness "
                    "P0 requests (2,1,1) leaving zero B and ZERO safe sequences) deliberately different from the "
                    "banked OSC tables (the book's A10/B5/C7); the detection states walked both ways (healthy "
                    "Work (4,4,3) against stuck (1,0,0) with {P1,P2,P3,P4} deadlocked); the engine caught 5 "
                    "first-guess errors pre-prose (2 counterfactual check mismatches, the canonical safe-sequence "
                    "wrong first move, the work-vector walk, 4 quiz-key collisions)"),
    "swarm": ("15 single-part agents in two waves: wave 1 (5.1/5.2/5.3) landed 9/9 files — 5.2's agent "
              "hit the gateway deadline AFTER writing all three files (the bank-first pattern held; only its "
              "report was lost); wave 2 (5.4/5.R) landed 6/6; three duplicate builder names caught and renamed "
              "at the WIP source (os52DfsWalkSolutionSvg, os54RingSolutionSvg, os54FinishGridSolutionSvg)"),
    "theRecycle": ("A MID-RUN SANDBOX RECYCLE rolled the git object store back to the pre-run bank commit (my "
                   "unpushed-by-then ledger commits wiped locally; /tmp backups wiped) — the recovery per the "
                   "standing law: anonymous fetch (the bank commit 94ccfb8b + the RUN 36 dual-close ledger "
                   "e535855d were already on GitHub via the milestone-push discipline), reset --hard origin/main "
                   "(dba3ca65 — a sibling figures-lane commit landed on top of the bank), the surviving "
                   "untracked files preserved (the 15 part files + the assembled ch-05.ts were never in the "
                   "rolled-back store), assemble_cs37.py re-run idempotently (the book.ts wiring re-applied), "
                   "the whole battery re-run green on the recovered line"),
    "gates": ("verify-cs-os-ch05 193/193 ALL GREEN on FIRST run before the recycle and re-confirmed after it; "
              "regressions advanced honestly to the ch.5 close: ch01 82/0, ch02 197/197, ch03 157/157, "
              "ch04 205/205; lint 0 errors (29 standing warnings — the sibling lanes' harness files); "
              "touched-surface tsc 0 errors (tsconfig.os-ch05.json); lib:pack + lib:check PASS (269 books / "
              "594 lessons (+5) / 4,189,026 words); e2e-cs37 ALL PASS — five seats light-1280 + overflow-390 "
              "+ dark (5.3, 5.4), quiz clicked 5/5 on the pinned keys with a live 'scored 5/5' probed on 5.3, "
              "KaTeX 0 errors, figures 5/6/5/8/5 all rendered, no overflow either viewport, console 0"),
    "push": "run-end push per the owner directive"
}
P.write_text(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
print('PROGRESS.json: csRun37 appended')

DL = ROOT / 'docs/project/DETAILED_LOG.md'
DL.write_text(DL.read_text() + '''

## 2026-12-09 — CS RUN 37 (owner-directed continuous authoring): operating-systems ch.5 'Deadlocks' WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 THROUGH A MID-RUN RECYCLE — ch.1-5 COMPLETE, 24 lessons

- **Step-0 / the bank:** tree at the pushed head; OSC 10e ch.8 extracted from Drive cs-02 (PDF pp.416-454, 2,113 lines banked in docs/research/os-ch05-wip/osc-ch8-ref.txt; ch.9 'Main Memory' opens at p.455); pins_os5.py grown BEFORE any prose — ALL GREEN 31/31 with OUR OWN Banker ledger (A9/B4/C7, available (4,1,2), the need table, P3 the ONLY first move, the safe sequence P3-P0-P1-P2-P4 with the work vector growing to (9,4,7), the unsafe witness P0 requests (2,1,1) leaving zero B and zero safe sequences — deliberately different from the book's A10/B5/C7 tables) and the detection states walked both ways (healthy Work (4,4,3), stuck (1,0,0) with {P1,P2,P3,P4} deadlocked). The engine caught 5 first-guess errors pre-prose (2 counterfactual check mismatches, my wrong canonical first move, the work-vector walk, 4 quiz-key collisions against the 109 banked — the keys re-pinned after a free-space search). COMMON_SPEC + five seat specs written; book.ts ch.5 TOC repaired (the RAG seat inserted per the summary's diagnostic-picture arc + the 5.R review appended); the bank committed and PUSHED as 94ccfb8b (the milestone-push discipline — this carried the recycle).
- **The swarm:** 15 single-part agents in two waves. Wave 1 (5.1/5.2/5.3): 9/9 files landed — 5.2's agent hit the gateway context deadline AFTER writing all three files (the bank-first pattern held; only its report was lost). Wave 2 (5.4/5.R): 6/6 landed. Three duplicate builder names caught at assembly (os52DfsWalkSvg x2, os54WaitForRingSvg x2, os54FinishGridSvg x2 — 5.4's agent had made self-contained copies for its solution figures) and renamed at the WIP source (os52DfsWalkSolutionSvg, os54RingSolutionSvg, os54FinishGridSolutionSvg).
- **Assembly:** assemble_cs37.py (the cs36 pattern + the non-exported-builder collision check) — 43 top-level names collision-free; ch-05.ts 441,900 B; book.ts wired (chapter5 import + entry replacing the planned object; STATUS -> chapters 1-5 COMPLETE / 24 lessons; ch.6 still planned — never start a new chapter in the run that closes another).
- **THE MID-RUN RECYCLE (the run's defining event):** with the chapter assembled, verified 193/193 and the battery half-run, the sandbox rolled the git object store back to the pre-run bank commit — my then-unpushed local state was wiped (the /tmp backups with it), but the 15 part files and the assembled ch-05.ts survived as untracked working files and BOTH the bank commit (94ccfb8b) and the RUN 36 dual-close ledger (e535855d) were already on GitHub. The recovery per the standing law: anonymous fetch (origin/main had advanced to dba3ca65 — a sibling figures-lane commit on top of the bank), reset --hard origin/main (the stale untracked ch.4 draft files removed first), the surviving untracked files preserved, assemble_cs37.py re-run idempotently, the WHOLE battery re-run green on the recovered line.
- **Gates (all green, run twice — before the recycle and re-confirmed after):** pins_os5 31/31; verify-cs-os-ch05 **193/193 ALL GREEN on FIRST run** (Z1 35; Z2 16 — the five pinned tuples [1,0,4,3,2]/[4,0,3,2,1]/[2,4,3,0,1]/[3,2,4,1,0]/[0,3,1,2,4] pairwise distinct and disjoint from the 109 banked; Z3 105 — words 8,465/8,185/8,926/10,067/10,582 vs floor 7,000, figures 5/6/5/8/5, the entity/caret/placeholder laws; Z4 25; Z5 12 — OS total 24, library census 484 ids / 127 chapter files unique). Regressions advanced honestly to the ch.5 close: **ch01 82/0 (its Z43 -> ch.1-5 complete), ch02 197/197, ch03 157/157, ch04 205/205**. lint 0 errors (29 standing warnings — the sibling lanes' harness classes). tsc touched-surface 0 errors (tsconfig.os-ch05.json over the full OS book surface ch-01..ch-05 + book.ts + types.ts). lib:pack + lib:check **PASS** (269 books / 594 lessons (+5) / 4,189,026 words). **e2e-cs37 ALL PASS** — five seats light-1280 + overflow-390 + dark (5.3, 5.4): quiz clicked 5/5 on the pinned keys, a live 'scored 5/5' probed on 5.3, KaTeX 0 errors, figures all rendered, no overflow either viewport, console 0 (the dev server OOM-restart guard in the harness carried the recycle's dead server).
- **Ledgers:** PROGRESS.json += csRun37; DETAILED_LOG.md += this entry; WORK_INVENTORY regenerated; CS pointer advanced (RUN 38: OS ch.6 'Memory Management' — contiguous allocation's disease, the paging walk, the replacement census, thrashing; OSC 10e ch.9-10 from Drive cs-02 are the ground, pp.455+).

Files created/changed:
- docs/research/os-ch05-wip/ (NEW): osc-ch8-ref.txt (the extract), pins-os5.txt, COMMON_SPEC.md, spec-os51..5R.md (the bank, commit 94ccfb8b), part-os51-a..c, part-os52-a..c, part-os53-a..c, part-os54-a..c, part-os5R-a..c (the 15 swarm files, this close).
- scripts/: pins_os5.py, assemble_cs37.py, verify-cs-os-ch05.ts, probe-ch05.ts, e2e-cs37.sh (NEW); verify-cs-os-ch01/02/03/04.ts (the planned-chapter censuses advanced to the ch.5 close); tsconfig.os-ch05.json.
- src/data/library/books/computer-science/operating-systems/ch-05.ts (NEW — 441,900 B, 5 lessons: os-the-four-conditions-derived, os-the-resource-allocation-graph, os-the-bankers-algorithm-worked, os-detection-and-recovery, os-unit-5-completion-review).
- src/data/library/books/computer-science/operating-systems/book.ts (chapter5 import + entry; STATUS -> chapters 1-5 COMPLETE, 24 lessons).
- docs/project/WORKLOG.md, DETAILED_LOG.md, PROGRESS.json, WORK_INVENTORY.json, CS_AUTHORING_POINTER.json (ledger batch).
''')
print('DETAILED_LOG.md: RUN 37 entry appended')

PTR = ROOT / 'docs/project/CS_AUTHORING_POINTER.json'
p = json.loads(PTR.read_text())
p['updated'] = '2026-12-09'
p['nextAction'] = ("CS RUN 38 (next owner-directed fire): OPEN operating-systems ch.6 'Memory Management' at "
                   "lesson 1 'Contiguous Allocation and Its Disease' (the os- prefix; the book.ts TOC's "
                   "plannedLessons: Contiguous Allocation and Its Disease, Paging: the Translation Walked, "
                   "Virtual Memory and the Replacement Census, Thrashing and Working Sets — fold into the honest "
                   "seat spine with the 6.R review appended per the standing cadence). The pattern is proven "
                   "through OS ch.5: verify-first (grow scripts/pins_os6.py — ground: OSC 10e ch.9-10 (Drive "
                   "cs-02, PDF pp.455+ — contiguous allocation, fragmentation, paging, the MMU and TLB, virtual "
                   "memory, FIFO/LRU/clock with fault-rate arithmetic, thrashing and working sets) — BEFORE any "
                   "prose), then the single-part swarm, then assemble_cs38.py + the Z census (verify-cs-os-ch05.ts "
                   "pattern; advance the ch.1-5 regressions' planned-chapter censuses to the ch.6 close) + lint + "
                   "touched-surface tsc + lib:pack + the e2e-cs38.sh harness. After ch.6: ch.7 'File Systems and "
                   "I/O', ch.8 'The Linux Practice Pole', ch.9 'Protection, Security and Virtual Machines', "
                   "ch.10 'The Synthesis and the Doorstep' — the OS book closes at 10 chapters, then PUSH the "
                   "whole book per the owner directive and proceed to the next CS book per the shelf order.")
p['lastCompleted'] = ("CS RUN 37 (2026-12-09, owner-directed continuous authoring): operating-systems ch.5 "
                      "'Deadlocks' whole-chapter close 5-of-5 THROUGH a mid-run sandbox recycle — pins_os5 ALL "
                      "GREEN 31/31 pre-prose (OUR OWN Banker ledger A9/B4/C7 with the P3-only safety walk and the "
                      "zero-B unsafe witness); the 15-part swarm in two waves (5.2's files survived a gateway "
                      "deadline; three duplicate builders renamed at source); assemble_cs37.py + verify-cs-os-ch05 "
                      "193/193 ALL GREEN on first run; the recycle recovered per the standing law (fetch + reset "
                      "to origin/main dba3ca65; the untracked part files + ch-05.ts survived; the bank 94ccfb8b "
                      "and ledgers were already pushed); regressions ch01/02/03/04 green with censuses advanced "
                      "(82/0 + 197/197 + 157/157 + 205/205); lint 0; touched-surface tsc 0; lib:pack + lib:check "
                      "PASS (594 lessons, 4,189,026 words); e2e-cs37 ALL PASS (five seats light-1280 + "
                      "overflow-390 + dark on 5.3/5.4, quiz 5/5 live on the pinned keys). The OS book stands 5 "
                      "of 10 chapters, 24 lessons.")
PTR.write_text(json.dumps(p, indent=1, ensure_ascii=False) + '\n')
print('CS_AUTHORING_POINTER.json: re-pointed to RUN 38 (OS ch.6)')
