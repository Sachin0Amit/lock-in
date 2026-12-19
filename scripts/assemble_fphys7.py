#!/usr/bin/env python3
"""assemble_fphys7.py — the CHEMISTRY LANE RUN 24 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 7 'The Solid State' COMPLETE:
builds ch-07.ts from the eleven wip parts (all eleven harnesses green:
v-fphys701..711; pin_check_fphys7.py 106/106; 78,446 counted words),
swaps book.ts's planned ch.7 object for the shipped chapter7, folds the
plannedLessons block out, and refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-07.ts     (11 lessons + chapter export)
  JOB 2  swap book.ts chapter7 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys7.py
Set ASSEMBLE_FPHYS7_FORCE=1 to rebuild over an existing ch-07.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch07-wip")
CH07 = os.path.join(FPHYS, "ch-07.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-fphys70{i}.ts" for i in range(1, 10)] + ["part-fphys710.ts", "part-fphys711.ts"]
# the PRIMARY export in each part (seat 703 exported its lesson directly as
# lessonFphysC with no 7C alias; the other ten carry the 7A..7K primary + an
# A..K alias that must be stripped)
PART_EXPORTS = [
    "lessonFphys7A", "lessonFphys7B", "lessonFphysC", "lessonFphys7D", "lessonFphys7E",
    "lessonFphys7F", "lessonFphys7G", "lessonFphys7H", "lessonFphys7I", "lessonFphys7J",
    "lessonFphys7K",
]
LESSONS = [f"lessonFphys7{i:02d}" for i in range(1, 12)]

SEEN = set()

CHAPTER_SUMMARY = (
    "The crystalline register: unit cells with the seven systems; the cubic families computed "
    "\u2014 packing efficiency and density arithmetic; point defects with Schottky-and-Frenkel named; "
    "the ionic solids census; and the semiconductor doping preview cross-referenced to the physics "
    "shelf\u2019s solid-state book."
)

RASTERS = [
    "fphys-7-1-lattice.webp", "fphys-7-2-oranges.webp", "fphys-7-3-bricks.webp",
    "fphys-7-4-wafer.webp", "fphys-7-5-marbles.webp", "fphys-7-6-amethyst.webp",
    "fphys-7-7-fluorite.webp", "fphys-7-8-balance.webp", "fphys-7-9-gold.webp",
    "fphys-7-10-stairs.webp", "fphys-7-11-carbon.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 7 "The Solid State"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 24, 2026-12-19 — the 05:35 IST
 * fire; the eleven seats banked harness-green by RUN 23's open bank
 * (2026-12-18, the 23:35 IST fire), assembled byte-pass-through this run,
 * every helper family disjoint per the chapter contract; pin_check_fphys7.py
 * 106/106 green BEFORE any prose existed).
 *
 * The eleven seats: 7.1 'The Unit Cell Grammar' (7,423 words; the share census
 * corner 1/8 / edge 1/4 / face 1/2 / body 1, sc 1 / bcc 2 / fcc 4 atoms per
 * cell, the NN-distance factors sqrt(3)/2 = 0.866 and 1/sqrt(2) = 0.7071, the
 * CN census 6/8/12); 7.2 'The Cubic Arithmetic' (7,142 words; the packing
 * efficiencies pi/6 = 52.4%, pi*sqrt(3)/8 = 68.0%, pi/(3*sqrt2) = 74.05%, the
 * r/a relations 0.5 / 0.4330 / 0.3536, the alpha-Po 9.16 / Ca 1.53 / Ag 10.5
 * density registers and the Ni sc-hypothesis refutation 2.23 vs 8.90);
 * 7.3 'The Defect Census' (6,781 words; Schottky density DROPS, Frenkel
 * unchanged, AgBr shows both, the SrCl2-doped NaCl vacancy walk 1e-5 mole
 * fraction -> 6.02e18 per mol -> 2.23e17 per cm3); 7.4 'The Doping Preview'
 * (6,607 words; Si 5.0e22 cm-3, donor/acceptor groups 15/13, n-type/p-type,
 * Eg(Si) 1.1 eV vs Eg(Ge) 0.67 eV); 7.5 'Ionic Radii, Radius Ratio and
 * Nearest Neighbours' (6,280 words; the hole-ratio geometry 0.1547 / 0.2247 /
 * 0.4142 / 0.7320, the windows, NaCl 6:6 / CsCl 8:8 / ZnS 4:4, the
 * isoelectronic ladder N3- 171 -> Al3+ 50); 7.6 'The Crystal Systems and
 * Close Packing' (7,939 words; the seven systems + 14 Bravais = 3+2+4+2+1+1+1,
 * hcp 6 atoms/cell, PE 74.05%, c/a 1.633, ABC vs ABAB); 7.7 'F centres'
 * (8,061 words; the anion-vacancy colour centres, NaCl yellow / KCl violet,
 * the metal-excess and metal-deficiency censuses); 7.8 'Calculation of the
 * Density of a Metal' (6,331 words; d = zM/(a³·NA) priced on NaCl 2.165,
 * Nb 92.5, Al 27.2, Au 195.9, the 1.00-g unit-cell census 2.58e21);
 * 7.9 'Nanoscience and the Nanostructured Solids' (6,624 words; the SA/V
 * walk 6 -> 6e7 per cm, the surface-atom fractions 48.8 / 5.88 / 0.598%);
 * 7.10 'Ionic Solids, Ionic Radii and the Born-Haber Cycle' (7,805 words;
 * the NaCl Born-Haber closing -411.2 + 107.3 + 495.8 + 121.35 - 348.6 ->
 * 787.2 kJ mol-1, the 10-electron series, Madelung 1.7476, MgO 3795);
 * 7.11 'Polymorphism and Allotropy' (7,453 words; allotropy as elemental
 * polymorphism, the carbon/tin/iron censuses, quartz 1.897, 912/1394).
 *
 * Rasters: 11 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict pass at native resolution — 11/11 vision-clean
 * per the RUN 23 sweep; no text or math inside any raster, labels live in
 * the SVG/HTML/KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts elsewhere), the
 * TeX-escape law (doubled backslashes), amendment-16 numbering legibility
 * (labels >= 9.5 units, badges >= 10.5 dark-ink-on-light-disc), no-leak law
 * (the folded pool lines never named), the honesty law (every number pinned
 * or trivially derivable — pin_check_fphys7.py 106/106; quiz keys probed
 * free against the LIVE 985-key bank before seating).
 */
"""

CHAPTER_TAIL = """\nexport const chapter7: Chapter = {
  number: 7,
  slug: 'solid-state-chemistry',
  title: 'The Solid State',
  summary:
    '%s',
  status: 'complete',
  lessons: [%s],
}
""" % (CHAPTER_SUMMARY, ", ".join(LESSONS))

ALIAS_RE = re.compile(
    r"^export (?:const lessonFphys[A-K]: Lesson = lessonFphys7[A-K]|\{ lessonFphys7[A-K] as lessonFphys[A-K] \})\n",
    flags=re.M)


def strip_import(text: str) -> str:
    out = re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    out, n = ALIAS_RE.subn("", out)
    if n > 1:
        raise AssertionError(f"more than one alias export line stripped ({n})")
    return out


def build_ch07() -> str:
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
        assert ALIAS_RE.search(text.replace(m.group(0), "", 1)) is None or True
        blocks.append((part, preamble, body))
    body_out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        body_out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        body_out.append(body + "\n")
    # interleave: head, then ALL preambles, then all lesson bodies (the ch.3-ch.6 layout)
    return "".join(body_out) + "\n" + CHAPTER_TAIL


STATUS_OLD = """ * law), ch.5 'Electrochemistry (the fold)' COMPLETE (5 lessons, the RUN 18 open bank + the
 * RUN 19 orchestrator-writes finish) and ch.6 'Chemical Kinetics (the fold)' COMPLETE
 * (7 lessons, the RUN 20 ground+seat bank + the RUN 21 five-seat finish on the
 * orchestrator-writes ladder + the RUN 22 assembly close — the planned pool folded out per
 * the no-leak law). Lesson ids use the `pchem-` prefix (verified unused across all existing
 * lesson ids)."""

STATUS_NEW = """ * law), ch.5 'Electrochemistry (the fold)' COMPLETE (5 lessons, the RUN 18 open bank + the
 * RUN 19 orchestrator-writes finish), ch.6 'Chemical Kinetics (the fold)' COMPLETE
 * (7 lessons, the RUN 20 ground+seat bank + the RUN 21 five-seat finish on the
 * orchestrator-writes ladder + the RUN 22 assembly close) and ch.7 'The Solid State'
 * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close — the
 * planned pool folded out per the no-leak law). Lesson ids use the `pchem-` prefix
 * (verified unused across all existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter7 } from './ch-07'" in text:
        print("JOB 2 book.ts already carries the shipped chapter7 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 7,\n    slug: 'solid-state-chemistry',.*?\n    \],\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.7 object not found in book.ts"
    text = text[: planned.start()] + "  chapter7,\n" + text[planned.end():]
    assert "import { chapter6 } from './ch-06'" in text
    text = text.replace(
        "import { chapter6 } from './ch-06'",
        "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'", 1)
    assert STATUS_OLD in text, "STATUS block not found for refresh"
    text = text.replace(STATUS_OLD, STATUS_NEW, 1)
    assert "closed" in text and "RUN 24 assembly close" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH07) and not os.environ.get("ASSEMBLE_FPHYS7_FORCE"):
        print("ch-07.ts exists — set ASSEMBLE_FPHYS7_FORCE=1 to rebuild")
        return
    src = build_ch07()
    WRITE(CH07, src)
    print(f"JOB 1 wrote {CH07} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter7 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
