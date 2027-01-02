#!/usr/bin/env python3
"""gen_fphys10_e2e.py — CHEMISTRY LANE RUN 29 DEBT-FIRST RIDER generator (the
gen_fphys9_e2e.py pattern verbatim): emits the six per-lesson .page.js
probes + the e2e-fphys10.sh driver for PHYSICAL-CHEMISTRY ch.10
'Spectroscopy Foundations' (the RUN 28 six-seat close, assembled by
assemble_fphys10.py) — the live battery RUN 28 honestly deferred on the
4GB OOM wall precedent.

Pins (verify-book-fphys10.ts 123/123 green on the shipped ch-10.ts):
quiz keys [0,2,1,4,4] / [0,2,2,4,1] / [0,2,4,2,3] / [0,3,0,1,4] /
[0,3,1,0,2] / [0,3,4,0,1] (extracted verbatim from the shipped ch-10.ts
at RUN 29 open — every key sits on the shipped `answer` fields).
KaTeX floors 0 x6 (amendment-15 Unicode-superscript law). Body-figure
floors 4 x6; svgAll floors 6 x6 (4 body SVGs + >=2 solution-figure SVGs
per seat); table floors 1 x6; raster images 1 per lesson (the six z-ai
generation rasters fphys-10-1..6, scroll-into-view census).
"""
import ast
import os

ROOT = "/home/z/my-project/lock-in"

SEATS = [
    # label, lesson id (route slug), quiz key, katex_min, fig_min, svgall_min, tables_min, images_min, vocab
    ("fphys-101", "pchem-em-register-read", [0, 2, 1, 4, 4], 0, 4, 6, 1, 1,
     r"electromagnetic|photon|frequency|wavelength|wavenumber|sodium|589|lambda|register|Hz|J mol"),
    ("fphys-102", "pchem-beer-lambert-computed", [0, 2, 2, 4, 1], 0, 4, 6, 1, 1,
     r"transmittance|absorbance|Beer|Lambert|absorptivity|epsilon|path length|concentration|calibration|75.9|57.5|dilution"),
    ("fphys-103", "pchem-rotational-vibrational-tasters", [0, 2, 4, 2, 3], 0, 4, 6, 1, 1,
     r"rotational|vibrational|microwave|infrared|rigid rotor|moment of inertia|reduced mass|spring|Hooke|selection|comb|spacing|516|10.58"),
    ("fphys-104", "pchem-electronic-preview", [0, 3, 0, 1, 4], 0, 4, 6, 1, 1,
     r"electronic|chromophore|auxochrome|UV|ultraviolet|transition|ethene|217|450|carbonyl|excited|orbital"),
    ("fphys-105", "pchem-inorganic-characterisation-census", [0, 3, 1, 0, 2], 0, 4, 6, 1, 1,
     r"infrared|functional group|mass spectrometry|m\/z|molecular ion|fragment|isotope|fingerprint|chlorine|bromine|3 : 1|NMR|census"),
    ("fphys-106", "pchem-light-waves-color", [0, 3, 4, 0, 1], 0, 4, 6, 1, 1,
     r"color|colour|wavelength|violet|red|spectrum|sodium|589|complement|Cu|prism|nm|frequency|170.7|298.9"),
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
# the ch.9/10 contract allows two solution shapes: the >=3-step chain (the site
# renders a 'Sol.' pill span per group) and the steps-free inline staircase
# (the site renders 'Sol.' inline in the paragraph). The pill census accepts
# either: pill spans OR the 'Sol.' text census after expansion.
_OLD_PILL = "pass(sc.solPills>=3,'Sol. pills >= 3 after expansion (got '+(sc.solPills||0)+')');"
# RUN 29 harness fix: the RUN 27 patch ran a document-side census INSIDE the
# node pass block (document undefined there — node died after the quiz-score
# line, silently skipping the Sol. + console-error checks). The census now
# runs in the BROWSER score eval (solText) and node only reads sc.solText.
_NEW_PILL = "pass((sc.solPills||0)>=3||(sc.solText||0)>=3,'Sol. pills/inline >= 3 after expansion (pills '+(sc.solPills||0)+', inline '+(sc.solText||0)+')');"
assert _OLD_PILL in DRIVER_HEAD, "solPills probe not present in template"
DRIVER_HEAD = DRIVER_HEAD.replace(_OLD_PILL, _NEW_PILL, 1)
# the matching browser-side census: add solText to the score eval's JSON
_OLD_SCORE = "solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,"
_NEW_SCORE = ("solPills:Array.prototype.slice.call(document.querySelectorAll('span')).filter(function(s){return s.textContent.trim()==='Sol.';}).length,"
              "solText:(document.body.textContent.match(/Sol\\./g)||[]).length,")
assert _OLD_SCORE in DRIVER_HEAD, "score-eval solPills probe not present in template"
DRIVER_HEAD = DRIVER_HEAD.replace(_OLD_SCORE, _NEW_SCORE, 1)
# retitle the borrowed header comment to the ch.10 run
DRIVER_HEAD = DRIVER_HEAD.replace(
    "e2e-fphys7.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.7\n# \"The Solid State\" (CHEMISTRY LANE RUN 24 close chain, 2026-12-19) — all\n# eleven lessons",
    "e2e-fphys10.sh — per-lesson E2E for PHYSICAL-CHEMISTRY ch.10\n# \"Spectroscopy Foundations\" (CHEMISTRY LANE RUN 28 close chain, RUN 29\n# debt-first rider, 2027-01-02) — all six lessons",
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
driver = DRIVER_HEAD + "\n" + calls + '\necho "e2e-fphys10 complete."\n'
with open(os.path.join(ROOT, "scripts", "e2e-fphys10.sh"), "w", encoding="utf-8") as fh:
    fh.write(driver)
os.chmod(os.path.join(ROOT, "scripts", "e2e-fphys10.sh"), 0o755)
print("wrote scripts/e2e-fphys10.sh")
print("done")
