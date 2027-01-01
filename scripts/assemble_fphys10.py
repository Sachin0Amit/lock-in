#!/usr/bin/env python3
"""assemble_fphys10.py — the CHEMISTRY LANE RUN 28 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 10 'Spectroscopy Foundations'
COMPLETE: builds ch-10.ts from the six wip parts (pin_check_fphys10.py
103/103 green pre-prose; six seats banked this run through the
degraded-gateway ladder — wave 1 landed seat 10.5, the fast-tier dead-agent
retries landed 10.2/10.3/10.4/10.6 and finally 10.1), swaps book.ts's
planned ch.10 object for the shipped chapter10, folds the plannedLessons
block out, and refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-10.ts     (6 lessons + chapter export)
  JOB 2  swap book.ts chapter10 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys10.py
Set ASSEMBLE_FPHYS10_FORCE=1 to rebuild over an existing ch-10.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch10-wip")
CH10 = os.path.join(FPHYS, "ch-10.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-fphys10{i:02d}.ts" for i in range(1, 7)]
LESSONS = [f"lessonFphys10{i:02d}" for i in range(1, 7)]

SEEN = set()

CHAPTER_SUMMARY = (
    "The light-matter ledger for the chemist: the electromagnetic register read by energy "
    "(the sodium walk 589 nm priced end to end); Beer-Lambert\u2019s law computed for the analytical book; "
    "rotational and vibrational tasters with the selection-rule idea told gently (HCl read from both ends); "
    "the electronic register previewed for the quantum-chemistry book\u2019s doorway; the ten-family characterisation census; "
    "and the wave ledger closed on color itself."
)

RASTERS = [
    "fphys-10-1-prism.webp", "fphys-10-2-tubes.webp", "fphys-10-3-spring.webp",
    "fphys-10-4-glow.webp", "fphys-10-5-lab.webp", "fphys-10-6-copper.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 10 "Spectroscopy Foundations"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 28, 2027-01-02 — the 23:35 IST
 * fire, job 594119; six seats banked through the degraded-gateway ladder —
 * wave 1 landed seat 10.5, the sanctioned fast-tier dead-agent retries
 * landed 10.2/10.3/10.4/10.6 and finally 10.1 — assembled byte-pass-through,
 * every helper family disjoint per the chapter contract (K through P);
 * pin_check_fphys10.py 103/103 green BEFORE any prose existed; quiz keys
 * seated FREE vs the live 1,245-key bank).
 *
 * The six seats: 10.1 'The EM Register Read' (c 2.998 × 10⁸ m/s, h 6.626 ×
 * 10⁻³⁴ J s, E = hν and E = hc/λ, the sodium walk 589 nm → 5.09 × 10¹⁴ Hz →
 * 3.37 × 10⁻¹⁹ J = 2.11 eV = 203 kJ mol⁻¹ → ν̄ 1.698 × 10⁴ cm⁻¹, the
 * seven-region ladder radio to gamma, the wavenumber born); 10.2
 * 'Beer-Lambert Computed' (T and %T, A = −log₁₀T, A = εbc, the calibration
 * walk 0.120/75.9 → 0.240/57.5 → 1.20/6.3 on ε 4800 b 1.00, the converter
 * 25.0 %T ↔ 0.602, the window 0.2–0.8, the honest deviations); 10.3
 * 'Rotational and Vibrational Tasters' (the selection-rule idea told
 * gently, E_J = BJ(J+1), the HCl rotational walk μ 0.9801 amu → I
 * 2.646 × 10⁻⁴⁷ kg m² → B 10.58 cm⁻¹ against the quoted 10.59, lines
 * 21.16/42.32 cm⁻¹, the DCl probe 5.44 vs 5.46, the Hooke walk 2990 cm⁻¹ →
 * k 516 N m⁻¹, the D shift 2144 cm⁻¹, the homonuclear law, the band
 * register); 10.4 'The Electronic Preview' (the four transitions priced
 * σ→σ* < 150, n→σ* 150–250, π→π* ethene 165 nm 725 kJ mol⁻¹, n→π* carbonyl
 * 285 nm 420, the conjugation march 165 → 217 → 450 nm as 725 → 551 → 266,
 * the carrot IS the spectrum, the quantum-chemistry doorway); 10.5 'The
 * Characterisation Census' (the CSIR item-11 line verbatim as spine: IR,
 * Raman, NMR, EPR, Mössbauer, UV-vis, NQR, MS, electron spectroscopy,
 * microscopy — each with its witness: g 2.0023, ⁵⁷Fe 14.4 keV, Cl 3:1,
 * Br 1:1); 10.6 'Light and Color: The Wave Ledger' (c = λν and ν̄ = 1/λ
 * formal, the visible register 400–700 nm walked to 298.9 and
 * 170.7 kJ mol⁻¹, sodium both directions, the complement law through
 * Cu²⁺ pale blue and the green leaf, Rayleigh 1/λ⁴, the chapter close).
 *
 * Rasters: 6 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict at native resolution — 6/6 clean after one
 * at-source re-generation of the lab scene; no text or math inside any
 * raster, labels live in the SVG/HTML/KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts
 * elsewhere), the TeX-escape law (doubled backslashes), amendment-16
 * numbering legibility (labels >= 9.5 units, badges >= 10.5
 * dark-ink-on-light-disc), no-leak law (the folded pool lines never named),
 * the honesty law (every number pinned or trivially derivable —
 * pin_check_fphys10.py 103/103; quiz keys probed free against the LIVE
 * 1,245-key bank before seating, all banked-disjoint), the born-ELI5 law
 * (amendments 17+18 — every seat authored in the little-reader voice from
 * the first draft, definition callouts carrying their 'In five-year-old
 * words:' glosses, the Cengage staircase kept).
 */
"""

CHAPTER_TAIL = """\nexport const chapter10: Chapter = {
  number: 10,
  slug: 'spectroscopy-foundations',
  title: 'Spectroscopy Foundations',
  summary:
    '%s',
  status: 'complete',
  lessons: [%s],
}
""" % (CHAPTER_SUMMARY, ", ".join(LESSONS))

IMPORT_RE = re.compile(
    r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
    flags=re.M)


def strip_import(text: str) -> str:
    out, n = IMPORT_RE.subn("", text)
    if n > 1:
        raise AssertionError(f"more than one import line stripped ({n})")
    return out


def build_ch10() -> str:
    preambles = []
    bodies = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export {lesson} not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        assert f"export const {lesson}" not in body.replace(f"export const {lesson}: Lesson", "", 1), \
            f"residual export of {lesson} in {part}"
        for name in re.findall(r"^export const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate exported const {name} in {part}"
            SEEN.add(name)
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        preambles.append(preamble.rstrip() + "\n\n")
        bodies.append(body)
        print(f"  staged {part} -> {lesson} ({len(text)} chars)")
    out = CHAPTER_HEAD + "\n" + "\n".join(preambles) + "\n" + "\n".join(bodies) + "\n" + CHAPTER_TAIL
    return out


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter10 } from './ch-10'" in text:
        print("JOB 2 book.ts already carries the shipped chapter10 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 10,\n    slug: 'spectroscopy-foundations',.*?\n    \],\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.10 object not found in book.ts"
    text = text[: planned.start()] + "  chapter10,\n" + text[planned.end():]
    assert "import { chapter9 } from './ch-09'" in text
    text = text.replace(
        "import { chapter9 } from './ch-09'",
        "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'", 1)
    anchor = (" * and ch.9 'The Gaseous and Surface Registers' COMPLETE (10 lessons, the RUN 26\n"
              " * nine-seat degraded-gateway bank + the RUN 27 orchestrator-direct-write of 9.8 and\n"
              " * same-run assembly close — the planned pool folded out per the no-leak law).")
    assert anchor in text, "STATUS anchor fragment not found"
    new_status = (" * and ch.9 'The Gaseous and Surface Registers' COMPLETE (10 lessons, the RUN 26\n"
                  " * nine-seat degraded-gateway bank + the RUN 27 orchestrator-direct-write of 9.8 and\n"
                  " * same-run assembly close — the planned pool folded out per the no-leak law)\n"
                  " * and ch.10 'Spectroscopy Foundations' COMPLETE (6 lessons, the RUN 28 six-seat\n"
                  " * degraded-gateway ladder + same-run assembly close — the planned pool folded out\n"
                  " * per the no-leak law).")
    text = text.replace(anchor, new_status, 1)
    assert "RUN 28 six-seat" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH10) and not os.environ.get("ASSEMBLE_FPHYS10_FORCE"):
        print("ch-10.ts exists — set ASSEMBLE_FPHYS10_FORCE=1 to rebuild")
        return
    src = build_ch10()
    WRITE(CH10, src)
    print(f"JOB 1 wrote {CH10} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter10 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
