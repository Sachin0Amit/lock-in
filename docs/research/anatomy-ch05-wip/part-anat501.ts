import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 5.1 · The Foramina’s Honesty by Drill — seat A
   Vivid palette + svg helpers, all prefixed anat5A (collision-safe).
   The skull base read as 3 terraces, 12 named openings, every cargo counted.
   ================================================================ */

const anat5APAL = {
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

const anat5AFONT = 'system-ui, sans-serif'

function anat5ASvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5AFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5APAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5ATxt(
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
  const fill = opts.fill ?? anat5APAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5ALine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5ADot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5AArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat5ARrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5ALabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5ARrect(x, y - 15, wBox, 22, 11, anat5APAL.tintB, color, 1.4) +
    anat5ATxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat5AFig1(o: { aria: string }): string {
  const W = 820
  const H = 540
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the skull base read as 3 terraces, all 12 named openings placed', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 52, 700, 118, 10, anat5APAL.tintB, anat5APAL.structure, 1.6))
  p.push(anat5ARrect(60, 186, 700, 170, 10, anat5APAL.tintA, anat5APAL.teal, 1.6))
  p.push(anat5ARrect(60, 372, 700, 118, 10, anat5APAL.tintB, anat5APAL.conn, 1.6))
  p.push(anat5ATxt(80, 78, 'ANTERIOR CRANIAL FOSSA', { size: 12, fill: anat5APAL.structure, bold: true }))
  p.push(anat5ATxt(740, 78, '1 door', { size: 12.5, fill: anat5APAL.structure, anchor: 'end', bold: true }))
  p.push(anat5ADot(300, 112, 5, anat5APAL.structure))
  p.push(anat5ATxt(318, 116, 'cribriform plate (CN I)', { size: 11.5, fill: anat5APAL.ink }))
  p.push(anat5ATxt(318, 132, 'about 20 olfactory filaments', { size: 10, fill: anat5APAL.tealInk }))
  p.push(anat5ATxt(80, 212, 'MIDDLE CRANIAL FOSSA', { size: 12, fill: anat5APAL.teal, bold: true }))
  p.push(anat5ATxt(740, 212, '7 doors', { size: 12.5, fill: anat5APAL.teal, anchor: 'end', bold: true }))
  p.push(anat5ADot(120, 248, 5, anat5APAL.teal))
  p.push(anat5ATxt(120, 268, 'optic canal', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(120, 283, 'CN II · ophthalmic artery', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(300, 248, 5, anat5APAL.teal))
  p.push(anat5ATxt(300, 268, 'superior orbital fissure', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(300, 283, 'III IV V1 VI · 1 vein', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(480, 248, 5, anat5APAL.teal))
  p.push(anat5ATxt(480, 268, 'foramen rotundum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(480, 283, 'V2 alone', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(655, 248, 5, anat5APAL.teal))
  p.push(anat5ATxt(655, 268, 'foramen ovale', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(655, 283, 'V3 + 3 companions', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(170, 318, 5, anat5APAL.teal))
  p.push(anat5ATxt(170, 338, 'foramen spinosum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(170, 352, 'middle meningeal artery · nervus spinosus', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(400, 318, 5, anat5APAL.teal))
  p.push(anat5ATxt(400, 338, 'foramen lacerum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(400, 352, '0 through · carotid rides the roof', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(600, 318, 5, anat5APAL.teal))
  p.push(anat5ATxt(600, 338, 'carotid canal', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(600, 352, '1 artery · sympathetic plexus', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(80, 398, 'POSTERIOR CRANIAL FOSSA', { size: 12, fill: anat5APAL.conn, bold: true }))
  p.push(anat5ATxt(740, 398, '4 doors', { size: 12.5, fill: anat5APAL.conn, anchor: 'end', bold: true }))
  p.push(anat5ADot(140, 432, 5, anat5APAL.conn))
  p.push(anat5ATxt(140, 452, 'internal acoustic meatus', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(140, 466, 'VII · VIII · labyrinthine artery', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(330, 432, 5, anat5APAL.conn))
  p.push(anat5ATxt(330, 452, 'jugular foramen', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(330, 466, 'IX · X · XI · 2 sinuses', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(520, 432, 5, anat5APAL.conn))
  p.push(anat5ATxt(520, 452, 'hypoglossal canal', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(520, 466, 'CN XII', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ADot(660, 432, 5, anat5APAL.conn))
  p.push(anat5ATxt(660, 452, 'foramen magnum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(660, 466, '4 families', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 506, 'read the register: 1 + 7 + 4 = 12 doors, each with a counted cargo', { size: 11.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

function anat5AFig2(o: { aria: string }): string {
  const W = 820
  const H = 520
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the orbit’s harvest: what the fissure and the canal deliver', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(40, 80, 250, 320, 10, anat5APAL.paper, anat5APAL.teal, 1.6))
  p.push(anat5ATxt(165, 108, 'MIDDLE FOSSA DOORS', { size: 12, fill: anat5APAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(58, 150, 214, 26, 13, anat5APAL.tintB, anat5APAL.teal, 1.4))
  p.push(anat5ATxt(165, 167, 'superior orbital fissure', { size: 11, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(58, 230, 214, 26, 13, anat5APAL.tintA, anat5APAL.conn, 1.4))
  p.push(anat5ATxt(165, 247, 'optic canal', { size: 11, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat5AArrow(272, 163, 556, 185, anat5APAL.teal, 2.2))
  p.push(anat5ATxt(410, 150, '4 nerves + 1 vein', { size: 11.5, fill: anat5APAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat5AArrow(272, 243, 556, 255, anat5APAL.conn, 2.2))
  p.push(anat5ATxt(410, 225, '2 primary structures', { size: 11.5, fill: anat5APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(560, 80, 210, 320, 10, anat5APAL.paper, anat5APAL.accent, 1.8))
  p.push(anat5ATxt(665, 108, 'THE ORBIT', { size: 12, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(665, 150, 'via the fissure:', { size: 10.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(665, 172, 'III · IV · V1 · VI', { size: 12.5, fill: anat5APAL.tealInk, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(665, 192, 'superior ophthalmic vein', { size: 10.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(665, 240, 'via the canal:', { size: 10.5, fill: anat5APAL.conn, anchor: 'middle' }))
  p.push(anat5ATxt(665, 262, 'CN II', { size: 12.5, fill: anat5APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(665, 282, 'ophthalmic artery', { size: 10.5, fill: anat5APAL.conn, anchor: 'middle' }))
  p.push(anat5ALine(590, 315, 740, 315, anat5APAL.sep, 1.4))
  p.push(anat5ATxt(665, 345, '1 orbit', { size: 13, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(665, 372, 'fed by the pair', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(410, 470, 'the orbit is fed by the fissure + canal pair — read the deliveries as 1 census', { size: 11.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

function anat5AFig3(o: { aria: string }): string {
  const W = 820
  const H = 540
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the scalp in section: 5 layers and the danger space', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(90, 56, 430, 64, 8, anat5APAL.paper, anat5APAL.structure, 1.8))
  p.push(anat5ATxt(110, 92, '1 · skin', { size: 12, fill: anat5APAL.structure, bold: true }))
  p.push(anat5ARrect(90, 130, 430, 64, 8, anat5APAL.paper, anat5APAL.teal, 1.8))
  p.push(anat5ATxt(110, 166, '2 · dense connective tissue', { size: 12, fill: anat5APAL.teal, bold: true }))
  p.push(anat5ARrect(90, 204, 430, 64, 8, anat5APAL.paper, anat5APAL.mid, 1.8))
  p.push(anat5ATxt(110, 240, '3 · aponeurosis (the galea)', { size: 12, fill: anat5APAL.mid, bold: true }))
  p.push(anat5ARrect(90, 278, 430, 64, 8, anat5APAL.tintA, anat5APAL.warn, 2.2))
  p.push(anat5ATxt(110, 314, '4 · loose areolar tissue', { size: 12, fill: anat5APAL.warn, bold: true }))
  p.push(anat5ARrect(90, 352, 430, 64, 8, anat5APAL.paper, anat5APAL.conn, 1.8))
  p.push(anat5ATxt(110, 388, '5 · pericranium', { size: 12, fill: anat5APAL.conn, bold: true }))
  p.push(anat5ALine(545, 88, 545, 236, anat5APAL.ink, 1.4))
  p.push(anat5ATxt(560, 120, 'layers 1 to 3:', { size: 11.5, fill: anat5APAL.ink, bold: true }))
  p.push(anat5ATxt(560, 140, 'the firm cap', { size: 11, fill: anat5APAL.ink }))
  p.push(anat5ATxt(560, 300, 'layer 4:', { size: 11.5, fill: anat5APAL.warn, bold: true }))
  p.push(anat5ATxt(560, 320, 'the danger space', { size: 11.5, fill: anat5APAL.warn, bold: true }))
  p.push(anat5ATxt(560, 340, 'spreads without septa', { size: 10.5, fill: anat5APAL.ink }))
  p.push(anat5ATxt(560, 376, 'layer 5:', { size: 11.5, fill: anat5APAL.conn, bold: true }))
  p.push(anat5ATxt(560, 396, 'the bone’s own coat', { size: 10.5, fill: anat5APAL.ink }))
  p.push(anat5ARrect(90, 436, 430, 36, 6, anat5APAL.tintB, anat5APAL.inkOnPaper, 1.6))
  p.push(anat5ATxt(305, 458, 'the vault of the skull', { size: 11, fill: anat5APAL.inkOnPaper, anchor: 'middle' }))
  p.push(anat5AArrow(200, 344, 200, 505, anat5APAL.warn, 2.2))
  p.push(anat5ATxt(218, 492, 'a valveless emissary vein', { size: 10.5, fill: anat5APAL.warn }))
  p.push(anat5ATxt(218, 510, 'tracks inward through the vault', { size: 10.5, fill: anat5APAL.warn }))
  p.push(anat5ATxt(410, 522, 'the danger space is the only layer whose veins cross the vault', { size: 11, fill: anat5APAL.tealInk, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

function anat5AFig4(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the lacerum honesty panel: 0 through, 1 rider above', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 84, 'the internal carotid crosses only the roof', { size: 11.5, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ALine(240, 100, 580, 100, anat5APAL.accent, 3))
  p.push(anat5ADot(240, 100, 4, anat5APAL.accent))
  p.push(anat5ADot(580, 100, 4, anat5APAL.accent))
  p.push(`<circle cx="380" cy="230" r="110" fill="${anat5APAL.tintA}" stroke="${anat5APAL.conn}" stroke-width="2.4"/>`)
  p.push(`<circle cx="380" cy="230" r="78" fill="${anat5APAL.tintB}" stroke="${anat5APAL.sep}" stroke-width="1.4" stroke-dasharray="6 5"/>`)
  p.push(anat5ATxt(380, 222, 'cartilage plug', { size: 13, fill: anat5APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(380, 242, 'in life', { size: 11, fill: anat5APAL.conn, anchor: 'middle' }))
  p.push(anat5ATxt(150, 240, '0', { size: 60, fill: anat5APAL.warn, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(150, 272, 'structures pass', { size: 11.5, fill: anat5APAL.warn, anchor: 'middle' }))
  p.push(anat5ATxt(150, 290, 'through the floor', { size: 11.5, fill: anat5APAL.warn, anchor: 'middle' }))
  p.push(anat5ATxt(680, 140, '1 rider', { size: 13, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(680, 158, 'above, never within', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(680, 230, 'foramen lacerum', { size: 12.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(680, 250, 'between the other doors', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(680, 268, 'of the middle terrace', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ATxt(410, 420, 'honest door: 0 through and 1 rider above — the census dissolves the trap', { size: 11, fill: anat5APAL.tealInk, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

function anat5ASol1(o: { aria: string }): string {
  const W = 820
  const H = 470
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the terrace census drawn: 1 + 7 + 4 = 12', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 60, 220, 34, 8, anat5APAL.tintB, anat5APAL.structure, 1.6))
  p.push(anat5ATxt(170, 82, 'ANTERIOR: 1 DOOR', { size: 12, fill: anat5APAL.structure, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 110, 220, 120, 8, anat5APAL.paper, anat5APAL.structure, 1.6))
  p.push(anat5ATxt(170, 140, 'cribriform plate', { size: 11.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(170, 162, 'CN I', { size: 10.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(170, 182, 'about 20 filaments', { size: 10.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ARrect(300, 60, 220, 34, 8, anat5APAL.tintA, anat5APAL.teal, 1.6))
  p.push(anat5ATxt(410, 82, 'MIDDLE: 7 DOORS', { size: 12, fill: anat5APAL.teal, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(300, 110, 220, 190, 8, anat5APAL.paper, anat5APAL.teal, 1.6))
  p.push(anat5ATxt(410, 134, 'optic canal', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 147, 'CN II + ophthalmic artery', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 158, 'superior orbital fissure', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 171, 'III IV V1 VI + 1 vein', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 182, 'rotundum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 195, 'V2 alone', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 206, 'ovale', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 219, 'V3 + 3 companions', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 230, 'spinosum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 243, 'middle meningeal + nervus spinosus', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 254, 'lacerum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 267, '0 through · 1 rider above', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(410, 278, 'carotid canal', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 291, '1 artery + sympathetic plexus', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ARrect(540, 60, 220, 34, 8, anat5APAL.tintB, anat5APAL.conn, 1.6))
  p.push(anat5ATxt(650, 82, 'POSTERIOR: 4 DOORS', { size: 12, fill: anat5APAL.conn, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(540, 110, 220, 190, 8, anat5APAL.paper, anat5APAL.conn, 1.6))
  p.push(anat5ATxt(650, 140, 'internal acoustic meatus', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(650, 157, 'VII + VIII + labyrinthine artery', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(650, 174, 'jugular foramen', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(650, 191, 'IX · X · XI + 2 sinuses', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(650, 208, 'hypoglossal canal', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(650, 225, 'CN XII', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ATxt(650, 242, 'foramen magnum', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(650, 259, '4 families', { size: 9.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(anat5ARrect(240, 340, 340, 44, 8, anat5APAL.tintA, anat5APAL.accent, 1.8))
  p.push(anat5ATxt(410, 367, '1 + 7 + 4 = 12 named openings', { size: 13, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 440, 'the fossa tells the door; the door tells the cargo', { size: 11, fill: anat5APAL.tealInk, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

function anat5ASol2(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the ovale door: V3 with 3 companions', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 96, 190, 26, 13, anat5APAL.tintB, anat5APAL.teal, 1.6))
  p.push(anat5ATxt(155, 113, 'V3 · mandibular', { size: 11.5, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 150, 240, 26, 13, anat5APAL.tintB, anat5APAL.mid, 1.6))
  p.push(anat5ATxt(180, 167, 'accessory meningeal artery', { size: 11.5, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 204, 220, 26, 13, anat5APAL.tintB, anat5APAL.teal, 1.6))
  p.push(anat5ATxt(170, 221, 'lesser petrosal nerve', { size: 11.5, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat5ARrect(60, 258, 200, 26, 13, anat5APAL.tintA, anat5APAL.conn, 1.6))
  p.push(anat5ATxt(160, 275, 'emissary veins', { size: 11.5, fill: anat5APAL.inkOnPaper, anchor: 'middle', bold: true }))
  p.push(anat5AArrow(250, 109, 502, 195, anat5APAL.teal, 2.2))
  p.push(anat5AArrow(300, 163, 502, 215, anat5APAL.mid, 2.2))
  p.push(anat5AArrow(280, 217, 502, 240, anat5APAL.tealInk, 2.2))
  p.push(anat5AArrow(260, 271, 502, 262, anat5APAL.conn, 2.2))
  p.push(`<circle cx="590" cy="230" r="90" fill="${anat5APAL.tintA}" stroke="${anat5APAL.accent}" stroke-width="2.4"/>`)
  p.push(anat5ATxt(590, 215, 'foramen', { size: 12.5, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(590, 235, 'ovale', { size: 12.5, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(590, 262, '4 arrivals at 1 door', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  p.push(anat5ARrect(60, 340, 700, 50, 8, anat5APAL.tintB, anat5APAL.accent, 1.6))
  p.push(anat5ATxt(410, 362, 'the census: V3 + the accessory meningeal + the lesser petrosal + the emissary veins', { size: 11.5, fill: anat5APAL.accent, anchor: 'middle', bold: true }))
  p.push(anat5ATxt(410, 381, '1 door, 4 arrivals — name the nerve first, then count the 3 companions', { size: 10.5, fill: anat5APAL.ink, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

function anat5ASol3(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat5ATxt(410, 26, 'the jugular foramen in cross section: 3 nerves and 2 sinuses', { size: 13.5, fill: anat5APAL.ink, anchor: 'middle', bold: true }))
  p.push(`<ellipse cx="410" cy="240" rx="250" ry="140" fill="${anat5APAL.paper}" stroke="${anat5APAL.teal}" stroke-width="2.4"/>`)
  p.push(anat5ADot(310, 175, 7, anat5APAL.structure))
  p.push(anat5ATxt(325, 180, 'IX', { size: 12.5, fill: anat5APAL.ink, bold: true }))
  p.push(anat5ADot(290, 240, 7, anat5APAL.mid))
  p.push(anat5ATxt(305, 245, 'X', { size: 12.5, fill: anat5APAL.ink, bold: true }))
  p.push(anat5ADot(310, 305, 7, anat5APAL.accent))
  p.push(anat5ATxt(325, 310, 'XI', { size: 12.5, fill: anat5APAL.ink, bold: true }))
  p.push(`<ellipse cx="520" cy="200" rx="72" ry="27" fill="${anat5APAL.tintA}" stroke="${anat5APAL.tealInk}" stroke-width="1.6"/>`)
  p.push(anat5ATxt(520, 204, 'inferior petrosal sinus', { size: 10, fill: anat5APAL.tealInk, anchor: 'middle' }))
  p.push(`<ellipse cx="520" cy="285" rx="72" ry="27" fill="${anat5APAL.tintB}" stroke="${anat5APAL.conn}" stroke-width="1.6"/>`)
  p.push(anat5ATxt(520, 289, 'sigmoid sinus', { size: 10, fill: anat5APAL.conn, anchor: 'middle' }))
  p.push(anat5ATxt(80, 150, 'the trio exits:', { size: 11.5, fill: anat5APAL.structure, bold: true }))
  p.push(anat5ATxt(80, 170, 'IX · X · XI', { size: 11, fill: anat5APAL.ink }))
  p.push(anat5ATxt(80, 215, 'the pair drains:', { size: 11.5, fill: anat5APAL.tealInk, bold: true }))
  p.push(anat5ATxt(80, 235, 'inferior petrosal', { size: 11, fill: anat5APAL.ink }))
  p.push(anat5ATxt(80, 253, 'sigmoid', { size: 11, fill: anat5APAL.ink }))
  p.push(anat5ATxt(410, 445, '3 nerves out, 2 sinuses through — 1 door, 5 passengers', { size: 11.5, fill: anat5APAL.tealInk, anchor: 'middle' }))
  return anat5ASvg(W, H, o.aria, p.join(''))
}

export const lessonAnat501: Lesson = {
  id: 'anat-the-foraminas-honesty-by-drill',
  number: '5.1',
  title: 'The Foramina’s Honesty by Drill',
  concepts: [
    'skull base foramina',
    'anterior cranial fossa',
    'middle cranial fossa',
    'posterior cranial fossa',
    'superior orbital fissure',
    'scalp layers',
  ],
  objectives: [
    'Read the skull base as 3 terraces and place all 12 named openings on them.',
    'Price the anterior terrace: the cribriform plate’s about 20 olfactory filaments and the CSF rhinorrhoea its fragility buys.',
    'Recount the middle terrace’s 7 doors — the optic pair, the fissure’s 4 nerves and 1 vein, rotundum, ovale, spinosum, lacerum and the carotid canal.',
    'Recount the posterior terrace’s 4 doors — the meatus, the jugular trio and its 2 sinuses, the hypoglossal canal and the magnum’s 4 families.',
    'Stack the scalp’s 5 layers and derive the danger space’s emissary route to the vault.',
  ],
  prerequisites: ['anat-the-femoral-triangle-and-the-lower-limb-core'],
  blocks: [
    {
      kind: 'para',
      text:
        'The skull base is anatomy’s honest map, and this lesson reads it by drill. Turn the calvaria over and the floor arranges itself into 3 shallow pools — the anterior, middle and posterior cranial fossae — stepped like 3 terraces descending toward the foramen magnum. Across those terraces lie 12 named openings, and every one of them carries a countable cargo: nerves in twos, threes and fours, arteries in ones and twos, venous sinuses in pairs, and one door that honestly carries nothing at all. The census is short enough to recite in a breath and exact enough to be examined on, which is why the examiners return to it so faithfully — and why this lesson ends in drills until the register reads itself.',
    },
    {
      kind: 'para',
      text:
        'A map earns the word honest when its legend never lies, and the skull base’s legend is a register: each door is named, each door is counted, and each door’s cargo can be priced against what injury there costs. Read the register once with this lesson and the drill set at the end will do the rest. The journey’s prerequisite is lesson 4.4, The Femoral Triangle and the Lower-Limb Core — the same habit of doors and cargoes, now carried upward from the groin to the head.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the cranial fossae',
      text:
        '*The cranial fossae* are said to be the 3 stepped depressions of the skull base’s internal surface — anterior, middle and posterior — each lodging its portion of the brain and each pierced by a counted set of openings. The census is the point: 1 door in the anterior terrace, 7 in the middle, 4 in the posterior — 12 named openings in all, every one with a registerable cargo.',
    },
    { kind: 'heading', text: 'The base read as a map' },
    {
      kind: 'para',
      text:
        'Read the base the way a surveyor reads a hillside: from the top terrace down. The anterior cranial fossa sits highest and holds the frontal lobes; the middle cranial fossa spreads widest and cradles the temporal lobes with the pituitary seated between its wings; the posterior cranial fossa drops lowest, floored by the foramen magnum, and carries the cerebellum and brainstem. The terraces are not decoration — the height orders the cargoes, because each door exists exactly where its cargo must cross. A nerve bound for the nose rises no higher than the anterior terrace; a vessel bound for the face cannot leave below the middle one.',
    },
    {
      kind: 'para',
      text:
        'The register closes cleanly. The anterior fossa holds 1 named opening: the foramina of the cribriform plate. The middle fossa holds 7 of them: the optic canal, the superior orbital fissure, the foramen rotundum, the foramen ovale, the foramen spinosum, the foramen lacerum and the carotid canal. The posterior fossa holds 4: the internal acoustic meatus, the jugular foramen, the hypoglossal canal and the foramen magnum. Count the columns — 1, then 7, then 4 — and the sum closes at 12 named openings, no door doubled and none forgotten. That closure is the lesson’s first discipline: a register that sums is a register that can be audited under exam pressure.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The skull base as 3 terraces with all 12 named openings placed: the anterior terrace’s 1 door, the middle terrace’s 7 doors, the posterior terrace’s 4 doors.',
      svg: anat5AFig1({ aria: 'the skull base as 3 terraces with the 12 named openings placed and counted by fossa' }),
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why counting beats memorising',
      text:
        'A list of 12 doors memorised by rote decays; a census of 1 + 7 + 4 re-derives itself at the desk. Fix the 3 terraces first, then let each terrace hand you its doors in order of height, then price each door’s cargo. Every exam stem on the skull base is answered by the same move — name the terrace, name the door, price the cargo — and the drill set at this lesson’s end rehearses nothing else.',
    },
    { kind: 'heading', text: 'The anterior terrace' },
    {
      kind: 'para',
      text:
        'The anterior fossa holds 1 named opening and pays for its economy with fragility. The opening is the cribriform plate of the ethmoid, a sieve of bone in the roof of the nasal cavity, and its cargo is CN I: the olfactory filaments, about 20 bundles of unmyelinated axons that pierce the sieve to reach the mucosa below. Because the plate is thin, sieved and wedged between the frontal lobes above and the nasal cavity below, it is the skull base’s weakest floor — and the only door the anterior terrace owns. The other walls of the fossa are sturdy orbital plates of frontal bone; the honesty of the census is that the one hole sits where the one job — smell — demands it.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'CSF rhinorrhoea, priced at the sieve',
      text:
        'A fracture across the anterior fossa tears the sieve and the dura with it: cerebrospinal fluid then leaks through the cribriform plate into the nose — CSF rhinorrhoea, a clear watery drip, often with a halo sign on the dressing. It is a walking meningitis risk, and the route is exactly the census: the only door of the anterior terrace, running the wrong way. A shearing injury here can also strip the filaments — anosmia priced at the same door.',
    },
    {
      kind: 'derivation',
      title: 'Why the anterior terrace owns exactly one door',
      statement:
        'Derive the count from the terrace’s jobs instead of memorising it: the anterior fossa is roofed by frontal bone, floored by orbital plates, and its floor must let exactly one kind of fibre cross.',
      steps: [
        { label: 'The cargo that must cross', explanation: 'The olfactory filaments are peripheral axons: they grow upward from the mucosa of the nose, and about 20 of their bundles must pierce the floor to reach the olfactory bulbs on the inferior surface of the frontal lobes. No other structure needs to cross between nose and anterior fossa.' },
        { label: 'The floor that pays', explanation: 'To let axons through, the ethmoid thins into a sieve — the cribriform plate — its many tiny foramina counted as 1 named opening. Every other part of the floor can stay solid orbital plate, because nothing else must pass.' },
        { label: 'The price of the sieve', explanation: 'A sieve is weak where it is sieved: the plate is the base’s thinnest floor, sheared by frontal blows and pierced by fracture fragments, and the dura adheres tightly here so it tears with the bone.' },
        { label: 'The census that results', explanation: 'One job, one door: the anterior terrace holds 1 opening because only CN I must cross it, and the door’s fragility is the same fact stated structurally.' },
      ],
      result: 'The anterior fossa holds 1 opening — the cribriform plate — because only the olfactory filaments must cross it; the sieve that lets them through is the skull base’s weakest floor, and CSF rhinorrhoea is the census run backwards.',
    },
    { kind: 'heading', text: 'The middle terrace, seven doors' },
    {
      kind: 'para',
      text:
        'The middle cranial fossa is the register’s crowded terrace: the middle fossa holds 7 of them, the busiest share of the 12 named openings. From front to back the doors read — the optic canal, the superior orbital fissure, the foramen rotundum, the foramen ovale, the foramen spinosum, the foramen lacerum and the carotid canal — and they are not scattered at random. The first 2 serve the orbit, the next 3 serve the trigeminal nerve’s divisions and the dura, the lacerum carries nothing, and the carotid canal serves the brain’s great inflow. Drill the doors in this order and each new door is a small variation on the last.',
    },
    {
      kind: 'para',
      text:
        'The optic canal is the orbit’s private doorway in the lesser wing of the sphenoid, and its census is 2 primary structures: CN II, the optic nerve with its dural sheath, and the ophthalmic artery, the eye’s entire arterial supply, riding beneath the nerve. Two structures, one canal, no companions — and the tightness is surgical: an optic nerve sheath here has no room to swell, which is why vision fails early when pressure rises at this door.',
    },
    {
      kind: 'para',
      text:
        'The superior orbital fissure is the orbit’s front hall — a cleft between the greater and lesser wings of the sphenoid — and it delivers the fissure’s famous census: 4 nerves and 1 vein. The nerves are III, IV, V1 and VI — the oculomotor, the trochlear, the ophthalmic division of the trigeminal and the abducens — every mover of the eye plus the eye’s sensory branch; the vein is the superior ophthalmic, the orbit’s chief venous outflow, leaving by the same door. Count them as one register — 4 nerves, 1 vein, 1 door — the cargo that feeds the orbit’s contents, priced again when the section turns to the orbit itself.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The orbit’s harvest: the superior orbital fissure delivers 4 nerves (III, IV, V1, VI) and 1 vein; the optic canal delivers 2 primary structures — 1 orbit fed by the fissure + canal pair.',
      svg: anat5AFig2({ aria: 'the orbit receiving 4 nerves and 1 vein from the superior orbital fissure and 2 primary structures from the optic canal' }),
    },
    {
      kind: 'para',
      text:
        'The trigeminal doors follow in descending order of division. The foramen rotundum, small and round in the greater wing, carries V2 alone — the maxillary division, bound for the pterygopalatine fossa and the cheek: no artery, no vein, one nerve. The foramen ovale, larger and oval, carries V3 with 3 companions: the mandibular division itself, then the accessory meningeal artery, the lesser petrosal nerve and the emissary veins — 4 arrivals at 1 door. The OVALE census is a drill favourite precisely because the ovale is the register’s one door where a nerve arrives with a mixed bag: name the nerve first, then count the companions in threes.',
    },
    {
      kind: 'para',
      text:
        'The foramen spinosum is the smallest door of the seven and the one with the sharpest price. Its cargo is 1 artery and 1 nerve: the middle meningeal artery — the dura’s great supply — and the nervus spinosus, a recurrent meningeal branch of V3 that returns with the artery. The artery climbs between dura and bone, grooving the vault as it goes, and a blow to the side of the head can tear it there: an epidural haematoma, the arterial bleed between skull and dura that can compress the cortex within the hour.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The lucid interval, priced at the spinosum',
      text:
        'The classic epidural story is a middle meningeal tear: a blow to the temple, a brief lucid interval, then rapid drowsiness as the arterial bleed expands between dura and bone. The door is the foramen spinosum, the artery is the middle meningeal, and the drill is surgical — the burr-hole route runs exactly back along the artery’s groove. Say the whole chain in one line: spinosum → middle meningeal artery → epidural haematoma → the lucid interval.',
    },
    {
      kind: 'para',
      text:
        'Foramen lacerum is the register’s honesty panel: in life it carries 0 structures. The door sits at the sphenoid’s root between the other openings, and its floor is filled by fibrocartilage — a plug, not a passageway. The structure students wrongly credit to it, the internal carotid artery, does not pass through it at all: the artery leaves its own canal above and merely crosses the lacerum’s roof — 1 rider above a door that honestly admits none. Exam papers love the trap; the census dissolves it: nothing through, one over.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The lacerum honesty panel: 0 structures pass through the cartilage-filled door, and the internal carotid crosses only its roof — 1 rider above, none within.',
      svg: anat5AFig4({ aria: 'the foramen lacerum panel with a cartilage filled door, 0 structures through and the internal carotid crossing above the roof' }),
    },
    {
      kind: 'para',
      text:
        'The carotid canal closes the terrace with the brain’s own supply line. Its cargo is 1 artery and its fellow traveller: the internal carotid artery, entering the temporal bone and climbing its S-shaped carotid siphon through the cavernous sinus, accompanied by the sympathetic plexus — the internal carotid plexus of postganglionic fibres that will ride the artery to the eye. Lose the plexus and the pupil falls; lose the artery and the brain’s inflow is cut at the neck of its own door. The canal is also the route by which infection can crawl from the middle ear toward the cavernous sinus — one more census line a surgeon reads.',
    },
    {
      kind: 'formula',
      name: 'The terrace census',
      latex: '\\text{doors} = 1 + 7 + 4 = 12',
      note: 'The anterior fossa holds 1 (the cribriform plate); the middle holds 7 (optic canal, fissure, rotundum, ovale, spinosum, lacerum, carotid canal); the posterior holds 4 (meatus, jugular, hypoglossal, magnum). The sum closes at 12 named openings.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The middle terrace’s 7 doors: each door, its cargo and the price of injury.',
      head: ['Door', 'Cargo', 'Price of injury'],
      rows: [
        ['optic canal', '2 primary: CN II and the ophthalmic artery', 'vision fails early — no room for the sheath to swell'],
        ['superior orbital fissure', '4 nerves (III, IV, V1, VI) + 1 vein (superior ophthalmic)', 'a frozen orbit: eye immobile, sensory loss, outflow choked'],
        ['foramen rotundum', 'V2 alone', 'numb cheek — maxillary territory'],
        ['foramen ovale', 'V3 + 3 companions (accessory meningeal, lesser petrosal, emissary veins)', 'jaw sensory and motor loss; the drill needle’s road to the trigeminal cave'],
        ['foramen spinosum', '1 artery (middle meningeal) + 1 nerve (nervus spinosus)', 'epidural haematoma — the lucid interval'],
        ['foramen lacerum', '0 structures; the carotid crosses only its roof (1 rider)', 'the classic false answer — honest doors admit none'],
        ['carotid canal', '1 artery (internal carotid) + the sympathetic plexus', 'brain inflow cut; a drooping pupil from a lost plexus'],
      ],
    },
    { kind: 'heading', text: 'The posterior terrace, four doors' },
    {
      kind: 'para',
      text:
        'The posterior fossa holds 4 doors, and the census turns to hearing, swallowing and the spinal cord. The internal acoustic meatus, punched in the petrous temporal bone, carries 2 nerves and 1 artery: CN VII and CN VIII — the facial nerve and the vestibulocochlear nerve — plus the labyrinthine artery, the inner ear’s sole arterial supply. The meatus is a tight canal with no collateral circulation, which is why a labyrinthine artery infarct means sudden unilateral deafness and why a facial nerve tumour announces itself early at this door.',
    },
    {
      kind: 'para',
      text:
        'The jugular foramen is the terrace’s great shared hall at the skull’s side, and its census is 3 nerves and 2 sinuses. The nerves are IX, X and XI — glossopharyngeal, vagus and accessory — the swallow-and-voice trio leaving together; the sinuses are the inferior petrosal sinus, draining the cavernous sinus’s lower end, and the sigmoid sinus, the brain’s great venous outflow turning to become the internal jugular vein. 3 nerves out, 2 sinuses through 1 door: a lesion here is hoarseness, dysphagia and a choked brain all at once, and the drill set prices it.',
    },
    {
      kind: 'para',
      text:
        'The last 2 doors serve tongue and cord. The hypoglossal canal carries CN XII alone — the tongue’s motor nerve, whose injury makes the tongue deviate toward the lesion — a single-passenger door, honestly counted. The foramen magnum, the largest door of all, carries not a list of passengers but 4 families: the medulla-to-cord transition itself, the vertebral arteries climbing to form the basilar, the spinal roots of XI ascending to join the accessory nerve, and the meninges with their sheets and fluid. A door that large is priced by what must pass, and what must pass is the brain’s entire continuity with the body.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'the medulla-to-cord transition: the lowest medulla becomes the spinal cord inside the canal’s ring',
        'the vertebral arteries: the 2 inflow trunks that climb through the door and unite as the basilar artery',
        'the spinal roots of XI: the cord-born fibres that ascend through the door to join the accessory nerve',
        'the meninges: dura, arachnoid and pia, with the subarachnoid fluid, all continuous through the door',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the magnum’s census is an urgency',
      text:
        'Because the door carries the medulla-to-cord transition, anything pushed through it from above — a cerebellar tonsil forced down by rising pressure — strangles the respiratory and cardiac centres in their own doorway. This is tonsillar herniation: the foramen magnum’s census explains why rising intracranial pressure is a surgical emergency and why lumbar puncture is deferred when it is suspected. The 4 families are also the examiner’s checklist — recite them in order and the stem answers itself.',
    },
    {
      kind: 'example',
      title: 'Worked example — reading a basilar skull fracture from the register',
      steps: [
        'Take the finding: a head-injured patient with a bruise over the ear, blood behind the eardrum and clear fluid dripping from the nose; ask what the census predicts before what the scan shows.',
        'Now read the terraces: a fracture across the anterior fossa’s sieve or the petrous bone opens doors that run the wrong way — bleeding finds the middle ear, and CSF finds the nose through the cribriform plate.',
        'So connect the signs to doors: the leak points to the anterior terrace’s sieve, the ear bleeding to the middle terrace’s floor — the census names which door each sign belongs to.',
        'Check the cargoes at risk: torn filaments mean anosmia; a torn middle meningeal artery means epidural haematoma; a crossed meatus means facial palsy and deafness — every price is a cargo at a named door.',
        'Hence the register reads the patient: name the terrace, name the door, price the cargo — and treat every CSF leak as the census running backwards.',
      ],
      answer: 'A basilar fracture is read by the register: each sign — CSF rhinorrhoea, ear bleeding, palsy, deafness — is a named door’s cargo running the wrong way, and the census tells you which door, which cargo and what to fear next.',
    },
    { kind: 'heading', text: 'The scalp above the doors' },
    {
      kind: 'para',
      text:
        'Above every door lies the scalp, and the scalp has its own census: 5 layers, spelled SCALP — skin, connective tissue, aponeurosis, loose areolar tissue and pericranium. The first 3 are bound to each other so firmly that they move as one sheet — the firm cap a surgeon lifts in a single piece — and the aponeurosis among them is the galea, the sheet the frontalis and occipitalis muscles pull from either end. The loose areolar layer is layer 4 — the danger space of the scalp, a soft plane whose 1 class of crossing veins, the emissary veins, climbs through the skull’s vault to the venous sinuses within. Layer 5 is pericranium, the bone’s own coat.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The scalp’s 5 layers in section: layers 1 to 3 bind as the firm cap, layer 4 is the loose areolar danger space, and its 1 class of valveless emissary veins climbs inward through the vault.',
      svg: anat5AFig3({ aria: 'the scalp in section with its 5 layers, the loose areolar danger space and an emissary vein crossing the skull vault' }),
    },
    {
      kind: 'derivation',
      title: 'Why a scalp bruise can worry a neurosurgeon',
      statement:
        'Derive the danger from the layers instead of memorising it: the scalp’s layer 4 is loose, its crossing veins are valveless, and the skull is pierced only where those veins choose to cross.',
      steps: [
        { label: 'The bound cap', explanation: 'Layers 1 to 3 — skin, dense connective tissue, aponeurosis — are knit together by tough fibrous septa; bleeding here is contained, painful and visible, but it stays outside the skull.' },
        { label: 'The loose plane', explanation: 'Layer 4, the loose areolar tissue, offers no septa: blood and pus spread freely in it, from eyebrow to occiput, so a small scalp wound can hide a large collection — the danger space in life.' },
        { label: 'The crossing veins', explanation: 'The layer’s 1 class of named crossings, the emissary veins, are valveless channels that pierce the skull and join scalp veins to the intracranial venous sinuses — with no valves, flow can run either way, inward included.' },
        { label: 'The route that results', explanation: 'Infection in layer 4 therefore holds a ready, valveless route inward: scalp, then emissary veins, then venous sinuses, then the vault’s interior — the bruise that worries the neurosurgeon is the one seeded this way.' },
      ],
      result: 'Layers 1 to 3 bind; layer 4 spreads; the valveless emissary veins of layer 4 pierce the vault — a scalp infection can audit the skull from outside in, which is why the danger space carries its name.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — emissary veins',
      text:
        '*Emissary veins* are said to be the valveless venous channels that pass through the skull’s own small foramina and canals, joining the scalp’s and face’s veins outside to the dural venous sinuses inside. Their defining property is directionlessness: with no valves, blood — and with it infection or air — may travel either way, which is why the scalp’s danger space and the face’s danger area are priced by the same anatomy.',
    },
    {
      kind: 'para',
      text:
        'The orbit closes the section, because the orbit is the census’s harvest: 1 orbit fed by the fissure + canal pair. Through the superior orbital fissure arrive the 4 movers and sensors — III, IV, V1 and VI — with the superior ophthalmic vein leaving by the same door; through the optic canal arrives the ophthalmic artery beside CN II. Every muscle that moves the eye and every branch that feeds or drains it enters by 1 of those 2 doors — which is why an orbital apex lesion, where both doors meet, is such a rich clinical stem: the whole register fails at once.',
    },
    { kind: 'heading', text: 'Exam corner: the register as stem shapes' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame the skull base as a census exam, and the stem shapes are few: a door-to-cargo stem asking what passes through the ovale or the fissure, a fossa stem asking which terrace holds which doors, an honesty stem on the lacerum’s 0, an epidural stem running spinosum → middle meningeal artery → the lucid interval, a jugular stem on the trio of IX, X and XI, a magnum stem on the 4 families, and a scalp stem pricing the danger space’s emissary route. Nothing in that register asks for more than this lesson’s terraces, doors and cargoes — the drill set below converts at the desk.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the register is a framing, not a citation. What the framing honestly earns is compression: the whole skull base reduces to 3 terraces, 12 doors and one move — terrace, door, cargo, price. Recite the census aloud — 1, 7, 4; 2 primary in the canal; 4 nerves and 1 vein in the fissure; V2 alone; V3 with 3 companions; 1 artery and 1 nerve at the spinosum; 0 through the lacerum with 1 rider above; 2 nerves and 1 artery in the meatus; 3 nerves and 2 sinuses in the jugular; 4 families in the magnum; 5 layers in the scalp — and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The register at a glance: every door, its cargo and its terrace.',
      head: ['Door', 'Terrace', 'Cargo'],
      rows: [
        ['cribriform plate', 'anterior', 'CN I — about 20 olfactory filaments'],
        ['optic canal', 'middle', '2 primary: CN II and the ophthalmic artery'],
        ['superior orbital fissure', 'middle', '4 nerves (III, IV, V1, VI) + 1 vein (superior ophthalmic)'],
        ['foramen rotundum', 'middle', 'V2 alone'],
        ['foramen ovale', 'middle', 'V3 + 3 companions (accessory meningeal, lesser petrosal, emissary veins)'],
        ['foramen spinosum', 'middle', '1 artery (middle meningeal) + 1 nerve (nervus spinosus)'],
        ['foramen lacerum', 'middle', '0 structures — cartilage-filled; 1 rider on the roof'],
        ['carotid canal', 'middle', '1 artery (internal carotid) + the sympathetic plexus'],
        ['internal acoustic meatus', 'posterior', '2 nerves (VII, VIII) + 1 artery (labyrinthine)'],
        ['jugular foramen', 'posterior', '3 nerves (IX, X, XI) + 2 sinuses (inferior petrosal, sigmoid)'],
        ['hypoglossal canal', 'posterior', 'CN XII alone'],
        ['foramen magnum', 'posterior', '4 families (medulla-to-cord, vertebral arteries, XI roots, meninges)'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'cranial fossae', def: 'The skull base’s 3 stepped depressions — anterior, middle and posterior — each lodging its part of the brain and each pierced by a counted set of openings: 1, 7 and 4 doors, 12 named openings in all.' },
        { term: 'cribriform plate', def: 'The ethmoid’s sieve in the anterior fossa floor; about 20 bundles of olfactory filaments (CN I) pierce it, and its fragility prices CSF rhinorrhoea.' },
        { term: 'superior orbital fissure', def: 'The orbit’s front hall between the sphenoid’s wings; its census is 4 nerves (III, IV, V1, VI) and 1 vein (the superior ophthalmic).' },
        { term: 'foramen ovale', def: 'The middle terrace’s mixed door: V3 with 3 companions — the accessory meningeal artery, the lesser petrosal nerve and the emissary veins.' },
        { term: 'foramen spinosum', def: 'The smallest middle-fossa door, carrying the middle meningeal artery and the nervus spinosus; its tear is the epidural haematoma with the lucid interval.' },
        { term: 'foramen lacerum', def: 'The register’s honesty panel: 0 structures pass through — fibrocartilage fills it in life, and the internal carotid crosses only its roof as 1 rider.' },
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'carotid canal', def: 'The temporal bone’s channel for the internal carotid artery and its sympathetic plexus; the artery climbs the carotid siphon through the cavernous sinus above.' },
        { term: 'internal acoustic meatus', def: 'The petrous temporal bone’s canal for CN VII, CN VIII and the labyrinthine artery — a tight door whose artery has no collateral supply.' },
        { term: 'jugular foramen', def: 'The skull’s great shared hall: 3 nerves out (IX, X, XI) and 2 sinuses through (inferior petrosal and sigmoid) in 1 door.' },
        { term: 'foramen magnum', def: 'The largest door, carrying 4 families: the medulla-to-cord transition, the vertebral arteries, the spinal roots of XI and the meninges.' },
        { term: 'danger space of the scalp', def: 'The scalp’s layer 4, the loose areolar tissue: a spreading plane whose 1 class of valveless emissary veins pierces the vault, routing infection inward.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The census closes and the register reads: 3 terraces stepped down the skull’s inside, 12 named openings priced door by door, a sieve that leaks, a door that honestly admits nothing, a magnum that carries the cord’s continuity in 4 families, and above them all a scalp whose layer 4 audits the vault through 1 class of valveless veins. The next lesson steps forward out of the doors and onto the face with lesson 5.2, The Parotid’s Facial-Nerve Craft: the gland’s 2 lobes and its in-gland sandwich, the facial nerve’s craft as it fans into its branches, and the duct that opens its 1 papilla opposite the upper second molar. When it asks how the face moves and what the gland hides, the answer will be priced in exactly the door-and-cargo language you have just counted.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the skull base read by drill',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the 3 cranial fossae as terraces and give each one’s door count.',
              solution: [
                'Setup: the register closes as a sum, so build the sum terrace by terrace.',
                'Now the top: the anterior fossa holds 1 named opening — the foramina of the cribriform plate.',
                'So the middle: the middle fossa holds 7 — optic canal, superior orbital fissure, rotundum, ovale, spinosum, lacerum, carotid canal.',
                'Check the bottom: the posterior fossa holds 4 — internal acoustic meatus, jugular foramen, hypoglossal canal, foramen magnum.',
                'Hence the census is 1 + 7 + 4 = 12 named openings across 3 terraces.',
              ],
              answer: 'Anterior 1 (cribriform plate), middle 7 (optic canal to carotid canal), posterior 4 (meatus to magnum) — 12 named openings in all.',
              figures: [
                {
                  caption: 'Figure 5 (solution) · The terrace census drawn: 1 door ahead, 7 doors in the middle, 4 doors behind.',
                  svg: anat5ASol1({ aria: 'the terrace census chart with 1 anterior door, 7 middle doors and 4 posterior doors summing to 12' }),
                },
              ],
            },
            {
              q: 'Spell the scalp’s 5 layers and mark the danger space.',
              solution: [
                'Setup: the scalp’s census is an acronym, so expand SCALP in order.',
                'Now the cap: skin, then dense connective tissue, then the aponeurosis — the galea that binds the cap as 1 sheet.',
                'So the plane: loose areolar tissue is layer 4 — the danger space, soft and spreading.',
                'Check the coat: pericranium is layer 5, the bone’s own covering.',
                'Hence the 5 layers read skin, connective tissue, aponeurosis, loose areolar tissue (layer 4, the danger space), pericranium.',
              ],
              answer: 'Skin, connective tissue, aponeurosis, loose areolar tissue (layer 4 — the danger space), pericranium: 5 layers.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Give the optic canal’s census and say why the canal is surgically tight.',
              solution: [
                'Setup: the canal is the orbit’s private doorway, so name its primary cargo first.',
                'Now the cargo: 2 primary structures — CN II, the optic nerve in its dural sheath, and the ophthalmic artery riding beneath it.',
                'So the tightness: the canal is a narrow bony corridor with no spare room around the nerve’s sheath.',
                'Check the price: any swelling within the sheath compresses the axons at once, so vision fails early at this door.',
                'Hence the optic canal carries 2 primary structures — CN II and the ophthalmic artery — and its tightness is why vision suffers first when pressure rises there.',
              ],
              answer: '2 primary structures: CN II and the ophthalmic artery; the narrow canal gives the sheath no room to swell, so vision fails early.',
            },
            {
              q: 'Recount the superior orbital fissure’s register.',
              solution: [
                'Setup: the fissure is the orbit’s front hall, so count movers, sensors and outflow separately.',
                'Now the nerves: 4 — III (oculomotor), IV (trochlear), V1 (ophthalmic division) and VI (abducens) — every mover of the eye plus its sensory branch.',
                'So the vein: 1 — the superior ophthalmic vein, the orbit’s chief venous outflow, leaving by the same door.',
                'Check the pair: fissure plus canal together feed 1 orbit — the fissure’s movers and outflow, the canal’s nerve and artery.',
                'Hence the fissure carries 4 nerves (III, IV, V1, VI) and 1 vein (the superior ophthalmic).',
              ],
              answer: '4 nerves — III, IV, V1, VI — and 1 vein, the superior ophthalmic: the fissure’s whole register.',
            },
            {
              q: 'Contrast the cargoes of the foramen rotundum and the foramen ovale.',
              solution: [
                'Setup: the 2 trigeminal doors differ in companions, so count each door’s arrivals.',
                'Now the rotundum: it carries V2 alone — the maxillary division, with no artery and no vein.',
                'So the ovale: it carries V3 with 3 companions — the accessory meningeal artery, the lesser petrosal nerve and the emissary veins.',
                'Check the drill habit: name the nerve first at each door, then count companions — 0 at the rotundum, 3 at the ovale.',
                'Hence rotundum is V2 alone and ovale is V3 with 3 companions: the register’s cleanest contrast.',
              ],
              answer: 'Rotundum: V2 alone. Ovale: V3 plus the accessory meningeal artery, the lesser petrosal nerve and the emissary veins — 4 arrivals at 1 door.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Drill the OVALE census: name every passenger of the foramen ovale.',
              solution: [
                'Setup: the ovale is the register’s mixed door, so take the nerve first and the companions second.',
                'Now the nerve: V3, the mandibular division — the door’s principal passenger, bound for the infratemporal fossa.',
                'So companion 1: the accessory meningeal artery, climbing to the dura; companion 2: the lesser petrosal nerve, the relay bound for the otic ganglion.',
                'Check companion 3: the emissary veins, the valveless channels joining the pterygoid plexus toward the cavernous sinus.',
                'Check the count: 1 nerve + 3 companions = 4 arrivals at 1 door.',
                'Hence the OVALE census: V3, the accessory meningeal artery, the lesser petrosal nerve, the emissary veins.',
              ],
              answer: 'V3 (the mandibular division) with 3 companions — the accessory meningeal artery, the lesser petrosal nerve and the emissary veins: 4 arrivals at 1 door.',
              figures: [
                {
                  caption: 'Figure 6 (solution) · The ovale door’s inventory: V3 with its 3 companions, drawn as 4 arrows at 1 door.',
                  svg: anat5ASol2({ aria: 'the foramen ovale door with 4 arrivals labelled V3, accessory meningeal artery, lesser petrosal nerve and emissary veins' }),
                },
              ],
            },
            {
              q: 'Name the foramen spinosum’s cargo and run the chain from its tear to the operating theatre.',
              solution: [
                'Setup: the spinosum is the smallest middle door with the sharpest price, so name the cargo and then the consequence.',
                'Now the cargo: 1 artery — the middle meningeal — and 1 nerve — the nervus spinosus, a meningeal branch of V3.',
                'So the tear: a temple blow strips the artery from between dura and bone, and an arterial bleed expands as an epidural haematoma.',
                'Check the story: the classic lucid interval — a brief clarity, then drowsiness as the bleed compresses the cortex.',
                'Check the drill: the burr-hole route follows the artery’s groove back to the door.',
                'Hence spinosum → middle meningeal artery → epidural haematoma → the lucid interval → the burr hole.',
              ],
              answer: '1 artery (the middle meningeal) + 1 nerve (the nervus spinosus); the artery’s tear prices an epidural haematoma with its lucid interval, drained along the artery’s groove.',
            },
            {
              q: 'State the foramen lacerum’s honest census and dissolve the classic trap.',
              solution: [
                'Setup: the trap credits the lacerum with the carotid, so separate through from above.',
                'Now the door itself: 0 structures pass through — in life its floor is plugged by fibrocartilage.',
                'So the rider: the internal carotid artery, having left its own canal, merely crosses the lacerum’s roof — 1 rider above, none within.',
                'Check the exam logic: a stem offering the carotid as the lacerum’s passenger fails the census; the honest answer is nothing through, one over.',
                'Hence the lacerum carries 0 structures, and the carotid rides 1 roof above it.',
              ],
              answer: '0 structures through — the door is cartilage-filled in life; the internal carotid crosses only its roof, counted as 1 rider above.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Give the carotid canal’s census and the two prices of its injury.',
              solution: [
                'Setup: the canal is the brain’s supply line, so separate the artery from its fellow traveller.',
                'Now the artery: 1 — the internal carotid, entering the temporal bone and climbing the carotid siphon through the cavernous sinus.',
                'So the fellow traveller: the sympathetic plexus — the internal carotid plexus of postganglionic fibres riding the artery toward the eye.',
                'Check price 1: the artery cut means the brain’s inflow severed at the door of its own canal.',
                'Check price 2: the plexus lost means the pupil’s sympathetic supply fails — a drooping pupil.',
                'Hence the canal carries 1 artery and the sympathetic plexus; the first price is inflow, the second is the pupil.',
              ],
              answer: 'The internal carotid artery plus the sympathetic plexus; injury cuts the brain’s inflow or drops the pupil, by which cargo is lost.',
            },
            {
              q: 'A patient leaks clear fluid from the nose after a head injury. Walk the route by the anterior terrace’s census and name the risk.',
              solution: [
                'Setup: the leak is a door running the wrong way, so find the door first.',
                'Now the door: the cribriform plate — the anterior fossa’s only named opening — pierced by about 20 bundles of olfactory filaments.',
                'So the mechanism: the fracture tears the sieve and the dura adherent to it, and CSF drips from the subarachnoid space into the nose.',
                'Check the sign: clear watery rhinorrhoea, often with a halo on the dressing — CSF rhinorrhoea.',
                'Check the price: the leak is an open road for infection — a meningitis risk — and torn filaments price anosmia.',
                'Hence a cribriform tear lets CSF run the census backwards; treat the leak as an open door to the vault and guard against meningitis.',
              ],
              answer: 'A fractured cribriform plate tears the sieve and its dura: CSF rhinorrhoea — a meningitis risk — with anosmia if the olfactory filaments are sheared.',
            },
            {
              q: 'Match all 7 middle-fossa doors to their cargo in one drill.',
              solution: [
                'Setup: recite the doors in order of height, then price each cargo in one clause.',
                'Now the orbit pair: optic canal — CN II and the ophthalmic artery; superior orbital fissure — III, IV, V1, VI and the superior ophthalmic vein.',
                'So the trigeminal pair: rotundum — V2 alone; ovale — V3 with 3 companions.',
                'Check the dura pair: spinosum — the middle meningeal artery and the nervus spinosus; lacerum — 0 through, 1 rider above.',
                'Check the supply line: carotid canal — the internal carotid with the sympathetic plexus.',
                'Hence 7 doors, 7 cargoes — the middle terrace recited in one breath, with the lacerum honest at 0.',
              ],
              answer: 'Optic canal: CN II + ophthalmic artery. Fissure: III, IV, V1, VI + 1 vein. Rotundum: V2 alone. Ovale: V3 + 3 companions. Spinosum: middle meningeal + nervus spinosus. Lacerum: 0 through. Carotid canal: 1 artery + sympathetic plexus.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Recount the jugular foramen’s census: nerves out, sinuses through.',
              solution: [
                'Setup: the jugular foramen is a shared hall, so take the nervous and the venous registers separately.',
                'Now the nerves: 3 out — IX, X and XI, the swallow-and-voice trio leaving together.',
                'So the sinuses: 2 through — the inferior petrosal sinus from the cavernous sinus’s lower end, and the sigmoid sinus turning into the internal jugular vein.',
                'Check the clinical chord: a lesion here gives hoarseness, dysphagia and lost trapezius and sternocleidomastoid power, plus a choked venous outflow.',
                'Hence the jugular foramen carries 3 nerves (IX, X, XI) and 2 sinuses (inferior petrosal and sigmoid) through 1 door.',
              ],
              answer: '3 nerves out — IX, X, XI — and 2 sinuses through — inferior petrosal and sigmoid: 5 passengers in 1 door.',
              figures: [
                {
                  caption: 'Figure 7 (solution) · The jugular foramen in cross section: 3 nerves and 2 sinuses through 1 door.',
                  svg: anat5ASol3({ aria: 'the jugular foramen cross section with the ninth tenth and eleventh nerves and the inferior petrosal and sigmoid sinuses' }),
                },
              ],
            },
            {
              q: 'Give the internal acoustic meatus’s census and what each passenger’s failure costs.',
              solution: [
                'Setup: the meatus is a tight private canal, so name the passengers and then the prices.',
                'Now the passengers: 2 nerves — CN VII (facial) and CN VIII (vestibulocochlear) — and 1 artery — the labyrinthine.',
                'So price 1: a VII injury at the door is a full facial palsy.',
                'Check price 2: a VIII injury is vertigo and unilateral hearing loss; the labyrinthine artery has no collateral supply, so its infarct is sudden deafness.',
                'Hence the meatus carries 2 nerves and 1 artery, and its tightness prices palsy, vertigo and sudden deafness at 1 door.',
              ],
              answer: '2 nerves (VII, VIII) + 1 artery (the labyrinthine): palsy from VII, vertigo and hearing loss from VIII, sudden unilateral deafness from the artery’s infarct.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Name the foramen magnum’s 4 families and derive why a rising intracranial pressure is an emergency at this door.',
              solution: [
                'Setup: the magnum’s cargo is families, not passengers, so name the 4 first.',
                'Now the families: the medulla-to-cord transition; the vertebral arteries uniting as the basilar; the spinal roots of XI ascending; and the meninges with their fluid.',
                'So the geometry: the door is the brain’s only continuity with the cord, ringed by bone that will not stretch.',
                'Check the emergency: pressure from above pushes the cerebellar tonsils through the ring — tonsillar herniation — strangling the respiratory and cardiac centres in their own doorway.',
                'Check the practice echo: suspected raised pressure defers lumbar puncture for exactly this reason.',
                'Hence 4 families through a rigid ring: the magnum is the one door whose crowding is instantly fatal, which is why its census is drilled as an emergency.',
              ],
              answer: 'The medulla-to-cord transition, the vertebral arteries, the spinal roots of XI and the meninges; the rigid ring makes any crowding a tonsillar herniation that strangles the vital centres.',
            },
            {
              q: 'Design a 3-step drill route across the skull base that recovers every door; justify each step by a census.',
              solution: [
                'Setup: the route must re-derive the register, not recite it, so each step must close a count.',
                'Now step 1, the terraces: stand at the floor and name the 3 fossae — anterior, middle, posterior — because every door belongs to 1 terrace.',
                'So step 2, the sum: take each terrace’s doors in order — 1, then 7, then 4 — until the sum closes at 12 named openings; a missed door breaks the sum and is caught at once.',
                'Check step 3, the cargoes: price each door in one clause — 2 primary in the canal, 4 nerves and 1 vein in the fissure, V2 alone, V3 with 3 companions, 1 artery and 1 nerve at the spinosum, 0 through the lacerum with 1 rider above, 1 artery and the plexus in the carotid canal; then 2 nerves and 1 artery, 3 nerves and 2 sinuses, CN XII, and the 4 families.',
                'Hence terrace, then sum, then cargo: a 3-step route that audits itself, because every step ends in a count that must close.',
              ],
              answer: 'Step 1 names the 3 terraces, step 2 takes the doors in order until 1 + 7 + 4 closes at 12, step 3 prices every cargo — a self-auditing route through the register.',
            },
          ],
        },
      ],
    },
    {
      kind: 'quiz',
      title: 'Check yourself — the register, 5 items',
      items: [
        {
          q: 'The middle cranial fossa holds how many of the skull base’s 12 named openings?',
          options: [
            '7',
            '5',
            '4',
            '3',
            'the whole register doubled',
          ],
          answer: 0,
          explain:
            'The middle fossa holds 7 of them — optic canal, superior orbital fissure, rotundum, ovale, spinosum, lacerum and carotid canal: option (a). Why each wrong option fails: (b) 5 drops the honest lacerum and one trigeminal door; (c) 4 is the posterior fossa’s count; (d) 3 would deny the orbit its 2 doors; (e) invents a count no terrace owns. Only (a) closes the census 1 + 7 + 4 = 12.',
        },
        {
          q: 'The foramen ovale carries:',
          options: [
            'V2 alone',
            'the middle meningeal artery and the nervus spinosus',
            'V3 with 3 companions',
            'nothing at all in life',
            'CN II and the ophthalmic artery',
          ],
          answer: 2,
          explain:
            'The ovale is the register’s mixed door: V3, the mandibular division, with 3 companions — the accessory meningeal artery, the lesser petrosal nerve and the emissary veins: option (c). Why each wrong option fails: (a) is the rotundum’s cargo — V2 alone; (b) is the spinosum’s cargo; (d) is the lacerum’s honest census; (e) is the optic canal’s pair. Only (c) prices the ovale’s 4 arrivals at 1 door.',
        },
        {
          q: 'In life, the foramen lacerum:',
          options: [
            'transmits CN IX, CN X and CN XI',
            'transmits the vertebral arteries',
            'is the exit of the middle meningeal artery',
            'carries 0 structures — the internal carotid crosses only its roof',
            'transmits V2 and V3 together',
          ],
          answer: 3,
          explain:
            'The lacerum is the honesty panel: 0 structures pass through, for fibrocartilage fills it in life, and the internal carotid merely rides 1 roof above: option (d). Why each wrong option fails: (a) is the jugular foramen’s trio; (b) the vertebral arteries climb through the foramen magnum; (c) the middle meningeal artery leaves the spinosum; (e) V2 and V3 take separate doors — rotundum and ovale. Only (d) states the census: none through, 1 rider above.',
        },
        {
          q: 'The superior orbital fissure delivers to the orbit:',
          options: [
            '4 nerves (III, IV, V1, VI) and 1 vein (the superior ophthalmic)',
            'CN II and the ophthalmic artery only',
            'V2 and its branches alone',
            'the vertebral arteries and the meninges',
            'CN VII, CN VIII and the labyrinthine artery',
          ],
          answer: 0,
          explain:
            'The fissure’s register is 4 nerves and 1 vein: III, IV, V1 and VI enter, and the superior ophthalmic vein leaves by the same door: option (a). Why each wrong option fails: (b) is the optic canal’s 2 primary structures; (c) V2 takes the rotundum alone; (d) the vertebral arteries and meninges belong to the foramen magnum’s families; (e) is the internal acoustic meatus’ cargo. Only (a) counts the fissure’s 5 passengers in 1 door.',
        },
        {
          q: 'The scalp’s danger space is:',
          options: [
            'layer 2, the dense connective tissue',
            'layer 4, the loose areolar tissue',
            'layer 3, the aponeurosis',
            'layer 5, the pericranium',
            'the bone of the vault itself',
          ],
          answer: 1,
          explain:
            'The danger space is layer 4 — the loose areolar tissue, the spreading plane whose 1 class of valveless emissary veins pierces the vault and routes infection inward: option (b). Why each wrong option fails: (a) layer 2 is dense and septated — it bleeds visibly but binds; (c) layer 3, the aponeurosis, is the cap’s tendon, not its loose plane; (d) layer 5, the pericranium, is the bone’s coat; (e) the vault’s bone is the barrier the emissary veins cross, not the scalp’s own space. Only (b) names the loose areolar layer whose veins audit the skull from outside in.',
        },
      ],
    },
  ],
}
