import type { Chapter, Lesson } from '../../../types'

/**
 * Thermodynamics — chapter 2 "The First Law for Closed Systems"
 * (OPENED + CLOSED COMPLETE by the EXAM-GAP LANE RUN 16 fire, 2026-12-13,
 * the ALL-SUBJECTS rotation slot 7's second visit — ch.1 closed COMPLETE
 * in run 7; the eng-lane collision check NEGATIVE at STATE time: the
 * sibling holds engineering-mechanics ch.5's 5.3/5.4 wave, thermodynamics
 * untouched by any other lane).
 *
 * The two seats: 2.1 'Work and Heat as Path Functions' (therm2A — 51/51,
 * 8,984 words, the isothermal census 9 x ln 3 = 9.8875 kJ, the three-path
 * proof 16.0 / 8.7889 / 4.0 kJ between the SAME states, the polytropic
 * census P2 606.29 kPa / W -13.7525 kJ / T2 454.72 K with the mR(T2-T1)
 * identity, the useful-work split 5.0 = 4.0 + 1.0 kJ, the Joule paddle
 * replication 98.1 J -> 0.0586 K and the 772.692-vs-778.169 ft-lbf/Btu
 * register, the 6x2 sign ledger, key [0,0,1,3,4]); 2.2 'The Closed-System
 * Energy Balance' (therm2B — 54/54, 7,377 words, the balance with both
 * conventions translated, KE 375 kJ / PE 313.92 kJ, the constant-pressure
 * trio 201.0 = 143.6 + 57.4 kJ EXACT with dU = m*cv*dT confirmed, the
 * A-2 register cp 1.005 / cv 0.718 / R 0.2870 with cp - cv = R derived
 * from h = u + Pv, k = 1.400, the three-process cycle's -25 kJ area read
 * with the dU_cycle = 0 law, the stirred tank 69.64 K, the brake census
 * 174.10 K, the adiabatic -78.34 K expansion, key [1,1,0,2,3]).
 *
 * THE PIN REGISTER: docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py
 * (50/50 GREEN, run BEFORE any prose — the two keys brute-checked
 * library-fresh against the live 811-lesson dump: 498 distinct tuples,
 * zero collisions, one repeated digit each per the near-permutation
 * convention, spread 5). Engine law held: both engines green before
 * assembly (A 51/51; B 54/54). The assembler keeps each seat's prefixed
 * helpers (therm2A/therm2B) and its own palette consts (c2A/c2B — the DLD
 * slate census, byte-honest); the shipped lesson objects are
 * byte-pass-through from the parts. The official ground: the GATE 2026 ME
 * syllabus Section 3 line (banked run 7, verbatim), the NCEES FE Mechanical
 * item 11 topics B/C (banked run 7), Cengel & Boles Table A-2 at 300 K
 * (three independent web copies), the Joule 1849 Royal Society record
 * (Phil. Trans. 140 (1850) 61-82) — SOURCE_LOG run-16 block.
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 */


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


/* ==================================================================
 * seat B — lesson 2.2 'The Closed-System Energy Balance'
 * Thermodynamics ch.2 'The First Law for Closed Systems'
 * (EXAM-GAP LANE RUN 16, the ALL-SUBJECTS rotation slot 7:
 * engineering/thermodynamics, second visit — ch.1 closed COMPLETE).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch02-wip/pin_check_thermo2.py
 * (50/50 GREEN, run before any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 ("zeroth and first laws of
 * thermodynamics, calculation of work and heat in various processes")
 * and the NCEES FE Mechanical CBT specs item 11 topics B/C; the air
 * register is Cengel Table A-2 at 300 K (three web copies corroborate);
 * the Joule bridge is the 1849 'Mechanical Equivalent of Heat' census.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c2B = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const f2B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm2B SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm2BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2B(x)}" y="${r2B(y)}" font-family="${f2B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm2BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2B(x1)}" y1="${r2B(y1)}" x2="${r2B(x2)}" y2="${r2B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm2BDot = (x: number, y: number, color = c2B.ink, r = 3.5): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="${r}" fill="${color}"/>`

const therm2BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm2BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2B(x)}" y="${r2B(y)}" width="${r2B(w)}" height="${r2B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm2BBar = therm2BRect

const therm2BArrow = (x1: number, y1: number, x2: number, y2: number, color = c2B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm2BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2B(x2)},${r2B(y2)} ${r2B(bx + px * 4.5)},${r2B(by + py * 4.5)} ${r2B(bx - px * 4.5)},${r2B(by - py * 4.5)}" fill="${color}"/>`
}

const therm2BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* amendment-16 helpers: number badge (>= 10.5 units, dark ink on a light disc,
   semantic colour on the ring) and a computed-width pill (label >= 9.5 units) */
const therm2BBadge = (x: number, y: number, label: string, ring: string): string =>
  `<circle cx="${r2B(x)}" cy="${r2B(y)}" r="11.5" fill="${c2B.white}" stroke="${ring}" stroke-width="2"/>` +
  therm2BTxt(x, y + 4.2, label, 11.5, c2B.ink, 'middle', '700')

const therm2BPill = (cx: number, cy: number, label: string, stroke: string, fill = c2B.white, ink = c2B.ink, size = 10): string => {
  const w = Math.round(label.length * size * 0.6 + 18)
  const h = Math.round(size * 1.9)
  return therm2BRrect(cx - w / 2, cy - h / 2, w, h, h / 2, fill, stroke, 1.8) +
    therm2BTxt(cx, cy + size * 0.36, label, size, ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* B1 — the closed-system energy box: Q in, W out, the E stack inside */
const therm2BFig1 = (o: { aria: string }): string => {
  const W = 880, H = 470
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'the closed-system energy balance as one picture', 13.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 54, 'heat and work cross the boundary; the stock inside is E = U + KE + PE', 12, c2B.mid, 'middle'))
  /* the system boundary — dashed (a decision line, not a wall) */
  p.push(`<rect x="300" y="92" width="280" height="220" rx="14" fill="${c2B.panel}" stroke="${c2B.green}" stroke-width="2.6" stroke-dasharray="8 5"/>`)
  p.push(therm2BTxt(440, 118, 'THE SYSTEM — CLOSED', 13, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(440, 136, 'fixed mass: m never changes', 10.5, c2B.mid, 'middle'))
  /* the E stack — three stores inside the boundary */
  p.push(therm2BRect(330, 150, 220, 42, c2B.white, c2B.teal, 2.2))
  p.push(therm2BTxt(440, 168, 'U — internal energy', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 185, 'the molecular stock', 10, c2B.tealInk, 'middle'))
  p.push(therm2BRect(330, 198, 220, 40, c2B.white, c2B.orange, 2.2))
  p.push(therm2BTxt(440, 214, 'KE = mV²/2 — bulk motion', 11, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 230, '1200 kg at 25 m/s → 375 kJ', 10, c2B.tealInk, 'middle'))
  p.push(therm2BRect(330, 244, 220, 36, c2B.white, c2B.green, 2.2))
  p.push(therm2BTxt(440, 259, 'PE = mgz — height in gravity', 11, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 273, '800 kg up 40 m → 313.92 kJ', 10, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 302, 'E = U + KE + PE', 12, c2B.ink, 'middle', '700'))
  /* the two transfers */
  p.push(therm2BArrow(150, 190, 294, 190, c2B.amber, 3))
  p.push(therm2BTxt(218, 172, 'Q — heat IN', 12.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(218, 210, 'through the walls', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BArrow(586, 190, 730, 190, c2B.teal, 3))
  p.push(therm2BTxt(660, 172, 'W — work OUT', 12.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(660, 210, 'piston, shaft, paddle', 10.5, c2B.tealInk, 'middle'))
  /* the balance band */
  p.push(therm2BTxt(440, 352, 'E2 − E1 = Q − W', 15, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 378, 'net energy transferred = net energy rise — the first law for a closed system', 12, c2B.mid, 'middle'))
  p.push(therm2BTxt(440, 402, 'stationary closed system: ΔKE = ΔPE = 0, so ΔU = Q − W', 12, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 426, 'per mass: e2 − e1 = q − w — divide the whole ledger by m', 12, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 452, 'the older book writes ΔU = Q + W_on — same physics, translated below', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* B2 — the constant-pressure trio bar chart with the additive read */
const therm2BFig2 = (o: { aria: string }): string => {
  const W = 880, H = 450
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'the constant-pressure trio: 2 kg of air heated 300 → 400 K at constant P', 13.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 54, 'the heat arrives as 201.0 kJ and splits: 143.6 kJ stores, 57.4 kJ leaves as boundary work', 12, c2B.mid, 'middle'))
  const base = 380, scale = 1.2
  /* Q bar */
  p.push(therm2BBar(150, base - 201.0 * scale, 150, 201.0 * scale, c2B.white, c2B.teal, 2.4))
  p.push(therm2BTxt(225, base - 201.0 * scale - 12, 'Q = 201.0 kJ', 12.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(225, 250, 'heat in', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(225, 268, 'm·cp·ΔT', 10.5, c2B.tealInk, 'middle'))
  /* ΔU bar */
  p.push(therm2BBar(365, base - 143.6 * scale, 150, 143.6 * scale, c2B.white, c2B.orange, 2.4))
  p.push(therm2BTxt(440, base - 143.6 * scale - 12, 'ΔU = 143.6 kJ', 12.5, c2B.orange, 'middle', '700'))
  p.push(therm2BTxt(440, 300, 'stored', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 318, 'm·cv·ΔT', 10.5, c2B.tealInk, 'middle'))
  /* W bar */
  p.push(therm2BBar(580, base - 57.4 * scale, 150, 57.4 * scale, c2B.white, c2B.amber, 2.4))
  p.push(therm2BTxt(655, base - 57.4 * scale - 12, 'W = 57.4 kJ', 12.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(655, 342, 'out', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(655, 358, 'm·R·ΔT', 10.5, c2B.tealInk, 'middle'))
  /* the additive read: dashed line at the Q level across the ΔU + W span */
  p.push(therm2BLine(365, base - 201.0 * scale, 730, base - 201.0 * scale, c2B.sep, 1.6, '5 4'))
  p.push(therm2BTxt(547, base - 201.0 * scale - 12, '143.6 + 57.4 = 201.0 — the additive read', 11.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(332, 350, '=', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(547, 350, '+', 18, c2B.amber, 'middle', '700'))
  /* axis */
  p.push(therm2BLine(110, base, 790, base, c2B.ink, 2))
  p.push(therm2BTxt(225, 400, 'heat supplied: Q', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 400, 'internal-energy rise: ΔU', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(655, 400, 'boundary work: W', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(440, 432, 'Q − W = 201.0 − 57.4 = 143.6 kJ = ΔU — the additive read IS the balance', 12, c2B.tealInk, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* B3 — the h = u + Pv fold and the cp − cv = R ladder */
const therm2BFig3 = (o: { aria: string }): string => {
  const W = 880, H = 440
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'enthalpy is a combination, and the combination fixes a relation: cp − cv = R', 13.5, c2B.ink, 'middle', '700'))
  /* left card — the fold */
  p.push(therm2BTxt(250, 88, 'THE FOLD: h = u + Pv', 13, c2B.tealInk, 'middle', '700'))
  p.push(therm2BRrect(50, 100, 400, 240, 10, c2B.white, c2B.sep, 1.6))
  p.push(therm2BRect(80, 130, 100, 70, c2B.panel, c2B.orange, 2.2))
  p.push(therm2BTxt(130, 162, 'u', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(130, 184, 'kJ/kg', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(205, 172, '+', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BRect(230, 130, 100, 70, c2B.panel, c2B.green, 2.2))
  p.push(therm2BTxt(280, 162, 'Pv', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(280, 184, 'kJ/kg', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(355, 172, '=', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BRrect(380, 130, 60, 70, 8, c2B.panel, c2B.teal, 2.4))
  p.push(therm2BTxt(410, 172, 'h', 18, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(250, 230, '1 kPa·m³ = 1 kJ — Pv carries energy units', 11.5, c2B.amber, 'middle', '700'))
  p.push(therm2BTxt(250, 254, 'the flow-work term — energy per kilogram, not a new store', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(250, 278, 'H = U + PV;  per mass: h = u + Pv', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(250, 302, 'ideal gas: Pv = RT, so h = u + RT', 11.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(250, 326, 'enthalpy is a state quantity — it belongs to the state', 10.5, c2B.mid, 'middle'))
  /* right card — the ladder */
  p.push(therm2BTxt(665, 88, 'THE LADDER: cp − cv = R', 13, c2B.tealInk, 'middle', '700'))
  p.push(therm2BRrect(480, 100, 370, 240, 10, c2B.white, c2B.sep, 1.6))
  const rows: Array<{ y: number; f: string; n: string; stroke: string; fill: string }> = [
    { y: 115, f: 'dh = du + R·dT', n: 'differentiate h = u + RT', stroke: c2B.ink, fill: c2B.panel },
    { y: 172, f: 'cp·dT = cv·dT + R·dT', n: 'dh = cp dT, du = cv dT substituted', stroke: c2B.ink, fill: c2B.panel },
    { y: 229, f: 'cp − cv = R', n: 'the common dT cancels — Mayer\u2019s relation', stroke: c2B.amber, fill: c2B.white },
    { y: 286, f: '1.005 − 0.718 = 0.287', n: 'the air register certifies it: kJ/kg·K', stroke: c2B.green, fill: c2B.panel },
  ]
  for (const rr of rows) {
    p.push(therm2BRrect(505, rr.y, 320, 44, 8, rr.fill, rr.stroke, 1.8))
    p.push(therm2BTxt(665, rr.y + 19, rr.f, 12, c2B.ink, 'middle', '700'))
    p.push(therm2BTxt(665, rr.y + 36, rr.n, 10, c2B.mid, 'middle'))
  }
  p.push(therm2BArrow(665, 161, 665, 170, c2B.ink, 1.8))
  p.push(therm2BArrow(665, 218, 665, 227, c2B.ink, 1.8))
  p.push(therm2BArrow(665, 275, 665, 284, c2B.ink, 1.8))
  /* bottom band */
  p.push(therm2BTxt(440, 385, 'why enthalpy exists: constant-pressure heat must cover the u rise AND the Pv push — h folds both into one number', 12.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 410, 'at constant volume the Pv term never moves, which is why cv — not cp — prices the rigid tank', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* B4 — the three-process census cycle on P-V */
const therm2BFig4 = (o: { aria: string }): string => {
  const W = 880, H = 500
  const p: string[] = []
  p.push(therm2BTxt(440, 30, 'the three-process cycle on P-V: counterclockwise means net work IN', 13.5, c2B.ink, 'middle', '700'))
  /* axes: P up, V right; P 100 kPa -> y 275, 200 -> y 130; V 0.50 -> x 220, 1.00 -> x 740 */
  p.push(therm2BLine(140, 90, 140, 420, c2B.ink, 2.4))
  p.push(therm2BLine(140, 420, 800, 420, c2B.ink, 2.4))
  p.push(therm2BTxt(132, 104, 'P kPa', 11, c2B.ink, 'end'))
  p.push(therm2BTxt(806, 424, 'V m³', 11, c2B.ink, 'start'))
  p.push(therm2BTxt(132, 134, '200', 11, c2B.mid, 'end'))
  p.push(therm2BTxt(132, 279, '100', 11, c2B.mid, 'end'))
  p.push(therm2BTxt(220, 440, '0.50', 11, c2B.mid, 'middle'))
  p.push(therm2BTxt(740, 440, '1.00', 11, c2B.mid, 'middle'))
  p.push(therm2BLine(140, 130, 800, 130, c2B.sep, 1.4, '4 4'))
  p.push(therm2BLine(140, 275, 800, 275, c2B.sep, 1.4, '4 4'))
  p.push(therm2BLine(220, 130, 220, 420, c2B.sep, 1.4, '4 4'))
  p.push(therm2BLine(740, 130, 740, 420, c2B.sep, 1.4, '4 4'))
  /* the shaded triangle = the net work area */
  p.push(`<polygon points="740,275 740,130 220,130" fill="${c2B.panel}" stroke="none"/>`)
  /* the three legs */
  p.push(therm2BLine(740, 275, 740, 130, c2B.green, 2.6))
  p.push(therm2BLine(740, 130, 220, 130, c2B.red, 2.6))
  p.push(therm2BLine(220, 130, 740, 275, c2B.teal, 2.6))
  /* direction arrows (counterclockwise: up, left, down-right) */
  p.push(therm2BArrow(740, 220, 740, 196, c2B.ink, 2.2))
  p.push(therm2BArrow(500, 130, 465, 130, c2B.ink, 2.2))
  p.push(therm2BArrow(542, 220, 566, 226, c2B.ink, 2.2))
  /* state points and labels */
  p.push(therm2BDot(740, 275, c2B.ink, 5))
  p.push(therm2BDot(740, 130, c2B.ink, 5))
  p.push(therm2BDot(220, 130, c2B.ink, 5))
  p.push(therm2BTxt(740, 297, '1: 100 kPa, 1.00 m³', 11, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(752, 150, '2: 200 kPa, 1.00 m³', 11, c2B.tealInk, 'start'))
  p.push(therm2BTxt(215, 110, '3: 200 kPa, 0.50 m³', 11, c2B.tealInk, 'middle'))
  /* leg labels */
  p.push(therm2BTxt(752, 205, '1→2 constant-V, W12 = 0', 10.5, c2B.green, 'start', '700'))
  p.push(therm2BTxt(510, 108, '2→3 constant-P compression, W23 = −100 kJ', 11, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(420, 252, '3→1 straight line, W31 = +75 kJ', 10.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(420, 270, 'average P = 150 kPa, ΔV = 0.50 m³', 10.5, c2B.tealInk, 'middle'))
  /* the reads */
  p.push(therm2BPill(480, 308, 'W_net = −25 kJ', c2B.amber, c2B.white, c2B.ink, 11))
  p.push(therm2BPill(480, 340, 'triangle area = 25 kJ = |W_net|', c2B.teal, c2B.panel, c2B.ink, 11))
  /* bottom band */
  p.push(therm2BTxt(440, 390, 'the cyclic integral ∫ dE = 0: the state function returns home, so Q_net = W_net = −25 kJ', 12.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(440, 414, 'counterclockwise: net work IN and net heat OUT — the refrigerator-shaped loop', 11.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(460, 436, 'clockwise flips every sign: the engine-shaped loop pays net work OUT', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* S1 — the cycle\u2019s three-work ledger around the triangle */
const therm2BSol1 = (o: { aria: string }): string => {
  const W = 780, H = 400
  const p: string[] = []
  p.push(therm2BTxt(390, 28, 'the three-work ledger: each leg prices its own W, the sum closes at −25 kJ', 13, c2B.ink, 'middle', '700'))
  /* axes: P 100 -> y 230, 200 -> y 130; V 0.50 -> x 340, 1.00 -> x 590 */
  p.push(therm2BLine(90, 110, 90, 330, c2B.ink, 2.2))
  p.push(therm2BLine(90, 330, 700, 330, c2B.ink, 2.2))
  p.push(therm2BTxt(82, 134, '200', 10.5, c2B.mid, 'end'))
  p.push(therm2BTxt(82, 234, '100', 10.5, c2B.mid, 'end'))
  p.push(therm2BTxt(340, 348, '0.50', 10.5, c2B.mid, 'middle'))
  p.push(therm2BTxt(590, 348, '1.00', 10.5, c2B.mid, 'middle'))
  p.push(`<polygon points="590,230 590,130 340,130" fill="${c2B.panel}" stroke="none"/>`)
  p.push(therm2BLine(590, 230, 590, 130, c2B.green, 2.4))
  p.push(therm2BLine(590, 130, 340, 130, c2B.red, 2.4))
  p.push(therm2BLine(340, 130, 590, 230, c2B.teal, 2.4))
  p.push(therm2BArrow(590, 200, 590, 176, c2B.ink, 2))
  p.push(therm2BArrow(500, 130, 470, 130, c2B.ink, 2))
  p.push(therm2BArrow(490, 190, 514, 196, c2B.ink, 2))
  p.push(therm2BDot(590, 230, c2B.ink, 4.5))
  p.push(therm2BDot(590, 130, c2B.ink, 4.5))
  p.push(therm2BDot(340, 130, c2B.ink, 4.5))
  p.push(therm2BTxt(602, 238, '1', 11, c2B.tealInk, 'start', '700'))
  p.push(therm2BTxt(602, 138, '2', 11, c2B.tealInk, 'start', '700'))
  p.push(therm2BTxt(340, 118, '3', 11, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(602, 175, '1→2: W12 = 0', 10.5, c2B.green, 'start', '700'))
  p.push(therm2BTxt(465, 112, '2→3: W23 = −100 kJ', 10.5, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(430, 225, '3→1: W31 = +75 kJ', 10.5, c2B.teal, 'middle', '700'))
  p.push(therm2BPill(390, 282, 'W_net = Q_net = −25 kJ', c2B.amber, c2B.white, c2B.ink, 11))
  p.push(therm2BTxt(390, 366, 'W12 = 0, W23 = −100 kJ, W31 = +75 kJ → W_net = −25 kJ', 12, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(390, 388, 'the loop closes: ∫ dE = 0, so Q_net = W_net = −25 kJ — net heat OUT', 11.5, c2B.tealInk, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* S2 — the KE → brake-heat bar: 375 kJ flowing into the air\u2019s u */
const therm2BSol2 = (o: { aria: string }): string => {
  const W = 780, H = 390
  const p: string[] = []
  p.push(therm2BTxt(390, 28, 'the brake census: 375 kJ of motion dies into 3 kg of trapped air', 13, c2B.ink, 'middle', '700'))
  const base = 320
  /* the car\u2019s KE bar */
  p.push(therm2BBar(90, base - 150, 130, 150, c2B.white, c2B.red, 2.4))
  p.push(therm2BTxt(155, base - 162, '375 kJ', 12.5, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(155, base - 80, 'KE', 14, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(155, base - 60, 'mV²/2', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(155, 342, 'the moving car', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(155, 358, '1200 kg at 25 m/s', 10.5, c2B.mid, 'middle'))
  /* the transfer arrow */
  p.push(therm2BArrow(240, base - 75, 380, base - 75, c2B.ink, 3))
  p.push(therm2BTxt(310, base - 95, 'the brakes dump every joule', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(310, base - 52, 'no heat escapes, no work is done', 10.5, c2B.tealInk, 'middle'))
  /* the air\u2019s ΔU bar */
  p.push(therm2BBar(400, base - 150, 130, 150, c2B.white, c2B.teal, 2.4))
  p.push(therm2BTxt(465, base - 162, '375 kJ', 12.5, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(465, base - 80, 'ΔU', 14, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(465, base - 60, 'm·cv·ΔT', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(465, 342, '3 kg of air at constant V', 10.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(465, 358, 'rigid tank: W = 0', 10.5, c2B.mid, 'middle'))
  /* the read panel */
  p.push(therm2BRrect(560, 150, 190, 130, 10, c2B.white, c2B.amber, 2))
  p.push(therm2BTxt(655, 178, 'THE READ', 11, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(655, 202, 'ΔT = 375 ÷ 2.154', 11.5, c2B.ink, 'middle'))
  p.push(therm2BTxt(655, 226, '= 174.10 K', 13, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(655, 250, 'heat capacity: 3 × 0.718', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(655, 268, 'the air\u2019s u takes it all', 10, c2B.mid, 'middle'))
  p.push(therm2BTxt(390, 380, 'kinetic energy is not a keeper — at rest, the car\u2019s motion survives only as internal energy', 11.5, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

/* S3 — the adiabatic expansion sketch with the ledger card */
const therm2BSol3 = (o: { aria: string }): string => {
  const W = 780, H = 410
  const p: string[] = []
  p.push(therm2BTxt(390, 28, 'the adiabatic ledger: the gas pays its boundary work out of its own internal energy', 13, c2B.ink, 'middle', '700'))
  /* the cylinder */
  p.push(therm2BRect(150, 140, 14, 130, c2B.panel, c2B.ink, 2.2))
  p.push(therm2BRect(430, 140, 14, 130, c2B.panel, c2B.ink, 2.2))
  p.push(therm2BRect(164, 140, 266, 130, c2B.panel, 'none', 0))
  p.push(therm2BRect(330, 140, 26, 130, c2B.white, c2B.green, 2.4))
  p.push(therm2BArrow(320, 112, 420, 112, c2B.orange, 2.6))
  p.push(therm2BTxt(370, 98, 'the piston moves out', 11, c2B.orange, 'middle', '700'))
  p.push(therm2BTxt(245, 195, '0.8 kg of air', 12, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(245, 217, 'Q = 0 — insulated', 11, c2B.red, 'middle', '700'))
  p.push(therm2BTxt(245, 237, 'Wb = 45 kJ crosses out', 11, c2B.amber, 'middle', '700'))
  /* the ledger card */
  p.push(therm2BRrect(480, 120, 280, 170, 10, c2B.white, c2B.ink, 1.8))
  p.push(therm2BTxt(620, 148, 'THE LEDGER', 11, c2B.tealInk, 'middle', '700'))
  p.push(therm2BTxt(620, 174, 'Q = 0 — insulated walls', 11, c2B.ink, 'middle'))
  p.push(therm2BTxt(620, 196, 'W = +45 kJ', 11, c2B.ink, 'middle'))
  p.push(therm2BTxt(620, 218, 'ΔU = Q − W = −45 kJ', 11.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(620, 244, 'ΔT = −45 ÷ 0.5744', 11, c2B.ink, 'middle'))
  p.push(therm2BTxt(620, 266, '= −78.34 K', 13, c2B.teal, 'middle', '700'))
  p.push(therm2BTxt(620, 284, 'heat capacity: 0.8 × 0.718', 10, c2B.mid, 'middle'))
  /* bottom band */
  p.push(therm2BTxt(390, 340, 'the temperature falls 78.34 K — expansion work is paid from u', 12.5, c2B.ink, 'middle', '700'))
  p.push(therm2BTxt(390, 366, 'the gas does not cool because heat leaves; it cools because work leaves', 11.5, c2B.tealInk, 'middle'))
  p.push(therm2BTxt(390, 392, 'Q = 0 is the adiabatic promise: the boundary work is the only transfer', 11, c2B.mid, 'middle'))
  return therm2BSvg(W, H, o.aria, p)
}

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

export const lessonTherm2B: Lesson = {
  id: 'therm-closed-system-energy-balance',
  number: '2.2',
  title: 'The Closed-System Energy Balance',
  concepts: [
    'the energy balance',
    'internal energy',
    'enthalpy',
    'specific heats',
    'ideal-gas relations',
    'cyclic processes',
  ],
  objectives: [
    'write the closed-system energy balance E2 − E1 = Q − W, collapse it for the stationary system, and translate it between the two sign conventions without losing a joule',
    'price the three energy stores — U, KE = mV²/2 and PE = mgz — and decide when the mechanical stores may be dropped from the balance',
    'run the constant-pressure trio and read Q = ΔH = m·cp·ΔT, explaining why ΔH − ΔU is exactly the boundary work',
    'derive and apply Mayer\u2019s relation cp − cv = R and the ratio k = cp/cv against the 300 K air register',
    'close cyclic processes with ∮dE = 0 and Q_net = W_net, pricing the loop\u2019s area for size and its direction for sign',
  ],
  prerequisites: ['therm-work-heat-path-functions', 'therm-systems-boundaries-properties', 'therm-processes-and-cycles'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-a2-air-heat-capacities', 'joule-1849-mechanical-equivalent'],
  blocks: [
    { kind: 'heading', text: 'The Balance: Energy\u2019s Ledger Law' },
    {
      kind: 'para',
      text: 'Chapter 1 taught you to draw the boundary and read the states; lesson 2.1 priced the two transfers, work and heat, and swore them to their paths. One instrument remains, and it is the instrument the whole book serves: the BALANCE — the single accounting equation that says what the transfers do to the stock. The first law of thermodynamics is that equation, and for the closed system — a fixed mass of stuff behind a boundary that energy crosses but mass does not — it fits on one line: $E_2 - E_1 = Q - W$. Read it as an accountant: the net energy transferred to the system equals the net rise in the energy the system stores. Nothing appears from nowhere; nothing vanishes without a receipt.',
    },
    {
      kind: 'para',
      text: 'The intuition is a bank account. The system\u2019s energy E is the balance; heat Q and work W are the two modes of deposit and withdrawal — heat the transfer driven by temperature difference, work the transfer driven by a force moving through distance. A tank of gas warmed by a flame is a deposit of heat; the same gas pushing a piston is a withdrawal of work; a stirred, insulated tank is a deposit of work with the heat window shuttered. Every device in this book — every engine cycle, every compressor, every brake — is this one account receiving transfers and re-pricing its stock. The balance\u2019s genius is that it does not care HOW the energy moved, only HOW MUCH crossed and in which direction.',
    },
    {
      kind: 'para',
      text: 'What is E? The total energy of the system is the sum of three stores: $E = U + KE + PE$. The internal energy U is the molecular stock — the translational, rotational, vibrational and binding energy of the matter itself. The kinetic energy $KE = \\tfrac{1}{2} m V^2$ prices the bulk motion of the system as a whole, and the potential energy $PE = m g z$ prices its height in the earth\u2019s gravity with g = 9.81 m/s². U is intrinsically thermodynamic; KE and PE are mechanics loaned to the ledger. Most of the processes this book studies are stationary — the system as a whole neither speeds up nor rises — and for them ΔKE = ΔPE = 0, so the balance collapses to its workhorse form: $\\Delta U = Q - W$.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Where the examiners land on this material',
      text: 'GATE 2026 ME, Section 3, owns the line *zeroth and first laws of thermodynamics, calculation of work and heat in various processes* — the balance of this lesson is the first-law half of that line, and the constant-pressure trio, the rigid tank and the cycle below are the calculation-of-work-and-heat half exactly. The FE Mechanical specs list item 11 topics B (*energy balances*) and C (*processes*) — the balance, the trio and the cyclic closure are those two topics at exam weight. University papers ask the same three moves: write the balance, kill the dead term (W in rigid tanks, Q behind insulation), solve for the asked rise.',
    },
    {
      kind: 'para',
      text: 'One picture is worth the whole derivation: one box, two arrows, three stores. The figure below is the balance you will redraw freehand in every first-law answer — heat crossing in through the walls, work crossing out through a moving boundary or a shaft, and inside the dashed line the stock E = U + KE + PE that absorbs the net transfer.',
    },
    {
      kind: 'figure',
      caption: 'The closed-system energy balance as one picture: heat Q crosses in, work W crosses out, and the stock E = U + KE + PE inside changes by exactly the net transfer — the figure every first-law answer redraws.',
      svg: therm2BFig1({ aria: 'A closed-system box with a dashed boundary holding three stacked energy bars labelled U internal energy, KE bulk motion and PE height in gravity; an amber arrow labelled Q heat IN crosses in from the left, a teal arrow labelled W work OUT crosses out to the right; beneath, the balance reads E2 minus E1 equals Q minus W with the stationary form delta U equals Q minus W.' }),
    },
    { kind: 'terms', items: [
      { term: 'energy balance', def: 'the closed-system statement of the first law: E2 − E1 = Q − W — the net energy transferred to the system equals the net rise in the energy it stores' },
      { term: 'total energy E', def: 'the sum of the three stores, E = U + KE + PE; extensive, measured in kJ; the per-mass form is e = u + ke + pe' },
      { term: 'internal energy U', def: 'the molecular store — translational, rotational, vibrational and binding energy of the matter itself; a property of the state, indifferent to the path' },
      { term: 'kinetic energy KE', def: 'the bulk-motion store, KE = mV²/2, with V the speed of the system as a whole relative to the earth; convert km/h by dividing by 3.6' },
      { term: 'potential energy PE', def: 'the elevation store, PE = m·g·z at g = 9.81 m/s²; it prices height in the earth\u2019s gravity' },
      { term: 'stationary closed system', def: 'a closed system whose bulk stays put — ΔKE = ΔPE = 0 — so the balance collapses to ΔU = Q − W' },
      { term: 'enthalpy H', def: 'the accounting combination H = U + PV; per mass h = u + Pv; NOT a new energy form but the bookkeeper of constant-pressure processes' },
      { term: 'specific heat cp', def: 'the heat per kilogram per kelvin at constant pressure: cp prices Q = ΔH = m·cp·ΔT; for air at 300 K, 1.005 kJ/kg·K' },
      { term: 'specific heat cv', def: 'the heat per kilogram per kelvin at constant volume: cv prices Q = ΔU = m·cv·ΔT; for air at 300 K, 0.718 kJ/kg·K' },
      { term: 'Mayer\u2019s relation', def: 'cp − cv = R for any ideal gas; for air 1.005 − 0.718 = 0.287 kJ/kg·K — the difference of the specific heats is the gas constant' },
      { term: 'adiabatic', def: 'zero heat transfer, Q = 0 — insulation, not constant temperature; the balance then reads ΔU = −W' },
      { term: 'cyclic process', def: 'a process chain whose final state equals its initial state; every state function\u2019s cyclic integral vanishes, so ∮dE = 0 and Q_net = W_net' },
    ] },

    { kind: 'heading', text: 'The Three Stores and the Census That Prices Them' },
    {
      kind: 'para',
      text: 'The two mechanical stores deserve one worked census each, because exam questions love to bury the balance under a conversion. Kinetic energy: a 1200 kg car at 90 km/h. The conversion comes first — 90 km/h is 90,000 metres over 3600 seconds, exactly 25 m/s — and only then does the formula fire: KE = 0.5 × 1200 × 25² = 375,000 J = 375 kJ. Feed the km/h value straight in and the answer inflates by a factor of 3,600 squared; the /3.6 bridge is the most-marked slip in the first-law questions.',
    },
    {
      kind: 'example',
      title: 'The moving car: a 1200 kg car travels at 90 km/h. Report its kinetic energy.',
      steps: [
        'Sol. Split: convert the speed, then price the store.',
        'Take the conversion: 90 km/h = 90,000/3600 = 25 m/s — never feed km/h to a joule formula.',
        'Now the store: KE = mV²/2 = 0.5 × 1200 × 25² = 375,000 J.',
        'So KE = 375 kJ — the census Section 5 will brake into 3 kg of trapped air.',
      ],
      answer: 'KE = 0.5 × 1200 × 25² = 375 kJ',
    },
    {
      kind: 'para',
      text: 'When is the mechanical stock NOT dead weight? Whenever the system as a whole moves or rises: the aircraft at cruise carries its KE and PE into every energy audit; a hydro plant\u2019s penstock prices elevation honestly; a flywheel banks rotational speed as KE. The stationary-system collapse ΔU = Q − W is a modelling DECISION, not a law of nature — the full balance E2 − E1 = Q − W always stands behind it. Exam papers signal the collapse with words like *rigid*, *stationary*, *the tank sits*; when the wording is missing, price all three stores.',
    },
    {
      kind: 'para',
      text: 'Potential energy: the same discipline with height. Raise 800 kg through 40 m at g = 9.81 m/s² and the store gains PE = 800 × 9.81 × 40 = 313,920 J = 313.92 kJ. Real hoists are lossy, and the efficiency is where the balance earns its keep: an 85%-efficient motor must DRAW 313.92/0.85 = 369.32 kJ of electrical energy to bank that 313.92 kJ of elevation, and the missing 55.40 kJ leaves as heat in the windings and gearbox. The first law audited around the whole machine: 369.32 in, 313.92 stored, 55.40 out.',
    },
    {
      kind: 'example',
      title: 'The warehouse lift: 800 kg raised 40 m by an 85%-efficient motor. Report the stored rise and the electrical bill.',
      steps: [
        'Sol. Split: the store, then the motor\u2019s tax.',
        'Take the store: PE = m·g·z = 800 × 9.81 × 40 = 313,920 J = 313.92 kJ.',
        'Now the efficiency: the motor delivers 0.85 of its input as lift, so E_el = 313.92/0.85 = 369.32 kJ.',
        'Hence the ledger: 369.32 kJ in, 313.92 kJ stored, 55.40 kJ out as winding heat.',
      ],
      answer: 'PE = 313.92 kJ; the 85% motor draws 369.32 kJ',
    },
    {
      kind: 'para',
      text: 'Internal energy has no such formula at this stage — and the absence is deliberate. U is the molecular stock: for the ideal gas it is a function of temperature alone (the kinetic theory\u2019s result, which a later chapter proves); for anything else it also depends on phase and specific volume. What the balance needs is only the CHANGE ΔU, and changes are what the specific heats price. That is the register this lesson builds: nobody needs the absolute U — thermodynamics tabulates u = 0 wherever it likes — because ΔU always arrives through m·cv·ΔT or m·cp·ΔT for the ideal gas, and the constants sit in a three-line table you will meet below.',
    },

    { kind: 'heading', text: 'Two Conventions, One Physics' },
    {
      kind: 'para',
      text: 'Every balance inherits a bookkeeping choice: which direction of work counts positive. This book writes W as WORK OUT positive — the gas pushing its piston bills the surroundings — so the balance reads $\\Delta U = Q - W$. The older physics texts write WORK ON positive — compression deposits — and their balance reads $\\Delta U = Q + W_{on}$. The two are the same equation wearing different signs: W_on = −W_by always, so 201.0 − 57.4 and 201.0 + (−57.4) land on the same 143.6 kJ. What is NOT negotiable is mixing the books mid-solution: pick a convention, price every term inside it, and translate only at the end.',
    },
    {
      kind: 'table',
      caption: 'The two sign conventions translated on the trio\u2019s census: heat needs no translation, the work sign flips, and ΔU — the state rise — cannot tell which book you kept.',
      head: ['the quantity', 'the work-by book: ΔU = Q − W', 'the work-on book: ΔU = Q + W_on'],
      rows: [
        ['heat Q added', 'Q = +201.0 kJ', 'Q = +201.0 kJ — deposits need no translation'],
        ['boundary work', 'W = +57.4 kJ — out is positive', 'W_on = −57.4 kJ — the system did the pushing'],
        ['the balance on the trio', 'ΔU = 201.0 − 57.4 = 143.6 kJ', 'ΔU = 201.0 + (−57.4) = 143.6 kJ'],
        ['the verdict', 'same physics, same ΔU', 'same physics, same ΔU — never mix the books'],
      ],
    },
    {
      kind: 'para',
      text: 'A worked translation makes the habit concrete. Price the trio\u2019s census in the work-on book: heat Q = +201.0 kJ (untranslated — a deposit is a deposit in either book), work W_on = −57.4 kJ — the minus saying the system did the pushing — and the balance ΔU = Q + W_on = 201.0 + (−57.4) = 143.6 kJ. Identical physics, identical answer, different bookkeeping. The danger is only the MIXTURE: price Q in one book and W in the other and the balance silently doubles the work — 201.0 + 57.4 = 258.4 kJ, a number that looks confident and is wrong by exactly two works.',
    },

    { kind: 'heading', text: 'The Constant-Pressure Trio: Where Enthalpy Earns Its Keep' },
    {
      kind: 'para',
      text: 'Now the lesson\u2019s crown census, chosen because it exercises every tool at once. Take 2 kg of air in a piston-cylinder device and heat it at CONSTANT PRESSURE from 300 K to 400 K — the piston rides outward so the pressure never leaves its value. Three numbers price the process. The heat: at constant pressure the ideal gas takes Q = m·cp·ΔT = 2 × 1.005 × 100 = 201.0 kJ. The boundary work: W = m·R·ΔT = 2 × 0.287 × 100 = 57.4 kJ — the gas swells and pushes the piston out. The stored rise: the balance demands ΔU = Q − W = 201.0 − 57.4 = 143.6 kJ. And the check that makes the trio a proof rather than three separate sums: the cv route gives ΔU = m·cv·ΔT = 2 × 0.718 × 100 = 143.6 kJ — EXACT, to the decimal, because cp − cv = R guarantees it. The figure below prices the split as a bar chart: 143.6 + 57.4 = 201.0, the additive read.',
    },
    {
      kind: 'figure',
      caption: 'The constant-pressure trio priced as a bar chart: the 201.0 kJ of heat splits into 143.6 kJ stored and 57.4 kJ pushed out — the additive read 143.6 + 57.4 = 201.0 IS the balance.',
      svg: therm2BFig2({ aria: 'A bar chart of the constant-pressure trio: a tall teal bar for Q at 201.0 kJ labelled heat in m times cp times delta T, an orange bar for delta U at 143.6 kJ labelled stored, and a shorter amber bar for W at 57.4 kJ labelled out; a dashed line at the Q level shows the additive read 143.6 plus 57.4 equals 201.0.' }),
    },
    {
      kind: 'para',
      text: 'The fourth number is the lesson\u2019s new quantity. ΔH = m·cp·ΔT = 201.0 kJ — which is exactly Q. That is the enthalpy READING: at constant pressure, the heat supplied equals the enthalpy rise, because the enthalpy rise folds the stored 143.6 kJ and the pushed-out 57.4 kJ into one number. ΔH − ΔU = 201.0 − 143.6 = 57.4 kJ IS the boundary work — that is WHY enthalpy appears in constant-pressure accounting: the heat must fund both the stock and the push, and H is the ledger that carries both on one line.',
    },
    {
      kind: 'derivation',
      title: 'Why the constant-pressure heat is the enthalpy rise',
      statement: 'An ideal gas of mass m is heated in a piston-cylinder device at constant pressure, from T1 to T2. Show that the heat supplied equals the enthalpy rise: Q = ΔH = m·cp·ΔT.',
      steps: [
        { label: 'Write the balance', explanation: 'The closed-system balance gives Q − W = ΔU, so the heat must cover the stored rise AND the boundary work: Q = ΔU + W.' },
        { label: 'Price the work', explanation: 'At constant pressure the boundary work is W = P·ΔV = m·R·(T2 − T1) — the ideal-gas law read at fixed P, where the volume change and the temperature change are proportional.' },
        { label: 'Price the store', explanation: 'The stored rise is ΔU = m·cv·(T2 − T1); substitute both prices into the balance.' },
        { label: 'Fold with Mayer', explanation: 'Q = m·cv·ΔT + m·R·ΔT = m·(cv + R)·ΔT, and Mayer\u2019s relation cv + R = cp collapses the fold into one coefficient.' },
      ],
      result: '$Q_{P} = \\Delta U + W = \\Delta H = m\\,c_p\\,\\Delta T$ — the constant-pressure heat is the enthalpy rise, boundary work included',
    },
    {
      kind: 'para',
      text: 'Enthalpy is not a fifth energy form. The definition h = u + Pv builds it from quantities already on the books: u the molecular stock, Pv the flow-work term — and the product Pv carries units of energy per kilogram, because 1 kPa·m³ = 1 kJ exactly (1,000 N/m² × 1 m³ = 1,000 N·m = 1,000 J). H = U + PV; per mass h = u + Pv. Nothing new is being stored — enthalpy is an accounting convenience with one beautiful property: it is a state quantity (u and Pv both are), and for the ideal gas it collapses to a function of temperature alone. The figure below folds h from its parents and then walks the ladder from the fold to Mayer\u2019s relation.',
    },
    {
      kind: 'figure',
      caption: 'Enthalpy folded from its parents: h = u + Pv with the 1 kPa·m³ = 1 kJ bridge, and the ladder that walks the fold to Mayer\u2019s relation cp − cv = R — the air register certifies the last rung to the third decimal.',
      svg: therm2BFig3({ aria: 'Left card: the fold h equals u plus Pv drawn as an orange u block plus a green Pv block equal to a teal h block, with the 1 kPa metre cubed equals 1 kJ bridge labelled. Right card: a four-rung ladder from dh equals du plus R dT down to cp minus cv equals R, ending at the air register read 1.005 minus 0.718 equals 0.287.' }),
    },
    {
      kind: 'derivation',
      title: 'The Mayer relation from the fold h = u + Pv',
      statement: 'For an ideal gas, show from the definition h = u + Pv that cp − cv = R.',
      steps: [
        { label: 'Fold the definition', explanation: 'h ≡ u + Pv is a combination of state quantities; for the ideal gas Pv = RT, so h = u + RT — enthalpy, too, depends on temperature alone.' },
        { label: 'Differentiate', explanation: 'dh = du + R·dT — every term is a state quantity, so each owns an exact differential.' },
        { label: 'Name the derivatives', explanation: 'By definition dh = cp·dT and du = cv·dT for the ideal gas — each specific heat prices its own state rise.' },
        { label: 'Cancel dT', explanation: 'cp·dT = cv·dT + R·dT; for any change with dT ≠ 0, divide the common dT out.' },
      ],
      result: '$c_p - c_v = R$ — for air, $1.005 - 0.718 = 0.287$ kJ/kg·K, certified against $R_u/M = 8.314/28.97$',
    },
    {
      kind: 'para',
      text: 'The relations earn their keep on the air register — Cengel\u2019s Table A-2 at 300 K, the standard exam values, corroborated across three independent copies when this lesson was pinned. Air: cp = 1.005, cv = 0.718, R = 0.2870 kJ/kg·K, k = cp/cv = 1.3997 ≈ 1.400, molar mass M = 28.97 kg/kmol, universal gas constant R_u = 8.314 kJ/kmol·K. Both routes to R agree: cp − cv = 1.005 − 0.718 = 0.287, and R_u/M = 8.314/28.97 = 0.2870. A register whose difference, ratio and molar bridge all close is a register you can trust under exam pressure.',
    },
    {
      kind: 'table',
      caption: 'The air register at 300 K — the five values every first-law computation on air rides, with the relations that bind them.',
      head: ['property of air (at 300 K)', 'symbol', 'value', 'the relation that carries it'],
      rows: [
        ['specific heat at constant pressure', 'cp', '1.005 kJ/kg·K', 'Q = m·cp·ΔT at constant P; also ΔH = m·cp·ΔT'],
        ['specific heat at constant volume', 'cv', '0.718 kJ/kg·K', 'Q = m·cv·ΔT at constant V; ΔU = m·cv·ΔT always'],
        ['gas constant of air', 'R', '0.2870 kJ/kg·K', 'R = cp − cv = 0.287; also R = R_u/M = 8.314/28.97'],
        ['specific-heat ratio', 'k', '1.400', 'k = cp/cv = 1.005/0.718 = 1.3997 ≈ 1.400'],
        ['molar mass', 'M', '28.97 kg/kmol', 'with R_u = 8.314 kJ/kmol·K, R = R_u/M'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution: the register is a 300 K snapshot',
      text: 'The register\u2019s values are the constant-specific-heat approximations at 300 K. Real cp and cv creep upward with temperature, so long-span problems — a turbine inlet thousands of kelvin above room temperature — should use the tabulated u and h functions instead of m·cp·ΔT. For the exam\u2019s bread-and-butter spans of one or two hundred kelvin, the constant values price the census to three honest decimals. And keep the deeper caution of the next section in mind: cp prices heat only when the PRESSURE is the constant thing.',
    },

    { kind: 'heading', text: 'Constant Volume: The Rigid Tank\u2019s One-Term Balance' },
    {
      kind: 'para',
      text: 'Kill the piston and the balance simplifies from the other end. In a rigid tank dV = 0 whatever the pressure does, so W = 0 — lesson 2.1\u2019s first census — and the balance collapses to $Q = \\Delta U$. For the ideal gas that is Q = m·cv·ΔT: the cv route IS the rigid-tank route, which is why cv exists as a separate register value. Cool 1.5 kg of air from 500 K to 300 K behind rigid walls and Q = ΔU = 1.5 × 0.718 × (−200) = −215.4 kJ — the negative sign is the heat LEAVING, 215.4 kJ of molecular stock draining out through the walls as the air cools.',
    },
    {
      kind: 'example',
      title: 'The rigid-tank cooling: 1.5 kg of air cools from 500 K to 300 K behind rigid walls. Report W, Q and ΔU.',
      steps: [
        'Sol. Split: the fixed volume kills the work first.',
        'Take the work: W = 0 — dV = 0 whatever the pressure does.',
        'Now the balance: ΔU = Q − 0, so Q = ΔU = m·cv·ΔT = 1.5 × 0.718 × (−200).',
        'So Q = −215.4 kJ: the negative sign is the heat leaving — 215.4 kJ out through the walls.',
      ],
      answer: 'W = 0; Q = ΔU = −215.4 kJ (heat out)',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Caution: heat does not always raise temperature',
      text: 'Every Q = m·cv·ΔT computation carries a hidden assumption: the substance stays in ONE phase. At 1 atmosphere, boiling water sits at exactly 100 °C while heat pours in — every joule goes into breaking the liquid\u2019s bonds (the latent heat), not into the thermometer. The same quiet period governs melting ice. The balance never lies in either regime — ΔU still equals Q − W — but the ΔT route needs the sensible regime, where no phase change walks off with the heat. The pure-substances chapter and the physical-chemistry shelf own the two-phase arithmetic; this lesson\u2019s flag is simply: check the phase before you reach for m·cv·ΔT.',
    },

    { kind: 'heading', text: 'Work Without Heat: Stirring, Braking, Expanding' },
    {
      kind: 'para',
      text: 'Set Q = 0 and the work becomes the whole story — three exam-class scenes. First, the stirred insulated tank: a rigid tank (Wb = 0 — no boundary can move) whose paddle wheel delivers 25 kJ of shaft work to 0.5 kg of air. The balance reads ΔU = Q − W = 0 − (−25) = +25 kJ: the shaft\u2019s work stores entirely as molecular stock, and the temperature climbs ΔT = 25,000/(0.5 × 718) = 69.64 K. This is Joule\u2019s bridge at exam scale — the experiment 2.1 recounted, where stirring work became heat\u2019s EFFECT without any heat ever crossing anything.',
    },
    {
      kind: 'para',
      text: 'Second, the brake. A 1200 kg car at 90 km/h carries the 375 kJ of kinetic energy from Section 2; brake it to rest and that motion has nowhere to go but molecular stock. Dump the 375 kJ into 3 kg of air trapped at constant volume: ΔU = +375 kJ, W = 0, and the temperature climbs ΔT = 375/(3 × 0.718) = 174.10 K. Kinetic energy is not a keeper: stationary, the car\u2019s motion survives only as warmth — the balance\u2019s coldest-eyed view of what braking actually is.',
    },
    {
      kind: 'para',
      text: 'Third, the adiabatic expansion — the scene where the balance earns its keep in reverse. Insulate a piston-cylinder holding 0.8 kg of air (Q = 0) and let the gas expand quasi-statically, doing Wb = 45 kJ on the piston. The balance: ΔU = Q − W = 0 − 45 = −45 kJ. The gas PAID for the boundary work out of its own stock, and the temperature reads the bill: ΔT = −45/(0.8 × 0.718) = −78.34 K. The gas cools although no heat ever left — the sentence every adiabatic answer needs, and the trap every multiple-choice option sets.',
    },
    {
      kind: 'example',
      title: 'The stirred insulated tank: 0.5 kg of air, Q = 0, Wb = 0, and a stirrer delivers 25 kJ of shaft work. Report ΔU and ΔT.',
      steps: [
        'Sol. Split: the transfers, then the balance, then the temperature.',
        'Take the transfers: only the shaft crosses — W_shaft = 25 kJ in, Q = 0, Wb = 0.',
        'Now the balance: ΔU = Q − W = 0 − (−25) = +25 kJ.',
        'So ΔT = 25,000/(0.5 × 718) = 69.64 K — the Joule bridge at exam scale.',
      ],
      answer: 'ΔU = +25 kJ; ΔT = 69.64 K',
    },

    { kind: 'heading', text: 'Cycles: The Balance Goes Around' },
    {
      kind: 'para',
      text: 'Close the loop and the balance produces its most elegant read. A CYCLE is a process chain whose final state equals its initial state — and because energy E is a state function, indifferent to paths, the net change around any cycle is exactly zero: ∮dE = 0. The balance then forces the transfers to balance each other: Q_net = W_net. Whatever work the cycle does, the heat supplies; whatever heat leaves, the work pays for. Engine or refrigerator, the loop\u2019s ledger must close.',
    },
    {
      kind: 'para',
      text: 'The census: three processes on the P-V plane. State 1 sits at 100 kPa, 1.00 m³. Leg 1→2 heats at constant volume to 200 kPa, the volume locked at 1.00 m³ — W12 = 0. Leg 2→3 compresses at constant pressure to 0.50 m³ — W23 = 200 × (0.50 − 1.00) = −100 kJ, work in. Leg 3→1 returns along a straight line, which rides its average pressure of 150 kPa: W31 = 150 × (1.00 − 0.50) = +75 kJ, work out. The ledger: W_net = 0 − 100 + 75 = −25 kJ. The triangle\u2019s enclosed area prices the same read independently: ½ × 0.50 × 100 = 25 kJ = |W_net| — the loop encloses its own net work. The figure below plots all three legs, the shaded triangle and the direction of travel.',
    },
    {
      kind: 'figure',
      caption: 'The three-process census cycle on P-V: the counterclockwise loop encloses a 25 kJ triangle, the legs sum to W_net = −25 kJ, and ∮dE = 0 forces Q_net to match — net work IN, net heat OUT.',
      svg: therm2BFig4({ aria: 'A P-V plot of the three-process cycle: state 1 at 100 kPa and 1.00 cubic metres, state 2 at 200 kPa and 1.00, state 3 at 200 kPa and 0.50; a green constant-volume leg up, a red constant-pressure compression leg left, a teal straight-line return leg down-right; the triangular area shaded with pills reading W net equals minus 25 kJ and triangle area equals 25 kJ.' }),
    },
    {
      kind: 'para',
      text: 'The direction is the physics. The census loop runs 1→2→3→1 counterclockwise on P-V, and counterclockwise means W_net negative: net work comes IN, net heat goes OUT (Q_net = W_net = −25 kJ). It is a refrigerator-shaped loop — the surroundings pay, the loop dumps the balance as heat. Reverse the order — run the same three states clockwise — and every sign flips: net work OUT, net heat IN, the engine-shaped loop every power plant runs. Same triangle, same area, opposite direction: the area prices the SIZE, the direction prices the SIGN.',
    },
    {
      kind: 'example',
      title: 'The cycle census: 1 (100 kPa, 1.00 m³) → 2 (200 kPa, 1.00 m³) at constant V → 3 (200 kPa, 0.50 m³) at constant P → straight line back to 1. Report the three works and W_net.',
      steps: [
        'Sol. Split: price each leg, then sum the ledger.',
        'Take leg 1→2: W12 = 0 — constant volume, however hard the pressure climbs.',
        'Now leg 2→3: W23 = P·ΔV = 200 × (0.50 − 1.00) = −100 kJ — compression, work IN.',
        'Now leg 3→1: the straight line rides its average pressure, W31 = 150 × (1.00 − 0.50) = +75 kJ.',
        'So W_net = 0 − 100 + 75 = −25 kJ — and the triangle\u2019s area ½ × 0.50 × 100 = 25 kJ confirms the size.',
        'Hence Q_net = W_net = −25 kJ, because ∮dE = 0 around any cycle.',
      ],
      answer: 'W12 = 0, W23 = −100 kJ, W31 = +75 kJ; W_net = Q_net = −25 kJ',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why ∮dE = 0 is the deepest line in the lesson',
      text: 'Work and heat are path functions — 2.1 proved it with three routes between one pair of states — yet their DIFFERENCE is a state function. The balance ΔU = Q − W manufactures a path-independent quantity out of two path-dependent ones. Around a closed loop the manufactured quantity must return to its start, which is why the cycle\u2019s transfers must balance: Q_net = W_net. Every cyclic device in engineering — engines, refrigerators, heat pumps, and the gas and vapour cycles of later chapters — lives inside this one line.',
    },

    { kind: 'heading', text: 'The Exam Corner: What This Lesson Is Actually Tested On' },
    {
      kind: 'para',
      text: 'Cross-reference 2.1\u2019s census and the balance closes those loops too. The isothermal-mass work — 0.5 kg of air at 350 K doubling its volume, W = mRT ln 2 = 34.8133 kJ — rides this balance as well: an isothermal ideal gas banks ΔU = 0, so the balance demands Q = W and every joule of boundary work out arrives as heat in. And the polytropic identity P2V2 − P1V1 = mR(T2 − T1) = 4.1257 kJ on 2.1\u2019s census states is the same ideal-gas fold that made the trio consistent: PV products ARE mRT products, which is why cp − cv = R and the polytropic works both land on mRΔT.',
    },
    {
      kind: 'para',
      text: 'The exam\u2019s asked moves, in order of frequency. One: write the balance and kill the dead term — W = 0 in rigid tanks, Q = 0 behind insulation, ΔKE = ΔPE = 0 for stationary systems. Two: price the surviving store with the right specific heat — cv at constant volume, cp at constant pressure, cv inside every ΔT read of an ideal gas regardless of path. Three: close cycles with Q_net = W_net, pricing the loop\u2019s area for size and its direction for sign. Four: translate conventions only at the end, naming which book you kept. Every worked line above ran exactly these four moves — nothing on the exam is a fifth move.',
    },
    {
      kind: 'para',
      text: 'A last word on honesty with the units. The trio\u2019s arithmetic ran on kJ and kJ/kg·K throughout; the stirring and braking censuses mixed J and kJ and survived because the conversion was made before the division — 25,000 J over 0.5 × 718 J/K, 375,000 J over 3 × 718 J/K. The kJ-side habit — Q = 201.0, W = 57.4, ΔU = 143.6 — and the J-side habit — ΔT = 25,000/359 — are the same discipline: convert once, at the front of the solution, and never let a kilojoule meet a joule inside one denominator.',
    },

    { kind: 'heading', text: 'Check yourself before moving on' },
    {
      kind: 'quiz',
      title: 'The Closed-System Energy Balance — five questions',
      items: [
        {
          q: 'A closed system runs from state 1 to state 2 with no change in kinetic or potential energy. The energy balance in its most-used form reads',
          options: [
            'E2 − E1 = Q + W — heat and work both add to the stock',
            'ΔU = Q − W: the net energy transferred equals the net energy rise',
            'Q = ΔU + W with W always positive',
            'ΔU = W − Q — work stores, heat drains',
            'ΔU = 0 for any closed system, since energy is conserved',
          ],
          answer: 1,
          explain: 'For the stationary closed system the balance is ΔU = Q − W: heat in minus work out equals the rise in stored internal energy. Option 0 smuggles the work-on convention into the work-by book; options 2 and 3 reverse or over-constrain the ledger (W is signed, not always positive); option 4 denies the balance itself — conservation governs the transfers, not the stock.',
        },
        {
          q: 'For air modelled as an ideal gas, cp − cv equals',
          options: [
            'zero — the two specific heats of an ideal gas are equal',
            'R = 0.287 kJ/kg·K — the gas constant, by Mayer\u2019s relation',
            'k = 1.400 — the specific-heat ratio',
            'cp itself, 1.005 kJ/kg·K',
            'cv × R = 0.206 kJ/kg·K',
          ],
          answer: 1,
          explain: 'Mayer\u2019s relation cp − cv = R is exact for the ideal gas: 1.005 − 0.718 = 0.287 kJ/kg·K, and the molar route R_u/M = 8.314/28.97 certifies it. Option 2 is the RATIO k = cp/cv, not the difference; option 0 denies the relation the register proves; options 3 and 4 are not differences of the pair at all.',
        },
        {
          q: 'Heat Q is supplied to an ideal gas in a piston-cylinder device while the pressure stays constant. The heat supplied equals',
          options: [
            'ΔH = m·cp·ΔT — the enthalpy rise, boundary work included',
            'ΔU = m·cv·ΔT — the internal-energy rise alone',
            'the boundary work m·R·ΔT alone',
            'zero — constant pressure means no energy crosses',
            'ΔH − ΔU, the difference of the two rises',
          ],
          answer: 0,
          explain: 'At constant pressure Q = ΔH = m·cp·ΔT: the heat covers the u rise AND the Pv push in one bill. Option 1 is the constant-volume reading — it forgets the boundary work the piston did; option 2 counts only the work; option 3 denies the transfer; option 4 is the difference 57.4 kJ, which is the work, not the heat.',
        },
        {
          q: 'A three-process cycle runs counterclockwise on the P-V plane with legs priced W12 = 0, W23 = −100 kJ and W31 = +75 kJ. Over the whole cycle',
          options: [
            'W_net = +25 kJ — net work OUT, net heat IN',
            'W_net = 0 because the state returns home',
            'W_net = −25 kJ and Q_net = −25 kJ: net work IN, net heat OUT',
            'Q_net = 0 because the loop encloses a triangle',
            'W_net = −100 kJ — the largest leg sets the net',
          ],
          answer: 2,
          explain: 'The legs sum to 0 − 100 + 75 = −25 kJ, and since ∮dE = 0 over any cycle, Q_net = W_net = −25 kJ. Option 0 is the clockwise engine-shaped reading; option 1 confuses the state function (which returns) with the path functions (which accumulate); option 3 misreads the enclosed area, which prices |W_net| = 25 kJ; option 4 forgets the other two legs.',
        },
        {
          q: 'A rigid insulated tank holds 0.5 kg of air. A paddle wheel stirs it, delivering 25 kJ of shaft work. The air\u2019s temperature rises by',
          options: [
            '0 K — with no heat transfer nothing can warm',
            '50 K — 25 kJ divided by the 0.5 kg mass',
            '34.8 K — the isothermal-mass work divided out',
            '69.64 K — ΔU = 25 kJ over the heat capacity m·cv = 0.359 kJ/K',
            '174.10 K — the brake census\u2019s answer',
          ],
          answer: 3,
          explain: 'With Q = 0 and Wb = 0 the shaft work stores entirely as internal energy: ΔT = 25,000 J / (0.5 × 718 J/K) = 69.64 K — the Joule bridge. Option 0 forgets work as a transfer; option 1 divides by mass without the specific heat; option 2 recycles 2.1\u2019s isothermal census number; option 4 is the 3-kg brake tank, a different vessel.',
        },
      ],
    },
    {
      kind: 'exercises',
      title: 'The Closed-System Energy Balance — exercise set',
      sets: [
        { level: 'L1', questions: [
          {
            q: 'Air — 2 kg — is heated at constant pressure from 300 K to 400 K. Using cp = 1.005 kJ/kg·K, compute the heat supplied.',
            solution: [
              'Sol. Split: the constant-pressure heat law, then the arithmetic.',
              'Take the law: at constant pressure the ideal gas takes Q = m·cp·ΔT.',
              'Now the numbers: Q = 2 × 1.005 × (400 − 300) = 2 × 1.005 × 100.',
              'So Q = 201.0 kJ — and at constant pressure that heat is also the enthalpy rise ΔH.',
              'Check: the balance will demand W = Q − ΔU; 2.1\u2019s m·R·ΔT read prices 57.4 kJ, and 201.0 − 57.4 = 143.6 kJ = m·cv·ΔT — everything closes.',
            ],
            answer: 'Q = m·cp·ΔT = 2 × 1.005 × 100 = 201.0 kJ',
          },
          {
            q: 'A 1200 kg car moves at 90 km/h. Compute its kinetic energy, converting the speed honestly first.',
            solution: [
              'Sol. Split: convert, then apply KE = mV²/2.',
              'Take the conversion: 90 km/h = 90,000 m / 3600 s = 25 m/s.',
              'Now the store: KE = 0.5 × 1200 × 25² = 600 × 625 = 375,000 J.',
              'Hence KE = 375 kJ — the stock Section 5 brakes into 3 kg of trapped air.',
            ],
            answer: 'KE = 0.5 × 1200 × 25² = 375 kJ (90 km/h = 25 m/s)',
          },
        ] },
        { level: 'L2', questions: [
          {
            q: 'A rigid tank holds 1.5 kg of air which cools from 500 K to 300 K. Report W, Q and ΔU for the air.',
            solution: [
              'Sol. Split: rigid walls fix the volume, so start with the work.',
              'Take the work first: W = 0, because dV = 0 whatever the pressure does.',
              'Now the balance: ΔU = Q − W = Q − 0 = Q.',
              'So Q = ΔU = m·cv·ΔT = 1.5 × 0.718 × (300 − 500) = 1.5 × 0.718 × (−200) = −215.4 kJ.',
              'Hence the sign: Q negative means heat LEFT the air — 215.4 kJ flowed out through the walls.',
            ],
            answer: 'W = 0; Q = ΔU = −215.4 kJ — heat out of the tank',
          },
          {
            q: 'State Mayer\u2019s relation for the ideal gas and verify it on the air register (cp = 1.005, cv = 0.718 kJ/kg·K). Name the difference.',
            solution: [
              'Sol. Split: the relation, the arithmetic, then the name.',
              'Take the relation: for any ideal gas, cp − cv = R — Mayer\u2019s relation.',
              'Now the check: 1.005 − 0.718 = 0.287 kJ/kg·K.',
              'And the cross-check: R = R_u/M = 8.314/28.97 = 0.2870 kJ/kg·K — the same number by the molar route.',
              'Hence the name: the difference of the specific heats is the gas constant R of air.',
            ],
            answer: 'cp − cv = 1.005 − 0.718 = 0.287 kJ/kg·K = R, the gas constant of air',
          },
          {
            q: 'A hoist raises an 800 kg crate through 40 m. Taking g = 9.81 m/s², compute the potential-energy rise; then the electrical energy an 85%-efficient motor must draw.',
            solution: [
              'Sol. Split: the store, then the motor\u2019s tax.',
              'Take the rise: PE = m·g·z = 800 × 9.81 × 40 = 313,920 J.',
              'So the stock gains 313.92 kJ of potential energy.',
              'Now the efficiency: the motor converts 85% of its electrical input into lift, so E_el = 313.92/0.85.',
              'Hence E_el = 369.32 kJ — and the missing 55.40 kJ leaves as heat in the windings.',
            ],
            answer: 'PE = 313.92 kJ; the 85% motor draws 313.92/0.85 = 369.32 kJ',
          },
        ] },
        { level: 'L3', questions: [
          {
            q: 'For the constant-pressure trio (2 kg of air, 300 → 400 K at constant P), show that the balance\u2019s ΔU and the cv route agree exactly.',
            solution: [
              'Sol. Split: two routes to ΔU — the balance and the cv law.',
              'Take the balance route: ΔU = Q − W = 201.0 − 57.4 = 143.6 kJ.',
              'Now the cv route: ΔU = m·cv·ΔT = 2 × 0.718 × 100 = 143.6 kJ.',
              'Check: the routes agree to the decimal — and they must, because cp − cv = R makes m·cp·ΔT − m·R·ΔT ≡ m·cv·ΔT.',
              'Hence the trio is a consistency proof, not three separate facts.',
            ],
            answer: 'ΔU = 201.0 − 57.4 = 143.6 kJ = m·cv·ΔT — exact, by cp − cv = R',
          },
          {
            q: 'Compute the specific-heat ratio k for air from the register, and state what k prices on the P-V plane.',
            solution: [
              'Sol. Split: the ratio, then its geometric job.',
              'Take the register: k = cp/cv = 1.005/0.718 = 1.3997.',
              'So k = 1.400 to the register\u2019s three-decimal precision.',
              'Now the job: k prices the STEEPNESS of the adiabatic path $P V^{k} = \\text{constant}$ on P-V — between the isotherm (k = 1) and the constant-volume vertical (k → ∞).',
              'Hence k = 1.400: air\u2019s adiabats climb 1.4 decades of pressure per decade of compression — the dial lesson 2.1 drew.',
            ],
            answer: 'k = 1.005/0.718 = 1.3997 ≈ 1.400 — the adiabatic steepness on P-V',
          },
          {
            q: 'The three-process cycle: 1 (100 kPa, 1.00 m³) → constant-V to 2 (200 kPa, 1.00 m³) → constant-P compression to 3 (200 kPa, 0.50 m³) → straight line back to 1. Compute W_net and Q_net.',
            solution: [
              'Sol. Split: price each leg\u2019s boundary work, then let the cycle close the heat.',
              'Take leg 1→2: constant volume, dV = 0, so W12 = 0.',
              'Now leg 2→3: constant pressure, W23 = P·ΔV = 200 × (0.50 − 1.00) = −100 kJ — compression, work IN.',
              'Now leg 3→1: the straight line, W31 = average P × ΔV = 150 × (1.00 − 0.50) = +75 kJ.',
              'So W_net = 0 − 100 + 75 = −25 kJ; the triangle\u2019s area ½ × 0.50 × 100 = 25 kJ confirms |W_net|.',
              'Hence the close: ∮dE = 0 over a cycle, so Q_net = W_net = −25 kJ — net heat leaves the loop.',
            ],
            answer: 'W_net = −25 kJ; Q_net = −25 kJ; the triangle area 25 kJ = |W_net|',
            figures: [
              {
                caption: 'The three-work ledger around the counterclockwise loop: W12 = 0, W23 = −100 kJ, W31 = +75 kJ — the legs sum to −25 kJ and the heat follows.',
                svg: therm2BSol1({ aria: 'A small P-V triangle with state 1 at 100 kPa and 1.00 cubic metres, state 2 at 200 and 1.00, state 3 at 200 and 0.50; each leg carries its work badge: W12 = 0 on the vertical leg, W23 = −100 kJ on the top leg, W31 = +75 kJ on the diagonal; a pill reads W net equals Q net equals −25 kJ.' }),
              },
            ],
          },
        ] },
        { level: 'L4', questions: [
          {
            q: 'A rigid insulated tank holds 0.5 kg of air. A stirrer delivers 25 kJ of shaft work. Find ΔU and the temperature rise (cv = 0.718 kJ/kg·K).',
            solution: [
              'Sol. Split: the transfers, then the balance, then the temperature.',
              'Take the transfers: Q = 0 (insulated), Wb = 0 (rigid walls), W_shaft = 25 kJ IN.',
              'Now the balance: ΔU = Q − W = 0 − (−25) = +25 kJ — shaft work IN stores as internal energy.',
              'So the temperature: ΔT = ΔU/(m·cv) = 25,000 J / (0.5 × 718 J/K) = 25,000/359.',
              'Hence ΔT = 69.64 K — the Joule bridge: stirring work becomes molecular stock.',
            ],
            answer: 'ΔU = +25 kJ; ΔT = 25000/(0.5 × 718) = 69.64 K',
          },
          {
            q: 'For the constant-pressure trio, ΔH = 201.0 kJ while ΔU = 143.6 kJ. Account for the difference and say why enthalpy — not internal energy — is the constant-pressure bookkeeper.',
            solution: [
              'Sol. Split: the difference, then the why.',
              'Take the difference: ΔH − ΔU = 201.0 − 143.6 = 57.4 kJ.',
              'Now identify it: 57.4 kJ is exactly the boundary work m·R·ΔT the gas did against the piston.',
              'So ΔH = ΔU + W_boundary: the enthalpy rise folds the stored energy and the pushing bill into one number.',
              'Hence the bookkeeping: at constant pressure the heat Q pays both, so Q = ΔH — enthalpy is the natural ledger of every constant-P process.',
            ],
            answer: 'ΔH − ΔU = 57.4 kJ = the boundary work; at constant P, Q = ΔH because the heat covers both u and Pv',
          },
          {
            q: 'A 1200 kg car at 90 km/h brakes to rest; the 375 kJ of kinetic energy heats 3 kg of air trapped in a constant-volume vessel. Compute the air\u2019s temperature rise.',
            solution: [
              'Sol. Split: the dying store, then the receiving tank.',
              'Take the store: the car\u2019s KE = 0.5 × 1200 × 25² = 375 kJ — all of it becomes heat in the brakes.',
              'Now the tank: constant volume, so W = 0 and ΔU = Q = +375 kJ.',
              'So the temperature: ΔT = 375,000 J / (3 × 718 J/K) = 375,000/2154.',
              'Hence ΔT = 174.10 K — motion, denied its kinetic form, survives as molecular stock.',
            ],
            answer: 'ΔT = 375/(3 × 0.718) = 174.10 K — the brake census',
            figures: [
              {
                caption: 'The KE-to-heat waterfall: the car\u2019s 375 kJ of motion flows into 3 kg of trapped air and reappears as a 174.10 K temperature rise.',
                svg: therm2BSol2({ aria: 'Two equal bars joined by an arrow: the car\u2019s kinetic energy bar of 375 kJ, and the trapped air\u2019s internal-energy rise bar of 375 kJ; a read panel computes delta T = 375 divided by 2.154 = 174.10 kelvin.' }),
              },
            ],
          },
        ] },
        { level: 'L5', questions: [
          {
            q: 'A warehouse lift raises an 800 kg pallet 40 m. The motor converts 85% of its electrical input into mechanical lift. Compute the electrical energy per lift and the energy lost to heat.',
            solution: [
              'Sol. Split: the store, the efficiency tax, then the loss.',
              'Take the store: PE = 800 × 9.81 × 40 = 313,920 J = 313.92 kJ.',
              'Now the efficiency: E_el × 0.85 = 313.92, so E_el = 313.92/0.85 = 369.32 kJ.',
              'So the loss: 369.32 − 313.92 = 55.40 kJ — motor windings and gearbox warm by exactly that much.',
              'Hence the balance around the machine: 369.32 in, 313.92 stored, 55.40 out as heat — the first law audited on a forklift.',
            ],
            answer: 'E_el = 313.92/0.85 = 369.32 kJ; 55.40 kJ becomes heat',
          },
          {
            q: 'A piston-cylinder holds 0.8 kg of air behind insulated walls. The gas expands quasi-statically, doing Wb = 45 kJ of boundary work while Q = 0. Compute ΔU and the temperature change.',
            solution: [
              'Sol. Split: the adiabatic promise, then the balance, then the temperature.',
              'Take the promise: Q = 0 — insulated walls pass no heat.',
              'Now the balance: ΔU = Q − W = 0 − 45 = −45 kJ: the stock pays the work bill in full.',
              'So the temperature: ΔT = ΔU/(m·cv) = −45,000 J / (0.8 × 718 J/K) = −45,000/574.4.',
              'Hence ΔT = −78.34 K — the gas cools although no heat ever left it.',
            ],
            answer: 'ΔU = −45 kJ; ΔT = −45000/(0.8 × 718) = −78.34 K',
            figures: [
              {
                caption: 'The adiabatic expansion sketch: the piston moves out for 45 kJ of boundary work while Q = 0 — the ledger closes at ΔU = −45 kJ and ΔT = −78.34 K.',
                svg: therm2BSol3({ aria: 'A horizontal cylinder with 0.8 kg of air behind insulated walls, the piston moving out with an arrow labelled 45 kJ of boundary work; a ledger card reads Q = 0, W = +45 kJ, delta U = −45 kJ, and delta T = −78.34 kelvin.' }),
              },
            ],
          },
        ] },
        { level: 'L6', questions: [
          {
            q: 'For the three-process census cycle, prove that ∮dE = 0 by enumerating the three legs\u2019 ΔU values from the balance, then deduce Q_net = W_net = −25 kJ.',
            solution: [
              'Sol. Split: write the balance per leg, sum the rises, and watch the state function close the books.',
              'Take leg 1→2: constant-V heating — W12 = 0, so ΔU12 = Q12 > 0; the pressure doubles at fixed volume, so T doubles and ΔU12 = m·cv·(T2 − T1) > 0.',
              'Now leg 2→3: constant-P compression — T3/T2 = V3/V2 = 0.5, so ΔU23 = m·cv·(T3 − T2) < 0: the gas surrenders stock as it surrenders volume.',
              'Now leg 3→1: the straight-line return — note PV = 100 × 1.00 = 200 × 0.50 = 100 kPa·m³ at BOTH ends, so T3 = T1 and ΔU31 = 0 exactly.',
              'So the sum: ΔU12 + ΔU23 + ΔU31 = m·cv·[(T2 − T1) + (T3 − T2) + (T1 − T3)] = 0 — the temperature terms cancel leg by leg.',
              'Hence ∮dE = 0: U is a state function, so the cycle\u2019s net stock change is zero whatever the paths were — and therefore Q_net = W_net = −25 kJ.',
            ],
            answer: '∮dE = 0 because the per-leg ΔU terms telescope to m·cv·(T1 − T1) = 0; hence Q_net = W_net = −25 kJ',
          },
          {
            q: 'Translate the constant-pressure trio into the work-on convention: report W_by and W_on, and verify that ΔU = Q + W_on lands on the same 143.6 kJ.',
            solution: [
              'Sol. Split: the two books, then the translation, then the check.',
              'Take the by-book: Q = +201.0 kJ in; W_by = +57.4 kJ out; ΔU = Q − W_by = 201.0 − 57.4 = 143.6 kJ.',
              'Now the on-book: heat needs no translation, Q = +201.0 kJ; the same push reads W_on = −57.4 kJ — work ON the system is negative when the system does the pushing.',
              'So the on-book balance: ΔU = Q + W_on = 201.0 + (−57.4) = 143.6 kJ.',
              'Hence the verdict: 143.6 kJ either way — the conventions are two bindings of one ledger, and ΔU is the same state rise under both.',
            ],
            answer: 'W_by = +57.4 kJ, W_on = −57.4 kJ; ΔU = 201.0 + (−57.4) = 143.6 kJ — identical physics',
          },
        ] },
      ],
    },
    { kind: 'formula', name: 'Closed-system energy balance', latex: 'E_2 - E_1 = Q - W', note: 'the net energy transferred equals the net energy rise; per mass e2 − e1 = q − w' },
    { kind: 'formula', name: 'Stationary collapse', latex: '\\Delta U = Q - W \\;\\equiv\\; Q + W_{\\text{on}}', note: 'ΔKE = ΔPE = 0 for the stationary system; the two conventions share one physics' },
    { kind: 'formula', name: 'Kinetic energy', latex: 'KE = \\tfrac{1}{2} m V^2', note: 'V in m/s — convert km/h by dividing by 3.6' },
    { kind: 'formula', name: 'Potential energy', latex: 'PE = m g z', note: 'g = 9.81 m/s²; the elevation store' },
    { kind: 'formula', name: 'Constant-pressure heat', latex: 'Q_P = \\Delta H = m c_p \\Delta T', note: 'W = m R ΔT rides along; ΔH − ΔU = the boundary work' },
    { kind: 'formula', name: 'Constant-volume heat', latex: 'Q_V = \\Delta U = m c_v \\Delta T', note: 'W = 0 in the rigid tank; the cv route is the rigid-tank route' },
    { kind: 'formula', name: 'Mayer and the ratio', latex: 'c_p - c_v = R, \\qquad k = c_p / c_v', note: 'air at 300 K: R = 0.287 kJ/kg·K and k = 1.400' },
    { kind: 'formula', name: 'Cycle closure', latex: 'Q_{\\text{net}} = W_{\\text{net}}', note: '∮dE = 0 over a cycle — the state function returns home; the area prices size, the direction prices sign' },

    /* GROW-MARKER — blocks are grown section by section above this line */
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'first-law-closed-systems',
  title: 'The First Law for Closed Systems',
  summary:
    'The first law as the closed system’s ledger, taught in two lessons: work and heat as path functions (the ∫P dV boundary work on the piston–cylinder, the three-path proof 16.0 vs 8.79 vs 4.0 kJ between the same states, the polytropic dial with the −13.75 kJ / 606.29 kPa / 454.72 K compression census, the useful-work split 4.0 of 5.0 kJ with the atmosphere’s 1.0 kJ tax, the four work modes and three heat modes, Joule’s 1849 paddle wheel — 98.1 J stirring 400 g of water 0.0586 K warmer, his 772.692 ft·lbf/Btu within 0.7% of the modern 778.169 — and the sign-convention ledger’s 12 verdict cells); and the closed-system energy balance (E2 − E1 = Q − W with the two conventions translated, the KE 375 kJ / PE 313.92 kJ bookkeeping, the constant-pressure trio’s EXACT consistency 201.0 = 143.6 + 57.4 kJ with ΔU = m·cv·ΔT confirmed, air’s Table A-2 register cp 1.005 / cv 0.718 / R 0.2870 kJ/kg·K with cp − cv = R derived from h = u + Pv, the three-process cycle’s −25 kJ area read with ∆dE = 0, the stirred-tank 69.64 K rise, the brake census 174.10 K, and the adiabatic −78.34 K expansion — the gas pays for the work from u).',
  status: 'complete',
  lessons: [lessonTherm2A, lessonTherm2B],
}
