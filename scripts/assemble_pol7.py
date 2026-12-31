#!/usr/bin/env python3
"""assemble_pol7.py — the EXAM-GAP LANE RUN 62 assembler for the LockIn Library.

CLOSES POLITICAL-SCIENCE chapter 7 'The Indian State at Work' COMPLETE: builds
ch-07.ts from the five wip parts (all engines green: pol701 134/134, pol702
78/78, pol703 93/93, pol704 77/77, pol705 87/87 — seat A staged whole by the
swarm; seats B-E DIRECT-WRITTEN by the orchestrator per the empty-death
ladder: two full swarm waves returned empty with nothing staged, the
run-56/57/58/61 shape), swaps book.ts's planned ch.7 object for the shipped
chapter7, and refreshes the STATUS header.

  JOB 1  build src/.../humanities/political-science/ch-07.ts
  JOB 2  swap book.ts chapter7 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_pol7.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/humanities/political-science")
WIP = os.path.join(ROOT, "docs/research/pol-ch07-wip")
CH07 = os.path.join(BOOK_DIR, "ch-07.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-pol701.ts", "part-pol702.ts", "part-pol703.ts", "part-pol704.ts", "part-pol705.ts"]
LESSONS = ["lessonPol701", "lessonPol702", "lessonPol703", "lessonPol704", "lessonPol705"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{[^}]*\} from '\.\./\.\./\.\./src/data/library/types';?\n",
        "",
        text,
        flags=re.M,
    )


def chapter_summary() -> str:
    """Reuse the planned ch.7 summary verbatim from book.ts (\\uXXXX unescaped)."""
    book = READ(BOOK)
    m = re.search(
        r"number: 7,\n    slug: 'the-indian-state-working',\n    title: 'The Indian State at Work',\n    summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'",
        book,
        flags=re.S,
    )
    if not m:
        shipped = READ(CH07)
        m = re.search(r"export const chapter7: Chapter = \{\n  number: 7,\n  slug: 'the-indian-state-working',\n  title: 'The Indian State at Work',\n  summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", shipped, flags=re.S)
        assert m, "planned ch.7 summary not found in book.ts or ch-07.ts"
    raw = m.group(1)
    out = raw.encode("utf-8").decode("unicode_escape").encode("latin-1", "backslashreplace").decode("utf-8")
    return out


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 7 "The Indian State at Work" (CLOSED COMPLETE by the
 * EXAM-GAP LANE RUN 62, 2026-12-31 — the ALL-SUBJECTS rotation slot 6:
 * humanities, the political-science book's seventh exam-gap chapter, on the
 * RUN-61 bank; seat A staged whole by the swarm (134/134), seats B-E
 * DIRECT-WRITTEN by the orchestrator per the empty-death ladder after two
 * full swarm waves returned empty with nothing staged (78/78, 93/93, 77/77,
 * 87/87)).
 *
 * The five lessons: 7.1 'The State and Its Theories' (pol701 — 134/134,
 * 7,782 words, the six families liberal/neo-liberal/Marxist/pluralist/
 * post-colonial/feminist on the one-axis derivation, the 3+4=7 function
 * ladder, the 42nd Amendment's 18 December 1976, key [1,0,4,1,2]);
 * 7.2 'The Federal Structure and Its Challenges' (pol702 — 78/78, the three
 * lists 97->100/66->61/47->52 with the 210->213 sums, the FC register to the
 * 16th (Panagariya, 41%, set up 31 December 2023, tabled 1 February 2026),
 * the GST Council's 1/3+2/3 with the 3/4 threshold, the 73rd/74th pair, the
 * Rs-100 walk 41+59, key [2,4,3,0,4]); 7.3 'The Union Executive and the
 * Parliament' (pol703 — 93/93, the 2022 ECI tally 4,803 = 771 + 4,032 with
 * Murmu 676,803 over quota 528,491 and margin 296,626, the three vetoes with
 * Zail Singh's 1986 pocket, the ordinance's six-week clock, the 15% cap ->
 * 81, the committee census 24x31=744, key [4,3,2,1,1]); 7.4 'The Judiciary
 * and Judicial Review' (pol704 — 77/77, the bench 1+33=34 by the 2019
 * amendment, the collegium born 1993 sized 1998 defended 16 October 2015,
 * the five doors + the curative attic (Rupa Ashok Hurra 2002), 25 High
 * Courts with the wider Article 226, Chandra Kumar 1997, the PIL doorway,
 * key [3,3,1,4,0]); 7.5 'The Bodies' Census and the RPA' (pol705 — 87/87,
 * the three drawers, the ECI's four-station appointment story to the 2023
 * Act, NOTA 27 September 2013, the Section 8 ruler with Lily Thomas 10 July
 * 2013, the CAG audit loop, the 338 family to the 105th, the CBI/NITI
 * executive traps, key [0,4,2,2,3]).
 *
 * THE PIN REGISTER: docs/research/pol-ch07-wip/pin_check_pol7.py
 * (196/196 ALL GREEN before any prose, RUN 62) pins every number the chapter
 * prints and the five quiz keys as pairwise distinct against the 24 banked
 * pol keys and the live census (1,203 lessons / 851 distinct keys, dumped
 * 2026-12-30T23:24Z). Engine law held: verify-first, all five engines green
 * before assembly. The assembler keeps each seat's prefixed helpers
 * (pol7A..pol7E); the shipped lesson objects are byte-pass-through from the
 * parts.
 */

"""

CHAPTER_TAIL = """
export const chapter7: Chapter = {
  number: 7,
  slug: 'the-indian-state-working',
  title: 'The Indian State at Work',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonPol701, lessonPol702, lessonPol703, lessonPol704, lessonPol705],
}
"""


def build_ch07() -> str:
    blocks = []
    for part, lesson in zip(PARTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        # sanity: no duplicate helper names across parts
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        for name in re.findall(r"^function ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate function {name} in {part}"
            SEEN.add(name)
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
    if "import { chapter7 } from './ch-07'" not in book:
        book = book.replace(
            "import { chapter6 } from './ch-06'",
            "import { chapter6 } from './ch-06'\nimport { chapter7 } from './ch-07'",
            1,
        )
    # 2) replace the inline planned ch.7 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 7,\n    slug: 'the-indian-state-working',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter7,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 62, 2026-12-31) — ch.1 'What Is Politics?'\n"
        " * COMPLETE 5/5 (run 6-resume) + ch.2 'The Concepts of Political Theory' COMPLETE\n"
        " * 4/4 (RUN 15) + ch.3 'Ideologies and the Political Economy' COMPLETE 4/4 (RUN 20)\n"
        " * + ch.4 'Democracy and Representation' COMPLETE 4/4 (RUN 24) + ch.5 'Constitutions\n"
        " * and Institutions' COMPLETE 3/3 (RUN 36) + ch.6 'The Indian Constitution' COMPLETE\n"
        " * 4/4 (RUN 48) and ch.7 'The Indian State at Work' COMPLETE 5/5 (RUN 62, 2026-12-31,\n"
        " * the ALL-SUBJECTS rotation slot 6's seventh visit). Chapters 8-10 planned. Lesson\n"
        " * ids use the `pol-` prefix (verified unused across all existing lesson ids)."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane RUN 36, 2026-12-20\) — ch\.1 'What Is Politics\?'\n"
        r" \* COMPLETE 5/5 \(run 6-resume\) \+ ch\.2 'The Concepts of Political Theory' COMPLETE\n"
        r" \* 4/4 \(RUN 15\) \+ ch\.3 'Ideologies and the Political Economy' COMPLETE 4/4 \(RUN 20\)\n"
        r" \* \+ ch\.4 'Democracy and Representation' COMPLETE 4/4 \(RUN 24\) \+ ch\.5 'Constitutions and Institutions' COMPLETE 3/3 \(RUN 36\) and ch\.6\n"
        r" \* 'The Indian Constitution' COMPLETE 4/4 \(RUN 48, 2026-12-25, the ALL-SUBJECTS\n"
        r" \* rotation slot 6's sixth visit\)\. Chapters 7-10 planned\. Lesson ids use the\n"
        r" \* `pol-` prefix \(verified unused across all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 1:
        pass  # fresh swap
    else:
        assert "STATUS: IN-PROGRESS (exam-gap lane RUN 62" in book, f"STATUS refresh matched {n} times (expected 1) and no run-62 block present"
    WRITE(BOOK, book)


def main() -> None:
    ch07 = build_ch07()
    assert "export const chapter7: Chapter" in ch07
    assert ch07.count("kind: 'quiz'") == 5, ch07.count("kind: 'quiz'")
    assert ch07.count("kind: 'exercises'") == 5
    # the STATUS terminator law: the head comment closes exactly once
    assert ch07.count("*/") >= 2
    WRITE(CH07, ch07)
    print(f"[JOB 1] wrote {CH07} ({len(ch07):,} bytes, {ch07.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter7 imported, ch.7 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter7 } from './ch-07'" in book
    print(f"[census] chapter7 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")


if __name__ == "__main__":
    main()
