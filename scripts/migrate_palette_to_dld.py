#!/usr/bin/env python3
"""migrate_palette_to_dld.py — ONE-SHOT palette migration: recolor every
authored book's SVG figures to the Digital Logic Design scheme.

DLD target scheme (11 colors):
  ink #1e293b | mid-ink #334155 | secondary #64748b | light stroke #94a3b8
  light fill #e2e8f0 | structure #2563eb | secondary structure #059669
  accent2 #7c3aed | highlight #d97706 | warning #dc2626 | white #ffffff

Mapping is by ROLE (warm palette -> DLD):
  ink #166534 -> #1e293b        green structure #16a34a -> #2563eb
  mid #65a30d -> #64748b        teal #0d9488 -> #059669
  tealInk #0f766e -> #334155    orange accent #ea580c -> #7c3aed
  panel #fef3c7 -> #e2e8f0      panel2 #ffedd5 -> #e2e8f0
  sep #fcd34d -> #94a3b8        faint #5eead4 -> #94a3b8
  paper #fffdf5 -> #ffffff      dark ink #1c1917 -> #1e293b
  amber #d97706 / red #dc2626 / white #ffffff stay.
Stragglers (variant shades) map by family: 600-ish mains -> family main,
700-900 darks -> family main, 50-200 lights -> #e2e8f0, 300s resolved by
fill/stroke context (stroke -> #94a3b8, fill -> #e2e8f0).
DLD itself: only the #dc262b typo normalizes to #dc2626.
Palette comments refresh to the new scheme names."""
import re
from pathlib import Path

BASE = Path('src/data/library/books')
AUTHORED = [
    'foundation-mathematics', 'arithmetic-and-number-systems', 'elementary-algebra',
    'advanced-algebra', 'geometry', 'coordinate-geometry', 'statistics',
    'computer-fundamentals', 'digital-logic-design', 'operating-systems',
    'engineering-mechanics', 'world-history', 'political-science', 'english',
    'foundation-physics', 'foundation-economics', 'microeconomics', 'macroeconomics',
    'foundation-chemistry', 'cell-biology', 'anatomy',
]

TARGET = {'#ffffff', '#1e293b', '#334155', '#64748b', '#94a3b8', '#e2e8f0',
          '#2563eb', '#059669', '#7c3aed', '#d97706', '#dc2626'}

EXPLICIT = {
    '#166534': '#1e293b', '#16a34a': '#2563eb', '#65a30d': '#64748b',
    '#0d9488': '#059669', '#0f766e': '#334155', '#ea580c': '#7c3aed',
    '#fef3c7': '#e2e8f0', '#ffedd5': '#e2e8f0', '#fcd34d': '#94a3b8',
    '#5eead4': '#94a3b8', '#fffdf5': '#ffffff', '#1c1917': '#1e293b',
    '#f59e0b': '#d97706', '#b45309': '#d97706', '#c2410c': '#7c3aed',
    '#dcfce7': '#e2e8f0', '#ccfbf1': '#e2e8f0', '#15803d': '#2563eb',
    '#b91c1c': '#dc2626', '#0e7490': '#059669', '#14532d': '#1e293b',
    '#dc262b': '#dc2626',
    # stragglers: 700-900 darks + 600 mains + 50-200 lights by family
    '#047857': '#059669', '#064e3b': '#059669', '#065f46': '#059669',
    '#0891b2': '#059669', '#115e59': '#059669', '#134e4a': '#059669',
    '#155e75': '#059669', '#164e63': '#059669',
    '#365314': '#64748b', '#3f6212': '#64748b', '#4d7c0f': '#64748b',
    '#84cc16': '#64748b',
    '#41117a': '#7c3aed', '#4c1d95': '#7c3aed', '#6d28d9': '#7c3aed',
    '#7a2fd0': '#7c3aed', '#9333ea': '#7c3aed', '#7c2d12': '#7c3aed',
    '#9a3412': '#7c3aed', '#f97316': '#7c3aed',
    '#881337': '#dc2626', '#991b1b': '#dc2626', '#7f1d1d': '#dc2626',
    '#9f1239': '#dc2626', '#be123b': '#dc2626', '#be123c': '#dc2626',
    '#e11d48': '#dc2626',
    '#a16207': '#d97706', '#fbbf24': '#d97706',
    '#475569': '#64748b', '#a8a29e': '#94a3b8', '#f5f5f4': '#e2e8f0',
    '#99f6e4': '#e2e8f0', '#a5f3fc': '#e2e8f0', '#a7f3d0': '#e2e8f0',
    '#bbf7d0': '#e2e8f0', '#c7d2fe': '#e2e8f0', '#cffafe': '#e2e8f0',
    '#d1fae5': '#e2e8f0', '#d9f99d': '#e2e8f0', '#ddd6fe': '#e2e8f0',
    '#e0e7ff': '#e2e8f0', '#e6d9fb': '#e2e8f0', '#e9d5ff': '#e2e8f0',
    '#ecfccb': '#e2e8f0', '#ecfdf5': '#e2e8f0', '#ecfeff': '#e2e8f0',
    '#ede9fe': '#e2e8f0', '#eef2ff': '#e2e8f0', '#f0fdf4': '#e2e8f0',
    '#f0fdfa': '#e2e8f0', '#f1eaff': '#e2e8f0', '#f3e8ff': '#e2e8f0',
    '#f5f3ff': '#e2e8f0', '#f7fee7': '#e2e8f0', '#faf5ff': '#e2e8f0',
    '#faf7ff': '#e2e8f0', '#fce7f3': '#e2e8f0', '#fdf3d8': '#e2e8f0',
    '#fecaca': '#e2e8f0', '#fecdd3': '#e2e8f0', '#fed7aa': '#e2e8f0',
    '#fee2e2': '#e2e8f0', '#fef9c3': '#e2e8f0', '#ffe4e6': '#e2e8f0',
    '#fff1f2': '#e2e8f0', '#fff7ed': '#e2e8f0', '#fffbeb': '#e2e8f0',
}

# 300-shade lights: resolved by fill/stroke context
CTX = ['#67e8f9', '#6ee7b7', '#86efac', '#bef264', '#c4b5fd', '#c9b4ef',
       '#d8b4fe', '#fb7185', '#fda4af', '#fdba74', '#fde68a', '#a5b4fc']

COMMENT_REFRESH = [
    ('primary text — rich green ink', 'primary text — slate ink'),
    ('primary text — deep violet ink', 'primary text — slate ink'),
    ('mid text — bright lime', 'mid text — slate secondary'),
    ('teal ink text', 'slate ink text'),
    ('teal ink', 'slate ink'),
    ('amber tinted fill', 'light slate fill'),
    ('orange tinted fill', 'light slate fill'),
    ('teal tinted fill', 'light slate fill'),
    ('violet tinted fill', 'light slate fill'),
    ('emerald tinted fill', 'light slate fill'),
    ('structure strokes — vivid green', 'structure strokes — blue'),
    ('rich green ink', 'slate ink'),
    ('bright lime', 'slate'),
    ('vivid green', 'blue'),
    ('vivid orange', 'violet'),
    ('vivid teal', 'emerald'),
]


def resolve_ctx(text: str, color: str):
    """Replace ctx-classified color occurrences: stroke -> #94a3b8, else #e2e8f0."""
    out = []
    i = 0
    pat = re.compile(re.escape(color), re.I)
    for m in pat.finditer(text):
        window = text[max(0, m.start() - 80):m.start()]
        target = '#94a3b8' if re.search(r'stroke[^\n]{0,20}$', window) else '#e2e8f0'
        out.append((m.start(), m.end(), target))
    for s, e, t in reversed(out):
        text = text[:s] + t + text[e:]
    return text


def migrate_file(path: Path) -> int:
    t = path.read_text(encoding='utf-8')
    orig = t
    n = 0
    for src, dst in EXPLICIT.items():
        if re.search(re.escape(src), t, re.I):
            n += len(re.findall(re.escape(src), t, re.I))
            t = re.sub(re.escape(src), dst, t, flags=re.I)
    for c in CTX:
        if re.search(re.escape(c), t, re.I):
            before = len(re.findall(re.escape(c), t, re.I))
            t = resolve_ctx(t, c)
            n += before
    for a, b in COMMENT_REFRESH:
        t = t.replace(a, b)
    if t != orig:
        path.write_text(t, encoding='utf-8')
    return n


def main():
    total = 0
    files = 0
    for book in AUTHORED:
        for f in sorted(BASE.glob(f'*/{book}/ch-*.ts')):
            k = migrate_file(f)
            if k:
                files += 1
            total += k
    print(f'recolored {total} color tokens across {files} chapter files')
    # ---- the census assertion: only target colors remain ----
    leftover = {}
    for book in AUTHORED:
        for f in sorted(BASE.glob(f'*/{book}/ch-*.ts')):
            for m in re.findall(r'#[0-9a-fA-F]{6}\b', f.read_text(encoding='utf-8')):
                c = m.lower()
                if c not in TARGET:
                    leftover.setdefault(c, [0, str(f)])
                    leftover[c][0] += 1
    if leftover:
        print('NON-TARGET COLORS REMAIN:')
        for c, (n, f) in sorted(leftover.items()):
            print(f'  {c} x{n}  ({f})')
        raise SystemExit(1)
    print('census assertion PASS: only the 11 DLD-scheme colors remain')


if __name__ == '__main__':
    main()
