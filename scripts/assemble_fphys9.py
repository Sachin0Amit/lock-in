#!/usr/bin/env python3
"""assemble_fphys9.py — the CHEMISTRY LANE RUN 27 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 9 'The Gaseous and Surface Registers'
COMPLETE: builds ch-09.ts from the ten wip parts (pin_check_fphys9.py 92/92;
nine seats banked by RUN 26, seat 9.8 direct-written this run on its banked
spec after four empty gateway deaths), swaps book.ts's planned ch.9 object
for the shipped chapter9, folds the plannedLessons block out, and refreshes
the STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-09.ts     (10 lessons + chapter export)
  JOB 2  swap book.ts chapter9 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys9.py
Set ASSEMBLE_FPHYS9_FORCE=1 to rebuild over an existing ch-09.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch09-wip")
CH09 = os.path.join(FPHYS, "ch-09.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-fphys9{i:02d}.ts" for i in range(1, 11)]
LESSONS = [f"lessonFphys9{i:02d}" for i in range(1, 11)]

SEEN = set()

CHAPTER_SUMMARY = (
    "The real-gas story — van der Waals\u2019 corrections with the critical register (the physics shelf\u2019s heat book cross-referenced for the pure side); "
    "and surface chemistry — adsorption with the Freundlich-and-Langmuir crafts, colloids classified with the coagulation register, catalysis\u2019s heterogeneous surface told."
)

RASTERS = [
    "fphys-9-1-fog.webp", "fphys-9-2-charcoal.webp", "fphys-9-3-milk.webp",
    "fphys-9-4-splash.webp", "fphys-9-5-sponge.webp", "fphys-9-6-soap.webp",
    "fphys-9-7-dew.webp", "fphys-9-8-raindrops.webp", "fphys-9-9-haber.webp",
    "fphys-9-10-crowd.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 9 "The Gaseous and Surface Registers"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 27, 2027-01-01 — the 05:35 IST
 * fire, job 593297; nine seats banked harness-green by RUN 26's degraded-
 * gateway ladder (2026-12-31), seat 9.8 DIRECT-WRITTEN by the orchestrator
 * this run on its banked spec after four empty gateway deaths — the
 * orchestrator-direct-write law binds; assembled byte-pass-through, every
 * helper family disjoint per the chapter contract; pin_check_fphys9.py
 * 92/92 green BEFORE any prose existed).
 *
 * The ten seats: 9.1 'Real Gases Again' (the van der Waals inventory, the
 * CO2 walk P_vdw 11.83 vs P_ideal 12.47 bar with Z 0.949, the Boyle
 * temperature 1,027 K, the critical-constant register CO2 304.1 K / 73.9
 * bar from Pc a/(27b²) and Tc 8a/(27Rb)); 9.2 'Adsorption Crafts' (the
 * adsorbate-on-adsorbent census, exothermic dH_ads < 0, the physisorption
 * 20-40 kJ/mol and chemisorption 80-240 kJ/mol bands, the vacuum/gas-mask/
 * chromatography/desiccant applications); 9.3 'The Colloid Census'
 * (lyophilic vs lyophobic, multimolecular/macromolecular/associated,
 * Tyndall, Brownian, electrophoresis, dialysis, Hardy-Schulze
 * Na+ < Ca2+ < Al3+ on a negative sol); 9.4 'The Kinetic Theory and the
 * Molecular Speeds' (u_rms/u_av/u_mp = 1 : 1.128 : 1.224, O2 483.5 m/s at
 * 300 K, H2 1,934 m/s, the H2/O2 ratio 4.00, the sqrt-2 climb to 683.9);
 * 9.5 'Physisorption against Chemisorption: The Isotherm Crafts'
 * (Freundlich x/m = k·p^(1/n) walked k 0.5 n 2: 1.000 at 4 kPa, 1.500 at
 * 9 kPa; Langmuir K 0.5: 0.3333 at 1 kPa saturating to 0.9091 at 20);
 * 9.6 'Emulsions, Surfactants and Micelles' (o/w milk vs w/o butter, soap
 * C17H35COO-Na+ two-faced, micelles above the CMC, cleansing =
 * emulsification); 9.7 'Intermolecular Forces and the Liquid State' (the
 * four-tug ladder, the bp register H2O 373 vs H2S 213, HF 293 vs HCl 188,
 * NH3 240 vs PH3 186, the held-but-sliding truce); 9.8 'Vapour Pressure,
 * Surface Tension and Viscosity of Liquids' (the dynamic-equilibrium
 * escape meter at 2.33e3 Pa, the boiling ceiling law, gamma 7.28e-2 N/m,
 * the capillary walk 29.7 -> 59.4 mm under h = 2*gamma*cos(theta)/(rho*g*r),
 * Poiseuille flow ∝ r⁴, 1 Pa·s = 10 poise); 9.9 'Surfaces and Interfaces'
 * (heterogeneous catalysis via adsorption, the Haber Fe + K2O/Al2O3, the
 * contact V2O5, the Ostwald Pt, the CO poison census); 9.10 'Maxwell's
 * Distribution of Speeds' (the speed bell peaking at u_mp, rms > av > mp,
 * the tail ~ e^(-4.5) ≈ 1.11%, higher T broadens, heavier sits lower-left).
 *
 * Rasters: 10 AI-generated scenes (instrument (b) of the three-instrument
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
 * pin_check_fphys9.py 92/92; quiz keys probed free against the LIVE
 * 1,212-key bank before seating, all banked-disjoint), the born-ELI5 law
 * (amendments 17+18 — every seat authored in the little-reader voice from
 * the first draft, definition callouts carrying their 'In five-year-old
 * words:' glosses, the Cengage staircase kept).
 */
"""

CHAPTER_TAIL = """\nexport const chapter9: Chapter = {
  number: 9,
  slug: 'gaseous-and-surface',
  title: 'The Gaseous and Surface Registers',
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


def build_ch09() -> str:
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
    if "import { chapter9 } from './ch-09'" in text:
        print("JOB 2 book.ts already carries the shipped chapter9 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 9,\n    slug: 'gaseous-and-surface',.*?\n    \],\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.9 object not found in book.ts"
    text = text[: planned.start()] + "  chapter9,\n" + text[planned.end():]
    assert "import { chapter8 } from './ch-08'" in text
    text = text.replace(
        "import { chapter8 } from './ch-08'",
        "import { chapter8 } from './ch-08'\nimport { chapter9 } from './ch-09'", 1)
    anchor = (" * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close) and\n"
              " * ch.8 'Solutions and Colligative Properties' COMPLETE (4 lessons, the RUN 25 four-seat\n"
              " * bank + the same-run assembly close — the planned pool folded out per the no-leak law).")
    assert anchor in text, "STATUS anchor fragment not found"
    new_status = (" * COMPLETE (11 lessons, the RUN 23 eleven-seat bank + the RUN 24 assembly close), ch.8\n"
                  " * 'Solutions and Colligative Properties' COMPLETE (4 lessons, the RUN 25 four-seat\n"
                  " * bank + the same-run assembly close — the planned pool folded out per the no-leak law)\n"
                  " * and ch.9 'The Gaseous and Surface Registers' COMPLETE (10 lessons, the RUN 26\n"
                  " * nine-seat degraded-gateway bank + the RUN 27 orchestrator-direct-write of 9.8 and\n"
                  " * same-run assembly close — the planned pool folded out per the no-leak law).")
    text = text.replace(anchor, new_status, 1)
    assert "RUN 27 orchestrator-direct-write" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH09) and not os.environ.get("ASSEMBLE_FPHYS9_FORCE"):
        print("ch-09.ts exists — set ASSEMBLE_FPHYS9_FORCE=1 to rebuild")
        return
    src = build_ch09()
    WRITE(CH09, src)
    print(f"JOB 1 wrote {CH09} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter9 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
