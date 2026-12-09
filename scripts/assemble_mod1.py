#!/usr/bin/env python3
"""assemble_mod1.py — the EXAM-GAP LANE RUN 8 assembler for the LockIn Library.

CLOSES MODERN PHYSICS (physics shelf) chapter 1 'The Quantum Crisis'
COMPLETE: builds ch-01.ts from the four wip parts (all engines green:
mod1A 60/60, mod1B 60/60, mod1C 64/64, mod1D 60/60; pin_check_mod1.py
151/151 GREEN pre-prose), swaps book.ts's planned ch.1 object for the
shipped chapter1, and flips the book STATUS planned -> in-progress.

  JOB 1  build src/.../physics/modern-physics/ch-01.ts  (four lessons + chapter export)
  JOB 2  swap book.ts chapter1 + flip STATUS planned -> in-progress
  JOB 3  asserts: the plannedLessons lines GONE from book.ts; the DLD slate
         11-hex census byte-honest in the shipped file; no lone backslash
         escapes; U+2212 present

Rotation note: slot 8 (cs/DBMS ch.1) SKIPPED on collision (cs lane closed
DBMS ch.1 in CS RUN 43, points at ch.2); this closes slot 9
(physics/modern-physics ch.1).

Run:  cd /home/z/my-project && python3 scripts/assemble_mod1.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOKDIR = os.path.join(ROOT, "src/data/library/books/physics/modern-physics")
WIP = os.path.join(ROOT, "docs/research/mod-ch01-wip")
CH01 = os.path.join(BOOKDIR, "ch-01.ts")
BOOK = os.path.join(BOOKDIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-mod1A.ts", "part-mod1B.ts", "part-mod1C.ts", "part-mod1D.ts"]
LESSONS = ["lessonMod1A", "lessonMod1B", "lessonMod1C", "lessonMod1D"]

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
    "The classical failure register in four lessons: the two clouds of 1900 and the "
    "ultraviolet catastrophe told from the Rayleigh-Jeans side (mode census 8πν²/c³, "
    "kT per mode, the divergence made numeric at 6.4392 and 51.5135 J/m³); Planck\u2019s "
    "postulate and the geometric-series average (E = nhν, ⟨E⟩ = hν/(e^{hν/kT}−1), the "
    "two limits verified at 99.500833 and e⁻²⁰); the harvested radiation laws (σ = "
    "2π⁵k⁴/15h³c² = 5.670374419×10⁻⁸ derived, b = 2.897771955×10⁻³ m·K from the "
    "4.9651 bisection, the 882.6-vs-501.5 nm two-peak census, Earth\u2019s 254.031 K "
    "ledger); and the curves read (the T⁵ peak against the T⁴ area, the wall\u2019s "
    "8.77×10⁶ suppression at x = 15.986410, the tail\u2019s 0.92200, the universal "
    "summit coordinate from Sirius to the CMB). Official ground this fire: the IPhO "
    "official syllabus and AP Physics 2 (both logged in SOURCE_LOG.md), plus the "
    "2019-SI exact constants."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Modern Physics — chapter 1 "The Quantum Crisis" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 8, the owner's internet-research gap
 * directive, the ALL-SUBJECTS rotation slot 9: physics/modern-physics —
 * the book's FIRST written chapter; rotation slot 8 (cs/DBMS ch.1) was
 * SKIPPED on the STATE-time collision check and rejoins next cycle;
 * authored orchestrator-solo after the gateway's empty-response wall
 * killed the 4-seat launch, the run-5/6/7 precedent).
 *
 * The four seats: 1.1 'The Classical Failure' (mod1A — 60/60, the cavity
 * radiator, the mode census 3.358e5 at 6e14 Hz, the truncated divergence
 * 6.4392/51.5135 J/m^3, the far-IR rejection, key [0,1,4,2,3]); 1.2
 * 'Planck's Postulate' (mod1B — 60/60, the ladder E = nh nu, the
 * geometric-series average, the two limits, Planck's 1900 constants
 * 1.148%/2.510% below modern, key [1,2,0,3,4]); 1.3 'The Radiation Laws'
 * (mod1C — 64/64, sigma derived from the Bose integral, the 4.9651
 * bisection, the two-peak census 882.6 vs 501.5 nm, Earth's 254.031 K,
 * key [2,3,1,0,4]); 1.4 'The Curves Read' (mod1D — 60/60, the isotherm
 * family, the wall 15.986410/8.77e6, the tail 0.92200, the T^5-vs-T^4
 * reconciliation, the universal summit, key [1,4,3,0,2]).
 *
 * THE PIN REGISTER: docs/research/mod-ch01-wip/pin_check_mod1.py
 * (151/151 GREEN, run BEFORE any prose). Official ground this fire:
 * the IPhO official syllabus (ipho-new.org) and AP Physics 2 (College
 * Board — added researched this fire), the NEW-DISCIPLINE flagship
 * verification, plus the 2019-SI exact constants (h, k, c, e). The
 * assembler keeps each seat's prefixed helpers (mod1A..mod1D) and its
 * own palette consts (c1A..c1D — the DLD slate census, byte-honest);
 * the shipped lesson objects are byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'the-quantum-crisis',
  title: 'The Quantum Crisis',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonMod1A, lessonMod1B, lessonMod1C, lessonMod1D],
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
    m = re.search(r"  \{\n    number: 1,\n    slug: 'the-quantum-crisis',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    assert "  chapter1,\n" in book, "chapter1 slot missing from book.ts"
    assert "'The Classical Failure'" not in book, "plannedLessons line survived the swap"
    # 3) refresh STATUS header + flip the book-level status
    book = book.replace(
        " * STATUS: PLANNED (Physics full-shelf planning pass, 2026-11-16) — 8 chapters /\n"
        " * 42 planned lessons, zero written. Lesson ids will use the `mod-` prefix\n"
        " * (verified unused across all existing lesson ids).",
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 8, 2026-12-10) — ch.1 'The Quantum\n"
        " * Crisis' COMPLETE (4/4 lessons, the ALL-SUBJECTS rotation slot 9; slot 8\n"
        " * skipped on the cs-lane collision). Chapters 2-8 planned. Lesson ids use\n"
        " * the `mod-` prefix (verified unused across all existing lesson ids).",
    )
    book = book.replace("  status: 'planned',\n  accent: ['#fb7185', '#881337'],", "  status: 'in-progress',\n  accent: ['#fb7185', '#881337'],")
    assert "STATUS: IN-PROGRESS (exam-gap lane RUN 8" in book, "status header refresh failed"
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
