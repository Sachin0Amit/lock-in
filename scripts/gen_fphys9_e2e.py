#!/usr/bin/env python3
"""gen_fphys9_e2e.py — CHEMISTRY LANE RUN 27 generator (the
gen_fphys8_e2e.py pattern verbatim): emits the ten per-lesson .page.js
probes + the e2e-fphys9.sh driver for PHYSICAL-CHEMISTRY ch.9
'The Gaseous and Surface Registers' (the RUN 26 nine-seat bank + the
RUN 27 orchestrator-direct-write of 9.8, assembled by assemble_fphys9.py).

Pins (verify-book-fphys9.ts 182/182 green on the shipped ch-09.ts):
quiz keys [0,1,4,4,2] / [0,2,0,3,4] / [0,2,1,0,4] / [0,2,1,4,1] /
[0,2,3,2,4] / [0,2,4,1,1] / [0,3,2,4,4] / [0,4,0,1,2] / [0,4,1,2,0] /
[0,4,1,3,3].
KaTeX floors 0 x10 (amendment-15 Unicode-superscript law). Body-figure
floors 4 x10; svgAll floors 6 x10 (4 body SVGs + 2 solution-figure SVGs
per seat); table floors 1 x10; raster images 1 per lesson (the ten z-ai
generation rasters, scroll-into-view census).
"""
import ast
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("fphys-91", "pchem-real-gases-again", [0, 1, 4, 4, 2], 0, 4, 6, 1, 1,
     r"van der Waals|compressibility|ideal|critical|Boyle|Z =|attraction|repulsion|isotherm"),
    ("fphys-92", "pchem-adsorption-crafts", [0, 2, 0, 3, 4], 0, 4, 6, 1, 1,
     r"adsorption|adsorbate|adsorbent|desorption|sorption|absorption|surface energy|gas mask|silica gel|charcoal"),
    ("fphys-93", "pchem-colloid-census", [0, 2, 1, 0, 4], 0, 4, 6, 1, 1,
     r"colloid|lyophilic|lyophobic|multimolecular|macromolecular|micellar|Tyndall|Brownian|electrophoresis|dialysis|coagulation|Hardy"),
    ("fphys-94", "pchem-kinetic-molecular-speeds", [0, 2, 1, 4, 1], 0, 4, 6, 1, 1,
     r"kinetic|postulate|rms|average|most probable|u_rms|speed|elastic|collision|483|516|1934"),
    ("fphys-95", "pchem-isotherm-crafts", [0, 2, 3, 2, 4], 0, 4, 6, 1, 1,
     r"physisorption|chemisorption|Freundlich|Langmuir|isotherm|monolayer|multilayer|reversible|specific|activation"),
    ("fphys-96", "pchem-emulsions-surfactants-micelles", [0, 2, 4, 1, 1], 0, 4, 6, 1, 1,
     r"emulsion|oil.in.water|water.in.oil|milk|butter|emulsifier|surfactant|micelle|CMC|soap|stearate|hydrophilic|hydrophobic"),
    ("fphys-97", "pchem-intermolecular-forces-liquid-state", [0, 3, 2, 4, 4], 0, 4, 6, 1, 1,
     r"dispersion|London|dipole|hydrogen bond|ion-dipole|lone pair|polariz|boiling|373|213|truce|cohesion"),
    ("fphys-98", "pchem-vapour-surface-viscosity", [0, 4, 0, 1, 2], 0, 4, 6, 1, 1,
     r"vapour pressure|dynamic equilibrium|evaporation|condensation|boiling|ceiling|surface tension|capillar|contact angle|viscosity|Poiseuille|poise|gamma|7.28"),
    ("fphys-99", "pchem-surfaces-interfaces", [0, 4, 1, 2, 0], 0, 4, 6, 1, 1,
     r"interface|surface chemistry|catalysis|catalyst|Haber|iron|contact process|V2O5|Ostwald|promoter|poison|adsorption theory"),
    ("fphys-910", "pchem-maxwell-speeds", [0, 4, 1, 3, 3], 0, 4, 6, 1, 1,
     r"Maxwell|distribution|speed|bell|peak|most probable|broaden|flatten|tail|temperature|fraction"),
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
# the site's Exercises header now carries 'N questions - full solutions', which
# the old /\d+ question/i finder matched BEFORE the quiz section; hit 'Check
# Yourself' first (the quiz header), falling back to the old probe.
_OLD_FIND = ".find(function (s) {{ return /\\d+ question/i.test((s.querySelector('header') || {{}}).textContent || ''); }});"
_NEW_FIND = (".find(function (s) {{ return /check yourself/i.test((s.querySelector('header') || {{}}).textContent || ''); }})\n"
             "  || Array.prototype.slice.call(document.querySelectorAll('section')).find(function (s) {{ return /\\d+ question/i.test((s.querySelector('header') || {{}}).textContent || ''); }});")
assert _OLD_FIND in PAGE_JS, "quiz section finder probe not present in template"
PAGE_JS = PAGE_JS.replace(_OLD_FIND, _NEW_FIND, 1)
assert "check yourself/i" in PAGE_JS, "quiz section finder patch did not land"
# the ch.9 contract allows two solution shapes: the >=3-step chain (the site
# renders a 'Sol.' pill span per group) and seat 9.1's steps-free inline
# staircase (the site renders 'Sol.' inline in the paragraph). The pill census
# accepts either: pill spans OR the 'Sol.' text census after expansion.
_OLD_PILL = "pass(sc.solPills>=3,'Sol. pills >= 3 after expansion (got '+(sc.solPills||0)+')');"
_NEW_PILL = "var solExpanded=(document.body.textContent.match(/Sol\\./g)||[]).length; pass((sc.solPills||0)>=3||solExpanded>=3,'Sol. pills/inline >= 3 after expansion (pills '+(sc.solPills||0)+', inline '+solExpanded+')');"
assert _OLD_PILL in DRIVER_HEAD, "solPills probe not present in template"
DRIVER_HEAD = DRIVER_HEAD.replace(_OLD_PILL, _NEW_PILL, 1)
# retitle the borrowed header comment to the ch.9 run
DRIVER_HEAD = DRIVER_HEAD.replace(
    "e2e-fphys7.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.7\n# \"The Solid State\" (CHEMISTRY LANE RUN 24 close chain, 2026-12-19) — all\n# eleven lessons",
    "e2e-fphys9.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.9\n# \"The Gaseous and Surface Registers\" (CHEMISTRY LANE RUN 27 close\n# chain, 2027-01-01) — all ten lessons",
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
driver = DRIVER_HEAD + "\n" + calls + '\necho "e2e-fphys9 complete."\n'
with open(os.path.join(ROOT, "scripts", "e2e-fphys9.sh"), "w", encoding="utf-8") as fh:
    fh.write(driver)
os.chmod(os.path.join(ROOT, "scripts", "e2e-fphys9.sh"), 0o755)
print("wrote scripts/e2e-fphys9.sh")
print("done")
