#!/usr/bin/env python3
"""assemble_tm8_close.py — the ENG RUN 51 close assembler for theory-of-machines
ch.8 'Balancing of Rotating and Reciprocating Masses'. Succeeds assemble_tm8.py
(the RUN 50 staged ship): seats 8.1 (tom801, shipped RUN 50 by orchestrator
direct-write), 8.2 (tom802, landed whole by the fast-tier swarm seat on the
banked spec spec-tom802.md) and 8.3 (tom803, authored by orchestrator
direct-write on spec-tom803.md after the swarm wave died empty twice across
the fast tier — the degraded-gateway law, the RUN 47-50 precedent). All three
BORN ELI5 (amendment 17); every number riding scripts/pin_check_tm8.py
156/156 GREEN. Builds ch-08.ts from the three wip parts byte-pass-through
after in-memory surgery (the WIP import strips + the chapter8 export with
status 'complete', lessons [8.1, 8.2, 8.3] and plannedLessons FOLDED to []),
then swaps the book.ts census comment for the closed state.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm8_close.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch08-wip")
CH08 = os.path.join(TM, "ch-08.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom801.ts", "part-tom802.ts", "part-tom803.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 8 "Balancing of Rotating and
 * Reciprocating Masses" — COMPLETE (3 of 3), ENG RUN 51.
 *
 * Seat 8.1 'Two-Plane Correction of Rotating Masses' (tom801): ENG RUN 50,
 * orchestrator direct-write on the banked spec (spec-tom801.md) after the
 * swarm wave died empty SEVEN times (the degraded-gateway law).
 * Seat 8.2 'Reciprocating Engines: Primary and Secondary' (tom802): ENG
 * RUN 51, landed WHOLE by the fast-tier swarm seat on the banked spec
 * (spec-tom802.md) — the RUN 51 wave went 1-for-2, this seat first-try.
 * Seat 8.3 'Partial Balancing and the Honest Residue' (tom803): ENG RUN 51,
 * orchestrator direct-write on the banked spec (spec-tom803.md) after the
 * wave's second seat died empty twice across the fast tier (the
 * degraded-gateway law; the RUN 47/48/49/50 direct-write precedent).
 * ALL THREE BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors ("X is said to be…" + "In five-year-old words: …"
 * glosses) and the Cengage solution staircase kept, and EVERY pin intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm8.py — 156/156 GREEN, every witness recomputed
 * from the raw registers at double precision — R1/R2/C1b/C1c/C1d + the
 * seated keys C6) and the master plan docs/research/tm-ch08-wip/
 * TM_CH08_MASTER_PLAN.md committed + pushed (2c401699) before any prose
 * (the bank-first law).
 * Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-tm-ch08-rotating-masses-ground (Mustansiriya PDF, 46 pp),
 * eng-tm-ch08-reciprocating-ground (VTU EDUSAT unit4/5, 89 pp) and
 * eng-tm-ch08-wiki-engine-balance (live 2026-12-28).
 * THE REGISTERS (ours): R1 — the rotor at N = 600 rpm (ω = 62.831853,
 * ω² = 3947.841760): m₁ = 7 kg @ 0.20 m (1.4 kg·m) @ 0°, plane 0.30 m;
 * m₂ = 8 kg @ 0.10 m (0.8) @ 90°, plane 0.75 m; m₃ = 4 kg @ 0.20 m (0.8)
 * @ 180°, plane 1.20 m; correction planes L (0) / R (1.50 m): static
 * resultant 1.0 EXACT @ 53.130102°, couple about L 0.807217 @ 131.987212°,
 * R correction 0.538145 @ 311.987212° (components (0.36, −0.4) EXACT),
 * L correction 1.04 EXACT @ 202.619865° (components (−0.96, −0.4) EXACT),
 * both polygons close EXACTLY (1e−12); forces 3947.841760 / 4105.755431 /
 * 2124.511154 N; masses 5.2 kg EXACT / 2.690725 kg at 0.20 m; wide-plane
 * variants 1.8 m → 0.448454 / 1.013794 @ 207.431704°, 2.4 m → 0.336341 /
 * 0.991527. R2 — the lever rule: single unbalance 2.0 kg·m @ 90° at
 * 0.60 m of a 1.20 m span → 1.0 EXACT + 1.0 EXACT @ 270°, forces
 * 7895.683521 vs 3947.841760 N. C1b — the witness: two 1.0 kg·m @ 0°/180°
 * in planes 0.5/1.1 m: ΣF = 0 EXACT, couple −0.6 kg·m² EXACT = 2368.705056
 * N·m, bearing reactions 1184.352528 N on 2.0 m. E8 — m = 5 kg
 * reciprocating, r = 0.10 m, l = 0.40 m (n = 4 EXACT), N = 600 rpm
 * (ω = 62.831853, ω² = 3947.841760): primary ceiling F = 1973.920880 N
 * (= 200π²), secondary F/n = 493.480220 N (= 50π²); a_max 493.480220
 * m·s⁻²; 3000 rpm ×25 EXACT → 49348.022005 / 12337.005501 N; n = 3 →
 * 657.973627 / 2631.894507 N, n = 6 → 328.986813 / 2302.907694 N. I4 —
 * the inline-4 at N = 6000 rpm (ω = 628.318531, ω² = 394784.176036),
 * throws 0°/180°/180°/0° (firing 1-3-4-2): primary forces and couples
 * 0 EXACT, secondary forces Σcos 2θ = 4 EXACT = 41800.677463 N through
 * the center, secondary couples 0 EXACT; per-cylinder peaks 35530.575843 /
 * 10450.169366 N. I3 — the inline-3 glance: forces 0 EXACT, primary
 * couple √3 = 1.732051·m·r·ω²·a = 7384.891510 N·m, secondary couple
 * 1881.030486 N·m. B8 — partial balance: c = ½ → the CONSTANT residue
 * F/2 = 986.960440 N (m_B = 2.5 kg @ 0.10 m, m_B·r_B = 0.25 kg·m EXACT),
 * min-max law F·max(c, 1−c) bottoming at ½ (⅓/⅔ → 1315.947253, ¾ →
 * 1480.440660 N), hammer blow 986.960440 N at c = ½. V90 — the 90°
 * V-twin: resultant F·(cos θ, sin θ) CONSTANT 1973.920880 N (verified at
 * 0/30/45/60/90/137°), one counter-mass m_B·r_B = 0.5 kg·m kills the
 * primary, residue the diagonal secondary peak (F/4)·√2 = 697.886420 N.
 * R5 — the radial-5: resultant (n/2)·F = 2.5·F = 4934.802201 N rotating
 * (EXACT at 0/30/45°; bore pieces 1 + 0.095492 + 0.654508 + 0.654508 +
 * 0.095492 = 2.5 EXACT), one counter-mass m_B·r_B = 1.25 kg·m. Lanchester
 * — two counter-rotating shafts at twice engine speed (12000 rpm =
 * 1256.637061 rad·s⁻¹ at N = 6000), each m_b·r_b = m·r/(2n) = 0.013235
 * kg·m (0.264706 kg @ 0.05 m; 0.220588 kg @ 0.06 m, 0.330882 kg @ 0.04 m),
 * cancellation 2·m_b·r_b·(2ω)² = 41800.677463 N EXACT.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter8: Chapter = {
  number: 8,
  slug: 'balancing',
  title: 'Balancing of Rotating and Reciprocating Masses',
  summary:
    'Static and dynamic unbalance; balancing of several masses in different planes by the two-plane correction craft; balancing of a single cylinder and multi-cylinder inline engines — primary and secondary forces and couples; V-engines and radial configurations glanced; partial balancing with its honest residue.',
  status: 'complete',
  lessons: [lessonTom801, lessonTom802, lessonTom803],
  plannedLessons: [],
}
"""


def main():
    book = READ(BOOK)
    assert "chapter8," in book, "book.ts lost the ch.8 seating"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    head, tail = CHAPTER_HEAD.split("export const chapter8: Chapter = {", 1)
    ch = head + body + "\n\nexport const chapter8: Chapter = {" + tail
    WRITE(CH08, ch)

    book_new = book
    # the staged census comment -> the closed census comment
    book_new = book_new.replace(
        "ch.7 'Flywheels, Turning Moments and Governors' COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 49, seat 7.3 BORN ELI5) and ch.8\n * 'Balancing of Rotating and Reciprocating Masses' OPEN\n * (1 of 3 \u2014 staged ENG RUN 50: 8.1 shipped BORN ELI5, 8.2-8.3\n * banked for RUN 51); ch.9 'The Gyroscopic Couple' through\n * ch.10 'Vibrations' planned (19 planned lessons remaining).",
        "ch.7 'Flywheels, Turning Moments and Governors' COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 49, seat 7.3 BORN ELI5) and ch.8\n * 'Balancing of Rotating and Reciprocating Masses' COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 51, all three seats BORN ELI5);\n * ch.9 'The Gyroscopic Couple' through ch.10 'Vibrations'\n * planned (17 planned lessons remaining).",
        1,
    )
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 50, 2026-12-28)",
        "STATUS: IN PROGRESS (ENG RUN 51, 2026-12-29)",
        1,
    )
    if book_new != book:
        assert "closed ENG RUN 51, all three seats BORN ELI5" in book_new, "census comment not closed"
        assert "(17 planned lessons remaining)" in book_new, "remaining count not updated"
        WRITE(BOOK, book_new)
        print("book.ts swapped: ch.8 -> COMPLETE 3 of 3 (ENG RUN 51)")
    elif "closed ENG RUN 51, all three seats BORN ELI5" in book and "(17 planned lessons remaining)" in book:
        print("book.ts already closed — swap skipped (idempotent re-run)")
    else:
        raise SystemExit("book.ts neither staged nor closed state \u2014 inspect manually")
    print("ch-08.ts written:", os.path.getsize(CH08), "bytes")


if __name__ == "__main__":
    main()
