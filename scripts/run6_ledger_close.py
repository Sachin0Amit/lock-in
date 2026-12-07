#!/usr/bin/env python3
"""run6_ledger_close.py — PHYSICS RUN 6 ledger close (the run2_ledger_close.py
pattern): WORKLOG + PROGRESS + SOURCE_LOG + DETAILED_LOG + the lane pointer,
for the ch.4 'Force and Newton's Laws' close (and the riders paid at the open).
No token in any output (the push record is appended separately after the push)."""
import json
from datetime import date

ROOT = "/home/z/my-project/lock-in"
TODAY = "2026-12-07"

# ---------- WORKLOG ----------
WORKLOG_ENTRY = """
## __TODAY__ — PHYSICS RUN 6 (the owner-directed authoring session, 2026-12-07): the RUN-5 rider debt PAID IN FULL, then foundation-physics ch.4 'Force and Newton's Laws' OPENED and CLOSED COMPLETE 6/6 in a single session — the lane's first fully-clean first-launch swarm — no token

- **Session directive (owner chat, 2026-12-07, verbatim intent):** "keep authoring the physics section books until all the books are authored... after each book is completely authored push it to github... then proceed to next book" — the session runs the whole-chapter cadence continuously with a push at every chapter close (amendment 8 law) and after every book close; the PAT lives only inside the one-time push URLs.
- **Step-0 pull:** anonymous fetch fast-forwarded 2771c7a..0705aaa (100 sibling commits: chemistry RUN 8, maths runs 144/145, cs RUN 28 close, svg deep-audit, figures runs, lang runs); tree clean at 0705aaa; one untracked wikimedia-cache leftover (docs/research/fchem4-rasters/terr.json) left alone per lane discipline.
- **Riders PAID FIRST (the RUN-5 deferral, v9.1 law 6):** (1) the pf-ch3 e2e battery — gen-pf3-e2e.py + e2e-pf3.sh on the gen-pf2-e2e.py pattern with the pf2 line's `aref*=` selector typo REPAIRED to `a[href*=...]`: six lessons x desktop/mobile/dark, **270/270 ALL GREEN** (quiz 5/5 on the shipped keys [1,3,0,2,1]/[2,0,3,1,3]/[0,2,1,3,0]/[3,1,2,0,2]/[1,0,3,2,3]/[2,3,0,1,0]; KaTeX floors recalibrated to 85% of the measured census 127/248/120/243/324/337 -> 107/210/102/206/275/286; solutions expand; no console errors; no overflow at 390px AND 1280px). (2) the 58-crop VLM light+dark sweep on the 12 new ch.3 body figures + solution figures: 54 first-pass PASS, 4 FAIL crops = 2 defect classes fixed live at part level + ch-03.ts re-synced and re-verified PASS x4 (the 33-f0 '+2 m/s2' slope label relocated from the axis-tick collision to the white channel at (160,200); the 36-f4 '53.13 deg' angle label relocated inside the wedge as '53.13 deg-glyph' at (104,163) anchor end) + the amendment-15 residual class closed library-honest: 76 plain m/s2 -> m/s2-superscript conversions across ch-03.ts + parts 302-305 (the 2026-12-03 retrofit had missed them; KaTeX \\text{m/s}^2 forms untouched) + the 2026-12-04 deep-audit's insufficient x=100->114 nudge superseded. verify-pf-ch03 re-green 479/479; lib repacked v15; tsc 0 on physics; lint 0 errors.
- **Ch.4 reference scan (v9.2 amendment 9, books AND internet):** Cengage P1 ch.6 'Newton's Laws of Motion (Without Friction)' (Drive P1 file 6, id 1Bkjg6YsxbLmrMLWKCsuBA-uyMeXWLllE, 71 MB scan, 90 pp, no text layer -> 100 DPI render pp.1-28 + five VLM batches -> docs/research/pf-ch04-wip/p1-ch6-ref.txt, 64,222 chars) + Cengage P1 ch.7 'Newton's Laws of Motion (With Friction)' (Drive P1 file 7, id 1k-TqAKidT7NsEsDL4GdOTn31n3TC644P, 57 MB, 71 pp -> pp.1-20 + four batches -> p1-ch7-ref.txt, 52,634 chars) + NCERT class 9 ch.9 'Force and Laws of Motion' (internet-verified school anchor) + NCERT class 11 ch.5 'Laws of Motion' (keph105 register) — FOUR independent sources, three of them real books; logged SOURCE_LOG physics-pf-ground-ch04.
- **Ch.4 whole-chapter swarm (the 2026-11-24 cadence):** the 13 plannedLessons Drive-TOC titles folded at the open into the honest 6-seat spine (4.1 Inertia and the First Law; 4.2 F = ma and Action-Reaction — folds Common Formulae + Rocket Propulsion; 4.3 The Free-Body Ledger — folds Tension Representations; 4.4 Friction at First Pass — folds Walking + Windshield Wipers; 4.5 Blocks, Planes and Pulleys — folds Inclined-Plane Problems + Minimum Force + Two-Blocks-in-Contact + Rolling + Pull vs Push; 4.6 The Chapter in One Register — the unit review). pin_check_pf4.py 66/66 GREEN before any prose (verify-first). SPEC_CORE + six self-contained seat briefs in pf-ch04-wip (seat letters G-L, the amendment-15 superscript law and the amendment-16 numbering-visibility law carried in the contract). SIX authoring agents launched in one message — **ALL SIX GREEN ON FIRST LAUNCH** (v-pf401 11/11 + 56/56, v-pf402 11/11 + 56/56, v-pf403 11/11 + 56/56, v-pf404 11/11 + 56/56, v-pf405 11/11 + 56/56, v-pf406 10/10 + 56/56): 65 engine + 336 pins — the lane's first fully-clean swarm (no empty-response deaths, no fast-tier retries, no orchestrator-writes).
- **Assembly + gates:** assemble_pf3.py pattern -> assemble_pf4.py: ch-04.ts byte-pass-through (2,216 lines), verify-pf-ch04.ts (six harness sections + PT deep-compare + CLOSED-Z census), book.ts chapter4 swap + STATUS refresh (4 of 10 complete). **verify-pf-ch04 485/485 ALL GREEN** (401-406 sections, PT 6/6, Z 78/78 — chapter 44,178 words >= 38,000; quiz keys [2,0,3,1,2]/[0,3,1,2,0]/[3,1,0,2,3]/[1,2,0,3,1]/[0,1,3,2,0]/[3,2,1,0,3] pinned + pairwise distinct; exercises 12 x 6 spanning L1-L6; figures 2 body + >=2 solution per seat; the Z13b amendment-15 gate no-plain-m/s2; global id uniqueness; palette + KaTeX escape laws). tsc: 0 errors on physics files. lint: 0 errors / 5 standing warnings. lib:pack v16 269/420/3,058,473 PASS + check PASS. Dev routes 200 x6 (+ch.3 control green). e2e battery gen-pf4-e2e.py + e2e-pf4.sh **270/270 ALL GREEN** (KaTeX floors recalibrated to 85% of measured 18/78/83/84/163/93 -> 15/66/70/71/138/79). VLM sweep 78 crops: 72 first-pass PASS; 2 capture-artifact classes adjudicated (42-f3 sticky-header overlay + 43-f0 responsive-table screenshot crop — the pf2-precedent classes, page-level overflow green); 1 real defect class fixed live (the pull-vs-push body figure's red mg arrows through the '10 kg' labels in BOTH panels + the optimal-pull solution figure's same pattern — labels lifted to clear the arrowheads, re-verified PASS x4 light+dark).
- **The book stands 4 of 10 chapters complete (~155,900 words).** The session continues per the owner directive: ch.5 'Gravitation at First Pass' next (same pipeline), push at every chapter close, after each completed book a full push + next book.
"""

open(f"{ROOT}/WORKLOG.md", "a", encoding="utf-8").write(WORKLOG_ENTRY.replace("__TODAY__", TODAY))
print("WORKLOG appended")

# ---------- SOURCE_LOG ----------
SOURCE_ENTRY = """
## physics-pf-ground-ch04 (PHYSICS RUN 6, __TODAY__ — foundation-physics ch.4 'Force and Newton's Laws')
- **Cengage Physics, Mechanics I module, ch.6 'Newton's Laws of Motion (Without Friction)'** (REAL BOOK, the chapter's primary reference; Drive folder PHYSICS > P1. Mechanics I > "6. Newton's Laws of Motion (Without Friction).pdf", file id 1Bkjg6YsxbLmrMLWKCsuBA-uyMeXWLllE, 71 MB scan, 90 book pages 6.1-6.66; no text layer). Downloaded per scripts/download_drive_file.sh; rendered 100 DPI (pp.1-28, book pages through ~6.26) and VLM-extracted in five batches; the working extract is banked at docs/research/pf-ch04-wip/p1-ch6-ref.txt (64,222 chars). Used for the chapter register: the force-concept/classification opener, the three inertia dresses with the string-A/B and coin-card experiments, inertial frames, p = mv and F = dp/dt -> ma, impulse and the F-t area, the crash/ball/marble-stream worked archetypes, third-law pairs, conservation of momentum (gun/boat/astronaut/rocket), FBD craft and the five-step method, weight/normal/tension representations (the two-pulley register, the man-in-cabin), equilibrium + Lami's theorem (the three-string knot), apparent weight, connected bodies and the constraint taster. STUDY-NEVER-REPRODUCE absolute: every table, figure, example, quiz item and exercise in foundation-physics ch.4 is OUR OWN, engine-pinned in scripts/pin_check_pf4.py (66/66) and verify-pf-ch04.ts (485/485). Source keys: 'cengage-p1-newton-nofriction'.
- **Cengage Physics, Mechanics I module, ch.7 'Newton's Laws of Motion (With Friction)'** (REAL BOOK, the friction spine; Drive folder PHYSICS > P1. Mechanics I > "7. Newton's Laws of Motion (With Friction).pdf", file id 1k-TqAKidT7NsEsDL4GdOTn31n3TC644P, 57 MB scan, 71 pp; no text layer). Rendered 100 DPI (pp.1-20) and VLM-extracted in four batches; banked at docs/research/pf-ch04-wip/p1-ch7-ref.txt (52,634 chars). Used for the friction register: static/kinetic properties and the f-F graph, the self-adjusting ladder, direction rules and the block-on-truck register, angle of friction and angle of repose, pull-vs-push, minimum force to move a block, two blocks in contact (the friction-existence condition), walking friction. Source keys: 'cengage-p1-newton-friction'.
- **NCERT Class 9 Science, ch.9 'Force and Laws of Motion'** (real book, internet-verified this pass — the school anchor: the three law statements, inertia types with everyday examples, p = mv, conservation of momentum; ncert.nic.in + the BYJU'S CBSE-notes mirror read this pass) and **NCERT Class 11 Physics Part 1, ch.5 'Laws of Motion'** (keph105 register — the 11-school deepening preview this first pass hands off to). Source keys: 'ncert-class9-force-laws', 'ncert-keph105-laws-motion'.
- No rasters shipped this chapter (12 body + 17 solution figures all code-computed SVG in the design system — the amendment-12(a) default instrument for inertia strips, F-t graphs, action-reaction pairs, FBD galleries, pulley registers, elevator ladders, the f-F graph, magnified-contact schematics, incline component machines, pull-vs-push panels and the chapter map; no scene in the force register needs a photograph or AI image; the NO-WATERMARK GATE holds trivially).
"""

open(f"{ROOT}/docs/project/SOURCE_LOG.md", "a", encoding="utf-8").write(SOURCE_ENTRY.replace("__TODAY__", TODAY))
print("SOURCE_LOG appended")

# ---------- PROGRESS.json ----------
pp = f"{ROOT}/docs/project/PROGRESS.json"
p = json.load(open(pp, encoding="utf-8"))
for b in p["library"]["books"]:
    if b["id"] == "foundation-physics":
        b["chaptersWritten"] = 4
        b["lessonsWritten"] = 24
        b["notes"] = ("IN-PROGRESS (PHYSICS RUN 6, 2026-12-07) — ch.1 'What Physics Measures' CLOSED COMPLETE 6/6 by RUN 3 "
                      "(~35,323 words, verify-pf-ch01 536/536, e2e 270/270); ch.2 'Dimensions and Errors' CLOSED COMPLETE 6/6 by RUN 4 "
                      "(37,291 words, verify-pf-ch02 472/472, e2e 270/270, VLM 56/56); ch.3 'Motion in One Dimension' CLOSED COMPLETE 6/6 "
                      "by RUN 5 (39,097 words, verify-pf-ch03 479/479; the RUN-6 riders PAID: e2e 270/270 + VLM 58-crop sweep with 2 defect "
                      "classes fixed + the 76-conversion amendment-15 pass); ch.4 'Force and Newton's Laws' CLOSED COMPLETE 6/6 by RUN 6 "
                      "(44,178 words, verify-pf-ch04 485/485, e2e 270/270, VLM 78-crop sweep with the pull-vs-push arrow class fixed; the "
                      "first fully-clean first-launch swarm); ch.5 'Gravitation at First Pass' next (13 planned titles to fold honestly)")
        break
p["library"]["lessonsWritten"] = p["library"].get("lessonsWritten", 0) + 6
p["library"]["wordsAuthored"] = p["library"].get("wordsAuthored", 0) + 44178
p["updated"] = TODAY + " (PHYSICS RUN 6: riders PAID + foundation-physics ch.4 'Force and Newton's Laws' whole-chapter close 6-of-6 — the first fully-clean first-launch swarm; e2e 270/270 + VLM 78-crop sweep green after the pull-vs-push fix; the book stands 4 of 10)"
json.dump(p, open(pp, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("PROGRESS updated")

# ---------- DETAILED_LOG ----------
DETAILED_ENTRY = """
### __TODAY__ — PHYSICS RUN 6 — foundation-physics ch.4 close

**New scripts:**
- scripts/pin_check_pf4.py — the ch.4 pin engine (66/66 green pre-prose).
- scripts/gen_pf_harnesses.py — extended with the six ch.4 seats (WIP4; engine checks from the pin register).
- docs/research/pf-ch04-wip/v-pf401..406.ts — the six seat harnesses (generated).
- scripts/assemble_pf4.py — the ch.4 assembler (ch-04.ts + verify-pf-ch04.ts + book.ts swap + STATUS).
- scripts/gen-pf3-e2e.py + scripts/e2e-pf3.sh + e2e-pf-31..36.page.js — the RUN-5 rider battery (the aref-selector repair).
- scripts/sweep_vlm_pf3.sh — the RUN-5 rider VLM sweep (58 crops).
- scripts/measure_pf3_census.py, scripts/fix_pf3_rider_defects.py, scripts/extract_pf4_refs.py — census, rider fixes, reference extraction.
- scripts/gen-pf4-e2e.py + scripts/e2e-pf4.sh + e2e-pf-41..46.page.js + scripts/sweep_vlm_pf4.sh — the ch.4 chapter battery.

**Shipped:**
- src/data/library/books/physics/foundation-physics/ch-04.ts — NEW (2,216 lines): six lessons 4.1-4.6, status 'complete'.
- src/data/library/books/physics/foundation-physics/ch-03.ts — the rider fixes (2 label relocations + 76 superscript conversions) with parts 302-305 re-synced.
- src/data/library/books/physics/foundation-physics/book.ts — chapter4 swap + STATUS header (4 of 10 complete).
- scripts/verify-pf-ch04.ts — NEW: the chapter verifier (485/485).
- docs/research/pf-ch04-wip/ — SPEC_CORE, six seat briefs, two reference banks, six green parts, six harnesses.
"""

open(f"{ROOT}/docs/project/DETAILED_LOG.md", "a", encoding="utf-8").write(DETAILED_ENTRY.replace("__TODAY__", TODAY))
print("DETAILED_LOG appended")

# ---------- PHYSICS AUTHORING POINTER ----------
ptr_path = f"{ROOT}/docs/project/PHYSICS_AUTHORING_POINTER.json"
ptr = json.load(open(ptr_path, encoding="utf-8"))
ptr["updated"] = TODAY
ptr["nextAction"] = ("PHYSICS RUN 7 (the next honored fire or the continuing owner-directed session): "
    "(a) OPEN and CLOSE foundation-physics ch.5 'Gravitation at First Pass' WHOLE (the whole-chapter cadence — 13 plannedLessons "
    "titles to fold honestly at the open the way ch.3/ch.4 folded: The Universal Law; Mass, Weight and g; Thrust and Pressure; "
    "Archimedes at First Pass; Apparent Weight; Gravity and Gravitation; Variation of Acceleration Due to Gravity; Height of "
    "Satellite; Weightlessness in a Satellite; Gravity and Weight; Hydrostatic Pressure; Escape Speed; Effect of Shape of Earth — "
    "a natural 6-seat spine: 5.1 the universal law + mass vs weight + g variation, 5.2 thrust/pressure/hydrostatic, 5.3 Archimedes "
    "+ buoyancy + apparent weight, 5.4 the satellite register (height/weightlessness/escape speed preview), 5.5 shape-of-earth + "
    "g variation arithmetic, 5.6 the chapter register/review; the Cengage P1 'Gravitation' + NCERT KEPH080/KEPH98 registers as the "
    "reference spine). "
    "(b) REFERENCE-SCAN-FIRST (v9.2 amendment 9): scan the research vault (PHYSICS_TOC_SURVEY.md), the Drive reference library "
    "(scripts/list_drive_folder.ts + scripts/download_drive_file.sh), the sibling chapters (foundation-physics ch.1-4 for the "
    "continuity links — ch.4's force ledger carries), and the internet — books AND internet together, minimum two independent "
    "references with at least one a real book; log every source in SOURCE_LOG.md. "
    "(c) VERIFY-FIRST: scripts/pin_check_pf5.py banking every number GREEN before any prose. "
    "(d) Seat briefs + SPEC_CORE (docs/research/pf-ch05-wip/, the pf-ch04-wip pattern: seat letters M-R, block vocabulary, "
    "conditional-halo helpers, quiz keys pairwise distinct, 12 exercises x L1-L6 per seat, >=2 body figures each, solution figures "
    "where they aid, word floors per the honest census, the amendment-15 superscript law + amendment-16 numbering law). "
    "(e) SWARM (one agent per seat, one message; staged smaller-spec fast-tier retry on any empty/dead response, then "
    "orchestrator-writes) — extend scripts/gen_pf_harnesses.py SEATS to the ch.5 seats and get ALL GREEN. "
    "(f) ASSEMBLE: assemble_pf5.py on the assemble_pf4.py pattern (ch-05.ts byte-pass-through + verify-pf-ch05.ts with the CLOSED-Z "
    "census + the book.ts chapter5 swap with STATUS refresh). "
    "(g) FULL BATTERY: verifier ALL GREEN -> COMMIT-EARLY the chapter close -> tsc lane-scoped -> lint -> lib:pack + lib:check -> "
    "dev routes 200 -> gen-pf5-e2e.py + e2e-pf5.sh -> VLM light+dark on the new figures; fix defects at part level. "
    "(h) PUSH AT EVERY CHAPTER CLOSE (the owner's 2026-12-07 directive: after each completed BOOK push and proceed to the next "
    "book — foundation-physics has ch.5-10 remaining). "
    "(i) Time budget still binds inside any single fire: if fewer than ~35 minutes remain, bank what is green and defer honestly "
    "— never thinned, never half-gated. "
    "(j) Lane discipline: the sibling lanes ride their own fires; never touch sibling in-flight files; FIRST-SHIPPED-STANDS on any collision.")
ptr["lastCompleted"] = ("PHYSICS RUN 6 (2026-12-07, the owner-directed authoring session): the RUN-5 rider debt PAID IN FULL — "
    "the pf-ch3 e2e battery 270/270 ALL GREEN (gen-pf3-e2e.py + e2e-pf3.sh, the pf2 aref-selector typo repaired, KaTeX floors "
    "recalibrated to 85% of the measured census) and the 58-crop VLM light+dark sweep (54 PASS + 2 defect classes fixed live: the "
    "33-f0 slope label and the 36-f4 angle label relocations, vision-verified PASS x4) + the amendment-15 residual class closed "
    "(76 plain m/s2 -> superscript conversions across ch-03.ts + parts 302-305) + verify-pf-ch03 re-green 479/479. THEN foundation-"
    "physics ch.4 'Force and Newton's Laws' OPENED and CLOSED COMPLETE 6/6 in a single session (44,178 chapter words): 4.1 'Inertia "
    "and the First Law' (key [2,0,3,1,2]), 4.2 'F = ma and Action-Reaction' ([0,3,1,2,0]), 4.3 'The Free-Body Ledger' ([3,1,0,2,3]), "
    "4.4 'Friction at First Pass' ([1,2,0,3,1]), 4.5 'Blocks, Planes and Pulleys' ([0,1,3,2,0]), 4.6 'The Chapter in One Register' "
    "([3,2,1,0,3]) — the 13 Drive-TOC planned titles folded into the honest 6-seat spine. pin_check_pf4.py 66/66 GREEN before "
    "prose; Cengage P1 ch.6 'Newton Without Friction' (Drive P1 file 6, five-batch VLM extract banked p1-ch6-ref.txt) + Cengage P1 "
    "ch.7 'With Friction' (file 7, p1-ch7-ref.txt) + NCERT class 9 ch.9 + class 11 ch.5 logged in SOURCE_LOG.md (physics-pf-ground-"
    "ch04). SIX seats launched in one message — ALL SIX GREEN ON FIRST LAUNCH (65 engine + 336 pins; the lane's first fully-clean "
    "swarm). Harnesses ALL GREEN; assemble_pf4.py byte-pass-through; verify-pf-ch04 485/485 ALL GREEN (PT + CLOSED-Z; the Z13b "
    "amendment-15 gate); tsc shipped-clean; lint clean; lib:pack v16 269/420/3,058,473 PASS + check PASS; dev routes 200 x6; the "
    "ch.4 e2e battery 270/270 ALL GREEN (floors recalibrated to 85% of measured); the 78-crop VLM sweep 72 PASS + 2 capture-"
    "artifact classes adjudicated (sticky-header + responsive-table crop, the pf2 precedents) + 1 real defect class fixed live "
    "(the pull-vs-push red mg arrows through the '10 kg' labels in both panels + the optimal-pull solution figure; re-verified "
    "PASS x4). The book stands 4 of 10 chapters complete (~155,900 words). NO riders deferred — the chapter battery is fully paid.")
json.dump(ptr, open(ptr_path, "w", encoding="utf-8"), indent=2, ensure_ascii=False)
print("POINTER updated")
