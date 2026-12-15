#!/usr/bin/env python3
"""assemble_eng8.py — the ENG RUN 15 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics chapter 8 'Kinetics: Force and Acceleration'
COMPLETE (2 of 2): 8.1 (mech801, orchestrator-writes after the 7th+8th empty
swarm deaths, 7,633 counted words) and 8.2 (mech802, same path, 6,387 counted
words). Builds ch-08.ts from the two wip parts byte-pass-through: both parts
carry the DLD slate palette under DIFFERENT const names (c81/c82,
value-identical) and disjoint helper families (mech8A/mech8B), so the only
assembly surgery is the section-const rename (openingBlocks/sec*Blocks/...
collide across seats), the Block[] annotation pass, and the import strip.
Rebuilds the book.ts swap (the planned ch.8 object replaced by the chapter8
import, STATUS refreshed). On the assemble_eng7.py pattern; the verifier
scripts/verify-eng-mech-ch08.ts covers both seats and the pin engine
scripts/pin_check_mech8.py is the shared engine (123/123 GREEN).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng8.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch08-wip")
CH08 = os.path.join(EM, "ch-08.ts")
BOOK = os.path.join(EM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

DLD = {"#ffffff", "#1e293b", "#334155", "#64748b", "#94a3b8",
       "#e2e8f0", "#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626"}

SECTION_CONSTS = ["openingBlocks", "sec1Blocks", "sec2Blocks", "sec3Blocks",
                  "sec4Blocks", "sec5Blocks", "sec6Blocks", "termsBlocks",
                  "formulaBlocks", "quizBlocks", "exerciseBlocks"]


def rename_section_consts(text: str, suffix: str) -> str:
    for name in SECTION_CONSTS:
        text = re.sub(rf"\b{name}\b", f"{name}{suffix}", text)
    return text


CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 8 "Kinetics: Force and Acceleration" —
 * COMPLETE (2 of 2).
 *
 * OPENED AND CLOSED AT ENG RUN 15 (2026-12-15, the 07:35 IST fire) under the
 * whole-chapter cadence: the verify-first ground was banked first (the pin
 * engine scripts/pin_check_mech8.py — 123/123 GREEN pre-prose, quiz keys
 * searched against all 21 banked keys of chs 1-7) and the master plan
 * docs/research/mech-ch08-wip/MECH_CH08_MASTER_PLAN.md committed before any
 * prose (the RUN 13 lost-plan lesson). The ground was REBUILT mid-run after
 * the ninth sandbox recycle erased the first ground commit locally (never
 * pushed; re-derived with identical numbers) — every stage now commit+pushed.
 *
 * The seats: 8.1 'The Kinetic Diagram Beside the Free-Body' (mech801, 7,633
 * counted words — the two-panel method, the W1 incline read a = 1.131395,
 * the W2 crest read N = 10374 = 0.7554 mg with the weightless speed
 * 24.261080, the W3 slab N-shift x = 0.254842, the W4 rod release alpha =
 * 3g/2L = 12.2625 with the dynamic pin reaction O_y = mg/4 = 14.715, the W5
 * rolling cylinder a = 2F/3m = 1.6 and the W6 pulley pair a = 3.773077,
 * quiz [0,0,1,1,4], 13 exercises) and 8.2 'Angular Momentum and the
 * Gyroscopic Glimpse' (mech802, 6,387 counted words — the straight-line
 * puck's constant L = 3.0 via r·sin(phi) = d, the bead's 0.384 both ways,
 * the disc/ring geometry lever 8.64 vs 17.28, the rate law L(t) = M·t, the
 * stool-rider conservation 5.25 rad s⁻¹ with the honest KE rise 8.4 →
 * 22.05 J, the clay capture 15 → 1.2857 J, the gyroscopic couple glimpse
 * C = I·ω_s·φ̇ = 15 N·m handed to Theory of Machines, quiz [0,0,2,2,3],
 * 13 exercises). Six body figures + two solution figures per seat, all
 * code-computed on the DLD slate.
 *
 * PROVENANCE: ground = the RUN 15 reference-scan-first pass (v9.2 amendment
 * 9): NCERT class XI keph104 'Laws of Motion' (REAL BOOK leg 1) + keph106
 * 'Systems of Particles and Rotational Motion' (REAL BOOK leg 2) + the Univ.
 * of Washington ME230 week7 planar-kinetics register (the Hibbeler Dynamics
 * ch.17 frame: the FBD + kinetic-diagram procedure, the three motion
 * species) + the aerostudents B&J 12e skeleton — logged in
 * docs/project/SOURCE_LOG.md under eng-mech-ch08-ground. Every ARITHMETIC
 * fact is brute-force pinned in scripts/pin_check_mech8.py (123/123 ALL
 * GREEN) and re-checked by scripts/verify-eng-mech-ch08.ts against the wip
 * parts. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item
 * and exercise below is OUR OWN. Both parts shipped on the DLD slate
 * palette (2284c81f) directly — no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 8.1 — from docs/research/mech-ch08-wip/part-mech801.ts        */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch08-wip/part-{name}.ts        */
/* (the part's c{p} palette + f{p} font + mech8{s}* helpers ride their  */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter8: Chapter = {\n"
        "  number: 8,\n"
        "  slug: 'kinetics-force-and-acceleration',\n"
        "  title: 'Kinetics: Force and Acceleration',\n"
        "  summary:\n"
        "    'Newton\\u2019s second law for particles and for rigid bodies in plane motion (translation, fixed-axis rotation, general plane motion with the kinetic diagram drawn beside the free-body diagram), angular momentum of a rigid body, and the gyroscopic effect named here and priced fully in Theory of Machines.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech801, lessonMech802],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def strip_part(name: str, suffix: str) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    if suffix:
        text = rename_section_consts(text, suffix)
    for cname in SECTION_CONSTS:
        actual = f"{cname}{suffix}"
        if not re.search(rf"^const {actual}: Block\[\] = \[", text, flags=re.M):
            text = re.sub(rf"^const {actual} = \[", f"const {actual}: Block[] = [", text, flags=re.M)
    stripped = re.sub(
        r"^import type \{ Lesson(, Block)? \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "", text, flags=re.M)
    assert "import type" not in stripped, f"part-{name}: import survived the strip"
    assert f"export const lessonM{name[1:]}" in stripped, f"part-{name}: lesson export missing"
    return stripped.strip("\n")


def job1_build_ch08() -> None:
    maps = {}
    for n in ("mech801", "mech802"):
        t = READ(os.path.join(WIP, f"part-{n}.ts"))
        m = re.search(r"^const c8\d = \{(.*?)^\}", t, flags=re.M | re.S)
        assert m, f"part-{n}: no palette block"
        maps[n] = dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", m.group(1)))
        assert re.search(r"^const f8\d = ", t, flags=re.M), f"part-{n}: no font line"
    assert len(set(map(lambda d: tuple(sorted(d.items())), maps.values()))) == 1, \
        f"the two parts' palettes are NOT value-identical: {maps}"
    print("  palette guard: c81/c82 value-identical (DLD slate), f81/f82 present")
    if os.path.exists(CH08) and os.environ.get("ASSEMBLE_ENG8_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH08} without ASSEMBLE_ENG8_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech801", "") + "\n"
        + PART_BANNER.format(n="8.2", name="mech802", p="82", s="B") + strip_part("mech802", "802") + "\n"
        + chapter_tail()
    )
    for sfx in ("802",):
        for name in SECTION_CONSTS:
            if not re.search(rf"\b{name}\b", READ(os.path.join(WIP, f"part-mech{sfx}.ts"))):
                continue
            assert out.count(f"const {name}{sfx}: Block[] = [") == 1, f"{sfx}: const {name}{sfx} not annotated exactly once"
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD
    assert not strays, f"ch-08.ts palette strays {sorted(strays)}"
    print(f"  palette census: {len(hexes)} DLD colors, 0 strays")
    WRITE(CH08, out)
    print(f"JOB 1: wrote {CH08} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-08'" in b:
        print("JOB 3: book.ts chapter8 swap already in (idempotent re-run)")
    else:
        anchor = "import { chapter7 } from './ch-07'"
        assert anchor in b, "book.ts: chapter7 import anchor not found"
        b = b.replace(anchor, anchor + "\nimport { chapter8 } from './ch-08'", 1)
        start = b.find("  {\n    number: 8,")
        end = b.find("  {\n    number: 9,")
        assert start > 0 and end > start, "book.ts: ch.8 object bounds not found"
        removed = b[start:end]
        for want in ("'The Kinetic Diagram Beside the Free-Body',",
                     "'Angular Momentum and the Gyroscopic Glimpse',"):
            assert want in removed, f"book.ts: ch.8 object lacks {want}"
        b = b[:start] + "  chapter8,\n\n" + b[end:]
        assert all(b.count(f"  chapter{i},\n") == 1 for i in range(1, 9)), \
            "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 15, 2026-12-15 — chs 1-8 COMPLETE:\n"
        " * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and\n"
        " * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural\n"
        " * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'\n"
        " * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'\n"
        " * 4/4 (RUNS 8-9); ch.6 'Virtual Work' 3/3 (21,334 words, RUN 11 +\n"
        " * the RUN 12/13 figure/VLM riders); ch.7 'Kinematics of Particles\n"
        " * and Rigid Bodies' 2/2 (RUNS 13-14, 13,484 words); ch.8 'Kinetics:\n"
        " * Force and Acceleration' CLOSED COMPLETE 2 of 2 THIS RUN — 8.1\n"
        " * 'The Kinetic Diagram Beside the Free-Body' (mech801, 7,633 counted\n"
        " * words), 8.2 'Angular Momentum and the Gyroscopic Glimpse' (mech802,\n"
        " * 6,387 counted words), both orchestrator-writes after the 7th+8th\n"
        " * empty swarm deaths, staged saves commit+pushed per stage; the ground\n"
        " * rebuilt after the ninth sandbox recycle; pin_check_mech8 123/123\n"
        " * (extended pre-prose); 2 chapters remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter8 into book.ts (planned object replaced; STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch08()
    job3_swap_book()
    for p in (CH08, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng8: done (files touched per amendment 7)")
