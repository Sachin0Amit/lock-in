import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 1.1 · The Position and the Terms by Drill — seat 5-a
   Vivid palette + svg helpers, all prefixed anat1A (collision-safe).
   ================================================================ */

const anat1APAL = {
  structure: '#16a34a', // structure strokes
  ink: '#166534', // primary text
  mid: '#65a30d', // mid text
  teal: '#0d9488', // teal captions/strokes
  tealInk: '#0f766e', // teal ink
  conn: '#d97706', // connectors/ticks
  accent: '#ea580c', // accent arrows/highlights
  warn: '#dc2626', // red refusal/warning
  tintA: '#fef3c7', // tinted panel fill A
  tintB: '#ffedd5', // tinted panel fill B
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids/dots
  white: '#ffffff',
  inkOnPaper: '#1c1917',
  paper: '#fffdf5',
} as const

const anat1AFONT = 'system-ui, sans-serif'

function anat1ASvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat1AFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat1APAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat1ATxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat1APAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat1ALine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat1ADot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat1AArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat1AArrow2(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
  const sw = w ?? 1.8
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / L
  const uy = dy / L
  const g = 8
  const a1x = x1 + ux * g
  const a1y = y1 + uy * g
  const a2x = x2 - ux * g
  const a2y = y2 - uy * g
  const px = -uy * 3.4
  const py = ux * 3.4
  const head1 = `<polygon points="${x1},${y1} ${(a1x + px).toFixed(1)},${(a1y + py).toFixed(1)} ${(a1x - px).toFixed(1)},${(a1y - py).toFixed(1)}" fill="${stroke}"/>`
  const head2 = `<polygon points="${x2},${y2} ${(a2x + px).toFixed(1)},${(a2y + py).toFixed(1)} ${(a2x - px).toFixed(1)},${(a2y - py).toFixed(1)}" fill="${stroke}"/>`
  return (
    `<line x1="${a1x.toFixed(1)}" y1="${a1y.toFixed(1)}" x2="${a2x.toFixed(1)}" y2="${a2y.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-linecap="round"/>` +
    head1 +
    head2
  )
}

function anat1ABadge(cx: number, cy: number, n: string): string {
  return (
    `<circle cx="${cx}" cy="${cy}" r="11" fill="${anat1APAL.tintB}" stroke="${anat1APAL.conn}" stroke-width="1.4"/>` +
    anat1ATxt(cx, cy + 4.2, n, { size: 12, fill: anat1APAL.inkOnPaper, anchor: 'middle', bold: true })
  )
}

/* ---------------- figure builders ({ aria } contract) ---------------- */

function anat1AFig1({ aria }: { aria: string }): string {
  const W = 560
  const H = 470
  const p: string[] = []
  p.push(anat1ATxt(280, 30, 'the anatomical position (frontal view)', { size: 15, anchor: 'middle', bold: true, fill: anat1APAL.ink }))
  p.push(anat1ALine(280, 42, 280, 442, anat1APAL.conn, 1.2, '5 5'))
  p.push(anat1ATxt(290, 52, 'midline', { size: 11, fill: anat1APAL.tealInk, anchor: 'start' }))
  // floor
  p.push(anat1ALine(186, 434, 374, 434, anat1APAL.grid, 1.4, '6 5'))
  p.push(anat1ATxt(280, 452, 'floor', { size: 11, fill: anat1APAL.mid, anchor: 'middle' }))
  // stick figure
  p.push(`<circle cx="280" cy="96" r="24" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2.2"/>`)
  p.push(anat1ADot(272, 92, 2.6, anat1APAL.inkOnPaper))
  p.push(anat1ADot(288, 92, 2.6, anat1APAL.inkOnPaper))
  p.push(anat1ALine(280, 120, 280, 136, anat1APAL.structure, 2.2))
  p.push(anat1ALine(280, 136, 280, 276, anat1APAL.structure, 2.2))
  p.push(anat1ALine(280, 146, 246, 254, anat1APAL.structure, 2.2))
  p.push(anat1ALine(280, 146, 314, 254, anat1APAL.structure, 2.2))
  p.push(`<circle cx="244" cy="262" r="7" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
  p.push(`<circle cx="316" cy="262" r="7" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
  p.push(anat1ALine(280, 276, 258, 408, anat1APAL.structure, 2.2))
  p.push(anat1ALine(280, 276, 302, 408, anat1APAL.structure, 2.2))
  p.push(`<ellipse cx="254" cy="414" rx="12" ry="4.5" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.6"/>`)
  p.push(`<ellipse cx="306" cy="414" rx="12" ry="4.5" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.6"/>`)
  // call-out badges 1..5 (the 5 components)
  p.push(anat1ABadge(52, 74, '1'))
  p.push(anat1ATxt(70, 78, 'erect standing', { size: 12.5 }))
  p.push(anat1ALine(64, 72, 258, 82, anat1APAL.conn, 1.2))
  p.push(anat1ABadge(52, 126, '2'))
  p.push(anat1ATxt(70, 130, 'eyes gaze forward', { size: 12.5 }))
  p.push(anat1ALine(64, 124, 266, 94, anat1APAL.conn, 1.2))
  p.push(anat1ABadge(52, 258, '4'))
  p.push(anat1ATxt(70, 262, 'arms at the sides', { size: 12.5 }))
  p.push(anat1ALine(64, 256, 240, 250, anat1APAL.conn, 1.2))
  p.push(anat1ABadge(52, 320, '5'))
  p.push(anat1ATxt(70, 324, 'palms facing forward', { size: 12.5 }))
  p.push(anat1ALine(64, 318, 236, 268, anat1APAL.conn, 1.2))
  p.push(anat1ABadge(498, 398, '3'))
  p.push(anat1ATxt(476, 352, 'feet flat and pointing forward', { size: 12.5, anchor: 'end' }))
  p.push(anat1ALine(490, 390, 312, 406, anat1APAL.conn, 1.2))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1AFig2({ aria }: { aria: string }): string {
  const W = 640
  const H = 500
  const p: string[] = []
  p.push(anat1ATxt(320, 30, 'the 6 directional pairs on one body', { size: 15, anchor: 'middle', bold: true, fill: anat1APAL.ink }))
  p.push(anat1ALine(320, 44, 320, 470, anat1APAL.conn, 1.2, '5 5'))
  p.push(anat1ATxt(328, 54, 'midline', { size: 11, fill: anat1APAL.tealInk }))
  // body: head + torso outline
  p.push(`<circle cx="320" cy="92" r="26" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2.2"/>`)
  p.push(`<path d="M 320,122 C 300,126 292,142 290,164 L 290,308 C 290,322 300,330 312,332 L 328,332 C 340,330 350,322 350,308 L 350,164 C 348,142 340,126 320,122" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2.2"/>`)
  // limbs as thick strokes
  p.push(anat1ALine(293, 148, 268, 274, anat1APAL.structure, 7))
  p.push(anat1ALine(347, 148, 372, 274, anat1APAL.structure, 7))
  p.push(anat1ALine(306, 334, 298, 452, anat1APAL.structure, 7))
  p.push(anat1ALine(334, 334, 342, 452, anat1APAL.structure, 7))
  p.push(anat1ADot(268, 278, 5, anat1APAL.white, anat1APAL.structure))
  p.push(anat1ADot(372, 278, 5, anat1APAL.white, anat1APAL.structure))
  // left annotations
  p.push(anat1AArrow2(40, 66, 40, 112, anat1APAL.accent))
  p.push(anat1ATxt(56, 76, 'superior / inferior', { size: 13.5, bold: true }))
  p.push(anat1ATxt(56, 94, 'head vs waist', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ALine(40, 118, 300, 66, anat1APAL.conn, 1.2))
  p.push(anat1ADot(300, 66, 2.6, anat1APAL.accent))
  p.push(anat1AArrow2(30, 190, 76, 190, anat1APAL.accent))
  p.push(anat1ATxt(24, 172, 'anterior / posterior', { size: 13.5, bold: true }))
  p.push(anat1ATxt(24, 212, 'front vs back; ventral / dorsal', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ALine(80, 190, 348, 178, anat1APAL.conn, 1.2))
  p.push(anat1ADot(348, 178, 2.6, anat1APAL.accent))
  p.push(anat1AArrow2(30, 296, 76, 296, anat1APAL.accent))
  p.push(anat1ATxt(24, 278, 'medial / lateral', { size: 13.5, bold: true }))
  p.push(anat1ATxt(24, 318, 'distance from the midline', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ALine(80, 296, 278, 212, anat1APAL.conn, 1.2))
  p.push(anat1ADot(278, 212, 2.6, anat1APAL.accent))
  // right annotations
  p.push(anat1AArrow2(560, 70, 606, 70, anat1APAL.accent))
  p.push(anat1ATxt(438, 62, 'proximal / distal', { size: 13.5, bold: true, anchor: 'end' }))
  p.push(anat1ATxt(438, 92, 'anchored at the trunk', { size: 12, fill: anat1APAL.mid, anchor: 'end' }))
  p.push(anat1ALine(560, 74, 372, 210, anat1APAL.conn, 1.2))
  p.push(anat1ADot(372, 210, 2.6, anat1APAL.accent))
  p.push(anat1AArrow2(560, 186, 606, 186, anat1APAL.accent))
  p.push(anat1ATxt(438, 178, 'superficial / deep', { size: 13.5, bold: true, anchor: 'end' }))
  p.push(anat1ATxt(438, 208, 'surface vs interior', { size: 12, fill: anat1APAL.mid, anchor: 'end' }))
  p.push(anat1ALine(560, 190, 330, 200, anat1APAL.conn, 1.2))
  p.push(anat1ADot(330, 200, 2.6, anat1APAL.accent))
  p.push(anat1AArrow2(560, 306, 606, 306, anat1APAL.accent))
  p.push(anat1ATxt(438, 298, 'ipsilateral / contralateral', { size: 13.5, bold: true, anchor: 'end' }))
  p.push(anat1ATxt(438, 328, 'same side vs opposite side', { size: 12, fill: anat1APAL.mid, anchor: 'end' }))
  p.push(anat1ALine(560, 310, 342, 396, anat1APAL.conn, 1.2))
  p.push(anat1ADot(342, 396, 2.6, anat1APAL.accent))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1AFig3({ aria }: { aria: string }): string {
  const W = 640
  const H = 250
  const p: string[] = []
  p.push(anat1ATxt(320, 32, 'the limb ladder: counting distal steps', { size: 14, anchor: 'middle', bold: true, fill: anat1APAL.ink }))
  p.push(anat1ATxt(70, 80, 'shoulder', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(70, 96, 'anchor, step 0', { size: 11.5, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1ATxt(230, 92, 'elbow', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(430, 92, 'wrist', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(498, 92, 'fingertip', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(anat1ADot(70, 120, 8, anat1APAL.white, anat1APAL.structure))
  p.push(anat1ALine(78, 120, 230, 120, anat1APAL.structure, 7))
  p.push(anat1ADot(230, 120, 7, anat1APAL.white, anat1APAL.structure))
  p.push(anat1ALine(238, 120, 430, 120, anat1APAL.structure, 7))
  p.push(anat1ADot(430, 120, 6, anat1APAL.white, anat1APAL.structure))
  p.push(`<path d="M 438,110 L 496,110 L 506,120 L 496,130 L 438,130" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.6"/>`)
  p.push(anat1ADot(498, 120, 3.5, anat1APAL.accent))
  p.push(anat1ALine(70, 132, 70, 164, anat1APAL.conn, 1.2, '3 3'))
  p.push(anat1ALine(230, 132, 230, 164, anat1APAL.conn, 1.2, '3 3'))
  p.push(anat1ALine(430, 132, 430, 164, anat1APAL.conn, 1.2, '3 3'))
  p.push(anat1ALine(498, 132, 498, 164, anat1APAL.conn, 1.2, '3 3'))
  p.push(anat1ATxt(70, 182, 'step 0', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(230, 182, 'step 1', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(430, 182, 'step 2', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(498, 182, 'step 3', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1AArrow(70, 202, 430, 202, anat1APAL.accent, 1.8))
  p.push(anat1ATxt(250, 226, 'wrist vs shoulder: 2 steps', { size: 13.5, anchor: 'middle', bold: true }))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1AFig4({ aria }: { aria: string }): string {
  const W = 640
  const H = 430
  const p: string[] = []
  p.push(anat1ATxt(320, 30, 'the 2 divisions of the body', { size: 15, anchor: 'middle', bold: true, fill: anat1APAL.ink }))
  p.push(`<circle cx="300" cy="86" r="24" fill="${anat1APAL.tintA}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
  p.push(anat1ALine(300, 110, 300, 128, anat1APAL.structure, 2.2))
  p.push(`<rect x="278" y="128" width="44" height="196" rx="14" fill="${anat1APAL.tintA}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
  p.push(`<path d="M 276,142 Q 300,128 324,142" fill="none" stroke="${anat1APAL.teal}" stroke-width="2"/>`)
  p.push(`<path d="M 284,296 Q 300,308 316,296" fill="none" stroke="${anat1APAL.teal}" stroke-width="2"/>`)
  p.push(anat1ALine(280, 142, 252, 268, anat1APAL.teal, 7))
  p.push(anat1ALine(320, 142, 348, 268, anat1APAL.teal, 7))
  p.push(anat1ADot(252, 272, 5, anat1APAL.white, anat1APAL.teal))
  p.push(anat1ADot(348, 272, 5, anat1APAL.white, anat1APAL.teal))
  p.push(anat1ALine(290, 322, 284, 408, anat1APAL.teal, 7))
  p.push(anat1ALine(310, 322, 316, 408, anat1APAL.teal, 7))
  p.push(anat1ATxt(300, 216, 'axial zone', { size: 12.5, anchor: 'middle', bold: true, fill: anat1APAL.tealInk }))
  p.push(anat1ATxt(300, 356, 'axial: head + neck + trunk', { size: 12.5, anchor: 'middle', fill: anat1APAL.ink }))
  p.push(anat1ATxt(300, 376, 'appendicular: girdles + the 4 limbs', { size: 12.5, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(`<rect x="420" y="84" width="190" height="120" rx="10" fill="${anat1APAL.tintA}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(anat1ATxt(430, 110, 'axial division', { size: 13.5, bold: true }))
  p.push(anat1ATxt(430, 134, 'head + neck + trunk', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ATxt(430, 152, 'the central axis', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ATxt(430, 170, 'carries the midline', { size: 12, fill: anat1APAL.mid }))
  p.push(`<rect x="420" y="232" width="190" height="120" rx="10" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(anat1ATxt(430, 258, 'appendicular division', { size: 13.5, bold: true }))
  p.push(anat1ATxt(430, 282, 'shoulder + pelvic girdles', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ATxt(430, 300, 'the 4 limbs', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ATxt(430, 318, 'anchored to the axial trunk', { size: 12, fill: anat1APAL.mid }))
  p.push(anat1ALine(420, 144, 322, 200, anat1APAL.conn, 1.2))
  p.push(anat1ALine(420, 292, 348, 272, anat1APAL.conn, 1.2))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1AFig5({ aria }: { aria: string }): string {
  const W = 640
  const H = 300
  const p: string[] = []
  p.push(anat1ATxt(320, 28, 'the 3 patient positions drilled in this lesson', { size: 14, anchor: 'middle', bold: true, fill: anat1APAL.ink }))
  p.push(`<rect x="20" y="44" width="190" height="200" rx="10" fill="${anat1APAL.white}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="225" y="44" width="190" height="200" rx="10" fill="${anat1APAL.white}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="430" y="44" width="190" height="200" rx="10" fill="${anat1APAL.white}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(anat1ATxt(115, 70, 'supine: face up', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(320, 70, 'prone: face down', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(525, 70, 'lateral decubitus: on the side', { size: 12.5, anchor: 'middle', bold: true }))
  p.push(`<rect x="35" y="186" width="160" height="10" rx="4" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="240" y="186" width="160" height="10" rx="4" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="445" y="186" width="160" height="10" rx="4" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="60" y="160" width="110" height="16" rx="8" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(`<rect x="255" y="160" width="110" height="16" rx="8" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(`<rect x="465" y="160" width="110" height="16" rx="8" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(`<circle cx="182" cy="168" r="10" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(anat1ADot(178, 163, 1.8, anat1APAL.inkOnPaper))
  p.push(anat1ADot(184, 163, 1.8, anat1APAL.inkOnPaper))
  p.push(`<circle cx="387" cy="168" r="10" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(anat1ALine(381, 175, 379, 178, anat1APAL.inkOnPaper, 1.4))
  p.push(anat1ALine(387, 176, 387, 179, anat1APAL.inkOnPaper, 1.4))
  p.push(anat1ALine(393, 175, 395, 178, anat1APAL.inkOnPaper, 1.4))
  p.push(`<circle cx="587" cy="168" r="10" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(anat1ADot(583, 163, 1.8, anat1APAL.inkOnPaper))
  p.push(anat1ALine(597, 168, 601, 168, anat1APAL.structure, 1.6))
  p.push(anat1AArrow(182, 152, 182, 128, anat1APAL.accent, 1.6))
  p.push(anat1ATxt(182, 120, 'face up', { size: 12, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1AArrow(387, 126, 387, 150, anat1APAL.accent, 1.6))
  p.push(anat1ATxt(387, 120, 'face down', { size: 12, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1AArrow(600, 146, 600, 128, anat1APAL.accent, 1.6))
  p.push(anat1ATxt(600, 122, 'face sideways', { size: 12, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1ATxt(115, 236, 'back is down', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(320, 236, 'chest is down', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(525, 236, 'side is down', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1ASol1({ aria }: { aria: string }): string {
  const W = 640
  const H = 240
  const p: string[] = []
  p.push(anat1ATxt(320, 32, 'the locating frame: object + reference + term', { size: 14, anchor: 'middle', bold: true, fill: anat1APAL.ink }))
  p.push(`<rect x="30" y="64" width="170" height="64" rx="10" fill="${anat1APAL.tintA}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="235" y="64" width="170" height="64" rx="10" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="440" y="64" width="170" height="64" rx="10" fill="${anat1APAL.tintA}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(anat1ATxt(115, 90, 'object', { size: 13.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(115, 112, 'the wrist', { size: 12.5, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(320, 90, 'reference', { size: 13.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(320, 112, 'the elbow', { size: 12.5, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(525, 90, 'term', { size: 13.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(525, 112, 'distal', { size: 12.5, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(217, 102, '+', { size: 15, anchor: 'middle', bold: true, fill: anat1APAL.conn }))
  p.push(anat1ATxt(422, 102, '+', { size: 15, anchor: 'middle', bold: true, fill: anat1APAL.conn }))
  p.push(anat1ATxt(320, 168, 'Assembled: the wrist lies distal to the elbow.', { size: 13.5, anchor: 'middle' }))
  p.push(anat1ATxt(320, 190, 'three slots, one job: locate without ambiguity', { size: 12, anchor: 'middle', fill: anat1APAL.mid }))
  p.push(anat1ATxt(320, 212, 'swap in any object or reference; the frame never changes', { size: 11.5, anchor: 'middle', fill: anat1APAL.tealInk }))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1ASol2({ aria }: { aria: string }): string {
  const W = 640
  const H = 260
  const p: string[] = []
  p.push(anat1ATxt(200, 40, 'same side', { size: 13.5, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(460, 40, 'opposite side', { size: 13.5, anchor: 'middle', bold: true }))
  p.push(anat1ALine(140, 56, 140, 216, anat1APAL.conn, 1.2, '4 4'))
  p.push(anat1ATxt(140, 50, 'midline', { size: 11, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1ALine(460, 56, 460, 216, anat1APAL.conn, 1.2, '4 4'))
  p.push(anat1ATxt(460, 50, 'midline', { size: 11, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1ADot(200, 116, 6, anat1APAL.accent))
  p.push(anat1ADot(200, 196, 6, anat1APAL.accent))
  p.push(anat1ALine(200, 122, 200, 190, anat1APAL.structure, 2.2))
  p.push(anat1ATxt(212, 120, 'right shoulder', { size: 12.5 }))
  p.push(anat1ATxt(212, 200, 'right hip', { size: 12.5 }))
  p.push(anat1ADot(510, 116, 6, anat1APAL.accent))
  p.push(anat1ADot(410, 196, 6, anat1APAL.accent))
  p.push(anat1ALine(510, 122, 410, 190, anat1APAL.warn, 2.2))
  p.push(anat1ATxt(522, 120, 'right shoulder', { size: 12.5 }))
  p.push(anat1ATxt(398, 200, 'left hip', { size: 12.5, anchor: 'end' }))
  p.push(anat1ATxt(200, 244, 'ipsilateral: 0 crossings', { size: 13, anchor: 'middle', bold: true, fill: anat1APAL.tealInk }))
  p.push(anat1ATxt(460, 244, 'contralateral: 1 crossing', { size: 13, anchor: 'middle', bold: true, fill: anat1APAL.warn }))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1ASol3({ aria }: { aria: string }): string {
  const W = 640
  const H = 230
  const p: string[] = []
  p.push(anat1ATxt(160, 56, 'supine', { size: 14, anchor: 'middle', bold: true }))
  p.push(anat1ATxt(480, 56, 'prone', { size: 14, anchor: 'middle', bold: true }))
  p.push(`<rect x="40" y="150" width="240" height="12" rx="5" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="360" y="150" width="240" height="12" rx="5" fill="${anat1APAL.tintB}" stroke="${anat1APAL.sep}" stroke-width="1.2"/>`)
  p.push(`<rect x="70" y="126" width="170" height="16" rx="8" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(`<rect x="390" y="126" width="170" height="16" rx="8" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(`<circle cx="252" cy="134" r="10" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(anat1ADot(248, 129, 1.8, anat1APAL.inkOnPaper))
  p.push(anat1ADot(254, 129, 1.8, anat1APAL.inkOnPaper))
  p.push(`<circle cx="572" cy="134" r="10" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="1.8"/>`)
  p.push(anat1ALine(566, 141, 564, 144, anat1APAL.inkOnPaper, 1.4))
  p.push(anat1ALine(572, 142, 572, 145, anat1APAL.inkOnPaper, 1.4))
  p.push(anat1ALine(578, 141, 580, 144, anat1APAL.inkOnPaper, 1.4))
  p.push(anat1AArrow(252, 122, 252, 100, anat1APAL.accent, 1.6))
  p.push(anat1ATxt(252, 92, 'face up', { size: 12, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1AArrow(572, 100, 572, 122, anat1APAL.accent, 1.6))
  p.push(anat1ATxt(572, 92, 'face down', { size: 12, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1ATxt(320, 212, 'the face tells them apart: up means supine, down means prone', { size: 12.5, anchor: 'middle', fill: anat1APAL.mid }))
  return anat1ASvg(W, H, aria, p.join(''))
}

function anat1ASol4({ aria }: { aria: string }): string {
  const W = 640
  const H = 240
  const p: string[] = []
  p.push(anat1ATxt(320, 40, 'midline', { size: 11.5, anchor: 'middle', fill: anat1APAL.tealInk }))
  p.push(anat1ALine(320, 48, 320, 188, anat1APAL.conn, 1.2, '4 4'))
  p.push(anat1ADot(320, 116, 6.5, anat1APAL.accent))
  p.push(anat1ATxt(348, 112, 'sternum: on the midline', { size: 12.5 }))
  p.push(anat1ADot(296, 140, 5, anat1APAL.white, anat1APAL.structure))
  p.push(anat1ADot(344, 140, 5, anat1APAL.white, anat1APAL.structure))
  p.push(anat1ATxt(348, 168, 'nipples: off the midline', { size: 12.5 }))
  p.push(anat1AArrow2(296, 122, 318, 120, anat1APAL.accent, 1.6))
  p.push(anat1AArrow2(322, 120, 344, 122, anat1APAL.accent, 1.6))
  p.push(anat1ATxt(320, 220, 'the sternum is medial to the nipple; the nipple is lateral to the sternum', { size: 13, anchor: 'middle', bold: true }))
  return anat1ASvg(W, H, aria, p.join(''))
}

export const lessonAnat101: Lesson = {
  id: 'anat-the-position-and-the-terms-by-drill',
  number: '1.1',
  title: 'The Position and the Terms by Drill',
  concepts: [
    'anatomical position',
    'directional pairs',
    'midline as datum',
    'proximal and distal',
    'supine, prone, lateral decubitus',
    'axial and appendicular',
  ],
  objectives: [
    'State the 5 components of the anatomical position and explain why the convention exists at all.',
    'Use the 6 directional pairs correctly, including their registers (limb only proximal/distal; trunk register ventral/dorsal).',
    'Name the ward patient positions (supine, prone, lateral decubitus) and split the body into axial and appendicular divisions.',
    'Build locating sentences with the object + reference + term frame, and repair broken ones.',
    'Avoid the classic traps: patient left vs observer right, proximal/distal on the trunk, and unnamed references.',
  ],
  prerequisites: [],
  blocks: [
    { kind: 'heading', text: 'Why anatomy needs a frame before it needs facts' },
    {
      kind: 'para',
      text:
        'Anatomy is a descriptive science, and that single word — descriptive — creates its oldest engineering problem. If I say a bump sits above the knee, above when the patient is standing, or lying down, or bent over a table? If I say a vein is on the left, left of whom: the patient, the surgeon standing at the foot of the bed, or the reader of the chart? Every anatomical sentence you will ever write or read is an answer to those hidden questions, and medicine made the answers uniform by convention rather than by argument. Before you learn a single bone or nerve, you learn the frame that every later description assumes, because a description is only as good as the frame it is made in.',
    },
    {
      kind: 'para',
      text:
        'The frame is a contract with two clauses. First clause: whenever we describe a body, we mentally place that body in one standard posture, no matter how it is actually sitting, lying, folded or draped in front of us. Second clause: within that posture, every direction word has one agreed meaning anchored to the body itself, not to the room, not to the observer, and not to the moment. The payoff is repeatability. A description written in a dissecting room in one country is decoded, decades later, in an operating theatre in another, with zero drift, because both sides silently reconstructed the same standard posture before reading a single word.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the anatomical position',
      text:
        'The anatomical position is the universal reference posture of human anatomy: the body stands erect, eyes and gaze directed forward, feet flat on the floor and pointing forward, arms hanging at the sides, and palms of the hands facing forward. All directional terms in anatomy are defined with reference to a body placed in this position, regardless of the position the body actually occupies.',
    },
    {
      kind: 'para',
      text:
        'Notice that the definition is a list, and the list has exactly 5 components. Say them in order until they are automatic: (1) the body stands erect; (2) the eyes and gaze face forward; (3) the feet are flat on the floor and point forward; (4) the arms hang at the sides; (5) the palms face forward. Each component exists to kill a specific ambiguity, and if you drop any one of them the frame leaks. Drop the gaze clause and you cannot say whether the face or the back of the head leads. Drop the palms clause and the two forearm bones trade places, which is the deepest trap in this lesson and is explained just below.',
    },
    { kind: 'list', items: [
      'Component 1 — erect standing: the long axis of the body is vertical, so superior and inferior mean upward and downward along it.',
      'Component 2 — eyes and gaze directed forward: the face defines anterior for the whole body.',
      'Component 3 — feet flat and pointing forward: the walking direction agrees with the gaze, so forward is one direction, not two.',
      'Component 4 — arms hanging at the sides: the limbs adopt their reference alignment, ready for the limb register of terms.',
      'Component 5 — palms facing forward: the forearms are fully supinated, which locks the two forearm bones into fixed positions.',
    ], ordered: true },
    {
      kind: 'para',
      text:
        'The fifth component deserves its own paragraph, because it is the one honest oddity in the contract. Palms forward is not how relaxed human beings stand; a person idly standing lets the forearms rotate so the palms face the thighs. The convention forces the palms forward because that twist — supination of the forearm — pins the radius and the ulna side by side without crossing. With the palms forward, the radius (the thumb-side bone) always sits lateral and the ulna always medial, no matter how the real patient is actually holding their arms. Supination is what makes medial/lateral and radial/ulnar talk about the forearm stable. Every time you wonder why anatomy insists on such an artificial pose, remember: the pose is not describing people, it is freezing a joint rotation so that words stop sliding.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why not just describe bodies as you find them?',
      text:
        'Because bodies found in clinics are folded, draped, rotated and positioned for treatment, and a vocabulary bolted to those states would change meaning with every posture. The anatomical position is a piece of reference-frame engineering: one frozen posture supplies the datum, and every actual posture is then reported as a deviation from it. This is the same trick mathematics plays with a coordinate axis — nobody lives on the x axis, but every point is stated using it.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'A convention with a five-century paper trail',
      text:
        'The habit of showing the body erect and facing the reader goes back to the Renaissance dissectors; Vesalius printed his standing, front-facing figures in De humani corporis fabrica in 1543, in an era shortly before William Harvey was demonstrating the circulation of the blood. What the Renaissance drew, the nineteenth century standardised: the Basle Nomina Anatomica of 1895 turned a loose house style into an agreed vocabulary. The words you drill in this lesson are the surviving output of that long negotiation, which is why they feel bureaucratic — they are a treaty, not a fashion.',
    },
    {
      kind: 'para',
      text:
        'One more term earns its place before the pairs: the midline. The midline is the imaginary vertical line that divides the body into symmetric left and right halves when the body stands in the anatomical position. It runs through the nose, the sternum and the navel. The midline is the single most important object in this lesson because four of the six directional pairs are secretly measurements against it: medial and lateral are distances from the midline, and ipsilateral and contralateral are statements about which side of it something occupies. Keep the midline visible in your head and half of the vocabulary becomes geometry.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 1 · The anatomical position drawn frontally, with all 5 components called out. The dashed line is the midline, the datum for the medial/lateral and ipsilateral/contralateral pairs. Every descriptive sentence in anatomy silently assumes this figure.',
      svg: anat1AFig1({ aria: 'Stick figure in the anatomical position with 5 numbered callouts: erect standing, eyes gaze forward, feet flat and pointing forward, arms at the sides, palms facing forward' }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'anatomical position', def: 'The universal reference posture: erect, gaze forward, feet flat and forward, arms at the sides, palms forward. All directional terms are defined against it.' },
        { term: 'midline', def: 'The imaginary vertical line dividing the body into left and right halves; passes through nose, sternum and navel; the datum for medial/lateral and laterality terms.' },
        { term: 'supination (forearm)', def: 'Rotation of the forearm so the palm faces forward or upward; in the anatomical position it fixes the radius lateral to the ulna.' },
        { term: 'pronation (forearm)', def: 'The opposite rotation: palm faces backward or downward and the radius crosses over the ulna; the reason relaxed standing cannot serve as the reference posture.' },
        { term: 'decubitus', def: 'From the Latin for lying down; in ward usage, combined as lateral decubitus (lying on the side), and in decubitus ulcer, a pressure sore caused by lying in one position too long.' },
      ],
    },
    { kind: 'heading', text: 'The 6 directional pairs, drilled' },
    {
      kind: 'para',
      text:
        'Directional anatomy is built from exactly 6 directional pairs, and every pair works the same way: two antonym words that measure a relationship between two structures along one axis. The words never stand alone. Superior, by itself, is an unfinished thought — superior to what? Each term answers a comparison, and the pair it belongs to tells you which axis the comparison runs along: height (superior/inferior), front-back (anterior/posterior), side-to-side (medial/lateral), along-the-limb (proximal/distal), depth (superficial/deep) and side-agreement (ipsilateral/contralateral). Drill them as completed sentences with a real structure pair each, exactly as the next six paragraphs do, and the vocabulary stops being a list to memorise and becomes a set of measurements you can run from memory.',
    },
    {
      kind: 'para',
      text:
        'Pair 1 — superior / inferior. Superior means nearer the head end; inferior means nearer the feet end, both measured along the erect long axis of the body. The pair is global: it applies anywhere in the body and is one of the safest pairs to use because the reference (the head end) is built into the convention itself. Real drill: the cranium is superior to the waist, so the waist is inferior to the cranium — both directions of the same comparison are always available, and fluent writers pick whichever reads more naturally. Radiologists use the pair constantly: an inhaled coin seen on a chest film is described by how far inferior it has travelled.',
    },
    {
      kind: 'para',
      text:
        'Pair 2 — anterior / posterior. Anterior means nearer the front of the body; posterior means nearer the back. Front and back are defined by the anatomical position itself: the face and belly lead, the spine and shoulder blades trail. In the trunk register this pair carries two honourable synonyms — ventral for anterior and dorsal for posterior — words inherited from comparative anatomy where animals do not stand erect, so their belly surface genuinely is their ventral surface. Real drill: the sternum is anterior to the heart, and the heart is posterior to the sternum; the spinal cord runs posterior to the vertebral bodies. Do not be alarmed when an anaesthetist says epidural instead: that is a named space, not a rival terminology.',
    },
    {
      kind: 'para',
      text:
        'Pair 3 — medial / lateral. Medial means nearer the midline; lateral means farther from it. This pair is the one that absolutely requires a visible datum: the midline from Figure 1. Real drill: in the anatomical position the thumb-side bone of the forearm, the radius, is lateral to the little-finger-side bone, the ulna — which is exactly the fact that the palms-forward component protects. Another: the little toes are the most lateral structures of the foot, the great toe the most medial. The classic error here is dropping the reference and using medial/lateral as free-floating vibes; the fix appears in the traps section, and the drill set below works the sternum-versus-nipple comparison that examiners love.',
    },
    {
      kind: 'para',
      text:
        'Pair 4 — proximal / distal. Proximal means nearer the limb attachment to the trunk; distal means farther from it. This pair is the registered specialist of the six: it lives in the limb register only, because its datum is the limb anchor where the limb joins the axial body — the shoulder for the upper limb, the hip for the lower limb. Real drill: the elbow is distal to the shoulder, the wrist distal to the elbow, the fingertips the most distal structures of the upper limb. Calling the knee proximal on the trunk makes no sense — the trunk has no anchor, because it IS the anchor. The derivation below turns this pair into counting arithmetic, and the drill set grades the ladder.',
    },
    {
      kind: 'para',
      text:
        'Pair 5 — superficial / deep. Superficial means nearer the body surface; deep means farther from it, along the depth axis that points into the body. This is the only pair whose axis is not a visible compass direction — depth is invisible in any single view, which is why surgical notes rely on it so heavily. Real drill: the skin is superficial to every muscle; in the chest wall the ribs are deep to the pectoralis major but superficial to the pleura; a superficial vein like the great saphenous vein sits in the superficial fascia just under the skin, while the femoral artery runs deep to it in the femoral sheath. Skin graft thickness is graded by exactly this pair.',
    },
    {
      kind: 'para',
      text:
        'Pair 6 — ipsilateral / contralateral. These are the laterality words: they compare the side of one finding with the side of a reference finding, measured in crossings of the midline. Same side as the reference: the finding crosses the midline 0 crossings — ipsilateral. Opposite side: 1 crossing — contralateral. Real drill: pain in the right shoulder joint and a rash on the right knee are ipsilateral findings; the same rash on the left knee is contralateral to the shoulder pain. In neurology the pair is unavoidable — sensory pathways cross, so a lesion on one side of the brain produces contralateral body signs — and in a swelling report, ipsilateral tells the reader the finding is on the same side as the operation scar without ever writing the word right twice.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 2 · The 6 directional pairs mapped onto one body. Each accent double arrow is one axis of comparison; each label carries the pair and its memory hook (head vs waist, front vs back, distance from the midline, trunk anchor, surface vs interior, same side vs opposite side).',
      svg: anat1AFig2({ aria: 'Body map with the 6 directional pairs: superior and inferior, anterior and posterior, medial and lateral, proximal and distal, superficial and deep, ipsilateral and contralateral' }),
    },
    {
      kind: 'para',
      text:
        'Figure 2 is worth re-reading slowly, because the whole vocabulary of the next fifty chapters of your training lives on that one outline. When you meet an unfamiliar directional word later, return to this map in your head: identify the axis the pair runs along, find the datum it measures against, and the meaning usually reconstructs itself. The table below compresses the same six pairs into the exam-ready form: pair, the comparison it makes, the register where it is legal, and one worked structure pair you can recycle under time pressure.',
    },
    {
      kind: 'table',
      caption: 'The 6 directional pairs with registers and one worked structure pair each.',
      head: ['Pair', 'Compares', 'Legal register', 'Worked structure pair'],
      rows: [
        ['superior / inferior', 'height along the long axis', 'whole body', 'cranium is superior to the waist'],
        ['anterior / posterior', 'front vs back', 'whole body (ventral / dorsal in trunk register)', 'sternum is anterior to the heart'],
        ['medial / lateral', 'distance from the midline', 'whole body, needs the midline', 'radius is lateral to the ulna in the anatomical position'],
        ['proximal / distal', 'distance from the limb anchor', 'limbs only', 'wrist is distal to the elbow'],
        ['superficial / deep', 'depth from the surface', 'whole body', 'ribs are deep to the pectoralis major'],
        ['ipsilateral / contralateral', 'side agreement vs a reference', 'laterality statements', 'right shoulder pain and right knee rash are ipsilateral'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three register traps that fail a third of first-year answers',
      text:
        'Trap 1: proximal/distal used on the trunk. There is no limb anchor on the trunk, so the stomach cannot be proximal or distal to anything — use superior/inferior there. Trap 2: medial/lateral without a named reference. Saying a lesion is lateral is meaningless; say lateral to what. Trap 3: left/right taken from the observer. Left and right always belong to the patient, so on an abdominal examination your right hand usually rests on the patient left side. Every confusing ward sentence you will ever read traces back to one of these three leaks.',
    },
    {
      kind: 'derivation',
      title: 'From shoulder to wrist: counting distal steps',
      statement:
        'Claim: if the shoulder is the limb anchor, the wrist lies 2 steps distal to the shoulder. Count the steps along the joint chain and add them.',
      steps: [
        { label: 'Anchor the chain', formula: '\\text{shoulder} = \\text{step 0}', explanation: 'The limb register measures every distance from the trunk attachment, so the shoulder is the zero of the scale.' },
        { label: 'First joint out', formula: '\\text{shoulder} \\to \\text{elbow} = 1 \\text{ step}', explanation: 'One joint separates the shoulder from the elbow, so the elbow is 1 step distal to the anchor.' },
        { label: 'Second joint out', formula: '\\text{elbow} \\to \\text{wrist} = 1 \\text{ step}', explanation: 'One further joint separates elbow from wrist, so the wrist is 1 step distal to the elbow.' },
        { label: 'Add the steps', formula: '1 + 1 = 2 \\text{ steps}', explanation: 'Distal distance accumulates additively along the chain; no step is skipped and none is counted twice.' },
      ],
      result:
        'The wrist lies 2 steps distal to the shoulder — and the shoulder lies 2 steps proximal to the wrist. Fingertips would add a third step.',
    },
    {
      kind: 'equation',
      latex: '\\text{steps}(A \\to C) = \\text{steps}(A \\to B) + \\text{steps}(B \\to C) \\tag{2}',
      note: 'Distal step counts are additive along the limb chain (A to B to C), which is why the shoulder-to-wrist count is a sum: 1 + 1 = 2 steps. Counting is arithmetic, never guessing.',
    },
    {
      kind: 'formula',
      name: 'The locating frame: object + reference + term',
      latex: '\\text{Locating sentence} = \\text{object} + \\text{reference} + \\text{directional term} \\tag{1}',
      note: 'Every unambiguous anatomical location fills exactly these three slots. If a slot is empty the sentence can be repaired; if a sentence has no empty slot it can still be wrong (wrong term, wrong side), but it can at least be checked.',
    },
    { kind: 'heading', text: 'Patient positions: the 3 ward words' },
    {
      kind: 'para',
      text:
        'Anatomy describes the frame; wards describe actual bodies, and they do it with a small set of position words that you must be able to decode instantly. This lesson drills the 3 patient positions that carry almost all the clinical load: supine, prone and lateral decubitus. A family of seated-to-reclined angles (the Fowler positions) exists for head-up bed angles; recognise the name at survey depth, but keep the three primary words primary, because every chart entry, radiology request and theatre list uses them.',
    },
    {
      kind: 'para',
      text:
        'Supine: the body lies horizontal, face up, back down. Supine is the default of resuscitation, most abdominal examinations, and nearly all spine and abdominal surgery, because the anterior body — the operating surface — faces the ceiling and the anaesthetist owns the airway. Drill sentence: the patient was placed supine for an appendectomy through a gridiron incision. Memory hook: the face points up, so soles of the feet rest on the mattress; on a radiograph request, supine tells the technician which way the film relationship runs.',
    },
    {
      kind: 'para',
      text:
        'Prone: the body lies horizontal, face down, chest down. Prone is the position of posterior access — spine surgery, some neurosurgical and buttock procedures — and, in intensive care, of the prone turn: patients with severe lung failure are deliberately laid prone for hours because oxygenation improves when the back of the lung is unloaded. The cost is pressure: face-down lying puts weight on face, shoulders, chest and knees, which is why pressure-care charts are obsessed with how long a patient has stayed prone. Drill sentence: the laminectomy was performed with the patient prone.',
    },
    {
      kind: 'para',
      text:
        'Lateral decubitus: the body lies on its side, one side down. The word decubitus is Latin for lying down, and ward speech clips it fast: a lateral decubitus position for a hip or lung procedure, and — the same root, one shift of meaning — a decubitus ulcer, the pressure sore that forms where a lying patient never gets relieved. The recovery position taught in first aid is a lateral decubitus with an airway logic: side-lying lets gravity drain the mouth. Drill sentence: lumbar puncture is performed in the lateral decubitus position so the spine can be flexed and the midline counted.',
    },
    {
      kind: 'figure',
      caption:
        'Figure 3 · The 3 patient positions drawn from above. The face is the tell: supine points it up, prone buries it, lateral decubitus turns it sideways. Beds, theatre tables and radiology gantries all assume you can decode these three words without thinking.',
      svg: anat1AFig5({ aria: 'Three panels showing supine face up, prone face down, and lateral decubitus lying on the side, each drawn as a patient on a bed' }),
    },
    {
      kind: 'para',
      text:
        'Figure 3 is the ward decoder worth internalising: read the face and you have the word. Face to the ceiling means supine; face to the mattress means prone; face to the wall of the room means lateral decubitus, and the chart should ideally say which side is down. Practice by narrating any ward scene you walk past — patient orientation first, structures second — and the three words become as automatic as left and right.',
    },
    { kind: 'heading', text: 'The 2 divisions: axial and appendicular' },
    {
      kind: 'para',
      text:
        'Directional words locate structures within the frame; the last piece of scaffolding carves the frame itself into regions. Anatomists split the body into 2 divisions. The axial division is the central axis: head, neck and trunk. The appendicular division is everything hung off that axis: the upper and lower limbs together with the two girdles that anchor them, the shoulder girdle and the pelvic girdle. The split is not decorative — it organises muscle groups into axial and appendicular teams, organises skeleton chapters in the same order, and in the wards it quietly separates central problems (stroke, spine, abdomen) from limb problems (fracture, joint, peripheral nerve).',
    },
    {
      kind: 'para',
      text:
        'The girdles deserve one honest sentence of anatomy so the division is not misdrawn: the shoulder girdle (clavicle and scapula) and the pelvic girdle (hip bone) belong to the appendicular division even though they hug the trunk, because their job is attachment — they are the washers and bolts that bolt a limb onto the axial frame. The shoulder joint is therefore an appendicular joint that happens to sit on the axial trunk, which is exactly why shoulder injuries are described with the limb register (proximal/distal from the shoulder anchor) while the axilla they move against is axial territory — Figure 4 maps the whole split on one silhouette.',
    },
    { kind: 'list', items: [
      'Axial division — head: cranium and face.',
      'Axial division — neck: the column between head and trunk.',
      'Axial division — trunk: thorax, abdomen and pelvis.',
      'Appendicular division — shoulder girdle: clavicle and scapula.',
      'Appendicular division — upper limb: arm, forearm and hand.',
      'Appendicular division — pelvic girdle: the hip bone.',
      'Appendicular division — lower limb: thigh, leg and foot.',
    ] },
    {
      kind: 'figure',
      caption:
        'Figure 4 · The 2 divisions mapped on one silhouette. The tinted central column is the axial division (head, neck, trunk); the limbs and their girdle arcs are appendicular. Note the convention: girdles count as appendicular because their job is anchoring limbs.',
      svg: anat1AFig4({ aria: 'Body silhouette split into the axial division of head, neck and trunk and the appendicular division of girdles and the four limbs, with two legend panels' }),
    },
    { kind: 'heading', text: 'The description craft: sentences that locate' },
    {
      kind: 'para',
      text:
        'Everything so far — the posture, the pairs, the registers — exists to serve one artefact: the locating sentence. The formula card earlier in the lesson states its shape as equation (1): object + reference + term. The object is the structure being located; the reference is a landmark the reader can independently find; the term is the directional word that joins them, and the term is legal only when object and reference live in the same register. A sentence missing any slot is incomplete but repairable; a sentence with all three can still be wrong, but it can be checked, and checkable is the entire point of a convention. Read any good surgical note and you will find the frame running underneath every line like rebar inside concrete.',
    },
    {
      kind: 'para',
      text:
        'Choosing the reference is where craft actually lives, so here are the three rules of thumb. Pick something palpable or visible on every patient, not something you must image to find; pick something unique, so two readers cannot disagree about which landmark was meant; and pick something in the same region and register as the object, because a reference on the wrong side of the frame forces an illegal pair. Compare the weak and strong versions: the tendon is distal (no reference — unrepairable) versus the tendon is 3 cm distal to the wrist crease (object, distance, reference, term — anyone can find it).',
    },
    { kind: 'list', items: [
      'The thyroid gland is inferior to the larynx — height axis, both structures axial, register legal.',
      'The heart is posterior to the sternum — front and back axis; in the trunk register ventral/dorsal would carry the same claim.',
      'The great toe is medial to the little toe — midline axis within the foot, datum visible without imaging.',
      'The femur is deep to the quadriceps muscles — depth axis, the one pair that never reduces to a compass direction.',
    ] },
    {
      kind: 'example',
      title: 'Example — build a locating sentence for a wrist laceration',
      steps: [
        'Setup: a laceration on the wrist must be charted so any colleague can reconstruct the site; assemble the frame object + reference + term.',
        'Now choose the object: the laceration is the thing being located, described by its own length.',
        'So choose the reference: the elbow crease is palpable on every patient and sits in the same limb.',
        'Now choose the term: the wrist is farther from the shoulder than the elbow crease, so the limb register applies and the term is distal.',
        'Check the registers: object and reference share the limb, so proximal/distal is legal here; a trunk reference would have forced superior/inferior instead.',
        'Hence the chart line reads: a 4 cm laceration on the left forearm, 3 cm distal to the elbow crease.',
      ],
      figures: [
        {
          caption: 'The frame for this solution: object (laceration at the wrist), reference (elbow crease), term (distal) — assembled into one chart line.',
          svg: anat1ASol1({ aria: 'Three boxes labelled object, reference and term joining into the sentence the wrist lies distal to the elbow' }),
        },
      ],
      answer: 'A 4 cm laceration on the left forearm, 3 cm distal to the elbow crease — object, reference and term all present and register-legal.',
    },
    {
      kind: 'example',
      title: 'Example — a laterality drill: same side or opposite side?',
      steps: [
        'Setup: a chart records pain in the right shoulder joint and a healing fracture near the right hip; decide whether the fracture is ipsilateral or contralateral to the pain.',
        'Now fix the reference: the right shoulder pain is the finding everything is compared against.',
        'So locate the second finding: the fracture sits on the right side, the same side of the midline as the reference.',
        'Count the crossings: a path from the right shoulder to the right hip never crosses the midline, so the count is 0 crossings.',
        'Check the vocabulary: 0 crossings means ipsilateral; 1 crossing would have meant contralateral.',
        'Hence the fracture is ipsilateral to the shoulder pain, and the chart can say so without writing the word right a second time.',
      ],
      figures: [
        {
          caption: 'The crossing test for this solution: same-side findings join by a path with 0 crossings (ipsilateral); opposite-side findings cross the midline once (contralateral).',
          svg: anat1ASol2({ aria: 'Two midline diagrams: same side dots joined without crossing labelled ipsilateral 0 crossings, and opposite side dots joined by a line crossing the midline once labelled contralateral 1 crossing' }),
        },
      ],
      answer: 'Ipsilateral — the path between the two findings makes 0 crossings of the midline.',
    },
    {
      kind: 'para',
      text:
        'Now the traps, three of them, all visible in real charts. Trap one: left and right belong to the patient, not the observer. When you face a supine patient from the foot of the bed, your right hand rests on their left side; a chart that records sides from the examiner mirror-image flips every later finding. Practice the reflex: say the patient left side out loud while palpating with your right hand until the two stop competing. Trap two: proximal/distal on the trunk. The trunk is the anchor of the limb register, not a member of it — the stomach is superior or inferior to things, never proximal. Trap three: medial/lateral with no named reference. Lateral to what? If the sentence cannot complete with to, it is not a location, it is a shrug.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The observer mirror: the most expensive silent error in medicine',
      text:
        'A resident charts a 2 cm nodule 3 cm lateral to the left nipple, standing at the head of the bed. The next reader assumes patient-side language — correctly — but the resident counted from their own mirrored left. The nodule is now on the wrong side of the chest in the record, and every later comparison compounds the flip. Sides are always the patient sides; distance and direction are always in the anatomical frame; and both conventions are invisible when they fail, which is why they are drilled in lesson one rather than chapter ten.',
    },
    {
      kind: 'para',
      text:
        'A closing ritual worth adopting for every description you write: assemble the frame (object, reference, term), then say the antonym of your term back-to-front — if I wrote the wrist is distal to the elbow, say the elbow is proximal to the wrist — and confirm the reversed sentence is also true. If the reversed sentence is false, one of your slots is filled wrongly, usually the reference. Thirty seconds of this symmetry check catches most term errors before a colleague ever reads them, and it is exactly the skill the drill set below grades.',
    },
    { kind: 'heading', text: 'Exam corner: the vocabulary every stem assumes' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and NEXT papers ask direct single-liner term questions from this ground — which bone is lateral in the anatomical position, name the position from a one-line scenario, pick the legal pair for a given structure comparison — and they do it as cheap marks precisely because the vocabulary must be reflexive. USMLE Step 1 rarely defines the terms; it assumes them, and stems lean on that assumption: a 2 cm lesion distal to the elbow crease, contralateral weakness, a supine trauma film — the stem language is doing real work, and misreading one term flips the answer. MCAT passages borrow the same frame when anatomy appears in a biological-contexts passage. Be honest with yourself about what this is: assumed entry vocabulary that exam writers spend zero words re-teaching, not a prediction about any particular paper.',
    },
    {
      kind: 'para',
      text:
        'Train for that register actively rather than by re-reading. Cover the table earlier in this lesson, rebuild all six rows from memory, and then do the same for the 5 components of the posture and the 3 ward positions. When you read any anatomy or clinical text this week, run a highlighter over every directional term and expand one of them into its full frame — object, reference, term — on paper. The drill set below runs the same skills at six difficulty levels, from recall to protocol design, and every worked solution models the symmetry check you just learned.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the position and the terms',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Name the universal reference posture of anatomy and list all of its components in order.',
              solution: [
                'Setup: the question asks for the posture every directional term is defined against, plus the full list of parts that make it up.',
                'Now recall the name: descriptions are only repeatable if all writers reconstruct one standard stance, and that stance is the anatomical position.',
                'So list the 5 components: erect standing; eyes and gaze directed forward; feet flat and pointing forward; arms hanging at the sides; palms facing forward.',
                'Check the count: five components, and each one protects a specific term pair, with palms forward protecting the forearm bones.',
                'Hence the posture is the anatomical position, with the 5 components as listed in order.',
              ],
              answer: 'The anatomical position: erect standing; eyes gaze forward; feet flat and pointing forward; arms at the sides; palms facing forward.',
            },
            {
              q: 'Fill the term and name the axis: the cranium is ___ to the waist.',
              solution: [
                'Setup: build the frame — object (cranium), reference (waist), term to be chosen along the correct axis.',
                'Now identify the axis: the two structures differ in height along the erect long axis, so the height pair superior/inferior applies.',
                'So choose the term: the cranium is nearer the head end, and nearer the head end is superior.',
                'Check the antonym: the waist is inferior to the cranium, and the reversed sentence is true, so the term is consistent.',
                'Hence the cranium is superior to the waist, on the height axis (the waist is inferior to the cranium).',
              ],
              answer: 'superior — the cranium is superior to the waist, and the waist is inferior to the cranium.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Complete with the correct register: the ankle is ___ to the knee. Justify why that pair and not another.',
              solution: [
                'Setup: the frame pairs the ankle (object) with the knee (reference); both sit in the same limb, so the register must be tested before any term is written.',
                'Now test the register: object and reference share the lower limb anchored at the hip, so the limb register proximal/distal is legal here.',
                'So choose the term: the ankle is farther from the trunk attachment than the knee, and farther from the anchor is distal.',
                'Check the antonym: the knee is proximal to the ankle, and the reversed sentence is true.',
                'Hence the ankle is distal to the knee (the knee is proximal to the ankle).',
              ],
              answer: 'distal — the ankle is distal to the knee along the limb anchored at the hip.',
            },
            {
              q: 'A ward note reads: the wound sits ventral on the trunk. Restate it in the register every textbook shares, and name the axis.',
              solution: [
                'Setup: the note uses the trunk register synonym ventral; the task is translation into the universal pair plus a statement of the axis.',
                'Now decode the synonym: ventral is the trunk-register word for the front surface, paired with dorsal for the back.',
                'So translate: the universal pair for front and back is anterior/posterior, so ventral on the trunk becomes anterior on the trunk.',
                'Check the axis: front versus back is the anterior/posterior axis, distinct from height and depth; dorsal/posterior is the antonym, not an alternative location.',
                'Hence the wound lies on the anterior trunk surface (front axis), and anterior is the register every reader shares.',
              ],
              answer: 'The wound is on the anterior trunk — ventral is the trunk-register synonym for anterior.',
            },
            {
              q: 'Sternum versus nipple: which is the medial structure, and what datum decides it?',
              solution: [
                'Setup: a medial/lateral question is never answered without naming the datum, so fix the datum first.',
                'Now name the datum: the midline, the vertical line through nose, sternum and navel that splits the body into left and right halves.',
                'So measure the sternum: it is crossed by the midline itself, so its distance from the datum is zero.',
                'So measure the nipples: they sit one on each side, roughly symmetric, each at a clear nonzero distance from the midline.',
                'Check the comparison: nearer the midline is medial, farther is lateral, so the zero-distance structure wins the medial claim.',
                'Hence the sternum is medial to the nipples (the nipples are lateral to the sternum), and the midline is the datum that decided it.',
              ],
              figures: [
                {
                  caption: 'The datum for this solution: the sternum sits on the midline, the nipples sit off it — so the sternum is the medial structure.',
                  svg: anat1ASol4({ aria: 'A midline with the sternum on it and two nipples off it, showing the sternum is medial to the nipples' }),
                },
              ],
              answer: 'The sternum — it lies on the midline (zero distance), while the nipples lie lateral to it.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'With the shoulder as the limb anchor, how many steps distal is the wrist? Show the chain arithmetic and state the proximal converse.',
              solution: [
                'Setup: anchor the upper limb at the shoulder (step 0) and plan to accumulate distal steps joint by joint.',
                'Now walk the first joint: shoulder to elbow is one joint, so the elbow is 1 step distal to the anchor.',
                'So walk the second joint: elbow to wrist is one more joint, so the wrist is 1 step distal to the elbow.',
                'Now add: 1 + 1 = 2, and distal counts are additive along the chain, so the wrist sits 2 steps distal to the shoulder.',
                'Check the converse: measurement reverses cleanly along a limb, so the shoulder lies 2 steps proximal to the wrist.',
                'Hence the wrist is 2 steps distal to the shoulder anchor (and the shoulder is 2 steps proximal to the wrist).',
              ],
              figures: [
                {
                  caption: 'The ladder for this solution: shoulder (step 0), elbow (1), wrist (2) — the wrist vs shoulder count is 2 steps.',
                  svg: anat1AFig3({ aria: 'An arm ladder showing shoulder at step 0, elbow at step 1, wrist at step 2 and fingertip at step 3, with the label wrist vs shoulder 2 steps' }),
                },
              ],
              answer: '2 steps distal (conversely, the shoulder is 2 steps proximal to the wrist).',
            },
            {
              q: 'A chart records pain in the right shoulder and swelling of the left knee. Same team or opposite? Name the relationship and count the crossings.',
              solution: [
                'Setup: fix the reference finding (right shoulder pain) and classify the second finding (left knee swelling) by midline crossings.',
                'Now trace the second finding: the knee swelling sits on the left side of the midline.',
                'So trace the reference: the shoulder pain sits on the right side of the midline.',
                'Now count: any path joining a right-side finding to a left-side finding must cross the midline exactly once, so the count is 1 crossing.',
                'Check the vocabulary: 1 crossing means contralateral; 0 crossings would have meant ipsilateral.',
                'Hence the knee swelling is contralateral to the shoulder pain, by 1 crossing of the midline.',
              ],
              answer: 'Contralateral — the findings sit on opposite sides, 1 crossing of the midline.',
            },
            {
              q: 'A post-operative spinal patient must spend wound-care time lying face down. Name the position, and name one region where pressure will accumulate.',
              solution: [
                'Setup: decode the description face down, horizontal, back up against the 3 patient positions of this lesson.',
                'Now match the position: face up is supine, side-lying is lateral decubitus, so face down must be prone.',
                'So name it: the patient will be nursed prone.',
                'Now audit the cost: prone lying loads the surfaces that face the mattress — face, shoulders, chest, pelvis and knees — so pressure sores are the risk.',
                'Check the ward consequence: turning schedules exist precisely because prone time must be relieved.',
                'Hence the position is prone, with pressure accumulating, for example, over the face and knees (any anterior pressure point works).',
              ],
              figures: [
                {
                  caption: 'The decoder for this solution: face up means supine, face down means prone — the patient in the stem is the right panel.',
                  svg: anat1ASol3({ aria: 'Two bed panels showing supine with face up and prone with face down' }),
                },
              ],
              answer: 'Prone; pressure loads the face, shoulders, chest or knees (any anterior pressure point).',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: in the anatomical position, which forearm bone is the lateral one, and which component of the convention guarantees the answer?',
              solution: [
                'Setup: the question links a bone identity to the convention clause that makes the answer stable.',
                'Now recall the forearm bones: the radius is the thumb-side bone and the ulna is the little-finger-side bone.',
                'So apply the palms-forward clause: palms facing forward means the forearms are fully supinated, so the radius and ulna lie side by side without crossing.',
                'Now measure against the midline: with no crossing, the thumb side stays lateral and the little-finger side stays medial.',
                'Check the failure mode: pronate the forearm (palms to the thighs) and the radius crosses over the ulna — the lateral claim would now flip, which is why the clause exists.',
                'Hence the radius is the lateral forearm bone in the anatomical position, guaranteed by the palms-facing-forward (supination) component.',
              ],
              answer: 'The radius — the palms-forward component (full supination) keeps it lateral to the ulna.',
            },
            {
              q: 'Exam-style: repair the chart line — wound is lateral on the leg, about 3 cm. State what is missing and rewrite it legally.',
              solution: [
                'Setup: audit the line against the locating frame object + reference + term.',
                'Now find the object: the wound, with an approximate size — present.',
                'So hunt the reference: there is none; lateral is floating with nothing to be lateral to, so the sentence is uncheckable.',
                'Now supply a same-register reference: the tibial crest, a palpable ridge on the same leg, in the same limb register.',
                'Check the term against the new frame: the wound sits on the outer side of the crest, and farther from the midline is lateral — the term survives with a reference attached.',
                'Hence the repaired line: a wound about 3 cm long on the left leg, roughly 3 cm lateral to the tibial crest (side stated, reference named, term legal).',
              ],
              answer: 'Missing reference; rewritten as a 3 cm wound on the left leg, about 3 cm lateral to the tibial crest.',
            },
            {
              q: 'Exam-style: a chest radiograph is taken PA — the beam enters the back and leaves the front. Name the entrance and exit surfaces with directional terms, and state why the heart image is sharper than on an AP film.',
              solution: [
                'Setup: decode the abbreviation — PA names the beam path, and the task is to translate that path into directional terms plus one imaging consequence.',
                'Now name the entrance: the beam enters through the back of the chest, and the back surface is posterior.',
                'So name the exit: the beam leaves through the front of the chest, and the front surface is anterior.',
                'Now apply anatomy: the heart is an anterior-leaning thoracic structure, sitting close to the anterior chest wall.',
                'Check the geometry: with the film at the anterior surface, the heart is close to the detector, so its image is magnified less and its edges are sharper than when the heart is far from an AP detector.',
                'Hence the beam enters the posterior surface and exits the anterior surface, and the heart sits near the anterior film, so PA images are sharper and truer to size.',
              ],
              answer: 'Enters posteriorly, exits anteriorly; the anterior heart is near the anterior film, so PA gives a sharper, less magnified image.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Write one complete, register-legal report line for a forearm injury that uses all three registers (side, limb, depth), then run the symmetry check on it.',
              solution: [
                'Setup: plan the line slot by slot — side, object with size, limb-register distance, depth statement — before writing anything.',
                'Now fix the side: the patient left forearm, stated in patient-side language so no mirror flip is possible.',
                'So place the object: a 5 cm laceration on the volar (anterior) forearm — the front surface, in universal register.',
                'Now anchor it in the limb register: 2 cm distal to the elbow crease, a palpable same-limb reference.',
                'So add depth: superficial to the flexor muscles, asserting the wound stays outside the muscle plane.',
                'Check the registers: side is laterality, distal is limb register against the shoulder anchor, superficial is depth register against the surface — all three legal, no trunk misuse.',
                'Check the symmetry: reversed, the elbow crease is 2 cm proximal to the wound — true — and the flexors lie deep to the wound — also true.',
                'Hence the report line: a 5 cm laceration on the left volar forearm, 2 cm distal to the elbow crease, superficial to the flexor muscles.',
              ],
              answer: 'A 5 cm laceration on the left volar forearm, 2 cm distal to the elbow crease, superficial to the flexor muscles.',
            },
            {
              q: 'Why is the palms-forward clause load-bearing for medial/lateral talk about the forearm? Contrast pronation and supination explicitly.',
              solution: [
                'Setup: the claim to explain is that one component of the posture stabilises an entire term pair for two bones.',
                'Now set the supinated case: palms forward rotates the forearm so the radius and ulna lie parallel, uncrossed.',
                'So measure in supination: the radius (thumb side) stays lateral to the ulna for the whole length of the forearm.',
                'Now set the pronated case: palms toward the thighs rotates the radius across the top of the ulna — the two bones now form an X.',
                'So measure in pronation: distally the radius has crossed toward the medial side, so a naive lateral claim about the radius now flips along the limb.',
                'Check the engineering conclusion: a term that flips mid-limb cannot carry a stable description, so the convention freezes the joint in the one rotation — full supination — where the pair never flips.',
                'Hence palms forward is load-bearing: it pins the radius lateral and the ulna medial in the anatomical position, making every forearm description repeatable.',
              ],
              answer: 'Supination (palms forward) keeps the radius uncrossed and therefore lateral to the ulna; pronation would cross the bones and flip the claim.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Protocol design: a multicentre skin-lesion registry must accept reports from thousands of observers. Specify the conventions the registry should mandate (frame, laterality, register split, depth, patient position) and give one failure mode for each if omitted.',
              solution: [
                'Setup: treat the registry as a vocabulary engineering problem — every field must be checkable and every omitted convention is a named failure mode.',
                'Now mandate the frame: every entry must fill object + reference + term, because a missing reference makes later comparison impossible (failure mode: unrepairable lateral entries that cannot be aggregated).',
                'So mandate laterality: sides recorded in patient-frame language plus the ipsi/contra flag against a registry reference finding (failure mode: observer mirror flips silently relocate lesions across the midline).',
                'Now mandate the register split: axial entries use superior/inferior and anterior/posterior; limb entries additionally use proximal/distal from the shoulder or hip anchor (failure mode: proximal/distal applied to trunk sites, producing meaningless sorts).',
                'So mandate depth: superficial/deep graded against a named plane where relevant (failure mode: depth claims that drift with each observer guess).',
                'Now mandate position words: the position at imaging or excision recorded as supine, prone or lateral decubitus (failure mode: orientation-dependent descriptions compared across different orientations).',
                'Check the design: every field now has a datum, every datum is observer-reconstructible, and each convention closes exactly one documented failure mode.',
                'Hence the registry mandates frame, patient-frame laterality, register split, depth plane and position words — five conventions, five closed failure modes.',
              ],
              answer: 'Mandate the locating frame, patient-frame laterality, the axial/limb register split, depth against named planes, and recorded patient position — each with its failure mode closed.',
            },
            {
              q: 'Frame-invariance argument: show, in the descriptive-engineering sense, that the anatomical position makes location reports observer-independent. Build the argument from symmetry, datum and axes, and state the two conditions any disagreement must violate.',
              solution: [
                'Setup: define the target — two observers, anywhere, any century, must reconstruct the same location from the same sentence; prove the convention forces that.',
                'Now remove posture variance: the contract freezes the body in one posture (the 5 components), so both observers mentally stand the same body — the first invariance step.',
                'So remove mirror variance: the midline is a datum of the body itself, and left/right are declared patient-frame, so neither observer can substitute their own mirrored axes.',
                'Now reduce location to axes: the 6 pairs are measurements along 5 axes (height, front-back, midline distance, limb length, depth) plus a side test, and axes have no free parameters once the posture and datum are fixed.',
                'So reduce counting: limb distances accumulate as additive step counts from a named anchor, and additive counts from the same anchor agree by arithmetic.',
                'Check the failure conditions: a disagreement is only possible if an observer used a different posture or a different datum — the convention forbids both.',
                'Hence the convention makes descriptions observer-independent by freezing posture, fixing the datum, and reducing every location to axis measurements that two readers necessarily share.',
              ],
              answer: 'Observer-independence follows from one frozen posture, one body-internal datum (the midline, patient-frame sides), and locations reduced to additive axis measurements; disagreement would require violating the posture or the datum.',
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
          q: 'In the anatomical position the forearms are fully supinated, which means the palms face:',
          options: ['the thighs', 'the face', 'forward, away from the body', 'backward, behind the trunk', 'toward the midline'],
          answer: 2,
          explain:
            'Supination rotates the forearm bones side by side with the palm facing forward — component 5 of the 5-component convention, and the clause that keeps the radius lateral to the ulna. Why each wrong option fails: (a) palms toward the thighs is the relaxed half-pronated stance, exactly the pose the convention rejects because it lets the bones cross; (b) palms toward the face would need flexed elbows, violating the arms-at-the-sides component; (c) palms backward is full pronation, which swaps the radial and ulnar positions and destroys medial/lateral stability in the forearm; (d) palms toward the midline is another half-measure with the same crossing ambiguity.',
        },
        {
          q: 'The ankle is ___ to the knee.',
          options: ['distal', 'proximal', 'superior', 'medial', 'superficial'],
          answer: 0,
          explain:
            'Both landmarks live in the same limb anchored at the hip, so the limb register applies, and the ankle is farther from that anchor than the knee: distal. Why each wrong option fails: (b) proximal measures the opposite direction, toward the trunk attachment — true of the knee relative to the ankle, not the ankle relative to the knee; (c) superior belongs to the height pair for whole-body comparisons, and while it happens to point the same way on an erect body it is the wrong register for limb structure — the classic exam trap; (d) medial/lateral measures distance from the midline, and no midline claim distinguishes ankle from knee here; (e) superficial/deep measures depth from the surface, and both landmarks are effectively surface structures.',
        },
        {
          q: 'A patient lies flat on the back with the face pointing at the ceiling. The chart records the position as:',
          options: ['prone', 'lateral decubitus', 'the anatomical position', 'erect', 'supine'],
          answer: 4,
          explain:
            'Horizontal, face up, back down is the definition of supine — one of the 3 primary patient positions. Why each wrong option fails: (a) prone is the opposite orientation, face down; (b) lateral decubitus is lying on the side, which contradicts lying on the back; (c) the anatomical position is a standing reference posture used to define terms, not a lying position a patient is nursed in; (d) erect means upright standing, flatly contradicted by a lying patient; (e) supine matches every clause of the scenario, which is why it is the answer.',
        },
        {
          q: 'Taking the shoulder as the limb anchor, the wrist lies:',
          options: ['1 step distal to the shoulder', '2 steps distal to the shoulder', '3 steps distal to the shoulder', '1 step proximal to the shoulder', 'at the same level as the shoulder'],
          answer: 1,
          explain:
            'Count the chain additively: shoulder to elbow is 1 step, elbow to wrist is 1 more, so the wrist is 1 + 1 = 2 steps distal to the anchor. Why each wrong option fails: (a) 1 step distal is the elbow, not the wrist; (c) 3 steps reaches the fingertips, adding a hand segment beyond the wrist; (d) proximal runs toward the trunk, and nothing distal to the anchor is proximal to it — the direction is simply wrong; (e) the wrist hangs well below the shoulder on the erect body, so a same-level claim contradicts the posture itself.',
        },
        {
          q: 'A skin finding sits on the same side of the body as the reference scar. Counted in crossings of the midline, the finding is:',
          options: ['contralateral, because 1 crossing occurred', 'contralateral, because 2 crossings occurred', 'ipsilateral, because 1 crossing occurred', 'ipsilateral, because 0 crossings occurred', 'undefined, because laterality applies only to limbs'],
          answer: 3,
          explain:
            'Same side as the reference means a path joining the two structures never crosses the midline: 0 crossings, and 0 crossings is the definition of ipsilateral. Why each wrong option fails: (a) contralateral with 1 crossing is the correct description of an opposite-side finding, which this is not; (b) two crossings would return a path to its starting side and is not a category the pair recognises; (c) the term ipsilateral is right but the stated count is wrong — a same-side path crosses 0 times, not once; (e) laterality is legal anywhere in the body, trunk included — no limb-register restriction exists, and inventing one is a register error.',
        },
      ],
    },
  ],
}
