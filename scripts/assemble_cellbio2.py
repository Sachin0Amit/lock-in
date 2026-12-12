#!/usr/bin/env python3
"""assemble_cellbio2.py — the EXAM-GAP LANE RUN 11 assembler for the
LockIn Library: OPENS + CLOSES CELL-BIOLOGY chapter 2 'The Prokaryotic
Architecture' COMPLETE — builds ch-02.ts from the four wip parts (all
engines green: cell201 57/57 orchestrator-built engine, cell202 115/115,
cell203 55/55 orchestrator-built engine + orchestrator-written part,
cell204 118/118), swaps book.ts's planned ch.2 object for the shipped
chapter2, and refreshes the STATUS header.

  JOB 1  build src/.../biology/cell-biology/ch-02.ts (four lessons + chapter export)
  JOB 2  swap book.ts chapter2 + refresh STATUS comment

THE EXPANSION NOTE (record, don't silently trim — the run-3 precedent,
in reverse): the book plan's ch.2 plannedLessons carried THREE lines
('The Nucleoid and the Ribosomes', 'Attachment and Motion', 'The Plasmid
and the Endospore'); the chapter's own summary prices the cell
wall-and-peptidoglycan craft with the Gram stain, which the three titles
left HOMELESS — a direct NEET/medical-entrance staple. The exam-gap
mandate (include missing topics) added the second lesson 'The Wall and
the Gram Stain' (cell202) as the chapter's second seat; the whole planned
object is replaced at the swap, so the written TOC carries all four
lessons. Recorded here, in WORKLOG and in the pointer history.

Run:  cd /home/z/my-project && python3 scripts/assemble_cellbio2.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/biology/cell-biology")
WIP = os.path.join(ROOT, "docs/research/cellbio-ch02-wip")
CH02 = os.path.join(BOOK_DIR, "ch-02.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-cell201.ts", "part-cell202.ts", "part-cell203.ts", "part-cell204.ts"]
LESSONS = ["lessonCell201", "lessonCell202", "lessonCell203", "lessonCell204"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The small cell\u2019s honest completeness: the nucleoid as the gene region without a membrane; the ribosomes as the protein factories in their 70S size; the cell wall-and-peptidoglycan craft with the Gram stain as the physician\u2019s oldest quick test; the capsule, the fimbriae and the flagellum as the attachment-and-motion register; the plasmid as the small extra circle that carries resistance \u2014 the clinical and biotechnological consequences deferred to their owning books; and the endospore as survival\u2019s hardest form."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 2 "The Prokaryotic Architecture" (OPENED +
 * CLOSED COMPLETE by the EXAM-GAP LANE RUN 11, 2026-12-11 — the
 * ALL-SUBJECTS rotation slot 2: biology; the whole chapter as a
 * four-seat swarm, one lesson per seat, on the ch.1 shape).
 *
 * The four seats: 2.1 'The Nucleoid and the Ribosomes' (cell201 —
 * 57/57 orchestrator-built engine after the part-only relaunch; 9,906
 * words, 4 + 4 figures; the E. coli census cell 0.5 x 2 um ~ 0.39 fL,
 * the genome 4,639,221 bp -> 1.58 mm folded ~790 times, 4,288 genes,
 * the 70S = 50S + 30S census with the 2.5/1.6/0.9 MDa ledger and the
 * 1,542/2,904/120-nt rRNAs, ~20,000 ribosomes, the inclusion-body
 * gallery, the mesosome told honestly); 2.2 'The Wall and the Gram
 * Stain' (cell202 — 115/115; 9,530 words, 4 + 4 figures; the NAG-NAM
 * beta-1,4 backbone with the L-Ala-D-Glu-meso-DAP-D-Ala stem,
 * lysozyme 1922 / penicillin 1928, the 20-80 vs 2-7 nm Gram ledger,
 * the 1884 four-step stain, the 10-genre example census); 2.3
 * 'Attachment and Motion' (cell203 — 55/55, ORCHESTRATOR-WRITTEN after
 * two empty seat deaths; 6,015 words, 4 + 4 figures; the capsule/slime
 * census, fimbriae 3-10 nm x 100-500, the sex pilus, the ring census
 * L/P/MS/C vs MS/C, the MotA/MotB proton motor at 18,000 rpm, 25 um/s
 * = 12.5 body lengths/s, run-and-tumble with the Brownian honesty, the
 * -trichous grammar); 2.4 'The Plasmid and the Endospore' (cell204 —
 * 118/118; 8,118 words, 4 + 4 figures; the F/R/Col/Ti plasmid census
 * with the 28.9% pUC copy arithmetic, F+ x F- -> both F+, Cohn 1876,
 * the core/cortex/coat spore cross-section, Ca-DPA 5-15% of dry
 * weight, the 121 C autoclave standard, the one-in-one-out law).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch02-wip/pin_check_cell201.py
 * (123/123 GREEN) pins every number the chapter prints; the four quiz
 * keys [2,1,0,2,3] / [0,4,1,0,3] / [3,3,0,1,4] / [1,0,4,2,2] are
 * pairwise distinct, distinct from ch.1's four, and library-fresh
 * against the 395-tuple banked dump (statistics ch.4's reserved
 * [4,3,1,2,0] untouched). Engine law held: all four engines green
 * before assembly. The assembler keeps each seat's prefixed helpers
 * (cell2A..cell2D); the shipped lesson objects are byte-pass-through
 * from the parts.
 *
 * THE EXPANSION NOTE: the book plan's ch.2 plannedLessons carried
 * THREE lines; the chapter summary's wall-and-peptidoglycan/Gram
 * register was homeless in those titles, so the exam-gap mandate added
 * the second lesson (cell202). The whole planned object is replaced at
 * the swap; recorded here, in WORKLOG and in the pointer history (the
 * run-3 record-don't-trim precedent, in reverse).
 */

"""

CHAPTER_TAIL = """
export const chapter2: Chapter = {
  number: 2,
  slug: 'prokaryote-architecture',
  title: 'The Prokaryotic Architecture',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonCell201, lessonCell202, lessonCell203, lessonCell204],
}
""" % SUMMARY


def build_ch02() -> str:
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
    if "import { chapter2 } from './ch-02'" not in book:
        book = book.replace(
            "import { chapter1 } from './ch-01'",
            "import { chapter1 } from './ch-01'\nimport { chapter2 } from './ch-02'",
            1,
        )
    # 2) replace the inline planned ch.2 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 2,\n    slug: 'prokaryote-architecture',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter2,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 11, 2026-12-11) — ch.1 'The\n"
        " * Theory and the Tools' COMPLETE (4 written lessons, run 3) and ch.2\n"
        " * 'The Prokaryotic Architecture' COMPLETE (4 written lessons: 2.1-2.4,\n"
        " * with the wall-and-Gram expansion recorded in the ch-02 header);\n"
        " * chapters 3-9 planned. Lesson ids use the `cell-` prefix."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 3, 2026-11-30\) — ch\.1 'The\n \* Theory and the Tools' COMPLETE \(4 written lessons — the biology\n \* shelf's FIRST written lessons\); chapters 2-9 planned \(41 planned\n \* lessons\)\. Lesson ids use the `cell-` prefix \(verified unused across\n \* all existing lesson ids\)\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 0 and "exam-gap lane run 11, 2026-12-11" in book:
        n = 1  # already refreshed on a previous assembly (idempotent re-run)
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    ch02 = build_ch02()
    assert "export const chapter2: Chapter" in ch02
    assert ch02.count("kind: 'quiz'") == 4, ch02.count("kind: 'quiz'")
    assert ch02.count("kind: 'exercises'") == 4
    # the STATUS terminator law: the head comment closes exactly once
    assert ch02.count("*/") >= 2
    WRITE(CH02, ch02)
    print(f"[JOB 1] wrote {CH02} ({len(ch02):,} bytes, {ch02.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter2 imported, ch.2 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter2 } from './ch-02'" in book
    print(f"[census] chapter2 import present: {imp_ok}")
    print(f"[census] plannedLessons blocks left: {book.count('plannedLessons: [')}")
    print(f"[census] the three ch.2 planned lines gone: {all(line not in book for line in ['The Nucleoid and the Ribosomes', 'Attachment and Motion', 'The Plasmid and the Endospore'])}")


if __name__ == "__main__":
    main()
