#!/usr/bin/env python3
"""assemble_fphys5.py — the CHEMISTRY LANE RUN 19 assembler.

CLOSES PHYSICAL-CHEMISTRY chapter 5 'Electrochemistry (the fold)' COMPLETE:
builds ch-05.ts from the five wip parts (all five harnesses green:
v-fphys501 47 · v-fphys502 52 · v-fphys503 50 · v-fphys504 83 ·
v-fphys505 51 — 283 checks), swaps book.ts's planned ch.5 object for the
shipped chapter5, folds the plannedLessons block out, and refreshes the
STATUS header.

  JOB 1  build src/.../physical-chemistry/ch-05.ts     (5 lessons + chapter export)
  JOB 2  swap book.ts chapter5 + STATUS refresh

Run:  cd /home/z/my-project && python3 scripts/assemble_fphys5.py
Set ASSEMBLE_FPHYS5_FORCE=1 to rebuild over an existing ch-05.ts.
"""
import os
import re

ROOT = "/home/z/my-project/lock-in"
FPHYS = os.path.join(ROOT, "src/data/library/books/chemistry/physical-chemistry")
WIP = os.path.join(ROOT, "docs/research/fphys-ch05-wip")
CH05 = os.path.join(FPHYS, "ch-05.ts")
BOOK = os.path.join(FPHYS, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = [f"part-fphys50{i}.ts" for i in range(1, 6)]
PART_EXPORTS = ["lessonFphysV", "lessonFphysW", "lessonFphysX", "lessonFphysY", "lessonFphysZ"]
LESSONS = [f"lessonFphys50{i}" for i in range(1, 6)]

SEEN = set()

CHAPTER_SUMMARY = (
    "Electrochemistry in full \u2014 the galvanic cell\u2019s architecture with the SHE ladder; "
    "the EMF ledger priced three ways (volts, Gibbs energy, equilibrium decades); the "
    "Nernst equation applied across the registers; conductance with Kohlrausch\u2019s law "
    "and Faraday\u2019s electrolysis ledgers; and the batteries, fuel cells and corrosion "
    "that close the fold."
)

RASTERS = [
    "fphys-5-1-cell.webp", "fphys-5-2-emf.webp", "fphys-5-3-nernst.webp",
    "fphys-5-4-kohlrausch.webp", "fphys-5-5-battery.webp",
]

CHAPTER_HEAD = """import type { Chapter, Lesson } from '../../../types'

/**
 * Physical Chemistry — chapter 5 "Electrochemistry (the fold)"
 * (CLOSED COMPLETE by the CHEMISTRY LANE RUN 19, 2026-12-16 — the 23:35 IST
 * fire; the ground + three seats banked by RUN 18's open bank (2026-12-16),
 * seats 5.1/5.2 written this run orchestrator-side from the banked SPEC_CORE
 * after the agent waves died empty (the RUN 18 deferral ladder), every lesson
 * staged-written then engine-gated; helper families V/W/X/Y/Z disjoint).
 *
 * The five seats: 5.1 'The Cell Architecture' (6,193 words; the Daniell
 * anatomy — anode oxidation, cathode reduction, the salt bridge's neutrality
 * service, the wire's electron road; the SHE zero and the six-station
 * reduction-potential ladder Li −3.05 / Zn −0.76 / H 0.00 / Cu +0.34 /
 * F₂ +2.87; the derivation E°cell = cathode − anode from Gibbs additivity
 * with the 0.34 − (−0.76) = 1.10 V register; cell notation Zn(s)|Zn²⁺(1 M)||
 * Cu²⁺(1 M)|Cu(s) with the Pt(s)|H₂(g)|H⁺(aq) inert rider; the zinc-pot
 * verdict 1.10 V > 0; the galvanic-vs-electrolytic mirror; the Cu/Ag⁺ read
 * 0.80 − 0.34 = 0.46 V); 5.2 'The EMF Ledger' (6,013 words; ΔrG° = −nFE°cell
 * priced on F = 96487 with the −212.27 kJ mol⁻¹ Daniell register, the
 * spontaneity teller E° > 0 ⟺ ΔG° < 0 ⟺ K > 1, the converter
 * log Kc = nE°cell/0.059 at 298 K with the Daniell 37.288 → 2 × 10³⁷ and
 * Example 2.2's 15.6 → 3.92 × 10¹⁵, the same-n law on the Ni + 2Ag⁺ register
 * 1.05 V, the twin constants 96487/0.059 and 96485/0.0592 with the OpenStax
 * Fe + 2Ag⁺ −240.6 kJ mol⁻¹ / K 1.3 × 10⁴² and Sn + 2Cu²⁺ → Sn²⁺ + 2Cu⁺
 * −56.2 kJ mol⁻¹ / K 6.8 × 10⁹ registers, our Zn + 2Ag⁺ walk 1.56 V /
 * −301.04 kJ mol⁻¹ / log K 52.88); 5.3 'Nernst Applied' (6,439 words; the
 * Example 2.1 walk log Q 7.1139 → E 2.96 V, the decay line's floor at
 * Q = Kc, the concentration cell +0.021 V, the pH register −0.059 × pH);
 * 5.4 'Kohlrausch and Faraday' (6,730 words; the Λ°m census 271.6/266.0/
 * 390.5, the Ostwald reunion Ka 1.78 × 10⁻⁵, the Faraday ledger 900 C →
 * 0.2938 g Cu); 5.5 'Batteries, Fuel Cells and Corrosion' (7,090 words; the
 * mercury constancy register, the lead-storage loop, the fuel-cell ledger
 * −474.3 kJ per 2 mol H₂, corrosion's 1.67 V cathodic-anodic pairing).
 *
 * Rasters: 5 AI-generated scenes (instrument (b)) under
 * /figures/physical-chemistry/, all through the double NO-WATERMARK GATE
 * (native + corner composites + the vision strict sweep — the RUN 18 401
 * wall had deferred these five slots; the credential plane healed by RUN 19).
 *
 * Laws carried: KaTeX dollar law (all math in $...$, SVG text carries none),
 * the caret law (^ only inside $...$), the TeX-escape law (doubled backslashes),
 * amendment-16 SVG label law (labels >= 12px, badges >= 10.5 dark-on-light-disc,
 * crossed-circle chips BESIDE text, never through it), no-leak law (the folded
 * pool lines never named), the honesty law (every number pinned or trivially
 * derivable — pin_check_fphys5.py 87/87).
 */
"""

CHAPTER_TAIL = """\nexport const chapter5: Chapter = {
  number: 5,
  slug: 'electrochemistry',
  title: 'Electrochemistry (the fold)',
  summary:
    '%s',
  status: 'complete',
  lessons: [%s],
}
""" % (CHAPTER_SUMMARY, ", ".join(LESSONS))


def strip_import(text: str) -> str:
    return re.sub(
        r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n",
        "",
        text,
        flags=re.M,
    )


def build_ch05() -> str:
    blocks = []
    for part, part_exp, lesson in zip(PARTS, PART_EXPORTS, LESSONS):
        text = strip_import(READ(os.path.join(WIP, part)))
        m = re.search(r"^export const %s: Lesson" % part_exp, text, flags=re.M)
        assert m, f"lesson export not found in {part}"
        preamble = text[: m.start()]
        body = text[m.start():].rstrip() + "\n"
        if part_exp != lesson:
            body = body.replace(
                f"export const {part_exp}: Lesson", f"export const {lesson}: Lesson", 1)
            print(f"  renamed {part_exp} -> {lesson} in {part}")
        for name in re.findall(r"^const ([A-Za-z0-9_]+)", preamble, flags=re.M):
            assert name not in SEEN, f"duplicate const {name} in {part}"
            SEEN.add(name)
        blocks.append((part, preamble, body))
    body_out = [CHAPTER_HEAD]
    for _, preamble, _ in blocks:
        body_out.append(preamble.rstrip() + "\n\n")
    for _, _, body in blocks:
        body_out.append(body + "\n")
    # interleave: head, then ALL preambles, then all lesson bodies (the ch.3/ch.4 layout)
    return "".join(body_out) + "\n" + CHAPTER_TAIL


STATUS_OLD = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13; RUN 16 closed ch.3, 2026-12-14; RUN 17 closed ch.4, 2026-12-15) — ch.1
 * 'Chemical Thermodynamics' COMPLETE (6 lessons, the RUN 13 six-seat close), ch.2
 * 'Thermodynamics Advanced (the fold)' COMPLETE (4 lessons, the RUN 14 four-seat close),
 * ch.3 'Chemical Equilibrium' COMPLETE (4 lessons, the RUN 15 seats + RUN 16 rider-ladder
 * close) and ch.4 'Ionic Equilibria' COMPLETE (7 lessons, the RUN 17 seven-seat
 * orchestrator-writes close under the second-empty-death law). Lesson ids use the `pchem-`
 * prefix (verified unused across all existing lesson ids)."""

STATUS_NEW = """ * STATUS: IN-PROGRESS (the chemistry lane RUN 13 opened the book, 2026-12-13; RUN 14 closed
 * ch.2, 2026-12-13; RUN 16 closed ch.3, 2026-12-14; RUN 17 closed ch.4, 2026-12-15; RUN 19
 * closed ch.5, 2026-12-16) — ch.1 'Chemical Thermodynamics' COMPLETE (6 lessons, the RUN 13
 * six-seat close), ch.2 'Thermodynamics Advanced (the fold)' COMPLETE (4 lessons, the RUN 14
 * four-seat close), ch.3 'Chemical Equilibrium' COMPLETE (4 lessons, the RUN 15 seats +
 * RUN 16 rider-ladder close), ch.4 'Ionic Equilibria' COMPLETE (7 lessons, the RUN 17
 * seven-seat orchestrator-writes close under the second-empty-death law) and ch.5
 * 'Electrochemistry (the fold)' COMPLETE (5 lessons, the RUN 18 open bank + the RUN 19
 * orchestrator-writes finish — the raster wall healed). Lesson ids use the `pchem-`
 * prefix (verified unused across all existing lesson ids)."""


def swap_book() -> None:
    text = READ(BOOK)
    if "import { chapter5 } from './ch-05'" in text:
        print("JOB 2 book.ts already carries the shipped chapter5 — swap skipped")
        return
    planned = re.search(
        r"  \{\n    number: 5,\n    slug: 'electrochemistry',.*?\n  \},\n",
        text, flags=re.S)
    assert planned, "planned ch.5 object not found in book.ts"
    text = text[: planned.start()] + "  chapter5,\n" + text[planned.end():]
    assert "import { chapter4 } from './ch-04'" in text
    text = text.replace(
        "import { chapter4 } from './ch-04'",
        "import { chapter4 } from './ch-04'\nimport { chapter5 } from './ch-05'", 1)
    assert STATUS_OLD in text, "STATUS block not found for refresh"
    text = text.replace(STATUS_OLD, STATUS_NEW, 1)
    assert "closed ch.5" in text, "STATUS refresh did not land"
    WRITE(BOOK, text)


def main() -> None:
    if os.path.exists(CH05) and not os.environ.get("ASSEMBLE_FPHYS5_FORCE"):
        print("ch-05.ts exists — set ASSEMBLE_FPHYS5_FORCE=1 to rebuild")
        return
    src = build_ch05()
    WRITE(CH05, src)
    print(f"JOB 1 wrote {CH05} ({len(src)} chars; {len(SEEN)} preamble consts disjoint)")
    swap_book()
    print("JOB 2 book.ts swapped: chapter5 imported, planned block folded out, STATUS refreshed")
    print("raster census on disk:")
    for r in RASTERS:
        p = os.path.join(ROOT, "public/figures/physical-chemistry", r)
        print(f"  {r}: {'OK' if os.path.exists(p) else 'MISSING'} ({os.path.getsize(p) if os.path.exists(p) else 0} bytes)")


if __name__ == "__main__":
    main()
