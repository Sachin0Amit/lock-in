#!/usr/bin/env python3
"""extract_pf5_refs.py — VLM-extract the Cengage P2 ch.5 (Gravitation) +
ch.6 (Fluid Mechanics) page renders into the ch.5 reference bank
(docs/research/pf-ch05-wip/p2-ch5-ref.txt + p2-ch6-ref.txt), 6 pages/call,
the extract_pf4_refs.py RUN-6 pattern."""
import glob
import json
import os
import re
import subprocess

OUT = "/home/z/my-project/lock-in/docs/research/pf-ch05-wip"
os.makedirs(OUT, exist_ok=True)

G_PROMPT = """Transcribe the physics textbook pages in these images for an authoring reference bank (chapter: GRAVITATION). For EACH page capture, in order:
(1) the section headings and theory text in compact summary form (keep every law, definition, formula and named result VERBATIM in plain ASCII math, e.g. F = G m1 m2 / r^2, g = GM/R^2, g_h = g (1 - 2h/R), v_e = sqrt(2gR));
(2) the worked examples: their setup, the given numbers, the method steps and the final answer;
(3) every distinct FIGURE: what it shows (orbits, field lines, shell geometry, satellite setup, graphs) with its key labels and values;
(4) any table of formulae or results.
Use plain text with clear page markers 'PAGE k:' before each page's block. Math in ASCII (mu, theta, sqrt, ^2, <=, ->). Do not skip content; be complete but terse. No commentary."""

F_PROMPT = """Transcribe the physics textbook pages in these images for an authoring reference bank (chapter: FLUID MECHANICS). For EACH page capture, in order:
(1) the section headings and theory text in compact summary form (keep every law, definition, formula and named result VERBATIM in plain ASCII math, e.g. P = F/A, P = rho g h, F_B = rho V g, W_app = W - F_B);
(2) the worked examples: their setup, the given numbers, the method steps and the final answer;
(3) every distinct FIGURE: what it shows (hydraulic press, manometer, dam, buoyancy setups, floating bodies) with its key labels and values;
(4) any table of formulae or results.
Use plain text with clear page markers 'PAGE k:' before each page's block. Math in ASCII (mu, theta, rho, sqrt, ^2, <=, ->). Do not skip content; be complete but terse. No commentary."""


def extract(files, out_path, prompt, batch=6):
    calls = 0
    with open(out_path, "w", encoding="utf-8") as fh:
        for s in range(0, len(files), batch):
            chunk = files[s:s + batch]
            args = ["z-ai", "vision", "-p", prompt]
            for f in chunk:
                args += ["-i", f]
            try:
                r = subprocess.run(args, capture_output=True, text=True, timeout=600)
                raw = r.stdout
            except subprocess.TimeoutExpired:
                raw = ""
            m = re.search(r'"content"\s*:\s*"((?:[^"\\]|\\.)*)"', raw, re.S)
            content = ""
            if m:
                try:
                    content = json.loads('"' + m.group(1) + '"')
                except Exception:
                    content = m.group(1).replace("\\n", "\n").replace('\\"', '"')
            else:
                content = "[EXTRACTION FAILED] " + raw[:300]
            fh.write(f"\n\n===== BATCH pages {s+1}-{s+len(chunk)} =====\n\n")
            fh.write(content)
            fh.flush()
            calls += 1
            print(f"  batch {calls}: {os.path.basename(chunk[0])}..{os.path.basename(chunk[-1])} -> {len(content)} chars", flush=True)
    print(f"wrote {out_path} ({calls} calls)")


gf = sorted(glob.glob("/tmp/p2ref/g/pg-*.jpg"))
ff = sorted(glob.glob("/tmp/p2ref/f/pg-*.jpg"))
print(f"gravitation volume: {len(gf)} pages; fluid volume: {len(ff)} pages", flush=True)
extract(gf, os.path.join(OUT, "p2-ch5-ref.txt"), G_PROMPT)
extract(ff, os.path.join(OUT, "p2-ch6-ref.txt"), F_PROMPT)
print("DONE")
