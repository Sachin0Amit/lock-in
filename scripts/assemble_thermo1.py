#!/usr/bin/env python3
"""assemble_thermo1.py — the EXAM-GAP LANE RUN 7 assembler for the LockIn Library.

CLOSES THERMODYNAMICS (engineering shelf) chapter 1 'The Energy Worldview'
COMPLETE: builds ch-01.ts from the three wip parts (all engines green:
therm1A 54/54, therm1B 53/53, therm1C 49/49; pin_check_thermo1.py 123/123
GREEN pre-prose), swaps book.ts's planned ch.1 object for the shipped
chapter1, and flips the book STATUS planned -> in-progress.

  JOB 1  build src/.../engineering/thermodynamics/ch-01.ts  (three lessons + chapter export)
  JOB 2  swap book.ts chapter1 + flip STATUS planned -> in-progress
  JOB 3  asserts: the plannedLessons lines GONE from book.ts; the DLD slate
         11-hex census byte-honest in the shipped file; no lone backslash
         escapes; U+2212 present

Run:  cd /home/z/my-project && python3 scripts/assemble_thermo1.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOKDIR = os.path.join(ROOT, "src/data/library/books/engineering/thermodynamics")
WIP = os.path.join(ROOT, "docs/research/thermodynamics-ch01-wip")
CH01 = os.path.join(BOOKDIR, "ch-01.ts")
BOOK = os.path.join(BOOKDIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-therm1A.ts", "part-therm1B.ts", "part-therm1C.ts"]
LESSONS = ["lessonTherm1A", "lessonTherm1B", "lessonTherm1C"]

SEEN: set = set()
SLATE = {
    "#1e293b", "#334155", "#64748b", "#94a3b8", "#e2e8f0", "#059669",
    "#2563eb", "#7c3aed", "#d97706", "#dc2626", "#ffffff",
}


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The engineer\u2019s first energy vocabulary in three lessons: systems and their "
    "boundaries (closed, open, isolated, with the pressure-unit census and the "
    "barometer\u2019s 760 mm), the zeroth law and temperature (the thermometer\u2019s licence, "
    "the four scales with the \u221240 crossover, the 2019-SI Boltzmann kelvin, the "
    "expansion laws and water\u2019s 4 \u00b0C anomaly), and processes and cycles (the four "
    "families read off the P-v diagram, the 400-versus-527.8 kPa double compression, "
    "boundary work as the area under the path with the 1 kPa\u00b7m\u00b3 = 1 kJ bridge, the "
    "triangle cycle\u2019s +0.5 kJ read twice, and the polytropic dial 450 \u2192 625.68 \u2192 "
    "698.33 kPa). Official ground: the GATE 2026 ME Section 3 Thermodynamics line and "
    "the NCEES FE Mechanical specs item 11, both transcribed verbatim this fire."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 1 "The Energy Worldview" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 7, the owner's internet-research gap
 * directive, the ALL-SUBJECTS rotation slot 7: engineering/thermodynamics —
 * the book's FIRST written chapter; authored orchestrator-solo after the
 * gateway's empty-response wall killed both seat launches, the run-5/6
 * precedent).
 *
 * The three seats: 1.1 'Systems, Boundaries, Properties' (therm1A — 54/54,
 * the system taxonomy, the state postulate, the continuum census 2.69e7
 * molecules per cubic micrometre, the gauge/absolute bridge 351.325 kPa,
 * the barometer 760 mm, key [0,2,4,1,3]); 1.2 'The Zeroth Law and
 * Temperature' (therm1B — 53/53, the transitivity licence, the four-scale
 * ladder with the -40 crossover, the 2019-SI kelvin via k = 1.380649e-23
 * J/K exact, the expansion laws 2.30 mm and 9.60 mm, water's 4 C anomaly,
 * key [3,4,0,1,2]); 1.3 'Processes and Cycles' (therm1C — 49/49, the four
 * process families, the 400-vs-527.8 kPa double compression, boundary
 * work as the area with the 1 kPa*m^3 = 1 kJ bridge, the triangle cycle's
 * +0.5 kJ read twice, the polytropic dial 450/625.68/698.33, key
 * [4,3,2,0,1]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py
 * (123/123 GREEN, run BEFORE any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 (gate2026.iitg.ac.in, ME_2026_Syllabus.pdf,
 * the Thermodynamics line transcribed verbatim) and the NCEES FE Mechanical
 * CBT specs (ncees.org, FE-Mechanical-CBT-specs.pdf, item 11 'Thermodynamics',
 * 10-15 questions, topics A-K). The assembler keeps each seat's prefixed
 * helpers (therm1A..therm1C) and its own palette consts (c1A..c1C — the DLD
 * slate census, byte-honest); the shipped lesson objects are byte-pass-through
 * from the parts. STUDY-NEVER-REPRODUCE: every roster, figure, Illustration,
 * quiz item and exercise below is OUR OWN.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'the-energy-worldview',
  title: 'The Energy Worldview',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonTherm1A, lessonTherm1B, lessonTherm1C],
  plannedLessons: [],
}
""" % SUMMARY


def build_ch01() -> str:
    parts_out = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate top-level consts across seats
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        parts_out.append((preamble.rstrip() + "\n\n", body + "\n"))
    out = [CHAPTER_HEAD]
    for pre, _ in parts_out:
        out.append(pre)
    for _, body in parts_out:
        out.append(body)
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import
    if "import { chapter1 } from './ch-01'" not in book:
        book = book.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # 2) replace the inline planned ch.1 object with the shipped chapter (idempotent)
    m = re.search(r"  \{\n    number: 1,\n    slug: 'the-energy-worldview',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    assert "  chapter1,\n" in book, "chapter1 slot missing from book.ts"
    assert "plannedLessons: [\n      'Systems, Boundaries, Properties'" not in book, "plannedLessons line survived the swap"
    # 3) refresh STATUS header + flip the book-level status
    book = book.replace(
        " * STATUS: PLANNED (Engineering full-shelf planning pass, 2026-11-16) — 11 chapters /\n"
        " * 57 planned lessons, zero written. Lesson ids will use the `therm-` prefix\n"
        " * (verified unused across all existing lesson ids).",
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 7, 2026-12-10) — ch.1 'The Energy\n"
        " * Worldview' COMPLETE (3/3 lessons, the ALL-SUBJECTS rotation slot 7, the\n"
        " * book's first written chapter). Chapters 2-11 planned. Lesson ids use the\n"
        " * `therm-` prefix (verified unused across all existing lesson ids).",
    )
    book = book.replace("  status: 'planned',\n  accent: ['#dc2626', '#7f1d1d'],", "  status: 'in-progress',\n  accent: ['#dc2626', '#7f1d1d'],")
    assert "STATUS: IN-PROGRESS (exam-gap lane RUN 7" in book, "status header refresh failed"
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch01()
    # palette census assertion on the shipped bytes
    hexes = {h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", ch)}
    strays = hexes - SLATE
    assert not strays, f"non-slate hexes in the assembled chapter: {strays}"
    # escape law assertion: no lone backslash-letter outside latex: fields (\uXXXX escapes are valid)
    for i, line in enumerate(ch.split("\n")):
        if "latex: '" in line or line.strip().startswith("//") or line.strip().startswith("*"):
            continue
        scrubbed = re.sub(r"\\u[0-9a-fA-F]{4}", "", line)  # valid unicode escapes pass
        for m in re.finditer(r"\\[a-zA-Z]", scrubbed):
            pos = m.start()
            if pos > 0 and scrubbed[pos - 1] == "\\":
                continue  # already double
            raise AssertionError(f"lone backslash escape in ch-01.ts line {i + 1}: {line.strip()[:100]}")
    assert "\u2212" in ch, "U+2212 minus missing from the assembled chapter"
    WRITE(CH01, ch)
    print(f"ch-01.ts written: {len(ch)} chars, {len(PARTS)} lessons, slate census honest")
    swap_book()
    print("book.ts swapped: ch.1 -> complete, STATUS -> IN-PROGRESS, plannedLessons lines gone")


if __name__ == "__main__":
    main()
