#!/usr/bin/env python3
"""assemble_cellbio4.py — the EXAM-GAP LANE RUN 43 assembler for the
LockIn Library: OPENS + CLOSES CELL-BIOLOGY chapter 4 'The Endomembrane
System' COMPLETE — builds ch-04.ts from the five wip parts (all five
engines green: cell401 99/99, cell402 91/91, cell403 94/94, cell404
91/91, cell405 86/86 — THE FIRST-TRY FIVE-SEAT SWARM), swaps book.ts's
planned ch.4 object for the shipped chapter4, and refreshes the STATUS
header.

  JOB 1  build src/.../biology/cell-biology/ch-04.ts (five lessons + chapter export)
  JOB 2  swap book.ts chapter4 + refresh STATUS comment
  JOB 3  TOUCH the shipped files (the stale-payload law)

Run:  cd /home/z/my-project && python3 scripts/assemble_cellbio4.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/biology/cell-biology")
WIP = os.path.join(ROOT, "docs/research/cellbio-ch04-wip")
CH04 = os.path.join(BOOK_DIR, "ch-04.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-cell401.ts", "part-cell402.ts", "part-cell403.ts", "part-cell404.ts", "part-cell405.ts"]
LESSONS = ["lessonCell401", "lessonCell402", "lessonCell403", "lessonCell404", "lessonCell405"]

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
 * Cell Biology — chapter 4 "The Endomembrane System" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 43, 2026-12-22 — the ALL-SUBJECTS
 * rotation slot 2: biology; the whole chapter as a FIVE-seat swarm, one
 * lesson per seat, on the ch.1/ch.2/ch.3 shape — and THE FIRST-TRY
 * FIVE-SEAT SWARM: all five seats landed whole on first reports).
 *
 * The five seats: 4.1 'The Envelope and Its Pores' (cell401 — 99/99;
 * 8,987 words, 4 + 4 figures; the ~120 MDa NPC against the 4.3 MDa
 * ribosome (x28), ~30 nucleoporins x ~34 copies ~= ~1,000 subunits, the
 * ~40 nm central channel with the 22-25 nm NLS-gold import inside it,
 * the SV40 PKKKRKV NLS (7 residues, 4 lysines), the Ran-GTP gradient,
 * the lamina and the mitotic disassembly/reassembly); 4.2 'The Two
 * Faces of the ER' (cell402 — 91/91; 8,675 words, 4 + 3; the ER's
 * >50%-of-total-membrane register, the smooth face's three trades —
 * lipid manufacture with the flippase leaflet bookkeeping, the hepatic
 * P450 detox line at 57 functional human CYP genes, and the muscle's
 * sarcoplasmic reticulum with the 0.1 uM cytosol vs ~100 uM lumen
 * 1,000-fold Ca2+ ladder and SERCA); 4.3 'The Golgi's Sorting Craft'
 * (cell403 — 94/94; 9,903 words, 4 + 5; the 4-8 cisternae stack, the
 * en-bloc N-linked precursor Glc3Man9GlcNAc2 = 3+9+2 = 14 sugars on the
 * N-X-S/T sequon, the sequential station walk, the mannose-6-phosphate
 * tag with I-cell disease (mucolipidosis II) as the missing
 * GlcNAc-phosphotransferase branch, O-linked as the Golgi-only class);
 * 4.4 'Lysosomes and Vacuoles' (cell404 — 91/91; 9,602 words, 4 + 3;
 * the pH ladder 4.5-5.0 < ~5.5 < 7.2, the >50 hydrolase census, de
 * Duve's 1949 latency observation -> the 1955 naming -> the 1974 Nobel
 * 25 years on, Tay-Sachs as HEXA/GM2 with the ~1/30 Ashkenazi carrier
 * frequency, and the plant vacuole's 90% volume with its turgor
 * register); 4.5 'Membrane Assembly and Protein Targeting' (cell405 —
 * 86/86; 8,341 words, 4 + 3; the signal hypothesis — 15-30 residue
 * signal peptides, the SRP as one 7SL RNA + six proteins, the Sec61
 * translocon, Blobel's 1999 Nobel — the insulin arithmetic 110 -> 86
 * (the 24-aa signal) -> 51 = A(21)+B(30) with the C-peptide's 35, the
 * three coat families COPII/COPI/clathrin in their three directions,
 * the KDEL/KKXX retrieval tags, and the SNARE zipper).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch04-wip/pin_check_cell401.py
 * (ALL GREEN, pre-prose and re-run post-staging) pins every number the
 * chapter prints; the five quiz keys [0,2,0,4,3] / [0,2,4,2,1] /
 * [0,3,1,3,2] / [0,3,2,0,4] / [0,4,2,1,0] are pairwise distinct
 * (Hamming >= 3), distinct from ch.1's, ch.2's and ch.3's twelve (17
 * whole-book keys), and library-fresh against the live census. Engine
 * law held: all five engines green before assembly. The assembler keeps
 * each seat's prefixed helpers (cell4A..cell4E); the shipped lesson
 * objects are byte-pass-through from the parts.
 */

"""

CHAPTER_TAIL_HEAD = """
export const chapter4: Chapter = {
  number: 4,
  slug: 'endomembrane-system',
  title: 'The Endomembrane System',
  summary:
    '"""


SEAT_LETTER = {"part-cell401.ts": "A", "part-cell402.ts": "B", "part-cell403.ts": "C", "part-cell404.ts": "D", "part-cell405.ts": "E"}


def dedupe_helpers(text: str, part: str) -> str:
    """The five seats all cloned the exemplar's helper names (cell4Txt,
    r4, ...). Rename per seat with the run-1 assembler's letter law
    (cell1A..cell1D precedent): cell4Txt -> cell4ATxt .. cell4ETxt,
    r4 -> r4A .. r4E. Identifiers only (token-boundary, uppercase
    follower); string values and lesson ids ('cell-the-...', 'cell401')
    never match, so the lesson objects stay value-identical (the deep
    JSON pass-through check is unaffected)."""
    letter = SEAT_LETTER[part]
    text = re.sub(r"\bcell4(?=[A-Z])", f"cell4{letter}", text)
    text = re.sub(r"\br4\b", f"r4{letter}", text)
    return text


def build_ch04() -> str:
    book = READ(BOOK)
    m = re.search(r"  \{\n    number: 4,\n    slug: 'endomembrane-system',.*?\n  \},\n", book, flags=re.S)
    summary = "The endomembrane system\u2019s network."
    if m:
        sm = re.search(r"summary:\s*\n?\s*'((?:[^'\\]|\\.)*)'", m.group(0))
        if sm:
            summary = sm.group(1)
    tail = (
        CHAPTER_TAIL_HEAD
        + summary
        + "',\n  status: 'complete',\n  lessons: [lessonCell401, lessonCell402, lessonCell403, lessonCell404, lessonCell405],\n}\n"
    )
    blocks = []
    for idx, (part, lesson) in enumerate(zip(PARTS, LESSONS)):
        text = strip_import(READ(os.path.join(WIP, part)))
        text = dedupe_helpers(text, part)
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
    if "import { chapter4 } from './ch-04'" not in book:
        book = book.replace(
            "import { chapter3 } from './ch-03'",
            "import { chapter3 } from './ch-03'\nimport { chapter4 } from './ch-04'",
            1,
        )
    m = re.search(
        r"  \{\n    number: 4,\n    slug: 'endomembrane-system',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter4,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 43, 2026-12-22) — ch.1 'The\n"
        " * Theory and the Tools' COMPLETE (4 written lessons, run 3), ch.2\n"
        " * 'The Prokaryotic Architecture' COMPLETE (4, run 11), ch.3\n"
        " * 'Membranes and Transport' COMPLETE (4 written lessons: 3.1-3.4,\n"
        " * run 30) and ch.4 'The Endomembrane System' COMPLETE (5 written\n"
        " * lessons: 4.1-4.5, run 43); chapters 5-9 planned. Lesson ids use\n"
        " * the `cell-` prefix."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 30, 2026-12-18\) — ch\.1 'The\n"
        r" \* Theory and the Tools' COMPLETE \(4 written lessons, run 3\), ch\.2\n"
        r" \* 'The Prokaryotic Architecture' COMPLETE \(4, run 11\) and ch\.3\n"
        r" \* 'Membranes and Transport' COMPLETE \(4 written lessons: 3\.1-3\.4,\n"
        r" \* run 30\); chapters 4-9 planned\. Lesson ids use the `cell-` prefix\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 0 and "exam-gap lane run 43, 2026-12-22" in book:
        n = 1  # already refreshed on a previous assembly (idempotent re-run)
    assert n == 1, f"STATUS refresh matched {n} times (expected 1)"
    WRITE(BOOK, book)


def main() -> None:
    ch04 = build_ch04()
    assert "export const chapter4: Chapter" in ch04
    assert ch04.count("kind: 'quiz'") == 5, ch04.count("kind: 'quiz'")
    assert ch04.count("kind: 'exercises'") == 5
    assert ch04.count("*/") >= 2
    WRITE(CH04, ch04)
    print(f"[JOB 1] wrote {CH04} ({len(ch04):,} bytes, {ch04.count(chr(10)):,} lines)")
    swap_book()
    print("[JOB 2] book.ts swapped: chapter4 imported, ch.4 object replaced, STATUS refreshed")
    book = READ(BOOK)
    imp_ok = "import { chapter4 } from './ch-04'" in book
    print(f"[census] chapter4 import present: {imp_ok}")
    gone = all(
        line not in book
        for line in [
            "The Envelope and Its Pores",
            "The Two Faces of the ER",
            "The Golgi\u2019s Sorting Craft",
            "Lysosomes and Vacuoles",
            "Membrane Assembly and Protein Targeting",
        ]
    )
    print(f"[census] the five ch.4 planned lines gone: {gone}")
    # JOB 3: TOUCH the shipped files (the stale-payload law)
    for p in (CH04, BOOK):
        os.utime(p, None)
    print("[JOB 3] files TOUCHED")


if __name__ == "__main__":
    main()
