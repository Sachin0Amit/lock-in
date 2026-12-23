import type { Block, Lesson } from '../../../src/data/library/types'

// seat 1.1 (tom101), ENG RUN 37 (orchestrator staged write after the wave
// died empty — the RUN 33 som901 fallback, completed to full floors),
// theory-of-machines ch.1 'Mechanisms and Inversion' — 'Kinematic Pairs and
// Chains'. Every number rides pin_check_tm1.py 72/72 ALL GREEN at engine
// truth exactly (C1 chain relations + mobility census), SOURCE_LOG
// eng-tm-ch01-ground, helper family tomA (c101, f101).
// STUDY-NEVER-REPRODUCE absolute: no book sentence, figure or example
// appears here — the exposition and the carried registers are OURS.

// ------------------------------------------------------------------
// helper family tomA — palette c101, font f101 (seat 1.1 only)
// ------------------------------------------------------------------
const c101 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f101 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomATxt = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomALine = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomADot = (x: number, y: number, color = c101.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomAPoly = (pts: [number, number][], color = c101.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomAArrow = (x1: number, y1: number, x2: number, y2: number, color = c101.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomALine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomABadge = (cx: number, cy: number, label: string): string =>
  tomACirc(cx, cy, 11, c101.panel, c101.ink, 1.5) + tomATxt(cx, cy + 3.5, label, 10.5, c101.ink, 'middle', '700')
const tomAPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c101.panel}" stroke="${c101.ink}" stroke-width="1.5"/>` + tomATxt(cx, y + size + 4, s, size, c101.ink, 'middle', '700')
}
const tomAHalo = (x: number, y: number, s: string, size = 13, color = c101.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f101}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomAF1..tomAF6 (all numbers engine-pinned)
// ------------------------------------------------------------------
const tomAF1 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE VOCABULARY LADDER — WALK IT DOWN, BUILD IT BACK UP', 11.5, c101.ink))
  // panel 1 MACHINE — a piston-crank schematic
  g.push(tomABadge(90, 52, '1'))
  g.push(tomARect(60, 92, 60, 26, c101.white, c101.ink, 2))
  g.push(tomARect(72, 98, 24, 14, c101.panel, c101.ink, 1.5))
  g.push(tomALine(84, 112, 84, 128, c101.ink, 2.5))
  g.push(tomACirc(84, 146, 20, 'none', c101.ink, 2.5))
  g.push(tomALine(84, 128, 102, 140, c101.teal, 2.5))
  g.push(tomADot(84, 146, c101.ink, 3.5))
  g.push(tomALine(52, 176, 116, 176, c101.sep, 2))
  g.push(tomALine(58, 176, 54, 182, c101.sep, 1.5))
  g.push(tomALine(74, 176, 70, 182, c101.sep, 1.5))
  g.push(tomALine(94, 176, 90, 182, c101.sep, 1.5))
  g.push(tomATxt(90, 240, 'MACHINE', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(90, 260, 'does work on a load', 10.5, c101.mid))
  g.push(tomATxt(90, 277, 'energy in → motion out', 10.5, c101.mid))
  // panel 2 MECHANISM — a four-bar mini
  g.push(tomABadge(250, 52, '2'))
  g.push(tomALine(210, 176, 296, 176, c101.ink, 3))
  g.push(tomALine(216, 176, 212, 182, c101.sep, 1.5))
  g.push(tomALine(236, 176, 232, 182, c101.sep, 1.5))
  g.push(tomALine(256, 176, 252, 182, c101.sep, 1.5))
  g.push(tomALine(276, 176, 272, 182, c101.sep, 1.5))
  g.push(tomAPoly([[218, 176], [238, 118], [272, 124], [288, 176]], c101.teal, 2.5))
  g.push(tomADot(218, 176, c101.ink, 4))
  g.push(tomADot(238, 118, c101.ink, 4))
  g.push(tomADot(272, 124, c101.ink, 4))
  g.push(tomADot(288, 176, c101.ink, 4))
  g.push(tomATxt(250, 240, 'MECHANISM', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(250, 260, 'one link fixed to earth', 10.5, c101.mid))
  g.push(tomATxt(250, 277, 'constrained, useful motion', 10.5, c101.mid))
  // panel 3 CHAIN — the link network
  g.push(tomABadge(410, 52, '3'))
  g.push(tomAPoly([[378, 130], [420, 104], [452, 132], [414, 158]], c101.ink, 2.8))
  g.push(tomALine(378, 130, 414, 158, c101.teal, 2))
  g.push(tomACirc(378, 130, 6, c101.white, c101.ink, 1.8))
  g.push(tomACirc(420, 104, 6, c101.white, c101.ink, 1.8))
  g.push(tomACirc(452, 132, 6, c101.white, c101.ink, 1.8))
  g.push(tomACirc(414, 158, 6, c101.white, c101.ink, 1.8))
  g.push(tomATxt(410, 240, 'CHAIN', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(410, 260, 'pairs close a loop', 10.5, c101.mid))
  g.push(tomATxt(410, 277, 'nothing fixed yet', 10.5, c101.mid))
  // panel 4 PAIRS — two links meeting at a turning pair
  g.push(tomABadge(570, 52, '4'))
  g.push(tomARect(524, 120, 44, 22, c101.white, c101.ink, 2))
  g.push(tomARect(574, 152, 44, 22, c101.white, c101.ink, 2))
  g.push(tomALine(568, 131, 596, 163, c101.teal, 2.5))
  g.push(tomACirc(570, 141, 8, c101.panel, c101.ink, 2))
  g.push(tomADot(570, 141, c101.ink, 3))
  g.push(tomATxt(570, 240, 'PAIRS', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(570, 260, 'link meets link', 10.5, c101.mid))
  g.push(tomATxt(570, 277, 'contact + relative motion', 10.5, c101.mid))
  // decomposition arrows
  g.push(tomAArrow(160, 150, 196, 150, c101.mid, 2))
  g.push(tomAArrow(320, 150, 356, 150, c101.mid, 2))
  g.push(tomAArrow(480, 150, 516, 150, c101.mid, 2))
  g.push(tomATxt(178, 140, 'strip the', 9.5, c101.mid))
  g.push(tomATxt(178, 165, 'power', 9.5, c101.mid))
  g.push(tomATxt(338, 140, 'strip the', 9.5, c101.mid))
  g.push(tomATxt(338, 165, 'earth', 9.5, c101.mid))
  g.push(tomATxt(498, 140, 'split at', 9.5, c101.mid))
  g.push(tomATxt(498, 165, 'the joints', 9.5, c101.mid))
  return tomASvg(700, 330, 'The vocabulary ladder: machine, mechanism, chain, pair — four panels connected by decomposition arrows, each panel drawn as a simple schematic with a numbered badge and a two-line caption.', g)
}

const tomAF2 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE THREE KINDS OF CONSTRAINED MOTION — GEOMETRY, THEN GEOMETRY PLUS FORCE', 11.5, c101.ink))
  // panel 1 — completely constrained: square bar in a square hole
  g.push(tomARect(15, 55, 210, 200, 'none', c101.sep, 1.2, 8))
  g.push(tomAPill(120, 82, 'COMPLETELY', 11))
  g.push(tomARect(70, 118, 100, 100, 'none', c101.ink, 2.5))
  g.push(tomARect(90, 132, 60, 72, c101.panel, c101.ink, 1.8))
  g.push(tomAArrow(120, 226, 120, 258, c101.teal, 2.5))
  g.push(tomATxt(120, 278, 'one direction only', 10.5, c101.tealInk))
  g.push(tomATxt(120, 296, 'the square key forbids the rest', 10.5, c101.mid))
  // panel 2 — incompletely constrained: shaft in a circular hole
  g.push(tomARect(245, 55, 210, 200, 'none', c101.sep, 1.2, 8))
  g.push(tomAPill(350, 78, 'INCOMPLETELY', 11))
  g.push(tomACirc(350, 152, 52, 'none', c101.ink, 2.5))
  g.push(tomACirc(350, 152, 30, c101.panel, c101.ink, 1.8))
  g.push(tomAArrow(388, 186, 432, 186, c101.amber, 2.5))
  g.push(tomATxt(448, 190, 'slide', 10.5, c101.amber, 'start'))
  g.push(tomAArrow(312, 186, 268, 186, c101.teal, 2.5))
  g.push(tomATxt(252, 190, 'turn', 10.5, c101.tealInk, 'end'))
  g.push(tomATxt(350, 278, 'geometry allows more than one motion', 10.5, c101.mid))
  // panel 3 — successfully constrained: footstep bearing under load
  g.push(tomARect(475, 55, 210, 200, 'none', c101.sep, 1.2, 8))
  g.push(tomAPill(508, 78, 'SUCCESSFULLY', 11))
  g.push(tomALine(490, 128, 648, 128, c101.sep, 1.5, '5 4'))
  g.push(tomARect(530, 196, 100, 16, c101.panel, c101.ink, 1.8))
  g.push(tomAPoly([[548, 196], [560, 168], [600, 168], [612, 196]], c101.ink, 2.2, 'none'))
  g.push(tomACirc(580, 152, 16, c101.white, c101.ink, 2.2))
  g.push(tomALine(580, 136, 580, 108, c101.ink, 3))
  g.push(tomAArrow(580, 66, 580, 104, c101.red, 2.5))
  g.push(tomATxt(600, 76, 'load W', 10.5, c101.red, 'start'))
  g.push(tomATxt(580, 240, 'the load closes what geometry leaves open', 10.5, c101.tealInk))
  g.push(tomATxt(580, 258, '— the shaft turns, never walks', 10.5, c101.mid))
  return tomASvg(700, 320, 'Three panels of constrained motion: a square bar in a square hole completely constrained, a shaft in a circular hole incompletely constrained with slide and turn arrows, and a footstep bearing successfully constrained by the load pressing the shaft into its cup.', g)
}

const tomAF3 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE PAIR FAMILIES BY CONTACT — SURFACE AGAINST POINT OR LINE', 11.5, c101.ink))
  // left — LOWER pair: sliding pair, surface on surface
  g.push(tomATxt(170, 85, 'LOWER PAIR', 14, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(170, 103, 'surface contact', 11, c101.mid))
  g.push(tomARect(60, 178, 220, 16, c101.panel, c101.ink, 1.8))
  g.push(tomALine(64, 178, 276, 178, c101.teal, 3))
  g.push(tomARect(110, 138, 90, 40, c101.white, c101.ink, 2.2))
  g.push(tomAArrow(120, 118, 186, 118, c101.teal, 2.5))
  g.push(tomATxt(170, 232, 'the slider rides ON the guide', 11, c101.tealInk))
  g.push(tomATxt(170, 252, 'face to face, area carries the load', 10.5, c101.mid))
  g.push(tomATxt(170, 278, 'sliding · turning · screw · spherical', 11, c101.mid))
  // divider
  g.push(tomALine(350, 50, 350, 300, c101.sep, 1.5, '6 5'))
  // right — HIGHER pair: cam-follower point contact + gear line contact
  g.push(tomATxt(515, 85, 'HIGHER PAIR', 14, c101.amber, 'middle', '700'))
  g.push(tomATxt(515, 103, 'point or line contact', 11, c101.mid))
  // cam as a 12-point profile, nose at right
  g.push(tomAPoly([[494, 160], [487.2, 138.6], [470, 125.4], [450, 124], [434, 132.3], [423.9, 144.9], [420, 160], [424.8, 174.6], [434, 187.7], [450, 196], [470, 194.6], [487.2, 181.5], [494, 160]], c101.ink, 2.2))
  g.push(tomADot(450, 160, c101.ink, 3))
  g.push(tomALine(494, 160, 494, 108, c101.ink, 3))
  g.push(tomALine(487, 108, 501, 108, c101.ink, 2))
  g.push(tomALine(487, 130, 501, 130, c101.ink, 2))
  g.push(tomADot(494, 160, c101.red, 4.5))
  g.push(tomATxt(458, 218, 'the knife edge touches at a POINT', 10.5, c101.tealInk))
  // meshing gear pitch circles with tooth ticks
  g.push(tomACirc(575, 262, 22, 'none', c101.ink, 2.2))
  g.push(tomACirc(619, 262, 22, 'none', c101.ink, 2.2))
  g.push(tomALine(575, 240, 575, 246, c101.ink, 2))
  g.push(tomALine(575, 278, 575, 284, c101.ink, 2))
  g.push(tomALine(553, 262, 559, 262, c101.ink, 2))
  g.push(tomALine(619, 240, 619, 246, c101.ink, 2))
  g.push(tomALine(619, 278, 619, 284, c101.ink, 2))
  g.push(tomALine(641, 262, 647, 262, c101.ink, 2))
  g.push(tomADot(597, 262, c101.red, 4.5))
  g.push(tomATxt(597, 300, 'the meshing flanks touch along a LINE', 10.5, c101.tealInk))
  return tomASvg(700, 320, 'Pair families by contact: a sliding block on a guide as the lower-pair surface-contact witness, and a cam with a knife-edge follower plus meshing gear circles as the higher-pair point and line contact witnesses, contact points marked in red.', g)
}

const tomAF4 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE CHAIN TEST — COUNT LINKS AND PAIRS ON THE LOOP', 11.5, c101.ink))
  // left — the binary four-loop
  g.push(tomATxt(210, 60, 'THE BINARY FOUR-LOOP — A CHAIN', 13, c101.tealInk, 'middle', '700'))
  g.push(tomALine(110, 110, 280, 90, c101.ink, 3))
  g.push(tomALine(280, 90, 310, 230, c101.ink, 3))
  g.push(tomALine(310, 230, 120, 250, c101.ink, 3))
  g.push(tomALine(120, 250, 110, 110, c101.ink, 3))
  g.push(tomACirc(110, 110, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(280, 90, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(310, 230, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(120, 250, 7, c101.white, c101.ink, 2))
  g.push(tomATxt(195, 90, '1', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(304, 155, '2', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(215, 252, '3', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(106, 185, '4', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(210, 172, 'l = 4', 15, c101.teal, 'middle', '700'))
  g.push(tomATxt(210, 194, 'p = 4 · j = 4', 12.5, c101.tealInk))
  g.push(tomATxt(210, 300, 'l = 2p − 4 → 4 = 4 · holds', 12, c101.teal, 'middle', '700'))
  g.push(tomATxt(210, 322, 'j = (3l − 4)/2 → 4 = 4 · holds', 12, c101.teal, 'middle', '700'))
  // divider
  g.push(tomALine(395, 50, 395, 330, c101.sep, 1.5, '6 5'))
  // right — the failing five-loop
  g.push(tomATxt(520, 60, 'THE FIVE-LOOP — NOT A CHAIN', 13, c101.red, 'middle', '700'))
  g.push(tomAPoly([[520, 90], [439.2, 148.7], [470, 243.8], [570, 243.8], [600.8, 148.7], [520, 90]], c101.ink, 3))
  g.push(tomACirc(520, 90, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(439.2, 148.7, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(470, 243.8, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(570, 243.8, 7, c101.white, c101.ink, 2))
  g.push(tomACirc(600.8, 148.7, 7, c101.white, c101.ink, 2))
  g.push(tomATxt(520, 178, 'l = 5', 15, c101.red, 'middle', '700'))
  g.push(tomATxt(520, 200, 'p = 5 · j = 5', 12.5, c101.tealInk))
  g.push(tomATxt(520, 300, 'l = 2p − 4 → 5 = 6 · FAILS', 12, c101.red, 'middle', '700'))
  g.push(tomATxt(520, 322, 'each link has a motion the pairs never tame', 11, c101.mid))
  return tomASvg(700, 350, 'Chain counting: a binary four-loop quadrilateral with four links, four pairs and four joints passing both counting relations, beside a five-loop pentagon where five links and five pairs fail the relation and the loop is unconstrained.', g)
}

const tomAF5 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE KUTZBACH CENSUS LADDER — ONE FORMULA, FIVE VERDICTS', 11.5, c101.ink))
  // gridlines and axes
  g.push(tomALine(100, 130, 650, 130, c101.sep, 1))
  g.push(tomALine(100, 190, 650, 190, c101.sep, 1))
  g.push(tomALine(100, 310, 650, 310, c101.sep, 1))
  g.push(tomALine(100, 60, 100, 300, c101.sep, 1.5))
  g.push(tomALine(100, 250, 650, 250, c101.ink, 1.5))
  g.push(tomATxt(92, 134, '2', 10.5, c101.mid, 'end'))
  g.push(tomATxt(92, 194, '1', 10.5, c101.mid, 'end'))
  g.push(tomATxt(92, 254, '0', 10.5, c101.mid, 'end'))
  g.push(tomATxt(92, 314, '−1', 10.5, c101.mid, 'end'))
  g.push(tomATxt(60, 185, 'n', 13, c101.ink, 'middle', '700'))
  // bars
  g.push(tomARect(156, 247, 48, 5, c101.sep))
  g.push(tomARect(266, 190, 48, 60, c101.teal))
  g.push(tomARect(376, 130, 48, 120, c101.teal))
  g.push(tomARect(486, 247, 48, 5, c101.sep))
  g.push(tomARect(596, 250, 48, 60, c101.red))
  g.push(tomATxt(180, 240, '0', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(290, 182, '1', 11.5, c101.teal, 'middle', '700'))
  g.push(tomATxt(400, 122, '2', 11.5, c101.teal, 'middle', '700'))
  g.push(tomATxt(510, 240, '0', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomATxt(654, 284, '−1', 11.5, c101.red, 'start', '700'))
  // tick labels
  g.push(tomATxt(180, 268, '(3, 3)', 11, c101.tealInk))
  g.push(tomATxt(290, 268, '(4, 4)', 11, c101.tealInk))
  g.push(tomATxt(400, 268, '(5, 5)', 11, c101.tealInk))
  g.push(tomATxt(510, 268, '(5, 6)', 11, c101.tealInk))
  g.push(tomATxt(620, 268, '(6, 8)', 11, c101.tealInk))
  g.push(tomATxt(375, 292, '(l, j) — every read at h = 0', 10.5, c101.mid))
  // verdict pills
  g.push(tomAPill(180, 340, 'STRUCTURE', 11))
  g.push(tomAPill(290, 340, 'MECHANISM', 11))
  g.push(tomAPill(400, 340, 'MECHANISM', 11))
  g.push(tomAPill(510, 340, 'STRUCTURE', 11))
  g.push(tomAPill(620, 340, 'REDUNDANT', 11))
  return tomASvg(700, 370, 'Kutzbach census ladder as a bar chart: five reads of n for the link and joint pairs 3-3, 4-4, 5-5, 5-6 and 6-8 giving zero, one, two, zero and minus one, with verdict pills structure, mechanism, mechanism, structure and redundant constraints.', g)
}

const tomAF6 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'CHAIN → MECHANISM → MACHINE — THE LADDER AND THE INVERSION EXIT', 11.5, c101.ink))
  // three stair panels rising left to right
  g.push(tomARect(60, 230, 180, 84, c101.panel, c101.sep, 1.2, 8))
  g.push(tomAPoly([[88, 300], [118, 288], [156, 294], [132, 308], [88, 300]], c101.ink, 2))
  g.push(tomACirc(88, 300, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomACirc(118, 288, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomACirc(156, 294, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomACirc(132, 308, 3.5, c101.white, c101.ink, 1.5))
  g.push(tomATxt(150, 252, 'CHAIN', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(150, 270, 'every link a pair-partner', 10.5, c101.mid))
  g.push(tomARect(260, 170, 180, 84, c101.panel, c101.sep, 1.2, 8))
  g.push(tomALine(288, 236, 374, 236, c101.ink, 2.5))
  g.push(tomALine(292, 236, 288, 242, c101.sep, 1.5))
  g.push(tomALine(308, 236, 304, 242, c101.sep, 1.5))
  g.push(tomALine(324, 236, 320, 242, c101.sep, 1.5))
  g.push(tomAPoly([[292, 236], [318, 194], [352, 198], [370, 236]], c101.teal, 2.2))
  g.push(tomATxt(350, 192, 'MECHANISM', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(350, 210, 'one link fixed → motion tamed', 10.5, c101.mid))
  g.push(tomARect(460, 110, 180, 84, c101.panel, c101.sep, 1.2, 8))
  g.push(tomARect(500, 142, 34, 16, c101.white, c101.ink, 2))
  g.push(tomACirc(560, 156, 14, 'none', c101.ink, 2.2))
  g.push(tomALine(534, 150, 560, 156, c101.teal, 2))
  g.push(tomAArrow(600, 156, 622, 156, c101.amber, 2))
  g.push(tomATxt(550, 132, 'MACHINE', 13, c101.ink, 'middle', '700'))
  g.push(tomATxt(550, 180, 'mechanism + energy transfer', 10.5, c101.mid))
  // ascent arrows
  g.push(tomAArrow(244, 262, 292, 238, c101.teal, 2.5))
  g.push(tomATxt(268, 224, '+ fix one link', 10.5, c101.tealInk, 'middle', '700'))
  g.push(tomAArrow(444, 202, 492, 178, c101.teal, 2.5))
  g.push(tomATxt(468, 164, '+ forces and work', 10.5, c101.tealInk, 'middle', '700'))
  // the inversion exit
  g.push(tomAArrow(268, 158, 196, 218, c101.amber, 2))
  g.push(tomATxt(300, 138, 'INVERSION — fix another link instead (n unchanged)', 10.5, c101.amber, 'middle', '700'))
  g.push(tomATxt(390, 342, 'n = 1 throughout the ride — the ladder moves the fixed link and the energy, never the count', 11.5, c101.teal, 'middle', '700'))
  return tomASvg(700, 370, 'The chain-mechanism-machine ladder as three rising stair panels with arrows labelled fix one link and forces and work, plus an amber inversion arrow returning from mechanism to chain labelled fix another link with the mobility count unchanged.', g)
}

// ------------------------------------------------------------------
// solution figures tomAS1..tomAS2 (exercise solutions)
// ------------------------------------------------------------------
const tomAS1 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE JOINT CENSUS — COUNT PAIR-ENDS, DIVIDE BY TWO', 11.5, c101.ink))
  // a ternary link with its three pair-ends
  g.push(tomAPoly([[160, 95], [204, 168], [116, 168], [160, 95]], c101.ink, 2.5, c101.panel))
  g.push(tomADot(160, 95, c101.white, 5.5))
  g.push(tomACirc(160, 95, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(204, 168, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(116, 168, 5.5, c101.white, c101.ink, 2))
  g.push(tomATxt(160, 200, 'a ternary link — 3 pair-ends', 11, c101.tealInk))
  // binary rods, two pair-ends each
  g.push(tomALine(420, 115, 540, 115, c101.ink, 3))
  g.push(tomACirc(420, 115, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(540, 115, 5.5, c101.white, c101.ink, 2))
  g.push(tomALine(420, 185, 540, 185, c101.ink, 3))
  g.push(tomACirc(420, 185, 5.5, c101.white, c101.ink, 2))
  g.push(tomACirc(540, 185, 5.5, c101.white, c101.ink, 2))
  g.push(tomATxt(480, 222, 'binary links — 2 pair-ends each', 11, c101.tealInk))
  // arrows into the census box
  g.push(tomAArrow(160, 212, 220, 258, c101.mid, 2))
  g.push(tomAArrow(480, 234, 470, 258, c101.mid, 2))
  g.push(tomARect(150, 262, 400, 62, c101.panel, c101.sep, 1.2, 8))
  g.push(tomATxt(350, 286, 'the six-link chain: 2 ternary + 4 binary → ends 2×3 + 4×2 = 14', 11.5, c101.tealInk))
  g.push(tomATxt(350, 308, 'joints = 14 ÷ 2 = 7 · Grübler: n = 3(5) − 2(7) = 1 · single-input', 11.5, c101.teal, 'middle', '700'))
  return tomASvg(700, 340, 'Joint census diagram: a ternary link triangle with three pair-end joints and two binary rods with two joints each, arrows feeding a census box that totals 14 pair-ends, divides by two to seven joints, and reads Grübler mobility one for the six-link chain.', g)
}

const tomAS2 = (): string => {
  const g: string[] = []
  g.push(tomATxt(350, 22, 'THE MOBILITY LADDER FOR THREE TRIAD READS — n = 3(l−1) − 2j AT h = 0', 11.5, c101.ink))
  g.push(tomALine(90, 90, 90, 240, c101.sep, 1.5))
  g.push(tomALine(90, 220, 640, 220, c101.ink, 1.5))
  g.push(tomATxt(70, 155, 'n', 13, c101.ink, 'middle', '700'))
  // bars: (3,3)->0, (4,4)->1, (5,5)->2
  g.push(tomARect(142, 217, 56, 5, c101.sep))
  g.push(tomATxt(170, 208, '0', 11.5, c101.tealInk, 'middle', '700'))
  g.push(tomARect(322, 165, 56, 55, c101.teal))
  g.push(tomATxt(350, 156, '1', 11.5, c101.teal, 'middle', '700'))
  g.push(tomARect(502, 110, 56, 110, c101.teal))
  g.push(tomATxt(530, 101, '2', 11.5, c101.teal, 'middle', '700'))
  g.push(tomATxt(170, 240, '(3, 3)', 11, c101.tealInk))
  g.push(tomATxt(350, 240, '(4, 4)', 11, c101.tealInk))
  g.push(tomATxt(530, 240, '(5, 5)', 11, c101.tealInk))
  g.push(tomAPill(170, 285, 'STRUCTURE', 11))
  g.push(tomAPill(350, 285, 'MECHANISM', 11))
  g.push(tomAPill(530, 285, 'TWO-INPUT', 11))
  return tomASvg(700, 315, 'Mobility ladder bar read for three Kutzbach censuses at zero higher pairs: the three-link triad reads zero and is a structure, the four-bar reads one and is a single-input mechanism, and the free five-loop reads two and needs two inputs.', g)
}

export const lessonTom101: Lesson = {
  id: 'tom-kinematic-pairs-and-chains',
  number: '1.1',
  title: 'Kinematic Pairs and Chains',
  concepts: ['kinematic link', 'resistant body', 'constrained motion', 'lower pair', 'higher pair', 'kinematic chain', 'degrees of freedom', 'Kutzbach criterion', "Grübler's equation"],
  objectives: [
    'Name every part of a machine as a link and say what makes it a resistant body.',
    'Classify any kinematic pair three independent ways — by relative motion, by contact, by closure.',
    'Test whether a multi-loop assembly deserves the name kinematic chain using l = 2p − 4 and j = (3l−4)/2.',
    'Run the Kutzbach mobility census and read its verdict: structure, single-input mechanism, two-input mechanism, or redundant constraints.',
  ],
  prerequisites: [],
  sources: ['khurmi-gupta-theory-of-machines', 'rattan-theory-of-machines', 'nptel-iitkgp-kom', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'From Machine to Pair: the Vocabulary Every Mechanism Speaks' },
    { kind: 'para', text: 'Every machine you will ever analyse — the engine in a motorcycle, the shaper in a college workshop, the robot arm on an assembly line — is built from the same four words: machine, mechanism, chain, pair. This lesson walks that ladder down and builds it back up. We strip a machine of its power source and something surprising remains: a mechanism, an assembly of rigid bodies whose motions are geometrically tamed. We strip the mechanism of its fixed frame and a kinematic chain remains: links joined by pairs into closed loops. And we split the chain at its joints to reach the atoms of the subject — the kinematic pairs themselves. Once you own these words, every later chapter is just this vocabulary in motion.' },
    { kind: 'para', text: 'The bottom-up direction matters more than the top-down one, because that is how designs are actually built. An engineer chooses a pair (a turning pair here, a sliding pair there), couples pairs into a chain, fixes one link to make a mechanism, and only then asks whether the assembly can transmit power and earn the name machine. The design flows from pair to machine; the analysis flows from machine to pair. Mastering both directions on small examples is the whole game of chapter 1, and the vocabulary is the game board.' },
    { kind: 'figure', caption: 'Figure 1 — the vocabulary ladder walked downward: a machine stripped of power becomes a mechanism, stripped of earth becomes a chain, split at its joints becomes pairs. Each panel is a schematic of our own drawing; the badges fix the reading order.', svg: tomAF1() },
    { kind: 'para', text: 'Start with the link. A link — also called a kinematic element — is a single rigid body that participates in the mechanism\u2019s motion. The word deliberately hides complexity: a connecting rod of an engine is ONE link even though it carries bearings at both ends, a shank, an I-section web and oil holes. What defines the link is not its shape but its role — all its material moves as one rigid whole, so for motion purposes the rod collapses to a single line between its two bearing axes. This collapse of geometry into skeleton is the first analytic habit of the theory of machines, and every diagram in this book is drawn in its shadow.' },
    { kind: 'callout', tone: 'definition', title: 'The resistant body', text: 'A link must be a resistant body: capable of transmitting forces with negligible deformation. It need not be rigorously rigid — a belt is a flexible link, hydraulic fluid is a fluid link — but it must resist the loads of its task well enough that its geometry stays serviceable. Rigidity is a design judgement, not a material constant.' },
    { kind: 'para', text: 'Links therefore come in three kinds. A rigid link is the ordinary case: a connecting rod, a crank, a frame casting — deformation under load is small enough to ignore for motion purposes. A flexible link transmits motion through tension without buckling under compression: belts, chains, cords, wire ropes. A belt drive has two pulleys and a belt; the belt pulls the driven pulley but cannot push it, and the drive still works because something else — usually gravity or a spring-loaded tensioner — keeps the slack side taut. A fluid link transmits motion through pressure: the hydraulic line between a master cylinder and a slave cylinder is a link in the kinematic sense, because motion applied at one end appears (pressurised and piped) at the other. Fluid links obey Pascal\u2019s law rather than Hooke\u2019s, but on the kinematic skeleton they are links all the same.' },
    { kind: 'terms', items: [
      { term: 'Kinematic link', def: 'One resistant body of a mechanism, however complex its shape, all of whose material moves as a single rigid whole.' },
      { term: 'Resistant body', def: 'A body able to transmit the forces of its task with deformation small enough to ignore — rigid, flexible or fluid links all qualify.' },
      { term: 'Kinematic pair', def: 'A joint between two links that permits relative motion while remaining in contact — the atom of every mechanism.' },
      { term: 'Constrained motion', def: 'Relative motion that follows a definite path, whether the geometry alone enforces it or geometry plus an external force together do.' },
      { term: 'Degree of freedom', def: 'One independent coordinate needed to fix the configuration of an assembly; the count n that every later chapter computes first.' },
    ] },
    { kind: 'para', text: 'Two links in contact that permit relative motion form a kinematic pair. The definition carries two clauses and both are load-bearing. Contact: the pair must stay joined — a cam that chatters off its follower has temporarily dissolved the pair, and the mechanism\u2019s kinematics lapse until contact returns. Relative motion: two parts bolted into one casting are one link, not a pair; a welded joint has zero relative motion and therefore zero kinematic interest. The pair is where one body\u2019s motion constrains another\u2019s, and everything this book computes — velocities, accelerations, forces, wear — lives at pairs.' },

    { kind: 'heading', text: 'The Three Kinds of Constrained Motion' },
    { kind: 'para', text: 'Before classifying pairs we must agree on what a pair is FOR: it constrains motion. But constraint comes in three strengths, and telling them apart is a favourite examination question because the distinctions look subtle until a picture settles them. Completely constrained motion is enforced by the pair geometry alone, whatever forces act. Slide a rectangular bar inside a rectangular hole of matching section: the geometry permits sliding along the hole axis and forbids everything else — the bar cannot turn, tilt or twist however you push it. One motion, guaranteed by shape. Incompletely constrained motion is what geometry alone leaves ambiguous. Put a circular shaft in a circular hole: the shaft may slide along the axis, or turn about it, or do both at once — the geometry permits several motions and selects none. The pair is real, the contact is real, but the motion is not yet determined.' },
    { kind: 'para', text: 'The third kind closes the gap. Successfully constrained motion is geometry plus something else acting together to produce one definite path. The same circular shaft, now carried in a footstep bearing, presses its conical end against the bearing cup under the machine\u2019s own weight: the load W holds the shaft seated, the cup resists its walking, and the shaft turns about the axis — and only turns. A reciprocating engine\u2019s slide valves, gravity-loaded cams resting on their followers, belts held taut by tensioners: all are successfully constrained systems in which a force completes what geometry left open. The phrase to remember: complete is by shape, incomplete is by shape alone, successful is by shape plus force.' },
    { kind: 'figure', caption: 'Figure 2 — the three kinds of constrained motion: the square bar in a square hole permits one direction (complete); the shaft in a circular hole permits slide and turn alike (incomplete); the footstep bearing under load W lets the shaft turn but never walk (successful).', svg: tomAF2() },
    { kind: 'callout', tone: 'insight', title: 'Why engineers prefer successful constraint', text: 'A completely constrained pair needs an elaborate closed profile — square holes are expensive to cut and ream. A successful pair uses cheap circular geometry plus a force the machine already has (weight, spring, belt tension). Most of machine design lives on this trade: buy constraint with force, not with machining. The cost is maintenance — the force must never lapse, which is why gravity-loaded parts misbehave when a machine is tipped on its side.' },

    { kind: 'heading', text: 'The Pair Families: Three Independent Classifications' },
    { kind: 'para', text: 'Every kinematic pair answers three separate questions, and a fully named pair carries all three answers. First, by the relative motion it permits: sliding, turning, rolling, screw or spherical. Second, by the contact it makes: surface contact is a lower pair, point or line contact is a higher pair. Third, by what holds it closed: a self-closed pair is enclosed by its own geometry (a slider in its guide, a ball in its socket), while a force-closed pair stays joined only while a force keeps it pressed (a cam on its follower, a wheel on a rail). The three classifications are independent — a single pair has one answer to each question, and knowing one answer tells you nothing about the other two.' },
    { kind: 'para', text: 'By contact — the classification this lesson uses hardest — a lower pair is formed when two links meet over a surface, and the whole area of contact carries the load. Sliding pairs (a rectangular guide), turning pairs (a shaft in a journal bearing), screw pairs (a nut on its thread), spherical pairs (a ball in a socket) are all lower: surface meets surface. A higher pair is formed when contact collapses to a point or a line: a cam touching its knife-edge follower at a point, two gear teeth touching along a line, a wheel rolling on a rail, ball and roller bearings carrying their races on rolling elements. The distinction is not academic — it decides wear behaviour, lubrication regime, manufacturing cost and, in the mobility census to come, how much constraint each pair contributes. A lower pair removes two degrees of freedom from the pair\u2019s two links; a higher pair removes only one. That single sentence is the engine of every mobility count in this book.' },
    { kind: 'figure', caption: 'Figure 3 — the pair families by contact: the sliding block rides on its guide as the lower-pair witness (surface contact, the area carries the load); the cam touches its knife edge at a point and the meshing gear flanks touch along a line — the higher-pair witnesses with contact marked red.', svg: tomAF3() },
    { kind: 'para', text: 'By motion, the five families name the geometry of the permitted relative motion. A sliding pair translates along a line (the crosshead in its guides). A turning pair rotates about an axis (a crank in its main bearing). A rolling pair rolls without slip (a ball between its races, a wheel on its rail) — and note that rolling contact is point or line contact, so rolling pairs sit on the higher side of the contact classification. A screw pair couples rotation and translation along a helix — the nut on a bolt turns and advances together, one motion compound of two, which is why the screw pair is counted among lower pairs: its helical surface contact is surface contact. A spherical pair allows rotation about any axis through one point (a ball in a socket, a car\u2019s gear-lever ball in its housing). Run any pair you meet through the triple questionnaire and its kinematic behaviour — and its mobility arithmetic — follows mechanically.' },
    { kind: 'para', text: 'By closure, the pair answers who keeps the contact. Self-closed pairs are shut by construction: the slider cannot leave its guide because the guide wraps it, the ball cannot leave its socket because the socket cups it. Force-closed pairs are held by a spring, gravity, gas pressure or belt tension: the cam-follower touch lapses the instant the follower accelerates away faster than the spring can follow (the phenomenon called follower jump, priced in cam design chapters); a belt slides off a pulley the moment tension dies. The design habit follows directly: prefer self-closure where you can, and where you cannot — cams, gearing between shafts at a distance, wheel-rail — budget the force honestly and design for its failure modes.' },
    { kind: 'table', caption: 'The pair questionnaire — one row per familiar pair, three independent answers per row.', head: ['Pair', 'By motion', 'By contact', 'By closure'], rows: [
      ['Crosshead in its guides', 'sliding', 'lower', 'self-closed'],
      ['Crank in main bearing', 'turning', 'lower', 'self-closed'],
      ['Nut on power screw', 'screw', 'lower', 'self-closed'],
      ['Ball in socket joint', 'spherical', 'lower', 'self-closed'],
      ['Cam on flat-face follower', 'sliding + turning mix', 'higher', 'force-closed'],
      ['Two meshing gear teeth', 'rolling + sliding mix', 'higher', 'force-closed'],
      ['Wheel rolling on rail', 'rolling', 'higher', 'force-closed'],
    ] },
    { kind: 'para', text: 'Read the table as a habit, not a list to memorise. Take any pair from any machine you know, ask the three questions in order, and the row builds itself. The habit pays off twice: first in the mobility census, where lower pairs and higher pairs enter the arithmetic with different weights; second in design, where the closure answer warns you which pairs can silently dissolve and the contact answer warns you which pairs will wear fastest. The kinematic vocabulary is not terminology for its own sake — each classification feeds a different chapter of analysis ahead.' },

    { kind: 'heading', text: 'The Kinematic Chain and Its Counting Relations' },
    { kind: 'para', text: 'Now assemble pairs into assemblies. A kinematic chain is a set of links coupled by pairs such that the last link joins the first AND every relative motion in the loop stays constrained. Two clauses again, and the second is where designs fail. Take four binary links — links with two pair-ends each — and couple them into a closed quadrilateral: each link shares a turning pair with each neighbour, the last closes onto the first, and the loop\u2019s motion is fully determined the moment any single link\u2019s position is given. That is a chain. Now add a fifth binary link to make a pentagon. Nothing structural changed — the loop still closes, every joint is still a sound turning pair — yet the assembly flops: give one link a position and the others still wander. The pentagon has more freedom than its pairs can tame; it is a closed assembly of pairs but not a kinematic chain.' },
    { kind: 'para', text: 'The counting relations catch the failure arithmetically. For a simple chain built only of binary links joined by lower pairs, constraint demands l = 2p − 4 and j = (3l − 4)/2, where l is the link count, p the pair count and j the joint count. The binary four-loop passes both: l = 4, p = 4 gives 4 = 8 − 4 ✓, and j = (3×4 − 4)/2 = 4 ✓. The five-loop fails the first: l = 5, p = 5 gives 5 = 10 − 4 = 6? No — 5 ≠ 6, and the inequality is the algebraic signature of the flop you just watched. The relations are not magic; they are the demand that after the pairs have eaten their fill of relative motion, exactly one independent motion remains for the whole loop — the property the mobility census below prices as n = 1.' },
    { kind: 'figure', caption: 'Figure 4 — the chain test: the binary four-loop with its four links, four pairs and four joints passes both counting relations and is a chain; the five-loop closes nicely but fails l = 2p − 4 (5 against the demanded 6) and is not a chain — its links retain freedom the pairs never tame.', svg: tomAF4() },
    { kind: 'callout', tone: 'warn', title: 'The joint census is where beginners bleed marks', text: 'Count JOINTS, not link-ends. A binary link carries 2 pair-ends, a ternary link carries 3, and every joint in a simple chain ties exactly two ends from two different links. A chain of 6 links with two ternary and four binary links carries 2×3 + 4×2 = 14 link-ends, hence 14 ÷ 2 = 7 joints — not 6. Miscounting joints is the single most common mobility-census error in examination scripts; exercise 5 below drills the correction.' },

    { kind: 'heading', text: 'The Mobility Engine: Kutzbach and Grübler' },
    { kind: 'para', text: 'The counting relations above are special cases of a general engine. Consider a planar assembly — every link moving in one plane, every axis perpendicular to that plane. A free rigid body in the plane has three degrees of freedom: two translations and one rotation. Our assembly of l links therefore begins with 3(l − 1) freedoms once one link is chosen as the reference frame. Every lower pair then destroys exactly 2 of those freedoms (it permits one relative motion and forbids two), and every higher pair destroys exactly 1 (it permits two relative motions — for instance rolling plus sliding — and forbids one). The Kutzbach criterion sums the ledger: n = 3(l − 1) − 2j − h, where j counts lower pairs and h counts higher pairs.' },
    { kind: 'equation', latex: 'n = 3(l-1) - 2j - h', note: 'The Kutzbach mobility read: 3(l−1) freedoms from the unfixed links, minus 2 per lower pair, minus 1 per higher pair. Every mechanism analysis in this book opens with this line.' },
    { kind: 'para', text: 'The read n is the number of independent inputs the assembly demands to have fully determined motion. The census interprets it. n = 0: the assembly is a structure — a truss-like frame that moves as one rigid body or not at all; useful for holding things, useless for transmitting motion. n = 1: a single-input mechanism — drive one link and the whole assembly follows deterministically; the four-bar, the slider-crank, virtually every classical machine lives here. n = 2: a two-input mechanism — two motors or coordinated drivers needed; some linkage-based robots and programmable machines live here deliberately. n < 0: the assembly carries redundant constraints — more pairs than freedom requires; it is over-constrained, statically indeterminate, and will fight its own manufacture (assembly strains, bind-ing, wear concentration) unless tolerances or compliance absorb the excess.' },
    { kind: 'figure', caption: 'Figure 5 — the Kutzbach census ladder: five reads of n for five (l, j) assemblies at h = 0, with the verdicts — structure at (3,3) and (5,6), single-input mechanisms at (4,4) and two-input at (5,5), and redundant constraints at (6,8).', svg: tomAF5() },
    { kind: 'para', text: 'When a mechanism is known to be a single-input machine (n = 1) and carries only lower pairs (h = 0), the Kutzbach line collapses to a special form named for Grübler: 3(l − 1) − 2j = 1, that is 3l − 2j − 4 = 0. Rearranged, j = (3l − 4)/2 — the joint relation met above, now derived rather than asserted. The relation immediately prices the classic chains: a four-bar needs j = 4 (four turning pairs, as drawn in Figure 4), a six-bar chain needs j = 7 — and since 6 links can carry at most 18 pair-ends, the seven joints force exactly two ternary links into the design (two ternary at 3 ends each plus four binary at 2 ends each gives 14 ends = 14 ÷ 2 = 7 joints, the census drilled in the callout above). Grübler\u2019s equation is thus a design tool: given the link count you want, it tells you how many joints to provide — and hence how many ternaries to cast.' },
    { kind: 'equation', latex: '3l - 2j - 4 = 0', note: 'Grübler\u2019s equation, the n = 1, h = 0 special case of Kutzbach; rearranged as j = (3l−4)/2 it prices the joints a single-input chain must carry.' },
    { kind: 'example', title: 'Worked example — the mobility census on a cam triad', steps: [
      'Name the links: cam (1), follower (2), frame (3) — three resistant bodies, l = 3.',
      'Count the lower pairs: the cam turns in its frame bearing (turning pair); the follower slides in its guide (sliding pair) — j = 2.',
      'Count the higher pairs: the cam surface touches the follower edge at a single point — h = 1.',
      'Assemble Kutzbach: n = 3(l − 1) − 2j − h.',
      'Substitute the census: n = 3(3 − 1) − 2×2 − 1.',
      'Multiply through: n = 6 − 4 − 1.',
      'Read the verdict: n = 1 — a single-input mechanism; rotate the cam and the follower\u2019s lift is determined at every instant.',
      'Contrast by removing the touch (h = 0): the same three links with two pairs read n = 3(2) − 4 = 2 — the follower falls free; the point contact IS the constraint that promotes the assembly from loose links to mechanism.',
    ], answer: 'n = 1 — the cam triad is a single-input mechanism, and the higher pair carries the constraint.' },
    { kind: 'para', text: 'The worked example rehearses the full habit: name the links, count j and h separately, substitute, and interpret. Note what the contrast step teaches — mobility is not a property of links alone but of the constraint web they weave. Remove one point of contact and the census jumps from 1 to 2. The same sensitivity runs through all of mechanism design: every pair you add buys constraint, every pair you delete sells some, and the Kutzbach ledger is where the purchase is audited.' },

    { kind: 'heading', text: 'Chain, Mechanism, Machine — and the Door Named Inversion' },
    { kind: 'para', text: 'The ladder assembles. A kinematic chain is raw vocabulary: links and pairs closed into constrained loops, nothing grounded, nothing driven. Fix one link — choose it as the frame — and the chain becomes a mechanism: a device whose every other link now moves with constrained, predetermined motion relative to the frame. Drive the mechanism with forces and take work out — connect a piston to gas pressure and a load to the crankshaft — and it graduates to a machine. Nothing about the geometry changed across the ladder; what changed is function. The chain is geometry, the mechanism is geometry plus an earth, the machine is geometry plus earth plus power.' },
    { kind: 'figure', caption: 'Figure 6 — the ladder and the inversion exit: fixing one link climbs from chain to mechanism, adding forces and work climbs from mechanism to machine; the amber arrow is inversion — fix a different link instead and a different mechanism results while the mobility count never moves.', svg: tomAF6() },
    { kind: 'para', text: 'The amber arrow in Figure 6 is the door this chapter keeps opening through its next three lessons. A chain has as many mechanisms as it has links: fix the frame link of a four-bar and you get the ordinary four-bar mechanism; fix the crank-side link and you get a different mechanism with different motion paths — same chain, same pairs, same mobility count n. This relabelling of which link is earth is called inversion, and it is the cheapest design trick in the whole subject: one chain, several machines, zero new hardware. The slider-crank chain alone yields the reciprocating engine, the oscillating-cylinder engine, the rotary aero engine and the pendulum pump — four machines from one geometry — and lesson 1.3 walks that family in full. The count invariance is the law that makes inversion safe: n = 3(l − 1) − 2j − h never asked which link you fixed, so no choice of frame moves the mobility.' },
    { kind: 'callout', tone: 'exam', title: 'Why GATE 2026 ME Section 2 opens here', text: 'The syllabus names Section 2 \u2018Theory of Machines and Vibrations\u2019 and its first bullets are exactly this vocabulary: planar and spatial linkages, pairs and their classification, degrees of freedom, Grashof\u2019s criterion, inversions. Questions price the mobility census (Kutzbach with higher-pair traps), the pair-questionnaire rows, and the chain relations — all drilled in this lesson\u2019s exercises. The lesson\u2019s engine register (the workshop four-bar, mobility n = 1) rides into lesson 1.2, where Grashof\u2019s law sorts its inversions.' },
    { kind: 'para', text: 'One habit closes the lesson: compute n before you believe any claim about an assembly\u2019s motion. The census is one line of arithmetic, it catches over-constrained designs before they are machined, catches under-constrained sketches before they are analysed, and tells you how many inputs a test rig will need. In the exercises that follow, every question is that habit on a fresh assembly — and the counting traps (ternary links, higher pairs, redundant constraints) are the ones the examination sets on purpose. Work them with the ledger open: l, then j, then h, then n, then the verdict.' },
    { kind: 'exercises', title: 'Exercises — the mobility habit on fresh assemblies', sets: [
      { level: 'L1', questions: [
        { q: 'Classify each as a rigid, flexible or fluid link, one sentence of defence each: (a) a lathe bed, (b) the belt of a belt drive, (c) the oil column in a hydraulic jack, (d) the connecting rod of a compressor.', solution: [
          'Split the four by how their material carries motion.',
          '(a) The lathe bed carries cutting loads with deflection too small to alter any motion — a rigid link: it resists as a body.',
          'Now (b) the belt transmits motion only in tension; it cannot push the driven pulley and sags unloaded — a flexible link: motion rides on pull, not on body stiffness.',
          '(c) The oil column obeys Pascal’s law: pressure applied at the plunger reappears at the ram, transmitting motion through fluid — a fluid link.',
          'So (d) the connecting rod moves as one rigid whole between its two bearing axes despite webs and oil holes — a rigid link: shape is never the criterion, resistance is.',
          'Hence the census: (a) rigid, (b) flexible, (c) fluid, (d) rigid.',
        ], answer: '(a) rigid · (b) flexible · (c) fluid · (d) rigid — the resistant-body test, not the material, decides the class.' },
        { q: 'Define a kinematic pair, and explain why two plates riveted into one bracket form no pair however many rivets you add.', solution: [
          'Start from the two-clause definition: two links in contact, permitting relative motion.',
          'Take the riveted plates: the rivets kill every relative motion — the plates now move as one body.',
          'Check the definition against the assembly: contact holds, but the relative-motion clause fails — the two plates are one link, and a link has no pair with itself.',
          'Now compare a journal: shaft in its bearing — contact holds AND the shaft turns; both clauses live, so the pair exists.',
          'Hence the rule: a pair is a joint that ALLOWS a definite relative motion; fasteners that forbid all motion merge links instead of pairing them.',
        ], answer: 'A kinematic pair is two links in contact that permit relative motion; riveted plates permit none, so they are one link — no pair.' },
        { q: 'Name the three kinds of constrained motion and attach one real machine element to each kind.', solution: [
          'Recall the ladder: complete by shape, incomplete by shape alone, successful by shape plus force.',
          'Completely constrained: the square key sliding in its square hole — geometry permits one direction and forbids the rest; the machine element is the rectangular spline or keyway.',
          'Now incomplete: a plain shaft in a plain circular bore — turn or slide or both; the element is the loose idler bush before its circlip is set.',
          'So successful: the same shaft seated in a footstep bearing under the rotor’s weight — the load closes the geometry’s ambiguity; gravity-loaded cams and tensioned belts live here too.',
          'Hence the mapping: complete = keyway, incomplete = plain bore, successful = footstep bearing (or any force-closed seating).',
        ], answer: 'Completely — square key in keyway; incompletely — plain shaft in bore; successfully — shaft in footstep bearing under load W.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the pair questionnaire (by motion, by contact, by closure) on: (a) a nut on a power screw, (b) a cam against its flat-face follower, (c) a ball in a socket, (d) a wheel rolling on a rail.', solution: [
          'Take the three questions in order for each pair — the answers are independent.',
          '(a) Nut on screw: motion is the helical compound of turn and advance → screw pair; the thread flanks meet over surfaces → lower; the nut is wrapped by… rather, the thread engages itself → self-closed.',
          'Now (b) cam on flat-face follower: the relative motion mixes turning of the cam with sliding of the contact patch → sliding-turning mix; contact is a line on the flat face → higher; the spring (or gravity) holds the touch → force-closed.',
          'So (c) ball in socket: rotation about any axis through the centre → spherical; surface on surface → lower; the socket cups the ball → self-closed.',
          '(d) Wheel on rail: rolling without slip → rolling; a line of contact on the tread → higher; gravity presses wheel to rail → force-closed.',
          'Hence the rows: (a) screw · lower · self-closed; (b) sliding-turning · higher · force-closed; (c) spherical · lower · self-closed; (d) rolling · higher · force-closed.',
        ], answer: '(a) screw/lower/self-closed · (b) sliding-turning/higher/force-closed · (c) spherical/lower/self-closed · (d) rolling/higher/force-closed.' },
        { q: 'Verify both counting relations on the binary four-loop (four binary links, four turning pairs), then state what the relations demand of any simple binary chain.', solution: [
          'Take the relation l = 2p − 4 with l = 4 and p = 4.',
          'Read: 2p − 4 = 2×4 − 4 = 4 = l — the link side holds.',
          'Now the joint relation j = (3l − 4)/2 = (12 − 4)/2 = 4 — the four pins are exactly the demanded count.',
          'Check Kutzbach as the third road: n = 3(4 − 1) − 2×4 = 9 − 8 = 1 — one input, a constrained chain, all three reads agreeing.',
          'Hence the demand: among pure-binary loops the relations admit only the quadric cycle — any larger constrained chain must recruit ternary links, and then the joint census (ends ÷ 2) prices the joints.',
        ], answer: '4 = 2×4 − 4 and j = (3×4 − 4)/2 = 4 — both hold; the quadric cycle is the only pure-binary chain.' },
        { q: 'Compute the Kutzbach read for l = 5, j = 5, h = 0 and interpret it as a machine requirement.', solution: [
          'Assemble the criterion: n = 3(l − 1) − 2j − h.',
          'Substitute: n = 3(5 − 1) − 2×5 − 0.',
          'Multiply: n = 12 − 10 = 2.',
          'Now interpret: two independent inputs are needed — drive one link and the rest of the pentagon still wanders.',
          'So the assembly is a two-input mechanism: either add a pair (reaching the l = 2p − 4 demand of six links) or accept two coordinated actuators as programmable machines deliberately do.',
          'Hence the read: n = 2 — the five-loop is not a single-input machine; it is one freedom short of constraint.',
        ], answer: 'n = 2 — a two-input mechanism; the pentagon needs a second driver or a sixth link.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Three binary assemblies with turning pairs are proposed: (a) l = 4, j = 4; (b) l = 5, j = 5; (c) l = 3, j = 3. Test each by the counting relations AND the Kutzbach census, and label each assembly chain, unconstrained loop, or structure.', solution: [
          'Run the three-census on each candidate — relations first, mobility second.',
          '(a) l = 2j − 4 → 4 = 2×4 − 4 = 4 holds; Kutzbach n = 3(3) − 8 = 1 → the quadric cycle: a chain, one input drives it.',
          'Now (b) 5 = 2×5 − 4 = 6 fails; n = 3(4) − 10 = 2 → an unconstrained loop: it closes but flops — not a chain.',
          'So (c) 3 = 2×3 − 4 = 2 fails the other way — more constraint than links; n = 3(2) − 6 = 0 → a structure: the triangle moves as one rigid body, useful as a truss panel, useless as a mechanism.',
          'Check the pattern: the relations demand exactly one surplus freedom after the pairs eat theirs — (a) hits it, (b) overshoots, (c) undershoots.',
          'Hence the labels: (a) chain (n = 1); (b) unconstrained loop (n = 2); (c) structure (n = 0).',
        ], figures: [{ caption: 'The mobility ladder for the three reads: the triad sits at n = 0 (structure), the quadric cycle at n = 1 (mechanism), the free pentagon at n = 2 (two inputs) — constraint lives between over- and under-pairing.', svg: tomAS2() }], answer: '(a) chain, n = 1 · (b) unconstrained loop, n = 2 · (c) structure, n = 0.' },
        { q: 'Read the Kutzbach census with its verdict for each: (a) l = 4, j = 4, h = 0; (b) l = 3, j = 2, h = 1; (c) l = 6, j = 8, h = 0; (d) l = 4, j = 3, h = 1.', solution: [
          'Take the criterion line by line: n = 3(l − 1) − 2j − h.',
          '(a) n = 3(3) − 8 − 0 = 1 → single-input mechanism — the four-bar class.',
          'Now (b) n = 3(2) − 4 − 1 = 1 → single-input mechanism — the cam triad of the worked example; the higher pair eats one freedom.',
          'So (c) n = 3(5) − 16 − 0 = −1 → redundant constraints: over-paired, statically indeterminate, binding-prone.',
          '(d) n = 3(3) − 6 − 1 = 2 → two-input mechanism — drive two links or accept partial motion.',
          'Hence the verdicts: (a) 1 mechanism; (b) 1 mechanism; (c) −1 redundant; (d) 2 two-input — the h-entry shifts verdicts exactly as the census promises.',
        ], answer: '(a) n = 1 mechanism · (b) n = 1 mechanism · (c) n = −1 redundant constraints · (d) n = 2 two-input mechanism.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A single-input mechanism (n = 1, h = 0) is wanted on six links. Use Grübler\u2019s equation to find the joint count, verify it against the identity 3l − 2j − 4 = 0, and find how many ternary links the design must cast.', solution: [
          'Grübler at n = 1: 3(l − 1) − 2j = 1 with l = 6.',
          'Substitute: 3(5) − 2j = 1 → 15 − 2j = 1.',
          'Solve: 2j = 14 → j = 7 joints.',
          'Check the identity road: 3l − 2j − 4 = 18 − 14 − 4 = 0 ✓ — both forms agree.',
          'Now the ternary census: 7 joints demand 14 pair-ends; six links carry 3t + 2(6 − t) ends where t ternaries ride the chain.',
          'So 3t + 12 − 2t = 14 → t = 2 ternary links (plus four binary).',
          'Hence the design: six links, seven joints, two ternaries — the six-bar that lesson 2’s displacement analysis will ride.',
        ], answer: 'j = 7 · identity 18 − 14 − 4 = 0 holds · exactly 2 ternary links (with 4 binary).' },
        { q: 'Census the slider-crank (frame, crank, connecting rod, slider; three turning pairs and one sliding pair), then argue why fixing the crank or the rod instead of the frame leaves the mobility untouched.', solution: [
          'Name the census: l = 4, and the pairs: three turning + one sliding, all lower → j = 4, h = 0.',
          'Read Kutzbach: n = 3(4 − 1) − 2×4 − 0 = 9 − 8 = 1.',
          'Now the invariance argument: the criterion counts links, lower pairs and higher pairs — it never asks WHICH link is earth.',
          'Fix the crank instead: still l = 4, still 3 turning + 1 sliding, still n = 1 — a different mechanism (the rotary-engine class of lesson 1.3) with the same mobility.',
          'So the sliding pair may change role (the cylinder swings instead of the piston slides) but the census ledger is untouched.',
          'Hence the law: inversion re-aims motion, never mobility — all four slider-crank inversions ride n = 1.',
        ], answer: 'n = 1 on the frame choice — and by the count-invariance law, on every inversion: the formula never asks which link is fixed.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A colleague counts a six-link assembly (two ternary links, four binary links, all turning pairs) as having six joints — one per link — and predicts a two-input mechanism. Audit the count, compute the true joint number, and deliver the correct mobility with its verdict.', solution: [
          'Reject the per-link shortcut at once: joints live where two pair-ends meet, not one per link.',
          'Count ends honestly: 2 ternary × 3 + 4 binary × 2 = 6 + 8 = 14 pair-ends.',
          'Now divide: every turning joint ties exactly two ends → j = 14 ÷ 2 = 7 joints, not 6.',
          'Re-run the mobility with the audited census: n = 3(6 − 1) − 2×7 − 0 = 15 − 14 = 1.',
          'So the assembly is a single-input mechanism — one driver determines it, not two.',
          'Check the Grübler cross-read: 3l − 2j − 4 = 18 − 14 − 4 = 0 ✓ — the six-link with two ternaries is exactly the Grübler-class single-input chain.',
          'Hence the audit: the colleague’s count of 6 joints smuggled in a fake freedom (n would read 15 − 12 = 3); the true census j = 7 gives n = 1, single-input.',
        ], figures: [{ caption: 'The joint-census audit: the ternary link carries three pair-ends and each binary two, so the six-link chain carries 14 ends and 7 joints — the census box totals the ends, divides by two, and reads Grübler n = 1.', svg: tomAS1() }], answer: 'j = 7 (14 ends ÷ 2), n = 3(5) − 2(7) = 1 — a single-input mechanism; the colleague’s count of 6 joints over-credited freedom.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A designer proposes a planar eight-link assembly, all binary links, only turning pairs (h = 0). (a) What mobility does the closed binary loop (j = 8) actually deliver? (b) How many joints does Grübler demand for n = 1, and can eight binary links supply them? (c) How many ternary links must replace binaries to meet the demand, and what is the final census?', solution: [
          'Take (a) first: closed binary loop, l = 8, j = 8 → n = 3(8 − 1) − 2×8 = 21 − 16 = 5.',
          'So the proposal as drawn is a five-input assembly — a free-floating scaffold, no machine at all.',
          'Now (b): Grübler at n = 1 demands 3(7) − 2j = 1 → 2j = 20 → j = 10 joints.',
          'Check supply: eight binary links carry only 16 pair-ends → at most 8 joints — ten is impossible without ternaries.',
          'So (c): let t ternaries replace binaries; ends = 3t + 2(8 − t) = 16 + t; demand ends = 2j = 20 → t = 4.',
          'Verify the final census: 4 ternary + 4 binary → ends 12 + 8 = 20 → j = 10 → n = 21 − 20 = 1 ✓ single-input.',
          'Hence the design correction: four binaries must be re-cast as ternaries (10 joints over 20 ends), or the builder accepts five actuators — the census is the contract between links and joints.',
        ], answer: '(a) n = 5, no machine · (b) j = 10 demanded, 8 binary links max out at 8 · (c) 4 ternary links → ends 20, j = 10, n = 1 single-input.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A ball rolling in its race forms which family BY CONTACT?', options: [
        'lower pair — the ball touches its race over a wide visual area',
        'higher pair — the contact is a point, consuming exactly one degree of freedom',
        'screw pair — rolling and advancing compound into a helix',
        'spherical pair — the ball may rotate about any axis through its centre',
        'no pair at all until a load is applied to seat it',
      ], answer: 1, explain: 'Rolling contact is point contact — the higher-pair signature that enters the Kutzbach ledger as the single −h term. Option 0 mistakes the ball\u2019s visual bulk for contact area; what carries kinematic weight is the touching patch, and it is a point. Option 2 confuses the motion families: a screw pair compounds turn and advance on a helix, which rolling never does. Option 3 answers the by-motion question, not the by-contact question — the three classifications are independent and a full name carries all three. Option 4 forgets that force-closed pairs are pairs for exactly as long as their force lasts.' },
      { q: 'A shaft seated in a footstep bearing under the rotor\u2019s weight turns about its axis and never walks. The constraint is…', options: [
        'completely constrained — the bearing geometry alone forbids the walk',
        'incompletely constrained — the shaft may turn or slide at will',
        'redundantly constrained — the bearing supplies more pairs than the census needs',
        'successfully constrained — geometry permits slide and turn alike, and the load closes what geometry leaves open',
        'unconstrained — a footstep bearing imposes no kinematic condition at all',
      ], answer: 3, explain: 'A circular bore cannot by itself forbid the axial slide — that bare read is the incompletely constrained kind; the footstep design adds the load W pressing the conical end into its cup, so geometry plus force together deliver one definite path: the successful kind. Option 0 credits the shape with work the force does. Option 1 stops at the bare hole and ignores the footstep\u2019s whole purpose. Option 2 borrows the n < 0 census verdict — nothing here is over-paired. Option 4 forgets that the seated cone kills both translations and leaves the turn.' },
      { q: 'On a binary five-loop (five links, five turning pairs) the counting relations read…', options: [
        'l = 2p − 4 gives 5 = 6, so the loop is a sound chain',
        'j = (3l − 4)/2 gives 5 = 5.5 — close enough to build as-is',
        'both relations hold and the loop is a two-input mechanism',
        'the relations simply do not apply to loops of five links',
        'l = 2p − 4 fails (5 against the demanded 6) and the loop is not a chain — Kutzbach agrees at n = 2',
      ], answer: 4, explain: 'The relation demands l = 2×5 − 4 = 6 links for five pairs; five links leave one freedom the pairs cannot eat, and the census confirms: n = 3(4) − 10 = 2 — two inputs, an unconstrained loop. Option 0 misreads an inequality as a pass. Option 1 rounds toward disaster; constraint is not an approximation. Option 2 recites the arithmetic of a different assembly. Option 3 is the coward\u2019s exit — the relations apply to every simple binary loop, and here they simply fail.' },
      { q: 'The Kutzbach census of (l, j, h) = (4, 4, 0) reads…', options: [
        'n = 0 — a structure; weld it and use it as a frame',
        'n = 1 — a single-input mechanism; drive one link and the rest follows',
        'n = 2 — two coordinated inputs are needed',
        'n = −1 — redundant constraints will bind the assembly',
        'n = 3 — the links remain free bodies',
      ], answer: 1, explain: 'n = 3(4 − 1) − 2×4 − 0 = 9 − 8 = 1: one input determines the four-bar — the quadric cycle this chapter\u2019s workshop register rides. Option 0 is the (3,3) triad\u2019s verdict, not this one. Option 2 belongs to the free five-loop. Option 3 belongs to (6,8) — more pairs than freedom requires. Option 4 forgets that fixing one link and adding four pairs was the entire exercise: the freedoms were spent on purpose.' },
      { q: 'Fixing a DIFFERENT link of the same chain to be the frame…', options: [
        'changes which mechanism you get but never the mobility count — the criterion never asked which link you fixed',
        'changes the mobility in proportion to the fixed link\u2019s size',
        'creates a new chain with different pairs altogether',
        'is forbidden — a chain has exactly one legal frame choice',
        'turns the mechanism back into a machine without any power source',
      ], answer: 0, explain: 'Inversion re-aims the mechanism while the Kutzbach ledger stands: the formula counts links, lower pairs and higher contacts, and a change of earth touches none of them — the slider-crank\u2019s four inversions all ride n = 1. Option 1 invents a size law no formula knows. Option 2 confuses relabelling the frame with rewiring the pairs. Option 3 is falsified by the whole inversion family of lesson 1.3. Option 4 mixes the ladder\u2019s rungs — it is power, not frame choice, that makes the machine.' },
    ] },
  ],
}
