#!/usr/bin/env python3
"""assemble_cellbio1.py — the EXAM-GAP LANE RUN 3 assembler for the LockIn Library.

OPENS + CLOSES CELL-BIOLOGY (the biology shelf's second book, FIRST WRITTEN
CHAPTER of the whole shelf) chapter 1 'The Theory and the Tools' COMPLETE:
builds ch-01.ts from the four wip parts (all engines green: cell101 89/89,
cell102 39/39 via the amendment-5 double-retry seat + the orchestrator-built
engine, cell103 128/128, cell104 183/183), swaps book.ts's planned ch.1
object for the shipped chapter1, and refreshes the STATUS header.

  JOB 1  build src/.../biology/cell-biology/ch-01.ts (four lessons + chapter export)
  JOB 2  swap book.ts chapter1 + refresh STATUS comment

THE PLANNING-LEAK NOTE: the book plan's ch.1 plannedLessons carried a fifth
line, 'Unit 3: Cellular Energetics' — an AP-framework leak outside the
chapter's own summary scope (energetics is priced in ch.5 'The Energy
Organelles' + chemistry's biochemistry book). The swap REPLACES the whole
planned object, so the leak line is dropped at close time; the HSS-lane
precedent (record, don't silently trim) is honored by this docstring, the
WORKLOG entry and the pointer history.

Run:  cd /home/z/my-project && python3 scripts/assemble_cellbio1.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/biology/cell-biology")
WIP = os.path.join(ROOT, "docs/research/cellbio-ch01-wip")
CH01 = os.path.join(BOOK_DIR, "ch-01.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-cell101.ts", "part-cell102.ts", "part-cell103.ts", "part-cell104.ts"]
LESSONS = ["lessonCell101", "lessonCell102", "lessonCell103", "lessonCell104"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The cell doctrine and its evidence: Hooke\u2019s cork, Leeuwenhoek\u2019s animalcules, "
    "Schleiden and Schwann\u2019s generalisation and Virchow\u2019s omnis cellula e cellula; why the "
    "theory needed the microscope \u2014 resolution against magnification as the two separate "
    "limits; the light microscope\u2019s craft and its staining register; the electron microscope\u2019s "
    "two kinds (transmission for ultrastructure, scanning for surfaces); and cell fractionation "
    "\u2014 how the centrifuge assigns each organelle its own layer and each layer its own job."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 1 "The Theory and the Tools" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 3, 2026-11-30 — the ALL-SUBJECTS
 * rotation slot 2: biology, the shelf's FIRST written lessons; the whole
 * chapter as a four-seat swarm, one lesson per seat).
 *
 * The four seats: 1.1 'The Doctrine's Arc' (cell101 — 89/89, 9,630 words,
 * 4 body + 3 solution figures; Hooke's exact arithmetic chain 60 -> 1080
 * -> 1,166,400 -> 1,259,712,000, Leeuwenhoek's ~275x single lenses, the
 * Schleiden/Schwann/Remak/Virchow arc with the priority honesty, the
 * Redi-Spallanzani-Pasteur ladder); 1.2 'Resolution against Magnification'
 * (cell102 — 39/39 via the amendment-5 double-retry seat + the
 * orchestrator-built engine, 6,214 words, 4 + 3 figures; Rayleigh 239.6 vs
 * Abbe 196.4 nm at green 550 nm / NA 1.4, violet 174.3, the 700-1400x
 * useful band, the Gram 1884 / Zernike 1953 / GFP 2008 / super-res 2014
 * register); 1.3 'The Two Electron Microscopes' (cell103 — 128/128, 9,567
 * words, 4 + 4 figures; the 3.70/2.51/1.96 pm ladder, the 50-100 nm
 * sections, the 1.118e-5-free TEM/SEM/cryo-EM craft, the 2017 Nobel
 * register); 1.4 "The Centrifuge's Layers" (cell104 — 183/183, 10,156
 * words, 5 + 4 figures; the 1,000/20,000/80,000 g Campbell ladder, RCF =
 * 1.118e-5 x r x RPM^2 with the 20,124 g instance and the quadruple law,
 * the 7-row marker table, the 8x/40% enrichment arithmetic, the
 * Claude-de Duve-Palade 1974 Nobel story).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch01-wip/pin_check_cell101.py
 * (86/86 GREEN) pins every number the chapter prints. Engine law held:
 * verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (cell1A..cell1D); the shipped lesson
 * objects are byte-pass-through from the parts.
 *
 * THE PLANNING-LEAK NOTE: the book plan's ch.1 plannedLessons carried a
 * fifth line, 'Unit 3: Cellular Energetics' — an AP-framework leak outside
 * this chapter's summary scope (energetics is priced in ch.5 'The Energy
 * Organelles' and the chemistry shelf's biochemistry book). The swap
 * dropped the leak at close time (the HSS-lane record-don't-trim precedent
 * honored here, in this comment, WORKLOG and the pointer history).
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'theory-and-tools',
  title: 'The Theory and the Tools',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonCell101, lessonCell102, lessonCell103, lessonCell104],
}
""" % SUMMARY


def build_ch01() -> str:
    blocks = []
    for idx, (part, lesson) in enumerate(zip(PARTS, LESSONS)):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate helper names across parts
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import
    if "import { chapter1 } from './ch-01'" not in book:
        book = book.replace(
            "const chapters: Chapter[] = [",
            "import { chapter1 } from './ch-01'\n\nconst chapters: Chapter[] = [",
            1,
        )
    # 2) replace the inline planned ch.1 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 1,\n    slug: 'theory-and-tools',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the PLANNED block -> the OPENED block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 3, 2026-11-30) — ch.1 'The\n"
        " * Theory and the Tools' COMPLETE (4 written lessons — the biology\n"
        " * shelf's FIRST written lessons); chapters 2-9 planned (41 planned\n"
        " * lessons). Lesson ids use the `cell-` prefix (verified unused across\n"
        " * all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: PLANNED \(Biology full-shelf planning pass, 2026-11-16\) — 9 chapters /\n \* 45 planned lessons, zero written\. Lesson ids will use the `cell-` prefix\n \* \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    ch01 = build_ch01()
    assert "export const chapter1: Chapter" in ch01
    assert ch01.count("kind: 'quiz'") == 4, ch01.count("kind: 'quiz'")
    assert ch01.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch01.count("*/") >= 2
    WRITE(CH01, ch01)
    print(f"[JOB 1] wrote {CH01} ({len(ch01):,} bytes, {ch01.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter1 imported, ch.1 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter1 } from './ch-01'" in book
    print(f"[census] chapter1 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    print(f"[census] the leaked 'Unit 3: Cellular Energetics' line gone: {'Unit 3: Cellular Energetics' not in book}")


if __name__ == "__main__":
    main()
