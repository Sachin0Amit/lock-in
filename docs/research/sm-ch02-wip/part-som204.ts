import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som204 — seat 2.4 'Deformation of Solids: Elastic and Plastic' (ENG RUN 22).
 * Every number rides the 100 GREEN pins of scripts/pin_check_sm2.py at the
 * pinned rounding exactly (W1 the load-unload cycle on the register: load to
 * eps 0.0200 -> sigma 330.0000; unload: elastic recovery 330/200000 =
 * 0.0016500, permanent set 0.0183500, the shares sum to the load strain; on
 * the 50 mm gauge: elastic delta 0.0825 mm, plastic 0.9175 mm; W3 reloading
 * climbs the unload line — the new proportional limit is the unload stress
 * 330.0000, a raise of 80.0000 over the old yield 250; W4 fatigue: Se =
 * 0.5 × 400 = 200.0000 MPa, amplitude ±150 survives the knee, ±220 fails at
 * finite life, aluminum carries NO knee; W6 the elastic design posture:
 * working 150 vs yield 250 -> FOS 1.6667, vs ultimate 400 -> 2.6667; plus
 * the pinned variants E1 the unload variant (to eps 0.0500 -> sigma
 * 380.0000; recovery 0.0019000, set 0.0481000, plastic delta 2.4050 mm on
 * the 50 mm gauge), E2 the re-yield census (new proportional limit
 * 380.0000; raise 130.0000 = +52%), E3 the fatigue census (±180 survives
 * Se 200, ±210 fails), E4 the formed-strip springback (recovery 0.0019000,
 * springback share 3.8000%, residual 0.0481000). Named, not computed: the
 * residual stresses, the plastic deformation of ductile members and the
 * Bauschinger effect — ch.3+ territory per the honest ledger.
 * Helper family somG (stems somG, c204, f204), palette c204 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register read live from the LC catdir TOC (2.6 elastic vs plastic
 * behavior, 2.7 repeated loadings; fatigue, 2.19-2.20 the named territory)
 * + NPTEL IITKGP Analysis of Strain arc + MIT 2.001 (SOURCE_LOG
 * eng-sm-ch02-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c204 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f204 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somGTxt = (x: number, y: number, s: string, size = 13, color = c204.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f204}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somGLine = (x1: number, y1: number, x2: number, y2: number, color = c204.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somGRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somGCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somGDot = (x: number, y: number, color = c204.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somGPoly = (pts: [number, number][], color = c204.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somGArrow = (x1: number, y1: number, x2: number, y2: number, color = c204.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somGLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the load-unload cycle: panel A the full register with the cycle
 * marked; panel B the zoomed unload corner — the parallel line lands at
 * permanent set 0.0183500. */
const somGF1 = (): string => {
  const parts: string[] = []
  const x0 = 46, y0 = 252, x1 = 250, yT = 40
  const X = (e: number) => x0 + (e / 0.26) * (x1 - x0)
  const Y = (s: number) => y0 - (s / 420) * (y0 - yT)
  parts.push(somGRect(20, 30, 244, 246, c204.panel, c204.sep, 1.2, 8))
  parts.push(somGLine(x0, y0, x1 + 8, y0, c204.ink, 2))
  parts.push(somGLine(x0, y0, x0, yT - 6, c204.ink, 2))
  const reg: [number, number][] = [[0, 0], [0.00125, 250], [0.015, 250], [0.02, 330], [0.05, 380], [0.1, 395], [0.18, 400], [0.25, 320]]
  parts.push(somGPoly(reg.map(([e, s]) => [X(e), Y(s)] as [number, number]), c204.green, 2.8))
  const ux0 = X(0.02), uy0 = Y(330), ux1 = X(0.01835), uy1 = Y(0)
  parts.push(somGLine(ux0, uy0, ux1, uy1, c204.red, 2.4))
  parts.push(somGDot(ux0, uy0, c204.red, 5))
  parts.push(somGTxt(ux0 + 6, uy0 - 6, '(0.0200, 330)', 10, c204.red, 'start', '700'))
  parts.push(somGDot(ux1, uy1, c204.amber, 5))
  parts.push(somGTxt(ux1 - 4, uy1 + 16, 'set 0.0183', 9.5, c204.amber, 'end', '700'))
  parts.push(somGTxt((x0 + x1) / 2, 292, 'ε (the full register)', 11, c204.ink))
  parts.push(somGTxt(x0 + 34, 52, 'unload', 10.5, c204.red, 'start', '700'))
  const zx0 = 296, zx1 = 528, zy0 = 252, zyT = 60
  const ZX = (e: number) => zx0 + ((e - 0.0175) / 0.0032) * (zx1 - zx0)
  const ZY = (s: number) => zy0 - (s / 345) * (zy0 - zyT)
  parts.push(somGRect(274, 30, 262, 246, c204.panel, c204.sep, 1.2, 8))
  parts.push(somGLine(zx0, zy0, zx1 + 6, zy0, c204.ink, 2))
  parts.push(somGLine(zx0, zy0, zx0, zyT - 6, c204.ink, 2))
  parts.push(somGTxt((zx0 + zx1) / 2, zy0 + 20, 'ε (the zoomed corner)', 11, c204.ink))
  parts.push(somGLine(ZX(0.01835), zy0, ZX(0.02), ZY(330), c204.red, 3))
  parts.push(somGDot(ZX(0.02), ZY(330), c204.red, 5))
  parts.push(somGTxt(ZX(0.02) - 8, ZY(330) - 10, 'load (0.0200, 330.0000)', 10.5, c204.red, 'end', '700'))
  parts.push(somGTxt(ZX(0.01835), zy0 + 16, '0.0183500', 10.5, c204.amber, 'middle', '700'))
  parts.push(somGLine(zx0, ZY(0.0016500 * 43 / 1), zx1, ZY(0.0016500 * 43 / 1) - 4, c204.sep, 1.2, '3 4'))
  parts.push(somGTxt(zx0 + 8, zyT + 8, 'unload ∥ elastic slope', 10.5, c204.tealInk, 'start', '700'))
  parts.push(somGTxt(zx0 + 8, zyT + 24, 'recovery 0.0016500', 10.5, c204.tealInk, 'start'))
  parts.push(somGTxt(zx0 + 8, zyT + 40, 'set 0.0183500', 10.5, c204.amber, 'start'))
  return somGSvg(560, 316, 'The load-unload cycle: the full register with the cycle marked, and the zoomed corner where the parallel unload line lands at permanent set 0.0183500', parts)
}

/* F2 — the shares bar: elastic recovery 0.0016500 (8.25%) + plastic
 * permanent set 0.0183500 (91.75%) = load strain 0.0200; the gauge deltas
 * 0.0825 mm / 0.9175 mm ride the labels. */
const somGF2 = (): string => {
  const parts: string[] = []
  const bx = 60, by = 120, bw = 440, bh = 46
  const recW = bw * 0.00165 / 0.02
  parts.push(somGRect(bx, by, recW, bh, c204.teal, '', 0, 5))
  parts.push(somGRect(bx + recW, by, bw - recW, bh, c204.amber, '', 0, 5))
  parts.push(somGTxt(bx + recW / 2, by + 28, 'recovery', 10.5, c204.white, 'middle', '700'))
  parts.push(somGTxt(bx + recW + (bw - recW) / 2, by + 28, 'permanent set', 11.5, c204.white, 'middle', '700'))
  parts.push(somGTxt(bx + recW / 2, by - 10, '0.0016500', 11.5, c204.tealInk, 'middle', '700'))
  parts.push(somGTxt(bx + recW / 2, by - 26, '8.25%', 10.5, c204.mid, 'middle'))
  parts.push(somGTxt(bx + recW + (bw - recW) / 2, by - 10, '0.0183500', 11.5, c204.amber, 'middle', '700'))
  parts.push(somGTxt(bx + recW + (bw - recW) / 2, by - 26, '91.75%', 10.5, c204.mid, 'middle'))
  parts.push(somGLine(bx, by + bh + 8, bx + bw, by + bh + 8, c204.ink, 2))
  parts.push(somGTxt(bx + bw / 2, by + bh + 30, 'load strain 0.0200 — the shares ALWAYS sum to it', 11.5, c204.ink, 'middle', '700'))
  parts.push(somGTxt(bx + bw / 2, by + bh + 50, 'on the 50 mm gauge: elastic Δ 0.0825 mm + plastic Δ 0.9175 mm', 11, c204.tealInk, 'middle'))
  parts.push(somGTxt(bx + bw / 2, by + bh + 70, '(the same split, now in machine-visible millimeters)', 10.5, c204.mid, 'middle'))
  return somGSvg(560, 220, 'The elastic and plastic shares of the 0.0200 load strain: recovery 0.0016500 plus permanent set 0.0183500, gauge deltas 0.0825 and 0.9175 mm', parts)
}

/* F3 — the reloading path: the reload climbs the unload line; the new
 * proportional limit is the unload stress 330.0000 (raise 80.0000 over
 * the old yield 250) — strain hardening defined, not asserted. */
const somGF3 = (): string => {
  const parts: string[] = []
  const zx0 = 70, zx1 = 330, zy0 = 262, zyT = 56
  const ZX = (e: number) => zx0 + ((e - 0.0175) / 0.0055) * (zx1 - zx0)
  const ZY = (s: number) => zy0 - (s / 400) * (zy0 - zyT)
  parts.push(somGLine(zx0, zy0, zx1 + 8, zy0, c204.ink, 2))
  parts.push(somGLine(zx0, zy0, zx0, zyT - 6, c204.ink, 2))
  parts.push(somGTxt((zx0 + zx1) / 2, zy0 + 20, 'ε', 11.5, c204.ink))
  parts.push(somGTxt(zx0 - 36, (zy0 + zyT) / 2, 'σ (MPa)', 11.5, c204.ink, 'middle'))
  parts.push(somGLine(zx0, ZY(250), zx1, ZY(250), c204.mid, 1.6, '6 5'))
  parts.push(somGTxt(zx0 + 6, ZY(250) - 6, 'old yield 250.0000', 10.5, c204.mid, 'start'))
  parts.push(somGLine(zx0, ZY(330), zx1, ZY(330), c204.teal, 1.8, '6 5'))
  parts.push(somGTxt(zx0 + 6, ZY(330) - 6, 'new proportional limit 330.0000', 11, c204.teal, 'start', '700'))
  parts.push(somGLine(ZX(0.01835), ZY(0), ZX(0.02), ZY(330), c204.red, 2.6, '5 4'))
  parts.push(somGTxt(ZX(0.0194), ZY(120), 'the unload line', 10.5, c204.red, 'start'))
  parts.push(somGArrow(ZX(0.01875), ZY(60), ZX(0.0195), ZY(240), c204.orange, 2.6))
  parts.push(somGTxt(ZX(0.0198), ZY(290), 'reload climbs the SAME line', 11, c204.orange, 'start', '700'))
  parts.push(somGPoly([[ZX(0.02), ZY(330)], [ZX(0.03), ZY(355)], [ZX(0.05), ZY(380)]], c204.green, 2.8))
  parts.push(somGDot(ZX(0.02), ZY(330), c204.red, 5))
  parts.push(somGArrowRaise(parts, ZX, ZY))
  parts.push(somGTxt(zx1 + 40, 160, 'raise = 80.0000 MPa', 11.5, c204.teal, 'start', '700'))
  parts.push(somGTxt(zx1 + 40, 178, '(the hardening dividend)', 10.5, c204.mid, 'start'))
  parts.push(somGTxt(zx0 + 6, zyT - 12, 'beyond (0.02, 330) the curve resumes: 380 at ε 0.05', 10.5, c204.mid, 'start'))
  return somGSvg(560, 292, 'The reloading path climbs the unload line: the new proportional limit 330.0000 raises the wall 80.0000 over the old yield', parts)
}
const somGArrowRaise = (parts: string[], ZX: (e: number) => number, ZY: (s: number) => number): string => {
  parts.push(somGLine(ZX(0.05) + 10, ZY(250), ZX(0.05) + 10, ZY(330), c204.teal, 2.2))
  return ''
}

/* F4 — the fatigue S-N census: steel with the knee at Se = 200.0000 MPa;
 * aluminum declining with NO knee. ±150 survives, ±220 fails at finite
 * life. Amplitude vs cycles (log axis). */
const somGF4 = (): string => {
  const parts: string[] = []
  const x0 = 70, y0 = 262, x1 = 500, yT = 50
  const X = (p: number) => x0 + p * (x1 - x0)
  const Y = (s: number) => y0 - (s / 330) * (y0 - yT)
  parts.push(somGLine(x0, y0, x1, y0, c204.ink, 2))
  parts.push(somGLine(x0, y0, x0, yT - 8, c204.ink, 2))
  for (const [p, lab] of [[0, '10³'], [0.25, '10⁴'], [0.5, '10⁵'], [0.75, '10⁶'], [1, '10⁷+']] as [number, string][]) {
    parts.push(somGTxt(X(p), y0 + 20, lab, 10.5, c204.mid))
  }
  parts.push(somGTxt((x0 + x1) / 2, y0 + 40, 'cycles to failure N (log)', 11.5, c204.ink))
  parts.push(somGTxt(x0 - 40, (y0 + yT) / 2, 'amplitude (MPa)', 11.5, c204.ink, 'middle'))
  parts.push(somGLine(x0, Y(200), x1, Y(200), c204.teal, 2.2, '7 5'))
  parts.push(somGTxt(x1 - 8, Y(200) - 8, 'Se = 200.0000 MPa', 11.5, c204.teal, 'end', '700'))
  const steel: [number, number][] = [[0, 320], [0.2, 260], [0.35, 235], [0.5, 220], [0.62, 208], [0.75, 202], [0.9, 200.5], [1, 200]]
  parts.push(somGPoly(steel.map(([p, s]) => [X(p), Y(s)] as [number, number]), c204.green, 3))
  parts.push(somGTxt(X(0.42), Y(262), 'steel — the knee', 11.5, c204.green, 'middle', '700'))
  const alu: [number, number][] = [[0.3, 260], [0.5, 180], [0.7, 130], [0.9, 95], [1, 85]]
  parts.push(somGPoly(alu.map(([p, s]) => [X(p), Y(s)] as [number, number]), c204.orange, 3))
  parts.push(somGTxt(X(0.78), Y(120), 'aluminum — NO knee', 11.5, c204.orange, 'middle', '700'))
  parts.push(somGDot(X(0.5), Y(150), c204.teal, 5))
  parts.push(somGTxt(X(0.5) + 8, Y(150) + 4, '±150 survives (under the knee)', 10.5, c204.tealInk, 'start'))
  parts.push(somGDot(X(0.5), Y(220), c204.red, 5))
  parts.push(somGTxt(X(0.5) + 8, Y(220) + 4, '±220 fails at finite life', 10.5, c204.red, 'start'))
  return somGSvg(560, 300, 'The S-N census: steel curves down to the endurance-limit knee at 200.0000 MPa; aluminum declines with no knee; 150 survives, 220 fails', parts)
}

/* F5 — the FOS census: working 150 against yield 250 -> 1.6667 and
 * against ultimate 400 -> 2.6667; two pillars, one working line. */
const somGF5 = (): string => {
  const parts: string[] = []
  const y0 = 260, scale = 170 / 400
  parts.push(somGRect(120, y0 - 250 * scale, 90, 250 * scale, c204.teal, '', 0, 5))
  parts.push(somGTxt(165, y0 - 250 * scale - 10, 'yield 250.0000', 11.5, c204.tealInk, 'middle', '700'))
  parts.push(somGRect(320, y0 - 400 * scale, 90, 400 * scale, c204.amber, '', 0, 5))
  parts.push(somGTxt(365, y0 - 400 * scale - 10, 'ultimate 400.0000', 11.5, c204.amber, 'middle', '700'))
  parts.push(somGLine(100, y0, 440, y0, c204.ink, 2))
  const wy = y0 - 150 * scale
  parts.push(somGLine(100, wy, 440, wy, c204.red, 2.4, '7 5'))
  parts.push(somGTxt(88, wy + 4, 'working 150', 11, c204.red, 'end', '700'))
  parts.push(somGTxt(165, wy - 24, 'FOS 1.6667', 12, c204.white, 'middle', '700'))
  parts.push(somGTxt(365, wy - 24, 'FOS 2.6667', 12, c204.white, 'middle', '700'))
  parts.push(somGTxt(280, y0 + 26, 'one working stress, two safety ratios — the design reads both', 11.5, c204.ink, 'middle', '700'))
  parts.push(somGTxt(280, y0 + 46, 'on yield: 250/150 = 1.6667 · on ultimate: 400/150 = 2.6667', 11, c204.tealInk, 'middle'))
  return somGSvg(560, 312, 'The factor-of-safety census: working stress 150 against the yield pillar 250.0000 and the ultimate pillar 400.0000', parts)
}

/* F6 — the elastic-vs-plastic decision map: four questions and the design
 * instrument each one calls. */
const somGF6 = (): string => {
  const parts: string[] = []
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string, col: string) => {
    parts.push(somGRect(x, y, w, h, c204.panel, col, 2, 8))
    parts.push(somGTxt(x + w / 2, y + 24, title, 11.5, c204.ink, 'middle', '700'))
    parts.push(somGTxt(x + w / 2, y + 44, sub, 10.5, c204.tealInk, 'middle'))
  }
  box(30, 40, 240, 60, 'still elastic at service?', 'FOS read: 150 on 250 -> 1.6667', c204.teal)
  box(320, 40, 220, 60, 'pushed past yield once?', 'unload ledger: recovery + set', c204.amber)
  box(30, 140, 240, 60, 'cycling for a lifetime?', 'the S-N knee: survive under Se 200', c204.orange)
  box(320, 140, 220, 60, 'BCC, cold, notched?', 'the DBTT shelf (2.3\u2019s census)', c204.red)
  parts.push(somGArrow(270, 70, 310, 70, c204.mid, 2))
  parts.push(somGArrow(430, 110, 430, 130, c204.mid, 2))
  parts.push(somGArrow(150, 110, 150, 130, c204.mid, 2))
  parts.push(somGArrow(270, 170, 310, 170, c204.mid, 2))
  parts.push(somGTxt(285, 236, 'the postures stack: every design walks the map top-left to bottom-right', 11.5, c204.ink, 'middle', '700'))
  return somGSvg(560, 258, 'The elastic-versus-plastic decision map: four service questions and the design instrument each calls', parts)
}

/* S1 — solution figure for E1: the unload-variant ladder (load to
 * (0.0500, 380.0000) -> recovery 0.0019000 -> set 0.0481000 -> plastic
 * delta 2.4050 mm on the 50 mm gauge). */
const somGS1 = (): string => {
  const parts: string[] = []
  const rows: [string, string, string][] = [
    ['the load point', 'ε 0.0500 -> σ 380.0000 MPa', c204.red],
    ['the recovery', '380.0000 / 200000 = 0.0019000', c204.teal],
    ['the set', '0.0500 − 0.0019000 = 0.0481000', c204.amber],
    ['the gauge read', '0.0481000 × 50 mm = 2.4050 mm', c204.orange],
  ]
  rows.forEach(([a, b, col], i) => {
    const y = 48 + i * 56
    parts.push(somGRect(40, y, 480, 44, c204.panel, col, 1.8, 7))
    parts.push(somGTxt(64, y + 27, a, 12, c204.ink, 'start', '700'))
    parts.push(somGTxt(500, y + 27, b, 12.5, col, 'end', '700'))
  })
  parts.push(somGTxt(280, 30, 'the unload-variant ladder — four reads, one subtraction at the core', 12.5, c204.tealInk, 'middle', '700'))
  return somGSvg(560, 280, 'The unload-variant ladder: load 0.0500 at 380.0000, recovery 0.0019000, set 0.0481000, plastic delta 2.4050 mm', parts)
}

/* S2 — solution figure for E3: the fatigue amplitude census (±180
 * survives under Se 200; ±210 fails; aluminum carries no knee). */
const somGS2 = (): string => {
  const parts: string[] = []
  const ax = 130, ay = 236, aw = 340
  parts.push(somGLine(ax, ay, ax + aw, ay, c204.ink, 2))
  const Y = (s: number) => ay - (s / 330) * 170
  parts.push(somGLine(ax, Y(200), ax + aw, Y(200), c204.teal, 2.4, '7 5'))
  parts.push(somGTxt(ax + aw + 8, Y(200) + 4, 'Se 200.0000', 11.5, c204.teal, 'start', '700'))
  const amps: [string, number, string][] = [['±150', 150, c204.teal], ['±180', 180, c204.teal], ['±210', 210, c204.red], ['±220', 220, c204.red]]
  amps.forEach(([lab, v, col], i) => {
    const bx = ax + 24 + i * 78
    parts.push(somGRect(bx, Y(v), 46, ay - Y(v), col, '', 0, 4))
    parts.push(somGTxt(bx + 23, Y(v) - 8, lab, 11.5, c204.ink, 'middle', '700'))
    parts.push(somGTxt(bx + 23, ay + 18, v < 200 ? 'survives' : 'fails', 10.5, col, 'middle', '700'))
  })
  parts.push(somGTxt(280, 280, 'steel\u2019s knee at 200.0000: ±180 survives, ±210 and ±220 fail at finite life', 11.5, c204.ink, 'middle', '700'))
  parts.push(somGTxt(280, 300, 'aluminum owns no knee — every amplitude eventually fails', 11, c204.orange, 'middle', '700'))
  return somGSvg(560, 318, 'The fatigue amplitude census: bars for 150, 180, 210, 220 against the endurance-limit line at 200.0000 MPa', parts)
}

export const lessonSom204: Lesson = {
  id: 'som-deformation-elastic-plastic',
  number: '2.4',
  title: 'Deformation of Solids: Elastic and Plastic',
  concepts: ['elastic recovery', 'permanent set', 'the unload path', 'strain hardening', 're-yield', 'fatigue', 'S-N curve', 'endurance limit', 'factor of safety', 'elastic design posture', 'springback', 'residual stresses (named)'],
  objectives: [
    'Split a loaded specimen\u2019s strain into the part that returns and the part that stays, at the pinned cycle read.',
    'Explain why the unload path is the elastic line\u2019s parallel twin and why the shares always sum to the load strain.',
    'Define strain hardening as a raised wall — the reload proportional limit equals the unload stress — rather than an assertion.',
    'Read the fatigue S-N census: the steel knee at the endurance limit, the aluminum no-knee honesty, and the amplitude audit.',
    'State the elastic design posture with both safety ratios and name the plastic-deep territory (residual stresses, Bauschinger) this book defers.',
  ],
  prerequisites: ['som-testing-laboratory-utm-hardness-impact'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'para', text: 'Every lesson so far has read the diagram forward — load, curve, census point. This lesson reads it BACKWARD: stop the test, ease the load off, and watch what the specimen does. Part of the deformation returns — the elastic half, the part Hooke\u2019s law priced. Part stays — the plastic half, the permanent reshaping that began at yield. The split is not philosophical; it is arithmetic with a pinned read: load our witness to ε 0.0200 (σ 330.0000 on the register\u2019s hardening table), ease off, and the specimen keeps 0.0183500 of strain and gives back 0.0016500. That one subtraction — load strain minus recovery — is the chapter\u2019s last new instrument, and it prices everything from springback in a formed bracket to why a paper clip stays bent.' },
    { kind: 'heading', text: 'The unload ledger: what returns and what stays' },
    { kind: 'para', text: 'The unload path has one governing fact: metals unload ELASTICALLY, along a line parallel to the original elastic slope. Whatever complex hardening path carried the specimen up, the way down is the simple line — slope E = 200000 MPa, the same slope that seated the proportional limit. So the recovery is computable before the test is even run: divide the unload stress by the modulus. At the pinned load point (0.0200, 330.0000), the elastic recovery is 330.0000/200000 = 0.0016500. The load strain was 0.0200; the difference is the permanent set: 0.0200 − 0.0016500 = 0.0183500. The two shares always sum to the load strain — not because physics is tidy, but because the unload line, by definition, covers exactly the elastic part.' },
    { kind: 'derivation', title: 'The unload arithmetic, at the pinned cycle', statement: 'One division and one subtraction price the whole cycle; the shares are audited on the 50 mm gauge.', steps: [
      { label: 'The load state', formula: '\\varepsilon_{\\text{load}} = 0.0200,\\quad \\sigma = 330.0000\\,\\text{MPa}', explanation: 'The register\u2019s hardening table places (0.0200, 330.0000) — just past the plateau\u2019s end, on the rising hardening leg.' },
      { label: 'The recovery', formula: '\\varepsilon_{\\text{rec}} = \\sigma/E = 330.0000/200000 = 0.0016500', explanation: 'The unload is elastic: the recovered strain is the unload stress divided by E. No new material data — the modulus measured in 2.2 computes the return leg.' },
      { label: 'The permanent set', formula: '\\varepsilon_{\\text{set}} = 0.0200 - 0.0016500 = 0.0183500', explanation: 'The strain that stays when the load is gone. Ninety-two percent of what the specimen took, it keeps — the elastic return is the MINORITY share.' },
      { label: 'The gauge audit', formula: '\\Delta_{\\text{el}} = 0.0016500 \\times 50 = 0.0825\\,\\text{mm},\\quad \\Delta_{\\text{pl}} = 0.0183500 \\times 50 = 0.9175\\,\\text{mm}', explanation: 'On the 50 mm gauge the split reads 0.0825 mm returned and 0.9175 mm kept — machine-visible millimeters, and the pair still sums to the 1.0000 mm of total gauge stretch the load produced.' },
    ], result: 'Recovery 0.0016500 + set 0.0183500 = 0.0200: the unload ledger always balances, because the parallel line repays exactly the elastic debt.' },
    { kind: 'figure', caption: 'The load-unload cycle: the full register with the cycle marked at (0.0200, 330.0000), and the zoomed corner where the unload\u2019s parallel line lands at permanent set 0.0183500.', svg: somGF1() },
    { kind: 'figure', caption: 'The shares bar: recovery 0.0016500 (8.25%) beside permanent set 0.0183500 (91.75%), summing to the 0.0200 load strain; the 50 mm gauge readout is 0.0825 mm + 0.9175 mm.', svg: somGF2() },
    { kind: 'callout', tone: 'insight', title: 'Why the parallel line is a law, not a habit', text: 'Unload from ANY point on the hardening leg and the path is a line parallel to the original elastic slope — this is one of the most replicated observations in metals testing. The lattice\u2019s elastic stiffness does not care that dislocations have rearranged; the small-strain stretch and release is still governed by the same bond stiffness. That is why the recovery is always computable as σ_unload/E — the whole unload ledger hangs on one constant the laboratory already owns.' },
    { kind: 'heading', text: 'Strain hardening: reloading raises the wall' },
    { kind: 'para', text: 'Now reload the unloaded specimen. It stays elastic until the stress climbs back to where the unload began — the path retraces the unload line — and then YIELDS AGAIN at 330.0000, not at the old 250.0000. The proportional limit has moved up by 80.0000 MPa. That raise is strain hardening, and the definition is now earned rather than asserted: hardening IS the raised proportional limit left behind by prior plastic deformation. The specimen was pushed to 330; its wall now stands at 330. The mechanism — dislocations multiplying and tangling, each one making the next glide harder — belongs to materials science; the design consequence belongs here, and it is enormous: plastic deformation is not damage, it is TREATMENT. The plateau the register showed at 250 is gone on the second pass; the reloaded specimen behaves like a different, stronger steel until its new wall.' },
    { kind: 'figure', caption: 'The reloading path climbs the unload line: the new proportional limit 330.0000 sits 80.0000 above the old yield; beyond the wall the hardening curve resumes (380 at ε 0.05).', svg: somGF3() },
    { kind: 'derivation', title: 'The re-yield census, generalized', statement: 'Unload from any hardening point σ* and the reload wall rises to σ* — the raise is σ* − 250 on our register.', steps: [
      { label: 'The general rule', formula: '\\sigma_{\\text{new}} = \\sigma^*', explanation: 'The new proportional limit equals the unload stress — the parallel-line law applied to the reload direction.' },
      { label: 'The pinned raise', formula: '330.0000 - 250.0000 = 80.0000\\,\\text{MPa}', explanation: 'The pinned cycle\u2019s hardening dividend: the wall moved up 80.0000, nearly a third of the original yield.' },
      { label: 'The variant raise', formula: '\\sigma^* = 380.0000: \\quad 380.0000 - 250.0000 = 130.0000\\,\\text{MPa} = +52\\%', explanation: 'Unload from the 0.0500 point (σ 380.0000) and the wall stands 130.0000 above the old yield — a 52% raise bought by the pre-strain. The exercises audit exactly this census.' },
      { label: 'The honest limit', formula: '\\sigma^* \\rightarrow \\sigma_u \\text{ as the pre-strain grows}', explanation: 'The wall can rise to the ultimate — but the ductility budget pays for it: the specimen that yielded at 250 now has 0.0183 (or 0.0481) less strain-range left before fracture. Strength up, range down — hardening trades one for the other.' },
    ], result: 'Strain hardening is the raised wall: unload at σ*, reload yields at σ* — +80.0000 at the pinned cycle, +52% at the variant, always at ductility\u2019s expense.' },
    { kind: 'callout', tone: 'theorem', title: 'Strength can be manufactured by deformation', text: 'A steel specified at σ_y 250.0000 becomes a 330.0000-yield steel after 1.7% pre-strain, and a 380.0000-yield steel after 5%. Designers USE this — stretch-formed members, pre-strained reinforcement, shot-peened springs all bank hardening deliberately. The price is always ductility range: the wall rises and the room before fracture shrinks. Nothing was free; the ledger balances.' },
    { kind: 'heading', text: 'Fatigue: the knee that decides lifetimes' },
    { kind: 'para', text: 'A structure that survives one overload may still die of a million small ones. Fatigue is cracking under CYCLIC load — repeated unloading-reloading at amplitudes far below yield — and it kills without warning: cracks initiate at notches and scratches, grow a fraction of a micrometer per cycle, and fail suddenly when the remaining section gives way. The S-N census plots stress AMPLITUDE against cycles to failure on a log axis, and ductile steels draw the most consequential curve in design: amplitude down, life up, until the curve flattens into a KNEE around 10⁶-10⁷ cycles. Below the knee\u2019s level — the ENDURANCE LIMIT — steel survives essentially forever; above it, every amplitude buys only a finite life.' },
    { kind: 'para', text: 'Our register steel prices the knee with the working heuristic Se ≈ 0.5 × σ_u: half the ultimate, 0.5 × 400.0000 = 200.0000 MPa. The audit is immediate: amplitude ±150 sits under the knee — survive indefinitely; amplitude ±220 sits above — fail at finite life, roughly the 10⁵-cycle region of the census. The design rule follows directly: keep service amplitudes under Se and the fatigue problem closes; stray above and every rotation, vibration or pressure cycle spends finite life. Steel\u2019s knee is a genuine gift — aluminum\u2019s census has NO knee: the line keeps declining past 10⁷, 10⁸ cycles, so an aluminum part under cyclic load has NO stress level that guarantees forever, and fatigue design becomes life-budgeting instead of threshold-keeping.' },
    { kind: 'figure', caption: 'The S-N census: steel curves down to the knee at Se = 200.0000 MPa (±150 survives, ±220 fails at finite life); aluminum declines past every cycle count with no knee to shelter under.', svg: somGF4() },
    { kind: 'callout', tone: 'warn', title: 'The amplitude-goes-both-ways trap', text: 'Fatigue amplitudes STRESS BOTH SIGNS — ±220 MPa means swinging from −220 to +220 every cycle. The register\u2019s 200.0000 MPa endurance limit caps the AMPLITUDE, not the peak: a member oscillating ±150 around a steady 100 mean lives near the knee\u2019s edge, not comfortably under it. Mean stress corrections belong to machine-design territory; what belongs here is the reflex — read amplitude, compare to Se, never compare the peak.' },
    { kind: 'heading', text: 'The elastic design posture: two safety ratios' },
    { kind: 'para', text: 'Everything the chapter has priced funnels into one posture: keep service stresses INSIDE the elastic zone with a deliberate margin, the factor of safety. The register steel working at 150 MPa reads against BOTH reference stresses, and the two ratios answer different fears. Against yield: 250.0000/150 = 1.6667 — the margin against the wall, against permanent deformation of the structure. Against ultimate: 400.0000/150 = 2.6667 — the margin against the cliff, against rupture. The yield ratio governs the everyday (a bracket that yielded is a bracket that no longer fits); the ultimate ratio governs the catastrophe (the reserve between service and fracture, spent only by overload, corrosion or fatigue damage). A complete design states both and lets the binding one decide.' },
    { kind: 'figure', caption: 'The FOS census: one working stress, 150 MPa, priced against the yield pillar (1.6667) and the ultimate pillar (2.6667) — the everyday margin and the catastrophe margin.', svg: somGF5() },
    { kind: 'para', text: 'Why design stays elastic is now the whole chapter in one sentence: inside the elastic zone every deformation returns (the unload ledger closes at zero), every stress-strain read is the two-constant law of 2.2, and every lifetime is the knee\u2019s gift of 2.4. Cross the wall and the ledger changes character — set accumulates, fits loosen, surfaces misalign, and the fatigue budget starts spending at notches. The elastic posture is not cowardice; it is bookkeeping: the elastic zone is the region where tomorrow\u2019s structure is identical to today\u2019s.' },
    { kind: 'heading', text: 'Named, not computed: the plastic-deep territory' },
    { kind: 'para', text: 'Three doors this chapter opens but does not walk through, honestly named for the shelf ahead. RESIDUAL STRESSES: when a member is loaded past yield and unloaded, the elastic recovery acts on a permanently-deformed shape — leaving internal stresses locked in the unloaded part (tension here, compression there, self-equilibrated). They bend thin parts as they machine them, and they are the reason pre-strained plates warp. PLASTIC DEFORMATION OF DUCTILE MEMBERS: the full analysis of members loaded far past yield — limit analysis, plastic hinges, the redistribution that lets ductile structures carry MORE than their first-yield load. THE BAUSCHINGER EFFECT: hardening is direction-proud — pre-tensioned steel yields EARLIER in compression than its raised wall suggests, a subtle asymmetry the simple parallel-line ledger misses. All three belong to the strength-of-materials chapters ahead (and machine design after that); this lesson names them so no reader mistakes the unload ledger for the whole plastic story.' },
    { kind: 'figure', caption: 'The decision map: four service questions — elastic margin, a past-yield event, cyclic lifetime, cold-and-notched BCC — and the design instrument each one calls.', svg: somGF6() },
    { kind: 'para', text: 'The unload ledger re-reads the whole register in one move. The hardening table that 2.1 drew forward — (0.0200, 330), (0.0500, 380), (0.1000, 395), (0.1800, 400) — is not merely a curve description; it is a STRENGTH MENU. Pre-strain the steel to any entry, unload, and the reload wall stands at that entry\u2019s stress. The wire mill, the rod straightener and the stretch-forming press are all, mechanically, machines that walk this menu: each pass buys wall at the cost of remaining range, and the two columns — wall gained, range spent — are the ledger of this lesson, tabulated.' },
    { kind: 'derivation', title: 'The hardening table as a strength menu', statement: 'Each register entry prices a pre-strain product: the wall it buys, the raise over the virgin yield, and the strain range it spends.', steps: [
      { label: 'The 2% product', formula: '\\arepsilon^* = 0.0200: \\text{wall } 330.0000, \\text{raise } +80.0000, \\text{range left } 0.2300', explanation: 'The pinned cycle\u2019s product: 0.25 − 0.0200 = 0.2300 of strain range remains before the fracture point at 0.25.' },
      { label: 'The 5% product', formula: '\\arepsilon^* = 0.0500: \\text{wall } 380.0000, \\text{raise } +130.0000 (+52\\%), \\text{range left } 0.2000', explanation: 'The variant\u2019s census: the strongest early buy — 52% more wall for 20% of the range.' },
      { label: 'The 10% product', formula: '\\arepsilon^* = 0.1000: \\text{wall } 395.0000, \\text{raise } +145.0000 (+58\\%), \\text{range left } 0.1500', explanation: 'The menu flattens: fifteen more MPa for five more points of pre-strain — diminishing returns per strain spent.' },
      { label: 'The 18% product', formula: '\\arepsilon^* = 0.1800: \\text{wall } 400.0000, \\text{raise } +150.0000 (+60\\%), \\text{range left } 0.0700', explanation: 'The table\u2019s top: the wall reaches the ultimate itself, but only 0.0700 of range survives — a spring, not a structure.' },
    ], result: 'Pre-strain buys wall on a diminishing menu: +80.0000 at 2%, +130.0000 at 5%, +145.0000 at 10%, +150.0000 at 18% — and every entry spends range.' },
    { kind: 'para', text: 'The menu\u2019s MARGINAL price is the honest column the table hides. The first two percent of pre-strain buys 80.0000 MPa — a rate of 4000 MPa per unit strain. The next three percent (0.02 → 0.05) buy only 50.0000 more: 1666.6667 per unit strain. From 0.05 to 0.10 the rate falls to 300; from 0.10 to 0.18 it collapses to 62.5. The curve saturates — hardening is cheap early and dear late, which is why practice pre-strains members to the menu\u2019s first rows and never chases the top of the table: 80.0000 MPa for two percent of range is the best deal on the sheet, and 62.5-per-unit at the top is the worst.' },
    { kind: 'callout', tone: 'insight', title: 'The register was always a menu', text: 'The same four points that drew 2.1\u2019s hardening leg price the pre-strain products. One table, two readings: forward, it is the specimen\u2019s story under load; backward, it is the manufacturer\u2019s price list for manufactured strength. Nothing new was measured — the ledger was hiding in the census all along.' },
    { kind: 'para', text: 'The ledger\u2019s industrial echoes surround the register. Pre-stretched straightened rod stock: the mill pulls bar past yield so the finished bar ships straight — the recovery\u2019s parallel line does the straightening and the wall rises as the fee. Shot-peened springs: the surface is bombarded past local yield, leaving compressive residual stress (the named territory) that closes the fatigue crack-starters — the no-knee budget\u2019s best friend. Die overbend: every formed bracket on the shelf carries the 3.8000% arithmetic of the springback example in its tooling. And pre-strained reinforcement in concrete rides the same ledger at structural scale: the steel yields deliberately before service, hardens, and the raised wall carries the building. None of these applications needed a new number — the register\u2019s table, the modulus, and the parallel line price them all.' },
    { kind: 'para', text: 'And the exam read, plainly: a design question hands you a working stress and asks for margins — give BOTH ratios (yield and ultimate) and name which binds; a forming question hands you a bend strain and asks for springback — recovery over imposed strain, the 3.8000% pattern; a fatigue question hands you an amplitude and a material — the knee if steel, the no-knee honesty if aluminum; a history question hands you a pre-strain and asks for the new yield — read the menu at that strain. Four question families, one ledger, zero new constants. The chapter\u2019s last instrument is also its smallest: a subtraction that has been hiding inside every curve since 2.1.' },
    { kind: 'table', caption: 'The strength menu, tabulated: every register hardening point prices a pre-strain product — the wall it buys, the raise over the virgin 250.0000, the range it spends, and the diminishing marginal rate.', head: ['pre-strain ε*', 'wall (MPa)', 'raise (MPa)', 'raise %', 'range left', 'marginal rate (MPa per unit strain)'], rows: [
      ['0.0200', '330.0000', '+80.0000', '+32%', '0.2300', '4000'],
      ['0.0500', '380.0000', '+130.0000', '+52%', '0.2000', '1666.6667'],
      ['0.1000', '395.0000', '+145.0000', '+58%', '0.1500', '300'],
      ['0.1800', '400.0000', '+150.0000', '+60%', '0.0700', '62.5'],
    ] },
    { kind: 'para', text: 'Read the menu\u2019s last column as a rule and the practice follows: the first row\u2019s 4000 MPa-per-unit-strain is twenty times the top row\u2019s 62.5, so the honest forming schedule buys its wall in the FIRST rows — a two-to-five percent pre-strain captures +80.0000 to +130.0000 of raise while spending only 0.0200-0.0500 of range. Chasing the +150.0000 top entry costs 0.1800 of range for 20.0000 more MPa than the 5% row — a terrible exchange rate the marginal column prices at a glance. The menu teaches the schedule: buy early, stop at the knee of the raise curve, and let the remaining range serve the member.' },
    { kind: 'derivation', title: 'The two margins, priced as a design sheet', statement: 'The elastic posture is a two-line spec; a few working-stress variants show how the ratios move and which line binds.', steps: [
      { label: 'The register\u2019s working point', formula: '\\\sigma_{\\text{work}} = 150.0000: \\; n_y = 250.0000/150 = 1.6667, \\; n_u = 400.0000/150 = 2.6667', explanation: 'The chapter\u2019s standing read — and the absolute margins beneath the ratios: 100.0000 MPa below the wall, 250.0000 MPa above it.' },
      { label: 'The n_y = 2.0 spec', formula: '\\\sigma_{\\text{work}} = 250.0000/2.0 = 125.0000\\,\\text{MPa}', explanation: 'A spec demanding a factor of two on yield pulls the working point down to 125.0000 — the same member now carries 16.7% less stress and the ultimate ratio drifts up to 3.2.' },
      { label: 'The n_u = 3.0 spec', formula: '\\\sigma_{\\text{work}} = 400.0000/3.0 = 133.3333\\,\\text{MPa}', explanation: 'A rupture-first spec lands at 133.3333 — between the two: the yield ratio there is 1.875, still the binding (smaller) of the pair.' },
      { label: 'The binding rule', formula: '\\text{the SMALLER ratio governs}', explanation: 'Whichever spec sets the governing margin, the smaller of the two ratios is the one that first forbids the design — on this register, yield binds before ultimate at every working stress above 0.5 σ_u scale.' },
    ], result: '150.0000 working: 1.6667 and 2.6667; the spec variants price out at 125.0000 (n_y 2.0) and 133.3333 (n_u 3.0) — the smaller ratio always governs.' },
    { kind: 'para', text: 'One strain-honesty footnote closes the ledger. The set numbers this lesson quotes — 0.0183500, 0.0481000 — are ENGINEERING strains, the register\u2019s own language and the numbers the extensometer-era tables carried. The true-strain bridge of 2.1 re-expresses them: ln(1 + 0.0183500) = 0.0181837, a 0.91% correction, and the variant\u2019s ln(1 + 0.0481000) = 0.0469790, a 2.3% correction. Small, honest, and worth naming: the unload ledger is an engineering-strain ledger, and at set values of a few percent the two dialects differ by a percent or two — quote the dialect the register uses and say so. The chapter\u2019s honesty bar extends to its own units.' },
    { kind: 'terms', items: [
      { term: 'Elastic recovery', def: 'The strain that returns on unloading — the unload stress divided by E; 0.0016500 at the pinned cycle.' },
      { term: 'Permanent set', def: 'The strain that stays after unloading: load strain minus recovery; 0.0183500 at the pinned cycle, 0.9175 mm on the 50 mm gauge.' },
      { term: 'The unload path', def: 'The line parallel to the original elastic slope by which metals release load — slope E from any unload point, whatever the loading history.' },
      { term: 'Strain hardening', def: 'The raised proportional limit left by prior plastic deformation: unload at σ*, reload yields at σ*; +80.0000 at the pinned cycle.' },
      { term: 'Re-yield (the new wall)', def: 'The reload proportional limit — equal to the unload stress; the register\u2019s variant raises it to 380.0000 (+52%).', },
      { term: 'Fatigue', def: 'Cracking under cyclic load at amplitudes below yield; cracks grow per-cycle and fail suddenly — no visible warning.' },
      { term: 'S-N curve', def: 'Stress amplitude against cycles to failure, on log axes; the design census of cyclic life.' },
      { term: 'Endurance limit (Se)', def: 'The knee\u2019s level below which steel survives essentially forever — Se ≈ 0.5 σ_u = 200.0000 MPa on the register.' },
      { term: 'No-knee honesty (aluminum)', def: 'Aluminum\u2019s S-N line declines past every cycle count — no forever-stress exists; design becomes life-budgeting.' },
      { term: 'Factor of safety (FOS)', def: 'Reference stress over working stress: 250.0000/150 = 1.6667 on yield, 400.0000/150 = 2.6667 on ultimate.' },
      { term: 'Springback', def: 'The elastic recovery of a formed part after the forming load releases — the 3.8000% share that decides die overbend.', },
      { term: 'Residual stresses (named)', def: 'Self-equilibrated stresses locked in by non-uniform plastic deformation; the unload ledger\u2019s deep consequence — ch.3+ territory.' },
    ] },
    { kind: 'formula', name: 'The unload ledger', latex: '\\varepsilon_{\\text{rec}} = \\sigma_{\\text{unload}}/E,\\quad \\varepsilon_{\\text{set}} = \\varepsilon_{\\text{load}} - \\varepsilon_{\\text{rec}}', note: 'The pinned cycle: 0.0016500 + 0.0183500 = 0.0200 — the shares always balance.' },
    { kind: 'formula', name: 'The parallel-line law', latex: '\\text{unload slope} = E,\\quad \\sigma_{\\text{new}} = \\sigma^*', note: 'Unload parallel to the elastic line; the reload wall equals the unload stress.' },
    { kind: 'formula', name: 'The endurance-limit heuristic', latex: 'S_e \\approx 0.5\\,\\sigma_u', note: 'The register steel: 0.5 × 400.0000 = 200.0000 MPa; ±150 survives, ±220 fails.' },
    { kind: 'formula', name: 'The two safety ratios', latex: 'n_y = \\sigma_y/\\sigma_{\\text{work}},\\quad n_u = \\sigma_u/\\sigma_{\\text{work}}', note: '150 working: 1.6667 on yield, 2.6667 on ultimate.' },
    { kind: 'example', title: 'The pinned cycle, read once end to end', steps: [
      'Split: the whole unload ledger in four numbers.',
      'Take the load state: ε 0.0200 at σ 330.0000 (the register\u2019s hardening leg).',
      'Compute the recovery: 330.0000/200000 = 0.0016500 — the parallel line\u2019s return.',
      'Now, the set: 0.0200 − 0.0016500 = 0.0183500, the strain that stays.',
      'Check the gauge audit: 0.0825 mm returned, 0.9175 mm kept, 1.0000 mm total — the ledger closes to the millimeter.',
      'Hence, one division and one subtraction price the entire elastic-vs-plastic split.'],
      answer: 'Recovery 0.0016500; set 0.0183500; gauge 0.0825 + 0.9175 mm — balanced.' },
    { kind: 'example', title: 'The re-yield census: buying strength with pre-strain', steps: [
      'Split: unload from the deeper point (0.0500, 380.0000) and audit the new wall AND its price.',
      'Take the recovery: 380.0000/200000 = 0.0019000; the set: 0.0500 − 0.0019000 = 0.0481000.',
      'Compute the new wall: reload yields at 380.0000 — a raise of 130.0000 over 250.0000, or +52%.',
      'Now, the price: fracture sits at ε 0.25 on the register; the pre-strained specimen has 0.2000 of range left instead of the virgin 0.2500 — ductility paid for the wall.',
      'Check the honest read: a 52% yield raise for a 20% range give is the hardening trade in two numbers.',
      'Hence, strain hardening is manufactured strength — and its invoice is written in lost range.'],
      answer: 'New wall 380.0000 (+130.0000, +52%); range 0.2500 → 0.2000; the trade is explicit.' },
    { kind: 'example', title: 'The formed-strip springback (the manufacturer\u2019s ledger)', steps: [
      'Split: a strip is bent to ε 0.0500 around a die and released — how much does it open back up?',
      'Take the bend state: σ 380.0000 at ε 0.0500 (the register\u2019s hardening table).',
      'Compute the recovery: 380.0000/200000 = 0.0019000 — the strip\u2019s elastic un-bend.',
      'Now, the share: 0.0019000/0.0500 × 100 = 3.8000% springback; the strip keeps 0.0481000 of the imposed bend.',
      'Check the die read: to land a finished bend of 0.0500, the die must impose 0.0500 + recovery — the overbend is the recovery translated to geometry.',
      'Hence, springback is the unload ledger wearing a die: 3.8000% returned, 0.0481000 residual — every forming operation prices it.'],
      answer: 'Springback 3.8000% of the bend; residual strain 0.0481000; the die overbends by the recovery.' },
    { kind: 'example', title: 'The fatigue amplitude audit', steps: [
      'Split: three amplitudes against the register\u2019s knee.',
      'Take the knee: Se ≈ 0.5 × 400.0000 = 200.0000 MPa.',
      'Compute the verdicts: ±150 under the knee — infinite life; ±180 under — infinite life with 20.0000 MPa of headroom; ±210 over — finite life, the 10⁵-cycle district.',
      'Now, the sign trap: all three amplitudes swing − to + every cycle; comparing the PEAK (210) against yield (250) and calling it safe is the classic fatigue error — the knee, not yield, decides.',
      'Check the aluminum row: the same amplitudes on aluminum buy NO forever at any level — the census declines past every N.',
      'Hence, the audit is one comparison per amplitude against 200.0000 — and one honest no-knee note for the aluminum rows.'],
      answer: '±150 and ±180 survive (20.0000 MPa headroom at 180); ±210 fails at finite life; aluminum never shelters.' },
    { kind: 'quiz', title: 'Check the ledger', items: [
      { q: 'Loaded to (ε 0.0200, σ 330.0000) and unloaded: the specimen\u2019s permanent set is',
        options: ['0.0200 — plastic strain never changes', '0.0183500', '0.0016500', '0.0216500', 'zero — unloading restores everything'],
        answer: 1,
        explain: 'Set = load strain − recovery = 0.0200 − 330.0000/200000 = 0.0200 − 0.0016500 = 0.0183500. Option C is the recovery itself, option D adds instead of subtracts, option E denies the plastic half.' },
      { q: 'Reload the unloaded specimen. Where does it yield again?',
        options: ['at the old yield 250.0000 — the wall never moves', 'at the plateau level, 250.0000', 'at the ultimate 400.0000 immediately', 'at 330.0000 — the unload stress, the raised wall', 'it will not yield until fracture'],
        answer: 3,
        explain: 'The reload climbs the unload line and yields at its top: the new proportional limit equals the unload stress, 330.0000 — a raise of 80.0000 over the old wall. That raise is strain hardening, defined by the specimen\u2019s own history.' },
      { q: 'The register steel\u2019s endurance limit (the fatigue knee) prices at about',
        options: ['400.0000 MPa', '200.0000 MPa', '150.0000 MPa', '250.0000 MPa', 'no knee — like aluminum'],
        answer: 1,
        explain: 'Se ≈ 0.5 σ_u = 0.5 × 400.0000 = 200.0000 MPa for the ductile-steel register. Option A is the ultimate itself, option D the yield; option E denies the steel knee that aluminum lacks.' },
      { q: 'Working stress 150 MPa on the register: the factor of safety ON YIELD is',
        options: ['2.6667', '1.6667', '1.5000', '1.2500', '3.0000'],
        answer: 1,
        explain: 'n_y = 250.0000/150 = 1.6667. Option A is the OTHER ratio — on the ultimate (400.0000/150) — the pair every elastic design states; option C divides 150/100, a nonsense reference.' },
      { q: 'Which material carries NO endurance-limit knee — no stress amplitude that survives forever?',
        options: ['low-carbon structural steel', 'quenched-and-tempered alloy steel', 'wrought iron', 'aluminum alloys', 'the register steel'],
        answer: 3,
        explain: 'Steels curve to a knee at Se and flatten; aluminum alloys keep declining past 10⁷, 10⁸ cycles — every amplitude eventually fails, so fatigue design becomes life-budgeting with inspection schedules instead of threshold-keeping.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A specimen unloads from σ = 330.0000 MPa. Compute the elastic recovery (E = 200000 MPa).',
          solution: ['Split: the parallel-line division.',
            'Take recovery = σ_unload/E.',
            'Compute 330.0000/200000 = 0.0016500.',
            'Check: the same slope that seated E in 2.2 computes the return leg — no new data.',
            'Hence, recovery 0.0016500, whatever the loading history above it.'],
          answer: 'Recovery = 0.0016500.' },
        { q: 'The pinned cycle on the 50 mm gauge: express the 0.0200 load strain as gauge deltas and verify the ledger closes.',
          solution: ['Split: two multiplications, one addition.',
            'Take total Δ = 0.0200 × 50 = 1.0000 mm.',
            'Compute the elastic delta: 0.0016500 × 50 = 0.0825 mm.',
            'Now, the plastic delta: 0.0183500 × 50 = 0.9175 mm.',
            'Check the close: 0.0825 + 0.9175 = 1.0000 mm — the ledger balances to the tenth of a millimeter.',
            'Hence, the split is machine-visible: under a millimeter of gauge stretch, 0.9175 mm stays.'],
          answer: 'Δ_el 0.0825 mm + Δ_pl 0.9175 mm = 1.0000 mm — closed.' },
        { q: 'The register steel works at 150 MPa. State both safety ratios and name the fear each one answers.',
          solution: ['Split: two references, two ratios.',
            'Take the yield ratio: 250.0000/150 = 1.6667.',
            'Compute the ultimate ratio: 400.0000/150 = 2.6667.',
            'Now, the names: 1.6667 answers PERMANENT DEFORMATION (a bracket that yielded no longer fits); 2.6667 answers RUPTURE (the reserve before fracture).',
            'Check the binding read: whichever ratio the spec sets, the smaller one (1.6667) governs everyday service.',
            'Hence, both ratios stated — the everyday margin and the catastrophe margin.'],
          answer: 'n_y = 1.6667 (deformation); n_u = 2.6667 (rupture).' },
      ] },
      { level: 'L2', questions: [
        { q: 'The unload variant: loaded to ε 0.0500 (σ 380.0000), then unloaded. Compute recovery, permanent set, and the plastic delta on the 50 mm gauge.',
          solution: ['Split: the ledger at the deeper point.',
            'Take recovery = 380.0000/200000 = 0.0019000.',
            'Compute set = 0.0500 − 0.0019000 = 0.0481000.',
            'Now, the gauge: plastic Δ = 0.0481000 × 50 = 2.4050 mm — a visible 2.4 mm bend that stays.',
            'Check the elastic delta: 0.0019000 × 50 = 0.0950 mm returns.',
            'Hence, recovery 0.0019000, set 0.0481000, plastic delta 2.4050 mm.'],
          answer: 'Recovery 0.0019000; set 0.0481000; plastic Δ 2.4050 mm.',
          figures: [{ caption: 'The unload-variant ladder: load (0.0500, 380.0000) → recovery 0.0019000 → set 0.0481000 → plastic delta 2.4050 mm.', svg: somGS1() }] },
        { q: 'The re-yield census: unload from (0.0500, 380.0000) and reload. State the new proportional limit, the raise over the old wall, and the ductility price.',
          solution: ['Split: the wall, the raise, the invoice.',
            'Take the new wall: σ* = 380.0000 — the reload yields where the unload began.',
            'Compute the raise: 380.0000 − 250.0000 = 130.0000 MPa = 130/250 × 100 = 52%.',
            'Now, the price: range to fracture 0.2500 − 0.0500 = 0.2000 remains of the virgin 0.2500.',
            'Check the trade: +52% strength for −20% range — the hardening ledger\u2019s honest two-line invoice.',
            'Hence, the wall stands at 380.0000 (+52%); the range paid 20%.'],
          answer: 'New wall 380.0000; raise 130.0000 (+52%); range 0.2500 → 0.2000.' },
        { q: 'Derive the register steel\u2019s endurance limit and audit ±150 and ±220 against it.',
          solution: ['Split: the heuristic, then the verdicts.',
            'Take Se ≈ 0.5 × σ_u = 0.5 × 400.0000.',
            'Compute Se = 200.0000 MPa.',
            'Now, the audit: ±150 < 200.0000 — survives indefinitely; ±220 > 200.0000 — finite life.',
            'Check the headroom at ±150: 50.0000 MPa under the knee, a 25% cushion.',
            'Hence, Se = 200.0000; ±150 shelters, ±220 spends life.'],
          answer: 'Se = 200.0000 MPa; ±150 survives (25% cushion), ±220 fails at finite life.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The fatigue amplitude census: price ±180 and ±210 against the knee, with the headroom or deficit named.',
          solution: ['Split: two amplitudes, two sides of the knee.',
            'Take ±180: 200.0000 − 180 = 20.0000 under the knee — headroom 20/200 = 10.0000%.',
            'Compute ±210: 210 − 200.0000 = 10.0000 over — a 5% excursion into finite life.',
            'Now, the honest note: 10% headroom is thin in service (corrosion pits and notches erode it); 5% over means the part is SPENDING its life every cycle.',
            'Check the aluminum row: the same amplitudes buy no forever anywhere — life budgets, not thresholds.',
            'Hence, ±180 survives on 10.0000% headroom; ±210 fails at finite life; aluminum never shelters.'],
          answer: '±180 survives on 10.0000% headroom; ±210 fails at finite life.',
          figures: [{ caption: 'The fatigue amplitude census: ±150 and ±180 under the 200.0000 knee, ±210 and ±220 over it; aluminum owns no knee.', svg: somGS2() }] },
        { q: 'The formed-strip springback: bent to ε 0.0500 (σ 380.0000) and released. Compute the springback share and the residual strain.',
          solution: ['Split: the recovery share of the imposed bend.',
            'Take recovery = 380.0000/200000 = 0.0019000.',
            'Compute the share: 0.0019000/0.0500 × 100 = 3.8000%.',
            'Now, the residual: 0.0500 − 0.0019000 = 0.0481000 — the bend that stays.',
            'Check the die consequence: the die overbends by the recovery\u2019s geometric equivalent, and the finished strip carries residual stresses from the non-uniform bend (the named territory).',
            'Hence, springback 3.8000%, residual 0.0481000.'],
          answer: 'Springback 3.8000%; residual strain 0.0481000.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A crankshaft service load cycles at ±180 MPa. Compute the headroom to the register\u2019s knee, and state what erodes it in real service.',
          solution: ['Split: the arithmetic, then the honesty.',
            'Take the knee: Se = 200.0000 MPa.',
            'Compute the headroom: 200.0000 − 180 = 20.0000 MPa, a 10.0000% cushion.',
            'Now, the erosion list: corrosion pits, machining scratches, weld toes and keyways act as notches — local stress concentrations can pull the local amplitude above the knee even when the nominal sits under it.',
            'Check the consequence: thin headroom + a notch = the crack starts locally while the report says safe — design margins exist for the notch, not the average.',
            'Hence, 20.0000 MPa (10.0000%) — real margins eat it; surfaces and fillets keep it.'],
          answer: 'Headroom 20.0000 MPa (10.0000%); notches and surface defects erode it — design for the local read.' },
        { q: 'A wire is bent sharply once and stays bent; the same wire bent back and forth through the same arc snaps after tens of bends. Explain BOTH behaviors with the unload ledger and the knee.',
          solution: ['Split: one cycle past yield vs many cycles inside (or near) the elastic zone.',
            'Take the single bend: the imposed strain is far past 0.0200-scale — the wire takes a large permanent set and stays; the unload ledger leaves most of the bend as set.',
            'Now, the cycling: each back-and-forth bend drives the surface strain WELL beyond the elastic zone — effectively a low-cycle fatigue program at huge amplitudes.',
            'Compute the register\u2019s echo: amplitudes above Se = 200.0000 spend finite life; amplitudes past yield spend it faster still — crack initiation comes early and grows each cycle.',
            'Check the count: tens of bends at strains far past yield is exactly the 10³-10⁴-cycle district of the S-N census.',
            'Hence, one bend banks a permanent set; repeated bends spend finite life at over-knee amplitudes — the ledger and the knee together.'],
          answer: 'One bend: set dominates, the wire stays. Repeated bends: over-knee cycling at huge amplitude — finite life, spent in tens of cycles.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The aluminum essay: what does the missing knee mean for an aircraft designer, and what replaces the steel threshold in aluminum fatigue practice?',
          solution: ['Split: the census fact, the design consequence, the replacement discipline.',
            'Take the fact: aluminum\u2019s S-N line declines past 10⁷, 10⁸ cycles — NO amplitude is forever-safe.',
            'Now, the consequence: threshold design (keep under Se, forget) is IMPOSSIBLE for aluminum; every cyclically-loaded aluminum part carries a finite life budget from day one.',
            'Compute the register contrast: the steel member at ±150 is closed; the aluminum member at the same ±150 has a finite N that must be counted.',
            'Take the replacement: life-budgeting — certified service hours, mandatory inspection intervals, crack-growth monitoring, and retirement before the budget empties; the inspection schedule IS the design.',
            'Check the fleet echo: aircraft aluminum structures are inspected on hours-and-cycles schedules precisely because no knee exists — the discipline is the answer to a missing asymptote.',
            'Hence, aluminum buys lightweight and pays with scheduled inspections — the no-knee census made operational.'],
          answer: 'No forever-stress exists: aluminum fatigue design is life-budgeting — certified hours, inspection intervals, retirement plans — instead of the steel threshold.' },
        { q: 'The named-territory essay: residual stresses and the Bauschinger effect — why does the parallel-line ledger tell the truth but not the WHOLE truth about unloaded parts?',
          solution: ['Split: what the ledger captures, what it misses, why it still stands.',
            'Take what it captures: the parallel unload line is the RELIABLE core — total strain splits into recovery and set exactly as computed; the pinned cycles audit it to four decimals.',
            'Now, what it misses (uniform reading): RESIDUAL STRESSES — the elastic recovery acts on a permanently reshaped body, so even the unloaded part carries self-equilibrated internal stress: tension in one zone, compression in another, invisible to the scales and ready to warp a machined surface.',
            'Take the direction subtlety: BAUSCHINGER — hardening is direction-proud; steel raised to a 380.0000 wall in tension yields EARLIER in compression than 380.0000 suggests — the parallel-line symmetry is an approximation the plastic-deep analysis corrects.',
            'Check the honest standing: the ledger prices STRAIN history truthfully; residual stress and Bauschinger price the STRESS FIELD and its direction — deeper maps the book walks in ch.3+ and machine design.',
            'So, the close: use the ledger for what it prices, and name what it defers — the marks of a book that refuses to assert what it has not earned.'],
          answer: 'The ledger prices strain truthfully (recovery + set, pinned); residual stresses and Bauschinger price the locked stress field and its direction-sensitivity — named here, computed in the chapters ahead.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The evidence essay: why do metals unload along a line PARALLEL to the original elastic slope? State the observational evidence, the mechanism behind it, and the design assumption the parallelism licenses.',
          solution: ['Split: the evidence, the mechanism, the license.',
            'Take the evidence: unload from ANY hardening point — (0.02, 330), (0.05, 380), (0.10, 395) — and the release path overlays a line of the same slope as the virgin elastic leg, to measurement precision; the recovery is always σ_unload/E within a percent or two.',
            'Now, the mechanism: elastic response is bond-stretch, and dislocation rearrangement during plastic flow does not change the INTERATOMIC stiffness that carries small elastic strains; the lattice\u2019s spring constant survives the hardening.',
            'Check the failure cases that prove the rule: unload at large strain with temperature transients or viscoelastic (polymer) behavior and the parallelism blurs — the law is metal-elastic, not universal; the Bauschinger subtlety shows the SYMMETRY of the line is the approximation.',
            'Take the license: because the path is parallel, the ENTIRE unload ledger is computable from one constant — recovery = σ/E, set = load − recovery, the gauge deltas, the springback share, the reload wall — the design arithmetic of this chapter.',
            'So, the close: parallelism turns an instrument-heavy mystery into a two-line calculation, which is precisely why a chapter can price it in four decimals and license the elastic design posture on top of it.'],
          answer: 'Unloading retraces the virgin slope because bond stiffness survives plastic history; the evidence is the overlay at every unload point, the license is a computable ledger — and its named limits (Bauschinger\u2019s asymmetry, non-metals) mark where the approximation ends.' },
      ] },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Wöhler\u2019s axles and the birth of the S-N curve', text: 'In the 1840s railway axles failed at loads a static calculation called safe — the 1842 Versailles railway disaster, an axle gone at speed, killed over fifty passengers and made fatigue a national question. Between 1858 and 1870 August Wöhler, working for the Prussian railways, built the first rotating-bending machines — axles loaded by bending while spinning — and drew the first S-N curves: amplitude against cycles to failure. He found the steel knee and named the stress under which axles survive indefinitely, the endurance limit. Every fatigue audit in this lesson — the 200.0000 MPa knee, the ±150 verdict, the aluminum no-knee honesty — is Wöhler\u2019s census wearing modern units.' },
    { kind: 'para', text: 'The chapter closes here, and the arc is complete. Lesson 2.1 drew the diagram honestly; 2.2 reduced its elastic zone to three constants and one identity; 2.3 walked the laboratory that measures all of it; and this lesson priced what the load\u2019s work leaves behind — the return, the set, the raised wall, the knee, and the two margins that keep a design inside the elastic zone where tomorrow behaves like today. Chapter 3 takes the next step: from the SPECIMEN\u2019S diagram to the MEMBER — axial members, real geometry, real loads — where the delta = εL arithmetic of 2.2 becomes the design formula δ = PL/AE and the ledger learned here prices every tie, rod and column on the shelf ahead.' },
  ],
}
