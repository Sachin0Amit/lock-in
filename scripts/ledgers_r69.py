#!/usr/bin/env python3
"""ledgers_r69.py — CS RUN 69 ledger updates (the close-chain bank fire).
Appends PROGRESS.csRun69, WORKLOG blocks (root + project), SOURCE_LOG close
note, DETAILED_LOG run block. Idempotent-ish (checks for the marker)."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project')
MARK = 'CS RUN 69 (fire 1 of the close chain'

progress_record = {
  "date": "2026-12-22",
  "fire": "scheduled 01:05 IST Tue fire — RUN 69 the ch.3 close chain, banked through the figure pass; VLM + e2e + the close record ride RUN 70 per the staged law",
  "chapter": "algorithms ch.3 'Divide and Conquer' ASSEMBLED COMPLETE 4-of-4 (29,482 counted words) — the book stands 3 of 10, gated, figure-clean; the chapter push rides RUN 70 with VLM + e2e",
  "seats": "3.1 'The Divide Idea and Its Checklist' 7,423w key [0,2,0,3,1] 5 figs 13 ex | 3.2 'Recurrences: Substitution, Tree, Master' 7,306w key [1,0,4,3,1] 4 figs 13 ex | 3.3 'Binary Search: the Minimal Case' 7,495w key [2,4,1,0,2] 5 figs 13 ex | 3.4 'The Census: Subarray, Strassen, Closest Pair' 7,258w key [3,2,4,1,3] 3 figs 12 ex",
  "atSourceFixes": "scan_cs68 found the banked seat 3.3 off-pin: quiz answers [2,4,0,0,4] vs the pinned [2,4,1,0,2] (the banking commit's message claimed the pin but the file shipped the wrong option indices) — fixed at source by the V-law option rearrangement (items 3 and 5, explain letters re-walked); six non-DLD hexes (#dbeafe ×3, #f1f5f9 ×2, #cbd5e1) mapped to the slate law (#ffffff highlight / #e2e8f0); scan_cs68 then ALL CLEAN x12 files",
  "wordFloorFixes": "the raw scan had passed but the ENGINE count (countLessonWords) showed 3.3 at 6,747 and 3.4 at 5,245 — both under the 7,000 floor; expanded at source: 3.3 + two body-figure wirings (alg33LiveRangeSvg and alg33DecisionTreeSvg were defined-but-unshipped — the same defect class as cs67's alg21ThreeCaseLadderSvg) with four new paragraphs; 3.4 + the crossing-arms table (all sixteen running sums engine-computed), the Strassen recombination ledger (entry by entry, 10 + 8 = 18 adds), the ranked distance census (√2/√13/√26/√37/√41/√45/√53/√58 from the engine's 28-pair ranking), the strip walk (√125 ≈ 11.1803 for the strip pair — the draft's √85 ≈ 9.22 hand-slip caught by the engine), the packing ceiling and the presort-rider callout",
  "assembly": "assemble_cs68.py (clone of cs67 + THE STRIP AMENDMENT: later duplicate builder copies stripped before the duplicate guard — alg34StrassenPanelSvg declared in part-a AND part-b, both kept verbatim-identical, part-b's stripped) — ch-03.ts 277,604 chars, 16 builders, 4 lesson exports, chapter3 export status complete; book.ts wired chapter3 import + entry, STATUS 3 of 10",
  "preExistingFix": "scoped tsc caught a REAL shipped ch.2 bug: alg21ThreeCaseLadderSvg's cells(y0, n, fill, stroke) called with three args — the RUN 67 three-case ladder silently rendered without its comparison cells; fixed at source (cells(y0, n, fill, stroke)); verify-cs-alg-ch02 re-run ALL GREEN 2407/2407 after its bank census advanced 244 → 248 (dbms 27 live) and its Z6 to 3 of 10",
  "verifier": "verify-cs-alg-ch03.ts (clone of the ch.2 pattern) — 2,251 pass / 0 fail ALL GREEN (Z1 shape 35, Z2 keys 13 vs the live 252-tuple bank minus ch.3's own four = 248, Z3 content 2,061 incl. the exact word censuses 7423/7306/7495/7258 + figure census 5/4/5/3 + exercise census 13/13/13/12 + the L1/L2/L3 ladder, Z4 palette 17 SVGs / 875 hex calls all-DLD, Z5 pins 42 spot-checks incl. the quartet 4/12/32/80, the 496 = 240+256 tree, c = 2, the four master verdicts incl. lg 7 = 2.807355, the walks 3/3/3/2 + the absent 3, the subarray 10 over days 5–13 with the arms 4 + 6, the brute bill 136, the seven products and the recombination arithmetic, the 3.801 margin, √2/3.6056/5.0990, the seven-neighbor ceiling, Z6 book 3-of-10 + the 1058-id uniqueness census)",
  "gates": "esbuild ch-03 + book OK | scoped tsc (tsconfig.cs-alg-ch03.json) 0 | scoped eslint 0 | lib:pack + lib:check PASS 269 books / 1058 written (+4 exactly) / 8,140,135 words | exam-coverage 774/774 | toc-as-lessons 4023/4023 | build EXIT 0 | prod-standalone routes 200 x6 (root + book + 4 lessons) | agent-browser empty-death wall ridden: 3 of 5 figure-fix agents returned empty (the 17th-19th consecutive empty deaths), orchestrator-writes fallback for seat 3.4 + re-delegated seat 3.1 landed",
  "figurePass": "audit-svg-overlaps-expanded on all four lesson routes (solutions expanded): 67 raw findings -> 0 in ONE at-source round — seat 3.1 the funnel rebuilt (three text columns decrowded, the off-canvas unit row's Math.max spacing bug corrected), the mergesort tree viewBox widened 940 -> 1060 (the five level labels clipped), the level-sum ladder + checklist card re-sited; seat 3.2 the tree ledger's annotation column moved to a bottom strip (viewBox 1040x440) and the case-3 label re-sited off the f-curve; seat 3.3 the decision tree's root widened 176 and the ABSENT leaf re-centered (152 wide), the bound panel's note column parameterized, the absent-key builder fixed once for its three mounts; seat 3.4 the delta register's band lifted (labels clear of bar/band borders), the Strassen panel widened to 880 (both copies identical, PANEL MATCH), the delta strip re-sited (strip label above the rect, the strip points' labels inside the strip, the closest-pair annotation to clear space, the bottom lines at x=24, viewBox 940x300)",
  "pendingRun70": "VLM layer (the Playwright collector pattern, light + true-dark crops on all four lessons) + the e2e battery (clone e2e-cs67.sh, keys wired 3.1 [0,2,0,3,1] / 3.2 [1,0,4,3,1] / 3.3 [2,4,1,0,2] / 3.4 [3,2,4,1,3], no overflow 390/1280, console 0) + WORK_INVENTORY final regen + the close record + the NEXT-CHAPTER decision (ch.4 'Sorting and Selection' if >= 45 min remain)",
}

p = ROOT / 'docs/project/PROGRESS.json'
d = json.loads(p.read_text())
if 'csRun69' not in d:
    d['csRun69'] = progress_record
    p.write_text(json.dumps(d, indent=1, ensure_ascii=False) + '\n')
    print('PROGRESS csRun69 appended')

worklog_block = f"""
## {MARK} — 2026-12-22, the scheduled 01:05 IST Tuesday fire (trace 1a22818149a09921-cron-agent-loop-202612220335)

- **Step-0 pull-first:** anonymous HTTPS fetch fast-forwarded local f20a498a -> origin/main 628989e1 (ENG RUN 30's line); the recycled sandbox's stale uncommitted strays (147 files from the 2026-12-13-16 window, already contained on the pushed line — ENG RUN 18 / exam-gap RUN 26 verified present in FETCH_HEAD) stashed as pre-cs-fire-20261222-0105-strays-backup + reset --hard per the run-26 precedent; tree clean; pointer read: RUN 69 = the ch.3 close chain.
- **The bank audited before assembly (scan-first discipline):** scan_cs68.py found the seat 3.3 bank OFF-PIN — quiz answers [2,4,0,0,4] vs the pinned [2,4,1,0,2] (commit 0b53b815's message claimed the pin; the file shipped the wrong option indices on items 3 and 5) — fixed at source by the V-law rearrangement (correct options moved to the pinned indices, explain letters re-walked A/B/C), and six non-DLD hexes (#dbeafe ×3, #f1f5f9 ×2, #cbd5e1 ×1) mapped to the slate law (#ffffff highlight fill, #e2e8f0). Rescan: ALL CLEAN x12 files, all four keys == pinned.
- **The engine word floor caught what the raw scan missed:** countLessonWords priced 3.3 at 6,747 and 3.4 at 5,245 — under the 7,000 floor. Expanded at source: 3.3's two body-figure builders (alg33LiveRangeSvg, alg33DecisionTreeSvg) were DEFINED-BUT-UNSHIPPED (the cs67 alg21ThreeCaseLadderSvg defect class again) — wired with four new paragraphs (the ladder read, the tree read, the seven-outcome counting argument); 3.4 gained the crossing-arms table (all sixteen running sums engine-computed by scripts/expand_cs34_nums.py), the Strassen recombination ledger entry by entry (the 10 + 8 = 18 add bill priced), the ranked distance census (√2 / √13 / √26 / √37 / √41 / √45 / √53 / √58 from the engine's 28-pair ranking), the strip walk (the strip pair's true distance √125 ≈ 11.1803 — the draft's √85 ≈ 9.22 hand-slip caught by the engine before ship), the packing ceiling, the presort-rider callout. Final engine census: 7,423 / 7,306 / 7,495 / 7,258 — all over the floor.
- **Assembly:** assemble_cs68.py (clone of cs67 + THE STRIP AMENDMENT: later duplicate builder copies stripped before the duplicate guard; alg34StrassenPanelSvg declared verbatim-identical in part-a AND part-b, PANEL MATCH verified) — ch-03.ts 277,604 chars, 16 builders; book.ts wired (chapter3 import + entry swap, STATUS 3 of 10, the history paragraph advanced to ch.4-next).
- **Pre-existing ch.2 defect caught and fixed:** scoped tsc flagged ch-02.ts(71) — alg21ThreeCaseLadderSvg's cells() took 4 args but was called with 3 (the RUN 67 three-case ladder silently rendered WITHOUT its comparison cells; RUN 67's tsc missed it, the RUN 69 program caught it). Fixed at source; verify-cs-alg-ch02 re-run ALL GREEN (2,407/2,407) after its constants advanced to the live line (bank census 248 — dbms grew to 27 with the exam-gap lane's ch.4; Z6 3 of 10).
- **Verifier:** verify-cs-alg-ch03.ts written (the ch.2 pattern, 6 sections) — **2,251 pass / 0 fail ALL GREEN**; the four keys probed vs the live 252-tuple shipped bank (248 excluding ch.3's own four), pairwise distinct, all free.
- **Gates ALL GREEN:** esbuild ch-03 + book OK | scoped tsc 0 | scoped eslint 0 | lib:pack + lib:check PASS (**269 books / 1058 written (+4 exactly) / 8,140,135 words**) | exam-coverage 774/774 | toc 4,023/4,023 | build EXIT 0 | prod-standalone routes 200 x6.
- **The empty-death wall rode this fire again:** 3 of 5 figure-fix subagents returned empty (the 17th-19th consecutive empty deaths); the orchestrator-writes fallback authored seat 3.4's three builder fixes directly and the seat 3.1 retry landed on re-delegation.
- **Figure pass: 67 raw findings -> 0 in ONE at-source round** (audit-svg-overlaps-expanded, all four lesson routes, solutions expanded): the funnel rebuilt (three text columns decrowded into chips/bottom-strip geometry; the unit row's Math.max spacing bug that pushed eight nodes off-canvas corrected), the mergesort tree widened 940 -> 1060 (five clipped level labels), the tree-ledger annotations moved to a bottom strip (1040x440), the case-3 label re-sited off the f-curve, the decision tree's root widened 176 / ABSENT leaf re-centered 152, the bound panel's note column parameterized, the absent-key builder fixed once for its three mounts, the delta register's band lifted and labels re-sited clear of every border, the Strassen panel widened to 880 (PANEL MATCH held), the delta strip re-sited (940x300). Re-pack + rebuild before the re-audit per the pack law; the re-audit read **TOTAL REMAINING: 0**.
- **The staged law held:** the cap arrived with VLM + e2e unrun — DEFERRED to RUN 70 per the law (never a half-gated close); the pointer's RUN 70 contract carries the full remainder (VLM collector light + true-dark, e2e-cs68 wired by lesson, WORK_INVENTORY final regen, the close record, the NEXT-CHAPTER decision).
- **Ledgers:** PROGRESS csRun69 appended; DETAILED_LOG run block; SOURCE_LOG close-consumption note; WORK_INVENTORY regenerated; this pointer -> RUN 70. No token in any file.
"""

for rel in ['WORKLOG.md', 'docs/project/WORKLOG.md']:
    p = ROOT / rel
    s = p.read_text()
    if MARK not in s:
        # insert after the first heading block (the file starts with the newest entry)
        lines = s.split('\n')
        # find the first line that starts with '## ' (the newest entry) and insert BEFORE it
        idx = next(i for i, l in enumerate(lines) if l.startswith('## '))
        lines.insert(idx, worklog_block.strip('\n') + '\n')
        p.write_text('\n'.join(lines))
        print(f'{rel}: RUN 69 block inserted')

src = ROOT / 'docs/project/SOURCE_LOG.md'
s = src.read_text()
note = """
## cs-alg-ch03-close-consumption (CS RUN 69, 2026-12-22) — algorithms ch.3 'Divide and Conquer' assembled + gated
- The chapter assembled 4-of-4 against the banked ground (29,482 counted words; every number engine-pinned by pins_alg3.py or re-computed this fire by scripts/expand_cs34_nums.py — the crossing-scan's sixteen running sums, the Strassen add-ledger 10 + 8 = 18, the ranked distance census top-8, the strip pair's √125 ≈ 11.1803). No new sources: the banked extracts clrs3e-ch4-ref.txt (CLRS 3e ch.4) + clrs3e-ch34-ref.txt (§33.4) carried the whole chapter; the ch.2 census rides (clrs3e-ch3-ref.txt). The PDFs remain deleted per the storage law.
- The audits: audit-svg-overlaps-expanded 67 -> 0 in one at-source round across all four lesson routes (FIGURE_AUDIT_LOG +4 rows); the seat 3.3 pin violation (quiz [2,4,0,0,4] vs the pinned [2,4,1,0,2]) caught by the pre-assembly scan and fixed at source by the V-law rearrangement.
"""
if 'cs-alg-ch03-close-consumption' not in s:
    idx = s.find('\n## ')
    lines = s.split('\n')
    j = next(i for i, l in enumerate(lines) if l.startswith('## '))
    lines.insert(j, note.strip('\n') + '\n')
    src.write_text('\n'.join(lines))
    print('SOURCE_LOG: close-consumption note inserted')

det = ROOT / 'docs/project/DETAILED_LOG.md'
s = det.read_text()
block = """
## 2026-12-22 — CS RUN 69 (fire 1 of the close chain, 01:05 IST Tue fire)
- Step-0 pull: f20a498a -> 628989e1 fast-forward (ENG RUN 30's line); stale strays (147 files) stashed + reset per the run-26 precedent; tree clean.
- Bank audit: scan_cs68 found seat 3.3 off-pin (quiz [2,4,0,0,4] vs [2,4,1,0,2]) + 6 non-DLD hexes — fixed at source; ALL CLEAN x12.
- Engine word floor: 3.3 6,747 -> 7,495; 3.4 5,245 -> 7,258 (two unwired body figures wired + the crossing-arms table + the recombination ledger + the ranked distance census + the strip walk + the packing ceiling + the presort rider); final 7,423/7,306/7,495/7,258.
- Assembly: assemble_cs68.py (strip amendment; PANEL MATCH) -> ch-03.ts 277,604 chars, 16 builders; book.ts 3 of 10.
- Pre-existing ch.2 tsc bug fixed at source (cells 4-arg call); verify-cs-alg-ch02 2407/2407 re-green on the live constants.
- verify-cs-alg-ch03: 2,251/2,251 ALL GREEN. Gates: esbuild/tsc/eslint 0, pack 1058 (+4), exam 774/774, toc 4023/4023, build 0, routes 200 x6.
- Figure pass 67 -> 0 one round (funnel rebuilt + tree-ledger strip + decision-tree re-sites + delta register/Strassen/strip re-sites); the empty-death wall 3/5 agents; orchestrator-writes for seat 3.4.
- Deferred to RUN 70: VLM layer + e2e-cs68 + WORK_INVENTORY final + the close record + the next-chapter decision.
"""
if 'CS RUN 69 (fire 1 of the close chain' not in s:
    lines = s.split('\n')
    j = next(i for i, l in enumerate(lines) if l.startswith('## '))
    lines.insert(j, block.strip('\n') + '\n')
    det.write_text('\n'.join(lines))
    print('DETAILED_LOG: run block inserted')
