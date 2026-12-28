#!/usr/bin/env python3
"""assemble_tm8.py — the ENG RUN 50 staged ship assembler for theory-of-machines
ch.8 'Balancing of Rotating and Reciprocating Masses' — STAGED state (the RUN 48
precedent): seat 8.1 'Two-Plane Correction of Rotating Masses' (tom801)
authored whole by the orchestrator direct-write on the banked spec
(spec-tom801.md) after the swarm wave died empty SEVEN times across two tiers
(the degraded-gateway law; the RUN 47/48/49 direct-write precedent). BORN ELI5
(amendment 17, 2026-12-28): docs/project/ELI5_PEDAGOGY.md voice, every formal
anchor and Cengage staircase kept, every pin intact.

Seats banked as docs/research/tm-ch08-wip/part-tom801.ts (every number riding
scripts/pin_check_tm8.py 156/156 GREEN). Builds ch-08.ts from the wip part
byte-pass-through after in-memory surgery (the WIP import strip + the chapter8
export with status 'planned', lessons [8.1] and plannedLessons carrying the two
banked seats for RUN 51), then swaps the book.ts census comment for the staged
state. The RUN 51 close re-runs this file's successor with all three parts and
plannedLessons FOLDED.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm8.py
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

PARTS = ["part-tom801.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 8 "Balancing of Rotating and
 * Reciprocating Masses" — STAGED OPEN (1 of 3), ENG RUN 50.
 *
 * AUTHORED IN ENG RUN 50 (2026-12-28, the 07:35 IST fire): seat 8.1
 * 'Two-Plane Correction of Rotating Masses' (tom801) authored whole by
 * the orchestrator direct-write on the banked spec (spec-tom801.md)
 * after the swarm wave died empty SEVEN times across two tiers (the
 * degraded-gateway law; the RUN 47/48/49 direct-write precedent) — and
 * BORN ELI5 (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md
 * voice carries the whole seat (tiny sentences, home-first analogies,
 * name-and-gloss, warm coach), with the formal definition anchors
 * ("X is said to be…" + "In five-year-old words: …" glosses) and the
 * Cengage solution staircase kept, and EVERY pin intact.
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
 * N·m, bearing reactions 1184.352528 N on 2.0 m. Seats 8.2 (E8/I4/I3:
 * the 1973.920880/493.480220 N ceilings, the inline-4's lone secondary
 * 41800.677463 N, the Lanchester 0.013235 kg·m pair) and 8.3 (B8/V90/R5:
 * the c = ½ constant residue 986.960440 N, the min-max law, the V-90 and
 * radial-5 glances) are BANKED for RUN 51 on their specs (spec-tom802.md,
 * spec-tom803.md).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is
 * OUR OWN from OUR registers; no book figure or example appears here.
 */

export const chapter8: Chapter = {
  number: 8,
  slug: 'balancing',
  title: 'Balancing of Rotating and Reciprocating Masses',
  summary:
    'Static and dynamic unbalance; balancing of several masses in different planes by the two-plane correction craft; balancing of a single cylinder and multi-cylinder inline engines — primary and secondary forces and couples; V-engines and radial configurations glanced; partial balancing with its honest residue.',
  status: 'planned',
  lessons: [lessonTom801],
  plannedLessons: [
    'Reciprocating Engines: Primary and Secondary',
    'Partial Balancing and the Honest Residue',
  ],
}
"""


def main():
    book = READ(BOOK)
    assert "chapter7," in book, "book.ts lost the ch.7 seating"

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
    if "import { chapter8 } from './ch-08'" not in book_new:
        book_new = book_new.replace(
            "import { chapter7 } from './ch-07'",
            "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'",
            1,
        )
    # seat chapter8 and drop the planned ch.8 object (from 'chapter7,\n  {\n    number: 8,'
    # through the balancing object's closing '  },' before the planned ch.9 object)
    book_new = re.sub(
        r"  chapter7,\n  \{\n    number: 8,[\s\S]*?\n  \},\n  \{\n    number: 9,\n    slug: 'gyroscopic-couple',",
        "  chapter7,\n  chapter8,\n  {\n    number: 9,\n    slug: 'gyroscopic-couple',",
        book_new,
        1,
    )
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 49, 2026-12-28)",
        "STATUS: IN PROGRESS (ENG RUN 50, 2026-12-28)",
        1,
    )
    book_new = book_new.replace(
        "ch.7 'Flywheels, Turning Moments and Governors' COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 49, seat 7.3 BORN ELI5);\n * ch.8 'Balancing' through ch.10 'Vibrations' planned (20 planned\n * lessons remaining).",
        "ch.7 'Flywheels, Turning Moments and Governors' COMPLETE\n * (3 of 3 \u2014 closed ENG RUN 49, seat 7.3 BORN ELI5) and ch.8\n * 'Balancing of Rotating and Reciprocating Masses' OPEN\n * (1 of 3 \u2014 staged ENG RUN 50: 8.1 shipped BORN ELI5, 8.2-8.3\n * banked for RUN 51); ch.9 'The Gyroscopic Couple' through\n * ch.10 'Vibrations' planned (19 planned lessons remaining).",
        1,
    )
    if book_new != book:
        assert "staged ENG RUN 50: 8.1 shipped BORN ELI5" in book_new, "census comment not staged"
        assert "number: 8," not in book_new.split("chapters: Chapter[]")[1].split("chapter8,")[0], "planned ch.8 object still present"
        WRITE(BOOK, book_new)
        print("book.ts swapped: ch.8 -> STAGED 1 of 3 (ENG RUN 50)")
    else:
        raise SystemExit("book.ts neither old nor staged state \u2014 inspect manually")
    print("ch-08.ts written:", os.path.getsize(CH08), "bytes")


if __name__ == "__main__":
    main()
