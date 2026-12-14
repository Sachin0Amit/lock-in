#!/usr/bin/env python3
"""fix_fphys3_tex.py — CHEMISTRY RUN 16 (rider 1a): the TEX-ESCAPE WALL fixer for the
four ch.3 part files. Doubles every single-backslash TeX command inside
single-quoted TS strings (the RUN 12 bug class: single backslashes are eaten
by JS string parsing), while protecting the legitimate \\uXXXX unicode escapes.
Audit tool pattern: scripts/fix_fphys2_tex.py."""
import re

FILES = [
    "/home/z/my-project/lock-in/docs/research/fphys-ch03-wip/part-fphys301.ts",
    "/home/z/my-project/lock-in/docs/research/fphys-ch03-wip/part-fphys302.ts",
    "/home/z/my-project/lock-in/docs/research/fphys-ch03-wip/part-fphys303.ts",
    "/home/z/my-project/lock-in/docs/research/fphys-ch03-wip/part-fphys304.ts",
]

# single backslash + (letters | , | ;) not preceded by a backslash and not a \uXXXX escape
PAT = re.compile(r'(?<!\\)\\(?!u[0-9a-fA-F]{4})([a-zA-Z]+|[,;])')

for path in FILES:
    with open(path, encoding="utf-8") as f:
        text = f.read()
    hits = len(PAT.findall(text))
    if hits:
        text = PAT.sub(lambda m: "\\\\" + m.group(1), text)
        with open(path, "w", encoding="utf-8") as f:
            f.write(text)
    # verify: no single-backslash TeX left (outside \\ doubles and \\uXXXX)
    residual = re.findall(r'(?<!\\)\\(?!u[0-9a-fA-F]{4})[a-zA-Z,;]', text)
    print(f"{path.split('/')[-1]}: doubled {hits}, residual {len(residual)}")
