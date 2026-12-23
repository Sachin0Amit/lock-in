import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 6.4 · The Circle and the Stroke Register Priced Straight — seat D
   Vivid palette + svg helpers, all prefixed a64 (collision-safe).
   The circle of Willis as the collateral ring (9 named vessels),
   the stroke register as its failure map (ACA / MCA / PCA priced
   by the homunculus), the Wallenberg receipt, and the ventricles
   and CSF as the plumbing that can drown it (hydrocephalus).
   ================================================================ */

const a64PAL = {
  structure: '#16a34a',
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  conn: '#d97706',
  accent: '#ea580c',
  warn: '#dc2626',
  tintA: '#fef3c7',
  tintB: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const a64FONT = 'system-ui, sans-serif'

function a64Svg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${a64FONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${a64PAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function a64Txt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean } | number,
  posFill?: string,
  posAnchor?: 'start' | 'middle' | 'end',
  posBold?: boolean | string,
): string {
  const opts = typeof o === 'number'
    ? { size: o, fill: posFill, anchor: posAnchor, bold: posBold === true || posBold === '700' }
    : (o ?? {})
  const size = opts.size ?? 13
  const fill = opts.fill ?? a64PAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function a64Line(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function a64Dot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function a64Arrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 2
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const hx = x2 - ux * 8
  const hy = y2 - uy * 8
  const px = -uy * 3.6
  const py = ux * 3.6
  return (
    `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    `<polygon points="${x2},${y2} ${(hx + px).toFixed(1)},${(hy + py).toFixed(1)} ${(hx - px).toFixed(1)},${(hy - py).toFixed(1)}" fill="${stroke}"/>`
  )
}

function a64Rrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function a64Label(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    a64Rrect(x, y - 15, wBox, 22, 11, a64PAL.tintB, color, 1.4) +
    a64Txt(x + wBox / 2, y, s, { size: 11.5, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function a64Fig1(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the circle of Willis to scheme: 9 named vessels and the 3 territory fans', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<path d="M 245,242 Q 270,158 340,152" fill="none" stroke="${a64PAL.structure}" stroke-width="2.4"/>`)
  p.push(`<path d="M 455,242 Q 430,158 360,152" fill="none" stroke="${a64PAL.structure}" stroke-width="2.4"/>`)
  p.push(a64Line(340, 152, 360, 152, a64PAL.accent, 3))
  p.push(a64Dot(245, 242, 7, a64PAL.tintA, a64PAL.conn))
  p.push(a64Dot(455, 242, 7, a64PAL.tintA, a64PAL.conn))
  p.push(a64Line(245, 242, 212, 308, a64PAL.conn, 2.4))
  p.push(a64Line(455, 242, 488, 308, a64PAL.conn, 2.4))
  p.push(`<path d="M 350,392 Q 260,378 212,308" fill="none" stroke="${a64PAL.teal}" stroke-width="2.4"/>`)
  p.push(`<path d="M 350,392 Q 440,378 488,308" fill="none" stroke="${a64PAL.teal}" stroke-width="2.4"/>`)
  p.push(a64Line(350, 478, 350, 392, a64PAL.tealInk, 2.6))
  p.push(a64Line(252, 514, 340, 478, a64PAL.tealInk, 2.2))
  p.push(a64Line(448, 514, 360, 478, a64PAL.tealInk, 2.2))
  p.push(a64Line(150, 544, 252, 514, a64PAL.conn, 2))
  p.push(a64Line(550, 544, 448, 514, a64PAL.conn, 2))
  p.push(a64Dot(350, 152, 5, a64PAL.accent))
  p.push(a64Dot(350, 392, 5, a64PAL.tealInk))
  p.push(a64Dot(212, 308, 5, a64PAL.teal))
  p.push(a64Dot(488, 308, 5, a64PAL.teal))
  p.push(a64Txt(350, 138, 'ACOMM', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(262, 186, 'ACA · A1', { size: 11, fill: a64PAL.structure, anchor: 'end', bold: true }))
  p.push(a64Txt(438, 186, 'ACA · A1', { size: 11, fill: a64PAL.structure, anchor: 'start', bold: true }))
  p.push(a64Txt(238, 224, 'ICA · terminus', { size: 11, fill: a64PAL.ink, anchor: 'end', bold: true }))
  p.push(a64Txt(462, 224, 'ICA · terminus', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(204, 278, 'PCOMM', { size: 11, fill: a64PAL.conn, anchor: 'end', bold: true }))
  p.push(a64Txt(496, 278, 'PCOMM', { size: 11, fill: a64PAL.conn, anchor: 'start', bold: true }))
  p.push(a64Txt(196, 332, 'PCA · P1', { size: 11, fill: a64PAL.teal, anchor: 'end', bold: true }))
  p.push(a64Txt(466, 351, 'PCA · P1', { size: 11, fill: a64PAL.teal, anchor: 'start', bold: true }))
  p.push(a64Txt(358, 438, 'basilar', { size: 11, fill: a64PAL.tealInk, anchor: 'start', bold: true }))
  p.push(a64Txt(350, 504, 'vertebral × 2', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(143, 548, 'subclavian', { size: 10, fill: a64PAL.conn, anchor: 'end' }))
  p.push(a64Txt(556, 548, 'subclavian', { size: 10, fill: a64PAL.conn, anchor: 'start' }))
  p.push(a64Txt(240, 76, 'the inflow: subclavian → vertebral × 2 → basilar → the PCA pair', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(`<path d="M 560,255 L 645,108 A 170,170 0 0 1 727,226 Z" fill="${a64PAL.tintB}" stroke="${a64PAL.structure}" stroke-width="1.8"/>`)
  p.push(`<path d="M 560,255 L 727,226 A 170,170 0 0 1 669,385 Z" fill="${a64PAL.tintA}" stroke="${a64PAL.accent}" stroke-width="1.8"/>`)
  p.push(`<path d="M 560,255 L 669,385 A 170,170 0 0 1 502,415 Z" fill="${a64PAL.grid}" stroke="${a64PAL.tealInk}" stroke-width="1.8"/>`)
  p.push(a64Txt(660, 84, 'the 3 territory fans', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(658, 172, 'ACA · medial', { size: 11, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(648, 190, 'the leg strip', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(650, 300, 'MCA · lateral', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(655, 318, 'face and arm', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(594, 366, 'PCA · occipital', { size: 11, fill: a64PAL.tealInk, anchor: 'middle', bold: true }))
  p.push(a64Txt(594, 384, 'vision', { size: 9.5, fill: a64PAL.inkOnPaper, anchor: 'middle' }))
  p.push(a64Rrect(555, 468, 255, 58, 10, a64PAL.tintB, a64PAL.accent, 1.8))
  p.push(a64Txt(682, 494, '2 + 1 + 2 + 2 + 2 = 9', { size: 14, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(682, 514, 'named vessels close the ring', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Fig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the homunculus territory strip: the medial leg, the lateral face and arm', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Line(166, 80, 166, 420, a64PAL.tealInk, 1.4, '6 5'))
  p.push(a64Line(279, 80, 279, 420, a64PAL.tealInk, 1.4, '6 5'))
  p.push(a64Txt(160, 70, 'the medial surface', { size: 10, fill: a64PAL.tealInk, anchor: 'end', bold: true }))
  p.push(a64Txt(132, 94, '(the ACA side)', { size: 9, fill: a64PAL.tealInk, anchor: 'end' }))
  p.push(a64Txt(288, 70, 'the lateral convexity', { size: 10, fill: a64PAL.tealInk, anchor: 'start', bold: true }))
  p.push(a64Txt(288, 88, '(the MCA side)', { size: 9, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(170, 80, 105, 72, 4, a64PAL.tintB, a64PAL.structure, 2))
  p.push(a64Txt(222, 112, 'LEG', { size: 13, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 132, 'foot · shin · hip', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 152, 105, 60, 4, a64PAL.paper, a64PAL.mid, 1.6))
  p.push(a64Txt(222, 186, 'TRUNK', { size: 11, fill: a64PAL.mid, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 202, 'the border zone', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 212, 105, 66, 4, a64PAL.tintA, a64PAL.accent, 2))
  p.push(a64Txt(222, 240, 'ARM', { size: 13, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 258, 'shoulder · elbow · wrist', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 278, 105, 56, 4, a64PAL.tintA, a64PAL.accent, 2))
  p.push(a64Txt(222, 306, 'HAND', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 322, 'fingers · thumb', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(170, 334, 105, 86, 4, a64PAL.tintB, a64PAL.teal, 2))
  p.push(a64Txt(222, 372, 'FACE', { size: 13, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(222, 390, 'lips · tongue · jaw', { size: 9, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Line(140, 80, 140, 152, a64PAL.structure, 3))
  p.push(a64Line(140, 80, 132, 80, a64PAL.structure, 3))
  p.push(a64Line(140, 152, 132, 152, a64PAL.structure, 3))
  p.push(a64Txt(128, 120, 'ACA', { size: 13, fill: a64PAL.structure, anchor: 'end', bold: true }))
  p.push(a64Line(312, 212, 312, 420, a64PAL.accent, 3))
  p.push(a64Line(312, 212, 320, 212, a64PAL.accent, 3))
  p.push(a64Line(312, 420, 320, 420, a64PAL.accent, 3))
  p.push(a64Txt(324, 316, 'MCA', { size: 13, fill: a64PAL.accent, anchor: 'start', bold: true }))
  p.push(a64Rrect(360, 80, 440, 130, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(580, 108, 'ACA STROKE', { size: 13, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 132, 'the medial leg strip loses its artery', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(580, 154, 'contralateral lower limb weakness', { size: 11, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 176, 'leg more than arm', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(360, 240, 440, 160, 10, a64PAL.tintA, a64PAL.accent, 1.8))
  p.push(a64Txt(580, 268, 'MCA STROKE · the commonest territory', { size: 13, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 292, 'the lateral face and arm strips lose theirs', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(580, 314, 'contralateral face and arm weakness', { size: 11, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 336, 'face and arm more than leg', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(580, 360, 'aphasia if the dominant hemisphere (6.3)', { size: 10, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Rrect(170, 436, 630, 30, 8, a64PAL.tintB, a64PAL.conn, 1.6))
  p.push(a64Txt(485, 456, 'the map sorts the stem: the leg’s artery is the ACA; the face and arm’s artery is the MCA', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Fig3(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the Wallenberg receipt: the lateral medulla’s wedge and the crossed finding', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(110, 90, 250, 330, 55, a64PAL.paper, a64PAL.tealInk, 2.2))
  p.push(`<path d="M 360,110 L 296,130 L 296,380 L 360,400 Z" fill="${a64PAL.tintB}" stroke="${a64PAL.warn}" stroke-width="2" stroke-dasharray="7 4"/>`)
  p.push(a64Txt(230, 120, 'a section through the medulla', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(330, 80, 'PICA / vertebral wedge', { size: 10.5, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Dot(326, 168, 6, a64PAL.accent))
  p.push(a64Line(332, 168, 400, 160, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 158, 'the trigeminal tract', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 174, 'the face’s pain and temp,', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(406, 188, 'not yet crossed', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Dot(326, 230, 6, a64PAL.teal))
  p.push(a64Line(332, 230, 400, 226, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 224, 'the spinothalamic tract', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 240, 'the LEFT body’s pain and temp', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(406, 254, 'already crossed', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Dot(326, 292, 6, a64PAL.conn))
  p.push(a64Line(332, 292, 400, 288, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 286, 'the nucleus ambiguus', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 302, 'the larynx, pharynx', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(406, 316, 'and palate pool', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Dot(326, 346, 6, a64PAL.structure))
  p.push(a64Line(332, 346, 400, 342, a64PAL.ink, 1.4))
  p.push(a64Txt(406, 340, 'the sympathetic fibers', { size: 11, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(406, 358, 'their loss is the Horner sign', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(110, 440, 'the diagram’s right side = the patient’s right', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Txt(684, 120, 'THE CROSS RECEIPT', { size: 14, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Rrect(556, 140, 256, 110, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(684, 170, 'the RIGHT face loses pain and temp', { size: 11, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(684, 194, 'the face’s fibers have not crossed yet', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(684, 216, 'the wedge holds the trigeminal tract', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(556, 270, 256, 110, 10, a64PAL.paper, a64PAL.teal, 1.8))
  p.push(a64Txt(684, 300, 'the LEFT body loses pain and temp', { size: 11, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(684, 320, 'the body’s fibers crossed 1 to 2', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(684, 338, 'segments above entry (6.1)', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(684, 356, 'the wedge holds the crossed STT', { size: 10.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(684, 408, 'one wedge, two sides', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(410, 444, 'the 5 sign receipt', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Rrect(60, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(130, 472, 'R facial pain·temp', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(130, 490, 'not yet crossed', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(210, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(280, 472, 'L body pain·temp', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(280, 490, 'crossed above', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(360, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(430, 472, 'dysphagia · hoarseness', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(430, 490, 'the ambiguus speaks', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(510, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(580, 472, 'R Horner', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(580, 490, 'the sympathetic line', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(660, 452, 140, 50, 8, a64PAL.tintA, a64PAL.accent, 1.6))
  p.push(a64Txt(730, 472, 'vertigo · nystagmus', { size: 10, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(730, 490, 'the vestibular floor', { size: 8.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Fig4(o: { aria: string }): string {
  const W = 820
  const H = 560
  const p: string[] = []
  p.push(a64Txt(410, 26, 'the ventricular chain: made at the plexus, drained at the granulations', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(40, 58, 100, 52, 8, a64PAL.tintA, a64PAL.conn, 1.8))
  p.push(a64Txt(90, 80, 'choroid', { size: 10, fill: a64PAL.conn, anchor: 'middle', bold: true }))
  p.push(a64Txt(90, 96, 'plexus', { size: 10, fill: a64PAL.conn, anchor: 'middle', bold: true }))
  p.push(a64Arrow(140, 84, 163, 84, a64PAL.conn, 2.2))
  p.push(a64Rrect(165, 58, 100, 52, 8, a64PAL.tintB, a64PAL.teal, 1.8))
  p.push(a64Txt(215, 80, 'lateral', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(215, 96, 'ventricle', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Rrect(285, 58, 100, 52, 8, a64PAL.tintB, a64PAL.teal, 1.8))
  p.push(a64Txt(335, 80, 'lateral', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(335, 96, 'ventricle', { size: 10, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Arrow(215, 110, 210, 150, a64PAL.structure, 2))
  p.push(a64Arrow(335, 110, 340, 150, a64PAL.structure, 2))
  p.push(a64Txt(275, 134, 'foramina of Monro × 2', { size: 9, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Rrect(205, 150, 140, 44, 8, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(275, 177, '3rd ventricle', { size: 11, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Rrect(262, 202, 26, 54, 6, a64PAL.tintB, a64PAL.warn, 2.6))
  p.push(a64Txt(300, 226, 'cerebral aqueduct', { size: 11, fill: a64PAL.warn, anchor: 'start', bold: true }))
  p.push(a64Txt(300, 244, 'the narrowest link', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(205, 264, 140, 46, 8, a64PAL.tintA, a64PAL.teal, 1.8))
  p.push(a64Txt(275, 292, '4th ventricle', { size: 11, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Arrow(275, 310, 275, 342, a64PAL.tealInk, 2))
  p.push(a64Arrow(230, 310, 185, 342, a64PAL.tealInk, 2))
  p.push(a64Arrow(320, 310, 365, 342, a64PAL.tealInk, 2))
  p.push(a64Txt(281, 326, 'the midline aperture', { size: 9, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Txt(378, 326, 'the lateral apertures × 2', { size: 9, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Rrect(90, 346, 340, 54, 8, a64PAL.tintB, a64PAL.teal, 2))
  p.push(a64Txt(260, 368, 'the subarachnoid space', { size: 12, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(260, 386, 'cisterns and sulci around brain and cord', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Arrow(430, 372, 516, 300, a64PAL.accent, 2.4))
  p.push(a64Txt(470, 356, 'the arachnoid granulations', { size: 9.5, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Rrect(520, 58, 285, 160, 10, a64PAL.tintA, a64PAL.accent, 1.8))
  p.push(a64Txt(662, 86, 'THE DAY BUDGET', { size: 13, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 110, 'made by the choroid plexus', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 130, '0.35 mL each minute', { size: 10.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 150, '0.35 × 1440 = 504 ≈ 500 mL a day', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(662, 170, 'held: about 150 mL', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 190, 'renewed: 500 / 150 ≈ 3.3 a day', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(662, 208, 'made must equal drained', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(520, 240, 285, 100, 10, a64PAL.tintB, a64PAL.teal, 1.8))
  p.push(a64Txt(662, 268, 'THE DRAIN', { size: 13, fill: a64PAL.teal, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 292, 'absorbed at the arachnoid granulations', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 312, 'into the venous sinuses', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 330, 'the balance closes the day', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(520, 364, 285, 120, 10, a64PAL.paper, a64PAL.warn, 2))
  p.push(a64Txt(662, 392, 'THE NARROW LINK', { size: 13, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Txt(662, 416, 'the aqueduct is the narrowest', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 436, 'block it and the ventricles swell', { size: 10, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(662, 456, 'aqueduct stenosis — hydrocephalus', { size: 10.5, fill: a64PAL.warn, anchor: 'middle', bold: true }))
  p.push(a64Rrect(90, 504, 430, 38, 8, a64PAL.tintB, a64PAL.accent, 1.8))
  p.push(a64Txt(305, 528, 'made at the plexus · held in 150 mL · drained at the granulations', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Sol1(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(a64Txt(380, 26, 'the 9 vessel ring mini: the census closes', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(`<path d="M 195,192 Q 215,130 272,124" fill="none" stroke="${a64PAL.structure}" stroke-width="2.2"/>`)
  p.push(`<path d="M 345,192 Q 325,130 288,124" fill="none" stroke="${a64PAL.structure}" stroke-width="2.2"/>`)
  p.push(a64Line(272, 124, 288, 124, a64PAL.accent, 2.6))
  p.push(a64Dot(195, 192, 6, a64PAL.tintA, a64PAL.conn))
  p.push(a64Dot(345, 192, 6, a64PAL.tintA, a64PAL.conn))
  p.push(a64Line(195, 192, 170, 246, a64PAL.conn, 2.2))
  p.push(a64Line(345, 192, 370, 246, a64PAL.conn, 2.2))
  p.push(`<path d="M 270,314 Q 200,302 170,246" fill="none" stroke="${a64PAL.teal}" stroke-width="2.2"/>`)
  p.push(`<path d="M 270,314 Q 340,302 370,246" fill="none" stroke="${a64PAL.teal}" stroke-width="2.2"/>`)
  p.push(a64Line(270, 378, 270, 314, a64PAL.tealInk, 2.4))
  p.push(a64Line(200, 412, 260, 384, a64PAL.tealInk, 2))
  p.push(a64Line(340, 412, 280, 384, a64PAL.tealInk, 2))
  p.push(a64Dot(280, 124, 4.5, a64PAL.accent))
  p.push(a64Dot(170, 246, 4.5, a64PAL.teal))
  p.push(a64Dot(370, 246, 4.5, a64PAL.teal))
  p.push(a64Dot(270, 314, 4.5, a64PAL.tealInk))
  p.push(a64Txt(280, 112, 'ACOMM', { size: 10, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(218, 150, 'ACA × 2', { size: 10.5, fill: a64PAL.structure, anchor: 'end', bold: true }))
  p.push(a64Txt(188, 182, 'ICA × 2', { size: 10.5, fill: a64PAL.ink, anchor: 'end', bold: true }))
  p.push(a64Txt(162, 232, 'PCOMM × 2', { size: 10.5, fill: a64PAL.conn, anchor: 'end', bold: true }))
  p.push(a64Txt(162, 286, 'PCA × 2', { size: 10.5, fill: a64PAL.teal, anchor: 'end', bold: true }))
  p.push(a64Txt(276, 350, 'basilar', { size: 10, fill: a64PAL.tealInk, anchor: 'start', bold: true }))
  p.push(a64Txt(278, 404, 'vertebral × 2', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(450, 80, 270, 150, 10, a64PAL.tintB, a64PAL.accent, 1.8))
  p.push(a64Txt(585, 108, 'THE CENSUS', { size: 12, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(585, 134, '2 ACA (A1) + 1 ACOMM', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 154, '+ 2 ICA at the terminus', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 174, '+ 2 PCOMM + 2 PCA (P1)', { size: 11, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 194, 'counted in pairs and one bridge', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(450, 250, 270, 50, 8, a64PAL.structure, a64PAL.structure, 1.4))
  p.push(a64Txt(585, 281, '= 9 named vessels', { size: 13, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Rrect(450, 320, 270, 70, 10, a64PAL.tintA, a64PAL.conn, 1.8))
  p.push(a64Txt(585, 346, 'the classic complete ring:', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(585, 366, 'only about 1 third of people', { size: 11, fill: a64PAL.accent, anchor: 'middle', bold: true }))
  p.push(a64Txt(585, 382, 'the collaterals are a lottery', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Sol2(o: { aria: string }): string {
  const W = 760
  const H = 430
  const p: string[] = []
  p.push(a64Txt(380, 26, 'the CSF budget bar: made, held, drifted', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(80, 70, 580, 48, 6, a64PAL.structure, a64PAL.structure, 1.4))
  p.push(a64Txt(370, 99, 'made in a day: 504 ≈ 500 mL', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Rrect(80, 150, 173, 48, 6, a64PAL.tintA, a64PAL.accent, 2))
  p.push(a64Txt(265, 172, 'held: about 150 mL', { size: 11.5, fill: a64PAL.ink, anchor: 'start', bold: true }))
  p.push(a64Txt(265, 190, 'renewed 500 / 150 ≈ 3.3 times a day', { size: 9.5, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(80, 230, 166, 48, 6, a64PAL.warn, a64PAL.warn, 1.4))
  p.push(a64Txt(163, 259, 'the drift: +144 mL', { size: 11, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(258, 252, 'a 0.1 mL per minute surplus', { size: 10.5, fill: a64PAL.ink, anchor: 'start' }))
  p.push(a64Txt(258, 270, 'adds 144 mL a day on a 150 mL budget', { size: 10, fill: a64PAL.tealInk, anchor: 'start' }))
  p.push(a64Rrect(80, 310, 600, 80, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(380, 338, 'made must equal drained', { size: 12, fill: a64PAL.structure, anchor: 'middle', bold: true }))
  p.push(a64Txt(380, 362, 'the surplus has nowhere to go — the ventricles swell (hydrocephalus)', { size: 10.5, fill: a64PAL.ink, anchor: 'middle' }))
  p.push(a64Txt(380, 380, 'the fixed adult skull cannot stretch; the infant’s sutures can', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Txt(380, 418, 'the hydrocephalus arithmetic: 0.1 × 1440 = 144 on 150', { size: 10, fill: a64PAL.tealInk, anchor: 'middle' }))
  return a64Svg(W, H, o.aria, p.join(''))
}

function a64Sol3(o: { aria: string }): string {
  const W = 760
  const H = 440
  const p: string[] = []
  p.push(a64Txt(380, 26, 'the territory sort strip: artery, strip, deficit', { size: 13.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Rrect(60, 70, 190, 56, 10, a64PAL.structure, a64PAL.structure, 1.4))
  p.push(a64Txt(155, 96, 'ACA · medial', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(155, 116, 'the leg strip', { size: 9.5, fill: a64PAL.white, anchor: 'middle' }))
  p.push(a64Arrow(250, 98, 300, 98, a64PAL.structure, 2.4))
  p.push(a64Rrect(300, 70, 380, 56, 10, a64PAL.tintB, a64PAL.structure, 1.8))
  p.push(a64Txt(490, 96, 'contralateral lower limb weakness', { size: 11.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(490, 116, 'leg more than arm', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(60, 180, 190, 56, 10, a64PAL.accent, a64PAL.accent, 1.4))
  p.push(a64Txt(155, 206, 'MCA · lateral', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(155, 226, 'face and arm', { size: 9.5, fill: a64PAL.white, anchor: 'middle' }))
  p.push(a64Arrow(250, 208, 300, 208, a64PAL.accent, 2.4))
  p.push(a64Rrect(300, 180, 380, 56, 10, a64PAL.tintA, a64PAL.accent, 1.8))
  p.push(a64Txt(490, 206, 'face and arm weakness — the commonest', { size: 11.5, fill: a64PAL.ink, anchor: 'middle', bold: true }))
  p.push(a64Txt(490, 226, 'aphasia if the dominant hemisphere (6.3)', { size: 9.5, fill: a64PAL.tealInk, anchor: 'middle' }))
  p.push(a64Rrect(60, 290, 190, 56, 10, a64PAL.teal, a64PAL.teal, 1.4))
  p.push(a64Txt(155, 316, 'PCA · occipital', { size: 12, fill: a64PAL.white, anchor: 'middle', bold: true }))
  p.push(a64Txt(155, 336, 'vision', { size: 9.5, fill: a64PAL.white, anchor: 'middle' }))
  p.push(a64Arrow(250, 318, 300, 318, a64PAL.teal, 2.4))
  p.push(a64Rrect(300, 290, 380, 56, 10, a64PAL.grid, a64PAL.tealInk, 1.8))
  p.push(a64Txt(490, 316, 'contralateral homonymous hemianopia', { size: 11.5, fill: a64PAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(a64Txt(490, 336, 'the visual cortex loses its artery', { size: 9.5, fill: a64PAL.inkOnPaper, anchor: 'middle' }))
  p.push(a64Rrect(60, 380, 620, 40, 8, a64PAL.tintA, a64PAL.conn, 1.8))
  p.push(a64Txt(370, 405, 'sort by the homunculus: leg = ACA · face and arm = MCA · vision = PCA', { size: 11, fill: a64PAL.conn, anchor: 'middle', bold: true }))
  return a64Svg(W, H, o.aria, p.join(''))
}

export const lessonAnat604: Lesson = {
  id: 'anat-the-circle-and-the-stroke-register',
  number: '6.4',
  title: 'The Circle and the Stroke Register Priced Straight',
  concepts: [
    'circle of Willis',
    'anterior communicating artery',
    'posterior communicating artery',
    'middle cerebral artery',
    'homunculus territory',
    'homonymous hemianopia',
    'choroid plexus',
    'hydrocephalus',
  ],
  objectives: [
    'Recite the circle of Willis as a census — 2 + 1 + 2 + 2 + 2 = 9 named vessels — and walk the vertebrobasilar inflow from the subclavians to the PCA pair.',
    'Sort any stroke stem by the homunculus: ACA medial leg, MCA lateral face and arm (the commonest territory), PCA occipital vision with homonymous hemianopia.',
    'Print the Wallenberg receipt — the lateral medullary wedge’s 5 signs — and explain the crossed sensory finding by the decussations’ heights.',
    'Run the CSF arithmetic cold: 0.35 mL each minute, 504 ≈ 500 mL a day made, 150 mL held, about 3.3 renewals a day, and the +144 mL drift that is the hydrocephalus arithmetic.',
    'Name the ventricular chain end to end and price the aqueduct as the narrowest link whose stenosis is the classic obstructive register.',
  ],
  prerequisites: ['anat-the-brainstems-levels-named'],
  sources: ['wiki-circle-of-willis', 'statpearls-brown-sequard', 'lasts-brainstem-ground', 'moore-coa-register', 'grays-students-register'],
  blocks: [
    {
      kind: 'para',
      text:
        'Lesson 6.3 priced the hemisphere’s speech: the language areas, the arcuate road between them, and the dominance census that decides which side takes the hit. This lesson closes the chapter with the register that runs beneath all of them — the brain’s blood and the brain’s fluid. The circle of Willis is the collateral ring at the base, the anastomotic loop where the carotid and vertebrobasilar inflows meet and back each other up. The stroke register is that ring’s failure map: cut one artery and the territory it serves prints its deficit — a leg, a face and arm, a field of vision. And the ventricles with their cerebrospinal fluid are the plumbing that can drown the whole page: block the flow and hydrocephalus swells the ventricles against a fixed skull. This is the chapter’s pricing page. Every vessel and every millilitre carries a consequence, and both are counted below — 9 named vessels in the ring, about 500 mL of fluid made each day into a 150 mL stock. Name the vessel and you have named the deficit; count the millilitres and you have named the flood.',
    },
    {
      kind: 'para',
      text:
        'The circle’s anatomy is a census of pairs plus one bridge. Start at the front: the 2 anterior cerebral arteries — their A1 segments — arc from the carotids toward the midline over the optic chiasm, and the anterior communicating artery bridges them, completing the ring’s front. At the sides stand the 2 internal carotid arteries themselves, counted at their terminus, where each splits into its middle cerebral and anterior cerebral branches. Behind them, the 2 posterior communicating arteries run back sideways to join the 2 posterior cerebral arteries — the P1 segments — which the basilar tip feeds from below. Counted around the ring: 2 + 1 + 2 + 2 + 2 = 9 named vessels. The inflow that feeds the ring’s back door is its own chain: each subclavian artery gives off a vertebral artery, the 2 vertebrals climb the neck and join to form the single basilar artery, and the basilar ends by dividing into the 2 posterior cerebrals — subclavian → vertebral × 2 → basilar → PCA × 2. Figure 1 draws the ring and its three territory fans to scheme.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the circle of Willis',
      text:
        '*The circle of Willis* is said to be the anastomotic ring of arteries at the base of the brain — the 2 anterior cerebral arteries (their A1 segments) joined across the midline by the anterior communicating artery in front, the 2 internal carotid arteries at their terminus at the sides, and the 2 posterior cerebral arteries (the P1 segments) joined to the carotid system by the 2 posterior communicating arteries behind. Thus, $2 + 1 + 2 + 2 + 2 = 9$ named vessels close the ring, and the vertebrobasilar chain — subclavian → vertebral × 2 → basilar → PCA × 2 — feeds it from below. The ring’s job is collateral: when one inflow runs short, the communicating arteries offer the other a route in.',
    },
    { kind: 'heading', text: 'The circle: 9 vessels at the base' },
    {
      kind: 'figure',
      caption: 'Figure 1 · The circle of Willis drawn to scheme: the 9 named vessels — 2 ACA (A1) + 1 ACOMM + 2 ICA at the terminus + 2 PCOMM + 2 PCA (P1) — the vertebrobasilar inflow climbing from the subclavians through the vertebral pair and the basilar, and the 3 territory fans coloured: ACA medial (the leg), MCA lateral (face and arm), PCA occipital (vision).',
      svg: a64Fig1({ aria: 'the circle of Willis scheme with nine named vessels around the ring, the vertebrobasilar inflow from the subclavians, and three territory fans for ACA medial, MCA lateral and PCA occipital' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the census re-derives itself',
      text:
        'A ring of 9 names memorised by rote decays; a census of pairs re-derives itself at the desk. Count the ring as 4 arteries that run in pairs and 1 that runs alone as a bridge — the paired anterior cerebrals, the paired carotids at their terminus, the paired posterior communicating arteries, the paired posterior cerebrals, and the single anterior communicating bridge. Every stem on the circle answers by that count: name the vessel, name its pair, and the sum closes at 9. The inflow audits the same way — 2 vertebrals from 2 subclavians, 1 basilar, 2 posterior cerebrals at the tip — so both the ring and the chain close their counts before the territory table is even opened.',
    },
    {
      kind: 'para',
      text:
        'For example, read the ring’s traffic in its standard detours, the detours that make it a collateral exchange at all:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'a carotid choked at the neck: the anterior communicating artery offers the other carotid’s blood across the front of the ring, and the paired anterior cerebrals share a supply',
        'the basilar slowed: the 2 posterior communicating arteries let the carotid inflow back-fill the posterior cerebrals from the front',
        'one vertebral absent or spent, as happens: the remaining vertebral alone can carry the basilar’s whole request',
        'the ring incomplete, as it often is: the detour closes, and the territory stands on its own artery alone — the honesty clause the next paragraph prices',
      ],
    },
    {
      kind: 'para',
      text:
        'Now the honesty the register demands. The ring as drawn — complete, symmetrical, every segment of full calibre — is the classic configuration, and it is present in only about 1 third of people. The rest carry variations: a hypoplastic or absent communicating artery, an embryonic posterior cerebral fed from the carotid instead of the basilar, an A1 segment too slim to carry meaningful flow. The variation is not a footnote; it is the register’s honesty clause. The collaterals are a lottery — a ring that promises to rescue one territory may lack the very bridge the rescue needs, and the same occlusion can pass almost silently in one brain and devastate the next. Price it clinically: the circle’s collateral promise is only as good as its weakest-born segment, which is exactly why the stroke register below is organised by territory and not by rescue. Learn the classic ring for the census; expect the variant in the patient.',
    },
    { kind: 'heading', text: 'The territories: the homunculus sorts the stems' },
    {
      kind: 'para',
      text:
        'The ring’s vessels are paired with the cortex’s body map, and that map is the homunculus laid over the surface. The ACA runs onto the medial surface of the hemisphere — the strip the homunculus reserved for the leg — so its territory is the medial leg strip. The MCA fans over the entire lateral convexity — the strips reserved for the face and the arm — the largest cortical expanse of the three and, in consequence, the commonest stroke territory. The PCA wraps the occipital lobe — the visual cortex — so its territory is sight itself. One artery, one strip, one deficit: the homunculus territory is this lesson’s spine, and every stem in the drill set sorts by it. Figure 2 draws the strip: the leg on the medial surface under the ACA’s banner, the face and arm on the lateral convexity under the MCA’s, the deficits falling precisely where each artery fails.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The homunculus territory strip: the medial surface carries the leg — the ACA’s territory, priced as contralateral lower limb weakness, leg more than arm; the lateral convexity carries the arm, hand and face — the MCA’s territory, the commonest, priced as face and arm weakness with aphasia if the dominant hemisphere is struck (6.3).',
      svg: a64Fig2({ aria: 'the homunculus territory strip with the medial leg segment bracketed to the ACA and the lateral arm hand and face segments bracketed to the MCA, with the stroke receipts for each' }),
    },
    {
      kind: 'para',
      text:
        'Price each territory’s receipt. An ACA stroke cuts the medial strip: the deficit is contralateral lower limb weakness — the leg more than the arm, because the arm’s strip lies on the lateral convexity where the ACA never reaches. An MCA stroke cuts the lateral strips: contralateral face and arm weakness, the face and arm more than the leg, and — if the dominant hemisphere is the one struck — aphasia, because lesson 6.3’s Broca and Wernicke areas sit exactly inside this territory. The MCA is the commonest stroke territory not by legend but by geometry: it serves the largest cortical expanse, receives the lion’s share of the carotid inflow, and its signatures — the face droop, the arm drift, the broken speech — are the ones the ward meets first and the exam prints most.',
    },
    {
      kind: 'para',
      text:
        'A PCA stroke prices sight. The PCA wraps the occipital lobe, where the visual cortex maps the contralateral half of the world; occlude it and the field falls: a contralateral homonymous hemianopia — the same half of vision lost from both eyes at once, the left field or the right, depending on the side of the lesion. The finding is homonymous because the visual pathways have already sorted the fields: from the optic chiasm backward, each hemisphere carries the contralateral half of both retinas, so an occipital lesion blanks one field in both eyes together. No weakness need accompany it. A patient who walks and speaks well but keeps missing half the page, half the plate, half the corridor, is printing the PCA’s receipt — and the stem sorts by that signature alone.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The stroke register: each of the 3 territories with its surface, its homunculus strip and its classic receipt.',
      head: ['Territory', 'Surface', 'Homunculus strip', 'The classic receipt'],
      rows: [
        ['ACA', 'the medial surface of the hemisphere', 'the leg strip — foot, shin, hip', 'contralateral lower limb weakness, leg more than arm'],
        ['MCA', 'the lateral convexity — the commonest territory', 'the face and arm strips — lips, tongue, jaw, shoulder, elbow, hand', 'contralateral face and arm weakness; aphasia if the dominant hemisphere (6.3)'],
        ['PCA', 'the occipital lobe', 'the visual cortex’s map of the contralateral field', 'contralateral homonymous hemianopia — the same half of vision lost from both eyes'],
      ],
    },
    {
      kind: 'formula',
      name: 'The territory register',
      latex: '\\text{ACA} \\to \\text{medial leg} \\quad \\text{MCA} \\to \\text{face and arm} \\quad \\text{PCA} \\to \\text{vision}',
      note: 'the homunculus sorts the stems: contralateral lower limb weakness (ACA), face and arm weakness with aphasia if dominant (MCA — the commonest territory), contralateral homonymous hemianopia (PCA).',
    },
    {
      kind: 'equation',
      latex: '\\text{circle census} = 2 + 1 + 2 + 2 + 2 = 9 \\tag{1}',
      note: '2 anterior cerebrals (A1) + 1 anterior communicating bridge + 2 internal carotids at the terminus + 2 posterior communicating arteries + 2 posterior cerebrals (P1); the classic complete ring in only about 1 third of people.',
    },
    { kind: 'heading', text: 'The Wallenberg receipt: the crossed sensory finding' },
    {
      kind: 'para',
      text:
        'Not every stroke prints a hemiparesis on the cortex’s map. Below the circle, the vertebrobasilar chain serves the brainstem, and there the register prints its most instructive receipt: the lateral medullary syndrome, Wallenberg’s, the territory of the posterior inferior cerebellar artery and the vertebral from which it springs. The wedge it prices is small — a lateral sliver of the medulla — but the sliver holds four structures at once, and the receipt therefore reads in 5 signs: loss of pain and temperature on the same side of the FACE, loss of pain and temperature on the OPPOSITE side of the BODY, dysphagia and hoarseness from the nucleus ambiguus, an ipsilateral Horner’s from the sympathetic fibers running through the wedge, and vertigo with nystagmus from the vestibular floor. Figure 3 lays the wedge out and prices each sign at its address.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The Wallenberg receipt panel: the lateral medullary wedge (PICA/vertebral territory) holding the trigeminal tract, the crossed spinothalamic tract, the nucleus ambiguus and the sympathetic fibers — with the cross receipt priced (the right face and the left body lose pain and temperature together) and the 5 sign receipt as chips beneath.',
      svg: a64Fig3({ aria: 'the lateral medullary wedge in section with the trigeminal tract, spinothalamic tract, nucleus ambiguus and sympathetic fibers labelled, beside the cross receipt boxes and the five sign chips' }),
    },
    {
      kind: 'para',
      text:
        'The crossed sensory finding is the receipt’s signature, and it is not a paradox — it is 6.1’s decussation geometry read at brainstem height. The body’s pain and temperature fibers decussate early: they cross in the anterior white commissure 1 to 2 segments above their entry and climb the contralateral spinothalamic tract, so by the medulla the tract in the RIGHT wedge is carrying the LEFT body’s news. The face’s pain and temperature fibers decussate late: they enter the brainstem, descend to the spinal trigeminal nucleus, and only cross as second-order fibers above, so at medullary height the tract in the RIGHT wedge is still carrying the RIGHT face’s news. One wedge, cut once, therefore silences two sides at once — the face on its own side, the body on the other — and the derivation below turns that into a derivable law rather than a memorised curiosity.',
    },
    {
      kind: 'derivation',
      title: 'Why the Wallenberg sensory finding is crossed',
      statement:
        'Derive the crossed receipt from the decussations’ heights instead of memorising it: the body’s pain-temperature line crossed early, the face’s crossed late, and the wedge holds both tracts at once.',
      steps: [
        { label: 'The body’s fibers cross early', explanation: 'The spinothalamic fibers decussate in the anterior white commissure 1 to 2 segments above entry — lesson 6.1’s geometry — so at the medulla the tract on the right carries the LEFT body’s pain and temperature.' },
        { label: 'The face’s fibers cross late', explanation: 'The trigeminal pain-temperature fibers descend on their own side to the spinal trigeminal nucleus and cross only as second-order fibers higher up — so at the medulla the tract on the right still carries the RIGHT face’s news.' },
        { label: 'The wedge cuts both', explanation: 'The lateral medullary wedge holds the trigeminal tract and the spinothalamic tract side by side; one occlusion in the PICA/vertebral territory severs both lines where they run.' },
        { label: 'The receipt reads crossed', explanation: 'The face loses pain and temperature on the lesion’s own side; the body loses them on the opposite side — 2 losses, 1 lesion, both explained by the heights at which the two lines cross.' },
      ],
      result: 'The body’s line crossed 1 to 2 segments above entry while the face’s has yet to cross at all — so the wedge prices the $\\text{face on its own side}$ and the $\\text{body on the other}$, the cross receipt of Wallenberg’s syndrome.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The side trap: one wedge, two sides',
      text:
        'The crossed finding breaks the habit every other receipt teaches. In the hemisection receipt of 6.1 the losses lined up on sides you could predict by asking where each tract crosses; in Wallenberg’s the face and the body split — same side for the face, opposite for the body — because the two lines cross at different heights and the wedge holds both. Do not force the receipt to read on one side; ask instead which decussation each line has passed, and the sides price themselves. The ambiguus’ dysphagia and hoarseness, the Horner’s and the vertigo stay ipsilateral throughout — the trap is only ever the sensory half.',
    },
    { kind: 'heading', text: 'The ventricles and the CSF: the plumbing' },
    {
      kind: 'para',
      text:
        'The blood’s register has a fluid counterpart, and the fluid has its own chain of addresses. Cerebrospinal fluid is made inside the ventricles and must flow out of them: from the 2 lateral ventricles through the 2 foramina of Monro into the 3rd ventricle, down the cerebral aqueduct of Sylvius — the narrowest link in the whole chain, the channel 6.2 seated between the midbrain’s tectum and tegmentum — into the 4th ventricle, and out through 3 apertures, the midline aperture and the 2 lateral ones, into the subarachnoid space that bathes brain and cord. Figure 4 draws the chain with its production and absorption arrows. Read it as plumbing: a source, a chain of pipes, one narrow segment, and a drain. Every address in the chain can be named from the outside, and every address can block.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The ventricular chain drawn to scheme: the 2 lateral ventricles through the foramina of Monro × 2 into the 3rd ventricle, down the cerebral aqueduct — the narrowest link, drawn thin — into the 4th ventricle and out through the midline and lateral apertures into the subarachnoid space; made by the choroid plexus at 0.35 mL each minute (504 ≈ 500 mL a day into a 150 mL stock), absorbed at the arachnoid granulations into the venous sinuses.',
      svg: a64Fig4({ aria: 'the ventricular chain from the lateral ventricles through the foramina of Monro, third ventricle, narrow cerebral aqueduct and fourth ventricle to the subarachnoid space, with the day budget, drain and narrow link panels' }),
    },
    {
      kind: 'para',
      text:
        'The source and the drain carry the arithmetic. Inside the ventricles, the choroid plexus — the frilled vascular organ strung along each ventricle’s roof — makes the fluid at about 0.35 mL each minute. A day holds 1440 minutes, so the day’s production is $0.35 \\times 1440 = 504$ — call it 500 mL. The whole system, ventricles and cisterns and the lumbar sac together, holds about 150 mL. Divide the day’s flow by the stock and the turnover reads $500 / 150 \\approx 3.3$ — the entire fluid volume is renewed about 3.3 times every day. At the far end the drain waits: the arachnoid granulations, the arachnoid’s one-way valves poking into the venous sinuses, pass the fluid back into the bloodstream. Production must equal absorption; the plumbing has no reserve tank. The derivation below runs the full budget, including the drift that turns a balance into a disease.',
    },
    {
      kind: 'derivation',
      title: 'The CSF day budget, from the rate to the flood',
      statement:
        'Derive the fluid register from the plexus rate: the day’s production, the stock it turns over, and the drift that a small over-make prints on that stock in one day.',
      steps: [
        { label: 'The rate', explanation: 'The choroid plexus makes about 0.35 mL each minute — the ward’s pinned rate, small enough to sip but relentless.' },
        { label: 'The day’s flow', explanation: 'A day holds 1440 minutes, so $0.35 \\times 1440 = 504$ — call it 500 mL made each day, about 3 times the stock it lives in.' },
        { label: 'The stock and the turnover', explanation: 'The system holds about 150 mL, so the day’s flow renews it $500 / 150 \\approx 3.3$ times — the fluid is not a puddle but a circulating river.' },
        { label: 'The drift', explanation: 'Let production drift up by just 0.1 mL each minute — an over-make almost too small to measure at the bedside. Over the day: $0.1 \\times 1440 = 144$ mL extra, poured onto a 150 mL budget.' },
        { label: 'The consequence', explanation: 'A +144 mL surplus on a 150 mL stock nearly doubles the volume in a day — the hydrocephalus arithmetic, and the reason the drain must keep pace with the tap to the millilitre.' },
      ],
      result: 'Made $0.35 \\times 1440 = 504 \\approx 500$ mL a day into a 150 mL stock — about 3.3 renewals daily — and a 0.1 mL drift is $+144$ mL a day, the flood arithmetic of hydrocephalus.',
    },
    {
      kind: 'formula',
      name: 'The CSF day budget',
      latex: '0.35 \\times 1440 = 504 \\approx 500 \\text{ mL/day} \\qquad \\text{held} = 150 \\text{ mL} \\qquad \\frac{500}{150} \\approx 3.3 \\text{ renewals/day}',
      note: 'the choroid plexus rate, the total stock, and the turnover; a 0.1 mL per minute drift adds 144 mL a day — the hydrocephalus arithmetic.',
    },
    { kind: 'heading', text: 'Hydrocephalus: the honest consequence' },
    {
      kind: 'para',
      text:
        'Hydrocephalus is the plumbing’s failure made visible: the ventricles swell because production outruns absorption or because the flow is blocked on its way to the drain. The classic obstructive register is aqueduct stenosis — and the choice of site is not chance but calibre: the cerebral aqueduct is the narrowest link in the chain, the channel 6.2 drew between tectum and tegmentum, so it is the first segment a swelling, a web or a malformation can choke. Block it and the upstream ventricles — lateral pair and 3rd — swell behind the obstruction while the downstream spaces stay slack. And the skull prints the difference age makes: the infant’s sutures have not closed, so the head itself grows, the fontanelle bulges, the circumference climbs the chart; the adult’s fixed skull cannot stretch, so the same surplus drives pressure instead — headache, vomiting, papilloedema, and a register that can no longer wait. Same arithmetic, two presentations: the sutures spend the pressure, the fixed skull spends it on the nerve.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The narrow-link trap',
      text:
        'When a stem offers hydrocephalus, ask the plumbing’s one question first: where is the flow blocked? The aqueduct is the classic answer because it is the narrowest link — a stenosis there swells the lateral ventricles and the 3rd behind it. But the chain has other addresses: a colloid cyst at the foramina of Monro blocks both lateral vents at once, an over-thickened blood or pus can clog the subarachnoid space itself, and the granulations can fail to drain at all. The ventricles that swell name the block’s address — swelling upstream of the aqueduct prices the aqueduct; swelling everywhere prices the drain.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The ring’s name',
      text:
        'Thomas Willis described the basal anastomosis in the seventeenth century, and the ring carries his name — but the vessels themselves had been drawn before him, and his real contribution was the claim that the ring could redistribute blood, the claim this lesson prices as collateral. The exam keeps the name and the census: 9 named vessels, the communicating arteries as the ring’s bridges, and the classic complete configuration in only about 1 third of people — a figure Wikipedia’s live article carries today, and which the honesty of the register demands be learned as a third, not as a certainty.',
    },
    { kind: 'heading', text: 'Worked illustrations' },
    {
      kind: 'example',
      title: 'Worked illustration — counting the circle and pricing the variation',
      steps: [
        'Take the finding: the stem asks how many named vessels close the circle of Willis in the classic drawing, and in what share of people that complete ring actually appears.',
        'Now the census: 2 anterior cerebral arteries (A1) + 1 anterior communicating bridge + 2 internal carotids at their terminus + 2 posterior communicating arteries + 2 posterior cerebral arteries (P1).',
        'So the sum: $2 + 1 + 2 + 2 + 2 = 9$ named vessels — 4 pairs and 1 bridge, counted around the ring in order.',
        'Check the inflow: subclavian → vertebral × 2 → basilar → PCA × 2 — the chain feeds the ring from below and closes its own count.',
        'Check the variation: the classic complete ring appears in only about 1 third of people — the collaterals are a lottery, and the register prices by territory, not by rescue.',
        'Hence the circle closes at 9 named vessels, complete as drawn in only about 1 third of people.',
      ],
      answer: '9 named vessels — 2 + 1 + 2 + 2 + 2 — with the classic complete configuration in only about 1 third of people.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — the CSF arithmetic, from the rate to the flood',
      steps: [
        'Take the finding: the stem gives the plexus rate of 0.35 mL each minute and a total stock of 150 mL, and asks for the day’s flow, the turnover and the meaning of a small drift.',
        'Now the day: 1440 minutes, so $0.35 \\times 1440 = 504$ — call it 500 mL made each day.',
        'So the turnover: $500 / 150 \\approx 3.3$ — the whole stock is renewed about 3.3 times a day.',
        'Check the drain: the arachnoid granulations must pass the same 500 mL back into the venous sinuses — production must equal absorption, and there is no reserve tank.',
        'Check the drift: an over-make of 0.1 mL each minute adds $0.1 \\times 1440 = 144$ mL a day onto the 150 mL budget — the hydrocephalus arithmetic in one line.',
        'Hence 504 ≈ 500 mL a day made, 150 mL held, about 3.3 renewals daily, and a 0.1 mL drift is +144 mL a day.',
      ],
      answer: 'About 500 mL made a day into a 150 mL stock — renewed about 3.3 times daily; a 0.1 mL per minute drift adds 144 mL a day.',
    },
    {
      kind: 'example',
      title: 'Worked illustration — sorting three stems by the homunculus',
      steps: [
        'Take the findings: 3 stems, one per territory — an isolated weak leg with a strong face and arm; a face and arm weakness with broken speech; a patient who walks well but keeps missing half the page.',
        'Now stem 1: the leg more than the arm is the medial strip — the ACA’s territory; the receipt is contralateral lower limb weakness.',
        'So stem 2: the face and arm with aphasia is the lateral convexity in the dominant hemisphere — the MCA’s, the commonest territory (6.3).',
        'Check stem 3: no weakness, but the same half of a field lost from both eyes — a homonymous hemianopia is the visual cortex’s receipt, the PCA’s occipital territory.',
        'Check the sort: one artery, one strip, one deficit — the homunculus priced all 3 stems without a scanner.',
        'Hence leg = ACA, face and arm = MCA, vision = PCA — the homunculus sorts all 3.',
      ],
      answer: 'Leg weakness = ACA (the medial strip); face and arm weakness with aphasia = MCA (the commonest); homonymous hemianopia = PCA (the occipital lobe).',
    },
    { kind: 'heading', text: 'Exam corner: the register as stem shapes' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG and FMGE drill the circle as a census exam — which vessels close the ring, which bridge is single, what the communicating arteries offer — and the CSF numbers as a memory line: 0.35 a minute, 504 ≈ 500 a day, 150 held, about 3.3 renewals. USMLE Step 1 frames the stroke-territory stems: a homunculus strip, a deficit, a vessel to name — and the Wallenberg cross receipt, where the face and the body split. MCAT asks the pressure and flow logic of the plumbing — production, absorption, and what a narrowed tube does to the fluid behind it. NEXT joins the same drills with the clinical receipts attached. Four counts carry the whole corner: the 9 vessel census, the 3 territory receipts, the 5 sign Wallenberg wedge, and the CSF budget with its +144 mL drift.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the framing is a rehearsal, not a citation. What the rehearsal honestly earns is compression. Recite the register aloud — 9 named vessels; the classic complete ring in about 1 third of people; 3 territories, one strip each; 5 signs in the lateral wedge; 0.35 mL each minute, 504 ≈ 500 mL a day, 150 mL held, about 3.3 renewals, and a drift of 144 mL on that stock — and every stem shape above answers from the same breath. The register also audits itself: a census that does not close at 9 has lost a vessel, and the lost vessel names the missed bridge.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The full receipt register at a glance: the ring, the wedge, the chain and the flood, each with its pinned count and its price.',
      head: ['Register', 'The pinned count', 'The price it prints'],
      rows: [
        ['the ring', '9 named vessels — 2 + 1 + 2 + 2 + 2; the classic complete ring in about 1 third of people', 'the collaterals are a lottery; the deficit sorts by territory, not by rescue'],
        ['the wedge (Wallenberg)', '5 signs — crossed pain and temperature loss, dysphagia and hoarseness, Horner’s, vertigo and nystagmus', 'the face on the lesion’s side, the body on the other — one wedge, two sides'],
        ['the chain', 'lateral × 2 → Monro × 2 → 3rd → aqueduct (the narrowest link) → 4th → 3 apertures → the subarachnoid space', 'block an address and the ventricles upstream swell — aqueduct stenosis is the classic obstructive register'],
        ['the flood', '0.35 × 1440 = 504 ≈ 500 mL a day into 150 mL — about 3.3 renewals; a 0.1 mL drift is 144 mL a day', 'the infant’s open sutures grow the head; the adult’s fixed skull pays in pressure'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'circle of Willis', def: 'The anastomotic ring at the base of the brain: 2 anterior cerebral arteries (A1), 1 anterior communicating bridge, 2 internal carotids at their terminus, 2 posterior communicating arteries and 2 posterior cerebral arteries (P1) — 2 + 1 + 2 + 2 + 2 = 9 named vessels, complete as drawn in about 1 third of people.' },
        { term: 'anterior communicating artery', def: 'The ring’s single front bridge: it joins the 2 A1 segments across the midline and offers one carotid’s blood to the other’s anterior cerebrals.' },
        { term: 'posterior communicating artery', def: 'One of the ring’s 2 back bridges: it joins the internal carotid’s system to the posterior cerebral, letting either inflow back-fill the posterior cerebrals.' },
        { term: 'middle cerebral artery', def: 'The carotid’s great lateral branch: it fans over the lateral convexity — the face and arm strips of the homunculus — and is the commonest stroke territory; aphasia joins its receipt when the dominant hemisphere is struck.' },
        { term: 'homunculus territory', def: 'The body map laid over the cortex that prices the stroke register: the medial strip is the leg (ACA), the lateral strips are the face and arm (MCA), the occipital map is vision (PCA).' },
        { term: 'homonymous hemianopia', def: 'The same half of vision lost from both eyes together — the visual cortex’s receipt when the PCA’s occipital territory fails; contralateral to the lesion.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'choroid plexus', def: 'The frilled vascular organ strung along the ventricles’ roofs that makes the cerebrospinal fluid at about 0.35 mL each minute — 504 ≈ 500 mL a day.' },
        { term: 'cerebral aqueduct', def: 'The aqueduct of Sylvius: the narrow channel between tectum and tegmentum joining the 3rd ventricle to the 4th — the narrowest link in the chain and the classic obstructive site (aqueduct stenosis).' },
        { term: 'arachnoid granulations', def: 'The arachnoid’s one-way valves poking into the venous sinuses: they absorb the cerebrospinal fluid back into the bloodstream — the drain the day budget depends on.' },
        { term: 'lateral medullary syndrome', def: 'Wallenberg’s receipt: the PICA/vertebral wedge of the lateral medulla printing 5 signs — crossed pain and temperature loss, dysphagia and hoarseness, Horner’s, vertigo and nystagmus.' },
        { term: 'nucleus ambiguus', def: 'The medulla’s deeper motor pool for the larynx, pharynx and palate (6.2); its failure inside the lateral wedge speaks as dysphagia and hoarseness.' },
        { term: 'hydrocephalus', def: 'The plumbing’s failure made visible: production outrunning absorption, or flow blocked on the way to the drain, so the ventricles swell — against the infant’s open sutures as a growing head, against the adult’s fixed skull as pressure.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The chapter closes and the register reads whole. Lesson 6.1 priced the cord’s tracts and the hemisection receipt; lesson 6.2, The Brainstem’s Levels Named, seated the cranial-nerve nuclei by the floor of the CSF space; lesson 6.3 mapped the language areas and their honesty; and this lesson ran the lines that feed and flood them — the circle of Willis’ 9 named vessels, the territory register that sorts every stroke stem by the homunculus, the Wallenberg wedge’s crossed receipt, and the ventricles’ fluid budget from the plexus’ 0.35 mL each minute to the granulations’ drain. Every receipt in the chapter now prices from anatomy: name the level, name the tract, name the vessel, count the millilitres — and the sign, the deficit or the flood names itself. That is the neuroanatomy core: not a map to admire but a register to bill against, where every structure carries its consequence and every consequence carries a number.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the register priced',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the circle of Willis as a census: name every vessel and close the sum.',
              solution: [
                'Setup: the ring counts as 4 pairs and 1 bridge, so build the sum in that order.',
                'Now the pairs: 2 anterior cerebral arteries (A1), 2 internal carotids at their terminus, 2 posterior communicating arteries, 2 posterior cerebral arteries (P1).',
                'So the bridge: the single anterior communicating artery joins the 2 anterior cerebrals across the midline.',
                'Check the sum: $2 + 1 + 2 + 2 + 2 = 9$ named vessels.',
                'Check the inflow: subclavian → vertebral × 2 → basilar → PCA × 2 feeds the ring from below.',
                'Hence the circle of Willis closes at 9 named vessels — 2 ACA + 1 ACOMM + 2 ICA + 2 PCOMM + 2 PCA.',
              ],
              answer: '9 named vessels: 2 anterior cerebral (A1) + 1 anterior communicating + 2 internal carotid at the terminus + 2 posterior communicating + 2 posterior cerebral (P1).',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The 9 vessel ring mini: the census counted in pairs and one bridge, with the 1 third variation priced.',
                  svg: a64Sol1({ aria: 'miniature circle of Willis ring with the nine vessels labelled by pairs and the census box summing to nine named vessels with the one third variation note' }),
                },
              ],
            },
            {
              q: 'Walk the ventricular chain in order, from the lateral ventricles to the subarachnoid space.',
              solution: [
                'Setup: the chain is plumbing, so follow the fluid from source to drain.',
                'Now the start: the 2 lateral ventricles drain through the 2 foramina of Monro into the 3rd ventricle.',
                'So the middle: down the cerebral aqueduct — the narrowest link — into the 4th ventricle.',
                'Check the exit: out through 3 apertures, the midline one and the 2 lateral ones, into the subarachnoid space.',
                'Hence lateral × 2 → Monro × 2 → 3rd → aqueduct → 4th → apertures × 3 → the subarachnoid space.',
              ],
              answer: '2 lateral ventricles → foramina of Monro × 2 → 3rd ventricle → cerebral aqueduct → 4th ventricle → midline + 2 lateral apertures → subarachnoid space.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'State the vertebrobasilar inflow from the subclavian to the posterior cerebral arteries.',
              solution: [
                'Setup: the inflow is a chain, so name each link in order.',
                'Now the start: each subclavian artery gives off a vertebral artery — the pair climbs the neck.',
                'So the junction: the 2 vertebrals join to form the single basilar artery.',
                'Check the end: the basilar divides into the 2 posterior cerebral arteries (P1), which join the ring through the posterior communicating arteries.',
                'Hence subclavian → vertebral × 2 → basilar → PCA × 2.',
              ],
              answer: 'Subclavian → vertebral × 2 → basilar → posterior cerebral × 2 — the vertebrobasilar chain feeds the circle from below.',
            },
            {
              q: 'Give the territory register: for each of ACA, MCA and PCA, name the surface and the classic deficit.',
              solution: [
                'Setup: the homunculus maps surface to strip, so sort by strip first.',
                'Now the ACA: the medial surface and the leg strip — contralateral lower limb weakness, leg more than arm.',
                'So the MCA: the lateral convexity, the face and arm strips — the commonest territory, face and arm weakness, aphasia if the dominant hemisphere is struck (6.3).',
                'Check the PCA: the occipital lobe and the visual cortex — contralateral homonymous hemianopia.',
                'Hence medial leg = ACA, lateral face and arm = MCA, occipital vision = PCA.',
              ],
              answer: 'ACA medial leg (lower limb weakness); MCA lateral face and arm (the commonest; aphasia if dominant); PCA occipital vision (homonymous hemianopia).',
            },
            {
              q: 'Run the CSF budget: the day’s flow, the stock and the turnover.',
              solution: [
                'Setup: the register has 3 numbers — rate, stock, turnover — so fix them in order.',
                'Now the flow: the choroid plexus makes 0.35 mL each minute, and $0.35 \\times 1440 = 504 \\approx 500$ mL a day.',
                'So the stock: ventricles, cisterns and the lumbar sac together hold about 150 mL.',
                'Check the turnover: $500 / 150 \\approx 3.3$ renewals a day.',
                'Hence about 500 mL made daily into a 150 mL stock — renewed about 3.3 times a day.',
              ],
              answer: 'Made 504 ≈ 500 mL a day; held 150 mL; turnover 500 / 150 ≈ 3.3 renewals a day.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Work the drift: what does an over-make of 0.1 mL each minute add in a day, and what does it mean on this stock?',
              solution: [
                'Setup: the drift is a rate error, so convert it to a daily volume first.',
                'Now the day: $0.1 \\times 1440 = 144$ mL of extra fluid in one day.',
                'So the comparison: the stock is about 150 mL — the surplus nearly doubles it.',
                'Check the drain: the granulations can pass only what the balance allows; a surplus has nowhere to go.',
                'Check the name: this is the hydrocephalus arithmetic — production outrunning absorption swells the ventricles.',
                'Hence a 0.1 mL per minute drift adds 144 mL a day on a 150 mL budget — the flood in one line.',
              ],
              answer: '+144 mL a day on a 150 mL stock — the hydrocephalus arithmetic.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The CSF budget bar: 504 ≈ 500 mL made against 150 mL held, and the drift bar of 144 mL that nearly doubles the stock.',
                  svg: a64Sol2({ aria: 'the CSF budget bar comparing five hundred four mL made a day against one hundred fifty mL held with the drift bar of one hundred forty four mL in red' }),
                },
              ],
            },
            {
              q: 'Explain the honesty clause: what does it mean that the classic complete circle appears in only about 1 third of people?',
              solution: [
                'Setup: the claim is about variation, so separate the classic drawing from the population.',
                'Now the classic ring: complete, symmetrical, every segment of full calibre — the drawing the census counts at 9.',
                'So the variation: hypoplastic or absent communicating arteries, slim A1 segments, embryonic posterior cerebrals fed from the carotid.',
                'Check the consequence: a ring without its bridge cannot rescue — the same occlusion passes silently in one brain and devastates another.',
                'Hence the collaterals are a lottery: the classic complete ring in about 1 third of people is why the register prices by territory, not by rescue.',
              ],
              answer: 'The ring as drawn is complete in only about 1 third of people; the collaterals are a lottery, so the deficit sorts by territory, not by rescue.',
            },
            {
              q: 'Sort 3 stems by the homunculus: an isolated weak leg; a face and arm weakness with broken speech; a homonymous hemianopia with no weakness.',
              solution: [
                'Setup: each stem prints one strip, so match strip to artery.',
                'Now the leg: isolated lower limb weakness is the medial strip — the ACA’s territory.',
                'So the face and arm: weakness there with aphasia is the lateral convexity in the dominant hemisphere — the MCA’s, the commonest.',
                'Check the field: a homonymous hemianopia alone is the visual cortex’s receipt — the PCA’s occipital territory.',
                'Hence leg = ACA, face and arm = MCA, vision = PCA — the homunculus sorts all 3.',
              ],
              answer: 'Leg = ACA; face and arm (with aphasia if dominant) = MCA; homonymous hemianopia = PCA.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The territory sort strip: artery to strip to deficit for the 3 stems.',
                  svg: a64Sol3({ aria: 'the territory sort strip with ACA medial leg, MCA lateral face and arm, and PCA occipital vision rows each mapping artery to deficit' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Print the Wallenberg receipt: name the territory and all 5 signs, and explain the crossed sensory finding.',
              solution: [
                'Setup: the receipt is a lateral medullary wedge, so name the territory first.',
                'Now the territory: the posterior inferior cerebellar artery and the vertebral — the lateral medulla, Wallenberg’s.',
                'So the 5 signs: ipsilateral facial pain and temperature loss; contralateral body pain and temperature loss; dysphagia and hoarseness from the nucleus ambiguus; an ipsilateral Horner’s; vertigo with nystagmus.',
                'Check the cross: the body’s fibers crossed 1 to 2 segments above entry (6.1) while the face’s have not crossed at medullary height — one wedge, two sides.',
                'Hence the PICA/vertebral wedge prints the 5 sign receipt, crossed in its sensory half.',
              ],
              answer: 'PICA/vertebral territory (the lateral medulla): ipsilateral facial pain-temperature loss, contralateral body pain-temperature loss, dysphagia and hoarseness, ipsilateral Horner’s, vertigo and nystagmus — crossed because the 2 sensory lines decussate at different heights.',
            },
            {
              q: 'Why is the MCA the commonest stroke territory, and what does its receipt add when the dominant hemisphere is struck?',
              solution: [
                'Setup: the claim is geometric, so argue from area and flow.',
                'Now the area: the MCA fans over the whole lateral convexity — the largest cortical expanse of the 3 territories.',
                'So the flow: it receives the lion’s share of the carotid inflow, and its signatures — face droop, arm drift, broken speech — are the ones the ward meets first.',
                'Check the dominant hemisphere: Broca and Wernicke (6.3) sit inside the MCA’s territory, so aphasia joins the weakness.',
                'Hence the MCA is the commonest by geometry, and its dominant-hemisphere receipt adds aphasia.',
              ],
              answer: 'Largest territory and the carotid inflow’s lion’s share make it the commonest; on the dominant hemisphere the receipt adds aphasia (6.3).',
            },
            {
              q: 'Price the aqueduct: why is aqueduct stenosis the classic obstructive register, and how does the skull’s age change the presentation?',
              solution: [
                'Setup: hydrocephalus is plumbing failure, so find the chain’s weakest segment.',
                'Now the calibre: the cerebral aqueduct is the narrowest link — the channel between tectum and tegmentum (6.2).',
                'So the block: a stenosis there swells the lateral ventricles and the 3rd behind it while the downstream spaces stay slack.',
                'Check the infant: the sutures have not closed, so the head grows and the fontanelle bulges — the skull spends the pressure as size.',
                'Check the adult: the fixed skull cannot stretch, so the surplus pays in pressure — headache, vomiting, papilloedema.',
                'Hence the narrowest link fails first: aqueduct stenosis is the classic obstruction, with the sutures versus the fixed skull pricing the presentation.',
              ],
              answer: 'The aqueduct is the chain’s narrowest link, so a stenosis there is the classic obstruction; the infant’s open sutures grow the head while the adult’s fixed skull pays in pressure.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the full register in one drill: for each of ACA, MCA and PCA give the surface, the strip and the receipt, tying the MCA’s receipt to the language areas.',
              solution: [
                'Setup: the register is 3 rows, so walk the homunculus from medial to lateral to occipital.',
                'Now the ACA: medial surface, the leg strip — contralateral lower limb weakness, leg more than arm.',
                'So the MCA: lateral convexity, the face and arm strips — the commonest territory, and in the dominant hemisphere aphasia, because Broca and Wernicke (6.3) sit there.',
                'Check the PCA: occipital lobe, the visual cortex — contralateral homonymous hemianopia, the same half of vision lost from both eyes.',
                'Check the closure: 3 arteries, 3 surfaces, 3 receipts — the register closes.',
                'Hence medial leg = ACA; lateral face and arm = MCA (aphasia if dominant, 6.3); occipital vision = PCA.',
              ],
              answer: 'ACA medial leg — lower limb weakness; MCA lateral face and arm — the commonest, aphasia if the dominant hemisphere (6.3); PCA occipital — homonymous hemianopia.',
            },
            {
              q: 'Trace the fluid end to end: the maker, the chain, the drain, and the balance that must hold.',
              solution: [
                'Setup: the fluid is a budget, so name source, route and sink.',
                'Now the source: the choroid plexus makes about 0.35 mL each minute — $0.35 \\times 1440 = 504 \\approx 500$ mL a day.',
                'So the route: lateral × 2 → Monro × 2 → 3rd → aqueduct → 4th → apertures × 3 → the subarachnoid space.',
                'Check the sink: the arachnoid granulations pass the fluid into the venous sinuses.',
                'Check the balance: production must equal absorption — a 0.1 mL drift is 144 mL a day on a 150 mL stock.',
                'Hence maker, chain, drain and balance: 500 mL a day through a 150 mL stock, renewed about 3.3 times, with no reserve tank.',
              ],
              answer: 'Choroid plexus (about 500 mL a day) → the ventricular chain → arachnoid granulations → venous sinuses; the balance closes at about 3.3 renewals of the 150 mL stock.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design a 3 step drill route that prices any stroke stem from the register alone; justify each step by a census.',
              solution: [
                'Setup: the route must re-derive, not recite, so each step must end in a count.',
                'Now step 1, the strip: read the deficit as a homunculus strip — leg, face and arm, or field — because each territory owns a strip.',
                'So step 2, the artery: match strip to vessel — medial leg to the ACA, lateral face and arm to the MCA (aphasia if dominant, 6.3), field to the PCA.',
                'Check step 3, the audit: ask whether the stem is cortical or brainstem — a crossed sensory receipt (Wallenberg) or a cranial-nerve pairing (6.2) reroutes the answer below the circle.',
                'Hence strip, artery, audit: a 3 step route that prices cortical stems from the homunculus and reroutes brainstem stems by the cross receipt.',
              ],
              answer: 'Read the strip, match the artery (ACA / MCA / PCA), then audit for the brainstem’s cross receipts — a 3 step route that prices any stroke stem.',
            },
            {
              q: 'Audit the crossings: list the decussations this chapter has priced and say what each one flips.',
              solution: [
                'Setup: the chapter’s signs flip at crossings, so gather them at their addresses.',
                'Now the motor crossing: the pyramidal decussation at the medulla’s lower end — the great majority of the corticospinal fibers swap sides (6.2), so motor signs flip there.',
                'So the body’s sensory crossing: the spinothalamic fibers cross 1 to 2 segments above entry (6.1), so cord-level pain and temperature loss reads contralaterally.',
                'Check the face’s line: the trigeminal pain and temperature fibers cross late, which is why the Wallenberg wedge reads crossed — the face on its own side, the body on the other.',
                'Check the fluid’s parallel: the ventricular chain prices by address, not by crossing — the aqueduct, the narrowest link, prints the flood upstream.',
                'Hence 3 crossings flip the chapter’s signs — pyramidal, spinothalamic, trigeminal — and the chain prices the fluid by address.',
              ],
              answer: 'The pyramidal decussation (motor signs flip), the spinothalamic crossing 1 to 2 segments above entry (body pain-temperature flips), and the late trigeminal crossing (the Wallenberg cross receipt) — with the ventricular chain pricing the flood by address.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the ring, the territories and the fluid, 5 items',
      items: [
        {
          q: 'In the classic drawing, the circle of Willis is formed by:',
          options: [
            '6 arteries — one for each territory fan',
            'seven arteries — the hexad plus the basilar tip',
            'eight arteries — four pairs with no communicating bridge',
            'ten arteries — every vessel at the base of the brain',
            '9 — 2 ACA + 1 ACOMM + 2 ICA + 2 PCOMM + 2 PCA',
          ],
          answer: 4,
          explain:
            'The ring closes at 9 named vessels — 2 anterior cerebral (A1) + 1 anterior communicating bridge + 2 internal carotids at their terminus + 2 posterior communicating + 2 posterior cerebral (P1): option (e). Why the wrong options fail: (a) counts the territory fans, not the vessels — the fans are 3, the vessels 9; (b) invents a hexad and wrongly adds the basilar, which feeds the ring from below but is inflow, not ring; (c) drops the single anterior communicating bridge that completes the ring’s front; (d) sweeps in inflow vessels that never join the ring itself. The honest census carries its own clause: the classic complete ring appears in only about 1 third of people.',
        },
        {
          q: 'The commonest stroke territory, and its classic receipt, are:',
          options: [
            'ACA — contralateral homonymous hemianopia',
            'PCA — contralateral lower limb weakness',
            'PCA — face and arm weakness with aphasia',
            'MCA — contralateral face and arm weakness, aphasia if the dominant hemisphere is struck',
            'ACA — dysphagia and hoarseness',
          ],
          answer: 3,
          explain:
            'The MCA serves the lateral convexity — the largest cortical expanse and the carotid inflow’s lion’s share — so it is the commonest stroke territory, and its receipt is contralateral face and arm weakness with aphasia when the dominant hemisphere (6.3) is struck: option (d). Why the wrong options fail: (a) attaches the PCA’s visual receipt to the ACA’s medial strip; (b) prices the leg — the ACA’s strip — to the PCA’s occipital territory; (c) gives the MCA’s receipt to the wrong territory; (e) names the Wallenberg wedge’s spoken sign, a brainstem receipt with no owner among the circle’s convexity branches. The homunculus sorts all of them: leg = ACA, face and arm = MCA, vision = PCA.',
        },
        {
          q: 'A stem gives right facial pain and temperature loss, LEFT body pain and temperature loss, dysphagia with hoarseness, a right Horner’s, vertigo and nystagmus. The territory is:',
          options: [
            'the ACA’s medial strip',
            'the MCA’s lateral convexity',
            'the lateral medulla — the PICA/vertebral wedge (Wallenberg’s)',
            'the PCA’s occipital lobe',
            'the cerebral aqueduct — an obstructive hydrocephalus',
          ],
          answer: 2,
          explain:
            'The receipt is Wallenberg’s lateral medullary syndrome — the PICA/vertebral wedge: ipsilateral facial pain and temperature loss, contralateral body pain and temperature loss, dysphagia and hoarseness from the nucleus ambiguus, an ipsilateral Horner’s, and vertigo with nystagmus: option (c). Why the wrong options fail: (a) and (b) are cortical territories — their receipts are weakness in a strip, not a crossed sensory split with cranial-nerve signs; (d) prints a homonymous hemianopia and little else; (e) is the fluid’s failure — swollen ventricles, not a medullary wedge. The cross is the giveaway: the face’s fibers have not crossed at medullary height while the body’s crossed 1 to 2 segments above entry (6.1).',
        },
        {
          q: 'The CSF register reads:',
          options: [
            'made 150 mL a day, held 504 mL, renewed 0.35 times a day',
            'made about 1440 mL a day, held about 500 mL, renewed about 3 times a day',
            'made about 500 mL a day, held about 150 mL, renewed about 3.3 times a day',
            'made 144 mL a day, held 1440 mL, renewed 35 times a day',
            'made 3.3 mL each minute, held 504 mL, renewed 144 times a day',
          ],
          answer: 2,
          explain:
            'The choroid plexus makes 0.35 mL each minute; over the 1440 minutes of a day that is $0.35 \\times 1440 = 504 \\approx 500$ mL; the system holds about 150 mL; and $500 / 150 \\approx 3.3$ renewals a day: option (c). Why the wrong options fail: (a) swaps the stock with the flow and turns the rate into a turnover; (b) inflates the day’s flow to the minutes count and invents a single renewal; (d) prices the drift as the flow and the minutes as the stock; (e) reads the turnover as a per-minute rate and doubles the stock. The honest line is one breath: 0.35 a minute, 504 ≈ 500 a day, 150 held, about 3.3 renewals.',
        },
        {
          q: 'The classic obstructive site of hydrocephalus is the cerebral aqueduct, because:',
          options: [
            'the lateral ventricles are the largest spaces and fail first',
            'the aqueduct is the narrowest link in the ventricular chain',
            'the arachnoid granulations never close and never fail',
            'the subarachnoid space is too wide to obstruct',
            'the choroid plexus cannot reduce its rate',
          ],
          answer: 1,
          explain:
            'The chain runs lateral × 2 → Monro × 2 → 3rd → aqueduct → 4th → apertures × 3 → the subarachnoid space, and the aqueduct — the channel between tectum and tegmentum (6.2) — is its narrowest link, so a stenosis there is the classic obstruction, swelling the lateral ventricles and the 3rd behind it: option (b). Why the wrong options fail: (a) confuses size with vulnerability — the lateral ventricles swell because they sit upstream of the block; (c) is false — the granulations can fail to drain, and that failure floods everywhere; (d) is exactly backwards, since pus or blood in the wide space is a real obstruction; (e) misprices the flood — though a drift of just 0.1 mL each minute would add 144 mL a day.',
        },
      ],
    },
  ],
}
