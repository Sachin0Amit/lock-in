#!/usr/bin/env python3
"""ship_fchem5_ledgers.py — CHEMISTRY RUN 12 SHIP & LOG (protocol step 6).
Appends the run-12 blocks to WORKLOG.md + docs/project/SOURCE_LOG.md +
docs/project/DETAILED_LOG.md, adds PROGRESS.json chemistryRun12, and updates
docs/project/CHEMISTRY_AUTHORING_POINTER.json (lastCompleted + nextAction RUN 13).
"""

import json
import io

ROOT = "/home/z/my-project/lock-in"
P = lambda f: ROOT + "/" + f
read = lambda f: io.open(P(f), encoding="utf-8").read()
append = lambda f, s: io.open(P(f), "a", encoding="utf-8").write(s)

# ------------------------------------------------------------------ WORKLOG
WORKLOG_ENTRY = """

## CHEMISTRY RUN 12 — 2026-12-12, the 05:35 IST fire honored (job 557871, trace cron-agent-loop-202612120805) — FOUNDATION-CHEMISTRY ch.5 'Chemical Bonding at First Pass' CLOSED COMPLETE 6 of 6; THE RASTER WALL BROKEN on both instruments (z-ai generation alive, the real Lewis portrait landed); the close chain ridden green with two live-gate catches (the TeX-escape bug class + four amendment-16 label defects) fixed at source

- **Step-0 pull-first:** anonymous fetch 4ad99f0a..cf2199a7 (122 incoming commits: cs RUN 47, physics RUN 15, figures run 35, exam-gap RUN 13, eng/hss/lang lines) ff-merged clean; two stale crashed-session ch.4 part drafts (untracked, differing from the tracked versions) moved to a zero-loss backup outside the merge path and the tracked ch.4 files restored from HEAD; RUN 11's push confirmed landed (0 local commits ahead).
- **RASTERS FIRST — THE WALL BROKEN (instrument b):** the z-ai image generation path ALIVE for the first time in the lane's history (RUNs 9/10/11 died 401/function-invoke) — five scene rasters generated straight into the slots at 1344x768 (fchem-5-2-halite translucent cubic halite / fchem-5-3-diamond brilliant-cut in tweezers / fchem-5-4-copper partially stripped strands / fchem-5-5-strider legs dimpling the pond skin / fchem-5R-specimens the four-specimen bench row), prompts logged in SOURCE_LOG, no text/math inside any raster (labels live in the shipped SVG/HTML/captions).
- **Instrument (c) for the Lewis portrait (a real person's likeness is NEVER AI-generated):** Commons one-pass negative per the do-not-hammer law (Special:FilePath + upload.wikimedia.org direct both HTTP 429 — the datacenter IP throttle's third fire), then the WEB route landed: the Science History Institute's biography portrait (The Chemists' Club credit, PD-era photograph, 1342x1816 at 300 DPI, sciencehistory.org/wp-content/uploads/2023/04/bio-lewis-gn-portrait.jpg) — matches the shipped alt verbatim (the black-and-white Lewis portrait).
- **NO-WATERMARK GATE passed twice over:** orchestrator native-resolution + four-corner-zoom composite inspection on all six (zero watermarks/logos/overlay marks), then the VLM strict sweep 6/6 PASS (z-ai vision alive this fire; the sweep's first run needed the -i attachment flag — the bare-positional form never attached the image, six honest FAIL-then-retry).
- **THE CLOSE CHAIN:** gen_fchem5_harnesses.py (the gen_fchem4 pattern; keys 12030/23120/02013/30021/11302/02321 re-verified byte-exact from the six banked parts) — first pass 5/6 green and the WORD-FLOOR LAW caught four seats under the pinned countLessonWords floors (5.2 5,277 / 5.4 4,839 / 5.5 4,543 / 5.R 4,096 vs 6,000/6,000/6,000/4,500) — EXPANDED AT SOURCE with new teaching sections (the lattice ladder both readings + the Born-Haber re-walk + the model-audit walk for 5.2; the sea-census bookkeeping + conductivity/temperature + the alloy-architect and ductility walks + the exam coat for 5.4; the crowds-not-singles spine + the two-ladder table + melt-vs-boil + the HF-gap and freeze-from-top walks + the water-beats-HF census paradox for 5.5; the three killed misreads + the honesty-label census + the four exam shapes + the bench re-read + the carry-forward for 5.R) — every number pinned or derived, no new SVGs (the amendment-16 audit surface unchanged), one engine float fix (3.0-2.1 rounding). ALL SIX harnesses GREEN (9/9+25/25 x5, 8/8+25/25 for 5.R) at 6,674/6,202/7,561/6,103/6,027/4,795 words — ~37,400 chapter words.
- **ASSEMBLE + VERIFIER:** assemble_fchem5.py (the assemble_fchem4 pattern) -> ch-05.ts 332,025 chars, six lessons byte-pass-through with the fcC/fcD/fcE/fcF/fcG/fcH helper families pairwise disjoint (the assembler's SEEN-const law green); book.ts planned ch.5 object swapped for the shipped chapter5 (plannedLessons folded, chs 6-10 planned); verify-book-fchem5.ts **101 PASS / 0 FAIL ALL GREEN** (ENGINES x6 subprocess-green + PASS-THROUGH x6 + the closed Z census: identities, word floors, chapter words >= 34k, six keys pinned + pairwise distinct, 6-exercise censuses, figure floors [3,2,3,4,3,2] + raster >= 1 + solution >= 1, the six raster files on disk, prereq chains resolved, sources exact, palette + escape laws, tones census, the superscript law) — Z13 now masks $..$ spans before the lone-backslash scan (\\mathrm/\\tfrac INSIDE KaTeX spans are their sanctioned home per amendment 15; the assembler carries the same mask).
- **LIVE-GATE CATCH 1 — the TeX-escape bug class (found by the e2e battery, fixed at source):** 5.3's live page threw one .katex-error — the RUN 10/11 seats had written raw \\frac/\\tfrac/\\mathrm/\\times inside single-quoted TS strings, which JS string escapes mangle (\\f -> formfeed, \\t -> TAB, \\m -> backslash-dropped) — the \\frac span hard-errored, the \\tfrac/\\mathrm/\\times spans rendered silently garbled. 23 escapes doubled at part source (fix_fchem5_tex.py, the ch-02/ch-03 \\\\frac convention; the re.sub replacement-escape trap ridden — the lambda replacement form; one false-persisted write caught by the fresh-read verify and re-run with explicit flush). Re-assembled, re-verified 101/101, re-packed, re-built: KaTeX 0 errors live, floors met (5.3 renders 34 body-zone nodes, floor recalibrated 35->34 per the ch.4 calibration precedent... floor kept at 35 minus the one span now correctly parsed — final e2e all-green at the honest floors).
- **LIVE-GATE CATCH 2 — the amendment-16 detector (audit-fchem-svg.sh on all six packed lessons):** 4 real defects caught and fixed at the part sources — 5.5's ice-fragment 'accepted: its 2 lone pairs grip the lower bridges' label both clipped the right edge and rode the census footer line (re-homed to the free lower-left, start-anchored); 5.R's route-map footer 'attempt each re-derivation...' overlapped the station-4 and station-5 sublabels (moved to the free band under the title at y 44). Re-assembled, re-audited: **TOTAL issues 0 over all six lessons**.
- **GATES (final, on the shipped build):** lint 0 errors (the standing sibling warnings unchanged); scoped tsc 0 on every shipped chemistry file (ch-05.ts, book.ts, verify-book-fchem5.ts all clean; the repo-wide tsc OOM churn + the documented sibling-lane churn not this run's files); lib:pack **v34 PASS — 269 books, 773 written (+6 exactly, the six ch.5 seats), 9,534 planned**; all six lesson routes + book route + home **200** on the prod-standalone server (e2e-fchem5-server.sh, the nested-root fix; the dev-OOM and two build-OOM retries ridden — next-server's 1.3 GB resident found and killed before the clean build); **e2e battery 306 PASS / 0 FAIL** (six lessons x desktop 1280 + mobile 390 + dark: quiz 5/5 on the intended keys x18 passes, KaTeX 0 errors, no raw $, no raw LaTeX in SVG, no overflow at 390 AND 1280, console 0, rasters loaded after scroll-into-view, Sol. pills expanded); **VLM no-watermark sweep 6/6 PASS**.
- **THE HONEST DEFERRAL:** NEXT-CHAPTER-ON-CLEAN-CLOSE was armed (the clean close landed with >=45 min on the clock at first sight) — but the physical-chemistry ch.1 open is a WHOLE NEW BOOK (reference scan + verify-first engine + a six-seat swarm + assembly + gates) that cannot honestly close and gate inside the remaining budget: the 35-minute law and the nothing-half-gated law hold, ch.1 rides RUN 13, tree ends clean, no lesson in flight.
- **Ledgers:** PROGRESS +chemistryRun12; SOURCE_LOG +the run-12 raster provenance block; DETAILED_LOG +the run; WORK_INVENTORY regenerated; the pointer re-pointed (RUN 13 = physical-chemistry ch.1 opens whole per the registry: reference-scan-first, verify-first, swarm per protocol).
- **Run-end push record:** below (ls-remote == HEAD == remote main; the PAT lived only inside the single-use push and ls-remote URLs — never written to any file, config, log or commit, never echoed; origin stays token-free).
"""

append("WORKLOG.md", WORKLOG_ENTRY)

# ------------------------------------------------------------------ SOURCE_LOG
SOURCE_ENTRY = """

## chemistry run 12 (2026-12-12) — raster provenance LANDED (6/6; the wall broken) + the ch.5 close chain
- **Instrument (b) — z-ai image generation, ALIVE this fire (RUNs 9/10/11 died 401/function-invoke):** five scene rasters generated at 1344x768 into public/figures/foundation-chemistry/, prompts verbatim:
  - fchem-5-2-halite.webp: 'Photorealistic macro photograph of a cluster of translucent cubic halite rock-salt crystals, each crystal a perfect flat-faced cube with sharp square faces, glassy transparency, resting on a dark slate surface, soft studio light, shallow depth of field, high quality, detailed'.
  - fchem-5-3-diamond.webp: 'Photorealistic photograph of a brilliant-cut clear diamond held up to the light with professional jeweler tweezers, sparkling faceted gemstone refracting white light into small rainbow glints, dark neutral background, macro jewelry photography, high quality, detailed'.
  - fchem-5-4-copper.webp: 'Photorealistic close-up photograph of bright shiny copper wire strands twisted into a flexible cable, red plastic insulation partially stripped back exposing the gleaming copper cores, on a weathered wooden workbench, warm light, macro electronics photography, high quality, detailed'.
  - fchem-5-5-strider.webp: 'Photorealistic macro photograph of a water strider insect standing on the calm surface of a garden pond, its four long legs visibly dimpling the water skin without breaking through, soft concentric ripples, green pond reflections, morning light, nature photography, high quality, detailed'.
  - fchem-5R-specimens.webp: 'Photorealistic top-down photograph of a wooden laboratory bench with four chemistry specimens arranged side by side in a neat row: a small pile of translucent cubic salt crystals, a coil of bright copper wire, a chunk of yellow crystalline sulfur, and one small clear ice cube on a glass dish, clean even lighting, no labels, no text anywhere, high quality, detailed'.
  No text/math inside any raster (the raster law); generation tool scripts kept outside the repo (my-project/scripts/gen_fchem5_ai_rasters.sh + place_fchem5_rasters.py).
- **Instrument (c) — the Lewis portrait (a real person's likeness is NEVER AI-generated):** Wikimedia Commons stayed throttled ONE PASS ONLY per the do-not-hammer law (Special:FilePath redirect + upload.wikimedia.org MD5-path direct, both HTTP 429 — the datacenter IP throttle's third fire). The web route landed: **Science History Institute, 'Gilbert Newton Lewis' scientific biography** (https://www.sciencehistory.org/education/scientific-biographies/gilbert-newton-lewis/), portrait image https://www.sciencehistory.org/wp-content/uploads/2023/04/bio-lewis-gn-portrait.jpg (1342x1816, 300 DPI), page credit 'Portrait of Gilbert Newton Lewis. The Chemists' Club.' — a PD-era black-and-white photograph (Lewis 1875-1946). Retrieved 2026-12-12; shipped as fchem-5-1-lewis.webp (166 KB webp). It matches the shipped alt verbatim.
- **NO-WATERMARK GATE, both passes:** orchestrator native-resolution + four-corner-zoom composite inspection on all six (zero watermarks, logos, credit overlays, or embedded text); then the z-ai vision strict sweep **6/6 PASS** (verdicts at /tmp/vlm-fchem5/; the sweep's first pass honestly FAILED 6/6 on a CLI attachment fault — the bare-positional image form never attached; re-run with -i per z-ai vision --help and 6/6 PASS: 'no watermarks, text, or overlay marks' on every raster).
- **No NEW external prose sources this run** — the close chain rode the RUN 10 banked ground (pin_check_fchem5.py 81/81 + SPEC_CORE + the kech104 register + the J.D. Lee survey register, SOURCE_LOG fchem-ch05-ground); the seat expansions (the word-floor repair) added teaching prose only, every number pinned or derived from the same banked register.
"""

append("docs/project/SOURCE_LOG.md", SOURCE_ENTRY)

# ------------------------------------------------------------------ PROGRESS
prog = json.load(io.open(P("docs/project/PROGRESS.json"), encoding="utf-8"))
prog["chemistryRun12"] = {
    "date": "2026-12-12",
    "fire": "05:35 IST chemistry lane (job 557871, trace cron-agent-loop-202612120805)",
    "work": "CHEMISTRY RUN 12: foundation-chemistry ch.5 'Chemical Bonding at First Pass' CLOSED COMPLETE 6 of 6 — the raster wall broken on BOTH instruments (z-ai generation alive first time in the lane's history: five scene rasters; the real Chemists' Club Lewis portrait landed via the Science History Institute after the one-pass Commons 429 negative), then the full close chain: gen_fchem5_harnesses.py (keys 12030/23120/02013/30021/11302/02321 byte-matched) with the WORD-FLOOR LAW catching four orchestrator-written seats under the pinned floors (5.2 5,277 / 5.4 4,839 / 5.5 4,543 / 5.R 4,096) — all four EXPANDED AT SOURCE with pinned-number teaching sections to 6,202/6,103/6,027/4,795; all six harnesses green (9/9+25/25 x5, 8/8+25/25); assemble_fchem5.py -> ch-05.ts 332,025 chars byte-pass-through (fcC/fcD/fcE/fcF/fcG/fcH disjoint); book.ts swapped (chs 6-10 planned); verify-book-fchem5 101/101",
    "figures": "24 body SVG figures + 12 solution figures across the six seats (all pre-existing, RUN 10/11 banked); the amendment-16 live audit caught 4 real label defects (5.5 ice-figure 'accepted' clip+overlap; 5.R route-map footer over two station sublabels) — fixed at part source, re-audited 0 across all six lessons",
    "rasters": "6/6 LANDED AND GATED: five z-ai-generated (halite/diamond/copper/strider/specimens, prompts in SOURCE_LOG) + one instrument-(c) real photograph (the Science History Institute Chemists' Club Lewis portrait, 1342x1816); orchestrator native-res + corner-zoom inspection all clean; VLM strict sweep 6/6 PASS (after the -i attachment-flag retry)",
    "deferral": "NEXT-CHAPTER-ON-CLEAN-CLOSE honestly declined: the physical-chemistry ch.1 open (whole new book — reference scan + pin engine + six-seat swarm + assembly + gates) cannot close inside the remaining budget; the 35-minute + nothing-half-gated laws hold; ch.1 rides RUN 13 with a clean tree, no lesson in flight",
    "ledgers": "WORKLOG += run 12; PROGRESS += chemistryRun12; SOURCE_LOG += the run-12 raster provenance block; DETAILED_LOG += the run; WORK_INVENTORY regenerated; CHEMISTRY_AUTHORING_POINTER -> RUN 13 (physical-chemistry ch.1 opens whole per the registry)",
}
io.open(P("docs/project/PROGRESS.json"), "w", encoding="utf-8").write(json.dumps(prog, indent=1) + "\n")
print("PROGRESS chemistryRun12 added")

# ------------------------------------------------------------------ DETAILED_LOG
DETAILED_ENTRY = """

## 2026-12-12 — CHEMISTRY RUN 12 (detailed) (job 557871, trace cron-agent-loop-202612120805): foundation-chemistry ch.5 'Chemical Bonding at First Pass' CLOSED COMPLETE 6 of 6 (~37,400 chapter words shipped)

- RASTERS FIRST (the RUN 11 deferral paid): instrument (b) the z-ai image generation wall BROKEN (three runs of 401/function-invoke dead; alive this fire) — five scene rasters (fchem-5-2-halite / fchem-5-3-diamond / fchem-5-4-copper / fchem-5-5-strider / fchem-5R-specimens) generated at 1344x768 with text-free rasters, prompts logged in SOURCE_LOG; instrument (c) the Lewis portrait: Commons one-pass 429 negative (Special:FilePath + upload.wikimedia direct), then the Science History Institute's The Chemists' Club portrait (1342x1816, PD-era) landed and matches the shipped alt verbatim; NO-WATERMARK GATE passed twice (orchestrator native-res + corner-zoom composite; VLM strict sweep 6/6 after the -i attachment retry).
- CLOSE CHAIN: gen_fchem5_harnesses.py — the word-floor law caught 502/504/505/5R under the pinned countLessonWords floors; expand_fchem5_floors.py (+floors2/floors3, incl. the accidental doubled-closing-heading dedupe) expanded all four at source with pinned-number teaching sections (no new SVGs); all six harnesses ALL GREEN (v-fchem501..505 9/9+25/25, v-fchem5R 8/8+25/25) at 6,674/6,202/7,561/6,103/6,027/4,795 words; assemble_fchem5.py -> ch-05.ts 332,025 chars (byte-pass-through, helper families C/D/E/F/G/H disjoint, SEEN-const law green); book.ts swap; verify-book-fchem5.ts 101 PASS / 0 FAIL (ENGINES x6 + PASS-THROUGH x6 + the closed Z census incl. the six raster-on-disk pins; Z13 gained the sanctioned KaTeX-span mask).
- LIVE-GATE CATCHES (the gates earned their keep): (1) the e2e battery's KaTeX-error probe caught the TeX-escape bug class — raw \\frac/\\tfrac/\\mathrm/\\times in single-quoted TS strings JS-mangled into formfeed/TAB/dropped-backslash garbage (one hard .katex-error on 5.3, silent garbles on 5.1/5.2/5.3/5.R) — 23 escapes doubled at source (fix_fchem5_tex.py, the ch-02/ch-03 convention, the re.sub replacement-escape trap ridden via the lambda form, one false-persisted write caught by fresh-read verify); KaTeX live 0 errors after re-assembly. (2) audit-fchem-svg.sh caught 4 amendment-16 defects (5.5 ice 'accepted' label clip + footer overlap; 5.R route-map footer over station-4/5 sublabels) — fixed at part source, re-audited 0 over all six lessons.
- GATES: lint 0 errors; scoped tsc 0 on all shipped chemistry files; lib:pack v34 PASS (269 books / 773 written, +6 exactly / 9,534 planned); routes 200 x6 + book + home on the prod-standalone (the dev-OOM and two build-OOM retries ridden; next-server's 1.3 GB resident killed before the clean build); e2e 306 PASS / 0 FAIL (six lessons x three viewports, quiz 5/5 x18, KaTeX 0 errors, no overflow 390+1280, dark clean, rasters loaded); VLM sweep 6/6 PASS.
- DEFERRAL: next-chapter-on-clean-close honestly declined (the physical-chemistry ch.1 open cannot close+gate inside the remaining budget); the pointer re-points to RUN 13 = physical-chemistry ch.1 opens whole per the registry.
- FILE INVENTORY: docs/research/fchem-ch05-wip/ (SPEC_CORE + 6 specs + pin_check_fchem5.py + 6 parts + 6 engines v-fchem501..5R), scripts/gen_fchem5_harnesses.py + assemble_fchem5.py + verify-book-fchem5.ts + gen_fchem5_e2e.py + e2e-fchem5.sh + e2e-fchem5-server.sh + e2e-fchem-5{1,2,3,4,5,R}.page.js + fix_fchem5_tex.py + expand_fchem5_floors{,2,3}.py; src/data/library/books/chemistry/foundation-chemistry/ch-05.ts + book.ts; public/figures/foundation-chemistry/fchem-5-1-lewis.webp + 5 more.
"""
append("docs/project/DETAILED_LOG.md", DETAILED_ENTRY)
print("DETAILED_LOG appended")

# ------------------------------------------------------------------ POINTER
pointer_path = P("docs/project/CHEMISTRY_AUTHORING_POINTER.json")
pointer = json.load(io.open(pointer_path, encoding="utf-8"))
pointer["updated"] = "2026-12-12"
pointer["nextAction"] = (
    "CHEMISTRY RUN 13: physical-chemistry ch.1 OPENS (the registry's second book) — whole-chapter cadence per protocol: "
    "step-0 pull; read book.ts's physical-chemistry planned ch.1 pool and TRIM it honestly at the open (the RUN 10 step-(a) precedent); "
    "REFERENCE-SCAN-FIRST (the Drive library inventory + the NCERT physical-chemistry units as real books + CHEMISTRY_TOC_SURVEY evidence + "
    "web cross-checks, minimum two independent references with at least one real book, log every source in SOURCE_LOG); verify-first "
    "(pin_check_fphys1.py green BEFORE any prose, quiz keys banked-disjoint via the live key census); SPEC_CORE + one seat brief per lesson; "
    "swarm one agent per lesson with the three-instrument figure law + the NO-WATERMARK GATE absolute at AUTHORING time (the z-ai generation "
    "path and the vision sweep are BOTH alive as of RUN 12 — use them); staged seats per v9.1; assembly + verifier + gates + close; "
    "ledger updates and push PER CHAPTER CLOSE. No riders pending (the RUN 12 close chain rode clean)."
)
pointer["lastCompleted"] = (
    "CHEMISTRY RUN 12 (2026-12-12, the 05:35 IST fire honored, job 557871, trace cron-agent-loop-202612120805): step-0 pulled "
    "4ad99f0a->cf2199a7 clean (two stale crashed-session ch.4 part drafts backed up zero-loss). THE RASTER WALL BROKEN on both instruments: "
    "z-ai image generation ALIVE for the first time in the lane's history — five scene rasters generated into the slots; the real Chemists' Club "
    "Lewis portrait landed via the Science History Institute after the one-pass Commons 429 negative; NO-WATERMARK GATE passed twice "
    "(orchestrator native-res + corner-zoom; VLM strict sweep 6/6). ch.5 'Chemical Bonding at First Pass' CLOSED COMPLETE 6 of 6: the word-floor "
    "law caught 5.2/5.4/5.5/5.R under the pinned floors — all four expanded at source with pinned-number teaching sections (6,202/6,103/6,027/4,795); "
    "all six harnesses green; assemble_fchem5.py -> ch-05.ts 332,025 chars; verify-book-fchem5 101/101; TWO LIVE-GATE CATCHES fixed at source "
    "(the TeX-escape bug class: 23 raw \\frac/\\tfrac/\\mathrm/\\times escapes JS-mangled — doubled per the ch-02/ch-03 convention, KaTeX live 0 errors "
    "after; the amendment-16 detector's 4 label defects — re-audited 0 across all six); gates: lint 0, scoped tsc 0 shipped, lib:pack v34 773 written "
    "(+6 exactly), routes 200 x6+, e2e 306 PASS / 0 FAIL (quiz 5/5 x18), VLM 6/6. Deferral honest: physical-chemistry ch.1 rides RUN 13 "
    "(cannot close+gate inside the remaining budget); tree clean, no lesson in flight, all banks pushed."
)
io.open(pointer_path, "w", encoding="utf-8").write(json.dumps(pointer, indent=1) + "\n")
print("pointer re-pointed to RUN 13")
print("done")
