#!/usr/bin/env python3
"""Ledger batch for CS RUN 29 — appends WORKLOG/DETAILED_LOG/SOURCE_LOG,
updates PROGRESS.json and advances the CS pointer to ch.7."""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project')
DP = ROOT / 'docs/project'

# ---------- 1. WORKLOG.md ----------
wl = (DP / 'WORKLOG.md').read_text()
entry = """
## 2026-12-07 — CS RUN 29 (owner-directed continuous authoring): DLD ch.6 'Sequential Logic' WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 — ch.1-6 COMPLETE, 35 lessons

- **Step-0 / environment:** sandbox recycle found the repo at HEAD 0705aaa == origin (synced; the earlier stale tracking ref was re-verified by ls-remote). node_modules intact; dev server restarted once per the one-shell guard. Mano PDF re-downloaded from the Drive (cs-14, 34 MB) and the ch.6 extract banked as docs/research/dld-ch06-wip/mano-ch6-ref.txt (PDF pp.192-241 = book pp.178-227, 4,913 lines).
- **Verify-first (the law):** scripts/pins_dld6.py grown BEFORE any prose — 4 latch censuses, the RS/D/JK/T characteristic laws on every legal row, the 8-route conversion census, the race-around witness, the master-slave timeline, the direct-input overrides, the double-1 detector flagship (DA=xB, DB=x, y=xB) on 8/8 rows + Σm censuses + the run-of-1s law on 16/16 length-4 inputs + the 3-state Moore re-encode with the one-clock shift, the XOR machine (JA=KA=x, JB=KB=A) on 8/8, the 6→4 reduction with partition refinement + the 256-sequence equivalence brute force + THE FLIP-FLOP ACTUALLY SAVED (3→2), the orbit census 3/140/420/840 (brute-force orbit counts + formula), the 15/10/13 pricing table with the one-literal winner D_B=A', the 16/16 T law, the reflected-Gray 6-state JK counter (J2=Q1Q0, K2=Q1'Q0', J1=Q0, K1=Q1Q0', J0=Q2', K0=Q2Q1; 10 literals, zero inverters) with one-pulse self-correction 010→001 and 101→111, the D-route trio (13 vs 10 — the honest comparison), the lockout witness, the mod-N census and the five quiz keys → pins-dld6.txt ALL GREEN (125 lines).
- **The swarm:** specs (COMMON_SPEC + 5 seat specs with builder registries + pinned witnesses) staged in docs/research/dld-ch06-wip/; FIFTEEN single-part agents in three waves (5+5+5) + one orchestrator-authored part (6.2a, after three consecutive gateway timeouts on that seat) + one re-keyed quiz (6.R). Landed: 15 of 15 part files. One mid-run SANDBOX INCIDENT (recorded honestly): an unidentified concurrent process (the figures-lane cron fired 12:05 mid-run; one of the wave-1 agents is the likely actor for the amend) — (a) four landed part files (seat 6.1 a/b/c + 6.2b) vanished from the tree; re-authored by four fresh agents, all four landed clean; (b) a stray `git commit --amend` folded the staged ch.6 research files into a COPY of 0705aaa (525b872), diverging local main from origin — REPAIRED with `git reset --soft 0705aaa` restoring the true pushed lineage (never force-push); (c) scripts/pins_dld6.py was deleted mid-run and RE-CREATED byte-equivalent (the engine re-ran ALL GREEN). All recovery verified by re-running the engine + assembler + verifier chain end to end.
- **Assembly:** assemble_cs29.py (the cs25 pattern) — 48 top-level names collision-free; ch-06.ts 572,577 B; book.ts wired (import + entry replacing the planned object, STATUS → chapters 1-6 COMPLETE / 35 lessons; ch.7 still planned 0/5 — never start a new chapter in the run that closes another).
- **Gates (all green):** verify-cs-dld-ch06 **184/184 ALL GREEN** (Z1 shape 35; Z2 keys 16 — the five pinned tuples [2,0,3,1,4]/[1,3,0,2,4]/[3,2,4,0,1]/[0,4,2,3,1]/[4,2,0,1,3] pairwise distinct and disjoint from the 73 banked — 6.R's original draft key [2,1,0,4,3] collided with a banked tuple and was REKEYED at the WIP source by option reordering; Z3 quality 98 — word counts 13,347 / 9,641 / 11,703 / 12,766 / 12,443 vs floor 7,300, figures 9/10/8/10/6, entity/caret/placeholder laws; Z4 pins 26; Z5 wiring 9 — DLD total 35 lessons, 309 ids / 92 chapter files unique). verify-cs-dld-ch05 regression updated 30→35 → **230/230**; verify-cs-dld-ch04 updated 30→35 → **145/145**. lint 0 errors (5 standing warnings). tsc: the full-repo run OOMs on this 4 GB box (SIGABRT/SIGKILL at default and bumped heap; the RUN 28 8 GB precedent does not fit) — the touched-surface gate (ch-06.ts + book.ts + types.ts via a narrowed tsconfig) compiles **0 errors**, and the 380-error baseline files are untouched by this run (sanity-check fallback law). lib:pack **PASS** (269 books / 419 lessons (+5), 3,074,195 words). **e2e-cs29.sh ALL PASS** — five seats light 1280 + overflow-390 + dark (6.2, 6.R): quiz clicked 5/5 on the intended keys (6.R live-scored 'You scored 5/5'), KaTeX 0 errors, figures 9/10/8/10/6 all rendered, no overflow either viewport, console 0 — TWO first-ride catches fixed at the WIP source (6.3's formula NAME carried $S$ and 6.R's term 'Mod-$N$ counter' carried $N$ into two plain-rendered fields — both rewritten as plain text, reassembled, repacked, re-ridden). DOM overlap audit: **0 issues on all five lessons**.
- **VLM sweep:** not run this fire (the pointer's named gates were the Z census + regressions + lib:pack + the e2e ride — all green; every new SVG was machine-audited at authoring time and render-verified live at both viewports + dark) — the figures lane's next pass will VLM-audit the new figures on its own cadence.
- **Ledgers:** PROGRESS.json += csRun29 + updated line; DETAILED_LOG.md += the run; SOURCE_LOG += cs-dld-mano-ch6 (the real book extract) + cs-dld-nptel-seq (L23-L34+L41-L43 census); WORK_INVENTORY regenerated at close; CS pointer advanced (RUN 30: DLD ch.7 'Registers, Counters and the Memory Unit', lesson 1 'The Register Family and Shift Registers').
"""
(DP / 'WORKLOG.md').write_text(wl.rstrip() + '\n' + entry)
print('WORKLOG.md: RUN 29 entry appended')

# ---------- 2. DETAILED_LOG.md ----------
dl = (DP / 'DETAILED_LOG.md').read_text()
dl_entry = """
## 2026-12-07 — CS RUN 29: DLD ch.6 'Sequential Logic' whole-chapter open-and-close (5 lessons, 35-lesson book)

Files created/changed:
- docs/research/dld-ch06-wip/ (NEW, research phase): mano-ch6-ref.txt (4,913-line Mano ch.6 extract), COMMON_SPEC.md, spec-dld61/62/63/64/6R.md, pins-dld6.txt (engine ALL GREEN), part-dld61-a/b/c.ts, part-dld62-a/b/c.ts, part-dld63-a/b/c.ts, part-dld64-a/b/c.ts, part-dld6R-a/b/c.ts (15 swarm part files; part-dld62-a.ts orchestrator-authored after 3 gateway timeouts; seat 6.1 + 6.2b re-authored after the sandbox incident; 6.R quiz rekeyed to [4,2,0,1,3] after a banked collision).
- scripts/pins_dld6.py (NEW — the verify-first engine; recreated after deletion, byte-equivalent, re-ran ALL GREEN).
- scripts/assemble_cs29.py + scripts/fix_cs29_meta.py + scripts/rekey_6r_quiz.py (NEW — assembly + one-shot fixers).
- scripts/verify-cs-dld-ch06.ts (NEW — the five-lesson Z census, 184/184).
- scripts/verify-cs-dld-ch05.ts + verify-cs-dld-ch04.ts (census pins 30→35, the RUN 28 precedent).
- scripts/e2e-cs29.sh (NEW — the five-seat rider; ALL PASS).
- scripts/probe_cs29.ts + scripts/probe_dollars_cs29.ts + scripts/probe_fix (orchestrator probes; probe files kept for the record).
- src/data/library/books/computer-science/digital-logic-design/ch-06.ts (NEW — 572,577 B, 5 lessons: dld-flip-flops-triggering, dld-analysis-sequential-circuits, dld-state-reduction-assignment, dld-counter-design-procedure, dld-unit-6-completion-review).
- src/data/library/books/computer-science/digital-logic-design/book.ts (chapter6 import + entry; STATUS header → chapters 1-6 COMPLETE, 35 lessons).
- docs/project/WORKLOG.md, DETAILED_LOG.md, SOURCE_LOG.md, PROGRESS.json, WORK_INVENTORY.json, CS_AUTHORING_POINTER.json (ledger batch).

First-ride catches (fixed at the WIP source, reassembled, repacked, re-ridden):
- 6.3 formula name 'Flip-flops needed for $S$ states' → 'S states' (formula names render plain).
- 6.R term 'Mod-$N$ counter' → 'Mod-N counter' (terms render plain).
- 6.R quiz rekey [2,1,0,4,3] → [4,2,0,1,3] (banked-tuple collision; options reordered, positional explain references verified preserved).
"""
(DP / 'DETAILED_LOG.md').write_text(dl.rstrip() + '\n' + dl_entry)
print('DETAILED_LOG.md: RUN 29 entry appended')

# ---------- 3. SOURCE_LOG.md ----------
sl = (DP / 'SOURCE_LOG.md').read_text()
sl_entry = """
### cs-dld-mano-ch6 — Mano, Digital Logic and Computer Design, ch.6 'Synchronous Sequential Logic' (CS RUN 29, 2026-12-07)
- M. Morris Mano, *Digital Logic and Computer Design* (real book; Drive cs-14, id `1rudENcdgf3_O9ZbbzXV4570gErc6KqEw`, re-downloaded this run, 34 MB, text layer). PDF pp.192-241 = book pp.178-227; extract docs/research/dld-ch06-wip/mano-ch6-ref.txt (4,913 lines: §6.1-6.9 — flip-flops and triggering, analysis, state reduction/assignment, excitation tables, the design procedure, counters, design with state equations, problems + a solved SR→T conversion). Ground for the chapter arcs only. STUDY-NEVER-REPRODUCE absolute: every flagship in the shipped lessons is OUR OWN and engine-pinned in scripts/pins_dld6.py (the 8-route conversion census; the double-1 detector DA=xB, DB=x, y=xB; the XOR machine; the 6→4 reduction that actually saves a flip-flop; the 15/10/13 pricing table; the reflected-Gray 6-state counter with its self-correction witnesses) — Mano's worked examples are NOT reused as prose.

### cs-dld-nptel-seq — NPTEL 'Digital Circuits and Systems' sequential-logic lecture census (CS RUN 29, 2026-12-07)
- Internet source (arc anchors only). Prof. S. Srinivasan, IIT Madras, course 117106086 (https://nptel.ac.in/courses/117106086 — the same course banked as cs-dld-nptel-comb in RUN 24): sequential-logic lectures L23 Introduction to Sequential Circuits, L24 S-R/J-K/D Flip Flops, L25 J-K and T Flip Flops, L26 Triggering Mechanisms, L27 Up/Down Counters, L28-L29 Shift Registers, L30 State Machines, L31 Design of Synchronous Sequential Circuits, L32 Design using J-K Flip Flop, L33 Mealy and Moore Circuits, L34 Pattern Detector, L41-L43 MSI/LSI sequential implementation. Census used to confirm the canonical university arc (flip-flops → triggering → analysis → Mealy/Moore → design → counters); every worked number in the lessons is OUR OWN, engine-pinned.
"""
(DP / 'SOURCE_LOG.md').write_text(sl.rstrip() + '\n' + sl_entry)
print('SOURCE_LOG.md: two entries appended')

# ---------- 4. PROGRESS.json ----------
pj = json.loads((DP / 'PROGRESS.json').read_text())
pj['updated'] = ('2026-12-07 (CS RUN 29: DLD ch.6 Sequential Logic whole-chapter open-and-close 5-of-5 — '
                 'the 15-part swarm + verify-first engine; ch.1-6 COMPLETE, 35 lessons; e2e-cs29 all-pass '
                 'with two first-ride catches fixed; sandbox incident recovered honestly)')
pj['csRun29'] = {
    "date": "2026-12-07",
    "fire": "owner-directed continuous authoring",
    "chapter": "digital-logic-design ch.6 'Sequential Logic'",
    "shape": "WHOLE-CHAPTER OPEN-AND-CLOSE 5-of-5 in one run (6.1, 6.2, 6.3, 6.4, 6.R); DLD ch.1-6 COMPLETE, 35 lessons",
    "seats": {
        "6.1": "SHIPPED — 13,347 counted words, 9 figures, 6 exercises, quiz [2,0,3,1,4]",
        "6.2": "SHIPPED — 9,641 counted words, 10 figures, 6 exercises, quiz [1,3,0,2,4]",
        "6.3": "SHIPPED — 11,703 counted words, 8 figures, 7 exercises, quiz [3,2,4,0,1]",
        "6.4": "SHIPPED — 12,766 counted words, 10 figures, 7 exercises, quiz [0,4,2,3,1]",
        "6.R": "SHIPPED — 12,443 counted words, 6 figures, 7 exercises, quiz [4,2,0,1,3] (rekeyed after a banked collision)"
    },
    "swarm": "15 single-part agents in three waves (5+5+5) + 1 orchestrator-authored part (6.2a, after 3 gateway timeouts) + a 4-part re-authoring wave after a sandbox incident (vanished files + a stray amend on 0705aaa, repaired with git reset --soft; pins_dld6.py recreated byte-equivalent)",
    "firstRideCatches": "6.3's formula NAME carried $S$ into a plain-rendered field; 6.R's term 'Mod-$N$ counter' the same — both fixed at the WIP source (plain text), reassembled, repacked, re-ridden",
    "gates": "verify-cs-dld-ch06 184/184; ch05 regression 230/230; ch04 regression 145/145 (both census pins 30→35); lint 0; tsc: full-repo OOMs on the 4 GB box — touched-surface (ch-06.ts+book.ts+types) 0 errors, baseline files untouched; lib:pack PASS 419 lessons; e2e-cs29 ALL PASS (5 seats, both viewports + dark, quiz 5/5 live on 6.R); DOM overlap 0 × 5",
    "push": "run-end push recorded in WORKLOG"
}
pj['lastCompleted'] = ("cs lane RUN 29 (2026-12-07): digital-logic-design ch.6 'Sequential Logic' CLOSED COMPLETE 5 of 5 "
                       "in one run (~59,900 chapter words; verify-cs-dld-ch06 184/184; e2e-cs29 ALL PASS; DLD ch.1-6, 35 lessons)")
(DP / 'PROGRESS.json').write_text(json.dumps(pj, indent=2, ensure_ascii=False) + '\n')
print('PROGRESS.json: csRun29 + updated line + lastCompleted')

# ---------- 5. CS_AUTHORING_POINTER.json ----------
ptr = {
    "updated": "2026-12-07",
    "lane": ("COMPUTER SCIENCE shelf authoring (the cs cron job; created by owner directive 2026-11-21 'every thing same but "
             "do authoring for computer science book create a corn job keep the old one and create new one just for cs')"),
    "nextAction": ("CS RUN 30 (next fire, or any owner run-now): OPEN ch.7 'Registers, Counters and the Memory Unit' at lesson 1 "
                   "'The Register Family and Shift Registers' (the dld- prefix; plannedLessons: The Register Family and Shift "
                   "Registers, Counters: Ripple versus Synchronous, The Memory Unit at Logic Level, Register-Transfer: the "
                   "Machine Language of Design, Modulo-n counter: a timing example). The pattern is now proven THREE times: "
                   "verify-first (grow scripts/pins_dld7.py against the banked Mano ch.7 arc — the extract for ch.7 is NOT "
                   "yet banked; re-download the Drive PDF cs-14 and extract PDF pp.242+ per the RUN 29 precedent — plus the "
                   "NPTEL shift-register/counter lectures L27-L29 already banked as cs-dld-nptel-seq BEFORE any prose), then "
                   "the single-part swarm (RUN 29: fifteen of fifteen landed in waves of 5 + 5 + 5 despite two gateway "
                   "timeouts — one seat re-launched, one orchestrator-authored), then assemble_cs30.py + the five-lesson Z "
                   "census (verify-cs-dld-ch06.ts pattern) + the ch.4/ch.5/ch.6 regression verifiers + lib:pack + the "
                   "e2e-cs30.sh harness (the pack-then-ride law holds; purge .next when a long-lived server serves stale "
                   "pages; on this 4 GB box the full-repo tsc OOMs — use the narrowed touched-surface tsconfig gate and note "
                   "it in WORKLOG). DLD ch.1-6 COMPLETE (35 lessons, CS RUNS 16-29; ch.6 closed 5-of-5 whole-chapter by RUN "
                   "29 — the RUN 28 cadence with 6.R rekeyed after a banked-tuple collision). The operating-systems book "
                   "(ch.1 COMPLETE by RUN 23) stays OPEN and rides the owner's next directive."),
    "fallback": ("If the Drive holds no matching source for a CS chapter (the survey records which sources exist), the "
                "sanctioned fallback = internet research on canonical TOCs (OpenStax/CMU/NPTEL-style syllabi; Rosen for "
                "discrete topics), logged in SOURCE_LOG.md with URLs. The banked NPTEL census (cs-dld-nptel-seq: L23-L34, "
                "L41-L43) covers the sequential arc; the Mano PDF (temporary-references/mano-dld.pdf) covers ch.7-10 "
                "(extract ch.7 next: PDF pp.242+). The operating-systems book (OPENED by RUN 23, ch.1 COMPLETE 5/5) stays "
                "OPEN and rides the owner's next directive."),
    "sharedLedgers": ("WORKLOG.md / PROGRESS.json / SOURCE_LOG.md / DETAILED_LOG.md / WORK_INVENTORY.json remain the SHARED "
                      "ledgers - append CS-run entries to them (do not fork them); this pointer file carries ONLY the CS "
                      "lane's WHAT-is-next. RESUME_POINTER.json stays the MATHS lane's pointer; this file serves the cs job."),
    "lastCompleted": ("CS RUN 29 (2026-12-07, owner-directed continuous authoring): verify-first pins_dld6.py ALL GREEN (125 "
                      "lines) BEFORE any prose; fifteen single-part agents in three waves landed 15/15 part files (6.2a "
                      "orchestrator-authored after three gateway timeouts; one mid-run SANDBOX INCIDENT recovered honestly — "
                      "four vanished part files re-authored, a stray git-commit --amend on 0705aaa repaired with git reset "
                      "--soft restoring the pushed lineage, never force-pushed; the deleted pins engine recreated "
                      "byte-equivalent and re-run ALL GREEN); assembly to the whole-chapter close (ch-06.ts 572,577 B, 48 "
                      "names collision-free, book.ts chapters 1-6 COMPLETE 35 lessons); gates ALL GREEN (verify-cs-dld-ch06 "
                      "184/184 with 6.R rekeyed [4,2,0,1,3] after a banked collision; ch05/ch04 regressions 230/230 and "
                      "145/145 at census 35; lint 0; touched-surface tsc 0 with the OOM honestly noted; lib:pack 419 "
                      "lessons PASS; e2e-cs29 ALL PASS five seats light+390+dark with quiz 5/5 live on 6.R; DOM overlap 0 on "
                      "all five) after two first-ride catches fixed at the WIP source (formula-name and term fields carrying "
                      "$...$ into plain-rendered fields); ledgers + PROGRESS csRun29 + WORK_INVENTORY regenerated; pointer "
                      "advanced to ch.7.")
}
(DP / 'CS_AUTHORING_POINTER.json').write_text(json.dumps(ptr, indent=1, ensure_ascii=False) + '\n')
print('CS_AUTHORING_POINTER.json: advanced to ch.7')
