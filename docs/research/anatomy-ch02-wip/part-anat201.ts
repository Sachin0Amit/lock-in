import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 2.1 · The Plexus Walked Once — seat 12-a
   Vivid palette + svg helpers, all prefixed anat2A (collision-safe).
   ================================================================ */

const anat2APAL = {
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

const anat2AFONT = 'system-ui, sans-serif'

function anat2ASvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat2AFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat2APAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat2ATxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat2APAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat2ALine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat2ADot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat2AArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat2ABadge(cx: number, cy: number, s: string): string {
  return (
    `<circle cx="${cx}" cy="${cy}" r="12" fill="${anat2APAL.tintB}" stroke="${anat2APAL.conn}" stroke-width="1.6"/>` +
    anat2ATxt(cx, cy + 4.2, s, { size: 12, fill: anat2APAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

function anat2ABox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat2AFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 300
  const p: string[] = []
  p.push(anat2ATxt(360, 28, 'the brachial plexus walked once · the 5 · 3 · 6 · 3 · 5 ladder', { size: 15, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // five landing columns
  const cols = [
    { x: 18, head: 'ROOTS · 5', lines: ['C5', 'C6', 'C7', 'C8', 'T1'], badge: '5' },
    { x: 158, head: 'TRUNKS · 3', lines: ['upper (C5 + C6)', 'middle (C7)', 'lower (C8 + T1)'], badge: '3' },
    { x: 298, head: 'DIVISIONS · 6', lines: ['3 anterior', '3 posterior', 'behind the clavicle'], badge: '6' },
    { x: 438, head: 'CORDS · 3', lines: ['lateral', 'posterior', 'medial'], badge: '3' },
    { x: 578, head: 'BRANCHES · 5', lines: ['musculocutaneous', 'axillary', 'radial', 'median', 'ulnar'], badge: '5' },
  ]
  for (const c of cols) {
    p.push(anat2ABox(c.x, 70, 116, 150, anat2APAL.white, anat2APAL.structure, 2))
    const cx = c.x + 58
    p.push(anat2ATxt(cx, 62, c.head, { size: 11, anchor: 'middle', bold: true, fill: anat2APAL.tealInk }))
    p.push(anat2ABadge(cx, 92, c.badge))
    const sizes = c.lines.length === 5 ? 10.5 : 11
    const y0 = c.lines.length === 5 ? 122 : 130
    const step = c.lines.length === 5 ? 17 : 24
    for (let i = 0; i < c.lines.length; i++) {
      p.push(anat2ATxt(cx, y0 + i * step, c.lines[i], { size: sizes, anchor: 'middle', fill: anat2APAL.ink }))
    }
  }
  // linking arrows
  for (const xa of [138, 278, 418, 558]) {
    p.push(anat2AArrow(xa, 145, xa + 18, 145, anat2APAL.conn, 2))
  }
  p.push(anat2ATxt(360, 252, 'count the landings: 5 roots, 3 trunks, 6 divisions, 3 cords, 5 terminal branches', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ATxt(360, 274, 'one walk, five named landings · MARMU waits at the far end', { size: 11, anchor: 'middle', fill: anat2APAL.mid }))
  return anat2ASvg(W, H, aria, p.join(''))
}

function anat2AFig2({ aria }: { aria: string }): string {
  const W = 640
  const H = 380
  const p: string[] = []
  p.push(anat2ATxt(320, 28, 'roots to trunks · where the 5 fibres first regroup', { size: 15, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // root stubs
  const roots = [
    { n: 'C5', cy: 70 },
    { n: 'C6', cy: 110 },
    { n: 'C7', cy: 150 },
    { n: 'C8', cy: 190 },
    { n: 'T1', cy: 230 },
  ]
  for (const r of roots) {
    p.push(anat2ABox(40, r.cy - 14, 64, 28, anat2APAL.tintA, anat2APAL.conn, 1.6))
    p.push(anat2ATxt(72, r.cy + 4.5, r.n, { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  }
  // upper trunk: C5 + C6 fuse at Erb's point
  p.push(anat2ALine(104, 70, 233, 89, anat2APAL.structure, 2.2))
  p.push(anat2ALine(104, 110, 233, 95, anat2APAL.structure, 2.2))
  p.push(anat2ADot(240, 92, 7, anat2APAL.tintB, anat2APAL.accent))
  p.push(anat2ATxt(240, 44, 'Erb’s point', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.warn }))
  p.push(anat2ATxt(240, 128, 'the C5 + C6 junction = the upper trunk', { size: 10.5, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2AArrow(248, 92, 296, 92, anat2APAL.structure, 2.2))
  // middle trunk
  p.push(anat2AArrow(104, 150, 296, 190, anat2APAL.structure, 2.2))
  // lower trunk junction
  p.push(anat2ALine(104, 190, 233, 237, anat2APAL.structure, 2.2))
  p.push(anat2ALine(104, 230, 233, 243, anat2APAL.structure, 2.2))
  p.push(anat2ADot(240, 240, 5, anat2APAL.white, anat2APAL.structure))
  p.push(anat2AArrow(248, 240, 296, 240, anat2APAL.structure, 2.2))
  // trunk boxes
  p.push(anat2ABox(300, 70, 180, 44, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(390, 96, 'upper trunk (C5 + C6)', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(300, 170, 180, 44, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(390, 196, 'middle trunk (C7)', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(300, 218, 180, 44, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(390, 244, 'lower trunk (C8 + T1)', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(320, 310, '3 trunks from 5 roots: two fuse, one continues alone, two fuse', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ATxt(320, 332, 'each root is named by the vertebra it leaves · the trunks carry them onward', { size: 11, anchor: 'middle', fill: anat2APAL.mid }))
  return anat2ASvg(W, H, aria, p.join(''))
}

function anat2AFig3({ aria }: { aria: string }): string {
  const W = 700
  const H = 380
  const p: string[] = []
  p.push(anat2ATxt(350, 28, 'the divisions · the sorting yard behind the clavicle', { size: 15, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // trunk boxes on the left
  p.push(anat2ABox(30, 60, 130, 40, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(95, 84, 'upper trunk', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(30, 170, 130, 40, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(95, 194, 'middle trunk', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(30, 280, 130, 40, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(95, 304, 'lower trunk', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // division nodes
  const nodes = [
    { cx: 250, cy: 56, kind: 'anterior' },
    { cx: 250, cy: 104, kind: 'posterior' },
    { cx: 250, cy: 166, kind: 'anterior' },
    { cx: 250, cy: 214, kind: 'posterior' },
    { cx: 250, cy: 276, kind: 'anterior' },
    { cx: 250, cy: 324, kind: 'posterior' },
  ]
  p.push(anat2AArrow(160, 80, 240, 57, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(160, 80, 240, 103, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(160, 190, 240, 167, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(160, 190, 240, 213, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(160, 300, 240, 277, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(160, 300, 240, 323, anat2APAL.conn, 1.8))
  for (const n of nodes) {
    const stroke = n.kind === 'anterior' ? anat2APAL.teal : anat2APAL.accent
    p.push(anat2ADot(n.cx, n.cy, 9, anat2APAL.white, stroke))
    const labelFill = n.kind === 'anterior' ? anat2APAL.tealInk : anat2APAL.accent
    p.push(anat2ATxt(266, n.cy + 4, n.kind, { size: 11, anchor: 'start', fill: labelFill, bold: true }))
  }
  // register panels
  p.push(anat2ABox(430, 70, 250, 100, anat2APAL.tintA, anat2APAL.conn, 2))
  p.push(anat2ATxt(555, 108, 'the anterior register', { size: 13, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(555, 130, 'the flexor compartments', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ATxt(555, 150, 'the 3 anterior divisions land here', { size: 10.5, anchor: 'middle', fill: anat2APAL.mid }))
  p.push(anat2ABox(430, 210, 250, 100, anat2APAL.tintB, anat2APAL.structure, 2))
  p.push(anat2ATxt(555, 248, 'the posterior register', { size: 13, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(555, 270, 'the extensor compartments', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ATxt(555, 290, 'the 3 posterior divisions land here', { size: 10.5, anchor: 'middle', fill: anat2APAL.mid }))
  // arrows into the registers
  p.push(anat2AArrow(260, 56, 426, 105, anat2APAL.teal, 1.8))
  p.push(anat2AArrow(260, 166, 426, 115, anat2APAL.teal, 1.8))
  p.push(anat2AArrow(260, 276, 426, 125, anat2APAL.teal, 1.8))
  p.push(anat2AArrow(260, 104, 426, 235, anat2APAL.accent, 1.8))
  p.push(anat2AArrow(260, 214, 426, 250, anat2APAL.accent, 1.8))
  p.push(anat2AArrow(260, 324, 426, 265, anat2APAL.accent, 1.8))
  p.push(anat2ATxt(350, 366, '3 trunks × 2 = 6 divisions · 3 anterior for flexors, 3 posterior for extensors', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  return anat2ASvg(W, H, aria, p.join(''))
}

function anat2AFig4({ aria }: { aria: string }): string {
  const W = 680
  const H = 460
  const p: string[] = []
  p.push(anat2ATxt(340, 28, 'the second part of the axillary artery names the 3 cords', { size: 15, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // posterior cord (behind the artery, drawn above)
  p.push(anat2ABox(280, 40, 120, 52, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(340, 60, 'posterior cord', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(340, 78, '(behind the artery)', { size: 10.5, anchor: 'middle', fill: anat2APAL.tealInk }))
  // artery (r grown to 55 so the 'axillary artery' label fits fully inside the ring)
  p.push(anat2ADot(340, 220, 55, anat2APAL.white, anat2APAL.structure))
  p.push(anat2ATxt(340, 214, 'axillary artery', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.structure }))
  p.push(anat2ATxt(340, 234, 'second part', { size: 10.5, anchor: 'middle', fill: anat2APAL.tealInk }))
  // lateral + medial cords
  p.push(anat2ABox(60, 190, 120, 60, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(120, 216, 'lateral cord', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(120, 236, '(lateral to it)', { size: 10.5, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ABox(500, 190, 120, 60, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(560, 216, 'medial cord', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(560, 236, '(medial to it)', { size: 10.5, anchor: 'middle', fill: anat2APAL.tealInk }))
  // dashed position ties to the artery
  p.push(anat2ALine(340, 92, 340, 160, anat2APAL.conn, 1.4, '5 4'))
  p.push(anat2ALine(180, 220, 280, 220, anat2APAL.conn, 1.4, '5 4'))
  p.push(anat2ALine(500, 220, 400, 220, anat2APAL.conn, 1.4, '5 4'))
  // the M: two median roots crossing in front of the artery
  p.push(anat2AArrow(180, 210, 333, 318, anat2APAL.accent, 2.2))
  p.push(anat2AArrow(500, 210, 347, 318, anat2APAL.accent, 2.2))
  p.push(anat2ATxt(240, 244, 'lateral root', { size: 11, anchor: 'middle', fill: anat2APAL.accent, bold: true }))
  p.push(anat2ATxt(440, 244, 'medial root', { size: 11, anchor: 'middle', fill: anat2APAL.accent, bold: true }))
  p.push(anat2ADot(340, 320, 7, anat2APAL.white, anat2APAL.structure))
  p.push(anat2AArrow(340, 327, 340, 356, anat2APAL.structure, 2))
  p.push(anat2ATxt(340, 376, 'median', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(340, 398, 'the 2 roots cross in front of the artery as an M', { size: 11.5, anchor: 'middle', fill: anat2APAL.tealInk }))
  // terminals leaving: radial + axillary from the posterior cord
  p.push(anat2AArrow(280, 58, 216, 58, anat2APAL.conn, 2))
  p.push(anat2ATxt(208, 62, 'radial', { size: 12.5, anchor: 'end', bold: true, fill: anat2APAL.ink }))
  p.push(anat2AArrow(400, 58, 464, 58, anat2APAL.conn, 2))
  p.push(anat2ATxt(472, 62, 'axillary', { size: 12.5, anchor: 'start', bold: true, fill: anat2APAL.ink }))
  // musculocutaneous (most lateral) + ulnar (most medial)
  p.push(anat2AArrow(120, 250, 120, 296, anat2APAL.conn, 2))
  p.push(anat2ATxt(120, 314, 'musculocutaneous', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(120, 332, '(most lateral)', { size: 10.5, anchor: 'middle', fill: anat2APAL.mid }))
  p.push(anat2AArrow(560, 250, 560, 296, anat2APAL.conn, 2))
  p.push(anat2ATxt(560, 314, 'ulnar', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(560, 332, '(most medial)', { size: 10.5, anchor: 'middle', fill: anat2APAL.mid }))
  p.push(anat2ATxt(340, 440, 'MARMU order around the vessel: musculocutaneous · axillary · radial · median · ulnar', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  return anat2ASvg(W, H, aria, p.join(''))
}

function anat2AFig5({ aria }: { aria: string }): string {
  const W = 720
  const H = 340
  const p: string[] = []
  p.push(anat2ATxt(360, 28, 'the cord to branch ledger · 3 cords, each naming exactly 2 outputs', { size: 15, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // cord boxes
  p.push(anat2ABox(40, 87, 130, 46, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(105, 114, 'lateral cord', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(40, 157, 130, 46, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(105, 184, 'posterior cord', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(40, 227, 130, 46, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(105, 254, 'medial cord', { size: 12.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // terminal boxes
  p.push(anat2ABox(540, 70, 150, 34, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(615, 91, 'musculocutaneous', { size: 11, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(540, 110, 150, 34, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(615, 131, 'axillary', { size: 11, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(540, 150, 150, 34, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(615, 171, 'radial', { size: 11, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(540, 195, 150, 44, anat2APAL.tintB, anat2APAL.accent, 2.2))
  p.push(anat2ATxt(615, 212, 'median', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ATxt(615, 230, '2 roots', { size: 10, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ABox(540, 240, 150, 34, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(615, 261, 'ulnar', { size: 11, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  // ledger arrows
  p.push(anat2AArrow(170, 100, 536, 87, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(170, 120, 536, 212, anat2APAL.accent, 2.2))
  p.push(anat2ATxt(240, 130, 'lateral root', { size: 10.5, anchor: 'middle', fill: anat2APAL.accent, bold: true }))
  p.push(anat2AArrow(170, 170, 536, 127, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(170, 190, 536, 167, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(170, 240, 536, 222, anat2APAL.accent, 2.2))
  p.push(anat2ATxt(300, 226, 'medial root', { size: 10.5, anchor: 'middle', fill: anat2APAL.accent, bold: true }))
  p.push(anat2AArrow(170, 260, 536, 257, anat2APAL.conn, 1.8))
  p.push(anat2ATxt(360, 316, '6 named contributions build the 5 terminal branches · only the median has 2 roots', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  return anat2ASvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat2ASol1({ aria }: { aria: string }): string {
  const W = 520
  const H = 260
  const p: string[] = []
  p.push(anat2ATxt(260, 26, 'deduction map · every cord names exactly 2 outputs', { size: 13, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(40, 55, 110, 30, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(95, 75, 'lateral cord', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(40, 105, 110, 30, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(95, 125, 'posterior cord', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(40, 155, 110, 30, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(95, 175, 'medial cord', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(360, 41, 150, 28, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(435, 59, 'musculocutaneous', { size: 10.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(360, 81, 150, 28, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(435, 99, 'axillary', { size: 10.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(360, 121, 150, 28, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(435, 139, 'radial', { size: 10.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(360, 161, 150, 28, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(435, 179, 'median', { size: 10.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(360, 201, 150, 28, anat2APAL.tintA, anat2APAL.conn, 1.6))
  p.push(anat2ATxt(435, 219, 'ulnar', { size: 10.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2AArrow(150, 62, 356, 55, anat2APAL.grid, 1.6))
  p.push(anat2AArrow(150, 78, 356, 175, anat2APAL.grid, 1.6))
  p.push(anat2AArrow(150, 112, 356, 95, anat2APAL.accent, 2.2))
  p.push(anat2AArrow(150, 128, 356, 135, anat2APAL.accent, 2.2))
  p.push(anat2AArrow(150, 162, 356, 175, anat2APAL.grid, 1.6))
  p.push(anat2AArrow(150, 178, 356, 215, anat2APAL.grid, 1.6))
  p.push(anat2ATxt(260, 250, 'so the radial is a posterior cord branch (with the axillary)', { size: 12, anchor: 'middle', bold: true, fill: anat2APAL.accent }))
  return anat2ASvg(W, H, aria, p.join(''))
}

function anat2ASol2({ aria }: { aria: string }): string {
  const W = 520
  const H = 240
  const p: string[] = []
  p.push(anat2ATxt(260, 26, 'counting the divisions · 3 trunks × 2 = 6', { size: 13, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2ABox(40, 75, 120, 34, anat2APAL.white, anat2APAL.structure, 2))
  p.push(anat2ATxt(100, 96, 'upper trunk', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  p.push(anat2AArrow(160, 86, 228, 62, anat2APAL.conn, 1.8))
  p.push(anat2AArrow(160, 98, 228, 122, anat2APAL.conn, 1.8))
  p.push(anat2ABox(240, 48, 110, 30, anat2APAL.tintA, anat2APAL.teal, 1.8))
  p.push(anat2ATxt(295, 68, 'anterior', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.tealInk }))
  p.push(anat2ABox(240, 107, 110, 30, anat2APAL.tintB, anat2APAL.accent, 1.8))
  p.push(anat2ATxt(295, 127, 'posterior', { size: 11.5, anchor: 'middle', bold: true, fill: anat2APAL.accent }))
  p.push(anat2ATxt(295, 160, 'every trunk does the same split', { size: 11, anchor: 'middle', fill: anat2APAL.tealInk }))
  p.push(anat2ATxt(430, 92, '3 × 2 = 6', { size: 16, anchor: 'middle', bold: true, fill: anat2APAL.accent }))
  p.push(anat2ATxt(430, 118, '3 anterior + 3 posterior', { size: 11.5, anchor: 'middle', fill: anat2APAL.ink }))
  p.push(anat2ATxt(430, 138, 'the 6 landings of the walk', { size: 10.5, anchor: 'middle', fill: anat2APAL.mid }))
  p.push(anat2ATxt(260, 212, '6 divisions: 3 to the flexor register, 3 to the extensor register', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  return anat2ASvg(W, H, aria, p.join(''))
}

function anat2ASol3({ aria }: { aria: string }): string {
  const W = 620
  const H = 210
  const p: string[] = []
  p.push(anat2ATxt(310, 26, 'walking one fibre · from the C7 root to the median', { size: 13, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  const boxes = [
    { x: 14, label: 'C7 root' },
    { x: 136, label: 'middle trunk' },
    { x: 258, label: 'anterior division' },
    { x: 380, label: 'lateral cord' },
    { x: 502, label: 'median' },
  ]
  for (const b of boxes) {
    p.push(anat2ABox(b.x, 68, 100, 32, anat2APAL.white, anat2APAL.structure, 2))
    p.push(anat2ATxt(b.x + 50, 88, b.label, { size: 10.5, anchor: 'middle', bold: true, fill: anat2APAL.ink }))
  }
  for (const xa of [114, 236, 358, 480]) {
    p.push(anat2AArrow(xa, 84, xa + 18, 84, anat2APAL.conn, 2))
  }
  const stages = [
    { x: 64, label: 'root' },
    { x: 186, label: 'trunk' },
    { x: 308, label: 'division' },
    { x: 430, label: 'cord' },
    { x: 552, label: 'terminal' },
  ]
  for (const s of stages) {
    p.push(anat2ATxt(s.x, 124, s.label, { size: 10, anchor: 'middle', fill: anat2APAL.tealInk }))
  }
  p.push(anat2ATxt(310, 172, 'the anterior division feeds the flexor register · the median later gathers its medial root too', { size: 12, anchor: 'middle', fill: anat2APAL.tealInk }))
  return anat2ASvg(W, H, aria, p.join(''))
}

export const lessonAnat201: Lesson = {
  id: 'anat-the-plexus-walked-once',
  number: '2.1',
  title: 'The Plexus Walked Once',
  concepts: [
    'brachial plexus',
    'roots trunks divisions cords branches',
    'Erb’s point',
    'MARMU terminal branches',
    'anterior and posterior divisions',
    'axillary artery second part',
  ],
  objectives: [
    'Walk the brachial plexus once, out loud, in the 5-3-6-3-5 order without a diagram.',
    'Name the composition of each trunk and mark Erb’s point as the C5 + C6 junction.',
    'Use the axillary artery’s second part as the datum that names the 3 cords and orders the 5 terminal branches.',
    'Build the cord-to-branch ledger from memory: each cord names exactly 2 outputs, and only the median has 2 roots.',
    'Avoid the three classic traps: bone-based cord naming, the median’s single-root myth, and miscounting the walk.',
  ],
  prerequisites: ['anat-the-position-and-the-terms-by-drill'],
  blocks: [
    { kind: 'heading', text: 'Why a limb needs a network, not a wire' },
    {
      kind: 'para',
      text:
        'Chapter 1 gave you the frame: the anatomical position, the directional pairs, the discipline of describing every structure against a fixed reference. This chapter applies that frame to the upper limb, and the limb immediately presents a problem the trunk never posed. The spinal cord is segmental — one pair of nerves per body segment, each serving a neat slice of skin and muscle in its own neighbourhood — but the limb is not segmental in its behaviour. A single movement, lifting the arm sideways, recruits muscles built from several spinal segments at once, and a single patch of skilled skin, the thumb pad, reports through fibres gathered from more than one cord level. The limb needs a network, not a wire.',
    },
    {
      kind: 'para',
      text:
        'The network is the brachial plexus, and the honest way to teach it is also the oldest way: walk it once, in order, from the spinal cord to the hand. The walk has exactly five landings, and the counts never change: 5 roots, then 3 trunks, then 6 divisions, then 3 cords, then 5 terminal branches. Every anatomy examination you will ever sit — NEET PG, FMGE, USMLE Step 1 — treats that ladder as guaranteed ground, and every later lesson in this chapter assumes you can reproduce it cold. The counts are worth memorising as a single drumbeat, 5-3-6-3-5, because each landing has its own naming rule, and the naming rule is what the examiners actually test.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the brachial plexus',
      text:
        'The brachial plexus is the somatic nerve network of the upper limb: the regrouping station where the anterior rami of the lower four cervical nerves and the first thoracic nerve (C5 to T1) are recombined, through trunks, divisions and cords, into the 5 terminal branches that supply the shoulder, arm, forearm and hand.',
    },
    {
      kind: 'para',
      text:
        'Look at the ladder once before we walk it. Two features deserve attention immediately. First, the plexus narrows and then widens and then narrows again — 5 fibres funnel into 3 trunks, fan out into 6 divisions, regroup into 3 cords, and fan out once more into 5 branches. That shape is not decorative; each narrowing is a decision point where fibres are sorted by a stated rule, and each widening is the sorted output. Second, the middle of the walk — the 6 divisions — is the only landing that happens behind the clavicle, and it is the only landing whose rule predicts everything this chapter will later price: which fibres will ever serve flexor muscle and which will ever serve extensor muscle.',
    },
    {
      kind: 'para',
      text:
        'Every network exacts a price, and the plexus’s price is learnability: unlike a single wire, the plexus cannot be held as one picture but must be walked. The reward for walking it once, properly, is that the limb’s neurology stops being a list of disconnected names. Each terminal branch becomes a story with a fixed cast — the root it entered, the trunk that carried it, the column that sorted it, the cord that finished it — and every clinical question in this chapter becomes a walk along that story, forward to predict a deficit or backward to localise a lesion. That is the promise of this lesson: not the plexus admired, but the plexus walked.',
    },
    {
      kind: 'para',
      text:
        'The walk also has a geography, and the addresses matter when the limb is dissected or imaged. The roots gather in the neck, emerging between the anterior and middle scalene muscles; the divisions perform their sorting behind the clavicle, where the plexus runs deepest and is least accessible; and the cords do their regrouping in the axilla, wrapped around the axillary artery. A stem that names the region has already narrowed the landing, and a dissection that stalls can be rescued by asking which address the search is in. Keep the geography in the same head as the counts — the drumbeat tells you how many, the geography tells you where.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The whole walk as a ladder: 5 roots funnel to 3 trunks, fan to 6 divisions, regroup to 3 cords, and end in the 5 terminal branches.',
      svg: anat2AFig1({ aria: 'the brachial plexus walked once as a left to right ladder with five columns labelled roots 5, trunks 3, divisions 6, cords 3 and branches 5' }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'brachial plexus', def: 'The somatic nerve network of the upper limb, formed by the anterior rami of C5 to T1 and reorganised into trunks, divisions, cords and 5 terminal branches.' },
        { term: 'root (of the plexus)', def: 'One anterior ramus entering the plexus — 5 in all, named by the vertebra each leaves: C5, C6, C7, C8 and T1.' },
        { term: 'trunk', def: 'The first regrouping: 3 trunks (upper, middle, lower) formed by fusing or continuing the 5 roots.' },
        { term: 'division', def: 'Each trunk splits into an anterior and a posterior division — 6 divisions in all, the flexor-versus-extensor sorting of the whole limb.' },
        { term: 'cord', def: 'The second regrouping: 3 cords (lateral, posterior, medial) named for their position around the second part of the axillary artery.' },
        { term: 'terminal branch', def: 'One of the 5 great nerves leaving the cords: musculocutaneous, axillary, radial, median and ulnar — MARMU.' },
      ],
    },
    { kind: 'heading', text: 'Roots and trunks: the first two landings' },
    {
      kind: 'para',
      text:
        'The walk begins near the spinal cord, but not at the cord itself. What enters the plexus are the 5 anterior rami — C5, C6, C7, C8 and T1 — the mixed peripheral carriers that leave the cord segmentally and emerge between the anterior and middle scalene muscles. Each root is named by the vertebra it leaves, which is why the root list doubles as a vertebral list, and why any examination phrase beginning "roots of the brachial plexus" expects exactly 5 names, in order, every time. Nothing has been sorted yet; the roots are still pure segment, carrying the limb fibres of their own cord level in their own bundle.',
    },
    {
      kind: 'para',
      text:
        'The first regrouping turns the 5 roots into 3 trunks by one fixed recipe, 2 + 1 + 2: the upper trunk absorbs C5 and C6, the middle trunk is C7 continuing alone under a new name, and the lower trunk absorbs C8 and T1. Say the recipe aloud — two fuse, one continues alone, two fuse — because every trunk-composition question is answered by restating it, and the count closes: 2 + 1 + 2 = 5, every root used exactly once. Mark one point of geography before moving on. The place where C5 and C6 meet, at the upper trunk’s own birthplace, carries a name of its own: it is Erb’s point, named for the nineteenth-century German neurologist Wilhelm Erb, whose work on upper-trunk palsies fixed the term in the clinical literature. The injury register that the name predicts is priced in lesson 2.3, but the geography belongs here, and the reason a junction earns a name is worth stating plainly: one event at that exact spot — a stretch during a difficult delivery, a fall onto the shoulder — can sever two segmental contributions at once.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The roots regroup into the 3 trunks: C5 and C6 fuse at Erb’s point to form the upper trunk, C7 continues alone as the middle trunk, and C8 and T1 fuse as the lower trunk.',
      svg: anat2AFig2({ aria: 'five root boxes C5 to T1 on the left regroup into three trunk boxes on the right, with Erbs point marked at the C5 and C6 junction' }),
    },
    { kind: 'heading', text: 'Divisions: the sorting yard behind the clavicle' },
    {
      kind: 'para',
      text:
        'Behind the clavicle, each trunk does the same thing: it splits into exactly two divisions, an anterior division and a posterior division. The arithmetic is the whole anatomy — 3 trunks × 2 = 6 divisions, 3 anterior and 3 posterior — and it is the only landing in the walk whose count you derive rather than memorise. Do not let the cheapness of the arithmetic cheapen the moment. This is the most consequential sorting in the limb: every fibre in the plexus passes through exactly one division, and the division a fibre passes through decides, permanently, which family of muscles it will ever reach. A fibre that takes the anterior column will never serve an extensor muscle; a fibre that takes the posterior column will never serve a flexor. The limb’s entire motor future is decided at this one landing.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The one-rule of the divisions',
      text:
        'The anterior divisions serve the flexor compartments; the posterior divisions serve the extensor compartments. Every flexor muscle from the arm down to the intrinsic muscles of the hand is supplied by fibres that travelled an anterior division, and every extensor muscle is supplied by fibres that travelled a posterior one. The rule prices instantly: the radial and axillary nerves, the limb’s great extensor servants, are built wholly from the 3 posterior divisions, which is why both emerge from a single cord — the posterior cord — while every flexor-serving nerve assembles from the anterior pool.',
    },
    {
      kind: 'para',
      text:
        'The rule previews lesson 2.2, where the compartments and their territories are priced muscle by muscle, but its examination value is immediate. A stem that names a muscle’s compartment has already named its division of origin, and a stem that names a nerve’s cord has already told you which register the nerve serves. Whenever you later forget whether some small nerve is flexor or extensor in function, walk back to the sorting yard and ask the only question that landing poses: which column did the fibre choose behind the clavicle? Figure 3 draws the yard itself — 3 trunks fanning into their 6 divisions, the anterior column gathering toward the flexor register and the posterior column toward the extensor register.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The sorting yard behind the clavicle: each of the 3 trunks splits into an anterior and a posterior division, giving 3 + 3 = 6 divisions bound for the flexor and extensor registers.',
      svg: anat2AFig3({ aria: 'three trunk boxes on the left each split into an anterior and a posterior division node, with arrows carrying the three anterior divisions to the flexor register panel and the three posterior divisions to the extensor register panel' }),
    },
    {
      kind: 'para',
      text:
        'The sorting yard also explains why the plexus narrows again after the divisions. All 3 posterior divisions converge into a single posterior cord, so every extensor-register fibre in the limb travels through one final corridor — which is why a single lesion there can strip both great extensor servants at once, a truth lesson 2.3 will price. The anterior columns do the opposite: they stay split, regrouping into a lateral and a medial cord, so the flexor register keeps two independent wiring lanes toward the hand. Narrowing concentrates risk in the posterior register; the anterior register buys redundancy. The shape of the ladder is the shape of the risk.',
    },
    { kind: 'heading', text: 'The artery as the naming datum' },
    {
      kind: 'para',
      text:
        'The third landing happens in the axilla, and there the plexus changes its naming habit. Roots were named by vertebrae; the cords are named by their position around a vessel — specifically around the second part of the axillary artery, the segment that lies behind pectoralis minor. The lateral cord lies lateral to the artery, the posterior cord lies behind it, and the medial cord lies medial to it. The vessel is the datum because it is single, fixed and central: one structure offers three stable relations, and the three relations are the three names. Learn the cords against the artery and the names assemble themselves in any dissection, any diagram and any examination stem — learn them against a bone and they fall apart the moment the arm moves.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The bone trap: the cords are named by the artery, not the skeleton',
      text:
        'The commonest cord error in this register is naming the cords against the humerus or the clavicle from remembered feel. The honest datum is the axillary artery’s second part: lateral, posterior and medial around the vessel, at the level behind pectoralis minor. Examiners exploit the trap directly, offering bone-based distractors beside the artery-based truth, so rehearse the sentence until it is reflex: the 3 cords are named for their position around the second part of the axillary artery.',
    },
    {
      kind: 'para',
      text:
        'The artery also fixes the most drawn structure in the whole plexus: the M. The median nerve is the only terminal branch assembled from two roots — the lateral root of the median, leaving the lateral cord, and the medial root of the median, leaving the medial cord — and the two roots cross in front of the axillary artery to unite, tracing an M whose middle strokes straddle the vessel. Every labelled-diagram question in this register tests that crossing, and Figure 4 is the picture to hold in memory: three cords wrapped around the artery’s second part, the median’s two roots forming the M in front of it, and the 5 terminal branches leaving in MARMU order around the vessel.',
    },
    {
      kind: 'para',
      text:
        'The artery earns a second title before we leave it: it also orders the terminals. Around the same vessel, the 5 terminal branches leave in MARMU order — musculocutaneous most lateral, then axillary, then radial behind, then median in front, then ulnar most medial — so the datum that named the cords also sequences their outputs. This is why the artery-first reading habit is the master habit of the axilla: place the vessel, name the cords around it, and let the branches fall out in order around the same landmark. A labelled diagram read this way reconstructs itself in seconds; a diagram read bone-first or nerve-first never settles.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · Cross-section through the axillary artery’s second part: the 3 cords take their names from their positions around the vessel, the median’s 2 roots cross in front of it as an M, and the 5 terminals leave in MARMU order.',
      svg: anat2AFig4({ aria: 'cross section diagram with the axillary artery at centre, lateral posterior and medial cords around it, the two median roots crossing in front as an M, and five terminal branches labelled in MARMU order' }),
    },
    { kind: 'heading', text: 'The cord-to-branch ledger' },
    {
      kind: 'para',
      text:
        'The final landing pays the walk out, and it pays out through a fixed ledger. The lateral cord names exactly 2 outputs: the musculocutaneous nerve and the lateral root of the median. The posterior cord names exactly 2: the axillary nerve and the radial nerve — the two great extensor servants. The medial cord names exactly 2: the ulnar nerve and the medial root of the median. Six named contributions, five branches: the arithmetic closes only because the median accepts two contributions while every other terminal accepts one. Count it forward and count it back — 3 cords, 6 contributions, 5 branches, one branch with two roots — and the ledger becomes impossible to corrupt.',
    },
    {
      kind: 'para',
      text:
        'Read the ledger clinically as well as anatomically. The musculocutaneous nerve runs to the arm’s anterior compartment — its 3 flexors — and then surfaces to the skin of the lateral forearm. The radial nerve commands the extensor family of the arm and forearm. The median and ulnar nerves descend to share the forearm’s flexor compartment and the hand’s intrinsic muscles between them. The axillary nerve turns outward to the deltoid, the shoulder’s abductor register, built on the C5 and C6 fibres it carried in from the upper trunk. Table 1 sets the 5 terminals against their cord of origin and their main territory; Figure 5 draws the same ledger as a map, and the median’s two incoming lines are the whole story of the drawing.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 · The cord-to-branch ledger as a map: the lateral cord contributes to the musculocutaneous nerve and the median’s lateral root, the posterior cord to the axillary and radial nerves, and the medial cord to the ulnar nerve and the median’s medial root.',
      svg: anat2AFig5({ aria: 'three cord boxes on the left each send two arrows to five terminal branch boxes on the right, with the two arrows into the median highlighted as the two roots' }),
    },
    {
      kind: 'table',
      caption: 'Table 1 · The 5 terminal branches: cord of origin, contributions taken, and main territory.',
      head: ['Terminal branch', 'Cord of origin', 'Contributions taken', 'Main territory'],
      rows: [
        ['musculocutaneous', 'lateral cord', 'lateral cord alone', 'the arm’s 3 flexors, then lateral forearm skin'],
        ['axillary', 'posterior cord', 'posterior cord alone', 'deltoid — the shoulder’s abductor register'],
        ['radial', 'posterior cord', 'posterior cord alone', 'the extensor family of arm and forearm'],
        ['median', 'lateral + medial cords', '2 roots, crossed as an M in front of the artery', 'most forearm flexors, then the thenar register'],
        ['ulnar', 'medial cord', 'medial cord alone', 'the forearm’s ulnar flexor, most hand intrinsics'],
      ],
    },
    {
      kind: 'para',
      text:
        'Walk the ledger backward and the ladder becomes a localisation instrument. A deficit in the deltoid points to the axillary nerve; the axillary points to the posterior cord; the posterior cord points to the posterior divisions; the posterior divisions point to the trunks that split behind the clavicle. The walk-backward habit uses nothing new — every link is a landing you have already counted — and it is exactly the reasoning a clinical stem expects: name the nerve, name the cord, name the column. Forward for teaching, backward for the ward; the same ladder serves both directions, and the drills below rehearse both.',
    },
    {
      kind: 'example',
      title: 'Worked example — assembling the median on paper',
      steps: [
        'Place the datum first: draw the axillary artery as a circle, label its second part, and refuse to name anything until the vessel is down — every name below hangs off that vessel.',
        'Place the 3 cords around it: lateral to the left of the vessel, medial to the right, posterior above and behind it, exactly as their names demand.',
        'Take the lateral cord’s 2 outputs: draw the musculocutaneous nerve leaving laterally, and the lateral root of the median heading toward the front of the artery.',
        'Take the medial cord’s 2 outputs: draw the ulnar nerve leaving medially, and the medial root of the median heading across the front of the artery toward its partner.',
        'Unite the roots in front of the vessel: the two roots cross as an M, and their union is the median nerve — the only terminal branch in the plexus assembled from 2 roots.',
      ],
      answer: 'The median nerve = the lateral cord’s root + the medial cord’s root, crossed as an M in front of the axillary artery.',
    },
    { kind: 'heading', text: 'Three exam traps, priced' },
    {
      kind: 'para',
      text:
        'Trap one is the bone trap, and the warning box above has already priced it: any stem that offers a skeleton-based naming story beside the artery-based truth is testing whether your datum is the vessel. The repair is a sentence, not a mnemonic — the cords are named for their position around the second part of the axillary artery — and the sentence pays twice, because the same datum orders the terminals in MARMU around the same vessel. When you revise, name the cords aloud against an imagined artery before you name anything else; the habit inoculates against every bone-flavoured distractor the register can print.',
    },
    {
      kind: 'para',
      text:
        'Trap two is the median’s single-root myth. The error usually appears on drawn diagrams: the median is sketched as an ordinary branch of one cord, most often the lateral cord, because the eye grabs the first nerve it can see leaving. The cost is specific and heavy: a diagram question that hides half the median’s origin marks the whole M as wrong, and a clinical stem that traces median fibres to "one cord" misroutes them. The repair is a drawing habit, not a fact: whenever you draw the axilla, draw the two roots first and the artery between them, then let the M appear from the crossing. The median is the only 2-root terminal, and it earns the emphasis the register keeps paying it.',
    },
    {
      kind: 'para',
      text:
        'Trap three is the miscounted walk. The honest drumbeat is 5-3-6-3-5, but under examination pressure candidates widen the last landing to 6 — usually by counting the median’s two roots as two branches, or by promoting a cutaneous nerve into the MARMU list. The terminal landing is 5 branches; the six named contributions belong to the cords’ ledger, not to the branches’ census. Count aloud, in order, with the counts written in the margin of your scratch diagram: 5 roots, 3 trunks, 6 divisions, 3 cords, 5 terminal branches. The walk is a closed ladder, and every later lesson in this chapter will treat a miscount anywhere on it as a wrong answer, because clinically it is one.',
    },
    {
      kind: 'derivation',
      title: 'Why the walk closes at 5-3-6-3-5',
      statement:
        'Derive the drumbeat instead of memorizing it: the counts are forced by what each segment does, so a wrong total anywhere is visible on inspection.',
      steps: [
        { label: 'Roots', explanation: 'The limb takes its wires from 5 spinal segments, C5 through T1 — the count the brachial plexus is born with.' },
        { label: 'Trunks', explanation: 'Roots fuse pairwise at the ends and run solo in the middle: C5+C6, C7 alone, C8+T1 — 2 + 1 + 2 = 3 trunks, covering all 5 roots exactly once.' },
        { label: 'Divisions', explanation: 'Every trunk splits into exactly one anterior and one posterior division: 3 × 2 = 6, the flexor/extensor sorting.' },
        { label: 'Cords', explanation: 'The divisions regroup around the axillary artery into lateral, posterior, medial — 3 cords named by the vessel they circle.' },
        { label: 'Branches', explanation: 'The cords spend their 6 named contributions to build the 5 terminal branches (the median absorbs 2 of them as its two roots), so the last landing is 5.' },
      ],
      result: 'The walk is 5-3-6-3-5 by construction: 5 roots, 3 trunks, 6 divisions, 3 cords, 5 terminal branches.',
    },
    {
      kind: 'formula',
      name: 'The plexus walk (drumbeat)',
      latex: '5 + 3 + 6 + 3 + 5 = 22',
      note: '22 stations on the closed ladder; a miscount anywhere is a wrong answer, because the counts are forced by construction.',
    },
    { kind: 'heading', text: 'Exam corner: the ladder as a learnable promise' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 all frame the brachial plexus as a learnable ladder rather than an archival web, and the stem shapes are few and honest: a single-best-answer on the datum (which structure names the cords), counting stems on the landings (how many divisions, how many terminal branches), composition stems on the trunks, and trace stems that follow one root to one terminal. Nothing in that register asks for more than this lesson’s walk — the honest preparation is drill, not re-reading, and the drill set below grades exactly the four stem shapes named here.',
    },
    {
      kind: 'para',
      text:
        'A note on honesty in the exam hall: this lesson makes no claim about which paper printed which stem — the register named above is a framing, not a citation. What the framing honestly earns is this: the plexus is one of the few whole-network topics that reduces to a counted ladder, so preparation time converts to marks at a rate few topics match. Budget the drill time accordingly: the walk rehearsed aloud, again and again, beats the chapter re-read, and every minute spent drawing the M in front of the artery pays out across the cord, injury and vascular lessons that follow.',
    },
    {
      kind: 'para',
      text:
        'Train for that register actively rather than by re-reading. Cover Figure 1, rebuild the whole ladder aloud with its counts, and then rebuild Table 1 from memory — cord of origin first, territory second — before uncovering either. When you read any upper-limb text this week, run a finger over every nerve name and expand it backward one landing: which cord, which division column, which trunk, which root. The expansion is the skill the drills grade, and it is the skill the ward borrows when a lesion has to be localised from a deficit: the answer always comes from walking the ladder backward.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The walk at a glance: each landing, its count, its naming rule and its ledger line.',
      head: ['Landing', 'Count', 'Named by', 'Ledger line / rule'],
      rows: [
        ['roots', '5', 'the vertebra each leaves', 'C5 to T1, in order'],
        ['trunks', '3', 'the 2 + 1 + 2 recipe', 'upper, middle, lower'],
        ['divisions', '6', 'the split behind the clavicle', '3 anterior + 3 posterior'],
        ['cords', '3', 'the axillary artery’s second part', 'lateral, posterior, medial'],
        ['terminal branches', '5', 'MARMU order around the vessel', 'each cord gives 2 outputs'],
      ],
    },
    {
      kind: 'terms',
      items: [
        { term: 'Erb’s point', def: 'The C5 + C6 junction at the birthplace of the upper trunk — the first landing’s named fusion, revisited in lesson 2.3 as the injury register.' },
        { term: 'the M', def: 'The crossing of the median’s 2 roots — the lateral root from the lateral cord, the medial root from the medial cord — in front of the axillary artery.' },
        { term: 'MARMU', def: 'The order of the 5 terminal branches around the axillary artery: musculocutaneous, axillary, radial, median, ulnar.' },
        { term: 'datum', def: 'The fixed reference a naming rule hangs from; for the cords and the branch order, the datum is the axillary artery’s second part.' },
        { term: 'register', def: 'A named functional pool — flexor or extensor — that a division column and its cord descendants serve exclusively.' },
      ],
    },
    {
      kind: 'para',
      text:
        'One walk is enough if the walk was honest. You now hold the plexus as a counted ladder — 5-3-6-3-5 — with one sorting rule (anterior divisions serve the flexor compartments, posterior divisions the extensor ones) and one naming datum (the second part of the axillary artery). The next lesson walks through the door the divisions opened: the compartments those divisions serve and the territories those nerves price, muscle by muscle and fraction by fraction — The Compartment-and-Territory Honesty. When it asks which nerve owns a movement, you will answer by walking backward down this ladder, terminal to cord to division, and the walk you did once here will carry the whole chapter.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the plexus walked once',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the five landings of the brachial plexus walk with their counts, in order.',
              solution: [
                'Setup: the question asks for the walk itself — the fixed sequence of landings and the count at each.',
                'Now recall the drumbeat: the counts never change, so recite them first as 5-3-6-3-5.',
                'So name each landing in order: 5 roots (C5 to T1), 3 trunks (upper, middle, lower), 6 divisions (3 anterior + 3 posterior), 3 cords (lateral, posterior, medial), 5 terminal branches (MARMU).',
                'Check the total shape: the ladder narrows at the trunks, fans at the divisions, regroups at the cords and pays out at the branches — every landing accounted for.',
                'Hence the walk is 5 roots, 3 trunks, 6 divisions, 3 cords and 5 terminal branches, in exactly that order.',
              ],
              answer: '5-3-6-3-5: roots, trunks, divisions, cords, terminal branches.',
            },
            {
              q: 'State the composition of each of the 3 trunks.',
              solution: [
                'Setup: the trunks are the first regrouping, and the question asks which roots each one absorbs.',
                'Now recall the recipe 2 + 1 + 2: two roots fuse, one continues alone, two roots fuse.',
                'So name them: the upper trunk takes C5 and C6; the middle trunk is C7 continuing alone; the lower trunk takes C8 and T1.',
                'Check the count: 2 + 1 + 2 = 5, so every root is used exactly once and none is left over.',
                'Hence upper = C5 + C6 (with Erb’s point at the junction), middle = C7 alone, lower = C8 + T1.',
              ],
              answer: 'upper trunk = C5 + C6; middle trunk = C7; lower trunk = C8 + T1.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'How many divisions does the plexus contain, and how does that count arise?',
              solution: [
                'Setup: the count must be derived from the structure, not guessed.',
                'Now count the splitters: there are 3 trunks, and each trunk splits into exactly 2 divisions behind the clavicle.',
                'So multiply: 3 trunks × 2 divisions = 6 divisions in all.',
                'Check the split of the 6: 3 anterior divisions and 3 posterior divisions, one pair per trunk — the counts match the drumbeat.',
                'Hence the plexus carries 6 divisions: 3 anterior for the flexor register and 3 posterior for the extensor register.',
              ],
              figures: [
                {
                  caption: 'The split diagram: each trunk divides once into an anterior and a posterior column, so 3 × 2 = 6.',
                  svg: anat2ASol2({ aria: 'one trunk box splitting into an anterior and a posterior division chip beside the arithmetic 3 times 2 equals 6' }),
                },
              ],
              answer: '6 divisions — 3 anterior + 3 posterior — from 3 trunks × 2.',
            },
            {
              q: 'Name the 5 terminal branches in MARMU order, and say which cord each leaves from.',
              solution: [
                'Setup: MARMU fixes the order around the axillary artery; the cord of origin comes from the ledger.',
                'Now expand the initials: musculocutaneous, axillary, radial, median, ulnar.',
                'So attach the origins: musculocutaneous from the lateral cord; axillary and radial from the posterior cord; median from the lateral and medial cords together; ulnar from the medial cord.',
                'Check the ledger: the lateral and medial cords name 2 outputs each and the posterior cord names 2, with the median alone taking 2 roots.',
                'Hence the order is musculocutaneous, axillary, radial, median, ulnar — and the median is the only branch built from 2 cords.',
              ],
              answer: 'MARMU: musculocutaneous (lateral), axillary (posterior), radial (posterior), median (lateral + medial), ulnar (medial).',
            },
            {
              q: 'A stem gives "the posterior cord" and asks for its terminal branches. Answer, and explain why the count is exactly 2.',
              solution: [
                'Setup: the posterior cord is one of the 3 cords, and the ledger gives every cord exactly 2 named outputs.',
                'Now recall the posterior cord’s special position: it gathers all 3 posterior divisions and sits behind the axillary artery’s second part.',
                'So name its outputs: the axillary nerve and the radial nerve — the limb’s two great extensor servants.',
                'Check against the one-rule: both nerves serve extensor compartments, exactly what posterior-division fibres are permitted to do.',
                'Hence the posterior cord gives 2 terminals — axillary and radial — and the count is 2 because every cord’s ledger line has exactly 2 entries.',
              ],
              answer: 'axillary + radial, both from the posterior cord, both extensor-register nerves.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Which cord gives the radial nerve, and what is the other terminal from that same cord?',
              solution: [
                'Setup: use the ledger rather than bare recall — each cord names exactly 2 outputs, so fixing the radial fixes its partner.',
                'Now ask where the radial serves: the extensor family, so by the one-rule its fibres travelled the posterior divisions.',
                'So place the cord: the posterior cord gathers all 3 posterior divisions and gives the radial, the extensor register’s great nerve.',
                'Check the ledger line: posterior cord = axillary + radial — exactly 2 outputs, both extensor-register nerves.',
                'Hence the radial is a posterior cord branch, and its ledger partner is the axillary nerve.',
              ],
              figures: [
                {
                  caption: 'The deduction map: fix the radial’s extensor register, follow the posterior column, and the ledger partner appears as the axillary.',
                  svg: anat2ASol1({ aria: 'a deduction map with three cords on the left and five terminals on the right, the posterior cord highlighted feeding the axillary and radial nerves' }),
                },
              ],
              answer: 'posterior cord; ledger partner = the axillary nerve.',
            },
            {
              q: 'Name the only terminal branch that leaves the lateral cord as a finished nerve, and justify the answer from the ledger.',
              solution: [
                'Setup: the lateral cord names exactly 2 outputs — one complete terminal and one half of the median.',
                'Now list them: the musculocutaneous nerve and the lateral root of the median.',
                'So separate them: the lateral root ends by joining the medial root in front of the axillary artery, so it is a contribution, not a finished nerve.',
                'Check the M: the median’s roots cross the artery in front, so a nerve drawn leaving the lateral cord alone and running down the arm is the musculocutaneous.',
                'Hence the musculocutaneous nerve is the lateral cord’s sole complete terminal.',
              ],
              answer: 'the musculocutaneous nerve.',
            },
            {
              q: 'Why is the median described as the plexus’s only 2-root terminal? Answer with both roots by name.',
              solution: [
                'Setup: the claim is a census claim — exactly one terminal takes contributions from 2 cords.',
                'Now walk the ledger: the lateral cord gives the lateral root of the median, and the medial cord gives the medial root of the median.',
                'So tally the terminals: musculocutaneous (1 cord), axillary (1), radial (1), ulnar (1), median (2) — the median alone sums to 2.',
                'Check the geometry: the two roots cross in front of the axillary artery as an M, the drawn signature of a 2-root assembly.',
                'Hence the median is the only 2-root terminal, assembled from the lateral root and the medial root.',
              ],
              answer: 'the median — the lateral root + the medial root, crossed as an M in front of the artery.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Trace a fibre from the C7 root to the median nerve, naming every landing in order.',
              solution: [
                'Setup: the trace must pass all 5 landings, so fix the drumbeat 5-3-6-3-5 before walking.',
                'Now walk the first two landings: the C7 root enters the middle trunk (C7 continues alone), and the middle trunk splits into an anterior and a posterior division.',
                'So choose the column: median fibres serve flexor compartments, so the fibre takes the anterior division, which gathers with the upper trunk’s anterior division into the lateral cord.',
                'Check the exit: the lateral cord gives the lateral root of the median, which crosses in front of the axillary artery and joins the medial root to complete the nerve.',
                'Hence the trace is: C7 root → middle trunk → anterior division → lateral cord → lateral root of the median → the median nerve.',
              ],
              figures: [
                {
                  caption: 'The walked trace: five landings from the C7 root to the median, through the middle trunk, the anterior division and the lateral cord.',
                  svg: anat2ASol3({ aria: 'a horizontal chain of five boxes from C7 root through middle trunk, anterior division and lateral cord to the median nerve' }),
                },
              ],
              answer: 'C7 root → middle trunk → anterior division → lateral cord → median (via the lateral root).',
            },
            {
              q: 'Trace a fibre from the C5 root to the deltoid, naming every landing and the register it serves.',
              solution: [
                'Setup: the deltoid is the shoulder’s abductor register, so the target nerve is the axillary — the question is really an axillary trace.',
                'Now walk forward: the C5 root enters the upper trunk alongside C6, fusing at Erb’s point, and the trunk splits behind the clavicle.',
                'So choose the column: the axillary is an extensor-register nerve, so the fibre takes the posterior division of the upper trunk, and all 3 posterior divisions gather into the posterior cord.',
                'Check the exit: the posterior cord gives exactly 2 terminals — axillary and radial — and the axillary turns outward to the deltoid.',
                'Hence the trace is: C5 root → upper trunk → posterior division → posterior cord → axillary nerve → deltoid.',
              ],
              answer: 'C5 root → upper trunk → posterior division → posterior cord → axillary nerve.',
            },
            {
              q: 'The injury register is deferred to lesson 2.3, but the geography is here: at which named point do the C5 and C6 contributions meet, and what trunk results?',
              solution: [
                'Setup: the question asks for a named junction and its product, both from the roots-and-trunks landing.',
                'Now recall the recipe: the upper trunk absorbs C5 and C6, and the place where the two meet carries a name.',
                'So state it: the C5 + C6 junction is Erb’s point, and the trunk it forms is the upper trunk.',
                'Check the consistency: the middle trunk is C7 alone and the lower trunk is C8 + T1, so a C5 + C6 fusion can only be the upper trunk.',
                'Hence the named point is Erb’s point, and the resulting trunk is the upper trunk (C5 + C6).',
              ],
              answer: 'Erb’s point — the C5 + C6 junction forming the upper trunk.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'You must draw the axilla from memory in a viva. Give the drawing order that makes the cord names and the M assemble correctly.',
              solution: [
                'Setup: a drawing order is a datum order — the artery first, because every name hangs off it.',
                'Now place the datum: draw the axillary artery and label its second part before naming anything else.',
                'So place the 3 cords around it: lateral to the left, medial to the right, posterior behind and above, matching each name to its position.',
                'Check by drawing the M next: the lateral root from the lateral cord and the medial root from the medial cord cross in front of the artery to build the median, the 2-root terminal.',
                'Hence the order is: artery (second part) → 3 cords → the median’s M → the remaining terminals (musculocutaneous, axillary, radial, ulnar) in MARMU order.',
              ],
              answer: 'artery first, then the 3 cords, then the median’s M, then the remaining MARMU terminals.',
            },
            {
              q: 'A colleague claims the cords are named around the humerus. Repair the claim, and explain the cost of the error.',
              solution: [
                'Setup: the claim is the bone trap, and the repair must restore the true datum.',
                'Now state the datum: the 3 cords are named for their position around the second part of the axillary artery — lateral, posterior, medial.',
                'So rewrite the claim: the cords wrap a vessel, not a bone, and the vessel’s second part is the fixed reference behind pectoralis minor.',
                'Check the cost: a bone-based datum drifts with the arm’s position, so names learned against the humerus fail in dissection, in diagrams and against bone-flavoured distractors.',
                'Hence the repaired claim: the cords are named for their relations to the axillary artery’s second part — the artery, not any bone, is the datum.',
              ],
              answer: 'the cords are named around the second part of the axillary artery, not around a bone.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove from the primitives that the walk must close at 5 branches, using the 5 roots, the trunk recipe, the division split and the ledger.',
              solution: [
                'Setup: a proof walks every landing arithmetically, so lay the counts in a chain and show each landing follows from the one before.',
                'Now count the entries: 5 roots regroup by the recipe 2 + 1 + 2 into 3 trunks, so the trunk landing is forced.',
                'So force the next landings: 3 trunks × 2 = 6 divisions (3 anterior + 3 posterior); the 3 posterior divisions gather into one posterior cord while the 3 anterior divisions regroup into the lateral and medial cords, giving 3 cords.',
                'Check the payout: each cord names exactly 2 outputs — 6 contributions — and the median’s two roots merge its two contributions into one branch, leaving 5 finished terminals.',
                'Hence the ladder closes: 5 roots → 3 trunks → 6 divisions → 3 cords → 5 terminal branches, each landing forced by the one before it.',
              ],
              answer: 'the walk closes at 5 because the 6 cord contributions merge once — the median’s two roots build one branch.',
            },
            {
              q: 'Design a 5-line revision card for the walk: one line per landing, each line carrying its count, its naming rule and its commonest error.',
              solution: [
                'Setup: a revision card prices each landing in three slots — count, rule, trap — so draft the 5 lines in walk order.',
                'Now lines 1 and 2: roots — 5, named by the vertebrae (C5 to T1), trap: forgetting T1; trunks — 3, recipe 2 + 1 + 2, trap: wrongly splitting C7 into the upper trunk.',
                'So lines 3 and 4: divisions — 6 (3 anterior + 3 posterior), rule: anterior flexor and posterior extensor, trap: forgetting the split happens behind the clavicle; cords — 3, named around the axillary artery’s second part, trap: naming them against a bone.',
                'Check line 5: branches — 5 in MARMU order, rule: each cord gives 2 outputs and the median takes both roots, trap: miscounting 6 branches or drawing the median single-rooted.',
                'Hence the card reads 5-3-6-3-5 with counts, rules and traps priced landing by landing.',
              ],
              answer: 'a 5-line card: counts 5-3-6-3-5, one naming rule per landing, one trap per landing.',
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
          q: 'The 3 cords of the brachial plexus are named for their position around:',
          options: [
            'the surgical neck of the humerus',
            'the clavicle’s middle third',
            'the first part of the axillary artery',
            'the scalene muscles',
            'the second part of the axillary artery',
          ],
          answer: 4,
          explain:
            'The naming datum is the vessel’s second part — the segment behind pectoralis minor — around which the lateral, posterior and medial cords wrap. Why each wrong option fails: (a) the humerus is the bone trap’s datum, and no cord name derives from any bone; (b) the clavicle is where the divisions hide behind it, but it names nothing on the cords landing; (c) the artery’s first part lies above pectoralis minor and carries no cord relations — the datum is specifically the second part; (d) the scalenes are the roots’ doorway, not the cords’ reference. Only (e) reproduces the sentence this lesson rehearses: the 3 cords are named for their position around the second part of the axillary artery.',
        },
        {
          q: 'Which statement about the divisions is exactly right?',
          options: [
            'there are 3 divisions, one per trunk, all running anteriorly',
            'there are 5 divisions, one per root, sorted by size',
            'there are 6 divisions, all sorted by which bone they cross',
            'there are 6 divisions: 3 anterior serving the flexor compartments and 3 posterior serving the extensor compartments',
            'there are 8 divisions, formed by each trunk splitting twice',
          ],
          answer: 3,
          explain:
            'Each of the 3 trunks splits into exactly 2 divisions behind the clavicle: 3 × 2 = 6, with the 3 anterior divisions bound for the flexor compartments and the 3 posterior for the extensor compartments — option (d). Why each wrong option fails: (a) 3 divisions double-counts the trunk landing and erases the split; (b) 5 divisions confuses roots with divisions — divisions arise from trunks, not one per root; (c) 6 is the right count but bone-sorting is the wrong rule, since the columns sort anterior versus posterior; (e) 8 invents a second split the plexus never performs.',
        },
        {
          q: 'Which terminal branch is assembled from two roots, and what is the geometry of the crossing?',
          options: [
            'the radial, whose roots cross behind the artery',
            'the median, whose lateral and medial roots cross in front of the axillary artery as an M',
            'the ulnar, whose roots cross at the wrist',
            'the axillary, whose roots cross in the quadrilateral space',
            'the musculocutaneous, whose roots cross inside coracobrachialis',
          ],
          answer: 1,
          explain:
            'The median is the plexus’s only 2-root terminal: the lateral root leaves the lateral cord, the medial root leaves the medial cord, and the two cross in front of the axillary artery, tracing an M — option (b). Why each wrong option fails: (a) the radial takes one contribution from the posterior cord, and no crossing behind the artery exists; (c) the ulnar leaves the medial cord as a single finished nerve, and the wrist is far downstream of the plexus; (d) the axillary takes one posterior-cord contribution, and the quadrilateral space is a passage it travels, not a crossing it makes; (e) the musculocutaneous is the lateral cord’s single complete terminal, with no second root anywhere.',
        },
        {
          q: 'Erb’s point is:',
          options: [
            'the junction of C8 and T1 where the lower trunk forms',
            'the name of the second part of the axillary artery',
            'the C5 + C6 junction — the birthplace of the upper trunk',
            'the point where the posterior cord gives off the radial nerve',
            'the point where the median’s two roots unite',
          ],
          answer: 2,
          explain:
            'Erb’s point is the named junction of C5 and C6, and what forms there is the upper trunk — the first landing’s 2 + 1 + 2 recipe at its first fusion, option (c). Why each wrong option fails: (a) the C8 + T1 junction forms the lower trunk and carries no such name; (b) the artery’s second part is the cords’ naming datum — a vessel segment, not a nerve junction; (d) the posterior cord’s outputs are a ledger fact, not a named point; (e) the median’s union in front of the artery is the M, and the register reserves Erb’s point for the roots-and-trunks landing, with the name returning in lesson 2.3 as the injury register.',
        },
        {
          q: 'A fibre leaves the spinal cord at C7 and is bound for a flexor muscle of the forearm. Which ladder is correct?',
          options: [
            'C7 root → middle trunk → anterior division → lateral cord → median nerve',
            'C7 root → upper trunk → posterior division → posterior cord → radial nerve',
            'C7 root → lower trunk → anterior division → medial cord → ulnar nerve',
            'C7 root → middle trunk → posterior division → posterior cord → axillary nerve',
            'C7 root → upper trunk → anterior division → lateral cord → musculocutaneous nerve',
          ],
          answer: 0,
          explain:
            'The C7 root continues alone as the middle trunk; flexor-bound fibres take the anterior division; the upper and middle anterior divisions gather into the lateral cord; and the lateral cord contributes the lateral root of the median — option (a). Why each wrong option fails: (b) C7 never joins the upper trunk, and a radial destination contradicts the flexor brief; (c) C7 never joins the lower trunk (that fusion is C8 + T1), and the ulnar is the medial cord’s own output, not this trace; (d) a posterior division would bind the fibre to the extensor register, the opposite of the stem’s brief; (e) C7 is not in the upper trunk, and the musculocutaneous serves the arm’s flexors, not the forearm’s.',
        },
      ],
    },
  ],
}
