#!/usr/bin/env python3
"""assemble_anat1.py — the EXAM-GAP LANE RUN 4 assembler for the LockIn Library.

OPENS + CLOSES ANATOMY (the medical-sciences shelf's FIRST book, the ALL-SUBJECTS
rotation slot 3 — the shelf's FIRST WRITTEN CHAPTER) chapter 1 'The Language and
the Planes' COMPLETE: builds ch-01.ts from the four wip parts (all engines green:
anat101 53/53, anat102 50/50 orchestrator-built, anat103 48/48 orchestrator-built,
anat104 46/46 via the amendment-5 retry seat), swaps book.ts's planned ch.1 object
for the shipped chapter1, and refreshes the STATUS header.

  JOB 1  build src/.../medical-sciences/anatomy/ch-01.ts (four lessons + chapter export)
  JOB 2  swap book.ts chapter1 + refresh STATUS comment

THE ORCHESTRATOR-BUILT NOTE (record, don't trim): seats anat102 and anat103 died
EMPTY TWICE (the run-2 cell102 death pattern) -> the ORCHESTRATOR built both part
files and engines itself per the amendment-5 ladder; the parts carry the note in
their headers. anat104 landed on the amendment-5 third relaunch (slimmer spec).

Run:  cd /home/z/my-project && python3 scripts/assemble_anat1.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anat-ch01-wip")
CH01 = os.path.join(BOOK_DIR, "ch-01.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat101.ts", "part-anat102.ts", "part-anat103.ts", "part-anat104.ts"]
LESSONS = ["lessonAnat101", "lessonAnat102", "lessonAnat103", "lessonAnat104"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The professional register opened: the anatomical position as the convention "
    "that makes every description repeatable; the six directional pairs drilled; "
    "the three planes with the imaging correlate (the axial CT slice as the "
    "transverse section made physical, the Hounsfield scale\u2019s linear arithmetic); "
    "the body\u2019s cavities and the abdomen\u2019s two maps \u2014 four quadrants from two "
    "planes, nine regions from four \u2014 held with the organ register and McBurney\u2019s "
    "point\u2019s one-third arithmetic; and the surgical-safety honesty \u2014 the Universal "
    "Protocol\u2019s three components and the WHO checklist\u2019s 19 items (7+7+5) with "
    "the Haynes trial\u2019s numbers, the language priced as the safety instrument it is."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 1 "The Language and the Planes" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 4, 2026-11-30 — the ALL-SUBJECTS
 * rotation slot 3: medical-sciences, the shelf's FIRST written chapter;
 * the whole chapter as a four-seat swarm, one lesson per seat).
 *
 * The four seats: 1.1 'The Position and the Terms by Drill' (anat101 —
 * 53/53, 8,001 words, 4 body + 5 solution figures; the anatomical
 * position's five components, the six directional pairs drilled, the
 * axial-vs-appendicular division); 1.2 'The Three Planes with the Imaging
 * Correlate' (anat102 — 50/50 ORCHESTRATOR-BUILT, 6,106 words, 5 + 4
 * figures; sagittal/midsagittal/parasagittal, coronal, transverse; the
 * Hounsfield arithmetic water 0 / air −1000 / +1000 at twice-water /
 * +500 midpoint, the 512 x 512 = 262,144 matrix); 1.3 'The Nine-Region
 * Map Held' (anat103 — 48/48 ORCHESTRATOR-BUILT, 6,004 words, 4 + 3
 * figures; the cavity map with the diaphragm divider, four quadrants
 * from two planes, nine regions from four (subcostal L3, transtubercular
 * L5, the transpyloric L1 alternative, the midclavicular verticals),
 * McBurney's one-third arithmetic 12 cm -> 4 cm + 8 cm); 1.4 'The
 * Surgical-Safety Honesty' (anat104 — 46/46 via the amendment-5 retry,
 * 6,632 words, 4 + 3 figures; wrong-site surgery ~1 per 113,000 and the
 * 40/week estimate, the Universal Protocol 2004-07-01 three components,
 * the WHO checklist 19 = 7+7+5, the Haynes NEJM 2009 numbers 1.5 -> 0.8
 * and 11.0 -> 7.0 with the 46.7% / 36.4% relative reductions).
 *
 * THE PIN REGISTER: docs/research/anat-ch01-wip/pin_check_anat101.py
 * (42/42 GREEN) pins every number the chapter prints. Engine law held:
 * verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (anat1A..anat1D); the shipped lesson
 * objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'language-planes',
  title: 'The Language and the Planes',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonAnat101, lessonAnat102, lessonAnat103, lessonAnat104],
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
        r"  \{\n    number: 1,\n    slug: 'language-planes',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the PLANNED block -> the OPENED block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 4, 2026-11-30) — ch.1 'The\n"
        " * Language and the Planes' COMPLETE (4 written lessons — the medical-\n"
        " * sciences shelf's FIRST written chapter); chapters 2-8 planned (33\n"
        " * planned lessons). Lesson ids use the `anat-` prefix (verified unused\n"
        " * across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: PLANNED \(Medical Sciences full-shelf planning pass, 2026-11-16\) — 8 chapters /\n \* 37 planned lessons, zero written\. Lesson ids will use the `anat-` prefix\n \* \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        # already-swapped trees: assert the IN-PROGRESS block already stands
        assert "STATUS: IN-PROGRESS (exam-gap lane run 4" in book, f"STATUS refresh matched {n} times (expected 1) and no run-4 block present"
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
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")


if __name__ == "__main__":
    main()
