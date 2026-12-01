#!/usr/bin/env python3
"""fix_eng201_dups.py — de-duplicate { kind: ... } block lines in part-eng201.ts
(global: any duplicated block line is a MultiEdit artifact) and repair the
b21Nouns array's missing closing bracket."""
import re
from pathlib import Path

P = Path('/home/z/my-project/lock-in/docs/research/english-ch02-wip/part-eng201.ts')
lines = P.read_text().split('\n')
out = []
seen = set()
removed = 0
for ln in lines:
    s = ln.strip()
    if s.startswith("{ kind: ") and s.endswith("},"):
        key = re.sub(r'\s+', ' ', s)
        if key in seen:
            removed += 1
            continue
        seen.add(key)
    out.append(ln)
text = '\n'.join(out)

# generic repair: every `const bXX: Block[] = [` array must be closed with `]` before the next decl
decls = [m.start() for m in re.finditer(r'const \w+: Block\[\] = \[', text)]
positions = sorted(decls) + [len(text)]
fixed = 0
for i, start in enumerate(decls):
    end = positions[i + 1] if i + 1 < len(positions) else len(text)
    seg_start = text.find('[', start)
    seg = text[seg_start:end if end > seg_start else len(text)]
    if not seg.rstrip().endswith(']'):
        text = text[:end] + '\n]\n' + text[end:]
        fixed += 1
        # recompute positions after insertion
        text_len_shift = 3
        decls = [d + (text_len_shift if d > end else 0) for d in decls]
        positions = sorted(decls) + [len(text)]
if fixed:
    print('closing brackets restored:', fixed)
P.write_text(text)
print('removed', removed, 'duplicate block lines')
