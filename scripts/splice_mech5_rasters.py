#!/usr/bin/env python3
"""splice_mech5_rasters.py — PHYSICS RUN 23: splices the two gated rasters
(mech5-1-crate.webp, mech5-6-paddle.webp — z-ai generated, NO-WATERMARK GATE
passed twice: orchestrator corner-zoom composites + z-ai vision strict sweep)
INTO the wip parts at the photograph anchors, before assembly — the assembler
stays byte-pass-through (the RUN 21 precedent).
Anchors: part-mech501.ts after Figure 1 (World A1 rig, line ~113),
part-mech506.ts after Figure 1 (World H1 paddle census, line ~78).
"""
import io, os

ROOT = "/home/z/my-project/lock-in"
WIP = os.path.join(ROOT, "docs/research/pmech-ch05-wip")

IMG_501 = ("    { kind: 'image', src: '/figures/mechanics/mech5-1-crate.webp', alt: "
           "'A warehouse worker pulling a large wooden crate across a smooth concrete floor by a "
           "rope held at a clear upward angle, the rope taut and visibly angled - the real-world "
           "rig whose ledger World A1 prices.', caption: "
           "'The angled pull at real scale. The rope leaves the crate at a genuine upward angle, "
           "exactly the rig World A1 prices: only the horizontal component of the pull bills work "
           "into the motion, while the vertical component simply lightens the normal force - and "
           "the perpendicular normal and gravity bill zero. The smooth floor keeps the friction "
           "row empty, so the ledger reads one line: the pull, at its cosine, and nothing else.' },\n")

IMG_506 = ("    { kind: 'image', src: '/figures/mechanics/mech5-6-paddle.webp', alt: "
           "'A nineteenth-century laboratory apparatus: a brass paddle wheel inside a "
           "twine-wrapped copper vessel of water, connected by cords over pulleys to a heavy "
           "falling weight - the register Joule made quantitative.', caption: "
           "'The paddle census at historical scale. A falling weight turns a paddle wheel inside "
           "an insulated water vessel, and every joule of the drop (mgh, seat 5.1 arithmetic "
           "exactly) warms the water - the exchange rate 1 cal = 4.186 J that World H1 prices "
           "was won on benches like this one. The weight, the wheel and the water: the theorem "
           "made quantitative by repeated honest measurement.' },\n")


def splice(path, marker_line, img_block, tag):
    with io.open(path, encoding="utf-8") as f:
        lines = f.readlines()
    assert "kind: 'image'" not in "".join(lines), f"{tag}: image block already spliced"
    idx = None
    for i, ln in enumerate(lines):
        if ln.rstrip("\n") == marker_line:
            idx = i
            break
    assert idx is not None, f"{tag}: anchor line not found: {marker_line!r}"
    lines.insert(idx + 1, img_block)
    with io.open(path, "w", encoding="utf-8") as f:
        f.writelines(lines)
    print(f"{tag}: spliced image block after line {idx + 1} of {os.path.basename(path)}")


if __name__ == "__main__":
    splice(os.path.join(WIP, "part-mech501.ts"), "    ]) },", IMG_501, "5.1")
    splice(os.path.join(WIP, "part-mech506.ts"), "    ]) },", IMG_506, "5.6")
    print("both rasters spliced")
