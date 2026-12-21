import type { Block, Lesson } from '../../../src/data/library/types'

// seat 7.2 (som702), ENG RUN 29, every number rides
// pin_check_sm7.py 138 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch07-ground (Beer 7e ch.7 secs 7.10-7.12 read live; concepts only),
// helper family somW (c702, f702), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somW — palette c702, font f702 (seat 7.2 only)
// ------------------------------------------------------------------
const c702 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f702 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somWSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somWTxt = (x: number, y: number, s: string, size = 13, color = c702.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f702}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somWLine = (x1: number, y1: number, x2: number, y2: number, color = c702.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somWRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somWCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somWDot = (x: number, y: number, color = c702.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somWPoly = (pts: [number, number][], color = c702.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somWArrow = (x1: number, y1: number, x2: number, y2: number, color = c702.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somWLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges light disc with dark digit r >= 11, pills width-computed generous
const somWBadge = (cx: number, cy: number, label: string): string =>
  somWCirc(cx, cy, 11, c702.panel, c702.ink, 1.5) + somWTxt(cx, cy + 3.5, label, 10, c702.ink, 'middle', '700')
const somWPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c702.panel}" stroke="${c702.ink}" stroke-width="1.5"/>` + somWTxt(cx, y + size + 4, s, size, c702.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somWF1..somWF6
// ------------------------------------------------------------------
const somWF1 = (): string => {
  const g: string[] = []
  // left: original dashed square + deformed element (exaggerated × 5000)
  g.push(somWTxt(160, 22, 'THE ELEMENT, DEFORMED (exaggerated × 5000)', 12, c702.ink))
  g.push(somWPoly([[60, 220], [180, 220], [180, 100], [60, 100], [60, 220]], c702.mid, 1.6, 'none', '5 4'))
  g.push(somWPoly([[60, 220], [189, 220], [191.46, 97.3], [62.46, 97.3], [60, 220]], c702.teal, 2.6))
  g.push(somWArrow(60, 238, 189, 238, c702.teal, 2.2), somWTxt(60, 258, 'eps_x = +15.0 micro — the x fibre stretches', 10.5, c702.teal, 'start', '700'))
  g.push(somWArrow(207, 220, 207, 97, c702.amber, 2.2), somWTxt(214, 160, 'eps_y = −4.5 micro', 10.5, c702.amber, 'start', '700'))
  g.push(somWTxt(214, 178, 'the y fibre contracts', 10.5, c702.amber, 'start'))
  g.push(somWLine(60, 220, 100, 220, c702.orange, 2.2), somWLine(60, 220, 60, 180, c702.orange, 2.2))
  g.push(`<path d="M 92 220 A 32 32 0 0 0 60 188" fill="none" stroke="${c702.orange}" stroke-width="1.6"/>`)
  g.push(somWTxt(60, 278, 'gamma_xy = +4.095 micro-rad: the angle closes', 10.5, c702.orange, 'start', '700'))
  g.push(somWTxt(150, 304, 'one metre of x surface becomes 1.0000150 m', 10.5, c702.mid))
  g.push(somWTxt(150, 322, '15 microstrain = 15 mm of change per kilometre', 10.5, c702.mid))
  // right: where the numbers come from
  g.push(somWTxt(490, 22, 'WHERE THE THREE NUMBERS COME FROM', 12, c702.ink))
  g.push(somWRect(360, 40, 300, 84, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(378, 62, 'eps_x = sigma_x / E', 11.5, c702.ink, 'start', '700'))
  g.push(somWTxt(378, 84, '= 3.0 / 200000 = 15.0 microstrain', 11, c702.teal, 'start'))
  g.push(somWTxt(378, 108, 'Hooke one-dimensional: stress over modulus', 10.5, c702.mid, 'start'))
  g.push(somWRect(360, 132, 300, 84, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(378, 154, 'eps_y = −nu·sigma_x / E', 11.5, c702.ink, 'start', '700'))
  g.push(somWTxt(378, 176, '= −0.30 × 15.0 = −4.5 microstrain', 11, c702.amber, 'start'))
  g.push(somWTxt(378, 200, 'Poisson: stretching x squeezes y', 10.5, c702.mid, 'start'))
  g.push(somWRect(360, 224, 300, 84, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(378, 246, 'gamma_xy = tau_xy / G', 11.5, c702.ink, 'start', '700'))
  g.push(somWTxt(378, 268, '= 0.315 / 76923.0769 = 4.095 micro-rad EXACT', 11, c702.orange, 'start'))
  g.push(somWTxt(378, 292, 'G = E / (2(1+nu)) — the carried register', 10.5, c702.mid, 'start'))
  g.push(somWPill(490, 332, 'same point as seat 7.1 — strain language now', 11.5))
  return somWSvg(680, 344, 'The WS5 beam point in strain language: a square element drawn exaggerated 5000 times with the x fibre stretching 15.0 microstrain, the y fibre contracting 4.5 microstrain and the right angle closing by gamma 4.095 micro-rad, beside three source boxes deriving each number from sigma_x over E, minus nu times sigma_x over E, and tau_xy over G.', g)
}

const somWF2 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 22, 'THE SUBSTITUTION DICTIONARY — ONE GRAMMAR, TWO ALPHABETS', 12, c702.ink))
  // left box: stress world
  g.push(somWRect(40, 44, 250, 216, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(165, 68, 'STRESS WORLD (seat 7.1)', 12, c702.ink, 'middle', '700'))
  const sw: [string, string][] = [
    ['sigma_x = 3.0 MPa', c702.ink], ['sigma_y = 0', c702.ink], ['tau_xy = 0.315 MPa', c702.orange],
    ['centre sigma_avg = 1.5 MPa', c702.tealInk], ['radius R = 1.5327182 MPa', c702.tealInk],
    ['axes: sigma vs tau', c702.mid], ['theta_p = 5.9298896 deg', c702.amber],
  ]
  sw.forEach(([s, col], i) => g.push(somWTxt(58, 92 + i * 23, s, 11, col, 'start')))
  // right box: strain world
  g.push(somWRect(390, 44, 250, 216, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(515, 68, 'STRAIN WORLD (seat 7.2)', 12, c702.ink, 'middle', '700'))
  const ew: [string, string][] = [
    ['eps_x = 15.0 micro', c702.ink], ['eps_y = −4.5 micro', c702.ink], ['gamma_xy / 2 = 2.0475 micro', c702.orange],
    ['centre eps_avg = 5.25 micro', c702.tealInk], ['radius R_eps = 9.9626681 micro', c702.tealInk],
    ['axes: eps vs gamma/2', c702.mid], ['theta_p = 5.9298896 deg', c702.amber],
  ]
  ew.forEach(([s, col], i) => g.push(somWTxt(408, 92 + i * 23, s, 11, col, 'start')))
  // the three mapping arrows
  g.push(somWArrow(294, 92, 386, 92, c702.ink, 2.2), somWTxt(340, 84, 'sigma to eps', 10, c702.ink, 'middle', '700'))
  g.push(somWArrow(386, 138, 294, 138, c702.orange, 2.2), somWTxt(340, 128, 'tau to gamma/2', 10, c702.orange, 'middle', '700'))
  g.push(somWTxt(340, 152, 'HALVED', 10, c702.red, 'middle', '700'))
  g.push(somWArrow(294, 222, 386, 222, c702.amber, 2.2), somWTxt(340, 214, 'theta_p unchanged', 9.5, c702.amber, 'middle', '700'))
  g.push(somWPill(340, 292, 'substitute sigma by eps, tau by gamma/2 — every stress formula becomes a strain formula', 11.5))
  return somWSvg(680, 316, 'The substitution dictionary as a two-column map: the stress world listing sigma_x 3.0 MPa, sigma_y 0, tau_xy 0.315 MPa, centre 1.5 MPa and radius 1.5327182 MPa against the strain world listing eps_x 15.0 micro, eps_y minus 4.5 micro, gamma_xy over 2 = 2.0475 micro, centre 5.25 micro and radius 9.9626681 micro, with arrows mapping sigma to eps, tau to the halved gamma over 2, and theta_p unchanged at 5.9298896 degrees.', g)
}

const somWF3 = (): string => {
  const g: string[] = []
  // scale 14 px per micro-unit; centre C (241.5,165); R 139.48 px
  const cx = 241.5, cy = 165
  g.push(somWLine(60, cy, 400, cy, c702.ink, 1.6))                       // eps axis
  g.push(somWLine(cx, 30, cx, 306, c702.ink, 1.6))                        // gamma/2 axis
  g.push(somWCirc(cx, cy, 139.48, 'none', c702.teal, 2.8))
  g.push(somWLine(378, 193.7, 105, 136.3, c702.amber, 2.2))               // diameter X–Y
  g.push(somWLine(cx, 304.5, cx, 25.5, c702.tealInk, 1.8, '6 4'))         // vertical diameter (gamma_max/2)
  g.push(`<path d="M 295.3 176.3 A 55 55 0 0 0 296.5 165" fill="none" stroke="${c702.red}" stroke-width="1.8"/>`)
  g.push(somWDot(378, 193.7, c702.amber), somWDot(105, 136.3, c702.amber))
  g.push(somWDot(380.97, cy, c702.teal, 5), somWDot(104.02, cy, c702.teal, 5))
  g.push(somWDot(cx, 25.5, c702.tealInk), somWDot(cx, 304.5, c702.tealInk))
  g.push(somWDot(cx, cy, c702.ink, 3.5))
  g.push(somWTxt(378, 212, 'X (15.0, −2.0475)', 10.5, c702.amber, 'middle', '700'))
  g.push(somWTxt(105, 120, 'Y (−4.5, +2.0475)', 10.5, c702.amber, 'middle', '700'))
  g.push(somWTxt(388, 152, 'A', 10.5, c702.teal, 'start', '700'))
  g.push(somWTxt(98, 152, 'B', 10.5, c702.teal, 'end', '700'))
  g.push(somWTxt(cx, 18, 'D: gamma/2 = +R_eps = 9.9626681', 10.5, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(cx, 322, 'E: gamma/2 = −9.9626681', 10.5, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(236, 153, 'C (5.25, 0)', 10.5, c702.ink, 'end', '700'))
  g.push(somWTxt(282, 192, '2 theta_p', 10, c702.red, 'middle', '700'))
  // tick reads on the eps axis
  g.push(somWTxt(168, 180, '0', 10, c702.mid))
  // legend column
  const leg: [string, string][] = [
    ['MOHR\u2019S CIRCLE FOR STRAIN — to scale', c702.ink],
    ['horizontal axis: eps (microstrain)', c702.mid],
    ['vertical axis: gamma/2 (micro-rad)', c702.mid],
    ['centre C: eps_avg = 5.25 micro', c702.tealInk],
    ['R_eps = 9.9626681 micro', c702.tealInk],
    ['eps_1 = 15.2126681, eps_2 = −4.7126681', c702.teal],
    ['gamma_max = 2R_eps = 19.9253363', c702.orange],
    ['2 theta_p = 11.8597791 deg (arc X to A)', c702.red],
    ['ordinate plots gamma/2 — the halving', c702.orange],
  ]
  leg.forEach(([s, col], i) => g.push(somWTxt(432, 56 + i * 24, s, 11, col, 'start', i === 0 ? '700' : '600')))
  g.push(somWPill(540, 306, 'to scale — ordinate halved, honest circle', 11))
  return somWSvg(680, 344, 'Mohr\u2019s circle for plane strain drawn to scale: horizontal eps axis and halved gamma over 2 ordinate, centre C at 5.25 micro, radius 9.9626681 micro, X plotted at 15.0 minus 2.0475 and Y at minus 4.5 plus 2.0475, principal reads eps_1 15.2126681 and eps_2 minus 4.7126681 at A and B, the 2 theta_p arc of 11.8597791 degrees, and the vertical diameter reading gamma_max 19.9253363 micro-rad.', g)
}

const somWF4 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 20, 'THE DIRECTION COINCIDENCE — TWO CIRCLES, ONE ANGLE', 12, c702.ink))
  // top deck: stress circle (34 px per MPa)
  const c1x = 200, c1y = 108, s1 = 34
  g.push(somWTxt(340, 44, 'STRESS CIRCLE (MPa) — seat 7.1', 11.5, c702.ink, 'middle', '700'))
  g.push(somWLine(60, c1y, 360, c1y, c702.ink, 1.4))
  g.push(somWCirc(c1x, c1y, 1.5327182 * s1, 'none', c702.ink, 2.6))
  g.push(somWLine(c1x + 1.5 * s1, c1y + 0.315 * s1, c1x - 1.5 * s1, c1y - 0.315 * s1, c702.amber, 1.8))
  g.push(`<path d="M ${c1x + 50 * Math.cos(0.2069895)} ${c1y + 50 * Math.sin(0.2069895)} A 50 50 0 0 0 ${c1x + 50} ${c1y}" fill="none" stroke="${c702.red}" stroke-width="1.6"/>`)
  g.push(somWDot(c1x + 1.5327182 * s1, c1y, c702.teal, 4.5), somWDot(c1x - 1.5327182 * s1, c1y, c702.teal, 4.5))
  g.push(somWDot(c1x + 1.5 * s1, c1y + 0.315 * s1, c702.amber), somWDot(c1x - 1.5 * s1, c1y - 0.315 * s1, c702.amber))
  g.push(somWTxt(c1x + 1.5327182 * s1 + 8, c1y + 4, 'sigma_1 = 3.0327182', 10.5, c702.teal, 'start', '700'))
  g.push(somWTxt(c1x - 1.5327182 * s1 - 8, c1y + 4, 'sigma_2 = −0.0327182', 10.5, c702.teal, 'end', '700'))
  g.push(somWTxt(c1x + 1.5 * s1, c1y + 0.315 * s1 + 16, 'X (3.0, −0.315)', 10, c702.amber, 'middle', '700'))
  g.push(somWTxt(c1x - 1.5 * s1, c1y - 0.315 * s1 - 8, 'Y (0, +0.315)', 10, c702.amber, 'middle', '700'))
  g.push(somWTxt(c1x + 66, c1y + 26, '2 theta_p', 10, c702.red, 'start', '700'))
  // middle band: the shared angle
  g.push(somWPill(340, 186, 'theta_p = 5.9298896 deg — THE SAME ANGLE, both alphabets', 11.5))
  g.push(somWTxt(560, 208, 'tan 2 theta_p = 0.21', 11, c702.red, 'middle', '700'))
  g.push(somWTxt(560, 190, 'both roads, one direction', 10, c702.mid, 'middle'))
  // bottom deck: strain circle (8 px per micro)
  const c2x = 480, c2y = 274, s2 = 8
  g.push(somWTxt(340, 224, 'STRAIN CIRCLE (micro) — seat 7.2', 11.5, c702.ink, 'middle', '700'))
  g.push(somWLine(300, c2y, 660, c2y, c702.ink, 1.4))
  g.push(somWCirc(c2x, c2y, 9.9626681 * s2, 'none', c702.teal, 2.6))
  g.push(somWLine(c2x + 9.75 * s2, c2y + 2.0475 * s2, c2x - 9.75 * s2, c2y - 2.0475 * s2, c702.amber, 1.8))
  g.push(`<path d="M ${c2x + 60 * Math.cos(0.2069895)} ${c2y + 60 * Math.sin(0.2069895)} A 60 60 0 0 0 ${c2x + 60} ${c2y}" fill="none" stroke="${c702.red}" stroke-width="1.6"/>`)
  g.push(somWDot(c2x + 9.9626681 * s2, c2y, c702.teal, 4.5), somWDot(c2x - 9.9626681 * s2, c2y, c702.teal, 4.5))
  g.push(somWDot(c2x + 9.75 * s2, c2y + 2.0475 * s2, c702.amber), somWDot(c2x - 9.75 * s2, c2y - 2.0475 * s2, c702.amber))
  g.push(somWTxt(c2x + 9.9626681 * s2 + 8, c2y + 4, 'eps_1 = 15.2126681', 10.5, c702.teal, 'start', '700'))
  g.push(somWTxt(c2x - 9.9626681 * s2 - 8, c2y + 4, 'eps_2 = −4.7126681', 10.5, c702.teal, 'end', '700'))
  g.push(somWTxt(c2x + 9.75 * s2, c2y + 2.0475 * s2 + 16, 'X (15.0, −2.0475)', 10, c702.amber, 'middle', '700'))
  g.push(somWTxt(c2x - 9.75 * s2, c2y - 2.0475 * s2 - 8, 'Y (−4.5, +2.0475)', 10, c702.amber, 'middle', '700'))
  // left margin note
  g.push(somWRect(30, 232, 200, 92, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(130, 254, 'WHY THEY SHARE IT', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(130, 274, 'gamma_xy = tau_xy / G', 10.5, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(130, 292, 'gamma_xy = 0 WHEREVER tau_xy = 0', 10, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(130, 310, 'Hooke welds the two alphabets', 10, c702.mid, 'middle'))
  return somWSvg(680, 356, 'The direction coincidence as two stacked circles: the seat 7.1 stress circle with centre 1.5 MPa, radius 1.5327182 MPa, principal reads 3.0327182 and minus 0.0327182 MPa, above the seat 7.2 strain circle with centre 5.25 micro, radius 9.9626681 micro, principal reads 15.2126681 and minus 4.7126681 micro, both circles carrying the identical 2 theta_p arc because tan 2 theta_p equals 0.21 in both alphabets and gamma_xy vanishes wherever tau_xy does.', g)
}

const somWF5 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 22, 'THE HOOKE LOOP — STRAINS HAND YOU THE STRESSES', 12, c702.ink))
  // left: the strain circle (6 px per micro)
  const c1x = 150, c1y = 148, s1 = 6
  g.push(somWLine(40, c1y, 262, c1y, c702.ink, 1.4))
  g.push(somWCirc(c1x, c1y, 9.9626681 * s1, 'none', c702.teal, 2.6))
  g.push(somWDot(c1x + 9.9626681 * s1, c1y, c702.teal, 4.5), somWDot(c1x - 9.9626681 * s1, c1y, c702.teal, 4.5))
  g.push(somWTxt(c1x, 62, 'eps circle (micro)', 11, c702.teal, 'middle', '700'))
  g.push(somWTxt(c1x + 9.9626681 * s1 + 6, c1y + 18, 'eps_1 15.2126681', 10, c702.teal, 'start', '700'))
  g.push(somWTxt(110, 216, 'eps_2 −4.7126681', 10, c702.teal, 'middle', '700'))
  g.push(somWTxt(c1x, c1y - 9.9626681 * s1 - 8, 'R_eps 9.9626681', 10, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(c1x, 238, 'eps_avg 5.25', 10, c702.tealInk, 'middle', '700'))
  // middle: the Hooke arrows
  g.push(somWArrow(286, 130, 452, 130, c702.orange, 2.6))
  g.push(somWTxt(369, 112, 'E = 200 GPa, nu = 0.30', 10.5, c702.orange, 'middle', '700'))
  g.push(somWTxt(369, 144, 'divide by (1 − nu²)', 10.5, c702.orange, 'middle', '700'))
  g.push(somWArrow(452, 186, 286, 186, c702.green, 2.2))
  g.push(somWTxt(369, 204, 'inverse road: measured eps straight to sigma', 10, c702.green, 'middle', '700'))
  g.push(somWTxt(369, 220, 'sigma_x = E(eps_x + nu·eps_y)/(1 − nu²)', 10, c702.mid, 'middle'))
  // right: the stress circle (26 px per MPa)
  const c2x = 520, c2y = 148, s2 = 26
  g.push(somWLine(400, c2y, 662, c2y, c702.ink, 1.4))
  g.push(somWCirc(c2x, c2y, 1.5327182 * s2, 'none', c702.ink, 2.6))
  g.push(somWDot(c2x + 1.5327182 * s2, c2y, c702.teal, 4.5), somWDot(c2x - 1.5327182 * s2, c2y, c702.teal, 4.5))
  g.push(somWTxt(c2x, 62, 'sigma circle (MPa) — seat 7.1', 11, c702.ink, 'middle', '700'))
  g.push(somWTxt(c2x + 1.5327182 * s2 + 6, c2y + 18, 'sigma_1 3.0327182', 10, c702.teal, 'start', '700'))
  g.push(somWTxt(c2x - 1.5327182 * s2 - 6, c2y + 18, 'sigma_2 −0.0327182', 10, c702.teal, 'end', '700'))
  g.push(somWTxt(c2x, c2y - 1.5327182 * s2 - 8, 'R 1.5327182', 10, c702.tealInk, 'middle', '700'))
  g.push(somWTxt(c2x, c2y + 1.5327182 * s2 + 18, 'centre 1.5', 10, c702.tealInk, 'middle', '700'))
  // bottom mapping stamps
  g.push(somWTxt(340, 262, 'centre maps: E·eps_avg/(1 − nu) = 1.5 MPa — radius maps: E·R_eps/(1 + nu) = 1.5327182 MPa', 10.5, c702.amber, 'middle', '700'))
  g.push(somWPill(340, 296, 'same numbers, two alphabets — the chapter\u2019s hinge', 11.5))
  return somWSvg(680, 320, 'The Hooke loop: the strain circle on the left stamped eps_1 15.2126681 and eps_2 minus 4.7126681 micro passes through the arrow labelled E 200 GPa and nu 0.30 with division by 1 minus nu squared into the stress circle on the right stamped sigma_1 3.0327182 and sigma_2 minus 0.0327182 MPa, with the reverse inverse-Hooke arrow beneath and the centre and radius mapping lines E·eps_avg over 1 minus nu equal to 1.5 MPa and E·R_eps over 1 plus nu equal to 1.5327182 MPa.', g)
}

const somWF6 = (): string => {
  const g: string[] = []
  g.push(somWTxt(340, 22, 'ONE GAUGE AT 30 DEG — ONE NUMBER', 12, c702.ink))
  // left: the element with the 30 deg gauge line
  g.push(somWRect(60, 110, 130, 130, c702.white, c702.ink, 2))
  g.push(somWLine(60, 240, 190, 165, c702.orange, 3))
  g.push(`<path d="M 112 240 A 52 52 0 0 0 105.01 214" fill="none" stroke="${c702.red}" stroke-width="1.8"/>`)
  g.push(somWTxt(126, 232, '30 deg', 11, c702.red, 'start', '700'))
  g.push(somWTxt(125, 96, 'the gauge line, 30 deg off the x axis', 10.5, c702.mid))
  g.push(somWBadge(96, 138, '?'))
  g.push(somWRect(36, 262, 200, 44, c702.panel, c702.ink, 1.5, 8))
  g.push(somWTxt(136, 280, 'THE READING', 10, c702.mid, 'middle', '700'))
  g.push(somWTxt(136, 298, 'eps(30) = 11.898187 micro', 11.5, c702.orange, 'middle', '700'))
  // right: both roads
  g.push(somWRect(280, 44, 376, 118, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(298, 66, 'ROAD 1 — the circle read', 11, c702.ink, 'start', '700'))
  g.push(somWTxt(298, 88, 'eps(30) = eps_avg + R_eps·cos(2 theta_p − 60 deg)', 10.5, c702.tealInk, 'start'))
  g.push(somWTxt(298, 108, '= 5.25 + 9.9626681 × cos(−48.1402209 deg)', 10.5, c702.tealInk, 'start'))
  g.push(somWTxt(298, 128, '= 5.25 + 6.6481870 = 11.898187 micro', 10.5, c702.teal, 'start', '700'))
  g.push(somWRect(280, 172, 376, 96, c702.white, c702.ink, 1.6, 8))
  g.push(somWTxt(298, 194, 'ROAD 2 — the substitution equation', 11, c702.ink, 'start', '700'))
  g.push(somWTxt(298, 216, 'eps_x\u2019(30) = 5.25 + 9.75 cos 60 + 2.0475 sin 60', 10.5, c702.tealInk, 'start'))
  g.push(somWTxt(298, 238, '= 11.8981870 micro — agreement better than 1e-15', 10.5, c702.teal, 'start', '700'))
  g.push(somWPill(468, 298, 'three gauges make a rosette (seat 7.3)', 11.5))
  return somWSvg(680, 320, 'The gauge-at-30 witness: a square element with a gauge line inclined 30 degrees from the x axis carrying the reading eps at 30 degrees of 11.898187 microstrain, beside two agreeing roads — the circle read eps_avg plus R_eps times cosine of 2 theta_p minus 60 degrees equal to 11.898187, and the substitution equation 5.25 plus 9.75 cosine 60 plus 2.0475 sine 60 equal to 11.8981870, with the rosette foreshadow pill.', g)
}

// ------------------------------------------------------------------
// two solution figures somWSol1, somWSol2
// ------------------------------------------------------------------
const somWSol1 = (): string => {
  const g: string[] = []
  // strain circle, scale 8 px per micro, centre (150,118)
  const cx = 150, cy = 118
  g.push(somWLine(40, cy, 268, cy, c702.ink, 1.4))
  g.push(somWCirc(cx, cy, 79.7, 'none', c702.teal, 2.6))
  g.push(somWLine(cx + 78, cy + 16.38, cx - 78, cy - 16.38, c702.amber, 1.6))
  const ladder: [number, number, string][] = [
    [225.74, 93.19, '15 deg'], [203.19, 58.64, '30 deg'], [166.38, 40.0, '45 deg'],
  ]
  for (const [x, y, s] of ladder) { g.push(somWDot(x, y, c702.orange, 4.5)); g.push(somWTxt(x + 8, y - 6, s, 10, c702.orange, 'start', '700')) }
  g.push(somWDot(228, 134.38, c702.amber), somWTxt(228, 150, 'X', 10, c702.amber, 'middle', '700'))
  g.push(somWDot(72, 101.62, c702.amber), somWTxt(72, 92, 'Y', 10, c702.amber, 'middle', '700'))
  g.push(somWDot(cx + 79.7, cy, c702.teal, 4.5), somWDot(cx - 79.7, cy, c702.teal, 4.5))
  g.push(somWTxt(cx + 79.7, cy + 16, 'A', 10, c702.teal, 'middle', '700'), somWTxt(cx - 79.7, cy + 16, 'B', 10, c702.teal, 'middle', '700'))
  g.push(somWDot(cx, cy, c702.ink, 3), somWTxt(150, 212, 'C (5.25, 0), R_eps 9.9626681', 10, c702.ink, 'middle', '700'))
  const list: [string, string][] = [
    ['THE LADDER, CIRCLE-READ', c702.ink],
    ['15 deg: eps 14.7174977', c702.orange],
    ['30 deg: eps 11.8981870', c702.orange],
    ['45 deg: eps 7.2975000', c702.orange],
    ['g/2: −3.1018130 / −7.4199977 / −9.75', c702.tealInk],
    ['sum eps_x\u2019 + eps_y\u2019 = 10.5 at EVERY angle', c702.teal],
  ]
  list.forEach(([s, col], i) => g.push(somWTxt(296, 66 + i * 24, s, 10.5, col, 'start', i === 0 ? '700' : '600')))
  return somWSvg(560, 218, 'Solution diagram: the WS5 strain circle with centre 5.25 micro and radius 9.9626681 micro carrying the ladder points X-prime at 15, 30 and 45 degrees reading eps 14.7174977, 11.8981870 and 7.2975 with halved shears minus 3.1018130, minus 7.4199977 and minus 9.75, and the invariant sum 10.5 micro at every angle.', g)
}

const somWSol2 = (): string => {
  const g: string[] = []
  g.push(somWRect(30, 54, 168, 92, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(114, 76, 'MEASURED (micro)', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(114, 98, 'eps_1 = 15.2126681', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(114, 118, 'eps_2 = −4.7126681', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(114, 138, 'the strain circle\u2019s A and B', 9.5, c702.mid, 'middle'))
  g.push(somWArrow(202, 100, 240, 100, c702.orange, 2.4))
  g.push(somWTxt(221, 88, 'HOOKE', 10, c702.orange, 'middle', '700'))
  g.push(somWTxt(221, 118, '(1 − nu²)', 9.5, c702.mid, 'middle'))
  g.push(somWRect(244, 54, 168, 92, c702.white, c702.ink, 1.8, 8))
  g.push(somWTxt(328, 76, 'LOOP OUTPUT (MPa)', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(328, 98, 'sigma_1 = 3.0327182', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(328, 118, 'sigma_2 = −0.0327182', 10.5, c702.teal, 'middle', '700'))
  g.push(somWTxt(328, 138, 'seat 7.1\u2019s circle, reproduced', 9.5, c702.mid, 'middle'))
  g.push(somWArrow(416, 100, 454, 100, c702.amber, 2.4))
  g.push(somWTxt(435, 88, 'VS', 10, c702.amber, 'middle', '700'))
  g.push(somWTxt(435, 118, 'sigma_y 250', 9.5, c702.mid, 'middle'))
  g.push(somWRect(458, 54, 92, 92, c702.panel, c702.ink, 1.8, 8))
  g.push(somWTxt(504, 76, 'VERDICT', 10.5, c702.ink, 'middle', '700'))
  g.push(somWTxt(504, 98, '246.9672818', 10.5, c702.orange, 'middle', '700'))
  g.push(somWTxt(504, 118, 'MPa margin', 9.5, c702.mid, 'middle'))
  g.push(somWPill(280, 182, 'the strain road and the stress road land on the same margin', 11))
  return somWSvg(560, 204, 'Solution diagram of the Hooke loop for the margin exercise: the measured principal strains 15.2126681 and minus 4.7126681 microstrain pass through Hooke with division by 1 minus nu squared into the principal stresses 3.0327182 and minus 0.0327182 MPa, and against the 250 MPa yield strength the margin reads 246.9672818 MPa.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonSom702: Lesson = {
  id: 'som-mohrs-circle-plane-strain',
  number: '7.2',
  title: 'Mohr\u2019s Circle for Plane Strain',
  concepts: ['plane strain', 'strain transformation', 'Mohr\u2019s circle for strain', 'the gamma/2 convention', 'principal strains', 'maximum in-plane shear strain', 'the Hooke loop', 'direction coincidence'],
  objectives: [
    'Transform plane strain by the substitution dictionary: sigma becomes eps, tau becomes gamma/2',
    'Construct Mohr\u2019s circle for strain to scale and read eps_1, eps_2 and gamma_max = 2R_eps',
    'Prove the direction coincidence: principal strain and principal stress axes are the same axes',
    'Close the Hooke loop: principal strains hand you the principal stresses without a stress circle',
  ],
  prerequisites: ['som-mohrs-circle-plane-stress'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'The Same Point, a Second Alphabet' },
    { kind: 'para', text: 'Seat 7.1 took one physical point and taught it to speak stress: the carried specimen at x = 1 m, a point 40 mm below the neutral axis of the WS2 rectangle, where the bending stress reads sigma_x = 3.0 MPa and the shear stress tau_xy = 0.315 MPa, and where those two numbers spun a Mohr\u2019s circle of centre 1.5 MPa, radius 1.5327182 MPa, principal stresses 3.0327182 and −0.0327182 MPa, and principal direction theta_p = 5.9298896 deg. This lesson visits the same point, stands at the same station, and teaches it a second language. Nothing physical has changed — same beam, same load, same material — but the alphabet does: instead of asking what forces act on inclined planes, we ask how the material DEFORMS near that point. The three numbers that describe the deformation are the normal strains eps_x and eps_y and the shearing strain gamma_xy, and the astonishing fact this lesson earns is that they obey the entire seat 7.1 grammar, equation for equation and circle for circle, with one small disciplined substitution.' },
    { kind: 'para', text: 'Why bother with a second alphabet at all? Because measurement and design speak different dialects. Strain gauges measure DEFORMATION — a bonded grid of fine wire reports how much a surface stretches, never what stress it carries — so every experimental road into a stress state runs through strain first. Design codes, on the other hand, compare stresses against yield strengths. The engineer\u2019s daily work is translation between the two, and the translation instrument is Hooke\u2019s law. This lesson builds the strain alphabet to full fluency — transformation equations, principal strains, Mohr\u2019s circle for strain — and then closes the loop Hooke opens: the principal strains, once found, HAND you the principal stresses with two multiplications and one division. The chapter\u2019s hinge is exactly that sentence, and seat 7.3\u2019s rosettes will swing on it.' },
    { kind: 'figure', caption: 'Figure F1 — The WS5 beam point in strain language: the deforming element (exaggerated) with eps_x = +15.0, eps_y = −4.5, gamma_xy = +4.095 micro, and where each number comes from', svg: somWF1() },
    { kind: 'para', text: 'Figure F1 shows the element in both of its bodies. The dashed square is the element before deformation; the solid outline is the same element after the state has acted on it, and the caption\u2019s exaggeration factor of 5000 is doing honest work — at true scale the deformation would be thinner than the ink. Three things happen at once: the horizontal fibre stretches by 15.0 microstrain (a metre of surface becomes 1.0000150 m), the vertical fibre contracts by 4.5 microstrain (Poisson\u2019s revenge for the x stretch), and the right angle between the fibres closes by gamma_xy = 4.095 micro-rad. The panel on the right derives each number from the seat 7.1 stress state: eps_x = sigma_x/E = 3.0/200000, eps_y = −nu·sigma_x/E with nu = 0.30, and gamma_xy = tau_xy/G — where the carried shear modulus G = 76923.0769 MPa makes the third division land on EXACTLY 4.095 micro-rad, no rounding, a small gift from the chapter register.' },
    { kind: 'example', title: 'Worked example — WS5: the beam point in strain language, and its circle\u2019s vital statistics', steps: [
      'The state: eps_x = 15.0 microstrain, eps_y = −4.5 microstrain, gamma_xy = 4.095 micro-rad — the seat 7.1 stress state (3.0, 0, 0.315 MPa) translated by Hooke.',
      'Centre: eps_avg = (eps_x + eps_y)/2 = (15.0 − 4.5)/2 = 5.25 micro — the strain twin of the stress circle\u2019s centre.',
      'Radius: R_eps = sqrt(((eps_x − eps_y)/2)² + (gamma_xy/2)²) = sqrt(9.75² + 2.0475²) = 9.9626681 micro — note the HALVED gamma inside the root.',
      'Principal strains: eps_1 = 5.25 + 9.9626681 = 15.2126681 micro and eps_2 = 5.25 − 9.9626681 = −4.7126681 micro.',
      'Maximum in-plane shear strain: gamma_max = 2R_eps = 19.9253363 micro-rad — the circle\u2019s vertical extent read as a diameter.',
      'Direction: tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 4.095/19.5 = 0.21, so 2 theta_p = 11.8597791 deg and theta_p = 5.9298896 deg — the SAME angle seat 7.1 found for the stresses.',
    ], answer: 'eps_avg = 5.25 micro, R_eps = 9.9626681 micro, eps_1 = 15.2126681 micro, eps_2 = −4.7126681 micro, gamma_max = 19.9253363 micro-rad, theta_p = 5.9298896 deg — the strain circle\u2019s complete register, every value engine-pinned.' },
    { kind: 'para', text: 'Two features of that register deserve a pause before any machinery arrives. First, the angle: seat 7.1\u2019s stress circle and this lesson\u2019s strain circle name the SAME principal direction, 5.9298896 deg, to all seven decimals — not a lucky accident but a structural fact this lesson will prove from Hooke\u2019s law. Second, the numbers themselves: 15.2126681 and −4.7126681 are strains, not stresses, yet they will reproduce seat 7.1\u2019s stresses 3.0327182 and −0.0327182 MPa exactly when Hooke closes the loop in the fifth section. Same numbers, two alphabets — the sentence this whole lesson exists to write large.' },

    { kind: 'heading', text: 'The Substitution Dictionary: gamma/2 Rides Where tau Sat' },
    { kind: 'para', text: 'Seat 7.1 earned the stress-transformation equations: for axes rotated by theta out of x and y, the normal stresses recombine as sigma_x\u2019 = (sigma_x + sigma_y)/2 + (sigma_x − sigma_y)/2·cos 2theta + tau_xy·sin 2theta, the companion sigma_y\u2019 follows by rotating through a further 90 deg, and the shear tau_x\u2019y\u2019 = −(sigma_x − sigma_y)/2·sin 2theta + tau_xy·cos 2theta. The strain-transformation equations are not new mathematics to be memorised beside the old — they ARE the old mathematics, wearing strain\u2019s clothes. The dictionary has exactly two entries and one warning label. Entry one: every normal stress sigma becomes the corresponding normal strain eps. Entry two: every shearing STRESS tau becomes HALF the corresponding shearing strain, gamma/2 — never gamma itself. Figure F2 draws the dictionary as a map between the two worlds.' },
    { kind: 'figure', caption: 'Figure F2 — The substitution dictionary: sigma becomes eps, tau becomes gamma/2 (halved — the one asymmetry), theta_p maps unchanged', svg: somWF2() },
    { kind: 'para', text: 'Read the map slowly, because the halving is where every error of this lesson lives. The normal entries translate one-for-one: sigma_x 3.0 MPa corresponds to eps_x 15.0 micro, sigma_y 0 to eps_y −4.5 micro. The shear entry does not: tau_xy 0.315 MPa corresponds to gamma_xy/2 = 2.0475 micro, NOT to 4.095. Why the half? Because gamma_xy is an ANGLE — twice the tilt that the circle\u2019s shear ordinate tracks. The stress circle plots tau itself; the strain circle plots gamma/2 so that the transformed equations keep the same trigonometric skeleton. Substitute tau by gamma and the cos 2theta term would arrive with a factor of 2 too large and the circle would not close; substitute tau by gamma/2 and every equation lands form-identical. The bottom line of the dictionary: theta_p maps unchanged — the principal directions are the same in both alphabets, which is the coincidence Figure F4 will stage.' },
    { kind: 'derivation', title: 'The Strain Transformation Set, Earned by Substitution', statement: 'Substituting sigma by eps and tau by gamma/2 in the seat 7.1 stress-transformation equations yields the strain-transformation equations for eps_x\u2019, eps_y\u2019 and gamma_x\u2019y\u2019/2 — form-identical, with the invariance eps_x\u2019 + eps_y\u2019 = eps_x + eps_y riding along.', steps: [
      { label: 'Start from the stress template', formula: '\\sigma_{x\u2019} = \\tfrac{\\sigma_x+\\sigma_y}{2} + \\tfrac{\\sigma_x-\\sigma_y}{2}\\cos 2\\theta + \\tau_{xy}\\sin 2\\theta', explanation: 'This is seat 7.1\u2019s first transformation equation, quoted verbatim from the stress lesson. The plan is not to re-derive it from force equilibria on inclined planes — that work is done — but to translate it term by term through the dictionary and watch the strain set fall out.' },
      { label: 'Apply the dictionary entries', formula: '\\sigma \\to \\varepsilon, \\qquad \\tau \\to \\frac{\\gamma}{2}', explanation: 'Every normal stress is replaced by the corresponding normal strain, and every shearing stress by HALF the corresponding shearing strain. In the template the terms (sigma_x + sigma_y)/2, (sigma_x − sigma_y)/2 and tau_xy·sin 2theta become (eps_x + eps_y)/2, (eps_x − eps_y)/2 and (gamma_xy/2)·sin 2theta respectively — the half rides inside the sine term exactly where tau sat.' },
      { label: 'The first strain equation', formula: '\\varepsilon_{x\u2019} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta', explanation: 'The translated template IS the strain-transformation equation for the normal strain on axes rotated by theta. Check it against the trivial cases: at theta = 0 it reads eps_x\u2019 = eps_x (nothing rotated, nothing changed), and at theta = 90 deg the cosine flips sign and it reads eps_y — both honest.' },
      { label: 'Rotate a quarter turn for the companion', formula: '\\varepsilon_{y\u2019} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} - \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta - \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta', explanation: 'The y\u2019 axis is the x\u2019 axis rotated a further 90 deg, so 2theta advances by 180 deg and both cosine and sine flip sign — the same move the stress set made. Adding the two members shows the cosine and sine terms cancel: eps_x\u2019 + eps_y\u2019 = eps_x + eps_y, the strain twin of the stress invariance. For the WS5 state the sum is 15.0 + (−4.5) = 10.5 micro at EVERY angle — the trace survives translation.' },
      { label: 'The shear equation, already halved', formula: '\\frac{\\gamma_{x\u2019}y\u2019}{2} = -\\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\sin 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\cos 2\\theta', explanation: 'Translating tau_x\u2019y\u2019 through the dictionary produces gamma_x\u2019y\u2019/2 directly — the shear equation is neatest written with the half already in place, which is precisely the form Mohr\u2019s circle wants. Translating the stress equation\u2019s two terms: the −(sigma_x − sigma_y)/2·sin 2theta becomes −(eps_x − eps_y)/2·sin 2theta, and tau_xy·cos 2theta becomes (gamma_xy/2)·cos 2theta. The set is complete: three equations, one dictionary, no new mechanics.' },
    ], result: 'eps_x\u2019 + eps_y\u2019 = eps_x + eps_y (the invariant), with gamma/2 riding where tau sat — the entire seat 7.1 grammar transfers to strain at the price of one halving.' },
    { kind: 'formula', name: 'Strain transformation (plane strain)', latex: '\\varepsilon_{x\\prime} = \\tfrac{\\varepsilon_x+\\varepsilon_y}{2} + \\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\cos 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\sin 2\\theta, \\qquad \\tfrac{\\gamma_{x\\prime y\\prime}}{2} = -\\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\sin 2\\theta + \\tfrac{\\gamma_{xy}}{2}\\cos 2\\theta', note: 'earned by the substitution sigma becomes eps, tau becomes gamma/2; eps_y\u2019 follows with both trig terms flipped; on the WS5 state at 30 deg it reads eps_x\u2019 = 11.8981870 micro and gamma_x\u2019y\u2019/2 = −7.4199977 micro-rad.' },
    { kind: 'table', caption: 'The substitution dictionary, entry by entry — how each seat 7.1 object translates into strain language', head: ['Stress world (seat 7.1)', 'Strain world (seat 7.2)', 'The WS5 state, translated', 'Notes'], rows: [
      ['sigma_x', 'eps_x', '3.0 MPa becomes 15.0 micro', 'one-for-one via Hooke'],
      ['sigma_y', 'eps_y', '0 becomes −4.5 micro', 'one-for-one, Poisson carries the sign'],
      ['tau_xy', 'gamma_xy/2', '0.315 MPa becomes 2.0475 micro', 'HALVED — the one asymmetry'],
      ['sigma_avg = (sigma_x+sigma_y)/2', 'eps_avg = (eps_x+eps_y)/2', '1.5 MPa becomes 5.25 micro', 'the circle\u2019s centre, each alphabet'],
      ['R = sqrt(((sigma_x−sigma_y)/2)² + tau_xy²)', 'R_eps = sqrt(((eps_x−eps_y)/2)² + (gamma_xy/2)²)', '1.5327182 MPa becomes 9.9626681 micro', 'same skeleton, halved ordinate inside'],
      ['sigma_1, sigma_2', 'eps_1, eps_2', '3.0327182 / −0.0327182 become 15.2126681 / −4.7126681', 'the principal pair, values differ, DIRECTIONS shared'],
      ['tau_max (in-plane) = R', 'gamma_max/2 (in-plane) = R_eps', '1.5327182 MPa becomes 9.9626681 micro', 'gamma_max = 2R_eps = 19.9253363 micro-rad'],
      ['theta_p, theta_s', 'theta_p, theta_s', '5.9298896 / 50.9298896 deg — identical', 'the direction coincidence, proved below'],
    ] },
    { kind: 'heading', text: 'Building the Strain Circle' },
    { kind: 'para', text: 'The construction is Beer\u2019s plotting rule carried across the dictionary. Given the strain components, plot a point X of abscissa eps_x and ordinate MINUS gamma_xy/2 — for our state X sits at (15.0, −2.0475) — and a point Y of abscissa eps_y and ordinate PLUS gamma_xy/2, at (−4.5, +2.0475). The diameter XY defines the circle: its centre sits at eps_avg = 5.25 micro on the eps axis, and its radius R_eps = 9.9626681 micro follows from the right triangle the half-difference and the halved shear make. Note what the ordinate is: gamma/2, the halved shear — the circle plots the shear STRAIN at half size so that the trigonometry of the stress circle transfers unchanged. Figure F3 draws the construction to scale, 14 pixels per microstrain, nothing exaggerated.' },
    { kind: 'figure', caption: 'Figure F3 — Mohr\u2019s circle for strain constructed honestly to scale: centre 5.25 micro, R_eps 9.9626681 micro, X at (15.0, −2.0475), Y at (−4.5, +2.0475), the principal reads on the eps axis, the 2 theta_p arc, gamma_max = 2R_eps = 19.9253363 as the vertical diameter', svg: somWF3() },
    { kind: 'para', text: 'Figure F3 rewards a slow read, because every geometric feature is a numbered claim. The circle crosses the eps axis at exactly two places, and those crossings ARE the principal strains: eps_1 = 15.2126681 micro where the circle reaches its rightmost point A, and eps_2 = −4.7126681 micro at its leftmost point B — shearing strain is zero on principal planes, which is what the crossings mean. The arc from X to A subtends the angle 2 theta_p = 11.8597791 deg, and half of it — theta_p = 5.9298896 deg — is the physical rotation that carries the x axis onto the first principal direction. The vertical diameter, from D at gamma/2 = +9.9626681 down to E at −9.9626681, has length 2R_eps = 19.9253363 micro-rad: that diameter IS the maximum in-plane shear strain, read at the top of the circle rather than computed. And the two plotted points X and Y sit at HALF the shear — 2.0475, not 4.095 — the dictionary\u2019s warning label drawn in coordinates.' },
    { kind: 'example', title: 'Worked example — the circle walk to 30 deg, both roads in one motion', steps: [
      'The question: the element rotates by theta = 30 deg; what normal and shear strains do the new axes carry?',
      'Circle road: start at X (15.0, −2.0475) and rotate the diameter by DOUBLE the physical angle, 2 theta = 60 deg, counterclockwise on the circle — the double-angle rule the stress circle taught.',
      'The rotated point X\u2019 lands at plotted angle 60 − 11.8597791 = 48.1402209 deg above the eps axis, at abscissa eps_avg + R_eps·cos(48.1402209 deg) = 5.25 + 6.6481870 = 11.8981870 micro.',
      'Its plotted ordinate is R_eps·sin(48.1402209 deg) = 7.4199977 micro, and the plotted ordinate is MINUS gamma_x\u2019y\u2019/2 — so gamma_x\u2019y\u2019/2 = −7.4199977 and gamma_x\u2019y\u2019 = −14.8399954 micro-rad.',
      'Equation road: eps_x\u2019 = 5.25 + 9.75·cos 60 + 2.0475·sin 60 = 11.8981870 micro and gamma_x\u2019y\u2019/2 = −9.75·sin 60 + 2.0475·cos 60 = −7.4199977 micro — identical to seven decimals.',
      'The companion: eps_y\u2019 = 5.25 − 4.875 − 1.7731870 = −1.3981870 micro, and the invariance holds: 11.8981870 + (−1.3981870) = 10.5 = eps_x + eps_y.',
    ], answer: 'At theta = 30 deg: eps_x\u2019 = 11.8981870 micro, eps_y\u2019 = −1.3981870 micro, gamma_x\u2019y\u2019 = −14.8399954 micro-rad — circle road and equation road agree to the last digit, and the sum stays 10.5 micro.' },
    { kind: 'callout', tone: 'warn', title: 'The double-radius trap', text: 'Two halvings guard this lesson, and students drop one or both. Trap one: plotting gamma_xy itself as the ordinate instead of gamma_xy/2 — the circle then reads a radius of 10.5750426 instead of 9.9626681 micro and every principal strain comes out wrong. Trap two: reading gamma_max off the circle as R_eps (9.9626681) instead of the DIAMETER 2R_eps (19.9253363 micro-rad) — the radius is gamma_max/2 precisely because the ordinate was halved; the two halves cancel only when you double back. The discipline: the ordinate is gamma/2 on the way IN, and gamma_max = 2R_eps on the way OUT. Quoting gamma_max = 9.9626683 or thereabouts is the classic exam-wrecker — it is the halving showing up unforgiven at the answer line.' },
    { kind: 'para', text: 'With the construction trusted, the three-angle ladder prices the whole sweep. Three rotations — 15, 30 and 45 deg — are enough to watch every quantity move, and each row below was computed BOTH roads (substitution equations and circle-point read) and verified against the engine pins at seven decimals. The table is this lesson\u2019s answer to seat 7.1\u2019s transformation ladder: same angles, same discipline, strain\u2019s numbers.' },
    { kind: 'table', caption: 'The three-angle ladder in strain language — computed from the WS5 state by BOTH roads, identical at 7 decimals; the invariant sum 10.5 micro holds at every angle', head: ['theta (deg)', 'eps_x\u2019 (micro)', 'eps_y\u2019 (micro)', 'gamma_x\u2019y\u2019/2 (micro-rad)', 'gamma_x\u2019y\u2019 (micro-rad)', 'eps_x\u2019 + eps_y\u2019 (micro)'], rows: [
      ['15', '14.7174977', '−4.2174977', '−3.1018130', '−6.2036260', '10.5'],
      ['30', '11.8981870', '−1.3981870', '−7.4199977', '−14.8399954', '10.5'],
      ['45', '7.2975000', '3.2025000', '−9.7500000', '−19.5000000', '10.5'],
      ['theta_p = 5.9298896', '15.2126681', '−4.7126681', '0', '0', '10.5'],
      ['theta_s = 50.9298896', '5.2500000', '5.2500000', '−9.9626681', '−19.9253363', '10.5'],
    ] },
    { kind: 'formula', name: 'Principal strains and gamma_max', latex: '\\varepsilon_{1,2} = \\varepsilon_{\\text{avg}} \\pm R_\\varepsilon, \\qquad R_\\varepsilon = \\sqrt{\\left(\\tfrac{\\varepsilon_x-\\varepsilon_y}{2}\\right)^2 + \\left(\\tfrac{\\gamma_{xy}}{2}\\right)^2}, \\qquad \\gamma_{\\max} = 2R_\\varepsilon', note: 'the strain circle\u2019s reads: 5.25 ± 9.9626681 gives eps_1 = 15.2126681 and eps_2 = −4.7126681 micro, gamma_max = 19.9253363 micro-rad, tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 0.21.' },
    { kind: 'para', text: 'Read the ladder\u2019s shape, not just its cells. The normal strain eps_x\u2019 descends monotonically — 15.0 at rest, 14.7174977 at 15 deg, 11.8981870 at 30 deg, 7.2975000 at 45 deg — trading magnitude for angle while eps_y\u2019 climbs the same amounts, their sum frozen at 10.5 micro: the invariant is not a formula to recite but a visible cancellation. The halved shear sweeps from −2.0475 (the rest ordinate) down through −3.1018130 and −7.4199977 to −9.75 at 45 deg, closing on the radius itself; the full shear gamma_x\u2019y\u2019 at 45 deg reads −19.5 micro-rad, tempting one to call it the maximum — but the last two rows correct that: the true maximum −19.9253363 waits at theta_s = 50.9298896 deg, and 45 deg only reaches 19.5 because the state\u2019s own gamma_xy = 4.095 inflates the true radius under the root — gamma_max = sqrt(19.5² + 4.095²) = 19.9253363, beyond the 45-deg plane\u2019s reach. On the principal rows the shear reads exactly zero — the definition of a principal direction, drawn as a cell.' },

    { kind: 'heading', text: 'One Angle, Two Circles: the Direction Coincidence' },
    { kind: 'para', text: 'Here is the numerical coincidence that opens this lesson\u2019s deepest door. Seat 7.1\u2019s stress circle found its principal direction from tan 2 theta_p = 2·tau_xy/(sigma_x − sigma_y) = 0.63/3.0 = 0.21. This lesson\u2019s strain circle found its principal direction from tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 4.095/19.5 = 0.21. The SAME number 0.21, hence the same 2 theta_p = 11.8597791 deg, hence the same theta_p = 5.9298896 deg. Two independent alphabets, two independent circles, one direction. Is it luck? It cannot be — the same agreement would appear for every state and every isotropic elastic material — so it must be structure, and the structure is Hooke\u2019s law.' },
    { kind: 'figure', caption: 'Figure F4 — The direction coincidence: the stress circle and the strain circle stacked, each carrying the identical 2 theta_p = 11.8597791 deg arc — one direction, 5.9298896 deg, shared', svg: somWF4() },
    { kind: 'para', text: 'Figure F4 stacks the two circles so the shared angle is visible as geometry, not just arithmetic: the red 2-theta_p arc leans at the same inclination off the horizontal on both decks, and the pill between them stamps the shared value. The reason is a two-line proof. Hooke\u2019s law for shear says gamma_xy = tau_xy/G for every pair of rectangular axes — so gamma_xy vanishes on exactly those axes where tau_xy does. A principal direction of STRESS is an axis of zero shear stress; on that same axis the shear STRAIN is therefore zero too, and zero shear strain is the defining property of a principal STRAIN direction. The two definitions land on the same axes, always. Translated into tangents: eps_x − eps_y = (1 + nu)(sigma_x − sigma_y)/E and gamma_xy = tau_xy/G with G = E/(2(1 + nu)) combine to gamma_xy/(eps_x − eps_y) = 2·tau_xy/(sigma_x − sigma_y), the two tangents equal identically — 0.21 equals 0.21 not because these numbers are friendly but because (1 + nu)/G·E cancels itself.' },
    { kind: 'example', title: 'Worked example — the coincidence proved on the WS5 numbers', steps: [
      'Strain road: tan 2 theta_p = gamma_xy/(eps_x − eps_y) = 4.095/19.5 = 0.21 exactly, so 2 theta_p = 11.8597791 deg and theta_p = 5.9298896 deg.',
      'Stress road: tan 2 theta_p = 2·tau_xy/(sigma_x − sigma_y) = 2 × 0.315/3.0 = 0.63/3.0 = 0.21 exactly — the same tangent digit for digit.',
      'The algebra behind it: gamma_xy/(eps_x − eps_y) = (tau_xy/G)/((1 + nu)(sigma_x − sigma_y)/E) = 2·tau_xy/(sigma_x − sigma_y) once G = E/(2(1 + nu)) is substituted — the E\u2019s and (1 + nu)\u2019s cancel identically.',
      'The shear axes agree too: theta_s = theta_p + 45 = 50.9298896 deg in BOTH alphabets, and on those planes the normal reads sit at the centre of each circle — sigma\u2019 = 1.5 MPa and eps\u2019 = 5.25 micro, twin centring moves.',
      'Consequence: a strain rosette bonded to a surface finds principal strain directions; for an isotropic elastic material those ARE the principal stress directions — one measurement answers two alphabets\u2019 questions.',
    ], answer: 'tan 2 theta_p = 0.21 on both roads; theta_p = 5.9298896 deg and theta_s = 50.9298896 deg coincide — the principal stress and strain directions are the same axes, proved from Hooke and G = E/(2(1 + nu)).' },
    { kind: 'para', text: 'The coincidence is worth naming because it carries the chapter\u2019s experimental program. A gauge cannot feel stress; it feels strain. Yet the direction a rosette reports — the theta_p of the strain circle — is simultaneously the theta_p of the stress circle, so the measurement answers the design question\u2019s geometry directly. Only the VALUES then need translation, and that translation is the next section\u2019s Hooke loop. Keep the division of labour clear: geometry comes free from the coincidence; magnitudes cost one pass through E and nu. Every experimental stress analysis in engineering practice runs exactly this two-stage pipeline.' },

    { kind: 'heading', text: 'The Hooke Loop: Strains Hand You the Stresses' },
    { kind: 'para', text: 'Now the loop closes, and it closes on principal strains — which is why the coincidence mattered. On the principal axes the shear vanishes in both alphabets, so each principal direction carries a one-dimensional Hooke law, contaminated only by Poisson\u2019s coupling to its partner: sigma_1 = E(eps_1 + nu·eps_2)/(1 − nu²) and sigma_2 = E(eps_2 + nu·eps_1)/(1 − nu²). The (1 − nu²) in the denominator is the plane-stress bookkeeping for the lateral contraction the free surface allows; the nu·eps partner terms are the mutual interference of the two principal stretches. Feed the pair the strain circle\u2019s crossings and watch seat 7.1 reappear.' },
    { kind: 'figure', caption: 'Figure F5 — The Hooke loop: the eps circle (eps_1 15.2126681, eps_2 −4.7126681 micro) passes through E, nu and (1 − nu²) into the sigma circle (sigma_1 3.0327182, sigma_2 −0.0327182 MPa) — seat 7.1\u2019s circle reproduced exactly', svg: somWF5() },
    { kind: 'example', title: 'Worked example — WS6: the loop closes on seat 7.1\u2019s exact numbers', steps: [
      'Inputs, from the strain circle\u2019s crossings: eps_1 = 15.2126681 micro = 15.2126681e-6 and eps_2 = −4.7126681 micro = −4.7126681e-6.',
      'First member: sigma_1 = E(eps_1 + nu·eps_2)/(1 − nu²) = 200000 × (15.2126681 − 0.3 × 4.7126681)e-6/0.91 = 200000 × 13.7988677e-6/0.91.',
      'The arithmetic lands: sigma_1 = 3.0327182 MPa — digit for digit seat 7.1\u2019s major principal stress, engine-pinned on both sides of the loop.',
      'Second member: sigma_2 = E(eps_2 + nu·eps_1)/(1 − nu²) = 200000 × (−4.7126681 + 4.5638004)e-6/0.91 = −0.0327182 MPa — again seat 7.1\u2019s value exactly.',
      'The radius rides along too: tau_max = (sigma_1 − sigma_2)/2 = E·R_eps/(1 + nu) = 200000 × 9.9626681e-6/1.3 = 1.5327182 MPa — seat 7.1\u2019s circle radius, recovered from strain\u2019s.',
      'The centre as well: sigma_avg = E·eps_avg/(1 − nu) = 200000 × 5.25e-6/0.7 = 1.5 MPa — the whole stress circle is the strain circle after scaling centre by E/(1 − nu) and radius by E/(1 + nu).',
    ], answer: 'sigma_1 = 3.0327182 MPa and sigma_2 = −0.0327182 MPa — the strain circle reproduces seat 7.1\u2019s stress circle EXACTLY: same numbers, two alphabets, the chapter\u2019s hinge.' },
    { kind: 'formula', name: 'The Hooke loop (plane stress)', latex: '\\sigma_1 = \\dfrac{E(\\varepsilon_1 + \\nu\\,\\varepsilon_2)}{1-\\nu^2}, \\qquad \\sigma_2 = \\dfrac{E(\\varepsilon_2 + \\nu\\,\\varepsilon_1)}{1-\\nu^2}', note: 'principal strains in, principal stresses out: on the WS5 state it reads 3.0327182 and −0.0327182 MPa, reproducing seat 7.1 exactly; tau_max = E·R_eps/(1 + nu) = 1.5327182 MPa rides along.' },
    { kind: 'para', text: 'The loop has a second entrance, and practicing engineers use it more often than the first. Given a MEASURED strain state in some arbitrary axes — eps_x, eps_y, gamma_xy straight off the gauges — you need not find principal strains first at all. The inverse Hooke law translates in place: sigma_x = E(eps_x + nu·eps_y)/(1 − nu²), sigma_y = E(eps_y + nu·eps_x)/(1 − nu²), and tau_xy = G·gamma_xy. On the WS5 numbers it lands instantly: sigma_x = 200000 × (15.0 − 1.35)e-6/0.91 = 3.0 MPa, sigma_y = 200000 × (−4.5 + 4.5)e-6/0.91 = 0, and tau_xy = 76923.0769 × 4.095e-6 = 0.315 MPa — the seat 7.1 state recovered without any circle being drawn in either alphabet. The two roads — principalise then loop, or translate in place — are algebraically the same pipeline run in different orders; choose by what the question asks. If it asks for DIRECTIONS, draw the strain circle first and let the coincidence name the angles. If it asks only for the stress COMPONENTS, the inverse law is three lines.' },

    { kind: 'heading', text: 'One Gauge, One Number — and the Honest Limits' },
    { kind: 'para', text: 'Before the limits, the atom. Everything this lesson built — the dictionary, the circle, the coincidence, the loop — compresses into a single sentence: one gauge at one angle reads one number, and both roads agree on it. Bond a single gauge at 30 deg to the WS5 surface and it reports the normal strain in that direction, eps(30) = eps_avg + R_eps·cos(2 theta_p − 60 deg) = 5.25 + 9.9626681 × cos(−48.1402209 deg) = 11.898187 microstrain. The substitution equation road computes the same reading as 5.25 + 9.75·cos 60 + 2.0475·sin 60 = 11.8981870 micro, and the two roads agree to better than 1e-15 — machine precision, one number. Figure F6 stages the element, the gauge line and both roads.' },
    { kind: 'figure', caption: 'Figure F6 — The gauge-at-30 witness: one gauge line at 30 deg on the WS5 element reads 11.898187 micro, both roads agreeing to 1e-15 — the rosette\u2019s atom', svg: somWF6() },
    { kind: 'example', title: 'Worked example — WS9: the single gauge at 30 deg', steps: [
      'Setup: the WS5 state (eps_x 15.0, eps_y −4.5, gamma_xy 4.095 micro) and one gauge bonded at theta = 30 deg; the gauge feels only the NORMAL strain along its grid direction.',
      'Circle road: eps(30) = eps_avg + R_eps·cos(2 theta_p − 2 theta) = 5.25 + 9.9626681 × cos(11.8597791 − 60) = 5.25 + 9.9626681 × cos(−48.1402209 deg).',
      'The cosine evaluates to 6.6481870 of radius: eps(30) = 5.25 + 6.6481870 = 11.898187 microstrain — the engine-pinned WS9 value.',
      'Equation road: eps_x\u2019(30) = 5.25 + 9.75 cos 60 + 2.0475 sin 60 = 5.25 + 4.875 + 1.7731870 = 11.8981870 micro — identical.',
      'Agreement: the two roads differ by less than 1e-15 in double precision — one number, no rounding seam, exactly what the pin bank demands.',
      'Foreshadow: ONE gauge gives one number; THREE gauges at three angles give three equations in the three unknowns eps_x, eps_y, gamma_xy — that inversion is the strain rosette, seat 7.3\u2019s whole subject.',
    ], answer: 'eps(30) = 11.898187 microstrain, both roads agreeing to 1e-15 — one gauge, one equation, one number: the atom from which seat 7.3\u2019s rosettes are built.' },
    { kind: 'para', text: 'Now the honest limits, stated with the same care the numbers got. Two phrases — plane stress and plane strain — sound interchangeable and are not, and this lesson\u2019s own witness is the cleanest place to split them. A state of PLANE STRESS has sigma_z = tau_zx = tau_zy = 0: the thin free surface of the beam carries no stress through its thickness. A state of PLANE STRAIN has eps_z = gamma_zx = gamma_zy = 0: nothing deforms through the thickness. The beam surface point is the FIRST and emphatically not the second: sigma_z = 0, but eps_z = −nu(sigma_x + sigma_y)/E = −0.3 × 3.0/200000 = −4.5 microstrain — the surface sinks through its thickness precisely because Poisson makes stretching x squeeze every perpendicular direction. Plane stress does NOT generally produce plane strain; the witness says so numerically.' },
    { kind: 'para', text: 'Does that spoil Mohr\u2019s circle for strain? Not at all — and saying why separates users from memorisers. The circle consumes only the IN-PLANE components eps_x, eps_y, gamma_xy, and those obey the transformation equations exactly in either setting: the derivation by substitution never once used eps_z. So the strain circle is exact for this plane-stress surface point, exact for a genuinely plane-strain body such as a long dam or tunnel, and exact in between — feed it honest in-plane numbers and it pays honest in-plane answers. What the third dimension changes is the MAXIMUM shear question. The z axis is a principal direction of strain in both settings (Hooke keeps gamma_zx = gamma_zy at zero when the surface is free), so the full three-dimensional read compares three principal strains: here they are eps_1 = 15.2126681, eps_z = −4.5, eps_2 = −4.7126681, and because eps_z = −4.5 sits BETWEEN the other two, the largest circle is still the in-plane one and the absolute maximum shear strain is the in-plane 2R_eps = 19.9253363 micro-rad. Had eps_z fallen outside that span, an out-of-plane circle would have won — the three-dimensional check seat 7.4 will run on the pressure vessel.' },
    { kind: 'para', text: 'One more symmetry deserves its sentence, the deep one. The hydrostatic/deviatoric split lives identically in both alphabets: eps_avg = (eps_x + eps_y)/2 is the volumetric-within-the-plane part that no rotation can move (the invariant sum proves it), just as sigma_avg is the pressure-like part no rotation can move; and the deviatoric remainders — the half-differences and the shears — are the parts the circle actually spins. The centre of the circle is the alphabet\u2019s hydrostatic heartbeat; the radius is its deviatoric muscle. That is WHY the substitution dictionary works at all: rotation acts only on the deviatoric part, and the deviatoric parts of stress and strain obey the same two-term trigonometry. The circle is that sentence, drawn.' },
    { kind: 'terms', items: [
      { term: 'Plane strain', def: 'The state eps_z = gamma_zx = gamma_zy = 0: no deformation through the thickness. Distinct from plane stress (sigma_z = 0); the WS5 beam surface is plane stress with eps_z = −4.5 microstrain, not plane strain.' },
      { term: 'Strain transformation', def: 'The rule set carrying eps_x, eps_y, gamma_xy into axes rotated by theta: obtained from the stress set by the substitution sigma becomes eps, tau becomes gamma/2, with the invariant sum eps_x\u2019 + eps_y\u2019 = eps_x + eps_y riding along at 10.5 micro on the WS5 state.' },
      { term: 'Mohr\u2019s circle for strain', def: 'The circle through X (eps_x, −gamma_xy/2) and Y (eps_y, +gamma_xy/2) on eps-vs-gamma/2 axes: centre eps_avg, radius R_eps = sqrt(((eps_x − eps_y)/2)² + (gamma_xy/2)²); the WS5 circle reads centre 5.25 micro, R_eps 9.9626681 micro.' },
      { term: 'The gamma/2 convention', def: 'The strain circle plots HALF the shearing strain as its ordinate — the one asymmetry in the substitution dictionary — so that gamma_max is read as the DIAMETER 2R_eps; forgetting either half is the double-radius trap.' },
      { term: 'Principal strains', def: 'The extreme normal strains on the shear-free axes: eps_1,2 = eps_avg ± R_eps, here 15.2126681 and −4.7126681 micro, at theta_p = 5.9298896 deg — the same axes as the principal stresses.' },
      { term: 'Maximum in-plane shear strain', def: 'gamma_max = 2R_eps = 19.9253363 micro-rad, read as the circle\u2019s vertical diameter at theta_s = 50.9298896 deg, where both normal strains sit at eps_avg = 5.25 micro.' },
      { term: 'The Hooke loop', def: 'The translation from principal strains to principal stresses: sigma_1,2 = E(eps_1,2 + nu·eps_partner)/(1 − nu²); on the WS5 state it returns 3.0327182 and −0.0327182 MPa, seat 7.1\u2019s circle exactly.' },
      { term: 'Direction coincidence', def: 'The principal strain and principal stress axes coincide because gamma_xy = tau_xy/G vanishes wherever tau_xy does: tan 2 theta_p = 0.21 by both roads, theta_p = 5.9298896 deg shared — the hinge that lets strain measurements answer stress-direction questions.' },
    ] },
    { kind: 'exercises', title: 'Seat 7.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Translate the seat 7.1 stress state (sigma_x = 3.0 MPa, sigma_y = 0, tau_xy = 0.315 MPa) into strain language using the carried register E = 200 GPa, nu = 0.30, G = 76923.0769 MPa, and verify that gamma_xy comes out exact.', solution: [
          'eps_x = sigma_x/E = 3.0/200000 = 15.0 microstrain — the one-dimensional Hooke read on the x fibre.',
          'eps_y = −nu·sigma_x/E = −0.30 × 15.0 = −4.5 microstrain — Poisson contracts the unstressed y fibre.',
          'gamma_xy = tau_xy/G = 0.315/76923.0769 = 4.095 micro-rad, and the division is EXACT because the carried G makes 1/G = 13e-6 per MPa: 0.315 × 13 = 4.095.',
          'Check the dictionary\\u2019s warning: the circle\\u2019s shear ordinate is gamma_xy/2 = 2.0475 micro, NOT 4.095 — the halving starts here.',
          'The WS5 register is complete: 15.0, −4.5, 4.095 micro — the three numbers every later row of this lesson consumes.',
        ], answer: 'eps_x = 15.0 microstrain, eps_y = −4.5 microstrain, gamma_xy = 4.095 micro-rad exactly (1/G = 13e-6 per MPa); the circle ordinate is gamma_xy/2 = 2.0475 micro.' },
        { q: 'From the strain circle\\u2019s centre 5.25 micro and radius R_eps = 9.9626681 micro alone, quote the principal strains, the maximum in-plane shear strain, and the normal strain carried by the planes of maximum shear.', solution: [
          'Principal strains sit at the eps-axis crossings: eps_1 = centre + radius = 5.25 + 9.9626681 = 15.2126681 micro.',
          'eps_2 = centre − radius = 5.25 − 9.9626681 = −4.7126681 micro — the circle\\u2019s two honest extremes.',
          'Maximum in-plane shear strain: gamma_max = 2R_eps = 19.9253363 micro-rad — the DIAMETER, not the radius; the halved ordinate makes the doubling mandatory.',
          'On the max-shear planes (theta_s = 50.9298896 deg) both normal strains sit at the centre: eps\\u2019 = 5.25 micro each — the strain twin of sigma\\u2019 = sigma_avg = 1.5 MPa on the stress circle\\u2019s shear planes.',
          'Structure to notice: the shear planes carry no extreme normal strain, and the principal planes carry no shear — the circle\\u2019s geometry is the statement.',
        ], answer: 'eps_1 = 15.2126681 micro, eps_2 = −4.7126681 micro, gamma_max = 2R_eps = 19.9253363 micro-rad, and eps\\u2019 = 5.25 micro on every max-shear plane.' },
        { q: 'State the substitution dictionary in one sentence, then apply it: write the strain-transformation equation for eps_x\\u2019 by translating the stress equation term by term, and identify which term rides where tau_xy sat.', solution: [
          'The dictionary in one sentence: replace every normal stress by the corresponding normal strain, and every shearing stress by HALF the corresponding shearing strain — sigma becomes eps, tau becomes gamma/2, nothing else moves.',
          'The stress template: sigma_x\\u2019 = (sigma_x + sigma_y)/2 + (sigma_x − sigma_y)/2·cos 2theta + tau_xy·sin 2theta.',
          'Translate term by term: the average term becomes (eps_x + eps_y)/2 = 5.25 micro; the difference term becomes (eps_x − eps_y)/2 = 9.75 micro; the sine term\\u2019s tau_xy becomes (gamma_xy/2)·sin 2theta — the HALVED shear rides exactly where tau_xy sat.',
          'Result: eps_x\\u2019 = 5.25 + 9.75·cos 2theta + 2.0475·sin 2theta (micro) — the WS5 state\\u2019s own transformation machine.',
          'Instant use at theta = 15 deg: 5.25 + 9.75 × 0.8660254 + 2.0475 × 0.5 = 14.7174977 micro — the ladder\\u2019s first rung, computed before the circle is even drawn.',
        ], answer: 'sigma becomes eps and tau becomes gamma/2; eps_x\\u2019 = 5.25 + 9.75 cos 2theta + 2.0475 sin 2theta micro, with (gamma_xy/2) riding where tau_xy sat; at 15 deg it reads 14.7174977 micro.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Inversion: one gauge bonded at 30 deg to the WS5 surface reads 11.898187 microstrain, and the normal strains are known to be eps_x = 15.0 and eps_y = −4.5 micro. Recover gamma_xy from the single reading.', solution: [
          'One gauge gives one equation: eps(30) = eps_avg + ((eps_x − eps_y)/2)·cos 60 + (gamma_xy/2)·sin 60.',
          'Known pieces: eps_avg = 5.25 micro, (eps_x − eps_y)/2 = 9.75 micro, cos 60 = 0.5, sin 60 = 0.8660254.',
          'Solve for the halved shear: (gamma_xy/2) = (11.898187 − 5.25 − 9.75 × 0.5)/0.8660254 = (11.898187 − 10.125)/0.8660254 = 1.773187/0.8660254 = 2.0475 micro.',
          'Undouble: gamma_xy = 2 × 2.0475 = 4.095 micro-rad — the WS5 value recovered from one inclined reading.',
          'Moral: the halving convention works both directions — invert a normal reading and the shear arrives halved, ready to be doubled once, not twice.',
        ], answer: 'gamma_xy = 4.095 micro-rad, from (gamma_xy/2) = (11.898187 − 10.125)/0.8660254 = 2.0475 micro.' },
        { q: 'Compute the full transformed state at theta = 45 deg, and then answer honestly: is gamma_x\\u2019y\\u2019 at 45 deg the maximum in-plane shear strain? Quantify the gap.', solution: [
          'At 45 deg the trigonometry collapses: cos 90 = 0 and sin 90 = 1, so eps_x\\u2019 = 5.25 + 2.0475 = 7.2975 micro and eps_y\\u2019 = 5.25 − 2.0475 = 3.2025 micro.',
          'The halved shear: gamma_x\\u2019y\\u2019/2 = −9.75 × 1 + 0 = −9.75 micro, so gamma_x\\u2019y\\u2019 = −19.5 micro-rad — equal and opposite to the x-y normal-strain difference.',
          'The tempting claim: 19.5 is the max. The correction: gamma_max = 2R_eps = sqrt((eps_x − eps_y)² + gamma_xy²) = sqrt(19.5² + 4.095²) = 19.9253363 micro-rad.',
          'The gap is 19.9253363 − 19.5 = 0.4253363 micro-rad — real, measurable, and entirely caused by the state\\u2019s own gamma_xy = 4.095 feeding the radius under the root.',
          'The honest rule: gamma at 45 deg equals −(eps_x − eps_y) ALWAYS, but it equals gamma_max only when gamma_xy = 0; the maximum lives at theta_s = theta_p + 45 = 50.9298896 deg, not at 45.',
        ], answer: 'eps_x\\u2019 = 7.2975, eps_y\\u2019 = 3.2025 micro, gamma_x\\u2019y\\u2019 = −19.5 micro-rad — close to but NOT gamma_max = 19.9253363; the gap 0.4253363 is gamma_xy\\u2019s fingerprint.' },
        { q: 'The Hooke one-step: from the strain circle\\u2019s principal strains eps_1 = 15.2126681 and eps_2 = −4.7126681 micro, compute both principal stresses at the surface, and say what property of the principal axes lets you use a two-term formula.', solution: [
          'On principal axes the shear strain is zero, so Hooke\\u2019s plane-stress pair applies with no shear coupling: sigma_1 = E(eps_1 + nu·eps_2)/(1 − nu²) and sigma_2 = E(eps_2 + nu·eps_1)/(1 − nu²).',
          'First member: eps_1 + nu·eps_2 = 15.2126681 − 0.3 × 4.7126681 = 13.7988677 micro, and sigma_1 = 200000 × 13.7988677e-6/0.91 = 3.0327182 MPa.',
          'Second member: eps_2 + nu·eps_1 = −4.7126681 + 4.5638004 = −0.1488677 micro, and sigma_2 = 200000 × (−0.1488677e-6)/0.91 = −0.0327182 MPa.',
          'Both are seat 7.1\\u2019s pinned values digit for digit — the loop closes exactly, not approximately.',
          'The property that licensed the two-term form: PRINCIPAL axes carry zero shear strain, so each direction obeys a one-dimensional law with only Poisson\\u2019s lateral coupling left; off the principal axes you would need the full inverse set including tau_xy = G·gamma_xy.',
        ], answer: 'sigma_1 = 3.0327182 MPa, sigma_2 = −0.0327182 MPa — seat 7.1\\u2019s exact stresses, licensed by the zero shear strain on the principal axes.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Two-road check at theta = 15 deg: transform the WS5 state by the substitution equations AND by walking the strain circle, quote all six numbers, and verify the invariance. (Solution figure attached.)', figures: [{ caption: 'The WS5 strain circle with the ladder points at 15, 30 and 45 deg: the 15-deg point reads eps 14.7174977 micro with halved shear −3.1018130, and the invariant sum 10.5 holds at every angle.', svg: somWSol1() }], solution: [
          'Equation road: eps_x\\u2019 = 5.25 + 9.75·cos 30 + 2.0475·sin 30 = 5.25 + 8.4437477 + 1.02375 = 14.7174977 micro.',
          'Equation road, companions: eps_y\\u2019 = 5.25 − 8.4437477 − 1.02375 = −4.2174977 micro; gamma_x\\u2019y\\u2019/2 = −9.75·sin 30 + 2.0475·cos 30 = −4.875 + 1.7731870 = −3.1018130 micro, gamma_x\\u2019y\\u2019 = −6.2036260 micro-rad.',
          'Circle road: the plotted point X\\u2019 sits at plotted angle 2 theta − 2 theta_p = 30 − 11.8597791 = 18.1402209 deg above the eps axis; its abscissa is 5.25 + 9.9626681·cos(18.1402209 deg) = 14.7174977 micro — identical.',
          'Circle road, ordinate: R_eps·sin(18.1402209 deg) = 3.1018130 micro is the PLOTTED ordinate, which is −gamma_x\\u2019y\\u2019/2, so gamma_x\\u2019y\\u2019/2 = −3.1018130 — identical again; the two roads disagree by at most 1e-15 in double precision.',
          'Invariance: 14.7174977 + (−4.2174977) = 10.5 micro = eps_x + eps_y — the trace holds, as the solution figure\\u2019s caption stamps.',
        ], answer: 'eps_x\\u2019 = 14.7174977, eps_y\\u2019 = −4.2174977 micro, gamma_x\\u2019y\\u2019/2 = −3.1018130 (gamma = −6.2036260 micro-rad) by BOTH roads; the sum stays 10.5 micro.' },
        { q: 'Prove the strain circle reproduces seat 7.1\\u2019s stress circle WHOLESALE: map the centre and the radius through Hooke, and check both mapped values against the engine-pinned stress circle.', solution: [
          'The centre maps through the plane-stress trace: sigma_avg = E(eps_x + eps_y)/(2(1 − nu)) = E·eps_avg/(1 − nu) = 200000 × 5.25e-6/0.7 = 1.5 MPa — seat 7.1\\u2019s centre exactly.',
          'The radius maps through the shear law: R_sigma = E·R_eps/(1 + nu) = 200000 × 9.9626681e-6/1.3 = 1.5327182 MPa — seat 7.1\\u2019s radius exactly.',
          'Cross-check the extremes: sigma_1 = 1.5 + 1.5327182 = 3.0327182 MPa and sigma_2 = 1.5 − 1.5327182 = −0.0327182 MPa — the pinned principal pair, recovered from strain\\u2019s circle without ever drawing a stress circle.',
          'Why the denominators differ: the centre lives on the volumetric (trace) part, scaled by E/(1 − nu); the radius lives on the deviatoric (shape-changing) part, scaled by E/(1 + nu) — the hydrostatic/deviatoric split mapping each half by its own modulus.',
          'Consequence worth carrying: E·gamma_max/(2(1 + nu)) = 1.5327182 MPa is tau_max — a strain measurement alone prices the maximum shear stress, one division.',
        ], answer: 'Centre maps by E/(1 − nu): 1.5 MPa; radius maps by E/(1 + nu): 1.5327182 MPa — seat 7.1\\u2019s stress circle reproduced wholesale from strain\\u2019s.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Judgment call: is the WS5 beam-surface state plane strain or plane stress? Compute eps_z, decide where it sits among the three principal strains, and conclude whether the in-plane gamma_max is the ABSOLUTE maximum shear strain.', solution: [
          'The surface is free: sigma_z = 0 — the state is PLANE STRESS by the stress alphabet.',
          'But Hooke does not freeze the thickness: eps_z = −nu(sigma_x + sigma_y)/E = −0.3 × 3.0/200000 = −4.5 microstrain — NOT zero, so the state is emphatically NOT plane strain.',
          'The three principal strains: eps_1 = 15.2126681, eps_z = −4.5, eps_2 = −4.7126681 micro — and eps_z = −4.5 sits BETWEEN eps_2 = −4.7126681 and eps_1.',
          'The absolute maximum shear strain is the largest circle\\u2019s diameter: since the in-plane span eps_1 − eps_2 = 19.9253363 micro-rad exceeds the out-of-plane spans (15.2126681 − (−4.5) = 19.7126681 and (−4.5) − (−4.7126681) = 0.2126681), the IN-PLANE gamma_max IS the absolute maximum.',
          'The margin was thin: 19.9253363 against 19.7126681 — had the shear been slightly smaller, the x-z circle would have won; the three-dimensional check is never decoration.',
        ], answer: 'Plane stress (sigma_z = 0) with eps_z = −4.5 microstrain, not plane strain; eps_z is the middle principal strain, so the in-plane gamma_max = 19.9253363 micro-rad IS the absolute maximum — narrowly, over the x-z circle\\u2019s 19.7126681.' },
        { q: 'Margin audit by the strain road alone: from the measured principal strains (15.2126681 and −4.7126681 micro), run the Hooke loop to sigma_1, and price the margin to yield against sigma_y = 250 MPa. (Solution figure attached.)', figures: [{ caption: 'The eps-to-sigma loop for the margin audit: principal strains 15.2126681 / −4.7126681 micro pass through Hooke and (1 − nu²) into sigma_1 = 3.0327182 MPa, and the margin to the 250 MPa yield reads 246.9672818 MPa.', svg: somWSol2() }], solution: [
          'Loop the major strain: sigma_1 = 200000 × (15.2126681 − 0.3 × 4.7126681)e-6/0.91 = 3.0327182 MPa — the pinned value.',
          'Loop the minor strain: sigma_2 = −0.0327182 MPa — nearly zero, but the loop keeps its sign honest.',
          'Margin: sigma_y − sigma_1 = 250 − 3.0327182 = 246.9672818 MPa — the engine-pinned WS1 margin, now reached WITHOUT seat 7.1\\u2019s stress circle.',
          'The two roads agree because they must: strains determine stresses uniquely through Hooke, so any honest strain road lands on the same margin the stress road found.',
          'Design reading: the surface works at 3.0327182 MPa of its 250 MPa capacity — about 1.2 percent of yield — so the strain alphabet\\u2019s small numbers are not small safety; they are just a different unit system on the same physics.',
        ], answer: 'sigma_1 = 3.0327182 MPa by the strain road; margin = 246.9672818 MPa — identical to seat 7.1\\u2019s stress-road margin, as uniqueness demands.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Carried-register integration: the bank\\u2019s uniaxial limit state (sigma_x = 3.0 MPa alone, tau_xy = 0 — the plateau register of seat 7.1) translated into strain language. Build its strain circle completely and compare it with the WS5 circle: what changed, what did not?', solution: [
          'Translate: eps_x = 3.0/200000 = 15.0 micro, eps_y = −0.3 × 15.0 = −4.5 micro, gamma_xy = 0/76923.0769 = 0 — Poisson survives, the shear dies.',
          'Circle: centre = (15.0 − 4.5)/2 = 5.25 micro, radius = (15.0 − (−4.5))/2 = 9.75 micro — no shear term under the root.',
          'Reads: eps_1 = 15.0, eps_2 = −4.5 micro; theta_p = 0 (the x axis is already principal — uniaxial states are born principal); gamma_max = 2 × 9.75 = 19.5 micro-rad at theta_s = 45 deg.',
          'Compare with WS5: the CENTRE is identical, 5.25 micro in both — because eps_avg tracks the trace, and the trace (eps_x + eps_y = 10.5) is the same in both states.',
          'The radius alone grew, 9.75 to 9.9626681 micro, and only because gamma_xy = 4.095 slid under the root: sqrt(9.75² + 2.0475²) — the shear is the entire difference between the two circles, the centre never moved.',
        ], answer: 'Plateau strain circle: centre 5.25 micro, R_eps 9.75 micro, eps_1 = 15.0, eps_2 = −4.5 micro, theta_p = 0, gamma_max = 19.5 micro-rad at 45 deg — same centre as WS5, radius inflated 9.75 to 9.9626681 by the shear alone.' },
        { q: 'The pretend rosette: read the WS5 state at 0, 45 and 90 deg — eps_a = 15.0, eps_b = 7.2975, eps_c = −4.5 micro — and run seat 7.3\\u2019s rosette algebra BACKWARDS to recover the full strain state, verifying every element against the bank.', solution: [
          'The three readings are genuine members of the WS5 family: eps(0) = eps_x = 15.0; eps(45) = eps_avg + (gamma_xy/2) = 5.25 + 2.0475 = 7.2975; eps(90) = eps_y = −4.5 micro.',
          'Rosette algebra: eps_x = eps_a = 15.0 and eps_y = eps_c = −4.5 fall out directly — the two normal components were the easy readings.',
          'The shear from the bisector: gamma_xy = 2·eps_b − eps_a − eps_c = 2 × 7.2975 − 15.0 + 4.5 = 14.595 − 10.5 = 4.095 micro-rad — the WS5 value, recovered from three normal readings that contain no shear gauge.',
          'Why it works: the 45-deg reading is the bisector strain, and the bisector carries the shear\\u2019s whole signature — gamma_xy = 2·eps(45) − eps(0) − eps(90) is the inversion seat 7.3 will run for real gauges.',
          'The recovered state (15.0, −4.5, 4.095 micro) is the WS5 register exactly: the pretend rosette closes on the bank, and the real one in seat 7.3 is this computation wearing wires.',
        ], answer: 'eps_x = 15.0, eps_y = −4.5 micro from the 0/90 readings; gamma_xy = 2 × 7.2975 − 15.0 + 4.5 = 4.095 micro-rad from the bisector — the full WS5 state recovered rosette-style.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The derivation essay: derive the strain-transformation set from the stress set by the substitution dictionary, verify the set on the WS5 state at one angle of your choice by both roads, close the Hooke loop to reproduce seat 7.1\\u2019s stress circle, and finish with the plane-stress/plane-strain verdict on the witness surface. Every number quoted must be engine-pinned or double-precision verified.', solution: [
          'Dictionary: sigma becomes eps, tau becomes gamma/2 — applied to seat 7.1\\u2019s template it yields eps_x\\u2019 = (eps_x + eps_y)/2 + (eps_x − eps_y)/2·cos 2theta + (gamma_xy/2)·sin 2theta, the companion eps_y\\u2019 with both trig terms flipped, and gamma_x\\u2019y\\u2019/2 = −(eps_x − eps_y)/2·sin 2theta + (gamma_xy/2)·cos 2theta; adding the first two members proves the invariant eps_x\\u2019 + eps_y\\u2019 = eps_x + eps_y = 10.5 micro on the WS5 state at every angle.',
          'Verification at theta = 30 deg: equation road gives eps_x\\u2019 = 5.25 + 4.875 + 1.7731870 = 11.8981870 micro, eps_y\\u2019 = −1.3981870 micro, gamma_x\\u2019y\\u2019/2 = −7.4199977 micro; circle road from X (15.0, −2.0475) rotated 60 deg lands at plotted angle 48.1402209 deg reading abscissa 11.8981870 and ordinate 7.4199977 — the two roads agree to 1e-15.',
          'The circle\\u2019s own register: centre eps_avg = 5.25 micro, R_eps = sqrt(9.75² + 2.0475²) = 9.9626681 micro, eps_1 = 15.2126681, eps_2 = −4.7126681 micro, gamma_max = 2R_eps = 19.9253363 micro-rad, theta_p = 5.9298896 deg from tan 2 theta_p = 4.095/19.5 = 0.21.',
          'The Hooke loop closes: sigma_1 = 200000 × (15.2126681 − 1.4138004)e-6/0.91 = 3.0327182 MPa and sigma_2 = −0.0327182 MPa — seat 7.1\\u2019s stress circle digit for digit; equivalently the centre maps by E/(1 − nu) to 1.5 MPa and the radius by E/(1 + nu) to 1.5327182 MPa.',
          'The verdict: the witness surface is plane STRESS (sigma_z = 0) and NOT plane strain — eps_z = −nu(sigma_x + sigma_y)/E = −4.5 microstrain — yet Mohr\\u2019s circle for strain stays exact because it consumes only in-plane components; and since eps_z = −4.5 sits between eps_1 and eps_2, the in-plane gamma_max = 19.9253363 micro-rad is also the absolute maximum, though only narrowly over the x-z circle\\u2019s 19.7126681.',
          'The essay\\u2019s one-sentence moral: one substitution, one halving, one loop — the entire seat 7.1 grammar repeats in strain language, and the principal strains hand back the principal stresses exactly.',
        ], answer: 'The substitution set with its 10.5-micro invariant, verified at 30 deg (11.8981870 / −1.3981870 / −7.4199977, both roads to 1e-15); the circle reads 5.25 / 9.9626681 / 15.2126681 / −4.7126681 / 19.9253363 at theta_p 5.9298896 deg; the Hooke loop returns 3.0327182 and −0.0327182 MPa; the surface is plane stress with eps_z = −4.5 micro, in-plane gamma_max absolute.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 7.2 check', items: [
      { q: 'On Mohr\u2019s circle for strain, the point X for the WS5 state (eps_x = 15.0, gamma_xy = 4.095 micro-rad) is plotted at…', options: [
        '(15.0, −4.095) — the full shearing strain as the ordinate, exactly as the stress circle plotted tau_xy',
        '(15.0, −2.0475) — abscissa eps_x, ordinate MINUS half the shearing strain: the gamma/2 convention',
        '(15.0, +2.0475) — the halved shear, but with the sign flipped positive like the stress circle\u2019s X',
        '(15.0, +4.095) — the full shear, plotted positive because strain reverses the stress convention',
        '(9.75, −2.0475) — the half-difference of the normal strains on the abscissa, shear ordinate halved',
      ], answer: 1, explain: 'The strain circle plots X at (eps_x, −gamma_xy/2): abscissa 15.0, ordinate −4.095/2 = −2.0475 micro — the halving is the one asymmetry the whole lesson leans on, and the minus sign matches Beer\u2019s plotting rule in BOTH alphabets. Option 0 drops the half: plotting the full shear inflates the circle\u2019s radius to sqrt(9.75² + 4.095²) and corrupts every downstream read. Option 2 keeps the half but flips the sign — with +2.0475 the X point would sit above the axis and the principal direction would come out mirrored. Option 3 compounds both errors at once, full shear and flipped sign. Option 4 swaps the abscissa for the half-difference 9.75 — that number lives under the radius formula, not on the X point\u2019s abscissa, which is the plain normal strain eps_x.' },
      { q: 'The principal STRAIN directions and principal STRESS directions coincide because…', options: [
        'the two circles happen to share their centre value: 5.25 micro and 1.5 MPa agree after unit conversion',
        'the transformation equations are form-identical in both alphabets, so every angle transforms identically',
        'Hooke\u2019s shear law gamma_xy = tau_xy/G makes the shear strain vanish on exactly the axes where the shear stress vanishes — and each kind of principal direction is defined by that vanishing',
        'the principal strains are proportional to the principal stresses through E alone, so the directions scale together',
        'Mohr constructed both circles with the same double-angle rule, so the coincidence is a plotting convention',
      ], answer: 2, explain: 'The proof is two lines: gamma_xy = tau_xy/G on EVERY pair of rectangular axes, so gamma_xy = 0 precisely where tau_xy = 0; a principal stress axis is a zero-shear-stress axis, a principal strain axis is a zero-shear-strain axis, and the same axes satisfy both — tan 2 theta_p = 0.21 by both roads at this seat. Option 1 stops one step short: form-identical equations alone would still allow different principal angles, because the inputs differ — it is the Hooke coupling of the shears that welds the axes, not the shared algebra. Option 0 numerology: 5.25 micro and 1.5 MPa map through E/(1 − nu), a coincidence of THIS state, and centres never determine directions anyway. Option 3 drops Poisson: the mapping is E, nu and (1 − nu²) together, and proportionality of VALUES is not even the claim — the claim is shared axes. Option 4 inverts cause and effect: the double-angle rule is the drawing convention that works BECAUSE the directions coincide, not the reason they do.' },
      { q: 'Closing the Hooke loop on the strain circle\u2019s principal strains (eps_1 = 15.2126681, eps_2 = −4.7126681 micro) yields sigma_1 = …', options: [
        '15.2126681 MPa — the strain value wearing a stress hat, no E and no (1 − nu²)',
        '3.0327182 MPa — E(eps_1 + nu·eps_2)/(1 − nu²), seat 7.1\u2019s major principal stress digit for digit',
        '1.5 MPa — the number the loop centres on',
        '3.0 MPa — the uniaxial read, ignoring the nu·eps_2 coupling in the numerator',
        '0.315 MPa — the shear stress, recovered from the loop\u2019s radius',
      ], answer: 1, explain: 'The loop\u2019s first member: eps_1 + nu·eps_2 = 15.2126681 − 0.3 × 4.7126681 = 13.7988677 micro, times E = 200000 MPa, divided by 1 − nu² = 0.91, lands on 3.0327182 MPa — exactly the pinned seat 7.1 value, which is the chapter\u2019s hinge. Option 0 quotes the strain as if stresses and strains shared units — 15.2126681 is microstrain, and the E and (1 − nu²) bookkeeping is the whole conversion. Option 2 names the loop\u2019s CENTRE, E·eps_avg/(1 − nu) = 1.5 MPa, not its principal extreme. Option 3 drops the Poisson term nu·eps_2 = −1.4138004 micro: without it the loop returns 3.3434435 rather than the pinned 3.0327182 — the minor principal strain visibly couples in. Option 4 recovers the wrong kind of number: 0.315 MPa is tau_xy of the state, and the loop on principal strains carries no shear at all — the max shear stress 1.5327182 MPa, not 0.315, is what the loop\u2019s radius maps to.' },
      { q: 'The WS5 beam-surface point: which statement is the honest one?', options: [
        'It is plane strain, because sigma_z = 0 on any free surface',
        'It is plane strain, because the element is thin compared with the beam\u2019s 200 mm depth',
        'eps_z = −4.5 microstrain there, which proves Mohr\u2019s circle for strain fails at surface points',
        'It is plane strain, because plane stress and plane strain are the same condition in two notations',
        'It is plane STRESS (sigma_z = 0) whose eps_z = −4.5 microstrain is NOT zero — and Mohr\u2019s circle for strain still applies exactly, because it consumes only the in-plane components',
      ], answer: 4, explain: 'The free surface enforces sigma_z = 0 (plane STRESS), but Hooke lets the thickness breathe: eps_z = −nu(sigma_x + sigma_y)/E = −0.3 × 3.0/200000 = −4.5 microstrain, so the state is NOT plane strain — the two conditions are genuinely different, and the witness says so numerically. Option 0 confuses the two alphabets: sigma_z = 0 is the plane-stress criterion and says nothing about eps_z. Option 1 invents a thickness rule — plane strain is a statement about strain components, not element slenderness, and thin elements under in-plane load are the classic plane-STRESS case. Option 2 overcorrects: a nonzero eps_z does not invalidate the circle, which never consumed eps_z — the in-plane transformation is exact either way. Option 3\u2019s twin error dressed as a definition: the conditions differ in which COMPONENTS vanish, not in notation. Option 4 is the honest verdict, and it also fixes the 3-D follow-up: here eps_z = −4.5 sits between eps_1 and eps_2, so the in-plane gamma_max remains the absolute maximum.' },
      { q: 'The maximum in-plane shear strain of the WS5 state, read from the strain circle, is…', options: [
        '9.9626681 micro-rad — the radius, quoted as the maximum',
        '15.2126681 micro-rad — the major principal strain, the circle\u2019s largest abscissa',
        '19.5000000 micro-rad — eps_x − eps_y, valid because the 45-deg planes always carry the maximum',
        '19.9253363 micro-rad — the DIAMETER 2R_eps, read at theta_s = 50.9298896 deg where both normal strains sit at eps_avg = 5.25 micro',
        '4.095 micro-rad — the state\u2019s own shear component, unchanged by the rotation',
      ], answer: 3, explain: 'The strain circle plots gamma/2 as its ordinate, so the radius R_eps = 9.9626681 micro is HALF the maximum in-plane shear strain, and gamma_max = 2R_eps = 19.9253363 micro-rad — the full vertical diameter, reached at theta_s = theta_p + 45 = 50.9298896 deg with both normal strains centred at eps_avg = 5.25 micro. Option 0 is the double-radius trap: the halved ordinate means the radius alone is gamma_max/2, and quoting it as the maximum halves the answer. Option 1 reads the wrong extremum: 15.2126681 micro is the largest NORMAL strain, an abscissa, not a shear. Option 2 quotes the 45-deg value eps_x − eps_y = 19.5 — real, but short of the maximum by 0.4253363 micro-rad precisely because this state\u2019s gamma_xy = 4.095 feeds the radius under the root; only when gamma_xy = 0 does the 45-deg plane carry the maximum. Option 4 forgets that gamma_xy transforms: the component 4.095 belongs to the x-y axes and the transformed shear reaches −19.9253363 at theta_s — components are not invariants.' },
    ] },
  ],
}
