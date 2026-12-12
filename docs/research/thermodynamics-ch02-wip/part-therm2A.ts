import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * SEAT A — lesson 2.1 'Work and Heat as Path Functions'
 * Thermodynamics ch.2 'The First Law for Closed Systems'
 * (EXAM-GAP LANE RUN 16, the ALL-SUBJECTS rotation slot 7:
 * engineering/thermodynamics — second visit; ch.1 closed COMPLETE
 * in run 7 with three lessons).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py (50/50
 * GREEN, run BEFORE any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 (gate2026.iitg.ac.in,
 * ME_2026_Syllabus.pdf, the Thermodynamics line transcribed verbatim)
 * and the NCEES FE Mechanical CBT specs (ncees.org, item 11
 * 'Thermodynamics', topics B/C); the air ideal-gas constant from the
 * Cengel Table A-2 bank (R = 0.2870 kJ/kg·K); the Joule history from
 * the 1849 'On the Mechanical Equivalent of Heat' bank (Phil. Trans.
 * 140 (1850) pp. 61-82). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 *
 * This seat owns the therm2A-prefixed helpers and the c2A palette; the
 * sibling lesson's seat owns its own B-prefixed namespace — helpers here
 * are globally unique within the assembled chapter file (no bare names).
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette — the DLD slate 11-hex set ONLY (byte law)           */
/* ------------------------------------------------------------------ */
const c2A = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f2A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm2A SVG helpers (plain text only — no $, minus is U+2212,       */
/* powers are Unicode superscripts, never a caret)                     */
/* ------------------------------------------------------------------ */
const therm2ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2A(x)}" y="${r2A(y)}" font-family="${f2A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm2ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r2A(x1)}" y1="${r2A(y1)}" x2="${r2A(x2)}" y2="${r2A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm2ADot = (x: number, y: number, color = c2A.ink, r = 4): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="${r}" fill="${color}"/>`

const therm2ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm2ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2A(x)}" y="${r2A(y)}" width="${r2A(w)}" height="${r2A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm2AArrow = (x1: number, y1: number, x2: number, y2: number, color = c2A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm2ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2A(x2)},${r2A(y2)} ${r2A(bx + px * 4.5)},${r2A(by + py * 4.5)} ${r2A(bx - px * 4.5)},${r2A(by - py * 4.5)}" fill="${color}"/>`
}

const therm2ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* number badge (dark ink on a light disc, semantic ring) and a
   computed-width pill (label >= 10 units) */
const therm2ABadge = (x: number, y: number, label: string, ring: string): string =>
  `<circle cx="${r2A(x)}" cy="${r2A(y)}" r="11.5" fill="${c2A.white}" stroke="${ring}" stroke-width="2"/>` +
  therm2ATxt(x, y + 4.2, label, 11.5, c2A.ink, 'middle', '700')

const therm2APill = (cx: number, cy: number, label: string, stroke: string, fill = c2A.white, ink = c2A.ink, size = 10): string => {
  const w = Math.round(label.length * size * 0.6 + 18)
  const h = Math.round(size * 1.9)
  return therm2ARrect(cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.8) +
    therm2ATxt(cx, cy + size * 0.36, label, size, ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the piston-cylinder boundary-work machine + the P-V strip */
const therm2AFig1 = (o: { aria: string }): string => {
  const W = 760, H = 400
  const p: string[] = []
  p.push(therm2ATxt(380, 24, 'boundary work: the gas pushes the piston through ds — every slice P dV is one strip of the area', 13.5, c2A.ink, 'middle', '700'))
  /* left panel — the device */
  p.push(therm2ATxt(196, 52, 'THE DEVICE', 12, c2A.tealInk, 'middle', '700'))
  p.push(therm2ARect(80, 64, 12, 246, c2A.panel, c2A.ink, 2.2))
  p.push(therm2ARect(300, 64, 12, 246, c2A.panel, c2A.ink, 2.2))
  /* the displaced strip: old piston line (dashed) to current piston top */
  p.push(therm2ARect(92, 170, 208, 26, c2A.panel, c2A.amber, 1.8))
  p.push(therm2ALine(92, 170, 300, 170, c2A.amber, 1.6, '5 3'))
  /* the piston slab */
  p.push(therm2ARect(92, 196, 208, 26, c2A.panel2, c2A.green, 2.4))
  p.push(therm2ALine(92, 209, 300, 209, c2A.green, 1.4))
  /* load arrow on the piston */
  p.push(therm2AArrow(196, 116, 196, 192, c2A.orange, 2.6))
  p.push(therm2ATxt(196, 94, 'the load', 11.5, c2A.orange, 'middle', '700'))
  p.push(therm2ATxt(196, 110, '(weight + atmosphere)', 10.5, c2A.orange, 'middle'))
  /* the gas region (the system) */
  p.push(therm2ARect(92, 222, 208, 88, c2A.paper, 'none', 0))
  p.push(therm2ARect(92, 222, 208, 88, 'none', c2A.red, 2.4))
  for (const [dx, dy] of [[112, 244], [140, 258], [168, 240], [196, 262], [224, 246], [252, 258], [278, 244], [122, 288], [158, 296], [196, 290], [234, 294], [270, 286]] as Array<[number, number]>) p.push(therm2ADot(dx, dy, c2A.teal, 3))
  p.push(therm2ATxt(196, 232, 'gas at pressure P — the system', 11.5, c2A.tealInk, 'middle', '700'))
  /* strip label + displacement callout */
  p.push(therm2ALine(300, 183, 336, 183, c2A.amber, 1.4))
  p.push(therm2ATxt(340, 187, 'the strip dV = A·ds', 11, c2A.amber, 'start', '700'))
  p.push(therm2AArrow(64, 170, 64, 196, c2A.amber, 2))
  p.push(therm2ATxt(56, 209, 'ds', 11, c2A.amber, 'end', '700'))
  p.push(therm2AArrow(92, 330, 300, 330, c2A.teal, 2.4))
  p.push(therm2ATxt(196, 352, 'the piston sweeps ds; the volume grows dV = A·ds', 11.5, c2A.tealInk, 'middle'))
  p.push(therm2ATxt(196, 374, 'the boundary (red) rides with the piston: mass stays, work crosses', 11, c2A.mid, 'middle'))
  /* right panel — the P-V plot with its strip */
  p.push(therm2ATxt(565, 52, 'THE PLOT OF THE SAME STORY', 12, c2A.tealInk, 'middle', '700'))
  p.push(therm2AArrow(410, 320, 730, 320, c2A.ink, 1.8))
  p.push(therm2AArrow(410, 320, 410, 76, c2A.ink, 1.8))
  p.push(therm2ATxt(738, 324, 'V', 12, c2A.ink, 'end', '700'))
  p.push(therm2ATxt(400, 72, 'P', 12, c2A.ink, 'end', '700'))
  p.push(`<path d="M 428 148 C 490 176, 580 216, 716 268" fill="none" stroke="${c2A.ink}" stroke-width="2.6"/>`)
  p.push(therm2ARect(560, 208, 14, 112, c2A.panel, c2A.amber, 1.6))
  p.push(therm2ALine(574, 208, 596, 196, c2A.amber, 1.4))
  p.push(therm2ATxt(600, 194, 'the strip P dV', 11, c2A.amber, 'start', '700'))
  p.push(therm2ATxt(570, 344, 'the whole work = the area under the curve', 11.5, c2A.ink, 'middle', '700'))
  p.push(therm2ATxt(570, 366, 'one piston position, one point on the curve', 11, c2A.mid, 'middle'))
  return therm2ASvg(W, H, o.aria, p)
}

/* Fig 2 — the path-dependence census: one pair of states, three works */
const therm2AFig2 = (o: { aria: string }): string => {
  const W = 760, H = 470
  const p: string[] = []
  p.push(therm2ATxt(400, 24, 'one pair of states, three works: the path-dependence census', 13.5, c2A.ink, 'middle', '700'))
  /* axes */
  p.push(therm2AArrow(110, 400, 700, 400, c2A.ink, 1.8))
  p.push(therm2AArrow(110, 400, 110, 70, c2A.ink, 1.8))
  p.push(therm2ATxt(706, 404, 'V (m³)', 11.5, c2A.ink, 'end', '700'))
  p.push(therm2ATxt(104, 62, 'P (kPa)', 11.5, c2A.ink, 'end', '700'))
  /* tick labels */
  p.push(therm2ATxt(102, 120, '400', 10.5, c2A.mid, 'end'))
  p.push(therm2ATxt(102, 333, '100', 10.5, c2A.mid, 'end'))
  p.push(therm2ATxt(250, 416, '0.02', 10.5, c2A.mid, 'middle'))
  p.push(therm2ATxt(530, 416, '0.06', 10.5, c2A.mid, 'middle'))
  /* state 1 (400 kPa, 0.02) -> (250, 115.6); state 2 (100 kPa, 0.06) -> (530, 328.9) */
  p.push(therm2ADot(250, 115.6, c2A.green, 6))
  p.push(therm2ATxt(250, 92, 'state 1: 400 kPa, 0.02 m³', 11.5, c2A.ink, 'middle', '700'))
  p.push(therm2ADot(530, 328.9, c2A.teal, 6))
  p.push(therm2ATxt(540, 345, 'state 2: 100 kPa, 0.06 m³', 11.5, c2A.ink, 'start', '700'))
  /* path B area outline (const-P first at 400, then const-V) */
  p.push(`<rect x="250" y="115.6" width="280" height="284.4" fill="none" stroke="${c2A.amber}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  /* path C area outline (const-V first, then const-P at 100) */
  p.push(`<rect x="250" y="328.9" width="280" height="71.1" fill="none" stroke="${c2A.green}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  /* path B strokes */
  p.push(therm2ALine(250, 115.6, 530, 115.6, c2A.amber, 2.8))
  p.push(therm2ALine(530, 115.6, 530, 328.9, c2A.amber, 2.8))
  /* path C strokes */
  p.push(therm2ALine(250, 115.6, 250, 328.9, c2A.green, 2.8))
  p.push(therm2ALine(250, 328.9, 530, 328.9, c2A.green, 2.8))
  /* path A: the smooth isotherm-like ride */
  p.push(`<path d="M 250 115.6 C 320 262, 430 306, 530 328.9" fill="none" stroke="${c2A.orange}" stroke-width="2.8"/>`)
  /* path letters — routes explained in the legend lines below */
  p.push(therm2ATxt(395, 106, 'B', 13, c2A.amber, 'middle', '700'))
  p.push(therm2ATxt(238, 222, 'C', 13, c2A.green, 'middle', '700'))
  p.push(therm2ATxt(300, 175, 'A', 13, c2A.orange, 'middle', '700'))
  /* work pills */
  p.push(therm2APill(320, 290, 'W_B = 16.0 kJ', c2A.amber, c2A.white, c2A.ink, 11))
  p.push(therm2APill(390, 364, 'W_C = 4.0 kJ', c2A.green, c2A.white, c2A.ink, 11))
  p.push(therm2APill(600, 285, 'W_A = 8.79 kJ', c2A.orange, c2A.white, c2A.ink, 11))
  /* legend + ranking lines */
  p.push(therm2ATxt(400, 430, 'the letters sit on their roads — B rides the top, A sags smoothly, C hugs the bottom', 12, c2A.tealInk, 'middle'))
  p.push(therm2ATxt(400, 452, '16.0 > 8.79 > 4.0 — three different works between the same two states: work is a path function', 12.5, c2A.ink, 'middle', '700'))
  return therm2ASvg(W, H, o.aria, p)
}

/* Fig 3 — the polytropic dial: P V to the power n = C through one common state */
const therm2AFig3 = (o: { aria: string }): string => {
  const W = 760, H = 430
  const p: string[] = []
  p.push(therm2ATxt(380, 24, 'the polytropic dial: P Vⁿ = C through one common state — n sets how the pressure rides', 13.5, c2A.ink, 'middle', '700'))
  /* legend row */
  const legend: Array<[string, string]> = [
    ['n = 0', c2A.teal], ['n = 1', c2A.ink], ['n = 1.3', c2A.orange], ['n = 1.4', c2A.red], ['n → ∞', c2A.green],
  ]
  legend.forEach(([lab, col], i) => {
    const x = 118 + i * 122
    p.push(therm2ALine(x, 50, x + 26, 50, col, 3))
    p.push(therm2ATxt(x + 32, 54, lab, 10.5, c2A.tealInk, 'start', '700'))
  })
  /* axes */
  p.push(therm2AArrow(110, 370, 700, 370, c2A.ink, 1.8))
  p.push(therm2AArrow(110, 370, 110, 84, c2A.ink, 1.8))
  p.push(therm2ATxt(706, 374, 'V', 11.5, c2A.ink, 'end', '700'))
  p.push(therm2ATxt(104, 80, 'P', 11.5, c2A.ink, 'end', '700'))
  /* curves through the common state (v0 = 0.05 m³, P0 = 300 kPa) */
  const xOf = (v: number) => 110 + v * 4800
  const yOf = (P: number) => 370 - P * 0.4
  const v0 = 0.05, P0 = 300
  /* n = 0: horizontal */
  p.push(therm2ALine(115, yOf(P0), 686, yOf(P0), c2A.teal, 2.6))
  /* n = 1, 1.3, 1.4 sampled polylines */
  for (const nn of [1, 1.3, 1.4]) {
    const col = nn === 1 ? c2A.ink : nn === 1.3 ? c2A.orange : c2A.red
    const pts: string[] = []
    for (let i = 0; i <= 60; i++) {
      const v = 0.022 + (i / 60) * (0.128 - 0.022)
      const P = P0 * (v0 / v) ** nn
      if (P <= 640) pts.push(`${r2A(xOf(v))},${r2A(yOf(P))}`)
    }
    p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.4"/>`)
  }
  /* n -> infinity: vertical */
  p.push(therm2ALine(xOf(v0), yOf(640), xOf(v0), 370, c2A.green, 2.6))
  p.push(therm2ATxt(xOf(v0), 400, 'n → ∞ pins V (constant volume)', 10.5, c2A.green, 'middle', '700'))
  /* the common state */
  p.push(therm2ADot(xOf(v0), yOf(P0), c2A.ink, 5.5))
  p.push(therm2ALine(350, 258, 342, 288, c2A.sep, 1.4))
  p.push(therm2ATxt(338, 300, 'the common state', 10.5, c2A.ink, 'end', '700'))
  /* reading aids */
  p.push(therm2ATxt(160, 236, 'n = 0 holds P flat', 10.5, c2A.teal, 'start'))
  p.push(therm2ATxt(620, 352, 'steeper n hugs the V axis: the pressure climbs', 10.5, c2A.tealInk, 'end'))
  return therm2ASvg(W, H, o.aria, p)
}

/* Fig 4 — Joule's paddle wheel: two falling masses stir insulated water */
const therm2AFig4 = (o: { aria: string }): string => {
  const W = 760, H = 430
  const p: string[] = []
  p.push(therm2ATxt(380, 24, 'Joule\u2019s paddle wheel: two falling masses stir insulated water — work arrives as temperature', 13.5, c2A.ink, 'middle', '700'))
  /* drums, ropes, pulleys, masses */
  p.push(therm2ADot(380, 46, c2A.ink, 9))
  p.push(`<circle cx="240" cy="60" r="13" fill="${c2A.white}" stroke="${c2A.ink}" stroke-width="2.2"/>`)
  p.push(`<circle cx="520" cy="60" r="13" fill="${c2A.white}" stroke="${c2A.ink}" stroke-width="2.2"/>`)
  p.push(therm2ALine(240, 74, 240, 200, c2A.sep, 1.8))
  p.push(therm2ALine(520, 74, 520, 176, c2A.sep, 1.8))
  p.push(therm2ALine(253, 60, 371, 47, c2A.sep, 1.8))
  p.push(therm2ALine(507, 60, 389, 47, c2A.sep, 1.8))
  /* the two masses at different heights: one still high, one fallen 2.00 m */
  p.push(therm2ARect(222, 200, 36, 46, c2A.panel, c2A.ink, 2))
  p.push(therm2ATxt(240, 228, '5.0 kg', 11, c2A.ink, 'middle', '700'))
  p.push(therm2ARect(502, 176, 36, 46, c2A.panel, c2A.ink, 2))
  p.push(therm2ATxt(520, 204, '5.0 kg', 11, c2A.ink, 'middle', '700'))
  /* the fall annotation */
  p.push(therm2ALine(240, 246, 240, 320, c2A.amber, 1.6, '4 3'))
  p.push(therm2ATxt(226, 288, '2.00 m', 11, c2A.amber, 'end', '700'))
  p.push(therm2AArrow(520, 226, 520, 266, c2A.amber, 2.2))
  p.push(therm2ATxt(538, 244, 'the weights fall', 11, c2A.amber, 'start', '700'))
  p.push(therm2ATxt(538, 262, 'W = 98.1 J in', 11, c2A.amber, 'start', '700'))
  /* the insulated vessel */
  p.push(`<rect x="272" y="112" width="216" height="166" fill="none" stroke="${c2A.sep}" stroke-width="1.8" stroke-dasharray="6 4"/>`)
  p.push(therm2ARect(280, 120, 200, 150, c2A.paper, c2A.ink, 2.4))
  p.push(therm2ALine(288, 140, 472, 140, c2A.teal, 1.6, '4 3'))
  p.push(therm2ATxt(490, 98, 'insulation', 11, c2A.mid, 'end'))
  p.push(therm2ALine(496, 102, 486, 118, c2A.sep, 1.4))
  p.push(therm2ATxt(468, 133, 'water level', 10.5, c2A.teal, 'end'))
  /* the shaft and the stirring paddle */
  p.push(therm2ALine(380, 55, 380, 128, c2A.ink, 2.6))
  p.push(therm2ARect(376, 128, 8, 84, c2A.ink, 'none', 0))
  p.push(therm2ARect(356, 150, 20, 7, c2A.ink, 'none', 0))
  p.push(therm2ARect(384, 150, 20, 7, c2A.ink, 'none', 0))
  p.push(therm2ARect(356, 180, 20, 7, c2A.ink, 'none', 0))
  p.push(therm2ARect(384, 180, 20, 7, c2A.ink, 'none', 0))
  /* stationary vanes fixed to the vessel walls */
  p.push(therm2ARect(300, 165, 22, 7, c2A.sep, c2A.tealInk, 1.4))
  p.push(therm2ARect(438, 165, 22, 7, c2A.sep, c2A.tealInk, 1.4))
  p.push(therm2ATxt(380, 226, 'water (0.400 kg)', 11, c2A.tealInk, 'middle', '700'))
  p.push(therm2ATxt(449, 186, 'stationary vanes', 10.5, c2A.tealInk, 'middle'))
  p.push(therm2ATxt(368, 74, 'the paddle shaft', 10.5, c2A.tealInk, 'end'))
  /* the outcome */
  p.push(therm2ATxt(380, 302, 'the water warms: ΔT = 0.0586 K — measurable', 12, c2A.amber, 'middle', '700'))
  p.push(therm2ATxt(380, 348, 'work crosses as shaft stirring — no heat flows, yet the temperature rises', 12.5, c2A.ink, 'middle', '700'))
  p.push(therm2ATxt(380, 374, 'the caloric fluid — heat as a substance flowing between bodies — cannot explain this vessel', 11.5, c2A.mid, 'middle'))
  p.push(therm2ATxt(380, 404, 'Joule 1849: 772.692 ft·lbf per Btu — within 0.7% of the modern 778.169', 11.5, c2A.tealInk, 'middle'))
  return therm2ASvg(W, H, o.aria, p)
}

/* Fig 5 — the sign convention: Q in is +, W out is + */
const therm2AFig5 = (o: { aria: string }): string => {
  const W = 680, H = 330
  const p: string[] = []
  p.push(therm2ATxt(340, 24, 'the sign convention this book runs: heat IN is +, work OUT is +', 13.5, c2A.ink, 'middle', '700'))
  /* the system box */
  p.push(therm2ARect(240, 110, 200, 110, c2A.white, c2A.green, 2.6))
  p.push(therm2ATxt(340, 158, 'THE SYSTEM', 13, c2A.ink, 'middle', '700'))
  p.push(therm2ATxt(340, 180, 'the working fluid inside the boundary', 10.5, c2A.mid, 'middle'))
  p.push(therm2ATxt(150, 86, 'the boundary', 11, c2A.teal, 'middle', '700'))
  p.push(therm2ALine(216, 108, 178, 92, c2A.sep, 1.4))
  /* positive transfers */
  p.push(therm2AArrow(100, 165, 232, 165, c2A.amber, 3))
  p.push(therm2ATxt(150, 142, 'Q > 0 — heat IN', 12, c2A.amber, 'middle', '700'))
  p.push(therm2AArrow(448, 165, 580, 165, c2A.orange, 3))
  p.push(therm2ATxt(514, 142, 'W > 0 — work OUT', 12, c2A.orange, 'middle', '700'))
  /* negative transfers (dashed) */
  p.push(therm2AArrow(232, 205, 100, 205, c2A.red, 2.2, '5 3'))
  p.push(therm2ATxt(150, 232, 'Q < 0 — heat OUT', 10.5, c2A.red, 'middle'))
  p.push(therm2AArrow(580, 205, 448, 205, c2A.red, 2.2, '5 3'))
  p.push(therm2ATxt(514, 232, 'W < 0 — work IN', 10.5, c2A.red, 'middle'))
  /* the reading */
  p.push(therm2ATxt(340, 282, 'ΔU = Q − W — the balance this convention feeds (lesson 2.2 runs it)', 12.5, c2A.ink, 'middle', '700'))
  return therm2ASvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the path census on one plot: the two rectangles, B vs C */
const therm2ASolPaths = (o: { aria: string }): string => {
  const W = 720, H = 400
  const p: string[] = []
  p.push(therm2ATxt(360, 24, 'why B beats C by 12.0 kJ: the upper rectangle rides the higher pressure', 13.5, c2A.ink, 'middle', '700'))
  p.push(therm2AArrow(90, 330, 650, 330, c2A.ink, 1.8))
  p.push(therm2AArrow(90, 330, 90, 80, c2A.ink, 1.8))
  p.push(therm2ATxt(656, 334, 'V', 11.5, c2A.ink, 'end', '700'))
  p.push(therm2ATxt(84, 72, 'P', 11.5, c2A.ink, 'end', '700'))
  p.push(therm2ATxt(82, 94, '400', 10.5, c2A.mid, 'end'))
  p.push(therm2ATxt(82, 274, '100', 10.5, c2A.mid, 'end'))
  p.push(therm2ATxt(230, 348, '0.02', 10.5, c2A.mid, 'middle'))
  p.push(therm2ATxt(510, 348, '0.06', 10.5, c2A.mid, 'middle'))
  /* area outlines */
  p.push(`<rect x="230" y="90" width="280" height="240" fill="none" stroke="${c2A.amber}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  p.push(`<rect x="230" y="270" width="280" height="60" fill="none" stroke="${c2A.green}" stroke-width="1.6" stroke-dasharray="5 4"/>`)
  /* path B: right at 400, then down */
  p.push(therm2ALine(230, 90, 510, 90, c2A.amber, 2.8))
  p.push(therm2ALine(510, 90, 510, 270, c2A.amber, 2.8))
  /* path C: down at fixed V, then right at 100 */
  p.push(therm2ALine(230, 90, 230, 270, c2A.green, 2.8))
  p.push(therm2ALine(230, 270, 510, 270, c2A.green, 2.8))
  /* states */
  p.push(therm2ADot(230, 90, c2A.green, 5.5))
  p.push(therm2ATxt(230, 74, 'state 1', 11, c2A.ink, 'middle', '700'))
  p.push(therm2ADot(510, 270, c2A.teal, 5.5))
  p.push(therm2ATxt(534, 262, 'state 2', 11, c2A.ink, 'start', '700'))
  /* the two works */
  p.push(therm2APill(370, 180, 'W_B = 16.0 kJ', c2A.amber, c2A.white, c2A.ink, 11.5))
  p.push(therm2APill(370, 300, 'W_C = 4.0 kJ', c2A.green, c2A.white, c2A.ink, 11.5))
  p.push(therm2ATxt(370, 374, 'W_B − W_C = 16.0 − 4.0 = 12.0 kJ — same states, 12.0 kJ more work on B', 12.5, c2A.ink, 'middle', '700'))
  return therm2ASvg(W, H, o.aria, p)
}

/* S2 — the polytropic compression with the −13.75 kJ area shaded */
const therm2ASolPoly = (o: { aria: string }): string => {
  const W = 720, H = 400
  const p: string[] = []
  p.push(therm2ATxt(360, 24, 'the polytropic compression: the shaded area prices −13.75 kJ (work IN)', 13.5, c2A.ink, 'middle', '700'))
  const xOf = (v: number) => 90 + v * 6000
  const yOf = (P: number) => 330 - P * 0.42
  const n = 1.3, P1 = 100, V1 = 0.08, V2 = 0.02
  const P2 = P1 * (V1 / V2) ** n
  /* axes */
  p.push(therm2AArrow(90, 330, 650, 330, c2A.ink, 1.8))
  p.push(therm2AArrow(90, 330, 90, 56, c2A.ink, 1.8))
  p.push(therm2ATxt(656, 334, 'V (m³)', 11.5, c2A.ink, 'end', '700'))
  p.push(therm2ATxt(84, 50, 'P (kPa)', 11.5, c2A.ink, 'end', '700'))
  /* shaded area under the compression curve */
  const pts: string[] = []
  for (let i = 0; i <= 80; i++) {
    const v = V2 + (i / 80) * (V1 - V2)
    pts.push(`${r2A(xOf(v))},${r2A(yOf(P1 * (V1 / v) ** n))}`)
  }
  p.push(`<polygon points="${r2A(xOf(V2))},${r2A(yOf(0))} ${pts.join(' ')} ${r2A(xOf(V1))},${r2A(yOf(0))}" fill="${c2A.panel}" stroke="none"/>`)
  /* the curve on top */
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c2A.ink}" stroke-width="2.8"/>`)
  /* states + ticks */
  p.push(therm2ADot(xOf(V1), yOf(P1), c2A.green, 5.5))
  p.push(therm2ATxt(xOf(V1) + 6, yOf(P1) + 22, 'state 1: 100 kPa, 0.08 m³', 11, c2A.ink, 'start', '700'))
  p.push(therm2ADot(xOf(V2), yOf(P2), c2A.teal, 5.5))
  p.push(therm2ATxt(xOf(V2) + 10, yOf(P2) - 6, 'state 2: 606.29 kPa, 0.02 m³', 11, c2A.ink, 'start', '700'))
  p.push(therm2ATxt(82, yOf(P2) + 4, '606', 10.5, c2A.mid, 'end'))
  p.push(therm2ATxt(82, yOf(P1) + 4, '100', 10.5, c2A.mid, 'end'))
  p.push(therm2ATxt(xOf(V2), 348, '0.02', 10.5, c2A.mid, 'middle'))
  p.push(therm2ATxt(xOf(V1), 348, '0.08', 10.5, c2A.mid, 'middle'))
  /* compression direction arrow */
  p.push(therm2AArrow(430, 246, 356, 222, c2A.red, 2.2))
  p.push(therm2ATxt(452, 234, 'compressed, n = 1.3', 11, c2A.red, 'start', '700'))
  /* the work pill inside the shaded area */
  p.push(therm2APill(390, 296, 'W = −13.75 kJ', c2A.ink, c2A.white, c2A.ink, 11.5))
  p.push(therm2ATxt(360, 378, 'negative because the volume fell: the convention reads compression as work done ON the gas', 11.5, c2A.tealInk, 'middle'))
  return therm2ASvg(W, H, o.aria, p)
}

/* S3 — the useful-work split bar: 5.0 total = 4.0 useful + 1.0 to the atmosphere */
const therm2ASolUseful = (o: { aria: string }): string => {
  const W = 720, H = 280
  const p: string[] = []
  p.push(therm2ATxt(360, 24, 'who receives the 5.0 kJ the gas pays? the atmosphere takes its 1.0', 13.5, c2A.ink, 'middle', '700'))
  /* the total bracket */
  p.push(therm2ALine(180, 60, 480, 60, c2A.ink, 1.6))
  p.push(therm2ALine(180, 54, 180, 66, c2A.ink, 1.6))
  p.push(therm2ALine(480, 54, 480, 66, c2A.ink, 1.6))
  p.push(therm2ATxt(330, 46, 'the boundary work: 5.0 kJ', 12.5, c2A.ink, 'middle', '700'))
  /* the split bar */
  p.push(therm2ARect(180, 90, 240, 54, c2A.white, c2A.teal, 2.4))
  p.push(therm2ATxt(300, 122, 'useful: 4.0 kJ', 13, c2A.teal, 'middle', '700'))
  p.push(therm2ARect(420, 90, 60, 54, c2A.panel, c2A.red, 2.4))
  p.push(therm2ATxt(450, 122, '1.0 kJ', 11, c2A.red, 'middle', '700'))
  p.push(therm2ATxt(300, 170, 'to the load', 11, c2A.tealInk, 'middle'))
  p.push(therm2ATxt(450, 170, 'to the atmosphere', 11, c2A.mid, 'middle'))
  /* the arithmetic */
  p.push(therm2ATxt(360, 212, 'W_useful = (P − P_atm) × ΔV = (500 − 100) × 0.01 = 4.0 kJ', 12.5, c2A.ink, 'middle', '700'))
  p.push(therm2ATxt(360, 246, 'the atmosphere is pushed back through 0.01 m³ at 100 kPa — 1.0 kJ it keeps', 11.5, c2A.mid, 'middle'))
  return therm2ASvg(W, H, o.aria, p)
}

/* ==================================================================
 * lesson 2.1 — Work and Heat as Path Functions
 * (blocks grown in stages: figures -> prose -> quiz + exercises)
 * ================================================================== */
export const lessonTherm2A: Lesson = {
  id: 'therm-work-heat-path-functions',
  number: '2.1',
  title: 'Work and Heat as Path Functions',
  concepts: [
    'boundary work',
    'path functions',
    'quasi-equilibrium',
    'sign conventions',
    'heat transfer modes',
    'the mechanical equivalent of heat',
  ],
  objectives: [
    'compute boundary work as the area under the process curve, using the quasi-equilibrium licence and the 1 kPa·m³ = 1 kJ bridge',
    'prove that work is a path function by pricing three different paths between one fixed pair of states',
    'evaluate the polytropic work formula for any exponent, including the compression and expansion cases and their temperatures',
    'name the work modes and the heat-transfer modes, and read the sign ledger of six situations without losing a sign',
    'reproduce Joule\u2019s mechanical equivalent of heat at bench scale and say exactly what the paddle-wheel replication disproved',
  ],
  prerequisites: ['therm-systems-boundaries-properties', 'therm-zeroth-law-temperature', 'therm-processes-and-cycles'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent'],
  blocks: [
    { kind: 'heading', text: 'Two transfers that are not properties' },
    {
      kind: 'para',
      text: 'Chapter 1 built a vocabulary of properties — pressure, temperature, volume, the state postulate that fixes a state with two independent readings. Every one of those quantities has a beautiful laziness: it does not care how the system got there. This lesson introduces the two quantities that care desperately: **work** and **heat**, the only two ways a closed system\u2019s energy can change. Both are transfers — events at the boundary, not conditions in the state — and both keep receipts of the road taken. A gas at 300 K and 0.05 m³ carries no memory of how it arrived; but the account book of the process records exactly how many joules crossed as work and how many as heat, and those sums differ from road to road even when the start and finish are identical.',
    },
    {
      kind: 'para',
      text: 'The distinction is worth a sentence of formal care now, because everything in this chapter stands on it. A **property** (chapter 1\u2019s word) is a **point function**: its value depends only on the state, its differential is an exact differential dV, dP, dT, and its change between two states is the same whatever route joins them. **Work** and **heat** are **path functions**: their values depend on the series of states the system actually passes through, their differentials are inexact — written δW and δQ as a standing warning — and their integrals must be evaluated along the particular path. The lesson proves this with three roads between one pair of states, then builds the machinery — boundary work, the polytropic family, the other work modes, the heat modes, Joule\u2019s paddle wheel — that the first-law balances of lesson 2.2 will run.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examiners land on this material',
      text: 'GATE 2026 ME, Section 3, states its Thermodynamics line as *zeroth and first laws of thermodynamics, calculation of work and heat in various processes* — the second half of that line is literally this lesson: work in constant-pressure, constant-volume, isothermal and polytropic processes, and the reading of heat from the balance. The NCEES FE Mechanical specs, item 11, price this material under topics B and C: B (*energy transfers* — work and heat as the two boundary crossings) and C (*processes* — the P-V work of each process family). Both boards price the same two skills: compute the area under a named process curve, and never lose a sign.',
    },
    { kind: 'terms', items: [
      { term: 'boundary work (W_b)', def: 'the work a system delivers through a moving boundary against an external pressure — the ∫P dV mode of a piston-cylinder device; positive when the boundary moves out' },
      { term: 'path function', def: 'a quantity whose value between two states depends on the route taken — work and heat; its differential is inexact (δW, δQ) and its integral is evaluated along the actual path' },
      { term: 'point function', def: 'a property whose value depends only on the current state — pressure, temperature, volume; its change between two states is path-independent' },
      { term: 'quasi-equilibrium (quasi-static) process', def: 'a process that proceeds through a chain of states so close to equilibrium that properties have well-defined values at every step; the licence that lets ∫P dV read the boundary work' },
      { term: 'polytropic process', def: 'a process that follows P Vⁿ = constant through every state; the exponent n dials the family from constant pressure (n = 0) through isothermal (n = 1) to constant volume (n → ∞)' },
      { term: 'shaft work', def: 'work transmitted by a rotating shaft — the paddle wheel, the turbine, the compressor; it is not ∫P dV and does not need a moving boundary' },
      { term: 'electrical work', def: 'work done by electrons crossing the boundary — a resistor inside the system, a motor driving its shaft; rate I·V' },
      { term: 'heat (Q)', def: 'energy transferred across a boundary solely because of a temperature difference between system and surroundings; positive when it enters' },
      { term: 'adiabatic', def: 'said of a system or a process that transfers no heat across its boundary: Q = 0 — insulated walls, or a process too fast for heat to follow' },
      { term: 'diathermal', def: 'said of a boundary that heat crosses freely — the opposite of adiabatic; two diathermal systems in contact share one temperature' },
      { term: 'conduction', def: 'heat transfer through stationary matter by molecular contact — the hot end of a metal rod warming the cold end; governed by Fourier\u2019s law' },
      { term: 'convection', def: 'heat transfer carried by bulk motion of a fluid over a surface — the wind chilling wet skin; governed by Newton\u2019s law of cooling' },
      { term: 'radiation', def: 'heat transfer by electromagnetic waves needing no medium at all — the sun warming the face; governed by the Stefan-Boltzmann law' },
      { term: 'the mechanical equivalent of heat', def: 'Joule\u2019s experimental finding that a measured quantity of mechanical work produces a measured quantity of heat in a fixed ratio — work and heat are the same currency, two modes of transfer' },
    ] },

    { kind: 'heading', text: 'Boundary work: energy transferred by a moving boundary' },
    {
      kind: 'para',
      text: 'Start with the machine every engine shares: gas trapped behind a piston. Heat the gas and its molecules strike the piston face harder; the face yields, sweeping through a displacement; and in yielding, the gas **does work** on whatever the piston carries — a load, a crank, the atmosphere. That is boundary work, the ∫P dV mode: energy crossing the boundary because a force moved through a distance at the moving wall. Every reciprocating engine, compressor and pump lives on this one mechanism. The census of this section is a piston at 500 kPa pushing through ΔV = 0.01 m³ against an atmosphere of 100 kPa — by the end of it you will know why only 4.0 of the gas\u2019s 5.0 kJ reach the load.',
    },
    {
      kind: 'para',
      text: 'Now the formal definition, with every symbol accounted for. Boundary work is said to be the integral of the boundary pressure over the volume change: $W_b = \\int_{1}^{2} P\\,dV$, where **P** is the pressure at the moving boundary face and **dV** is the volume swept as that face moves through its infinitesimal displacement. The definition hides one honest condition: the pressure P must be a well-defined single value at every instant of the process, which is true only if the gas passes through a chain of equilibrium states — the **quasi-equilibrium** process. Push the piston violently and the gas piles up against the moving face; no single P describes the gas, and ∫P dV loses its meaning. Let the piston creep, or let the load ride down in small steps, and every intermediate state is an equilibrium state that can be plotted — the process curve exists, and the work is its area.',
    },
    {
      kind: 'figure',
      caption: 'The piston-cylinder machine and its plot. Left: the gas (red boundary) pushes the piston face of area A through a displacement ds; the swept strip dV = A·ds is one slice of delivered work. Right: the same process on the P-V plane, where each piston position is a point and each slice is a thin rectangle P dV — stack the slices and the whole boundary work is the area under the process curve.',
      svg: therm2AFig1({ aria: 'Left: a piston-cylinder device with a loaded piston, the gas region outlined in red, the amber strip between the old dashed piston line and the current piston labelled dV equals A times ds, and a displacement arrow beneath. Right: a P-V plot with a falling process curve, one thin amber strip under the curve labelled P dV, and the note that the whole work is the area under the curve.' }),
    },
    {
      kind: 'para',
      text: 'The figure earns its place by joining the two pictures. On the device side, one piston position sweeps one strip: the face area A times the displacement ds gives the volume slice dV = A·ds, and the force the gas exerts is P·A, so the strip of work is force × displacement = P·A·ds = P·dV. On the plot side, that same strip is a thin rectangle of height P and width dV under the process curve. Integrate — sum the strips — and the work is the **area under the process curve** between the end states. This is the single most-used picture in applied thermodynamics: every work formula in this lesson is the area of some named shape, integrated analytically.',
    },
    {
      kind: 'equation',
      latex: 'W_b = \\int_{1}^{2} P\\,dV \\qquad \\text{(quasi-equilibrium only)}',
      note: 'P is the pressure at the moving boundary; the integral is the area under the process curve on the P-V plane',
    },
    {
      kind: 'derivation',
      title: 'From force times displacement to the area under the curve',
      statement: 'Show that the work delivered by a gas pushing a piston of face area A through a small displacement ds equals P dV, and hence that the total quasi-equilibrium boundary work is the area under the P-V process curve.',
      steps: [
        { label: 'Force on the face', formula: 'F = P \\cdot A', explanation: 'At a quasi-equilibrium instant the gas carries a single uniform pressure P, so the force it exerts on the piston face is pressure times area — the same P that would be read by a gauge anywhere in the gas.' },
        { label: 'Work of one slice', formula: '\\delta W = F\\,ds = P A\\,ds', explanation: 'Mechanics defines work as force through displacement; the piston face is where the force acts, and ds is how far it moves while the pressure holds this value.' },
        { label: 'Recognise the volume slice', formula: 'dV = A\\,ds \\Rightarrow \\delta W = P\\,dV', explanation: 'The face sweeping through ds opens up a thin slab of volume equal to area times displacement — the strip the plot shows under the curve.' },
        { label: 'Sum the slices', formula: 'W_b = \\int_{1}^{2} P\\,dV = \\text{area under the curve}', explanation: 'Integrating adds every strip from state 1 to state 2: on the P-V plane the sum of rectangles of height P and width dV is exactly the area under the process curve.' },
      ],
      result: '$W_b = \\int_{1}^{2} P\\,dV$: the boundary work is the area under the quasi-equilibrium process curve — the strip $P\\,dV$ is its differential slice, and $F\\,ds = PA\\,ds$ is its mechanical root',
    },
    {
      kind: 'para',
      text: 'One unit bridge does all the bookkeeping. Pressure in kilopascals times volume in cubic metres: 1 kPa·m³ = 1000 Pa × 1 m³ = 1000 N·m = 1000 J = **1 kJ**. The P-V plane is therefore literally an energy plane — every square metre of its area can be read in kilojoules without a conversion factor. When the pressure is in kPa and the volume in m³, the work comes out in kJ directly; this bridge is used silently in every census below, and it is the first thing to check when an answer\u2019s magnitude looks absurd.',
    },
    {
      kind: 'para',
      text: 'The sign convention is set once and never changed in this book: **work done BY the system is positive**; work done ON the system is negative. An expansion (dV > 0) delivers work — positive W; a compression (dV < 0) absorbs work — negative W. The convention is a pure bookkeeping choice, and the older textbooks run the opposite sign (work ON the system positive); lesson 2.2 shows the two books price identical physics. What is never a choice: in the constant-pressure process the integral collapses to one rectangle, $W = P\\,\\Delta V$, the workhorse formula of the whole chapter. Run it on the useful-work census: a gas at 500 kPa pushes through ΔV = 0.01 m³, so the boundary work is 500 × 0.01 = **5.0 kJ** — but the piston pushes the atmosphere back through the same volume, and that tax costs 100 × 0.01 = 1.0 kJ, leaving **4.0 kJ** of useful work for the load. The atmosphere always takes its share.',
    },
    {
      kind: 'example',
      title: 'Illustration — the useful-work split at the piston',
      steps: [
        'Sol. The gas pays one bill; the load and the atmosphere split it.',
        'Split: the whole boundary work is W_b = P·ΔV = 500 × 0.01 = 5.0 kJ — the rectangle under the 500 kPa line.',
        'Take the atmosphere\u2019s share: it is pushed back through the same 0.01 m³ at 100 kPa, costing 1.0 kJ.',
        'Now the remainder: W_useful = (P − P_atm)·ΔV = (500 − 100) × 0.01 = 4.0 kJ — the rectangle between the two pressures.',
        'Check: 4.0 + 1.0 = 5.0 — the split accounts for every kilojoule the gas delivered.',
      ],
      answer: 'W_b = 5.0 kJ; the load receives 4.0 kJ; the atmosphere keeps 1.0 kJ — useful work = (P − P_atm)·ΔV',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the atmosphere\u2019s tax decides machine architecture',
      text: 'The 1.0 kJ the atmosphere keeps in the census is not corruption — it is the irreducible cost of making room in the world. A closed piston-cylinder that expands and compresses against the atmosphere pays that cost twice per cycle and recovers nothing, which is why real engines arrange for the expansion work to land on a flywheel or a load rather than the sky. The split W_useful = (P − P_atm)·ΔV is the first resort of the exam question that hands you a piston pressure and an atmospheric pressure and asks what the crankshaft actually gets.',
    },

    { kind: 'heading', text: 'Constant volume: the zero-work law' },
    {
      kind: 'para',
      text: 'The integral decides one case instantly. If the boundary cannot move — a rigid tank, a sealed steel bottle, the fixed cylinder of a crossed-head compressor — then dV = 0 through every step of the process, and $W_b = \\int P \\cdot 0 = 0$ **whatever the pressure does**. Heat the rigid tank until its gauge doubles: the pressure climbed, the temperature climbed, the internal energy climbed (lesson 2.2 banks that story) — and the boundary work stayed at exactly zero, because no force anywhere moved through a distance at a moving wall. This is the census the sign ledger below carries as its first row, and it is the cheapest mark on the paper: any answer that multiplies a pressure rise by a tank volume has confused a property change with a transfer.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The pressure rose — therefore work was done? No.',
      text: 'The classic first-law trap: a rigid tank is heated, its pressure doubles, and the unwary answer computes P·ΔV with some pressure anyway. There is no ΔV. Work is force through displacement AT THE BOUNDARY; a property that rises inside a sealed rigid box transfers nothing across the wall as work. The energy entered as heat alone, and the sign ledger will price the row as Q > 0, W = 0, ΔU = Q. Exam papers set this trap every year precisely because it separates readers of the integral from readers of the picture.',
    },

    { kind: 'heading', text: 'Work is a path function: the proof on three roads' },
    {
      kind: 'para',
      text: 'Two cities are joined by three roads — a motorway that climbs steadily, a straight run along the ridge, and a valley route that hugs the river. The cities are the same; the fuel bills are not. A system of gas behaves exactly so: fix its two end states and the **properties** (P, V, T, u) at each end are locked, but the **work** delivered between them depends entirely on the series of states the process visits. A quantity is said to be a **path function** if its value between two fixed states depends on the route the system actually takes; work is the canonical example, heat its twin. The proof is not rhetorical — it is a census: one pair of states, three named paths, three different works, all recomputed by this lesson\u2019s engine before you read them.',
    },
    {
      kind: 'para',
      text: 'The census: a gas starts at **400 kPa and 0.02 m³** (state 1) and ends at **100 kPa and 0.06 m³** (state 2) — the same two states for every traveller. Three roads join them. **Path A** is the smooth isotherm-like ride whose work integrates to $W_A = P_1V_1\\ln(V_2/V_1) = 8 \\times \\ln 3 = 8.7889$ kJ. **Path B** expands first at constant pressure — the piston rides the full 400 kPa through 0.04 m³ — then drops the pressure at fixed volume: its work is the big rectangle, $W_B = 400 \\times 0.04 = 16.0$ kJ. **Path C** drops the pressure first, then expands along the bottom at 100 kPa: $W_C = 100 \\times 0.04 = 4.0$ kJ. Same states, three prices: 16.0, 8.79, 4.0.',
    },
    {
      kind: 'figure',
      caption: 'The path-dependence census drawn in full. One pair of states — state 1 at 400 kPa and 0.02 m³, state 2 at 100 kPa and 0.06 m³ — joined by three roads: the smooth isotherm-like ride A (8.79 kJ), the expand-first road B that rides the top pressure before dropping (16.0 kJ), and the drop-first road C that expands along the bottom (4.0 kJ). The dashed rectangles are the areas the roads sweep; the ranking line is the lesson\u2019s whole argument.',
      svg: therm2AFig2({ aria: 'A P-V plot with state 1 at 400 kPa and 0.02 cubic metres and state 2 at 100 kPa and 0.06 cubic metres, joined by path B along the top and down at constant volume, path C down at constant volume then along the bottom, and a smooth curve A between; dashed area rectangles, pills reading W B equals 16.0 kJ, W A equals 8.79 kJ, W C equals 4.0 kJ, and a ranking line 16.0 greater than 8.79 greater than 4.0.' }),
    },
    {
      kind: 'para',
      text: 'Read the figure as an accountant would. Path B\u2019s dashed rectangle runs the full width of the process at the full height of 400 kPa — the biggest area on the sheet. Path C\u2019s rectangle shares the width but rides the bottom pressure, one quarter as tall. Path A\u2019s area sits between them, the smooth curve sagging from 400 toward 100 as the gas swells. The ranking 16.0 > 8.79 > 4.0 is the geometry speaking: **the work equals the area, and the area depends on how high the road rides**. Path B beats path A by 16.0 − 8.7889 = **7.21 kJ** — real kilojoules, deliverable at a flywheel, conjured out of nothing but the ORDER of two leg operations. No property changed; the history did.',
    },
    {
      kind: 'table',
      caption: 'The three-path census: one pair of states, three routes, three works. The two constant-volume legs contribute zero work each — the whole difference lives in which pressure the expansion leg pays.',
      head: ['path', 'route between the same two states', 'the work', 'how to read it'],
      rows: [
        ['A', 'smooth isotherm-like curve throughout', 'W = 8 × ln 3 = 8.7889 kJ', 'the area under the sagging curve — middle price'],
        ['B', 'constant pressure (400 kPa) first, then constant volume', 'W = 400 × 0.04 = 16.0 kJ', 'the top rectangle: the expansion pays the highest pressure'],
        ['C', 'constant volume first, then constant pressure (100 kPa)', 'W = 100 × 0.04 = 4.0 kJ', 'the bottom rectangle: the expansion pays the lowest pressure'],
      ],
    },
    {
      kind: 'callout',
      tone: 'theorem',
      title: 'The path-function theorem for work and heat',
      text: 'THEOREM: work and heat are path functions; properties are point functions. Precisely: between the same two states, $\\int_{1}^{2} \\delta W$ takes a different value along each quasi-equilibrium path (the census prices 16.0, 8.79 and 4.0 kJ for one pair), while $\\int_{1}^{2} dV$ is the same 0.04 m³ along every path. The differential of a property is exact; the differential of a transfer is inexact — written δW, δQ — and only the balance of lesson 2.2 shows that their COMBINATION, δQ − δW, integrates to the change of a genuine property, the internal energy.',
    },
    {
      kind: 'example',
      title: 'Illustration — the isothermal census, integrated',
      steps: [
        'Sol. The isothermal road has its own area formula; run it once with the census numbers.',
        'Split: isothermal ideal gas means P = P1V1/V — a hyperbola — so W = P1V1 ln(V2/V1).',
        'Take the product: P1V1 = 150 × 0.06 = 9 kPa·m³ = 9 kJ (the bridge does the units).',
        'Take the ratio: V2/V1 = 0.18/0.06 = 3, and ln 3 = 1.09861.',
        'Now the work: W = 9 × 1.09861 = 9.8875 kJ — and the gas expanded, so the sign is positive: work OUT.',
      ],
      answer: 'W = 9.89 kJ (work out) — the isothermal census: 9 × ln 3 from 150 kPa, 0.06 → 0.18 m³',
    },
    { kind: 'list', marker: 'roman', items: [
      'For example, the isothermal census itself: 150 kPa, 0.06 → 0.18 m³ at constant temperature delivers 9 × ln 3 = 9.8875 kJ — the same endpoints priced differently if the road bends, and exactly this if it stays isothermal.',
      'For example, stirring a rigid tank of gas: the volume never moves, so the boundary work is zero, yet the stirrer\u2019s shaft delivers real work — a transfer that ignores ∫P dV entirely (the work-mode census below).',
      'For example, heating the same tank electrically: a resistor inside delivers energy as electrical work; the same tank on a hotplate delivers it as heat — two different transfer labels on energy arriving through different doors of the same box.',
    ] },

    { kind: 'heading', text: 'The polytropic family: one dial for every process' },
    {
      kind: 'para',
      text: 'Real machines do not run at perfectly constant pressure or perfectly constant temperature; their processes trace curves in between, and the curve\u2019s stiffness is the machine\u2019s character. The **polytropic process** is the family that parameterises that character: a process is said to be polytropic if its pressure and volume satisfy $P\\,V^{n} = C$ through every state, with the exponent **n** the dial. n = 0 flattens the dial to constant pressure; n = 1 gives the isotherm of the census above; values between 1 and about 1.4 trace the curves real compression strokes ride; and n → ∞ stands the process up into constant volume. One exponent, one integral, every process family in one formula.',
    },
    {
      kind: 'figure',
      caption: 'The polytropic dial. Every curve passes through the same common state, but the exponent n decides how the pressure rides as the volume changes: n = 0 holds the pressure flat, n = 1 gives the isotherm, n between 1 and k gives the stiff compression curves of real machines, and n → ∞ stands the process up into a constant-volume line. One dial, one work formula — the next derivation integrates it.',
      svg: therm2AFig3({ aria: 'A P-V plot with five curves through one common state: a horizontal line for n equals 0, a hyperbola for n equals 1, two steeper curves for n equals 1.3 and 1.4, and a vertical line for n approaching infinity; a legend row keys the colours, and the common state is marked on all five.' }),
    },
    {
      kind: 'para',
      text: 'Integrate the dial once and the family\u2019s work formula falls out in four lines. For n ≠ 1 the integral is elementary; for n = 1 the denominator collapses and the isotherm\u2019s logarithm takes over — the dial\u2019s one seam. The census this lesson pins: air compressed from **100 kPa, 0.08 m³ to 0.02 m³ along n = 1.3**. The end pressure climbs to $P_2 = 100 \\times 4^{1.3} = 606.29$ kPa — a fourfold squeeze in volume buys a sixfold rise in pressure. The work integrates to $-13.7525$ kJ: negative, because compression delivers work TO the gas. And the temperature climbs by the ratio $4^{0.3} = 1.5157$, so air that started at 300 K leaves the stroke at **454.72 K** — hot enough to matter for every valve and every intercooler in a real compressor house.',
    },
    {
      kind: 'equation',
      latex: 'P\\,V^{n} = C, \\qquad W_b = \\int_{1}^{2} P\\,dV = \\frac{P_2V_2 - P_1V_1}{1 - n} \\quad (n \\neq 1)',
      note: 'the polytropic work formula; for n = 1 it degenerates to W = P1V1 ln(V2/V1) — the isothermal case of the dial',
    },
    {
      kind: 'derivation',
      title: 'Integrating the polytropic road',
      statement: 'A quasi-equilibrium process follows P Vⁿ = C from state 1 to state 2 with n ≠ 1. Derive the boundary work in terms of the end pairs, and identify the n = 1 limit.',
      steps: [
        { label: 'Solve for the pressure', formula: 'P = C\\,V^{-n} = P_1V_1^{n}\\,V^{-n}', explanation: 'The polytropic law gives the pressure as a pure function of volume — the curve whose area the integral must sweep.' },
        { label: 'Integrate', formula: 'W_b = \\int_{V_1}^{V_2} P_1V_1^{n}\\,V^{-n}\\,dV = P_1V_1^{n}\\,\\frac{V^{1-n}}{1-n}\\Big|_{V_1}^{V_2}', explanation: 'Elementary power-rule integration; the exponent −n integrates to V raised to 1 − n over that denominator.' },
        { label: 'Evaluate at the ends', formula: 'W_b = \\frac{P_2V_2 - P_1V_1}{1 - n}', explanation: 'Substituting V2 and V1 regroups the constants: the product P1V1 to the power n, times V to the power 1 − n, evaluated at each end is exactly the product P·V at that end — the formula needs only the two end pairs.' },
        { label: 'The n = 1 seam', formula: 'W_b = P_1V_1\\ln\\frac{V_2}{V_1}', explanation: 'At n = 1 the denominator 1 − n vanishes and the power rule degenerates to the logarithm — the isothermal case, whose census integral was 9 × ln 3 above. The dial\u2019s two branches meet at this seam.' },
      ],
      result: '$W_b = (P_2V_2 - P_1V_1)/(1 - n)$ for every polytropic road with $n \\neq 1$, collapsing to $P_1V_1\\ln(V_2/V_1)$ at the isothermal seam $n = 1$',
    },
    {
      kind: 'example',
      title: 'Illustration — the polytropic compression census',
      steps: [
        'Sol. One dial setting, three readings: the end pressure, the work, the end temperature.',
        'Take the end pressure: $P_2 = P_1(V_1/V_2)^{n} = 100 \\times 4^{1.3} = 606.29$ kPa.',
        'Now the work: the numerator is $P_2V_2 - P_1V_1 = 12.12574 - 8.0 = 4.12574$ kJ — the identity that reads 4.1257 at four decimals.',
        'So the work: W = 4.12574/(−0.3) = −13.7525 kJ.',
        'Check the sign: the volume fell, so the work must read negative — 13.75 kJ delivered TO the air.',
        'Check the temperature law: $T_2/T_1 = (V_1/V_2)^{n-1} = 4^{0.3} = 1.5157$; T2 = 300 × 1.5157 = 454.72 K.',
      ],
      answer: 'P2 = 606.29 kPa; W = −13.75 kJ (work in); T2 = 454.72 K from T1 = 300 K',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The n = 1 seam is where marks leak',
      text: 'Apply the (P2V2 − P1V1)/(1 − n) formula with n = 1 and it divides by zero — the formula\u2019s honest statement that the isotherm needs the logarithm. Every year a candidate plugs n = 1 into the polytropic formula and reports an infinity as the work of an isothermal process. The fix is one line: at n = 1 the pressure rides as P1V1/V, the integral is P1V1 ln(V2/V1), and the isothermal census above is that case. Two branches, one seam — know which side you are on before integrating.',
    },

    { kind: 'heading', text: 'The other work modes: the census of five' },
    {
      kind: 'para',
      text: 'Boundary work is the loudest work mode but not the only one, and the first-law accounting fails the moment you price every transfer as ∫P dV. The census names five. **Boundary work** — the moving-boundary mode, ∫P dV, priced by areas. **Shaft work** — the rotating mode of the paddle wheel, the turbine rotor, the compressor crank; it crosses the boundary as a twisting force through an angle, needing no volume change at all. **Electrical work** — electrons crossing the boundary: the resistor inside the tank, the motor winding the rope of Joule\u2019s masses; its rate is current times voltage. Two further modes complete the census and matter in specialised machines: **magnetic work** (a magnetising field doing work on the material inside the boundary) and **surface-tension work** (a film stretching its area — the mode of droplet and bubble thermodynamics). Five labels, one lesson: ask what force crossed WHERE, not merely whether something moved.',
    },
    {
      kind: 'para',
      text: 'The stirring census makes the distinction sharp. Take a rigid tank — dV = 0 forever, so boundary work is zero at any pressure — and stir its contents with a paddle driven from outside. Work crosses the boundary: the shaft twists against the fluid\u2019s viscous resistance, real joules arrive, and the gas warms exactly as Joule\u2019s water warmed. The transfer is shaft work, not boundary work; writing it as ∫P dV is not merely wrong but meaningless — the integral has no moving boundary to integrate over. This is the case the sign ledger carries as its paddle-wheel row, and it is the reason chapter 2\u2019s balance will carry TWO work symbols: the boundary mode and everything else.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Shaft work is not the area under anything',
      text: 'The trap: a rigid tank is stirred, the gas warms, and the candidate computes P·ΔV or an area on the P-V plane. There is no area — the process is a single state point expanding in temperature only. Stirring work is shaft work: force through an angle at the shaft crossing. The exam version of this trap hands you a stirring power (say, watts for minutes) and a rigid vessel, then asks what happened: the honest answer is W_shaft in, Q = 0, W_b = 0, and the internal energy rose by exactly the shaft\u2019s delivery — the balance of lesson 2.2 finishes the sentence.',
    },

    { kind: 'heading', text: 'Heat: the transfer that needs no moving part' },
    {
      kind: 'para',
      text: 'Set a hot block beside a cold one and energy crosses the gap — no piston moves, no shaft turns, no electrons flow. That everyday fact is the second transfer of this chapter. **Heat** is said to be the energy transferred across a boundary **solely because of a temperature difference** between the system and its surroundings; the symbol is **Q**, and the convention this book runs prices heat entering the system as positive. The definition\u2019s discipline is in the word *solely*: the moment a driving mechanism other than temperature difference appears — a rotating shaft, a moving wire carrying current — the transfer is work wearing a disguise, and the ledger must say so. Heat, like work, is a path function: δQ is inexact, and the heat exchanged between two states depends on the road between them.',
    },
    {
      kind: 'para',
      text: 'Heat crosses by three mechanisms, each with a one-line identity and each owned — rates and all — by the heat-transfer book this volume deliberately does not duplicate. **Conduction** is heat crawling through stationary matter by molecular contact: the hot end of the spoon warming the handle. **Convection** is heat carried by bulk fluid motion sweeping over a surface: the fan\u2019s breeze cooling the engine. **Radiation** is heat riding electromagnetic waves that need no medium whatsoever: the sun\u2019s face across 150 million kilometres of vacuum. This lesson needs only the labels; the RATES — Fourier\u2019s law, Newton\u2019s law of cooling, the Stefan-Boltzmann law — belong to the heat-transfer book and are cross-referenced there.',
    },
    {
      kind: 'para',
      text: 'Two boundary adjectives decide what the heat column of any ledger can say. A boundary is said to be **adiabatic** when no heat crosses it: Q = 0 identically, whatever the temperature difference begs — insulated walls, a vacuum jacket, or a process so fast that heat cannot keep up. The opposite is **diathermal**: a boundary heat crosses freely, which is why two diathermal bodies in contact drift to one temperature (the zeroth law\u2019s own habitat, lesson 1.2). The two adjectives earn their keep in the sign ledger below: every row with Q = 0 is an adiabatic story, and every insulated-expansion row shows the gas paying its work bill directly out of internal energy.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Heat, adiabatic, diathermal — the formal trio',
      text: 'Heat is said to be the energy interaction across a boundary that occurs solely by virtue of a temperature difference: $Q > 0$ when it enters the system, $Q < 0$ when it leaves, and $Q = 0$ identically for an adiabatic boundary. A process is adiabatic if its boundary passes no heat; it is diathermal if the boundary passes heat freely. Both words price the SAME transfer from opposite walls: adiabatic is the boundary\u2019s refusal, diathermal its consent.',
    },

    { kind: 'heading', text: 'Joule and the mechanical equivalent of heat' },
    {
      kind: 'para',
      text: 'By the 1840s the caloric theory — heat as an invisible fluid that flows from hot bodies to cold, conserved like money — still ruled the lecture rooms. Its cracks were showing: cannon bores grew hot while removing no caloric from anywhere, and Count Rumford\u2019s observations of that boring suggested the heat came from the mechanical work itself, inexhaustibly. But cracks are not proof. Proof needed a machine that converted a MEASURED quantity of work into a MEASURED quantity of heat in one sealed vessel — and a brewer\u2019s son from Salford built it.',
    },
    {
      kind: 'figure',
      caption: 'Joule\u2019s paddle wheel, drawn as the census this lesson replicates at bench scale. Two 5.0 kg masses fall through 2.00 m on ropes wrapped over pulleys to the paddle shaft; the paddle stirs 0.400 kg of water between stationary vanes inside an insulated vessel. No heat crosses the insulation — yet the water warms by 0.0586 K. Work and heat meet in one vessel, and the caloric fluid does not walk out.',
      svg: therm2AFig4({ aria: 'Two 5.0 kg masses hang on ropes over pulleys to a central paddle shaft; one mass is marked as fallen through 2.00 metres. Below, an insulated vessel holds 0.400 kg of water with a stirring paddle and stationary vanes; annotations record 98.1 joules of work in, the water warming by 0.0586 K, and Joule\u2019s 772.692 foot-pounds per Btu within 0.7 percent of the modern 778.169.' }),
    },
    {
      kind: 'para',
      text: 'The machine is the figure above, and its every part is an argument. Two masses fall; ropes over pulleys turn the paddle shaft; the paddle stirs water held between vanes fixed to the vessel (so the whole vessel, not the water, stays put); and the walls are insulated so no caloric — no heat — can enter from outside. Yet the thermometer climbs. The only thing that crossed the boundary was the falling weights\u2019 mechanical work, and the only place it could go was the water\u2019s warmth. Joule presented the results to the Royal Society in 1849 in the paper *On the Mechanical Equivalent of Heat* (printed in Philosophical Transactions vol. 140 (1850), pp. 61–82), reporting the ratio of work to heat his best runs supported: **772.692 ft·lbf per Btu**. The modern figure, from 1055.06 J per Btu over 1.355818 J per ft·lbf, is **778.169 ft·lbf per Btu** — Joule\u2019s brewer-trained hands were within 0.7 percent.',
    },
    {
      kind: 'para',
      text: 'This lesson\u2019s engine replicates the census at bench scale — our own numbers, recomputed before you read them. A **5.0 kg** mass falls **2.00 m**: the work it delivers is W = m·g·h = 5.0 × 9.81 × 2.00 = **98.1 J**, delivered by the shaft into **0.400 kg of water** (specific heat 4184 J/kg·K). The warming is ΔT = 98.1/(0.400 × 4184) = **0.0586 K** — a six-hundredth of a kelvin, and measurable with the thermometers Joule built precisely because he needed it to be. Price the same energy in calories — the unit the caloric age used — and the bridge 1 cal = **4.184 J** (the modern thermochemical calorie, exact) reads 98.1 J = 23.45 cal; the older International Table calorie, 4.1868 J, reads the same energy at 23.43 cal. Work and heat were buying the same goods all along.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Salford, 1849: the paper that closed the caloric account',
      text: 'James Prescott Joule read *On the Mechanical Equivalent of Heat* to the Royal Society in 1849; it stands in Philosophical Transactions vol. 140 (1850), pp. 61–82. Two falling masses drove paddle wheels stirring water between stationary vanes — the apparatus of the figure above — across seasons of runs whose best figure was 772.692 ft·lbf per Btu. The modern equivalence, 1055.06/1.355818 = 778.169 ft·lbf per Btu, sits 0.7 percent away: the most-correct measured constant of the age, delivered by a brewer with hand-built thermometers reading hundredths of a degree Fahrenheit.',
    },
    {
      kind: 'example',
      title: 'Illustration — the paddle-wheel replication, run end to end',
      steps: [
        'Sol. Gravity pays, the shaft carries, the water banks: three links in one chain.',
        'Take the work: W = m·g·h = 5.0 × 9.81 × 2.00 = 98.1 J delivered by the falling mass.',
        'Now the banking: ΔT = W/(m_water·c) = 98.1/(0.400 × 4184) = 98.1/1673.6.',
        'So the warming: ΔT = 0.0586 K — a six-hundredth of a kelvin, and the thermometer sees it.',
        'Check the bridge: 98.1 J ÷ 4.184 J/cal = 23.45 cal — the same energy in the caloric age\u2019s own unit.',
      ],
      answer: 'ΔT = 0.0586 K for 98.1 J of stirring work in 0.400 kg of water — 23.45 cal on the 4.184 J/cal bridge',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'What the paddle wheel actually killed',
      text: 'Before Joule, work and heat were two substances: one mechanical, one a fluid. After Joule, they were one quantity — energy — wearing two transfer labels. The vessel of the figure is the disproof in one image: the insulation admits no caloric, the thermometer climbs regardless, and the fluid theory has nowhere to stand. That is why the mechanical equivalent of heat anchors this chapter: the first law of lesson 2.2 — ΔU = Q − W — is simply the accounting Joule\u2019s apparatus forced, with the paddle wheel\u2019s shaft work priced in the same currency as the stove\u2019s heat.',
    },

    { kind: 'heading', text: 'The sign ledger: six situations, twelve verdicts' },
    {
      kind: 'para',
      text: 'Everything above now compresses into one instrument: a ledger of six situations, each read through the sign convention of the figure below — heat IN positive, work OUT positive — with two verdict columns, Q and W, and one balance reading of what the internal energy must therefore do. Six situations × two transfer columns = **twelve verdict cells**, and every cell is a two-second exam answer once the convention is seated. The situations are chosen to cover the traps: the rigid tank, the adiabatic compression, the heated expansion, the insulated expansion, the stirred tank, the cooled constant-pressure stroke.',
    },
    {
      kind: 'figure',
      caption: 'The sign convention this book runs, drawn once and used everywhere. The system box is the working fluid inside its boundary. Heat flowing IN carries the positive sign (Q > 0); work delivered OUT carries the positive sign (W > 0). The dashed reverse arrows price the opposites: heat leaving is Q < 0, work done ON the system is W < 0. Every verdict in the ledger below is read through this one diagram.',
      svg: therm2AFig5({ aria: 'A central box labelled THE SYSTEM with a solid amber arrow entering from the left labelled Q greater than 0, heat IN, and a solid orange arrow leaving to the right labelled W greater than 0, work OUT; dashed red arrows below show heat OUT and work IN as the negative readings; the bottom line reads ΔU equals Q minus W.' }),
    },
    {
      kind: 'table',
      caption: 'The sign ledger: six situations × two transfer columns = 12 verdict cells, each read through Q in is +, W out is +. The third column previews the balance ΔU = Q − W that lesson 2.2 develops — here it is read as a consequence of the two verdicts.',
      head: ['the situation', 'Q sign', 'W sign', 'what ΔU must be (ΔU = Q − W)'],
      rows: [
        ['gas heated at constant volume (the rigid tank)', 'Q > 0 (heat in)', 'W = 0 (dV = 0)', 'ΔU = Q: every joule of heat banks as internal energy'],
        ['gas compressed adiabatically', 'Q = 0 (insulated)', 'W < 0 (work in)', 'ΔU = −W > 0: the work alone banks as internal energy'],
        ['gas heated while expanding against a piston', 'Q > 0 (heat in)', 'W > 0 (work out)', 'ΔU = Q − W: positive only if the heat beats the work bill'],
        ['insulated expansion', 'Q = 0 (adiabatic)', 'W > 0 (work out)', 'ΔU = −W < 0: the gas pays its work bill from internal energy'],
        ['paddle-wheel stirring a rigid tank', 'Q = 0 (insulated)', 'W < 0 (shaft work in)', 'ΔU = −W > 0: stirring banks as internal energy — Joule\u2019s vessel'],
        ['gas cooled at constant pressure', 'Q < 0 (heat out)', 'W < 0 (shrinks, work in)', 'ΔU < 0: both columns drain it — cooling AND the volume loss'],
      ],
    },
    {
      kind: 'para',
      text: 'Read two rows aloud and the ledger\u2019s discipline settles in. The **rigid tank heated** row: heat enters (Q > 0), no boundary moves (W = 0), so the balance ΔU = Q − W = Q — the whole heat bill banks as internal energy, which is why the pressure climbed in the zero-work law section. The **insulated expansion** row: no heat available (Q = 0), the gas delivers work out (W > 0), so ΔU = −W — the gas paid for its own expansion from its internal energy store, and its temperature falls; this is why a tyre valve goes cold. One subtraction, twelve cells, no memorisation — only the convention of the figure above.',
    },
    {
      kind: 'para',
      text: 'A closing word on conventions, because the older books will meet you in the library. This book\u2019s ledger runs the **work-by** convention (W > 0 delivered by the system), so the balance reads ΔU = Q − W. The older literature — and some modern chemistry texts — runs the **work-on** convention (W′ > 0 done on the system), so the balance reads ΔU = Q + W′. The two books differ by one sign: W′ = −W, Q is untouched, and ΔU — the property — comes out identical in both. Exercise L6-2 translates the polytropic census between the books; the rule to carry is that a TRANSFER\u2019s sign is a bookkeeping choice, but a PROPERTY\u2019S change is physics and cannot flip.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Sign discipline: the cheapest marks on the paper',
      text: 'Every examiner\u2019s report names the same leaks: a compression work reported positive, a heat-out row reported positive, a ΔU computed from mixed conventions. The defence is mechanical, not clever: (1) fix the convention — this book, Q in is +, W out is +; (2) for each transfer ask the boundary question — did heat cross IN, did the boundary move OUT; (3) subtract in one book only, ΔU = Q − W, never mixing W and W′. Twelve ledger cells drilled once are twelve marks banked.',
    },

    { kind: 'formula', name: 'Boundary work (quasi-equilibrium)', latex: 'W_b = \\int_{1}^{2} P\\,dV', note: 'the area under the process curve; 1 kPa·m³ = 1 kJ reads the area directly in kilojoules' },
    { kind: 'formula', name: 'Constant-pressure process', latex: 'W_b = P\\,\\Delta V = P\\,(V_2 - V_1)', note: 'the rectangle; useful work against the atmosphere is (P − P_atm)·ΔV' },
    { kind: 'formula', name: 'Isothermal (ideal gas)', latex: 'W_b = P_1V_1\\,\\ln\\frac{V_2}{V_1} = mRT\\,\\ln\\frac{V_2}{V_1}', note: 'the census: 150 × 0.06 × ln 3 = 9.8875 kJ; also the n = 1 seam of the polytropic family' },
    { kind: 'formula', name: 'Polytropic process (n ≠ 1)', latex: 'P\\,V^{n} = C, \\qquad W_b = \\frac{P_2V_2 - P_1V_1}{1 - n}', note: 'the dial: with the temperature law T2/T1 = (V1/V2) to the power n − 1; the census prices −13.7525 kJ at n = 1.3' },
    {
      kind: 'quiz',
      title: 'Self-check',
      items: [
        {
          q: 'A rigid tank of gas is heated until its pressure doubles. The boundary work performed is',
          options: [
            'zero — the boundary never moves, dV = 0 at every step, whatever the pressure does',
            'P·ΔV with P the final pressure — the doubling pressure did work on the piston',
            'P·ΔV with P the mean of the two pressure readings — the mean prices the stroke',
            'm·cv·ΔT — the temperature rise times the heat capacity is the work',
            'impossible to state without the tank volume and the pressure units',
          ],
          answer: 0,
          explain: 'The tank is rigid, so dV = 0 through every step and W_b = ∫P dV = 0 no matter how high the pressure climbs. Options 1 and 2 smuggle in a displacement that does not exist; option 3 is the same error averaged; option 4 computes ΔU, not work; option 5 is a dodge — this verdict needs no data at all.',
        },
        {
          q: 'Air is compressed polytropically from 100 kPa, 0.08 m³ to 0.02 m³ with n = 1.3. The boundary work reads',
          options: [
            '−13.75 kJ — negative because the volume fell: work is done ON the gas',
            '+13.75 kJ — compression always delivers work to the surroundings',
            '−13.75 kJ only if the process is also adiabatic — the sign depends on the heat transfer',
            '+6.0 kJ — the initial pressure times the volume change',
            'zero — a polytropic process with n ≠ 1 does no boundary work',
          ],
          answer: 0,
          explain: 'W = (P2V2 − P1V1)/(1 − n) = −13.7525 kJ, and the sign is the volume\u2019s: it fell, so the work is IN. Option 1 flips the convention; option 2 ties the sign to heat, which it never is; option 3 misapplies the constant-pressure rectangle to a polytropic stroke; option 4 denies that n ≠ 1 processes do work at all.',
        },
        {
          q: 'In the path census — 400 kPa, 0.02 m³ to 100 kPa, 0.06 m³ — which path delivers the MOST work?',
          options: [
            'path A, the smooth isotherm-like ride (8.79 kJ)',
            'path B, which expands at 400 kPa before dropping the pressure (16.0 kJ)',
            'path C, which drops the pressure before expanding at 100 kPa (4.0 kJ)',
            'all three deliver the same work because the end states are identical',
            'the question cannot be answered without the gas mass and its temperature',
          ],
          answer: 1,
          explain: 'Work is a path function: path B rides the top pressure through the entire expansion and sweeps the 16.0 kJ rectangle — the largest area on the sheet. Option 3 is the point-function fallacy the census exists to kill; options 0 and 2 are genuine works but not the largest; option 4 is a dodge, since the three works depend only on the paths already given.',
        },
        {
          q: 'In the paddle-wheel replication, 98.1 J of stirring work enters 0.400 kg of water (c = 4184 J/kg·K). The water warms by',
          options: [
            '98.1 K — joules and kelvins are interchangeable at the boundary',
            '245.3 K — the work divided by the water mass alone',
            '0.586 K — the same arithmetic with the specific heat ten times too small',
            '0.0586 K — ΔT = 98.1/(0.400 × 4184), the work spread over the water\u2019s heat capacity',
            '0 K — stirring is not heat, so the temperature cannot rise',
          ],
          answer: 3,
          explain: 'ΔT = W/(m·c) = 98.1/(0.400 × 4184) = 0.0586 K — small but measurable, which is precisely the historical point of the apparatus. Option 0 confuses joules with kelvins; option 1 forgets the specific heat entirely; option 2 slips the specific heat by a factor of ten; option 4 is the caloric claim the vessel destroyed — stirring is work, and the water warmed with zero heat transfer.',
        },
        {
          q: 'A gas at 500 kPa pushes a piston through ΔV = 0.01 m³ against an atmosphere of 100 kPa. The USEFUL work delivered to the load is',
          options: [
            '5.0 kJ — the whole boundary work reaches the load',
            '1.0 kJ — only the atmosphere\u2019s share gets delivered',
            '0.4 kJ — the atmosphere\u2019s fraction of the boundary work',
            'zero — the atmosphere absorbs everything the gas pays',
            '4.0 kJ — the boundary work minus the 1.0 kJ the atmosphere keeps',
          ],
          answer: 4,
          explain: 'W_b = P·ΔV = 500 × 0.01 = 5.0 kJ, but pushing the atmosphere back costs P_atm·ΔV = 1.0 kJ, so W_useful = (500 − 100) × 0.01 = 4.0 kJ. Option 0 forgets the atmosphere\u2019s tax; option 1 reports the tax as the delivery; option 2 misprices the fraction; option 3 denies the load its share — the census exists to split the bill honestly.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'Work and Heat as Path Functions — exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'Exam-style: a gas expands at constant pressure 200 kPa from 0.02 m³ to 0.06 m³. Compute the boundary work and state its sign.',
              solution: [
                'Sol. Constant pressure: the area is one rectangle — a single multiplication.',
                'Split: take the volume change ΔV = 0.06 − 0.02 = 0.04 m³.',
                'Now the work: W = P·ΔV = 200 × 0.04 = 8.0 kJ (the 1 kPa·m³ = 1 kJ bridge does the units).',
                'Check the sign: the volume grew, so the gas delivered work — positive under the W-out convention.',
              ],
              answer: 'W = 8.0 kJ, work OUT (positive) — the rectangle 200 kPa × 0.04 m³.',
            },
            {
              q: 'A rigid steel tank is heated from 300 kPa to 600 kPa. State the boundary work with its numeric check, and name where the heat\u2019s energy went.',
              solution: [
                'Sol. The question is what MOVES, not what rises.',
                'Take the geometry: the tank is rigid, so dV = 0 at every step and W = ∫P·dV = 0.',
                'Now the numeric check: the pressure doubled 300 → 600 kPa, yet W = 0 × (any pressure sum) = 0 kJ.',
                'So the heat\u2019s energy stayed inside: it banked as internal energy (ΔU = Q), which is why the pressure climbed.',
                'Hence the law: constant volume means zero boundary work at ANY pressure.',
              ],
              answer: 'W_b = 0 kJ — a rigid tank does no boundary work; the heat banked entirely as internal energy.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Exam-style: a gas expands isothermally from 150 kPa, 0.06 m³ to 0.18 m³. Compute the boundary work to two decimals and give its sign.',
              solution: [
                'Sol. Isothermal ideal gas: the area under the hyperbola is W = P1V1·ln(V2/V1).',
                'Take the product: P1V1 = 150 × 0.06 = 9 kPa·m³ = 9 kJ.',
                'Take the ratio: V2/V1 = 0.18/0.06 = 3, and ln 3 = 1.09861.',
                'Now the work: W = 9 × 1.09861 = 9.8875 kJ.',
                'Check the sign: the gas expanded — work OUT, positive.',
              ],
              answer: 'W = 9.89 kJ (work out) — 9 × ln 3.',
            },
            {
              q: 'Exam-style: a gas is compressed at constant pressure 100 kPa from 0.08 m³ to 0.02 m³. Compute W and interpret the sign.',
              solution: [
                'Sol. Constant pressure again, but the rectangle runs in reverse.',
                'Split: ΔV = 0.02 − 0.08 = −0.06 m³ — the sign of the volume change carries the verdict.',
                'Now the work: W = P·ΔV = 100 × (−0.06) = −6.0 kJ.',
                'So the reading: negative — the surroundings did 6.0 kJ of work ON the gas.',
                'Hence the rule: same rectangle as expansion, opposite sign — the geometry decides.',
              ],
              answer: 'W = −6.0 kJ (work in) — 100 kPa × (−0.06 m³).',
            },
            {
              q: 'Exam-style: on the path census (400 kPa, 0.02 m³ → 100 kPa, 0.06 m³), compute W_B − W_C and explain where the gap lives.',
              solution: [
                'Sol. Same endpoints, two roads — price each rectangle, then subtract.',
                'Path B expands at 400 kPa through 0.04 m³: W_B = 400 × 0.04 = 16.0 kJ.',
                'Path C expands at 100 kPa through the same 0.04 m³: W_C = 100 × 0.04 = 4.0 kJ.',
                'Now the gap: W_B − W_C = 16.0 − 4.0 = 12.0 kJ.',
                'Hence the why: the rectangles share their width and differ only in height — the upper ride is worth 12.0 kJ more, with no property changed.',
              ],
              answer: 'W_B − W_C = 12.0 kJ — path B rides the higher pressure through the same expansion.',
              figures: [
                {
                  caption: 'The path census on one plot: path B\u2019s rectangle rides 400 kPa over the full 0.04 m³ width, path C\u2019s rides 100 kPa — same width, four times the height, 12.0 kJ of difference.',
                  svg: therm2ASolPaths({ aria: 'A P-V plot with state 1 at 400 kPa, 0.02 cubic metres and state 2 at 100 kPa, 0.06 cubic metres; path B runs along the 400 kPa line then drops at constant volume, path C drops first then runs along the 100 kPa line; dashed rectangles, pills reading W B equals 16.0 kJ and W C equals 4.0 kJ, and the caption that the gap is 12.0 kJ.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Exam-style: air is compressed polytropically from 100 kPa, 0.08 m³ to 0.02 m³ with n = 1.3. Find the end pressure and the boundary work, with the sign read.',
              solution: [
                'Sol. Two readings from one dial setting: the end pressure, then the area.',
                'Take the end pressure: $P_2 = P_1(V_1/V_2)^{n} = 100 \\times 4^{1.3} = 606.29$ kPa.',
                'Now the work: the numerator is $P_2V_2 - P_1V_1 = 12.12574 - 8.0 = 4.12574$ kJ — reading 4.1257 at four decimals.',
                'So the work: W = 4.12574/(−0.3) = −13.7525 kJ.',
                'Check the sign: the volume fell, so the work must read negative — 13.75 kJ delivered TO the air.',
              ],
              answer: 'P2 = 606.29 kPa; W = −13.75 kJ (work in).',
              figures: [
                {
                  caption: 'The polytropic compression as an area: the curve climbs from 100 kPa at 0.08 m³ to 606.29 kPa at 0.02 m³ along n = 1.3, and the shaded area prices the work at −13.75 kJ — negative because the stroke runs right to left.',
                  svg: therm2ASolPoly({ aria: 'A P-V plot with a rising compression curve from 100 kPa at 0.08 cubic metres to 606.29 kPa at 0.02 cubic metres for n equals 1.3; the area under the curve is shaded and a pill reads W equals minus 13.75 kJ; a red arrow marks the compression direction and both end states are labelled.' }),
                },
              ],
            },
            {
              q: 'Exam-style: a gas at 500 kPa drives a piston through ΔV = 0.01 m³ against an atmosphere of 100 kPa. Split the boundary work into its useful and atmospheric shares.',
              solution: [
                'Sol. The gas pays one bill; the load and the sky split it.',
                'Take the whole delivery: W_b = P·ΔV = 500 × 0.01 = 5.0 kJ.',
                'Now the atmosphere\u2019s tax: P_atm·ΔV = 100 × 0.01 = 1.0 kJ.',
                'So the useful remainder: W_useful = (P − P_atm)·ΔV = (500 − 100) × 0.01 = 4.0 kJ.',
                'Hence the split: 5.0 = 4.0 to the load + 1.0 to the atmosphere — every piston stroke carries this tax.',
              ],
              answer: 'W_b = 5.0 kJ; W_useful = 4.0 kJ; the atmosphere takes 1.0 kJ.',
              figures: [
                {
                  caption: 'The useful-work split bar: of the 5.0 kJ the gas delivers at 500 kPa, the load receives 4.0 kJ and the pushed-back atmosphere keeps 1.0 kJ — the arithmetic W_useful = (P − P_atm)·ΔV drawn to scale.',
                  svg: therm2ASolUseful({ aria: 'A horizontal bar totalling 5.0 kilojoules, split into a teal segment of 4.0 kilojoules labelled useful and a narrow grey segment of 1.0 kilojoules labelled to the atmosphere; beneath, the formula W useful equals P minus P atmospheric times ΔV equals 4.0 kilojoules.' }),
                },
              ],
            },
            {
              q: 'Exam-style: replicate Joule\u2019s census — a 5.0 kg mass falls 2.00 m, stirring 0.400 kg of water (c = 4184 J/kg·K). Find the work delivered and the water\u2019s temperature rise, then bridge the work into calories.',
              solution: [
                'Sol. Gravity pays, the shaft carries, the water banks — run the chain.',
                'Take the work: W = m·g·h = 5.0 × 9.81 × 2.00 = 98.1 J.',
                'Now the banking: ΔT = W/(m_water·c) = 98.1/(0.400 × 4184) = 98.1/1673.6.',
                'So the warming: ΔT = 0.0586 K — a six-hundredth of a kelvin, and measurable.',
                'Check the bridge: 98.1 J ÷ 4.184 J/cal = 23.45 cal — the same energy in the caloric age\u2019s unit.',
              ],
              answer: 'W = 98.1 J; ΔT = 0.0586 K; 98.1 J = 23.45 cal on the 4.184 J/cal bridge.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Exam-style: for the polytropic census (100 kPa, 0.08 m³ → 0.02 m³, n = 1.3, T1 = 300 K), compute T2 from the polytropic temperature law.',
              solution: [
                'Sol. The family carries its own temperature law: $T_2/T_1 = (V_1/V_2)^{n-1}$.',
                'Split: the volume ratio is 4, and the exponent n − 1 = 0.3.',
                'Now the ratio: $T_2/T_1 = 4^{0.3} = 1.5157$.',
                'So T2 = 300 × 1.5157 = 454.72 K.',
                'Check the physics: compression with n > 1 heats the gas — the ratio exceeds one, as read.',
              ],
              answer: 'T2 = 454.72 K — the temperature climbs by the factor 1.5157 (4 to the power 0.3).',
            },
            {
              q: 'Exam-style: on the path census, compute W_B − W_A (paths B and A between 400 kPa, 0.02 m³ and 100 kPa, 0.06 m³) and explain WHY the gap exists.',
              solution: [
                'Sol. Two roads, one pair of states: price both, then explain the gap.',
                'Path B rides the top pressure through the whole expansion: W_B = 400 × 0.04 = 16.0 kJ.',
                'Path A is the smooth isotherm-like ride: W_A = 8 × ln 3 = 8.7889 kJ.',
                'Now the gap: W_B − W_A = 16.0 − 8.7889 = 7.21 kJ.',
                'Hence the why: B\u2019s rectangle pays 400 kPa on EVERY slice of the expansion, while A\u2019s pressure sags as the gas swells — the upper ride is worth 7.21 kJ more, and nothing but the order of the legs changed.',
              ],
              answer: 'W_B − W_A = 7.21 kJ — path B\u2019s rectangle rides the higher pressure throughout the expansion.',
            },
            {
              q: 'A gas is heated WHILE being compressed. Read the sign-ledger row: give the signs of Q and W, then compute ΔU for the numeric instance Q = 30 kJ in, W = 20 kJ in.',
              solution: [
                'Sol. Read the row through the convention: heat IN is +, work OUT is +.',
                'Heating: heat crosses INTO the system, so Q > 0 — here Q = +30 kJ.',
                'Compressing: the boundary moves IN, work is done ON the gas, so W < 0 — here W = −20 kJ.',
                'Now the balance: ΔU = Q − W = 30 − (−20) = 50 kJ.',
                'Hence the row\u2019s lesson: BOTH transfers push the internal energy up — the heat adds and the compression adds again.',
              ],
              answer: 'Q > 0, W < 0; ΔU = Q − W = 30 − (−20) = 50 kJ — both transfers raise the internal energy.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Exam-style: 0.5 kg of air (R = 0.287 kJ/kg·K) expands isothermally at 350 K, doubling its volume. Compute the boundary work from the mass form.',
              solution: [
                'Sol. Isothermal work written per unit mass: W = m·R·T·ln(V2/V1).',
                'Split: m = 0.5 kg, R = 0.287 kJ/kg·K, T = 350 K, V2/V1 = 2 and ln 2 = 0.69315.',
                'Now assemble the product: m·R·T = 0.5 × 0.287 × 350 = 50.225 kJ.',
                'So W = 50.225 × 0.69315 = 34.8133 kJ.',
                'Check the sign: the volume doubled — an expansion, work OUT, positive.',
              ],
              answer: 'W = 34.81 kJ (work out) — m·R·T·ln 2 at 350 K for 0.5 kg of air.',
            },
            {
              q: 'Rank the three census paths (16.0, 8.7889, 4.0 kJ) and justify the order with the pressure each road pays.',
              solution: [
                'Sol. Rank the rectangles first, then say why the order falls out.',
                'The works: W_B = 16.0 kJ, W_A = 8.7889 kJ, W_C = 4.0 kJ — same states, three prices.',
                'Now the ranking: 16.0 > 8.7889 > 4.0.',
                'The why: work is the pressure paid through each slice of volume — B pays 400 kPa on every slice, A pays a sagging pressure that averages below B, C pays only 100 kPa.',
                'Hence the rule: to price a path, ask how high it rides — the high road earns, the low road barely.',
              ],
              answer: '16.0 > 8.7889 > 4.0 kJ — the ranking follows the height each path rides above the V axis.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Exam-style: prove that on the polytropic census P2V2 − P1V1 = mR(T2 − T1), evaluate the identity (it should read 4.1257 kJ), and hence write W in the form mR(T1 − T2)/(n − 1).',
              solution: [
                'Sol. The ideal-gas law holds at BOTH ends: write it twice and subtract.',
                'Take the difference: P2V2 − P1V1 = mR·T2 − mR·T1 = mR(T2 − T1) — the identity the family rides.',
                'Now the numbers: P2V2 = 12.12574 kJ (the product at full precision), P1V1 = 8.0 kJ.',
                'So the difference: 12.12574 − 8.0 = 4.12574 kJ — the identity reads 4.1257 at four decimals; and mR = P1V1/T1 = 8.0/300 = 0.02667 kJ/K checks it: 0.02667 × (454.72 − 300) = 4.126 kJ.',
                'Hence the work: W = (P2V2 − P1V1)/(1 − n) = mR(T1 − T2)/(n − 1) = 4.12574/(−0.3) = −13.75 kJ — one identity, two forms of the same integral.',
              ],
              answer: 'P2V2 − P1V1 = mR(T2 − T1) = 4.1257 kJ; W = mR(T1 − T2)/(n − 1) = −13.75 kJ.',
            },
            {
              q: 'The older textbooks run the work-ON convention (W′ > 0 done on the system). Translate the polytropic census compression W = −13.75 kJ into that book, and state what happens to Q and to ΔU.',
              solution: [
                'Sol. Two books, one physics: translate without losing a number.',
                'The work-by book (this one): W = −13.75 kJ — compression reads negative.',
                'Now the work-on book: the same 13.75 kJ delivered TO the gas reads W′ = +13.75 kJ — the sign flips, the magnitude does not.',
                'Q is untouched: a transfer measured at the boundary keeps its reading in either book.',
                'Hence the balance: ΔU = Q − W in this book equals Q + W′ in the older one — identical ΔU, because a property\u2019s change cannot depend on the bookkeeping.',
              ],
              answer: 'W′ = +13.75 kJ (work-on); Q unchanged; ΔU identical — the conventions differ by a sign, not by physics.',
            },
          ],
        },
      ],
    },
    /* GROW-MARKER — blocks are grown section by section above this line */
  ],
}
