#!/usr/bin/env python3
"""update_ledgers_run35.py — ENG RUN 35 ledger updates (append-only, NEVER-FORK).

Updates: docs/project/PROGRESS.json (+engRun35 adjacent to engRun34),
WORKLOG.md + docs/project/WORKLOG.md (+the RUN 35 record),
DETAILED_LOG.md + docs/project/DETAILED_LOG.md (+the record),
SOURCE_LOG.md + docs/project/SOURCE_LOG.md (+the provenance note),
docs/project/ENG_AUTHORING_POINTER.json (-> RUN 36, theory-of-machines ch.1 ground).
WORK_INVENTORY regenerated separately via bun scripts/build_work_inventory.ts.
"""
import json
import re

ROOT = "/home/z/my-project/lock-in"

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

RUN_RECORD = """## 2026-12-23 — ENG RUN 35 (the 07:35 IST fire, job 551676, trace cron-agent-loop-202612231005) — STRENGTH-OF-MATERIALS ch.9 'Columns, Buckling and Energy Methods' CLOSED COMPLETE 4 of 4 AND THE BOOK FLIPS 'complete' — the SECOND engineering book closes (33 lessons, 9/9 chapters)

- **STEP-0 PULL:** the anonymous fetch timed out at 120 s (the known slow-fetch wall); the ONE sanctioned PAT fetch per the one-time-URL rule confirmed the earlier timed-out fetch had actually landed — the ff-merge rode HEAD abecc725 (HSS wh702) -> 9621be02 (the exam-gap RUN 45 + maths RUN 158 line, all lanes' work inside); tree clean at 9621be02.
- **THE CLOSE CHAIN (the RUN 34 deferral ridden first per DEBT-FIRST):**
- **JOB 1 — THE AMENDMENT-16 SVG AUDIT TO ZERO ON BOTH PASSES:** sm9_svg_harness.ts (new, the sm8 pattern) over all 33 chapter figures (6 body + 2/2/2/3 solution x som901..904) — the STATIC round banked 16 findings -> 0 (text-overflow nudges: somPF1 'STABLE' x 60->110 + 'restoring couple' shortened and re-seated at 128, somPF5 verdict line shortened + the I_z/I_y pill pair respaced cy 296/330 with the viewBox 280->346, somQF1 the r-pill cx 150->175 + viewBox 260->346 + pills respaced, somQF3 the two regime plates #fef3c7/#d1fae5 -> the DLD slate #e2e8f0 with the semantic color carried by the rings, somQF2/somQF7 the axis title y0+22->y0+30 + the cap labels re-placed (sigma_y = 250 to the line's left end, the 0.5-sigma label left, the Johnson read to lamX+135/pyJ+14), somQF5 the 'e' halo raised 214->194, somPF4 the sigma labels haloed at y+30 + the 6,000 kN crush line drawn BEFORE the bars, somPF6 the pill cx 430->500 + 'nL = 4.4934095' halo 228->240 + the four table-vs-exact lines haloed, somRF2 the 'P' end-anchored out of the formula pill, somRF4 the three 'approx ch.8' labels end-anchored inside their rows, somSF2 the 'epsilon' re-seated at (330,180) + three labels haloed over the curves, somSF3 the delta ledger split to three halo lines + 'stiffness decides'); then the GLYPH-ACCURATE live pass (agent-browser + audit-svg-overlaps.page.js on the rendered /tmp/sm9-svg-page.html) banked 53 findings -> 2 -> 0 on the second round (the last two: the 'restoring couple wins' re-seat clearing the deck-B strut, the som904 delta-max line left to x 220 clear of the panel edge) — THE LADDER 69 -> 0 ACROSS BOTH PASSES.
- **JOB 2 — TWO AT-SOURCE REPAIRS THE LADDER SURFACED:** (a) the som904 IF-curve mk() helper dropped somSDot's returned circle string — the three marker dots never rendered; now pushed; (b) THE RUN 33 somQF7 CONTAMINATION: a stale PRE-audit copy of som902's solution figure sat dead in part-som901.ts — declared twice, so the byte-pass-through assembly broke the module ('somQF7 has already been declared', the JOB 2 census crash caught it honestly); the stray block deleted, som902's fixed original is the only copy, and verify-sm-ch09.ts carries the new V45b duplicate-declaration guard so the class can never ship again.
- **JOB 3 — THE QUIZ-KEY DRIFT FOUND AND RE-SEATED (the RUN 32 drift class):** the four seats' live quiz keys carried the writers' indices ([1,2,2,1,3]/[1,3,1,2,1]/[1,0,1,1,1]/[1,0,1,2,2]) NOT the RUN 33 probed-FREE contract ([1,0,4,1,3]/[3,2,0,0,1]/[3,4,1,0,0]/[0,3,1,4,4] — probed FREE vs the LIVE 749-key census + the 29-key som bank) — reseat_sm9_keys.py (new, the reseat_sm8 pattern) swapped option CONTENTS per item (positions intact), re-seated the answers, remapped every explain's Option-N mention by the same permutation; pre-seat backups in /tmp; RE-SEAT VERIFIED live == contract; zero content changed.
- **JOB 4 — ONE DEAD-HELPER TYPO:** somRDot's template said cy="${cy}" (a helper never called in som903 — tsc caught it as TS2304 at the scoped gate); fixed to cy="${y}".
- **JOB 5 — assemble_sm9.py (new, the asm8 pattern):** ch-09.ts built 223,053 bytes byte-pass-through from the four wip parts (the WIP import strip + the registry ch.9 slug/title/summary read verbatim from book.ts's planned object); the job-2 census re-printed 6,140/6,011/6,056/6,051 = 24,258 counted words (byte-pass-through proven); book.ts ch.9 planned object swapped for the chapter9 import (status complete, plannedLessons [], lessons seated 9.1->9.2->9.3->9.4), the STATUS comment refreshed to the 9/9 census (33 lessons, 0 remaining) and THE BOOK-STATUS FLIP 'in-progress' -> 'complete'.
- **JOB 6 — verify-sm-ch09.ts (new, the verify-sm-ch08 pattern): 92/92 ALL GREEN** — the pin engine subprocess (pin_check_sm9.py 43/43), per-seat word floors, quiz keys seated + 5x5 + explains >= 60 + V6b ghost-Option guard, the exercise census 3/3/2/2/1/1 x4, figure floors 6+2/2/2/3 with the chapter total exactly 33, sources carry the real books, ids stable, the prereq chain resolved against ALL live ids (som-indeterminate-superposition -> 9.1 -> 9.2; -> 9.3 -> 9.4), id uniqueness all-books, THE BOOK-CLOSE audit (9/9 chapters complete, 33 lessons seated, book 'complete', registry match verbatim), the 33-key som bank (min spread >= 2 vs the 29 banked, pairwise >= 3, >= 4 distinct digits, ZERO all-books collisions across 732 distinct keys), the caret law 0, the DLD palette zero strays, exports seated once + the V45b guard, the book.ts slot + STATUS claims.
- **JOB 7 — scoped tsc (tsconfig.sm-ch09.json, the sm-ch08 pattern) CLEAN; scoped eslint CLEAN** (dependencies re-installed first — the recycled sandbox had no node_modules; 840 packages in 7.75 s).
- **JOB 8 — lib:pack: 1091 lessons written = 1087 (the RUN 45 push-record count) + 4 som** — the pointer's stale '1079' baseline (RUN 34-era, pre-HSS-RUN-12/anatomy) superseded by the live 1087 truth; pack verify PASS (269 books, 2172 chapters, 1091 lessons, pack v129, 8,397,570 words).
- **JOB 9 — BUILD EXIT 0 under the PACK LAW** (nothing else running, NODE_OPTIONS=2048, chrome + the standalone server killed first).
- **JOB 10 — prod-standalone routes 200 x6** (root + the som book + the four lesson routes).
- **JOB 11 — e2e-sm9.sh + e2e-sm9-lesson.page.js (new, the e2e-sm8 pattern; the ch.9 buckling/energy vocabulary census, svgAll >= 8): RUN TWICE, 156 PASS / 0 FAIL** (4 lessons x desktop-1280 / mobile-390 / dark; quiz 5/5 LIVE on the re-seated keys x12; 25-button sections x12; show-solution >= 5 x12; KaTeX 0 errors; no raw $ in prose; SVG text hygiene; the caret law 0 rendered; no overflow 390 AND 1280 x8; console errors 0 x12).
- **LEDGERS:** PROGRESS engRun35; both WORKLOGs + both DETAILED_LOGs appended (this record); both SOURCE_LOGs carry the provenance note (no NEW downloads this fire — the chapter's ground stands on RUN 33's banked scan); WORK_INVENTORY regenerated on the closed book; the pointer -> ENG RUN 36 (theory-of-machines ch.1 ground, the registry's THIRD engineering book).
- **NO-TOKEN LAW:** the PAT lived only inside the single-use HTTPS push URLs (never written to any file, config, log, message or commit, never echoed; push output credential-masked).
"""

SOURCE_NOTE = """## 2026-12-23 — ENG RUN 35 (the ch.9 close chain): no NEW sources this fire — the chapter's reference ground stands on RUN 33's banked scan (Beer, Johnston, DeWolf & Mazurek + Gere & Goodno via the downloaded book PDFs, the LibreTexts 15.1 column census, NPTEL IIT KGP lectures, GATE 2026 ME Section 2 — see the sm-ch09 entries above + docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md). The audit/re-seat/assembly/gate work touched no sources, downloaded no pages, generated no rasters — all 33 chapter figures are code-computed SVG on the DLD slate (amendment 12a's always-instrument for graphs and diagrams).
"""

POINTER = {
    "updated": "2026-12-23 (ENG RUN 35, the 07:35 IST fire — strength-of-materials ch.9 CLOSED COMPLETE 4 of 4 + THE BOOK FLIPS 'complete': the RUN 34 close chain ridden whole — the amendment-16 SVG audit to ZERO on both passes (static 16->0 + live 53->0 over all 33 figures), the somQF7 stray-duplicate contamination deleted + the V45b guard added, the quiz keys re-seated at source to the RUN 33 probed-FREE contract, assemble_sm9.py byte-pass-through ch-09.ts 223,053 bytes + the book.ts swap + the STATUS 9/9 refresh + THE BOOK-STATUS FLIP, verify-sm-ch09 92/92 ALL GREEN, scoped tsc + eslint CLEAN, lib:pack 1091 = 1087 + 4 verify PASS, build EXIT 0 under the PACK LAW, prod routes 200 x6, e2e-sm9 156 PASS / 0 FAIL; ledgers + WORK_INVENTORY regenerated; the SECOND engineering book closes at 33 lessons; pointer -> ENG RUN 36: theory-of-machines ch.1 ground)",
    "nextAction": "ENG RUN 36 (the next honored :35 IST fire on hours 1/7/13/19): the registry's THIRD engineering book — theory-of-machines ch.1 GROUND per the whole-chapter cadence: (1) REFERENCE-SCAN-FIRST — read docs/research/ENGINEERING_TOC_SURVEY.md's theory-of-machines arc + the Drive library temporary-references/inventory.json (the Theory of Machines / Kinematics canonical textbooks — Khurmi-Gupta, Rattan, Norton's Design of Machinery, Uicker et al.) + the library's written sibling books (the som book's ch.4 torsion register, the mechanics book's ch.6 friction) + the internet (NPTEL IIT lectures, GATE 2026 ME Section 3 'Theory of Machines' topics: kinematics of mechanisms, plane motion, velocity/acceleration diagrams, cams, gears, gear trains) — BOOKS AND INTERNET BOTH, minimum two independent references with at least one a real book, everything logged in SOURCE_LOG.md; (2) bank-first: TM_CH01_MASTER_PLAN.md (the registry's planned ch.1 lesson roster read verbatim from book.ts's planned ch.1 object) + the pin engine scripts/pin_check_tm1.py (every witness number engine-computed at double precision) + scripts/probe_tm1_keys.py quiz keys probed FREE vs the FRESH LIVE all-books census + the existing tm bank (if any) + seated_keys.json + per-seat SPEC files — commit + push the ground BEFORE any prose; (3) then the four-seat wave per the degraded-gateway ladder (wave -> fast-tier solo relaunches -> orchestrator-writes), STAGED SEATS written as each completes, floors 6,000 counted words + 6 body + >= 2 solution figures per seat. LAWS unchanged: bank-first, two-roads honesty, caret law, SVG-text escaping, amendment-16, study-never-reproduce, never touch the sibling lanes' files, FIRST-SHIPPED-STANDS, push at run end, the 35-minute law.",
    "fallback": "If the ground cannot complete inside the window: ship what is BANKED (the master plan + the engine + the probe + the specs), log the deferral in WORKLOG, and leave the seats for the next fire — a banked ground beats ungrounded prose. The Engineering shelf: engineering-mechanics COMPLETE; strength-of-materials COMPLETE (33 lessons, 9/9 chapters, book 'complete' since RUN 35); then theory-of-machines, machine-design, thermodynamics, ... one book at a time. Planning evidence: docs/research/ENGINEERING_TOC_SURVEY.md.",
    "sharedLedgers": "WORKLOG.md / PROGRESS.json / SOURCE_LOG.md / DETAILED_LOG.md / WORK_INVENTORY.json remain the SHARED ledgers — append Engineering-run entries to them (do not fork them); this pointer file carries ONLY the Engineering lane's WHAT-is-next. RESUME_POINTER.json stays the MATHS lane's pointer, CS_AUTHORING_POINTER.json the cs lane's, HSS_AUTHORING_POINTER.json the humanities lane's.",
    "lastCompleted": "ENG RUN 35 (2026-12-23, the 07:35 IST fire, job 551676, trace cron-agent-loop-202612231005): strength-of-materials ch.9 'Columns, Buckling and Energy Methods' CLOSED COMPLETE 4 of 4 (24,258 counted words: 6,140/6,011/6,056/6,051) AND THE BOOK FLIPS 'complete' — the SECOND engineering book closes (33 lessons, 9/9 chapters). The RUN 34 close chain ridden whole: the amendment-16 SVG audit to ZERO on BOTH passes (sm9_svg_harness.ts static 16->0; the agent-browser live bbox pass 53->2->0 over all 33 figures — the ladder 69->0), the somQF7 stray-duplicate contamination deleted from part-som901.ts (the assembly-breaking class; the V45b duplicate-declaration guard added to the verifier), the quiz-key drift re-seated at source (reseat_sm9_keys.py — the RUN 32 class: the writers' live keys carried [1,2,2,1,3]/[1,3,1,2,1]/[1,0,1,1,1]/[1,0,1,2,2] vs the RUN 33 probed-FREE contract [1,0,4,1,3]/[3,2,0,0,1]/[3,4,1,0,0]/[0,3,1,4,4]; contents swapped per item, explains remapped, RE-SEAT VERIFIED), the somRDot dead-helper typo fixed (tsc TS2304), assemble_sm9.py byte-pass-through ch-09.ts 223,053 bytes + the book.ts ch.9 swap + the STATUS 9/9 refresh + THE BOOK-STATUS FLIP 'in-progress' -> 'complete', verify-sm-ch09.ts 92/92 ALL GREEN (the pin engine 43/43 subprocess, the BOOK-CLOSE audit, zero all-books key collisions across 732 distinct keys), scoped tsc + scoped eslint CLEAN, lib:pack 1091 = 1087 + 4 verify PASS (the pointer's stale 1079 baseline superseded by the live 1087 truth), build EXIT 0 under the PACK LAW, prod-standalone routes 200 x6, e2e-sm9.sh 156 PASS / 0 FAIL (4 lessons x desktop/mobile/dark, quiz 5/5 x12 on the re-seated keys). No token in any file.",
}


def main():
    # 1. PROGRESS.json: insert engRun35 right before engRun34 (newest-first-ish)
    pp = f"{ROOT}/docs/project/PROGRESS.json"
    d = json.loads(READ(pp))
    entry = {
        "run": "engRun35",
        "date": "2026-12-23",
        "job": "551676",
        "fire": "07:35 IST scheduled (trace cron-agent-loop-202612231005)",
        "chapter": "strength-of-materials ch.9 'Columns, Buckling and Energy Methods' CLOSED COMPLETE 4 of 4 (24,258 counted words: som901 6,140 / som902 6,011 / som903 6,056 / som904 6,051) + THE BOOK FLIPS 'complete' — the SECOND engineering book closes (33 lessons, 9/9 chapters)",
        "seats": {
            "9.1": "som-euler-column-end-condition-census, 24 paras, 6,140 words, key [1,0,4,1,3] (re-seated to the RUN 33 contract)",
            "9.2": "som-slenderness-buckling-versus-crushing, 23 paras, 6,011 words, key [3,2,0,0,1] (re-seated), +somQF7 solution figure",
            "9.3": "som-castiglianos-theorem, 22 paras, 6,056 words, key [3,4,1,0,0] (re-seated), +somRF7 solution figure",
            "9.4": "som-strain-energy-and-impact-loading, 22 paras, 6,051 words, key [0,3,1,4,4] (re-seated), +3 solution figures",
        },
        "gates": "SVG dual audit 69->0 (sm9_svg_harness static 16->0 + the agent-browser live bbox pass 53->2->0), verify-sm-ch09 92/92 ALL GREEN (pin engine 43/43 subprocess + the BOOK-CLOSE audit + zero all-books key collisions), scoped tsc CLEAN, scoped eslint CLEAN, lib:pack 1091 = 1087 + 4 verify PASS, build EXIT 0 (PACK LAW, NODE_OPTIONS=2048), prod-standalone routes 200 x6, e2e-sm9 156 PASS / 0 FAIL (quiz 5/5 x12 on the re-seated keys, no overflow 390 AND 1280, console 0)",
        "repairs": "the somQF7 stray-duplicate contamination in part-som901.ts deleted (the assembly-breaking class; verify V45b guard added); the quiz-key drift re-seated at source (reseat_sm9_keys.py, the RUN 32 class — option contents swapped per item, explain Option-N mentions remapped, pre-seat backups in /tmp, RE-SEAT VERIFIED); the somRDot dead-helper cy typo fixed (tsc TS2304); the som904 IF-curve marker dots now rendered (mk() dropped somSDot's return)",
        "assembly": "assemble_sm9.py byte-pass-through ch-09.ts 223,053 bytes; book.ts ch.9 planned object -> the chapter9 import (complete, plannedLessons [], 9.1->9.2->9.3->9.4); STATUS comment -> the 9/9 census (33 lessons, 0 remaining); book status 'in-progress' -> 'complete'",
        "next": "ENG RUN 36: theory-of-machines ch.1 ground (the registry's THIRD engineering book) per the pointer — REFERENCE-SCAN-FIRST, bank-first, then the seat wave",
    }
    items = list(d.items())
    out = {}
    inserted = False
    for k, v in items:
        if k == "engRun34" and not inserted:
            out["engRun35"] = entry
            inserted = True
        out[k] = v
    if not inserted:
        out = {"engRun35": entry, **out}
    WRITE(pp, json.dumps(out, indent=1, ensure_ascii=False) + "\n")
    print(f"PROGRESS.json: engRun35 inserted ({'before engRun34' if inserted else 'at head'}), {len(out)} keys")

    # 2. both WORKLOGs + both DETAILED_LOGs: append the record
    for p in (f"{ROOT}/WORKLOG.md", f"{ROOT}/docs/project/WORKLOG.md",
              f"{ROOT}/DETAILED_LOG.md", f"{ROOT}/docs/project/DETAILED_LOG.md"):
        s = READ(p)
        if "ENG RUN 35 (the 07:35 IST fire" in s:
            print(f"{p}: RUN 35 record already present — append skipped (idempotent)")
            continue
        if not s.endswith("\n"):
            s += "\n"
        WRITE(p, s + "\n" + RUN_RECORD + "\n")
        print(f"{p}: RUN 35 record appended")

    # 3. both SOURCE_LOGs: append the provenance note
    for p in (f"{ROOT}/SOURCE_LOG.md", f"{ROOT}/docs/project/SOURCE_LOG.md"):
        s = READ(p)
        if "ENG RUN 35 (the ch.9 close chain)" in s:
            print(f"{p}: RUN 35 note already present — append skipped (idempotent)")
            continue
        if not s.endswith("\n"):
            s += "\n"
        WRITE(p, s + "\n" + SOURCE_NOTE + "\n")
        print(f"{p}: RUN 35 provenance note appended")

    # 4. the pointer -> RUN 36
    pp2 = f"{ROOT}/docs/project/ENG_AUTHORING_POINTER.json"
    WRITE(pp2, json.dumps(POINTER, indent=2, ensure_ascii=False) + "\n")
    print("ENG_AUTHORING_POINTER.json -> RUN 36 (theory-of-machines ch.1 ground)")

    # 5. zero-marker sanity on the touched ledgers (the LINE-LEADING law —
    # mid-line historical quotes are the documented legitimate-quote trap)
    for p in (f"{ROOT}/WORKLOG.md", f"{ROOT}/docs/project/WORKLOG.md",
              f"{ROOT}/DETAILED_LOG.md", f"{ROOT}/docs/project/DETAILED_LOG.md",
              f"{ROOT}/SOURCE_LOG.md", f"{ROOT}/docs/project/SOURCE_LOG.md"):
        s = READ(p)
        bad = [ln[:40] for ln in s.splitlines()
               if re.match(r"^(<{7}|>{7}|={7})( |$)", ln)]
        assert not bad, f"{p}: line-leading merge markers found {bad}"
    print("zero-marker sanity (line-leading law): PASS on all six ledgers")


if __name__ == "__main__":
    main()
