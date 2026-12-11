import type { Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 2 "The Upper Limb" (CLOSED COMPLETE by the
 * EXAM-GAP LANE RUN 12, 2026-12-11 — the ALL-SUBJECTS rotation slot 3,
 * the anatomy book's second exam-gap chapter; the whole chapter as a
 * four-seat swarm, one lesson per seat).
 *
 * The four seats: 2.1 'The Plexus Walked Once' (anat201 — 64/64,
 * 6,920 words, 5 body + 3 solution figures; the 5-3-6-3-5 walk,
 * Erb's point, the cords named by the axillary artery's second part,
 * the median's two roots, MARMU); 2.2 'The Compartment-and-Territory
 * Honesty' (anat202 — 81/81, 6,923 words, 5 + 3 figures; the arm's
 * 3+1 sleeves, the forearm's 4+1+3 ladder, the 1.5 exception, the
 * 18 intrinsics, the tunnel census 9+1=10, the TAN fossa); 2.3 'The
 * Nerve-Injury Registers Priced' (anat203 — 55/55, 6,954 words, 4 + 4
 * figures; Erb's/Klumpke's trunk palsies, wrist drop with the spared
 * triceps, the carpal-tunnel register, the funny bone + Froment's,
 * the ulnar paradox, the 3.5 + 1.5 sensory map); 2.4 'The Vascular
 * Register Named' (anat204 — 54/54 via the amendment-5 fast-tier
 * relaunch, 6,811 words, 5 + 4 figures; the axillary 1-2-3 ladder,
 * the brachial pressure point, the BP register, cephalic/basilic +
 * the median-cubital venipuncture crossing).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch02-wip/pin_check_anat201.py
 * (53/53 GREEN) pins every number the chapter prints and the four quiz
 * keys ([4,3,1,2,0] / [1,4,2,0,4] / [0,4,1,2,4] / [4,1,0,3,1]) as
 * pairwise distinct and library-fresh against the live all-book census.
 * Engine law held: verify-first, all four engines green before assembly.
 * The assembler keeps each seat's prefixed helpers (anat2A..anat2D);
 * the shipped lesson objects are byte-pass-through from the parts.
 */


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


/**
 * part-anat202.ts — part file for ANATOMY lesson 2.2
 * "The Compartment-and-Territory Honesty" (EXAM-GAP LANE RUN 12, seat 12-b).
 *
 * The lesson: the compartment principle — fascia wraps function, one muscle
 * family per sleeve, one main nerve per sleeve, the compartment IS the
 * nerve’s territory. The arm’s two sleeves (3 anterior under musculocutaneous
 * vs 1-with-3-heads posterior under radial), the forearm’s 4+1+3 ladder, the
 * 1.5 exception (FCU + medial half FDP → ulnar; median 6.5), the carpal
 * tunnel’s 10-structure census (9 tendons + 1 median nerve), the cubital
 * fossa’s TAN triangle, and the hand’s 18 intrinsics (3+3+4+8).
 *
 * Pinned numbers all recomputed in v-anat202.ts; palette = the spec vivid
 * warm table only; helpers prefixed anat2B so sibling seats cannot collide.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (SPEC-CORE vivid table — warm hues only)       */
/* ------------------------------------------------------------------ */
const anat2BPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const
const anat2BFONT = 'system-ui, sans-serif'

/* ------------------------------------------------------------------ */
/* anat2B SVG helpers (plain text only inside <text> — no $, no TeX;   */
/* negatives use the Unicode minus U+2212; strokes >= 1.2)             */
/* ------------------------------------------------------------------ */
const r2B = (v: number): number => Math.round(v * 10) / 10

const anat2BSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${r2B(w)} ${r2B(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${anat2BFONT}">${body}</svg>`

const anat2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color: string = anat2BPAL.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r2B(x)}" y="${r2B(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = anat2BPAL.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat2BDot = (x: number, y: number, color: string = anat2BPAL.ink, r = 3.4): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const anat2BRect = (
  x: number, y: number, w: number, h: number,
  fill = 'none', stroke = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

/* arrow: line + solid triangular head at the target */
const anat2BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = anat2BPAL.conn, w = 2.2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const hl = 8
  const hx = x2 - hl * Math.cos(ang)
  const hy = y2 - hl * Math.sin(ang)
  const px = 3.6 * Math.sin(ang)
  const py = -3.6 * Math.cos(ang)
  const head = `${r2B(x2)},${r2B(y2)} ${r2B(hx + px)},${r2B(hy + py)} ${r2B(hx - px)},${r2B(hy - py)}`
  return `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(hx)}" y2="${r2B(hy)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${head}" fill="${color}"/>`
}

/* pill: chip label with the pill width COMPUTED from the label */
const anat2BPill = (x: number, y: number, label: string, color: string = anat2BPAL.teal, size = 10, fill: string = anat2BPAL.paper): string => {
  const w = Math.round(label.length * size * 0.56 + 16)
  const h = Math.round(size + 9)
  return `<rect x="${r2B(x)}" y="${r2B(y)}" width="${w}" height="${h}" rx="${h / 2}" fill="${fill}" stroke="${color}" stroke-width="1.6"/>` +
    `<text x="${r2B(x + w / 2)}" y="${r2B(y + h / 2 + size * 0.36)}" font-size="${size}" fill="${color}" text-anchor="middle" font-weight="600">${label}</text>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the
   color; disc diameter 18 units (>= 10.5), digit font-size 11 (>= 10.5) */
const anat2BBadge = (cx: number, cy: number, digit: string, color: string = anat2BPAL.mid): string =>
  `<circle cx="${r2B(cx)}" cy="${r2B(cy)}" r="9" fill="#fef3c7" stroke="${color}" stroke-width="2"/>` +
  `<text x="${r2B(cx)}" y="${r2B(cy + 3.9)}" font-size="11" fill="#1c1917" text-anchor="middle" font-weight="700">${digit}</text>`

/* ------------------------------------------------------------------ */
/* BODY FIGURES                                                        */
/* ------------------------------------------------------------------ */

/* F1 — the arm’s cross-section: two sleeves, 3 + 1 muscles, MC vs radial */
const anat2BFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 340, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the arm (brachium) in cross-section: two sleeves', 13, anat2BPAL.ink, 'middle', '700'))
  // anterior sleeve
  parts.push(anat2BRect(50, 66, 250, 236, anat2BPAL.tintA, anat2BPAL.structure, 2.6, 16))
  parts.push(anat2BTxt(175, 90, 'ANTERIOR sleeve \u00b7 flexor family', 11.5, anat2BPAL.tealInk, 'middle', '700'))
  const chipA = (y: number, badge: string, name: string): void => {
    parts.push(anat2BRect(74, y, 202, 42, anat2BPAL.paper, anat2BPAL.mid, 1.8, 8))
    parts.push(anat2BBadge(94, y + 21, badge, anat2BPAL.mid))
    parts.push(anat2BTxt(116, y + 25, name, 12, anat2BPAL.ink, 'start', '600'))
  }
  chipA(102, '1', 'coracobrachialis')
  chipA(152, '2', 'biceps brachii')
  chipA(202, '3', 'brachialis')
  parts.push(anat2BTxt(175, 272, 'one nerve runs all three:', 11, anat2BPAL.tealInk))
  parts.push(anat2BTxt(175, 289, 'the musculocutaneous nerve', 11.5, anat2BPAL.tealInk, 'middle', '700'))
  // posterior sleeve
  parts.push(anat2BRect(390, 66, 250, 236, anat2BPAL.tintB, anat2BPAL.structure, 2.6, 16))
  parts.push(anat2BTxt(515, 90, 'POSTERIOR sleeve \u00b7 extensor family', 11.5, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BRect(414, 104, 202, 88, anat2BPAL.paper, anat2BPAL.conn, 1.8, 8))
  parts.push(anat2BBadge(434, 124, '1', anat2BPAL.conn))
  parts.push(anat2BTxt(452, 128, 'triceps brachii', 12.5, anat2BPAL.ink, 'start', '700'))
  parts.push(anat2BTxt(452, 148, 'one muscle, three heads:', 10.5, anat2BPAL.mid, 'start'))
  parts.push(anat2BTxt(452, 165, 'long \u00b7 lateral \u00b7 medial', 11, anat2BPAL.mid, 'start', '600'))
  parts.push(anat2BTxt(515, 218, 'one nerve runs it:', 11, anat2BPAL.accent))
  parts.push(anat2BTxt(515, 235, 'the radial nerve', 11.5, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BTxt(515, 252, '(with the profunda brachii artery)', 10.5, anat2BPAL.mid))
  parts.push(anat2BTxt(515, 272, 'exits the spiral groove', 10.5, anat2BPAL.mid))
  // brachial artery between the sleeves (label rides BELOW both sleeve
  // boxes so it crosses neither sleeve edge nor the MC-nerve line)
  parts.push(anat2BLine(340, 110, 340, 250, anat2BPAL.warn, 3))
  parts.push(anat2BDot(340, 130, anat2BPAL.warn, 4))
  parts.push(anat2BDot(340, 175, anat2BPAL.warn, 4))
  parts.push(anat2BDot(340, 220, anat2BPAL.warn, 4))
  parts.push(anat2BTxt(340, 315, 'brachial artery between the sleeves', 11, anat2BPAL.warn, 'middle', '600'))
  // footer law
  parts.push(anat2BLine(50, 323, 640, 323, anat2BPAL.sep, 1.6, '6 5'))
  parts.push(anat2BTxt(345, 336, 'the compartment is the nerve\u2019s territory: one sleeve, one muscle family, one main nerve', 11.5, anat2BPAL.accent, 'middle', '700'))
  return anat2BSvg(680, 360, aria, parts.join(''))
}

/* F2 — the forearm’s 4+1+3 ladder with the 1.5 exception shaded */
const anat2BFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 360, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the anterior forearm\u2019s ladder: 4 + 1 + 3 = 8 muscles', 13, anat2BPAL.ink, 'middle', '700'))
  // superficial row: 4 chips
  parts.push(anat2BTxt(70, 66, 'superficial layer \u2014 4', 11.5, anat2BPAL.tealInk, 'start', '700'))
  const chip = (x: number, y: number, w: number, h: number, badge: string, l1: string, l2: string, stroke: string = anat2BPAL.mid, shade = false): void => {
    parts.push(anat2BRect(x, y, w, h, anat2BPAL.paper, stroke, 1.8, 8))
    if (shade) parts.push(anat2BRect(x + w / 2, y, w / 2, h, anat2BPAL.tintB, stroke, 1.2, 8))
    parts.push(anat2BBadge(x + 16, y + 15, badge, stroke))
    // labels START after the badge (x+30) so long names can never touch the
    // badge disc; two-line labels stack at y+21 / y+36
    if (l2) {
      parts.push(anat2BTxt(x + 30, y + 21, l1, 11, anat2BPAL.ink, 'start'))
      parts.push(anat2BTxt(x + 30, y + 36, l2, 11, anat2BPAL.ink, 'start'))
    } else {
      parts.push(anat2BTxt(x + 30, y + 28, l1, 11, anat2BPAL.ink, 'start'))
    }
  }
  chip(70, 74, 132, 46, '1', 'pronator teres', '', anat2BPAL.mid)
  chip(212, 74, 132, 46, '2', 'flexor carpi', 'radialis', anat2BPAL.mid)
  chip(354, 74, 132, 46, '3', 'palmaris longus', '', anat2BPAL.mid)
  chip(496, 74, 132, 46, '4', 'flexor carpi', 'ulnaris', anat2BPAL.warn)
  parts.push(anat2BTxt(628, 40, 'ulnar!', 10.5, anat2BPAL.warn, 'middle', '700'))
  // intermediate row: 1 chip
  parts.push(anat2BTxt(70, 158, 'intermediate layer \u2014 1', 11.5, anat2BPAL.tealInk, 'start', '700'))
  chip(274, 166, 132, 52, '5', 'flexor digitorum', 'superficialis', anat2BPAL.conn)
  parts.push(anat2BTxt(416, 196, 'the gateway: splits into four tendons', 10.5, anat2BPAL.conn, 'start'))
  // deep row: 3 chips
  parts.push(anat2BTxt(70, 250, 'deep layer \u2014 3', 11.5, anat2BPAL.tealInk, 'start', '700'))
  // chip 6 gets a custom three-line stack that lives wholly inside the
  // shaded right half (the shade edge x+70 can never cut a label)
  parts.push(anat2BRect(180, 258, 140, 52, anat2BPAL.paper, anat2BPAL.warn, 1.8, 8))
  parts.push(anat2BRect(250, 258, 70, 52, anat2BPAL.tintB, anat2BPAL.warn, 1.2, 8))
  parts.push(anat2BBadge(196, 273, '6', anat2BPAL.warn))
  parts.push(anat2BTxt(254, 273, 'flexor', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(254, 289, 'digitorum', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(254, 304, 'profundus', 10.5, anat2BPAL.ink, 'start'))
  chip(330, 258, 140, 52, '7', 'flexor pollicis', 'longus', anat2BPAL.conn)
  chip(480, 258, 140, 52, '8', 'pronator', 'quadratus', anat2BPAL.conn)
  parts.push(anat2BTxt(285, 240, 'medial half \u2192 ulnar', 10.5, anat2BPAL.warn, 'middle', '700'))
  // exception ledger
  parts.push(anat2BLine(60, 326, 640, 326, anat2BPAL.sep, 1.6, '6 5'))
  parts.push(anat2BTxt(70, 348, 'the ulnar concession: flexor carpi ulnaris (1) + medial half of FDP (0.5)', 11, anat2BPAL.warn, 'start', '600'))
  parts.push(anat2BTxt(630, 365, 'median territory: 8 \u2212 1.5 = 6.5', 12, anat2BPAL.accent, 'end', '700'))
  return anat2BSvg(680, 382, aria, parts.join(''))
}

/* F3 — the carpal tunnel: carpal arch floor, retinaculum roof, 9+1=10 */
const anat2BFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 340, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the carpal tunnel at the wrist: 9 tendons + 1 nerve = 10 structures', 13, anat2BPAL.ink, 'middle', '700'))
  // roof: flexor retinaculum
  parts.push(anat2BRect(170, 118, 340, 16, anat2BPAL.tintB, anat2BPAL.conn, 2.4, 8))
  parts.push(anat2BTxt(340, 108, 'roof: the flexor retinaculum', 12, anat2BPAL.tealInk, 'middle', '700'))
  // tunnel contents: 4 FDS + 4 FDP + 1 FPL + median nerve
  for (const x of [210, 252, 294, 336]) parts.push(anat2BDot(x, 168, anat2BPAL.mid, 12))
  for (const x of [228, 270, 312, 354]) parts.push(anat2BDot(x, 202, anat2BPAL.conn, 12))
  parts.push(anat2BDot(404, 185, anat2BPAL.accent, 12))
  parts.push(anat2BDot(452, 170, anat2BPAL.warn, 15))
  parts.push(anat2BTxt(452, 174, 'V', 11, anat2BPAL.warn, 'middle', '700'))
  parts.push(anat2BLine(452, 148, 508, 138, anat2BPAL.warn, 1.6))
  parts.push(anat2BTxt(516, 134, 'median nerve', 10.5, anat2BPAL.warn, 'start', '700'))
  // floor: the carpal arch of bones
  const bones: Array<[number, number, number]> = [[152, 242, 22], [242, 266, 24], [340, 272, 25], [438, 266, 24], [528, 242, 22]]
  for (const [x, y, r] of bones) parts.push(`<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="#fef3c7" stroke="${anat2BPAL.structure}" stroke-width="2.2"/>`)
  // census pills, right column
  parts.push(anat2BPill(556, 148, '4 \u00d7 FDS', anat2BPAL.mid))
  parts.push(anat2BPill(556, 184, '4 \u00d7 FDP', anat2BPAL.conn))
  parts.push(anat2BPill(556, 220, '1 \u00d7 FPL', anat2BPAL.accent))
  parts.push(anat2BPill(556, 256, '1 \u00d7 median nerve', anat2BPAL.warn))
  parts.push(anat2BLine(386, 168, 552, 160, anat2BPAL.mid, 1.4, '4 4'))
  parts.push(anat2BLine(396, 206, 552, 192, anat2BPAL.conn, 1.4, '4 4'))
  parts.push(anat2BLine(420, 188, 552, 228, anat2BPAL.accent, 1.4, '4 4'))
  parts.push(anat2BLine(468, 178, 552, 264, anat2BPAL.warn, 1.4, '4 4'))
  // census chain (below the bone arch's lowest arc, above the floor note)
  parts.push(anat2BTxt(340, 310, 'census: 4 + 4 + 1 = 9 tendons, + 1 median nerve = 10 structures', 12.5, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BTxt(340, 330, 'floor: the carpal bones\u2019 arch', 12, anat2BPAL.tealInk, 'middle', '700'))
  return anat2BSvg(680, 352, aria, parts.join(''))
}

/* F4 — the cubital fossa triangle: brachioradialis / pronator teres, TAN */
const anat2BFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 340, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the cubital fossa: the elbow\u2019s TAN triangle', 13, anat2BPAL.ink, 'middle', '700'))
  // triangle: base between the epicondyles, apex distal
  parts.push(anat2BLine(190, 100, 490, 100, anat2BPAL.teal, 2.6))
  parts.push(anat2BTxt(340, 92, 'base: the line between the two epicondyles', 10.5, anat2BPAL.tealInk, 'middle', '600'))
  parts.push(anat2BLine(190, 100, 340, 285, anat2BPAL.conn, 2.6))
  parts.push(anat2BLine(490, 100, 340, 285, anat2BPAL.conn, 2.6))
  // boundary labels with leaders (leaders start BELOW their label bboxes;
  // the legend block moved down clear of the medial-boundary stack)
  parts.push(anat2BTxt(118, 148, 'brachioradialis', 11, anat2BPAL.conn, 'middle', '700'))
  parts.push(anat2BTxt(118, 163, 'lateral boundary', 10, anat2BPAL.tealInk))
  parts.push(anat2BLine(128, 170, 238, 178, anat2BPAL.tealInk, 1.4, '3 3'))
  parts.push(anat2BTxt(572, 150, 'pronator teres', 11, anat2BPAL.conn, 'middle', '700'))
  parts.push(anat2BTxt(572, 164, 'medial boundary', 10, anat2BPAL.tealInk))
  parts.push(anat2BLine(552, 190, 426, 180, anat2BPAL.tealInk, 1.4, '3 3'))
  // contents lateral to medial: T · A · N
  parts.push(anat2BTxt(340, 132, 'read lateral \u2192 medial: T \u00b7 A \u00b7 N', 11.5, anat2BPAL.accent, 'middle', '700'))
  const disc = (x: number, y: number, letter: string, color: string): void => {
    parts.push(`<circle cx="${r2B(x)}" cy="${r2B(y)}" r="16" fill="#fef3c7" stroke="${color}" stroke-width="2.2"/>`)
    parts.push(anat2BTxt(x, y + 4.5, letter, 13, anat2BPAL.inkOnPaper, 'middle', '700'))
  }
  disc(268, 172, 'T', anat2BPAL.conn)
  disc(330, 198, 'A', anat2BPAL.warn)
  disc(370, 220, 'N', anat2BPAL.accent)
  // legend, right of the triangle
  parts.push(anat2BTxt(498, 180, 'contents, lateral \u2192 medial', 10.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(536, 204, 'T \u2014 biceps tendon', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(536, 228, 'A \u2014 brachial artery', 11, anat2BPAL.warn, 'start'))
  parts.push(anat2BTxt(536, 252, 'N \u2014 median nerve', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(536, 276, 'hold the order: TAN', 10.5, anat2BPAL.accent, 'start', '700'))
  // floor note
  parts.push(anat2BTxt(340, 312, 'floor: brachialis (above) + supinator (below)', 11.5, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(340, 332, 'the exam\u2019s favourite boundary-and-contents question', 10.5, anat2BPAL.mid))
  return anat2BSvg(680, 352, aria, parts.join(''))
}

/* F5 — the hand’s intrinsic census: 3 + 3 + 4 + 8 = 18 */
const anat2BFig5 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 660, 310, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(340, 42, 'the hand\u2019s intrinsic census: 3 + 3 + 4 + 8 = 18', 13, anat2BPAL.ink, 'middle', '700'))
  // thenar box
  parts.push(anat2BRect(40, 66, 300, 104, anat2BPAL.tintA, anat2BPAL.mid, 2.2, 10))
  parts.push(anat2BBadge(62, 84, '3', anat2BPAL.mid))
  parts.push(anat2BTxt(82, 88, 'thenar \u2014 3', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(76, 110, 'abductor pollicis brevis', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(76, 128, 'flexor pollicis brevis', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(76, 146, 'opponens pollicis', 10.5, anat2BPAL.ink, 'start'))
  // hypothenar box
  parts.push(anat2BRect(360, 66, 290, 104, anat2BPAL.tintB, anat2BPAL.conn, 2.2, 10))
  parts.push(anat2BBadge(382, 84, '3', anat2BPAL.conn))
  parts.push(anat2BTxt(402, 88, 'hypothenar \u2014 3', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(396, 110, 'abductor digiti minimi', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(396, 128, 'flexor digiti minimi brevis', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(396, 146, 'opponens digiti minimi', 10.5, anat2BPAL.ink, 'start'))
  // lumbricals box
  parts.push(anat2BRect(40, 186, 300, 84, anat2BPAL.paper, anat2BPAL.teal, 2.2, 10))
  parts.push(anat2BBadge(62, 204, '4', anat2BPAL.teal))
  parts.push(anat2BTxt(82, 208, 'lumbricals \u2014 4', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(76, 232, 'numbered 1 to 4 from the radial side', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(76, 250, 'flex the knuckles, straighten the fingers', 10.5, anat2BPAL.mid, 'start'))
  // interossei box
  parts.push(anat2BRect(360, 186, 290, 84, anat2BPAL.paper, anat2BPAL.accent, 2.2, 10))
  parts.push(anat2BBadge(382, 204, '8', anat2BPAL.accent))
  parts.push(anat2BTxt(402, 208, 'interossei \u2014 8 (4 + 4)', 11.5, anat2BPAL.tealInk, 'start', '700'))
  parts.push(anat2BTxt(396, 232, '4 dorsal \u2014 spread the fingers', 10.5, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(396, 250, '4 palmar \u2014 squeeze the fingers', 10.5, anat2BPAL.ink, 'start'))
  // total chain
  parts.push(anat2BTxt(340, 298, '3 + 3 + 4 + 8 = 18 muscles \u2014 the census the claw lessons of 2.3 will price', 12, anat2BPAL.accent, 'middle', '700'))
  return anat2BSvg(680, 320, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURES                                                    */
/* ------------------------------------------------------------------ */

/* SF1 — the 1.5 exception deduction: median 6.5 vs ulnar 1.5 */
const anat2BSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 380, 210, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(200, 38, 'the 1.5 deduction, both columns', 12, anat2BPAL.ink, 'middle', '700'))
  // median column
  parts.push(anat2BLine(110, 56, 110, 168, anat2BPAL.teal, 2))
  parts.push(anat2BTxt(110, 50, 'median nerve', 11.5, anat2BPAL.tealInk, 'middle', '700'))
  parts.push(anat2BTxt(110, 76, '8 anterior forearm muscles', 10.5, anat2BPAL.ink))
  parts.push(anat2BTxt(110, 98, 'concede 1.5', 10.5, anat2BPAL.warn))
  parts.push(anat2BTxt(110, 126, '8 \u2212 1.5', 13, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(110, 150, '= 6.5 in median territory', 12, anat2BPAL.accent, 'middle', '700'))
  // ulnar column
  parts.push(anat2BLine(290, 56, 290, 168, anat2BPAL.warn, 2))
  parts.push(anat2BTxt(290, 50, 'ulnar nerve', 11.5, anat2BPAL.warn, 'middle', '700'))
  parts.push(anat2BTxt(290, 76, 'flexor carpi ulnaris: 1', 10.5, anat2BPAL.ink))
  parts.push(anat2BTxt(290, 96, 'medial half of FDP: 0.5', 10.5, anat2BPAL.ink))
  parts.push(anat2BTxt(290, 126, '1 + 0.5 = 1.5', 13, anat2BPAL.warn, 'middle', '700'))
  parts.push(anat2BTxt(290, 150, 'the whole concession', 10.5, anat2BPAL.mid))
  // footer
  parts.push(anat2BTxt(200, 196, 'the single most-examined fraction of the upper limb', 10.5, anat2BPAL.mid))
  return anat2BSvg(400, 220, aria, parts.join(''))
}

/* SF2 — the tunnel census arithmetic: 4 + 4 + 1 = 9, + 1 = 10 */
const anat2BSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 380, 200, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(200, 38, 'the tunnel census, step by step', 12, anat2BPAL.ink, 'middle', '700'))
  for (const x of [56, 84, 112, 140]) parts.push(anat2BDot(x, 68, anat2BPAL.mid, 9))
  parts.push(anat2BTxt(156, 72, '4 \u00d7 FDS', 11, anat2BPAL.ink, 'start'))
  for (const x of [56, 84, 112, 140]) parts.push(anat2BDot(x, 98, anat2BPAL.conn, 9))
  parts.push(anat2BTxt(156, 102, '4 \u00d7 FDP', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BDot(56, 128, anat2BPAL.accent, 9))
  parts.push(anat2BTxt(76, 132, '1 \u00d7 FPL', 11, anat2BPAL.ink, 'start'))
  parts.push(anat2BTxt(276, 76, '4 + 4 + 1', 13, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(276, 100, '= 9 tendons', 12.5, anat2BPAL.ink, 'middle', '700'))
  parts.push(anat2BTxt(276, 132, '+ 1 median nerve = 10', 13, anat2BPAL.accent, 'middle', '700'))
  parts.push(anat2BLine(196, 58, 196, 150, anat2BPAL.sep, 1.6))
  parts.push(anat2BTxt(200, 182, 'ten structures under one roof \u2014 the roof squeezes the nerve', 10.5, anat2BPAL.mid))
  return anat2BSvg(400, 210, aria, parts.join(''))
}

/* SF3 — compartment-matching map: muscle → compartment → nerve */
const anat2BSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2BRect(10, 10, 430, 220, anat2BPAL.paper, anat2BPAL.structure, 1.4, 10))
  parts.push(anat2BTxt(225, 40, 'match the muscle \u2192 its compartment \u2192 its nerve', 12, anat2BPAL.ink, 'middle', '700'))
  const row = (y: number, muscle: string, l2: string, comp: string, nerve: string): void => {
    parts.push(anat2BRect(28, y, 118, 28, anat2BPAL.paper, anat2BPAL.mid, 1.8, 8))
    if (l2) {
      parts.push(anat2BTxt(87, y + 12, muscle, 10, anat2BPAL.ink))
      parts.push(anat2BTxt(87, y + 24, l2, 10, anat2BPAL.ink))
    } else {
      parts.push(anat2BTxt(87, y + 18, muscle, 10.5, anat2BPAL.ink))
    }
    parts.push(anat2BArrow(150, y + 14, 176, y + 14, anat2BPAL.teal, 2))
    parts.push(anat2BRect(180, y, 108, 28, anat2BPAL.tintA, anat2BPAL.teal, 1.8, 8))
    parts.push(anat2BTxt(234, y + 18, comp, 10.5, anat2BPAL.tealInk))
    parts.push(anat2BArrow(292, y + 14, 318, y + 14, anat2BPAL.accent, 2))
    parts.push(anat2BRect(322, y, 110, 28, anat2BPAL.tintB, anat2BPAL.accent, 1.8, 8))
    parts.push(anat2BTxt(377, y + 18, nerve, 10.5, anat2BPAL.accent))
  }
  row(56, 'biceps brachii', '', 'anterior arm', 'musculocutaneous')
  row(106, 'triceps brachii', '', 'posterior arm', 'radial')
  row(156, 'flexor carpi', 'ulnaris', 'anterior forearm', 'ulnar')
  parts.push(anat2BTxt(225, 202, 'territory is read off the sleeve, never guessed', 10.5, anat2BPAL.mid))
  return anat2BSvg(450, 212, aria, parts.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */


/**
 * part-anat203.ts — part file for ANATOMY lesson 2.3
 * "The Nerve-Injury Registers Priced" (EXAM-GAP LANE RUN 12, seat 12-c).
 *
 * The lesson: the nerve-injury registers — every named palsy is a LEVEL
 * (root/trunk/cord/terminal) plus a TERRITORY (2.2's map) read as a posture.
 * Erb's = upper trunk C5+C6, the waiter's-tip posture with its five
 * components; Klumpke's = lower trunk C8+T1, the claw hand with Horner's
 * rider via the T1 sympathetics; radial @ spiral groove = wrist drop with
 * the triceps spared; median @ carpal tunnel = thenar wasting with the
 * palmar cutaneous escape; ulnar @ elbow = claw of digits 4-5, Froment's
 * sign, and the ulnar paradox (higher lesion, milder claw, via FDP); the
 * hand's sensory census priced as 3.5 + 1.5 = 5.0 digits.
 *
 * Pinned numbers recomputed in v-anat203.ts; palette = the proven warm
 * table only; helpers prefixed anat2C so sibling seats cannot collide.
 */

const anat2CPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const

const anat2CFONT = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const anat2CR = (v: number): number => Math.round(v * 10) / 10

const anat2CSvg = (w: number, h: number, aria: string, body: string): string =>
  `<svg viewBox="0 0 ${anat2CR(w)} ${anat2CR(h)}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${aria}" font-family="${anat2CFONT}">${body}</svg>`

const anat2CTxt = (
  x: number, y: number, s: string,
  size = 12, color: string = anat2CPAL.ink, anchor: string = 'middle', weight: string = '600',
): string =>
  `<text x="${anat2CR(x)}" y="${anat2CR(y)}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const anat2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color: string = anat2CPAL.ink, w = 2.4, dash: string = '',
): string =>
  `<line x1="${anat2CR(x1)}" y1="${anat2CR(y1)}" x2="${anat2CR(x2)}" y2="${anat2CR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const anat2CDot = (x: number, y: number, color: string = anat2CPAL.ink, r = 3.4): string =>
  `<circle cx="${anat2CR(x)}" cy="${anat2CR(y)}" r="${r}" fill="${color}"/>`

const anat2CRect = (
  x: number, y: number, w: number, h: number,
  fill: string = 'none', stroke: string = '', sw = 0, rx = 6, opacity = 1,
): string =>
  `<rect x="${anat2CR(x)}" y="${anat2CR(y)}" width="${anat2CR(w)}" height="${anat2CR(h)}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${opacity !== 1 ? ` opacity="${opacity}"` : ''}/>`

const anat2CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = anat2CPAL.ink, w = 2.2): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len, uy = dy / len
  const hx = x2 - ux * 7, hy = y2 - uy * 7
  const px = -uy * 4, py = ux * 4
  return anat2CLine(x1, y1, hx, hy, color, w)
    + `<polygon points="${anat2CR(x2)},${anat2CR(y2)} ${anat2CR(hx + px)},${anat2CR(hy + py)} ${anat2CR(hx - px)},${anat2CR(hy - py)}" fill="${color}"/>`
}

/* step-number badge: dark digit on a light disc, the disc RING carries the colour */
const anat2CBADGE_R = 11
const anat2CBadge = (x: number, y: number, digit: string, ring: string): string =>
  `<circle cx="${anat2CR(x)}" cy="${anat2CR(y)}" r="${anat2CBADGE_R}" fill="${anat2CPAL.tintA}" stroke="${ring}" stroke-width="2.6"/>`
  + `<text x="${anat2CR(x)}" y="${anat2CR(y + 4)}" font-size="12" fill="${anat2CPAL.inkOnPaper}" text-anchor="middle" font-weight="700">${digit}</text>`

/* chip label: pill width COMPUTED from the label, pill text >= 9.5 */
const anat2CPill = (x: number, y: number, s: string, fill: string, stroke: string, ink: string): string => {
  const w = s.length * 5.8 + 16
  return `<rect x="${anat2CR(x - w / 2)}" y="${anat2CR(y - 10)}" width="${anat2CR(w)}" height="20" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`
    + `<text x="${anat2CR(x)}" y="${anat2CR(y + 4)}" font-size="10.5" fill="${ink}" text-anchor="middle" font-weight="600">${s}</text>`
}

/* F1 — the plexus ladder with the five lesion registers flagged */
const anat2CFig1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 372, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  // column headers
  parts.push(anat2CTxt(90, 36, 'ROOTS', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(280, 36, 'TRUNKS', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(470, 36, 'CORDS', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(640, 36, 'TERMINALS', 12, anat2CPAL.tealInk, 'middle', '700'))
  // roots: five stubs with dots
  const rootY = [80, 115, 150, 185, 220]
  const rootNames = ['C5', 'C6', 'C7', 'C8', 'T1']
  for (let i = 0; i < 5; i++) {
    parts.push(anat2CLine(90, rootY[i], 90, rootY[i], anat2CPAL.teal, 2))
    parts.push(anat2CDot(90, rootY[i], anat2CPAL.teal, 4.4))
    parts.push(anat2CTxt(80, rootY[i] + 4, rootNames[i], 11.5, anat2CPAL.tealInk, 'end', '700'))
  }
  // trunks: three thick bars
  const trunkTop = [82, 137, 192]
  const trunkBot = [112, 167, 222]
  for (let i = 0; i < 3; i++) parts.push(anat2CLine(280, trunkTop[i], 280, trunkBot[i], anat2CPAL.structure, 6))
  // root -> trunk connectors
  parts.push(anat2CLine(94, 80, 278, 92, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 115, 278, 102, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 150, 278, 150, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 185, 278, 198, anat2CPAL.mid, 1.8))
  parts.push(anat2CLine(94, 220, 278, 210, anat2CPAL.mid, 1.8))
  // trunk labels, anchored LEFT of the bars, clear of the connector fan
  parts.push(anat2CTxt(275, 126, 'upper trunk \u00b7 C5 + C6', 10.5, anat2CPAL.ink, 'end'))
  parts.push(anat2CTxt(275, 181, 'middle trunk \u00b7 C7', 10.5, anat2CPAL.ink, 'end'))
  parts.push(anat2CTxt(265, 240, 'lower trunk \u00b7 C8 + T1', 10.5, anat2CPAL.ink, 'end'))
  // the two trunk-level flags
  parts.push(anat2CDot(280, 76, anat2CPAL.warn, 4.4))
  parts.push(anat2CTxt(280, 64, 'Erb\u2019s', 11, anat2CPAL.warn, 'middle', '700'))
  parts.push(anat2CDot(280, 230, anat2CPAL.warn, 4.4))
  parts.push(anat2CTxt(280, 256, 'Klumpke\u2019s', 11, anat2CPAL.warn, 'middle', '700'))
  // cords: three bars
  const cordTop = [100, 170, 230]
  const cordBot = [140, 210, 270]
  for (let i = 0; i < 3; i++) parts.push(anat2CLine(470, cordTop[i], 470, cordBot[i], anat2CPAL.teal, 6))
  parts.push(anat2CTxt(470, 94, 'posterior cord', 10.5, anat2CPAL.ink))
  parts.push(anat2CTxt(470, 224, 'lateral cord', 10.5, anat2CPAL.ink))
  parts.push(anat2CTxt(470, 284, 'medial cord', 10.5, anat2CPAL.ink))
  // trunk -> cord connectors (posterior divisions from all three trunks)
  parts.push(anat2CLine(288, 90, 468, 112, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 104, 468, 180, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 145, 468, 124, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 158, 468, 186, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 200, 468, 132, anat2CPAL.mid, 1.6))
  parts.push(anat2CLine(288, 212, 468, 244, anat2CPAL.mid, 1.6))
  // terminals
  parts.push(anat2CLine(478, 108, 598, 80, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 132, 598, 160, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 182, 598, 120, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 204, 598, 200, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 244, 598, 200, anat2CPAL.ink, 2.6))
  parts.push(anat2CLine(478, 262, 598, 262, anat2CPAL.ink, 2.6))
  parts.push(anat2CTxt(604, 84, 'axillary', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 124, 'musculocutaneous', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 164, 'radial', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 204, 'median', 11, anat2CPAL.ink, 'start', '600'))
  parts.push(anat2CTxt(604, 266, 'ulnar', 11, anat2CPAL.ink, 'start', '600'))
  // the three limb-level registers, honest and outside the fan
  parts.push(anat2CDot(70, 330, anat2CPAL.warn, 4))
  parts.push(anat2CTxt(84, 334, 'radial @ spiral groove \u2192 wrist drop \u00b7 median @ carpal tunnel \u2192 ape hand', 11, anat2CPAL.warn, 'start', '700'))
  parts.push(anat2CDot(70, 352, anat2CPAL.warn, 4))
  parts.push(anat2CTxt(84, 356, 'ulnar @ elbow \u2192 claw of digits 4 and 5 \u00b7 read the LEVEL, then the TERRITORY, then name the posture', 11, anat2CPAL.warn, 'start', '700'))
  return anat2CSvg(720, 392, aria, parts.join(''))
}

/* F2 — the waiter's-tip posture with the five components badged */
const anat2CFig2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 380, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(360, 40, 'ERB\u2019S PALSY — the waiter\u2019s-tip posture, upper trunk C5 + C6', 12.5, anat2CPAL.ink, 'middle', '700'))
  // the posture sketch: torso edge, arm hanging adducted, elbow extended, wrist flexed
  parts.push(anat2CLine(150, 80, 150, 340, anat2CPAL.structure, 5))
  parts.push(anat2CDot(150, 110, anat2CPAL.conn, 5))
  parts.push(anat2CLine(150, 110, 150, 215, anat2CPAL.ink, 3.4))
  parts.push(anat2CDot(150, 215, anat2CPAL.conn, 4.4))
  parts.push(anat2CLine(150, 215, 150, 320, anat2CPAL.ink, 3.4))
  parts.push(anat2CDot(150, 320, anat2CPAL.warn, 4.4))
  parts.push(anat2CLine(150, 320, 172, 352, anat2CPAL.ink, 3.4))
  parts.push(anat2CRect(168, 344, 22, 18, anat2CPAL.paper, anat2CPAL.ink, 2, 6))
  // the internal-rotation cue: palm turns backward (label moved to the palm itself,
  // clear of the legend badge column)
  parts.push(anat2CLine(194, 353, 206, 353, anat2CPAL.accent, 1.8, '4 3'))
  parts.push(anat2CTxt(212, 358, 'palm turns backward', 10.5, anat2CPAL.accent, 'start'))
  // badges beside their components
  parts.push(anat2CBadge(118, 165, '1', anat2CPAL.mid))
  parts.push(anat2CBadge(205, 118, '2', anat2CPAL.accent))
  parts.push(anat2CLine(200, 118, 158, 112, anat2CPAL.accent, 1.2))
  parts.push(anat2CBadge(118, 218, '3', anat2CPAL.teal))
  parts.push(anat2CBadge(118, 270, '4', anat2CPAL.conn))
  parts.push(anat2CBadge(118, 325, '5', anat2CPAL.warn))
  parts.push(anat2CLine(129, 325, 146, 322, anat2CPAL.warn, 1.2))
  // the legend: five priced components
  parts.push(anat2CTxt(250, 80, 'the five components, each priced to its lost register', 12, anat2CPAL.ink, 'start', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['1', 'arm adducted — the abductors are lost', 'deltoid via the axillary nerve: the shoulder\u2019s abduction register', anat2CPAL.mid],
    ['2', 'arm internally rotated — the rotators are lost', 'infraspinatus and teres minor via suprascapular and axillary', anat2CPAL.accent],
    ['3', 'elbow extended — the flexors are lost', 'biceps and brachialis via the musculocutaneous nerve', anat2CPAL.teal],
    ['4', 'forearm pronated — the supination pair is lost', 'biceps and supinator, the two supinators, silenced', anat2CPAL.conn],
    ['5', 'wrist flexed — the extensors are weakened', 'the C5 to C6 wrist extensors of the radial nerve', anat2CPAL.warn],
  ]
  const ys = [115, 165, 215, 265, 315]
  for (let i = 0; i < 5; i++) {
    parts.push(anat2CBadge(262, ys[i] - 4, rows[i][0], rows[i][2]))
    parts.push(anat2CTxt(284, ys[i], rows[i][1], 11.5, anat2CPAL.ink, 'start', '600'))
    parts.push(anat2CTxt(284, ys[i] + 16, rows[i][2], 10.5, anat2CPAL.mid, 'start'))
  }
  parts.push(anat2CTxt(360, 382, 'birth traction or a falling shoulder stretches the upper trunk: C5 + C6 pulled apart', 10.5, anat2CPAL.mid))
  return anat2CSvg(720, 400, aria, parts.join(''))
}

/* F3 — claw hand vs ape hand, side by side */
const anat2CFig3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 380, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CLine(370, 60, 370, 340, anat2CPAL.sep, 2))
  parts.push(anat2CTxt(180, 50, 'THE CLAW HAND — the ulnar register', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CTxt(540, 50, 'THE APE HAND — the median register', 12, anat2CPAL.accent, 'middle', '700'))
  // left hand: palm + straight index/middle + clawed ring/little
  parts.push(anat2CRect(70, 120, 150, 120, anat2CPAL.paper, anat2CPAL.ink, 2, 18))
  parts.push(anat2CRect(190, 120, 30, 120, anat2CPAL.tintB, '', 0, 10, 0.75))
  parts.push(anat2CLine(96, 120, 96, 78, anat2CPAL.ink, 5))
  parts.push(anat2CLine(131, 120, 131, 74, anat2CPAL.ink, 5))
  parts.push(anat2CLine(166, 120, 174, 96, anat2CPAL.warn, 5))
  parts.push(anat2CLine(174, 96, 166, 80, anat2CPAL.warn, 5))
  parts.push(anat2CLine(200, 122, 208, 100, anat2CPAL.warn, 5))
  parts.push(anat2CLine(208, 100, 200, 86, anat2CPAL.warn, 5))
  parts.push(anat2CLine(57, 205, 57, 158, anat2CPAL.ink, 5))
  parts.push(anat2CDot(174, 96, anat2CPAL.warn, 3.2))
  parts.push(anat2CDot(166, 80, anat2CPAL.warn, 3.2))
  parts.push(anat2CDot(208, 100, anat2CPAL.warn, 3.2))
  parts.push(anat2CDot(200, 86, anat2CPAL.warn, 3.2))
  parts.push(anat2CLine(210, 92, 236, 95, anat2CPAL.warn, 1.2))
  parts.push(anat2CTxt(242, 98, 'digits 4 and 5', 10.5, anat2CPAL.warn, 'start', '700'))
  parts.push(anat2CTxt(180, 268, 'digits 4 and 5: MCP hyperextension, IP flexion', 11, anat2CPAL.ink))
  parts.push(anat2CTxt(180, 288, 'the ulnar border (shaded) wastes: hypothenar + interossei', 10.5, anat2CPAL.accent))
  parts.push(anat2CTxt(180, 308, 'Froment\u2019s sign: the thumb\u2019s IP flexes to grip the paper', 10.5, anat2CPAL.mid))
  // right hand: all fingers straight, thumb unopposed in the palm plane
  parts.push(anat2CRect(410, 120, 150, 120, anat2CPAL.paper, anat2CPAL.ink, 2, 18))
  parts.push(anat2CLine(436, 120, 436, 76, anat2CPAL.ink, 5))
  parts.push(anat2CLine(471, 120, 471, 72, anat2CPAL.ink, 5))
  parts.push(anat2CLine(506, 120, 506, 78, anat2CPAL.ink, 5))
  parts.push(anat2CLine(541, 120, 541, 82, anat2CPAL.ink, 5))
  parts.push(anat2CLine(442, 200, 448, 150, anat2CPAL.ink, 5))
  parts.push(anat2CLine(448, 150, 452, 128, anat2CPAL.ink, 5))
  parts.push(anat2CLine(410, 190, 452, 190, anat2CPAL.accent, 1.6, '5 4'))
  parts.push(anat2CTxt(432, 254, 'the wasted thenar zone', 10.5, anat2CPAL.accent, 'middle', '700'))
  parts.push(anat2CTxt(540, 268, 'the ape hand: the thumb lies in the palm plane', 11, anat2CPAL.ink))
  parts.push(anat2CTxt(540, 288, 'thenar wasting: the eminence flattens (dashed zone)', 10.5, anat2CPAL.accent))
  parts.push(anat2CTxt(540, 308, 'the palmar cutaneous branch spares thenar SKIN', 10.5, anat2CPAL.mid))
  parts.push(anat2CTxt(360, 370, 'two hands, two registers: the ulnar claw flexes; the median ape hand cannot oppose', 10.5, anat2CPAL.tealInk))
  return anat2CSvg(720, 392, aria, parts.join(''))
}

/* F4 — the hand's sensory territories, palm view */
const anat2CFig4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 700, 420, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(360, 52, 'the hand\u2019s sensory census — palmar view, right hand', 12.5, anat2CPAL.ink, 'middle', '700'))
  // median territory: thumb + index + middle + the lateral half of ring
  parts.push(anat2CRect(225, 238, 66, 36, anat2CPAL.tintA, anat2CPAL.mid, 2, 16))
  parts.push(anat2CRect(295, 180, 200, 150, anat2CPAL.paper, anat2CPAL.ink, 2, 20))
  parts.push(anat2CRect(315, 110, 38, 72, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CRect(360, 108, 38, 74, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CRect(405, 110, 19, 72, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CRect(315, 182, 83, 146, anat2CPAL.tintA, '', 0, 12, 0.55))
  // ulnar territory: the medial half of ring + little
  parts.push(anat2CRect(424, 110, 19, 72, anat2CPAL.tintB, anat2CPAL.accent, 2, 8))
  parts.push(anat2CRect(450, 112, 38, 70, anat2CPAL.tintB, anat2CPAL.accent, 2, 8))
  parts.push(anat2CRect(405, 182, 88, 146, anat2CPAL.tintB, '', 0, 12, 0.55))
  parts.push(anat2CLine(424, 106, 424, 182, anat2CPAL.ink, 2, '4 3'))
  // letter marks inside the strips
  parts.push(anat2CTxt(334, 130, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(379, 130, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(414, 130, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(433, 130, 'U', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(469, 130, 'U', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  parts.push(anat2CTxt(258, 260, 'M', 12, anat2CPAL.inkOnPaper, 'middle', '700'))
  // chips
  parts.push(anat2CPill(310, 92, 'median 3.5', anat2CPAL.tintA, anat2CPAL.mid, anat2CPAL.tealInk))
  parts.push(anat2CPill(452, 92, 'ulnar 1.5', anat2CPAL.tintB, anat2CPAL.accent, anat2CPAL.accent))
  // legend
  parts.push(anat2CRect(540, 150, 16, 16, anat2CPAL.tintA, anat2CPAL.mid, 1.6, 4))
  parts.push(anat2CTxt(566, 163, 'median — lateral 3.5', 11.5, anat2CPAL.ink, 'start'))
  parts.push(anat2CRect(540, 190, 16, 16, anat2CPAL.tintB, anat2CPAL.accent, 1.6, 4))
  parts.push(anat2CTxt(566, 203, 'ulnar — medial 1.5', 11.5, anat2CPAL.ink, 'start'))
  parts.push(anat2CRect(540, 230, 16, 16, anat2CPAL.grid, anat2CPAL.tealInk, 1.6, 4))
  parts.push(anat2CTxt(566, 243, 'radial — dorsal wedge', 11.5, anat2CPAL.ink, 'start'))
  parts.push(anat2CTxt(566, 261, '(first web space only)', 10.5, anat2CPAL.mid, 'start'))
  // the census arithmetic
  parts.push(anat2CTxt(360, 372, 'the radial wedge lives on the DORSAL surface — the first web space is its whole register', 10.5, anat2CPAL.mid))
  parts.push(anat2CTxt(360, 398, '3.5 + 1.5 = 5.0 — the two long registers price the whole palmar hand', 12.5, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(720, 440, aria, parts.join(''))
}

/* SF1 — level to posture deduction map */
const anat2CSF1 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 660, 310, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(340, 38, 'given the LEVEL (upper trunk), derive the posture: the deduction map', 12, anat2CPAL.ink, 'middle', '700'))
  const rows: Array<[string, string[], string[]]> = [
    ['upper trunk C5 + C6', ['deltoid + cuff rotators', 'lost'], ['arm adducted,', 'internally rotated']],
    ['musculocutaneous cut', ['biceps + supinator', 'lost'], ['elbow extended,', 'forearm pronated']],
    ['radial C5-C6 weakened', ['wrist extensors', 'weakened'], ['wrist flexed', '']],
  ]
  const ys = [95, 175, 255]
  for (let i = 0; i < 3; i++) {
    parts.push(anat2CRect(30, ys[i] - 26, 180, 52, anat2CPAL.tintA, anat2CPAL.conn, 2, 8))
    parts.push(anat2CTxt(120, ys[i] - 4, rows[i][0], 11, anat2CPAL.ink, 'middle', '700'))
    parts.push(anat2CTxt(120, ys[i] + 12, 'the level given', 10, anat2CPAL.mid, 'middle'))
    parts.push(anat2CArrow(214, ys[i], 246, ys[i], anat2CPAL.conn, 2))
    parts.push(anat2CRect(250, ys[i] - 26, 200, 52, anat2CPAL.tintB, anat2CPAL.accent, 2, 8))
    parts.push(anat2CTxt(350, ys[i] - 4, rows[i][1][0], 11, anat2CPAL.ink, 'middle', '600'))
    if (rows[i][1][1]) parts.push(anat2CTxt(350, ys[i] + 12, rows[i][1][1], 11, anat2CPAL.ink, 'middle', '600'))
    parts.push(anat2CArrow(454, ys[i], 486, ys[i], anat2CPAL.conn, 2))
    parts.push(anat2CRect(490, ys[i] - 26, 160, 52, anat2CPAL.paper, anat2CPAL.warn, 2, 8))
    parts.push(anat2CTxt(570, ys[i] - 4, rows[i][2][0], 11, anat2CPAL.warn, 'middle', '700'))
    if (rows[i][2][1]) parts.push(anat2CTxt(570, ys[i] + 12, rows[i][2][1], 11, anat2CPAL.warn, 'middle', '700'))
  }
  parts.push(anat2CTxt(340, 302, 'the five components assemble \u2192 the waiter\u2019s tip, read off the lost nerves', 11.5, anat2CPAL.mid, 'middle', '700'))
  return anat2CSvg(680, 320, aria, parts.join(''))
}

/* SF2 — the ulnar paradox, two panels */
const anat2CSF2 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 680, 310, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  // LOW lesion panel
  parts.push(anat2CRect(30, 60, 300, 215, anat2CPAL.paper, anat2CPAL.teal, 2, 10))
  parts.push(anat2CTxt(180, 85, 'LOW lesion — at the elbow', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CRect(55, 100, 250, 40, anat2CPAL.paper, anat2CPAL.structure, 2, 8))
  parts.push(anat2CTxt(180, 116, 'flexor digitorum profundus ALIVE', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(180, 130, '(ulnar half runs in the forearm)', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(180, 140, 180, 156, anat2CPAL.teal, 2))
  parts.push(anat2CRect(55, 158, 250, 40, anat2CPAL.paper, anat2CPAL.structure, 2, 8))
  parts.push(anat2CTxt(180, 174, 'IP flexion persists + intrinsics lost', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(180, 188, 'the long flexors pull unopposed', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(180, 198, 180, 214, anat2CPAL.teal, 2))
  parts.push(anat2CRect(55, 216, 250, 40, anat2CPAL.tintB, anat2CPAL.warn, 2, 8))
  parts.push(anat2CTxt(180, 240, 'claw: SEVERE — index 2', 11.5, anat2CPAL.warn, 'middle', '700'))
  // HIGH lesion panel
  parts.push(anat2CRect(370, 60, 300, 215, anat2CPAL.paper, anat2CPAL.conn, 2, 10))
  parts.push(anat2CTxt(520, 85, 'HIGH lesion — above the forearm', 12, anat2CPAL.accent, 'middle', '700'))
  parts.push(anat2CRect(395, 100, 250, 40, anat2CPAL.paper, anat2CPAL.warn, 2, 8))
  parts.push(anat2CTxt(520, 116, 'FDP also denervated', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(520, 130, 'the lesion is proximal to its belly', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(520, 140, 520, 156, anat2CPAL.conn, 2))
  parts.push(anat2CRect(395, 158, 250, 40, anat2CPAL.paper, anat2CPAL.warn, 2, 8))
  parts.push(anat2CTxt(520, 174, 'IP flexion drive LOST', 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CTxt(520, 188, 'nothing flexes the IP joints hard', 10, anat2CPAL.mid, 'middle'))
  parts.push(anat2CArrow(520, 198, 520, 214, anat2CPAL.conn, 2))
  parts.push(anat2CRect(395, 216, 250, 40, anat2CPAL.tintA, anat2CPAL.mid, 2, 8))
  parts.push(anat2CTxt(520, 240, 'claw: MILD — index 1', 11.5, anat2CPAL.ink, 'middle', '700'))
  parts.push(anat2CTxt(350, 300, 'the paradox priced: higher lesion \u2192 milder claw (2 \u2192 1) — FDP\u2019s lost flexion unclaws the fingers', 11.5, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(700, 320, aria, parts.join(''))
}

/* SF3 — the sensory-loss fraction map */
const anat2CSF3 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 660, 240, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(340, 42, 'the sensory-loss fraction map: five digits, two registers, one census', 12, anat2CPAL.ink, 'middle', '700'))
  // the strip: thumb, index, middle, ring (split), little
  parts.push(anat2CRect(60, 100, 110, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(170, 100, 110, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(280, 100, 110, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(390, 100, 55, 50, anat2CPAL.tintA, anat2CPAL.mid, 2, 6))
  parts.push(anat2CRect(445, 100, 55, 50, anat2CPAL.tintB, anat2CPAL.accent, 2, 6))
  parts.push(anat2CRect(500, 100, 110, 50, anat2CPAL.tintB, anat2CPAL.accent, 2, 6))
  parts.push(anat2CLine(445, 96, 445, 154, anat2CPAL.ink, 2, '4 3'))
  const seg = ['thumb', 'index', 'middle', 'ring', 'little']
  const segX = [115, 225, 335, 445, 555]
  for (let i = 0; i < 5; i++) parts.push(anat2CTxt(segX[i], 90, seg[i], 11, anat2CPAL.ink, 'middle', '600'))
  parts.push(anat2CLine(60, 175, 445, 175, anat2CPAL.mid, 2.4))
  parts.push(anat2CTxt(252, 192, '3.5 digits — median', 12, anat2CPAL.tealInk, 'middle', '700'))
  parts.push(anat2CLine(445, 175, 610, 175, anat2CPAL.accent, 2.4))
  parts.push(anat2CTxt(527, 192, '1.5 digits — ulnar', 12, anat2CPAL.accent, 'middle', '700'))
  parts.push(anat2CTxt(340, 222, '3.5 + 1.5 = 5.0 digits covered by the two long registers', 11.5, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(680, 250, aria, parts.join(''))
}

/* SF4 — wrist drop vs the normal extended wrist */
const anat2CSF4 = ({ aria }: { aria: string }): string => {
  const parts: string[] = []
  parts.push(anat2CRect(10, 10, 660, 270, anat2CPAL.paper, anat2CPAL.structure, 1.4, 10))
  parts.push(anat2CTxt(340, 42, 'wrist drop vs the normal extended wrist', 12, anat2CPAL.ink, 'middle', '700'))
  // normal: forearm up-slope, hand continuing the line
  parts.push(anat2CLine(100, 190, 190, 125, anat2CPAL.ink, 6))
  parts.push(anat2CLine(190, 125, 245, 95, anat2CPAL.ink, 6))
  parts.push(anat2CDot(190, 125, anat2CPAL.teal, 4.4))
  parts.push(anat2CTxt(172, 235, 'wrist extended — normal', 11.5, anat2CPAL.tealInk, 'middle', '600'))
  parts.push(anat2CTxt(172, 252, 'the extensors hold the line', 10.5, anat2CPAL.mid, 'middle'))
  // wrist drop: same forearm, hand falls
  parts.push(anat2CLine(390, 190, 480, 125, anat2CPAL.ink, 6))
  parts.push(anat2CLine(480, 125, 525, 185, anat2CPAL.ink, 6))
  parts.push(anat2CDot(480, 125, anat2CPAL.warn, 4.4))
  parts.push(anat2CTxt(462, 235, 'wrist drop — the hand falls into flexion', 11.5, anat2CPAL.warn, 'middle', '600'))
  parts.push(anat2CTxt(462, 252, 'gravity wins: no extensor pull', 10.5, anat2CPAL.mid, 'middle'))
  parts.push(anat2CTxt(340, 276, 'the triceps is spared: its branches leave the radial nerve BEFORE the groove', 11, anat2CPAL.ink, 'middle', '700'))
  return anat2CSvg(680, 290, aria, parts.join(''))
}


/* =====================================================================
 * anat204 · lesson 2.4 · The Vascular Register Named
 * Palette anat2DPAL (house allow-list only) + font anat2DFONT + anat2D svg
 * helpers on the proven anat1D pattern, seat 12-d prefix anat2D.
 * All svg text is plain: no $, no TeX, no minus hyphens, arrows as "→".
 * ===================================================================== */

const anat2DPAL = {
  structure: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e',
  conn: '#d97706', accent: '#ea580c', warn: '#dc2626', tintA: '#fef3c7', tintB: '#ffedd5',
  sep: '#fcd34d', grid: '#5eead4', white: '#ffffff', inkOnPaper: '#1c1917', paper: '#fffdf5',
} as const;

const anat2DFONT = 'Georgia, serif';

function anat2DSvg(w: number, h: number, aria: string, body: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}">${body}</svg>`;
}

function anat2DTxt(x: number, y: number, s: string, size = 13, fill = anat2DPAL.inkOnPaper, weight = 400, anchor = 'start'): string {
  return `<text x="${x}" y="${y}" font-family="${anat2DFONT}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${s}</text>`;
}

function anat2DLine(x1: number, y1: number, x2: number, y2: number, stroke = anat2DPAL.inkOnPaper, w = 1.6, dash = ''): string {
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`;
}

function anat2DDot(cx: number, cy: number, r: number, fill: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`;
}

function anat2DBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, rx = 10): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
}

function anat2DArrow(x: number, y: number, len: number, stroke: string): string {
  return anat2DLine(x, y, x + len, y, stroke, 2) + `<polygon points="${x + len},${y} ${x + len - 9},${y - 5} ${x + len - 9},${y + 5}" fill="${stroke}"/>`;
}

/* Step-number badge: dark digit on a light disc, the disc RING carries the
 * colour, disc radius >= 10.5 units, anchored beside its item. */
const anat2DBADGE_R = 12;

function anat2DBadge(cx: number, cy: number, digit: string, ring: string): string {
  return `<circle cx="${cx}" cy="${cy}" r="${anat2DBADGE_R}" fill="${anat2DPAL.white}" stroke="${ring}" stroke-width="2.5"/>`
    + anat2DTxt(cx, cy + 4.5, digit, 13, anat2DPAL.inkOnPaper, 700, 'middle');
}

function anat2DChip(x: number, y: number, w: number, h: number, label: string, stroke: string): string {
  return anat2DBox(x, y, w, h, anat2DPAL.white, stroke, 8) + anat2DTxt(x + w / 2, y + h / 2 + 4.5, label, 12.5, anat2DPAL.inkOnPaper, 400, 'middle');
}

/* F1: the axillary 1-2-3 ladder behind pectoralis minor */
function anat2DFig1({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The axillary artery behind pectoralis minor: 3 parts, 6 branches', 16, anat2DPAL.ink, 700, 'middle'));
  // arterial rail (drawn first, boxes pass over it)
  b.push(anat2DLine(110, 40, 110, 316, anat2DPAL.structure, 3.5));
  b.push(`<polygon points="110,322 104,312 116,312" fill="${anat2DPAL.structure}"/>`);
  b.push(anat2DTxt(110, 338, 'axillary artery', 12.5, anat2DPAL.ink, 700, 'middle'));
  // row 1: first part
  b.push(anat2DBox(88, 44, 564, 58, anat2DPAL.tintA, anat2DPAL.ink, 10));
  b.push(anat2DTxt(146, 66, 'first part · 1 branch', 13.5, anat2DPAL.inkOnPaper, 700));
  b.push(anat2DTxt(146, 86, 'above the upper border', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DChip(400, 52, 200, 40, 'supreme thoracic', anat2DPAL.teal));
  // pectoralis minor band between rows 1 and 2
  b.push(anat2DLine(88, 108, 340, 108, anat2DPAL.teal, 2, '6 5'));
  b.push(anat2DLine(88, 114, 340, 114, anat2DPAL.teal, 2, '6 5'));
  b.push(anat2DTxt(352, 115, 'pectoralis minor', 12, anat2DPAL.tealInk, 700));
  // row 2: second part
  b.push(anat2DBox(88, 122, 564, 78, anat2DPAL.tintB, anat2DPAL.ink, 10));
  b.push(anat2DTxt(146, 148, 'second part · 2 branches', 13.5, anat2DPAL.inkOnPaper, 700));
  b.push(anat2DTxt(146, 168, 'behind the muscle', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DChip(400, 130, 200, 28, 'thoracoacromial', anat2DPAL.accent));
  b.push(anat2DChip(400, 164, 200, 28, 'lateral thoracic', anat2DPAL.accent));
  // pectoralis minor lower border between rows 2 and 3
  b.push(anat2DLine(88, 206, 340, 206, anat2DPAL.teal, 2, '6 5'));
  b.push(anat2DTxt(362, 192, 'lower border', 12, anat2DPAL.tealInk, 700, 'middle'));
  // row 3: third part
  b.push(anat2DBox(88, 214, 564, 100, anat2DPAL.tintA, anat2DPAL.ink, 10));
  b.push(anat2DTxt(146, 240, 'third part · 3 branches', 13.5, anat2DPAL.inkOnPaper, 700));
  b.push(anat2DTxt(146, 260, 'below the lower border', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DTxt(146, 278, 'the surgical part', 11.5, anat2DPAL.warn, 700));
  b.push(anat2DChip(400, 220, 240, 24, 'subscapular', anat2DPAL.conn));
  b.push(anat2DChip(400, 250, 240, 24, 'anterior circumflex humeral', anat2DPAL.conn));
  b.push(anat2DChip(400, 280, 240, 24, 'posterior circumflex humeral', anat2DPAL.conn));
  // part badges on the rail
  b.push(anat2DBadge(110, 73, '1', anat2DPAL.teal));
  b.push(anat2DBadge(110, 161, '2', anat2DPAL.accent));
  b.push(anat2DBadge(110, 264, '3', anat2DPAL.conn));
  b.push(anat2DTxt(350, 344, '1 + 2 + 3 = 6 named branches', 15, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(700, 360, aria, b.join(''));
}

/* F2: the brachial course, pressure point and cubital bifurcation */
function anat2DFig2({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The brachial artery: teres major to the cubital bifurcation', 16, anat2DPAL.ink, 700, 'middle'));
  // left panel: the medial arm schematic
  b.push(anat2DLine(88, 50, 300, 50, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(88, 42, 'lower border of teres major', 11.5, anat2DPAL.ink, 400));
  // humerus shaft
  b.push(anat2DBox(200, 50, 26, 234, anat2DPAL.white, anat2DPAL.inkOnPaper, 6));
  b.push(anat2DTxt(214, 300, 'humerus', 12, anat2DPAL.inkOnPaper, 700, 'middle'));
  // artery hugging the medial side of the shaft
  b.push(anat2DLine(178, 50, 178, 288, anat2DPAL.structure, 3.5));
  b.push(`<polygon points="178,294 172,284 184,284" fill="${anat2DPAL.structure}"/>`);
  b.push(anat2DTxt(88, 92, 'brachial artery', 12.5, anat2DPAL.ink, 700));
  b.push(anat2DTxt(88, 110, 'in the anterior sleeve', 11, anat2DPAL.ink, 400));
  // pressure point: squeeze toward the bone (labels ride clear of the
  // arrow's line and head: the name above it, the qualifier below the disc)
  b.push(anat2DArrow(120, 168, 40, anat2DPAL.warn));
  b.push(`<circle cx="178" cy="168" r="13" fill="${anat2DPAL.white}" stroke="${anat2DPAL.warn}" stroke-width="3"/>`);
  b.push(anat2DDot(178, 168, 5, anat2DPAL.warn));
  b.push(anat2DTxt(88, 156, 'pressure point', 12, anat2DPAL.warn, 700));
  b.push(anat2DTxt(88, 190, 'artery vs humerus', 11, anat2DPAL.warn, 400));
  // cubital fossa line and bifurcation
  b.push(anat2DLine(88, 296, 300, 296, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(88, 312, 'cubital fossa', 11.5, anat2DPAL.ink, 400));
  b.push(anat2DLine(178, 288, 240, 330, anat2DPAL.teal, 3));
  b.push(anat2DLine(178, 288, 124, 330, anat2DPAL.tealInk, 3));
  b.push(anat2DDot(240, 330, 6, anat2DPAL.teal));
  b.push(anat2DDot(124, 330, 6, anat2DPAL.tealInk));
  b.push(anat2DTxt(248, 334, 'radial', 12.5, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(116, 334, 'ulnar', 12.5, anat2DPAL.tealInk, 700, 'end'));
  // right panel: the walk in four lines
  b.push(anat2DBox(360, 44, 300, 292, anat2DPAL.paper, anat2DPAL.ink, 12));
  b.push(anat2DTxt(510, 70, 'the medial-arm walk', 14.5, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DBadge(392, 104, '1', anat2DPAL.teal));
  b.push(anat2DTxt(412, 108, 'begins at teres major’s lower border', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(392, 144, '2', anat2DPAL.accent));
  b.push(anat2DTxt(412, 148, 'runs the medial arm, hugging the shaft', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(392, 184, '3', anat2DPAL.conn));
  b.push(anat2DTxt(412, 188, 'compressible where it hugs the bone', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(392, 224, '4', anat2DPAL.warn));
  b.push(anat2DTxt(412, 228, 'ends in the cubital fossa', 12, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DLine(470, 250, 470, 268, anat2DPAL.structure, 3));
  b.push(anat2DLine(470, 268, 530, 300, anat2DPAL.teal, 3));
  b.push(anat2DLine(470, 268, 410, 300, anat2DPAL.tealInk, 3));
  b.push(anat2DDot(530, 300, 6, anat2DPAL.teal));
  b.push(anat2DDot(410, 300, 6, anat2DPAL.tealInk));
  b.push(anat2DTxt(538, 304, 'radial', 12.5, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(402, 304, 'ulnar', 12.5, anat2DPAL.tealInk, 700, 'end'));
  b.push(anat2DTxt(510, 330, '2 terminals, no more', 12.5, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(350, 350, 'one pipe, one hug-point, two terminals', 13.5, anat2DPAL.tealInk, 700, 'middle'));
  return anat2DSvg(700, 364, aria, b.join(''));
}

/* F3: the superficial venous map */
function anat2DFig3({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The superficial venous map: two majors, one crossing', 16, anat2DPAL.ink, 700, 'middle'));
  // limb outline
  b.push(anat2DBox(240, 70, 180, 250, anat2DPAL.paper, anat2DPAL.ink, 60));
  // dorsal arch (hand, bottom)
  b.push(anat2DLine(292, 306, 380, 306, anat2DPAL.teal, 3));
  b.push(anat2DTxt(336, 334, 'dorsal venous arch', 12, anat2DPAL.tealInk, 700, 'middle'));
  // cephalic: lateral edge, up to the axillary vein
  b.push(anat2DLine(380, 306, 404, 200, anat2DPAL.teal, 3));
  b.push(anat2DLine(404, 200, 404, 92, anat2DPAL.teal, 3));
  b.push(anat2DLine(404, 92, 344, 74, anat2DPAL.teal, 3));
  b.push(anat2DTxt(426, 150, 'cephalic', 13, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(426, 168, 'lateral · to the', 11, anat2DPAL.ink, 400));
  b.push(anat2DTxt(426, 184, 'deltopectoral', 11, anat2DPAL.ink, 400));
  b.push(anat2DTxt(426, 200, 'groove', 11, anat2DPAL.ink, 400));
  // basilic: medial edge, dives to the deep join
  b.push(anat2DLine(292, 306, 256, 200, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(256, 200, 256, 140, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(256, 140, 306, 86, anat2DPAL.tealInk, 3));
  b.push(anat2DTxt(238, 150, 'basilic', 13, anat2DPAL.tealInk, 700, 'end'));
  b.push(anat2DTxt(238, 168, 'medial · dives to', 11, anat2DPAL.ink, 400, 'end'));
  b.push(anat2DTxt(238, 184, 'the deep join', 11, anat2DPAL.ink, 400, 'end'));
  // axillary vein box at the top
  b.push(anat2DBox(268, 44, 170, 32, anat2DPAL.tintB, anat2DPAL.tealInk, 8));
  b.push(anat2DTxt(353, 65, 'axillary vein', 13, anat2DPAL.tealInk, 700, 'middle'));
  // median cubital crossing at the elbow
  b.push(anat2DLine(256, 236, 404, 236, anat2DPAL.conn, 3.5));
  b.push(anat2DDot(330, 236, 8, anat2DPAL.conn));
  b.push(anat2DTxt(330, 260, 'median cubital', 12.5, anat2DPAL.conn, 700, 'middle'));
  b.push(anat2DTxt(330, 276, 'tethered by fascia', 11, anat2DPAL.conn, 400, 'middle'));
  // right panel: the census
  b.push(anat2DBox(520, 70, 150, 230, anat2DPAL.tintA, anat2DPAL.ink, 12));
  b.push(anat2DTxt(595, 96, 'the venous census', 13, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DBadge(548, 130, '2', anat2DPAL.teal));
  b.push(anat2DTxt(568, 134, 'superficial majors', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 170, '1', anat2DPAL.conn));
  b.push(anat2DTxt(568, 174, 'tethered crossing', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 210, '2', anat2DPAL.tealInk));
  b.push(anat2DTxt(568, 214, 'arch destinations', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(595, 256, 'the venipuncture', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(595, 274, 'register lives here', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(350, 362, 'the arch feeds both majors; the crossing links them', 13.5, anat2DPAL.tealInk, 700, 'middle'));
  return anat2DSvg(700, 380, aria, b.join(''));
}

/* F4: the BP register drawn as anatomy */
function anat2DFig4({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(350, 26, 'The BP register drawn as anatomy: cuff and listening point', 16, anat2DPAL.ink, 700, 'middle'));
  // arm (horizontal), medial side to the right
  b.push(anat2DBox(60, 120, 420, 110, anat2DPAL.paper, anat2DPAL.ink, 40));
  b.push(anat2DTxt(92, 250, 'lateral end', 11.5, anat2DPAL.ink, 400, 'end'));
  b.push(anat2DTxt(468, 262, 'medial end', 11.5, anat2DPAL.ink, 400, 'end'));
  // cuff
  b.push(anat2DBox(96, 92, 160, 166, anat2DPAL.tintB, anat2DPAL.accent, 14));
  b.push(anat2DTxt(176, 76, 'cuff squeezes the arm', 12.5, anat2DPAL.accent, 700, 'middle'));
  // brachial artery inside the arm
  b.push(anat2DLine(256, 175, 448, 175, anat2DPAL.structure, 4));
  b.push(anat2DTxt(300, 196, 'brachial artery', 12.5, anat2DPAL.ink, 700));
  // biceps tendon and listening point
  b.push(anat2DLine(414, 128, 414, 175, anat2DPAL.conn, 3.5));
  b.push(anat2DTxt(414, 112, 'biceps tendon', 11.5, anat2DPAL.conn, 700, 'middle'));
  b.push(`<circle cx="448" cy="175" r="16" fill="${anat2DPAL.white}" stroke="${anat2DPAL.teal}" stroke-width="3.5"/>`);
  b.push(anat2DDot(448, 175, 6, anat2DPAL.teal));
  b.push(anat2DTxt(436, 222, 'listening point', 12.5, anat2DPAL.tealInk, 700, 'middle'));
  b.push(anat2DTxt(436, 246, 'medial to the tendon', 11, anat2DPAL.tealInk, 400, 'middle'));
  // right panel: three anchors
  b.push(anat2DBox(520, 60, 150, 250, anat2DPAL.tintA, anat2DPAL.ink, 12));
  b.push(anat2DTxt(595, 86, 'three anchors', 13, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DBadge(548, 122, '1', anat2DPAL.accent));
  b.push(anat2DTxt(568, 126, 'cuff on the arm', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 162, '2', anat2DPAL.conn));
  b.push(anat2DTxt(568, 166, 'medial to the', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(568, 182, 'biceps tendon', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DBadge(548, 218, '3', anat2DPAL.teal));
  b.push(anat2DTxt(568, 222, 'over the brachial', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(568, 238, 'in the fossa', 11.5, anat2DPAL.inkOnPaper, 400));
  b.push(anat2DTxt(595, 286, 'one reading,', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(595, 302, 'one anatomy', 12, anat2DPAL.accent, 700, 'middle'));
  b.push(anat2DTxt(350, 350, 'the cuff is a circumferential thumb; the ear replaces the finger', 13.5, anat2DPAL.tealInk, 700, 'middle'));
  return anat2DSvg(700, 366, aria, b.join(''));
}

/* F5: both pipe families on one rail */
function anat2DFig5({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DTxt(360, 26, 'One rail, two families: arteries above, veins below', 16, anat2DPAL.ink, 700, 'middle'));
  // border markers (shared addresses)
  b.push(anat2DLine(250, 56, 250, 236, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(250, 50, 'rib 1', 12, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DLine(430, 56, 430, 236, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(430, 50, 'teres major', 12, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DLine(600, 56, 600, 236, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(600, 50, 'cubital fossa', 12, anat2DPAL.ink, 700, 'middle'));
  // arterial rail (top)
  b.push(anat2DLine(40, 92, 672, 92, anat2DPAL.structure, 3.5));
  const aStops: [number, string, string][] = [
    [80, 'subclavian', 'from the root of the neck'],
    [340, 'axillary', '6 branches in the 1-2-3 ladder'],
    [520, 'brachial', 'the pressure-point pipe'],
    [668, 'radial + ulnar', '2 terminals'],
  ];
  for (const [x, name, note] of aStops) {
    b.push(anat2DDot(x, 92, 7, anat2DPAL.structure));
    b.push(anat2DTxt(x, 76, name, 12.5, anat2DPAL.ink, 700, 'middle'));
    b.push(anat2DTxt(x, 112, note, 10.5, anat2DPAL.ink, 400, 'middle'));
  }
  // venous rail (bottom): arch to two majors to axillary to subclavian
  b.push(anat2DLine(40, 196, 168, 196, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(168, 196, 168, 180, anat2DPAL.teal, 3));
  b.push(anat2DLine(168, 180, 430, 180, anat2DPAL.teal, 3));
  b.push(anat2DLine(168, 196, 168, 212, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(168, 212, 430, 212, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(340, 180, 340, 212, anat2DPAL.conn, 3));
  b.push(anat2DLine(430, 180, 430, 212, anat2DPAL.inkOnPaper, 1.2, '2 3'));
  b.push(anat2DLine(430, 196, 672, 196, anat2DPAL.tealInk, 3.5));
  const vStops: [number, number, number, string, string][] = [
    [80, 196, 80, 'dorsal arch', 'the hand’s return'],
    [300, 180, 200, 'cephalic', 'lateral major'],
    [300, 212, 200, 'basilic', 'medial major'],
    [540, 196, 540, 'axillary vein', 'the families merged'],
    [664, 196, 664, 'subclavian vein', 'through rib 1'],
  ];
  // [x, y, dotX, name, note] — the two majors' stop DOTS ride at dotX so
  // the between-rails label stack at x=300 never touches a disc
  for (const [x, y, dx, name, note] of vStops) {
    b.push(anat2DDot(dx, y, 6, anat2DPAL.tealInk));
    b.push(anat2DTxt(x, y - 16, name, 12.5, anat2DPAL.tealInk, 700, 'middle'));
    b.push(anat2DTxt(x, y + 30, note, 10.5, anat2DPAL.ink, 400, 'middle'));
  }
  b.push(anat2DTxt(340, 226, 'median cubital crossing', 11, anat2DPAL.conn, 700, 'middle'));
  b.push(anat2DTxt(360, 262, 'arteries hug bones · veins cross fossae · the same borders price both', 13.5, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(720, 268, aria, b.join(''));
}

/* SF1: the 1-2-3 branch-count arithmetic */
function anat2DSF1({ aria }: { aria: string }): string {
  const b: string[] = [];
  const cells: [number, string, string, string][] = [
    [40, '1', 'first part', 'supreme thoracic'],
    [190, '2', 'second part', 'thoracoacromial · lateral thoracic'],
    [370, '3', 'third part', 'subscapular · both circumflex humerals'],
  ];
  for (const [x, n, part, list] of cells) {
    b.push(anat2DBox(x, 20, 140, 76, anat2DPAL.tintA, anat2DPAL.ink, 10));
    b.push(anat2DBadge(x + 24, 44, n, anat2DPAL.accent));
    b.push(anat2DTxt(x + 44, 48, part, 12.5, anat2DPAL.inkOnPaper, 700));
    b.push(anat2DTxt(x + 14, 72, list, 10, anat2DPAL.ink, 400));
  }
  b.push(anat2DTxt(280, 122, '1 + 2 + 3 = 6 named branches', 14, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(520, 140, aria, b.join(''));
}

/* SF2: the pressure-point deduction */
function anat2DSF2({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DBox(330, 30, 26, 84, anat2DPAL.white, anat2DPAL.inkOnPaper, 6));
  b.push(anat2DTxt(343, 132, 'humerus', 11.5, anat2DPAL.inkOnPaper, 700, 'middle'));
  b.push(anat2DLine(300, 30, 300, 114, anat2DPAL.structure, 4));
  b.push(anat2DTxt(252, 84, 'brachial', 11.5, anat2DPAL.ink, 700, 'end'));
  b.push(anat2DArrow(224, 72, 56, anat2DPAL.warn));
  b.push(anat2DTxt(222, 52, 'thumb', 11.5, anat2DPAL.warn, 700, 'end'));
  const steps: [string, string][] = [
    ['1', 'the artery hugs the bone'],
    ['2', 'the bone is rigid'],
    ['3', 'the squeeze flattens the pipe'],
  ];
  let yy = 40;
  for (const [n, t] of steps) {
    b.push(anat2DBadge(60, yy, n, anat2DPAL.warn));
    b.push(anat2DTxt(80, yy + 4.5, t, 12, anat2DPAL.inkOnPaper, 400));
    yy += 34;
  }
  b.push(anat2DTxt(220, 152, 'hug + rigid wall = compressible', 12.5, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(460, 168, aria, b.join(''));
}

/* SF3: the venipuncture site map */
function anat2DSF3({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DLine(90, 24, 90, 120, anat2DPAL.tealInk, 3));
  b.push(anat2DLine(370, 24, 370, 120, anat2DPAL.teal, 3));
  b.push(anat2DTxt(78, 138, 'basilic', 12, anat2DPAL.tealInk, 700, 'end'));
  b.push(anat2DTxt(90, 16, 'medial major', 10.5, anat2DPAL.ink, 400, 'end'));
  b.push(anat2DTxt(382, 138, 'cephalic', 12, anat2DPAL.tealInk, 700));
  b.push(anat2DTxt(370, 16, 'lateral major', 10.5, anat2DPAL.ink, 400));
  b.push(anat2DLine(90, 72, 370, 72, anat2DPAL.conn, 4));
  b.push(anat2DDot(230, 72, 9, anat2DPAL.conn));
  b.push(anat2DTxt(230, 56, 'median cubital', 12.5, anat2DPAL.conn, 700, 'middle'));
  b.push(anat2DTxt(230, 96, 'tethered by fascia', 11, anat2DPAL.conn, 400, 'middle'));
  b.push(anat2DTxt(230, 130, 'the needle aims at the anchored crossing', 11.5, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(460, 152, aria, b.join(''));
}

/* SF4: the venous handover at rib 1 */
function anat2DSF4({ aria }: { aria: string }): string {
  const b: string[] = [];
  b.push(anat2DLine(40, 60, 200, 60, anat2DPAL.tealInk, 4));
  b.push(anat2DLine(230, 60, 420, 60, anat2DPAL.teal, 4));
  b.push(anat2DLine(215, 24, 215, 100, anat2DPAL.ink, 1.6, '4 4'));
  b.push(anat2DTxt(215, 16, 'rib 1', 12, anat2DPAL.ink, 700, 'middle'));
  b.push(anat2DTxt(120, 44, 'axillary vein', 12.5, anat2DPAL.tealInk, 700, 'middle'));
  b.push(anat2DTxt(330, 44, 'subclavian vein', 12.5, anat2DPAL.tealInk, 700, 'middle'));
  b.push(anat2DTxt(230, 122, 'the venous mirror of the arterial handover at the same border', 12, anat2DPAL.accent, 700, 'middle'));
  return anat2DSvg(460, 138, aria, b.join(''));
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

export const lessonAnat202: Lesson = {
  id: 'anat-the-compartment-and-territory-honesty',
  number: '2.2',
  title: 'The Compartment-and-Territory Honesty',
  concepts: [
    'compartment', 'musculocutaneous nerve', 'median nerve', 'ulnar nerve',
    'carpal tunnel', 'cubital fossa',
  ],
  objectives: [
    'State the compartment principle and name the two muscle families that every level of the limb wraps in fascia',
    'Count the arm’s sleeves: 3 anterior muscles under the musculocutaneous nerve against 1 three-headed posterior muscle under the radial',
    'Build the forearm’s 4+1+3 ladder and deduce the 1.5-muscle ulnar concession from the median territory of 6.5',
    'Audit the carpal tunnel’s 10-structure census and the cubital fossa’s TAN order without looking',
    'Map any muscle to its compartment, nerve and artery before predicting what a deficit must look like',
  ],
  prerequisites: ['anat-the-plexus-walked-once'],
  blocks: [
    { kind: 'heading', text: 'From the plexus to the territory' },
    { kind: 'para', text: 'Lesson 2.1 walked the brachial plexus once: five roots funnelled into three trunks, split into six divisions behind the clavicle, regrouped into three cords named around the axillary artery’s second part, and paid out five terminal branches — musculocutaneous, axillary, radial, median, ulnar, in MARMU order. But a walk is not a map. The plexus tells you where the wires run; it does not yet tell you what the wires own. This lesson supplies the ownership. At every level of the limb the muscles divide into exactly 2 families — an anterior flexor family and a posterior extensor family — each wrapped in its own fascial sleeve and each served by one main nerve. The honesty promised by the title is that a nerve’s territory is not a matter of chance wandering: it is the compartment, read off the sleeve. Name the sleeve, name the nerve; name the nerve, predict the deficit. That chain — compartment, nerve, deficit — is the chapter’s spine, and this lesson builds its first two links.' },
    { kind: 'callout', tone: 'definition', title: 'Rule 1 — the compartment is the nerve’s territory', text: 'Every level of the upper limb organises its muscles into exactly 2 families: an anterior flexor family and a posterior extensor family. Each family sits in its own fascial sleeve and takes one main motor nerve. Name the sleeve and you have named the nerve. The exceptions are few, and the lesson prices each where it occurs — the largest is the forearm’s 1.5-muscle concession to the ulnar nerve.' },
    { kind: 'para', text: 'Begin with the wrapping itself, because the wrapping is what makes the rule mechanical. The limb’s deep fascia does not merely cover muscle — it plunges inward as intermuscular septa that anchor fascia to bone, closing one sleeve in front of the septum and another behind it. Inside a sleeve, a muscle family can work as a unit: the flexors of the elbow contract against a shared wall, the extensors return the limb against the opposite wall. And because each sleeve is a closed corridor, its nerve and artery can be laid down once and run the whole length — the musculocutaneous nerve never needs to guess where the flexors are, because the flexors are exactly what its sleeve contains. Anatomy did not wire the limb by strolling randomly; it drew the territories first, as sleeves, and then laid one main wire into each.' },
    { kind: 'para', text: 'The sorting was already visible in 2.1’s walk, and it is worth naming now because it is the compartment rule in embryo. Behind the clavicle, each trunk split into 6 divisions — an anterior and a posterior set — and the two sets went to different futures: the anterior divisions served the flexor compartments, the posterior divisions the extensor ones. The cords then gathered those sorted fibres into the five terminals, and the terminals inherited the sorting: musculocutaneous out of the anterior gather, radial out of the posterior one, median and ulnar carrying the anterior line down the forearm. So the sleeve law is not a new fact bolted onto the plexus — it is the plexus’ own division plan, finally given its muscles. A student who understood the walk owns the map; this lesson merely writes the muscle names onto the wires the walk already traced.' },
    { kind: 'para', text: 'Why should a clinician care about sleeves before muscles? Because the exam question is almost never "what does this muscle do" in isolation — it is "which nerve, which compartment, which deficit", and that question is answered by the sleeve, not by the muscle’s celebrity. The biceps brachii is famous, but it is famous inside a sleeve of three; the brachialis is anonymous, but it does most of the elbow’s flexion and lives in the same sleeve, under the same nerve. Learn the sleeve first and the census inside it second, and every later question in this chapter — the postures of 2.3, the pulses of 2.4 — reads itself off the map. The arm is the cleanest place to see the principle, so start there.' },

    { kind: 'heading', text: 'The arm’s two sleeves: three against one-with-three-heads' },
    { kind: 'para', text: 'The arm, the brachium, holds exactly 4 muscles, and the cross-section shows them as two sleeves divided by septa. The anterior sleeve carries the flexor family: **coracobrachialis**, **biceps brachii** and **brachialis** — 3 muscles, all served by the **musculocutaneous nerve**, which enters the sleeve by piercing coracobrachialis itself and then runs between biceps and brachialis to the elbow. The posterior sleeve carries the extensor family: **triceps brachii** alone — 1 muscle with 3 heads (long, lateral, medial) — served by the **radial nerve**, which shares the sleeve with the **profunda brachii artery** in the spiral groove of the humerus. Count it aloud: 3 against 1-with-3-heads, musculocutaneous against radial. The brachial artery runs between the sleeves on the medial side, which is why lesson 2.4 will find it compressible against the humerus — the artery hugs the bone at the septum’s neighbourhood.' },
    { kind: 'figure', caption: 'Figure 1 · The arm’s cross-section: the anterior sleeve (3 muscles, musculocutaneous nerve) and the posterior sleeve (1 three-headed muscle, radial nerve with the profunda brachii artery), with the brachial artery between.', svg: anat2BFig1({ aria: 'Cross-section of the arm as two sleeves: the anterior flexor sleeve lists coracobrachialis, biceps brachii and brachialis under the musculocutaneous nerve; the posterior extensor sleeve lists the three-headed triceps brachii under the radial nerve with the profunda brachii artery; the brachial artery runs between the sleeves.' }) },
    { kind: 'para', text: 'Read the three anterior muscles as one team with three jobs. The brachialis is the workhorse: it springs from the humeral shaft in front, is the purest flexor of the elbow, and asks the musculocutaneous nerve for nothing but work. The biceps brachii is the specialist: two heads, a long tendon through the shoulder joint and a short from the coracoid process, it flexes the elbow and — its real trick — supinates the forearm, the motion of turning a screwdriver. The coracobrachialis is the landmark: it springs from the coracoid process, and the musculocutaneous nerve pierces it near its middle, a piercing that examiners love because it converts a muscle into a road sign. Three muscles, one sleeve, one wire — and the wire announces itself by spearing the third muscle on the list.' },
    { kind: 'para', text: 'The posterior sleeve is a study in economy: one muscle does the sleeve’s whole work, and it hires three heads to do it. The long head springs from the scapula, the lateral and medial heads from the humerus, and all three pour into one tendon to the olecranon — the elbow’s extension. The radial nerve enters the sleeve high, rides the spiral groove between the heads with the profunda brachii artery, and exits the groove to run the posterior forearm as well. Note the geography, because 2.3 will price it: a nerve that tunnels in a groove can be crushed there, and the groove-level lesion is the wrist drop. For now, hold the territory: posterior arm, triceps, radial. The sleeve said so before any individual branch did.' },
    { kind: 'callout', tone: 'exam', title: 'The exam register: which nerve, which compartment, which deficit', text: 'NEET PG, FMGE and USMLE Step 1 all frame the upper limb as a nerve-to-compartment matching exercise, and the arm is its cleanest item: the flexors of the arm ride the musculocutaneous nerve, the extensor of the arm rides the radial nerve, the axillary nerve belongs to the shoulder register (deltoid, teres minor), and the median and ulnar nerves give the arm nothing motor and descend to the forearm. Match by sleeve first; only then argue about individual branches. It is honest framing, not a shortcut — the sleeve rule reproduces every branch list of the arm correctly.' },
    { kind: 'terms', items: [
      { term: 'compartment', def: 'The fascial sleeve that wraps one muscle family — anterior flexor or posterior extensor — at one level of the limb; the unit on which the nerve map is drawn.' },
      { term: 'intermuscular septum', def: 'The sheet of deep fascia anchoring sleeve to bone, walling the anterior family off from the posterior and closing each sleeve’s corridor.' },
      { term: 'musculocutaneous nerve', def: 'The arm’s anterior-sleeve nerve: pierces coracobrachialis, supplies biceps and brachialis, then continues past the elbow as the lateral cutaneous nerve of the forearm.' },
      { term: 'profunda brachii', def: 'The radial nerve’s arterial companion in the posterior arm; the pair rides the spiral groove of the humerus together.' },
      { term: 'posterior interosseous nerve', def: 'The radial nerve’s deep branch that descends to run the forearm’s extensor family — the posterior forearm sleeve’s own runner.' },
    ] },

    { kind: 'heading', text: 'The forearm’s 4+1+3 ladder' },
    { kind: 'para', text: 'The forearm doubles the arm’s census and splits it into layers, and the layers are the ladder. The anterior (flexor) sleeve holds exactly 8 muscles arranged 4 + 1 + 3. The **superficial layer — 4**: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris, all springing by a shared origin from the medial epicondyle’s common flexor tendon and named for where their tendons reach. The **intermediate layer — 1**: flexor digitorum superficialis, the gateway muscle, whose upper edge hides the ladder’s deep storey and whose four tendons dive into the carpal tunnel for the fingers. The **deep layer — 3**: flexor digitorum profundus, flexor pollicis longus and pronator quadratus, tucked against the radius, ulna and interosseous membrane. Count it aloud once more: 4 + 1 + 3 = 8 — the most-cited census in the forearm.' },
    { kind: 'figure', caption: 'Figure 2 · The anterior forearm’s 4+1+3 ladder, with the ulnar nerve’s 1.5 concession shaded: flexor carpi ulnaris whole and the medial half of flexor digitorum profundus, leaving the median nerve 8 − 1.5 = 6.5 muscles.', svg: anat2BFig2({ aria: 'The anterior forearm as three labelled layers: superficial four chips pronator teres, flexor carpi radialis, palmaris longus and flexor carpi ulnaris; the intermediate chip flexor digitorum superficialis; the deep three chips flexor digitorum profundus, flexor pollicis longus and pronator quadratus, with the ulnar concession shaded and the arithmetic median 8 minus 1.5 equals 6.5.' }) },
    { kind: 'para', text: 'The ladder is not decorative — it explains why the forearm behaves as it does. The superficial 4 are the wrist’s flexors and the forearm’s pronators, crossing elbow or wrist or both; the intermediate 1 splits into four independent finger flexors; the deep 3 grip the finger-tips, the thumb and the rotation of the distal radius. And the ladder explains the nerve supply with unusual honesty. The median nerve enters the forearm between the heads of pronator teres and then runs the whole ladder, top to bottom — except for a single, examinable concession at the sleeve’s medial edge. That concession is the next heading, because it is the single most-examined fraction of the upper limb: 1.5.' },
    { kind: 'callout', tone: 'warn', title: 'The half-honesty trap', text: 'Two miscounts spoil the ladder. First, giving flexor carpi ulnaris to the median nerve: the ulnaris in its name is the giveaway — it belongs, whole, to the ulnar nerve. Second, conceding the whole of flexor digitorum profundus to the ulnar nerve: the muscle has two owners, and the ulnar buys only the medial half (the part that flexes the ring and little fingers’ tips). The honest ledger: ulnar owns 1 + 0.5 = 1.5; median owns the remaining 6.5 of the 8. Any answer that moves the fraction whole in either direction is wrong.' },
    { kind: 'heading', text: 'The 1.5 exception: the ulnar nerve’s concession' },
    { kind: 'para', text: 'Now price the exception exactly. The median nerve supplies ALL of the anterior forearm EXCEPT 1.5 muscles: **flexor carpi ulnaris** (1 muscle, whole) and the **medial half of flexor digitorum profundus** (0.5) — the two structures the **ulnar nerve** owns as it slides down the sleeve’s medial border. The median’s remaining territory is 8 − 1.5 = 6.5 muscles: the other 3 superficial, the superficialis, and the deep trio’s remainder, which the median’s deep branch — the **anterior interosseous nerve** — carries as flexor pollicis longus, pronator quadratus and the profundus’ lateral half, the side that flexes the index and middle fingers’ tips. One muscle belly, the profundus, is therefore shared by two nerves down its middle — the limb’s only such partnership. And the exception’s existence is honestly plain: the ulnar nerve runs the sleeve’s medial border, and the two structures it owns sit precisely at that border — the ulnaris named for its bone, the profundus’ medial half bound for the ulnar two fingers. The nerve that travels the border keeps the border, and the exam exploits the plainness by asking for the pair, with the half stated as a half.' },
    {
      kind: 'derivation',
      title: 'The 1.5 ledger, derived',
      statement:
        'Derive the fraction from the muscle’s two owners instead of memorizing it: the census of 8 anterior-forearm muscles splits by nerve territory.',
      steps: [
        { label: 'Count the sleeve', explanation: 'The anterior forearm holds exactly 8 muscles: 4 superficial + 1 intermediate + 3 deep.' },
        { label: 'Split by owner', explanation: 'The median nerve runs every one of them except the two structures named ulnar: flexor carpi ulnaris (1 whole muscle) and the medial half of flexor digitorum profundus (0.5 of a two-owner muscle).' },
        { label: 'Add the concession', explanation: 'The ulnar ledger is therefore 1 + 0.5 = 1.5 muscles — the fraction the whole upper limb is examined on.' },
        { label: 'Take the remainder', explanation: 'The median keeps 8 − 1.5 = 6.5 muscles, and the two halves of the sleeve sum back to 8, closing the ledger.' },
      ],
      result: 'Ulnar 1 + 0.5 = 1.5; median 8 − 1.5 = 6.5; the sleeve’s two ledgers always sum to 8.',
    },
    {
      kind: 'formula',
      name: 'The 1.5 exception (territory arithmetic)',
      latex: '1 + 0.5 = 1.5 \\quad\\text{ulnar},\\qquad 8 - 1.5 = 6.5 \\quad\\text{median}',
      note: 'The sleeve census 8 = 6.5 + 1.5 closes both ledgers; any answer that moves the fraction whole in either direction is wrong.',
    },
    { kind: 'para', text: 'The posterior sleeve of the forearm needs one sentence and then one more: it is the radial territory, plain and whole. Every extensor family member — the wrist’s extensors, the finger extensors, the thumb’s long extensors, the supinator and its neighbours — is read off the radial nerve, whose deep branch, the posterior interosseous nerve, descends through and around the supinator to run the sleeve. The honesty here is symmetric with the arm’s: anterior forearm median (less 1.5), posterior forearm radial. The compartment table, held as a single line, prices the forearm without a single branch-by-branch detour — and it is the same line the wrist-drop register of 2.3 will invoke.' },

    { kind: 'heading', text: 'The wrist’s checkpoint: the tunnel’s census of ten' },
    { kind: 'para', text: 'At the wrist the anterior sleeve’s work funnels through a checkpoint, and the checkpoint has a census. The **carpal tunnel** is the passage between the carpal bones’ arch below — the floor — and the **flexor retinaculum** above — the roof. Into that closed passage run exactly 10 structures: 9 tendons and 1 nerve. Count the tendons by their owners: 4 tendons of flexor digitorum superficialis (one per finger), 4 tendons of flexor digitorum profundus (one per finger), and 1 tendon of flexor pollicis longus (for the thumb) — 4 + 4 + 1 = 9. The tenth structure is the **median nerve**, the only nerve in the tunnel, running where the flexors run because its territory (the thenar block and the lateral fingers’ sense) demands passage into the palm. Nine pipes and one wire, under one roof.' },
    { kind: 'figure', caption: 'Figure 3 · The carpal tunnel at the wrist: floor the carpal bones’ arch, roof the flexor retinaculum, and the 10-structure census inside — 4 superficialis tendons + 4 profundus tendons + 1 long flexor of the thumb = 9 tendons, plus the median nerve.', svg: anat2BFig3({ aria: 'The carpal tunnel: a roof bar labelled flexor retinaculum above, an arch of five carpal bones below, and inside the passage nine tendon circles grouped as four superficialis, four profundus and one flexor pollicis longus with the median nerve disc, census pills reading four FDS, four FDP, one FPL and one median nerve.' }) },
    { kind: 'para', text: 'The census is not arithmetic for its own sake — it is the anatomy that makes 2.3’s carpal-tunnel register inevitable. Of the 10 structures under the roof, 9 are tendons: structures that can be squeezed and merely grumble. The tenth is a nerve: a structure that, squeezed, reports — tingling in the lateral three and a half digits, thenar weakness, the postures the next lesson prices. A roof that holds ten structures in a closed passage is a compression waiting for a cause; the tunnel’s honesty is that it was built to move tendons and accidentally carries the nerve that serves the hand’s precision block. When 2.3 asks why a median nerve lesion at the wrist spares the forearm’s flexors, the answer is this checkpoint: the nerve’s muscular work is finished above the roof, and only its terminal fibres pass under it.' },
    { kind: 'para', text: 'The wrist’s checkpoint also marks where the other two forearm nerves leave the standard corridors, and both departures are examinable geography. The radial nerve, having exited the spiral groove and run the posterior sleeve, is already at work in the extensor family by the time the wrist is reached. The ulnar nerve, meanwhile, made its own checkpoint at the elbow: it passes behind the medial epicondyle, the shallow groove where a knock produces the electric tingling into the little finger that everyone calls the funny bone. That register is not slang to be ashamed of — it is the nerve’s course announcing itself in everyday life, and 2.3 prices the groove-level lesion as the cubital-tunnel story. Territory, again, before deficit: the nerve behind the epicondyle owns the 1.5 muscles and the hand’s medial estate, and the funny bone is merely the map’s most public landmark.' },

    { kind: 'heading', text: 'The cubital fossa: TAN, read lateral to medial' },
    { kind: 'para', text: 'At the elbow, the anterior sleeves of arm and forearm meet in a triangular window — the **cubital fossa** — and the exam’s favourite boundary-and-contents question lives here. The boundaries first, always in the same order: the **lateral boundary** is brachioradialis, the **medial boundary** is pronator teres, and the **floor** is brachialis above and supinator below. The roof is the deep fascia of the region. Into the triangle, read from lateral to medial, run the three contents that give the mnemonic its name: the **biceps tendon** (T), the **brachial artery** (A), the **median nerve** (N) — TAN. Three letters, one order, and the order is the answer: lateral to medial, tendon then artery then nerve.' },
    { kind: 'figure', caption: 'Figure 4 · The cubital fossa triangle: brachioradialis as the lateral boundary, pronator teres as the medial, brachialis and supinator as the floor, and the contents TAN read lateral to medial — biceps tendon, brachial artery, median nerve.', svg: anat2BFig4({ aria: 'A triangle for the cubital fossa with the base labelled as the line between the two epicondyles, the left side labelled brachioradialis lateral boundary, the right side labelled pronator teres medial boundary, three lettered discs T A N inside for biceps tendon, brachial artery and median nerve, and the floor note brachialis above supinator below.' }) },
    { kind: 'para', text: 'Two courtesies make the fossa clinically honest. First, the bicipital aponeurosis — the biceps tendon’s thin medial expansion — spreads across the fossa and shelters the median nerve and brachial artery from the superficial veins above; it is why venipuncture over the median cubital vein rarely disturbs the deep contents. Second, the brachial artery ends here: it bifurcates into the radial and ulnar arteries in the fossa itself, which is why the artery you palpate for the blood-pressure register sits just medial to the biceps tendon — lesson 2.4 walks that pipe. And the median nerve’s position, medial-most, is the sleeve law again: the nerve heading for the anterior forearm’s ladder runs medial to the artery, beside the border where pronator teres waits to receive it between its heads.' },
    { kind: 'table', caption: 'The cubital fossa at a glance — boundaries, floor, contents in exam order', head: ['Question', 'Answer', 'The honesty behind it'], rows: [
      ['lateral boundary', 'brachioradialis', 'the mobile wad’s flat belly forms the fossa’s lateral wall'],
      ['medial boundary', 'pronator teres', 'the superficial flexor that receives the median nerve between its heads'],
      ['floor', 'brachialis, then supinator', 'arm flexor above, forearm supinator below — the sleeve handover in one floor'],
      ['contents, lateral to medial', 'biceps tendon, brachial artery, median nerve', 'TAN — tendon, artery, nerve in that order, never reversed'],
      ['clinical rider', 'median cubital vein crosses the roof', 'the venipuncture register of 2.4, shielded by the bicipital aponeurosis'],
    ] },

    { kind: 'heading', text: 'The hand’s last census: 18 intrinsics' },
    { kind: 'para', text: 'Past the tunnel, the census finishes in the hand, where the muscles stop moving other people’s joints and work their own. The intrinsic muscles of the hand number exactly 18, grouped 3 + 3 + 4 + 8. The **thenar — 3**: abductor pollicis brevis, flexor pollicis brevis, opponens pollicis — the thumb’s precision block, and the median nerve’s distal motor prize. The **hypothenar — 3**: abductor digiti minimi, flexor digiti minimi brevis, opponens digiti minimi — the little finger’s mirror block, ulnar throughout. The **lumbricals — 4**, numbered 1 to 4 from the radial side, the worm-shaped flexors of the knuckles and straighteners of the fingers. And the **interossei — 8**: 4 dorsal to spread the fingers, 4 palmar to squeeze them, the ulnar nerve’s largest motor estate. 3 + 3 + 4 + 8 = 18 — say the sum, not the vibe.' },
    { kind: 'figure', caption: 'Figure 5 · The hand’s intrinsic census: thenar 3, hypothenar 3, lumbricals 4, interossei 8 (4 dorsal + 4 palmar) — 18 muscles, the census whose loss the claw registers of 2.3 will price.', svg: anat2BFig5({ aria: 'Four group boxes for the hand intrinsics: the thenar box lists abductor pollicis brevis, flexor pollicis brevis and opponens pollicis; the hypothenar box lists abductor digiti minimi, flexor digiti minimi brevis and opponens digiti minimi; the lumbricals box counts four numbered from the radial side; the interossei box counts eight as four dorsal spreaders and four palmar squeezers; the total chain reads three plus three plus four plus eight equals eighteen.' }) },
    { kind: 'para', text: 'The ownership inside the 18 follows the sleeve law to its conclusion, with one refinement worth an honesty flag: address is not territory. The median nerve, arriving through the tunnel, owns the thenar 3 and the first two lumbricals; the ulnar nerve owns the hypothenar 3, the interossei 8, the last two lumbricals — and the adductor pollicis, which sits in the thenar region, wears the thenar address, and still rides the ulnar nerve. A muscle’s postcode is not its postal service. That single refinement explains why an ulnar lesion hollows the gutters between the knuckles while a median lesion flattens the thenar eminence, and it is exactly the sort of distinction 2.3 turns into a posture. Census first, ownership second, address last: the hand keeps its books in that order.' },
    { kind: 'callout', tone: 'insight', title: 'Address is not territory', text: 'The thenar region hosts 4 muscles but the thenar census is 3: abductor pollicis brevis, flexor pollicis brevis and opponens pollicis ride the median nerve, while the adductor pollicis — same neighbourhood, deeper floor — belongs to the ulnar. The lesson generalises: read ownership off the nerve’s territory map, never off a muscle’s mailing address. The same discipline keeps the profundus split straight and keeps the brachialis out of the biceps’ spotlight.' },
    { kind: 'table', caption: 'The territory table — the lesson’s spine: compartment × muscles × nerve × artery', head: ['Compartment (sleeve)', 'Muscle census', 'Main motor nerve', 'Artery riding the sleeve'], rows: [
      ['anterior arm (flexor family)', '3 — coracobrachialis, biceps brachii, brachialis', 'musculocutaneous', 'brachial, between the sleeves'],
      ['posterior arm (extensor family)', '1 — triceps brachii, 3 heads', 'radial', 'profunda brachii, in the spiral groove'],
      ['anterior forearm (flexor family)', '8 — 4 superficial + 1 intermediate + 3 deep', 'median, except 1.5 conceded to the ulnar (FCU + medial half of FDP)', 'radial and ulnar, born in the cubital fossa'],
      ['posterior forearm (extensor family)', 'the extensor family, radial territory', 'radial — its posterior interosseous branch runs the sleeve', 'posterior interosseous'],
      ['hand intrinsics', '18 — thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8', 'median for the thenar 3 and lumbricals 1-2; ulnar for the rest', 'the palmar arches, downstream of 2.4'],
    ] },
    { kind: 'example', title: 'Walking the census at the bedside: the tunnel checkpoint', steps: [
      'Setup: a patient reports night tingling in the thumb, index and middle fingers, with a weak thumb grip; the forearm flexors are strong.',
      'Name the checkpoint first: the complaint sits in the median nerve’s territory below the flexor retinaculum — the roof of the carpal tunnel.',
      'Count the census under the roof: 9 tendons (4 superficialis + 4 profundus + 1 flexor pollicis longus) and 1 median nerve — 10 structures in a closed passage.',
      'Now, reason from the census: nine of the ten are tendons that tolerate crowding; the tenth is a nerve that reports crowding — so the deficit is sensory tingling plus thenar weakness, not loss of tendon glide.',
      'So, test the honesty: the forearm flexors are strong because the median’s muscular work is finished above the roof; only the terminal fibres pass under it.',
      'Hence: the sleeve law plus the 10-structure census predicts the pattern without a branch list — and 2.3 prices the posture this predicts.',
    ], answer: 'median nerve compressed under the flexor retinaculum — sensory loss in the lateral 3.5 digits with thenar weakness, forearm flexors spared' },
    { kind: 'example', title: 'Building the forearm ladder from a blank cross-section', steps: [
      'Setup: reconstruct the anterior forearm’s 8 muscles from memory, layer by layer, with the nerve verdict attached.',
      'Superficial layer — 4: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris; median owns the first three, and the ulnaris is the ulnar nerve’s first forearm prize.',
      'Intermediate layer — 1: flexor digitorum superficialis, the gateway; median supplies it and its four tendons pass under the retinaculum.',
      'Deep layer — 3: flexor digitorum profundus, flexor pollicis longus, pronator quadratus; the anterior interosseous branch of the median carries FPL and pronator quadratus and the profundus’ lateral half, while the profundus’ medial half rides the ulnar.',
      'Check, the ledger: ulnar 1 + 0.5 = 1.5; median 8 − 1.5 = 6.5; the total is 8, and every muscle appears exactly once.',
      'Hence: the ladder rebuilt is 4 + 1 + 3 with the 1.5 concession on the medial edge — the forearm’s whole motor map in six lines.',
    ], answer: '4 superficial + 1 intermediate + 3 deep = 8; median 6.5, ulnar 1.5 (FCU + medial half of FDP)' },

    { kind: 'heading', text: 'The territory table and the hand-off' },
    { kind: 'para', text: 'Hold the whole lesson on one page now, because the page is the point. The territory table above is the chapter’s spine: five sleeves, five censuses, five nerves, five riding arteries — read any row left to right and you have a clinical sentence; read it right to left and you have a diagnosis. The arm rows are clean: 3 under musculocutaneous, 1-with-3-heads under radial. The forearm rows carry the exception: 8 under median-less-1.5, the extensor family under radial. The hand row finishes the estate: 18 intrinsics split between a median minority and an ulnar majority. The exam register, stated honestly, asks this material in three recurring shapes — a direct census (how many muscles, tendons, intrinsics), a territory match (which nerve runs which compartment), and a deficit prediction (what a named nerve loses at a named level) — and NEET PG, FMGE and USMLE Step 1 all frame it exactly so. The first two shapes are answered by this lesson’s tables and figures alone; the third is answered by the chain this lesson completed — compartment, nerve, deficit — the shape the next lesson builds on. Nothing here required invented statistics or borrowed past papers; the registers reward precisely the censuses and matches this lesson has already made you count aloud.' },
    { kind: 'para', text: 'So the chapter’s chain now has all its links. Lesson 2.1 walked the wires once — 5 roots to 5 terminals, the plexus as regrouping station. This lesson drew the territories those wires own — sleeves at every level, the 1.5 exception priced, the tunnel’s 10 counted, the fossa’s TAN ordered, the hand’s 18 inventoried. What remains is the accident register: what each territory looks like when its wire is cut, crushed or compressed — the waiter’s tip, the wrist drop, the claw, the ape hand, each a lesion level plus a territory read as a posture. That pricing is the next lesson’s work, and it needs nothing but the map you now hold. The Compartment-and-Territory Honesty ends where the Nerve-Injury Registers Priced begins: at the moment a sleeve loses its nerve.' },
    { kind: 'quiz', title: 'Check yourself — 5 items', items: [
      { q: 'Which single nerve supplies all three muscles of the arm’s anterior compartment?',
        options: ['the radial nerve', 'the musculocutaneous nerve', 'the median nerve', 'the ulnar nerve', 'the axillary nerve'],
        answer: 1,
        explain: 'The anterior sleeve’s nerve is the musculocutaneous — it pierces coracobrachialis and runs all three flexors — so option B is correct. Option A, the radial nerve, owns the posterior sleeve (triceps) and the extensor forearm, not the arm’s flexors. Option C, the median nerve, gives the arm nothing motor and descends to run the forearm ladder. Option D, the ulnar nerve, likewise supplies no arm muscle, running the medial border to its 1.5 forearm concession. Option E, the axillary nerve, belongs to the shoulder register — deltoid and teres minor.' },
      { q: 'The ulnar nerve’s complete motor territory in the forearm is:',
        options: ['the whole of flexor digitorum profundus', 'flexor carpi ulnaris alone', 'flexor carpi radialis and flexor carpi ulnaris', 'flexor carpi ulnaris and the lateral half of flexor digitorum profundus', 'flexor carpi ulnaris and the medial half of flexor digitorum profundus'],
        answer: 4,
        explain: 'The honest ledger is flexor carpi ulnaris whole (1) plus the MEDIAL half of the profundus (0.5) — option E. Option A concedes the whole profundus, forgetting that the lateral half rides the median’s anterior interosseous branch. Option B forgets the 0.5 and keeps only the 1. Option C invents a share of flexor carpi radialis, which is median territory through and through. Option D steals the wrong half — the lateral half flexes the index and middle fingers’ tips and stays median.' },
      { q: 'Structures passing through the carpal tunnel number:',
        options: ['8 tendons and 2 nerves', '7 tendons and 1 nerve', '9 tendons and 1 nerve', '10 tendons and 1 nerve', '6 tendons and 2 nerves'],
        answer: 2,
        explain: 'The census is 4 superficialis + 4 profundus + 1 flexor pollicis longus = 9 tendons, plus the median nerve alone — 10 structures — so option C is correct. Option A invents a second nerve; the ulnar passes outside the tunnel, across the retinaculum’s medial side. Option B loses a tendon from the nine. Option D double-counts a flexor — the plan carries exactly 9 tendons. Option E drops the thumb’s flexor pollicis longus and invents an extra nerve at one stroke.' },
      { q: 'The contents of the cubital fossa, read lateral to medial, are:',
        options: ['biceps tendon, brachial artery, median nerve', 'median nerve, brachial artery, biceps tendon', 'brachial artery, biceps tendon, median nerve', 'biceps tendon, median nerve, brachial artery', 'brachial artery, median nerve, biceps tendon'],
        answer: 0,
        explain: 'TAN — tendon, artery, nerve from lateral to medial — so option A is correct. Option B reverses the whole order end to end. Option C places the artery lateral to the tendon, which the fossa’s geometry forbids. Option D slips the nerve between tendon and artery, breaking the pair that runs together. Option E keeps the nerve central but ends with the tendon medial-most — the reversed T of a list memorised without the picture.' },
      { q: 'The intrinsic muscles of the hand number:',
        options: ['12 (3 + 3 + 4 + 2)', '15 (3 + 3 + 4 + 5)', '16 (3 + 3 + 4 + 6)', '20 (4 + 4 + 4 + 8)', '18 (3 + 3 + 4 + 8)'],
        answer: 4,
        explain: 'The census is thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8 (4 dorsal + 4 palmar) = 18 — option E. Option A counts only 2 interossei, losing six muscles. Option B counts 5 interossei. Option C counts 6. Option D inflates both thenar and hypothenar to 4 — the adductor pollicis is a single muscle that borrows the thenar address while riding the ulnar nerve, not a fourth member of two blocks. Count the four groups separately and the sum 18 arrives every time.' },
    ] },
    { kind: 'exercises', title: 'Drills — the territory exam, graded', sets: [
      { level: 'L1', questions: [
        { q: 'State the compartment principle in one sentence, and name the two sleeve families every level of the limb wraps.',
          solution: [
            'Setup: the principle is a rule about sleeves, not about individual muscles.',
            'Now, state it: every level of the limb wraps its muscles in exactly 2 fascial sleeves — an anterior flexor family and a posterior extensor family.',
            'So, each sleeve carries one main motor nerve, and naming the sleeve names the nerve: the compartment is the nerve’s territory.',
            'Hence: anterior flexor family and posterior extensor family — one fascial sleeve and one main nerve each.',
          ],
          answer: 'two families — anterior flexor and posterior extensor — each in its own fascial sleeve with one main motor nerve' },
        { q: 'Name the three muscles of the arm’s anterior compartment in order, and the nerve that serves all three.',
          solution: [
            'Setup: the arm’s anterior sleeve is the flexor family; count its members.',
            'Now, the census is 3: coracobrachialis first, biceps brachii second, brachialis third.',
            'So, the musculocutaneous nerve serves all three — it announces itself by piercing coracobrachialis, then runs between biceps and brachialis.',
            'Check, the sleeve law: no other nerve supplies these three in the standard plan.',
            'Hence: coracobrachialis, biceps brachii, brachialis — under the musculocutaneous nerve.',
          ],
          answer: 'coracobrachialis, biceps brachii, brachialis; musculocutaneous nerve' },
      ] },
      { level: 'L2', questions: [
        { q: 'Build the anterior forearm’s 8 muscles by layer, naming all 8.',
          solution: [
            'Setup: the ladder reads 4 + 1 + 3 — count each storey aloud.',
            'Superficial 4: pronator teres, flexor carpi radialis, palmaris longus, flexor carpi ulnaris.',
            'Now, intermediate 1: flexor digitorum superficialis, the gateway whose four tendons reach the fingers.',
            'Deep 3: flexor digitorum profundus, flexor pollicis longus, pronator quadratus.',
            'Check, the sum: 4 + 1 + 3 = 8, each muscle named exactly once.',
            'Hence: 8 muscles in three layers — 4 superficial, 1 intermediate, 3 deep.',
          ],
          answer: '4 superficial + 1 intermediate + 3 deep = 8 anterior forearm muscles' },
        { q: 'How many tendons and how many nerves pass through the carpal tunnel under the flexor retinaculum? Show the census arithmetic.',
          solution: [
            'Setup: count the tunnel’s contents by owner — flexor tendons first.',
            'Now, 4 tendons of flexor digitorum superficialis (one per finger) plus 4 tendons of flexor digitorum profundus (one per finger): 4 + 4 = 8.',
            'So, add the thumb’s single tendon of flexor pollicis longus: 8 + 1 = 9 tendons.',
            'Then the single nerve: the median, the only wire in the passage — 9 + 1 = 10 structures.',
            'Check, the walls: the carpal bones’ arch is the floor and the flexor retinaculum is the roof closing the passage.',
            'Hence: 9 tendons and 1 nerve — 10 structures under the retinacular roof.',
          ],
          answer: '9 tendons (4 FDS + 4 FDP + 1 FPL) + 1 median nerve = 10 structures',
          figures: [{ caption: 'The tunnel census arithmetic: four superficialis, four profundus and one long thumb flexor make 9 tendons; the median nerve makes 10.', svg: anat2BSF2({ aria: 'The tunnel census step by step: rows of tendon dots labelled four FDS, four FDP and one FPL on the left, and on the right the sums four plus four plus one equals nine tendons and plus one median nerve equals ten.' }) }] },
        { q: 'Name the cubital fossa’s two muscular boundaries, its floor, and its three contents in lateral-to-medial order.',
          solution: [
            'Setup: the fossa is a triangle — read boundaries, floor, then contents.',
            'Now, boundaries: brachioradialis laterally, pronator teres medially.',
            'So, the floor is brachialis above with supinator below, roofed by the region’s deep fascia.',
            'Next, contents lateral to medial: biceps tendon (T), brachial artery (A), median nerve (N) — TAN.',
            'Check, the order: the tendon is most lateral, the nerve most medial — never reverse TAN.',
            'Hence: brachioradialis and pronator teres as sides, a brachialis-plus-supinator floor, TAN contents.',
          ],
          answer: 'lateral brachioradialis, medial pronator teres; floor brachialis + supinator; contents TAN — biceps tendon, brachial artery, median nerve' },
      ] },
      { level: 'L3', questions: [
        { q: 'Deduce the median nerve’s muscle territory in the anterior forearm from the 1.5 exception, stating the arithmetic.',
          solution: [
            'Setup: start from the whole sleeve — 8 anterior forearm muscles — and subtract the concession.',
            'Now, the ulnar nerve owns flexor carpi ulnaris whole: 1 muscle off the median’s ledger.',
            'So, the ulnar also owns the medial half of flexor digitorum profundus: 0.5 more — 1 + 0.5 = 1.5 conceded.',
            'Then the median’s remainder: 8 − 1.5 = 6.5 muscles, including the profundus’ lateral half under the anterior interosseous branch.',
            'Check, the split: every one of the 8 appears once — 6.5 median plus 1.5 ulnar equals 8.',
            'Hence: the median supplies 6.5 of 8; the ulnar’s whole forearm territory is 1.5.',
          ],
          answer: 'median 6.5 of 8; ulnar 1.5 — flexor carpi ulnaris and the medial half of flexor digitorum profundus',
          figures: [{ caption: 'The 1.5 deduction in both columns: the median’s 8 minus 1.5 leaves 6.5; the ulnar’s 1 plus 0.5 is the whole concession.', svg: anat2BSF1({ aria: 'Two columns for the 1.5 deduction: the median column shows eight anterior forearm muscles conceding one point five leaving six point five, and the ulnar column shows flexor carpi ulnaris one plus the medial half of the profundus zero point five equaling one point five.' }) }] },
        { q: 'The arm’s posterior compartment: how many muscles, what are its heads, and which nerve and artery ride the sleeve?',
          solution: [
            'Setup: the posterior sleeve is the extensor family of the brachium.',
            'Now, the census is 1 muscle — triceps brachii — with 3 heads: long, lateral, medial.',
            'So all three heads pour into one tendon to the olecranon for elbow extension.',
            'Next, the sleeve’s riders: the radial nerve with the profunda brachii artery, together in the spiral groove.',
            'Check, the exit: the radial nerve leaves the groove to continue into the posterior forearm.',
            'Hence: 1 muscle, 3 heads, radial nerve plus profunda brachii artery.',
          ],
          answer: '1 muscle (triceps brachii, 3 heads: long, lateral, medial); radial nerve with profunda brachii artery' },
        { q: 'Follow the musculocutaneous nerve through the arm: what does it pierce, what does it supply, and what does it become at the elbow?',
          solution: [
            'Setup: the nerve’s course is the anterior sleeve’s story told as a journey.',
            'Now, it enters the sleeve by piercing coracobrachialis near the muscle’s middle.',
            'So it then runs between biceps brachii and brachialis, supplying all three anterior-arm muscles on the way.',
            'Next, at the elbow it leaves the sleeve and continues as the lateral cutaneous nerve of the forearm.',
            'Check, the territory: motor to the 3 flexors of the arm, then cutaneous to the lateral forearm — the sleeve’s nerve start to finish.',
            'Hence: pierces coracobrachialis, supplies the 3 anterior-arm muscles, becomes the lateral cutaneous nerve of the forearm.',
          ],
          answer: 'pierces coracobrachialis; supplies coracobrachialis, biceps, brachialis; continues as the lateral cutaneous nerve of the forearm' },
      ] },
      { level: 'L4', questions: [
        { q: 'Match each muscle to its compartment and its main motor nerve: biceps brachii, triceps brachii, flexor carpi ulnaris.',
          solution: [
            'Setup: three muscles, three verdicts — read each off its sleeve.',
            'Now, biceps brachii sits in the anterior arm: flexor family, musculocutaneous nerve.',
            'So triceps brachii sits in the posterior arm: extensor family, radial nerve.',
            'Next, flexor carpi ulnaris sits in the anterior forearm: flexor family, but on the medial border — the ulnar nerve owns it whole.',
            'Check, the exceptions: the FCU verdict is the 1.5 exception’s first half; the other two are clean sleeve readings.',
            'Hence: biceps to anterior arm and musculocutaneous; triceps to posterior arm and radial; FCU to anterior forearm and ulnar.',
          ],
          answer: 'biceps — anterior arm, musculocutaneous; triceps — posterior arm, radial; flexor carpi ulnaris — anterior forearm, ulnar',
          figures: [{ caption: 'The compartment-matching map: each muscle routes through its sleeve to its nerve, with the FCU verdict landing on the ulnar by the 1.5 exception.', svg: anat2BSF3({ aria: 'Three matching rows: biceps brachii to anterior arm to musculocutaneous, triceps brachii to posterior arm to radial, and flexor carpi ulnaris to anterior forearm to ulnar, each row as muscle chip arrow compartment chip arrow nerve chip.' }) }] },
        { q: 'One muscle, two nerves: explain how flexor digitorum profundus is shared, and why the split follows the fingers.',
          solution: [
            'Setup: the profundus is one belly with tendons to all four fingers, yet two nerves own it.',
            'Now, the lateral half (index and middle fingers’ tendons) takes the anterior interosseous branch of the median.',
            'So the medial half (ring and little fingers’ tendons) takes the ulnar nerve, running the sleeve’s medial border.',
            'Next, the geometry explains the ownership: each nerve serves the digits its half moves — the split follows the fingers.',
            'Check, the ledger: 0.5 median + 0.5 ulnar = 1 whole muscle, and the 1.5 exception stays intact.',
            'Hence: lateral half to the median via its anterior interosseous branch, medial half to the ulnar — one belly, two owners, four fingers.',
          ],
          answer: 'lateral half (index, middle) via the median’s anterior interosseous branch; medial half (ring, little) via the ulnar nerve' },
        { q: 'Build the hand’s intrinsic census: how many muscles, in which four groups, and which nerve owns each group?',
          solution: [
            'Setup: the intrinsics are counted 3 + 3 + 4 + 8.',
            'Now, thenar 3 — abductor pollicis brevis, flexor pollicis brevis, opponens pollicis — rides the median arriving under the retinaculum.',
            'So lumbricals 1-2 join the median’s share; the remaining lumbricals 3-4 ride the ulnar.',
            'Next, hypothenar 3 and interossei 8 (4 dorsal + 4 palmar) are ulnar throughout, as is the adductor pollicis despite its thenar address.',
            'Check, the sum: 3 + 3 + 4 + 8 = 18, the ulnar holding the clear majority of the estate.',
            'Hence: 18 intrinsics — median for the thenar 3 plus lumbricals 1-2, ulnar for the rest.',
          ],
          answer: '18 = thenar 3 + hypothenar 3 + lumbricals 4 + interossei 8; median thenar 3 + lumbricals 1-2, ulnar the rest (including adductor pollicis)' },
      ] },
      { level: 'L5', questions: [
        { q: 'Why does flexor digitorum superficialis deserve its own intermediate layer? Describe its gateway role and its tunnel cargo.',
          solution: [
            'Setup: the ladder gives the superficialis a private floor — ask what the floor is for.',
            'Now, it is the gateway: lift its upper edge and the deep layer (profundus, FPL, pronator quadratus) is exposed.',
            'So its four tendons split for the four fingers, each perforated by the corresponding profundus tendon — the chiasm that lets the deep flexor reach the finger-tip.',
            'Next, the tunnel cargo: its 4 tendons form the first count of the carpal tunnel’s 9 — 4 + 4 + 1.',
            'Check, the census: without the superficialis storey, the tunnel’s 10-structure ledger loses its first 4.',
            'Hence: the intermediate layer is the gateway between the epicondylar flexors and the deep trio, and its four tendons are the tunnel’s first count.',
          ],
          answer: 'FDS is the gateway layer: hides the deep 3, splits into 4 tendons (the tunnel’s first 4), perforated by the profundus at the chiasm' },
        { q: 'A lesion knocks out the ulnar nerve at the elbow. List the muscle families its territory loses, forearm and hand, using this lesson’s map.',
          solution: [
            'Setup: the ulnar territory is the 1.5 exception plus the hand’s medial estate.',
            'Now, forearm: flexor carpi ulnaris (1) and the medial half of flexor digitorum profundus (0.5) — the ring and little fingers’ tip flexion.',
            'So hand intrinsics: the hypothenar 3, the interossei 8, lumbricals 3-4, and the adductor pollicis.',
            'Next, the spare lines: the thenar 3 and lumbricals 1-2 remain median; the forearm’s other 6.5 remain median; the extensor sleeve remains radial.',
            'Check, the census: nothing outside the ulnar’s map is lost — territory predicts deficit exactly.',
            'Hence: forearm 1.5 plus hypothenar 3, interossei 8, lumbricals 3-4 and adductor pollicis — the map 2.3 prices as the claw.',
          ],
          answer: 'ulnar loss = FCU + medial half FDP in the forearm; hypothenar 3, interossei 8, lumbricals 3-4, adductor pollicis in the hand' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the carpal tunnel’s census from function: why exactly 9 tendons and 1 nerve must share the passage, and why the nerve is the structure that complains.',
          solution: [
            'Setup: ask what the hand needs through a single wrist passage — power flexion of five digits and feeling in the palm’s lateral half.',
            'Now, five digits need flexors: 4 superficialis + 4 profundus tendons for the fingers, 1 flexor pollicis longus for the thumb — 9 tendons, the minimum set.',
            'So the nerve must pass where its territory goes: the median’s thenar block and lateral sensation live in the palm, beyond the roof.',
            'Next, the packing: the carpal arch is the floor and the retinaculum the roof — a closed, unexpandable passage for all 10.',
            'Check, the consequence: 9 tendons tolerate crowding; the 1 nerve reports it — tingling in the lateral 3.5 digits, thenar weakness.',
            'Hence: 4 + 4 + 1 = 9 tendons plus the 1 median nerve = 10, and the nerve is the census’s only complaining member.',
          ],
          answer: '9 tendons (4+4+1) + 1 median nerve = 10 structures; the nerve complains, the tendons merely crowd' },
        { q: 'From the territory table alone, explain why a median nerve lesion cannot mean loss of the whole forearm’s flexion, and why a radial nerve lesion spares elbow flexion entirely. Hand the argument to the next lesson.',
          solution: [
            'Setup: read the table’s anterior-forearm row as arithmetic, then its arm rows.',
            'Now, median lesion: the median owns 6.5 of the anterior forearm’s 8 — flexion weakens but the ulnar’s 1.5 (FCU, medial FDP) keeps working, so the little finger’s tip flexion survives.',
            'So a radial lesion at the arm: the posterior sleeve (triceps) and the posterior forearm lose, while the anterior sleeves — arm flexors under musculocutaneous, forearm flexors under median and ulnar — are untouched, so elbow flexion is spared.',
            'Next, the honesty: no branch-list memorisation was used — only sleeve ownership, the compartment law, and the 1.5 fraction.',
            'Check, the prediction: what remains is to name the postures — wrist drop for radial, claw patterns for ulnar, ape hand for median.',
            'Hence: the territory table prices the deficit’s geography, and lesson 2.3 prices the postures — compartment to nerve to deficit, the chapter’s chain.',
          ],
          answer: 'median lesion spares the ulnar 1.5 (FCU + medial half FDP); radial lesion spares all anterior-sleeve flexion — the postures are 2.3’s ledger' },
      ] },
    ] },
  ],
}

export const lessonAnat203: Lesson = {
  id: 'anat-the-nerve-injury-registers-priced',
  number: '2.3',
  title: 'The Nerve-Injury Registers Priced',
  concepts: [
    'Erb\u2019s palsy', 'Klumpke\u2019s palsy', 'wrist drop', 'carpal tunnel',
    'Froment\u2019s sign', 'hand sensory territories',
  ],
  objectives: [
    'Name the four lesion levels of the plexus ladder and apply the level-plus-territory rule to name the posture',
    'Derive the five components of the waiter\u2019s-tip posture from the lost C5-C6 register rather than reciting them',
    'Distinguish the two trunk palsies: Erb\u2019s upper-trunk posture versus Klumpke\u2019s lower-trunk claw with Horner\u2019s rider',
    'Explain the wrist drop with the triceps spared, and the carpal tunnel\u2019s thenar wasting with the palmar cutaneous escape',
    'Price the ulnar paradox and state the hand\u2019s sensory census as 3.5 + 1.5 = 5.0 digits',
  ],
  prerequisites: ['anat-the-plexus-walked-once', 'anat-the-compartment-and-territory-honesty'],
  blocks: [
    { kind: 'para', text: 'Two lessons built the equipment this lesson spends. Lesson 2.1 walked the brachial plexus once — five roots, three trunks, three cords, five terminal branches — and lesson 2.2 drew the territories each branch serves. This lesson prices the accidents: what happens, muscle by muscle and digit by digit, when a lesion lands at a named place on that ladder. The claim of the whole chapter compresses into one sentence here: every named palsy is a LEVEL plus a TERRITORY, read as a posture. The level tells you which fibres died; the territory tells you which muscles and skin patches those fibres served; the posture is simply the surviving muscles pulling against nothing. Read that sentence slowly, because it converts five frightening eponyms into five exercises in deduction.' },
    { kind: 'para', text: 'The register language is chosen deliberately. A register, in the old bookkeeping sense, is a fixed list in which every entry has a priced consequence, and the nerve-injury eponyms behave exactly so: Erb\u2019s, Klumpke\u2019s, the Saturday-night wrist drop, the carpal tunnel\u2019s ape hand, the ulnar claw with Froment\u2019s sign. Each one books the same transaction — fibres lost at a level, territories silenced, a posture printed on the body — and each one can be re-derived at the bedside from 2.1\u2019s ladder and 2.2\u2019s map without consulting memory at all. The examiner\u2019s favourite question, and the ward\u2019s most useful habit, is precisely this derivation: name the level, read the territory, predict the posture before the patient moves.' },
    { kind: 'heading', text: 'The Lesion-Level Rule' },
    { kind: 'para', text: 'Begin with the rule that organises everything else. The brachial plexus offers four honest levels for a lesion to land on: the ROOTS (C5 to T1), the TRUNKS (upper, middle, lower), the CORDS (lateral, posterior, medial), and the TERMINAL BRANCHES (musculocutaneous, axillary, radial, median, ulnar). A lesion at any one level silences a specific bundle of fibres, and because 2.2 mapped what each bundle serves, the consequences are read off the map, not memorised. The rule has three moves and they run in one order: diagnose by the LEVEL, then read the TERRITORY, then name the POSTURE. Skip the first move and you will misplace the lesion; skip the second and you will list muscles you cannot justify; skip the third and you will miss the sign the examiner actually asked for.' },
    { kind: 'para', text: 'The ladder itself is worth re-drawing in the head before any case is read. Five roots C5, C6, C7, C8 and T1 converge into three trunks — the upper trunk gathers C5 and C6, the middle trunk carries C7 alone, the lower trunk gathers C8 and T1. The trunks divide into cords behind the clavicle, and the cords resolve into the five terminal branches that run the arm. Notice what the geometry buys you: a lesion at the upper trunk is, fibre for fibre, a lesion of C5 plus C6 — the axillary nerve\u2019s shoulder register, the musculocutaneous nerve\u2019s flexor register, and the C5-C6 share of the radial extensors. The trunk level and the root level overlap, and honest diagnosis uses that overlap rather than pretending the levels are sealed compartments.' },
    { kind: 'callout', tone: 'definition', title: 'The lesion-level rule', text: 'Diagnose by the LEVEL (root, trunk, cord, or terminal branch), then read the TERRITORY (the muscles and skin patches 2.2 mapped to that bundle), then name the POSTURE (the surviving muscles pulling against the silenced ones). Three moves, one order — and every named palsy in this lesson is the rule applied once.' },
    { kind: 'figure', caption: 'Figure 1 · The plexus ladder with the five lesion registers flagged: the two trunk palsies sit on the trunks, the three limb registers sit on the terminal branches.', svg: anat2CFig1({ aria: 'The brachial plexus ladder: five roots C5 to T1 converging into upper, middle and lower trunks, three cords, and five terminal branches, with Erbs palsy flagged on the upper trunk, Klumpkes palsy on the lower trunk, and the radial, median and ulnar limb registers flagged on their terminal branches.' }) },
    { kind: 'heading', text: 'Erb\u2019s Palsy: the Upper Trunk Priced' },
    { kind: 'para', text: 'Now run the rule at its most examined address. Erb\u2019s palsy is an injury of the UPPER trunk — the C5 plus C6 gathering — and its classic mechanism is traction: the head pulled one way while the shoulder is pulled the other. The birth register is the honest historical one, shoulder dystocia above all: the baby\u2019s head is delivered, the shoulder sticks, and the downward traction on the shoulder with simultaneous lateral flexion of the neck stretches the upper trunk until its fibres fail. The same transaction books itself in adults whenever a falling shoulder or a helmet-yanked head does the pulling. Wherever the story comes from, the level is the same, and the level fixes everything downstream.' },
    { kind: 'para', text: 'Read the territory before reading the posture. The upper trunk carries, among much else, the axillary nerve (deltoid — the shoulder\u2019s abductor register), the suprascapular nerve to supraspinatus and infraspinatus (the cuff\u2019s lateral rotators), the musculocutaneous nerve (biceps and brachialis — the elbow\u2019s flexors and, with supinator, the forearm\u2019s supinators), and the C5-C6 share of the radial nerve (the wrist and finger extensors). Four registers silenced in one transaction, and the posture that results — the waiter\u2019s tip — prices each: the arm ADDUCTED (no deltoid to raise it), the arm INTERNALLY ROTATED (no infraspinatus or teres minor to turn it out), the elbow EXTENDED (no biceps to bend it against the triceps), the forearm PRONATED (no biceps or supinator to turn the palm up), and the wrist FLEXED (the weakened extensors surrender the hand to gravity). A waiter taking a tip holds the hand behind the back palm-up; this arm hangs beside the body doing the opposite of everything. Note the cuff consequences precisely: the SITS four — supraspinatus, infraspinatus, teres minor, subscapularis — loses its first two and keeps subscapularis, whose unopposed internal rotation is itself part of the posture. The posture is not a posture at all; it is arithmetic, and Figure 2 books every component against the register that pays for it.' },
    { kind: 'figure', caption: 'Figure 2 · The waiter\u2019s-tip posture with its five components badged, each priced to the upper-trunk register that was lost.', svg: anat2CFig2({ aria: 'The waiters-tip posture: a sketch of the arm hanging adducted at the side with the elbow extended, forearm pronated and wrist flexed, beside a legend of five badged components, each priced to its lost nerve register.' }) },
    { kind: 'callout', tone: 'insight', title: 'Why the derivation beats the list', text: 'A memorised list of five posture words decays under pressure; a derivation does not, because each component is forced by a named loss — deltoid gone, so the arm falls adducted; rotators gone, so it falls internally rotated; biceps gone, so the elbow falls extended and the palm falls pronated; extensors weakened, so the wrist falls flexed. The derivation also predicts what examiners rarely ask but clinicians always need: the sensory strip over the lateral shoulder and lateral forearm travels with the same roots, so it is the first honest corroboration that the lesion is upper-trunk and not a cord or branch accident.' },
    { kind: 'heading', text: 'Klumpke\u2019s Palsy: the Lower Trunk and Horner\u2019s Rider' },
    { kind: 'para', text: 'The mirror image sits at the bottom of the ladder. Klumpke\u2019s palsy is an injury of the LOWER trunk — C8 plus T1 — and its classic mechanism is the opposite traction: the arm pulled sharply upward and outward, as in a fall grabbed by a branch, or an upward pull on the arm at delivery. The territory silenced is the small-muscle territory of the hand: all the interossei, the lumbricals, the hypothenar block, the adductor pollicis — the intrinsics that 2.2 mapped to the ulnar and medial registers. What survives is everything the upper trunk owned, which is why the arm hangs normally and only the hand tells the story.' },
    { kind: 'para', text: 'The posture is the claw hand, and its mechanism is worth one slow sentence: without the intrinsics to flex the metacarpophalangeal joints and extend the interphalangeal ones, the long flexors pull the fingers into the opposite shape — metacarpophalangeal hyperextension with interphalangeal flexion — most visible in the ulnar digits. And the lower trunk carries one passenger the upper trunk never books: the T1 root contributes preganglionic sympathetic fibres to the head and neck, so a Klumpke-level lesion may add Horner\u2019s syndrome — ptosis, miosis, and anhidrosis on the same side. The rider matters out of proportion to its size, because a claw hand with a small pupil on the same side is not a hand problem; it is a lower-trunk problem with a possible deeper seat, and it must be investigated as such. Figure 1\u2019s lower flag carries both facts.' },
    { kind: 'terms', items: [
      { term: 'Erb\u2019s palsy', def: 'upper-trunk (C5 + C6) injury, classically birth traction or shoulder dystocia; produces the five-component waiter\u2019s-tip posture.' },
      { term: 'Waiter\u2019s-tip posture', def: 'arm adducted, internally rotated; elbow extended; forearm pronated; wrist flexed — the upper trunk\u2019s five priced components.' },
      { term: 'Shoulder dystocia', def: 'the birth complication in which the shoulder sticks after the head delivers; the traction mechanism behind the classic Erb\u2019s register.' },
      { term: 'Klumpke\u2019s palsy', def: 'lower-trunk (C8 + T1) injury from upward traction; silences the hand\u2019s intrinsic muscles and prints the claw.' },
      { term: 'Horner\u2019s syndrome', def: 'ptosis, miosis and anhidrosis from sympathetic interruption; Klumpke\u2019s rider, carried on the T1 root\u2019s preganglionic fibres.' },
      { term: 'Claw hand', def: 'metacarpophalangeal hyperextension with interphalangeal flexion of the denervated digits — the shape the long flexors print when the intrinsics fail.' },
    ] },
    { kind: 'heading', text: 'The Wrist Drop: the Spiral Groove\u2019s Register' },
    { kind: 'para', text: 'The first limb register lives on the radial nerve, and the place is honest anatomy rather than a metaphor: the radial groove of the humerus, the spiral furrow down the back of the shaft where the nerve actually lies against bone as it runs to the forearm. A radial nerve lesion AT the groove silences everything the nerve carries distal to that point — the wrist and finger extensors, brachioradialis, the supinator share, and the small dorsal wedge of skin over the first web space. The hand, with nothing to hold it up against gravity, falls into flexion: the wrist drop, this lesson\u2019s most photographed posture and Figure SF4\u2019s subject in the drills below.' },
    { kind: 'para', text: 'The register\u2019s signature detail is what does NOT die. The triceps — the elbow\u2019s extensor — is usually SPARED in a groove-level lesion, and the reason is geography, not mercy: the branches to triceps leave the radial nerve BEFORE the nerve enters the groove, proximal to the compressed or bruised segment. Elbow extension therefore survives while every distal radial function falls. This is the lesion-level rule doing real work: wrist drop with a strong triceps localises the lesion to the groove, not to the axilla (where triceps would fall too) and not to the forearm (where the radial sensory wedge would escape). The same logic, run backward from sign to level, is exactly what an examiner\u2019s stem rewards.' },
    { kind: 'para', text: 'The eponym attached to the register — Saturday-night palsy — deserves to be told honestly. The classic story: a person sleeps with the arm draped over the back of a chair or a companion\u2019s neck, most often after heavy drinking, and the nerve is compressed against the humerus for hours; the morning presents a wrist that will not lift. The name records a social pattern, not a guarantee: any prolonged compression at the groove — a hospital bed rail, an awkward sleep on any night of the week — books the same transaction. The honest clinical note that follows is cheerful and must not be overclaimed: many such compression palsies recover over weeks as the nerve\u2019s insulation settles, but the diagnosis always requires the level to be read properly first, and persistent loss always requires proper assessment rather than optimistic waiting.' },
    { kind: 'callout', tone: 'historical', title: 'Saturday-night palsy: an eponym with a story', text: 'The name enters the literature from the observation — repeated often enough to become a register — that the drugged sleep of a Saturday night produces a Monday morning wrist drop. It is one of medicine\u2019s compressed case histories: mechanism (prolonged compression at the spiral groove), site (the groove, distal to the triceps branches), and outcome (a hand that usually recovers) all packed into two words. The eponym teaches the same lesson this chapter teaches everywhere: a named register is a story that has happened enough times to become an entry in the book.' },
    { kind: 'example', title: 'One Monday morning, read by the rule', steps: [
      'Level first: wrist drop with strong elbow extension means the lesion sits at the spiral groove — distal to the triceps branches, proximal to the forearm.',
      'Territory second: the silenced map is the extensor compartment — wrist and finger extension lost, brachioradialis lost, supination by the lost supinator share weakened.',
      'The spared check third: triceps strong and elbow extension full — exactly what the groove predicts and what an axillary-level lesion would deny.',
      'The small honest fourth: a patch of numbness on the dorsal first web space, the radial sensory wedge, corroborates the level.',
      'Hence: Saturday-night palsy — a groove-level radial compression palsy, triceps spared, wedge numb, recovery watched rather than promised.',
    ], answer: 'groove-level radial nerve compression: wrist drop, triceps spared, dorsal first-web-space numbness' },
    { kind: 'heading', text: 'The Carpal Tunnel: Nine Tendons and One Nerve' },
    { kind: 'para', text: 'The second limb register is a crowding problem, not a traction problem. The carpal tunnel is a fixed-roofed passage at the front of the wrist — the carpal bones arching beneath the flexor retinaculum — and its tenant list is counted, not guessed: NINE tendons and ONE nerve. The nine are the flexor digitorum superficialis\u2019 four, the flexor digitorum profundus\u2019 four, and the flexor pollicis longus\u2019 single; the one is the median nerve. Ten structures under one unyielding roof, and when the roof\u2019s contents swell or the space narrows, the nerve — the softest tenant — is the one squeezed. This census, nine plus one, is the arithmetic every carpal-tunnel answer starts from.' },
    { kind: 'para', text: 'The squeeze prices two registers at once, and the examination\u2019s favourite question is why they diverge. The MOTOR price: the median\u2019s thenar branches die, so the thenar eminence — abductor pollicis brevis, flexor pollicis brevis, opponens pollicis — wastes, and the thumb loses opposition to drift into the plane of the palm: the APE HAND, named for the flat thenar pad and the unopposable thumb of Figure 3\u2019s right panel. The SENSORY price: the median\u2019s digital branches to the LATERAL 3.5 digits die with it — thumb, index, middle, and the lateral half of the ring. But one branch books an escape: the PALMAR CUTANEOUS branch leaves the median nerve BEFORE the tunnel and passes OVER the retinaculum, not under it; the thenar SKIN, served by that escaping branch, may keep its sensation while the thenar MUSCLES beneath it waste — a spared-skin-plus-wasted-muscle combination that is diagnostic, not paradoxical. The honest line between what the register pins and what it merely suggests matters here: the census of 9 tendons plus 1 nerve, the thenar wasting, the ape-hand posture, the lateral 3.5 territory and the palmar cutaneous escape are pinned facts; bedside provocation tests — tapping over the tunnel, holding the wrist flexed — are real skills whose exact numbers vary with technique, so this book pins none of them and no invented figures belong in an answer. What an answer CAN pin is the logic: symptoms in the thenar skin with preserved sensation there argue the lesion is IN the tunnel, because only there does the palmar cutaneous escape separate the skin from the dying nerve.' },
    { kind: 'figure', caption: 'Figure 3 · Claw hand and ape hand side by side: the ulnar register claws digits 4 and 5; the median register flattens the thenar eminence and traps the thumb in the palm plane.', svg: anat2CFig3({ aria: 'Two hand outlines side by side: the claw hand with digits four and five bent at the interphalangeal joints and the ulnar border shaded for muscle wasting, and the ape hand with a flattened thenar eminence and the thumb held in the plane of the palm.' }) },
    { kind: 'heading', text: 'The Funny Bone Priced: Claw, Froment\u2019s and the Paradox' },
    { kind: 'para', text: 'The third limb register is the one every reader has already met in the flesh. The ulnar nerve passes behind the medial epicondyle of the humerus in a groove so shallow that a knock there fires tingling down the medial hand — the funny bone, named for the humerus it guards and for the peculiar joke of a blow to a nerve. At the elbow the nerve is exposed, and at the elbow it is most often injured: chronic compression in the cubital tunnel behind the epicondyle, or a deeper trauma at the same address. The territory silenced is the ulnar register: the interossei and medial lumbricals, the hypothenar muscles, adductor pollicis, and the sensation of the MEDIAL 1.5 digits — the little finger whole and the medial half of the ring.' },
    { kind: 'para', text: 'Two findings price the register precisely. First, the CLAW of digits 4 and 5: the ring and little fingers, their lumbricals dead, fall into metacarpophalangeal hyperextension with interphalangeal flexion — Figure 3\u2019s left panel with its two red-flagged digits. Second, FROMENT\u2019S SIGN, a test worth rehearsing: ask the patient to pinch a sheet of paper between thumb and index. The adductor pollicis, ulnar-served, is too weak to hold the thumb adducted, so the median-served flexor pollicis longus cheats, flexing the thumb\u2019s interphalangeal joint to grip the paper. The cheating flexion of the thumb\u2019s tip is Froment\u2019s sign positive — the visible confession that the ulnar adductor has died and a median flexor has taken the job.' },
    { kind: 'para', text: 'And the register hides the lesson\u2019s most examined subtlety: the ULNAR PARADOX. Expect the claw to be WORSE when the lesion is higher, and anatomy says the opposite. A LOW lesion at the wrist kills the intrinsics but leaves flexor digitorum profundus alive; the profundus, running in the forearm above the wrist, keeps flexing the interphalangeal joints hard, and the unopposed long-flexor pull prints a SEVERE claw. A HIGH lesion above the forearm kills the profundus too — its medial half is ulnar-served — so the interphalangeal flexion drive is lost with the intrinsics, and the claw comes out MILDER. Higher lesion, milder claw: the paradox priced, and the derivation below shows the arithmetic.' },
    { kind: 'derivation', title: 'The ulnar paradox, derived', statement: 'claw severity = the intrinsic loss (which unbalances the extensor hood) plus whatever interphalangeal flexion drive survives in the long flexors', steps: [
      { label: 'The intrinsics\u2019 job', explanation: 'the interossei and lumbricals flex the metacarpophalangeal joints and extend the interphalangeal ones through the extensor hood — the balance that keeps the fingers flat.' },
      { label: 'Their loss', explanation: 'with the intrinsics dead, flexor digitorum superficialis and profundus pull unopposed: interphalangeal flexion with metacarpophalangeal hyperextension — the claw.' },
      { label: 'Low lesion, at the wrist', explanation: 'flexor digitorum profundus runs in the FOREARM, above the wrist, and survives: its ulnar half keeps flexing the ring and little fingers hard. Claw severity: high (index 2).' },
      { label: 'High lesion, above the forearm', explanation: 'the same lesion level now also kills the profundus\u2019 medial half: the interphalangeal flexion drive is lost with the intrinsics. Claw severity: low (index 1).' },
      { label: 'Hence the paradox', explanation: 'the HIGHER lesion claws LESS — 2 falls to 1 — because the denervated profundus can no longer push the fingers into the shape the dead intrinsics can no longer oppose.' },
    ], result: 'higher lesion, milder claw: the ulnar paradox priced, 2 to 1, by the flexor digitorum profundus that dies with the high lesion' },
    { kind: 'example', title: 'Froment\u2019s sign at the desk, read once', steps: [
      'Setup: a sheet of paper, a pinch between thumb and radial index, one instruction — hold it while I pull.',
      'Now, the anatomy: holding the thumb ADDUCTED against the paper is adductor pollicis\u2019 job, and adductor pollicis is ulnar-served.',
      'So, when the ulnar register is dead, the thumb adduction fails and the median-served flexor pollicis longus cheats by flexing the thumb\u2019s tip.',
      'Check, the visible confession: the interphalangeal joint of the thumb flexes to grip — that flexion IS the positive sign, and the medial 1.5 digits\u2019 numbness sits beside it.',
      'Hence: Froment\u2019s positive with claw of digits 4 and 5 prices the ulnar register at the elbow — the cubital-tunnel address.',
    ], answer: 'Froment\u2019s sign positive: thumb-tip flexion substituting for a dead ulnar adductor pollicis' },
    { kind: 'terms', items: [
      { term: 'Wrist drop', def: 'the radial register\u2019s posture: the hand falls into flexion when the extensors are silenced at or distal to the spiral groove.' },
      { term: 'Saturday-night palsy', def: 'a groove-level radial compression palsy from sleeping with the arm draped over a chair back or similar; triceps spared, often recovering over weeks.' },
      { term: 'Carpal tunnel syndrome', def: 'median nerve compression under the flexor retinaculum with nine tendons: thenar wasting, ape hand, lateral 3.5 digit numbness.' },
      { term: 'Ape hand', def: 'the wasted-thenar, unopposable-thumb posture of a median motor loss — the thumb lies in the plane of the palm.' },
      { term: 'Froment\u2019s sign', def: 'thumb interphalangeal flexion while pinching paper: median flexor pollicis longus substituting for a dead ulnar adductor pollicis.' },
      { term: 'Ulnar paradox', def: 'a HIGHER ulnar lesion claws LESS, because flexor digitorum profundus dies with it and unclaws the interphalangeal flexion.' },
    ] },
    { kind: 'heading', text: 'The Hand\u2019s Sensory Census and the Exam Register' },
    { kind: 'para', text: 'Every register so far carried a sensory column, and the columns assemble into one map worth holding cold: the hand\u2019s sensory census. On the PALMAR surface the median nerve serves the LATERAL 3.5 digits — thumb, index, middle, and the lateral half of the ring — while the ulnar nerve serves the MEDIAL 1.5 digits — the medial half of the ring and the little finger whole. Together the two long registers cover 3.5 + 1.5 = 5.0 digits: the entire palmar hand, priced between two nerves with one dashed line through the ring finger. The radial nerve books no palmar strip at all; its register is DORSAL — the first web space, the small wedge of skin between thumb and index on the back of the hand — which is why the wrist drop\u2019s numb patch is so small and so diagnostic. Figure 4 draws the census; the table below books all five registers in one grid.' },
    { kind: 'para', text: 'Rehearse the census in both directions, because examiners run it both ways. Forward: name the register, name the territory — median at the tunnel, lateral 3.5; ulnar at the elbow, medial 1.5; radial at the groove, dorsal first web space. Backward: name the numb patch, name the nerve — a numb little finger is ulnar, a numb thenar pad with wasted muscle is median IN the tunnel, a numb dorsal wedge is radial. The backward direction is the ward\u2019s direction and the viva\u2019s: a sensory map is only useful when a patch of skin can be read back to its level. And note what the census forbids: no single nerve\u2019s loss numbs the WHOLE hand, so a stem claiming total hand numbness from one register is mispriced by definition.' },
    { kind: 'table', caption: 'The five registers priced in one grid — level, register, posture, the lost muscles, and the rider that nails the diagnosis', head: ['Lesion level', 'Named register', 'The posture priced', 'The lost muscles', 'The rider'], rows: [
      ['upper trunk (C5 + C6)', 'Erb\u2019s palsy', 'waiter\u2019s tip, 5 components', 'deltoid, cuff rotators, biceps, supinator', 'birth traction; shoulder dystocia'],
      ['lower trunk (C8 + T1)', 'Klumpke\u2019s palsy', 'the claw hand', 'intrinsic muscles of the hand', 'Horner\u2019s rider via T1 sympathetics'],
      ['radial nerve at the spiral groove', 'Saturday-night palsy', 'wrist drop', 'wrist + finger extensors, brachioradialis', 'triceps spared: branches leave before the groove'],
      ['median nerve at the carpal tunnel', 'carpal tunnel syndrome', 'the ape hand, thenar wasting', 'thenar muscles (opponens among them)', 'palmar cutaneous escape spares thenar skin'],
      ['ulnar nerve at the elbow', 'cubital tunnel, the funny bone', 'claw of digits 4-5', 'interossei, medial lumbricals, adductor pollicis', 'Froment\u2019s sign; paradox: high claws less'],
    ] },
    { kind: 'figure', caption: 'Figure 4 · The hand\u2019s sensory territories in palmar view: median 3.5 and ulnar 1.5 split the palm, and the radial wedge keeps a dorsal first web space.', svg: anat2CFig4({ aria: 'A palmar view of the right hand with the median territory shaded over the thumb, index, middle and lateral half of the ring, the ulnar territory shaded over the medial half of the ring and little finger, and a note that the radial register is the dorsal first web space.' }) },
    { kind: 'formula', name: 'The hand\u2019s sensory census', latex: '3.5 + 1.5 = 5.0', note: 'median lateral 3.5 digits + ulnar medial 1.5 digits cover the whole palmar hand; the radial nerve\u2019s dorsal first web space is a separate dorsal register.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner', text: 'This lesson is the NEET PG and FMGE register at its densest: one-line stems that give the posture and ask for the level, or the level and ask for the posture — Erb\u2019s upper trunk with the five-component waiter\u2019s tip, Klumpke\u2019s lower trunk with the Horner\u2019s rider, the groove-level wrist drop with triceps spared, the tunnel\u2019s palmar cutaneous escape, Froment\u2019s sign, and the ulnar paradox as a viva favourite. USMLE Step 1 stems trade in the same five registers with the sensory census as the differentiator: median 3.5 versus ulnar 1.5 decides the nerve before any muscle is named. The honest discipline every one of these papers rewards is the rule itself — level, territory, posture — because it answers stems this book has never seen as reliably as the ones it has.' },
    { kind: 'para', text: 'Rehearse the whole lesson in one breath before the question set: the four-level ladder and the level-plus-territory rule; Erb\u2019s upper trunk with its five priced components; Klumpke\u2019s lower trunk with the claw and the Horner\u2019s rider on T1\u2019s sympathetics; the groove\u2019s wrist drop with the triceps spared by geography; the tunnel\u2019s nine tendons and one nerve with the thenar escape; the funny bone\u2019s claw of digits 4 and 5 with Froment\u2019s confession and the paradox that higher claws less; and the census, 3.5 + 1.5 = 5.0, with the radial wedge on the dorsal side. That is the upper limb\u2019s accident book — 2.1\u2019s ladder and 2.2\u2019s territories converted into five named, priced, re-derivable postures.' },
    { kind: 'para', text: 'The registers also hand the chapter forward. Every corridor a nerve books — the groove against the humerus, the tunnel under the retinaculum, the groove behind the medial epicondyle — is a corridor the VESSELS share, and lesson 2.4 walks those shared corridors with the arteries: the axillary\u2019s six branches, the brachial\u2019s descent, the palmar arches that close the hand\u2019s supply. When the next lesson names a vessel\u2019s territory beside a fracture, you will already own the nerve\u2019s half of every corridor — and the habit of asking, at every named place, what dies and what survives, is the habit the whole chapter was built to install.' },
    { kind: 'quiz', title: 'Check yourself — 5 items', items: [
      { q: 'Erb\u2019s palsy is an injury of which structure, and what posture does it print?',
        options: [
          'the upper trunk (C5 + C6) — the waiter\u2019s-tip posture',
          'the lower trunk (C8 + T1) — the claw hand',
          'the posterior cord — the wrist drop',
          'the median nerve at the carpal tunnel — the ape hand',
          'the T1 root alone — Horner\u2019s syndrome with no limb deficit',
        ],
        answer: 0,
        explain: 'Erb\u2019s is the UPPER trunk\u2019s register: C5 and C6 gathered, injured by head-from-shoulder traction, printing the five-component waiter\u2019s tip — option A. The lower trunk (B) is Klumpke\u2019s register, whose posture is the claw; the posterior cord (C) is not this posture\u2019s seat, and a pure cord-level wrist drop belongs to the radial nerve, not the cord as a whole; the median at the tunnel (D) prints the ape hand with thenar wasting; and the T1 root alone (E) is the Horner\u2019s RIDER — in Klumpke\u2019s it accompanies a limb deficit, it does not stand alone.' },
      { q: 'In a radial nerve lesion at the spiral groove, why is elbow extension usually preserved?',
        options: [
          'the triceps is supplied by the axillary nerve',
          'the triceps has no nerve supply to lose',
          'elbow extension is a median-nerve function',
          'groove-level lesions spare every muscle they touch',
          'the triceps\u2019 radial branches leave the nerve BEFORE the groove, proximal to the injured segment',
        ],
        answer: 4,
        explain: 'The sparing is geography: the branches to triceps depart the radial nerve before it lies on the groove, so a groove-level lesion falls distal to them — option E. Option A is wrong because the triceps is radial-supplied (the axillary nerve serves deltoid and teres minor); B denies the real supply; C misroutes elbow extension to the median nerve, whose loss wastes the thenar eminence and claws nothing at the elbow; and D is a hollow claim — the groove lesion does spare the triceps, but for a named anatomical reason, not a general mercy.' },
      { q: 'The palmar cutaneous branch of the median nerve matters in carpal-tunnel diagnosis because:',
        options: [
          'it supplies the thenar muscles that waste',
          'it leaves the median nerve BEFORE the tunnel, so thenar SKIN may keep sensation while thenar MUSCLES waste',
          'it passes under the flexor retinaculum with the nerve and is compressed first',
          'it supplies the medial 1.5 digits',
          'it carries the motor fibres to the lumbricals',
        ],
        answer: 1,
        explain: 'The escape is the point: the palmar cutaneous branch departs proximal to the tunnel and rides OVER the retinaculum, so a lesion inside the tunnel cannot touch it — thenar skin stays sensate while the thenar muscles, served by branches inside the tunnel, waste — option B. Option A confuses it with the motor branches, which are exactly what the tunnel squeezes; C reverses the geography, for this branch does NOT pass under the retinaculum; D is the ulnar nerve\u2019s territory; and E misassigns the lumbricals\u2019 motor supply to a cutaneous branch.' },
      { q: 'The ulnar paradox states that:',
        options: [
          'a higher ulnar lesion claws more severely',
          'claw severity is identical at every lesion height',
          'a higher (proximal) ulnar lesion claws LESS — the denervated flexor digitorum profundus unclaws the fingers',
          'the ulnar nerve carries no motor fibres to the forearm',
          'Horner\u2019s syndrome accompanies every ulnar lesion',
        ],
        answer: 2,
        explain: 'The paradox is real and mechanism-priced: a HIGH lesion kills the profundus\u2019 ulnar half along with the intrinsics, so the interphalangeal flexion drive is lost and the claw comes out milder — option C. Option A states the naive expectation the paradox corrects; B denies the graded severity that the mechanism predicts; D is false because the ulnar nerve supplies flexor carpi ulnaris and the medial profundus in the forearm; and E inflates the Horner\u2019s rider, which belongs to Klumpke\u2019s LOWER-TRUNK lesion via T1 sympathetics, not to every ulnar injury.' },
      { q: 'In the hand\u2019s sensory census, the median and ulnar registers together cover:',
        options: [
          '2.5 + 2.5 = 5 digits, split at the middle finger\u2019s tip',
          '4 + 1 = 5 digits, the ulnar keeping the little finger alone',
          '3 + 2 = 5 digits, split evenly between ring-finger halves',
          'the whole hand with no radial contribution anywhere',
          '3.5 median + 1.5 ulnar = 5.0 palmar digits, with the radial nerve\u2019s dorsal first web space as a separate dorsal register',
        ],
        answer: 4,
        explain: 'The census is exact: median 3.5 (thumb, index, middle, lateral half of ring) + ulnar 1.5 (medial half of ring, little whole) = 5.0 palmar digits, and the radial nerve\u2019s strip is the DORSAL first web space — option E. Option A invents an even split and the wrong dividing digit; B gives the ulnar a full digit too many (the ring\u2019s medial half is the honest share); C misprices both territories and doubles the ring; and D overreaches because the radial wedge IS a radial contribution — dorsal, small, and diagnostically precious.' },
    ] },
    { kind: 'exercises', title: 'Drills — pricing the registers', sets: [
      { level: 'L1', questions: [
        { q: 'Name the four lesion levels of the plexus ladder, and state the rule that turns a level into a named posture.',
          solution: [
            'Setup: the ladder offers four honest addresses for a lesion to land on.',
            'The levels: ROOT (C5 to T1), TRUNK (upper, middle, lower), CORD (lateral, posterior, medial), TERMINAL BRANCH (musculocutaneous, axillary, radial, median, ulnar).',
            'Now, the rule runs in one order: diagnose the LEVEL, read the TERRITORY from the territory map, then name the POSTURE.',
            'So, the posture is nothing mysterious — it is the surviving muscles pulling against the silenced ones.',
            'Hence: root, trunk, cord, terminal branch — level plus territory, read as posture.',
          ],
          answer: 'root, trunk, cord, terminal branch; level + territory, read as posture' },
        { q: 'Recite the five components of the waiter\u2019s-tip posture in order, and say which register each is priced to.',
          solution: [
            'Setup: the components follow the lost nerves, so derive rather than recite.',
            'Now: arm ADDUCTED — deltoid via the axillary nerve lost; arm INTERNALLY ROTATED — infraspinatus and teres minor lost.',
            'Next: elbow EXTENDED — biceps and brachialis via the musculocutaneous nerve lost; forearm PRONATED — the supination pair, biceps plus supinator, lost.',
            'Then: wrist FLEXED — the C5-C6 radial extensors weakened, and gravity wins the hand.',
            'Check, the census: exactly five components, one posture.',
            'Hence: adducted, internally rotated, extended, pronated, flexed — the waiter\u2019s tip of one upper-trunk lesion.',
          ],
          answer: 'arm adducted, arm internally rotated, elbow extended, forearm pronated, wrist flexed' },
      ] },
      { level: 'L2', questions: [
        { q: 'State the hand\u2019s sensory census: how many digits do the median and ulnar registers serve on the palm, and where does the radial nerve keep its strip?',
          solution: [
            'Setup: the palm is priced between the two long registers.',
            'Now, the median serves the LATERAL 3.5 digits — thumb, index, middle, and the lateral half of the ring.',
            'So, the ulnar serves the MEDIAL 1.5 digits — the medial half of the ring and the little finger whole.',
            'Check, the sum: 3.5 + 1.5 = 5.0 — the whole palmar hand covered by two nerves.',
            'The radial books no palmar strip: its register is the DORSAL first web space.',
            'Hence: median 3.5 + ulnar 1.5 = 5.0, with the radial wedge dorsal and separate.',
          ],
          answer: 'median 3.5 + ulnar 1.5 = 5.0 palmar digits; radial = dorsal first web space',
          figures: [{ caption: 'The sensory-loss fraction map: five digit segments split at the ring finger — median 3.5, ulnar 1.5, sum 5.0.', svg: anat2CSF3({ aria: 'A strip of five digits, thumb to little finger, shaded with the median register over the thumb, index, middle and lateral half of the ring and the ulnar register over the medial half of the ring and little finger, captioned three point five plus one point five equals five point zero.' }) }] },
        { q: 'Name the level, the posture, and the possible rider of Klumpke\u2019s palsy, with the mechanism of the rider.',
          solution: [
            'Setup: Klumpke\u2019s sits at the bottom of the ladder.',
            'Now, the level: the LOWER trunk — C8 plus T1 — injured by upward traction on the arm.',
            'So, the posture: the CLAW HAND, the intrinsic muscles of the hand silenced by the loss.',
            'Next, the rider: the T1 root carries preganglionic sympathetic fibres, so Horner\u2019s syndrome — ptosis, miosis, anhidrosis — may join the claw on the same side.',
            'Hence: lower trunk C8 + T1; claw hand; Horner\u2019s rider via T1\u2019s sympathetics.',
          ],
          answer: 'lower trunk (C8 + T1): claw hand, with Horner\u2019s syndrome possible via T1 sympathetic fibres' },
        { q: 'Count the carpal tunnel\u2019s tenants, naming each group, and state which tenant suffers when the tunnel crowds.',
          solution: [
            'Setup: the tunnel is a census before it is a syndrome.',
            'Now, the count: 4 tendons of flexor digitorum superficialis + 4 of flexor digitorum profundus + 1 flexor pollicis longus = 9 tendons.',
            'So, the tenth tenant: the median nerve — 9 tendons + 1 nerve = 10 structures under one roof.',
            'Check, the sufferer: the nerve is the softest tenant, so crowding squeezes it first — thenar wasting and lateral 3.5 digit numbness follow.',
            'Hence: 9 tendons (4 FDS + 4 FDP + FPL) + 1 median nerve = 10; the nerve pays.',
          ],
          answer: '9 tendons (4 FDS + 4 FDP + 1 FPL) + 1 median nerve = 10; the median nerve is the squeezed tenant' },
      ] },
      { level: 'L3', questions: [
        { q: 'Given only "upper trunk lesion", derive all five components of the posture the patient will print.',
          solution: [
            'Setup: apply the rule — level, territory, posture.',
            'Now, the territory read off C5 + C6: axillary (deltoid), suprascapular (infraspinatus), musculocutaneous (biceps, brachialis), and the C5-C6 radial extensors.',
            'So, the losses assemble: no abduction, no lateral rotation, no elbow flexion, no supination, weak wrist extension.',
            'Check, each component is forced: adducted and internally rotated, elbow extended, forearm pronated, wrist flexed — five, no more, no less.',
            'Hence: the waiter\u2019s-tip posture, derived from the level rather than memorised.',
          ],
          answer: 'arm adducted, internally rotated; elbow extended; forearm pronated; wrist flexed — the waiter\u2019s tip',
          figures: [{ caption: 'The level-to-posture deduction map: the upper trunk\u2019s lost registers assemble the five components in three rows.', svg: anat2CSF1({ aria: 'A three-row deduction map: the upper trunk level leads to the lost muscles and then to the posture components of adduction, internal rotation, elbow extension, forearm pronation and wrist flexion.' }) }] },
        { q: 'A patient has a wrist drop but full elbow extension. Localise the lesion, and explain the anatomy that lets the triceps survive.',
          solution: [
            'Setup: wrist drop with a strong triceps is a localising pair, not a contradiction.',
            'Now, the triceps\u2019 radial branches leave the nerve BEFORE it enters the spiral groove.',
            'So, a groove-level lesion falls distal to those branches: the wrist and finger extensors die, the triceps lives.',
            'Check, the alternatives: an axillary-level lesion would take the triceps too, and a forearm-level lesion would spare the dorsal sensory wedge — neither fits.',
            'Hence: radial nerve at the spiral groove — wrist drop with triceps spared by geography.',
          ],
          answer: 'radial nerve at the spiral groove; the triceps branches leave proximal to the groove, so elbow extension survives' },
        { q: 'In carpal tunnel syndrome the thenar muscles waste, yet the skin over them may keep its sensation. Explain the escape that permits this.',
          solution: [
            'Setup: the divergence is between a muscle territory and a skin territory.',
            'Now, the palmar cutaneous branch leaves the median nerve BEFORE the tunnel and passes OVER the flexor retinaculum.',
            'So, a lesion IN the tunnel cannot touch it: the thenar SKIN keeps its sensation while the thenar MUSCLES, served by branches inside the tunnel, waste.',
            'Check, the diagnostic use: spared thenar skin plus wasted thenar muscle argues the lesion is IN the tunnel, not proximal to it.',
            'Hence: the palmar cutaneous escape — skin spared, muscle wasted, level pinned.',
          ],
          answer: 'the palmar cutaneous branch leaves the nerve before the tunnel and passes over the retinaculum, sparing thenar skin while thenar muscles waste' },
      ] },
      { level: 'L4', questions: [
        { q: 'A patient wakes with a wrist that will not extend, elbow extension full, and a numb patch on the dorsal first web space. Name the register, the level, and the mechanism.',
          solution: [
            'Setup: three findings, one level — run the rule.',
            'Now, the wrist drop prices the extensor compartment; the strong triceps prices the lesion BELOW the triceps branches.',
            'So, the level: the spiral groove of the humerus, where the radial nerve lies against bone.',
            'Next, the mechanism: hours of compression — the arm draped over a chair back in the classic story — bruised the nerve where it hugs the groove.',
            'Check, the wedge: dorsal first-web-space numbness is the radial sensory territory, corroborating the level exactly.',
            'Hence: Saturday-night palsy — a groove-level radial compression, triceps spared, wedge numb.',
          ],
          answer: 'Saturday-night palsy: radial compression at the spiral groove; triceps spared; dorsal first web space numb',
          figures: [{ caption: 'Wrist drop against the normal extended wrist: the extensors hold the line on one side, gravity wins on the other.', svg: anat2CSF4({ aria: 'Two forearm sketches side by side: the normal wrist held extended by its extensors, and the wrist drop where the hand falls into flexion, with a note that the triceps branches leave the nerve before the groove.' }) }] },
        { q: 'Contrast Erb\u2019s and Klumpke\u2019s palsies in level, mechanism, and posture, in three lines each.',
          solution: [
            'Setup: the two trunk palsies mirror each other across the ladder.',
            'Now, Erb\u2019s: UPPER trunk C5 + C6; traction pulling the head from the shoulder — birth traction, shoulder dystocia; the waiter\u2019s-tip posture.',
            'Next, Klumpke\u2019s: LOWER trunk C8 + T1; traction pulling the arm upward; the claw hand of silenced intrinsics.',
            'So, the rider separates them further: Klumpke\u2019s may add Horner\u2019s syndrome via T1 sympathetics; Erb\u2019s prices the shoulder and elbow instead.',
            'Hence: upper versus lower trunk — opposite tractions, opposite ends of the limb, opposite postures.',
          ],
          answer: 'Erb\u2019s: upper trunk C5-C6, head-from-shoulder traction, waiter\u2019s tip; Klumpke\u2019s: lower trunk C8-T1, upward traction, claw + possible Horner\u2019s' },
        { q: 'Distinguish the ape hand from the claw hand by nerve, posture, digits, and the eminence involved.',
          solution: [
            'Setup: two hand postures, two registers, one comparison.',
            'Now, the ape hand: MEDIAN nerve at the carpal tunnel; the thenar eminence wastes; the thumb drifts into the palm plane, opposition lost.',
            'Next, the claw hand: ULNAR nerve at the elbow; digits 4 and 5 claw — metacarpophalangeal hyperextension with interphalangeal flexion; the hypothenar side and interossei waste.',
            'So, the sensory lines split them: median numbs the lateral 3.5 digits; ulnar numbs the medial 1.5.',
            'Hence: ape hand = median, thumb, thenar; claw = ulnar, digits 4-5, interossei.',
          ],
          answer: 'ape hand: median, thenar wasting, thumb in the palm plane; claw: ulnar, digits 4-5, MCP hyperextension + IP flexion' },
      ] },
      { level: 'L5', questions: [
        { q: 'State the ulnar paradox, and derive it from the fate of flexor digitorum profundus in high versus low lesions.',
          solution: [
            'Setup: the paradox compares claw severity at two lesion heights.',
            'Now, a LOW lesion (at the wrist) kills the intrinsics but spares the profundus in the forearm: interphalangeal flexion persists, unopposed — a SEVERE claw.',
            'Next, a HIGH lesion (above the forearm) kills the profundus\u2019 ulnar half too: the interphalangeal flexion drive dies with the intrinsics — a MILDER claw.',
            'So, severity runs OPPOSITE to height: higher lesion, milder claw (2 falls to 1).',
            'Check, the mechanism name: the denervated profundus unclaws the fingers a lower lesion leaves flexed.',
            'Hence: the ulnar paradox — high lesion, milder claw, priced by the dying profundus.',
          ],
          answer: 'higher ulnar lesion claws less: flexor digitorum profundus dies with the high lesion, removing the IP flexion that makes the low lesion\u2019s claw severe',
          figures: [{ caption: 'The ulnar paradox in two panels: the low lesion\u2019s surviving profundus drives a severe claw; the high lesion\u2019s dead profundus unclaws it.', svg: anat2CSF2({ aria: 'Two panels comparing a low ulnar lesion at the elbow where the flexor digitorum profundus survives and the claw is severe, with a high lesion above the forearm where the profundus is denervated and the claw is mild.' }) }] },
        { q: 'Describe Froment\u2019s sign: the test, the substitution it exposes, and the register it confirms.',
          solution: [
            'Setup: a paper pinch — thumb and radial index — with one instruction: hold it as I pull.',
            'Now, holding the thumb ADDUCTED is adductor pollicis\u2019 job, and adductor pollicis is ulnar-served.',
            'So, in an ulnar register loss the thumb\u2019s hold fails, and flexor pollicis longus — median-served — cheats by flexing the thumb\u2019s interphalangeal joint.',
            'Check, the visible confession: thumb-tip flexion during the pinch IS the positive sign.',
            'Hence: Froment\u2019s positive confirms the ulnar motor loss — claw of digits 4-5 with medial 1.5 numbness beside it.',
          ],
          answer: 'Froment\u2019s sign: thumb interphalangeal flexion substituting for the dead ulnar adductor pollicis during a paper pinch' },
      ] },
      { level: 'L6', questions: [
        { q: 'Build the full diagnostic algorithm as one chain, then apply it to an unseen case: a claw hand whose little finger is numb and whose pupil is small on the same side.',
          solution: [
            'Setup: the chain is level, then territory, then posture — always in that order.',
            'Now, the claw prices the intrinsics (the ulnar register); the numb little finger prices the medial 1.5 (ulnar sensory).',
            'Next, the small pupil is Horner\u2019s — a T1 sympathetic rider — and T1 rides the LOWER trunk.',
            'So, the case assembles: lower trunk (C8 + T1) lesion — Klumpke\u2019s palsy with the Horner\u2019s rider.',
            'Check, the honest caution: Horner\u2019s with a limb deficit demands the deeper seat be investigated, not merely named.',
            'Hence: level (lower trunk) + territory (intrinsics + medial 1.5) + rider (T1 sympathetics) = Klumpke\u2019s with Horner\u2019s.',
          ],
          answer: 'Klumpke\u2019s palsy: lower trunk C8-T1 lesion with Horner\u2019s syndrome from the T1 sympathetic rider' },
        { q: 'Synthesise: why does the level-plus-territory rule outperform a memorised list? Answer by deriving Erb\u2019s five components AND the sensory census from first principles, in one chain.',
          solution: [
            'Setup: a list is a record of past answers; a rule generates new ones.',
            'Now, the rule\u2019s first half: the upper trunk = C5 + C6, so everything those roots serve is priced at once — deltoid, rotators, flexors, supinators, extensors.',
            'So, the five components fall out mechanically: adducted, internally rotated, extended, pronated, flexed.',
            'Next, the rule\u2019s second half: the sensory census prices the palm by the same logic — median 3.5, ulnar 1.5, sum 5.0, radial dorsal.',
            'Check, the generative test: an unseen stem gives a level and a patch of numbness, and the rule assembles the answer the list never memorised.',
            'Hence: the rule prices every register in this lesson from two primitives — the ladder and the map — which is why the chapter taught them first.',
          ],
          answer: 'the rule generates every posture and census from level + territory; lists only recall — the rule derives' },
      ] },
    ] },
  ],
}

export const lessonAnat204: Lesson = {
  id: 'anat-the-vascular-register-named',
  number: '2.4',
  title: 'The Vascular Register Named',
  concepts: [
    'axillary artery branches',
    'brachial artery',
    'cubital fossa',
    'cephalic vein',
    'basilic vein',
    'median cubital vein',
  ],
  objectives: [
    'Name the six axillary branches in the 1-2-3 ladder behind pectoralis minor and say which part gives each.',
    'Trace the brachial artery from the lower border of teres major to its cubital bifurcation into radial and ulnar terminals.',
    'Use the pressure-point rule to explain how the brachial artery is compressed against the humerus shaft on the medial arm.',
    'Distinguish the cephalic and basilic vein majors and the fascia-tethered median cubital crossing at the venipuncture register.',
    'Walk the limb’s whole venous return from the dorsal arch to the axillary-into-subclavian handover at the first rib.',
  ],
  prerequisites: ['anat-the-compartment-and-territory-honesty'],
  blocks: [
    { kind: 'heading', text: 'Why the Vascular Register: the Sleeves Carry Pipes Too' },
    { kind: 'para', text: 'Lesson 2.2 walked the upper limb’s compartments and priced their territories: each sleeve of fascia carried nerves with a fixed address, and every nerve lesion was diagnosed by level plus territory. The same sleeves carry the pipes. A principal artery runs the length of each compartment under the fascia its nerve shares, and two vein families drain the limb — a superficial set lying in the fat beneath the skin, and a deep set of companions that ride the arteries pairwise. The vascular register is therefore not a new map to memorise but the old map read in different ink: where 2.2 asked which nerve pierces which septum, 2.4 asks which artery hugs which bone and which vein crosses which fossa. The register pays out the way the plexus did: name the pipe, name its border, count its branches, and the clinical consequence prices itself without further effort.' },
    { kind: 'para', text: 'The pipes also change names at fixed borders, exactly as the plexus did. The subclavian artery becomes the axillary artery at the lateral border of the first rib; the axillary becomes the brachial at the lower border of the teres major; the brachial descends the medial arm and ends in the cubital fossa by bifurcating into the radial and ulnar arteries — 2 terminals, no more. Learn the borders and the census follows on its own: 3 named arterial segments from rib 1 to the elbow crease, then the forearm split. Every branch rule in this lesson counts aloud, because in an exam hall an uncounted list is an unearned mark. The same discipline governs the veins, and by the final section one border-list will price both families at once.' },
    { kind: 'callout', tone: 'insight', title: 'One tube, three names', text: 'The limb’s main arterial pipe is a single continuous tube that changes labels at borders you already own from lesson 2.2: subclavian to axillary at rib 1, axillary to brachial at teres major’s lower border, brachial to radial plus ulnar in the cubital fossa. When a question renames the vessel, find the border first — the anatomy does not change, only the address does. The border-list also gives triage: name the segment and you know which branches ride it before any diagram is opened. That is the register’s triage, and it is the habit the drills below rehearse.' },
    { kind: 'heading', text: 'The Axillary Artery’s 1-2-3 Ladder Behind Pectoralis Minor' },
    { kind: 'para', text: 'Behind pectoralis minor the axillary artery is boxed into 3 parts by that muscle’s two borders: everything above the upper border of pectoralis minor is the first part, everything behind the muscle is the second, and everything below the lower border down to teres major is the third. The branches climb the same ladder — 1, then 2, then 3 — 6 named branches in all. The first part gives the supreme thoracic alone. The second part gives the thoracoacromial and the lateral thoracic. The third part gives the subscapular with the anterior circumflex humeral and the posterior circumflex humeral. 1 + 2 + 3 = 6, and the ladder is the whole register. The borders also explain the axillary’s clinical feel: the artery is most accessible where it is least guarded, which is exactly where it carries most.' },
    {
      kind: 'derivation',
      title: 'The 1-2-3 ladder, derived',
      statement:
        'Derive the branch census from the borders instead of memorizing it: pectoralis minor’s two edges cut the artery into 3 parts, and each part’s branch count climbs the ladder.',
      steps: [
        { label: 'Cut with the borders', explanation: 'The upper border of pectoralis minor ends the first part, the muscle’s back is the second, the lower border down to teres major is the third — 3 parts by 2 edges.' },
        { label: 'Climb the ladder', explanation: 'Part 1 gives 1 branch (supreme thoracic); part 2 gives 2 (thoracoacromial + lateral thoracic); part 3 gives 3 (subscapular + anterior circumflex humeral + posterior circumflex humeral).' },
        { label: 'Total the census', explanation: '1 + 2 + 3 = 6 named branches, and every one of the 6 sits on exactly one part of the ladder — nothing double-counted, nothing missing.' },
        { label: 'Price the pattern', explanation: 'The third part’s 3 branches are the shoulder’s surgeons’ register — both circumflex vessels hug the humeral neck — which is why the ladder’s last rung carries the surgical territory.' },
      ],
      result: '3 parts behind pectoralis minor, branches climbing 1 → 2 → 3, six named branches in all.',
    },
    {
      kind: 'formula',
      name: 'The axillary branch ladder',
      latex: '1 + 2 + 3 = 6',
      note: 'Six branches in the 1-2-3 ladder behind pectoralis minor; the borders give the parts, the parts give the counts.',
    },
    { kind: 'para', text: 'The ladder is priced, not decorative. The first part’s single branch makes it the easiest segment to identify on a diagram: one vessel, the supreme thoracic, drifting to the first two intercostal spaces along the chest wall. The second part’s pair hems the muscle that divides the artery — the thoracoacromial pierces the clavipectoral fascia to crown the pectoralis minor, while the lateral thoracic follows the muscle’s lower border to the breast and serratus anterior territory. Because the branches sit in the same planes as the parts, a wrong branch count is almost always a wrong part boundary, which is why the exam hall asks the ladder rather than a bare list. Notice how the names do double duty: thoracoacromial announces the territories it crowns, lateral thoracic announces the wall it follows, and the circumflex pair announces the neck it wraps — the nomenclature is a compass, not a memory tax.' },
    { kind: 'para', text: 'Reading the ladder clinically: the supreme thoracic drifts medially to the first two intercostal spaces and is forgotten until an axillary dissection strips the chest wall. The thoracoacromial pierces the clavipectoral fascia and radiates to the pectoral, acromial, clavicular and deltoid territories — the artery a breast or shoulder approach must anticipate. The lateral thoracic rides pectoralis minor’s lower border to the breast and the serratus anterior plane. The subscapular, the largest of the six, follows the lower border of the subscapularis toward the scapula, and the circumflex pair wraps the surgical neck of the humerus, completing a collateral circle around the shoulder that lesson 2.2’s rotator cuff leans on. When a question hands you a named branch and asks for its part, walk the ladder in your head rather than guessing: three steps, six names, no second pass needed.' },
    { kind: 'figure', caption: 'Figure 1 · The axillary artery’s 1-2-3 ladder behind pectoralis minor: 3 parts, 6 named branches, each branch in exactly one part.', svg: anat2DFig1({ aria: 'The axillary artery ladder: three parts behind pectoralis minor with six branches grouped one, two, three, ending at one plus two plus three equals six' }) },
    { kind: 'para', text: 'The third part is the surgical part, and the price is worth stating. It carries 3 of the 6 branches — more than both other parts combined — it is the longest segment exposed in an axillary approach, and its circumflex humerals hug the surgical neck, the fracture zone of the proximal humerus. A surgeon entering the axilla therefore counts the third part’s three branches first, then works back up the ladder; a student reversing the walk from first part to third is memorising in the safe direction, from one to three. The nickname also carries into practice: in axillary approaches the third part’s branches are sought first precisely because they are the ones a careless instrument is most likely to meet.' },
    { kind: 'heading', text: 'The Brachial Artery Down the Medial Arm: the Pressure-Point Arithmetic' },
    { kind: 'para', text: 'At teres major’s lower border the axillary register closes and the brachial opens. The artery descends the medial arm inside the anterior-compartment sleeve you met in 2.2 — the same fascial roof over the biceps, the same medial intermuscular septum behind it — and it runs the whole length of the arm before ending in the cubital fossa by bifurcating into the radial and ulnar arteries. Exactly 2 terminals. The median nerve of 2.2 rides with it, crossing from lateral to medial as the pipe descends, which is why the nerve’s address is quoted with the artery’s at every level of the arm. The sleeve also explains the surgery: open the medial arm and the pipe, the nerve and the basilic’s deep join all arrive in one field, so the register from 2.2 becomes the operator’s checklist as much as the student’s.' },
    { kind: 'figure', caption: 'Figure 2 · The brachial artery’s course: from the lower border of teres major, medial to the humerus, to the cubital bifurcation into radial and ulnar terminals.', svg: anat2DFig2({ aria: 'The brachial artery descending the medial arm beside the humerus shaft with a marked pressure point and a bifurcation in the cubital fossa into radial and ulnar arteries' }) },
    { kind: 'para', text: 'The pressure point is arithmetic, not lore. On the medial arm the artery hugs the humerus shaft; the bone is rigid and will not yield; a thumb pressed into the medial groove therefore flattens the pipe against the wall behind it. The artery that hugs the bone is the one you can squeeze against it — the same logic prices every arterial hug-point in the body. And the same medial course explains the exam-room consequence before we draw it: the pipe that ends in the cubital fossa is the one a blood-pressure cuff and stethoscope interrogate, medial to the biceps tendon. Compression is a temporary manoeuvre — the collateral circles the ladder built buy the limb its minutes — but in the first-aid bay it is the difference between a story and a capability.' },
    { kind: 'callout', tone: 'warn', title: 'Count the part before you count the branch', text: 'The commonest ladder error is handing the thoracoacromial to the first part, or the subscapular to the second. Fix the borders first: pectoralis minor’s upper border ends the first part, its lower border ends the second. Once the parts are placed the ladder locks — 1 + 2 + 3 = 6 — and each named branch sits in exactly one part, with no branch left over and no part left empty. The discipline costs one breath and saves the mark: borders, then parts, then branches, in that order. One breath, one order, one mark saved.' },
    { kind: 'terms', items: [
      { term: 'axillary artery', def: 'The artery of the axilla, from the lateral border of the first rib to the lower border of teres major; pectoralis minor divides it into 3 parts carrying 6 branches in the 1-2-3 ladder.' },
      { term: 'brachial artery', def: 'The arm’s main pipe, from teres major’s lower border to the cubital fossa, ending by bifurcation into the radial and ulnar arteries; compressible against the humerus shaft — the limb’s pressure point.' },
      { term: 'teres major', def: 'The muscle whose lower border hands the pipe from axillary to brachial — one of the fixed borders of the vascular register.' },
      { term: 'cubital fossa', def: 'The elbow’s triangle where the brachial artery bifurcates, where the BP cuff’s listening point sits medial to the biceps tendon, and where the median cubital vein crosses.' },
      { term: 'venae comitantes', def: 'The deep veins that ride each named artery as a pair, named for the artery they accompany; the deep half of the limb’s venous return.' },
    ] },
    { kind: 'table', caption: 'The axillary ladder at a glance', head: ['Part', 'Position vs pectoralis minor', 'Branches', 'Count'], rows: [
      ['First', 'above the upper border', 'supreme thoracic', '1'],
      ['Second', 'behind the muscle', 'thoracoacromial · lateral thoracic', '2'],
      ['Third', 'below the lower border', 'subscapular · anterior circumflex humeral · posterior circumflex humeral', '3'],
      ['Total', 'one ladder, two borders', 'six named branches', '1 + 2 + 3 = 6'],
    ] },
    { kind: 'heading', text: 'The Two Vein Majors and the Tethered Crossing' },
    { kind: 'para', text: 'Turn the register over and the veins run their own two-family census. The superficial family has exactly 2 majors, one per border of the forearm and arm: the cephalic climbs the lateral side, crosses the anatomical snuff-box territory and finally climbs the deltopectoral groove — the cleft between deltoid and pectoralis major — to pierce the clavipectoral fascia and reach the axillary vein. The basilic climbs the medial side, then dives through the deep fascia about mid-arm to join the brachial veins and help form the axillary vein from below. Lateral major to the groove, medial major to the deep join: the borders price the veins as surely as they priced the arteries. The two majors are also the limb’s teaching pair: learn their borders and every venous question collapses into laterality — which side, which groove, which join.' },
    { kind: 'figure', caption: 'Figure 3 · The superficial venous map: the dorsal arch feeds both majors, the cephalic climbs laterally, the basilic medially, and the median cubital tethers them across the cubital fossa.', svg: anat2DFig3({ aria: 'The superficial venous map with a dorsal arch feeding two majors, a cephalic vein climbing laterally to the axillary vein, a basilic vein medially, and a median cubital crossing the cubital fossa' }) },
    { kind: 'para', text: 'Between the majors, at the elbow, runs the register’s most examined vessel: the median cubital vein, linking cephalic to basilic across the cubital fossa. It is not the widest vessel the limb owns, and it is not the deepest — it is chosen because it is held down. Fascia between the two majors tethers the crossing, so the vein does not roll away from a needle the way free superficial veins do. The venipuncture register is therefore a fascial fact before it is a skill fact: phlebotomists aim at the crossing because the crossing is anchored. The choice also explains the misses: a vein approached where it runs free rolls, collapses or scatters, while the tethered crossing holds its ground — fixation, not width, is the register’s criterion.' },
    { kind: 'para', text: 'The deep family completes the map. The venae comitantes ride the arteries as pairs — 2 companions per named artery, named for the artery they accompany — so the brachial artery carries its own paired veins up the medial arm, and the forearm’s radial and ulnar pipes carry theirs. Where the basilic dives to meet the brachial pair, the superficial and deep families merge and the axillary vein is born. Name the pattern and resist inventing totals: the pattern is two companions per artery, repeated along the whole arterial tree. The pattern also keeps the deep return honest under load: every arterial pulse you learn in this lesson carries its paired drain, so the two families are learned in one pass rather than two. Learn the pattern once and every deep vein of the limb is named for free: brachial veins, radial veins, ulnar veins — companions all, riding their arteries in pairs.' },
    { kind: 'para', text: 'Keep the planes separate as the map deepens. The superficial majors ride in the fat above the deep fascia, the venae comitantes ride below it beside their arteries, and the two families trade only at fixed exchanges: the basilic’s dive at mid-arm, the cephalic’s pierce at the clavipectoral fascia, and the median cubital’s tether at the fossa. Three exchanges, and each is an exam fact precisely because each is a fascial fact — the fascia decides where blood may change families, and therefore where the registers of access and compression may be practised.' },
    { kind: 'terms', items: [
      { term: 'cephalic vein', def: 'The lateral superficial major: climbs the lateral border territory up the deltopectoral groove, pierces the clavipectoral fascia, and joins the axillary vein.' },
      { term: 'basilic vein', def: 'The medial superficial major: climbs the medial side, dives through the deep fascia about mid-arm, and joins the brachial venae comitantes to form the axillary vein.' },
      { term: 'median cubital vein', def: 'The tethered crossing linking the two majors across the cubital fossa — the venipuncture register, fixed by fascia so it cannot roll from a needle.' },
      { term: 'dorsal venous arch', def: 'The hand’s venous collector on the dorsum, draining into both majors: cephalic laterally, basilic medially.' },
      { term: 'deltopectoral groove', def: 'The cleft between deltoid and pectoralis major that the cephalic vein climbs to reach the axillary vein.' },
      { term: 'bicipital aponeurosis', def: 'The aponeurosis passing from the biceps tendon medially across the fossa, roofing the brachial artery beneath the venipuncture plane.' },
    ] },
    { kind: 'heading', text: 'The Exam Room, Drawn as Anatomy: the Cuff and the Crossing' },
    { kind: 'para', text: 'Every blood-pressure reading in every clinic is the pressure point rehearsed with instruments. The cuff wraps the arm and squeezes everything beneath it, artery included; the stethoscope is placed over the brachial artery medial to the biceps tendon in the cubital fossa, because that is where the pipe runs closest to the surface before it splits. Inflate until the pulse sound dies, deflate slowly, and the artery’s reappearance is heard as the reading. The stethoscope hears the artery, not the vein: the reading is arterial by design, which is why the cuff’s squeeze targets the deep pipe. Nothing in the manoeuvre is new anatomy: the cuff is a circumferential thumb, and the listening point is the same cubital-fossa territory the venipuncture register uses one plane more superficial. That is why a misread cuff is usually a placement miss: the cuff belongs on the arm, the ear belongs medial to the tendon, and the anatomy forgives neither being guessed.' },
    { kind: 'figure', caption: 'Figure 4 · The BP register drawn as anatomy: a cuff on the arm, and the listening point over the brachial artery medial to the biceps tendon in the cubital fossa.', svg: anat2DFig4({ aria: 'A blood pressure scene drawn as anatomy with a cuff around the arm and a listening point over the brachial artery medial to the biceps tendon in the cubital fossa' }) },
    { kind: 'example', title: 'Reading a cuff the anatomist’s way', steps: [
      'Setup: a cuff is wrapped around the arm and a stethoscope is held in the cubital fossa — name the two anatomy anchors before touching any dial.',
      'Now: the cuff inflates and squeezes the brachial artery flat, silencing the flow sound, exactly as a thumb would at the pressure point but from every side at once.',
      'So: the cuff deflates slowly; when systolic pressure momentarily pushes blood past the squeezed pipe, the artery’s reappearance is heard at the listening point.',
      'Check: the listening point sits over the brachial artery medial to the biceps tendon in the cubital fossa — the same fossa that holds the bifurcation one plane deeper.',
      'Hence: a blood-pressure reading is the brachial pressure point staged with instruments, and the anatomy explains both the cuff’s place and the stethoscope’s.',
      'Check the plane: the artery sits deep beneath the bicipital aponeurosis while the median cubital sits above it, so the cuff’s squeeze and the needle’s aim never meet.',
    ], answer: 'The cuff squeezes the brachial artery and the stethoscope listens medial to the biceps tendon in the cubital fossa — every reading is the pressure point rehearsed.' },
    { kind: 'para', text: 'The two exam-room registers share the fossa and never the plane: the artery lies deep beneath the bicipital aponeurosis, the median cubital vein lies superficial above it. That layering is why a needle at the crossing and a stethoscope at the tendon do not meet, and it is why the exam hall can ask about both with a single diagram. Lateral major, medial major, tethered crossing between them, artery beneath the aponeurosis — four facts that turn the fossa into the limb’s most concentrated examination territory. Draw the fossa once from memory — majors, crossing, aponeurosis, artery — and both exam-room registers can be rebuilt from it for the rest of a career.' },
    { kind: 'heading', text: 'The Arch and the Exit: the Venous Return Walked Once' },
    { kind: 'para', text: 'Begin the whole return at the hand. On the dorsum the veins collect into the dorsal venous arch, and the arch drains into BOTH majors — cephalic laterally, basilic medially. The hand’s venous blood therefore splits at the arch, climbs one or the other major, and reunites in the axillary vein. Walk it once aloud: arch to cephalic or basilic, majors to the axillary join, basilic via the deep merge with the venae comitantes, and the axillary vein becomes the subclavian vein at the lateral border of the first rib — the exact border where the subclavian artery had handed itself to the axillary. The arch is also the limb’s most forgiving venous territory: blood may climb either major, so the return survives the loss of either channel alone.' },
    { kind: 'para', text: 'That mirror is the register’s last economy: at rib 1 the arterial pipe was renamed subclavian-into-axillary and the venous pipe is renamed axillary-into-subclavian, the same border running the handover in both directions. Every border the arteries used — rib 1, teres major, the cubital bifurcation — has a venous counterpart at the same address or its neighbourhood, so one border-list prices both families. The limb’s whole return has now been walked once, and nothing in it required a new map: only the old map read in venous ink. The walk also explains the clinical asymmetries: the superficial majors are long and reachable, so they host access; the deep companions are short and paired, so they carry the return under load; and the handover at rib 1 is the customs post every drop of returning blood must clear.' },
    { kind: 'callout', tone: 'definition', title: 'The rule the chapter prices', text: 'Arteries hug bones — compressible at their hug-points, as the brachial artery is squeezed against the humerus shaft. Veins cross joints and fossae — accessible at their crossings, as the median cubital is tethered across the cubital fossa. Hug versus cross: one line that predicts where a pipe can be squeezed and where it can be entered. It is the register’s one-sentence form, and it prices the pressure point, the venipuncture site and the cuff in a single breath. Hold it as the lesson’s one-line takeaway and the rest of the register falls into place.' },
    { kind: 'heading', text: 'The Exam Register and the Chapter’s Ledger' },
    { kind: 'para', text: 'Put both families on one rail and the ledger closes. Above: subclavian to axillary at rib 1, axillary behind pectoralis minor with its 6-branch 1-2-3 ladder, axillary to brachial at teres major, brachial to radial plus ulnar in the cubital fossa. Below: dorsal arch to cephalic and basilic, the median cubital tethered across the fossa, the basilic merging with the deep pair to form the axillary vein, and the axillary handing to the subclavian at rib 1. The upper limb has now been walked twice — nerves in 2.1 to 2.3, pipes in 2.4 — along the same sleeves, at the same borders, in the same professional census-voice. Read the rail once more and the priced rule hums beneath it: every artery on the top line has a bone behind some stretch of it, and every vein on the bottom line has a fossa or joint under some crossing of it.' },
    { kind: 'figure', caption: 'Figure 5 · The limb’s two pipe families on one rail: the arterial handovers above, the venous return below, sharing the same border addresses.', svg: anat2DFig5({ aria: 'One rail showing the arterial handovers from subclavian through axillary and brachial to radial and ulnar above, and the venous return from the dorsal arch through the majors to the subclavian below' }) },
    { kind: 'table', caption: 'The shared borders, both families priced at once', head: ['Border', 'Arterial event', 'Venous event'], rows: [
      ['lateral border of the first rib', 'subclavian becomes axillary', 'axillary vein becomes subclavian'],
      ['lower border of teres major', 'axillary becomes brachial', 'the basilic’s deep join lies just below'],
      ['cubital fossa', 'brachial bifurcates into radial + ulnar', 'the median cubital crosses, fascia-tethered'],
      ['dorsum of the hand', 'no renaming border', 'the dorsal arch feeds both majors'],
    ] },
    { kind: 'callout', tone: 'exam', title: 'What the exam hall asks of the register', text: 'The NEET PG and FMGE registers return to the same four draws: the 1-2-3 branch census with each branch in its part, the axillary-to-brachial border at teres major, the brachial pressure point against the humerus, and the median cubital venipuncture site with its fascial tether. USMLE Step 1 tends to stage the same anatomy in vignettes of cuff reading and venous access. These are honest register questions — no paper is being quoted here — and the engine of this lesson re-counts every census before the part ships. Answering by ladder — part first, branch second — converts each of these from recall to a two-step check that cannot slip.' },
    { kind: 'para', text: 'And so the chapter closes its limb. The sleeves of 2.2 carried nerves, and now they have carried pipes; the borders that priced the plexus have priced the arteries and veins; the pressure points and the crossings have earned their exam-room consequences. But the pipes do not end at the limb. At the first rib the register hands upward into the root of the neck, and inward toward the chest that owns the heart, the great veins and the two circuits — which is where the next chapter waits, and the thorax opens its own register with the heart first in line. The chapter’s promise is kept: the limb priced honestly, every census counted aloud, every consequence carried to the exam room or the bedside.' },
    { kind: 'exercises', title: 'Drills — the vascular register priced', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the axillary artery’s part count and its total branch census, and name the muscle whose borders divide the parts.',
          solution: [
            'Setup: the axillary artery runs from the lateral border of the first rib to the lower border of teres major, passing behind pectoralis minor, and that muscle owns two borders.',
            'Now: two borders divide a continuous pipe into 3 parts — the first above the upper border, the second behind the muscle, the third below the lower border.',
            'So: each part carries its share of the branches on a ladder: 1, then 2, then 3.',
            'Check: 1 + 2 + 3 = 6 named branches, each sitting in exactly one part, no part left empty.',
            'Hence: the axillary artery has 3 parts divided by pectoralis minor and 6 branches in the 1-2-3 ladder.',
            'Pectoralis minor is the divider — its two borders, three parts, six branches.',
          ],
          answer: '3 parts behind pectoralis minor, carrying 6 branches in the 1-2-3 ladder (1 + 2 + 3 = 6).',
        },
        {
          q: 'Name the two superficial vein majors of the upper limb and give the border each one owns.',
          solution: [
            'Setup: the superficial venous family holds exactly 2 majors, one per border of the limb — count them before naming them.',
            'Now: the lateral border is the cephalic’s, which climbs to the deltopectoral groove and pierces the clavipectoral fascia to reach the axillary vein.',
            'So: the medial border is the basilic’s, which dives through the deep fascia to join the brachial deep veins and help form the axillary vein.',
            'Check: both majors end at the axillary vein — one from the groove above, one from the deep join below — so the census closes at 2.',
            'Hence: cephalic lateral, basilic medial.',
            'Two majors, one per border, and both closing at the axillary vein — the census that starts the venous half of the lesson.',
          ],
          answer: 'The cephalic vein climbs the lateral side to the deltopectoral groove and the axillary vein; the basilic climbs the medial side and dives to the deep join.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Recompute the axillary branch census part by part, naming every branch in order from the first part to the third.',
          solution: [
            'Setup: place the parts first, because the branch ladder follows the parts, not a free list.',
            'Now: the first part gives 1 branch, the supreme thoracic; the second gives 2, the thoracoacromial and the lateral thoracic; the third gives 3, the subscapular with the anterior circumflex humeral and the posterior circumflex humeral.',
            'So: the census arithmetic is 1 + 2 + 3.',
            'Check: 1 + 2 + 3 = 6, and all 6 names are distinct, so no branch is counted twice and none is left over.',
            'Hence: 6 branches — supreme thoracic; thoracoacromial + lateral thoracic; subscapular + anterior circumflex humeral + posterior circumflex humeral.',
            'Every name announces its territory, which is how the list is proofread in an exam hall.',
          ],
          answer: '1 + 2 + 3 = 6: supreme thoracic; thoracoacromial and lateral thoracic; subscapular, anterior circumflex humeral and posterior circumflex humeral.',
          figures: [{ caption: 'The 1-2-3 arithmetic: each part’s share of the six branches, summed to the census.', svg: anat2DSF1({ aria: 'The branch count arithmetic with three part boxes carrying one, two and three branches, summing to six' }) }],
        },
        {
          q: 'Trace the brachial artery’s course and name the borders that open and close the pipe plus its two terminals.',
          solution: [
            'Setup: a pipe trace needs a start border, a course and an end split — name all three.',
            'Now: the pipe opens at the lower border of teres major, where the axillary artery’s register ends, and runs the medial arm inside the anterior-compartment sleeve.',
            'So: it ends in the cubital fossa by bifurcating into the radial and ulnar arteries.',
            'Check: the two terminals are distinct and final — no third trunk continues the pipe into the forearm.',
            'Hence: teres major’s lower border → medial arm → cubital fossa → radial + ulnar, exactly 2 terminals.',
            'The same walk read backwards is the venous return’s spine, which the ledger section prices.',
          ],
          answer: 'The brachial artery runs from the lower border of teres major down the medial arm and bifurcates in the cubital fossa into the radial and ulnar arteries.',
        },
        {
          q: 'A revision diagram attaches the lateral thoracic artery to the first part of the axillary artery. Correct the error and restate the ladder’s arithmetic.',
          solution: [
            'Setup: a misplaced branch is almost always a misplaced part boundary, so fix the borders first.',
            'Now: pectoralis minor’s upper border ends the first part and its lower border ends the second; the lateral thoracic follows the muscle’s lower border, which is second-part territory.',
            'So: the first part’s branch is the supreme thoracic alone, and the lateral thoracic belongs to the second part beside the thoracoacromial.',
            'Check: re-count the ladder — 1 + 2 + 3 = 6 — and every branch now sits in exactly one part.',
            'Hence: the lateral thoracic is a second-part branch; the ladder stays 1 + 2 + 3 = 6.',
          ],
          answer: 'The lateral thoracic belongs to the second part; the first part carries the supreme thoracic alone, and the ladder remains 1 + 2 + 3 = 6.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Deduce why the brachial artery can be compressed on the medial arm, deriving the pressure point from the hug rule.',
          solution: [
            'Setup: the hug rule says an artery that hugs a bone is compressible at the hug-point — test the brachial against it.',
            'Now: on the medial arm the brachial artery hugs the humerus shaft, running inside the anterior-compartment sleeve with the bone directly behind it.',
            'So: the bone is rigid and will not yield; a thumb pressed into the medial groove flattens the pipe against that wall.',
            'Check: where an artery runs free in fat the squeeze displaces it instead — the compression works only because the bone backs the pipe.',
            'Hence: the brachial pressure point is the artery squeezed against the humerus shaft on the medial arm.',
            'The rule scales: the axillary is backed by rib 1, and forearm pipes are backed at the wrist — hug-points all the way down.',
          ],
          answer: 'The artery hugs the rigid humerus shaft, so a thumb flattens it against the bone — that hug-point is the limb’s pressure point.',
          figures: [{ caption: 'The pressure-point deduction: hug, rigid wall, compressible pipe.', svg: anat2DSF2({ aria: 'The pressure point deduction with an artery hugging a rigid bone and a thumb flattening the pipe against it' }) }],
        },
        {
          q: 'Explain why the third part of the axillary artery is called the surgical part, using the branch census in the answer.',
          solution: [
            'Setup: a part earns its nickname from what it carries and what surgery meets there — count both.',
            'Now: the third part carries 3 of the 6 branches — the subscapular and both circumflex humerals — more than the first and second parts combined.',
            'So: it is also the longest segment exposed in an axillary approach, and the circumflex pair hugs the surgical neck of the humerus, the fracture zone of the proximal humerus.',
            'Check: the first part carries 1 branch and the second 2, so the third’s 3 is the ladder’s heavy end — the census itself prices the nickname.',
            'Hence: the third part is the surgical part: 3 branches, the longest exposed reach, and the circumflex hug around the surgical neck.',
          ],
          answer: 'The third part carries 3 of the 6 branches, is the longest exposed segment, and its circumflex pair hugs the surgical neck — hence the surgical part.',
        },
        {
          q: 'Explain why the median cubital vein does not roll away from a needle while most free superficial veins do.',
          solution: [
            'Setup: rolling is a fixation question — ask what holds each vein down before asking where the needle goes.',
            'Now: the median cubital links the cephalic to the basilic across the cubital fossa, and fascia between the two majors tethers the crossing.',
            'So: the crossing is anchored at both ends and along its course, so it cannot slide aside under a needle.',
            'Check: free superficial veins in fat have no such tether, which is exactly why other sites need anchoring tricks the fossa does not.',
            'Hence: the median cubital is chosen because fascial tether fixes it — the venipuncture register is a fascial fact.',
            'Width and depth never enter the argument; fixation is the whole case.',
          ],
          answer: 'Fascia between the cephalic and basilic majors tethers the median cubital across the cubital fossa, so it cannot roll from the needle.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Map the venipuncture site completely: name the vessel, its two parents, and the reason it is the chosen target.',
          solution: [
            'Setup: a site map needs the vessel, its connections and its fixation — three facts, one diagram.',
            'Now: the vessel is the median cubital vein; its parents are the two superficial majors, cephalic lateral and basilic medial, which it links across the cubital fossa.',
            'So: the reason it is chosen is the fascial tether between the majors, which stops the rolling a free vein would do.',
            'Check: the same fossa carries the brachial artery one plane deeper, beneath the bicipital aponeurosis, so vein and artery never share the needle’s plane.',
            'Hence: venipuncture targets the fascia-tethered median cubital between the cephalic and basilic majors in the cubital fossa.',
          ],
          answer: 'The median cubital vein, linking the cephalic and basilic majors across the cubital fossa, is chosen because the fascial tether prevents rolling.',
          figures: [{ caption: 'The venipuncture site map: the tethered median cubital between the two majors.', svg: anat2DSF3({ aria: 'The venipuncture site map with the cephalic and basilic majors linked by a tethered median cubital vein across the cubital fossa' }) }],
        },
        {
          q: 'State the deep venous pattern of the upper limb and describe how the axillary vein is formed.',
          solution: [
            'Setup: the deep family is a pattern question, not a count-fabrication — name the pattern.',
            'Now: the venae comitantes ride the arteries as pairs, 2 companions per named artery, named for the artery they accompany.',
            'So: the brachial artery carries its own paired veins, and the basilic dives through the deep fascia about mid-arm to join them.',
            'Check: the merge of a superficial major with the deep pair is the axillary vein’s birth — the cephalic joins the same vein higher, at the groove.',
            'Hence: 2 venae comitantes per artery, and the axillary vein forms when the basilic joins the brachial pair.',
            'The cephalic needs no such dive — it keeps the superficial plane to the groove and joins the axillary vein from above.',
          ],
          answer: 'Venae comitantes ride the arteries 2 per artery; the axillary vein forms where the basilic dives to join the brachial pair.',
        },
        {
          q: 'Name the hand’s venous collector and state its two destinations, with the border each destination owns.',
          solution: [
            'Setup: begin the limb’s return at the hand, where the veins collect into one arch.',
            'Now: the dorsal venous arch drains into BOTH majors — cephalic laterally, basilic medially.',
            'So: the lateral destination is the cephalic, bound for the deltopectoral groove; the medial destination is the basilic, bound for the deep join.',
            'Check: the arch’s two streams reunite later in the axillary vein, so the split is temporary and the census closes.',
            'Hence: the dorsal venous arch feeds both majors — cephalic lateral, basilic medial.',
            'The arch’s split is temporary: the two streams reunite in the axillary vein, so the census closes at the same vessel it opened on.',
          ],
          answer: 'The dorsal venous arch drains into both majors: the cephalic laterally and the basilic medially.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Walk the limb’s arterial pipe from the root of the neck to the cubital fossa, giving each renaming border and the terminal split.',
          solution: [
            'Setup: one tube, three names — the walk is a border-list, not a new map.',
            'Now: subclavian to axillary at the lateral border of the first rib; the axillary runs the 6-branch 1-2-3 ladder behind pectoralis minor.',
            'So: axillary to brachial at the lower border of teres major; the brachial runs the medial arm as the pressure-point pipe.',
            'Check: in the cubital fossa the pipe bifurcates into the radial and ulnar arteries — exactly 2 terminals, no third trunk.',
            'Hence: subclavian → axillary at rib 1 → brachial at teres major → radial + ulnar in the cubital fossa.',
          ],
          answer: 'Subclavian becomes axillary at rib 1, axillary becomes brachial at teres major’s lower border, and the brachial splits into radial plus ulnar in the cubital fossa.',
        },
        {
          q: 'Walk the limb’s venous return from the dorsal arch to the root of the neck, naming both handover borders in order.',
          solution: [
            'Setup: the return is the arterial walk read backwards in venous ink — start at the hand.',
            'Now: the dorsal venous arch drains into both majors, cephalic laterally and basilic medially.',
            'So: the basilic dives to join the brachial venae comitantes and the axillary vein forms; the cephalic reaches the same vein at the deltopectoral groove.',
            'Check: the axillary vein becomes the subclavian vein at the lateral border of the first rib — the mirror of the arterial handover at the same border.',
            'Hence: arch → cephalic and basilic → axillary vein → subclavian vein at rib 1.',
            'Two handover borders — the fossa’s crossings below, rib 1’s customs post above — and the return is complete.',
          ],
          answer: 'Arch to both majors, majors to the axillary vein, and the axillary vein becomes the subclavian vein at the lateral border of the first rib.',
          figures: [{ caption: 'The venous handover: the axillary vein becomes the subclavian vein at rib 1.', svg: anat2DSF4({ aria: 'The venous handover with the axillary vein becoming the subclavian vein at a marked first rib border' }) }],
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A deep laceration in the axilla injures the posterior circumflex humeral artery. Place the vessel in the ladder, name the part, and predict the region put at risk.',
          solution: [
            'Setup: a named branch is located by the ladder, then its territory is read from what it hugs or feeds.',
            'Now: the posterior circumflex humeral is one of the third part’s 3 branches, alongside the subscapular and the anterior circumflex humeral.',
            'So: the pair of circumflex humerals wraps the surgical neck of the humerus, the fracture zone of the proximal humerus.',
            'Check: losing one of the pair embarrasses the collateral circle around the shoulder — the same circle the rotator cuff’s territory leans on from lesson 2.2.',
            'Hence: third-part branch, paired around the surgical neck, with the shoulder region’s supply put at risk.',
          ],
          answer: 'It is a third-part branch; the circumflex pair hugs the surgical neck, so the shoulder region’s collateral circle is put at risk.',
        },
        {
          q: 'Apply the priced rule — arteries hug bones, veins cross fossae — to predict where the limb’s pipes can be squeezed and where they can be entered.',
          solution: [
            'Setup: the rule pairs compressibility with hug-points and accessibility with crossings; test each family against it.',
            'Now: the brachial artery hugs the humerus shaft on the medial arm, so its hug-point is the squeeze site — the pressure point.',
            'So: the median cubital vein crosses the cubital fossa, tethered by fascia between the majors, so its crossing is the entry site — the venipuncture register.',
            'Check: the two sites share one fossa but not one plane — the artery lies deep beneath the bicipital aponeurosis, the vein superficial above it.',
            'Hence: squeeze where the artery hugs the bone; enter where the vein crosses the fossa — one rule, both families priced.',
            'The rule is the lesson’s shortest summary, and the last line to recall before any vascular question is answered.',
          ],
          answer: 'Squeeze arteries at their hug-points (brachial against the humerus) and enter veins at their tethered crossings (median cubital in the fossa).',
        },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — 5 items', items: [
      {
        q: 'The second part of the axillary artery gives which branches?',
        options: [
          'the supreme thoracic alone',
          'the subscapular with both circumflex humerals',
          'the thoracoacromial, lateral thoracic and subscapular',
          'the supreme thoracic and the thoracoacromial',
          'the thoracoacromial and the lateral thoracic',
        ],
        answer: 4,
        explain: 'The ladder is 1 + 2 + 3 behind pectoralis minor. The second part, behind the muscle, gives exactly 2 branches — thoracoacromial and lateral thoracic. The supreme thoracic alone (first option) is the first part’s single branch; the subscapular with both circumflex humerals (second option) is the third part’s 3; the trio with the subscapular added (third option) mixes parts across the wrong border; and pairing the supreme thoracic with the thoracoacromial (fourth option) straddles the upper border, which no part does. Lock the borders first and every wrong pairing dissolves on sight.',
      },
      {
        q: 'At which border does the axillary artery become the brachial artery?',
        options: [
          'the lateral border of the first rib',
          'the lower border of the teres major',
          'the lower border of pectoralis minor',
          'the lateral border of the humerus',
          'the distal edge of the cubital fossa',
        ],
        answer: 1,
        explain: 'The pipe renames at teres major’s lower border — that is the axillary-to-brachial handover. The lateral border of the first rib (first option) is where the subclavian becomes the axillary; pectoralis minor’s lower border (third option) ends the axillary’s second part, not the artery itself; the lateral border of the humerus (fourth option) is not a renaming border of the register; and the cubital fossa’s edge (fifth option) is where the brachial ends by bifurcation, not where it began. Two borders do all the arterial renaming between rib 1 and the fossa, and this item asks for the second of them.',
      },
      {
        q: 'The brachial pressure point works because the artery can be compressed against which structure?',
        options: [
          'the humerus shaft on the medial arm',
          'the free fat of the anterior arm',
          'the ulnar nerve in its groove',
          'the cubital tunnel at the elbow',
          'the biceps tendon in the fossa',
        ],
        answer: 0,
        explain: 'The artery hugs the humerus shaft, and the rigid bone lets a thumb flatten the pipe — the hug-point is the pressure point. Fat (second option) yields and lets the artery roll away instead of compressing; the ulnar nerve (third option) is a nerve of 2.2, not a backing wall; the cubital tunnel (fourth option) is an ulnar address, not a brachial one; and the biceps tendon (fifth option) is the cuff-listening landmark medial to which the artery runs, not the bone it is squeezed against. The tendon is a landmark for the listening point; the shaft is the wall for the squeeze — keep the two facts in their lanes.',
      },
      {
        q: 'Why is the median cubital vein the chosen venipuncture site?',
        options: [
          'it is the widest vein in the limb',
          'it runs alongside the median nerve',
          'it drains directly into the subclavian vein',
          'fascia between the two majors tethers it, so it does not roll',
          'it is the deepest vein of the fossa',
        ],
        answer: 3,
        explain: 'The crossing is chosen because fascia between the cephalic and basilic majors holds the median cubital down — a tethered vein cannot slide from a needle. Width (first option) is not the reason and is not a pinned claim; the median nerve (second option) rides the brachial artery deep to the aponeurosis, not the superficial vein; direct subclavian drainage (third option) is false — it links the two majors across the fossa; and depth (fifth option) is backwards, since it is superficial, which is precisely what makes it reachable. Tether, parents and plane are the three facts the venipuncture register prices.',
      },
      {
        q: 'The axillary vein becomes the subclavian vein at which border?',
        options: [
          'the lower border of the teres major',
          'the lateral border of the first rib',
          'the deltopectoral groove',
          'the cubital fossa',
          'the dorsal venous arch',
        ],
        answer: 1,
        explain: 'At the lateral border of the first rib the axillary vein hands over to the subclavian vein — the mirror of the arterial handover at the same border. Teres major’s lower border (first option) is where the axillary artery begins, an arterial address; the deltopectoral groove (third option) is where the cephalic vein reaches the axillary vein, not where the axillary vein ends; the cubital fossa (fourth option) is where the brachial artery bifurcates and the basilic’s join lies far above; and the dorsal arch (fifth option) is the hand’s collector, the return’s starting point. One border, two handovers, directions reversed — the register’s neatest mirror.',
      },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'upper-limb',
  title: 'The Upper Limb',
  summary:
    'The arm\u2019s register: the brachial plexus\u2019s roots-trunks-cords-divisions architecture walked once (the landmark pattern that makes it learnable); the shoulder\u2019s joint-and-rotator-cuff craft; the arm\u2019s forearm\u2019s compartments with the nerve-and-artery honesty (the median, ulnar and radial nerves\u2019 territories); the hand-and-intrinsic register (the thenar-and-hypothenar eminences, the flexor synovial sheaths with the infection-spread consequence); the nerve-injury registers priced for the clinic (the Erb\u2019s Klumpke\u2019s palsies, the carpal tunnel, the ulnar nerve\u2019s funny-bone honesty, the radial nerve\u2019s Saturday-night palsy); and the vascular register (the brachial artery\u2019s pressure point, the venous drainage-and-cubital craft).',
  status: 'complete',
  lessons: [lessonAnat201, lessonAnat202, lessonAnat203, lessonAnat204],
}
