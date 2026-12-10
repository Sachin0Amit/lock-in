#!/usr/bin/env python3
"""assemble_qchem1.py — the EXAM-GAP LANE RUN 9 assembler for the LockIn Library.

CLOSES QUANTUM CHEMISTRY (chemistry shelf) chapter 1 'The Chemical Origins
of Quantum' COMPLETE: builds ch-01.ts from the five wip parts (all engines
green: qchemA 60/60, qchemB 85/85, qchemC 57/57, qchemD 58/58, qchemE 55/55;
pin_check_qchem1.py 128/128 GREEN pre-prose), swaps book.ts's planned ch.1
object for the shipped chapter1, and flips the book STATUS planned ->
in-progress.

  JOB 1  build src/.../chemistry/quantum-chemistry/ch-01.ts  (5 lessons + chapter export)
  JOB 2  swap book.ts chapter1 + flip STATUS planned -> in-progress
  JOB 3  asserts: the plannedLessons lines GONE from book.ts; the DLD slate
         11-hex census byte-honest in the shipped file; no lone backslash
         escapes; U+2212 present

Rotation note: this closes rotation slot 10 (chemistry/quantum-chemistry
ch.1) — the STATE-time chemistry-lane collision check was NEGATIVE (the
chemistry lane is on foundation-chemistry ch.4; quantum-chemistry is 8th
in their registry order). Consecutive-subjects law holds (run 8 physics ->
run 9 chemistry).

Run:  cd /home/z/my-project && python3 scripts/assemble_qchem1.py
"""

import os
import re

ROOT = "/home/z/my-project"
BOOKDIR = os.path.join(ROOT, "src/data/library/books/chemistry/quantum-chemistry")
WIP = os.path.join(ROOT, "docs/research/qchem-ch01-wip")
CH01 = os.path.join(BOOKDIR, "ch-01.ts")
BOOK = os.path.join(BOOKDIR, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-qchemA.ts", "part-qchemB.ts", "part-qchemC.ts", "part-qchemD.ts", "part-qchemE.ts"]
LESSONS = ["lessonQchemA", "lessonQchemB", "lessonQchemC", "lessonQchemD", "lessonQchemE"]

SEEN: set = set()
SLATE = {
    "#1e293b", "#334155", "#64748b", "#94a3b8", "#e2e8f0", "#059669",
    "#2563eb", "#7c3aed", "#d97706", "#dc2626", "#ffffff",
}


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


SUMMARY = (
    "The chemical origins of the quantum in five lessons: the four bench crisis registers "
    "(the photoelectron\u2019s ledger E = h\u03bd = \u03c6 + KE, thresholds 579.37/288.34/195.25 nm; the "
    "Einstein solid\u2019s 30.41%-and-92.07% census against the 3R ceiling; Balmer\u2019s 1885 "
    "arithmetic at 656.2852/486.2737/434.1719 nm; the blackbody recalled to the physics shelf\u2019s "
    "written owner); Bohr\u2019s chemical seed (the ladder E\u2099 = \u221213.598287/n\u00b2 eV, radii n\u00b2a\u2080, "
    "the series census from Lyman 121.568 nm to Pfund 7459.88 nm, the He\u207a/Li\u00b2\u207a Z\u00b2 rungs at "
    "54.3931/122.3846 eV, the Pickering coincidences); the wave honesty (\u03bb = 12.264/\u221aV \u00c5, the "
    "Davisson-Germer two-sided census 1.6495 vs 1.6690 \u00c5 within 1.2%, the standing-wave rings); "
    "the dual register (the photon\u2019s 1.3252\u00d710\u207b\u00b2\u2077 kg\u00b7m/s momentum at 500 nm, the "
    "confinement floor 3.4014 eV = KE\u2081/4, Born\u2019s \u03c8\u00b2); and the court scene \u2014 Franck-Hertz\u2019s "
    "4.9-V staircases paired with the 253.7 nm line at 4.8870 eV, Moseley\u2019s screened-Bohr "
    "K-alpha law (Fe 6377.7 vs 6404 eV, ratio 1.0021), Sommerfeld\u2019s \u03b1\u00b2 = 5.3251\u00d710\u207b\u2075 "
    "fine-structure margin. Official ground this fire: the GATE CY 2026 quantum register, "
    "CSIR-NET chemical sciences, and the NIST CODATA 2018 constants (all logged in SOURCE_LOG.md)."
)

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 1 "The Chemical Origins of Quantum" (OPENED
 * + CLOSED COMPLETE by the EXAM-GAP LANE RUN 9, the owner's internet-
 * research gap directive, the ALL-SUBJECTS rotation slot 10:
 * chemistry/quantum-chemistry — the book's FIRST written chapter; the
 * STATE-time chemistry-lane collision check was NEGATIVE, the chemistry
 * lane remaining on foundation-chemistry ch.4; authored three seats
 * orchestrator-solo after the gateway's empty-response wall ate the
 * swarm twice, two seats (B, D) landing green from their own seats, the
 * run-5/6/7/8 precedent extended).
 *
 * The five seats: 1.1 'The Crisis Registers' (qchemA — 60/60, the bench's
 * four registers, the photoelectric threshold ladder, the Einstein solid's
 * two census points, Balmer's 1885 arithmetic, key [1,3,2,0,4]); 1.2
 * 'Bohr's Chemical Seed' (qchemB — 85/85, the ladder + radii + series
 * census + hydrogenic ions + the Pickering coincidences, key [3,1,2,4,0]);
 * 1.3 'The Wave Honesty' (qchemC — 57/57, the standing-wave derivation,
 * the 12.264/√V census, the Davisson-Germer two-sided 1.2% agreement,
 * key [0,4,1,3,2]); 1.4 'The Dual Register' (qchemD — 58/58, the photon
 * ledger, the double-slit arithmetic, the confinement floor = KE_1/4,
 * key [4,2,0,3,1]); 1.5 'Experimental Facts in Favour of Bohr's Theory'
 * (qchemE — 55/55, the Franck-Hertz pairing, Moseley's screened law, the
 * Pickering identity, the α² fine-structure scale, key [2,4,1,0,3]).
 *
 * THE PIN REGISTER: docs/research/qchem-ch01-wip/pin_check_qchem1.py
 * (128/128 GREEN, run BEFORE any prose). Official ground this fire: the
 * GATE CY 2026 quantum register, CSIR-NET chemical sciences, the NIST
 * CODATA 2018 set, the NIST H ionization energy, and the standard X-ray
 * K-alpha reference energies. The assembler keeps each seat's prefixed
 * helpers (qchemA..qchemE) and its own palette consts (cA..cE — the DLD
 * slate census, byte-honest); the shipped lesson objects are
 * byte-pass-through from the parts.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */

"""

CHAPTER_TAIL = """
export const chapter1: Chapter = {
  number: 1,
  slug: 'origins-chemical',
  title: 'The Chemical Origins of Quantum',
  summary:
    '%s',
  status: 'complete',
  lessons: [lessonQchemA, lessonQchemB, lessonQchemC, lessonQchemD, lessonQchemE],
  plannedLessons: [],
}
""" % SUMMARY


def build_ch01() -> str:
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
    out = [CHAPTER_HEAD]
    for pre, _ in parts_out:
        out.append(pre)
    for _, body in parts_out:
        out.append(body)
    out.append(CHAPTER_TAIL)
    return "".join(out)


def swap_book() -> None:
    book = READ(BOOK)
    # 1) the import
    if "import { chapter1 } from './ch-01'" not in book:
        book = book.replace(
            "import type { Book, Chapter } from '../../../types'",
            "import type { Book, Chapter } from '../../../types'\nimport { chapter1 } from './ch-01'",
            1,
        )
    # 2) replace the inline planned ch.1 object with the shipped chapter (idempotent)
    m = re.search(r"  \{\n    number: 1,\n    slug: 'origins-chemical',.*?\n  \},\n", book, flags=re.S)
    if m:
        book = book[: m.start()] + "  chapter1,\n" + book[m.end():]
    assert "  chapter1,\n" in book, "chapter1 slot missing from book.ts"
    assert "'The Crisis Registers'" not in book, "plannedLessons line survived the swap"
    # 3) refresh STATUS header + flip the book-level status
    book = book.replace(
        " * STATUS: PLANNED (Chemistry full-shelf planning pass, 2026-11-16) \u2014 8 chapters /\n"
        " * 66 planned lessons, zero written. Lesson ids will use the `qchem-` prefix\n"
        " * (verified unused across all existing lesson ids).",
        " * STATUS: IN-PROGRESS (exam-gap lane RUN 9, 2026-12-10) \u2014 ch.1 'The Chemical\n"
        " * Origins of Quantum' COMPLETE (5/5 lessons, the ALL-SUBJECTS rotation\n"
        " * slot 10; the chemistry-lane collision check NEGATIVE at STATE time).\n"
        " * Chapters 2-8 planned. Lesson ids use the `qchem-` prefix (verified\n"
        " * unused across all existing lesson ids).",
    )
    book = book.replace("  status: 'planned',\n  accent: ['#818cf8', '#1e1b4b'],", "  status: 'in-progress',\n  accent: ['#818cf8', '#1e1b4b'],")
    assert "STATUS: IN-PROGRESS (exam-gap lane RUN 9" in book, "status header refresh failed"
    WRITE(BOOK, book)


def main() -> None:
    ch = build_ch01()
    # palette census assertion on the shipped bytes
    hexes = {h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", ch)}
    strays = hexes - SLATE
    assert not strays, f"non-slate hexes in the assembled chapter: {strays}"
    # escape law assertion: no lone backslash-letter outside latex: fields (\uXXXX escapes are valid)
    for i, line in enumerate(ch.split("\n")):
        if "latex: '" in line or line.strip().startswith("//") or line.strip().startswith("*"):
            continue
        scrubbed = re.sub(r"\\u[0-9a-fA-F]{4}", "", line)  # valid unicode escapes pass
        for m in re.finditer(r"\\[a-zA-Z]", scrubbed):
            pos = m.start()
            if pos > 0 and scrubbed[pos - 1] == "\\":
                continue  # already double
            raise AssertionError(f"lone backslash escape in ch-01.ts line {i + 1}: {line.strip()[:100]}")
    assert "\u2212" in ch, "U+2212 minus missing from the assembled chapter"
    WRITE(CH01, ch)
    print(f"ch-01.ts written: {len(ch)} chars, {len(PARTS)} lessons, slate census honest")
    swap_book()
    print("book.ts swapped: ch.1 -> complete, STATUS -> IN-PROGRESS, plannedLessons lines gone")


if __name__ == "__main__":
    main()
