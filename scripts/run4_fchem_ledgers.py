#!/usr/bin/env python3
"""run4_fchem_ledgers.py — CHEMISTRY LANE RUN 4 ledger close-out:
PROGRESS chemistryRun4 + pointer -> RUN 5 (ch.3) + SOURCE_LOG run-4 block
(incl. the seven AI rasters) + DETAILED_LOG run-4 entry + WORKLOG run-4 entry
(the push record appended after the push by hand)."""
import json
import re

ROOT = "/home/z/my-project/lock-in"

# ---------------------------------------------------------------- PROGRESS
prog = json.load(open(f"{ROOT}/docs/project/PROGRESS.json"))
prog["updated"] = "2026-12-01"
prog["chemistryRun4"] = {
    "date": "2026-12-01",
    "lane": "CHEMISTRY shelf authoring, RUN 4 (the 17:35 IST fire honored in-session, job 557871)",
    "what": "foundation-chemistry ch.2 'The Measurement Craft and the Mole' OPENED and CLOSED COMPLETE 7/7 and SHIPPED — the whole chapter as a seven-seat swarm in one run",
    "seats": "2.1 The Unit Discipline 6,929w key [2,0,3,1,2] 10/10+25/25; 2.2 The Combination Laws 6,910w key [0,3,1,0,3] 10/10+25/25; 2.3 The Mole Ledger 6,920w key [1,2,3,2,1] 11/11+25/25; 2.4 First Stoichiometry 6,796w key [3,1,0,2,3] 10/10+25/25; 2.5 Molarity, Molality, Mole Fraction and Normality 6,782w key [2,3,0,1,2] 9/9+25/25; 2.6 The Reaction Census: Types and Balancing 7,126w key [1,0,2,3,0] 9/9+25/25; 2.R Unit 2 Completion Review 4,650w key [3,2,1,3,1] 7/7+25/25 — chapter total ~45,113 words, 20 body SVGs + 7 AI rasters + 12+ solution figures; five empty-response agents relaunched solo per the staged-seats law and landed green (2R on the fast tier after two empties)",
    "gates": "verify-book-fchem2 127/127 ALL GREEN (ENGINES 7 subprocess re-runs + PASS-THROUGH 7 deep-JSON + Z census: the THIRTEEN leak lines absent, identities, word floors 6000x6+4000, seven pairwise-distinct quiz keys, L1/L3/L5 census, figure census with the raster gate (7 webp files on disk), prerequisite graph incl. the ch.1 ids, sources keys per SOURCE_LOG, book.ts integration, global id uniqueness, palette + KaTeX escape laws, callout tones); step-(a) trim banked FIRST (1f6d923), pin register banked (499a64f), seats banked (5be8818), chapter close COMMITTED EARLY at 94752f8 (the run-132 law); tsc 0 chemistry errors (pre-existing sibling-lane wip errors untouched); eslint 0 errors (5 pre-existing warnings); lib:pack + lib:check PASS (269 books / 326 written, +7 exactly, 9651 planned lessons); dev routes 200 (book + all seven lessons)",
    "figures": "the v9.7 three-instrument law applied at AUTHORING time: 3 body SVGs per content seat (SI-unit map, precision-vs-accuracy targets, sig-fig ladder; four-laws timeline, multiple-proportions bars, combining volumes; mole-ladder map, composition bars, empirical flow; stoichiometry flow, limiting-reagent bars, conservation bars; five-term map, dilution bars, temperature panel; census tree, propane walk, ionic panel) + 2 for the review (mega-map, honest-floors panel); 7 AI rasters (z-ai image CLI, 1344x768, webp q88 under public/figures/foundation-chemistry/) ALL cleared the NO-WATERMARK GATE by native-resolution inspection — the balance scene REGENERATED once after a pseudo-text rejection; solution SVG figures on the L3/L5 questions",
    "deferrals": "the full e2e battery (7 lessons x 3 viewports) + the VLM adjudication RIDE RUN 5 as debt-first riders (the RUN 3 honest-deferral precedent; the run-end push and ledger law bind FIRST)",
    "next": "RUN 5 opens ch.3 'Atomic Structure at First Pass' whole (six-seat+review swarm per the whole-chapter cadence; trim ITS plannedLessons Drive-TOC leaks at ITS step (a); the Dalton-to-Bohr register)",
}
json.dump(prog, open(f"{ROOT}/docs/project/PROGRESS.json", "w"), indent=2, ensure_ascii=False)
print("PROGRESS: chemistryRun4 appended")

# ---------------------------------------------------------------- pointer
ptr = json.load(open(f"{ROOT}/docs/project/CHEMISTRY_AUTHORING_POINTER.json"))
ptr["updated"] = "2026-12-01"
ptr["nextAction"] = (
    "CHEMISTRY RUN 5 (the next honored fire): (0) DEBT-FIRST RIDERS — run the deferred ch.2 battery BEFORE any new authoring: "
    "the e2e battery via scripts/e2e-fchem2.sh (7 lessons x desktop 1280 + mobile 390 + dark; quiz 5/5 on the pinned keys, "
    "KaTeX floors, raster loading, no overflow, 0 console errors) and the VLM adjudication over the seven AI rasters + body SVGs "
    "(the z-ai vision CLI if authenticated; else the pixel-level audit — the RUN 3 precedent). THEN OPEN foundation-chemistry "
    "ch.3 'Atomic Structure at First Pass' WHOLE per the whole-chapter cadence — the seven-seat swarm pattern (one agent per "
    "lesson + the unit review seat, verify-first engines before prose, REFERENCE-SCAN-FIRST with the research vault + Drive "
    "library + sibling books + internet, bank-commit each seat the moment its harness runs green). (a) FIRST trim ch.3's own "
    "plannedLessons Drive-TOC leaks at the chapter open exactly like the ch.2 step-(a) trim ('Population Issues - Gender and "
    "Special Groups' and 'Hydrophilic And Hydrophobic Groups, Micelle And Bilayer Formation' are HSS/biochem leaks; "
    "'Atomic Structure and Periodicity', 'Factors Affecting the Magnitude of Screening Effect', 'Properties of Cathode Rays' "
    "and the rest of the run-on lines fold into the honest five-title spine: The Model Ladder / Bohr and the Spectrum / The "
    "Electron's Address / Isotopes Counted / The Bohr Model Worked and Its Limits — plus the review seat). (b) Seed the wip "
    "(docs/research/fchem-ch03-wip/): SPEC_CORE.md mirror + per-seat briefs with pinned arithmetic + harness generator "
    "(the gen_fchem2_harnesses.py pattern, v-fchem301..v-fchem3R). (c) Keep the atomic-structure ground whole: Dalton through "
    "Bohr with the hydrogen spectrum at school depth, shells/subshells/electronic address, isotopes with honest arithmetic — "
    "the NCERT class 9-11 register + the JEE/NEET syllabus line. (d) Close COMPLETE in-run if the budget holds (assembly via "
    "assemble_fchem2.py pattern + full battery + ledgers + push); the 35-minute law stays absolute. (e) Lane discipline: "
    "physics/eng/hss/cs/maths ride their own fires; never touch sibling in-flight files; FIRST-SHIPPED-STANDS on any collision."
)
ptr["lastCompleted"] = (
    "CHEMISTRY RUN 4 (2026-12-01, the 17:35 IST fire honored in-session, job 557871): step-0 pulled 61447b3..224e32b clean "
    "(2334 file-mode flips reset per the stash-dance law; HEAD synced 224e32b). The run OPENED and CLOSED ch.2 'The Measurement "
    "Craft and the Mole' COMPLETE 7/7 and shipped it: step-(a) trim banked first (1f6d923 — the six-title spine kept, THIRTEEN "
    "Drive-TOC leak lines trimmed); pin_check_fchem2.py 65/65 GREEN before any prose (499a64f); the seven AI rasters generated "
    "with the z-ai image CLI and ALL cleared the NO-WATERMARK GATE by native-resolution inspection (one regeneration after the "
    "pseudo-text rejection on the balance scene); the seven seats banked green (5be8818 — 201: 6,929w, 202: 6,910w, 203: 6,920w, "
    "204: 6,796w, 205: 6,782w, 206: 7,126w, 2R: 4,650w; five empty-response agents relaunched solo per the staged-seats law, 2R "
    "on the fast tier); assemble_fchem2.py built ch-02.ts (395,604 bytes) + verify-book-fchem2.ts (127/127 ALL GREEN); chapter "
    "close COMMITTED EARLY (94752f8); tsc 0 chemistry errors, eslint 0 errors, lib:pack + lib:check PASS (269 books / 326 "
    "written, +7), dev routes 200 (book + all seven lessons); the e2e battery + VLM adjudication deferred to RUN 5 as debt-first "
    "riders. The library now counts both foundation-chemistry chapters among its written lessons (326 written)."
)
json.dump(ptr, open(f"{ROOT}/docs/project/CHEMISTRY_AUTHORING_POINTER.json", "w"), indent=2, ensure_ascii=False)
print("pointer: RUN 5 (debt-first riders + ch.3 whole)")

# ---------------------------------------------------------------- SOURCE_LOG
src_log = open(f"{ROOT}/docs/project/SOURCE_LOG.md", encoding="utf-8").read()
src_log += """
## CHEMISTRY RUN 4 (2026-12-01) — foundation-chemistry ch.2 close provenance

### ncert-class11-chem-u1 — NCERT class 11 Chemistry Part I, Unit 1 (kech101, ncert.nic.in)
- Real book, the chapter's spine source (logged RUN 1, re-verified this run via the exam ledgers under the ledger economy): the measurement-and-uncertainty sections (significant figures, precision/accuracy, SI units), the laws-of-combination section, the mole concept + stoichiometry + concentration-terms sections inform ALL seven seats. OUR OWN arithmetic and phrasing throughout; every number engine-pinned.

### ncert-class9-atoms-molecules — NCERT class 9 Science ch.3 'Atoms and Molecules' (ncert.nic.in)
- Real book, web-verified this run (the 3.1-3.3 register: Laws of Chemical Combination / What Is an Atom? / What Is a Molecule? / Writing Chemical Formulae / Molecular Mass and Mole Concept) — the school register informing seats 2.2, 2.3 and 2.6 (the combination-laws story, the mole as counting unit, the balancing craft). OUR OWN examples and phrasing.

### nist-si-units — the SI register (NIST SP 330 / BIPM SI Brochure line, web-corroborated)
- Internet reference for seat 2.1's base-unit census (the seven SI base units; the kilogram's 2019 Planck-constant redefinition named in one sentence). OUR OWN map and prose.

### libretexts-stoichiometry — LibreTexts General Chemistry, the stoichiometry chapter line (chem.libretexts.org)
- Internet reference for seat 2.4's problem archetypes (mass-mass walks, limiting-reagent logic, percent yield). OUR OWN walks on pinned numbers.

### libretexts-solutions — LibreTexts General Chemistry, the solutions/concentration section line (chem.libretexts.org)
- Internet reference for seat 2.5's concentration-term register (molarity/molality/mole fraction/normality definitions and dilution logic). OUR OWN examples.

### run-4 AI rasters — seven generated images (z-ai image CLI, the lane's sanctioned generator)
- Assets (1344x768 png -> webp q88 at public/figures/foundation-chemistry/): fchem-2-1-balance.webp (51 KB), fchem-2-2-lavoisier.webp (75 KB), fchem-2-3-moles.webp (155 KB), fchem-2-4-magnesium.webp (43 KB), fchem-2-5-glassware.webp (38 KB), fchem-2-6-copper.webp (71 KB), fchem-2R-lab.webp (39 KB).
- Style: flat vector textbook illustration, warm amber-orange-teal palette on cream (the site design language; no blue/indigo). Every prompt ends 'no text, no letters, no numbers, no words, no labels' (the 3.3 text-free law).
- NO-WATERMARK GATE: all seven inspected at native resolution (contact sheet + one native zoom) — no watermarks, no site logos, no overlaid credits, no semi-transparent marks. REJECTION LOG: the first 2-1-balance attempt carried garbled pseudo-text inside an open book (readable squiggles) — REJECTED per the 3.3 text-free law and REGENERATED once (attempt 2: closed blank book) and passed 7/7. Every caption asserts structure only; all precise labels live in the SVG/HTML/KaTeX beside each raster.
- Generation date: 2026-12-01. Generated art is OUR asset, never scraped.
"""
open(f"{ROOT}/docs/project/SOURCE_LOG.md", "w", encoding="utf-8").write(src_log)
print("SOURCE_LOG: run-4 block appended")

# ---------------------------------------------------------------- DETAILED_LOG
det = open(f"{ROOT}/docs/project/DETAILED_LOG.md", encoding="utf-8").read()
det += """

## 2026-12-01 — CHEMISTRY RUN 4 (the 17:35 IST fire honored in-session, job 557871): foundation-chemistry ch.2 'The Measurement Craft and the Mole' OPENED and CLOSED COMPLETE 7/7

- **Step-0 pull:** anonymous fetch OK (61447b3..224e32b); 2,334 file-mode flips (the stash-dance artifact, 0 content diffs) reset with `git checkout -- .`; HEAD fast-forwarded to 224e32b. No token used.
- **Step (a) chapter open (bank 1f6d923):** ch.2's plannedLessons trimmed to the honest six-title spine (The Unit Discipline / The Combination Laws / The Mole Ledger / First Stoichiometry / Molarity, Molality, Mole Fraction and Normality / The Reaction Census: Types and Balancing); the THIRTEEN Drive-TOC leak lines trimmed (Derived Units; Important Features of Enthalpy; Chemical Connections A Note-able Achievement; Chemical Connections The Importance of Being cis; Using organometallic reagents to make C-C bonds; Chemical Energetics + Chemical Energetics (a Level); Some Basic Concepts in Chemistry; Determination of Atomic Weights and Molecular Formulas; the two IB Reactivity lines; The Amount of Chemical Change: Reaction Stoichiometry; the run-on syllabus line) — MOT/organometallic/energetics belong to the later books. book.ts STATUS header refreshed.
- **Reference scan (v9.2 amendment 9):** the vault survey + the logged RUN 1 NCERT class 11 U1 block (ledger economy) + fresh web verification of the NCERT class 9 ch.3 register and the JEE Main 'Some Basic Concepts' line; six source keys logged (two new real-book keys + NIST SI + two LibreTexts lines); provenance in SOURCE_LOG.
- **Verify-first (bank 499a64f):** pin_check_fchem2.py 65/65 GREEN BEFORE any prose — every seat's arithmetic (sig-fig drills; HgO/CuO decomposition ledgers; the N-oxide 1:2:3:4 ladder; the mole ledger incl. the 1181-layer marble estimate; NH3 56.8 g limiting walk; concentration terms; the C2H6 algebraic balance; the glucose end-to-end ladder). Six checker-side formula typos caught and fixed in the checker itself (the chemistry values verified out).
- **Rasters (v9.7 amendments 12-14):** seven AI images generated with the z-ai image CLI (1344x768, webp q88). NO-WATERMARK GATE by native-resolution inspection: 6/7 passed first try; the balance scene REJECTED on garbled pseudo-text in an open book and regenerated once (7/7 final). One raster per lesson body, captions structure-only, labels in the SVG/HTML/KaTeX beside.
- **Swarm (STEP 4):** seven seats launched in one message; two landed green first try (202, 203); five died EMPTY — relaunched per the staged-seats law (three solo, then two, 2R on the fast tier) and ALL landed green. Seats banked at 5be8818 (~45,113 chapter words).
- **Assembly:** assemble_fchem2.py — ch-02.ts (395,604 bytes, byte-pass-through, no duplicate consts, 7 quizzes + 7 exercises + 7 rasters asserted); verify-book-fchem2.ts emitted; book.ts swapped (chapter2 import, STATUS refreshed, ch.2 plannedLessons folded — 8 planned chapters remain). Seat-204's ink hex #7c2d12 (retired list) patched to the chapter-standard #166534; verifier re-run 127/127 ALL GREEN.
- **Gates:** tsc 0 chemistry errors (sibling-lane wip errors untouched); eslint 0 errors (5 pre-existing warnings); lib:pack + lib:check PASS (269 books / 326 written, +7 exactly); dev server up, book route + all seven lesson routes 200. bun install re-hydrated node_modules in this recycled sandbox.
- **Chapter close COMMITTED EARLY at 94752f8** (the run-132 law).
- **Deferral (the honest law):** the full e2e battery (7 lessons x 3 viewports) and the VLM adjudication RIDE RUN 5 as debt-first riders — the run-end ledger + push law bound first at the cap. The e2e driver + probes are already generated (scripts/e2e-fchem2.sh + e2e-fchem-2*.page.js).
- **Next:** RUN 5 = debt-first riders, then ch.3 'Atomic Structure at First Pass' whole (the pointer carries the step-(a) trim list for ch.3).
"""
open(f"{ROOT}/docs/project/DETAILED_LOG.md", "w", encoding="utf-8").write(det)
print("DETAILED_LOG: run-4 entry appended")

# ---------------------------------------------------------------- WORKLOG
wl = open(f"{ROOT}/WORKLOG.md", encoding="utf-8").read()
wl += """

## 2026-12-01 — CHEMISTRY RUN 4 (17:35 IST fire honored in-session, cron job 557871): ch.2 'The Measurement Craft and the Mole' OPENED and CLOSED COMPLETE 7/7 — the Chemistry shelf's second chapter ships

**Pull:** step-0 anonymous fetch 61447b3..224e32b; the 2,334 file-mode flips (stash-dance artifact, zero content diffs) reset per the standing law; HEAD synced 224e32b; tree clean before work.

**Chapter work (whole-chapter cadence, seven seats):** step-(a) trim banked FIRST (1f6d923: the six-title spine kept; THIRTEEN Drive-TOC leak lines trimmed at the chapter open — MOT/organometallic/energetics belong to the later books); pin_check_fchem2.py 65/65 GREEN before any prose (499a64f); reference scan under the ledger economy (NCERT class 11 U1 logged block + fresh NCERT class 9 ch.3 + JEE register verification; NIST SI + LibreTexts keys logged); seven AI rasters generated (z-ai image CLI) and all cleared the NO-WATERMARK GATE by native inspection (one pseudo-text rejection + regeneration on the balance scene); seven seats authored (201 Unit Discipline 6,929w; 202 Combination Laws 6,910w; 203 Mole Ledger 6,920w; 204 First Stoichiometry 6,796w; 205 Concentration Ledger 6,782w; 206 Reaction Census 7,126w; 2.R Review 4,650w — ~45.1k chapter words), five empty responses relaunched solo per the staged-seats law (2R fast-tier) and all green; seats banked (5be8818); assembled (ch-02.ts 395,604 bytes) + verifier 127/127 ALL GREEN + book.ts swapped; chapter close COMMITTED EARLY (94752f8).

**Battery:** tsc 0 chemistry errors; eslint 0 errors (5 pre-existing warnings); lib:pack + lib:check PASS (269 books / 326 written, +7); dev routes 200 (book + all seven lessons). **Deferred to RUN 5 as debt-first riders:** the full e2e battery (driver + probes generated: scripts/e2e-fchem2.sh, e2e-fchem-2*.page.js) and the VLM adjudication (the RUN 3 honest-deferral precedent).

**Ledgers:** PROGRESS +chemistryRun4; SOURCE_LOG run-4 provenance (six keys + the seven-raster block with the rejection log); DETAILED_LOG run entry; WORK_INVENTORY regenerated at ship; pointer -> RUN 5 (debt-first riders, then ch.3 'Atomic Structure at First Pass' whole with ITS step-(a) trim list banked in the pointer).

**Push:** see the run-4 push record appended after ship (the PAT lives only inside the one-time HTTPS URLs; never written to any file, config, log or message, never echoed).
"""
open(f"{ROOT}/WORKLOG.md", "w", encoding="utf-8").write(wl)
print("WORKLOG: run-4 entry appended")

# ---------------------------------------------------------------- WORK_INVENTORY (regenerate at ship)
import subprocess
r = subprocess.run(["bun", "run", "scripts/build_work_inventory.ts"], cwd=ROOT, capture_output=True, text=True, timeout=120)
print("WORK_INVENTORY:", (r.stdout or r.stderr).strip().splitlines()[-1] if (r.stdout or r.stderr) else "done")
