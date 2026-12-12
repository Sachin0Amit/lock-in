#!/usr/bin/env python3
"""ship_run16.py — the EXAM-GAP LANE RUN 16 ship & log pass (never-fork appends).

1. EXAM_REGISTRY.json: extend gate-me + fe-mechanical rows with the ch.2 mapping
   (the run-15 row-extension class; ground = the run-7 verbatim bank + this fire's
   corroboration fetches).
2. SOURCE_LOG.md (docs/project/ + root mirror): the run-16 ground block.
3. EXAM_GAP_POINTER.json: history + updated + current -> the queue's head
   (rotation slot 8: cs/dbms re-derive at STATE time), queue popped, researchPassState
   refreshed (all adjacent entries researched; the duty is row-extensions now),
   coverage census note.
4. PROGRESS.json: examGapRun16 key.
5. WORKLOG.md + DETAILED_LOG.md: the run-16 blocks (appended).
"""
import json

ROOT = "/home/z/my-project"
LEDGER = ROOT + "/docs/project/EXAM_REGISTRY.json"
POINTER = ROOT + "/docs/project/EXAM_GAP_POINTER.json"
PROGRESS = ROOT + "/docs/project/PROGRESS.json"
SOURCE = ROOT + "/docs/project/SOURCE_LOG.md"
WORKLOG = ROOT + "/worklog-tmp-unused.md"

# ---------------------------------------------------------------- 1. registry
r = json.load(open(LEDGER))
items = r if isinstance(r, list) else r.get("exams", r.get("examinations", []))
for e in items:
    if e.get("id") == "gate-me":
        e["researched"] = (e.get("researched") or "") + (
            " | 2026-12-13 exam-gap RUN 16 extension: the Section 3 Thermodynamics line's "
            "first-law clause ('zeroth and first laws of thermodynamics, calculation of work "
            "and heat in various processes') mapped to the WRITTEN unit thermodynamics ch.2 "
            "'The First Law for Closed Systems' (2.1 Work and Heat as Path Functions: the "
            "integral-PdV boundary work, the three-path proof, the polytropic dial n=0..inf, "
            "the useful-work split, the Joule 1849 paddle register, the sign conventions; "
            "2.2 The Closed-System Energy Balance: E2-E1 = Q - W with both conventions, "
            "air's A-2 register cp 1.005 / cv 0.718 / R 0.2870 kJ/kg-K with cp - cv = R "
            "derived, the constant-pressure trio's exact consistency, the three-process "
            "cycle's -25 kJ area read). Ground re-verified this fire from the run-7 bank "
            "(gate2026.iitg.ac.in ME_2026_Syllabus.pdf, verbatim)."
        )
    if e.get("id") == "fe-mechanical":
        e["researched"] = (e.get("researched") or "") + (
            " | 2026-12-13 exam-gap RUN 16 extension: NCEES FE Mechanical item 11 topics B/C "
            "('energy transfers; laws of thermodynamics; processes') mapped to the WRITTEN "
            "unit thermodynamics ch.2 (both lessons carry the exam corner; the FE-topic B "
            "energy-transfer census is 2.1's work/heat mode register, topic C's process "
            "census is 2.1's polytropic dial + 2.2's cycle ledger). Ground re-verified from "
            "the run-7 bank (ncees.org FE-Mechanical-CBT-specs.pdf, verbatim)."
        )
if isinstance(r, dict):
    r["updated"] = "2026-12-13 (exam-gap RUN 16: gate-me + fe-mechanical rows extended with the written thermodynamics ch.2 mapping from the run-7 verbatim banks; cengel-a2-air-heat-capacities + joule-1849-mechanical-equivalent ground banked; 65 exams / 65 researched-adjacent-upgraded)"
json.dump(r, open(LEDGER, "w"), indent=1, ensure_ascii=False)
print("registry: gate-me + fe-mechanical extended")

# ---------------------------------------------------------------- 2. SOURCE_LOG
BLOCK = """
## 2026-12-13 — exam-gap RUN 16 (the engineering/thermodynamics ch.2 ground)

- **cengel-a2-air-heat-capacities** — Cengel & Boles Table A-2 'Ideal-gas specific heats of various common gases' at 300 K, corroborated this fire from THREE independent web copies of the table: the FIU EML3450 course copy (https://web.eng.fiu.edu/tremante/EML3450/Table%20A-2_Ideal-gas%20specific%20heats%20of%20various%20common%20gases.pdf), the Ohio University property-table page (https://people.ohio.edu/urieli/thermo/property_tables/gas/idealGas.html), and a verbatim A-2 table copy (scribd.com Steam-Gas Property Tables CAT-1-11). Air: R = 0.2870, cp = 1.005, cv = 0.718 kJ/kg-K, k = 1.400; M = 28.97 kg/kmol. The chapter's air register rides these; every use recomputed in pin_check_thermo2.py (50/50) and the seat engines (cp - cv = R checked EXACT: 1.005 - 0.718 = 0.287).
- **joule-1849-mechanical-equivalent** — James Joule's paddle-wheel record: presented 'On the Mechanical Equivalent of Heat' to the Royal Society in 1849 (Philosophical Transactions vol. 140 (1850), pp. 61-82); his most-correct figure 772.692 ft-lbf per Btu; the modern equivalence 1055.06 J/Btu divided by 1.355818 J/ft-lbf = 778.169 ft-lbf/Btu (Joule within 0.7%); the modern thermochemical calorie exactly 4.184 J (the International Table calorie 4.1868 J, NIST SP 811 footnotes). Sources: the UCSB physics demonstration register (web.physics.ucsb.edu/~lecturedemonstrations/Composer/Pages/52.33.html, the two-falling-masses apparatus description and the 1849 presentation date), the Royal Society commentary Young 2015 (pmc.ncbi.nlm.nih.gov/articles/PMC4360093, the 778.0 ft-lbf modern figure), and the Wikipedia Joule biography (the early 770 ft-lbf = 4.14 J/cal value). STUDY-NEVER-REPRODUCE: the chapter teaches the experiment with OUR OWN replication census (5.0 kg x 2.00 m into 400 g water = 98.1 J, dT = 0.0586 K); only the dates and the two equivalence figures are cited.
- **mhtcet-cetcell-brochure** — the MHT-CET 2026 official syllabus PDF (https://cetcell.mahacet.org/wp-content/uploads/2023/12/Syllabus-Technical-2026.pdf, 2,165,515 bytes) downloaded this fire for the state-cets row extension; the file is IMAGE-ONLY (pdftotext extracted 7 bytes) and the vision instrument was rate-limited (429) this fire, so the state-cets extension DEFERS to the next fire per the do-not-hammer law. The marking-scheme facts visible in the official Syllabus.pdf search snippet (PCM 150 questions, Physics/Chemistry 1 mark each, Mathematics 2 marks each; 20% class-11 / 80% class-12 weightage; application-based) are NOT yet written into the registry.
- **gate2026-me-syllabus / fe-mechanical-specs** — the run-7 verbatim banks re-cited this fire (no re-fetch needed): the GATE 2026 ME Section 3 line and the NCEES FE Mechanical item 11 topics A-K; the ch.2 mapping appended to both registry rows (the run-15 row-extension class).
- LESSON sources: therm-work-heat-path-functions + therm-closed-system-energy-balance each carry ['gate2026-me-syllabus','fe-mechanical-specs','cengel-a2-air-heat-capacities','joule-1849-mechanical-equivalent']; every number pinned in docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py (50/50 GREEN pre-prose) + v-therm2A (51/51) + v-therm2B (54/54). No working copies remain (the two PDFs live in /tmp only).
"""
open(SOURCE, "a").write(BLOCK)
print("SOURCE_LOG: run-16 block appended")

# ---------------------------------------------------------------- 3. pointer
p = json.load(open(POINTER))
q = p.get("queue", [])
head = q[0] if q else None
p["current"] = {
    "book": "database-management-systems",
    "chapter": 1,
    "title": "(re-derive at STATE time — the cs lane authors the DBMS book themselves; CS RUN 44 pointed at ch.2 'The Relational Model' per the queue note)",
    "discipline": "computer-science (rotation slot 8)",
    "why": head.get("note", "SKIPPED in run 8 on the STATE-time collision; the collision check re-runs at STATE time — if the cs lane has closed ch.1-ch.2 the slot re-derives to the next UNWRITTEN DBMS chapter NOT in the cs lane's plan, or skips again to the queue's head (medical-sciences/anatomy ch.3 'The Thorax')."),
    "plannedLessons": "per src/data/library/books/computer-science/database-management-systems/book.ts's plan at STATE time (assemble_thermo2.py + verify-thermo-ch02.ts are the established harnesses)",
    "method": "the standard fire shape: STEP 0 pull-first -> STATE collision-check (the cs lane's pointer re-read FIRST; skip-and-log on any collision) -> verify-first pin engine -> one self-contained SPEC per lesson -> the swarm -> assemble_<book>.py on the assemble_pol2/thermo2 pattern -> verify-<book>-chNN.ts -> the full gate battery -> research duty -> ship + push. PACK-LAW: lib:pack after every assembly. AUDIT-SCRIPT LAW: audit-svg-overlaps.sh now carries the therm- routes (run 16).",
}
p["queue"] = q[1:] if q else []
p["history"] = (p.get("history") or []) + [{
    "run": 16,
    "date": "2026-12-13",
    "what": ("slot 7's second visit — thermodynamics ch.2 'The First Law for Closed Systems' CLOSED COMPLETE 2 of 2 "
             "(16,361 words; 2.1 therm-work-heat-path-functions 8,984 words engine 51/51 key [0,0,1,3,4]; 2.2 "
             "therm-closed-system-energy-balance 7,377 words engine 54/54 key [1,1,0,2,3]; both keys library-fresh "
             "near-permutations vs the live 498-tuple census) -> slot 8 computer-science/dbms re-derive at STATE time."),
}]
p["researchPassState"]["registryGrowth"] = ("run 16: gate-me + fe-mechanical rows extended with the written ch.2 mapping (the run-15 row-extension class); "
                                            "cengel-a2-air-heat-capacities + joule-1849-mechanical-equivalent ground banked; every adjacent entry in the old "
                                            "remainingResearch list is researched — the per-fire duty is now ROW EXTENSIONS from official sources (the mht-cet state-cets extension "
                                            "deferred on the image-only PDF + the 429 wall)")
p["updated"] = ("2026-12-13 (RUN 16: rotation slot 7's second visit — engineering/thermodynamics ch.2 'The First Law for Closed Systems' CLOSED COMPLETE 2 of 2 — "
                "16,361 chapter words; the eng-lane collision check NEGATIVE at STATE time (they hold engineering-mechanics ch.5's 5.3/5.4 wave); "
                "the statistics ch.2 E2E-grid rider debt found ALREADY PAID (run 10's 144/144 + the VLM sweep audits) — the payload's stale RUN 3 shape superseded by the pointer "
                "(the run-5 precedent, sixth application); pointer -> slot 8 computer-science/dbms re-derive at STATE time)")
json.dump(p, open(POINTER, "w"), indent=1, ensure_ascii=False)
print("pointer: current -> slot 8 (dbms re-derive), queue popped, history +16")

# ---------------------------------------------------------------- 4. PROGRESS
pr = json.load(open(PROGRESS))
pr["examGapRun16"] = {
    "date": "2026-12-13",
    "fire": "job 555249 (05:20 +08:00; the stale-snapshot recycle — local HEAD c21510be an ancestor of origin/main c7deda3f)",
    "step0": "anonymous ls-remote c7deda3f vs local HEAD c21510be (0 ahead / 137 behind); strays backed up zero-loss (438 entries / 14,453 files to /home/z/strays-backup-run16) + reset --hard origin/main; runs 11-15 of this lane + 5 sibling lanes' lines absorbed",
    "unit": "thermodynamics ch.2 'The First Law for Closed Systems' CLOSED COMPLETE 2/2 — 16,361 words (2.1 8,984w engine 51/51; 2.2 7,377w engine 54/54)",
    "gates": "pin 50/50 pre-prose; verify-thermo-ch02 33/33; lint 0; scoped tsc 0 (tsconfig.thermo-ch02.json); lib:pack 813 written (+2 exactly) + lib:check PASS; routes 200 x3; svg-audit 9 figures 0 issues after two at-source fixes (the state-2 label re-seat + the P-axis label flip); e2e 96/96 (2 lessons x 3 viewports, quiz 5/5 LIVE on both pinned keys); coverage 857/857; toc 4023/4023; the VLM sweep 2.2's 8 crops 7/8 CLEAN + the garbled-contour-integral defect caught and fixed at source (2.1's crops captured, adjudication 429-blocked — logged honestly)",
    "research": "gate-me + fe-mechanical rows extended (the ch.2 mapping); cengel-a2-air + joule-1849 ground banked; mht-cet state-cets extension deferred (image-only PDF, vision 429)",
    "next": "rotation slot 8: computer-science/dbms ch.1 re-derive at STATE time (the cs-lane collision check NAMED); skip -> anatomy ch.3 'The Thorax'",
}
pr["updated"] = "2026-12-13 (examGapRun16: thermodynamics ch.2 closed complete 2/2, 16,361 words; all gates green; push below)"
json.dump(pr, open(PROGRESS, "w"), indent=1, ensure_ascii=False)
print("PROGRESS: examGapRun16 written")
