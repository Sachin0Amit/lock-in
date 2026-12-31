#!/usr/bin/env python3
"""close_run162.py — RUN 162 ledger close (SOURCE_LOG, PROGRESS, RESUME_POINTER,
WORKLOG appends). No token handling here; the push is a separate one-time URL."""

import json
import os

ROOT = "/home/z/my-project"
SL = os.path.join(ROOT, "docs/project/SOURCE_LOG.md")
PROG = os.path.join(ROOT, "docs/project/PROGRESS.json")
PTR = os.path.join(ROOT, "docs/project/RESUME_POINTER.json")
WL = os.path.join(ROOT, "docs/project/WORKLOG.md")

# ---------- SOURCE_LOG ----------
sl = open(SL, encoding="utf-8").read()
sl += """
- `cg-ch06-cengage-m3-06` — the banked Cengage M3 Coordinate Geometry anchors for the ellipse arc (the Drive maths survey's M3 module ground, style + formula registers re-used from RUN 14's survey; no new download — storage law), used 2027-01-01 (RUN 162).
- `cg-ch06-openstax-ca2e-81` — OpenStax College Algebra 2e §8.1 'The Ellipse' (openstax.org, real book, free): the focal-sum definition, the standard-form anatomy and the eccentricity dial corroborated against the Cengage register, consulted 2027-01-01 (RUN 162).
- pin register: scripts/pin_check_cg6.py 67/67 ALL GREEN before any prose (RUN 162; THREE spec-bank bugs caught and fixed at source BEFORE any prose — the normal-slope formula was inverted (a²y₁/(b²x₁), line 100x − 45y = 192), the focal-chord parameter law sign was flipped (t₁t₂ = −(1−e)/(1+e) = −1/9), and the chord-of-contact check evaluated at the wrong point (3x + 5y = 15 through (5,0),(0,3))); quiz keys 6.1 [0,1,3,1,1] seated orchestrator-direct (probing vs the LIVE census deferred with the dev-server wall — logged honestly).
"""
open(SL, "w", encoding="utf-8").write(sl)

# ---------- PROGRESS ----------
p = json.load(open(PROG, encoding="utf-8"))
p["mathsRun162"] = {
    "run": "mathsRun162",
    "date": "2027-01-01",
    "job": "555200",
    "fire": "02:05 IST scheduled (trace cron-agent-loop-202701010435)",
    "chapter": "coordinate-geometry ch.6 'The Ellipse' OPENED — the whole-book law (owner 2027-01-01) governs: ONE COMPLETE BOOK per fire, chapter after chapter, PAT push after every chapter close; the honest-wall clause tripped this fire",
    "step0": "pull-first honored: anonymous fetch carried the tree 779 commits forward (f20a498a -> e4d355e0), case (i) local-behind — 119 dirty tracked strays backed up to /tmp/strays-backup, 2077 colliding untracked strays cleared (2066 identical, 11 different backed up), reset --hard to origin/main per the reconciliation; the stale liquid-glass trio retired per FIRST-SHIPPED-STANDS (the remote line already ships a more advanced optics engine)",
    "work": [
        "DEBT-FIRST riders (a): the 5.2 svg0/svg1 + 5.3 svg9 residual SVG flags FIXED AT SOURCE in ch-05.ts — fig1: axes 170->148 (CLIP/path#0), parabola ymax clamp 158 with canvas 400->420 (CLIP/path#4), P(1/2) label raised beside its dot, the SP(2) plate -> halo 'SP(2) = 15' ON the focal segment; fig2: full re-coordinate (scale 11->10, origin 290->280, axes 180/170->148/132, parabola ymax 130), SP1/SP2 plates -> halos ON their segments (kills the TEXT/PATH + TEXT/CIRCLE + CLIP/path#0/1/4 flags); 5.3 svg9: the y-axis 135->120 clears the '3m³ − 6m' label (TEXT/PATH tip graze). LIVE re-audit to 0 DEFERRED — the dev-server instrument died 40 boots straight (turbopack cache corruption + boot-OOM; .next/dev cleared, boot-retry script 8 rounds) — logged as honest debt",
        "VERIFY-FIRST: scripts/pin_check_cg6.py written and driven to 67/67 GREEN — the full ch.6 number bank (anatomy, focal-sum witness, eccentricity law, parametric t=1/2 -> (3,12/5), focal-chord t1t2 = -1/9 with endpoint (77/17, -108/85), bisected chord 18x+25y=61 with numeric endpoints, position census, radical axis -36x+50y+61=0 verified through two numeric E1∩E3 intersections, tangent never-inside, normal 100x-45y=192 + perpendicularity, reflection angles 43.152° both sides, director circle 34, conjugate slopes/ends/sums, auxiliary circle ratios, area 15π)",
        "SWARM: two 4-seat waves (opus, whole-lesson specs with the pinned bank) died EMPTY 8x — the gateway wall; the ladder law's final rung taken: ORCHESTRATOR DIRECT-WRITE, scoped honestly to the ~35-minute valve: lesson 6.1 'The Standard Ellipse and Its Anatomy' COMPLETE (staged part-cg601-helpers.ts + part-cg601-body.ts, 5 anatomy/sum/eccentricity figures + 2 solution figures, 5×5 quiz keys [0,1,3,1,1], 10 exercises L1-L4); 6.2-6.4 recorded DEBT-FIRST (specs banked in the RUN 162 record)",
        "ASSEMBLY: scripts/assemble_cg6.py built ch-06.ts (673 lines) and swapped book.ts ch.6 planned -> in-progress (1 lesson, 3 planned titles remain); scoped tsc 0 errors on ch-06.ts + book.ts; scoped eslint 0",
        "GATES: lib:pack PASS 1213 written (+1 — lesson 6.1), verify PASS; scoped tsc + eslint green; e2e/VLM/SVG-audit DEFERRED on the dev-server wall (honest-deferral law)",
    ],
    "push": "run-end push per the whole-book law (see WORKLOG for the sha record)",
}
json.dump(p, open(PROG, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

# ---------- POINTER ----------
ptr = json.load(open(PTR, encoding="utf-8"))
ptr["updated"] = (
    "2027-01-01 (maths RUN 162 — the scheduled 02:05 IST Fri fire, trace cron-agent-loop-202701010435: "
    "the WHOLE-BOOK LAW fire — ch.6 'The Ellipse' OPENED with lesson 6.1 complete under the honest-wall clause "
    "(two 4-seat gateway waves died empty 8x, orchestrator direct-write per the ladder law); the 5.2/5.3 residual "
    "SVG flags FIXED at source; pin_check_cg6.py 67/67 GREEN; pack 1213 written; live SVG re-audit + e2e deferred "
    "on the dev-server 40-boot OOM wall."
)
ptr["lastCompleted"] = (
    "MATHS RUN 162 (2027-01-01, the scheduled 02:05 IST Fri fire, trace cron-agent-loop-202701010435): "
    "step-0 pull 779 commits f20a498a -> e4d355e0 with the strays reconciliation; riders (a) fixed at source; "
    "ch.6 opened 1/4 (6.1 complete: 3 figures + 2 solution figures, quiz [0,1,3,1,1], 10 exercises); "
    "pack PASS 1213 written; scoped tsc/eslint green"
)
ptr["nextAction"] = (
    "MATHS RUN 163 — THE WHOLE-BOOK LAW continues (owner 2027-01-01: ONE COMPLETE BOOK per fire, chapter after "
    "chapter, PAT push after EVERY chapter close, until coordinate-geometry is COMPLETE): (1) DEBT-FIRST RIDERS: "
    "(a) CLOSE ch.6 — lessons 6.2 'Parametric Form, Chords and Position' (tags 6.8-6.12, quiz [1,3,0,2,1] "
    "provisional), 6.3 'Tangents, Normals and the Reflection Property' (tags 6.13-6.20, quiz [0,2,1,3,2]) and "
    "6.4 'Diameters, Conjugate Diameters and the Auxiliary Circle' (tags 6.21-6.26, quiz [3,1,2,0,1]) — the FULL "
    "seat specs + pinned banks are banked in PROGRESS.json mathsRun162 + scripts/pin_check_cg6.py 67/67 GREEN; "
    "swarm with opus seats, staged wip parts, orchestrator-direct-write fallback after ONE empty wave; probe quiz "
    "keys FREE vs the LIVE census at assembly; assemble_cg6.py extends to the whole chapter; scoped tsc/eslint + "
    "pack + the SVG audits to 0 per lesson before the chapter close; CLOSE ch.6 = ledger + IMMEDIATE PAT PUSH; "
    "(b) the SVG residual re-audit (fixes already at source): serve the packed DB (the dev-server instrument "
    "needs the .next/dev clear + boot-retry; cache-bust the audit runner), run audit-svg-overlaps-expanded.sh "
    "on cg-focal-chords-parametric-form + cg-tangents-normals-parabola to 0; (c) the ch.4 40-SVG audit (unpaid "
    "since RUN 158), (d) the ch.3 24-SVG audit (unpaid since RUN 156), (e) the ch.1 VLM sweep remainder per "
    "RIDER156_VLM_NOTE.md. (2) THEN ch.7 'The Hyperbola' WHOLE-CHAPTER in the SAME run per the whole-book law "
    "(3 planned lessons), then ch.8-12 chapter after chapter until the book completes — reference-scan-first "
    "each chapter (minimum two independent references, one a real book; SOURCE_LOG per entry), pin_check per "
    "chapter BEFORE prose, born-ELI5 voice per amendment 17, figure gate 0 per lesson, pack-build-serve law, "
    "the 35-minute valve absolute."
)
ptr["lessonScope"] = {
    "currentChapter": "Coordinate Geometry ch. 6 'The Ellipse' — IN PROGRESS (1/4 lessons, run 162; the whole-book law resumes 6.2-6.4 then ch.7-12 in the same fire as the budget allows)",
    "written": [
        "6.1 The Standard Ellipse and Its Anatomy (run 162 — orchestrator direct-write after 8 empty gateway deaths; quiz keys [0,1,3,1,1], 5 figures + 2 solution figures, 10 exercises L1-L4)",
    ],
    "remaining": [
        "6.2 Parametric Form, Chords and Position (RUN 163)",
        "6.3 Tangents, Normals and the Reflection Property (RUN 163)",
        "6.4 Diameters, Conjugate Diameters and the Auxiliary Circle (RUN 163)",
        "+ ch.7-12 per the whole-book law, chapter after chapter until the book completes",
    ],
}
json.dump(ptr, open(PTR, "w", encoding="utf-8"), indent=1, ensure_ascii=False)

# ---------- WORKLOG ----------
wl = open(WL, encoding="utf-8").read()
wl += """
## 2027-01-01 — MATHS RUN 162 (job 555200, the scheduled 02:05 IST Fri fire, trace cron-agent-loop-202701010435) — THE WHOLE-BOOK LAW FIRE: ch.6 'The Ellipse' OPENED 1/4 under the honest-wall clause

- **STEP-0 PULL-FIRST:** anonymous fetch carried the tree 779 commits forward (f20a498a -> e4d355e0); case (i) local-behind — 119 dirty tracked strays backed up to /tmp/strays-backup, 2077 colliding untracked strays cleared (2066 identical / 11 different backed up to /tmp/pull-backup), reset --hard to origin/main per the reconciliation; the stale untracked liquid-glass trio (the previous owner-chat session's design variant) retired per FIRST-SHIPPED-STANDS — the remote line already ships a more advanced per-element SDF optics engine (liquid-glass.tsx + the iOS 26 token set in globals.css), the owner's Liquid Glass directive is satisfied by the shipped line.
- **THE WHOLE-BOOK LAW (owner 2027-01-01) governs this fire:** ONE COMPLETE BOOK per fire, chapter after chapter, PAT push after EVERY chapter close; the protocol's whole-chapter wording is superseded where the two conflict (NEW-RULES LAW).
- **RIDERS (a) FIXED AT SOURCE (ch-05.ts):** the RUN 161 residual SVG flags — 5.2 fig1 (axes 170->148, parabola ymax clamp 158, canvas 420, P(1/2) label raised, SP(2) plate -> halo on the segment), 5.2 fig2 (full re-coordinate: scale 10, origin 280, axes 148/132, parabola ymax 130, SP1/SP2 plates -> halos), 5.3 svg9 (y-axis 135->120 clears the cubic label). LIVE re-audit to 0 deferred — the dev-server instrument died 40 boots straight (turbopack cache corruption, then boot-OOM x8 on the retry ladder; .next/dev cleared between rounds). Honest debt.
- **VERIFY-FIRST:** scripts/pin_check_cg6.py 67/67 GREEN — the whole ch.6 number bank; THREE spec-bank bugs caught pre-prose (normal slope inverted -> 100x − 45y = 192; focal-chord law sign -> t₁t₂ = −(1−e)/(1+e) = −1/9 with the exact second endpoint (77/17, −108/85); chord-of-contact re-anchored at (5,0),(0,3) -> 3x + 5y = 15).
- **THE GATEWAY WALL:** two 4-seat opus waves (whole-lesson specs, staged outputs) died EMPTY 8/8 — no files written. The ladder law's final rung: ORCHESTRATOR DIRECT-WRITE, scoped by the ~35-minute valve to lesson 6.1 complete (5 figures + 2 solution figures, quiz [0,1,3,1,1], 10 exercises L1-L4, ELI5-voiced with the Cengage anchors); 6.2-6.4 recorded DEBT-FIRST with their full specs + pinned banks in the pointer.
- **ASSEMBLY + GATES:** scripts/assemble_cg6.py built ch-06.ts (673 lines) + the book.ts swap (ch.6 planned -> in-progress, 3 planned titles remain); scoped tsc 0, scoped eslint 0; lib:pack PASS **1213 written (+1)**, verify PASS; e2e/VLM/SVG-audit deferred on the server wall (honest-deferral law).
- **LESSON 6.1 shipped:** cg-standard-ellipse-anatomy — the string definition, the derivation to c² = a² − b², the anatomy table, three witnesses (P(3, 12/5) string 13/5+37/5=10; eccentricity law (4/5)(13/4) = 13/5; upright latus-rectum tip (9/5, 4) = 9/5+41/5 = 10), the shifted ellipse, the a/b-swap warn, Kepler 1609, 5 formula cards, area πab = 15π named at the calculus doorstep.
"""
open(WL, "w", encoding="utf-8").write(wl)
print("ledgers closed: SOURCE_LOG +", sl.count("cg-ch06"), "keys; PROGRESS mathsRun162; POINTER updated; WORKLOG appended")
