#!/usr/bin/env python3
"""update_ledgers_run33.py — the EXAM-GAP LANE RUN 33 ledger close.

1. PROGRESS.json   — add examGapRun33 + updated + lastCompleted.
2. EXAM_REGISTRY.json — extend the ies-iss row (this fire's adjacent
   upgrade): coverageMap macroeconomics annotated with the ch.3
   Keynesian-cross written mapping; researched date refreshed.
3. EXAM_GAP_POINTER.json — updated field + current re-point (the RUN 34
   close-chain resume contract) + history entry.
Never forks the ledgers — reads the remote-base files fresh, writes back.
"""
import json
from pathlib import Path

ROOT = Path('/home/z/my-project')

# ---------------------------------------------------------------- PROGRESS
pp = ROOT / 'docs/project/PROGRESS.json'
p = json.loads(pp.read_text())
p['examGapRun33'] = {
    'run': 33,
    'date': '2026-12-19',
    'job': '555249',
    'fire': '2026-12-19 03:20 +08',
    'unit': 'economics-commerce/macroeconomics ch.3 The Keynesian Cross — BANK-FIRST STAGED (the whole-chapter swarm died empty; lesson 3.1 authored orchestrator-solo to engine-green; lessons 3.2-3.5 + assembly + gates ride RUN 34 per the 35-minute law and the run-31/32 bank-close precedent)',
    'lastCompleted': [
        'step-0: anonymous pull-first — local c21510be strictly BEHIND origin/main fc1a28ba; strays quarantined in stash "exam-gap run-33 step-0 quarantine"; reset --hard; tree clean',
        'STATE: the payload\u2019s stale RUN-3 shape superseded by the live pointer (the run-5/26-32 precedent); slot-4 economics re-derived: micro COMPLETE 11/11, foundation-economics COMPLETE, the lane\u2019s own opened book macroeconomics (ch.1 run 5, ch.2 run 13) advanced to ch.3 The Keynesian Cross — collision check vs all 7 sibling pointers NEGATIVE',
        'research: NCERT Introductory Macroeconomics ch.4 leec104 downloaded + text-extracted (the 4.1-4.4 section census, C = Cbar + cY, the equilibrium Y = (Cbar+I)/(1-c), the multiplier mechanism, the named NCERT pair 40+0.8Y/10->250/20->300 as the honest cross-check); UGC-NET unit 2 register confirmed',
        'VERIFY-FIRST: pin_check_macro301.py 52/52 GREEN pre-prose — the unified world W (C = 120 + 0.75Y, MPS 0.25, k = 4, I = 150, Y* = 1080, S* = 150), the 3.1-3.5 numeric spines, the six exercise variant worlds, and FIVE quiz keys chosen fresh against the live 666-key census ([0,0,0,1,4] [3,3,3,4,2] [4,4,4,0,1] [1,2,1,2,4] [2,3,2,0,2] — rotation-margin checked, all 120 full permutations confirmed taken)',
        'SWARM: three launch waves (5+1+3 seats) ALL returned empty — nine empty Task launches, the run-4/5 wall this fire; the orchestrator-writes law invoked (the run-5/13 ladder)',
        'seat 33-a ORCHESTRATOR-SOLO COMPLETE: part-macro301.ts (lessonMacro301, id macro-kc-mpc-ledger, 4 body figures + 6 solution figures, all macro3A warm palette, 15-exercise census 2/3/3/3/2/2 steps-array, quiz key [0,0,0,1,4] seated by options-reorder) + v-macro301.ts ENGINE: 60 PASS / 0 FAIL (E1-E26 engine + P1-P34 pin; word count 6,020+)',
        'BANK-FIRST SHIP: the staged wip bank (COMMON_SPEC + 5 seat specs + pin script + NCERT text + part/engine 301) committed durable with the RUN 34 close-chain resume contract in the pointer; NO src/ delta this fire — nothing half-gated, no chapter in flight',
        'research duty: ies-iss row extended (the ch.3 mapping note); SOURCE_LOG run-33 block (leec104 provenance + the study-never-reproduce note)',
    ],
    'next': 'RUN 34 = the macro ch.3 close chain: lessons 3.2-3.5 from the specs (spec-macro302..305.md, keys and worlds pinned), assemble_macro3.py on the assemble_macro2.py pattern, book.ts swap, verify-macro-ch03.ts, the full gate battery, then rotation slot 5',
}
p['updated'] = '2026-12-19'
p['lastCompleted'] = 'EXAM-GAP RUN 33: macroeconomics ch.3 BANK-FIRST STAGED — swarm died empty 9 launches, orchestrator-writes law; 3.1 engine-green 60/0 (6,020+ words), pin_check_macro301 52/52, 5 census-fresh quiz keys; RUN 34 closes the chapter (3.2-3.5 + assemble + gates)'
pp.write_text(json.dumps(p, indent=1, ensure_ascii=False) + '\n')

# ---------------------------------------------------------------- REGISTRY
rp = ROOT / 'docs/project/EXAM_REGISTRY.json'
r = json.loads(rp.read_text())
for e in r['exams']:
    if e['id'] == 'ies-iss':
        e['coverageDetail'] = (e.get('coverageDetail') or {})
        e['coverageDetail']['macroeconomics'] = (
            'written mapping (exam-gap RUN 33, 2026-12-19): macroeconomics ch.3 "The Keynesian Cross" '
            'covers the IES general economics paper 1 register — the consumption function and the '
            'propensity ledger (MPC/MPS/APC/APS, break-even), the multiplier 1/(1-MPC) and its '
            'round-by-round geometry, the paradox of thrift under autonomous investment, the planned '
            'S = I equilibrium with ex-post/ex-ante distinction, and the determination of income and '
            'employment with the deflationary/inflationary gap pair. Ch.1 (national income accounting) '
            'and ch.2 (money and banking) are written since runs 5/13. Official-syllabus re-verify '
            'rides the next economics fire.')
        e['researched'] = '2026-12-19 (RUN 33 adjacent upgrade: the paper-1 macro register mapped to the written chapters)'
rp.write_text(json.dumps(r, indent=1, ensure_ascii=False) + '\n')

# ---------------------------------------------------------------- POINTER
op = ROOT / 'docs/project/EXAM_GAP_POINTER.json'
o = json.loads(op.read_text())
o['updated'] = (
    '2026-12-19 (run 33, the 555249 fire 03:20 +08: THE SLOT-4 ECONOMICS UNIT BANKED STAGED — '
    'step-0 pull-first clean (local c21510be behind origin/main fc1a28ba; strays quarantined in the '
    'run-33 stash; reset --hard); STATE re-derived the unit per the payload-supersedence precedent: '
    'microeconomics COMPLETE 11/11 and foundation-economics COMPLETE, so the lane\u2019s OWN opened book '
    'macroeconomics advanced — ch.3 "The Keynesian Cross" (5 planned lessons), the highest exam-demand '
    'slot-4 unit (UGC-NET unit 2\u2019s determination-of-output register, IES paper 1 macro, CBSE gap '
    'numericals); the seven-pointer collision check NEGATIVE. VERIFY-FIRST 52/52 GREEN pre-prose '
    '(pin_check_macro301.py: the unified world W C = 120 + 0.75Y / k = 4 / I = 150 / Y* = 1080, the '
    '3.1-3.5 spines, six exercise variant worlds, five quiz keys census-fresh against the live 666-key '
    'census — all 120 full permutations confirmed taken, so repeated-digit keys with the rotation '
    'margin). THE SWARM WALL: three launch waves (5+1+3 seats) returned empty — nine empty Task '
    'launches; the orchestrator-writes law invoked per the run-5/13 ladder. SEAT 33-A COMPLETE '
    'orchestrator-solo: part-macro301.ts (macro-kc-mpc-ledger: 4 body + 6 solution figures, warm '
    'macro3A palette, 15-exercise census 2/3/3/3/2/2 steps-array, quiz key [0,0,0,1,4] seated) with '
    'v-macro301.ts ENGINE 60 PASS / 0 FAIL (6,020+ words). THE 35-MINUTE LAW closed the fire at the '
    'bank: the staged wip bank (COMMON_SPEC + specs 301-305 + pin script + the banked NCERT leec104 '
    'text + the 3.1 part/engine pair) committed durable with NOTHING in src/ — no half-gated lesson, '
    'no chapter in flight; lessons 3.2-3.5, assemble_macro3.py, book.ts swap, verify-macro-ch03.ts '
    'and the full gate battery ride RUN 34 per the run-31/32 bank-close precedent; RESEARCH: leec104 '
    'downloaded + extracted (SOURCE_LOG run-33), the ies-iss row extended with the paper-1 macro '
    'written mapping; the consecutive-subject law held (32 medical-sciences close-only, 33 economics '
    'bank — the last AUTHORED unit remains 30\u2019s biology, so RUN 34 may open slot 5 ONLY after the '
    'ch.3 close chain lands, else the close chain continues the econ unit)')
o['current'] = {
    'book': 'economics-commerce/macroeconomics — ch.3 "The Keynesian Cross" (5 lessons)',
    'chapter': 'RUN 34 CLOSE CHAIN (the run-31/32 bank-close precedent): (a) STEP-0 pull-first, re-read this pointer; (b) author lessons 3.2-3.5 orchestrator-solo or swarm from the BANKED SPECS docs/research/macro-ch03-wip/spec-macro302..305.md — every number pinned in pin_check_macro301.py 52/52, keys [3,3,3,4,2] [4,4,4,0,1] [1,2,1,2,4] [2,3,2,0,2], palette prefixes macro3B/C/D/E, prerequisites chained, the COMMON_SPEC laws binding; (c) assemble_macro3.py on the assemble_macro2.py pattern (palette dedup, helpers preserved, cross-part const rename guard, TOUCHED after); (d) swap book.ts ch.3 planned->complete (5 lessons), STATUS refresh; (e) scripts/verify-macro-ch03.ts on the verify-macro-ch02.ts pattern (engines re-run + shipped==parts + the Z census: word floors >= 6000, keys pinned + pairwise distinct across the whole book vs the live census, 15-exercise census 2/3/3/3/2/2, 4+3 figures, prereqs resolve, global id uniqueness, palette + KaTeX-escape + caret hygiene); (f) the full gate battery (lint, tsc 0 new, lib:pack + lib:check, routes 200, audit-svg-overlaps, e2e per lesson on the e2e-macro2.sh pattern, coverage + toc); (g) ship + push, then the pointer -> rotation slot 5 languages/hindi (the lang-lane check named)',
    'discipline': 'economics-commerce (slot 4, the close chain)',
    'title': 'RUN 34: the macro ch.3 close chain (3.2-3.5 + assembly + gates), then slot 5',
    'why': 'run 33 banked the staged chapter honestly (3.1 engine-green 60/0, 52/52 pins) with nine empty swarm launches and the clock at the 35-minute law; nothing half-gated stands',
    'riders': 'the quarterly re-verify + the slot-5 flagship verification duty fires when the rotation opens languages (the registry\u2019s ielts/toefl rows re-checked from official sources)',
    'plannedLessons': 'The MPC Ledger (WRITTEN banked, engine 60/0) | The Multiplier Geometry | The Thrift Paradox | S and I Balance | The Determination of Income and Employment',
}
o['history'] = (o.get('history') or []) + [{
    'run': 33,
    'date': '2026-12-19',
    'what': 'STEP-0 pull-first clean (c21510be -> fc1a28ba, strays stashed); the slot-4 unit re-derived to macroeconomics ch.3 (micro 11/11 complete); pin_check_macro301 52/52 pre-prose; the swarm died 9 empty launches -> orchestrator-writes; lesson 3.1 banked engine-green 60/0 (macro-kc-mpc-ledger, 6,020+ words, 4+6 figures, key [0,0,0,1,4]); the staged bank committed with the RUN 34 close-chain contract; no src/ delta',
}]
op.write_text(json.dumps(o, indent=1, ensure_ascii=False) + '\n')

print('ledgers updated: PROGRESS examGapRun33, REGISTRY ies-iss coverageDetail, POINTER run-33 re-point')
