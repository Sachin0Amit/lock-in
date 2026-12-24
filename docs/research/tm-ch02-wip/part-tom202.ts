import type { Block, Lesson } from '../../../src/data/library/types'

// seat 2.2 (tom202), ENG RUN 39, fast-tier retry — theory-of-machines ch.2
// 'Velocity Images and Worked Mechanisms'. Every number rides
// pin_check_tm2.py 110/110 ALL GREEN at engine truth exactly (the carried
// four-bar polygon, the Mehmke three reads, the slider-crank polygon, the
// two midpoint images), SOURCE_LOG eng-tm-ch02-ground, helper family tomF
// (c202, f202). STUDY-NEVER-REPRODUCE absolute: no book sentence, figure or
// example appears here — the registers 150/60/120/100 @ 120 rpm and
// 50/200 @ 20 rad/s are OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomF — palette c202, font f202 (seat 2.2 only)
// ------------------------------------------------------------------
const c202 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f202 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomFTxt = (x: number, y: number, s: string, size = 13, color = c202.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomFLine = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomFCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFDot = (x: number, y: number, color = c202.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomFPoly = (pts: [number, number][], color = c202.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFArrow = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomFLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomFBadge = (cx: number, cy: number, label: string): string =>
  tomFCirc(cx, cy, 11, c202.panel, c202.ink, 1.5) + tomFTxt(cx, cy + 3.5, label, 10.5, c202.ink, 'middle', '700')
const tomFPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c202.panel}" stroke="${c202.ink}" stroke-width="1.5"/>` + tomFTxt(cx, y + size + 4, s, size, c202.ink, 'middle', '700')
}
const tomFHalo = (x: number, y: number, s: string, size = 13, color = c202.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomBF1..tomBF6 (all coordinates code-computed from the
// pinned registers; polygon scale 200 px per m/s unless stated)
// ------------------------------------------------------------------
const tomBF1 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE FOUR-BAR VELOCITY POLYGON — TO SCALE AT 200 PX PER M/S', 11.5, c202.ink))
  // left panel: the configuration, scale 1.2 px/mm, A at (70, 345)
  g.push(tomFLine(55, 345, 265, 345, c202.ink, 3))
  g.push(tomFLine(70, 345, 64, 353, c202.sep, 1.5))
  g.push(tomFLine(88, 345, 82, 353, c202.sep, 1.5))
  g.push(tomFLine(106, 345, 100, 353, c202.sep, 1.5))
  g.push(tomFLine(232, 345, 226, 353, c202.sep, 1.5))
  g.push(tomFLine(250, 345, 244, 353, c202.sep, 1.5))
  g.push(tomFLine(70, 345, 223.71, 78.76, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(250, 345, 223.71, 78.76, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(70, 345, 106, 282.65, c202.teal, 3.5))
  g.push(tomFLine(106, 282.65, 238.21, 225.58, c202.amber, 3.5))
  g.push(tomFLine(238.21, 225.58, 250, 345, c202.teal, 3.5))
  g.push(tomFDot(70, 345, c202.ink, 3.5))
  g.push(tomFDot(106, 282.65, c202.ink, 3.5))
  g.push(tomFDot(238.21, 225.58, c202.ink, 3.5))
  g.push(tomFDot(250, 345, c202.ink, 3.5))
  g.push(tomFDot(223.71, 78.76, c202.red, 4))
  g.push(tomFHalo(58, 360, 'A', 11))
  g.push(tomFHalo(96, 272, 'B', 11))
  g.push(tomFHalo(252, 222, 'C', 11))
  g.push(tomFHalo(262, 360, 'D', 11))
  g.push(tomFHalo(238, 70, 'I13', 11, c202.red, 'start'))
  g.push(tomFTxt(170, 398, 'the configuration at θ = 60° — the link triangle B, C, I13', 10.5, c202.mid))
  // right panel: the polygon, pole o(600,240), b(469.41,164.60), c(505.95,249.27)
  g.push(tomFLine(465.6, 253.3, 709.5, 229.2, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(445.63, 109.5, 521.8, 286.0, c202.sep, 1.5, '5 4'))
  g.push(tomFArrow(600, 240, 469.41, 164.6, c202.teal, 2.5))
  g.push(tomFArrow(600, 240, 505.95, 249.27, c202.amber, 2.5))
  g.push(tomFArrow(469.41, 164.6, 505.95, 249.27, c202.orange, 2.2))
  g.push(tomFDot(600, 240, c202.ink, 4))
  g.push(tomFDot(469.41, 164.6, c202.ink, 4))
  g.push(tomFDot(505.95, 249.27, c202.ink, 4))
  g.push(tomFHalo(612, 258, 'o', 12))
  g.push(tomFHalo(450, 154, 'b', 12))
  g.push(tomFHalo(494, 266, 'c', 12))
  g.push(tomFHalo(540, 310, 'ob = vB = 0.7539822 m/s — the crank pin absolute velocity', 11.5, c202.teal))
  g.push(tomFHalo(540, 330, 'oc = vC = 0.4724967 m/s — the rocker pin absolute velocity', 11.5, c202.amber))
  g.push(tomFHalo(540, 350, 'bc = |vC/B| = 0.4611714 m/s — the coupler velocity image', 11.5, c202.orange))
  g.push(tomFHalo(540, 370, 'a ≡ o: A is a ground pin, so its image sits on the pole', 11.5, c202.ink))
  return tomFSvg(760, 430, 'The four-bar velocity polygon drawn to scale at 200 pixels per metre per second: on the left the configuration at sixty degrees with the link triangle B, C, I13 and dashed instant-centre lines, on the right the polygon with pole o, the teal vector ob of 0.7539822 metres per second, the amber vector oc of 0.4724967 metres per second, the orange image side bc of 0.4611714 metres per second, and the dashed construction lines meeting at c.', g)
}

const tomBF2 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'WHY vBA IS ALWAYS PERPENDICULAR TO AB — THE RIGIDITY ARGUMENT', 11.5, c202.ink))
  g.push(tomFTxt(150, 48, '1 · THE RIGID LINK', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(80, 160, 230, 130, c202.teal, 4))
  g.push(tomFDot(80, 160, c202.ink, 3.5))
  g.push(tomFDot(230, 130, c202.ink, 3.5))
  g.push(tomFTxt(68, 175, 'A', 11))
  g.push(tomFTxt(242, 122, 'B', 11))
  g.push(tomFPill(155, 215, 'AB = constant, always', 11))
  g.push(tomFTxt(380, 48, '2 · THE ALONG-LINK PART MUST VANISH', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(300, 175, 470, 175, c202.ink, 3.5))
  g.push(tomFDot(300, 175, c202.ink, 3.5))
  g.push(tomFDot(470, 175, c202.ink, 3.5))
  g.push(tomFTxt(288, 180, 'A', 11))
  g.push(tomFTxt(482, 180, 'B', 11))
  g.push(tomFArrow(470, 175, 430, 100, c202.orange, 2.5))
  g.push(tomFHalo(424, 90, 'vBA', 11, c202.orange))
  g.push(tomFLine(470, 175, 430, 175, c202.red, 2, '4 3'))
  g.push(tomFLine(444, 169, 456, 181, c202.red, 1.6))
  g.push(tomFLine(456, 169, 444, 181, c202.red, 1.6))
  g.push(tomFTxt(450, 198, 'along AB → 0', 10, c202.red))
  g.push(tomFLine(430, 175, 430, 100, c202.green, 2, '4 3'))
  g.push(tomFTxt(390, 140, 'ω·AB survives', 10, c202.green))
  g.push(tomFTxt(380, 225, 'rigidity: AB fixed ⟹ no sliding along the link', 10, c202.mid))
  g.push(tomFTxt(630, 48, '3 · THE PERPENDICULAR READ', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(545, 170, 675, 125, c202.teal, 3.5))
  g.push(tomFDot(545, 170, c202.ink, 3.5))
  g.push(tomFDot(675, 125, c202.ink, 3.5))
  g.push(tomFTxt(533, 185, 'A', 11))
  g.push(tomFTxt(687, 118, 'B', 11))
  g.push(tomFArrow(675, 125, 653.7, 63.6, c202.orange, 2.5))
  g.push(tomFHalo(610, 78, 'vBA = ω · AB', 11, c202.orange))
  g.push(tomFPill(630, 205, 'vBA = ω · AB ⟂ AB, always', 11))
  return tomFSvg(760, 260, 'Three panels proving the perpendicular read: a rigid link whose length is constant, a relative velocity decomposed with the along-link part crossed out to zero because rigidity forbids sliding, and the surviving perpendicular component of magnitude omega times AB drawn on an inclined link.', g)
}

const tomBF3 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'MEHMKE VELOCITY IMAGE — THE POLYGON TRIANGLE IS THE LINK TRIANGLE, ROTATED 90°, SCALED BY ω3', 11.5, c202.ink))
  g.push(tomFTxt(120, 45, 'THE LINK TRIANGLE (MM)', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(45, 290, 240, 290, c202.ink, 3))
  g.push(tomFLine(60, 290, 54, 298, c202.sep, 1.5))
  g.push(tomFLine(84, 290, 78, 298, c202.sep, 1.5))
  g.push(tomFLine(108, 290, 102, 298, c202.sep, 1.5))
  g.push(tomFLine(204, 290, 198, 298, c202.sep, 1.5))
  g.push(tomFLine(228, 290, 222, 298, c202.sep, 1.5))
  g.push(tomFLine(60, 290, 200.91, 45.95, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(225, 290, 200.91, 45.95, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(93, 232.84, 214.19, 180.53, c202.amber, 3))
  g.push(tomFLine(214.19, 180.53, 200.91, 45.95, c202.green, 3))
  g.push(tomFLine(200.91, 45.95, 93, 232.84, c202.orange, 3))
  g.push(tomFDot(60, 290, c202.ink, 3))
  g.push(tomFDot(225, 290, c202.ink, 3))
  g.push(tomFDot(93, 232.84, c202.ink, 3.5))
  g.push(tomFDot(214.19, 180.53, c202.ink, 3.5))
  g.push(tomFDot(200.91, 45.95, c202.red, 4))
  g.push(tomFHalo(48, 304, 'A', 10.5))
  g.push(tomFHalo(237, 304, 'D', 10.5))
  g.push(tomFHalo(74, 246, 'B', 10.5))
  g.push(tomFHalo(226, 176, 'C', 10.5))
  g.push(tomFTxt(222, 42, 'I13', 10.5, c202.red, 'start'))
  g.push(tomFTxt(140, 198, 'BC', 9.5, c202.amber))
  g.push(tomFTxt(226, 110, 'CI13', 9.5, c202.green))
  g.push(tomFTxt(110, 140, 'BI13', 9.5, c202.orange))
  g.push(tomFTxt(600, 45, 'THE VELOCITY IMAGE b, c, o (M/S)', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFArrow(508.58, 137.22, 534.16, 196.49, c202.amber, 3))
  g.push(tomFArrow(534.16, 196.49, 600, 190, c202.green, 3))
  g.push(tomFArrow(600, 190, 508.58, 137.22, c202.orange, 3))
  g.push(tomFDot(508.58, 137.22, c202.ink, 3.5))
  g.push(tomFDot(534.16, 196.49, c202.ink, 3.5))
  g.push(tomFDot(600, 190, c202.ink, 4))
  g.push(tomFHalo(494, 130, 'b', 11))
  g.push(tomFHalo(548, 212, 'c', 11))
  g.push(tomFHalo(614, 206, 'o', 11))
  g.push(tomFTxt(600, 250, 'rotated 90° and scaled × 3.8430951 vs the link triangle', 10, c202.mid))
  g.push(tomFTxt(600, 272, '|bc| / |BC| = 3.8430951', 11, c202.teal, 'middle', '700'))
  g.push(tomFTxt(600, 288, '|bo| / |BI13| = 3.8430951', 11, c202.teal))
  g.push(tomFTxt(600, 304, '|co| / |CI13| = 3.8430951', 11, c202.teal))
  g.push(tomFTxt(380, 322, 'three reads, one number: the scale factor of the image IS the coupler angular speed ω3', 11, c202.ink))
  return tomFSvg(760, 330, 'The Mehmke velocity image deck: the link triangle B, C, I13 in millimetres on the left with its three sides coloured amber, green and orange, the velocity image triangle b, c, o in metres per second on the right with matching coloured sides rotated ninety degrees, and the three ratio reads all returning 3.8430951.', g)
}

const tomBF4 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE IMAGE-DIVISION LAW — A POINT ON THE LINK DIVIDES THE IMAGE AS IT DIVIDES THE LINK', 11.5, c202.ink))
  g.push(tomFTxt(180, 48, 'THE LINK: E DIVIDES BC', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(80, 190, 280, 150, c202.amber, 4))
  g.push(tomFDot(80, 190, c202.ink, 3.5))
  g.push(tomFDot(280, 150, c202.ink, 3.5))
  g.push(tomFDot(180, 170, c202.red, 4.5))
  g.push(tomFLine(129.2, 176.1, 130.8, 183.9, c202.ink, 1.6))
  g.push(tomFLine(229.2, 156.1, 230.8, 163.9, c202.ink, 1.6))
  g.push(tomFTxt(68, 204, 'B', 11))
  g.push(tomFTxt(292, 144, 'C', 11))
  g.push(tomFTxt(180, 192, 'E', 11, c202.red))
  g.push(tomFPill(180, 232, 'BE = EC = 60 mm', 11))
  g.push(tomFTxt(180, 262, 'E rides the coupler; its image e rides bc', 10, c202.mid))
  g.push(tomFTxt(610, 48, 'THE IMAGE: e DIVIDES bc', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(600, 190, 508.58, 137.22, c202.orange, 2))
  g.push(tomFLine(600, 190, 534.16, 196.49, c202.green, 2))
  g.push(tomFLine(508.58, 137.22, 534.16, 196.49, c202.amber, 3))
  g.push(tomFDot(600, 190, c202.ink, 4))
  g.push(tomFDot(508.58, 137.22, c202.ink, 3.5))
  g.push(tomFDot(534.16, 196.49, c202.ink, 3.5))
  g.push(tomFDot(521.37, 166.86, c202.red, 4.5))
  g.push(tomFPoly([[508.58, 137.22], [533.57, 117.23], [558.56, 97.25]], c202.sep, 1.5))
  g.push(tomFLine(520.3, 126.4, 521.9, 128.0, c202.ink, 1.6))
  g.push(tomFLine(545.3, 106.5, 546.9, 108.1, c202.ink, 1.6))
  g.push(tomFLine(558.56, 97.25, 534.16, 196.49, c202.sep, 1.5, '4 3'))
  g.push(tomFLine(533.57, 117.23, 521.37, 166.86, c202.green, 1.8, '4 3'))
  g.push(tomFHalo(494, 130, 'b', 11))
  g.push(tomFHalo(548, 212, 'c', 11))
  g.push(tomFHalo(540, 182, 'e', 11, c202.red))
  g.push(tomFTxt(552, 114, 'p1', 9.5, c202.sep, 'start'))
  g.push(tomFTxt(574, 94, 'p2', 9.5, c202.sep, 'start'))
  g.push(tomFPill(610, 240, 'be / bc = 0.5 EXACT', 11))
  g.push(tomFTxt(610, 272, 'the parallel-line construction finds e without measuring', 10, c202.mid))
  return tomFSvg(760, 300, 'The image-division law deck: on the left the coupler link B to C with midpoint E and the equal division pill, on the right the velocity image side b to c with the midpoint e found by the parallel-line construction through auxiliary points p1 and p2, reading be over bc exactly one half.', g)
}

const tomBF5 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE SLIDER-CRANK VELOCITY POLYGON — TO SCALE AT 200 PX PER M/S', 11.5, c202.ink))
  // left panel: the mechanism, scale 0.9 px/mm, O at (90, 350)
  g.push(tomFLine(40, 350, 330, 350, c202.sep, 1.5))
  g.push(tomFCirc(90, 350, 45, 'none', c202.sep, 1.2, '5 4'))
  g.push(tomFLine(78, 352, 102, 352, c202.ink, 2.5))
  g.push(tomFLine(82, 352, 76, 360, c202.sep, 1.5))
  g.push(tomFLine(96, 352, 90, 360, c202.sep, 1.5))
  g.push(tomFLine(90, 350, 112.5, 311.03, c202.teal, 3.5))
  g.push(tomFLine(112.5, 311.03, 288.23, 350, c202.amber, 3.5))
  g.push(tomFRect(276, 336, 24, 28, c202.panel, c202.ink, 1.8))
  g.push(tomFLine(266, 330, 266, 370, c202.sep, 1.5))
  g.push(tomFLine(310, 330, 310, 370, c202.sep, 1.5))
  g.push(tomFDot(90, 350, c202.ink, 3.5))
  g.push(tomFDot(112.5, 311.03, c202.ink, 3.5))
  g.push(tomFDot(288.23, 350, c202.ink, 3.5))
  g.push(tomFTxt(76, 376, 'O', 10.5))
  g.push(tomFHalo(100, 300, 'B', 10.5))
  g.push(tomFTxt(288, 382, 'A', 10.5))
  g.push(tomFHalo(40, 300, 'r = 50 mm', 10.5, c202.teal, 'start'))
  g.push(tomFTxt(205, 318, 'l = 200 mm', 10.5, c202.amber))
  g.push(tomFTxt(250, 398, 'r 50 mm · l 200 mm · λ = r/l = 0.25', 10.5, c202.mid))
  g.push(tomFTxt(250, 416, 'θ = 60° · ω = 20 rad/s', 10.5, c202.mid))
  // right panel: the polygon, o(600,160), b(426.79,60), a(404.62,160)
  g.push(tomFLine(385, 160, 710, 160, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(432.2, 35.6, 398.13, 189.3, c202.sep, 1.5, '5 4'))
  g.push(tomFArrow(600, 160, 426.79, 60, c202.teal, 2.5))
  g.push(tomFArrow(600, 160, 404.62, 160, c202.amber, 2.5))
  g.push(tomFArrow(426.79, 60, 404.62, 160, c202.orange, 2.2))
  g.push(tomFDot(600, 160, c202.ink, 4))
  g.push(tomFDot(426.79, 60, c202.ink, 4))
  g.push(tomFDot(404.62, 160, c202.ink, 4))
  g.push(tomFHalo(612, 176, 'o', 12))
  g.push(tomFHalo(408, 50, 'b', 12))
  g.push(tomFHalo(390, 176, 'a', 12))
  g.push(tomFHalo(540, 310, 'ob = vB = 1.0000000 m/s — ⟂ crank, magnitude EXACT', 11.5, c202.teal))
  g.push(tomFHalo(540, 330, 'oa = vA = 0.9769086 m/s — along the stroke line', 11.5, c202.amber))
  g.push(tomFHalo(540, 350, 'ba = |vA/B| = 0.5121475 m/s — the rod image side', 11.5, c202.orange))
  g.push(tomFHalo(540, 370, 'ω_rod = ba / l = 2.5607376 rad/s — CLOCKWISE', 11.5, c202.ink))
  g.push(tomFTxt(540, 392, 'a sits LEFT of o — the piston moves toward the inner dead centre', 10.5, c202.mid))
  return tomFSvg(760, 430, 'The slider-crank velocity polygon drawn to scale at 200 pixels per metre per second: on the left the engine register with crank radius fifty, rod two hundred, lambda nought point two five and crank angle sixty degrees, on the right the polygon with pole o, the teal vector ob of exactly one metre per second perpendicular to the crank, the amber vector oa of 0.9769086 metres per second along the stroke line pointing toward the inner dead centre, and the orange rod image side ba of 0.5121475 metres per second.', g)
}

const tomBF6 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE ROD MIDPOINT IMAGE — COMPONENTS AND THE 0.5 RATIO READ', 11.5, c202.ink))
  g.push(tomFTxt(200, 48, 'THE COMPONENTS OF vE', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFArrow(130, 170, 370, 170, c202.sep, 1.5))
  g.push(tomFArrow(260, 250, 260, 70, c202.sep, 1.5))
  g.push(tomFArrow(260, 170, 149.42, 140, c202.teal, 2.5))
  g.push(tomFLine(260, 170, 149.42, 170, c202.red, 1.8, '4 3'))
  g.push(tomFLine(149.42, 170, 149.42, 140, c202.amber, 1.8, '4 3'))
  g.push(tomFTxt(204, 188, '−0.9214670 x', 10, c202.red))
  g.push(tomFTxt(118, 152, '+0.25 y', 10, c202.amber, 'start'))
  g.push(tomFHalo(185, 125, 'vE', 11, c202.teal))
  g.push(tomFPill(250, 232, '|vE| = 0.9547782 m/s', 11))
  g.push(tomFTxt(250, 268, 'vE = (vB + vA)/2 — components average the endpoints', 10, c202.mid))
  g.push(tomFTxt(620, 48, 'THE RATIO READ: be / ba = 0.5', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(720, 190, 546.79, 90, c202.orange, 2))
  g.push(tomFLine(720, 190, 524.62, 190, c202.amber, 2))
  g.push(tomFLine(546.79, 90, 524.62, 190, c202.teal, 3))
  g.push(tomFDot(720, 190, c202.ink, 4))
  g.push(tomFDot(546.79, 90, c202.ink, 3.5))
  g.push(tomFDot(524.62, 190, c202.ink, 3.5))
  g.push(tomFDot(535.71, 140, c202.red, 4.5))
  g.push(tomFLine(537.4, 114.2, 545.1, 115.8, c202.ink, 1.6))
  g.push(tomFLine(526.4, 164.2, 534.0, 165.8, c202.ink, 1.6))
  g.push(tomFHalo(732, 204, 'o', 11))
  g.push(tomFHalo(534, 82, 'b', 11))
  g.push(tomFHalo(508, 206, 'a', 11))
  g.push(tomFHalo(552, 138, 'e', 11, c202.red))
  g.push(tomFPill(620, 246, '|be| / |ba| = 0.5 EXACT', 11))
  g.push(tomFTxt(605, 278, 'E the midpoint of the rod ⟹ e the midpoint of the image ba', 10, c202.mid))
  return tomFSvg(760, 300, 'The rod midpoint image deck: on the left the velocity of the rod midpoint E resolved into the component minus 0.9214670 along x and plus 0.25 along y with magnitude 0.9547782 metres per second, on the right the polygon side b to a with its midpoint e and equal-length ticks reading the ratio be over ba as exactly one half.', g)
}

// ------------------------------------------------------------------
// solution figures tomBS1..tomBS2 (exercise solutions)
// ------------------------------------------------------------------
const tomBS1 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'TWO ROADS, ONE ANSWER — THE CHAPTER WITNESS STRIP', 11.5, c202.ink))
  g.push(tomFRect(55, 40, 330, 190, c202.white, c202.sep, 1.5, 8))
  g.push(tomFRect(410, 40, 300, 190, c202.white, c202.sep, 1.5, 8))
  g.push(tomFTxt(220, 62, 'THE INSTANT-CENTRE ROAD · LESSON 2.1', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFTxt(560, 62, 'THE POLYGON ROAD · LESSON 2.2', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFBadge(397.5, 95, '≡'))
  g.push(tomFBadge(397.5, 125, '≡'))
  g.push(tomFBadge(397.5, 155, '≡'))
  g.push(tomFBadge(397.5, 185, '≡'))
  g.push(tomFTxt(220, 95, 'four-bar ω3: 3.8430951 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(560, 95, 'four-bar ω3: 3.8430951 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(220, 125, 'four-bar ω4: 4.7249668 rad/s ACW', 11, c202.ink))
  g.push(tomFTxt(560, 125, 'four-bar ω4: 4.7249668 rad/s ACW', 11, c202.ink))
  g.push(tomFTxt(220, 155, 'slider-crank ω_rod: 2.5607376 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(560, 155, 'slider-crank ω_rod: 2.5607376 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(220, 185, 'piston vA: 0.9769086 m/s toward IDC', 11, c202.ink))
  g.push(tomFTxt(560, 185, 'piston vA: 0.9769086 m/s toward IDC', 11, c202.ink))
  g.push(tomFPill(380, 262, 'MAGNITUDES MACHINE-EQUAL — SIGNS ARE THE SENSE CONVENTION', 12))
  return tomBSvgFix(g)
}
const tomBSvgFix = (g: string[]): string =>
  tomFSvg(760, 300, 'The two-methods one-answer witness strip: the instant-centre road of lesson 2.1 and the polygon road of lesson 2.2 in two columns, each returning the same four-bar omega three of 3.8430951 radians per second clockwise, omega four of 4.7249668 radians per second anticlockwise, slider-crank rod omega of 2.5607376 radians per second clockwise and piston velocity 0.9769086 metres per second, with the verdict pill beneath.', g)

const tomBS2 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE POLYGON RECIPE — FIVE MOVES FROM POLE TO SENSE', 11.5, c202.ink))
  const px = [88, 234, 380, 526, 672]
  for (let i = 0; i < 5; i++) g.push(tomFRect(px[i] - 70, 45, 140, 150, c202.white, c202.sep, 1.5, 8))
  g.push(tomFBadge(88, 65, '1'))
  g.push(tomFDot(88, 120, c202.ink, 4))
  g.push(tomFTxt(88, 142, 'o', 12))
  g.push(tomFTxt(88, 213, 'mark the pole o', 9.5, c202.mid))
  g.push(tomFTxt(88, 230, 'the zero-velocity origin', 9.5, c202.mid))
  g.push(tomFBadge(234, 65, '2'))
  g.push(tomFArrow(215, 150, 258, 85, c202.teal, 2.5))
  g.push(tomFDot(215, 150, c202.ink, 3))
  g.push(tomFDot(258, 85, c202.ink, 3))
  g.push(tomFTxt(206, 164, 'o', 11))
  g.push(tomFTxt(266, 80, 'b', 11))
  g.push(tomFTxt(234, 213, 'draw ob ∥ vB', 9.5, c202.mid))
  g.push(tomFTxt(234, 230, 'at the chosen scale', 9.5, c202.mid))
  g.push(tomFBadge(380, 65, '3'))
  g.push(tomFDot(360, 150, c202.ink, 3))
  g.push(tomFArrow(360, 150, 392, 90, c202.teal, 2))
  g.push(tomFLine(382.1, 67.0, 405.9, 122.1, c202.sep, 1.5, '4 3'))
  g.push(tomFLine(340, 150, 420, 150, c202.sep, 1.5, '4 3'))
  g.push(tomFTxt(380, 213, 'raise the ⟂ line at b', 9.5, c202.mid))
  g.push(tomFTxt(380, 230, 'and the ∥ line at o', 9.5, c202.mid))
  g.push(tomFBadge(526, 65, '4'))
  g.push(tomFLine(495, 155, 540, 90, c202.teal, 2))
  g.push(tomFLine(460, 155, 550, 155, c202.sep, 1.5, '4 3'))
  g.push(tomFLine(545.6, 77.8, 522, 155, c202.sep, 1.5, '4 3'))
  g.push(tomFDot(495, 155, c202.ink, 3))
  g.push(tomFDot(540, 90, c202.ink, 3))
  g.push(tomFDot(522, 155, c202.red, 4.5))
  g.push(tomFTxt(484, 170, 'o', 11))
  g.push(tomFTxt(510, 172, 'c', 11, c202.red))
  g.push(tomFTxt(548, 84, 'b', 11))
  g.push(tomFTxt(526, 213, 'the crossing fixes c', 9.5, c202.mid))
  g.push(tomFTxt(526, 230, 'the polygon closes', 9.5, c202.mid))
  g.push(tomFBadge(672, 65, '5'))
  g.push(tomFArrow(650, 155, 690, 95, c202.teal, 2))
  g.push(tomFArrow(690, 95, 672, 130, c202.orange, 2))
  g.push(tomFLine(650, 155, 672, 130, c202.amber, 2))
  g.push(tomFDot(650, 155, c202.ink, 3))
  g.push(tomFDot(690, 95, c202.ink, 3))
  g.push(tomFDot(672, 130, c202.ink, 3))
  g.push(tomFTxt(672, 213, 'read ob, oc, bc', 9.5, c202.mid))
  g.push(tomFTxt(672, 230, 'sense: how ab turns the link', 9.5, c202.mid))
  g.push(tomFTxt(380, 252, 'the same five moves solve the four-bar, the slider-crank, and every mechanism of this chapter', 10.5, c202.ink))
  return tomFSvg(760, 270, 'The polygon construction recipe strip in five badge-numbered panels: mark the pole, draw the known absolute vector, raise the two direction lines, close the polygon at the crossing, then read the magnitudes and the angular-velocity sense.', g)
}

// ------------------------------------------------------------------
// lesson — seat 2.2, ENG RUN 39
// ------------------------------------------------------------------
export const lessonTom202: Lesson = {
  id: 'tom-velocity-images-worked-mechanisms',
  number: '2.2',
  title: 'Velocity Images and Worked Mechanisms',
  concepts: ['relative velocity', 'velocity polygon', 'pole', 'Mehmke velocity image', 'image division law', 'angular-velocity sense', 'two-methods-one-answer'],
  objectives: [
    'Build the velocity polygon of any planar mechanism from the pole, one known absolute vector and two direction lines — and read every velocity off it.',
    'Prove from rigidity alone that the relative velocity of two points on one link is always perpendicular to the link, with magnitude ω times the link length.',
    'State Mehmke\u2019s velocity image theorem and read a link\u2019s angular speed three different ways from one triangle.',
    'Divide velocity images by the image-division law to find the velocity of any intermediate link point without new construction.',
    'Read the angular-velocity SENSE from the polygon and reconcile its sign with the instant-centre road under the anticlockwise-positive convention.',
    'Cross-check both graphical roads against the analytic loop-closure computation — two methods, one answer, at machine precision.',
  ],
  prerequisites: ['tom-instantaneous-centre-method'],
  sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'metu-ocw-me301-velocity'],
  blocks: [
    { kind: 'heading', text: 'From Virtual Centres to Vector Subtraction' },
    { kind: 'para', text: 'Lesson 2.1 measured velocity through a virtual point: find the instantaneous centre, read a radius, multiply by the angular speed. It worked — and it taught you where every velocity points — but it leaned on a construction you do not always own. When the centre sits at infinity (the slider-crank\u2019s rod spends its whole life there), when a point\u2019s radius is awkward to scale, or when a mechanism is too tangled for centre-hunting, the instant-centre road thins out. This lesson measures velocity through VECTOR SUBTRACTION instead: the relative-velocity method, the one tool that works for ANY configuration of ANY planar mechanism, honest about its own scope in a way the centre method cannot claim. One idea, one drawing discipline — the velocity polygon — and every velocity in the machine falls out of two intersecting lines.' },
    { kind: 'para', text: 'The method\u2019s grammar is short. Pick a pole — a point of the drawing that carries zero velocity. Draw the one velocity you know as an arrow from the pole, at the polygon\u2019s scale. From the arrow\u2019s tip, raise a line whose direction you know from rigidity: the perpendicular to the link joining the unknown point to the known one. From the pole, raise a second line along the direction the unknown point is constrained to move. The two lines cross, the polygon closes, and the crossing point IS the unknown velocity — drawn, measurable, and checkable. Nothing in the pipeline knows whether the mechanism is a four-bar, a slider-crank, or something worse; the same five moves solve them all.' },
    { kind: 'para', text: 'And the chapter\u2019s best witness is promised here, up front, so you can hold the lesson to it: the SAME two machines will give the SAME numbers by BOTH roads. The carried workshop four-bar — ground 150 mm, crank 60, coupler 120, rocker 100, at crank angle 60° turning at 120 rpm — will return the coupler speed 3.8430951 rad/s and the rocker speed 4.7249668 rad/s from the polygon, the very numbers lesson 2.1\u2019s instant-centre construction printed. The carried engine slider-crank — crank 50 mm, rod 200, at 60° turning at 20 rad/s — will return the rod\u2019s 2.5607376 rad/s and the piston\u2019s 0.9769086 m/s the same way. Two methods, one answer: that agreement is not a courtesy the exercises extend to you — it is the proof that the drawing is honest arithmetic.' },
    { kind: 'para', text: 'A word on the registers, because every figure and every worked example below rides them. The four-bar configuration sits at crank angle 60°: the crank pin B plots at (30, 51.9615242), the coupler-rocker pin C at (140.1751063, 99.5161869), and the coupler\u2019s instant centre I13 at (128.0957029, 221.8682657) — those three points are one rigid triangle, and the velocity image theorem of this lesson will read them like a book. The slider-crank sits at the same crank angle: crank pin B at (25, 43.3012702), piston pin A at (220.2562419, 0) on the stroke line. Every drawing in this lesson is computed from these coordinates, not sketched: when a figure and a formula seem to disagree, it is a bug — never a convention.' },

    { kind: 'heading', text: 'Relative Velocity on One Rigid Link' },
    { kind: 'para', text: 'Everything in the polygon method hangs on one sentence about rigidity, so we earn it properly before drawing anything. Take two points A and B on ONE rigid link. The link is rigid — the distance AB is the same at every instant of the motion. Now suppose the relative velocity vBA (the velocity of B as seen from A) had a component ALONG the link, pointing from A toward B or from B toward A. In the next instant, B would be farther from A, or nearer, than it was — the distance AB would have changed. But the link is rigid and the distance cannot change. The contradiction is immediate and absolute: the along-link component of vBA is not small, not negligible, not sometimes-zero — it is EXACTLY zero at every instant, whatever the accelerations are doing. What survives is only the component perpendicular to AB, and its size is fixed by how fast the link spins: a link turning at ω radians per second carries every point a perpendicular relative speed of ω times the radius, so vBA = ω·AB, directed perpendicular to AB.' },
    { kind: 'derivation', title: 'Rigidity kills the along-link component', statement: 'For two points A and B fixed on one rigid link, the relative velocity vBA is always perpendicular to AB and has magnitude ω·AB.', steps: [
      { label: 'The rigidity constraint', formula: 'd(AB)/dt = 0', explanation: 'The distance AB is a constant of the motion — that is the definition of a rigid body, and it is the only fact we need.' },
      { label: 'Differentiate the constraint', formula: '(vB − vA) · (unit vector along AB) = 0', explanation: 'The rate of change of the distance is the projection of the relative velocity onto the link direction; setting it to zero is the constraint speaking.' },
      { label: 'Read the direction', formula: 'vBA ⟂ AB', explanation: 'A vector with zero component along AB is purely perpendicular to it — no approximation, no special pose, every instant.' },
      { label: 'Read the magnitude', formula: '|vBA| = ω · AB', explanation: 'Pure rotation of the link about any point of itself sweeps B around A at radius AB with angular speed ω, so the perpendicular relative speed is ω times AB.' },
    ], result: 'vBA = ω·AB, always perpendicular to AB — the one relative-velocity fact the whole polygon method is built on.' },
    { kind: 'figure', caption: 'Figure 1 — the principle deck: a rigid link whose distance AB never changes; the along-link part of vBA crossed out to exactly zero because rigidity forbids sliding; and the survivor, the perpendicular component of magnitude ω·AB. This one figure is the engine of every polygon in the chapter.', svg: tomBF2() },
    { kind: 'callout', tone: 'theorem', title: 'The relative-velocity principle', text: 'For any two points A and B on one rigid body: the velocity of B relative to A, vBA = vB − vA, is ALWAYS perpendicular to the line AB, with magnitude |vBA| = ω·AB, where ω is the body\u2019s angular speed at that instant. The result holds at every configuration — including collinear poses, including the dead centres — because it follows from rigidity alone and borrows nothing from the mechanism\u2019s shape.' },
    { kind: 'para', text: 'Two honest warnings attach to this principle, because examinations set traps at exactly these spots. First: the principle speaks of VELOCITY, not acceleration. An accelerating link most certainly develops an along-link component of the relative ACCELERATION (that is the Coriolis-and-centripetal business of a later lesson) — but the velocity difference stays perpendicular through all of it. Do not let an acceleration argument talk you into an along-link velocity component. Second: the magnitude uses the FULL distance between the two points — on the coupler BC of our four-bar it is the whole 120 mm, not some radius to a pin. Students who half-remember the instant-centre method sometimes reach for a radius to the centre; here the only length is the link itself.' },

    { kind: 'heading', text: 'The Polygon Pipeline: Pole, Absolute, Two Guides, Closure' },
    { kind: 'para', text: 'Now the drawing discipline that turns the principle into numbers. The velocity polygon is a picture in which every POINT of the mechanism becomes a POINT of the drawing, placed at its velocity. The pole o is the origin of this velocity picture: it carries zero velocity, and every fixed point of the frame plots exactly on it — in our four-bar, both ground pins A and D are fixed, so their images a and d coincide with the pole, and we say a ≡ o. From the pole, draw the one velocity the kinematics hands you for free: the crank pin\u2019s, magnitude ω·r, perpendicular to the crank. That arrow — from o to the image point b — is the absolute velocity of B, drawn to scale. Everything else in the polygon is now forced by rigidity and by the constraints, line by intersecting line.' },
    { kind: 'para', text: 'The forcing goes like this for the four-bar\u2019s coupler-rocker pin C. The velocity of C is the velocity of B plus the velocity of C relative to B — vector subtraction run forward. The relative part vC/B obeys the principle just proved: perpendicular to the coupler BC, magnitude ω3·BC, though neither its sign nor ω3 is known yet. So: through the image point b, raise a line in the direction of vC/B — that is, perpendicular to BC. That line is the LOCUS of every velocity C could have if only the coupler\u2019s rotation were unknown. Meanwhile the rocker constrains C absolutely: C rides at radius CD about the fixed pin D, so its velocity must be perpendicular to CD. Through the pole o, raise the line in that known direction. Where the two guides cross, C\u2019s image point c is FIXED — the polygon closes — and the arrow from o to c is the absolute velocity of C, measured straight off the drawing.' },
    { kind: 'equation', latex: '\\omega_{AB} = \\frac{ab}{AB}', note: 'the angular speed of a link equals the length of its velocity image divided by the true length of the link — with the sense read from which way the image turns the link.' },
    { kind: 'list', items: [
      'Mark the pole o — the zero-velocity origin; every ground pin\u2019s image coincides with it (a ≡ o).',
      'Draw the known absolute vector first: from o, an arrow of magnitude ω·r, perpendicular to the driving crank — this is ob.',
      'Through b, raise the first guide: the direction of the relative velocity across the known link — perpendicular to that link.',
      'Through o, raise the second guide: the direction the unknown point is CONSTRAINED to move — perpendicular to the output link, or along the piston\u2019s stroke.',
      'Close the polygon at the intersection c of the two guides: oc is the unknown absolute velocity, bc is the relative velocity across the known link.',
      'Read off: each image length ÷ its true link length gives that link\u2019s angular speed; the sense comes from the direction in which the image turns the link — the next sections make that read mechanical.',
    ] },
    { kind: 'para', text: 'Notice what the pipeline never needed: no instant centre, no radius hunt, no special pose. It needed one known velocity, one rigidity direction, and one constraint direction. That is the honest scoping promised in the opening — and it is why the method survives the slider-crank, where the piston\u2019s centre runs off to infinity and the instant-centre method has to wave its hands. In the polygon the piston is no trouble at all: its guide line is simply the stroke axis itself.' },

    { kind: 'heading', text: 'The Mehmke Velocity Image' },
    { kind: 'para', text: 'The pipeline\u2019s deepest gift is a theorem. Look at what the polygon has quietly built: for the coupler of the four-bar, the image points of three points of ONE rigid link — B, C, and the link\u2019s instant centre I13 — are b, c, and the pole o (because I13 is momentarily fixed, its velocity is zero, and zero-velocity points plot on the pole). Those three image points form a triangle in the velocity drawing. Mehmke\u2019s velocity image theorem says the triangle b, c, o is SIMILAR to the link\u2019s own triangle B, C, I13 — similar with the same lettering sense — and the scale of the similarity is exactly ω3, the coupler\u2019s angular speed. Every side of the image is ω3 times the corresponding side of the link triangle: |bc| over |BC| equals |bo| over |BI13| equals |co| over |CI13| equals ω3. Three reads, one number — and the number is the very angular speed the polygon was built to find.' },
    { kind: 'derivation', title: 'The image triangle is the link triangle at scale ω', statement: 'For three points B, C, I13 rigidly fixed on one link turning at angular speed ω, with images b, c, o (o the zero-velocity pole): each side of triangle bco is ω times the corresponding side of triangle BCI13, and the whole image is the link triangle rotated through 90°.', steps: [
      { label: 'Convert every side to a relative velocity', formula: 'bc ↔ vC − vB,  co ↔ vI13 − vC,  ob ↔ vB − vI13', explanation: 'Each side of the image triangle is the difference of two image points — which is exactly the relative velocity of the corresponding pair of link points.' },
      { label: 'Apply the rigidity principle to each pair', formula: '|vC − vB| = ω·|BC|,  |vI13 − vC| = ω·|CI13|,  |vB − vI13| = ω·|BI13|', explanation: 'The relative velocity of two points on one rigid link is ω times their separating distance, perpendicular to it — for ALL three pairs, the same ω because the points share one rigid body.' },
      { label: 'Note the common rotation', formula: 'each side = ω · (the corresponding link side, turned 90°)', explanation: 'Every relative velocity is its link side rotated a quarter turn and scaled by ω — so the whole triangle is rotated 90° and scaled uniformly: the image is similar to the link triangle with the same lettering sense, scale ω.' },
    ], result: '|bc|/|BC| = |bo|/|BI13| = |co|/|CI13| = ω — the velocity image is the link triangle turned 90° and scaled by the link\u2019s angular speed.' },
    { kind: 'figure', caption: 'Figure 2 — the Mehmke deck: the link triangle B, C, I13 drawn at 1 px per millimetre beside the velocity image triangle b, c, o at 120 px per m/s, matching sides coloured. All three ratio reads return the same number 3.8430951 — the coupler\u2019s angular speed read three ways.', svg: tomBF3() },
    { kind: 'para', text: 'The theorem earns its keep twice over. First as a CHECK: once the polygon is closed, you may read ω3 from any of the three sides — from the coupler image bc over the true 120 mm, from the pole distance bo over the instant-centre radius BI13, from co over CI13 — and all three must return the same number. On the carried four-bar they all return 3.8430951; a drawing that returns three different numbers is a drawing with a drafting error, and the theorem has just caught it for free. Second as a SHORTCUT: the image triangle is the link triangle, so intermediate points of the link have images found by pure proportion — no new guide lines needed.' },
    { kind: 'callout', tone: 'theorem', title: 'The image-division law', text: 'If a point C lies on the link AB (or anywhere on the rigid body with A and B), its velocity image c divides the image segment ab in exactly the ratio that C divides the body: ac/ab = AC/AB. The proof is the similarity just established — the image is the body\u2019s picture, uniformly scaled and turned, so every internal proportion survives intact. A midpoint of the link owns the midpoint of the image; a point one-third along owns one-third of the image; and no new construction lines are ever needed.' },
    { kind: 'para', text: 'Take the law at face value and put a ruler to the carried four-bar: the coupler BC is 120 mm and the midpoint E splits it into 60 and 60. The image side bc is 0.4611714 m/s long, and the image of E must split it into 0.2305857 and 0.2305857 — halves, exactly. That one sentence will hand us the midpoint\u2019s velocity to seven decimal places in the worked example below, with no additional line drawn anywhere in the polygon. The division law is the reason velocity images feel less like drawings and more like algebra wearing a drawing\u2019s clothes.' },

    { kind: 'heading', text: 'Worked Example A — the Carried Workshop Four-Bar' },
    { kind: 'para', text: 'Time to run the whole pipeline on the carried register: ground AD 150 mm, crank AB 60, coupler BC 120, rocker CD 100, at crank angle 60°, crank speed 120 rpm. The crank turns anticlockwise (our positive sense throughout), so ω2 = 120 rpm = 12.5663706 rad/s, and the crank pin B moves perpendicular to AB at vB = ω2 × 0.060 = 0.7539822 m/s — in components, vector (−0.6529678, 0.3769911), up and to the left, since the perpendicular to a 60° crank is the 150° direction. That single vector is the seed; the polygon grows the rest.' },
    { kind: 'example', title: 'Worked example — the four-bar velocity polygon, solved and read', steps: [
      'Seed the polygon: ω2 = 12.5663706 rad/s (120 rpm, anticlockwise), so vB = 12.5663706 × 0.060 = 0.7539822 m/s, vector (−0.6529678, 0.3769911) — perpendicular to the 60° crank.',
      'Plot the seed: pole o, then ob = 0.7539822 m/s from it; a ≡ o because A is a ground pin. The scale here is 200 px per m/s, so ob draws 150.8 px — long enough to measure honestly.',
      'Guide 1 through b: the coupler\u2019s relative velocity vC/B is perpendicular to BC — raise the perpendicular-to-BC line at b. Guide 2 through o: C rides the rocker, so vC is perpendicular to CD — raise that line at o.',
      'Close: the guides meet at c. Read the image sides: |bc| = 0.4611714 m/s and |oc| = 0.4724967 m/s at the polygon\u2019s scale.',
      'Read the coupler: ω3 = |bc| / BC = 0.4611714 / 0.120 = 3.8430951 rad/s — and the SENSE is clockwise, because the image bc turns B about A in the negative direction; we record ω3 = −3.8430951 rad/s.',
      'Check by the second Mehmke read: |bo| / |BI13| = 0.7539822 / 0.1961914 = 3.8430951 — the pole distance over the instant-centre radius agrees. Check by the third: |co| / |CI13| = 0.4724967 / 0.1229469 = 3.8430951. Three reads, one number.',
      'Read the rocker: ω4 = |oc| / CD = 0.4724967 / 0.100 = 4.7249668 rad/s — anticlockwise, hence positive: ω4 = +4.7249668 rad/s.',
      'So the polygon hands over, in one drawing: vB = 0.7539822, |vC/B| = 0.4611714, vC = 0.4724967 m/s, ω3 = −3.8430951 (clockwise), ω4 = +4.7249668 (anticlockwise) — every number a velocity, an angular speed, or a sense.',
    ], answer: 'ω3 = −3.8430951 rad/s (clockwise) · ω4 = +4.7249668 rad/s (anticlockwise) · vC = 0.4724967 m/s · |vC/B| = 0.4611714 m/s — all read off one closed polygon.' },
    { kind: 'figure', caption: 'Figure 3 — the carried four-bar velocity polygon to scale at 200 px per m/s: the configuration with its link triangle B, C, I13 on the left; pole o, the seed ob = vB = 0.7539822 m/s, the closed image with oc = vC = 0.4724967 m/s and the coupler image bc = 0.4611714 m/s on the right; the dashed guide lines meeting at c.', svg: tomBF1() },
    { kind: 'callout', tone: 'insight', title: 'THE TWO-METHODS WITNESS', text: 'Open lesson 2.1\u2019s instant-centre construction on the SAME pose and it reads ω3 = 3.8430951 rad/s and ω4 = 4.7249668 rad/s — magnitudes machine-equal to the polygon\u2019s 3.8430951 and 4.7249668. The polygon never peeked at the centre construction: it grew from one seed vector and two constraint directions. That two independent roads land on the same seven decimals is the strongest honesty check this chapter owns — and it is the shape of the GATE examiner\u2019s favourite cross-check: solve by centres, verify by polygon, and the numbers must agree to the precision of your scale.' },
    { kind: 'para', text: 'Look once more at the figure and notice the geometry doing the auditing. The pole-distance read |bo| over |BI13| is not a coincidence of this pose — it is the Mehmke theorem working: B\u2019s image sits ω3 times the instant-centre radius away from the pole, exactly as B itself sits BI13 away from the momentary pivot I13. The polygon has, without ever locating I13 on its own paper, reproduced the instant-centre method\u2019s answer — and the dashed configuration lines in Figure 3 show why: the line A–B extended and the line D–C extended cross at I13, and the polygon\u2019s triangle b, c, o is that same triangle turned through 90° and scaled by 3.8430951.' },

    { kind: 'heading', text: 'The Coupler Midpoint Image' },
    { kind: 'para', text: 'Let E be the midpoint of the coupler BC — 60 mm from B, 60 mm from C. Designers care about such points instinctively: the midpoint is where a balancing mass would sit, where a tool point often rides, where the coupler\u2019s motion is most representative of the whole link. The polygon answers E\u2019s velocity with one application of the image-division law: E divides BC in ratio 1 : 1, so e divides bc in ratio 1 : 1 — e is simply the midpoint of the image side, no guide lines, no construction. Then ve = (vb + vc)/2, vector-averaged, and its length reads straight off: vE = 0.5854070 m/s.' },
    { kind: 'para', text: 'Check the arithmetic the law promises, because the image ratio is the auditable part: the distance from b to e is half the distance from b to c, and from e to c likewise — |vE − vB| / |vC − vB| = 0.5 EXACT, to the last digit the machine carries. There is no rounding drift here, and there should be none: the division law is a theorem about similar triangles, not a numerical accident. A point one-quarter along the coupler would own one-quarter of the image; a point at 80/120 along would own 0.6666667 of it. The whole family of coupler-point velocities comes free with the one closed polygon.' },
    { kind: 'figure', caption: 'Figure 4 — the image-division read: the link BC with midpoint E on the left; the image side bc with the parallel-line construction finding e on the right — two equal steps on the auxiliary ray, one parallel, and the midpoint lands without a single measurement. The read: be/bc = 0.5 EXACT.', svg: tomBF4() },
    { kind: 'para', text: 'Figure 4 shows the honest construction for a point you cannot simply halve — the classical parallel-line division, the same one draftsmen used before proportional dividers existed. Step off two equal intervals along any ray from b, join the second mark to c, and slide a parallel back from the first mark: it meets bc at the midpoint. The construction generalizes word for word to any ratio — five equal steps for a 2-to-3 division, and so on — but for midpoints the drawing almost draws itself, and for our register the answer is vE = 0.5854070 m/s with the image ratio 0.5 EXACT.' },

    { kind: 'heading', text: 'Worked Example B — the Engine Slider-Crank Polygon' },
    { kind: 'para', text: 'Now the machine the instant-centre method finds awkward: the carried engine slider-crank, crank r = 50 mm, rod l = 200 mm (λ = r/l = 0.25), at crank angle 60°, turning at ω = 20 rad/s. The crank pin B moves at vB = ω × r = 20 × 0.05 = 1.0000000 m/s EXACT — one of those rare numbers that is exactly what it claims to be — in the direction perpendicular to the 60° crank: vector (−0.8660254, 0.5). The piston A is the hard case for centre-hunting, because the rod\u2019s instant centre sits at the intersection of the crank line and the piston\u2019s stroke perpendicular — at infinity in the limiting sense, since A slides ALONG the stroke. The polygon shrugs: the piston\u2019s guide line is just the stroke direction.' },
    { kind: 'example', title: 'Worked example — the slider-crank velocity polygon, solved and read', steps: [
      'Seed the polygon: vB = 1.0000000 m/s EXACT, vector (−0.8660254, 0.5) — perpendicular to the crank at 60°, drawn from pole o at 200 px per m/s as a 200 px arrow.',
      'Guide 1 through b: the rod is rigid, so vA/B is perpendicular to the ROD — raise the perpendicular-to-rod line at b.',
      'Guide 2 through o: the piston is slaved to the cylinder, so vA is along the STROKE LINE — raise the horizontal line through o.',
      'Close: the guides meet at a, the piston\u2019s image, which lies ON the stroke axis — the slider constraint lives visibly inside the polygon.',
      'Read the rod image: |ba| = 0.5121475 m/s = ω_rod × l, so ω_rod = 0.5121475 / 0.200 = 2.5607376 rad/s — CLOCKWISE, recorded as ω_rod = −2.5607376 rad/s in our anticlockwise-positive convention.',
      'Read the piston: |oa| = 0.9769086 m/s, pointing toward the inner dead centre (leftward, at this pose) — recorded as vA = −0.9769086 m/s along the stroke axis.',
      'Witness the agreement: the instant-centre road of lesson 2.1 printed 2.5607376 and 0.9769086 for the same pose; the polygon reproduces both, machine-equal.',
    ], answer: 'ω_rod = −2.5607376 rad/s (clockwise) · vA = −0.9769086 m/s (toward the inner dead centre) · |vB| = 1.0000000 m/s EXACT — the polygon agrees with the IC road on both numbers.' },
    { kind: 'figure', caption: 'Figure 5 — the slider-crank velocity polygon to scale at 200 px per m/s: the engine register drawn on the left (crank circle dashed, piston on its guides); the polygon on the right with ob = vB = 1.0000000 m/s ⟂ crank, oa = vA = 0.9769086 m/s along the stroke line toward the inner dead centre, and the rod image ba = 0.5121475 m/s ⟂ rod. The dashed guides show both constraint directions meeting at a.', svg: tomBF5() },
    { kind: 'callout', tone: 'insight', title: 'Three roads, one answer', text: 'For the piston velocity the chapter now owns THREE independent computations: the polygon road (oa = 0.9769086 m/s), the instant-centre road (the same 0.9769086), and the analytic piston law — differentiate the exact stroke equation x_A = r·cosθ + √(l² − r²·sin²θ) and evaluate at θ = 60° with ω = 20: again −0.9769086 m/s. Three roads from three entirely different constructions, landing on the same seven decimals, is as strong as honesty gets in kinematics. When an examination asks for the piston velocity, any one road answers; when it asks you to VERIFY, you now own two independent witnesses.' },

    { kind: 'heading', text: 'The Rod Midpoint Image' },
    { kind: 'para', text: 'The rod\u2019s midpoint E — 100 mm from crank pin B, 100 mm from piston pin A — rides the connecting rod the way the coupler midpoint rode the four-bar: one rigid body, one image, one division. The image-division law puts e at the midpoint of ba, and the vector average ve = (vb + va)/2 does the arithmetic. With vB = (−0.8660254, 0.5) and vA = (−0.9769086, 0), the average is vE = (−0.9214670, 0.25) — that is, components −0.9214670 along x and +0.25 along y — and the magnitude reads |vE| = 0.9547782 m/s. The image ratio is again 0.5 EXACT: the midpoint of the rod owns the midpoint of the rod\u2019s image, to the last digit.' },
    { kind: 'para', text: 'Notice what the components tell physically. The y-component, +0.25 m/s, is the rod midpoint\u2019s upward drift at this pose — half of the crank pin\u2019s 0.5 upward, since the piston\u2019s own y-velocity is zero and the midpoint splits the difference. The x-component, −0.9214670 m/s, sits between the piston\u2019s −0.9769086 and the pin\u2019s −0.8660254, again the honest average of the two ends. A midpoint of any rigid link always carries the VECTOR AVERAGE of its endpoints\u2019 velocities — which is the image-division law wearing components. Engineers who size wrist pins and big ends use exactly this number: the rod midpoint is where the rod\u2019s translational inertia concentrates.' },
    { kind: 'figure', caption: 'Figure 6 — the rod midpoint image deck: the components of vE (−0.9214670 along x, +0.25 along y, magnitude 0.9547782 m/s) on the left; the polygon side ba with midpoint e and the 0.5 ratio read on the right. The midpoint law of the velocity image, carried to seven decimals.', svg: tomBF6() },

    { kind: 'heading', text: 'Reading the Sense from the Polygon' },
    { kind: 'para', text: 'Magnitudes fall off the drawing naturally; the SENSE needs a discipline, and the discipline deserves its own section because it is where marks are won and lost. The rule: to read the angular sense of a link from its velocity image, look at the image VECTOR and ask which way it rotates the link about its far point. Concretely for the four-bar coupler: the image side from b to c is the velocity of C relative to B — the vector that B\u2019s frame sees C moving along. If, laid onto the configuration at C, that vector turns the coupler about B clockwise, the coupler\u2019s ω is clockwise. On our register the image bc, transported to the configuration, swings C clockwise about B: hence ω3 = −3.8430951 rad/s, clockwise, the minus sign being our convention\u2019s handwriting for the sense.' },
    { kind: 'para', text: 'The same read on the rocker uses the pole instead of an interior point, because the rocker\u2019s far end D is fixed: the image oc, transported to C, is literally the velocity vector of C — and it points the way the rocker swings. On our register oc leans leftward along its perpendicular to CD, sweeping the rocker anticlockwise about D: ω4 = +4.7249668 rad/s. One habit makes the read automatic: always draw the polygon NEAR the configuration, and when in doubt, physically copy the image vector onto the mechanism point with tracing-paper honesty. The eye that sees the vector turn the link clockwise has read the sign correctly; the eye that guesses has not.' },
    { kind: 'callout', tone: 'warn', title: 'The sign convention, stated honestly', text: 'The polygon road returns ω3 = −3.8430951 rad/s while lesson 2.1\u2019s instant-centre ratio road printed 3.8430951. NOTHING disagrees. Magnitudes are machine-equal; the sign is the SENSE CONVENTION. Our book\u2019s convention throughout: anticlockwise is positive. The IC lesson reported angular speeds as magnitudes with named senses; the polygon reports signed numbers under the convention. Read minus as the word clockwise and the two roads never conflict. Examinations accept either form — but mixing them in one answer (a signed number and an unnamed sense) is the error the examiner prices.' },
    { kind: 'para', text: 'And a sentence about the piston, because its sign carries a physical meaning the others do not: vA = −0.9769086 m/s means the piston moves in the negative stroke direction — toward the inner dead centre, where the crank and rod fold together. At the neighbouring pose, θ = 120°, the same polygon would return a positive value, the piston receding toward the outer dead centre. The sign of a piston velocity is not convention — it is the direction of travel along the stroke, and the polygon draws it unambiguously: the image a sits on the side of the pole that the piston is actually heading.' },

    { kind: 'heading', text: 'The Analytic Third Road' },
    { kind: 'para', text: 'Honesty about method demands we name the road the machines themselves use. Loop-closure writes the vector equation of the mechanism\u2019s loop — crank plus coupler equals ground, in complex or component form — differentiates it for the velocity constraint equations, and solves the small linear system (two equations, two unknowns on the four-bar) by Cramer\u2019s rule or a two-by-two elimination. No drawing, no scale, no pole: just algebra executed at machine speed. On the carried four-bar this road returns ω3 = −3.8430951 and ω4 = +4.7249668; on the carried slider-crank it returns ω_rod = −2.5607376 and vA = −0.9769086. Same numbers, again — the analytic road is the third witness to the two graphical ones, and the piston-law read in the callout above was its lightest form.' },
    { kind: 'para', text: 'Why does this book keep the two graphical roads as the spine and name the analytic road as the machine\u2019s own check, rather than leading with the algebra? Because the polygon TEACHES the constraint structure — you watch the perpendicular-to-rod guide and the stroke-axis guide fight it out at the closure point — while the algebra merely encodes the same fight in symbols. The examination rewards both: a GATE question may demand the analytic two-line solution for speed, or the polygon for a mark scheme that wants the sense read visible. Master the drawing and the algebra becomes its transcription; master neither and the two disagree — which is the point of carrying all three.' },
    { kind: 'callout', tone: 'exam', title: 'GATE pricing of this lesson', text: 'Velocity polygons and relative-velocity questions are priced topics in GATE 2026 ME Section 2 (mechanisms and velocity analysis). The standard paper shapes: solve a four-bar or slider-crank polygon for one unknown velocity and one angular speed (3–4 marks); locate a coupler-point image by the division law (1–2 marks); and the discriminator — reading the SENSE correctly from the polygon, where the distractors are the sense-flipped magnitude. The two-methods witness is your verification habit: whichever road the question forces, the other road checks it in half the time.' },

    { kind: 'heading', text: 'The Vocabulary of the Method' },
    { kind: 'terms', items: [
      { term: 'Relative velocity', def: 'The velocity of one point as seen from another, vBA = vB − vA; on a rigid link it is always perpendicular to the link, magnitude ω·AB.' },
      { term: 'Velocity polygon', def: 'The scale drawing in which every mechanism point plots at its velocity; closed polygons mean consistent rigid bodies.' },
      { term: 'Pole', def: 'The polygon\u2019s zero-velocity origin o; every ground pin\u2019s image coincides with it (a ≡ o on the four-bar).' },
      { term: 'Velocity image', def: 'The picture a rigid link makes in the polygon — a segment (or triangle, with a third point) similar to the link\u2019s own geometry, scaled by ω and turned 90°.' },
      { term: 'Mehmke velocity image', def: 'The theorem that the polygon triangle of a link\u2019s three points is similar to the link\u2019s triangle with the same lettering sense: |bc|/|BC| = |bo|/|BI13| = |co|/|CI13| = ω — three reads, one number.' },
      { term: 'Image division law', def: 'A point dividing a link divides the link\u2019s image in the same ratio: ac/ab = AC/AB. Midpoints of links own midpoints of images, exactly.' },
      { term: 'Angular-velocity sense', def: 'The clockwise/anticlockwise reading taken from which way the image vector turns the link; recorded as a sign under the book\u2019s anticlockwise-positive convention.' },
      { term: 'Two-methods-one-answer', def: 'The chapter\u2019s witness discipline: the polygon and the instant-centre (and the analytic) roads must return machine-equal magnitudes for the same pose — or somebody\u2019s drawing is wrong.' },
    ] },
    { kind: 'formula', name: 'Relative velocity on a rigid link', latex: 'v_{BA} = \\omega_{AB}\\cdot AB, \\qquad \\mathbf{v}_{BA} \\perp \\overline{AB}', note: 'the principle every polygon is built on — rigidity\u2019s whole verdict on relative velocity.' },
    { kind: 'formula', name: 'Angular speed from the image', latex: '\\omega_{AB} = \\frac{ab}{AB}', note: 'image length over true length, with the sense read from the turn; negative under our convention means clockwise.' },
    { kind: 'formula', name: 'Mehmke scale reads', latex: '\\frac{|bc|}{|BC|} = \\frac{|bo|}{|BI_{13}|} = \\frac{|co|}{|CI_{13}|} = \\omega', note: 'three reads, one number — the built-in audit of every closed polygon.' },
    { kind: 'formula', name: 'Image division law', latex: '\\frac{ac}{ab} = \\frac{AC}{AB}', note: 'any point of a link divides its image in the same ratio; midpoints are free.' },
    { kind: 'para', text: 'Where next: lesson 2.3 carries this same relative-velocity arithmetic to machines where the frame is not a link but a blade — turbine buckets and pump pistons — and the velocity triangle replaces the velocity polygon, with the blade frame standing where the link frame stood here. The grammar survives the journey whole: one known absolute vector, relatives as guides, closure at the intersection, sense from the turn. A velocity triangle, you will find, is only a polygon that has finished its business early — three sides where the mechanism needed four, the blade\u2019s motion replacing the coupler\u2019s turn. The numbers you learned to trust at seven decimals here are the same numbers the turbine hands you there.' },
    { kind: 'exercises', title: 'Exercises — from the five-move recipe to the third road', sets: [
      { level: 'L1', questions: [
        { q: 'Walk the polygon recipe on the carried slider-crank at θ = 60° (crank 50 mm at 20 rad s⁻¹, rod 200 mm), naming what each of the five moves fixes.', solution: [
          'Split the known from the unknown: crank pin B owns the one velocity writable at sight — |vB| = 20 × 0.050 = 1.0 m s⁻¹ EXACT, perpendicular to the crank, anticlockwise-carried.',
          'Take moves 1 and 2 of the strip: mark the pole o, the zero-velocity origin, and draw ob ∥ vB at scale, carrying the 1.0.',
          'Now move 3: at b raise the perpendicular to the rod — rigidity\u2019s verdict vA/B ⟂ BA — and at o the stroke-axis line, the piston\u2019s only possible direction.',
          'So move 4 closes: the guides cross at a, and oa off the scale is the piston velocity — 0.9769086 m s⁻¹, on the IDC side of the pole.',
          'Check with move 5: image ba copied onto the link turns it clockwise — ω_rod = 2.5607376 rad s⁻¹, and 2.5607376 × 0.200 = 0.5121475 m s⁻¹ is the relative speed ba draws.',
          'Hence vA = 0.9769086 m s⁻¹ toward IDC and ω_rod = 2.5607376 rad s⁻¹ clockwise — the whole machine from one pole and two lines.',
        ], figures: [{ caption: 'The five-move recipe on the carried slider-crank: pole o, the crank-pin vector of exactly 1.0 m s⁻¹, the two guides, closure at a, the sense from how ba turns the rod.', svg: tomBS2() }], answer: 'Pole o; ob ∥ vB at scale (1.0 m s⁻¹ EXACT); guides ⟂BA at b, stroke-axis at o; closure fixes a: vA = 0.9769086 m s⁻¹ toward IDC, ω_rod = 2.5607376 rad s⁻¹ CW.' },
        { q: 'The carried four-bar\u2019s crank turns at 120 rpm, AB = 60 mm. Convert to rad s⁻¹ and compute vB with its direction.', solution: [
          'Split the conversion: rad s⁻¹ = rpm × 2π/60 — one revolution is 2π radians, one minute 60 seconds.',
          'Take the product: ω2 = 120 × 2π/60 = 12.5663706 rad s⁻¹ — the register\u2019s own crank speed.',
          'Now the rigid-link law on the crank: |vB| = ω2 × AB = 12.5663706 × 0.060 = 0.7539822 m s⁻¹.',
          'So the direction: vB ⟂ AB — rigidity forbids any along-crank component — carried anticlockwise with the crank.',
          'Check: the pinned vector (−0.6529678, +0.3769911) carries magnitude 0.7539822 — same number both ways, so the opening vector is honest.',
          'Hence ω2 = 12.5663706 rad s⁻¹, vB = 0.7539822 m s⁻¹ ⟂ AB — the polygon\u2019s opening vector ob.',
        ], answer: 'ω2 = 120 × 2π/60 = 12.5663706 rad s⁻¹; vB = 12.5663706 × 0.060 = 0.7539822 m s⁻¹, ⟂ AB, anticlockwise-carried.' },
        { q: 'On the carried four-bar the coupler spins at 3.8430951 rad s⁻¹ (magnitude, clockwise). Find vC/B\u2019s magnitude, direction and polygon role.', solution: [
          'Split the fact: B and C ride ONE rigid coupler, so vC/B ⟂ BC with |vC/B| = ω3 × BC — rigidity\u2019s whole verdict.',
          'Take the product: |vC/B| = 3.8430951 × 0.120 = 0.4611714 m s⁻¹ — the register\u2019s pinned relative speed.',
          'Now the direction: perpendicular to BC at the 60° pose, leaning as the clockwise spin demands.',
          'So its role: the image segment bc IS this relative vector at scale — ω3 times BC long, the side that closed triangle obc.',
          'Check by closure: vB + vC/B lands exactly on oc — the polygon\u2019s own guarantee.',
          'Hence |vC/B| = 0.4611714 m s⁻¹, perpendicular to BC — the relative side every four-bar polygon turns on.',
        ], answer: '|vC/B| = ω3 × BC = 3.8430951 × 0.120 = 0.4611714 m s⁻¹, perpendicular to BC — the polygon\u2019s side bc.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Re-drive the carried four-bar at 240 rpm, same 60° pose. Find ω2, vB, ω3 and vC, and explain why the polygon\u2019s DIRECTIONS need no re-construction.', solution: [
          'Split the change: 240 rpm is twice 120, so ω2 = 240 × 2π/60 = 25.1327412 rad s⁻¹, twice the register\u2019s 12.5663706.',
          'Take the linearity: at a fixed pose every guide keeps its direction; only the polygon\u2019s SCALE doubles.',
          'Now double the velocities: vB = 2 × 0.7539822 = 1.5079644 m s⁻¹ and vC = 2 × 0.4724967 = 0.9449934 m s⁻¹.',
          'So double the angular speeds: ω3 = 2 × 3.8430951 = 7.6861902 rad s⁻¹, still clockwise, and ω4 = 2 × 4.7249668 = 9.4499336 rad s⁻¹, still anticlockwise.',
          'Check: ω3 × BC = 7.6861902 × 0.120 = 0.9223428 = 2 × 0.4611714 m s⁻¹ — the doubled relative velocity, consistent both ways.',
          'Hence ω2 = 25.1327412 rad s⁻¹, vB = 1.5079644, ω3 = −7.6861902 (CW), vC = 0.9449934 m s⁻¹ — one drawing, doubled scale, unchanged senses.',
        ], answer: 'ω2 = 25.1327412 rad s⁻¹; vB = 1.5079644 m s⁻¹; ω3 = −7.6861902 rad s⁻¹ (clockwise); vC = 0.9449934 m s⁻¹ — everything doubles linearly at a fixed pose.' },
        { q: 'For the carried slider-crank at θ = 60°, find the rod midpoint\u2019s velocity from vB = (−0.8660254, +0.5) and vA = (−0.9769086, 0) m s⁻¹, and confirm its image.', solution: [
          'Split the law: a point that bisects a link bisects its image, so vE is the VECTOR mean of the endpoints, vE = (vB + vA)/2.',
          'Take the components: vE = ((−0.8660254 − 0.9769086)/2, 0.25) = (−0.9214670, +0.25) m s⁻¹.',
          'Now the magnitude: √(0.9214670² + 0.25²) = √(0.8491014 + 0.0625) = √0.9116014 = 0.9547782 m s⁻¹, the register\u2019s pinned midpoint speed.',
          'So the image: e is the exact midpoint of side ba, ratio 0.5 EXACT — one bisection of a line already drawn.',
          'Check the trap: half of |vB| is 0.5, not 0.9547782 — a midpoint\u2019s SPEED is not half the tip\u2019s, for velocities add as vectors.',
          'Hence vE = (−0.9214670, +0.25), |vE| = 0.9547782 m s⁻¹, e the exact midpoint of ba.',
        ], answer: 'vE = (vB + vA)/2 = (−0.9214670, +0.25) m s⁻¹, |vE| = 0.9547782 m s⁻¹; e bisects the image ba (ratio 0.5 EXACT).' },
        { q: 'From vC = 0.4724967 m s⁻¹ and CD = 100 mm, read ω4 for the carried four-bar, sense from image oc.', solution: [
          'Split the read: C moves, D is fixed, so ω4 = vC/CD, image over true length, sense from how oc turns the link.',
          'Take the register\u2019s value, audited by multiplication: 4.7249668 × 0.100 = 0.4724967 m s⁻¹ — exactly the pinned vC.',
          'Now the sense: copied onto the mechanism, oc leans the way the rocker swings about D — anticlockwise.',
          'So under the anticlockwise-positive convention ω4 = +4.7249668 rad s⁻¹; lesson 2.1 printed the same magnitude as a named ACW sense.',
          'Check: the polygon drew oc along the perpendicular to CD, and closure at c guaranteed it.',
          'Hence ω4 = +4.7249668 rad s⁻¹, anticlockwise — one image segment delivering magnitude, audit and sense together.',
        ], answer: 'ω4 = vC/CD, audited by 4.7249668 × 0.100 = 0.4724967 — ω4 = +4.7249668 rad s⁻¹, anticlockwise about D.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The carried four-bar\u2019s polygon prints ω3 = 3.8430951 rad s⁻¹. Audit it with all three Mehmke reads, using I13B = 196.1914059 mm, I13C = 122.9469120 mm and BC = 120 mm.', solution: [
          'Split the theorem: the image triangle bco is similar to the link triangle BCI13 with the same lettering sense, so |bc|/|BC| = |bo|/|BI13| = |co|/|CI13| = ω3 — three reads, one number.',
          'Take the first read at the pole: ω3 × I13B = 3.8430951 × 0.1961914 = 0.7539822 m s⁻¹ — exactly the pinned vB.',
          'Now the second: ω3 × I13C = 3.8430951 × 0.1229469 = 0.4724967 m s⁻¹ — exactly the pinned vC.',
          'So the interior read: ω3 × BC = 3.8430951 × 0.120 = 0.4611714 m s⁻¹ — exactly the pinned |vC/B|.',
          'Check the meaning: three independent lengths times ONE number return three pinned velocities — the similarity is a measurement.',
          'Hence the three reads agree at 3.8430951 rad s⁻¹ — the Mehmke audit, passed.',
        ], answer: 'ω3 × I13B = 0.7539822, ω3 × I13C = 0.4724967, ω3 × BC = 0.4611714 — all three reads return ω3 = 3.8430951 rad s⁻¹.' },
        { q: 'E is the MIDPOINT of the carried coupler. Place e on bc by the image division law, then defend the register\u2019s vE = 0.5854070 m s⁻¹ against the claim that a midpoint\u2019s speed must average its endpoints\u2019 speeds, 0.7539822 and 0.4724967.', solution: [
          'Split the law: ac/ab = AC/AB for ANY point; with BE/EC = 1, e is the exact midpoint of bc, ratio 0.5 EXACT.',
          'Take the register\u2019s read: vE = 0.5854070 m s⁻¹, between the pin speeds as a midpoint\u2019s velocity must.',
          'Now test the claim: the scalar average is (0.7539822 + 0.4724967)/2 = 1.2264789/2 = 0.61323945 m s⁻¹ — far more than the register\u2019s 0.5854070.',
          'So name the error: vE = (vB + vC)/2 with vB and vC pointing different ways — the vector mean of two arrows is shorter than the average of their lengths.',
          'Check: 0.5854070 sits between 0.4724967 and 0.7539822, as a vector mean must.',
          'Hence e bisects bc exactly and vE = 0.5854070 m s⁻¹ — the division law is exact, and the scalar-average claim dies because velocity is a vector.',
        ], answer: 'be/ec = BE/EC = 1, so e bisects bc (ratio 0.5 EXACT); vE = 0.5854070 m s⁻¹, not the scalar average 0.61323945 — velocities add as vectors.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Re-drive the carried slider-crank at ω = 10 rad s⁻¹, half speed, same 60° pose. Find |vB|, ω_rod, vA and |vE|, and state what does NOT change.', solution: [
          'Split what changes: the scale. |vB| = 10 × 0.050 = 0.5 m s⁻¹ EXACT — half the register\u2019s 1.0.',
          'Take the linearity: the constraints are linear in the velocities at a fixed pose, so everything halves and no direction turns.',
          'Now the rod: ω_rod = −2.5607376/2 = −1.2803688 rad s⁻¹, still clockwise; its relative speed |vA/B| = 1.2803688 × 0.200 = 0.2560738 m s⁻¹.',
          'So the piston: vA = −0.9769086/2 = −0.4884543 m s⁻¹ — toward IDC, half the pace.',
          'And the midpoint: components halve to (−0.4607335, +0.125), giving |vE| = 0.4773891 m s⁻¹, exactly 0.9547782/2.',
          'Hence |vB| = 0.5, ω_rod = −1.2803688 rad s⁻¹, vA = −0.4884543, |vE| = 0.4773891 m s⁻¹; pole, guides and senses untouched.',
        ], answer: '|vB| = 0.5 m s⁻¹ (EXACT); ω_rod = −1.2803688 rad s⁻¹ (CW); vA = −0.4884543 m s⁻¹ (toward IDC); |vE| = 0.4773891 m s⁻¹ — a congruent polygon at half scale.' },
        { q: 'The register carries I24A = 90.3849660 mm and I24D = 240.3849660 mm for the four-bar\u2019s centre I24, where line AB crosses line CD. Show that crank and rocker assign the SAME velocity to I24, and read the number.', solution: [
          'Split the geometry: I24, common to links 2 and 4, lies on crank line AB and rocker line CD at once — each link owns a radius to it.',
          'Take the crank\u2019s claim: ω2 × I24A = 12.5663706 × 0.0903849660 = 1.1358110 m s⁻¹, perpendicular to AB.',
          'Now the rocker\u2019s claim: ω4 × I24D = 4.7249668 × 0.2403849660 = 1.1358110 m s⁻¹, perpendicular to CD.',
          'So Kennedy\u2019s theorem speaks: two links, two radii, one identical velocity — 1.1358110 m s⁻¹, the pinned v(I24) for both.',
          'Check the subtlety: the two perpendiculars point DIFFERENT ways (AB and CD are not parallel), yet the magnitudes match to the last digit.',
          'Hence v(I24) = 1.1358110 m s⁻¹ from either link — centre-hunt and polygon live under one velocity law.',
        ], answer: 'ω2 × I24A = 12.5663706 × 0.0903849660 = 1.1358110 and ω4 × I24D = 4.7249668 × 0.2403849660 = 1.1358110 m s⁻¹ — the same v(I24) from both links.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Reconcile the two roads on both machines. Lesson 2.1\u2019s instant-centre road printed, as magnitudes with named senses: ω3 = 3.8430951 rad s⁻¹ clockwise, ω4 = 4.7249668 anticlockwise, ω_rod = 2.5607376 clockwise, vA = 0.9769086 m s⁻¹ toward IDC; the polygons returned −3.8430951, +4.7249668, −2.5607376 and −0.9769086. Prove the agreement machine-exact and settle every sign.', solution: [
          'Split the witness strip: two columns, one per road, and the SAME four numbers land in both — 3.8430951, 4.7249668, 2.5607376, 0.9769086 — magnitudes machine-equal, no redraw owed.',
          'Take the sign audit: under the anticlockwise-positive convention the polygon\u2019s −3.8430951 IS the IC road\u2019s clockwise, and +4.7249668 IS its anticlockwise — the sign is sense-reporting, not a second fact.',
          'Now the slider-crank\u2019s witness on the IC road\u2019s own radii: ω_rod = 1.0/0.3905124838 = 2.5607376 rad s⁻¹, and 2.5607376 × 0.3814950017 = 0.9769086 m s⁻¹ — the piston read through a centre at infinity.',
          'So the piston\u2019s minus: −0.9769086 m s⁻¹ is the named toward-IDC wearing a sign — a travel direction, not a reversal.',
          'Check the mixed-form trap: a signed number plus an unnamed sense is the error the examiner prices — report sign and sense together on both machines.',
          'Hence two methods, one answer: ω3 = −3.8430951 (CW), ω4 = +4.7249668 (ACW), ω_rod = −2.5607376 (CW), vA = −0.9769086 m s⁻¹ toward IDC.',
        ], figures: [{ caption: 'The two-methods witness strip: instant-centre and polygon columns returning the same four numbers — the machine-equality audited here line by line.', svg: tomBS1() }], answer: 'Magnitudes machine-equal at 3.8430951, 4.7249668, 2.5607376, 0.9769086; signs settle as ω3 = −3.8430951 (CW), ω4 = +4.7249668 (ACW), ω_rod = −2.5607376 (CW), vA = −0.9769086 m s⁻¹ toward IDC.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Run the analytic third road on the carried slider-crank (r = 50 mm, l = 200 mm, θ = 60°, ω = 20 rad s⁻¹): from xA = r cosθ + l√(1 − λ² sin²θ) differentiate for vA and reconcile digit-for-digit with the polygon\u2019s −0.9769086 m s⁻¹.', solution: [
          'Split the setup: λ = r/l = 50/200 = 0.25, sinθ = 0.8660254, cosθ = 0.5, and the radical √(1 − 0.0625 × 0.75) = √0.953125 = 0.9762812095.',
          'Take the position to certify the pose: xA = 50 × 0.5 + 200 × 0.9762812095 = 25 + 195.2562419 = 220.2562419 mm, the register\u2019s pinned value — the algebra starts honest.',
          'Now differentiate: vA = dxA/dt = −rω sinθ (1 + λ cosθ/√(1 − λ² sin²θ)) — chain rule on the radical, lλ² folded into rλ.',
          'So evaluate the bracket: λ cosθ/√(…) = 0.125/0.9762812 = 0.1280369, making the factor 1.1280369, and vA = −20 × 0.050 × 0.8660254 × 1.1280369 = −0.9769086 m s⁻¹.',
          'Check: the polygon printed −0.9769086, digit for digit; the minus is the toward-IDC direction.',
          'Check the pose too: sinφ = 50 × 0.8660254/200 = 0.2165064, so φ = 12.5039166°, the pinned inclination. Hence three roads, one answer: the algebra is the polygon\u2019s transcription.',
        ], answer: 'vA = −rω sinθ (1 + λ cosθ/√(1 − λ² sin²θ)) = −20 × 0.050 × 0.8660254 × 1.1280369 = −0.9769086 m s⁻¹ — the polygon\u2019s number, digit for digit.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A rigid link turns at ω while its frame translates freely; A and B are two points fixed to the link. What is the component of vBA along the link line AB?', options: ['Equal to ω·AB — the speed the rigidity formula hands over', 'Half of ω·AB, because the link midpoint moves at half the tip speed', 'Zero only while the angular acceleration is also zero', 'Small but never exactly zero whenever the link also translates', 'Exactly zero at every instant, whatever the translation and the acceleration are doing'], answer: 4, explain: 'Rigidity fixes the distance AB for good, so the along-link projection of vBA is exactly zero; only the perpendicular component of magnitude ω·AB survives. Option 0 misreads the rigidity formula, which prices the perpendicular part; option 3 is the translation myth — a moving frame adds the same velocity to both points and cancels; option 2 lets acceleration leak into a pure position constraint.' },
      { q: 'In the velocity polygon of the carried four-bar, where do the images of the ground pins A and D plot?', options: ['a midway along the image bc and d just beyond c, both at the polygon scale', 'a at the tip of the crank vector ob and d at the tip of the rocker vector oc', 'a above the pole and d below it, at heights proportional to ω·AB and ω·CD', 'a on the perpendicular raised at b and d on the perpendicular raised at c', 'both coincide exactly with the pole o, because ground pins have zero velocity'], answer: 4, explain: 'The pole is the zero-velocity origin, so every ground pin\u2019s image lands on it — on the four-bar o doubles as a and d. Option 1 misplaces the ground pins at the tips of the moving vectors, which are b and c; option 0 confuses them with coupler images; option 2 invents heights the polygon never draws.' },
      { q: 'On the carried four-bar, a point E of the coupler satisfies BE : EC = 1 : 2, with BE = 40 mm of the 120 mm coupler. Where does its image e plot along the polygon segment bc?', options: ['At the midpoint of bc — every interior point images to the middle of its segment', 'Two thirds of the way from b to c, because the image turn inverts lengths', 'One third of the way from b to c, since the division law keeps be/ec = BE/EC = 1/2', 'At c, because E sits nearer the slower pin and slow points crowd the image', 'Outside the segment bc on the side of b — the law only holds for midpoints'], answer: 2, explain: 'The image division law ac/ab = AC/AB preserves every division ratio, so be/ec = 1/2 places e one third of the way from b toward c. Option 0 is the midpoint default, true only when the point bisects the link; option 1 invents a length inversion the similarity never performs; option 4 denies the law\u2019s generality.' },
      { q: 'The polygon road returns ω3 = −3.8430951 rad s⁻¹ for the carried four-bar, while lesson 2.1\u2019s instant-centre road printed 3.8430951 rad s⁻¹ clockwise for the same coupler. What follows?', options: ['One road is wrong — redraw the polygon until the sign comes out positive', 'The coupler reverses its spin between the two constructions at the same pose', 'Sign and sense are independent — carry only magnitudes in every answer', 'Nothing disagrees: under the anticlockwise-positive convention the minus sign IS the named clockwise sense, and the magnitudes are machine-equal', 'The polygon must adopt the instant-centre road\u2019s sign, because signs are fixed by construction'], answer: 3, explain: 'Magnitudes are machine-equal at 3.8430951 and the sign is the sense convention: read minus as the word clockwise and the two roads return one answer. Option 0 orders a redraw that could only corrupt an honest drawing; option 1 invents a reversal no mechanism performs at a fixed pose; option 2 discards the sense, the error the examiner prices; option 4 mistakes convention for construction.' },
      { q: 'At θ = 60° the carried slider-crank\u2019s polygon gives vA = −0.9769086 m s⁻¹ and ω_rod = −2.5607376 rad s⁻¹. What does the pair of signs actually say?', options: ['The piston recedes toward the outer dead centre while the rod turns anticlockwise', 'The piston travels toward the inner dead centre while the rod turns clockwise', 'The piston reverses direction at this pose, because both signed numbers are negative', 'The rod has no angular velocity at all, since its instant centre lies at infinity', 'The signs are unreadable without first running the analytic loop-closure road'], answer: 1, explain: 'Under the book\u2019s convention each minus is a named sense: the piston\u2019s negative stroke velocity is travel toward the inner dead centre, the rod\u2019s negative sign is clockwise spin. Option 0 flips both readings; option 2 mistakes a steady direction for a reversal; option 3 confuses the centre at infinity with zero spin — the rod spins at 2.5607376 rad s⁻¹ precisely while its centre sits at infinity; option 4 hides behind a road the drawing never needed.' },
    ] },
  ],
}

export default lessonTom202
