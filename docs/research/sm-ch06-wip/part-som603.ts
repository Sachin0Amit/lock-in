import type { Block, Lesson } from '../../../src/data/library/types'

// seat 6.3 (som603), ENG RUN 28, every number rides
// pin_check_sm6.py 141 GREEN at engine truth exactly, reference ground
// SOURCE_LOG eng-sm-ch06-ground (Beer 7e ch.6 'Shearing Stresses in Beams and
// Thin-Walled Members' downloaded live; NPTEL K. Ramesh IITM lec26 'Bending 4
// - Shear Stress in Beams' + lec28 downloaded live), helper family somT
// (c603, f603), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somT — palette c603, font f603 (seat 6.3 only)
// ------------------------------------------------------------------
const c603 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f603 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somTSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somTTxt = (x: number, y: number, s: string, size = 13, color = c603.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f603}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somTLine = (x1: number, y1: number, x2: number, y2: number, color = c603.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somTRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somTCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somTDot = (x: number, y: number, color = c603.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somTPoly = (pts: [number, number][], color = c603.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somTArrow = (x1: number, y1: number, x2: number, y2: number, color = c603.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somTLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
// amendment-16 companions: badges dark-on-light r >= 11, pills width-computed
const somTBadge = (cx: number, cy: number, label: string): string =>
  somTCirc(cx, cy, 11, c603.white, c603.amber, 2.2) + somTTxt(cx, cy + 3.5, label, 10, c603.ink, 'middle', '700')
const somTPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  return somTRect(cx - wpx / 2, cy - size - 5, wpx, size * 2 + 6, c603.panel, c603.ink, 1.5, 6) + somTTxt(cx, cy + 4, s, size, c603.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somTF1..somTF6
// ------------------------------------------------------------------
const somTF1 = (): string => {
  const g: string[] = []
  // deck A — stacked planks
  g.push(somTTxt(180, 30, 'STACKED PLANKS — THE LAYERS SLIDE', 12, c603.ink))
  for (const y of [52, 76, 100, 124]) g.push(somTRect(60, y, 240, 16, c603.panel, c603.ink))
  g.push(somTArrow(130, 70, 158, 70, c603.amber, 2), somTArrow(250, 70, 222, 70, c603.amber, 2))
  g.push(somTArrow(158, 94, 130, 94, c603.amber, 2), somTArrow(222, 94, 250, 94, c603.amber, 2))
  g.push(somTArrow(130, 118, 158, 118, c603.amber, 2), somTArrow(250, 118, 222, 118, c603.amber, 2))
  g.push(somTArrow(180, 18, 180, 46, c603.red, 2.5), somTTxt(194, 34, 'P', 12, c603.red, 'middle', '700'))
  g.push(`<polygon points="80,168 68,190 92,190" fill="${c603.ink}"/>`, `<polygon points="280,168 268,190 292,190" fill="${c603.ink}"/>`)
  g.push(somTLine(48, 190, 312, 190, c603.ink, 2.5))
  g.push(somTTxt(180, 212, 'no bond between layers: planks slip', 11, c603.mid))
  // deck B — solid beam
  g.push(somTTxt(500, 30, 'SOLID BEAM — LAYERS BONDED', 12, c603.ink))
  g.push(somTRect(380, 52, 240, 88, c603.panel, c603.ink))
  g.push(somTPoly([[380, 140], [440, 150], [500, 156], [560, 150], [620, 140]], c603.teal, 2.2, 'none', '5 4'))
  g.push(somTArrow(500, 18, 500, 46, c603.red, 2.5), somTTxt(514, 34, 'P', 12, c603.red, 'middle', '700'))
  g.push(`<polygon points="400,168 388,190 412,190" fill="${c603.ink}"/>`, `<polygon points="600,168 588,190 612,190" fill="${c603.ink}"/>`)
  g.push(somTLine(368, 190, 632, 190, c603.ink, 2.5))
  g.push(somTTxt(500, 212, 'bonded layers resist sliding: internal shear', 11, c603.mid))
  // divider + closing pill
  g.push(somTLine(340, 12, 340, 200, c603.sep, 1.5, '6 5'))
  g.push(somTPill(340, 250, 'THE DIFFERENCE BETWEEN THEM IS SHEARING STRENGTH', 12))
  return somTSvg(680, 300, 'The sliding-layers thought experiment: a stack of planks slips at every interface while the solid beam of the same build deflects smoothly because bonded layers resist sliding internally.', g)
}

const somTF2 = (): string => {
  const g: string[] = []
  // left: side view slice with the complementary-shear element
  g.push(somTTxt(170, 90, 'side view — a slice of thickness dx', 12, c603.ink))
  g.push(somTRect(60, 110, 220, 60, c603.panel, c603.ink))
  g.push(somTLine(150, 100, 150, 180, c603.sep, 1.2, '4 3'), somTLine(182, 100, 182, 180, c603.sep, 1.2, '4 3'))
  g.push(somTArrow(150, 188, 182, 188, c603.ink, 1.5), somTTxt(166, 202, 'dx', 11, c603.mid))
  g.push(somTArrow(30, 100, 30, 150, c603.red, 2.5), somTTxt(30, 92, 'V', 12, c603.red, 'middle', '700'))
  g.push(somTRect(140, 118, 46, 46, c603.white, c603.teal, 2.2))
  g.push(somTArrow(176, 122, 150, 122, c603.orange, 2), somTArrow(150, 158, 176, 158, c603.orange, 2))
  g.push(somTArrow(144, 126, 144, 154, c603.teal, 2), somTArrow(182, 154, 182, 126, c603.teal, 2))
  g.push(somTTxt(163, 116, 'τ', 12, c603.orange, 'middle', '700'), somTTxt(163, 174, 'τ', 12, c603.orange, 'middle', '700'))
  g.push(somTTxt(133, 144, 'τ', 12, c603.teal, 'middle', '700'), somTTxt(193, 144, 'τ', 12, c603.teal, 'middle', '700'))
  g.push(somTTxt(170, 218, 'complementary shear: equal τ on all four faces', 11, c603.ink))
  // right: cross-section with the Q region
  g.push(somTRect(420, 70, 120, 200, c603.panel, c603.ink))
  g.push(somTRect(420, 70, 120, 50, c603.amber, '', 0, 0) + `<rect x="420" y="70" width="120" height="50" fill="${c603.amber}" opacity="0.22"/>`)
  g.push(somTLine(408, 170, 552, 170, c603.tealInk, 1.8, '6 4'))
  g.push(somTTxt(400, 174, 'NA', 11, c603.tealInk, 'end', '700'))
  g.push(somTLine(410, 120, 550, 120, c603.red, 1.6, '5 3'))
  g.push(somTTxt(556, 95, 'Q region:', 12, c603.amber, 'start', '700'))
  g.push(somTTxt(552, 113, 'area beyond cut', 11, c603.mid, 'start'))
  g.push(somTTxt(556, 131, 'Q = ∫ y dA over it', 11, c603.mid, 'start'))
  g.push(somTTxt(556, 149, 'cut at height y', 11, c603.red, 'start', '700'))
  g.push(somTTxt(556, 167, 't = cut width', 11, c603.mid, 'start'))
  g.push(somTTxt(480, 290, 'I = second moment of the whole section', 11, c603.mid))
  g.push(somTPill(340, 320, 'τ(y) = VQ(y) / (I·t)', 13))
  return somTSvg(680, 345, 'Anatomy of the shear formula: a beam slice carrying shear V, a small element showing equal complementary shear stresses on its four faces, and the cross-section with the Q region above the cut, the cut width t, and the whole-section second moment I.', g)
}

const somTF3 = (): string => {
  const g: string[] = []
  // left: the WS2/WS8 rectangle section
  g.push(somTRect(80, 50, 120, 200, c603.panel, c603.ink))
  g.push(`<rect x="80" y="50" width="120" height="100" fill="${c603.amber}" opacity="0.22"/>`)
  g.push(somTLine(70, 150, 210, 150, c603.tealInk, 1.8, '6 4'))
  const ymm: [number, string][] = [[50, '+100'], [100, '+50'], [150, '0'], [200, '−50'], [250, '−100']]
  for (const [y, s] of ymm) {
    if (y !== 150) g.push(somTLine(74, y, 206, y, c603.mid, 1, '3 3'))
    g.push(somTTxt(62, y + 4, s, 11, c603.mid, 'end'))
  }
  g.push(somTTxt(140, 272, 'rectangle 120 × 200 (the WS2 section)', 12, c603.ink))
  // right: the parabola
  g.push(somTLine(330, 40, 330, 250, c603.mid, 1.5), somTLine(330, 250, 620, 250, c603.mid, 1.5))
  g.push(somTTxt(330, 30, 'τ (MPa)', 12, c603.ink), somTTxt(608, 268, 'y (mm)', 12, c603.mid))
  const pts: [number, number][] = []
  for (let i = 0; i <= 20; i++) {
    const yy = 50 + i * 10
    const t = (yy - 150) / 100
    const tau = 0.375 * (1 - t * t)
    pts.push([330 + 426.6667 * tau, yy])
  }
  g.push(somTPoly(pts, c603.teal, 2.8))
  const ladder: [number, number, string, boolean][] = [
    [330, 50, '0', false], [450, 100, '0.2812500', false], [490, 150, '0.3750000', true], [450, 200, '0.2812500', false], [330, 250, '0', false],
  ]
  for (const [x, y, s, peak] of ladder) {
    g.push(somTDot(x, y, c603.ink, 4))
    if (peak) {
      g.push(somTBadge(x, y, 'max'))
      g.push(somTTxt(x + 20, y + 4, s, 12, c603.ink, 'start', '700'))
    } else {
      g.push(somTTxt(x + 12, y + 4, s, 11, c603.ink, 'start'))
    }
  }
  g.push(somTPill(340, 305, '1.5V/A identity: τmax = 0.3750000 MPa at V = 6 kN', 12))
  return somTSvg(680, 330, 'The WS8 parabolic shearing-stress profile on the 120 by 200 rectangle at V = 6 kN: zero at the outer fibres, 0.2812500 MPa at plus and minus 50 mm, peak 0.3750000 MPa on the neutral axis, with the section Q region shaded.', g)
}

const somTF4 = (): string => {
  const g: string[] = []
  // left: I-section 200x100x12/8 at scale 0.85
  g.push(somTRect(80, 40, 85, 10.2, c603.panel, c603.ink))
  g.push(somTRect(80, 199.8, 85, 10.2, c603.panel, c603.ink))
  g.push(somTRect(119.1, 50.2, 6.8, 149.6, c603.white, c603.ink))
  g.push(somTLine(60, 125, 175, 125, c603.tealInk, 1.8, '6 4'))
  g.push(somTTxt(52, 129, 'NA', 11, c603.tealInk, 'end', '700'))
  g.push(somTLine(172, 50.2, 300, 50.2, c603.amber, 1.4, '4 3'), somTLine(172, 199.8, 300, 199.8, c603.amber, 1.4, '4 3'))
  g.push(somTTxt(236, 45, 'junction', 10.5, c603.amber, 'middle', '700'))
  g.push(somTTxt(236, 216, 'junction', 10.5, c603.amber, 'middle', '700'))
  g.push(somTArrow(40, 60, 40, 110, c603.red, 2.5), somTTxt(40, 50, 'V = 6 kN', 11, c603.red, 'middle', '700'))
  g.push(somTTxt(122, 240, 'I 200 × 100 × 12/8', 12, c603.ink))
  g.push(somTTxt(140, 258, 'junction split: t_f·τ_f = t_w·τ_w / 2', 11, c603.amber, 'middle', '700'))
  // right: the profile
  g.push(somTLine(380, 40, 380, 210, c603.mid, 1.5))
  g.push(somTTxt(380, 30, 'τ (MPa)', 12, c603.ink))
  const web: [number, number][] = []
  const k = (4.3358756 - 3.4017274) / (74.8 * 74.8)
  for (let i = 0; i <= 24; i++) {
    const yy = 50.2 + i * (149.6 / 24)
    const tau = 4.3358756 - k * (yy - 125) * (yy - 125)
    web.push([380 + 34.6 * tau, yy])
  }
  g.push(somTPoly([[380, 40], [419.2, 50.2], ...web, [419.2, 199.8], [380, 210]], c603.teal, 2.6))
  g.push(somTLine(419.2, 50.2, 497.7, 50.2, c603.sep, 1.2, '3 3'), somTLine(419.2, 199.8, 497.7, 199.8, c603.sep, 1.2, '3 3'))
  g.push(somTDot(380, 40, c603.ink, 3.5), somTTxt(374, 36, '0', 11, c603.ink, 'end'))
  g.push(somTDot(380, 210, c603.ink, 3.5), somTTxt(374, 222, '0', 11, c603.ink, 'end'))
  g.push(somTDot(419.2, 50.2, c603.green, 4), somTTxt(425, 44, '1.1339091', 12, c603.ink, 'start', '700'))
  g.push(somTDot(419.2, 199.8, c603.green, 4))
  g.push(somTDot(497.7, 50.2, c603.red, 4), somTTxt(508, 46, '3.4017274', 12, c603.ink, 'start', '700'))
  g.push(somTDot(497.7, 199.8, c603.red, 4))
  g.push(somTBadge(530, 125, 'max'))
  g.push(somTTxt(548, 129, '4.3358756', 12, c603.ink, 'start', '700'))
  g.push(somTTxt(510, 232, 'flange tails die; the web carries the shear', 11, c603.mid))
  g.push(somTPill(340, 335, 'τmax/(V/A_web) = 1.0174855 — the famous ~1.0 to 1.2 band', 12))
  return somTSvg(680, 360, 'The WS9 shearing-stress profile of the I-beam 200 by 100 by 12/8 at V = 6 kN: a web parabola peaking at 4.3358756 MPa on the neutral axis, a step at each junction from 3.4017274 MPa on the web side to 1.1339091 MPa in the flange root, and thin flange tails dying to zero at the tips.', g)
}

const somTF5 = (): string => {
  const g: string[] = []
  // left: built-up cross-section, scale 0.9
  g.push(somTRect(80, 40, 90, 18, c603.panel, c603.ink))
  g.push(somTRect(80, 202, 90, 18, c603.panel, c603.ink))
  g.push(somTRect(116, 58, 18, 144, c603.white, c603.ink))
  g.push(somTLine(75, 58, 175, 58, c603.amber, 3), somTLine(75, 202, 175, 202, c603.amber, 3))
  g.push(somTArrow(100, 58, 128, 58, c603.amber, 2.2), somTArrow(140, 202, 112, 202, c603.amber, 2.2))
  g.push(somTTxt(186, 62, 'seam', 11, c603.amber, 'start', '700'))
  g.push(somTTxt(186, 206, 'seam', 11, c603.amber, 'start', '700'))
  for (const x of [88, 113.2, 138.4, 163.6]) {
    g.push(somTDot(x, 58, c603.ink, 3.5))
    g.push(somTDot(x, 202, c603.ink, 3.5))
  }
  g.push(somTArrow(88, 236, 113.2, 236, c603.ink, 1.5), somTTxt(100, 254, 's = 28 mm', 11, c603.ink, 'middle', '700'))
  g.push(somTTxt(145, 276, 'flanges 100 × 20 + web 20 × 160', 12, c603.ink))
  // right: side view with the nail rows
  g.push(somTRect(380, 110, 260, 36, c603.panel, c603.ink))
  g.push(somTLine(390, 118, 630, 118, c603.green, 1.4, '5 4'), somTLine(390, 138, 630, 138, c603.green, 1.4, '5 4'))
  for (let i = 0; i < 10; i++) {
    const x = 396 + i * 25.2
    g.push(somTDot(x, 118, c603.ink, 3), somTDot(x, 138, c603.ink, 3))
  }
  g.push(somTArrow(440, 80, 440, 106, c603.red, 2.5), somTTxt(440, 74, 'V', 12, c603.red, 'middle', '700'))
  g.push(somTTxt(640, 96, 'nails rated F = 800 N', 11, c603.ink, 'end'))
  g.push(somTTxt(510, 164, 'nail rows at pitch s = 28 mm', 12, c603.ink))
  g.push(somTPill(510, 196, 'q at each seam = 27.4390244 kN/m', 12))
  g.push(somTPill(510, 232, 'capacity 28.5714286 ≥ 27.4390 — OK', 12))
  return somTSvg(680, 300, 'The WS10 built-up beam: a 100 by 20 flange and 20 by 160 web section with the two seams highlighted carrying 27.4390244 kN/m each, nails at 28 mm pitch in the side view, and the capacity check 28.5714286 against 27.4390 passing.', g)
}

const somTF6 = (): string => {
  const g: string[] = []
  // deck A: four-point register
  g.push(somTTxt(180, 28, 'FOUR-POINT — THE PLATEAU', 12, c603.ink))
  g.push(somTRect(60, 60, 240, 18, c603.panel, c603.ink))
  g.push(somTArrow(140, 38, 140, 56, c603.red, 2.2), somTArrow(220, 38, 220, 56, c603.red, 2.2))
  g.push(somTTxt(140, 34, '6 kN', 10.5, c603.red, 'middle', '700'), somTTxt(220, 34, '6 kN', 10.5, c603.red, 'middle', '700'))
  g.push(`<polygon points="80,96 68,112 92,112" fill="${c603.ink}"/>`, `<polygon points="280,96 268,112 292,112" fill="${c603.ink}"/>`)
  g.push(somTLine(50, 112, 310, 112, c603.ink, 2))
  g.push(somTPoly([[60, 132], [140, 116], [140, 126], [220, 126], [220, 136], [300, 136]], c603.teal, 2.2))
  g.push(somTTxt(52, 134, 'V', 11, c603.teal, 'middle', '700'))
  g.push(somTTxt(100, 112, '+6', 10.5, c603.mid), somTTxt(180, 124, '0', 10.5, c603.mid), somTTxt(260, 142, '−6', 10.5, c603.mid))
  g.push(somTPoly([[60, 174], [140, 150], [220, 150], [300, 174]], c603.amber, 2.2, 'rgba(217,119,6,0.18)'))
  g.push(somTTxt(52, 176, 'M', 11, c603.amber, 'middle', '700'))
  g.push(somTTxt(180, 146, 'M = 12 plateau', 11, c603.amber, 'middle', '700'))
  g.push(somTTxt(180, 200, 'M peaks where V = 0 — never together', 11, c603.ink))
  // deck B: cantilever
  g.push(somTTxt(500, 28, 'CANTILEVER — THE WALL', 12, c603.ink))
  g.push(somTRect(398, 52, 12, 26, c603.ink))
  g.push(somTRect(410, 60, 220, 18, c603.panel, c603.ink))
  g.push(somTArrow(620, 38, 620, 56, c603.red, 2.2), somTTxt(634, 46, 'P', 12, c603.red, 'start', '700'))
  g.push(somTRect(410, 116, 220, 10, 'rgba(5,150,105,0.18)', c603.teal, 2))
  g.push(somTTxt(520, 112, 'V = P constant', 10.5, c603.teal, 'middle', '700'))
  g.push(somTPoly([[410, 140], [630, 174], [410, 174]], c603.amber, 2.2, 'rgba(217,119,6,0.18)'))
  g.push(somTTxt(470, 150, 'M max at the wall', 10.5, c603.amber, 'start', '700'))
  g.push(somTTxt(500, 200, 'V and M peak together at the wall', 11, c603.ink))
  // bottom: the combined element
  g.push(somTLine(340, 12, 340, 206, c603.sep, 1.5, '6 5'))
  g.push(somTRect(315, 252, 50, 50, c603.white, c603.teal, 2.2))
  g.push(somTArrow(285, 262, 313, 262, c603.green, 2), somTArrow(395, 262, 367, 262, c603.green, 2))
  g.push(somTArrow(285, 292, 313, 292, c603.green, 2), somTArrow(395, 292, 367, 292, c603.green, 2))
  g.push(somTArrow(319, 258, 319, 286, c603.teal, 2), somTArrow(361, 286, 361, 258, c603.teal, 2))
  g.push(somTArrow(352, 248, 328, 248, c603.orange, 2), somTArrow(328, 306, 352, 306, c603.orange, 2))
  g.push(somTTxt(296, 254, 'σ', 12, c603.green, 'middle', '700'), somTTxt(340, 240, 'τ', 12, c603.orange, 'middle', '700'))
  g.push(somTTxt(340, 330, 'where both peak: σ and τ combine on one element', 12, c603.ink))
  return somTSvg(680, 345, 'The V and M pair map: in the four-point register the bending plateau sits where shear is zero so the stresses never peak together, in the cantilever both shear and moment peak at the wall, and there the bending and shearing stresses combine on a single element.', g)
}

// ------------------------------------------------------------------
// two solution figures (inline in exercises)
// ------------------------------------------------------------------
const somTSol1 = (): string => {
  const g: string[] = []
  g.push(somTRect(50, 25, 60, 120, c603.panel, c603.ink))
  g.push(`<rect x="50" y="25" width="60" height="30" fill="${c603.amber}" opacity="0.25"/>`)
  g.push(somTLine(40, 85, 120, 85, c603.tealInk, 1.6, '5 4'))
  g.push(somTTxt(34, 89, 'NA', 10.5, c603.tealInk, 'end', '700'))
  g.push(somTLine(44, 55, 116, 55, c603.red, 1.5, '4 3'))
  g.push(somTTxt(130, 58, 'cut at y = 40 mm', 11, c603.red, 'start', '700'))
  g.push(somTTxt(130, 76, '80 × 160 at V = 12 kN', 11, c603.mid, 'start'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 16; i++) {
    const yy = 25 + i * (125 / 16)
    const t = (yy - 85) / 60
    const tau = 1.40625 * (1 - t * t)
    pts.push([300 + 78.2222 * tau, yy])
  }
  g.push(somTLine(300, 20, 300, 150, c603.mid, 1.4), somTLine(300, 150, 540, 150, c603.mid, 1.4))
  g.push(somTPoly(pts, c603.teal, 2.4))
  g.push(somTDot(382.5, 55, c603.red, 4))
  g.push(somTTxt(394, 59, '1.0546875 MPa', 11, c603.ink, 'start', '700'))
  g.push(somTBadge(410, 85, 'max'))
  g.push(somTTxt(428, 89, '1.4062500', 11, c603.ink, 'start', '700'))
  g.push(somTTxt(300, 16, 'τ (MPa)', 11, c603.ink))
  g.push(somTTxt(520, 164, 'y (mm)', 10.5, c603.mid))
  g.push(somTPill(280, 172, 'parabola law: τ(y) = τmax (1 − y²/c²)', 11))
  return somTSvg(560, 190, 'Solution diagram for the 80 by 160 rectangle at 12 kN: the cut at 40 mm above the neutral axis with its Q region shaded, and the parabolic profile reading 1.0546875 MPa at the cut against the 1.4062500 MPa peak on the neutral axis.', g)
}

const somTSol2 = (): string => {
  const g: string[] = []
  g.push(somTRect(60, 25, 55, 11, c603.panel, c603.ink))
  g.push(somTRect(60, 119, 55, 11, c603.panel, c603.ink))
  g.push(somTRect(82, 36, 11, 88, c603.white, c603.ink))
  g.push(somTLine(56, 36, 120, 36, c603.amber, 2.5), somTLine(56, 119, 120, 119, c603.amber, 2.5))
  for (const x of [66, 81.4, 96.8, 112.2]) {
    g.push(somTDot(x, 36, c603.ink, 3))
    g.push(somTDot(x, 119, c603.ink, 3))
  }
  g.push(somTTxt(132, 40, 'q per seam', 11, c603.amber, 'start', '700'))
  g.push(somTTxt(132, 58, 'V = 6 kN fixed', 11, c603.mid, 'start'))
  g.push(somTRect(250, 70, 290, 30, c603.panel, c603.ink))
  g.push(somTLine(260, 78, 530, 78, c603.green, 1.3, '4 3'), somTLine(260, 92, 530, 92, c603.green, 1.3, '4 3'))
  g.push(somTTxt(530, 60, 'nails rated F = 600 N', 11, c603.ink, 'end'))
  for (let i = 0; i < 16; i++) {
    const x = 264 + i * 11
    g.push(somTDot(x, 78, c603.ink, 2.5), somTDot(x, 92, c603.ink, 2.5))
  }
  g.push(somTTxt(400, 118, 'nail rows at the seated pitch s = 20 mm', 11, c603.ink))
  g.push(somTPill(400, 140, 'q = 27.4390244 kN/m per seam', 11))
  g.push(somTPill(400, 172, 's raw = 21.8666667 → seat 20 mm', 11))
  return somTSvg(560, 190, 'Solution diagram for the built-up seam design with lighter nails: the seams carrying 27.4390244 kN/m each, nails sketched at 20 mm pitch, and the round-down from the raw spacing 21.8666667 mm to the seated 20 mm pitch.', g)
}

export const lessonSom603: Lesson = {
  id: 'som-shearing-stresses-shear-flow',
  number: '6.3',
  title: 'Shearing Stresses and Shear Flow',
  concepts: ['complementary shear', 'shear formula', 'first moment of area', 'shear flow', 'parabolic shear profile', 'web carries the shear', 'built-up beams', 'fastener spacing'],
  objectives: [
    'Derive τ = VQ/(It) from the sliding-layer argument and equilibrium of a slice',
    'Read the parabolic shear profile on a rectangle and the 1.5V/A identity',
    'See why the web carries the shear in an I-beam, and how the junction flow splits',
    'Convert shear flow q = VQ/I into fastener spacing with a round-down-for-safety pitch',
  ],
  prerequisites: ['som-section-modulus-beam-design'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'Why Bending Needs a Partner' },
    { kind: 'para', text: 'Lesson 6.1 earned the flexure formula on the pure-bending plateau of the carried register, and lesson 6.2 turned it into a design instrument. Both lessons leaned on one quiet fact: on the plateau between the two 6 kN loads, the shear force is exactly zero, so bending had the stage to itself. Real beams are not so polite. A beam under a single midspan load, a floor joist under furniture, a wing spar under lift — all carry a shear force V that varies along the span, and wherever V is alive it produces stresses of its own kind. This lesson names that partner stress, derives its formula honestly, and then reads the formula the way a designer reads it: where does τ peak, what does it cost, and how do we price the fasteners of a built-up beam from it.' },
    { kind: 'para', text: 'The physical entry point is a thought experiment you can literally perform with a stack of books. Lay four planks across two bricks and stand on the middle: the planks bend, and you can watch each interface slip — the planks slide lengthwise over one another, each layer stretching or shortening independently. Now glue the planks into one solid beam and stand again: the sliding has vanished, the beam is dramatically stiffer, and the glue is doing silent work holding the layers together. That silent work is horizontal shearing stress, and it is the entire subject of this lesson. Figure F1 draws the pair of experiments side by side so the intuition has a fixed address before any algebra arrives.' },
    { kind: 'figure', caption: 'Figure F1 — The sliding-layers thought experiment: the stack slips at every interface, the solid beam resists by internal shear', svg: somTF1() },
    { kind: 'para', text: 'Figure F1 is worth a slow read. On the left, the four planks under the load P show alternating slip arrows at each interface — near the supports the planks barely move relative to each other, while toward midspan the slip accumulates because the bending moment grows and the stretch difference between layers grows with it. On the right, the solid beam of identical size carries the same load with a smooth, much smaller deflection curve. Nothing about the material changed; what changed is that the bonded interfaces now transmit horizontal shear forces that force all layers to share one common strain geometry. The strength of those interfaces is not a detail — it is what makes a beam a beam rather than a leaf pile, and quantifying it is exactly what τ = VQ/(It) will do.' },
    { kind: 'callout', tone: 'insight', title: 'Shear is the partner, not the rival', text: 'Nothing in this lesson dethrones bending. On the carried register the ratio σ/τ at the busiest rectangle station (M 12 kN·m, V 6 kN) is 40.0 — bending dominates slender beams by an order of magnitude and more. Shear matters where bending loses leverage: short deep spans, thin webs, timber near its neutral axis, and the connections of built-up beams. Learn both stresses together and you hold the complete stress map of a beam.' },
    { kind: 'heading', text: 'Complementary Shear: The Bridge from Sliding to τ' },
    { kind: 'para', text: 'Cut a small square element out of the beam and ask what the shear force V demands of it. The vertical shear puts equal, opposite shear stresses on the element’s left and right faces, and that pair of forces forms a couple that would spin the element in place. Equilibrium refuses: an equal couple must act on the top and bottom faces, supplied by shear stresses of the same magnitude on those perpendicular planes. This is complementary shear — shear stress on any plane always arrives with an equal shear stress on the plane at right angles through the same point. The consequence for beams is enormous: the vertical shear V demanded by span equilibrium implies horizontal shear stresses between the layers, exactly the forces the sliding-plank experiment showed were missing. One formula will price both, because at every point the two are numerically the same.' },
    { kind: 'para', text: 'Now connect the sliding story to equilibrium in words before symbols. Take the slice of beam between x and x + dx, and isolate the part of it above a horizontal cut at height y. Bending stress acts on both end faces of that chunk, and the two faces carry different moments — M and M + dM — so the axial forces on them differ by a small net amount. Nothing else touches the chunk except the shear along the cut, so that shear must supply the difference. The net axial force is proportional to dM and to the first moment Q of the chunk’s area; the cut offers area t·dx to carry it. Divide the force by that area, let dx shrink, use dM/dx = V, and the shear formula appears. Figure F2 stages the whole argument with the element and the section side by side.' },
    { kind: 'figure', caption: 'Figure F2 — The anatomy of τ = VQ/(It): the slice, the complementary-shear element, and the Q region beyond the cut', svg: somTF2() },
    { kind: 'derivation', title: 'The Shear Formula, Earned from Equilibrium', statement: 'For a beam carrying shear force V, the shearing stress on a horizontal cut at height y through the section is τ(y) = VQ(y)/(It), where Q(y) is the first moment about the neutral axis of the area beyond the cut, I the whole-section second moment, and t the width of the cut.', steps: [
      { label: 'Cut the beam into a slice', formula: 'dM = V\\,dx', explanation: 'Between two neighbouring sections x and x + dx the bending moment changes from M to M + dM, and the definition of shear force gives that change: dM = V dx. This tiny difference is the engine of the whole derivation.' },
      { label: 'Bend the free body', formula: '\\sigma = \\frac{My}{I}', explanation: 'The chunk above the cut carries bending stress σ = My/I on each end face. Because M differs on the two faces, the axial resultants differ too — the far face pulls a little harder than the near one.' },
      { label: 'Sum the axial forces', formula: 'dF = \\frac{dM}{I}\\int y\\,dA', explanation: 'The net axial force on the free body is the stress difference integrated over the area beyond the cut. It cannot vanish, and the only thing touching the chunk across the cut is shearing force — so the shear must pay.' },
      { label: 'Name the integral Q', formula: 'Q(y) = \\int_{A(y)} y\\,dA', explanation: 'The integral is the first moment about the neutral axis of exactly the area beyond the cut — no more, no less. Q carries units of mm³ or m³, and it is zero wherever there is no area beyond the cut, which is why the outer fibres feel no shear.' },
      { label: 'Shear across the cut', formula: 'dF = \\tau\\,t\\,dx', explanation: 'The shearing force on the cut plane of width t and length dx is τ t dx. The step assumes τ is uniform across the width t — the approximation we examine honestly in the limits section, and which is excellent for narrow webs.' },
      { label: 'Solve for τ', formula: '\\tau = \\frac{dF}{t\\,dx} = \\frac{(dM/dx)\\,Q}{I\\,t} = \\frac{VQ}{It}', explanation: 'Assemble the pieces: divide the force by the cut area, invoke dM/dx = V, and the shear formula falls out. By complementary shear the horizontal value just derived equals the vertical value at the same point, so one formula prices both.' },
    ], result: 'τ = VQ/(It), with the flow form q = τt = VQ/I ready for built-up design.' },
    { kind: 'para', text: 'Read the formula one symbol at a time, because each has a design personality. V is the driver: halve the shear and every τ in the section halves. Q is geography — it measures how much area lies beyond your cut and how far that area’s centroid sits from the neutral axis, which is why τ vanishes at the outer fibres where there is nothing beyond. I is the whole-section second moment, already computed and trusted from lesson 6.2. And t is the local gatekeeper: it is the width of material your cut passes through, so it is the web width in the web and the flange thickness in the flange. Hold that last point firmly; it is the entire secret of the junction step that WS9 will reveal.' },
    { kind: 'formula', name: 'Shear formula', latex: '\\tau = \\dfrac{VQ}{It}', note: 'τ at a horizontal cut a distance y from the neutral axis: Q(y) is the first moment of the area beyond the cut, I the whole-section second moment, t the cut width.' },
    { kind: 'formula', name: 'Shear flow', latex: 'q = \\tau\\,t = \\dfrac{VQ}{I}', note: 'force per unit length along the beam — the currency of fastener, weld and glue-seam design. It does not contain t, which is why the same flow arrives at both sides of a junction with different stresses.' },
    { kind: 'terms', items: [
      { term: 'Shearing stress (τ)', def: 'Stress parallel to a cut surface, in MPa. In beams it exists because bending stress changes along the span; τ = VQ/(It) prices it at any cut through the section.' },
      { term: 'Complementary shear', def: 'Shear stress on any plane always comes with an equal shear stress on the perpendicular plane through the same point — the property that turns vertical beam shear into the horizontal layer-to-layer forces the sliding experiment demands.' },
      { term: 'First moment of area (Q)', def: 'The integral ∫ y dA taken over the area beyond the cut, about the neutral axis; units mm³ or m³. Zero at the outer fibres, maximum on the neutral axis of a symmetric section.' },
      { term: 'Shear formula', def: 'τ = VQ/(It): the working shear stress at a cut, with V the shear force, I the whole-section second moment, and t the local cut width. Assumes τ uniform across t.' },
      { term: 'Shear flow (q)', def: 'The stress integrated across the cut width: q = τt = VQ/I, a force per unit length along the beam (N/mm or kN/m). Discrete fasteners sized F and pitched s must satisfy s ≤ F/q.' },
      { term: 'Web', def: 'The vertical plate of an I- or T-section joining the flanges. It carries most of V because Q there stays large while the thickness t is small.' },
      { term: 'Flange', def: 'The horizontal plates at the extreme fibres of an I-section. They carry most of the bending but almost none of the shear; at the junction each flange receives exactly half the web’s flow.' },
      { term: 'Built-up beam', def: 'A section assembled from separate plates or timbers by nails, bolts, screws, welds or glue. The connections must deliver the seam flow q = VQ/I continuously, which sets their capacity-and-pitch design.' },
    ] },
    { kind: 'list', items: [
      'Compute I for the whole section about the neutral axis — reused unchanged from lesson 6.2.',
      'Find Q: the first moment about the neutral axis of the area beyond your cut, not the whole section.',
      'Read t: the width of material where the cut passes — web width in the web, flange thickness in the flange.',
      'Assemble τ = VQ/(It); keep V in N, Q in mm³, I in mm⁴ and t in mm so τ lands in N/mm² = MPa.',
      'Read the answer against the expected shape: zero at the fibres, parabola peaking on the neutral axis of a symmetric section.',
    ] },
    { kind: 'heading', text: 'The Rectangle: Reading the Parabola' },
    { kind: 'para', text: 'Time to feed the formula real numbers, and the honest choice is to reuse the carried register. The WS2 rectangle — 120 mm wide, 200 mm deep, the very section that earned σ = My/I in lesson 6.1 and its stress ladder in 6.2 — now sits in the left half of the four-point beam, where V = 6 kN, the left-half shear of the carried single-load register. The section constants ride over unchanged: I = 8.0e-5 m⁴ = 80.0e6 mm⁴ and A = 0.024 m². Every number below is pinned by the engine at the 7-decimal truth, quoted rather than recomputed. Watch the parabola emerge from five ordinary evaluations of one formula.' },
    { kind: 'example', title: 'Worked example — WS8: the rectangle at V = 6 kN', steps: [
      'Carry the register: rectangle 120 × 200 mm in the left half of the four-point beam, V = 6 kN; section constants I = 8.0e-5 m⁴ = 80.0e6 mm⁴, A = 0.024 m².',
      'Cut at the neutral axis: the area beyond is the half-section above it, so $Q(0) = b h^2/8 = 0.12 \\times 0.2^2/8 = 6.0\\times 10^{-4}$ m³.',
      'Apply the formula at the NA with t = b: τ = VQ/(It) = 6000 × 6.0e-4 / (8.0e-5 × 0.12) = 0.3750000 MPa.',
      'Check the identity: 1.5V/A = 1.5 × 6000/0.024 = 0.3750000 MPa — the same number by the shortcut, exactly as the rectangle promises.',
      'Walk the ladder upward stop: at y = +50 mm the area beyond is the 50 mm strip above the cut, Q = 4.5e-4 m³, giving τ = 0.2812500 MPa.',
      'Finish the ladder: at y = ±100 mm, the outer fibres, Q = 0 so τ = 0. The five readings 0 / 0.2812500 / 0.3750000 / 0.2812500 / 0 MPa trace the parabola of Figure F3.',
    ], answer: 'τmax = 0.3750000 MPa on the neutral axis, equal to 1.5V/A; ladder 0 / 0.2812500 / 0.3750000 / 0.2812500 / 0 MPa; the average V/A = 0.25 MPa sits at two-thirds of the peak.' },
    { kind: 'formula', name: 'Rectangle peak identity', latex: '\\tau_{\\max} = \\dfrac{1.5\\,V}{A}', note: 'exact for a solid rectangle: Q(NA) = bh²/8 and I = bh³/12 with t = b collapse the shear formula to 1.5 times the average V/A. For a solid circle the corresponding factor is 4/3.' },
    { kind: 'figure', caption: 'Figure F3 — The WS8 parabolic shear profile: the five-rung ladder 0 / 0.2812500 / 0.3750000 / 0.2812500 / 0 MPa', svg: somTF3() },
    { kind: 'para', text: 'Figure F3 is the picture to keep for life. The profile is a parabola: zero at both outer fibres, because there is no area beyond them and Q = 0; 0.2812500 MPa at ±50 mm where Q = 4.5e-4 m³; the peak 0.3750000 MPa exactly on the neutral axis, where Q is the full half-section moment bh²/8 = 6.0e-4 m³. The ladder is symmetric about the NA, and the average stress V/A = 0.25 MPa would draw a vertical chord that the parabola bulges above by exactly the factor 1.5. That geometry is not decoration — the peak-to-average identity 1.5V/A is exact for every solid rectangle, and it is the shortcut exams love: when only the peak is asked, skip Q entirely and quote the identity.' },
    { kind: 'para', text: 'One honest note before we leave the rectangle, because it mirrors lesson 6.1’s laboratory. Our V = 6 kN is the left-half shear; on the plateau between the loads V = 0, so the pure-bending stretch that carries M = 12 kN·m carries NO shear at all — bending and shear never peak together there. Where the section does both jobs at once, on the loaded halves, the numbers compare as σ/τ = 15.0/0.3750000 = 40.0: bending dominates this slender rectangle by a factor of forty. That ratio is why shear hides behind bending in most design checks — and why the ratio must be re-examined whenever a beam gets shorter, deeper, or thinner-webbed, the regimes where shear climbs toward parity.' },
    { kind: 'heading', text: 'The I-Beam: The Web Carries the Shear' },
    { kind: 'para', text: 'The rectangle taught the shape of the law; the I-beam teaches its economy. Our own I 200 × 100 × 12/8 — flanges 100 × 12, web 8 × 176, overall depth 200 mm — is dressed for bending: the flanges sit at the extreme fibres where σ = My/I pays best, which is precisely what lessons 6.1 and 6.2 asked of a section. But that same dress starves the middle, so the question flips: who carries V now? The carried shear is the same V = 6 kN that WS8 used, which makes the comparison brutally fair — same span, same loads, different cross-section. Work the ledger once and the I-beam’s division of labour falls out in a handful of lines.' },
    { kind: 'example', title: 'Worked example — WS9: the I-beam shear ledger', steps: [
      'Section: flanges 100 × 12 outside a web 8 × 176, overall depth 200 mm; V = 6 kN, the same carried shear as WS8.',
      'Section constant: I = (100 × 200³ − 92 × 176³)/12 = 24869717.3333 mm⁴ — the outer box minus the two side notches, both about the same neutral axis.',
      'Flange beyond the junction at y = 88 mm: area 100 × 12 = 1200 mm² with centroid 94 mm above the NA, so Q_flange = 1200 × 94 = 112800 mm³ = 1.128e-4 m³.',
      'Add half the web for the NA cut: half-web 176/2 × 8 = 704 mm² with centroid 44 mm gives 704 × 44 = 30976 mm³; Q_max = 112800 + 30976 = 143776 mm³ = 1.43776e-4 m³.',
      'Peak on the web: τ_web,max = VQ_max/(I·t_w) = 6000 × 143776/(24869717.3333 × 8) = 4.3358756 MPa.',
      'Junction, web side: same Q_flange but still t = 8: τ = 6000 × 112800/(24869717.3333 × 8) = 3.4017274 MPa.',
      'Junction, flange side: the flange-root horizontal shear uses the flange cut (Q = 12 × 50 × 94 = 56400 mm³) with t = 12: τ = 1.1339091 MPa — a real step, not a typo.',
      'The continuity identity: t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm and t_w·τ_w/2 = 8 × 3.4017274/2 = 13.6069 N/mm — each flange carries exactly HALF the junction flow.',
      'Design habit: A_web = 8 × 176 = 1408 mm², so V/A_web = 4.2613636 MPa and the factor τmax/(V/A_web) = 1.0174855 — inside the famous ~1.0 to 1.2 band.',
      'The bending partner: at M = 12 kN·m the same section bends to σmax = 48.2514531 MPa — bending still outruns shear here by more than ten to one.',
    ], answer: 'τ_web,max = 4.3358756 MPa at the neutral axis; junction step 3.4017274 MPa (web side) down to 1.1339091 MPa (flange root) with t_f·τ_f = t_w·τ_w/2 = 13.6069 N/mm; factor τmax/(V/A_web) = 1.0174855.' },
    { kind: 'figure', caption: 'Figure F4 — The WS9 profile: web parabola peaking at 4.3358756 MPa, the junction steps, the thin flange tails', svg: somTF4() },
    { kind: 'para', text: 'Figure F4 shows the I-beam’s answer. The web carries a parabola peaking at 4.3358756 MPa on the neutral axis — eleven times the rectangle’s peak for the same V — because the web is thin (t = 8 mm) while Q there is still huge. At each junction, y = ±88 mm, the curve steps: 3.4017274 MPa on the web side drops to 1.1339091 MPa in the flange root, because the gatekeeper t changes and the flange receives its flow on its own terms. Beyond the junction the flange tails are thin slivers dying to zero at the tips, where Q has nothing left to measure. The verdict is crisp: the web does essentially all the vertical shear work while the flanges, busy bending, barely help — the exact opposite of their bending roles, and the reason rolled sections are drawn the way they are.' },
    { kind: 'para', text: 'The junction step deserves its own paragraph, because it carries a beautiful continuity identity. The vertical flow arriving at the junction across the web is t_w·τ_w = 8 × 3.4017274 = 27.2138 N/mm; the two flanges split it, and each flange’s axial-force accumulation needs exactly half: t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm = t_w·τ_w/2. Flow cannot be lost at a joint line — what the web delivers, the flanges receive, one half each — and the identity is a free checksum in exams: compute any two of the three junction numbers and the third must close. It is also the seed of lesson 6.4, where the same flow bookkeeping, taken around an open section, will twist a channel loaded through the wrong point.' },
    { kind: 'para', text: 'Designers rarely recompute Q_max for standard rolled shapes, and the honest shortcut is worth celebrating. The web area is A_web = 8 × 176 = 1408 mm², so V/A_web = 4.2613636 MPa — within two percent of the true web peak 4.3358756 MPa. The ratio τmax/(V/A_web) = 1.0174855 sits inside the famous ~1.0 to 1.2 band that holds across the whole family of rolled I-sections: the web parabola is fat enough that its peak barely exceeds the web’s own average. The working habit is therefore: divide V by the WEB area, add up to twenty percent for the peak, and reserve the full VQ/(It) machinery for tapered or unusual builds. Mind the discipline — dividing by the total area 3808 mm² would under-report the peak by nearly a factor of three, a classic exam trap.' },
    { kind: 'table', caption: 'The WS9 junction ledger — every reading of Figure F4 at a glance', head: ['Location', 'Q (m³)', 't (mm)', 'τ (MPa)', 'How to read it'], rows: [
      ['Web at the neutral axis', '1.43776e-4', '8', '4.3358756', 'the peak of the web parabola'],
      ['Web at the junction (y = 88 mm)', '1.128e-4', '8', '3.4017274', 'the web side of the step'],
      ['Flange at the root', '5.64e-5', '12', '1.1339091', 'each flange carries half the junction flow'],
      ['Flange at the tip', '0', '12', '0', 'no area beyond the cut — the tail dies'],
    ] },
    { kind: 'heading', text: 'Shear Flow and Built-Up Beams' },
    { kind: 'para', text: 'Now convert stress into a currency a connection can spend. Multiply τ by the cut width t and the width cancels: q = τt = VQ/I — the shear flow, a force per unit length along the beam, in N/mm or kN/m. For a solid rolled beam this is bookkeeping; for a built-up beam it is the design quantity, because nails, bolts, welds and glue lines live exactly on the seams where q flows. A seam must transmit its flow continuously; discrete fasteners do it in instalments of capacity F spaced s apart, so the seam’s capacity per length is F/s and the design law is s ≤ F/q. The carried V = 6 kN gives Example WS10 a fair test of the whole chain, from section constant to seated pitch.' },
    { kind: 'example', title: 'Worked example — WS10: from shear flow to nail pitch', steps: [
      'Built-up section: flanges 100 × 20 nailed to a web 20 × 160, overall depth 200 mm. Section constant: I = 20 × 160³/12 + 2 × (100 × 20³/12 + 2000 × 90²) = 3.936e7 mm⁴.',
      'Flange first moment: Q_flange = 2000 × 90 = 180000 mm³ = 1.8e-4 m³.',
      'Shear flow at each seam: q = VQ/I = 6000 × 180000/39360000 = 27.4390244 N/mm = 27.4390244 kN/m — force per length along the seam.',
      'Raw spacing: nails rated F = 800 N each want s = F/q = 800/27.4390244 = 29.1555556 mm.',
      'Seat the pitch: round DOWN to 28 mm — rounding up would oversell the joint; the safe direction in fastener spacing is always down.',
      'Check the seated pitch: capacity per seam = 800/28 = 28.5714286 kN/m ≥ 27.4390 — OK with a visible margin.',
    ], answer: 'q = 27.4390244 kN/m at each seam; raw spacing s = 29.1555556 mm, seated pitch 28 mm, capacity 28.5714286 kN/m ≥ 27.4390 — OK.' },
    { kind: 'figure', caption: 'Figure F5 — The WS10 built-up beam: seam flow 27.4390244 kN/m, nails seated at 28 mm, capacity check closed', svg: somTF5() },
    { kind: 'para', text: 'Figure F5 assembles the WS10 verdict into one picture. Each seam carries 27.4390244 kN/m; nails rated 800 N satisfy the raw arithmetic at s = 29.1555556 mm, but the seated pitch is 28 mm — rounded DOWN, never up, because rounding up oversells a joint whose fasteners are already bought and counted. The check closes cleanly: capacity at 28 mm is 800/28 = 28.5714286 kN/m ≥ 27.4390, with a visible margin instead of a knife-edge. Two honest extensions complete the story: a glue line or continuous weld needs no pitch at all, only a seam whose allowable stress times its width delivers at least q; and where a symmetric build has two seams, each carries its own full q — the seams do not politely share one load. Round down for safety, and say so explicitly in the answer.' },
    { kind: 'table', caption: 'The three shear witnesses of seat 6.3, all fed by the carried V = 6 kN register', head: ['Witness', 'Section', 'Headline number', 'The lesson it teaches'], rows: [
      ['WS8', 'rectangle 120 × 200', 'τmax = 0.3750000 MPa = 1.5V/A', 'the parabola peaks on the NA and dies at the fibres'],
      ['WS9', 'I 200 × 100 × 12/8', 'τweb,max = 4.3358756 MPa; factor 1.0174855', 'the web carries the shear, the flanges the bending'],
      ['WS10', 'built-up 100 × 20 + 20 × 160', 'q = 27.4390244 kN/m; pitch 28 mm', 'shear flow prices the fasteners that bond a beam'],
    ] },
    { kind: 'heading', text: 'Where Bending and Shear Peak — and Where They Never Do' },
    { kind: 'figure', caption: 'Figure F6 — The V-M pair map: the plateau never co-peaks, the cantilever wall does, and there the stresses combine', svg: somTF6() },
    { kind: 'para', text: 'Figure F6 maps where the two stresses live along a span, and the map carries one deep lesson. In the four-point register the bending plateau — where M peaks at 12 kN·m — is exactly where V = 0: the section does its heaviest bending with no shear at all, which is what made lesson 6.1’s laboratory honest. In the cantilever with an end load sits the opposite extreme: V is constant along the span while M grows toward the wall, so at the wall both peak together and the element there must be checked for σ and τ acting simultaneously — the combined-stress territory that Mohr’s circle settles properly. Between these poles lie ordinary beams, where V and M are both alive but rarely co-maximized. The designer’s duty is to know which regime a beam is in before choosing which formula governs, and to say so in the check.' },
    { kind: 'callout', tone: 'warn', title: 'The average is not the peak', text: 'V/A is a bookkeeping average, not a stress at any particular point. On the rectangle the peak is 1.5 times it. On our I-beam the web peak is 1.0174855 times V/A_web — the habit of dividing V by the WEB area (never the whole area) lands within the ~1.0 to 1.2 band for standard rolled shapes. Dividing by the full I-beam area under-reports the peak by nearly a factor of three. In every answer, say which area you used.' },
    { kind: 'heading', text: 'The Honest Limits of τ = VQ/(It)' },
    { kind: 'para', text: 'State the approximations honestly, because τ = VQ/(It) is a workhorse, not a theorem of the same exactness as σ = My/I. The derivation assumed τ uniform across the cut width t, which is excellent for narrow rectangles and web plates and progressively wrong for wide flanges — which is why flange behaviour is read with the horizontal-cut variant that produced 1.1339091 MPa. Thin-walled theory sharpens the same assumption: in open thin sections the flow q = VQ/I runs along the walls, a picture lesson 6.4 exploits to find the shear centre. Real sections also warp under shear — plane sections stop staying perfectly plane — but the effect on ordinary-span bending results is negligible. None of these caveats move the exam numbers; all of them mark where the formula’s honesty ends.' },
    { kind: 'para', text: 'Finally, know when shear governs at all. Slender beams — span-to-depth above roughly ten — die by bending first, as the σ/τ = 40.0 witness showed. Shear climbs as spans shorten, webs thin, or material concentrates near the neutral axis: short deep beams, I-beam webs under heavy point loads, and timber, which is weakest in horizontal shear along the grain exactly where τ peaks — timber codes check 1.5V/A near the supports, not σ at midspan. Shear deformation also adds a small extra deflection, usually a few percent of the bending sag at ordinary proportions. The complete beam check is therefore a pair: bending at the peak-M station, shear at the peak-V station — and those two stations rarely coincide, exactly as Figure F6 promised.' },
    { kind: 'callout', tone: 'exam', title: 'What exams ask from 6.3', text: 'Four question families dominate this lesson. Compute τ at a named cut, which really means produce Q honestly. State and use the 1.5V/A identity on rectangles, and the 4/3 variant on circles. Find the junction step in an I-beam and justify t_f·τ_f = t_w·τ_w/2. And size fastener pitch from q = VQ/I with an explicit round-down. Sketch the profile in every answer — examiners reward the parabola shape, the zero-fibre ends and the junction step as much as the number itself.' },
    { kind: 'exercises', title: 'Exercises — Shearing Stresses and Shear Flow', sets: [
      { level: 'L1', questions: [
        { q: 'Why does the flexure formula σ = My/I need a partner stress the moment the shear force V stops being zero? Name the partner and state the mechanism in two sentences.', solution: [
          'State the gap: σ = My/I was earned on the pure-bending plateau where V = 0, and nothing in its derivation ever mentions V.',
          'Take a slice dx: the bending moment changes by dM = V dx across it, so the axial forces on the two end faces of the chunk above any horizontal cut no longer balance.',
          'Name the partner: only shearing stress on the cut can carry that difference, and by complementary shear the same τ appears on the vertical planes — one formula, τ = VQ/(It), prices both.',
          'Hence: bending stress that VARIES along the span forces a shear partner; where M is constant, the partner is unemployed.',
        ], answer: 'The partner is shearing stress τ = VQ/(It): a span-wise change dM = V dx unbalances the axial forces on any free body, and shear on the horizontal cut — equal on vertical planes by complementary shear — restores equilibrium.' },
        { q: 'At the outer fibre of ANY symmetric section, what is τ and why? Give the general reason, not just the rectangle case.', solution: [
          'The reason lives in Q, not in the shape: at the outer fibre there is no area beyond the cut.',
          'Zero area means Q = ∫ y dA over nothing = 0, and τ = VQ/(It) collapses to zero no matter how large V, I or t are.',
          'Check the physics against the bending picture: the outer fibres carry the largest σ yet no shear at all — the peak shear lives on the neutral axis, where Q is the full half-section moment.',
        ], answer: 'τ = 0 at the outer fibres: with no area beyond the cut, Q = 0, so τ = VQ/(It) = 0 there regardless of V or of the section shape.' },
        { q: 'State the 1.5V/A identity for a solid rectangle and say exactly when it is legitimate. For which other common shape does a fixed factor replace the Q computation?', solution: [
          'Derive the factor once: Q(NA) = bh²/8 and I = bh³/12 with t = b, so τmax = V(bh²/8)/(bh³/12 · b) = 12V/(8bh) = 1.5V/A.',
          'Legitimacy: exact for ANY solid rectangle at the neutral axis — the identity collapses the parabola, it does not approximate it.',
          'Guard the meaning: V/A is the average, the peak is 1.5 times it; using 1.5V/A on I-beams or built-ups is wrong — those need the V/A_web habit or the full VQ/(It).',
          'The other shape: a solid circle carries τmax = 4V/(3A) on its neutral axis — the 4/3 identity.',
        ], answer: 'τmax = 1.5V/A is exact for any solid rectangle at the NA; a solid circle’s factor is 4/3. The identity never applies to I-shapes or built-up sections.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A timber joist 80 mm × 160 mm carries V = 12 kN at a section. Find τmax and the average V/A, and give their ratio.', solution: [
          'Area: A = 80 × 160 = 12800 mm².',
          'Identity: τmax = 1.5V/A = 1.5 × 12000/12800 = 1.4062500 MPa.',
          'Average: V/A = 12000/12800 = 0.9375000 MPa.',
          'Ratio: 1.4062500/0.9375000 = 1.5 — the rectangle identity recovered from two numbers.',
        ], answer: 'τmax = 1.4062500 MPa on the neutral axis, V/A = 0.9375000 MPa, ratio exactly 1.5.' },
        { q: 'The same 80 × 160 joist: find τ at a point 40 mm above the neutral axis, and check the answer against the parabola law τ(y) = τmax(1 − y²/c²).', figures: [{ caption: 'The 80 × 160 rectangle at V = 12 kN: the cut at y = 40 mm with its Q region, and the parabolic profile reading 1.0546875 MPa at the cut against the 1.4062500 MPa peak.', svg: somTSol1() }], solution: [
          'Constants: I = bh³/12 = 80 × 160³/12 = 2.7306667e7 mm⁴.',
          'Q beyond the cut at y = 40: the strip above it is 80 × 40 = 3200 mm² with centroid 60 mm above the NA, so Q = 3200 × 60 = 192000 mm³ = 1.92e-4 m³.',
          'Formula: τ = VQ/(It) = 12000 × 192000/(27306666.6667 × 80) = 1.0546875 MPa.',
          'Parabola check: c = h/2 = 80 mm, so τ(y) = 1.4062500 × (1 − 40²/80²) = 1.4062500 × 0.75 = 1.0546875 MPa — both roads agree exactly.',
        ], answer: 'τ at y = 40 mm is 1.0546875 MPa, matching the parabola law 1.4062500 × (1 − y²/80²).' },
        { q: 'A 150 mm × 300 mm timber beam carries V = 20 kN near a support. Compute τmax and V/A, and state which number a timber code checks and why.', solution: [
          'Area: A = 150 × 300 = 45000 mm².',
          'Average: V/A = 20000/45000 = 0.4444444 MPa.',
          'Peak: τmax = 1.5 × 0.4444444 = 0.6666667 MPa on the neutral axis.',
          'Why the code cares: timber splits along the grain, and the grain runs lengthwise — the horizontal shear on the NA plane IS the splitting mode, so the code checks the PEAK 0.6666667 MPa near the supports, where V is largest, against the parallel-to-grain allowable.',
        ], answer: 'τmax = 0.6666667 MPa and V/A = 0.4444444 MPa; timber is checked at the horizontal-shear peak because shear along the grain is its splitting failure mode.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-derive the WS9 web peak from parts: for the I 200 × 100 × 12/8 at V = 6 kN, compute the half-web contribution to Q, then Q_max, then τ_web,max. (I = 24869717.3333 mm⁴ and Q_flange = 1.128e-4 m³ are pinned by the engine.)', solution: [
          'Half-web geometry: area 176/2 × 8 = 704 mm² with centroid 44 mm above the neutral axis.',
          'Contribution: 704 × 44 = 30976 mm³.',
          'Total: Q_max = 112800 + 30976 = 143776 mm³ = 1.43776e-4 m³ — the engine-pinned value.',
          'Peak: τ = VQ_max/(I·t_w) = 6000 × 143776/(24869717.3333 × 8) = 4.3358756 MPa.',
          'Read it honestly: the flange supplies 78.5% of Q_max — the parabola is fed mostly from the extreme fibres, yet the peak stress lives in the thin middle where t = 8 mm.',
        ], answer: 'Q_half-web = 30976 mm³; Q_max = 143776 mm³ = 1.43776e-4 m³; τ_web,max = 4.3358756 MPa.' },
        { q: 'Junction checksum: using the pinned WS9 readings (τ_web at the junction 3.4017274 MPa on the web side, τ_f at the flange root 1.1339091 MPa), verify the continuity identity t_f·τ_f = t_w·τ_w/2 numerically, and explain why it must hold for any symmetric I-build.', solution: [
          'Web-side flow: t_w·τ_w = 8 × 3.4017274 = 27.2138 N/mm arriving across the junction plane.',
          'Each flange takes half: t_w·τ_w/2 = 13.6069 N/mm.',
          'Flange-side flow: t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm — the two roads agree at the pinned roundings (13.6069092 against 13.6069096).',
          'Why it must hold: the flange’s axial-force accumulation rate at the root IS the flow delivered across the junction; flow cannot pile up at a joint line, and symmetry splits the web’s delivery equally between the two flanges. It is conservation of shear flow.',
        ], answer: 't_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm = t_w·τ_w/2 = 8 × 3.4017274/2 — the identity closes; it is conservation of shear flow at the junction.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design a bolted seam: flanges 120 × 20 bolted to a web 20 × 160 (overall depth 200 mm) with V = 8 kN. Compute I about the NA, the seam flow q, the raw bolt spacing for bolts rated 900 N, and seat a safe pitch.', solution: [
          'Constants: I = 20 × 160³/12 + 2 × (120 × 20³/12 + 2400 × 90²) = 6826666.6667 + 39040000 = 4.5866667e7 mm⁴.',
          'Flange first moment: Q_flange = 2400 × 90 = 216000 mm³ = 2.16e-4 m³.',
          'Seam flow: q = VQ/I = 8000 × 216000/45866666.6667 = 37.6744186 N/mm = 37.6744186 kN/m.',
          'Raw spacing: s = F/q = 900/37.6744186 = 23.8888889 mm.',
          'Seat the pitch DOWN to 22 mm — rounding up would oversell the joint; capacity = 900/22 = 40.9090909 kN/m ≥ 37.6744 — OK.',
        ], answer: 'I = 4.5866667e7 mm⁴; q = 37.6744186 kN/m; raw spacing 23.8888889 mm, seated pitch 22 mm, capacity 40.9090909 kN/m ≥ 37.6744 — OK.' },
        { q: 'The WS10 seam under a lighter nail: the seam flow q = 27.4390244 kN/m is pinned by the engine, but the nails are rated 600 N. Find the raw spacing, seat a safe pitch, and verify the capacity. (Solution figure attached.)', figures: [{ caption: 'The WS10 seam with 600 N nails: flow 27.4390244 kN/m per seam, rows at the seated 20 mm pitch, the raw 21.8666667 mm rounded down.', svg: somTSol2() }], solution: [
          'Raw spacing: s = F/q = 600/27.4390244 = 21.8666667 mm.',
          'Seat the pitch DOWN to 20 mm — the safe direction is always down.',
          'Verify: capacity per seam = 600/20 = 30.0000000 N/mm = 30.0000000 kN/m ≥ 27.4390244 — OK with a clear margin.',
          'Compare with the 800 N seating: heavier fasteners bought the 28 mm pitch; lighter ones pay for it with density — same flow, smaller s.',
        ], answer: 's raw = 600/27.4390244 = 21.8666667 mm, seated pitch 20 mm, capacity 30.0000000 kN/m ≥ 27.4390244 — OK.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The glue verdict: for the WS10 build (q = 27.4390244 kN/m per seam, seam width 20 mm), a contact adhesive is rated 0.35 MPa in shear. Can the glued joint replace the nails? Quantify, then give the two honest remedies.', solution: [
          'Continuous-connector law: allowable flow = allowable stress × seam width = 0.35 × 20 = 7 N/mm = 7 kN/m.',
          'Compare: is 7 kN/m ≥ 27.4390244 kN/m? No — the glue delivers barely a quarter of what each seam must carry, short by a factor 27.4390244/7 = 3.92.',
          'Remedy one: upgrade to a structural adhesive or weld with allowable ≥ 27.4390244/20 = 1.3720 MPa on the 20 mm seam.',
          'Remedy two: keep discrete fasteners — the nailed pitch already closes (28.5714286 ≥ 27.4390 at 28 mm), or thicken the seam contact if glue is mandatory.',
        ], answer: 'No: the glue delivers 7 kN/m against the required 27.4390244 kN/m — short by a factor of 3.92. Remedies: an adhesive/weld of at least 1.3720 MPa on the 20 mm seam, or keep the nailed 28 mm pitch design.' },
        { q: 'Factor hunt: for a solid circle of diameter 200 mm carrying V = 6 kN, compute τmax from Q_max = 2r³/3, then the average V/A, and the factor τmax/(V/A). Compare with the rectangle’s 1.5 and say why the factors differ.', solution: [
          'Constants: r = 100 mm; A = π r² = 31415.9265359 mm²; I = π d⁴/64 = 78539816.3397 mm⁴; the NA cut width t = d = 200 mm.',
          'Peak: Q_max = 2r³/3 = 666666.6667 mm³, so τ = VQ/(It) = 6000 × 666666.6667/(78539816.3397 × 200) = 0.2546479 MPa.',
          'Average: V/A = 6000/31415.9265359 = 0.1909859 MPa.',
          'Factor: 0.2546479/0.1909859 = 1.3333333 = 4/3 exactly — the circle’s identity.',
          'Comment: the circular profile is a fatter, blunter parabola than the rectangle’s — more area bunched near the peak averages the flow better, so the peak sits only 4/3 above the mean instead of 1.5.',
        ], answer: 'τmax = 0.2546479 MPa, V/A = 0.1909859 MPa, factor exactly 4/3 = 1.3333333 — the circle’s blunter identity against the rectangle’s 1.5.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Prove the parabola law: for a solid rectangle b × h carrying shear V, show that τ(y) = (1.5V/A)(1 − 4y²/h²) with y measured from the neutral axis. Then show that for ANY symmetric I-build the junction identity t_f·τ_f = t_w·τ_w/2 follows from conservation of shear flow plus symmetry.', solution: [
          'Rectangle Q(y): beyond a cut at height y the strip has area b(h/2 − y) and centroid (h/2 + y)/2, so Q = b(h²/4 − y²)/2 = b(h²/8 − y²/2).',
          'Assemble: τ = VQ/(It) with I = bh³/12 and t = b gives τ = V(b(h²/8 − y²/2))/(bh³/12 · b) = (V/bh)(1.5 − 6y²/h²) = (1.5V/A)(1 − 4y²/h²).',
          'Read the law: at y = ±h/2 the bracket vanishes — τ = 0 at the fibres; at y = 0 the full 1.5V/A stands; the profile is a parabola symmetric about the NA.',
          'Junction part, one line of bookkeeping: the slice argument prices the flange’s axial-force accumulation as dF/dx = (V/I)·Q_f, and the SAME expression is the web’s vertical flow at the junction, t_w·τ_w = VQ_f/I.',
          'Symmetry closes it: the two flanges are identical mirrors, so the delivery splits equally, and each flange’s accumulation is its own t_f·τ_f. Hence t_f·τ_f = t_w·τ_w/2 for ANY symmetric I-build — dimensions enter the stresses, never the split.',
        ], answer: 'τ(y) = (1.5V/A)(1 − 4y²/h²): a symmetric parabola, zero at y = ±h/2 and peak 1.5V/A on the NA; and t_f·τ_f = t_w·τ_w/2 holds for any symmetric I-build by conservation of flow plus symmetry.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Quiz — Shearing Stresses and Shear Flow', items: [
      { q: 'For a solid rectangular section b × h carrying shear force V, the maximum shearing stress equals…', options: [
        'V/A exactly — the average stress across the section',
        '2V/A, and it occurs at the outer fibres',
        '1.33V/A — the circle’s factor applied to a rectangle',
        'VQ/(It) evaluated at the outer fibre, where Q is largest',
        '1.5V/A, on the neutral axis',
      ], answer: 4, explain: 'Q(NA) = bh²/8 and I = bh³/12 with t = b collapse the shear formula to τmax = 12V/(8bh) = 1.5V/A, and the peak sits on the neutral axis — the rectangle identity used by WS8. V/A alone is the average, only two-thirds of the peak. Option 1 fails twice: the peak is 1.5×, not 2×, and it lives on the NA, not the fibres. Option 2 borrows the circle’s 4/3 identity, which does not govern a rectangle. Option 3 errs at the end: at the outer fibre there is no area beyond the cut, so Q = 0 and τ = 0 there — Q is largest at the NA, not at the fibre.' },
      { q: 'In the WS9 I-beam (τ_web,max = 4.3358756 MPa against a flange root of 1.1339091 MPa), the web carries almost all of the shear because…', options: [
        'the web has the largest cross-sectional area of the section',
        'the flanges are thinner than the web, so their stresses saturate first',
        'Q is largest near the flange tips, where the bending stress peaks',
        'I enters the denominator, and I is smallest at the neutral axis',
        'at the web the large Q of flange-plus-half-web meets the small thickness t = 8 mm, so VQ/(It) peaks there while the flange tails die toward Q = 0 at the tips',
      ], answer: 4, explain: 'The formula divides Q by t: on the web, Q is near its maximum (flange plus half-web = 1.43776e-4 m³) while t is only 8 mm, so τ peaks at 4.3358756 MPa; in the flanges the area beyond a cut shrinks to nothing at the tips, so Q → 0 and the tails die. Option 0 is factually false — the flanges own most of the area (3808 mm² in total). Option 1 inverts the roles: the flanges are THICKER in the cut direction where it matters, and their low stress comes from small Q, not saturation. Option 3 is backwards: I is a constant of the whole section, the same at every height. Option 2 misreads Q — at the flange tips there is no area beyond the cut, so Q = 0 there.' },
      { q: 'Shear flow q = VQ/I — not the stress τ — is the right currency for fastener design because…', options: [
        'q equals the total shear force V carried by the beam',
        'q is a force per unit length along the seam, so fasteners of capacity F spaced s apart supply F/s per length, and the design law is s ≤ F/q',
        'q is a stress, and fasteners are rated by an allowable stress',
        'q doubles wherever the section width t changes',
        'q is independent of V, so it is fixed by geometry alone',
      ], answer: 1, explain: 'A seam must deliver VQ/I continuously per unit length, while discrete fasteners repay it in instalments of capacity F every s millimetres — so the design law is F/s ≥ q, exactly how WS10 closed 800/28 = 28.5714286 ≥ 27.4390244 kN/m. Option 0 confuses a force with a force-per-length: q is V spread along the beam, not V itself. Option 2 mislabels the quantity — q is in N/mm, not MPa, so comparing it to a fastener stress is a unit error. Option 3 invents a doubling rule: the STRESS steps when t changes, but q = VQ/I contains no t at all and stays continuous. Option 4 drops the driver: q scales linearly with V, so geometry alone fixes nothing.' },
      { q: 'On the four-point plateau of the carried register (M = 12 kN·m constant, V = 0), the section…', options: [
        'carries peak bending and peak shear together — the worst-case station',
        'still carries shear τ = 1.5V/A with V = M/L substituted',
        'carries NO shear at all — bending and shear never peak together there',
        'carries a flattened constant shear of 0.3750000 MPa everywhere',
        'carries double the junction flow because M is maximum',
      ], answer: 2, explain: 'Every shear reading scales with V: with V = 0, VQ/(It) = 0 at every cut, so the plateau does pure bending only — the fact that made the 6.1 laboratory honest, and the honest note of WS8. Option 0 describes the cantilever wall from Figure F6, the opposite regime. Option 1 invents a substitution: M/L is not a shear force, and no formula feeds M into τ. Option 3 freezes the WS8 peak: 0.3750000 MPa belongs to the loaded halves where V = 6 kN, and on the plateau it is exactly zero. Option 4 breaks continuity: junction flow is VQ/I, and V = 0 ends the flow rather than doubling it.' },
      { q: 'At the flange-web junction of the WS9 I-beam, each flange carries…', options: [
        'the entire junction flow t_w·τ_w, since the flange is wider than the web',
        'none of the junction flow — the flange carries only bending',
        'one third of the junction flow, split among flange, web and fillet',
        'exactly half: t_f·τ_f = t_w·τ_w/2 = 13.6069 N/mm — the q-continuity identity',
        'a share proportional to the flange’s area rather than to its position',
      ], answer: 3, explain: 'Flow cannot pile up at a joint line: the web delivers t_w·τ_w = 8 × 3.4017274 = 27.2138 N/mm across the junction, symmetry splits it equally between the two identical flanges, and each flange’s accumulation t_f·τ_f = 12 × 1.1339091 = 13.6069 N/mm closes the identity. Option 0 hands one flange the whole delivery, leaving nothing for its twin. Option 1 contradicts the ledger — the flange root carries 1.1339091 MPa of horizontal shear. Option 2 invents a third recipient: there is no separate flow bank in the fillet, the split is halves. Option 4 confuses areas with the flow bookkeeping — the split is set by symmetry, not by area shares.' },
    ] },
  ],
}
