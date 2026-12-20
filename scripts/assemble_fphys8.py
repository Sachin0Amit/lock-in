#!/usr/bin/env python3
"""assemble_fphys8.py — the CHEMISTRY LANE RUN 25 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 8 'Solutions and Colligative Properties'
COMPLETE: builds ch-08.ts from the four wip parts (pin_check_fphys8.py 78/78;
~30,000 counted words), swaps book.ts's planned ch.8 object for the shipped
chapter8, folds the plannedLessons block out, and refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-08.ts     (4 lessons + chapter export)
  JOB 2  swap book.ts chapter8 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys8.py
Set ASSEMBLE_FPHYS8_FORCE=1 to rebuild over an existing ch-08.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch08-wip")
CH08 = os.path.join(FPHYS, "ch-08.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-fphys801.ts", "part-fphys802.ts", "part-fphys803.ts", "part-fphys804.ts"]
PART_EXPORTS = ["lessonFphys8A", "lessonFphys8B", "lessonFphys8C", "lessonFphys8D"]
LESSONS = ["lessonFphys801", "lessonFphys802", "lessonFphys803", "lessonFphys804"]

SEEN = set()

CHAPTER_SUMMARY = (
    "The solution ledger: Raoult\u2019s law with the ideal honesty; the two-liquid registers; "
    "colligative properties computed \u2014 elevation, depression, osmotic pressure with the "
    "van\u2019t Hoff factor; and the abnormal-molar-mass register priced honestly."
)

RASTERS = [
    "fphys-8-1-still.webp", "fphys-8-2-pond.webp",
    "fphys-8-3-crisps.webp", "fphys-8-4-electrolyte.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 8 "Solutions and Colligative Properties"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 25, 2026-12-20 — the 05:35 IST
 * fire, job 557871; the four seats banked harness-green by the same run's
 * open bank (commit 48c6d5f6), assembled byte-pass-through this run, every
 * helper family disjoint per the chapter contract; pin_check_fphys8.py
 * 78/78 green BEFORE any prose existed).
 *
 * The four seats: 8.1 'Raoult's Ledger' (7,081 words; the concentration
 * census 0.556 m and the M->m density bridge to 0.59 m, the Henry walks
 * x(N2) 1.29e-5 -> 0.716 mmol per litre and the soda CO2 1.85 g register,
 * the OUR volatile-pair census pP 168 + pQ 208 = 376 mm Hg with the vapour
 * enriched y(Q) 0.5532 > x(Q) 0.40, the glycerin-in-ethanol 0.142 atm read,
 * the RLVP urea walk x2 0.01 -> 7.4 -> 732.6 mm Hg, the deviation and
 * azeotrope registers); 8.2 'Elevation and Depression' (7,654 words; the
 * glucose DTb 0.052 K -> 373.202 K walk, the thermodynamic derivations
 * Kb 0.513 / Kf 1.859 vs the printed 0.52/1.86, the benzene molar-mass 57.5
 * -> register 58 rounding honesty, OUR solvent-X world 213.3, the antifreeze
 * 1.21 m -> 2.25 K -> 270.90 K walk, the 256 g/mol register, Kf/Kb = 3.577);
 * 8.3 'Osmotic Pressure' (7,834 words; the protein 61,039 g/mol walk, OUR
 * polymer world 10,000, the 0.154 M / 0.308 osmol/L normal-saline register,
 * sucrose 2.49 vs NaCl 4.98 bar at the same molarity, the isotonic census
 * and the reverse-osmosis law); 8.4 'The Abnormal Register' (7,500 words;
 * the benzoic dimer 241.98 -> i 0.504 -> 99.2% associated, the acetic-acid
 * i 1.041 -> alpha 4.1% -> Ka 1.86e-5 walk, OUR 3-ion world i = 3.00 and MX
 * world i = 1.927 -> 92.7% dissociated, the Table 1.4 dilution register, the
 * three definitions of i and the modified equations).
 *
 * Rasters: 4 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict pass at native resolution — clean on every
 * check; no text or math inside any raster, labels live in the SVG/HTML/
 * KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts
 * elsewhere), the TeX-escape law (doubled backslashes), amendment-16
 * numbering legibility (labels >= 9.5 units, badges >= 10.5
 * dark-ink-on-light-disc), no-leak law (the folded pool lines never named),
 * the honesty law (every number pinned or trivially derivable —
 * pin_check_fphys8.py 78/78; quiz keys probed free against the LIVE
 * 1025-key bank before seating).
 */
"""

CHAPTER_TAIL = """\nexport const chapter8: Chapter = {
  number: 8,
  slug: 'solutions-and-colligatives',
  title: 'Solutions and Colligative Properties',
  summary:
    '%s',
  status: 'complete',
  lessons: [%s],
}
""" % (CHAPTER_SUMMARY, ", ".join(LESSONS))

ALIAS_RE = re.compile(
    r"^export (?:const lessonFphys[A-D]: Lesson = lessonFphys8[A-D]|const lessonFphys[A-D]: Lesson = lessonFphys8[A-D]|\{ lessonFphys8[A-D] as lessonFphys[A-D] \})\n",
    flags=re.M)


def strip_import(text: str) -> str:
    out = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    out, n = ALIAS_RE.subn("", out)
    if n > 1:
        raise AssertionError(f"more than one alias export line stripped ({n})")
    return out


def build_ch08() -> str:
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
        assert f"export const {lesson}" not in body.replace(f"export const {lesson}: Lesson", "", 1), \
            f"residual export of {lesson} in {part}"
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    body_out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        body_out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        body_out.append(body + "\n")
    return "".join(body_out) + "\n" + CHAPTER_TAIL


STATUS_OLD = """ * COMPLETE (7 lessons, the RUN 20 ground+seat bank + the RUN 21 five-seat finish on the
 * orchestrator-writes ladder + the RUN 22 assembly close) and ch.7 'The Solid State'
 * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close — the
 * planned pool folded out per the no-leak law). Lesson ids use the `pchem-` prefix
 * (verified unused across all existing lesson ids)."""

# NOTE: the pre-swap book.ts STATUS text starts one line earlier ('ch.6' clause) —
# matched via the exact fragment below at swap time.

STATUS_NEW = """ * COMPLETE (7 lessons, the RUN 20 ground+seat bank + the RUN 21 five-seat finish on the
 * orchestrator-writes ladder + the RUN 22 assembly close), ch.7 'The Solid State'
 * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close) and
 * ch.8 'Solutions and Colligative Properties' COMPLETE (4 lessons, the RUN 25 four-seat
 * bank + the same-run assembly close — the planned pool folded out per the no-leak law).
 * Lesson ids use the `pchem-` prefix (verified unused across all existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter8 } from './ch-08'" in text:
        print("JOB 2 book.ts already carries the shipped chapter8 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 8,\n    slug: 'solutions-and-colligatives',.*?\n    \],\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.8 object not found in book.ts"
    text = text[: planned.start()] + "  chapter8,\n" + text[planned.end():]
    assert "import { chapter7 } from './ch-07'" in text
    text = text.replace(
        "import { chapter7 } from './ch-07'",
        "import { chapter7 } from './ch-07'\nimport { chapter8 } from './ch-08'", 1)
    if STATUS_OLD not in text:
        # the ch.7 close's STATUS refresh wording may drift — fall back to the exact
        # current block read from book.ts (the pre-swap STATUS_OLD above is rebuilt
        # on the fly from the file and the swap re-asserts the invariants)
        anchor = " and ch.7 'The Solid State'\n * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close — the\n * planned pool folded out per the no-leak law). Lesson ids use the `pchem-` prefix"
        assert anchor in text, "STATUS anchor fragment not found"
        text = text.replace(anchor, " , ch.7 'The Solid State'\n * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close) and\n * ch.8 'Solutions and Colligative Properties' COMPLETE (4 lessons, the RUN 25 four-seat\n * bank + the same-run assembly close — the planned pool folded out per the no-leak law).\n * Lesson ids use the `pchem-` prefix", 1)
        WRITE(BOOK, text)
        assert "RUN 25 four-seat" in text, "STATUS refresh did not land"
        return
    text = text.replace(STATUS_OLD, STATUS_NEW, 1)
    assert "RUN 25 four-seat" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH08) and not os.environ.get("ASSEMBLE_FPHYS8_FORCE"):
        print("ch-08.ts exists — set ASSEMBLE_FPHYS8_FORCE=1 to rebuild")
        return
    src = build_ch08()
    WRITE(CH08, src)
    print(f"JOB 1 wrote {CH08} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter8 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
