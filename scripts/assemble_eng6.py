#!/usr/bin/env python3
"""assemble_eng6.py — the ENG RUN 11 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics chapter 6 'Virtual Work' COMPLETE (3 of 3):
6.1 (mech601, RUN 11 agent seat, 7,877 words), 6.2 (mech602, RUN 11 agent
seat, 7,305 words) and 6.3 (mech603, RUN 11 orchestrator-writes after the
wave seat died empty twice, 6,152 words). Builds ch-06.ts from the three wip
parts byte-pass-through: all three parts carry the DLD slate palette under
DIFFERENT const names (c61/c62/c63, value-identical) and disjoint helper
families (mech6A/6B/6C), so the only assembly surgery is the section-const
rename (openingBlocks/sec*Blocks/... collide across seats), the Block[]
annotation pass, and the import strip. Rebuilds the book.ts swap (the planned
ch.6 object replaced by the chapter6 import, STATUS refreshed). On the
assemble_eng5.py pattern; the verifier scripts/verify-eng-mech-ch06.ts is
hand-written (the pin engine scripts/pin_check_mech6.py is the shared engine
for all three seats, 39/39 GREEN).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng6.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch06-wip")
CH06 = os.path.join(EM, "ch-06.ts")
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
 * Engineering Mechanics — chapter 6 "Virtual Work" — COMPLETE (3 of 3).
 *
 * OPENED AND CLOSED in ENG RUN 11 (2026-12-14, the 01:35 IST fire) under the
 * whole-chapter cadence: the ground was banked at RUN 10 (the pin engine
 * scripts/pin_check_mech6.py — extended 39/39 GREEN this run before any
 * prose — and docs/research/MECH_CH06_MASTER_PLAN.md with the three seat
 * specs); RUN 11 launched the 3-seat wave, seats 6.1 and 6.2 landed
 * first-try as agent seats while seat 6.3 died empty twice (the
 * response-empty class) and was written by the orchestrator per the
 * pointer's second-empty-death law (the mech402/503 precedent), staged
 * saves under the v9.1 law, with the quiz answers re-seated to the pinned
 * key at integration.
 *
 * The seats: 6.1 'The Principle Stated and First Applied' (mech601, 7,877
 * words), 6.2 'Machines and Linked Bodies by Virtual Work' (mech602, 7,305
 * words) and 6.3 'The Potential-Energy Reading' (mech603, 6,152 words).
 * RUN 11 also extended the banked engine honestly pre-prose: the inverted
 * crest (d²V(0) = −W·armW = −8000 N·mm), the neutral rail finite-difference
 * checks, the spring-board value register (spring term 352.77547, weight
 * term −707.400451, V at q_eq −354.624981), the friction angle 5.711°, the
 * screw's actual effort 1064.339557 N and the pulley delta ratio 0.25.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9, banked RUN 10): the Chula 42-111 ch.6 'Virtual Work' chapter PDF (the
 * Boresi/Schmidt-register worked examples: bell crank, rod against smooth
 * wall, scissor mechanism, pulley-crank, pliers), the IIT Guwahati ME101
 * unit arc, and the Hibbeler Statics ch.11 + Beer & Johnston ch.10
 * registers, logged in docs/project/SOURCE_LOG.md under
 * eng-mech-ch06-ground. Every ARITHMETIC fact is brute-force pinned in
 * scripts/pin_check_mech6.py (39/39 ALL GREEN) and re-pinned by
 * scripts/verify-eng-mech-ch06.ts against THIS file. STUDY-NEVER-REPRODUCE
 * absolute: every witness, figure, quiz item and exercise below is OUR OWN.
 * All three parts shipped on the DLD slate palette (2284c81f) directly —
 * no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 6.1 — from docs/research/mech-ch06-wip/part-mech601.ts        */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch06-wip/part-{name}.ts        */
/* (the part's c{p} palette + f{p} font + mech6{s} helpers ride its own  */
/*  names — value-identical DLD slate, disjoint stems, no surgery)      */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter6: Chapter = {\n"
        "  number: 6,\n"
        "  slug: 'virtual-work',\n"
        "  title: 'Virtual Work',\n"
        "  summary:\n"
        "    'Statics without solving for reactions: the principle of virtual work stated honestly (a virtual displacement does no net work on an equilibrium system), applied to mechanisms, linked bodies and beams under moving loads, and the potential-energy stationarity reading — the elegant close of the statics half and the doorstep of analytical mechanics.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech601, lessonMech602, lessonMech603],\n"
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


def job1_build_ch06() -> None:
    maps = {}
    for n in ("mech601", "mech602", "mech603"):
        t = READ(os.path.join(WIP, f"part-{n}.ts"))
        m = re.search(r"^const c6\d = \{(.*?)^\}", t, flags=re.M | re.S)
        assert m, f"part-{n}: no palette block"
        maps[n] = dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", m.group(1)))
        assert re.search(r"^const f6\d = ", t, flags=re.M), f"part-{n}: no font line"
    assert len(set(map(lambda d: tuple(sorted(d.items())), maps.values()))) == 1, \
        f"the three parts' palettes are NOT value-identical: {maps}"
    print("  palette guard: c61..c63 value-identical (DLD slate), f61..f63 present")
    if os.path.exists(CH06) and os.environ.get("ASSEMBLE_ENG6_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH06} without ASSEMBLE_ENG6_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech601", "") + "\n"
        + PART_BANNER.format(n="6.2", name="mech602", p="62", s="B") + strip_part("mech602", "602") + "\n"
        + PART_BANNER.format(n="6.3", name="mech603", p="63", s="C") + strip_part("mech603", "603") + "\n"
        + chapter_tail()
    )
    for sfx in ("602", "603"):
        for name in SECTION_CONSTS:
            if not re.search(rf"\b{name}\b", READ(os.path.join(WIP, f"part-mech{sfx}.ts"))):
                continue
            assert out.count(f"const {name}{sfx}: Block[] = [") == 1, f"{sfx}: const {name}{sfx} not annotated exactly once"
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD
    assert not strays, f"ch-06.ts palette strays {sorted(strays)}"
    print(f"  palette census: {len(hexes)} DLD colors, 0 strays")
    WRITE(CH06, out)
    print(f"JOB 1: wrote {CH06} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-06'" in b:
        print("JOB 3: book.ts chapter6 swap already in (idempotent re-run)")
    else:
        anchor = "import { chapter5 } from './ch-05'"
        assert anchor in b, "book.ts: chapter5 import anchor not found"
        b = b.replace(anchor, anchor + "\nimport { chapter6 } from './ch-06'", 1)
        start = b.find("  {\n    number: 6,")
        end = b.find("  {\n    number: 7,")
        assert start > 0 and end > start, "book.ts: ch.6 object bounds not found"
        removed = b[start:end]
        for want in ("'The Principle Stated and First Applied',",
                     "'Machines and Linked Bodies by Virtual Work',",
                     "'The Potential-Energy Reading',"):
            assert want in removed, f"book.ts: ch.6 object lacks {want}"
        b = b[:start] + "  chapter6,\n\n" + b[end:]
        assert all(b.count(f"  chapter{i},\n") == 1 for i in range(1, 7)), \
            "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?planned\)\.\n", b, re.S)
    assert m, "STATUS comment not found in book.ts"
    new = (
        " * STATUS: IN-PROGRESS (ENG RUN 11, 2026-12-14 — chs 1-6 COMPLETE:\n"
        " * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and\n"
        " * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural\n"
        " * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'\n"
        " * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'\n"
        " * 4/4 (RUNS 8-9); ch.6 'Virtual Work' CLOSED COMPLETE 3 of 3 THIS\n"
        " * RUN — 6.1 'The Principle Stated and First Applied' (mech601,\n"
        " * 7,877 words, agent seat), 6.2 'Machines and Linked Bodies by\n"
        " * Virtual Work' (mech602, 7,305 words, agent seat), 6.3 'The\n"
        " * Potential-Energy Reading' (mech603, 6,152 words, orchestrator-\n"
        " * writes after the wave seat died empty twice); pin_check_mech6\n"
        " * 39/39 (extended pre-prose this run); verify-eng-mech-ch06 3-seat\n"
        " * + CLOSED-Z census green; 4 chapters remain planned).\n"
    )
    b = b[: m.start()] + new + b[m.end():]
    WRITE(BOOK, b)
    print("JOB 3: swapped chapter6 into book.ts (planned object replaced; STATUS refreshed)")


if __name__ == "__main__":
    job1_build_ch06()
    job3_swap_book()
    for p in (CH06, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng6: done (files touched per amendment 7)")
