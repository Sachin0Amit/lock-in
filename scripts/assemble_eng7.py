#!/usr/bin/env python3
"""assemble_eng7.py — the ENG RUN 14 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics chapter 7 'Kinematics of Particles and Rigid
Bodies' COMPLETE (2 of 2): 7.1 (mech701, RUN 13 orchestrator-writes after five
empty swarm deaths, 6,369 counted words) and 7.2 (mech702, RUN 14
orchestrator-writes after a sixth empty death, 7,115 counted words). Builds
ch-07.ts from the two wip parts byte-pass-through: both parts carry the DLD
slate palette under DIFFERENT const names (c71/c72, value-identical) and
disjoint helper families (mech7A/mech7B), so the only assembly surgery is the
section-const rename (openingBlocks/sec*Blocks/... collide across seats), the
Block[] annotation pass, and the import strip. Rebuilds the book.ts swap (the
planned ch.7 object replaced by the chapter7 import, STATUS refreshed). On the
assemble_eng6.py pattern; the verifier scripts/verify-eng-mech-ch07.ts covers
both seats (52/52 GREEN) and the pin engine scripts/pin_check_mech7.py is the
shared engine (87/87 GREEN).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng7.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch07-wip")
CH07 = os.path.join(EM, "ch-07.ts")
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
 * Engineering Mechanics — chapter 7 "Kinematics of Particles and Rigid
 * Bodies" — COMPLETE (2 of 2).
 *
 * OPENED AT RUN 13 and CLOSED AT RUN 14 (2026-12-14/15) under the
 * whole-chapter cadence: the ground was banked at RUN 13 (the pin engine
 * scripts/pin_check_mech7.py — 52 GREEN then, extended honestly pre-prose to
 * 87 GREEN this run before the 7.2 prose — and the keph106 rotation ground +
 * the SOURCE_LOG eng-mech-ch07-ground reference scan); seat 7.1 landed at
 * RUN 13 as ORCHESTRATOR-WRITES (the swarm wave died empty five times on the
 * degraded gateway — the RUN 12 precedent), staged saves under the v9.1 law;
 * seat 7.2 landed at RUN 14 the same way after a SIXTH empty swarm death at
 * launch, staged saves with commit+push after every stage (the RUN 13
 * three-rollback weather).
 *
 * The seats: 7.1 'Curvilinear Motion and Its Components' (mech701, 6,369
 * counted words — path variables, the rectangular composite, the n-t split
 * with the braking-car witness 8.544004 at 20.556045°, the polar register
 * with the Coriolis 24, quiz [3,0,2,4,1], 13 exercises) and 7.2 'General
 * Plane Motion: the Velocity Construction' (mech702, 7,115 counted words —
 * the three motion species, the relative-velocity construction on the
 * crank-slider with the TRIPLE CONSISTENCY v_B = −2.440275 via construction
 * AND calculus AND IC, the instantaneous center at (0.404674, 0.700916),
 * rolling without slipping with the chord method 6√2 = 8.485281, the 3-4-5
 * ladder both engines, quiz [0,2,4,1,3], 13 exercises). Six body figures
 * + three solution figures per seat, all code-computed on the DLD slate.
 *
 * PROVENANCE: ground = RUN 13's reference-scan-first pass (v9.2 amendment 9):
 * NCERT class XI keph103 'Motion in a Plane' (REAL BOOK leg 1) + keph106
 * 'Systems of Particles and Rotational Motion' downloaded/extracted (REAL
 * BOOK leg 2) + the Univ. of Stavanger DMS6021 rigid-body review (the Beer &
 * Johnston 10e register) + the Hibbeler Dynamics ch.12/16 registers via
 * WebSearch — logged in docs/project/SOURCE_LOG.md under eng-mech-ch07-ground.
 * Every ARITHMETIC fact is brute-force pinned in scripts/pin_check_mech7.py
 * (87/87 ALL GREEN) and re-checked by scripts/verify-eng-mech-ch07.ts (52/52)
 * against the wip parts. STUDY-NEVER-REPRODUCE absolute: every witness,
 * figure, quiz item and exercise below is OUR OWN. Both parts shipped on the
 * DLD slate palette (2284c81f) directly — no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 7.1 — from docs/research/mech-ch07-wip/part-mech701.ts        */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch07-wip/part-{name}.ts        */
/* (the part's c{p} palette + f{p} font + mech7{s}* helpers ride their  */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter7: Chapter = {\n"
        "  number: 7,\n"
        "  slug: 'kinematics-of-motion',\n"
        "  title: 'Kinematics of Particles and Rigid Bodies',\n"
        "  summary:\n"
        "    'Rectilinear and curvilinear motion in the plane, the n-t and r-theta components, relative motion, and then rigid-body plane motion decomposed into translation, rotation about a fixed axis and general plane motion — the absolute/relative-velocity construction. The mathematics shelf\\u2019s calculus and vectors are presupposed and cross-referenced.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech701, lessonMech702],\n"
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


def job1_build_ch07() -> None:
    maps = {}
    for n in ("mech701", "mech702"):
        t = READ(os.path.join(WIP, f"part-{n}.ts"))
        m = re.search(r"^const c7\d = \{(.*?)^\}", t, flags=re.M | re.S)
        assert m, f"part-{n}: no palette block"
        maps[n] = dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", m.group(1)))
        assert re.search(r"^const f7\d = ", t, flags=re.M), f"part-{n}: no font line"
    assert len(set(map(lambda d: tuple(sorted(d.items())), maps.values()))) == 1, \
        f"the two parts' palettes are NOT value-identical: {maps}"
    print("  palette guard: c71/c72 value-identical (DLD slate), f71/f72 present")
    if os.path.exists(CH07) and os.environ.get("ASSEMBLE_ENG7_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH07} without ASSEMBLE_ENG7_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech701", "") + "\n"
        + PART_BANNER.format(n="7.2", name="mech702", p="72", s="B") + strip_part("mech702", "702") + "\n"
        + chapter_tail()
    )
    for sfx in ("702",):
        for name in SECTION_CONSTS:
            if not re.search(rf"\b{name}\b", READ(os.path.join(WIP, f"part-mech{sfx}.ts"))):
                continue
            assert out.count(f"const {name}{sfx}: Block[] = [") == 1, f"{sfx}: const {name}{sfx} not annotated exactly once"
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD
    assert not strays, f"ch-07.ts palette strays {sorted(strays)}"
    print(f"  palette census: {len(hexes)} DLD colors, 0 strays")
    WRITE(CH07, out)
    print(f"JOB 1: wrote {CH07} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-07'" in b:
        print("JOB 3: book.ts chapter7 swap already in (idempotent re-run)")
    else:
        anchor = "import { chapter6 } from './ch-06'"
        assert anchor in b, "book.ts: chapter6 import anchor not found"
        b = b.replace(anchor, anchor + "\nimport { chapter7 } from './ch-07'", 1)
        start = b.find("  {\n    number: 7,")
        end = b.find("  {\n    number: 8,")
        assert start > 0 and end > start, "book.ts: ch.7 object bounds not found"
        removed = b[start:end]
        for want in ("'Curvilinear Motion and Its Components',",
                     "'General Plane Motion: the Velocity Construction',"):
            assert want in removed, f"book.ts: ch.7 object lacks {want}"
        b = b[:start] + "  chapter7,\n\n" + b[end:]
        assert all(b.count(f"  chapter{i},\n") == 1 for i in range(1, 8)), \
            "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 14, 2026-12-15 — chs 1-7 COMPLETE:\n"
        " * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and\n"
        " * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural\n"
        " * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'\n"
        " * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'\n"
        " * 4/4 (RUNS 8-9); ch.6 'Virtual Work' 3/3 (21,334 words, RUN 11 +\n"
        " * the RUN 12/13 figure/VLM riders); ch.7 'Kinematics of Particles\n"
        " * and Rigid Bodies' CLOSED COMPLETE 2 of 2 THIS RUN — 7.1 'Curvilinear\n"
        " * Motion and Its Components' (mech701, 6,369 counted words, RUN 13\n"
        " * orchestrator-writes after 5 empty swarm deaths), 7.2 'General Plane\n"
        " * Motion: the Velocity Construction' (mech702, 7,115 counted words,\n"
        " * RUN 14 orchestrator-writes after a 6th empty death); pin_check_mech7\n"
        " * 87/87 (extended pre-prose this run); verify-eng-mech-ch07 52/52;\n"
        " * 3 chapters remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter7 into book.ts (planned object replaced; STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch07()
    job3_swap_book()
    for p in (CH07, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng7: done (files touched per amendment 7)")
