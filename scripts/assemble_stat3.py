#!/usr/bin/env python3
"""assemble_stat3.py — the EXAM-GAP LANE RUN 10 assembler for the LockIn Library.

CLOSES STATISTICS (book #19 of the mathematics shelf) chapter 3 'Dispersion'
COMPLETE: builds ch-03.ts from the four wip parts (all engines green:
stat301 132/132 from its seat's staged remains, stat302 117/117, stat303
105/105, stat304 109/109 — the first four-seat first-try swarm of the lane),
swaps book.ts's planned ch.3 object for the shipped chapter3, and refreshes
the STATUS header.

  JOB 1  build src/.../statistics/ch-03.ts   (four lessons + chapter export)
  JOB 2  swap book.ts chapter3 + refresh STATUS comment

Run:  cd /home/z/my-project && python3 scripts/assemble_stat3.py
"""

import os
import re

ROOT = "/home/z/my-project"
STAT = os.path.join(ROOT, "src/data/library/books/mathematics/statistics")
WIP = os.path.join(ROOT, "docs/research/stat-ch03-wip")
CH03 = os.path.join(STAT, "ch-03.ts")
BOOK = os.path.join(STAT, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-stat301.ts", "part-stat302.ts", "part-stat303.ts", "part-stat304.ts"]
LESSONS = ["lessonStat301", "lessonStat302", "lessonStat303", "lessonStat304"]

# cross-seat const collisions (each seat named its frames/helpers independently):
# 302's MD frame D1 vs 301's box-plot D1; 303's G1_F vs 301's; r31 (a rounding
# helper) shared by 302/303/304. Renames apply to CODE spans only — the lesson
# prose and SVG labels legitimately say "D1"/"G1" and must not be touched.
RENAMES = {
    "part-stat302.ts": [("D1", "D1B")],
    "part-stat303.ts": [("G1_F", "G1FC"), ("r31", "r31C")],
    "part-stat304.ts": [("r31", "r31D")],
}


def mask_noncode(text: str) -> str:
    """Preserve-length copy of text with every non-code character replaced by
    NUL — string literals (', `, "), comments (//, /* */) are non-code, except
    the code inside template-literal ${...} interpolations (and nested strings
    WITHIN those interpolations are non-code again). Renames then run on the
    masked copy and are transplanted back by index."""
    out = list(text)
    i, n = 0, len(text)
    st = "N"  # N normal, S single-quoted, T template
    while i < n:
        c = text[i]
        if st == "N":
            if c == "/" and i + 1 < n and text[i + 1] == "/":
                j = text.find("\n", i)
                j = n if j < 0 else j
                for k in range(i, j):
                    out[k] = "\x00"
                i = j
                continue
            if c == "/" and i + 1 < n and text[i + 1] == "*":
                j = text.find("*/", i + 2)
                j = n if j < 0 else j + 2
                for k in range(i, j):
                    out[k] = "\x00"
                i = j
                continue
            if c == "'":
                st = "S"
                out[i] = "\x00"
                i += 1
                continue
            if c == "`":
                st = "T"
                out[i] = "\x00"
                i += 1
                continue
            if c == '"':
                out[i] = "\x00"
                i += 1
                while i < n:
                    if text[i] == "\\":
                        out[i] = "\x00"
                        i += 1
                        if i < n:
                            out[i] = "\x00"
                            i += 1
                        continue
                    if text[i] == '"':
                        out[i] = "\x00"
                        i += 1
                        break
                    out[i] = "\x00"
                    i += 1
                continue
            i += 1
        elif st == "S":
            if c == "\\":
                out[i] = "\x00"
                i += 1
                if i < n:
                    out[i] = "\x00"
                    i += 1
                continue
            out[i] = "\x00"
            if c == "'":
                st = "N"
            i += 1
        else:  # template
            if c == "\\":
                out[i] = "\x00"
                i += 1
                if i < n:
                    out[i] = "\x00"
                    i += 1
                continue
            if c == "$" and i + 1 < n and text[i + 1] == "{":
                i += 2
                depth = 1
                while i < n and depth > 0:
                    cc = text[i]
                    if cc == "{":
                        depth += 1
                        i += 1
                        continue
                    if cc == "}":
                        depth -= 1
                        i += 1
                        continue
                    if cc in "'\"":
                        q = cc
                        out[i] = "\x00"
                        i += 1
                        while i < n:
                            if text[i] == "\\":
                                out[i] = "\x00"
                                i += 1
                                if i < n:
                                    out[i] = "\x00"
                                    i += 1
                                continue
                            if text[i] == q:
                                out[i] = "\x00"
                                i += 1
                                break
                            out[i] = "\x00"
                            i += 1
                        continue
                    if cc == "`":  # nested template inside interpolation (approx)
                        out[i] = "\x00"
                        i += 1
                        while i < n and text[i] != "`":
                            out[i] = "\x00"
                            i += 1
                        if i < n:
                            out[i] = "\x00"
                            i += 1
                        continue
                    i += 1  # interpolation code stays code
                continue
            out[i] = "\x00"
            if c == "`":
                st = "N"
            i += 1
    return "".join(out)


def rename_code(text: str, old: str, new: str) -> str:
    if old not in text:
        return text
    masked = mask_noncode(text)
    pat = re.compile(r"(?<![A-Za-z0-9_$])" + re.escape(old) + r"(?![A-Za-z0-9_$])")
    out = []
    prev = 0
    for m in pat.finditer(masked):
        out.append(text[prev:m.start()])
        out.append(new)
        prev = m.end()
    out.append(text[prev:])
    return "".join(out)


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


C31_RE = re.compile(r"const c31 = \{[^}]*\}\n", re.S)
F31_RE = re.compile(r"^const f31 = .*$\n", re.M)

SUMMARY = (
    "The spread priced: range and quartiles (the interquartile range and box plots), mean deviation "
    "(its mean-centring minimality proved), variance and standard deviation (the grouped-data engine, "
    "the computational formula DERIVED from the definitional one \u2014 per house discipline), the "
    "coefficient of variation for honest comparison across scales, and the outlier sensitivity census "
    "of every measure."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Statistics — chapter 3 "Dispersion" (OPENED + CLOSED COMPLETE by
 * the EXAM-GAP LANE RUN 10, 2026-12-11 — the owner's internet-research
 * gap directive, rotation slot 1: mathematics — the ALL-SUBJECTS cycle
 * restarts; the whole chapter as a four-seat swarm, one lesson per seat;
 * the LANE'S FIRST FOUR-SEAT FIRST-TRY SWARM — three seats green on their
 * first reports and the fourth verified from its staged remains).
 *
 * The four seats: 3.1 'Range, Quartiles and Box Plots' (stat301 —
 * 132/132 from the staged remains of a context-dead seat, 7,912 words,
 * 4 body + 4 solution figures; the (n+1) quartile convention pinned,
 * G1 introduced as the chapter's shared table with quartiles 25/36/45
 * all exact, the D2 outlier prosecuted at fence 19.625); 3.2 'Mean
 * Deviation' (stat302 — 117/117, 8,042 words, 4 + 4 figures; the
 * minimality theorem 24/7 < 172/49 proved and witnessed, the grouped
 * three-anchor ladder 10.7 < 10.8 < 11.2 with the class-mark warn);
 * 3.3 'Variance and Standard Deviation, Derived' (stat303 — 105/105,
 * 7,554 words, 4 + 3 figures; the computational identity DERIVED,
 * G1's sigma^2 = 150 = 5 sqrt(6) by both routes, the shift/scale laws
 * witnessed); 3.4 'The Coefficient of Variation' (stat304 — 109/109,
 * 7,387 words, 4 + 3 figures; the A/B same-sigma contrast 14.14% vs
 * 17.68%, the X/Y consistency verdict, the Celsius/Fahrenheit
 * zero-shift trap 25% -> 13.24%, the grouped CVs 34.99% vs 48.72%).
 *
 * THE PIN REGISTER: docs/research/stat-ch03-wip/pin_check_stat301.py
 * (202/202 GREEN pre-prose) — D1/D2/D3 the box-plot frames, G1 the
 * chapter's shared grouped table (quartiles 25/36/45, mean 35, sigma^2
 * 150), the MD frames (172/49 vs 24/7; the grouped ladder), the
 * variance frames (8, 7, 150), the CV frames (14.14/17.68, 18.18/12.86,
 * 25->13.24, 34.99 vs 48.72), the ten whole-book quiz keys pairwise
 * distinct and library-fresh. Engine law held: verify-first, all four
 * engines green before assembly. The assembler keeps the c31/f31
 * palette + each seat's prefixed helpers (stat3A/stat3B/stat3C/stat3D);
 * the shipped lesson objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'dispersion',
  title: 'Dispersion',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonStat301, lessonStat302, lessonStat303, lessonStat304],
}
""" % SUMMARY


def build_ch03() -> str:
    SEEN: set = set()
    blocks = []
    for idx, (part, lesson) in enumerate(zip(PARTS, LESSONS)):
        text = strip_import(READ(os.path.join(WIP, part)))
        for old, new in RENAMES.get(part, []):
            text = rename_code(text, old, new)
        m = re.search(r"^export const %s: Lesson" % lesson, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        if idx > 0:
            # drop the duplicate palette/font blocks (byte-identical per the spec pins)
            preamble = C31_RE.sub("", preamble)
            preamble = F31_RE.sub("", preamble)
        # sanity: no duplicate helper names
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
    # 1) the import (after the existing ch-02 import) — idempotent on re-assembly
    if "import { chapter3 } from './ch-03'" not in book:
        assert "import { chapter2 } from './ch-02'" in book, "book.ts lacks the ch-02 import"
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    # 2) replace the inline planned ch.3 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 3,\n    slug: 'dispersion',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment (idempotent on re-assembly)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane runs 1-2 + 10, 2026-11-29/30 +\n"
        " * 2026-12-11) — ch.1 'Data and Its Shapes' + ch.2 'Central Tendency' +\n"
        " * ch.3 'Dispersion' COMPLETE (10 written lessons); chapters 4-8 planned\n"
        " * (21 planned lessons). Lesson ids use the `stat-` prefix."
    )
    if new_status in book:
        pass  # already refreshed
    else:
        book, n = re.subn(
            r" \* STATUS: IN-PROGRESS.*?existing lesson ids\)\.",
            new_status.replace("\\", "\\\\"),
            book,
            count=1,
            flags=re.S,
        )
        assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    ch03 = build_ch03()
    assert "export const chapter3: Chapter" in ch03
    assert ch03.count("kind: 'quiz'") == 4, ch03.count("kind: 'quiz'")
    assert ch03.count("kind: 'exercises'") == 4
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


if __name__ == "__main__":
    main()
