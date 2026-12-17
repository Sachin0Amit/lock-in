#!/usr/bin/env python3
"""update_ledgers_run32.py — the EXAM-GAP LANE RUN 32 ledger chain:
EXAM_GAP_POINTER.json (updated + researchPassState + current -> RUN 33
+ history append) and PROGRESS.json (examGapRun32 entry).
"""
import json

P = "/home/z/my-project/docs/project/EXAM_GAP_POINTER.json"
p = json.load(open(P, encoding="utf-8"))

p["updated"] = (
    "2026-12-18 (run 32, the 555249 fire 07:20 +08: THE CH.5 CLOSE CHAIN "
    "CLEARED COMPLETE — step-0 reset onto origin/main a6490dd7 with 937 "
    "run-10-era strays quarantined in stash 'exam-gap run-32 step-0 "
    "quarantine'; THE STALE ASSEMBLER REPAIRED AT SOURCE: the run-31 "
    "'adaptation' still targeted ch-04.ts with number-4 regexes — it "
    "would have overwritten the shipped abdomen chapter; fixed to "
    "ch-05.ts/number 5/the chapter4-import anchor BEFORE any write "
    "landed; assembled ch-05.ts 258,119 bytes + book.ts swap (21 "
    "written anatomy lessons in 5 chapters) + verify-anat-ch05 ALL "
    "GREEN (4 engines + shipped==parts + the id census); THE SVG AUDIT "
    "FOUND 23 ISSUES in 5.2/5.4 and they were FIXED AT SOURCE (the "
    "amendment-16 law): the pes-anserinus fan re-drawn (arrows land "
    "below-right of each branch box, the trunk labels moved to the "
    "empty left band, the buccal box shifted clear), the capsule label "
    "lowered, the parathyroid sup/inf labels dropped 5-15px, two "
    "start-anchored canvas-clipped captions centred — re-audit 0 issues; "
    "gates: lint 0 on lane files (7 inherited sibling errors), tsc 0 new "
    "(127 inherited sm-ch01-wip errors are the new sibling baseline), "
    "pack v3 974 written +4 exactly check PASS, routes 200 x6, "
    "e2e-anat5 192 PASS / 0 FAIL (12 passes: 4 lessons x "
    "desktop/mobile/dark, quiz 5/5 live on the pinned keys), coverage "
    "861/861, toc 4023/4023; RESEARCH: the fmge row extended (the ch.5 "
    "mapping + the honest ch.3 coverageDetail repair the run-17 note "
    "never actually wrote; the NBEMS/NMC official fetches 408/404'd — "
    "the corroborated ~17-mark anatomy weightage stands with the "
    "fetch-failure logged); the NEXT UNIT re-derivation recorded: "
    "microeconomics is COMPLETE (11/11) so slot 4 re-derives from the "
    "shelf at RUN 33 STATE time; the payload's stale RUN-3 shape "
    "superseded by the live pointer per the run-5/26/28/29/30/31 "
    "precedent)"
)

rps = p.get("researchPassState", {})
rps["lastRun"] = 32
rps["date"] = "2026-12-18"
rps["registryGrowth"] = (
    "run 32: the fmge row extended with the anatomy ch.5 written mapping "
    "(the head-and-neck register) + the honest ch.3 coverageDetail repair; "
    "the official NBEMS/NMC bulletin fetches failed at fetch time (Error "
    "408 / Html Convert Error / 404 — logged with the row); 65 exams / 50 "
    "researched-and-mapped; the remainingResearch adjacent list is now "
    "FULLY researched (clat, cds, ibps-po, sbi-po, state-pscs, state-cets, "
    "ipho, icho, ibio, ioi, ntse-inspire all carry researched notes) — "
    "the duty becomes quarterly re-verifies + the bulletin re-fetch riders"
)
rps["remainingResearch"] = (
    "the adjacent list is fully researched as of run 32; ongoing: "
    "quarterly re-verify passes (next window 2027-01), the fmge primary "
    "bulletin re-fetch rider (natboard.edu.in blocked this fire), the "
    "AP/TS EAPCET official-syllabus PDF re-verify rider (logged run 11), "
    "and per-rotation duty: when a slot opens a NEW discipline, verify "
    "that discipline's flagship exams first"
)

p["current"] = {
    "book": "economics-commerce (slot 4) — the book RE-DERIVES at RUN 33 STATE time",
    "chapter": "RUN 33 = the ALL-SUBJECTS rotation slot 4 economics-commerce unit WHOLE (one COMPLETE chapter, whole-chapter swarm): microeconomics is COMPLETE (11/11 written) and foundation-economics is COMPLETE, so the unit re-derives from the shelf at STATE time — the candidates per the shelf survey (public-economics 9 planned blocks, international-economics 9, development-economics 8, behavioural-economics 7, monetary-economics 8, statistics-for-economics 7, econometrics 9, accounting 8, banking 8), pick the highest exam-demand opening chapter per the registry drivers (UGC-NET Economics units, UPSC IES, CUET economics) and run the pin-first + swarm + close chain in one fire per the run-30 precedent",
    "discipline": "economics-commerce (slot 4)",
    "title": "RUN 33: the slot-4 economics-commerce unit (book re-derived at STATE time), whole-chapter swarm",
    "why": "run 32 cleared the anatomy ch.5 close chain COMPLETE (the run-31 bank) — nothing half-gated stands; the rotation's next slot is 4; the consecutive-subject law held (30 biology, 31 medical-sciences banked, 32 medical-sciences close-chain only — the last AUTHORED unit is 30's biology, 31/32 are the slot-3 chapter's bank+close, so slot 4 economics-commerce is the legal next NEW unit); collision check at STATE time per the allSubjectsLaw",
    "riders": "the quarterly re-verify + the fmge bulletin re-fetch rider only when a fire closes early; the slot-4 registry flagship verification duty fires only if the slot opens a discipline the registry has not mapped (it has)",
    "plannedLessons": "re-derived at RUN 33 STATE time from the chosen book's book.ts plannedLessons",
}

p["history"].append({
    "run": 32,
    "date": "2026-12-18",
    "what": (
        "STEP-0 pull-first: local strictly BEHIND (c21510be run-10-era -> "
        "origin/main a6490dd7, 20+ newer commits incl. the lane's own RUN "
        "30/31), 937 strays quarantined into the labelled stash, reset "
        "--hard, tree clean. STATE: the live pointer named RUN 32 = the "
        "ch.5 CLOSE CHAIN FIRST (the run-31 bank) — the payload's stale "
        "RUN-3 shape superseded. THE ASSEMBLER REPAIR: run 31's "
        "'adapted' assemble_anat5.py still wrote ch-04.ts with number-4 "
        "regexes (a stale copy of the run-22 abdomen assembler — it would "
        "have DESTROYED the shipped abdomen chapter and its book.ts "
        "asserts could never match); repaired at source to ch-05.ts / "
        "number 5 / the chapter4 import anchor / the run-32 STATUS block "
        "before any write; then assembled (258,119 bytes, 2,791 lines) "
        "+ book.ts swap (chapter5 imported + wired, 3 plannedLessons "
        "blocks remain, book in-progress, STATUS run-32 21-lessons-5-"
        "chapters) + verify-anat-ch05 ALL GREEN (4 engines 87/40/40/40 + "
        "shipped==parts + ids 21). THE SVG AUDIT: 23 findings across "
        "5.2 (15) and 5.4 (8) — ALL FIXED AT SOURCE per amendment-16 "
        "(the pes-anserinus fan: five arrows re-aimed to land "
        "below-right of their branch boxes, trunk labels moved to the "
        "empty left band, buccal box shifted 190->120, the capsule "
        "label dropped 6px; 5.4: sup/inf parathyroid labels dropped "
        "5px, the clavicle line dropped 6px, the 453px parathyroid "
        "caption and the arytenoid cartilage line re-anchored "
        "middle — both were start-anchored past the canvas edge); "
        "engines re-run 40/40, re-assembled, re-verified ALL GREEN, "
        "re-audit 0 issues. GATES: pin_check_anat501 80/4 post-assembly "
        "(the 4 id-freshness flips are the EXPECTED shipped state — the "
        "pre-prose 84/84 did its job), lint 0 on lane files (7 inherited "
        "sibling errors: 6 sm-ch01-wip staging parses + 1 cs audit "
        "script), tsc 0 new (127 errors all in the eng lane's "
        "sm-ch01-wip — the sibling baseline moved from 38 wh-lane to 127 "
        "eng-lane; needed NODE_OPTIONS 3072 to even complete), build "
        "OOM-killed once at 3072 then landed at 2560 (the run-10 "
        "three-build precedent), pack v3 974 written +4 exactly (970 -> "
        "974) check PASS, routes 200 x6 (home + book + 4 lessons) on "
        "the prod standalone, e2e-anat5.sh banked on the e2e-anat4 "
        "pattern (per-lesson KaTeX/figure/table floors calibrated from "
        "the live census: katex 2/4/3/3, figs 4, svgAll 21, tables "
        "2/3/3/2, show 15) and ridden 192 PASS / 0 FAIL (4 lessons x "
        "desktop-1280/mobile-390/dark, quiz 5/5 live on the pinned "
        "keys, solutions expand, no overflow, console clean), coverage "
        "861/861, toc 4023/4023. RESEARCH: fmge extended (ch.5 mapping "
        "+ the ch.3 coverageDetail repair) with the honest "
        "fetch-failure note; SOURCE_LOG block. LEDGERS: WORKLOG + "
        "DETAILED_LOG + PROGRESS examGapRun32 + pointer -> RUN 33 "
        "(slot 4 economics-commerce, the book re-derives at STATE — "
        "microeconomics COMPLETE) + WORK_INVENTORY regenerated. The "
        "slot-4 unit deferred to RUN 33 per the one-unit-per-fire law "
        "and the never-half-gate rule."
    ),
})

json.dump(p, open(P, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

# PROGRESS.json
PP = "/home/z/my-project/docs/project/PROGRESS.json"
pr = json.load(open(PP, encoding="utf-8"))
pr["examGapRun32"] = {
    "run": 32,
    "date": "2026-12-18",
    "job": "555249",
    "fire": "2026-12-18 07:20 +08",
    "unit": "medical-sciences/anatomy ch.5 The Head and Neck — CLOSE CHAIN CLEARED COMPLETE (the run-31 bank assembled, swapped, gated, audited, e2e'd)",
    "lastCompleted": [
        "step-0: 937 strays stashed, reset to origin/main a6490dd7",
        "assemble_anat5.py repaired at source (stale ch-04/number-4 targeting found before any write)",
        "ch-05.ts assembled 258,119 bytes + book.ts swap (21 lessons / 5 chapters)",
        "verify-anat-ch05 ALL GREEN (engines 87+40+40+40 + shipped==parts + ids 21)",
        "svg audit 23 -> 0 across one at-source round (5.2: 15, 5.4: 8)",
        "lint 0 lane / tsc 0 new / pack v3 974 written +4 exactly check PASS",
        "routes 200 x6 (prod standalone after the 2560-cap rebuild)",
        "e2e-anat5 192 PASS / 0 FAIL (12 passes, quiz 5/5 on pinned keys)",
        "coverage 861/861 + toc 4023/4023",
        "fmge registry row extended (ch.5 mapping + ch.3 repair) + SOURCE_LOG",
        "ledgers + pointer -> RUN 33 + WORK_INVENTORY regenerated",
    ],
    "deferrals": [
        "the slot-4 economics-commerce unit rides RUN 33 (microeconomics COMPLETE — the book re-derives at STATE time)",
        "the fmge primary bulletin re-fetch rider (natboard.edu.in 408/404 this fire)",
    ],
    "updated": "2026-12-18T00:40:00Z",
}
pr["updated"] = "2026-12-18"
json.dump(pr, open(PP, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

print("pointer + PROGRESS updated")
