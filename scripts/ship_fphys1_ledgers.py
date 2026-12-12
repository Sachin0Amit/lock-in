#!/usr/bin/env python3
"""ship_fphys1_ledgers.py — CHEMISTRY RUN 13 close: append the shared-ledger
entries (SOURCE_LOG ground block, WORKLOG run record, DETAILED_LOG seat detail,
PROGRESS chemistryRun13), re-point CHEMISTRY_AUTHORING_POINTER.json to RUN 14,
and regenerate WORK_INVENTORY.json (the ledger-economy close chain).
"""
import json
import subprocess

ROOT = "/home/z/my-project/lock-in"

# ---------------------------------------------------------------- SOURCE_LOG
src_entry = open(f"{ROOT}/docs/research/fphys-ch01-wip/source_log_entry.md", encoding="utf-8").read()
sl = open(f"{ROOT}/docs/project/SOURCE_LOG.md", encoding="utf-8").read()
if "fphys-ch01-ground" not in sl:
    with open(f"{ROOT}/docs/project/SOURCE_LOG.md", "a", encoding="utf-8") as f:
        f.write("\n\n" + src_entry.strip() + "\n")
    print("SOURCE_LOG: ground block appended")

# ---------------------------------------------------------------- WORKLOG
worklog_entry = """
## 2026-12-13 — CHEMISTRY RUN 13 close (the 23:35 IST fire, job 557871, trace cron-agent-loop-202612130205): physical-chemistry ch.1 'Chemical Thermodynamics' OPENED AND CLOSED COMPLETE 6 of 6 — THE SECOND BOOK OF THE CHEMISTRY SHELF IS ON THE SHELF

- **Step-0 pull:** 4ad99f0a -> 52c08173 clean fast-forward; the two stale crashed-session ch.4 part drafts (part-fchem402/403.ts) that would have blocked the merge were re-backed up zero-loss (stale-backup/20261213-run13/ alongside the earlier copies — the remote's fddbf345 versions are the newer banked ones) and removed; the merge then landed clean.
- **THE STEP-(a) TRIM:** the planned ch.1 pool's two leak lines trimmed at the chapter open — the bare one-word GATE-section line and the IB syllabus artifact ('Reactivity 1.1 Measuring Enthalpy Change'); the measuring-enthalpy-calorimetry content folds into 1.1 (section 5) and 1.5 (section 2); the five real spine titles are the written lessons 1.1-1.5 and 1.R completes the unit.
- **THE GROUND (reference-scan-first, books AND internet both):** NCERT class 11 Unit 5 'Thermodynamics' (kech105) downloaded + pdftotext-extracted as the REAL-BOOK reference (kech106 fetched first and honestly re-filed — in the rationalized edition kech106 is Equilibrium); cross-checked against LibreTexts standard molar entropies, the Lange-handbook dGf table (via the Wikipedia register), Chemguide's limestone corroboration, and web checks on ethanol dCH (-1366.8) + the O=O 498 / O-H 463 bond enthalpies. pin_check_fphys1.py 98/98 ALL GREEN BEFORE any prose (the engine caught one orchestrator pin slip pre-prose: 2x192.8 - 583.7 = -198.1, not -198.4).
- **THE SWARM (six seats, one agent each):** 1.1 'The Enthalpy Ledger' (7,438 words, key [3,0,3,1,0]); 1.2 'Hess's Craft' (7,243 words, key [1,2,2,3,1] — its agent caught the orchestrator's own benzene sign slip pre-prose: engine wins, dHf(C6H6,l) = +48.51 kJ/mol ENDOTHERMIC, the true CRC-consistent value); 1.3 'Entropy's Direction' (7,623 words, key [0,3,0,3,1]); 1.4 'The Gibbs Engine' (6,555 words, key [2,1,0,3,0]); 1.5 'Thermochemistry: Heat Capacities and Reaction Enthalpies' (9,010 words, key [0,3,3,1,2]); 1.R 'Unit 1 Completion Review' (5,552 words, key [3,2,3,0,1]) — 43,421 chapter words. THREE empty-response deaths on the first flight (1.1/1.3/1.R) — all three relaunched solo green per the v9.1 ladder. Quiz keys banked-disjoint near-permutations against the live 488-distinct census (fphys1_key_census.ts).
- **THE TEX-ESCAPE WALL (the RUN 12 bug class, caught by the LIVE e2e):** the seats wrote single-backslash TeX (\\Delta, \\times, \\,) inside single-quoted TS strings — JS eats them at parse time (\\D -> D, \\t -> TAB) and KaTeX received mangled math ('imes', 'Delta'); the fix landed at the PART SOURCES via scripts/fix_fphys1_tex3.py (a real TS tokenizer: 377 lone backslashes doubled across the six parts, JS \\uXXXX unicode escapes riding through); two intermediate fixers (v1 raw-byte $-pairing misaligned across template literals; v2's naive string tracker false-flagged quote boundaries) were replaced by v3 — the parts were REVERSE-ASSEMBLED from the untouched ch-01.ts byte-pass-through to recover the broken flights before the correct fix ran. All six harnesses re-green (349 checks).
- **THE RASTER REGISTER:** six instrument-(b) z-ai generations (steam, mountain-switchbacks, ink-diffusion, rust-macro, calorimeter-bench, cooling-tea — scripts/gen_fphys1_rasters.py, NO text inside any raster); the NO-WATERMARK GATE passed TWICE per raster: orchestrator native-resolution + corner-zoom composites (wm_composites_fphys1.py) AND the z-ai vision strict sweep 6/6 PASS.
- **Assembly:** assemble_fphys1.py -> ch-01.ts 373,284 chars + verify-book-fphys1.ts + the book.ts ch.1 swap with the STATUS header PLANNED -> IN-PROGRESS and the book-level status flip; verify-book-fphys1 102/102 ALL GREEN (ENGINES x6 + PASS-THROUGH x6 + the CLOSED 6-of-6 Z census); TWO assembler assertions caught their own defects pre-ship (the head comment naming the leak line literally; the book.ts import the swap forgot).
- **Gates:** scoped tsc 0 (tsconfig.fphys-ch01.json); bun run lint 0 errors (70 pre-existing warnings, none on the new files); lib:pack v38 PASS 807 lessons (+6 exactly off the 801 baseline); routes 200 x8; e2e-fphys1.sh **306 PASS / 0 FAIL** (all six lessons x light-1280 + mobile-390 + dark, quiz 5/5 LIVE on all six pinned keys, KaTeX floors 40/20/25/12/45/15 exceeded, rasters loaded, solutions expanded, zero console errors, zero overflow); the amendment-16 SVG overlap audit caught FIVE real label defects (1.3: the 109.9 bar label crossing the chart title/subtitle and the subtitle crossing the bar's top edge; 1.4: two SMUDGE/SELF-HALO white-on-white labels riding the saturated red bar) — all five fixed at the part sources (the 109.9 label moved inside its bar; the subtitle lifted; the red-bar labels rebuilt as no-halo bold-white via a concatenation helper after the template-literal form tripped the assembler's byte-naive caret mask) and re-audited **0 issues across all six lessons**.
- **Ledgers:** SOURCE_LOG ground block (fphys-ch01-ground) + WORKLOG + PROGRESS chemistryRun13 + DETAILED_LOG + WORK_INVENTORY regenerated; pointer re-pointed to RUN 14 (physical-chemistry ch.2 'Thermodynamics Advanced (the fold)'). The STORAGE LAW: kech105 working copies ride in temporary-references/ (delete at the thermodynamics register's close). No token anywhere.
"""
wl = open(f"{ROOT}/WORKLOG.md", encoding="utf-8").read()
if "CHEMISTRY RUN 13 close" not in wl:
    with open(f"{ROOT}/WORKLOG.md", "a", encoding="utf-8") as f:
        f.write(worklog_entry)
    print("WORKLOG: run record appended")

# ---------------------------------------------------------------- DETAILED_LOG
detailed_entry = """
## 2026-12-13 — CHEMISTRY RUN 13 (detailed): physical-chemistry ch.1 'Chemical Thermodynamics' (whole-chapter 6-of-6 — the book OPENS, the shelf's second book)

- **SEAT 1.1 'The Enthalpy Ledger' (7,438 words, key [3,0,3,1,0]):** the ledger walls (open/closed/isolated); the first law as the balance line (701 - 394 = +307 J); the three expansion registers (free-expansion zero; constant-pex 8 L·atm = 810.6 J; reversible 39.37 L·atm = 3,988 J ≈ 3.99 kJ with the honest L·atm/SI two-route census); our own piston witness (1.00 bar, 2→6 L = −400 J exactly); H = U + pV and dH = qp; the dH−dU bridge (vapourisation 41.00 → 37.904 kJ/mol; the swimmer 44.01 → 41.53; the cyanamide −742.7 → −743.9 via dng = −0.5); the calorimetry-preview hand-off to 1.5.
- **SEAT 1.2 'Hess's Craft' (7,243 words, key [1,2,2,3,1]):** path independence and the 1840 record; the formation register (elements carry zero); THE BENZENE CYCLE (+48.51 endothermic — the sign its agent pulled back to the engine); the CH4 derivation (−74.8 with the forward check −890.3 EXACT); the ethanol derivation (−1644.49 + 1366.8 = −277.69 ≈ −277.7); the bond-enthalpy estimate (685 − 926 = −241 vs table −241.8) with the averages honesty; the fuel registers (glucose −2802.0, butane −2658.0); the CO two-route witness.
- **SEAT 1.3 'Entropy's Direction' (7,623 words, key [0,3,0,3,1]):** why heat needs a hill; the census reading of S° (diamond 2.4 < graphite 5.7; the gas > liquid > solid law; He 126.2 < Ne 146.3); phase entropies from dH/T (fusion 22.1, vapourisation 109.9 — the 4.98 ratio honesty) and the 298 K S-table route (118.9); reaction entropies (CH4 combustion −242.8; NH3 formation −198.1); the universe ledger (the iron-oxidation two-column: dS_surr +163.7 vs dS_sys −549.4 → the dG doorstep −1484.3); the third law's zero.
- **SEAT 1.4 'The Gibbs Engine' (6,555 words, key [2,1,0,3,0]):** the two drivers; the quadrant map with the flip lines; the limestone flip worked both routes (dH−TdS 130.4 vs the dGf table 131.4 — the within-a-kJ honesty; flip T = 178300/160.6 ≈ 1110 K); the K bridge (ozone +163 from Kp 2.47e−29 with the Lange corroboration 163.2; log K 2.38 → K = 2.4e2); the dGf table witnesses; the speed-vs-direction honesty (rust is dG-negative and glacial — kinetics owns speed); dG = dG° + RT ln Q named for the equilibrium chapter.
- **SEAT 1.5 'Thermochemistry: Heat Capacities and Reaction Enthalpies' (9,010 words, key [0,3,3,1,2]):** the Cp ladder (water 75.3/4.18 vs ice 36.8/2.04); the calorimetry craft (Al 1067 J; our own 7845 J water witness); the bomb method with THE HONESTY LABEL (the 20.7 kJ/K toy vs the real −393.5 register and the 1.58 K same-calorimeter comparison); Cp − Cv = R; the formation-sum law (methane −890.3 exact); the freezing path (−753 − 6030 − 368 = −7151 J); the fuel census in kJ per gram (butane 45.8, ethanol 29.7, glucose 15.6).
- **SEAT 1.R 'Unit 1 Completion Review' (5,552 words, key [3,2,3,0,1]):** the chapter map; all flagship witnesses re-run on the review plate; the law table; the craft census (which register answers which question); the doorstep (equilibrium's Q register, kinetics' speed, the ch.2 graduate fold).
- **Gates:** verify-book-fphys1 102/0 ALL GREEN; scoped tsc 0; eslint 0 errors; lib:pack v38 PASS 807 (+6); routes 200 x8; e2e-fphys1 306/0; SVG overlap audit 0/0/0/0/0/0 after the five-fix cycle; VLM no-watermark sweep 6/6.
"""
dl = open(f"{ROOT}/docs/project/DETAILED_LOG.md", encoding="utf-8").read()
if "CHEMISTRY RUN 13 (detailed)" not in dl:
    with open(f"{ROOT}/docs/project/DETAILED_LOG.md", "a", encoding="utf-8") as f:
        f.write(detailed_entry)
    print("DETAILED_LOG: run detail appended")

# ---------------------------------------------------------------- PROGRESS
prog_path = f"{ROOT}/docs/project/PROGRESS.json"
p = json.load(open(prog_path, encoding="utf-8"))
p["chemistryRun13"] = {
    "date": "2026-12-13",
    "fire": "23:35 IST chemistry lane (job 557871, trace cron-agent-loop-202612130205)",
    "work": "CHEMISTRY RUN 13: physical-chemistry ch.1 'Chemical Thermodynamics' OPENED AND CLOSED COMPLETE 6 of 6 — the shelf's second book goes on the shelf in a single fire. Step-0 pull 4ad99f0a->52c08173 (two stale ch.4 drafts backed up zero-loss); step-(a) trim (two leak lines); reference-scan-first ground (NCERT kech105 real book + LibreTexts/Lange/Chemguide/web cross-checks, SOURCE_LOG fphys-ch01-ground); pin_check_fphys1 98/98 green pre-prose (one orchestrator pin slip caught); six-seat swarm (three empty-response deaths relaunched green; 43,421 chapter words; keys 30310/12231/03031/21030/03312/32301 banked-disjoint); the seat 1.2 agent caught the orchestrator's benzene sign slip (engine wins: +48.51 endothermic); THE TEX-ESCAPE WALL fixed at part sources (fix_fphys1_tex3.py: 377 lone backslashes doubled, the RUN 12 bug class caught by live e2e); six z-ai rasters through the double NO-WATERMARK GATE (orchestrator composites + VLM 6/6); assemble_fphys1.py -> ch-01.ts 373,284 chars + book.ts swap + STATUS IN-PROGRESS; verify-book-fphys1 102/102; gates: scoped tsc 0, lint 0 errors, pack v38 807 (+6), routes 200 x8, e2e 306 PASS/0 FAIL, SVG overlap audit 0 x6 after the five-label-defect fix cycle (the amendment-16 SMUDGE/crossing class).",
    "pointer": "RUN 14: physical-chemistry ch.2 'Thermodynamics Advanced (the fold)' — partial molar quantities, chemical potential, activity, the phase rule.",
}
json.dump(p, open(prog_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("PROGRESS: chemistryRun13 added")

# ---------------------------------------------------------------- POINTER
ptr_path = f"{ROOT}/docs/project/CHEMISTRY_AUTHORING_POINTER.json"
ptr = json.load(open(ptr_path, encoding="utf-8"))
ptr["updated"] = "2026-12-13"
ptr["nextAction"] = (
    "CHEMISTRY RUN 14: physical-chemistry ch.2 'Thermodynamics Advanced (the fold)' OPENS — whole-chapter cadence per protocol: "
    "step-0 pull; read book.ts's planned ch.2 pool and TRIM honestly at the open (the RUN 13 step-(a) precedent; the pool's "
    "'Fields of advanced difficulty releasable only via the annual' line is the known trim candidate — fold honestly, never "
    "ship it as a heading); REFERENCE-SCAN-FIRST (the NCERT class 11 kech105 ground still rides + the graduate register needs "
    "a real book: the Atkins Focus 2/3 arc or a partial-molar/activity source from the Drive inventory + CHEMISTRY_TOC_SURVEY "
    "evidence + web cross-checks, minimum two independent references with at least one real book, log every source in "
    "SOURCE_LOG); verify-first (pin_check_fphys2.py green BEFORE any prose, quiz keys banked-disjoint via the live key census — "
    "scripts/fphys1_key_census.ts is the tool to copy); SPEC_CORE + one seat brief per lesson; swarm one agent per lesson with "
    "the three-instrument figure law + the NO-WATERMARK GATE absolute at AUTHORING time (both z-ai paths alive); THE TEX-ESCAPE "
    "LAW NOW BINDING ON EVERY SEAT: TeX commands inside single-quoted strings carry DOUBLED backslashes (\\times, \\Delta, \\,) "
    "— scripts/fix_fphys1_tex3.py is the audit tool; staged seats per v9.1; assembly + verifier + gates + close; ledger updates "
    "and push PER CHAPTER CLOSE. No riders pending (the RUN 13 close chain rode clean)."
)
ptr["lastCompleted"] = (
    "CHEMISTRY RUN 13 (2026-12-13, the 23:35 IST fire honored, job 557871, trace cron-agent-loop-202612130205): "
    "physical-chemistry ch.1 'Chemical Thermodynamics' OPENED AND CLOSED COMPLETE 6 of 6 in one fire — the registry's second "
    "book goes from planned to in-progress with its first chapter shut. Step-0 pulled 4ad99f0a->52c08173 clean (two stale "
    "ch.4 drafts backed up zero-loss); the step-(a) trim folded the two leak lines; the ground = NCERT kech105 (real book, "
    "downloaded + extracted) + LibreTexts/Lange/Chemguide/web cross-checks (SOURCE_LOG fphys-ch01-ground); pin_check_fphys1 "
    "98/98 BEFORE prose; the six-seat swarm landed 43,421 words (7,438/7,243/7,623/6,555/9,010/5,552; three empty-response "
    "deaths relaunched solo green; keys 30310/12231/03031/21030/03312/32301 banked-disjoint; seat 1.2's agent caught the "
    "orchestrator's benzene sign slip — engine wins, +48.51 endothermic); THE TEX-ESCAPE WALL (the RUN 12 bug class, caught "
    "live: single-backslash TeX eaten by JS string parsing) fixed at the part sources by fix_fphys1_tex3.py (377 doublings, "
    "the parts reverse-assembled from the untouched ch-01.ts to recover two broken fixer flights); six z-ai rasters through "
    "the double NO-WATERMARK GATE (orchestrator corner-zoom composites + VLM strict sweep 6/6); assemble_fphys1.py -> "
    "ch-01.ts 373,284 chars; verify-book-fphys1 102/102; gates: scoped tsc 0, lint 0 errors, pack v38 807 written (+6 "
    "exactly), routes 200 x8, e2e 306 PASS / 0 FAIL (quiz 5/5 x6 live), the amendment-16 audit 0 issues x6 after the "
    "five-label-defect fix cycle (the 109.9 crossing pair + two SMUDGE/SELF-HALO red-bar labels); tree clean at the close, "
    "no lesson in flight, all banks pushed."
)
json.dump(ptr, open(ptr_path, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("POINTER: re-pointed to RUN 14")

# ---------------------------------------------------------------- WORK_INVENTORY
r = subprocess.run(["bun", "run", "scripts/build_work_inventory.ts"], cwd=ROOT,
                   capture_output=True, text=True, timeout=240)
print("WORK_INVENTORY:", (r.stdout or r.stderr).strip().splitlines()[-1] if (r.stdout or r.stderr).strip() else "done")
