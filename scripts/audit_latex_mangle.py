#!/usr/bin/env python3
"""Audit superscript pairs for bare-LaTeX / grouped-notation strings in plain fields
that the auto-pass would mangle (need $..$ wrapping instead of Unicode)."""
import re

txt = open('/home/z/my-project/tool-results/superscript_pairs3.txt', encoding='utf-8').read()
blocks = re.split(r'-{3}OLD-{3}\n', txt)[1:]
sus = []
for b in blocks:
    parts = re.split(r'-{3}NEW-{3}\n', b)
    if len(parts) != 2:
        print('MALFORMED BLOCK:', repr(b[:200]))
        continue
    old, new = parts[0], parts[1]
    latex_cmd = re.search(r'\\\\[a-zA-Z]+|\\[a-zA-Z]+', old)  # \frac or \\frac in raw source
    sub_brace = re.search(r'[a-zA-Z0-9]\_\{?[a-zA-Z0-9]', old)  # T_{r+1}, z_1, log_k
    caret_brace = re.search(r'[a-zA-Z0-9)]\^\{', old)  # a^{n-r}
    if latex_cmd or sub_brace or caret_brace:
        sus.append((old, new, bool(latex_cmd), bool(sub_brace), bool(caret_brace)))

print('suspicious pairs:', len(sus))
for old, new, lc, sb, cb in sus:
    print('---', 'L' if lc else '', 'S' if sb else '', 'C' if cb else '')
    print('OLD:', old[:230].replace('\n', ' '))
    print('NEW:', new[:230].replace('\n', ' '))
