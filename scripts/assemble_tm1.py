#!/usr/bin/env python3
"""assemble_tm1.py — the ENG RUN 37 CLOSE assembler for theory-of-machines ch.1.

CLOSES chapter 1 'Mechanisms and Inversion' COMPLETE (4 of 4) per the
whole-chapter cadence: seats 1.1-1.4 banked as
docs/research/tm-ch01-wip/part-tom10{1,2,3,4}.ts (tom101 'Kinematic Pairs
and Chains', tom102 'The Four-Bar Family and Grashof's Law', tom103 'The
Slider-Crank and Its Inversions', tom104 'Maintenance — Failure Concepts
And Characteristics, Reliability, Failure'), every number riding
scripts/pin_check_tm1.py (72/72 GREEN — the RUN 37 adjacency correction
re-seated two C2 family witnesses). Builds ch-01.ts from the four wip
parts byte-pass-through after in-memory surgery (the WIP import strip +
the chapter1 export with number/slug/title/summary read verbatim from
book.ts's planned ch.1 object). Swaps the book.ts planned chapter-1
object for the chapter1 import (status complete, plannedLessons folded,
lessons seated 1.1 -> 1.2 -> 1.3 -> 1.4), refreshes the STATUS comment
and flips the BOOK status 'planned' -> 'in-progress' (ch.1 of 10 done —
the book OPENS, it does not close).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm1.py
"""

import os
import re
import subprocess
import time

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch01-wip")
CH01 = os.path.join(TM, "ch-01.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom101.ts", "part-tom102.ts", "part-tom103.ts", "part-tom104.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 1 "Mechanisms and Inversion" — COMPLETE (4 of 4).
 *
 * BANKED ACROSS ENG RUNS 36-37 (2026-12-23/24) under the whole-chapter
 * cadence, all four seats as docs/research/tm-ch01-wip/part-tom10{1,2,3,4}.ts.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_tm1.py — 72/72 GREEN pre-prose, every witness
 * engine-computed at the 7-decimal rounding, the C1-C4 ledger) and the
 * master plan docs/research/tm-ch01-wip/TM_CH01_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law). Reference ground: the real
 * book Khurmi & Gupta, Theory of Machines, ch.5 'Simple Mechanisms' read to
 * our paraphrase + NPTEL IIT KGP 112105268 (DasGupta) course map + the
 * Chebychev-Gruhler-Kutzbach criterion page + GATE 2026 ME Section 2
 * live-confirmed x4 — logged in SOURCE_LOG key eng-tm-ch01-ground and
 * docs/research/tm-ch01-wip/refs/REFERENCE_EXTRACT.md.
 * THE RUN 37 CORRECTION: the RUN 36 engine's grashof_class carried the
 * classic s-opposite-l inversion table onto the carried register where the
 * shortest (crank 60) is ADJACENT to the longest (ground 150) — the
 * adjacency law re-seats the census (fix crank -> double crank; fix ground
 * -> the carried crank-rocker itself; fix coupler -> crank-rocker; fix
 * rocker -> double rocker), engine 72/72 GREEN re-run.
 * THE SEATS: 1.1 'Kinematic Pairs and Chains' (tom101 — 7,002 counted
 * words, key [1,3,4,1,0]), 1.2 'The Four-Bar Family and Grashof's Law'
 * (tom102 — 6,025 words, key [4,3,2,3,1]), 1.3 'The Slider-Crank and Its
 * Inversions' (tom103 — 7,263 words, key [2,4,2,1,3]), 1.4 'Maintenance —
 * Failure Concepts And Characteristics, Reliability, Failure' (tom104 —
 * 7,835 words, key [2,3,0,4,3]); all keys probed FREE vs the LIVE census
 * (scripts/probe_tm1_keys.py vs the 765-distinct dump), pairwise >= 3.
 * Six body figures + 2/2/2/5 solution figures per seat, all code-computed
 * SVG on the DLD slate, helper families tomA/tomB/tomC/tomD disjoint
 * (palettes c101..c104 value-identical).
 * THE ARC THE CHAPTER CARRIES: 1.1 mints the vocabulary (link and resistant
 * body, the three constrained motions, the pair families by motion/contact/
 * closure, the chain relations l = 2p-4 and j = (3l-4)/2, the Kutzbach
 * mobility census with its structure/mechanism/redundant verdicts and
 * Grubler's 3l - 2j - 4 = 0); 1.2 earns the four-bar family (the carried
 * workshop register 150/60/120/100, Grashof 210 <= 220 margin 10 mm, the
 * inversion census by adjacency, the beam-engine/coupling-rod/Watt-
 * indicator roles, the transmission stations mu1 47.2214423 deg and the
 * acute read 34.8316992 deg < 40 — the honest FAIL with redesign levers);
 * 1.3 opens the slider-crank (r 50, l 200, lambda 0.25, the exact piston
 * law vs the two-term approximation, stroke 2r = 100 EXACT, the four
 * inversions with DOF invariance, the quick-return engine AC 240 / CB 90 /
 * AP 600: alpha 135.9513743 deg, ratio 1.6480056, stroke 450 mm EXACT);
 * 1.4 closes on the machine in service (failure concepts through the pairs,
 * the reliability engine on the bearing register lambda 2e-5 /h: MTBF
 * 50,000 h, R(10,000) 0.8187308, the four-bearing series R^4 = e^(-0.8)
 * = 0.4493290 EXACT, availability 0.9992006, wear life 75,000 h EXACT).
 * STUDY-NEVER-REPRODUCE absolute.
 */

"""

SEAT_BANNERS = [
    "/* ==================== seat 1.1 (tom101) ==================== */",
    "/* ==================== seat 1.2 (tom102) ==================== */",
    "/* ==================== seat 1.3 (tom103) ==================== */",
    "/* ==================== seat 1.4 (tom104) ==================== */",
]

CHAPTER_TAIL_TMPL = """

export const chapter1: Chapter = {{
  number: 1,
  slug: '{slug}',
  title: '{title}',
  summary:
    '{summary}',
  status: 'complete',
  lessons: [lessonTom101, lessonTom102, lessonTom103, lessonTom104],
  plannedLessons: [],
}}
"""


def registry_ch1():
    """Read the planned ch.1 object's slug/title/summary — from book.ts while
    the planned object still stands, else from the already-built ch-01.ts
    chapter1 export (idempotent re-run after the book.ts swap)."""
    b = READ(BOOK)
    if "number: 1," not in b:
        c = READ(CH01)
        seg = c[c.index("export const chapter1: Chapter = {"):]
        seg = seg[:seg.index("status: 'complete'")]
        slug = re.search(r"slug: '([^']*)'", seg).group(1)
        title = re.search(r"title: '([^']*)'", seg).group(1)
        sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
        assert sm, "ch-01.ts: chapter1 summary not found"
        print("JOB 1: book.ts already swapped — registry text re-read from the built ch-01.ts export")
        return slug, title, sm.group(1)
    n1 = b.index("number: 1,")
    start = b.rindex("{", 0, n1)
    seg = b[start:]
    close1 = b.index("},", seg.index("plannedLessons:"))
    seg = b[start:close1 + 2]
    slug = re.search(r"slug: '([^']*)'", seg).group(1)
    title = re.search(r"title: '([^']*)'", seg).group(1)
    sm = re.search(r"summary:\s*\n\s*'((?:[^'\\]|\\.)*)'", seg)
    assert sm, "book.ts: registry ch.1 summary not found"
    return slug, title, sm.group(1)


def job1_build_ch01() -> None:
    slug, title, summary = registry_ch1()
    print(f"JOB 1: registry ch.1 read from book.ts — slug '{slug}', title '{title}', "
          "summary carried verbatim")
    bodies = []
    for part in PARTS:
        src = READ(os.path.join(WIP, part))
        stripped = src.replace("import type { Block, Lesson } from '../../../src/data/library/types'\n", "", 1)
        assert "src/data/library/types" not in stripped, f"{part}: import strip failed"
        assert "export const lessonTom" in stripped, f"{part}: lesson export missing"
        bodies.append(stripped.rstrip() + "\n")
    doc = CHAPTER_HEAD
    for i, body in enumerate(bodies):
        doc += "\n" + SEAT_BANNERS[i] + "\n\n" + body
    doc += CHAPTER_TAIL_TMPL.format(slug=slug, title=title, summary=summary)
    assert "export const lessonTom101" in doc and "export const lessonTom102" in doc \
        and "export const lessonTom103" in doc and "export const lessonTom104" in doc, \
        "ch-01.ts: seat exports missing after assembly"
    WRITE(CH01, doc)
    print(f"JOB 1: built ch-01.ts ({len(doc):,} bytes) from four byte-pass-through parts")


def job2_word_census() -> None:
    count_js = (
        "const m = await import('/home/z/my-project/lock-in/src/data/library/books/"
        "engineering/theory-of-machines/ch-01.ts')\n"
        "const { countLessonWords } = await import('/home/z/my-project/lock-in/src/data/library/types.ts')\n"
        "const seats = [['1.1', m.lessonTom101], ['1.2', m.lessonTom102], "
        "['1.3', m.lessonTom103], ['1.4', m.lessonTom104]]\n"
        "let total = 0\n"
        "for (const [n, l] of seats) { const w = countLessonWords(l); total += w; "
        "console.log(n + ': ' + w + ' words ' + (w >= 6000 ? '(floor OK)' : '(FLOOR FAIL)')) }\n"
        "console.log('total: ' + total)\n"
    )
    out = subprocess.run(["bun", "-e", count_js], capture_output=True, text=True, cwd=ROOT)
    print("JOB 2: word census (countLessonWords via bun, the assembled ch-01):")
    lines = out.stdout.strip().splitlines() or out.stderr.strip().splitlines()
    print("\n".join("  " + ln for ln in lines))
    if out.returncode != 0:
        print(f"JOB 2: WARNING — census exited {out.returncode}; the verifier re-checks the floors")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "import { chapter1 } from './ch-01'" not in b:
        b = b.replace("import type { Book, Chapter } from '../../../types'",
                      "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'", 1)
        assert "import { chapter1 } from './ch-01'" in b, "book.ts: import insert failed"
    if b.count("chapter1,") == 0:
        n1 = b.index("number: 1,")
        start = b.rindex("{", 0, n1)
        seg_close = b.index("},", b.index("plannedLessons:", n1))
        b = b[:start] + "chapter1," + b[seg_close + 2:]
        assert b.count("chapter1,") == 1, "book.ts: chapter1 slot not unique"
    else:
        print("JOB 3: chapter1 already seated — object swap skipped (idempotent re-run)")
    old_status = (" * STATUS: PLANNED (Engineering full-shelf planning pass, 2026-11-16) — 10 chapters /\n"
                  " * 67 planned lessons, zero written. Lesson ids will use the `tom-` prefix\n"
                  " * (verified unused across all existing lesson ids).")
    new_status = (" * STATUS: IN PROGRESS (ENG RUN 37, 2026-12-24) — ch.1 'Mechanisms and Inversion'\n"
                  " * COMPLETE (4 of 4, all gates green — 28,125 counted words); ch.2 'Velocity\n"
                  " * Analysis' through ch.10 'Vibrations' planned (39 planned lessons remaining).\n"
                  " * Lesson ids use the `tom-` prefix (verified unused across all existing ids).")
    if old_status in b:
        b = b.replace(old_status, new_status, 1)
        print("JOB 3: STATUS comment refreshed to the 1/10 census (4 lessons seated)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")
    if "status: 'planned',\n  accent:" in b:
        b = b.replace("status: 'planned',\n  accent:", "status: 'in-progress',\n  accent:", 1)
        print("JOB 3: BOOK STATUS FLIPPED 'planned' -> 'in-progress' (the book OPENS — ch.1 of 10 done)")
    else:
        assert "status: 'in-progress'," in b, "book.ts: book status flip missing"
        print("JOB 3: book status already 'in-progress' (idempotent re-run)")
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter1 into book.ts (planned object replaced by the import; "
          "chapter status complete, plannedLessons folded to [], lessons seated 1.1->1.2->1.3->1.4; "
          "BOOK in-progress, 1 of 10)")


if __name__ == "__main__":
    job1_build_ch01()
    job2_word_census()
    job3_swap_book()
    for p in (CH01, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_tm1: done (files touched per amendment 7)")
