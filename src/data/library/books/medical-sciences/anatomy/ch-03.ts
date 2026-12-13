import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Anatomy — chapter 3 "The Thorax" (CLOSED COMPLETE by the
 * EXAM-GAP LANE run 17, the 555249 fire, 2026-12-13 — the ALL-SUBJECTS
 * rotation slot 3, the anatomy book's third exam-gap chapter; the whole
 * chapter as a five-seat swarm, one lesson per seat).
 *
 * The five seats: 3.1 'The Wall and the Intercostal Plane' (anat301 —
 * 93/93, 7,434 words, 4 body + 3 solution figures; the 12-pair cage in
 * three classes, the 11 spaces' VAN bundle between internal and
 * innermost, the needle law, the triangle of safety, flail chest);
 * 3.2 'The Pleural Recess and Its Consequences' (anat302 — 178/178,
 * 7,363 words, 4 + 3 figures; the 2-rib overlap recess, the 8/10/12 vs
 * 6/8/10 surface lines, the cupula risk, the 6-consequence register,
 * the safe tap); 3.3 'The Mediastinal Map Held' (anat303 — 94/94, 7,597
 * words, 5 + 3 figures; the 4-compartment model, the superior census of
 * 8, the recurrent-laryngeal hooks, the azygos trio, the T4/T5
 * convergence ladder); 3.4 'The Surface Anatomy with the Auscultation
 * Points' (anat304 — 92/92 after one context-dead relaunch on staged
 * remains, 8,365 words, 4 + 3 figures; the 4 borders, APE To Man, Erb's
 * point, the fissure lines, CTR < 0.5); 3.5 'Veterinary Anatomy (Gross
 * Anatomy, Histology And Embryology, Splanchnology)' (anat305 — 91/91,
 * 6,697 words, 5 + 3 figures; the BVSc branch census of 6, splanchnology,
 * the horse/ox/dog lobation table, the foregut lung bud's 5 stages with
 * the gestation ladder dog 63 / sheep 147 / ox 283 / horse 340).
 *
 * THE PIN REGISTER: docs/research/anatomy-ch03-wip/pin_check_anat301.py
 * (82/82 GREEN) pins every number the chapter prints and the five quiz
 * keys ([0,0,1,4,2] / [0,1,2,1,4] / [0,2,4,0,3] / [0,4,0,2,1] /
 * [1,0,0,3,4]) as pairwise distinct and library-fresh against the live
 * all-book census (the NEAR-PERMUTATION class — the all-120-permutations
 * pool is exhausted at 505 live keys — with the cs lane's in-flight
 * alg-1 keys excluded by foresight). Engine law held: verify-first, all
 * five engines green before assembly. The assembler keeps each seat's
 * prefixed helpers (anat3A..anat3E); the shipped lesson objects are
 * byte-pass-through from the parts.
 */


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


/* ================================================================
   ANATOMY 3.2 · The Pleural Recess and Its Consequences — seat 3-B
   Vivid palette + svg helpers, all prefixed anat3B (collision-safe).
   ================================================================ */

const anat3BPAL = {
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

const anat3BFONT = 'system-ui, sans-serif'

function anat3BSvg(w: number, h: number, aria: string, inner: string): string {
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${aria}" font-family="${anat3BFONT}">` +
    `<rect x="0" y="0" width="${w}" height="${h}" fill="${anat3BPAL.paper}"/>` +
    inner +
    '</svg>'
  )
}

function anat3BTxt(
  x: number,
  y: number,
  s: string,
  o?: { size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; bold?: boolean },
): string {
  const size = o?.size ?? 13
  const fill = o?.fill ?? anat3BPAL.ink
  const anchor = o?.anchor ?? 'start'
  const weight = o?.bold ? ' font-weight="700"' : ''
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight}>${s}</text>`
}

function anat3BLine(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number, dash?: string): string {
  const sw = w ?? 2
  const d = dash ? ` stroke-dasharray="${dash}"` : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${sw}"${d} stroke-linecap="round"/>`
}

function anat3BDot(cx: number, cy: number, r: number, fill: string, stroke?: string): string {
  const s = stroke ? ` stroke="${stroke}" stroke-width="1.4"` : ''
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${s}/>`
}

function anat3BArrow(x1: number, y1: number, x2: number, y2: number, stroke: string, w?: number): string {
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

function anat3BBox(x: number, y: number, w: number, h: number, fill: string, stroke: string, sw?: number): string {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${fill}" stroke="${stroke}" stroke-width="${sw ?? 2}"/>`
}

/* ---------------- body figure builders ({ aria } contract) ---------------- */

function anat3BFig1({ aria }: { aria: string }): string {
  const W = 720
  const H = 372
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'one sac, two layers, no airspace · the potential space', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // the parietal sac (rounded box) with the cervical dome on top
  p.push(anat3BBox(50, 118, 430, 210, anat3BPAL.white, anat3BPAL.structure, 2.4))
  p.push(`<path d="M150,118 Q260,62 370,118" fill="${anat3BPAL.white}" stroke="${anat3BPAL.structure}" stroke-width="2.4"/>`)
  p.push(anat3BTxt(260, 52, 'cervical cupula — the dome above the clavicle', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // the lung inside, wrapped in visceral pleura
  p.push(`<ellipse cx="230" cy="212" rx="128" ry="64" fill="${anat3BPAL.tintB}" stroke="${anat3BPAL.teal}" stroke-width="2"/>`)
  p.push(anat3BTxt(230, 204, 'the lung', { size: 12.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  p.push(anat3BTxt(230, 224, 'wrapped in the visceral pleura', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // parietal lining label just inside the sac wall
  p.push(anat3BTxt(265, 136, 'parietal pleura — lining the wall', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.structure }))
  // the potential-space arrow into the gap
  p.push(anat3BArrow(432, 268, 402, 236, anat3BPAL.accent, 2.2))
  p.push(anat3BTxt(472, 292, 'the potential space', { size: 11, anchor: 'end', bold: true, fill: anat3BPAL.accent }))
  // the 4 parts of the parietal pleura, as a legend column
  p.push(anat3BTxt(600, 104, 'the 4 parts of the parietal pleura', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  const parts = [
    { n: 'costal', d: 'the rib cage’s walls' },
    { n: 'diaphragmatic', d: 'the floor' },
    { n: 'mediastinal', d: 'the wall between the sacs' },
    { n: 'cervical cupula', d: 'the dome over the apex' },
  ]
  for (let i = 0; i < parts.length; i++) {
    const y = 118 + i * 52
    p.push(anat3BBox(502, y, 196, 40, anat3BPAL.white, anat3BPAL.conn, 1.6))
    p.push(anat3BDot(520, y + 14, 5, anat3BPAL.accent))
    p.push(anat3BTxt(532, y + 18, parts[i].n, { size: 11.5, anchor: 'start', bold: true, fill: anat3BPAL.ink }))
    p.push(anat3BTxt(600, y + 33, parts[i].d, { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  }
  // bottom ledger
  p.push(anat3BTxt(260, 350, 'two layers: visceral on the lung, parietal on the wall', { size: 11.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(260, 366, 'between them a thin serous film — wet glue, never air', { size: 11, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BFig2({ aria }: { aria: string }): string {
  const W = 720
  const H = 372
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'the surface-line ladder · pleura 8 · 10 · 12 vs lung 6 · 8 · 10', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  const panels = [
    { x: 40, head: 'midclavicular line', pleura: 8, lung: 6 },
    { x: 270, head: 'midaxillary line', pleura: 10, lung: 8 },
    { x: 500, head: 'scapular / vertebral line', pleura: 12, lung: 10 },
  ]
  for (const c of panels) {
    p.push(anat3BTxt(c.x + 90, 66, c.head, { size: 12, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
    // the 2-rib overlap band, shaded
    p.push(`<rect x="${c.x + 10}" y="122" width="160" height="74" fill="${anat3BPAL.tintB}"/>`)
    // pleural reflection bar (higher)
    p.push(anat3BBox(c.x + 10, 100, 160, 22, anat3BPAL.tintA, anat3BPAL.conn, 2))
    p.push(anat3BTxt(c.x + 90, 115, `pleura · rib ${c.pleura}`, { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
    // lung border bar (2 ribs lower)
    p.push(anat3BBox(c.x + 10, 196, 160, 22, anat3BPAL.white, anat3BPAL.structure, 2))
    p.push(anat3BTxt(c.x + 90, 211, `lung · rib ${c.lung}`, { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
    // band labels
    p.push(anat3BTxt(c.x + 90, 154, 'the 2-rib overlap', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
    p.push(anat3BTxt(c.x + 90, 172, 'the recess reserve', { size: 10, anchor: 'middle', fill: anat3BPAL.accent }))
    // the arithmetic, with the true minus
    p.push(anat3BTxt(c.x + 90, 244, `${c.pleura} − ${c.lung} = 2`, { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  }
  p.push(anat3BTxt(360, 288, 'counted aloud: pleura 8 · 10 · 12 and lung 6 · 8 · 10, read down the same three vertical lines', { size: 12, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(360, 312, 'below the lung’s inferior border the sac keeps 2 spare rib spaces at every vertical line', { size: 11.5, anchor: 'middle', fill: anat3BPAL.mid }))
  p.push(anat3BTxt(360, 338, 'that constant band is the costodiaphragmatic recess — and it deepens on inspiration', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(360, 360, 'the oblique fissure reaches the 6th rib at the midclavicular line; the horizontal fissure follows the 4th costal cartilage', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BFig3({ aria }: { aria: string }): string {
  const W = 720
  const H = 344
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'the costodiaphragmatic recess · quiet expiration vs deep inspiration', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // left panel — quiet expiration: dome high, recess thin
  p.push(anat3BBox(50, 76, 270, 178, anat3BPAL.white, anat3BPAL.structure, 2))
  p.push(anat3BTxt(185, 66, 'quiet expiration', { size: 12, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  p.push(`<path d="M70,172 Q185,128 300,172 L300,192 Q185,152 70,192 Z" fill="${anat3BPAL.tintA}" stroke="none"/>`)
  p.push(`<path d="M70,172 Q185,128 300,172" fill="none" stroke="${anat3BPAL.teal}" stroke-width="2.2"/>`)
  p.push(`<path d="M70,192 Q185,152 300,192" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BTxt(185, 166, 'recess, thin', { size: 10, anchor: 'middle', fill: anat3BPAL.accent }))
  p.push(anat3BTxt(185, 214, 'the diaphragm’s dome sits high', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  p.push(anat3BTxt(185, 240, 'the lung’s border follows just above it', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  // right panel — deep inspiration: dome descends, recess deepens
  p.push(anat3BBox(400, 76, 270, 178, anat3BPAL.white, anat3BPAL.structure, 2))
  p.push(anat3BTxt(535, 66, 'deep inspiration', { size: 12, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  p.push(`<path d="M420,168 Q535,116 650,168 L650,240 Q535,208 420,240 Z" fill="${anat3BPAL.tintA}" stroke="none"/>`)
  p.push(`<path d="M420,168 Q535,116 650,168" fill="none" stroke="${anat3BPAL.teal}" stroke-width="2.2"/>`)
  p.push(`<path d="M420,240 Q535,208 650,240" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BTxt(535, 190, 'recess, deep', { size: 10.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(535, 272, 'the dome descends and flattens', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  // the deepening arrow between the panels
  p.push(anat3BArrow(332, 160, 392, 160, anat3BPAL.accent, 2.2))
  p.push(anat3BTxt(362, 148, 'it deepens', { size: 10.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  // shared ledger
  p.push(anat3BTxt(360, 288, 'the parietal line is nailed to the wall; the lung’s border follows, but never fills — inspiration spends the reserve', { size: 11.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(360, 310, 'this is why fluid pools here first, and why the safe tap aims here', { size: 11.5, anchor: 'middle', fill: anat3BPAL.accent }))
  p.push(anat3BTxt(360, 332, 'teal = the lung’s inferior border · orange = the diaphragmatic floor of the sac', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BFig4({ aria }: { aria: string }): string {
  const W = 720
  const H = 432
  const p: string[] = []
  p.push(anat3BTxt(360, 26, 'one cavity, six priced consequences', { size: 15, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // the centre node
  p.push(anat3BDot(360, 216, 54, anat3BPAL.tintA, anat3BPAL.conn))
  p.push(anat3BTxt(360, 208, 'the pleural', { size: 12.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  p.push(anat3BTxt(360, 226, 'cavity', { size: 12.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  p.push(anat3BTxt(360, 244, 'a potential space', { size: 9.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // the six consequence panels
  const cons = [
    { x: 30, y: 70, n: 'pneumothorax', d1: 'air enters the sac;', d2: 'the lung falls away', warn: false },
    { x: 30, y: 185, n: 'tension pneumothorax', d1: 'each breath pumps air in —', d2: 'the mediastinum shifts AWAY', warn: true },
    { x: 30, y: 300, n: 'pleural effusion', d1: 'fluid gathers;', d2: 'the costophrenic angle blunts first', warn: false },
    { x: 480, y: 70, n: 'haemothorax', d1: 'blood fills the sac', d2: 'after injury', warn: false },
    { x: 480, y: 185, n: 'empyema', d1: 'pus in the sac;', d2: 'the sac must be drained', warn: false },
    { x: 480, y: 300, n: 'pleurisy', d1: 'inflamed pleura — sharp,', d2: 'localised, breath-tied pain', warn: false },
  ]
  for (const c of cons) {
    p.push(anat3BBox(c.x, c.y, 210, 100, anat3BPAL.white, c.warn ? anat3BPAL.warn : anat3BPAL.structure, c.warn ? 2.4 : 2))
    p.push(anat3BTxt(c.x + 105, c.y + 26, c.n, { size: 12, anchor: 'middle', bold: true, fill: c.warn ? anat3BPAL.warn : anat3BPAL.ink }))
    p.push(anat3BTxt(c.x + 105, c.y + 50, c.d1, { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
    p.push(anat3BTxt(c.x + 105, c.y + 68, c.d2, { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  }
  // fan arrows from the centre
  p.push(anat3BArrow(308, 194, 248, 122, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(304, 222, 248, 234, anat3BPAL.warn, 2.2))
  p.push(anat3BArrow(308, 240, 248, 348, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(412, 194, 472, 122, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(416, 222, 472, 234, anat3BPAL.conn, 1.8))
  p.push(anat3BArrow(412, 240, 472, 348, anat3BPAL.conn, 1.8))
  // the tension shift, arrowed AWAY inside its own panel
  p.push(anat3BArrow(48, 266, 96, 266, anat3BPAL.warn, 2))
  p.push(anat3BTxt(102, 270, 'pushed AWAY', { size: 10, anchor: 'start', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(360, 416, 'every consequence is the same honesty priced six ways: the sac holds film — not air, not blood, not pus', { size: 11.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  return anat3BSvg(W, H, aria, p.join(''))
}

/* ---------------- solution figure builders ---------------- */

function anat3BSol1({ aria }: { aria: string }): string {
  const W = 560
  const H = 282
  const p: string[] = []
  p.push(anat3BTxt(280, 24, 'the safe tap · the needle meets the rib’s upper edge', { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // skin line
  p.push(anat3BLine(50, 46, 490, 46, anat3BPAL.grid, 1.6))
  p.push(anat3BTxt(486, 40, 'skin and soft tissue', { size: 10, anchor: 'end', fill: anat3BPAL.mid }))
  // the rib above, with the VAN bundle on its LOWER border
  p.push(anat3BBox(50, 66, 440, 26, anat3BPAL.tintA, anat3BPAL.conn, 1.8))
  p.push(anat3BTxt(478, 84, 'the rib above', { size: 10.5, anchor: 'end', fill: anat3BPAL.ink }))
  p.push(anat3BDot(170, 98, 4, anat3BPAL.warn))
  p.push(anat3BDot(200, 98, 4, anat3BPAL.warn))
  p.push(anat3BDot(230, 98, 4, anat3BPAL.warn))
  p.push(anat3BTxt(170, 114, 'V', { size: 10, anchor: 'middle', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(200, 114, 'A', { size: 10, anchor: 'middle', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(230, 114, 'N', { size: 10, anchor: 'middle', bold: true, fill: anat3BPAL.warn }))
  p.push(anat3BTxt(250, 114, 'the VAN bundle rides the rib’s lower border — lesson 3.1', { size: 10, anchor: 'start', fill: anat3BPAL.warn }))
  // the fluid line
  p.push(anat3BLine(50, 134, 490, 134, anat3BPAL.sep, 1.8, '6 4'))
  p.push(anat3BTxt(486, 148, 'the fluid line — tap below it', { size: 10, anchor: 'end', fill: anat3BPAL.tealInk }))
  // the rib below
  p.push(anat3BBox(50, 164, 440, 26, anat3BPAL.tintA, anat3BPAL.conn, 1.8))
  p.push(anat3BTxt(478, 182, 'the rib below', { size: 10.5, anchor: 'end', fill: anat3BPAL.ink }))
  // the needle, stopping just above the lower rib’s upper edge
  p.push(anat3BArrow(430, 246, 344, 152, anat3BPAL.accent, 2.4))
  p.push(anat3BTxt(280, 240, 'enter just ABOVE the lower rib’s upper edge', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(280, 258, 'never across the lower border of the rib above — VAN waits there', { size: 10.5, anchor: 'middle', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(280, 276, 'the safe corridor is the space’s floor, below the fluid line', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BSol2({ aria }: { aria: string }): string {
  const W = 560
  const H = 272
  const p: string[] = []
  p.push(anat3BTxt(280, 24, 'the effusion blunts the costophrenic angle first', { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // left panel — the sharp, clear angle
  p.push(anat3BTxt(160, 56, 'sharp angle — clear sac', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.tealInk }))
  p.push(anat3BLine(60, 66, 60, 214, anat3BPAL.structure, 2.4))
  p.push(`<path d="M60,196 Q160,146 260,196" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BDot(74, 191, 4.5, anat3BPAL.teal))
  p.push(anat3BTxt(112, 204, 'sharp corner', { size: 10, anchor: 'start', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(160, 232, 'the wall meets the dome in a point', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  // right panel — the blunted angle under fluid
  p.push(anat3BTxt(400, 56, 'blunted angle — fluid below', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BLine(300, 66, 300, 214, anat3BPAL.structure, 2.4))
  p.push(`<path d="M300,188 L300,214 L500,214 L500,192 Q400,162 300,188 Z" fill="${anat3BPAL.tintA}" stroke="none"/>`)
  p.push(`<path d="M300,188 Q400,162 500,192" fill="none" stroke="${anat3BPAL.accent}" stroke-width="2.2"/>`)
  p.push(anat3BTxt(400, 198, 'fluid', { size: 11, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(430, 150, 'the corner is lost', { size: 10, anchor: 'middle', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(400, 232, 'fluid climbs the wall as a meniscus', { size: 10, anchor: 'middle', fill: anat3BPAL.mid }))
  // shared ledger
  p.push(anat3BTxt(280, 250, 'the earliest fluid hides in the 2-rib overlap — the same recess the breath uses as its reserve', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(280, 266, 'read the angles first: the costophrenic angle blunts before any line looks high', { size: 10.5, anchor: 'middle', fill: anat3BPAL.accent }))
  return anat3BSvg(W, H, aria, p.join(''))
}

function anat3BSol3({ aria }: { aria: string }): string {
  const W = 560
  const H = 284
  const p: string[] = []
  p.push(anat3BTxt(280, 24, 'the cupula risk panel · the dome clears the clavicle', { size: 13, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // the cupula dome above the clavicle
  p.push(`<path d="M140,170 Q240,58 340,170 Z" fill="${anat3BPAL.tintB}" stroke="${anat3BPAL.accent}" stroke-width="2.4"/>`)
  p.push(anat3BTxt(240, 138, 'the cervical cupula', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.accent }))
  p.push(anat3BTxt(240, 156, 'the sac’s dome', { size: 10, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // clavicle
  p.push(anat3BBox(70, 170, 340, 18, anat3BPAL.white, anat3BPAL.structure, 2))
  p.push(anat3BTxt(240, 183, 'clavicle', { size: 11.5, anchor: 'middle', bold: true, fill: anat3BPAL.ink }))
  // first rib
  p.push(anat3BBox(110, 206, 260, 14, anat3BPAL.white, anat3BPAL.teal, 1.8))
  p.push(anat3BTxt(240, 217, 'first rib', { size: 10.5, anchor: 'middle', fill: anat3BPAL.tealInk }))
  // the warning call-out
  p.push(anat3BArrow(442, 92, 312, 112, anat3BPAL.warn, 2))
  p.push(anat3BTxt(548, 88, 'a neck wound above the clavicle', { size: 10.5, anchor: 'end', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(548, 104, 'can open the sac', { size: 10.5, anchor: 'end', fill: anat3BPAL.warn }))
  p.push(anat3BTxt(280, 250, 'the dome clears both the clavicle and the first rib — the neck-injury risk zone', { size: 11, anchor: 'middle', fill: anat3BPAL.tealInk }))
  p.push(anat3BTxt(280, 268, 'needles and blades that cross this line enter the sac from the neck side', { size: 10.5, anchor: 'middle', fill: anat3BPAL.mid }))
  return anat3BSvg(W, H, aria, p.join(''))
}

/* ================================================================
   THE LESSON — sections staged heading by heading
   ================================================================ */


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

export const lessonAnat302: Lesson = {
  id: 'anat-the-pleural-recess-and-its-consequences',
  number: '3.2',
  title: 'The Pleural Recess and Its Consequences',
  concepts: [
    'pleural cavity',
    'costodiaphragmatic recess',
    'costomediastinal recess',
    'pleural surface lines',
    'pneumothorax',
    'pleural effusion',
  ],
  objectives: [
    'State the two pleural layers and say why the pleural cavity is a potential space, not an airspace.',
    'Name the 4 parts of the parietal pleura and the 3 crossings of each inferior line.',
    'Count the 2-rib overlap at every vertical line and price it as the costodiaphragmatic recess.',
    'Use the innervation honesty to localise pleural pain and to place a safe tap just above the rib’s upper edge.',
    'Avoid the consequence traps: the tension shift AWAY, the blunted angle first, and the cupula above the clavicle.',
  ],
  prerequisites: ['anat-the-wall-and-the-intercostal-plane'],
  blocks: [
    { kind: 'heading', text: 'The glue-and-water honesty: two wet layers, one potential space' },
    {
      kind: 'para',
      text:
        'Lesson 3.1 built the wall: the ribs, the intercostal planes, and the VAN law that governs everything travelling between them. This lesson does the obvious next thing — it looks at what the wall encloses — and immediately meets a claim that sounds too small to matter: the lung does not sit in a bag of air. It sits in a bag of fluid, and the bag is vanishingly thin. The lung’s surface is covered by one slippery sheet, the visceral pleura; the wall’s inner face is lined by a second slippery sheet, the parietal pleura; and the two sheets lie pressed against each other with nothing between them but a thin film of serous fluid. Count the layers aloud, because the count is the anatomy: exactly 2 — visceral on the lung, parietal on the wall.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Definition — the pleural cavity',
      text:
        'The pleural cavity is the potential space between the visceral pleura (on the lung) and the parietal pleura (on the wall). In health it is not a cavity at all but a thin serous film that couples the lung to the wall so the two can slide on each other; it contains no air. Disease can convert the potential space into a real one — with air, fluid, blood or pus — and every one of those conversions is one of this lesson’s priced consequences.',
    },
    {
      kind: 'para',
      text:
        'The glue-and-water honesty is the physics that makes the whole arrangement work. The film of serous fluid behaves like a layer of water between two panes of glass: the panes slide easily, yet they are enormously hard to pull apart. That dual property — cheap sliding, expensive separation — is exactly what breathing needs. The lung has no muscle of its own; it can only follow the wall. When the diaphragm descends and the ribs swing up, the parietal sheet is carried with them, and the wet coupling drags the visceral sheet — the lung itself — after it. The sac slides because it is wet, and the lung breathes because the sac is sealed. Break the seal, and the coupling is gone: air rushes into the potential space, the lung falls away from the wall, and you have named your first consequence, the pneumothorax, before the register is even opened.',
    },
    {
      kind: 'para',
      text:
        'Why call it a potential space rather than a cavity? Because in health there is no space to point at: the two sheets are apposed, lubricated, and functionally continuous. The space is a promise, not a room — a room that stands ready to open, and that opens only under disease. This is why every later question in the lesson is a question about what can enter the room: air, fluid, blood, pus, or nothing but inflammation. The register is short, and it is worth previewing here so the anatomy never feels decorative: pneumothorax, tension pneumothorax, pleural effusion, empyema, haemothorax and pleurisy — six priced outcomes of one thin film. Figure 1 draws the sac and its two layers, with the 4 parts of the parietal sheet named around it.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 · The two pleural layers and the potential space between them: the lung wrapped in visceral pleura inside the parietal sac, whose 4 parts — costal, diaphragmatic, mediastinal and the cervical cupula — line the wall around it.',
      svg: anat3BFig1({ aria: 'a sac diagram with the lung wrapped in visceral pleura inside the parietal sac, a cervical dome above, and a legend column naming the 4 parts of the parietal pleura' }),
    },
    {
      kind: 'terms',
      items: [
        { term: 'pleural cavity', def: 'The potential space between the visceral and parietal pleurae, holding a thin serous film and no air; it becomes a real cavity only under disease.' },
        { term: 'visceral pleura', def: 'The sheet covering the lung itself, continuous with the parietal sheet around the hilum; it feels nothing locally.' },
        { term: 'parietal pleura', def: 'The sheet lining the wall of the chest from within — costal, diaphragmatic, mediastinal and cervical (cupula) — somatic and pain-sensitive.' },
        { term: 'costal pleura', def: 'The parietal part lining the ribs and intercostal spaces, the largest of the 4 parts, supplied by the intercostal nerves.' },
        { term: 'mediastinal pleura', def: 'The parietal part facing the mediastinum, the wall between the two pleural sacs — the sheet this chapter’s next lesson maps.' },
        { term: 'cervical cupula', def: 'The dome of parietal pleura over the lung’s apex, rising above the clavicle and the first rib — the neck-injury risk zone.' },
      ],
    },
    { kind: 'heading', text: 'The 4 parts of the parietal pleura' },
    {
      kind: 'para',
      text:
        'A sheet that lines a wall takes its name from the wall it lines, and the chest wall has exactly 4 named regions. The costal pleura lines the ribs and intercostal spaces — the largest part, the one a tap or a chest drain crosses. The diaphragmatic pleura lines the floor, the dome of the diaphragm, and it is the floor that the recesses of this lesson are built against. The mediastinal pleura faces the mediastinum, the thick middle wall between the two pleural sacs; it is the least mobile and the most map-worthy, because the heart and great vessels sit immediately behind it. The cervical pleura rises above the first rib as the cupula, a dome of membrane that climbs into the root of the neck. Count them aloud: costal, diaphragmatic, mediastinal, cervical cupula — exactly 4 parts, and every clinical question about "the parietal pleura" is answered by first asking which of the 4 the question is touching.',
    },
    {
      kind: 'para',
      text:
        'Two of the 4 earn a second sentence each. The cupula is the only part of the sac that leaves the thorax: it rises above the clavicle and above the first rib, which means a wound, an injection or a nerve block placed at the root of the neck is operating directly over the sealed sac. That is the neck-injury risk zone, and the safe-tap and safe-block literature prices it every time: the dome is where a sealed space and an exposed skin surface stand closer together than anywhere else in the body. The mediastinal pleura, meanwhile, is the door to the rest of the chapter: it is the lateral face of the mediastinum, and lesson 3.3 will walk that middle compartment and hand you the map the two sacs share. When this lesson says "the sac is sealed", the mediastinal sheet is one of the four walls doing the sealing.',
    },
    {
      kind: 'para',
      text:
        'The visceral sheet has a different constitution from all 4 parietal parts, and the difference is not structural but sensory. The visceral pleura is continuous with the lung and shares the lung’s quietness: it feels nothing locally. The parietal sheet, lining a somatic wall, is wired like skin — and that asymmetry, quiet lung and loud wall, is the single most clinically useful sentence in this lesson. It will be priced properly in the innervation section below, but plant it now, because it decides where pain points and where a patient’s finger lands when pleurisy strikes.',
    },
    { kind: 'heading', text: 'The surface-line ladder: where the sac and the lung diverge' },
    {
      kind: 'para',
      text:
        'Now put numbers on the sac and on the lung, because the divergence between them is the lesson’s engine. The parietal pleura’s inferior reflection is nailed to the wall, so it can be drawn on the chest as a fixed line, and the teaching convention reads it down three vertical lines: it crosses the midclavicular line at rib 8, the midaxillary line at rib 10, and the scapular (vertebral) line at rib 12 — 3 crossings. The lung’s inferior border is not nailed to anything; it rides above the sac’s floor, and it crosses the same three lines higher up: rib 6 at the midclavicular line, rib 8 at the midaxillary line, and rib 10 at the scapular line — again 3 crossings. Counted aloud, the two ladders make 6 crossings, and the examiners ask for them as a draw-and-label because a drawn ladder cannot hide an error.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 · The surface-line ladder: the pleural reflection crosses rib 8, 10 and 12 down the midclavicular, midaxillary and scapular lines while the lung crosses rib 6, 8 and 10, leaving a constant 2-rib overlap at every vertical line.',
      svg: anat3BFig2({ aria: 'three panels comparing pleural and lung inferior lines, with pleura at ribs 8, 10 and 12 sitting two rib spaces below the lung at ribs 6, 8 and 10, and the overlap shaded in each panel' }),
    },
    {
      kind: 'para',
      text:
        'Set the two ladders side by side and the arithmetic announces itself. At the midclavicular line, 8 − 6 = 2; at the midaxillary line, 10 − 8 = 2; at the scapular line, 12 − 10 = 2. The overlap is not an accident of one line but a constant: at every vertical line, the sac continues 2 rib spaces below where the lung stops. That band is spare wall — sac with nothing filling it, wall where the lung has withdrawn. The teaching convention draws it, names it, and prices it in one sentence: below the lung’s inferior border, the costal and diaphragmatic pleurae continue as the costodiaphragmatic recess, a reserve the breath spends. Table 1 sets the whole ladder in one view, and the numbers are the census: copy them exactly, never round them, and never let a revision note carry a different pair.',
    },
    {
      kind: 'table',
      caption: 'Table 1 · The surface-line ladder read down three vertical lines: pleural reflection, lung’s inferior border, and the constant overlap.',
      head: ['Vertical line', 'Pleural reflection crosses', 'Lung’s inferior border crosses', 'Overlap below the lung'],
      rows: [
        ['midclavicular', 'rib 8', 'rib 6', '2 rib spaces'],
        ['midaxillary', 'rib 10', 'rib 8', '2 rib spaces'],
        ['scapular / vertebral', 'rib 12', 'rib 10', '2 rib spaces'],
      ],
    },
    {
      kind: 'para',
      text:
        'The ladder also carries the fissures, because a surface line is only useful if you know which lung it borders. The oblique fissure runs down and forward to reach the 6th rib at the midclavicular line, dividing the lung so that its lower lobe keeps clear of the upper ladder crossings. The horizontal fissure follows the 4th costal cartilage to the right sternal border, and it exists only on the right, flooring the right middle lobe. Neither fissure is a pleural line — they are lines on the lung — but the three numbers attach to the same surface-reading habit: 6 at the midclavicular for the oblique, 4 for the horizontal cartilage, and the 8 · 10 · 12 ladder for the sac. A film or a dissection read this way locates fluid, collapse and the recess at the same time, and the next section explains why the recess is where the film looks first.',
    },
    { kind: 'heading', text: 'The costodiaphragmatic recess: the reserve the breath spends' },
    {
      kind: 'para',
      text:
        'Follow the ladder to its lowest corner and you arrive at the deepest part of the whole sac. Where the costal pleura turns to become the diaphragmatic pleura, the two sheets form a narrow gutter that runs around the lung’s lower edge, and that gutter is the costodiaphragmatic recess — the 2-rib overlap made into a named place. It is the largest of the recesses, it sits below the lung’s inferior border, and it exists for one purpose: reserve. The lung cannot fill it at rest, and cannot empty it into usefulness all at once either; the recess is the allowance the breath spends, the space that lets the lung expand further than the wall at first suggests. Price it the way the chapter prices everything: without a reserve, the deepest breath would be a collision.',
    },
    {
      kind: 'para',
      text:
        'The recess is not a fixed depth, and the change is the second census of this section. At quiet expiration the diaphragm’s dome sits high, the lung’s inferior border rides just above it, and the recess is a thin slit. At deep inspiration the dome descends and flattens, the lung’s border follows — but it cannot follow all the way, because the sac’s floor descends faster than the lung can fill — and the recess deepens. That is the pinned law and it is worth a full sentence in your notes: the costodiaphragmatic recess deepens on inspiration. Figure 3 draws the two states side by side, and the derivation below shows that the deepening is not an observation but an argument — it follows from what the parietal sheet is nailed to and what the visceral sheet is coupled to.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 · The costodiaphragmatic recess at quiet expiration (the dome high, the recess a thin slit) versus deep inspiration (the dome descended and flattened, the recess deepened): the lung’s border follows but never fills.',
      svg: anat3BFig3({ aria: 'two panels of the lung base and diaphragm, the quiet expiration panel showing a thin recess and the deep inspiration panel showing the recess deepened under the lung border' }),
    },
    {
      kind: 'derivation',
      title: 'Why the recess must deepen on inspiration',
      statement:
        'The deepening is derived, not memorised: three fixed facts — a nailed parietal floor, a coupled lung, and a floor that descends faster than the lung can fill — force the outcome.',
      steps: [
        { label: 'Fix the wall line', explanation: 'The parietal pleura is nailed to the wall and floor it lines: at the scapular line its reflection stays at rib 12 whatever the breath is doing.' },
        { label: 'Couple the lung', explanation: 'The lung carries the visceral pleura, and the visceral sheet is wet-coupled to the parietal film, so the lung’s inferior border is dragged toward the descending floor.' },
        { label: 'Descend the floor', explanation: 'In deep inspiration the diaphragm’s dome descends and flattens, and the sac’s diaphragmatic floor — the recess’s bed — descends with it.' },
        { label: 'Compare the speeds', explanation: 'The floor descends faster than the lung’s border can expand into the corner, so the lung never fully occupies the widened gutter.' },
        { label: 'Read the gap', explanation: 'A fixed wall above, a descended floor below, and a lung border caught between them: the gap — the recess — is deeper than it was at rest.' },
      ],
      result: 'The recess deepens on inspiration by construction: wall fixed, floor descending, lung following but never filling.',
    },
    {
      kind: 'formula',
      name: 'The recess-depth rule',
      latex: 'pleura 8, 10, 12 − lung 6, 8, 10 = 2 at every vertical line',
      note: 'The 2-rib overlap below the lung at the midclavicular, midaxillary and scapular lines is the costodiaphragmatic recess; it deepens on inspiration.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The reserve explains the film',
      text:
        'Every imaging habit in this lesson is the reserve read backwards. Fluid is heavier than air, so an effusion sinks into the deepest part of the sac first — the costodiaphragmatic recess — and the earliest visible sign is the costophrenic angle blunting, the sharp corner of the recess filling in. The same logic orders the safe tap: aim at the recess where the fluid is and where the lung has withdrawn 2 rib spaces clear. The reserve the breath spends is also the pool the fluid fills first; the two facts are one anatomy.',
    },
    {
      kind: 'para',
      text:
        'The sac has a second named recess, and it pays less but appears constantly. Where the costal pleura turns medially to become the mediastinal pleura, alongside the heart, the sheets form the costomediastinal recess — a narrower gutter than its diaphragmatic partner, shallower on the right where the heart hugs the sternum and deeper on the left, beside the cardiac notch, where the heart’s edge steps away from the wall. The asymmetry is the lung’s own doing: the left lung’s cardiac notch displaces its anterior border, leaving the left costomediastinal recess deeper and emptier than the right. In routine films and routine taps the costomediastinal recess stars rarely, but in the viva the asymmetric depths are a favourite one-liner: name the recess, name the side, name the notch that caused it.',
    },
    { kind: 'heading', text: 'The innervation honesty: who feels what' },
    {
      kind: 'para',
      text:
        'The two layers of the pleura do not share a sensory supply, and the difference organises everything a patient reports. The parietal pleura is somatic: its costal part reports through the intercostal nerves, its diaphragmatic periphery through the intercostals too, and its central diaphragmatic part and the cupula report through the phrenic nerve — 2 named carriers, intercostal and phrenic. Somatic means the pain behaves like skin pain: sharp, precisely localised, and pointed straight at the wall. A patient with an inflamed parietal sheet can put one finger on the spot, the pain is breath-tied because the sheets rub with each breath, and when the central diaphragmatic pleura is the offender the phrenic route refers the sensation to the shoulder tip — the referral that ties a lung-base disease to a neck-level dermatome and confuses nobody who remembers which sheet carries which wire.',
    },
    {
      kind: 'para',
      text:
        'The visceral pleura is the quiet half. Wired with the lung, it feels nothing locally — no sharp pain, no one-finger localisation, no breath-tied stabbing from the lung’s own covering. This asymmetry is the diagnostic engine of pleurisy: the inflamed, painful surface in pleurisy is the parietal sheet, rubbing against its partner with every breath, and the visceral layer’s silence is why the pain can be so precisely placed. The honesty has a surgical echo too: the lung and its covering can be handled without local pain, while the wall’s lining cannot be touched without the patient knowing exactly where — which is why pleural procedures are planned against the parietal sheet’s geography and not the visceral one.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The silent layer and the loud wall',
      text:
        'The classic trap is attributing pleuritic pain to the visceral pleura — "the lung hurts" — and then localising the disease wrongly. The visceral pleura feels nothing locally; the sharp, one-finger, breath-tied pain of pleurisy is the parietal sheet reporting through the intercostal and phrenic nerves. Another variant blames the lung itself: lung tissue is no more responsible for pleuritic pain than its covering is. Repair the sentence: the wall’s lining hurts, the lung’s lining does not — and check every pain-localisation stem against that rule.',
    },
    { kind: 'heading', text: 'The consequence register: 6 priced outcomes' },
    {
      kind: 'para',
      text:
        'Open the register now, and count it aloud, because the register has exactly 6 entries and every one is the potential space opened by something that should not be there. Entry 1, pneumothorax: air enters the sac, the coupling is broken, and the lung falls away from the wall — the glue-and-water honesty failing on the spot. Entry 2, tension pneumothorax: the breach behaves as a one-way valve, so every breath pumps more air in and none out; pressure climbs, the lung is crushed, and the mediastinum is pushed AWAY from the affected side toward the other chest — the shift is the signature, and it is away, never toward. Entry 3, pleural effusion: fluid gathers in the potential space and pools where gravity and geometry send it — the costodiaphragmatic recess — so the costophrenic angle blunts first, before any line on the film looks high.',
    },
    {
      kind: 'para',
      text:
        'The register closes with three entries the same logic prices. Entry 4, empyema: the fluid is pus, an infected pleural collection that behaves less like a lubricant and more like an abscess — the sac must be drained, not merely watched. Entry 5, haemothorax: blood fills the sac, usually after trauma, and it shares the effusion’s gravity and the recess’s address. Entry 6, pleurisy: nothing fills the space at all, but inflammation coats the sheets so that every breath rubs them together — sharp, localised, breath-tied pain, the parietal sheet announcing itself. Figure 4 fans the 6 around the single cavity they share, and Table 2 sets them in rows: entity, what fills the space, and the signature each one prints.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 · The consequence fan: six priced outcomes around one pleural cavity — pneumothorax, tension pneumothorax with the mediastinum shifted AWAY, pleural effusion, empyema, haemothorax and pleurisy.',
      svg: anat3BFig4({ aria: 'a central pleural cavity node with arrows fanning to six consequence panels naming pneumothorax, tension pneumothorax, pleural effusion, haemothorax, empyema and pleurisy, with the tension panel marked in warning red' }),
    },
    {
      kind: 'para',
      text:
        'Read the register as one mechanism rather than six facts, and it cannot be corrupted. The potential space holds a thin film; each consequence is the film plus one contaminant — air (pneumothorax), trapped pressurised air (tension), transudate or exudate (effusion), pus (empyema), blood (haemothorax), or inflammation alone (pleurisy). The physical properties of the contaminant then dictate the sign: air breaks the coupling, pressure moves the mediastinum away, fluid sinks to the recess and blunts the angle, blood follows the fluid rules, pus demands drainage, and inflammation hurts without filling. Examiners rarely print the word "register"; they print a stem about a shifted trachea or a blunted angle or a breath-tied stab, and the register converts the stem back to its contaminant in one step.',
    },
    {
      kind: 'table',
      caption: 'Table 2 · The consequence register: what enters the potential space, and the signature it prints.',
      head: ['Consequence', 'What fills the potential space', 'Signature'],
      rows: [
        ['pneumothorax', 'air, entering through a breach', 'the coupling breaks; the lung falls away from the wall'],
        ['tension pneumothorax', 'air, pumped in by a one-way valve', 'pressure climbs; the mediastinum shifts AWAY from the affected side'],
        ['pleural effusion', 'fluid, pooling by gravity', 'the costophrenic angle blunts first, in the recess'],
        ['empyema', 'pus, an infected collection', 'behaves like an abscess; the sac must be drained'],
        ['haemothorax', 'blood, usually after trauma', 'fluid rules and fluid address — the recess — plus blood-loss signs'],
        ['pleurisy', 'nothing but inflammation', 'sharp, localised, breath-tied pain from the parietal sheet'],
      ],
    },
    {
      kind: 'para',
      text:
        'The tension entry deserves its own paragraph because it is the one where minutes matter. A one-way valve — a flap of tissue, a ball-valve fragment, a laceration that closes on inspiration and opens on expiration — converts the pleural cavity into a pump: each breath adds air, the sac’s pressure climbs beyond atmospheric, and the rising pressure performs two displacements at once. It collapses the lung on the affected side, and it pushes the mobile middle ground — the mediastinum, the heart, the trachea — AWAY, toward the healthy side. That shift is the examination sign and the clinical alarm: a trachea or cardiac impulse displaced away from a chest full of air says tension, and the response is decompression, not imaging. Away is the direction; toward would be a different disease and a wrong answer.',
    },
    { kind: 'heading', text: 'The safe tap and the exam corner' },
    {
      kind: 'para',
      text:
        'The lesson’s last application is the procedure the whole anatomy was built to serve: the pleural tap. The law has 3 clauses, each bought with a fact already counted. Clause 1, the address: tap at the posterior or midaxillary line, in the region of the recess, where the fluid pools and the lung has withdrawn. Clause 2, the needle’s corridor: pass it just above the upper edge of the rib below — never near the lower border of the rib above — because the VAN bundle of lesson 3.1 rides the costal groove of the rib above, and the groove’s vessels and nerve sit exactly where a careless needle would cross. Clause 3, the depth: stay below the fluid line, so the needle meets fluid, not lung. Three clauses, three pinned facts: the address from the ladder, the corridor from the VAN law, the depth from the fluid’s own gravity.',
    },
    {
      kind: 'example',
      title: 'Worked example — placing a safe pleural tap',
      steps: [
        'Read the film first and find the fluid: the costophrenic angle is blunted, so the effusion sits in the costodiaphragmatic recess — the 2-rib overlap below the lung’s inferior border.',
        'Choose the address by the ladder: the midaxillary line, where the pleural reflection crosses at rib 10 and the lung border at rib 8 — the needle has 2 rib spaces of sac below the lung to work in.',
        'Apply the VAN law of lesson 3.1 to the corridor: the bundle rides the lower border of the rib above, so the needle enters just above the upper edge of the rib below.',
        'Check the depth against the fluid line: the needle stays below the level the film shows, so the first thing the tip meets is fluid, not lung.',
        'Assemble the three clauses: posterior or midaxillary address, just above the lower rib’s upper edge, below the fluid line — the safe tap is the three facts of this lesson, recited in order.',
      ],
      answer: 'The safe tap: posterior or midaxillary line, needle just above the rib’s upper edge, below the fluid line.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where this ground is actually tested',
      text:
        'NEET PG, FMGE and USMLE Step 1 frame this lesson as a short, honest set of stems: a draw-and-label on the ladder (pleura 8 · 10 · 12 against lung 6 · 8 · 10), a single-best-answer on which recess deepens on inspiration or which lies deeper on the left, a pain-localisation stem that turns on the parietal-versus-visceral honesty, a tension pneumothorax stem whose answer is the shift AWAY, and a procedure stem asking where a needle crosses the wall. No paper is cited here and none is needed — the register is the framing. The preparation is the same as 3.1’s: recite the counts, redraw the ladder, and place the needle on paper until the three clauses fire in order.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'costodiaphragmatic recess', def: 'The gutter where costal turns to diaphragmatic pleura, the 2-rib overlap below the lung; the largest recess, the fluid’s first pool, and it deepens on inspiration.' },
        { term: 'costomediastinal recess', def: 'The gutter beside the heart between costal and mediastinal pleura, deeper on the left beside the cardiac notch.' },
        { term: 'tension pneumothorax', def: 'A pneumothorax whose breach acts as a one-way valve: pressure climbs with each breath and the mediastinum is pushed AWAY from the affected side.' },
        { term: 'pleural effusion', def: 'Fluid gathering in the potential space, pooling first in the costodiaphragmatic recess so the costophrenic angle blunts first.' },
        { term: 'haemothorax', def: 'Blood in the pleural sac, usually after trauma; it obeys the effusion’s gravity and the recess’s address.' },
        { term: 'pleurisy', def: 'Inflammation of the pleural sheets without a filling contaminant; sharp, localised, breath-tied pain from the parietal sheet.' },
      ],
    },
    {
      kind: 'para',
      text:
        'One lesson, one film of water, and six consequences: the pleural recess is the chapter’s first place where a structure’s generosity — the reserve the breath spends — is simultaneously its clinical exposure, the pool every contaminant fills first. You now hold the sac: its 2 layers, its 4 parietal parts, its 6 line-crossings, its 2 named recesses, its 2 sensory carriers and its 6 priced outcomes. The next lesson walks through the mediastinal pleura you have just met and maps the middle compartment the two sacs share — the heart, the great vessels and the organs between them, held in the register of 3.3, The Mediastinal Map Held. When that map asks where the mediastinum can be pushed, you will answer from this lesson: AWAY, and only AWAY, when tension fills the sac.',
    },
    {
      kind: 'exercises',
      title: 'Drills — the recess and its consequences',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State the two layers of the pleura, and say what lies between them in health.',
              solution: [
                'Setup: the question is the census of the sac — count the layers, then name the content of the gap.',
                'Now count aloud: exactly 2 layers — the visceral pleura covering the lung, and the parietal pleura lining the wall.',
                'So name the content: between them lies a thin film of serous fluid, the potential space called the pleural cavity.',
                'Check the honesty: the film is wet glue — the sheets slide freely but resist separation, and there is no air in health.',
                'Hence the pleura is 2 layers (visceral on the lung, parietal on the wall) with a thin serous film between them.',
              ],
              answer: '2 layers — visceral on the lung, parietal on the wall — separated by a thin serous film in a potential space.',
            },
            {
              q: 'Name the 4 parts of the parietal pleura and the wall each one lines.',
              solution: [
                'Setup: the parietal sheet is named by the wall it lines, so walk the chest wall and name each region in turn.',
                'Now take the sides: the costal pleura lines the ribs and intercostal spaces — the largest part.',
                'So take the floor and the middle: the diaphragmatic pleura lines the diaphragm, and the mediastinal pleura faces the mediastinum between the two sacs.',
                'Check the dome: the cervical pleura rises above the first rib as the cupula, into the root of the neck.',
                'Hence the 4 parts are costal, diaphragmatic, mediastinal and cervical (cupula) — the wall, the floor, the middle and the dome.',
              ],
              answer: 'costal (the rib cage), diaphragmatic (the floor), mediastinal (the middle wall), cervical cupula (the dome).',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Recite the pleural reflection’s inferior line down the three vertical lines.',
              solution: [
                'Setup: the parietal line is nailed to the wall, so it reads as a fixed ladder down three named vertical lines.',
                'Now take the front line: the reflection crosses the midclavicular line at rib 8.',
                'So take the side and the back: it crosses the midaxillary line at rib 10 and the scapular (vertebral) line at rib 12.',
                'Check the count: 3 crossings, and the ladder descends 8, then 10, then 12 — the low numbers in front, the high numbers behind.',
                'Hence the pleural line is rib 8 midclavicular, rib 10 midaxillary, rib 12 scapular/vertebral.',
              ],
              answer: 'pleura: rib 8 at the midclavicular line, rib 10 at the midaxillary line, rib 12 at the scapular/vertebral line.',
            },
            {
              q: 'Recite the lung’s inferior border down the same three vertical lines.',
              solution: [
                'Setup: the lung’s border is not nailed to the wall, so it rides higher than the sac’s own line at every vertical.',
                'Now take the front line: the lung’s inferior border crosses the midclavicular line at rib 6.',
                'So take the side and the back: it crosses the midaxillary line at rib 8 and the scapular line at rib 10.',
                'Check against the sac: 8, 10, 12 for the pleura — every lung crossing sits 2 rib spaces higher.',
                'Hence the lung’s border is rib 6 midclavicular, rib 8 midaxillary, rib 10 scapular.',
              ],
              answer: 'lung: rib 6 at the midclavicular line, rib 8 at the midaxillary line, rib 10 at the scapular line.',
            },
            {
              q: 'Compute the overlap between the pleural line and the lung line at each vertical, and name the place it makes.',
              solution: [
                'Setup: subtract the lung crossing from the pleural crossing line by line and compare the three differences.',
                'Now compute: at the midclavicular line 8 − 6 = 2; at the midaxillary line 10 − 8 = 2; at the scapular line 12 − 10 = 2.',
                'So the finding is a constant: the sac continues 2 rib spaces below the lung at every vertical line.',
                'Check the meaning: below the lung’s border, costal and diaphragmatic pleurae face each other across an empty gutter — spare wall.',
                'Hence the overlap is 2 rib spaces at every line, and that band is the costodiaphragmatic recess.',
              ],
              figures: [
                {
                  caption: 'The overlap arithmetic: 8 − 6, 10 − 8 and 12 − 10, each 2 — the constant band below the lung that becomes the costodiaphragmatic recess.',
                  svg: anat3BFig2({ aria: 'three panels showing pleural bars at ribs 8, 10 and 12 above lung bars at ribs 6, 8 and 10 with the two-rib gap shaded in each' }),
                },
              ],
              answer: '2 rib spaces at every vertical line — the costodiaphragmatic recess.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Where is the costodiaphragmatic recess, and what happens to it in deep inspiration?',
              solution: [
                'Setup: the recess is a named gutter, so place it first and then state its behaviour with the breath.',
                'Now place it: where the costal pleura turns to become the diaphragmatic pleura, below the lung’s inferior border — the 2-rib overlap.',
                'So state the law: in deep inspiration the diaphragm’s dome descends and flattens faster than the lung can fill the corner, and the recess deepens.',
                'Check the mechanism: the parietal floor is nailed to the diaphragm and descends; the lung’s border follows but never fully occupies the widened gutter.',
                'Hence the costodiaphragmatic recess sits below the lung’s border and deepens on inspiration — the reserve the breath spends.',
              ],
              answer: 'below the lung’s inferior border, between costal and diaphragmatic pleura; it deepens on inspiration.',
            },
            {
              q: 'Name the second recess, say where it lies, and explain why it is deeper on one side.',
              solution: [
                'Setup: the sac has 2 named recesses, and the question fixes the second one and its asymmetry.',
                'Now name it: the costomediastinal recess, formed where the costal pleura turns medially into the mediastinal pleura.',
                'So place it: beside the heart, shallower on the right where the heart hugs the sternum.',
                'Check the asymmetry: on the left, the cardiac notch displaces the lung’s anterior border, so the left recess is deeper and emptier.',
                'Hence the costomediastinal recess lies beside the heart and is deeper on the left, beside the cardiac notch.',
              ],
              answer: 'the costomediastinal recess, beside the heart — deeper on the left because of the cardiac notch.',
            },
            {
              q: 'The cupula is the neck-injury risk zone. State what it clears, and what a wound above the clavicle can open.',
              solution: [
                'Setup: the cervical cupula is the dome of the parietal sac, and the question is what lies under a neck wound.',
                'Now state the clearance: the cupula rises above the clavicle and above the first rib — the only part of the sac to leave the thorax.',
                'So read the risk: a wound, needle or block placed above the clavicle operates directly over the sealed sac.',
                'Check the consequence: such an opening lets air into the potential space — a pneumothorax from the neck side.',
                'Hence the cupula clears the clavicle and the first rib, and a neck wound above the clavicle can open the sac.',
              ],
              figures: [
                {
                  caption: 'The cupula risk panel: the dome of parietal pleura clearing both the clavicle and the first rib — the neck-injury risk zone.',
                  svg: anat3BSol3({ aria: 'a dome of parietal pleura rising above a clavicle bar and a first rib bar, with a warning arrow from the neck side' }),
                },
              ],
              answer: 'the cupula clears the clavicle and the first rib; a wound above the clavicle can open the pleural sac.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Which layer feels pleuritic pain, and through which 2 carriers does that layer report?',
              solution: [
                'Setup: the innervation honesty sorts the two layers by sensation, so fix the loud layer first.',
                'Now name the layer: the parietal pleura is somatic and pain-sensitive; the visceral layer feels nothing locally.',
                'So name the carriers: the parietal sheet reports through the intercostal nerves and the phrenic nerve — 2 named carriers.',
                'Check the localisation: somatic wiring means sharp, precisely localised, breath-tied pain pointed at the wall.',
                'Hence pleuritic pain is parietal, carried by the intercostal and phrenic nerves.',
              ],
              answer: 'the parietal pleura — somatic — via the intercostal and phrenic nerves; the visceral layer feels nothing locally.',
            },
            {
              q: 'A tap is planned for a pleural effusion. Give the 3 clauses of the safe tap, each with the fact that buys it.',
              solution: [
                'Setup: the safe tap is this lesson’s three pinned facts assembled into one procedure.',
                'Now clause 1, the address: the posterior or midaxillary line, chosen because the recess pools the fluid there and the lung has withdrawn.',
                'So clause 2, the corridor: pass the needle just above the upper edge of the rib below, because the VAN bundle rides the lower border of the rib above — the law of lesson 3.1.',
                'Check clause 3, the depth: stay below the fluid line, so the needle meets fluid and not lung.',
                'Hence the safe tap: posterior or midaxillary address, just above the rib’s upper edge, below the fluid line.',
              ],
              figures: [
                {
                  caption: 'The tap-site panel: two ribs in section, the VAN bundle on the upper rib’s lower border, and the needle stopping just above the lower rib’s upper edge, below the fluid line.',
                  svg: anat3BSol1({ aria: 'two rib bars in section with the VAN bundle marked on the upper rib’s lower border and a needle entering just above the lower rib’s upper edge below a dashed fluid line' }),
                },
              ],
              answer: 'posterior or midaxillary line; needle just above the rib’s upper edge; below the fluid line.',
            },
            {
              q: 'An effusion gathers. Which sign appears first on the film, and why that corner?',
              solution: [
                'Setup: fluid obeys gravity, so the earliest sign is a geometry question — find the deepest corner of the sac.',
                'Now place the fluid: it sinks into the costodiaphragmatic recess, the 2-rib overlap below the lung’s inferior border.',
                'So read the corner: the costophrenic angle — the sharp point where the diaphragmatic floor meets the chest wall — fills in and blunts first.',
                'Check against the register: the effusion’s entry pins this signature — the costophrenic angle blunts first.',
                'Hence the first sign is blunting of the costophrenic angle, because the recess is the sac’s deepest corner and the fluid’s first pool.',
              ],
              figures: [
                {
                  caption: 'The effusion-blunting panel: the sharp costophrenic angle on the clear side, and the angle filled and blunted by fluid climbing as a meniscus.',
                  svg: anat3BSol2({ aria: 'two panels of a chest wall line and diaphragm curve, the first with a sharp costophrenic corner and the second with the corner blunted by fluid' }),
                },
              ],
              answer: 'the costophrenic angle blunts first — the effusion pools first in the costodiaphragmatic recess.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A colleague inserts a needle close to the lower border of the rib above, arguing "the space is the space". Repair the claim.',
              solution: [
                'Setup: the claim forgets the intercostal plane’s wiring, so repair it by re-stating the VAN law of lesson 3.1.',
                'Now state the law: the VAN bundle — vein, artery, nerve — rides the costal groove on the lower border of the rib above.',
                'So price the error: a needle near the lower border of the rib above crosses the very line the bundle occupies.',
                'Check the repair: the safe corridor is the floor of the space — just above the upper edge of the rib below — where only the sac and fluid wait.',
                'Hence the repaired rule: enter just above the lower rib’s upper edge, never near the upper rib’s lower border.',
              ],
              answer: 'the VAN bundle rides the rib above’s lower border — enter just above the lower rib’s upper edge instead.',
            },
            {
              q: 'Design a 5-line revision card for this lesson: one line per pinned census, with its count and its trap.',
              solution: [
                'Setup: the lesson has 5 pinned censuses — layers, parts, crossings, recesses and the register — so draft one line each.',
                'Now lines 1 and 2: layers — 2 (visceral, parietal), trap: calling the film an airspace; parietal parts — 4 (costal, diaphragmatic, mediastinal, cupula), trap: forgetting the dome.',
                'So lines 3 and 4: crossings — 6 (pleura 8 · 10 · 12, lung 6 · 8 · 10), trap: swapping the two ladders; recesses — 2 (costodiaphragmatic deepening on inspiration, costomediastinal deeper on the left), trap: reversing the sides.',
                'Check line 5: the register — 6 (pneumothorax, tension with the shift AWAY, effusion with the blunted angle first, empyema, haemothorax, pleurisy), trap: pointing the tension shift toward.',
                'Hence the card carries 5 censuses — 2, 4, 6, 2, 6 — each with its count and its named trap.',
              ],
              answer: 'a 5-line card: 2 layers, 4 parts, 6 crossings, 2 recesses, 6 consequences — one trap per line.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Prove from the two ladders that the reserve must be a constant 2 rib spaces, and state what the reserve deepens into.',
              solution: [
                'Setup: a proof needs the primitives — write both ladders as lists and subtract them position by position.',
                'Now lay out the ladders: pleura 8, 10, 12 and lung 6, 8, 10, down the same three vertical lines.',
                'So subtract in order: 8 − 6 = 2, 10 − 8 = 2, 12 − 10 = 2 — three differences, one value.',
                'Check the generality: the constant is forced by construction — the sac is drawn 2 rib spaces deeper at every line, not by coincidence at one.',
                'Hence the reserve is a constant 2-rib overlap at every vertical line, and it is the costodiaphragmatic recess, which deepens on inspiration.',
              ],
              answer: '8 − 6 = 10 − 8 = 12 − 10 = 2: the constant overlap is the costodiaphragmatic recess, deepening on inspiration.',
            },
            {
              q: 'Derive the safe tap from first principles: the ladder, the VAN law and the fluid’s gravity, assembled as one argument.',
              solution: [
                'Setup: a derivation assembles three already-proven facts into one procedure, so name each primitive before using it.',
                'Now take the address from the ladder: the effusion pools in the recess below the lung’s border, so the posterior or midaxillary line over the recess is the entry region.',
                'So take the corridor from the VAN law: the bundle rides the lower border of the rib above, so the needle must pass just above the upper edge of the rib below.',
                'Check the depth from gravity: fluid sits below the fluid line, so a needle below that line meets fluid first and cannot reach lung before it.',
                'Hence the safe tap follows from the primitives: posterior or midaxillary address, just above the lower rib’s upper edge, below the fluid line.',
              ],
              answer: 'address from the ladder, corridor from the VAN law, depth from gravity — the 3 clauses of the safe tap.',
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
          q: 'At the midclavicular line, the pleural reflection crosses at rib __ and the lung’s inferior border at rib __, so the sac continues __ rib spaces below the lung:',
          options: [
            '8 · 6 · 2',
            '6 · 8 · 2 — the lung below the sac',
            '10 · 8 · 2 — the midaxillary pair',
            '8 · 6 · 4 — four rib spaces of reserve',
            '12 · 10 · 3 — three rib spaces of reserve',
          ],
          answer: 0,
          explain:
            'The ladder is pinned: the pleural reflection crosses rib 8 at the midclavicular line, the lung’s border crosses rib 6 there, and the difference 8 − 6 = 2 is the constant reserve. Why each wrong option fails: (b) reverses the two lines — the sac’s line is the lower one, since the lung withdraws above the sac’s floor; (c) quotes the midaxillary pair, 10 over 8, and mislabels it midclavicular; (d) keeps the right ribs but doubles the reserve — the overlap is 2 rib spaces, never 4; (e) quotes the scapular pair, 12 over 10, and adds a reserve of 3 — the difference there is also 2. Every vertical line carries the same overlap: 8 − 6, 10 − 8 and 12 − 10 are all 2.',
        },
        {
          q: 'Which named recess is the largest, lies below the lung’s inferior border, and deepens on inspiration?',
          options: [
            'the costomediastinal recess, beside the heart',
            'the costodiaphragmatic recess, between the costal and diaphragmatic pleurae',
            'the cervical recess, above the first rib',
            'the mediastinal recess, between the two sacs',
            'the retrosternal recess, behind the sternum',
          ],
          answer: 1,
          explain:
            'The costodiaphragmatic recess is the gutter where costal pleura turns into diaphragmatic pleura below the lung’s border — the 2-rib overlap made into a place — and it deepens on inspiration as the dome descends faster than the lung can fill. Why each wrong option fails: (a) the costomediastinal recess is real but smaller, beside the heart, and its law is the left-sided depth, not the deepening; (c) no cervical recess is named — the cervical cupula is a part of the parietal pleura, not a recess; (d) the mediastinal pleura is one of the 4 parietal parts, not a recess name; (e) the retrosternal space is not one of this register’s named recesses, and the teaching convention names exactly 2. The deepening reserve is the diaphragmatic corner, option (b).',
        },
        {
          q: 'A patient points with one finger to a sharp, breath-tied pain over the chest wall. Which statement is exactly right?',
          options: [
            'the visceral pleura hurts, because it covers the lung',
            'the lung tissue itself is the surface generating the stab',
            'the parietal pleura hurts — somatic pain carried by the intercostal and phrenic nerves',
            'no nerve reaches the parietal pleura, so the pain must come from the lung',
            'the visceral and parietal layers share one common, painless supply',
          ],
          answer: 2,
          explain:
            'The parietal pleura is somatic — the costal part reports through the intercostal nerves, the central diaphragmatic part and cupula through the phrenic — so its pain is sharp, precisely localised and breath-tied, exactly the one-finger report. Why each wrong option fails: (a) the visceral pleura feels nothing locally; it cannot point a finger anywhere; (b) the lung tissue is as silent as its covering — neither generates the pleuritic stab; (d) the parietal sheet is wired like skin through 2 named carriers, so the claim of nervelessness is false twice over; (e) a common painless supply contradicts the innervation honesty — the two layers are wired differently, loud wall and quiet lung. The wall’s lining hurts, option (c).',
        },
        {
          q: 'In a tension pneumothorax, the mediastinum shifts:',
          options: [
            'toward the affected side, drawn by the collapsing lung',
            'AWAY from the affected side, pushed by the rising pressure',
            'not at all — the mediastinum is fixed to the spine',
            'toward the affected side on expiration only',
            'upward into the root of the neck on every breath',
          ],
          answer: 1,
          explain:
            'The one-way valve pumps air into the sac with each breath, the sac’s pressure climbs, and the rising pressure shoves the mobile middle ground — mediastinum, heart, trachea — AWAY from the affected side toward the healthy chest. Why each wrong option fails: (a) reverses the sign — the collapse is on the affected side, but the push is away, and toward is the classic wrong answer; (c) the mediastinum is mobile between two sealed sacs — that mobility is precisely what tension exploits; (d) the shift is present with every breath and does not wait for expiration; (e) pressure displaces the mediastinum sideways, not into the neck — the cupula’s location is not a mediastinal destination. The pinned direction is AWAY, option (b).',
        },
        {
          q: 'The needle for a pleural tap should cross the intercostal space:',
          options: [
            'along the lower border of the rib above',
            'through the middle of the space, with direction irrelevant',
            'along the upper border of the rib above',
            'anywhere, provided the line chosen is midclavicular',
            'just above the upper edge of the rib below, and below the fluid line',
          ],
          answer: 4,
          explain:
            'The safe corridor is the floor of the intercostal space: the needle passes just above the upper edge of the rib below, and the depth clause keeps it below the fluid line so the tip meets fluid, not lung. Why each wrong option fails: (a) the VAN bundle rides the costal groove on the lower border of the rib above — that is the danger line, not the safe one; (b) direction is never irrelevant — the whole corridor is chosen against the VAN law of lesson 3.1; (c) creeping along the upper border of the rib above drifts toward the VAN-bearing groove instead of away from it; (d) the midclavicular line is a surface-reading ladder line, not a tap address — the tap uses the posterior or midaxillary line over the recess. The floor-and-depth rule, option (e), is the safe tap.',
        },
      ],
    },
  ],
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


export const chapter3: Chapter = {
  number: 3,
  slug: 'thorax',
  title: 'The Thorax',
  summary:
    'The chest\u2019s register: the thoracic wall\u2019s cage-and-muscles with the intercostal space\u2019s neurovascular plane (the V-A-N honesty); the breast\u2019s clinical anatomy (the quadrant map, the lymphatic drainage with the metastatic route); the pleural cavities with the costodiaphragmatic recess and the pneumothorax-and-effusion consequence; the mediastinal map (the superior-and-inferior divisions, the thymus, the trachea-and-oesophagus); the heart\u2019s surface anatomy (the borders on the chest film, the valve-and-auscultation points with the radiological correlate); the lungs\u2019 lobes-and-segments (the bronchopulmonary segments priced as the surgical unit); and the diaphragm\u2019s openings (the T8-T12 honesty fixed by drill).',
  status: 'complete',
  lessons: [lessonAnat301, lessonAnat302, lessonAnat303, lessonAnat304, lessonAnat305],
}
