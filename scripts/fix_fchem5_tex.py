#!/usr/bin/env python3
"""fix_fchem5_tex.py — CHEMISTRY RUN 12: the TeX-escape repair at part source.
The RUN 10/11 seats wrote raw TeX commands (\\frac, \\tfrac, \\mathrm, \\times)
inside single-quoted TS strings; JS string escapes mangle them (\\f -> formfeed,
\\t -> TAB, \\m -> m), so KaTeX received garbage — one hard .katex-error (the
\\frac span) and several silently garbled spans, caught live by the e2e battery.
The sibling convention (ch-02/ch-03, 190+ occurrences) is the double-backslash
form. This script doubles the backslashes in the four affected parts.
"""
import io
import re

WIP = "/home/z/my-project/lock-in/docs/research/fchem-ch05-wip"
TOKENS = ["\\tfrac", "\\mathrm", "\\frac", "\\times"]  # longest/most-specific first

for sid in ["501", "502", "503", "504", "505", "5R"]:
    path = f"{WIP}/part-fchem{sid}.ts"
    src = io.open(path, encoding="utf-8").read()
    total = 0
    for tok in TOKENS:
        # only single-backslash occurrences (never already-doubled); \uXXXX excluded by token shape
        pat = re.compile(r"(?<!\\)" + re.escape(tok) + r"(?![a-zA-Z])")
        src, n = pat.subn("\\\\" + tok.lstrip("\\"), src)
        total += n
    if total:
        io.open(path, "w", encoding="utf-8").write(src)
    print(f"fchem{sid}: {total} TeX escapes doubled")

# verify no raw single-backslash TeX tokens remain
pat = re.compile(r"\\[a-zA-Z]+")
clean = True
for sid in ["501", "502", "503", "504", "505", "5R"]:
    src = io.open(f"{WIP}/part-fchem{sid}.ts", encoding="utf-8").read()
    for m in pat.finditer(src):
        tok = m.group(0)
        if tok == "\\u" or re.match(r"\\u[0-9a-fA-F]{4}", tok):
            continue
        if re.match(r"\\[a-zA-Z]+", tok) and not tok.startswith("\\\\"):
            print(f"RESIDUAL fchem{sid}: {tok}")
            clean = False
print("clean" if clean else "RESIDUALS REMAIN")
