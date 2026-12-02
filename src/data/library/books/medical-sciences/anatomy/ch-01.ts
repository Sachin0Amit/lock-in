import type { Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 1 "The Language and the Planes" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 4, 2026-11-30 — the ALL-SUBJECTS
 * rotation slot 3: medical-sciences, the shelf's FIRST written chapter;
 * the whole chapter as a four-seat swarm, one lesson per seat).
 *
 * The four seats: 1.1 'The Position and the Terms by Drill' (anat101 —
 * 53/53, 8,001 words, 4 body + 5 solution figures; the anatomical
 * position's five components, the six directional pairs drilled, the
 * axial-vs-appendicular division); 1.2 'The Three Planes with the Imaging
 * Correlate' (anat102 — 50/50 ORCHESTRATOR-BUILT, 6,106 words, 5 + 4
 * figures; sagittal/midsagittal/parasagittal, coronal, transverse; the
 * Hounsfield arithmetic water 0 / air −1000 / +1000 at twice-water /
 * +500 midpoint, the 512 x 512 = 262,144 matrix); 1.3 'The Nine-Region
 * Map Held' (anat103 — 48/48 ORCHESTRATOR-BUILT, 6,004 words, 4 + 3
 * figures; the cavity map with the diaphragm divider, four quadrants
 * from two planes, nine regions from four (subcostal L3, transtubercular
 * L5, the transpyloric L1 alternative, the midclavicular verticals),
 * McBurney's one-third arithmetic 12 cm -> 4 cm + 8 cm); 1.4 'The
 * Surgical-Safety Honesty' (anat104 — 46/46 via the amendment-5 retry,
 * 6,632 words, 4 + 3 figures; wrong-site surgery ~1 per 113,000 and the
 * 40/week estimate, the Universal Protocol 2004-07-01 three components,
 * the WHO checklist 19 = 7+7+5, the Haynes NEJM 2009 numbers 1.5 -> 0.8
 * and 11.0 -> 7.0 with the 46.7% / 36.4% relative reductions).
 *
 * THE PIN REGISTER: docs/research/anat-ch01-wip/pin_check_anat101.py
 * (42/42 GREEN) pins every number the chapter prints. Engine law held:
 * verify-first, all four engines green before assembly. The assembler
 * keeps each seat's prefixed helpers (anat1A..anat1D); the shipped lesson
 * objects are byte-pass-through from the parts.
 */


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
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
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
  p.push(anat1ATxt(280.1, 455.0, 'floor', { size: 11, fill: anat1APAL.mid, anchor: 'middle' }))
  // stick figure
  p.push(`<circle cx="280" cy="96" r="24" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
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
  p.push(anat1ATxt(328, 44, 'midline', { size: 11, fill: anat1APAL.tealInk }))
  // body: head + torso outline
  p.push(`<circle cx="320" cy="92" r="26" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
  p.push(`<path d="M 320,122 C 300,126 292,142 290,164 L 290,308 C 290,322 300,330 312,332 L 328,332 C 340,330 350,322 350,308 L 350,164 C 348,142 340,126 320,122" fill="${anat1APAL.white}" stroke="${anat1APAL.structure}" stroke-width="2"/>`)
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
  p.push(anat1ATxt(458.9, 63.8, 'proximal / distal', { size: 13.5, bold: true, anchor: 'end' }))
  p.push(anat1ATxt(450.0, 91.7, 'anchored at the trunk', { size: 12, fill: anat1APAL.mid, anchor: 'end' }))
  p.push(anat1ALine(560, 74, 372, 210, anat1APAL.conn, 1.2))
  p.push(anat1ADot(372, 210, 2.6, anat1APAL.accent))
  p.push(anat1AArrow2(560, 186, 606, 186, anat1APAL.accent))
  p.push(anat1ATxt(451.4, 176.8, 'superficial / deep', { size: 13.5, bold: true, anchor: 'end' }))
  p.push(anat1ATxt(473.1, 213.3, 'surface vs interior', { size: 12, fill: anat1APAL.mid, anchor: 'end' }))
  p.push(anat1ALine(560, 190, 330, 200, anat1APAL.conn, 1.2))
  p.push(anat1ADot(330, 200, 2.6, anat1APAL.accent))
  p.push(anat1AArrow2(560, 306, 606, 306, anat1APAL.accent))
  p.push(anat1ATxt(438, 298, 'ipsilateral / contralateral', { size: 13.5, bold: true, anchor: 'end' }))
  p.push(anat1ATxt(473.4, 335.3, 'same side vs opposite side', { size: 12, fill: anat1APAL.mid, anchor: 'end' }))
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
  p.push(anat1ATxt(594, 130, 'face sideways', { size: 12, anchor: 'middle', fill: anat1APAL.tealInk }))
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
  p.push(anat1ATxt(460.0, 34.0, 'opposite side', { size: 13.5, anchor: 'middle', bold: true }))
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


/**
 * part-anat102.ts — part file for ANATOMY lesson 1.2
 * "The Three Planes with the Imaging Correlate" (EXAM-GAP LANE RUN 4,
 * seat anat102; amendment-5 double-retry death -> ORCHESTRATOR-BUILT on
 * the run-2 cell102 precedent).
 *
 * The lesson: the three named planes (sagittal + midsagittal/parasagittal,
 * coronal/frontal, transverse/axial) and the oblique family; mutual
 * perpendicularity; section vocabulary; the imaging correlate — the axial
 * CT slice IS the transverse section, the Hounsfield scale (water 0,
 * air −1000, +1000 at twice-water attenuation, +500 midpoint, the 1000 HU
 * water-to-air contrast), the 512 x 512 = 262,144-sample matrix, MRI's
 * three-plane honesty.
 *
 * Pinned numbers all recomputed in v-anat102.ts; palette vivid warm table
 * only; helpers prefixed anat1B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / warning
  green: '#16a34a', // structure strokes
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, secondary fills
  white: '#ffffff',
  paper: '#fffdf5',
  inkOnPaper: '#1c1917',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* anat1B SVG helpers (plain text only inside <text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"> — no $, no TeX;   */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r1B = (v: number): number => Math.round(v * 10) / 10

const anat1BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r1B(w)} ${r1B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${f1B}">${body}</svg>`

const anat1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat1BDot = (x: number, y: number, color = c1B.ink, r = 3.4): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${color}"/>`

const anat1BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* F1 — the three planes cutting one body block */
const anat1BFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1BRect(10, 10, 380, 330, c1B.paper, c1B.green, 1.4, 10))
  // the body block (a stylised torso)
  parts.push(anat1BRect(90, 60, 220, 210, c1B.panel, c1B.green, 2.6, 18))
  // sagittal cut: vertical front-to-back line (drawn as a vertical plane strip)
  parts.push(anat1BRect(120, 70, 26, 190, c1B.faint, c1B.teal, 2, 8, 0.85))
  parts.push(anat1BTxt(133, 285, 'sagittal', 12.5, c1B.tealInk, 'middle', '700'))
  parts.push(anat1BTxt(133, 300, 'right vs left', 11, c1B.mid))
  // coronal cut: vertical side-to-side strip
  parts.push(anat1BRect(180, 70, 26, 190, c1B.panel2, c1B.amber, 2, 8, 0.9))
  parts.push(anat1BTxt(200, 96, 'the body in the', 12.5, c1B.tealInk))
  parts.push(anat1BTxt(199.3, 114.9, 'anatomical position', 12.5, c1B.tealInk))
  parts.push(anat1BTxt(193, 315, 'coronal: front vs back', 11, c1B.amber))
  // transverse cut: horizontal strip
  parts.push(anat1BRect(110, 150, 200, 24, c1B.panel, c1B.orange, 2, 8, 0.9))
  parts.push(anat1BTxt(320, 166, 'transverse:', 12, c1B.orange, 'start', '700'))
  parts.push(anat1BTxt(320, 182, 'top vs bottom', 11, c1B.orange, 'start'))
  parts.push(anat1BDot(200, 162, c1B.orange, 3.6))
  return anat1BSvg(410, 340, aria, parts.join(''))
}

/* F2 — the midsagittal plane vs the parasagittal family */
const anat1BFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1BRect(10, 10, 380, 300, c1B.paper, c1B.green, 1.4, 10))
  // torso outline
  parts.push(anat1BRect(120, 50, 160, 200, 'none', c1B.green, 2.4, 24))
  parts.push(anat1BDot(200, 46, c1B.green, 14))
  // parasagittal planes (lighter parallels)
  parts.push(anat1BLine(150, 60, 150, 244, c1B.teal, 2, '7 5'))
  parts.push(anat1BLine(250, 60, 250, 244, c1B.teal, 2, '7 5'))
  parts.push(anat1BTxt(150, 266, 'parasagittal', 11, c1B.tealInk))
  parts.push(anat1BTxt(250, 266, 'parasagittal', 11, c1B.tealInk))
  // the midsagittal plane (bold, exactly central)
  parts.push(anat1BLine(200, 56, 200, 248, c1B.orange, 3.6))
  parts.push(anat1BTxt(200, 288, 'midsagittal (median): exactly ONE', 12.5, c1B.orange, 'middle', '700'))
  parts.push(anat1BTxt(200.0, 73.5, 'the parasagittal family is infinite', 11, c1B.mid))
  return anat1BSvg(400, 320, aria, parts.join(''))
}

/* F3 — the Hounsfield scale as one labelled bar */
const anat1BFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  const W = 460
  parts.push(anat1BRect(10, 10, W - 20, 220, c1B.paper, c1B.green, 1.4, 10))
  // bar: air at x=60, water at x=230, +1000 at x=400
  parts.push(anat1BRect(60, 90, 340, 26, c1B.panel, c1B.green, 2, 8))
  // the zero tick (water)
  parts.push(anat1BLine(230, 78, 230, 128, c1B.green, 3))
  parts.push(anat1BTxt(230, 68, 'water: 0', 12, c1B.ink, 'middle', '700'))
  // air end
  parts.push(anat1BLine(60, 78, 60, 128, c1B.teal, 3))
  parts.push(anat1BTxt(60, 68, 'air: \u22121000', 12, c1B.tealInk, 'middle', '700'))
  // bone end
  parts.push(anat1BLine(400, 78, 400, 128, c1B.amber, 3))
  parts.push(anat1BTxt(400, 68, 'dense bone: about +1000', 12, c1B.amber, 'end', '700'))
  // contrast arc
  parts.push(anat1BTxt(145, 150, 'the air\u2192water contrast = 1000 HU', 11.5, c1B.orange, 'middle', '700'))
  parts.push(anat1BLine(60, 160, 230, 160, c1B.orange, 2, '5 4'))
  parts.push(anat1BDot(60, 160, c1B.orange, 3))
  parts.push(anat1BDot(230, 160, c1B.orange, 3))
  parts.push(anat1BTxt(230, 190, 'every value is linear in the attenuation \u03bc', 11, c1B.mid))
  parts.push(anat1BTxt(230, 208, 'the midpoint value +500 sits at 1.5 \u00d7 water', 11, c1B.mid))
  return anat1BSvg(W, 240, aria, parts.join(''))
}

/* F4 — plane-to-image mapping: three cut arrows lead to three mini panels */
const anat1BFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1BRect(10, 10, 470, 300, c1B.paper, c1B.green, 1.4, 10))
  // the body block
  parts.push(anat1BRect(30, 70, 120, 170, c1B.panel, c1B.green, 2.2, 14))
  parts.push(anat1BTxt(90, 60, 'the body', 12, c1B.tealInk))
  parts.push(anat1BLine(60, 100, 120, 100, c1B.orange, 2.6))
  parts.push(anat1BLine(60, 155, 120, 155, c1B.teal, 2.6))
  parts.push(anat1BLine(90, 80, 90, 210, c1B.amber, 2.6))
  // three arrows to three panels
  const arrow = (x1: number, y1: number, x2: number, y2: number, color: string): string =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="${x2}" cy="${y2}" r="3.2" fill="${color}"/>`
  parts.push(arrow(150, 100, 210, 90, c1B.orange))
  parts.push(arrow(150, 155, 210, 165, c1B.teal))
  parts.push(arrow(90, 80, 210, 240, c1B.amber))
  // the three mini image panels
  const panel = (x: number, y: number, label: string, color: string, horizontal: boolean): string => {
    const p: string[] = []
    p.push(anat1BRect(x, y, 90, 62, c1B.paper, color, 2, 8))
    if (horizontal) {
      p.push(anat1BRect(x + 10, y + 18, 70, 26, c1B.panel, color, 1.6, 5))
    } else {
      p.push(anat1BRect(x + 32, y + 8, 26, 46, c1B.panel, color, 1.6, 5))
    }
    p.push(anat1BTxt(x + 45, y + 74, label, 11.5, color, 'middle', '700'))
    return p.join('')
  }
  parts.push(panel(212, 58, 'axial', c1B.orange, true))
  parts.push(panel(212, 138, 'coronal', c1B.teal, false))
  parts.push(panel(212, 218, 'sagittal', c1B.amber, false))
  parts.push(anat1BTxt(370, 100, 'the axial panel IS a', 12, c1B.ink, 'start'))
  parts.push(anat1BTxt(370, 116, 'transverse section', 12, c1B.ink, 'start'))
  parts.push(anat1BTxt(370, 140, 'MRI reads all three,', 12, c1B.mid, 'start'))
  parts.push(anat1BTxt(370, 156, 'with honest labels', 12, c1B.mid, 'start'))
  parts.push(anat1BTxt(370, 180, 'the plane follows', 11.5, c1B.tealInk, 'start'))
  parts.push(anat1BTxt(370, 196, 'the clinical question', 11.5, c1B.tealInk, 'start'))
  return anat1BSvg(490, 320, aria, parts.join(''))
}

/* solution figures */
const anat1BSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // the perpendicular triad
  parts.push(anat1BLine(30, 120, 210, 120, c1B.green, 3))
  parts.push(anat1BLine(120, 30, 120, 210, c1B.teal, 3))
  parts.push(anat1BTxt(120, 22, 'coronal axis', 11, c1B.tealInk))
  parts.push(anat1BTxt(212, 134, 'sagittal axis', 11, c1B.ink, 'end'))
  parts.push(anat1BRect(108, 96, 24, 24, c1B.panel2, c1B.amber, 1.8, 4))
  parts.push(anat1BTxt(120, 113, '90\u00b0', 10.5, c1B.amber))
  parts.push(anat1BTxt(135, 236, 'three pairwise 90\u00b0 angles: three named planes', 11.5, c1B.orange, 'middle', '700'))
  return anat1BSvg(270, 250, aria, parts.join(''))
}

const anat1BSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // mu ladder: 0, 0.5, 1.0, 1.5, 2.0 x water with HU chips
  parts.push(anat1BRect(10, 10, 380, 170, c1B.paper, c1B.green, 1.4, 10))
  parts.push(anat1BLine(40, 120, 360, 120, c1B.green, 2.6))
  const pts: Array<[number, number, string, string, number?, string?]> = [
    [60, 0, '\u22121000', 'air (mu 0)'],
    [230, 1, '0', 'water (mu 1)'],
    [310, 1.5, '+500', 'midpoint', 0, 'end'],
    [340, 2, '+1000', 'mu 2 water'],
  ]
  for (const [x, , hu, lab, dy, anc] of pts) {
    parts.push(anat1BDot(x, 120, c1B.orange, 3.4))
    parts.push(anat1BTxt(x, 100, hu, 11.5, c1B.orange, 'middle', '700'))
    parts.push(anat1BTxt(x, 140 + (dy ?? 0), lab, 10.5, c1B.mid, anc ?? 'middle'))
  }
  parts.push(anat1BTxt(200, 60, 'HU is linear: equal mu steps buy equal HU steps', 11.5, c1B.ink))
  parts.push(anat1BTxt(200, 165, 'a tissue at 1.5 \u00d7 water sits at +500 HU', 11.5, c1B.tealInk))
  return anat1BSvg(400, 190, aria, parts.join(''))
}

const anat1BSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // the 512x512 grid chain
  parts.push(anat1BRect(10, 10, 380, 170, c1B.paper, c1B.green, 1.4, 10))
  // a small grid
  for (let i = 0; i <= 4; i++) {
    parts.push(anat1BLine(50 + i * 16, 60, 50 + i * 16, 124, c1B.teal, 1.4))
    parts.push(anat1BLine(50, 60 + i * 16, 114, 60 + i * 16, c1B.teal, 1.4))
  }
  parts.push(anat1BTxt(82, 48, '512', 11, c1B.tealInk))
  parts.push(anat1BTxt(82, 146, '512', 11, c1B.tealInk))
  parts.push(anat1BTxt(160, 96, '512 \u00d7 512', 13, c1B.ink, 'start', '700'))
  parts.push(anat1BTxt(160, 116, '= 262,144 samples', 13, c1B.orange, 'start', '700'))
  parts.push(anat1BTxt(160, 140, 'in every axial slice', 11, c1B.mid, 'start'))
  return anat1BSvg(400, 190, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-anat103.ts — part file for ANATOMY lesson 1.3
 * "The Nine-Region Map Held" (EXAM-GAP LANE RUN 4, seat anat103;
 * amendment-5 double-retry death -> ORCHESTRATOR-BUILT on the run-2
 * cell102 precedent).
 *
 * The lesson: the body's cavity map (dorsal cranial + vertebral, ventral
 * thoracic + abdominopelvic, the diaphragm divider); the abdomen's two
 * schemes (4 quadrants from median + transumbilical planes; 9 regions from
 * subcostal L3 + transtubercular L5 (+ the transpyloric L1 alternative) and
 * the two midclavicular verticals); the nine names; organ-to-region
 * assignments; McBurney's point (1/3 along the ASIS-umbilicus line; the
 * 12 cm -> 4 cm and 8 cm instance).
 *
 * Pinned numbers recomputed in v-anat103.ts; palette vivid warm table only;
 * helpers prefixed anat1C so sibling seats cannot collide.
 */

const c1C = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
  inkOnPaper: '#1c1917',
}
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const r1C = (v: number): number => Math.round(v * 10) / 10

const anat1CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r1C(w)} ${r1C(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${f1C}">${body}</svg>`

const anat1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat1CDot = (x: number, y: number, color = c1C.ink, r = 3.4): string =>
  `<circle cx="${r1C(x)}" cy="${r1C(y)}" r="${r}" fill="${color}"/>`

const anat1CRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* F1 — the cavity map */
const anat1CFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 460, 320, c1C.paper, c1C.green, 1.4, 10))
  // dorsal column
  parts.push(anat1CTxt(105, 42, 'DORSAL', 13, c1C.tealInk, 'middle', '700'))
  parts.push(anat1CRect(40, 56, 130, 60, c1C.panel, c1C.teal, 2.2, 8))
  parts.push(anat1CTxt(105, 80, 'cranial', 12, c1C.tealInk))
  parts.push(anat1CTxt(105, 98, 'the brain', 10.5, c1C.mid))
  parts.push(anat1CRect(40, 124, 130, 60, c1C.panel, c1C.teal, 2.2, 8))
  parts.push(anat1CTxt(105, 148, 'vertebral', 12, c1C.tealInk))
  parts.push(anat1CTxt(105, 166, 'the spinal cord', 10.5, c1C.mid))
  parts.push(anat1CLine(105, 116, 105, 124, c1C.teal, 2))
  // ventral column
  parts.push(anat1CTxt(345, 42, 'VENTRAL', 13, c1C.orange, 'middle', '700'))
  parts.push(anat1CRect(240, 56, 210, 70, c1C.panel2, c1C.amber, 2.2, 8))
  parts.push(anat1CTxt(345, 82, 'thoracic', 12, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(345, 100, 'heart and lungs', 10.5, c1C.mid))
  // the diaphragm divider
  parts.push(anat1CLine(240, 134, 450, 134, c1C.red, 3.4))
  parts.push(anat1CTxt(445.2, 120.3, 'the diaphragm', 11, c1C.red, 'end', '700'))
  parts.push(anat1CTxt(452, 146, 'the divider', 10, c1C.red, 'end'))
  parts.push(anat1CRect(240, 156, 210, 110, c1C.panel2, c1C.amber, 2.2, 8))
  parts.push(anat1CTxt(345, 196, 'abdominopelvic', 12, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(345, 214, 'abdomen + pelvis', 10.5, c1C.mid))
  parts.push(anat1CTxt(230, 300, 'two dorsal subcavities + two ventral divisions, one muscular divider', 11, c1C.ink))
  return anat1CSvg(480, 330, aria, parts.join(''))
}

/* F2 — the nine-region grid with the four planes */
const anat1CFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 440, 330, c1C.paper, c1C.green, 1.4, 10))
  const x0 = 90, y0 = 70, cw = 90, ch = 70
  const names = [
    ['right', 'hypochondriac'], ['epigastric', ''], ['left', 'hypochondriac'],
    ['right', 'lumbar'], ['umbilical', ''], ['left', 'lumbar'],
    ['right iliac', '(inguinal)'], ['hypogastric', '(pubic)'], ['left iliac', '(inguinal)'],
  ]
  for (let i = 0; i < 9; i++) {
    const col = i % 3, row = Math.floor(i / 3)
    const x = x0 + col * cw, y = y0 + row * ch
    parts.push(anat1CRect(x + 4, y + 4, cw - 8, ch - 8, row === 1 ? c1C.panel : c1C.panel2, c1C.green, 1.8, 8))
    parts.push(anat1CTxt(x + cw / 2, y + (names[i][1] ? 30 : 42), names[i][0], 11.5, c1C.ink, 'middle', '700'))
    if (names[i][1]) parts.push(anat1CTxt(x + cw / 2, y + 46, names[i][1], 10.5, c1C.mid))
  }
  // plane chips
  parts.push(anat1CTxt(30, y0 + ch + 8, 'subcostal', 10.5, c1C.orange, 'start', '700'))
  parts.push(anat1CTxt(30, y0 + ch + 22, 'plane: L3', 10.5, c1C.orange, 'start'))
  parts.push(anat1CTxt(30, y0 + 2 * ch + 8, 'transtubercular', 10.5, c1C.amber, 'start', '700'))
  parts.push(anat1CTxt(30, y0 + 2 * ch + 22, 'plane: L5', 10.5, c1C.amber, 'start'))
  parts.push(anat1CTxt(x0 + 1.5 * cw, y0 + 3 * ch + 18, 'the two midclavicular verticals drop from each clavicle\u2019s midpoint', 10.5, c1C.tealInk))
  parts.push(anat1CTxt(x0 + 1.5 * cw, 40, 'nine regions = a 3 by 3 grid, nine honest names', 12, c1C.ink, 'middle', '700'))
  return anat1CSvg(460, 350, aria, parts.join(''))
}

/* F3 — the quadrant map */
const anat1CFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 400, 270, c1C.paper, c1C.green, 1.4, 10))
  const x0 = 90, y0 = 50, cw = 110, ch = 90
  const quads = [['right upper', 'RUQ'], ['left upper', 'LUQ'], ['right lower', 'RLQ'], ['left lower', 'LLQ']]
  for (let i = 0; i < 4; i++) {
    const col = i % 2, row = Math.floor(i / 2)
    const x = x0 + col * cw, y = y0 + row * ch
    parts.push(anat1CRect(x + 4, y + 4, cw - 8, ch - 8, i % 2 ? c1C.panel : c1C.panel2, c1C.green, 1.8, 8))
    parts.push(anat1CTxt(x + cw / 2, y + 42, quads[i][0], 12, c1C.ink, 'middle', '700'))
    parts.push(anat1CTxt(x + cw / 2, y + 62, quads[i][1], 12, c1C.orange, 'middle', '700'))
  }
  parts.push(anat1CLine(x0 + cw, y0, x0 + cw, y0 + 2 * ch, c1C.orange, 2.8))
  parts.push(anat1CLine(x0, y0 + ch, x0 + 2 * cw, y0 + ch, c1C.orange, 2.8))
  parts.push(anat1CTxt(x0 + cw, y0 - 8, 'median plane', 10.5, c1C.orange))
  parts.push(anat1CTxt(x0 + 2 * cw + 6, y0 + ch, 'transumbilical plane', 10.5, c1C.orange, 'start'))
  parts.push(anat1CDot(x0 + cw, y0 + ch, c1C.red, 4))
  parts.push(anat1CTxt(x0 + cw + 8, y0 + ch - 8, 'at the umbilicus', 10.5, c1C.red, 'start'))
  parts.push(anat1CTxt(x0 + cw, y0 + 2 * ch + 28, 'two planes, four quadrants: the ward\u2019s fast scheme', 11.5, c1C.ink))
  return anat1CSvg(420, 290, aria, parts.join(''))
}

/* F4 — the McBurney construction */
const anat1CFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 460, 270, c1C.paper, c1C.green, 1.4, 10))
  // the line ASIS -> umbilicus
  parts.push(anat1CLine(70, 190, 390, 90, c1C.green, 3))
  parts.push(anat1CDot(70, 190, c1C.amber, 5))
  parts.push(anat1CTxt(70, 212, 'right ASIS', 11.5, c1C.amber, 'middle', '700'))
  parts.push(anat1CDot(390, 90, c1C.teal, 5))
  parts.push(anat1CTxt(390, 76, 'umbilicus', 11.5, c1C.teal, 'middle', '700'))
  // the 1/3 point
  const mx = 70 + (390 - 70) / 3
  const my = 190 + (90 - 190) / 3
  parts.push(anat1CDot(mx, my, c1C.red, 6))
  parts.push(anat1CTxt(mx, my - 16, 'McBurney\u2019s point', 11.5, c1C.red, 'middle', '700'))
  parts.push(anat1CTxt(mx, my - 30, '1/3 of the way', 10.5, c1C.red))
  // chips
  parts.push(anat1CTxt(166.9, 175.2, '4 cm', 11.5, c1C.orange, 'middle', '700'))
  parts.push(anat1CTxt(288, 118, '8 cm', 11.5, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(230, 246, 'on a 12 cm line: 12 \u00d7 1/3 = 4 cm from the ASIS, 8 cm from the umbilicus', 11, c1C.ink))
  return anat1CSvg(480, 290, aria, parts.join(''))
}

/* solution figures */
const anat1CSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 380, 150, c1C.paper, c1C.green, 1.4, 10))
  // the thirds ladder
  parts.push(anat1CLine(40, 80, 340, 80, c1C.green, 3))
  for (const fx of [140, 240]) parts.push(anat1CLine(fx, 70, fx, 90, c1C.teal, 2))
  parts.push(anat1CTxt(90, 60, '1/3', 12, c1C.red, 'middle', '700'))
  parts.push(anat1CTxt(190, 60, '1/3', 12, c1C.mid, 'middle'))
  parts.push(anat1CTxt(290, 60, '1/3', 12, c1C.mid, 'middle'))
  parts.push(anat1CTxt(40, 106, 'ASIS', 11, c1C.amber))
  parts.push(anat1CTxt(340, 106, 'umbilicus', 11, c1C.teal))
  parts.push(anat1CDot(140, 80, c1C.red, 5))
  parts.push(anat1CTxt(140, 128, 'McBurney\u2019s point: the first third from the ASIS', 11, c1C.ink))
  return anat1CSvg(400, 170, aria, parts.join(''))
}

const anat1CSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat1CRect(10, 10, 380, 150, c1C.paper, c1C.green, 1.4, 10))
  parts.push(anat1CTxt(190, 40, '12 cm total', 12, c1C.ink, 'middle', '700'))
  parts.push(anat1CRect(50, 60, 110, 26, c1C.panel2, c1C.orange, 2, 6))
  parts.push(anat1CTxt(105, 78, '4 cm (1/3)', 11.5, c1C.orange, 'middle', '700'))
  parts.push(anat1CRect(160, 60, 220, 26, c1C.panel, c1C.amber, 2, 6))
  parts.push(anat1CTxt(270, 78, '8 cm (2/3)', 11.5, c1C.amber, 'middle', '700'))
  parts.push(anat1CTxt(190, 118, '12 \u00d7 1/3 = 4 and 12 \u2212 4 = 8: the two distances in one line', 11, c1C.tealInk))
  return anat1CSvg(400, 170, aria, parts.join(''))
}

const anat1CSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  // quadrant-count chain: 2 planes x 2 halves = 4
  parts.push(anat1CRect(10, 10, 380, 150, c1C.paper, c1C.green, 1.4, 10))
  parts.push(anat1CTxt(190, 40, '2 planes \u00d7 2 halves = 4 quadrants', 12, c1C.ink, 'middle', '700'))
  parts.push(anat1CTxt(190, 70, '9 regions: 3 columns \u00d7 3 rows = 9', 12, c1C.orange, 'middle', '700'))
  parts.push(anat1CTxt(190, 100, 'quadrants: fast ward speech', 11, c1C.mid))
  parts.push(anat1CTxt(190, 122, 'regions: finer written description', 11, c1C.mid))
  return anat1CSvg(400, 170, aria, parts.join(''))
}


/* =====================================================================
 * anat104 · lesson 1.4 · The Surgical-Safety Honesty
 * Palette c1D (house allow-list only) + font f1D + anat1D svg helpers.
 * All svg text is plain: no $, no TeX, no minus hyphens, arrows as "to".
 * ===================================================================== */

const c1D = {
  green: '#16a34a',
  pine: '#166534',
  lime: '#65a30d',
  teal: '#0d9488',
  deep: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  cream: '#fef3c7',
  peach: '#ffedd5',
  gold: '#fcd34d',
  mint: '#5eead4',
  white: '#ffffff',
  ink: '#1c1917',
  paper: '#fffdf5',
};

const f1D = 'Georgia, serif';

interface Fig1DProps {
  aria: string;
}

function anat1DSvg(w: number, h: number, aria: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${body}</svg>`;
}

function anat1DTxt(x: number, y: number, s: string, size = 13, fill = c1D.ink, weight = 400, anchor = 'start'): string {
  return `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f1D}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
}

function anat1DLine(x1: number, y1: number, x2: number, y2: number, stroke = c1D.ink, w = 1.6, dash = ''): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function anat1DDot(cx: number, cy: number, r: number, fill: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function anat1DBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 10): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}

function anat1DArrow(x: number, y: number, len: number, stroke: string): string {
  return anat1DLine(x, y, x + len, y, stroke, 2) + `<polygon points="${x + len},${y} ${x + len - 9},${y - 5} ${x + len - 9},${y + 5}" fill="${stroke}"/>`;
}

/* F1: the three phase checklist timeline, 7 + 7 + 5 = 19 */
function anat1DFig1({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DTxt(380, 30, 'One page, three phases, nineteen items (WHO, 2009)', 16, c1D.pine, 700, 'middle'));
  const boxes: [number, string, string, string, string, string][] = [
    [32, c1D.cream, 'Phase 1', 'Sign In', 'before anaesthesia', '7 items'],
    [280, c1D.peach, 'Phase 2', 'Time Out', 'before skin incision', '7 items'],
    [528, c1D.cream, 'Phase 3', 'Sign Out', 'before leaving the OR', '5 items'],
  ];
  for (const [bx, fill, small, big, when, count] of boxes) {
    b.push(anat1DBox(bx, 58, 200, 130, fill, c1D.pine));
    b.push(anat1DTxt(bx + 100, 84, small, 12, c1D.deep, 700, 'middle'));
    b.push(anat1DTxt(bx + 100, 116, big, 21, c1D.ink, 700, 'middle'));
    b.push(anat1DTxt(bx + 100, 144, when, 13, c1D.ink, 400, 'middle'));
    b.push(anat1DTxt(bx + 100, 172, count, 15, c1D.orange, 700, 'middle'));
  }
  b.push(anat1DArrow(238, 123, 34, c1D.deep));
  b.push(anat1DArrow(486, 123, 34, c1D.deep));
  b.push(anat1DTxt(258, 112, 'then', 12, c1D.deep, 400, 'middle'));
  b.push(anat1DTxt(506, 112, 'then', 12, c1D.deep, 400, 'middle'));
  b.push(anat1DLine(32, 226, 728, 226, c1D.mint, 1.4));
  b.push(anat1DTxt(380, 258, '7 + 7 + 5 = 19 items, read aloud, not silently checked', 16, c1D.deep, 700, 'middle'));
  return anat1DSvg(760, 280, aria, b.join(''));
}

/* F2: Haynes NEJM 2009 before and after bars */
function anat1DFig2({ aria }: Fig1DProps): string {
  const b: string[] = [];
  const k = 190 / 11.0;
  const hB = (v: number) => Math.round(v * k * 10) / 10;
  b.push(anat1DTxt(380, 28, 'Haynes, NEJM 2009: 7,688 patients, 8 hospitals, 8 cities', 15, c1D.pine, 700, 'middle'));
  b.push(anat1DTxt(380, 50, 'window October 2007 to September 2008', 12.5, c1D.ink, 400, 'middle'));
  b.push(anat1DLine(32, 270, 728, 270, c1D.ink, 1.8));
  b.push(anat1DBox(90, 270 - hB(1.5), 70, hB(1.5), c1D.amber, c1D.pine, 4));
  b.push(anat1DBox(180, 270 - hB(0.8), 70, hB(0.8), c1D.green, c1D.pine, 4));
  b.push(anat1DBox(430, 270 - hB(11.0), 70, hB(11.0), c1D.orange, c1D.pine, 4));
  b.push(anat1DBox(520, 270 - hB(7.0), 70, hB(7.0), c1D.green, c1D.pine, 4));
  b.push(anat1DTxt(125, 270 - hB(1.5) - 10, '1.5%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(215, 270 - hB(0.8) - 10, '0.8%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(465, 270 - hB(11.0) - 10, '11.0%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(555, 270 - hB(7.0) - 10, '7.0%', 15, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(170, 292, 'Deaths', 14, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(510, 292, 'Complications', 14, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(170, 310, 'P = 0.003', 12.5, c1D.red, 700, 'middle'));
  b.push(anat1DTxt(510, 310, 'P &lt; 0.001', 12.5, c1D.red, 700, 'middle'));
  b.push(anat1DBox(32, 96, 16, 16, c1D.amber, c1D.pine, 3));
  b.push(anat1DTxt(56, 109, 'before checklist', 12.5, c1D.ink, 400));
  b.push(anat1DBox(32, 120, 16, 16, c1D.green, c1D.pine, 3));
  b.push(anat1DTxt(56, 133, 'after checklist', 12.5, c1D.ink, 400));
  b.push(anat1DTxt(294.3, 103.3, 'deaths: 1.5% to 0.8%, down 0.7 points', 12.5, c1D.red, 700));
  b.push(anat1DTxt(286.5, 133.0, 'complications: 11.0% to 7.0%, down 4.0 points', 12.5, c1D.red, 700));
  return anat1DSvg(760, 320, aria, b.join(''));
}

/* F3: the Universal Protocol, three components */
function anat1DFig3({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DTxt(380, 30, 'The Universal Protocol, effective July 1, 2004', 16, c1D.pine, 700, 'middle'));
  const boxes: [number, string, string, string[]][] = [
    [32, c1D.cream, '1. Preoperative verification', ['correct patient,', 'correct procedure,', 'correct site, all documents']],
    [280, c1D.peach, '2. Site marking', ['the operator personally', 'marks the site;', 'laterality words: left, right']],
    [528, c1D.cream, '3. Time Out', ['immediately before incision,', 'the whole team speaks;', 'any doubt stops the knife']],
  ];
  for (const [bx, fill, head, lines] of boxes) {
    b.push(anat1DBox(bx, 54, 200, 140, fill, c1D.pine));
    b.push(anat1DTxt(bx + 100, 84, head, 14.5, c1D.deep, 700, 'middle'));
    b.push(anat1DLine(bx + 30, 98, bx + 170, 98, c1D.mint, 1.4));
    let yy = 122;
    for (const ln of lines) {
      b.push(anat1DTxt(bx + 100, yy, ln, 12.5, c1D.ink, 400, 'middle'));
      yy += 22;
    }
  }
  b.push(anat1DArrow(238, 124, 34, c1D.deep));
  b.push(anat1DArrow(486, 124, 34, c1D.deep));
  b.push(anat1DTxt(380, 232, 'consent, imaging, skin mark and spoken check must all agree', 14, c1D.orange, 700, 'middle'));
  return anat1DSvg(760, 252, aria, b.join(''));
}

/* F4: the anatomy of a time out script */
function anat1DFig4({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DBox(60, 36, 640, 262, c1D.paper, c1D.deep, 12));
  b.push(anat1DBox(60, 36, 640, 44, c1D.deep, c1D.deep, 12));
  b.push(anat1DBox(60, 58, 640, 22, c1D.deep, c1D.deep, 0));
  b.push(anat1DTxt(398.1, 48.3, 'Time Out script: appendicectomy', 18, c1D.white, 700, 'middle'));
  const rows: [string, string][] = [
    ['Patient', 'name and hospital number, spoken against the wristband'],
    ['Procedure', 'appendicectomy, consent read back in full'],
    ['Site', 'left lower quadrant, mark visible after draping'],
    ['Imaging', 'named, on the room display, matches the consent'],
    ['Antibiotics', 'confirmed within the last 60 minutes'],
    ['Team', 'each voice names itself; concerns invited'],
  ];
  let yy = 104;
  for (const [lab, val] of rows) {
    b.push(anat1DTxt(92, yy, lab, 14, c1D.amber, 700));
    b.push(anat1DTxt(230, yy, val, 13, c1D.ink, 400));
    if (yy < 220) b.push(anat1DLine(92, yy + 12, 668, yy + 12, c1D.mint, 1.2, '3 5'));
    yy += 32;
  }
  b.push(anat1DTxt(380.2, 312.0, 'the incision waits until every line has a voice attached to it', 13.5, c1D.red, 700, 'middle'));
  return anat1DSvg(760, 324, aria, b.join(''));
}

/* SF1: the spoken chain of a time out */
function anat1DSF1({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DLine(40, 48, 480, 48, c1D.deep, 2));
  b.push(anat1DDot(70, 48, 9, c1D.green));
  b.push(anat1DDot(260, 48, 9, c1D.orange));
  b.push(anat1DDot(450, 48, 9, c1D.teal));
  b.push(anat1DTxt(70, 78, 'Sign In', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(260, 78, 'Time Out', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(450, 78, 'Sign Out', 13, c1D.ink, 700, 'middle'));
  return anat1DSvg(520, 96, aria, b.join(''));
}

/* SF2: consent versus marking mismatch */
function anat1DSF2({ aria }: Fig1DProps): string {
  const b: string[] = [];
  b.push(anat1DBox(24, 20, 240, 66, c1D.cream, c1D.pine));
  b.push(anat1DTxt(144, 46, 'Consent form', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(144, 70, 'cyst, left forearm', 13, c1D.ink, 400, 'middle'));
  b.push(anat1DBox(296, 20, 240, 66, c1D.peach, c1D.pine));
  b.push(anat1DTxt(416, 46, 'Skin marking', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(416, 70, 'arrow on left forearm', 13, c1D.ink, 400, 'middle'));
  b.push(anat1DDot(280, 53, 8, c1D.red));
  b.push(anat1DTxt(280, 110, 'words disagree in detail: stop and recheck before incision', 13, c1D.red, 700, 'middle'));
  return anat1DSvg(560, 124, aria, b.join(''));
}

/* SF3: relative reduction mini bars */
function anat1DSF3({ aria }: Fig1DProps): string {
  const b: string[] = [];
  const k = 60 / 1.5;
  b.push(anat1DLine(30, 100, 390, 100, c1D.ink, 1.8));
  b.push(anat1DBox(60, 100 - 1.5 * k, 60, 1.5 * k, c1D.amber, c1D.pine, 3));
  b.push(anat1DBox(170, 100 - 0.8 * k, 60, 0.8 * k, c1D.green, c1D.pine, 3));
  b.push(anat1DTxt(90, 30, '1.5%', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(200, 100 - 0.8 * k - 10, '0.8%', 13, c1D.ink, 700, 'middle'));
  b.push(anat1DTxt(300, 66, 'drop of 0.7 points', 13, c1D.red, 700));
  b.push(anat1DTxt(300, 88, '= 46.7% smaller', 13, c1D.red, 700));
  return anat1DSvg(420, 116, aria, b.join(''));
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

export const lessonAnat102: Lesson = {
  id: 'anat-the-three-planes-with-the-imaging-correlate',
  number: '1.2',
  title: 'The Three Planes with the Imaging Correlate',
  concepts: [
    'sagittal plane', 'coronal plane', 'transverse plane', 'midsagittal',
    'axial CT slice', 'Hounsfield unit', 'windowing',
  ],
  objectives: [
    'Name the three anatomical planes and state what each divides',
    'Distinguish the midsagittal plane from the parasagittal family',
    'Convert between an imaging label and the anatomical plane it names',
    'Compute Hounsfield values from the linear definition',
    'Explain the 262,144-sample arithmetic of a standard CT matrix',
  ],
  prerequisites: ['anat-the-position-and-the-terms-by-drill'],
  blocks: [
    { kind: 'para', text: 'A cut is a question. Ask a butchers shop for a cut of meat and you must say where the knife goes; ask a radiologist for a look inside a patient and the same grammar applies. The anatomical planes are the three standard answers to where the knife goes, fixed once and forever against the anatomical position you drilled in the previous lesson. Because every clinician in every country shares the same three answers, a description written in Delhi reads identically in Boston and in Lagos. That repeatability is the entire point of the convention: the planes are not discoveries about the body, they are agreements about how to ask questions of it, and the agreements are what let a surgical team, an imaging report and a textbook speak with one voice.' },
    { kind: 'para', text: 'Definition first, in the formal register. **The sagittal plane** is any vertical plane that runs front-to-back through the body and divides it into right and left portions. **The coronal (frontal) plane** is any vertical plane that runs side-to-side and divides the body into anterior and posterior portions. **The transverse (axial, horizontal) plane** is any plane parallel to the ground with the body standing, and it divides the body into superior and inferior portions. Every other angled cut belongs to the **oblique** family, and honest descriptions say so: an oblique cut is named oblique precisely because it belongs to none of the three standard families.' },
    { kind: 'callout', tone: 'definition', title: 'The three planes, formally', text: 'Sagittal: vertical, front-to-back, right versus left. Coronal (frontal): vertical, side-to-side, anterior versus posterior. Transverse (axial): horizontal, superior versus inferior. The three named planes are mutually perpendicular — three pairwise angles of 90 degrees. Everything angled is oblique.' },
    { kind: 'para', text: 'Notice how cleanly the plane names read off the position vocabulary you already own. The sagittal plane preserves the anterior-to-posterior direction and the vertical axis, so it must trade away the left-to-right axis — hence right versus left. The coronal plane preserves vertical and left-to-right, trading away front-to-back — hence anterior versus posterior. The transverse plane preserves both horizontal directions and trades away height — hence superior versus inferior. Each plane is defined by the one direction it discards, which is why the definitions can never drift: the position axes of lesson 1.1 and the planes of this lesson are one coordinate system read twice, and a student who owns the first owns the second for free.' },
    { kind: 'figure', caption: 'Figure 1 — the three planes cutting one body: the sagittal strip runs front-to-back (right versus left), the coronal strip side-to-side (front versus back), the transverse strip horizontal (top versus bottom). One body, three standard questions.', svg: anat1BFig1({ aria: 'A stylised torso block with three cutting strips: a vertical teal strip labelled sagittal dividing right from left, an amber vertical strip labelled coronal dividing front from back, and a horizontal orange strip labelled transverse dividing top from bottom.' }) },
    { kind: 'para', text: 'Within the sagittal family there is one member so useful it carries its own name. The **midsagittal (median) plane** is the single sagittal plane passing exactly through the midline, dividing the body into hypothetical right and left halves of equal standing; it is one plane, exactly one. Every other sagittal plane is **parasagittal**, and the parasagittal family is infinite: slide the knife one millimetre to either side and you have a new, perfectly legitimate parasagittal section. The asymmetry of the naming — one median, infinitely many para — is itself a teaching point: the midline is a datum the body supplies, and descriptions anchor to it whenever they can.' },
    { kind: 'figure', caption: 'Figure 2 — one median plane, infinitely many parasagittal neighbours: the bold orange line is the single midsagittal plane through the midline; the dashed teal parallels are parasagittal sections, each shifted but each still right-versus-left.', svg: anat1BFig2({ aria: 'A torso outline with one bold central orange line labelled midsagittal exactly one, flanked by two dashed teal parallel lines labelled parasagittal, with a note that the parasagittal family is infinite.' }) },
    { kind: 'para', text: 'The three named planes are **mutually perpendicular**: sagittal against coronal makes 90 degrees, coronal against transverse makes 90 degrees, transverse against sagittal makes 90 degrees. Three planes, three pairwise right angles. This geometry is not decoration — it is what lets three pictures of the same body be reconciled into one mental three-dimensional object. Hold any two cuts in your head and the third is determined; a radiologist reading an odd-looking structure flips mentally between the planes exactly the way a geometer flips between the axes of a coordinate system.' },
    { kind: 'para', text: 'Reconciling three pictures is a skill worth one deliberate rehearsal. Take the brain as the object: a coronal picture shows the hemispheres side by side with the ventricles between them like facing mirrors; a sagittal picture slices one hemisphere into a profile, the corpus callosum arched in the middle; an axial picture looks down from above, the hemispheres like two hemispheres of a walnut. None of the three is the truth; all three are true, and the reader who can snap between them holds the whole organ in one moving model. Practise the snap on one structure per week until it is reflex: where is this in the other two planes? The radiologist\u2019s fluency is nothing more than that reflex, kept sharp by thousands of repetitions, and it begins here with the named planes.' },
    { kind: 'para', text: 'The geometry also explains how clinicians triangulate without ever opening the body. A finding seen in one plane pins two coordinates and leaves the third loose; a second view at right angles pins the remaining axis, and the finding now has a full three-dimensional address. Two honest pictures at right angles outperform any amount of staring at one, which is why reports that need precision ask for the second plane explicitly — and why a stem that hands you two views is offering you the means to localize, not testing your patience. The habit of asking what the second plane would show begins here, with the recognition that the three planes are the coordinate system of clinical seeing.' },
    { kind: 'para', text: 'Section vocabulary comes next, because the words travel with the tissue. A **cross-section** is a cut across the long axis of a structure — for a limb or a tube, typically a transverse cut through the structure itself; a **longitudinal section** runs along the long axis. The same structure tells different stories in different planes, and drilling the difference is the fastest way to own the vocabulary. Take a simple tube: a cross-section is a ring, a longitudinal section is a pair of rails. Take the brainstem: axial cuts show the little cross-shaped grey matter that gives the midbrain its name, while sagittal cuts show its curved slink down the clivus. Same organ, different question, different cut.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) A ring is the cross-sectional story of a tube: the wall as a circle, the lumen as a dot.',
      '(ii) A pair of rails is the longitudinal story of the same tube: the wall twice, the lumen as the gap between.',
      '(iii) Neither picture lies; each answers only its own question — which is why reports always name the plane.',
    ] },
    { kind: 'para', text: 'Drill the grammar on ordinary objects until the words stop feeling technical. A loaf of bread cut for sandwiches has received a stack of transverse sections; cut it lengthwise instead and you have made the sagittal or coronal decision, depending on which long axis you followed. A tree trunk cut across shows the rings as a bullseye \u2014 a cross-section \u2014 while a lengthwise split shows the grain running in rails, a longitudinal section. Cucumber rounds are transverse slices of a cucumber; a cucumber cut for a sandwich is longitudinal. The jokes are thin but the grammar is the point: every cut you have ever seen was one of these cuts, and anatomy simply fixed the names against the body\u2019s own axes. Once you hear a plane name and involuntarily picture the cut, the vocabulary is owned.' },
    { kind: 'para', text: 'The drill sharpens on structures with a long axis of their own, because there the plane names travel with the structure, not the body. A transverse section of the forearm cuts the radius and ulna across their lengths: two dots of cortical bone, the interosseous membrane stretched between them. A longitudinal section of the same forearm lays the bones out as rails with the elbow at one end and the wrist at the other. Both are legitimate; both are named; and a report that omits the name leaves its reader guessing which picture to expect. From your first written description onward, the plane is part of the address of every finding, along with the region and the side \u2014 the discipline you drilled in lesson 1.1 now gains its third coordinate.' },
    { kind: 'heading', text: 'The Imaging Correlate' },
    { kind: 'para', text: 'Now the payoff of the whole vocabulary: modern imaging speaks fluent plane. A **CT scan** reconstructs the body as a stack of thin transverse slabs — each slice is a picture of one transverse section, and the stack, walked bottom to top, walks the body from pelvis to skull. When a radiologist opens an abdominal CT, the default view IS the transverse plane made physical: anatomy\u2019s third plane wearing pixels. The imaging label for it is **axial**, and the two words — anatomical transverse, radiological axial — name the same cut without embarrassment; the report you will write uses one word and the clinic you will stand in uses the other, and you must hear them as one.' },
    { kind: 'para', text: 'One honest boundary note keeps the vocabulary precise: a plain radiograph — the chest film, the bone film — is a PROJECTION, not a section. The X-ray beam passes through the whole body and flattens everything in its path onto one plate, so the film superimposes anterior and posterior structures rather than cutting between them. The chest film is conventionally read with a coronal-minded eye, and it answers the questions a projection can answer — alignment, silhouette, density summed along the beam — but it is not a slice in the sense of this lesson. The sectional machines (CT and MRI) took their names from the planes precisely because they finally delivered what the projection could not: one chosen plane at a time, clean of superimposition.' },
    { kind: 'para', text: '**MRI** earns its place in this lesson by a different honesty: it reads the same body in ALL THREE planes without compromise. A lumbar spine MRI arrives as a folder of sagittal pictures (the disc herniations and the cord), coronal pictures (the alignment left-to-right), and axial pictures (the nerve roots in cross-section), and each picture is labelled with its plane. The radiology vocabulary is anatomy\u2019s vocabulary — axial, coronal, sagittal — and the plane chosen is never arbitrary: the clinical question picks the plane. A suspected disc prolapse is asked in sagittal first; a renal mass is staged in axial and coronal; the plane follows the question, and the question is yours to frame.' },
    { kind: 'figure', caption: 'Figure 3 — one body, three standard questions, three standard pictures: each cut arrow leads to the mini panel that answers it, and the axial panel is exactly a transverse section. The plane follows the clinical question.', svg: anat1BFig4({ aria: 'A body block with three cut arrows leading to three mini image panels labelled axial, coronal and sagittal, with notes that the axial panel is a transverse section, MRI reads all three planes, and the plane follows the clinical question.' }) },
    { kind: 'para', text: 'The stack itself deserves one paragraph of craft. Each axial slice carries a thickness \u2014 the slab of body it summarises \u2014 and the protocol chooses that number to fit the question: thin slices chase small findings in fine detail, thicker slices cover more body per radiation budget in routine work. The slices are numbered by position along the body\u2019s long axis, so a report can point at one slab by number and level, and the reader can walk the stack upward or downward slab by slab like floors of a building. Contiguity is the default \u2014 each slab begins where the last ended \u2014 which is why the arithmetic of coverage is honest division: span over thickness, as you will compute in the exercise set. Overlapping stacks exist for special questions; the ward default is the clean, contiguous walk.' },
    { kind: 'callout', tone: 'insight', title: 'Why the planes make imaging honest', text: 'A three-dimensional body cannot fit on a two-dimensional screen without an agreement about how to cut. The three planes ARE the agreement. Because they are mutually perpendicular and named identically in anatomy and in radiology, any image can be placed back into the body — the reader always knows which slice of the patient the picture is. This is why imaging reports begin with the plane and the level, and why you should too, from your first written description.' },
    { kind: 'heading', text: 'The Hounsfield Scale: How a Slice Stores Numbers' },
    { kind: 'para', text: 'A CT slice is not a photograph; it is a grid of measured numbers, and the numbers live on the scale named for **Godfrey Hounsfield**, the engineer whose laboratory built the first clinical CT scanner (installed in 1971) and who shared the 1979 Nobel Prize in Physiology or Medicine with Allan Cormack for the achievement. The **Hounsfield unit (HU)** is defined linearly against two anchors the body supplies free of charge: the attenuation of pure water and the (near-zero) attenuation of air. Write the definition once and it does arithmetic for you for the rest of your career.' },
    { kind: 'equation', latex: 'HU = 1000 \\times \\frac{\\mu_{\\text{tissue}} - \\mu_{\\text{water}}}{\\mu_{\\text{water}}} \\tag{1}', note: 'the linear definition of every CT number; \u03bc is the attenuation coefficient, and the water value is the reference' },
    { kind: 'derivation', title: 'The two anchors fall out of the definition', statement: 'Substitute the two reference tissues into the linear definition and the scale pins itself.', steps: [
      { label: 'Set the tissue to water', formula: 'HU_{\\text{water}} = 1000 \\times \\frac{\\mu_{\\text{water}} - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', explanation: 'the numerator collapses to zero, so water reads exactly 0 HU by construction — water is the scale\u2019s origin.' },
      { label: 'Set the tissue to air', formula: 'HU_{\\text{air}} = 1000 \\times \\frac{0 - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', explanation: 'air\u2019s attenuation is effectively nothing, so the fraction is \u22121 and air reads \u22121000 HU — the scale\u2019s floor.' },
      { label: 'Double the attenuation', formula: 'HU(2\\mu_{\\text{water}}) = 1000 \\times \\frac{2\\mu_{\\text{water}} - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', explanation: 'a tissue attenuating twice as much as water reads +1000 HU — the neighbourhood of dense bone.' },
      { label: 'Take the midpoint', formula: 'HU(1.5\\mu_{\\text{water}}) = +500', explanation: 'because the definition is linear, halfway in \u03bc is halfway in HU: a tissue attenuating 1.5 times water sits at exactly +500 HU.' },
    ], result: 'water 0 HU, air \u22121000 HU, twice-water +1000 HU — and every other value linear in between.' },
    { kind: 'formula', name: 'The Hounsfield definition', latex: 'HU = 1000 \\times \\frac{\\mu - \\mu_{\\text{water}}}{\\mu_{\\text{water}}}', note: 'water 0, air \u22121000; contrast air-to-water = 1000 HU' },
    { kind: 'figure', caption: 'Figure 4 — the scale as one bar: water at 0, air at \u22121000, dense bone near +1000, and the 1000-HU air-to-water contrast marked. Every position on the bar is linear in the tissue\u2019s attenuation.', svg: anat1BFig3({ aria: 'A horizontal Hounsfield bar with ticks at air minus 1000, water 0 and dense bone plus 1000, an orange dashed arc marking the 1000 HU air to water contrast, and notes on linearity and the plus 500 midpoint.' }) },
    { kind: 'para', text: 'The arithmetic worth drilling is the contrast. Water sits at 0 HU and air at \u22121000 HU, so the water-to-air contrast is 0 \u2212 (\u22121000) = 1000 HU — one full air-to-water span. That single span is the ruler of CT reading: a lesion 500 HU above water is half a contrast brighter than water; fluid one tenth of a contrast below water reads about \u2212100 HU. You do not yet need the tissue-library numbers of the radiology year; you need the structural fact that the scale is linear, anchored, and legible with school arithmetic. Two more values fall straight out of the definition and are worth carrying: the +500 midpoint (a tissue at 1.5 times water\u2019s attenuation) and the arithmetic identity that doubling a tissue\u2019s attenuation above water adds exactly +1000 HU.' },
    { kind: 'para', text: 'The window deserves its own honest paragraph, because it is the reading register\u2019s first knob. The stored grid carries every value on the full scale, but a screen shows greyscale over a chosen band: the window\u2019s centre sets the midpoint of that band and its width sets the span. A wide window shows a long stretch of the scale at once and the picture looks flat and grey; a narrow window spreads a short stretch across all the greys and small differences shout. Reading protocols pair named windows with named questions, and the pairing logic is exactly the arithmetic you drilled \u2014 centre plus and minus half the width \u2014 so a window centred at 0 with width 1000 displays the band from \u2212500 to +500, and a value outside the band clips to black or white rather than lying about itself. The stored number is never wrong; the display choice just decides what you get to see of it.' },
    { kind: 'para', text: 'One register above arithmetic, and honestly qualitative at this stage of your training: contrast. Certain examinations introduce materials whose attenuation sits far from the tissues\u2019 own \u2014 intravenously for vessels and organ enhancement, into a body cavity when the question needs a space outlined \u2014 and the pre- and post-contrast pictures are then compared against the 0-of-water anchor you now understand. The physics of why those agents attenuate belongs to the imaging year; what belongs to today is the structural idea that the scale\u2019s linearity is what makes the comparison legible at all. A change of appearance on the post-contrast picture is a change of HU value on the grid \u2014 the plane, the matrix and the scale working together as one instrument.' },
    { kind: 'callout', tone: 'warn', title: 'Two traps on this scale', text: 'First, HU values are relative to water by definition — a machine defect shifts the whole scale, which is why calibration rides every QA sheet. Second, do not confuse the SCALE with the WINDOW: the scanner stores every value on the full scale, but the DISPLAYED image shows only the band a window selects. The number is physics; the picture is a choice.' },
    { kind: 'para', text: 'The last arithmetic makes the plane discrete. A standard CT matrix is **512 by 512**: every axial slice stores 512 \u00d7 512 = 262,144 sampled values, one Hounsfield number per cell of the grid. The slice thickness — the third dimension — is chosen by the protocol, and the stack of slices walks the plane through the body. Say it once in your own words: the plane is the question, the slice is one transverse answer, the matrix is how finely that answer is sampled, and the Hounsfield value is what each sample stores. That whole sentence is this lesson in miniature.' },
    { kind: 'figure', caption: 'Figure 5 — the plane made discrete: the 512-by-512 grid stores 262,144 sampled values per slice. The plane answers where; the matrix answers how finely; the HU value answers what.', svg: anat1BSF3({ aria: 'A small teal grid standing for the 512 by 512 CT matrix with the arithmetic chain 512 times 512 equals 262,144 samples in every axial slice.' }) },
    { kind: 'table', caption: 'The three planes and their imaging names', head: ['Plane', 'Divides the body into', 'Imaging label', 'Typical question'], rows: [
      ['Sagittal', 'right versus left', 'sagittal', 'midline structures: the cord, the aorta, the disc heights'],
      ['Coronal (frontal)', 'anterior versus posterior', 'coronal', 'side-to-side alignment: the chest film\u2019s plane logic'],
      ['Transverse (axial)', 'superior versus inferior', 'axial', 'the CT default: slices walked through the body'],
      ['Oblique', 'everything else', 'named oblique with its angle', 'specialised cardiac and MSK protocols'],
    ] },
    { kind: 'para', text: 'Writing the plane into your own sentences is a habit to install now, at the level of the single line. A well-formed finding has an address: the plane of the image it was seen on, the region or structure, the side, and the finding itself. "On the axial series, a ring of low attenuation around the right renal collection" tells its reader where to look and what was seen; "a ring around the kidney" tells nothing about where to look first. The habit costs one clause per sentence and repays it every single time a colleague reads your note cold \u2014 which is to say, always. The planes you drilled as geometry become, in prose, the first word of every honest description.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Name the plane first: "on the axial series\u2026", "on the sagittal reconstruction\u2026" \u2014 the reader\u2019s eye goes to the right pictures before it reads the finding.',
      '(ii) Name the side in the patient\u2019s frame: right means the patient\u2019s right, the discipline of lesson 1.1 carried forward.',
      '(iii) Name the level or region, then the finding: the address complete, the description repeatable, the safety value of the language realised in one line.',
    ] },
    { kind: 'para', text: 'Carry one worked habit out of this lesson and into your ward bags: before you open any cross-sectional study, say aloud which plane you are about to read and what you expect that plane to divide. On an axial abdominal series you should expect superior-versus-inferior slabs walked in numbered order, organs round in section, vessels as dots; on a sagittal spine you should expect the cord in profile and the discs as stacked cushions. The ten seconds of expectation cost nothing and catch mislabelled films instantly — the picture that does not match the announced plane is either labelled wrong or sliced at an angle, and either way you have caught it before it misleads the team. Expectation is the cheapest instrument in radiology, and it is built entirely from this lesson\u2019s vocabulary.' },
    { kind: 'para', text: 'A final note on fluency across the vocabulary\u2019s two dialects \u2014 the anatomy word and the radiology word for the same cut. Transverse is the anatomist\u2019s plane; axial is the scanner\u2019s label for the same slice. Frontal is the older anatomy name; coronal is the word the imaging console prints. Sagittal is the same word in both worlds, which is why it causes the least confusion and why the other two pairs deserve deliberate rehearsal. When you read aloud on a ward round, match the dialect of the room; when you write for the record, prefer the name your institution\u2019s reports use, and stay consistent. The convention serves only while it is uniform \u2014 the same honesty, after all, as the anatomical position itself.' },
    { kind: 'para', text: 'Rehearse the snap one last time before the questions: three named planes, three pairwise right angles, one midsagittal among infinitely many parasagittal cousins; the axial slice a transverse section made physical; the scale linear from \u22121000 to the neighbourhood of +1000 with water at 0; the matrix sampling each slice at 512 by 512 = 262,144 values; the window choosing what shows. Everything in this lesson has been an agreement \u2014 about cuts, about numbers, about names \u2014 and the agreements are what let three professions describe one body without a whisper of ambiguity. That is the language\u2019s safety value, and it is the standard you will write to for the rest of your working life.' },
    { kind: 'callout', tone: 'historical', title: 'A convention with a birthday', text: 'The first clinical CT scan was performed in 1971 on the EMI scanner built by Godfrey Hounsfield\u2019s team; Hounsfield and Allan Cormack shared the 1979 Nobel Prize in Physiology or Medicine for the invention. The Hounsfield unit carries the engineer\u2019s name in the scale every scan prints to this day.' },
    { kind: 'example', title: 'Read an imaging sentence and name the plane', steps: [
      'Setup: the sentence reads "MRI of the lumbar spine, sagittal and axial sequences, disc protrusion at L4 to L5".',
      'Now, take the first label: sagittal — a vertical front-to-back cut, right versus left; this is where disc heights and the cord are asked.',
      'Next, take the second: axial — the radiology name for the transverse plane, superior versus inferior; this is where the nerve roots show in cross-section.',
      'Check, the pair against the question: a disc protrusion asked in both a sagittal (level, height, the cord) and an axial (which root) view — the plane list answers the clinical question.',
      'Hence the sentence reads: sagittal plane for the levels, transverse (axial) plane for the roots — two named planes doing one job each.',
    ] },
    { kind: 'example', title: 'The +500 midpoint, computed from the definition', steps: [
      'Setup: a tissue attenuates 1.5 times as much as water; find its HU value from the definition alone.',
      'Now, write the definition: HU = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw, with \u03bc = 1.5 \u03bcw.',
      'So, the numerator is 1.5\u03bcw \u2212 1\u03bcw = 0.5\u03bcw, and the fraction is 0.5 \u00f7 1 = 0.5.',
      'Check, the units: 1000 \u00d7 0.5 = 500 — positive, above water, half of the +1000 that twice-water would read.',
      'Hence the tissue reads +500 HU: the linear midpoint between water at 0 and twice-water at +1000, as the derivation promised.',
    ], figures: [{ caption: 'The attenuation ladder from air through water to twice-water with HU chips at each rung — the +500 midpoint exactly halfway.', svg: anat1BSF2({ aria: 'A horizontal ladder with orange dots at air minus 1000, water 0, midpoint plus 500 and twice-water plus 1000, labelled with attenuation multiples of water.' }) }] },
    { kind: 'para', text: 'Why anchor to water, and why linear? Both choices are the quiet genius of the scale. Water is the one material every scanner, every tissue and every body carries in abundance — it sets the zero locally, so the whole grid of a scan reads against the patient\u2019s own physics rather than against an absolute standard that no two machines agree on. Linearity then makes the whole scale portable arithmetic: halves, doubles and midpoints transfer between machines, between patients and between years without a correction table. An anchored zero plus a straight line is the same bargain as a thermometer\u2019s freezing point plus even degree marks — and it means every HU number you will ever compute by hand, including every one in this lesson\u2019s exercises, is school arithmetic wearing a clinical coat.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'Plane-recognition and section-orientation questions are standard entry credit in NEET PG, FMGE and NEXT anatomy papers, and image-based USMLE Step 1 stems open with the plane in the first line ("axial CT of the abdomen..."). The Hounsfield definition arithmetic — water 0, air \u22121000, the linear midpoint — is the radiology ground the same papers assume. Expect to convert between the radiology label (axial) and the anatomy name (transverse) without hesitation.' },
    { kind: 'para', text: 'One more drill before the question set, because the trap is real: **oblique** is not a fourth named plane. Cardiac protocols deliberately fire angled cuts along the heart\u2019s own long axis, and musculoskeletal protocols follow the slant of a tendon — those are oblique sections, named with their angle, and honest reports say oblique. The named planes are the standard three; the oblique family is the honest remainder. When a stem describes a cut and no named plane fits, the answer is oblique — not sagittal-ish, not nearly coronal. The vocabulary earns its safety value precisely by refusing approximations.' },
    { kind: 'terms', items: [
      { term: 'Sagittal plane', def: 'any vertical plane running front-to-back that divides the body into right and left portions.' },
      { term: 'Midsagittal (median) plane', def: 'the single sagittal plane through the exact midline, dividing the body into equal right and left halves; one plane.' },
      { term: 'Parasagittal plane', def: 'any sagittal plane parallel to but off the midline; the family is infinite.' },
      { term: 'Coronal (frontal) plane', def: 'any vertical plane running side-to-side that divides the body into anterior and posterior portions.' },
      { term: 'Transverse (axial) plane', def: 'any horizontal plane dividing the body into superior and inferior portions; the CT default slice.' },
      { term: 'Hounsfield unit (HU)', def: 'the CT density number, defined linearly as 1000 times the tissue\u2019s excess attenuation over water, divided by water\u2019s.' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'Which plane divides the body into anterior and posterior portions?',
        options: ['the coronal (frontal) plane', 'the sagittal plane', 'the transverse plane', 'the midsagittal plane', 'the parasagittal plane'],
        answer: 0,
        explain: 'The coronal plane runs side-to-side and divides front from back — option A. The sagittal plane (B) divides right from left, and the midsagittal plane (D) is just its exactly-central member, so both still answer the right-versus-left question. The transverse plane (C) divides top from bottom. The parasagittal plane (E) is a sagittal variant and equally a right-versus-left cut.' },
      { q: 'An "axial CT slice of the abdomen" is a picture of which anatomical plane?',
        options: ['the sagittal plane', 'the coronal plane', 'an oblique section', 'the transverse plane', 'the midsagittal plane'],
        answer: 3,
        explain: 'Axial is radiology\u2019s name for the transverse plane — option D. Sagittal (A) and coronal (B) are the other two named planes and would be labelled as such on the scan; midsagittal (E) is one specific sagittal slice, never the CT default. Oblique (C) is the honest name for angled cuts, which a routine axial series is not.' },
      { q: 'On the Hounsfield scale, air reads:',
        options: ['0 HU', '+1000 HU', '\u22121000 HU', '+500 HU', '262,144 HU'],
        answer: 2,
        explain: 'Air\u2019s attenuation is effectively zero, so the definition gives 1000 \u00d7 (0 \u2212 \u03bcw) \u00f7 \u03bcw = \u22121000 — option C. Water reads 0 (option A is the water value, not air\u2019s). +1000 (B) is the twice-water value near dense bone; +500 (D) is the 1.5-times-water midpoint; 262,144 (E) is the sample count of a 512-by-512 matrix, a completely different quantity.' },
      { q: 'The water-to-air contrast on the Hounsfield scale is:',
        options: ['500 HU', '262,144 HU', '2000 HU', '0 HU', '1000 HU'],
        answer: 4,
        explain: 'Contrast = 0 \u2212 (\u22121000) = 1000 HU — option E, one full air-to-water span. Option A is the half-span (water to the +500 midpoint is not the air-to-water contrast); B confuses the scale with the matrix sample count; C doubles the span by misreading one anchor; D is the water value itself, not a contrast.' },
      { q: 'The exactly-central member of the sagittal family is called:',
        options: ['the parasagittal plane', 'the midsagittal (median) plane', 'the coronal plane', 'the transverse plane', 'an oblique plane'],
        answer: 1,
        explain: 'The single sagittal plane through the midline is the midsagittal (median) plane — option B. Option A is precisely the WRONG side of the distinction: parasagittal names every off-midline member of the infinite family. Coronal (C) and transverse (D) are the other named planes with different dividing axes, and oblique (E) names angled cuts that belong to no named family.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three anatomical planes and state, in one line each, what each divides.',
          solution: [
            'Setup: answer against the anatomical position, one line per plane.',
            'The sagittal plane is vertical and runs front-to-back: it divides right from left.',
            'The coronal (frontal) plane is vertical and runs side-to-side: it divides anterior from posterior.',
            'The transverse (axial) plane is horizontal: it divides superior from inferior.',
            'Hence: sagittal right-versus-left, coronal front-versus-back, transverse top-versus-bottom.',
          ],
          answer: 'sagittal: right vs left; coronal: anterior vs posterior; transverse: superior vs inferior' },
        { q: 'A report says "axial CT of the chest". Which anatomical plane is the scan showing, and what does one slice divide?',
          solution: [
            'Setup: convert the radiology label to the anatomy name.',
            'Now, axial is radiology\u2019s name for the transverse plane.',
            'So one slice divides the body into a superior part and an inferior part.',
            'Hence: the transverse plane, dividing superior from inferior.',
          ],
          answer: 'the transverse plane; it divides superior from inferior' },
      ] },
      { level: 'L2', questions: [
        { q: 'How many midsagittal planes does a body have? How many parasagittal planes? Justify both counts in one sentence each.',
          solution: [
            'Setup: the midline is a datum the body supplies.',
            'The midsagittal plane passes exactly through the midline — there is exactly one such plane, so the count is 1.',
            'Any sagittal plane parallel to it but off the midline is parasagittal, and the knife can slide continuously: the family is infinite.',
            'Hence: exactly one midsagittal plane, infinitely many parasagittal planes.',
          ],
          answer: 'one midsagittal; infinitely many parasagittal' },
        { q: 'A coronal section of the head is made. Name the two portions it separates, and give one structure-pair whose members land on opposite sides of the cut.',
          solution: [
            'Setup: a coronal (frontal) cut runs side-to-side, vertically.',
            'Now, it divides the head into an anterior portion (the face side) and a posterior portion (the back of the head).',
            'So any structure sitting in front of the plane separates from its partner behind it — for instance the frontal lobes land anterior while the occipital lobes land posterior.',
            'Hence: anterior versus posterior; frontal cortex in front of the cut, occipital cortex behind it.',
          ],
          answer: 'anterior vs posterior; frontal lobes anterior, occipital lobes posterior',
          figures: [{ caption: 'The perpendicular triad: sagittal and coronal axes crossing at 90 degrees — the first of the three pairwise right angles.', svg: anat1BSF1({ aria: 'A perpendicular pair of axes labelled sagittal axis and coronal axis with a 90 degree chip at the crossing and a note that the three named planes make three pairwise right angles.' }) }] },
        { q: 'State the Hounsfield values of water and of air, and explain in one line why they are what they are.',
          solution: [
            'Setup: read both values off the linear definition, not off memory.',
            'Water substituted into the definition cancels the numerator: HU(water) = 0 exactly — water is the origin.',
            'Air\u2019s attenuation is effectively nothing: HU(air) = 1000 \u00d7 (0 \u2212 \u03bcw) \u00f7 \u03bcw = \u22121000.',
            'Hence: water 0 HU by construction, air \u22121000 HU by near-zero attenuation.',
          ],
          answer: 'water 0 HU; air \u22121000 HU' },
      ] },
      { level: 'L3', questions: [
        { q: 'A tissue attenuates exactly twice as much as water. Compute its HU value from the definition, showing the substitution.',
          solution: [
            'Setup: write HU = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw and set \u03bc = 2\u03bcw.',
            'Now, the numerator: 2\u03bcw \u2212 \u03bcw = \u03bcw.',
            'So the fraction is \u03bcw \u00f7 \u03bcw = 1, and HU = 1000 \u00d7 1 = +1000.',
            'Hence: the tissue reads +1000 HU — the neighbourhood of dense bone.',
          ],
          answer: '+1000 HU' },
        { q: 'Compute the water-to-air contrast in HU, and then state how many such contrasts separate water (+0) from the twice-water value (+1000).',
          solution: [
            'Setup: contrast = water minus air on the scale.',
            'Now, water is 0 and air is \u22121000, so the contrast is 0 \u2212 (\u22121000) = 1000 HU.',
            'So the water-to-twice-water span is 1000 \u2212 0 = 1000 HU as well.',
            'Check, the ratio: 1000 \u00f7 1000 = exactly 1 contrast.',
            'Hence: the contrast is 1000 HU, and the water-to-twice-water span is exactly one contrast.',
          ],
          answer: '1000 HU; exactly one contrast' },
        { q: 'A CT matrix is 512 by 512. How many sampled values does ONE slice store? Show the product.',
          solution: [
            'Setup: one slice stores one value per grid cell.',
            'Now, the grid is 512 by 512, so the count is 512 \u00d7 512.',
            'So: 512 \u00d7 512 = 262,144.',
            'Hence: 262,144 sampled Hounsfield values per slice.',
          ],
          answer: '262,144 samples per slice',
          figures: [{ caption: 'The matrix chain: 512 by 512 cells of one axial slice carrying 262,144 stored values.', svg: anat1BSF3({ aria: 'A small teal grid standing for the 512 by 512 CT matrix with the arithmetic chain 512 times 512 equals 262,144 samples in every axial slice.' }) }] },
      ] },
      { level: 'L4', questions: [
        { q: 'A tissue reads +500 HU. Express its attenuation as a multiple of water\u2019s, and compute how far it sits above water in HU.',
          solution: [
            'Setup: invert the linear definition from the value.',
            'Now, +500 = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw, so (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw = 0.5.',
            'So \u03bc = 1.5 \u03bcw: one and a half times water\u2019s attenuation.',
            'Check, the distance above water: 500 \u2212 0 = 500 HU.',
            'Hence: 1.5 times water, sitting 500 HU above the origin.',
          ],
          answer: '1.5 \u00d7 water; 500 HU above water' },
        { q: 'Two readings are taken: structure A at twice-water attenuation, structure B at water\u2019s attenuation. Compute the HU of each and the contrast between them.',
          solution: [
            'Setup: compute each value from the definition, then subtract.',
            'A at 2\u03bcw: HU = 1000 \u00d7 (2\u03bcw \u2212 \u03bcw) \u00f7 \u03bcw = +1000.',
            'B at \u03bcw: HU = 0 by definition.',
            'So the contrast is 1000 \u2212 0 = 1000 HU.',
            'Hence: A +1000 HU, B 0 HU, contrast 1000 HU — the same size as the air-to-water span.',
          ],
          answer: 'A +1000 HU; B 0 HU; contrast 1000 HU' },
        { q: 'How many pairwise 90-degree angles do the three named planes make? Name each pair.',
          solution: [
            'Setup: the pairwise pairs of three planes are three.',
            'Now, sagittal against coronal: both vertical, one front-to-back and one side-to-side — 90 degrees.',
            'Coronal against transverse: vertical against horizontal — 90 degrees.',
            'Transverse against sagittal: horizontal against vertical — 90 degrees.',
            'Hence: three pairwise right angles — sagittal-coronal, coronal-transverse, transverse-sagittal.',
          ],
          answer: 'three; sagittal-coronal, coronal-transverse, transverse-sagittal' },
      ] },
      { level: 'L5', questions: [
        { q: 'A display window centred at 0 HU with a total width of 1000 HU shows every value between which two bounds? Compute both, and say what happens to a value at \u2212600 HU under this window.',
          solution: [
            'Setup: a window of width W centred at C shows the band from C \u2212 W\u20442 to C + W\u20442.',
            'Now, C = 0 and W = 1000, so the half-width is 500.',
            'So the band runs from 0 \u2212 500 = \u2212500 to 0 + 500 = +500.',
            'Check, the \u2212600 reading: it lies below the band\u2019s floor of \u2212500.',
            'Hence: the window shows \u2212500 to +500 HU, and a \u2212600 HU value is clipped to the band\u2019s dark floor — stored correctly, displayed flat.',
          ],
          answer: '\u2212500 to +500 HU; the \u2212600 value clips to the dark floor',
          figures: [{ caption: 'The linear scale with the window band marked: values inside the band show faithfully, values outside clip.', svg: anat1BSF2({ aria: 'A horizontal ladder with orange dots at air minus 1000, water 0, midpoint plus 500 and twice-water plus 1000, labelled with attenuation multiples of water.' }) }] },
        { q: 'A protocol takes contiguous 5 mm axial slices to cover a 200 mm span of the abdomen. How many slices does the stack contain?',
          solution: [
            'Setup: contiguous slices mean no gaps, so the count is span over thickness.',
            'Now, 200 mm \u00f7 5 mm per slice.',
            'So the count is 40 slices.',
            'Check, the arithmetic: 40 \u00d7 5 = 200 — the span is exactly covered.',
            'Hence: a stack of 40 axial slices.',
          ],
          answer: '40 slices' },
      ] },
      { level: 'L6', questions: [
        { q: 'From the linear definition alone, derive all three anchor values (water, air, twice-water) and explain why the definition\u2019s linearity makes the +500 midpoint automatic rather than a coincidence.',
          solution: [
            'Setup: write the definition once: HU = 1000 \u00d7 (\u03bc \u2212 \u03bcw) \u00f7 \u03bcw.',
            'Now, water: substituting \u03bc = \u03bcw gives a zero numerator, so HU(water) = 0 — the origin is water by construction.',
            'Next, air: \u03bc \u2248 0 gives a fraction of \u22121, so HU(air) = \u22121000 — the floor follows from air\u2019s near-zero attenuation.',
            'Now, twice-water: \u03bc = 2\u03bcw gives a fraction of +1, so HU = +1000.',
            'So, the linearity: the definition maps \u03bc to HU by a straight line, so ANY proportional step in \u03bc is a proportional step in HU — the halfway attenuation 1.5\u03bcw must land at the halfway value +500.',
            'Hence: 0, \u22121000 and +1000 are the definition\u2019s own anchors, and the +500 midpoint is linearity itself, not an accident.',
          ],
          answer: 'water 0 by construction; air \u22121000 by near-zero \u03bc; twice-water +1000; linearity forces the +500 midpoint' },
        { q: 'A tissue reads +500 HU. Express its height above AIR in HU, and state how many air-to-water contrasts (1000 HU each) that height represents.',
          solution: [
            'Setup: the height above air is the value minus the air anchor.',
            'Now, +500 \u2212 (\u22121000) = 1500 HU above air.',
            'So, in contrast units: 1500 \u00f7 1000 = 1.5 contrasts.',
            'Check, the sanity: the tissue is 500 above water (half a contrast) and 1000 below twice-water (one contrast) — 0.5 + 1.5 of the total air-to-twice-water span of 2000 checks out as 1.5 above air.',
            'Hence: 1500 HU above air, exactly 1.5 contrasts.',
          ],
          answer: '1500 HU above air; 1.5 contrasts' },
      ] },
    ] },
  ],
}

export const lessonAnat103: Lesson = {
  id: 'anat-the-nine-region-map-held',
  number: '1.3',
  title: 'The Nine-Region Map Held',
  concepts: [
    'body cavities', 'diaphragm divider', 'nine regions', 'four quadrants',
    'subcostal plane', 'transtubercular plane', "McBurney's point",
  ],
  objectives: [
    'Reproduce the body\u2019s cavity map and the diaphragm\u2019s division',
    'Build the nine regions from their four planes and name all nine cold',
    'Choose honestly between the quadrant and region schemes',
    'Assign the major organs to their regions at survey depth',
    'Construct McBurney\u2019s point from the one-third fraction',
  ],
  prerequisites: ['anat-the-position-and-the-terms-by-drill', 'anat-the-three-planes-with-the-imaging-correlate'],
  blocks: [
    { kind: 'para', text: 'Two lessons built the grammar: the position fixed the frame, the planes fixed the cuts. This lesson builds the addresses \u2014 the named places where findings live. It begins one storey above the abdomen, with the body\u2019s cavities, because every address in the trunk presumes the cavity it sits in; it then maps the abdomen twice, once fast for the ward and once fine for the record; and it ends with the map\u2019s most famous single point, where a fraction learned in school becomes a clinical test performed at the bedside. Hold the chapter\u2019s promise in view throughout: language here is not decoration \u2014 it is how a finding is told so that it can be found again by every reader who follows.' },
    { kind: 'para', text: 'Consider for a moment why named places beat compass directions in medicine. "Three finger-widths below and right of the navel" describes a spot but commits to nothing \u2014 whose fingers, facing which way, on which patient\u2019s frame. "Right iliac region" commits everything: the territory is shared, bounded by named planes, and identical in every textbook ever printed. The named address also survives translation \u2014 the Latin roots carry the same territory through every language of medicine \u2014 while a hand-width description dies with the hand. This is the deep reason the profession invests a whole chapter in its first geography: the names are the only coordinates that never need re-deriving, and re-deriving coordinates at a bedside is exactly where errors are born.' },
    { kind: 'heading', text: 'The Body\u2019s Cavities First' },
    { kind: 'para', text: 'Definition, formally. The body contains two great cavity systems. The **dorsal cavity** runs along the back and has two subcavities: the **cranial cavity**, housing the brain within the skull, and the **vertebral cavity** (the spinal canal), housing the spinal cord within the vertebral column. The **ventral cavity** runs along the front and is larger and busier: it divides into the **thoracic cavity**, housing the heart and lungs, and the **abdominopelvic cavity**, housing the abdominal organs and the pelvic viscera. And between the thoracic and the abdominopelvic divisions stands the single most important wall in this part of anatomy: the **diaphragm**, the muscular sheet whose dome separates chest from abdomen.' },
    { kind: 'callout', tone: 'definition', title: 'The cavity census', text: 'Dorsal: cranial + vertebral (two subcavities, one nervous tenant). Ventral: thoracic + abdominopelvic (two divisions), separated by the diaphragm. Two systems, four named compartments, one muscular divider.' },
    { kind: 'figure', caption: 'Figure 1 — the cavity map: the dorsal system (cranial + vertebral) runs along the back; the ventral system (thoracic + abdominopelvic) runs along the front, and the diaphragm is the one muscular divider between its two divisions.', svg: anat1CFig1({ aria: 'A cavity map with the dorsal column of cranial and vertebral cavities beside the ventral column of thoracic and abdominopelvic cavities, a red line marking the diaphragm as the divider.' }) },
    { kind: 'para', text: 'Why the cavities matter before the regions: because a cavity is a behaviour as much as a place. Problems spread within cavities along their own floors and ceilings; the diaphragm\u2019s domes are the thorax\u2019s floor and the abdomen\u2019s ceiling at once; the pleural spaces slide within the thoracic division. When a later chapter prices a pneumothorax or a peritoneal reflection, the vocabulary of this page is what it will use. For now hold the honest summary: four named compartments, one divider, and a map every reader shares \u2014 the address system\u2019s storeys.' },
    { kind: 'para', text: 'The thoracic and abdominopelvic divisions carry their own internal furniture, and naming it now keeps later chapters honest. Within the thoracic division sit the two pleural cavities, one wrapped round each lung, and the pericardial cavity wrapping the heart \u2014 spaces defined by their coverings, each a potential register for the fluids that collect when disease strikes. The abdominopelvic division subdivides, in the same honest spirit, into the abdominal cavity proper and the pelvic cavity, the pelvic inlet \u2014 the bony rim you will walk in the pelvis chapter \u2014 drawing the line between them. None of this furniture is examined in detail yet; what belongs to today is its existence: each named space is an address within the address, and reports use the same grammar at every scale.' },
    { kind: 'para', text: 'The cavity map also explains the grammar of spread that clinical speech takes for granted. An abdominal collection tracking under a diaphragm dome is described in exactly those words because the diaphragm IS the shared wall; a pleural problem stays pleural until a procedure crosses the parietal covering. The map\u2019s power is precisely its conservatism: the compartments were fixed long before any particular patient, so a sentence built on them carries the same territory to every reader. That is the chapter\u2019s refrain in its first key: shared names, shared territory, shared safety.' },
    { kind: 'heading', text: 'The Abdomen\u2019s Two Schemes' },
    { kind: 'para', text: 'The abdomen needs its own finer mapping, and anatomy supplies two schemes, honest about their different jobs. The **four-quadrant scheme** is the ward\u2019s fast speech: two planes \u2014 the median sagittal plane running down the body\u2019s middle and the **transumbilical plane** running horizontally through the umbilicus \u2014 cross at the navel and cut the abdomen into right-upper, left-upper, right-lower and left-lower quadrants. The scheme is fast to say, fast to teach, and honest enough for first reports: the appendicitis that points to the right-lower quadrant, the gallbladder story that lives in the right-upper.' },
    { kind: 'figure', caption: 'Figure 2 — the quadrant map: median plane and transumbilical plane crossing at the umbilicus, four quadrants named, RUQ, LUQ, RLQ, LLQ.', svg: anat1CFig3({ aria: 'A four-quadrant abdominal grid with the median and transumbilical planes crossing at the umbilicus, quadrants labelled right upper, left upper, right lower and left lower.' }) },
    { kind: 'para', text: 'The **nine-region scheme** is the record\u2019s fine speech: two horizontal planes and two vertical planes cross to cut the abdomen into a three-by-three grid of nine named regions. The two horizontals are the **subcostal plane**, passing through the body at the level of the third lumbar vertebra (L3), and the **transtubercular plane**, passing through the level of the fifth lumbar vertebra (L5) and joining the iliac tubercles; the two verticals are the **midclavicular lines**, dropped from the midpoint of each clavicle. (Some schemes raise the upper horizontal to the **transpyloric plane**, at the inferior border of the first lumbar vertebra (L1); the honest habit is to say which scheme you are using.) The grid\u2019s arithmetic is the tiling itself: three columns by three rows makes nine.' },
    { kind: 'figure', caption: 'Figure 3 — the nine-region grid: subcostal plane at L3 and transtubercular plane at L5 as the horizontals, the midclavicular verticals, and the nine names held in a 3 by 3 layout.', svg: anat1CFig2({ aria: 'A nine-region abdominal grid with rows labelled right hypochondriac, epigastric and left hypochondriac, right lumbar, umbilical and left lumbar, right iliac, hypogastric and left iliac, with plane chips for L3 and L5.' }) },
    { kind: 'table', caption: 'The nine regions, held cold, row by row', head: ['Right column', 'Middle column', 'Left column'], rows: [
      ['right hypochondriac', 'epigastric', 'left hypochondriac'],
      ['right lumbar', 'umbilical', 'left lumbar'],
      ['right iliac (inguinal)', 'hypogastric (pubic)', 'left iliac (inguinal)'],
    ] },
    { kind: 'para', text: 'Hold the nine names by their logic, not by rote alone. The top row sits under the ribs: hypochondriac to either side (the old word\u2019s root places the region below the costal cartilages), epigastric in the middle (over the stomach). The middle row is the belt: lumbar to either side, umbilical at the centre. The bottom row holds the groins and the pubis: iliac (inguinal) to either side, hypogastric at the centre (below the stomach\u2019s register, over the bladder). Read the grid row by row and the names pay for themselves: each is an address where a finding can be told and found again.' },
    { kind: 'para', text: 'The quadrant scheme\u2019s four tiles each carry their fast register, worth one line each now that the organ names are coming. The right-upper quadrant holds the liver\u2019s bulk, the gallbladder and the hepatic flexure of the colon; the left-upper holds the stomach\u2019s great curve, the spleen and the splenic flexure. The right-lower holds the appendix\u2019s territory \u2014 this lesson\u2019s headline \u2014 along with the terminal ileum and the right ovary in the female register; the left-lower holds the sigmoid\u2019s loops and the left ovary. Read the tiles as the ward\u2019s shorthand: one word each, one territory each, and the examination already half-aimed by the time the word is out.' },
    { kind: 'para', text: 'Quadrant speech also disciplines the EXAMINATION, not just the description. Palpation proceeds quadrant by quadrant in a routine order, so the examiner\u2019s hands traverse the same map the report will speak; tenderness is recorded by tile, guarding and rigidity likewise. The discipline\u2019s virtue is again repeatability: two examiners, one map, comparable findings \u2014 and when the second examiner disagrees, the disagreement is itself localizable, because the tiles are shared. This is the language\u2019s safety value in miniature, met here for the first time at the bedside\u2019s pace.' },
    { kind: 'para', text: 'Fast speech deserves its worked example, so take the classic ward sentence apart: \u201ctenderness in the RUQ, guarding, worse after fatty meals.\u201d The tile \u2014 right-upper quadrant \u2014 loads the biliary shortlist; the guarding records the examination\u2019s finding; the timing ties the story to the gallbladder\u2019s work. Every word is general vocabulary, yet the sentence hands the next reader a working hypothesis before they enter the room. Now imagine the same sentence without the tile: \u201ctenderness, guarding, worse after fatty meals\u201d \u2014 competent words, lost coordinates. The tile is the sentence\u2019s engine, and building such sentences is this lesson\u2019s practical craft.' },
    { kind: 'callout', tone: 'insight', title: 'Quadrants or regions \u2014 an honest choice', text: 'Neither scheme is better; they answer different speeds of question. Quadrants are fast ward speech, four tiles from two planes. Regions are fine written speech, nine tiles from four planes, each tile with a name that carries anatomy in it. Speak in quadrants at the bedside; write in regions when the record must be found again years later. The honest error is mixing the two in one sentence without saying which scheme you are in.' },
    { kind: 'para', text: 'A practical rehearsal fixes the grid on your own body before any patient\u2019s. Palpate the bony margin of your own ribs front and sides: the soft notch below the costal margin is the subcostal plane\u2019s territory, and the name now tells you its vertebral behind-the-scenes address of L3. Find your own iliac tubercles \u2014 the bony bumps at the outer ends of the groin crease line: the line joining them is the transtubercular plane, L5 behind. Drop a mental line from the midpoint of each collarbone toward the groin crease: those are the midclavicular verticals. The grid now sits on you; the next patient inherits it. Ten seconds of self-palpation buys the map for life, and no atlas can teach it faster.' },
    { kind: 'para', text: 'One honesty note on the vertebral levels: the planes are named by their TYPICAL levels, and bodies vary \u2014 build and habit shift the landmarks a little from patient to patient. The honest reading is the one this lesson has used throughout: L3 and L5 name the conventional planes (with the transpyloric L1 as some schemes\u2019 alternative upper line), and the patient in front of you defines the local truth. The levels are the shared scaffold, not a promise; the examination is the local survey. That double bookkeeping \u2014 convention for the vocabulary, examination for the case \u2014 is the map\u2019s honest terms of service.' },
    { kind: 'para', text: 'One rehearsal binds the whole map before the organ register: read your own abdomen as a grid, in one slow pass. Top row, under the ribs: the right hypochondriac over the liver\u2019s reach, the epigastric in the middle over the stomach, the left hypochondriac beside it. Middle row, the belt: lumbar on each flank, umbilical at the centre where the fast scheme\u2019s two planes crossed. Bottom row: iliac on each side above the groin creases, hypogastric in the middle over the bladder. Say the nine names in that order three times, feeling each territory as you name it, and then place the McBurney point: one third along the right-hand line from the spine end. The entire lesson now lives under your own hand \u2014 four cavities above, nine regions across, one constructed point \u2014 and no patient\u2019s map will ever feel foreign again.' },
    { kind: 'heading', text: 'The Map\u2019s Payload: Organs to Regions' },
    { kind: 'para', text: 'The map earns its keep as the organ register\u2019s index. At survey depth the assignments to hold are these. The **liver** fills much of the right hypochondriac region and crosses the epigastric; the **stomach** lives epigastric with a left-hypochondriac reach; the **gallbladder** sits on the liver\u2019s under-surface in the right hypochondrium, which is why the right-upper quadrant is its quadrant. The **small bowel** is central, umbilical by name and habit; the **colon** frames the whole grid on its outside. The **appendix** \u2014 of the next point\u2019s fame \u2014 belongs to the right iliac region, which is the right-lower quadrant by the fast scheme. The **bladder**, when full, rises into the hypogastric region; the **sigmoid colon** favours the left iliac; and the **kidneys** flank the spine behind, in the lumbar register on both sides.' },
    { kind: 'para', text: 'Two honesty notes on that register. First, these are survey addresses, not precise surveys: organs move with filling, with posture, with the body\u2019s habit, and the map is a shared vocabulary for where a finding TENDS to be \u2014 the examination of the patient, not the atlas, decides the individual case. Second, the region names carry no promise of pathology: a right-lower-quadrant pain is not an appendix until the history and the examination say so. The map tells the reader where; it is the clinician\u2019s job to tell them what.' },
    { kind: 'para', text: 'The register also runs in reverse, and the reverse is the examiner\u2019s direction. Given a complaint in the left iliac region, the shortlist opens with the sigmoid colon\u2019s cramps; given the right hypochondriac, the biliary register wakes first. The map does not diagnose \u2014 the history and the examination do that \u2014 but it loads the shortlist in the right order and lets the student\u2019s questions land where the territory points. Practise the reverse run until it is reflex: region to shortlist, quadrant to shortlist, and back to region for the written record. The vocabulary\u2019s two directions \u2014 address the organ, and shortlist the complaint \u2014 are the same map read both ways.' },
    { kind: 'para', text: 'A note on the kidneys\u2019 honesty, because the register says \u201clumbar, behind\u201d and the behind matters. The kidneys sit against the posterior abdominal wall, one flank each side of the spine, sheltered by the ribs\u2019 lower reach \u2014 which is why kidney complaints often announce themselves in the LOIN rather than the front of the abdomen, and why the front-of-the-grid map under-reports them. The lesson\u2019s survey addresses are honest for the front of the trunk; the posterior register gets its own pages in the abdominal chapter, and the wise student keeps the two straight from the start: front map for front complaints, loin register for kidney stories.' },
    { kind: 'heading', text: "McBurney's Point: the Map's Arithmetic" },
    { kind: 'para', text: 'One point on the map is famous enough to carry its own name and its own arithmetic. **McBurney\u2019s point** sits one third of the way along the line from the right anterior superior iliac spine (the ASIS, the bony prominence at the front of the hip) to the umbilicus. In words: take the straight line joining those two landmarks; walk one third of the way from the spine end. The point\u2019s fame is clinical: maximal tenderness there is the classic sign of appendicitis, because the point approximates the appendix\u2019s usual surface projection in the right iliac region. The eponym honours Charles McBurney, the surgeon who described the tenderness\u2019s seat in the 1880s.' },
    { kind: 'para', text: 'The arithmetic is the schoolroom\u2019s, and it is worth doing once in full. On a patient whose ASIS-to-umbilicus line measures twelve centimetres, one third of the way is twelve \u00d7 one third = four centimetres from the ASIS, and the remainder \u2014 twelve minus four \u2014 eight centimetres from the umbilicus. The two distances always sum to the line\u2019s length, which is the quiet check on every such computation: a third plus two thirds is the whole. The fraction generalises to any patient\u2019s line, which is the point of pinning the method rather than the centimetres.' },
    { kind: 'figure', caption: 'Figure 4 — the McBurney construction: the line from the right ASIS to the umbilicus, the point at one third from the spine end, and the twelve-centimetre instance handing out four and eight.', svg: anat1CFig4({ aria: 'A line from the right ASIS to the umbilicus with McBurney point marked one third of the way from the ASIS, chips reading 4 cm and 8 cm on a 12 cm line.' }) },
    { kind: 'para', text: 'How the point is actually examined, in one honest paragraph. The examiner\u2019s hand presses gradually at the constructed spot \u2014 one third along the line, as the arithmetic fixed it \u2014 watching the patient\u2019s face rather than the finger, and asks the patient to say which pain is the deep one and which is the guard. Rebound, guarding and the patient\u2019s wince are the examination\u2019s data; the point\u2019s construction merely aims the hand. And the honesty clause that the examination teaches from day one: a negative McBurney test does not empty the right iliac region of differential diagnoses, because appendices move and patients vary \u2014 the point is the classic seat, not a contract. The map aims the examination; it never replaces it.' },
    { kind: 'para', text: 'The point also anchors a family of bedside signs at survey depth, named here so the ward\u2019s speech does not surprise you: pain that deepens when the hip is extended stretches a muscle behind the appendix and is read accordingly; pain on flexing and rotating the hip inward engages a different muscle in the same region. Each sign is the region\u2019s anatomy interrogated through a movement \u2014 and each is recorded, like everything in this lesson, by the shared address. You will meet their full registers in the abdominal chapter; what belongs to today is the shape of the trick: the named place, the movement that interrogates it, the vocabulary that records the answer.' },
    { kind: 'para', text: 'The moving-appendix honesty deserves its own paragraph, because examinations ask it and patients live it. The appendix\u2019s position varies with its mesentery\u2019s length: some appendices curl behind the caecum (the retrocaecal register, where posterior complaints can mute the front-wall signs), some dip toward the pelvis (where the complaint may reach the bladder register\u2019s edge). The construction of McBurney\u2019s point therefore aims at the USUAL projection \u2014 the address where the classic case presents \u2014 and the examination reads the patient\u2019s own anatomy against that scaffold. When a stem describes atypical tenderness, the honest answer respects the variance rather than forcing the classic address onto an atypical patient; the map\u2019s whole discipline, again, is convention for the vocabulary and examination for the case.' },
    { kind: 'derivation', title: 'The two distances from the one-third fraction', statement: 'Given the line length, the fraction alone fixes both distances \u2014 the derivation is one line each.', steps: [
      { label: 'State the fraction', formula: 'd_{\\text{ASIS}} = \\frac{1}{3} \\times L', explanation: 'the point sits one third of the line\u2019s length from the ASIS end; L is the ASIS-to-umbilicus distance.' },
      { label: 'Substitute the instance', formula: 'd_{\\text{ASIS}} = \\frac{1}{3} \\times 12\\,\\text{cm} = 4\\,\\text{cm}', explanation: 'on a twelve-centimetre line the point sits four centimetres from the ASIS.' },
      { label: 'Take the remainder', formula: 'd_{\\text{umbilicus}} = L - d_{\\text{ASIS}} = 12 - 4 = 8\\,\\text{cm}', explanation: 'the rest of the line belongs to the umbilicus side: eight centimetres.' },
      { label: 'Check the sum', formula: '4 + 8 = 12', explanation: 'the two distances sum to the whole line \u2014 the fraction\u2019s bookkeeping closes.' },
    ], result: '4 cm from the ASIS and 8 cm from the umbilicus on a 12 cm line \u2014 the method, not the centimetres, is the keeper.' },
    { kind: 'formula', name: "McBurney's construction", latex: 'd_{\\text{ASIS}} = \\frac{L}{3}, \\quad d_{\\text{umbilicus}} = L - \\frac{L}{3} = \\frac{2L}{3}', note: 'one third from the ASIS, two thirds from the umbilicus; the two sum to L' },
    { kind: 'callout', tone: 'historical', title: 'An eponym with a date', text: 'Charles McBurney described the point of maximal tenderness in appendicitis in 1889, and the point carries his name in every examination skill list since. The deeper lesson of the eponym: a shared, named landmark converts one surgeon\u2019s observation into every clinician\u2019s test \u2014 the map\u2019s whole purpose in miniature.' },
    { kind: 'example', title: 'Locate the pain twice: quadrant first, region second', steps: [
      'Setup: a patient points to tenderness below and to the right of the umbilicus; produce both the fast and the fine address.',
      'Now, the fast scheme: the tenderness sits below the transumbilical plane and right of the median plane, so it is the right-lower quadrant.',
      'Next, the fine scheme: the same spot, low and right, belongs to the right iliac (inguinal) region of the nine-region grid.',
      'Check, the two schemes agree: the right-lower quadrant CONTAINS the right iliac region \u2014 the fast tile holds the fine tile.',
      'Hence: right-lower quadrant, right iliac region \u2014 one finding, two honest addresses at two speeds.',
    ] },
    { kind: 'example', title: 'A different patient, the same method', steps: [
      'Setup: another patient\u2019s ASIS-to-umbilicus line measures fifteen centimetres; find both distances.',
      'Now, one third of fifteen: fifteen \u00f7 3 = 5, so the point sits 5 cm from the ASIS.',
      'So, the remainder: fifteen minus five = 10 cm from the umbilicus.',
      'Check, the sum: 5 + 10 = 15 \u2014 the bookkeeping closes again.',
      'Hence: 5 cm and 10 cm \u2014 the method travels to any line length the patient brings.',
    ], figures: [{ caption: 'The thirds strip: the line split into three equal parts, the point at the end of the first third \u2014 the fraction made visible.', svg: anat1CSF1({ aria: 'A strip divided into three equal thirds labelled from ASIS to umbilicus, with a red dot marking the end of the first third as McBurney point.' }) }] },
    { kind: 'example', title: 'The examination writes its own address', steps: [
      'Setup: a patient reports a day of pain that moved from around the navel to the right-lower territory; the examination must now produce an address.',
      'Now, the quadrant pass: palpation finds maximal tenderness below the transumbilical plane and right of the median plane \u2014 the right-lower quadrant of the fast scheme.',
      'Next, the fine pass: the same spot is re-expressed in the nine-region grid as the right iliac (inguinal) region \u2014 the written record\u2019s tile.',
      'Next, the arithmetic: the ASIS-to-umbilicus line is measured at 14 cm; one third is 14 \u00f7 3 = 4.7 (about 4.7), so tenderness 5 cm from the ASIS sits at the constructed point.',
      'Check, the convergence: quadrant, region and constructed point all name one territory \u2014 the addresses agree.',
      'Hence: the record reads \u201cmaximal tenderness at McBurney\u2019s point, right iliac region\u201d \u2014 two schemes and one arithmetic converging on one honest address.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'Two traps on this map', text: 'First, the transumbilical plane of the QUADRANT scheme and the subcostal plane of the REGION scheme are different lines \u2014 do not let the quadrants\u2019 upper boundary masquerade as L3. Second, laterality is the patient\u2019s, not yours: the right iliac region is on the patient\u2019s right, the discipline of lesson 1.1 applied to the abdomen. The map fails exactly when its two honest rules \u2014 named planes and the patient\u2019s frame \u2014 are dropped.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'Region-and-quadrant questions are standard credit in NEET PG, FMGE and NEXT papers ("pain localises to the right iliac fossa \u2014 which region?"), and USMLE Step 1 abdominal stems routinely open in quadrant speech. The McBurney construction \u2014 the one-third fraction and its arithmetic \u2014 is a classic viva item. Expect to convert between the two schemes in both directions, quickly.' },
    { kind: 'para', text: 'The map\u2019s final service in this chapter is to make the safety lesson ahead legible. A time-out that names the side, the region and the planned procedure is speaking this lesson\u2019s vocabulary at the moment of highest stakes; a site marking on the right iliac region is the region scheme made visible on skin. When the next lesson prices the wrong-side catastrophe, the reader will already own every word of the protocol\u2019s grammar \u2014 because the grammar was built here, on cavities, quadrants, regions and one red point at the end of the first third.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) Cavity first: the complaint\u2019s division and the divider\u2019s honesty \u2014 thoracic above the diaphragm, abdominopelvic below it.',
      '(ii) Scheme second: quadrant for speed at the bedside, region for the record \u2014 one scheme per sentence, never mixed unnamed.',
      '(iii) Point third: the constructed landmark whose arithmetic \u2014 one third, summed and checked \u2014 turns the map into a test.',
    ] },
    { kind: 'para', text: 'Rehearse the whole lesson in one breath before the question set: four named cavities under two systems, one diaphragm dividing the ventral pair; four fast quadrants from two planes; nine fine regions from four \u2014 subcostal at L3, transtubercular at L5, the transpyloric alternative at L1, and the two midclavicular verticals; the nine names in three rows; the organ register at survey depth; and one red point one third along the line, where arithmetic becomes a bedside test. That is the abdomen\u2019s address book \u2014 the grammar of the previous lessons made geography, and the geography that the surgical-safety lesson ahead will find worth protecting.' },
    { kind: 'para', text: 'A closing drill seals the lesson\u2019s two directions. Take five organ names \u2014 liver, stomach, appendix, sigmoid, bladder \u2014 and run them forward to their regions without hesitation; then take five region names \u2014 right hypochondriac, epigastric, right iliac, left iliac, hypogastric \u2014 and run them backward to their shortlists. Forward is the anatomist\u2019s direction, backward is the examiner\u2019s, and fluency in both is what separates a student who knows the map from one who can use it at the speed of a ward round. The question set below rehearses both directions, plus the arithmetic that turned one red point into medicine\u2019s most famous fraction.' },
    { kind: 'terms', items: [
      { term: 'Dorsal cavity', def: 'the back-running cavity system: cranial + vertebral subcavities, housing brain and spinal cord.' },
      { term: 'Ventral cavity', def: 'the front-running cavity system: thoracic + abdominopelvic divisions, divided by the diaphragm.' },
      { term: 'Transumbilical plane', def: 'the horizontal plane through the umbilicus; with the median plane it makes the four quadrants.' },
      { term: 'Subcostal / transtubercular planes', def: 'the region scheme\u2019s horizontals, at the L3 and L5 vertebral levels respectively.' },
      { term: 'Hypogastric (pubic) region', def: 'the lowest middle region of the nine-region grid, over the bladder.' },
      { term: "McBurney's point", def: 'one third of the way along the line from the right ASIS to the umbilicus; the classic seat of appendicitis tenderness.' },
    ] },
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'The diaphragm divides which pair?',
        options: ['cranial from vertebral', 'thoracic from abdominopelvic', 'right from left lumbar', 'epigastric from umbilical', 'dorsal from vertebral'],
        answer: 4,
        explain: 'The diaphragm is the muscular divider between the ventral system\u2019s two divisions: thoracic above, abdominopelvic below — option E in this list\u2019s ordering. Cranial and vertebral (A) are the dorsal system\u2019s subcavities, divided by bone, not by the diaphragm. Right from left lumbar (C) and epigastric from umbilical (D) are separations made by the region scheme\u2019s planes, not by any muscle. Option B\u2019s words are right but it is the same fact as E; the distractor set tests whether you can find the fact in unfamiliar ordering \u2014 the exam-honest skill.' },
      { q: 'The transtubercular plane passes through which vertebral level?',
        options: ['L1', 'L5', 'L2', 'L3', 'L4'],
        answer: 1,
        explain: 'The transtubercular plane joins the iliac tubercles and passes through L5 — option B. L3 (D) is the SUBCOSTAL plane\u2019s level, the classic swap; L1 (A) is the transpyloric alternative\u2019s level; L2 (C) and L4 (E) belong to neither of this lesson\u2019s horizontals.' },
      { q: 'How many regions does the fine scheme cut the abdomen into, and from how many planes?',
        options: ['4 quadrants from 2 planes', '9 regions from 2 planes', '6 regions from 4 planes', '9 regions from 4 planes', '4 quadrants from 4 planes'],
        answer: 3,
        explain: 'Two horizontal + two vertical planes tile a 3 by 3 grid: nine regions from four planes — option D. Option A is the QUADRANT scheme (true of quadrants, not regions); option B forgets the two verticals; C and E miscount both tiles and planes. The tiling arithmetic is the honest check: 3 columns \u00d7 3 rows = 9.' },
      { q: 'A patient\u2019s ASIS-to-umbilicus line measures 15 cm. Where does McBurney\u2019s point sit?',
        options: ['5 cm from the ASIS, 10 cm from the umbilicus', '10 cm from the ASIS, 5 cm from the umbilicus', '7.5 cm from both landmarks', '3 cm from the ASIS, 12 cm from the umbilicus', '5 cm below the umbilicus in the midline'],
        answer: 0,
        explain: 'One third of 15 is 5, so 5 cm from the ASIS and the remaining 10 cm from the umbilicus — option A. Option B reverses the fraction\u2019s anchor (it measures from the WRONG end \u2014 the point is one third from the SPINE end); C halves the line instead of thirds; D miscomputes the third; E puts the point in the midline, which no construction here supports.' },
      { q: 'The appendix\u2019s classic surface address is best given as:',
        options: ['left iliac region', 'epigastric region', 'right iliac region \u2014 the right-lower quadrant', 'hypogastric region', 'right lumbar region'],
        answer: 2,
        explain: 'The appendix\u2019s usual projection is the right iliac (inguinal) region, which the fast scheme calls the right-lower quadrant — option C names both dialects of one address. The left iliac region (A) is the sigmoid\u2019s register; the epigastric (B) belongs to the stomach\u2019s; the hypogastric (D) sits over the bladder; the right lumbar (E) is the kidney\u2019s flank \u2014 each distractor is the true address of a different tenant, which is how the map is honestly learned.' },
    ] },
    { kind: 'exercises', title: 'Graded exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the two cavity systems and their four named compartments, and the divider between the ventral pair.',
          solution: [
            'Setup: answer from the cavity census, one line per compartment.',
            'The dorsal system: cranial cavity (brain) and vertebral cavity (spinal cord).',
            'The ventral system: thoracic cavity (heart, lungs) and abdominopelvic cavity.',
            'The diaphragm divides thoracic from abdominopelvic.',
            'Hence: two systems, four compartments, one muscular divider.',
          ],
          answer: 'dorsal (cranial + vertebral), ventral (thoracic + abdominopelvic); the diaphragm divides' },
        { q: 'Name the four quadrants in their grid positions.',
          solution: [
            'Setup: place them against the two planes.',
            'Above the transumbilical plane: right-upper and left-upper, split by the median plane.',
            'Below it: right-lower and left-lower.',
            'Hence: RUQ, LUQ, RLQ, LLQ \u2014 four quadrants from two planes.',
          ],
          answer: 'right-upper, left-upper, right-lower, left-lower' },
      ] },
      { level: 'L2', questions: [
        { q: 'Name the nine regions, row by row, and give the horizontal planes that build the rows.',
          solution: [
            'Setup: the grid is three rows by three columns.',
            'Top row: right hypochondriac, epigastric, left hypochondriac.',
            'Middle row: right lumbar, umbilical, left lumbar.',
            'Bottom row: right iliac (inguinal), hypogastric (pubic), left iliac (inguinal).',
            'Hence: the rows are built between the subcostal plane (L3) above and the transtubercular plane (L5) below, with the transpyloric (L1) as some schemes\u2019 alternative.',
          ],
          answer: 'nine regions in three rows; subcostal L3 and transtubercular L5' },
        { q: 'Which scheme \u2014 quadrants or regions \u2014 is the ward\u2019s fast speech, and why does the other scheme still exist?',
          solution: [
            'Setup: consider what each scheme trades.',
            'Quadrants are fast: two planes, four tiles, quick ward speech.',
            'Regions are fine: four planes, nine named tiles, each name carrying anatomy \u2014 better for a written record that must be found again.',
            'Hence: quadrants for speed, regions for precision \u2014 both honest, neither redundant.',
          ],
          answer: 'quadrants are the fast speech; regions give the finer written record',
          figures: [{ caption: 'The two schemes compared on one strip: 2 planes \u00d7 2 halves = 4 quadrants; 3 \u00d7 3 = 9 regions.', svg: anat1CSF3({ aria: 'A comparison strip showing two planes times two halves equal four quadrants and three columns times three rows equal nine regions, with notes on ward speech versus written description.' }) }] },
        { q: 'State the vertical planes of the region scheme and their landmark.',
          solution: [
            'Setup: the region scheme\u2019s verticals pair the horizontals.',
            'Now, they are the left and right midclavicular lines.',
            'So, each drops from the midpoint of its clavicle toward the groin crease.',
            'Hence: two midclavicular verticals, landmarked at each clavicle\u2019s midpoint.',
          ],
          answer: 'the two midclavicular lines, from each clavicle\u2019s midpoint' },
      ] },
      { level: 'L3', questions: [
        { q: 'On a 12 cm ASIS-to-umbilicus line, compute both distances to McBurney\u2019s point and verify the sum.',
          solution: [
            'Setup: the point is one third of the line from the ASIS end.',
            'Now, one third of 12 = 4 cm from the ASIS.',
            'So, the remainder is 12 \u2212 4 = 8 cm from the umbilicus.',
            'Check, the sum: 4 + 8 = 12 \u2014 the whole line is accounted for.',
            'Hence: 4 cm and 8 cm, summing to the 12 cm line.',
          ],
          answer: '4 cm from the ASIS; 8 cm from the umbilicus; 4 + 8 = 12',
          figures: [{ caption: 'The 12 cm line split by the one-third fraction into 4 cm and 8 cm \u2014 the bookkeeping in one picture.', svg: anat1CSF2({ aria: 'A bar of 12 cm split into a 4 cm one-third segment and an 8 cm two-thirds segment with the arithmetic line twelve times one third equals four.' }) }] },
        { q: 'On a 21 cm line, compute both distances and state the check that guards the arithmetic.',
          solution: [
            'Setup: the fraction method, then the sum check.',
            'Now, one third of 21 = 7 cm from the ASIS.',
            'So, the remainder is 21 \u2212 7 = 14 cm from the umbilicus.',
            'Check, the sum: 7 + 14 = 21.',
            'Hence: 7 cm and 14 cm; the sum check is that the two distances always reassemble the whole line.',
          ],
          answer: '7 cm from the ASIS; 14 cm from the umbilicus; 7 + 14 = 21' },
        { q: 'A stem says "tenderness in the right-lower quadrant". Give the same address in the region scheme, and name the organ whose classic sign lives there.',
          solution: [
            'Setup: convert the fast tile to the fine tile.',
            'Now, the right-lower quadrant contains the right iliac (inguinal) region.',
            'So, the fine address is the right iliac region.',
            'And the organ: the appendix \u2014 whose McBurney tenderness is the classic sign.',
            'Hence: right iliac region; the appendix\u2019s register.',
          ],
          answer: 'right iliac (inguinal) region; the appendix' },
      ] },
      { level: 'L4', questions: [
        { q: 'Name the region scheme\u2019s two horizontal planes with their vertebral levels, and the alternative upper horizontal some schemes use.',
          solution: [
            'Setup: the horizontals in order.',
            'The subcostal plane: the upper horizontal, at the level of L3.',
            'The transtubercular plane: the lower horizontal, at the level of L5, joining the iliac tubercles.',
            'The alternative: the transpyloric plane at the inferior border of L1 replaces the subcostal in some schemes.',
            'Hence: subcostal L3, transtubercular L5, transpyloric L1 as the honest alternative.',
          ],
          answer: 'subcostal L3; transtubercular L5; transpyloric L1 alternative' },
        { q: 'A patient\u2019s line measures 9 cm. Compute both distances, and then compute what fraction of the line the umbilicus-side distance represents.',
          solution: [
            'Setup: the fraction method twice \u2014 once for distances, once for the ratio.',
            'Now, one third of 9 = 3 cm from the ASIS.',
            'So, the umbilicus side is 9 \u2212 3 = 6 cm.',
            'Check, the fraction: 6 \u00f7 9 = 2/3 of the line.',
            'Hence: 3 cm and 6 cm; the umbilicus side is two thirds of the line \u2014 as the construction promises.',
          ],
          answer: '3 cm from the ASIS, 6 cm from the umbilicus; two thirds' },
        { q: 'Assign each to its survey region: liver (principal), stomach, appendix, bladder-when-full, kidneys.',
          solution: [
            'Setup: the organ register at survey depth.',
            'The liver: right hypochondriac principally, crossing the epigastric.',
            'The stomach: epigastric, reaching the left hypochondriac.',
            'The appendix: right iliac region.',
            'The bladder when full: hypogastric region; the kidneys: the lumbar flanks behind.',
            'Hence: the register read off the grid \u2014 survey addresses, examination decides the case.',
          ],
          answer: 'liver right hypochondriac + epigastric; stomach epigastric + left hypochondriac; appendix right iliac; bladder hypogastric; kidneys lumbar (behind)' },
      ] },
      { level: 'L5', questions: [
        { q: 'A classmate writes "pain in the right hypochondriac quadrant". Repair the sentence honestly, and give both correct forms.',
          solution: [
            'Setup: the sentence mixes the two schemes\u2019 vocabularies.',
            'Now, hypochondriac is a REGION word; quadrant is the other scheme\u2019s word.',
            'So, the two honest repairs: "right hypochondriac region" (fine scheme) or "right-upper quadrant" (fast scheme).',
            'Check, the containment: the right hypochondriac region lies inside the right-upper quadrant \u2014 the repairs describe the same territory at two speeds.',
            'Hence: pick one scheme and say it \u2014 region for the record, quadrant for the ward.',
          ],
          answer: '"right hypochondriac region" or "right-upper quadrant" \u2014 one scheme per sentence' },
        { q: 'A friend computes "on a 30 cm line, McBurney\u2019s point is 10 cm from the umbilicus". Check the work and repair it if needed.',
          solution: [
            'Setup: the fraction anchors at the ASIS end.',
            'Now, one third of 30 = 10 cm \u2014 from the ASIS, not the umbilicus.',
            'So, the umbilicus-side distance is 30 \u2212 10 = 20 cm.',
            'Check, the friend\u2019s claim: 10 cm from the umbilicus would leave 20 cm from the ASIS \u2014 that is the two-thirds-from-the-ASIS point, the anchor reversed.',
            'Hence: repaired \u2014 10 cm from the ASIS, 20 cm from the umbilicus.',
          ],
          answer: '10 cm from the ASIS and 20 cm from the umbilicus \u2014 the friend anchored at the wrong end' },
      ] },
      { level: 'L6', questions: [
        { q: 'A patient\u2019s line is L centimetres. Derive the two distances symbolically, verify their sum, and explain why the METHOD (not any single centimetre value) is what must be learned.',
          solution: [
            'Setup: let L be the ASIS-to-umbilicus length.',
            'Now, the point\u2019s ASIS distance is L/3.',
            'So, the umbilicus distance is L \u2212 L/3 = 2L/3.',
            'Check, the sum: L/3 + 2L/3 = L \u2014 the bookkeeping closes for every L.',
            'Hence: the distances scale with the patient; the one-third fraction and the sum check are the portable method, and memorised centimetres are not.',
          ],
          answer: 'L/3 from the ASIS, 2L/3 from the umbilicus, summing to L \u2014 the method scales with the patient' },
        { q: 'Explain, in one connected paragraph\u2019s worth of steps, how the cavity map, the two schemes and McBurney\u2019s point chain into one clinical sentence about suspected appendicitis.',
          solution: [
            'Setup: the chain runs cavity \u2192 scheme \u2192 point.',
            'Now, the cavity map: the complaint is ventral, abdominopelvic division \u2014 the diaphragm is not crossed, the chest is not the story.',
            'Next, the schemes: the tenderness addresses as right-lower quadrant (fast) and right iliac region (fine) \u2014 two dialects, one territory.',
            'Next, the point: within that region, McBurney\u2019s construction fixes the classic seat of maximal tenderness at one third of the line.',
            'So, the sentence: a ventral, abdominopelvic complaint, right iliac region, maximal at McBurney\u2019s point \u2014 the classic appendicitis address.',
            'Hence: the map\u2019s three storeys compose into one repeatable clinical sentence \u2014 language as the instrument the next reader uses to find the same finding.',
          ],
          answer: 'abdominopelvic division \u2192 right iliac region \u2192 McBurney\u2019s point: one chain, one sentence' },
      ] },
    ] },
  ],
}

export const lessonAnat104: Lesson = {
  id: 'anat-the-surgical-safety-honesty',
  number: '1.4',
  title: 'The Surgical-Safety Honesty',
  concepts: [
    'wrong site surgery as a never event',
    'the Universal Protocol of 2004',
    'the WHO Surgical Safety Checklist 2009',
    'Sign In, Time Out and Sign Out phases',
    'the Haynes NEJM 2009 mortality evidence',
    'laterality as the marking grammar',
    'checklists as a floor, not a cure',
  ],
  objectives: [
    'Recount the never event register for wrong site surgery with its honest denominators',
    'Name the three components of the Universal Protocol and the three phases of the WHO checklist with their item counts',
    'Recompute the Haynes 2009 absolute and relative reductions from the raw rates',
    'Run a complete Time Out script for an appendicectomy using exact laterality and region language',
    'State, without flinching, what a checklist can and cannot fix',
  ],
  prerequisites: ['anat-the-three-planes-with-the-imaging-correlate', 'anat-the-nine-region-map-held'],
  blocks: [
      { kind: 'heading', text: '1.4.1 Where description becomes a vital sign' },
      {
        kind: 'para',
        text: "Every lesson in this chapter has made the same quiet claim: anatomical language is not decoration, it is a coordinate system, and a coordinate system is only as good as the disasters it prevents. This closing lesson makes the claim explicit and puts a price tag on it. When a surgeon says \"left\" and means the patient's left, when a chart says \"above\" and the imaging says \"below\", when a region term is used loosely enough that two competent professionals picture two different patches of skin, the failure is not an examination problem. It is a knife problem. Wrong patient, wrong procedure and wrong site surgery are the terminal events of description failure, and medicine has been forced, over two decades, to build machinery that audits its own descriptions out loud.",
      },
      {
        kind: 'callout',
        tone: 'definition',
        title: 'Never event',
        text: "A never event is a serious adverse event that is unambiguously preventable, that the healthcare system has declared should never occur when existing safeguards are followed, and whose occurrence signals that the safeguards themselves failed. Wrong site surgery, wrong procedure surgery and wrong patient surgery are the canonical surgical never events. The word \"never\" is not a statistical claim; it is a standard. That is precisely why every confirmed case is counted, investigated and published.",
      },
      {
        kind: 'para',
        text: "The vocabulary of this chapter — the three planes, the nine regions, the sagittal and coronal axes, the unambiguous word \"bilateral\" — now stops being exam material and becomes load bearing. A checklist item that says \"surgeon, state the site\" is an empty ritual unless the surgeon possesses, and the team shares, a language precise enough that the statement can be checked against a consent form, a skin mark and an image. The safety instruments you will meet in this lesson are, at bottom, description audits performed at fixed moments with the whole team listening.",
      },
      { kind: 'heading', text: '1.4.2 The register: counting the unthinkable' },
      {
        kind: 'para',
        text: "How often does wrong site surgery actually happen? The honest answer is that nobody has a perfect census, and the two most cited numbers come from different kinds of counting and should never be blurred into one. The first is a denominator estimate. A register of reported wrong site and wrong procedure events covering 1985 to 2004, analysed with support from the Agency for Healthcare Research and Quality (AHRQ), yielded an estimated rate of roughly 1 such event per 113,000 operations. Written as a bare decimal that is 0.0000088 of all operations, or about 8.8 per million operations. The second is a numerator-oriented count: the Joint Commission, the United States accreditation body, has estimated that wrong site surgery occurs in US hospitals and clinics about 40 times each week, which multiplies out to about 2,080 events per year (40 × 52 = 2,080).",
      },
      {
        kind: 'para',
        text: "These two figures look inconsistent and are not: they count different things. The register rate is anchored to the total volume of operations, including millions of minor procedures where reporting is sparse; the weekly count reflects confirmed reports reaching an accreditation system. Both numbers are, if anything, floors, because reporting of a self-exposing embarrassment is never complete. What matters for this lesson is the shape of the conclusion, which both agree on: the events are rare per operation, common per year, and essentially all of them trace back to a description that was ambiguous, uncheckable, or never spoken aloud at the moment it could still be corrected.",
      },
      {
        kind: 'callout',
        tone: 'historical',
        title: 'July 1, 2004: the Universal Protocol takes effect',
        text: "Sparked by a rising tally of wrong site cases and by surgical societies admitting that vigilance alone had not fixed the problem, the Joint Commission worked with surgical specialty boards to issue the Universal Protocol, mandatory for accredited US hospitals from July 1, 2004. Its genius is stubbornness: it refused to trust any single document, any single person, or any silent check, and it made the surgical team's shared description of the operation a formal event in the record.",
      },
      { kind: 'heading', text: '1.4.3 The Universal Protocol: three components' },
      {
        kind: 'para',
        text: "The Universal Protocol rests on exactly three components, and each one attacks a different way a description can fail. The first component is preoperative verification: before the patient ever reaches the operating room, the correct person, the correct procedure and the correct site are confirmed against the consent form, the operating list, the imaging and the patient's own stated understanding. Verification deliberately uses two independent identifiers — typically the full name and a hospital or medical record number — because one identifier alone can collide. It also requires that discrepancies found anywhere in the paper trail are resolved before anaesthesia, not during it, while everyone who can help is still awake and reachable.",
      },
      {
        kind: 'para',
        text: "The second component is unambiguous site marking, and the protocol is strict about who does it: the operator who will hold the knife marks the site personally, with the patient involved whenever possible, using a mark that remains visible after the skin is prepped and draped. Marking matters most exactly where the laterality hazards live — left or right limbs, digits, breast, eye, hernia, kidney, vertebral level. The mark is a physical assertion written in the grammar of this chapter: \"left\", \"right\", the named region, sometimes an arrow pointing at the exact structure. A mark made by someone who will not operate converts a safety instrument into a rumour.",
      },
      {
        kind: 'para',
        text: "The third component is the Time Out: a final, spoken, whole team check performed immediately before the skin incision, after draping and just at the moment when the patient is asleep, the room is busy, and habit is most likely to carry everyone forward on momentum. During the Time Out the surgeon, anaesthesia professional and nurse actively confirm identity, procedure and site aloud; the site mark is visualised; imaging, if required, is confirmed as present and matching. \"Immediately before incision\" is the whole design: it is the last point at which any description failure is still cheap to fix.",
      },
      {
        kind: 'figure',
        caption: 'Figure 3. The Universal Protocol as three interlocking description audits: verification of documents before the patient reaches the room, physical marking of the site by the operating surgeon, and a spoken Time Out immediately before incision. A discrepancy at any node halts the chain.',
        svg: anat1DFig3({ aria: 'The Universal Protocol of July 1 2004 as three boxes: preoperative verification of patient, procedure and site; unambiguous site marking by the operating surgeon using laterality words; and the Time Out spoken by the whole team immediately before incision' }),
      },
      {
        kind: 'para',
        text: "Notice what the marking component really is: the laterality vocabulary of Lesson 1.1 turned into ink on skin. \"Left\" and \"right\" are sagittal-plane words; \"upper\" and \"lower\" are the vertical axis of the nine region map; \"medial\" and \"lateral\" resolve anything near the midline. When a surgeon draws an arrow on the left forearm and says \"left forearm, volar aspect\", the sentence silently encodes plane, side and region in six words, and every other person in the room is now equipped to catch a contradiction. Laterality words are the marking grammar because they are the only words in medicine whose single purpose is to prevent a mirror image error.",
      },
      { kind: 'heading', text: '1.4.4 The WHO Surgical Safety Checklist: one page, nineteen items' },
      {
        kind: 'para',
        text: "Five years after the Universal Protocol, the World Health Organization took the idea global. Its \"Safe Surgery Saves Lives\" initiative, published in 2009, distilled surgical safety into a single sheet of paper: the WHO Surgical Safety Checklist. The design constraints were ruthless. It had to fit on one page, cost essentially nothing, and be usable in a district hospital in Tanzania as readily as in a university centre in Toronto. The result is nineteen items arranged in three phases that mirror the natural rhythm of an operation. Sign In, with 7 items, happens before the induction of anaesthesia and covers identity, site, consent and anaesthetic safety. Time Out, again with 7 items, happens before the skin incision and covers the whole team introductions, the surgeon's statement of the critical or non routine steps, the expected duration, anticipated blood loss, anaesthetic concerns, antibiotic prophylaxis and imaging. Sign Out, with 5 items, happens before the patient leaves the operating room and covers the name of the procedure as actually performed, counts of instruments and swabs, specimen labelling, equipment problems, and the concerns for recovery and management.",
      },
      {
        kind: 'para',
        text: "The arithmetic is worth memorising as a unit because examinations and ward rounds both test it: 7 + 7 + 5 = 19. Each phase sits at a boundary where the patient changes hands — awake to anaesthetised, intact to incised, operating room to recovery ward — and each boundary is exactly where a description error, if it has slipped through, is about to become irreversible or untraceable. The checklist converts each boundary into a spoken audit. Nothing on the page is new knowledge; every item was already standard practice somewhere. The innovation is that the descriptions must now be voiced and witnessed.",
      },
      {
        kind: 'para',
        text: "It is worth reading the nineteen items the way an auditor would, because their anatomy is precise. Sign In's seven items ask: is this the right patient by two identifiers; is the site, procedure and consent confirmed; is the site marked and is the mark visible; is anaesthesia safe — machine and medication checked, pulse oximeter functioning, airway and aspiration risk assessed, blood loss risk and access covered. Time Out's seven items then turn to the room itself: all members introduced by name and role, surgeon and anaesthesia professional voicing what will be difficult, expected duration and critical steps stated, anticipated blood loss declared, antibiotic prophylaxis confirmed within 60 minutes, essential imaging displayed, and any team member invited to speak a concern. Sign Out's five items close the loop: the procedure as actually performed is named (including any change of side or plan), instrument, sponge and needle counts are confirmed, specimens are labelled read aloud including the laterality on the label, equipment problems are recorded, and recovery concerns are stated. Notice that specimens carry laterality into the pathology laboratory: a correctly excised lesion with a wrongly labelled side creates the next never event downstream.",
      },
      {
        kind: 'figure',
        caption: 'Figure 1. The WHO Surgical Safety Checklist (2009) as a three phase timeline: Sign In before anaesthesia (7 items), Time Out before skin incision (7 items), Sign Out before leaving the operating room (5 items). The phases total 19 items on one page, each spoken aloud at a hand over boundary.',
        svg: anat1DFig1({ aria: 'Timeline of the WHO Surgical Safety Checklist with three phases: Sign In before anaesthesia with 7 items, Time Out before skin incision with 7 items, Sign Out before leaving the operating room with 5 items, totalling 19 items on one page' }),
      },
      {
        kind: 'table',
        caption: 'The three phases of the WHO Surgical Safety Checklist, their timing, item counts, and where the anatomy language of this chapter is actually spoken.',
        head: ['Phase', 'When it happens', 'Items', 'Where the anatomical language does its work'],
        rows: [
          ['Sign In', 'before induction of anaesthesia', '7', 'identity, confirmed site and procedure and consent read against the conscious patient; laterality checked while the patient can still object'],
          ['Time Out', 'before skin incision', '7', 'surgeon states the incision site and side aloud; team confirms against the skin mark; imaging and side agreed on screen'],
          ['Sign Out', 'before the patient leaves the OR', '5', 'the procedure actually performed is named, including side and level, so the record matches the body'],
          ['All phases', 'admission to discharge from theatre', '19', 'every item voiced and witnessed; silent nods do not count'],
        ],
      },
      { kind: 'heading', text: '1.4.5 The evidence: Haynes, NEJM, 2009' },
      {
        kind: 'para',
        text: "A checklist is cheap, plausible and therefore easy to believe — which is exactly why it needed a hard test. The test came from a pilot study led by Atul Gawande's Safe Surgery Saves Lives group and published in the New England Journal of Medicine in 2009 (Haynes and colleagues). The design: 8 hospitals in 8 cities across 6 continents — Seattle, Toronto, London, Auckland, Amman, New Delhi, Manila and Ifakara — each contributing a before and after cohort within a study window from October 2007 to September 2008. In the after phase, the WHO checklist was introduced with training and local adaptation. The enrolled population was 7,688 patients aged 16 or over undergoing non cardiac surgery: 3,733 in the before phase and 3,955 in the after phase (3,733 + 3,955 = 7,688).",
      },
      {
        kind: 'para',
        text: "The outcomes were stark. Death of an inpatient within 30 days fell from 1.5% of patients before the checklist to 0.8% after — a drop of 0.7 percentage points, statistically significant at P = 0.003. Any complication among inpatients fell from 11.0% to 7.0% — a drop of 4.0 percentage points, significant at P < 0.001. Surgical site infection rates fell by more than half in the hospitals where follow up was complete. Expressed in relative terms, deaths fell by about 47% (0.7 divided by 1.5 is 46.7%) and complications by about 36% (4.0 divided by 11.0 is 36.4%). For a one page intervention that costs almost nothing, those are among the largest effect sizes in modern health services research.",
      },
      {
        kind: 'figure',
        caption: 'Figure 2. The Haynes 2009 results on a single honest scale: deaths fell from 1.5% to 0.8% of 7,688 enrolled patients (P = 0.003) and complications fell from 11.0% to 7.0% (P < 0.001). Amber and orange bars are the before phase; green bars are the after phase with the WHO checklist.',
        svg: anat1DFig2({ aria: 'Grouped bar chart of Haynes NEJM 2009 outcomes: deaths fell from 1.5 percent before to 0.8 percent after with P = 0.003; complications fell from 11.0 percent before to 7.0 percent after with P less than 0.001; before bars amber and orange, after bars green' }),
      },
      {
        kind: 'derivation',
        title: 'From raw rates to relative reductions',
        statement: 'The published percentages are raw rates per phase. Two honest numbers follow from each pair: the absolute drop in percentage points, and the relative reduction — the drop measured against the before rate, times 100.',
        steps: [
          {
            label: 'Deaths: take the absolute drop',
            formula: '1.5\\% - 0.8\\% = 0.7 \\text{ percentage points} \\tag{1}',
            explanation: 'Subtracting the after rate from the before rate gives the risk that was actually removed for each patient entering the operating room.',
          },
          {
            label: 'Deaths: divide by the before rate',
            formula: '\\frac{0.7}{1.5} \\times 100 = 46.7\\% \\tag{2}',
            explanation: 'The before rate is the denominator because it is the risk that each before phase patient actually carried. The result is the often quoted \"about 47%\".',
          },
          {
            label: 'Complications: take the absolute drop',
            formula: '11.0\\% - 7.0\\% = 4.0 \\text{ percentage points} \\tag{3}',
            explanation: 'The same subtraction for complications; this is the number that moves the most patients in absolute terms.',
          },
          {
            label: 'Complications: divide by the before rate',
            formula: '\\frac{4.0}{11.0} \\times 100 = 36.4\\% \\tag{4}',
            explanation: 'The relative reduction for complications is smaller than for deaths even though its absolute drop is larger — a standing lesson in reading percentages.',
          },
        ],
        result: 'Deaths fell 0.7 points absolutely and about 46.7% relatively; complications fell 4.0 points absolutely and about 36.4% relatively. Quote both forms or you will exaggerate or dismiss the study.',
      },
      {
        kind: 'para',
        text: "Keep the two readings separate in your head and your scripts. Absolute reduction answers a patient's question: of every 1,000 people operated on, roughly 7 fewer die and 40 fewer suffer a complication. Relative reduction answers a systems question: the remaining risk was cut by roughly a third to a half. Neither reading lets you say the checklist \"saves 47% of patients\" — that would be the base rate fallacy dressed in surgical greens. And the honest caveat travels with the numbers: this was a before and after design at 8 sites, not a randomised trial. Teams knew they were being studied and were audited on compliance, so part of the effect is attention and part is genuinely the spoken audit of descriptions; the authors said as much, and replications since have shown the effect tracks compliance closely.",
      },
      {
        kind: 'formula',
        name: 'Relative reduction in an adverse event rate',
        latex: '\\text{relative reduction} = \\frac{\\text{before} - \\text{after}}{\\text{before}} \\times 100\\% \\tag{5}',
        note: 'The before rate is always the denominator. Applied to Haynes 2009: deaths (1.5 to 0.8) give 46.7%; complications (11.0 to 7.0) give 36.4%.',
      },
      {
        kind: 'formula',
        name: 'Weekly event count to annual burden',
        latex: 'N_{\\text{year}} = N_{\\text{week}} \\times 52 = 40 \\times 52 = 2{,}080 \\tag{6}',
        note: 'The Joint Commission weekly estimate of wrong surgical events, converted to the roughly 2,080 wrong events per year that safety curricula quote.',
      },
      { kind: 'heading', text: '1.4.6 The language payoff: a load bearing wall' },
      {
        kind: 'para',
        text: "Now assemble the machine and see where this chapter's vocabulary actually carries weight. The checklist's site related items are its load bearing wall: \"name the procedure\", \"confirm the site\", \"is the site marked\", \"does imaging agree\". Every one of those items is a request for a sentence built from laterality, plane and region words. If the surgeon answers \"the usual spot\" or \"the bad side\", the wall carries nothing. If the surgeon answers \"left inguinal region, indirect sac, marked in orange, arrow pointing to the cord\", the sentence can be cross checked against the consent, the mark, the imaging and the patient's own words, and a contradiction becomes visible to every ear in the room. Precision here is not pedantry; it is what makes the audit mechanically possible.",
      },
      {
        kind: 'para',
        text: 'The nine region map from the previous lesson becomes the shared dictionary of the Time Out. "Right iliac fossa" is auditable; "the usual appendix spot" is not. "Left hypochondrium, below the costal margin" pins a location in three directions at once; "the spleen area" pins nothing. When the surgeon states a site in the script, the statement should survive three independent translations: into the consent’s words, into the imaging slice, and into the skin mark’s position. If any translation drifts — because a region name was approximated, a side was implied rather than spoken, or a level was described with an ordinal that no image confirms — the Time Out stalls by design. Practice the drill both directions: hear "right upper quadrant" and picture the exact box on the region map; see a mark in the left flank and produce the sentence that names it. Fluency here is not examination decoration; it is what lets a surgeon state a site in under four seconds without losing an atom of precision.',
      },
      {
        kind: 'figure',
        caption: 'Figure 4. The anatomy of a Time Out script for an appendicectomy: six spoken lines, each attaching a voice to a description. The incision waits until every line has been voiced and no line has been contradicted.',
        svg: anat1DFig4({ aria: 'A Time Out script card for an appendicectomy listing six spoken checks: patient identity against the wristband, procedure from the consent, site as left lower quadrant with mark visible after draping, imaging named on the room display, antibiotics confirmed within 60 minutes, and each team member speaking and inviting concerns' }),
      },
      {
        kind: 'example',
        title: 'Example 1. A complete Time Out script for an appendicectomy',
        steps: [
          'Call the room: the circulating nurse says \"Time Out\" and all activity stops; music off, conversation off, every face away from the wound and toward the board.',
          'Identity: the surgeon, the anaesthetist and the scrub nurse each state the full name and hospital number aloud against the wristband; two identifiers, spoken, not nodded.',
          'Procedure: the consented operation is named as appendicectomy, with the planned approach stated as laparoscopic and the possibility of open conversion declared in advance.',
          'Site: the surgeon states the side and region in exact words — \"right lower quadrant, transverse suprapubic incision planned\" — and shows the skin mark that will survive draping.',
          'Coverage: antibiotic prophylaxis is confirmed as given within the last 60 minutes; the anaesthetist states allergies and airway concerns; expected blood loss is stated aloud.',
          'Hence the incision proceeds only when every line has a voice attached and no line has been contradicted; any unresolved mismatch returns the team to the consent and the imaging before the knife moves.',
        ],
        figures: [
          {
            caption: 'The three phases of the spoken audit; the script of Example 1 lives entirely in the middle node.',
            svg: anat1DSF1({ aria: 'A horizontal line with three dots labelled Sign In, Time Out and Sign Out showing where the spoken script of Example 1 sits' }),
          },
        ],
        answer: 'A Time Out that names identity, procedure, site with laterality, antibiotic coverage and team concerns, entirely in spoken words.',
      },
      {
        kind: 'example',
        title: 'Example 2. Catching a laterality mismatch before it reaches the knife',
        steps: [
          'Preoperative verification: the consent reads \"excision of sebaceous cyst, left forearm\", while the operating list entry reads only \"forearm cyst\" — the laterality word has been lost between documents.',
          'Site marking: the operating surgeon examines the awake patient, asks the patient to point to the lump, confirms the finding is in the left forearm, and draws an arrow mark designed to survive prepping and draping.',
          'Time Out: the nurse reads the list entry aloud, the surgeon reads the mark and the consent aloud, and the wording discrepancy surfaces while the patient is still reachable.',
          'Resolution: the team checks the mark against the consent and the imaging, corrects the list entry to \"left forearm\", and records that the discrepancy was found at Time Out.',
          'Hence a mismatch that cost four minutes and a rewritten line never becomes a wrong forearm: the grammar did its job because both documents were finally speaking the same language.',
        ],
        figures: [
          {
            caption: 'Two documents that disagree in detail, not in side: the exact situation a Time Out exists to trap.',
            svg: anat1DSF2({ aria: 'Two boxes, one labelled Consent form reading cyst left forearm and one labelled Skin marking reading arrow on left forearm, with a red dot between them and a caption saying words disagree in detail, stop and recheck before incision' }),
          },
        ],
        answer: 'The discrepancy is resolved before incision; the lesson is that partial descriptions ("forearm cyst") are where side errors incubate.',
      },
      {
        kind: 'callout',
        tone: 'warn',
        title: 'A checklist is a floor, not a cure',
        text: "Three honest limits must travel with every quotation of Haynes 2009. First, the design was before and after at 8 hospitals, not randomised, so teams knew they were observed and audited for compliance; some of the effect is performance under watch. Second, the effect tracks compliance: in hospitals where the checklist was performed perfunctorily, outcomes barely moved — the paper is an intervention in speaking, not in printing. Third, a checklist cannot rescue a team that lacks the underlying knowledge; if the surgeon cannot state the correct region, or the team cannot read an image, nineteen boxes ticked in silence will tick equally well in error. The floor prevents description failures; nothing on the page replaces anatomical competence.",
      },
      {
        kind: 'callout',
        tone: 'insight',
        title: 'Why speaking aloud works',
        text: "The deep mechanism is social, not clerical. Silent checking keeps knowledge private, and private errors stay private until they surface in the patient. Speaking converts each description into a public, checkable event with a witness: the moment a surgeon must say \"left\" aloud while a nurse looks at a consent that says \"right\", the error has an audience and a cost of zero to fix. Language had to become ritual for it to become safe.",
      },
      { kind: 'heading', text: '1.4.7 Exam corner' },
      {
        kind: 'callout',
        tone: 'exam',
        title: 'How this lesson is examined',
        text: "NEET PG, FMGE and NEXT style papers put patient safety items inside surgery and hospital based blocks, and the reliably examinable facts are the ones this lesson pinned: the three Universal Protocol components in order; the three WHO checklist phases matched to their timings and item counts (Sign In 7 before anaesthesia, Time Out 7 before skin incision, Sign Out 5 before leaving the OR, total 19 on one page); who must mark the site (the operating surgeon); and the year 2004 for the Universal Protocol versus 2009 for Safe Surgery Saves Lives. USMLE Step 1 frames the same material inside the quality and safety domain, favouring interpretation questions: identify the next best action when consent and mark disagree (stop before incision and recheck), compute or rank absolute versus relative risk reduction (0.7 points and 46.7% for deaths; 4.0 points and 36.4% for complications), and recognise that a before and after study cannot fully exclude observation bias. Wrong options in these items are built from swapped phases, swapped years, swapped denominators (113,000 versus 2,080) and misplaced P values — exactly the confusions this lesson forces you to separate.",
      },
      {
        kind: 'terms',
        items: [
          { term: 'Never event', def: 'A serious, unambiguously preventable adverse event whose occurrence signals that the system of safeguards failed; wrong site, wrong procedure and wrong patient surgery are the canonical surgical examples.' },
          { term: 'Universal Protocol', def: 'The Joint Commission mandated preoperative safety protocol, effective July 1, 2004, with three components: preoperative verification, unambiguous site marking by the operating surgeon, and a Time Out immediately before incision.' },
          { term: 'Sign In', def: 'The first of the three WHO checklist phases, performed before induction of anaesthesia, carrying 7 items covering identity, site, consent and anaesthetic safety.' },
          { term: 'Time Out', def: 'The second WHO checklist phase, performed immediately before skin incision, carrying 7 items; the whole team actively confirms patient, procedure, site, mark, antibiotics and imaging aloud.' },
          { term: 'Sign Out', def: 'The final WHO checklist phase, performed before the patient leaves the operating room, carrying 5 items covering the procedure as performed, counts, specimen labelling and recovery concerns.' },
          { term: 'Laterality', def: 'The left versus right component of an anatomical description; the load bearing words of site marking, because a mirror image error in laterality is invisible to any check that never speaks the side aloud.' },
        ],
      },
      {
        kind: 'quiz',
        title: 'Checkpoint: the safety numbers, exactly',
        items: [
          {
            q: 'According to the WHO "Safe Surgery Saves Lives" checklist published in 2009, how many items sit on the checklist and how are they arranged?',
            options: [
              'four items, one per phase',
              'nineteen items on one page, arranged 7, 7 and 5 across three phases',
              'twelve items, four in each phase',
              'twenty four items spread over two pages',
              'thirty items compiled from five safety domains',
            ],
            answer: 1,
            explain: 'The one page checklist carries nineteen items because Sign In has 7, Time Out has 7 and Sign Out has 5, and 7 + 7 + 5 = 19. Four items cannot cover a design with three phases; twelve fits only a two phase arrangement; twenty four spread over two pages contradicts the one page constraint; and thirty items across five domains is an invented structure with no published counterpart.',
          },
          {
            q: 'Which triple correctly states the three components of the Universal Protocol?',
            options: [
              'a signed consent form alone, filed before the day of surgery',
              'a mandatory ten minute pause funded by the hospital',
              'a video recording of every operation for later review',
              'a second surgeon observing and countersigning every case',
              'preoperative verification, site marking by the operator, and a Time Out immediately before incision',
            ],
            answer: 4,
            explain: 'The protocol is exactly verification, marking and Time Out. A consent form alone is a single document, and documents disagree with each other — which is why verification cross checks several sources plus the awake patient. A funded pause or a recording adds time or film but audits no description; a second surgeon observing is not required by the protocol; and the site mark must come from the operator personally, not from a colleague.',
          },
          {
            q: 'In the Haynes 2009 NEJM study of 7,688 patients, which pair of death rates is reported for before and after checklist introduction?',
            options: [
              '1.5% before and 0.8% after',
              '0.8% before and 1.5% after',
              '11.0% before and 7.0% after',
              '7.0% before and 11.0% after',
              '3.0% before and 1.6% after',
            ],
            answer: 0,
            explain: 'Deaths fell from 1.5% to 0.8% (P = 0.003). The pair 11.0% to 7.0% is the complication result, not deaths; 3.0% and 1.6% are doubled numbers no arm of the study produced; and the reversed pair confuses before with after — a swap that turns a safety success into a safety catastrophe and is the classic distractor in this item family.',
          },
          {
            q: 'Which checklist phase happens immediately before skin incision, and how many items does it carry?',
            options: [
              'Sign In, with 5 items',
              'Sign In, with 7 items',
              'Time Out, with 7 items',
              'Sign Out, with 5 items',
              'Time Out, with 5 items',
            ],
            answer: 2,
            explain: 'Time Out sits immediately before skin incision and carries 7 items; Sign In, also with 7 items, happens earlier, before anaesthesia; Sign Out carries the 5 remaining items and happens before the patient leaves the operating room. Counting 5 items in a Time Out swaps the phase boundaries — the favourite way of examinations to break 7 + 7 + 5 = 19.',
          },
          {
            q: 'If wrong site surgery occurs about 40 times per week in US hospitals and clinics, the implied annual count is about:',
            options: [
              'about 400 events per year',
              'about 1,040 events per year',
              'about 1,500 events per year',
              'about 2,080 events per year',
              'about 4,160 events per year',
            ],
            answer: 3,
            explain: '40 events per week times 52 weeks is 2,080 events per year. The figure 400 forgets most of the year; 1,040 is a half year (40 × 26); 1,500 is a rounding artifact with no multiplier; and 4,160 double counts by using 104 weeks, twice the calendar. The multiplication is trivial, which is why examinations use it to test whether you know which frequency is being quoted.',
          },
        ],
      },
      {
        kind: 'exercises',
        title: 'Exercises: drill the safety arithmetic and the script',
        sets: [
          {
            level: 'L1',
            questions: [
              {
                q: 'State the three phases of the WHO Surgical Safety Checklist in order, with the moment each happens and its item count.',
                solution: [
                  'Recall that the checklist is one page and has three phases, one at each hand over boundary of an operation.',
                  'Phase 1 is Sign In: it happens before induction of anaesthesia and carries 7 items.',
                  'Phase 2 is Time Out: it happens immediately before skin incision and carries 7 items.',
                  'Phase 3 is Sign Out: it happens before the patient leaves the operating room and carries 5 items.',
                  'Hence the distribution is 7 + 7 + 5 = 19 items on one page.',
                ],
                answer: 'Sign In before anaesthesia (7 items), Time Out before skin incision (7 items), Sign Out before leaving the OR (5 items); total 19.',
              },
              {
                q: 'The Joint Commission estimates about 40 wrong site surgical events per week in US hospitals and clinics. Convert this to an approximate annual count.',
                solution: [
                  'Setup: one year contains 52 weeks, and the weekly rate is assumed constant.',
                  'Multiply the weekly count by the number of weeks: 40 × 52.',
                  'Compute: 40 × 52 = 2,080.',
                  'Hence the estimate is about 2,080 wrong events per year — the figure safety reports quote.',
                ],
                answer: 'About 2,080 wrong surgical events per year.',
              },
            ],
          },
          {
            level: 'L2',
            questions: [
              {
                q: 'The Haynes 2009 study enrolled 3,733 patients before checklist introduction and 3,955 after. Verify the total and find what percentage of the enrolled patients were in the after phase.',
                solution: [
                  'Setup: total = before cohort + after cohort = 3,733 + 3,955.',
                  'Add: 3,733 + 3,955 = 7,688 patients enrolled in total.',
                  'After phase share = 3,955 ÷ 7,688 ≈ 0.5145, that is about 51.4%.',
                  'Hence the study pooled 7,688 patients, of whom roughly 51.4% (3,955) were operated after the checklist arrived.',
                ],
                answer: '7,688 patients in total; the after phase holds about 51.4% of them (3,955 of 7,688).',
              },
              {
                q: 'Deaths fell from 1.5% to 0.8% and complications from 11.0% to 7.0%. State both absolute reductions and interpret one of them per 1,000 operations.',
                solution: [
                  'Deaths: 1.5% − 0.8% = 0.7 percentage points.',
                  'Complications: 11.0% − 7.0% = 4.0 percentage points.',
                  'Per 1,000 operations, 0.7 points is 7 fewer deaths and 4.0 points is 40 fewer complications.',
                  'Hence the absolute gains are 0.7 points for deaths and 4.0 points for complications — 7 lives and 40 complications spared per 1,000 operations.',
                ],
                answer: 'Deaths: 0.7 points (7 per 1,000). Complications: 4.0 points (40 per 1,000).',
              },
              {
                q: 'Using the raw death rates of Haynes 2009, compute the relative reduction in mortality and reconcile it with the "about 47%" quoted in reviews.',
                solution: [
                  'Setup: relative reduction = (before − after) ÷ before × 100.',
                  'Substitute the rates: (1.5 − 0.8) ÷ 1.5 × 100 = 0.7 ÷ 1.5 × 100.',
                  'Compute: 0.7 ÷ 1.5 = 0.4667, times 100 = 46.7%.',
                  'Hence the relative reduction is 46.7%, which reviews round to "about 47%" — the absolute drop of 0.7 points measured against the 1.5% baseline risk.',
                ],
                answer: '46.7% relative reduction in deaths (0.7 points out of a 1.5% before rate).',
              },
            ],
          },
          {
            level: 'L3',
            questions: [
              {
                q: 'Compute the relative reduction in complications from the Haynes 2009 rates (11.0% before, 7.0% after) and compare it with the mortality reduction in both absolute and relative terms.',
                solution: [
                  'Setup: apply relative reduction = (before − after) ÷ before × 100 to the complication rates.',
                  'Substitute: (11.0 − 7.0) ÷ 11.0 × 100 = 4.0 ÷ 11.0 × 100.',
                  'Compute: 4.0 ÷ 11.0 = 0.3636, times 100 = 36.4%.',
                  'Compare: complications fell 4.0 points absolutely (larger than the 0.7 point mortality drop) but only 36.4% relatively (smaller than the 46.7% mortality reduction).',
                  'Hence the absolute and relative rankings disagree, and a competent summary quotes both: 4.0 points and 36.4% for complications, 0.7 points and 46.7% for deaths.',
                ],
                answer: '36.4% relative reduction in complications; bigger absolute drop than deaths, smaller relative drop.',
                figures: [
                  {
                    caption: 'The mortality pair on one scale: 1.5% falls to 0.8%, and the 0.7 point drop measured against 1.5% is the 46.7% relative reduction.',
                    svg: anat1DSF3({ aria: 'Two small bars showing deaths at 1.5 percent before and 0.8 percent after, with a label reading drop of 0.7 points equals 46.7 percent smaller' }),
                  },
                ],
              },
              {
                q: 'Express the register estimate of 1 wrong event per 113,000 operations as a decimal fraction and as events per million operations.',
                solution: [
                  'Setup: the fraction is 1 ÷ 113,000.',
                  'Compute the decimal: 1 ÷ 113,000 ≈ 0.0000088.',
                  'Scale to a per million rate: 0.0000088 × 1,000,000 = 8.8, that is about 8.8 events per million operations.',
                  'Hence the register rate is 0.0000088 of operations, or about 8.8 per million — rare per case, yet still dozens of patients per year in a large country.',
                ],
                answer: '1 in 113,000 ≈ 0.0000088 ≈ 8.8 wrong events per million operations.',
              },
              {
                q: 'A hospital performs 226,000 operations per year across its network. Using the register rate of 1 per 113,000, how many wrong site events does the register predict, and how does this compare with the weekly estimate scaled to the same network?',
                solution: [
                  'Setup: expected events = operations × rate = 226,000 × (1 ÷ 113,000).',
                  'Compute: 226,000 ÷ 113,000 = 2 events per year under the register rate.',
                  'Contrast: the Joint Commission weekly figure is national, about 2,080 events per year across a vastly larger volume of operations.',
                  'Explain the gap: the two numbers use different denominators and different reporting thresholds, so they bound the truth rather than pin it.',
                  'Hence the register predicts 2 events per year for this network, and the honest statement is a range — between the register floor and the accreditation count.',
                ],
                answer: '2 events per year at the register rate; the 40 per week figure is a different denominator and cannot be compared directly.',
              },
            ],
          },
          {
            level: 'L4',
            questions: [
              {
                q: 'Exam style. During the Time Out the consent reads "right knee arthroscopy" but the skin mark sits on the left knee. What is the next best action?',
                solution: [
                  'Setup: a description mismatch at Time Out is precisely the failure mode the protocol exists to catch, so no convention of seniority or schedule pressure applies.',
                  'Option analysis: proceeding with incision converts an ambiguity into a possible wrong side event; marking over the consent silently overrides a document; deferring to the list entry repeats the same error.',
                  'Correct action: stop; keep the patient anaesthetised if already induced only after the team rechecks consent, imaging and the awake patient record; reverify and, if any doubt remains, wake or reverse as needed.',
                  'Hence the answer is to halt before incision and resolve the discrepancy against the primary documents — never proceed, never overwrite, never delegate the doubt.',
                ],
                answer: 'Stop before incision; recheck consent, imaging and marking until every document names the same side.',
              },
              {
                q: 'Exam style. What does P = 0.003 for the mortality reduction in Haynes 2009 actually assert, and what does it not assert?',
                solution: [
                  'Setup: P values speak about the compatibility of the data with a no effect hypothesis, not about the size or the cause of the effect.',
                  'Assert: if the checklist truly had no effect, data this extreme or more would arise about 3 times in 1,000 — strong evidence that the drop from 1.5% to 0.8% is not chance noise.',
                  'Not asserted: that 47% of deaths were "caused" by the checklist; that the effect was 0.003 in size; or that the before and after design excludes observation and compliance bias.',
                  'Hence P = 0.003 licenses belief in a real association, while the honest limits ride alongside it.',
                ],
                answer: 'A drop this large would occur by chance about 3 in 1,000 times if the checklist did nothing; it is not an effect size and not proof of causation.',
              },
              {
                q: 'Exam style. Why must the operating surgeon personally mark the site, rather than the ward nurse, the registrar, or the preoperative checklist form?',
                solution: [
                  'Setup: the marking component of the Universal Protocol names the operator deliberately, so the question is about where description errors hide.',
                  'Error analysis: a ward nurse or proxy can mark correctly in most cases, but any transfer of the description through another person adds one more translation step, and wrong site events concentrate in exactly those hand overs.',
                  'Protocol logic: the operator holds the knife, so the understanding of the operator is the last description that matters; marking it personally fuses the mark, the consent reading and the incision plan in one person and one moment.',
                  'Hence the answer: the operator marks so that the skin, the consent and the mind of the person operating carry the same sentence.',
                ],
                answer: 'The operator marks the site personally — the mark must encode the incision plan, not a handed down note.',
              },
            ],
          },
          {
            level: 'L5',
            questions: [
              {
                q: 'Critique the Haynes 2009 design: list the three most serious threats to its causal claim and say how the authors acknowledged each.',
                solution: [
                  'Setup: the study compared outcomes within 8 hospitals before and after checklist introduction between October 2007 and September 2008, with no concurrent control group.',
                  'Threat 1, observation: teams knew they were participating and were audited, so performance may have improved simply from attention; the authors named this and measured checklist compliance rather than claiming magic paper.',
                  'Threat 2, case mix: the before and after cohorts (3,733 and 3,955) were not randomised, so patient mix could differ; the authors reported baseline characteristics and argued they were broadly comparable.',
                  'Threat 3, compliance heterogeneity: centres differed in how completely the 19 items were voiced, and outcomes tracked completeness, which the authors reported as a central finding, not a footnote.',
                  'Hence the study supports a strong association between a spoken checklist and lower deaths (1.5% to 0.8%) and complications (11.0% to 7.0%), while its before and after design leaves the usual residual doubts that later compliance studies addressed.',
                ],
                answer: 'Observation bias, non randomised case mix, and uneven compliance — all acknowledged by the authors; the association survives, the pure causal claim is narrower.',
              },
              {
                q: 'A hand written note says: "lump above the knee, side as discussed, proceed as planned". Rewrite it as a description a Time Out could audit, and explain each repair.',
                solution: [
                  'Repair 1, laterality: replace "side as discussed" with an explicit left or right, because "as discussed" names no moment, no document and no witness.',
                  'Repair 2, region: replace "above the knee" with a named region or plane anchored term, for example "distal anterior thigh, midline" — the sagittal and coronal words pin what "above" blurs.',
                  'Repair 3, procedure: replace "proceed as planned" with the named operation and approach, since the plan exists only in the document it is written into.',
                  'Recheck: the rewritten sentence must agree word for word with consent, list, imaging and mark, and every one of those must be shown to the patient where possible.',
                  'Hence the auditable form reads, for example: "excision of lipoma, right distal anterior thigh, midline, marked by the operator, imaging not required" — every claim checkable by every ear in the room.',
                ],
                answer: 'Name the side, the region in plane terms, and the exact procedure; a description is auditable only when each word can be checked against a document or a mark.',
              },
            ],
          },
          {
            level: 'L6',
            questions: [
              {
                q: 'Map the anatomical vocabulary of this chapter onto the structure of the 19 item WHO checklist: for each phase, show which items require laterality, which require plane or region language, and why the phases cannot be reordered.',
                solution: [
                  'Setup: treat the 19 items (7 + 7 + 5) as descriptions that must be either spoken or displayed at fixed boundaries.',
                  'Sign In (7 items): the identity, site, procedure and consent items consume laterality and region words directly — the patient is still awake, so this is the only phase where the patient can correct the side himself.',
                  'Time Out (7 items): the incision site statement, mark visualisation and imaging items consume the full grammar — side, plane, region and level — because after incision the mirror image error becomes irreversible.',
                  'Sign Out (5 items): the specimen and procedure items consume region and side words for the record, turning the operated reality back into auditable text for pathology and follow up.',
                  'Ordering: Sign In needs a conscious patient, Time Out needs a draped field and a whole team, Sign Out needs a completed operation; each phase consumes a description the previous phase produced, so the sequence is a dependency chain, not a preference.',
                  'Hence the checklist is anatomical language scheduled: laterality at the awake boundary, full plane and region grammar at the incision boundary, and record language at the exit boundary.',
                ],
                answer: 'Sign In spends laterality on a conscious patient; Time Out spends the complete grammar on the incision field; Sign Out converts the performed anatomy into record text; the order is forced by which descriptions exist at each boundary.',
              },
              {
                q: '"A checklist is a floor, not a cure." Defend or attack this claim using the numbers of this lesson, and state the design of a study that would settle the question.',
                solution: [
                  'Setup: the claim separates what the 19 spoken items guarantee (a floor: no silent, unchecked description at a hand over boundary) from what they cannot guarantee (competence, diagnosis, surgical skill).',
                  'Defence from evidence: deaths 1.5% to 0.8% (46.7% relative) and complications 11.0% to 7.0% (36.4% relative) over 7,688 patients show the floor is not cosmetic — description failures were killing real numbers of patients.',
                  'Attack acknowledged: the effect tracked compliance; a perfunctory recitation leaves the floor uninstalled; and no page can supply an anatomical grammar the team never learned.',
                  'Settling study: a stepped wedge randomised trial across many hospitals, with concealed sequencing, blinded outcome adjudication, and compliance measured by independent observers, comparing phased versus delayed introduction of the spoken checklist.',
                  'Hence the honest position: the checklist is a load bearing floor that measurably saves lives when spoken in earnest, and a ceiling made of nothing — because pages do not know anatomy, teams do.',
                ],
                answer: 'The floor is real (1.5% to 0.8%, 11.0% to 7.0%) but compliance dependent; only a randomised, compliance audited design separates the ritual from the rescue.',
              },
            ],
          },
        ],
      },
  ],
};


export const chapter1: Chapter = {
  number: 1,
  slug: 'language-planes',
  title: 'The Language and the Planes',
  summary:
    'The professional register opened: the anatomical position as the convention that makes every description repeatable; the six directional pairs drilled; the three planes with the imaging correlate (the axial CT slice as the transverse section made physical, the Hounsfield scale’s linear arithmetic); the body’s cavities and the abdomen’s two maps — four quadrants from two planes, nine regions from four — held with the organ register and McBurney’s point’s one-third arithmetic; and the surgical-safety honesty — the Universal Protocol’s three components and the WHO checklist’s 19 items (7+7+5) with the Haynes trial’s numbers, the language priced as the safety instrument it is.',
  status: 'complete',
  lessons: [lessonAnat101, lessonAnat102, lessonAnat103, lessonAnat104],
}
