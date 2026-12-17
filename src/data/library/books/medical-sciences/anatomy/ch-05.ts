import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 5 "The Head and Neck" (CLOSED COMPLETE by the
 * EXAM-GAP LANE — banked run 31, closed run 32, the 555249 fires,
 * 2026-12-18 — the ALL-SUBJECTS rotation slot 3, the anatomy book's
 * fifth exam-gap chapter; the whole chapter as a four-seat swarm —
 * seat A landed whole on the first wave; seats B/C/D were
 * ORCHESTRATOR-WRITTEN after six empty seat deaths rode the gateway
 * wall, the runs 22/5/6/7/14 precedent).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch05-wip/pin_check_anat501.py
 * (84/84 GREEN) pins every number the chapter prints and the four quiz
 * keys ([0,2,3,0,1] / [1,3,2,3,4] / [2,4,2,4,3] / [0,3,0,2,1]) as pairwise
 * distinct and library-fresh against the live all-book census (640 live
 * keys at fire time). Engines: v-anat501 87/0, v-anat502/503/504 40/0.
 */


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


/* ================================================================
   ANATOMY 5.2 · The Parotid's Facial-Nerve Craft — seat B
   Vivid palette + svg helpers, all prefixed anat5B (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat5BPAL = {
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

const anat5BFONT = 'system-ui, sans-serif'

function anat5BSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5BFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5BPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5BTxt(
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
  const fill = opts.fill ?? anat5BPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5BLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5BDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5BArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat5BRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5BLabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5BRrect(x, y - 15, wBox, 22, 11, anat5BPAL.tintB, color, 1.4) +
    anat5BTxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5BPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}
function anat5BFig1(o: { aria: string }): string {
  const W = 820
  const H = 470
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the parotid gland in its box', 13.5, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BRrect(300, 70, 220, 250, 26, anat5BPAL.tintA, anat5BPAL.mid, 2.4))
  p.push(anat5BTxt(410, 110, 'the gland', 13, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(410, 132, 'largest · serous', 11, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(120, 60, 150, 280, 10, anat5BPAL.paper, anat5BPAL.structure, 2.2))
  p.push(anat5BTxt(195, 190, 'ramus of', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(195, 208, 'the mandible', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(195, 230, 'front wall', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(550, 60, 160, 280, 10, anat5BPAL.paper, anat5BPAL.structure, 2.2))
  p.push(anat5BTxt(630, 190, 'sternoclei', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(630, 208, 'domastoid', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(630, 230, 'back wall', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(300, 40, 220, 26, 6, anat5BPAL.paper, anat5BPAL.accent, 2))
  p.push(anat5BTxt(410, 57, 'external acoustic meatus above', 10.5, anat5BPAL.accent, 'middle', '700'))
  p.push(anat5BTxt(300, 356, 'the capsule: 2 sensory nerves ride its surface', 11.5, anat5BPAL.conn, 'start', '700'))
  p.push(anat5BLine(320, 366, 320, 396, anat5BPAL.conn, 1.6))
  p.push(anat5BDot(320, 406, 10.8, anat5BPAL.white, anat5BPAL.teal))
  p.push(anat5BTxt(320, 410, '1', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(340, 410, 'auriculotemporal — the gland surface', 11.5, anat5BPAL.ink))
  p.push(anat5BDot(320, 434, 10.8, anat5BPAL.white, anat5BPAL.accent))
  p.push(anat5BTxt(320, 438, '2', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(340, 438, 'great auricular — the sheath edge', 11.5, anat5BPAL.ink))
  p.push(anat5BTxt(410, 458, 'the box: ramus in front, sternocleidomastoid behind, the meatus as roof', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BFig2(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the in·gland sandwich, superficial to deep', 13.5, anat5BPAL.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['facial nerve', 'the surgeon finds it first', anat5BPAL.structure],
    ['retromandibular vein', 'the middle tenant', anat5BPAL.teal],
    ['external carotid artery', 'the deepest tenant', anat5BPAL.warn],
  ]
  let y = 64
  for (const [name, note, c] of rows) {
    p.push(anat5BRrect(150, y, 380, 74, 12, anat5BPAL.paper, c, 2.4))
    p.push(anat5BTxt(170, y + 31, name, 13, c, 'start', '700'))
    p.push(anat5BTxt(170, y + 54, note, 11, anat5BPAL.tealInk))
    p.push(anat5BLine(530, y + 37, 560, y + 37, c, 1.6))
    y += 92
  }
  p.push(anat5BTxt(600, 100, 'depth order', 12, anat5BPAL.ink, 'start', '700'))
  p.push(anat5BTxt(600, 122, 'nerve outside', 11, anat5BPAL.ink))
  p.push(anat5BTxt(600, 140, 'vein outside', 11, anat5BPAL.ink))
  p.push(anat5BTxt(600, 158, 'artery deepest', 11, anat5BPAL.ink))
  p.push(anat5BRrect(150, 350, 380, 62, 12, anat5BPAL.tintB, anat5BPAL.accent, 2.2))
  p.push(anat5BTxt(340, 377, 'the nerve splits the gland into 2 lobes', 12.5, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(340, 398, 'superficial lobe · deep lobe', 11, anat5BPAL.accent, 'middle'))
  p.push(anat5BTxt(410, 442, 'read the sandwich top down: the master key sits outside everything it owns', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BFig3(o: { aria: string }): string {
  const W = 820
  const H = 500
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the pes anserinus: the goose’s foot fans 5 branches', 13.5, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BDot(320, 220, 16, anat5BPAL.structure))
  p.push(anat5BTxt(320, 225, 'VII', 12, anat5BPAL.white, 'middle', '700'))
  p.push(anat5BTxt(110, 296, 'emerges at the', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(110, 312, 'stylomastoid foramen', 10.5, anat5BPAL.tealInk, 'middle'))
  const branches: Array<[string, string, number, number, string]> = [
    ['temporal', 'forehead muscles', 120, 80, anat5BPAL.mid],
    ['zygomatic', 'the eye closers', 150, 140, anat5BPAL.teal],
    ['buccal ×2', 'straddle the duct', 120, 230, anat5BPAL.conn],
    ['marginal mandibular', 'the lower lip', 210, 340, anat5BPAL.accent],
    ['cervical', 'the platysma', 480, 400, anat5BPAL.warn],
  ]
  for (const [name, target, tx, ty, c] of branches) {
    p.push(anat5BArrow(336, 224, tx + 150, ty + 46, c, 2.2))
    p.push(anat5BRrect(tx, ty, 190, 40, 10, anat5BPAL.paper, c, 1.8))
    p.push(anat5BTxt(tx + 12, ty + 17, name, 12, c, 'start', '700'))
    p.push(anat5BTxt(tx + 12, ty + 33, target, 10, anat5BPAL.tealInk))
  }
  p.push(anat5BRrect(480, 100, 300, 90, 12, anat5BPAL.tintA, anat5BPAL.accent, 2))
  p.push(anat5BTxt(630, 128, 'the marginal mandibular stake:', 11.5, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(630, 148, 'cut it and the lower lip droops', 11, anat5BPAL.accent, 'middle'))
  p.push(anat5BTxt(630, 168, 'the ward sign nobody forgets', 10, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(410, 478, 'the goose’s foot: one trunk out of the foramen, five branches out of the gland', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BFig4(o: { aria: string }): string {
  const W = 820
  const H = 430
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the parotid duct’s course, read as 3 acts', 13.5, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BRrect(90, 90, 170, 90, 12, anat5BPAL.tintA, anat5BPAL.mid, 2.2))
  p.push(anat5BTxt(175, 125, 'act 1 · the gland', 12, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(175, 148, '5 cm of duct set out', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BArrow(265, 135, 340, 135, anat5BPAL.mid, 2.4))
  p.push(anat5BRrect(340, 90, 170, 90, 12, anat5BPAL.tintB, anat5BPAL.teal, 2.2))
  p.push(anat5BTxt(425, 118, 'act 2 · the crossing', 12, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(425, 140, 'over masseter', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(425, 158, 'a right·angle turn at its edge', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BArrow(515, 135, 590, 135, anat5BPAL.teal, 2.4))
  p.push(anat5BRrect(590, 90, 180, 90, 12, anat5BPAL.paper, anat5BPAL.accent, 2.2))
  p.push(anat5BTxt(680, 118, 'act 3 · the entry', 12, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BTxt(680, 140, 'pierces buccinator', 10.5, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BTxt(680, 158, '1 papilla by the upper 2nd molar', 10.5, anat5BPAL.accent, 'middle'))
  p.push(anat5BTxt(90, 230, 'the duct’s neighbors it must respect:', 12, anat5BPAL.ink, 'start', '700'))
  p.push(anat5BDot(100, 262, 10.8, anat5BPAL.white, anat5BPAL.conn))
  p.push(anat5BTxt(100, 266, '1', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(120, 266, 'the 2 buccal branches ride above and below it', 11.5, anat5BPAL.ink))
  p.push(anat5BDot(100, 292, 10.8, anat5BPAL.white, anat5BPAL.accent))
  p.push(anat5BTxt(100, 296, '2', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(120, 296, 'the buccinator is the last wall it pierces', 11.5, anat5BPAL.ink))
  p.push(anat5BDot(100, 322, 10.8, anat5BPAL.white, anat5BPAL.warn))
  p.push(anat5BTxt(100, 326, '3', 11, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(120, 326, 'the papilla is the ward map of the gland', 11.5, anat5BPAL.ink))
  p.push(anat5BTxt(410, 398, 'follow the saliva: gland, masseter, turn, buccinator, papilla — 5 cm priced honestly', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BSol1(o: { aria: string }): string {
  const W = 820
  const H = 380
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the branch·to·target census, drawn', 13, anat5BPAL.ink, 'middle', '700'))
  const targets = [
    ['temporal → forehead', anat5BPAL.mid],
    ['zygomatic → eye closers', anat5BPAL.teal],
    ['buccal ×2 → lip and cheek', anat5BPAL.conn],
    ['marginal mandibular → lower lip', anat5BPAL.accent],
    ['cervical → platysma', anat5BPAL.warn],
  ]
  let y = 70
  for (const [t, c] of targets) {
    p.push(anat5BRrect(160, y, 470, 44, 10, anat5BPAL.paper, c, 2))
    p.push(anat5BTxt(182, y + 28, t, 12.5, anat5BPAL.ink, 'start', '700'))
    y += 56
  }
  p.push(anat5BTxt(410, 358, 'five branches, five posts: the census closes in 5 lines', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BSol2(o: { aria: string }): string {
  const W = 820
  const H = 300
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the parotid relay: 5 links from the brainstem to the gland', 13, anat5BPAL.ink, 'middle', '700'))
  const links = [
    ['IX', anat5BPAL.structure],
    ['lesser petrosal', anat5BPAL.teal],
    ['foramen ovale', anat5BPAL.mid],
    ['otic ganglion', anat5BPAL.conn],
    ['auriculotemporal', anat5BPAL.accent],
  ]
  let x = 90
  for (let i = 0; i < links.length; i++) {
    const [name, c] = links[i]
    p.push(anat5BRrect(x, 90, 118, 58, 10, anat5BPAL.paper, c, 2))
    p.push(anat5BTxt(x + 59, 124, name, 11.5, anat5BPAL.ink, 'middle', '700'))
    if (i < links.length - 1) p.push(anat5BArrow(x + 122, 119, x + 138, 119, c, 2.2))
    x += 142
  }
  p.push(anat5BTxt(410, 200, 'preganglionic fibres ride IX out of the jugular foramen', 11, anat5BPAL.ink))
  p.push(anat5BTxt(410, 222, 'they synapse in the otic ganglion, then ride the auriculotemporal nerve in', 11, anat5BPAL.ink))
  p.push(anat5BTxt(410, 268, 'the relay is why the parotid waters the mouth when IX speaks', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}

function anat5BSol3(o: { aria: string }): string {
  const W = 820
  const H = 330
  const p: string[] = []
  p.push(anat5BTxt(410, 26, 'the danger area’s 1 route: valveless veins to the cavernous sinus', 13, anat5BPAL.ink, 'middle', '700'))
  p.push(anat5BDot(180, 120, 15, anat5BPAL.warn))
  p.push(anat5BTxt(180, 125, '!', 13, anat5BPAL.white, 'middle', '700'))
  p.push(anat5BTxt(180, 158, 'danger area', 11.5, anat5BPAL.warn, 'middle', '700'))
  p.push(anat5BTxt(180, 176, 'medial angle of the eye', 10, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BArrow(200, 112, 340, 96, anat5BPAL.accent, 2.4))
  p.push(anat5BTxt(280, 88, 'facial vein', 11, anat5BPAL.accent, 'middle', '700'))
  p.push(anat5BArrow(350, 96, 490, 96, anat5BPAL.conn, 2.4))
  p.push(anat5BTxt(420, 82, 'superior ophthalmic vein', 11, anat5BPAL.conn, 'middle', '700'))
  p.push(anat5BDot(540, 96, 17, anat5BPAL.teal))
  p.push(anat5BTxt(540, 101, 'CS', 11.5, anat5BPAL.white, 'middle', '700'))
  p.push(anat5BTxt(540, 138, 'the cavernous sinus', 11.5, anat5BPAL.teal, 'middle', '700'))
  p.push(anat5BTxt(540, 156, 'no valves anywhere on the road', 10, anat5BPAL.tealInk, 'middle'))
  p.push(anat5BRrect(120, 220, 580, 66, 12, anat5BPAL.tintA, anat5BPAL.warn, 2))
  p.push(anat5BTxt(410, 248, 'a squeezed pimple at the medial angle can climb that road', 12, anat5BPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5BTxt(410, 270, 'the warning that justifies the phrase danger area', 10.5, anat5BPAL.warn, 'middle'))
  p.push(anat5BTxt(410, 312, 'one route, drawn once: the face’s venous honesty', 11, anat5BPAL.tealInk, 'middle'))
  return anat5BSvg(W, H, o.aria, p.join(''))
}


/* ================================================================
   ANATOMY 5.3 · The Twelve Nerves Walked with Their Signs — seat C
   Vivid palette + svg helpers, all prefixed anat5C (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat5CPAL = {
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

const anat5CFONT = 'system-ui, sans-serif'

function anat5CSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5CFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5CPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5CTxt(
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
  const fill = opts.fill ?? anat5CPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5CLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5CDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5CArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat5CRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5CLabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5CRrect(x, y - 15, wBox, 22, 11, anat5CPAL.tintB, color, 1.4) +
    anat5CTxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5CPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}
function anat5CFig1(o: { aria: string }): string {
  const W = 820
  const H = 500
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the twelve exits, mapped on the skull base', 13.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CRrect(60, 60, 700, 110, 12, anat5CPAL.tintA, anat5CPAL.mid, 2))
  p.push(anat5CTxt(80, 88, 'ANTERIOR FOSSA', 12, anat5CPAL.mid, 'start', '700'))
  p.push(anat5CDot(200, 120, 11, anat5CPAL.white, anat5CPAL.mid))
  p.push(anat5CTxt(200, 124, 'I', 11, anat5CPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5CTxt(218, 124, 'cribriform plate', 11.5, anat5CPAL.ink))
  p.push(anat5CRrect(60, 178, 700, 140, 12, anat5CPAL.tintB, anat5CPAL.teal, 2))
  p.push(anat5CTxt(80, 206, 'MIDDLE FOSSA', 12, anat5CPAL.teal, 'start', '700'))
  const mid = [['II', 'optic canal'], ['III', 'fissure'], ['IV', 'fissure'], ['V', 'rotundum · ovale'], ['VI', 'fissure']]
  let x = 110
  for (const [n, door] of mid) {
    p.push(anat5CDot(x, 250, 11, anat5CPAL.white, anat5CPAL.teal))
    p.push(anat5CTxt(x, 254, n, 10.5, anat5CPAL.inkOnPaper, 'middle', '700'))
    p.push(anat5CTxt(x, 292, door, 9.5, anat5CPAL.tealInk, 'middle'))
    x += 118
  }
  p.push(anat5CRrect(60, 326, 700, 110, 12, anat5CPAL.paper, anat5CPAL.accent, 2))
  p.push(anat5CTxt(80, 354, 'POSTERIOR FOSSA', 12, anat5CPAL.accent, 'start', '700'))
  const post = [['VII', 'meatus'], ['VIII', 'meatus'], ['IX', 'jugular'], ['X', 'jugular'], ['XI', 'jugular'], ['XII', 'hypoglossal']]
  x = 110
  for (const [n, door] of post) {
    p.push(anat5CDot(x, 390, 11, anat5CPAL.white, anat5CPAL.accent))
    p.push(anat5CTxt(x, 394, n, 10.5, anat5CPAL.inkOnPaper, 'middle', '700'))
    p.push(anat5CTxt(x, 424, door, 9.5, anat5CPAL.accent, 'middle'))
    x += 110
  }
  p.push(anat5CTxt(410, 470, 'the exits table is 5.1’s map wearing numbers: 4 through the fissure, 2 through the meatus, 3 through the jugular', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CFig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the nerve·type census: sensory, motor, both', 13.5, anat5CPAL.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['I II VIII', 'pure sensory', anat5CPAL.teal],
    ['III IV VI XI XII', 'pure motor (XI to the shoulder muscles)', anat5CPAL.accent],
    ['V VII IX X', 'mixed — the great four', anat5CPAL.conn],
  ]
  let y = 64
  for (const [nerves, note, c] of rows) {
    p.push(anat5CRrect(120, y, 560, 66, 12, anat5CPAL.paper, c, 2.2))
    p.push(anat5CTxt(145, y + 30, nerves, 14, c, 'start', '700'))
    p.push(anat5CTxt(145, y + 52, note, 11, anat5CPAL.tealInk))
    y += 84
  }
  p.push(anat5CRrect(120, 320, 560, 58, 12, anat5CPAL.tintA, anat5CPAL.warn, 2))
  p.push(anat5CTxt(400, 344, 'the eye movers and the shoulder movers are motor census;', 11.5, anat5CPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5CTxt(400, 364, 'the face, the throat and the chest are mixed census', 11.5, anat5CPAL.warn, 'middle'))
  p.push(anat5CTxt(410, 430, 'the mixed four own the exam’s reflex arcs: cornea, gag, swallow, voice', 11, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CTxt(410, 456, 'and the parasympathetic ganglia hang off them like lanterns', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CFig3(o: { aria: string }): string {
  const W = 820
  const H = 430
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the SO4·LR6 census: 6 movers, 1 nerve mostly, 2 exceptions', 13.5, anat5CPAL.ink, 'middle', '700'))
  const movers = [
    ['medial rectus', 'III', anat5CPAL.structure],
    ['inferior rectus', 'III', anat5CPAL.structure],
    ['superior rectus', 'III', anat5CPAL.structure],
    ['inferior oblique', 'III', anat5CPAL.structure],
    ['superior oblique', 'IV', anat5CPAL.accent],
    ['lateral rectus', 'VI', anat5CPAL.warn],
  ]
  let y = 66
  for (const [m, n, c] of movers) {
    p.push(anat5CRrect(170, y, 300, 44, 10, anat5CPAL.paper, c, 2))
    p.push(anat5CTxt(190, y + 28, m, 12, anat5CPAL.ink, 'start', '700'))
    p.push(anat5CRrect(490, y + 8, 60, 28, 8, anat5CPAL.white, c, 1.8))
    p.push(anat5CTxt(520, y + 28, n, 11, anat5CPAL.inkOnPaper, 'middle', '700'))
    y += 52
  }
  p.push(anat5CRrect(600, 90, 190, 120, 12, anat5CPAL.tintA, anat5CPAL.accent, 2))
  p.push(anat5CTxt(695, 118, 'SO4', 14, anat5CPAL.accent, 'middle', '700'))
  p.push(anat5CTxt(695, 140, 'the superior oblique', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(695, 156, 'belongs to IV alone', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(695, 186, 'LR6', 14, anat5CPAL.warn, 'middle', '700'))
  p.push(anat5CTxt(695, 204, 'the lateral rectus', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(695, 222, 'belongs to VI alone', 10.5, anat5CPAL.inkOnPaper, 'middle'))
  p.push(anat5CTxt(410, 398, 'III supplies 6 minus 2: the census every palsy stem prices first', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CFig4(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'VII’s canal journey: the middle ear’s intimate honesty', 13.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CRrect(70, 80, 180, 80, 12, anat5CPAL.paper, anat5CPAL.mid, 2.2))
  p.push(anat5CTxt(160, 114, 'internal acoustic', 11.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(160, 132, 'meatus (with VIII)', 11.5, anat5CPAL.ink, 'middle'))
  p.push(anat5CArrow(255, 120, 320, 120, anat5CPAL.mid, 2.2))
  p.push(anat5CRrect(320, 80, 200, 80, 12, anat5CPAL.tintB, anat5CPAL.conn, 2.2))
  p.push(anat5CTxt(420, 108, 'the facial canal', 11.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(420, 126, 'above the oval window', 10.5, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CTxt(420, 144, 'the stapedius branch', 10, anat5CPAL.conn, 'middle'))
  p.push(anat5CArrow(525, 120, 590, 120, anat5CPAL.conn, 2.2))
  p.push(anat5CRrect(590, 80, 180, 80, 12, anat5CPAL.paper, anat5CPAL.accent, 2.2))
  p.push(anat5CTxt(680, 114, 'stylomastoid', 11.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(680, 132, 'foramen exit', 11.5, anat5CPAL.ink, 'middle'))
  p.push(anat5CRrect(320, 190, 200, 56, 10, anat5CPAL.paper, anat5CPAL.teal, 2))
  p.push(anat5CTxt(420, 214, 'chorda tympani crosses', 10.5, anat5CPAL.ink, 'middle', '700'))
  p.push(anat5CTxt(420, 232, 'the tympanic membrane', 10, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CArrow(420, 190, 420, 162, anat5CPAL.teal, 1.8))
  p.push(anat5CRrect(120, 280, 580, 96, 12, anat5CPAL.tintA, anat5CPAL.warn, 2))
  p.push(anat5CTxt(410, 310, 'the honesty: injury above the canal’s middle ear stretch loses taste and hyperacusis too', 11.5, anat5CPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5CTxt(410, 334, 'injury below it (Bell’s classic) is a face that droops with taste and hearing kept', 11.5, anat5CPAL.warn, 'middle'))
  p.push(anat5CTxt(410, 356, 'the canal’s geography is the prognosis’ geography', 10.5, anat5CPAL.tealInk, 'middle'))
  p.push(anat5CTxt(410, 424, 'VIII ends in the inner ear; VII merely passes — 2 nerves, 1 meatus, 2 very different signs', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CSol1(o: { aria: string }): string {
  const W = 820
  const H = 420
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the nerve·to·foramen drill, drawn', 13, anat5CPAL.ink, 'middle', '700'))
  const drills: Array<[string, string, string]> = [
    ['I', 'cribriform plate', anat5CPAL.mid],
    ['II', 'optic canal', anat5CPAL.teal],
    ['III IV V1 VI', 'superior orbital fissure', anat5CPAL.teal],
    ['VII VIII', 'internal acoustic meatus', anat5CPAL.accent],
    ['IX X XI', 'jugular foramen', anat5CPAL.accent],
    ['XII', 'hypoglossal canal', anat5CPAL.warn],
  ]
  let y = 60
  for (const [n, d, c] of drills) {
    p.push(anat5CRrect(120, y, 220, 42, 10, anat5CPAL.paper, c, 2))
    p.push(anat5CTxt(240, y + 27, n, 12, anat5CPAL.ink, 'middle', '700'))
    p.push(anat5CArrow(345, y + 21, 430, y + 21, c, 2))
    p.push(anat5CRrect(430, y, 250, 42, 10, anat5CPAL.tintA, c, 1.8))
    p.push(anat5CTxt(555, y + 27, d, 11.5, anat5CPAL.inkOnPaper, 'middle'))
    y += 54
  }
  p.push(anat5CTxt(410, 396, 'twelve nerves through 6 doors: the drill is the matching, the map is 5.1’s', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CSol2(o: { aria: string }): string {
  const W = 820
  const H = 330
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the palsy walk: III, IV and VI priced side by side', 13, anat5CPAL.ink, 'middle', '700'))
  const pals: Array<[string, string, string, string]> = [
    ['III palsy', 'eye down and out · lid droops · pupil wide', anat5CPAL.accent, 'the mover of 4 and the lid’s lifter is out'],
    ['IV palsy', 'vertical double vision · head tilts to the good side', anat5CPAL.conn, 'the down·and·in mover (the superior oblique) is out'],
    ['VI palsy', 'the eye drifts inward (a convergent squint)', anat5CPAL.warn, 'the outward mover (the lateral rectus) is out'],
  ]
  let y = 60
  for (const [name, sign, c, why] of pals) {
    p.push(anat5CRrect(90, y, 640, 70, 12, anat5CPAL.paper, c, 2.2))
    p.push(anat5CTxt(115, y + 28, name, 12.5, c, 'start', '700'))
    p.push(anat5CTxt(115, y + 50, sign, 11, anat5CPAL.ink))
    p.push(anat5CTxt(500, y + 50, why, 10, anat5CPAL.tealInk, 'end'))
    y += 82
  }
  p.push(anat5CTxt(410, 306, 'three palsies, three postures: the census the ward reads at the door', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}

function anat5CSol3(o: { aria: string }): string {
  const W = 820
  const H = 360
  const p: string[] = []
  p.push(anat5CTxt(410, 26, 'the 4 parasympathetic ganglia, each hanging on its carrier', 13, anat5CPAL.ink, 'middle', '700'))
  const gang: Array<[string, string, string, string]> = [
    ['ciliary', 'III', 'the pupil’s constrictor and the ciliary muscle', anat5CPAL.structure],
    ['pterygopalatine', 'VII', 'lacrimal, palatal and nasal glands', anat5CPAL.teal],
    ['submandibular', 'VII', 'the submandibular and sublingual glands', anat5CPAL.conn],
    ['otic', 'IX', 'the parotid — 5.2’s relay', anat5CPAL.accent],
  ]
  let y = 60
  for (const [g, n, target, c] of gang) {
    p.push(anat5CRrect(110, y, 190, 52, 10, anat5CPAL.paper, c, 2))
    p.push(anat5CTxt(205, y + 24, g, 12, anat5CPAL.ink, 'middle', '700'))
    p.push(anat5CTxt(205, y + 42, 'ganglion', 10, anat5CPAL.tealInk, 'middle'))
    p.push(anat5CRrect(330, y + 10, 70, 32, 8, anat5CPAL.white, c, 1.8))
    p.push(anat5CTxt(365, y + 31, n, 11, anat5CPAL.inkOnPaper, 'middle', '700'))
    p.push(anat5CArrow(400, y + 26, 470, y + 26, c, 2))
    p.push(anat5CTxt(480, y + 31, target, 11, anat5CPAL.ink))
    y += 64
  }
  p.push(anat5CTxt(410, 336, '4 ganglia, 3 carriers: III and VII and IX lantern their way down the head', 11, anat5CPAL.tealInk, 'middle'))
  return anat5CSvg(W, H, o.aria, p.join(''))
}


/* ================================================================
   ANATOMY 5.4 · The Recurrent-Laryngeal Honesty Priced — seat D
   Vivid palette + svg helpers, all prefixed anat5D (collision-safe).
   Orchestrator-written (the runs 22/5/6/7/14 precedent — the gateway wall).
   ================================================================ */

const anat5DPAL = {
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

const anat5DFONT = 'system-ui, sans-serif'

function anat5DSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat5DFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat5DPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat5DTxt(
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
  const fill = opts.fill ?? anat5DPAL.ink
  const anchor = opts.anchor ?? 'start'
  const weight = opts.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat5DLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat5DDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat5DArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat5DRrect(x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`
}

function anat5DLabel(x: number, y: number, s: string, color: string): string {
  const wBox = Math.max(28, s.length * 7.2 + 16)
  return (
    anat5DRrect(x, y - 15, wBox, 22, 11, anat5DPAL.tintB, color, 1.4) +
    anat5DTxt(x + wBox / 2, y, s, { size: 11.5, fill: anat5DPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}
function anat5DFig1(o: { aria: string }): string {
  const W = 820
  const H = 470
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the neck’s rooms: 4 anterior + 2 posterior', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(70, 60, 400, 360, 12, anat5DPAL.tintA, anat5DPAL.mid, 2))
  p.push(anat5DTxt(270, 88, 'ANTERIOR TRIANGLE', 12, anat5DPAL.mid, 'middle', '700'))
  const ant: Array<[string, number, number]> = [['submental', 190, 130], ['submandibular', 340, 130], ['carotid', 190, 220], ['muscular', 340, 220]]
  for (const [name, x, y] of ant) {
    p.push(anat5DRrect(x - 60, y, 130, 56, 10, anat5DPAL.paper, anat5DPAL.teal, 1.8))
    p.push(anat5DTxt(x + 5, y + 24, name, 11, anat5DPAL.ink, 'middle', '700'))
    p.push(anat5DTxt(x + 5, y + 42, 'triangle', 9.5, anat5DPAL.tealInk, 'middle'))
  }
  p.push(anat5DTxt(270, 310, 'bounded by the midline, the mandible', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(270, 328, 'and the sternocleidomastoid', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(500, 60, 260, 360, 12, anat5DPAL.tintB, anat5DPAL.accent, 2))
  p.push(anat5DTxt(630, 88, 'POSTERIOR TRIANGLE', 12, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DRrect(540, 110, 180, 130, 10, anat5DPAL.paper, anat5DPAL.accent, 1.8))
  p.push(anat5DTxt(630, 168, 'occipital', 11, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(540, 258, 180, 130, 10, anat5DPAL.paper, anat5DPAL.accent, 1.8))
  p.push(anat5DTxt(630, 316, 'supraclavicular', 11, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(630, 380, 'SCM in front, trapezius behind,', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(630, 404, 'the clavicle as floor', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(410, 452, '6 rooms in all: the census every neck stem reads first', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DFig2(o: { aria: string }): string {
  const W = 820
  const H = 480
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the gland’s stage: lobes, isthmus, parathyroids, and the 2 dangerous pairs', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(250, 70, 110, 200, 14, anat5DPAL.tintB, anat5DPAL.mid, 2.2))
  p.push(anat5DTxt(305, 170, 'left lobe', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(460, 70, 110, 200, 14, anat5DPAL.tintB, anat5DPAL.mid, 2.2))
  p.push(anat5DTxt(515, 170, 'right lobe', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(360, 130, 100, 46, 10, anat5DPAL.paper, anat5DPAL.conn, 2))
  p.push(anat5DTxt(410, 158, 'isthmus', 11, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(410, 320, 'the isthmus rides tracheal rings 2 and 3', 11, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DDot(285, 100, 9, anat5DPAL.accent))
  p.push(anat5DTxt(285, 123, 'sup', 9, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DDot(555, 100, 9, anat5DPAL.accent))
  p.push(anat5DTxt(555, 123, 'sup', 9, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DDot(290, 210, 9, anat5DPAL.warn))
  p.push(anat5DTxt(290, 233, 'inf', 9, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DDot(560, 210, 9, anat5DPAL.warn))
  p.push(anat5DTxt(560, 233, 'inf', 9, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DTxt(410, 358, '4 parathyroids: 2 superior (pouch 4), 2 inferior (pouch 3 — the thymus dragged them)', 10.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DRrect(90, 390, 300, 62, 10, anat5DPAL.paper, anat5DPAL.warn, 2))
  p.push(anat5DTxt(240, 414, 'pair 1: superior thyroid artery', 10.5, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DTxt(240, 432, 'rides the external laryngeal nerve', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(430, 390, 300, 62, 10, anat5DPAL.paper, anat5DPAL.warn, 2))
  p.push(anat5DTxt(580, 414, 'pair 2: inferior thyroid artery', 10.5, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DTxt(580, 432, 'rides the recurrent laryngeal nerve', 10, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DFig3(o: { aria: string }): string {
  const W = 820
  const H = 460
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the two hooks: the recurrent laryngeal’s honest detour', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(360, 60, 120, 50, 10, anat5DPAL.paper, anat5DPAL.teal, 2))
  p.push(anat5DTxt(420, 90, 'the vagus X', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DDot(300, 150, 14, anat5DPAL.paper, anat5DPAL.accent))
  p.push(anat5DTxt(300, 155, 'L', 12, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DArrow(370, 110, 308, 142, anat5DPAL.accent, 2.2))
  p.push(anat5DTxt(180, 145, 'left hooks the arch', 11, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DTxt(180, 163, 'at the ligamentum arteriosum', 9.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DDot(540, 150, 14, anat5DPAL.paper, anat5DPAL.conn))
  p.push(anat5DTxt(540, 155, 'R', 12, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DArrow(470, 110, 532, 142, anat5DPAL.conn, 2.2))
  p.push(anat5DTxt(650, 145, 'right hooks the', 11, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DTxt(650, 163, 'right subclavian', 9.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DArrow(300, 168, 380, 280, anat5DPAL.accent, 2.2))
  p.push(anat5DArrow(540, 168, 460, 280, anat5DPAL.conn, 2.2))
  p.push(anat5DRrect(300, 280, 220, 60, 10, anat5DPAL.tintA, anat5DPAL.warn, 2))
  p.push(anat5DTxt(410, 306, 'the tracheoesophageal groove', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(410, 326, 'the climb to the larynx', 10, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(410, 392, 'entering behind the cricothyroid joint, the nerve meets the gland’s pair 2', 11, anat5DPAL.ink))
  p.push(anat5DTxt(410, 428, 'about 1 in 100 right nerves never hooks — the non·recurrent honesty', 11, anat5DPAL.warn))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DFig4(o: { aria: string }): string {
  const W = 820
  const H = 440
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the larynx skeleton: 9 cartilages and the 1 exception', 13.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(70, 70, 340, 120, 12, anat5DPAL.paper, anat5DPAL.mid, 2))
  p.push(anat5DTxt(240, 100, '3 unpaired', 12, anat5DPAL.mid, 'middle', '700'))
  p.push(anat5DTxt(240, 126, 'thyroid · cricoid · epiglottis', 11.5, anat5DPAL.ink))
  p.push(anat5DTxt(240, 152, 'the shield, the ring, the leaf', 10, anat5DPAL.tealInk))
  p.push(anat5DRrect(450, 70, 320, 120, 12, anat5DPAL.paper, anat5DPAL.teal, 2))
  p.push(anat5DTxt(610, 100, '3 pairs', 12, anat5DPAL.teal, 'middle', '700'))
  p.push(anat5DTxt(610, 126, 'arytenoid · corniculate · cuneiform', 11.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DTxt(610, 152, 'the movers’ riders', 10, anat5DPAL.tealInk))
  p.push(anat5DRrect(200, 220, 420, 64, 12, anat5DPAL.tintB, anat5DPAL.warn, 2.2))
  p.push(anat5DTxt(410, 248, 'the cricoid: the ONLY complete ring — at C6', 12, anat5DPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5DTxt(410, 270, 'the emergency airway’s honest landmark', 10.5, anat5DPAL.warn, 'middle'))
  p.push(anat5DRrect(140, 310, 260, 84, 10, anat5DPAL.paper, anat5DPAL.accent, 2))
  p.push(anat5DTxt(270, 338, '9 intrinsic muscles', 11.5, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DTxt(270, 360, 'the RLN supplies all', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(420, 310, 260, 84, 10, anat5DPAL.paper, anat5DPAL.accent, 2.4))
  p.push(anat5DTxt(550, 338, '1 exception: cricothyroid', 11.5, anat5DPAL.accent, 'middle', '700'))
  p.push(anat5DTxt(550, 360, 'the external laryngeal’s job', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DTxt(410, 424, 'the census every thyroidectomy stem prices: 9 and 1', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DSol1(o: { aria: string }): string {
  const W = 820
  const H = 400
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the triangles’ tenants, drawn room by room', 13, anat5DPAL.ink, 'middle', '700'))
  const rooms: Array<[string, string, string]> = [
    ['submental', 'the submental lymph nodes under the chin', anat5DPAL.mid],
    ['submandibular', 'the submandibular gland and its duct', anat5DPAL.teal],
    ['carotid', 'the carotid sheath: artery, vein, X', anat5DPAL.conn],
    ['muscular', 'the strap muscles and the gland’s lobes', anat5DPAL.accent],
    ['occipital', 'the accessory nerve’s climb', anat5DPAL.warn],
    ['supraclavicular', 'the subclavian artery’s riders', anat5DPAL.warn],
  ]
  let y = 60
  for (const [room, tenant, c] of rooms) {
    p.push(anat5DRrect(100, y, 190, 42, 10, anat5DPAL.tintA, c, 1.8))
    p.push(anat5DTxt(195, y + 27, room, 11.5, anat5DPAL.ink, 'middle', '700'))
    p.push(anat5DArrow(295, y + 21, 360, y + 21, c, 2))
    p.push(anat5DTxt(370, y + 27, tenant, 11, anat5DPAL.ink))
    y += 52
  }
  p.push(anat5DTxt(410, 382, '6 rooms, 6 tenants: the neck read as a ward map', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DSol2(o: { aria: string }): string {
  const W = 820
  const H = 340
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'which ligature costs which nerve: the 2 dangerous pairs drawn', 13, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(80, 60, 320, 100, 12, anat5DPAL.paper, anat5DPAL.conn, 2.2))
  p.push(anat5DTxt(240, 92, 'superior thyroid artery', 11.5, anat5DPAL.conn, 'middle', '700'))
  p.push(anat5DArrow(150, 110, 150, 140, anat5DPAL.warn, 2))
  p.push(anat5DTxt(160, 136, 'the external laryngeal hugs it', 10.5, anat5DPAL.warn))
  p.push(anat5DTxt(240, 148, 'cost: the pitch tuner (cricothyroid)', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(420, 60, 320, 100, 12, anat5DPAL.paper, anat5DPAL.warn, 2.2))
  p.push(anat5DTxt(580, 92, 'inferior thyroid artery', 11.5, anat5DPAL.warn, 'middle', '700'))
  p.push(anat5DArrow(490, 110, 490, 140, anat5DPAL.accent, 2))
  p.push(anat5DTxt(500, 136, 'the recurrent nerve hugs it', 10.5, anat5DPAL.accent))
  p.push(anat5DTxt(580, 148, 'cost: the voice (9 muscles)', 10.5, anat5DPAL.tealInk, 'middle'))
  p.push(anat5DRrect(140, 190, 540, 80, 12, anat5DPAL.tintA, anat5DPAL.accent, 2))
  p.push(anat5DTxt(410, 220, 'the operative sentence: ligate the artery low and lateral,', 11.5, anat5DPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5DTxt(410, 244, 'find the nerve in the groove before the gland comes out', 11.5, anat5DPAL.accent, 'middle'))
  p.push(anat5DTxt(410, 316, 'two arteries, two nerves, two prices: the census as an operation', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
}

function anat5DSol3(o: { aria: string }): string {
  const W = 820
  const H = 360
  const p: string[] = []
  p.push(anat5DTxt(410, 26, 'the swallow census: the tie that moves, the cascade that swallows', 13, anat5DPAL.ink, 'middle', '700'))
  p.push(anat5DRrect(90, 70, 300, 90, 12, anat5DPAL.paper, anat5DPAL.mid, 2))
  p.push(anat5DTxt(240, 100, 'the pretracheal tie', 11.5, anat5DPAL.mid, 'middle', '700'))
  p.push(anat5DTxt(240, 124, 'fascia binds gland to trachea:', 10.5, anat5DPAL.ink))
  p.push(anat5DTxt(240, 142, '1 swallow = the gland moves', 10.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DRrect(430, 70, 320, 90, 12, anat5DPAL.paper, anat5DPAL.teal, 2))
  p.push(anat5DTxt(590, 100, 'the constrictor cascade', 11.5, anat5DPAL.teal, 'middle', '700'))
  p.push(anat5DTxt(590, 124, 'superior → middle → inferior', 10.5, anat5DPAL.ink))
  p.push(anat5DTxt(590, 142, '3 waves, 1 swallow', 10.5, anat5DPAL.ink, 'middle'))
  p.push(anat5DRrect(140, 190, 540, 76, 12, anat5DPAL.tintB, anat5DPAL.warn, 2))
  p.push(anat5DTxt(410, 218, 'the inferior constrictor’s 2 parts: thyropharyngeus above,', 11, anat5DPAL.inkOnPaper, 'middle', '700'))
  p.push(anat5DTxt(410, 242, 'cricopharyngeus below — between them 1 Killian dehiscence (Zenker)', 10.5, anat5DPAL.warn, 'middle'))
  p.push(anat5DTxt(410, 322, 'the swallow is the neck’s moving census: tie, cascade, dehiscence', 11, anat5DPAL.tealInk, 'middle'))
  return anat5DSvg(W, H, o.aria, p.join(''))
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

export const lessonAnat502: Lesson = {
  id: 'anat-the-parotids-facial-nerve-craft',
  number: '5.2',
  title: 'The Parotid’s Facial-Nerve Craft',
  concepts: [
    'parotid gland',
    'pes anserinus',
    'parotid duct',
    'otic ganglion relay',
    'Frey syndrome',
    'danger area of the face',
  ],
  objectives: [
    'Place the parotid gland in its box and name the capsule’s sensory nerves.',
    'Recite the in·gland sandwich in depth order and explain why the surgeon finds the nerve first.',
    'Fan the pes anserinus’s 5 branches and price the marginal mandibular’s stake.',
    'Trace the duct’s 3 acts and the parasympathetic relay’s 5 links through the otic ganglion.',
    'Name the two parotid syndromes and walk the danger area’s single venous route.',
  ],
  prerequisites: ['anat-the-foraminas-honesty-by-drill'],
  blocks: [
    { kind: 'para', text: 'The head and neck census opened with the skull base, where the openings told the story of what passes through them. This lesson crosses from bone into soft territory: the largest salivary pair in the body, the parotid glands, seated in the boxes carved for them behind the ramus of the mandible. The census here is small and surgical. There are 3 salivary pairs, the parotid the largest and fully serous; the submandibular mixed, the sublingual smallest. But inside this one gland sits the cranial nerve every head·and·neck surgeon prices first, and around it a venous geography with one dangerous road. The craft of the lesson is the craft of the surgeon: find the nerve, and everything else keeps its place.' },
    { kind: 'heading', text: 'The gland and its box' },
    { kind: 'para', text: 'A *parotid gland* is said to be the largest of the 3 paired salivary glands, entirely serous, seated in the retromandibular fossa. The box has 3 named walls: the ramus of the mandible in front, the sternocleidomastoid and its investing fascia behind, and the external acoustic meatus above as a roof. The gland overflows the box gently — a small process, the accessory parotid, sometimes rides the duct itself above the masseter. Because the capsule is tough and bound by investing fascia, swellings inside the box hurt in a characteristic way: the gland swells against a wall that cannot stretch, which is why mumps swellings are tender in eating and talking.' },
    { kind: 'callout', tone: 'definition', title: 'Parotid gland', text: 'The largest of the 3 paired salivary glands, fully serous, seated in the retromandibular fossa between the ramus of the mandible, the sternocleidomastoid, and the external acoustic meatus; drained by the parotid duct, innervated by a relay through the otic ganglion.' },
    { kind: 'para', text: 'The capsule carries its own small register of nerves. Two sensory supplies ride its surface: the auriculotemporal nerve, a branch of V3 arriving from above and behind, and the great auricular nerve, climbing from the cervical plexus over the sternocleidomastoid. This pairing explains the honest clinical split: the gland surface reports through the auriculotemporal, the capsule and overlying skin through the great auricular. When a patient points to pain in front of the ear, the examiner silently runs this census before deciding which chamber the trouble lives in.' },
    { kind: 'figure', caption: 'Figure 1 · The parotid gland in its box: the ramus in front, the sternocleidomastoid behind, the meatus as roof, and the capsule’s 2 sensory nerves.', svg: anat5BFig1({ aria: 'the parotid gland in its box with the ramus of the mandible in front, the sternocleidomastoid behind, the external acoustic meatus as roof, and the auriculotemporal and great auricular sensory nerves named' }) },
    { kind: 'heading', text: 'The sandwich: nerve, vein, artery' },
    { kind: 'para', text: 'Slice the gland in section and a sandwich appears, priced superficial to deep. The *facial nerve* lies most superficially, the retromandibular vein in the middle, the external carotid artery deepest. The order is not decoration: it is the whole craft of parotid surgery. The nerve enters the gland’s deep surface at the stylomastoid foramen, then splits the gland into 2 lobes — a superficial lobe and a deep lobe — with the branches fanning outward on the face. The vein and the artery lie deeper than the nerve and smaller than its consequence. A surgeon who has found the nerve owns the sandwich; one who has not is cutting blind, and the operation note that never mentions the trunk is a note the register reads with suspicion.' },
    { kind: 'callout', tone: 'insight', title: 'The surgeon’s first move', text: 'In parotid surgery the facial nerve is found first, at or beyond the stylomastoid foramen, before any gland is lifted. The nerve’s position superficial to the vein and artery means that once it is secured, the deeper tenants cannot be mistaken for it.' },
    { kind: 'figure', caption: 'Figure 2 · The in·gland sandwich: the facial nerve outside, the retromandibular vein in the middle, the external carotid artery deepest — and the nerve splitting the gland into 2 lobes.', svg: anat5BFig2({ aria: 'the in gland sandwich with the facial nerve superficial, the retromandibular vein in the middle, and the external carotid artery deepest, plus the two lobes the nerve creates' }) },
    { kind: 'derivation', title: 'Why the nerve is found first', statement: 'The craft of parotidectomy is argued, not memorized.', steps: [
      { label: 'Entry', explanation: 'The facial nerve exits the skull at the stylomastoid foramen and enters the gland’s upper deep surface as a single predictable trunk.' },
      { label: 'Division', explanation: 'Inside the gland the trunk divides into 5 terminal branches, splitting the gland into a superficial lobe and a deep lobe.' },
      { label: 'Consequence', explanation: 'Every other in·gland tenant — the retromandibular vein, the external carotid artery and its terminal branches — lies deeper than the nerve’s plane.' },
      { label: 'Therefore', explanation: 'A dissection that identifies the trunk first separates the lobes along a safe plane; a dissection that starts deeper meets vein and artery before nerve and loses the map.' },
    ], result: '$\\text{the nerve is the gland’s master key: find } \\text{VII first, and the sandwich keeps its order}$' },
    { kind: 'heading', text: 'The goose’s foot and its 5 branches' },
    { kind: 'para', text: 'The trunk’s division inside the gland is drawn with a farmyard name: the *pes anserinus*, the goose’s foot. From the trunk, 5 terminal branches fan out to the face: the temporal, the zygomatic, the buccal, the marginal mandibular and the cervical. Each has a target census: the temporal to the forehead muscles, the zygomatic to the eye closers, the buccal — 2 branches, upper and lower, straddling the parotid duct — to lip and cheek, the marginal mandibular to the lower lip, the cervical to the platysma. The fan is the surgeon’s map of the face: every branch is a named territory whose loss is a named deformity.' },
    { kind: 'callout', tone: 'warn', title: 'The marginal mandibular stake', text: 'The marginal mandibular branch crosses the mandible low and exposed. A careless incision or a careless clip costs the lower lip its depressors — the mouth sags to the injured side when the patient bares the teeth. It is the branch every register prices first.' },
    { kind: 'figure', caption: 'Figure 3 · The pes anserinus: one trunk out of the stylomastoid foramen, 5 branches out of the gland, each to its named target.', svg: anat5BFig3({ aria: 'the pes anserinus fan showing the five terminal branches of the facial nerve with their targets, the marginal mandibular flagged for the lower lip' }) },
    { kind: 'heading', text: 'The duct and its papilla' },
    { kind: 'para', text: 'The *parotid duct* — Stensen’s — runs 5 cm: from the gland’s anterior border across the masseter, turning a right angle at the muscle’s anterior edge, piercing the buccinator, and opening in the mouth as 1 papilla opposite the upper second molar. The course is a 3·act census: gland, crossing, entry. On the cheek’s surface the duct’s line can be rolled under the fingers when the gland is actively secreting; in the mouth the papilla is a small raised dome that salutes with a droplet at the smell of food. In mumps the papilla is the ward’s readout: red, pouting, tender — the gland speaking through its duct.' },
    { kind: 'para', text: 'Two neighbours ride the duct’s course. The 2 buccal branches of the facial nerve straddle it, above and below, so the duct is the surgeon’s landmark for finding them, and their shared course is why a duct injury and a buccal·branch injury travel together. And the duct pierces the buccinator obliquely — the muscle’s obliquity keeps a valvular honesty, resisting backflow into the gland. The papilla’s position opposite the upper second molar is the standard dental landmark; the duct is the gland’s public address system, and the papilla is its microphone.' },
    { kind: 'figure', caption: 'Figure 4 · The duct’s 3 acts: 5 cm from gland across masseter, the right·angle turn, through buccinator to 1 papilla by the upper second molar.', svg: anat5BFig4({ aria: 'the parotid duct course as three acts, from the gland across the masseter, the turn at the anterior border, through the buccinator to the papilla opposite the upper second molar' }) },
    { kind: 'example', title: 'Reading the duct at the chairside', steps: [
      '(i) Ask the patient to sip something sour and watch the papilla opposite the upper second molar.',
      '(ii) A healthy gland salutes: a clear droplet appears at the papilla within moments.',
      '(iii) Roll the duct across the masseter with a finger; a cord that tenderizes points back to the gland.',
      '(iv) Inspect the papilla itself: redness and pouting say the duct is inflamed — the mumps or stone census.',
      '(v) Close the loop: the gland’s state is public, announced through 5 cm of duct and 1 papilla.',
    ] },
    { kind: 'heading', text: 'The relay, the syndromes, the danger area' },
    { kind: 'para', text: 'The gland’s parasympathetic supply is a 5·link relay: preganglionic fibres leave the brainstem in CN IX, ride the lesser petrosal nerve, exit through the foramen ovale, synapse in the *otic ganglion*, and postganglionically ride the auriculotemporal nerve into the gland. Sympathetic fibres follow the external carotid artery’s plexus. The census is worth memorizing as a chain because every link is examinable and every link is a surgery’s neighbour: the lesser petrosal runs near the middle·ear floor, the ovale door was drilled in 5.1, the auriculotemporal rides the gland surface the capsule census already named — and a misprint at any link shows up as a gland that will not water, a face that sweats when it should not, or a dry papilla where the salute should rise.' },
    { kind: 'derivation', title: 'The relay priced link by link', statement: 'The chain IX → lesser petrosal → ovale → otic → auriculotemporal is walked, not memorized.', steps: [
      { label: 'Origin', explanation: 'The inferior salivatory nucleus sends fibres down CN IX, the glossopharyngeal, out of the jugular foramen with the trio 5.1 named.' },
      { label: 'Detour', explanation: 'The fibres leave IX as the lesser petrosal nerve, crossing the middle·ear floor to the foramen ovale drilled in 5.1.' },
      { label: 'Switch', explanation: 'In the otic ganglion they synapse; the postganglionic fibres join the auriculotemporal nerve.' },
      { label: 'Arrival', explanation: 'The auriculotemporal climbs to the gland surface and the gland waters the mouth — the census closes at the papilla.' },
    ], result: '$\\text{IX} \\to \\text{lesser petrosal} \\to \\text{otic} \\to \\text{auriculotemporal} \\to \\text{secretion}$' },
    { kind: 'callout', tone: 'insight', title: 'Frey’s honesty', text: 'After parotidectomy the relay can be miswired: parasympathetic fibres regrow along the auriculotemporal’s cut sheath into sweat glands of the overlying skin. Eating then sweats the cheek — *Frey syndrome*, gustatory sweating. The syndrome is the relay’s misprint, proof the census was real.' },
    { kind: 'callout', tone: 'definition', title: 'Pleomorphic adenoma', text: 'The commonest parotid tumour, the classic *mixed* salivary tumour: epithelial and mesenchymal·like components mingled. Slow, mobile, and honestly treated by superficial parotidectomy along the nerve plane the sandwich taught; shelled out carelessly, its left·behind cells are the recurrence the follow·up watches for.' },
    { kind: 'para', text: 'The face closes the lesson with its own warning geography. The *danger area of the face* is the triangle around the medial angle of the eye and the upper lip’s root. Its honesty is venous: the facial vein there connects, valveless, with the superior ophthalmic vein, which drains to the cavernous sinus inside the skull. Squeezing a pimple in that triangle can drive infection along the valveless road to the cavernous sinus — a clinical escalation with a neurological price. One route, 3 stations, no valves: the shortest dangerous census in the head, and the reason the old textbooks printed a red warning over the nose·and·lip triangle that every modern paper still honors.' },
    { kind: 'callout', tone: 'warn', title: 'The danger area’s rule', text: 'Never squeeze the medial·angle triangle. The road to the cavernous sinus is valveless in both directions, and the price of a squeezed pimple can be a cavernous·sinus thrombosis.' },
    { kind: 'para', text: 'A closing count of the face’s movers: the muscles of facial expression sit in the superficial fascia — not under it like the muscles of mastication — and every one of them is supplied by the facial nerve the gland carries. That is why a parotid tumour’s first neurological question is the face’s symmetry at rest and in motion. The trigeminal owns the chewing muscles beneath; the facial owns the mimics above. Two muscle families, two nerves, one gland standing between them with the nerve in its sandwich.' },
    { kind: 'list', marker: 'roman', items: [
      '3 salivary pairs; the parotid the largest and fully serous.',
      '1 box: ramus in front, sternocleidomastoid behind, meatus as roof.',
      '1 sandwich: nerve outside, vein in the middle, artery deepest — and 2 lobes made by the nerve.',
      '5 terminal branches in the goose’s foot, with 2 buccal branches straddling the duct.',
      '5 cm of duct to 1 papilla opposite the upper second molar.',
    ] },
    { kind: 'table', caption: 'The 5 branches and their posts', head: ['Branch', 'Target', 'Loss reads as'], rows: [
      ['Temporal', 'forehead muscles', 'brow cannot raise'],
      ['Zygomatic', 'the eye closers', 'the eye will not shut'],
      ['Buccal (upper + lower)', 'lip and cheek, straddling the duct', 'the cheek wilts'],
      ['Marginal mandibular', 'the lower lip’s depressors', 'the lower lip droops'],
      ['Cervical', 'the platysma', 'the neck’s sheet weakens'],
    ] },
    { kind: 'formula', name: 'the sandwich law', latex: '\\text{superficial} \\to \\text{deep} = \\text{facial nerve} \\to \\text{retromandibular vein} \\to \\text{external carotid artery}', note: 'The depth order is the surgical map: the nerve found first makes the deeper tenants safe to name.' },
    { kind: 'table', caption: 'The parotid register: structure, relation, clinical stake', head: ['Structure', 'Relation', 'Stake'], rows: [
      ['Facial nerve', 'superficial tenant, splits the gland into 2 lobes', 'palsy is the operation’s first risk'],
      ['Retromandibular vein', 'middle tenant', 'the vein that reappears as the external jugular’s root'],
      ['External carotid artery', 'deepest tenant, divides inside the gland', 'the gland’s arterial supply'],
      ['Parotid duct', '5 cm, across masseter, through buccinator', '1 papilla opposite the upper second molar'],
      ['Otic relay', 'IX → lesser petrosal → otic → auriculotemporal', 'Frey syndrome is the misprint'],
      ['Capsule', 'tough, investing fascia·bound', '2 sensory nerves: auriculotemporal, great auricular'],
    ] },
    { kind: 'terms', items: [
      { term: 'Parotid gland', def: 'The largest, fully serous salivary pair, seated in the retromandibular fossa behind the ramus of the mandible.' },
      { term: 'Pes anserinus', def: 'The goose’s foot: the facial nerve’s intraparotid division fanning 5 terminal branches across the face.' },
      { term: 'Parotid duct', def: 'Stensen’s duct, 5 cm from the gland across the masseter, through the buccinator, opening as 1 papilla opposite the upper second molar.' },
      { term: 'Otic ganglion', def: 'The parasympathetic switch of the parotid relay, sitting on V3 below the foramen ovale, fed by the lesser petrosal nerve.' },
      { term: 'Frey syndrome', def: 'Gustatory sweating of the cheek after parotidectomy: parasympathetic fibres regrowing into the sweat glands they were never meant to feed.' },
      { term: 'Danger area of the face', def: 'The medial·angle triangle whose valveless veins connect the face to the cavernous sinus — the 1 route infection can climb.' },
    ] },
    { kind: 'heading', text: 'The other two pairs, priced against the parotid' },
    { kind: 'para', text: 'A census gains meaning by contrast, so the other 2 salivary pairs are read here against the parotid’s register. The *submandibular gland* sits in the floor of the mouth, wrapped about the posterior edge of the mylohyoid — a superficial part against the mandible’s inner face and a deep part in the tongue’s floor. Its duct, Wharton’s, runs forward along the tongue’s floor to open at the sublingual papilla beside the lingual frenulum, and its secretion is mixed: serous for washing, mucous for coating. The *sublingual glands* are the smallest pair, a bed of mucous acini under the tongue’s mucosa, drained by a family of small ducts — some opening with Wharton’s at the papilla, most oozing straight through the floor’s mucosa as the ducts of Rivinus.' },
    { kind: 'para', text: 'The contrast prices three honest differences. First, position: the parotid behind the ramus, the submandibular below the jaw’s angle of floor, the sublingual beneath the tongue itself. Second, secretion: serous alone, mixed, and mucous-heavy — which is why parotid saliva is watery and the sublingual bed feels slick. Third, the duct geography: the parotid’s 5 cm crossing of a muscle against the submandibular’s long run along the floor and the sublingual’s many tiny doors. The three reads together: a stone in the submandibular duct hurts with every meal in the floor of the mouth; a stone in the parotid’s shorter duct announces itself at the cheek’s papilla; the sublingual’s many ducts rarely trap stones at all.' },
    { kind: 'table', caption: 'The 3 salivary pairs at a glance', head: ['Pair', 'Position', 'Secretion', 'Duct and door'], rows: [
      ['Parotid', 'retromandibular fossa, behind the ramus', 'fully serous', 'Stensen’s duct, 5 cm, 1 papilla opposite the upper second molar'],
      ['Submandibular', 'floor of the mouth, wrapped about mylohyoid', 'mixed serous and mucous', 'Wharton’s duct to the sublingual papilla by the frenulum'],
      ['Sublingual', 'under the tongue’s mucosa', 'mucous-heavy', 'many small ducts — some to the papilla, most straight through the floor'],
    ] },
    { kind: 'callout', tone: 'insight', title: 'Why stones choose the submandibular', text: 'The submandibular duct runs long, uphill, and carries mixed mucus-rich saliva — the honest recipe for a stone. The parotid’s shorter, watery, downhill-crossing duct traps stones far less often. The anatomy writes the pathology.' },
    { kind: 'para', text: 'The same contrast sharpens the exam’s clinical stems. A tender swelling below the jaw that swells with every meal and lets a stone be rolled under the tongue’s side is submandibular by census; a tender swelling before the ear with a red papilla opposite the upper second molar is parotid; a boggy fullness under the tongue with no duct tenderness is the sublingual bed or a ranula’s lake. The wards teach the same lesson the anatomy teaches: name the gland first, and the diagnosis follows the duct.' },
    { kind: 'para', text: 'Three ward pictures complete the gland’s register. *Mumps* is the parotid’s viral swelling: both glands enlarging, the earlobes lifted, the papillas red and pouting, the tenderness sharpest at the sour test — and the honest register adds the warnings: orchitis and oophoritis after puberty, pancreatitis, and the rare deafness when the meatus’s neighbour, the inner ear, is caught. *Sialolithiasis*, the stone census, belongs mostly to the submandibular duct by the contrast just priced: colicky pain with meals, a palpable cord, and a dry salute at the papilla when the stone blocks fully. And the *pleomorphic adenoma* of the parotid is the tumour census: a slow, painless, mobile lump that has sat for years — treated by superficial parotidectomy along the nerve plane, because its honest risk is recurrence if shelled out incompletely.' },
    { kind: 'para', text: 'The ward census carries its own honesty about malignant lumps too. A parotid mass that fixes to the box’s walls, weakens one facial branch, or arrives with a neck node prices itself as suspicious at once — facial weakness is the register’s loudest red flag, because it means the sandwich’s top slice is invaded. The benign census is mobile and nerve·sparing; the malignant census is fixed and nerve·stealing. The examination at the chair is thus a census of the sandwich: check the lump’s mobility, then check every branch of the goose’s foot, and the lump writes its own differential. And a last honesty about the gland’s box: the external acoustic meatus that roofs it is why parotid swellings are examined from behind the ear as well as in front — the deep lobe’s growth presses the meatus’s cartilage inward, and the patient reports a full ear before any lump is seen. The parotid’s deep lobe climbs toward the parapharyngeal space, so a deep·lobe census ends with a look into the mouth: the tonsil pushed medially is the deep lobe’s signature. The box, the sandwich, the duct and the relay — four counts that make one gland readable at the bedside.' },
    { kind: 'terms', items: [
      { term: 'Retromandibular vein', def: 'The gland’s middle tenant: formed within the parotid from the superficial temporal and maxillary veins, emerging below to join the external jugular’s root.' },
      { term: 'External carotid artery', def: 'The deepest tenant of the sandwich: enters the gland, gives the posterior auricular branch, and divides into the superficial temporal and maxillary arteries inside or at the gland’s upper edge.' },
      { term: 'Buccinator', def: 'The cheek’s muscular wall and the duct’s last doorway: the duct pierces it obliquely to open in the mouth, its obliquity serving as a valve against backflow into the gland.' },
      { term: 'Masseter', def: 'The jaw’s strongest elevator, crossed superficially by the parotid duct on the duct’s way from gland to mouth — the muscle whose anterior border turns the duct into the mouth’s direction.' },
      { term: 'Accessory parotid tissue', def: 'A small tongue of serous gland that rides the duct above the masseter, out of the box but wired the same — removed with the same nerve census in mind.' },
      { term: 'Wharton’s duct', def: 'The submandibular gland’s duct: a long floor-of-mouth run to the sublingual papilla — the honest contrast that explains where stones choose to form.' },
    ] },
    { kind: 'heading', text: 'Testing the face honestly' },
    { kind: 'para', text: 'The census earns its keep at the bedside, where the facial nerve is tested branch by branch and the parotid’s anatomy is the reason the test works. Raise the eyebrows for the temporal branches; screw the eyes shut for the zygomatic; puff the cheeks and show the teeth for the buccal pair; push the lower lip down against resistance for the marginal mandibular; tighten the neck sheet for the cervical. Each move is one branch’s post, and the examiner who knows the posts reads weakness like a map — which branch, which territory, which neighbour in the gland was disturbed.' },
    { kind: 'para', text: 'The honesty of the test is in its timing. A weakness noticed at rest is priced differently from a weakness on demand: the mimic muscles move when the patient wills them, and the will’s pathway is the same nerve the gland carries. That is why the parotid lump’s examination always ends with the face commands — brow, eyes, cheeks, lips, neck — and why a surgeon quotes those five commands in the operation note. A lump that moves with salivation is the gland; a face that moves incompletely is the nerve; and the two findings together rewrite the plan the sandwich already priced.' },
    { kind: 'derivation', title: 'The five commands as a branch census', statement: 'The bedside test is derived from the branch-to-target census, one command per post.', steps: [
      { label: 'Command 1', explanation: 'Raise the eyebrows — the temporal branches to the forehead’s frontalis.' },
      { label: 'Command 2', explanation: 'Screw the eyes shut — the zygomatic branches to the orbicularis oculi, the eye closers.' },
      { label: 'Command 3', explanation: 'Puff the cheeks and bare the teeth — the buccal pair to lip and cheek, riding above and below the duct.' },
      { label: 'Command 4', explanation: 'Push the lower lip down — the marginal mandibular to the lip’s depressors at the mandible’s edge.' },
      { label: 'Command 5', explanation: 'Tighten the neck skin — the cervical branch to the platysma’s sheet.' },
    ], result: '$\\text{5 commands} = \\text{5 branches} = \\text{the goose’s foot tested honestly}$' },
    { kind: 'para', text: 'The test also separates the honest mimics from the chewers’ family. Ask the patient to clench the jaw and the masseter bulges — the trigeminal’s motor census, untouched by parotid disease. Ask for the smile and the mimic family fires — the facial’s census, the gland’s own prisoner. Two families, two commands, two nerves: the examiner who keeps them apart never blames the wrong nerve for a jaw that bites but a mouth that will not smile. And the last honesty belongs to the relay: the gland that will not water can be tested by the same sour sip that summoned the papilla’s salute. A dry papilla on one side with a tasting tongue that reports sour as sour locates the lesion below the taste’s crossing — the relay’s periphery, the gland itself. A dry mouth everywhere with both papillas dry reads as a different census, a systemic one. The bedside derives the level from the census, exactly as the derivation promised: command by command, link by link.' },
    { kind: 'list', marker: 'roman', items: [
      'Test in 5 commands: brow, eyes, cheeks, lips, neck — one per branch.',
      'Price the lump first: mobile and nerve·sparing reads benign; fixed and nerve·stealing reads malignant.',
      'Separate the families: the jaw’s bite is V3’s census, the smile is VII’s.',
      'Close with the papilla: a dry salute on one side is the relay’s periphery, not its center.',
    ] },
    { kind: 'heading', text: 'The census closes' },
    { kind: 'para', text: 'The register of the gland is short because the craft demands it: 3 salivary pairs with the parotid the serous giant; 1 box with 3 walls; 1 sandwich with the nerve on top; 5 branches in the goose’s foot; 5 cm of duct to 1 papilla; a 5·link relay through the otic ganglion; 2 syndromes and 1 dangerous road. Every count has a stake: the nerve counts because palsy is priced first, the duct counts because the papilla is the ward’s readout, the relay counts because Frey is its misprint, the danger area counts because the road is valveless, and the other two pairs count because contrast is how the census learns. The three ward pictures — mumps with its post·pubertal warnings, the stone that chose the submandibular by honest mechanics, the pleomorphic lump that must be taken along the nerve plane — are the census wearing its ward coat. The bedside testing section converts the branches into 5 commands so the register is not merely recited but examined. The census closes as it opened — with the surgeon’s sentence: find the nerve, and the gland gives up its secrets in order.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG and FMGE stems here are branch·to·target matches, papilla landmarks, and relay chains: which branch droops the lower lip (marginal mandibular), where the duct opens (1 papilla opposite the upper second molar), which ganglion the relay passes (otic), which syndrome sweats the cheek with eating (Frey). USMLE Step 1 shapes the same census clinically: the postoperative patient whose cheek sweats at mealtime, or the parotid mass whose biopsy says pleomorphic adenoma. The honest stem never claims a specific paper printed the line; it prices the census as the examiners do.' },
    { kind: 'para', text: 'One honesty to carry: the parotid’s census is surgical, not merely descriptive. A register learned as a list is forgotten; a register learned as an operation — find the nerve, respect the sandwich, follow the duct, mind the valveless road — survives the ward. And with the gland closed, the walk returns to the nerves themselves: 5.3 takes the twelve cranial nerves one by one, exit by exit, sign by sign — the twelve doors 5.1 drilled, the gland’s nerve 5.2 crafted, and the ten others waiting with the sign each leaves when injured — and the facial nerve met here inside the gland will be met there again at the foramen where its whole journey begins.' },
    {
      kind: 'exercises',
      title: 'The parotid census: 15 drills',
    sets: [
      { level: 'L1', questions: [
        { q: 'Name the 3 salivary pairs and say which is fully serous.',
          solution: [
            'Setup: the census is short, so take the pairs in size order.',
            'Now the parotid: the largest, entirely serous, seated behind the ramus.',
            'So the submandibular: mixed serous and mucous, below the mandible’s floor.',
            'Check the sublingual: the smallest pair, resting under the tongue’s mucosa.',
            'Hence parotid, submandibular, sublingual — with the parotid the serous giant.',
          ],
          answer: 'Parotid (largest, fully serous), submandibular (mixed), sublingual (smallest).' },
        { q: 'Where does the parotid duct open into the mouth?',
          solution: [
            'Setup: the duct’s mouth is a named landmark, so pin it to a tooth.',
            'Now count the teeth: the papilla sits opposite the upper second molar.',
            'So place it: a small raised dome on the cheek’s inner wall.',
            'Check the delivery: the duct pierces the buccinator to reach exactly there.',
            'Hence the duct opens as 1 papilla opposite the upper second molar.',
          ],
          answer: 'As 1 papilla on the inner cheek, opposite the upper second molar.' },
      ] },
      { level: 'L2', questions: [
        { q: 'List the in·gland sandwich in depth order and say what each tenant is.',
          solution: [
            'Setup: the sandwich has 3 tenants, so read it superficial to deep.',
            'Now the top slice: the facial nerve, the surgeon’s master key.',
            'So the middle: the retromandibular vein, collecting the gland’s venous blood.',
            'Check the bottom: the external carotid artery, the gland’s deepest tenant.',
            'Hence nerve outside, vein in the middle, artery deepest — the sandwich law.',
          ],
          answer: 'Facial nerve (superficial), retromandibular vein (middle), external carotid artery (deepest).',
          figures: [{ caption: 'Figure 6 (solution) · The sandwich drawn: nerve, vein, artery — depth order priced.', svg: anat5BFig2({ aria: 'the sandwich depth order with facial nerve superficial, retromandibular vein middle, external carotid artery deepest' }) }] },
        { q: 'Name the 5 terminal branches of the facial nerve and give each its target.',
          solution: [
            'Setup: the goose’s foot fans 5 branches, so take them by territory.',
            'Now above: temporal to the forehead, zygomatic to the eye closers.',
            'So the middle: buccal to lip and cheek, riding above and below the duct.',
            'Check below: marginal mandibular to the lower lip, cervical to the platysma.',
            'Hence the census: temporal, zygomatic, buccal ×2, marginal mandibular, cervical.',
          ],
          answer: 'Temporal (forehead), zygomatic (eye closers), buccal ×2 (lip and cheek), marginal mandibular (lower lip), cervical (platysma).',
          figures: [{ caption: 'Figure 7 (solution) · The branch·to·target census: 5 branches, 5 posts.', svg: anat5BSol1({ aria: 'the five facial nerve branches matched to their targets in five rows' }) }] },
        { q: 'What splits the parotid into its 2 lobes, and where does the splitting trunk enter?',
          solution: [
            'Setup: the lobes are made by a structure, not a plane, so name the structure.',
            'Now the trunk: the facial nerve enters at the stylomastoid foramen.',
            'So the split: its intraparotid division divides the gland into superficial and deep lobes.',
            'Check the craft: the surgeon finds the trunk first precisely because it owns the plane.',
            'Hence the nerve splits the gland; it enters at the stylomastoid foramen.',
          ],
          answer: 'The facial nerve splits the gland into superficial and deep lobes; it enters at the stylomastoid foramen.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Trace the parotid duct’s course in its 3 acts with the lengths and landmarks.',
          solution: [
            'Setup: the duct is 5 cm and 3 acts, so walk it act by act.',
            'Now act 1: the duct sets out from the gland’s anterior border.',
            'So act 2: it crosses the masseter and turns a right angle at the muscle’s edge.',
            'Check act 3: it pierces the buccinator obliquely and opens by the upper second molar.',
            'Hence gland, crossing, entry — 5 cm ending in 1 papilla.',
          ],
          answer: 'From the gland across the masseter, a right·angle turn at the muscle’s anterior border, through the buccinator to the papilla opposite the upper second molar.' },
        { q: 'Name the capsule’s 2 sensory nerves and say what each territory is.',
          solution: [
            'Setup: the capsule carries a pair, so split the territory.',
            'Now the first: the auriculotemporal nerve, arriving from V3 above and behind.',
            'So its ground: the gland’s surface itself.',
            'Check the second: the great auricular nerve, climbing from the cervical plexus over the sternocleidomastoid.',
            'Hence auriculotemporal for the gland surface, great auricular for the sheath edge.',
          ],
          answer: 'Auriculotemporal (gland surface, from V3) and great auricular (capsule and overlying skin, from the cervical plexus).' },
        { q: 'Why do parotid swellings hurt characteristically on eating?',
          solution: [
            'Setup: pain on eating points to secretion against a wall, so name the wall.',
            'Now the capsule: tough and bound by investing fascia.',
            'So the mechanics: secretion swells the gland against a box that cannot stretch.',
            'Check the trigger: eating summons saliva, which raises the pressure sharply.',
            'Hence the characteristic tenderness: secretion against a rigid box.',
          ],
          answer: 'Eating summons secretion; the swollen gland rises against a tough, unyielding capsule, and the pressure is the pain.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Walk the parotid’s parasympathetic relay through all 5 links.',
          solution: [
            'Setup: the relay is a chain of 5, so take the links in order.',
            'Now the first: preganglionic fibres leave in CN IX.',
            'So the second: they ride the lesser petrosal nerve to the foramen ovale.',
            'Check the third and fourth: through the ovale, they synapse in the otic ganglion.',
            'Check the fifth: postganglionic fibres ride the auriculotemporal nerve into the gland.',
            'Hence IX → lesser petrosal → ovale → otic → auriculotemporal → secretion.',
          ],
          answer: 'CN IX → lesser petrosal nerve → foramen ovale → otic ganglion → auriculotemporal nerve into the gland.',
          figures: [{ caption: 'Figure 8 (solution) · The 5·link relay from the brainstem to the gland, drawn as a chain.', svg: anat5BSol2({ aria: 'the five link parotid relay chain from glossopharyngeal through lesser petrosal, foramen ovale, otic ganglion to auriculotemporal' }) }] },
        { q: 'Explain Frey syndrome as the relay’s misprint.',
          solution: [
            'Setup: the syndrome is postoperative, so start at the operation.',
            'Now the cut: parotidectomy divides the auriculotemporal’s relay to the gland.',
            'So the miswiring: parasympathetic fibres regrow along the cut sheath into the skin’s sweat glands.',
            'Check the readout: eating, which should water the mouth, sweats the cheek instead.',
            'Hence Frey syndrome: gustatory sweating — the relay misprinted onto the wrong organ.',
          ],
          answer: 'After parotidectomy, regrowing parasympathetic fibres rewire into sweat glands of the cheek skin; eating sweats the face — Frey syndrome.' },
        { q: 'Which branch does the lower lip most depend on, and what does its loss look like?',
          solution: [
            'Setup: the lower lip has one named nerve, so name it.',
            'Now the branch: the marginal mandibular, crossing the mandible low and exposed.',
            'So its targets: the lower lip’s depressor muscles.',
            'Check the loss: when the patient bares the teeth, the mouth sags to the injured side.',
            'Hence the marginal mandibular is the lower lip’s nerve, and its loss is the droop.',
          ],
          answer: 'The marginal mandibular branch; its loss shows as a drooping lower lip on the injured side when the teeth are bared.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Draw the danger area’s route from face to skull and price its honesty.',
          solution: [
            'Setup: the route has 3 stations, so place them in order.',
            'Now the first: the facial vein at the medial angle of the eye.',
            'So the second: the superior ophthalmic vein, running back with the ophthalmic artery.',
            'Check the third: the cavernous sinus, inside the skull — and no valves anywhere on the road.',
            'Hence squeeze a medial·angle pimple and infection climbs a valveless road: the danger area priced.',
          ],
          answer: 'Facial vein → superior ophthalmic vein → cavernous sinus, all valveless: the danger area’s 1 route.',
          figures: [{ caption: 'Figure 9 (solution) · The valveless road from the medial angle to the cavernous sinus.', svg: anat5BSol3({ aria: 'the danger area route from the medial angle of the eye via facial vein and superior ophthalmic vein to the cavernous sinus' }) }] },
        { q: 'Contrast the muscles of expression with the muscles of mastication by nerve and depth.',
          solution: [
            'Setup: two muscle families share the face, so split them by plane and nerve.',
            'Now the mimics: muscles of facial expression sit in the superficial fascia.',
            'So their nerve: the facial, the one the parotid carries in its sandwich.',
            'Check the chewers: muscles of mastication lie deeper, all supplied by the trigeminal’s mandibular division.',
            'Hence superficial mimics to VII, deep chewers to V3 — and the parotid stands between them.',
          ],
          answer: 'Expression muscles: superficial fascia, supplied by VII. Mastication muscles: deeper plane, supplied by V3.' },
      ] },
      { level: 'L6', questions: [
        { q: 'A post·parotidectomy patient sweats over the cheek when eating. Explain the lesion and name the syndrome.',
          solution: [
            'Setup: the symptom is eating·locked, so open the relay census.',
            'Now the normal relay: IX through the otic ganglion should water the mouth via the gland.',
            'So the lesion: the cut auriculotemporal sheath let parasympathetic fibres regrow into sweat glands.',
            'Check the mismatch: the stimulus is salivary, the readout is sweat — the misprint is the diagnosis.',
            'Hence the relay’s misprint named: Frey syndrome, gustatory sweating.',
          ],
          answer: 'Frey syndrome: parasympathetic salivary fibres misregrew into cheek sweat glands after parotidectomy.' },
        { q: 'Assemble the whole gland census into one operation plan and price each step’s stake.',
          solution: [
            'Setup: the operation follows the lesson’s order, so plan it stepwise.',
            'Now step 1: find the facial nerve at the stylomastoid foramen — palsy is the first risk.',
            'So step 2: follow the trunk through the sandwich, splitting the 2 lobes along its plane.',
            'Check step 3: spare the relay and the capsule’s 2 sensory nerves where disease allows.',
            'Check step 4: lift the specimen with the duct’s course respected, and mind the marginal mandibular at the mandible’s edge.',
            'Hence the operation is the lesson: find the nerve, respect the sandwich, mind the branches, price the relay.',
          ],
          answer: 'Find VII first, split the lobes along its plane, spare relay and capsule nerves, respect the duct and the marginal mandibular — the census as an operation.' },
      ] },
    ],
    },
    {
      kind: 'quiz',
      title: 'The parotid quiz: 5 pins',
    items: [      {
        q: 'The parotid duct opens in the mouth opposite which landmark?',
        options: ['the lower lateral incisor', 'the upper second molar', 'the upper central incisor', 'the lower first molar', 'the palate’s midline raphe'],
        answer: 1,
        explain: 'The duct’s papilla is the ward’s readout and its address is dental: it sits opposite the upper second molar, the (b) row. (a) the lower lateral incisor is nowhere near the buccinator’s course; (c) the upper central incisor belongs to the midline; (d) the lower first molar is on the wrong arch; (e) the midline raphe carries no duct. The 5 cm duct crosses the masseter, turns at its edge, pierces the buccinator, and ends by that one molar — the census’s dental signature, priced honestly.',
      },
      {
        q: 'Which structure lies most superficially inside the parotid gland?',
        options: ['the external carotid artery', 'the retromandibular vein', 'the auriculotemporal nerve', 'the facial nerve', 'the great auricular nerve'],
        answer: 3,
        explain: 'The sandwich law prices depth: the facial nerve is the top slice — row (d). (a) the external carotid is the deepest tenant; (b) the retromandibular vein holds the middle; (c) the auriculotemporal rides the gland’s surface from outside, not inside the sandwich; (e) the great auricular is a capsule nerve entirely outside the gland. Finding the nerve first is the whole craft, because the 2 lobes are made by its trunk and the 5 branches fan from it.',
      },
      {
        q: 'The parotid’s parasympathetic relay synapses in which ganglion?',
        options: ['the ciliary ganglion', 'the pterygopalatine ganglion', 'the otic ganglion', 'the submandibular ganglion', 'the geniculate ganglion'],
        answer: 2,
        explain: 'The 5·link relay lands at the otic ganglion, row (c), below the foramen ovale. (a) the ciliary serves the eye via III; (b) the pterygopalatine serves the lacrimal and palatal glands via VII; (d) the submandibular serves the submandibular and sublingual glands via VII; (e) the geniculate is VII’s sensory ganglion, not a parasympathetic switch. The relay chain is IX, then lesser petrosal, then the ovale door, then otic, then auriculotemporal into the gland.',
      },
      {
        q: 'Gustatory sweating of the cheek after parotidectomy is named:',
        options: ['Bell syndrome', 'Horner syndrome', 'Ramsay Hunt syndrome', 'Frey syndrome', 'Sjögren syndrome'],
        answer: 3,
        explain: 'The misprinted relay is Frey syndrome — row (d). (a) Bell names the facial palsy, not the sweat; (b) Horner is the sympathetic triad of the neck’s chain; (c) Ramsay Hunt is the VII zoster syndrome with ear vesicles; (e) Sjögren is the dry·gland autoimmune census. In Frey, parasympathetic fibres that should feed the gland regrow into the skin’s sweat glands — eating sweats the cheek, the relay’s misprint made visible.',
      },
      {
        q: 'The trunk that is found first at the stylomastoid foramen is the:',
        options: ['glossopharyngeal nerve', 'vagus nerve', 'hypoglossal nerve', 'accessory nerve', 'facial nerve'],
        answer: 4,
        explain: 'The stylomastoid foramen is VII’s exit, and the trunk found there is the facial nerve — row (e) — that enters the gland to make the 2 lobes and fan the 5 branches. (a) IX exits with the jugular trio; (b) X rides the jugular foramen to the chest; (c) XII leaves by its own canal to the tongue; (d) XI exits the jugular foramen to the shoulder muscles. Only VII leaves by the stylomastoid door into the parotid’s box, which is why the surgeon finds it first.',
      },

    ],
    },
  ],
}

export const lessonAnat503: Lesson = {
  id: 'anat-the-twelve-nerves-walked-with-their-signs',
  number: '5.3',
  title: 'The Twelve Nerves Walked with Their Signs',
  concepts: [
    'cranial nerves',
    'corneal reflex',
    'parasympathetic ganglia',
    'extraocular muscles',
    'Bell palsy',
    'chorda tympani',
  ],
  objectives: [
    'Walk all 12 cranial nerves with exit, distribution and the injury sign each leaves.',
    'Derive the SO4·LR6 census and read the three eye·mover palsies at a glance.',
    'Split the trigeminal’s 3 divisions and price the corneal reflex’s afferent·efferent pair.',
    'Trace VII’s canal journey and the chorda tympani’s middle·ear honesty.',
    'Hang the 4 parasympathetic ganglia on their carrier nerves and close the autonomic loop.',
  ],
  prerequisites: ['anat-the-parotids-facial-nerve-craft'],
  blocks: [
    { kind: 'para', text: '5.1 drilled the doors; 5.2 crafted the gland that owns one nerve. Now the walk meets all twelve — every cranial nerve taken once with three questions: where does it exit, what does it distribute, and what sign does it leave when injured. The census is the exam’s most constant register because every stem prices the same trio. The map is already built: 4 nerves cross the superior orbital fissure, 2 share the internal acoustic meatus, 3 share the jugular foramen, and the rest own doors of their own. This lesson walks the twelve in order, signs first, and hangs the autonomic lanterns where they belong.' },
    { kind: 'heading', text: 'The walk’s contract' },
    { kind: 'callout', tone: 'definition', title: 'Cranial nerves', text: 'The 12 paired nerves that leave the brainstem and skull to serve the head and neck — three of them pure sensory, five effectively motor, four mixed — each with a named exit, a named territory, and a named injury sign.' },
    { kind: 'para', text: 'The contract is honest about the numbering. I and II attach to the forebrain rather than the brainstem, but the census counts them anyway. The exits table was 5.1’s map: I through the cribriform plate, II through the optic canal, III, IV and VI with V’s ophthalmic division through the superior orbital fissure, V2 through the foramen rotundum, V3 through the foramen ovale, VII and VIII through the internal acoustic meatus, IX, X and XI through the jugular foramen, XII through the hypoglossal canal. Eleven doors, twelve nerves, one table — the walk reads the table aloud and then prices each nerve’s territory.' },
    { kind: 'figure', caption: 'Figure 1 · The twelve exits mapped on the skull base: 1 nerve in the anterior fossa, 5 in the middle, 6 in the posterior.', svg: anat5CFig1({ aria: 'the twelve cranial nerve exits mapped on the skull base in three fossa bands with numbered badges' }) },
    { kind: 'heading', text: 'The eye movers' },
    { kind: 'para', text: 'The orbit holds 6 extraocular muscles — 4 recti and 2 obliques — and the census of their supply is the famous SO4·LR6: the *superior oblique* belongs to IV alone, the *lateral rectus* to VI alone, and all the rest — medial rectus, inferior rectus, superior rectus, inferior oblique — to III. III also lifts the eyelid and carries the pupil’s constrictor through the ciliary ganglion. The census is best derived, not memorized: III owns most of the orbit’s movers because it is the orbit’s great motor; IV and VI are the two specialists whose jobs are so directional they earned their own nerves. The three palsy postures follow from the census and are the exam’s favorite trio. An III palsy puts the eye down and out with the lid drooping and the pupil wide — the mover of 4 and the lid’s lifter and the pupil’s brake all lost together. An IV palsy costs the down·and·in look, so the patient tilts the head away from the weak side to keep the eyes level, and the double vision is vertical. A VI palsy lets the eye drift inward — the convergent squint — because the outward mover is out. Three postures, three nerves, read at the door.' },
    { kind: 'figure', caption: 'Figure 2 · The SO4·LR6 census: 6 movers drawn, III’s 4 named, the 2 exceptions flagged.', svg: anat5CFig3({ aria: 'the six extraocular muscles each labelled with its nerve, four to third nerve and the two exceptions to fourth and sixth' }) },
    { kind: 'para', text: 'IV carries two honesties the register loves. It is the only nerve to leave the dorsal brainstem — every other cranial nerve exits ventrally or laterally — and it crosses within the skull before its long ride, which prices its vulnerability. VI carries the other honesty: it has the longest course inside the subarachnoid space of any cranial nerve, climbing the clivus before turning into the cavernous sinus. Raised intracranial pressure stretches that long course first, so a convergent squint without a local cause is a neurological warning, not an eye problem. The exam prices both honesties as the exceptions to the ordinary walk.' },
    { kind: 'callout', tone: 'insight', title: 'Why the palsy trio reads at the door', text: 'Each posture is the muscle census wearing its injury: remove the mover and the eye rests where its remaining muscles pull. The ward reads III as down·and·out, IV as the tilt, VI as the inward drift — three postures derived, not memorized.' },
    { kind: 'heading', text: 'The face and the ear' },
    { kind: 'para', text: 'V is the face’s great sensory census with 3 divisions: V1 ophthalmic through the superior orbital fissure, V2 maxillary through the rotundum, V3 mandibular through the ovale — V3 also carrying the chewing muscles’ motor. V1 is the corneal reflex’s afferent: a wisp of cotton on the cornea travels V1 to the brainstem, and the blink returns through VII to the orbicularis oculi. The reflex pairs two nerves the exam loves to split: a numb cornea that still blinks when touched on the other side prices V1; a touch felt but never blinked prices VII. The corneal census is thus the cleanest two·nerve test in the head.' },
    { kind: 'para', text: 'VII is the face’s great motor — and 5.2’s gland nerve. Its exit is the internal acoustic meatus with VIII, then the facial canal through the middle ear’s wall, then the stylomastoid foramen into the parotid’s box. Along the canal it drops 2 honesties: the stapedius branch (the tiny muscle that damps the ossicle chain — its loss makes sounds painfully loud, the hyperacusis census) and the chorda tympani, which crosses the tympanic membrane carrying taste from the anterior two·thirds of the tongue and the submandibular relay. The canal’s geography is the prognosis’ geography: injury above the middle·ear stretch loses taste and hyperacusis with the face; the classic Bell palsy below it droops the face while taste and hearing are kept.' },
    { kind: 'figure', caption: 'Figure 3 · VII’s canal journey: meatus with VIII, the canal above the oval window with the stapedius branch, the chorda tympani crossing, the stylomastoid exit.', svg: anat5CFig4({ aria: 'the facial nerve journey from the internal acoustic meatus through the facial canal above the oval window with the chorda tympani branch crossing the tympanic membrane to the stylomastoid foramen' }) },
    { kind: 'callout', tone: 'warn', title: 'Bell palsy priced', text: 'The classic Bell palsy is a VII lesion below the canal’s middle·ear stretch: the whole half of the face droops, the eye will not shut, the forehead will not wrinkle — and taste and hearing survive. Forehead sparing instead reads as a stroke: the forehead’s cortical supply is double, the nuclear supply single. One reflex, two honesties, both examinable.' },
    { kind: 'para', text: 'VIII is the meatus’s other tenant and the inner ear’s census: the cochlear half hears, the vestibular half balances. Its injury is deafness with tinnitus and vertigo — the sign pair that names the nerve, because VII passing the same meatus leaves a face, not an ear. The two nerves sharing one door make the meatus the exam’s cleanest discriminator: a lesion here that keeps the face and costs the ear is VIII; one that costs both prices the meatus itself, as a tumour growing between the tenants would.' },
    { kind: 'heading', text: 'The swallowers and the tongue' },
    { kind: 'para', text: 'IX, X, XI and XII are the neck’s four, and their signs are the exam’s cleanest matches. IX carries the posterior third’s taste and the gag reflex’s afferent — touch the tonsil’s side and the gag runs IX in, X out. X is the swallow’s great motor: its palsy hoarsens the voice and drops the palate on the injured side, so the uvula — hanging from the good side’s intact lift — deviates away from the lesion. XI is the shoulder census: its palsy wastes the trapezius and the sternocleidomastoid, and the shoulder drops while the head cannot turn with its old force against resistance. XII is the tongue census: its palsy wastes the tongue’s own side, and on protrusion the tongue deviates toward the lesion — the weak side pushes less, the strong side pushes it over.' },
    { kind: 'para', text: 'X deserves one honesty beyond the neck: it is the parasympathetic giant of the body, riding from the neck into chest and abdomen — the lung’s cough census, the heart’s slowing census, the gut’s peristalsis census all ride X. The head·and·neck exam prices its neck signs, but the whole·body exam prices its reach. And IX prices its own honesty: the carotid sinus’s baroreceptor census rides IX as well — the reflex that slows the heart when the neck’s pressure receptors are squeezed. The neck’s four are thus not only swallowers; they are the body’s autonomic doorway.' },
    { kind: 'callout', tone: 'insight', title: 'The uvula and the tongue: away and toward', text: 'The two deviation signs are the walk’s favorite trap. The uvula deviates AWAY from the injured X (the good side lifts it across); the tongue deviates TOWARD the injured XII (the weak side cannot hold its own ground). Away for the palate, toward the tongue — the census in two words.' },
    { kind: 'para', text: 'The autonomic lanterns close the walk. Four parasympathetic ganglia hang on 3 carriers: the ciliary on III (the pupil’s constrictor and the ciliary muscle for near focus), the pterygopalatine and submandibular both on VII (lacrimal, palatal, nasal; submandibular and sublingual), and the otic on IX (the parotid — 5.2’s relay replayed). Each ganglion sits beside its target and posts the postganglionic fibres the last mile. The census turns the reflexes and secretions of the head into one wired family: touch the cornea (V1 in, VII out), taste the front of the tongue (VII’s chorda), taste the back (IX), water the eye (VII), water the mouth (VII then IX). The lanterns are the census’s punctuation.' },
    { kind: 'figure', caption: 'Figure 4 · The 4 parasympathetic ganglia, each hanging on its carrier nerve with its target named.', svg: anat5CSol3({ aria: 'the four parasympathetic ganglia each shown hanging from its carrier nerve with target organs named' }) },
    { kind: 'example', title: 'Reading a mixed·nerve lesion at the bedside', steps: [
      '(i) The patient droops on one whole half of the face, forehead included, and says food pools in the cheek.',
      '(ii) Taste is tested: the anterior two·thirds is lost on that side — the chorda tympani rides with the face.',
      '(iii) Sounds are painfully loud in that ear — the stapedius branch died with the taste.',
      '(iv) The census locates the lesion above the middle·ear stretch of the facial canal, not the classic Bell level.',
      '(v) The canal’s geography is the prognosis’ geography: the higher the injury, the more the census carries.',
    ] },
    { kind: 'table', caption: 'The twelve at a glance: exit, territory, sign', head: ['Nerve', 'Exit', 'Territory', 'Sign when injured'], rows: [
      ['I olfactory', 'cribriform plate', 'smell', 'anosmia'],
      ['II optic', 'optic canal', 'vision', 'blindness; the afferent pupil'],
      ['III oculomotor', 'superior orbital fissure', 'eye movers plus lid and pupil', 'down·and·out eye, ptosis, wide pupil'],
      ['IV trochlear', 'superior orbital fissure', 'superior oblique', 'vertical diplopia, head tilt'],
      ['V trigeminal', 'fissure · rotundum · ovale', 'face sensation, chewing', 'facial numbness; weak bite'],
      ['VI abducens', 'superior orbital fissure', 'lateral rectus', 'convergent squint'],
      ['VII facial', 'internal acoustic meatus', 'expression, taste, glands', 'Bell palsy, hyperacusis, dry eye'],
      ['VIII vestibulocochlear', 'internal acoustic meatus', 'hearing and balance', 'deafness, tinnitus, vertigo'],
      ['IX glossopharyngeal', 'jugular foramen', 'posterior taste, gag in', 'gag lost on the touched side'],
      ['X vagus', 'jugular foramen', 'palate, larynx, the chest', 'hoarseness, uvula away'],
      ['XI accessory', 'jugular foramen', 'shoulder muscles', 'shoulder drop, weak head turn'],
      ['XII hypoglossal', 'hypoglossal canal', 'tongue movement', 'tongue toward the lesion'],
    ] },
    { kind: 'derivation', title: 'The corneal reflex priced as a two·nerve test', statement: 'The reflex is argued from the census, not memorized.', steps: [
      { label: 'Stimulus', explanation: 'A wisp on the cornea travels V1, the ophthalmic division, into the brainstem — the afferent arm.' },
      { label: 'Switch', explanation: 'The brainstem links the afferent to both facial nuclei — the reflex blinks both eyes consensually.' },
      { label: 'Motor', explanation: 'The blink returns through VII to the orbicularis oculi — the efferent arm.' },
      { label: 'Readout', explanation: 'Touch felt but not blinked prices VII; touch not felt prices V1; both eyes failing together prices the brainstem link.' },
    ], result: '$\\text{V1 in} \\to \\text{brainstem} \\to \\text{VII out: the corneal census closes both eyes}$' },

    { kind: 'formula', name: 'the walk’s contract', latex: '\\text{nerve} = \\text{door} + \\text{territory} + \\text{sign}', note: 'Three questions per nerve: the exit from 5.1’s map, the territory the ward tests, the sign the injury leaves. The table is the exam’s constant register because the three columns are.' },
    { kind: 'heading', text: 'The mixed four, walked whole' },
    { kind: 'para', text: 'The walk now gives the great mixed four their whole paragraphs, because their censuses are the wards’ daily bread. V walks the face’s sensation in three floors: V1 the forehead and the cornea, V2 the cheek and the upper lip, V3 the jaw’s skin and the tongue’s front floor — and V3 alone carries motor, the chewing muscles’ census. A V3 palsy weakens the bite and numbs the jaw’s floor; a V2 palsy numbs the cheek and the upper teeth; a V1 palsy blots the cornea’s warning. The three floors are the exam’s favorite sensory map, and the corneal reflex above is the floor that pairs with VII.' },
    { kind: 'para', text: 'VII walks the face’s motion and taste as one journey: the meatus with VIII, the canal above the oval window dropping the stapedius and the chorda tympani, the stylomastoid foramen into 5.2’s gland, the goose’s foot across the face. The census prices the journey because every stage leaves a different signature: the meatus takes hearing with the face, the canal takes taste and damping, the foramen onward takes the face alone. The exam’s VII stems are geography stems — where does the face droop alone, where with taste, where with hyperacusis — and the canal’s answer is always the same table. IX walks a short territory with a long reach: the posterior third’s taste, the gag’s afferent arm, the stylopharyngeus’s lift, the carotid sinus’s pressure report, and 5.2’s relay to the parotid. Its exam census is the reflex pair — IX in, X out — and its honest stem is the middle·ear neighbour: IX gives the tympanic plexus its sensory branch, so an middle·ear disease can dull the throat’s taste side. The short nerve keeps its own honesty: a gag that dies on one side with a hoarse voice next door prices IX and X together at the jugular’s door.' },
    { kind: 'para', text: 'X walks the longest territory of the twelve: the palate’s lift and the larynx’s voice in the neck, then the chest’s lungs and heart, then the gut’s march to the colon’s bend. The neck prices two signs — hoarseness and the uvula away — and the body prices the rest: the cough reflex’s afferent census rides X, the heart’s slowing rides X, the gut’s peristalsis rides X. Its recurrent branch is the swallow’s most surgical fibre and 5.4’s whole subject: the nerve that hooks the arch, climbs in the groove, and supplies every intrinsic laryngeal muscle but one. The mixed four end where the surgical honesty begins.' },
    { kind: 'para', text: 'The cavernous sinus closes the section with its own crowded census, because the walk’s four eye nerves and two face divisions all pass through its walls. Inside the sinus run III, IV, V1, V2 and VI beside the internal carotid artery; outside its wall sits the pituitary beneath. The exam prices the crowd as stems: a sinus thrombosis takes the eye movers and the forehead’s sensation together; a pituitary tumour climbing into the sinus takes the same crowd from below. The orbit’s nerves, the face’s divisions and the carotid share one room — the census that explains why a cavernous lesion reads as so many nerves at once.' },
    { kind: 'derivation', title: 'The gag reflex priced as a two·nerve test', statement: 'The gag is argued from the census exactly as the cornea was.', steps: [
      { label: 'Stimulus', explanation: 'A touch on the posterior tongue or tonsil side travels IX into the brainstem — the afferent arm.' },
      { label: 'Switch', explanation: 'The brainstem links IX’s afferent to the vagal motor nuclei.' },
      { label: 'Motor', explanation: 'The gag returns through X: the palate lifts and the pharynx contracts — the efferent arm.' },
      { label: 'Readout', explanation: 'Touch felt but no gag prices X; no gag with numbness prices IX; both sides dead together prices the brainstem link.' },
    ], result: '$\\text{IX in} \\to \\text{brainstem} \\to \\text{X out: the gag closes both arms}$' },
    { kind: 'example', title: 'Localizing a jugular·foramen lesion', steps: [
      '(i) The voice is hoarse and the palate sags on one side — X’s neck census.',
      '(ii) The gag dies when that tonsil side is touched but the patient feels it — IX’s afferent gone.',
      '(iii) The shoulder drops and the head turn weakens — XI’s trapezius and sternocleidomastoid.',
      '(iv) Hearing is kept and the face moves — the meatus’s tenants are safe, doors apart.',
      '(v) The census pins the lesion where IX, X and XI share one door: the jugular foramen.',
    ] },
    { kind: 'table', caption: 'The two deviations and the two reflexes', head: ['Test', 'Afferent', 'Efferent', 'The readout'], rows: [
      ['Corneal reflex', 'V1', 'VII', 'felt but not blinked prices VII'],
      ['Gag reflex', 'IX', 'X', 'felt but not gagged prices X'],
      ['Uvula at rest', '—', 'X', 'deviates away from the injured side'],
      ['Tongue protrusion', '—', 'XII', 'deviates toward the injured side'],
    ] },
    { kind: 'list', marker: 'roman', items: [
      'The mixed four: V the face’s floors, VII the face’s journey, IX the short reach, X the long reach.',
      'The cavernous crowd: III, IV, V1, V2 and VI share the sinus walls with the carotid.',
      'The two reflexes: cornea V1→VII, gag IX→X — both priced by the felt·but·silent test.',
      'The two deviations: uvula away (X), tongue toward (XII).',
    ] },
    { kind: 'para', text: 'The dry mouth closes the census with its last honesty, because the secretomotor half of the walk is examinable from both ends. A dry mouth with both papillas dry and tears flowing prices a systemic census — fever, dehydration, the medicines the ward chart carries. A dry mouth on one side with a wet eye and a tongue that tastes the front poorly prices VII’s relay below the pterygopalatine lantern — the submandibular switch. And a dry mouth with the ear’s floor numb prices IX’s relay: the otic lantern out, the parotid dry, the auriculotemporal silent. Three dry readings, three doors — the census that turns a complaint into an address.' },
    { kind: 'para', text: 'The walk also owes the honest naming of what it is not. A cranial·nerve table is not a brainstem table: the nuclei sit inside the brainstem, the nerves outside, and a lesion can take the nuclei with the corticospinal tract beside them — the alternating hemiplegia stems the neurology exam prices. Nor is the table a spinal·nerve table: the head’s census ends at the neck’s own C1 to C4, whose sensory floors the trigeminal’s neck overlap prices. The twelve are the head’s nerves; the brainstem and the cord are their rooms. The census keeps its borders honestly, and the exam keeps its stems inside them.' },
    { kind: 'para', text: 'The pressure honesty is worth its own closing paragraph because it binds the walk to 5.1’s doors. The exits table named where each nerve leaves; the pressure census asks where each nerve can be squeezed between its door and its target. III, IV and VI squeeze together in the cavernous sinus and at the superior orbital fissure; VII squeezes alone in its canal; IX, X and XI squeeze together at the jugular foramen and in the retrocochlear angle where the meatus’s neighbours sit. The ward’s stems read these squeezes as syndromes — cavernous, canal, jugular, angle — and every syndrome is the exits map wearing pressure. The census closes where it began: the doors, the rooms between, and the signs when the rooms crowd.' },
    { kind: 'para', text: 'And the tongue’s own honesty deserves its closing line, because XII’s census is the walk’s most quoted and most misquoted. Protrusion asks the tongue to push; the genioglossus is the pusher; the injured side’s push fails; the tip swings toward the lesion. But ask the patient to rest the tongue on the floor of the mouth and the waste tells the same story without the push: the hemiatrophy sits on the injured side, fasciculating in chronic lesions. The push prices the nerve’s function; the waste prices its time. Both rows belong to XII, and the stem that prints both is the stem that was written from the ward. The meatus’s room also prices its tumour, because the vestibular schwannoma is the census’s slow tenant. It grows from VIII’s sheath inside the meatus, and the census reports in order: hearing first (VIII’s cochlear fibres squeezed), then the face (VII stretched against the meatus wall), then the trigeminal’s touch (V1 numbed as the tumour reaches the angle), and finally the long·pressure signs. The exam prints the early rows; the ward prints the late ones. The tenant is benign and slow, but its address is crowded — the meatus that held 2 nerves holds the census’s most surgical tumour.' },
    { kind: 'heading', text: 'The signs table priced' },
    { kind: 'para', text: 'The exam corner prices the table as stems. The matching stems ask nerve for door: 4 through the fissure, 2 through the meatus, 3 through the jugular. The posture stems ask the eye trio: down·and·out for III, the tilt for IV, the inward drift for VI. The reflex stems ask the pairs: cornea V1·in VII·out, gag IX·in X·out. The deviation stems ask the two directions: uvula away for X, tongue toward for XII. And the canal stems ask VII’s geography: above the middle·ear stretch loses taste and hyperacusis, below keeps them. Every stem is a row of the table wearing clothes.' },
    { kind: 'table', caption: 'The mixed four at a glance', head: ['Nerve', 'Head census', 'Body census', 'The signature stem'], rows: [
      ['V trigeminal', '3 sensory floors + chewing', 'none', 'numb floor + weak bite names the division'],
      ['VII facial', 'expression, taste, glands, damping', 'none', 'droop + taste + hyperacusis localizes the canal'],
      ['IX glossopharyngeal', 'posterior taste, gag in, sinus', 'none', 'the gag dies on the touched side'],
      ['X vagus', 'palate, larynx', 'lungs, heart, gut', 'hoarseness + uvula away'],
    ] },
    { kind: 'para', text: 'The table’s last column is the lesson’s exam theory in one row each: every stem is a signature wearing clothes. The signature is derived from the census — the floors, the canal, the reflex arms, the deviations — and the derivation is why the census is taught instead of memorized. A student who can rebuild the table from the census can answer any stem the exam invents; a student who memorized the table can answer the ones already printed. The library’s honesty prices the first student, and the twelve walk again as the drill.' },
    { kind: 'para', text: 'One honesty the table demands: the census is a map of the whole nerve, not of every fibre. VII’s motor census is the face, but its intermediate root carries taste and gland fibres; X’s neck census is the palate and larynx, but its thoracic census rides on. The exam prices the dominant territory; the ward prices the exceptions; and the student who walks the nerve whole prices both at once. Both honours are paid by walking the nerve whole — exit, territory, sign — which is why the walk’s contract asked three questions and refused to stop at one. The table earns its constancy honestly: it is checked at every ward door and every exam desk, and it has never once needed a rewrite — only a reader.' },
    { kind: 'list', marker: 'roman', items: [
      '4 nerves through the superior orbital fissure: III, IV, V1 and VI.',
      '2 nerves through the internal acoustic meatus: VII and VIII.',
      '3 nerves through the jugular foramen: IX, X and XI.',
      '6 extraocular muscles: III owns 4, IV owns the superior oblique, VI owns the lateral rectus.',
      '4 parasympathetic ganglia on 3 carriers: ciliary on III, pterygopalatine and submandibular on VII, otic on IX.',
    ] },
    { kind: 'terms', items: [
      { term: 'SO4·LR6', def: 'The eye·mover census: the superior oblique belongs to IV, the lateral rectus to VI, all the rest to III.' },
      { term: 'Corneal reflex', def: 'The two·nerve blink: V1 afferent, VII efferent — felt but not blinked prices VII, not felt prices V1.' },
      { term: 'Chorda tympani', def: 'VII’s middle·ear branch: taste from the anterior two·thirds and the submandibular relay, crossing the tympanic membrane.' },
      { term: 'Hyperacusis', def: 'Sounds painfully loud: the stapedius branch of VII is out, and the ossicle chain damps nothing.' },
      { term: 'Bell palsy', def: 'The classic peripheral VII palsy: the whole half of the face droops with the forehead included, taste and hearing kept.' },
      { term: 'Alternating hypoglossal honesty', def: 'On protrusion the tongue deviates toward the injured XII — the weak side loses its own push.' },
    ] },
    { kind: 'terms', items: [
      { term: 'V1 ophthalmic', def: 'The trigeminal’s first floor: forehead, cornea and the nose’s bridge — the corneal reflex’s afferent arm.' },
      { term: 'V2 maxillary', def: 'The second floor: cheek, upper lip and upper teeth — through the foramen rotundum.' },
      { term: 'V3 mandibular', def: 'The third floor with the motor: jaw skin, tongue’s front floor and the chewing muscles — through the foramen ovale.' },
      { term: 'Stapedius', def: 'VII’s tiny damping muscle on the ossicle chain; its loss is hyperacusis, sounds painfully loud.' },
      { term: 'Carotid sinus reflex', def: 'The pressure census of the neck: the sinus reports through IX, the heart slows through X.' },
      { term: 'Cavernous sinus syndrome', def: 'The crowded·room lesion: eye movers and face divisions fail together, with the carotid in the same room.' },
    ] },
    { kind: 'para', text: 'The walk closes with its own honest summary. Twelve nerves, three questions each: the census fits on one page because the exam fits it on one page. The exits were 5.1’s doors; the territories are the head’s registers; the signs are the wards’ postures. And one nerve of the twelve — X — has already been met with its neck duty and now waits at the neck’s rooms for the honesty it prices best: the recurrent laryngeal nerve, the swallow’s most surgical fibre. 5.4 takes it, with the thyroid that threatens it and the larynx that voices it.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG, FMGE and USMLE Step 1 all walk this lesson’s table as stems: which nerve through which door, which palsy gives which posture, which reflex pairs which nerves, which direction the uvula or the tongue deviates. The honest stem frames a ward picture — a convergent squint with raised pressure, a drooping face with taste kept, a shoulder that drops after a neck node biopsy — and asks for the census row. No specific paper is claimed; the census is priced as every examiner prices it.' },
    {
      kind: 'exercises',
      title: 'The twelve·nerve drills: 15',
    sets: [
      { level: 'L1', questions: [
        { q: 'Name the nerve that exits through each: cribriform plate, optic canal, hypoglossal canal.',
          solution: [
            'Setup: three doors, three solo nerves — take the doors in order.',
            'Now the cribriform: I, the olfactory, through the plate’s filaments.',
            'So the optic canal: II with the ophthalmic artery.',
            'Check the hypoglossal canal: XII alone to the tongue.',
            'Hence I, II, XII — three doors, three owners.',
          ],
          answer: 'Cribriform: I. Optic canal: II. Hypoglossal canal: XII.' },
        { q: 'Which 4 nerves cross the superior orbital fissure?',
          solution: [
            'Setup: the fissure is the orbit’s busiest door, so count its nerves.',
            'Now the movers: III and IV and VI, the eye’s three motor nerves.',
            'So the sensory: V1, the ophthalmic division of V.',
            'Check the vein: the superior ophthalmic vein crosses too, but it is not a nerve.',
            'Hence III, IV, V1, VI — 4 nerves through the fissure.',
          ],
          answer: 'III, IV, V1 and VI.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Derive the SO4·LR6 census and name the 4 muscles III supplies.',
          solution: [
            'Setup: the orbit has 6 movers, so split them by nerve.',
            'Now the exceptions: the superior oblique to IV, the lateral rectus to VI.',
            'So III owns the rest: medial rectus, inferior rectus, superior rectus, inferior oblique.',
            'Check the extras: III also lifts the lid and constricts the pupil.',
            'Hence SO4·LR6: III supplies 6 minus 2.',
          ],
          answer: 'III supplies medial rectus, inferior rectus, superior rectus and inferior oblique; IV has the superior oblique, VI the lateral rectus.' },
        { q: 'Which 2 nerves share the internal acoustic meatus, and what sign tells them apart?',
          solution: [
            'Setup: the meatus holds a pair, so name them and split the signs.',
            'Now VII: the face’s nerve, passing through toward its canal.',
            'So VIII: the inner ear’s nerve, ending there.',
            'Check the discriminator: a lesion that keeps the face but costs the ear prices VIII.',
            'Hence VII and VIII share the door; the face·ear split tells them apart.',
          ],
          answer: 'VII and VIII; ear signs without face signs price VIII, face signs without ear signs price VII.',
          figures: [{ caption: 'Figure 5 (solution) · The nerve·to·foramen drill: twelve nerves through 6 doors.', svg: anat5CSol1({ aria: 'the nerve to foramen matching drill with six rows of nerves and their doors' }) }] },
        { q: 'Name the jugular foramen’s 3 nerves and each one’s headline sign.',
          solution: [
            'Setup: the jugular trio is the neck’s four minus one, so take them in order.',
            'Now IX: the gag’s afferent — its loss kills the reflex on the touched side.',
            'So X: the voice’s nerve — hoarseness and the uvula pulled away.',
            'Check XI: the shoulder’s nerve — the shoulder drops, the head turns weakly.',
            'Hence IX gag·in, X voice·out, XI shoulder·down: the trio priced.',
          ],
          answer: 'IX (gag afferent lost), X (hoarseness, uvula away), XI (shoulder drop, weak head turn).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the corneal reflex through both nerves and say what a felt·but·unblinked touch means.',
          solution: [
            'Setup: the reflex has an afferent and an efferent, so name both.',
            'Now the afferent: the wisp travels V1 into the brainstem.',
            'So the efferent: both eyes blink through VII to the orbicularis oculi.',
            'Check the readout: felt but not blinked prices the efferent, VII.',
            'Hence V1 in, VII out — and the unblinked touch is VII’s verdict.',
          ],
          answer: 'V1 carries the touch in, VII blinks both eyes out; felt·but·unblinked prices VII.' },
        { q: 'Why does the tongue deviate toward the injured side on protrusion?',
          solution: [
            'Setup: protrusion is a push, so ask which side pushes.',
            'Now the healthy tongue: both XII·supplied halves push straight.',
            'So the injured side: its genioglossus pushes weakly.',
            'Check the balance: the strong side’s push now wins, and the tip swings toward the weak side.',
            'Hence the tongue points toward the lesion — the weak side loses its own ground.',
          ],
          answer: 'The weak half cannot push, the strong half pushes unopposed, and the tip swings toward the injured side.' },
        { q: 'Contrast a VI palsy with an III palsy at the door.',
          solution: [
            'Setup: both are eye·mover palsies, so split them by census.',
            'Now VI: the outward mover alone is out, so the eye drifts inward — a convergent squint.',
            'So III: the mover of 4 plus lid plus pupil is out, so the eye rests down and out.',
            'Check the pupil: wide in III (the constrictor rides III), quiet in VI.',
            'Hence the inward drift with quiet pupil is VI; down·and·out with wide pupil is III.',
          ],
          answer: 'VI: convergent squint, pupil spared. III: eye down·and·out with ptosis and a wide pupil.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Trace VII’s journey and locate a lesion that costs taste and hyperacusis with the face.',
          solution: [
            'Setup: VII’s journey has 3 stages, so walk them and test each branch.',
            'Now the meatus: VII enters with VIII.',
            'So the canal: above the oval window it drops the stapedius branch — its loss is hyperacusis.',
            'Check the chorda: it crosses the tympanic membrane — its loss is anterior taste.',
            'Hence a lesion above the middle·ear stretch costs face plus taste plus damping; the location is the canal’s upper stretch.',
          ],
          answer: 'A facial·canal lesion above the middle·ear stretch: face palsy with taste loss and hyperacusis together.',
          figures: [{ caption: 'Figure 6 (solution) · VII’s canal journey with the branch points that localize the lesion.', svg: anat5CFig4({ aria: 'the facial canal journey showing where the stapedius branch and chorda tympani leave, localizing injuries' }) }] },
        { q: 'Explain why the uvula deviates away from the injured X.',
          solution: [
            'Setup: the uvula hangs from the palate’s lift, so ask which side lifts.',
            'Now the healthy side: its levator lifts the palate and pulls the uvula across.',
            'So the injured side: the lift fails and the uvula rests away from it.',
            'Check the voice: the same lesion hoarsens the larynx X supplies.',
            'Hence uvula away, voice hoarse — the X census in two signs.',
          ],
          answer: 'The intact side’s levator pulls the uvula across the midline, away from the injured side.' },
        { q: 'A patient with raised intracranial pressure develops a convergent squint. Price the census.',
          solution: [
            'Setup: the pressure asks which nerve it stretches first, so recall the long courses.',
            'Now VI: the longest subarachnoid course of any cranial nerve, climbing the clivus.',
            'So the stretch: VI fails first, and the outward mover is out.',
            'Check the posture: the eye drifts inward — the convergent squint named.',
            'Hence a false·localizing VI palsy: the pressure, not the orbit, wrote the sign.',
          ],
          answer: 'Raised pressure stretches VI’s long course first — a false localizing convergent squint.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Hang the 4 parasympathetic ganglia on their carriers with each one’s target.',
          solution: [
            'Setup: the lanterns are 4 on 3 carriers, so take the carriers in order.',
            'Now III: the ciliary ganglion posts to the pupil’s constrictor and the ciliary muscle.',
            'So VII: two lanterns — pterygopalatine to lacrimal and palatal glands, submandibular to the submandibular and sublingual glands.',
            'Check IX: the otic ganglion posts to the parotid — 5.2’s relay replayed.',
            'Hence ciliary·III, pterygopalatine·VII, submandibular·VII, otic·IX: the census closed.',
          ],
          answer: 'Ciliary on III (pupil, focus); pterygopalatine and submandibular on VII (lacrimal, palatal, salivary); otic on IX (parotid).',
          figures: [{ caption: 'Figure 7 (solution) · The 4 ganglia and their 3 carriers, drawn as lanterns.', svg: anat5CSol3({ aria: 'the four parasympathetic ganglia hanging from carriers three seven and nine with targets named' }) }] },
        { q: 'Split a forehead·sparing facial weakness from a Bell palsy by census.',
          solution: [
            'Setup: the forehead is the discriminator, so ask why.',
            'Now the cortical truth: the forehead’s upper·face muscles get inputs from both hemispheres.',
            'So a stroke: the hemisphere’s loss is backfilled by the other side — the forehead is spared.',
            'Check the nuclear truth: a peripheral VII lesion takes the whole half, forehead included.',
            'Hence forehead sparing reads as a stroke; forehead included reads as Bell — the census splits the stem.',
          ],
          answer: 'Forehead sparing prices a central lesion (stroke); forehead included prices a peripheral VII (Bell palsy).' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the whole twelve·nerve census into one bedside pass and price each station.',
          solution: [
            'Setup: the bedside pass walks the table’s rows, so order the commands.',
            'Now the senses: smell, vision, and the face’s three divisions.',
            'So the movers: the eye trio’s postures, then the face’s commands, then hearing and balance.',
            'Check the swallowers: gag in and out, voice and uvula, shoulders, tongue protrusion.',
            'Hence the pass is the table read aloud: 12 nerves, 3 questions, 1 page.',
          ],
          answer: 'Smell, vision, eye postures, face sensation and commands, hearing, gag, voice, uvula, shoulders, tongue — the table as a bedside pass.' },
        { q: 'Why is the twelve·nerve table the exam’s most constant register? Argue from the census design.',
          solution: [
            'Setup: constancy asks for design, so argue from the three questions.',
            'Now the exits: 5.1’s doors are fixed anatomy — one answer each, never argued.',
            'So the territories: each nerve owns a named register the wards test every day.',
            'Check the signs: each injury leaves a named posture or loss — the ward’s readout.',
            'Hence exits, territories, signs: three fixed columns make one exam·proof table.',
          ],
          answer: 'Fixed exits, named territories, named signs — three stable columns make the census constant across every exam.' },
      ] },
    ],
    },
    {
      kind: 'quiz',
      title: 'The twelve·nerve quiz: 5 pins',
    items: [      {
        q: 'A patient’s right eye rests down and out, the lid droops, and the pupil is wide. Which nerve is injured?',
        options: ['the trochlear nerve', 'the abducens nerve', 'the oculomotor nerve', 'the optic nerve', 'the ophthalmic division'],
        answer: 2,
        explain: 'Down·and·out with ptosis and a wide pupil is the III palsy trio — row (c): the mover of 4 muscles, the lid’s lifter and the pupil’s constrictor all ride III. (a) IV’s palsy gives vertical diplopia with a head tilt; (b) VI’s gives the convergent squint with the pupil spared; (d) II’s loss is blindness; (e) V1’s loss is corneal numbness. The trio is the SO4·LR6 census wearing its injury, derived from the muscle census.',
      },
      {
        q: 'The corneal reflex’s afferent and efferent arms are:',
        options: ['VII in, V1 out', 'II in, III out', 'V2 in, VII out', 'V1 in, III out', 'V1 in, VII out'],
        answer: 4,
        explain: 'The wisp travels V1, the ophthalmic division, in — row (e) — and the blink returns through VII to the orbicularis oculi. (a) reverses the arms; (b) prices the pupillary light reflex, not the cornea; (c) takes the wrong division, V2 of the cheek; (d) III opens nothing in the blink, the blink being VII’s muscle. A felt·but·unblinked touch prices VII; an unfelt touch prices V1 — the two·nerve census at the cornea.',
      },
      {
        q: 'On protrusion the tongue deviates to the left. The injured nerve is:',
        options: ['the right hypoglossal', 'the left vagus', 'the left hypoglossal', 'the left glossopharyngeal', 'the left accessory'],
        answer: 2,
        explain: 'The tongue points toward the lesion — row (c), the left XII: the weak half cannot push, so the strong half swings the tip across. (a) a right XII lesion deviates the tongue right; (b) X’s sign is the uvula away with a hoarse voice; (d) IX’s sign is the gag lost on the touched side; (e) XI’s sign is the shoulder drop. Toward for the tongue, away for the palate — the census’s favorite trap, priced honestly.',
      },
      {
        q: 'Which nerve has the longest subarachnoid course, explaining the false·localizing convergent squint of raised pressure?',
        options: ['the trochlear nerve', 'the oculomotor nerve', 'the facial nerve', 'the vestibulocochlear nerve', 'the abducens nerve'],
        answer: 4,
        explain: 'VI climbs the clivus the long way before turning into the cavernous sinus — row (e), the longest subarachnoid ride — so raised pressure stretches it first and the outward mover fails: a false·localizing convergent squint. (a) IV’s long intracranial course exits dorsally and its sign is the tilt; (b) III’s short course fails late; (c) VII rides the meatus and canal, not the clivus; (d) VIII’s course is short. The squint without a local cause is a pressure census.',
      },
      {
        q: 'The parasympathetic ganglion that posts to the pupil’s constrictor hangs on which carrier?',
        options: ['the facial nerve', 'the glossopharyngeal nerve', 'the vagus nerve', 'the oculomotor nerve', 'the maxillary division'],
        answer: 3,
        explain: 'The ciliary ganglion hangs on III — row (d): pre·ganglionic fibres ride III, synapse in the ganglion, and the short ciliary nerves constrict the pupil and focus the lens. (a) VII hangs the pterygopalatine and submandibular lanterns for lacrimal and salivary glands; (b) IX hangs the otic lantern for the parotid; (c) X rides the chest, not the pupil; (e) V2 carries sensory face, no lantern at all. Four lanterns, three carriers — III lights the pupil’s.',
      },

    ],
    },
  ],
}

export const lessonAnat504: Lesson = {
  id: 'anat-the-recurrent-laryngeal-honesty-priced',
  number: '5.4',
  title: 'The Recurrent·Laryngeal Honesty Priced',
  concepts: [
    'neck triangles',
    'cervical fascia',
    'thyroid gland',
    'recurrent laryngeal nerve',
    'larynx cartilages',
    'Killian dehiscence',
  ],
  objectives: [
    'Map the neck’s 6 rooms and the fascia’s 4 layers with the 1 danger space.',
    'Stage the thyroid’s 2 lobes, 1 isthmus and 4 parathyroids with their embryology honesty.',
    'Walk the recurrent laryngeal’s two hooks and its groove climb to the larynx.',
    'Price the 2 dangerous artery·nerve pairs and the 9·muscle·1·exception census.',
    'Close the chapter with the swallow’s stage: 9 cartilages, 3 parts, 1 dehiscence.',
  ],
  prerequisites: ['anat-the-twelve-nerves-walked-with-their-signs'],
  blocks: [
    { kind: 'para', text: 'The chapter’s last walk is the neck’s own, and its headline is surgical. The rooms are counted first — 4 anterior triangles and 2 posterior — then the fascia’s 4 layers with the 1 danger space that carries infection to the chest. The thyroid sits in the muscular room, 2 lobes and 1 isthmus over the tracheal rings 2 and 3, with 4 parathyroids whose embryology explains their wandering. And through the room runs the nerve the whole lesson is named for: the recurrent laryngeal, the vagus’s honest detour, hooking the aortic arch on the left and the subclavian on the right before climbing the tracheoesophageal groove to the larynx. The chapter closes where the surgery lives: two dangerous pairs, one exception muscle, and the swallow’s moving census.' },
    { kind: 'heading', text: 'The neck’s rooms' },
    { kind: 'callout', tone: 'definition', title: 'The neck triangles', text: 'The sternocleidomastoid divides the neck into an anterior triangle (midline, mandible, sternocleidomastoid) with 4 subdivisions — submental, submandibular, carotid, muscular — and a posterior triangle (sternocleidomastoid, trapezius, clavicle) with 2 — occipital, supraclavicular.' },
    { kind: 'para', text: 'The rooms are read as a ward map because every swelling names its room. The submental room holds the chin’s lymph nodes; the submandibular holds 5.2’s contrast gland and its duct; the carotid room holds the sheath with the artery, the vein and the vagus inside; the muscular room holds the strap muscles and the gland this lesson stages. The posterior triangle’s occipital room is the accessory nerve’s climb to the shoulder — 5.3’s XI crossing the room it must cross — and the supraclavicular room holds the subclavian artery’s riders. A lump’s address is half the diagnosis: name the room first, and the differential is already short.' },
    { kind: 'figure', caption: 'Figure 1 · The neck’s rooms: the anterior triangle’s 4 subdivisions and the posterior triangle’s 2.', svg: anat5DFig1({ aria: 'the neck triangles with four anterior subdivisions and two posterior subdivisions drawn and named' }) },
    { kind: 'para', text: 'The fascia dresses the rooms in 4 layers: the investing layer wrapping the whole neck like a collar and splitting for the strap muscles; the pretracheal layer binding the thyroid to the trachea — the tie that makes the gland move with every swallow; the prevertebral layer clothing the spine and its muscles; and the carotid sheath, the local variation that carries the great vessels. Between the pharynx’s covering and the prevertebral layer lies the retropharyngeal space — the 1 danger space — whose honest danger is direction: infection sliding down it reaches the mediastinum. A dental abscess or a swallowed fishbone can therefore write a chest finding, and the fascia is the why.' },
    { kind: 'callout', tone: 'warn', title: 'The danger space’s rule', text: 'Retropharyngeal infection travels. The space runs from the skull’s base to the mediastinum between the two fasciae, and gravity plus swallowing pump it downward. The neck’s 1 danger space is priced every time a sore throat stops being a sore throat.' },
    { kind: 'heading', text: 'The gland that moves' },
    { kind: 'para', text: 'The *thyroid gland* is the endocrine census at the neck’s crossing: 2 lobes hugging the larynx and trachea’s sides, 1 isthmus bridging them over the tracheal rings 2 and 3. The pretracheal fascia’s tie is the gland’s honest signature: ask the patient to swallow and the gland rises with the larynx, because the fascia binds it to the moving cartilages. A lump that moves with swallowing is the gland’s; one that does not is the room’s other census. The thyroid’s arterial register pairs with 5.3’s nerves: the superior thyroid artery from the external carotid, the inferior thyroid artery from the subclavian’s thyrocervical trunk — and each artery travels with the nerve that makes it dangerous.' },
    { kind: 'para', text: 'The 4 parathyroids ride the lobes’ back — 2 superior and 2 inferior — and their embryology prices their wandering. The superior pair comes from the fourth pharyngeal pouch and stays put; the inferior pair comes from the third pouch, travelling with the thymus, which drags them lower — so the inferior glands’ honest position is variable, sometimes down beside the thymus itself. The census matters surgically: the surgeon hunting a wandering parathyroid reads the embryology before the forceps. Four glands, two pouches, one honest drag — the small census that keeps the blood’s calcium honest.' },
    { kind: 'figure', caption: 'Figure 2 · The gland’s stage: 2 lobes, 1 isthmus over rings 2 and 3, 4 parathyroids — and the 2 dangerous artery·nerve pairs flagged.', svg: anat5DFig2({ aria: 'the thyroid gland with two lobes and isthmus over tracheal rings two and three, four parathyroids on the back, and the two dangerous pairs named' }) },
    { kind: 'heading', text: 'The two hooks' },
    { kind: 'para', text: 'The *recurrent laryngeal nerve* is the vagus’s detour, and its honesty is the detour itself. On the left it leaves the vagus in the chest and hooks under the aortic arch at the ligamentum arteriosum; on the right it hooks under the right subclavian. From each hook it climbs back up the neck in the tracheoesophageal groove — between the trachea’s wind and the oesophagus’s swallow — to enter the larynx behind the cricothyroid joint. The name says the honesty: recurrent, running backward along a route the embryo’s descent wrote. The left’s longer hook is the reason left·sided chest disease — an arch aneurysm, a tumour at the ligament — can hoarsen the voice from below.' },
    { kind: 'para', text: 'The right side carries its own honesty, and it is the exam’s favorite: in about 1 in 100 people the right nerve never hooks. The right subclavian artery’s embryonic detour varies, and the nerve leaves the vagus directly, descending straight to the larynx — the non·recurrent right laryngeal nerve. Its surgical danger is exact: in the groove the surgeon looks for a nerve that is not where it should be, and a right·sided dissection that trusts the hook’s absence can mistake the direct nerve for a vessel. About 1 in 100 prices the honesty — rare enough to be examinable, common enough to be fatal to forget.' },
    { kind: 'figure', caption: 'Figure 3 · The two hooks: left on the arch at the ligamentum arteriosum, right on the subclavian — and the 1·in·100 non·recurrent honesty.', svg: anat5DFig3({ aria: 'the recurrent laryngeal nerve two hooks, left on the aortic arch and right on the subclavian, with the groove climb and the non recurrent honesty named' }) },
    { kind: 'heading', text: 'The exception priced' },
    { kind: 'para', text: 'Inside the larynx, the census is 9 intrinsic muscles and 1 exception. The recurrent laryngeal nerve supplies all of them — the openers, the closers, the tensors’ helpers — except the cricothyroid, the pitch tuner on the thyroid cartilage’s front. The cricothyroid belongs to the external laryngeal nerve, the superior laryngeal’s motor branch, which rides down WITH the superior thyroid artery — one nerve, one artery, one pitch, the pairing the operation will price. The census prices two honesties at once: the recurrent nerve is the voice’s nerve; the external laryngeal is the voice’s pitch. And the paired dangers are written in the arteries’ routes: ligate the superior thyroid artery too high and the external laryngeal dies with the pitch; ligate the inferior thyroid artery carelessly and the recurrent dies with the voice.' },
    { kind: 'derivation', title: 'Why the two pairs are dangerous', statement: 'The operative rule is derived from the routes, not memorized.', steps: [
      { label: 'Route 1', explanation: 'The external laryngeal nerve descends on the superior thyroid artery’s surface, intimate to the gland’s upper pole.' },
      { label: 'Route 2', explanation: 'The recurrent laryngeal climbs in the tracheoesophageal groove, intimate to the inferior thyroid artery’s branches at the gland’s back.' },
      { label: 'The ligations', explanation: 'A superior tie placed too near the gland takes the pitch tuner; an inferior tie placed blind takes the voice’s nerve.' },
      { label: 'The rule', explanation: 'Ligate the superior artery away from the gland’s pole, ligate the inferior low and lateral, and find the recurrent in the groove before the gland moves.' },
    ], result: '$\\\\text{two arteries} \\\\to \\\\text{two nerves} \\\\to \\\\text{two prices: pitch and voice}$' },
    { kind: 'callout', tone: 'warn', title: 'The operative honesty', text: 'Permanent recurrent·nerve palsy after thyroidectomy sits at 0.3 to 3 per hundred in the searched review’s register. Bilateral loss is an airway emergency, not merely a voice loss — the cords fall together and the wind stops. The census is priced in percentages because the operating room prices it in outcomes.' },
    { kind: 'para', text: 'The injuries themselves are read from the cords’ postures. One recurrent nerve out: the injured cord falls to the paramedian line, the voice hoarsens, the cough loses its punch. Both out: the cords sit together and the airway narrows — stridor and aphonia, the emergency the operative honesty warns of. One external laryngeal out: the voice holds but the top register flattens — the pitch tuner’s softer signature. Three postures, three nerves, priced from the same 9·and·1 census. The ward’s vocal cord examination is the census performed with a mirror.' },
    { kind: 'example', title: 'Reading the post·thyroidectomy voice', steps: [
      '(i) The voice is hoarse on the first morning after surgery — ask which side the operation was on.',
      '(ii) The mirror shows one cord in the paramedian line — one recurrent nerve out.',
      '(iii) The patient cannot reach the top notes but the voice is strong — the external laryngeal’s pitch census.',
      '(iv) Both cords sit together with stridor — the bilateral emergency; the airway is priced before the voice.',
      '(v) The census names the nerve, the artery, and the day’s plan — the lesson as an operation note.',
    ] },
    { kind: 'heading', text: 'The swallow’s stage' },
    { kind: 'para', text: 'The larynx’s skeleton closes the chapter’s census: 9 cartilages — 3 unpaired and 3 pairs. The unpaired trio is the thyroid shield with its laryngeal prominence, the cricoid ring, and the epiglottis leaf; the paired trio is the arytenoids (the cords’ movers), the corniculates riding them, and the cuneiforms in the fold. Among the nine stands the skeleton’s one emergency honesty: the cricoid is the ONLY complete cartilage ring in the airway, at the level of C6 — the landmark for the cricothyroid membrane above it and the honest reason emergency airway drills name it first, and the reason a cricothyroid puncture is taught as the fastest honest door into the wind. Nine cartilages, 1 complete ring, C6: the skeleton’s census in three numbers.' },
    { kind: 'para', text: 'The pharynx behind the larynx carries its own 3 parts — nasal above the soft palate, oral behind the tongue, laryngeal below — and its 3 constrictors in a cascade: superior, middle, inferior, each squeezing in turn as the swallow descends. The inferior constrictor has 2 parts — thyropharyngeus above and cricopharyngeus below — and between them the muscle’s coordination leaves 1 weak point, Killian’s dehiscence. Push hard against it for years and the mucosa herniates: Zenker’s diverticulum, the pouch that regurgitates undigested meals and halos the neck with gurgles — the honesty the swallow census exists to explain. The swallow’s stage prices 3 parts, 3 waves and 1 dehiscence.' },
    { kind: 'figure', caption: 'Figure 4 · The larynx skeleton: 9 cartilages (3 unpaired, 3 pairs), the cricoid’s complete ring at C6, and the 9·muscle·1·exception census.', svg: anat5DFig4({ aria: 'the larynx cartilages in two panels, three unpaired and three paired, with the cricoid complete ring at C6 and the muscle census named' }) },
    { kind: 'para', text: 'The middle ear’s small fold closes the head’s register, because the chapter’s ear census owes 3 ossicles: malleus, incus, stapes — the chain that carries the drum’s vibration to the oval window, with the stapes the body’s smallest bone. VII’s canal ran above the oval window in 5.3; the stapes’ footplate sits in the window itself; and 5.3’s stapedius damped the chain. The neck lesson prices the ear honestly: the throat’s eustachian tube opens in the nasopharynx, which is why every throat infection prices the ear — the swallow’s stage and the hearing stage share one corridor. Three ossicles, 1 tube, 1 corridor: the head’s register closed.' },
    { kind: 'table', caption: 'The neck’s register: room, tenant, stake', head: ['Room', 'Tenant', 'The stake'], rows: [
      ['Submental', 'the chin’s nodes', 'the lip and floor’s drainage census'],
      ['Submandibular', 'the gland and duct', 'the stone that hurts with meals'],
      ['Carotid', 'artery, vein, vagus', 'the pulse’s room and X’s hitchhike'],
      ['Muscular', 'strap muscles, thyroid', 'the gland that moves with the swallow'],
      ['Occipital', 'the accessory’s climb', 'the shoulder’s nerve crossing the room'],
      ['Supraclavicular', 'the subclavian’s riders', 'the lung’s apex knocking from below'],
    ] },
    { kind: 'formula', name: 'the voice census', latex: '\\\\text{recurrent} \\\\to \\\\text{9 muscles} - \\\\text{1 exception} \\\\quad \\\\text{external laryngeal} \\\\to \\\\text{cricothyroid}', note: 'The 9·and·1 census: the recurrent nerve is the voice, the external laryngeal is the pitch, and the two arteries carry the two prices.' },
    { kind: 'callout', tone: 'insight', title: 'Why the embryology writes the surgery', text: 'The nerve hooks because the embryo’s heart descended and dragged its branch with it; the inferior parathyroids wander because the thymus dragged them; the non·recurrent nerve exists because one subclavian took a different route. Three embryology facts, three surgical honesties — the neck’s development is the neck’s operation manual.' },
    { kind: 'list', marker: 'roman', items: [
      '6 rooms: 4 anterior, 2 posterior — the lump’s address is half the diagnosis.',
      '4 fascia layers, 1 danger space: the retropharyngeal route to the mediastinum.',
      '2 lobes, 1 isthmus over rings 2 and 3; 4 parathyroids from 2 pouches.',
      '2 hooks: left on the arch, right on the subclavian — and 1 in 100 never hooks.',
      '9 intrinsic muscles, 1 exception: the recurrent is the voice, the external laryngeal is the pitch.',
    ] },
    { kind: 'terms', items: [
      { term: 'Pretracheal fascia', def: 'The tie that binds the thyroid to the larynx and trachea — why the gland moves with every swallow.' },
      { term: 'Retropharyngeal space', def: 'The 1 danger space between the pharynx’s covering and the prevertebral fascia — infection’s route to the mediastinum.' },
      { term: 'Ligamentum arteriosum', def: 'The arch’s fetal remnant — the left recurrent nerve’s hook and the reason chest disease can hoarsen the voice.' },
      { term: 'Non·recurrent laryngeal nerve', def: 'The right nerve that never hooks, in about 1 in 100 — the direct route the surgeon must not mistake for a vessel.' },
      { term: 'Cricothyroid', def: 'The pitch tuner: the 1 intrinsic muscle the recurrent nerve does not supply, owned by the external laryngeal nerve.' },
      { term: 'Killian’s dehiscence', def: 'The inferior constrictor’s weak point between thyropharyngeus and cricopharyngeus — Zenker’s pouch is born here.' },
    ] },
    { kind: 'terms', items: [
      { term: 'External laryngeal nerve', def: 'The superior laryngeal’s motor branch, riding the superior thyroid artery to the cricothyroid — the pitch census.' },
      { term: 'Tracheoesophageal groove', def: 'The recurrent nerve’s climb between wind and swallow — the groove the surgeon searches before moving the gland.' },
      { term: 'Cricoid cartilage', def: 'The ONLY complete cartilage ring in the airway, at C6 — the emergency airway’s honest landmark.' },
      { term: 'Zenker diverticulum', def: 'The herniation through Killian’s dehiscence: regurgitated meals, gurgling necks, the swallow’s honesty herniated.' },
      { term: 'Thyrocervical trunk', def: 'The subclavian’s branch that gives the inferior thyroid artery — the voice nerve’s travelling partner.' },
      { term: 'Paramedian cord', def: 'The injured cord’s resting posture after recurrent palsy — the mirror’s readout of the voice census.' },
    ] },
    { kind: 'heading', text: 'The fascia’s rooms, priced honestly' },
    { kind: 'para', text: 'The fascia’s census prices its own clinical stems. The investing collar explains why a deep neck abscess feels bound — the pus is wrapped; the pretracheal room explains why thyroid infection localizes to the gland and why blood from a thyroidectomy ooze tracks down in front of the trachea; the prevertebral layer explains the spine’s own space, where tuberculosis of the spine collects as a cold abscess behind the pharynx. Each layer is a room’s wall, and every wall decides where a disease may go. The census is honest about direction: the danger space points down, the pretracheal space points down in front, the prevertebral space points down behind — three downward roads, one chest.' },
    { kind: 'para', text: 'The same layers price the anaesthetist’s and surgeon’s landmarks. The cricothyroid membrane is reached through the investing layer’s midline seam — the emergency airway’s fastest honest door; the strap muscles split in the midline’s avascular plane because the investing layer holds the vessels aside, and the census prices the plane as the surgeon’s honest corridor; the carotid sheath’s wall is the anaesthetist’s guide to the plexus blocks that numb the neck. The neck’s layers are not textbook lint; they are the operating room’s corridors, and the census prices each corridor by what travels it. And the cavernous neighbour of 5.3 ties the head to the neck here: the carotid sheath climbs from the mediastinum through the neck to the skull’s base, carrying the internal carotid into the sinus whose crowd the last lesson priced. The sheath is the honest corridor between the two chapters’ censuses — infection, tumours and pulses all ride it. A neck census that forgets the sheath’s upward run prices only half the room; the head’s rooms and the neck’s rooms share the corridor, and the corridor is named.' },
    { kind: 'para', text: 'The nerve’s relation to the artery deserves its own paragraph because the exam prices the distance. In the groove the recurrent nerve runs BEHIND and BELOW the inferior thyroid artery’s main branch in the classic map — but the honest census prices the variation: the nerve may cross the artery’s branches in front, behind or between them, and the only reliable constant is the groove itself. That is why the operative rule says find the nerve first and ligate second, never the reverse. The exam prints the classic relation; the ward prices the variation; the census prices both and names the constant — the groove, not the crossing.' },
    { kind: 'para', text: 'The same honesty prices the ligament’s legacy. The ligamentum arteriosum is the fetus’s ductus arteriosus after the first breath closes it, and its remnant carries the left nerve’s hook — the only place in the body where a fetal vessel writes an adult nerve’s address. The stem that asks why the left nerve loops lower than the right is an embryology stem wearing a neurology coat: the heart descended after the nerves were laid, and the left side’s longer route is the descent’s receipt. The census prices the receipt because the chest’s disease still sends its letters to the voice through it. And the groove’s other tenants complete the room: the tracheoesophageal groove carries, beside the nerve, the inferior thyroid artery’s branches, the paratracheal lymph nodes that thyroid cancer visits first, and the oesophagus’s own wall. A groove census that counts only the nerve is incomplete; the surgeon’s sentence — find the nerve in the groove — exists because the groove is busy. The exam prices the nerve; the ward prices the nodes; the census prices the room and lets each tenant speak in turn.' },
    { kind: 'para', text: 'The epiglottis closes the skeleton’s census with its own honest mechanics. It is the leaf that guards the laryngeal door: at the swallow’s arrival the larynx rises, the leaf folds back, and the door closes while the food slides past into the oesophagus behind. Its cartilage is elastic — the only elastic cartilage in the chapter’s census — and its honesty is written in the ward: a swollen, stiff epiglottis in a febrile child is the emergency whose name is the organ’s, and the anaesthetist who arrives early is the census’s best reader. 9 cartilages, 1 leaf, 1 complete ring — the skeleton’s census closes with the door it guards.' },
    { kind: 'para', text: 'And the cord’s movers complete the muscle census by naming what the 9 do. The openers: the posterior cricoarytenoid, the sole muscle that pulls the cords apart — the airway’s only opener, priced in every emergency. The closers: the lateral cricoarytenoid and the transverse and oblique arytenoids, and the thyroarytenoid as the cord’s body and its soft·voice builder. The tensors and relaxers: cricothyroid tenses (the external’s job), thyroarytenoid relaxes. The census prices the opener with an exclamation mark because one muscle guards the whole airway’s entrance — bilateral posterior cricoarytenoid failure is bilateral open·failure, the stridor census again. The 9 are not a list; they are the door’s mechanism, named part by part.' },
    { kind: 'para', text: 'The voice’s readout completes the chapter’s physiology, because the census can be heard. The openers give the breath’s loudness, the closers give the cough’s punch, the tensors give the pitch, the relaxers give the warmth. A recurrent palsy hoarsens; an external palsy flattens the top; both give the silence that prices an airway. The singer’s honest register — top notes external, power recurrent, warmth thyroarytenoid — is the census sung. The exam prices the mirror’s postures; the ward prices the voice’s arithmetic; the census prices both as one mechanism.' },
    { kind: 'para', text: 'The hoarse voice’s differential closes the ward census, because the groove is not the only address of a hoarse cord. The census reads the nerve’s whole road: the brainstem’s nucleus, the vagus’s neck run in the carotid room, the chest’s left hook, the groove, and the cord’s own muscle — a hoarse voice can live at any address. The honest order of asking runs from the neck outward: was the neck operated, is there a chest film’s reason, is the cord itself injected or dropped. The census prices the road because the exam prices the road: which address explains which hoarseness, and the 5.3 table’s X row meets this lesson’s groove at the same nerve, two chapters one road. The last honesty is about the counts themselves. This lesson’s census — 6 rooms, 4 layers, 2 lobes, 4 glands, 2 hooks, 9 muscles, 1 exception, 9 cartilages, 1 ring, 3 parts, 3 waves, 1 dehiscence — is priced in small honest numbers because the neck is a small honest stage where every number is surgical. A student who can recite the numbers but not the stakes has memorized a list; a student who can price each number’s operation has learned the chapter. The exam prices the stakes; the ward prices them hourly; the census is the pricing sheet.' },
    { kind: 'heading', text: 'The ward census of the neck' },
    { kind: 'para', text: 'The rooms earn their census at the bedside, where every neck lump is read by address. The midline lump that rises with the swallow is the gland’s; the lump at the jaw’s angle that tastes of meals and stones is the submandibular room’s; the pulsatile lump beside the larynx is the carotid room’s own — and the honest rule prices pulsation carefully, because a lump that merely transmits the carotid’s push is not the artery’s. The posterior bank’s lumps read against the accessory’s climb: a biopsy near the trapezius’ front edge can cost the shoulder 5.3’s XI census. The ward’s first sentence is always the room; the census is the room’s tenant list.' },
    { kind: 'para', text: 'The thyroid’s own ward census is 3 readings. The smooth, diffuse, tender gland that fevered overnight prices thyroiditis; the nodular gland that has sat for years prices the multinodular census with its honest malignant minority; the single firm nodule in a young patient prices the solitary nodule’s rule — investigate, not assume. And the gland’s function rides the same visit: a tremulous, wasting, heat·intolerant patient with a bruit over the gland prices hyperthyroidism; a slowed, swelling, cold·intolerant patient prices the opposite. The anatomy gave the stage; the physiology gives the play; the exam prices both.' },
    { kind: 'table', caption: 'The neck lump’s address book', head: ['Finding', 'Room', 'The honest next step'], rows: [
      ['midline lump rising with the swallow', 'muscular (the gland)', 'the thyroid census: function, nodules, ultrasound'],
      ['lump at the jaw angle, meal·locked pain', 'submandibular', 'the duct census: stone, papilla, the floor’s map'],
      ['pulsatile lump beside the larynx', 'carotid', 'imaging before biopsy — the artery’s room'],
      ['lump behind the sternocleidomastoid, shoulder weak', 'posterior bank', 'the XI census before any biopsy'],
    ] },
    { kind: 'derivation', title: 'The swallow test priced from the tie', statement: 'The bedside test is derived from the pretracheal fascia’s route.', steps: [
      { label: 'The tie', explanation: 'The pretracheal fascia binds the gland’s capsule to the larynx and the trachea’s cartilages.' },
      { label: 'The swallow', explanation: 'Swallowing lifts the larynx; the bound gland must rise with it.' },
      { label: 'The contrast', explanation: 'A lump outside the fascia’s tie — nodal, cystic, vascular — stays put while the gland moves.' },
      { label: 'The readout', explanation: 'Rising prices the gland; staying prices the room’s other tenants.' },
    ], result: '$\\text{the swallow lifts the larynx} \\to \\text{the tied gland rises} \\to \\text{the address is named}$' },
    { kind: 'heading', text: 'The census closes' },
    { kind: 'para', text: 'The neck’s census closes the chapter the way the operation closes the case: room by room, pair by pair, muscle by muscle. Six rooms named their tenants; four fascia layers hid one danger space; the gland staged itself with 2 lobes, 1 isthmus and 4 wandering parathyroids; the nerve told its detour with 2 hooks and 1 in 100 honesty; the muscles answered 9 and 1; the skeleton answered 9 cartilages and 1 complete ring; the swallow answered 3 parts, 3 waves and 1 dehiscence. Every count has a surgical stake, and the stakes were the point: the census is the operation manual the exam prices and the ward lives by.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'NEET PG, FMGE and USMLE Step 1 price this lesson as stems: which artery travels with which nerve and what each ligature costs; why a left arch aneurysm hoarsens; the 1·in·100 non·recurrent right nerve; the gland that moves with the swallow and the lump that does not; the cricoid as the only complete ring at C6; Zenker through Killian. The honest stem writes a ward or operating·room picture and asks for the census row — never claiming a specific paper printed it. The percentages (0.3 to 3 per hundred, 1 in 100) come from the searched review’s register and stand as honest orders of magnitude.' },
    { kind: 'para', text: 'One honesty carries the chapter out the door: anatomy is learned as surgery’s map, not as a museum’s inventory. 5.1 drilled the doors, 5.2 crafted the gland’s nerve, 5.3 walked the twelve, and this lesson priced the neck’s operations — each lesson a census, each census a craft. The head and neck are now walked whole: the base’s doors, the gland’s sandwich, the twelve’s signs, the swallow’s stage. The lesson’s counts — 6 rooms, 4 layers, 2 hooks, 9 muscles with 1 exception, 9 cartilages with 1 ring — are the pricing sheet the exam copies and the ward lives by. The book’s next chapter, the neuroanatomy core, opens the brain’s own register — and the twelve nerves just walked are its ambassadors, carrying the census from the skull’s doors into the cord’s rooms.' },
    {
      kind: 'exercises',
      title: 'The neck’s 15 drills',
    sets: [
      { level: 'L1', questions: [
        { q: 'Name the anterior triangle’s 4 subdivisions and the posterior’s 2.',
          solution: [
            'Setup: the rooms are counted in two banks, so take them in order.',
            'Now the anterior: submental, submandibular, carotid, muscular.',
            'So the posterior: occipital above, supraclavicular below.',
            'Check the walls: the sternocleidomastoid divides the banks.',
            'Hence 4 plus 2 — six rooms, one divider.',
          ],
          answer: 'Anterior: submental, submandibular, carotid, muscular. Posterior: occipital, supraclavicular.',
          figures: [{ caption: 'Figure 5 (solution) · The triangles’ tenants, room by room.', svg: anat5DSol1({ aria: 'the six neck triangles each matched to its named tenant' }) }] },
        { q: 'Which tracheal rings does the isthmus cross?',
          solution: [
            'Setup: the isthmus bridges the midline, so pin its rings.',
            'Now the bridge: the isthmus lies over the trachea’s second and third rings.',
            'So the exam read: a midline neck lump that moves with the swallow sits there.',
            'Check the honesty: the rings are palpable, and the gland rises on swallowing.',
            'Hence rings 2 and 3 — the gland’s honest address.',
          ],
          answer: 'The second and third tracheal rings.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Name the cervical fascia’s 4 layers and the 1 danger space.',
          solution: [
            'Setup: the neck’s clothing has four layers, so dress it in order.',
            'Now the collar: the investing layer wraps the whole neck.',
            'So the movers’ ties: pretracheal in front (the gland’s tie), prevertebral behind the spine.',
            'Check the vessels: the carotid sheath as the local variation.',
            'Hence 4 layers — and between pharynx and prevertebral fascia, the retropharyngeal danger space.',
          ],
          answer: 'Investing, pretracheal, prevertebral, carotid sheath; the retropharyngeal space is the 1 danger space.' },
        { q: 'Where does each pair of parathyroids come from, and why does the inferior pair wander?',
          solution: [
            'Setup: the four glands ride two pouches, so split them.',
            'Now the superior pair: from the fourth pouch, and they stay put.',
            'So the inferior pair: from the third pouch, travelling with the thymus.',
            'Check the drag: the thymus descends, pulling the inferior glands low — their position is variable.',
            'Hence superior from 4 and settled; inferior from 3 and dragged by the thymus.',
          ],
          answer: 'Superior pair from pouch 4 (settled); inferior pair from pouch 3, dragged low by the thymus’ descent.' },
        { q: 'What makes the thyroid move with swallowing?',
          solution: [
            'Setup: movement asks for a tie, so find the tie.',
            'Now the pretracheal fascia: it binds the gland to the larynx and trachea.',
            'So the swallow: the larynx rises, and the bound gland rises with it.',
            'Check the contrast: a room lump that does not move is not the gland’s.',
            'Hence the pretracheal tie — the gland’s honest signature.',
          ],
          answer: 'The pretracheal fascia binds gland to larynx and trachea, so the gland rises with each swallow.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Trace the recurrent laryngeal’s course on both sides.',
          solution: [
            'Setup: the nerve takes two hooks, so walk each.',
            'Now the left: from the vagus in the chest, hooking the aortic arch at the ligamentum arteriosum.',
            'So the right: hooking the right subclavian artery in the root of the neck.',
            'Check the climb: both ascend in the tracheoesophageal groove to the larynx behind the cricothyroid joint.',
            'Hence two hooks, one groove — the detour priced on both sides.',
          ],
          answer: 'Left hooks the aortic arch at the ligamentum arteriosum; right hooks the subclavian; both climb the tracheoesophageal groove.' },
        { q: 'Explain the non·recurrent right laryngeal nerve and its surgical danger.',
          solution: [
            'Setup: the honesty is embryological, so start there.',
            'Now the variant: in about 1 in 100 the right subclavian takes a different route, and the nerve never hooks.',
            'So the course: the nerve leaves the vagus directly and descends straight to the larynx.',
            'Check the danger: in the groove the surgeon hunts a nerve that is not where it should be.',
            'Hence 1 in 100 — rare enough to examine, common enough to maim by surprise.',
          ],
          answer: 'In about 1 in 100, the right nerve leaves the vagus directly without hooking — a direct course the groove dissection can miss.' },
        { q: 'Why can left·sided chest disease hoarsen the voice?',
          solution: [
            'Setup: the question links chest to voice, so follow the left hook.',
            'Now the left nerve: it loops under the aortic arch at the ligamentum arteriosum.',
            'So the exposure: an arch aneurysm, a tumour or a dilated atrium presses the looped nerve.',
            'Check the sign: the left cord falls to the paramedian line — hoarseness from the chest.',
            'Hence the left hook is the route by which the chest writes in the voice.',
          ],
          answer: 'The left recurrent loops under the arch; chest disease there stretches the nerve and the left cord fails.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Name the 2 dangerous artery·nerve pairs of thyroidectomy and each ligature’s price.',
          solution: [
            'Setup: the pairs ride the arteries, so take the arteries in order.',
            'Now the superior thyroid artery: the external laryngeal hugs it — the price is the pitch tuner, cricothyroid.',
            'So the inferior thyroid artery: the recurrent climbs with its branches — the price is the voice, 9 muscles.',
            'Check the operative sentence: ligate away from the gland, find the nerve in the groove first.',
            'Hence two pairs, two prices: pitch and voice.',
          ],
          answer: 'Superior thyroid artery with the external laryngeal (costs cricothyroid, the pitch); inferior thyroid artery with the recurrent laryngeal (costs the voice).',
          figures: [{ caption: 'Figure 6 (solution) · Which ligature costs which nerve: the 2 dangerous pairs drawn.', svg: anat5DSol2({ aria: 'the two dangerous pairs, superior thyroid with external laryngeal and inferior thyroid with recurrent laryngeal, each price named' }) }] },
        { q: 'Recount the intrinsic muscle census: how many, and what is the exception?',
          solution: [
            'Setup: the larynx moves by 9 muscles, so count and split.',
            'Now the recurrent nerve: it supplies all of them.',
            'So the exception: the cricothyroid, the front’s pitch tuner.',
            'Check its owner: the external laryngeal nerve rides the superior thyroid artery to it.',
            'Hence 9 supplied by the recurrent, 1 by the external laryngeal — the census every stem prices.',
          ],
          answer: '9 intrinsic muscles, all supplied by the recurrent except cricothyroid — the external laryngeal’s job.' },
        { q: 'Price the post·thyroidectomy injuries: one recurrent out, both out, one external out.',
          solution: [
            'Setup: three injuries, three postures, so read the cords.',
            'Now one recurrent: the cord falls paramedian — hoarse voice, weak cough.',
            'So both recurrences: the cords fall together — aphonia with stridor, the airway emergency.',
            'Check one external: the voice holds but the top register flattens — the pitch census.',
            'Hence paramedian, together, flat top: the mirror prices the census.',
          ],
          answer: 'One recurrent: paramedian cord, hoarseness. Both: aphonia with stridor (airway emergency). One external: loss of the top register.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Count the larynx’s cartilages and name the skeleton’s emergency honesty.',
          solution: [
            'Setup: the skeleton splits into paired and unpaired, so count both.',
            'Now the unpaired 3: thyroid, cricoid, epiglottis.',
            'So the paired 3: arytenoid, corniculate, cuneiform — 3 pairs = 6.',
            'Check the honesty: the cricoid is the only complete ring, at C6.',
            'Hence 9 cartilages and 1 complete ring — the emergency airway’s landmark.',
          ],
          answer: '9 cartilages (3 unpaired: thyroid, cricoid, epiglottis; 3 pairs: arytenoid, corniculate, cuneiform); the cricoid is the only complete ring, at C6.',
          figures: [{ caption: 'Figure 7 (solution) · The swallow census: tie, cascade, dehiscence.', svg: anat5DSol3({ aria: 'the swallow census with the pretracheal tie, the three constrictor waves and the Killian dehiscence' }) }] },
        { q: 'Walk the swallow’s stage: 3 parts, 3 waves, 1 dehiscence.',
          solution: [
            'Setup: the pharynx has 3 parts and 3 constrictors, so stage them.',
            'Now the parts: nasal above the soft palate, oral behind the tongue, laryngeal below.',
            'So the waves: superior, middle, inferior — the constrictor cascade as the bolus descends.',
            'Check the weak point: between thyropharyngeus and cricopharyngeus lies Killian’s dehiscence.',
            'Hence 3 parts, 3 waves, 1 dehiscence — Zenker’s honesty herniated through the stage’s weak seam.',
          ],
          answer: 'Nasal, oral, laryngeal parts; superior·middle·inferior constrictor waves; Killian’s dehiscence between the inferior’s two parts.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Argue why the neck’s embryology is the neck’s operation manual.',
          solution: [
            'Setup: three facts, three honesties, so pair them.',
            'Now the heart’s descent: it dragged the left nerve into its arch hook — the reason chest disease hoarsens.',
            'So the thymus’ descent: it dragged the inferior parathyroids low — the reason they wander.',
            'Check the subclavian’s variant: 1 in 100 never hooks — the reason the groove dissection must not trust the hook.',
            'Hence descent writes the detours, and the detours write the operation.',
          ],
          answer: 'The heart’s descent made the hooks, the thymus dragged the inferior parathyroids, the subclavian variant spares the right hook — embryology prices every operative honesty.' },
        { q: 'Assemble the whole chapter in one closing pass and price each lesson’s census.',
          solution: [
            'Setup: the chapter walked 4 lessons, so close them in order.',
            'Now 5.1: 12 doors drilled, the scalp’s 5 layers, the lacerum honesty.',
            'So 5.2: the sandwich, the 5 branches, the 5·cm duct, the relay, the danger area.',
            'Check 5.3: the twelve walked with exits, territories and signs; the SO4·LR6 census; the 4 lanterns.',
            'Check 5.4: the 6 rooms, the 2 hooks, the 9·and·1 census, the swallow’s stage.',
            'Hence doors, craft, signs, surgery — the head and neck walked whole, and the brain’s chapter next.',
          ],
          answer: '5.1 the doors, 5.2 the gland’s craft, 5.3 the twelve’s signs, 5.4 the neck’s surgery — four censuses, one chapter closed.' },
      ] },
    ],
    },
    {
      kind: 'quiz',
      title: 'The neck quiz: 5 pins',
    items: [      {
        q: 'The recurrent laryngeal nerve supplies every intrinsic laryngeal muscle EXCEPT:',
        options: ['the posterior cricoarytenoid', 'the cricothyroid', 'the thyroarytenoid', 'the lateral cricoarytenoid', 'the transverse arytenoid'],
        answer: 0,
        explain: 'The census prices the stem honestly: the recurrent supplies ALL the intrinsic muscles except ONE, and that one is the cricothyroid — the pitch tuner owned by the external laryngeal. Row (a), the posterior cricoarytenoid, is the sole opener and rides the recurrent like the rest. (b) the cricothyroid is the exception itself; (c) the thyroarytenoid is the cord’s body, recurrent·fed; (d) and (e) the closers ride the recurrent. So the recurrent·fed opener is row (a), and the exception is row (b) — the 9·and·1 census priced in two rows.',
      },
      {
        q: 'The isthmus of the thyroid gland crosses which tracheal rings?',
        options: ['rings 1 and 2', 'rings 3 and 4', 'rings 4 and 5', 'rings 2 and 3', 'the cricoid itself'],
        answer: 3,
        explain: 'The gland’s bridge sits over the second and third rings — row (d) — the address the swallow test confirms. (a) ring 1 sits under the cricoid, too high for the isthmus; (b) rings 3 and 4 are too low; (c) rings 4 and 5 lower still; (e) the cricoid is cartilage, not rings, and the isthmus stops above it. The gland that moves with the swallow moves because its pretracheal tie binds it here.',
      },
      {
        q: 'A patient’s voice is strong but the top of the register is gone after thyroidectomy. Which nerve was injured?',
        options: ['the external laryngeal nerve', 'the left recurrent laryngeal', 'the right recurrent laryngeal', 'the hypoglossal nerve', 'the internal laryngeal nerve'],
        answer: 0,
        explain: 'The pitch tuner is out — row (a): the external laryngeal rides the superior thyroid artery to the cricothyroid, and its loss flattens the top register while the recurrent’s voice muscles keep the strength. (b) and (c) would hoarsen the voice and drop a cord paramedian; (d) XII moves the tongue, not the cords; (e) the internal laryngeal is sensory above the cords — its loss is aspiration risk, not pitch. The top register is the external’s signature.',
      },
      {
        q: 'The only complete cartilage ring of the airway is:',
        options: ['the thyroid cartilage', 'the epiglottis', 'the cricoid', 'the first tracheal ring', 'the arytenoid'],
        answer: 2,
        explain: 'The cricoid is the skeleton’s one complete ring — row (c) — at the level of C6, the emergency airway’s honest landmark. (a) the thyroid shield is open behind; (b) the epiglottis is a leaf, not a ring; (d) the first tracheal ring is one of many complete tracheal rings, not the single named cartilage the census prices; (e) the arytenoid is the cords’ mover. One complete ring, C6, the drill’s landmark.',
      },
      {
        q: 'Zenker’s diverticulum herniates through:',
        options: ['the vocal fold’s gap', 'Killian’s dehiscence', 'the cricothyroid membrane', 'the piriform recess', 'the cricopharyngeus itself'],
        answer: 1,
        explain: 'The pouch is born at Killian’s dehiscence — row (b) — the weak seam between the inferior constrictor’s thyropharyngeus above and cricopharyngeus below. (a) the vocal gap is the glottis, not a herniation site; (c) the cricothyroid membrane is the emergency airway’s door, not a pouch’s; (d) the piriform recess is the swallow’s side channel where fishbones lodge; (e) the cricopharyngeus is the seam’s lower lip, not the hernia itself. Three parts, three waves, 1 dehiscence.',
      },

    ],
    },
  ],
}


export const chapter5: Chapter = {
  number: 5,
  slug: 'head-neck',
  title: 'The Head and Neck',
  summary:
    'The cephalic register: the skull\u2019s cranial-and-facial map with the foramina\u2019s nerve-and-vessel honesty; the scalp\u2019s five-layer craft (the danger space priced); the face\u2019s parotid region (the facial nerve\u2019s branches inside the parotid honesty — the surgical consequence); the neck\u2019s triangles (the anterior\u2019s posterior\u2019s contents with the thyroid-and-parathyroid register); the cervical fascia\u2019s spaces (the infection-spread routes); the cranial nerves\u2019 exits-and-distributions (the twelve walked once with the clinical sign each leaves when injured); the pharynx-and-larynx (the swallowing-and-voice registers, the recurrent laryngeal nerve\u2019s thyroid-surgery honesty); and the eye\u2019s ear clinical anatomy (the orbit\u2019s contents, the middle ear\u2019s ossicular chain with the facial nerve\u2019s intimate honesty).',
  status: 'complete',
  lessons: [lessonAnat501, lessonAnat502, lessonAnat503, lessonAnat504],
}
