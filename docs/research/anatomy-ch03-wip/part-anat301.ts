import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 3.1 · The Wall and the Intercostal Plane — seat A
   Vivid palette + svg helpers, all prefixed anat3A (collision-safe).
   ================================================================ */

const anat3APAL = {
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
  sep: '#fcd34d', // light separators (cartilage gold)
  grid: '#5eead4', // faint grids/faint links
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const anat3AFONT = 'system-ui, sans-serif'

function anat3ASvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat3AFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat3APAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat3ATxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat3APAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat3ALine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat3ADot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat3AArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat3ABadge(cx: number, cy: number, s: string): string {
  return (
    `<circle cx="${cx}" cy="${cy}" r="12" fill="${anat3APAL.tintB}" stroke="${anat3APAL.conn}" stroke-width="1.6"/>` +
    anat3ATxt(cx, cy + 4.2, s, { size: 12, fill: anat3APAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat3ABox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat3AFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 470
  const p: string[] = []
  p.push(anat3ATxt(360, 26, 'the thoracic cage opened flat · 12 pairs sorted into three classes', { size: 15, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // the sternal angle datum line (drawn under the sternum boxes)
  p.push(anat3ALine(128, 142, 556, 142, anat3APAL.sep, 2, '7 5'))
  p.push(anat3ATxt(122, 146, 'the sternal angle', { size: 10.5, anchor: 'end', bold: true, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(122, 162, 'T4/T5', { size: 10, anchor: 'end', fill: anat3APAL.mid }))
  // the jugular notch dip at the top of the manubrium
  p.push(`<path d="M 150 68 Q 170 56 190 68" fill="none" stroke="${anat3APAL.teal}" stroke-width="2" stroke-linecap="round"/>`)
  p.push(anat3ATxt(132, 62, 'jugular notch', { size: 10, anchor: 'end', fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(132, 78, 'T2/T3', { size: 10, anchor: 'end', fill: anat3APAL.mid }))
  // the sternum: 3 parts
  p.push(anat3ABox(140, 68, 60, 74, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(170, 110, 'manubrium', { size: 10.5, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ABox(140, 146, 60, 190, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(170, 244, 'body', { size: 11.5, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ABox(140, 340, 60, 28, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(170, 358, 'xiphoid', { size: 10, anchor: 'middle', fill: anat3APAL.ink }))
  // rib rows: cartilage stubs (gold), shafts by class, labels at the lateral ends
  for (let i = 1; i <= 12; i++) {
    const y = 84 + (i - 1) * 28
    if (i <= 7) {
      p.push(anat3ALine(204, y, 240, y, anat3APAL.sep, 2.4))
      p.push(`<path d="M 240 ${y} Q 360 ${y - 8} 470 ${y - 26}" fill="none" stroke="${anat3APAL.structure}" stroke-width="2.4" stroke-linecap="round"/>`)
    } else if (i <= 10) {
      p.push(anat3ALine(204, y, 240, y, anat3APAL.sep, 2.4))
      p.push(`<path d="M 240 ${y} Q 360 ${y - 8} 470 ${y - 26}" fill="none" stroke="${anat3APAL.teal}" stroke-width="2.4" stroke-linecap="round"/>`)
    } else {
      p.push(`<path d="M 300 ${y} Q 380 ${y - 6} 460 ${y - 26}" fill="none" stroke="${anat3APAL.teal}" stroke-width="2.2" stroke-dasharray="7 5" stroke-linecap="round"/>`)
      p.push(anat3ADot(300, y, 3.5, anat3APAL.teal))
    }
    p.push(anat3ATxt(478, y - 22, `rib ${i}`, { size: 10.5, fill: anat3APAL.ink }))
  }
  // the 2nd rib’s cartilage drops to the angle; the costal margin chains 8, 9, 10 upward
  p.push(anat3ALine(240, 112, 240, 142, anat3APAL.sep, 2))
  p.push(anat3ALine(240, 252, 240, 336, anat3APAL.sep, 2.4))
  p.push(anat3ATxt(204, 408, 'the shared costal margin · 3 cartilages joining upward', { size: 10, fill: anat3APAL.tealInk }))
  // legend column
  p.push(anat3ABox(560, 76, 144, 64, anat3APAL.tintA, anat3APAL.conn, 1.6))
  p.push(anat3ATxt(632, 98, 'true ribs', { size: 11.5, anchor: 'middle', bold: true, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(632, 116, '1 to 7 · 7 pairs', { size: 11, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ATxt(632, 132, 'cartilage to the sternum', { size: 10, anchor: 'middle', fill: anat3APAL.mid }))
  p.push(anat3ABox(560, 148, 144, 64, anat3APAL.white, anat3APAL.teal, 1.6))
  p.push(anat3ATxt(632, 170, 'false ribs', { size: 11.5, anchor: 'middle', bold: true, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(632, 188, '8 to 12 · 5 pairs', { size: 11, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ATxt(632, 204, '8 to 10 via the margin', { size: 10, anchor: 'middle', fill: anat3APAL.mid }))
  p.push(anat3ABox(560, 220, 144, 64, anat3APAL.white, anat3APAL.teal, 1.6))
  p.push(anat3ATxt(632, 242, 'floating ribs', { size: 11.5, anchor: 'middle', bold: true, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(632, 260, '11 and 12 · 2 pairs', { size: 11, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ATxt(632, 276, 'no sternal contact', { size: 10, anchor: 'middle', fill: anat3APAL.mid }))
  p.push(anat3ABox(560, 292, 144, 100, anat3APAL.tintB, anat3APAL.accent, 1.6))
  p.push(anat3ATxt(632, 314, 'the sternal angle', { size: 11.5, anchor: 'middle', bold: true, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(632, 332, 'the T4/T5 disc joint', { size: 10, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ATxt(632, 348, 'carries the 2nd rib’s', { size: 10, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ATxt(632, 364, 'cartilage: the rib', { size: 10, anchor: 'middle', fill: anat3APAL.ink }))
  p.push(anat3ATxt(632, 380, 'counting landmark', { size: 10, anchor: 'middle', fill: anat3APAL.ink }))
  // bottom census strip
  p.push(anat3ATxt(360, 428, 'typical · 3 to 9 · 7 pairs: head, neck, tubercle, shaft + the groove', { size: 11, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(360, 446, 'atypical · 1, 2, 10, 11, 12 · 5 pairs', { size: 11, anchor: 'middle', fill: anat3APAL.mid }))
  return anat3ASvg(W, H, aria, p.join(''))
}

function anat3AFig2({ aria }: { aria: string }): string {
  const W = 700
  const H = 420
  const p: string[] = []
  p.push(anat3ATxt(350, 26, 'one intercostal space in section · 3 layers and the housed bundle', { size: 15, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // the rib above, with its costal groove strip on the lower inner border
  p.push(anat3ABox(60, 56, 580, 34, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(76, 77, 'the rib above', { size: 11, fill: anat3APAL.ink }))
  p.push(anat3ABox(60, 80, 580, 14, anat3APAL.tintA, anat3APAL.conn, 1.4))
  p.push(anat3ATxt(632, 76, 'costal groove · its lower inner border', { size: 10, anchor: 'end', fill: anat3APAL.tealInk }))
  // the 3 muscle layers
  p.push(anat3ABox(60, 102, 580, 62, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(76, 138, 'external intercostal · raises the ribs (the bucket handle)', { size: 11, fill: anat3APAL.ink }))
  p.push(anat3ABox(60, 172, 580, 62, anat3APAL.white, anat3APAL.teal, 2))
  p.push(anat3ATxt(76, 208, 'internal intercostal · depresses the ribs', { size: 11, fill: anat3APAL.ink }))
  p.push(anat3ABox(60, 242, 580, 62, anat3APAL.white, anat3APAL.accent, 2))
  p.push(anat3ATxt(76, 278, 'innermost intercostal · the deepest, most sheltered layer', { size: 11, fill: anat3APAL.ink }))
  // the bundle tunnel straddling the internal/innermost plane
  p.push(`<ellipse cx="560" cy="222" rx="62" ry="40" fill="${anat3APAL.white}" stroke="${anat3APAL.conn}" stroke-width="1.8"/>`)
  p.push(anat3ADot(560, 206, 5.5, anat3APAL.teal, anat3APAL.tealInk))
  p.push(anat3ADot(560, 222, 5.5, anat3APAL.warn))
  p.push(anat3ADot(560, 238, 5.5, anat3APAL.conn, anat3APAL.accent))
  p.push(anat3ATxt(578, 210, 'V · the vein', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(578, 226, 'A · the artery', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(578, 242, 'N · the nerve', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3AArrow(470, 196, 470, 248, anat3APAL.tealInk, 1.8))
  p.push(anat3ATxt(470, 188, 'superior', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(470, 264, 'inferior', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  // the groove connector: the bundle’s address
  p.push(anat3ALine(560, 182, 560, 96, anat3APAL.conn, 1.4, '5 4'))
  p.push(anat3ATxt(566, 140, 'sheltered in the groove', { size: 10, fill: anat3APAL.mid }))
  // the rib below
  p.push(anat3ABox(60, 312, 580, 34, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(76, 333, 'the rib below', { size: 11, fill: anat3APAL.ink }))
  p.push(anat3ATxt(350, 376, 'the bundle runs in the plane between internal and innermost, seated in the groove of the rib above', { size: 12, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(350, 398, 'counted aloud: vein, artery, nerve, superior to inferior · VAN', { size: 11, anchor: 'middle', fill: anat3APAL.mid }))
  return anat3ASvg(W, H, aria, p.join(''))
}

function anat3AFig3({ aria }: { aria: string }): string {
  const W = 700
  const H = 440
  const p: string[] = []
  p.push(anat3ATxt(350, 26, 'the needle law · the groove shelters the bundle, the lower rib’s edge is the safe line', { size: 15, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // superior → inferior orientation rail
  p.push(anat3AArrow(36, 84, 36, 336, anat3APAL.tealInk, 1.6))
  p.push(anat3ATxt(36, 76, 'superior', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(36, 352, 'inferior', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  // the rib above and its groove pocket carrying the main VAN
  p.push(anat3ABox(64, 56, 576, 32, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(80, 76, 'the rib above', { size: 11, fill: anat3APAL.ink }))
  p.push(anat3ABox(150, 84, 96, 52, anat3APAL.tintA, anat3APAL.conn, 1.6))
  p.push(anat3ADot(198, 98, 5, anat3APAL.teal, anat3APAL.tealInk))
  p.push(anat3ADot(198, 112, 5, anat3APAL.warn))
  p.push(anat3ADot(198, 126, 5, anat3APAL.conn, anat3APAL.accent))
  p.push(anat3ATxt(212, 102, 'V · vein', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(212, 116, 'A · artery', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(212, 130, 'N · nerve', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(258, 108, 'the main bundle · VAN in the groove (the danger zone)', { size: 10.5, bold: true, fill: anat3APAL.warn }))
  p.push(anat3ATxt(150, 152, 'the plane between internal and innermost', { size: 10, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(350, 200, 'the intercostal space', { size: 13, anchor: 'middle', bold: true, fill: anat3APAL.structure }))
  // the safe corridor, just above the lower rib’s upper edge
  p.push(anat3ALine(64, 300, 640, 300, anat3APAL.accent, 1.8, '7 5'))
  p.push(anat3ATxt(350, 290, 'the safe corridor: just above the lower rib’s upper edge', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.accent }))
  // the collateral pocket on the superior border of the rib below
  p.push(anat3ABox(150, 310, 96, 40, anat3APAL.tintB, anat3APAL.accent, 1.6))
  p.push(anat3ADot(198, 322, 4.5, anat3APAL.teal, anat3APAL.tealInk))
  p.push(anat3ADot(198, 332, 4.5, anat3APAL.warn))
  p.push(anat3ADot(198, 342, 4.5, anat3APAL.conn, anat3APAL.accent))
  p.push(anat3ATxt(212, 326, 'v · vein', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(212, 336, 'a · artery', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(212, 346, 'n · nerve', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(258, 322, 'the collateral bundle · a smaller VAN on the superior border', { size: 10.5, fill: anat3APAL.mid }))
  // the rib below and the needle entering the corridor
  p.push(anat3ABox(64, 348, 576, 32, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(80, 368, 'the rib below', { size: 11, fill: anat3APAL.ink }))
  p.push(anat3AArrow(600, 400, 540, 344, anat3APAL.accent, 2.4))
  p.push(anat3ATxt(350, 424, 'the needle enters just above the upper edge', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.accent }))
  return anat3ASvg(W, H, aria, p.join(''))
}

function anat3AFig4({ aria }: { aria: string }): string {
  const W = 700
  const H = 440
  const p: string[] = []
  p.push(anat3ATxt(350, 26, 'the triangle of safety · 3 borders and the drain path', { size: 15, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // the lateral chest wall panel
  p.push(anat3ABox(60, 56, 420, 330, anat3APAL.white, anat3APAL.teal, 2))
  p.push(anat3ATxt(76, 74, 'the lateral chest wall', { size: 10.5, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(120, 96, 'anterior', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(420, 96, 'posterior', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.tealInk }))
  // the triangle itself: apex in the axilla, base on the nipple line
  p.push(`<polygon points="280,120 150,330 410,330" fill="${anat3APAL.tintA}" stroke="${anat3APAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3ATxt(280, 108, 'the apex in the axilla', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // rib ghosts crossing the triangle
  p.push(anat3ALine(253, 170, 307, 170, anat3APAL.grid, 1.4, '4 4'))
  p.push(anat3ALine(216, 230, 344, 230, anat3APAL.grid, 1.4, '4 4'))
  p.push(anat3ALine(179, 290, 381, 290, anat3APAL.grid, 1.4, '4 4'))
  p.push(anat3ATxt(310, 306, 'ribs cross the triangle', { size: 10, anchor: 'end', fill: anat3APAL.mid }))
  // the anterior border (pectoralis major) and the posterior border (latissimus dorsi)
  p.push(anat3ATxt(218, 192, 'lateral border of', { size: 10.5, anchor: 'end', fill: anat3APAL.ink }))
  p.push(anat3ATxt(218, 208, 'pectoralis major', { size: 10.5, anchor: 'end', bold: true, fill: anat3APAL.ink }))
  p.push(anat3ALine(220, 200, 228, 200, anat3APAL.conn, 1.4))
  p.push(anat3ATxt(352, 192, 'anterior border of', { size: 10.5, fill: anat3APAL.ink }))
  p.push(anat3ATxt(352, 208, 'latissimus dorsi', { size: 10.5, bold: true, fill: anat3APAL.ink }))
  p.push(anat3ALine(350, 200, 334, 200, anat3APAL.conn, 1.4))
  // the floor
  p.push(anat3ATxt(240, 350, 'the horizontal nipple line (the floor)', { size: 10.5, anchor: 'middle', fill: anat3APAL.ink }))
  // the drain path
  p.push(anat3AArrow(400, 404, 310, 260, anat3APAL.accent, 2.4))
  p.push(anat3ATxt(330, 420, 'the drain path: over the top of a rib, into the triangle', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.accent }))
  return anat3ASvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat3ASol1({ aria }: { aria: string }): string {
  const W = 640
  const H = 290
  const p: string[] = []
  p.push(anat3ATxt(320, 26, 'the flail paradox · on inspiration the wall expands, the broken segment is sucked inward', { size: 13, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  p.push(anat3ATxt(60, 60, 'on inspiration:', { size: 11, bold: true, fill: anat3APAL.tealInk }))
  // the intact rib arc with the flail segment sagging inward
  p.push(`<path d="M 60 190 Q 320 100 580 190" fill="none" stroke="${anat3APAL.structure}" stroke-width="2.6" stroke-linecap="round"/>`)
  p.push(`<path d="M 230 150 Q 310 196 390 148" fill="none" stroke="${anat3APAL.warn}" stroke-width="3" stroke-linecap="round"/>`)
  p.push(anat3ADot(230, 150, 4.5, anat3APAL.warn))
  p.push(anat3ADot(390, 148, 4.5, anat3APAL.warn))
  // wall expansion arrows and the inward flail arrow
  p.push(anat3AArrow(90, 236, 108, 214, anat3APAL.structure, 2))
  p.push(anat3AArrow(550, 236, 532, 214, anat3APAL.structure, 2))
  p.push(anat3ATxt(96, 252, 'the wall expands', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.structure }))
  p.push(anat3ATxt(544, 252, 'the wall expands', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.structure }))
  p.push(anat3AArrow(310, 210, 310, 244, anat3APAL.warn, 2))
  p.push(anat3ATxt(310, 262, 'the segment is sucked inward', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.warn }))
  p.push(anat3ATxt(320, 282, '2 or more fractures in 2 or more adjacent ribs → the paradoxical segment', { size: 11, anchor: 'middle', fill: anat3APAL.tealInk }))
  return anat3ASvg(W, H, aria, p.join(''))
}

function anat3ASol2({ aria }: { aria: string }): string {
  const W = 660
  const H = 336
  const p: string[] = []
  p.push(anat3ATxt(330, 26, 'the anterior supply ladder · down to none', { size: 13, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // tier 1: internal thoracic
  p.push(anat3ABox(24, 60, 200, 60, anat3APAL.white, anat3APAL.structure, 2))
  p.push(anat3ATxt(124, 84, 'internal thoracic artery', { size: 11, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  p.push(anat3ATxt(124, 102, 'a branch of the subclavian', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3AArrow(228, 90, 288, 90, anat3APAL.structure, 2))
  p.push(anat3ABox(296, 56, 340, 64, anat3APAL.tintA, anat3APAL.conn, 1.6))
  p.push(anat3ATxt(466, 82, 'spaces 1 to 6 · 2 arteries per space', { size: 11, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  p.push(anat3ATxt(466, 104, '6 × 2 = 12 anterior arteries', { size: 11, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3AArrow(124, 124, 124, 148, anat3APAL.conn, 1.8))
  p.push(anat3ATxt(132, 140, 'terminates as', { size: 10, fill: anat3APAL.mid }))
  // tier 2: musculophrenic
  p.push(anat3ABox(24, 152, 200, 60, anat3APAL.white, anat3APAL.teal, 2))
  p.push(anat3ATxt(124, 176, 'musculophrenic artery', { size: 11, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  p.push(anat3ATxt(124, 194, 'the internal thoracic’s', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3ATxt(124, 206, 'terminal branch', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3AArrow(228, 182, 288, 182, anat3APAL.teal, 2))
  p.push(anat3ABox(296, 148, 340, 64, anat3APAL.tintB, anat3APAL.teal, 1.6))
  p.push(anat3ATxt(466, 174, 'spaces 7, 8 and 9', { size: 11, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  p.push(anat3ATxt(466, 192, 'the supply rides the terminal branch', { size: 10, anchor: 'middle', fill: anat3APAL.tealInk }))
  p.push(anat3AArrow(124, 216, 124, 240, anat3APAL.conn, 1.8))
  p.push(anat3ATxt(132, 232, 'past its end', { size: 10, fill: anat3APAL.mid }))
  // tier 3: none
  p.push(anat3ABox(24, 244, 200, 60, anat3APAL.white, anat3APAL.warn, 2))
  p.push(anat3ATxt(124, 268, 'no anterior source', { size: 11, anchor: 'middle', bold: true, fill: anat3APAL.warn }))
  p.push(anat3ATxt(124, 286, 'the artery has ended', { size: 10, anchor: 'middle', fill: anat3APAL.mid }))
  p.push(anat3ABox(296, 240, 340, 64, anat3APAL.white, anat3APAL.warn, 1.6))
  p.push(anat3ATxt(466, 266, 'spaces 10 and 11 · no anterior supply', { size: 11, anchor: 'middle', bold: true, fill: anat3APAL.warn }))
  p.push(anat3ATxt(466, 288, 'the posterior intercostals serve them alone', { size: 10, anchor: 'middle', fill: anat3APAL.mid }))
  p.push(anat3ATxt(330, 324, 'the ladder closes: 12 above, the terminal branch in the middle, nothing below', { size: 11, anchor: 'middle', fill: anat3APAL.tealInk }))
  return anat3ASvg(W, H, aria, p.join(''))
}

function anat3ASol3({ aria }: { aria: string }): string {
  const W = 620
  const H = 316
  const p: string[] = []
  p.push(anat3ATxt(310, 26, 'the nerve ladder · 11 intercostals + the subcostal', { size: 13, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
  // rows T1 to T11, each one intercostal nerve
  for (let i = 0; i < 11; i++) {
    const y = 56 + i * 19
    p.push(anat3ABox(64, y, 68, 16, anat3APAL.white, anat3APAL.structure, 1.6))
    p.push(anat3ATxt(98, y + 12, `T${i + 1}`, { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.ink }))
    p.push(anat3AArrow(132, y + 8, 156, y + 8, anat3APAL.conn, 1.6))
    p.push(anat3ATxt(164, y + 12, `intercostal nerve of space ${i + 1}`, { size: 10.5, fill: anat3APAL.ink }))
  }
  // the T12 subcostal row
  p.push(anat3ABox(64, 272, 68, 16, anat3APAL.tintB, anat3APAL.accent, 1.6))
  p.push(anat3ATxt(98, 284, 'T12', { size: 10.5, anchor: 'middle', bold: true, fill: anat3APAL.accent }))
  p.push(anat3AArrow(132, 280, 156, 280, anat3APAL.accent, 1.6))
  p.push(anat3ATxt(164, 284, 'below the 11th space: the subcostal nerve', { size: 10.5, fill: anat3APAL.accent }))
  // braces and summaries
  p.push(anat3ALine(440, 58, 440, 260, anat3APAL.structure, 1.8))
  p.push(anat3ALine(440, 58, 434, 58, anat3APAL.structure, 1.8))
  p.push(anat3ALine(440, 260, 434, 260, anat3APAL.structure, 1.8))
  p.push(anat3ALine(440, 159, 448, 159, anat3APAL.structure, 1.8))
  p.push(anat3ATxt(454, 163, '11 intercostal nerves', { size: 11, bold: true, fill: anat3APAL.structure }))
  p.push(anat3ATxt(454, 179, '(T1 to T11)', { size: 10.5, fill: anat3APAL.mid }))
  p.push(anat3ALine(440, 280, 448, 280, anat3APAL.accent, 1.8))
  p.push(anat3ATxt(454, 284, '+ the T12 subcostal = 12', { size: 10.5, fill: anat3APAL.accent }))
  p.push(anat3ATxt(310, 306, 'the wall’s segmental clock: one nerve per space, 12 in all', { size: 11, anchor: 'middle', fill: anat3APAL.tealInk }))
  return anat3ASvg(W, H, aria, p.join(''))
}

export const lessonAnat301: Lesson = {
  id: 'anat-the-wall-and-the-intercostal-plane',
  number: '3.1',
  title: 'The Wall and the Intercostal Plane',
  concepts: [
    'thoracic cage',
    'true false floating ribs',
    'sternal angle',
    'intercostal space',
    'VAN neurovascular bundle',
    'triangle of safety',
  ],
  objectives: [
    'Count the thoracic cage aloud: 12 pairs sorted into true, false and floating classes, with the typical 3 to 9 and the atypical 5 named.',
    'Use the sternal angle at the T4/T5 disc as the rib-counting landmark and place the jugular notch at the T2/T3 disc.',
    'Build the intercostal space: 3 muscle layers, the VAN bundle seated in the costal groove between internal and innermost, and the collateral on the superior border of the rib below.',
    'Apply the needle law (enter just above the lower rib’s upper edge) and the triangle of safety to chest-wall procedures.',
    'Avoid the census traps: the two supply ladders, the segmental nerve count of 12, and the flail-chest definition of 2 or more fractures in 2 or more adjacent ribs.',
  ],
  prerequisites: ['anat-the-three-planes-with-the-imaging-correlate'],
  blocks: [
    { kind: 'heading', text: 'The pump and its housing' },
    {
      kind: 'para',
      text:
        'Chapter 1 handed you the planes and the discipline of describing every structure against a fixed reference; chapter 2 walked the upper limb; chapter 3 turns to the thorax, and the thorax announces itself as a housing problem. The heart and the lungs are pumps and bellows, and like every pump they sit inside a housing built to protect them, to hold them in register, and to move with them as they work. That housing is the thoracic wall: bone, cartilage, muscle and membrane arranged as a cage that is rigid enough to be armour and mobile enough to breathe. Every clinical act performed on the chest — auscultating it, percussing it, tapping fluid from it, draining air from it, ventilating through it — is an act performed through this wall, which is why the wall earns its census before the organs it houses do.',
    },
    {
      kind: 'para',
      text:
        'The wall is also a working plane, not mere packaging. Slung between its ribs are 11 intercostal spaces per side, and each space is a working unit with its own muscle layers, its own artery pairs, its own vein and its own nerve, all seated in a fixed order that never varies. Two pieces of craft live on that plane — the needle law for safe insertion, and the triangle of safety for chest drains — and both are pure consequences of the census this lesson counts. So the method is the book’s usual method: count aloud, name the order, and let the procedures fall out of the counts as consequences rather than facts to be memorised.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the wall comes before the lungs',
      text:
        'The chapter could open with the lungs or the heart, and most textbooks make you wait for the wall until the organs demand it. The order here is deliberate. The wall is the one structure every subsequent lesson passes through — the recesses of lesson 3.2 are priced in rib numbers, the mediastinum of lesson 3.3 is bounded by the sternum, the auscultation points of lesson 3.4 are counted down from the sternal angle — so the census you build now is the counting frame the whole chapter borrows. Learn the wall first and every later number lands on a hook you already own.',
    },
    { kind: 'heading', text: 'Twelve pairs, three classes: the rib census' },
    {
      kind: 'para',
      text:
        'Count the cage aloud and the first number is 12: exactly 12 pairs of ribs, one pair per thoracic segment, closing the wall from the vertebral column behind to the sternum in front. The 12 pairs sort into three classes by one question only — how does the rib reach the sternum? The true ribs answer directly: ribs 1 to 7, a total of 7 pairs, each with its own costal cartilage joining it to the sternum, so each carries its own little bridge to the front. The count closes at once: 7 pairs of true ribs, numbered 1 through 7, each reaching the sternum under its own name.',
    },
    {
      kind: 'para',
      text:
        'The false ribs answer indirectly. Ribs 8 to 12 are the false ribs, 5 pairs in all, because their cartilages do not each meet the sternum alone. Within the false class sits a subclass worth naming separately: the floating ribs, 11 and 12, a total of 2 pairs, whose anterior ends never touch the sternum at all — they end free in the muscle of the wall. The remaining false ribs, 8, 9 and 10, reach the sternum by sharing: their 3 cartilages join upward into the shared costal margin, each cartilage climbing to the one above until the chain reaches the 7th cartilage and, through it, the sternum. Count the classes in order — 7 true, 5 false, 2 floating — and the census is complete, because 7 + 5 = 12 and the floating 2 are counted inside the false 5.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The thoracic cage opened flat: 12 rib pairs sorted into 7 true, 5 false and 2 floating, the sternum’s 3 parts, the costal margin built by 3 cartilages joining upward, and the sternal angle at the T4/T5 disc.',
      svg: anat3AFig1({ aria: 'the thoracic cage drawn as twelve rib rows joining the sternum of three parts, coloured by class, with a legend for true false and floating ribs and the sternal angle at the T4 T5 disc' }),
    },
    {
      kind: 'para',
      text:
        'The classes answer how the ribs reach the sternum; a second classification answers how each rib is built. Ribs 3 to 9 — 7 pairs — are the typical ribs, and each repeats one plan: 4 named parts, the head, the neck, the tubercle and the shaft, plus the costal groove running along the shaft’s lower inner border. That groove is the single most clinically load-bearing feature of the whole cage, because it is the shelter in which the intercostal bundle travels; the space it lives in is this lesson’s second half. The remaining 5 pairs — ribs 1, 2, 10, 11, 12 — are the atypical ribs, each departing from the typical plan in its own way. The teaching convention holds them simply as the named exceptions: recognise the list, and accept that the head, neck and tubercle plan does not describe them faithfully.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'thoracic cage', def: 'The bony-cartilaginous housing of the thorax: 12 pairs of ribs, their costal cartilages and the sternum, closed behind by the vertebral column.' },
        { term: 'true rib', def: 'Ribs 1 to 7 — 7 pairs, each reaching the sternum by its own costal cartilage.' },
        { term: 'false rib', def: 'Ribs 8 to 12 — 5 pairs, whose cartilages do not each join the sternum directly; 8, 9 and 10 join the shared costal margin, and 11 and 12 do not reach the sternum at all.' },
        { term: 'floating rib', def: 'Ribs 11 and 12 — 2 pairs inside the false class, with no sternal contact whatsoever.' },
        { term: 'costal cartilage', def: 'The hyaline cartilage bar at each rib’s anterior end that carries it toward the sternum; direct for the true ribs, shared for 8 to 10, absent for the floaters.' },
        { term: 'costal margin', def: 'The shared cartilaginous arch built by 3 cartilages (ribs 8, 9 and 10) joining upward to reach the sternum.' },
      ],
    },
    { kind: 'heading', text: 'The sternum and the angle that counts' },
    {
      kind: 'para',
      text:
        'The sternum is the cage’s anterior keel, and it is a 3-part structure: the manubrium above, the body in the middle, and the xiphoid process below. Count them in order — manubrium, body, xiphoid — because the joints between them are the landmarks the surface of the chest is read by. The manubrium is the broad top plate carrying the clavicles; the body is the long central segment where most costal cartilages land; the xiphoid is the small lower tip that gives the midline its inferior terminus. Three parts, one keel, and the cage’s 7 true rib pairs plus the margin’s 3 shared cartilages all hang off it.',
    },
    {
      kind: 'para',
      text:
        'One joint on that keel outranks all others: the manubriosternal joint, the junction of manubrium and body, which sits at the T4/T5 disc and carries the 2nd rib’s cartilage. This is the sternal angle, and it is the rib-counting landmark of the entire chest wall. The reason is honest and mechanical: the 1st rib hides under the clavicle and cannot be palpated usefully, but the 2nd rib’s cartilage meets the sternum exactly at the angle, a ridge you can feel through the skin in any patient. Find the ridge, and you have found the 2nd rib; count spaces downward from it, and every later landing — drain sites, auscultation points, the recess lines of lesson 3.2 — inherits its number honestly. Above it, the jugular notch sits at the T2/T3 disc level, the cage’s superior midline marker.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The sternal angle',
      text:
        'The sternal angle is the manubriosternal joint — the junction of the sternum’s manubrium and body — lying at the level of the T4/T5 disc and carrying the attachment of the 2nd rib’s costal cartilage. It is the rib-counting landmark of the chest wall: palpate the ridge, name the 2nd rib, and count intercostal spaces downward from it.',
    },
    {
      kind: 'example',
      title: 'Worked example — counting ribs at the bedside from the sternal angle',
      steps: [
        'Place the superior marker first: rest your fingers in the jugular notch, the midline dip at the top of the manubrium, which sits at the T2/T3 disc level.',
        'Slide the fingertips downward along the manubrium until they catch the first transverse ridge — the sternal angle, the manubriosternal joint at the T4/T5 disc.',
        'Name what the ridge carries: the costal cartilage of the 2nd rib meets the sternum exactly here, so the ridge names the 2nd rib without any counting yet.',
        'Count spaces downward from that ridge: the gap below the ridge is the 2nd intercostal space, the next is the 3rd, and so on — each space numbered for the rib above it.',
        'Check the count against a second feel: the 7th cartilage marks the top of the costal margin’s shared arch, a natural point to confirm you have not drifted.',
      ],
      answer: 'The sternal angle at the T4/T5 disc names the 2nd rib, and every intercostal space below is counted downward from that ridge.',
    },
    { kind: 'heading', text: 'The intercostal space: three layers and a housed bundle' },
    {
      kind: 'para',
      text:
        'Now slice the wall at one rib pair and look at the unit that lives between them. Because each side carries 12 ribs, each side carries exactly 11 intercostal spaces — 12 − 1 = 11, one gap per neighbouring pair, each space numbered for the rib above it. The space is the wall’s working unit: it is where the muscle layers run, where the vessels and nerve travel, and where every needle and drain must pass. And the space is the wall’s exam unit too: nearly every chest-wall stem in the clinical register is a question about something that happens inside one of these 11 gaps.',
    },
    {
      kind: 'para',
      text:
        'The space carries 3 muscle layers, named from outside in: the external intercostal, the internal intercostal, and the innermost intercostal. The outer two are the wall’s movers. The external intercostals raise the ribs — the bucket-handle action, each rib swinging up and out like the handle of a bucket as the cage widens on inspiration. The internal intercostals depress them, pulling the handle back down. The innermost intercostal is the deepest layer, and its job is less about moving the cage and more about lining the space: it is the innermost muscular wall of the gap, and its claim on your attention is positional, because it forms one wall of the plane in which the neurovascular bundle travels.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · One intercostal space in section: the 3 muscle layers (external, internal, innermost) with the neurovascular bundle seated between the internal and innermost layers, VAN ordered vein, artery, nerve from superior to inferior.',
      svg: anat3AFig2({ aria: 'a section through one intercostal space showing the rib above with its costal groove, three muscle layer bands named external internal and innermost, and the vein artery and nerve seated between the internal and innermost layers in superior to inferior order' }),
    },
    {
      kind: 'para',
      text:
        'The bundle itself is the space’s tenant, and its address is exact: the neurovascular bundle runs in the costal groove of the rib above, sheltered in the plane between the internal and innermost layers. Its order is VAN — vein, artery, nerve — read from superior to inferior. So in any space, the vein rides highest, tucked safest into the groove; the artery sits below it; and the nerve runs lowest, the most exposed of the three. That vertical order never varies, which is what makes it a law rather than a diagram. Count it aloud — vein, artery, nerve, superior to inferior — until the sequence is a reflex.',
    },
    {
      kind: 'para',
      text:
        'The groove carries a second, smaller tenant as well: the collateral bundle, a second, smaller VAN that runs on the superior border of the rib below. The collateral repeats the main bundle’s order — vein, artery, nerve — but reduced in calibre, hugging the top edge of the floor of the space. Two bundles per space, then: the main VAN in the groove of the rib above, and the collateral VAN on the superior border of the rib below. Hold both addresses at once, because the needle law is priced against them both.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The groove trap',
      text:
        'The reflex error is to slide a needle along the lower border of the rib above — the natural shelf a finger feels first — because that shelf is exactly where the main VAN runs. The costal groove is a shelter for the bundle, not a guide for the needle. Likewise, hugging the upper border of the rib below too closely invites the collateral bundle. The wall’s two bundles own those two addresses; the corridor between them is the needle’s.',
    },
    { kind: 'heading', text: 'The needle law, priced' },
    {
      kind: 'para',
      text:
        'The craft that the space teaches condenses into one sentence: enter just above a rib’s upper edge. That is the needle law of the intercostal plane, and it is a derivation, not a slogan — every clause of it follows from the census already counted. The main bundle lives high, in the groove of the rib above; the collateral lives low, on the superior border of the rib below; and the corridor that touches neither is the narrow band just above the lower rib’s upper edge. A needle walked into that corridor meets muscle and membrane, not vessel and nerve. Figure 3 draws the whole price list in one section: the danger zone in the groove, the collateral on the floor’s edge, and the safe corridor between them.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The needle law in section: the main VAN bundle sheltered in the costal groove of the rib above, the smaller collateral VAN on the superior border of the rib below, and the needle entering just above the lower rib’s upper edge.',
      svg: anat3AFig3({ aria: 'a section of two ribs with the main vein artery and nerve bundle in the groove of the upper rib, a smaller collateral bundle on the superior border of the lower rib, and an arrow showing the needle entering just above the lower rib upper edge' }),
    },
    {
      kind: 'derivation',
      title: 'Why the needle enters above the lower rib’s upper edge',
      statement:
        'Derive the needle law from the bundle addresses instead of memorising it: the safe corridor is whatever space the two bundles leave behind.',
      steps: [
        { label: 'The main bundle', explanation: 'The main VAN runs in the costal groove of the rib above, sheltered between the internal and innermost layers — the entire upper shelf of the space is therefore bundle territory.' },
        { label: 'The order within it', explanation: 'VAN reads vein, artery, nerve from superior to inferior, so the nerve is the lowest and most exposed of the three, and the shelf below the groove is the first structure the nerve would meet.' },
        { label: 'The collateral', explanation: 'A second, smaller VAN runs on the superior border of the rib below, so the floor of the space carries its own smaller bundle hugging the rib’s top edge.' },
        { label: 'The leftover corridor', explanation: 'Between the groove above and the collateral below there remains one band with no bundle in it: the narrow zone just above the upper edge of the lower rib.' },
        { label: 'The law', explanation: 'A needle walked into that band crosses muscle and membrane but no vessel and no nerve — which is why the teaching convention says to enter just above the lower rib’s upper edge.' },
      ],
      result: 'The needle law: enter just above a rib’s upper edge, because the groove shelters the main bundle and the superior border of the rib below carries the collateral.',
    },
    {
      kind: 'formula',
      name: 'The needle law',
      latex: '\\text{safe entry} = \\text{just above the upper edge of the lower rib}',
      note: 'The groove shelters the main VAN; the superior border of the rib below carries the collateral; the corridor between them is the needle’s.',
    },
    {
      kind: 'formula',
      name: 'The space count',
      latex: '12 - 1 = 11',
      note: 'Each side carries 11 intercostal spaces between its 12 ribs, each space numbered for the rib above it.',
    },
    { kind: 'heading', text: 'Two supply ladders and a nerve ladder' },
    {
      kind: 'para',
      text:
        'Every space is served from the front and from the back, and both services run as ladders that close in counts. The anterior ladder begins with the internal thoracic artery, a branch of the subclavian, which descends just lateral to the sternum and gives 2 anterior intercostal arteries per space for spaces 1 to 6 — a total of 12 arteries feeding the upper 6 spaces. The internal thoracic then ends by dividing, and its terminal branch, the musculophrenic artery, carries the anterior supply downward to spaces 7, 8 and 9. The ladder then closes: spaces 10 and 11 have no anterior supply at all. Read the whole ladder as three tiers — 2 per space for 6 spaces, then the terminal branch for 3 spaces, then nothing for 2 spaces — and the arithmetic closes at 9 spaces supplied from the front and 2 waiting for the back.',
    },
    {
      kind: 'para',
      text:
        'The posterior ladder covers exactly what the anterior one cannot. The posterior intercostal arteries arise in two tiers: for spaces 3 to 11 they come from the descending aorta as 9 pairs, one pair per segment; for spaces 1 and 2 they come instead from the costocervical trunk, higher up. Count the coverage — 9 pairs from the aorta plus 2 spaces from the costocervical trunk — and the back supplies all 11 spaces, including the 2 spaces the anterior ladder abandoned. The two ladders are complements, not competitors: where the front thins out, the back is already there.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The two supply ladders: which artery serves which spaces, from which side of the wall.',
      head: ['Spaces', 'Anterior intercostal supply', 'Posterior intercostal supply'],
      rows: [
        ['1 and 2', 'internal thoracic artery, 2 per space', 'costocervical trunk'],
        ['3 to 6', 'internal thoracic artery, 2 per space', 'descending aorta (9 pairs, 3 to 11)'],
        ['7, 8 and 9', 'musculophrenic artery (the terminal branch)', 'descending aorta (9 pairs, 3 to 11)'],
        ['10 and 11', 'no anterior supply', 'descending aorta (9 pairs, 3 to 11)'],
      ],
    },
    {
      kind: 'para',
      text:
        'The nerve ladder closes the census. Each of the 11 spaces carries its own segmental nerve: the intercostal nerves are T1 through T11 — 11 nerves, one per space, each travelling in the VAN position already counted. Below them, T12 does not run in an intercostal space at all: it is the subcostal nerve, running below the 12th rib, and it makes the segmental census 12 nerves in all. One nerve per space, plus one that leaves — that is the wall’s segmental clock, and it is the nerve half of every VAN order you will ever read on this plane.',
    },
    { kind: 'heading', text: 'The wall under load: flail chest and the triangle of safety' },
    {
      kind: 'para',
      text:
        'Push the wall hard enough and the census becomes pathology. Flail chest is the wall’s structural failure, and its definition is a double count: 2 or more fractures in 2 or more adjacent ribs. Both numbers matter, and both are minimums. A single rib broken in two places is painful but stably hinged; a segment needs the second adjacent rib to break before a free-floating panel of wall detaches from the cage. When that panel detaches, the wall’s mechanics invert across it: the intact cage expands on inspiration, but the detached segment — the paradoxical segment — is sucked inward while the rest of the wall moves out, then bulges outward on expiration. The segment flails against the wall’s rhythm, hence the name, and the ventilation cost of that inversion is why the diagnosis is a counting diagnosis: count the fractures, count the adjacent ribs, and the definition either closes or it does not.',
    },
    {
      kind: 'para',
      text:
        'The same wall also prices the safe route in. The triangle of safety is the named patch of lateral chest wall through which a chest drain is conventionally placed, and it is drawn with 3 borders: the lateral border of pectoralis major in front, the anterior border of latissimus dorsi behind, and the horizontal nipple line as the floor, with the apex opening up into the axilla. Inside those 3 borders the drain path is walked exactly as the needle law says: over the top of the upper border of the rib below, never under the rib above. The triangle localises the attempt; the needle law aims it. Together they are the wall’s two procedural gifts, and both are pure census consequences.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The triangle of safety on the lateral chest wall: the 3 borders (lateral border of pectoralis major, anterior border of latissimus dorsi, horizontal nipple line as the floor) with the apex in the axilla and the drain path entering over the top of a rib.',
      svg: anat3AFig4({ aria: 'the lateral chest wall drawn as a panel with a triangle whose apex opens into the axilla, bordered by the lateral border of pectoralis major in front, the anterior border of latissimus dorsi behind and the horizontal nipple line as the floor, with a drain arrow entering the triangle over the top of a rib' }),
    },
    {
      kind: 'derivation',
      title: 'Why the anterior supply ladder closes at none',
      statement:
        'The ladder’s last tier is not an omission but a consequence: the anterior supply stops where its source artery stops.',
      steps: [
        { label: 'The source and its tiers', explanation: 'The internal thoracic artery, a branch of the subclavian, gives 2 anterior intercostal arteries per space for spaces 1 to 6 — 12 arteries — and then divides into its terminal branch, the musculophrenic artery.' },
        { label: 'The terminal branch carries on', explanation: 'The musculophrenic, being the internal thoracic’s terminal branch, carries the anterior supply to spaces 7, 8 and 9, its final three spaces of intercostal territory.' },
        { label: 'A terminal branch cannot follow past its end', explanation: 'Below space 9 the musculophrenic has spent itself, and no anterior source remains, so spaces 10 and 11 receive no anterior intercostal arteries.' },
        { label: 'The back completes the census', explanation: 'The posterior ladder covers all 11 spaces — 9 pairs from the descending aorta for spaces 3 to 11, plus spaces 1 and 2 from the costocervical trunk — so the abandoned 2 spaces are served from behind.' },
        { label: 'The closing count', explanation: '6 + 3 + 2 = 11 spaces, with the last 2 supplied only from the back: the ladder closes honestly because a terminal branch ends where it ends.' },
      ],
      result: 'Spaces 10 and 11 have no anterior supply because the musculophrenic, the anterior ladder’s terminal branch, ends above them; the posterior intercostals carry those spaces alone.',
    },
    {
      kind: 'example',
      title: 'Worked example — reading a flail chest from the mechanism',
      steps: [
        'Take the mechanism: a steer-wheel strike or a crushing blow to the side of the chest loads several ribs at once, so begin the count before any film is seen.',
        'Count the fractures: the definition needs 2 or more fractures, so a single crack in one rib does not close the count.',
        'Count the ribs: the fractures must sit in 2 or more adjacent ribs, because adjacency is what detaches a shared segment of wall rather than leaving each break hinged.',
        'Watch the motion: if the counts close, inspect for the paradoxical segment — a patch of wall sucked inward on inspiration while the surrounding cage expands.',
        'Name the consequence: the paradoxical segment moves against the wall’s rhythm, which is the mechanism by which flail chest derails ventilation.',
      ],
      answer: 'Flail chest = 2 or more fractures in 2 or more adjacent ribs, producing a paradoxical segment that moves inward on inspiration.',
    },
    { kind: 'heading', text: 'Exam corner: the wall as a counted promise' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 all frame the thoracic wall as a counting topic, and the stem shapes are few and honest: a single-best-answer on VAN order and its reason, a needle-placement stem priced against the groove, a supply-ladder stem asking which spaces lack an anterior source, a definition stem on flail chest, and a borders stem on the triangle of safety. Nothing in that register asks for more than this lesson’s census — the honest preparation is drill, not re-reading, and the drill set below grades exactly those shapes.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson claims no particular paper printed any particular stem — the register above is a framing, not a citation. What the framing honestly earns is conversion rate: the wall is one of the few regions where the whole clinical surface reduces to a handful of counted laws, so preparation time converts to marks at a rate few topics match. Rehearse the counts aloud — 12 pairs, 3 classes, 3 parts of sternum, 11 spaces, 3 layers, VAN, 3 borders, 2 or more fractures in 2 or more adjacent ribs — and every stem shape above answers from the same rehearsal.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The wall at a glance: each census, its count and its consequence.',
      head: ['Census', 'Count', 'Consequence it prices'],
      rows: [
        ['rib pairs by class', '7 true, 5 false, 2 floating', 'how the cage closes; the costal margin’s shared arch'],
        ['typical ribs', '7 (ribs 3 to 9), 4 parts + the groove', 'the groove that shelters the bundle'],
        ['sternum parts', 'manubrium, body, xiphoid', 'the sternal angle at the T4/T5 disc counts ribs'],
        ['intercostal spaces per side', '11 (12 − 1)', 'the working unit for needle and drain'],
        ['muscle layers per space', 'external, internal, innermost', 'the plane between internal and innermost houses VAN'],
        ['segmental nerves', 'T1 to T11 + the T12 subcostal = 12', 'one nerve per space, plus one that leaves'],
        ['flail chest', '2 or more fractures in 2 or more adjacent ribs', 'the paradoxical segment'],
        ['triangle of safety', '3 borders', 'the drain path over the top of a rib'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'costal groove', def: 'The channel along the typical rib shaft’s lower inner border; the main neurovascular bundle’s shelter, and the reason the needle law exists.' },
        { term: 'VAN', def: 'The bundle order in the costal groove: vein, artery, nerve from superior to inferior — never varies, in the main bundle or the collateral.' },
        { term: 'collateral bundle', def: 'The second, smaller VAN running on the superior border of the rib below, completing the space’s two bundle addresses.' },
        { term: 'neurovascular plane', def: 'The plane between the internal and innermost intercostal layers in which the bundle travels.' },
        { term: 'triangle of safety', def: 'The lateral chest-wall triangle of 3 borders — lateral border of pectoralis major, anterior border of latissimus dorsi, horizontal nipple line as the floor — through which a chest drain is placed, apex in the axilla.' },
        { term: 'paradoxical segment', def: 'The detached panel of wall in flail chest: 2 or more fractures in 2 or more adjacent ribs, sucked inward on inspiration as the rest of the cage expands.' },
      ],
    },
    {
      kind: 'para',
      text:
        'The wall is now counted from bone to bundle: 12 pairs in 3 classes, a 3-part keel with one counting ridge, 11 spaces per side carrying 3 layers, a VAN order that never varies, two supply ladders that close in counts, a segmental clock of 12 nerves, and the two pieces of craft — the needle law and the triangle of safety — that the counts buy. The next lesson walks through the wall’s inner face: the membrane it carries, the potential space that membrane creates, and the surface lines that make that space predictable — The Pleural Recess and Its Consequences. When lesson 3.2 asks where fluid gathers and where a tap is safe, the answer will be priced in exactly the rib numbers you have just counted.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the wall and the intercostal plane',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the rib census aloud: how many pairs, and how do the three classes divide them?',
              solution: [
                'Setup: the census is a closed count, so recite the totals first and the classes second.',
                'Now give the head count: exactly 12 pairs of ribs, one pair per thoracic segment.',
                'So divide them: true ribs 1 to 7 (7 pairs, each with its own cartilage to the sternum); false ribs 8 to 12 (5 pairs); floating ribs 11 and 12 (2 pairs, no sternal contact at all).',
                'Check the closure: 7 + 5 = 12, and the floating 2 are counted inside the false 5, so nothing is double-counted.',
                'Hence the census is 12 pairs: 7 true, 5 false, 2 floating, with ribs 8, 9 and 10 reaching the sternum via the shared costal margin.',
              ],
              answer: '12 pairs = 7 true (1 to 7) + 5 false (8 to 12), of which 2 floating (11 and 12).',
            },
            {
              q: 'State the VAN law of the intercostal bundle: the order and the direction in which it is read.',
              solution: [
                'Setup: the bundle’s order is a law precisely because its reading direction is fixed.',
                'Now expand the letters: V is the vein, A is the artery, N is the nerve.',
                'So read it superior to inferior: vein, artery, nerve — the vein rides highest in the groove, the artery sits below it, and the nerve runs lowest and most exposed.',
                'Check the address: the whole bundle travels in the costal groove of the rib above, in the plane between the internal and innermost layers.',
                'Hence VAN = vein, artery, nerve, read from superior to inferior, seated in the costal groove.',
              ],
              answer: 'VAN: vein, artery, nerve from superior to inferior, in the costal groove between internal and innermost.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'How many intercostal spaces does each side carry, and how does the count arise?',
              solution: [
                'Setup: the count must be derived from the ribs, not guessed.',
                'Now recall the head count: each side carries 12 ribs, and a space lives between every neighbouring pair.',
                'So subtract: 12 − 1 = 11, one gap per neighbouring pair, each space numbered for the rib above it.',
                'Check the logic: 12 ribs open 11 gaps between them in a row — the first rib pairs with the 2nd, the last gap sits under the 11th rib, and no gap exists below the 12th.',
                'Hence each side carries 11 intercostal spaces, derived as 12 − 1.',
              ],
              answer: '11 intercostal spaces per side, because 12 ribs − 1 = 11.',
            },
            {
              q: 'Name the 3 muscle layers of an intercostal space from outside in, with each layer’s action.',
              solution: [
                'Setup: the layers are named from outside in, and the outer two move the cage.',
                'Now name them: the external intercostal, the internal intercostal, and the innermost intercostal.',
                'So assign the actions: the external intercostals raise the ribs (the bucket-handle action), and the internal intercostals depress them.',
                'Check the deepest layer: the innermost intercostal is the deepest, most sheltered layer, and its role is positional — it forms one wall of the plane in which the bundle travels.',
                'Hence the 3 layers are external (raises, bucket-handle), internal (depresses) and innermost (the bundle’s wall).',
              ],
              answer: 'external intercostal (raises the ribs), internal intercostal (depresses them), innermost intercostal (the deepest layer of the bundle’s plane).',
            },
            {
              q: 'Name the sternum’s 3 parts, and give the joint that counts ribs with its vertebral level and its cargo.',
              solution: [
                'Setup: the keel is a 3-part structure, and one of its joints is the counting landmark.',
                'Now name the parts: the manubrium above, the body in the middle, and the xiphoid process below.',
                'So name the joint: the manubriosternal joint — the sternal angle — sitting at the T4/T5 disc and carrying the 2nd rib’s cartilage.',
                'Check the superior marker: the jugular notch sits at the T2/T3 disc level, above the angle, so the angle remains the joint that names ribs.',
                'Hence manubrium, body, xiphoid — with the sternal angle at the T4/T5 disc carrying the 2nd rib’s cartilage.',
              ],
              answer: 'manubrium, body, xiphoid; the sternal angle at the T4/T5 disc carries the 2nd rib’s cartilage.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Give the anterior intercostal supply tier by tier, with the counts that close it.',
              solution: [
                'Setup: the anterior ladder is a 3-tier ladder, so fix the source artery first.',
                'Now name the source: the internal thoracic artery, a branch of the subclavian, gives 2 anterior intercostal arteries per space for spaces 1 to 6 — 12 arteries.',
                'So follow the terminal branch: the internal thoracic ends by dividing, and its terminal branch, the musculophrenic artery, carries the supply to spaces 7, 8 and 9.',
                'Check the closure: a terminal branch ends where it ends, so spaces 10 and 11 receive no anterior supply at all.',
                'Hence the ladder: 2 per space for spaces 1 to 6, the musculophrenic for 7 to 9, and nothing for 10 and 11.',
              ],
              figures: [
                {
                  caption: 'The anterior supply ladder: 2 arteries per space for spaces 1 to 6, the musculophrenic terminal branch for spaces 7 to 9, and none for spaces 10 and 11.',
                  svg: anat3ASol2({ aria: 'a three tier ladder diagram with the internal thoracic artery feeding spaces 1 to 6 with two arteries per space, the musculophrenic terminal branch feeding spaces 7 to 9, and no anterior source for spaces 10 and 11' }),
                },
              ],
              answer: 'spaces 1 to 6: 2 per space from the internal thoracic; spaces 7 to 9: the musculophrenic (its terminal branch); spaces 10 and 11: none.',
            },
            {
              q: 'Give the posterior intercostal supply tier by tier, and show the coverage closes at 11.',
              solution: [
                'Setup: the posterior ladder must cover what the anterior ladder cannot, so count its two tiers.',
                'Now name the lower tier: for spaces 3 to 11 the posterior intercostal arteries arise from the descending aorta as 9 pairs, one pair per segment.',
                'So name the upper tier: for spaces 1 and 2 the supply comes instead from the costocervical trunk, higher up.',
                'Check the coverage: 9 pairs from the aorta plus 2 spaces from the costocervical trunk = 11 spaces, the whole wall supplied from behind.',
                'Hence spaces 3 to 11 from the descending aorta (9 pairs) and spaces 1 and 2 from the costocervical trunk, closing at all 11 spaces.',
              ],
              answer: 'spaces 3 to 11: 9 pairs from the descending aorta; spaces 1 and 2: the costocervical trunk; coverage = 11.',
            },
            {
              q: 'Which ribs are typical and which are atypical, and what 4 named parts does the typical rib carry?',
              solution: [
                'Setup: the classification splits the 12 pairs by build, so fix both lists first.',
                'Now give the typical list: ribs 3 to 9 — 7 pairs — each repeating one plan.',
                'So give the atypical list: ribs 1, 2, 10, 11, 12 — 5 pairs — each departing from the plan, held by the teaching convention as the named exceptions.',
                'Check the parts: the typical rib carries 4 named parts — head, neck, tubercle and shaft — plus the costal groove on the shaft’s lower inner border.',
                'Hence typical = ribs 3 to 9 with head, neck, tubercle, shaft + the groove; atypical = ribs 1, 2, 10, 11, 12.',
              ],
              answer: 'typical: ribs 3 to 9 (head, neck, tubercle, shaft + the groove); atypical: ribs 1, 2, 10, 11, 12.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Walk the nerve ladder of the wall: which nerves serve it, and what is the segmental total?',
              solution: [
                'Setup: the nerve ladder mirrors the spaces, so count one nerve per gap first.',
                'Now climb the ladder: the intercostal nerves are T1 through T11, one nerve running in each of the 11 spaces, each occupying the N of the VAN order.',
                'So account for the last segment: T12 runs in no intercostal space — it is the subcostal nerve, travelling below the 12th rib.',
                'Check the total: 11 intercostal nerves plus the T12 subcostal = 12 segmental nerves serving the wall.',
                'Hence T1 to T11 as intercostals, plus the T12 subcostal, for a segmental census of 12.',
              ],
              figures: [
                {
                  caption: 'The nerve ladder: T1 to T11 each running an intercostal space, and the T12 subcostal below them, for 12 segmental nerves.',
                  svg: anat3ASol3({ aria: 'a vertical ladder of twelve rows from T1 to T11 each labelled as an intercostal nerve of its space, and a final row for the T12 subcostal nerve below the 11th space' }),
                },
              ],
              answer: 'T1 to T11 = 11 intercostal nerves, plus the T12 subcostal = 12 segmental nerves.',
            },
            {
              q: 'Define flail chest, and explain why the detached segment moves paradoxically.',
              solution: [
                'Setup: the definition is a double count, so state both numbers before the mechanics.',
                'Now count: flail chest is 2 or more fractures in 2 or more adjacent ribs — both minimums must be met.',
                'So explain the detachment: the double count is what frees a shared panel of wall from the cage; a single rib broken twice stays hinged, but the second adjacent rib breaks the panel free.',
                'Check the motion: on inspiration the intact cage expands, but the freed segment — the paradoxical segment — is sucked inward, and it bulges outward on expiration, moving against the wall’s rhythm.',
                'Hence flail chest = 2 or more fractures in 2 or more adjacent ribs, producing a paradoxical segment that inverts the wall’s motion.',
              ],
              figures: [
                {
                  caption: 'The flail paradox: on inspiration the wall expands outward while the broken segment between the fractures is sucked inward.',
                  svg: anat3ASol1({ aria: 'a rib arc with a broken segment sagging inward between two fracture marks, wall expansion arrows pointing outward on both sides and an arrow showing the segment sucked inward on inspiration' }),
                },
              ],
              answer: '2 or more fractures in 2 or more adjacent ribs → the paradoxical segment, sucked inward on inspiration.',
            },
            {
              q: 'In one intercostal space, where exactly does the needle enter, and which two bundle addresses does it avoid?',
              solution: [
                'Setup: the needle law is a corridor between two addresses, so name the addresses first.',
                'Now name the upper address: the main VAN runs in the costal groove of the rib above, sheltered between internal and innermost — so the shelf under the rib above is bundle territory.',
                'So name the lower address: the collateral bundle, a smaller VAN, runs on the superior border of the rib below.',
                'Check the corridor: the band that touches neither address is just above the lower rib’s upper edge — muscle and membrane, no vessel and no nerve.',
                'Hence the needle enters just above the upper edge of the lower rib, avoiding the groove of the rib above and the collateral on the rib below.',
              ],
              answer: 'just above the upper edge of the lower rib — avoiding the main VAN in the groove above and the collateral on the superior border below.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Draw the triangle of safety from memory: name its 3 borders, its apex, and the rule the drain follows inside it.',
              solution: [
                'Setup: the triangle is a localisation device, so draw the borders before any arrow.',
                'Now place the 3 borders: the lateral border of pectoralis major in front, the anterior border of latissimus dorsi behind, and the horizontal nipple line as the floor.',
                'So mark the apex: the triangle opens upward into the axilla, which is why its apex sits there rather than pointing down.',
                'Check the path: inside the triangle, the drain walks exactly as the needle law says — over the top of the upper border of the rib below, never under the rib above.',
                'Hence the triangle of safety = 3 borders (pectoralis major’s lateral border, latissimus dorsi’s anterior border, the nipple line floor), apex in the axilla, drain over the top of a rib.',
              ],
              answer: 'lateral border of pectoralis major + anterior border of latissimus dorsi + horizontal nipple line as floor; apex in the axilla; drain over the top of a rib.',
            },
            {
              q: 'A colleague inserts a drain needle by sliding along the lower border of the rib above. Repair the technique and price the cost of the error.',
              solution: [
                'Setup: the error is an address error, so name the address the colleague has chosen.',
                'Now name it: the lower border of the rib above is the costal groove — the exact shelter of the main VAN bundle.',
                'So repair it: re-walk the needle to the corridor just above the upper edge of the rib below, where the two bundle addresses leave a bundle-free band.',
                'Check the second address: do not over-correct downward, because hugging the superior border of the rib below invites the smaller collateral VAN.',
                'Hence the repair is enter just above the lower rib’s upper edge; the cost of the original error is striking vein, artery or nerve in the groove.',
              ],
              answer: 'enter just above the upper edge of the rib below; the groove along the rib above houses the main VAN and must not be the needle’s shelf.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove from the primitives that the two supply ladders together cover all 11 intercostal spaces.',
              solution: [
                'Setup: a proof lays the tiers side by side and shows the union closes, so list the anterior tiers first.',
                'Now count the front: 2 arteries per space for spaces 1 to 6 (12 arteries), then the musculophrenic — the internal thoracic’s terminal branch — for spaces 7, 8 and 9, and nothing for spaces 10 and 11.',
                'So bring the back: the descending aorta gives 9 pairs of posterior intercostals for spaces 3 to 11, and the costocervical trunk covers spaces 1 and 2.',
                'Check the union: the front supplies 9 spaces (1 to 9), the back supplies 11 (1 to 11), so every space is covered and the 2 spaces the front abandoned (10 and 11) are served from behind alone.',
                'Hence the two ladders close the census: 6 + 3 + 2 = 11 spaces anteriorly accounted, 9 + 2 = 11 posteriorly, with no space unserved.',
              ],
              answer: 'anterior: spaces 1 to 9 supplied, 10 and 11 none; posterior: all 11 spaces; the union covers all 11.',
            },
            {
              q: 'Derive the needle law from the two bundle addresses and the VAN order, without quoting it as a slogan.',
              solution: [
                'Setup: a derivation shows the safe corridor is the space the bundles leave behind, so fix both addresses first.',
                'Now fix the upper address: the main VAN — vein, artery, nerve from superior to inferior — runs in the costal groove of the rib above between internal and innermost, so everything under the upper rib is bundle territory.',
                'So fix the lower address: the collateral, a smaller VAN, runs on the superior border of the rib below, so the floor’s top edge is bundle territory too.',
                'Check the subtraction: what remains is the narrow band just above the upper edge of the lower rib — a corridor crossing muscle and membrane but neither bundle.',
                'Hence the needle law follows: enter just above the lower rib’s upper edge, because the groove shelters the main bundle and the collateral owns the rib below’s superior border.',
              ],
              answer: 'the safe corridor = the band between the groove (above) and the collateral (below): enter just above the lower rib’s upper edge.',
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
          q: 'Within the costal groove, the neurovascular bundle reads, from superior to inferior:',
          options: [
            'vein, artery, nerve',
            'nerve, artery, vein',
            'artery, nerve, vein',
            'artery, vein, nerve',
            'vein, nerve, artery',
          ],
          answer: 0,
          explain:
            'The bundle order is VAN — vein, artery, nerve — read from superior to inferior, seated in the costal groove between the internal and innermost layers: option (a). Why each wrong option fails: (b) reverses the order, which would make the nerve safest rather than most exposed; (c) promotes the artery above the vein, an order no space in the wall shows; (d) buries the nerve in the middle, contradicting the reason the needle law exists — the nerve runs lowest and is the first structure a misplaced needle meets; (e) swaps the artery and nerve, which would reorder the collateral too, and the collateral repeats the same VAN sequence. Only (a) matches the order the wall repeats in both bundles.',
        },
        {
          q: 'For a needle inserted into an intercostal space, the teaching convention is to enter:',
          options: [
            'just above the upper edge of the rib below',
            'just below the lower border of the rib above, inside its costal groove',
            'through the middle of the space, aimed at the bundle',
            'along the superior border of the rib below, hugging the collateral bundle',
            'anywhere in the space, because the bundles are too small to matter',
          ],
          answer: 0,
          explain:
            'The needle law says enter just above the upper edge of the lower rib — the one band the two bundle addresses leave free: option (a). Why each wrong option fails: (b) walks the needle onto the main VAN’s own shelf, because the costal groove of the rib above is precisely where the bundle is sheltered; (c) aims at the bundle by steering for the middle of the space, where the nerve, the lowest and most exposed element, can be met; (d) invites the collateral bundle, the second smaller VAN running on the superior border of the rib below; (e) ignores the wall’s fixed addresses, and no part of the craft treats the bundles as negligible. Only (a) threads the corridor between the groove above and the collateral below.',
        },
        {
          q: 'The typical ribs are:',
          options: [
            'ribs 1 to 7, each reaching the sternum by its own cartilage',
            'ribs 3 to 9, each carrying head, neck, tubercle, shaft and the costal groove',
            'ribs 8 to 12, the false class',
            'ribs 2 to 10, the mid-cage group',
            'ribs 1, 2, 10, 11 and 12, the named exceptions',
          ],
          answer: 1,
          explain:
            'The typical ribs are ribs 3 to 9 — 7 pairs — and each repeats one plan: the head, the neck, the tubercle and the shaft, plus the costal groove on the shaft’s lower inner border: option (b). Why each wrong option fails: (a) lists the true ribs — a sternal-reach classification, not a build classification; (c) lists the false ribs, again the sternal-reach class and one that contains the atypical 11 and 12; (d) invents a group the cage does not teach; (e) is the atypical list — the exceptions, not the pattern. Only (b) gives the build-defined set whose members all follow the 4-part plan plus the groove.',
        },
        {
          q: 'Spaces 10 and 11 of each side:',
          options: [
            'receive 2 anterior intercostal arteries per space from the internal thoracic artery',
            'receive their anterior supply from the musculophrenic artery',
            'receive anterior supply directly from the descending aorta',
            'receive anterior supply from the costocervical trunk',
            'have no anterior intercostal supply; the posterior intercostals serve them alone',
          ],
          answer: 4,
          explain:
            'The anterior ladder closes at none: the internal thoracic supplies spaces 1 to 6, its terminal branch the musculophrenic carries spaces 7 to 9, and spaces 10 and 11 receive no anterior supply — the posterior intercostals from the descending aorta serve them: option (e). Why each wrong option fails: (a) prices the first tier, spaces 1 to 6, not the last two; (b) prices the middle tier, spaces 7 to 9; (c) misassigns the descending aorta to the anterior ladder — it is the posterior source for spaces 3 to 11; (d) misassigns the costocervical trunk, which covers spaces 1 and 2 posteriorly. Only (e) closes the ladder honestly: a terminal branch ends where it ends.',
        },
        {
          q: 'Flail chest is defined as:',
          options: [
            'a single rib fractured in 2 places',
            '2 fractures anywhere on the cage, rib positions irrelevant',
            '2 or more fractures in 2 or more adjacent ribs, producing a paradoxical segment',
            'a sternal fracture with paradoxical breathing',
            '3 or more fractures confined to a single rib',
          ],
          answer: 2,
          explain:
            'Flail chest is a double count: 2 or more fractures in 2 or more adjacent ribs, and the freed panel moves as the paradoxical segment, sucked inward on inspiration as the rest of the cage expands: option (c). Why each wrong option fails: (a) breaks one rib only — such a segment stays hinged to the cage and no panel detaches; (b) drops adjacency, which is the clause that frees a shared panel rather than leaving separate hinges; (d) relocates the failure to the sternum, which is not the definition the wall teaches; (e) triples the fracture count on a single rib, still one rib and still hinged. Only (c) meets both minimums and names the motion the double count buys.',
        },
      ],
    },
  ],
}
