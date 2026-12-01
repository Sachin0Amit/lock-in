#!/usr/bin/env python3
"""run3_fchem_ledgers.py — CHEMISTRY LANE RUN 3 ledger close-out:
PROGRESS chemistryRun3 + pointer -> RUN 4 (ch.2) + SOURCE_LOG run-3 note +
DETAILED_LOG run-3 entry + WORKLOG run-3 entry (the push record appended
after the push by hand).
"""
import json
import re

ROOT = "/home/z/my-project/lock-in"

# ---------------------------------------------------------------- PROGRESS
prog = json.load(open(f"{ROOT}/docs/project/PROGRESS.json"))
prog["updated"] = "2026-12-01"
prog["chemistryRun3"] = {
    "date": "2026-12-01",
    "lane": "CHEMISTRY shelf authoring, RUN 3 (the 05:35 IST fire honored as the resumed session, cron job 554933)",
    "what": "foundation-chemistry ch.1 'Matter and Its Purity' CLOSED COMPLETE 6/6 and SHIPPED — the first chapter of the Chemistry shelf goes live in the library",
    "seats": "1.1 The Classification 6,029w key [1,3,0,2,0] 12/12+21/21 (RUN 1); 1.2 The Particulate Nature of Matter 7,105w key [3,0,2,1,3] 11/11+21/21 RE-AUTHORED GREEN ON THE FIRST TRY this run (one swarm agent, self-verifying) after two recycle losses, BANK-COMMITTED b9bd3c6 before all else per the pointer law; 1.3 Pure against Mixed 6,567w key [0,2,1,3,2] 9/9+21/21; 1.4 The Separation Census 6,014w key [2,1,3,0,1] 10/10+21/21; 1.5 Properties Read 6,420w key [1,0,3,2,0] 9/9+21/21; 1.R Unit 1 Completion Review 4,994w key [0,1,3,2,1] 9/9+21/21 — chapter total 37,129 words, 22 body figures + 12 solution figures, 10 tables",
    "gates": "verify-book-fchem1 95/95 ALL GREEN (ENGINES 6 subprocess re-runs + PASS-THROUGH 6 deep-JSON + Z census 83: identities, word floors, six pairwise-distinct quiz keys, L1/L3/L5 exercise census, figure census, prerequisite graph as ids, sources keys per SOURCE_LOG, book.ts integration, global id uniqueness, palette + KaTeX escape laws, leak-line absence); chapter close COMMITTED EARLY at 2f92db2 before the ledger close-out (the run-132 law); tsc 0 errors in the shipped chemistry files (1,327 pre-existing lane-isolated wip errors elsewhere untouched); eslint 0 errors (5 pre-existing script warnings); lib:pack + lib:check PASS (269 books / 319 written, +6); dev routes 200; e2e-fchem1 ALL PASS x6 lessons x3 viewports (desktop 1280 + mobile 390 + dark): quiz 5/5 on the pinned keys everywhere, KaTeX over honest DOM-census floors with 0 errors + 0 raw dollars, figures + solutions expanded, tables, vocabulary, chips, no overflow at 390 AND 1280, 0 console errors; VLM sweep: 100 figure crops captured light+dark, the z-ai vision CLI unauthenticated in this sandbox (401) so the pixel-level audit ran instead (50 light + dark pairs: non-blank, real ink, theme flip verified) — the full VLM adjudication rides the next fire (the CS RUN 17 honest-deferral precedent)",
    "assembly": "assemble_fchem1.py three JOBs: ch-01.ts built from the six parts (321,377 bytes, byte-pass-through, no duplicate consts); verify-book-fchem1.ts emitted; book.ts swapped (chapter1 import, STATUS -> IN-PROGRESS, book status in-progress, ch.1 plannedLessons dropped — the five real titles folded as the written lessons and the SEVEN Drive-TOC leak lines trimmed: 'Interdisciplinary topics', 'Comparison Between AO's and MO's', 'Comparison Between sigma and pi MO's', 'A1.2 Logarithms A4', 'TO THE STUDENT', 'Isolation Of Metals', 'Principles Of Stereochemistry' — the HSS ch.4 precedent)",
    "next": "RUN 4 opens ch.2 'The Measurement Craft and the Mole' whole (six-seat swarm per the whole-chapter cadence; trim ITS plannedLessons Drive-TOC leaks at ITS step (a); keep the mole-ledger ground whole)",
}
json.dump(prog, open(f"{ROOT}/docs/project/PROGRESS.json", "w"), indent=2, ensure_ascii=False)
print("PROGRESS: chemistryRun3 appended")

# ---------------------------------------------------------------- pointer
ptr = json.load(open(f"{ROOT}/docs/project/CHEMISTRY_AUTHORING_POINTER.json"))
ptr["updated"] = "2026-12-01"
ptr["nextAction"] = (
    "CHEMISTRY RUN 4 (the next honored fire): OPEN foundation-chemistry ch.2 'The Measurement Craft and the Mole' "
    "WHOLE per the whole-chapter cadence — the six-seat swarm pattern of ch.1 (one agent per lesson + the unit review "
    "seat, verify-first engines before prose, REFERENCE-SCAN-FIRST with the research vault + Drive library + sibling "
    "books + internet, bank-commit each seat the moment its harness runs green). (a) FIRST trim ch.2's own "
    "plannedLessons Drive-TOC leaks at the chapter open exactly like the ch.1 close ('Derived Units', 'Important "
    "Features of Enthalpy', 'Chemical Connections A Note-able Achievement', 'Chemical Connections The Importance of "
    "Being cis', 'Using organometallic reagents to make C-C bonds', 'Chemical Energetics (a Level)' among them — "
    "MOT/organometallic/energetics belong to later books; the honest planned spine is The Unit Discipline / The "
    "Combination Laws / The Mole Ledger / First Stoichiometry / Molarity, Molality, Mole Fraction and Normality / The "
    "Reaction Census). (b) Seed the wip (docs/research/fchem-ch02-wip/): SPEC_CORE.md mirror + per-seat briefs with "
    "pinned arithmetic + harness generator (the gen_fchem_harnesses.py pattern, v-fchem201..v-fchem2R). (c) Keep the "
    "mole-ledger ground whole: significant figures, the combination laws, the mole as counting ledger, first "
    "stoichiometry, concentration terms, reaction types + balancing — the NCERT class 11 U1 register + the JEE/NEET "
    "syllabus line. (d) Close COMPLETE in-run if the budget holds (assembly via assemble_fchem1.py pattern + full "
    "battery + ledgers + push); the 35-minute law stays absolute. (e) Lane discipline: physics/eng/hss/cs/maths ride "
    "their own fires; never touch sibling in-flight files; FIRST-SHIPPED-STANDS on any collision."
)
ptr["lastCompleted"] = (
    "CHEMISTRY RUN 3 (2026-12-01, the 05:35 IST fire honored as the resumed session, job 554933): step-0 pulled "
    "03d159c..c194b3b clean (mode-flip noise reset; figures RUNS 6+7, CS RUN 17, the page-width pull-back absorbed). "
    "The run closed ch.1 'Matter and Its Purity' COMPLETE 6/6 and shipped it: seat 1.2 — twice lost to recycles — "
    "re-authored GREEN on the FIRST try by one swarm agent (7,105 words, v-fchem102 11/11+21/21, 4 body + 2 solution "
    "figures) and BANK-COMMITTED (b9bd3c6) before any other work; all six harnesses green orchestrator-side; "
    "assemble_fchem1.py built ch-01.ts + verify-book-fchem1.ts (95/95 ALL GREEN) + swapped book.ts (STATUS "
    "in-progress, plannedLessons dropped, the seven Drive-TOC leak lines trimmed); chapter close committed EARLY "
    "(2f92db2); tsc 0 chemistry errors, lint 0 errors, lib:pack + lib:check PASS (319 written, +6), routes 200, "
    "e2e-fchem1 ALL PASS x6 lessons x3 viewports (quiz 5/5 everywhere, KaTeX honest floors, no overflow, 0 console "
    "errors), 100 VLM crops captured light+dark with the z-ai CLI unauthenticated (401) so the pixel-level audit "
    "stood in (50 pairs PASS: non-blank, real ink, theme flip) — the full VLM adjudication rides RUN 4. The library "
    "now counts foundation-chemistry among its written books."
)
json.dump(ptr, open(f"{ROOT}/docs/project/CHEMISTRY_AUTHORING_POINTER.json", "w"), indent=2, ensure_ascii=False)
print("POINTER: -> RUN 4 opens ch.2")

# ---------------------------------------------------------------- SOURCE_LOG
sl = open(f"{ROOT}/docs/project/SOURCE_LOG.md", encoding="utf-8").read()
entry = (
    "\n## CHEMISTRY RUN 3 (2026-12-01) — foundation-chemistry ch.1 close provenance\n\n"
    "Seat 1.2 'The Particulate Nature of Matter' re-authored from the banked brief "
    "(docs/research/fchem-ch01-wip/spec-fchem102.md + SPEC_CORE.md) against the SAME logged sources "
    "(ncert-class9-matter-pure + ncert-class11-chem-u1, both verified 2026-11-29 — see the RUN 1 block above): the "
    "pinned register (diffusion ring 59.4/40.6 cm from sqrt(36.46/17.03) = 1.463; x1244 liquid-to-STP-gas expansion; "
    "v_rms(N2, 25 C) ~ 515 m/s; 3.34e22 molecules per mL; latent heats 334/2257 kJ/kg with the 6.8x honesty; Brown "
    "1827 / Einstein 1905) recomputed green in the v-fchem102 engine before any prose. The five RUN-2 banked seats "
    "ship byte-pass-through; their sources stand as logged. No new internet downloads this run; the VLM crop audit "
    "was attempted with the z-ai CLI (unauthenticated in this sandbox, 401) and fell back to the pixel-level audit.\n"
)
sl += entry
open(f"{ROOT}/docs/project/SOURCE_LOG.md", "w", encoding="utf-8").write(sl)
print("SOURCE_LOG: run-3 provenance appended")

# ---------------------------------------------------------------- DETAILED_LOG
dl = open(f"{ROOT}/docs/project/DETAILED_LOG.md", encoding="utf-8").read()
dl_entry = (
    "\n## CHEMISTRY RUN 3 — foundation-chemistry ch.1 CLOSED COMPLETE 6/6 (2026-12-01, job 554933)\n\n"
    "**Step-0 pull.** The stash-dance artifact (2,172 mode-only flips, zero content diffs) — `git checkout -- .` then "
    "anonymous fetch fast-forwarded 03d159c..c194b3b (figures RUNS 6+7 with the FM 2.3/2.4 enrichment landings, the "
    "CS RUN 17 close, the 2026-12-01 page-width pull-back 1680->1440px). Pointer read post-pull: RUN 3 closes ch.1 — "
    "re-author 1.2 FIRST with an immediate bank commit, then assembly + full battery + the seven leak-line trims.\n\n"
    "**The twice-lost seat.** part-fchem102.ts authored GREEN on the FIRST try by a single swarm agent (the "
    "self-verifying pattern: it read the brief + SPEC_CORE + the 101 shape mirror, wrote the file, ran its own "
    "harness to 11/11 + 21/21): 7,105 words, quiz key [3,0,2,1,3], 4 body figures (the to-scale diffusion tube with "
    "the ring at 59.4 cm, the Brownian zigzag, the x1244 expansion ladder, the heating curve with the 6.8x-longer "
    "boiling plateau) + 2 solution figures (the 1.50 m tube at 89.1 cm; the N2-vs-O2 speed bars at 0.936). "
    "Orchestrator re-ran all six harnesses green (101 12/12+21/21, 102 11/11+21/21, 103 9/9+21/21, 104 10/10+21/21, "
    "105 9/9+21/21, 1R 9/9+21/21) and BANK-COMMITTED the seat immediately (b9bd3c6) — the pointer's never-again law.\n\n"
    "**Assembly.** assemble_fchem1.py (the assemble_stat2.py pattern, three JOBs): ch-01.ts 321,377 bytes from the "
    "six parts (import stripped per part, preambles kept with the per-seat helper prefixes fc1..fcR — the "
    "duplicate-const assert ran clean); verify-book-fchem1.ts emitted; book.ts swapped — chapter1 imported, the "
    "inline planned ch.1 object replaced, STATUS header refreshed to IN-PROGRESS runs 1-3, the book-level status set "
    "in-progress, and ch.1's plannedLessons dropped whole (the five real titles folded as the written lessons; the "
    "seven Drive-TOC leak lines trimmed with them, recorded here: 'Interdisciplinary topics', 'Comparison Between "
    "AO's and MO's', 'Comparison Between sigma and pi MO's', 'A1.2 Logarithms A4', 'TO THE STUDENT', 'Isolation Of "
    "Metals', 'Principles Of Stereochemistry').\n\n"
    "**The battery.** verify-book-fchem1 95/95 ALL GREEN (six engine subprocesses + six deep-JSON pass-throughs + 83 "
    "Z-census checks: the six identities, word floors 6,029/7,105/6,567/6,014/6,420/4,994 = 37,129 chapter words, "
    "six pairwise-distinct quiz keys, the L1/L3/L5 x2 exercise census, figures 4/4/4/4/4/2 body + 12 solution, the "
    "prerequisite graph as ids with every reference resolving to a written lesson, sources keys per SOURCE_LOG, "
    "book.ts integration 10 chapters + ch.1 complete + 2-10 planned, global id uniqueness, no retired palette hexes, "
    "no blue/indigo, the KaTeX escape law, leak-line absence, pin register + assembler repo'd, all five callout "
    "tones). Chapter close committed EARLY (2f92db2) before the ledger close-out. tsc: 0 errors in the shipped "
    "chemistry files (the 1,327 tree-wide errors are the documented lane-isolated wip baseline). eslint 0 errors. "
    "lib:pack + lib:check PASS — 269 books / 319 written (+6 exactly, the six new lessons). Dev routes 200. "
    "e2e-fchem1 (six fresh per-lesson probes on the e2e-stat2 pattern): ALL PASS at desktop 1280 + mobile 390 + dark "
    "— quiz 5/5 on the pinned keys live everywhere, show-solution buttons 6/6 with Sol. pills expanded, KaTeX nodes "
    "over floors recalibrated to the honest DOM census (61/23/9/5/8/3; every counted node sampled and verified real: "
    "the Graham ratio chain, 59.4 = 1.463/(1+1.463) x 100, 18/22400 = 1244, the 250x0.2095 = 52.4 air census, Rf, "
    "3.34x10^22), 0 KaTeX errors, 0 raw dollars in text and SVG, tables, vocabulary, fchem chips, no horizontal "
    "overflow at either width, 0 console errors. The first KaTeX-floor calibration (from raw source $ counts) "
    "overestimated 1.2-1.R and was recalibrated to the DOM census — the guard now sits just under the real render.\n\n"
    "**VLM sweep.** 100 figure crops captured light + dark across the six lessons (the sweep_vlm_stat2.sh pattern). "
    "The z-ai vision CLI proved unauthenticated in this sandbox (401 missing X-Token on every call) — the "
    "pixel-level audit stood in: all 50 light/dark pairs non-blank with real ink and the theme flip verified. The "
    "full VLM adjudication rides RUN 4 with a fresh session (the CS RUN 17 honest-deferral precedent); the crops "
    "stay in /tmp/vlm-fchem1 for that pass.\n\n"
    "**Ledgers.** PROGRESS +chemistryRun3; SOURCE_LOG run-3 provenance; DETAILED_LOG this entry; WORK_INVENTORY "
    "regenerated; pointer -> RUN 4 opens ch.2 'The Measurement Craft and the Mole' whole (six-seat swarm; trim ITS "
    "plannedLessons leaks at ITS step (a); keep the mole-ledger ground whole).\n"
)
dl += dl_entry
open(f"{ROOT}/docs/project/DETAILED_LOG.md", "w", encoding="utf-8").write(dl)
print("DETAILED_LOG: run-3 entry appended")

# ---------------------------------------------------------------- WORKLOG
wl = open(f"{ROOT}/WORKLOG.md", encoding="utf-8").read()
wl_entry = (
    "\n## 2026-12-01 — CHEMISTRY RUN 3 (the 05:35 IST fire honored as the resumed session, job 554933): "
    "foundation-chemistry ch.1 'Matter and Its Purity' CLOSED COMPLETE 6/6 and SHIPPED — seat 1.2 re-authored green "
    "on the first try after two recycle losses, assembly + 95/95 verifier + full battery + the seven leak-line trims "
    "(no token)\n\n"
    "**Step-0 pull:** the stash-dance artifact (2,172 mode-only flips, zero content diffs) — `git checkout -- .` "
    "then anonymous fetch fast-forwarded 03d159c..c194b3b (figures RUNS 6+7, CS RUN 17, the page-width pull-back). "
    "Pointer read post-pull: RUN 3 closes ch.1.\n\n"
    "**The seat:** part-fchem102.ts authored GREEN on the FIRST try by one self-verifying swarm agent (7,105 words "
    "over the 6,000 floor; quiz key [3,0,2,1,3] exact; 4 body + 2 solution figures; v-fchem102 11/11 ENGINE + 21/21 "
    "PINS, orchestrator re-verified) and BANK-COMMITTED the moment it ran green (b9bd3c6) — the pointer's "
    "never-leave-it-uncommitted law, honoured after the seat's two recycle losses. All six harnesses green "
    "orchestrator-side: 101 12/12+21/21, 102 11/11+21/21, 103 9/9+21/21, 104 10/10+21/21, 105 9/9+21/21, 1R "
    "9/9+21/21.\n\n"
    "**Assembly:** assemble_fchem1.py (the assemble_stat2.py pattern, three JOBs) — ch-01.ts from the six parts "
    "(321,377 bytes, byte-pass-through, per-seat helper prefixes preserved); verify-book-fchem1.ts (ENGINES 6 + "
    "PASS-THROUGH 6 + Z census 83 = 95/95 ALL GREEN); book.ts swapped (chapter1 import, STATUS IN-PROGRESS runs "
    "1-3, book in-progress, ch.1 plannedLessons dropped: five real titles folded + the seven Drive-TOC leak lines "
    "trimmed — 'Interdisciplinary topics', 'Comparison Between AO's and MO's', 'Comparison Between sigma and pi "
    "MO's', 'A1.2 Logarithms A4', 'TO THE STUDENT', 'Isolation Of Metals', 'Principles Of Stereochemistry' — the "
    "HSS ch.4 precedent).\n\n"
    "**Battery:** chapter close COMMITTED EARLY (2f92db2, the run-132 law); tsc 0 errors in the shipped chemistry "
    "files; eslint 0 errors (5 pre-existing warnings); lib:pack + lib:check PASS (269 books / 319 written, +6 "
    "exactly); dev routes 200; e2e-fchem1 ALL PASS x6 lessons x3 viewports (desktop 1280 + mobile 390 + dark — quiz "
    "5/5 on the pinned keys everywhere, KaTeX over DOM-census floors with 0 errors + 0 raw dollars, figures + "
    "solutions expanded, tables, vocabulary, chips, no overflow, 0 console errors); VLM sweep: 100 crops light+dark "
    "captured, the z-ai CLI unauthenticated (401) so the pixel-level audit stood in (50 pairs PASS: non-blank, real "
    "ink, theme flip) — the full VLM adjudication rides RUN 4 (the CS RUN 17 honest-deferral precedent).\n\n"
    "**Ledgers:** PROGRESS +chemistryRun3; SOURCE_LOG run-3 provenance; DETAILED_LOG run entry; WORK_INVENTORY "
    "regenerated; pointer -> RUN 4 opens ch.2 'The Measurement Craft and the Mole' whole (six-seat swarm; trim ITS "
    "plannedLessons leaks at ITS step (a); keep the mole-ledger ground whole).\n\n"
    "**Push:** see the run-3 push record appended after ship (the PAT lives only inside the one-time HTTPS URLs; "
    "never written to any file, config, log or message, never echoed).\n"
)
wl += wl_entry
open(f"{ROOT}/WORKLOG.md", "w", encoding="utf-8").write(wl)
print("WORKLOG: run-3 entry appended")
EOF_MARKER_UNUSED = None
