#!/usr/bin/env python3
"""assemble_thermo5.py — the EXAM-GAP LANE RUN 37 assembler for the LockIn Library.

CLOSES ENGINEERING (the ALL-SUBJECTS rotation slot 7's fifth visit)
thermodynamics chapter 5 'The Second Law' COMPLETE: builds ch-05.ts from the
three wip parts (all engines green: therm5A 84/84, therm5B 70/70, therm5C
87/87; pin_check_thermo5.py 134/134 GREEN pre-prose; the three quiz keys
probed FREE against the live 691-distinct-key census over 1015 lessons —
[1,3,4,3,0] / [1,0,2,4,2] / [1,4,3,0,4], pairwise Hamming spread 4, spread
>= 4 against the book's 11 shipped keys), swaps book.ts's planned ch.5
object for the shipped chapter5, and refreshes the book STATUS header.

  JOB 1  build src/.../engineering/thermodynamics/ch-05.ts (three lessons + chapter export)
  JOB 2  swap book.ts chapter5 + refresh STATUS header
  JOB 3  touch the assembled files (the assembler contract)

Run:  cd /home/z/my-project && python3 scripts/assemble_thermo5.py
"""
import os
import re
import time

ROOT = "/home/z/my-project"
THERMO = os.path.join(ROOT, "src/data/library/books/engineering/thermodynamics")
WIP = os.path.join(ROOT, "docs/research/thermodynamics-ch05-wip")
CH05 = os.path.join(THERMO, "ch-05.ts")
BOOK = os.path.join(THERMO, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-therm5A.ts", "part-therm5B.ts", "part-therm5C.ts"]
LESSONS = ["lessonTherm5A", "lessonTherm5B", "lessonTherm5C"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{[^}]*\} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "Direction as a physical law taught as three live registers: the two "
    "statements of the second law shown equivalent (Kelvin-Planck against "
    "Clausius, the composite chains run with numbers both ways, PMM2 named "
    "and priced); reversibility with its honest census (the eight "
    "irreversibilities classified internal against external, the paddle-wheel "
    "and free-expansion witnesses priced, the quality ladder "
    "1 - T0/TH earning 70/50/25/6.25 per cent, the reversal test\u2019s 0.98 kJ "
    "shortfall); and the Carnot ceiling (the four reversible strokes computed "
    "end to end on 1 kg of air - QH 119.36, QL 59.68, W 59.68 kJ, efficiency "
    "0.5 exact - the two Carnot principles proven with numbers, the absolute "
    "scale earned at 273.16 K, the COP ceilings 7.0/8.0 and 6.4/5.4, the "
    "over-claims prosecuted, the honest margin read)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 5 "The Second Law"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 37 fire, 2026-12-20,
 * the ALL-SUBJECTS rotation slot 7's fifth visit — ch.1 closed COMPLETE in
 * run 7, ch.2 in RUN 16, ch.3 in RUN 21, ch.4 in RUN 25; the eng-lane
 * collision check NEGATIVE at STATE time: the sibling holds
 * strength-of-materials ch.5 per its pointer, not thermodynamics; seats A
 * and C died empty on first launch and landed whole on the proven seat-B
 * agent's resumed context — the run-36 seat-relaunch precedent extended).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch05-wip/pin_check_thermo5.py
 * (134/134 GREEN, run BEFORE any prose — every state number, engine ledger,
 * exercise answer and quiz key computed from first principles by the
 * orchestrator; the keys probed FREE against the live 691-distinct-key
 * census over 1015 lessons). Engine law held: all three engines green
 * before assembly (A 84/84 at 6957 words; B 70/70 at 7162; C 87/87 at
 * 7118). The assembler keeps each seat's prefixed helpers (therm5A..therm5C)
 * and its own palette consts (c5A..c5C); the shipped lesson objects are
 * byte-pass-through from the parts. The official ground: the LibreTexts
 * (Yan) Introduction to Engineering Thermodynamics ch.6 sections 6.04/6.05
 * read live 2026-12-20 (statement wordings, the composite equivalence
 * structure, the Carnot steps/principles, the COP ceilings, the eight-entry
 * irreversibilities census), the banked Cengel & Boles 10e register, the
 * banked verbatim GATE 2026 ME Section-3 Thermodynamics line (run 7) and
 * the AP EAPCET 2026 official-syllabus re-verify (Unit 13 prices 'second
 * law, Carnot engine' directly — SOURCE_LOG run-37 block).
 */

"""

CHAPTER_TAIL = """
export const chapter5: Chapter = {
  number: 5,
  slug: 'the-second-law',
  title: 'The Second Law',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonTherm5A, lessonTherm5B, lessonTherm5C],
}
""" % SUMMARY


def build_ch05() -> str:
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
    # carry the Block type if any seat annotates its blocks const with it
    types_needed = ["Chapter", "Lesson"]
    joined = "".join(pre + body for pre, body in parts_out)
    if re.search(r":\s*Block\[\]|\bBlock\b", joined):
        types_needed.append("Block")
    head = CHAPTER_HEAD.replace(
        "import type { Chapter, Lesson } from '../../../types'",
        "import type { %s } from '../../../types'" % ", ".join(types_needed),
        1,
    )
    out = [head]
    for pre, _ in parts_out:
        out.append(pre)
    for _, body in parts_out:
        out.append(body)
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import
    if "import { chapter5 } from './ch-05'" not in book:
        book = book.replace(
            "import { chapter4 } from './ch-04'",
            "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'",
            1,
        )
    # 2) replace the inline planned ch.5 object with the shipped chapter
    m = re.search(r"  \{\n    number: 5,\n    slug: 'the-second-law',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter5,\n" + book[m.end():]
    else:
        assert "  chapter5,\n" in book, "neither planned ch.5 nor chapter5 import found in book.ts"
        print("book.ts already swapped (idempotent re-run)")
    # 3) refresh the STATUS header comment
    book = book.replace(
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 25, 2026-12-16) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16) + ch.3 'Properties of Pure Substances' COMPLETE 2/2\n"
         " * (RUN 21) + ch.4 'Control Volumes' COMPLETE 4/4 (RUN 25, the ALL-SUBJECTS\n"
         " * rotation slot 7's fourth visit; the eng-lane collision check NEGATIVE at\n"
         " * STATE time). Chapters 5-11 planned. Lesson ids use the `therm-` prefix\n"
         " * (verified unused across all existing lesson ids)."),
        (" * STATUS: IN-PROGRESS (exam-gap lane RUN 37, 2026-12-20) — ch.1 'The Energy\n"
         " * Worldview' COMPLETE 3/3 (run 7) + ch.2 'The First Law for Closed Systems'\n"
         " * COMPLETE 2/2 (RUN 16) + ch.3 'Properties of Pure Substances' COMPLETE 2/2\n"
         " * (RUN 21) + ch.4 'Control Volumes' COMPLETE 4/4 (RUN 25) + ch.5\n"
         " * 'The Second Law' COMPLETE 3/3 (RUN 37, the ALL-SUBJECTS rotation slot 7's\n"
         " * fifth visit). Chapters 6-11 planned. Lesson ids use the `therm-` prefix\n"
         " * (verified unused across all existing lesson ids)."),
    )
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch05()
    WRITE(CH05, ch)
    print(f"ch-05.ts written: {len(ch)} chars, {len(PARTS)} lessons")
    swap_book()
    print("book.ts swapped: ch.5 -> complete, STATUS refreshed")
    # the assembler contract: touch the assembled files after assembly
    for p in (CH05, BOOK):
        os.utime(p, (time.time(), time.time()))
        print(f"touched {os.path.relpath(p, ROOT)}")


if __name__ == "__main__":
    main()
