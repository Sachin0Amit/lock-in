#!/usr/bin/env python3
"""assemble_eng5.py — the ENG RUN 9 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics chapter 5 'Centroids, Centre of Gravity and
Moments of Inertia' COMPLETE (4 of 4): 5.1 (mech501, ENG RUN 8, 6,760 words),
5.2 (mech502, RUN 8, ~7,500 words), 5.3 (mech503, RUN 9 orchestrator-written,
6,080 words) and 5.4 (mech504, RUN 9 agent seat, 8,243 words). Builds ch-05.ts
from the four wip parts byte-pass-through: all four parts already carry the
DLD slate palette under DIFFERENT const names (c51..c54, value-identical) and
disjoint helper families (mech5A/5B/5C/5D), so the only assembly surgery is
the section-const rename (openingBlocks/sec*Blocks/... collide across seats),
the Block[] annotation pass, and the import strip. Rebuilds the book.ts swap
(the planned ch.5 object replaced by the chapter5 import, STATUS refreshed).
On the assemble_eng4.py pattern; the verifier scripts/verify-eng-mech-ch05.ts
is hand-written (no v-files in mech-ch05-wip — the pin engine
scripts/pin_check_mech5.py is the shared engine for all four seats).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng5.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch05-wip")
CH05 = os.path.join(EM, "ch-05.ts")
BOOK = os.path.join(EM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

DLD = {"#ffffff", "#1e293b", "#334155", "#64748b", "#94a3b8",
       "#e2e8f0", "#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626"}

# the cross-part shared section-array consts (503 carries one extra figure block)
SECTION_CONSTS = ["openingBlocks", "sec1Blocks", "sec2Blocks", "sec3Blocks",
                  "sec4Blocks", "sec5Blocks", "sec5FigBlocks", "sec6Blocks",
                  "sec7Blocks", "termsBlocks", "formulaBlocks", "quizBlocks",
                  "exerciseBlocks"]


def rename_section_consts(text: str, suffix: str) -> str:
    for name in SECTION_CONSTS:
        text = re.sub(rf"\b{name}\b", f"{name}{suffix}", text)
    return text


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 5 "Centroids, Centre of Gravity and Moments
 * of Inertia" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED across ENG RUNS 8-9 (2026-12-12..2026-12-13) under the
 * whole-chapter cadence: RUN 8 banked the reference-scan-first pass, the pin
 * engine (scripts/pin_check_mech5.py, 167 GREEN) and seats 5.1-5.2; RUN 9
 * closed the chapter — seat 5.4 landed first try as an agent seat while the
 * 5.3 wave seat died empty (the degraded-gateway law), so 5.3 was written by
 * the orchestrator per the pointer's launch law (the mech402/404 pattern),
 * one seat at a time, commit-and-push after each ALL GREEN.
 *
 * The seats: 5.1 'Centroids by Composite Parts' (mech501, 6,760 words),
 * 5.2 'Theorems of Pappus-Guldinus' (mech502), 5.3 'Moments of Inertia and
 * the Parallel-Axis Theorem' (mech503, 6,080 words) and 5.4 'Products of
 * Inertia and Principal Axes' (mech504, 8,243 words). RUN 9 carried TWO
 * BANKED-LITERAL CORRECTIONS at source (the honesty law): k_base
 * 151.547483 -> 151.547572 (true 6dp; the engine's RELATIVE tolerance had
 * let the hand-round slip through) and the quarter-circle centroidal
 * 3,600,577.094008 -> 3,600,577.094007 (true 6dp); the engine re-ran
 * 167/167 GREEN after the pin fix and spec-503 carries the annotation.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the live Beer & Johnston 9e ch.9 section register (9.1-9.13),
 * Hibbeler 14e appendix A (the composite-properties appendix) and the NPTEL
 * 112103108 centroid/inertia arc, with the library's written chs 1-4 as the
 * prerequisite base; logged in docs/project/SOURCE_LOG.md under
 * eng-mech-ground-ch05. Every ARITHMETIC fact is brute-force pinned in
 * scripts/pin_check_mech5.py (167/167 ALL GREEN) and re-pinned by
 * scripts/verify-eng-mech-ch05.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every witness, figure, quiz item and exercise below is OUR OWN.
 * All four parts shipped on the DLD slate palette (2284c81f) directly —
 * no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 5.1 — from docs/research/mech-ch05-wip/part-mech501.ts        */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch05-wip/part-{name}.ts        */
/* (the part's c{p} palette + f{p} font + mech5{s} helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter5: Chapter = {\n"
        "  number: 5,\n"
        "  slug: 'centroids-and-inertia',\n"
        "  title: 'Centroids, Centre of Gravity and Moments of Inertia',\n"
        "  summary:\n"
        "    'Centroids of lines, areas and volumes by integration and by composite parts; centres of gravity and mass; the theorems of Pappus-Guldinus; then area moments of inertia — rectangular and polar, parallel-axis and radius of gyration, products of inertia and Mohr-style principal axes — the geometric treasury every later beam, column and rotation analysis draws from.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech501, lessonMech502, lessonMech503, lessonMech504],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_part(name: str, suffix: str) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    if suffix:
        text = rename_section_consts(text, suffix)
    for cname in SECTION_CONSTS:
        actual = f"{cname}{suffix}"
        text = re.sub(rf"^const {actual} = \[", f"const {actual}: Block[] = [", text, flags=re.M)
    stripped = re.sub(
        r"^import type \{ Lesson(, Block)? \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonM{name[1:]}" in stripped, f"part-{name}: lesson export missing"
    return stripped.strip("\n")


def job1_build_ch05() -> None:
    # palette value-identity guard across the four parts (they stay as separate consts)
    maps = {}
    for n in ("mech501", "mech502", "mech503", "mech504"):
        t = READ(os.path.join(WIP, f"part-{n}.ts"))
        m = re.search(r"^const c5\d = \{(.*?)^\}", t, flags=re.M | re.S)
        assert m, f"part-{n}: no palette block"
        maps[n] = dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", m.group(1)))
        assert re.search(r"^const f5\d = ", t, flags=re.M), f"part-{n}: no font line"
    assert len(set(map(lambda d: tuple(sorted(d.items())), maps.values()))) == 1, \
        f"the four parts' palettes are NOT value-identical: {maps}"
    print("  palette guard: c51..c54 value-identical (DLD slate), f51..f54 present")
    if os.path.exists(CH05) and os.environ.get("ASSEMBLE_ENG5_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH05} without ASSEMBLE_ENG5_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech501", "") + "\n"
        + PART_BANNER.format(n="5.2", name="mech502", p="52", s="B") + strip_part("mech502", "502") + "\n"
        + PART_BANNER.format(n="5.3", name="mech503", p="53", s="C") + strip_part("mech503", "503") + "\n"
        + PART_BANNER.format(n="5.4", name="mech504", p="54", s="D") + strip_part("mech504", "504") + "\n"
        + chapter_tail()
    )
    for sfx in ("502", "503", "504"):
        for name in SECTION_CONSTS:
            if not re.search(rf"\b{name}\b", READ(os.path.join(WIP, f"part-mech{sfx}.ts"))):
                continue
            assert out.count(f"const {name}{sfx}: Block[] = [") == 1, f"{sfx}: const {name}{sfx} not annotated exactly once"
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD
    assert not strays, f"ch-05.ts palette strays {sorted(strays)}"
    print(f"  palette census: {len(hexes)} DLD colors, 0 strays")
    WRITE(CH05, out)
    print(f"JOB 1: wrote {CH05} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-05'" in b:
        print("JOB 3: book.ts chapter5 swap already in (idempotent re-run)")
        return
    anchor = "import { chapter4 } from './ch-04'"
    assert anchor in b, "book.ts: chapter4 import anchor not found"
    b = b.replace(anchor, anchor + "\nimport { chapter5 } from './ch-05'", 1)
    start = b.find("  {\n    number: 5,")
    end = b.find("  {\n    number: 6,")
    assert start > 0 and end > start, "book.ts: ch.5 object bounds not found"
    removed = b[start:end]
    for want in ("'Centroids by Composite Parts',", "'Theorems of Pappus-Guldinus',",
                 "'Moments of Inertia and the Parallel-Axis Theorem',",
                 "'Products of Inertia and Principal Axes',"):
        assert want in removed, f"book.ts: ch.5 object lacks {want}"
    b = b[:start] + "  chapter5,\n\n" + b[end:]
    assert all(b.count(f"  chapter{i},\n") == 1 for i in range(1, 6)), \
        "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 9, 2026-12-13 — chs 1-5 COMPLETE: ch.1\n"
        " * 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and Rigid-Body\n"
        " * Equilibrium' 2/2 (20,068 words); ch.3 'Structural Analysis' 3/3\n"
        " * (31,752 words); ch.4 'Friction and Its Applications' 4/4; ch.5\n"
        " * 'Centroids, Centre of Gravity and Moments of Inertia' CLOSED\n"
        " * COMPLETE 4 of 4 THIS RUN — 5.1 'Centroids by Composite Parts'\n"
        " * (mech501, RUN 8), 5.2 'Theorems of Pappus-Guldinus' (mech502,\n"
        " * RUN 8), 5.3 'Moments of Inertia and the Parallel-Axis Theorem'\n"
        " * (mech503, RUN 9 orchestrator-writes after the wave seat died empty),\n"
        " * 5.4 'Products of Inertia and Principal Axes' (mech504, RUN 9 agent\n"
        " * seat); pin_check_mech5 167/167 with TWO banked-literal corrections\n"
        " * (k_base 151.547572, quarter centroidal ...094007); verify-eng-mech-ch05\n"
        " * 4-seat + CLOSED-Z census green; 5 chapters remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter5 into book.ts (planned object replaced; STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch05()
    job3_swap_book()
    for p in (CH05, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng5: done (files touched per amendment 7)")
