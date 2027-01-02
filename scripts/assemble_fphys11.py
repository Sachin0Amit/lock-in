#!/usr/bin/env python3
"""assemble_fphys11.py — the CHEMISTRY LANE RUN 30 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 11 'Photochemistry and the Photophysical
Register' COMPLETE: builds ch-11.ts from the five wip parts (pin_check_fphys11.py
74/74 green pre-prose; the RUN 30 wave landed seat 11.2 first, the sanctioned
fast-tier dead-agent retries landed 11.1 and 11.4, and the orchestrator
DIRECT-WRITE fallback authored 11.3 and 11.5 after four empty deaths each),
swaps book.ts's planned ch.11 object for the shipped chapter11, folds the
plannedLessons block out, and refreshes the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-11.ts     (5 lessons + chapter export)
  JOB 2  swap book.ts chapter11 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys11.py
Set ASSEMBLE_FPHYS11_FORCE=1 to rebuild over an existing ch-11.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch11-wip")
CH11 = os.path.join(FPHYS, "ch-11.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-fphys11{i:02d}.ts" for i in range(1, 6)]
LESSONS = [f"lessonFphys11{i:02d}" for i in range(1, 6)]

SEEN = set()

CHAPTER_SUMMARY = (
    "The light-driven register closed whole: the Grotthuss-Draper and Stark-Einstein laws with the "
    "photon priced per mole; quantum yield as the efficiency ledger from the lossy 0.4 to the 10\u2076 chain; "
    "the Jablonski diagram read with every clock from the 10\u207b\u00b9\u2075 s climb to the 10\u207b\u00b9 s afterglow; "
    "the atmospheric Chapman shield previewed for the environmental book; and the photochemistry of "
    "vision — one 498 nm photon, one 200 fs snap, one sight."
)

RASTERS = [
    "fphys-11-1-flask.webp", "fphys-11-2-counter.webp", "fphys-11-3-glowstairs.webp",
    "fphys-11-4-sky.webp", "fphys-11-5-eye.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 11 "Photochemistry and the Photophysical Register"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 30, 2027-01-02 — the 05:35 IST
 * fire, job 594812; five seats banked through the degraded-gateway ladder —
 * wave 1 landed seat 11.2, the sanctioned fast-tier dead-agent retries landed
 * 11.1 and 11.4, and the orchestrator DIRECT-WRITE fallback authored 11.3 and
 * 11.5 after four empty deaths each — assembled byte-pass-through, every
 * helper family disjoint per the chapter contract (Q through U);
 * pin_check_fphys11.py 74/74 green BEFORE any prose existed; quiz keys
 * seated FREE vs the live 1,270-key bank).
 *
 * The five seats: 11.1 'The Two Laws' (the Grotthuss-Draper principle 1817/
 * 1842 and the Stark-Einstein law 1908-1913, the photon price ladder 598 /
 * 478.7 / 399.2 / 265.8 / 170.7 kJ mol⁻¹ at 200/250/300/450/700 nm, the
 * einstein at 300 nm 399.2, the kT coin 2.49 and the 160× sunburn ratio,
 * the absorbed-fraction honesty I_abs = I₀(1 − 10⁻ᴬ)); 11.2 'Quantum Yield'
 * (Φ = molecules reacted ÷ photons absorbed, walk-a 1.0 × 10⁻⁴ ÷ 2.5 ×
 * 10⁻⁵ = 4.0, walk-c 0.012 ÷ 0.030 = 0.4, the H₂ + Cl₂ chain up to 10⁶ HCl
 * per blue quantum, the Beer tie-in A 0.301 → T 0.50 halving 2.0 × 10¹⁶ to
 * 1.0 × 10¹⁶ photons s⁻¹, the fluorescence census 0.13/0.60/0.94/0.95);
 * 11.3 'Jablonski Read' (S₀/S₁/T₁, absorption 10⁻¹⁵ s, vibrational
 * relaxation 10⁻¹⁴–10⁻¹¹ s, fluorescence canon 10⁻⁸ s, ISC 10⁻⁸–10⁻³ s,
 * phosphorescence 10⁻⁴–10⁻¹ s, the triplet's 10⁴× patience, the 10⁷
 * decay-count walk, Kasha's rule, the Na 589 nm → 203 kJ mol⁻¹ anchor);
 * 11.4 'The Atmospheric Preview' (the Chapman cycle 1930 in four steps, the
 * 242 nm O₂ photolysis gate priced 494.4 kJ mol⁻¹ against the ~498 O=O
 * bond, the O₃ band 240-310 nm, the shield 200-310 nm drinking 97-99% of
 * 200-315 nm, UV-C/B/A 100-280/280-315/315-400 nm, the 220 DU hole
 * threshold, the 300-vs-600 nm 2.0× walk — framed as the environmental
 * book's preview); 11.5 'Vision' (rhodopsin λmax 498 nm per Nathans 1990,
 * the 3.99 × 10⁻¹⁹ J = 240.2 kJ mol⁻¹ visual photon, the 11-cis → all-trans
 * snap in ~200 fs per Schoenlein 1991, the 50,000× speed victory over the
 * 10⁻⁸ s fluorescence canon, the Hecht-Schlaer-Pirenne 5-14 rod threshold,
 * the L/M/S cone census 560/530/420 nm).
 *
 * Rasters: 5 AI-generated scenes (instrument (b) of the three-instrument
 * law) under /figures/physical-chemistry/, all through the NO-WATERMARK
 * GATE (z-ai vision strict at native resolution; no text or math inside
 * any raster, labels live in the SVG/HTML/KaTeX beside each image).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (carets only inside KaTeX spans, Unicode superscripts
 * elsewhere), amendment-16 numbering legibility (labels >= 9.5 units,
 * badges >= 10.5 dark-ink-on-light-disc), no-leak law (the folded pool
 * lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys11.py 74/74; quiz keys probed free against
 * the LIVE 1,270-key bank before seating, all banked-disjoint), the
 * born-ELI5 law (amendments 17+18 — every seat authored in the
 * little-reader voice from the first draft, definition callouts carrying
 * their 'In five-year-old words:' glosses, the Cengage staircase kept).
 */
"""

CHAPTER_TAIL = """\nexport const chapter11: Chapter = {
  number: 11,
  slug: 'photochemistry-taster',
  title: 'Photochemistry and the Photophysical Register',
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


def build_ch11() -> str:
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
    if "import { chapter11 } from './ch-11'" in text:
        print("JOB 2 book.ts already carries the shipped chapter11 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 11,\n    slug: 'photochemistry-taster',.*?\n    \],\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.11 object not found in book.ts"
    text = text[: planned.start()] + "  chapter11,\n" + text[planned.end():]
    assert "import { chapter10 } from './ch-10'" in text
    text = text.replace(
        "import { chapter10 } from './ch-10'",
        "import { chapter10 } from './ch-10'\nimport { chapter11 } from './ch-11'", 1)
    anchor = (" * and ch.10 'Spectroscopy Foundations' COMPLETE (6 lessons, the RUN 28 six-seat\n"
              " * degraded-gateway ladder + same-run assembly close — the planned pool folded out\n"
              " * per the no-leak law).")
    assert anchor in text, "STATUS anchor fragment not found"
    new_status = (" * and ch.10 'Spectroscopy Foundations' COMPLETE (6 lessons, the RUN 28 six-seat\n"
                  " * degraded-gateway ladder + same-run assembly close — the planned pool folded out\n"
                  " * per the no-leak law)\n"
                  " * and ch.11 'Photochemistry and the Photophysical Register' COMPLETE (5 lessons,\n"
                  " * the RUN 30 five-seat degraded-gateway ladder incl. two orchestrator\n"
                  " * direct-writes + same-run assembly close — the planned pool folded out per\n"
                  " * the no-leak law).")
    text = text.replace(anchor, new_status, 1)
    assert "RUN 30 five-seat" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH11) and not os.environ.get("ASSEMBLE_FPHYS11_FORCE"):
        print("ch-11.ts exists — set ASSEMBLE_FPHYS11_FORCE=1 to rebuild")
        return
    src = build_ch11()
    WRITE(CH11, src)
    print(f"JOB 1 wrote {CH11} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter11 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
