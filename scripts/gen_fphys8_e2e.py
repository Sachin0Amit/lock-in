#!/usr/bin/env python3
"""gen_fphys8_e2e.py — CHEMISTRY LANE RUN 26 rider-2 generator (the
gen_fphys7_e2e.py pattern verbatim): emits the four per-lesson .page.js
probes + the e2e-fphys8.sh driver for PHYSICAL-CHEMISTRY ch.8
'Solutions and Colligative Properties' (the RUN 25 bank assembled by
assemble_fphys8.py), discharging the RUN-25 debt-first riders.

Pins (verify-book-fphys8.ts 78/78 green on the shipped ch-08.ts):
quiz keys [0,3,2,1,3] / [1,2,3,2,0] / [1,3,1,0,2] / [2,0,1,2,3].
KaTeX floors 0 x4 (amendment-15 Unicode-superscript law; the body-zone
$-pair census is 0 on every seat). Body-figure floors 4 x4; svgAll floors
6 x4 (4 body SVGs + 2 solution-figure SVGs per seat); table floors 1 x4;
raster images 1 per lesson (the four z-ai generation rasters,
scroll-into-view census).
"""
import ast
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("fphys-81", "pchem-raoult-ledger", [0, 3, 2, 1, 3], 0, 4, 6, 1, 1,
     r"Raoult|Henry|concentration|mole fraction|molarity|molality|vapour|azeotrope|deviation|ideal solution|solute|solvent"),
    ("fphys-82", "pchem-elevation-depression", [1, 2, 3, 2, 0], 0, 4, 6, 1, 1,
     r"elevation|depression|boiling|freezing|Kb|Kf|molal|glucose|antifreeze|cryoscop|ebullioscop|solvent"),
    ("fphys-83", "pchem-osmotic-pressure", [1, 3, 1, 0, 2], 0, 4, 6, 1, 1,
     r"osmotic|osmosis|semipermeable|isotonic|hyperton|hypoton|van.t Hoff|protein|polymer|reverse osmosis|normal saline"),
    ("fphys-84", "pchem-abnormal-register", [2, 0, 1, 2, 3], 0, 4, 6, 1, 1,
     r"abnormal|van.t Hoff|factor|dissociat|associat|benzoic|acetic|dimer|i =|i >|i <|degree|molar mass"),
]

# --- pull the PAGE_JS + DRIVER_HEAD templates verbatim from the ch.7 generator ---
import pathlib
g7_src = pathlib.Path(ROOT, "scripts", "gen_fphys7_e2e.py").read_text(encoding="utf-8")
tree = ast.parse(g7_src)
TEMPLATE = {}
for node in tree.body:
    if isinstance(node, ast.Assign) and len(node.targets) == 1 and isinstance(node.targets[0], ast.Name):
        if node.targets[0].id in ("PAGE_JS", "DRIVER_HEAD") and isinstance(node.value, ast.Constant):
            TEMPLATE[node.targets[0].id] = node.value.value

PAGE_JS = TEMPLATE["PAGE_JS"]
DRIVER_HEAD = TEMPLATE["DRIVER_HEAD"]
# retitle the borrowed header comment to the ch.8 run
DRIVER_HEAD = DRIVER_HEAD.replace(
    "e2e-fphys7.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.7\n# \"The Solid State\" (CHEMISTRY LANE RUN 24 close chain, 2026-12-19) — all\n# eleven lessons",
    "e2e-fphys8.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.8\n# \"Solutions and Colligative Properties\" (CHEMISTRY LANE RUN 26 rider\n# chain, 2026-12-31) — all four lessons",
).replace("the e2e-fphys5.sh\n# pattern", "the e2e-fphys7.sh\n# pattern")

for label, slug, key, katex, fig, svgall, tables, images, vocab in SEATS:
    page = PAGE_JS.format(label=label, slug=slug, key=key, vocab=vocab)
    with open(os.path.join(ROOT, "scripts", f"e2e-{label}.page.js"), "w", encoding="utf-8") as fh:
        fh.write(page)
    print(f"wrote scripts/e2e-{label}.page.js ({len(page):,} bytes)")

calls = "\n".join(
    f'run_lesson "{label}" "{slug}" "e2e-{label}.page.js" {katex} {fig} {svgall} {tables} {images}'
    for label, slug, key, katex, fig, svgall, tables, images, vocab in SEATS
)
driver = DRIVER_HEAD + "\n" + calls + '\necho "e2e-fphys8 complete."\n'
with open(os.path.join(ROOT, "scripts", "e2e-fphys8.sh"), "w", encoding="utf-8") as fh:
    fh.write(driver)
os.chmod(os.path.join(ROOT, "scripts", "e2e-fphys8.sh"), 0o755)
print("wrote scripts/e2e-fphys8.sh")
print("done")
