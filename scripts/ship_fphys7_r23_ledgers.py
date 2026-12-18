#!/usr/bin/env python3
"""ship_fphys7_r23_ledgers.py — CHEMISTRY RUN 23 ledger close (bank-first):
PROGRESS += chemistryRun23 (newest-first); SOURCE_LOG += the run-23 ground +
consumption entries; DETAILED_LOG += the run-23 block; pointer -> RUN 24 (the
close chain on the banked 11-seat bank + the ch.6 VLM debt disposition).
WORKLOG.md is appended by hand (it is append-only prose)."""
import json, io

ROOT = "/home/z/my-project/lock-in"

# ---------- PROGRESS.json ----------
pp = f"{ROOT}/docs/project/PROGRESS.json"
prog = json.load(open(pp))
chem23 = {
    "date": "2026-12-18",
    "fire": "job 557871, the 23:35 IST fire of 2026-12-18, trace cron-agent-loop-202612190205",
    "riders": "the RUN 22 deferral RIDDEN debt-first: the VLM crop sweep on the seven ch.6 rasters + 28 body SVGs (light+dark, Playwright 1280x900) — 7/7 rasters WATERMARK-CLEAN (0 watermark/logo/credit findings anywhere in the chapter), 2 raster rendering defects (6-1 runner anatomy, 6-4 tea object) + 5 confirmed / 2 partial / 2 refuted SVG layout flags across 6.4/6.5/6.7 logged honestly in docs/research/fphys-ch07-wip/RUN23_VLM_DEBT_REPORT.md (fixes ride the figures lane / a close-chain patch, ch.6 untouched this fire)",
    "research": "OpenStax Chemistry 2e ch.10 'Liquids and Solids' (real book, CC BY 4.0) fetched live — the full 203 MB text pulled, §10.5+§10.6 cut to refs/extract-openstax-ch10-solids.md (2124 lines, Examples 10.14/10.15 + CYL Ag/Ni + the seven-systems/ionic-structures censuses), the PDF deleted per the storage law; NCERT rationalised lech101 = 'Solutions' (the Solid State unit dropped from the rationalised class-12, verified live from ncert.nic.in) — the school solid-state register grounded via engine-computed canons + internet verification; SOURCE_LOG run-23 entries",
    "unit": "physical-chemistry ch.7 'The Solid State' OPENED AS A BANK — ALL ELEVEN SEATS banked harness-green (701 7423 / 702 7142 / 703 6781 / 704 6607 / 705 6280 / 706 7939 / 707 8061 / 708 6331 / 709 6624 / 710 7805 / 711 7453 counted words, 78,446 total), 11/11 rasters generated + vision-clean, pin_check_fphys7.py 106/106 pre-prose, 11 quiz keys probed free vs the LIVE 985-key bank (min intra-chapter L1 spread 4)",
    "next": "RUN 24 = the ch.7 close chain (assembly + verifier + gates + e2e on the banked seats) per the 35-minute law; the ch.6 VLM-report defects ride as debt-first patches"
}
# newest-first: rebuild the dict with chemistryRun23 first
newd = {"chemistryRun23": chem23}
newd.update(prog)
json.dump(newd, open(pp, "w"), indent=2, ensure_ascii=False)
print("PROGRESS.json: chemistryRun23 seated first")

# ---------- SOURCE_LOG.md ----------
entry = """
## 2026-12-18 — CHEMISTRY LANE RUN 23 (job 557871, the 23:35 IST fire): the ch.7 'The Solid State' reference scan (fphys7-ground)
- OpenStax Chemistry 2e (real book, CC BY 4.0, cnx.org/content/col26069) — the FULL book PDF pulled live from the d3bxy9euw4e147.cloudfront.net mirror (1331 pages, 203 MB), ch.10 'Liquids and Solids' located (pp. 521+), §10.5 The Solid State of Matter + §10.6 Lattice Structures in Crystalline Solids cut to docs/research/fphys-ch07-wip/refs/extract-openstax-ch10-solids.md (2124 lines): Examples 10.14 (alpha-polonium sc a=336 pm -> d=9.16, r=168 pm) and 10.15 (Ca fcc a=558.8 pm -> d=1.53, r=197.6 pm), the Check-Your-Learning silver (a=409 pm -> 144 pm, 10.5) + nickel sc-falsification (2.23 vs 8.90) censuses, the packing efficiencies (68% bcc, 74% fcc/ccp + CN census), the CCP/HCP stacking + metal-family registers (CCP Ag/Al/Ca/Cu/Ni/Pb/Pt; HCP Cd/Co/Li/Mg/Na/Zn; ~two-thirds close-packed), the seven-systems/14-unit-cells figure, and the ionic-crystals/holes sections (tetrahedral/octahedral holes). The 203 MB working PDF + full text DELETED per the step-(2d) storage law; the extract banked in the wip refs/.
- NCERT: the rationalised 2022-23 class-12 lech101 verified LIVE from ncert.nic.in = 'Solutions' (Unit 1, 30 pp) — the Solid State unit was DROPPED from the rationalised edition, so the old-edition chapter is not on the NCERT server; the wayback/archive mirrors did not yield a fetchable old lech101 PDF this fire (network egress limits on archive.org). The school solid-state register (NaCl 564 pm -> 2.165, the radius-ratio windows 0.225/0.414/0.732, SrCl2-doping vacancy arithmetic, Born-Haber NaCl census, Schottky/Frenkel/F-centre canon) was grounded ENGINE-FIRST: every number recomputed in scripts/pin_check_fphys7.py (106/106 ALL GREEN pre-prose) from first principles + the stated thermochemical census (dHf -411.2, dHsub 107.3, IE1 495.8, half-D 121.35, EA -348.6 -> U 787.2), never from memory alone; the register's ~788 rounding named honestly in prose where it differs from engine truth 787.2.
- The two-independent-references law: (1) OpenStax Chemistry 2e ch.10 (a real book) + (2) the internet school-register verification (the z-ai web-search snapshot set on the NCERT solid-state censuses + the mirror landscape). HONEST LOG: temporary-references/ carries no chemistry book this fire (keph203 only) -> the sanctioned BOOKS-AND-INTERNET fallback per v9.2.
- CONSUMPTION: all eleven seats consumed the registers at write time — every roster, number, figure, quiz item and exercise is OUR OWN on pin_check_fphys7.py's 106 GREEN pins + the seat harnesses' engine sections; the OpenStax examples are re-created as original teaching censuses (study-never-reproduce).
- RASTERS: 11 AI-generated scene rasters (z-ai image CLI -> PIL webp q88, public/figures/physical-chemistry/fphys-7-*.webp), each vision-inspected at native resolution by its seat agent (NO-WATERMARK GATE): all clean, no text/math inside any raster.
"""
with io.open(f"{ROOT}/SOURCE_LOG.md", "a", encoding="utf-8") as f:
    f.write(entry)
print("SOURCE_LOG.md: run-23 entries appended")

# ---------- DETAILED_LOG.md ----------
det = """
## CHEMISTRY RUN 23 — 2026-12-18 (23:35 IST fire, job 557871) — physical-chemistry ch.7 'The Solid State' OPENED AS A BANK — ALL 11 SEATS HARNESS-GREEN

Step-0 pull 4ad99f0a -> fc1a28ba (ff, 438 commits behind; the merge aborted on the untracked fchem-ch04-wip strays colliding with origin's TRACKED copies — strays backed aside to /home/z/my-project/fchem-stray-backup-20261219-0205 per FIRST-SHIPPED-STANDS, tracked content restored via git checkout, tree clean). RESEARCH: OpenStax Chemistry 2e ch.10 fetched live (203 MB -> the §10.5+§10.6 extract banked, PDF deleted); NCERT rationalised lech101 verified = 'Solutions' (Solid State dropped from the rationalised edition) -> the school register grounded engine-first. VERIFY-FIRST: pin_check_fphys7.py written and run 106/106 ALL GREEN pre-prose (the packing-efficiency formulas caught a real z-factor slip in the engine's own first draft — fixed BEFORE any prose; the Au M-pin re-keyed to engine truth 195.9); fphys7_key_census.ts probed 11 keys free vs the LIVE 985-key bank (324 dupes in the bank; 673 distinct keys used; the seated 11 all non-degenerate, min intra-chapter L1 spread 4). HARNESS GENERATOR: gen_fphys7_harnesses.py emitted 11 harnesses (fresh helper scheme f7*/g7*/fphys7*/t7l-l7k/b7c7a7d7* — disjoint from ch.6's fp*/pa-pg so the assembled ch-07.ts cannot clash). SWARM: wave 1 = 11 seats + the VLM debt rider; 5 seats landed harness-green (701 7423 w, 705 6280, 707 8061, 708 6331 + 703 banked-on-disk despite its empty response — the staged-write law held, 6781 w); wave 2 (smaller specs, fast tier) landed 704 6607 + 709 6624 + 710 7805; the solo-relaunch ladder landed 702 7142 + 706 7939 + 711 7453. FINAL SWEEP: 11/11 harnesses ALL GREEN on the fresh tree, 78,446 counted chapter words, 11/11 rasters on disk (each vision-gated at native resolution by its seat agent). THE DEBT-FIRST RIDER: the ch.6 VLM crop sweep ridden — 7/7 rasters watermark-clean (0 watermark findings chapter-wide), 2 raster rendering defects + 5 confirmed/2 partial/2 refuted SVG layout flags logged in RUN23_VLM_DEBT_REPORT.md (honesty law: hallucinated claims refuted at source + code; ch.6 shipped files untouched). BANK-FIRST CLOSE under the 35-minute law: the assembly + verifier + gates + e2e chain deferred to RUN 24 with the bank pushed recycle-proof.
"""
with io.open(f"{ROOT}/DETAILED_LOG.md", "a", encoding="utf-8") as f:
    f.write(det)
print("DETAILED_LOG.md: run-23 block appended")

# ---------- pointer ----------
pptr = f"{ROOT}/docs/project/CHEMISTRY_AUTHORING_POINTER.json"
ptr = json.load(open(pptr))
ptr["updated"] = "2026-12-18"
ptr["nextAction"] = ("CHEMISTRY RUN 24 (the next honored fire): CLOSE physical-chemistry ch.7 'The Solid State' — the RUN 23 bank holds ALL ELEVEN SEATS harness-green "
  "(docs/research/fphys-ch07-wip/part-fphys70{1,2,3,4,5}7*.ts pattern: part-fphys701..711.ts, exports lessonFphys7A..K + the ch.6-style alias lessonFphysA..K, "
  "78,446 counted words; pin_check_fphys7.py 106/106; 11 rasters on disk + vision-clean). CHAIN (the RUN 22 assembly pattern, ~35 min budget): "
  "(0) DEBT-FIRST: the ch.6 VLM-report defects (docs/research/fphys-ch07-wip/RUN23_VLM_DEBT_REPORT.md: 2 raster rendering defects on 6-1/6-4, 5 confirmed SVG layout flags across 6.4/6.5/6.7 light+dark) — patch at source in ch-06.ts, re-audit 0, repack, OR log honestly and defer to the figures lane if the credential/render plane fights. "
  "(1) RE-PROVE the bank on the fresh tree: all 11 harnesses ALL GREEN (cd docs/research/fphys-ch07-wip && bun run v-fphys701..711.ts) + pin_check_fphys7.py 106/106. "
  "(2) ASSEMBLE: scripts/assemble_fphys7.py on the assemble_fphys6.py pattern — ch-07.ts byte-pass-through from the 11 parts (strip the WIP import line + the alias exports, rename lessonFphys7A..K -> lessonFphys701..711, keep the 11 preamble const families f7A..f7K disjoint), book.ts: import chapter7 + slot 7 swap (status planned -> complete, plannedLessons folded out per the no-leak law), STATUS census 6 -> 7 closed. "
  "(3) GATES: verify-book-fphys7.ts (the verify-book-fphys5.ts pattern — per-seat censuses, key seating vs the live all-books census, prereq chain resolution, the caret law 0, palette census, assembly integration); RE-PROBE the 11 keys against the LIVE bank before shipping (the RUN 22 collision lesson — siblings took three ch.6 keys); scoped tsc (tsconfig.fphys-ch07.json); scoped eslint 0; lib:pack (+11 exactly) + lib:check PASS; tex sweep 0; the amendment-16 SVG audit 0 across all 11 seats (scripts/audit-fphys7-svg.sh on the fphys5 pattern); build exit 0 @ heap 2560 (kill stale next-server zombies by pid — the thrice-met trap); prod-standalone routes 200 x12 + rasters 200 x11. "
  "(4) E2E: gen_fphys7_e2e.py -> e2e-fphys7.sh on the gen_fphys6_e2e.py pattern, 33 checks x 3 viewports x 11 lessons, quiz 5/5 LIVE on the seated keys, rasters naturalWidth, no overflow 390/1280, console clean — run on the PROD STANDALONE (the dev-OOM wall precedent). "
  "(5) CLOSE: ledgers + pointer -> RUN 25 (physical-chemistry ch.8 'Solutions and Colligative Properties' whole-chapter swarm per the registry) + push. The 35-minute law binds — if the chain cannot honestly complete, ship the re-proven bank + the e2e-debt note and end clean; never half-gated.")
ptr["lastCompleted"] = ("CHEMISTRY RUN 23 (2026-12-18, the 23:35 IST fire of 2026-12-18, job 557871, trace cron-agent-loop-202612190205): step-0 pulled 4ad99f0a -> fc1a28ba (fast-forward, 438 commits; fchem-ch04-wip strays backed aside, tracked content restored); the ch.6 VLM debt swept DEBT-FIRST (7/7 rasters watermark-clean, 2 raster + 7 SVG flags logged honestly in RUN23_VLM_DEBT_REPORT.md, fixes deferred); ch.7 'The Solid State' OPENED AS A BANK — research ground (OpenStax ch.10 real book extract + the engine-grounded school register), pin_check_fphys7.py 106/106 pre-prose, 11 keys probed free vs the LIVE 985-key bank, 11/11 seats banked harness-green across three waves (78,446 counted words, 11/11 AI rasters vision-clean), bank-first close under the 35-minute law, the close chain rides RUN 24.")
json.dump(ptr, open(pptr, "w"), indent=2, ensure_ascii=False)
print("pointer -> RUN 24")

# ---------- key census record ----------
kc = f"""import {{ allBooks }} from '../src/data/library/index'

// CHEMISTRY RUN 23 — the seated ch.7 keys (probed free vs the LIVE 985-key
// bank at 23:50 IST 2026-12-18; all non-degenerate, min intra-chapter L1
// spread 4; re-probe against the live bank at assembly time, RUN 24).
const seated: Record<string, string> = {{
  '7.1': '00031',
  '7.2': '00102',
  '7.3': '00233',
  '7.4': '00310',
  '7.5': '01013',
  '7.6': '01120',
  '7.7': '01303',
  '7.8': '02001',
  '7.9': '02231',
  '7.10': '03032',
  '7.11': '03200',
}}

const keys: string[] = []
for (const b of allBooks) {{
  for (const c of b.chapters) {{
    for (const l of c.lessons) {{
      const qb = l.blocks.find((x) => x.kind === 'quiz') as {{ kind: 'quiz'; items: Array<{{ answer: number }}> }} | undefined
      if (qb) keys.push(qb.items.map((i) => i.answer).join(''))
    }}
  }}
}}
console.log(`banked keys: ${{keys.length}}`)
for (const [seat, k] of Object.entries(seated)) {{
  console.log(`${{seat}} [${{k.split('').join(',')}}]: ${{keys.includes(k) ? 'COLLIDES — re-seat at assembly' : 'free'}}`)
}}
"""
open(f"{ROOT}/scripts/fphys7_key_census.ts", "w").write(kc)
print("fphys7_key_census.ts -> seated-keys record")
