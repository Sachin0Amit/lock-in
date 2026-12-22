#!/usr/bin/env python3
"""assemble_anat6.py — the EXAM-GAP LANE RUN 44 assembler for the
LockIn Library: OPENS + CLOSES ANATOMY chapter 6 'The Neuroanatomy
Core' COMPLETE — builds ch-06.ts from the four wip parts (all four
engines green: anat601 85/85, anat602 77/77, anat603 82/82, anat604
77/77 — the four-seat swarm: seats A/C/D landed whole, seat A and D on
their retries after the gateway wall), swaps book.ts's planned ch.6
object for the shipped chapter6, and refreshes the STATUS header.

  JOB 1  build src/.../medical-sciences/anatomy/ch-06.ts (four lessons + chapter export)
  JOB 2  swap book.ts chapter6 + refresh STATUS comment
  JOB 3  TOUCH the shipped files (the stale-payload law)

Run:  cd /home/z/my-project && python3 scripts/assemble_anat6.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/medical-sciences/anatomy")
WIP = os.path.join(ROOT, "docs/research/anatomy-ch06-wip")
CH06 = os.path.join(BOOK_DIR, "ch-06.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-anat601.ts", "part-anat602.ts", "part-anat603.ts", "part-anat604.ts"]
LESSONS = ["lessonAnat601", "lessonAnat602", "lessonAnat603", "lessonAnat604"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 6 "The Neuroanatomy Core" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 44, 2026-12-23 — the ALL-SUBJECTS
 * rotation slot 3: medical-sciences; the whole chapter as a FOUR-seat
 * swarm, one lesson per seat, on the ch.1-ch.5 shape).
 *
 * The four seats: 6.1 'The Cord's Tracts with the Hemisection Receipt'
 * (anat601 — 85/85; 8,194 words, 4 + 3 figures; 31 segments = 8+12+5+5+1,
 * the conus at L1-L2 with the cauda equina below, the DCML ladder with
 * its sensory decussation in the caudal medulla, the spinothalamic
 * ladder with the 1-2-segment anterior-white-commissure crossing, the
 * corticospinal ladder with ~1 million pyramid fibers (700,000 small at
 * 1-4 um = the 70% share) and ~85% crossing in the pyramidal decussation
 * (Last's 75-90 LIVE range), and the Brown-Sequard receipt — the six
 * pinned signs R/R/R/L/R/L of a right T10 hemisection); 6.2 'The
 * Brainstem's Levels Named' (anat602 — 77/77; 7,615 words, 4 + 3; the
 * three levels with the 2/4/4 CN-exit census (III+IV midbrain, V-VIII
 * pons, IX-XII medulla — 10 brainstem nerves, I+II forebrain), the IV
 * uniqueness law (the only dorsal exit, decussating), the nuclei's
 * floor positions (superior/inferior colliculus levels, the trigones),
 * the substantia nigra's 80% law, and the 4th-ventricle floor);
 * 6.3 'The Language Areas' Honesty' (anat603 — 82/82; 7,203 words,
 * 4 + 3; Broca BA 44+45, Wernicke BA 22, the 95% left-dominance, the
 * arcuate fasciculus' arch, and the four-register aphasia census with
 * conduction's repetition-alone loss); 6.4 'The Circle and the Stroke
 * Register Priced Straight' (anat604 — 77/77; 7,937 words, 4 + 3; the
 * nine-vessel circle (2 ACA + ACOMM + 2 ICA + 2 PCOMM + 2 PCA), the
 * ~1/3 classic-configuration honesty, the territory register (ACA
 * leg>arm, MCA face+arm>leg the commonest, PCA homonymous hemianopia),
 * the Wallenberg receipt, and the CSF arithmetic 0.35 mL/min x 1440 =
 * ~500 mL/day in a ~150 mL stock = ~3.3 renewals with the hydrocephalus
 * consequence).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch06-wip/pin_check_anat601.py
 * (47/47 ALL GREEN, pre-prose) pins every number the chapter prints;
 * the four quiz keys [1,2,2,3,4] / [1,2,3,3,4] / [3,2,1,0,0] /
 * [4,3,2,2,1] are pairwise distinct, distinct from the book's existing
 * twenty-one (25 whole-book keys), and library-fresh against the live
 * census (quiz-block bank AND the strict sliding 5-tuple bar). Engine
 * law held: all four engines green before assembly. The shipped lesson
 * objects are byte-pass-through from the parts (the seats used disjoint
 * helper prefixes a61/a62/a63/a64).
 */

"""


def build_ch06() -> str:
    book = READ(BOOK)
    m = re.search(r"  \{\n    number: 6,\n    slug: 'neuroanatomy',.*?\n  \},\n", book, flags=re.S)
    summary = "The neuroanatomy core."
    if m:
        sm = re.search(r"summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", m.group(0))
        if sm:
            summary = sm.group(1)
    tail = (
        "export const chapter6: Chapter = {\n"
        "  number: 6,\n"
        "  slug: 'neuroanatomy',\n"
        "  title: 'The Neuroanatomy Core',\n"
        "  summary:\n    '"
        + summary
        + "',\n  status: 'complete',\n  lessons: [lessonAnat601, lessonAnat602, lessonAnat603, lessonAnat604],\n}\n"
    )
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        mm = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert mm, f"lesson export not found in {part}"
        preamble = text[: mm.start()]
        body = text[mm.start():].rstrip() + "\n"
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        out.append(body + "\n")
    out.append(tail)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    if "import { chapter6 } from './ch-06'" not in book:
        book = book.replace(
            "import { chapter5 } from './ch-05'",
            "import { chapter5 } from './ch-05'\nimport { chapter6 } from './ch-06'",
            1,
        )
    m = re.search(r"  \{\n    number: 6,\n    slug: 'neuroanatomy',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter6,\n" + book[m.end():]
    # else: already swapped (idempotent re-assembly)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 44, 2026-12-23) — ch.1 'The\n"
        " * Language and the Planes' + ch.2 'The Upper Limb' + ch.3 'The Thorax'\n"
        " * + ch.4 'The Abdomen and the Pelvis' + ch.5 'The Head and Neck'\n"
        " * + ch.6 'The Neuroanatomy Core' COMPLETE (25 written lessons in 6\n"
        " * written chapters); chapters 7-8 planned. Lesson ids use the\n"
        " * `anat-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 32, 2026-12-18\) — ch\.1 'The\n"
        r" \* Language and the Planes' \+ ch\.2 'The Upper Limb' \+ ch\.3 'The Thorax'\n"
        r" \* \+ ch\.4 'The Abdomen and the Pelvis' \+ ch\.5 'The Head and Neck'\n"
        r" \* COMPLETE \(21 written lessons in 5 written chapters\); chapters 6-8\n"
        r" \* planned\. Lesson ids use the `anat-` prefix \(verified unused across\n"
        r" \* all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 0 and "exam-gap lane run 44, 2026-12-23" in book:
        n = 1  # already refreshed on a previous assembly (idempotent re-run)
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    ch06 = build_ch06()
    assert "export const chapter6: Chapter" in ch06
    assert ch06.count("kind: 'quiz'") == 4, ch06.count("kind: 'quiz'")
    assert ch06.count("kind: 'exercises'") == 4
    assert ch06.count("*/") >= 2
    WRITE(CH06, ch06)
    print(f"[JOB 1] wrote {CH06} ({len(ch06):,} bytes, {ch06.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter6 imported, ch.6 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter6 } from './ch-06'" in book
    print(f"[census] chapter6 import present: {imp_ok}")
    gone = all(
        line not in book
        for line in [
            "The Cord\u2019s Tracts with the Hemisection Receipt",
            "The Brainstem\u2019s Levels Named",
            "The Language Areas\u2019 Honesty",
            "The Circle-and-Stroke Register Priced Straight",
        ]
    )
    print(f"[census] the four ch.6 planned lesson lines gone from book.ts: {gone}")
    assert imp_ok and gone
    for f in [CH06, BOOK]:
        os.utime(f, None)
    print("[JOB 3] shipped files TOUCHED")


if __name__ == "__main__":
    main()
