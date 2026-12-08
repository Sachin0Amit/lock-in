import type { Lesson } from '../../../src/data/library/types'

/**
 * cell-biology — chapter 1, lesson 1.4 "The Centrifuge's Layers"
 * (seat cell104 of the whole-chapter authoring swarm, task 3-d).
 *
 * THE LESSON: cell fractionation — gentle breakage (homogenization in 0.25 M
 * sucrose, pH 7.4, 0–4 °C), the differential ladder (1,000 g/10 min → nuclei;
 * 20,000 g/20 min → mitochondria + lysosomes + peroxisomes; 80,000 g/60 min →
 * microsomes; final supernatant = cytosol), the RCF arithmetic
 * (RCF = 1.118 × 10⁻⁵ × r(cm) × RPM², instance 20,124 g at r = 8 cm and
 * 15,000 RPM, the ×4 quadruple law at 30,000 RPM = 80,496 g), the gradient
 * crafts (rate-zonal by size on 5–20% sucrose; isopycnic to buoyant density —
 * CsCl/DNA, Meselson–Stahl register), the Svedberg non-additivity
 * (80S = 60S + 40S; 70S = 50S + 30S), the marker-enzyme table (7 rows),
 * the purification arithmetic (12 → 96 U/mg, fold 8×, yield 40%), and the
 * serendipity story (Claude's microsomes, de Duve's latency → lysosome 1955,
 * peroxisomes 1965, the 1974 Nobel to Claude, de Duve and Palade).
 *
 * PIN REGISTER (engine v-cell104.ts recomputes every number below):
 *   1.118e-5 × 8 × 15000² = 20,124 g;   × 8 × 30000² = 80,496 g;
 *   20124 × 4 = 80496 (RPM² law); 96/12 = 8× fold; 400/1000 = 40% yield;
 *   60 + 40 ≠ 80; 50 + 30 ≠ 70 (S is not additive);
 *   ladder 1,000 g/10 min · 20,000 g/20 min · 80,000 g/60 min;
 *   medium 0.25 M sucrose, pH 7.4, 0–4 °C; acid phosphatase optimum ≈ pH 5.
 *
 * FORMAT LAW: blocks per src/data/library/types.ts; KaTeX double-backslashed;
 * SVG self-contained, palette hexes from the allowed list only, minus = −
 * (U+2212), ranges en dash, strokes ≥ 1.2, plain-text labels (no TeX).
 * Helpers prefixed cell1D. Quiz key pinned [0,1,3,2,4]. Exercises 15,
 * census L1:2 L2:3 L3:3 L4:3 L5:2 L6:2, every solution a steps array.
 */

/* ------------------------------------------------------------------ */
/* vivid palette + font (allowed hexes only — warm hues, cold hues excluded) */
/* ------------------------------------------------------------------ */
const c1d = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // warnings, harsh-treatment traces
  green: '#16a34a', // structure strokes, verdicts that hold
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators, gradient strata
  faint: '#5eead4', // faint fills, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1d = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* cell1D SVG helpers (plain text only — no $, minus is U+2212,        */
/* ranges use the en dash, strokes ≥ 1.2)                              */
/* ------------------------------------------------------------------ */
const r1d = (v: number): number => Math.round(v * 10) / 10

const cell1DTxt = (
  x: number, y: number, s: string,
  size = 13, color = c1d.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1d(x)}" y="${r1d(y)}" font-family="${f1d}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const cell1DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1d.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1d(x1)}" y1="${r1d(y1)}" x2="${r1d(x2)}" y2="${r1d(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const cell1DDot = (x: number, y: number, color = c1d.ink, r = 3.4): string =>
  `<circle cx="${r1d(x)}" cy="${r1d(y)}" r="${r}" fill="${color}"/>`

const cell1DRing = (x: number, y: number, r: number, fill: string, stroke: string, w = 2): string =>
  `<circle cx="${r1d(x)}" cy="${r1d(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1DEllipse = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, w = 2.2): string =>
  `<ellipse cx="${r1d(cx)}" cy="${r1d(cy)}" rx="${r1d(rx)}" ry="${r1d(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const cell1DRrect = (x: number, y: number, w: number, h: number, rx: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1d(x)}" y="${r1d(y)}" width="${r1d(w)}" height="${r1d(h)}" rx="${r1d(rx)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1DBar = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 2): string =>
  `<rect x="${r1d(x)}" y="${r1d(y)}" width="${r1d(w)}" height="${r1d(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const cell1DHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1d(x)},${r1d(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const cell1DArrow = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1d.amber, w = 2.6, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return cell1DLine(x1, y1, x2, y2, color, w, dash) + cell1DHead(x2, y2, a, color, 9)
}

/* a centrifuge tube: straight walls, hemispherical bottom */
const cell1DTube = (
  x: number, y: number, w: number, h: number,
  fill = c1d.white, stroke = c1d.green, sw = 2.4,
): string => {
  const r = w / 2
  return `<path d="M ${r1d(x)} ${r1d(y)} L ${r1d(x)} ${r1d(y + h - r)} A ${r1d(r)} ${r1d(r)} 0 0 0 ${r1d(x + w)} ${r1d(y + h - r)} L ${r1d(x + w)} ${r1d(y)} Z" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
}

/* a packed pellet resting near the tube's curved bottom */
const cell1DPellet = (
  x: number, bottomY: number, w: number, h: number, fill: string, stroke: string,
): string =>
  `<rect x="${r1d(x)}" y="${r1d(bottomY - h)}" width="${r1d(w)}" height="${r1d(h)}" rx="${r1d(Math.min(8, h / 2))}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

/* discrete strata filling a tube from yTop to yBottom — the drawn gradient */
const cell1DStrata = (x: number, yTop: number, w: number, yBottom: number, fills: string[]): string => {
  const n = fills.length
  const sh = (yBottom - yTop) / n
  let s = ''
  for (let i = 0; i < n; i++) {
    const f = fills[i]!
    const op = i === n - 1 ? 0.9 : Math.round((0.3 + 0.6 * (i / (n - 1))) * 100) / 100
    s += `<rect x="${r1d(x)}" y="${r1d(yTop + i * sh)}" width="${r1d(w)}" height="${r1d(sh + 0.6)}" fill="${f}" fill-opacity="${op.toFixed(2)}"/>`
  }
  return s
}

const cell1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* FIG 1 — the homogenizer registers (gentle → harsh)                  */
/* ------------------------------------------------------------------ */
const cell1DFig1 = (o: { aria: string }): string => {
  const W = 900, H = 470
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'three registers of breakage — the organelles must survive as working packages', 13.5, c1d.ink, 'middle', '700'))
  /* panel A — Potter–Elvehjem */
  p.push(cell1DRrect(30, 56, 270, 330, 16, c1d.panel, c1d.green, 2.2))
  p.push(cell1DTxt(165, 88, 'POTTER–ELVEHJEM', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(165, 110, 'Teflon pestle, motor-driven', 12, c1d.tealInk))
  p.push(cell1DTube(118, 150, 62, 160, c1d.white, c1d.green, 2.4))
  p.push(cell1DLine(148, 118, 148, 268, c1d.amber, 5)) // pestle rod
  p.push(cell1DRrect(132, 268, 33, 42, 10, c1d.sep, c1d.amber, 2.2)) // Teflon tip
  p.push(cell1DLine(180, 150, 180, 300, c1d.faint, 1.6, '4 4'))
  p.push(cell1DTxt(209, 236, 'tight, even', 11, c1d.tealInk, 'start'))
  p.push(cell1DTxt(209, 254, 'clearance —', 11, c1d.tealInk, 'start'))
  p.push(cell1DTxt(209, 272, 'gentle shear', 11, c1d.tealInk, 'start'))
  p.push(cell1DTxt(165, 358, 'soft animal tissue,', 12, c1d.ink))
  p.push(cell1DTxt(165, 376, 'organelles intact', 12, c1d.green, 'middle', '700'))
  /* panel B — Dounce */
  p.push(cell1DRrect(315, 56, 270, 330, 16, c1d.panel2, c1d.amber, 2.2))
  p.push(cell1DTxt(450, 88, 'DOUNCE', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(450, 110, 'glass pestle, hand-operated', 12, c1d.tealInk))
  p.push(cell1DTube(412, 150, 62, 160, c1d.white, c1d.amber, 2.4))
  p.push(cell1DLine(442, 112, 442, 250, c1d.tealInk, 5))
  p.push(cell1DRcellTip())
  p.push(cell1DTxt(450, 358, 'small samples, single cells —', 12, c1d.ink))
  p.push(cell1DTxt(450, 376, 'the gentlest register', 12, c1d.green, 'middle', '700'))
  /* panel C — kitchen blender */
  p.push(cell1DRrect(600, 56, 270, 330, 16, c1d.panel, c1d.red, 2.2))
  p.push(cell1DTxt(735, 88, 'KITCHEN BLENDER', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(735, 110, 'spinning blades, high shear', 12, c1d.tealInk))
  p.push(cell1DRrect(680, 150, 110, 150, 10, c1d.white, c1d.red, 2.4))
  p.push(cell1DEllipse(735, 258, 34, 10, c1d.paper, c1d.red, 2.2))
  p.push(cell1DLine(709, 250, 761, 266, c1d.red, 3.2))
  p.push(cell1DLine(713, 266, 757, 250, c1d.red, 3.2))
  p.push(cell1DTxt(735, 358, 'tough tissue only —', 12, c1d.ink))
  p.push(cell1DTxt(735, 376, 'harsher: some organelles break', 12, c1d.red, 'middle', '700'))
  /* medium strip */
  p.push(cell1DLine(30, 410, 870, 410, c1d.sep, 2))
  p.push(cell1DTxt(450, 438, 'the medium in all three: 0.25 M sucrose · buffered near pH 7.4 · chilled 0–4 °C', 13, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}
/* the Dounce glass pestle tip — a smooth round knob */
function cell1DRcellTip(): string {
  return `<circle cx="442" cy="262" r="17" fill="${c1d.faint}" stroke="${c1d.tealInk}" stroke-width="2"/>`
}

/* ------------------------------------------------------------------ */
/* FIG 2 — the differential ladder (five tubes, three spins)           */
/* ------------------------------------------------------------------ */
const cell1DFig2 = (o: { aria: string }): string => {
  const W = 900, H = 900
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'the differential ladder — spin harder, pellet smaller and faster organelles', 13.5, c1d.ink, 'middle', '700'))
  const tx = 150, tw = 72, th = 112
  const ys = [64, 226, 388, 550, 712]
  const tb = (i: number) => ys[i]! + th // bottom of tube i
  /* tube 0 — homogenate, mixed dots */
  p.push(cell1DTube(tx, ys[0]!, tw, th, c1d.paper, c1d.green, 2.6))
  const hm: Array<[number, number, string, number]> = [
    [172, 86, c1d.tealInk, 6], [196, 104, c1d.tealInk, 6], [162, 122, c1d.tealInk, 5],
    [186, 132, c1d.orange, 4.4], [204, 142, c1d.orange, 4.4], [168, 146, c1d.orange, 4.2],
    [192, 158, c1d.mid, 2.6], [206, 166, c1d.mid, 2.6], [178, 168, c1d.mid, 2.6], [166, 156, c1d.mid, 2.6],
  ]
  for (const [dx, dy, c, r] of hm) p.push(cell1DDot(tx + dx - 150, ys[0]! + dy - 64, c, r))
  p.push(cell1DTxt(300, ys[0]! + 26, 'HOMOGENATE', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[0]! + 48, 'every organelle, mixed — 0.25 M sucrose · pH 7.4 · 0–4 °C', 12, c1d.tealInk, 'start'))
  /* spin 1 */
  p.push(cell1DArrow(tx + tw / 2, tb(0) + 10, tx + tw / 2, ys[1]! - 10, c1d.amber, 3))
  p.push(cell1DTxt(252, (tb(0) + ys[1]!) / 2 + 5, 'spin 1 — 1,000 g · 10 min', 13, c1d.orange, 'start', '700'))
  /* tube 1 — nuclei pellet */
  p.push(cell1DTube(tx, ys[1]!, tw, th, c1d.paper, c1d.green, 2.6))
  p.push(cell1DPellet(tx + 8, tb(1) - 4, tw - 16, 18, c1d.tealInk, c1d.ink))
  p.push(cell1DTxt(300, ys[1]! + 26, 'P1 — NUCLEI + WHOLE-CELL DEBRIS', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[1]! + 48, 'largest and heaviest: they fall first — above them, S1', 12, c1d.tealInk, 'start'))
  /* spin 2 */
  p.push(cell1DArrow(tx + tw / 2, tb(1) + 10, tx + tw / 2, ys[2]! - 10, c1d.amber, 3))
  p.push(cell1DTxt(252, (tb(1) + ys[2]!) / 2 + 5, 'spin 2 — 20,000 g · 20 min (on S1)', 13, c1d.orange, 'start', '700'))
  /* tube 2 — large granules */
  p.push(cell1DTube(tx, ys[2]!, tw, th, c1d.paper, c1d.green, 2.6))
  p.push(cell1DPellet(tx + 8, tb(2) - 4, tw - 16, 26, c1d.orange, c1d.amber))
  p.push(cell1DTxt(300, ys[2]! + 26, 'P2 — MITOCHONDRIA + LYSOSOMES + PEROXISOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[2]! + 48, 'the large-granule fraction — above them, S2', 12, c1d.tealInk, 'start'))
  /* spin 3 */
  p.push(cell1DArrow(tx + tw / 2, tb(2) + 10, tx + tw / 2, ys[3]! - 10, c1d.amber, 3))
  p.push(cell1DTxt(252, (tb(2) + ys[3]!) / 2 + 5, 'spin 3 — 80,000 g · 60 min (on S2)', 13, c1d.orange, 'start', '700'))
  /* tube 3 — microsomes */
  p.push(cell1DTube(tx, ys[3]!, tw, th, c1d.paper, c1d.green, 2.6))
  p.push(cell1DPellet(tx + 8, tb(3) - 4, tw - 16, 16, c1d.sep, c1d.amber))
  p.push(cell1DTxt(300, ys[3]! + 26, 'P3 — MICROSOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[3]! + 48, 'ER fragments + small vesicles — above them, S3', 12, c1d.tealInk, 'start'))
  /* final tube */
  p.push(cell1DArrow(tx + tw / 2, tb(3) + 10, tx + tw / 2, ys[4]! - 10, c1d.green, 3))
  p.push(cell1DTxt(252, (tb(3) + ys[4]!) / 2 + 5, 'decant — no more spins', 13, c1d.green, 'start', '700'))
  p.push(cell1DTube(tx, ys[4]!, tw, th, c1d.white, c1d.green, 2.6))
  p.push(cell1DDot(tx + 24, ys[4]! + 40, c1d.mid, 2.4))
  p.push(cell1DDot(tx + 44, ys[4]! + 56, c1d.mid, 2.4))
  p.push(cell1DDot(tx + 34, ys[4]! + 72, c1d.mid, 2.4))
  p.push(cell1DTxt(300, ys[4]! + 26, 'S3 — CYTOSOL', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(300, ys[4]! + 48, 'the final supernatant: soluble enzymes, metabolites', 12, c1d.tealInk, 'start'))
  /* honesty strip */
  p.push(cell1DLine(60, 852, 840, 852, c1d.sep, 2))
  p.push(cell1DTxt(450, 880, 'each pellet is resuspended in fresh medium and re-spun — purity bought by repetition', 13, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* FIG 3 — the rotor geometry and the RCF instance                     */
/* ------------------------------------------------------------------ */
const cell1DFig3 = (o: { aria: string }): string => {
  const W = 800, H = 560
  const p: string[] = []
  const cx = 240, cy = 300
  p.push(cell1DTxt(400, 32, 'the rotor geometry — why published protocols quote g, never RPM', 13.5, c1d.ink, 'middle', '700'))
  /* rotor ring + hub */
  p.push(cell1DRing(cx, cy, 170, c1d.paper, c1d.sep, 3))
  p.push(cell1DRing(cx, cy, 44, c1d.panel, c1d.green, 2.4))
  /* arms + pockets */
  p.push(cell1DLine(cx, cy, cx + 170, cy, c1d.amber, 8))
  p.push(cell1DLine(cx, cy, cx - 170, cy, c1d.amber, 8))
  p.push(cell1DRing(cx - 170, cy, 24, c1d.white, c1d.green, 2.4))
  p.push(cell1DRing(cx + 170, cy, 24, c1d.white, c1d.green, 2.4))
  p.push(cell1DRing(cx + 170, cy, 12, c1d.panel2, c1d.orange, 2.2))
  p.push(cell1DRing(cx - 170, cy, 12, c1d.panel2, c1d.orange, 2.2))
  /* radius annotation */
  p.push(cell1DLine(cx, cy, cx + 170, cy, c1d.tealInk, 2, '6 5'))
  p.push(cell1DTxt(cx + 92, cy - 14, 'r = 8 cm', 13, c1d.tealInk, 'middle', '700'))
  /* rotation arc */
  p.push(`<path d="M ${cx - 66} ${cy - 26} A 72 72 0 0 1 ${cx + 64} ${cy - 28}" fill="none" stroke="${c1d.orange}" stroke-width="2.5"/>`)
  p.push(cell1DHead(cx + 64, cy - 28, 12, c1d.orange, 10))
  p.push(cell1DTxt(cx, cy - 96, '15,000 RPM', 13.5, c1d.orange, 'middle', '700'))
  p.push(cell1DTxt(cx, cy + 66, 'rotor', 12, c1d.tealInk, 'middle', '700'))
  /* annotation panel */
  p.push(cell1DRrect(470, 84, 300, 440, 16, c1d.panel2, c1d.amber, 2.2))
  p.push(cell1DTxt(620, 116, 'THE ROTOR ARITHMETIC', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(620, 150, 'RCF = 1.118 × 10⁻⁵ × r(cm) × RPM²', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(500, 168, 740, 168, c1d.sep, 1.6))
  p.push(cell1DTxt(620, 200, 'instance — r = 8 cm, 15,000 RPM', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 228, 'RCF = 1.118 × 10⁻⁵ × 8 × (15,000)²', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 256, 'RCF = 20,124 g (≈ 2.0 × 10⁴ g)', 13, c1d.orange, 'middle', '700'))
  p.push(cell1DLine(500, 276, 740, 276, c1d.sep, 1.6))
  p.push(cell1DTxt(620, 306, 'double the speed:', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 334, '1.118 × 10⁻⁵ × 8 × (30,000)²', 12.5, c1d.ink, 'middle'))
  p.push(cell1DTxt(620, 362, 'RCF = 80,496 g', 13, c1d.orange, 'middle', '700'))
  p.push(cell1DLine(500, 382, 740, 382, c1d.sep, 1.6))
  p.push(cell1DTxt(620, 410, '80,496 = 4 × 20,124', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(620, 438, 'doubling RPM QUADRUPLES RCF —', 12.5, c1d.red, 'middle', '700'))
  p.push(cell1DTxt(620, 462, 'RCF scales with RPM²', 12.5, c1d.red, 'middle', '700'))
  p.push(cell1DTxt(620, 498, 'so rung settings are quoted in g:', 12, c1d.tealInk, 'middle'))
  p.push(cell1DTxt(620, 518, 'the same RPM gives a different g', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* FIG 4 — rate-zonal vs isopycnic, side by side                       */
/* ------------------------------------------------------------------ */
const cell1DFig4 = (o: { aria: string }): string => {
  const W = 900, H = 620
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'two ways to refine a fraction — by SIZE (fixed time) or by DENSITY (equilibrium)', 13.5, c1d.ink, 'middle', '700'))
  /* left tube — rate-zonal */
  p.push(cell1DTxt(215, 64, 'RATE-ZONAL — bands by SIZE', 13, c1d.orange, 'middle', '700'))
  const lx = 160, lw = 110, ly = 96, lh = 330
  p.push(cell1DStrata(lx, ly + 26, lw, ly + lh - 50, [c1d.faint, c1d.panel, c1d.panel, c1d.panel2, c1d.panel2, c1d.sep]))
  p.push(cell1DTube(lx, ly, lw, lh, 'none', c1d.green, 2.8))
  p.push(cell1DBar(lx + 6, ly + 6, lw - 12, 20, c1d.sep, c1d.amber, 2))
  p.push(cell1DTxt(lx + lw / 2, ly + 21, 'sample layer', 11, c1d.ink, 'middle', '700'))
  p.push(cell1DEllipse(lx + lw / 2, ly + 88, 36, 11, c1d.teal, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(lx + lw / 2, ly + 150, 36, 11, c1d.mid, c1d.ink, 1.8))
  p.push(cell1DEllipse(lx + lw / 2, ly + 212, 36, 11, c1d.orange, c1d.amber, 1.8))
  p.push(cell1DTxt(118, ly + 92, 'small · slow', 12, c1d.tealInk, 'end', '700'))
  p.push(cell1DTxt(118, ly + 106, 'shallow band', 11, c1d.tealInk, 'end'))
  p.push(cell1DTxt(118, ly + 196, 'medium', 12, c1d.ink, 'end', '700'))
  p.push(cell1DTxt(118, ly + 266, 'large · fast', 12, c1d.orange, 'end', '700'))
  p.push(cell1DTxt(118, ly + 280, 'deep band', 11, c1d.orange, 'end'))
  p.push(cell1DTxt(lx + lw + 14, ly + 44, '5%', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(lx + lw + 14, ly + lh - 54, '20%', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(lx + lw + 14, ly + lh + 24, 'sucrose 5–20%, one fixed time', 12, c1d.tealInk, 'start'))
  p.push(cell1DTxt(215, 508, 'stop the run BEFORE any band', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(215, 530, 'reaches the bottom', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(215, 560, 'a band’s depth reports sedimentation rate —', 12, c1d.tealInk, 'middle'))
  p.push(cell1DTxt(215, 580, 'a proxy for size', 12, c1d.tealInk, 'middle'))
  /* right tube — isopycnic */
  p.push(cell1DTxt(655, 64, 'ISOPYCNIC — bands by DENSITY', 13, c1d.orange, 'middle', '700'))
  const rx2 = 600, rw = 110, ry = 96, rh = 330
  p.push(cell1DStrata(rx2, ry, rw, ry + rh - 50, [c1d.faint, c1d.panel, c1d.panel, c1d.panel2, c1d.panel2, c1d.sep]))
  p.push(cell1DTube(rx2, ry, rw, rh, 'none', c1d.green, 2.8))
  p.push(cell1DEllipse(rx2 + rw / 2, ry + 118, 36, 12, c1d.teal, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(rx2 + rw / 2, ry + 232, 36, 12, c1d.red, c1d.amber, 1.8))
  p.push(cell1DTxt(558, ry + 122, 'lighter particle', 12, c1d.tealInk, 'end', '700'))
  p.push(cell1DTxt(558, ry + 136, 'halts higher', 11, c1d.tealInk, 'end'))
  p.push(cell1DTxt(558, ry + 236, 'denser particle', 12, c1d.red, 'end', '700'))
  p.push(cell1DTxt(558, ry + 250, 'sinks lower', 11, c1d.red, 'end'))
  p.push(cell1DTxt(rx2 + rw + 14, ry + 34, 'low ρ', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(rx2 + rw + 14, ry + rh - 54, 'high ρ', 12.5, c1d.amber, 'start', '700'))
  p.push(cell1DTxt(rx2 + rw + 14, ry + lh + 24, 'spin to equilibrium — hours', 12, c1d.tealInk, 'start'))
  p.push(cell1DTxt(655, 508, 'each band parks exactly where', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(655, 530, 'particle density = medium density', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(655, 560, 'CsCl purifies DNA (the Meselson–Stahl register);', 12, c1d.tealInk, 'middle'))
  p.push(cell1DTxt(655, 580, 'sucrose / iodixanol purify organelles', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* FIG 5 — the marker-enzyme map (7 pairs)                             */
/* ------------------------------------------------------------------ */
const cell1DFig5 = (o: { aria: string }): string => {
  const W = 900, H = 800
  const p: string[] = []
  p.push(cell1DTxt(450, 32, 'the marker-enzyme map — each fraction is read by the one job only it can do', 13.5, c1d.ink, 'middle', '700'))
  const rowY = [110, 208, 306, 404, 502, 600, 698]
  for (let i = 0; i < 7; i++) {
    if (i % 2 === 1) p.push(`<rect x="30" y="${rowY[i]! - 44}" width="840" height="88" rx="14" fill="${c1d.panel}" fill-opacity="0.35"/>`)
  }
  /* row 0 — nucleus */
  p.push(cell1DRing(92, rowY[0]!, 30, c1d.panel, c1d.green, 2.4))
  p.push(cell1DRing(92, rowY[0]!, 10, c1d.sep, c1d.amber, 2))
  p.push(cell1DLine(134, rowY[0]!, 236, rowY[0]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[0]! - 6, 'NUCLEI', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[0]! + 18, 'DNA polymerase — plus DNA itself: a chemical read, not a visual one', 12, c1d.tealInk, 'start'))
  /* row 1 — mitochondrion */
  p.push(cell1DEllipse(92, rowY[1]!, 40, 21, c1d.panel2, c1d.amber, 2.4))
  p.push(cell1DLine(64, rowY[1]!, 78, rowY[1]! - 9, c1d.tealInk, 2))
  p.push(cell1DLine(78, rowY[1]! - 9, 92, rowY[1]! + 9, c1d.tealInk, 2))
  p.push(cell1DLine(92, rowY[1]! + 9, 106, rowY[1]! - 9, c1d.tealInk, 2))
  p.push(cell1DLine(106, rowY[1]! - 9, 120, rowY[1]! + 7, c1d.tealInk, 2))
  p.push(cell1DLine(134, rowY[1]!, 236, rowY[1]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[1]! - 6, 'MITOCHONDRIA', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[1]! + 18, 'cytochrome c oxidase · succinate dehydrogenase — the inner-membrane duo', 12, c1d.tealInk, 'start'))
  /* row 2 — lysosome */
  p.push(cell1DRing(92, rowY[2]!, 27, c1d.panel, c1d.red, 2.4))
  p.push(cell1DDot(80, rowY[2]! - 6, c1d.red, 2.6))
  p.push(cell1DDot(96, rowY[2]! - 10, c1d.red, 2.6))
  p.push(cell1DDot(102, rowY[2]! + 6, c1d.red, 2.6))
  p.push(cell1DDot(84, rowY[2]! + 10, c1d.red, 2.6))
  p.push(cell1DLine(134, rowY[2]!, 236, rowY[2]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[2]! - 6, 'LYSOSOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[2]! + 18, 'acid phosphatase — an optimum near pH 5, and a latency behind its membrane', 12, c1d.tealInk, 'start'))
  /* row 3 — peroxisome */
  p.push(cell1DRing(92, rowY[3]!, 27, c1d.panel, c1d.tealInk, 2.4))
  p.push(`<polygon points="92,${rowY[3]! - 12} 104,${rowY[3]!} 92,${rowY[3]! + 12} 80,${rowY[3]!}" fill="${c1d.sep}" stroke="${c1d.amber}" stroke-width="2"/>`)
  p.push(cell1DLine(134, rowY[3]!, 236, rowY[3]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[3]! - 6, 'PEROXISOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[3]! + 18, 'catalase — the H₂O₂-disposing enzyme, co-pelleted with mitochondria', 12, c1d.tealInk, 'start'))
  /* row 4 — ER */
  p.push(cell1DLine(46, rowY[4]! - 16, 138, rowY[4]! - 16, c1d.teal, 3.2))
  p.push(cell1DLine(46, rowY[4]!, 138, rowY[4]!, c1d.teal, 3.2))
  p.push(cell1DLine(46, rowY[4]! + 16, 138, rowY[4]! + 16, c1d.teal, 3.2))
  p.push(cell1DDot(58, rowY[4]! - 16, c1d.amber, 3))
  p.push(cell1DDot(88, rowY[4]!, c1d.amber, 3))
  p.push(cell1DDot(118, rowY[4]! + 16, c1d.amber, 3))
  p.push(cell1DLine(150, rowY[4]!, 236, rowY[4]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[4]! - 6, 'ER MICROSOMES', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[4]! + 18, 'glucose-6-phosphatase (rough + smooth) · NADPH–cytochrome P450 reductase enriched in smooth', 12, c1d.tealInk, 'start'))
  /* row 5 — plasma membrane */
  p.push(cell1DLine(48, rowY[5]! - 9, 136, rowY[5]! - 9, c1d.ink, 3))
  p.push(cell1DLine(48, rowY[5]! + 9, 136, rowY[5]! + 9, c1d.ink, 3))
  p.push(cell1DEllipse(70, rowY[5]!, 9, 14, c1d.faint, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(100, rowY[5]!, 9, 14, c1d.faint, c1d.tealInk, 1.8))
  p.push(cell1DEllipse(126, rowY[5]!, 9, 14, c1d.faint, c1d.tealInk, 1.8))
  p.push(cell1DLine(150, rowY[5]!, 236, rowY[5]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[5]! - 6, 'PLASMA MEMBRANE', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[5]! + 18, 'Na⁺/K⁺-ATPase · 5′-nucleotidase — the pump and the ecto-enzyme', 12, c1d.tealInk, 'start'))
  /* row 6 — cytosol */
  p.push(cell1DDot(66, rowY[6]! - 12, c1d.mid, 3.4))
  p.push(cell1DDot(94, rowY[6]! - 16, c1d.mid, 3.4))
  p.push(cell1DDot(116, rowY[6]! - 6, c1d.mid, 3.4))
  p.push(cell1DDot(74, rowY[6]! + 8, c1d.mid, 3.4))
  p.push(cell1DDot(104, rowY[6]! + 14, c1d.mid, 3.4))
  p.push(cell1DDot(126, rowY[6]! + 12, c1d.mid, 3.4))
  p.push(cell1DLine(148, rowY[6]!, 236, rowY[6]!, c1d.amber, 2.2))
  p.push(cell1DTxt(252, rowY[6]! - 6, 'CYTOSOL', 13, c1d.ink, 'start', '700'))
  p.push(cell1DTxt(252, rowY[6]! + 18, 'lactate dehydrogenase — the soluble glycolytic workhorse', 12, c1d.tealInk, 'start'))
  /* footer */
  p.push(cell1DTxt(450, 774, 'a marker is a FUNCTION, not a shape — the assay reads what the fraction can do', 12.5, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 1 — the quadruple bars (20,124 g vs 80,496 g)                   */
/* ------------------------------------------------------------------ */
const cell1DSol1 = (o: { aria: string }): string => {
  const W = 720, H = 430
  const p: string[] = []
  const base = 350
  p.push(cell1DTxt(360, 32, 'same rotor (r = 8 cm), double the speed — four times the force', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(80, base, 660, base, c1d.ink, 2.4))
  /* bar 1: 20,124 g → 65 px */
  p.push(cell1DBar(180, base - 65, 96, 65, c1d.panel2, c1d.amber, 2.2))
  p.push(cell1DTxt(228, base - 74, '20,124 g', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(228, base + 24, '15,000 RPM', 12.5, c1d.ink, 'middle', '700'))
  /* bar 2: 80,496 g → 260 px */
  p.push(cell1DBar(430, base - 260, 96, 260, c1d.orange, c1d.amber, 2.2))
  p.push(cell1DTxt(478, base - 270, '80,496 g', 13, c1d.orange, 'middle', '700'))
  p.push(cell1DTxt(478, base + 24, '30,000 RPM', 12.5, c1d.ink, 'middle', '700'))
  /* bracket */
  p.push(cell1DLine(560, base - 260, 560, base - 65, c1d.tealInk, 2))
  p.push(cell1DLine(552, base - 260, 568, base - 260, c1d.tealInk, 2))
  p.push(cell1DLine(552, base - 65, 568, base - 65, c1d.tealInk, 2))
  p.push(cell1DTxt(596, base - 166, '× 4', 14, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(360, 402, 'RCF = 1.118 × 10⁻⁵ × r × RPM² — the speed enters SQUARED, so 2× RPM = 4× g', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 2 — the enrichment arithmetic (15 → 180 U/mg; 12×, 30%)         */
/* ------------------------------------------------------------------ */
const cell1DSol2 = (o: { aria: string }): string => {
  const W = 760, H = 440
  const p: string[] = []
  p.push(cell1DTxt(380, 32, 'purity rises as bulk falls — the fold and the yield are different ratios', 13, c1d.ink, 'middle', '700'))
  /* left panel — specific activity */
  p.push(cell1DTxt(200, 62, 'SPECIFIC ACTIVITY (U per mg protein)', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(80, 330, 330, 330, c1d.ink, 2.4))
  p.push(cell1DBar(110, 330 - 50, 70, 50, c1d.panel2, c1d.amber, 2.2))
  p.push(cell1DTxt(145, 330 - 58, '15', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(145, 352, 'crude', 12, c1d.ink, 'middle'))
  p.push(cell1DBar(230, 330 - 240, 70, 240, c1d.orange, c1d.amber, 2.2))
  p.push(cell1DTxt(265, 330 - 250, '180', 12.5, c1d.orange, 'middle', '700'))
  p.push(cell1DTxt(265, 352, 'purified', 12, c1d.ink, 'middle'))
  p.push(cell1DTxt(200, 384, 'fold = 180 / 15 = 12× purification', 12.5, c1d.tealInk, 'middle', '700'))
  /* right panel — total units */
  p.push(cell1DTxt(560, 62, 'TOTAL UNITS OF ENZYME', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(440, 330, 690, 330, c1d.ink, 2.4))
  p.push(cell1DBar(470, 330 - 240, 70, 240, c1d.panel, c1d.amber, 2.2))
  p.push(cell1DTxt(505, 330 - 250, '1,800 U', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(505, 352, 'crude', 12, c1d.ink, 'middle'))
  p.push(cell1DBar(590, 330 - 72, 70, 72, c1d.sep, c1d.amber, 2.2))
  p.push(cell1DTxt(625, 330 - 82, '540 U', 12.5, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(625, 352, 'purified', 12, c1d.ink, 'middle'))
  p.push(cell1DTxt(560, 384, 'yield = 540 / 1,800 = 30% kept', 12.5, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(380, 420, 'the fraction is 12× richer per mg — and holds only 30% of the enzyme: purer, but less of it', 12, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 3 — the latency assay timeline (4 → 16 U/mg)                    */
/* ------------------------------------------------------------------ */
const cell1DSol3 = (o: { aria: string }): string => {
  const W = 780, H = 440
  const p: string[] = []
  const base = 330
  p.push(cell1DTxt(390, 32, 'the latency assay — gentle against harsh handling of the same homogenate', 13, c1d.ink, 'middle', '700'))
  p.push(cell1DLine(90, base, 700, base, c1d.ink, 2.4))
  /* gentle branch */
  p.push(cell1DRrect(110, 84, 240, 60, 12, c1d.panel, c1d.green, 2.2))
  p.push(cell1DTxt(230, 110, 'GENTLE: Potter–Elvehjem,', 12, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(230, 130, '0–4 °C, slow passes', 12, c1d.ink, 'middle'))
  p.push(cell1DArrow(230, 144, 230, base - 66, c1d.amber, 2.4))
  p.push(cell1DBar(180, base - 60, 100, 60, c1d.teal, c1d.tealInk, 2.2))
  p.push(cell1DTxt(230, base - 70, '4 U/mg', 12.5, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(230, base + 24, 'assay at once', 12, c1d.ink, 'middle'))
  /* harsh branch */
  /* the 240-tall bar (the honest 4:1 ratio) re-enters its label box, so the
     box paints over the bar's top (halo-safe); NO connector arrow — the run-4
     sweep caught it striking through the HARSH labels; the value rides INSIDE
     the bar's visible body in white, painted last (run-5 rider fix) */
  p.push(cell1DBar(500, base - 240, 110, 240, c1d.orange, c1d.amber, 2.2))
  p.push(cell1DRrect(430, 84, 250, 60, 12, c1d.panel2, c1d.red, 2.2))
  p.push(cell1DTxt(555, 110, 'HARSH: freeze–thaw,', 12, c1d.ink, 'middle', '700'))
  p.push(cell1DTxt(555, 130, 'detergent, blade', 12, c1d.ink, 'middle'))
  p.push(cell1DTxt(555, 170, '16 U/mg', 12.5, c1d.white, 'middle', '700'))
  p.push(cell1DTxt(555, base + 24, 'assay after breakage', 12, c1d.ink, 'middle'))
  /* ratio annotation */
  p.push(cell1DLine(340, base - 240, 340, base - 60, c1d.tealInk, 2))
  p.push(cell1DLine(332, base - 240, 348, base - 240, c1d.tealInk, 2))
  p.push(cell1DLine(332, base - 60, 348, base - 60, c1d.tealInk, 2))
  p.push(cell1DTxt(372, base - 152, '× 4', 14, c1d.tealInk, 'middle', '700'))
  p.push(cell1DTxt(390, 402, 'acid phosphatase: 4/16 = 25% visible gently — 75% was LOCKED behind a membrane', 12, c1d.red, 'middle', '700'))
  p.push(cell1DTxt(390, 424, 'the jump after harsh handling is the latency — de Duve’s 1949–1955 clue to the lysosome', 12, c1d.tealInk, 'middle'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* SOL 4 — the CsCl equilibrium bands (1.710 / 1.717 / 1.724)          */
/* ------------------------------------------------------------------ */
const cell1DSol4 = (o: { aria: string }): string => {
  const W = 740, H = 480
  const p: string[] = []
  p.push(cell1DTxt(370, 32, 'isopycnic CsCl — each DNA species parks at its own buoyant density', 13, c1d.ink, 'middle', '700'))
  const tx = 200, tw = 130, ty = 80, th = 330
  p.push(cell1DStrata(tx, ty + 4, tw, ty + th - 60, [c1d.faint, c1d.panel, c1d.panel, c1d.panel2, c1d.panel2, c1d.sep]))
  p.push(cell1DTube(tx, ty, tw, th, 'none', c1d.green, 2.8))
  const bands: Array<[number, string, string]> = [
    [ty + 66, c1d.teal, 'light'],
    [ty + 132, c1d.mid, 'hybrid'],
    [ty + 198, c1d.red, 'heavy'],
  ]
  for (const [cy, fill, tag] of bands) {
    p.push(cell1DEllipse(tx + tw / 2, cy, 46, 13, fill, c1d.ink, 2))
    p.push(cell1DTxt(tx + tw / 2, cy + 4, tag, 10.5, c1d.ink, 'middle', '700'))
  }
  p.push(cell1DTxt(tx + tw / 2, ty + th + 26, 'CsCl, spun to equilibrium', 12, c1d.tealInk, 'middle'))
  /* labels with leader lines */
  const labels: Array<[number, string, string]> = [
    [ty + 66, '¹⁴N/¹⁴N DNA — 1.710 g/cm³', c1d.tealInk],
    [ty + 132, 'hybrid — 1.717 = (1.710 + 1.724)/2', c1d.ink],
    [ty + 198, '¹⁵N/¹⁵N DNA — 1.724 g/cm³', c1d.red],
  ]
  for (const [cy, s, col] of labels) {
    p.push(cell1DLine(tx + tw + 6, cy, 430, cy, c1d.amber, 1.8))
    p.push(cell1DTxt(440, cy + 4, s, 12, col, 'start', '700'))
  }
  p.push(cell1DTxt(370, 456, 'band position reports DENSITY, not size — the gradient is the scale', 12, c1d.orange, 'middle', '700'))
  return cell1DSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* body-figure wrappers — each is one `figure` block of the lesson     */
/* ------------------------------------------------------------------ */
type Block = Lesson['blocks'][number]

const cell1DFigure1 = (): Block => ({
  kind: 'figure',
  caption: 'The three registers of breakage. Left: the Potter–Elvehjem homogenizer — a motor-driven Teflon pestle riding a glass tube with tight, controlled clearance; gentle shear, the workhorse for soft animal tissue. Middle: the Dounce — a hand-operated glass pestle, the gentlest register, for small or fragile samples. Right: the kitchen-blender register — spinning blades, high shear, reserved for tough tissue and priced honestly: some organelles break. The medium in all three is the pinned homogenate medium: 0.25 M sucrose, buffered near pH 7.4, chilled 0–4 °C, because organelles must survive as working packages.',
  svg: cell1DFig1({ aria: 'Three homogenizer registers: a Potter-Elvehjem glass tube with a motor-driven Teflon pestle, a Dounce glass pestle with a rounded tip, and a kitchen blender with spinning blades; the shared medium is 0.25 molar sucrose buffered near pH 7.4 chilled 0 to 4 degrees Celsius.' }),
})

const cell1DFigure2 = (): Block => ({
  kind: 'figure',
  caption: 'The differential ladder. The homogenate enters at the top; three spins of increasing force harvest increasingly small and fast-sedimenting organelles: 1,000 g for 10 min brings down the nuclei plus whole-cell debris (P1); 20,000 g for 20 min brings down mitochondria with lysosomes and peroxisomes — the large-granule fraction (P2); 80,000 g for 60 min brings down the microsomes (P3); the final supernatant is the cytosol. Each spin acts on the supernatant of the rung above, and each pellet is resuspended and re-spun for purity.',
  svg: cell1DFig2({ aria: 'The differential ladder as five tubes stacked vertically: the mixed homogenate, then a spin at 1,000 g for 10 minutes pelleting nuclei and debris, a spin at 20,000 g for 20 minutes pelleting mitochondria, lysosomes and peroxisomes, a spin at 80,000 g for 60 minutes pelleting microsomes, leaving the cytosol as the final supernatant.' }),
})

const cell1DFigure3 = (): Block => ({
  kind: 'figure',
  caption: 'The rotor geometry, top view. A particle in a pocket at radius r = 8 cm sweeps a circle at 15,000 RPM; the force it feels is RCF = 1.118 × 10⁻⁵ × r(cm) × RPM². Worked instance: 1.118 × 10⁻⁵ × 8 × (15,000)² = 20,124 g, about 2.0 × 10⁴ g — the rung-2 force. Doubling the dial to 30,000 RPM gives 80,496 g = 4 × 20,124 g: doubling RPM quadruples RCF, because the speed enters squared. This is why published protocols quote g, never RPM — the same RPM delivers a different g at every rotor radius.',
  svg: cell1DFig3({ aria: 'A top view of a centrifuge rotor with arms at radius 8 centimetres spinning at 15,000 RPM, beside an annotation panel working the RCF formula: 1.118 times 10 to the minus 5 times 8 times 15,000 squared equals 20,124 g, and at 30,000 RPM equals 80,496 g, four times the force.' }),
})

const cell1DFigure4 = (): Block => ({
  kind: 'figure',
  caption: 'Two refinements beyond the differential ladder. Left, RATE-ZONAL: the sample is layered on a shallow sucrose gradient (5–20%) and spun a FIXED time; particles separate into bands ordered by sedimentation rate — the large, fast particles band deepest, the small, slow ones shallowest — and the run must be stopped before any band reaches the bottom. Right, ISOPYCNIC: the spin runs to EQUILIBRIUM; each particle migrates until it reaches the medium matching its own buoyant density and parks there, wherever that density happens to sit in the tube. CsCl gradients purify DNA (the Meselson–Stahl register); sucrose and iodixanol gradients purify organelles.',
  svg: cell1DFig4({ aria: 'Two tubes side by side: a rate-zonal tube with a 5 to 20 percent sucrose gradient where bands form by size at a fixed time, stopping before any band reaches the bottom; and an isopycnic tube spun to equilibrium where each band sits at its own buoyant density.' }),
})

const cell1DFigure5 = (): Block => ({
  kind: 'figure',
  caption: 'The marker-enzyme map: seven fractions and the one function by which each is read. Nuclei — DNA polymerase, plus DNA itself. Mitochondria — cytochrome c oxidase and succinate dehydrogenase. Lysosomes — acid phosphatase, with its acid optimum near pH 5 and its latency. Peroxisomes — catalase. ER microsomes — glucose-6-phosphatase (rough and smooth), with NADPH–cytochrome P450 reductase enriched in smooth. Plasma membrane — Na⁺/K⁺-ATPase and 5′-nucleotidase. Cytosol — lactate dehydrogenase. A marker is a function, not a shape: the assay reads what the fraction can do.',
  svg: cell1DFig5({ aria: 'A seven-row map pairing drawn organelles with their marker enzymes: nuclei with DNA polymerase, mitochondria with cytochrome c oxidase and succinate dehydrogenase, lysosomes with acid phosphatase near pH 5, peroxisomes with catalase, ER microsomes with glucose-6-phosphatase, plasma membrane with sodium-potassium ATPase and 5-prime nucleotidase, and cytosol with lactate dehydrogenase.' }),
})

/* ================================================================== */
/* LESSON 1.4 — The Centrifuge's Layers                                */
/* ================================================================== */
export const lessonCell104: Lesson = {
  id: 'cell-the-centrifuges-layers',
  number: '1.4',
  title: "The Centrifuge's Layers",
  concepts: [
    'cell fractionation: homogenization + centrifugation',
    'the differential ladder: 1,000 → 20,000 → 80,000 g',
    'RCF arithmetic: g = 1.118 × 10⁻⁵ × r × RPM²',
    'rate-zonal (size) vs isopycnic (density) gradients',
    'marker enzymes and specific activity',
    'fold purification vs yield',
    'latency: how the lysosome was discovered',
  ],
  objectives: [
    'Explain why homogenization must be gentle, and how 0.25 M sucrose, pH 7.4 and 0–4 °C protect organelles as working packages.',
    'Run the differential ladder — 1,000 g/10 min for nuclei, 20,000 g/20 min for mitochondria, 80,000 g/60 min for microsomes — and say what stays above each pellet.',
    'Interconvert RCF and RPM with RCF = 1.118 × 10⁻⁵ × r(cm) × RPM², and explain why the RPM² law makes published protocols quote g.',
    'Choose between rate-zonal and isopycnic gradients, and state honestly why 60S + 40S ≠ 80S.',
    'Assign marker enzymes to seven fractions and compute specific activity, fold purification and yield.',
    'Retrace how latency led de Duve to the lysosome and the centrifuge to two Nobel-recognized organelle discoveries.',
  ],
  prerequisites: ['cell-resolution-against-magnification', 'cell-the-two-electron-microscopes'],
  sources: ['campbell-ch6-fractionation', 'nobel-1974-cell-organization', 'sabatini-deduve-obituary'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* SECTION 1 — break gently, sort honestly                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Break gently, sort honestly' },
    {
      kind: 'para',
      text: 'Lesson 1.3 handed you two instruments of sight: the light microscope, limited by resolution, and the two electron microscopes, which image dead, fixed, sliced cells at nanometre scale. Beautiful as those pictures are, they share one weakness — an electron micrograph is a portrait, not a working sample. You can look at a mitochondrion until your eyes ache, but you cannot assay its enzymes, read its pH, or feed it substrate, because the thing under the beam is dead and chemically fixed. The second half of the cell biologist’s toolkit answers that weakness with a different strategy: stop trying to SEE the parts in place, and instead TAKE the cell apart into its working pieces. Cell fractionation does exactly this, and it has two verbs, in strict order: first HOMOGENIZATION — break the cells gently, so the organelles spill out intact; then CENTRIFUGATION — sort the spilled contents by how fast they sediment, spinning the soup ever harder so that heavier, faster particles separate from lighter, slower ones. The microscope lesson named the parts; the centrifuge is how those parts were first HELD, and the pair together opened the interior of the cell to honest biochemical study.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Cell fractionation',
      text: 'The separation of a cell’s organelles into distinct, biochemically active fractions, in two steps: HOMOGENIZATION breaks the plasma membranes under conditions mild enough that organelles survive as working packages, and CENTRIFUGATION sorts the resulting soup by sedimentation behaviour. The output of the first step is the HOMOGENATE; the sorted outputs of the second are FRACTIONS — pellets and supernatants — each enriched in particular organelles and each assayed for what it can DO.',
    },
    {
      kind: 'para',
      text: 'Why all the insistence on GENTLE? Because the goal is not shattered debris but working machinery. A mitochondrion taken from a cell must still make ATP if its fraction is to mean anything; a lysosome must still hold its enzymes inside a membrane; a microsome must still carry its enzymes in the right orientation. Organelles are small osmotic systems: each is bounded by a membrane that must hold a definite internal volume against the fluid around it. Put them into pure water — hypotonic, nearly ion-free — and osmosis swells them until they burst; put them into strong salt and they shrink and leak. The honest medium is therefore ISOTONIC: matched in osmotic pressure to the organelle’s interior, so nothing swells and nothing bursts. The standard choice, used in laboratories since the 1940s, is pinned here and worth memorizing: 0.25 M sucrose. Sucrose is used rather than salt because organelles are poor at transporting sugar — sucrose cannot sneak across their membranes the way small ions can, so the osmotic wall it builds is stable for hours.',
    },
    {
      kind: 'para',
      text: 'Two more conditions ride along with the sucrose. The medium is BUFFERED near pH 7.4, close to the pH of the cytosol, because enzymes and membrane proteins have narrow pH ranges in which they stay folded and functional; let the homogenate drift acidic and you measure artifacts instead of organelles. And everything is kept COLD, 0–4 °C, on ice, in a cold room — because once the membranes that compartmentalized the cell are broken, the cell’s own hydrolases and proteases are loose in the same beaker as their substrates. Cold does not stop these enzymes, but it slows them dramatically, buying the experimenter an hour or two of honest measurement before self-digestion corrupts the sample. Cold, isotonic, buffered: every fractionation protocol you will ever read opens by pinning these three, and examination papers love to ask why each is there.',
    },
    {
      kind: 'para',
      text: 'Gentleness is also a matter of hardware. Three registers of breakage are in common use, and choosing among them is the first judgment call of every protocol. The POTTER–ELVEHJEM homogenizer is a glass tube with a motor-driven, Teflon-bottomed pestle that slides up and down with a tight, controlled clearance between pestle and wall — the shear is strong enough to tear plasma membranes but sparing of organelles, and it is the workhorse for soft animal tissue. The DOUNCE homogenizer is its hand-operated cousin: a glass pestle with a rounded tip is worked by hand inside a glass vessel, gently grinding cells between the walls — even gentler, slower, and preferred for small samples and fragile cells. The KITCHEN-BLENDER register — literally a Waring-style blender with spinning blades — delivers the harshest shear, and is reserved for tough material such as plant tissue with its cell walls, where the organelles must simply take their chances.',
    },
    cell1DFigure1(),
    {
      kind: 'para',
      text: 'The product of this gentle violence is the HOMOGENATE: a murky, uniform-looking soup that is nothing of the sort — it is the entire cell, laid out in suspension. Nuclei, mitochondria, lysosomes, peroxisomes, fragments of endoplasmic reticulum, scraps of plasma membrane, ribosomes, and the soluble cytosol with all its dissolved enzymes now share one liquid, each particle carrying the size and the density it had in life. Nothing has been identified yet, nothing separated; the soup merely waits for the only machine that can listen to those differences. That machine is the centrifuge, and its logic is a ladder.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Homogenate', def: 'The uniform soup produced by gently breaking cells in isotonic medium (0.25 M sucrose, buffered near pH 7.4, chilled 0–4 °C): every organelle, membrane fragment and soluble component suspended together, ready to be sorted.' },
        { term: 'Microsomes', def: 'The fraction of small vesicles and endoplasmic-reticulum fragments that pellets at the third rung (about 80,000 g). Coined by Albert Claude in the 1940s — a name for an operational pellet that later work revealed to be ARTIFACT: broken ER, self-sealed into vesicles.' },
        { term: 'Latency', def: 'The property of an enzyme being hidden behind a membrane: measurable activity that jumps sharply once that membrane is broken. Latency was the clue by which de Duve recognized that acid phosphatase sat inside a bound organelle — the lysosome.' },
        { term: 'Marker enzyme', def: 'An enzyme whose activity is restricted to one organelle, assayed chemically to identify a fraction: DNA polymerase for nuclei, cytochrome c oxidase for mitochondria, acid phosphatase for lysosomes, catalase for peroxisomes, glucose-6-phosphatase for ER, Na⁺/K⁺-ATPase for plasma membrane, lactate dehydrogenase for cytosol.' },
        { term: 'Specific activity', def: 'Enzyme units per milligram of protein — purity per unit mass. Purification raises it; the fold of purification is the ratio of specific activities, and the yield is the fraction of total enzyme units retained.' },
        { term: 'Svedberg unit (S)', def: 'The unit of sedimentation coefficient (1 S = 10⁻¹³ s), measuring how fast a particle sediments per unit centrifugal field. Named for Theodor Svedberg, Nobel laureate 1926. S values are NOT additive: the 80S ribosome is built of 60S and 40S subunits.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* SECTION 2 — the differential ladder                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The differential ladder: spin harder, pellet smaller' },
    {
      kind: 'para',
      text: 'Differential centrifugation sorts by one question, asked repeatedly: at THIS force, for THIS long, what falls out of suspension? A particle sediments when the centrifugal force on it overcomes the drag and the random pushes of the surrounding medium — and big, dense particles feel more force per unit of drag, so they sediment first. Turn the machine to a low force briefly and only the heaviest sediment; decant the liquid, spin it harder, and the next-heaviest class falls; harder still, and finally the small fragments go. Each step of this ladder pins one FRACTION: a PELLET — the packed solid at the bottom of the tube — and the SUPERNATANT above it, which carries everything still in suspension. The classic scheme, used in slightly varying forms since the 1940s and preserved in every edition of Campbell’s cell-biology text, has three rungs; learn its numbers, because they are pinned here exactly and every examination that touches fractionation quotes them.',
    },
    {
      kind: 'para',
      text: 'RUNG 1: 1,000 g for 10 minutes. This is the gentlest useful spin — the force is about a thousand times Earth’s gravity, the time no longer than a coffee break. Only the largest, heaviest particles fall: the NUCLEI, the biggest organelles in the homogenate, come down together with whole-cell debris, sheets of unbroken membrane, and anything the homogenizer failed to liberate. Decant the supernatant (call it S1) and the ladder’s first separation is done: nuclei below, everything smaller above. RUNG 2: 20,000 g for 20 minutes on S1. Twenty times the force and twice the time bring down the next class — the MITOCHONDRIA, together with the two smaller membrane-bound organelles that share their sedimentation behaviour, the LYSOSOMES and PEROXISOMES. This mixed pellet has an old, honest name: the LARGE-GRANULE fraction — large because its members are bigger than microsomes, granule because under the microscope of the 1940s they were just that, granules. RUNG 3: 80,000 g for 60 minutes on S2 — an ultracentrifuge run, force eighty thousand times gravity for a full hour. Now even the small vesicles fall: the MICROSOMES, ER fragments and other small membranes, pellet as P3. What remains above them is the final supernatant: the CYTOSOL — the soluble interior of the cell, with its dissolved enzymes, metabolites and ions.',
    },
    {
      kind: 'table',
      caption: 'The differential ladder — the Campbell scheme, pinned. Speeds are relative centrifugal forces (g); each spin acts on the supernatant of the rung above.',
      head: ['Rung', 'Force and time', 'Pellet (what falls)', 'What stays above'],
      rows: [
        ['1', '1,000 g for 10 min', 'nuclei + whole-cell debris (P1)', 'S1: mitochondria, lysosomes, peroxisomes, microsomes, cytosol'],
        ['2', '20,000 g for 20 min', 'mitochondria + lysosomes + peroxisomes — the large-granule fraction (P2)', 'S2: microsomes + cytosol'],
        ['3', '80,000 g for 60 min', 'microsomes — ER fragments + small vesicles (P3)', 'S3: the cytosol, the final supernatant'],
      ],
    },
    cell1DFigure2(),
    {
      kind: 'para',
      text: 'One honesty rule before the arithmetic: no rung is pure. Rung 2’s pellet brings down mitochondria, yes — but lysosomes and peroxisomes ride down with them, because sedimentation rate is a blunt instrument that overlaps across organelle classes. Real protocols therefore add a purification loop to every rung: resuspend each pellet in fresh 0.25 M sucrose and RE-SPIN it at the same settings, letting any lighter contaminants that were dragged down by mass action drift back up. A pellet resuspended and re-spun once or twice is dramatically cleaner than a pellet collected once. The ladder gets its resolution not from cleverness but from repetition — and where repetition is not enough, the gradient methods of the next section take over.',
    },
    {
      kind: 'list',
      items: [
        'Quote the force in g, never in RPM — g depends on radius, and your rotor is not the paper’s rotor.',
        'Resuspend and re-spin every pellet before you trust it: purity is bought by repetition.',
        'Keep the whole ladder cold, isotonic and buffered — a fraction that has lost its organelles’ function is a fraction of debris.',
        'Assay every fraction by marker enzymes before naming it: a pellet is a guess; the assay is the verdict.',
      ],
      marker: 'roman',
    },
    /* the rotor arithmetic */
    { kind: 'heading', text: 'The rotor arithmetic: RCF, RPM and the quadruple law' },
    {
      kind: 'para',
      text: 'Centrifuge dials read in revolutions per minute — RPM — but the physical force on a particle is NOT the RPM. What matters is the RELATIVE CENTRIFUGAL FORCE, the force expressed as a multiple of gravity, universally written in the unit “g”. For a particle circling at radius $r$ (in centimetres) at $\\text{RPM}$ revolutions per minute, the relative centrifugal force is',
    },
    {
      kind: 'equation',
      latex: '\\text{RCF} = 1.118 \\times 10^{-5} \\times r(\\text{cm}) \\times \\text{RPM}^{2} \\;\\; \\text{(in units of } g\\text{)} \\tag{1}',
      note: 'Equation 1 in one breath: angular speed ω = (2π/60) × RPM rad s⁻¹, the force is ω²r against gravity g, and folding every unit conversion into one constant leaves 1.118 × 10⁻⁵ with r in cm. RCF scales linearly with the radius but with the SQUARE of the speed — the single most examinable fact in this lesson.',
    },
    {
      kind: 'derivation',
      title: 'The rotor arithmetic: 8 cm at 15,000 RPM is 20,124 g — and double the speed quadruples the force',
      statement: 'A protocol orders a spin at “20,000 g for 20 min”. Your rotor holds tubes at an effective radius of 8 cm. (a) What force does 15,000 RPM actually deliver at that radius? (b) What force at 30,000 RPM? (c) What general law does the comparison state?',
      steps: [
        {
          label: 'Write the definition (Equation 1)',
          formula: '\\text{RCF} = 1.118 \\times 10^{-5} \\times r\\,(\\text{cm}) \\times \\text{RPM}^{2}',
          explanation: 'Everything downstream is substitution into this one line; the radius enters linearly, the speed enters squared.',
        },
        {
          label: 'Fold in the radius r = 8 cm',
          formula: '1.118 \\times 10^{-5} \\times 8 = 8.944 \\times 10^{-5}',
          explanation: 'The radius multiplies the constant once: with this rotor, every RPM² unit of speed carries 8.944 × 10⁻⁵ g.',
        },
        {
          label: 'Square the speed (15,000)',
          formula: '(15000)^{2} = 2.25 \\times 10^{8}',
          explanation: 'The squaring is where the leverage lives: fifteen thousand revolutions per minute, squared, is 225 million.',
        },
        {
          label: 'Multiply to get the rung-2 force',
          formula: '8.944 \\times 10^{-5} \\times 2.25 \\times 10^{8} = 20{,}124 \\; \\text{g}',
          explanation: 'So 15,000 RPM on an 8 cm rotor delivers 20,124 g — about 2.0 × 10⁴ g, which is why the 20,000 g rung is quoted: at this radius, 15,000 RPM IS rung 2.',
        },
        {
          label: 'Double the speed (30,000)',
          formula: '8.944 \\times 10^{-5} \\times (30000)^{2} = 8.944 \\times 10^{-5} \\times 9 \\times 10^{8} = 80{,}496 \\; \\text{g}',
          explanation: 'Same rotor, same constant, but the speed squared has quadrupled from 2.25 × 10⁸ to 9 × 10⁸.',
        },
        {
          label: 'Take the ratio',
          formula: '\\frac{80{,}496}{20{,}124} = 4',
          explanation: 'Doubling the speed multiplied the force by four — exactly, because $\\text{RCF} \\propto \\text{RPM}^{2}$: double the RPM and the square doubles twice.',
        },
      ],
      result: 'At r = 8 cm: 15,000 RPM → 20,124 g (the rung-2 force, about 2.0 × 10⁴ g), and 30,000 RPM → 80,496 g = 4 × 20,124 g. The QUADRUPLE LAW: doubling RPM at fixed radius quadruples RCF, because RCF scales with RPM². Hence the publishing convention — protocols quote g, the radius-independent quantity, because the same RPM delivers a different g on every rotor in the building.',
    },
    cell1DFigure3(),
    {
      kind: 'callout',
      tone: 'warn',
      title: 'RPM is a number; g is physics',
      text: 'The commonest fractionation blunder, on paper and at the bench, is setting the dial to “20,000” because the protocol said 20,000 g. The dial is RPM; the protocol means g. At r = 8 cm you need 15,000 RPM for 20,124 g — but at r = 5 cm the same dial reading delivers only $1.118 \\times 10^{-5} \\times 5 \\times 15000^{2} = 12{,}578$ g: the mitochondria never come down, and the marker assays come back empty. Convert first with Equation 1, then touch the dial. And when a paper quotes RPM, convert to g before comparing it with anything — the two numbers are not scales of the same quantity.',
    },
    {
      kind: 'example',
      title: 'Illustration — reading a protocol honestly: how fast must this rotor turn?',
      steps: [
        'Sol. Rung 3 of the ladder is 80,000 g for 60 min. The task: find the RPM your 8 cm rotor must reach.',
        'Now rearrange Equation 1 for speed: $\\text{RPM}^{2} = \\text{RCF} \\, / \\, (1.118 \\times 10^{-5} \\times r)$, then take the square root.',
        'So insert the numbers: $80{,}000 \\, / \\, (1.118 \\times 10^{-5} \\times 8) = 80{,}000 \\, / \\, 8.944 \\times 10^{-5} = 8.944 \\times 10^{8}$.',
        'Hence $\\text{RPM} = \\sqrt{8.944 \\times 10^{8}} \\approx 29{,}900$ RPM — call it 30,000, which the derivation already priced at 80,496 g.',
        'Check by the quadruple law instead: 15,000 RPM gives 20,124 g, so 30,000 RPM must give $4 \\times 20{,}124 = 80{,}496$ g — the two routes agree, and the microsome rung is reachable on this bench.',
      ],
      answer: 'about 29,900–30,000 RPM (80,000 g at r = 8 cm; exactly 30,000 RPM gives 80,496 g)',
    },
    {
      kind: 'formula',
      name: 'Relative centrifugal force (Equation 1)',
      latex: '\\text{RCF (g)} = 1.118 \\times 10^{-5} \\times r\\,(\\text{cm}) \\times \\text{RPM}^{2}',
      note: 'Pinned instances: r = 8 cm, 15,000 RPM → 20,124 g; r = 8 cm, 30,000 RPM → 80,496 g = 4 × 20,124 g. To hit 20,000 g at r = 8 cm, spin at about 15,000 RPM.',
    },
    /* -------------------------------------------------------------- */
    /* SECTION 3 — the gradient crafts                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The gradient crafts: rate-zonal and isopycnic' },
    {
      kind: 'para',
      text: 'The differential ladder answers a coarse question — which class of organelle falls at this force? — but two finer questions survive it: how do I separate things that sediment at nearly the same rate (mitochondria from lysosomes, say), and how do I show what a single class of molecules looks like? Both are answered by abandoning the uniform medium for a GRADIENT: a tube pre-filled with sucrose solution whose concentration — and therefore density — increases smoothly from top to bottom. A particle entering a gradient no longer falls through a uniform soup; it falls through a ladder of ever-denser liquid, and two new behaviours become possible. In RATE-ZONAL centrifugation the gradient’s job is to keep the falling orderly: particles separate into bands by SIZE, ranked by sedimentation rate. In ISOPYCNIC centrifugation the gradient’s job is to CATCH them: each particle sinks until it reaches the depth where the medium’s density equals its own buoyant density, and there it floats, going no deeper. Same machine, same sucrose — two entirely different logics, and knowing which to reach for is a favourite examination question.',
    },
    {
      kind: 'para',
      text: 'RATE-ZONAL, or sedimentation-velocity, separation proceeds by time. The sample is layered as a thin zone on top of a shallow gradient — for organelle work, sucrose from 5% at the top to 20% at the bottom — and spun just long enough for the particles to travel partway down. Each particle class moves at its own sedimentation rate, so the single starting zone resolves into a stack of BANDS: the largest, fastest-sedimenting class deepest, the smallest, slowest class still near the top. The art is in the stopping: the run is ended BEFORE any band reaches the bottom of the tube, because a band that pellets has destroyed the separation — everything ends in one lump at the bottom. The gradient’s steeper job underneath is stability: without the density increasing downward, convection and the “wall effect” would smear the zones into each other. Rate-zonal thus trades the ladder’s simplicity for resolution, and answers questions about SIZE: ribosomal subunits, viruses, and enzyme complexes are its classic cargo, sedimentation coefficients its language.',
    },
    {
      kind: 'para',
      text: 'ISOPYCNIC, or equilibrium, separation proceeds to a standstill. The gradient is made steeper and spun LONGER — hours — until every particle has found its level: the depth at which particle density equals medium density, the particle’s BUOYANT DENSITY. Below that level the medium is denser than the particle, and the particle is pushed back up; above it, the medium is lighter and the particle sinks again; the band therefore sits exactly at its density and stays there indefinitely — you cannot “over-spin” an isopycnic run, which is its great practical mercy. Notice the inversion of the logic: in rate-zonal runs position reports SIZE; in isopycnic runs position reports DENSITY, and two particles of the same density but wildly different size will end in the same band. The most famous isopycnic separation in the history of science used caesium chloride, whose heavy Cs⁺ ions let a steep, self-forming gradient reach the extraordinary densities of DNA itself: the Meselson–Stahl experiment of 1958 — the register of that argument lives in the lesson that owns replication — read DNA’s density to 0.001 g/cm³ precision in CsCl and settled the mechanism of replication with it. For organelles, sucrose and the modern iodine compound iodixanol serve the same craft: mitochondria, lysosomes and peroxisomes, inseparable by sedimentation alone, differ enough in buoyant density to band apart.',
    },
    cell1DFigure4(),
    {
      kind: 'para',
      text: 'The rate-zonal language is sedimentation coefficients, and the units carry history: the Svedberg, S, named for Theodor Svedberg, the Swedish chemist who built the first analytical ultracentrifuge and won the 1926 Nobel Prize in Chemistry for it. One Svedberg is 10⁻¹³ seconds, and a particle’s S value is its sedimentation velocity per unit centrifugal field — bigger S, faster fall. The S register prices particle sizes throughout molecular biology, but it carries a trap that examiners set every year: S values are NOT additive. The eukaryotic ribosome is 80S, assembled from a 60S large subunit and a 40S small subunit — and 60 + 40 is 100, not 80. The prokaryotic ribosome is 70S from 50S and 30S — and 50 + 30 is 80, not 70. The arithmetic refuses to add because S is not a mass; it is a velocity ratio, built from both mass and shape (a compact particle falls faster than a sprawling one of the same mass), and the assembled ribosome is not the sum of its parts’ velocities. The full Svedberg algebra — why the numbers are what they are — belongs to the books that own the ribosome; what THIS lesson owns is the honesty of the arithmetic: never add S values, and never be surprised when they refuse.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Two gradient traps, priced once each',
      text: 'Trap 1 — stopping a rate-zonal run too late: any band that reaches the tube bottom has pelleted, and the size separation is gone; fix the time from a pilot run, not from hope. Trap 2 — reading an isopycnic band as a size read: position in an equilibrium gradient reports BUOYANT DENSITY only; a big, light particle and a small, dense one can band together. Say which question you are asking — size or density — before you choose the run, because the same tube answers both and only says one truth at a time.',
    },
    {
      kind: 'example',
      title: 'Illustration — choosing the craft: three jobs, three designs',
      steps: [
        'Sol. Job 1: separate ribosomal subunits (different sizes, similar densities). Rate-zonal: layer on a 5–20% sucrose gradient, spin a fixed time, stop before the 60S band reaches the bottom — size orders the bands.',
        'Now job 2: purify lysosomes away from contaminating mitochondria after the large-granule rung. Isopycnic: sucrose or iodixanol gradient spun to equilibrium — the two organelles band at their different buoyant densities, however similar their sedimentation rates.',
        'Then job 3: show light, hybrid and heavy DNA after replication in a heavy-nitrogen feed. Isopycnic in CsCl: the three species band at 1.710, 1.717 and 1.724 g/cm³ — the Meselson–Stahl register, read off band positions.',
        'Hence the choice rule: ask SIZE → rate-zonal, stop in time; ask DENSITY → isopycnic, spin to equilibrium. One rule, three jobs, no guesswork.',
      ],
      answer: 'size questions → rate-zonal (fixed time, stop before pelleting); density questions → isopycnic (equilibrium); the CsCl/DNA classic is isopycnic',
    },
    {
      kind: 'formula',
      name: 'The Svedberg non-additivity',
      latex: '\\text{80S ribosome} = \\text{60S} + \\text{40S} \\quad (60 + 40 \\neq 80); \\qquad \\text{70S} = \\text{50S} + \\text{30S} \\quad (50 + 30 \\neq 70)',
      note: 'S measures sedimentation rate — velocity per unit field (1 S = 10⁻¹³ s) — which depends on mass AND shape; it is not a mass unit and cannot be added. Owned in depth by the ribosome lessons; priced here as arithmetic honesty.',
    },
    /* -------------------------------------------------------------- */
    /* SECTION 4 — reading the fractions                                 */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Reading the fractions: marker enzymes and the purification arithmetic' },
    {
      kind: 'para',
      text: 'So the ladder has stacked its pellets — but which pellet is which? A pellet is a grey, wet solid; nothing about its appearance says “mitochondria”. The identification is chemical, and it rests on the concept of the MARKER ENZYME: an enzyme that performs a function only one organelle performs, so that measuring its activity in a fraction is a census of that organelle. Choose the marker by the organelle’s job: nuclei replicate DNA, so DNA polymerase (and DNA itself) marks them; mitochondria run the electron-transport chain, so cytochrome c oxidase and succinate dehydrogenase — both inner-membrane enzymes — mark them; lysosomes digest in acid, so acid phosphatase, which works best near pH 5, marks them; peroxisomes dispose of peroxide, so catalase marks them; the ER processes phospholipids and drugs, so glucose-6-phosphatase marks its microsomes (both rough and smooth), with NADPH–cytochrome P450 reductase enriched in the smooth fraction; the plasma membrane pumps ions, so Na⁺/K⁺-ATPase and the ecto-enzyme 5′-nucleotidase mark it; and the cytosol, the fluid of glycolysis, is marked by lactate dehydrogenase. Seven fractions, seven assays — the table below is pinned, and it is one of the most-quoted tables in examination biology.',
    },
    {
      kind: 'table',
      caption: 'The marker-enzyme table — the pinned census of seven fractions. “Marker” means the activity is found (essentially) only in that fraction.',
      head: ['Fraction', 'Marker enzyme(s)', 'Why it marks'],
      rows: [
        ['nuclei', 'DNA polymerase (and DNA itself)', 'only the nucleus replicates DNA'],
        ['mitochondria', 'cytochrome c oxidase + succinate dehydrogenase', 'inner-membrane enzymes of the respiratory chain'],
        ['lysosomes', 'acid phosphatase (optimum near pH 5)', 'the acid hydrolase of intracellular digestion'],
        ['peroxisomes', 'catalase', 'disposes of H₂O₂, unique to peroxisomes'],
        ['ER microsomes', 'glucose-6-phosphatase (rough + smooth); NADPH–cytochrome P450 reductase enriched in smooth', 'ER-specific processing enzymes'],
        ['plasma membrane', 'Na⁺/K⁺-ATPase + 5′-nucleotidase', 'the ion pump and ecto-enzyme of the surface'],
        ['cytosol', 'lactate dehydrogenase', 'the soluble glycolytic enzyme of the final supernatant'],
      ],
    },
    cell1DFigure5(),
    {
      kind: 'para',
      text: 'Identifying a fraction is half the job; MEASURING how much better a purified fraction is than the crude homogenate is the other half, and it has two pinned numbers with two distinct meanings. The workhorse quantity is SPECIFIC ACTIVITY: enzyme units per milligram of protein in the preparation. “Units” are defined by the assay — one unit catalyzes a stated amount of reaction per unit time — and the protein mass normalizes away how much material you happened to load, so specific activity measures purity per milligram: how concentrated the wanted enzyme has become among all proteins present. The FOLD of purification is the ratio of specific activities, purified over crude; the YIELD is the fraction of the enzyme’s TOTAL units that survives in the purified fraction. The two ratios answer different questions and move in opposite directions — and the worked instance below prices both.',
    },
    {
      kind: 'para',
      text: 'The worked instance, pinned: suppose a lysosome preparation starts from a crude homogenate whose acid phosphatase measures 12 U/mg of protein, with 1,000 U of total activity loaded. After the large-granule rung, the resuspension and re-spin, and an isopycnic refinement, the purified fraction assays 96 U/mg, carrying 400 U in total. The FOLD is 96/12 = 8: the preparation is 8-fold purified — every milligram of protein now carries eight times the acid phosphatase it carried in the homogenate. The YIELD is 400/1,000 = 0.40 = 40%: two-fifths of the enzyme survived the journey. And the trade-off is general law, not bad luck: every purification step DISCARDS material, and with it some of the wanted enzyme, so purity rises as yield falls. A prep that claims both infinite fold and 100% yield is not a prep; it is an error. Examiners price this trade-off on every syllabus that touches biochemistry, and the honest answer always names both ratios and says why they move in opposite directions.',
    },
    {
      kind: 'table',
      caption: 'The purification ledger for the worked instance: fold = 96/12 = 8×, yield = 400/1,000 = 40%.',
      head: ['Preparation', 'Total activity (U)', 'Specific activity (U/mg)', 'Fold and yield'],
      rows: [
        ['crude homogenate', '1,000', '12', 'by definition: fold = 1, yield = 100%'],
        ['purified lysosome fraction', '400', '96', 'fold = 96/12 = 8×; yield = 400/1,000 = 40%'],
      ],
    },
    {
      kind: 'example',
      title: 'Illustration — the purification ledger, computed twice',
      steps: [
        'Sol. Specific activity first: the crude homogenate assays 12 U/mg; the purified fraction 96 U/mg.',
        'Now the fold: $96 \\, / \\, 12 = 8$ — an 8-fold purification, quoted always as a bare multiple (“8×”).',
        'So the yield: total units fell from 1,000 U to 400 U, and $400 \\, / \\, 1{,}000 = 0.40 = 40\\%$.',
        'Then the sanity check: fold > 1 and yield < 100% must coexist — had the “purified” fraction held 1,000 U at 96 U/mg, the protein mass would have had to GROW, which is not purification.',
        'Hence the ledger reads: 12 → 96 U/mg, fold 8×; 1,000 → 400 U, yield 40% — purer, but less of it, and both numbers are the result.',
      ],
      answer: 'fold = 96/12 = 8× purification; yield = 400/1,000 = 40%; the trade-off is the point',
    },
    {
      kind: 'formula',
      name: 'Specific activity',
      latex: '\\text{specific activity} = \\dfrac{\\text{enzyme units}}{\\text{mg of protein}}',
      note: 'Purity per milligram. Crude acid phosphatase: 12 U/mg; purified fraction: 96 U/mg.',
    },
    {
      kind: 'formula',
      name: 'Fold of purification',
      latex: '\\text{fold} = \\dfrac{(\\text{U/mg})_{\\text{purified}}}{(\\text{U/mg})_{\\text{crude}}}',
      note: 'Pinned instance: 96/12 = 8× — the purified preparation is eight times richer in acid phosphatase per milligram of protein.',
    },
    {
      kind: 'formula',
      name: 'Yield',
      latex: '\\text{yield} = \\dfrac{\\text{total units}_{\\text{purified}}}{\\text{total units}_{\\text{crude}}} \\times 100\\%',
      note: 'Pinned instance: 400/1,000 × 100% = 40% — two-fifths of the enzyme survived the purification. Fold up, yield down: the trade-off every protocol negotiates.',
    },
    /* -------------------------------------------------------------- */
    /* SECTION 5 — the serendipity story                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The serendipity story: the centrifuge discovered two organelles' },
    {
      kind: 'para',
      text: 'Every technique in this lesson was invented by people who were mostly looking for something else, and the history deserves its own telling — both for the examinations that quote it and for the honest lesson in how science actually moves. ALBERT CLAUDE, working at the Rockefeller Institute through the 1930s and 1940s, was the pioneer: he applied the centrifuge to broken cells systematically when most of his colleagues considered the approach crude — grinding the cell, he said, was how you studied it as a chemical machine rather than a picture. In the 1940s Claude coined the term MICROSOMES for a fraction of small granules his spins brought down at high force, and for years microsomes were charted as if they were a real organelle. The truth, established over the following decade, is a standing warning for every fractionation student: the microsomes were an ARTIFACT — shreds of endoplasmic reticulum, torn off during homogenization, that had sealed themselves into small vesicles. The fraction was “real” as a pellet and unreal as an organelle. Claude’s microsomes thus teach the deepest rule of this lesson in one word: the centrifuge sorts particles, and only the marker assays tell you what the particles ARE.',
    },
    {
      kind: 'para',
      text: 'The second act is purer serendipity. CHRISTIAN DE DUVE, at the University of Louvain from 1949, was studying how the sugar glucose-6-phosphate is handled by the liver, using acid phosphatase as a control enzyme — expecting, by every known rule of enzyme behavior, to find its activity distributed smoothly through his fractions. Instead his numbers misbehaved. In gently prepared homogenates the enzyme showed only a fraction of its expected activity; after harsher handling — freezing, thawing, grinding harder — the activity JUMPED. The enzyme, de Duve realized after months of chasing the anomaly, was not free: it was LOCKED inside a membrane-bound package that the gentle preparation left intact, so the substrate never reached it. That property — full activity appearing only after the membrane is broken — is LATENCY, and it was the signature of a previously unknown organelle: a sac of acid hydrolases, the cell’s digestive system. De Duve named it the LYSOSOME in 1955. The same logic, pushed further, found a second body: particles carrying catalase and H₂O₂-producing oxidases, named PEROXISOMES in 1965. Neither organelle had been discovered with a microscope. Both were DISCOVERED BY THE CENTRIFUGE — read out through marker assays and a misbehaving enzyme.',
    },
    {
      kind: 'para',
      text: 'The story closes in Stockholm. The 1974 Nobel Prize in Physiology or Medicine was awarded jointly to Albert Claude, Christian de Duve and George E. Palade “for their discoveries concerning the structural and functional organization of the cell” — Claude for founding cell fractionation and the microsome register, de Duve for the lysosome and peroxisome, Palade (whose contribution belonged to the electron-microscope side of the same quest, and to the microsomes’ identification as ER) for the architecture of the cytoplasm. The prize named one field from two instruments: the microscope of lesson 1.3 and the centrifuge of this one, working as a pair.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Dates to keep — the fractionation register',
      text: '1930s–1940s: Albert Claude pioneers cell fractionation at the Rockefeller Institute and coins “microsomes” (1940s) — later revealed as ER fragments: an artifact that taught the field what pellets really are. 1949: de Duve at Louvain begins the acid-phosphatase work. 1952–1955: the latency anomaly resolves; the LYSOSOME is named in 1955. 1965: de Duve defines the PEROXISOME. 1974: the Nobel Prize in Physiology or Medicine to Claude, de Duve and Palade, “for their discoveries concerning the structural and functional organization of the cell”. 1958, between lysosome and peroxisome: Meselson and Stahl read DNA’s buoyant density in CsCl — isopycnic centrifugation settling replication’s mechanism.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The moral, stated honestly',
      text: 'The centrifuge did not merely SEPARATE organelles that microscopy had already named — it DISCOVERED two of them (the lysosome, the peroxisome) and created one that never existed (the microsomes, an artifact that turned out to be shredded ER). Instrument, assay and skepticism made the discovery together: the machine provided the fractions, the marker enzymes named them, and latency — a biochemical anomaly — pointed at a body no one had seen. That is the method of this lesson in miniature: break gently, sort honestly, and believe the assay over the expectation.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examinations price this lesson',
      text: 'NEET (Unit III, Cell: Structure and Function) prices the differential-centrifugation ORDER — nuclei, then mitochondria/lysosomes, then microsomes, cytosol last — and the marker-enzyme table verbatim. AP Biology (Unit 2, Cell Structure and Function) includes cell fractionation and asks why fractionation needs marker assays. MCAT (BB/C/P) prices the RCF logic — g versus RPM, the RPM² quadruple law — and enrichment arithmetic (fold versus yield). IBO and university papers set rate-zonal versus isopycnic as a standing discriminator, with the Svedberg non-additivity (60 + 40 ≠ 80) as the classic rider. CSIR-NET and GATE-XL Life Sciences price the full marker-enzyme table and latency as the lysosome’s signature. Exam-style preparation throughout: master the pinned numbers and the two logics — size versus density, fold versus yield — and every variant of the question reduces to them.',
    },
    /* -------------------------------------------------------------- */
    /* the lesson in one frame                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The lesson in one frame' },
    {
      kind: 'para',
      text: 'One paragraph to carry out the door. A cell is broken GENTLY — Potter–Elvehjem or Dounce, never the blender unless the tissue demands it — into 0.25 M sucrose at pH 7.4 and 0–4 °C, so every organelle survives as a working package: the HOMOGENATE. The DIFFERENTIAL LADDER sorts it: 1,000 g for 10 min → nuclei + debris (P1); 20,000 g for 20 min → mitochondria + lysosomes + peroxisomes, the large-granule fraction (P2); 80,000 g for 60 min → microsomes (P3); the last supernatant is the cytosol — and the force is quoted in g, because RCF = 1.118 × 10⁻⁵ × r × RPM² (8 cm at 15,000 RPM = 20,124 g; at 30,000 RPM = 80,496 g = 4 × 20,124, the RPM² quadruple law). Two gradient crafts refine what the ladder blurs: RATE-ZONAL bands by SIZE at a fixed time on 5–20% sucrose — stop before a band pellets — and ISOPYCNIC bands by BUOYANT DENSITY at equilibrium, the method that read DNA in CsCl (Meselson–Stahl) and separates organelles in sucrose/iodixanol; the Svedberg S prices sedimentation rates but refuses addition (80S = 60S + 40S; 70S = 50S + 30S). Every fraction is named by MARKER ENZYMES — DNA polymerase, cytochrome c oxidase, acid phosphatase at pH 5, catalase, glucose-6-phosphatase, Na⁺/K⁺-ATPase, lactate dehydrogenase — and priced by SPECIFIC ACTIVITY: 12 → 96 U/mg is a fold of 8, with yield 400/1,000 = 40%, purer but less of it. And the history keeps the lesson honest: Claude’s microsomes were an artifact, de Duve’s latency found the lysosome (1955) and the peroxisome (1965), and the 1974 Nobel Prize honored the whole craft — the centrifuge did not just separate the cell’s layers, it DISCOVERED two of them.',
    },
    /* -------------------------------------------------------------- */
    /* quiz                                                             */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The centrifuge’s layers',
      items: [
        {
          q: 'The homogenate medium is 0.25 M sucrose, buffered near pH 7.4, at 0–4 °C. The sucrose is there because:',
          options: [
            'it is isotonic to the organelles, so osmosis neither swells nor bursts them — and sucrose crosses membranes poorly, so the osmotic hold is stable',
            'it feeds the organelles with energy so they stay alive during the spin',
            'it stains the organelles different colours so they can be told apart in the tube',
            'it activates the organelles’ enzymes, raising the marker signals',
          ],
          answer: 0,
          explain: 'Organelles are osmotic systems bounded by membranes: in hypotonic medium they swell and burst, in strong salt they shrink and leak. 0.25 M sucrose is isotonic — matched in osmotic pressure to the organelle interior — and sucrose is chosen because organelles transport it poorly, so the osmotic wall stands for hours: option A. Option B reverses the point — the medium protects, it does not feed. Option C is fantasy: no colours exist in a sucrose tube; identification is by marker ASSAY. Option D is backwards on two counts: cold (0–4 °C) is used to SLOW enzymes, and the assays measure whatever activity survives.',
        },
        {
          q: 'In the differential ladder, which rung brings down the nuclei (with whole-cell debris)?',
          options: [
            'the third rung, 80,000 g for 60 min',
            'the first rung, 1,000 g for 10 min — the largest, heaviest particles fall first',
            'the second rung, 20,000 g for 20 min',
            'none — nuclei are the final supernatant, the cytosol',
          ],
          answer: 1,
          explain: 'Sedimentation favours the big and dense: at the gentlest spin, 1,000 g for 10 min, the NUCLEI — the largest organelles — come down with the whole-cell debris: option B. Option C names the large-granule rung (mitochondria + lysosomes + peroxisomes), which acts on the supernatant AFTER the nuclei are already gone. Option A names the microsome rung. Option D inverts the whole logic — the cytosol is the SOLUBLE fraction that never pellets, and it is the last thing left above the microsomes.',
        },
        {
          q: 'A protocol orders 80,000 g; your rotor holds tubes at r = 8 cm, where 15,000 RPM delivers 20,124 g. If you turn the dial to 30,000 RPM, the force becomes:',
          options: [
            '40,248 g — the force doubles with the dial',
            '20,124 g — the dial and the force are the same thing',
            '160,992 g — the force grows eightfold',
            '80,496 g — exactly 4 × 20,124 g, because RCF scales with RPM²',
          ],
          answer: 3,
          explain: 'RCF = 1.118 × 10⁻⁵ × r × RPM²: the speed enters SQUARED, so doubling the RPM multiplies the force by 2² = 4 — and 4 × 20,124 = 80,496 g: option D, the quadruple law. Option A forgets the square. Option B is the deep error: the dial reads RPM, the physics is g, and they are not the same scale. Option C squares the wrong way (that would be RPM⁴, as it were — force rising as 8× needs the speed multiplied by √8, not 2).',
        },
        {
          q: 'The eukaryotic ribosome sediments at 80S. Its subunits sediment at:',
          options: [
            '80S = 75S + 5S — the assembly adds a small cap',
            '80S = 80S + 0S — the assembly contributes nothing',
            '80S = 60S + 40S — and note that 60 + 40 = 100 ≠ 80: S is not additive',
            '80S = 50S + 30S — the prokaryotic values, since all ribosomes match',
          ],
          answer: 2,
          explain: 'The eukaryotic ribosome is built of a 60S large and a 40S small subunit: option C. The flag in the option is the lesson: S measures sedimentation RATE — velocity per unit centrifugal field, a function of mass AND shape — so it is not a mass and cannot be added; 60 + 40 = 100 ≠ 80 is the honest arithmetic. Option D quotes the PROKARYOTIC subunits (50S + 30S → 70S), a different ribosome. Options A and B invent assemblies with no experimental standing — and both would still be adding S values, which is precisely what the S scale forbids.',
        },
        {
          q: 'A fraction from the large-granule rung must be named. Which marker assigns it to LYSOSOMES?',
          options: [
            'catalase',
            'cytochrome c oxidase',
            'glucose-6-phosphatase',
            'lactate dehydrogenase',
            'acid phosphatase — active at its acid optimum, near pH 5, and latent until its membrane breaks',
          ],
          answer: 4,
          explain: 'Acid phosphatase is the lysosome’s marker: it digests in acid (optimum near pH 5) and it is LATENT — shielded by the lysosomal membrane until the membrane breaks: option E, the very clue by which de Duve named the organelle in 1955. Option A marks peroxisomes (they dispose of H₂O₂). Option B marks mitochondria (inner-membrane respiratory chain). Option C marks the ER microsomes, rough and smooth. Option D marks the cytosol, the soluble fraction. One function, one owner: that is what makes a marker.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* exercises                                                        */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exercises' },
    {
      kind: 'exercises',
      title: 'The centrifuge’s layers — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The homogenate has just been poured into three tubes. State, in order, the three spins of the differential ladder — the force and the time of each — and name what each spin pellets and what remains above it. Finally, name the fraction left after the third spin and say what it contains.',
              solution: [
                'Sol. Read the ladder from the bottom up: gentlest spin first, and each spin acts only on the supernatant left by the rung above.',
                'Rung 1 — 1,000 g for 10 min: pellets the NUCLEI with whole-cell debris (P1); above it, S1 carries mitochondria, lysosomes, peroxisomes, microsomes and the cytosol.',
                'Now rung 2 — 20,000 g for 20 min on S1: pellets the MITOCHONDRIA together with the LYSOSOMES and PEROXISOMES, the large-granule fraction (P2); above it, S2 carries microsomes and cytosol.',
                'So rung 3 — 80,000 g for 60 min on S2: pellets the MICROSOMES, ER fragments and small vesicles (P3); what remains above is the final supernatant.',
                'Hence the last fraction is S3, the CYTOSOL — the soluble interior of the cell: dissolved enzymes such as lactate dehydrogenase, metabolites and ions, and no membrane-bound organelles at all.',
              ],
              answer: '1,000 g/10 min → nuclei + debris; 20,000 g/20 min → mitochondria + lysosomes + peroxisomes (large granules); 80,000 g/60 min → microsomes; final supernatant = cytosol',
            },
            {
              q: 'First rotor arithmetic. Your centrifuge holds tubes at an effective radius of 8 cm, and you set the dial to 10,000 RPM. Using RCF = 1.118 × 10⁻⁵ × r(cm) × RPM², compute the force in g, and state whether this spin is suitable for pelleting nuclei at rung 1 (1,000 g for 10 min).',
              solution: [
                'Sol. Substitute into Equation 1: $\\text{RCF} = 1.118 \\times 10^{-5} \\times 8 \\times (10000)^{2}$.',
                'Now fold the pieces: $1.118 \\times 10^{-5} \\times 8 = 8.944 \\times 10^{-5}$, and $(10000)^{2} = 10^{8}$.',
                'So $\\text{RCF} = 8.944 \\times 10^{-5} \\times 10^{8} = 8{,}944$ g.',
                'Then compare with rung 1: 10 min at 8,944 g is nearly nine times the 1,000 g the rung asks for — the nuclei would pellet well, but so would a good deal else: the rung is overshot, not matched.',
                'Hence 10,000 RPM at 8 cm delivers 8,944 g — too hard for a clean rung-1 nuclear pellet; for 1,000 g at this radius you would spin at about 3,300 RPM.',
              ],
              answer: 'RCF = 8,944 g at 10,000 RPM (r = 8 cm) — far above the 1,000 g rung; suitable for pelleting nuclei only if contamination is acceptable',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'You must prepare 500 mL of the standard homogenate medium: 0.25 M sucrose, buffered near pH 7.4, to be chilled to 0–4 °C. Sucrose has a molar mass of 342.3 g/mol. (a) How many moles of sucrose are needed? (b) What mass do you weigh out? (c) State, in one line each, the job of the isotonicity, the buffer and the cold.',
              solution: [
                'Sol. Molarity is moles per litre, so the moles needed are $0.25 \\, \\text{mol/L} \\times 0.500 \\, \\text{L}$.',
                'Now compute: $n = 0.25 \\times 0.5 = 0.125$ mol of sucrose.',
                'So the mass is $m = n \\times M = 0.125 \\times 342.3 = 42.79$ g — weigh 42.79 g of sucrose (about 42.8 g) and make up to 500 mL.',
                'Then the three jobs in one line each: ISOTONICITY (0.25 M sucrose) matches osmotic pressure so organelles neither swell nor burst; the BUFFER (near pH 7.4) keeps enzymes and membrane proteins folded and functional; the COLD (0–4 °C) slows the liberated hydrolases and proteases before they digest the sample.',
                'Hence 0.125 mol = 42.79 g of sucrose, dissolved, buffered near pH 7.4 and chilled to 0–4 °C — the pinned medium of every honest homogenate.',
              ],
              answer: '(a) 0.125 mol; (b) 42.79 g ≈ 42.8 g sucrose; (c) isotonicity prevents osmotic bursting, the buffer holds pH near 7.4, the cold (0–4 °C) slows the released enzymes',
            },
            {
              q: 'The quadruple law. On an 8 cm rotor, 15,000 RPM delivers 20,124 g. (a) Predict the force at 30,000 RPM without recomputing from scratch, and justify the prediction. (b) Verify by direct substitution into Equation 1. (c) State the general law and why published protocols therefore quote g rather than RPM.',
              solution: [
                'Sol. (a) The prediction from the RPM² law: doubling the speed squares the force ratio as $2^{2}$, so the force quadruples: $4 \\times 20{,}124 = 80{,}496$ g.',
                'Now (b) the direct check: $1.118 \\times 10^{-5} \\times 8 \\times (30000)^{2} = 8.944 \\times 10^{-5} \\times 9 \\times 10^{8} = 80{,}496$ g — the prediction is exact.',
                'So (c) the law: $\\text{RCF} \\propto \\text{RPM}^{2}$ at fixed radius — double the RPM, quadruple the g.',
                'Hence protocols quote g because the g delivered by a given RPM depends on the rotor radius $r$: the same dial reading is a different force on every machine in the building, while a quoted g means the same physics everywhere.',
              ],
              answer: '(a) 80,496 g by the quadruple law; (b) 1.118 × 10⁻⁵ × 8 × (30,000)² = 80,496 g = 4 × 20,124 g; (c) RCF ∝ RPM², so forces are quoted in g — radius-independent',
              figures: [
                {
                  caption: 'The quadruple law as bars, at the same rotor radius r = 8 cm: 15,000 RPM delivers 20,124 g, and 30,000 RPM delivers 80,496 g — a four-times-taller bar for a twice-as-fast dial, because RCF = 1.118 × 10⁻⁵ × r × RPM² carries the speed squared.',
                  svg: cell1DSol1({ aria: 'Two bars comparing centrifugal force at the same 8 cm rotor radius: 15,000 RPM gives 20,124 g and 30,000 RPM gives 80,496 g, the taller bar exactly four times the shorter, labelled times 4.' }),
                },
              ],
            },
            {
              q: 'An ultracentrifuge run is prescribed as 80,000 g for 60 min, but the rotor at hand carries tubes at an effective radius of 10 cm. (a) Compute the RPM² the rotor needs. (b) Compute the RPM to set. (c) Sanity-check the answer against the quadruple law.',
              solution: [
                'Sol. Rearrange Equation 1 for speed: $\\text{RPM}^{2} = \\text{RCF} \\, / \\, (1.118 \\times 10^{-5} \\times r)$.',
                'Now insert r = 10 cm: $1.118 \\times 10^{-5} \\times 10 = 1.118 \\times 10^{-4}$, so $\\text{RPM}^{2} = 80{,}000 \\, / \\, 1.118 \\times 10^{-4} = 7.156 \\times 10^{8}$.',
                'So $\\text{RPM} = \\sqrt{7.156 \\times 10^{8}} \\approx 26{,}750$ RPM.',
                'Then the sanity check: at 8 cm the same force needed about 30,000 RPM; a LONGER arm delivers more force per revolution, so a SMALLER dial number — 26,750 rather than 30,000 — is exactly the right direction.',
                'Hence set about 26,750 RPM (r = 10 cm) to deliver 80,000 g for the microsome rung: the radius buys force, the dial obeys the square root.',
              ],
              answer: '(a) RPM² = 7.156 × 10⁸; (b) about 26,750 RPM; (c) consistent — a longer radius needs fewer RPM for the same g',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Marker audit. For each of the following fractions, name the pinned marker enzyme(s) and the one-line reason it marks: (a) nuclei; (b) mitochondria; (c) lysosomes (state its pH optimum); (d) peroxisomes; (e) ER microsomes (name the smooth-ER-enriched enzyme too); (f) plasma membrane; (g) cytosol.',
              solution: [
                'Sol. A marker is a FUNCTION performed only by that fraction — name the enzyme and the job.',
                '(a) Nuclei — DNA polymerase (and DNA itself): only the nucleus replicates DNA.',
                'Now (b) mitochondria — cytochrome c oxidase + succinate dehydrogenase: inner-membrane enzymes of the respiratory chain.',
                'So (c) lysosomes — acid phosphatase, optimum near pH 5: the acid hydrolase of intracellular digestion; (d) peroxisomes — catalase: disposes of H₂O₂.',
                'Then (e) ER microsomes — glucose-6-phosphatase (both rough and smooth), with NADPH–cytochrome P450 reductase enriched in smooth; (f) plasma membrane — Na⁺/K⁺-ATPase + 5′-nucleotidase: the ion pump and the ecto-enzyme; (g) cytosol — lactate dehydrogenase: the soluble glycolytic workhorse.',
                'Hence seven fractions, seven functional reads — and a fraction is NEVER named by its look, only by its assay.',
              ],
              answer: 'nuclei: DNA polymerase; mitochondria: cytochrome c oxidase + succinate dehydrogenase; lysosomes: acid phosphatase (optimum near pH 5); peroxisomes: catalase; ER: glucose-6-phosphatase (P450 reductase in smooth); plasma membrane: Na⁺/K⁺-ATPase + 5′-nucleotidase; cytosol: lactate dehydrogenase',
            },
            {
              q: 'A lysosome purification produces these numbers: crude homogenate — 15 U/mg specific activity, 1,800 U total activity; purified fraction — 180 U/mg specific activity, 540 U total. Compute the fold of purification and the yield, and state the trade-off the two numbers express.',
              solution: [
                'Sol. The fold prices purity per milligram; the yield prices survival. Compute each from its own ratio.',
                'Now the fold: $180 \\, / \\, 15 = 12$ — a 12-fold purification: every milligram of protein carries twelve times the acid phosphatase it did in the homogenate.',
                'So the yield: $540 \\, / \\, 1{,}800 = 0.30 = 30\\%$ — not quite a third of the total enzyme survived the purification.',
                'Then the trade-off: purity ROSE 12-fold while total enzyme FELL to 30% — each step discards protein and takes some of the wanted enzyme with it, so fold up and yield down together.',
                'Hence fold = 12×, yield = 30%: the fraction is twelve times richer per milligram, holding 30% of the enzyme — purer, but less of it.',
              ],
              answer: 'fold = 180/15 = 12× purification; yield = 540/1,800 = 30%; purer but less of it — the standard trade-off',
              figures: [
                {
                  caption: 'The enrichment ledger for this exercise. Left: specific activity climbs 15 → 180 U/mg, a 12× fold. Right: total units fall 1,800 → 540 U, a 30% yield. The bars move in opposite directions because every purification step discards material along with the contaminants.',
                  svg: cell1DSol2({ aria: 'Two bar panels: on the left specific activity rises from 15 to 180 units per milligram, a twelvefold purification; on the right total enzyme units fall from 1,800 to 540, a 30 percent yield; the caption fold equals 180 over 15 and yield equals 540 over 1,800.' }),
                },
              ],
            },
            {
              q: 'Three jobs arrive at one centrifuge bench: (a) resolve the 60S and 40S ribosomal subunits of a eukaryotic extract; (b) purify peroxisomes free of the mitochondria that co-pelleted at rung 2; (c) locate the light, hybrid and heavy DNA species of an experiment in which cells were fed heavy nitrogen. For each job, choose rate-zonal or isopycnic, give the operating rule, and justify the choice by what the band position reports.',
              solution: [
                'Sol. The choice rule: ask about SIZE → rate-zonal, read depth at a FIXED time; ask about DENSITY → isopycnic, spin to EQUILIBRIUM.',
                'Now (a) subunits of different size: RATE-ZONAL on a shallow 5–20% sucrose gradient, layer the sample, spin a fixed time and stop BEFORE the 60S band reaches the bottom — depth reports sedimentation rate, a size proxy, so 60S bands deeper than 40S.',
                'So (b) peroxisomes against mitochondria, near-identical sedimentation: ISOPYCNIC in sucrose or iodixanol, spun to equilibrium — each organelle parks where the medium matches its BUOYANT DENSITY, and the densities differ enough to band apart.',
                'Then (c) the DNA species: ISOPYCNIC in a CsCl gradient — position reports density alone; the three species band at 1.710, 1.717 and 1.724 g/cm³, and the hybrid sits at the midpoint of light and heavy.',
                'Hence (a) rate-zonal (stop in time), (b) isopycnic (spin to equilibrium), (c) isopycnic in CsCl — the band tells you which question you asked.',
              ],
              answer: '(a) rate-zonal, fixed time, stop before pelleting; (b) isopycnic sucrose/iodixanol to buoyant density; (c) isopycnic CsCl — bands at 1.710/1.717/1.724 g/cm³',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'A NEET-style triad, answered from the pinned scheme. (a) Name the organelles collected in the large-granule fraction and give the rung’s force and time. (b) Name ONE marker enzyme that would confirm the mitochondrial member of that fraction. (c) Name the fraction that remains above the third rung and one marker for it.',
              solution: [
                'Sol. Recall the ladder: the large-granule fraction is the SECOND pellet, harvested from the S1 supernatant.',
                'Now (a): the large-granule fraction = MITOCHONDRIA + LYSOSOMES + PEROXISOMES, pelleted at 20,000 g for 20 min.',
                'So (b): confirm the mitochondria with CYTOCHROME C OXIDASE (or succinate dehydrogenase) — inner-membrane enzymes of the respiratory chain.',
                'Then (c): above rung 3 (80,000 g for 60 min, which takes the microsomes) remains S3, the CYTOSOL — marker: LACTATE DEHYDROGENASE, the soluble glycolytic enzyme.',
                'Hence (a) mitochondria + lysosomes + peroxisomes at 20,000 g/20 min; (b) cytochrome c oxidase; (c) cytosol, marked by lactate dehydrogenase.',
              ],
              answer: '(a) mitochondria, lysosomes, peroxisomes — 20,000 g for 20 min; (b) cytochrome c oxidase (or succinate dehydrogenase); (c) cytosol — lactate dehydrogenase',
            },
            {
              q: 'Reverse rotor arithmetic. You want exactly the force of the derivation’s second instance: 80,496 g. Your rotor’s tube pockets sit at r = 8 cm. (a) Compute the RPM² required. (b) Compute the RPM and simplify it exactly. (c) Cross-check with the quadruple law.',
              solution: [
                'Sol. Rearrange Equation 1: $\\text{RPM}^{2} = \\text{RCF} \\, / \\, (1.118 \\times 10^{-5} \\times r)$.',
                'Now with r = 8 cm the denominator is $8.944 \\times 10^{-5}$, so $\\text{RPM}^{2} = 80{,}496 \\, / \\, 8.944 \\times 10^{-5} = 9 \\times 10^{8}$.',
                'So $\\text{RPM} = \\sqrt{9 \\times 10^{8}} = 30{,}000$ RPM — exactly, a clean square root: the instance was built for it.',
                'Then the cross-check: the derivation priced 15,000 RPM at 20,124 g, and the quadruple law doubles the dial to $4 \\times 20{,}124 = 80{,}496$ g — the two routes meet.',
                'Hence 30,000 RPM at 8 cm is the setting: 80,496 g exactly, rung 3’s force priced from rung 2’s.',
              ],
              answer: '(a) RPM² = 9 × 10⁸; (b) exactly 30,000 RPM; (c) 4 × 20,124 = 80,496 g — consistent',
            },
            {
              q: 'A mitochondrial purification reports: crude homogenate — 1,200 U of cytochrome c oxidase spread over 100 mg of protein; purified mitochondrial fraction — 480 U over 10 mg. (a) Compute both specific activities. (b) Compute the fold of purification. (c) Compute the yield. (d) State why the two cannot both improve without limit.',
              solution: [
                'Sol. Specific activity is units per milligram: compute for each preparation, then take the two ratios.',
                'Now the crude: $1{,}200 \\, / \\, 100 = 12$ U/mg. The purified: $480 \\, / \\, 10 = 48$ U/mg.',
                'So the fold: $48 \\, / \\, 12 = 4$ — a 4-fold purification of cytochrome c oxidase.',
                'Then the yield: $480 \\, / \\, 1{,}200 = 0.40 = 40\\%$ — 60% of the enzyme was lost with the discarded material.',
                'Hence 12 → 48 U/mg, fold 4×, yield 40%; and (d) the ceiling is logical, not technical: fold and yield are the same enzyme counted two ways — raise the purity per milligram too far and the retained fraction of the total must fall, since every step that removes contaminant protein removes some enzyme with it.',
              ],
              answer: '(a) 12 U/mg crude, 48 U/mg purified; (b) fold = 48/12 = 4×; (c) yield = 480/1,200 = 40%; (d) one enzyme, two ratios — purity gains are paid in lost units',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Protocol design, university level. After rung 2 of the differential ladder you hold a large-granule fraction in which lysosomes are heavily contaminated with mitochondria. Design the purification to a lysosome fraction clean enough for enzyme studies: state (a) why the ladder alone cannot finish the job, (b) the gradient craft you would use and its medium, (c) TWO independent assays that verify the product (one identity assay with its pH, one contamination assay), and (d) why the preparation is kept at 0–4 °C throughout.',
              solution: [
                'Sol. (a) The ladder sorts by sedimentation rate alone, and lysosomes and mitochondria fall in the same rate window: resuspension and re-spinning cleans the pellet some, but the rate overlap sets a purity ceiling.',
                'Now (b): switch the sorting axis — ISOPYCNIC centrifugation on a sucrose or iodixanol gradient, spun to equilibrium, where each organelle bands at its own BUOYANT DENSITY: position now reports density, and the lysosome’s density differs from the mitochondrion’s.',
                'So (c) the identity assay: ACID PHOSPHATASE, the lysosome’s marker, optimum near pH 5 — and assay it twice, gently (latent, low) and after membrane-breaking treatment (full activity): the JUMP is latency, the lysosome’s signature. The contamination assay: CYTOCHROME C OXIDASE, the mitochondrial marker, which the clean fraction should lack.',
                'Then (d): at 0–4 °C the liberated hydrolases and proteases — the lysosome’s own cargo among them — act slowly; a cold, isotonic, buffered prep keeps every organelle a working package until the assays are read.',
                'Hence: rate overlap → isopycnic refinement in sucrose/iodixanol → verified by acid phosphatase at pH 5 (with its latency jump) against absent cytochrome c oxidase — all in the cold.',
              ],
              answer: '(a) sedimentation rates overlap; (b) isopycnic sucrose/iodixanol to buoyant density; (c) acid phosphatase near pH 5 (with latency) as identity, cytochrome c oxidase as the absent contamination marker; (d) cold slows the released hydrolases',
            },
            {
              q: 'The Svedberg audit. A student writes: “The eukaryotic ribosome is 80S, so its two subunits must sediment at 40S each, since the subunits add to the whole.” (a) Give the true subunit values for the eukaryotic and the prokaryotic ribosome and show the two failed additions. (b) Explain what quantity S actually measures and why it cannot be added. (c) State which gradient craft uses S as its working language.',
              solution: [
                'Sol. (a) The true values: EUKARYOTIC 80S = 60S + 40S, and $60 + 40 = 100 \\neq 80$; PROKARYOTIC 70S = 50S + 30S, and $50 + 30 = 80 \\neq 70$. The student’s 40S + 40S is wrong twice over.',
                'Now (b): S is the sedimentation COEFFICIENT — velocity per unit centrifugal field, $1 \\, \\text{S} = 10^{-13}$ s — and velocity depends on the particle’s mass AND its shape through the frictional drag: a compact particle falls faster than a sprawling one of equal mass.',
                'So when the 60S and 40S subunits assemble, the mass adds but the shape changes too — the assembled particle’s velocity is not the sum of the two velocities, and the S scale, being nonlinear, refuses the addition.',
                'Then (c): S is the language of RATE-ZONAL separation — bands ordered by sedimentation rate at a fixed time — which is exactly how ribosomal subunits are resolved.',
                'Hence 60S + 40S → 80S (not 100S) and 50S + 30S → 70S (not 80S): never add S values; read them as rates, not masses.',
              ],
              answer: '(a) eukaryote 60S + 40S → 80S; prokaryote 50S + 30S → 70S; both additions fail (100 ≠ 80; 80 ≠ 70); (b) S measures velocity per unit field — mass and shape, nonlinear; (c) rate-zonal',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Quantifying latency. A liver homogenate is split into two equal portions. Portion A is prepared GENTLY (Potter–Elvehjem, 0–4 °C); portion B is subjected to harsh treatment (freeze–thaw cycles, then detergent). Acid phosphatase is assayed identically in both: A measures 4 U/mg, B measures 16 U/mg. (a) Compute the latency ratio. (b) What share of the total enzyme activity was visible under gentle handling? (c) What share was membrane-locked? (d) Explain why this measurement, made by de Duve’s group from 1949, pointed to a membrane-bound organelle rather than to an assay error.',
              solution: [
                'Sol. Latency compares the SAME enzyme under two treatments of the SAME material: the ratio and the shares are simple divisions.',
                'Now (a): the latency ratio is $16 \\, / \\, 4 = 4$ — harsh handling reveals four times the activity.',
                'So (b): the gentle share is $4 \\, / \\, 16 = 25\\%$ — a quarter of the activity was visible without breaking membranes.',
                'Then (c): the locked share is $1 - 0.25 = 75\\%$ — three-quarters of the enzyme was shielded from its substrate behind intact membranes.',
                'Hence (d): a smooth, reproducible 4× jump — tied to treatment that breaks membranes, not to assay noise — is the signature of COMPARTMENTATION: the enzyme sat inside a sac that gentle preparation left intact. That reading, chased at Louvain from 1949, led de Duve to name the LYSOSOME in 1955; the same logic later yielded the peroxisome (1965).',
              ],
              answer: '(a) latency ratio 16/4 = 4×; (b) 25% visible gently; (c) 75% membrane-locked; (d) a reproducible membrane-breaking-dependent jump = compartmentation — the lysosome’s discovery',
              figures: [
                {
                  caption: 'The latency assay at a glance: the same liver homogenate, two treatments. Gentle handling (Potter–Elvehjem, 0–4 °C) shows 4 U/mg of acid phosphatase; harsh treatment (freeze–thaw, detergent) reveals 16 U/mg — a 4× jump, of which only 25% was visible gently and 75% was locked behind intact membranes.',
                  svg: cell1DSol3({ aria: 'A latency assay timeline: gentle homogenization reveals 4 units per milligram of acid phosphatase while harsh freeze-thaw and detergent treatment reveals 16 units per milligram, a fourfold jump labelled as the 1949 to 1955 clue to the lysosome.' }),
                },
              ],
            },
            {
              q: 'The Meselson–Stahl density register, research level. In the 1958 CsCl equilibrium experiment, DNA from cells grown in ¹⁴N medium bands at about 1.710 g/cm³, DNA from cells grown in ¹⁵N bands at about 1.724 g/cm³, and after one round of replication in ¹⁴N medium the DNA bands between them, at about 1.717 g/cm³. (a) Verify that the hybrid density is the exact midpoint of light and heavy. (b) Explain why the bands sit at those depths and why the run cannot be “over-spun”. (c) State what the single hybrid band at 1.717 excluded, and which centrifuge craft the experiment belongs to.',
              solution: [
                'Sol. (a) The midpoint: $(1.710 + 1.724) \\, / \\, 2 = 3.434 \\, / \\, 2 = 1.717$ g/cm³ — the hybrid band sits exactly halfway between light and heavy.',
                'Now (b): in an ISOPYCNIC run the CsCl gradient self-forms under the centrifugal field, and each DNA species migrates until the medium’s density equals its own BUOYANT DENSITY — the band is an equilibrium position, not a halfway stage of a fall.',
                'So the run cannot be over-spun: once every species sits at its density, spinning longer moves nothing — the practical mercy of equilibrium separations.',
                'Then (c): one band at the midpoint 1.717 meant every duplex after one round carried BOTH isotopes — which excluded conservative replication (which would have given two bands, 1.710 and 1.724) and left the semi-conservative reading. The craft: isopycnic (equilibrium density-gradient) centrifugation in CsCl.',
                'Hence 1.717 = (1.710 + 1.724)/2 exactly; bands park at buoyant density and never move; the midpoint band killed conservative replication — the centrifuge settling biology’s biggest mechanism question.',
              ],
              answer: '(a) (1.710 + 1.724)/2 = 1.717 g/cm³, the exact midpoint; (b) bands sit where medium density = buoyant density, so equilibrium cannot be overshot; (c) one hybrid band excluded conservative replication — isopycnic CsCl',
              figures: [
                {
                  caption: 'The CsCl register drawn to scale: light DNA (¹⁴N/¹⁴N) bands at 1.710 g/cm³, heavy DNA (¹⁵N/¹⁵N) at 1.724, and the single hybrid band after one round of replication sits at 1.717 — exactly the midpoint, (1.710 + 1.724)/2 — the band position that excluded conservative replication.',
                  svg: cell1DSol4({ aria: 'A caesium chloride equilibrium tube with three DNA bands: light nitrogen DNA at 1.710 grams per cubic centimetre, the hybrid band at 1.717 exactly midway, and heavy nitrogen DNA at 1.724, labelled band position reports density.' }),
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
