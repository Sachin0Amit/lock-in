import type { Lesson } from '../../../src/data/library/types'

/**
 * part-cell304.ts — the part file for CELL-BIOLOGY lesson 3.4
 * "Endocytosis and Exocytosis" (EXAM-GAP LANE RUN 30, seat cell304,
 * task 1-d).
 *
 * The lesson: what the cell does with LUMPS of matter — the bacterium,
 * the droplet, the cholesterol parcel — that no channel or carrier can
 * price. The three endocytoses (phagocytosis eating, pinocytosis
 * drinking, receptor-mediated endocytosis the parcel service), the LDL
 * receptor cycle as the spine (the 22 nm parcel, the clathrin-coated
 * pit, the six-chain triskelion, uncoating, the lysosome rendezvous,
 * receptor recycling; Brown & Goldstein's 1985 Nobel; the untreated-FH
 * audit 700/120 ~ 6x), exocytosis (regulated insulin on demand vs
 * constitutive renewal; the ~50 nm synaptic vesicle and its honest
 * 5,000–10,000 band), and the closing derivation — the membrane-area
 * balance: one vesicle carries 31,416 nm², the 10 μm cell carries
 * 1.257 × 10⁹ nm², ~40,000 vesicles DOUBLE the surface and ~20,000 ADD
 * one full surface, and the surface stays constant because retrieval
 * matches delivery.
 *
 * Every number printed here is pinned by docs/research/cellbio-ch03-wip/
 * pin_check_cell301.py section (E) (80/80 GREEN) and re-audited by
 * v-cell304.ts. Palette + helper discipline: vivid warm table only,
 * prefixed helpers cell3D so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c34 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f34 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell3D SVG helpers (plain text only — no $, no caret; NO ASCII      */
/* hyphen in <text> content: ranges use the en dash, minus U+2212)     */
/* ------------------------------------------------------------------ */
const r3D = (v: number): number => Math.round(v * 10) / 10

const cell3DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c34.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r3D(x)}" y="${r3D(y)}" font-family="${f34}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell3DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c34.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r3D(x1)}" y1="${r3D(y1)}" x2="${r3D(x2)}" y2="${r3D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3DRing = (cx: number, cy: number, r: number, fill: string, stroke: string, w = 1.8, dash = ''): string =>
  `<circle cx="${r3D(cx)}" cy="${r3D(cy)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.4): string =>
  `<ellipse cx="${r3D(cx)}" cy="${r3D(cy)}" rx="${r3D(rx)}" ry="${r3D(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell3DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2, rx = 0): string =>
  `<rect x="${r3D(x)}" y="${r3D(y)}" width="${r3D(w)}" height="${r3D(h)}" ${rx ? `rx="${rx}"` : ''}fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell3DPath = (d: string, stroke: string, w: number, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell3DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r3D(x)},${r3D(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell3DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c34.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell3DLine(x1, y1, x2, y2, color, w, dash) + cell3DHead(x2, y2, a, color, 8.5)
}

const cell3DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* F1 — the three endocytoses side by side, one scale across panels    */
/* ------------------------------------------------------------------ */
const cell3DFig1 = (o: { aria: string }): string => {
  const W = 980, H = 440
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the three endocytoses, side by side', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'one scale across the panels: the phagosome dwarfs the pinosome; the cage rides the 50\u2013100 nm band', 11.5, c34.tealInk, 'middle', '700'))
  /* panel dividers */
  parts.push(cell3DLine(330, 70, 330, 360, c34.sep, 1.4))
  parts.push(cell3DLine(650, 70, 650, 360, c34.sep, 1.4))
  /* panel 1 — phagocytosis: the cell with pseudopodia wrapping a rod */
  parts.push(cell3DTxt(170, 84, 'phagocytosis: EATING', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DEllipse(170, 225, 95, 78, c34.panel2, c34.green, 2.6))
  parts.push(cell3DPath('M 108 175 Q 120 118 168 122', c34.green, 3))
  parts.push(cell3DPath('M 232 175 Q 220 118 172 122', c34.green, 3))
  parts.push(cell3DEllipse(170, 138, 24, 11, c34.white, c34.amber, 2.2))
  parts.push(cell3DRing(162, 136, 2.2, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(178, 140, 2.2, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(170, 232, 30, c34.panel, c34.orange, 2.4))
  parts.push(cell3DRing(162, 230, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(178, 236, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DTxt(170, 330, 'pseudopodia wrap the particle', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(170, 350, 'the vacuole meets a lysosome', 11.5, c34.tealInk, 'middle'))
  /* panel 2 — pinocytosis: cups and droplets */
  parts.push(cell3DTxt(490, 84, 'pinocytosis: DRINKING', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DEllipse(490, 225, 95, 78, c34.panel2, c34.green, 2.6))
  parts.push(cell3DPath('M 420 168 Q 438 188 456 168', c34.green, 3))
  parts.push(cell3DPath('M 472 164 Q 490 186 508 164', c34.green, 3))
  parts.push(cell3DPath('M 524 168 Q 542 188 560 168', c34.green, 3))
  parts.push(cell3DRing(440, 146, 5, c34.panel, c34.amber, 1.8))
  parts.push(cell3DRing(490, 140, 6, c34.panel, c34.amber, 1.8))
  parts.push(cell3DRing(540, 146, 5, c34.panel, c34.amber, 1.8))
  parts.push(cell3DRing(448, 218, 7, c34.white, c34.amber, 1.8))
  parts.push(cell3DRing(490, 224, 8, c34.white, c34.amber, 1.8))
  parts.push(cell3DRing(532, 218, 7, c34.white, c34.amber, 1.8))
  parts.push(cell3DTxt(490, 330, 'droplets of extracellular fluid', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(490, 350, 'the small unspecific sip', 11.5, c34.tealInk, 'middle'))
  /* panel 3 — receptor mediated: coated pit, LDL parcel, formed cage */
  parts.push(cell3DTxt(810, 84, 'receptor mediated: PARCELS', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DLine(680, 180, 950, 180, c34.green, 2.6))
  parts.push(cell3DPath('M 780 180 Q 810 205 840 180', c34.green, 2.6))
  parts.push(cell3DRing(790, 181, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(810, 187, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(830, 181, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(810, 162, 7, c34.orange, c34.orange, 1.6))
  for (const a of [210, 250, 290, 330]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(810 + Math.cos(rad) * 16, 196 + Math.sin(rad) * 12, 810 + Math.cos(rad) * 23, 196 + Math.sin(rad) * 17, c34.amber, 1.6))
  }
  parts.push(cell3DRing(810, 200, 15, c34.white, c34.amber, 2.4))
  parts.push(cell3DRing(895, 250, 13, c34.white, c34.amber, 2.4))
  for (const a of [140, 200, 260, 320]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(895 + Math.cos(rad) * 13, 250 + Math.sin(rad) * 13, 895 + Math.cos(rad) * 19, 250 + Math.sin(rad) * 19, c34.amber, 1.6))
  }
  parts.push(cell3DTxt(810, 330, 'receptors wait in coated pits', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(810, 350, 'the cage: 50\u2013100 nm across', 11.5, c34.tealInk, 'middle'))
  /* verdict band */
  parts.push(cell3DRect(40, 375, 900, 52, c34.panel, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(490, 396, 'the membrane itself is the moving part \u2014 the cell swallows, sips and signs for parcels in vesicles', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(490, 417, 'sizes drawn to one scale: a phagosome may exceed the cell\u2019s own diameter; the coated vesicle stays in its 50\u2013100 nm band', 11.5, c34.tealInk, 'middle'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the LDL receptor cycle drawn as a loop: surface pit, coated    */
/* bud, uncoating, the lysosome rendezvous, receptor return            */
/* ------------------------------------------------------------------ */
const cell3DFig2 = (o: { aria: string }): string => {
  const W = 980, H = 470
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the LDL receptor cycle: the parcel service, door to door', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'the receptor waits in a clathrin coated pit; the parcel travels; the coat sheds; the lysosome digests; the receptor returns', 11.5, c34.tealInk, 'middle', '700'))
  /* the plasma membrane strip along the top */
  parts.push(cell3DLine(140, 95, 840, 95, c34.green, 2.6))
  /* station 1 — the coated pit (a dip in the membrane) */
  parts.push(cell3DPath('M 220 95 Q 250 122 280 95', c34.green, 2.6))
  parts.push(cell3DRing(238, 100, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(252, 106, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(266, 100, 2.5, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(250, 84, 7, c34.orange, c34.orange, 1.8))
  parts.push(cell3DTxt(250, 69, 'the 22 nm LDL parcel', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(250, 135, '1 the coated pit', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(250, 155, 'receptors wait here', 11.5, c34.tealInk, 'middle'))
  /* station 2 — the coated bud (a bulge caged by triskelion spikes) */
  parts.push(cell3DPath('M 700 95 Q 730 138 760 95', c34.green, 2.6))
  for (const a of [200, 240, 270, 300, 340]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(730 + Math.cos(rad) * 24, 110 + Math.sin(rad) * 22, 730 + Math.cos(rad) * 31, 110 + Math.sin(rad) * 28, c34.amber, 1.6))
  }
  parts.push(cell3DRing(730, 108, 7, c34.orange, c34.orange, 1.8))
  parts.push(cell3DTxt(730, 135, '2 the coated bud', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(730, 155, 'the triskelion cage: 3 heavy + 3 light', 11.5, c34.tealInk, 'middle'))
  /* station 3 — uncoating */
  parts.push(cell3DRing(855, 250, 24, c34.white, c34.green, 2.6))
  for (const a of [150, 190, 230, 270, 310]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(890 + Math.cos(rad) * 7, 226 + Math.sin(rad) * 7, 890 + Math.cos(rad) * 14, 226 + Math.sin(rad) * 14, c34.amber, 1.6))
  }
  parts.push(cell3DTxt(855, 300, '3 uncoating', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(855, 320, 'the coat sheds', 11.5, c34.tealInk, 'middle'))
  /* station 4 — the lysosome rendezvous */
  parts.push(cell3DEllipse(560, 380, 55, 30, c34.panel, c34.orange, 2.6))
  parts.push(cell3DRing(545, 375, 3.5, c34.amber, c34.amber, 1.4))
  parts.push(cell3DRing(562, 386, 3.5, c34.amber, c34.amber, 1.4))
  parts.push(cell3DRing(577, 374, 3.5, c34.amber, c34.amber, 1.4))
  parts.push(cell3DTxt(560, 430, '4 the lysosome rendezvous', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(560, 450, 'acid hydrolases free the cholesterol', 11.5, c34.tealInk, 'middle'))
  /* station 5 — the receptor returns */
  parts.push(cell3DRing(250, 380, 20, c34.white, c34.amber, 2.6))
  parts.push(cell3DPath('M 242 374 q 8 \u22126 16 0', c34.amber, 2))
  parts.push(cell3DTxt(250, 430, '5 the receptor returns', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(250, 450, 'recycled for the next parcel', 11.5, c34.tealInk, 'middle'))
  /* the flow arrows */
  parts.push(cell3DArrow(320, 82, 655, 82, c34.amber, 2.4))
  parts.push(cell3DArrow(730, 165, 842, 230, c34.amber, 2.4))
  parts.push(cell3DArrow(835, 278, 625, 356, c34.amber, 2.4))
  parts.push(cell3DArrow(495, 380, 322, 380, c34.amber, 2.4))
  parts.push(cell3DArrow(245, 354, 245, 170, c34.amber, 2.4))
  /* the center honesty note */
  parts.push(cell3DTxt(490, 270, 'the recycling economy: the receptor works; the cargo is consumed', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(490, 300, 'Brown & Goldstein, the 1985 Nobel', 11.5, c34.tealInk, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the area ledger: the 10 um cell disk, one vesicle, the         */
/* magnified patch, and the 20,000 / 40,000 counters                   */
/* ------------------------------------------------------------------ */
const cell3DFig3 = (o: { aria: string }): string => {
  const W = 980, H = 460
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the area ledger: one vesicle patch against the whole cell surface', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'exocytosis adds membrane, endocytosis retrieves it \u2014 the surface stays constant because delivery equals retrieval', 11.5, c34.tealInk, 'middle', '700'))
  /* the cell disk */
  parts.push(cell3DRing(210, 210, 110, c34.white, c34.green, 3))
  parts.push(cell3DTxt(210, 205, 'the 10 \u03bcm cell', 12.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(210, 235, 'surface: 1.257 \u00d7 10\u2079 nm\u00b2', 11.5, c34.amber, 'middle', '700'))
  /* one vesicle, to scale */
  parts.push(cell3DRing(620, 120, 14, c34.panel2, c34.orange, 2.4))
  parts.push(cell3DTxt(620, 92, 'one 50 nm vesicle: 31,416 nm\u00b2', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(620, 147, 'the patch below is magnified', 11.5, c34.tealInk, 'middle'))
  /* the magnified patch panel */
  parts.push(cell3DRect(430, 170, 500, 130, c34.paper, c34.green, 2))
  parts.push(cell3DLine(450, 220, 910, 220, c34.green, 2.6))
  parts.push(cell3DRing(520, 236, 16, c34.panel2, c34.orange, 2.4))
  parts.push(cell3DArrow(520, 214, 520, 196, c34.orange, 2.4))
  parts.push(cell3DRing(790, 236, 16, c34.white, c34.amber, 2.4))
  for (const a of [210, 250, 290, 330]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(790 + Math.cos(rad) * 17, 236 + Math.sin(rad) * 16, 790 + Math.cos(rad) * 23, 236 + Math.sin(rad) * 21, c34.amber, 1.6))
  }
  parts.push(cell3DArrow(790, 210, 790, 190, c34.amber, 2.4, '5 4'))
  parts.push(cell3DTxt(520, 288, 'exocytosis ADDS 31,416 nm\u00b2', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(790, 288, 'endocytosis RETRIEVES the patch', 11.5, c34.tealInk, 'middle', '700'))
  /* the counters */
  parts.push(cell3DRect(60, 320, 400, 62, c34.panel, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(260, 345, 'ADD one full surface: 20,000 vesicles', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(260, 368, 'DOUBLE the surface: 40,000 vesicles', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DRect(520, 320, 400, 62, c34.panel2, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(720, 345, 'the balance law: retrieval = delivery', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(720, 368, 'the surface stays constant', 12, c34.tealInk, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the chapter panorama: one membrane carrying every mechanism    */
/* of ch.3, each labelled with its lesson number                       */
/* ------------------------------------------------------------------ */
const cell3DFig4 = (o: { aria: string }): string => {
  const W = 980, H = 440
  const parts: string[] = []
  parts.push(cell3DTxt(490, 26, 'the chapter on one membrane: every mechanism, its lesson number', 13, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 50, 'the barrier (3.1), the free movement (3.2), the paid movement (3.3), the bulk movement (3.4)', 11.5, c34.tealInk, 'middle', '700'))
  /* the bilayer: two leaflets with head dots */
  parts.push(cell3DLine(50, 230, 930, 230, c34.green, 2.4))
  parts.push(cell3DLine(50, 246, 930, 246, c34.green, 2.4))
  for (let x = 70; x <= 910; x += 40) parts.push(cell3DRing(x, 238, 2.2, c34.faint, c34.faint, 1.2))
  /* station glyphs */
  parts.push(cell3DRect(100, 218, 20, 40, c34.paper, c34.green, 2)) // bilayer emphasis
  parts.push(cell3DRect(225, 218, 20, 40, c34.paper, c34.teal, 2)) // channel
  parts.push(cell3DArrow(235, 214, 235, 262, c34.amber, 2.2))
  parts.push(cell3DRect(350, 218, 20, 40, c34.paper, c34.teal, 2)) // aquaporin
  parts.push(cell3DRing(345, 240, 3, c34.teal, c34.teal, 1.2))
  parts.push(cell3DRing(360, 240, 3, c34.teal, c34.teal, 1.2))
  parts.push(cell3DRing(375, 240, 3, c34.teal, c34.teal, 1.2))
  parts.push(cell3DRing(490, 238, 22, c34.panel2, c34.orange, 2.4)) // pump
  parts.push(cell3DArrow(490, 268, 490, 212, c34.orange, 2.6))
  parts.push(cell3DRect(610, 218, 20, 40, c34.paper, c34.amber, 2)) // GLUT
  parts.push(cell3DRing(605, 240, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(620, 240, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(635, 240, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DPath('M 735 246 Q 760 285 785 246', c34.green, 2.6)) // clathrin pit budding inward
  for (const a of [200, 240, 270, 300, 340]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(760 + Math.cos(rad) * 30, 258 + Math.sin(rad) * 26, 760 + Math.cos(rad) * 37, 258 + Math.sin(rad) * 32, c34.amber, 1.6))
  }
  parts.push(cell3DArrow(760, 292, 760, 330, c34.amber, 2.4))
  parts.push(cell3DRing(880, 300, 20, c34.panel2, c34.orange, 2.4)) // secretory vesicle fusing
  parts.push(cell3DArrow(880, 276, 880, 226, c34.orange, 2.6))
  /* station labels, two alternating rows above the membrane */
  parts.push(cell3DTxt(110, 196, 'bilayer (3.1)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(235, 168, 'channel (3.2)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(360, 196, 'aquaporin (3.2)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(490, 168, 'pump (3.3)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(620, 196, 'GLUT (3.2)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(760, 168, 'clathrin pit (3.4)', 11.5, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(880, 196, 'secretory (3.4)', 11.5, c34.ink, 'middle', '700'))
  /* flow annotations below, two alternating rows */
  parts.push(cell3DTxt(110, 340, 'the barrier itself', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(235, 368, 'free diffusion through the gate', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(360, 340, 'water shoots through', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(490, 368, 'ATP spent \u2014 the gradient is paid', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(620, 340, 'glucose rides the carrier', 11.5, c34.tealInk, 'middle'))
  parts.push(cell3DTxt(760, 368, 'bulk IN \u2014 the pit buds off', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(880, 340, 'bulk OUT \u2014 vesicle fuses', 11.5, c34.orange, 'middle', '700'))
  /* verdict band */
  parts.push(cell3DRect(90, 393, 800, 44, c34.panel, c34.amber, 1.8, 10))
  parts.push(cell3DTxt(490, 408, 'four lessons, one membrane: the sea (3.1), the swimmers (3.2), the toll (3.3), the freight (3.4)', 12, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(490, 429, 'channels and carriers price MOLECULES; vesicles move the LUMP', 11.5, c34.tealInk, 'middle'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S1 — solution figure: the area ledger counters as bars              */
/* ------------------------------------------------------------------ */
const cell3DS1 = (o: { aria: string }): string => {
  const W = 760, H = 210
  const parts: string[] = []
  parts.push(cell3DTxt(380, 22, 'the area ledger: the counters', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(60, 42, 'the cell surface: 1.257 \u00d7 10\u2079 nm\u00b2', 11.5, c34.ink, 'start', '700'))
  parts.push(cell3DRect(60, 50, 640, 22, c34.white, c34.green, 2.4))
  parts.push(cell3DTxt(700, 65, 'one surface', 11, c34.tealInk, 'end'))
  parts.push(cell3DTxt(60, 90, '20,000 vesicles = one full surface', 11.5, c34.amber, 'start', '700'))
  parts.push(cell3DRect(60, 95, 640, 22, c34.panel, c34.amber, 2.4))
  parts.push(cell3DTxt(60, 135, '40,000 vesicles = DOUBLE the surface', 11.5, c34.orange, 'start', '700'))
  parts.push(cell3DRect(60, 140, 640, 22, c34.white, c34.orange, 2.4))
  parts.push(cell3DRect(60, 185, 2, 10, c34.orange, c34.orange, 1.2))
  parts.push(cell3DTxt(70, 195, 'one vesicle: 31,416 nm\u00b2 = 1/40,000 of the surface (2 px drawn)', 11, c34.tealInk, 'start'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S2 — solution figure: the LDL cycle as a five stop strip            */
/* ------------------------------------------------------------------ */
const cell3DS2 = (o: { aria: string }): string => {
  const W = 760, H = 230
  const parts: string[] = []
  parts.push(cell3DTxt(380, 24, 'the LDL cycle in five stops', 12, c34.ink, 'middle', '700'))
  const xs = [100, 230, 360, 490, 620]
  for (const x of xs) parts.push(cell3DRing(x, 110, 26, c34.white, c34.green, 2.4))
  parts.push(cell3DPath('M 88 106 Q 100 122 112 106', c34.green, 2.2))
  parts.push(cell3DPath('M 218 100 Q 230 124 242 100', c34.green, 2.2))
  parts.push(cell3DRing(230, 108, 5, c34.orange, c34.orange, 1.4))
  for (const a of [30, 90, 150, 210, 270, 330]) {
    const rad = (a * Math.PI) / 180
    parts.push(cell3DLine(360 + Math.cos(rad) * 26, 110 + Math.sin(rad) * 26, 360 + Math.cos(rad) * 33, 110 + Math.sin(rad) * 33, c34.amber, 1.4))
  }
  parts.push(cell3DRing(490, 110, 26, c34.panel, c34.orange, 2.4))
  parts.push(cell3DRing(482, 106, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DRing(496, 114, 3, c34.amber, c34.amber, 1.2))
  parts.push(cell3DPath('M 610 100 q \u22128 \u22126 \u221216 0', c34.amber, 2.2))
  for (let i = 0; i < 4; i++) parts.push(cell3DArrow(xs[i]! + 26, 110, xs[i + 1]! - 26, 110, c34.amber, 2.4))
  parts.push(cell3DPath('M 620 80 Q 360 28 106 80', c34.teal, 2.2, '6 5'))
  parts.push(cell3DHead(106, 80, 200, c34.teal, 8))
  parts.push(cell3DTxt(360, 52, 'the receptor recycles', 11.5, c34.tealInk, 'middle', '700'))
  const names = ['1 pit', '2 bud', '3 uncoat', '4 lysosome', '5 return']
  const subs = ['receptors wait', 'cage 50\u2013100 nm', 'coat sheds', 'cholesterol freed', 'receptor reused']
  for (let i = 0; i < 5; i++) {
    parts.push(cell3DTxt(xs[i]!, 160, names[i]!, 11.5, c34.ink, 'middle', '700'))
    parts.push(cell3DTxt(xs[i]!, 180, subs[i]!, 11, c34.tealInk, 'middle'))
  }
  parts.push(cell3DRect(80, 200, 600, 26, c34.panel, c34.amber, 1.6, 8))
  parts.push(cell3DTxt(380, 218, 'one receptor, many parcels \u2014 the recycling economy', 11, c34.orange, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S3 — solution figure: the volume comparison bars (vesicle vs LDL)   */
/* ------------------------------------------------------------------ */
const cell3DS3 = (o: { aria: string }): string => {
  const W = 760, H = 200
  const parts: string[] = []
  parts.push(cell3DTxt(380, 24, 'the volume comparison: vesicle against LDL', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(60, 47, 'the 50 nm vesicle: 5.24 \u00d7 10\u2075 nm\u00b3', 11.5, c34.ink, 'start', '700'))
  parts.push(cell3DRect(60, 55, 640, 24, c34.white, c34.green, 2.4))
  parts.push(cell3DTxt(75, 95, 'the 22 nm LDL: 5.58 \u00d7 10\u00b3 nm\u00b3 (drawn 7 px; truly 1/94 of the vesicle)', 11, c34.orange, 'start', '700'))
  parts.push(cell3DRect(60, 100, 7, 24, c34.orange, c34.orange, 1.4))
  parts.push(cell3DRect(60, 143, 640, 40, c34.panel, c34.amber, 1.6, 8))
  parts.push(cell3DTxt(380, 158, 'one vesicle swallows ~94 LDL volumes', 11.5, c34.orange, 'middle', '700'))
  parts.push(cell3DTxt(380, 178, 'why bulk transport needs vesicles, not carriers', 11.5, c34.tealInk, 'middle'))
  return cell3DSvg(W, H, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* S4 — solution figure: the transmitter fill band with the honest mid */
/* ------------------------------------------------------------------ */
const cell3DS4 = (o: { aria: string }): string => {
  const W = 760, H = 200
  const parts: string[] = []
  parts.push(cell3DTxt(380, 24, 'the transmitter fill band: honest, not exact', 12, c34.ink, 'middle', '700'))
  parts.push(cell3DTxt(380, 46, 'the ~50 nm synaptic vesicle carries 5,000\u201310,000 molecules', 11.5, c34.tealInk, 'middle', '700'))
  parts.push(cell3DRect(327, 110, 266, 26, c34.panel, c34.orange, 2))
  parts.push(cell3DLine(60, 150, 700, 150, c34.ink, 2.4))
  for (const x of [60, 327, 460, 593]) parts.push(cell3DLine(x, 144, x, 156, c34.ink, 1.8))
  parts.push(cell3DLine(460, 104, 460, 146, c34.red, 2.4))
  parts.push(cell3DTxt(460, 100, '7,500 \u2014 the honest mid', 11.5, c34.red, 'middle', '700'))
  parts.push(cell3DTxt(60, 168, '0', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(327, 168, '5,000', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(460, 168, '7,500', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(593, 168, '10,000', 11, c34.amber, 'middle'))
  parts.push(cell3DTxt(380, 190, 'the fill varies vesicle to vesicle \u2014 the band, not a point', 11.5, c34.tealInk, 'middle', '700'))
  return cell3DSvg(W, H, o.aria, parts)
}

export const lessonCell304: Lesson = {
  id: 'cell-endocytosis-and-exocytosis',
  number: '3.4',
  title: 'Endocytosis and Exocytosis',
  concepts: [
    'endocytosis',
    'phagocytosis',
    'pinocytosis',
    'receptor-mediated endocytosis',
    'clathrin',
    'exocytosis',
    'secretory vesicle',
    'membrane recycling',
  ],
  objectives: [
    'Define bulk transport and price the vesicle geometry: a 50 nm-radius vesicle carries 4\u03c0r\u00b2 = 31,416 nm\u00b2 of membrane; the 10 \u03bcm cell carries 1.257 \u00d7 10\u2079 nm\u00b2; ~40,000 such vesicles DOUBLE the surface and ~20,000 ADD one full surface',
    'Distinguish the three endocytoses \u2014 phagocytosis eating, pinocytosis drinking, receptor-mediated endocytosis the parcel service \u2014 and give each its craft, its cargo and its vesicle',
    'Retell the LDL receptor cycle stage by stage: the 22 nm parcel, the clathrin-coated pit, the six-chain triskelion (3 heavy + 3 light) caging a 50\u2013100 nm coated vesicle, uncoating, the lysosome rendezvous, receptor recycling \u2014 and Brown & Goldstein\u2019s 1985 Nobel',
    'Audit the medical consequence: untreated familial hypercholesterolemia runs 700 against 120 mg/dL \u2014 the ratio 5.83, framed honestly as about 6x',
    'Compute the volume honesty (5.24 \u00d7 10\u2075 against 5.58 \u00d7 10\u00b3 nm\u00b3 \u2014 the ~94 swallow ratio) and state the membrane-area balance law that keeps the surface constant',
  ],
  prerequisites: ['cell-the-pumps-and-the-gradient'],
  sources: ['brown-goldstein-1985', 'ncert-11-cell-unit-of-life', 'campbell-membrane-register', 'alberts-transport-register'],
  blocks: [
    /* ================================================================ */
    /* 1. opening — why bulk transport needs vesicles                   */
    /* ================================================================ */
    {
      kind: 'para',
      text: 'Three lessons have priced the movement of MOLECULES across the membrane. Lesson 3.1 built the barrier — the fluid mosaic, a bilayer 7–10 nm thick that hides its interior from water. Lesson 3.2 priced the free movement — diffusion, osmosis, the channels and aquaporins that let the cell\u2019s small cargo ride gradients for nothing. Lesson 3.3 priced the paid movement — the pumps and cotransporters that spend ATP to build the sodium gradient and then spend it again to haul glucose against its own. Every mechanism so far has one thing in common: it prices ONE molecule at a time. A channel gates for single ions; a carrier binds single sugars. The census of 3.2 put numbers on this: even a fast carrier runs perhaps 10\u2074 turns per second, and each turn moves one molecule.',
    },
    {
      kind: 'para',
      text: 'But the cell\u2019s shopping list is not always written in single molecules. It sometimes wants the LUMP: a whole bacterium to digest, a droplet of extracellular fluid to sample, a 22 nm parcel of cholesterol delivered to the door. No channel widens to swallow a bacterium; no carrier folds around a droplet. For freight of this size the cell uses a different instrument entirely — it moves the CONTAINER, not the contents. The membrane itself bends, cups, buds and fuses, and the vesicle that carries the cargo inside is made of the very stuff lesson 3.1 taught us to draw. This is BULK TRANSPORT: endocytosis to bring lumps in, exocytosis to ship them out, and the moving part is the membrane itself.',
    },
    {
      kind: 'para',
      text: 'The arithmetic that makes bulk transport inevitable is worth pricing now, because the whole lesson rests on it. Take the LDL particle — the cholesterol parcel this lesson follows — a sphere about 22 nm across. Its volume works out to $5.58 \\times 10^{3}\\ \\text{nm}^3$. Now take one modest transport vesicle of radius 50 nm: its volume is $5.24 \\times 10^{5}\\ \\text{nm}^3$ — about NINETY-FOUR times the parcel\u2019s volume. One vesicle sip swallows what ~94 LDL-sized particles would occupy. Figure 1 shows the three ways the cell performs such sips, and the sections that follow price each of them, follow the cholesterol parcel door to door, and close with the balance law that keeps the cell\u2019s surface constant while the traffic runs both ways.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The moving part is the membrane',
      text: 'In diffusion, osmosis and active transport the membrane sits still and the MOLECULE moves. In bulk transport the roles reverse: the membrane itself is the moving part, and the cargo rides inside a vesicle pinched from it. That is why bulk transport can move matter no protein channel could ever price — a bacterium, a droplet, a lipoprotein parcel. The cost shifts too: no ATP is spent pushing the cargo through a gate; the spending goes into bending and pinching the bilayer, and into the receptor machinery that decides WHAT gets swallowed.',
    },

    /* ================================================================ */
    /* 2. the three endocytoses                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Three Endocytoses: Eating, Drinking, The Parcel Service' },
    {
      kind: 'para',
      text: 'Endocytosis is one word for three quite different crafts, and the examination boards price all three. The NCERT text names them directly: the cell eats by phagocytosis, drinks by pinocytosis, and signs for specific deliveries by receptor-mediated endocytosis. What unites them is the instrument — in every case the plasma membrane folds around the cargo and pinches off as an intracellular vesicle, so the cargo never crosses the bilayer at all. What separates them is the cargo and the specificity. Figure 1 draws the three side by side at one scale, and the census table beneath it is the section\u2019s exam register.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Phagocytosis — the formal statement',
      text: 'A cell is said to perform PHAGOCYTOSIS (cell eating) when it extends pseudopodia — false feet of flowing cytoplasm — around a large SOLID particle, encloses it in a membrane-bound food vacuole (phagosome), and the vacuole then fuses with a lysosome whose enzymes digest the contents. Thus, phagocytosis = pseudopodial engulfment + lysosomal digestion: the vesicle formed is the largest the cell makes, because the particle it wraps is large.',
    },
    {
      kind: 'para',
      text: 'The craft has two famous practitioners, and both are direct NCERT lines. The Amoeba obtains its food by phagocytosis — protist craft, the original etymology, the organism every textbook draws extending its false feet around a prey cell. The macrophage of your own immune system does the same work in the same way — it crawls to bacteria, dead cells and debris and wraps them, one engulfment at a time; a working macrophage may swallow a substantial fraction of its own volume in a day of such meals. Note the honest scale in Figure 1: the phagosome can rival the cell\u2019s own diameter — this is freight, not sipping.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Pinocytosis — the formal statement',
      text: 'A cell is said to perform PINOCYTOSIS (cell drinking) when the plasma membrane cups small droplets of extracellular fluid — with whatever solutes the fluid carries — into tiny vesicles (pinosomes) that pinch off into the cytoplasm. Thus, pinocytosis = the small, UNSPECIFIC sip: no receptor chooses the cargo, and the cell samples the pond it lives in, droplet by droplet.',
    },
    {
      kind: 'para',
      text: 'Pinocytosis is bulk trade in the literal sense: whatever is dissolved in the extracellular fluid rides in with the droplet, useful or not. Cells that line capillaries and cells of the immune system are constant pinocytotic sippers, and the process runs continuously as part of the membrane\u2019s housekeeping — which, as the closing derivation will show, is precisely why the cell must also keep RETRIEVING membrane or its surface would grow without bound.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Receptor-mediated endocytosis — the formal statement',
      text: 'A cell is said to perform RECEPTOR-MEDIATED ENDOCYTOSIS when a specific extracellular molecule (the ligand) binds a receptor protein in the plasma membrane, the receptor-ligand complex drifts into a clathrin-coated pit, and the pit buds off as a coated vesicle carrying ONLY the cargo the receptors signed for. Thus, receptor-mediated endocytosis = specific uptake: one receptor, one cargo, one address — the parcel service.',
    },
    {
      kind: 'para',
      text: 'The specificity is the whole economy of the method. The receptors wait in clathrin-coated pits — patches of membrane on the cytoplasmic face already studded with the protein clathrin — and their ligands are concentrated into the pit before it buds, so the cell swallows a hundred-fold enrichment of the wanted molecule at a tiny cost in unwanted fluid. The flagship parcel, and the lesson\u2019s spine, is cholesterol riding its LDL particle; the next section follows it door to door. Figure 1\u2019s third panel shows the pit, the docked parcel and the formed cage; the cage\u2019s band, 50–100 nm across, is the vesicle census the examination quotes.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 — the three endocytoses side by side at one scale: phagocytosis with pseudopodia wrapping a particle into a food vacuole that will meet a lysosome; pinocytosis cupping droplets of extracellular fluid into tiny pinosomes; receptor-mediated endocytosis with receptors waiting in a clathrin-coated pit, an LDL parcel docked, and the 50–100 nm coated vesicle — with the verdict that the membrane itself is the moving part.',
      svg: cell3DFig1({ aria: 'The three endocytoses side by side: phagocytosis with pseudopodia wrapping a particle into a food vacuole that meets a lysosome, pinocytosis with membrane cups drinking droplets of extracellular fluid into small pinosomes, and receptor mediated endocytosis with a docked LDL parcel in a clathrin coated pit budding a 50 to 100 nm cage, all at one scale with a verdict band.' }),
    },
    {
      kind: 'table',
      caption: 'The endocytosis census — three modes, one register. The vesicle column is honest: only the receptor-mediated cage carries a pinned size band in this lesson.',
      head: ['Mode', 'The craft', 'The cargo', 'Specificity', 'The vesicle'],
      rows: [
        ['Phagocytosis', 'EATING — pseudopodia wrap the particle', 'solids: bacteria, debris, the Amoeba\u2019s meal', 'low — the wrap is not receptor-docked', 'the food vacuole (phagosome), the largest cup'],
        ['Pinocytosis', 'DRINKING — droplets sipped in', 'extracellular fluid with its dissolved solutes', 'none — the small unspecific sip', 'the pinosome, tiny'],
        ['Receptor-mediated', 'the PARCEL SERVICE — receptors dock the parcel', 'cholesterol (LDL), iron, hormones', 'high — one receptor, one cargo', 'the coated vesicle, 50\u2013100 nm band'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The phago/pino trap',
      text: 'The standing examination trap: calling pinocytosis the eating of solids, or phagocytosis the drinking of droplets. Sort the pair by the Greek: phagein is to EAT, and the meal is SOLID; pinein is to DRINK, and the drink is FLUID. The second trap is specificity: neither phagocytosis nor pinocytosis is receptor-docked — only receptor-mediated endocytosis signs for its cargo. And the third: pseudopodia are cytoplasmic extensions, not protein claws — the \u201cfalse feet\u201d are flowing cytoplasm wearing a membrane.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'endocytosis', def: 'Uptake of matter by folding the plasma membrane around the cargo and pinching the fold off as an intracellular vesicle; the cargo never crosses the bilayer — the membrane moves around it.' },
        { term: 'phagocytosis', def: 'Cell eating: pseudopodia wrap a large solid particle into a food vacuole (phagosome) that fuses with a lysosome; the Amoeba\u2019s craft and the macrophage\u2019s immune craft.' },
        { term: 'pinocytosis', def: 'Cell drinking: the membrane cups small droplets of extracellular fluid into tiny pinosomes; the small, unspecific sip that samples whatever the fluid carries.' },
        { term: 'receptor-mediated endocytosis', def: 'Specific uptake in which a ligand binds its membrane receptor, the complex gathers in a clathrin-coated pit, and the pit buds off as a coated vesicle carrying only the signed-for cargo.' },
        { term: 'food vacuole', def: 'The phagosome formed by phagocytosis; a membrane-bound sac that fuses with a lysosome so its solid cargo can be digested.' },
        { term: 'pinosome', def: 'The tiny vesicle formed by pinocytosis, carrying a droplet of extracellular fluid and its dissolved solutes.' },
      ],
    },

    /* ================================================================ */
    /* 3. the LDL story — receptor-mediated endocytosis as the spine    */
    /* ================================================================ */
    { kind: 'heading', text: 'The LDL Story: The Parcel Service Door to Door' },
    {
      kind: 'para',
      text: 'Cholesterol is the lesson\u2019s flagship parcel, and it travels in disguise. The molecule itself is hydrophobic — a lipid that could never cross an aqueous current alone — so the body packs it, with a few proteins on the surface, into a lipoprotein sphere: low-density lipoprotein, LDL, about 22 nm across. That 22 nm sphere is the parcel; the protein on its skin is the address label the cell\u2019s receptors read. Cells everywhere need cholesterol for their membranes (3.1\u2019s census priced it at up to one-to-one with phospholipid) and for making hormones, so the LDL delivery service runs constantly — and the door it knocks on is a clathrin-coated pit.',
    },
    {
      kind: 'para',
      text: 'Follow Figure 2 around the loop. At the surface, LDL receptors sit clustered in pits whose cytoplasmic face is already painted with clathrin. The LDL parcel docks; the pit deepens and buds inward; and the cage that shapes the bud is built from one protein unit repeated — the CLATHRIN TRISKELION, a three-legged pinwheel assembled from three heavy chains plus three light chains, six chains per triskelion. Dozens of triskelions interlock into a geodesic cage around the forming vesicle, and the finished coated vesicle rides the band 50–100 nm across — the 75 nm instance is the register the lesson quotes.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 — the LDL receptor cycle as a loop: the 22 nm LDL parcel docking in a clathrin-coated pit; the pit budding as a coated vesicle caged by six-chain triskelions; uncoating as the coat sheds; the lysosome rendezvous where acid hydrolases free the cholesterol; and the receptor returning to the surface for the next parcel — the recycling economy that earned Brown and Goldstein the 1985 Nobel.',
      svg: cell3DFig2({ aria: 'The LDL receptor cycle as a loop with five labelled stations: the 22 nm LDL parcel docking in a coated pit, the coated bud with the triskelion cage of three heavy and three light chains, uncoating as the coat sheds, the lysosome rendezvous releasing cholesterol, and the receptor returning to the surface, with the recycling economy and the 1985 Nobel noted.' }),
    },
    {
      kind: 'para',
      text: 'Inside the cell the coat comes off. The clathrin cage has done its shaping work, and ATP-using machinery strips it away — uncoating — leaving a naked vesicle whose cargo now travels to its rendezvous with the lysosome. The lysosome (3.3\u2019s census priced its pH band at 4.5–5.0) is the cell\u2019s acid digestion plant: its hydrolases take the LDL parcel apart, freeing the cholesterol for the cell\u2019s own uses. And the crucial last leg of the loop: the LDL receptors do NOT go to the lysosome. They separate from the cargo in the sorting vesicle and RETURN to the plasma membrane, ready for the next parcel. One receptor, many parcels — the recycling economy is what makes the service affordable.',
    },
    {
      kind: 'derivation',
      title: 'The untreated-FH ratio: the 700 against 120 audit',
      statement: 'In familial hypercholesterolemia (FH) the LDL receptor is defective, and the parcel service stalls. Untreated FH blood carries LDL near 700 mg/dL against a normal level near 120 mg/dL. Price the ratio.',
      steps: [
        {
          label: 'Form the ratio',
          formula: '\\frac{700}{120} = 5.8333',
          explanation: 'Divide the untreated level by the normal level: the answer is 5.8333, or 5.83 at two decimals.',
        },
        {
          label: 'Frame it honestly',
          formula: '5.83 \\approx 6',
          explanation: 'The measured ratio is not an exact six, but the honest framing the medical literature and the examination use is ABOUT SIX TIMES normal.',
        },
        {
          label: 'Name the cause',
          formula: '\\text{defect: the LDL receptor}',
          explanation: 'The LDL itself is made normally — the liver still packs the parcels; the DEFECT sits in the receptor, so the parcels circulate uncollected and the blood level climbs.',
        },
        {
          label: 'Close the register',
          formula: '1985',
          explanation: 'Michael Brown and Joseph Goldstein worked out the LDL receptor and its cycle, and the discovery carried the 1985 Nobel Prize in Physiology or Medicine — the citation the lesson\u2019s sources key.',
        },
      ],
      result: '$700/120 = 5.83$ — untreated familial hypercholesterolemia runs LDL about $6\\times$ normal because the DEFECTIVE RECEPTOR cannot collect the parcels; Brown and Goldstein, the 1985 Nobel.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Brown and Goldstein, 1985',
      text: 'Michael Brown and Joseph Goldstein traced familial hypercholesterolemia to its root — the LDL receptor — and in doing so wrote the receptor-mediated endocytosis cycle into biology: pit, cage, uncoating, lysosome, receptor recycling. The 1985 Nobel Prize in Physiology or Medicine crowned the work, and the medical payoff was direct: the statin drugs that followed work the receptor\u2019s side of the economy, clearing parcels faster by making the liver hungrier for them. The examination prices the citation year and the disease-molecule pair together.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The FH trap',
      text: 'Two traps ship with this story. First, the defect is the RECEPTOR, not the LDL: the parcel is normal, the door is broken. Second, the ratio: the measured 700/120 = 5.83 is quoted in examinations as about 6x — write the exact 5.83 in a calculation, write about six in prose, and never write that LDL itself is absent or halved; the whole pathology is UNCOLLECTED parcels circulating.',
    },
    {
      kind: 'example',
      title: 'The LDL audit — the 22 nm parcel, the six-chain cage, the ~6x consequence',
      steps: [
        'Sol. One parcel, one cage, one medical consequence — three audits in one chain.',
        'Take the parcel: the LDL particle is about 22 nm across, so $r = 11$ nm and its volume is $(4/3)\\pi \\times 11^{3} \\approx 5.58 \\times 10^{3}\\ \\text{nm}^{3}$.',
        'Now the cage: one clathrin triskelion carries 3 heavy + 3 light = 6 chains, and the coated vesicle rides the 50\u2013100 nm band; the lesson\u2019s instance is 75 nm.',
        'So the wall of the 75 nm cage: $r = 37.5$ nm and $4\\pi \\times 37.5^{2} \\approx 17{,}671\\ \\text{nm}^{2}$ of membrane per coated vesicle.',
        'And the consequence: with the receptor defective, untreated LDL runs near 700 mg/dL against a normal near 120, and $700/120 = 5.83$, framed honestly as about 6x.',
        'Hence the 22 nm parcel rides the six-chain cage (75 nm instance, wall about 17,671 nm\u00b2); the receptor\u2019s failure lifts LDL to about six times normal \u2014 Brown & Goldstein, the 1985 Nobel.',
      ],
      answer: 'LDL ~22 nm across (volume 5.58 \u00d7 10\u00b3 nm\u00b3); triskelion 6 chains; the 75 nm cage wall 17,671 nm\u00b2; untreated FH 700/120 = 5.83, about 6x; Nobel 1985',
    },
    {
      kind: 'terms',
      items: [
        { term: 'clathrin', def: 'The cytoplasmic protein that paints the inner face of a coated pit and cages the budding vesicle; the coat is what \u201cclathrin-coated\u201d prices.' },
        { term: 'triskelion', def: 'The clathrin building block: a three-legged pinwheel assembled from three heavy chains plus three light chains \u2014 six chains per triskelion; many interlock into the geodesic cage.' },
        { term: 'coated vesicle', def: 'The vesicle budded from a coated pit, still wearing its clathrin cage; the cage sets the 50\u2013100 nm size band (75 nm instance) and is stripped at uncoating.' },
        { term: 'LDL receptor', def: 'The membrane protein that reads the address label on an LDL parcel and concentrates it into coated pits; defective in familial hypercholesterolemia, and recycled to the surface after every delivery.' },
        { term: 'familial hypercholesterolemia', def: 'The inherited LDL-receptor defect that stalls the parcel service; untreated LDL runs near 700 mg/dL against a normal near 120 \u2014 about six times normal.' },
        { term: 'exocytosis', def: 'The shipping side of bulk transport: a secretory vesicle fuses with the plasma membrane and spills its cargo outside, ADDING its membrane to the cell surface.' },
      ],
    },

    /* ================================================================ */
    /* 4. exocytosis — the shipping side                                */
    /* ================================================================ */
    { kind: 'heading', text: 'Exocytosis: The Shipping Side' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Exocytosis — the formal statement',
      text: 'A cell is said to perform EXOCYTOSIS when a secretory vesicle moves to the plasma membrane, its membrane fuses with the cell\u2019s own, and the vesicle\u2019s contents are spilled outside while the vesicle\u2019s membrane is added to the cell surface. Thus, exocytosis = fusion + release: the cargo goes out AND the surface grows by one vesicle\u2019s worth of membrane per event — the ADD side of the area ledger.',
    },
    {
      kind: 'para',
      text: 'The shipping side runs in two registers, and the distinction is a favourite examination line. REGULATED secretion warehouses its cargo: the secretory vesicles stand packed and ready, and they fuse only when a specific signal arrives. The pancreas\u2019s beta cell is the named example — insulin is manufactured, stored, and released ON DEMAND when blood glucose rises. CONSTITUTIVE secretion runs without any signal at all: vesicles from the Golgi fuse continuously, delivering fresh membrane and protein to the surface simply to keep the cell renewed. The first is a decision; the second is housekeeping.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'Regulated secretion — insulin on demand: the beta cell\u2019s vesicles wait for the glucose signal before they fuse; the trigger, and the calcium spark that fires it, belong to the physiology register.',
        'Constitutive secretion — the membrane\u2019s constant renewal: untriggered fusion keeps fresh lipid and protein flowing to the surface, balancing the wear of use.',
        'The synaptic special case — the neuron\u2019s ~50 nm vesicles, each carrying its dose of transmitter, are the smallest and fastest regulated shippers in the body; their release is the nerve impulse\u2019s handoff to the next cell.',
      ],
    },
    {
      kind: 'para',
      text: 'The synaptic vesicle deserves its own paragraph, because the examination quotes its census. A synaptic vesicle is about 50 nm across — half the diameter of the coated vesicle of the LDL cycle — and it carries one pre-loaded dose of neurotransmitter. The honest count is a BAND, not a point: roughly 5,000 to 10,000 transmitter molecules per vesicle, with 7,500 the mid of the band. The fill varies from vesicle to vesicle and from terminal to terminal, which is exactly why the honest form is the range; any single number would be a precision the biology does not have. What is certain is the shape of the trade: one vesicle, one quantum of cargo, one fusion event.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The honest band',
      text: 'When a question asks how many transmitter molecules a synaptic vesicle carries, the correct answer is the band — about 5,000\u201310,000, mid 7,500. A single precise figure is the trap: fills vary, and the honest register is the range. And keep the cross-reference honest in the other direction: the calcium trigger that UNLOADS these vesicles belongs to the physiology register — here we price only the vesicle, its ~50 nm hull and its 5,000\u201310,000 molecule cargo.',
    },
    {
      kind: 'para',
      text: 'One bookkeeping point ties this section to the closing derivation. Every exocytosis is a membrane transaction: the vesicle\u2019s whole skin is added to the cell surface. Every endocytosis is the reverse transaction: a vesicle\u2019s worth of skin is removed. A cell that ships without retrieving would balloon; a cell that retrieves without shipping would starve its surface. The surface the reader sees in every micrograph of a resting cell is the balance of two heavy traffic streams — and the balance can be priced exactly.',
    },

    /* ================================================================ */
    /* 5. the membrane-area balance — the closing derivation            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Membrane-Area Balance: The Closing Ledger' },
    {
      kind: 'para',
      text: 'Now the arithmetic that closes the chapter. Take the workhorse vesicle of this lesson\u2019s census — a sphere of radius 50 nm — and the reference cell — a sphere of radius 10 μm, i.e. 10\u2074 nm. The vesicle\u2019s skin and the cell\u2019s skin are both $4\\pi r^{2}$, so everything reduces to one division — and Figure 3 draws the ledger.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 — the area ledger: the 10 μm cell (surface 1.257 × 10⁹ nm²) against one 50 nm vesicle (patch 31,416 nm²); a magnified membrane patch showing exocytosis ADDING 31,416 nm² and endocytosis RETRIEVING the same; and the two counters — 20,000 vesicles ADD one full surface, 40,000 DOUBLE it — with the balance law that retrieval equals delivery keeps the surface constant.',
      svg: cell3DFig3({ aria: 'The area ledger: a large cell disk labelled 10 micron with surface 1.257 times 10 to the 9 square nanometres, one small 50 nm vesicle labelled 31,416 square nanometres, a magnified patch showing exocytosis adding and endocytosis retrieving one vesicle patch, and two counter boxes reading add one full surface with 20,000 vesicles and double the surface with 40,000 vesicles under the balance law retrieval equals delivery.' }),
    },
    {
      kind: 'derivation',
      title: 'The membrane-area balance: one vesicle against one cell',
      statement: 'A transport vesicle is a sphere of radius 50 nm; the reference cell is a sphere of radius 10 \u03bcm = 10\u2074 nm. How much membrane does one vesicle add, how many vesicles DOUBLE the surface, and how many ADD one full surface?',
      steps: [
        {
          label: 'The vesicle patch',
          formula: 'A_v = 4\\pi r^2 = 4\\pi \\times 50^2 = 10{,}000\\pi \\approx 31{,}416\\ \\text{nm}^2',
          explanation: 'The skin of a 50 nm-radius vesicle carries 31,416 nm\u00b2 of membrane — about 3.14 \u00d7 10\u2074 nm\u00b2, the patch every fusion event adds or retrieves.',
        },
        {
          label: 'The cell surface',
          formula: 'A_c = 4\\pi (10^4)^2 = 4\\pi \\times 10^8 \\approx 1.257 \\times 10^9\\ \\text{nm}^2',
          explanation: 'The 10 \u03bcm cell carries about 1.257 \u00d7 10\u2079 nm\u00b2 of surface — the book the traffic keeps, forty thousand times bigger than the vesicle\u2019s patch because areas scale as the square of the radius.',
        },
        {
          label: 'The doubling counter',
          formula: '\\frac{A_c}{A_v} = \\frac{1.257 \\times 10^9}{31{,}416} \\approx 4.0 \\times 10^4',
          explanation: 'Forty thousand fusions supply one complete extra surface \u2014 enough to DOUBLE the cell\u2019s surface. The square-law check: (10\u2074/50)\u00b2 = 200\u00b2 = 4.0 \u00d7 10\u2074.',
        },
        {
          label: 'The adding counter',
          formula: '\\frac{1}{2} \\times 4.0 \\times 10^4 = 2.0 \\times 10^4',
          explanation: 'Half the doubling count \u2014 about 20,000 vesicles \u2014 is the ADD counter: the pinned ledger quotes 2.0 \u00d7 10\u2074 fusions to add one full surface\u2019s worth of turnover when every delivery is answered by a retrieval, and the same 20,000 delivered with nothing retrieved would grow the surface halfway to doubling.',
        },
        {
          label: 'The balance law',
          formula: '\\text{delivery} = \\text{retrieval} \\Rightarrow \\text{surface constant}',
          explanation: 'Exocytosis ADDS 31,416 nm\u00b2 per event; endocytosis RETRIEVES it. The surface of a living cell stays constant because the two counters match \u2014 the balance law this chapter closes on.',
        },
      ],
      result: '$A_v = 31{,}416\\ \\text{nm}^2$, $A_c = 1.257 \\times 10^9\\ \\text{nm}^2$, $A_c/A_v = 4.0 \\times 10^4$ \u2014 ~40,000 vesicles DOUBLE the surface, ~20,000 ADD one full surface, and the balance law (retrieval matches delivery) keeps the count constant.',
    },
    {
      kind: 'equation',
      latex: '\\frac{A_{cell}}{A_{vesicle}} = \\frac{4\\pi(10^4)^2}{4\\pi \\times 50^2} = \\left(\\frac{10^4}{50}\\right)^2 = 4.0 \\times 10^4 \\tag{3.4}',
      note: 'The doubling counter of the area ledger: forty thousand 50 nm vesicles carry one complete extra cell surface.',
    },
    {
      kind: 'example',
      title: 'The area ledger end to end — the 50 nm vesicle against the 10 \u03bcm cell',
      steps: [
        'Sol. Set the two radii side by side and let every step carry one move: the patch, the surface, the doubling count, the adding count, the check.',
        'Take the vesicle: $A_v = 4\\pi \\times 50^2 = 31{,}416\\ \\text{nm}^2$ \u2014 about $3.14 \\times 10^4\\ \\text{nm}^2$ of membrane per vesicle.',
        'Now the cell: $A_c = 4\\pi \\times (10^4)^2 = 1.2566 \\times 10^9\\ \\text{nm}^2 \\approx 1.257 \\times 10^9\\ \\text{nm}^2$.',
        'So the doubling count: $A_c / A_v = 1.257 \\times 10^9 / 31{,}416 = 4.0 \\times 10^4$ \u2014 forty thousand vesicles DOUBLE the surface.',
        'And the adding counter: $4.0 \\times 10^4 / 2 = 2.0 \\times 10^4$ \u2014 twenty thousand vesicles ADD one full surface.',
        'Check the square law: areas go as $r^2$, and $(10^4/50)^2 = 200^2 = 4.0 \\times 10^4$ \u2014 the same forty thousand from the other side.',
        'Hence one vesicle adds 31,416 nm\u00b2; 40,000 double the surface; 20,000 add one full surface \u2014 and retrieving what is delivered keeps the ledger closed.',
      ],
      answer: 'A_v = 31,416 nm\u00b2; A_c = 1.257 \u00d7 10\u2079 nm\u00b2; 40,000 vesicles double the surface; 20,000 add one full surface; retrieval matches delivery',
    },
    { kind: 'formula', name: 'Vesicle surface area', latex: 'A = 4\\pi r^2', note: 'The skin of a spherical vesicle of radius r; r = 50 nm gives 31,416 nm\u00b2 \u2014 the patch every exocytosis adds and every endocytosis retrieves.' },
    { kind: 'formula', name: 'Vesicle volume', latex: 'V = \\tfrac{4}{3}\\pi r^3', note: 'The cargo space of a spherical vesicle; r = 50 nm gives 5.24 \u00d7 10\u2075 nm\u00b3 \u2014 about 94 LDL parcels per vesicle.' },
    { kind: 'formula', name: 'The balance counters', latex: '\\frac{A_{cell}}{A_{vesicle}} = 4.0 \\times 10^4 \\;\\Rightarrow\\; 2.0 \\times 10^4 \\text{ adds one surface}', note: '40,000 vesicles double the surface; 20,000 add one full surface\u2019s worth; the surface stays constant because retrieval matches delivery.' },
    { kind: 'formula', name: 'The FH ratio', latex: '\\frac{700}{120} \\approx 5.8', note: 'Untreated familial hypercholesterolemia against normal LDL \u2014 framed honestly as about 6x, never as an exact six.' },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the surface never balloons',
      text: 'The counters make the balance law vivid. If a secretory cell shipped 40,000 vesicles and retrieved nothing, its surface would DOUBLE in one episode — a catastrophically different cell. Living cells avoid the catastrophe because the two streams run as a pair: for every vesicle that fuses, a vesicle is pinched back somewhere else on the surface. The 20,000/40,000 counters are therefore not just growth arithmetic; they are the per-second traffic of the balanced cell, and membrane recycling — the lesson\u2019s last concept — is the law\u2019s name in the literature.',
    },

    /* ================================================================ */
    /* 6. the volume honesty                                            */
    /* ================================================================ */
    { kind: 'heading', text: 'The Volume Honesty: Why Carriers Cannot Do Bulk' },
    {
      kind: 'para',
      text: 'One question is left hanging from the opening: WHY can no channel or carrier price the lump? The answer is a volume division, and it is the lesson\u2019s priced aside. The vesicle\u2019s cargo space and the LDL parcel\u2019s cargo space are both spheres, so the comparison reduces to cubing a ratio of diameters.',
    },
    {
      kind: 'derivation',
      title: 'The volume honesty: one vesicle against one LDL parcel',
      statement: 'A 50 nm-radius vesicle encloses $(4/3)\\pi r^3$ of cargo space; the LDL parcel is ~22 nm across (r = 11 nm). How many LDL volumes fit inside one vesicle?',
      steps: [
        {
          label: 'The vesicle volume',
          formula: 'V_v = \\tfrac{4}{3}\\pi \\times 50^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3',
          explanation: 'Cubing the radius multiplies by 125,000: one vesicle holds 5.24 \u00d7 10\u2075 nm\u00b3 of cargo space.',
        },
        {
          label: 'The parcel volume',
          formula: 'V_{LDL} = \\tfrac{4}{3}\\pi \\times 11^3 \\approx 5.58 \\times 10^3\\ \\text{nm}^3',
          explanation: 'The 22 nm LDL parcel holds 5.58 \u00d7 10\u00b3 nm\u00b3.',
        },
        {
          label: 'The swallow ratio',
          formula: '\\frac{V_v}{V_{LDL}} = \\frac{5.24 \\times 10^5}{5.58 \\times 10^3} \\approx 93.9',
          explanation: 'One vesicle\u2019s sip swallows the volume of about 94 LDL parcels \u2014 the honest arithmetic behind the phrase \u201cbulk transport\u201d.',
        },
        {
          label: 'The cube-law check',
          formula: '\\left(\\frac{100}{22}\\right)^3 \\approx 4.545^3 \\approx 93.9',
          explanation: 'Volumes scale as the cube of the diameter, so (100/22)\u00b3 confirms the same ninety-four \u2014 two routes, one verdict.',
        },
        {
          label: 'The cell-scale honesty',
          formula: '\\left(\\frac{10^4}{50}\\right)^3 = 200^3 = 8 \\times 10^6',
          explanation: 'The 10 \u03bcm cell could swallow eight million vesicle-volumes whole \u2014 a scale of freight no molecule-by-molecule carrier can ever price.',
        },
      ],
      result: '$V_v = 5.24 \\times 10^5\\ \\text{nm}^3$, $V_{LDL} = 5.58 \\times 10^3\\ \\text{nm}^3$, ratio $\\approx 94$ \u2014 one vesicle swallows ~94 LDL volumes; the cell encloses $8 \\times 10^6$ vesicle-volumes.',
    },
    {
      kind: 'example',
      title: 'The volume comparison — how many LDL parcels fit in one vesicle',
      steps: [
        'Sol. Two spheres, one division \u2014 then the verdict for bulk transport.',
        'Take the vesicle: $V_v = (4/3)\\pi \\times 50^3 = 523{,}598.78\\ \\text{nm}^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3$.',
        'Take the parcel: $V_{LDL} = (4/3)\\pi \\times 11^3 = 5{,}575.28\\ \\text{nm}^3 \\approx 5.58 \\times 10^3\\ \\text{nm}^3$.',
        'Now the ratio: $523{,}598.78 / 5{,}575.28 = 93.9$ \u2014 about 94 LDL volumes inside one vesicle.',
        'Check by the cube law: diameters 100 nm against 22 nm give $(100/22)^3 \\approx 93.9$ \u2014 the same ninety-four.',
        'Hence the vesicle swallows ~94 LDL volumes (5.24 \u00d7 10\u2075 against 5.58 \u00d7 10\u00b3 nm\u00b3) \u2014 the lump moves by vesicle, never by carrier.',
      ],
      answer: 'V_vesicle = 5.24 \u00d7 10\u2075 nm\u00b3; V_LDL = 5.58 \u00d7 10\u00b3 nm\u00b3; ratio 93.9 \u2014 ~94 LDL volumes per vesicle',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Carriers price molecules; vesicles swallow lumps',
      text: 'Put the three lessons\u2019 rates in one line. A fast carrier turns over perhaps 10\u2074 molecules per second, one molecule per turn. A vesicle fuses in milliseconds and delivers ~94 LDL volumes \u2014 or a bacterium, or a droplet \u2014 in ONE event. And at the cell scale the vesicle itself is dwarfed: the 10 \u03bcm cell encloses 8 \u00d7 10\u2076 vesicle-volumes. The honest conclusion is not that vesicles are merely faster; it is that they operate in a different SIZE CLASS entirely. Channels and carriers price the molecule; bulk transport prices the lump.',
    },

    /* ================================================================ */
    /* 7. the chapter synthesis                                         */
    /* ================================================================ */
    { kind: 'heading', text: 'The Chapter\u2019s Synthesis: Four Lessons, One Membrane' },
    {
      kind: 'para',
      text: 'Chapter 3 is now complete, and Figure 4 gathers all four lessons onto the one membrane they share. Lesson 3.1 built the barrier — the bilayer sea itself, 7–10 nm of fluid mosaic. Lesson 3.2 filled it with the free movement: channels, aquaporins, GLUT carriers — the swimmers that ride gradients for nothing. Lesson 3.3 added the paid movement: the pumps that spend ATP to build gradients and the cotransporters that spend those gradients. And lesson 3.4 moved the lump: the clathrin pit budding inward and the secretory vesicle fusing outward — the freight lane that carries what no gate can price. Every arrow in the panorama is a mechanism you have now walked, labelled with its lesson number.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 — the chapter panorama: one bilayer carrying every mechanism of chapter 3, each labelled with its lesson number — the bilayer barrier itself (3.1); the channel, aquaporin and GLUT of the free movement (3.2); the ATP-spending pump of the paid movement (3.3); and the two bulk lanes, the clathrin pit budding IN and the secretory vesicle fusing OUT (3.4) — with the verdict that channels and carriers price molecules while vesicles move the lump.',
      svg: cell3DFig4({ aria: 'The chapter panorama: one bilayer carrying the barrier itself labelled 3.1, a channel and aquaporin and GLUT labelled 3.2 for free movement, the ATP spending pump labelled 3.3 for paid movement, and two bulk lanes labelled 3.4, the clathrin pit budding inward and the secretory vesicle fusing outward, with the verdict that channels and carriers price molecules while vesicles move the lump.' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One membrane, four economies',
      text: 'The panorama teaches the chapter\u2019s deepest habit of mind: the SAME bilayer plays every role. It is the barrier (3.1), the selective gate (3.2), the battery the pumps charge (3.3), and the freight container itself (3.4). Bulk transport closes the chapter because it is the one mechanism that consumes the membrane as its instrument — and the area ledger is the bookkeeping that keeps the instrument whole: what exocytosis adds, endocytosis retrieves, and the surface stays constant.',
    },

    /* ================================================================ */
    /* 8. the pinned register + exam corner                             */
    /* ================================================================ */
    {
      kind: 'table',
      caption: 'The lesson\u2019s pinned numbers — every value engine-verified in v-cell304.ts; learn the table as the examination\u2019s one-page register.',
      head: ['The census', 'The value', 'The claim it carries'],
      rows: [
        ['Vesicle wall (r = 50 nm)', '4\u03c0r\u00b2 = 31,416 nm\u00b2', 'the patch one fusion adds or retrieves'],
        ['Cell surface (r = 10\u2074 nm)', '1.257 \u00d7 10\u2079 nm\u00b2', 'the book the ledger keeps'],
        ['Doubling counter', '~40,000 vesicles', 'fusions to DOUBLE the surface'],
        ['Adding counter', '~20,000 vesicles', 'fusions to ADD one full surface\u2019s worth'],
        ['Vesicle volume', '5.24 \u00d7 10\u2075 nm\u00b3', 'the cargo space of one 50 nm vesicle'],
        ['LDL volume (22 nm across)', '5.58 \u00d7 10\u00b3 nm\u00b3', 'the parcel\u2019s cargo space'],
        ['The swallow ratio', '~94', 'LDL volumes inside one vesicle'],
        ['Untreated FH audit', '700/120 = 5.83', 'about 6x normal LDL'],
        ['Coated-vesicle cage', '50\u2013100 nm, 75 the instance', 'the clathrin cage band'],
        ['Synaptic vesicle fill', '5,000\u201310,000, mid 7,500', 'transmitter molecules per ~50 nm vesicle'],
      ],
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner — where this lesson is asked',
      text: 'NEET Unit III: endocytosis and exocytosis are direct NCERT lines — \u201cAmoeba obtains its food by phagocytosis\u201d is a quotable definition, and the three-way phagocytosis/pinocytosis/receptor-mediated split plus the two secretion registers are one-mark taps. IB and A-Level biology ask the LDL cycle as an annotated-diagram question: pit, cage, uncoating, lysosome, recycling \u2014 five stations, five marks. AP Biology prices the specificity economy: why receptor-mediated uptake concentrates cargo. MCAT passages love the cholesterol story end to end \u2014 the 22 nm parcel, the defective receptor, the ~6x untreated LDL level \u2014 and expect the balance law\u2019s counter-logic (delivery minus retrieval) to be applied to unfamiliar vesicle sizes.',
    },

    /* ================================================================ */
    /* 9. quiz                                                          */
    /* ================================================================ */
    { kind: 'heading', text: 'Check Yourself' },
    {
      kind: 'quiz',
      title: 'Endocytosis and Exocytosis \u2014 five quick checks',
      items: [
        {
          q: 'Amoeba surrounds a food particle with pseudopodia, encloses it in a vacuole, and the vacuole later meets a lysosome. The process is:',
          options: [
            'phagocytosis \u2014 the cell EATS: pseudopodia wrap the solid particle into a food vacuole that fuses with a lysosome',
            'pinocytosis \u2014 the cell DRINKS: droplets of extracellular fluid are sipped into small unspecific vesicles',
            'receptor-mediated endocytosis \u2014 receptors in clathrin-coated pits dock one specific cargo',
            'exocytosis \u2014 a secretory vesicle fuses with the plasma membrane and spills its cargo',
            'osmosis \u2014 water crosses the membrane down its water potential',
          ],
          answer: 0,
          explain: 'Pseudopodia wrapping a SOLID particle into a food vacuole that meets a lysosome is the definition of phagocytosis \u2014 the first option. Option B is pinocytosis, the drinking of fluid droplets, not the engulfing of solids. Option C requires specific receptors docking a parcel; the Amoeba\u2019s meal is not receptor-docked. Option D ships cargo OUT. Option E is water movement, a 3.2 mechanism with no vesicle at all.',
        },
        {
          q: 'The clathrin triskelion \u2014 the building block that cages a coated pit \u2014 is built from:',
          options: [
            'a single heavy chain with no light partner',
            'three heavy chains plus three light chains \u2014 a six-chain pinwheel',
            'two heavy chains plus two light chains',
            'nine heavy chains, one per cage vertex',
            'protein-free lipid scaffolds assembled by the bilayer alone',
          ],
          answer: 1,
          explain: 'One triskelion = three heavy chains + three light chains, a six-chain pinwheel \u2014 the second option. Option A drops the light chains. Option C halves both counts. Option D confuses the triskelion with the many-vertex cage it helps build. Option E denies the protein coat entirely \u2014 clathrin IS the coat, which is what the name clathrin-coated prices.',
        },
        {
          q: 'After an LDL-coated vesicle sheds its clathrin coat, where does the cargo go next?',
          options: [
            'the nucleus, where LDL switches the cholesterol genes on directly',
            'the Golgi, which repackages LDL for a second export round',
            'the lysosome, whose acid hydrolases release the cholesterol while the receptor returns to the surface',
            'the mitochondrion, which oxidises LDL whole for ATP',
            'back out through a channel, LDL crossing the bilayer molecule by molecule',
          ],
          answer: 2,
          explain: 'Uncoating hands the vesicle to the endosome\u2013lysosome line: the pH 4.5\u20135.0 acid bath releases the cholesterol, and the receptor RECYCLES to the surface \u2014 the third option. Option A invents nuclear import of LDL. Option B sends the cargo to the wrong address and re-exports it. Option C burns what the cell imports in order to store. Option D is impossible: a 22 nm particle cannot pass a channel \u2014 that is what vesicles are for.',
        },
        {
          q: 'A 50 nm-radius vesicle carries 31,416 nm\u00b2 of membrane; a 10 \u03bcm-radius cell (r = 10\u2074 nm) carries 1.257 \u00d7 10\u2079 nm\u00b2. How many such vesicles ADD one full surface by exocytosis?',
          options: [
            'about 2,000',
            'about 4,000',
            'about 10,000',
            'about 40,000 \u2014 the doubling count itself',
            'about 20,000 \u2014 half the 40,000 doubling count',
          ],
          answer: 4,
          explain: 'The ledger: 1.257 \u00d7 10\u2079 / 31,416 = 40,000, so 40,000 vesicles DOUBLE the surface and HALF of that \u2014 about 20,000 \u2014 is the ADD counter: the fifth option. Option D quotes the doubling counter, not the adding counter. Options A\u2013C undercount by factors of five to twenty \u2014 the square law (areas go as r\u00b2, and 200\u00b2 = 40,000) sets the arithmetic, not intuition.',
        },
        {
          q: 'In untreated familial hypercholesterolemia the LDL receptor is defective. Blood LDL runs roughly:',
          options: [
            'unchanged \u2014 cholesterol enters cells by diffusion, no receptor needed',
            'about six times normal \u2014 near 700 mg/dL against the normal near 120',
            'about half normal \u2014 the cell compensates by making more receptors',
            'zero \u2014 without the receptor the liver cannot make LDL at all',
            'about ten times normal \u2014 near 1,200 mg/dL against 120',
          ],
          answer: 1,
          explain: 'With the receptor defective the 22 nm parcel cannot dock: receptor-mediated uptake stalls and blood LDL climbs to about six times normal \u2014 near 700 mg/dL against the normal near 120, since 700/120 = 5.83: the second option. Option A denies the receptor\u2019s job. Option C inverts the defect \u2014 the liver makes LDL fine; it simply cannot RETRIEVE it. Options D and E misprice the arithmetic: LDL is still made, and 1,200 would be tenfold, not the measured untreated level.',
        },
      ],
    },

    /* ================================================================ */
    /* 10. exercises — 15 questions, L1..L6 = 2/3/3/3/2/2               */
    /* ================================================================ */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'Endocytosis and Exocytosis \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The taxonomy match. Name the three endocytoses, pair each with its craft (the wrap, the sip, the parcel service), and state the two registers of exocytosis.',
              solution: [
                'Sol. Walk Figure 1\u2019s three panels in order, then cross to the shipping side.',
                'Take the wrap: PHAGOCYTOSIS is cell eating \u2014 pseudopodia wrap a solid particle into a food vacuole that meets a lysosome; the Amoeba\u2019s craft and the macrophage\u2019s immune craft.',
                'Now the sip: PINOCYTOSIS is cell drinking \u2014 small droplets of extracellular fluid, with their solutes, cupped into tiny pinosomes; the small unspecific sip.',
                'Now the parcel: RECEPTOR-MEDIATED endocytosis docks a specific ligand on its receptor in a clathrin-coated pit and buds a coated vesicle carrying only the signed-for cargo.',
                'And the shipping side: exocytosis runs in two registers \u2014 REGULATED secretion (insulin on demand) and CONSTITUTIVE secretion (the membrane\u2019s constant renewal).',
                'Hence phagocytosis = eating (the wrap), pinocytosis = drinking (the sip), receptor-mediated = the parcel service; exocytosis = regulated + constitutive.',
              ],
              answer: 'phagocytosis = eating (the wrap); pinocytosis = drinking (the sip); receptor-mediated endocytosis = the parcel service; exocytosis = regulated + constitutive',
            },
            {
              q: 'The vesicle\u2019s skin. A transport vesicle is a sphere of radius 50 nm. Compute the membrane its wall carries (A = 4\u03c0r\u00b2) and state the result to two significant figures.',
              solution: [
                'Sol. One formula, one substitution, one rounding.',
                'Take the formula: the skin of a sphere is $A = 4\\pi r^2$, with $r = 50$ nm.',
                'Now substitute: $A = 4\\pi \\times 50^2 = 4\\pi \\times 2{,}500 = 10{,}000\\pi$.',
                'So the value: $10{,}000\\pi = 31{,}415.93\\ \\text{nm}^2 \\approx 31{,}416\\ \\text{nm}^2$ \u2014 about $3.14 \\times 10^4\\ \\text{nm}^2$ at two significant figures.',
                'Read it: this patch is the unit of the area ledger \u2014 every exocytosis ADDS one such patch, every endocytosis RETRIEVES one.',
                'Hence a 50 nm-radius vesicle carries 31,416 nm\u00b2 (about 3.14 \u00d7 10\u2074 nm\u00b2) of membrane.',
              ],
              answer: '31,416 nm\u00b2 (about 3.14 \u00d7 10\u2074 nm\u00b2 of membrane per 50 nm vesicle)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The cell\u2019s surface. An epithelial cell is modelled as a sphere of radius 10 \u03bcm = 10\u2074 nm. Compute its surface area in nm\u00b2 and in scientific form.',
              solution: [
                'Sol. The same sphere formula at a thousand times the radius.',
                'Take the formula: $A = 4\\pi r^2$, with $r = 10^4$ nm.',
                'Now substitute: $A = 4\\pi \\times (10^4)^2 = 4\\pi \\times 10^8$.',
                'So the value: $4\\pi \\times 10^8 = 1.2566 \\times 10^9\\ \\text{nm}^2 \\approx 1.257 \\times 10^9\\ \\text{nm}^2$.',
                'Check the scale: a thousandfold radius gives a millionfold (10\u2076) area \u2014 the square law of 3.1\u2019s geometry.',
                'Hence the 10 \u03bcm cell carries 1.257 \u00d7 10\u2079 nm\u00b2 of surface.',
              ],
              answer: '1.257 \u00d7 10\u2079 nm\u00b2 (1.2566 \u00d7 10\u2079 nm\u00b2 exactly, to four decimals)',
            },
            {
              q: 'The doubling counter. Using the vesicle patch (31,416 nm\u00b2) and the cell surface (1.257 \u00d7 10\u2079 nm\u00b2), compute how many 50 nm vesicles must fuse with the plasma membrane to DOUBLE the cell\u2019s surface.',
              solution: [
                'Sol. One division \u2014 then the verdict.',
                'Now the ratio: $1.257 \\times 10^9 / 31{,}416 = 40{,}000$ (the exact value 1.2566 \u00d7 10\u2079 / 31,415.93 = 40,000.0).',
                'So 40,000 vesicle patches equal ONE complete cell surface \u2014 supplying one extra full surface takes the surface from 1\u00d7 to 2\u00d7.',
                'Check the square law: $(10^4/50)^2 = 200^2 = 40{,}000$ \u2014 the same count from the radii alone.',
                'Hence about 40,000 vesicles DOUBLE the cell\u2019s surface.',
              ],
              figures: [
                {
                  caption: 'The area ledger counters as bars: the cell surface (1.257 \u00d7 10\u2079 nm\u00b2 = one full surface), the 20,000-vesicle ADD row, the 40,000-vesicle DOUBLE row, and the one-vesicle sliver \u2014 31,416 nm\u00b2 = 1/40,000 of the surface (2 px drawn).',
                  svg: cell3DS1({ aria: 'Three bars for the area ledger: the full cell surface bar at 1.257 times 10 to the 9 square nanometres, the 20,000 vesicle row labelled one full surface, the 40,000 vesicle row labelled double the surface, and a 2 pixel sliver labelled one vesicle at 31,416 square nanometres, one forty thousandth of the surface.' }),
                },
              ],
              answer: 'about 40,000 vesicles \u2014 one full extra surface\u2019s worth, which doubles the surface',
            },
            {
              q: 'The adding counter. From the same ledger, state how many 50 nm vesicles the pinned register quotes to ADD one full surface\u2019s worth, and what the balance law requires of retrieval.',
              solution: [
                'Sol. Halve the doubling counter, then close the ledger.',
                'Now the half-count: $40{,}000 / 2 = 20{,}000$ \u2014 the pinned ADD counter of the area ledger.',
                'So 20,000 vesicles ADD one full surface\u2019s worth in the balanced register, where every delivery is answered by a retrieval.',
                'Read the balance law: exocytosis ADDS 31,416 nm\u00b2 per event and endocytosis RETRIEVES it \u2014 the surface stays constant because retrieval matches delivery.',
                'Hence 20,000 vesicles add one full surface\u2019s worth, and the same traffic retrieved keeps the surface constant.',
              ],
              answer: '20,000 vesicles ADD one full surface\u2019s worth; retrieval must match delivery for the surface to stay constant',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The vesicle\u2019s cargo space. Compute the volume a 50 nm-radius vesicle encloses (V = (4/3)\u03c0r\u00b3), in nm\u00b3 and in scientific form.',
              solution: [
                'Sol. One formula, one cubing, one rounding.',
                'Take the formula: $V = (4/3)\\pi r^3$, with $r = 50$ nm.',
                'Now the cube: $50^3 = 125{,}000$, so $V = (4/3)\\pi \\times 125{,}000$.',
                'So the value: $V = 523{,}598.78\\ \\text{nm}^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3$.',
                'Read it: this is the cargo space that makes bulk transport possible \u2014 the swallow ratio\u2019s numerator.',
                'Hence the vesicle encloses 5.24 \u00d7 10\u2075 nm\u00b3 (523,598.78 nm\u00b3 exactly to two decimals).',
              ],
              answer: '5.24 \u00d7 10\u2075 nm\u00b3 (523,598.78 nm\u00b3)',
            },
            {
              q: 'The swallow ratio. The LDL particle is ~22 nm across (r = 11 nm). Compute its volume, then how many LDL volumes fit inside one 50 nm-radius vesicle.',
              solution: [
                'Sol. Two spheres, one division \u2014 the volume honesty\u2019s whole arithmetic.',
                'Now the parcel: $V_{LDL} = (4/3)\\pi \\times 11^3 = (4/3)\\pi \\times 1{,}331 = 5{,}575.28\\ \\text{nm}^3 \\approx 5.58 \\times 10^3\\ \\text{nm}^3$.',
                'And the vesicle: $V_v = 523{,}598.78\\ \\text{nm}^3 \\approx 5.24 \\times 10^5\\ \\text{nm}^3$ (the L3 computation above).',
                'So the ratio: $523{,}598.78 / 5{,}575.28 = 93.9$ \u2014 about 94 LDL volumes per vesicle.',
                'Check the cube law: $(100/22)^3 \\approx 93.9$ \u2014 the same ninety-four from the diameters.',
                'Hence the LDL holds 5.58 \u00d7 10\u00b3 nm\u00b3 and the vesicle swallows ~94 LDL volumes.',
              ],
              figures: [
                {
                  caption: 'The volume comparison bars: the vesicle\u2019s 5.24 \u00d7 10\u2075 nm\u00b3 as the full bar, the LDL\u2019s 5.58 \u00d7 10\u00b3 nm\u00b3 as a 7 px sliver (truly 1/94), and the verdict \u2014 one vesicle swallows ~94 LDL volumes.',
                  svg: cell3DS3({ aria: 'Two bars for the volume comparison: the 50 nm vesicle volume 5.24 times 10 to the 5 cubic nanometres as the full green bar, the 22 nm LDL volume 5.58 times 10 to the 3 cubic nanometres as a thin orange sliver drawn 7 pixels, and a verdict band reading one vesicle swallows about 94 LDL volumes.' }),
                },
              ],
              answer: 'V_LDL = 5.58 \u00d7 10\u00b3 nm\u00b3; the vesicle swallows ~94 LDL volumes',
            },
            {
              q: 'The coated-vesicle audit. The clathrin cage band is 50\u2013100 nm across; the lesson\u2019s instance is 75 nm. (a) Its radius. (b) The membrane area of its own wall (A = 4\u03c0r\u00b2) to the nearest whole nm\u00b2. (c) The chain census of one triskelion.',
              solution: [
                'Sol. Halve the diameter, square it, and count the pinwheel.',
                'Now (a): the 75 nm cage has radius $r = 75/2 = 37.5$ nm.',
                'So (b): $A = 4\\pi \\times 37.5^2 = 4\\pi \\times 1{,}406.25 = 17{,}671.46 \\approx 17{,}671\\ \\text{nm}^2$ of membrane per coated vesicle.',
                'And (c): one clathrin triskelion carries 3 heavy + 3 light = 6 chains \u2014 the six-chain pinwheel that interlocks into the cage.',
                'Compare: the cage wall (17,671 nm\u00b2) is about half the workhorse vesicle\u2019s 31,416 nm\u00b2 patch \u2014 coating costs membrane too.',
                'Hence (a) 37.5 nm; (b) about 17,671 nm\u00b2; (c) 6 chains \u2014 3 heavy + 3 light.',
              ],
              answer: '(a) 37.5 nm; (b) 17,671 nm\u00b2 (17,671.46 exactly); (c) 6 chains \u2014 3 heavy + 3 light',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The FH audit. Untreated familial hypercholesterolemia runs LDL near 700 mg/dL; normal runs near 120. Compute the ratio, frame it as the examinations do, and name the defective molecule and the Nobel year.',
              solution: [
                'Sol. One division, one honest framing, one attribution.',
                'Now the ratio: $700 / 120 = 5.8333 \\approx 5.83$ at two decimals.',
                'So the framing: the measured 5.83 is quoted as ABOUT SIX TIMES normal \u2014 the honest prose form, never an exact six.',
                'And the cause: the DEFECT is the LDL receptor \u2014 the parcel is normal, the door is broken \u2014 discovered by Brown & Goldstein, the 1985 Nobel.',
                'Hence 5.83 (about 6x normal); the LDL receptor is defective; Brown & Goldstein, Nobel 1985.',
              ],
              answer: '5.83 (about 6x normal); the LDL receptor is defective; Brown & Goldstein, the 1985 Nobel',
            },
            {
              q: 'The LDL cycle in order. Put the five stations of the LDL receptor cycle in order and name the molecular actor at each stop.',
              solution: [
                'Sol. Walk Figure 2\u2019s loop clockwise, one stop per line.',
                'Stop 1: the COATED PIT \u2014 LDL receptors wait clustered in a pit whose cytoplasmic face is painted with clathrin; the 22 nm parcel docks.',
                'Stop 2: the COATED BUD \u2014 the pit deepens and buds inward; triskelions (3 heavy + 3 light each) cage the forming vesicle (50\u2013100 nm band).',
                'Stop 3: UNCOATING \u2014 the clathrin cage is stripped; the naked vesicle carries the cargo inward.',
                'Stop 4: the LYSOSOME RENDEZVOUS \u2014 the pH 4.5\u20135.0 acid bath\u2019s hydrolases free the cholesterol from the parcel.',
                'Stop 5: RECEPTOR RECYCLING \u2014 the receptor returns to the plasma membrane for the next parcel; one receptor, many parcels.',
                'Hence coated pit \u2192 coated bud (triskelion cage) \u2192 uncoating \u2192 lysosome rendezvous \u2192 receptor recycling.',
              ],
              figures: [
                {
                  caption: 'The LDL cycle as a five-stop strip: pit (receptors wait), bud (cage 50\u2013100 nm), uncoat (coat sheds), lysosome (cholesterol freed), return (receptor reused) \u2014 with the recycling arrow closing the loop.',
                  svg: cell3DS2({ aria: 'The LDL cycle as five circles in a row labelled one pit, two bud, three uncoat, four lysosome and five return, with sub labels receptors wait, cage 50 to 100 nm, coat sheds, cholesterol freed and receptor reused, arrows between stops and a dashed recycling arrow back to the first stop.' }),
                },
              ],
              answer: 'coated pit \u2192 coated bud (triskelion cage) \u2192 uncoating \u2192 lysosome rendezvous \u2192 receptor recycling',
            },
            {
              q: 'The transmitter band. A synaptic vesicle is ~50 nm across and carries 5,000\u201310,000 transmitter molecules. Compute the honest mid of the band and explain why the band \u2014 not a single number \u2014 is the honest form.',
              solution: [
                'Sol. One midpoint, then the honesty argument.',
                'Now the mid: $(5{,}000 + 10{,}000)/2 = 7{,}500$ \u2014 the exact midpoint of the pinned band.',
                'So 7,500 molecules is the bookkeeping anchor of the register.',
                'Why the band: the fill varies vesicle to vesicle and terminal to terminal \u2014 no single measured count would be honest; the range is the claim the biology supports.',
                'Keep the cross-reference: the calcium trigger that unloads the vesicle belongs to the physiology register; here we price only the ~50 nm hull and its 5,000\u201310,000 dose.',
                'Hence the honest mid is 7,500 molecules, and the band 5,000\u201310,000 is the honest form.',
              ],
              figures: [
                {
                  caption: 'The transmitter fill band on a 0\u201312,000 axis: the 5,000\u201310,000 band shaded, the 7,500 mid ticked in red \u2014 the band, not a point.',
                  svg: cell3DS4({ aria: 'A number axis from 0 to 12,000 with the 5,000 to 10,000 transmitter band shaded, a red tick at 7,500 labelled the honest mid, and a note that the fill varies vesicle to vesicle so the band rather than a point is honest.' }),
                },
              ],
              answer: '7,500 molecules \u2014 the exact mid of the honest 5,000\u201310,000 band',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'The balance-law essay. State the membrane-area balance law and defend it with the ledger numbers (31,416 nm\u00b2 per vesicle; 1.257 \u00d7 10\u2079 nm\u00b2 per cell; the 40,000/20,000 counters). What would break if retrieval failed for a day?',
              solution: [
                'Sol. State the law, price both streams, then run the failure thought-experiment.',
                'The law: exocytosis ADDS membrane and endocytosis RETRIEVES it; the surface stays constant because retrieval matches delivery.',
                'Price the unit: each event moves 31,416 nm\u00b2 \u2014 the 50 nm vesicle\u2019s patch.',
                'Price the book: the 10 \u03bcm cell carries 1.257 \u00d7 10\u2079 nm\u00b2, so 40,000 deliveries DOUBLE the surface and 20,000 are the ADD counter of the balanced register.',
                'Run the failure: a day of unretrieved shipping would march the surface toward doubling \u2014 a cell forty thousand fusions fatter, unable to hold its shape or its traffic; living cells avoid this because the two streams run as a pair.',
                'Hence the balance law \u2014 delivery equals retrieval \u2014 is what keeps the surface constant; failed retrieval means unbounded growth.',
              ],
              answer: 'the surface stays constant because retrieval matches delivery \u2014 40,000 deliveries double the surface, 20,000 is the ADD counter; failed retrieval means unbounded growth',
            },
            {
              q: 'The LDL story in five sentences. Retell the parcel\u2019s journey \u2014 the parcel, the pit, the cage, the rendezvous, the return \u2014 and close with the medical consequence and the Nobel year.',
              solution: [
                'Sol. One sentence per station, then the consequence.',
                'The parcel: cholesterol rides a 22 nm LDL sphere whose surface protein is the address label.',
                'The pit: the parcel docks on LDL receptors clustered in a clathrin-coated pit.',
                'The cage: triskelions \u2014 3 heavy + 3 light chains each \u2014 cage the budding vesicle (50\u2013100 nm band, 75 the instance).',
                'The rendezvous: after uncoating, the lysosome\u2019s acid hydrolases free the cholesterol; the RETURN: the receptor recycles to the surface.',
                'The consequence: with the receptor defective (familial hypercholesterolemia), LDL runs 700 against 120 mg/dL \u2014 5.83, about 6x; Brown & Goldstein, the 1985 Nobel.',
                'Hence the five-station cycle plus the 6x consequence \u2014 the lesson\u2019s spine in one chain.',
              ],
              answer: 'the 22 nm parcel rides the coated pit, the triskelion cage, uncoating, the lysosome rendezvous and the recycled receptor; defective receptor \u2192 LDL 5.83, about 6x; Nobel 1985',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'The ten-percent design. A membrane engineer wants to add exactly 10% of the cell\u2019s surface by exocytosis, then restore the original area by retrieval. Using the ledger (31,416 nm\u00b2 per vesicle; 1.257 \u00d7 10\u2079 nm\u00b2 per cell), compute both vesicle counts and state the balance condition.',
              solution: [
                'Sol. Ten percent of the book, divided by the patch \u2014 then the restoration.',
                'Now the target: $0.10 \\times 1.257 \\times 10^9 = 1.2566 \\times 10^8\\ \\text{nm}^2$ of new membrane.',
                'So the delivery count: $1.2566 \\times 10^8 / 31{,}416 = 4{,}000$ vesicles \u2014 exactly one tenth of the 40,000 doubling counter.',
                'And the restoration: retrieving 4,000 vesicles\u2019 worth removes the same $1.2566 \\times 10^8\\ \\text{nm}^2$, returning the surface to its original area.',
                'State the balance condition: surface area constant \u21d4 delivery = retrieval, vesicle for vesicle.',
                'Hence 4,000 vesicles to add 10% and 4,000 retrieved to restore \u2014 delivery equals retrieval is the balance condition.',
              ],
              answer: '4,000 vesicles to add 10% of the surface; 4,000 retrieved to restore it \u2014 the balance condition is delivery = retrieval',
            },
            {
              q: 'The volume-honour essay. Why can no carrier protein price the lump? Answer with the volume ledger (5.24 \u00d7 10\u2075 against 5.58 \u00d7 10\u00b3 nm\u00b3; the ~94), the 8 \u00d7 10\u2076 cell-scale honesty, and name the endocytosis class that keeps specificity anyway.',
              solution: [
                'Sol. Price the size classes, then restore the specificity economy.',
                'Take the carrier: it binds ONE molecule per turn \u2014 even at 10\u2074 turns per second it prices molecules, never lumps.',
                'Take the vesicle: one fusion delivers $5.24 \\times 10^5\\ \\text{nm}^3$ against the LDL parcel\u2019s $5.58 \\times 10^3\\ \\text{nm}^3$ \u2014 the swallow ratio 93.9, about 94 volumes in ONE event.',
                'Scale to the cell: the 10 \u03bcm cell encloses $(10^4/50)^3 = 8 \\times 10^6$ vesicle-volumes \u2014 bulk freight at a scale no carrier can touch.',
                'Restore the economy: specificity is not lost \u2014 RECEPTOR-MEDIATED endocytosis signs for each parcel at the coated pit, so bulk uptake keeps a specific address.',
                'Hence carriers price molecules while vesicles swallow lumps (~94 LDL volumes; 8 \u00d7 10\u2076 vesicle-volumes of cell), and receptor-mediated endocytosis keeps the specificity.',
              ],
              answer: 'carriers price molecules; vesicles swallow lumps \u2014 ~94 LDL volumes per vesicle, 8 \u00d7 10\u2076 vesicle-volumes of cell; receptor-mediated endocytosis keeps the specificity',
            },
          ],
        },
      ],
    },
  ],
}
