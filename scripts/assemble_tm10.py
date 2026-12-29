#!/usr/bin/env python3
"""assemble_tm10.py — the ENG RUN 53 whole-chapter assembler for theory-of-machines
ch.10 'Vibrations'. All four seats (part-tom1001..tom1004.ts) were direct-written
by the orchestrator on the banked specs (spec-tom1001..1004.md) after the swarm
wave and the solo relaunch died empty (the degraded-gateway law, seventh cycle).
Every number rides scripts/pin_check_tm10.py 172/172 GREEN and the word floors
are 6246/6305/6112/6054 counted words (floor 6000). Builds ch-10.ts from the wip
parts byte-pass-through (the WIP import strip + the chapter10 export with status
'complete', lessons [10.1..10.4], plannedLessons FOLDED to []), then seats
chapter10 in book.ts (import + chapters array + census comment + STATUS).

Run:  cd /home/z/my-project/lock-in && python3 scripts/assemble_tm10.py
"""

import os
import re

ROOT = "/home/z/my-project/lock-in"
TM = os.path.join(ROOT, "src/data/library/books/engineering/theory-of-machines")
WIP = os.path.join(ROOT, "docs/research/tm-ch10-wip")
CH10 = os.path.join(TM, "ch-10.ts")
BOOK = os.path.join(TM, "book.ts")

READ = lambda p: open(p, encoding="utf-8").read()
WRITE = lambda p, s: open(p, "w", encoding="utf-8").write(s)

PARTS = ["part-tom1001.ts", "part-tom1002.ts", "part-tom1003.ts", "part-tom1004.ts"]

CHAPTER_HEAD = """import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 10 "Vibrations" — CLOSED COMPLETE (4 of 4),
 * ENG RUN 53 (2026-12-30, the 01:35 IST fire).
 *
 * AUTHORED IN ENG RUN 53: seats 10.1 'Natural Frequency by Three Engines'
 * (tom1001), 10.2 'Damping: the Three Regimes' (tom1002), 10.3 'Isolation and
 * Transmissibility' (tom1003) and 10.4 'Critical Speed and Whirling of Shafts'
 * (tom1004) — all four ORCHESTRATOR DIRECT-WRITTEN on the banked specs
 * (spec-tom1001..1004.md) after the swarm wave died empty four-for-four across
 * the fast tier AND the solo relaunch died empty too (the degraded-gateway law,
 * seventh cycle; the RUN 47-52 direct-write precedent) — and BORN ELI5
 * (amendment 17, 2026-12-28): the docs/project/ELI5_PEDAGOGY.md voice carries
 * every seat (tiny sentences, home-first analogies, name-and-gloss, warm coach),
 * with the formal definition anchors ("X is said to be…" + "In five-year-old
 * words: …" glosses) and the Cengage solution staircase kept, and EVERY pin
 * intact.
 * The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_tm10.py — 172/172 GREEN, 22 hand-constant slips caught
 * BEFORE any prose: the T_d 0.324462/log-decrement 1.622311 family, the N_c
 * 301.975273 family, the safe omega 23.717082, the whirl-peak r_peak 1.002509
 * leaning SUPERcritical vs the magnifier's subcritical 0.989949) and the master
 * plan docs/research/tm-ch10-wip/TM_CH10_MASTER_PLAN.md committed + pushed
 * (bc134a7f) before any prose (the bank-first law).
 * Reference ground (reference-scan-first): SOURCE_LOG keys
 * eng-tm-ch10-feynman-oscillator (Feynman Vol. I ch.21/23/24 — REAL BOOK,
 * Drive), eng-tm-ch10-univphys-periodic (University Physics 15e ch.14 — REAL
 * BOOK, Drive), eng-tm-ch10-whirling-hannah (Hannah & Stephens ch.15 — REAL
 * BOOK pages) and eng-tm-ch10-critical-speed-web + eng-tm-ch10-isolation-web
 * (live 2026-12-29).
 * THE REGISTERS (ours): R10a the register oscillator (m = 2 kg, k = 800 N·m⁻¹):
 * ωₙ = 20 EXACT rad·s⁻¹ by all three engines (stiffness √400; energy swap
 * ½kA² = 1 J EXACT = ½m·v_max² with v_max = 1 EXACT, a_max = 20 EXACT;
 * Rayleigh δ_st = 0.024525 m, g/δ_st = 400 EXACT), Tₙ = 0.314159 s,
 * fₙ = 3.183099 Hz, the family laws (4× mass → 10 EXACT, 4× k → 40 EXACT, the
 * √ handshake 28.284271); R10b the damped register: c_c = 80 EXACT N·s·m⁻¹,
 * ζ = 0.25 → ω_d = 19.364917, T_d = 0.324462 s, δ = 1.622311, height ratio
 * 0.197442, energy ratio 0.038983, Q = 2 EXACT, zero crossing 0.081116 s,
 * envelope e^(−5) = 0.006738 at 1 s; critical (80 EXACT) glide 4.27×10⁻⁸ m at
 * 1 s; overdamped (160 EXACT) roots −74.641016/−5.358984, 0.003695 m at 0.5 s;
 * R10c the compressor register (m = 50 kg, k = 20000 N·m⁻¹, ωₙ = 20 EXACT,
 * ζ = 0.1 → c = 200 EXACT): run 151.843645 rad·s⁻¹ (1450 rpm), r = 7.592182,
 * magnifier peak 5.025189 at 0.989949, T_res = 5.099020, undamped T = 0.017655,
 * damped T = 0.032088 → 96.791% isolated (12.835 vs 7.062 N — the honest tax),
 * corner T = 1 EXACT at r = √2 for every ζ (270.094895 rpm), softer mounts
 * k = 5000 → ωₙ = 10 EXACT, T_und = 0.004356; R10d the shaft register (k = 6000
 * N·m⁻¹, m = 6 kg, e = 0.0002 m): ω_c = √1000 = 31.622777 rad·s⁻¹, N_c =
 * 301.975273 rpm, δ_st = 0.009810 m, g/δ_st = 1000 EXACT, whirl y = e·r²/(1−r²)
 * (+e/3 at 0.5 → +1.777778e at 0.8 → −4/3e at 2 → −25/24e at 5 → |y| → e),
 * damped ζ = 0.05 peak 10.012523e at r_peak = 1.002509 (supercritical lean),
 * 75% rule 23.717082 rad·s⁻¹ = 226.481454 rpm, k doubled → 44.721360, m doubled
 * → 22.360680.
 * Keys seated FREE vs the fresh LIVE census (1,182 lessons / 834 distinct keys,
 * dumped 2026-12-29T08:20:57.001Z): tom1001 [1,2,1,3,4], tom1002 [2,0,0,4,3],
 * tom1003 [1,2,4,4,3], tom1004 [2,1,3,2,4] — pairwise ≥ 3, disjoint from the
 * live bank, the tm bank and every chs 1–9 seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */

export const chapter10: Chapter = {
  number: 10,
  slug: 'vibrations',
  title: 'Vibrations',
  summary:
    'Free vibration of the single-degree-of-freedom system (natural frequency by three engines: stiffness, energy, Rayleigh); damped free vibration with the damping factor and the three regimes; forced vibration under harmonic excitation with the dynamic magnifier; resonance and transmissibility — vibration isolation as the honest engineering answer; whirling and critical speed of shafts; and the multi-degree glimpse named for later books.',
  status: 'complete',
  lessons: [LESSON_SLOTS],
  plannedLessons: [],
}
"""


def seat_book(book: str) -> str:
    """All book.ts surgery: import, array seating (with the duplicate planned
    ch.9 stub repaired out), status line and census comment."""
    book_new = book
    if "import { chapter10 } from './ch-10'" not in book_new:
        book_new = book_new.replace(
            "import { chapter9 } from './ch-09'",
            "import { chapter9 } from './ch-09'\nimport { chapter10 } from './ch-10'",
            1,
        )
    # seat chapter10 and drop BOTH planned leftovers: the duplicate planned
    # ch.9 stub RUN 52's assembler left behind (live on the fetched tree) and
    # the planned ch.10 object
    stub_anchor = "  chapter9,\n  {\n    number: 9,"
    assert stub_anchor in book_new, "planned ch.9 stub anchor missing"
    idx = book_new.index(stub_anchor)
    tail_start = idx + len("  chapter9,")
    remainder = book_new[tail_start:]
    assert "slug: 'gyroscopic-couple'" in remainder, "ch.9 stub not where expected"
    assert "slug: 'vibrations'" in remainder, "planned ch.10 object not where expected"
    arr_end = book_new.index("\n]", tail_start)  # the chapters array's closing bracket
    book_new = book_new[:tail_start] + "\n  chapter10," + book_new[arr_end:]
    book_new = book_new.replace(
        "STATUS: IN PROGRESS (ENG RUN 52, 2026-12-29)",
        "STATUS: IN PROGRESS (ENG RUN 53, 2026-12-30)",
        1,
    )
    book_new = book_new.replace(
        "and ch.9 'The Gyroscopic Couple' COMPLETE\n * (3 of 3 — closed ENG RUN 52, all three seats BORN ELI5);\n * ch.10 'Vibrations' planned (4 planned lessons remaining).",
        "and ch.9 'The Gyroscopic Couple' COMPLETE\n * (3 of 3 — closed ENG RUN 52, all three seats BORN ELI5) and ch.10\n * 'Vibrations' COMPLETE (4 of 4 — closed ENG RUN 53, all four seats\n * BORN ELI5 — the book's last chapter).",
        1,
    )
    assert "closed ENG RUN 53, all four seats" in book_new, "census comment not seated"
    return book_new


def main():
    book = READ(BOOK)
    assert "chapter9," in book, "book.ts lost the ch.9 seating"

    parts_src = []
    for p in PARTS:
        src = READ(os.path.join(WIP, p))
        src = re.sub(r"import type \{ Block, Lesson \}[^\n]*\n", "", src, count=1)
        src = re.sub(r"export default lessonTom\d+\n?", "", src)
        parts_src.append(src)

    body = "\n".join(parts_src)
    slots = ", ".join(f"lessonTom10{i+1:02d}" for i in range(4))
    head, tail = CHAPTER_HEAD.split("export const chapter10: Chapter = {", 1)
    head = head.replace("LESSON_SLOTS", "")  # slots live inside the export below
    tail = tail.replace("lessons: [LESSON_SLOTS],", f"lessons: [{slots}],")
    ch = head + body + "\n\nexport const chapter10: Chapter = {" + tail
    WRITE(CH10, ch)

    if "closed ENG RUN 53, all four seats" in book and "  chapter10,\n]" in book:
        print("book.ts already seated at RUN 53 — keeping")
    else:
        WRITE(BOOK, seat_book(book))
        print("book.ts swapped: ch.10 -> CLOSED COMPLETE 4 of 4 (ENG RUN 53)")
    print("ch-10.ts written:", os.path.getsize(CH10), "bytes")


if __name__ == "__main__":
    main()
