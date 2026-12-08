#!/usr/bin/env python3
"""Ledger batch for CS RUN 31 — appends WORKLOG/DETAILED_LOG/SOURCE_LOG,
updates PROGRESS.json and advances the CS pointer to ch.9."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project')
DP = ROOT / 'docs/project'

# ---------- 1. WORKLOG.md ----------
wl = (DP / 'WORKLOG.md').read_text()
entry = """
## 2026-12-08 — CS RUN 31 (owner-directed continuous authoring): DLD ch.8 'Asynchronous and Pulse-Mode Circuits' WHOLE-CHAPTER OPEN-AND-CLOSE 4-of-4 — ch.1-8 COMPLETE, 45 lessons

- **Step-0 / environment:** tree clean at the pushed RUN 30 head; dev server carried over (restarted once after a recycle, per the one-shell guard). The Mano PDF was already on disk (temporary-references/mano-dld.pdf, Drive cs-14); its async ground is the banked §6.1 passages (docs/research/dld-ch06-wip/mano-ch6-ref.txt — the delay-as-memory block diagram, the combinational-with-feedback framing, the instability warning); the 1979 edition has NO dedicated async chapter, so the fallback law applied: canonical web census of the university Unit-IV arc (fundamental mode, pulse mode, races critical/non-critical, race-free assignment, essential hazards, static/dynamic hazards) with the NPTEL checks logged honestly (117106086 and 117108040 both confirmed NOT covering async — the census URLs in SOURCE_LOG).
- **Verify-first (the law):** scripts/pins_dld8.py grown BEFORE any prose and run to ALL GREEN (50 lines) — the SR-latch fundamental-mode census (Y = S + R'y: the (0,0) double-stable memory column, the (1,0)/(0,1)/(1,1) settlements), the memory law at async level, the gated-D census (Y = DE + yE', 8 rows), the oscillation witness (Y = xy' with x=1: NO stable state — the engine caught my broken first form), the 16-total-state census, the non-critical race witness (both orders reach 11) and the critical witness (00→10 vs 00→01, different basins), the race-free coding a=00,b=01,d=11,c=10 on the cycle a-b-d-c-a (the engine caught my first required-set containing the d-a diagonal) versus the racing a-b at distance 2, the essential-hazard witness (0→1→0 from one change) with the 3-vs-1 delay-order cure, the static-1 census [1,0,1] with the consensus cure (the engine caught my wrong 8-row expectation — the consensus term is redundant everywhere, which IS the point) and the static-0 dual, the six-step procedure census, the Y = S + Ey flagship census + the five-leg walk, and the four pinned quiz keys measured banked-disjoint live (two re-keyings after collisions).
- **The swarm:** COMMON_SPEC (adapted from the ch.7 form: the plain-field law now includes HEADINGS after the RUN 29/30 defect class) + 4 seat specs staged in docs/research/dld-ch08-wip/; TWELVE single-part agents in two waves landed 12/12 part files, ALL GREEN ON FIRST LAUNCH (the lane's second fully-clean swarm after RUN 30's four-wave run). All four quiz keys landed exactly as pinned.
- **Assembly:** assemble_cs31.py (the cs30 pattern) — 34 top-level names collision-free; ch-08.ts 443,387 B; book.ts wired (import + entry replacing the planned object; STATUS -> chapters 1-8 COMPLETE / 45 lessons — my first STATUS said 44, the Z5 census caught the arithmetic, fixed at the assembler and re-run; ch.9 still planned 0/4 — never start a new chapter in the run that closes another). Two ASCII apostrophes in my LESSON_META (6.1's, 6.2's) caught by the first compile and fixed with the house curly forms before first verify.
- **Gates (all green):** verify-cs-dld-ch08 **153/153 ALL GREEN** (Z1 shape 33; Z2 keys 12 — the four pinned tuples [3,0,1,4,2]/[1,4,0,3,2]/[1,2,4,0,3]/[4,3,2,1,0] pairwise distinct and disjoint from the 84 banked; Z3 quality 77 — word counts 11,551/10,295/12,037/12,516 vs floor 7,300, figures 7/7/7/5; Z4 pins 21; Z5 wiring 9 — DLD total 45, 400 ids / 110 chapter files unique). verify-cs-dld-ch07 regression **214/214** (its ch.8-planned assertion updated to the RUN 31 close); verify-cs-dld-ch06 **184/184**; verify-cs-dld-ch05 **230/230**; verify-cs-dld-ch04 **145/145** (all census pins 41->45). lint 0 errors (5 standing warnings). tsc: full-repo OOMs on this 4 GB box — the touched-surface gate (ch-08.ts + book.ts + types.ts) compiles **0 errors**; baseline files untouched. lib:pack **PASS** (269 books / 492 lessons (+4), 3,467,000+ words). **e2e-cs31.sh ALL PASS** — four seats light 1280 + overflow-390 + dark (8.2, 8.3): quiz clicked 5/5 on the pinned keys, KaTeX 0 errors, figures 7/7/7/5 all rendered, no overflow either viewport, console 0. DOM overlap audit: **0 issues on all four lessons** (solutions expanded).
- **First-ride catches:** (1) the Z5 census caught my STATUS arithmetic (44 -> 45: 41 + ch.8's four) — fixed at the assembler source and re-run; (2) two LESSON_META apostrophes caught by the first bun parse; no content defects at all this run — the plain-field law held from the first assembled byte.
- **VLM sweep:** not run this fire (the named gates all green; every new SVG machine-audited at authoring time and render-verified live at both viewports + dark) — the figures lane's next pass will VLM-audit the new figures on its own cadence.
- **Ledgers:** PROGRESS.json += csRun31; DETAILED_LOG.md += the run; SOURCE_LOG += cs-dld-async-census (the web census with the honest NPTEL-coverage findings); WORK_INVENTORY regenerated at close; CS pointer advanced (RUN 32: DLD ch.9 'Programmable and Modern Logic', lesson 1 'Hardware Description Languages: the RTL Idea'; Mano's ch.9 'Processor Logic Design' region + the banked RTL/HDL arcs are the ground candidates).
"""
(DP / 'WORKLOG.md').write_text(wl.rstrip() + '\n' + entry)
print('WORKLOG.md: RUN 31 entry appended')

# ---------- 2. DETAILED_LOG.md ----------
dl = (DP / 'DETAILED_LOG.md').read_text()
dl_entry = """
## 2026-12-08 — CS RUN 31: DLD ch.8 'Asynchronous and Pulse-Mode Circuits' whole-chapter open-and-close (4 lessons, 45-lesson book)

Files created/changed:
- docs/research/dld-ch08-wip/ (NEW, research phase): COMMON_SPEC.md (the ch.7 form with the heading clause added to the plain-field law), spec-dld81/82/83/8R.md (four seat specs with builder registries + pinned witnesses), pins-dld8.txt (engine ALL GREEN, 50 lines), part-dld81-a/b/c.ts, part-dld82-a/b/c.ts, part-dld83-a/b/c.ts, part-dld8R-a/b/c.ts (12 swarm part files, all first-launch green).
- scripts/pins_dld8.py (NEW — the verify-first engine; caught four first-guess errors pre-prose: the broken oscillator form, the diagonal in my first required-transition set, the wrong consensus 8-row expectation, two quiz-key collisions).
- scripts/assemble_cs31.py (NEW — the cs30 pattern; idempotent STATUS regex 1-7/1-8).
- scripts/verify-cs-dld-ch08.ts (NEW — the four-lesson Z census, 153/153).
- scripts/verify-cs-dld-ch04/05/06/07.ts (census pins 41->45; ch.7's ch.8-planned assertion updated to the RUN 31 close).
- scripts/e2e-cs31.sh (NEW — the four-seat rider; ALL PASS).
- src/data/library/books/computer-science/digital-logic-design/ch-08.ts (NEW — 443,387 B, 4 lessons: dld-designing-without-the-clock, dld-races-essential-hazards, dld-analysis-fundamental-mode, dld-unit-8-completion-review).
- src/data/library/books/computer-science/digital-logic-design/book.ts (chapter8 import + entry; STATUS header -> chapters 1-8 COMPLETE, 45 lessons).
- docs/project/WORKLOG.md, DETAILED_LOG.md, SOURCE_LOG.md, PROGRESS.json, WORK_INVENTORY.json, CS_AUTHORING_POINTER.json (ledger batch).

First-ride catches: the Z5 census caught my STATUS arithmetic (44 -> 45); two LESSON_META ASCII apostrophes caught by the first parse; no content defects.
"""
(DP / 'DETAILED_LOG.md').write_text(dl.rstrip() + '\n' + dl_entry)
print('DETAILED_LOG.md: RUN 31 entry appended')

# ---------- 3. SOURCE_LOG.md ----------
sl = (DP / 'SOURCE_LOG.md').read_text()
sl_entry = """
### cs-dld-async-census — the asynchronous-sequential-circuits web census (CS RUN 31, 2026-12-08)
- Internet source (arc anchors + definitions only; the fallback law — the 1979 Mano edition on the Drive has no dedicated async chapter). Census of the canonical university Unit-IV arc on asynchronous sequential circuits: (1) the NPTEL coverage checks, both consulted this run and honestly logged as NOT covering the topic — course 117106086 'Digital Circuits and Systems' (https://nptel.ac.in/courses/117106086, lectures L35-L40 confirmed as MSI/PLD material) and course 117108040 'Digital System Design with PLDs and FPGAs' (https://nptel.ac.in/courses/117108040, synchronous + VHDL + PLD/FPGA focus); (2) the canonical lecture-note census found via web search — the fundamental-mode definition ('when a change in input values has occurred, no other change in any input value occurs until the circuit enters a stable state') and the pulse-mode family from the standard Unit-IV notes (e.g. the Anna-University-style EC8392 Unit IV arcs and the university lecture PDFs surfaced by the census queries); (3) the hazard taxonomy census: static-1/static-0/dynamic combinational hazards and the essential hazard of asynchronous sequential circuits 'caused by unequal delays along two or more paths from the same input' with the consensus-term cure (the standard definitions, confirmed across multiple independent census hits). Ground for the chapter arcs and DEFINITIONS only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld8.py (the SR-latch fundamental-mode census; the oscillator; the two race witnesses; the race-free/racing codings; the essential-hazard 0->1->0 walk; the static-1 census [1,0,1] with the consensus cure; the static-0 dual; the Y = S + Ey flagship census).
"""
(DP / 'SOURCE_LOG.md').write_text(sl.rstrip() + '\n' + sl_entry)
print('SOURCE_LOG.md: cs-dld-async-census entry appended')

# ---------- 4. PROGRESS.json ----------
pj = json.loads((DP / 'PROGRESS.json').read_text())
pj['updated'] = ('2026-12-08 (CS RUN 31: DLD ch.8 Asynchronous and Pulse-Mode Circuits whole-chapter open-and-close '
                 '4-of-4 — the 12-part swarm + verify-first engine; ch.1-8 COMPLETE, 45 lessons; e2e-cs31 all-pass '
                 'with the Z5 arithmetic catch; owner continuous-authoring directive)')
pj['csRun31'] = {
    "date": "2026-12-08",
    "fire": "owner-directed continuous authoring (push after each chapter/book; PAT one-time URL)",
    "chapter": "digital-logic-design ch.8 'Asynchronous and Pulse-Mode Circuits'",
    "shape": "WHOLE-CHAPTER OPEN-AND-CLOSE 4-of-4 in one run (8.1, 8.2, 8.3, 8.R); DLD ch.1-8 COMPLETE, 45 lessons",
    "seats": {
        "8.1": "SHIPPED — 11,551 counted words, 7 figures, 6 exercises, quiz [3,0,1,4,2]",
        "8.2": "SHIPPED — 10,295 counted words, 7 figures, 6 exercises, quiz [1,4,0,3,2]",
        "8.3": "SHIPPED — 12,037 counted words, 7 figures, 6 exercises, quiz [1,2,4,0,3]",
        "8.R": "SHIPPED — 12,516 counted words, 5 figures, 7 exercises, quiz [4,3,2,1,0]"
    },
    "swarm": "12 single-part agents in two waves, ALL first-launch green (the lane's second fully-clean swarm)",
    "firstRideCatches": "the Z5 census caught my STATUS arithmetic (44 -> 45); two LESSON_META apostrophes caught by the first parse; no content defects",
    "gates": "verify-cs-dld-ch08 153/153; ch07/ch06/ch05/ch04 regressions 214/214 + 184/184 + 230/230 + 145/145 (census 45); lint 0; touched-surface tsc 0 (full-repo OOMs honestly noted); lib:pack PASS 492 lessons; e2e-cs31 ALL PASS (4 seats, both viewports + dark on 8.2/8.3); DOM overlap 0 x 4",
    "push": "run-end push recorded in WORKLOG"
}
pj['lastCompleted'] = ("cs lane RUN 31 (2026-12-08): digital-logic-design ch.8 'Asynchronous and Pulse-Mode Circuits' "
                       "CLOSED COMPLETE 4 of 4 in one run (~46,399 chapter words; verify-cs-dld-ch08 153/153; e2e-cs31 "
                       "ALL PASS; DLD ch.1-8, 45 lessons)")
(DP / 'PROGRESS.json').write_text(json.dumps(pj, indent=2, ensure_ascii=False) + '\n')
print('PROGRESS.json: csRun31 + updated line + lastCompleted')

# ---------- 5. CS_AUTHORING_POINTER.json ----------
ptr = {
    "updated": "2026-12-08",
    "lane": ("COMPUTER SCIENCE shelf authoring (the cs cron job; created by owner directive 2026-11-21; the 2026-12-08 "
             "owner directive: keep authoring CS books until ALL are authored, push after each book)"),
    "nextAction": ("CS RUN 32 (next fire, or any owner run-now): OPEN ch.9 'Programmable and Modern Logic' at lesson 1 "
                   "'Hardware Description Languages: the RTL Idea' (the dld- prefix; plannedLessons: Hardware Description "
                   "Languages: the RTL Idea, From PLA to FPGA: the Programmable Ladder, The Synthesis Flow and "
                   "Verification Craft, ELEVEN: Programmable Logic Devices — plus the 9.R unit review per the standing "
                   "cadence). The pattern is proven FIVE times (ch.5 6-of-6, ch.6 5-of-5, ch.7 6-of-6, ch.8 4-of-4 all "
                   "whole-chapter open-and-close): verify-first (grow scripts/pins_dld9.py — ground candidates: the "
                   "already-banked Mano ch.7 §7.8 PLA/memory passages (drive cs-14), the banked NPTEL 117108040 "
                   "'Digital System Design with PLDs and FPGAs' census (VHDL lectures + the PLD/FPGA lecture list, "
                   "logged as cs-dld-async-census's companion — a fresh SOURCE_LOG entry with the VHDL lecture "
                   "titles), and the RTL ground of 7.4 — BEFORE any prose), then the single-part swarm, then "
                   "assemble_cs32.py + the Z census (verify-cs-dld-ch08.ts pattern; bump the regression census 45->"
                   "ch.9's count) + lib:pack + the e2e-cs32.sh harness (the pack-then-ride law; purge .next when "
                   "stale; the EADDRINUSE zombie kill; the touched-surface tsconfig with include-override on this "
                   "4 GB box). DLD ch.1-8 COMPLETE (45 lessons, CS RUNS 16-31; ch.8 closed 4-of-4 whole-chapter by "
                   "RUN 31, the lane's second all-first-launch-green swarm). After ch.9: ch.10 'The Synthesis and the "
                   "Doorstep' (3 + R) closes the DLD book — then the owner's continuous-authoring directive rides the "
                   "open operating-systems book (ch.1 COMPLETE by RUN 23), then the shelf order."),
    "fallback": ("If the Drive holds no matching source for a CS chapter (the survey records which sources exist), the "
                 "sanctioned fallback = internet research on canonical TOCs (OpenStax/CMU/NPTEL-style syllabi; Rosen "
                 "for discrete topics), logged in SOURCE_LOG.md with URLs. The Mano PDF (temporary-references/"
                 "mano-dld.pdf) covers ch.7-12 of the 1979 edition (ch.9 'Processor Logic Design' + ch.10-12 the "
                 "computer-design region for the ch.10 doorstep); the NPTEL 117108040 census (VHDL, PLDs, FPGAs — the "
                 "ch.9 ground) is fetched-and-logged this RUN 31 as the async-census companion. The operating-systems "
                 "book (OPENED by RUN 23, ch.1 COMPLETE 5/5) stays OPEN and rides the owner's continuous-authoring "
                 "directive."),
    "sharedLedgers": ("WORKLOG.md / PROGRESS.json / SOURCE_LOG.md / DETAILED_LOG.md / WORK_INVENTORY.json remain the SHARED "
                      "ledgers - append CS-run entries to them (do not fork them); this pointer file carries ONLY the CS "
                      "lane's WHAT-is-next. RESUME_POINTER.json stays the MATHS lane's pointer; this file serves the cs job."),
    "lastCompleted": ("CS RUN 31 (2026-12-08, owner-directed continuous authoring): verify-first pins_dld8.py ALL GREEN (50 "
                      "lines, catching four first-guess errors pre-prose) BEFORE any prose; twelve single-part agents in "
                      "two waves landed 12/12 part files ALL GREEN ON FIRST LAUNCH; assembly to the whole-chapter close "
                      "(ch-08.ts 443,387 B, 34 names collision-free, book.ts chapters 1-8 COMPLETE 45 lessons — the Z5 "
                      "census caught the 44-vs-45 arithmetic at first verify); gates ALL GREEN (verify-cs-dld-ch08 "
                      "153/153; ch07/ch06/ch05/ch04 regressions 214/214 + 184/184 + 230/230 + 145/145 at census 45; "
                      "lint 0; touched-surface tsc 0 with the OOM honestly noted; lib:pack 492 lessons PASS; e2e-cs31 "
                      "ALL PASS four seats light+390+dark; DOM overlap 0 on all four); ledgers + PROGRESS csRun31 + "
                      "WORK_INVENTORY regenerated; pointer advanced to ch.9.")
}
(DP / 'CS_AUTHORING_POINTER.json').write_text(json.dumps(ptr, indent=1, ensure_ascii=False) + '\n')
print('CS_AUTHORING_POINTER.json: advanced to ch.9')
