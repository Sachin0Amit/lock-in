#!/usr/bin/env python3
"""extract_pf4_refs.py — VLM-extract the Cengage P1 ch.6 (Newton Without
Friction) + ch.7 (With Friction) page renders into the ch.4 reference bank
(docs/research/pf-ch04-wip/p1-ch6-ref.txt + p1-ch7-ref.txt), 6 pages/call,
the RUN-5 extraction pattern."""
import glob
import os
import re
import subprocess

OUT = "/home/z/my-project/lock-in/docs/research/pf-ch04-wip"
os.makedirs(OUT, exist_ok=True)

PROMPT = """Transcribe the physics textbook pages in these images for an authoring reference bank. For EACH page capture, in order:
(1) the section headings and theory text in compact summary form (keep every law, definition, formula and named result VERBATIM in plain ASCII math, e.g. F = ma, N = mg cos(theta), f_s <= mu_s N);
(2) the worked examples: their setup, the given numbers, the method steps and the final answer;
(3) every distinct FIGURE: what it shows (apparatus, free-body diagram, pulley setup, inclined plane geometry) with its key labels and angle/mass values;
(4) any table of formulae or results.
Use plain text with clear page markers 'PAGE k:' before each page's block. Math in ASCII (mu, theta, alpha, sqrt, ^2, <=, ->). Do not skip content; be complete but terse. No commentary."""

def extract(files, out_path, batch=6):
    calls = 0
    with open(out_path, "w", encoding="utf-8") as fh:
        for s in range(0, len(files), batch):
            chunk = files[s:s + batch]
            args = ["z-ai", "vision", "-p", PROMPT]
            for f in chunk:
                args += ["-i", f]
            r = subprocess.run(args, capture_output=True, text=True, timeout=600)
            raw = r.stdout
            m = re.search(r'"content"\s*:\s*"((?:[^"\\]|\\.)*)"', raw, re.S)
            content = ""
            if m:
                try:
                    content = __import__("json").loads('"' + m.group(1) + '"')
                except Exception:
                    content = m.group(1).replace("\\n", "\n").replace('\\"', '"')
            else:
                content = "[EXTRACTION FAILED] " + raw[:300]
            fh.write(f"\n\n===== BATCH pages {s+1}-{s+len(chunk)} =====\n\n")
            fh.write(content)
            calls += 1
            print(f"  batch {calls}: {os.path.basename(chunk[0])}..{os.path.basename(chunk[-1])} -> {len(content)} chars")
    print(f"wrote {out_path} ({calls} calls)")

nf = sorted(glob.glob("/tmp/pf4-refs/nf-*.jpg"))
fr = sorted(glob.glob("/tmp/pf4-refs/fr-*.jpg"))
print(f"no-friction volume: {len(nf)} pages; friction volume: {len(fr)} pages")
extract(nf, os.path.join(OUT, "p1-ch6-ref.txt"))
extract(fr, os.path.join(OUT, "p1-ch7-ref.txt"))
