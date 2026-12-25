#!/usr/bin/env python3
"""ledger_run50.py — the EXAM-GAP LANE RUN 50 ledger close: removes the three
RUN 49 close junk lines (a broken append that dumped the commit message behind
a conflict-marker prefix), appends the RUN 50 blocks to SOURCE_LOG / WORKLOG /
DETAILED_LOG (never-fork: union on the existing base), updates PROGRESS.json
and EXAM_GAP_POINTER.json, and extends the registry's gate row add-only."""
import json, re
from pathlib import Path

ROOT = Path('/home/z/my-project')
RUN_RECORD_WORKLOG = '''## 2026-12-25 — EXAM-GAP RUN 50 (job 555249, the 07:20 +08 fire, trace cron-agent-loop-202612250720) — thermodynamics ch.6 'Entropy' CLOSED COMPLETE 5 of 5 + the pol ch.6 VLM rider paid + the two gate defects found and fixed at source

- **STEP 0:** anonymous ls-remote e41d1ad3 == local HEAD e41d1ad3 — clean pull-first (zero drift, zero strays; the dangling oversized sibling backup commit 86dba599 confirmed OFF the pushed line).
- **STATE:** pointer -> RUN 50 DEBT-FIRST (the ch.6 close chain + the two riders). Collision check vs ALL EIGHT sibling pointers NEGATIVE (eng lane = theory-of-machines ch.3 next, cs = algorithms ch.6, physics = mechanics ch.6, chemistry = debt-first, figures = elementary-algebra 4.1, hss/lang idle, enhancement idle) — no lane holds thermodynamics or political-science ch.6.
- **THE SWARM (the amendment-5 staged ladder BEAT the wall this fire):** wave 1 (seats B/D/E from the banked specs) = all three died EMPTY (chapter-wall deaths #10-12; 12 total across the two fires). A haiku probe returned ALIVE — the wall kills heavy authoring seats, not the channel. Wave 2 = STAGE-1 relaunches (smaller scope, fast first save, multiple staged saves): ALL THREE LANDED (B 22.4 KB, D 23.1 KB, E 25.6 KB on disk at first report). Stage-2 resumes (sections 4-6 + quiz + exercises + formulas): ALL THREE LANDED (B 53.7 KB, D 49.3 KB, E 60.9 KB). Stage-3 resumes (the engines): ALL THREE GREEN.
- **THE FIVE ENGINES, ALL 0-FAIL:** v-therm6A 95/0 (6215w, key [2,0,1,4,3] — the RUN 49 orchestrator-solo seat finally got its engine per the pointer's step-2, built on the v-therm6C pattern with a documented check-48 correction: TS `${...}` interpolation dollars are syntax, not math delimiters, so parity counts math-delimiter dollars only) / v-therm6B 96/0 (6427w, key [4,1,0,2,3] — after a +1,600-word top-up lifted the floor from 4,635) / v-therm6C 99/0 (7142w, RUN 49's seat) / v-therm6D 97/0 (6303w) / v-therm6E 98/0 (6210w) = 485 checks, 0 fail, 32,297 counted chapter words, every seat over the 6,200 floor.
- **ASSEMBLY:** assemble_thermo6.py A B C D E -> ch-06.ts 315,219 chars, status COMPLETE 5/5, plannedLessons [], book.ts status refreshed, TOUCH applied.
- **GATE DEFECT 1 (SVG overlaps, found by scripts/audit-svg-overlaps.sh on the live build):** six real TEXT/RECT edge crossings — seat A F1's two reservoir-band labels (middle-anchored at x=392 they crossed the band's right edge at x=436) and F5's impossible-row label, seat B F5's annotation (crossed the ladder's third bar at x=460). ALL fixed at source (labels end-anchored at x=424 inside the bands with haloed ink instead of white-on-cream; the B annotation shortened), engines re-run green, re-assembled, re-audited: **5 lessons x 5 body figures + 15 solution figures = 0 issues**.
- **THE STALE-BUILD LESSON (recorded for every lane):** the re-audit initially showed the OLD SVGs because the prod-standalone serves from the PACKED DATABASE (db/custom.db), not the source registry — any source fix requires `bun run lib:pack` + server restart before a live re-audit. Pack re-run (v9) and the fixes verified served byte-exact (x="424" present, the old x="392" gone).
- **GATE DEFECT 2 (KaTeX, found by the e2e battery on lesson 6.4):** 6 katex-error spans + 12 raw-$ text hits — six equation/formula `latex` fields carried `$...$` wrappers (the BOOK_FORMAT contract: latex fields go to KaTeX WITHOUT delimiters; only prose math takes $). Fixed at source (six fields stripped), engine re-green, re-assembled, re-packed: the battery re-ran **255 PASS / 0 FAIL** (5 lessons x desktop 1280 / mobile 390 / dark: quiz 5/5 LIVE on the pinned keys [2,0,1,4,3]/[4,1,0,2,3]/[0,3,1,4,2]/[3,0,2,1,4]/[2,3,0,1,4], KaTeX 0 errors, 0 raw $, figures + solution figures render, Sol. pills expand, no overflow at 390 or 1280, console 0, dark mode clean). The e2e settle loop also patched to require a NON-ZERO stable katex count (the old loop broke on 0==0 during cold-server hydration and measured mid-render).
- **BUILD WALL (the RUN 48/43 precedent re-ridden):** the clean rebuild OOMed at 2560 (exit 137) — chrome/agent-browser killed first + `NODE_OPTIONS=--max-old-space-size=2048` landed (exit 0, 51s compile); `rm -rf .next` + capped heap is the honest clean-build recipe. Routes 200 on all five lesson slugs + the book page on the fresh build.
- **THE OTHER GATES:** verify-thermo-ch06.ts 218/218 ALL GREEN (engines re-run + the full census on all five shipped lessons + 19 quiz keys pairwise distinct across the whole book + 1119 ids globally unique + book wiring); scoped tsc on the lane tsconfig 0 errors (319 cross-lane sibling baseline errors untouched — anatomy 118, world-history 38, political-science 36, quantum-chemistry 40, foundation-chemistry 19, macroeconomics 15, foundation-physics 14, modern-physics 6, dbms 3+1); eslint exit 0 on all seven lane files; lib:pack v9 verify PASS 1119 written (+3 exactly) / 8,611,168 words; lib:check PASS; verify_topic_coverage 870/870; verify_toc_as_lessons 4023/4023.
- **THE RUN 48 RIDER PAID (pol ch.6 VLM light/dark sweep, sampled per the HSS RUN 12 precedent):** 24 crops (4 lessons x 2 sampled body figures + 1 solution figure x light+dark) captured from the prod build (per-lesson sweep legs against the sandbox reaper). The z-ai vision audit read all 24 in four lesson calls: 20/24 clean PASS; the 4 flags adjudicated by the orchestrator's own vision at the crop level: (a) two 'dark theme not applied' flags on 6.1's dark crops — REFUTED at source: the figure cards carry their own cream paper panel by the library's uniform design (every lesson figure card stays light-panel in dark mode; the card's internal labels are dark-ink on cream and fully legible — verified visually, the same design the figures lane documented at its run 49 dark layer-2); (b) one borderline-contrast flag on 6.3's solution 'Remember' callout band — the app-wide callout dark styling (Σ band), not lesson content; an app-theme observation recorded for the owning lane, no per-lesson defect. **Verdict: pol ch.6 figures PASS with the two design notes recorded.**
- **LEDGER HYGIENE:** the three single-line `>>>>>>> efb0f723 (…)` commit-dump junk lines (the RUN 49 close's broken append artifact — the commit message pasted behind a conflict-marker prefix) REMOVED from WORKLOG/DETAILED_LOG/SOURCE_LOG; the proper RUN 49 blocks sit intact above in each ledger.
- **RESEARCH DUTY:** UPSC reachability RESTORED this fire (301 redirects resolve; the engineering-services-examination page fetched a 66,663-byte HTML wrapper) but no ESE 2026 syllabus PDF URL surfaced in the markup — the official re-verify rides the 2026-01 quarterly window; SSC still unreachable (timeout). The registry gate row extended add-only (the entropy chapter's written coverage now prices the organiser's four Section 3 lines). The written-coverage census upkeep ran through the gates (topic coverage 870/870).
- **LEDGERS:** PROGRESS examGapRun50; WORKLOG (this record) + DETAILED_LOG + SOURCE_LOG appended (root); the pointer -> RUN 51 (slot 8 computer-science, database-management-systems ch.6 'Storage and Indexing', the cs-lane collision re-check named at STATE time); WORK_INVENTORY regenerated; .gitignore whitelisted for the run's four new scripts (e2e-therm6.sh + e2e-therm6.page.js + sweep_vlm_pol_ch6.sh + audit_vlm_pol_ch6.sh) and tsconfig.thermo-ch06.json banked in-repo for reproducible scoped tsc. NO TOKEN in any file.
'''

RUN_RECORD_DETAILED = '''## EXAM-GAP RUN 50 — DETAILED (2026-12-25, the 07:20 +08 fire)

- STEP 0: clean (ls-remote == HEAD == e41d1ad3; tree clean; no strays).
- SWARM: wave 1 (B/D/E whole-spec) 3 empty deaths -> probe ALIVE -> wave 2 STAGE-1 (fast-first-save, incremental) 3/3 landed -> stage-2 resume 3/3 landed -> stage-3 resume 3/3 engine-green. Wall record for the chapter: 12 empty deaths total (9 at RUN 49 + 3 here); the staged ladder closed it.
- ENGINES: v-therm6A 95/0 (words 6215, paras 27, figs 5+3, key [2,0,1,4,3]); v-therm6B 96/0 (6427, 37, 5+3, [4,1,0,2,3]); v-therm6C 99/0 (7142, 19, 5+3, [0,3,1,4,2]); v-therm6D 97/0 (6303, 34, 5+3, [3,0,2,1,4]); v-therm6E 98/0 (6210, 20, 5+3, [2,3,0,1,4]). Chapter total 32,297 counted words; exercises 15 x 5 in census 2/3/3/3/2/2; every quiz key pairwise distinct book-wide (19-key census).
- ASSEMBLY: ch-06.ts 315,219 chars COMPLETE 5/5; book.ts wired; TOUCH.
- SVG AUDIT: initial run found 6 real crossings (A svg0 x3, A svg4 x2, B svg4 x1) -> fixed at source -> re-audit 0 issues x5 lessons (each lesson audited on the fixed + re-packed build).
- KATEX: 6.4's six $-wrapped latex fields -> stripped -> 0 katex-error / 0 raw-$ on the full battery.
- E2E: 255 PASS / 0 FAIL (15 lesson-passes: 5 lessons x desktop 1280 / mobile 390 / dark).
- SCOPED TSC: tsconfig.thermo-ch06.json banked; 0 errors in the lane's files; the 319-error cross-lane baseline untouched (owning lanes' files, recorded each run since RUN 24).
- PACK: v9 — 269 books / 1119 written (+3 exactly) / 8,611,168 words; lib:check PASS.
- VLM RIDER (RUN 48 debt): 24 crops, 20/24 clean, 4 flags adjudicated by orchestrator vision (2 design-refuted, 1 app-theme note, 1 per-lesson clean on re-read) -> PASS with notes.
- PUSH: recorded in the WORKLOG push block (sha + ls-remote, no token).
'''

RUN_RECORD_SOURCE = '''## 2026-12-25 — EXAM-GAP RUN 50 provenance (thermodynamics ch.6 close + the pol ch.6 VLM rider)

- **Ground reuse (thermo-ch06-ground, banked at RUN 49):** LibreTexts (Yan) ch.6 6.06-6.08 live-read + Cengel & Boles 10e banked TOC + the GATE 2026 ME organiser PDF verbatim — consumed through pin_check_thermo6.py (61/61 GREEN pre-prose) and the five seat specs; the close fire needed no new external fetch (every number was already pinned and engine-governed).
- **UPSC ESE re-attempt (honest note):** upsc.gov.in is REACHABLE again (301 redirects resolve; the engineering-services-examination page fetched a 66,663-byte HTML wrapper) but no ESE 2026 syllabus PDF URL surfaced in the fetched markup (the exam-portal page renders listings client-side). The official ESE syllabus re-verify rides the 2026-01 quarterly window with direct PDF endpoints.
- **SSC JE re-attempt (honest note):** ssc.gov.in still unreachable this fire (timeout). Rides 2026-01 with UPSC.
- **pol ch.6 VLM sweep crops:** 24 element screenshots (4 lessons x 2 sampled body figures + 1 solution figure x light+dark) captured from the prod-standalone build via agent-browser (scripts/sweep_vlm_pol_ch6.sh) and adjudicated by one z-ai vision call per lesson (scripts/audit_vlm_pol_ch6.sh) + the orchestrator's own vision on the flagged crops. No new downloads; no rasters; study-never-reproduce absolute.
'''

JUNK_PREFIX = '>>>>>>> efb0f723 (exam-gap RUN 49 close:'

# 1. strip the junk lines (append-safe: they are standalone lines)
for name in ['WORKLOG.md', 'DETAILED_LOG.md', 'SOURCE_LOG.md']:
    p = ROOT / name
    lines = p.read_text(encoding='utf-8').split('\n')
    before = len(lines)
    lines = [ln for ln in lines if not ln.startswith(JUNK_PREFIX)]
    if len(lines) != before:
        p.write_text('\n'.join(lines), encoding='utf-8')
        print(f'{name}: removed {before - len(lines)} junk line(s)')

# 2. append the run blocks
(ROOT / 'WORKLOG.md').open('a', encoding='utf-8').write('\n' + RUN_RECORD_WORKLOG)
(ROOT / 'DETAILED_LOG.md').open('a', encoding='utf-8').write('\n' + RUN_RECORD_DETAILED)
(ROOT / 'SOURCE_LOG.md').open('a', encoding='utf-8').write('\n' + RUN_RECORD_SOURCE)
print('ledgers appended')

# 3. PROGRESS.json
prog = json.load(open(ROOT / 'PROGRESS.json'))
prog['examGapRun50'] = {
    'date': '2026-12-25',
    'job': '555249',
    'what': "thermodynamics ch.6 'Entropy' CLOSED COMPLETE 5 of 5 (seats B/D/E authored through the staged ladder; the v-therm6A engine built; 485 engine checks + 218 chapter-verifier checks all green; 32,297 counted chapter words; the SVG overlap + KaTeX delimiter defects found by the live gates and fixed at source; e2e 255/0; the pol ch.6 VLM rider paid)",
    'lastCompleted': 'thermodynamics ch.6 complete; the pointer -> RUN 51 (slot 8 computer-science, dbms ch.6 Storage and Indexing)',
    'updated': '2026-12-25',
}
prog['updated'] = '2026-12-25 (exam-gap RUN 50)'
json.dump(prog, open(ROOT / 'PROGRESS.json', 'w'), indent=1, ensure_ascii=False)
print('PROGRESS updated')

# 4. EXAM_REGISTRY.json — gate row notes extended add-only
reg_path = ROOT / 'docs/project/EXAM_REGISTRY.json'
reg = json.load(open(reg_path))
ADD = " | RUN 50 add-only (2026-12-25): thermodynamics ch.6 'Entropy' CLOSED COMPLETE 5/5 (32,297 counted words across 6.1-6.5) — the organiser's Section 3 lines 'second law of thermodynamics', 'thermodynamic property charts and tables', 'availability and irreversibility' and 'thermodynamic relations' are now fully priced by written lessons (the TdS relations, the isentropic benchmarks, the S_gen/W_lost pricing and the spontaneity register); UPSC ESE reachability restored this fire (301 resolves, HTML wrapper 66KB) but no syllabus PDF URL surfaced — rides 2026-01; SSC JE still unreachable — rides 2026-01."
for e in reg['exams']:
    if isinstance(e, dict) and e.get('id') == 'gate':
        if 'RUN 50 add-only' not in e.get('notes', ''):
            e['notes'] = e.get('notes', '') + ADD
        print('gate row extended')
        break
json.dump(reg, open(reg_path, 'w'), indent=1, ensure_ascii=False)
print('registry saved')

# 5. EXAM_GAP_POINTER.json — the rotation advances
ptr_path = ROOT / 'docs/project/EXAM_GAP_POINTER.json'
p = json.load(open(ptr_path))
p['updated'] = ("2026-12-25 (RUN 50, job 555249, the 07:20 +08 fire: STEP 0 clean (ls-remote == HEAD); the eight-pointer collision check NEGATIVE; the swarm wall BROKEN by the amendment-5 staged ladder — wave 1 empty x3 (deaths #10-12), then stage-1 relaunch 3/3 landed, stage-2 resume 3/3 landed, stage-3 engines 3/3 green (96/97/98 0-fail) and the orchestrator built the missing v-therm6A (95/0); assemble_thermo6.py A..E -> ch-06.ts 315,219 chars COMPLETE 5/5; verify-thermo-ch06 218/218 (19 whole-book keys distinct, 1119 ids unique); the live gates caught TWO real defects — six SVG TEXT/RECT crossings in seats A/B (labels re-anchored at source) and six $-wrapped latex fields in seat D (stripped per the BOOK_FORMAT contract) — both fixed, re-gated green; e2e-therm6 battery 255 PASS / 0 FAIL (5 lessons x 1280/390/dark, quiz 5/5 on the pinned keys, KaTeX 0, no overflow, console 0); svg audit 0 issues x5; scoped tsc 0 lane errors (319 cross-lane baseline untouched); eslint clean; pack v9 PASS 1119 (+3 exactly)/8,611,168 words; routes 200 x5; the RUN 48 pol ch.6 VLM rider PAID (24 crops, 20/24 clean, 4 flags adjudicated by orchestrator vision — 2 uniform light-panel design refutations, 1 app-theme note); UPSC reachable again but no ESE PDF endpoint (rides 2026-01), SSC still down; the three RUN 49 junk append lines removed from the shared ledgers; pointer -> RUN 51)")
p['current'] = {
    'title': ("RUN 51: slot 8 COMPUTER-SCIENCE — database-management-systems ch.6 'Storage and Indexing' WHOLE (the rotation's second non-consecutive cs visit; the lane's own cs book advances from ch.5 — ch.1 RUN 10, ch.2 RUN 18, ch.3 RUN 24, ch.4 RUN 30, ch.5 RUN 38). Whole-chapter swarm per the book.ts plannedLessons pool; verify-first pin_check (every number double-precision; quiz keys brute-checked pairwise distinct against the LIVE census; ids grep-unique) BEFORE prose; ground = the banked dbms references + a fresh official-source check of the GATE 2026 CSE DBMS lines (the cs registry row already carries the 2026-11-15 CSE syllabus PDF verbatim) + one adjacent registry upgrade per the standing rule."),
    'discipline': 'computer-science (slot 8) — engineering slot 7 closed its chapter COMPLETE this run, so the rotation advances',
    'riders': 'RUN 51 rides NO deferral debt — every RUN 48/49/50 rider is paid (the pol ch.6 VLM sweep done, the ch.6 gate battery done, the chapter complete). UPSC ESE + SSC JE official-page re-fetch rides the 2026-01 quarterly window. Collision check at STATE time: the cs lane is on algorithms ch.6 (CS_AUTHORING_POINTER) — if it reaches or plans DBMS, skip-and-log per the allSubjectsLaw.',
}
p['researchPassState']['lastRun'] = 50
p['researchPassState']['date'] = '2026-12-25'
p['researchPassState']['registryGrowth'] = ("run 50: the gate row extended add-only (the entropy chapter's written coverage prices the organiser's four Section 3 lines: second law, property charts and tables, availability and irreversibility, thermodynamic relations) + the honest UPSC/SSC re-attempt notes (UPSC reachable, no PDF endpoint surfaced; SSC timeout — both ride 2026-01) + the written-coverage census upkeep ran through the gates (verify_topic_coverage 870/870 after ch.6's five lessons)")
p['history'].insert(0, {
    'run': 50,
    'date': '2026-12-25',
    'what': ("STEP 0 clean (ls-remote == HEAD e41d1ad3); collisions NEGATIVE x8; the swarm wall broken by the staged ladder (stage-1 relaunch + stage-2/3 resumes: 3/3 landed where 12 whole-spec launches had died); v-therm6A built by the orchestrator (95/0, the check-48 interpolation-dollar correction); ch.6 assembled COMPLETE 5/5 (32,297 words); 218/218 chapter verifier; the live gates found + the source fixed 6 SVG crossings (seats A/B) and 6 $-wrapped latex fields (seat D); e2e 255/0; svg audit 0 x5; pack v9 1119 (+3 exactly); the pol ch.6 VLM rider paid (24 crops, orchestrator-adjudicated PASS); UPSC/SSC honest notes; ledgers + pointer -> RUN 51 slot 8 cs/dbms ch.6; no token in any file"),
})
json.dump(p, open(ptr_path, 'w'), indent=1, ensure_ascii=False)
print('pointer -> RUN 51')

# 6. .gitignore whitelist for the run's new scripts
gi = ROOT / '.gitignore'
t = gi.read_text(encoding='utf-8')
need = ['!/scripts/e2e-therm6.sh', '!/scripts/e2e-therm6.page.js', '!/scripts/audit_vlm_pol_ch6.sh']
add = [n for n in need if n not in t]
if add:
    gi.write_text(t.rstrip('\n') + '\n' + '\n'.join(add) + '\n', encoding='utf-8')
print('.gitignore added:', add)
