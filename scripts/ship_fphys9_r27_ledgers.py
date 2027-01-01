#!/usr/bin/env python3
"""ship_fphys9_r27_ledgers.py — CHEMISTRY RUN 27 ledger ship: WORKLOG tail,
PROGRESS +chemistryRun27, SOURCE_LOG raster-pipeline entry, DETAILED_LOG tail,
the CHEMISTRY_AUTHORING_POINTER re-cut to RUN 28, WORK_INVENTORY regenerated
by the caller. Appends to the SHARED ledgers — never forks them."""
import json
import os

ROOT = "/home/z/my-project/lock-in"
READ = lambda p: open(os.path.join(ROOT, p), encoding="utf-8").read()
APP = lambda p, s: open(os.path.join(ROOT, p), "a", encoding="utf-8").write(s)

RUN_ENTRY = """
## 2027-01-01 — CHEMISTRY RUN 27 (the 05:35 IST fire, job 593297, trace cron-agent-loop-202701010805) — PHYSICAL-CHEMISTRY ch.9 'The Gaseous and Surface Registers' CLOSED COMPLETE 10 of 10: the RUN 26 riders PAID IN FULL (9.8 direct-write + 10 rasters + assembly + the full gate chain) and the book stands 9 chapters COMPLETE

- **STEP 0 pull-first honored:** anonymous ls-remote 4ad99f0a -> be21f191; local BEHIND, strays backed to /tmp/chem-strays-20270101 (fchem-ch04-wip + fchem4-rasters), hard-sync to FETCH_HEAD, pointer re-read from the fetched state.
- **SEAT 9.8 DIRECT-WRITTEN (the orchestrator-direct-write law, after 9.8's four empty gateway deaths in RUN 26):** part-fphys908.ts on its banked SPEC_CORE brief — 'Vapour Pressure, Surface Tension and Viscosity of Liquids' (id pchem-vapour-surface-viscosity, key [0,4,0,1,2], family f9H/g9H/fphys9H/t9h/l9h/b9h/c9h/d9h/a9h, raster fphys-9-8-raindrops.webp), **6,222 counted words** (verifier Z04.8), born-ELI5 with the three definition callouts carrying their five-year-old glosses, 4 body figures (the escape meter, the boiling ceiling walk, the stretched skin, the climb-and-drag panels) + 2 solution figures (the capillary ladder, the Poiseuille ledger), every number off the pinned register (vp 2.33 × 10³ Pa and γ 7.28 × 10⁻² N m⁻¹ at 20 °C, the capillary walks 29.7 → 59.4 mm under h = 2γcosθ/(ρgr), Poiseuille flow ∝ r⁴, 1 Pa·s = 10 poise, the boiling ceiling 1.013 × 10⁵ Pa at 373 K), quiz seated on [0,4,0,1,2].
- **RASTERS (rider 2):** gen_fphys9_rasters.py — ten z-ai scene generations matching each banked seat's opening story (fog/charcoal/milk/splash/sponge/soap/dew/raindrops/haber/crowd), PIL webp q88 at public/figures/physical-chemistry/; the ABSOLUTE NO-WATERMARK GATE run strict (wm-gate-fphys9b.sh, native-resolution PNGs): 9 native verdicts CLEAN + 9.10 verified through the VLM sweep's in-page raster close-up (vision strict, CLEAN) — **10/10 no watermark, no raster carries text or math**.
- **ASSEMBLY (rider 3):** assemble_fphys9.py (the assemble_fphys8 pattern) -> ch-09.ts (622,496 chars, 94 preamble consts disjoint) + book.ts swapped (chapter9 imported, the planned ch.9 pool folded out whole, STATUS refreshed to the RUN 27 close; chapters 10-12 still planned). The banked RUN 26 seats carried byte-pass-through; five at-source palette/label fixes landed this run: the banned blue hexes (#2563eb/#3b82f6) swapped to family hues in f9C/f9D/f9G/f9I/f9J, the 9.7 'stronger' label re-seated off its rung box, and the five white-O / three white-N / four white-CO / two white-bar labels re-voiced through new no-halo variants t9ap/t9gp/t9ip (the amendment-16 SMUDGE/SELF-HALO law).
- **GATES (all green on the FINAL build):** pin_check_fphys9.py **92/92 ALL GREEN**; verify-book-fphys9.ts **182/182 ALL GREEN** (pin subprocess, shipped==parts x10, the Z census: word floors 6,222-7,642 (chapter 67,663 words), the ten keys pairwise distinct + disjoint from the LIVE 1,216-key bank, quiz 5x5 with >=60-char explains + quiz LAST block, 6 exercises 2x3 census per seat, every solution a >=3-step chain or the 9.1 inline Sol./Now,/So,/Hence staircase, figure floors 4 body + 1 raster + 2 solution per seat, the ten raster files on disk, the prereq chain resolving to WRITTEN lessons, the no-leak law, callout tones, born-ELI5 markers 10/10, Cengage staircases 10/10, caret/raw-$ /TeX-escape laws, amendment-16 static 0); scoped tsc tsconfig.fphys-ch09.json **0 errors**; eslint **0 errors in the chemistry files** (15 pre-existing sibling-lane wip errors ride untouched); **lib:pack 1,226 written lessons (+10 EXACTLY over 1,216) + lib:check PASS**; **BUILD 0** (three exit-137 OOM walls ridden the honest way — servers + chrome killed, .next cache cleared, the 2560 cap held); **routes 200 x10** on the prod standalone; **e2e-fphys9.sh 450 PASS / 0 FAIL** (10 lessons x desktop 1280 + mobile 390 + dark, quiz 5/5 live on the shipped keys after the harness's quiz-section finder learned the site's new 'Check Yourself' header, the 9.1 inline-staircase solution form taught to the pill census, rasters scroll-loaded, overflow 0 at both widths); **amendment-16 audit 0 issues across all ten seats** after ONE at-source cycle (the audit caught 2/6/7 on 9.1/9.7/9.9 — all fifteen fixed at source and re-gated to 0/0/0); **VLM sweep 30/30 CLEAN light+dark+raster** after ONE at-source cycle (the judge caught raw $...$ KaTeX in 9.5's concepts chips — chips do not KaTeX-render — the three chips re-voiced to plain Unicode at source, re-built, re-judged CLEAN).
- **Ledgers:** PROGRESS +chemistryRun27; SOURCE_LOG +source:fphys9-rasters; WORKLOG + DETAILED_LOG this entry; WORK_INVENTORY regenerated. No token in any file.
"""

SRC_ENTRY = """
### source:fphys9-rasters — CHEMISTRY RUN 27 (2027-01-01)
- What: the ten ch.9 scene rasters (fphys-9-{1..10}-{fog,charcoal,milk,splash,sponge,soap,dew,raindrops,haber,crowd}.webp) generated with the z-ai image CLI (1344x768, no text/math/labels inside any raster per the three-instrument law), converted PIL webp q88 into public/figures/physical-chemistry/.
- Gate: the ABSOLUTE NO-WATERMARK GATE — z-ai vision strict at native resolution (scripts/wm-gate-fphys9b.sh): nine native verdicts CLEAN ('frame is clean'); the tenth (fphys-9-10-crowd.webp) verified through the VLM sweep's in-page raster close-up under vlm-judge-fphys9.py (vision strict, CLEAN — 'no visible watermark, logo'). No watermark, site logo, credit or readable text shipped in any raster.
- Registers re-quoted from the RUN 26 ground (SOURCE_LOG source:fphys-ch09-ground): LibreTexts A8 van der Waals table (live 2026-12-31), the NCERT class-11 unit-5 register (surface tension 7.28e-2 N/m and vapour pressure 2.33e3 Pa at 20 C), the NCERT class-12 unit-5 surface-chemistry register. No new external source this run; the chapter's two-reference law was discharged at the RUN 26 ground.
"""

PTR = json.loads(READ("docs/project/CHEMISTRY_AUTHORING_POINTER.json"))
PTR["updated"] = "2027-01-01"
PTR["nextAction"] = (
    "CHEMISTRY RUN 28 (the next honored fire): PHYSICAL-CHEMISTRY ch.10 'Spectroscopy Foundations' WHOLE — the whole-chapter cadence "
    "(2026-11-24) on the six planned lessons in book.ts (the EM Register Read; Beer-Lambert Computed; Rotational and Vibrational Tasters; "
    "The Electronic Preview; the characterisation-of-inorganic-compounds survey; the light-and-color basics — six seats, one agent per seat, "
    "the chapter closed COMPLETE in the run). SEQUENCE: (1) REFERENCE-SCAN-FIRST — two independent references minimum, one a real book when "
    "any exists (scan the vault docs/research/*, the Drive library per DRIVE_TOC_SURVEY.md, sibling books, the NCERT class-11/12 and class-12 "
    "spectroscopy registers; fetch first when nothing relevant is on disk; log all sources in SOURCE_LOG.md). (2) VERIFY-FIRST — grow "
    "pin_check_fphys10.py on the pin_check_fphys9.py pattern and pin EVERY number (the EM register c = 2.998 × 10⁸ m s⁻¹, the E = hν and "
    "c = λν walks, Beer-Lambert A = εbc computed walks, the rotational/vibrational taster registers, the selection-rule idea) before any "
    "prose; probe ten quiz keys FREE vs the live bank (the fphys9_key_census.ts pattern). (3) SWARM SPEC — SPEC_CORE.md on the fphys-ch09 "
    "pattern: born-ELI5 from the first draft (the seven laws + the Cengage anchors), the no-caret/raw-$ laws, figure plans for BODY + "
    "SOLUTION figures, the raster slot per seat, exact output paths, the helper-family lettering K (f9K…/t9k…) continuing the disjoint "
    "families. (4) STAGED SEATS — launch the six seats in one message; retry dead seats with SMALLER specs fast-tier; solo relaunch on "
    "empties; at persistent empties the ORCHESTRATOR DIRECT-WRITES on the banked specs (the RUN 27 9.8 precedent). (5) rasters z-ai → PIL "
    "webp q88 → the NO-WATERMARK GATE strict. (6) assemble_fphys10.py → ch-10.ts + book.ts swap; verify-book-fphys10.ts on the fphys9 "
    "pattern; scoped tsc tsconfig.fphys-ch10.json; lint; pack/check; BUILD 0; routes 200; e2e-fphys10.sh; amendment-16 audit 0; VLM sweep "
    "light+dark. (7) close ch.10 whole, ledgers + WORK_INVENTORY, push per chapter close; then ch.11 'Photochemistry and the Photophysical "
    "Register' (5 planned lessons) if the budget holds. STANDING: the 35-minute law binds — bank-first and honest deferral over half-gated "
    "chapters; never two chapters in flight."
)
PTR["lastCompleted"] = (
    "CHEMISTRY RUN 27 (2027-01-01, the 05:35 IST fire, job 593297, trace cron-agent-loop-202701010805): step-0 pulled 4ad99f0a -> be21f191 "
    "(hard-sync, strays backed aside); the RUN 26 riders PAID IN FULL — seat 9.8 'Vapour Pressure, Surface Tension and Viscosity of Liquids' "
    "ORCHESTRATOR-DIRECT-WRITTEN on its banked spec (6,222 words, born-ELI5, the pinned register quoted exactly, quiz on [0,4,0,1,2]); the "
    "ten seat rasters generated and through the NO-WATERMARK GATE (10/10 clean); assemble_fphys9.py -> ch-09.ts (622,496 chars) + book.ts "
    "swap (the planned pool folded out); verify-book-fphys9.ts 182/182 ALL GREEN (67,663 chapter words, ten keys distinct + bank-disjoint); "
    "scoped tsc 0; lint 0 chemistry errors; pack 1,226 written (+10) + check PASS; BUILD 0; routes 200 x10; e2e-fphys9.sh 450 PASS / 0 FAIL "
    "(quiz 5/5 live on the shipped keys x30 passes); amendment-16 audit 0 issues x10 seats after one at-source cycle (15 flags fixed at "
    "source: the banned blue hexes swapped in five families, one label re-seat, 14 white-on-saturated labels re-voiced through no-halo "
    "variants); VLM sweep 30/30 CLEAN after one at-source cycle (9.5's three KaTeX-wrapped concept chips re-voiced to plain Unicode); ch.9 "
    "CLOSED COMPLETE 10 of 10 — the book stands 9 chapters COMPLETE (chs 10-12 planned). Ledgers + WORK_INVENTORY shipped; no token in any "
    "file."
)

APP("WORKLOG.md", RUN_ENTRY)
APP("SOURCE_LOG.md", SRC_ENTRY)
APP("DETAILED_LOG.md", RUN_ENTRY)

prog = json.loads(READ("docs/project/PROGRESS.json"))
prog["chemistryRun27"] = {
    "run": "chemistryRun27",
    "date": "2027-01-01",
    "job": "593297",
    "fire": "05:35 IST scheduled (trace cron-agent-loop-202701010805)",
    "chapter": "physical-chemistry ch.9 'The Gaseous and Surface Registers' CLOSED COMPLETE 10 of 10 — the RUN 26 riders paid in full: 9.8 orchestrator-direct-written (6,222 words), 10 rasters through the no-watermark gate, assemble_fphys9.py -> ch-09.ts + book.ts swap, verify 182/182, tsc 0, pack 1,226 (+10), BUILD 0, routes 200 x10, e2e 450 PASS / 0 FAIL, audit 0 x10, VLM 30/30",
    "gates": "pin_check_fphys9 92/92; verify-book-fphys9 182/182; scoped tsc 0; eslint 0 chemistry errors; lib:pack 1,226 + check PASS; BUILD 0; routes 200 x10; e2e-fphys9 450/0; audit-svg-overlaps 0 x10; VLM 30/30 light+dark+raster",
    "lessonIds": ["pchem-real-gases-again", "pchem-adsorption-crafts", "pchem-colloid-census", "pchem-kinetic-molecular-speeds", "pchem-isotherm-crafts", "pchem-emulsions-surfactants-micelles", "pchem-intermolecular-forces-liquid-state", "pchem-vapour-surface-viscosity", "pchem-surfaces-interfaces", "pchem-maxwell-speeds"],
}
open(os.path.join(ROOT, "docs/project/PROGRESS.json"), "w", encoding="utf-8").write(json.dumps(prog, indent=1, ensure_ascii=False) + "\n")

open(os.path.join(ROOT, "docs/project/CHEMISTRY_AUTHORING_POINTER.json"), "w", encoding="utf-8").write(json.dumps(PTR, indent=2, ensure_ascii=False) + "\n")
print("ledgers shipped: WORKLOG, SOURCE_LOG, DETAILED_LOG, PROGRESS (+chemistryRun27), POINTER -> RUN 28")
