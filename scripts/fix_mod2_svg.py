#!/usr/bin/env python3
"""fix_mod2_svg.py — the RUN 28 rider: 40 audit-svg-overlaps issues fixed at
source in the shipped modern-physics ch-02.ts (the run-2 five-label-fix
pattern). Every replacement asserts exactly-once before applying."""
import sys

P = '/home/z/my-project/src/data/library/books/physics/modern-physics/ch-02.ts'
src = open(P, encoding='utf-8').read()
orig = src

def rep(old, new, count=1):
    global src
    n = src.count(old)
    assert n == count, f"expected {count} hit(s), got {n}: {old[:90]!r}"
    src = src.replace(old, new)

# ---------- B lesson (mod-22 stopping-potential) ----------
# halo helper right after mod2BTxt
rep("""const mod2BLine = (
  x1: number, y1:""",
"""const mod2BTxtH = (
  x: number, y: number, s: string, size = 12, fill = c2B.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f2B}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const mod2BLine = (
  x1: number, y1:""")

# svg0: three ellipse grazes -> halo
rep("p.push(mod2BTxt(150, 92, 'EMITTER (the photocathode)', 12, c2B.orange, 'start', 'bold'))",
    "p.push(mod2BTxtH(150, 92, 'EMITTER (the photocathode)', 12, c2B.orange, 'start', 'bold'))")
rep("p.push(mod2BTxt(148, 320, 'metal under study', 11, c2B.mid, 'start', 'normal', 'italic'))",
    "p.push(mod2BTxtH(148, 320, 'metal under study', 11, c2B.mid, 'start', 'normal', 'italic'))")
rep("p.push(mod2BTxt(24, 132, 'light of frequency f', 12, c2B.amber, 'start', 'bold'))",
    "p.push(mod2BTxtH(24, 132, 'light of frequency f', 12, c2B.amber, 'start', 'bold'))")
# svg0: mA centred in the meter circle, clear of the two battery drops
rep("p.push(mod2BTxt(228, 375, 'mA', 12, c2B.tealInk, 'middle', 'bold'))",
    "p.push(mod2BTxt(238, 368, 'mA', 12, c2B.tealInk, 'middle', 'bold'))")
# svg0: battery label fully inside the canvas rect (TEXT/RECT was the bg border)
rep("p.push(mod2BTxt(258, 430, 'variable reverse battery', 11.5, c2B.amber, 'start', 'bold'))",
    "p.push(mod2BTxt(258, 414, 'variable reverse battery', 11.5, c2B.amber, 'start', 'bold'))")
# svg0: the two caution lines -> three short lines clear of meter/battery/wires
rep("""  p.push(mod2BTxt(30, 402, 'the photocurrent reads zero exactly when the', 11.5, c2B.mid, 'start'))
  p.push(mod2BTxt(30, 418, 'reverse potential equals the stopping potential V', 11.5, c2B.mid, 'start'))""",
"""  p.push(mod2BTxt(24, 386, 'the photocurrent reads zero exactly', 11.5, c2B.mid, 'start'))
  p.push(mod2BTxt(24, 400, 'when the reverse potential', 11.5, c2B.mid, 'start'))
  p.push(mod2BTxt(24, 414, 'equals the stopping potential V', 11.5, c2B.mid, 'start'))""")
# svg1: cap the two data lines at the plot top (4 CLIP/line)
rep("p.push(mod2BLine(fx(5.6), vy(naV(5.6)), fx(8.3), vy(naV(8.3)), c2B.orange, 2.4))",
    "p.push(mod2BLine(fx(5.6), vy(naV(5.6)), fx(6.52), vy(naV(6.52)), c2B.orange, 2.4))")
rep("p.push(mod2BLine(fx(4.7), vy(csV(4.7)), fx(8.3), vy(csV(8.3)), c2B.teal, 2.4))",
    "p.push(mod2BLine(fx(4.7), vy(csV(4.7)), fx(5.6), vy(csV(5.6)), c2B.teal, 2.4))")
# svg1: slope bracket onto the visible span of the line
rep("const bx1 = fx(7.0), by1 = vy(naV(7.0)), bx2 = fx(8.0), by2 = vy(naV(8.0))",
    "const bx1 = fx(6.0), by1 = vy(naV(6.0)), bx2 = fx(6.45), by2 = vy(naV(6.45))")
rep("p.push(mod2BTxt((bx1 + bx2) / 2, by1 + 48, 'slope = h/e = 4.136\u00d710\u207b\u00b9\u2075 V\u00b7s', 11.5, c2B.amber, 'middle', 'bold'))",
    "p.push(mod2BTxt(185, 260, 'slope = h/e = 4.136\u00d710\u207b\u00b9\u2075 V\u00b7s', 11.5, c2B.amber, 'middle', 'bold'))")
# svg1: separate the two intercept labels vertically
rep("p.push(mod2BTxt(x0 + 12, vy(-1.900) + 14, '\u22121.900 = \u2212\u03c6/e Cs', 11, c2B.teal, 'start'))",
    "p.push(mod2BTxt(x0 + 12, vy(-1.900) + 34, '\u22121.900 = \u2212\u03c6/e Cs', 11, c2B.teal, 'start'))")
# svg3: 600 nm label over the band borders -> halo
rep("p.push(mod2BTxt(fx(5.0) + 10, y + 27, '600 nm photon \u2014 dead for Na (E 2.066 < \u03c6 2.28)', 11, c2B.red, 'start', 'bold'))",
    "p.push(mod2BTxtH(fx(5.0) + 10, y + 27, '600 nm photon \u2014 dead for Na (E 2.066 < \u03c6 2.28)', 11, c2B.red, 'start', 'bold'))")
# svg3: grow the canvas for the bottom caption (CLIP/text)
rep("""  p.push(mod2BRect(0, 0, 720, 360, c2B.white))
  // dead-zone bands (below each f0)""",
"""  p.push(mod2BRect(0, 0, 720, 384, c2B.white))
  // dead-zone bands (below each f0)""")
rep("return mod2BSvg(720, 360, 'Threshold frequencies of sodium and cesium",
    "return mod2BSvg(720, 384, 'Threshold frequencies of sodium and cesium")

# ---------- C lesson (mod-23 work-functions) ----------
# svg1: Ag label anchored start beside its tick (was colliding with Cu)
rep("""  const marks: Array<[string, number, string, number]> = [""",
    """  const marks: Array<[string, number, string, number, number]> = [""")
rep("""    ['Ag \u00b7 291.09', 291.09, c2C.red, 1],""",
    """    ['Ag \u00b7 291.09', 291.09, c2C.red, 1, 1],""")
rep("""  for (const [lbl, lam, col, row] of marks) {
    const x = lamX(lam)
    const yLab = row === 0 ? 58 : 88
    p.push(mod2CLine(x, 114, x, 174, col, 2.2))
    p.push(mod2CLine(x, yLab + 8, x, 112, col, 1.2, '3 3'))
    p.push(mod2CTxt(x, yLab, lbl, 11, col, 'middle', '700'))
  }""",
"""  for (const [lbl, lam, col, row, side] of marks) {
    const x = lamX(lam)
    const yLab = row === 0 ? 58 : 88
    p.push(mod2CLine(x, 114, x, 174, col, 2.2))
    p.push(mod2CLine(x, yLab + 8, x, 112, col, 1.2, '3 3'))
    p.push(mod2CTxt(side ? x + 8 : x, yLab, lbl, 11, col, side ? 'start' : 'middle', '700'))
  }""")
# svg2: E-line start clear of the Zn label zone
rep("p.push(mod2CLine(50, yLine, 620, yLine, c2C.orange, 2.4, '8 5'))",
    "p.push(mod2CLine(62, yLine, 620, yLine, c2C.orange, 2.4, '8 5'))")
# svg2: badge floors
rep("p.push(mod2CTxt(415, 66, '1.907 eV', 9.5, c2C.orange, 'middle', '700'))",
    "p.push(mod2CTxt(415, 66, '1.907 eV', 10.5, c2C.orange, 'middle', '700'))")
rep("p.push(mod2CTxt(415, 90, '0.007 eV', 9, c2C.orange, 'middle', '700'))",
    "p.push(mod2CTxt(415, 90, '0.007 eV', 10.5, c2C.orange, 'middle', '700'))")
rep("p.push(mod2CTxt(415, 114, 'Cs: 1.90', 9.5, c2C.teal, 'middle', '700'))",
    "p.push(mod2CTxt(415, 114, 'Cs: 1.90', 10.5, c2C.teal, 'middle', '700'))")
# svg3: bright-beam label above every arrow tail
rep("p.push(mod2CTxt(424, 58, 'same \u03bb, 8\u00d7 brighter', 11.5, c2C.orange, 'start', '700'))",
    "p.push(mod2CTxt(424, 50, 'same \u03bb, 8\u00d7 brighter', 11.5, c2C.orange, 'start', '700'))")
# svg4: photon label clear of the arrow tail; verdict block up-right
rep("p.push(mod2CTxt(452, 52, 'one 500-nm photon,', 11, c2C.orange, 'start', '700'))",
    "p.push(mod2CTxt(430, 52, 'one 500-nm photon,', 11, c2C.orange, 'start', '700'))")
rep("p.push(mod2CTxt(555, 62, 'quantum verdict', 12, c2C.teal, 'middle', '700'))",
    "p.push(mod2CTxt(600, 36, 'quantum verdict', 12, c2C.teal, 'middle', '700'))")
rep("p.push(mod2CTxt(555, 80, 'ejection < 10\u207b\u2079 s', 12.5, c2C.tealInk, 'middle', '700'))",
    "p.push(mod2CTxt(610, 56, 'ejection < 10\u207b\u2079 s', 12.5, c2C.tealInk, 'middle', '700'))")

# ---------- D lesson (mod-24 photons-have-momentum) ----------
# svg0: 400 nm census label below the shell caption
rep("p.push(mod2DTxt(462, 140, '400 nm photon: E = 3.100 eV', 10.5, c2D.orange, 'start'))",
    "p.push(mod2DTxt(470, 184, '400 nm photon: E = 3.100 eV', 10.5, c2D.orange, 'start'))")
# svg1: per-label dy in the census loop
rep("""  for (const [lam, lbl, lx, anchor] of [
    [400, '400 nm: 1.6565\\u00D710\\u207B\\u00B2\\u2077', 372, 'end'],
    [500, '500 nm: 1.3252\\u00D710\\u207B\\u00B2\\u2077', 447, 'end'],
    [600, '600 nm: 1.1043\\u00D710\\u207B\\u00B2\\u2077', 522, 'end'],
    [700, '700 nm: 9.4658\\u00D710\\u207B\\u00B2\\u2078', 597, 'end'],
  ] as Array<[number, string, number, string]>) {
    const pk = 662.607 / lam
    p.push(mod2DDot(gx(lam), gy(pk), c2D.orange, 4.5))
    p.push(mod2DTxt(lx, gy(pk) - 8, lbl, 10.5, c2D.orange, anchor))
  }""",
"""  for (const [lam, lbl, lx, anchor, dy] of [
    [400, '400 nm: 1.6565\\u00D710\\u207B\\u00B2\\u2077', 372, 'end', undefined],
    [500, '500 nm: 1.3252\\u00D710\\u207B\\u00B2\\u2077', 445, 'end', 17],
    [600, '600 nm: 1.1043\\u00D710\\u207B\\u00B2\\u2077', 522, 'end', undefined],
    [700, '700 nm: 9.4658\\u00D710\\u207B\\u00B2\\u2078', 597, 'end', 20],
  ] as Array<[number, string, number, string, number?]>) {
    const pk = 662.607 / lam
    p.push(mod2DDot(gx(lam), gy(pk), c2D.orange, 4.5))
    p.push(mod2DTxt(lx, gy(pk) + (dy === undefined ? -8 : dy), lbl, 10.5, c2D.orange, anchor))
  }""")
# svg1: bracket label below its arrow (was grazing the X-ray note rect)
rep("p.push(mod2DTxt((gx(400) + gx(700)) / 2, 102, '\\u00D71.75 = 700/400', 11.5, c2D.tealInk, 'middle', '700'))",
    "p.push(mod2DTxt((gx(400) + gx(700)) / 2, 126, '\u00d71.75 = 700/400', 11.5, c2D.tealInk, 'middle', '700'))")
# svg1: the 800 nm annotation inside the canvas, clear of the axis title
rep("p.push(mod2DTxt(680, y0 + 40, '800 nm \\u2192', 10.5, c2D.mid, 'end'))",
    "p.push(mod2DTxt(648, y0 + 32, '800 nm \\u2192', 10.5, c2D.mid, 'end'))")
# svg2: sail titles clear of the sail-rect top edges
rep("p.push(mod2DTxt(200, 80, 'ABSORBING SAIL', 11.5, c2D.tealInk, 'middle', '700'))",
    "p.push(mod2DTxt(200, 76, 'ABSORBING SAIL', 11.5, c2D.tealInk, 'middle', '700'))")
rep("p.push(mod2DTxt(560, 80, 'MIRROR SAIL', 11.5, c2D.tealInk, 'middle', '700'))",
    "p.push(mod2DTxt(560, 76, 'MIRROR SAIL', 11.5, c2D.tealInk, 'middle', '700'))")
rep("p.push(mod2DTxt(527, 172, 'the photon rebounds', 10.5, c2D.tealInk, 'middle'))",
    "p.push(mod2DTxt(562, 175, 'the photon rebounds', 10.5, c2D.tealInk, 'middle'))")
# svg4: recoil arrow and scattered wave leave the electron's edge
rep("p.push(mod2DArrow(240, 200, 180, 270, c2D.red, 2.6))",
    "p.push(mod2DArrow(222, 218, 180, 270, c2D.red, 2.6))")
rep("p.push(mod2DWave(240, 200, ox, oy, 6, 5, c2D.orange, 2.4))",
    "p.push(mod2DWave(260, 183, ox, oy, 6, 5, c2D.orange, 2.4))")
rep("p.push(mod2DTxt(278, 162, '\\u03B8', 12.5, c2D.amber, 'middle', '700'))",
    "p.push(mod2DTxt(272, 152, '\\u03B8', 12.5, c2D.amber, 'middle', '700'))")

open(P, 'w', encoding='utf-8').write(src)
print(f"OK — {len(src)-len(orig):+d} chars; all replacements applied")
