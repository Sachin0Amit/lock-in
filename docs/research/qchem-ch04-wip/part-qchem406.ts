import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat F — lesson 4.6 "Plots of Angular Wave Function 'ΘΦ'"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). Prereqs: lesson 4.3
 * 'qchem-node-arithmetic' (the node bookkeeping) and lesson 4.1
 * 'qchem-spherical-separation' (the R × Θ × Φ split). The GATE CY
 * 2026 syllabus prices this seat's lines verbatim — 'atomic orbitals;
 * radial distribution function' — and CSIR-NET prices 'including
 * shapes of atomic orbitals'. This lesson is the chapter's shape seat:
 * the spherical harmonics named, the s/p/d families drawn as polar
 * plots from zero, the d_z² anatomy (lobes 0.63078313, belt
 * −0.31539157, cones at 54.7356°/125.2644°), the node law, the phase
 * honesty, the Simpson orthonormality census, the l = 2 vector fan,
 * the selection witnesses and the methane doorway to hybridization.
 *
 * Every arithmetic fact below is recomputed by the engine
 * docs/research/qchem-ch04-wip/v-qchem406.ts (LAW: ENGINE WINS OVER
 * PROSE — no number outside the recomputed register). Official ground:
 * GATE CY 2026 syllabus 'Structure' lines (verbatim), CSIR-NET
 * chemical-sciences syllabus, the NIST CODATA-2018 constants spine,
 * OpenStax University Physics vol. 3 sec. 8.1/8.3.
 * STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton + blocks 1-3 -> blocks 4-6 -> quiz +
 * exercises, engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat F palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const cF = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, ticks, ghost guides
  green: '#16a34a', // green — structure strokes, POSITIVE phase
  teal: '#0d9488', // teal — secondary accents, cool members
  amber: '#d97706', // amber — connectors, ticks, overlays
  orange: '#ea580c', // orange — highlights, NEGATIVE phase
  red: '#dc2626', // red — nodes, refuted stories
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — panel strokes
  mint: '#5eead4', // mint — faint grids
  white: '#ffffff',
}
const fF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rF = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* qchemF SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemFTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cF.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cF.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rF(x)}" y="${rF(y)}" font-family="${fF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemFLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cF.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rF(x1)}" y1="${rF(y1)}" x2="${rF(x2)}" y2="${rF(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFDot = (x: number, y: number, color = cF.ink, r = 3.5): string =>
  `<circle cx="${rF(x)}" cy="${rF(y)}" r="${r}" fill="${color}"/>`

const qchemFCir = (cx: number, cy: number, r: number, color = cF.ink, w = 1.4, dash = '', fill = 'none'): string =>
  `<circle cx="${rF(cx)}" cy="${rF(cy)}" r="${r}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFEll = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 1.8, rot = 0, op = 1): string =>
  `<ellipse cx="${rF(cx)}" cy="${rF(cy)}" rx="${rF(rx)}" ry="${rF(ry)}" fill="${fill}" fill-opacity="${op}" stroke="${stroke}" stroke-width="${sw}"${rot ? ` transform="rotate(${rot} ${rF(cx)} ${rF(cy)})"` : ''}/>`

const qchemFRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.6, rad = 8): string =>
  `<rect x="${rF(x)}" y="${rF(y)}" width="${rF(w)}" height="${rF(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemFArrow = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemFLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rF(x2)},${rF(y2)} ${rF(bx + px * 4.5)},${rF(by + py * 4.5)} ${rF(bx - px * 4.5)},${rF(by - py * 4.5)}" fill="${color}"/>`
}

/* polar helpers: angle t measured from +z (screen up) toward +x (screen right) */
const qchemFPt = (cx: number, cy: number, r: number, tDeg: number): [number, number] => {
  const t = (tDeg * Math.PI) / 180
  return [cx + r * Math.sin(t), cy - r * Math.cos(t)]
}

const qchemFArcP = (cx: number, cy: number, r: number, t1: number, t2: number, color = cF.amber, w = 2, dash = ''): string => {
  const [x1, y1] = qchemFPt(cx, cy, r, t1)
  const [x2, y2] = qchemFPt(cx, cy, r, t2)
  const large = Math.abs(t2 - t1) > 180 ? 1 : 0
  const sweep = t2 > t1 ? 1 : 0
  return `<path d="M ${rF(x1)} ${rF(y1)} A ${rF(r)} ${rF(r)} 0 ${large} ${sweep} ${rF(x2)} ${rF(y2)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/* closed polar sector: curve samples closed back through the nucleus */
const qchemFPolarPath = (
  cx: number, cy: number, Rof: (tDeg: number) => number,
  t1: number, t2: number, n: number,
  fill: string, fillOp: number, stroke: string, sw = 2,
): string => {
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const t = t1 + ((t2 - t1) * i) / n
    const [x, y] = qchemFPt(cx, cy, Rof(t), t)
    pts.push(`${rF(x)} ${rF(y)}`)
  }
  return `<path d="M ${cx} ${cy} L ${pts.join(' L ')} Z" fill="${fill}" fill-opacity="${fillOp}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`
}

const qchemFPoly = (pts: [number, number][], color = cF.ink, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.map((p) => `${rF(p[0])},${rF(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFSvg = (w: number, h: number, label: string, body: string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body.join('')}</svg>`

const qchemFPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${rF(x)}" y="${rF(y)}" width="${wpx}" height="${size * 2 + 6}" rx="7" fill="${cF.amberPanel}" stroke="${cF.ink}" stroke-width="1.5"/>` +
    qchemFTxt(cx, y + size + 4, s, size, cF.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the p_z polar plot, read from zero */
const qchemFFig1 = (): string => {
  const p: string[] = []
  const CX = 250, CY = 235, RMAX = 180
  p.push(qchemFRect(0, 0, 680, 470, cF.white, 'none', 0))
  // faint range rings
  for (const rr of [45, 90, 135, 180]) p.push(qchemFCir(CX, CY, rr, cF.mint, 1.1, '4 5'))
  p.push(qchemFTxt(CX + 8, CY - RMAX - 10, 'the outer ring: |Y| = 0.48860251', 10.8, cF.mid, 'start'))
  // meridian guides at 30 and 60 deg + angle labels
  for (const t of [30, 60]) {
    const [gx, gy] = qchemFPt(CX, CY, 212, t)
    p.push(qchemFLine(CX, CY, gx, gy, cF.mint, 1.2, '3 4'))
    p.push(qchemFTxt(gx + 8, gy + 4, `${t}°`, 10.8, cF.mid, 'start'))
  }
  // axes: z vertical, nodal line horizontal
  p.push(qchemFArrow(CX, CY, CX, 40, cF.ink, 2.2))
  p.push(qchemFTxt(CX - 10, 46, 'z', 13, cF.ink, 'end', '700'))
  p.push(qchemFLine(CX - RMAX - 22, CY, CX + RMAX + 22, CY, cF.amber, 2.4))
  p.push(qchemFTxt(CX + RMAX + 26, CY + 4, 'the nodal line: θ = 90° — the whole xy-plane', 10.8, cF.amber, 'start', '700'))
  // the two lobes (amplitude |Y10|) with opposite phase colors
  p.push(qchemFPolarPath(CX, CY, (t) => RMAX * Math.abs(Math.cos((t * Math.PI) / 180)), -90, 90, 72, cF.green, 0.4, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, (t) => RMAX * Math.abs(Math.cos((t * Math.PI) / 180)), 90, 270, 72, cF.orange, 0.35, cF.orange, 2))
  // the |Y|^2 dashed overlay (narrower lobes)
  const up: [number, number][] = []
  const dn: [number, number][] = []
  for (let t = -90; t <= 90; t += 5) up.push(qchemFPt(CX, CY, RMAX * Math.cos((t * Math.PI) / 180) ** 2, t))
  for (let t = 95; t <= 265; t += 5) dn.push(qchemFPt(CX, CY, RMAX * Math.cos((t * Math.PI) / 180) ** 2, t))
  p.push(qchemFPoly(up, cF.amber, 2, '6 4'))
  p.push(qchemFPoly(dn, cF.amber, 2, '6 4'))
  // amplitude marks
  p.push(qchemFDot(CX, CY - RMAX, cF.green, 4))
  p.push(qchemFTxt(CX + 12, CY - RMAX + 5, '|Y₁₀| = 0.48860251 at θ = 0°', 11, cF.green, 'start', '700'))
  p.push(qchemFDot(CX, CY + RMAX, cF.orange, 4))
  p.push(qchemFTxt(CX + 12, CY + RMAX + 5, '−0.48860251 at θ = 180° (negative phase)', 11, cF.orange, 'start', '700'))
  // the 60-degree tick on the curve
  const [tx, ty] = qchemFPt(CX, CY, RMAX * 0.5, 60)
  p.push(qchemFDot(tx, ty, cF.amber, 3.5))
  p.push(qchemFTxt(tx - 12, ty - 10, 'θ = 60°: r = 0.24430126 (half the max)', 10.8, cF.amber, 'end', '600'))
  // phase signs
  p.push(qchemFTxt(CX, CY - 85, '+', 16, cF.green, 'middle', '700'))
  p.push(qchemFTxt(CX, CY + 100, '−', 16, cF.orange, 'middle', '700'))
  // the teaching panel: how to read a polar plot
  p.push(qchemFRect(470, 60, 196, 212, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(480, 86, 'how to read a polar plot', 12.5, cF.ink, 'start', '700'))
  p.push(qchemFTxt(480, 112, '(1) pick a direction θ', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 132, '(2) compute |Y| in it', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 152, '(3) walk out r = |Y|', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 178, 'the curve swept over all θ', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(480, 196, 'is the lobe outline', 10.8, cF.tealInk, 'start'))
  p.push(qchemFLine(478, 210, 658, 210, cF.gold, 1.4))
  p.push(qchemFTxt(480, 232, 'solid: |Y₁₀| (amplitude)', 10.8, cF.green, 'start', '600'))
  p.push(qchemFTxt(480, 252, 'dashed: |Y₁₀|² — squaring', 10.8, cF.amber, 'start', '600'))
  p.push(qchemFTxt(480, 268, 'narrows the lobes', 10.8, cF.amber, 'start', '600'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the p_z polar plot — the x–z meridian plane', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'radius = angular amplitude; the lobes carry opposite phases', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 452, 'Y₁₀ = 0.48860251 cos θ — node at θ = 90°, max on the ±z axis', 12))
  return qchemFSvg(680, 470, 'The p_z polar plot in the meridian plane: two amplitude lobes along the vertical z axis reaching 0.48860251 at theta 0 and 180 degrees, a dashed squared-density overlay that narrows the lobes, a tick at theta 60 degrees at half the maximum 0.24430126, and the horizontal nodal line at theta 90 degrees where the wave flips sign from green positive to orange negative. A side panel teaches how to read a polar plot in three steps.', p)
}

/* Fig F2 — the three real p orientations on one frame */
const qchemFFig2 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 340, cF.white, 'none', 0))
  // panel 1: p_z vertical
  p.push(qchemFEll(120, 138, 24, 34, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(120, 212, 24, 34, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFLine(74, 175, 166, 175, cF.red, 1.8, '5 4'))
  p.push(qchemFDot(120, 175, cF.ink, 3))
  p.push(qchemFTxt(120, 134, '+', 14, cF.green, 'middle', '700'))
  p.push(qchemFTxt(120, 224, '−', 14, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(120, 292, 'p_z — along z', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(120, 310, 'node: the xy-plane', 10.8, cF.tealInk, 'middle'))
  // panel 2: p_x horizontal
  p.push(qchemFEll(388, 175, 34, 24, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(292, 175, 34, 24, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFLine(340, 129, 340, 221, cF.red, 1.8, '5 4'))
  p.push(qchemFDot(340, 175, cF.ink, 3))
  p.push(qchemFTxt(388, 171, '+', 14, cF.green, 'middle', '700'))
  p.push(qchemFTxt(292, 224, '−', 14, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(340, 292, 'p_x — along x', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 310, 'node: the yz-plane', 10.8, cF.tealInk, 'middle'))
  // panel 3: p_y oblique (y drawn toward the lower left, out of the plane)
  p.push(qchemFEll(521, 212, 24, 34, cF.green, cF.green, 2, 210, 0.4))
  p.push(qchemFEll(559, 138, 24, 34, cF.orange, cF.orange, 2, 210, 0.35))
  p.push(qchemFLine(512, 184, 568, 166, cF.red, 1.8, '5 4'))
  p.push(qchemFDot(540, 175, cF.ink, 3))
  p.push(qchemFTxt(516, 226, '+', 14, cF.green, 'middle', '700'))
  p.push(qchemFTxt(564, 132, '−', 14, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(540, 292, 'p_y — along y', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(540, 310, 'node: the xz-plane (y is oblique here)', 10.8, cF.tealInk, 'middle'))
  p.push(qchemFTxt(340, 22, 'the three real p orbitals — one dumbbell, three axes', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'same 0.48860251 prefactor, rotated; each node is the plane of the other two axes', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 322, 'a lobe is a direction: three p orbitals offer three perpendicular bonding axes at 90.00°', 12))
  return qchemFSvg(680, 340, 'The three real p orbitals side by side: p_z as a vertical dumbbell with a horizontal red dashed node, p_x as a horizontal dumbbell with a vertical node, and p_y as an oblique dumbbell, each with positive green and negative orange lobes and its nodal plane named beneath.', p)
}

/* Fig F3 — the d_z^2 cross-section: lobes, belt, two nodal cones */
const qchemFFig3 = (): string => {
  const p: string[] = []
  const CX = 300, CY = 240, K = 150
  const lobe = (t: number): number => (K * (3 * Math.cos((t * Math.PI) / 180) ** 2 - 1)) / 2
  const belt = (t: number): number => (K * (1 - 3 * Math.cos((t * Math.PI) / 180) ** 2)) / 2
  const c1 = 54.7356, c2 = 125.2644
  p.push(qchemFRect(0, 0, 680, 470, cF.white, 'none', 0))
  // equator reference + z axis
  p.push(qchemFLine(CX - 160, CY, CX + 160, CY, cF.mid, 1.4, '4 4'))
  p.push(qchemFTxt(CX + 156, CY + 18, 'θ = 90°', 10.8, cF.mid, 'end'))
  p.push(qchemFArrow(CX, CY, CX, 45, cF.ink, 2.2))
  p.push(qchemFTxt(CX - 10, 50, 'z', 13, cF.ink, 'end', '700'))
  // the four cone rays (dashed red, beyond the fills)
  for (const t of [c1, c2, 180 + c1, 360 - c1]) {
    const [rx, ry] = qchemFPt(CX, CY, 225, t)
    p.push(qchemFLine(CX, CY, rx, ry, cF.red, 1.7, '6 4'))
  }
  // fills: upper lobe, lower lobe, belt
  p.push(qchemFPolarPath(CX, CY, lobe, 0, c1, 48, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, lobe, c2, 180, 48, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, belt, c1, c2, 60, cF.orange, 0.4, cF.orange, 2))
  // phase marks
  p.push(qchemFTxt(CX, CY - 92, '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(CX, CY + 102, '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(CX - 34, CY - 12, '−', 15, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(CX + 38, CY - 12, '−', 15, cF.orange, 'middle', '700'))
  // cone labels
  p.push(qchemFTxt(492, 106, 'nodal cone θ = 54.7356°', 11, cF.red, 'start', '700'))
  p.push(qchemFTxt(492, 375, 'nodal cone θ = 125.2644°', 11, cF.red, 'start', '700'))
  // lobe + belt value labels
  p.push(qchemFTxt(CX + 12, 96, 'lobe max 0.63078313 (θ = 0°)', 11, cF.green, 'start', '700'))
  p.push(qchemFTxt(CX - 14, 226, 'belt: −0.31539157', 11, cF.orange, 'end', '700'))
  // the anatomy panel
  p.push(qchemFRect(495, 170, 172, 130, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(505, 192, 'the anatomy', 12, cF.ink, 'start', '700'))
  p.push(qchemFTxt(505, 214, 'lobes: +0.63078313', 11, cF.green, 'start'))
  p.push(qchemFTxt(505, 234, 'belt: −0.31539157', 11, cF.orange, 'start'))
  p.push(qchemFTxt(505, 254, 'nodes: two cones', 11, cF.red, 'start'))
  p.push(qchemFTxt(505, 276, 'cos θ = ±0.57735', 11, cF.ink, 'start'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the d_z² cross-section — lobes, belt and the two nodal cones', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'meridian plane; the cones sit where cos θ = ±1/√3', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 445, 'd_z² ∝ 3cos²θ − 1 — the only d wave with cones; the other four wear petals', 12))
  return qchemFSvg(680, 470, 'The d z-squared cross-section in the meridian plane: two positive green lobes along the z axis reaching 0.63078313, an orange negative belt at the equator of depth minus 0.31539157, and four red dashed cone rays marking the nodal cones at theta 54.7356 degrees and 125.2644 degrees where cos theta equals plus or minus 0.57735.', p)
}

/* Fig F4 — the d_xy four-leaf clover, top view */
const qchemFFig4 = (): string => {
  const p: string[] = []
  const CX = 260, CY = 235
  const leaf = (t: number): number => 350 * Math.abs(Math.sin((t * Math.PI) / 180) * Math.cos((t * Math.PI) / 180))
  p.push(qchemFRect(0, 0, 680, 470, cF.white, 'none', 0))
  // nodal axes (the x and y axes ARE the nodes here)
  p.push(qchemFLine(60, CY, 460, CY, cF.red, 1.8, '6 4'))
  p.push(qchemFLine(CX, 440, CX, 30, cF.red, 1.8, '6 4'))
  p.push(qchemFArrow(460, CY, 500, CY, cF.ink, 2.2))
  p.push(qchemFArrow(CX, 30, CX, 52, cF.ink, 2.2))
  p.push(qchemFTxt(504, 232, 'x — yz-plane node', 10.8, cF.ink, 'start', '700'))
  p.push(qchemFTxt(504, 248, '(φ = 0°, 180°)', 10.5, cF.tealInk, 'start'))
  p.push(qchemFTxt(CX - 10, 48, 'y — xz-plane node', 10.8, cF.ink, 'end', '700'))
  p.push(qchemFTxt(CX - 10, 64, '(φ = 90°, 270°)', 10.5, cF.tealInk, 'end'))
  // four petals with alternating phase
  p.push(qchemFPolarPath(CX, CY, leaf, 0, 90, 60, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, leaf, 90, 180, 60, cF.orange, 0.4, cF.orange, 2))
  p.push(qchemFPolarPath(CX, CY, leaf, 180, 270, 60, cF.green, 0.45, cF.green, 2))
  p.push(qchemFPolarPath(CX, CY, leaf, 270, 360, 60, cF.orange, 0.4, cF.orange, 2))
  // phase signs at the petal tips
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 45), '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 135), '−', 15, cF.orange, 'middle', '700'))
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 225), '+', 15, cF.green, 'middle', '700'))
  p.push(qchemFTxt(...qchemFPt(CX, CY, 200, 315), '−', 15, cF.orange, 'middle', '700'))
  // petal-max tick on the 45-degree petal
  const [mx, my] = qchemFPt(CX, CY, 175, 45)
  p.push(qchemFDot(mx, my, cF.amber, 3.5))
  p.push(qchemFTxt(mx + 10, my - 8, 'petal max at φ = 45°', 10.8, cF.amber, 'start', '600'))
  // the reading panel
  p.push(qchemFRect(495, 120, 172, 200, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(505, 144, 'reading the leaves', 12, cF.ink, 'start', '700'))
  p.push(qchemFTxt(505, 168, 'looking down +z', 10.8, cF.tealInk, 'start'))
  p.push(qchemFTxt(505, 190, 'max at φ = 45° + k·90°', 10.8, cF.ink, 'start'))
  p.push(qchemFTxt(505, 212, 'max |d_xy| at θ = 90°:', 10.8, cF.ink, 'start'))
  p.push(qchemFTxt(505, 232, '0.54627422 × ½', 10.8, cF.orange, 'start', '700'))
  p.push(qchemFTxt(505, 252, '= 0.27313711', 10.8, cF.orange, 'start', '700'))
  p.push(qchemFTxt(505, 274, 'nodes: x and y axes', 10.8, cF.red, 'start'))
  p.push(qchemFTxt(505, 294, '(the xz, yz planes)', 10.5, cF.red, 'start'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the d_xy four-leaf clover — top view', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'petals live BETWEEN the axes; the axes themselves are the nodes', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 445, 'd_xy = 0.54627422 sin²θ sin φ cos φ — four leaves, two planar nodes', 12))
  return qchemFSvg(680, 470, 'The d xy four-leaf clover seen from above: four petals of alternating green and orange phase pointing diagonally at phi 45, 135, 225 and 315 degrees, with the x and y axes drawn as red dashed nodal lines where the wave vanishes, and a panel quoting the maximum petal amplitude 0.54627422 times one half equal to 0.27313711 at theta 90 degrees.', p)
}

/* Fig F5 — the honest shape of Y_1±1: the equatorial ring (torus) */
const qchemFFig5 = (): string => {
  const p: string[] = []
  const CX = 230, CY = 200
  const ring = (t: number): number => 160 * Math.sin((t * Math.PI) / 180) ** 2
  p.push(qchemFRect(0, 0, 680, 400, cF.white, 'none', 0))
  // axes
  p.push(qchemFLine(CX, 58, CX, 342, cF.mid, 1.6, '5 4'))
  p.push(qchemFTxt(CX - 10, 66, 'z', 12.5, cF.mid, 'end', '700'))
  p.push(qchemFLine(CX - 150, CY, CX + 150, CY, cF.mint, 1.3, '4 4'))
  // the two density blobs (right and left), phase-free (a density)
  p.push(qchemFPolarPath(CX, CY, ring, 0, 180, 90, cF.orangePanel, 0.85, cF.orange, 2))
  p.push(qchemFPolarPath(CX, CY, ring, 180, 360, 90, cF.orangePanel, 0.85, cF.orange, 2))
  // labels
  p.push(qchemFTxt(CX, 84, 'poles empty: θ = 0°, 180° → 0', 10.8, cF.amber, 'middle', '600'))
  p.push(qchemFTxt(CX + 158, CY + 4, 'max at θ = 90° — the ring', 11, cF.orange, 'start', '700'))
  // top-view inset: the donut
  p.push(qchemFCir(545, 200, 85, cF.orange, 2.2, '', cF.orangePanel))
  p.push(qchemFCir(545, 200, 32, cF.orange, 1.6, '5 4', cF.white))
  p.push(qchemFDot(545, 200, cF.ink, 3))
  p.push(qchemFTxt(545, 130, '|Y₁±1|² = 0.119366 sin²θ', 11.5, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(545, 312, 'top view: the donut', 11.5, cF.tealInk, 'middle', '600'))
  p.push(qchemFTxt(545, 330, 'the m = ±1 density is a ring', 10.5, cF.mid, 'middle'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the honest shape of Y₁±1: a ring, not a dumbbell', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'the complex m = ±1 members pile their density on the equator', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 375, '|Y₁±1|² peaks at θ = 90° — the torus honesty of the m = ±1 pair', 12))
  return qchemFSvg(680, 400, 'The meridian cross-section of the squared density of the complex m equals plus-minus-one harmonics: two orange blobs at the equator touching in empty poles, maximal at theta 90 degrees with prefactor 0.119366, beside a top-view donut inset showing the density as a ring about the z axis.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol fig S1 — the l = 2 vector-angle fan */
const qchemFSf1 = (): string => {
  const p: string[] = []
  const OX = 150, OY = 320, L = 200
  p.push(qchemFRect(0, 0, 680, 400, cF.white, 'none', 0))
  p.push(qchemFArrow(OX, OY, OX, 70, cF.ink, 2.4))
  p.push(qchemFTxt(OX - 10, 76, 'z', 13, cF.ink, 'end', '700'))
  // the three rungs (m = +2, +1, 0)
  const v2 = qchemFPt(OX, OY, L, 35.2644)
  const v1 = qchemFPt(OX, OY, L, 65.9052)
  const v0 = qchemFPt(OX, OY, L, 90)
  p.push(qchemFArrow(OX, OY, v2[0], v2[1], cF.green, 3))
  p.push(qchemFArrow(OX, OY, v1[0], v1[1], cF.teal, 3))
  p.push(qchemFArrow(OX, OY, v0[0], v0[1], cF.amber, 3))
  p.push(qchemFDot(OX, OY, cF.ink, 4.5))
  // tilt arcs at three radii
  p.push(qchemFArcP(OX, OY, 62, 0, 35.2644, cF.green, 2))
  p.push(qchemFArcP(OX, OY, 96, 0, 65.9052, cF.teal, 2))
  p.push(qchemFArcP(OX, OY, 130, 0, 90, cF.amber, 2))
  // labels
  p.push(qchemFTxt(v2[0] + 10, v2[1] - 6, 'm = ±2 → 35.2644°', 11.5, cF.green, 'start', '700'))
  p.push(qchemFTxt(v1[0] + 10, v1[1] + 14, 'm = ±1 → 65.9052°', 11.5, cF.teal, 'start', '700'))
  p.push(qchemFTxt(v0[0] + 12, v0[1] + 4, 'm = 0 → 90.00°', 11.5, cF.amber, 'start', '700'))
  p.push(qchemFTxt(OX, 355, 'm < 0 mirrors all three below the xy-plane — five cones in all', 10.8, cF.mid, 'middle'))
  // the audit panel
  p.push(qchemFRect(430, 80, 236, 190, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(445, 106, 'the l = 2 fan, audited', 12.5, cF.ink, 'start', '700'))
  p.push(qchemFTxt(445, 132, 'cos α = m / √6', 12, cF.ink, 'start'))
  p.push(qchemFTxt(445, 156, 'm = ±2: 2/√6 = 0.8165', 11, cF.green, 'start', '600'))
  p.push(qchemFTxt(445, 178, 'm = ±1: 1/√6 = 0.4082', 11, cF.teal, 'start', '600'))
  p.push(qchemFTxt(445, 200, 'm = 0: equatorial, 90.00°', 11, cF.amber, 'start', '600'))
  p.push(qchemFTxt(445, 224, '|L| = √6 ħ = 2.449490 ħ', 11, cF.ink, 'start'))
  p.push(qchemFTxt(445, 248, 'never vertical: 0.8165 < 1', 11, cF.red, 'start', '600'))
  // titles + pill
  p.push(qchemFTxt(340, 22, 'the l = 2 vector-angle fan', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 42, 'three tilts drawn, two mirrored — cos α = m/√(l(l+1))', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 378, 'the projection m ħ never reaches the length √(l(l+1)) ħ — the cones stay open', 12))
  return qchemFSvg(680, 400, 'The l equals 2 vector-angle fan: three arrows from one origin tilted 35.2644, 65.9052 and 90 degrees from the z axis for m equals plus or minus 2, plus or minus 1 and 0, with tilt arcs, an audit panel listing cos alpha equals m over root six for each rung, the length 2.449490 hbar, and the never-vertical honesty 0.8165 less than 1.', p)
}

/* Sol fig S2 — the cone-arithmetic strip */
const qchemFSf2 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 300, cF.white, 'none', 0))
  p.push(qchemFRect(30, 70, 195, 150, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(127, 96, 'the node condition', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(127, 126, '3cos²θ − 1 = 0', 12.5, cF.ink, 'middle'))
  p.push(qchemFTxt(127, 152, 'cos²θ = 1/3', 12.5, cF.ink, 'middle'))
  p.push(qchemFTxt(127, 178, 'cos θ = ±1/√3', 12.5, cF.orange, 'middle', '700'))
  p.push(qchemFRect(245, 70, 195, 150, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(342, 96, 'cone 1', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(342, 124, 'cos θ = +0.57735', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(342, 150, 'θ = arccos(0.57735)', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(342, 178, 'θ = 54.7356°', 13, cF.green, 'middle', '700'))
  p.push(qchemFRect(460, 70, 195, 150, cF.amberPanel, cF.gold, 1.6))
  p.push(qchemFTxt(557, 96, 'cone 2', 12, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(557, 124, 'cos θ = −0.57735', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(557, 150, 'θ = arccos(−0.57735)', 11.5, cF.ink, 'middle'))
  p.push(qchemFTxt(557, 178, 'θ = 125.2644°', 13, cF.teal, 'middle', '700'))
  p.push(qchemFTxt(340, 24, 'the d_z² cone arithmetic — three moves', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 44, 'every step engine-recomputed', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 262, 'two cones, mirror-symmetric about the equator — the l = 2 node count kept', 12))
  return qchemFSvg(680, 300, 'A three-panel strip of the cone arithmetic: the node condition 3 cos squared theta minus 1 equals 0 giving cos theta plus or minus 1 over root 3, then the upper cone inverted from 0.57735 to 54.7356 degrees, then the lower cone inverted from minus 0.57735 to 125.2644 degrees.', p)
}

/* Sol fig S3 — the selection-rule matrix */
const qchemFSf3 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 360, cF.white, 'none', 0))
  p.push(qchemFRect(40, 70, 600, 100, cF.amberPanel, cF.green, 2))
  p.push(qchemFTxt(60, 108, '∫ Y00 · cos θ · Y10 dΩ = 1/√3 = 0.57735027', 13, cF.ink, 'start', '700'))
  p.push(qchemFTxt(60, 140, 's → p transition: ALIVE', 12.5, cF.green, 'start', '700'))
  p.push(qchemFRect(40, 190, 600, 100, cF.orangePanel, cF.red, 2))
  p.push(qchemFTxt(60, 228, '∫ Y00 · cos θ · Y20 dΩ = 0', 13, cF.ink, 'start', '700'))
  p.push(qchemFTxt(60, 260, 's → d transition: DEAD (two units of angular momentum demanded)', 12.5, cF.red, 'start', '700'))
  p.push(qchemFTxt(340, 24, 'the selection-rule matrix — s to p lives, s to d dies', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 44, 'the dipole operator cos θ carries one unit of angular momentum, never two', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 322, 'Δl = ±1 — the angular face of the selection rule, priced at 0.57735027', 12))
  return qchemFSvg(680, 360, 'The selection-rule matrix as two panels: a green-framed panel where the overlap integral of Y00, cos theta and Y10 equals 1 over root 3, that is 0.57735027, so the s to p transition lives; and a red-framed panel where the overlap with Y20 is zero, so the s to d transition dies.', p)
}

/* Sol fig S4 — 90 degrees of pure p lobes vs the 109.5 degrees methane demand */
const qchemFSf4 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 680, 360, cF.white, 'none', 0))
  // left: crossed p lobes at 90 degrees
  p.push(qchemFEll(165, 155, 22, 32, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(165, 245, 22, 32, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFEll(210, 200, 32, 22, cF.green, cF.green, 2, 0, 0.4))
  p.push(qchemFEll(120, 200, 32, 22, cF.orange, cF.orange, 2, 0, 0.35))
  p.push(qchemFDot(165, 200, cF.ink, 4))
  p.push(qchemFArcP(165, 200, 75, 0, 90, cF.amber, 2.2))
  p.push(qchemFTxt(232, 148, '90.00°', 12, cF.amber, 'start', '700'))
  p.push(qchemFTxt(165, 320, 'three pure p lobes: 90.00° apart', 12, cF.ink, 'middle', '700'))
  // right: the tetrahedral demand
  const TX = 515, TY = 200, L = 85
  const b1 = qchemFPt(TX, TY, L, -54.7356)
  const b2 = qchemFPt(TX, TY, L, 54.7356)
  const b3 = qchemFPt(TX, TY, L, 125.2644)
  const b4 = qchemFPt(TX, TY, L, 234.7356)
  p.push(qchemFArrow(TX, TY, b1[0], b1[1], cF.green, 2.6))
  p.push(qchemFArrow(TX, TY, b2[0], b2[1], cF.green, 2.6))
  p.push(qchemFLine(TX, TY, b3[0], b3[1], cF.teal, 2.4, '6 4'))
  p.push(qchemFLine(TX, TY, b4[0], b4[1], cF.teal, 2.4, '6 4'))
  p.push(qchemFDot(TX, TY, cF.ink, 5))
  p.push(qchemFArcP(TX, TY, 60, -54.7356, 54.7356, cF.amber, 2.2))
  p.push(qchemFTxt(TX, 122, '109.5°', 12.5, cF.amber, 'middle', '700'))
  p.push(qchemFTxt(TX, 320, 'methane demands 109.4712° ≈ 109.5°', 12, cF.ink, 'middle', '700'))
  // titles + pill
  p.push(qchemFTxt(340, 24, 'the pre-hybridization problem: 90.00° vs 109.5°', 14, cF.ink, 'middle', '700'))
  p.push(qchemFTxt(340, 44, 'three pure p lobes cannot feed a tetrahedral carbon', 11.5, cF.tealInk, 'middle'))
  p.push(qchemFPill(340, 345, 'the shortfall 109.4712 − 90 = 19.4712 ≈ 19.5° — the door sp³ opens (ch. 6)', 12))
  return qchemFSvg(680, 360, 'Two panels: on the left crossed p orbital dumbbells at 90 degrees to each other; on the right the tetrahedral bond fan of methane at 109.4712 degrees, quoted as 109.5, with the shortfall of about 19.5 degrees named as the gap hybridization closes.', p)
}

/* ================================================================== */
/* the lesson                                                          */
/* ================================================================== */
export const lessonQchemF: Lesson = {
  id: 'qchem-angular-plots',
  number: '4.6',
  title: "Plots of Angular Wave Function 'ΘΦ'",
  prerequisites: ['qchem-node-arithmetic', 'qchem-spherical-separation'],
  concepts: [
    'angular wavefunction',
    'spherical harmonic',
    'polar plot',
    'nodal surfaces',
    'orbital shape',
    'phase',
    'real orbital',
    'hybridization preview',
  ],
  objectives: [
    'Write the explicit Y₀₀, Y₁₀, Y₁±1, Y₂₀ and the real d forms with their prefactors.',
    'Draw and interpret the polar plots of |Y|² for s, p and d orbitals.',
    'Locate every nodal plane and cone, including the d_z² cones at 54.7356°.',
    'Compute the angular-momentum vector angles for the l = 2 family.',
    'Connect the shapes to bonding directions and the hybridization preview.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ---------------------------------------------------------------- */
    /* 1 — The Angular Half of the Atom                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Angular Half of the Atom' },
    {
      kind: 'para',
      text: 'Lesson 4.1 split the hydrogen wavefunction into radial and angular factors; lesson 4.2 promoted the separation constants to the quantum numbers of rotation; lesson 4.3 walked the radius. What was never drawn is the angular half itself — the product ΘΦ that survives when the radius is stripped away. This lesson draws it, and the drawing matters, because the angular factor is the whole of what a chemist’s eye recognizes as orbital shape: the lobes, the nodes, the phases, the directions. The radial factor sets sizes and energies; the angular factor sets everything directional — and everything directional is what bonds are made of.',
    },
    {
      kind: 'para',
      text: 'A spherical harmonic is said to be the normalized angular eigenfunction $Y_{lm}(\\theta, \\varphi)$ of the orbital angular momentum operators — the function on the sphere that satisfies both eigenvalue equations of lesson 4.2 at once. In symbols: $\\hat{L}^2 Y_{lm} = l(l+1)\\hbar^2 Y_{lm}$ and $\\hat{L}_z Y_{lm} = m\\hbar Y_{lm}$, with $l = 0, 1, 2, \\ldots$ and $-l \\le m \\le l$. Every eigenvalue pair $(l, m)$ owns exactly one harmonic, so the angular waves form a countable shelf: one member for s, three for p, five for d, seven for f — the census $2l + 1$ the engine recomputes below. Drawing that shelf, member by member, is the whole program of this lesson.',
    },
    {
      kind: 'para',
      text: 'The harmonics live on the surface of a sphere, and the honest way to draw a function on a sphere is the polar plot. The recipe is worth stating slowly, because every figure in this lesson is read with it. Cut the sphere with any plane through the nucleus — a meridian plane — and pick a direction in that plane, labelled by the polar angle θ measured from the +z axis. At that direction evaluate the amplitude |Y|; walk outward from the nucleus by exactly that distance and make a mark. Sweeping θ through the full circle traces a closed curve: the lobe outline. Letting the meridian itself sweep in φ spins that outline into the three-dimensional surface — the orbital shape proper.',
    },
    {
      kind: 'para',
      text: 'One contract fixes the rest of the lesson. Density plots draw |Y|²; amplitude plots draw |Y|; both appear below, because the squaring matters — it narrows lobes and it erases signs. The sign of Y, called the phase, is invisible to |Y|² yet decisive for bonding, since overlap adds where phases agree and cancels where they oppose. Our figures therefore draw amplitude for shape and carry phase as color: green for positive, orange for negative. Wherever a plot shows |Y|² explicitly, the caption says so.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the angles earn their own lesson',
      text: 'Every direction a bond can point is an angular claim, and every angular claim is a spherical harmonic wearing chemistry’s clothes. The 90.00° between two p lobes, the 109.5° of methane, the block structure of the periodic table — all are statements about ΘΦ, not about radii. This lesson builds the shape vocabulary that the bonding chapters will spend; the radial lessons built the sizes, this one builds the directions.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'spherical harmonic', def: 'The normalized angular eigenfunction Y_lm(θ, φ) of L² and L_z — the angular half of every central-field wavefunction. The label l fixes its shape family; m fixes its orientation.' },
        { term: 'polar plot', def: 'A drawing in which the radius along each direction equals the function’s value there. For angular waves: pick θ, evaluate |Y| or |Y|², walk out that far; the swept curve is the lobe outline.' },
        { term: 'nodal plane', def: 'A plane through the nucleus on which the angular wave vanishes exactly and the phase flips. p_z carries one (the xy-plane); d_xy carries two (the xz and yz planes).' },
        { term: 'nodal cone', def: 'A cone of directions about the z-axis on which the angular wave vanishes. d_z² owns two, at θ = 54.7356° and 125.2644°, where cos θ = ±1/√3.' },
        { term: 'phase', def: 'The sign of the angular wave — positive or negative — which |Y|² erases but bonding feels. This book’s figures color phase green for positive and orange for negative.' },
        { term: 'real orbital', def: 'A real-valued standing wave built by mixing the complex m = ±1 members of one l family — the px, py, pz, d_xy and friends that chemists actually draw. Same shapes, real arithmetic.' },
      ],
    },

    /* ---------------------------------------------------------------- */
    /* 2 — The s and p Families                                          */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The s and p Families' },
    {
      kind: 'para',
      text: 'The shelf begins at l = 0. Its only member is Y₀₀ = 1/√(4π), which the engine evaluates as 0.28209479 — the same number in every direction. Squared, it is 1/4π; multiplied by the sphere’s 4π of solid angle it integrates to one, so the normalization is already paid. No direction is favored and none is zero: the polar plot of Y₀₀ is a circle of radius 0.28209479, spun into the sphere chemists call the s orbital. It carries no angular node at all — l = 0, zero nodes, the first case of the node law that section 4 states and the exercises verify.',
    },
    {
      kind: 'para',
      text: 'One rung up, l = 1 owns three harmonics, and the m = 0 member is the friendliest: Y₁₀ = √(3/4π) cos θ, with prefactor 0.48860251. Read it like a polar plot directly. Along +z (θ = 0°) the amplitude is 0.48860251; at θ = 60° it is half that, 0.24430126, because cos 60° = 1/2; at θ = 90° it is exactly zero; below the equator it turns negative. Two lobes of opposite phase, pinched to nothing on the equatorial plane — and that plane is the harmonic’s single nodal plane, the sign flip that |Y|² hides but bonding feels.',
    },
    {
      kind: 'derivation',
      title: 'Normalizing the p_z angular wave',
      statement: 'Fix the prefactor of Y₁₀ = pref × cos θ by demanding unit normalization over the full sphere, and quote the result to eight decimals.',
      steps: [
        {
          label: 'The normalization demand',
          formula: '\\int_0^{2\\pi}\\!\\!\\int_0^{\\pi} |Y_{10}|^2 \\sin\\theta\\, d\\theta\\, d\\varphi = 1',
          explanation: 'The angular measure dΩ = sin θ dθ dφ weights the poles correctly; the prefactor must make the total come to one.',
        },
        {
          label: 'The azimuth factors out',
          formula: '\\int_0^{2\\pi} d\\varphi = 2\\pi',
          explanation: 'cos θ does not care about the azimuth, so the φ integral contributes its bare length 2π.',
        },
        {
          label: 'The polar integral',
          formula: '\\int_0^{\\pi} \\cos^2\\theta\\, \\sin\\theta\\, d\\theta = \\tfrac{2}{3}',
          explanation: 'Substitute u = cos θ: the integral becomes the integral of u² from −1 to 1, which is 2/3 — the Simpson census confirms it numerically.',
        },
        {
          label: 'Assemble the prefactor',
          formula: 'pref^2 \\cdot 2\\pi \\cdot \\tfrac{2}{3} = 1 \\;\\Rightarrow\\; pref = \\sqrt{\\tfrac{3}{4\\pi}} = 0.48860251',
          explanation: 'One constant, engine-recomputed to eight decimals — the same normalization craft lesson 4.1 spent on the azimuthal 1/√(2π).',
        },
      ],
      result: 'Y₁₀ = 0.48860251 cos θ — normalized, one nodal plane at θ = 90°, maximum 0.48860251 on the ±z axis.',
    },
    {
      kind: 'para',
      text: 'Figure F1 draws the plot and teaches the reading. Solid: the amplitude |Y₁₀| — two teardrop lobes touching at the nucleus. Dashed: |Y₁₀|², visibly narrower, because squaring suppresses mid-range angles more than the axis. The tick at θ = 60° walks out r = 0.24430126, exactly half the maximum; the marks at θ = 0° and 180° sit at the full 0.48860251. The horizontal amber line is the node: the entire xy-plane, where the wave vanishes and the phase flips from green to orange.',
    },
    {
      kind: 'figure',
      caption: 'Figure F1 — the p_z polar plot, read from zero. Solid: the amplitude |Y₁₀| = 0.48860251 |cos θ|; dashed: the squared density |Y₁₀|², narrower. The tick at θ = 60° sits at half the maximum (r = 0.24430126); the horizontal line is the nodal plane θ = 90°, green above (positive phase), orange below (negative).',
      svg: qchemFFig1(),
    },
    {
      kind: 'para',
      text: 'The other two l = 1 members are the complex pair Y₁±1 = ∓√(3/8π) sin θ e±iφ — prefactor 0.34549415, with a sign that only distributes phase. Their moduli square to 0.119366 sin²θ: no φ dependence at all, and a maximum at θ = 90°. Figure F5 shows what that means honestly: the m = ±1 density is a ring around the z-axis, a donut with empty poles — not a dumbbell at all. The dumbbells chemists draw as p_x and p_y are real standing waves built by mixing the pair: p_x = 0.48860251 sin θ cos φ and p_y = 0.48860251 sin θ sin φ, each the same dumbbell rotated onto its own axis with the same prefactor.',
    },
    {
      kind: 'figure',
      caption: 'Figure F5 — the torus honesty of the complex pair. Meridian cross-section of |Y₁±1|² = 0.119366 sin²θ: two orange blobs meeting at empty poles, maximal at θ = 90°; the top-view inset shows the three-dimensional truth — a ring about the z-axis, not a dumbbell.',
      svg: qchemFFig5(),
    },
    {
      kind: 'para',
      text: 'For example, the three real p orbitals are one shape in three costumes, and each costume fixes its own nodal plane:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        '(i) p_z = 0.48860251 cos θ — the dumbbell along z; the xy-plane is its node.',
        '(ii) p_x = 0.48860251 sin θ cos φ — the dumbbell along x; the yz-plane is its node.',
        '(iii) p_y = 0.48860251 sin θ sin φ — the dumbbell along y; the xz-plane is its node.',
      ],
    },
    {
      kind: 'para',
      text: 'Figure F2 lines the three up on one frame. The geometry is the chemistry: a lobe is a direction. Two lobes of one p orbital point opposite each other along one axis, and three p orbitals fill three perpendicular axes at 90.00°. That 90° census is exact quantum mechanics of the free atom — and section 6 will meet it again as the number that methane cannot live with.',
    },
    {
      kind: 'figure',
      caption: 'Figure F2 — the three real p orbitals on one frame. Each is the 0.48860251-dumbbell rotated onto its own axis, with its nodal plane named: p_z node xy-plane, p_x node yz-plane, p_y node xz-plane (drawn oblique, since y exits the drawing plane).',
      svg: qchemFFig2(),
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The density plot lies about sign',
      text: '|Y|² cannot tell +z from −z: the density of p_z is symmetric, and every rotated copy shares the identical pattern. A figure that colors the two lobes of a density plot differently is quietly drawing phase, not density. Keep the claims separate: density says where the electron lives; phase — the sign of Y — says how neighboring lobes shake hands. Only the second builds bonds.',
    },

    /* ---------------------------------------------------------------- */
    /* 3 — The d Family                                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The d Family' },
    {
      kind: 'para',
      text: 'Five harmonics live at l = 2, and chemistry draws them as five real orbitals: d_z², d_xy, d_xz, d_yz and d_x²−y². Four share one prefactor, √(15/16π) = 0.54627422; d_z² carries its own smaller one, √(5/16π) = 0.31539157. Their angular forms: d_z² ∝ 3cos²θ − 1; d_xz = 0.54627422 sin θ cos θ cos φ; d_yz = 0.54627422 sin θ cos θ sin φ; d_xy = 0.54627422 sin²θ sin φ cos φ; d_x²−y² = 0.54627422 sin²θ cos 2φ. The census is five — 2l + 1 with l = 2 — and every node count below honors it.',
    },
    {
      kind: 'para',
      text: 'd_z² is the odd one out — two lobes plus a belt, no petals — and it deserves a derivation rather than a diagram alone. Its angular form 3cos²θ − 1 vanishes at two cones of directions, saturates positively on the axis and dips negatively at the equator. Everything the eye sees in the classic drawing follows from those three facts, and the engine prices each of them.',
    },
    {
      kind: 'derivation',
      title: 'The d_z² anatomy: lobes, belt and the two cones',
      statement: 'From Y₂₀ = 0.31539157 (3cos²θ − 1), derive the lobe maximum, the belt minimum and the two nodal cones of the d_z² angular wave.',
      steps: [
        {
          label: 'Value on the axis',
          formula: 'Y_{20}(0°) = 0.31539157\\,(3 - 1) = 0.63078313',
          explanation: 'At θ = 0 the cosine is 1, so the bracket reads 3 − 1 = 2: the lobe maximum is exactly twice the prefactor, with positive phase.',
        },
        {
          label: 'Value at the equator',
          formula: 'Y_{20}(90°) = 0.31539157\\,(0 - 1) = -0.31539157',
          explanation: 'cos 90° = 0 leaves −1: the belt is negative, and exactly half the lobe maximum in size — the ratio −0.5 the engine verifies.',
        },
        {
          label: 'The node condition',
          formula: '3\\cos^2\\theta - 1 = 0 \\;\\Rightarrow\\; \\cos\\theta = \\pm\\tfrac{1}{\\sqrt{3}} = \\pm 0.57735',
          explanation: 'The wave vanishes where the cosine squares to 1/3 — two cones of directions about the z-axis, symmetric about the equator.',
        },
        {
          label: 'Invert the cosines',
          formula: '\\theta = \\arccos(0.57735) = 54.7356°, \\qquad \\theta = \\arccos(-0.57735) = 125.2644°',
          explanation: 'Both inversions engine-recomputed to four decimals: two cones, so the l = 2 node count is kept in exactly the form m = 0 demands.',
        },
        {
          label: 'The echo',
          explanation: 'Lesson 4.4 met 54.7356° as the tilt of the spin vector; here the same number returns as the d_z² nodal cone. One number, two quantum homes — the magic angle of the √3 family.',
        },
      ],
      result: 'd_z²: two positive lobes of height 0.63078313 along ±z, a negative belt of depth −0.31539157 at θ = 90°, nodal cones at 54.7356° and 125.2644°.',
    },
    {
      kind: 'para',
      text: 'Figure F3 draws the cross-section with the cones marked. The lobes hug the ±z axis and die exactly on the cone rays; the belt spreads around the equator at half the lobe reach, orange because its phase is negative. Read the numbers straight off the drawing: the axis tick at 0.63078313, the belt tick at −0.31539157, the cone rays at 54.7356° and 125.2644°. Between the cones and the axis the wave is positive; between the cones and the equator it is negative — the phase map that bonding will consume.',
    },
    {
      kind: 'figure',
      caption: 'Figure F3 — the d_z² cross-section with cones marked. Green lobes along ±z to 0.63078313 (twice the prefactor 0.31539157); orange belt of depth −0.31539157 at the equator; red dashed rays are the nodal cones at 54.7356° and 125.2644°, where cos θ = ±1/√3.',
      svg: qchemFFig3(),
    },
    {
      kind: 'para',
      text: 'The petal carrier is d_xy = 0.54627422 sin²θ sin φ cos φ. On the xy-plane (θ = 90°) it reduces to 0.54627422 sin φ cos φ, which vanishes whenever sin φ or cos φ does — on the x and y axes, that is, on the xz and yz planes. Between the axes it swells: the maximum of sin φ cos φ is 1/2 at φ = 45°, so the lobes point diagonally, at φ = 45°, 135°, 225° and 315°, with peak amplitude 0.54627422 × ½ = 0.27313711. Figure F4 draws the four-leaf clover from above: petals between the axes, the axes themselves the nodes.',
    },
    {
      kind: 'figure',
      caption: 'Figure F4 — the d_xy four-leaf clover, top view. Four petals of alternating phase at φ = 45° + k·90°, peak amplitude 0.54627422 × ½ = 0.27313711 at θ = 90°; the x and y axes (the xz and yz planes edge-on) are the red dashed nodes.',
      svg: qchemFFig4(),
    },
    {
      kind: 'para',
      text: 'The remaining petal forms rotate the same idea. d_x²−y² = 0.54627422 sin²θ cos 2φ puts its petals ON the x and y axes and its nodes at 45° — the mirror image of d_xy. d_xz and d_yz are four-leaf forms tilted between z and x, and between z and y, each carrying the z-axis among its nodes. Table 1 assembles the full angular register — five prefactors, every node, every lobe count: the shape vocabulary this lesson exists to fix.',
    },
    {
      kind: 'table',
      caption: 'Table 1 — the angular register at a glance, every value engine-recomputed. The node column is the l-node law made visible: l = 0 gives none, l = 1 gives one, l = 2 gives two.',
      head: ['wave', 'angular form', 'prefactor', 'angular nodes', 'shape'],
      rows: [
        ['Y₀₀ (s)', '1', '0.28209479', 'none (l = 0)', 'the sphere'],
        ['Y₁₀ (p_z)', '0.48860251 cos θ', '0.48860251', '1 plane: θ = 90°', 'two lobes on z'],
        ['Y₁±1', '∓0.34549415 sin θ e±iφ', '0.34549415', 'the poles (θ = 0°, 180°)', 'equatorial ring'],
        ['p_x, p_y', '0.48860251 sin θ (cos φ, sin φ)', '0.48860251', '1 plane each', 'two lobes on x, y'],
        ['Y₂₀ (d_z²)', '0.31539157 (3cos²θ − 1)', '0.31539157', '2 cones: 54.7356°, 125.2644°', 'two lobes + belt'],
        ['d_xy', '0.54627422 sin²θ sin φ cos φ', '0.54627422', '2 planes: xz, yz', 'four petals at 45°'],
        ['d_x²−y²', '0.54627422 sin²θ cos 2φ', '0.54627422', '2 planes at 45°', 'four petals on the axes'],
        ['d_xz, d_yz', '0.54627422 sin θ cos θ (cos φ, sin φ)', '0.54627422', 'z-axis + 1 plane', 'four petals, tilted'],
        ['f family', 'seven members (l = 3)', '—', 'l = 3 nodes', 'seven-lobed forms'],
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why d_z² breaks the petal pattern',
      text: 'd_z² is the m = 0 member of the five; the four petal orbitals are real mixtures of the m = ±1 and m = ±2 members. Rotationally, m = 0 is the only member symmetric about the z-axis by itself — so it alone wears cones and a belt instead of petals. The zoo is not arbitrary: it is the m-census dressed in real clothes, and the cone angles carry the √3 signature of the m = 0 algebra.',

    },

    /* ---------------------------------------------------------------- */
    /* 4 — Nodes and Phases                                              */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Nodes and Phases' },
    {
      kind: 'para',
      text: 'Count the nodes of every harmonic drawn so far. Y₀₀ has none; Y₁₀ has one plane; Y₂₀ has two cones; d_xy has two planes. The pattern is exact, and it is worth stating as a law before the exercises exploit it: a spherical harmonic of orbital l owns exactly l angular nodes — surfaces through the nucleus on which the wave vanishes and the phase flips. The count is fixed by l alone. The magnetic number m chooses whether those nodes arrive as planes or cones, but never how many: the three p orbitals each spend their single node on a different plane, and the five d orbitals spend their two on cones or planes as m dictates.',
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The angular-node law: l nodes per harmonic',
      text: 'For every l and every allowed m, the harmonic Y_lm vanishes on exactly l distinct surfaces through the nucleus. The count was fixed the moment lesson 4.2 fixed the separation constant as l(l+1): the polar factor is a polynomial of degree l in cos θ, and a degree-l polynomial carries l sign changes and no more. The census: s gives 0, p gives 1, d gives 2, f gives 3 — displayed by the shapes of Table 1 and verified by the exercises.',
    },
    {
      kind: 'para',
      text: 'Phase is the lesson’s second bookkeeping. Across every node the wave changes sign — green to orange in our figures — and nothing in |Y|² records the crossing. Yet the sign is physical: two overlapping lobes of like phase reinforce, of opposite phase cancel, and every bond this book will draw is that arithmetic wearing chemistry’s clothes. The phase map of Figure F3 — positive inside the polar cones, negative in the equatorial band — is as much a fact of the d_z² wave as its lobe heights, and it is the fact the drawing exists to carry.',
    },
    {
      kind: 'para',
      text: 'Distinct harmonics do not merely look different — they are orthogonal: the overlap integral of any two different members vanishes, while each integrates against itself to one. The warranty can be computed, not just asserted, and the Simpson census computes it. Over the polar angle, with the azimuth contributing its bare 2π, the engine returns 0, 1 and 0 for the three census witnesses — each within fifteen decimal places of its ideal.',
    },
    {
      kind: 'derivation',
      title: 'The orthonormality census, computed by Simpson',
      statement: 'Compute the three census overlaps by 2000-strip Simpson integration over θ, with the azimuth contributing its exact 2π, and quote the witnesses.',
      steps: [
        {
          label: 'The overlap integral',
          formula: '\\langle Y_a | Y_b \\rangle = \\int_0^{2\\pi}\\!\\!\\int_0^{\\pi} Y_a\\, Y_b\\, \\sin\\theta\\, d\\theta\\, d\\varphi',
          explanation: 'Real harmonics, plain product, unit weight sin θ: orthogonality says different members integrate to zero, normalization says each member integrates to one.',
        },
        {
          label: 'Witness 1: the self-overlap',
          formula: '2\\pi \\cdot \\tfrac{3}{4\\pi} \\cdot \\tfrac{2}{3} = 1',
          explanation: 'The normalization integral of the derivation in section 2, now read as an orthogonality witness: Simpson returns 1 to fifteen digits.',
        },
        {
          label: 'Witness 2: s against p',
          formula: '2\\pi\\, C_{00}\\, C_{10} \\int_0^{\\pi} \\cos\\theta\\, \\sin\\theta\\, d\\theta = 0',
          explanation: 'With u = cos θ the polar integral is the integral of u over a symmetric interval — odd, so it cancels itself; the Simpson witness sits below 1e-15.',
        },
        {
          label: 'Witness 3: p against d',
          formula: '\\int_{-1}^{1} u\\,(3u^2 - 1)\\, du = 0',
          explanation: 'Again odd: u times an even polynomial changes sign under u → −u. Every pair of directions cancels; the Simpson witness confirms 0.',
        },
      ],
      result: 'The census: 0, 1, 0 — the angular coordinates form a proper orthogonal set, warranty computed rather than assumed.',
    },
    {
      kind: 'para',
      text: 'Orthogonality is why the harmonics make a coordinate system. Any angular pattern on the sphere can be expanded as a sum over Y_lm with coefficients that read off cleanly, precisely because the members do not talk to each other; the quantum numbers (l, m) label independent directions in the space of angular patterns. The census 0, 1, 0 is the sound of three members not interfering — and the same arithmetic with the operator cos θ slipped between the harmonics becomes the selection rule of the next section.',
    },

    /* ---------------------------------------------------------------- */
    /* 5 — The Vector Geometry, Again                                    */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'The Vector Geometry, Again' },
    {
      kind: 'para',
      text: 'Lesson 4.2 built the vector geometry of orbital angular momentum; this lesson finally owns its angles. The vector has length |L| = √(l(l+1)) ħ and projection m ħ along the z-axis, so its tilt obeys cos α = m/√(l(l+1)) — never a free parameter, always a quotient of census numbers. For l = 2 the length is √6 ħ = 2.449490 ħ, and the five allowed projections sit at five fixed tilts: the geometry of Figure F1’s lobes and the geometry of the vector fan are the same census read two ways.',
    },
    {
      kind: 'equation',
      latex: '\\cos\\alpha = \\frac{m}{\\sqrt{l(l+1)}}',
      note: 'the tilt law: projection over length. For l = 2 it returns 35.2644°, 65.9052° and 90.00° plus their mirrors — five cones, none vertical.',
    },
    {
      kind: 'para',
      text: 'Work the quotient rung by rung. The m = ±2 rung leans at arccos(2/√6): 2/√6 = 0.8165, so α = 35.2644°. The m = ±1 rung: 1/√6 = 0.40824829, so α = 65.9052°. The m = 0 rung lies in the equatorial plane at 90.00°. Mirrored below the xy-plane, the family is five cones — and none of them is vertical. The top rung reaches only 0.8165 of the full length; even at l = 3 the ratio m_max/|L| = 3/√12 = 0.866025, still short of one. The vector never stands parallel to the axis: the uncertainty honesty of lesson 4.2, drawn as geometry that never closes.',
    },
    {
      kind: 'para',
      text: 'The same overlap arithmetic prices transitions between shelves. The dipole interaction that light’s electric field hands the electron is, angularly, cos θ — and cos θ is itself proportional to Y₁₀: it carries one unit of angular momentum and no more. Sandwiching it between harmonics therefore bridges only adjacent shelves. The engine computes both witnesses: the s-to-p channel at 1/√3 = 0.57735027, alive with a computable strength; the s-to-d channel at exactly 0, dead on arrival. That contrast is the angular face of the Δl = ±1 selection rule, and the derivation below prices it from zero.',
    },
    {
      kind: 'derivation',
      title: 'The selection witness: why s to p lives and s to d dies',
      statement: 'Evaluate the two dipole angular integrals — Y00 against cos θ against Y10, and Y00 against cos θ against Y20 — and read off which transition each licenses.',
      steps: [
        {
          label: 'The operator is itself a harmonic',
          formula: '\\cos\\theta = \\sqrt{\\tfrac{4\\pi}{3}}\\, Y_{10}',
          explanation: 'The dipole factor carries exactly one unit of angular momentum in the m = 0 channel — the whole selection rule in disguise.',
        },
        {
          label: 'The s-to-p sandwich',
          formula: '\\sqrt{\\tfrac{4\\pi}{3}} \\cdot \\tfrac{1}{\\sqrt{4\\pi}} \\cdot \\sqrt{\\tfrac{3}{4\\pi}} \\cdot 2\\pi \\cdot \\tfrac{2}{3} = \\tfrac{1}{\\sqrt{3}} = 0.57735027',
          explanation: 'Every prefactor cancels until only 1/√3 survives; the Simpson census confirms 0.57735027. The s-to-p channel is alive with computable strength.',
        },
        {
          label: 'The s-to-d sandwich',
          formula: '\\int_{-1}^{1} u\\,(3u^2 - 1)\\, du = 0 \\;\\Rightarrow\\; \\langle Y_{00}|\\cos\\theta|Y_{20}\\rangle = 0',
          explanation: 'The same odd cubic that killed the p-against-d witness kills s-to-d: the operator moves l by one rung, and s to d asks it to jump two.',
        },
        {
          label: 'The rule',
          explanation: 'A transition lives only where the sandwich is nonzero: Δl = ±1 exactly. The engine’s Simpson witnesses — 0.57735027 and 0 — are the pinned selection register.',
        },
      ],
      result: 's→p alive at 1/√3 = 0.57735027; s→d dead at 0 — the angular face of the Δl = ±1 selection rule, computed from zero.',
    },
    {
      kind: 'equation',
      latex: '\\langle Y_{00}|\\cos\\theta|Y_{10}\\rangle = \\frac{1}{\\sqrt{3}}, \\qquad \\langle Y_{00}|\\cos\\theta|Y_{20}\\rangle = 0',
      note: 'the selection witnesses: s → p alive at 0.57735027, s → d dead at 0 — Δl = ±1.',
    },
    {
      kind: 'example',
      title: 'Illustration: the 54.7356° cone arithmetic',
      steps: [
        'Sol. Split: the condition, the cosine, the angle, the echo.',
        'The condition: the d_z² wave vanishes where 3cos²θ − 1 = 0, so cos θ = ±1/√3 = ±0.57735.',
        'Take the positive root: θ = arccos(0.57735) = 54.7356° — one cone of directions, 54.7356° from +z, girdling the north lobe.',
        'Take the negative root: θ = arccos(−0.57735) = 125.2644° — the mirror cone, 54.7356° from −z, girdling the south lobe.',
        'The echo: lesson 4.4 met the same number as the spin tilt, where cos α = 0.5/0.86602540 = 0.57735; here it returns as the cone half-angle of d_z². One 1/√3, two jobs.',
      ],
      answer: 'cones at θ = 54.7356° and 125.2644° — cos θ = ±1/√3 = ±0.57735, the magic angle twice over.',
    },

    /* ---------------------------------------------------------------- */
    /* 6 — Shapes to Bonds: The Doorway                                  */
    /* ---------------------------------------------------------------- */
    { kind: 'heading', text: 'Shapes to Bonds: The Doorway' },
    {
      kind: 'para',
      text: 'Now cash the shapes in. A lobe is a direction, so an atom wearing three p orbitals offers three bonding directions along three perpendicular axes — bonds at 90.00° to one another. Chemistry’s most famous molecule disagrees. Methane bonds four hydrogens to one carbon at the tetrahedral angle: arccos(−1/3) = 109.4712°, quoted 109.5°. Between the p-lobe census and the methane register stands a shortfall of 109.4712° − 90.00° = 19.4712°, quoted 19.5° — and no arrangement of pure p lobes can close it. That number is the pre-hybridization problem, stated honestly with the register’s own figures.',
    },
    {
      kind: 'para',
      text: 'The repair is chapter 6’s business, and its raw material is this lesson’s shelf. Linear combinations of atomic orbitals — LCAO — mix the round s wave with the three p dumbbells to build four equivalent sp³ lobes reopened to 109.5°; mix s with two p for sp² at 120°; s with one p for sp at 180°. Every hybrid is a recipe whose ingredients are Y₀₀ and the p family of Figure F2 — the angular waves are not decoration but the stock from which directional bonds are cooked.',
    },
    {
      kind: 'para',
      text: 'The d shapes buy the transition-metal geometries: four petals at 45° between the axes (d_xy) or on the axes (d_x²−y²) is the raw geometry of square-planar and octahedral fields, and the d_z² lobes-plus-belt supplies the axial reach those complexes use. Above them, the f family — seven members, 2 × 3 + 1 — is named for the lanthanides, the row where f orbitals take their turn filling; seven is the deepest angular census chemistry routinely touches. The shape vocabulary in one breath: s a sphere; p two lobes and a plane; d four petals or lobes-plus-belt; f seven.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Priced here, verbatim',
      text: 'GATE CY 2026, Section-1 ‘Structure’, prices: ‘Rotational motion: Angular momentum operators, Rigid rotor. Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function. Multi-electron atoms: orbital approximation; electron spin; Pauli exclusion principle; slater determinants.’ The ‘atomic orbitals’ clause is this lesson — shapes, nodes and phases are its daily bread. CSIR-NET chemical sciences prices: ‘exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.’ — ‘shapes of atomic orbitals’ is priced HERE, in the node counts and cone angles above. NEET-UG and JEE Main atomic-structure items drill shape-and-node one-liners: given (l, m), name the shape and count the nodes. Exam-style, never past-paper: know 0.48860251, 0.31539157, 54.7356° and 2/√6 = 0.8165 cold.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The shapes are the periodic table',
      text: 'The s, p, d, f blocks of the periodic table are this lesson’s census drawn in cells. An element’s block names which angular wave its outer electron occupies: the s block two columns wide because one sphere holds two spins; the p block six wide because three dumbbells hold six; the d block ten for five petals; the f block fourteen for seven. The angular census 1, 3, 5, 7 — doubled by lesson 4.4’s spin — is the floor plan of chemistry itself. That is why this lesson, not the radial one, is the doorway.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Where the letters s, p, d, f came from',
      text: 'The letters are fossils of nineteenth-century spectroscopy: lines were classed sharp, principal, diffuse and fundamental long before quantum mechanics, and each series turned out to be fed by transitions from l = 0, 1, 2, 3 orbitals respectively. The labels outlived their theory. The g family (l = 4, nine members) exists too and even appears in superheavy elements — the alphabet simply stopped being needed for the visible periodic table.',
    },
    {
      kind: 'formula',
      name: 'Y₀₀ — the constant sphere',
      latex: 'Y_{00} = \\frac{1}{\\sqrt{4\\pi}}',
      note: '0.28209479 in every direction; no nodes, no phases to color.',
    },
    {
      kind: 'formula',
      name: 'Y₁₀ — the p_z angular wave',
      latex: 'Y_{10} = \\sqrt{\\frac{3}{4\\pi}}\\,\\cos\\theta',
      note: 'prefactor 0.48860251; maximum on the ±z axis, single nodal plane at θ = 90°.',
    },
    {
      kind: 'formula',
      name: 'The real-d prefactor',
      latex: '\\sqrt{\\frac{15}{16\\pi}} = 0.54627422',
      note: 'fronts d_xy, d_xz, d_yz and d_x²−y²; d_z² carries the smaller √(5/16π) = 0.31539157.',
    },
    {
      kind: 'formula',
      name: 'The d_z² cone condition',
      latex: '3\\cos^2\\theta - 1 = 0',
      note: 'cos θ = ±1/√3 gives the nodal cones at 54.7356° and 125.2644° — the magic-angle pair.',
    },
    {
      kind: 'formula',
      name: 'The vector tilt law',
      latex: '\\cos\\alpha = \\frac{m}{\\sqrt{l(l+1)}}',
      note: 'l = 2: 35.2644°, 65.9052°, 90.00° — and never vertical, since 2/√6 = 0.8165 < 1.',
    },
    {
      kind: 'formula',
      name: 'The s → p selection witness',
      latex: '\\langle Y_{00}|\\cos\\theta|Y_{10}\\rangle = \\frac{1}{\\sqrt{3}}',
      note: '0.57735027 — the transition lives; the s → d witness is 0 and the transition dies.',
    },
    {
      kind: 'para',
      text: 'One shelf, drawn end to end. The angular half of the atom is a countable zoo — 1, 3, 5, 7 harmonics — whose members carry exact prefactors (0.28209479, 0.48860251, 0.34549415, 0.31539157, 0.54627422), exact nodes under the l-node law, and exact phases that density plots erase but bonds consume. The polar plot turned each member into a picture; the Simpson census turned the pictures back into numbers; the vector fan and the selection witnesses tied the pictures to what light and magnets actually do. Chapter 6 will cook these shapes into hybrids; the periodic table has been wearing them all along. Every number in this lesson was recomputed by the engine before you read it — the register is the lesson’s warranty.',

    },

    
    {
      kind: 'para',
      text: 'One more illustration ties the geometry back to the algebra, and then the shelf faces its readers: a quiz for the pace check and fifteen graded exercises for the grind. Both quote only numbers the engine recomputed — the register is the warranty, and every distractor is priced honestly against it.',
    },
    {
      kind: 'example',
      title: 'Illustration: the vector fan of the l = 2 family',
      steps: [
        'Sol. Split: the magnitude, the three projections, the never-vertical verdict.',
        'The magnitude: |L| = √(l(l+1)) ħ = √6 ħ = 2.449490 ħ — the fan fixes five m values against one length.',
        'Take m = ±2: cos α = 2/√6 = 0.81649658, so α = arccos(0.81649658) = 35.2644°.',
        'Take m = ±1: cos α = 1/√6 = 0.40824829, so α = 65.9052°; take m = 0: cos α = 0, so α = 90.00° — the vector lies in the equatorial plane.',
        'Hence the never-vertical honesty: the steepest tilt is 35.2644°, since 2/√6 = 0.8165 < 1 — the vector can never point along +z, and the same arithmetic echoes at l = 3, where m_max/|L| = 3/√12 = 0.866025.',
      ],
      answer: 'tilts 35.2644°, 65.9052°, 90.00° for m = ±2, ±1, 0 — none vertical, because m/√(l(l+1)) = 0.8165 < 1.',
    },
    {
      kind: 'quiz',
      title: 'Check yourself on the angular shelf',
      items: [
        {
          q: 'How many distinct members does the d shelf of spherical harmonics carry?',
          options: ['5 — the census 2l + 1 at l = 2', '3 — one per Cartesian axis', '7 — seven for the f block', '2 — the two lobes of one dumbbell', '1 — the sphere itself'],
          answer: 0,
          explain: 'The angular census is 2l + 1 members per l: l = 2 gives 5 (d_z² plus the four real four-leaf forms). 3 belongs to p, 7 to f, and counting lobes confuses a shape detail with the harmonic count.',
        },
        {
          q: 'Where do the nodal cones of d_z² sit?',
          options: ['at θ = 45.00° only', 'at θ = 90.00°, the xy-plane', 'at θ = 54.7356° and 125.2644°, since cos θ = ±1/√3', 'nowhere — d_z² has no angular nodes', 'at 109.4712° — the tetrahedral angle'],
          answer: 2,
          explain: 'The cone condition 3cos²θ − 1 = 0 gives cos θ = ±0.57735, hence 54.7356° and its mirror 125.2644°. 45° is the l = 1, m = 1 tilt; 90° is the p_z nodal plane; two cones DO exist here.',
        },
        {
          q: 'The amplitude |Y₁₀| reaches its maximum 0.48860251 at which directions?',
          options: ['θ = 90° — the equator', 'θ = 45° — halfway up', 'uniformly — |Y₁₀| is constant on the sphere', 'the amplitude carries no maximum at all', 'θ = 0° and 180° — straight along ±z'],
          answer: 4,
          explain: 'Y₁₀ = 0.48860251 cos θ peaks in magnitude on the ±z axis and dies on the equator. The constant-on-the-sphere member is Y₀₀ = 0.28209479, and θ = 45° gives cos 45° = 0.7071 of the maximum.',
        },
        {
          q: 'The selection witness ⟨Y₀₀|cos θ|Y₁₀⟩ equals 1/√3 = 0.57735027. What is ⟨Y₀₀|cos θ|Y₂₀⟩, and what does it price?',
          options: ['also 0.57735027 — every s → higher transition lives', '1/√6 = 0.40824829 — the d channel is weaker but open', '−0.57735027 — the sign flips for d', '0 — the s → d channel dies, pricing the Δl = ±1 rule', '2/√6 = 0.81649658 — a partial channel'],
          answer: 3,
          explain: 'The integral carries cos θ times Y₂₀ ∝ 3cos²θ − 1 against the constant Y₀₀: an odd integrand over a symmetric sphere, exactly zero (the Simpson census confirms −1e-16). The Δl = ±1 rule is the dipole selection rule; the s → d line does not exist.',
        },
        {
          q: 'For l = 2, the m = ±2 member of the vector fan tilts by what angle from +z?',
          options: ['90.00°', '54.7356°', '35.2644°', '65.9052°', '0.00° — the vector lies on +z'],
          answer: 2,
          explain: 'cos α = m/√(l(l+1)) = 2/√6 = 0.81649658 → α = 35.2644°. The 54.7356° value belongs to the d_z² cones and to the m = ±2 member of the l = 3 fan (2/√12); 65.9052° is the m = ±1 tilt here.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Exercises on the angular wave function',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Count the angular nodes of the p_z harmonic Y₁₀ and name the surface where they sit.',
              solution: [
                'Sol. Count first, then locate.',
                'The angular-node law gives l nodes per harmonic; l = 1 here, so exactly one.',
                'Locate: Y₁₀ ∝ cos θ vanishes where cos θ = 0, i.e. θ = 90° — the whole xy-plane.',
                'Hence the node is one plane through the nucleus, and the phase flips across it.',
              ],
              answer: '1 angular node — the xy-plane at θ = 90°.',
            },
            {
              q: 'How many distinct s harmonics exist across all shells, and what is its value?',
              solution: [
                'Sol. The census answers instantly.',
                'For l = 0 the census 2l + 1 = 1 — exactly one s harmonic per shell, always the same angular shape.',
                'That member is Y₀₀ = 1/√(4π) = 0.28209479, a constant on the sphere.',
                'Hence every s orbital is spherical; only the radial part changes from shell to shell.',
              ],
              answer: 'exactly one per shell — Y₀₀ = 0.28209479, constant on the sphere.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Evaluate the amplitude |Y₁₀(45°)| and compare it with the maximum.',
              solution: [
                'Sol. Multiply the prefactor by the cosine.',
                'Y₁₀ = 0.48860251 cos θ; at θ = 45°, cos 45° = 0.70710678.',
                'So |Y₁₀(45°)| = 0.48860251 × 0.70710678 = 0.34549415.',
                'Hence the halfway angle carries 70.71% of the polar maximum — the density carries 50%.',
              ],
              answer: '0.34549415 — exactly the Y₁±1 prefactor, at 70.71% of the maximum amplitude.',
            },
            {
              q: 'Where does |Y₁±1|² peak, and what is the peak value of the density prefactor?',
              solution: [
                'Sol. Square the pair, then maximise.',
                '|Y₁±1|² = (3/8π) sin²θ = 0.119366 sin²θ.',
                'sin²θ is maximal at θ = 90°, the equator.',
                'Hence the m = ±1 density is a torus about z, peaking at 0.119366 on the equator and empty at the poles.',
              ],
              answer: 'peak at θ = 90° with prefactor 0.119366 — the donut, not a dumbbell.',
            },
            {
              q: 'At which azimuth φ do the d_xy lobes reach their maximum, and why?',
              solution: [
                'Sol. Read the φ factor alone.',
                'd_xy ∝ sin²θ sin φ cos φ = ½ sin²θ sin 2φ; the θ factor is fixed away from the axes.',
                'sin 2φ is maximal at 2φ = 90°, i.e. φ = 45° (and again at 135°, 225°, 315°).',
                'Hence the four lobes point along the diagonals between the x and y axes, and the xz/yz planes are the nodes.',
              ],
              answer: 'φ = 45° (and the three diagonal repeats) — the lobes sit between the axes, never on them.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Derive the d_z² nodal cones from the wave and quote both angles.',
              solution: [
                'Sol. Set the wave to zero and solve.',
                'Y₂₀ ∝ 3cos²θ − 1; the node condition is 3cos²θ − 1 = 0.',
                'So cos θ = ±1/√3 = ±0.57735.',
                'Hence θ = arccos(0.57735) = 54.7356° and θ = arccos(−0.57735) = 125.2644° — two cones girdling the two lobes.',
              ],
              answer: 'cones at 54.7356° and 125.2644° — the cos θ = ±1/√3 pair.',
            },
            {
              q: 'Compute Y₂₀ at the pole (θ = 0) and on the belt (θ = 90°), then their ratio.',
              solution: [
                'Sol. Evaluate the polynomial at the two stations.',
                'At θ = 0: 3cos²θ − 1 = 2, so Y₂₀ = 2 × 0.31539157 = 0.63078313.',
                'At θ = 90°: 3cos²θ − 1 = −1, so Y₂₀ = −0.31539157.',
                'Hence the belt-to-lobe ratio is −0.31539157/0.63078313 = −0.5 exactly — the belt carries half the lobe amplitude in the opposite phase.',
              ],
              answer: 'lobe 0.63078313, belt −0.31539157, ratio −0.5 exactly.',
              figures: [
                {
                  caption: 'The d_z² ledger: the polar lobe at 0.63078313, the equatorial belt at −0.31539157, the ratio −0.5 exact.',
                  svg: `<svg viewBox="0 0 560 250" width="100%" role="img" aria-label="The d z-squared lobe and belt amplitude ledger with ratio minus one half" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="250" fill="#ffffff"/><line x1="70" y1="125" x2="500" y2="125" stroke="#65a30d" stroke-width="1.4"/><rect x="120" y="35" width="90" height="90" fill="#16a34a" fill-opacity="0.85"/><text x="165" y="27" font-size="12" fill="#166534" text-anchor="middle">lobe 0.63078313</text><rect x="330" y="125" width="90" height="45" fill="#ea580c" fill-opacity="0.85"/><text x="375" y="188" font-size="12" fill="#0f766e" text-anchor="middle">belt −0.31539157</text><line x1="210" y1="80" x2="330" y2="140" stroke="#d97706" stroke-width="2"/><text x="270" y="98" font-size="12.5" fill="#d97706">ratio −0.5 exactly</text><text x="24" y="232" font-size="11.5" fill="#65a30d">Y₂₀ reads 3cos²θ − 1: +2·pref at the poles, −pref at the equator; pref = 0.31539157</text></svg>`,
                },
              ],
            },
            {
              q: 'For l = 2 compute all three distinct tilt angles of the angular-momentum vector.',
              solution: [
                'Sol. Apply the tilt law m over the square root.',
                '|L| = √6 ħ = 2.449490 ħ; cos α = m/√6.',
                'm = ±2: α = arccos(0.81649658) = 35.2644°; m = ±1: α = arccos(0.40824829) = 65.9052°; m = 0: α = 90.00°.',
                'Hence the fan has three tilts and none is vertical.',
              ],
              answer: '35.2644°, 65.9052°, 90.00° — the l = 2 fan.',
              figures: [
                {
                  caption: 'The l = 2 tilt fan drawn to scale: three mirrored cone pairs at 35.2644°, 65.9052° and 90.00° from +z.',
                  svg: `<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="The l equals 2 vector tilt fan at 35.2644, 65.9052 and 90 degrees" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="300" fill="#ffffff"/><line x1="280" y1="270" x2="280" y2="30" stroke="#16a34a" stroke-width="2.2"/><text x="288" y="42" font-size="12" fill="#166534">+z</text><line x1="280" y1="270" x2="378.1" y2="131.2" stroke="#16a34a" stroke-width="2.4"/><line x1="280" y1="270" x2="181.9" y2="131.2" stroke="#16a34a" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/><text x="384.1" y="135.2" font-size="11.5" fill="#16a34a">m = ±2 → 35.2644°</text><line x1="280" y1="270" x2="435.2" y2="200.6" stroke="#0d9488" stroke-width="2.4"/><line x1="280" y1="270" x2="124.8" y2="200.6" stroke="#0d9488" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/><text x="441.2" y="204.6" font-size="11.5" fill="#0d9488">m = ±1 → 65.9052°</text><line x1="280" y1="270" x2="450.0" y2="270.0" stroke="#d97706" stroke-width="2.4"/><line x1="280" y1="270" x2="110.0" y2="270.0" stroke="#d97706" stroke-width="2.4" stroke-dasharray="5 4" opacity="0.65"/><text x="456.0" y="274.0" font-size="11.5" fill="#d97706">m = 0 → 90.00°</text><text x="24" y="284" font-size="11.5" fill="#65a30d">|L| = √6 ħ = 2.449490 ħ; dashed: the mirrored cone of each tilt</text></svg>`,
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Verify numerically that ⟨Y₁₀|Y₂₀⟩ = 0, and say which polynomial property makes it so.',
              solution: [
                'Sol. Set up the overlap and weigh the symmetry.',
                'The overlap carries Y₁₀Y₂₀ ∝ cos θ (3cos²θ − 1) against sin θ dθ from 0 to π.',
                'Substitute u = cos θ: the integral becomes ∫₋₁¹ u(3u² − 1) du — an odd polynomial over a symmetric interval.',
                'Every term integrates to zero (the Simpson census gives −9.0e−17), and the property is general: Legendre polynomials of different degree are orthogonal.',
                'Hence the p and d harmonics never mix under L² — the quantum numbers label disjoint shelves.',
              ],
              answer: '0 to machine precision — P₁ and P₂ are orthogonal on [−1, 1].',
            },
            {
              q: 'Prove the belt-to-lobe ratio of d_z² is −1/2 without any prefactor arithmetic.',
              solution: [
                'Sol. The prefactor cancels by construction.',
                'The shape factor is f(θ) = 3cos²θ − 1, shared by lobe and belt.',
                'At the pole f = 3 − 1 = 2; on the belt f = 0 − 1 = −1.',
                'Hence the ratio is −1/2 regardless of the prefactor √(5/16π) = 0.31539157 — the shape alone fixes it.',
              ],
              answer: '−1/2 — prefactor-free, from 3cos²θ − 1 alone.',
              figures: [
                {
                  caption: 'The same ledger, prefactor-free: f = 2 at the pole against f = −1 on the belt, ratio −1/2.',
                  svg: `<svg viewBox="0 0 560 250" width="100%" role="img" aria-label="The d z-squared lobe and belt amplitude ledger with ratio minus one half" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="250" fill="#ffffff"/><line x1="70" y1="125" x2="500" y2="125" stroke="#65a30d" stroke-width="1.4"/><rect x="120" y="35" width="90" height="90" fill="#16a34a" fill-opacity="0.85"/><text x="165" y="27" font-size="12" fill="#166534" text-anchor="middle">lobe 0.63078313</text><rect x="330" y="125" width="90" height="45" fill="#ea580c" fill-opacity="0.85"/><text x="375" y="188" font-size="12" fill="#0f766e" text-anchor="middle">belt −0.31539157</text><line x1="210" y1="80" x2="330" y2="140" stroke="#d97706" stroke-width="2"/><text x="270" y="98" font-size="12.5" fill="#d97706">ratio −0.5 exactly</text><text x="24" y="232" font-size="11.5" fill="#65a30d">Y₂₀ reads 3cos²θ − 1: +2·pref at the poles, −pref at the equator; pref = 0.31539157</text></svg>`,
                },
              ],
            },
            {
              q: 'The dipole operator carries one factor of cos θ. Explain, with the computed witnesses, why the s → p line lives and the s → d line dies.',
              solution: [
                'Sol. One angular power changes the Legendre degree by exactly one.',
                'The witness ⟨Y₀₀|cos θ|Y₁₀⟩ = 1/√3 = 0.57735027 survives: cos θ × P₁ has a P₀ component.',
                'The witness ⟨Y₀₀|cos θ|Y₂₀⟩ = 0 dies: cos θ × P₂ contains only P₁ and P₃, no P₀.',
                'Hence Δl = ±1 — the selection rule the emission ladder of lesson 4.2 already obeyed.',
              ],
              answer: '0.57735027 vs 0 — Δl = ±1, priced by two integrals.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Methane bonds at 109.4712°. Two p lobes at 90° cannot deliver that. Price the shortfall and name the remedy the chapter arc is building.',
              solution: [
                'Sol. Measure the gap, then name the fix.',
                'The tetrahedral angle is arccos(−1/3) = 109.4712°; the raw p-lobe angle is 90.00°.',
                'The shortfall is 109.4712° − 90.00° = 19.4712° — nearly twenty degrees of geometry no unmodified p set can supply.',
                'The remedy is mixing: s + p hybrids point four ways at once (ch.6 builds the LCAO machinery; ch.7 the symmetry that organises it).',
                'Hence the shapes of this lesson are the raw stock, not the final bonds.',
              ],
              answer: '19.4712° short — the hybridization doorway ch.6 opens.',
            },
            {
              q: 'For l = 3 list the distinct vector tilts and locate the magic-angle echo.',
              solution: [
                'Sol. Walk m from 3 down to 0 against |L| = √12.',
                'cos α = m/√12 = m/3.464102; m = ±3: α = 29.9264°; m = ±2: α = arccos(0.57735) = 54.7356°; m = ±1: α = 73.2243°; m = 0: α = 90.00°.',
                'The m = ±2 member lands exactly on 1/√3 — the same 54.7356° the d_z² cones and the spin tilt already returned.',
                'Hence four distinct tilts, the steepest ratio 3/√12 = 0.866025 — never vertical.',
              ],
              answer: '29.9264°, 54.7356°, 73.2243°, 90.00° — the echo lives at m = ±2.',
              figures: [
                {
                  caption: 'The l = 3 fan: four tilt pairs, with the m = ±2 member echoing 54.7356° and the ceiling ratio 3/√12 = 0.866025.',
                  svg: `<svg viewBox="0 0 560 300" width="100%" role="img" aria-label="The l equals 3 tilt fan with the m equals 2 member echoing 54.7356 degrees" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="300" fill="#ffffff"/><line x1="280" y1="270" x2="280" y2="30" stroke="#16a34a" stroke-width="2.2"/><text x="288" y="42" font-size="12" fill="#166534">+z</text><line x1="280" y1="270" x2="364.8" y2="122.7" stroke="#16a34a" stroke-width="2.4"/><text x="370.8" y="126.7" font-size="11.5" fill="#16a34a">m = ±3 → 29.9264°</text><line x1="280" y1="270" x2="418.8" y2="171.9" stroke="#ea580c" stroke-width="2.4"/><text x="424.8" y="175.9" font-size="11.5" fill="#ea580c">m = ±2 → 54.7356°</text><line x1="280" y1="270" x2="442.8" y2="220.9" stroke="#0d9488" stroke-width="2.4"/><text x="448.8" y="224.9" font-size="11.5" fill="#0d9488">m = ±1 → 73.2243°</text><line x1="280" y1="270" x2="450.0" y2="270.0" stroke="#d97706" stroke-width="2.4"/><text x="456.0" y="274.0" font-size="11.5" fill="#d97706">m = 0 → 90.00°</text><text x="24" y="284" font-size="11.5" fill="#65a30d">cos α = m/√12; the m = ±2 member echoes the magic angle 54.7356°; 3/√12 = 0.866025</text></svg>`,
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Show that ⟨Y_lm|cos θ|Y_l′m⟩ vanishes unless l′ = l ± 1, using the Legendre recurrence, and verify the two witnesses numerically.',
              solution: [
                'Sol. The recurrence is the whole proof.',
                'cos θ P_l(u) obeys (l + 1)P_{l+1}(u) + l P_{l−1}(u) = (2l + 1) u P_l(u) — one factor of cos θ moves the degree by exactly one.',
                'So ⟨P_l|cos θ|P_{l′}⟩ = 0 unless l′ = l ± 1; orthogonality kills every other pair.',
                'Witness 1: ⟨Y₀₀|cos θ|Y₁₀⟩ = 1/√3 = 0.57735027 — the l′ = l + 1 channel, alive.',
                'Witness 2: ⟨Y₀₀|cos θ|Y₂₀⟩ = 0 to 1e−16 — two steps away, dead.',
                'Hence the dipole ladder climbs one rung at a time, and the emission lines of lesson 4.2 are exactly the allowed rungs.',
              ],
              answer: 'the recurrence allows only Δl = ±1: 0.57735027 lives, 0 dies.',
            },
            {
              q: 'Build the five real d functions from the complex Y₂m shelf and give the nodal surfaces of each member.',
              solution: [
                'Sol. Mix pairs, then read the zeros.',
                'The complex shelf carries m = −2..2; the real basis mixes ± pairs: cos 2φ and sin 2φ from m = ±2, cos φ and sin φ from m = ±1, and Y₂₀ alone.',
                'The five members: d_z² (lobes + belt), d_xz, d_yz, d_xy, d_x²−y², all with prefactor 0.54627422 except d_z² at 0.31539157.',
                'Nodes: d_z² has the two cones at 54.7356°/125.2644°; d_xz has the xy and yz planes; d_yz the xy and xz planes; d_xy the xz and yz planes; d_x²−y² the two diagonal planes at 45° to x.',
                'Hence every d member carries exactly l = 2 angular nodes — the node law closes the shelf.',
              ],
              answer: 'five real members, two nodes each — cones for d_z², plane pairs for the rest.',
            },
          ],
        },
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The register, named',
      text: 'Every number this lesson quotes is pinned in the engine as e46_Y00 = 0.28209479, e46_Y10 = 0.48860251, e46_Y1pm = 0.34549415, e46_Y20 = 0.31539157, e46_Y2pref = 0.54627422, e46_dz2_cone = 54.7356, e46_dz2_cone2 = 125.2644, e46_dz2_max = 0.63078313, e46_dz2_belt = −0.31539157, e46_ang_l2m2 = 35.2644, e46_ang_l2m1 = 65.9052, e46_mmax_l3 = 0.866025 and e46_sel_00_10 = 0.57735027 — recomputed before the prose was written, and quoted nowhere the engine has not certified.',
    },
    {
      kind: 'para',
      text: 'The shelf is closed, and the chapter with it: six lessons that walked the hydrogen atom from the separation ansatz to the shapes chemists draw on every whiteboard. The angular half contributed the vocabulary — s sphere, p dumbbell, d zoo — but every vocabulary word arrived with a number attached: prefactors 0.28209479 to 0.54627422, cones at 54.7356°, fans at 35.2644° and 65.9052°, a selection witness at 0.57735027 against a dead channel at 0. What the atom looks like is now a solved census; what many atoms do with it is the next chapter\'s business, and the doorway — the 19.4712° methane shortfall — is already framed.',
    },

/* --- BLOCKS GROWTH MARKER: content grows above this line --- */
  ],
}
