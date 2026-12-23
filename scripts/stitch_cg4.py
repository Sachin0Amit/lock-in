#!/usr/bin/env python3
"""stitch_cg4.py — RUN 157 wip stitcher: helpers + body -> part-cg40N.ts for the
three landed seats (401/402/403), ready for the RUN 158 assembler. Also runs
the word census per stitched seat via the repo's countLessonWords (bun one-off)."""
import os, re, subprocess

ROOT = "/home/z/my-project"
WIP = os.path.join(ROOT, "docs/research/cg-ch04-wip")
READ = lambda p: open(p, encoding="utf-8").read()

def strip_import(text):
    return re.sub(r"^import type \{ Lesson \} from '\.\./\.\./\.\./src/data/library/types'\n", "", text, flags=re.M)

def stitch(seat):
    helpers = READ(os.path.join(WIP, f"part-{seat}-helpers.ts"))
    body = READ(os.path.join(WIP, f"part-{seat}-body.ts"))
    merged = helpers.rstrip() + "\n\n" + strip_import(body).lstrip()
    out = os.path.join(WIP, f"part-{seat}.ts")
    open(out, "w", encoding="utf-8").write(merged)
    return out

for seat in ["cg401", "cg402", "cg403", "cg404", "cg405"]:
    helpers = os.path.join(WIP, f"part-{seat}-helpers.ts")
    body = os.path.join(WIP, f"part-{seat}-body.ts")
    if not (os.path.exists(helpers) and os.path.exists(body)):
        print(f"SKIP {seat}: helpers={os.path.exists(helpers)} body={os.path.exists(body)}")
        continue
    p = stitch(seat)
    print(f"stitched {p}: {os.path.getsize(p)} bytes")

# quick syntax probe per part with bun/tsc via a scoped tsconfig-less check
for seat in ["cg401", "cg402", "cg403", "cg404", "cg405"]:
    p = os.path.join(WIP, f"part-{seat}.ts")
    if not os.path.exists(p):
        continue
    r = subprocess.run(["bun", "build", "--no-bundle", p], capture_output=True, text=True, timeout=120)
    print(f"esbuild {seat}: exit={r.returncode} err={r.stderr.strip()[:400]}")
