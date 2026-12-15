#!/usr/bin/env python3
"""assemble_eng9.py — the ENG RUN 16 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics chapter 9 'Work, Energy and Impulse-Momentum'
COMPLETE (2 of 2): 9.1 (mech901, orchestrator-writes after the 9th+10th empty
swarm deaths, 6,183 counted words) and 9.2 (mech902, same path, 6,059 counted
words). Builds ch-09.ts from the two wip parts byte-pass-through: both parts
carry the DLD slate palette under DIFFERENT const names (c91/c92,
value-identical) and disjoint helper families (mech9A/mech9B), so the only
assembly surgery is the section-const rename (openingBlocks/sec*Blocks/...
collide across seats), the Block[] annotation pass, and the import strip.
Rebuilds the book.ts swap (the planned ch.9 object replaced by the chapter9
import, STATUS refreshed). On the assemble_eng8.py pattern; the verifier
scripts/verify-eng-mech-ch09.ts covers both seats and the pin engine
scripts/pin_check_mech9.py is the shared engine (148/148 GREEN).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng9.py
"""

import os
import re
import time

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch09-wip")
CH09 = os.path.join(EM, "ch-09.ts")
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
 * Engineering Mechanics — chapter 9 "Work, Energy and Impulse-Momentum" —
 * COMPLETE (2 of 2).
 *
 * OPENED AND CLOSED AT ENG RUN 16 (2026-12-15, the 13:35 IST fire) under the
 * whole-chapter cadence: the verify-first ground was banked first (the pin
 * engine scripts/pin_check_mech9.py — 148/148 GREEN pre-prose, quiz keys
 * searched against all 23 banked keys of chs 1-8) and the master plan
 * docs/research/mech-ch09-wip/MECH_CH09_MASTER_PLAN.md committed before any
 * prose (the RUN 13 lost-plan lesson). The ground was RECOVERED mid-run after
 * the TENTH sandbox recycle rolled .git back to abecc725 (reset --hard to
 * origin/main bdba3522; every staged commit was pushed, nothing lost) — the
 * recycle-proofing law held: commit+push after every stage.
 *
 * The seats: 9.1 'The Work-Energy Engine' (mech901, 6,183 counted words —
 * the scalar engine's F-x integral, W1's 786.3856 J angled-pull read with the
 * zero-work census and v = 7.2406 m s⁻¹, the three named works with W5's
 * flywheel couple 376.991 J → ω = 17.7245 rad s⁻¹, the kinetic census with
 * the rolling split 282.528 + 141.264 = 423.792 J = mgh, the WE theorem as
 * Newton integrated with W2's braking ledger s = 66.6667 m and the reverse
 * read f = 4800 N, W3's fading-push trapezoid 900 − 300 = 600 J → v =
 * 6.9282 m s⁻¹, conservation with W4's spring swap x = 0.282843 m and W6's
 * KEPT PROMISE — the rod reaches vertical at ω = √(3g/L) = 4.952272 rad s⁻¹,
 * the exact number 8.1's W4 previewed by the acceleration route, K = 35.316 J
 * = mgL/2 with the parallel-axis split 26.487 + 8.829 — closed by the
 * formulation census, quiz [0,0,4,3,2], 13 exercises) and 9.2 'Linear and
 * Angular Impulse-Momentum' (mech902, 6,059 counted words — the F-t engine:
 * W1's catch J = 4 N·s with F_avg = 26.6667 N, W2's ramp pulse 120 N·s →
 * v = 3 m s⁻¹, the angular ledger with W3's brake t_stop = 12.5 s and the
 * swept θ = 187.5 rad verified via H²/(2MI), linear conservation with W4's
 * cart separation p = 600 N·s kept and the spring's +216 J release priced,
 * angular conservation with W5's turntable capture ω = 8.30769 rad s⁻¹ and
 * the honest −3.7385 J loss, the impact registers with W6's e = 0.8 drop
 * ladder and the two-body 0.5/3.0 m s⁻¹ split with the 11.25 J loss — closed
 * by the complete formulation census and the L6 hammer-pile relay
 * (√(2gh) = 5.4249 m s⁻¹, R = mgh/s = 49,050 N), quiz [0,1,0,3,4], 13
 * exercises). Six body figures + two solution figures per seat, all
 * code-computed on the DLD slate.
 *
 * PROVENANCE: ground = the RUN 16 reference-scan-first pass (v9.2 amendment
 * 9): NCERT class XI keph105 'Work, Energy and Power' (the REAL BOOK leg,
 * docs/research/mech-ch09-wip/keph105.pdf + .txt, 11,239 words) + the
 * Hibbeler Dynamics ch.14/18 + ch.15/19 registers (the UW ME230 week-plan
 * skeleton banked for ch.8) + the library's own ch.8 ground (keph104/
 * keph106) for the continuity ties — logged in docs/project/SOURCE_LOG.md
 * under eng-mech-ch09-ground. Every ARITHMETIC fact is brute-force pinned in
 * scripts/pin_check_mech9.py (148/148 ALL GREEN; it caught 11 hand-slip
 * roundings pre-prose) and re-checked by scripts/verify-eng-mech-ch09.ts
 * against the wip parts. STUDY-NEVER-REPRODUCE absolute: every witness,
 * figure, quiz item and exercise below is OUR OWN. Both parts shipped on the
 * DLD slate palette (2284c81f) directly — no migration needed at assembly.
 */
/* ================================================================== */
/* lesson 9.1 — from docs/research/mech-ch09-wip/part-mech901.ts        */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch09-wip/part-{name}.ts        */
/* (the part's c{p} palette + f{p} font + mech9{s}* helpers ride their  */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
"""


def chapter_tail() -> str:
    return (
        "\nexport const chapter9: Chapter = {\n"
        "  number: 9,\n"
        "  slug: 'work-energy-and-impulse',\n"
        "  title: 'Work, Energy and Impulse-Momentum',\n"
        "  summary:\n"
        "    'The energy formulation — work of a force and a couple, kinetic energy of bodies in plane motion, conservative forces and potential energy, conservation of energy and the work-energy relation — and the impulse-momentum formulation, linear and angular, impact of rigid bodies included. The formulation census the GATE register names: when each engine is the honest tool.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech901, lessonMech902],\n"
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


def job1_build_ch09() -> None:
    maps = {}
    for n in ("mech901", "mech902"):
        t = READ(os.path.join(WIP, f"part-{n}.ts"))
        m = re.search(r"^const c9\d = \{(.*?)^\}", t, flags=re.M | re.S)
        assert m, f"part-{n}: no palette block"
        maps[n] = dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", m.group(1)))
        assert re.search(r"^const f9\d = ", t, flags=re.M), f"part-{n}: no font line"
    assert len(set(map(lambda d: tuple(sorted(d.items())), maps.values()))) == 1, \
        f"the two parts' palettes are NOT value-identical: {maps}"
    print("  palette guard: c91/c92 value-identical (DLD slate), f91/f92 present")
    if os.path.exists(CH09) and os.environ.get("ASSEMBLE_ENG9_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH09} without ASSEMBLE_ENG9_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech901", "") + "\n"
        + PART_BANNER.format(n="9.2", name="mech902", p="92", s="B") + strip_part("mech902", "902") + "\n"
        + chapter_tail()
    )
    for sfx in ("902",):
        for name in SECTION_CONSTS:
            if not re.search(rf"\b{name}\b", READ(os.path.join(WIP, f"part-mech{sfx}.ts"))):
                continue
            assert out.count(f"const {name}{sfx}: Block[] = [") == 1, f"{sfx}: const {name}{sfx} not annotated exactly once"
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD
    assert not strays, f"ch-09.ts palette strays {sorted(strays)}"
    print(f"  palette census: {len(hexes)} DLD colors, 0 strays")
    WRITE(CH09, out)
    print(f"JOB 1: wrote {CH09} ({len(out.splitlines())} lines)")


def job3_swap_book() -> None:
    b = READ(BOOK)
    if "from './ch-09'" in b:
        print("JOB 3: book.ts chapter9 swap already in (idempotent re-run)")
    else:
        anchor = "import { chapter8 } from './ch-08'"
        assert anchor in b, "book.ts: chapter8 import anchor not found"
        b = b.replace(anchor, anchor + "\nimport { chapter9 } from './ch-09'", 1)
        start = b.find("  {\n    number: 9,")
        end = b.find("  {\n    number: 10,")
        assert start > 0 and end > start, "book.ts: ch.9 object bounds not found"
        removed = b[start:end]
        for want in ("'The Work-Energy Engine',", "'Linear and Angular Impulse-Momentum',"):
            assert want in removed, f"book.ts: ch.9 object lacks {want}"
        b = b[:start] + "  chapter9,\n\n" + b[end:]
        assert all(b.count(f"  chapter{i},\n") == 1 for i in range(1, 10)), \
            "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?planned\)\.\n", b, re.S)
    if m:
        new = (
            " * STATUS: IN-PROGRESS (ENG RUN 16, 2026-12-15 — chs 1-9 COMPLETE:\n"
            " * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and\n"
            " * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural\n"
            " * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'\n"
            " * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'\n"
            " * 4/4 (RUNS 8-9); ch.6 'Virtual Work' 3/3 (21,334 words, RUN 11 +\n"
            " * the RUN 12/13 figure/VLM riders); ch.7 'Kinematics of Particles\n"
            " * and Rigid Bodies' 2/2 (RUNS 13-14, 13,484 words); ch.8 'Kinetics:\n"
            " * Force and Acceleration' 2/2 (RUN 15, 7,633 + 6,387 words);\n"
            " * ch.9 'Work, Energy and Impulse-Momentum' CLOSED COMPLETE 2 of 2\n"
            " * THIS RUN — 9.1 'The Work-Energy Engine' (mech901, 6,183 counted\n"
            " * words), 9.2 'Linear and Angular Impulse-Momentum' (mech902, 6,059\n"
            " * counted words), both orchestrator-writes after the 9th+10th empty\n"
            " * swarm deaths, staged saves commit+pushed per stage; the ground\n"
            " * recovered after the tenth sandbox recycle; pin_check_mech9 148/148\n"
            " * (extended pre-prose); 1 chapter remains planned).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
        WRITE(BOOK, b)
        print("JOB 3: swapped chapter9 into book.ts (planned object replaced; STATUS refreshed)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")


if __name__ == "__main__":
    job1_build_ch09()
    job3_swap_book()
    for p in (CH09, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng9: done (files touched per amendment 7)")
