#!/usr/bin/env python3
"""gen_anat5_prelude.py — clone the house helper prelude (from part-anat401.ts)
into per-seat preambles for seats B/C/D of anatomy ch.5. The generic helpers
(PAL, FONT, Svg, Txt, Line, Dot, Arrow, Rrect, Label) are extracted verbatim
and renamed; the seat-specific figure bodies are authored separately."""

SRC = "/home/z/my-project/docs/research/anatomy-ch04-wip/part-anat401.ts"
OUT = "/home/z/my-project/docs/research/anatomy-ch05-wip"

src = open(SRC, encoding="utf-8").read()

# generic helper block: from 'const anat4APAL' through the end of anat4ALabel
start = src.index("const anat4APAL")
end = src.index("function anat4AFig1")
generic = src[start:end].rstrip() + "\n"

SEATS = {
    "5B": ("5.2", "The Parotid's Facial-Nerve Craft", "B", "502"),
    "5C": ("5.3", "The Twelve Nerves Walked with Their Signs", "C", "503"),
    "5D": ("5.4", "The Recurrent-Laryngeal Honesty Priced", "D", "504"),
}

for tag, (num, title, letter, lesson) in SEATS.items():
    pre = f"""import type {{ Lesson }} from '../../../src/data/library/types'

/* ================================================================
   ANATOMY {num} · {title} — seat {letter}
   Vivid palette + svg helpers, all prefixed anat5{letter} (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

"""
    body = generic.replace("anat4A", f"anat5{letter}")
    open(f"{OUT}/prelude-anat{lesson}.ts", "w", encoding="utf-8").write(pre + body)
    print(f"prelude-anat{lesson}.ts written ({len(pre + body)} bytes)")
