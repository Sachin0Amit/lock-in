#!/usr/bin/env python3
"""vlm-judge-fphys9.py — RUN 27: judge the 30 sweep screenshots (10 seats x
light/dark/raster) with z-ai vision strict. Each verdict must be CLEAN for the
seat sweep to pass; any LAYOUT-BROKEN/UNREADABLE verdict fails the gate."""
import json, subprocess, sys

OUT = "/tmp/vlm-fphys9"
TAGS = ["91", "92", "93", "94", "95", "96", "97", "98", "99", "910"]

PROMPT_LIGHT = (
    "This is a screenshot of a chemistry lesson page (top area). Judge STRICTLY: "
    "(1) is the page readable and well-laid-out at a glance; "
    "(2) any overlapping or clipped text; "
    "(3) any broken/placeholder image icons; "
    "(4) any watermark-looking marks. "
    "Answer EXACTLY one word on the first line — CLEAN or BROKEN — then one short line why."
)
PROMPT_DARK = (
    "This is a screenshot of a chemistry lesson page in DARK mode. Judge STRICTLY: "
    "(1) is the page readable in dark mode; "
    "(2) any white-on-white or black-on-black text; "
    "(3) any broken/placeholder image icons. "
    "Answer EXACTLY one word on the first line — CLEAN or BROKEN — then one short line why."
)
PROMPT_RASTER = (
    "This is a close-up of a raster image region on a lesson page. Judge STRICTLY: "
    "(1) does the image render (no broken icon, no empty box); "
    "(2) any watermark, site logo, or readable text/numerals inside the photo itself; "
    "(3) is it a real photographic scene. "
    "Answer EXACTLY one word on the first line — CLEAN or BROKEN — then one short line why."
)

def ask(png, prompt):
    r = subprocess.run(["z-ai", "vision", "-i", png, "-p", prompt],
                       capture_output=True, text=True, timeout=180)
    out = r.stdout
    idx = out.find("{")
    if idx < 0:
        return "ERROR", out[-200:]
    try:
        d = json.loads(out[idx:])
        content = d["choices"][0]["message"]["content"].strip()
        lines = content.split("\n")
        return lines[0].strip().upper(), " / ".join(x.strip() for x in lines[1:3])
    except Exception as e:
        return "ERROR", str(e)[:200]

fails = []
for tag in TAGS:
    for kind, prompt in [("light", PROMPT_LIGHT), ("dark", PROMPT_DARK), ("raster", PROMPT_RASTER)]:
        png = f"{OUT}/{kind}-{tag}.png"
        verdict, note = ask(png, prompt)
        ok = verdict == "CLEAN"
        print(f"{kind}-{tag}: {verdict} :: {note[:90]}")
        if not ok:
            fails.append((kind, tag, verdict, note))
print(f"\nSUMMARY: {30 - len(fails)}/30 CLEAN, {len(fails)} flagged")
for f in fails:
    print("  FLAGGED:", f)
sys.exit(1 if fails else 0)
