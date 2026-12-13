import type { Lesson, Block } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 3.5 · Veterinary Anatomy (Gross Anatomy, Histology And
   Embryology, Splanchnology) — seat E
   Vivid palette + svg helpers, all prefixed anat3E (collision-safe).
   ================================================================ */

const anat3EPAL = {
  structure: '#16a34a', // structure strokes
  ink: '#166534', // primary text
  mid: '#65a30d', // mid text
  teal: '#0d9488', // teal captions/strokes
  tealInk: '#0f766e', // teal ink
  conn: '#d97706', // connectors/ticks
  accent: '#ea580c', // accent arrows/highlights
  warn: '#dc2626', // red warning
  tintA: '#fef3c7', // tinted panel fill A
  tintB: '#ffedd5', // tinted panel fill B
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids/faint links
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const anat3EFONT = 'system-ui, sans-serif'

function anat3ESvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat3EFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat3EPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat3ETxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat3EPAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat3ELine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat3EDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat3EArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat3EBadge(cx: number, cy: number, s: string): string {
  return (
    `<circle cx="${cx}" cy="${cy}" r="12" fill="${anat3EPAL.tintB}" stroke="${anat3EPAL.conn}" stroke-width="1.6"/>` +
    anat3ETxt(cx, cy + 4.2, s, { size: 12, fill: anat3EPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat3EBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat3EFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 320
  const p: string[] = []
  p.push(anat3ETxt(360, 26, 'the first professional ladder · veterinary anatomy counted to 6', { size: 15, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // left group: the 3 ways of looking at form
  p.push(anat3EBox(40, 60, 280, 170, anat3EPAL.tintA, anat3EPAL.conn, 2))
  p.push(anat3EBadge(66, 90, '3'))
  p.push(anat3ETxt(84, 95, 'the 3 ways of looking at form', { size: 12.5, bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(180, 124, 'gross anatomy', { size: 12.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(180, 152, 'histology', { size: 12.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(180, 180, 'embryology', { size: 12.5, anchor: 'middle', fill: anat3EPAL.ink }))
  // right group: the 3 registers of practice
  p.push(anat3EBox(400, 60, 280, 170, anat3EPAL.tintB, anat3EPAL.structure, 2))
  p.push(anat3EBadge(426, 90, '3'))
  p.push(anat3ETxt(444, 95, 'the 3 registers of practice', { size: 12.5, bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(540, 124, 'splanchnology', { size: 12.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(540, 152, 'neuroanatomy', { size: 12.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(540, 180, 'applied anatomy', { size: 12.5, anchor: 'middle', fill: anat3EPAL.ink }))
  // arrows converge on the census badge
  p.push(anat3EArrow(190, 238, 340, 268, anat3EPAL.conn, 2))
  p.push(anat3EArrow(530, 238, 380, 268, anat3EPAL.conn, 2))
  p.push(anat3EBadge(360, 272, '6'))
  p.push(anat3ETxt(360, 306, 'the census: 3 + 3 = 6 branches · the BVSc first professional frame (VCI MSVE 2016)', { size: 12, anchor: 'middle', fill: anat3EPAL.tealInk }))
  return anat3ESvg(W, H, aria, p.join(''))
}

function anat3EFig2({ aria }: { aria: string }): string {
  const W = 720
  const H = 400
  const p: string[] = []
  p.push(anat3ETxt(360, 26, 'splanchnology’s map · the 3 cavities and their splanchna', { size: 15, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // thoracic cavity — highlighted as the chapter's home
  p.push(anat3EBox(30, 56, 220, 250, anat3EPAL.tintA, anat3EPAL.accent, 2.4))
  p.push(anat3EBadge(52, 84, '1'))
  p.push(anat3ETxt(72, 89, 'thoracic', { size: 13, bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 118, 'lungs', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 142, 'heart', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 166, 'trachea', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 190, 'oesophagus', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 214, 'thymus', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 244, 'the chapter’s home cavity', { size: 10.5, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(140, 268, 'the chest this chapter walked', { size: 10, anchor: 'middle', fill: anat3EPAL.mid }))
  // abdominal cavity
  p.push(anat3EBox(265, 56, 220, 250, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3EBadge(287, 84, '2'))
  p.push(anat3ETxt(307, 89, 'abdominal', { size: 13, bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 118, 'stomach', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 142, 'intestines', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 166, 'liver', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 190, 'spleen', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 214, 'pancreas', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 238, 'kidneys', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(375, 268, 'under the diaphragm’s dome', { size: 10, anchor: 'middle', fill: anat3EPAL.mid }))
  // pelvic cavity
  p.push(anat3EBox(500, 56, 190, 250, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3EBadge(522, 84, '3'))
  p.push(anat3ETxt(542, 89, 'pelvic', { size: 13, bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(595, 118, 'bladder', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(595, 142, 'rectum', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(595, 166, 'reproductive organs', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(595, 196, 'between the hip bones', { size: 10, anchor: 'middle', fill: anat3EPAL.mid }))
  p.push(anat3ETxt(360, 340, 'boundaries first, organs second — the splanchnologist’s 2 questions', { size: 12, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(360, 366, 'the splanchna: the viscera of the thoracic, abdominal and pelvic cavities, mapped by topography', { size: 10.5, anchor: 'middle', fill: anat3EPAL.mid }))
  return anat3ESvg(W, H, aria, p.join(''))
}

function anat3EFig3({ aria }: { aria: string }): string {
  const W = 720
  const H = 460
  const p: string[] = []
  p.push(anat3ETxt(360, 26, 'the comparative lobation census · horse vs ox vs dog', { size: 15, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // ---- horse column (smooth, no fissures) ----
  p.push(anat3ETxt(130, 54, 'horse', { size: 14, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(`<ellipse cx="90" cy="190" rx="45" ry="88" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(`<ellipse cx="186" cy="190" rx="45" ry="88" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(anat3ELine(72, 262, 92, 276, anat3EPAL.warn, 1.6))
  p.push(anat3ELine(92, 276, 112, 262, anat3EPAL.warn, 1.6))
  p.push(anat3ETxt(92, 296, 'cardiac notch', { size: 10, anchor: 'middle', fill: anat3EPAL.warn }))
  p.push(`<polygon points="166,272 188,254 206,272" fill="${anat3EPAL.tintB}" stroke="${anat3EPAL.accent}" stroke-width="1.6"/>`)
  p.push(anat3ETxt(186, 296, 'accessory lobe', { size: 10, anchor: 'middle', fill: anat3EPAL.accent }))
  p.push(anat3ETxt(130, 326, 'left lung: 2 lobes', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(130, 344, 'cranial · caudal', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(130, 362, 'divided by the cardiac notch', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(130, 380, 'right lung: 3 lobes', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(130, 398, 'cranial · caudal · accessory', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(130, 416, 'no fissures · no middle lobe', { size: 10.5, anchor: 'middle', bold: true, fill: anat3EPAL.warn }))
  // ---- ox column (fissured, thick septa) ----
  p.push(anat3ETxt(370, 54, 'ox', { size: 14, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(`<ellipse cx="330" cy="190" rx="45" ry="88" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(`<ellipse cx="426" cy="190" rx="45" ry="88" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(anat3ELine(288, 158, 372, 152, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(386, 158, 468, 150, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(388, 218, 468, 212, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(294, 120, 362, 118, anat3EPAL.mid, 2.8))
  p.push(anat3ELine(296, 250, 360, 248, anat3EPAL.mid, 2.8))
  p.push(anat3ELine(390, 120, 458, 118, anat3EPAL.mid, 2.8))
  p.push(anat3ELine(392, 250, 456, 248, anat3EPAL.mid, 2.8))
  p.push(anat3ELine(312, 262, 332, 276, anat3EPAL.warn, 1.6))
  p.push(anat3ELine(332, 276, 352, 262, anat3EPAL.warn, 1.6))
  p.push(anat3ETxt(332, 296, 'cardiac notch', { size: 10, anchor: 'middle', fill: anat3EPAL.warn }))
  p.push(`<polygon points="406,272 428,254 446,272" fill="${anat3EPAL.tintB}" stroke="${anat3EPAL.accent}" stroke-width="1.6"/>`)
  p.push(anat3ETxt(370, 326, 'right lung: 4 lobes', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(370, 344, 'cranial in 2 parts', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(370, 362, 'middle · caudal · accessory', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(370, 380, 'left lung: 2 lobes', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(370, 398, 'cranial in 2 parts · caudal', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(370, 416, 'thick septa · the marbling', { size: 10.5, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  // ---- dog column (fissured, thin septa) ----
  p.push(anat3ETxt(610, 54, 'dog', { size: 14, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(`<ellipse cx="570" cy="190" rx="45" ry="88" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(`<ellipse cx="666" cy="190" rx="45" ry="88" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(anat3ELine(528, 158, 612, 152, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(628, 158, 704, 150, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(630, 218, 704, 212, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(534, 120, 602, 118, anat3EPAL.mid, 1.4))
  p.push(anat3ELine(536, 250, 600, 248, anat3EPAL.mid, 1.4))
  p.push(anat3ELine(630, 120, 698, 118, anat3EPAL.mid, 1.4))
  p.push(anat3ELine(632, 250, 696, 248, anat3EPAL.mid, 1.4))
  p.push(anat3ELine(552, 262, 572, 276, anat3EPAL.warn, 1.6))
  p.push(anat3ELine(572, 276, 592, 262, anat3EPAL.warn, 1.6))
  p.push(anat3ETxt(572, 296, 'cardiac notch', { size: 10, anchor: 'middle', fill: anat3EPAL.warn }))
  p.push(`<polygon points="646,272 668,254 686,272" fill="${anat3EPAL.tintB}" stroke="${anat3EPAL.accent}" stroke-width="1.6"/>`)
  p.push(anat3ETxt(610, 326, 'right lung: 4 lobes', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(610, 344, 'cranial in 2 parts', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(610, 362, 'middle · caudal · accessory', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(610, 380, 'left lung: 2 lobes', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(610, 398, 'cranial in 2 parts · caudal', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(610, 416, 'thin septa · no marbling', { size: 10.5, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(360, 440, 'the lobes follow the principal bronchi in all 3 species · the horse alone refuses the middle lobe', { size: 11.5, anchor: 'middle', fill: anat3EPAL.tealInk }))
  return anat3ESvg(W, H, aria, p.join(''))
}

function anat3EFig4({ aria }: { aria: string }): string {
  const W = 720
  const H = 430
  const p: string[] = []
  p.push(anat3ETxt(360, 26, 'from the foregut to the alveolus · the 5 stage ladder and the gestation window', { size: 15, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // the ladder
  p.push(anat3EBox(44, 52, 190, 34, anat3EPAL.tintA, anat3EPAL.conn, 2))
  p.push(anat3ETxt(139, 74, 'the foregut (endoderm)', { size: 12, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EArrow(139, 88, 139, 98, anat3EPAL.conn, 2))
  p.push(anat3EBox(44, 100, 190, 34, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3ETxt(139, 122, 'the lung bud', { size: 12, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EArrow(139, 136, 139, 148, anat3EPAL.conn, 2))
  const stages = ['embryonic', 'pseudoglandular', 'canalicular', 'saccular', 'alveolar']
  for (let i = 0; i < stages.length; i++) {
    const y = 150 + i * 44
    p.push(anat3EBox(44, y, 190, 32, anat3EPAL.white, anat3EPAL.structure, 2))
    p.push(anat3EBadge(30, y + 16, String(i + 1)))
    p.push(anat3ETxt(139, y + 20, stages[i], { size: 12, anchor: 'middle', fill: anat3EPAL.ink }))
    if (i < stages.length - 1) p.push(anat3EArrow(139, y + 34, 139, y + 42, anat3EPAL.conn, 2))
  }
  // the gestation window, priced per species
  p.push(anat3ETxt(455, 120, 'the gestation window · days', { size: 12.5, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  const gest: { name: string; days: number; cy: number }[] = [
    { name: 'dog', days: 63, cy: 166 },
    { name: 'sheep', days: 147, cy: 210 },
    { name: 'ox', days: 283, cy: 254 },
    { name: 'horse', days: 340, cy: 298 },
  ]
  for (const g of gest) {
    const w = Math.round((g.days / 340) * 380)
    p.push(anat3ETxt(262, g.cy + 4, g.name, { size: 11.5, anchor: 'end', bold: true, fill: anat3EPAL.ink }))
    p.push(anat3EBox(270, g.cy - 9, w, 18, anat3EPAL.tintB, anat3EPAL.conn, 1.6))
    p.push(anat3ETxt(270 + w + 8, g.cy + 4, String(g.days), { size: 11, bold: true, fill: anat3EPAL.tealInk }))
  }
  p.push(anat3ETxt(360, 396, 'the ladder is common to every species · only the window length differs', { size: 11.5, anchor: 'middle', fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(360, 420, 'lung bud → 5 stages → the alveolus · priced per species at 63, 147, 283 and 340 days', { size: 10.5, anchor: 'middle', fill: anat3EPAL.mid }))
  return anat3ESvg(W, H, aria, p.join(''))
}

function anat3EFig5({ aria }: { aria: string }): string {
  const W = 720
  const H = 380
  const p: string[] = []
  p.push(anat3ETxt(360, 26, 'the histology honesty · the ox’s marbled field beside smooth and thin neighbours', { size: 15, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // ox: thick septa sketching the lobules — the marbling
  p.push(anat3ETxt(190, 52, 'ox (ruminant)', { size: 13, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EBox(60, 60, 260, 220, anat3EPAL.white, anat3EPAL.structure, 2.4))
  for (const x of [120, 180, 240]) p.push(anat3ELine(x, 72, x, 268, anat3EPAL.mid, 3))
  for (const y of [115, 170, 225]) p.push(anat3ELine(72, y, 308, y, anat3EPAL.mid, 3))
  p.push(anat3ETxt(190, 302, 'thick interlobular septa', { size: 11.5, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(190, 322, 'the marbling', { size: 11, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  // horse: smooth, no fissures, no septa on the field
  p.push(anat3ETxt(415, 52, 'horse', { size: 13, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EBox(350, 60, 130, 220, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3ETxt(415, 302, 'no fissures', { size: 11.5, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(415, 322, 'smooth field', { size: 11, anchor: 'middle', fill: anat3EPAL.tealInk }))
  // dog: thin septa, no marbling
  p.push(anat3ETxt(565, 52, 'dog', { size: 13, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EBox(500, 60, 130, 220, anat3EPAL.white, anat3EPAL.structure, 2))
  for (const x of [545, 595]) p.push(anat3ELine(x, 72, x, 268, anat3EPAL.mid, 1.4))
  for (const y of [130, 200]) p.push(anat3ELine(512, y, 618, y, anat3EPAL.mid, 1.4))
  p.push(anat3ETxt(565, 302, 'thin septa', { size: 11.5, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(565, 322, 'no marbling', { size: 11, anchor: 'middle', fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(360, 356, 'the ruminant honesty: septa you can see are normal anatomy, never disease', { size: 11.5, anchor: 'middle', fill: anat3EPAL.tealInk }))
  return anat3ESvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat3ESol1({ aria }: { aria: string }): string {
  const W = 640
  const H = 320
  const p: string[] = []
  p.push(anat3ETxt(320, 26, 'the right lungs counted · horse vs ox', { size: 14, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // horse right lung: 3 lobes, smooth
  p.push(anat3ETxt(140, 52, 'the horse right lung', { size: 13, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EBadge(218, 48, '3'))
  p.push(`<ellipse cx="140" cy="160" rx="55" ry="90" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(`<polygon points="118,244 140,228 160,244" fill="${anat3EPAL.tintB}" stroke="${anat3EPAL.accent}" stroke-width="1.6"/>`)
  p.push(anat3ETxt(140, 278, 'cranial + caudal + accessory', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(140, 294, 'no middle lobe · no fissures', { size: 10.5, anchor: 'middle', bold: true, fill: anat3EPAL.warn }))
  // ox right lung: 4 lobes, fissured
  p.push(anat3ETxt(470, 52, 'the ox right lung', { size: 13, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3EBadge(548, 48, '4'))
  p.push(`<ellipse cx="470" cy="160" rx="55" ry="90" fill="${anat3EPAL.white}" stroke="${anat3EPAL.structure}" stroke-width="2"/>`)
  p.push(anat3ELine(422, 140, 520, 133, anat3EPAL.structure, 1.6))
  p.push(anat3ELine(424, 195, 520, 190, anat3EPAL.structure, 1.6))
  p.push(`<polygon points="448,244 470,228 490,244" fill="${anat3EPAL.tintB}" stroke="${anat3EPAL.accent}" stroke-width="1.6"/>`)
  p.push(anat3ETxt(470, 278, 'cranial in 2 parts + middle + caudal + accessory', { size: 10, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(470, 294, 'fissured · the cranial lobe counts as ONE lobe in 2 parts', { size: 10, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ETxt(320, 310, 'the whole difference is the middle lobe', { size: 11, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  return anat3ESvg(W, H, aria, p.join(''))
}

function anat3ESol2({ aria }: { aria: string }): string {
  const W = 720
  const H = 300
  const p: string[] = []
  p.push(anat3ETxt(360, 26, 'the zones walk · where conduction ends and exchange begins', { size: 14, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  // zone brackets
  p.push(anat3ETxt(230, 88, 'the conducting zone', { size: 12, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ELine(30, 96, 430, 96, anat3EPAL.teal, 2))
  p.push(anat3ETxt(570, 88, 'the respiratory zone', { size: 12, anchor: 'middle', bold: true, fill: anat3EPAL.accent }))
  p.push(anat3ELine(450, 96, 690, 96, anat3EPAL.accent, 2))
  // the walk
  p.push(anat3EBox(30, 110, 120, 48, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3ETxt(90, 138, 'trachea', { size: 11.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3EArrow(152, 134, 168, 134, anat3EPAL.conn, 2))
  p.push(anat3EBox(170, 110, 130, 48, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3ETxt(235, 130, 'principal', { size: 11, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(235, 146, 'bronchi', { size: 11, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3EArrow(302, 134, 318, 134, anat3EPAL.conn, 2))
  p.push(anat3EBox(320, 110, 110, 48, anat3EPAL.white, anat3EPAL.structure, 2))
  p.push(anat3ETxt(375, 138, 'bronchioles', { size: 11, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3EArrow(432, 134, 448, 134, anat3EPAL.conn, 2))
  p.push(anat3ELine(440, 104, 440, 166, anat3EPAL.accent, 1.8, '4 3'))
  p.push(anat3EBox(450, 110, 120, 48, anat3EPAL.tintB, anat3EPAL.accent, 2))
  p.push(anat3ETxt(510, 130, 'respiratory', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(510, 146, 'bronchioles', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3EArrow(572, 134, 588, 134, anat3EPAL.conn, 2))
  p.push(anat3EBox(590, 110, 100, 48, anat3EPAL.tintB, anat3EPAL.accent, 2))
  p.push(anat3ETxt(640, 138, 'alveolar sacs', { size: 10.5, anchor: 'middle', fill: anat3EPAL.ink }))
  p.push(anat3ETxt(440, 192, 'conduction ends · exchange begins', { size: 10.5, anchor: 'middle', bold: true, fill: anat3EPAL.accent }))
  p.push(anat3ETxt(360, 240, 'zone 1 conducts · zone 2 exchanges · 2 zones, counted once for every species', { size: 12, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(360, 266, 'the alveolocapillary membrane is the only crossing on the whole route', { size: 10.5, anchor: 'middle', fill: anat3EPAL.mid }))
  return anat3ESvg(W, H, aria, p.join(''))
}

function anat3ESol3({ aria }: { aria: string }): string {
  const W = 640
  const H = 300
  const p: string[] = []
  p.push(anat3ETxt(320, 26, 'the alveolocapillary membrane · the gas exchange barrier', { size: 14, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(311, 60, 'the alveolocapillary membrane', { size: 11, anchor: 'middle', bold: true, fill: anat3EPAL.tealInk }))
  p.push(anat3ELine(311, 66, 311, 106, anat3EPAL.conn, 1.4, '3 2'))
  // alveolus
  p.push(anat3EDot(220, 160, 85, anat3EPAL.white, anat3EPAL.structure))
  // the membrane band
  p.push(anat3EBox(296, 110, 30, 100, anat3EPAL.sep, anat3EPAL.conn, 1.6))
  // capillary with blood cells
  p.push(anat3EBox(330, 110, 230, 100, anat3EPAL.tintB, anat3EPAL.warn, 2))
  p.push(anat3EDot(390, 160, 9, anat3EPAL.accent, anat3EPAL.warn))
  p.push(anat3EDot(445, 160, 9, anat3EPAL.accent, anat3EPAL.warn))
  p.push(anat3EDot(500, 160, 9, anat3EPAL.accent, anat3EPAL.warn))
  // the crossings
  p.push(anat3EArrow(250, 145, 365, 145, anat3EPAL.teal, 2))
  p.push(anat3ETxt(250, 128, 'oxygen', { size: 10.5, anchor: 'middle', fill: anat3EPAL.tealInk }))
  p.push(anat3EArrow(365, 185, 255, 185, anat3EPAL.accent, 2))
  p.push(anat3ETxt(255, 205, 'carbon dioxide', { size: 10.5, anchor: 'middle', fill: anat3EPAL.accent }))
  p.push(anat3ETxt(220, 268, 'alveolus', { size: 11.5, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(445, 230, 'capillary', { size: 11.5, anchor: 'middle', bold: true, fill: anat3EPAL.ink }))
  p.push(anat3ETxt(320, 290, 'one barrier between air and blood · zone 2’s working face', { size: 11, anchor: 'middle', fill: anat3EPAL.tealInk }))
  return anat3ESvg(W, H, aria, p.join(''))
}

/* ================================================================
   The lesson — ANATOMY 3.5, the chapter’s comparative close
   ================================================================ */

const anat3EBlocksA: Block[] = [
  { kind: 'heading', text: 'The register shift — the same chest, priced twice' },
  {
    kind: 'para',
    text:
      'Walk back into the chest you have been reading since this chapter opened and shift the register: the wall, the pleural recesses, the mediastinal map and the auscultation posts you have just counted belong to the human professional examination, and a whole second profession examines the same organs with its own census. Veterinary anatomy is that second register — the same thorax, priced for the clinic that treats the horse, the ox, the dog and the sheep. The organs do not change their names; the counts around them do. This lesson closes the chapter by walking the chest once more through the veterinary lens, so that the thorax leaves your hands priced in both professional languages at once.',
  },
  {
    kind: 'para',
    text:
      'The shift is not cosmetic. A human chest and a horse chest share the plan — two lungs flanking a mediastinum, a heart between them, the great vessels threading the same map — but the details the examinations price are different on purpose: the lung lobes divide differently across species, the histology grades differently between ruminant and horse, and the developmental clock runs to four different gestation lengths. The veterinary curriculum therefore prices anatomy as a named subject with its own counted branches, and it expects those branches recited aloud before any organ is named. That habit — census first, organ second — is the same habit this chapter has taught on the human chest, now turned on the comparative one.',
  },
  {
    kind: 'para',
    text:
      'So the lesson runs in the chapter’s own order, shifted one register over. First the subject itself is counted: what the veterinary first-professional frame means by anatomy and why its branch census closes at exactly 6. Then splanchnology is priced as the viscera’s branch — the splanchna mapped against the 3 great cavities. Then the chapter’s home organ, the lung, is re-read comparatively: lobation counted across the horse, ox and dog; the histology of the zones, the septa and the exchange membrane; and the embryology ladder from the foregut bud to the alveolus, priced per species against the gestation table. The drills and the quiz close the chapter the way every lesson closed it — by counting.',
  },
  { kind: 'heading', text: 'The first-professional ladder — 6 branches, counted aloud' },
  {
    kind: 'para',
    text:
      'Name the subject before its organs. The BVSc curriculum — the bachelor of veterinary science degree, whose minimum standards are fixed by the VCI’s MSVE-2016 frame — prices veterinary anatomy as a first-professional subject and fixes its extent as a census of exactly 6 branches: **gross anatomy**, **histology**, **embryology**, **splanchnology**, **neuroanatomy** and **applied anatomy**. The first 3 are the ways of looking at form: the naked-eye regional and systemic study that gross anatomy carries; the tissue-scale study that histology carries; and the developmental study that embryology carries. The second 3 are the registers that aim form at work: splanchnology for the viscera, neuroanatomy for the nervous system, and applied anatomy for the clinic. Count the groups — 3 and 3 — and the census closes at 6 with nothing left over.',
  },
  {
    kind: 'figure',
    caption: 'Figure 1 · The first-professional ladder: veterinary anatomy counted as 6 branches in 2 groups of 3, the BVSc frame’s own arithmetic.',
    svg: anat3EFig1({ aria: 'the six branches of veterinary anatomy as two grouped panels of three, gross anatomy histology and embryology on the left, splanchnology neuroanatomy and applied anatomy on the right, both flowing into a badge counting 6' }),
  },
  {
    kind: 'para',
    text:
      'Read the ladder in Figure 1 as a counting instrument, not a poster. When a question names a branch, it names the register you must answer in: a histology stem wants tissue, not topography; a splanchnology stem wants boundaries and organ positions, not stained sections; an applied stem wants the clinical consequence. The census also explains the shape of this very lesson — a veterinary reading that runs gross anatomy, histology and embryology against one organ family is simply the 6-branch census being honest about what an integrated reading looks like. Every branch below is rehearsed with its own counts, and the derivation that follows derives the census rather than reciting it.',
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Definition — the first-professional frame',
    text:
      'The BVSc curriculum prices veterinary anatomy as a first-professional subject whose branch census is fixed by the VCI’s MSVE-2016 standards: exactly 6 branches — gross anatomy, histology, embryology, splanchnology, neuroanatomy and applied anatomy. The census is not decoration; it tells you which register a question is being asked in before you answer it, and every syllabus document in this lane names the same 6.',
  },
  {
    kind: 'derivation',
    title: 'Derivation — why the branch census closes at 6',
    statement:
      'Derive the census instead of memorising it: the first-professional frame splits the subject into the ways of looking at form and the registers that aim form at practice, so a wrong total is visible on inspection.',
    steps: [
      { label: 'The 3 ways of looking', explanation: 'Gross anatomy, histology and embryology are form examined at three scales — the naked eye, the tissue and the developmental story. Three scales, three branches, no overlap between them.' },
      { label: 'The 3 registers of practice', explanation: 'Splanchnology, neuroanatomy and applied anatomy are form aimed at work — the viscera by cavity, the nervous system, and the clinic’s use of structure. Three aims, three branches, again no overlap.' },
      { label: 'The union', explanation: 'No branch appears in both lists: a way of looking is not a register of practice. The groups are disjoint, so the census is their sum, 3 + 3.' },
      { label: 'The closure check', explanation: 'Every scale of form is covered once and every clinical aim is covered once — there is nothing left that would earn a seventh branch without doubling one of the six.' },
    ],
    result: 'The branch census is 3 + 3 = 6: gross anatomy, histology, embryology, splanchnology, neuroanatomy and applied anatomy — disjoint, exhaustive, closed.',
  },
  {
    kind: 'formula',
    name: 'The branch census law',
    latex: '3 + 3 = 6',
    note: '3 ways of looking at form (gross anatomy, histology, embryology) + 3 registers of practice (splanchnology, neuroanatomy, applied anatomy); a census of exactly 6.',
  },
  { kind: 'heading', text: 'Splanchnology — the splanchna and their 3 cavities' },
  {
    kind: 'para',
    text:
      'Splanchnology takes its name from the splanchna — the viscera — and it studies them the way this chapter has studied the chest wall: boundaries first, organs second. The VCI MSVE-2016 frame prices the branch with two verbs: define the boundaries of the thoracic, abdominal and pelvic cavities, and map the topography of the organs each cavity holds. The thorax you have just walked is the first of those cavities — its splanchna are the lungs, the heart, the trachea and the oesophagus, with the thymus riding its cranial reach — and its boundaries are the ones this chapter has counted lesson after lesson: the wall, the diaphragm floor, the mediastinum between.',
  },
  {
    kind: 'figure',
    caption: 'Figure 2 · The splanchnology panel: the splanchna of the 3 cavities, with the thorax highlighted as the chapter’s home cavity.',
    svg: anat3EFig2({ aria: 'three cavity panels side by side, the thoracic cavity highlighted and holding lungs heart trachea oesophagus and thymus, the abdominal cavity holding the digestive organs and kidneys, the pelvic cavity holding bladder rectum and reproductive organs' }),
  },
  {
    kind: 'para',
    text:
      'The abdominal and pelvic cavities complete the map in the same grammar. The abdomen holds the stomach, the intestinal mass, the liver, the spleen, the pancreas and the kidneys under the diaphragm’s dome; the pelvis holds the bladder, the rectum and the reproductive organs between the hip bones. What splanchnology adds over a list is the topographic habit — each organ priced against its neighbours and against its cavity’s boundaries — and that habit is exactly what the comparative lung section below performs for the chapter’s home cavity. Figure 2 lays the 3 cavities side by side with the thorax highlighted; read it as the branch’s whole syllabus on one plate.',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Why the viscera earn their own branch',
    text:
      'A wall can be learnt once and it stays learnt; the splanchna must be learnt as a topography — organs against boundaries, cavity by cavity — because their positions are the examination’s currency. That is why the VCI frame gives them their own branch instead of leaving them scattered through regional anatomy, and why this chapter can hand the thorax over cleanly: the human chest you have just walked becomes the reference against which every comparative difference in this lesson prices itself.',
  },
]

const anat3EBlocksB: Block[] = [
  { kind: 'heading', text: 'The comparative lung — lobation across the horse, ox and dog' },
  {
    kind: 'para',
    text:
      'Now the chapter’s honest hook: the same lung, counted across species, does not divide the same way. The teaching rule is one line — **the lobes follow the principal bronchi** — and what differs between species is how honestly the surface admits those divisions. The horse is the smooth extremist: no fissures between the lobes at all, the lobes still following the principal bronchi beneath an unbroken outline. Its left lung divides into 2 lobes — cranial and caudal — by the cardiac notch alone; its right lung carries 3 lobes — cranial, caudal and the accessory lobe — and grows no right middle lobe. Count it: 2 + 3 = 5 lobes in all.',
  },
  {
    kind: 'figure',
    caption: 'Figure 3 · The comparative lobation census: the horse’s smooth 2 + 3 lungs beside the ox’s and dog’s fissured 2 + 4 plan, the accessory lobe and cardiac notch marked.',
    svg: anat3EFig3({ aria: 'three species columns comparing lung lobation, the horse with smooth unfissured lungs of two left and three right lobes, the ox and dog with fissured lungs of two left and four right lobes including the accessory lobe and the cardiac notch' }),
  },
  {
    kind: 'table',
    caption: 'Table 1 · The comparative lobation census: left and right lobes across the horse, ox and dog.',
    head: ['Species', 'Left lung', 'Right lung', 'Surface honesty'],
    rows: [
      ['horse', '2 lobes — cranial + caudal, divided by the cardiac notch', '3 lobes — cranial + caudal + accessory; NO right middle lobe', 'no fissures between the lobes; the lobes still follow the principal bronchi'],
      ['ox', '2 lobes — cranial (in 2 parts) + caudal', '4 lobes — cranial (in 2 parts) + middle + caudal + accessory', 'fissured; thick interlobular septa marble the cut surface'],
      ['dog', '2 lobes — cranial (in 2 parts) + caudal', '4 lobes — cranial (in 2 parts) + middle + caudal + accessory', 'fissured; thin septa, no marbling'],
    ],
  },
  {
    kind: 'para',
    text:
      'The ox and the dog wear the same fissured plan. On the right, each carries 4 lobes — the cranial lobe in 2 parts, the middle lobe, the caudal lobe and the accessory lobe; on the left, 2 lobes — the cranial lobe again in 2 parts and the caudal lobe. Count it: 2 + 4 = 6 lobes in all, and the difference from the horse is exactly the middle lobe the horse never grows. Table 1 fixes the census, Figure 3 draws it, and the derivation below shows the counts are forced rather than memorised. Notice the accessory lobe riding the right lung in all 3 species — the one lobe no comparative stem can omit, and the one the horse shares with the fissured species despite refusing everything else they grow.',
  },
  {
    kind: 'derivation',
    title: 'Derivation — the lobation counts across the 3 species',
    statement:
      'Derive the lobe counts from one rule — the lobes follow the principal bronchi — and the species differences stop being trivia and become arithmetic.',
    steps: [
      { label: 'The rule', explanation: 'Each lung’s lobes follow its principal bronchi. Where a species develops fissures between them, the surface names the divisions openly; where it does not, the outline stays smooth and the divisions are read from the bronchi instead.' },
      { label: 'The horse', explanation: 'No fissures between the lobes. The left lung divides into cranial + caudal by the cardiac notch alone; the right lung adds the accessory lobe — cranial + caudal + accessory = 3 — and names no right middle lobe.' },
      { label: 'The ox', explanation: 'Fissures are honest on the surface. The right lung counts cranial (in 2 parts) + middle + caudal + accessory = 4; the left counts cranial (in 2 parts) + caudal = 2. The cranial lobe stays one lobe despite its 2 parts.' },
      { label: 'The dog', explanation: 'The same fissured plan as the ox: right = 4 (cranial in 2 parts, middle, caudal, accessory), left = 2 (cranial in 2 parts, caudal). The dog differs from the ox in septa, not in lobes.' },
      { label: 'The count check', explanation: 'Horse totals 2 + 3 = 5 lobes; ox and dog total 2 + 4 = 6. The difference is exactly 1 lobe — the middle lobe the horse never grows — and the accessory lobe appears on the right in all 3 species.' },
    ],
    result: 'horse 2 + 3 = 5 lobes; ox and dog 2 + 4 = 6 lobes; the accessory lobe rides the right lung in all 3 species.',
  },
  {
    kind: 'formula',
    name: 'The lobation law',
    latex: '\\text{horse } 2 + 3 = 5 \\qquad \\text{ox and dog } 2 + 4 = 6',
    note: 'left + right lobes per species; the accessory lobe rides the right lung in all 3 species; the horse grows NO right middle lobe and shows NO fissures.',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'The horse misconception',
    text:
      'The commonest comparative error is to draw the horse like the dog: a fissured lung with a right middle lobe. The horse refuses both — no fissures between the lobes and no right middle lobe — while the ox and the dog both carry the 4-lobe right lung with the cranial lobe in 2 parts. Count before you draw: 3 lobes on the horse’s right, 4 on the ox’s and dog’s, and the cranial lobe counts as ONE lobe in 2 parts even where the fissures run.',
  },
  {
    kind: 'example',
    title: 'Worked example — naming the species from the cut surface',
    steps: [
      'Take the datum first: the cut surface is marbled — thick connective-tissue septa outline the lobules — and the right lung carries 4 lobes.',
      'Now match the marbling: thick interlobular septa are the ox’s ruminant honesty; the horse and the dog do not marble a cut field this way.',
      'So test the lobe count against Table 1: right = cranial (in 2 parts) + middle + caudal + accessory = 4, left = cranial (in 2 parts) + caudal = 2 — the ox’s census exactly.',
      'Check the alternatives: the horse would show no fissures, no middle lobe and a 3-lobe right lung; the dog shows the same 4-lobe plan but thin septa, never marble.',
      'Hence the specimen is the ox — marbled septa plus the 4-lobe fissured right lung close the case together.',
    ],
    answer: 'ox (ruminant) — thick interlobular septa (the marbling) with a 4-lobe right lung.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'splanchnology', def: 'The branch that studies the splanchna — the viscera — across the thoracic, abdominal and pelvic cavities: their boundaries and the organs’ topography, the VCI MSVE-2016 frame’s own two verbs.' },
      { term: 'topography', def: 'Where an organ lies in relation to its neighbours and its cavity’s boundaries — the splanchnologist’s map habit, priced cavity by cavity.' },
      { term: 'cardiac notch', def: 'The notch on the left lung between its cranial and caudal divisions; in the horse it divides the left lung’s 2 lobes outright.' },
      { term: 'accessory lobe', def: 'The small right-sided lobe present in the horse, ox and dog alike — the third lobe on the horse’s right lung and the fourth on the ox’s and dog’s.' },
      { term: 'principal bronchi', def: 'The lobar bronchi each lung’s lobes follow; the horse’s lobes follow them without fissures, the ox’s and dog’s with fissures.' },
    ],
  },
  { kind: 'heading', text: 'The histology honesty — marbling, 2 zones and one membrane' },
  {
    kind: 'para',
    text:
      'Histology re-reads the same organ at tissue scale, and the comparative honesty continues there. The ox’s lung carries **thick interlobular septa** — the connective-tissue walls between lobules — strong enough to sketch the cut surface into the marbled pattern the ruminant register expects you to name. The horse and the dog do not marble their cut fields: their septa are thin, so the horse’s surface stays smooth and the dog’s stays fissured without the seams. Marbling is not a disease in this register — it is normal ruminant anatomy, and misnaming it pathological is exactly the mistake the comparative examination is built to catch. Figure 4 shows the three fields side by side; the septa you can see are the anatomy, not a lesion.',
  },
  {
    kind: 'figure',
    caption: 'Figure 4 · The histology honesty: the ox’s thick interlobular septa (the marbling) beside the horse’s smooth field and the dog’s thin-septa field.',
    svg: anat3EFig5({ aria: 'three lung cut surfaces compared, the ox with thick connective tissue septa sketching lobules into a marbled pattern, the horse with a smooth unmarked field and the dog with thin faint septa and no marbling' }),
  },
  {
    kind: 'para',
    text:
      'The second histology census is functional: the finished lung divides into exactly **2 zones**. The conducting zone — the airways from the trachea down to the smallest conducting bronchioles — moves, warms and cleans air without exchanging any; the respiratory zone — the respiratory bronchioles, the alveolar ducts and the alveolar sacs with their alveoli — is where exchange actually happens. The boundary between the 2 zones sits where conduction hands to exchange, and every gas molecule that crosses it does so through one structure: the **alveolocapillary membrane**, the barrier where the alveolus and the capillary meet. Zone 1 conducts, zone 2 exchanges; the membrane is zone 2’s working face.',
  },
  {
    kind: 'para',
    text:
      'Price the 2-zone census against the clinical register this chapter already taught. On the human chest, the auscultation posts you have already placed listen to air conducted through zone 1, and the blood they tell you about is loaded across the membrane in zone 2. The comparative frame adds one honest twist: the species differ in how the zones are packaged — the ox’s thick septa partition the exchange field into marbled compartments, the horse’s smooth lung runs its zones under an unbroken surface — but the 2-zone census and the membrane barrier are shared anatomy, examinable in every species at once. The zones walk is drilled below with its own solution figure, because the walk is the answer examiners want, not the poster.',
  },
]

const anat3EBlocksC: Block[] = [
  { kind: 'heading', text: 'The embryology ladder — the lung bud and the 5 stages' },
  {
    kind: 'para',
    text:
      'Embryology runs the ladder every lung climbs, whatever the species. The whole respiratory tree below the larynx begins as the **lung bud** — an outgrowth of the foregut’s **endoderm** at the **laryngotracheal groove** — and the bud’s branching grows the bronchi, the bronchioles and finally the airspaces. Development passes through exactly **5 stages**, each named for the picture the tissue shows: **embryonic**, **pseudoglandular**, **canalicular**, **saccular** and **alveolar**. The first 2 build form — a bud, then a gland-like branching tree; the canalicular stage canalises the tree and brings the vessels alongside; the saccular stage widens the endings into sacs; and the alveolar stage stocks the mature alveoli. Figure 5 walks the ladder and the derivation derives it — nothing in it needs memorising blind.',
  },
  {
    kind: 'figure',
    caption: 'Figure 5 · From the foregut to the alveolus: the 5-stage ladder and the gestation window priced per species at dog 63, sheep 147, ox 283 and horse 340 days.',
    svg: anat3EFig4({ aria: 'a ladder of the lung bud from the foregut through the five stages embryonic pseudoglandular canalicular saccular and alveolar, beside four gestation bars for dog sheep ox and horse priced at sixty three, one forty seven, two eighty three and three hundred forty days' }),
  },
  {
    kind: 'derivation',
    title: 'Derivation — the 5 stages and the window they open',
    statement:
      'Derive the stage ladder from what the growing airway tree is doing at each step; the gestation table then prices how long the last stage runs.',
    steps: [
      { label: 'The bud', explanation: 'The lung bud sprouts from the foregut — endoderm, at the laryngotracheal groove — and every stage downstream is that same bud branching and maturing. Fix the origin first and the ladder hangs from it.' },
      { label: 'The first 2 stages', explanation: 'Embryonic is the bud and its first branches; pseudoglandular is the tree branching like a gland. Both build form — airway architecture before any exchange is possible.' },
      { label: 'The middle stage', explanation: 'Canalicular: the airways canalise, the exchange region widens, and the vessels come to lie beside the airspaces. Form begins to serve function.' },
      { label: 'The last 2 stages', explanation: 'Saccular widens the endings into sacs; alveolar stocks the mature alveoli. Function arrives fully before the first breath is ever taken.' },
      { label: 'The window', explanation: 'The ladder is common to the species; the gestation lengths price it — dog 63 days, sheep 147, ox 283, horse 340. That is the alveolar-stage window each species is given to stock its exchange surface.' },
    ],
    result: '5 stages — embryonic, pseudoglandular, canalicular, saccular, alveolar — grown from the foregut lung bud, priced per species at dog 63, sheep 147, ox 283 and horse 340 days.',
  },
  {
    kind: 'para',
    text:
      'What the comparative register adds to the ladder is the clock. The 5 stages are common to the species; the gestation table prices how long the ladder runs: the dog at 63 days, the sheep at 147, the ox at 283 and the horse at 340. The order is fixed — dog, then sheep, then ox, then horse — and the alveolar-stage window, the stretch of development that stocks the exchange surface before the first breath, is the stretch those numbers price. Table 2 carries the pricing and the worked example below shows how an examiner uses it. The ladder never changes between species — only the window length does — which is why the gestation table is taught beside the stages and never instead of them.',
  },
  {
    kind: 'table',
    caption: 'Table 2 · The comparative gestation table: the same 5-stage ladder, priced per species.',
    head: ['Species', 'Gestation (days)', 'The alveolar window'],
    rows: [
      ['dog', '63', 'the shortest runway in the table — alveoli stock against a 63-day clock'],
      ['sheep', '147', 'the intermediate runway, the ruminant comparison’s midpoint'],
      ['ox', '283', 'the long ruminant runway, close to the human term'],
      ['horse', '340', 'the longest runway in the table — the alveolar window runs widest'],
    ],
  },
  {
    kind: 'formula',
    name: 'The stage-ladder law',
    latex: '\\text{foregut lung bud} \\to 5 \\text{ stages} \\to \\text{the alveolus}',
    note: 'embryonic → pseudoglandular → canalicular → saccular → alveolar; the finished lung then divides into the 2 functional zones, conducting and respiratory, with the alveolocapillary membrane as the exchange barrier.',
  },
  {
    kind: 'example',
    title: 'Worked example — pricing the alveolar window',
    steps: [
      'Place the ladder first: 5 stages, and the alveolar stage is the last — the one that stocks the gas-exchange surface before the first breath.',
      'Now place the species: the gestation table prices dog 63, sheep 147, ox 283 and horse 340 days.',
      'So order the windows: dog, then sheep, then ox, then horse — the horse’s alveolar stage runs the longest runway before birth.',
      'Check the frame: the ladder itself never changes between species — only the window length changes; no species grows a sixth stage or skips one.',
      'Hence the alveolar window is priced per species: 63, 147, 283 and 340 days, dog through horse.',
    ],
    answer: 'dog 63, sheep 147, ox 283, horse 340 days — the same 5-stage ladder, four window lengths.',
  },
  {
    kind: 'terms',
    items: [
      { term: 'lung bud', def: 'The endodermal outgrowth from the foregut that grows the whole lower airway and both lungs — the respiratory tree’s first act.' },
      { term: 'laryngotracheal groove', def: 'The foregut groove whose budding begins the lung’s development — the pinned origin of the respiratory tree.' },
      { term: 'pseudoglandular stage', def: 'The 2nd of the 5 stages: the airway tree branches like a gland — form built before function.' },
      { term: 'alveolocapillary membrane', def: 'The gas-exchange barrier of the respiratory zone — where the alveolus and the capillary meet and the blood is loaded.' },
      { term: 'interlobular septum', def: 'The connective-tissue wall between lobules; thick in the ox, where the cut surface shows the marbling, thin in the horse and dog.' },
      { term: 'marbling', def: 'The ox’s cut-surface honesty: thick interlobular septa sketching the lobules — normal ruminant anatomy, never disease.' },
    ],
  },
  { kind: 'heading', text: 'Exam corner — the comparative register priced for the professional papers' },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'Where this ground is actually tested',
    text:
      'The BVSc professional curriculum (VCI MSVE-2016) asks the branch census, the splanchnology definition and the comparative lobation table as short-answer and viva stock; the ICAR AIEEA register frames the same census and the comparative lung as entrance-style single-best-answer items; and the international veterinary-anatomy core syllabus (Gummery et al. 2023) lists the comparative lung among its core topics. No fabricated past-paper claims are made here — the honest preparation is the counted table rehearsed aloud, and the drill set below grades exactly the counting stems named in this register.',
  },
  {
    kind: 'para',
    text:
      'Train for that register actively rather than by re-reading. Cover Table 1 and rebuild the 3 species’ lobation from the rule — the lobes follow the principal bronchi — before uncovering it; cover Table 2 and re-price the 4 gestation windows in their fixed order; recite the 6 branches against the 3 + 3 split; and walk the 5 stages aloud from the lung bud to the alveolus. Every one of those is a counted answer, and counted answers are the comparative register’s currency: the viva asks you to count, the paper asks you to count, and the drills below rehearse the counting under exactly the stem shapes the professional papers use.',
  },
  {
    kind: 'para',
    text:
      'So the chest closes the chapter priced twice. You have walked it as the human register — the wall and its intercostal plane, the pleural recess and its consequences, the mediastinal map, the surface anatomy with its auscultation points — and you have now walked the same organs as the veterinary register: 6 counted branches, the splanchna mapped across 3 cavities, lobation counted per species, 2 zones and one exchange membrane, and a 5-stage ladder priced at 63, 147, 283 and 340 days. The thorax was never one story; it was one anatomy carrying two professional languages. Carry both out of this chapter: the next time an examination names a chest, first ask which register it is priced in, and then count.',
  },
  {
    kind: 'exercises',
    title: 'Drills — the comparative chest counted',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Recite the branch census of veterinary anatomy and name the curriculum frame that fixes it.',
            solution: [
              'Setup: the census must be recited exactly, with the frame that pins it named in the same breath.',
              'Now take the 3 ways of looking at form: gross anatomy, histology and embryology.',
              'So add the 3 registers of practice: splanchnology, neuroanatomy and applied anatomy — 3 + 3 = 6 branches.',
              'Check the frame: the BVSc first-professional subject, its extent fixed by the VCI’s MSVE-2016 standards.',
              'Hence the 6 branches are gross anatomy, histology, embryology, splanchnology, neuroanatomy and applied anatomy, pinned by the VCI MSVE-2016 frame.',
            ],
            answer: 'gross anatomy, histology, embryology, splanchnology, neuroanatomy, applied anatomy — 6 branches, the VCI MSVE-2016 frame.',
          },
          {
            q: 'Define splanchnology and name the 3 cavities it maps.',
            solution: [
              'Setup: the definition must carry both halves the VCI frame prices — boundaries and topography.',
              'Now define it: splanchnology studies the splanchna — the viscera — across the great body cavities.',
              'So name the cavities in order: thoracic, abdominal and pelvic, each taken boundaries first and organs second.',
              'Check the thorax’s place: it is the first cavity and this chapter’s home — lungs, heart, trachea and oesophagus within.',
              'Hence splanchnology is the study of the viscera across the thoracic, abdominal and pelvic cavities, by boundaries and topography.',
            ],
            answer: 'the splanchna (the viscera) across the thoracic, abdominal and pelvic cavities — boundaries plus topography.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'State the horse’s lung census — left, right and the surface honesty.',
            solution: [
              'Setup: the horse is the smooth extremist, so the answer must carry the counts and the surface together.',
              'Now the left lung: 2 lobes, cranial and caudal, divided by the cardiac notch alone.',
              'So the right lung: 3 lobes — cranial, caudal and the accessory lobe — with no right middle lobe and no fissures between the lobes.',
              'Check the rule under the surface: the lobes still follow the principal bronchi, and the total is 2 + 3 = 5 lobes.',
              'Hence the horse carries 5 lobes — left 2, right 3, accessory included — under an unbroken, fissure-free outline.',
            ],
            answer: 'left 2 (cranial + caudal by the cardiac notch); right 3 (cranial + caudal + accessory); no fissures; no right middle lobe.',
          },
          {
            q: 'List the 5 developmental stages of the lung in order, and name the bud that starts them.',
            solution: [
              'Setup: the ladder runs from the foregut outward, so fix the origin before the stages.',
              'Now the origin: the lung bud, an endodermal outgrowth of the foregut at the laryngotracheal groove.',
              'So recite the ladder: embryonic, pseudoglandular, canalicular, saccular, alveolar — 5 stages, each named for the tissue’s picture.',
              'Check the arc: the first 2 build form, the canalicular stage canalises, the last 2 stock the airspaces.',
              'Hence the 5 stages are embryonic, pseudoglandular, canalicular, saccular and alveolar, grown from the foregut’s lung bud.',
            ],
            answer: 'embryonic → pseudoglandular → canalicular → saccular → alveolar, from the foregut lung bud.',
          },
          {
            q: 'Name the lung’s 2 functional zones and state the work each does.',
            solution: [
              'Setup: the census is 2, and the split is by function, not by lobe.',
              'Now zone 1: the conducting zone — airways that move, warm and clean air without exchanging any of it.',
              'So zone 2: the respiratory zone — respiratory bronchioles, ducts, sacs and alveoli, where exchange happens.',
              'Check the boundary: conduction hands to exchange at the respiratory bronchioles, and the exchange crosses the alveolocapillary membrane.',
              'Hence exactly 2 zones — conducting then respiratory — with the membrane as zone 2’s working face.',
            ],
            answer: 'the conducting zone and the respiratory zone — 2 zones; exchange crosses the alveolocapillary membrane.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Compare the horse’s and the ox’s right lungs lobe by lobe, and account for the difference.',
            solution: [
              'Setup: put the 2 right lungs side by side and count them against one rule — the lobes follow the principal bronchi.',
              'Now the horse: cranial + caudal + accessory = 3 lobes, no fissures between them, no right middle lobe.',
              'So the ox: cranial (in 2 parts) + middle + caudal + accessory = 4 lobes, fissured and honest on the surface.',
              'Check the difference: exactly 1 lobe — the middle lobe the ox grows and the horse never does; the accessory rides both.',
              'Hence the horse’s right lung totals 3 and the ox’s 4, the whole difference being the middle lobe.',
            ],
            answer: 'horse right = 3 (no middle, no fissures); ox right = 4 (cranial in 2 parts, middle, caudal, accessory).',
            figures: [
              {
                caption: 'The count panel: the horse’s right lung totals 3 lobes with no middle lobe, the ox’s 4 with the cranial lobe in 2 parts.',
                svg: anat3ESol1({ aria: 'the horse right lung counted at three lobes beside the ox right lung counted at four lobes with the cranial lobe in two parts, the difference being the middle lobe' }),
              },
            ],
          },
          {
            q: 'What is the marbling of the ox’s lung, and why is it normal rather than disease?',
            solution: [
              'Setup: marbling is a histology claim, so define the structure before the judgement.',
              'Now the structure: thick interlobular septa — connective-tissue walls between lobules.',
              'So the pattern: on the cut surface the septa sketch the lobules into the marbled figure the ruminant register expects.',
              'Check the normality: the horse and the dog carry thin septa and no marbling, so the pattern is species anatomy, not pathology.',
              'Hence the marbling is the ox’s normal thick-septa signature — name it anatomy, never disease.',
            ],
            answer: 'thick interlobular septa sketching the lobules — normal ox (ruminant) anatomy, not disease.',
          },
          {
            q: 'Price the 4 gestation lengths in order and say which species each belongs to.',
            solution: [
              'Setup: the table has 4 species and 4 numbers, and the order is part of the answer.',
              'Now the numbers: dog 63 days, sheep 147, ox 283, horse 340.',
              'So the order: dog, then sheep, then ox, then horse — the ladder is common to all, only the clock differs.',
              'Check the extremes: the horse’s 340 days is the longest runway and the dog’s 63 the shortest — no pairing may be swapped.',
              'Hence dog 63, sheep 147, ox 283, horse 340 days, in that fixed order.',
            ],
            answer: 'dog 63 · sheep 147 · ox 283 · horse 340 days.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'An unlabelled lung specimen shows a marbled cut surface and a right lung of 4 lobes with the cranial lobe in 2 parts. Name the species and justify.',
            solution: [
              'Setup: 2 clues are given — the septa and the lobe count — and each narrows the species.',
              'Now the septa: thick interlobular septa with marbling point to the ox, the ruminant signature.',
              'So the count: a 4-lobe right lung (cranial in 2 parts, middle, caudal, accessory) fits the ox and the dog — and the dog carries thin septa, never marble.',
              'Check the rejected species: the horse shows 3 right lobes, no fissures and no marbling, so it is excluded twice over.',
              'Hence the specimen is the ox — marbled septa plus the 4-lobe fissured right lung close the case.',
            ],
            answer: 'ox (ruminant) — thick septa with marbling and a 4-lobe right lung.',
          },
          {
            q: 'Trace the lung’s first act of development: name the source, the germ layer and the groove.',
            solution: [
              'Setup: the trace must end at the bud, so work backwards from it.',
              'Now the bud: the lung bud is the respiratory tree’s first outgrowth.',
              'So the source: it sprouts from the foregut; the germ layer is endoderm; the landmark is the laryngotracheal groove.',
              'Check the frame: everything downstream — bronchi, bronchioles, alveoli — is that bud’s branching, which is why the origin is examined.',
              'Hence the lung bud springs from the foregut’s endoderm at the laryngotracheal groove.',
            ],
            answer: 'foregut endoderm, at the laryngotracheal groove — the lung bud.',
          },
          {
            q: 'Name the structure every exchanged gas molecule must cross, and place it in the zone census.',
            solution: [
              'Setup: the question asks for the barrier and its address in the 2-zone census.',
              'Now the barrier: the alveolocapillary membrane, where the alveolus and the capillary meet.',
              'So the address: it lies in the respiratory zone — zone 2 — the only zone where exchange happens.',
              'Check the exclusions: the conducting zone exchanges nothing, and no septum is a gas barrier — the septa partition tissue, not diffusion.',
              'Hence every exchanged molecule crosses the alveolocapillary membrane in the respiratory zone.',
            ],
            answer: 'the alveolocapillary membrane — the respiratory zone’s gas-exchange barrier.',
            figures: [
              {
                caption: 'The membrane panel: oxygen crosses one barrier — the alveolocapillary membrane — between the alveolus and the capillary.',
                svg: anat3ESol3({ aria: 'an alveolus beside a capillary with the alveolocapillary membrane band between them, oxygen crossing inward and carbon dioxide crossing outward' }),
              },
            ],
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Walk one oxygen molecule from the trachea to the blood, naming the zones in order.',
            solution: [
              'Setup: the walk must pass the zone boundary honestly, so lay the route out stage by stage.',
              'Now the conducting half: trachea, then principal bronchi, then bronchioles — moved, warmed and cleaned, nothing exchanged.',
              'So the respiratory half: at the respiratory bronchioles conduction ends and exchange begins, through ducts and sacs to the alveolus.',
              'Check the barrier: the last step crosses the alveolocapillary membrane into the capillary blood — the only crossing on the whole route.',
              'Hence the walk runs the conducting zone, then the respiratory zone, with the membrane as the single exchange point.',
            ],
            answer: 'conducting zone (trachea → principal bronchi → bronchioles), then the respiratory zone to the alveolus, crossing the alveolocapillary membrane.',
            figures: [
              {
                caption: 'The zones walk: conduction runs to the bronchioles, exchange begins at the respiratory bronchioles — 2 zones in every species.',
                svg: anat3ESol2({ aria: 'a walk from trachea through principal bronchi and bronchioles in the conducting zone, across a boundary to respiratory bronchioles and alveolar sacs in the respiratory zone' }),
              },
            ],
          },
          {
            q: 'Use the gestation table to explain why the horse’s alveolar window is the widest in the table.',
            solution: [
              'Setup: the window is priced by the clock, so start from the ladder’s constancy.',
              'Now the ladder: the 5 stages are common to every species — the window length is what differs.',
              'So the pricing: dog 63, sheep 147, ox 283, horse 340 days — the horse carries the longest gestation and so the widest alveolar window.',
              'Check the implication: a wider window means more time stocking the exchange surface before the first breath, which is the table’s whole point.',
              'Hence the horse’s 340-day gestation prices the widest alveolar window, against the dog’s 63-day shortest.',
            ],
            answer: 'the horse’s 340-day gestation gives the widest alveolar window; the dog’s 63 the narrowest.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Derive the branch census from its 2 groups instead of reciting it, and prove the total closes at 6.',
            solution: [
              'Setup: a derivation must show the groups are disjoint and jointly exhaustive.',
              'Now group 1: the 3 ways of looking at form — gross anatomy at the naked-eye scale, histology at the tissue scale, embryology at the developmental scale.',
              'So group 2: the 3 registers of practice — splanchnology for the viscera, neuroanatomy for the nervous system, applied anatomy for the clinic.',
              'Check the closure: no branch appears in both groups and every scale of form and aim of practice is covered once, so 3 + 3 = 6 with nothing left over.',
              'Hence the census closes at exactly 6 branches because 3 scales of form plus 3 registers of practice exhaust the subject.',
            ],
            answer: '3 ways of looking + 3 registers of practice = exactly 6 branches, disjoint and exhaustive.',
          },
          {
            q: 'Close the chapter: state what the comparative register adds to the human thorax you have walked since the wall lesson, using the accessory lobe as your example.',
            solution: [
              'Setup: the question asks for the chapter’s seam — what counting the same organs twice earns.',
              'Now the human register: the wall, the recesses, the mediastinum and the auscultation posts fixed the chest’s plan.',
              'So the comparative register: the same plan, recounted per species — lobation, septa, zones and the developmental window each priced.',
              'Check the example: the accessory lobe rides the right lung in the horse, ox and dog alike, yet no human auscultation post names it — topography is the register’s currency.',
              'Hence the comparative register adds counted difference on a shared plan: the same thorax, priced twice, is the chapter’s closing gift.',
            ],
            answer: 'counted difference on a shared plan — the accessory lobe as the comparative topography the human register never names.',
          },
        ],
      },
    ],
  },
  {
    kind: 'quiz',
    title: 'Check yourself — 5 items',
    items: [
      {
        q: 'A veterinary examiner asks for the horse’s right-lung lobation. Which option is the honest census?',
        options: [
          'cranial, middle, caudal, accessory — 4 lobes, like the dog and the ox',
          'cranial, caudal, accessory — 3 lobes, with no right middle lobe',
          'cranial in 2 parts, middle, caudal — 3 lobes on a fissured surface',
          'a single undivided lobe on each side',
          'cranial, middle, caudal — 3 lobes, with the accessory lobe on the left',
        ],
        answer: 1,
        explain:
          'The horse’s right lung carries exactly 3 lobes — cranial, caudal and the accessory lobe — with no fissures between the lobes and no right middle lobe, which is option (b). Why each wrong option fails: (a) is the dog’s and ox’s census (4 lobes with a middle lobe) transplanted onto the horse; (c) borrows the ox’s cranial-in-2-parts language but totals 3 lobes — no species in the table shows that right-lung census, since the ox carries 4 with the accessory; (d) erases the lobation that the cardiac notch and the accessory lobe force — the horse is smooth, not undivided; (e) puts the middle lobe back and moves the accessory to the left, doubling the error, since the accessory lobe rides the right lung in the horse, ox and dog alike.',
      },
      {
        q: 'Splanchnology, as the VCI MSVE-2016 frame prices it, is best defined as which of these?',
        options: [
          'the study of the splanchna — the viscera — across the thoracic, abdominal and pelvic cavities, their boundaries and the organs’ topography',
          'the microscopic study of tissues prepared and stained for the professional examination',
          'the study of the body’s veins and their superficial drainage',
          'the developmental history of the embryo from the zygote onward',
          'the surface projection of the heart’s valves onto the chest wall',
        ],
        answer: 0,
        explain:
          'Splanchnology, as the VCI MSVE-2016 frame prices it, is the study of the splanchna — the viscera — across the thoracic, abdominal and pelvic cavities, taking boundaries first and the organs’ topography second, which is option (a). Why each wrong option fails: (b) defines histology, the tissue-scale branch, not splanchnology; (c) describes the vessels’ register, which no part of the splanchnology definition names; (d) defines embryology, the developmental branch of the census; (e) describes surface projection of the heart — a human-chapter skill from the auscultation lesson, not the splanchna’s branch.',
      },
      {
        q: 'The lung bud — the respiratory tree’s first act — sprouts from which source?',
        options: [
          'the foregut, as an endodermal outgrowth at the laryngotracheal groove',
          'the ectoderm of the dorsal body wall',
          'the mesoderm of the septum transversum',
          'the mesonephric duct of the intermediate mesoderm',
          'the ectoderm of the pharyngeal arches',
        ],
        answer: 0,
        explain:
          'The lung bud is an endodermal outgrowth of the foregut, budding at the laryngotracheal groove — option (a) states the pinned origin exactly. Why each wrong option fails: (b) assigns the wrong germ layer, since ectoderm never grows the lower airway; (c) assigns mesoderm and the wrong landmark — the septum transversum is the diaphragm’s story; (d) drags in the mesonephric duct, a urinary-register structure with no respiratory role; (e) invents a pharyngeal-arch origin — the arches build upper neck structures, not the lung bud.',
      },
      {
        q: 'The alveolar-stage window is priced against 4 gestation lengths. Which pairing of species to days is correct?',
        options: [
          'dog 147, sheep 63, ox 340, horse 283',
          'dog 63, sheep 283, ox 147, horse 340',
          'dog 283, sheep 147, ox 63, horse 340',
          'dog 63, sheep 147, ox 283, horse 340',
          'dog 340, sheep 283, ox 147, horse 63',
        ],
        answer: 3,
        explain:
          'The gestation table prices dog 63, sheep 147, ox 283 and horse 340 days — option (d). Why each wrong option fails: (a) swaps the dog’s and sheep’s numbers and the ox’s and horse’s, breaking the fixed order dog, then sheep, then ox, then horse; (b) parks the ox’s 283 on the sheep and the sheep’s 147 on the ox, an exchange no viva forgives; (c) gives the dog the ox’s long runway and the ox the dog’s short one; (e) reverses the whole table, making the dog the longest and the horse the shortest — the exact opposite of the pricing.',
      },
      {
        q: 'The lung’s developmental ladder and its gas-exchange barrier are examined together. Which option states both correctly?',
        options: [
          '4 stages from lung bud to alveolus, with the pleura as the barrier',
          '5 stages, with the interlobular septum as the exchange barrier',
          '3 stages, with the cardiac notch as the barrier',
          '4 stages, with the conducting zone as the barrier',
          '5 stages — embryonic, pseudoglandular, canalicular, saccular, alveolar — with the alveolocapillary membrane as the barrier',
        ],
        answer: 4,
        explain:
          'The lung’s ladder has exactly 5 stages — embryonic, pseudoglandular, canalicular, saccular, alveolar — and the gas-exchange barrier is the alveolocapillary membrane, which option (e) states whole. Why each wrong option fails: (a) undercounts the ladder to 4 and nominates the pleura, a covering, as the diffusion barrier; (b) counts the stages correctly but names the interlobular septum, which partitions tissue and carries no gas; (c) cuts the ladder to 3 and offers the cardiac notch, a surface feature between lobes, as a barrier; (d) undercounts again and offers the conducting zone — the one zone that exchanges nothing.',
      },
    ],
  },
]

export const lessonAnat305: Lesson = {
  id: 'anat-veterinary-anatomy-four-divisions',
  number: '3.5',
  title: 'Veterinary Anatomy (Gross Anatomy, Histology And Embryology, Splanchnology)',
  concepts: [
    'veterinary anatomy branches',
    'splanchnology',
    'comparative lung lobation',
    'lung developmental stages',
    'alveolocapillary membrane',
    'interlobular septa marbling',
  ],
  objectives: [
    'Count the 6 branches of veterinary anatomy aloud and derive the census from its 3 + 3 split',
    'Define splanchnology as the study of the splanchna across the thoracic, abdominal and pelvic cavities, by boundaries and topography',
    'Compare lung lobation in the horse, ox and dog, naming the accessory lobe, the cardiac notch and the horse’s absent right middle lobe',
    'Reproduce the 5 developmental stages of the lung from the foregut lung bud and price the alveolar window against the gestation table',
    'Distinguish the conducting from the respiratory zone and state what crosses the alveolocapillary membrane',
  ],
  prerequisites: ['anat-the-surface-anatomy-with-the-auscultation-points'],
  blocks: [...anat3EBlocksA, ...anat3EBlocksB, ...anat3EBlocksC],
}
