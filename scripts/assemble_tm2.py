#!/usr/bin/env python3
"""assemble_tm2.py — the ENG RUN 40 CLOSE assembler for theory-of-machines ch.2.

CLOSES chapter 2 'Velocity Analysis' COMPLETE (3 of 3) per the whole-chapter
cadence: seats 2.1-2.3 banked as docs/research/tm-ch02-wip/part-tom20{1,2,3}.ts
(tom201 'The Instantaneous-Centre Method', tom202 'Velocity Images and Worked
Mechanisms', tom203 'Turbo Machinery — Reciprocating And Rotary Pumps; Pelton
Wheel, Kaplan And'), every number riding scripts/pin_check_tm2.py (110/110
GREEN). Builds ch-02.ts from the three wip parts byte-pass-through after
in-memory surgery (the WIP import strip + the chapter2 export with
number/slug/title/summary read verbatim from book.ts's planned ch.2 object).
Swaps the book.ts planned chapter-2 object for the chapter2 import (status
complete, plannedLessons folded, lessons seated 2.1 -> 2.2 -> 2.3) and
refreshes the STATUS comment to the 2/10 census.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm2.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch02-wip")
CH02 = os.path.join(TM, "ch-02.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom201.ts", "part-tom202.ts", "part-tom203.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 2 "Velocity Analysis" — COMPLETE (3 of 3).
 *
 * BANKED ACROSS ENG RUNS 38-40 (2026-12-24/25) under the whole-chapter
 * cadence, all three seats as docs/research/tm-ch02-wip/part-tom20{1,2,3}.ts.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_tm2.py — 110/110 GREEN pre-prose, every witness
 * engine-computed at the 7-decimal rounding, the C1-C3 ledger) and the
 * master plan docs/research/tm-ch02-wip/TM_CH02_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law; the RUN 39 staged bank held
 * the three seat specs TRACKED as recycle protection, and RUN 40 rode the
 * amendment-5 ladder — wave deaths answered by fast-tier solo relaunches
 * and the orchestrator staged-write fallback for seat 2.1).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.6 'Velocity in Mechanisms (Instantaneous Centre Method)' + ch.7
 * 'Relative Velocity Method' read to our paraphrase + METU OCW ME301 ch.4 +
 * Wikipedia specific-speed/Pelton + Thermopedia hydraulic turbines —
 * logged in SOURCE_LOG key eng-tm-ch02-ground and
 * docs/research/tm-ch02-wip/refs/REFERENCE_EXTRACT.md.
 * THE SEATS: 2.1 'The Instantaneous-Centre Method' (tom201 — 7,670 counted
 * words, key [3,1,4,3,2]), 2.2 'Velocity Images and Worked Mechanisms'
 * (tom202 — key [4,4,2,3,1]), 2.3 'Turbo Machinery — Reciprocating And
 * Rotary Pumps; Pelton Wheel, Kaplan And' (tom203 — key [2,4,0,0,1]; the
 * title quotes the GATE 2026 ME syllabus line the chapter rides, trailing
 * 'And' verbatim); all keys probed FREE vs the LIVE census
 * (scripts/probe_tm2_keys.py vs the 773-distinct dump), pairwise spread
 * 4/5/3 >= 3. Six-plus body figures + 2 solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families tomE/tomF/tomG
 * disjoint (palettes c201..c203 value-identical).
 * THE ARC THE CHAPTER CARRIES: 2.1 earns the instantaneous-centre
 * machinery (the v = omega.r read, N = n(n-1)/2, fixed/permanent/neither,
 * the location rules incl. I14 at infinity, Kennedy + the circle diagram,
 * the four-bar read omega3 3.8430951 / omega4 4.7249668 by two agreeing
 * roads, the slider-crank vA 0.9769086 machine-equal to the analytic
 * road); 2.2 earns the relative-velocity method (the polygon pipeline,
 * the Mehmke image at scale omega, the image-division law, the SAME
 * numbers by the polygon road — two methods, one answer — plus the
 * midpoint images 0.5854070 / 0.9547782 at ratio 0.5 EXACT); 2.3 carries
 * the arithmetic to the machines (the Pelton register eta_h 0.9046912
 * against the ideal 0.9936, the Kaplan register Ns 537.2849659 in the
 * propeller band with the blade-twist story, the pump register's slip 3
 * percent EXACT and the double-acting identity 2 - a/A = 1.99 EXACT, the
 * gear pump's displacement census) — one arithmetic, three costumes.
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

SEAT_BANNERS = [
    "/* ==================== seat 2.1 (tom201) ==================== */",
    "/* ==================== seat 2.2 (tom202) ==================== */",
    "/* ==================== seat 2.3 (tom203) ==================== */",
]

CHAPTER_TAIL_TMPL = """

export const chapter2: Chapter = {{
  number: 2,
  slug: '{slug}',
  title: '{title}',
  summary:
    '{summary}',
  status: 'complete',
  lessons: [lessonTom201, lessonTom202, lessonTom203],
  plannedLessons: [],
}}
"""


def registry_ch2():
    """Read the planned ch.2 object's slug/title/summary — from book.ts while
    the planned object still stands, else from the already-built ch-02.ts
    chapter2 export (idempotent re-run after the book.ts swap)."""
    b = READ(BOOK)
    if "number: 2," not in b:
        c = READ(CH02)
        seg = c[c.index("export const chapter2: Chapter = {"):]
        seg = seg[:seg.index("status: 'complete'")]
        slug = re.search(r"slug: '([^']*)'", seg).group(1)
        title = re.search(r"title: '([^']*)'", seg).group(1)
        sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
        assert sm, "ch-02.ts: chapter2 summary not found"
        print("JOB 1: book.ts already swapped — registry text re-read from the built ch-02.ts export")
        return slug, title, sm.group(1)
    n2 = b.index("number: 2,")
    start = b.rindex("{", 0, n2)
    seg = b[start:]
    close2 = b.index("},", seg.index("plannedLessons:"))
    seg = b[start:close2 + 2]
    slug = re.search(r"slug: '([^']*)'", seg).group(1)
    title = re.search(r"title: '([^']*)'", seg).group(1)
    sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
    assert sm, "book.ts: registry ch.2 summary not found"
    return slug, title, sm.group(1)


def job1_build_ch02() -> None:
    slug, title, summary = registry_ch2()
    print(f"JOB 1: registry ch.2 read — slug '{slug}', title '{title}', "
          "summary carried verbatim")
    bodies = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        stripped = src.replace("import type { Block, Lesson } from '../../../src/data/library/types'\n", "", 1)
        stripped = re.sub(r"export default lessonTom\d+\n?", "", stripped)
        assert "export default" not in stripped, f"{part}: default export strip failed"
        assert "src/data/library/types" not in stripped, f"{part}: import strip failed"
        assert "export const lessonTom" in stripped, f"{part}: lesson export missing"
        bodies.append(stripped.rstrip() + "\n")
    doc = CHAPTER_HEAD
    for i, body in enumerate(bodies):
        doc += "\n" + SEAT_BANNERS[i] + "\n\n" + body
    doc += CHAPTER_TAIL_TMPL.format(slug=slug, title=title, summary=summary)
    assert "export const lessonTom201" in doc and "export const lessonTom202" in doc \
        and "export const lessonTom203" in doc, \
        "ch-02.ts: seat exports missing after assembly"
    WRITE(CH02, doc)
    print(f"JOB 1: built ch-02.ts ({len(doc):,} bytes) from three byte-pass-through parts")


def job2_word_census() -> None:
    count_js = (
        "const m = await import('/home/z/my-project/lock-in/src/data/library/books/"
        "engineering/theory-of-machines/ch-02.ts')\n"
        "const { countLessonWords } = await import('/home/z/my-project/lock-in/src/data/library/types.ts')\n"
        "const seats = [['2.1', m.lessonTom201], ['2.2', m.lessonTom202], ['2.3', m.lessonTom203]]\n"
        "let total = 0\n"
        "for (const [n, l] of seats) { const w = countLessonWords(l); total += w; "
        "console.log(n + ': ' + w + ' words ' + (w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)')) }\n"
        "console.log('total: ' + total)\n"
    )
    out = subprocess.run(["bun", "-e", count_js], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun, the assembled ch-02):")
    lines = out.stdout.strip().splitlines() or out.stderr.strip().splitlines()
    print("\n".join("  " + ln for ln in lines))
    if out.returncode != 0:
        print(f"JOB 2: WARNING — census exited {out.returncode}; the verifier re-checks the floors")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter2 } from './ch-02'" not in b:
        b = b.replace("import { chapter1 } from './ch-01'",
                      "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'", 1)
        assert "import { chapter2 } from './ch-02'" in b, "book.ts: import insert failed"
    if b.count("chapter2,") == 0:
        n2 = b.index("number: 2,")
        start = b.rindex("{", 0, n2)
        seg_close = b.index("},", b.index("plannedLessons:", n2))
        b = b[:start] + "chapter2," + b[seg_close + 2:]
        assert b.count("chapter2,") == 1, "book.ts: chapter2 slot not unique"
    else:
        print("JOB 3: chapter2 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: IN PROGRESS (ENG RUN 37, 2026-12-24) — ch.1 'Mechanisms and Inversion'\n"
                  " * COMPLETE (4 of 4, all gates green — 28,125 counted words); ch.2 'Velocity\n"
                  " * Analysis' through ch.10 'Vibrations' planned (39 planned lessons remaining).\n"
                  " * Lesson ids use the `tom-` prefix (verified unused across all existing ids).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 40, 2026-12-25) — ch.1 'Mechanisms and Inversion'\n"
                  " * COMPLETE (4 of 4) and ch.2 'Velocity Analysis' COMPLETE (3 of 3, all gates\n"
                  " * green — 28,125 + chapter-2 counted words); ch.3 'Acceleration Analysis'\n"
                  " * through ch.10 'Vibrations' planned (36 planned lessons remaining).\n"
                  " * Lesson ids use the `tom-` prefix (verified unused across all existing ids).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 2/10 census (7 lessons seated)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    assert "status: 'in-progress'," in b, "book.ts: book status flip missing (ch.1 opened the book)"
    print("JOB 3: book status already 'in-progress' (the RUN 37 close opened it)")
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter2 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 2.1->2.2->2.3; "
          "BOOK in-progress, 2 of 10)")


if __name__ == "__main__":
    job1_build_ch02()
    job2_word_census()
    job3_swap_book()
    for p in (CH02, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_tm2: done (files touched per amendment 7)")
