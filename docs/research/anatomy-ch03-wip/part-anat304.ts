import type { Lesson } from '../../../src/data/library/types'

/* ================================================================
   ANATOMY 3.4 · The Surface Anatomy with the Auscultation Points — seat D
   Vivid palette + svg helpers, all prefixed anat3D (collision-safe).
   ================================================================ */

const anat3DPAL = {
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

const anat3DFONT = 'system-ui, sans-serif'

function anat3DSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat3DFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat3DPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat3DTxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat3DPAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat3DLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat3DDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat3DGhost(cx: number, cy: number, r: number): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${anat3DPAL.white}" stroke="${anat3DPAL.mid}" stroke-width="1.6" stroke-dasharray="4 3"/>`
}

function anat3DArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat3DBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

function anat3DPill(cx: number, cy: number, s: string, fill?: string): string {
  const w = s.length * 6.4 + 18
  const f = fill ?? anat3DPAL.white
  return (
    `<rect x="${(cx - w / 2).toFixed(1)}" y="${cy - 12}" width="${w.toFixed(1)}" height="24" rx="12" fill="${f}" stroke="${anat3DPAL.structure}" stroke-width="1.6"/>` +
    anat3DTxt(cx, cy + 4.5, s, { size: 11, anchor: 'middle', bold: true, fill: anat3DPAL.structure })
  )
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat3DFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 440
  const p: string[] = []
  p.push(anat3DTxt(360, 28, 'the heart projected on the chest wall · 4 borders and the apex beat', { size: 15, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  // the wall: sternum + counted ribs
  p.push(anat3DTxt(365, 62, 'the sternum', { size: 10, anchor: 'middle', fill: anat3DPAL.mid }))
  p.push(anat3DBox(352, 70, 26, 260, anat3DPAL.white, anat3DPAL.structure, 2))
  p.push(anat3DLine(352, 124, 378, 124, anat3DPAL.conn, 2.4))
  const ribY = [124, 168, 212, 256, 300]
  for (let i = 0; i < ribY.length; i++) {
    const y = ribY[i]
    p.push(`<path d="M 352 ${y} Q 255 ${y + 18} 170 ${y + 16}" fill="none" stroke="${anat3DPAL.structure}" stroke-width="2"/>`)
    p.push(`<path d="M 378 ${y} Q 475 ${y + 18} 560 ${y + 16}" fill="none" stroke="${anat3DPAL.structure}" stroke-width="2"/>`)
    p.push(anat3DTxt(566, y + 20, `${i + 2}`, { size: 10, fill: anat3DPAL.mid }))
  }
  // the midclavicular line on the patient’s left (viewer right)
  p.push(anat3DLine(520, 100, 520, 352, anat3DPAL.teal, 1.6, '5 5'))
  p.push(anat3DTxt(528, 106, 'the midclavicular line', { size: 10, fill: anat3DPAL.tealInk }))
  // the projected silhouette: 4 borders
  p.push(`<polygon points="344,132 430,140 520,278 340,258" fill="${anat3DPAL.tintA}" fill-opacity="0.45"/>`)
  p.push(anat3DLine(344, 132, 430, 140, anat3DPAL.conn, 2.6))
  p.push(anat3DLine(430, 140, 520, 278, anat3DPAL.accent, 2.6))
  p.push(anat3DLine(520, 278, 340, 258, anat3DPAL.structure, 2.6))
  p.push(anat3DLine(340, 258, 344, 132, anat3DPAL.teal, 2.6))
  // border labels with leaders
  p.push(anat3DLine(246, 99, 352, 130, anat3DPAL.conn, 1.4, '3 3'))
  p.push(anat3DTxt(240, 96, 'superior · the great vessels', { size: 11, anchor: 'end', bold: true, fill: anat3DPAL.conn }))
  p.push(anat3DLine(156, 213, 336, 208, anat3DPAL.teal, 1.4, '3 3'))
  p.push(anat3DTxt(150, 210, 'right · the right atrium', { size: 11, anchor: 'end', bold: true, fill: anat3DPAL.tealInk }))
  p.push(anat3DLine(386, 336, 428, 272, anat3DPAL.structure, 1.4, '3 3'))
  p.push(anat3DTxt(240, 344, 'inferior · right ventricle + a left ventricle sliver', { size: 11, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DLine(534, 218, 478, 211, anat3DPAL.accent, 1.4, '3 3'))
  p.push(anat3DTxt(700, 216, 'left · the left ventricle', { size: 11, anchor: 'end', bold: true, fill: anat3DPAL.accent }))
  // the apex beat
  p.push(anat3DDot(520, 278, 7, anat3DPAL.warn))
  p.push(`<circle cx="520" cy="278" r="11.5" fill="none" stroke="${anat3DPAL.accent}" stroke-width="1.6"/>`)
  p.push(anat3DLine(520, 292, 520, 328, anat3DPAL.warn, 1.4, '3 3'))
  p.push(anat3DTxt(520, 344, 'the apex beat', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.warn }))
  p.push(anat3DTxt(520, 362, 'the 5th left ICS · at/just medial to the midclavicular line', { size: 10.5, anchor: 'middle', fill: anat3DPAL.tealInk }))
  // orientation + counted notes
  p.push(anat3DTxt(170, 388, 'patient’s right', { size: 10.5, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(560, 388, 'patient’s left', { size: 10.5, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(360, 408, 'count from the angle: rib 2 → 3 → 4 → 5 · the apex beat sits in the 5th space, below rib 5', { size: 11, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(360, 426, 'right: right atrium · inferior: right ventricle + a left ventricle sliver · left: left ventricle', { size: 10.5, anchor: 'middle', fill: anat3DPAL.mid }))
  return anat3DSvg(W, H, aria, p.join(''))
}

function anat3DFig2({ aria }: { aria: string }): string {
  const W = 720
  const H = 460
  const p: string[] = []
  p.push(anat3DTxt(360, 28, 'APE To Man · the 4 listening posts and the flow from each valve’s seat', { size: 15, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  // the sternum + the angle
  p.push(anat3DTxt(365, 74, 'the sternum', { size: 10, anchor: 'middle', fill: anat3DPAL.mid }))
  p.push(anat3DBox(352, 80, 26, 250, anat3DPAL.white, anat3DPAL.structure, 2))
  p.push(anat3DLine(352, 136, 378, 136, anat3DPAL.conn, 2.4))
  // the midclavicular line, stopping above the mitral labels
  p.push(anat3DLine(580, 110, 580, 316, anat3DPAL.teal, 1.6, '5 5'))
  p.push(anat3DTxt(588, 116, 'the midclavicular line', { size: 10, fill: anat3DPAL.tealInk }))
  // ghosted valve seats behind the sternum
  p.push(anat3DGhost(362, 122, 8))
  p.push(anat3DGhost(372, 100, 8))
  p.push(anat3DGhost(365, 262, 8))
  p.push(anat3DGhost(450, 262, 8))
  // the 4 posts + Erb’s point
  p.push(anat3DDot(338, 150, 14, anat3DPAL.white, anat3DPAL.teal))
  p.push(anat3DTxt(338, 155, 'A', { size: 12.5, anchor: 'middle', bold: true, fill: anat3DPAL.tealInk }))
  p.push(anat3DDot(392, 150, 14, anat3DPAL.white, anat3DPAL.teal))
  p.push(anat3DTxt(392, 155, 'P', { size: 12.5, anchor: 'middle', bold: true, fill: anat3DPAL.tealInk }))
  p.push(anat3DDot(392, 200, 8, anat3DPAL.tintB, anat3DPAL.conn))
  p.push(anat3DTxt(392, 204, 'E', { size: 10.5, anchor: 'middle', bold: true, fill: anat3DPAL.inkOnPaper }))
  p.push(anat3DDot(392, 290, 14, anat3DPAL.white, anat3DPAL.structure))
  p.push(anat3DTxt(392, 295, 'T', { size: 12.5, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DDot(580, 290, 14, anat3DPAL.white, anat3DPAL.accent))
  p.push(anat3DTxt(580, 295, 'M', { size: 12.5, anchor: 'middle', bold: true, fill: anat3DPAL.accent }))
  // the flow arrows: seat → post, downstream
  p.push(anat3DArrow(360, 128, 344, 141, anat3DPAL.accent, 2))
  p.push(anat3DArrow(374, 108, 388, 140, anat3DPAL.accent, 2))
  p.push(anat3DArrow(370, 268, 386, 281, anat3DPAL.accent, 2))
  p.push(anat3DArrow(458, 266, 566, 282, anat3DPAL.accent, 2))
  // post labels
  p.push(anat3DTxt(318, 146, 'aortic post', { size: 11.5, anchor: 'end', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DTxt(318, 162, 'right 2nd ICS · the sternal edge', { size: 10, anchor: 'end', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(412, 146, 'pulmonary post', { size: 11.5, bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DTxt(412, 162, 'left 2nd ICS · the sternal edge', { size: 10, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(412, 204, 'Erb’s point', { size: 11.5, bold: true, fill: anat3DPAL.conn }))
  p.push(anat3DTxt(412, 220, 'the left 3rd ICS', { size: 10, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(412, 236, 'at the sternal border', { size: 10, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(338, 332, 'tricuspid post', { size: 11.5, anchor: 'end', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DTxt(338, 348, 'lower left sternal edge · the 5th ICS', { size: 10, anchor: 'end', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(580, 332, 'the mitral post = the apex', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DTxt(580, 348, 'the 5th ICS at the midclavicular line', { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  // notes
  p.push(anat3DTxt(360, 388, 'the dashed circles are the valves’ anatomical seats · the orange arrows are the flow', { size: 11, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(360, 406, 'sound travels with flow · each post sits downstream of its valve’s seat — posts are addresses, seats are anatomy', { size: 11, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(360, 424, 'A · P · E · T · M spells the phrase APE To Man — the E is Erb’s point, the extra ear between pulmonary and mitral', { size: 11, anchor: 'middle', fill: anat3DPAL.mid }))
  return anat3DSvg(W, H, aria, p.join(''))
}

function anat3DFig3({ aria }: { aria: string }): string {
  const W = 700
  const H = 430
  const p: string[] = []
  p.push(anat3DTxt(350, 28, 'the fissure lines · the oblique sweep and the three right lobes', { size: 15, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  // left panel: the sweep, side on
  p.push(anat3DBox(24, 56, 316, 300, anat3DPAL.white, anat3DPAL.structure, 2))
  p.push(anat3DTxt(182, 80, 'the sweep, side on', { size: 12, anchor: 'middle', bold: true, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(52, 90, 'the spine', { size: 10, anchor: 'middle', fill: anat3DPAL.mid }))
  p.push(anat3DBox(44, 96, 16, 240, anat3DPAL.white, anat3DPAL.mid, 1.6))
  p.push(anat3DDot(52, 116, 5, anat3DPAL.warn))
  p.push(anat3DTxt(66, 112, 'T3 spine', { size: 10.5, bold: true, fill: anat3DPAL.warn }))
  p.push(anat3DLine(52, 116, 312, 330, anat3DPAL.accent, 2.6))
  p.push(anat3DDot(312, 330, 5, anat3DPAL.accent))
  p.push(anat3DTxt(240, 348, 'the 6th rib at the midclavicular line', { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(240, 180, 'upper lobe', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DTxt(240, 195, 'sounds anteriorly', { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(110, 285, 'lower lobe', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DTxt(110, 300, 'sounds posteriorly', { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  // right panel: the right lung, from the front
  p.push(anat3DBox(360, 56, 316, 300, anat3DPAL.white, anat3DPAL.structure, 2))
  p.push(anat3DTxt(518, 80, 'the right lung, from the front', { size: 12, anchor: 'middle', bold: true, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(388, 90, 'the sternum', { size: 10, anchor: 'middle', fill: anat3DPAL.mid }))
  p.push(anat3DBox(380, 96, 16, 240, anat3DPAL.white, anat3DPAL.structure, 1.6))
  p.push(anat3DDot(396, 170, 4.5, anat3DPAL.teal))
  p.push(anat3DLine(396, 170, 600, 178, anat3DPAL.teal, 2.6))
  p.push(anat3DTxt(430, 108, 'the horizontal fissure', { size: 11.5, bold: true, fill: anat3DPAL.teal }))
  p.push(anat3DTxt(430, 124, 'along the 4th costal cartilage', { size: 10, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(430, 139, 'to the right sternal border', { size: 10, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(616, 122, 'upper lobe', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DLine(600, 190, 490, 320, anat3DPAL.accent, 2.6))
  p.push(anat3DDot(490, 320, 5, anat3DPAL.accent))
  p.push(anat3DTxt(620, 300, 'the oblique fissure', { size: 10.5, anchor: 'end', fill: anat3DPAL.accent }))
  p.push(anat3DTxt(505, 240, 'middle lobe', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DTxt(430, 300, 'lower lobe', { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DTxt(490, 340, 'the 6th rib at the midclavicular line', { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  // the rule
  p.push(anat3DTxt(350, 384, 'the rule the fissures decide: upper lobes sound anteriorly · lower lobes sound posteriorly', { size: 12, anchor: 'middle', bold: true, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(350, 404, 'the oblique sweeps from the T3 spine behind, forward and down to the 6th rib at the midclavicular line', { size: 11, anchor: 'middle', fill: anat3DPAL.mid }))
  return anat3DSvg(W, H, aria, p.join(''))
}

function anat3DFig4({ aria }: { aria: string }): string {
  const W = 680
  const H = 486
  const p: string[] = []
  p.push(anat3DTxt(340, 28, 'the 4 vertical lines · the crossings of lesson 3.2 recalled', { size: 15, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  // the rib scale
  const ribRows = [
    { y: 170, label: 'rib 6' },
    { y: 250, label: 'rib 8' },
    { y: 330, label: 'rib 10' },
    { y: 410, label: 'rib 12' },
  ]
  for (const r of ribRows) {
    p.push(anat3DLine(90, r.y, 640, r.y, anat3DPAL.grid, 1.2, '2 6'))
    p.push(anat3DTxt(82, r.y + 4, r.label, { size: 10.5, anchor: 'end', fill: anat3DPAL.mid }))
  }
  // the 4 lines with name pills
  const cols = [
    { x: 150, name: 'parasternal' },
    { x: 280, name: 'midclavicular' },
    { x: 410, name: 'midaxillary' },
    { x: 540, name: 'scapular' },
  ]
  for (const c of cols) {
    p.push(anat3DLine(c.x, 110, c.x, 432, anat3DPAL.structure, 2))
    p.push(anat3DPill(c.x, 100, c.name))
  }
  // the crossings recalled from 3.2: lung teal, pleura accent
  p.push(anat3DDot(280, 170, 6, anat3DPAL.teal))
  p.push(anat3DDot(280, 250, 6, anat3DPAL.accent))
  p.push(anat3DLine(280, 178, 280, 242, anat3DPAL.conn, 1.4, '3 3'))
  p.push(anat3DLine(274, 178, 286, 178, anat3DPAL.conn, 1.4))
  p.push(anat3DLine(274, 242, 286, 242, anat3DPAL.conn, 1.4))
  p.push(anat3DTxt(292, 208, 'the recess', { size: 10, fill: anat3DPAL.conn }))
  p.push(anat3DTxt(292, 222, 'the 2 rib overlap', { size: 10, fill: anat3DPAL.conn }))
  p.push(anat3DDot(410, 250, 6, anat3DPAL.teal))
  p.push(anat3DDot(410, 330, 6, anat3DPAL.accent))
  p.push(anat3DDot(540, 330, 6, anat3DPAL.teal))
  p.push(anat3DDot(540, 410, 6, anat3DPAL.accent))
  // the parasternal note
  p.push(anat3DTxt(158, 130, 'the cardiac notch', { size: 10, fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(158, 145, 'lives here (3.2)', { size: 10, fill: anat3DPAL.tealInk }))
  // notes + legend
  p.push(anat3DTxt(340, 448, 'each lung dot sits 2 ribs above its pleura dot · the overlap is the costodiaphragmatic recess', { size: 10.5, anchor: 'middle', fill: anat3DPAL.mid }))
  p.push(anat3DDot(108, 462, 5, anat3DPAL.teal))
  p.push(anat3DTxt(120, 466, 'the lung’s inferior border', { size: 10.5, fill: anat3DPAL.tealInk }))
  p.push(anat3DDot(348, 462, 5, anat3DPAL.accent))
  p.push(anat3DTxt(360, 466, 'the pleura’s lower limit', { size: 10.5, fill: anat3DPAL.tealInk }))
  return anat3DSvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat3DSol1({ aria }: { aria: string }): string {
  const W = 700
  const H = 260
  const p: string[] = []
  p.push(anat3DTxt(350, 28, 'the counting walk · from the sternal angle to the apex beat', { size: 14, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  const steps = [
    { x: 30, head: 'the sternal angle', sub: 'the datum' },
    { x: 195, head: 'rib 2 joins here', sub: 'the count starts' },
    { x: 360, head: 'count down', sub: 'rib 3 · rib 4 · rib 5' },
    { x: 525, head: 'the 5th ICS', sub: 'the space below rib 5' },
  ]
  for (const s of steps) {
    p.push(anat3DBox(s.x, 70, 140, 64, anat3DPAL.white, anat3DPAL.structure, 2))
    p.push(anat3DTxt(s.x + 70, 96, s.head, { size: 11.5, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
    p.push(anat3DTxt(s.x + 70, 114, s.sub, { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  }
  for (const xa of [172, 337, 502]) {
    p.push(anat3DArrow(xa, 102, xa + 21, 102, anat3DPAL.conn, 2))
  }
  p.push(anat3DBox(110, 170, 500, 56, anat3DPAL.tintA, anat3DPAL.accent, 2))
  p.push(anat3DTxt(360, 194, 'the apex beat', { size: 13, anchor: 'middle', bold: true, fill: anat3DPAL.accent }))
  p.push(anat3DTxt(360, 214, 'the 5th left ICS · at/just medial to the midclavicular line', { size: 11, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DArrow(595, 136, 595, 167, anat3DPAL.accent, 2))
  p.push(anat3DTxt(350, 248, 'never start the count from the 1st rib — the angle is the datum the wall always offers', { size: 10.5, anchor: 'middle', fill: anat3DPAL.mid }))
  return anat3DSvg(W, H, aria, p.join(''))
}

function anat3DSol2({ aria }: { aria: string }): string {
  const W = 680
  const H = 300
  const p: string[] = []
  p.push(anat3DTxt(340, 28, 'the diaphragm domes · the right sits one intercostal space higher', { size: 14, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DLine(60, 240, 620, 240, anat3DPAL.structure, 2))
  p.push(`<path d="M 100 240 Q 240 40 380 240 Z" fill="${anat3DPAL.tintB}" stroke="${anat3DPAL.structure}" stroke-width="2.6"/>`)
  p.push(`<path d="M 400 240 Q 480 160 560 240 Z" fill="${anat3DPAL.tintB}" stroke="${anat3DPAL.structure}" stroke-width="2.6"/>`)
  p.push(anat3DLine(240, 140, 640, 140, anat3DPAL.conn, 1.4, '3 5'))
  p.push(anat3DLine(480, 200, 640, 200, anat3DPAL.conn, 1.4, '3 5'))
  p.push(anat3DLine(612, 140, 612, 200, anat3DPAL.conn, 1.6))
  p.push(anat3DLine(606, 140, 618, 140, anat3DPAL.conn, 1.6))
  p.push(anat3DLine(606, 200, 618, 200, anat3DPAL.conn, 1.6))
  p.push(anat3DTxt(598, 174, 'one intercostal space', { size: 10.5, anchor: 'end', fill: anat3DPAL.conn }))
  p.push(anat3DTxt(240, 96, 'the right dome', { size: 12, anchor: 'middle', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DTxt(240, 114, 'one space higher · the liver beneath', { size: 10, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(455, 176, 'the left dome', { size: 12, anchor: 'end', bold: true, fill: anat3DPAL.structure }))
  p.push(anat3DTxt(340, 268, 'the liver beneath the right dome prices the difference — a left dome higher than the right is a finding', { size: 10.5, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(340, 286, 'read both domes against the same counted spaces on the film', { size: 10.5, anchor: 'middle', fill: anat3DPAL.mid }))
  return anat3DSvg(W, H, aria, p.join(''))
}

function anat3DSol3({ aria }: { aria: string }): string {
  const W = 680
  const H = 324
  const p: string[] = []
  p.push(anat3DTxt(340, 28, 'the PA film audit · the cardiothoracic ratio under 0.5', { size: 14, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DBox(180, 60, 320, 170, anat3DPAL.white, anat3DPAL.inkOnPaper, 2))
  p.push(anat3DBox(200, 70, 280, 150, anat3DPAL.white, anat3DPAL.mid, 1.6))
  p.push(`<ellipse cx="340" cy="150" rx="62" ry="40" fill="${anat3DPAL.tintB}" stroke="${anat3DPAL.accent}" stroke-width="2"/>`)
  p.push(anat3DTxt(340, 154, 'the heart', { size: 11, anchor: 'middle', bold: true, fill: anat3DPAL.accent }))
  p.push(anat3DLine(278, 150, 402, 150, anat3DPAL.teal, 2))
  p.push(anat3DLine(278, 142, 278, 158, anat3DPAL.teal, 1.6))
  p.push(anat3DLine(402, 142, 402, 158, anat3DPAL.teal, 1.6))
  p.push(anat3DTxt(340, 205, 'the cardiac width', { size: 10.5, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DLine(200, 250, 480, 250, anat3DPAL.teal, 2))
  p.push(anat3DLine(200, 242, 200, 258, anat3DPAL.teal, 1.6))
  p.push(anat3DLine(480, 242, 480, 258, anat3DPAL.teal, 1.6))
  p.push(anat3DTxt(340, 272, 'the thoracic width', { size: 10.5, anchor: 'middle', fill: anat3DPAL.tealInk }))
  p.push(anat3DTxt(340, 292, 'CTR = the cardiac width / the thoracic width', { size: 12, anchor: 'middle', bold: true, fill: anat3DPAL.ink }))
  p.push(anat3DTxt(340, 310, 'normal under 0.5 on the PA film · the teaching convention', { size: 11, anchor: 'middle', fill: anat3DPAL.tealInk }))
  return anat3DSvg(W, H, aria, p.join(''))
}

/* ================================================================
   the lesson
   ================================================================ */

export const lessonAnat304: Lesson = {
  id: 'anat-the-surface-anatomy-with-the-auscultation-points',
  number: '3.4',
  title: 'The Surface Anatomy with the Auscultation Points',
  concepts: [
    'surface anatomy of the thorax',
    'the sternal angle and rib counting',
    'the apex beat',
    'APE To Man auscultation posts',
    'Erb’s point',
    'oblique and horizontal fissures',
    'cardiothoracic ratio',
  ],
  objectives: [
    'Count the ribs from the sternal angle — the 2nd rib joins there — and place every landmark on the right counted space.',
    'Draw the heart’s 4 borders on the chest wall and mark the apex beat at the 5th left intercostal space, at or just medial to the midclavicular line.',
    'Use the 4 APE To Man posts and argue why each sits downstream of its valve’s anatomical seat — sound travels with flow.',
    'Project the oblique and horizontal fissures and predict which lobes sound anteriorly and which posteriorly.',
    'Read the film honestly: a cardiothoracic ratio under 0.5, the right dome one intercostal space higher, and the traps that corrupt the count.',
  ],
  prerequisites: ['anat-the-mediastinal-map-held'],
  blocks: [
    { kind: 'heading', text: 'The surface is a map, not a picture' },
    {
      kind: 'para',
      text:
        'Every lesson so far in this chapter has looked inward — the wall, the sacs, the space between them — and each time the teaching has asked you to imagine structures you cannot see from outside. This lesson turns the direction of travel around. The chest wall is not a wrapper to be opened; it is a chart, and deep structures are plotted onto it at counted addresses. The surface anatomy of the thorax is therefore a map, not a picture: a picture would show you what the chest looks like, while a map tells you where to press, where to listen, where to tap, and how to say the address out loud so that a second examiner finds the same spot. The honesty of the title runs through everything below — the heart and the lungs cannot be seen through the wall, but both can be fixed onto it, border by border and space by space, well enough to examine a patient and to read a film.',
    },
    {
      kind: 'para',
      text:
        'A map needs a grid before it needs landmarks, and the chest’s grid has two axes. One axis is vertical: four named lines run down the front and side of the trunk — the parasternal line beside the sternum’s edge, the midclavicular line dropped from the midpoint of the clavicle, the midaxillary line straight down from the apex of the axilla, and the scapular line behind, through the tip of the scapula. Count them aloud: four vertical lines, the same four this chapter’s earlier lessons used to fix the pleura. The other axis is horizontal, and it is counted: the ribs and the spaces between them, numbered downward from a single starting datum. Any point on the wall can therefore be spoken as a crossing — a named line at a named space — and that is exactly how every address in this lesson will be given.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — surface projection',
      text:
        'A surface projection is the agreed plotting of a deep structure onto the body wall: the structure’s outline, drawn at counted addresses, as if the wall were transparent. The projection is a convention — the teaching convention — fixed so that two examiners counting from the same datum arrive at the same spot. It is not a promise that the organ lies exactly under the ink; it is the shared map that makes percussion, auscultation and film-reading repeatable.',
    },
    {
      kind: 'para',
      text:
        'The map that follows has two halves, and each half is priced by one rule. The heart half plots four borders and an apex, then converts the plot into listening: the auscultation posts. The lung half plots two fissure lines and a set of crossings, then converts the plot into auscultation too — because the fissures decide which lobe you are hearing at any given address. The film closes the loop: the same borders, the same apex and the same domes reappear on the radiograph, where they can be measured rather than palpated. Hold the two halves together and the chest becomes a single counted object; separate them and each is still examined the same way — find the datum, count, and only then name.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'surface anatomy', def: 'The discipline of fixing deep structures at addresses on the body wall by counting, so that examination and imaging become repeatable.' },
        { term: 'projection', def: 'The plotted outline of a deep structure on the wall — a convention of the teaching map, not a literal window.' },
        { term: 'apex beat', def: 'The palpable impulse of the heart’s tip on the chest wall — the 5th left intercostal space, at or just medial to the midclavicular line.' },
        { term: 'auscultation post', def: 'A named address on the wall where a valve’s sound is listened for — chosen downstream of the valve’s anatomical seat, not at the seat itself.' },
        { term: 'midclavicular line', def: 'The vertical line dropped from the midpoint of the clavicle — the vertical axis of the apex beat’s address.' },
        { term: 'datum', def: 'The fixed starting reference a count hangs from; for the chest wall the datum is the sternal angle.' },
      ],
    },
    { kind: 'heading', text: 'The sternal angle: where counting begins' },
    {
      kind: 'para',
      text:
        'Counting on the chest wall has a starting problem, and the problem is the first rib. The 1st rib hides beneath the clavicle and cannot be reliably felt, so a count that begins there is a count already lost. Anatomy’s answer is the sternal angle — the transverse ridge where the manubrium meets the body of the sternum, palpable as a step under the examining fingers. The 2nd rib joins the sternum at the level of the angle, and that single fact converts the ridge into the rib-counting landmark for the whole wall: thumb on the angle, identify rib 2, and every space below is now numberable. This is the teaching convention, and the convention is deliberate — it starts the count from the one rib that can always be found.',
    },
    {
      kind: 'para',
      text:
        'The walk itself is short and worth rehearsing until it takes seconds. Thumb on the sternal angle; the ridge under it is rib 2. Slide down: the next ridge is rib 3, the next rib 4, the next rib 5 — and the space below rib 5 is the 5th intercostal space, the space the apex beat will occupy. Each space is named for the rib above it, so the counting never stalls: space 2 lies below rib 2, space 5 lies below rib 5. On a thin chest the ridges are crisp; on a heavy chest they are found by pressure rather than sight — but the datum does not change. Every address in this lesson, from the posts to the fissures to the crossings, hangs off this one walk, which is why the drills below keep asking you to start from the angle.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The first-rib trap',
      text:
        'The commonest corruption of the count is starting it from the 1st rib or from the clavicle and hoping. The 1st rib is buried, the clavicle is not a rib, and by the third space the count has drifted — after which every address read from it, including the apex beat and the tricuspid post, is wrong by a space. The repair is mechanical: go back to the sternal angle, confirm the ridge, restart at rib 2. Examiners know the drift, and stems that offer an address one space off the truth are harvesting exactly this error.',
    },
    { kind: 'heading', text: 'The heart’s four borders and the apex beat' },
    {
      kind: 'para',
      text:
        'Projected onto the wall, the heart casts 4 borders, and each border names its chamber. The right border is the right atrium. The inferior border is the right ventricle plus a left-ventricle sliver — the ventricle doing most of the near-wall work, with a sliver of the left ventricle arriving at the edge. The left border is the left ventricle. The superior border is the great vessels, the outflow trunks emerging above the rest. Count them aloud: four borders, five casters, one silhouette. The shape they build is a trapezoid set obliquely behind the sternum, tipped toward the patient’s left — and the pointed end of that trapezoid, where the left border and the inferior border meet, is the apex.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The heart casts 4 borders on the chest wall — the right atrium on the right, the right ventricle plus a left-ventricle sliver on the inferior edge, the left ventricle on the left, the great vessels above — and the apex beat marks the trapezoid’s tip at the 5th left intercostal space on the midclavicular line.',
      svg: anat3DFig1({ aria: 'the chest wall front on with the sternum, five counted ribs and the midclavicular line, the heart projected as a four border trapezoid with the apex beat marked in the 5th left intercostal space' }),
    },
    {
      kind: 'para',
      text:
        'The apex earns its own address, because it is the one cardiac structure the examining hand can feel rather than infer. The apex beat is the impulse of the left ventricle’s tip pressed against the wall, and its address is worth memorising as a sentence: the 5th left intercostal space, at or just medial to the midclavicular line. Find it by the walk — angle, rib 2, count down to the 5th space — then confirm the line, then press. What the finger reports is the left ventricle speaking through the wall; what a displaced apex reports is a map that has moved. The address is the single most examined sentence on the chest wall, and every later skill — auscultating the mitral post, reading the film’s apex, judging the borders — reuses it.',
    },
    {
      kind: 'para',
      text:
        'Read the borders as a chamber-by-chamber ledger and the projection becomes diagnostic rather than decorative. A border that bulges is a chamber enlarging in that direction; a border that is lost is a chamber or a window being obscured. The film version of the same argument arrives at the end of this lesson, where the borders can be measured — but the wall already carries the logic: right atrium on the right, right ventricle along the floor, left ventricle rising up the left, the great vessels above. Four borders, each named, each countable, each checkable against what the finger and the ear report. That is the heart half of the map, and it was drawn without opening anything.',
    },
    {
      kind: 'example',
      title: 'Worked example — fixing the apex beat at the bedside',
      steps: [
        'Stand on the patient’s right side and place the thumb on the sternal angle; confirm the transverse ridge before naming anything.',
        'Walk the count aloud: the ridge is rib 2; below it space 2; then rib 3, rib 4, rib 5 — and the space below rib 5 is the 5th intercostal space.',
        'Confirm the vertical axis: drop the midclavicular line from the midpoint of the clavicle on the patient’s left side.',
        'Press the finger pads into the 5th left intercostal space at or just medial to that line; the tap of the left ventricle against the fingers is the apex beat.',
        'Check the address as a sentence — the 5th left intercostal space, at or just medial to the midclavicular line — and say it in that order, because the order is the audit.',
      ],
      answer: 'The apex beat: the 5th left intercostal space, at or just medial to the midclavicular line — found by counting from the sternal angle.',
    },
    { kind: 'formula', name: 'The apex-beat address', latex: '\\text{the 5th left ICS, at or just medial to the midclavicular line}', note: 'The single most examined address on the chest wall: find the angle, count to the 5th space, confirm the line, then press.' },
    { kind: 'heading', text: 'The APE To Man posts: listening downstream' },
    {
      kind: 'para',
      text:
        'The posts convert the map from touch to hearing. Four of them are pinned to the wall, and the mnemonic that carries them spells a phrase: APE To Man. The letters run A, P, E, T, M — but the posts themselves are four: the aortic post at the right 2nd ICS at the sternal edge, the pulmonary post at the left 2nd ICS at the sternal edge, the tricuspid post at the lower left sternal edge in the 5th ICS, and the mitral post at the apex — the 5th ICS at the midclavicular line, the apex beat’s own address. The fifth letter, E, is Erb’s point, and it buys an extra listening spot between the pulmonary and tricuspid territory rather than a fifth post. Count the posts aloud: four formal addresses, one bonus ear.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The APE To Man map: the 4 listening posts around the sternum, each downstream of its valve’s ghosted seat — aortic at the right 2nd ICS sternal edge, pulmonary at the left 2nd ICS sternal edge, tricuspid at the lower left sternal edge (5th ICS), mitral at the apex (5th ICS MCL), with Erb’s point between.',
      svg: anat3DFig2({ aria: 'the sternum with four listening posts marked around it, the aortic and pulmonary posts at the second intercostal spaces, the tricuspid post at the lower left sternal edge, the mitral post on the midclavicular line, each with a flow arrow from its ghosted valve seat' }),
    },
    {
      kind: 'para',
      text:
        'Now the rule that prices every one of those addresses: sound travels with flow. The turbulent column that a valve’s sound rides leaves the valve with the blood and carries downstream along the vessel, surfacing at the wall wherever the column runs closest to the examiner. That is why each post sits downstream of its valve’s anatomical seat — the seat is where the valve is, the post is where the sound arrives, and the two are deliberately different addresses. The aortic valve’s seat is behind the sternum near the angle; its sound surfaces at the right 2nd ICS at the sternal edge. The pulmonary valve’s seat is its neighbour; the flow walks its sound to the left 2nd ICS at the sternal edge. The tricuspid seat sits low behind the sternum; the flow delivers it to the lower left sternal edge in the 5th ICS. The mitral seat points toward the apex region; its sound surfaces at the apex itself. None of the posts is a copy of its seat, and every one of them is downstream — count the arrows in Figure 2: four seats, four posts, four flows.',
    },
    {
      kind: 'derivation',
      title: 'Why the listening posts sit downstream of the valves’ seats',
      statement:
        'Derive the post addresses from one physical rule instead of memorising four coordinate pairs: sound is carried by the moving column of blood, so the listening address must sit where the column surfaces, not where the valve sits.',
      steps: [
        { label: 'The source', explanation: 'A valve’s sound is generated at the valve’s anatomical seat — behind the sternum, deep to the wall, out of the stethoscope’s direct reach.' },
        { label: 'The carrier', explanation: 'The sound does not radiate as from a loudspeaker; it rides the turbulent column of blood leaving the valve, and the column moves with the flow.' },
        { label: 'The surfacing', explanation: 'Wherever the column runs closest to the wall, its sound is best heard; that closest-to-wall point is the post — downstream of the seat by construction.' },
        { label: 'The count', explanation: 'Four valves make four columns, so the map needs exactly 4 posts: aortic at the right 2nd ICS sternal edge, pulmonary at the left 2nd ICS sternal edge, tricuspid at the lower left sternal edge (5th ICS), mitral at the apex (5th ICS MCL).' },
        { label: 'The check', explanation: 'No post equals its seat, and no seat equals a post — the difference between every pair is the flow. A stem that offers the seat as the listening address fails this rule.' },
      ],
      result: 'The posts are the flow’s addresses, not the valves’: 4 downstream listening points, each earned from the rule that sound travels with flow.',
    },
    {
      kind: 'para',
      text:
        'Erb’s point deserves its own paragraph, because the mnemonic hides it in plain sight. Its address is the left 3rd ICS at the sternal border — one space below the pulmonary post’s territory and well above the tricuspid’s — which is why the teaching calls it the extra ear: at one address it can catch sound from more than one valve as the flows pass beneath. The name is shared with the brachial plexus’s Erb’s point met in chapter 2, and the sharing is honest rather than confusing: both are named points fixed by counting, one on the shoulder, one on the sternum. On the ward it is the spot a murmuring chest is re-checked at when the four formal posts disagree; on the exam it is a one-line answer — the left 3rd ICS at the sternal border.',
    },
    {
      kind: 'example',
      title: 'Worked example — attributing a murmur to a post',
      steps: [
        'The finding: a harsh sound loudest at the lower left sternal edge in the 5th ICS.',
        'Place the address on the map first: the lower left sternal edge in the 5th ICS is the tricuspid post, counted from the sternal angle like any other address.',
        'Ask the flow question: which valve’s column surfaces here? The tricuspid valve’s seat is low behind the sternum, and its flow delivers the sound downstream to this post.',
        'Resist the seat trap: the tricuspid valve’s anatomical seat is not the listening address — sound travels with flow, so the post, not the seat, is where the ear belongs.',
        'Hence the attribution: a murmur loudest at the tricuspid post is read against the tricuspid valve, and the finding is reported by address — lower left sternal edge, 5th ICS.',
      ],
      answer: 'A murmur loudest at the lower left sternal edge in the 5th ICS is read at the tricuspid post — downstream of the tricuspid seat.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The 4 APE To Man posts: the address, the valve heard there, and the seat the sound leaves.',
      head: ['Post', 'Address (counted from the sternal angle)', 'Valve listened for', 'The seat the sound leaves'],
      rows: [
        ['aortic', 'right 2nd ICS at the sternal edge', 'aortic valve', 'the outflow seat behind the sternum at the angle level'],
        ['pulmonary', 'left 2nd ICS at the sternal edge', 'pulmonary valve', 'the neighbouring outflow seat behind the sternum'],
        ['tricuspid', 'lower left sternal edge, the 5th ICS', 'tricuspid valve', 'the low seat behind the sternum, nearer the right edge'],
        ['mitral', 'the apex — the 5th ICS at the midclavicular line', 'mitral valve', 'the seat pointing toward the apex region'],
        ['Erb’s point (the extra ear)', 'left 3rd ICS at the sternal border', 'the extra address, not a valve post', 'no seat of its own — a bonus listening point'],
      ],
    },
    { kind: 'heading', text: 'The fissure lines and the lobes they sort' },
    {
      kind: 'para',
      text:
        'The lung half of the map is drawn with two lines. The oblique fissure runs a long diagonal sweep: from the T3 spine posteriorly, forward and downward, to reach the wall at the 6th rib at the midclavicular line. On the right lung a second line joins it: the horizontal fissure, running along the 4th costal cartilage to the right sternal border. Together the two fissures partition the right lung into the three right lobes — upper, middle and lower — while the left lung keeps its own oblique fissure alone, with no horizontal partner. Count the right lung’s walls aloud: two fissure lines, three lobes, one sweep you can walk with a finger from behind to the front.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The fissure lines: the oblique fissure sweeps from the T3 spine posteriorly to the 6th rib at the midclavicular line, the horizontal fissure runs along the 4th costal cartilage to the right sternal border, and together the two separate the right lung’s three lobes — which is why upper lobes sound anteriorly and lower lobes posteriorly.',
      svg: anat3DFig3({ aria: 'two panels, the left showing the oblique fissure sweeping from the T3 spine down to the 6th rib at the midclavicular line, the right showing the right lung from the front with the horizontal fissure along the 4th costal cartilage to the right sternal border and the three right lobes named' }),
    },
    {
      kind: 'para',
      text:
        'The fissures are not decoration; they are the decision rule for auscultation. Each fissure is a wall between lobes, and sound crosses to the nearest wall-skin, so the fissures partition the chest wall itself into listening territories. Anteriorly, above the oblique’s sweep, the upper lobes face the stethoscope; posteriorly and below, the lower lobes own the wall. The teaching sentence is worth memorising whole: upper lobes sound anteriorly, lower lobes sound posteriorly — the fissures decide. Crackles heard at the posterior bases therefore belong to the lower lobes whatever the anterior chest says, and a finding confined to the front above the sweep is upper-lobe territory. When the map is held this way, auscultation stops being a hunt and becomes a lookup.',
    },
    {
      kind: 'derivation',
      title: 'Why the fissures decide which lobe sounds where',
      statement:
        'Derive the sounding rule from the fissure geometry: each lobe is a sealed compartment, bounded by fissure and wall, so the wall territory each lobe faces is fixed by where its bounding fissures meet the surface.',
      steps: [
        { label: 'The compartments', explanation: 'A fissure is a complete wall between lobes; above it one lobe, below it another — sound does not cross the fissure freely.' },
        { label: 'The sweep', explanation: 'The oblique fissure reaches the wall at the 6th rib at the midclavicular line and climbs back to the T3 spine, so it cuts the wall into an upper-front territory and a lower-back territory.' },
        { label: 'The second cut', explanation: 'On the right, the horizontal fissure along the 4th costal cartilage to the right sternal border slices the upper-front territory again, separating the upper lobe from the middle lobe anteriorly.' },
        { label: 'The consequence', explanation: 'The anterior chest above the sweeps faces upper-lobe tissue, and the middle lobe on the right; the posterior-inferior chest faces lower-lobe tissue.' },
        { label: 'The rule read aloud', explanation: 'Upper lobes sound anteriorly, lower lobes sound posteriorly — the fissures decide, and the decision is geometric, not a convention of convenience.' },
      ],
      result: 'The sounding map is inherited from the fissure lines: upper lobes anteriorly, lower lobes posteriorly, the middle lobe claimed anteriorly on the right by the horizontal fissure.',
    },
    { kind: 'heading', text: 'The vertical lines and the diaphragm domes' },
    {
      kind: 'para',
      text:
        'The lung map’s crossings were fixed in lesson 3.2, and this lesson reuses them as the floor of the map. On the midclavicular line the parietal pleura’s lower limit crosses at rib 8 and the lung’s inferior border at rib 6; on the midaxillary line the pair sits at rib 10 and rib 8; on the scapular line behind, at rib 12 and rib 10. Read the pattern aloud: on every line the lung sits 2 ribs above the pleura, and that 2-rib overlap is the costodiaphragmatic recess — the reserve the lung enters on inspiration. The parasternal line carries no such crossing pair, because medially the heart claims the wall and the cardiac notch intervenes. Figure 4 replots the ladder; the drills ask for it from memory.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The 4 vertical lines ladder — parasternal, midclavicular, midaxillary, scapular — with the lung and pleura crossings of lesson 3.2 recalled: pleura at rib 8, rib 10 and rib 12, lung at rib 6, rib 8 and rib 10, and the 2-rib overlap between each pair is the costodiaphragmatic recess.',
      svg: anat3DFig4({ aria: 'four vertical lines named parasternal, midclavicular, midaxillary and scapular, with rib gridlines and dots marking the lung and pleura crossings, the lung dots two ribs above the pleura dots' }),
    },
    {
      kind: 'table',
      caption: 'Table 2 · The crossings of lesson 3.2, recalled: the lung line, the pleura line and the 2-rib overlap between them.',
      head: ['Vertical line', 'Lung’s inferior border', 'Parietal pleura’s lower limit', 'The overlap'],
      rows: [
        ['midclavicular', 'rib 6', 'rib 8', '2 ribs — the costodiaphragmatic recess'],
        ['midaxillary', 'rib 8', 'rib 10', '2 ribs — the costodiaphragmatic recess'],
        ['scapular', 'rib 10', 'rib 12', '2 ribs — the costodiaphragmatic recess'],
        ['parasternal', 'no crossing pair — the cardiac notch claims the wall medially', 'no crossing pair', 'the heart’s neighbourhood'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The overlap is not waste',
      text:
        'The 2-rib gap between the lung line and the pleura line on every crossing looks like map slack, but it is the most functional address on the chart: it is the costodiaphragmatic recess, the reserve the lung spends when it expands on inspiration. The crossings are read on three of the four lines — midclavicular, midaxillary, scapular — and the pattern is deliberately regular, the lung 2 ribs above the pleura each time, because a regular pattern is a pattern you can audit: find one pair, expect the next, and a pair that breaks the rhythm is a finding. The map earns its keep twice — as addresses and as expectations.',
    },
    {
      kind: 'para',
      text:
        'Below the crossings, the floor of the chest is the diaphragm, and the floor is not level. The right dome of the diaphragm sits one intercostal space higher than the left, and the organ that prices the difference is the liver seated beneath the right dome. The asymmetry is normal and worth holding as a pair: find both domes on the film, count the spaces, and expect the right to be the higher. A film on which the left dome matches or overtops the right is not a normal film — the map has been broken from below. On the wall the same asymmetry is met as the liver’s dullness reaching higher on the right than on the left, one counted space of difference.',
    },
    { kind: 'heading', text: 'The film honesty: the cardiothoracic ratio' },
    {
      kind: 'para',
      text:
        'The map’s audit is the plain PA chest film, and the audit has one headline number. The cardiothoracic ratio is the cardiac width divided by the thoracic width, both measured at the same level on the same film, and in the normal adult it reads under 0.5 — the heart casts less than half the chest’s width. The teaching convention prices the film type too: the ratio is read on PA films, where the heart lies close to the detector; on AP films the geometry magnifies the silhouette and the ceiling is broken by the technique rather than by the heart. A CTR at or beyond 0.5 is therefore a finding, not a footnote: either the heart is enlarged or the film is not what it claims to be.',
    },
    { kind: 'formula', name: 'The cardiothoracic ratio (PA film)', latex: '\\mathrm{CTR} = \\frac{\\text{cardiac width}}{\\text{thoracic width}} < 0.5', note: 'Both widths measured at the same level on a PA film; under 0.5 is the normal ceiling, and a value at or beyond it is a finding.' },
    {
      kind: 'para',
      text:
        'The film also pays back every address the wall taught. The four borders reappear as the silhouette’s edges — right atrium on the right, the ventricular mass along the floor, the left ventricle up the left, the great vessels above — so a border read on the film can be named chamber by chamber exactly as the wall taught. The apex reappears where the left border and the floor meet, the wall address of the 5th left intercostal space now confirmed in shadow. The domes reappear with their one-space difference, the right held high by the liver. And the crossings of lesson 3.2 reappear as the lung edges and pleural lines whose overlap is the recess. Film and wall are one map, audited twice — that is the chapter’s surface promise, and it is kept.',
    },
    { kind: 'heading', text: 'Exam corner: the chest examined by counting' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame the surface chest as address questions, and the stem shapes are few and honest: the apex beat’s address; the 4 post addresses and the flow rule that explains them; Erb’s point; the fissure endpoints; the sounding rule; the dome relation; and the CTR ceiling of 0.5 on PA films. Nothing in that register asks for more than this lesson’s map — the honest preparation is to draw the map from memory, count aloud while drawing, and then drill the addresses until each is a sentence. The drill set below grades exactly those stem shapes, and the counting walk is the skill every one of them reuses.',
    },
    {
      kind: 'para',
      text:
        'Train for that register actively rather than by re-reading. Draw the wall map once from memory — angle, four borders, apex, four posts, two fissures, four lines, two domes — saying each address aloud as it lands, then check the drawing against Figures 1 to 4 and pay for every miscount with a redraw. When you read any chest text this week, run a finger along every address and expand it: which datum, which count, which rule put it there. The expansion is the skill the drills grade and the skill the ward borrows, because a chest examined by counting is a chest whose findings come with addresses attached — and an address can be checked by a second examiner, argued with, and re-counted.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'sternal angle', def: 'The palpable ridge at the manubriosternal joint — the rib-counting landmark, because the 2nd rib joins the sternum at its level.' },
        { term: 'APE To Man', def: 'The mnemonic spelling the listening addresses: Aortic (right 2nd ICS sternal edge), Pulmonary (left 2nd ICS sternal edge), Erb’s point (the extra, left 3rd ICS), Tricuspid (lower left sternal edge, 5th ICS), Mitral (the apex, 5th ICS MCL).' },
        { term: 'Erb’s point', def: 'The left 3rd ICS at the sternal border — the extra listening address between the pulmonary and tricuspid territory.' },
        { term: 'oblique fissure', def: 'The long fissure sweep from the T3 spine posteriorly to the 6th rib at the midclavicular line, partitioning upper from lower lobe.' },
        { term: 'horizontal fissure', def: 'The right lung’s second fissure, along the 4th costal cartilage to the right sternal border, claiming the middle lobe anteriorly.' },
        { term: 'cardiothoracic ratio', def: 'Cardiac width over thoracic width on a PA film, both at the same level; normal under 0.5, and a value at or beyond it is a finding.' },
      ],
    },
    {
      kind: 'para',
      text:
        'That is the surface priced: a map, not a picture — four borders and an apex for the heart, four posts hung on the flow rule, two fissure lines sorting which lobe sounds where, four vertical lines carrying the crossings, two domes one space apart, and a film whose ratio must stay under 0.5. The chest is now a counted object from wall to film. The next lesson keeps the anatomy but changes the species: the veterinary register prices the same chest across the animals — lobation, histology, embryology and splanchnology — and asks which of the human map’s rules survive the translation. The chapter’s final door is Veterinary Anatomy (Gross Anatomy, Histology And Embryology, Splanchnology), and it opens with the honest question of what the thorax looks like when the patient is not human.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself — 5 items',
      items: [
        {
          q: 'The apex beat is palpated at:',
          options: [
            'the 5th left intercostal space, at or just medial to the midclavicular line',
            'the 5th right intercostal space at the sternal edge',
            'the 3rd left intercostal space at the sternal border',
            'the 2nd left intercostal space at the sternal edge',
            'the xiphoid process in the midline',
          ],
          answer: 0,
          explain:
            'The pinned answer is (a): the apex beat’s address is the 5th left intercostal space, at or just medial to the midclavicular line — the left ventricle’s tip pressed against the wall, found by counting from the sternal angle. Why each wrong option fails: (b) the 5th right space is the wrong side entirely — no cardiac impulse is sought on the right, and the 5th ICS there carries no apex; (c) the 3rd left ICS at the sternal border is Erb’s point, a listening address, not the palpable apex; (d) the 2nd left ICS at the sternal edge is the pulmonary post, where the pulmonary valve’s sound is heard rather than an impulse felt; (e) the xiphoid is the sternum’s tailpiece in the midline — a landmark for the subcostal angle, never the apex. Only (a) reproduces the sentence in full: space, side and line.',
        },
        {
          q: 'The auscultation posts differ from the valves’ anatomical sites because:',
          options: [
            'the valves migrate during systole and the posts track them',
            'the posts mark the valves’ literal positions on the wall',
            'the stethoscope cannot hear through the sternum, so the seats are abandoned',
            'the posts sit upstream of the valves, before the flow arrives',
            'sound travels with flow — each post lies downstream of its valve’s seat',
          ],
          answer: 4,
          explain:
            'The rule is physical, not conventional: sound travels with flow, riding the turbulent column of blood away from the valve, so the listening address sits where the column surfaces at the wall — downstream of the seat, option (e). Why each wrong option fails: (a) the valves do not migrate; the seats are fixed anatomy and so are the posts, and no migration story survives the flow rule; (b) the posts are deliberately not the seats — a post that copied its seat would break the very rule the map is built on; (c) conduction through the sternum is not the reason; the posts exist because the sound moves with the blood, not because the wall blocks anything; (d) upstream is exactly backwards — the flow carries the sound away from the valve toward the post, never the reverse. Only (e) states the rule and its consequence in one line.',
        },
        {
          q: 'The sternal angle is the rib-counting landmark because:',
          options: [
            'the 2nd rib joins the sternum at its level, fixing a palpable datum from which the count walks down',
            'the 1st rib is easily felt beneath the clavicle and starts the count',
            'the xiphoid process carries every rib count directly',
            'the angle moves with breathing, so each space is recounted fresh',
            'the 3rd rib joins there in the teaching convention',
          ],
          answer: 0,
          explain:
            'The angle’s ridge is the manubriosternal joint, and the 2nd rib joins the sternum at its level — a datum the fingers can always recover, which is why the teaching convention starts the count there, option (a). Why each wrong option fails: (b) the 1st rib hides beneath the clavicle and cannot anchor a count — starting there is precisely the first-rib trap this lesson warned against; (c) the xiphoid is the sternum’s lower tailpiece and names no ribs; (d) the angle is a fixed joint, not a moving one — the count is trustworthy precisely because the datum does not move; (e) the joining rib is the 2nd, not the 3rd — the 3rd is counted below it, and Erb’s point’s address depends on that count being right. Only (a) gives the datum, the joining rib and the direction of the walk.',
        },
        {
          q: 'The oblique fissure runs:',
          options: [
            'from the T3 spine posteriorly, vertically down the vertebral line to rib 12',
            'horizontally along the 4th costal cartilage to the left sternal border',
            'from the T3 spine posteriorly to the 6th rib at the midclavicular line',
            'from the 6th rib at the midclavicular line upward to the 2nd rib at the sternal border',
            'from the 4th costal cartilage forward to the 2nd ICS at the sternal edge',
          ],
          answer: 2,
          explain:
            'The oblique fissure’s sweep is pinned as a sentence: from the T3 spine posteriorly, forward and downward, to the wall at the 6th rib at the midclavicular line — option (c). Why each wrong option fails: (a) the fissure does not drop vertically down the back, and rib 12 belongs to the pleural line of lesson 3.2, not to any fissure; (b) the horizontal course along the 4th costal cartilage belongs to the horizontal fissure, and that fissure runs to the right sternal border, not the left; (d) the sweep is read from behind forward — running it backwards invents a fissure that ends at the wrong rib and the wrong line; (e) that fragment splices the horizontal fissure’s cartilage onto the pulmonary post’s address — two different pins fused into one wrong line. Only (c) gives both endpoints in the right order.',
        },
        {
          q: 'On an adult PA chest film, the cardiothoracic ratio:',
          options: [
            'is measured only on lateral films, where the heart is widest',
            'reads under 0.5 — the heart casts less than half the thoracic width',
            'equals exactly 0.5 in every normal adult',
            'has no useful ceiling, because heart size varies too widely',
            'is read directly from the apex beat on the wall',
          ],
          answer: 1,
          explain:
            'The audit is a ratio of widths on the same film at the same level, and the normal ceiling is under 0.5 — the heart casts less than half the thoracic width on a PA film, option (b). Why each wrong option fails: (a) the ratio is a PA-film measurement in the teaching convention; the lateral film prices other things entirely; (c) exactly 0.5 is the ceiling itself, not the normal value — a film reading 0.5 is already a finding demanding an explanation; (d) the ceiling is the whole point of the audit: without it the film could flag neither cardiomegaly nor an AP-film technique error; (e) the apex beat fixes a wall address but is never divided into a thoracic width — the ratio is measured between film edges, not palpated. Only (b) states both the measurement and its ceiling.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Drills — the surface examined by counting',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Recite the 4 APE To Man posts with their exact addresses, in the mnemonic’s order.',
              solution: [
                'Setup: the mnemonic runs A, P, E, T, M, but the posts are four — the E is Erb’s point, the extra ear, so recite the four valve posts in letter order.',
                'Now take A and P: the aortic post sits at the right 2nd ICS at the sternal edge, and the pulmonary post at the left 2nd ICS at the sternal edge.',
                'So take T and M: the tricuspid post sits at the lower left sternal edge in the 5th ICS, and the mitral post at the apex — the 5th ICS at the midclavicular line.',
                'Check the count: four posts for four valves, each counted from the sternal angle, with Erb’s point (the left 3rd ICS at the sternal border) held apart as the extra.',
                'Hence the posts are: aortic — right 2nd ICS sternal edge; pulmonary — left 2nd ICS sternal edge; tricuspid — lower left sternal edge (5th ICS); mitral — the apex (5th ICS MCL).',
              ],
              answer: 'aortic: right 2nd ICS sternal edge · pulmonary: left 2nd ICS sternal edge · tricuspid: lower left sternal edge (5th ICS) · mitral: the apex (5th ICS MCL).',
            },
            {
              q: 'State the apex beat’s address as a full sentence, and name the chamber whose impulse it carries.',
              solution: [
                'Setup: the address must carry three facts — the space, the side and the vertical line — because the sentence is the audit.',
                'Now count it out: from the sternal angle the walk reaches the 5th intercostal space, and the side is the patient’s left.',
                'So fix the line: at or just medial to the midclavicular line, dropped from the midpoint of the clavicle.',
                'Check the chamber: the left border of the heart is the left ventricle, and the apex is its tip — the felt impulse is the left ventricle’s.',
                'Hence the apex beat is the 5th left intercostal space, at or just medial to the midclavicular line, carrying the left ventricle’s impulse.',
              ],
              answer: 'the 5th left intercostal space, at or just medial to the midclavicular line — the left ventricle’s impulse.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A colleague tries to count intercostal spaces downward from the 1st rib and loses the count by the 3rd space. Repair the method and re-derive the apex address.',
              solution: [
                'Setup: the error is a datum error — the count is being started from a rib that cannot be felt reliably.',
                'Now name the datum: the sternal angle, where the 2nd rib joins the sternum, is the ridge the fingers can always recover.',
                'So restart the walk: thumb on the angle, rib 2 confirmed, then count down — rib 3, rib 4, rib 5 — each space named for the rib above it.',
                'Check the endpoint: the space below rib 5 is the 5th intercostal space, and on the left it meets the midclavicular line at the apex beat’s address.',
                'Hence the method is: angle first, rib 2, count down to the 5th left ICS — the apex beat, at or just medial to the midclavicular line.',
              ],
              figures: [
                {
                  caption: 'The counting walk: the sternal angle fixes rib 2, the count steps down rib by rib, and the 5th ICS carries the apex beat at/just medial to the midclavicular line.',
                  svg: anat3DSol1({ aria: 'a four box chain walking from the sternal angle to rib 2, counting down through ribs 3, 4 and 5 to the 5th intercostal space, arriving at the apex beat address' }),
                },
              ],
              answer: 'count from the sternal angle (the 2nd rib), not the 1st rib; the apex beat is the 5th left ICS at/just medial to the midclavicular line.',
            },
            {
              q: 'Where does the oblique fissure meet the chest wall in front, and how is that point found from the sternal angle?',
              solution: [
                'Setup: the question asks for the anterior end of the sweep and the counting that reaches it.',
                'Now recall the sweep: the oblique fissure runs from the T3 spine posteriorly, forward and downward, to the wall.',
                'So fix the anterior end: the 6th rib at the midclavicular line — counted by the same walk that finds the apex, one space lower.',
                'Check the geometry: from that wall point the fissure climbs back and upward to the T3 spine, which is why the sweep reads forward-and-down from behind.',
                'Hence the oblique fissure reaches the wall at the 6th rib at the midclavicular line, walked out from the angle as rib 2 → 3 → 4 → 5 → 6.',
              ],
              answer: 'at the 6th rib at the midclavicular line — counted down from the angle as rib 2 → 3 → 4 → 5 → 6.',
            },
            {
              q: 'Name the 4 vertical lines of the chest map, and say on which of them the lung and pleura crossings of lesson 3.2 are read.',
              solution: [
                'Setup: the map’s vertical axis needs its four named lines before any crossing can be plotted.',
                'Now name them: the parasternal line beside the sternum’s edge, the midclavicular line from the clavicle’s midpoint, the midaxillary line from the axilla’s apex, and the scapular line behind.',
                'So attach the crossings: on the midclavicular line the pleura crosses at rib 8 and the lung at rib 6; on the midaxillary, rib 10 and rib 8; on the scapular, rib 12 and rib 10.',
                'Check the pattern: on each of those three lines the lung sits 2 ribs above the pleura — the overlap is the costodiaphragmatic recess.',
                'Hence the lines are parasternal, midclavicular, midaxillary and scapular, with the crossings read on the midclavicular, midaxillary and scapular lines.',
              ],
              answer: 'parasternal, midclavicular, midaxillary, scapular; crossings on the latter three — pleura at rib 8, rib 10, rib 12 and lung at rib 6, rib 8, rib 10.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Why does the aortic post sit at the right 2nd ICS at the sternal edge when the aortic valve’s seat is behind the sternum near the angle? Give the rule and its consequence.',
              solution: [
                'Setup: the question is the flow rule applied to one valve — the seat and the post are different by design.',
                'Now state the rule: sound travels with flow, riding the turbulent column of blood away from the valve toward the wall.',
                'So follow the column: the aortic flow carries the sound until it surfaces where the column runs closest to the wall — the right 2nd ICS at the sternal edge.',
                'Check the consequence: the seat (behind the sternum near the angle) and the post (the counted address) differ, and the difference is the flow itself.',
                'Hence the aortic post is downstream of the aortic seat, and the listening address is the right 2nd ICS at the sternal edge.',
              ],
              answer: 'sound travels with flow; the aortic post (right 2nd ICS sternal edge) lies downstream of the seat behind the sternum.',
            },
            {
              q: 'State the relation between the two diaphragm domes and name the organ that prices it.',
              solution: [
                'Setup: the domes are a paired finding, so the answer must state which is higher and by how much.',
                'Now state the relation: the right dome of the diaphragm sits one intercostal space higher than the left.',
                'So name the pricer: the liver sits beneath the right dome and holds it up — the asymmetry is normal anatomy, not pathology.',
                'Check the film reading: find both domes, count the spaces, and expect the right to be the higher by exactly that one space.',
                'Hence the right dome sits one intercostal space higher than the left, priced by the liver beneath it.',
              ],
              figures: [
                {
                  caption: 'The dome-height panel: the right dome sits one intercostal space higher than the left — the liver beneath the right dome prices the difference.',
                  svg: anat3DSol2({ aria: 'two diaphragm domes over a baseline, the right dome peaking one intercostal space above the left dome, with a bracket marking the one space difference' }),
                },
              ],
              answer: 'the right dome is one intercostal space higher than the left — the liver beneath it prices the difference.',
            },
            {
              q: 'A harsh systolic sound is loudest at the lower left sternal edge in the 5th ICS. Name the post, the valve read there, and the rule that sends the ear to that address.',
              solution: [
                'Setup: attribute the finding by address first, valve second, rule third.',
                'Now fix the address: the lower left sternal edge in the 5th ICS, counted from the sternal angle, is the tricuspid post.',
                'So read the valve: the tricuspid valve’s sound surfaces at this post, downstream of its seat low behind the sternum.',
                'Check the rule: sound travels with flow — the ear belongs at the post, never at the seat, and the seat is not the address.',
                'Hence the post is the tricuspid, the valve read there is the tricuspid, and the flow rule sends the ear downstream to that counted address.',
              ],
              answer: 'the tricuspid post — lower left sternal edge, 5th ICS — reading the tricuspid valve by the flow rule.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Crackles are heard at both posterior bases; the anterior chest is clear. Which lobes are involved, and which rule prices the finding?',
              solution: [
                'Setup: the finding is located by wall territory, so the sounding rule must be applied before any lobe is named.',
                'Now state the rule: upper lobes sound anteriorly, lower lobes sound posteriorly — the fissures decide, because each fissure walls one lobe off from the next.',
                'So apply it: the posterior bases are lower-lobe territory, and the clear anterior chest is consistent, because the upper lobes face forward.',
                'Check the geometry: the oblique fissure reaches the wall at the 6th rib at the midclavicular line and runs back to the T3 spine, cutting the posterior-inferior wall for the lower lobes.',
                'Hence the involved lobes are the lower lobes bilaterally, priced by the fissure rule — lower lobes sound posteriorly.',
              ],
              answer: 'the lower lobes — the fissures decide: lower lobes sound posteriorly, upper lobes anteriorly.',
            },
            {
              q: 'Name Erb’s point’s address and explain why the teaching keeps it as an extra ear on the auscultation map.',
              solution: [
                'Setup: the point is the mnemonic’s E, so the answer must give the address and its role between the posts.',
                'Now state the address: the left 3rd ICS at the sternal border — one space below the pulmonary post’s level, above the tricuspid’s.',
                'So explain the role: at one counted address the ear can catch sound from more than one valve as the flows pass beneath, which is why it is the extra ear.',
                'Check the count: the formal posts remain four; Erb’s point is a bonus address, not a fifth valve post.',
                'Hence Erb’s point is the left 3rd ICS at the sternal border — the extra listening address between the pulmonary and tricuspid territory.',
              ],
              answer: 'Erb’s point: the left 3rd ICS at the sternal border — the extra ear between the posts.',
            },
            {
              q: 'Trace the counting walk a teaching film uses on a PA film: begin at the sternal angle and name each landing down to the apex address.',
              solution: [
                'Setup: the trace is the counting walk itself, performed on the film’s visible ribs instead of the palpable ones.',
                'Now fix the datum: the sternal angle, where the 2nd rib joins the sternum — on the film the anterior ribs are counted from it.',
                'So walk the landings: rib 2 at the angle, then rib 3, rib 4, rib 5 — and the 5th intercostal space is the space below rib 5.',
                'Check the destination: on the patient’s left, the 5th space meets the midclavicular line at the apex — the left ventricle’s tip on the silhouette.',
                'Hence the walk is: angle → rib 2 → 3 → 4 → 5 → the 5th left ICS at/just medial to the midclavicular line.',
              ],
              answer: 'angle → rib 2 → rib 3 → rib 4 → rib 5 → the 5th left ICS at/just medial to the midclavicular line.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A PA film gives a cardiac width c and a thoracic width t measured at the same level. Define the ratio, state the normal ceiling, and say what a reading at the ceiling demands.',
              solution: [
                'Setup: the audit is a ratio of two widths on one film, so define it before reading it.',
                'Now define: the cardiothoracic ratio is c / t — the cardiac width over the thoracic width, both measured at the same level on the PA film.',
                'So state the ceiling: in the normal adult the ratio reads under 0.5 — the heart casts less than half the thoracic width.',
                'Check the breach: a reading at 0.5 or beyond is a finding — either the heart is enlarged or the film is not a true PA, because the AP technique magnifies the silhouette.',
                'Hence CTR = c / t, normal under 0.5 on a PA film; at or beyond the ceiling the film demands an explanation.',
              ],
              figures: [
                {
                  caption: 'The CTR panel: the cardiac width over the thoracic width, both measured on the same PA film — the normal ratio reads under 0.5.',
                  svg: anat3DSol3({ aria: 'a PA chest film schematic with the heart silhouette inside the thorax, a cardiac width arrow across the heart and a thoracic width arrow across the chest, and the ratio written as under 0.5' }),
                },
              ],
              answer: 'CTR = c / t; normal under 0.5 on a PA film; a reading at or beyond 0.5 is a finding, not a convention.',
            },
            {
              q: 'Two students argue about the same chest: one reports the loudest sound at the 5th left ICS on the midclavicular line; the other insists the mitral valve’s seat is nowhere near there. Settle the argument with the flow rule.',
              solution: [
                'Setup: the argument confuses two different pinned things — a listening address and a valve’s anatomical seat.',
                'Now fix the first student’s claim: the 5th left ICS at the midclavicular line is the apex — the mitral post, a counted address on the map.',
                'So fix the second student’s claim: the mitral valve’s seat is deep anatomy pointing toward the apex region, not a wall address at all.',
                'Check the rule: sound travels with flow, so the seat’s sound surfaces downstream at the post — the students described the same system from two ends.',
                'Hence both are right: the seat and the post differ by the flow, and the listening address is the apex — the mitral post at the 5th left ICS MCL.',
              ],
              answer: 'the post (the apex, 5th left ICS MCL) is downstream of the seat — sound travels with flow; both students described one rule.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Build the whole surface map in six lines, one rule or address per line: the counting datum, the heart’s borders, the apex, the posts, the fissures with the sounding rule, and the film audit.',
              solution: [
                'Setup: a six-line map must be recited in build order, each line checkable against the figures.',
                'Now lines one and two: the datum is the sternal angle, where the 2nd rib joins; and the heart casts 4 borders — right atrium, right ventricle plus a left-ventricle sliver, left ventricle, great vessels.',
                'So lines three and four: the apex beat is the 5th left ICS at/just medial to the midclavicular line; and the posts are four — aortic right 2nd, pulmonary left 2nd, tricuspid lower left sternal edge (5th ICS), mitral at the apex — sound travels with flow.',
                'Check lines five and six: the oblique fissure runs from the T3 spine to the 6th rib at the midclavicular line and the horizontal along the 4th costal cartilage, so upper lobes sound anteriorly and lower lobes posteriorly; and the film reads a CTR under 0.5 with the right dome one space higher.',
                'Hence the map is six counted lines, each priced by a rule, each checkable against the wall and the film.',
              ],
              answer: 'angle (the 2nd rib) → 4 borders → apex (5th left ICS MCL) → 4 posts downstream → fissures decide the sounding → CTR under 0.5, right dome higher.',
            },
            {
              q: 'Write the two-sentence handover that prices a chest by surface anatomy alone — one sentence for the heart half, one for the lung half — and defend each clause with its rule.',
              solution: [
                'Setup: a handover must carry addresses and rules, not impressions, so draft one sentence per half of the map.',
                'Now the heart sentence: the apex beat is felt in the 5th left intercostal space at/just medial to the midclavicular line, and the four posts — aortic right 2nd, pulmonary left 2nd, tricuspid lower left sternal edge, mitral at the apex — are listened to downstream of the seats because sound travels with flow.',
                'So the lung sentence: upper lobes sound anteriorly and lower lobes posteriorly — the oblique fissure runs from the T3 spine to the 6th rib at the midclavicular line and the horizontal along the 4th costal cartilage — and the right diaphragm dome sits one intercostal space higher.',
                'Check the defense: every clause is either an address (counted from the sternal angle) or a rule (flow, fissures, domes, ratio under 0.5), so a second examiner can re-derive each one.',
                'Hence the handover prices the chest as a counted object: addresses for the findings, rules for the addresses, and a film audit to close.',
              ],
              answer: 'heart: apex at the 5th left ICS MCL, 4 posts downstream of the seats; lungs: upper anterior, lower posterior, fissures decide, right dome one space higher.',
            },
          ],
        },
      ],
    },
  ],
}
