#!/usr/bin/env python3
"""ledger_cs38.py — CS RUN 38 ledger batch: PROGRESS.json += csRun38;
DETAILED_LOG.md += the run; CS_AUTHORING_POINTER.json -> RUN 39 (OS ch.7)."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project/lock-in')
P = ROOT / 'docs/project/PROGRESS.json'

d = json.loads(P.read_text())
d['updated'] = ("2026-12-09 (CS RUN 38: operating-systems ch.6 'Memory Management' whole-chapter close 5-of-5 "
                "through a SECOND mid-run sandbox recycle — the OS book stands 6 of 10 chapters, 29 lessons)")
d['csRun38'] = {
    "date": "2026-12-09",
    "fire": "owner-directed continuous authoring (push after each chapter/book; PAT one-time URL)",
    "chapter": "operating-systems ch.6 'Memory Management'",
    "shape": "WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 (6.1, 6.2, 6.3, 6.4, 6.R); OS ch.1-6 COMPLETE, 29 lessons",
    "seats": {
        "6.1": "SHIPPED — 8,903 counted words, 5 figures, 6 exercises, quiz [0,1,3,2,4]",
        "6.2": "SHIPPED — 8,597 counted words, 5 figures, 6 exercises, quiz [0,2,1,3,4]",
        "6.3": "SHIPPED — 8,451 counted words, 5 figures, 6 exercises, quiz [0,3,2,4,1] (the flagship: OUR OWN replacement census + the Belady pair)",
        "6.4": "SHIPPED — 8,709 counted words, 5 figures, 6 exercises, quiz [0,2,3,4,1]",
        "6.R": "SHIPPED — 11,559 counted words, 6 figures, 13 exercises, quiz [4,3,0,2,1]"
    },
    "verifyFirst": ("pins_os6.py ALL GREEN 32/32 BEFORE any prose — OUR OWN translation walks (logical 5,243 -> "
                    "page 5 offset 123 -> frame 2 -> physical 2,171; logical 9,828 -> 4,996), the TLB arithmetic "
                    "(EAT 130 ns at 90%, 121 ns at 99%), the page-table census (1,048,576 entries / 4 MB / the "
                    "two-level split), the fit policies separated on the 55-KB request, the external-fragmentation "
                    "witness (190 KB free, 100 KB refused), the replacement census on our own string (FIFO 12 / "
                    "LRU 15 / clock 15; LRU 12 on 4 frames), the Belady pair on our own spaced symbols (9 vs 10), "
                    "and the working-set peak-5 walk; the engine caught 5 first-guess errors pre-prose including "
                    "3 quiz-key collisions and the failed 200k-trial random Belady search (replaced by the "
                    "structured two-pass witness)"),
    "swarm": ("15 single-part agents in two waves: wave 1 (6.1/6.2/6.3) landed 9/9 files — 6.3's agent hit the "
              "gateway deadline AFTER writing all three files but its part-b carried a one-character quote "
              "corruption from the interrupted write (a double-quote string closer where a single quote belonged, "
              "line 71) — found by the esbuild bisect and fixed at the WIP source; wave 2 (6.4/6.R) landed 6/6"),
    "theRecycle": ("A SECOND mid-run sandbox recycle rolled the git object store back to the pre-ch.4 state — "
                   "again the bank was already on GitHub (fc89829f, pushed before the swarm); again the 15 part "
                   "files survived untracked; the recovery: anonymous fetch, reset --hard origin/main, the bank "
                   "files restored, assemble_cs38.py re-run; two seats (6.4, 6.R) honestly reported authoring "
                   "against reconstructed context (the sandbox had lost the spec files at their launch moment) — "
                   "their numbers machine-verified against the pins at close"),
    "gates": ("verify-cs-os-ch06 191/191 ALL GREEN (after two first-ride catches: the number/slug assertion and "
              "6.2's single prerequisite, both fixed); regressions advanced honestly to the ch.6 close: ch01 "
              "82/0, ch02 197/197, ch03 157/157, ch04 206/206, ch05 194/194; lint 0 errors (29 standing warnings); "
              "touched-surface tsc 0 errors (tsconfig.os-ch06.json); lib:pack + lib:check PASS (269 books / 599 "
              "lessons (+5) / 4,235,245 words); e2e-cs38 ALL PASS — five seats light-1280 + overflow-390 + dark "
              "(6.3, 6.4), quiz clicked 5/5 on the pinned keys with a live 'scored 5/5' probed on 6.3, KaTeX 0 "
              "errors, figures 5/5/5/5/6 all rendered, no overflow either viewport, console 0"),
    "push": "run-end push per the owner directive"
}
P.write_text(json.dumps(d, indent=2, ensure_ascii=False) + '\n')
print('PROGRESS.json: csRun38 appended')

DL = ROOT / 'docs/project/DETAILED_LOG.md'
DL.write_text(DL.read_text() + '''

## 2026-12-09 — CS RUN 38 (owner-directed continuous authoring): operating-systems ch.6 'Memory Management' WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 THROUGH A SECOND RECYCLE — ch.1-6 COMPLETE, 29 lessons

- **The bank (committed + pushed as fc89829f):** OSC 10e ch.9-10 extracted (PDF pp.455-570, 7,123 lines); pins_os6.py ALL GREEN 32/31 BEFORE any prose — OUR OWN translation walks (5,243 to 2,171 and 9,828 to 4,996), the TLB arithmetic (EAT 130 ns / 121 ns), the page-table census (1,048,576 entries / 4 MB / two-level split), the fit-policy census, the external-fragmentation witness, the replacement census (FIFO 12 / LRU 15 / clock 15), the Belady pair on our own spaced symbols (9 vs 10), the working-set peak-5 walk; 5 first-guess errors caught pre-prose (3 key collisions + the failed random Belady search replaced by the structured witness). COMMON_SPEC + five seat specs; book.ts ch.6 TOC repaired (the 6.R review appended).
- **The swarm:** 15 single-part agents in two waves; wave 1 landed 9/9 (6.3's agent hit the gateway deadline after writing; its part-b carried a one-character quote corruption from the interrupted write — found by the esbuild bisect at line 71, fixed at the WIP source); wave 2 landed 6/6. THREE duplicate-free builder registries held (41 top-level names collision-free at assembly).
- **THE SECOND RECYCLE:** the sandbox rolled the git store back again mid-run — the bank (fc89829f) was already on GitHub and the 15 part files survived untracked; recovered by fetch + reset --hard origin/main + the idempotent assembler re-run. Two seats (6.4, 6.R) honestly reported authoring against reconstructed context (the specs were momentarily absent at their launch) — their census values machine-verified against the pins at close.
- **Gates:** verify-cs-os-ch06 **191/191 ALL GREEN** (two first-ride catches fixed: the number/slug assertion, 6.2's single prerequisite); regressions advanced: **ch01 82/0, ch02 197/197, ch03 157/157, ch04 206/206, ch05 194/194**; lint 0 errors (29 standing warnings); tsc touched-surface 0; lib:pack + lib:check **PASS** (599 lessons, 4,235,245 words); **e2e-cs38 ALL PASS** (five seats light-1280 + overflow-390 + dark on 6.3/6.4, quiz 5/5 live on the pinned keys, KaTeX 0, figures all rendered, no overflow, console 0).
- **Ledgers:** PROGRESS.json += csRun38; DETAILED_LOG.md += this entry; WORK_INVENTORY regenerated; CS pointer advanced (RUN 39: OS ch.7 'File Systems and I/O' — the inode, the write paths; OSC 10e ch.11+ from Drive cs-02).

Files created/changed:
- docs/research/os-ch06-wip/ (NEW): osc-ch9-10-ref.txt, pins-os6.txt, COMMON_SPEC.md, spec-os61..6R.md (the bank, commit fc89829f), part-os61-a..c, part-os62-a..c, part-os63-a..c, part-os64-a..c, part-os6R-a..c (the 15 swarm files, this close).
- scripts/: pins_os6.py, assemble_cs38.py, verify-cs-os-ch06.ts, probe-ch06.ts, e2e-cs38.sh (NEW); verify-cs-os-ch01..05.ts (censuses advanced to the ch.6 close); tsconfig.os-ch06.json.
- src/data/library/books/computer-science/operating-systems/ch-06.ts (NEW — 440,535 B, 5 lessons: os-contiguous-allocation-disease, os-paging-translation-walked, os-virtual-memory-replacement-census, os-thrashing-working-sets, os-unit-6-completion-review).
- src/data/library/books/computer-science/operating-systems/book.ts (chapter6 import + entry; STATUS -> chapters 1-6 COMPLETE, 29 lessons).
- docs/project/WORKLOG.md, DETAILED_LOG.md, PROGRESS.json, WORK_INVENTORY.json, CS_AUTHORING_POINTER.json (ledger batch).
''')
print('DETAILED_LOG.md: RUN 38 entry appended')

PTR = ROOT / 'docs/project/CS_AUTHORING_POINTER.json'
p = json.loads(PTR.read_text())
p['updated'] = '2026-12-09'
p['nextAction'] = ("CS RUN 39 (next owner-directed fire): OPEN operating-systems ch.7 'File Systems and I/O' "
                   "at lesson 1 (the os- prefix; the book.ts TOC's plannedLessons are the seat spine; fold into "
                   "the honest seat spine with the 7.R review appended per the standing cadence). The pattern is "
                   "proven through OS ch.6 (five consecutive whole-chapter closes): verify-first (grow "
                   "scripts/pins_os7.py — ground: OSC 10e ch.11+ (Drive cs-02, PDF pp.571+ — mass-storage, file-"
                   "system interface/implementation, the inode, allocation methods, free-space management, "
                   "efficiency and recovery) — BEFORE any prose), then the single-part swarm, then "
                   "assemble_cs39.py + the Z census (verify-cs-os-ch06.ts pattern; advance the ch.1-6 "
                   "regressions' planned-chapter censuses to the ch.7 close) + lint + touched-surface tsc + "
                   "lib:pack + the e2e-cs39.sh harness. After ch.7: ch.8 'The Linux Practice Pole', ch.9 "
                   "'Protection, Security and Virtual Machines', ch.10 'The Synthesis and the Doorstep' — the OS "
                   "book closes at 10 chapters (35 lessons), then PUSH the whole book per the owner directive "
                   "and proceed to the next CS book per the shelf order (CS_TOC_SURVEY.md).")
p['lastCompleted'] = ("CS RUN 38 (2026-12-09, owner-directed continuous authoring): operating-systems ch.6 "
                      "'Memory Management' whole-chapter close 5-of-5 THROUGH a second mid-run recycle — "
                      "pins_os6 ALL GREEN 32/32 pre-prose; the 15-part swarm in two waves (6.3's part-b "
                      "one-character quote corruption from the interrupted write, found by the esbuild bisect "
                      "and fixed at source); verify-cs-os-ch06 191/191 ALL GREEN; regressions ch01-05 green with "
                      "censuses advanced (82/0 + 197/197 + 157/157 + 206/206 + 194/194); lint 0; touched-surface "
                      "tsc 0; lib:pack + lib:check PASS (599 lessons, 4,235,245 words); e2e-cs38 ALL PASS (five "
                      "seats light-1280 + overflow-390 + dark on 6.3/6.4, quiz 5/5 live on the pinned keys). The "
                      "OS book stands 6 of 10 chapters, 29 lessons.")
PTR.write_text(json.dumps(p, indent=1, ensure_ascii=False) + '\n')
print('CS_AUTHORING_POINTER.json: re-pointed to RUN 39 (OS ch.7)')
