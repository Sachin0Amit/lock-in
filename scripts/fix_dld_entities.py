#!/usr/bin/env python3
"""fix_dld_entities.py — CS RUN 18: the site's RichText renderer escapes '&'
in block text fields, so HTML numeric entities (&#8212; etc.) inside para/
caption/callout/quiz/exercise strings display LITERALLY (22 hits on the L16
page alone). Entities inside SVG html strings render CORRECTLY (injected via
dangerouslySetInnerHTML). Fix: replace entities with real Unicode characters
ONLY on lines that are block-text lines (no SVG tag markers on the line).
SVG builder lines are left byte-identical."""
import re
from pathlib import Path

ROOT = Path('/home/z/my-project/docs/research/dld-ch01-wip')
MAP = {
    '&#8212;': '\u2014',  # em dash
    '&#8211;': '\u2013',  # en dash
    '&#39;': '\u2019',    # right single quote (apostrophe)
    '&#8594;': '\u2192',  # rightwards arrow
    '&#160;': '\u00a0',   # nbsp
    '&#247;': '\u00f7',   # division sign
    '&#183;': '\u00b7',   # middle dot
    '&#181;': '\u00b5',   # micro sign
    '&#8722;': '\u2212',  # minus sign
    '&#8319;': '\u207f',  # superscript n
    '&#215;': '\u00d7',   # multiplication sign
}
# a line carrying any of these markers is an SVG-builder line: leave untouched
SVG_MARKERS = ('<svg', '<text', '<line', '<rect', '<circle', '<path',
               '<polyline', '<polygon', '<ellipse', '<marker', '<defs',
               '<tspan', '<g ', '<g>', 'viewBox', 'aria-label', 'parts.push',
               'rows.push', 'p.push', 's.push', 'p.join', 'rows.join')

total = 0
for f in sorted(ROOT.glob('part-dld1*.ts')):
    out_lines, changed = [], 0
    for ln in f.read_text().splitlines(keepends=True):
        if '&#' in ln and not any(m in ln for m in SVG_MARKERS):
            new = ln
            for k, v in MAP.items():
                if k in new:
                    new = new.replace(k, v)
            if new != ln:
                changed += len(re.findall(r'&#\d+;', ln))
                ln = new
        out_lines.append(ln)
    f.write_text(''.join(out_lines))
    left = sum(len(re.findall(r'&#\d+;', l)) for l in out_lines)
    print(f'{f.name}: converted {changed}, remaining-in-file {left}')
    total += changed
print('TOTAL converted:', total)
