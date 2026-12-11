import type { Lesson } from '../../../src/data/library/types'

/**
 * part-anat203.ts — part file for ANATOMY lesson 2.3
 * "The Nerve-Injury Registers Priced" (EXAM-GAP LANE RUN 12, seat 12-c).
 *
 * The lesson: the nerve-injury registers — every named palsy is a LEVEL
 * (root/trunk/cord/terminal) plus a TERRITORY (2.2's map) read as a posture.
 * Erb's = upper trunk C5+C6, the waiter's-tip posture with its five
 * components; Klumpke's = lower trunk C8+T1, the claw hand with Horner's
 * rider via the T1 sympathetics; radial @ spiral groove = wrist drop with
 * the triceps spared; median @ carpal tunnel = thenar wasting with the
 * palmar cutaneous escape; ulnar @ elbow = claw of digits 4-5, Froment's
 * sign, and the ulnar paradox (higher lesion, milder claw, via FDP); the
 * hand's sensory census priced as 3.5 + 1.5 = 5.0 digits.
 *
 * Pinned numbers recomputed in v-anat203.ts; palette = the proven warm
 * table only; helpers prefixed anat2C so sibling seats cannot collide.
 */

const anat2CPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const

const anat2CFONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const anat2CR = (v: number): number => Math.round(v * 10) / 10

const anat2CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${anat2CR(w)} ${anat2CR(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${anat2CFONT}">${body}</svg>`

const anat2CTxt = (
  x: number, y: number, s: string,
  size = 12, color: string = anat2CPAL.ink, anchor: string = 'middle', weight: string = '600',
): string =>
  `<text x="${anat2CR(x)}" y="${anat2CR(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = anat2CPAL.ink, w = 2.4, dash: string = '',
): string =>
  `<line x1="${anat2CR(x1)}" y1="${anat2CR(y1)}" x2="${anat2CR(x2)}" y2="${anat2CR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat2CDot = (x: number, y: number, color: string = anat2CPAL.ink, r = 3.4): string =>
  `<circle cx="${anat2CR(x)}" cy="${anat2CR(y)}" r="${r}" fill="${color}"/>`

const anat2CRect = (
  x: number, y: number, w: number, h: number,
  fill: string = 'none', stroke: string = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${anat2CR(x)}" y="${anat2CR(y)}" width="${anat2CR(w)}" height="${anat2CR(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const anat2CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = anat2CPAL.ink, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len, uy = dy / len
  const hx = x2 - ux * 7, hy = y2 - uy * 7
  const px = -uy * 4, py = ux * 4
  return anat2CLine(x1, y1, hx, hy, color, w)
    + `<polygon points="${anat2CR(x2)},${anat2CR(y2)} ${anat2CR(hx + px)},${anat2CR(hy + py)} ${anat2CR(hx - px)},${anat2CR(hy - py)}" fill="${color}"/>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the colour */
const anat2CBADGE_R = 11
const anat2CBadge = (x: number, y: number, digit: string, ring: string): string =>
  `<circle cx="${anat2CR(x)}" cy="${anat2CR(y)}" r="${anat2CBADGE_R}" fill="${anat2CPAL.tintA}" stroke="${ring}" stroke-width="2.6"/>`
  + `<text x="${anat2CR(x)}" y="${anat2CR(y + 4)}" font-size="12" fill="${anat2CPAL.inkOnPaper}" text-anchor="middle" font-weight="700">${digit}</text>`

/* chip label: pill width COMPUTED from the label, pill text >= 9.5 */
const anat2CPill = (x: number, y: number, s: string, fill: string, stroke: string, ink: string): string => {
  const w = s.length * 5.8 + 16
  return `<rect x="${anat2CR(x - w / 2)}" y="${anat2CR(y - 10)}" width="${anat2CR(w)}" height="20" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`
    + `<text x="${anat2CR(x)}" y="${anat2CR(y + 4)}" font-size="10.5" fill="${ink}" text-anchor="middle" font-weight="600">${s}</text>`
}

/* F1 — the plexus ladder with the five lesion registers flagged */
const anat2CFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 372, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  // column headers
  parts.push(anat2CTxt(90, 36, 'ROOTS', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(280, 36, 'TRUNKS', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(470, 36, 'CORDS', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(640, 36, 'TERMINALS', 12, anat2CPAL.tealInk, 'middle', '700'))
  // roots: five stubs with dots
  const rootY = [80, 115, 150, 185, 220]
  const rootNames = ['C5', 'C6', 'C7', 'C8', 'T1']
  for (let i = 0; i < 5; i++) {
    parts.push(anat2CLine(90, rootY[i], 90, rootY[i], anat2CPAL.teal, 2))
    parts.push(anat2CDot(90, rootY[i], anat2CPAL.teal, 4.4))
    parts.push(anat2CTxt(80, rootY[i] + 4, rootNames[i], 11.5, anat2CPAL.tealInk, 'end', '700'))
  }
  // trunks: three thick bars
  const trunkTop = [82, 137, 192]
  const trunkBot = [112, 167, 222]
  for (let i = 0; i < 3; i++) parts.push(anat2CLine(280, trunkTop[i], 280, trunkBot[i], anat2CPAL.structure, 6))
  // root -> trunk connectors
  parts.push(anat2CLine(94, 80, 278, 92, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 115, 278, 102, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 150, 278, 150, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 185, 278, 198, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 220, 278, 210, anat2CPAL.mid, 1.8))
  // trunk labels, anchored LEFT of the bars, clear of the connector fan
  parts.push(anat2CTxt(275, 126, 'upper trunk \u00b7 C5 + C6', 10.5, anat2CPAL.ink, 'end'))
  parts.push(anat2CTxt(275, 181, 'middle trunk \u00b7 C7', 10.5, anat2CPAL.ink, 'end'))
  parts.push(anat2CTxt(265, 240, 'lower trunk \u00b7 C8 + T1', 10.5, anat2CPAL.ink, 'end'))
  // the two trunk-level flags
  parts.push(anat2CDot(280, 76, anat2CPAL.warn, 4.4))
  parts.push(anat2CTxt(280, 64, 'Erb\u2019s', 11, anat2CPAL.warn, 'middle', '700'))
  parts.push(anat2CDot(280, 230, anat2CPAL.warn, 4.4))
  parts.push(anat2CTxt(280, 256, 'Klumpke\u2019s', 11, anat2CPAL.warn, 'middle', '700'))
  // cords: three bars
  const cordTop = [100, 170, 230]
  const cordBot = [140, 210, 270]
  for (let i = 0; i < 3; i++) parts.push(anat2CLine(470, cordTop[i], 470, cordBot[i], anat2CPAL.teal, 6))
  parts.push(anat2CTxt(470, 94, 'posterior cord', 10.5, anat2CPAL.ink))
  parts.push(anat2CTxt(470, 224, 'lateral cord', 10.5, anat2CPAL.ink))
  parts.push(anat2CTxt(470, 284, 'medial cord', 10.5, anat2CPAL.ink))
  // trunk -> cord connectors (posterior divisions from all three trunks)
  parts.push(anat2CLine(288, 90, 468, 112, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 104, 468, 180, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 145, 468, 124, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 158, 468, 186, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 200, 468, 132, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 212, 468, 244, anat2CPAL.mid, 1.6))
  // terminals
  parts.push(anat2CLine(478, 108, 598, 80, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 132, 598, 160, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 182, 598, 120, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 204, 598, 200, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 244, 598, 200, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 262, 598, 262, anat2CPAL.ink, 2.6))
  parts.push(anat2CTxt(604, 84, 'axillary', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 124, 'musculocutaneous', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 164, 'radial', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 204, 'median', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 266, 'ulnar', 11, anat2CPAL.ink, 'start', '600'))
  // the three limb-level registers, honest and outside the fan
  parts.push(anat2CDot(70, 330, anat2CPAL.warn, 4))
  parts.push(anat2CTxt(84, 334, 'radial @ spiral groove \u2192 wrist drop \u00b7 median @ carpal tunnel \u2192 ape hand', 11, anat2CPAL.warn, 'start', '700'))
  parts.push(anat2CDot(70, 352, anat2CPAL.warn, 4))
  parts.push(anat2CTxt(84, 356, 'ulnar @ elbow \u2192 claw of digits 4 and 5 \u00b7 read the LEVEL, then the TERRITORY, then name the posture', 11, anat2CPAL.warn, 'start', '700'))
  return anat2CSvg(720, 392, aria, parts.join(''))
}

/* F2 — the waiter's-tip posture with the five components badged */
const anat2CFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 380, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(360, 40, 'ERB\u2019S PALSY — the waiter\u2019s-tip posture, upper trunk C5 + C6', 12.5, anat2CPAL.ink, 'middle', '700'))
  // the posture sketch: torso edge, arm hanging adducted, elbow extended, wrist flexed
  parts.push(anat2CLine(150, 80, 150, 340, anat2CPAL.structure, 5))
  parts.push(anat2CDot(150, 110, anat2CPAL.conn, 5))
  parts.push(anat2CLine(150, 110, 150, 215, anat2CPAL.ink, 3.4))
  parts.push(anat2CDot(150, 215, anat2CPAL.conn, 4.4))
  parts.push(anat2CLine(150, 215, 150, 320, anat2CPAL.ink, 3.4))
  parts.push(anat2CDot(150, 320, anat2CPAL.warn, 4.4))
  parts.push(anat2CLine(150, 320, 172, 352, anat2CPAL.ink, 3.4))
  parts.push(anat2CRect(168, 344, 22, 18, anat2CPAL.paper, anat2CPAL.ink, 2, 6))
  // the internal-rotation cue: palm turns backward (label moved to the palm itself,
  // clear of the legend badge column)
  parts.push(anat2CLine(194, 353, 206, 353, anat2CPAL.accent, 1.8, '4 3'))
  parts.push(anat2CTxt(212, 358, 'palm turns backward', 10.5, anat2CPAL.accent, 'start'))
  // badges beside their components
  parts.push(anat2CBadge(118, 165, '1', anat2CPAL.mid))
  parts.push(anat2CBadge(205, 118, '2', anat2CPAL.accent))
  parts.push(anat2CLine(200, 118, 158, 112, anat2CPAL.accent, 1.2))
  parts.push(anat2CBadge(118, 218, '3', anat2CPAL.teal))
  parts.push(anat2CBadge(118, 270, '4', anat2CPAL.conn))
  parts.push(anat2CBadge(118, 325, '5', anat2CPAL.warn))
  parts.push(anat2CLine(129, 325, 146, 322, anat2CPAL.warn, 1.2))
  // the legend: five priced components
  parts.push(anat2CTxt(250, 80, 'the five components, each priced to its lost register', 12, anat2CPAL.ink, 'start', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['1', 'arm adducted — the abductors are lost', 'deltoid via the axillary nerve: the shoulder\u2019s abduction register', anat2CPAL.mid],
    ['2', 'arm internally rotated — the rotators are lost', 'infraspinatus and teres minor via suprascapular and axillary', anat2CPAL.accent],
    ['3', 'elbow extended — the flexors are lost', 'biceps and brachialis via the musculocutaneous nerve', anat2CPAL.teal],
    ['4', 'forearm pronated — the supination pair is lost', 'biceps and supinator, the two supinators, silenced', anat2CPAL.conn],
    ['5', 'wrist flexed — the extensors are weakened', 'the C5 to C6 wrist extensors of the radial nerve', anat2CPAL.warn],
  ]
  const ys = [115, 165, 215, 265, 315]
  for (let i = 0; i < 5; i++) {
    parts.push(anat2CBadge(262, ys[i] - 4, rows[i][0], rows[i][2]))
    parts.push(anat2CTxt(284, ys[i], rows[i][1], 11.5, anat2CPAL.ink, 'start', '600'))
    parts.push(anat2CTxt(284, ys[i] + 16, rows[i][2], 10.5, anat2CPAL.mid, 'start'))
  }
  parts.push(anat2CTxt(360, 382, 'birth traction or a falling shoulder stretches the upper trunk: C5 + C6 pulled apart', 10.5, anat2CPAL.mid))
  return anat2CSvg(720, 400, aria, parts.join(''))
}

/* F3 — claw hand vs ape hand, side by side */
const anat2CFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 380, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CLine(370, 60, 370, 340, anat2CPAL.sep, 2))
  parts.push(anat2CTxt(180, 50, 'THE CLAW HAND — the ulnar register', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(540, 50, 'THE APE HAND — the median register', 12, anat2CPAL.accent, 'middle', '700'))
  // left hand: palm + straight index/middle + clawed ring/little
  parts.push(anat2CRect(70, 120, 150, 120, anat2CPAL.paper, anat2CPAL.ink, 2, 18))
  parts.push(anat2CRect(190, 120, 30, 120, anat2CPAL.tintB, '', 0, 10, 0.75))
  parts.push(anat2CLine(96, 120, 96, 78, anat2CPAL.ink, 5))
  parts.push(anat2CLine(131, 120, 131, 74, anat2CPAL.ink, 5))
  parts.push(anat2CLine(166, 120, 174, 96, anat2CPAL.warn, 5))
  parts.push(anat2CLine(174, 96, 166, 80, anat2CPAL.warn, 5))
  parts.push(anat2CLine(200, 122, 208, 100, anat2CPAL.warn, 5))
  parts.push(anat2CLine(208, 100, 200, 86, anat2CPAL.warn, 5))
  parts.push(anat2CLine(57, 205, 57, 158, anat2CPAL.ink, 5))
  parts.push(anat2CDot(174, 96, anat2CPAL.warn, 3.2))
  parts.push(anat2CDot(166, 80, anat2CPAL.warn, 3.2))
  parts.push(anat2CDot(208, 100, anat2CPAL.warn, 3.2))
  parts.push(anat2CDot(200, 86, anat2CPAL.warn, 3.2))
  parts.push(anat2CLine(210, 92, 236, 95, anat2CPAL.warn, 1.2))
  parts.push(anat2CTxt(242, 98, 'digits 4 and 5', 10.5, anat2CPAL.warn, 'start', '700'))
  parts.push(anat2CTxt(180, 268, 'digits 4 and 5: MCP hyperextension, IP flexion', 11, anat2CPAL.ink))
  parts.push(anat2CTxt(180, 288, 'the ulnar border (shaded) wastes: hypothenar + interossei', 10.5, anat2CPAL.accent))
  parts.push(anat2CTxt(180, 308, 'Froment\u2019s sign: the thumb\u2019s IP flexes to grip the paper', 10.5, anat2CPAL.mid))
  // right hand: all fingers straight, thumb unopposed in the palm plane
  parts.push(anat2CRect(410, 120, 150, 120, anat2CPAL.paper, anat2CPAL.ink, 2, 18))
  parts.push(anat2CLine(436, 120, 436, 76, anat2CPAL.ink, 5))
  parts.push(anat2CLine(471, 120, 471, 72, anat2CPAL.ink, 5))
  parts.push(anat2CLine(506, 120, 506, 78, anat2CPAL.ink, 5))
  parts.push(anat2CLine(541, 120, 541, 82, anat2CPAL.ink, 5))
  parts.push(anat2CLine(442, 200, 448, 150, anat2CPAL.ink, 5))
  parts.push(anat2CLine(448, 150, 452, 128, anat2CPAL.ink, 5))
  parts.push(anat2CLine(410, 190, 452, 190, anat2CPAL.accent, 1.6, '5 4'))
  parts.push(anat2CTxt(432, 254, 'the wasted thenar zone', 10.5, anat2CPAL.accent, 'middle', '700'))
  parts.push(anat2CTxt(540, 268, 'the ape hand: the thumb lies in the palm plane', 11, anat2CPAL.ink))
  parts.push(anat2CTxt(540, 288, 'thenar wasting: the eminence flattens (dashed zone)', 10.5, anat2CPAL.accent))
  parts.push(anat2CTxt(540, 308, 'the palmar cutaneous branch spares thenar SKIN', 10.5, anat2CPAL.mid))
  parts.push(anat2CTxt(360, 370, 'two hands, two registers: the ulnar claw flexes; the median ape hand cannot oppose', 10.5, anat2CPAL.tealInk))
  return anat2CSvg(720, 392, aria, parts.join(''))
}

/* F4 — the hand's sensory territories, palm view */
const anat2CFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 420, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(360, 52, 'the hand\u2019s sensory census — palmar view, right hand', 12.5, anat2CPAL.ink, 'middle', '700'))
  // median territory: thumb + index + middle + the lateral half of ring
  parts.push(anat2CRect(225, 238, 66, 36, anat2CPAL.tintA, anat2CPAL.mid, 2, 16))
  parts.push(anat2CRect(295, 180, 200, 150, anat2CPAL.paper, anat2CPAL.ink, 2, 20))
  parts.push(anat2CRect(315, 110, 38, 72, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CRect(360, 108, 38, 74, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CRect(405, 110, 19, 72, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CRect(315, 182, 83, 146, anat2CPAL.tintA, '', 0, 12, 0.55))
  // ulnar territory: the medial half of ring + little
  parts.push(anat2CRect(424, 110, 19, 72, anat2CPAL.tintB, anat2CPAL.accent, 2, 8))
  parts.push(anat2CRect(450, 112, 38, 70, anat2CPAL.tintB, anat2CPAL.accent, 2, 8))
  parts.push(anat2CRect(405, 182, 88, 146, anat2CPAL.tintB, '', 0, 12, 0.55))
  parts.push(anat2CLine(424, 106, 424, 182, anat2CPAL.ink, 2, '4 3'))
  // letter marks inside the strips
  parts.push(anat2CTxt(334, 130, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(379, 130, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(414, 130, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(433, 130, 'U', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(469, 130, 'U', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(258, 260, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  // chips
  parts.push(anat2CPill(310, 92, 'median 3.5', anat2CPAL.tintA, anat2CPAL.mid, anat2CPAL.tealInk))
  parts.push(anat2CPill(452, 92, 'ulnar 1.5', anat2CPAL.tintB, anat2CPAL.accent, anat2CPAL.accent))
  // legend
  parts.push(anat2CRect(540, 150, 16, 16, anat2CPAL.tintA, anat2CPAL.mid, 1.6, 4))
  parts.push(anat2CTxt(566, 163, 'median — lateral 3.5', 11.5, anat2CPAL.ink, 'start'))
  parts.push(anat2CRect(540, 190, 16, 16, anat2CPAL.tintB, anat2CPAL.accent, 1.6, 4))
  parts.push(anat2CTxt(566, 203, 'ulnar — medial 1.5', 11.5, anat2CPAL.ink, 'start'))
  parts.push(anat2CRect(540, 230, 16, 16, anat2CPAL.grid, anat2CPAL.tealInk, 1.6, 4))
  parts.push(anat2CTxt(566, 243, 'radial — dorsal wedge', 11.5, anat2CPAL.ink, 'start'))
  parts.push(anat2CTxt(566, 261, '(first web space only)', 10.5, anat2CPAL.mid, 'start'))
  // the census arithmetic
  parts.push(anat2CTxt(360, 372, 'the radial wedge lives on the DORSAL surface — the first web space is its whole register', 10.5, anat2CPAL.mid))
  parts.push(anat2CTxt(360, 398, '3.5 + 1.5 = 5.0 — the two long registers price the whole palmar hand', 12.5, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(720, 440, aria, parts.join(''))
}

/* SF1 — level to posture deduction map */
const anat2CSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 660, 310, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(340, 38, 'given the LEVEL (upper trunk), derive the posture: the deduction map', 12, anat2CPAL.ink, 'middle', '700'))
  const rows: Array<[string, string[], string[]]> = [
    ['upper trunk C5 + C6', ['deltoid + cuff rotators', 'lost'], ['arm adducted,', 'internally rotated']],
    ['musculocutaneous cut', ['biceps + supinator', 'lost'], ['elbow extended,', 'forearm pronated']],
    ['radial C5-C6 weakened', ['wrist extensors', 'weakened'], ['wrist flexed', '']],
  ]
  const ys = [95, 175, 255]
  for (let i = 0; i < 3; i++) {
    parts.push(anat2CRect(30, ys[i] - 26, 180, 52, anat2CPAL.tintA, anat2CPAL.conn, 2, 8))
    parts.push(anat2CTxt(120, ys[i] - 4, rows[i][0], 11, anat2CPAL.ink, 'middle', '700'))
    parts.push(anat2CTxt(120, ys[i] + 12, 'the level given', 10, anat2CPAL.mid, 'middle'))
    parts.push(anat2CArrow(214, ys[i], 246, ys[i], anat2CPAL.conn, 2))
    parts.push(anat2CRect(250, ys[i] - 26, 200, 52, anat2CPAL.tintB, anat2CPAL.accent, 2, 8))
    parts.push(anat2CTxt(350, ys[i] - 4, rows[i][1][0], 11, anat2CPAL.ink, 'middle', '600'))
    if (rows[i][1][1]) parts.push(anat2CTxt(350, ys[i] + 12, rows[i][1][1], 11, anat2CPAL.ink, 'middle', '600'))
    parts.push(anat2CArrow(454, ys[i], 486, ys[i], anat2CPAL.conn, 2))
    parts.push(anat2CRect(490, ys[i] - 26, 160, 52, anat2CPAL.paper, anat2CPAL.warn, 2, 8))
    parts.push(anat2CTxt(570, ys[i] - 4, rows[i][2][0], 11, anat2CPAL.warn, 'middle', '700'))
    if (rows[i][2][1]) parts.push(anat2CTxt(570, ys[i] + 12, rows[i][2][1], 11, anat2CPAL.warn, 'middle', '700'))
  }
  parts.push(anat2CTxt(340, 302, 'the five components assemble \u2192 the waiter\u2019s tip, read off the lost nerves', 11.5, anat2CPAL.mid, 'middle', '700'))
  return anat2CSvg(680, 320, aria, parts.join(''))
}

/* SF2 — the ulnar paradox, two panels */
const anat2CSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 680, 310, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  // LOW lesion panel
  parts.push(anat2CRect(30, 60, 300, 215, anat2CPAL.paper, anat2CPAL.teal, 2, 10))
  parts.push(anat2CTxt(180, 85, 'LOW lesion — at the elbow', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CRect(55, 100, 250, 40, anat2CPAL.paper, anat2CPAL.structure, 2, 8))
  parts.push(anat2CTxt(180, 116, 'flexor digitorum profundus ALIVE', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(180, 130, '(ulnar half runs in the forearm)', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(180, 140, 180, 156, anat2CPAL.teal, 2))
  parts.push(anat2CRect(55, 158, 250, 40, anat2CPAL.paper, anat2CPAL.structure, 2, 8))
  parts.push(anat2CTxt(180, 174, 'IP flexion persists + intrinsics lost', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(180, 188, 'the long flexors pull unopposed', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(180, 198, 180, 214, anat2CPAL.teal, 2))
  parts.push(anat2CRect(55, 216, 250, 40, anat2CPAL.tintB, anat2CPAL.warn, 2, 8))
  parts.push(anat2CTxt(180, 240, 'claw: SEVERE — index 2', 11.5, anat2CPAL.warn, 'middle', '700'))
  // HIGH lesion panel
  parts.push(anat2CRect(370, 60, 300, 215, anat2CPAL.paper, anat2CPAL.conn, 2, 10))
  parts.push(anat2CTxt(520, 85, 'HIGH lesion — above the forearm', 12, anat2CPAL.accent, 'middle', '700'))
  parts.push(anat2CRect(395, 100, 250, 40, anat2CPAL.paper, anat2CPAL.warn, 2, 8))
  parts.push(anat2CTxt(520, 116, 'FDP also denervated', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(520, 130, 'the lesion is proximal to its belly', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(520, 140, 520, 156, anat2CPAL.conn, 2))
  parts.push(anat2CRect(395, 158, 250, 40, anat2CPAL.paper, anat2CPAL.warn, 2, 8))
  parts.push(anat2CTxt(520, 174, 'IP flexion drive LOST', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(520, 188, 'nothing flexes the IP joints hard', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(520, 198, 520, 214, anat2CPAL.conn, 2))
  parts.push(anat2CRect(395, 216, 250, 40, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CTxt(520, 240, 'claw: MILD — index 1', 11.5, anat2CPAL.ink, 'middle', '700'))
  parts.push(anat2CTxt(350, 300, 'the paradox priced: higher lesion \u2192 milder claw (2 \u2192 1) — FDP\u2019s lost flexion unclaws the fingers', 11.5, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(700, 320, aria, parts.join(''))
}

/* SF3 — the sensory-loss fraction map */
const anat2CSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 660, 240, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(340, 42, 'the sensory-loss fraction map: five digits, two registers, one census', 12, anat2CPAL.ink, 'middle', '700'))
  // the strip: thumb, index, middle, ring (split), little
  parts.push(anat2CRect(60, 100, 110, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(170, 100, 110, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(280, 100, 110, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(390, 100, 55, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(445, 100, 55, 50, anat2CPAL.tintB, anat2CPAL.accent, 2, 6))
  parts.push(anat2CRect(500, 100, 110, 50, anat2CPAL.tintB, anat2CPAL.accent, 2, 6))
  parts.push(anat2CLine(445, 96, 445, 154, anat2CPAL.ink, 2, '4 3'))
  const seg = ['thumb', 'index', 'middle', 'ring', 'little']
  const segX = [115, 225, 335, 445, 555]
  for (let i = 0; i < 5; i++) parts.push(anat2CTxt(segX[i], 90, seg[i], 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CLine(60, 175, 445, 175, anat2CPAL.mid, 2.4))
  parts.push(anat2CTxt(252, 192, '3.5 digits — median', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CLine(445, 175, 610, 175, anat2CPAL.accent, 2.4))
  parts.push(anat2CTxt(527, 192, '1.5 digits — ulnar', 12, anat2CPAL.accent, 'middle', '700'))
  parts.push(anat2CTxt(340, 222, '3.5 + 1.5 = 5.0 digits covered by the two long registers', 11.5, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(680, 250, aria, parts.join(''))
}

/* SF4 — wrist drop vs the normal extended wrist */
const anat2CSF4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 660, 270, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(340, 42, 'wrist drop vs the normal extended wrist', 12, anat2CPAL.ink, 'middle', '700'))
  // normal: forearm up-slope, hand continuing the line
  parts.push(anat2CLine(100, 190, 190, 125, anat2CPAL.ink, 6))
  parts.push(anat2CLine(190, 125, 245, 95, anat2CPAL.ink, 6))
  parts.push(anat2CDot(190, 125, anat2CPAL.teal, 4.4))
  parts.push(anat2CTxt(172, 235, 'wrist extended — normal', 11.5, anat2CPAL.tealInk, 'middle', '600'))
  parts.push(anat2CTxt(172, 252, 'the extensors hold the line', 10.5, anat2CPAL.mid, 'middle'))
  // wrist drop: same forearm, hand falls
  parts.push(anat2CLine(390, 190, 480, 125, anat2CPAL.ink, 6))
  parts.push(anat2CLine(480, 125, 525, 185, anat2CPAL.ink, 6))
  parts.push(anat2CDot(480, 125, anat2CPAL.warn, 4.4))
  parts.push(anat2CTxt(462, 235, 'wrist drop — the hand falls into flexion', 11.5, anat2CPAL.warn, 'middle', '600'))
  parts.push(anat2CTxt(462, 252, 'gravity wins: no extensor pull', 10.5, anat2CPAL.mid, 'middle'))
  parts.push(anat2CTxt(340, 276, 'the triceps is spared: its branches leave the radial nerve BEFORE the groove', 11, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(680, 290, aria, parts.join(''))
}

export const lessonAnat203: Lesson = {
  id: 'anat-the-nerve-injury-registers-priced',
  number: '2.3',
  title: 'The Nerve-Injury Registers Priced',
  concepts: [
    'Erb\u2019s palsy', 'Klumpke\u2019s palsy', 'wrist drop', 'carpal tunnel',
    'Froment\u2019s sign', 'hand sensory territories',
  ],
  objectives: [
    'Name the four lesion levels of the plexus ladder and apply the level-plus-territory rule to name the posture',
    'Derive the five components of the waiter\u2019s-tip posture from the lost C5-C6 register rather than reciting them',
    'Distinguish the two trunk palsies: Erb\u2019s upper-trunk posture versus Klumpke\u2019s lower-trunk claw with Horner\u2019s rider',
    'Explain the wrist drop with the triceps spared, and the carpal tunnel\u2019s thenar wasting with the palmar cutaneous escape',
    'Price the ulnar paradox and state the hand\u2019s sensory census as 3.5 + 1.5 = 5.0 digits',
  ],
  prerequisites: ['anat-the-plexus-walked-once', 'anat-the-compartment-and-territory-honesty'],
  blocks: [
    { kind: 'para', text: 'Two lessons built the equipment this lesson spends. Lesson 2.1 walked the brachial plexus once — five roots, three trunks, three cords, five terminal branches — and lesson 2.2 drew the territories each branch serves. This lesson prices the accidents: what happens, muscle by muscle and digit by digit, when a lesion lands at a named place on that ladder. The claim of the whole chapter compresses into one sentence here: every named palsy is a LEVEL plus a TERRITORY, read as a posture. The level tells you which fibres died; the territory tells you which muscles and skin patches those fibres served; the posture is simply the surviving muscles pulling against nothing. Read that sentence slowly, because it converts five frightening eponyms into five exercises in deduction.' },
    { kind: 'para', text: 'The register language is chosen deliberately. A register, in the old bookkeeping sense, is a fixed list in which every entry has a priced consequence, and the nerve-injury eponyms behave exactly so: Erb\u2019s, Klumpke\u2019s, the Saturday-night wrist drop, the carpal tunnel\u2019s ape hand, the ulnar claw with Froment\u2019s sign. Each one books the same transaction — fibres lost at a level, territories silenced, a posture printed on the body — and each one can be re-derived at the bedside from 2.1\u2019s ladder and 2.2\u2019s map without consulting memory at all. The examiner\u2019s favourite question, and the ward\u2019s most useful habit, is precisely this derivation: name the level, read the territory, predict the posture before the patient moves.' },
    { kind: 'heading', text: 'The Lesion-Level Rule' },
    { kind: 'para', text: 'Begin with the rule that organises everything else. The brachial plexus offers four honest levels for a lesion to land on: the ROOTS (C5 to T1), the TRUNKS (upper, middle, lower), the CORDS (lateral, posterior, medial), and the TERMINAL BRANCHES (musculocutaneous, axillary, radial, median, ulnar). A lesion at any one level silences a specific bundle of fibres, and because 2.2 mapped what each bundle serves, the consequences are read off the map, not memorised. The rule has three moves and they run in one order: diagnose by the LEVEL, then read the TERRITORY, then name the POSTURE. Skip the first move and you will misplace the lesion; skip the second and you will list muscles you cannot justify; skip the third and you will miss the sign the examiner actually asked for.' },
    { kind: 'para', text: 'The ladder itself is worth re-drawing in the head before any case is read. Five roots C5, C6, C7, C8 and T1 converge into three trunks — the upper trunk gathers C5 and C6, the middle trunk carries C7 alone, the lower trunk gathers C8 and T1. The trunks divide into cords behind the clavicle, and the cords resolve into the five terminal branches that run the arm. Notice what the geometry buys you: a lesion at the upper trunk is, fibre for fibre, a lesion of C5 plus C6 — the axillary nerve\u2019s shoulder register, the musculocutaneous nerve\u2019s flexor register, and the C5-C6 share of the radial extensors. The trunk level and the root level overlap, and honest diagnosis uses that overlap rather than pretending the levels are sealed compartments.' },
    { kind: 'callout', tone: 'definition', title: 'The lesion-level rule', text: 'Diagnose by the LEVEL (root, trunk, cord, or terminal branch), then read the TERRITORY (the muscles and skin patches 2.2 mapped to that bundle), then name the POSTURE (the surviving muscles pulling against the silenced ones). Three moves, one order — and every named palsy in this lesson is the rule applied once.' },
    { kind: 'figure', caption: 'Figure 1 · The plexus ladder with the five lesion registers flagged: the two trunk palsies sit on the trunks, the three limb registers sit on the terminal branches.', svg: anat2CFig1({ aria: 'The brachial plexus ladder: five roots C5 to T1 converging into upper, middle and lower trunks, three cords, and five terminal branches, with Erbs palsy flagged on the upper trunk, Klumpkes palsy on the lower trunk, and the radial, median and ulnar limb registers flagged on their terminal branches.' }) },
    { kind: 'heading', text: 'Erb\u2019s Palsy: the Upper Trunk Priced' },
    { kind: 'para', text: 'Now run the rule at its most examined address. Erb\u2019s palsy is an injury of the UPPER trunk — the C5 plus C6 gathering — and its classic mechanism is traction: the head pulled one way while the shoulder is pulled the other. The birth register is the honest historical one, shoulder dystocia above all: the baby\u2019s head is delivered, the shoulder sticks, and the downward traction on the shoulder with simultaneous lateral flexion of the neck stretches the upper trunk until its fibres fail. The same transaction books itself in adults whenever a falling shoulder or a helmet-yanked head does the pulling. Wherever the story comes from, the level is the same, and the level fixes everything downstream.' },
    { kind: 'para', text: 'Read the territory before reading the posture. The upper trunk carries, among much else, the axillary nerve (deltoid — the shoulder\u2019s abductor register), the suprascapular nerve to supraspinatus and infraspinatus (the cuff\u2019s lateral rotators), the musculocutaneous nerve (biceps and brachialis — the elbow\u2019s flexors and, with supinator, the forearm\u2019s supinators), and the C5-C6 share of the radial nerve (the wrist and finger extensors). Four registers silenced in one transaction, and the posture that results — the waiter\u2019s tip — prices each: the arm ADDUCTED (no deltoid to raise it), the arm INTERNALLY ROTATED (no infraspinatus or teres minor to turn it out), the elbow EXTENDED (no biceps to bend it against the triceps), the forearm PRONATED (no biceps or supinator to turn the palm up), and the wrist FLEXED (the weakened extensors surrender the hand to gravity). A waiter taking a tip holds the hand behind the back palm-up; this arm hangs beside the body doing the opposite of everything. Note the cuff consequences precisely: the SITS four — supraspinatus, infraspinatus, teres minor, subscapularis — loses its first two and keeps subscapularis, whose unopposed internal rotation is itself part of the posture. The posture is not a posture at all; it is arithmetic, and Figure 2 books every component against the register that pays for it.' },
    { kind: 'figure', caption: 'Figure 2 · The waiter\u2019s-tip posture with its five components badged, each priced to the upper-trunk register that was lost.', svg: anat2CFig2({ aria: 'The waiters-tip posture: a sketch of the arm hanging adducted at the side with the elbow extended, forearm pronated and wrist flexed, beside a legend of five badged components, each priced to its lost nerve register.' }) },
    { kind: 'callout', tone: 'insight', title: 'Why the derivation beats the list', text: 'A memorised list of five posture words decays under pressure; a derivation does not, because each component is forced by a named loss — deltoid gone, so the arm falls adducted; rotators gone, so it falls internally rotated; biceps gone, so the elbow falls extended and the palm falls pronated; extensors weakened, so the wrist falls flexed. The derivation also predicts what examiners rarely ask but clinicians always need: the sensory strip over the lateral shoulder and lateral forearm travels with the same roots, so it is the first honest corroboration that the lesion is upper-trunk and not a cord or branch accident.' },
    { kind: 'heading', text: 'Klumpke\u2019s Palsy: the Lower Trunk and Horner\u2019s Rider' },
    { kind: 'para', text: 'The mirror image sits at the bottom of the ladder. Klumpke\u2019s palsy is an injury of the LOWER trunk — C8 plus T1 — and its classic mechanism is the opposite traction: the arm pulled sharply upward and outward, as in a fall grabbed by a branch, or an upward pull on the arm at delivery. The territory silenced is the small-muscle territory of the hand: all the interossei, the lumbricals, the hypothenar block, the adductor pollicis — the intrinsics that 2.2 mapped to the ulnar and medial registers. What survives is everything the upper trunk owned, which is why the arm hangs normally and only the hand tells the story.' },
    { kind: 'para', text: 'The posture is the claw hand, and its mechanism is worth one slow sentence: without the intrinsics to flex the metacarpophalangeal joints and extend the interphalangeal ones, the long flexors pull the fingers into the opposite shape — metacarpophalangeal hyperextension with interphalangeal flexion — most visible in the ulnar digits. And the lower trunk carries one passenger the upper trunk never books: the T1 root contributes preganglionic sympathetic fibres to the head and neck, so a Klumpke-level lesion may add Horner\u2019s syndrome — ptosis, miosis, and anhidrosis on the same side. The rider matters out of proportion to its size, because a claw hand with a small pupil on the same side is not a hand problem; it is a lower-trunk problem with a possible deeper seat, and it must be investigated as such. Figure 1\u2019s lower flag carries both facts.' },
    { kind: 'terms', items: [
      { term: 'Erb\u2019s palsy', def: 'upper-trunk (C5 + C6) injury, classically birth traction or shoulder dystocia; produces the five-component waiter\u2019s-tip posture.' },
      { term: 'Waiter\u2019s-tip posture', def: 'arm adducted, internally rotated; elbow extended; forearm pronated; wrist flexed — the upper trunk\u2019s five priced components.' },
      { term: 'Shoulder dystocia', def: 'the birth complication in which the shoulder sticks after the head delivers; the traction mechanism behind the classic Erb\u2019s register.' },
      { term: 'Klumpke\u2019s palsy', def: 'lower-trunk (C8 + T1) injury from upward traction; silences the hand\u2019s intrinsic muscles and prints the claw.' },
      { term: 'Horner\u2019s syndrome', def: 'ptosis, miosis and anhidrosis from sympathetic interruption; Klumpke\u2019s rider, carried on the T1 root\u2019s preganglionic fibres.' },
      { term: 'Claw hand', def: 'metacarpophalangeal hyperextension with interphalangeal flexion of the denervated digits — the shape the long flexors print when the intrinsics fail.' },
    ] },
    { kind: 'heading', text: 'The Wrist Drop: the Spiral Groove\u2019s Register' },
    { kind: 'para', text: 'The first limb register lives on the radial nerve, and the place is honest anatomy rather than a metaphor: the radial groove of the humerus, the spiral furrow down the back of the shaft where the nerve actually lies against bone as it runs to the forearm. A radial nerve lesion AT the groove silences everything the nerve carries distal to that point — the wrist and finger extensors, brachioradialis, the supinator share, and the small dorsal wedge of skin over the first web space. The hand, with nothing to hold it up against gravity, falls into flexion: the wrist drop, this lesson\u2019s most photographed posture and Figure SF4\u2019s subject in the drills below.' },
    { kind: 'para', text: 'The register\u2019s signature detail is what does NOT die. The triceps — the elbow\u2019s extensor — is usually SPARED in a groove-level lesion, and the reason is geography, not mercy: the branches to triceps leave the radial nerve BEFORE the nerve enters the groove, proximal to the compressed or bruised segment. Elbow extension therefore survives while every distal radial function falls. This is the lesion-level rule doing real work: wrist drop with a strong triceps localises the lesion to the groove, not to the axilla (where triceps would fall too) and not to the forearm (where the radial sensory wedge would escape). The same logic, run backward from sign to level, is exactly what an examiner\u2019s stem rewards.' },
    { kind: 'para', text: 'The eponym attached to the register — Saturday-night palsy — deserves to be told honestly. The classic story: a person sleeps with the arm draped over the back of a chair or a companion\u2019s neck, most often after heavy drinking, and the nerve is compressed against the humerus for hours; the morning presents a wrist that will not lift. The name records a social pattern, not a guarantee: any prolonged compression at the groove — a hospital bed rail, an awkward sleep on any night of the week — books the same transaction. The honest clinical note that follows is cheerful and must not be overclaimed: many such compression palsies recover over weeks as the nerve\u2019s insulation settles, but the diagnosis always requires the level to be read properly first, and persistent loss always requires proper assessment rather than optimistic waiting.' },
    { kind: 'callout', tone: 'historical', title: 'Saturday-night palsy: an eponym with a story', text: 'The name enters the literature from the observation — repeated often enough to become a register — that the drugged sleep of a Saturday night produces a Monday morning wrist drop. It is one of medicine\u2019s compressed case histories: mechanism (prolonged compression at the spiral groove), site (the groove, distal to the triceps branches), and outcome (a hand that usually recovers) all packed into two words. The eponym teaches the same lesson this chapter teaches everywhere: a named register is a story that has happened enough times to become an entry in the book.' },
    { kind: 'example', title: 'One Monday morning, read by the rule', steps: [
      'Level first: wrist drop with strong elbow extension means the lesion sits at the spiral groove — distal to the triceps branches, proximal to the forearm.',
      'Territory second: the silenced map is the extensor compartment — wrist and finger extension lost, brachioradialis lost, supination by the lost supinator share weakened.',
      'The spared check third: triceps strong and elbow extension full — exactly what the groove predicts and what an axillary-level lesion would deny.',
      'The small honest fourth: a patch of numbness on the dorsal first web space, the radial sensory wedge, corroborates the level.',
      'Hence: Saturday-night palsy — a groove-level radial compression palsy, triceps spared, wedge numb, recovery watched rather than promised.',
    ], answer: 'groove-level radial nerve compression: wrist drop, triceps spared, dorsal first-web-space numbness' },
    { kind: 'heading', text: 'The Carpal Tunnel: Nine Tendons and One Nerve' },
    { kind: 'para', text: 'The second limb register is a crowding problem, not a traction problem. The carpal tunnel is a fixed-roofed passage at the front of the wrist — the carpal bones arching beneath the flexor retinaculum — and its tenant list is counted, not guessed: NINE tendons and ONE nerve. The nine are the flexor digitorum superficialis\u2019 four, the flexor digitorum profundus\u2019 four, and the flexor pollicis longus\u2019 single; the one is the median nerve. Ten structures under one unyielding roof, and when the roof\u2019s contents swell or the space narrows, the nerve — the softest tenant — is the one squeezed. This census, nine plus one, is the arithmetic every carpal-tunnel answer starts from.' },
    { kind: 'para', text: 'The squeeze prices two registers at once, and the examination\u2019s favourite question is why they diverge. The MOTOR price: the median\u2019s thenar branches die, so the thenar eminence — abductor pollicis brevis, flexor pollicis brevis, opponens pollicis — wastes, and the thumb loses opposition to drift into the plane of the palm: the APE HAND, named for the flat thenar pad and the unopposable thumb of Figure 3\u2019s right panel. The SENSORY price: the median\u2019s digital branches to the LATERAL 3.5 digits die with it — thumb, index, middle, and the lateral half of the ring. But one branch books an escape: the PALMAR CUTANEOUS branch leaves the median nerve BEFORE the tunnel and passes OVER the retinaculum, not under it; the thenar SKIN, served by that escaping branch, may keep its sensation while the thenar MUSCLES beneath it waste — a spared-skin-plus-wasted-muscle combination that is diagnostic, not paradoxical. The honest line between what the register pins and what it merely suggests matters here: the census of 9 tendons plus 1 nerve, the thenar wasting, the ape-hand posture, the lateral 3.5 territory and the palmar cutaneous escape are pinned facts; bedside provocation tests — tapping over the tunnel, holding the wrist flexed — are real skills whose exact numbers vary with technique, so this book pins none of them and no invented figures belong in an answer. What an answer CAN pin is the logic: symptoms in the thenar skin with preserved sensation there argue the lesion is IN the tunnel, because only there does the palmar cutaneous escape separate the skin from the dying nerve.' },
    { kind: 'figure', caption: 'Figure 3 · Claw hand and ape hand side by side: the ulnar register claws digits 4 and 5; the median register flattens the thenar eminence and traps the thumb in the palm plane.', svg: anat2CFig3({ aria: 'Two hand outlines side by side: the claw hand with digits four and five bent at the interphalangeal joints and the ulnar border shaded for muscle wasting, and the ape hand with a flattened thenar eminence and the thumb held in the plane of the palm.' }) },
    { kind: 'heading', text: 'The Funny Bone Priced: Claw, Froment\u2019s and the Paradox' },
    { kind: 'para', text: 'The third limb register is the one every reader has already met in the flesh. The ulnar nerve passes behind the medial epicondyle of the humerus in a groove so shallow that a knock there fires tingling down the medial hand — the funny bone, named for the humerus it guards and for the peculiar joke of a blow to a nerve. At the elbow the nerve is exposed, and at the elbow it is most often injured: chronic compression in the cubital tunnel behind the epicondyle, or a deeper trauma at the same address. The territory silenced is the ulnar register: the interossei and medial lumbricals, the hypothenar muscles, adductor pollicis, and the sensation of the MEDIAL 1.5 digits — the little finger whole and the medial half of the ring.' },
    { kind: 'para', text: 'Two findings price the register precisely. First, the CLAW of digits 4 and 5: the ring and little fingers, their lumbricals dead, fall into metacarpophalangeal hyperextension with interphalangeal flexion — Figure 3\u2019s left panel with its two red-flagged digits. Second, FROMENT\u2019S SIGN, a test worth rehearsing: ask the patient to pinch a sheet of paper between thumb and index. The adductor pollicis, ulnar-served, is too weak to hold the thumb adducted, so the median-served flexor pollicis longus cheats, flexing the thumb\u2019s interphalangeal joint to grip the paper. The cheating flexion of the thumb\u2019s tip is Froment\u2019s sign positive — the visible confession that the ulnar adductor has died and a median flexor has taken the job.' },
    { kind: 'para', text: 'And the register hides the lesson\u2019s most examined subtlety: the ULNAR PARADOX. Expect the claw to be WORSE when the lesion is higher, and anatomy says the opposite. A LOW lesion at the wrist kills the intrinsics but leaves flexor digitorum profundus alive; the profundus, running in the forearm above the wrist, keeps flexing the interphalangeal joints hard, and the unopposed long-flexor pull prints a SEVERE claw. A HIGH lesion above the forearm kills the profundus too — its medial half is ulnar-served — so the interphalangeal flexion drive is lost with the intrinsics, and the claw comes out MILDER. Higher lesion, milder claw: the paradox priced, and the derivation below shows the arithmetic.' },
    { kind: 'derivation', title: 'The ulnar paradox, derived', statement: 'claw severity = the intrinsic loss (which unbalances the extensor hood) plus whatever interphalangeal flexion drive survives in the long flexors', steps: [
      { label: 'The intrinsics\u2019 job', explanation: 'the interossei and lumbricals flex the metacarpophalangeal joints and extend the interphalangeal ones through the extensor hood — the balance that keeps the fingers flat.' },
      { label: 'Their loss', explanation: 'with the intrinsics dead, flexor digitorum superficialis and profundus pull unopposed: interphalangeal flexion with metacarpophalangeal hyperextension — the claw.' },
      { label: 'Low lesion, at the wrist', explanation: 'flexor digitorum profundus runs in the FOREARM, above the wrist, and survives: its ulnar half keeps flexing the ring and little fingers hard. Claw severity: high (index 2).' },
      { label: 'High lesion, above the forearm', explanation: 'the same lesion level now also kills the profundus\u2019 medial half: the interphalangeal flexion drive is lost with the intrinsics. Claw severity: low (index 1).' },
      { label: 'Hence the paradox', explanation: 'the HIGHER lesion claws LESS — 2 falls to 1 — because the denervated profundus can no longer push the fingers into the shape the dead intrinsics can no longer oppose.' },
    ], result: 'higher lesion, milder claw: the ulnar paradox priced, 2 to 1, by the flexor digitorum profundus that dies with the high lesion' },
    { kind: 'example', title: 'Froment\u2019s sign at the desk, read once', steps: [
      'Setup: a sheet of paper, a pinch between thumb and radial index, one instruction — hold it while I pull.',
      'Now, the anatomy: holding the thumb ADDUCTED against the paper is adductor pollicis\u2019 job, and adductor pollicis is ulnar-served.',
      'So, when the ulnar register is dead, the thumb adduction fails and the median-served flexor pollicis longus cheats by flexing the thumb\u2019s tip.',
      'Check, the visible confession: the interphalangeal joint of the thumb flexes to grip — that flexion IS the positive sign, and the medial 1.5 digits\u2019 numbness sits beside it.',
      'Hence: Froment\u2019s positive with claw of digits 4 and 5 prices the ulnar register at the elbow — the cubital-tunnel address.',
    ], answer: 'Froment\u2019s sign positive: thumb-tip flexion substituting for a dead ulnar adductor pollicis' },
    { kind: 'terms', items: [
      { term: 'Wrist drop', def: 'the radial register\u2019s posture: the hand falls into flexion when the extensors are silenced at or distal to the spiral groove.' },
      { term: 'Saturday-night palsy', def: 'a groove-level radial compression palsy from sleeping with the arm draped over a chair back or similar; triceps spared, often recovering over weeks.' },
      { term: 'Carpal tunnel syndrome', def: 'median nerve compression under the flexor retinaculum with nine tendons: thenar wasting, ape hand, lateral 3.5 digit numbness.' },
      { term: 'Ape hand', def: 'the wasted-thenar, unopposable-thumb posture of a median motor loss — the thumb lies in the plane of the palm.' },
      { term: 'Froment\u2019s sign', def: 'thumb interphalangeal flexion while pinching paper: median flexor pollicis longus substituting for a dead ulnar adductor pollicis.' },
      { term: 'Ulnar paradox', def: 'a HIGHER ulnar lesion claws LESS, because flexor digitorum profundus dies with it and unclaws the interphalangeal flexion.' },
    ] },
    { kind: 'heading', text: 'The Hand\u2019s Sensory Census and the Exam Register' },
    { kind: 'para', text: 'Every register so far carried a sensory column, and the columns assemble into one map worth holding cold: the hand\u2019s sensory census. On the PALMAR surface the median nerve serves the LATERAL 3.5 digits — thumb, index, middle, and the lateral half of the ring — while the ulnar nerve serves the MEDIAL 1.5 digits — the medial half of the ring and the little finger whole. Together the two long registers cover 3.5 + 1.5 = 5.0 digits: the entire palmar hand, priced between two nerves with one dashed line through the ring finger. The radial nerve books no palmar strip at all; its register is DORSAL — the first web space, the small wedge of skin between thumb and index on the back of the hand — which is why the wrist drop\u2019s numb patch is so small and so diagnostic. Figure 4 draws the census; the table below books all five registers in one grid.' },
    { kind: 'para', text: 'Rehearse the census in both directions, because examiners run it both ways. Forward: name the register, name the territory — median at the tunnel, lateral 3.5; ulnar at the elbow, medial 1.5; radial at the groove, dorsal first web space. Backward: name the numb patch, name the nerve — a numb little finger is ulnar, a numb thenar pad with wasted muscle is median IN the tunnel, a numb dorsal wedge is radial. The backward direction is the ward\u2019s direction and the viva\u2019s: a sensory map is only useful when a patch of skin can be read back to its level. And note what the census forbids: no single nerve\u2019s loss numbs the WHOLE hand, so a stem claiming total hand numbness from one register is mispriced by definition.' },
    { kind: 'table', caption: 'The five registers priced in one grid — level, register, posture, the lost muscles, and the rider that nails the diagnosis', head: ['Lesion level', 'Named register', 'The posture priced', 'The lost muscles', 'The rider'], rows: [
      ['upper trunk (C5 + C6)', 'Erb\u2019s palsy', 'waiter\u2019s tip, 5 components', 'deltoid, cuff rotators, biceps, supinator', 'birth traction; shoulder dystocia'],
      ['lower trunk (C8 + T1)', 'Klumpke\u2019s palsy', 'the claw hand', 'intrinsic muscles of the hand', 'Horner\u2019s rider via T1 sympathetics'],
      ['radial nerve at the spiral groove', 'Saturday-night palsy', 'wrist drop', 'wrist + finger extensors, brachioradialis', 'triceps spared: branches leave before the groove'],
      ['median nerve at the carpal tunnel', 'carpal tunnel syndrome', 'the ape hand, thenar wasting', 'thenar muscles (opponens among them)', 'palmar cutaneous escape spares thenar skin'],
      ['ulnar nerve at the elbow', 'cubital tunnel, the funny bone', 'claw of digits 4-5', 'interossei, medial lumbricals, adductor pollicis', 'Froment\u2019s sign; paradox: high claws less'],
    ] },
    { kind: 'figure', caption: 'Figure 4 · The hand\u2019s sensory territories in palmar view: median 3.5 and ulnar 1.5 split the palm, and the radial wedge keeps a dorsal first web space.', svg: anat2CFig4({ aria: 'A palmar view of the right hand with the median territory shaded over the thumb, index, middle and lateral half of the ring, the ulnar territory shaded over the medial half of the ring and little finger, and a note that the radial register is the dorsal first web space.' }) },
    { kind: 'formula', name: 'The hand\u2019s sensory census', latex: '3.5 + 1.5 = 5.0', note: 'median lateral 3.5 digits + ulnar medial 1.5 digits cover the whole palmar hand; the radial nerve\u2019s dorsal first web space is a separate dorsal register.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'This lesson is the NEET PG and FMGE register at its densest: one-line stems that give the posture and ask for the level, or the level and ask for the posture — Erb\u2019s upper trunk with the five-component waiter\u2019s tip, Klumpke\u2019s lower trunk with the Horner\u2019s rider, the groove-level wrist drop with triceps spared, the tunnel\u2019s palmar cutaneous escape, Froment\u2019s sign, and the ulnar paradox as a viva favourite. USMLE Step 1 stems trade in the same five registers with the sensory census as the differentiator: median 3.5 versus ulnar 1.5 decides the nerve before any muscle is named. The honest discipline every one of these papers rewards is the rule itself — level, territory, posture — because it answers stems this book has never seen as reliably as the ones it has.' },
    { kind: 'para', text: 'Rehearse the whole lesson in one breath before the question set: the four-level ladder and the level-plus-territory rule; Erb\u2019s upper trunk with its five priced components; Klumpke\u2019s lower trunk with the claw and the Horner\u2019s rider on T1\u2019s sympathetics; the groove\u2019s wrist drop with the triceps spared by geography; the tunnel\u2019s nine tendons and one nerve with the thenar escape; the funny bone\u2019s claw of digits 4 and 5 with Froment\u2019s confession and the paradox that higher claws less; and the census, 3.5 + 1.5 = 5.0, with the radial wedge on the dorsal side. That is the upper limb\u2019s accident book — 2.1\u2019s ladder and 2.2\u2019s territories converted into five named, priced, re-derivable postures.' },
    { kind: 'para', text: 'The registers also hand the chapter forward. Every corridor a nerve books — the groove against the humerus, the tunnel under the retinaculum, the groove behind the medial epicondyle — is a corridor the VESSELS share, and lesson 2.4 walks those shared corridors with the arteries: the axillary\u2019s six branches, the brachial\u2019s descent, the palmar arches that close the hand\u2019s supply. When the next lesson names a vessel\u2019s territory beside a fracture, you will already own the nerve\u2019s half of every corridor — and the habit of asking, at every named place, what dies and what survives, is the habit the whole chapter was built to install.' },
    { kind: 'quiz', title: 'Check yourself — 5 items', items: [
      { q: 'Erb\u2019s palsy is an injury of which structure, and what posture does it print?',
        options: [
          'the upper trunk (C5 + C6) — the waiter\u2019s-tip posture',
          'the lower trunk (C8 + T1) — the claw hand',
          'the posterior cord — the wrist drop',
          'the median nerve at the carpal tunnel — the ape hand',
          'the T1 root alone — Horner\u2019s syndrome with no limb deficit',
        ],
        answer: 0,
        explain: 'Erb\u2019s is the UPPER trunk\u2019s register: C5 and C6 gathered, injured by head-from-shoulder traction, printing the five-component waiter\u2019s tip — option A. The lower trunk (B) is Klumpke\u2019s register, whose posture is the claw; the posterior cord (C) is not this posture\u2019s seat, and a pure cord-level wrist drop belongs to the radial nerve, not the cord as a whole; the median at the tunnel (D) prints the ape hand with thenar wasting; and the T1 root alone (E) is the Horner\u2019s RIDER — in Klumpke\u2019s it accompanies a limb deficit, it does not stand alone.' },
      { q: 'In a radial nerve lesion at the spiral groove, why is elbow extension usually preserved?',
        options: [
          'the triceps is supplied by the axillary nerve',
          'the triceps has no nerve supply to lose',
          'elbow extension is a median-nerve function',
          'groove-level lesions spare every muscle they touch',
          'the triceps\u2019 radial branches leave the nerve BEFORE the groove, proximal to the injured segment',
        ],
        answer: 4,
        explain: 'The sparing is geography: the branches to triceps depart the radial nerve before it lies on the groove, so a groove-level lesion falls distal to them — option E. Option A is wrong because the triceps is radial-supplied (the axillary nerve serves deltoid and teres minor); B denies the real supply; C misroutes elbow extension to the median nerve, whose loss wastes the thenar eminence and claws nothing at the elbow; and D is a hollow claim — the groove lesion does spare the triceps, but for a named anatomical reason, not a general mercy.' },
      { q: 'The palmar cutaneous branch of the median nerve matters in carpal-tunnel diagnosis because:',
        options: [
          'it supplies the thenar muscles that waste',
          'it leaves the median nerve BEFORE the tunnel, so thenar SKIN may keep sensation while thenar MUSCLES waste',
          'it passes under the flexor retinaculum with the nerve and is compressed first',
          'it supplies the medial 1.5 digits',
          'it carries the motor fibres to the lumbricals',
        ],
        answer: 1,
        explain: 'The escape is the point: the palmar cutaneous branch departs proximal to the tunnel and rides OVER the retinaculum, so a lesion inside the tunnel cannot touch it — thenar skin stays sensate while the thenar muscles, served by branches inside the tunnel, waste — option B. Option A confuses it with the motor branches, which are exactly what the tunnel squeezes; C reverses the geography, for this branch does NOT pass under the retinaculum; D is the ulnar nerve\u2019s territory; and E misassigns the lumbricals\u2019 motor supply to a cutaneous branch.' },
      { q: 'The ulnar paradox states that:',
        options: [
          'a higher ulnar lesion claws more severely',
          'claw severity is identical at every lesion height',
          'a higher (proximal) ulnar lesion claws LESS — the denervated flexor digitorum profundus unclaws the fingers',
          'the ulnar nerve carries no motor fibres to the forearm',
          'Horner\u2019s syndrome accompanies every ulnar lesion',
        ],
        answer: 2,
        explain: 'The paradox is real and mechanism-priced: a HIGH lesion kills the profundus\u2019 ulnar half along with the intrinsics, so the interphalangeal flexion drive is lost and the claw comes out milder — option C. Option A states the naive expectation the paradox corrects; B denies the graded severity that the mechanism predicts; D is false because the ulnar nerve supplies flexor carpi ulnaris and the medial profundus in the forearm; and E inflates the Horner\u2019s rider, which belongs to Klumpke\u2019s LOWER-TRUNK lesion via T1 sympathetics, not to every ulnar injury.' },
      { q: 'In the hand\u2019s sensory census, the median and ulnar registers together cover:',
        options: [
          '2.5 + 2.5 = 5 digits, split at the middle finger\u2019s tip',
          '4 + 1 = 5 digits, the ulnar keeping the little finger alone',
          '3 + 2 = 5 digits, split evenly between ring-finger halves',
          'the whole hand with no radial contribution anywhere',
          '3.5 median + 1.5 ulnar = 5.0 palmar digits, with the radial nerve\u2019s dorsal first web space as a separate dorsal register',
        ],
        answer: 4,
        explain: 'The census is exact: median 3.5 (thumb, index, middle, lateral half of ring) + ulnar 1.5 (medial half of ring, little whole) = 5.0 palmar digits, and the radial nerve\u2019s strip is the DORSAL first web space — option E. Option A invents an even split and the wrong dividing digit; B gives the ulnar a full digit too many (the ring\u2019s medial half is the honest share); C misprices both territories and doubles the ring; and D overreaches because the radial wedge IS a radial contribution — dorsal, small, and diagnostically precious.' },
    ] },
    { kind: 'exercises', title: 'Drills — pricing the registers', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four lesion levels of the plexus ladder, and state the rule that turns a level into a named posture.',
          solution: [
            'Setup: the ladder offers four honest addresses for a lesion to land on.',
            'The levels: ROOT (C5 to T1), TRUNK (upper, middle, lower), CORD (lateral, posterior, medial), TERMINAL BRANCH (musculocutaneous, axillary, radial, median, ulnar).',
            'Now, the rule runs in one order: diagnose the LEVEL, read the TERRITORY from the territory map, then name the POSTURE.',
            'So, the posture is nothing mysterious — it is the surviving muscles pulling against the silenced ones.',
            'Hence: root, trunk, cord, terminal branch — level plus territory, read as posture.',
          ],
          answer: 'root, trunk, cord, terminal branch; level + territory, read as posture' },
        { q: 'Recite the five components of the waiter\u2019s-tip posture in order, and say which register each is priced to.',
          solution: [
            'Setup: the components follow the lost nerves, so derive rather than recite.',
            'Now: arm ADDUCTED — deltoid via the axillary nerve lost; arm INTERNALLY ROTATED — infraspinatus and teres minor lost.',
            'Next: elbow EXTENDED — biceps and brachialis via the musculocutaneous nerve lost; forearm PRONATED — the supination pair, biceps plus supinator, lost.',
            'Then: wrist FLEXED — the C5-C6 radial extensors weakened, and gravity wins the hand.',
            'Check, the census: exactly five components, one posture.',
            'Hence: adducted, internally rotated, extended, pronated, flexed — the waiter\u2019s tip of one upper-trunk lesion.',
          ],
          answer: 'arm adducted, arm internally rotated, elbow extended, forearm pronated, wrist flexed' },
      ] },
      { level: 'L2', questions: [
        { q: 'State the hand\u2019s sensory census: how many digits do the median and ulnar registers serve on the palm, and where does the radial nerve keep its strip?',
          solution: [
            'Setup: the palm is priced between the two long registers.',
            'Now, the median serves the LATERAL 3.5 digits — thumb, index, middle, and the lateral half of the ring.',
            'So, the ulnar serves the MEDIAL 1.5 digits — the medial half of the ring and the little finger whole.',
            'Check, the sum: 3.5 + 1.5 = 5.0 — the whole palmar hand covered by two nerves.',
            'The radial books no palmar strip: its register is the DORSAL first web space.',
            'Hence: median 3.5 + ulnar 1.5 = 5.0, with the radial wedge dorsal and separate.',
          ],
          answer: 'median 3.5 + ulnar 1.5 = 5.0 palmar digits; radial = dorsal first web space',
          figures: [{ caption: 'The sensory-loss fraction map: five digit segments split at the ring finger — median 3.5, ulnar 1.5, sum 5.0.', svg: anat2CSF3({ aria: 'A strip of five digits, thumb to little finger, shaded with the median register over the thumb, index, middle and lateral half of the ring and the ulnar register over the medial half of the ring and little finger, captioned three point five plus one point five equals five point zero.' }) }] },
        { q: 'Name the level, the posture, and the possible rider of Klumpke\u2019s palsy, with the mechanism of the rider.',
          solution: [
            'Setup: Klumpke\u2019s sits at the bottom of the ladder.',
            'Now, the level: the LOWER trunk — C8 plus T1 — injured by upward traction on the arm.',
            'So, the posture: the CLAW HAND, the intrinsic muscles of the hand silenced by the loss.',
            'Next, the rider: the T1 root carries preganglionic sympathetic fibres, so Horner\u2019s syndrome — ptosis, miosis, anhidrosis — may join the claw on the same side.',
            'Hence: lower trunk C8 + T1; claw hand; Horner\u2019s rider via T1\u2019s sympathetics.',
          ],
          answer: 'lower trunk (C8 + T1): claw hand, with Horner\u2019s syndrome possible via T1 sympathetic fibres' },
        { q: 'Count the carpal tunnel\u2019s tenants, naming each group, and state which tenant suffers when the tunnel crowds.',
          solution: [
            'Setup: the tunnel is a census before it is a syndrome.',
            'Now, the count: 4 tendons of flexor digitorum superficialis + 4 of flexor digitorum profundus + 1 flexor pollicis longus = 9 tendons.',
            'So, the tenth tenant: the median nerve — 9 tendons + 1 nerve = 10 structures under one roof.',
            'Check, the sufferer: the nerve is the softest tenant, so crowding squeezes it first — thenar wasting and lateral 3.5 digit numbness follow.',
            'Hence: 9 tendons (4 FDS + 4 FDP + FPL) + 1 median nerve = 10; the nerve pays.',
          ],
          answer: '9 tendons (4 FDS + 4 FDP + 1 FPL) + 1 median nerve = 10; the median nerve is the squeezed tenant' },
      ] },
      { level: 'L3', questions: [
        { q: 'Given only "upper trunk lesion", derive all five components of the posture the patient will print.',
          solution: [
            'Setup: apply the rule — level, territory, posture.',
            'Now, the territory read off C5 + C6: axillary (deltoid), suprascapular (infraspinatus), musculocutaneous (biceps, brachialis), and the C5-C6 radial extensors.',
            'So, the losses assemble: no abduction, no lateral rotation, no elbow flexion, no supination, weak wrist extension.',
            'Check, each component is forced: adducted and internally rotated, elbow extended, forearm pronated, wrist flexed — five, no more, no less.',
            'Hence: the waiter\u2019s-tip posture, derived from the level rather than memorised.',
          ],
          answer: 'arm adducted, internally rotated; elbow extended; forearm pronated; wrist flexed — the waiter\u2019s tip',
          figures: [{ caption: 'The level-to-posture deduction map: the upper trunk\u2019s lost registers assemble the five components in three rows.', svg: anat2CSF1({ aria: 'A three-row deduction map: the upper trunk level leads to the lost muscles and then to the posture components of adduction, internal rotation, elbow extension, forearm pronation and wrist flexion.' }) }] },
        { q: 'A patient has a wrist drop but full elbow extension. Localise the lesion, and explain the anatomy that lets the triceps survive.',
          solution: [
            'Setup: wrist drop with a strong triceps is a localising pair, not a contradiction.',
            'Now, the triceps\u2019 radial branches leave the nerve BEFORE it enters the spiral groove.',
            'So, a groove-level lesion falls distal to those branches: the wrist and finger extensors die, the triceps lives.',
            'Check, the alternatives: an axillary-level lesion would take the triceps too, and a forearm-level lesion would spare the dorsal sensory wedge — neither fits.',
            'Hence: radial nerve at the spiral groove — wrist drop with triceps spared by geography.',
          ],
          answer: 'radial nerve at the spiral groove; the triceps branches leave proximal to the groove, so elbow extension survives' },
        { q: 'In carpal tunnel syndrome the thenar muscles waste, yet the skin over them may keep its sensation. Explain the escape that permits this.',
          solution: [
            'Setup: the divergence is between a muscle territory and a skin territory.',
            'Now, the palmar cutaneous branch leaves the median nerve BEFORE the tunnel and passes OVER the flexor retinaculum.',
            'So, a lesion IN the tunnel cannot touch it: the thenar SKIN keeps its sensation while the thenar MUSCLES, served by branches inside the tunnel, waste.',
            'Check, the diagnostic use: spared thenar skin plus wasted thenar muscle argues the lesion is IN the tunnel, not proximal to it.',
            'Hence: the palmar cutaneous escape — skin spared, muscle wasted, level pinned.',
          ],
          answer: 'the palmar cutaneous branch leaves the nerve before the tunnel and passes over the retinaculum, sparing thenar skin while thenar muscles waste' },
      ] },
      { level: 'L4', questions: [
        { q: 'A patient wakes with a wrist that will not extend, elbow extension full, and a numb patch on the dorsal first web space. Name the register, the level, and the mechanism.',
          solution: [
            'Setup: three findings, one level — run the rule.',
            'Now, the wrist drop prices the extensor compartment; the strong triceps prices the lesion BELOW the triceps branches.',
            'So, the level: the spiral groove of the humerus, where the radial nerve lies against bone.',
            'Next, the mechanism: hours of compression — the arm draped over a chair back in the classic story — bruised the nerve where it hugs the groove.',
            'Check, the wedge: dorsal first-web-space numbness is the radial sensory territory, corroborating the level exactly.',
            'Hence: Saturday-night palsy — a groove-level radial compression, triceps spared, wedge numb.',
          ],
          answer: 'Saturday-night palsy: radial compression at the spiral groove; triceps spared; dorsal first web space numb',
          figures: [{ caption: 'Wrist drop against the normal extended wrist: the extensors hold the line on one side, gravity wins on the other.', svg: anat2CSF4({ aria: 'Two forearm sketches side by side: the normal wrist held extended by its extensors, and the wrist drop where the hand falls into flexion, with a note that the triceps branches leave the nerve before the groove.' }) }] },
        { q: 'Contrast Erb\u2019s and Klumpke\u2019s palsies in level, mechanism, and posture, in three lines each.',
          solution: [
            'Setup: the two trunk palsies mirror each other across the ladder.',
            'Now, Erb\u2019s: UPPER trunk C5 + C6; traction pulling the head from the shoulder — birth traction, shoulder dystocia; the waiter\u2019s-tip posture.',
            'Next, Klumpke\u2019s: LOWER trunk C8 + T1; traction pulling the arm upward; the claw hand of silenced intrinsics.',
            'So, the rider separates them further: Klumpke\u2019s may add Horner\u2019s syndrome via T1 sympathetics; Erb\u2019s prices the shoulder and elbow instead.',
            'Hence: upper versus lower trunk — opposite tractions, opposite ends of the limb, opposite postures.',
          ],
          answer: 'Erb\u2019s: upper trunk C5-C6, head-from-shoulder traction, waiter\u2019s tip; Klumpke\u2019s: lower trunk C8-T1, upward traction, claw + possible Horner\u2019s' },
        { q: 'Distinguish the ape hand from the claw hand by nerve, posture, digits, and the eminence involved.',
          solution: [
            'Setup: two hand postures, two registers, one comparison.',
            'Now, the ape hand: MEDIAN nerve at the carpal tunnel; the thenar eminence wastes; the thumb drifts into the palm plane, opposition lost.',
            'Next, the claw hand: ULNAR nerve at the elbow; digits 4 and 5 claw — metacarpophalangeal hyperextension with interphalangeal flexion; the hypothenar side and interossei waste.',
            'So, the sensory lines split them: median numbs the lateral 3.5 digits; ulnar numbs the medial 1.5.',
            'Hence: ape hand = median, thumb, thenar; claw = ulnar, digits 4-5, interossei.',
          ],
          answer: 'ape hand: median, thenar wasting, thumb in the palm plane; claw: ulnar, digits 4-5, MCP hyperextension + IP flexion' },
      ] },
      { level: 'L5', questions: [
        { q: 'State the ulnar paradox, and derive it from the fate of flexor digitorum profundus in high versus low lesions.',
          solution: [
            'Setup: the paradox compares claw severity at two lesion heights.',
            'Now, a LOW lesion (at the wrist) kills the intrinsics but spares the profundus in the forearm: interphalangeal flexion persists, unopposed — a SEVERE claw.',
            'Next, a HIGH lesion (above the forearm) kills the profundus\u2019 ulnar half too: the interphalangeal flexion drive dies with the intrinsics — a MILDER claw.',
            'So, severity runs OPPOSITE to height: higher lesion, milder claw (2 falls to 1).',
            'Check, the mechanism name: the denervated profundus unclaws the fingers a lower lesion leaves flexed.',
            'Hence: the ulnar paradox — high lesion, milder claw, priced by the dying profundus.',
          ],
          answer: 'higher ulnar lesion claws less: flexor digitorum profundus dies with the high lesion, removing the IP flexion that makes the low lesion\u2019s claw severe',
          figures: [{ caption: 'The ulnar paradox in two panels: the low lesion\u2019s surviving profundus drives a severe claw; the high lesion\u2019s dead profundus unclaws it.', svg: anat2CSF2({ aria: 'Two panels comparing a low ulnar lesion at the elbow where the flexor digitorum profundus survives and the claw is severe, with a high lesion above the forearm where the profundus is denervated and the claw is mild.' }) }] },
        { q: 'Describe Froment\u2019s sign: the test, the substitution it exposes, and the register it confirms.',
          solution: [
            'Setup: a paper pinch — thumb and radial index — with one instruction: hold it as I pull.',
            'Now, holding the thumb ADDUCTED is adductor pollicis\u2019 job, and adductor pollicis is ulnar-served.',
            'So, in an ulnar register loss the thumb\u2019s hold fails, and flexor pollicis longus — median-served — cheats by flexing the thumb\u2019s interphalangeal joint.',
            'Check, the visible confession: thumb-tip flexion during the pinch IS the positive sign.',
            'Hence: Froment\u2019s positive confirms the ulnar motor loss — claw of digits 4-5 with medial 1.5 numbness beside it.',
          ],
          answer: 'Froment\u2019s sign: thumb interphalangeal flexion substituting for the dead ulnar adductor pollicis during a paper pinch' },
      ] },
      { level: 'L6', questions: [
        { q: 'Build the full diagnostic algorithm as one chain, then apply it to an unseen case: a claw hand whose little finger is numb and whose pupil is small on the same side.',
          solution: [
            'Setup: the chain is level, then territory, then posture — always in that order.',
            'Now, the claw prices the intrinsics (the ulnar register); the numb little finger prices the medial 1.5 (ulnar sensory).',
            'Next, the small pupil is Horner\u2019s — a T1 sympathetic rider — and T1 rides the LOWER trunk.',
            'So, the case assembles: lower trunk (C8 + T1) lesion — Klumpke\u2019s palsy with the Horner\u2019s rider.',
            'Check, the honest caution: Horner\u2019s with a limb deficit demands the deeper seat be investigated, not merely named.',
            'Hence: level (lower trunk) + territory (intrinsics + medial 1.5) + rider (T1 sympathetics) = Klumpke\u2019s with Horner\u2019s.',
          ],
          answer: 'Klumpke\u2019s palsy: lower trunk C8-T1 lesion with Horner\u2019s syndrome from the T1 sympathetic rider' },
        { q: 'Synthesise: why does the level-plus-territory rule outperform a memorised list? Answer by deriving Erb\u2019s five components AND the sensory census from first principles, in one chain.',
          solution: [
            'Setup: a list is a record of past answers; a rule generates new ones.',
            'Now, the rule\u2019s first half: the upper trunk = C5 + C6, so everything those roots serve is priced at once — deltoid, rotators, flexors, supinators, extensors.',
            'So, the five components fall out mechanically: adducted, internally rotated, extended, pronated, flexed.',
            'Next, the rule\u2019s second half: the sensory census prices the palm by the same logic — median 3.5, ulnar 1.5, sum 5.0, radial dorsal.',
            'Check, the generative test: an unseen stem gives a level and a patch of numbness, and the rule assembles the answer the list never memorised.',
            'Hence: the rule prices every register in this lesson from two primitives — the ladder and the map — which is why the chapter taught them first.',
          ],
          answer: 'the rule generates every posture and census from level + territory; lists only recall — the rule derives' },
      ] },
    ] },
  ],
}
