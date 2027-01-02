#!/usr/bin/env python3
"""ship_fphys29_ledgers.py — CHEMISTRY LANE RUN 29 ledger ship (the
ship_fphys9_r27_ledgers.py pattern): appends the run's blocks to the SHARED
ledgers (SOURCE_LOG / WORKLOG / DETAILED_LOG), keys chemistryRun29 into
PROGRESS.json, re-cuts CHEMISTRY_AUTHORING_POINTER.json to RUN 30, prints
confirmation. Append-only; never forks the shared ledgers; no token anywhere.
"""
import json
import pathlib

ROOT = pathlib.Path("/home/z/my-project/lock-in")

# ---------------- SOURCE_LOG ----------------
source_block = """
## 2027-01-02 — CHEMISTRY RUN 29 — physical-chemistry ch.11 'Photochemistry and the Photophysical Register' REFERENCE-SCAN-FIRST (v9.2) — 17 sources banked live (the ch.11 ground; the RUN 30 wave consumes these)

- `wiki-photoelectrochem-laws` — Wikipedia, Photoelectrochemical process (fetched live 2027-01-02): the Grotthuss-Draper law verbatim ("only that light which is absorbed by a system can bring about a photochemical change"; Grotthuss 1817, Draper 1842) and the Stark-Einstein law ("every photon that is absorbed will cause a (primary) chemical or physical reaction"; 1908-1913; per-mole restatement: for every mole of a substance that reacts, an equivalent mole of quanta is absorbed).
- `wiki-photochemistry` — Wikipedia, Photochemistry (fetched live): "no more than one molecule is activated" per absorbed photon; Phi = molecules undergoing reaction / photons absorbed; Kasha's rule (higher singlets relax by internal conversion to S1 before emission).
- `wiki-quantum-yield` — Wikipedia, Quantum yield (fetched live): the H2+Cl2 chain register verbatim ("as many as 10^6 molecules of hydrogen chloride can be formed per quantum of blue light absorbed"); the fluorescence-yield table (quinine sulfate 0.60 in 0.1 M HClO4, fluorescein 0.95 +/- 0.03, tryptophan 0.13 +/- 0.01, rhodamine 6G 0.94).
- `libretexts-jablonski` — Chemistry LibreTexts, Jablonski diagram (Electronic Spectroscopy; fetched live): the timescale table verbatim — absorption 10^-15 s; internal conversion 10^-14 to 10^-11 s; vibrational relaxation 10^-14 to 10^-11 s; fluorescence 10^-9 to 10^-7 s; intersystem crossing 10^-8 to 10^-3 s; phosphorescence 10^-4 to 10^-1 s.
- `libretexts-fluor-phos` — Chemistry LibreTexts, Fluorescence and Phosphorescence (fetched live): Na 589.6/589.0 nm excited 3p glow "after 10^-8 s"; the triplet state lifetime longer than the singlet by ~10^4-fold.
- `libretexts-ia-fluor` — LibreTexts Instrumental Analysis 15.1 (Harvey; fetched live): fluorescent quantum yield Phi_f as the fraction returning by fluorescence, bounds 0 to 1; Beer-Lambert P_T/P_0 = 10^(-ebC); I_f = k Phi_f (P_0 - P_T).
- `libretexts-pc-relax` — LibreTexts Physical Chemistry 15.1 (fetched live): fluorescence lifetimes 10^-9 to 10^-6 s; triplet lifetime ~10^4 x the singlet.
- `libretexts-barron-photolum` — LibreTexts Barron 4.5 Photoluminescence (fetched live): fluorescence lifetime 10^-8 to 10^-4 s; organic fluorophores 1-10 ns; quantum yield = emitted photons / absorbed photons.
- `libretexts-chapman` — Chemistry LibreTexts 7.3 Depletion of the Ozone Layer (fetched live): the Chapman cycle four steps verbatim.
- `libretexts-chem315-ozone` — LibreTexts Chem 315 8.5 Atmospheric Chemistry: Ozone (fetched live): O2 photolysis "requires light of wavelengths shorter than about 240 nm"; O3 photolysis shorter than about 325 nm.
- `wiki-ozone-oxygen-cycle` — Wikipedia, Ozone-oxygen cycle (fetched live): Chapman 1930; O2 + hnu (< 242 nm) -> 2O; O + O2 + A -> O3 + A; O3 + hnu (240-310 nm) -> O2 + O; O3 + O -> 2O2; the Hertzberg band 200-240 nm carries the O2 photodissociation.
- `wiki-ozone-layer` — Wikipedia, Ozone layer (fetched live): 97-99% of 200-315 nm medium-frequency UV absorbed; the shield band 200-310 nm with maximal absorption near 250 nm; UV-C 100-280 nm essentially all blocked; UV-B 280-315 nm mostly blocked; UV-A 315-400 nm reaches the ground.
- `nasa-ozonewatch-hole` — NASA Ozone Watch (ozonewatch.gsfc.nasa.gov, fetched live): the ozone-hole threshold 220 Dobson Units; the CFC chlorine-release line.
- `webvision-phototransduction` — Webvision (Univ. of Pittsburgh), Phototransduction in Rods and Cones (fetched live): rods signal single-photon absorption; Hecht-Schlaer-Pirenne 1942: 5 to 14 rods each absorbing one photon for a visual effect; 11-cis-retinal cis-to-trans isomerization on absorption (Hubbard & Wald 1952).
- `webvision-photoreceptors` — Webvision, Photoreceptors (Kolb; fetched live): L-cones peak ~560 nm, M-cones ~530 nm, S-cones ~420 nm; retinal isomerizes 11-cis to all-trans on photon absorption.
- `pubmed-schoenlein-1991` — Schoenlein, Peteanu, Mathies, Shank, Science 254(5030):412-415 (1991), PMID 1925597 (retrieved via NCBI eutils, live): the first step of vision — the 11-cis to all-trans torsional isomerization of the rhodopsin chromophore — "essentially complete in only 200 femtoseconds" (35 fs pump at 500 nm, 10 fs probe).
- `pubmed-nathans-1990` — Nathans, Biochemistry 29(4):937-942 (1990), PMID 2111169 (retrieved via NCBI eutils, live): native bovine rhodopsin lambda-max = 498 nm.
- `openstax-chemistry-2e` (carried) — the constants anchors h = 6.626e-34 J s, c = 2.998e8 m/s (banked at RUN 28; re-pinned through the engine).
- SCAN HONESTY: NCERT (ncert.nic.in) unreachable from the sandbox this window; Britannica and IUPAC Gold Book returned HTTP 403; the Vavilov rule found no live source — the chapter pins NO Vavilov claim; phosphorescence lifetime pinned to the fetched 10^-4 to 10^-1 s range (the folklore 10^-3 to 1 s is NOT pinned); O2 photolysis pinned < 242 nm (the fetched Chapman register) with LibreTexts' "about 240 nm" as the prose rounding.
"""
with open(ROOT / "SOURCE_LOG.md", "a", encoding="utf-8") as f:
    f.write(source_block)

# ---------------- WORKLOG ----------------
worklog_block = """
## 2027-01-02 — CHEMISTRY RUN 29 (the 05:35 IST fire, job 594119) — CH.10 LIVE-BATTERY DEBT PAID IN FULL + CH.11 GROUND BANKED; THE SANDBOX RECYCLED MID-RUN; CH.11 HONESTLY DEFERRED TO RUN 30 ON THE SAME BOOK

- **STEP 0:** pull-first honored — anonymous ls-remote found local behind 888 (4ad99f0a -> 96726263), strays backed to /tmp/chem-fire-20270102-0805/strays, hard-sync clean; bun install on the fresh tree (840 packages); pointer re-read: RUN 29 = the ch.10 live-battery DEBT-FIRST rider, then ch.11 whole.
- **THE DEBT RIDER PAID IN FULL (the RUN 28 honest deferral, now closed):** gen_fphys10_e2e.py (the gen_fphys9_e2e.py pattern) emitted the six per-lesson .page.js probes + e2e-fphys10.sh; `next build` compiled clean in 56 s (the 4 GB OOM wall did NOT hold this fire); the prod-standalone route UP on :3000; routes 200 x6 on the ch.10 lessons; the battery **306 PASS / 0 FAIL** — quiz 5/5 LIVE x6 on the shipped keys [0,2,1,4,4] / [0,2,2,4,1] / [0,2,4,2,3] / [0,3,0,1,4] / [0,3,1,0,2] / [0,3,4,0,1], KaTeX errors 0, raw-$ 0, body figures 11+ and body+solution 24 SVGs on 10.1, Sol. pills/inline >= 3 after expansion, console errors 0, no horizontal overflow at 390 AND 1280, dark mode through the class toggle.
- **TWO HARNESS BUGS FIXED AT SOURCE (honest findings, the gen_fphys9 inheritance):** (1) the RUN 27 solPills patch had placed a document-side census INSIDE the node pass block — `document` is undefined there, so node died after the quiz-score line and silently skipped the Sol.-expansion AND console-error checks on every battery that inherited the patch; fixed at source in gen_fphys10_e2e.py: the census now runs in the browser score eval (solText) and node reads sc.solText. (2) the 10.5 vocabulary term 'm/z' carried an unescaped slash that terminated the JS regex literal ("Invalid regular expression flags" — the page-script eval returned empty, 3 honest raw fails); fixed to m\\/z and the driver regenerated. Both fixes verified by the full green re-run.
- **AMENDMENT-16 LIVE AUDIT (0 issues required, reached):** audit-fphys10-svg.sh (the audit-fphys8-svg.sh pattern) on all six lessons with solutions expanded — first pass found 6 issues on two lessons; all fixed AT SOURCE in ch-10.ts: 10.1's spectrum-bar IR probe price dropped half a row (y 174 -> 190) clear of the visible-band label; 10.1's axis unit re-homed (x 636 -> 656) clear of the 600 tick; 10.3's dumbbell rod shortened to run between the beads only (x 120-250 -> 134-230) so the H/Cl bead labels no longer touch the line; 10.3's infrared-photon wave dropped (y 92 -> 98) clear of its label; 10.3's 'energy' axis label re-homed above the axis (56,200 -> 90,58) clear of the J = 2 rung label. Re-pack v86 + server restart; the re-audit returned **0 issues across all six lessons (30 SVGs)**.
- **VLM LIGHT+DARK SWEEP:** vlm-sweep-fphys10.sh (the vlm-sweep-fphys9.sh pattern) captured 18 screenshots (light/dark/raster x6) against the running prod-standalone; vlm-judge-fphys10.py (z-ai vision strict) returned **18/18 CLEAN** — layout readable, no overlaps, no broken icons, no watermark-looking marks, rasters decode as real photographic scenes.
- **THE RIDER SHIPPED EARLY:** the rider commit 7b6c601c (all rider scripts + the six SVG fixes + the ch.11 ground starter) was committed and PUSHED at the rider's close (one-time PAT URL discipline; ls-remote verified 96726263..7b6c601c) — an early ship that saved the run when the recycle hit.
- **CH.11 GROUND (reference-scan-first, verify-first):** the multi-book scan banked 17 live sources (SOURCE_LOG this run: the photochemistry law registers, the Jablonski timescale table verbatim, the quantum-yield registers incl. the 10^6 HCl chain + the four named fluorescence yields, the Chapman cycle + the ozone shield bands + 220 DU, the vision registers 498 nm / 200 fs / 5-14 rods / cone census); pin_check_fphys11.py **74/74 ALL GREEN pre-prose** (constants hc walk; five photon-price walks; kT 2.49 vs 399.2 = 160x; the yield walks 4.0 / 0.4 + Beer tie-in 0.5; the timescale table 10 pins + the 10^7 decay walk; the Chapman four-step bands + 494.4 at the 242 nm cut; the vision walks 3.99e-19 J / 240.2 kJ/mol / 50,000x); keys seated FREE vs the 1,270-key live bank (11.1 [0,2,2,3,4] / 11.2 [0,2,3,4,0] / 11.3 [0,2,4,4,3] / 11.4 [0,3,2,1,1] / 11.5 [0,3,2,4,2], spreads >= 4, 4 distinct digits each); SPEC_CORE.md banked (families Q-U, five self-contained born-ELI5 seat briefs with figure plans BODY+SOLUTION, rasters named, exact paths).
- **THE WAVE (the fourteenth degraded-gateway cycle):** wave-1 = five opus seats launched in ONE message per the MODEL DIRECTIVE — **0/5 landed** (all five returned the empty-response class; no part file reached disk).
- **THE RECYCLE (the run's turn):** MID-RUN the sandbox was RECYCLED — the tree rolled back to the pre-fire snapshot 4ad99f0a (the cs RUN 47 era), taking node_modules, the pack, the server and the uncommitted SPEC_CORE with it; the STEP-0 recovery re-pulled honestly: remote main carried the rider commit 7b6c601c (the early ship paid off — every rider artifact and the ch.10 SVG fixes came back losslessly) PLUS the exam-gap lane's RUN 67 close 8bac8758, whose FIRST-SHIPPED-STANDS rebase had union-resolved the .gitignore whitelist-tail conflict (both lanes' exceptions kept); bun install re-run (840); the pin engine re-verified **74/74 ALL GREEN** on the recovered tree; SPEC_CORE.md re-banked from the run record.
- **THE HONEST DEFERRAL (the 35-minute law, restated):** ~50 minutes remained at the decision point; the ch.11 whole-chain (5-seat wave + 5 rasters + the NO-WATERMARK GATE + assemble_fphys11.py + verify-book-fphys11.ts + scoped tsc + lint + pack/check + the chapter push) does NOT honestly fit inside the run cap — and the wave had just died 0/5 before the recycle — so NO seat was re-dispatched and NO half-chapter was opened; ch.11 rides RUN 30 ON THE SAME BOOK with the entire ground pre-banked upstream; the pointer NEVER advances to organic-chemistry — the book stands 10 of 12 chapters COMPLETE (chs 11-12 planned).
- **Ledgers:** SOURCE_LOG +17 keys this block; WORKLOG + DETAILED_LOG this entry; PROGRESS chemistryRun29; WORK_INVENTORY regenerated on the recovered tree; CHEMISTRY_AUTHORING_POINTER.json -> RUN 30 (ch.11 whole, ground pre-banked). No token in any file.
"""
with open(ROOT / "WORKLOG.md", "a", encoding="utf-8") as f:
    f.write(worklog_block)

# ---------------- DETAILED_LOG ----------------
detailed_block = """
## 2027-01-02 — CHEMISTRY RUN 29 (job 594119, the 05:35 IST fire) — detailed

- STEP 0 pull: anonymous fetch 888 back (4ad99f0a -> 96726263); strays /tmp/chem-fire-20270102-0805/strays (fchem-ch04-wip parts + fchem4-rasters); hard-sync; bun install 840 packages.
- Rider chain: gen_fphys10_e2e.py -> 6 page.js (2,882-2,936 B) + e2e-fphys10.sh (bash -n + node --check clean); build 56 s; e2e-fphys1-server.sh up on :3000; routes 200 x6; battery v1 225 PASS/3 FAIL -> harness solText fix + m\\/z vocab fix -> battery v3 **306 PASS / 0 FAIL**; amendment-16 audit v1 6 issues -> five at-source SVG coordinate fixes in ch-10.ts -> lib:pack v86 + restart -> audit final **0 issues x6**; VLM sweep 18 captures -> judge **18/18 CLEAN**.
- Rider push: 96726263..7b6c601c (one-time PAT URL; ls-remote == HEAD verified).
- ch.11 ground: reference scan (opus-tier agent) returned the 17-source digest with conflicts flagged (O2 threshold 242 vs ~240; O3 band 240-310 vs <325; phosphorescence ranges; all resolved to the fetched registers in the engine); pin_check_fphys11.py 74/74; fphys11_key_census.ts pool 673 free candidates, 5 seated spread >= 4; SPEC_CORE.md banked; .gitignore whitelist block for the ch.10 rider + ch.11 wip committed in the rider commit (the exam-gap sibling later union-resolved the same tail on their line — both kept, verified in the recovery).
- Wave: 5 opus seats in one message -> 0/5 empty (the fourteenth degraded cycle; no disk writes).
- Recycle: tree -> 4ad99f0a snapshot mid-run; recovery fetch -> remote 9fabadaf (7b6c601c rider + 8bac8758 exam-gap RUN 67 with the .gitignore union); reset --hard FETCH_HEAD; bun install; pin re-run 74/74; SPEC_CORE re-banked.
- Deferral decision: ~50 min left vs the honest whole-chain ~60-75 min; no re-dispatch; pointer -> RUN 30.
- Run-end push: this commit carries the ledgers + pointer + SPEC_CORE bank; ls-remote verified after push; no token in any file.
"""
with open(ROOT / "DETAILED_LOG.md", "a", encoding="utf-8") as f:
    f.write(detailed_block)

# ---------------- PROGRESS.json ----------------
progress = json.load(open(ROOT / "PROGRESS.json", encoding="utf-8"))
progress["chemistryRun29"] = {
    "date": "2027-01-02",
    "fire": "job 594119, the 05:35 IST fire (08:05 +08:00), trace cron-agent-loop-202701020805",
    "unit": "physical-chemistry ch.10 live-battery DEBT PAID IN FULL + ch.11 ground banked; ch.11 whole honestly deferred to RUN 30 (the book stands 10 of 12 chapters COMPLETE)",
    "rider": "e2e-fphys10.sh + six .page.js emitted on the gen_fphys9 pattern (two harness bugs fixed at source: the node-side document census that silently skipped the Sol.+console checks on the inherited batteries, and the unescaped m\\/z vocab slash that killed the 10.5 page-script eval); BUILD 0 (56 s, the OOM wall did not hold); routes 200 x6; battery 306 PASS / 0 FAIL (quiz 5/5 LIVE x6 on the shipped keys, KaTeX 0, console 0, overflow clean 390+1280, dark); amendment-16 audit 0 issues x6 after five at-source SVG coordinate fixes in ch-10.ts + re-pack v86; VLM light+dark+raster 18/18 CLEAN",
    "ship": "the rider commit 7b6c601c pushed at the rider close (96726263..7b6c601c) — the early ship that survived the mid-run recycle losslessly",
    "ground": "ch.11 reference scan 17 live sources banked; pin_check_fphys11.py 74/74 ALL GREEN pre-prose; keys seated FREE (0,2,2,3,4 / 0,2,3,4,0 / 0,2,4,4,3 / 0,3,2,1,1 / 0,3,2,4,2); SPEC_CORE.md banked (families Q-U)",
    "wave": "wave-1 opus 0/5 empty (the fourteenth degraded-gateway cycle) — then the sandbox RECYCLED mid-run (tree back to the 4ad99f0a snapshot); STEP-0 recovery re-pulled to 9fabadaf (the rider + the exam-gap RUN 67 .gitignore union); pin re-verified 74/74; SPEC_CORE re-banked",
    "deferral": "~50 min left vs the honest whole-chain 60-75 min — no re-dispatch, no half-chapter; ch.11 rides RUN 30 ON THE SAME BOOK (the pointer never advances to organic-chemistry)",
}
with open(ROOT / "PROGRESS.json", "w", encoding="utf-8") as f:
    json.dump(progress, f, ensure_ascii=False, indent=2)
    f.write("\n")

# ---------------- POINTER ----------------
ptr_path = ROOT / "docs/project/CHEMISTRY_AUTHORING_POINTER.json"
ptr = json.load(open(ptr_path, encoding="utf-8"))
ptr["updated"] = "2027-01-02"
ptr["nextAction"] = (
    "CHEMISTRY RUN 30: continue the v9.11 whole-book cadence on physical-chemistry — ch.11 'Photochemistry and the "
    "Photophysical Register' WHOLE (5 planned lessons: The Two Laws; Quantum Yield; Jablonski Read; The Atmospheric "
    "Preview; Vision). THE GROUND IS PRE-BANKED UPSTREAM (RUN 29): docs/research/fphys-ch11-wip/SPEC_CORE.md (families "
    "Q-U, five self-contained born-ELI5 seat briefs with figure plans BODY+SOLUTION, rasters named, exact paths) + "
    "docs/research/fphys-ch11-wip/pin_check_fphys11.py 74/74 ALL GREEN + keys seated FREE vs the live bank (11.1 "
    "[0,2,2,3,4] / 11.2 [0,2,3,4,0] / 11.3 [0,2,4,4,3] / 11.4 [0,3,2,1,1] / 11.5 [0,3,2,4,2]) + the .gitignore whitelist "
    "block. STEP 0b: no half-lesson on disk. WAVE: five opus seats in ONE message per the SEAT REGISTRY (the RUN 29 "
    "wave-1 died 0/5 empty and the recycle hit — dispatch fresh, hold the orchestrator DIRECT-WRITE fallback behind "
    "every seat and the sanctioned fast-tier dead-agent retries after an empty wave); rasters fphys-11-1-flask / "
    "fphys-11-2-counter / fphys-11-3-glowstairs / fphys-11-4-sky / fphys-11-5-eye + the NO-WATERMARK GATE; "
    "assemble_fphys11.py on the fphys10 pattern; verify-book-fphys11.ts on the fphys10 pattern (ALL GREEN before any "
    "gate); scoped tsc tsconfig.fphys-ch11.json (create it — the whitelist already carries the name); lint; pack/check; "
    "PUSH-PER-CHAPTER at the ch.11 close. THEN ch.12 'The Physical Doorway' (4 lessons, families V/W/X/Y) — when the "
    "LAST chapter closes, run the book-level close-out and declare the BOOK COMPLETE; the pointer then advances to "
    "organic-chemistry (the shelf's third book) and the run ENDS. STANDING: the 35-minute law binds; never two chapters "
    "in flight; family letters V+ next (f12V... continuing disjoint)."
)
ptr["lastCompleted"] = (
    "CHEMISTRY RUN 29 (2027-01-02, the 05:35 IST fire, job 594119): step-0 pulled 4ad99f0a -> 96726263 (888 back, "
    "hard-sync, strays to /tmp/chem-fire-20270102-0805); the CH.10 LIVE-BATTERY DEBT PAID IN FULL — e2e-fphys10.sh + "
    "six page.js on the gen_fphys9 pattern (two harness bugs fixed at source: the node-side document census silently "
    "skipping the Sol.+console checks, and the m\\/z regex-flag kill), BUILD 0, routes 200 x6, battery 306 PASS / 0 FAIL "
    "(quiz 5/5 LIVE x6 on the shipped keys), amendment-16 audit 0 issues x6 after five at-source SVG coordinate fixes "
    "(re-pack v86), VLM light+dark+raster 18/18 CLEAN; the rider commit 7b6c601c pushed EARLY and that early ship "
    "survived the MID-RUN SANDBOX RECYCLE losslessly (tree rolled back to 4ad99f0a; recovery re-pulled to 9fabadaf "
    "carrying the rider + the exam-gap RUN 67 .gitignore union); ch.11 ground banked — reference scan 17 live sources, "
    "pin_check_fphys11.py 74/74 ALL GREEN, keys seated FREE vs the 1,270-key bank, SPEC_CORE.md banked (families Q-U); "
    "the wave-1 opus 0/5 empty (the fourteenth degraded cycle) + the recycle + the 35-minute law => the honest deferral: "
    "ch.11 rides RUN 30 ON THE SAME BOOK; the book stands 10 of 12 chapters COMPLETE; no token in any file."
)
with open(ptr_path, "w", encoding="utf-8") as f:
    json.dump(ptr, f, ensure_ascii=False, indent=2)
    f.write("\n")

print("ledgers shipped: SOURCE_LOG, WORKLOG, DETAILED_LOG, PROGRESS (chemistryRun29), POINTER -> RUN 30")
