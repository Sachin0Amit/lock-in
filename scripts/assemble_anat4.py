#!/usr/bin/env python3
"""assemble_anat4.py — the EXAM-GAP LANE assembler (the 555249 fire, run 22)
for the LockIn Library.

CLOSES ANATOMY chapter 4 'The Abdomen and the Pelvis' COMPLETE: builds ch-04.ts
from the four wip parts (all engines green: anat401 76/76, anat402 85/85,
anat403 82/82, anat404 77/77 — orchestrator-written after the 6-empty-death
gateway wall, the runs 5/6/7/14 precedent), swaps book.ts's planned ch.4
object for the shipped chapter4, and refreshes the STATUS header.

  JOB 1  build src/.../medical-sciences/anatomy/ch-04.ts (4 lessons + chapter export)
  JOB 2  swap book.ts chapter4 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_anat4.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anatomy-ch04-wip")
CH04 = os.path.join(BOOK_DIR, "ch-04.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat401.ts", "part-anat402.ts", "part-anat403.ts", "part-anat404.ts"]
LESSONS = ["lessonAnat401", "lessonAnat402", "lessonAnat403", "lessonAnat404"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import[^;\n]*from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.4 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-04.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 4,\n    slug: 'abdomen-pelvis',\n    title: 'The Abdomen and the Pelvis',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH04)
        m = re.search(r"export const chapter4: Chapter = \{\n  number: 4,\n  slug: 'abdomen-pelvis',\n  title: 'The Abdomen and the Pelvis',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.4 summary not found in book.ts or ch-04.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 4 "The Abdomen and the Pelvis" (CLOSED COMPLETE by the
 * EXAM-GAP LANE run 22, the 555249 fire, 2026-12-15 — the ALL-SUBJECTS
 * rotation slot 8 SKIP -> fallback slot 3, the anatomy book's fourth exam-gap
 * chapter; the whole chapter as a four-seat swarm — every seat authored by
 * the ORCHESTRATOR after six empty seat deaths rode the gateway wall, the
 * runs 5/6/7/14 precedent).
 *
 * The four seats: 4.1 'The Wall and the Hernia Craft' (anat401 — 76/76,
 * 6,156 words, 7 body + 5 solution figures; the 6 layer stack, the sheath's
 * sunset at the arcuate line, the 4 cm canal with 4 named walls, the cord's
 * 3 coats and the 3 3 2 1 census, the hernia geography against the inferior
 * epigastric referee); 4.2 'The Peritoneal Reflections Named' (anat402 —
 * 85/85, 6,009 words, 5 + 3 figures; the 2 sacs and the foramen's 4
 * boundaries, the portal triad and the Pringle honesty, the 15 cm root to
 * 6 m fan, the 4 subphrenic spaces with Morison's supine pool, the organ
 * censuses from Couinaud 8 to the spleen's 1 3 5 7 9 11); 4.3 'The
 * Retroperitoneal Register Held' (anat403 — 82/82, 6,014 words, 4 + 3
 * figures; SAD PUCKER's 9, the 11 cm kidneys at L1, the ureter's 25 cm
 * ladder of 3 narrows, the aorta T12->L4 with coeliac/SMA/IMA, the 8 10 12
 * diaphragm ladder, the pelvic floor's 3 sling parts, the 2 pouches and
 * Alcock's canal); 4.4 'The Femoral Triangle and the Lower-Limb Core'
 * (anat404 — 77/77, 6,014 words, 5 + 3 figures; NAVEL lateral to medial,
 * the sheath's 3 compartments with the nerve outside, the 1.25 cm canal and
 * its 4 rigid ring borders, Hunter's 4 riders, the saphenous vein's 5
 * tributaries and the anterior-malleolus cutdown, the sciatic below
 * piriformis and the popliteal diamond).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch04-wip/pin_check_anat401.py
 * (101/101 GREEN) pins every number the chapter prints and the four quiz
 * keys ([1,4,0,1,2] / [2,1,4,2,0] / [0,2,1,2,4] / [3,0,1,0,4]) as pairwise
 * distinct and library-fresh against the live all-book census (the
 * NEAR-PERMUTATION class — the pool exhausted at 552 live keys). Engine law
 * held: verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (anat4A..anat4D); the shipped lesson
 * objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'abdomen-pelvis',
  title: 'The Abdomen and the Pelvis',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonAnat401, lessonAnat402, lessonAnat403, lessonAnat404],
}
"""


def build_ch04() -> str:
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        assert "@@TAIL@@" not in text, f"staged tail marker still present in {part}"
        assert "TODO" not in text and "XXX" not in text, f"TODO/XXX marker in {part}"
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(CHAPTER_TAIL % chapter_summary().replace("'", "\\'"))
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import
    if "import { chapter4 } from './ch-04'" not in book:
        book = book.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
            1,
        )
    # 2) replace the inline planned ch.4 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 4,\n    slug: 'abdomen-pelvis',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter4,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-17 block -> the run-22 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 22, 2026-12-15) — ch.1 'The\n"
        " * Language and the Planes' + ch.2 'The Upper Limb' + ch.3 'The Thorax'\n"
        " * + ch.4 'The Abdomen and the Pelvis' COMPLETE (17 written lessons in\n"
        " * 4 written chapters); chapters 5-8 planned. Lesson ids use the `anat-`\n"
        " * prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 17, 2026-12-13\) — ch\.1 'The\n \* Language and the Planes' \+ ch\.2 'The Upper Limb' \+ ch\.3 'The Thorax'\n \* COMPLETE \(13 written lessons in 3 written chapters\); chapters 4-8\n \* planned\. Lesson ids use the `anat-` prefix \(verified unused across\n \* all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane run 22" in book, f"STATUS refresh matched {n} times (expected 1) and no run-22 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch04 = build_ch04()
    assert "export const chapter4: Chapter" in ch04
    assert ch04.count("kind: 'quiz'") == 4, ch04.count("kind: 'quiz'")
    assert ch04.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch04.count("*/") >= 2
    WRITE(CH04, ch04)
    print(f"[JOB 1] wrote {CH04} ({len(ch04):,} bytes, {ch04.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter4 imported, ch.4 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter4 } from './ch-04'" in book
    print(f"[census] chapter4 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")


if __name__ == "__main__":
    main()
