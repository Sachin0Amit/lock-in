#!/usr/bin/env python3
"""fix_alg67_figures.py — RUN 67 figure pass, fix round 1: drive the DOM
audit findings to zero at source (the WIP part files)."""
from pathlib import Path

WIP = Path('/home/z/my-project/docs/research/algo-ch02-wip')

def patch(path, pairs):
    p = WIP / path
    s = p.read_text()
    applied = 0
    for old, new in pairs:
        if old in s:
            s = s.replace(old, new, 1)
            applied += 1
        elif new in s:
            pass  # already applied on an earlier run (idempotent)
        else:
            raise SystemExit(f'{path}: anchor missing: {old[:70]!r}')
    p.write_text(s)
    print(f'{path}: {applied} fixes applied (idempotent)')

# ---- 2.1 part-a: RAM census strip — band items too wide, label touch
patch('part-alg21-a.ts', [
    ("""    `<rect x="20" y="${y}" width="470" height="44" rx="8" fill="${fill}"/>
<rect x="20" y="${y}" width="470" height="44" rx="8" fill="none" stroke="${stroke}" stroke-width="1.5"/>
<text x="34" y="${y + 26}" font-size="12.5" font-weight="700" fill="#1e293b">${name}</text>
<text x="150" y="${y + 26}" font-size="12" fill="#334155">${items}</text>`""",
     """    `<rect x="20" y="${y}" width="470" height="44" rx="8" fill="${fill}"/>
<rect x="20" y="${y}" width="470" height="44" rx="8" fill="none" stroke="${stroke}" stroke-width="1.5"/>
<text x="34" y="${y + 26}" font-size="12.5" font-weight="700" fill="#1e293b">${name}</text>
<text x="168" y="${y + 26}" font-size="11" fill="#334155">${items}</text>`"""),
    ("${band(46, 'ARITHMETIC', 'add · subtract · multiply · divide · remainder · floor · ceiling', '#e2e8f0', '#2563eb')}",
     "${band(46, 'ARITHMETIC', 'add · subtract · multiply · divide · floor · ceiling', '#e2e8f0', '#2563eb')}"),
    ("${band(154, 'CONTROL', 'conditional branch · unconditional branch · call · return', '#e2e8f0', '#7c3aed')}",
     "${band(154, 'CONTROL', 'conditional · unconditional branch · call · return', '#e2e8f0', '#7c3aed')}"),
])

# ---- 2.1 part-b: cost table — outer grid rect eats the totals row
patch('part-alg21-b.ts', [
    ('  <rect x="${xk}" y="72" width="${xr - xk}" height="184" fill="none" stroke="#94a3b8" stroke-width="1.5"/>',
     '  <rect x="${xk}" y="72" width="${xr - xk}" height="174" fill="none" stroke="#94a3b8" stroke-width="1.5"/>'),
])

# ---- 2.1 part-c: sorted lanes — lane labels touch the first cells
patch('part-alg21-c.ts', [
    ("""  <text x="76" y="120" font-size="12.5" font-weight="700" fill="#059669">SORTED LANE</text>
  <text x="76" y="138" font-size="11.5" fill="#64748b">every first test</text>
  <text x="76" y="153" font-size="11.5" fill="#64748b">fails at once</text>""",
     """  <text x="76" y="112" font-size="12" font-weight="700" fill="#059669">SORTED</text>
  <text x="76" y="127" font-size="12" font-weight="700" fill="#059669">LANE</text>
  <text x="76" y="146" font-size="11" fill="#64748b">every first</text>
  <text x="76" y="160" font-size="11" fill="#64748b">test fails</text>"""),
    ("""  <text x="76" y="240" font-size="12.5" font-weight="700" fill="#dc2626">REVERSED LANE</text>
  <text x="76" y="258" font-size="11.5" fill="#64748b">every key runs</text>
  <text x="76" y="273" font-size="11.5" fill="#64748b">the full ladder</text>""",
     """  <text x="76" y="232" font-size="12" font-weight="700" fill="#dc2626">REVERSED</text>
  <text x="76" y="247" font-size="12" font-weight="700" fill="#dc2626">LANE</text>
  <text x="76" y="266" font-size="11" fill="#64748b">every key runs</text>
  <text x="76" y="280" font-size="11" fill="#64748b">the full ladder</text>"""),
])

# ---- 2.2 part-a: sandwich — legend labels bottom-right, naive note below axis
patch('part-alg22-a.ts', [
    ("""  <line x1="${px(22)}" y1="${yTop - 8}" x2="${px(22)}" y2="${yBase}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${px(22)}" y="${yTop - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n₀ = 22 (the verified witness)</text>
  <text x="${px(12)}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" fill="#64748b">12</text>
  <text x="${px(30)}" y="${py(f(30)) - 10}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = ½n² − 3n</text>
  <text x="${px(48)}" y="${py(lo(48)) + 16}" text-anchor="start" font-size="12" font-weight="700" fill="#059669">c₁g = ¼n²</text>
  <text x="${px(42)}" y="${py(hi(42)) - 10}" text-anchor="start" font-size="12" font-weight="700" fill="#dc2626">c₂g = ½n²</text>
  <circle cx="${px(10)}" cy="${py(f(10))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(10) - 10}" y="${py(f(10)) + 24}" text-anchor="start" font-size="11.5" fill="#dc2626">n = 10: f = 20 &lt; 25 = ¼n² — the naive n₀ fails</text>""",
     """  <line x1="${px(22)}" y1="${yTop - 8}" x2="${px(22)}" y2="${yBase}" stroke="#7c3aed" stroke-width="1.6" stroke-dasharray="3 3"/>
  <text x="${px(22)}" y="${yTop - 14}" text-anchor="middle" font-size="12" font-weight="700" fill="#7c3aed">n₀ = 22 (the verified witness)</text>
  <text x="${px(4)}" y="${py(lo(50)) + 18}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb" paint-order="stroke" stroke="#ffffff" stroke-width="3">f(n) = ½n² − 3n</text>
  <text x="${px(4)}" y="${py(lo(50)) + 36}" text-anchor="start" font-size="11" fill="#059669" paint-order="stroke" stroke="#ffffff" stroke-width="3">c₁g = ¼n² beneath · c₂g = ½n² above</text>
  <circle cx="${px(10)}" cy="${py(f(10))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(2)}" y="${yBase + 22}" text-anchor="start" font-size="11.5" fill="#dc2626">n = 10: f = 20 &lt; 25 = ¼n² — the naive n₀ fails</text>"""),
])

# ---- 2.2 part-b: exhibit two — stacked callouts clear of curves and band
patch('part-alg22-b.ts', [
    ("""  <circle cx="${px(1)}" cy="${py(f(1))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(1) + 12}" y="${py(f(1)) - 12}" text-anchor="start" font-size="11.5" font-weight="700" fill="#dc2626">n = 1: 6 &gt; 4 — the naive n₀ = 1 fails here</text>
  <circle cx="${px(4)}" cy="${py(f(4))}" r="4.5" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="${px(4) + 12}" y="${py(f(4)) + 4}" text-anchor="start" font-size="11.5" font-weight="700" fill="#059669">n = 4: 45 ≤ 64 — the witness holds</text>
  <text x="${px(13)}" y="${py(f(13)) + 22}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = 2n² + 3n + 1</text>
  <text x="${px(15)}" y="${py(cg(15)) - 12}" text-anchor="start" font-size="12.5" font-weight="700" fill="#059669">c·g = 4n², c = 4</text>""",
     """  <circle cx="${px(1)}" cy="${py(f(1))}" r="4.5" fill="#e2e8f0" stroke="#dc2626" stroke-width="1.6"/>
  <text x="${px(1) + 6}" y="208" text-anchor="start" font-size="11.5" font-weight="700" fill="#dc2626">n = 1: 6 &gt; 4 — the naive n₀ = 1 fails here</text>
  <circle cx="${px(4)}" cy="${py(f(4))}" r="4.5" fill="#e2e8f0" stroke="#059669" stroke-width="1.6"/>
  <text x="${px(4) + 10}" y="232" text-anchor="start" font-size="11.5" font-weight="700" fill="#059669">n = 4: 45 ≤ 64 — the witness holds</text>
  <text x="${px(10)}" y="${yBase + 22}" text-anchor="start" font-size="12.5" font-weight="700" fill="#2563eb">f(n) = 2n² + 3n + 1</text>
  <text x="${px(13)}" y="128" text-anchor="start" font-size="12.5" font-weight="700" fill="#059669">c·g = 4n², c = 4</text>"""),
])

# ---- 2.2 part-c: sandwich verify bars — rescale heights (242px raw clipped)
patch('part-alg22-c.ts', [
    ("""  const bar = (x: number, w: number, h: number, color: string, name: string, val: string): string =>
    `<rect x="${x}" y="${206 - h}" width="${w}" height="${h}" fill="${color}" opacity="0.16"/>` +
    `<rect x="${x}" y="${206 - h}" width="${w}" height="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${206 - h - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${val}</text>` +
    `<text x="${x + w / 2}" y="226" text-anchor="middle" font-size="11.5" fill="#64748b">${name}</text>`""",
     """  const bar = (x: number, w: number, h: number, color: string, name: string, val: string): string => {
    const hh = h * 0.45
    return `<rect x="${x}" y="${206 - hh}" width="${w}" height="${hh}" fill="${color}" opacity="0.16"/>` +
    `<rect x="${x}" y="${206 - hh}" width="${w}" height="3" fill="${color}"/>` +
    `<text x="${x + w / 2}" y="${206 - hh - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="${color}">${val}</text>` +
    `<text x="${x + w / 2}" y="226" text-anchor="middle" font-size="11.5" fill="#64748b">${name}</text>`
  }"""),
    ("  ${bar(100, 90, 62, '#059669', '¼·10² = 25', '25')}",
     "  ${bar(100, 90, 62, '#059669', '¼·10² = 25', '25')}"),
])

# ---- 2.3 part-b: one-second census — axis note clear of the ticks
patch('part-alg23-b.ts', [
    ('  <text x="920" y="308" text-anchor="end" font-size="11.5" fill="#64748b">items per second, log scale</text>',
     '  <text x="920" y="290" text-anchor="end" font-size="11.5" fill="#64748b">items per second, log scale</text>'),
])

# ---- 2.4 part-a: billion shelf — the ellipsis row shares look 3's line
patch('part-alg24-a.ts', [
    ("    const y = 78 + (r.k === -1 ? 3 : r.k) * 24 - 24",
     "    const y = 78 + (r.k === -1 ? 4 : r.k) * 24 - 24"),
])

# ---- 2.4 part-c: factorial climb — register labels merge into the ratio line
patch('part-alg24-c.ts', [
    ("""    art += `<text x="${cx - 108}" y="${yBase - 8}" text-anchor="middle" font-size="12" font-weight="700" fill="#1e293b">${pts[i].n}</text>`
""",
     ""),
    ("""    art += `<text x="${cx - 18}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">${pts[i].r}</text>`""",
     """    art += `<text x="${cx - 18}" y="${yBase + 22}" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c3aed">${pts[i].n} — ${pts[i].r}</text>`"""),
])

# ---- 2.4 part-c: drift — unit 20 -> 14, shorter labels, nothing past the edge
patch('part-alg24-c.ts', [
    ("""  const pair = (y: number, label: string, handy: string, trueV: string, hLen: number, tLen: number): string =>
    `<text x="90" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="#7c3aed" opacity="0.14"/>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.3"/>` +
    `<text x="${208 + hLen}" y="${y + 19}" font-size="12" font-weight="700" fill="#7c3aed">${handy} — handy</text>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="#2563eb" opacity="0.14"/>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="none" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${208 + tLen}" y="${y + 53}" font-size="12" font-weight="700" fill="#2563eb">${trueV} — true lg</text>`""",
     """  const pair = (y: number, label: string, handy: string, trueV: string, hLen: number, tLen: number): string =>
    `<text x="90" y="${y + 20}" font-size="12.5" font-weight="700" fill="#1e293b">${label}</text>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="#7c3aed" opacity="0.14"/>` +
    `<rect x="200" y="${y}" width="${hLen}" height="28" rx="4" fill="none" stroke="#7c3aed" stroke-width="1.3"/>` +
    `<text x="${208 + hLen}" y="${y + 19}" font-size="12" font-weight="700" fill="#7c3aed">${handy} (handy)</text>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="#2563eb" opacity="0.14"/>` +
    `<rect x="200" y="${y + 34}" width="${tLen}" height="28" rx="4" fill="none" stroke="#2563eb" stroke-width="1.3"/>` +
    `<text x="${208 + tLen}" y="${y + 53}" font-size="12" font-weight="700" fill="#2563eb">${trueV} (true lg)</text>`"""),
    ("${pair(84, 'n = 10⁹', '27', '29.90', 27 * 20, 29.9 * 20)}",
     "${pair(84, 'n = 10⁹', '27', '29.90', 27 * 14, 29.9 * 14)}"),
    ("${pair(178, 'n = 10¹²', '36', '≈ 39.9', 36 * 20, 39.9 * 20)}",
     "${pair(178, 'n = 10¹²', '36', '≈ 39.9', 36 * 14, 39.9 * 14)}"),
])

print('fix round 1 complete')
