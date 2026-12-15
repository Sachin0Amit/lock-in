#!/usr/bin/env python3
"""assemble_fphys4.py — the CHEMISTRY LANE RUN 17 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 4 'Ionic Equilibria' COMPLETE:
builds ch-04.ts from the seven wip parts (all seven harnesses green:
v-fphys401 59, v-fphys402 58, v-fphys403 56, v-fphys404 50, v-fphys405 54,
v-fphys406 51, v-fphys407 54 — 382 checks), swaps book.ts's planned ch.4
object for the shipped chapter4, folds the plannedLessons block out, and
refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-04.ts     (7 lessons + chapter export)
  JOB 2  swap book.ts chapter4 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys4.py
Set ASSEMBLE_FPHYS4_FORCE=1 to rebuild over an existing ch-04.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch04-wip")
CH04 = os.path.join(FPHYS, "ch-04.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-fphys40{i}.ts" for i in range(1, 8)]
PART_EXPORTS = ["lessonFphysO", "lessonFphysP", "lessonFphysQ", "lessonFphysR", "lessonFphysS", "lessonFphysT", "lessonFphysU"]
LESSONS = [f"lessonFphys40{i}" for i in range(1, 8)]

SEEN = set()

CHAPTER_SUMMARY = (
    "The acid-base register deepened \u2014 the Ostwald dilution law for weak electrolytes; "
    "pH computed across the families; buffers solved with the Henderson craft; solubility "
    "product with common-ion arithmetic; and salt hydrolysis with the titration-curve preview."
)

RASTERS = [
    "fphys-4-1-flask.webp", "fphys-4-2-indicator.webp", "fphys-4-3-buffer.webp",
    "fphys-4-4-carbonate.webp", "fphys-4-5-kettle.webp", "fphys-4-6-salts.webp",
    "fphys-4-7-ladder.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 4 "Ionic Equilibria"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 17, 2026-12-15 — the 05:35 IST
 * fire; the open bank pushed by RUN 16's late ladder, the seven seats written
 * this run under the second-empty-death orchestrator-writes law — the swarm
 * waves returned empty per the runs 5/6/7/14/22 precedent, every lesson
 * staged-written then engine-gated; helper families O/P/Q/R/S/T/U disjoint).
 *
 * The seven seats: 4.1 'Ostwald’s Dilution Law' (6,277 words; the NCERT 0.02 M
 * HF register α 0.1187 / pH 2.624, the shortcut 0.1265 honest at 6.5%, the
 * 5% rule priced on four registers with the α/2 bound derived, the pKa census
 * HF 3.456 / acetic 4.759 / HCN 9.310); 4.2 'The pH Families' (6,108 words;
 * the strong registers pH 2/12, the weak-acid ladder 2.880, the extreme-dilute
 * water correction 1.05e-7 → 6.979, the conjugate lock pKa + pKb = 14 priced
 * on the problem-6.43 ladder and the NH₄⁺/NH₃ pair); 4.3 'Buffers, Henderson
 * and the Titration Map' (6,038 words; the 0.0100/0.0100 → 0.0101/0.0099
 * mol-ledger strike 4.74 → 4.75, the blood register 20:1 → 7.701, the ammonia
 * buffer 9.25, the half-equivalence pKa meter, the ±1 band); 4.4 'Polybasic
 * Acids and Polyacidic Bases' (6,135 words; Ka1 3.98e-7 from the blood pKa,
 * 0.01 M H₂CO₃ → pH 4.20, the honest sliver treatment of stage 2, the
 * speciation fork, the Kb1 >> Kb2 mirror); 4.5 'Solubility Product and the
 * Common Ion' (6,275 words; the six-salt Ksp census, the Q teller, the AgCl
 * common-ion suppression 7900×, the Mg(OH)₂ pH 10.417 register); 4.6 'Salt
 * Hydrolysis Priced' (6,073 words; the four-family map, the acetate register
 * Kh 5.75e-10 → pH 8.88 with the closed form 8.879, the NH₄Cl mirror 5.126,
 * the NH₄CN verdict, the ZnCl₂ honesty chip); 4.7 'Strength of Binary Acids
 * and Oxyacids' (6,004 words; the two-competition anatomy, the O-count ladder
 * with HClO at 3.0e-8 / pKa 7.523, the eight-seat pKa census, the levelling
 * effect named).
 *
 * Rasters: 7 AI-generated scenes (instrument (b)) under
 * /figures/physical-chemistry/, all through the double NO-WATERMARK GATE
 * (one regeneration ride: the salts raster's first candidate carried 'PH'
 * text and was rejected and re-sourced).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (^ only inside $...$), the TeX-escape law (doubled backslashes),
 * amendment-16 SVG label law (labels >= 12px, badges >= 10.5 dark-on-light-disc,
 * crossed-circle chips BESIDE text, never through it), no-leak law (the folded
 * pool lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys4.py 66/66).
 */
"""

CHAPTER_TAIL = """\nexport const chapter4: Chapter = {
  number: 4,
  slug: 'ionic-equilibria',
  title: 'Ionic Equilibria',
  summary:
    '%s',
  status: 'complete',
  lessons: [%s],
}
""" % (CHAPTER_SUMMARY, ", ".join(LESSONS))


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \\{ Lesson \\} from '\\.\\./\\.\\./\\.\\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def build_ch04() -> str:
    blocks = []
    for part, part_exp, lesson in zip(PARTS, PART_EXPORTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % part_exp, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        if part_exp != lesson:
            body = body.replace(
                f"export const {part_exp}: Lesson", f"export const {lesson}: Lesson", 1)
            print(f"  renamed {part_exp} -> {lesson} in {part}")
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    body_out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        body_out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        body_out.append(body + "\n")
    # interleave: head, then ALL preambles, then all lesson bodies (the ch.3 layout)
    return "".join(body_out) + "\n" + CHAPTER_TAIL


STATUS_OLD = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13; RUN 16 closed ch.3, 2026-12-14) — ch.1 'Chemical Thermodynamics' COMPLETE
 * (6 lessons, the RUN 13 six-seat close), ch.2 'Thermodynamics Advanced (the fold)' COMPLETE
 * (4 lessons, the RUN 14 four-seat close) and ch.3 'Chemical Equilibrium' COMPLETE (4 lessons,
 * the RUN 15 seats + RUN 16 rider-ladder close). Lesson ids use the `pchem-` prefix
 * (verified unused across all existing lesson ids)."""

STATUS_NEW = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13; RUN 16 closed ch.3, 2026-12-14; RUN 17 closed ch.4, 2026-12-15) — ch.1
 * 'Chemical Thermodynamics' COMPLETE (6 lessons, the RUN 13 six-seat close), ch.2
 * 'Thermodynamics Advanced (the fold)' COMPLETE (4 lessons, the RUN 14 four-seat close),
 * ch.3 'Chemical Equilibrium' COMPLETE (4 lessons, the RUN 15 seats + RUN 16 rider-ladder
 * close) and ch.4 'Ionic Equilibria' COMPLETE (7 lessons, the RUN 17 seven-seat
 * orchestrator-writes close under the second-empty-death law). Lesson ids use the `pchem-`
 * prefix (verified unused across all existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter4 } from './ch-04'" in text:
        print("JOB 2 book.ts already carries the shipped chapter4 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 4,\n    slug: 'ionic-equilibria',.*?\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.4 object not found in book.ts"
    text = text[: planned.start()] + "  chapter4,\n" + text[planned.end():]
    assert "import { chapter3 } from './ch-03'" in text
    text = text.replace(
        "import { chapter3 } from './ch-03'",
        "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'", 1)
    assert STATUS_OLD in text, "STATUS block not found for refresh"
    text = text.replace(STATUS_OLD, STATUS_NEW, 1)
    assert "RUN 17 closed" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH04) and not os.environ.get("ASSEMBLE_FPHYS4_FORCE"):
        print("ch-04.ts exists — set ASSEMBLE_FPHYS4_FORCE=1 to rebuild")
        return
    src = build_ch04()
    WRITE(CH04, src)
    print(f"JOB 1 wrote {CH04} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter4 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
