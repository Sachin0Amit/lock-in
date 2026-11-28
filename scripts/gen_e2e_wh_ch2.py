#!/usr/bin/env python3
"""gen_e2e_wh_ch2.py — generates the three ch.2 page probes from the shipped
e2e-wh-12.page.js template (HSS RUN 3). Adapts only: the intended quiz keys
and the termHits regex."""
import re

TPL = "/home/z/my-project/lock-in/scripts/e2e-wh-12.page.js"
tpl = open(TPL, encoding="utf-8").read()

SEATS = {
    "21": ("[2, 1, 0, 3, 2]", "[2,1,0,3,2]",
           r"Neolithic|domestication|Uruk|cuneiform|ziggurat|Hammurabi|Great Pyramid|Indus|oracle bones|river-valley"),
    "22": ("[0, 3, 2, 1, 0]", "[0,3,2,1,0]",
           r"polis|demokratia|Peloponnesian|Alexander|Punic Wars|Augustus|Pax Romana|Trajan|legion|Hellenistic"),
    "23": ("[3, 2, 1, 0, 3]", "[3,2,1,0,3]",
           r"Silk Roads|Zhang Qian|Abbasid|Baghdad|Talas|Song|Champa|Bi Sheng|Ghana|Maya|manorialism|1200"),
}

for n, (spaced, packed, terms) in SEATS.items():
    out = tpl.replace("var intended = [2, 3, 1, 0, 2];", f"var intended = {spaced};")
    out = re.sub(
        r"r\.termHits = \(document\.body\.textContent\.match\(/[^/]*/[a-z]*\) \|\| \[\]\)\.length;",
        f"r.termHits = (document.body.textContent.match(/{terms}/gi) || []).length;",
        out)
    out = out.replace(
        "// e2e-wh-12.page.js — targeted interactivity probe for WORLD HISTORY lesson 1.2",
        f"// e2e-wh-{n}.page.js — targeted interactivity probe for WORLD HISTORY lesson 2.{n[1]}")
    assert f"var intended = {spaced}" in out, f"{n}: keys not patched"
    assert terms in out, f"{n}: terms not patched"
    path = f"/home/z/my-project/lock-in/scripts/e2e-wh-{n}.page.js"
    open(path, "w", encoding="utf-8").write(out)
    print(f"wrote {path} (keys {packed})")
