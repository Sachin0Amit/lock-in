#!/usr/bin/env python3
"""update_ledgers_run37.py — ENG RUN 37 ledger updates (append-only, NEVER-FORK).

Updates: docs/project/PROGRESS.json (+engRun37 adjacent to engRun36),
WORKLOG.md + docs/project/WORKLOG.md (+the RUN 37 record),
DETAILED_LOG.md + docs/project/DETAILED_LOG.md (+the record),
SOURCE_LOG.md + docs/project/SOURCE_LOG.md (+the provenance note),
docs/project/ENG_AUTHORING_POINTER.json (-> RUN 38, tm ch.2 ground + the
deferred riders).
WORK_INVENTORY regenerated separately via bun scripts/build_work_inventory.ts.
"""
import json

ROOT = "/home/z/my-project/lock-in"

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

RUN_RECORD = """## 2026-12-24 — ENG RUN 37 (the 01:35 IST fire, job 551676, trace cron-agent-loop-202612240405) — THEORY-OF-MACHINES ch.1 'Mechanisms and Inversion' CLOSED COMPLETE 4 of 4 (28,125 counted words: 7,002/6,025/7,263/7,835) — the THIRD engineering book OPENS (4 lessons seated, ch.2-10 planned)

- **STEP-0 PULL:** anonymous fetch + ff-merge clean to aa947d5d (ENG RUN 36's push record). MID-RUN SANDBOX RECYCLE: after the first read pass the tree rolled back to abecc725 erasing the pulled state (the HSS RUN 12 recycle class, the EIGHTH on record) — re-fetched + re-merged to aa947d5d, nothing novel lost, the run re-based on the fetched pointer.
- **THE DEGRADED-GATEWAY WAVE (3 agents dead empty, the salvage ridden):** the two-seat relaunch wave (tom101+tom102, STAGED-SEATS specs, sonnet tier) returned BOTH EMPTY (zero disk writes — the RUN 36 class again); the sanctioned SOLO relaunch of tom101 also died empty; the RUN 33 som901 fallback engaged — the ORCHESTRATOR STAGED WRITE: both seats authored directly by the orchestrator in multiple always-parse operations (skeleton + helpers + figures first, then prose, then exercises + quiz), completed to the FULL floors (no skeleton-only bank).
- **THE PLAN DRIFT CAUGHT AND RE-SEATED (the run's honesty headline):** reading the banked engine before prose exposed that pin_check_tm1.py's grashof_class carried the CLASSIC s-opposite-l inversion table (fix the longest -> double rocker) onto the carried register where the shortest (crank 60) is ADJACENT to the longest (ground 150) — where fixing 150 IS the carried crank-rocker itself (the register's own pinned name); the engine's two C2 family witnesses asserted the mislabels, self-consistent, hence 72/72 green in RUN 36. grashof_class patched to the ADJACENCY law (fix s -> double crank; s adjacent -> crank-rocker; s opposite -> double rocker), the two affected witnesses re-seated (ground(150) -> crank rocker; rocker(100) -> double rocker), engine re-run 72/72 ALL GREEN; TM_CH01_MASTER_PLAN.md + spec-tom102.md patched to the engine per the patched-to-engine law. Nothing shipped carried the mislabels (tom103/tom104 never mention the four-bar census).
- **THE TWO NEW SEATS (orchestrator-authored, the banked specs + pinned ledgers):** tom101 'Kinematic Pairs and Chains' — 7,002 counted words, key [1,3,4,1,0] EXACT, 6 body figures (vocabulary ladder, three constrained motions, lower/higher contact, chain test four-vs-five loop, Kutzbach census ladder, chain->mechanism->machine with the inversion exit) + 2 solution figures (joint-census ends/2, the three-triad mobility ladder), exercises 3/3/2/2/1/1 all worked, explains >= 405; tom102 'The Four-Bar Family and Grashof's Law' — 6,025 counted words (floor 6,000, enriched +4 paras +terms +table +list after the first census read 4,902), key [4,3,2,3,1] EXACT, 6 body figures (the carried four-bar TO SCALE, the Grashof strip 210<=220 margin 10, the inversion 4-panel on the corrected adjacency law, the beam-engine/coupling-rod/Watt-indicator roles, the two transmission stations drawn to scale with the honest FAIL 34.8316992° < 40°, the non-Grashof cousin 260 > 250) + 2 solution figures (the 75/160/110/130 Grashof deck, the mu_min supplement construction), exercises 3/3/2/2/1/1 all worked with NEW registers (d=140 redesign PASS 41.4096221°, beam-engine 240/60/160/180 PASS 56.2510114°, pedal pump 70/200/140/180 PASS 45.8588345°) — every new number code-verified at double precision before quoting.
- **THE CLOSE CHAIN:** assemble_tm1.py (the asm9 pattern, new) — ch-01.ts built 286,769 bytes byte-pass-through from the four wip parts (the WIP import strip + the registry ch.1 slug/title/summary verbatim from book.ts's planned object); the job-2 census re-printed 7,002/6,025/7,263/7,835 = 28,125 counted words (byte-pass-through proven); book.ts ch.1 planned object swapped for the chapter1 import (status complete, plannedLessons [], lessons seated 1.1->1.2->1.3->1.4), the STATUS comment refreshed to the 1/10 census and THE BOOK-STATUS FLIP 'planned' -> 'in-progress' (the book OPENS).
- **ONE AT-SOURCE REPAIR:** tomAF2's footstep-bearing panel passed 'none' into tomAPoly's color slot (the fill/width order swapped) — scoped tsc caught it TS2345; fixed at the wip source (pts, ink, 2.2, 'none'), re-assembled byte-pass-through, re-gated.
- **verify-tm-ch01.ts (new, the verify-sm-ch09 pattern): 62 PASS / 0 FAIL** — the pin engine subprocess (72/72), per-seat word floors, keys = the probed contract, quiz 5x5 + explains >= 60, exercise censuses 3/3/2/2/1/1 x4, figure floors 6+2/2/2/5, aria-labels complete, prereq chain resolved, id uniqueness, the caret law 0 outside $..$, the DLD palette zero strays per seat, the chapter1 export + book.ts seating + status integration.
- **GATES:** scoped tsc (tsconfig.tm-ch01.json, the sm-ch09 pattern) CLEAN exit 0; scoped eslint CLEAN; lib:pack 1095 lessons = 1091 + 4 tom, pack verify PASS (269 books, 2172 chapters, pack v130, 8,425,828 words); BUILD EXIT 0 under the PACK LAW (Compiled successfully 49 s, 31/31 static pages, BUILD_ID present).
- **DEFERRALS to ENG RUN 38 (DEBT-FIRST, the honest cap call — ~20 min left at the gates' return):** the prod-standalone route check, the e2e-tm1.sh + e2e-tm1-lesson.page.js pair (the e2e-sm9 pattern), and the amendment-16 SVG live audit (audit-svg-overlaps.page.js over the chapter's 30 figures) ride the next fire BEFORE the ch.2 ground opens.
- **LEDGERS:** PROGRESS engRun37; both WORKLOGs + both DETAILED_LOGs appended (this record); SOURCE_LOG carries the provenance note (no NEW downloads this fire — the chapter's ground stands on RUN 36's banked scan, key eng-tm-ch01-ground); WORK_INVENTORY regenerated; the pointer -> ENG RUN 38.
- **NO-TOKEN LAW:** the PAT lived only inside the single-use HTTPS push URLs (never written to any file, config, log, message or commit, never echoed; push output credential-masked).
"""

PROV_NOTE = """## 2026-12-24 — ENG RUN 37 provenance note — no NEW downloads this fire: theory-of-machines ch.1's four seats stand on the RUN 36 banked ground (SOURCE_LOG key eng-tm-ch01-ground: the real book Khurmi & Gupta Theory of Machines ch.5 'Simple Mechanisms' read to our paraphrase; NPTEL IIT KGP 112105268; the CGK criterion page; GATE 2026 ME Section 2 x4; refs/REFERENCE_EXTRACT.md). The RUN 37 additions — the inversion-family ADJACENCY correction and the three new exercise registers (d 140 redesign, beam-engine 240/60/160/180, pedal pump 70/200/140/180) — were engine/code-verified at double precision locally (the grashof_class patch + the transmission reads re-computed); no external source was fetched, none needed.
"""


def append(path, text):
    s = READ(path)
    if "ENG RUN 37 (the 01:35 IST fire" in s:
        print(f"  {path}: RUN 37 record already present (idempotent)")
        return
    WRITE(path, s.rstrip() + "\n\n" + text)
    print(f"  {path}: appended")


def prov_append(path):
    s = READ(path)
    if "ENG RUN 37 provenance note" in s:
        print(f"  {path}: provenance note already present (idempotent)")
        return
    WRITE(path, s.rstrip() + "\n\n" + PROV_NOTE)
    print(f"  {path}: provenance appended")


# 1. PROGRESS.json
p = json.load(open(f"{ROOT}/docs/project/PROGRESS.json"))
p["engRun37"] = {
    "run": 37,
    "date": "2026-12-24",
    "fire": "01:35 IST, job 551676, trace cron-agent-loop-202612240405",
    "chapter": "theory-of-machines ch.1 'Mechanisms and Inversion' CLOSED COMPLETE 4 of 4",
    "seats": "tom101 7,002 w key [1,3,4,1,0] / tom102 6,025 w key [4,3,2,3,1] / tom103 7,263 w key [2,4,2,1,3] / tom104 7,835 w key [2,3,0,4,3] = 28,125 counted words",
    "gates": "verify-tm-ch01 62/62, pin engine 72/72 (the adjacency correction re-seated), scoped tsc exit 0, scoped eslint clean, lib:pack 1095 verify PASS (pack v130), build EXIT 0",
    "book": "theory-of-machines flips 'planned' -> 'in-progress' (1 of 10 chapters complete, the THIRD engineering book opens)",
    "deferrals": "prod routes + e2e-tm1 pair + the amendment-16 SVG live audit ride ENG RUN 38 DEBT-FIRST",
    "salvage": "the degraded-gateway wave (3 agents dead empty) -> the RUN 33 som901 orchestrator staged write, both new seats authored directly to the full floors",
},
with open(f"{ROOT}/docs/project/PROGRESS.json", "w") as f:
    json.dump(p, f, indent=2, ensure_ascii=False)
print("  PROGRESS.json: engRun37 added")

# 2-5. the four append-only ledgers + pointer
append(f"{ROOT}/WORKLOG.md", RUN_RECORD)
append(f"{ROOT}/docs/project/WORKLOG.md", RUN_RECORD)
append(f"{ROOT}/DETAILED_LOG.md", RUN_RECORD)
append(f"{ROOT}/docs/project/DETAILED_LOG.md", RUN_RECORD)
prov_append(f"{ROOT}/SOURCE_LOG.md")
prov_append(f"{ROOT}/docs/project/SOURCE_LOG.md")

# 6. the pointer -> ENG RUN 38
PTR = f"{ROOT}/docs/project/ENG_AUTHORING_POINTER.json"
ptr = json.load(open(PTR))
ptr["updated"] = "2026-12-24 (ENG RUN 37, the 01:35 IST fire — theory-of-machines ch.1 'Mechanisms and Inversion' CLOSED COMPLETE 4 of 4: the registry's THIRD engineering book OPENS. The degraded-gateway wave killed 3 agents empty; the RUN 33 som901 orchestrator staged write authored tom101 (7,002 w, key [1,3,4,1,0]) + tom102 (6,025 w, key [4,3,2,3,1]) to the full floors on the banked specs. THE PLAN DRIFT CAUGHT: the engine's grashof_class carried the classic s-opposite-l table onto the carried register (crank 60 ADJACENT to ground 150) — patched to the adjacency law, 72/72 GREEN re-run, plan+spec patched to the engine. assemble_tm1 byte-pass-through ch-01.ts 286,769 B + the book.ts swap + the STATUS 1/10 refresh + THE BOOK FLIP 'planned' -> 'in-progress'; verify-tm-ch01 62/62, scoped tsc + eslint clean, lib:pack 1095 verify PASS (pack v130), build EXIT 0)"
ptr["nextAction"] = "ENG RUN 38 (the next honored :35 IST fire on hours 1/7/13/19): (1) DEBT-FIRST RIDERS — the three deferred gates on the CLOSED chapter, in order: the prod-standalone route check (the tm book + the four lesson routes 200), the e2e-tm1.sh + e2e-tm1-lesson.page.js pair (the e2e-sm9 pattern: 4 lessons x desktop-1280/mobile-390/dark, quiz 5/5 LIVE on the seated keys, svgAll >= 30, no overflow, console 0, RUN TWICE), and the amendment-16 SVG live audit (agent-browser + audit-svg-overlaps.page.js over the chapter's 30 figures: 6 body + 2/2/2/5 solution; fix any finding at the wip source and re-assemble byte-pass-through). (2) Then the verify-first ground for theory-of-machines ch.2 'Velocity Analysis' (the registry roster VERBATIM from book.ts's planned ch.2 object — 3 seats: 'The Instantaneous-Centre Method', 'Velocity Images and Worked Mechanisms', 'Turbo Machinery — Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And'; the registry's planned ch.2 carries THREE lessons): REFERENCE-SCAN-FIRST (books AND internet both, >= 2 independent sources, >= 1 real book — the Khurmi working copy law: delete at unit completion), pin engine scripts/pin_check_tm2.py with every witness double-precision BEFORE prose, probe_tm2_keys.py FREE keys vs the FRESH LIVE census (the RUN 31 LIVE-grown law), TM_CH02_MASTER_PLAN.md banked + pushed BEFORE any prose (the bank-first law), then the whole-chapter swarm (one agent per lesson). LAWS unchanged: the 35-minute law, two-roads honesty, caret law, SVG-text escaping, amendment-16, study-never-reproduce, never touch the sibling lanes' files, FIRST-SHIPPED-STANDS, push at run end."
ptr["fallback"] = "If the ch.2 ground cannot bank inside the cap: ship the riders complete + the honest deferral, keep ch.2 OPEN with its planned lessons listed, end clean — a banked ground beats rushed prose. If an authoring agent dies empty: the RUN 37 orchestrator staged-write precedent stands (author directly to the full floors on the banked spec, staged always-parse writes). The Engineering shelf: engineering-mechanics COMPLETE; strength-of-materials COMPLETE (33 lessons); theory-of-machines ch.1 COMPLETE (4 lessons, 28,125 words) + the three deferred riders; then ch.2 ground, then machine-design, thermodynamics, ... one book at a time."
ptr["lastCompleted"] = "ENG RUN 37 (2026-12-24, the 01:35 IST fire, job 551676, trace cron-agent-loop-202612240405): theory-of-machines ch.1 'Mechanisms and Inversion' CLOSED COMPLETE 4 of 4 (28,125 counted words: 7,002/6,025/7,263/7,835) — the THIRD engineering book opens (book flips 'planned' -> 'in-progress', 1 of 10 chapters). The degraded-gateway wave killed 3 agents empty (the two-seat wave + one solo relaunch, zero disk writes); the RUN 33 som901 orchestrator staged-write fallback authored tom101 + tom102 directly to the full floors on the banked specs, staged across multiple always-parse writes. THE PLAN DRIFT CAUGHT AND RE-SEATED: pin_check_tm1.py's grashof_class carried the classic s-opposite-l inversion table onto the carried register where the shortest (crank 60) is ADJACENT to the longest (ground 150) — the adjacency law re-seats the census (fix crank -> double crank; fix ground -> the carried crank-rocker itself; fix coupler -> crank-rocker; fix rocker -> double rocker); the engine patched at source, the two affected witnesses re-seated, 72/72 ALL GREEN re-run, the master plan + spec patched to the engine. assemble_tm1.py byte-pass-through ch-01.ts 286,769 bytes + the book.ts ch.1 swap (status complete, plannedLessons [], lessons 1.1->1.2->1.3->1.4) + the STATUS 1/10 refresh + THE BOOK-STATUS FLIP. verify-tm-ch01.ts 62 PASS / 0 FAIL (the pin engine subprocess, word floors, keys = the probed contract, quiz 5x5, censuses 3/3/2/2/1/1 x4, figure floors 6+2/2/2/5, aria, prereqs, ids, caret 0, palette 0 strays, integration). scoped tsc exit 0 (after the TS2345 tomAF2 poly arg-order fix at source), scoped eslint clean, lib:pack 1095 = 1091 + 4 verify PASS (pack v130, 8,425,828 words), BUILD EXIT 0 (49 s, 31/31 pages). Deferrals honest: prod routes + e2e-tm1 pair + the amendment-16 SVG live audit ride ENG RUN 38 DEBT-FIRST. No token in any file."
with open(PTR, "w") as f:
    json.dump(ptr, f, indent=2, ensure_ascii=False)
print("  ENG_AUTHORING_POINTER.json -> ENG RUN 38")

print("update_ledgers_run37: done")
