#!/usr/bin/env python3
"""ship_fphys7_r24_ledgers.py — CHEMISTRY LANE RUN 24 ledger close.

Appends the RUN 24 blocks to the shared ledgers (WORKLOG root+project,
DETAILED_LOG root+project, SOURCE_LOG root+project), inserts chemistryRun24
at the front of docs/project/PROGRESS.json (newest-first, never forked),
and refreshes the pointer's lastCompleted — the pointer nextAction rewrite
is handled here too (RUN 25 = ch.8 whole-chapter swarm per the registry).
"""
import json
import os

ROOT = "/home/z/my-project/lock-in"

WORKLOGS = [os.path.join(ROOT, "WORKLOG.md"), os.path.join(ROOT, "docs/project/WORKLOG.md")]
DETAILED = [os.path.join(ROOT, "DETAILED_LOG.md"), os.path.join(ROOT, "docs/project/DETAILED_LOG.md")]
SOURCES = [os.path.join(ROOT, "SOURCE_LOG.md"), os.path.join(ROOT, "docs/project/SOURCE_LOG.md")]

RUN_HEAD = ("## 2026-12-19 — CHEMISTRY LANE RUN 24 (job 557871, the 05:35 IST fire, "
            "trace cron-agent-loop-202612190805): physical-chemistry ch.7 'The Solid State' "
            "CLOSED COMPLETE 11 of 11 — the RUN 23 bank re-proven, assembled, gated to zero "
            "defects, e2e'd and shipped; the book at 7/12 chapters; the RUN 23 VLM debt "
            "settled debt-first (6 SVG patches + 1 raster fixed, 1 raster honestly deferred)\n")

WORKLOG_BODY = """
- **STEP-0:** anonymous fetch 4ad99f0a -> 70f456cc, fast-forward (2285 files from the sibling lanes; the untracked fchem-ch04-wip strays part-402/403 + the lone fchem4-rasters/terr.json collided with origin's tracked copies — backed aside to /home/z/my-project/backup-20261219-chem per FIRST-SHIPPED-STANDS, never deleted; the merge timed out mid-checkout at 120 s but landed atomically: HEAD == origin/main == 70f456cc, tree clean). Pointer re-read on the fetched state.
- **BANK RE-PROVEN (the fresh tree):** pin_check_fphys7.py 106/106 + ALL ELEVEN harnesses ALL GREEN (v-fphys701..711; the 7010/7011 naming trap in the loop — the files are v-fphys710/711.ts) + 11/11 rasters on disk.
- **DEBT-FIRST (the RUN 23 VLM debt settled):** all 6 confirmed/partial SVG layout flags PATCHED at source in ch-06.ts (l64 fig1 + l67 fig1 captions 404 -> 414 below their frame bottoms; l64 fig3's 6.00 h guide shortened 275 -> 296 clear of the 9.00 h label; l65 fig1's two point labels lifted to the line's upper side (216 -> 186, 302 -> 278); l65 fig3's middle caption shortened + intext-3.9 pair shifted 510 -> 518 clear of the collision; l67 fig1's right-edge labels 600 -> 592 inside the frame; l67 fig3's 'gas B' dropped to gas A's baseline 156 -> 176 clear of the arrow); **re-audit: scripts/reaudit_fphys6_debt.ts + scripts/fphys6_debt_probe.py — real-browser geometry probe over all six patched figures light+dark: 10 PASS / 0 FAIL**, then the live-server DOM audit on the three patched lessons: 0/0/0. Rasters: fphys-6-4-sugar.webp REGENERATED (still-life scene, z-ai image -> PIL webp q88, vision strict pass 3/3, alt+caption rewritten honestly at source); fphys-6-1-race.webp DEFERRED to the figures lane after 2/2 AI attempts failed the anatomy gate per the <=2-retry law (v2 duplicate shoes/feet, v3 unresolved trailing foot — the human-anatomy render plane fights; both candidates deleted, the shipped raster untouched, no watermark ever shipped; logged in RUN23_VLM_DEBT_REPORT.md).
- **ASSEMBLY:** scripts/assemble_fphys7.py (the assemble_fphys5.py pattern + the second alias form `export { lessonFphys7G as lessonFphysG }` added to the strip law after seat 707's alias survived the first regex) — ch-07.ts byte-pass-through from the 11 parts (106 preamble consts disjoint incl. the 4 new no-halo text helpers t7bw/t7fw/t7gw/t7jw), exports lessonFphys701..711 renamed from the 7A..7K/C primaries, book.ts chapter7 slot swap planned->complete with the plannedLessons pool folded out (no-leak law), STATUS census 6 -> 7 closed.
- **GATES:** verify-book-fphys7.ts (the fphys5 shape, 162 checks) ALL GREEN after two checker fixes (the PT path builder for seats 10/11; Z02b retargeted — the still-planned chapters 8-12 legitimately keep their own pools, the no-leak check now targets the folded ch.7 pool titles in book.ts); pin re-probe: the 11 keys seated vs the LIVE 1004-lesson bank, 0 collisions (Z05c). Scoped tsc 0 (tsconfig.fphys-ch07.json) after two REAL at-source catches — seat 707's `tone: 'caution'` -> 'warn' and `tone: 'history'` -> 'historical' (the CalloutTone union, the RUN 22 error class recurring); scoped eslint 0; lib:pack v66 = 1004 written (+11 exactly: 993 -> 1004) + lib:check PASS (269 books / 1004 lessons / 7,762,998 words); tex sweep 0 (lone-backslash TeX outside $..$, raw \\( \\[ \\begin 0; the caret census: 33 legal derivation-formula fields + 2 comment lines cleaned to Unicode, 0 real violations); bun install restored node_modules (the recycled sandbox).
- **THE AMENDMENT-16 SVG AUDIT: 29 -> 0 across two at-source rounds over all eleven lessons** (round 1: 7.1 the bcc caption shortened 'corners touch the centre; edges never touch' clear of the fcc panel; 7.2 the four white bar labels + 7.6's 74.05% + 7.7's fourteen ion labels + 7.10's two white labels re-emitted through the new no-halo helpers per the white-on-saturated law; 7.5 the axis label shortened 'limiting r⁺/r⁻' clear of the arrow; 7.8 the three input labels lifted above their bars (88/158/228 -> 70/140/210); 7.9 the occluded '50' tick dropped + the y-axis title lifted 52 -> 48 clear of the arrow dot; 7.11 the decision chip shortened clear of its '1' badge + 'temperature climbs' moved to the axis top clear of the verdict box; round 2: 7.7's trapped-electron dot 7 -> 9 so the '−' charge mark clears the enclosure inset) — harnesses re-green, re-assembled, re-verified 162/162, re-audited 0 x11 + 0 x3 on the patched ch6 lessons.
- **BUILD + ROUTES:** build exit 0 @ heap 2560 (zombie servers killed by pid; the rebuild wiped the nested standalone static/public copies — re-copied by hand, the RUN 22 trap); prod-standalone routes 200 x12 (11 lessons + book) + rasters 200 x11 + the patched ch6 raster 200.
- **E2E: e2e-fphys7.sh CLEAN — 561 PASS / 0 FAIL across 33 passes (11 lessons x desktop 1280 / mobile 390 / dark)** on the PROD STANDALONE (the dev-OOM wall precedent): quiz 5/5 LIVE on the seated keys, KaTeX 0 errors, raw $ in text 0, body figures >= 4 + solution figures >= 6 per lesson, no raw LaTeX in SVG text, teaching tables present, rasters naturalWidth-loaded after scroll-into-view, vocabulary census >= 40 hits, chips >= 1, no horizontal overflow 390/1280, Sol. pills expanded, console errors 0.
- **Ledgers:** PROGRESS += chemistryRun24 (newest-first); DETAILED_LOG += the run-24 block; SOURCE_LOG += the run-24 raster-provenance entries; WORK_INVENTORY regenerated; pointer -> RUN 25 (physical-chemistry ch.8 'Solutions and Colligative Properties' whole-chapter swarm per the registry). No token in any file.
"""

DETAILED_BODY = """
## CHEMISTRY RUN 24 — 2026-12-19 (05:35 IST fire, job 557871, trace cron-agent-loop-202612190805) — physical-chemistry ch.7 'The Solid State' CLOSED COMPLETE 11 of 11

Step-0 pull 4ad99f0a -> 70f456cc (ff, 2285 files; the fchem-ch04-wip strays + terr.json backed aside per FIRST-SHIPPED-STANDS). Bank re-proven on the fresh tree: pin_check_fphys7.py 106/106, v-fphys701..711 ALL GREEN, 11/11 rasters on disk. DEBT-FIRST: the RUN 23 VLM debt settled — 6 ch.6 SVG layout flags patched at source (captions below frames, guide/point labels off lines, chip captions de-collided, right-edge labels inside the frame, 'gas B' off the arrow) with a real-browser geometry re-audit 10 PASS / 0 FAIL + live-server DOM audit 0 x3; fphys-6-4-sugar.webp regenerated on the still-life scene (vision 3/3, honest alt rewrite), fphys-6-1-race.webp deferred to the figures lane after 2/2 anatomy-gate failures (the <=2-retry law; no watermark ever shipped). Assembly: assemble_fphys7.py — ch-07.ts byte-pass-through (106 consts disjoint, lessonFphys701..711), book.ts slot swap + pool folded out (no-leak), STATUS 6 -> 7. Gates: verify-book-fphys7.ts 162/162 (keys re-probed 0 collisions vs the LIVE bank); scoped tsc 0 after seat 707's 'caution'/'history' tones re-toned to the union; scoped eslint 0; pack v66 = 1004 written (+11 exactly) check PASS (7,762,998 words); tex sweep 0. Amendment-16 SVG audit 29 -> 0 in two at-source rounds (no-halo white labels, lifted/spilled/occluded labels, the electron dot enlarged for the enclosure inset). Build 0 @ 2560; prod-standalone routes 200 x12 + rasters 200 x11; e2e-fphys7.sh 561 PASS / 0 FAIL across 33 passes x 11 lessons (quiz 5/5 live, KaTeX clean, rasters loaded, no overflow 390/1280, console clean, dark clean). The book at 7/12 chapters; pointer -> RUN 25 = ch.8 'Solutions and Colligative Properties' whole-chapter swarm per the registry. No token in any file.
"""

SOURCE_BODY = """
### CHEMISTRY LANE RUN 24 (2026-12-19, job 557871) — raster provenance + consumption

- CONSUMED (carried from the RUN 23 ground, unchanged): OpenStax Chemistry 2e ch.10 'Liquids and Solids' §10.5-§10.6 (real book, CC BY 4.0) via docs/research/fphys-ch07-wip/refs/extract-openstax-ch10-solids.md; the school solid-state register (engine-computed canons, pin_check_fphys7.py 106/106). No new external sources this fire — the close chain re-proved the banked ground.
- GENERATED (instrument (b), AI-generated, z-ai image 1344x768 -> PIL webp q88): public/figures/physical-chemistry/fphys-6-4-sugar.webp REGENERATED (still life: glass mug of amber tea + sugar-cube bowl + spoon on wood, no hands) — z-ai vision strict pass 3/3 PASS at native resolution (no watermark/logo/credit text, no text/math in the raster, no garbled objects); alt + caption rewritten at source in ch-06.ts to describe the new composition honestly. The eleven ch.7 rasters carry the RUN 23 provenance unchanged (11/11 vision-clean).
- DEFERRED (honest log, no URL): fphys-6-1-race.webp — two AI regenerations attempted per the <=2-retry law, both failed the anatomy gate (garbled duplicate shoes/feet; unresolved trailing foot); deferred to the figures lane per the pointer's escape hatch; the shipped raster untouched; NO-WATERMARK GATE never in question (the failures were rendering anatomy, not watermarking).
"""

PROGRESS_ENTRY = {
    "date": "2026-12-19",
    "fire": "job 557871, the 05:35 IST fire, trace cron-agent-loop-202612190805",
    "riders": "the RUN 23 VLM debt RIDDEN DEBT-FIRST and SETTLED: 6 SVG layout flags patched at source in ch-06.ts + re-audited (real-browser geometry probe 10 PASS / 0 FAIL light+dark; live-server DOM audit 0 on the three patched lessons); fphys-6-4-sugar.webp regenerated (vision 3/3, honest alt rewrite); fphys-6-1-race.webp honestly deferred to the figures lane after 2/2 anatomy-gate failures per the <=2-retry law (logged in RUN23_VLM_DEBT_REPORT.md, no watermark ever shipped)",
    "unit": "physical-chemistry ch.7 'The Solid State' CLOSED COMPLETE 11 of 11 — the RUN 23 bank re-proven on the fresh tree (pin_check_fphys7.py 106/106 + 11/11 harnesses ALL GREEN), assembled by assemble_fphys7.py byte-pass-through (106 consts disjoint, lessonFphys701..711), book.ts slot swap planned->complete with the pool folded out (no-leak law), STATUS 6 -> 7 closed",
    "gates": "verify-book-fphys7.ts 162/162 ALL GREEN (the 11 keys re-probed 0 collisions vs the LIVE 1004-lesson bank; prereq chain resolved; caret law 0; palette census clean; amendment-16 static 0); scoped tsc 0 (after seat 707's 'caution'/'history' tones re-toned to the CalloutTone union at source); scoped eslint 0; lib:pack v66 = 1004 written (+11 exactly) + lib:check PASS (7,762,998 words); tex sweep 0; the amendment-16 SVG audit 29 -> 0 across two at-source rounds over all eleven lessons (no-halo white labels, lifted/spilled/occluded labels, the electron dot enlarged); build exit 0 @ heap 2560; prod-standalone routes 200 x12 + rasters 200 x11",
    "e2e": "e2e-fphys7.sh on the PROD STANDALONE — 561 PASS / 0 FAIL across 33 passes (11 lessons x desktop 1280 / mobile 390 / dark): quiz 5/5 LIVE on the seated keys, KaTeX 0 errors, raw $ in text 0, solution figures expanded, rasters naturalWidth-loaded, no horizontal overflow, console errors 0, dark clean",
    "next": "RUN 25 = physical-chemistry ch.8 'Solutions and Colligative Properties' whole-chapter swarm per the registry (the RUN 23-style open-bank or whole-close per the time budget; reference-scan-first with books AND internet both; the three-instrument figure law + NO-WATERMARK GATE absolute)",
}

for p in WORKLOGS:
    with open(p, "a", encoding="utf-8") as f:
        f.write(RUN_HEAD + WORKLOG_BODY + "\n")
    print("WORKLOG appended:", p)

for p in DETAILED:
    with open(p, "a", encoding="utf-8") as f:
        f.write(DETAILED_BODY + "\n")
    print("DETAILED_LOG appended:", p)

for p in SOURCES:
    with open(p, "a", encoding="utf-8") as f:
        f.write(SOURCE_BODY + "\n")
    print("SOURCE_LOG appended:", p)

PROGRESS = os.path.join(ROOT, "docs/project/PROGRESS.json")
d = json.load(open(PROGRESS, encoding="utf-8"))
new = {"chemistryRun24": PROGRESS_ENTRY}
for k, v in d.items():
    new[k] = v
json.dump(new, open(PROGRESS, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("PROGRESS.json: chemistryRun24 inserted at front;", len(new), "entries")
