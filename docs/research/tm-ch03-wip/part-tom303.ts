import type { Block, Lesson } from '../../../src/data/library/types'

// seat 3.3 (tom303), ENG RUN 43 — theory-of-machines ch.3 'Acceleration
// Analysis', the whole-chapter close. Orchestrator direct-write on the
// banked spec (spec-tom303.md) after the wave died empty again (2
// whole-seat + 2 fast-tier staged launches, all empty — the RUN 41/42
// degraded-gateway law held a third cycle). Every number rides
// scripts/pin_check_tm3.py 119/119 ALL GREEN at engine truth exactly
// (the C4 Klein ledger: OM 48.8454297, CM 25.607376, CQ 3.2786885,
// QN 43.6261734, NO 18.7555784, CN 43.7492034, OD1 47.7389105,
// OD2 30.7796631), SOURCE_LOG key eng-tm-ch03-ground. Helper family
// tomJ (c303, f303). STUDY-NEVER-REPRODUCE absolute: the registers are
// OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomJ — palette c303, font f303 (seat 3.3 only)
// ------------------------------------------------------------------
const c303 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f303 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomJSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomJTxt = (x: number, y: number, s: string, size = 13, color = c303.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomJLine = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomJRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomJCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomJDot = (x: number, y: number, color = c303.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomJPoly = (pts: [number, number][], color = c303.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomJArrow = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomJLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomJBadge = (cx: number, cy: number, label: string): string =>
  tomJCirc(cx, cy, 11, c303.panel, c303.ink, 1.5) + tomJTxt(cx, cy + 3.5, label, 10.5, c303.ink, 'middle', '700')
const tomJPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c303.panel}" stroke="${c303.ink}" stroke-width="1.5"/>` + tomJTxt(cx, y + size + 4, s, size, c303.ink, 'middle', '700')
}
const tomJHalo = (x: number, y: number, s: string, size = 13, color = c303.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// the engine register at theta = 60 deg (mm) — the Klein construction's
// home geometry; every coordinate is pin_check_tm3.py truth:
// O (0, 0) crank centre on the stroke line; C (25, 43.3012702) crank pin;
// P (220.2562419, 0) piston; M (0, 48.8454297) = vertical through O meets
// PC produced; K (33.6994498, 67.3856485), L (22.7023942, 17.7971781) the
// two-circle intersections; N (18.7555784, 0) on the stroke line;
// Q (28.200922, 42.5914133) on the rod; D the rod midpoint
// (122.6281210, 21.6506351); D1 (12.5, 46.0733500) on CM;
// D2 (21.8777892, 21.6506351) on CN.
// ------------------------------------------------------------------

const tomJF1 = (): string => {
  // body figure 1 — the velocity triangle OCM folded onto the configuration
  // (scale 3.0 px per mm; canvas y = 300 - 3.0 * y_mm)
  const s = 3.0
  const px = (x: number): number => 70 + s * x
  const py = (y: number): number => 300 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const P: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THE VELOCITY TRIANGLE OCM \u2014 FOLDED ONTO THE MACHINE ITSELF', 11.5, c303.ink))
  // the filled triangle first, lines on top
  g.push(tomJPoly([O, C, M, O], c303.teal, 0, c303.panel))
  // the stroke line beyond both ends + the piston
  g.push(tomJLine(px(-14), py(0), px(242), py(0), c303.sep, 1.6, '7 5'))
  g.push(tomJRect(P[0] - 7, P[1] - 13, 14, 26, c303.white, c303.ink, 1.8, 3))
  g.push(tomJLine(P[0] - 7, P[1] + 26, P[0] + 7, P[1] + 26, c303.mid, 2.2))
  g.push(tomJLine(P[0] - 5, P[1] + 31, P[0] + 5, P[1] + 31, c303.mid, 1.6))
  // crank, rod, the produced rod to M, the vertical OM
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.teal, 3.2))
  g.push(tomJLine(C[0], C[1], P[0], P[1], c303.ink, 2.8))
  g.push(tomJLine(C[0], C[1], M[0], M[1], c303.amber, 2.6, '6 4'))
  g.push(tomJLine(O[0], O[1], M[0], M[1], c303.orange, 3))
  // right-angle mark where OM meets the stroke line at O
  g.push(tomJPoly([[O[0] + 9, O[1]], [O[0] + 9, O[1] - 9], [O[0], O[1] - 9]], c303.mid, 1.4))
  // vertices
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.red, 4.5))
  g.push(tomJDot(M[0], M[1], c303.amber, 4.5))
  g.push(tomJTxt(O[0] - 16, O[1] + 4, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 18, C[1] - 8, 'C', 11.5, c303.ink, 'end'))
  g.push(tomJTxt(P[0] + 20, P[1] + 4, 'P', 11.5, c303.ink))
  g.push(tomJHalo(M[0] + 18, M[1] - 6, 'M', 11.5, c303.ink, 'start'))
  // the three length read-outs
  g.push(tomJHalo((O[0] + M[0]) / 2 - 12, (O[1] + M[1]) / 2, 'OM', 11, c303.orange, 'end'))
  g.push(tomJHalo((O[0] + M[0]) / 2 + 12, (O[1] + M[1]) / 2 + 10, '48.8454297 mm', 10, c303.mid, 'start'))
  g.push(tomJHalo((C[0] + M[0]) / 2 + 30, (C[1] + M[1]) / 2, 'CM 25.607376 mm', 10, c303.amber, 'start'))
  g.push(tomJHalo((O[0] + C[0]) / 2 - 4, (O[1] + C[1]) / 2 + 18, 'OC 50 mm', 10, c303.teal))
  g.push(tomJTxt(96, 330, 'the stroke line OP \u2014 the piston slides on it', 10, c303.mid, 'start'))
  g.push(tomJPill(400, 368, 'one ratio, \u03C9 = 20 rad s\u207B\u00B9: v_P = \u03C9\u00B7OM = 0.9769086, v_PC = \u03C9\u00B7CM = 0.5121475 m s\u207B\u00B9', 11.5))
  return tomJSvg(800, 396, 'The velocity triangle OCM folded onto the engine configuration at theta 60 degrees: the crank O C of 50 millimetres, the rod C P produced beyond C to M, the vertical O M perpendicular to the stroke line through O of 48.8454297 millimetres and the segment C M of 25.607376 millimetres. The triangle OCM is the velocity diagram revolved ninety degrees, so the piston velocity is omega times O M, 0.9769086 metres per second, and the rod relative velocity is omega times C M, 0.5121475 metres per second.', g)
}

const tomJF2 = (): string => {
  // body figure 2 — the two-circle construction on the machine to scale
  // (scale 2.0 px per mm; canvas y = 290 - 2.0 * y_mm; circle 2 radius
  // 100 mm dominates the frame, exactly as the real construction demands)
  const s = 2.0
  const px = (x: number): number => 200 + s * x
  const py = (y: number): number => 290 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const P: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const K: [number, number] = [px(33.6994498), py(67.3856485)]
  const L: [number, number] = [px(22.7023942), py(17.7971781)]
  const N: [number, number] = [px(18.7555784), py(0)]
  const Q: [number, number] = [px(28.200922), py(42.5914133)]
  const Cc: [number, number] = [px(122.628121), py(21.6506351)]
  const g: string[] = []
  g.push(tomJTxt(430, 22, 'THE TWO-CIRCLE HEART OF KLEIN\u2019S CONSTRUCTION \u2014 TO SCALE', 11.5, c303.ink))
  // the configuration underneath
  g.push(tomJLine(px(-10), py(0), px(238), py(0), c303.sep, 1.5, '7 5'))
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.teal, 2.6))
  g.push(tomJLine(C[0], C[1], P[0], P[1], c303.ink, 2.4))
  g.push(tomJLine(C[0], C[1], M[0], M[1], c303.amber, 2.2, '5 4'))
  // circle 1: centre C, radius CM (the velocity-image circle)
  g.push(tomJCirc(C[0], C[1], 25.607376 * s, 'none', c303.teal, 1.8))
  // circle 2: PC as diameter
  g.push(tomJCirc(Cc[0], Cc[1], 100 * s, 'none', c303.orange, 1.8, '7 4'))
  // the chord KL produced, through Q, down to N and past
  g.push(tomJLine(px(35.349), py(74.824), px(17.204), py(-6.997), c303.red, 2.6))
  // the quadrilateral sides CQ and NO as accents
  g.push(tomJLine(C[0], C[1], Q[0], Q[1], c303.orange, 3.4))
  g.push(tomJLine(N[0], N[1], O[0], O[1], c303.green, 3.4))
  // points
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.red, 4.5))
  g.push(tomJDot(M[0], M[1], c303.amber, 3.5))
  g.push(tomJDot(K[0], K[1], c303.red, 4.5))
  g.push(tomJDot(L[0], L[1], c303.red, 4.5))
  g.push(tomJDot(N[0], N[1], c303.green, 4.5))
  g.push(tomJDot(Q[0], Q[1], c303.orange, 4))
  g.push(tomJDot(Cc[0], Cc[1], c303.sep, 3))
  // labels (halo wherever a label crosses a line)
  g.push(tomJTxt(O[0] - 15, O[1] + 14, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 22, C[1] + 4, 'C', 11.5, c303.ink, 'end'))
  g.push(tomJTxt(P[0] + 16, P[1] + 14, 'P', 11.5, c303.ink))
  g.push(tomJHalo(M[0] - 6, M[1] - 8, 'M', 11, c303.amber, 'end'))
  g.push(tomJHalo(K[0] + 12, K[1] - 6, 'K', 11.5, c303.red, 'start'))
  g.push(tomJHalo(L[0] + 13, L[1] - 4, 'L', 11.5, c303.red, 'start'))
  g.push(tomJHalo(N[0] - 4, N[1] + 18, 'N', 11.5, c303.green))
  g.push(tomJHalo(Q[0] - 11, Q[1] - 8, 'Q', 11, c303.orange, 'end'))
  g.push(tomJHalo(Cc[0], Cc[1] + 16, 'midpoint of CP', 10.5, c303.mid))
  // the radius keys
  g.push(tomJHalo(px(2), py(96), 'circle 1: centre C, radius CM 25.607376 mm', 10.5, c303.teal, 'start'))
  g.push(tomJHalo(px(60), py(-64), 'circle 2: CP as diameter (radius 100 mm)', 10.5, c303.orange, 'start'))
  g.push(tomJTxt(52, 470, 'the chord KL produced crosses the stroke line at N and the rod at Q \u2014 CQ 3.2786885 mm, drawn to scale', 10, c303.mid, 'start'))
  g.push(tomJPill(430, 498, 'K and L are where the two circles cut; the chord through them carries the whole acceleration read', 11.5))
  return tomJSvg(800, 524, 'The two-circle Klein construction drawn to scale on the engine at theta 60 degrees: circle one centred at the crank pin C with radius C M of 25.607376 millimetres and circle two having the 200 millimetre rod C P as diameter. The circles intersect at K and L; the chord K L produced crosses the stroke line at N, 18.7555784 millimetres from O, and cuts the rod line at Q, 3.2786885 millimetres from C. The quadrilateral C Q N O is the acceleration diagram folded onto the machine with similarity ratio omega squared.', g)
}

const tomJF3 = (): string => {
  // body figure 3 — the acceleration quadrilateral CQNO lifted off the
  // machine and redrawn at READING scale (6.2 px per mm) so the tiny CQ
  // side becomes legible; the shape is the machine-coordinate truth,
  // only the scale differs (stated on the figure)
  const s = 6.2
  const px = (x: number): number => 130 + s * x
  const py = (y: number): number => 330 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const N: [number, number] = [px(18.7555784), py(0)]
  const Q: [number, number] = [px(28.200922), py(42.5914133)]
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THE ACCELERATION QUADRILATERAL CQNO \u2014 REDRAWN AT READING SCALE', 11.5, c303.ink))
  // the quadrilateral: O -> C (seed), C -> Q (rod radial), Q -> N (rod
  // tangential), N -> O (the stroke read)
  g.push(tomJPoly([O, C, Q, N, O], c303.sep, 1.2, c303.panel))
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.teal, 3.4))
  g.push(tomJLine(C[0], C[1], Q[0], Q[1], c303.orange, 3.4))
  g.push(tomJLine(Q[0], Q[1], N[0], N[1], c303.red, 3.4))
  g.push(tomJLine(N[0], N[1], O[0], O[1], c303.green, 3.4))
  // the diagonal CN (the rod's total relative acceleration)
  g.push(tomJLine(C[0], C[1], N[0], N[1], c303.ink, 2.2, '5 4'))
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.red, 4.5))
  g.push(tomJDot(N[0], N[1], c303.green, 4.5))
  g.push(tomJDot(Q[0], Q[1], c303.orange, 4.5))
  g.push(tomJTxt(O[0] - 16, O[1] + 6, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 18, C[1] + 16, 'C', 11.5, c303.ink, 'end'))
  g.push(tomJHalo(Q[0] + 16, Q[1] + 16, 'Q', 11.5, c303.ink, 'start'))
  g.push(tomJHalo(N[0] + 2, N[1] + 20, 'N', 11.5, c303.ink))
  // side read-outs (halo, clear of the geometry)
  g.push(tomJHalo(px(8), py(24), 'OC 50 mm', 10.5, c303.teal, 'end'))
  g.push(tomJHalo(px(26.2), py(47.5), 'CQ 3.2786885 mm', 10, c303.orange, 'start'))
  g.push(tomJHalo(px(26), py(20), 'QN 43.6261734 mm', 10.5, c303.red, 'start'))
  g.push(tomJHalo((N[0] + O[0]) / 2, py(2), 'NO 18.7555784 mm', 10.5, c303.green))
  g.push(tomJHalo(px(13), py(30), 'CN 43.7492034 mm', 10, c303.ink, 'end'))
  g.push(tomJTxt(470, 66, 'the shape is the machine-coordinate quadrilateral C Q N O', 10, c303.mid, 'start'))
  g.push(tomJTxt(470, 82, 'redrawn at 6.2 px per mm so CQ \u2014 just 3.2786885 mm on', 10, c303.mid, 'start'))
  g.push(tomJTxt(470, 98, 'the engine \u2014 reads clearly; the geometry is unchanged', 10, c303.mid, 'start'))
  g.push(tomJTxt(470, 130, 'side roles:', 10.5, c303.tealInk, 'start', '700'))
  g.push(tomJLine(470, 146, 500, 146, c303.teal, 3))
  g.push(tomJTxt(508, 150, 'OC \u00D7 \u03C9\u00B2 = the crank-pin seed a\u02B3_CO', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 166, 500, 166, c303.orange, 3))
  g.push(tomJTxt(508, 170, 'CQ \u00D7 \u03C9\u00B2 = the rod\u2019s radial a\u02B3_PC (\u2225 rod)', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 186, 500, 186, c303.red, 3))
  g.push(tomJTxt(508, 190, 'QN \u00D7 \u03C9\u00B2 = the rod\u2019s tangential a\u1D57_PC (\u27C2 rod)', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 206, 500, 206, c303.green, 3))
  g.push(tomJTxt(508, 210, 'NO \u00D7 \u03C9\u00B2 = the piston\u2019s a_P (along the stroke)', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 226, 500, 226, c303.ink, 2.2, '5 4'))
  g.push(tomJTxt(508, 230, 'CN \u00D7 \u03C9\u00B2 = the rod\u2019s total a_PC', 10, c303.ink, 'start'))
  g.push(tomJPill(400, 384, 'the similarity ratio is \u03C9\u00B2 = 400 s\u207B\u00B2 \u2014 every side is one \u00D7400 from a length to an acceleration', 11.5))
  return tomJSvg(800, 420, 'The Klein acceleration quadrilateral C Q N O lifted off the engine and redrawn at reading scale: the teal crank side O C of 50 millimetres, the tiny orange rod-radial side C Q of 3.2786885 millimetres, the long red rod-tangential side Q N of 43.6261734 millimetres, the green piston side N O of 18.7555784 millimetres, and the dashed diagonal C N of 43.7492034 millimetres. Multiplying each side by omega squared, 400 per second squared, gives the corresponding acceleration component.', g)
}

const tomJF4 = (): string => {
  // body figure 4 — the omega-squared scaling strip: five rows, each
  // carrying a Klein length to its acceleration read through x400
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THE \u03C9\u00B2 LEDGER \u2014 FIVE LENGTHS, FIVE ACCELERATION READS', 11.5, c303.ink))
  const row = (y: number, n: string, name: string, len: string, res: string, color: string): void => {
    g.push(tomJRect(24, y, 752, 44, c303.white, c303.sep, 1.4, 8))
    g.push(tomJBadge(52, y + 22, n))
    g.push(tomJTxt(78, y + 26.5, name, 11, color, 'start', '700'))
    g.push(tomJTxt(300, y + 26.5, len, 11.5, c303.ink, 'start'))
    g.push(tomJArrow(452, y + 22, 520, y + 22, c303.mid, 2.4))
    g.push(tomJTxt(486, y + 12, '\u00D7 400', 10, c303.mid))
    g.push(tomJTxt(536, y + 26.5, res, 11.5, color, 'start', '700'))
  }
  row(38, '1', 'OC \u2014 the crank itself (the seed)', '50 mm', '20 m s\u207B\u00B2 EXACT', c303.teal)
  row(88, '2', 'CQ \u2014 the rod\u2019s radial arm', '3.2786885 mm', '1.3114754 m s\u207B\u00B2', c303.orange)
  row(138, '3', 'QN \u2014 the rod\u2019s tangential arm', '43.6261734 mm', '17.4504694 m s\u207B\u00B2', c303.red)
  row(188, '4', 'NO \u2014 the piston\u2019s arm', '18.7555784 mm', '7.5022314 m s\u207B\u00B2', c303.green)
  row(238, '5', 'CN \u2014 the rod\u2019s total relative arm', '43.7492034 mm', '17.4996814 m s\u207B\u00B2', c303.ink)
  g.push(tomJTxt(24, 308, 'the velocity ledger runs on the same pattern one derivative lower: v = \u03C9 \u00D7 length with \u03C9 = 20 rad s\u207B\u00B9', 10.5, c303.mid, 'start'))
  g.push(tomJTxt(24, 326, '(OM 48.8454297 mm \u2192 v_P 0.9769086 m s\u207B\u00B9; CM 25.607376 mm \u2192 v_PC 0.5121475 m s\u207B\u00B9)', 10.5, c303.mid, 'start'))
  g.push(tomJPill(400, 356, 'no polygon, no scale bookkeeping \u2014 one multiplication per read, straight off the drawing', 11.5))
  return tomJSvg(800, 384, 'The omega-squared scaling ledger of the Klein construction as five rows: O C of 50 millimetres times 400 gives the crank-pin seed of exactly 20 metres per second squared; C Q of 3.2786885 millimetres gives 1.3114754; Q N of 43.6261734 gives 17.4504694; N O of 18.7555784 gives the piston acceleration 7.5022314; C N of 43.7492034 gives the rod total 17.4996814 metres per second squared.', g)
}

const tomJF5 = (): string => {
  // body figure 5 — any point D on the rod: the image machinery read
  // DIRECTLY on the configuration (scale 3.0 px per mm; D the rod
  // midpoint, D1 the velocity-image foot on CM, D2 the acceleration-image
  // foot on CN with DD2 parallel to the stroke line)
  const s = 3.0
  const px = (x: number): number => 70 + s * x
  const py = (y: number): number => 300 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const P: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const D: [number, number] = [px(122.628121), py(21.6506351)]
  const D1: [number, number] = [px(12.5), py(46.07335)]
  const D2: [number, number] = [px(21.8777892), py(21.6506351)]
  const N: [number, number] = [px(18.7555784), py(0)]
  const Q: [number, number] = [px(28.200922), py(42.5914133)]
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'ANY POINT ON THE ROD \u2014 THE IMAGE MACHINERY, ON THE MACHINE', 11.5, c303.ink))
  // the configuration, lightened
  g.push(tomJLine(px(-12), py(0), px(240), py(0), c303.sep, 1.5, '7 5'))
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.sep, 2.4))
  g.push(tomJLine(C[0], C[1], P[0], P[1], c303.sep, 2.2))
  g.push(tomJLine(C[0], C[1], M[0], M[1], c303.sep, 1.8, '5 4'))
  // the quadrilateral skeleton CN light too
  g.push(tomJLine(C[0], C[1], N[0], N[1], c303.sep, 1.8, '4 4'))
  // the image feet and their reads
  g.push(tomJLine(O[0], O[1], D1[0], D1[1], c303.teal, 3))
  g.push(tomJArrow(O[0], O[1], D1[0], D1[1], c303.teal, 3))
  g.push(tomJLine(O[0], O[1], D2[0], D2[1], c303.orange, 3))
  g.push(tomJArrow(O[0], O[1], D2[0], D2[1], c303.orange, 3))
  // DD2 parallel to the stroke (horizontal by construction)
  g.push(tomJLine(D[0], D[1], D2[0], D2[1], c303.amber, 2.4, '5 3'))
  // the rod division mark CD/CP = 0.5
  g.push(tomJDot(D[0], D[1], c303.red, 4.5))
  // points
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.ink, 3.5))
  g.push(tomJDot(M[0], M[1], c303.ink, 3.5))
  g.push(tomJDot(N[0], N[1], c303.ink, 3.5))
  g.push(tomJDot(Q[0], Q[1], c303.ink, 3))
  g.push(tomJDot(D1[0], D1[1], c303.teal, 4))
  g.push(tomJDot(D2[0], D2[1], c303.orange, 4))
  // labels
  g.push(tomJTxt(O[0] - 16, O[1] + 4, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 18, C[1] + 16, 'C', 11, c303.mid, 'end'))
  g.push(tomJTxt(P[0] + 20, P[1] + 4, 'P', 11, c303.mid))
  g.push(tomJHalo(M[0], M[1] - 12, 'M', 11, c303.mid, 'middle'))
  g.push(tomJHalo(D[0] + 4, D[1] - 12, 'D (midpoint of CP)', 10, c303.red, 'start'))
  g.push(tomJHalo(D1[0] + 14, D1[1] - 8, 'D\u2081 on CM', 10, c303.teal, 'start'))
  g.push(tomJHalo(D2[0] + 6, D2[1] + 18, 'D\u2082 on CN', 10, c303.orange, 'start'))
  g.push(tomJHalo(N[0] + 4, N[1] + 16, 'N', 10, c303.mid))
  g.push(tomJHalo(Q[0] - 10, Q[1] - 6, 'Q', 10, c303.mid, 'end'))
  // the two reads
  g.push(tomJHalo(288, 118, 'OD\u2081 47.7389105 mm \u2192 v_D = \u03C9 \u00B7 OD\u2081 = 0.9547782 m s\u207B\u00B9', 10.5, c303.teal, 'start'))
  g.push(tomJHalo(240, 262, 'OD\u2082 30.7796631 mm \u2192 a_D = \u03C9\u00B2 \u00B7 OD\u2082 = 12.3118652 m s\u207B\u00B2', 10.5, c303.orange, 'start'))
  g.push(tomJHalo(460, 246, 'DD\u2082 \u2225 stroke line', 10, c303.amber, 'start'))
  g.push(tomJPill(400, 336, 'divide CM at D\u2081 in the rod ratio; run DD\u2082 \u2225 the stroke to CN \u2014 the image reads land on the machine', 11.5))
  return tomJSvg(800, 364, 'The Klein image machinery for any point D on the rod, drawn on the engine configuration: D is the rod midpoint, D one on C M divides it in the same half ratio and O D one of 47.7389105 millimetres gives the velocity of D as 0.9547782 metres per second; D D two runs parallel to the stroke line to meet C N at D two, and O D two of 30.7796631 millimetres gives the acceleration of D as 12.3118652 metres per second squared.', g)
}

const tomJF6 = (): string => {
  // body figure 6 — the three-roads strip: polygon, Klein, exact law all
  // landing on the same piston acceleration (a layout figure; no machine
  // geometry drawn)
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THREE ROADS, ONE ANSWER \u2014 a_P AT THE ENGINE POSE \u03B8 = 60\u00B0', 11.5, c303.ink))
  const road = (x: number, n: string, title: string, lines: string[], color: string): void => {
    g.push(tomJRect(x, 44, 236, 148, c303.white, c303.sep, 1.5, 8))
    g.push(tomJBadge(x + 26, 68, n))
    g.push(tomJTxt(x + 118, 72, title, 10.5, color, 'middle', '700'))
    let yy = 100
    for (const ln of lines) {
      g.push(tomJTxt(x + 118, yy, ln, 10, c303.tealInk))
      yy += 22
    }
  }
  road(14, '1', 'THE POLYGON (seat 3.1)', [
    'seed a\u02B3_CO = 20 EXACT,',
    'rod radial 1.3114754,',
    'sweep 17.4504693 closes',
    'the polygon on \u22127.5022314',
  ], c303.teal)
  road(282, '2', 'KLEIN (this lesson)', [
    'the chord lands at N;',
    'NO = 18.7555784 mm;',
    '\u03C9\u00B2 = 400 s\u207B\u00B2;',
    '400 \u00D7 0.0187555784',
  ], c303.orange)
  road(550, '3', 'THE EXACT LAW', [
    'the differentiated',
    'slider-crank law, no',
    'rounding anywhere \u2014',
    'the engine\u2019s own truth',
  ], c303.green)
  // converging arrows to the shared verdict
  g.push(tomJArrow(132, 200, 340, 250, c303.teal, 2.6))
  g.push(tomJArrow(400, 200, 400, 250, c303.orange, 2.6))
  g.push(tomJArrow(668, 200, 460, 250, c303.green, 2.6))
  g.push(tomJPill(400, 278, 'a_P = 7.5022314 m s\u207B\u00B2 \u2014 three independent roads, one number', 12))
  g.push(tomJTxt(400, 322, 'the polygon and Klein roads share no intermediate step \u2014 the agreement is the machine', 10, c303.mid))
  g.push(tomJTxt(400, 340, 'telling the truth about itself, not a derivation agreeing with its own echo', 10, c303.mid))
  return tomJSvg(800, 362, 'Three independent roads to the piston acceleration at theta 60 degrees: the seat 3.1 acceleration polygon closing on 7.5022314 metres per second squared, the Klein chord read N O of 18.7555784 millimetres times omega squared 400 giving 7.5022314, and the exact differentiated slider-crank law. Three arrows converge on one verdict pill: a P equals 7.5022314 metres per second squared.', g)
}

// ------------------------------------------------------------------
// solution figures tomJS1..tomJS2
// ------------------------------------------------------------------
const tomJS1 = (): string => {
  // solution figure (a) — the five-move construction recipe as an ordered
  // diagram strip (each cell carries a mini sketch of its move)
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'KLEIN\u2019S CONSTRUCTION \u2014 THE FIVE-MOVE RECIPE', 11.5, c303.ink))
  const cell = (x: number, n: string, title: string, art: string[], note: string): void => {
    g.push(tomJRect(x, 34, 144, 210, c303.white, c303.sep, 1.5, 8))
    g.push(tomJBadge(x + 20, 56, n))
    g.push(tomJTxt(x + 38, 60, title, 9, c303.tealInk, 'start', '700'))
    g.push(...art)
    g.push(tomJTxt(x + 72, 226, note, 8.8, c303.mid))
  }
  // cell 1: the configuration to scale
  cell(14, '1', 'CONFIGURATION', [
    tomJLine(26, 170, 142, 170, c303.sep, 1.4, '4 3'),
    tomJLine(36, 170, 62, 141, c303.teal, 2.2),
    tomJLine(62, 141, 134, 170, c303.ink, 2),
    tomJDot(36, 170, c303.ink, 3), tomJDot(62, 141, c303.red, 3), tomJDot(134, 170, c303.ink, 3),
    tomJTxt(32, 184, 'O', 9, c303.ink), tomJTxt(60, 132, 'C', 9, c303.ink), tomJTxt(136, 184, 'P', 9, c303.ink),
  ], 'draw O, C, P true to scale')
  // cell 2: raise OM, produce PC to M
  cell(170, '2', 'VELOCITY READ', [
    tomJLine(184, 170, 286, 170, c303.sep, 1.4, '4 3'),
    tomJLine(188, 170, 212, 142, c303.teal, 2),
    tomJLine(212, 142, 280, 170, c303.ink, 1.8),
    tomJLine(188, 170, 188, 118, c303.orange, 2.2),
    tomJLine(212, 142, 188, 118, c303.amber, 1.8, '4 3'),
    tomJDot(188, 118, c303.amber, 3),
    tomJTxt(198, 116, 'M', 9, c303.amber), tomJTxt(182, 184, 'O', 9, c303.ink),
  ], 'OM \u27C2 OP; PC produced meets it')
  // cell 3: circle centre C radius CM
  cell(326, '3', 'FIRST CIRCLE', [
    tomJDot(398, 150, c303.red, 3),
    tomJCirc(398, 150, 34, 'none', c303.teal, 1.8),
    tomJLine(398, 150, 428, 138, c303.teal, 1.6, '4 3'),
    tomJTxt(434, 132, 'r = CM', 8.8, c303.teal, 'start'),
    tomJTxt(398, 200, 'C', 9, c303.ink),
  ], 'centre C, radius CM')
  // cell 4: circle with PC as diameter -> K, L
  cell(482, '4', 'SECOND CIRCLE', [
    tomJDot(504, 168, c303.ink, 3), tomJDot(596, 168, c303.ink, 3),
    tomJLine(504, 168, 596, 168, c303.sep, 1.4),
    tomJCirc(550, 168, 44, 'none', c303.orange, 1.8, '6 4'),
    tomJDot(519, 137, c303.red, 2.6), tomJDot(581, 199, c303.red, 2.6),
    tomJTxt(519, 127, 'K', 10.5, c303.red), tomJTxt(588, 203, 'L', 10.5, c303.red),
  ], 'PC as diameter cuts it at K, L')
  // cell 5: chord KL produced -> N, Q
  cell(638, '5', 'ACCELERATION READ', [
    tomJLine(652, 176, 766, 176, c303.sep, 1.4, '4 3'),
    tomJLine(658, 108, 706, 216, c303.red, 2),
    tomJDot(676, 158, c303.orange, 2.6), tomJDot(692, 196, c303.green, 2.6),
    tomJDot(658, 176, c303.ink, 3),
    tomJTxt(700, 152, 'Q', 9, c303.orange), tomJTxt(706, 206, 'N', 9, c303.green), tomJTxt(650, 190, 'O', 9, c303.ink),
  ], 'KL produced \u2192 N on PO, Q on PC')
  g.push(tomJPill(400, 278, 'two circles, one chord \u2014 the whole acceleration diagram read on the machine at ratio \u03C9\u00B2', 11.5))
  return tomJSvg(800, 306, 'The five-move Klein construction recipe as an ordered strip: one, draw the configuration O C P to scale; two, raise the perpendicular O M to the stroke line and produce the rod to meet it at M for the velocity read; three, draw the circle centred at C with radius C M; four, draw the circle with the rod as diameter meeting the first at K and L; five, produce the chord K L to meet the stroke line at N and the rod at Q, then read every acceleration as its length times omega squared.', g)
}

const tomJS2 = (): string => {
  // solution figure (b) — the N-side sign deck: three panels, the verdict
  // read from which side of O the chord foot N occupies
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'WHICH SIDE OF O DOES N SIT ON? \u2014 THE SIGN DECK', 11.5, c303.ink))
  const cell = (x: number, n: string, title: string, art: string[], verdict: string, vcolor: string): void => {
    g.push(tomJRect(x, 34, 246, 216, c303.white, c303.sep, 1.5, 8))
    g.push(tomJBadge(x + 24, 58, n))
    g.push(tomJTxt(x + 123, 62, title, 10.5, c303.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomJTxt(x + 123, 232, verdict, 10, vcolor, 'middle', '700'))
  }
  // panel 1: N left of O — piston speeding up toward O
  cell(14, '1', 'N ON THE ODC SIDE (\u03B8 = 60\u00B0)', [
    tomJLine(38, 160, 236, 160, c303.sep, 1.6, '5 4'),
    tomJDot(130, 160, c303.ink, 4),
    tomJDot(160, 160, c303.green, 4.5),
    tomJTxt(126, 150, 'O', 10, c303.ink),
    tomJHalo(166, 148, 'N', 10, c303.green, 'start'),
    tomJArrow(214, 160, 168, 160, c303.teal, 3),
    tomJHalo(216, 178, 'v, a both toward O', 9.5, c303.teal, 'end'),
    tomJTxt(137, 196, 'N sits 18.7555784 mm from O', 9.5, c303.mid),
  ], 'SPEEDS UP \u2014 a_P +7.5022314 with the motion', c303.teal)
  // panel 2: N on O — the top-speed pose
  cell(277, '2', 'N COINCIDES WITH O', [
    tomJLine(301, 160, 499, 160, c303.sep, 1.6, '5 4'),
    tomJDot(400, 160, c303.ink, 4.5),
    tomJHalo(400, 146, 'N = O', 10, c303.ink),
    tomJCirc(400, 160, 10, 'none', c303.green, 1.6, '3 3'),
    tomJTxt(400, 196, 'the exact pose: 76.7209779\u00B0', 9.5, c303.mid),
  ], 'TOP SPEED \u2014 a_P = 0 (velocity at its peak)', c303.green)
  // panel 3: N right of O — retarding
  cell(540, '3', 'N PAST O (\u03B8 beyond 76.72\u00B0)', [
    tomJLine(564, 160, 762, 160, c303.sep, 1.6, '5 4'),
    tomJDot(670, 160, c303.ink, 4),
    tomJDot(640, 160, c303.red, 4.5),
    tomJTxt(666, 150, 'O', 10, c303.ink),
    tomJHalo(634, 148, 'N', 10, c303.red, 'end'),
    tomJArrow(594, 160, 636, 160, c303.amber, 3),
    tomJHalo(592, 148, 'v toward O', 9.5, c303.amber, 'end'),
    tomJArrow(660, 178, 700, 178, c303.red, 3),
    tomJHalo(704, 182, 'a away from O', 9.5, c303.red, 'start'),
    tomJTxt(673, 216, 'the verdict flips as N crosses O', 9.5, c303.mid),
  ], 'the piston RETARDS (a_P opposes the motion)', c303.red)
  g.push(tomJTxt(400, 280, 'the approximate \u27C2 assumption seats the top speed at 77.0121239\u00B0 \u2014 0.2911461\u00B0 late; the exact chord knows better', 10, c303.mid))
  return tomJSvg(800, 302, 'The N-side sign deck of the Klein construction in three panels: when N sits on the inner-dead-centre side of O, as at theta 60 degrees where N is 18.7555784 millimetres from O, the piston speeds up with a P of plus 7.5022314 along the motion; when N coincides with O at the exact pose 76.7209779 degrees the piston runs at top speed with zero acceleration; and once N crosses past O the verdict flips and the piston retards. The perpendicular-crank assumption would seat the top speed at 77.0121239 degrees, late by 0.2911461 degrees.', g)
}

export const lessonTom303: Lesson = {
  id: 'tom-kleins-construction',
  number: '3.3',
  title: 'Klein\u2019s Construction',
  concepts: [
    'Klein\u2019s construction',
    'velocity triangle OCM',
    'acceleration quadrilateral CQNO',
    'circle-diameter construction',
    'configuration-diagram method',
    'Ritterhaus and Bennett cousins',
    'turning-moment arm',
  ],
  objectives: [
    'Explain why the velocity and acceleration diagrams of a slider-crank can be folded directly onto its configuration drawing, and state the two similarity ratios (\u03C9 for velocities, \u03C9\u00B2 for accelerations) that make the fold legal.',
    'Construct the velocity triangle OCM \u2014 raise the perpendicular to the stroke line through the crank centre, produce the rod to meet it, and read v_P = \u03C9\u00B7OM and v_PC = \u03C9\u00B7CM straight off the machine.',
    'Construct the two-circle acceleration heart \u2014 circle centre C radius CM and circle with PC as diameter \u2014 locate K and L, and produce the chord KL to seat N on the stroke line and Q on the rod.',
    'Read the full acceleration field from the quadrilateral CQNO: the crank-pin seed, the rod\u2019s radial and tangential components, the piston\u2019s acceleration and the rod\u2019s total relative acceleration, each as a length multiplied by \u03C9\u00B2.',
    'Locate the velocity and acceleration of ANY point on the rod by the image feet D\u2081 and D\u2082 without touching a polygon, and verify the reads against the image machinery of lesson 3.1.',
    'Read the accelerate-or-retard verdict from which side of O the chord foot N occupies, name the exact top-speed pose 76.7209779\u00B0, and state honestly where the perpendicular-crank assumption would mis-seat it.',
  ],
  prerequisites: ['tom-acceleration-polygons'],
  sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration'],
  blocks: [
    { kind: 'heading', text: 'The Diagram That Lives on the Machine' },
    { kind: 'para', text: 'Lesson 3.1 earned the acceleration polygon the honest way: a separate diagram, drawn at its own scale, on its own paper, with a pole and a scale bookkeeping that turned every length into an acceleration through an announced factor. The method is general \u2014 it works for any planar mechanism \u2014 but for the ONE machine this book keeps returning to, the engine slider-crank with its single crank circle and single stroke line, Klein saw in 1932 something better: the velocity diagram and the acceleration diagram both fold DIRECTLY onto the configuration drawing itself. No separate polygon. No scale table beyond one \u03C9 for the velocity reads and one \u03C9\u00B2 for the acceleration reads. The machine is drawn once, true to scale, and the two lines and two circles laid on top of it carry the whole kinematic field. The construction is not a trick; it is a similarity argument \u2014 the polygon triangles are similar to figures the machine already contains \u2014 and once the similarity ratios are established, every read is a ruler length multiplied by one constant.' },
    { kind: 'para', text: 'The register this chapter carries does not change: the engine at \u03B8 = 60\u00B0, crank radius r = 50 mm, rod length l = 200 mm (so n = l/r = 4), crank speed \u03C9 = 20 rad s\u207B\u00B9 uniform. The crank pin sits at C = (25, 43.3012702) mm, the piston at P = (220.2562419, 0) mm on the stroke line through the crank centre O. Figure 1 shows the machine and the first folded diagram at once: the velocity triangle OCM drawn on the configuration, with OM the perpendicular to the stroke line at O and M the point where the rod, PRODUCED beyond the crank pin, cuts that perpendicular.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 the velocity triangle OCM folded onto the engine configuration at \u03B8 = 60\u00B0: the crank OC 50 mm, the rod CP produced beyond C to M, OM \u27C2 OP with OM 48.8454297 mm and CM 25.607376 mm; the similarity ratio \u03C9 = 20 rad s\u207B\u00B9 turns both lengths into velocity reads.', svg: tomJF1() },
    { kind: 'heading', text: 'The Velocity Triangle OCM \u2014 Why the Fold Is Legal' },
    { kind: 'para', text: 'The claim needs one derivation and it is worth writing out, because the same argument returns one derivative higher for the acceleration quadrilateral. Every velocity in the slider-crank is perpendicular to its own link: the crank pin\u2019s velocity v_C is \u27C2 OC, the piston\u2019s velocity v_P is \u27C2 the stroke line (that is, ALONG the stroke line), and the rod\u2019s relative velocity v_PC is \u27C2 CP. The velocity triangle of lesson 3.1 therefore has its three sides perpendicular to the three links OC, OP and CP. Now rotate the whole triangle by exactly ninety degrees. Each side, rotated, becomes PARALLEL to its own link: the rotated v_C side lies along the crank, the rotated v_P side lies along the stroke, the rotated v_PC side lies along the rod. The rotated triangle can be placed ON the machine \u2014 and the placement is forced, not chosen: one vertex sits at O, the side along the crank runs from O to C, the side along the stroke runs from O toward the stroke direction, and the third vertex is wherever the rod line cuts it. That vertex is M. The similarity ratio between the rotated triangle and the true velocity triangle is the rotation\u2019s constant, \u03C9: v_C = \u03C9\u00B7OC (the crank pin\u2019s speed is literally \u03C9 times the crank length), v_P = \u03C9\u00B7OM, and v_PC = \u03C9\u00B7CM.' },
    { kind: 'para', text: 'The worked read on the register needs only the two lengths. The vertical through O meets PC produced at M = (0, 48.8454297), so OM = 48.8454297 mm and the piston speed is v_P = 20 \u00D7 0.0488454297 = 0.9769086 m s\u207B\u00B9. The segment CM measures 25.607376 mm, so the rod\u2019s relative speed is v_PC = 20 \u00D7 0.025607376 = 0.5121475 m s\u207B\u00B9. Both numbers are already familiar: 0.9769086 is machine-equal to chapter 1\u2019s analytic road and chapter 2\u2019s two graphical roads, and 0.5121475 is machine-equal to the polygon road of this very chapter. Klein\u2019s fold is the THIRD independent construction to land on the same piston speed, and it needed no polygon at all.' },
    { kind: 'callout', tone: 'insight', title: 'Three chapters, one piston speed', text: 'Chapter 1 differentiated the loop equation analytically and landed on 0.9769086 m s\u207B\u00B9. Chapter 2 drew the velocity polygon and image and landed on the same seven decimals. This lesson folds the velocity triangle onto the configuration and lands there again without a separate diagram. Three constructions with no shared intermediate steps converging on one number is the strongest honesty certificate a graphical method can carry \u2014 and it is the reason the folded constructions deserve trust when a polygon is impractical.' },
    { kind: 'heading', text: 'The Two-Circle Heart \u2014 Building the Quadrilateral CQNO' },
    { kind: 'para', text: 'The acceleration fold runs on the same similarity logic at one derivative higher, but the rotated acceleration polygon is not a triangle \u2014 it has four sides (the seed, the rod\u2019s radial, the rod\u2019s tangential, the stroke closure), and folding it onto the machine needs a figure with the same four sides. Klein\u2019s two circles build it. The construction, shown to scale in Figure 2: FIRST, draw the circle centred at the crank pin C with radius CM \u2014 the velocity-image circle of the rod\u2019s folded velocity triangle. SECOND, draw the circle having the rod CP itself as DIAMETER (its centre is the rod\u2019s midpoint, its radius 100 mm on this register). The two circles intersect at two points, K = (33.6994498, 67.3856485) and L = (22.7023942, 17.7971781). THIRD, join K and L with the chord and PRODUCE it: the chord line crosses the stroke line at N = (18.7555784, 0) and cuts the rod line at Q = (28.200922, 42.5914133). The quadrilateral CQNO \u2014 reading its sides along C\u2192Q, Q\u2192N, N\u2192O and the seed O\u2192C \u2014 is the acceleration diagram folded onto the machine.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 the two-circle construction to scale: the circle centre C radius CM 25.607376 mm, the circle with PC (200 mm) as diameter, their intersections K (33.6994498, 67.3856485) and L (22.7023942, 17.7971781), and the chord KL produced crossing the stroke line at N and the rod at Q.', svg: tomJF2() },
    { kind: 'para', text: 'Why the chord lands where it lands is the derivation the construction owns. The circle with CP as diameter carries a silent fact of Thales\u2019 theorem: any point X on it sees CP under a right angle, so \u27C2 XCP and \u27C2 XPC hold simultaneously for every X on that circle. The circle centred at C with radius CM is the locus of points whose distance from C equals the rod\u2019s folded relative-velocity length. A point X on BOTH circles therefore satisfies two conditions at once \u2014 it sees the rod end-on-end at right angles AND it sits at the folded velocity radius from C. For each such X, the foot of the perpendicular from X to the rod, scaled by \u03C9\u00B2, reproduces exactly the split of the rod\u2019s relative acceleration into radial-along and tangential-across pieces; the two solutions K and L are the two poses of that split (the acceleration diagram folds with either orientation of the tangential), and the chord joining them is the locus that separates the two pieces cleanly: KL produced crosses the rod at Q, the foot that carries the radial piece, and the stroke line at N, the foot that closes the piston\u2019s read. Every side of CQNO maps side-for-side onto lesson 3.1\u2019s quadrilateral o\u2032c\u2032x p\u2032 \u2014 the seed onto OC, the rod\u2019s radial onto CQ, the rod\u2019s tangential onto QN, the stroke closure onto NO \u2014 each polygon side scaled by 1/\u03C9\u00B2.' },
    { kind: 'heading', text: 'The Acceleration Read \u2014 Five Lengths, One Multiplication' },
    { kind: 'para', text: 'The worked read prices every component with a single multiplication by \u03C9\u00B2 = 400 s\u207B\u00B2. The lengths: CQ = 3.2786885 mm, QN = 43.6261734 mm, NO = 18.7555784 mm and the diagonal CN = 43.7492034 mm, with the seed OC = 50 mm. The reads: the crank-pin centripetal a\u02B3_CO = 400 \u00D7 0.050 = 20 m s\u207B\u00B2 EXACT, aimed from C toward O; the rod\u2019s radial component a\u02B3_PC = 400 \u00D7 0.0032786885 = 1.3114754 m s\u207B\u00B2, parallel to the rod; the rod\u2019s tangential a\u1D57_PC = 400 \u00D7 0.0436261734 = 17.4504694 m s\u207B\u00B2, perpendicular to the rod; the piston\u2019s acceleration a_P = 400 \u00D7 0.0187555784 = 7.5022314 m s\u207B\u00B2 along the stroke; and the rod\u2019s total relative acceleration a_PC = 400 \u00D7 0.0437492034 = 17.4996814 m s\u207B\u00B2. Figure 3 lifts the quadrilateral off the machine and redraws it at reading scale so the tiny radial side CQ \u2014 barely 3.3 mm on the actual engine \u2014 becomes legible, and Figure 4 lays the five reads out as the \u03C9\u00B2 ledger.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 the acceleration quadrilateral CQNO lifted off the machine and redrawn at reading scale: OC 50 mm (the seed), CQ 3.2786885 mm (the rod\u2019s radial), QN 43.6261734 mm (the rod\u2019s tangential), NO 18.7555784 mm (the piston read) and the dashed diagonal CN 43.7492034 mm (the rod\u2019s total).', svg: tomJF3() },
    { kind: 'figure', caption: 'Figure 4 \u2014 the \u03C9\u00B2 ledger: each Klein length multiplied by \u03C9\u00B2 = 400 s\u207B\u00B2 lands on its acceleration read; the velocity ledger runs the same pattern one derivative lower with \u03C9 = 20 rad s\u207B\u00B9.', svg: tomJF4() },
    { kind: 'callout', tone: 'insight', title: 'The capstone witness \u2014 three roads, one answer', text: 'The piston acceleration a_P = 7.5022314 m s\u207B\u00B2 is now machine-equal to seat 3.1\u2019s polygon road AND to the exact differentiated law. Figure 5 draws the three roads converging. The polygon road and the Klein road share no intermediate step \u2014 one builds a separate diagram with a pole, the other reads a chord foot on the machine itself \u2014 so their agreement is a cross-construction witness, not a derivation echoing itself. When a graphical method and an analytic method and a second graphical method all land on 7.5022314, the number stops being a calculation and becomes a measurement of the register \u2014 and the seed beneath all three roads reads 20 EXACT, the one component every construction prices without a ruler.' },
    { kind: 'figure', caption: 'Figure 5 \u2014 the three-roads strip: the seat 3.1 polygon, the Klein chord read NO \u00D7 \u03C9\u00B2, and the exact differentiated law all landing on a_P = 7.5022314 m s\u207B\u00B2 at the engine pose \u03B8 = 60\u00B0.', svg: tomJF6() },
    { kind: 'heading', text: 'Any Point on the Rod \u2014 the Image Machinery, on the Machine' },
    { kind: 'para', text: 'The folded construction answers a question the polygon needed a whole image triangle for: where does ANY point D on the rod sit in the velocity and acceleration diagrams? The answer stays on the machine. For the VELOCITY: divide the folded relative side CM at D\u2081 in the same ratio that D divides the rod CD/CP \u2014 for the rod\u2019s midpoint, D\u2081 is the midpoint of CM at (12.5, 46.0733500) \u2014 and read v_D = \u03C9\u00B7OD\u2081: OD\u2081 = 47.7389105 mm gives v_D = 20 \u00D7 0.0477389105 = 0.9547782 m s\u207B\u00B9, machine-equal to chapter 2\u2019s rod-midpoint velocity. For the ACCELERATION: run a line through D PARALLEL to the stroke line (horizontal here) until it meets the diagonal CN at D\u2082 = (21.8777892, 21.6506351), and read a_D = \u03C9\u00B2\u00B7OD\u2082: OD\u2082 = 30.7796631 mm gives a_D = 400 \u00D7 0.0307796631 = 12.3118652 m s\u207B\u00B2, machine-equal to seat 3.1\u2019s acceleration-image road. Figure 6 draws both feet on the configuration. The parallel-line rule is the folded version of the acceleration-image similarity: the same ratio law at one derivative higher, needing no separate diagram because CN already carries the rod\u2019s folded relative acceleration.' },
    { kind: 'figure', caption: 'Figure 6 \u2014 the image machinery on the machine: D\u2081 divides CM in the rod ratio (v_D = \u03C9\u00B7OD\u2081 = 0.9547782 m s\u207B\u00B9) and the line through D parallel to the stroke meets CN at D\u2082 (a_D = \u03C9\u00B2\u00B7OD\u2082 = 12.3118652 m s\u207B\u00B2).', svg: tomJF5() },
    { kind: 'heading', text: 'The Sign of the Stroke \u2014 Which Side of O Does N Sit On?' },
    { kind: 'para', text: 'One geometrical accident makes the folded construction a SIGN instrument, not just a magnitude instrument: the chord foot N lands on one side of O or the other depending on the pose, and the piston\u2019s accelerate-or-retard verdict rides that side. At \u03B8 = 60\u00B0 the chord crosses the stroke line at N = (18.7555784, 0) \u2014 on the far side of O from the piston, the inner-dead-centre side \u2014 and the piston is SPEEDING UP: a_P = +7.5022314 m s\u207B\u00B2 points in the direction the piston is already moving (toward O on this register\u2019s inward stroke). As the crank turns toward the top-speed pose the chord foot slides along the stroke line toward O, crosses it exactly at 76.7209779\u00B0 \u2014 the exact pose where a_P = 0 and the piston speed peaks \u2014 and lands on the other side beyond it, where the verdict flips to retarding: the acceleration now opposes the motion as the piston decelerates toward the outer dead centre. The practical shortcut that seats top speed where the crank stands perpendicular to the rod (77.0121239\u00B0 by the approximate law, 0.2911461\u00B0 late) is named for what it is: an assumption the exact chord corrects. The solution figure deck carries the three N-poses side by side for the exam-room read.' },
    { kind: 'para', text: 'The sliding of N along the stroke line is worth one more reading, because it turns the construction into a whole-stroke instrument rather than a single-pose snapshot. Across the working sweep the foot travels from the inner dead centre\u2019s side of O \u2014 where the piston\u2019s inward acceleration and its maximum reverse push live \u2014 through the exact crossing at 76.7209779\u00B0 where the verdict is silent, and out to the far side where the retarding verdict holds to the stroke\u2019s end. The distance of N from O prices the verdict\u2019s strength: every millimetre of NO is 400 s\u207B\u00B2 of piston acceleration, so the verdict\u2019s magnitude is read with the same ruler multiplication as its sign is read by its side. No second diagram, no re-derivation \u2014 the same two circles, redrawn at each pose, hand over both the magnitude and the direction of the piston\u2019s acceleration bill, and the exercise deck drills exactly this two-part read.' },
    { kind: 'heading', text: 'The Cousins \u2014 Ritterhaus and Bennett' },
    { kind: 'para', text: 'Klein\u2019s two circles are the memorable road, but the quadrilateral CQNO can be reached by straightedge alone through two older cousins worth naming. The Ritterhaus construction raises MK parallel to the stroke line through M, joins K back to the piston\u2019s line with KQ parallel to MO, and drops the perpendicular QN to the rod \u2014 the same four sides of the same quadrilateral emerging from four straight lines, no compass circles at all. The Bennett construction reaches the same figure through a right-angle-crank detour drawn on the crank circle. Both are algebra-free re-routings of the identical similarity argument, and both inherit the identical \u03C9\u00B2 read. They matter for one practical reason: a construction that survives being drawn three different ways \u2014 two circles, pure straightedge, right-angle detour \u2014 is not a drafting accident but a theorem about the slider-crank, and whichever road your drafting kit favours lands on the same N and Q.' },
    { kind: 'table', caption: 'The Klein ledger at \u03B8 = 60\u00B0: every folded length and its read through one ratio.', head: ['Folded length', 'Value (mm)', 'Multiplied by', 'Read', 'Machine-equal witness'], rows: [
      ['OM', '48.8454297', '\u03C9 = 20 rad s\u207B\u00B9', 'v_P 0.9769086 m s\u207B\u00B9', 'ch.1 analytic + ch.2 polygon'],
      ['CM', '25.607376', '\u03C9 = 20 rad s\u207B\u00B9', 'v_PC 0.5121475 m s\u207B\u00B9', 'ch.2 polygon road'],
      ['OC (seed)', '50', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a\u02B3_CO 20 m s\u207B\u00B2 EXACT', 'the definition of the seed'],
      ['CQ', '3.2786885', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a\u02B3_PC 1.3114754 m s\u207B\u00B2', 'seat 3.1 polygon radial'],
      ['QN', '43.6261734', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a\u1D57_PC 17.4504694 m s\u207B\u00B2', 'seat 3.1 polygon sweep'],
      ['NO', '18.7555784', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a_P 7.5022314 m s\u207B\u00B2', 'seat 3.1 polygon + exact law'],
      ['CN (diagonal)', '43.7492034', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a_PC 17.4996814 m s\u207B\u00B2', 'seat 3.1 polygon total'],
      ['OD\u2081', '47.7389105', '\u03C9 = 20 rad s\u207B\u00B9', 'v_D 0.9547782 m s\u207B\u00B9', 'ch.2 rod-midpoint velocity'],
      ['OD\u2082', '30.7796631', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a_D 12.3118652 m s\u207B\u00B2', 'seat 3.1 acceleration image'],
    ] },
    { kind: 'heading', text: 'What Klein Hands the Next Lesson' },
    { kind: 'para', text: 'The OM distance that fell out of the velocity fold is not just a velocity read \u2014 it is the arm with which the piston\u2019s effort levers the crank. The identity T = F_p\u00B7OM, where F_p is the net piston effort and T the crank torque, falls out of the power balance and makes the folded construction the bridge from kinematics to the force side of machine analysis. The next lesson takes that hand-off: D\u2019Alembert\u2019s principle prices the inertia forces the acceleration field demands, the piston\u2019s share rides the same OM arm into a turning-moment read, and the rod\u2019s share collapses to one offset force through the h = TI/FI construction. The chapter\u2019s arc completes there \u2014 the field measured (3.1), the term priced (3.2), the fold drawn (this lesson), the field spent (3.4).' },
    { kind: 'terms', items: [
      { term: 'Klein\u2019s construction', def: 'The folded graphical construction for the slider-crank that reads the velocity triangle OCM and the acceleration quadrilateral CQNO directly on the configuration drawing, through the similarity ratios \u03C9 and \u03C9\u00B2.' },
      { term: 'Velocity triangle OCM', def: 'The velocity polygon revolved ninety degrees and seated on the machine: OM \u27C2 the stroke line through O, PC produced to M, with v_P = \u03C9\u00B7OM and v_PC = \u03C9\u00B7CM.' },
      { term: 'Acceleration quadrilateral CQNO', def: 'The acceleration polygon folded onto the machine: CQ carries the rod\u2019s radial piece, QN the tangential, NO the piston\u2019s acceleration, each read as length \u00D7 \u03C9\u00B2.' },
      { term: 'Two-circle heart', def: 'The circle centred at C with radius CM and the circle with CP as diameter; their intersections K and L, joined and produced, seat N on the stroke line and Q on the rod.' },
      { term: 'Configuration-diagram method', def: 'Any graphical analysis that reads kinematic quantities off the true-scale machine drawing itself rather than off a separate vector diagram; Klein\u2019s construction is the slider-crank\u2019s member of the family.' },
      { term: 'Image feet D\u2081 and D\u2082', def: 'The folded image points for any rod point D: D\u2081 divides CM in the rod ratio (velocity), D\u2082 is where the line through D parallel to the stroke meets CN (acceleration).' },
      { term: 'Ritterhaus construction', def: 'The straightedge-only cousin of Klein\u2019s fold: MK \u2225 stroke through M, KQ \u2225 MO, QN \u27C2 PC \u2014 the same CQNO quadrilateral with no compass work.' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The velocity triangle is folded onto the configuration as triangle OCM. Which statement makes the fold legal?',
        options: [
          'The triangle\u2019s sides are parallel to the links before any rotation, so it can be seated directly',
          'The triangle is scaled up by the rod ratio n = l/r before being placed on the machine',
          'The fold works because the crank happens to stand at 60\u00B0 in the worked register',
          'M is defined as the rod\u2019s midpoint, so the triangle inherits the image ratio',
          'Each velocity is \u27C2 its own link, so rotating the triangle by 90\u00B0 makes every side \u2225 its link \u2014 the similarity ratio is exactly \u03C9',
        ], answer: 4,
        explain: 'The whole construction is a ninety-degree rotation of the velocity polygon: v_C, v_P and v_PC are each perpendicular to their own link, so after the quarter-turn each side lies along its link and the triangle seats on the machine with ratio \u03C9. Option 1 reverses the geometry; option 2 invents a rod scaling; option 3 ties a general theorem to one pose; option 4 confuses M with the image foot D\u2081.' },
      { q: 'In the acceleration fold, what are the two circles whose intersections seed the whole read?',
        options: [
          'The crank circle centred at O and the stroke-line circle through P',
          'The velocity-image circle of seat 3.1 and the circle through K and L centred at O',
          'Two circles both centred at C, with radii CM and CN',
          'The circle centred at C with radius CM, and the circle having CP as diameter',
          'The circle through O, C, P and the circle through K, L, N',
        ], answer: 3,
        explain: 'Klein\u2019s heart is the circle centred at the crank pin C with radius CM (the folded relative-velocity length) and the circle whose diameter is the rod CP itself. They cut at K and L, and the chord KL produced seats N on the stroke line and Q on the rod. Option 1 moves the action to the crank centre; option 2 double-centres on C; options 4 and 5 name circles the construction never draws.' },
      { q: 'On the register (\u03C9 = 20 rad s\u207B\u00B9), the chord foot N lands at NO = 18.7555784 mm. The piston\u2019s acceleration reads:',
        options: [
          '0.3751116 m s\u207B\u00B2 \u2014 multiplying by \u03C9 = 20 instead of \u03C9\u00B2',
          '7.5022314 m s\u207B\u00B2 \u2014 400 \u00D7 0.0187555784, the \u03C9\u00B2 read',
          '0.1407088 m s\u207B\u00B2 \u2014 squaring the length as well as the \u03C9',
          '0.0937779 m s\u207B\u00B2 \u2014 dividing the length by 200 mm',
          '18.7555784 m s\u207B\u00B2 \u2014 reading the length as already scaled',
        ], answer: 1,
        explain: 'The acceleration similarity ratio is \u03C9\u00B2 = 400 s\u207B\u00B2, so a_P = 400 \u00D7 0.0187555784 = 7.5022314 m s\u207B\u00B2, machine-equal to the polygon and exact-law roads. Option 1 uses the velocity ratio (it would answer a velocity question); option 3 squares the length on top of \u03C9\u00B2; option 4 divides by the rod length for no reason; option 5 skips the multiplication entirely.' },
      { q: 'At \u03B8 = 60\u00B0 the chord crosses the stroke line at N = (18.7555784, 0) with O at the origin and the piston out at x = 220.2562419. What verdict does the N-side read give?',
        options: [
          'The piston is speeding up \u2014 N sits on the inner-dead-centre side of O and a_P = +7.5022314 rides with the motion',
          'The piston is retarding \u2014 N on the IDC side always means deceleration',
          'The piston is at top speed \u2014 N near O means a_P is nearly zero here',
          'No verdict is possible without drawing the acceleration polygon as well',
          'The verdict depends on the crank\u2019s sense of rotation, which the construction ignores',
        ], answer: 0,
        explain: 'N at 18.7555784 mm sits between O and the inner dead centre, on the side of O AWAY from the piston, and that side carries the speeding-up verdict: a_P = 7.5022314 m s\u207B\u00B2 in the direction of the inward motion. Option 1 flips the sign law; option 2 misreads proximity as coincidence \u2014 the exact zero pose is 76.7209779\u00B0, not 60\u00B0; option 4 forgets the fold replaces the polygon; option 5 is false \u2014 the verdict rides N\u2019s side of O for either crank sense.' },
      { q: 'For a point D on the rod (not the midpoint), the folded image reads run:',
        options: [
          'Draw OD and double its length for v_D, halve it for a_D',
          'v_D = \u03C9\u00B7OD\u2081 with D\u2081 dividing CM in the ratio CD/CP, and a_D = \u03C9\u00B2\u00B7OD\u2082 where the line through D parallel to the stroke meets CN',
          'Both v_D and a_D come from one foot: D\u2082 on CN read at both \u03C9 and \u03C9\u00B2',
          'v_D needs the polygon and only a_D can be read on the machine',
          'v_D = \u03C9\u00B7OD\u2082 and a_D = \u03C9\u00B2\u00B7OD\u2081 \u2014 the two feet are interchangeable',
        ], answer: 1,
        explain: 'The velocity image divides the folded relative side CM at D\u2081 in the same ratio D divides the rod; the acceleration image runs a stroke-parallel line from D to CN, seating D\u2082. The reads are v_D = \u03C9\u00B7OD\u2081 and a_D = \u03C9\u00B2\u00B7OD\u2082. Option 1 invents length doubling; option 3 merges two distinct feet; option 4 surrenders the fold\u2019s whole point; option 5 swaps the feet \u2014 OD\u2081 (47.7389105 mm) gives the velocity 0.9547782 and OD\u2082 (30.7796631 mm) the acceleration 12.3118652, not the reverse.' },
    ] },
    { kind: 'exercises', title: 'Practice \u2014 reading the machine through the fold', sets: [
      { level: 'L1', questions: [
        { q: 'State the five moves of Klein\u2019s construction in order, and name the similarity ratio each stage of the read uses.',
          solution: [
            'Split the construction into its velocity half and its acceleration half before listing moves.',
            'Take move one: draw the configuration O, C, P true to scale \u2014 the fold reads a drawn machine, so the drawing itself is the first instrument.',
            'Now move two: raise OM perpendicular to the stroke line through O and produce PC to meet it at M; the velocity read runs at ratio \u03C9 (v_P = \u03C9\u00B7OM, v_PC = \u03C9\u00B7CM).',
            'Take moves three and four: draw the circle centred at C with radius CM, then the circle with CP as diameter; they cut at K and L.',
            'Now move five: produce the chord KL to meet the stroke line at N and the rod at Q; the acceleration read runs at ratio \u03C9\u00B2 (CQ, QN, NO, CN each multiplied by \u03C9\u00B2).',
            'Hence the one-line summary: one drawing, one perpendicular, two circles, one chord \u2014 \u03C9 for the velocity half, \u03C9\u00B2 for the acceleration half.',
          ], answer: '1 configuration to scale; 2 OM \u27C2 stroke, PC produced \u2192 M (ratio \u03C9); 3 circle C-CM; 4 circle PC-diameter \u2192 K, L; 5 chord KL produced \u2192 N, Q (ratio \u03C9\u00B2).' },
        { q: 'Name the three velocities the triangle OCM carries and write each as a length on the drawing times one constant.',
          solution: [
            'Split the triangle\u2019s three sides by the links they run along.',
            'Take the crank side: OC lies along the crank, so it carries v_C = \u03C9\u00B7OC \u2014 on the register, 20 \u00D7 0.050 = 1.0 m s\u207B\u00B9.',
            'Now the stroke side: OM lies along the (rotated) stroke direction, so it carries v_P = \u03C9\u00B7OM = 20 \u00D7 0.0488454297 = 0.9769086 m s\u207B\u00B9.',
            'Take the rod side: CM lies along the rod, so it carries v_PC = \u03C9\u00B7CM = 20 \u00D7 0.025607376 = 0.5121475 m s\u207B\u00B9.',
            'Hence the pattern: one constant \u03C9 = 20 rad s\u207B\u00B9 times a ruler length, three velocity reads with no polygon.',
          ], answer: 'v_C = \u03C9\u00B7OC = 1.0; v_P = \u03C9\u00B7OM = 0.9769086; v_PC = \u03C9\u00B7CM = 0.5121475 m s\u207B\u00B9.' },
        { q: 'Why does the construction need the rod PRODUCED beyond the crank pin to reach M, and what would go wrong if you stopped at P?',
          solution: [
            'Split the question into the geometry of the fold and the fate of the misdrawn foot.',
            'Take the geometry: the rotated velocity triangle\u2019s stroke side runs from O ALONG the stroke direction, and the rod side must close from C to that side\u2019s far end \u2014 the closure point is where the rod LINE (not just the segment) cuts the perpendicular.',
            'Now the check on the register: the perpendicular through O meets PC produced at M = (0, 48.8454297), which lies BEYOND C past the rod\u2019s far end from P \u2014 inside the segment PC the perpendicular is never met.',
            'Take the misdraw: stopping at P would read OM as zero and v_P as zero \u2014 an obviously wrong piston speed, the drawing\u2019s way of refusing the shortcut.',
            'Hence the discipline: the fold lives on the rod\u2019s full line, and producing it is part of the construction, not an optional flourish.',
          ], answer: 'The perpendicular through O cuts the rod\u2019s LINE beyond C (M = (0, 48.8454297)); stopping at P would force a false zero read.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the velocity half of the construction on the register and verify the piston speed against the chapter\u2019s two earlier roads.', figures: [{ caption: 'The five-move recipe strip: configuration, OM, the two circles, the chord \u2014 each move drawn in order.', svg: tomJS1() }], solution: [
          'Split the work into the drawing moves and the reads.',
          'Take the drawing: with O = (0, 0), C = (25, 43.3012702) and P = (220.2562419, 0) mm, the perpendicular through O is the y-axis; PC produced meets it at M = (0, 48.8454297).',
          'Now the piston read: OM = 48.8454297 mm, so v_P = \u03C9\u00B7OM = 20 \u00D7 0.0488454297 = 0.9769086 m s\u207B\u00B9.',
          'Take the rod read: CM = 25.607376 mm, so v_PC = 20 \u00D7 0.025607376 = 0.5121475 m s\u207B\u00B9.',
          'Check the witnesses: chapter 1\u2019s differentiated law and chapter 2\u2019s polygon both landed on 0.9769086, and the polygon\u2019s relative speed was 0.5121475 \u2014 three constructions, one answer.',
          'Hence the verification is complete: the fold reproduces the piston speed to seven decimals with no separate diagram.',
        ], answer: 'v_P = 0.9769086 m s\u207B\u00B9 and v_PC = 0.5121475 m s\u207B\u00B9 \u2014 machine-equal to the analytic and polygon roads.' },
        { q: 'Price the rod\u2019s two acceleration components from the folded quadrilateral and check their vector sum against the diagonal read.',
          solution: [
            'Split the read into the two sides and their sum.',
            'Take the radial side: CQ = 3.2786885 mm, so a\u02B3_PC = 400 \u00D7 0.0032786885 = 1.3114754 m s\u207B\u00B2 along the rod.',
            'Now the tangential side: QN = 43.6261734 mm, so a\u1D57_PC = 400 \u00D7 0.0436261734 = 17.4504694 m s\u207B\u00B2 perpendicular to the rod.',
            'Check the sum: the components are perpendicular, so a_PC = \u221A(1.3114754\u00B2 + 17.4504694\u00B2) = \u221A(1.7200 + 304.5189) = \u221A306.2389 \u2248 17.4997 m s\u207B\u00B2.',
            'Now the diagonal read: CN = 43.7492034 mm gives a_PC = 400 \u00D7 0.0437492034 = 17.4996814 m s\u207B\u00B2 \u2014 the same value at engine precision.',
            'Hence the quadrilateral is internally consistent: the two sides reconstruct the diagonal without a new measurement.',
          ], answer: 'a\u02B3_PC 1.3114754 + a\u1D57_PC 17.4504694 m s\u207B\u00B2 reconstruct the diagonal a_PC 17.4996814 m s\u207B\u00B2.' },
        { q: 'A model engine scales the register by one half (r 25 mm, l 100 mm) at the same \u03C9 = 20 rad s\u207B\u00B9. What are OM, CM, v_P and v_PC on the model?',
          solution: [
            'Split the scaling into the geometric lengths and the kinematic reads.',
            'Take the geometry: every configuration length scales by one half \u2014 the fold is similarity-true, so OM = 48.8454297/2 = 24.4227149 mm and CM = 25.607376/2 = 12.803688 mm.',
            'Now the velocity reads: the ratio \u03C9 is unchanged, so v_P = 20 \u00D7 0.0244227149 = 0.4884543 m s\u207B\u00B9 and v_PC = 20 \u00D7 0.012803688 = 0.2560738 m s\u207B\u00B9.',
            'Check the honest wording: halving the geometry at fixed \u03C9 halves every velocity \u2014 the reads scale linearly, nothing else moves.',
            'Hence the model\u2019s ledger: OM 24.4227149 mm, CM 12.803688 mm, v_P 0.4884543, v_PC 0.2560738 m s\u207B\u00B9.',
          ], answer: 'OM 24.4227149 mm, CM 12.803688 mm; v_P 0.4884543, v_PC 0.2560738 m s\u207B\u00B9.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The chord foot N slides along the stroke line as the crank turns. Read the verdict at \u03B8 = 60\u00B0, at the exact crossing pose, and just past it \u2014 and name the two poses that matter.', figures: [{ caption: 'The N-side sign deck: N on the IDC side speeds the piston up, N on O is the top-speed pose, N past O retards it.', svg: tomJS2() }], solution: [
          'Split the read by which side of O the foot N occupies.',
          'Take \u03B8 = 60\u00B0: N = (18.7555784, 0) sits on the inner-dead-centre side of O, so the piston speeds up \u2014 a_P = +7.5022314 m s\u207B\u00B2 along the inward motion.',
          'Now the crossing pose: N coincides with O exactly at 76.7209779\u00B0 \u2014 a_P = 0 there and the piston speed peaks.',
          'Take just past it: N lands on the far side and the verdict flips \u2014 the piston retards toward the outer dead centre.',
          'Check the approximate shortcut: seating the zero at crank-\u27C2-rod (77.0121239\u00B0) is 0.2911461\u00B0 late \u2014 usable in the shop, wrong at the decimal.',
          'Hence the two poses that matter: the exact crossing 76.7209779\u00B0 (the truth) and 77.0121239\u00B0 (the assumption\u2019s seat).',
        ], answer: 'Speeding up at 60\u00B0 (a_P +7.5022314); zero at exactly 76.7209779\u00B0; retarding past it \u2014 the \u27C2 assumption\u2019s 77.0121239\u00B0 is 0.2911461\u00B0 late.' },
        { q: 'Locate the velocity and acceleration of the rod\u2019s midpoint through the folded image feet and verify both against the chapter\u2019s earlier image roads.',
          solution: [
            'Split the work into the velocity foot and the acceleration foot.',
            'Take the velocity foot: D\u2081 divides CM in the ratio CD/CP = 0.5, so D\u2081 = (12.5, 46.0733500); OD\u2081 = 47.7389105 mm and v_D = \u03C9\u00B7OD\u2081 = 20 \u00D7 0.0477389105 = 0.9547782 m s\u207B\u00B9.',
            'Now the acceleration foot: the line through D = (122.6281210, 21.6506351) parallel to the stroke meets CN at D\u2082 = (21.8777892, 21.6506351); OD\u2082 = 30.7796631 mm.',
            'Take the acceleration read: a_D = \u03C9\u00B2\u00B7OD\u2082 = 400 \u00D7 0.0307796631 = 12.3118652 m s\u207B\u00B2.',
            'Check the witnesses: chapter 2\u2019s velocity image gave 0.9547782 and seat 3.1\u2019s acceleration image gave 12.3118652 \u2014 both machine-equal.',
            'Hence the folded image machinery is verified at both derivatives without a separate diagram.',
          ], answer: 'v_D = 0.9547782 m s\u207B\u00B9 (OD\u2081 47.7389105 mm); a_D = 12.3118652 m s\u207B\u00B2 (OD\u2082 30.7796631 mm) \u2014 both machine-equal to the image roads.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The diagonal read a_PC = 17.4996814 m s\u207B\u00B2 and the tangential read a\u1D57_PC = 17.4504694 m s\u207B\u00B2 differ by only 0.049212 m s\u207B\u00B2. Explain geometrically why the radial piece is so small at this pose, using the CQ length.',
          solution: [
            'Split the explanation into the side lengths and the pose geometry.',
            'Take the side that prices the radial piece: CQ = 3.2786885 mm against the rod\u2019s 200 mm \u2014 the folded radial arm is 1.64 percent of the rod.',
            'Now the pose geometry: the radial component a\u02B3_PC = v_PC\u00B2/l = 0.5121475\u00B2/0.2 = 1.3114754 m s\u207B\u00B2, small because the rod\u2019s RELATIVE velocity is small at \u03B8 = 60\u00B0 compared with the piston\u2019s 0.9769086.',
            'Check the consistency: 1.3114754 = 400 \u00D7 0.0032786885 \u2014 the tiny arm and the tiny component tell the same story at two derivatives.',
            'Hence the diagonal sits almost entirely along the tangential direction: 17.4996814 versus 17.4504694, the radial contributing just the 0.0492120 difference.',
          ], answer: 'CQ is only 3.2786885 mm of the rod\u2019s 200 (v_PC\u00B2/l = 1.3114754 m s\u207B\u00B2 is small at this pose), so the diagonal is nearly all tangential \u2014 the 0.0492120 gap.' },
        { q: 'A precision question: using the three-roads witness, argue why the Klein NO read (17.4504694) and the polygon sweep (17.4504693) differ in the seventh decimal, and which value each road owns.',
          solution: [
            'Split the question into the two roads\u2019 arithmetic and the honesty of the gap.',
            'Take the Klein road: NO = 18.7555784 mm printed at eight decimals \u00D7 400 = 17.4504694 m s\u207B\u00B2 \u2014 the value the chord\u2019s rounding carries.',
            'Now the polygon road: the sweep closed at 17.4504693 from the polygon\u2019s own printed lengths \u2014 a different rounding chain, one seventh-decimal off.',
            'Check the exact law: the double-precision engine seats the tangential at 17.4504693 (the polygon\u2019s value), and the chord\u2019s 17.4504694 is its honest print-rounding shadow.',
            'Hence neither road is wrong: each owns its own rounding, the gap is 1 in the seventh decimal, and the witness\u2019s power is that it survives the gap.',
          ], answer: 'The chord\u2019s printed length rounds to NO 18.7555784 (read 17.4504694); the polygon closes at 17.4504693 \u2014 a seventh-decimal rounding shadow, both honest.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A colleague claims the folded construction must be redrawn for every pose because \u201Cthe circles move\u201D. Argue for or against, using the construction\u2019s similarity structure and the register\u2019s three-road witness.',
          solution: [
            'Split the claim into what changes with pose and what the similarity structure fixes.',
            'Take what changes: C, P, M, K, L, N, Q all move with \u03B8 \u2014 the DRAWING is per-pose, and so are the reads; the colleague is right about the drafting.',
            'Now what the structure fixes: the ratios \u03C9 and \u03C9\u00B2 never move, the recipe never changes, and the quadrilateral\u2019s side-for-side mapping onto the polygon holds at every pose \u2014 the METHOD is pose-free even though the DRAWING is not.',
            'Check the witness: at \u03B8 = 60\u00B0 the fold landed machine-equal on 0.9769086 and 7.5022314 against two independent roads; the similarity argument is what guarantees the same agreement at any \u03B8.',
            'Hence the verdict: redraw per pose (the colleague\u2019s point), but the construction\u2019s authority is the standing similarity \u2014 no per-pose re-derivation is ever needed.',
          ], answer: 'The drawing is per-pose but the method is not: \u03C9 and \u03C9\u00B2 and the side-for-side mapping hold at every \u03B8, which is exactly what the three-road witness certifies at the worked pose.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design read: a compressor runs the same n = 4 slider-crank geometry at \u03C9 = 30 rad s\u207B\u00B9. Without redrawing anything, predict OM, NO, v_P and a_P at the equivalent \u03B8 = 60\u00B0 pose, and state which reads are safe to scale and why.',
          solution: [
            'Split the design read into the geometric lengths and the two ratio families.',
            'Take the geometry: with r and l unchanged (n = 4), the configuration at \u03B8 = 60\u00B0 is IDENTICAL \u2014 OM = 48.8454297 mm and NO = 18.7555784 mm carry over unchanged.',
            'Now the velocity family: v_P = \u03C9\u00B7OM = 30 \u00D7 0.0488454297 = 1.4653629 m s\u207B\u00B9 \u2014 linear in \u03C9, safe to scale from the register\u2019s 0.9769086 by 30/20.',
            'Take the acceleration family: a_P = \u03C9\u00B2\u00B7NO = 900 \u00D7 0.0187555784 = 16.8800206 m s\u207B\u00B2 \u2014 quadratic in \u03C9, scaled from 7.5022314 by (30/20)\u00B2 = 2.25.',
            'Check the ratio: 7.5022314 \u00D7 2.25 = 16.8800207 \u2014 machine-consistent at the print\u2019s seventh decimal.',
            'Hence the design read: lengths unchanged, v_P 1.4653629 m s\u207B\u00B9 (linear), a_P 16.8800206 m s\u207B\u00B2 (quadratic) \u2014 and the unscaled length reads are the ones that stay legal.',
          ], answer: 'OM 48.8454297 mm and NO 18.7555784 mm unchanged; v_P = 1.4653629 m s\u207B\u00B9 (\u00D71.5); a_P = 16.8800206 m s\u207B\u00B2 (\u00D72.25) \u2014 lengths safe, velocities linear, accelerations quadratic in \u03C9.' },
      ] },
    ] },
  ],
}

export default lessonTom303
