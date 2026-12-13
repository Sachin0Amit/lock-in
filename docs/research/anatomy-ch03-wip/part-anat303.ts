import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 3.3 · The Mediastinal Map Held — seat C (anat303)
   Vivid palette + svg helpers, all prefixed anat3C (collision-safe).
   ================================================================ */

const anat3CPAL = {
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

const anat3CFONT = 'system-ui, sans-serif'

function anat3CSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat3CFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat3CPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat3CTxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat3CPAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat3CLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat3CDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat3CArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat3CBadge(cx: number, cy: number, s: string): string {
  return (
    `<circle cx="${cx}" cy="${cy}" r="12" fill="${anat3CPAL.tintB}" stroke="${anat3CPAL.conn}" stroke-width="1.6"/>` +
    anat3CTxt(cx, cy + 4.2, s, { size: 12, fill: anat3CPAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat3CBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat3CFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 430
  const p: string[] = []
  p.push(anat3CTxt(360, 26, 'the mediastinal map · 1 superior room over 3 inferior rooms', { size: 15, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  // the thoracic frame with the two pleural sacs at the sides
  p.push(anat3CBox(100, 48, 520, 320, anat3CPAL.white, anat3CPAL.structure, 2))
  p.push(anat3CBox(116, 64, 130, 288, anat3CPAL.tintA, anat3CPAL.conn, 1.6))
  p.push(anat3CTxt(181, 200, 'right', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(181, 216, 'pleural sac', { size: 11.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CBox(474, 64, 130, 288, anat3CPAL.tintA, anat3CPAL.conn, 1.6))
  p.push(anat3CTxt(539, 200, 'left', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(539, 216, 'pleural sac', { size: 11.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  // the mediastinum column between the sacs
  p.push(anat3CBox(252, 64, 216, 108, anat3CPAL.tintB, anat3CPAL.structure, 2))
  p.push(anat3CBadge(270, 88, '1'))
  p.push(anat3CTxt(360, 96, 'SUPERIOR', { size: 13, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CTxt(360, 118, '8 named structures', { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 136, 'the arch · the veins · the tubes', { size: 10.5, anchor: 'middle', fill: anat3CPAL.mid }))
  // the divider
  p.push(anat3CLine(252, 190, 468, 190, anat3CPAL.warn, 2.4, '7 4'))
  p.push(anat3CTxt(360, 182, 'the transverse thoracic plane', { size: 11, anchor: 'middle', bold: true, fill: anat3CPAL.warn }))
  p.push(anat3CTxt(360, 206, 'sternal angle → T4/T5 disc', { size: 10.5, anchor: 'middle', fill: anat3CPAL.warn }))
  // the inferior trio
  p.push(anat3CBox(252, 220, 68, 132, anat3CPAL.white, anat3CPAL.structure, 2))
  p.push(anat3CBadge(286, 238, '2'))
  p.push(anat3CTxt(286, 274, 'ANTERIOR', { size: 11, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CTxt(286, 294, 'thymus', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(286, 310, 'remnant + fat', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CBox(326, 220, 68, 132, anat3CPAL.tintA, anat3CPAL.structure, 2))
  p.push(anat3CBadge(360, 238, '3'))
  p.push(anat3CTxt(360, 274, 'MIDDLE', { size: 11, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CTxt(360, 294, 'heart +', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 310, 'pericardium', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CBox(400, 220, 68, 132, anat3CPAL.white, anat3CPAL.structure, 2))
  p.push(anat3CBadge(434, 238, '4'))
  p.push(anat3CTxt(434, 274, 'POSTERIOR', { size: 11, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CTxt(434, 294, '5 named', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(434, 310, 'structures', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 396, 'the mediastinum is what the two sacs leave between', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 414, 'count the rooms aloud: 1 + 3 = 4', { size: 12, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  return anat3CSvg(W, H, aria, p.join(''))
}

function anat3CFig2({ aria }: { aria: string }): string {
  const W = 720
  const H = 430
  const p: string[] = []
  p.push(anat3CTxt(360, 26, 'the superior census · 8 named structures', { size: 15, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  // left column of census chips
  const leftChips = [
    { y: 64, n: '1', l1: 'thymus', l2: '(largest at birth)' },
    { y: 126, n: '2', l1: 'the arch +', l2: 'its 3 branches' },
    { y: 188, n: '3', l1: 'SVC + the 2', l2: 'brachiocephalic veins' },
    { y: 250, n: '4', l1: 'the trachea', l2: '(bifurcates at T4/T5)' },
  ]
  for (const c of leftChips) {
    p.push(anat3CBox(18, c.y, 180, 54, anat3CPAL.white, anat3CPAL.structure, 2))
    p.push(anat3CBadge(38, c.y + 27, c.n))
    p.push(anat3CTxt(58, c.y + 22, c.l1, { size: 10.5, fill: anat3CPAL.ink }))
    p.push(anat3CTxt(58, c.y + 40, c.l2, { size: 10.5, fill: anat3CPAL.tealInk }))
  }
  // right column of census chips
  const rightChips = [
    { y: 64, n: '5', l1: 'the oesophagus', l2: '(4 constrictions)' },
    { y: 126, n: '6', l1: 'the thoracic duct', l2: '(crosses left at T5)' },
    { y: 188, n: '7', l1: 'the vagus + the left', l2: 'recurrent laryngeal' },
    { y: 250, n: '8', l1: 'the phrenic nerves', l2: '(both sides)' },
  ]
  for (const c of rightChips) {
    p.push(anat3CBox(522, c.y, 180, 54, anat3CPAL.white, anat3CPAL.structure, 2))
    p.push(anat3CBadge(542, c.y + 27, c.n))
    p.push(anat3CTxt(562, c.y + 22, c.l1, { size: 10.5, fill: anat3CPAL.ink }))
    p.push(anat3CTxt(562, c.y + 40, c.l2, { size: 10.5, fill: anat3CPAL.tealInk }))
  }
  // the arch in the middle with its 3 branch chips
  const branches = [
    { x: 208, l1: 'brachiocephalic', l2: 'trunk' },
    { x: 312, l1: 'left common', l2: 'carotid' },
    { x: 416, l1: 'left', l2: 'subclavian' },
  ]
  for (const b of branches) {
    p.push(anat3CBox(b.x, 64, 96, 34, anat3CPAL.tintB, anat3CPAL.conn, 1.6))
    p.push(anat3CTxt(b.x + 48, 80, b.l1, { size: 10, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
    p.push(anat3CTxt(b.x + 48, 93, b.l2, { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  }
  p.push(anat3CArrow(300, 138, 266, 104, anat3CPAL.conn, 1.8))
  p.push(anat3CArrow(360, 138, 360, 104, anat3CPAL.conn, 1.8))
  p.push(anat3CArrow(420, 138, 454, 104, anat3CPAL.conn, 1.8))
  // the arch itself
  p.push(anat3CLine(280, 264, 280, 180, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(280, 180, 312, 140, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(312, 140, 408, 140, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(408, 140, 440, 180, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(440, 180, 440, 264, anat3CPAL.structure, 2.4))
  p.push(anat3CTxt(360, 162, 'the arch', { size: 12, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(452, 244, 'SVC', { size: 11, anchor: 'start', bold: true, fill: anat3CPAL.structure }))
  p.push(anat3CTxt(360, 296, 'the SVC + the 2 brachiocephalic veins', { size: 11, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 340, 'count them aloud: 8 chips, with 3 branches and 2 veins nested inside chips 2 and 3', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 358, 'the vagus and the left recurrent laryngeal travel together · the phrenics descend either side', { size: 11, anchor: 'middle', fill: anat3CPAL.mid }))
  return anat3CSvg(W, H, aria, p.join(''))
}

function anat3CFig3({ aria }: { aria: string }): string {
  const W = 720
  const H = 416
  const p: string[] = []
  p.push(anat3CTxt(360, 26, 'the two hooks of honesty · where each recurrent laryngeal turns', { size: 15, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  // LEFT panel: the left recurrent loops under the arch
  p.push(anat3CBox(20, 50, 340, 320, anat3CPAL.white, anat3CPAL.teal, 2))
  p.push(anat3CTxt(190, 74, 'the left hook', { size: 12.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CLine(110, 220, 110, 160, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(110, 160, 140, 120, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(140, 120, 240, 120, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(240, 120, 270, 160, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(270, 160, 270, 250, anat3CPAL.structure, 2.4))
  p.push(anat3CTxt(190, 244, 'the aortic arch', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CDot(240, 175, 4, anat3CPAL.accent))
  p.push(anat3CLine(240, 175, 240, 300, anat3CPAL.conn, 1.6, '4 3'))
  p.push(anat3CTxt(240, 316, 'ligamentum arteriosum', { size: 10.5, anchor: 'middle', fill: anat3CPAL.accent }))
  p.push(anat3CLine(170, 336, 170, 196, anat3CPAL.accent, 2.2))
  p.push(anat3CLine(170, 196, 188, 178, anat3CPAL.accent, 2.2))
  p.push(anat3CLine(188, 178, 170, 160, anat3CPAL.accent, 2.2))
  p.push(anat3CLine(170, 160, 170, 104, anat3CPAL.accent, 2.2, '5 4'))
  p.push(anat3CTxt(170, 94, 'ascends to the neck', { size: 10.5, anchor: 'middle', fill: anat3CPAL.accent, bold: true }))
  p.push(anat3CTxt(170, 350, 'left recurrent laryngeal', { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.accent }))
  // RIGHT panel: the right recurrent hooks under the subclavian
  p.push(anat3CBox(380, 50, 320, 320, anat3CPAL.white, anat3CPAL.accent, 2))
  p.push(anat3CTxt(540, 74, 'the right hook', { size: 12.5, anchor: 'middle', bold: true, fill: anat3CPAL.accent }))
  p.push(anat3CLine(410, 180, 660, 180, anat3CPAL.structure, 2.4))
  p.push(anat3CTxt(523, 166, 'the right subclavian artery', { size: 11.5, anchor: 'end', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CLine(535, 336, 535, 204, anat3CPAL.accent, 2.2))
  p.push(anat3CLine(535, 204, 553, 186, anat3CPAL.accent, 2.2))
  p.push(anat3CLine(553, 186, 535, 168, anat3CPAL.accent, 2.2))
  p.push(anat3CLine(535, 168, 535, 112, anat3CPAL.accent, 2.2, '5 4'))
  p.push(anat3CTxt(535, 100, 'ascends to the neck', { size: 10.5, anchor: 'middle', fill: anat3CPAL.accent, bold: true }))
  p.push(anat3CTxt(535, 350, 'right recurrent laryngeal', { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.accent }))
  p.push(anat3CTxt(360, 390, 'the left loops under the arch beside the ligamentum arteriosum', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 406, 'the right hooks under the right subclavian · both then ascend to the larynx', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  return anat3CSvg(W, H, aria, p.join(''))
}

function anat3CFig4({ aria }: { aria: string }): string {
  const W = 720
  const H = 412
  const p: string[] = []
  p.push(anat3CTxt(360, 26, 'the posterior corridor · 5 named structures, front to back', { size: 15, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  const channels = [
    { x: 30, head: 'oesophagus', lines: [['the swallowed road'], ['(fronts the corridor)']] },
    { x: 162, head: 'thoracic duct', lines: [['climbs between the', 'azygos and the', 'oesophagus'], ['crosses to the left', 'at T5']] },
    { x: 294, head: 'the azygos trio', lines: [['azygos', 'hemiazygos', 'accessory', 'hemiazygos'], ['3 veins']] },
    { x: 426, head: 'descending aorta', lines: [['gives the 9 pairs,', 'spaces 3 to 11'], ['the corridor’s engine']] },
    { x: 558, head: 'sympathetic chains', lines: [['the most', 'posterior line'], ['against the ribs']] },
  ]
  for (const c of channels) {
    const cx = c.x + 59
    p.push(anat3CBox(c.x, 70, 118, 250, anat3CPAL.white, anat3CPAL.structure, 2))
    p.push(anat3CTxt(cx, 100, c.head, { size: 11, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
    let y = 128
    for (const group of c.lines) {
      for (const ln of group) {
        p.push(anat3CTxt(cx, y, ln, { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
        y += 16
      }
      y += 10
    }
  }
  p.push(anat3CLine(30, 346, 676, 346, anat3CPAL.conn, 2, '6 5'))
  p.push(anat3CTxt(36, 364, 'front (the oesophagus side)', { size: 10.5, anchor: 'start', fill: anat3CPAL.conn, bold: true }))
  p.push(anat3CTxt(670, 364, 'back (the chains side)', { size: 10.5, anchor: 'end', fill: anat3CPAL.conn, bold: true }))
  p.push(anat3CTxt(360, 386, 'the duct climbs between the azygos and the oesophagus, crossing to the left at T5', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(360, 402, 'the trio collects the corridor’s venous blood behind the aorta', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  return anat3CSvg(W, H, aria, p.join(''))
}

function anat3CFig5({ aria }: { aria: string }): string {
  const W = 720
  const H = 420
  const p: string[] = []
  p.push(anat3CTxt(360, 26, 'the plumbing at T4 · the 9 pairs and the azygos arch', { size: 15, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  // costocervical trunk feeding spaces 1 and 2
  p.push(anat3CBox(30, 96, 130, 28, anat3CPAL.tintA, anat3CPAL.conn, 1.6))
  p.push(anat3CTxt(95, 114, 'costocervical trunk', { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CLine(160, 104, 230, 104, anat3CPAL.structure, 1.8))
  p.push(anat3CLine(160, 118, 230, 118, anat3CPAL.structure, 1.8))
  p.push(anat3CDot(234, 104, 3.5, anat3CPAL.white, anat3CPAL.structure))
  p.push(anat3CDot(234, 118, 3.5, anat3CPAL.white, anat3CPAL.structure))
  p.push(anat3CTxt(244, 110, 'spaces 1 and 2', { size: 10.5, anchor: 'start', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(95, 140, 'the 2 pairs', { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  // the descending aorta and its 9 pairs
  p.push(anat3CLine(230, 150, 230, 340, anat3CPAL.structure, 2.6))
  for (let i = 0; i < 9; i++) {
    const y = 160 + i * 20
    p.push(anat3CLine(230, y, 300, y, anat3CPAL.structure, 1.8))
    p.push(anat3CDot(304, y, 3.5, anat3CPAL.white, anat3CPAL.structure))
  }
  p.push(anat3CTxt(230, 358, 'the descending aorta', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(330, 244, 'the 9 pairs · spaces 3 to 11', { size: 11.5, anchor: 'start', fill: anat3CPAL.tealInk }))
  // the azygos arch into the SVC
  p.push(anat3CLine(560, 290, 560, 150, anat3CPAL.teal, 2.4))
  p.push(anat3CLine(560, 150, 560, 120, anat3CPAL.teal, 2.4))
  p.push(anat3CLine(560, 120, 590, 100, anat3CPAL.teal, 2.4))
  p.push(anat3CLine(590, 100, 630, 100, anat3CPAL.teal, 2.4))
  p.push(anat3CLine(630, 100, 655, 125, anat3CPAL.teal, 2.4))
  p.push(anat3CLine(655, 125, 655, 140, anat3CPAL.teal, 2.4))
  p.push(anat3CBox(620, 140, 80, 44, anat3CPAL.tintB, anat3CPAL.structure, 2))
  p.push(anat3CTxt(660, 162, 'SVC', { size: 12.5, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CTxt(660, 176, 'the great vein', { size: 10, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(595, 88, 'the azygos arch', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CLine(470, 270, 610, 270, anat3CPAL.accent, 2.2, '5 4'))
  p.push(anat3CTxt(556, 262, 'the right main bronchus', { size: 10.5, anchor: 'end', bold: true, fill: anat3CPAL.accent }))
  p.push(anat3CTxt(595, 330, 'the azygos trio collects', { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(595, 346, 'the wall, the arch pays', { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(595, 362, 'into the SVC at T4', { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.accent }))
  p.push(anat3CTxt(360, 398, '9 + 2 = 11 · every intercostal space keeps its posterior artery', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  return anat3CSvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat3CSol1({ aria }: { aria: string }): string {
  const W = 620
  const H = 390
  const p: string[] = []
  p.push(anat3CTxt(310, 26, 'the aspiration law · the two main bronchi compared', { size: 13, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  // trachea + carina
  p.push(anat3CLine(245, 60, 245, 150, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(275, 60, 275, 150, anat3CPAL.structure, 2.4))
  p.push(anat3CTxt(260, 52, 'the trachea', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  p.push(anat3CDot(260, 152, 5, anat3CPAL.warn))
  p.push(anat3CTxt(238, 138, 'the carina · T4/T5', { size: 11, anchor: 'end', bold: true, fill: anat3CPAL.warn }))
  // right main bronchus: steeper, wider
  p.push(anat3CLine(243, 158, 140, 270, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(272, 160, 170, 282, anat3CPAL.structure, 2.4))
  // left main bronchus: shallower, longer
  p.push(anat3CLine(277, 158, 430, 262, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(277, 166, 450, 278, anat3CPAL.structure, 2.4))
  // the inhaled path down the right tube
  p.push(anat3CArrow(252, 166, 170, 250, anat3CPAL.warn, 2.2))
  p.push(anat3CTxt(150, 190, 'the inhaled path', { size: 11, anchor: 'end', bold: true, fill: anat3CPAL.warn }))
  p.push(anat3CTxt(155, 294, 'the right main bronchus', { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CTxt(445, 294, 'the left main bronchus', { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  const rightChips = ['wider', 'shorter', 'more vertical']
  for (let i = 0; i < rightChips.length; i++) {
    p.push(anat3CBox(30, 300 + i * 26, 130, 22, anat3CPAL.tintB, anat3CPAL.conn, 1.6))
    p.push(anat3CTxt(95, 315 + i * 26, rightChips[i], { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  }
  const leftChips = ['narrower', 'longer', 'more oblique']
  for (let i = 0; i < leftChips.length; i++) {
    p.push(anat3CBox(460, 300 + i * 26, 130, 22, anat3CPAL.white, anat3CPAL.conn, 1.6))
    p.push(anat3CTxt(525, 315 + i * 26, leftChips[i], { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  }
  p.push(anat3CTxt(310, 378, 'wider, shorter, more vertical: the right main bronchus takes what falls', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  return anat3CSvg(W, H, aria, p.join(''))
}

function anat3CSol2({ aria }: { aria: string }): string {
  const W = 620
  const H = 380
  const p: string[] = []
  p.push(anat3CTxt(310, 26, 'the oesophagus’s 4 constrictions, level by level', { size: 13, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  p.push(anat3CLine(250, 60, 250, 330, anat3CPAL.structure, 2.4))
  p.push(anat3CLine(285, 60, 285, 330, anat3CPAL.structure, 2.4))
  p.push(anat3CTxt(267, 50, 'the oesophagus descends', { size: 11, anchor: 'middle', bold: true, fill: anat3CPAL.tealInk }))
  const pinches = [
    { y: 100, ord: 'first', label: 'C6 · cricopharyngeus' },
    { y: 180, ord: 'second', label: 'T4 · the aortic arch' },
    { y: 240, ord: 'third', label: 'T6 · the left main bronchus' },
    { y: 320, ord: 'fourth', label: 'T10 · the diaphragmatic hiatus' },
  ]
  for (const c of pinches) {
    p.push(anat3CLine(250, c.y, 285, c.y, anat3CPAL.warn, 2.4))
    p.push(anat3CDot(267, c.y, 4, anat3CPAL.warn))
    p.push(anat3CTxt(238, c.y + 4, c.ord, { size: 11, anchor: 'end', fill: anat3CPAL.tealInk }))
    p.push(anat3CLine(285, c.y, 340, c.y, anat3CPAL.conn, 1.6, '4 3'))
    p.push(anat3CTxt(348, c.y + 4, c.label, { size: 11.5, anchor: 'start', bold: true, fill: anat3CPAL.ink }))
  }
  p.push(anat3CTxt(310, 356, 'swallowed things snag where the corridor narrows · name the level, name the cause', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(310, 372, 'the middle pair, T4 and T6, sit inside the convergence window', { size: 11, anchor: 'middle', fill: anat3CPAL.mid }))
  return anat3CSvg(W, H, aria, p.join(''))
}

function anat3CSol3({ aria }: { aria: string }): string {
  const W = 680
  const H = 340
  const p: string[] = []
  p.push(anat3CTxt(340, 26, 'the T4/T5 convergence ladder · five facts, one level', { size: 13, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
  const posts = [
    { x: 110, chip: 'sternal angle', c1: 'the palpable pin', c2: 'in front' },
    { x: 220, chip: 'the aortic arch', c1: 'the arch', c2: 'overhead' },
    { x: 330, chip: 'the carina', c1: 'the windpipe', c2: 'splits here' },
    { x: 440, chip: 'the azygos arch', c1: 'pays into', c2: 'the SVC' },
    { x: 550, chip: 'the duct crossing', c1: 'the duct to', c2: 'the left (T5)' },
  ]
  p.push(anat3CLine(60, 200, 620, 200, anat3CPAL.warn, 2.6))
  for (const s of posts) {
    p.push(anat3CBox(s.x - 62, 60, 124, 28, anat3CPAL.tintA, anat3CPAL.structure, 1.8))
    p.push(anat3CTxt(s.x, 78, s.chip, { size: 10.5, anchor: 'middle', bold: true, fill: anat3CPAL.ink }))
    p.push(anat3CLine(s.x, 96, s.x, 196, anat3CPAL.conn, 2))
    p.push(anat3CBadge(s.x, 200, String(posts.indexOf(s) + 1)))
    p.push(anat3CTxt(s.x, 250, s.c1, { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
    p.push(anat3CTxt(s.x, 268, s.c2, { size: 10.5, anchor: 'middle', fill: anat3CPAL.tealInk }))
  }
  p.push(anat3CTxt(340, 222, 'the transverse thoracic plane', { size: 11.5, anchor: 'middle', bold: true, fill: anat3CPAL.warn }))
  p.push(anat3CTxt(340, 306, 'at one level the map answers five questions at once', { size: 12, anchor: 'middle', fill: anat3CPAL.tealInk }))
  p.push(anat3CTxt(340, 324, 'the exam keeps testing the ladder · hold it as one fact', { size: 11, anchor: 'middle', fill: anat3CPAL.mid }))
  return anat3CSvg(W, H, aria, p.join(''))
}

export const lessonAnat303: Lesson = {
  id: 'anat-the-mediastinal-map-held',
  number: '3.3',
  title: 'The Mediastinal Map Held',
  concepts: [
    'mediastinum',
    'transverse thoracic plane',
    'superior mediastinum',
    'left recurrent laryngeal nerve',
    'carina',
    'oesophageal constrictions',
  ],
  objectives: [
    'Hold the mediastinum as the central compartment between the two pleural sacs and name its 4 compartments against the transverse thoracic plane.',
    'Count the superior census of 8 named structures aloud, with the arch and its 3 branches and the SVC and the 2 brachiocephalic veins nested inside.',
    'Price the recurrent laryngeal hooks: the left loops under the arch beside the ligamentum arteriosum, the right hooks under the right subclavian.',
    'Use the carina at T4/T5 and the aspiration law (wider, shorter, more vertical) to predict where inhaled material settles.',
    'Avoid the classic traps: the middle-room bloat, the mirrored recurrent hook, and the miscounted oesophageal constrictions.',
  ],
  prerequisites: ['anat-the-pleural-recess-and-its-consequences'],
  blocks: [
    { kind: 'heading', text: 'What the two sacs leave between' },
    {
      kind: 'para',
      text:
        'Lesson 3.2 left you standing on the surface, reading the pleural lines and the recesses they draw. This lesson walks inward, into the ground the two pleural sacs never claim. When each lung invaginates its sac, the two sacs press toward each other until their margins nearly meet in front of and behind the heart — and what their apposition leaves behind is a central slab of tissue that belongs to neither sac. That slab is the mediastinum: the central compartment of the thorax, lying between the two pleural sacs, from the thoracic inlet above to the diaphragm below. The definition is worth rehearsing as a sentence, because examination stems quote it: the mediastinum is the central compartment between the two pleural sacs, exclusive of the lungs.',
    },
    {
      kind: 'para',
      text:
        'Notice what the definition does and does not claim. It does not call the mediastinum a cavity — it is a compartment, a fully stocked slab of connective tissue packed with organs, vessels, nerves and fat, not an empty room. It does not include the lungs: each lung sits inside its own pleural sac, outside the mediastinum that separates the sacs. And it is bounded honestly on every side — the sternum and the costal cartilages in front, the vertebral column behind, the diaphragm below, the thoracic inlet above. Lesson 3.1 built those walls; lesson 3.2 lined the sacs against them; this lesson shelves the contents between them, by a counted map, because a map you can count is a map you can rebuild under examination pressure.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the mediastinum',
      text:
        'The mediastinum is the central compartment of the thorax, lying between the two pleural sacs and between the sternum in front and the vertebral column behind, from the thoracic inlet to the diaphragm. It contains the heart and pericardium, the great vessels, the trachea and oesophagus, the thoracic duct, the vagus and phrenic nerves, the thymus and the sympathetic chains — everything central, nothing of the lungs.',
    },
    {
      kind: 'para',
      text:
        'The map divides the slab with one plane. The transverse thoracic plane runs from the sternal angle in front backward to the disc between the fourth and fifth thoracic vertebrae — the T4/T5 disc — and it cuts the mediastinum into two storeys. Above the plane lies the superior mediastinum, one continuous room. Below it, the inferior mediastinum is subdivided by the heart and its pericardial sac into a trio: the anterior mediastinum, a thin space in front of the pericardium; the middle mediastinum, which holds the pericardium and the heart it wraps; and the posterior mediastinum, the corridor behind the pericardium down which the oesophagus and the great vessels descend. Count the map aloud once, because the count is the first thing every compartment question tests: 1 superior room + 3 inferior rooms = 4 compartments, divided by 1 plane.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The mediastinal map as a coronal block: the two pleural sacs frame the central compartment, and the transverse thoracic plane (sternal angle → T4/T5 disc) divides it into 1 superior room over the 3-room inferior trio — 4 compartments in all.',
      svg: anat3CFig1({ aria: 'a coronal block of the thorax with the right and left pleural sacs at the sides and the mediastinum between them divided by the transverse thoracic plane into one superior room over three inferior rooms labelled anterior middle and posterior' }),
    },
    {
      kind: 'para',
      text:
        'The divider is not arbitrary, and lesson 3.1 has already introduced its front pin: the sternal angle is the landmark you palpate to count ribs, and it is precisely where the trachea’s final cartilage ring sits above the T4/T5 disc behind. A palpable surface line and a vertebral level agreeing about one plane is what makes the mediastinal map learnable from the outside — an astonishing amount of the map’s traffic changes direction at exactly that level, and the lesson will return to price that claim precisely.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'mediastinum', def: 'The central compartment of the thorax between the two pleural sacs, from the thoracic inlet to the diaphragm — a packed slab of organs, vessels, nerves and fat, exclusive of the lungs.' },
        { term: 'transverse thoracic plane', def: 'The plane from the sternal angle back to the T4/T5 intervertebral disc; it divides the mediastinum into the superior room above and the inferior trio below.' },
        { term: 'superior mediastinum', def: 'The single room above the transverse thoracic plane, holding a counted census of 8 named structures — the busiest address on the map.' },
        { term: 'inferior mediastinum', def: 'The part below the plane, subdivided by the pericardium into the anterior, middle and posterior mediastinum — 3 rooms from 1 storey.' },
        { term: 'pericardium', def: 'The fibroserous sac around the heart; the structure whose presence creates the inferior trio, since anterior and posterior are defined as in front of and behind it.' },
        { term: 'thoracic inlet', def: 'The aperture at the top of the thorax through which the superior mediastinum communicates with the neck — the map’s northern gate.' },
      ],
    },
    { kind: 'heading', text: 'The superior compartment, counted aloud' },
    {
      kind: 'para',
      text:
        'The superior mediastinum earns its reputation as the map’s busiest address not because it is large but because it is a customs hall: every major tube, cable and vessel travelling between the neck and the chest must pass through this one room, and the census of what passes is a counted list of exactly 8 named structures. First, the thymus, largest relative to the body at birth and involuting into fat after puberty. Second, the arch of the aorta with its 3 branches — the brachiocephalic trunk, the left common carotid and the left subclavian — the great arterial junction of the room. Third, the superior vena cava with the 2 brachiocephalic veins that build it. Fourth, the trachea. Fifth, the oesophagus. Sixth, the thoracic duct. Seventh, the vagus nerves with the left recurrent laryngeal, the room’s most examined nerve story. Eighth, the phrenic nerves, descending to carry the diaphragm. Eight named structures — no more, no fewer.',
    },
    {
      kind: 'para',
      text:
        'Two of the 8 entries carry nested counts, and the nesting is where miscounts breed. The arch entry is one named structure that arrives with 3 branches attached; the venous entry is one channel, the SVC, built from the 2 brachiocephalic veins joining behind the sternal angle. So the room’s full inventory is 8 chips deep and 5 sub-structures wide at its two busiest chips — but the census the examiner quotes is 8, and any answer of 6 or 10 has misread a nested count as a separate entry. Figure 2 lays the census out as chips around the arch exactly so that the two nested counts sit visibly inside their single entries; drill from the picture until the 8-chip list runs without hesitation.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The superior census as 8 numbered chips around the arch: the arch carries its 3 branches and the SVC carries the 2 brachiocephalic veins as nested counts inside single named entries.',
      svg: anat3CFig2({ aria: 'eight numbered census chips in two columns around a central aortic arch with three branch chips above it labelled brachiocephalic trunk left common carotid and left subclavian and the SVC at its right limb' }),
    },
    { kind: 'heading', text: 'The arch and its two hooks of honesty' },
    {
      kind: 'para',
      text:
        'Among the 8, one nerve story out-examines all the others, and it is priced by the arch’s own geometry. The vagus nerves descend into the superior mediastinum on both sides, and each gives off a recurrent laryngeal branch — recurrent because it runs down before it runs up, taking the long road to the larynx. But the two sides do not take the same long road, and the difference is a favourite examination target because it rewards anyone who has actually looked at the arch. On the left, the recurrent laryngeal nerve loops under the arch of the aorta, immediately beside the ligamentum arteriosum — the fibrous remnant of the fetal ductus arteriosum — and then ascends between the trachea and the oesophagus to the larynx. On the right, there is no arch to loop under; the nerve hooks under the right subclavian artery instead and ascends in the same groove.',
    },
    {
      kind: 'para',
      text:
        'The two hooks are the map’s honesty test, and Figure 3 draws them side by side precisely because the examiner’s favourite distractor is the mirrored lie — the left nerve said to hook under the right subclavian, or the right said to loop under an arch that does not exist on that side. Fix the asymmetry with the anatomy that causes it: the arch, in development, captured the left nerve’s original straight path when the ductus arteriosum grew between it and the larynx, so the left loop is long; the right side kept a shorter detour under its own subclavian. The surgery register pays this price honestly: any operation near the arch or the ligamentum endangers the left nerve’s loop, and the voice is the first structure to complain.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The two hooks side by side: the left recurrent laryngeal loops under the aortic arch beside the ligamentum arteriosum, while the right hooks under the right subclavian — one long loop, one short hook, both ascending to the larynx.',
      svg: anat3CFig3({ aria: 'two side by side panels showing on the left the aortic arch with the left recurrent laryngeal nerve looping under it beside the ligamentum arteriosum and on the right the right subclavian artery with the right recurrent laryngeal hooking under it' }),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The mirrored-hook trap',
      text:
        'The commonest recurrent-laryngeal error is the mirror swap: attributing the arch loop to the right side or the subclavian hook to the left. The repair is to attach each hook to the structure that causes it — the left nerve loops under the arch beside the ligamentum arteriosum because the arch is there; the right nerve hooks under the right subclavian because no arch exists on that side. Rehearse the pair as one sentence with two halves, never as two independent facts, and the mirror has nothing left to swap.',
    },
    { kind: 'heading', text: 'The inferior trio: anterior, middle, posterior' },
    {
      kind: 'para',
      text:
        'Below the transverse thoracic plane the map opens its inferior storey, and the storey is sorted by one structure: the pericardium. The anterior mediastinum is the thin room in front of the pericardium — mostly the thymus’s remnant and fat, the ghost of the organ the superior census introduced, largest relative at birth and shrinking into fatty tissue after puberty until little but a fatty fingerprint remains. The middle mediastinum is the room that holds the pericardium and the heart it wraps, together with the great vessels’ roots as they pierce the sac. The posterior mediastinum is the corridor behind the pericardium, and it is busy enough to earn its own heading further down. The trio’s sorting rule is worth a sentence of its own: anterior means in front of the pericardium, posterior means behind it, middle means the sac itself. Learn the pericardium as the trio’s datum, exactly as lesson 2.1 taught the axillary artery as the cords’ datum, and the three rooms name themselves.',
    },
    {
      kind: 'para',
      text:
        'The middle room’s census is the shortest on the map and the most commonly bloated by error: it holds the heart and the pericardium, and nothing else belongs in the list. The lungs are outside, in their sacs. The oesophagus is behind, in the posterior corridor. The trachea bifurcates above, at the plane. Examiners exploit the bloat by offering lung or oesophagus as middle-room contents, so rehearse the honest count — heart + pericardium, 2 structures — until the richer-sounding distractors bounce off. The anterior room’s honesty works the same way: thin, fatty, the least glamorous address on the map, with the thymus’s birth-to-puberty story as its only examination content.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One datum, three rooms',
      text:
        'The inferior trio is sorted by the pericardium the way the axillary artery sorted the brachial plexus cords in chapter 2: one fixed, central, single structure offering three stable relations. In front of the pericardium lies the anterior room, the sac and heart lie in the middle room, and behind them lies the posterior corridor. A datum-first reading of any cross-section through the lower thorax reconstructs the trio in seconds — place the pericardium, then let each room fall out by its relation to it.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The four compartments against their divider: position, counted contents and the trap each room invites.',
      head: ['Compartment', 'Position against the divider', 'The counted contents', 'The census'],
      rows: [
        ['superior', 'above the transverse thoracic plane (sternal angle → T4/T5)', 'thymus, the arch + its 3 branches, SVC + the 2 brachiocephalic veins, trachea, oesophagus, thoracic duct, vagus + the left recurrent laryngeal, phrenic nerves', '8 named structures'],
        ['anterior', 'below the plane, in front of the pericardium', 'thymus remnant + fat', 'the thin room'],
        ['middle', 'below the plane, the pericardium itself', 'heart + pericardium', '2 structures'],
        ['posterior', 'below the plane, behind the pericardium', 'oesophagus, descending aorta, the azygos trio, thoracic duct, sympathetic chains', '5 named structures'],
      ],
    },
    { kind: 'heading', text: 'The carina and the aspiration law' },
    {
      kind: 'para',
      text:
        'Return to the plane and watch the trachea behave. The trachea descends through the superior room and ends by bifurcating into the two main bronchi at the T4/T5 level — so its dividing ridge, the carina, sits at the sternal angle posteriorly, directly under the palpable landmark you already use to count ribs. The carina is the fork in the road for every breath and every inhaled particle, and the two roads are not mirror images of each other. The right main bronchus is wider, shorter and more vertical than the left; the left main bronchus is the narrower, longer, more oblique road, angling away to make room for the arch above the heart. The asymmetry is slight on a diagram and decisive in the airway: what falls past the carina follows the road that points most nearly straight down.',
    },
    {
      kind: 'para',
      text:
        'That is the aspiration law, and it is the map’s most clinically loaded sentence: because the right main bronchus is wider, shorter and more vertical, inhaled material — a peanut, a tooth, a bolus of vomitus in an unconscious patient — settles in the right main bronchus more often than in the left. The law is not a statistic to memorise; it is a geometric consequence you can derive every time from three adjectives. Wider admits the particle, shorter gives it less road to resist, and more vertical lets gravity do the steering. The carina itself is richly sensitive, which is why it also coughs: an endoscope or a drop of water touching the ridge triggers reflex closure, the airway’s own burglar alarm at the fork. The drills at the end of the lesson carry a side-by-side panel of the two main bronchi; the worked example at the end of the lesson walks the peanut all the way down.',
    },
    { kind: 'heading', text: 'The azygos trio and the posterior corridor' },
    {
      kind: 'para',
      text:
        'The posterior corridor deserves its heading, because 5 named structures run the length of it behind the pericardium, and their plumbing is the map’s most examined hydraulic story. The oesophagus fronts the corridor, the swallowed road descending in front of the vertebral column. The descending aorta runs behind and to its left, giving off the posterior intercostal arteries as it goes. The azygos trio — azygos, hemiazygos and accessory hemiazygos, 3 veins in all — collects the intercostal spaces’ venous blood. The thoracic duct climbs between the azygos and the oesophagus, threading the gap between the venous collector and the swallowed road. And the sympathetic chains run the most posterior line of all, against the ribs. Five names, front to back, one corridor: Figure 4 draws the cast in order.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The posterior corridor front to back: oesophagus, thoracic duct, the azygos trio, descending aorta and sympathetic chains — 5 named structures, with the duct threading between the azygos and the oesophagus and crossing to the left at T5.',
      svg: anat3CFig4({ aria: 'five vertical channel boxes labelled oesophagus thoracic duct the azygos trio descending aorta and sympathetic chains arranged front to back with the duct noted to cross to the left at T5' }),
    },
    {
      kind: 'para',
      text:
        'The azygos trio has one starred member, and its arch is the corridor’s signature event. The azygos vein climbs the right side of the vertebral column and then arches forward over the right main bronchus — the aspiration road itself — to pour into the superior vena cava at the T4 level. The arch is small, but the level is not: it joins the SVC at exactly the plane this lesson keeps revisiting. The two companions, the hemiazygos and the accessory hemiazygos, drain the left-side spaces and hand their blood across the midline to the azygos, so the trio functions as one collector with 3 names — a census fact, and a favourite viva question.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 · The corridor’s plumbing at T4: the descending aorta gives the 9 pairs to spaces 3 to 11 while spaces 1 and 2 ride the costocervical trunk, and the azygos arches over the right main bronchus into the SVC.',
      svg: anat3CFig5({ aria: 'the descending aorta on the left giving nine pairs of posterior intercostal arteries to spaces 3 to 11 with the costocervical trunk above feeding spaces 1 and 2, and on the right the azygos vein arching over the right main bronchus into the SVC at T4' }),
    },
    {
      kind: 'para',
      text:
        'The arterial side of the same story carries its own counted rule. The descending aorta gives posterior intercostal arteries to spaces 3 to 11 — 9 pairs in all — while the first two spaces take their supply from the costocervical trunk, a branch of the subclavian system, so spaces 1 and 2 ride a different feeder. Count the corridor’s spaces and the arithmetic closes: 9 pairs from the aorta + 2 pairs from the costocervical trunk = 11 spaces supplied, the full intercostal census that lesson 3.1 established. The rule matters clinically because the aorta’s 9 pairs make the posterior corridor a potential bleeding ground in chest trauma, and because the 9 + 2 split explains why a bleeding space 1 and a bleeding space 8 are not the same surgical problem.',
    },
    {
      kind: 'derivation',
      title: 'Why the posterior supply counts as 9 + 2',
      statement:
        'Derive the intercostal arterial census from the two feeders instead of memorising a bare 11, so that any stem naming a space can be answered from the rule.',
      steps: [
        { label: 'The aortic pairs', explanation: 'The descending aorta supplies spaces 3 to 11: count the range 3, 4, 5, 6, 7, 8, 9, 10, 11 — 9 pairs in all, one per space, emerging segment by segment as the aorta descends.' },
        { label: 'The costocervical pairs', explanation: 'Spaces 1 and 2 sit too high for the aortic pairs, so their posterior intercostals ride the costocervical trunk: 2 pairs from the subclavian system.' },
        { label: 'The close', explanation: 'Add the feeders: 9 + 2 = 11 spaces supplied — the full set, with no space doubled and none missed.' },
        { label: 'The check', explanation: 'Read the split against the map: the aortic pairs begin at the plane’s level and run down the posterior corridor; the costocervical pairs come from above, through the superior room’s neighbourhood.' },
      ],
      result: '9 pairs (spaces 3 to 11, from the descending aorta) + 2 pairs (spaces 1 and 2, from the costocervical trunk) = 11 spaces supplied.',
    },
    {
      kind: 'para',
      text:
        'Now collect the debts this lesson has been running at the transverse thoracic plane and pay them in one sentence: at the T4/T5 level, five facts coincide. The sternal angle stands in front as the surface pin. The aortic arch begins and ends there. The trachea bifurcates there, so the carina marks the plane from behind. The azygos arches over the right main bronchus into the SVC there. And just below, at T5, the thoracic duct crosses to the left. Five facts, one level — the convergence ladder — and the reason it is worth its own formula card is exactly the reason the map holds: a level you can palpate from the front organises an entire storey of anatomy behind it.',
    },
    {
      kind: 'formula',
      name: 'The compartment map law',
      latex: '1 superior + 3 inferior (anterior + middle + posterior) = 4 compartments',
      note: 'Divided by the transverse thoracic plane (sternal angle → T4/T5 disc); the inferior trio is sorted by the pericardium.',
    },
    {
      kind: 'formula',
      name: 'The convergence ladder',
      latex: 'sternal angle = aortic arch = carina (T4/T5) = azygos arch into the SVC = duct crossing (T5)',
      note: 'Five facts on one level: the junction box the exam keeps testing, held as a single rung of five rungs.',
    },
    {
      kind: 'formula',
      name: 'The aspiration law',
      latex: 'right main bronchus = wider + shorter + more vertical → the inhaled road',
      note: 'Three adjectives, one consequence: material passing the carina settles in the right main bronchus.',
    },
    { kind: 'heading', text: 'The oesophagus and its 4 constrictions' },
    {
      kind: 'para',
      text:
        'One structure visits nearly every room on the map, and its route explains both its census and its clinical price. The oesophagus enters the thorax behind the trachea in the superior room, descends through the posterior corridor behind the pericardium, and leaves through the diaphragmatic hiatus at T10. On the way down it is crossed and narrowed four times, and the four narrowings are the oesophagus’s counted signature: exactly 4 constrictions, each with a name and a vertebral level. The first is at C6, where the cricopharyngeus muscle pinches the pharyngeal end. The second is at T4, where the aortic arch crosses behind it. The third is at T6, where the left main bronchus crosses it. The fourth is at T10, where it pierces the diaphragm. C6, T4, T6, T10 — four levels, four causes, in the order a swallowed bolus meets them.',
    },
    {
      kind: 'para',
      text:
        'The constrictions matter clinically because a swallowed bolus or a tablet taken dry snags at exactly those points, and the level tells you where to look; and they matter structurally because the levels themselves are a small lesson in the map’s economy — the middle pair, T4 and T6, are the arch and the left main bronchus, the same structures that built the aspiration law and the convergence ladder, now pricing the swallowed road. Table 2 sets the four against their levels and causes; the drill set below carries a level-by-level pinch-point panel to revise from.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The oesophagus’s 4 constrictions: the level, the named cause and the corridor story each one prices.',
      head: ['Constriction', 'Vertebral level', 'Named cause', 'The corridor story'],
      rows: [
        ['first', 'C6', 'cricopharyngeus', 'the pharyngeal pinch at the entrance'],
        ['second', 'T4', 'aortic arch', 'the arch crosses behind the oesophagus at the plane'],
        ['third', 'T6', 'left main bronchus', 'the aspiration road’s partner crosses the swallowed road'],
        ['fourth', 'T10', 'diaphragmatic hiatus', 'the exit through the diaphragm'],
      ],
    },
    { kind: 'heading', text: 'Exam corner: the map as a learnable promise' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 all treat the mediastinal map as counted ground, and the stem shapes are few and honest: definition stems on the between-ness and the 4-compartment model, census stems on the 8 superior structures and the 5 posterior ones, level stems on the carina, the azygos arch, the duct crossing and the oesophageal constrictions, and the recurrent-laryngeal hook in both its true and mirrored forms. Nothing in that register asks for more than this lesson’s map — the honest preparation is drill, not re-reading, and the drill set below grades exactly the stem shapes named here.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson makes no claim about which paper printed which stem — the register named above is a framing, not a citation. What the framing honestly earns is this: the mediastinum is one of the few whole-region topics that reduces to counted censuses and one junction level, so preparation time converts to marks at a rate few regions match. Budget the drill time accordingly, and train actively: cover each figure, rebuild it aloud with its counts, and expand every vertebral level you meet this week against the ladder until the expansion is reflex.',
    },
    {
      kind: 'example',
      title: 'Worked example — the inhaled peanut',
      steps: [
        'Place the fork first: the trachea bifurcates at the T4/T5 level, so the carina sits at the sternal angle posteriorly — the inhaled road ends at a level you can palpate.',
        'Compare the two roads at the fork: the right main bronchus is wider, shorter and more vertical; the left is the narrower, longer, more oblique road that angles away beneath the arch.',
        'Apply the aspiration law: a particle falling past the carina follows the road that points most nearly straight down — the wider, shorter, more vertical right main bronchus.',
        'Check the consequence on the map: the right main bronchus carries the azygos arch over it at T4 on its way to the SVC, and the right lung’s lobes beyond it — the whole right-sided plumbing sits downstream of the inhaled road.',
        'Hence the peanut settles in the right main bronchus, and the name of the law is the geometry: wider, shorter, more vertical.',
      ],
      answer: 'The peanut settles in the right main bronchus — wider, shorter and more vertical at the carina (T4/T5).',
    },
    {
      kind: 'example',
      title: 'Worked example — the bolus that snags',
      steps: [
        'Place the swallowed road: the oesophagus descends behind the trachea through the superior room, runs through the posterior corridor behind the pericardium, and exits through the diaphragm.',
        'Recall the counted signature: exactly 4 constrictions, at C6, T4, T6 and T10, each with a named cause.',
        'Name them in the order a bolus meets them: the cricopharyngeus pinch at C6, the aortic arch crossing at T4, the left main bronchus crossing at T6, the diaphragmatic hiatus at T10.',
        'Check the middle pair against the map: the arch and the left main bronchus are the same structures that build the convergence ladder and the aspiration law — one fork, one crossing, two road systems agreeing about the same levels.',
        'Hence a bolus that snags in the thorax is priced by the T4 and T6 pair in the posterior corridor, and a bolus that snags at the entrance is priced by the cricopharyngeus at C6.',
      ],
      answer: 'The 4 constrictions: cricopharyngeus at C6, aortic arch at T4, left main bronchus at T6, diaphragmatic hiatus at T10.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'carina', def: 'The ridge inside the trachea’s bifurcation at T4/T5, sitting at the sternal angle posteriorly — the fork from which the aspiration law runs and a richly sensitive trigger for cough.' },
        { term: 'azygos trio', def: 'The 3 veins of the posterior corridor — azygos, hemiazygos and accessory hemiazygos — collecting the intercostal spaces’ blood; the azygos arches over the right main bronchus into the SVC at T4.' },
        { term: 'thoracic duct', def: 'The lymphatic trunk climbing between the azygos and the oesophagus in the posterior corridor, crossing from the right side to the left at T5.' },
        { term: 'ligamentum arteriosum', def: 'The fibrous remnant of the fetal ductus arteriosum, attaching to the underside of the aortic arch and tethering the left recurrent laryngeal’s loop beside it.' },
        { term: 'cricopharyngeus', def: 'The pharyngeal muscle that forms the oesophagus’s first constriction at C6 — the gatekeeper pinch at the entrance of the swallowed road.' },
        { term: 'costocervical trunk', def: 'The subclavian branch that feeds the posterior intercostals of spaces 1 and 2, the 2 pairs that ride outside the aorta’s 9-pair run.' },
      ],
    },
    {
      kind: 'para',
      text:
        'One map is enough if the map was counted. You now hold the mediastinum as the compartment between the two sacs, divided by the transverse thoracic plane into 4 rooms; the superior room’s census of 8 named structures with its nested 3 branches and 2 veins; the two recurrent hooks priced by the arch and the subclavian; the inferior trio sorted by the pericardium; the carina’s aspiration law; the posterior corridor’s 5 structures and its 9 + 2 arterial arithmetic; and the oesophagus’s 4 pinch points. The next lesson takes the map outdoors: it reads the same rooms and the same valves from the chest wall — the borders, the apex beat, the listening posts and the fissure lines — the surface anatomy with the auscultation points. When it asks where to put the stethoscope, you will answer by walking the map from the inside out, and the rooms you counted here will name the sounds you hear there.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the mediastinal map held',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the 4-compartment model of the mediastinum: the rooms, the divider and the counting that closes the model.',
              solution: [
                'Setup: the question asks for the map itself — the rooms, the divider and the arithmetic that closes the model.',
                'Now name the divider: the transverse thoracic plane, running from the sternal angle back to the T4/T5 disc.',
                'So count the storeys: above the plane lies the superior mediastinum, and below it the inferior trio — anterior in front of the pericardium, middle holding it, posterior behind it.',
                'Check the arithmetic: 1 superior room + 3 inferior rooms = 4 compartments, sorted by the pericardium below the plane.',
                'Hence the model: superior + anterior + middle + posterior = 4 compartments, divided by the transverse thoracic plane.',
              ],
              answer: '4 compartments — 1 superior + the inferior trio (anterior, middle, posterior), divided by the transverse thoracic plane (sternal angle → T4/T5).',
            },
            {
              q: 'Name the arch’s 3 branches, in the order the superior census carries them.',
              solution: [
                'Setup: the arch is 1 of the superior census’s 8 named structures, and its chip arrives with a nested count of 3 branches.',
                'Now recite the trio: the brachiocephalic trunk, the left common carotid and the left subclavian.',
                'So attach the nesting: the census counts the arch as one entry even though it arrives with 3 branches attached — the branches live inside the chip, not beside it.',
                'Check the census logic: 8 chips deep, with 5 sub-structures nested at the two busiest chips (3 branches + 2 brachiocephalic veins) — misreading a nested count as a separate entry inflates the census.',
                'Hence the arch’s branches: brachiocephalic trunk, left common carotid, left subclavian — 3 branches inside 1 census chip.',
              ],
              answer: 'brachiocephalic trunk, left common carotid, left subclavian — the arch’s 3 branches.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Count the superior census aloud: name all 8 named structures in a fixed order.',
              solution: [
                'Setup: the census is the superior room’s counted inventory — 8 named structures, in an order you can rebuild.',
                'Now run the list in the order the room presents it: the thymus in front, then the arch with its 3 branches, then the SVC built from the 2 brachiocephalic veins, then the trachea, the oesophagus, the thoracic duct, the vagus with the left recurrent laryngeal, and the phrenic nerves.',
                'So mark the nested chips: entries 2 and 3 carry the 3 branches and the 2 veins inside single names.',
                'Check the count: 8 chips, no more, no fewer — misreading a nested count as a separate entry inflates the census.',
                'Hence the census: 8 named structures, recited in a fixed order with the two nested counts marked.',
              ],
              answer: 'thymus, the arch + its 3 branches, SVC + the 2 brachiocephalic veins, trachea, oesophagus, thoracic duct, vagus + the left recurrent laryngeal, phrenic nerves.',
            },
            {
              q: 'Name the azygos trio, and say where the azygos arch empties and at what level.',
              solution: [
                'Setup: the trio is the posterior corridor’s venous collector, counted as 3 veins.',
                'Now name the trio: the azygos, the hemiazygos and the accessory hemiazygos — the hemiazygos pair draining the left-side spaces across to the azygos.',
                'So follow the starred member: the azygos climbs the right side of the vertebral column and arches forward over the right main bronchus.',
                'Check the destination and the level: it pours into the SVC at the T4 level — the convergence ladder’s venous rung.',
                'Hence the trio is azygos, hemiazygos, accessory hemiazygos, with the azygos arching over the right main bronchus into the SVC at T4.',
              ],
              answer: 'azygos, hemiazygos, accessory hemiazygos; the azygos arches over the right main bronchus into the SVC at T4.',
            },
            {
              q: 'Name the oesophagus’s 4 constrictions by level and cause, in the order a bolus meets them.',
              solution: [
                'Setup: the oesophagus’s counted signature is 4 constrictions, each with a level and a named cause.',
                'Now walk the bolus down: the cricopharyngeus pinches the pharyngeal end at C6, the aortic arch crosses behind at T4, the left main bronchus crosses at T6, and the diaphragmatic hiatus closes the road at T10.',
                'So fix the ladder: C6, T4, T6, T10 — four levels in swallowing order.',
                'Check the causes against the map: the middle pair are the arch and the left main bronchus, the same structures that price the convergence ladder and the aspiration law.',
                'Hence the 4 constrictions: cricopharyngeus at C6, aortic arch at T4, left main bronchus at T6, diaphragmatic hiatus at T10.',
              ],
              figures: [
                {
                  caption: 'The pinch-point panel: the oesophagus’s 4 constrictions at C6, T4, T6 and T10 with their named causes, in swallowing order.',
                  svg: anat3CSol2({ aria: 'a vertical oesophagus with four pinch marks labelled C6 cricopharyngeus, T4 the aortic arch, T6 the left main bronchus and T10 the diaphragmatic hiatus' }),
                },
              ],
              answer: 'C6 cricopharyngeus, T4 aortic arch, T6 left main bronchus, T10 diaphragmatic hiatus.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'State the aspiration law, and derive it from the geometry of the two main bronchi.',
              solution: [
                'Setup: the law predicts where inhaled material settles past the carina — a geometric consequence, not a bare fact.',
                'Now compare the roads: the right main bronchus is wider, shorter and more vertical; the left is narrower, longer and more oblique.',
                'So derive each adjective’s role: wider admits the particle, shorter gives it less road to resist, and more vertical lets gravity steer it down the right road.',
                'Check the fork’s location: the carina sits at T4/T5, at the sternal angle posteriorly — the fork is at the level you can palpate.',
                'Hence the law: because the right main bronchus is wider, shorter and more vertical, inhaled material settles in the right main bronchus.',
              ],
              answer: 'the right main bronchus is wider, shorter and more vertical, so inhaled material settles there.',
            },
            {
              q: 'The left recurrent laryngeal takes the long road. Name both hooks exactly, and say which structure each is caused by.',
              solution: [
                'Setup: the two recurrent laryngeal nerves do not mirror each other, and each hook is caused by the structure it loops under.',
                'Now name the left hook: the left recurrent laryngeal loops under the aortic arch, immediately beside the ligamentum arteriosum, then ascends between the trachea and the oesophagus.',
                'So name the right hook: the right recurrent laryngeal hooks under the right subclavian artery — no arch exists on that side to loop under.',
                'Check the mirror trap: attributing the arch loop to the right, or the subclavian hook to the left, swaps the structures that cause the hooks.',
                'Hence the pair: left loops under the arch beside the ligamentum arteriosum; right hooks under the right subclavian.',
              ],
              answer: 'left: under the arch beside the ligamentum arteriosum; right: under the right subclavian.',
            },
            {
              q: 'Name the 5 named structures of the posterior corridor front to back, and state the thoracic duct’s position among them.',
              solution: [
                'Setup: the posterior corridor is a counted line of 5 named structures running behind the pericardium.',
                'Now run the line front to back: the oesophagus fronts the corridor, then the thoracic duct, then the azygos trio, then the descending aorta, with the sympathetic chains most posterior.',
                'So fix the duct’s address: it climbs between the azygos and the oesophagus, threading the gap between the venous collector and the swallowed road.',
                'Check the crossing: the duct crosses from the right side to the left at T5 — the corridor’s lymphatic detail at the convergence window.',
                'Hence the corridor: oesophagus, thoracic duct, azygos trio, descending aorta, sympathetic chains — 5 named structures, the duct between azygos and oesophagus.',
              ],
              answer: 'oesophagus, thoracic duct, the azygos trio, descending aorta, sympathetic chains; the duct climbs between the azygos and the oesophagus.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'An unconscious patient vomits and inhales. Trace the inhaled bolus past the carina and predict its destination, naming every landmark on the road.',
              solution: [
                'Setup: the trace runs from the fork downward, and every landmark on the road is a mapped structure.',
                'Now place the fork: the trachea bifurcates at T4/T5, so the carina sits at the sternal angle posteriorly.',
                'So follow the geometry: the right main bronchus is wider, shorter and more vertical — the road gravity favours — and the bolus passes into it.',
                'Check the downstream map: the azygos arches over the right main bronchus at T4 into the SVC, so the bolus settles on the very road the arch bridges.',
                'Hence the bolus settles in the right main bronchus, by the aspiration law: wider, shorter, more vertical.',
              ],
              figures: [
                {
                  caption: 'The carina-aspiration panel: the two main bronchi compared at the T4/T5 fork, with the inhaled path running down the wider, shorter, more vertical right road.',
                  svg: anat3CSol1({ aria: 'the trachea bifurcating at the carina into a wider shorter more vertical right main bronchus and a narrower longer more oblique left main bronchus with the inhaled path running to the right side' }),
                },
              ],
              answer: 'the right main bronchus — the wider, shorter, more vertical road from the carina at T4/T5.',
            },
            {
              q: 'A radiology report says "at the level of the sternal angle". List the five facts the convergence ladder buys at that level.',
              solution: [
                'Setup: the sternal angle marks the transverse thoracic plane, and the ladder prices everything that coincides there.',
                'Now rung 1: the sternal angle itself stands in front as the palpable surface pin.',
                'So rungs 2 and 3: the aortic arch begins and ends at the plane, and the trachea bifurcates there — the carina marks the plane from behind.',
                'Check rungs 4 and 5: the azygos arches over the right main bronchus into the SVC at the plane’s T4 level, and just below, at T5, the thoracic duct crosses to the left.',
                'Hence the five facts: sternal angle, aortic arch, carina (T4/T5), azygos arch into the SVC, duct crossing (T5) — one level, five facts.',
              ],
              answer: 'sternal angle = aortic arch = carina (T4/T5) = azygos arch into the SVC = duct crossing (T5).',
            },
            {
              q: 'A bleeding posterior intercostal artery is found in space 2. Name its feeder and reconcile the count with the rest of the spaces.',
              solution: [
                'Setup: the intercostal arterial census is a counted rule with two feeders, and space 2 is the edge case.',
                'Now recall the aortic run: the descending aorta supplies spaces 3 to 11 — 9 pairs, one per space.',
                'So name the edge: spaces 1 and 2 ride the costocervical trunk, a branch of the subclavian system — 2 pairs from above.',
                'Check the close: 9 pairs from the aorta + 2 pairs from the costocervical trunk = 11 spaces supplied, so space 2 belongs to the costocervical pair.',
                'Hence the feeder of the space 2 bleed is the costocervical trunk, and the census closes as 9 + 2 = 11.',
              ],
              answer: 'the costocervical trunk — spaces 1 and 2 ride it, while spaces 3 to 11 (9 pairs) come from the descending aorta.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'You must draw the mediastinal map from memory in a viva. Give the drawing order that makes every census assemble correctly.',
              solution: [
                'Setup: a drawing order is a datum order — start with the structures that name the rest.',
                'Now draw the frame: the two pleural sacs with the central compartment between them, then the transverse thoracic plane from the sternal angle to the T4/T5 disc.',
                'So draw the 4 rooms: the superior room above the plane, and below it the anterior, middle and posterior rooms sorted by the pericardium.',
                'Check the filling order: the superior census of 8 chips (with the arch’s 3 branches and the SVC’s 2 veins nested), the middle room’s heart + pericardium, and the posterior corridor’s 5 structures with the duct between azygos and oesophagus.',
                'Hence the order: frame → divider → 4 rooms → superior census of 8 → posterior corridor of 5, with the carina marked at the plane.',
              ],
              answer: 'frame, divider, the 4 rooms, the superior census of 8, the posterior corridor of 5.',
            },
            {
              q: 'A colleague lists the oesophagus among the middle mediastinum’s contents. Repair the claim, and state the honest middle-room census.',
              solution: [
                'Setup: the claim is the middle-room bloat, the commonest compartment error on the map.',
                'Now state the honest census: the middle mediastinum holds the heart and the pericardium — 2 structures, nothing else.',
                'So rehouse the oesophagus: it descends through the posterior corridor behind the pericardium, one of the posterior census’s 5 named structures.',
                'Check the sorting datum: the inferior trio is sorted by the pericardium — in front is anterior, the sac itself is middle, behind is posterior — and the oesophagus is behind.',
                'Hence the repair: the oesophagus belongs to the posterior mediastinum, and the middle room is heart + pericardium alone.',
              ],
              answer: 'the middle mediastinum is heart + pericardium only; the oesophagus is a posterior-corridor structure.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove from the primitives that the posterior corridor holds exactly 5 named structures, counting the trio correctly.',
              solution: [
                'Setup: a census proof must count the corridor’s residents without double-counting the trio or omitting a chain.',
                'Now walk the corridor: the oesophagus fronts it, the descending aorta runs behind, the venous collector gathers along the vertebral column, the thoracic duct climbs between azygos and oesophagus, and the sympathetic chains run against the ribs.',
                'So apply the counting rule: the venous collector is the azygos trio — azygos, hemiazygos, accessory hemiazygos, 3 veins with 1 census name.',
                'Check the count: oesophagus (1) + descending aorta (2) + the azygos trio (3) + thoracic duct (4) + sympathetic chains (5) — 5 named structures with 3 veins nested inside the third.',
                'Hence the posterior census is exactly 5 named structures, and the trio’s 3 veins live inside its single name.',
              ],
              answer: '5 named structures — oesophagus, descending aorta, the azygos trio (3 veins inside 1 name), thoracic duct, sympathetic chains.',
            },
            {
              q: 'Prove the convergence ladder from the primitives: why do five separate facts share one level, and what does the ladder buy the examiner and the surgeon?',
              solution: [
                'Setup: a proof must show that each fact is forced to the same level, not merely listed there.',
                'Now force the front pin: the sternal angle is the manubriosternal joint, and behind it lies the T4/T5 disc — the transverse thoracic plane is a single anatomical level, palpable from the front.',
                'So force the rest onto that level: the aortic arch begins and ends at T4/T5; the trachea bifurcates there, so the carina marks the plane from behind; the azygos arches over the right main bronchus into the SVC at T4; and the thoracic duct crosses to the left at T5, inside the same window.',
                'Check the ladder’s five rungs: sternal angle, aortic arch, carina (T4/T5), azygos arch into the SVC, duct crossing (T5) — each forced by the plane, none floating free.',
                'Hence the ladder holds because one plane organises the whole storey: the examiner tests the rungs, and the surgeon reads any sternal angle level image with five facts already loaded.',
              ],
              figures: [
                {
                  caption: 'The convergence ladder: five rungs on the transverse thoracic plane — sternal angle, aortic arch, carina, azygos arch, duct crossing — five facts at one level.',
                  svg: anat3CSol3({ aria: 'a horizontal transverse thoracic plane line with five numbered posts rising to chips labelled sternal angle, the aortic arch, the carina, the azygos arch and the duct crossing' }),
                },
              ],
              answer: 'one plane (sternal angle → T4/T5) forces five facts together: angle, arch, carina, azygos arch, duct crossing (T5).',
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
          q: 'The mediastinum, held honestly, is:',
          options: [
            'the central compartment between the two pleural sacs, exclusive of the lungs',
            'the thoracic cavity including the two lungs and their pleural sacs',
            'a synonym for the thoracic cage and its wall muscles',
            'the space containing only the heart and the great vessels',
            'the compartment behind the diaphragm housing the abdominal aorta',
          ],
          answer: 0,
          explain:
            'The definition is the between-ness: the mediastinum is the central compartment between the two pleural sacs, from the thoracic inlet to the diaphragm, and the lungs are excluded because each sits inside its own sac — option (a). Why each wrong option fails: (b) includes the very structures the definition excludes — the sacs frame the mediastinum, they do not fill it; (c) confuses the compartment with the wall that lesson 3.1 built — the cage bounds the room, it is not the room; (d) shrinks the map to the middle room, omitting the trachea, oesophagus, duct and nerves the 8-chip census prices; (e) puts the compartment behind the wrong floor — the diaphragm is the lower boundary, not the bed.',
        },
        {
          q: 'The superior census names exactly 8 structures. How does the aortic arch contribute?',
          options: [
            'the arch contributes 5 branches to the census',
            'the arch is excluded from the census; only its branches count',
            'the arch is 1 named entry that arrives with its 3 branches nested inside',
            'the arch counts twice, once for the arch and once for the descending aorta',
            'the arch contributes only the ligamentum arteriosum to the census',
          ],
          answer: 2,
          explain:
            'The arch is one of the 8 chips, and its chip arrives with a nested count: the brachiocephalic trunk, the left common carotid and the left subclavian — 3 branches inside 1 named entry — option (c). Why each wrong option fails: (a) inflates the nesting to 5, double-counting the 2 brachiocephalic veins that belong to the SVC chip; (b) deletes the arch itself from its own chip — the census names the arch and its branches together; (d) promotes the descending aorta into the superior room, when it is a posterior-corridor structure below the plane; (e) swaps the arch’s arterial job for the ligamentum arteriosum, the remnant that tethers the left recurrent laryngeal, which is not a census chip at all.',
        },
        {
          q: 'Which statement about the recurrent laryngeal nerves is exactly right?',
          options: [
            'the left recurrent laryngeal hooks under the right subclavian artery',
            'both nerves loop under the ligamentum arteriosum',
            'the right recurrent laryngeal loops under the aortic arch',
            'neither nerve enters the superior mediastinum',
            'the left loops under the arch beside the ligamentum arteriosum, and the right hooks under the right subclavian',
          ],
          answer: 4,
          explain:
            'The two hooks are asymmetric, and each is caused by the structure it turns under: the left recurrent laryngeal loops under the aortic arch immediately beside the ligamentum arteriosum, while the right hooks under the right subclavian — option (e). Why each wrong option fails: (a) is the mirrored lie — the left’s long loop is under the arch, never the right subclavian; (b) gives both nerves the same hook, when only the left is tethered at the ligamentum; (c) assigns the right nerve to an arch that does not exist on the right side — its hook is under the right subclavian; (d) forgets the room the nerves work in — both vagi descend through the superior mediastinum and give their recurrent branches there.',
        },
        {
          q: 'At the T4/T5 level, all of the following coincide EXCEPT:',
          options: [
            'the oesophagus’s diaphragmatic hiatus',
            'the sternal angle in front',
            'the tracheal bifurcation at the carina',
            'the aortic arch',
            'the azygos arch draining into the SVC',
          ],
          answer: 0,
          explain:
            'The convergence ladder loads five facts onto the transverse thoracic plane — sternal angle, aortic arch, carina (T4/T5), azygos arch into the SVC, and the duct crossing just below at T5 — and the diaphragmatic hiatus is not one of them: it sits at T10, the oesophagus’s exit through the floor — option (a). Why each wrong option fails: (b), (c), (d) and (e) are all genuine rungs of the ladder — the palpable pin in front, the windpipe’s fork, the arch’s junction, the venous payday; the exception is the one level priced by the oesophageal constrictions, not by the ladder.',
        },
        {
          q: 'Which statement about the posterior corridor is exactly right?',
          options: [
            'the thoracic duct crosses from the right side to the left at T4',
            'the azygos arches over the left main bronchus into the SVC',
            'all 11 posterior intercostal pairs arise from the descending aorta',
            'the thoracic duct climbs between the azygos and the oesophagus, crossing to the left at T5',
            'the sympathetic chains belong to the middle mediastinum',
          ],
          answer: 3,
          explain:
            'The duct’s address is the corridor’s most tested detail: it climbs between the azygos and the oesophagus, and it crosses from the right side to the left at T5 — option (d). Why each wrong option fails: (a) names the wrong rung — T4 is the azygos arch and the carina, while the duct crosses at T5; (b) mirrors the arch to the wrong bronchus — the azygos arches over the right main bronchus, the aspiration road itself; (c) miscounts the feeders — 9 pairs (spaces 3 to 11) from the aorta plus the 2 pairs of spaces 1 and 2 from the costocervical trunk, so 9 + 2 = 11 with two feeders, not one; (e) bloats the middle room — the chains run the corridor’s most posterior line, against the ribs.',
        },
      ],
    },
  ],
}
