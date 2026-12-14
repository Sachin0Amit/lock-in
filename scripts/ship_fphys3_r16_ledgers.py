#!/usr/bin/env python3
"""ship_fphys3_r16_ledgers.py — CHEMISTRY RUN 16 ledger shipper:
PROGRESS += chemistryRun16; SOURCE_LOG prepend (the ch.3 raster instrument
census); WORKLOG + DETAILED_LOG append (the run block + push record stub);
pointer updated by the caller afterwards."""
import json
import os

ROOT = "/home/z/my-project/lock-in"
P = os.path.join(ROOT, "docs/project/PROGRESS.json")
SL = os.path.join(ROOT, "SOURCE_LOG.md")
WL = os.path.join(ROOT, "WORKLOG.md")
DL = os.path.join(ROOT, "docs/project/DETAILED_LOG.md")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

# ---------- PROGRESS ----------
prog = json.load(open(P))
prog["chemistryRun16"] = {
    "date": "2026-12-14",
    "run": "CHEMISTRY RUN 16 (job 557871, the 05:35 IST fire, trace cron-agent-loop-202612140805)",
    "deliverable": "physical-chemistry ch.3 'Chemical Equilibrium' CLOSED COMPLETE 4 of 4 — ch-03.ts assembled (255,849 chars) from the RUN 15 banked seats, book.ts swapped (chapter3 import + status complete + plannedLessons folded out, 9 planned chapters remain), STATUS refreshed; the full RUN-16 rider ladder paid: tex sweep, harnesses, 4 double-gated rasters, assembly, verifier, pack, routes, amendment-16 audit to 0, e2e 204/204",
    "rider1": "tex-escape sweep clean (0 residuals x4, fix_fphys3_tex.py) + gen_fphys3_harnesses.py emitted v-fphys301..304 and ALL GREEN 59/51/49/53 = 212/212 after the RUN-15-residue repairs: seat 3.2's three exercise-solution figures were BARE description strings (the countLessonWords-crash class) — the three real SVGs built at source (the HI ICE ledger walk, the lime-kiln two-vessel register, the forward-run quadratic walk with the crossed-circle discarded root) wrapped as proper {caption, svg} objects (302: 6,183 words counted after the repair); 3.1's four body-figure 'Figure N —' caption prefixes stripped at source (the P11b law the RUN 15 audits could not see); the fphysL svg wrapper widened to string | string[] (four TS2345s fixed at the part source)",
    "rider2": "the 4 rasters generated (gen_fphys3_rasters.py, instrument (b) z-ai: fphys-3-1-reactor / fphys-3-2-bench / fphys-3-3-field / fphys-3-4-furnace under /figures/physical-chemistry/) and cleared the DOUBLE NO-WATERMARK GATE: orchestrator corner-zoom composites (wm_composites_fphys3.py, /tmp/fphys3-wm-A..D.jpg all inspected clean) AND the z-ai vision strict sweep 4/4 PASS (Q1 no marks, Q2 no text, Q3 clean photoreal)",
    "rider3": "assemble_fphys3.py built ch-03.ts (import strip, section-const renames lessonFphysL/M -> 302/303, helper disjointness asserted, leak lines asserted absent x3, ASSEMBLE_FPHYS3_FORCE) + swapped book.ts + refreshed STATUS; the caret/TeX gates run on the EVALUATED strings (the source-level $-masking false-positives on SVG template literals carrying ${...} interpolation — the RUN 15 arbiter carried into the assembler and the verifier's Z13/Z16/Z17)",
    "rider4": "verify-book-fphys3.ts grown from the fphys2 pattern (78 checks): ENGINES x4 re-run green as subprocesses + PASS-THROUGH x4 (deep JSON compare incl. the renamed 3.2/3.3) + the Z census (identities, word floors 6586/6183/7025/6348 = 26,142 chapter words, keys 23011/32010/01322/03201 pinned + pairwise distinct + DISJOINT FROM THE LIVE 855-key bank minus this chapter, prereq chains resolve to written lessons, book integration 12 chapters with ch.3 complete in order, global id uniqueness, palette + KaTeX evaluated-string laws, tones census insight/warn/exam/historical, no Figure-N prefixes); scoped tsc tsconfig.fphys-ch03.json 0; full lint 0 errors (96 standing warnings); lib:pack + lib:check PASS — 863 lessons (+4 exactly on the pre-fire 859, the figures lane's RUN 39 had taken 852 -> 859), 6,652,476 words (+26,142 exactly); routes 200 x4 + book on the PROD-STANDALONE (the nested-root fix + static/public copies carried)",
    "rider5": "the amendment-16 SVG audit (audit-fphys3-svg.sh, solutions expanded): 3.1 opened at 1 TEXT/TEXT issue, 3.2 at 7, 3.3 at 0, 3.4 at 3 — ALL fixed at the part sources in two rounds (3.1's crossing label lifted clear; 3.2's ladder value labels dropped below the marker circles, the kiln's 'net change stops'/'CO2 builds' relocated, the forward-run strikethrough re-expressed as a crossed-circle chip left of the text with the wall reason moved clear; 3.4's three footer rows re-spaced y 396 -> 412 with viewBox 400 -> 424) — re-assembled, repacked, re-served, re-audited 0 issues x4",
    "e2e": "e2e-fphys3.sh (gen_fphys3_e2e.py): 204 PASS / 0 FAIL (4 lessons x desktop-1280/mobile-390/dark x 17 checks; quiz 5/5 LIVE on [2,3,0,1,1]/[3,2,0,1,0]/[0,1,3,2,2]/[0,3,2,0,1]; KaTeX floors honestly re-derived mid-run — the gen-time census counted $ CHARACTERS (160/48/34/28), the live-pair contract is half that (80/24/17/14), floors re-set 76/22/16/13 against the live nodes exactly as RUN 15 re-derived fphys-21; KaTeX errors 0; raw $ 0; figures body 4 / svgAll 6+ per lesson; rasters load after scroll-into-view; vocab 40+ hits; no overflow at 390 AND 1280; console 0; Sol. pills expanded; dark green)",
    "bank": "the four seat files + pin engine 48/48 + key census + SPEC_CORE + the five rider scripts (fix_fphys3_tex.py, gen_fphys3_harnesses.py, gen_fphys3_rasters.py, wm_composites_fphys3.py, assemble_fphys3.py) + verify-book-fphys3.ts + the e2e battery (gen_fphys3_e2e.py, e2e-fphys3.sh, four e2e-fphys-3*.page.js) + audit-fphys3-svg.sh + tsconfig.fphys-ch03.json banked TRACKED (recycle-proof); the four rasters on disk under public/figures/physical-chemistry/",
    "ledger": "WORKLOG + SOURCE_LOG + DETAILED_LOG + WORK_INVENTORY regenerated; pointer -> RUN 17 ch.4 'Ionic Equilibria' (the 10-seat pool honestly re-derived at the open)",
}
json.dump(prog, open(P, "w", encoding="utf-8"), indent=1, ensure_ascii=False)
print("PROGRESS += chemistryRun16")

# ---------- SOURCE_LOG ----------
source_block = """## CHEMISTRY RUN 16 (2026-12-14) — fphys-ch03 close-chain provenance (key: fphys-ch03-rasters)

- **Chapter instrument census:** FOUR rasters, all instrument (b) z-ai generations (the generation path alive this fire) — reactor (the sealed bench-scale steady-state vessel with the pale sample window), bench (the deepening amber solution mid-reaction), field bench (the brown NO2/N2O4 sealed vessel + syringe piston + water jacket + iron-filings dish), furnace (the glowing ammonia converter row) — prompts banked in scripts/gen_fphys3_rasters.py, NO text/labels inside any raster (labels live in the surrounding SVG/HTML/captions; the prose already banked in RUN 15 referenced all four scenes). NO-WATERMARK GATE passed twice per raster: the orchestrator native-resolution + four-corner-zoom composite inspection (scripts/wm_composites_fphys3.py -> /tmp/fphys3-wm-A..D.jpg, all four clean) AND the z-ai vision strict sweep 4/4 PASS (verdicts parsed from the JSON: Q1 no watermark/logo/credit/overlay, Q2 no readable in-scene text, Q3 clean photoreal). No instrument-(c) internet downloads this chapter, so no licence notes.
- **The reference ground stands from RUN 15** (SOURCE_LOG key fphys-ch03-ground, both copies): NCERT class 11 Unit 6 'Equilibrium' (kech106 — the HI manipulation ladder, the N2O4 400 K and PCl5 380 K registers, the Le Chatelier statement, the Haber optimum 500 C / 200 atm / Fe at ~100 Mt/yr, the CaCO3 register) + DeVoe 'Thermodynamics and Chemistry' 11.7/11.8/11.9 (LibreTexts mirror, CC BY 4.0 — DrG = (dG/dxi), DrGo = -RT ln K, the DeVoe Le Chatelier wording, the inert-gas const-V caution, the sodium-acetate differential-vs-integral edge) + CHEMISTRY_TOC_SURVEY as the third pole. No new fetches this fire (the close chain needs no new ground; the two-independent-references law carried from the open).

"""
sl = READ(SL)
WRITE(SL, source_block + sl)
print("SOURCE_LOG prepended (fphys-ch03-rasters)")

# ---------- DETAILED_LOG ----------
detailed = """

## CHEMISTRY RUN 16 (2026-12-14, 05:35 IST fire): physical-chemistry ch.3 'Chemical Equilibrium' CLOSED COMPLETE 4 of 4 — the RUN 15 bank + the full rider ladder paid in one fire
step-0: 4ad99f0a..fb987ff0 ff-pulled (the stale fchem-ch04-wip untracked debris rescued to /home/z/my-project/stale-backup/20261214-chemrun-step0 then merged past; the tracked RUN 9/10 versions restored byte-clean).
rider 1: fix_fphys3_tex.py 0/0; gen_fphys3_harnesses.py -> 212/212 after repairs (302's three bare-string solution figures rebuilt as real SVGs — ICE walk / lime-kiln / forward-run quadratic with the crossed-circle discarded root; 301's four 'Figure N' caption prefixes stripped; fphysL widened to string | string[] for four TS2345s).
rider 2: gen_fphys3_rasters.py 4 rasters; wm_composites_fphys3.py + z-ai vision strict 4/4 PASS (the double NO-WATERMARK GATE).
rider 3: assemble_fphys3.py -> ch-03.ts 255,849 chars + book.ts swap + STATUS (evaluated-string caret/TeX arbiter carried).
rider 4: verify-book-fphys3.ts 78/78 (live-bank disjointness incl.); tsc.fphys-ch03 0; lint 0 errors; lib:pack 863 (+4 on 859) / 6,652,476 words (+26,142); routes 200 x4 + book on the prod-standalone (nested-root fix carried).
rider 5: audit-fphys3-svg.sh two rounds to 0 issues x4 (3.1 one label lift; 3.2 seven fixes — ladder labels below the circles, kiln labels relocated, strike -> crossed-circle chip; 3.4 three footer rows y 396 -> 412 / viewBox 424); e2e-fphys3.sh 204/204 (KaTeX floors re-derived mid-run: $-chars/2 = the live-pair contract, floors 76/22/16/13).
ship: ledgers written; WORK_INVENTORY regenerated; pointer -> RUN 17 ch.4 'Ionic Equilibria'.
push: recorded in WORKLOG below.
"""
dl = READ(DL)
WRITE(DL, dl + detailed)
print("DETAILED_LOG appended")

print("ship done (WORKLOG + pointer written by the caller)")
