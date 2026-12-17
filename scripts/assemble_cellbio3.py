#!/usr/bin/env python3
"""assemble_cellbio3.py — the EXAM-GAP LANE RUN 30 assembler for the
LockIn Library: OPENS + CLOSES CELL-BIOLOGY chapter 3 'Membranes and
Transport' COMPLETE — builds ch-03.ts from the four wip parts (all four
engines green first-try: cell301 95/95, cell302 120/120, cell303 87/87,
cell304 112/112 — the wall broken after nine consecutive swarm deaths),
swaps book.ts's planned ch.3 object for the shipped chapter3, and
refreshes the STATUS header.

  JOB 1  build src/.../biology/cell-biology/ch-03.ts (four lessons + chapter export)
  JOB 2  swap book.ts chapter3 + refresh STATUS comment

The planned pool carried FOUR lines ('The Fluid Mosaic's Sea', 'The
Tonicity Arithmetic', 'The Pumps and the Gradient', 'Endocytosis and
Exocytosis'); all four seats landed whole — no expansion note needed
(the planned object is replaced at the swap exactly as planned).

Run:  cd /home/z/my-project && python3 scripts/assemble_cellbio3.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOK_DIR = os.path.join(ROOT, "src/data/library/books/biology/cell-biology")
WIP = os.path.join(ROOT, "docs/research/cellbio-ch03-wip")
CH03 = os.path.join(BOOK_DIR, "ch-03.ts")
BOOK = os.path.join(BOOK_DIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-cell301.ts", "part-cell302.ts", "part-cell303.ts", "part-cell304.ts"]
LESSONS = ["lessonCell301", "lessonCell302", "lessonCell303", "lessonCell304"]

SEEN: set = set()


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The boundary\u2019s craft: the fluid-mosaic model — phospholipid bilayer as the sea, proteins as the icebergs with their two orientations, cholesterol as the temperature\u2019s moderator; the selective permeability logic; passive transport\u2019s census (simple diffusion, osmosis with its tonicity arithmetic — hypotonic, isotonic, hypertonic in plant and animal cells; facilitated diffusion through channels and carriers); active transport\u2019s engine (the sodium-potassium pump as the nerve\u2019s battery charger, electrochemical gradients); and bulk transport — endocytosis and exocytosis as the cell\u2019s swallowing and shipping."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Cell Biology — chapter 3 "Membranes and Transport" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 30, 2026-12-18 — the ALL-SUBJECTS
 * rotation slot 2: biology; the whole chapter as a four-seat swarm, one
 * lesson per seat, on the ch.1/ch.2 shape — and THE FIRST-TRY SWARM:
 * all four seats landed whole on first reports after nine consecutive
 * fires of empty deaths).
 *
 * The four seats: 3.1 'The Fluid Mosaic's Sea' (cell301 — 95/95;
 * 9,026 words, 4 + 3 figures; the evidence chain Gorter-Grendel 1925
 * monolayer = 2x cell surface -> the bilayer, the ~7.5 nm unit membrane
 * inside the 7-10 nm band, Frye-Edidin 1970 human-mouse fusion mixed
 * ~40 min at 37 C and arrested below ~15 C, Singer & Nicolson 1972
 * Science 175:720-731, the amphipath self-assembly, integral vs
 * peripheral proteins with the 3 nm / 22-residue helix, the fluidity
 * census D ~ 1e-8 cm2/s = ~2 um/s lateral wander with FRAP, cholesterol
 * the ~1:1 moderator, and the permeability ladder O2 1e-2 > H2O 1e-3 >
 * glucose 1e-7 > Cl- 1e-10 cm/s); 3.2 'The Tonicity Arithmetic'
 * (cell302 — 120/120; 8,569 words, 4 + 3 figures; Fick J = D*A*dC/dx
 * with the 1.33e-14 mol/s worked census (the engine caught the spec's
 * dC gloss: 1e-4 mol/cm3 is 100 mM, honoured in prose), the x^2/(2D)
 * time law 0.5 s for 10 um vs 5.79 days for 1 cm, the tonicity matrix
 * plant turgid/flaccid/plasmolyzed x animal swell/normal/crenate, the
 * 0.9% NaCl = 154 mM = 308 mOsm/L standard, van't Hoff 0.3 M at 300 K
 * = 7.39 atm, the NCERT water potential Psi_s = -iCRT = -2.49 bar with
 * Psi_p +2.0 -> -0.49 bar, channels (AQP1 3e9 H2O/s) vs carriers
 * (1e2-1e4/s, saturable)); 3.3 'The Pumps and the Gradient' (cell303 —
 * 87/87; 7,826 words, 4 + 4 solution figures; the ion census Na 12/145
 * and K 140/4 mM, the 3 Na+ out / 2 K+ in per ATP pump with the
 * electrogenic audit 3-2=1 (Skou 1957, Nobel 1997), the Nernst ladder
 * E_K = 61.5 log10(4/140) = -95 mV, E_Na = +66.5 mV, the resting -70
 * between them, the honest 20-50% ATP-share band, SGLT1 2:1, SERCA 2
 * Ca/ATP, the lysosome's pH 4.5-5.0, the ouabain record, and the
 * physiology cross-reference); 3.4 'Endocytosis and Exocytosis'
 * (cell304 — 112/112; 7,742 words, 4 + 4 figures; the three
 * endocytoses, the LDL cycle — the ~22 nm particle, the 6-chain
 * clathrin triskelion, the 50-100 nm cage, the receptor's recycling,
 * Brown & Goldstein 1985, the ~6x FH audit — exocytosis regulated vs
 * constitutive, the ~50 nm synaptic vesicle's 5,000-10,000 molecules,
 * and the membrane-area balance 3.14e4 nm^2 per vesicle with the
 * 2.0e4/4.0e4 counters).
 *
 * THE PIN REGISTER: docs/research/cellbio-ch03-wip/pin_check_cell301.py
 * (80/80 GREEN, pre-prose and re-run post-fix) pins every number the
 * chapter prints; the four quiz keys [0,1,3,1,4] / [0,2,1,1,4] /
 * [0,1,4,3,0] / [0,1,2,4,1] are pairwise distinct, distinct from ch.1's
 * and ch.2's four (12 whole-book keys), and library-fresh against the
 * banked 960-key census (statistics ch.4's reserved [4,3,1,2,0]
 * untouched). Engine law held: all four engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (cell3A..cell3D);
 * the shipped lesson objects are byte-pass-through from the parts.
 *
 * THE CHAPTER NOTE: the planned pool carried exactly these FOUR lines
 * and all four seats landed whole — no expansion, no fold; the planned
 * object is replaced at the swap exactly as planned.
 */

"""

CHAPTER_TAIL = """
export const chapter3: Chapter = {
  number: 3,
  slug: 'membranes-and-transport',
  title: 'Membranes and Transport',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonCell301, lessonCell302, lessonCell303, lessonCell304],
}
""" % SUMMARY


def build_ch03() -> str:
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
    if "import { chapter3 } from './ch-03'" not in book:
        book = book.replace(
            "import { chapter2 } from './ch-02'",
            "import { chapter2 } from './ch-02'\nimport { chapter3 } from './ch-03'",
            1,
        )
    # 2) replace the inline planned ch.3 object with the shipped chapter
    m = re.search(
        r"  \{\n    number: 3,\n    slug: 'membranes-and-transport',.*?\n  \},\n",
        book,
        flags=re.S,
    )
    if m:
        book = book[: m.start()] + "  chapter3,\n" + book[m.end():]
    # else: already swapped (re-assembly)
    # 3) refresh the STATUS header comment
    new_status = (
        " * STATUS: IN-PROGRESS (exam-gap lane run 30, 2026-12-18) — ch.1 'The\n"
        " * Theory and the Tools' COMPLETE (4 written lessons, run 3), ch.2\n"
        " * 'The Prokaryotic Architecture' COMPLETE (4, run 11) and ch.3\n"
        " * 'Membranes and Transport' COMPLETE (4 written lessons: 3.1-3.4,\n"
        " * run 30); chapters 4-9 planned. Lesson ids use the `cell-` prefix."
    )
    book, n = re.subn(
        r" \* STATUS: IN-PROGRESS \(exam-gap lane run 11, 2026-12-11\) — ch\.1 'The\n"
        r" \* Theory and the Tools' COMPLETE \(4 written lessons, run 3\) and ch\.2\n"
        r" \* 'The Prokaryotic Architecture' COMPLETE \(4 written lessons: 2\.1-2\.4,\n"
        r" \* with the wall-and-Gram expansion recorded in the ch-02 header\);\n"
        r" \* chapters 3-9 planned\. Lesson ids use the `cell-` prefix\.",
        new_status.replace("\\", "\\\\"),
        book,
        count=1,
        flags=re.S,
    )
    if n == 0 and "exam-gap lane run 30, 2026-12-18" in book:
        n = 1  # already refreshed on a previous assembly (idempotent re-run)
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
    gone = all(
        line not in book
        for line in [
            "The Fluid Mosaic\u2019s Sea",
            "The Tonicity Arithmetic",
            "The Pumps and the Gradient",
            "Endocytosis and Exocytosis",
        ]
    )
    print(f"[census] the four ch.3 planned lines gone: {gone}")


if __name__ == "__main__":
    main()
