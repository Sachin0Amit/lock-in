#!/usr/bin/env python3
"""ledger_md2.py — ENG RUN 55 ledger close: SOURCE_LOG + WORKLOG + PROGRESS +
DETAILED_LOG entries appended add-only to BOTH copies of each shared ledger."""
import json

ROOT = '/home/z/my-project/lock-in'
DATE = '2026-12-30'
RUN = 'ENG RUN 55'
FIRE = '13:35 IST scheduled (trace cron-agent-loop-202612301605, job 551676)'

SRC_ENTRY = f"""
## eng-md-ch2-ground ({RUN}, machine-design ch.2 'Static Loading and the Failure Theories', {DATE})
- `eng-md-ch2-shigley-ch6` — Shigley's Mechanical Engineering Design (Budynas & Nisbett; REAL BOOK; ch.6 'Failures Resulting from Static Loading' sections 6.1 Static Strength, 6.2 Stress Concentration, 6.3 Failure Theories, 6.4-6.7 the ductile theories, 6.8-6.10 the brittle theories, 6.11 Selection of Failure Criteria, 6.13 Introduction to Fracture Mechanics — via the Library of Congress ECIP TOC catdir.loc.gov/catdir/toc/ecip0618/2006024364.html, fetched live {DATE}): the failure-census structure named section-by-section, never copied numerically. Study-never-reproduce honored.
- `eng-md-ch2-theories-web` — the theory-history + yield-locus register (corroborated live {DATE} across roymech/mst/enginyr/calcsteel/calcsteel-scholartool/doitpoms): Rankine the max-principal theory for the brittle camp; Tresca 1864 the max-shear theory; von Mises 1913 (Huber-Henky-von Mises) the distortion-energy theory; the Tresca hexagon inscribed in the Mises ellipse agreeing at the six uniaxial corners; the max disagreement 2/sqrt(3) − 1 = 15.470054% sitting at pure shear; Tresca equivalent 2tau vs Mises sqrt(3)·tau; Bridgman's hydrostatic experiments side with Tresca/Mises.
- `eng-md-ch2-notch-web` — the notch-sensitivity register (corroborated live {DATE} across iastate/engineersuniverse/scribd/atlasofengineering): q = (Kf − 1)/(Kt − 1), q in [0,1]; gray cast iron q ≈ 0-0.2 (its graphite flakes are internal notches); ductile steels high q; the safe-side rule Kf = Kt when q is unknown.
- The registers (M10-M12) are the BOOK'S OWN, computed pre-prose in scripts/pin_check_md2.py (74/74 GREEN); the two witness materials, the four stress states and the Kt fit are OUR declarations, never book reproductions.
"""

WORK_ENTRY = f"""

## {DATE} — {RUN} — MACHINE-DESIGN CH.2 'STATIC LOADING AND THE FAILURE THEORIES' CLOSED COMPLETE (3 of 3)

- **STEP-0 pull-first ridden through the STALE-HEAD WALL ({FIRE}):** the box arrived with git metadata reverted to abecc725 (the known recycle artifact); tree clean, so a hard-sync to origin/main (ea2404a0 — the eli5 lane's RUN 12 OS ch.1 close) restored everything lossless; RUN 54's chapter verified intact on the merged tree. STATE read: RUN_PROTOCOL v9.10 + ENG_AUTHORING_POINTER.json + the WORKLOG tail; the pointer's unit governed — RUN 55 = md ch.2 WHOLE (3 planned lessons). Sibling collision check NEGATIVE (eli5 on OS ch.2+, exam-gap on hindi 6.2-6.4; no lane touches machine-design).
- **REFERENCE-SCAN-FIRST:** the Shigley ch.6 register was already banked from RUN 54's LoC ECIP fetch (REAL BOOK); this fire added the theory-history/yield-locus register (Tresca 1864, von Mises 1913, Huber-Henky-von Mises, the 2/sqrt(3) − 1 = 15.470054% bound at pure shear, the hexagon-in-ellipse geometry, Bridgman's hydrostatic verdict) and the notch-sensitivity register (q = (Kf−1)/(Kt−1), CI q ≈ 0.2, Kf = Kt safe-side) — three SOURCE_LOG keys banked (root + twin).
- **VERIFY-FIRST:** scripts/pin_check_md2.py — 74 checks computed pre-prose, ALL GREEN, 3 hand-constant slips CAUGHT before any prose (the S_yt/S_ut check logic, C n Mises = 2.620712, the d/D = 0.5 fit 2.155875). Registers: M10 the material-census witnesses (22%/0.6% elongation, ratio 36.666667, the 5% boundary, the pricing law); M11 the four stress states under Rankine/Tresca/von Mises (A 100/50/100 EXACT; B 100/100/173.205081 = tau·sqrt(3); C Mohr center 40 + radius 50 EXACT on the 3-4-5 triangle with principals 90/−10 and Mises 95.393920 = sqrt(9100) cross-checked by the plane-stress form; D 100/50 EXACT/100 with the hydrostatic share invisible; H hydrostatic 0/0/200 with Bridgman's verdict); M11f the yield-locus spread (125 EXACT vs 144.337567, ratio sqrt(3)/2 = 0.866025, the 15.470054% bound, hexagon inscribed in ellipse); M12 the Kt census (Kirsch 3, the fit 2.506464/2.155875, the ellipse 5/3/2, Kf 2.8/1.4 at Kt 3 and 4.6/1.8 at Kt 5, Kf = Kt safe-side, the tie re-priced 75/225 EXACT -> 1.111111 with the all-three-theories-agree-at-uniaxial beat, THE three-clause design law). Keys seated FREE vs the fresh LIVE census (1,193 lessons / 841 distinct keys dumped 2026-12-30T08:09:01.802Z), disjoint from the md ch.1 bank + the carried tm keys, pairwise spreads 4/3/4: md201 [0,3,1,1,2] / md202 [3,1,0,1,4] / md203 [0,4,2,1,1]. **BANK-FIRST:** the ground + master plan + 3 specs pushed (8c906cb7, ls-remote verified) BEFORE any prose.
- **THE SWARM (the wall returned):** the wave died EMPTY three-for-three (the degraded-gateway law again) — ALL THREE SEATS ORCHESTRATOR DIRECT-WRITTEN on the banked specs (the RUN 50-55 precedent; the wave landed only at RUN 54, and the wall alternates). Honest deepening passes rode the direct-writes to the floors: md201 6,090 / md202 6,089 / md203 6,026 counted words (the countLessonWords census; one quiz-answer fix at source in md203 — Q5 re-ordered to the seated key [0,4,2,1,1]).
- **ASSEMBLY:** scripts/assemble_md2.py (the assemble_md1 pattern) built ch-02.ts (195,955 bytes) from the three parts byte-pass-through; book.ts swapped (import + the planned ch.2 object replaced by chapter2 + STATUS -> ch.1 AND ch.2 COMPLETE, chs 3-9 planned).
- **GATES (all green):** verify-md-ch02.ts 54/54 FIRST-TRY (pin engine subprocess + seated keys + word floors + quiz keys vs contract + quiz shape + the 3/3/3/3/2/1 census with Sol./Now,/So,/Hence/∴ step-array solutions + figure floors 6+2 ×3 + aria census + caret law + raw-$ law + pinned witnesses per seat + born-ELI5 markers + the Cengage staircase + the prereq chain md-from-stress-to-dimension -> 2.1 -> 2.2 -> 2.3 + the closed assembly integration); scoped tsc 0 (tsconfig.md-ch02.json; bun install re-run — the recycle wiped node_modules AGAIN); eslint 0 on the md surface; lib:pack 1,196 written lessons (+3 EXACT) + lib:check PASS (kill-fleet-first honored, no SIGKILL); BUILD 0 (2560 cap).
- **THE E2E BATTERY + THE AMENDMENT-16 AUDIT (two at-source fix cycles ridden):** e2e-md2.sh (the e2e-md1 pattern) over all three lessons × desktop 1280 / mobile 390 / dark: FINAL **3/3 LESSON OK** — quiz 5/5 LIVE on the seated keys ×3 modes, KaTeX 0, raw-$ 0, svg ≥ 8 each, console 0, caret 0, overflow 0 at both widths; the amendment-16 audit 0 issues across all 25 SVGs after two at-source cycles (cycle 1: 6 flags — md201's neck-halo vs the panel title + the F6 map chips re-rowed; md202's tiny badge text bumped to 10.5 with a name; md203's Kt axis label moved clear; cycle 2: md201's re-rowed chips had collided — the proper one-chip-per-row zigzag at 24 px restored 0); VLM dark sample CLEAN (the 2.2 dark screenshot: title, 6,089 words, the prereq chip, the concepts chips, the objectives panel — dark-safe, zero overflow).
- **THE RECYCLE DEBT (recorded honestly):** the mid-run recycle wiped the untracked RUN 54 lane scripts (e2e-md1.sh, verify-md-ch01.ts, assemble_md1.py, ledger_md1.py — their OUTPUTS are all committed and safe: ch-01.ts, book.ts, the ledgers). The lesson is now LAW: every lane script is force-added past the /scripts/* whitelist at the run-end commit, so the next recycle cannot eat them. e2e-md1.sh's body rides in the RUN 54 WORKLOG record; verify-md-ch01's checks are fully documented there and their ch.2 successor (verify-md-ch02.ts) is committed this fire.
- **Ledgers:** PROGRESS +engRun55 (both copies); this WORKLOG (root + twin); SOURCE_LOG (root + twin); DETAILED_LOG (root + twin); WORK_INVENTORY regenerated; the ENG pointer -> RUN 56 (machine-design ch.3 'Fatigue and the S-N Diagram' WHOLE — 3 planned lessons). No token in any file.
"""

PROG = {
    "run": "engRun55",
    "date": DATE,
    "job": "551676",
    "fire": FIRE,
    "chapter": "machine-design ch.2 'Static Loading and the Failure Theories' CLOSED COMPLETE 3 of 3 — all three seats orchestrator direct-written on the banked specs after the wave died empty 3-for-3; all BORN ELI5",
    "words": "6,090 / 6,089 / 6,026 counted words (floors 6,000); chapter 18,205",
    "gates": "pin_check_md2 74/74 pre-prose (3 slips caught); verify-md-ch02 54/54 first-try; scoped tsc 0; eslint 0; lib:pack 1,196 (+3 exact) + lib:check PASS; BUILD 0; e2e 3/3 LESSON OK (quiz 5/5 on [0,3,1,1,2]/[3,1,0,1,4]/[0,4,2,1,1] x 3 modes, overflow 0, console 0); amendment-16 audit 0 issues across 25 SVGs after two at-source cycles; VLM dark sample CLEAN",
    "keys": "md201 [0,3,1,1,2] / md202 [3,1,0,1,4] / md203 [0,4,2,1,1] — free vs the LIVE census 1,193/841 dumped 2026-12-30T08:09:01Z, disjoint from the md ch.1 bank + carried tm keys, pairwise 4/3/4",
    "refs": "eng-md-ch2-shigley-ch6 (REAL BOOK ch.6 register) / eng-md-ch2-theories-web (15.470054% bound + the hexagon-in-ellipse + Bridgman) / eng-md-ch2-notch-web (q bridge + the safe-side rule)",
    "next": "ENG RUN 56: machine-design ch.3 'Fatigue and the S-N Diagram' WHOLE (3 planned lessons: The Endurance Limit and Its Modifiers / Goodman, Soderberg, Gerber / Cumulative Damage by Miner's Rule)",
}

DETAILED = f"""
## {DATE} — {RUN} — machine-design ch.2 'Static Loading and the Failure Theories' CLOSED COMPLETE (3 of 3)
- Fire: {FIRE}. Pull-first through the stale-head wall: abecc725 metadata revert -> hard-sync to ea2404a0 (the eli5 lane's RUN 12), lossless, RUN 54 verified intact.
- Reference scan: 3 SOURCE_LOG keys (the Shigley ch.6 REAL-BOOK register carried from RUN 54's LoC fetch; the theory-history/yield-locus register; the notch-sensitivity register).
- Pin engine scripts/pin_check_md2.py 74/74 ALL GREEN pre-prose (M10-M12 registers; 3 hand-constant slips caught). Keys probed free (probe_md2_keys.py) vs the fresh LIVE census 1,193/841: [0,3,1,1,2] / [3,1,0,1,4] / [0,4,2,1,1], pairwise 4/3/4.
- Bank-first: 8c906cb7 pushed (ground + master plan + 3 specs), ls-remote verified, BEFORE any prose.
- Swarm: the wave died empty 3-for-3 (the wall returned; RUN 54's landing was the exception, not the rule) — ALL THREE seats orchestrator direct-written on the banked specs (md201 6,090 / md202 6,089 / md203 6,026 counted words; one quiz-answer fix at source in md203 to the seated key).
- Assembly: scripts/assemble_md2.py -> ch-02.ts (195,955 B) + book.ts swap (STATUS -> ch.1 AND ch.2 COMPLETE 3 of 3 each, chs 3-9 planned).
- Gates: verify-md-ch02.ts 54/54 FIRST-TRY; scoped tsc 0 (tsconfig.md-ch02.json; bun install re-run after the node_modules wipe); eslint 0; lib:pack 1,196 (+3 EXACT) + lib:check PASS (kill-fleet-first, no SIGKILL); BUILD 0 (2560 cap); e2e-md2.sh 3/3 LESSON OK x 3 modes (quiz 5/5 on the seated keys, overflow 0 at 1280/390, console 0, caret 0, raw-$ 0); amendment-16 audit 0/25 after two at-source cycles (6 + 4 flags ridden down at source: the neck-halo re-seat, the map chips' one-per-row zigzag, the tiny-badge bump, the Kt axis label); VLM dark sample CLEAN.
- THE RECYCLE DEBT: the untracked RUN 54 lane scripts (e2e-md1.sh, verify-md-ch01.ts, assemble_md1.py, ledger_md1.py) were eaten by the mid-run recycle — outputs all committed and safe; the LAW is born: every lane script force-added at the run-end commit henceforth.
- Ledgers: all five appended both copies; WORK_INVENTORY regenerated; pointer -> RUN 56 (md ch.3 'Fatigue and the S-N Diagram' WHOLE). No token in any file.
"""

for twin in ('', 'docs/project/'):
    with open(ROOT + '/' + twin + 'SOURCE_LOG.md', 'a', encoding='utf-8') as f:
        f.write(SRC_ENTRY)
    with open(ROOT + '/' + twin + 'WORKLOG.md', 'a', encoding='utf-8') as f:
        f.write(WORK_ENTRY)
    with open(ROOT + '/' + twin + 'DETAILED_LOG.md', 'a', encoding='utf-8') as f:
        f.write(DETAILED)
    pp = ROOT + '/' + twin + 'PROGRESS.json'
    p = json.load(open(pp, encoding='utf-8'))
    p['engRun55'] = PROG
    json.dump(p, open(pp, 'w', encoding='utf-8'), indent=1, ensure_ascii=False)

print('ledgers appended; PROGRESS keys:', len(json.load(open(ROOT + '/docs/project/PROGRESS.json'))))
