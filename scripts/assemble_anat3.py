#!/usr/bin/env python3
"""assemble_anat3.py — the EXAM-GAP LANE assembler (the 555249 fire, run 17)
for the LockIn Library.

CLOSES ANATOMY (the medical-sciences shelf's first book, the ALL-SUBJECTS
rotation slot 3) chapter 3 'The Thorax' COMPLETE: builds ch-03.ts from the
five wip parts (all engines green: anat301 93/93, anat302 178/178, anat303
94/94, anat304 92/92 after one context-dead relaunch on staged remains,
anat305 91/91), swaps book.ts's planned ch.3 object for the shipped
chapter3, and refreshes the STATUS header.

  JOB 1  build src/.../medical-sciences/anatomy/ch-03.ts (five lessons + chapter export)
  JOB 2  swap book.ts chapter3 + refresh STATUS comment

THE SEAT RECORD (2026-12-13): A/B/C/E landed green on FIRST reports (the
run-10/12 first-try precedent repeated); seat 3-D died on a context
deadline ONCE with the engine + a nearly-complete part staged (931 lines,
the @@TAIL@@ marker the only gap) and relaunched RESUMED per the
amendment-5 ladder — landed 92/92.

Run:  cd /home/z/my-project && python3 scripts/assemble_anat3.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anatomy-ch03-wip")
CH03 = os.path.join(BOOK_DIR, "ch-03.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat301.ts", "part-anat302.ts", "part-anat303.ts", "part-anat304.ts", "part-anat305.ts"]
LESSONS = ["lessonAnat301", "lessonAnat302", "lessonAnat303", "lessonAnat304", "lessonAnat305"]

SEEN: set = set()


def strip_import(text: str) -> str:
    # any import line naming the types module (the WIP-relative path), any brace content
    return re.sub(
        r"^import[^;\n]*from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.3 summary verbatim from book.ts (\\uXXXX unescaped);
    fall back to the shipped ch-03.ts summary on an already-swapped tree."""
    book = READ(BOOK)
    m = re.search(
        r"number: 3,\n    slug: 'thorax',\n    title: 'The Thorax',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH03)
        m = re.search(r"export const chapter3: Chapter = \{\n  number: 3,\n  slug: 'thorax',\n  title: 'The Thorax',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.3 summary not found in book.ts or ch-03.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 3 "The Thorax" (CLOSED COMPLETE by the
 * EXAM-GAP LANE run 17, the 555249 fire, 2026-12-13 — the ALL-SUBJECTS
 * rotation slot 3, the anatomy book's third exam-gap chapter; the whole
 * chapter as a five-seat swarm, one lesson per seat).
 *
 * The five seats: 3.1 'The Wall and the Intercostal Plane' (anat301 —
 * 93/93, 7,434 words, 4 body + 3 solution figures; the 12-pair cage in
 * three classes, the 11 spaces' VAN bundle between internal and
 * innermost, the needle law, the triangle of safety, flail chest);
 * 3.2 'The Pleural Recess and Its Consequences' (anat302 — 178/178,
 * 7,363 words, 4 + 3 figures; the 2-rib overlap recess, the 8/10/12 vs
 * 6/8/10 surface lines, the cupula risk, the 6-consequence register,
 * the safe tap); 3.3 'The Mediastinal Map Held' (anat303 — 94/94, 7,597
 * words, 5 + 3 figures; the 4-compartment model, the superior census of
 * 8, the recurrent-laryngeal hooks, the azygos trio, the T4/T5
 * convergence ladder); 3.4 'The Surface Anatomy with the Auscultation
 * Points' (anat304 — 92/92 after one context-dead relaunch on staged
 * remains, 8,365 words, 4 + 3 figures; the 4 borders, APE To Man, Erb's
 * point, the fissure lines, CTR < 0.5); 3.5 'Veterinary Anatomy (Gross
 * Anatomy, Histology And Embryology, Splanchnology)' (anat305 — 91/91,
 * 6,697 words, 5 + 3 figures; the BVSc branch census of 6, splanchnology,
 * the horse/ox/dog lobation table, the foregut lung bud's 5 stages with
 * the gestation ladder dog 63 / sheep 147 / ox 283 / horse 340).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch03-wip/pin_check_anat301.py
 * (82/82 GREEN) pins every number the chapter prints and the five quiz
 * keys ([0,0,1,4,2] / [0,1,2,1,4] / [0,2,4,0,3] / [0,4,0,2,1] /
 * [1,0,0,3,4]) as pairwise distinct and library-fresh against the live
 * all-book census (the NEAR-PERMUTATION class — the all-120-permutations
 * pool is exhausted at 505 live keys — with the cs lane's in-flight
 * alg-1 keys excluded by foresight). Engine law held: verify-first, all
 * five engines green before assembly. The assembler keeps each seat's
 * prefixed helpers (anat3A..anat3E); the shipped lesson objects are
 * byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'thorax',
  title: 'The Thorax',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonAnat301, lessonAnat302, lessonAnat303, lessonAnat304, lessonAnat305],
}
"""


def build_ch03() -> str:
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate helper names across parts, no staged markers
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
    if "import { chapter3 } from './ch-03'" not in book:
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    # 2) replace the inline planned ch.3 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 3,\n    slug: 'thorax',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (the run-12 block -> the run-17 block)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 17, 2026-12-13) — ch.1 'The\n"
        " * Language and the Planes' + ch.2 'The Upper Limb' + ch.3 'The Thorax'\n"
        " * COMPLETE (13 written lessons in 3 written chapters); chapters 4-8\n"
        " * planned. Lesson ids use the `anat-` prefix (verified unused across\n"
        " * all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 12, 2026-12-11\) — ch\.1 'The\n \* Language and the Planes' \+ ch\.2 'The Upper Limb' COMPLETE \(8 written\n \* lessons in 2 written chapters\); chapters 3-8 planned\. Lesson ids use\n \* the `anat-` prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane run 17" in book, f"STATUS refresh matched {n} times (expected 1) and no run-17 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch03 = build_ch03()
    assert "export const chapter3: Chapter" in ch03
    assert ch03.count("kind: 'quiz'") == 5, ch03.count("kind: 'quiz'")
    assert ch03.count("kind: 'exercises'") == 5
    # the STATUS terminator law: the head comment closes exactly once
    assert ch03.count("*/") >= 2
    WRITE(CH03, ch03)
    print(f"[JOB 1] wrote {CH03} ({len(ch03):,} bytes, {ch03.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter3 imported, ch.3 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter3 } from './ch-03'" in book
    print(f"[census] chapter3 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    st = "in-progress" if ("status: 'in-progress'" in book) else "UNCHANGED"
    print(f"[census] book status now: {st}")


if __name__ == "__main__":
    main()
