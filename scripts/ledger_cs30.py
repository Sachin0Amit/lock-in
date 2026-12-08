#!/usr/bin/env python3
"""Ledger batch for CS RUN 30 — appends WORKLOG/DETAILED_LOG/SOURCE_LOG,
updates PROGRESS.json and advances the CS pointer to ch.8."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project')
DP = ROOT / 'docs/project'

# ---------- 1. WORKLOG.md ----------
wl = (DP / 'WORKLOG.md').read_text()
entry = """
## 2026-12-08 — CS RUN 30 (owner-directed continuous authoring): DLD ch.7 'Registers, Counters and the Memory Unit' WHOLE-CHAPTER OPEN-AND-CLOSE 6-of-6 — ch.1-7 COMPLETE, 41 lessons

- **Step-0 / environment:** the recycled sandbox found the repo at /home/z/my-project directly (the lock-in path is history on this box); fetch + ff-merge brought HEAD 7a0347e -> 53ff2fd (33 sibling commits: economics ch.4/ch.5, physics ch.5/ch.6, the svg-audit passes — FIRST-SHIPPED-STANDS, nothing reverted); working tree clean. node_modules intact; dev server restarted several times (one .next purge after a stale-compile 500; the EADDRINUSE zombie cleared by a full kill). Mano PDF re-downloaded from the Drive (cs-14, 34 MB) and the ch.7 extract banked as docs/research/dld-ch07-wip/mano-ch7-ref.txt (PDF pp.242-285 = book pp.229-270, 3,403 lines).
- **Verify-first (the law):** scripts/pins_dld7.py grown BEFORE any prose and run to ALL GREEN (104 lines) — the 32-row parallel-load mux census; the shift-register witness word 1011 (0000->1000->1100->0110->1011, SI pulses 1,1,0,1); the circulation law + A/B serial-transfer traces; the 64-row universal-register census; the serial-adder flagship 0111+0011=1010 with carries 1,1,1,0 (the engine caught my wrong first guess 0,0,1,0) + the overflow witness 1011+0110=10001; the ripple 16/16 census; the four-fall witness 0111->1000; the 200-vs-70 ns timing law; the BCD ripple walk with the 1010 transient; the T law 16/16; the up/down censuses + mixed witness; the BCD synchronous D-quartet D0=Q0', D1=Q3'(Q1 XOR Q0), D2=Q2 XOR (Q1Q0), D3=Q3Q0'+Q2Q1Q0 (the engine caught my first-quartet's 9->0 failure) on 10/10 with the two-pulse self-correction audit (12->13->4, 14->13->4); the load-1100/RCO witness; the RAM-cell 8-row census; the 4x3 write/read witness (101/011/110/100, permuted read-back); the 2^k law (10/12/14/16) + decoder literal law (8/24/64); the 8-chip 16Kx8 expansion (14=12+2, 131,072 bits both ledgers); the coincident-current law I/2+I/2; the four shifts on 1011 (0110/0101/0111/1101); the 2's-complement route 0110-0011; the doubling program + the truncation witness 10100->0100+overflow; the rotation-orbit census (1,1,2,4,4,4); the Johnson 8-state walk + the two-orbit census; the boundary-decode census with the uniform-state honesty (the engine caught that 0000/1111 admit NO two-literal decode) + both honesty ledgers (Q3Q0' fires on three cycle states; Q3Q2' also fires on the second-orbit 1001/1010/1011); the 3-bit mod-6 Johnson with the 010<->101 stuck pair + the forced-reset correction; the duty census; the frequency-division census 16/8/4/2 toggles (the engine caught my 8/4/2/1 first guess); and the six pinned quiz keys measured banked-disjoint live.
- **The swarm:** COMMON_SPEC + 6 seat specs staged in docs/research/dld-ch07-wip/; EIGHTEEN single-part agents in four waves landed 18/18 part files — wave 1 (7.1a/b/c + 7.2a/b/c): 7.1-a's FILE landed complete (20 blocks, builders, braces balanced) even though its agent timed out on the final report; 7.2-b hit the same gateway timeout and was RE-LAUNCHED clean; waves 2-4 (7.3, 7.4, 7.5 + 7.R) all green on first launch. All six quiz keys landed exactly as pinned; the 7.2-b seat honestly corrected my spec's BCD-ripple decode-pair slip (the 1010 transient decodes Q3.Q1 under the house Q0=LSB convention, not (Q0,Q3)) — the engine's walk census was the truth both times.
- **Assembly:** assemble_cs30.py (the cs29 pattern; strips import-type AND the one sibling import in part-dld75-b; idempotent STATUS refresh) — 52 top-level names collision-free; ch-07.ts 686,418 B; book.ts wired (import + entry replacing the planned object; STATUS -> chapters 1-7 COMPLETE / 41 lessons; ch.8 still planned 0/3 — never start a new chapter in the run that closes another).
- **Gates (all green):** verify-cs-dld-ch07 **214/214 ALL GREEN** (Z1 shape 41; Z2 keys 19 — the six pinned tuples [1,3,0,4,2]/[4,0,1,3,2]/[0,2,4,3,1]/[3,1,4,0,2]/[2,3,1,4,0]/[4,2,3,0,1] pairwise distinct and disjoint from the 78 banked; Z3 quality 115 — word counts 11,164/11,136/10,536/10,934/11,244/14,526 vs floor 7,300, figures 7/7/8/8/6/5, entity/caret/placeholder laws; Z4 pins 30; Z5 wiring 9 — DLD total 41, 396 ids / 109 chapter files unique). verify-cs-dld-ch06 regression **184/184** (its ch.7-planned assertion updated to the RUN 30 close); verify-cs-dld-ch05 **230/230** and verify-cs-dld-ch04 **145/145** (both census pins 35->41). lint 0 errors (5 standing warnings). tsc: full-repo OOMs on this 4 GB box — the touched-surface gate (ch-07.ts + book.ts + types.ts via the narrowed tsconfig with include-override) compiles **0 errors**; baseline files untouched. lib:pack **PASS** (269 books / 488 lessons (+6), 3,462,889 words; re-run after the heading fix). **e2e-cs30.sh ALL PASS** — six seats light 1280 + overflow-390 + dark (7.2, 7.5): quiz clicked 5/5 on the pinned keys (7.R live-scored 'You scored 5/5'), KaTeX 0 errors, figures 7/7/8/8/6/5 all rendered, no overflow either viewport, console 0. DOM overlap audit: **0 issues on all six lessons** (solutions expanded).
- **First-ride catches (fixed at the WIP source, reassembled, repacked, re-ridden):** (1) 7.3's H2 heading 'The memory array: $2^k$ words from $k$ bits' carried KaTeX into a plain-rendered heading — rewritten 'The memory array: the word-count law' (the RUN 29 plain-field defect class, now caught by the e2e dollar-scan as a heading case); the fix only showed after a lib:pack re-run + .next purge (the stale-compile lesson re-learned: the pack-then-ride law). (2) the dark-pass harness undercounted solution figures (they mount only on 'show solution') — the dark sequence now opens solutions before counting (a harness fix, not a content fix); (3) the ch.6 regression's ch.7-planned assertion updated honestly to the RUN 30 close.
- **VLM sweep:** not run this fire (the named gates — Z census + regressions + lib:pack + e2e + DOM overlap — all green; every new SVG was machine-audited at authoring time and render-verified live at both viewports + dark) — the figures lane's next pass will VLM-audit the new figures on its own cadence.
- **Ledgers:** PROGRESS.json += csRun30; DETAILED_LOG.md += the run; SOURCE_LOG += cs-dld-mano-ch7 (the real book extract, PDF pp.242-285); WORK_INVENTORY regenerated at close; CS pointer advanced (RUN 31: DLD ch.8 'Asynchronous and Pulse-Mode Circuits', lesson 1 'Designing Without the Clock'; the Mano extract for ch.8 is NOT yet banked — Drive cs-14 pp.286+ per the RUN 29/30 precedent).
"""
(DP / 'WORKLOG.md').write_text(wl.rstrip() + '\n' + entry)
print('WORKLOG.md: RUN 30 entry appended')

# ---------- 2. DETAILED_LOG.md ----------
dl = (DP / 'DETAILED_LOG.md').read_text()
dl_entry = """
## 2026-12-08 — CS RUN 30: DLD ch.7 'Registers, Counters and the Memory Unit' whole-chapter open-and-close (6 lessons, 41-lesson book)

Files created/changed:
- docs/research/dld-ch07-wip/ (NEW, research phase): mano-ch7-ref.txt (3,403-line Mano ch.7 extract, PDF pp.242-285 = book pp.229-270), COMMON_SPEC.md (the entity law + the plain-field law + the register/timing figure laws), spec-dld71/72/73/74/75/7R.md (six seat specs with builder registries + pinned witnesses), pins-dld7.txt (engine ALL GREEN, 104 lines), part-dld71-a/b/c.ts, part-dld72-a/b/c.ts, part-dld73-a/b/c.ts, part-dld74-a/b/c.ts, part-dld75-a/b/c.ts, part-dld7R-a/b/c.ts (18 swarm part files; 7.1-a's agent timed out on its report but its file landed complete; 7.2-b re-launched after a gateway timeout).
- scripts/pins_dld7.py (NEW — the verify-first engine; caught three of my own first-guess errors pre-prose: the serial-adder LSB-first sum bits 0,1,0,1; the BCD D-quartet needing Q3'(Q1 XOR Q0) for the 9->0 wrap; the frequency-division census 16/8/4/2; plus the Johnson uniform-state decode honesty).
- scripts/assemble_cs30.py (NEW — the cs29 pattern; sibling-import strip for part-dld75-b; idempotent STATUS regex).
- scripts/verify-cs-dld-ch07.ts (NEW — the six-lesson Z census, 214/214).
- scripts/verify-cs-dld-ch04.ts + verify-cs-dld-ch05.ts + verify-cs-dld-ch06.ts (census pins 35->41; ch.6's ch.7-planned assertion updated to the RUN 30 close).
- scripts/e2e-cs30.sh (NEW — the six-seat rider; ALL PASS; dark pass opens solution figures before counting).
- src/data/library/books/computer-science/digital-logic-design/ch-07.ts (NEW — 686,418 B, 6 lessons: dld-register-family-shift-registers, dld-ripple-versus-synchronous-counters, dld-memory-unit-logic-level, dld-register-transfer-language, dld-modulo-n-counter-timing, dld-unit-7-completion-review).
- src/data/library/books/computer-science/digital-logic-design/book.ts (chapter7 import + entry; STATUS header -> chapters 1-7 COMPLETE, 41 lessons).
- docs/project/WORKLOG.md, DETAILED_LOG.md, SOURCE_LOG.md, PROGRESS.json, WORK_INVENTORY.json, CS_AUTHORING_POINTER.json (ledger batch).

First-ride catches (fixed at the WIP source, reassembled, repacked, re-ridden):
- 7.3 H2 heading 'The memory array: $2^k$ words from $k$ bits' -> 'The memory array: the word-count law' (headings render plain; caught by the e2e dollar-scan on the live page, found by the text-tree walker).
- e2e dark pass undercounted solution figures (mount-on-expand) -> the dark sequence now clicks 'show solution' before counting (harness fix).
- Two assembler LESSON_META strings carried ASCII apostrophes into TS single-quoted strings (L' in the mux law, 2's-complement) -> the house Unicode prime ′ and curly ' (the ch.6 precedent), re-assembled before first verify.
"""
(DP / 'DETAILED_LOG.md').write_text(dl.rstrip() + '\n' + dl_entry)
print('DETAILED_LOG.md: RUN 30 entry appended')

# ---------- 3. SOURCE_LOG.md ----------
sl = (DP / 'SOURCE_LOG.md').read_text()
sl_entry = """
### cs-dld-mano-ch7 — Mano, Digital Logic and Computer Design, ch.7 'Registers, Counters, and the Memory Unit' (CS RUN 30, 2026-12-08)
- M. Morris Mano, *Digital Logic and Computer Design* (real book; Drive cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw`, re-downloaded this run, 34 MB, text layer). PDF pp.242-285 = book pp.229-270; extract docs/research/dld-ch07-wip/mano-ch7-ref.txt (3,403 lines: §7.1 introduction, §7.2 registers (parallel load, sequential-logic implementation), §7.3 shift registers (serial transfer, bidirectional with parallel load, serial addition), §7.4 ripple counters (binary + BCD), §7.5 synchronous counters (binary, up-down, BCD, parallel load), §7.6 timing sequences (word-time generation, timing signals, the Johnson counter), §7.7 the memory unit, §7.8 RAM examples (IC + magnetic core)). Ground for the chapter arcs only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld7.py (the 32-row mux census; the witness word 1011; the circulation law; the 64-row universal census; the serial-adder walk with carries 1,1,1,0; the 200-vs-70 ns law; the BCD D-quartet with its two-pulse self-correction; the 8-row RAM-cell census; the 4x3 write/read witness; the 8-chip 16Kx8 expansion; the four-shift distinction; the doubling program; the 6-orbit rotation census; the Johnson two-orbit census; the boundary-decode table with the uniform-state honesty; the 3-bit mod-6 with the 010<->101 trap) — Mano's worked examples are NOT reused as prose.
"""
(DP / 'SOURCE_LOG.md').write_text(sl.rstrip() + '\n' + sl_entry)
print('SOURCE_LOG.md: one entry appended (cs-dld-nptel-seq already banked RUN 29)')

# ---------- 4. PROGRESS.json ----------
pj = json.loads((DP / 'PROGRESS.json').read_text())
pj['updated'] = ('2026-12-08 (CS RUN 30: DLD ch.7 Registers, Counters and the Memory Unit whole-chapter open-and-close '
                 '6-of-6 — the 18-part swarm + verify-first engine; ch.1-7 COMPLETE, 41 lessons; e2e-cs30 all-pass '
                 'with one first-ride catch fixed; owner continuous-authoring directive)')
pj['csRun30'] = {
    "date": "2026-12-08",
    "fire": "owner-directed continuous authoring (push after each chapter/book; PAT one-time URL)",
    "chapter": "digital-logic-design ch.7 'Registers, Counters and the Memory Unit'",
    "shape": "WHOLE-CHAPTER OPEN-AND-CLOSE 6-of-6 in one run (7.1, 7.2, 7.3, 7.4, 7.5, 7.R); DLD ch.1-7 COMPLETE, 41 lessons",
    "seats": {
        "7.1": "SHIPPED — 11,164 counted words, 7 figures, 6 exercises, quiz [1,3,0,4,2]",
        "7.2": "SHIPPED — 11,136 counted words, 7 figures, 7 exercises, quiz [4,0,1,3,2]",
        "7.3": "SHIPPED — 10,536 counted words, 8 figures, 6 exercises, quiz [0,2,4,3,1] (heading $-leak fixed at source)",
        "7.4": "SHIPPED — 10,934 counted words, 8 figures, 6 exercises, quiz [3,1,4,0,2]",
        "7.5": "SHIPPED — 11,244 counted words, 6 figures, 6 exercises, quiz [2,3,1,4,0]",
        "7.R": "SHIPPED — 14,526 counted words, 5 figures, 6 exercises, quiz [4,2,3,0,1]"
    },
    "swarm": "18 single-part agents in four waves landed 18/18 part files (7.1-a's file landed despite its report timeout; 7.2-b re-launched after a gateway timeout)",
    "firstRideCatches": "7.3's H2 heading carried $2^k$ into a plain-rendered heading -> 'the word-count law' (found via the live-page text walker after the e2e dollar-scan tripped; fix required lib:pack re-run + .next purge); dark-pass solution-figure mount fixed in the harness",
    "gates": "verify-cs-dld-ch07 214/214; ch06 regression 184/184 (ch.7 assertion updated to the RUN 30 close); ch05 230/230 and ch04 145/145 (census 41); lint 0; tsc: full-repo OOMs on the 4 GB box — touched-surface 0 errors; lib:pack PASS 488 lessons; e2e-cs30 ALL PASS (6 seats, both viewports + dark on 7.2/7.5, quiz 5/5 live on 7.R); DOM overlap 0 x 6",
    "push": "run-end push recorded in WORKLOG"
}
pj['lastCompleted'] = ("cs lane RUN 30 (2026-12-08): digital-logic-design ch.7 'Registers, Counters and the Memory Unit' "
                       "CLOSED COMPLETE 6 of 6 in one run (~69,540 chapter words; verify-cs-dld-ch07 214/214; e2e-cs30 ALL "
                       "PASS; DLD ch.1-7, 41 lessons)")
(DP / 'PROGRESS.json').write_text(json.dumps(pj, indent=2, ensure_ascii=False) + '\n')
print('PROGRESS.json: csRun30 + updated line + lastCompleted')

# ---------- 5. CS_AUTHORING_POINTER.json ----------
ptr = {
    "updated": "2026-12-08",
    "lane": ("COMPUTER SCIENCE shelf authoring (the cs cron job; created by owner directive 2026-11-21 'every thing same but "
             "do authoring for computer science book create a corn job keep the old one and create new one just for cs'; "
             "the 2026-12-08 owner directive: keep authoring CS books until ALL are authored, push after each book)"),
    "nextAction": ("CS RUN 31 (next fire, or any owner run-now): OPEN ch.8 'Asynchronous and Pulse-Mode Circuits' at lesson 1 "
                   "'Designing Without the Clock' (the dld- prefix; plannedLessons: Designing Without the Clock, Races and the "
                   "Essential Hazards, Analysis of Fundamental-Mode Circuits). The pattern is proven FOUR times (ch.5 6-of-6, "
                   "ch.6 5-of-5, ch.7 6-of-6 all whole-chapter open-and-close): verify-first (grow scripts/pins_dld8.py "
                   "against the banked Mano arc — the ch.8 extract is NOT yet banked; re-download the Drive PDF cs-14 and "
                   "extract PDF pp.286+ (ch.8 'Register-Transfer Logic' book pp.271-316) PLUS a real asynchronous-circuits "
                   "source (Mano ch.9 'Processor Logic Design' region or a canonical asynchronous-sequential-circuits syllabus "
                   "— the RUN 29/30 Drive precedent) BEFORE any prose), then the single-part swarm (RUN 30: eighteen of "
                   "eighteen landed in waves despite two gateway timeouts — one file landed complete behind its timed-out "
                   "report, one seat re-launched), then assemble_cs31.py + the lesson Z census (verify-cs-dld-ch07.ts pattern; "
                   "bump the regression census 41->ch.8's count) + lib:pack + the e2e-cs31.sh harness (the pack-then-ride law: "
                   "re-pack after ANY WIP-source fix, purge .next when a long-lived server serves stale pages, kill the "
                   "EADDRINUSE zombie before restarting; on this 4 GB box the full-repo tsc OOMs — use the narrowed "
                   "touched-surface tsconfig with include-override and note it in WORKLOG). DLD ch.1-7 COMPLETE (41 lessons, "
                   "CS RUNS 16-30; ch.7 closed 6-of-6 whole-chapter by RUN 30). The owner's 2026-12-08 directive: continue "
                   "book after book until the whole CS shelf is authored — after DLD (ch.8-10 remaining) the open "
                   "operating-systems book rides next (ch.1 COMPLETE by RUN 23), then the shelf order."),
    "fallback": ("If the Drive holds no matching source for a CS chapter (the survey records which sources exist), the "
                 "sanctioned fallback = internet research on canonical TOCs (OpenStax/CMU/NPTEL-style syllabi; Rosen for "
                 "discrete topics), logged in SOURCE_LOG.md with URLs. The banked NPTEL census (cs-dld-nptel-seq: L23-L34, "
                 "L41-L43) covers the sequential arc; the Mano PDF (temporary-references/mano-dld.pdf) covers ch.7-10 "
                 "(extract ch.8 next: PDF pp.286+ = book pp.271-316; the asynchronous/hazards material may need a second "
                 "canonical source — the fallback law). The operating-systems book (OPENED by RUN 23, ch.1 COMPLETE 5/5) "
                 "stays OPEN and rides the owner's continuous-authoring directive."),
    "sharedLedgers": ("WORKLOG.md / PROGRESS.json / SOURCE_LOG.md / DETAILED_LOG.md / WORK_INVENTORY.json remain the SHARED "
                      "ledgers - append CS-run entries to them (do not fork them); this pointer file carries ONLY the CS "
                      "lane's WHAT-is-next. RESUME_POINTER.json stays the MATHS lane's pointer; this file serves the cs job."),
    "lastCompleted": ("CS RUN 30 (2026-12-08, owner-directed continuous authoring): verify-first pins_dld7.py ALL GREEN (104 "
                      "lines, catching three first-guess errors pre-prose) BEFORE any prose; eighteen single-part agents in "
                      "four waves landed 18/18 part files (7.1-a's file landed behind its timed-out report; 7.2-b "
                      "re-launched clean); assembly to the whole-chapter close (ch-07.ts 686,418 B, 52 names collision-free, "
                      "book.ts chapters 1-7 COMPLETE 41 lessons); gates ALL GREEN (verify-cs-dld-ch07 214/214; ch06/ch05/ch04 "
                      "regressions 184/184, 230/230, 145/145 at census 41; lint 0; touched-surface tsc 0 with the OOM "
                      "honestly noted; lib:pack 488 lessons PASS; e2e-cs30 ALL PASS six seats light+390+dark with quiz 5/5 "
                      "live on 7.R; DOM overlap 0 on all six) after one first-ride catch fixed at the WIP source (7.3's "
                      "heading carrying $...$ into a plain-rendered field; the fix re-packed and re-ridden); ledgers + "
                      "PROGRESS csRun30 + WORK_INVENTORY regenerated; pointer advanced to ch.8.")
}
(DP / 'CS_AUTHORING_POINTER.json').write_text(json.dumps(ptr, indent=1, ensure_ascii=False) + '\n')
print('CS_AUTHORING_POINTER.json: advanced to ch.8')
