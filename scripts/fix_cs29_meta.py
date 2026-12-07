#!/usr/bin/env python3
"""One-shot fixer for assemble_cs29.py escaping (backslash-backslash-quote
inside single-quoted strings is a syntax error in Python)."""
from pathlib import Path

p = Path('/home/z/my-project/scripts/assemble_cs29.py')
t = p.read_text()
BAD = chr(92) + chr(92) + chr(39)      # \ \ '
t = t.replace(BAD, chr(8242))           # -> prime U+2032
t = t.replace('don' + chr(8242) + 't-cares', 'don' + chr(8217) + 't-cares')
t = t.replace('designer' + chr(8242) + 's', 'designer' + chr(8217) + 's')
t = t.replace('4.1' + chr(8242) + 's', '4.1' + chr(8217) + 's')
p.write_text(t)
print('fixed; residual bad sequences:', t.count(BAD))
