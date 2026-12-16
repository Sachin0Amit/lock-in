#!/usr/bin/env python3
"""assemble_eng10.py — the ENG RUN 19 CLOSE assembler for the LockIn Library repo.

CLOSES engineering-mechanics chapter 10 'Lagrange's Equations and the Doorstep'
COMPLETE (4 of 4) — the BOOK-CLOSING chapter: 10.1 (mech1001, orchestrator-writes
RUN 17 after the 13th-15th empty swarm deaths), 10.2 (mech1002, orchestrator-writes
RUN 18 after the 16th+17th empty deaths), 10.3 (mech1003, orchestrator-writes RUN
18), 10.4 (mech1004, swarm-delivered RUN 17). Builds ch-10.ts from the four wip
parts byte-pass-through after in-memory surgery: the drift fix on the banked
1001/1004 seats (formula title/tex -> name/latex, quiz key -> answer, terms title
strip — the pointer's explicit prescription), the export renames to lessonMech1001
..1004 typed : Lesson, the id/prereq corrections the pointer names (1001 ->
mech-generalised-coordinates-constraints with the ch.6 prereqs — the RUN 17 draft
slugs were stale; 1004 -> mech-doorstep-rigid-to-deformable pointing at its
chapter siblings), the import strip on 1002/1003, the section-const suffixing
(1001's blocks are INLINE — no rename; 1002/1003/1004 carry
openingBlocks..exerciseBlocks) and the : Block[] annotation pass.
Also carries the RUN 19 named repairs + the P17/amendment-16 at-source SVG fixes
(the deferred audit debt: 88 findings fixed across three at-source rounds).
Rebuilds the book.ts swap (the planned ch.10 object replaced by the chapter10
import, STATUS refreshed to the BOOK-COMPLETE census, the book status ->
complete). On the assemble_eng9.py pattern.

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_eng10.py
"""

import os
import re
import subprocess
import time
import json

ROOT = "/home/z/my-project/lock-in"
EM = os.path.join(ROOT, "src/data/library/books/engineering/engineering-mechanics")
WIP = os.path.join(ROOT, "docs/research/mech-ch10-wip")
CH10 = os.path.join(EM, "ch-10.ts")
BOOK = os.path.join(EM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

DLD = {"#ffffff", "#1e293b", "#334155", "#64748b", "#94a3b8",
       "#e2e8f0", "#2563eb", "#059669", "#7c3aed", "#d97706", "#dc2626"}

SECTION_CONSTS = ["openingBlocks", "sec1Blocks", "sec2Blocks", "sec3Blocks",
                  "sec4Blocks", "sec5Blocks", "sec6Blocks", "termsBlocks",
                  "formulaBlocks", "quizBlocks", "exerciseBlocks"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 10 "Lagrange's Equations and the Doorstep" —
 * COMPLETE (4 of 4). THE BOOK-CLOSING CHAPTER.
 *
 * OPENED AND CLOSED AT ENG RUN 19 (2026-12-16/17, the 13:35 IST fire ridden
 * across the sandbox's roll-back-and-recycle wall) under the whole-chapter
 * cadence: the verify-first ground was banked first (the pin engine
 * scripts/pin_check_mech10.py — 78/78 GREEN pre-prose, 18 hand-slip roundings
 * caught before any prose was written; quiz keys searched against all 25
 * banked keys of chs 1-9, spread >= 3, pairwise distinct) and the master plan
 * docs/research/mech-ch10-wip/MECH_CH10_MASTER_PLAN.md committed before any
 * prose. The seats: 10.1 'Generalised Coordinates and Constraints' (mech1001,
 * orchestrator-writes at RUN 17 after the 13th-15th consecutive empty swarm
 * deaths), 10.2 'Lagrange's Equations, Derived and Worked' (mech1002,
 * orchestrator-writes at RUN 18 after the 16th+17th empty deaths, staged saves
 * per stage), 10.3 'The Synthesis: Four Formulations, One Mechanics'
 * (mech1003, orchestrator-writes at RUN 18), 10.4 'The Doorstep: from Rigid
 * to Deformable' (mech1004, the swarm seat that landed at RUN 17). Every
 * seat's counted words ride the countLessonWords floors (>= 6,000). Six body
 * figures + two solution figures per seat, all code-computed SVG on the DLD
 * slate, helper families mech10A/mech10B/mech10C/mech10D disjoint, palettes
 * value-identical.
 *
 * THE SYNTHESIS THE CHAPTER CARRIES: the ONE Atwood witness solved four ways
 * to the same digits (a = 0.430683 m s⁻² by Newton's three rows; v = 0.9281
 * m s⁻¹ by work-energy; v = 0.8614 m s⁻¹ by impulse-momentum; the equation of
 * motion by Lagrange), the formulation census (forces/reactions -> Newton;
 * speed-vs-position -> work-energy; speed-vs-time -> impulse-momentum;
 * constraint-heavy multi-body -> Lagrange), the rod promise re-read (omega =
 * sqrt(3g/L) = 4.952272 via energy = via Lagrange = the 8.1 number kept), and
 * the doorstep: the rigid model's sigma/eps/delta refusal priced on the
 * witness rod (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m -> 200 MPa /
 * 0.001 / 2.000 mm — Strength of Materials opens exactly here), the vibration
 * prototype pair (sqrt(g/L) = 3.501785 vs sqrt(k/m) = 14.1421 — same
 * mathematics), the mechanism door (the crank-slider's 1 dof NOW solvable by
 * Lagrange), the variational principle named honestly (delta-integral L dt =
 * 0 — one paragraph, no derivation), and the whole-book census close.
 *
 * PROVENANCE: ground = the RUN 17 reference-scan-first pass (v9.2 amendment
 * 9): MIT OCW 2.003SC (Vandiver) Lagrange register + the banked Chula 42-111
 * virtual-work REAL-BOOK register + IIT Guwahati ME101 — logged in
 * docs/project/SOURCE_LOG.md under eng-mech-ch10-ground. Every ARITHMETIC
 * fact is brute-force pinned in scripts/pin_check_mech10.py (78/78 ALL GREEN)
 * and re-checked by scripts/verify-eng-mech-ch10.ts against the assembled
 * chapter. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item
 * and exercise below is OUR OWN. All four seats shipped on the DLD slate
 * palette (2284c81f) directly — no migration needed at assembly. The assembly
 * surgery (RUN 19): the banked 1001/1004 seats' schema drift normalized
 * (formula title/tex -> name/latex, quiz key -> answer, terms title strip —
 * the pointer's explicit prescription, quiz KEYS unchanged), exports renamed
 * lessonMech1001..1004 typed : Lesson, the 1001 draft's stale prereq slugs
 * corrected to the live ch.6 ids, the 1004 id/prereqs pointed at its chapter
 * siblings, the 1002/1003 import lines stripped, the section consts suffixed
 * per seat (1001 inline — no rename), the : Block[] annotation pass; plus the
 * RUN 19 named repairs — the master plan's two 10.1 solution figures wired
 * (mech10AS1 the crank closure on L2-Q2, mech10AS2 the dof-count table on
 * L1-Q1, both builders banked in fix-mech1001-solution-figures.ts), the 10.3
 * four-panel read (mech10CF2, defined but never wired) wired after F1 with a
 * full in-panel layout rewrite banked in fix-mech10CF2.ts — and the P17/
 * amendment-16 audit debt paid at source (88 findings -> 0 across three
 * rounds: label/circle crossings moved clear, the F3 asin units slip that
 * rendered NaN coordinates repaired to an lpx = 138 px rod, off-canvas clips
 * re-homed, arrowheads pulled off the witness circle's text zone).
 */
/* ================================================================== */
/* lesson 10.1 — from docs/research/mech-ch10-wip/part-mech1001.ts      */
/* (blocks INLINE in the lesson object; helper family mech10A,         */
/*  palette c10A value-identical to the DLD slate — no surgery)         */
/* ================================================================== */
"""

PART_BANNER = """
/* ================================================================== */
/* lesson {n} — from docs/research/mech-ch10-wip/part-{name}.ts        */
/* (the part's {p} palette + {f} font + {fam}* helpers ride their      */
/*  own names — value-identical DLD slate, disjoint stems, no surgery)  */
/* ================================================================== */
"""


def rename_section_consts(text: str, suffix: str) -> str:
    for name in SECTION_CONSTS:
        text = re.sub(rf"\b{name}\b", f"{name}{suffix}", text)
    return text


def chapter_tail() -> str:
    return (
        "\nexport const chapter10: Chapter = {\n"
        "  number: 10,\n"
        "  slug: 'lagrange-and-the-doorstep',\n"
        "  title: 'Lagrange\\u2019s Equations and the Doorstep',\n"
        "  summary:\n"
        "    'Generalised coordinates, degrees of freedom and constraints; Lagrange\\u2019s equations of motion for holonomic systems derived from the virtual-work principle and worked on particles, pendulums and simple linkages — the analytical-mechanics doorway the register requires. The synthesis maps the whole book and the doorsteps: Strength of Materials (deformable statics), Theory of Machines (mechanism dynamics), Vibrations in Theory of Machines, and the mathematics shelf\\u2019s variational arc.',\n"
        "  status: 'complete',\n"
        "  lessons: [lessonMech1001, lessonMech1002, lessonMech1003, lessonMech1004],\n"
        "  plannedLessons: [],\n"
        "}\n"
    )


def fix_drift(text: str, seat: str) -> str:
    """Normalize the banked seats' schema drift (pointer prescription):
    formula title/tex -> name/latex, quiz key -> answer, terms title strip."""
    n_formula = len(re.findall(r"kind: 'formula', title: ", text))
    text = text.replace("kind: 'formula', title: ", "kind: 'formula', name: ")
    text = re.sub(r"(kind: 'formula', name: [^\n]*?)\btex: ", r"\1latex: ", text)
    n_terms = len(re.findall(r"\{ kind: 'terms', title: '[^']*', items: \[", text))
    text = re.sub(r"\{ kind: 'terms', title: '[^']*', items: \[", "{ kind: 'terms', items: [", text)
    n_key = len(re.findall(r"\bkey: (\d)", text))
    text = re.sub(r"\bkey: (\d)", r"answer: \1", text)
    print(f"  {seat} drift fix: {n_formula} formula title/tex -> name/latex, "
          f"{n_terms} terms title stripped, {n_key} quiz key -> answer")
    assert not re.search(r"(?<![a-z])tex: ", text), f"{seat}: tex survived"
    assert not re.search(r"\bkey: \d", text), f"{seat}: key survived"
    assert "kind: 'terms', title:" not in text, f"{seat}: terms title survived"
    return text


def strip_local_union(text: str, name: str) -> str:
    """Strip a local `type NAME =` union whose variants are '  | {...}' lines."""
    pat = rf"^type {name} =\n(?:  \|[^\n]*\n)+"
    new = re.sub(pat, "", text, flags=re.M)
    assert new != text, f"local type {name} union not found"
    assert f"type {name}" not in new, f"type {name} survived"
    return new


def strip_local_object_type(text: str, name: str) -> str:
    pat = rf"^type {name} = \{{\n(?:  [^\n]*\n)+?\}}\n"
    new = re.sub(pat, "", text, flags=re.M)
    assert new != text, f"local type {name} object not found"
    return new


def sub1(text: str, old: str, new: str, tag: str) -> str:
    n = text.count(old)
    assert n == 1, f"fix {tag}: expected 1 occurrence, found {n}"
    return text.replace(old, new)


def apply_repairs(name: str, text: str) -> str:
    """The RUN 19 named repairs, each with its own count guard."""
    if name == "mech1001":
        # repair 1 (the shell-display ghost): the mech10AHatch line READ as
        # `= ech10ALine(` through the Bash display layer, which eats the
        # two-char sequence bracket+m in tool OUTPUTS — a programmatic count
        # proves the part file carries the correct call, so there is nothing
        # to repair; the guard below documents the finding for the WORKLOG.
        assert text.count("= [" + "mech10ALine(") == 1, \
            "mech1001 repair 1: the hatch array literal is NOT intact — a real eat"
        print("  mech1001 repair 1: the Bash-display bracket-m-eat confirmed as a GHOST — "
              "the part file's hatch literal is intact (guard green)")
        # repair 2: the master plan's two solution figures (L1 dof-count table,
        # L2 crank closure) were never wired — insert the builders + wire them.
        snippet = READ(os.path.join(WIP, "fix-mech1001-solution-figures.ts"))
        idx = snippet.find("/* AS1 —")
        assert idx > 0, "fix snippet: AS1 marker not found"
        snippet = snippet[idx:]
        anchor = "/* F1 — the coordinate census, two panels. */"
        assert text.count(anchor) == 1, "mech1001 repair 2: F1 anchor not unique"
        text = text.replace(anchor, snippet + "\n" + anchor)
        l1_anchor = ("answer: 'd = 2; the pair (φ around the axis, z along the axis) — "
                     "one radius constraint only.' },")
        assert text.count(l1_anchor) == 1, "mech1001 repair 2: L1 Q1 answer anchor not unique"
        l1_new = ("answer: 'd = 2; the pair (φ around the axis, z along the axis) — "
                  "one radius constraint only.',\n"
                  "          figures: [{ caption: 'The dof-count table for the cylinder: "
                  "three raw coordinates, one radius constraint, d = 2, and the shipped "
                  "(φ, z) pair — the complete-and-independent audit the question asks for.', "
                  "svg: mech10AS2() }] },")
        text = text.replace(l1_anchor, l1_new)
        l2_anchor = "answer: 'x(30°) = 0.3824 m; x(120°) = 0.2374 m.' },"
        assert text.count(l2_anchor) == 1, "mech1001 repair 2: L2 Q2 answer anchor not unique"
        l2_new = ("answer: 'x(30°) = 0.3824 m; x(120°) = 0.2374 m.',\n"
                  "          figures: [{ caption: 'The crank closure at the two asked poses, "
                  "drawn to scale (1 m = 480 px): θ = 30° with φ = 9.5941° and x = 0.3824 m; "
                  "θ = 120° with φ = 16.7787° and x = 0.2374 m — one coordinate θ carrying "
                  "the whole chain, no constraint ever entering the arithmetic.', "
                  "svg: mech10AS1() }] },")
        text = text.replace(l2_anchor, l2_new)
        assert "svg: mech10AS1()" in text and "svg: mech10AS2()" in text, \
            "mech1001 repair 2: solution-figure wiring missing"
        print("  mech1001 repair 2: mech10AS1 (crank closure) wired on L2 Q2, "
              "mech10AS2 (dof-count table) wired on L1 Q1")
    if name == "mech1003":
        # repair 3: F2 (the Atwood four-panel read) was defined but never wired —
        # the prose already promises it ('the sections below walk each panel of
        # Figure 2 in turn'). The full in-panel layout rewrite rides the svg-fix
        # pass below; here the wiring goes in (the rewrite REPLACES the block).
        f1_line = ("  { kind: 'figure', caption: 'The four-engine map: the 10.2 Atwood at "
                   "the centre, and the four formulations of the whole book arranged around "
                   "it, each priced to reach a = 0.430683 m s⁻².', svg: mech10CF1() },")
        assert text.count(f1_line) == 1, "mech1003 repair 3: F1 figure line anchor not unique"
        f2_line = ("  { kind: 'figure', caption: 'The Atwood four-panel read: the same "
                   "witness priced by Newton (two tensions and a torque row), by work-energy "
                   "(speed from position, no time anywhere), by impulse-momentum (speed from "
                   "time, no position anywhere) and by Lagrange (one row, the tensions "
                   "retired) — the same digits from every direction.', svg: mech10CF2() },")
        text = text.replace(f1_line, f1_line + "\n" + f2_line)
        assert "svg: mech10CF2() }" in text, "mech1003 repair 3: F2 wiring missing"
        print("  mech1003 repair 3: mech10CF2 (the Atwood four-panel read) wired after F1, "
              "matching the prose's Figure 2 promise")
    return text


def apply_svg_fixes(name: str, text: str) -> str:
    """The RUN 19 P17/amendment-16 at-source fixes for the deferred audit debt.
    Every fix is a targeted geometry repair driven by the live audit findings.
    Targets carry the builders' literal Unicode glyphs where the part files
    carry glyphs, and the TS-level escapes where the parts carry escapes."""
    if name == "mech1001":
        text = sub1(text, "mech10ATxt(108, 62, 'Cartesian: (x, y)'", "mech10ATxt(108, 28, 'Cartesian: (x, y)'", "F1-L-title")
        text = sub1(text, "mech10ATxt(108, 82, 'carries x\\u00b2 + y\\u00b2 = L\\u00b2'", "mech10ATxt(108, 48, 'carries x\\u00b2 + y\\u00b2 = L\\u00b2'", "F1-L-sub")
        text = sub1(text, "mech10ATxt(108, 250, '2 coords", "mech10ATxt(108, 266, '2 coords", "F1-L-bottom")
        text = sub1(text, "mech10ATxt(430, 62, 'Angle read:", "mech10ATxt(430, 28, 'Angle read:", "F1-R-title")
        text = sub1(text, "mech10ATxt(430, 82, 'carries no constraint'", "mech10ATxt(430, 48, 'carries no constraint'", "F1-R-sub")
        text = sub1(text, "mech10ATxt(430, 250, '1 coord", "mech10ATxt(430, 266, '1 coord", "F1-R-bottom")
        # F3: the rod length fed Math.asin was 0.30*scale = 1.38 px (units slip)
        # -> asin(33) = NaN -> the piston label and the x-dim rendered off-canvas.
        text = sub1(text, "const phi = Math.asin((rpx * Math.sin(th)) / (0.30 * scale))",
                    "const lpx = 138\n  const phi = Math.asin((rpx * Math.sin(th)) / lpx)", "F3-nan")
        text = sub1(text, "const px = ax + 0.30 * scale * Math.cos(phi)",
                    "const px = ax + lpx * Math.cos(phi)", "F3-nan2")
        text = sub1(text, "mech10ATxt(cx2 + 10, cy2 - R2 - 12, 'lat'", "mech10ATxt(cx2 + 18, cy2 - R2 - 32, 'lat'", "F4-lat")
        text = sub1(text, "const ox = 210, oy = 220", "const ox = 224, oy = 220", "F5-ox")
        text = sub1(text, "mech10ATxt(ox + 14, oy + 4, 'B'", "mech10ATxt(ox + 16, oy + 24, 'B'", "F5-B")
    if name == "mech1002":
        text = sub1(text, "mech10BTxt(110, 118, 'released from rest'", "mech10BTxt(56, 200, 'released from rest'", "F2-rel")
        text = sub1(text, "mech10BTxt(110, 136, 'at θ = 20°'", "mech10BTxt(56, 218, 'at θ = 20°'", "F2-rel2")
        text = sub1(text, "mech10BTxt(180, 146, 'V = ½ky² − mgy'", "mech10BTxt(245, 150, 'V = ½ky² − mgy'", "F3-V")
        text = sub1(text, "mech10BTxt(180, 68, 'y from the unstretched length'", "mech10BTxt(180, 50, 'y from the unstretched length'", "F3-hd")
        text = sub1(text, "mech10BTxt(535, 68, 'y from equilibrium'", "mech10BTxt(535, 50, 'y from equilibrium'", "F3-hd2")
        text = sub1(text, "mech10BTxt(535, 170, 'V = ½ky²'", "mech10BTxt(570, 176, 'V = ½ky²'", "F3-V2")
        text = sub1(text, "mech10BBadge(px - 70, py + 66, 'T₁ 20.4814 N", "mech10BBadge(px - 90, py + 80, 'T₁ 20.4814 N", "F4-T1")
        text = sub1(text, "mech10BTxt(px, py + R + 22, 'I = 0.4 kg m², R = 0.15 m'", "mech10BTxt(px, py + 52, 'I = 0.4 kg m², R = 0.15 m'", "F4-I")
        text = sub1(text, "mech10BArrow(66, py + 24, 66, py - 6, c10B.teal, 2)", "mech10BArrow(46, py + 22, 46, py - 18, c10B.teal, 2)", "F4-arr2")
        text = sub1(text, "mech10BTxt(48, py + 42, 'rises'", "mech10BTxt(46, py + 34, 'rises'", "F4-rises")
        text = sub1(text, "mech10BTxt(320, py + 52, '3 kg'", "mech10BTxt(320, py + 54, '3 kg'", "F4-3kg")
        text = sub1(text, "mech10BArrow(330, py + 30, 330, py + 62, c10B.teal, 2)", "mech10BArrow(352, py + 30, 352, py + 62, c10B.teal, 2)", "F4-arr3")
        text = sub1(text, "mech10BTxt(352, py + 74, 'falls'", "mech10BTxt(366, py + 74, 'falls'", "F4-falls")
        text = sub1(text, "mech10BTxt(220, 96, 'Q_j = Fᵢ cos φ along the coordinate'", "mech10BTxt(205, 196, 'Q_j = Fᵢ cos φ along the coordinate'", "F5-q")
        text = sub1(text, "mech10BTxt(220, 120, 'the dot product reads the wage'", "mech10BTxt(205, 218, 'the dot product reads the wage'", "F5-wage")
    if name == "mech1003":
        text = sub1(text, "['many bodies, one coordinate?', 'Lagrange\\u2019s engine', 'M_eq ÿ = (m₂ − m₁)g'],",
                    "['constraint-heavy chain?', 'Lagrange\\u2019s engine', 'M_eq ÿ = (m₂ − m₁)g'],", "F5-q4")
        text = sub1(text, "mech10CTxt(610, 84, 'I = mL²/3 = 2.88 kg m²'", "mech10CTxt(585, 84, 'I = mL²/3 = 2.88 kg m²'", "F4-I")
        text = sub1(text, "mech10CTxt(610, 106, 'ω² = 3g/L = 24.525 s⁻²'", "mech10CTxt(585, 106, 'ω² = 3g/L = 24.525 s⁻²'", "F4-w")
        text = sub1(text, "mech10CTxt(610, 128, '½ × 2.88 × 24.525 = 35.316 J'", "mech10CTxt(585, 128, '½ × 2.88 × 24.525 = 35.316 J'", "F4-Ke")
        text = sub1(text, "mech10CTxt(610, 150, 'mgL/2 = 35.316 J'", "mech10CTxt(585, 150, 'mgL/2 = 35.316 J'", "F4-mg")
        text = sub1(text, "mech10CBadge(610, 190, 'the 8.1 promise kept'", "mech10CBadge(585, 190, 'the 8.1 promise kept'", "F4-badge")
        arrow = chr(109) + "ech10CArrow"
        text = sub1(text, f"{arrow}(240, 84, 320, 100, c10C.green, 2)", f"{arrow}(240, 84, 307, 100, c10C.green, 2)", "F1-arrow1")
        text = sub1(text, f"{arrow}(500, 84, 424, 100, c10C.green, 2)", f"{arrow}(500, 84, 433, 100, c10C.green, 2)", "F1-arrow2")
        text = sub1(text, f"{arrow}(240, 178, 320, 142, c10C.green, 2)", f"{arrow}(240, 178, 310, 142, c10C.green, 2)", "F1-arrow3")
        text = sub1(text, f"{arrow}(500, 178, 424, 142, c10C.green, 2)", f"{arrow}(500, 178, 430, 142, c10C.green, 2)", "F1-arrow4")
        # F2 (the Atwood four-panel read): full layout rewrite (the banked
        # panel-A text column overflowed its panel into panel B, 8 findings).
        anchor_a = "/* F2 — the Atwood four-panel read. */"
        anchor_b = "/* F3 — the census table drawing. */"
        ia, ib = text.find(anchor_a), text.find(anchor_b)
        assert 0 < ia < ib, "mech1003 F2 span not found"
        snippet = READ(os.path.join(WIP, "fix-mech10CF2.ts"))
        idx = snippet.find("function mech10CF2(): string {")
        assert idx > 0, "CF2 snippet: function marker not found"
        text = text[:ia] + snippet[idx:].rstrip("\n") + "\n\n" + text[ib:]
        print("  mech1003 svg-fix: mech10CF2 rewritten (title+facts grid, all in-panel)")
    return text


def strip_part(name: str, suffix: str, inline: bool) -> str:
    text = READ(os.path.join(WIP, f"part-{name}.ts"))
    if name == "mech1001":
        text = strip_local_union(text, "Block")
        assert not re.search(r"^import ", text, flags=re.M), "mech1001: unexpected import"
        text = fix_drift(text, name)
        text = text.replace("export const partMech1001 = {",
                            "export const lessonMech1001: Lesson = {")
        text = text.replace("  id: 'mech1001',",
                            "  id: 'mech-generalised-coordinates-constraints',")
        old_pr = "prerequisites: ['mech-virtual-work-craft', 'mech-constraints-and-machines'],"
        new_pr = "prerequisites: ['mech-virtual-work-principle', 'mech-potential-energy-reading'],"
        assert old_pr in text, "mech1001: stale prereq line not found"
        text = text.replace(old_pr, new_pr)
    if name == "mech1004":
        text = strip_local_union(text, "Mech10DBlock")
        text = strip_local_object_type(text, "Mech10DPart")
        text = fix_drift(text, name)
        n_ann = len(re.findall(r": Mech10DBlock\[\]", text))
        text = text.replace(": Mech10DBlock[]", ": Block[]")
        print(f"  mech1004: {n_ann} section-const annotations Mech10DBlock[] -> Block[]")
        text = text.replace("export const partMech1004: Mech10DPart = {",
                            "export const lessonMech1004: Lesson = {")
        text = text.replace("  id: 'mech1004',",
                            "  id: 'mech-doorstep-rigid-to-deformable',")
        old_pr = "prerequisites: ['mech1003', 'mech1002'],"
        new_pr = ("prerequisites: ['mech-four-formulations-one-mechanics', "
                  "'mech-lagrange-equations-derived-worked'],")
        assert old_pr in text, "mech1004: stale prereq line not found"
        text = text.replace(old_pr, new_pr)
        assert "Mech10D" not in text, "mech1004: Mech10D survived"
        assert "export const lessonMech1004: Lesson = {" in text, "mech1004: export rename missing"
    if name in ("mech1002", "mech1003"):
        stripped = re.sub(
            r"^import type \{ Lesson, Block \} from '\.\./\.\./\.\./src/data/library/types'\n",
            "", text, flags=re.M)
        assert stripped != text, f"part-{name}: import line not found"
        assert "import type" not in stripped, f"part-{name}: import survived the strip"
        text = stripped
    if suffix:
        text = rename_section_consts(text, suffix)
    if not inline:
        for cname in SECTION_CONSTS:
            actual = f"{cname}{suffix}"
            if not re.search(rf"^const {actual}: Block\[\] = \[", text, flags=re.M):
                text = re.sub(rf"^const {actual} = \[", f"const {actual}: Block[] = [", text, flags=re.M)
            assert re.search(rf"^const {actual}: Block\[\] = \[", text, flags=re.M), \
                f"part-{name}: const {actual} not annotated exactly once"
    text = apply_repairs(name, text)
    text = apply_svg_fixes(name, text)
    assert f"export const lessonM{name[1:]}: Lesson" in text, f"part-{name}: lesson export missing"
    return text.strip("\n")


def job1_build_ch10() -> None:
    # pre-guards: the pin engine re-run must stay green
    subprocess.run(["python3", "scripts/pin_check_mech10.py"], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print("  pre-guard: pin_check_mech10 78/78 ALL GREEN (subprocess exit 0)")
    # palette guard: all four palettes value-identical to the DLD slate
    pal_names = {"mech1001": "c10A", "mech1002": "c10B", "mech1003": "c10C", "mech1004": "c94"}
    for name, pal in pal_names.items():
        t = READ(os.path.join(WIP, f"part-{name}.ts"))
        m = re.search(rf"^const {pal} = \{{(.*?)^\}}", t, flags=re.M | re.S)
        assert m, f"part-{name}: no palette block"
        colors = dict(re.findall(r"(\w+):\s*['\"]#([0-9a-fA-F]{6})['\"]", m.group(1)))
        assert set(colors.values()) <= {c[1:] for c in DLD}, \
            f"part-{name}: palette {pal} carries non-DLD colors {sorted(set(colors.values()))}"
        assert re.search(r"^const (f10A|f10B|f10C|f94) = ", t, flags=re.M), f"part-{name}: no font line"
    print("  palette guard: c10A/c10B/c10C/c94 all DLD-slate subsets, fonts present")
    if os.path.exists(CH10) and os.environ.get("ASSEMBLE_ENG10_FORCE") != "1":
        raise SystemExit(f"refusing to overwrite an existing {CH10} without ASSEMBLE_ENG10_FORCE=1")
    out = (
        CHAPTER_HEAD
        + strip_part("mech1001", "", inline=True) + "\n"
        + PART_BANNER.format(n="10.2", name="mech1002", p="c10B", f="f10B", fam="mech10B")
        + strip_part("mech1002", "1002", inline=False) + "\n"
        + PART_BANNER.format(n="10.3", name="mech1003", p="c10C", f="f10C", fam="mech10C")
        + strip_part("mech1003", "1003", inline=False) + "\n"
        + PART_BANNER.format(n="10.4", name="mech1004", p="c94", f="f94", fam="mech10D")
        + strip_part("mech1004", "1004", inline=False) + "\n"
        + chapter_tail()
    )
    for sfx in ("1002", "1003", "1004"):
        for cname in SECTION_CONSTS:
            actual = f"{cname}{sfx}"
            if f"const {actual}" not in out:
                raise AssertionError(f"{sfx}: const {actual} missing from assembled output")
            assert out.count(f"const {actual}: Block[] = [") == 1, \
                f"{sfx}: const {actual} not annotated exactly once"
    for exp in ("lessonMech1001", "lessonMech1002", "lessonMech1003", "lessonMech1004"):
        assert out.count(f"export const {exp}: Lesson = {{") == 1, f"{exp} export not seated exactly once"
    hexes = set(h.lower() for h in re.findall(r"#[0-9a-fA-F]{6}", out))
    strays = hexes - DLD
    assert not strays, f"ch-10.ts palette strays {sorted(strays)}"
    print(f"  palette census: {len(hexes)} DLD colors, 0 strays")
    for trap in (r"(?<![a-z])tex: ", "kind: 'terms', title:"):
        assert not re.search(trap, out), f"ch-10.ts trap present: {trap}"
    assert not re.search(r"\bkey: \d", out), "ch-10.ts quiz key drift survived"
    WRITE(CH10, out)
    print(f"JOB 1: wrote {CH10} ({len(out.splitlines())} lines)")


def job2_word_census() -> dict:
    r = subprocess.run(["bun", "scripts/count_mech10_ch10.ts"],
                       capture_output=True, text=True)
    assert r.returncode == 0, f"word census failed: {r.stderr[-2000:]}"
    data = json.loads(r.stdout.strip().splitlines()[-1])
    for seat, w in data["seats"].items():
        assert w >= 6000, f"{seat} counted words {w} below the 6,000 floor"
    print(f"JOB 2: word census {data['seats']} — total {data['total']} (all seats over the 6,000 floor)")
    return data


def job3_swap_book(words: dict) -> None:
    b = READ(BOOK)
    if "from './ch-10'" in b:
        print("JOB 3: book.ts chapter10 swap already in (idempotent re-run)")
    else:
        anchor = "import { chapter9 } from './ch-09'"
        assert anchor in b, "book.ts: chapter9 import anchor not found"
        b = b.replace(anchor, anchor + "\nimport { chapter10 } from './ch-10'", 1)
        start = b.find("  {\n    number: 10,")
        assert start > 0, "book.ts: ch.10 planned object start not found"
        end_marker = "  },\n]"
        end = b.find(end_marker, start)
        assert end > start, "book.ts: ch.10 planned object end not found"
        removed = b[start:end + len("  },")]
        for want in ("'Generalised Coordinates and Constraints',",
                     "'Lagrange\\u2019s Equations, Derived and Worked',",
                     "'The Synthesis: Four Formulations, One Mechanics',",
                     "'The Doorstep: from Rigid to Deformable',"):
            assert want in removed, f"book.ts: ch.10 object lacks {want}"
        b = b[:start] + "  chapter10,\n" + b[end + len("  },\n"):]
        assert all(b.count(f"  chapter{i},\n") == 1 for i in range(1, 11)), \
            "book.ts: chapter slot duplication"
    m = re.search(r" \* STATUS: IN-PROGRESS.*?1 chapter remains planned\)\.\n", b, re.S)
    if m:
        s = words["seats"]
        new = (
            " * STATUS: COMPLETE (ENG RUN 19, 2026-12-16/17 — ALL TEN CHAPTERS:\n"
            " * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and\n"
            " * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural\n"
            " * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'\n"
            " * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'\n"
            " * 4/4 (RUNS 8-9); ch.6 'Virtual Work' 3/3 (21,334 words, RUN 11 +\n"
            " * the RUN 12/13 figure/VLM riders); ch.7 'Kinematics of Particles\n"
            " * and Rigid Bodies' 2/2 (RUNS 13-14, 13,484 words); ch.8 'Kinetics:\n"
            " * Force and Acceleration' 2/2 (RUN 15, 7,633 + 6,387 words);\n"
            " * ch.9 'Work, Energy and Impulse-Momentum' 2/2 (RUN 16, 6,183 +\n"
            " * 6,059 words); ch.10 'Lagrange's Equations and the Doorstep'\n"
            f" * CLOSED COMPLETE 4 of 4 THIS RUN — 10.1 'Generalised Coordinates\n"
            f" * and Constraints' ({s['10.1']:,} counted words), 10.2 'Lagrange's\n"
            f" * Equations, Derived and Worked' ({s['10.2']:,}), 10.3 'The\n"
            f" * Synthesis: Four Formulations, One Mechanics' ({s['10.3']:,}),\n"
            f" * 10.4 'The Doorstep: from Rigid to Deformable' ({s['10.4']:,}) —\n"
            f" * chapter total {words['total']:,} counted words; the pin engine\n"
            " * pin_check_mech10 78/78 GREEN pre-prose; the assembly normalized\n"
            " * the banked 1001/1004 schema drift per the pointer, corrected the\n"
            " * 1001 stale prereqs to the live ch.6 ids and seated the 1004\n"
            " * prereqs on its chapter siblings; THE BOOK IS COMPLETE — 10\n"
            " * chapters, 29 lessons).\n"
        )
        b = b[: m.start()] + new + b[m.end():]
        assert b.count("status: 'in-progress'") == 1, "book.ts: book status not unique"
        b = b.replace("status: 'in-progress'", "status: 'complete'", 1)
        WRITE(BOOK, b)
        print("JOB 3: swapped chapter10 into book.ts (planned object replaced; "
              "STATUS refreshed to the BOOK-COMPLETE census; book status -> complete)")
    else:
        print("JOB 3: STATUS comment pattern not found — the swap stands without the STATUS refresh (idempotent re-run)")


if __name__ == "__main__":
    job1_build_ch10()
    words = job2_word_census()
    job3_swap_book(words)
    for p in (CH10, BOOK):
        os.utime(p, None)
    time.sleep(1)
    print("assemble_eng10: done (files touched per amendment 7)")
