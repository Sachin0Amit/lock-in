import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT C (retry) — lesson 7.3 "Rectifiers and Transistors" (id
 * mod-rectifiers-and-transistors, export lessonMod7C). EXAM-GAP LANE RUN 67
 * whole-chapter swarm, modern-physics ch.7 'Semiconductor Devices', part
 * file for the orchestrator to assemble into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/
 * GROUND.md S3 (the census of pin_check_mod7.py, 139/139 GREEN pre-prose)
 * and recomputed by docs/research/mod-ch07-wip/v-mod7C.ts (71/71 GREEN) —
 * the engine wins over prose. The SEAT C register: the π arithmetic
 * 1/π = 0.31831 and 2/π = 0.63662 (the exact 2× beat); the ripple
 * registers 1.21 / 0.48 with the engine values 1.2112 / 0.4834; the
 * efficiency registers 40.6 / 81.2 percent with the exact identity
 * 8/π² = 2 × 4/π²; the PIV registers (half-wave V_m, center-tap 2V_m,
 * bridge V_m); the frequency registers (half-wave f_out = f_in, full-wave
 * f_out = 2f_in); the capacitor filter ledger Vr ≈ I/(2fC) worked at
 * V_m = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz → Vr = 5.0 V, V_dc ≈ 7.5 V;
 * the V_m = 20 dc ledgers 6.3662 / 12.7324 V; the V_m = 12 exercise
 * ledgers 3.8197 / 7.6394 V; the center-tap PIV worked at 15 V → 30 V;
 * history: transistor 1947, Kilby 1958, Noyce 1959.
 *
 * Quiz key [2, 0, 0, 4, 1] (pinned in spec-mod7C.md, probed FREE against
 * the live shipped library; pairwise distinct book-wide). Prerequisites:
 * mod-pn-junction, mod-doping-and-carriers (both WRITTEN). Sources:
 * codata-2018, openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus. STUDY-NEVER-REPRODUCE: every figure, quiz item and
 * exercise below is OUR OWN engine-checked arithmetic on OUR OWN values;
 * the OpenStax ground and the standard registers are absorbed and named,
 * never copied.
 */

/* ------------------------------------------------------------------ */
/* seat C palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Cp = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — the input wave
  green: '#16a34a', // structure strokes — axes, kept humps
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — mean lines, guides
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // diode triangles, average lines
  orange: '#ea580c', // accent — output humps, key values
  red: '#dc2626', // blocked paths, ripple brackets
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Cf = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* svg helpers (every <text> carries the white halo; strokes >= 1.2;   */
/* labels >= 11px; minus is U+2212; no hyphens inside text content)    */
/* ------------------------------------------------------------------ */
const m7Csvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" font-family="${m7Cf}">` +
  (Array.isArray(body) ? body.join('') : body) +
  '</svg>'

const m7Ctxt = (x: number, y: number, s: string, size = 13, color = m7Cp.ink, anchor = 'middle', weight = 'normal'): string =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" stroke="#ffffff" stroke-width="3" paint-order="stroke">${s}</text>`

const m7Cline = (x1: number, y1: number, x2: number, y2: number, color = m7Cp.ink, w = 2, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round" />`

const m7Crect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${rx ? ` rx="${rx}"` : ''} />`

const m7Cdot = (x: number, y: number, color = m7Cp.ink, r = 3.5): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" stroke="#ffffff" stroke-width="1.4" />`

const m7Cpath = (d: string, color: string, w = 2.2, dash = '', fill = 'none'): string =>
  `<path d="${d}" fill="${fill}" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linejoin="round" stroke-linecap="round" />`

/** arrowhead polygon + stub line, pointing from (x1,y1) to (x2,y2) */
const m7Carrow = (x1: number, y1: number, x2: number, y2: number, color = m7Cp.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const s = 9
  const bx = x2 - s * ux
  const by = y2 - s * uy
  const px = -uy
  const py = ux
  const head =
    `<polygon points="${x2},${y2} ${bx - 0.45 * s * px},${by - 0.45 * s * py} ${bx + 0.45 * s * px},${by + 0.45 * s * py}" fill="${color}" stroke="#ffffff" stroke-width="1.2" />`
  return m7Cline(x1, y1, bx, by, color, w, dash) + head
}

/** double-headed vertical measuring arrow (arrowheads point outward) */
const m7Cvmeasure = (x: number, y1: number, y2: number, color = m7Cp.red, w = 1.8): string => {
  const mid = (y1 + y2) / 2
  return m7Carrow(x, mid, x, y2, color, w) + m7Carrow(x, mid, x, y1, color, w)
}

/** a wave path: fn maps the normalized run t in [0,1] to a value in [−1,1] */
const m7Cwave = (x0: number, x1: number, yMid: number, amp: number, fn: (t: number) => number, color: string, w = 2.4): string => {
  const n = 220
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = x0 + t * (x1 - x0)
    const y = yMid - fn(t) * amp
    d += (i === 0 ? 'M ' : ' L ') + x.toFixed(1) + ' ' + y.toFixed(1)
  }
  return m7Cpath(d, color, w)
}

/** a diode symbol placed at the midpoint of segment a→b, triangle pointing a→b */
const m7Cdiode = (ax: number, ay: number, bx: number, by: number, size = 15, fillC = m7Cp.amber, strokeC = m7Cp.ink): string => {
  const dx = bx - ax
  const dy = by - ay
  const L = Math.hypot(dx, dy) || 1
  const ux = dx / L
  const uy = dy / L
  const px = -uy
  const py = ux
  const mx = (ax + bx) / 2
  const my = (ay + by) / 2
  const tipX = mx + 0.75 * size * ux
  const tipY = my + 0.75 * size * uy
  const b1x = mx - 0.45 * size * ux + 0.7 * size * px
  const b1y = my - 0.45 * size * uy + 0.7 * size * py
  const b2x = mx - 0.45 * size * ux - 0.7 * size * px
  const b2y = my - 0.45 * size * uy - 0.7 * size * py
  const barCx = mx + 0.78 * size * ux
  const barCy = my + 0.78 * size * uy
  const bar =
    `<line x1="${barCx + 0.7 * size * px}" y1="${barCy + 0.7 * size * py}" x2="${barCx - 0.7 * size * px}" y2="${barCy - 0.7 * size * py}" stroke="${strokeC}" stroke-width="3.6" stroke-linecap="round" />`
  return (
    `<polygon points="${tipX},${tipY} ${b1x},${b1y} ${b2x},${b2y}" fill="${fillC}" stroke="${strokeC}" stroke-width="1.8" stroke-linejoin="round" />` +
    bar
  )
}

/* ------------------------------------------------------------------ */
/* FIGURE 1 — the one-way valve drawn (the turnstile panel)            */
/* ------------------------------------------------------------------ */
const m7Cfig1 = m7Csvg(760, 380, 'The one way valve: in the top row the diode conducts and current flows through the load, in the bottom row the reversed diode blocks the current and a red cross marks the shut path', [
  m7Crect(0, 0, 760, 380, m7Cp.paper),
  m7Ctxt(380, 30, 'The one way valve: forward opens, reverse shuts', 17, m7Cp.greenInk, 'middle', '600'),
  // top row: forward, conducting
  m7CcircleAc(100, 150),
  m7Ctxt(58, 216, 'AC source', 13, m7Cp.ink),
  m7Cline(124, 150, 230, 150, m7Cp.ink, 2.2),
  m7Cdiode(230, 150, 295, 150, 26, m7Cp.amber, m7Cp.ink),
  m7Carrow(300, 150, 396, 150, m7Cp.green, 2.6),
  m7Ctxt(340, 132, 'current flows', 12, m7Cp.greenInk),
  m7CcircleBulb(430, 150),
  m7Ctxt(430, 196, 'load', 13, m7Cp.ink),
  m7Cpath('M 456 150 L 470 150 L 470 236 L 100 236 L 100 176', m7Cp.ink, 2.2),
  m7Ctxt(390, 104, 'forward: the valve opens', 14, m7Cp.greenInk, 'middle', '600'),
  // bottom row: reverse, blocked
  m7CcircleAc(100, 318),
  m7Ctxt(100, 364, 'AC source', 13, m7Cp.ink),
  m7Cline(124, 318, 230, 318, m7Cp.ink, 2.2),
  m7Cdiode(295, 318, 230, 318, 26, m7Cp.panel2, m7Cp.ink),
  m7Cline(308, 306, 332, 330, m7Cp.red, 3),
  m7Cline(308, 330, 332, 306, m7Cp.red, 3),
  m7Ctxt(355, 300, 'blocked', 12, m7Cp.red, 'middle', '600'),
  m7Cline(332, 318, 470, 318, m7Cp.ink, 2.2, '6 5'),
  m7Ctxt(390, 272, 'reverse: the valve shuts', 14, m7Cp.red, 'middle', '600'),
])

/** small AC source symbol (tilde in a panel circle) */
function m7CcircleAc(x: number, y: number): string {
  return (
    `<circle cx="${x}" cy="${y}" r="24" fill="${m7Cp.panel}" stroke="${m7Cp.ink}" stroke-width="2" />` +
    m7Ctxt(x, y + 7, '~', 22, m7Cp.ink)
  )
}

/** small bulb symbol (the load) */
function m7CcircleBulb(x: number, y: number): string {
  return (
    `<circle cx="${x}" cy="${y}" r="26" fill="${m7Cp.sep}" stroke="${m7Cp.orange}" stroke-width="2.2" />` +
    m7Cpath(`M ${x - 8} ${y + 8} L ${x} ${y - 8} L ${x + 8} ${y + 8}`, m7Cp.orange, 2)
  )
}

/* ------------------------------------------------------------------ */
/* FIGURE 2 — the half-wave waveform panel                             */
/* ------------------------------------------------------------------ */
const m7Cfig2 = m7Csvg(760, 360, 'Half-wave rectifier waveforms: the input sine swings above and below zero, the output keeps only the positive humps with flat zero gaps between them, and a dashed amber line marks the average at 0.31831 of the peak', [
  m7Crect(0, 0, 760, 360, m7Cp.paper),
  m7Ctxt(380, 26, 'Half wave: the sine enters, only the positive humps leave', 16, m7Cp.greenInk, 'middle', '600'),
  // input reference sine
  m7Cline(70, 120, 730, 120, m7Cp.sep, 1.4),
  m7Cwave(80, 730, 120, 38, (t) => Math.sin(2 * Math.PI * 2 * t), m7Cp.mid, 2.2),
  m7Ctxt(150, 66, 'input: swings both ways', 12, m7Cp.tealInk, 'middle', '600'),
  // output humps + axis
  m7Cline(70, 300, 730, 300, m7Cp.ink, 2),
  m7Carrow(80, 300, 80, 176, m7Cp.ink, 2),
  m7Ctxt(94, 182, 'v out', 13, m7Cp.ink, 'start'),
  m7Ctxt(722, 320, 'time', 12, m7Cp.ink, 'end'),
  m7Cwave(80, 730, 300, 110, (t) => Math.max(Math.sin(2 * Math.PI * 2 * t), 0), m7Cp.orange, 2.6),
  m7Cline(80, 265, 730, 265, m7Cp.amber, 2, '7 5'),
  m7Ctxt(728, 257, 'average 0.31831 Vₘ', 13, m7Cp.amber, 'end', '600'),
  m7Ctxt(161, 182, 'kept', 12, m7Cp.green, 'middle', '600'),
  m7Ctxt(486, 182, 'kept', 12, m7Cp.green, 'middle', '600'),
  m7Ctxt(324, 292, 'blocked', 12, m7Cp.red, 'middle', '600'),
  m7Ctxt(649, 292, 'blocked', 12, m7Cp.red, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 3 — the full-wave bridge panel                               */
/* ------------------------------------------------------------------ */
const m7Cfig3 = m7Csvg(760, 400, 'Full-wave bridge rectifier: a diamond of four diodes fed at the top and bottom corners, the load across the right and left corners, and beside it the output with both humps kept and the average marked at 0.63662 of the peak', [
  m7Crect(0, 0, 760, 400, m7Cp.paper),
  m7Ctxt(380, 26, 'Full wave bridge: four valves fold both halves upward', 16, m7Cp.greenInk, 'middle', '600'),
  // the diamond
  m7Cpath('M 210 80 L 310 200 L 210 320 L 110 200 Z', m7Cp.ink, 2),
  m7Cdiode(210, 80, 310, 200, 17, m7Cp.amber, m7Cp.ink),
  m7Cdiode(210, 320, 310, 200, 17, m7Cp.amber, m7Cp.ink),
  m7Cdiode(110, 200, 210, 320, 17, m7Cp.amber, m7Cp.ink),
  m7Cdiode(110, 200, 210, 80, 17, m7Cp.amber, m7Cp.ink),
  m7Ctxt(277, 122, 'D1', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(277, 283, 'D3', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(143, 283, 'D2', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(143, 122, 'D4', 12, m7Cp.ink, 'middle', '600'),
  m7Ctxt(210, 64, 'AC', 14, m7Cp.ink, 'middle', '600'),
  m7Ctxt(210, 344, 'AC', 14, m7Cp.ink, 'middle', '600'),
  m7Ctxt(330, 186, 'out +', 12, m7Cp.ink, 'start'),
  m7Ctxt(88, 192, 'out −', 12, m7Cp.ink, 'end'),
  m7Carrow(310, 200, 385, 200, m7Cp.green, 2.4),
  m7Crect(395, 160, 70, 80, m7Cp.panel, m7Cp.orange, 2, 6),
  m7Ctxt(430, 205, 'load', 14, m7Cp.greenInk, 'middle', '600'),
  m7Cpath('M 110 200 L 60 200 L 60 352 L 410 352 L 410 244', m7Cp.ink, 2.2),
  // the output wave: both humps kept
  m7Cline(520, 290, 745, 290, m7Cp.ink, 2),
  m7Carrow(520, 290, 520, 150, m7Cp.ink, 2),
  m7Ctxt(534, 158, 'v out', 12, m7Cp.ink, 'start'),
  m7Cwave(520, 745, 190, 100, (t) => Math.abs(Math.sin(2 * Math.PI * 2 * t)), m7Cp.orange, 2.6),
  m7Cline(520, 126, 745, 126, m7Cp.amber, 2, '7 5'),
  m7Ctxt(743, 118, 'average 0.63662 Vₘ', 12, m7Cp.amber, 'end', '600'),
  m7Ctxt(632, 316, 'two humps per cycle', 12, m7Cp.tealInk, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* FIGURE 4 — the capacitor filter panel                               */
/* ------------------------------------------------------------------ */
const m7Cfig4 = m7Csvg(760, 340, 'Capacitor filter output: a sawtooth that discharges from the 10 volt peak down to the 5 volt valley and snaps back up at every hump, with the dc mean marked at 7.5 volts and a red bracket measuring the 5 volt ripple', [
  m7Crect(0, 0, 760, 340, m7Cp.paper),
  m7Ctxt(380, 26, 'The capacitor filter: the reservoir refills at every hump', 16, m7Cp.greenInk, 'middle', '600'),
  m7Cline(70, 270, 730, 270, m7Cp.ink, 2),
  m7Carrow(80, 270, 80, 55, m7Cp.ink, 2),
  m7Ctxt(95, 62, 'v out', 13, m7Cp.ink, 'start'),
  m7Ctxt(722, 290, 'time', 12, m7Cp.ink, 'end'),
  m7Ctxt(70, 64, '10 V', 12, m7Cp.ink, 'end'),
  m7Ctxt(70, 169, '5 V', 12, m7Cp.ink, 'end'),
  m7Cline(90, 60, 380, 165, m7Cp.orange, 2.6),
  m7Cline(380, 165, 406, 60, m7Cp.orange, 2.6),
  m7Cline(406, 60, 696, 165, m7Cp.orange, 2.6),
  m7Cline(696, 165, 722, 60, m7Cp.orange, 2.6),
  m7Cline(90, 112, 730, 112, m7Cp.teal, 2, '7 5'),
  m7Ctxt(726, 106, 'dc mean 7.5 V', 13, m7Cp.tealInk, 'end', '600'),
  m7Cvmeasure(430, 60, 165, m7Cp.red, 1.8),
  m7Ctxt(430, 48, 'Vr = 5.0 V', 13, m7Cp.red, 'middle', '600'),
  m7Ctxt(140, 44, 'peak 10 V', 12, m7Cp.ink, 'start'),
  m7Ctxt(368, 184, 'valley 5 V', 12, m7Cp.ink, 'middle'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S1 — the V_m = 20 dc ledgers as bars                */
/* ------------------------------------------------------------------ */
const m7CfigS1 = m7Csvg(440, 220, 'Two bars compare the dc outputs at a 20 volt peak: the half-wave bar stands at 6.3662 volts and the full-wave bar at 12.7324 volts, exactly twice as tall, with a dashed tie marking the doubling', [
  m7Crect(0, 0, 440, 220, m7Cp.paper),
  m7Ctxt(220, 24, 'The Vₘ = 20 ledgers', 15, m7Cp.greenInk, 'middle', '600'),
  m7Cline(50, 185, 390, 185, m7Cp.ink, 2),
  m7Crect(100, 115, 70, 70, m7Cp.panel, m7Cp.amber, 2),
  m7Ctxt(135, 107, '6.3662 V', 13, m7Cp.ink, 'middle', '600'),
  m7Ctxt(135, 203, 'half wave', 12, m7Cp.ink),
  m7Crect(250, 45, 70, 140, m7Cp.panel2, m7Cp.orange, 2),
  m7Ctxt(285, 37, '12.7324 V', 13, m7Cp.ink, 'middle', '600'),
  m7Ctxt(285, 203, 'full wave', 12, m7Cp.ink),
  m7Cline(170, 115, 250, 115, m7Cp.orange, 1.6, '5 4'),
  m7Ctxt(212, 109, '× 2', 12, m7Cp.orange, 'middle', '600'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S2 — the worked filter ledger as a mini sawtooth    */
/* ------------------------------------------------------------------ */
const m7CfigS2 = m7Csvg(440, 210, 'Mini sawtooth of the worked filter ledger: the output swings between the 10 volt peak and the 5 volt valley, the dashed teal line sits at the 7.5 volt mean, and a red bracket measures the 5 volt ripple', [
  m7Crect(0, 0, 440, 210, m7Cp.paper),
  m7Ctxt(220, 22, 'The worked filter ledger', 14, m7Cp.greenInk, 'middle', '600'),
  m7Cline(40, 180, 410, 180, m7Cp.ink, 2),
  m7Cline(50, 40, 210, 110, m7Cp.orange, 2.4),
  m7Cline(210, 110, 230, 40, m7Cp.orange, 2.4),
  m7Cline(230, 40, 390, 110, m7Cp.orange, 2.4),
  m7Cline(50, 75, 400, 75, m7Cp.teal, 1.8, '6 4'),
  m7Ctxt(404, 70, '7.5 V mean', 12, m7Cp.tealInk, 'end', '600'),
  m7Ctxt(56, 36, '10 V', 12, m7Cp.ink, 'start'),
  m7Ctxt(216, 124, '5 V', 12, m7Cp.ink, 'start'),
  m7Cvmeasure(240, 40, 110, m7Cp.red, 1.8),
  m7Ctxt(258, 82, 'Vr = 5.0 V', 12, m7Cp.red, 'start', '600'),
  m7Ctxt(396, 196, 'time', 12, m7Cp.ink, 'end'),
])

/* ------------------------------------------------------------------ */
/* SOLUTION FIGURE S3 — the center-tap PIV craft                       */
/* ------------------------------------------------------------------ */
const m7CfigS3 = m7Csvg(440, 230, 'Center-tap secondary winding: the full winding spans 2 times the peak voltage while each half winding spans one peak, and the note explains that the diode blocking on the idle half must hold the whole 2 times peak voltage', [
  m7Crect(0, 0, 440, 230, m7Cp.paper),
  m7Ctxt(220, 24, 'Why the center tap diode holds 2 Vₘ', 14, m7Cp.greenInk, 'middle', '600'),
  m7Cvmeasure(60, 70, 190, m7Cp.orange, 1.8),
  m7Ctxt(80, 62, '2 Vₘ', 14, m7Cp.orange, 'middle', '600'),
  m7Cline(60, 95, 220, 95, m7Cp.teal, 1.8),
  m7Ctxt(140, 88, 'Vₘ', 12, m7Cp.tealInk, 'middle', '600'),
  m7Cline(220, 95, 380, 95, m7Cp.teal, 1.8),
  m7Ctxt(300, 88, 'Vₘ', 12, m7Cp.tealInk, 'middle', '600'),
  m7Crect(60, 115, 320, 30, m7Cp.panel, m7Cp.ink, 2),
  m7Ctxt(220, 134, 'secondary winding', 12, m7Cp.greenInk, 'middle', '600'),
  m7Cdot(220, 145, m7Cp.ink, 3),
  m7Cline(220, 145, 220, 185, m7Cp.ink, 2),
  m7Ctxt(220, 202, 'center tap', 12, m7Cp.ink),
  m7Ctxt(220, 222, 'D2 blocks while D1 conducts: it must hold the whole 2 Vₘ', 12, m7Cp.ink),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod7C: Lesson = {
  id: 'mod-rectifiers-and-transistors',
  number: '7.3',
  title: 'Rectifiers and Transistors',
  concepts: [
    'rectifier as a one-way valve',
    'half-wave and full-wave rectification',
    'ripple factor register 1.21 vs 0.48',
    'peak inverse voltage craft',
    'capacitor filter and the I/(2fC) law',
    'rectification efficiency 40.6 vs 81.2 percent',
    'the transistor as the third terminal',
  ],
  objectives: [
    'by the end you will read any rectifier circuit as a one-way valve and predict which half-cycles survive',
    'by the end you will derive and use V_dc = V_m/π and 2V_m/π for the half-wave and full-wave dc outputs',
    'by the end you will quote the register pairs: ripple 1.21 against 0.48, efficiency 40.6 against 81.2, and the PIV craft',
    'by the end you will size a capacitor filter with Vr ≈ I/(2fC) and predict the 1/C law',
    'by the end you will explain why the bridge stresses its diodes half as hard as the center tap',
  ],
  prerequisites: ['mod-pn-junction', 'mod-doping-and-carriers'],
  sources: ['codata-2018', 'openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus'],
  blocks: [
    { kind: 'heading', text: 'The Job: One-Way Streets for Current' },
    { kind: 'para', text: 'Picture the turnstile at a metro gate. Push it from the entry side and it swings, letting you through. Push it from the exit side and it locks, refusing to budge. Same bar, same hinge — but the traffic it allows runs one way only. A diode wired into a circuit is exactly that turnstile for electric current: lesson 7.2 built the p-n junction, and you saw that it conducts happily when forward biased, past the 0.7 V knee register for silicon, and conducts essentially nothing when reverse biased. The census pinned it: reverse the voltage by half a volt and the current ratio I/I₀ sits at −1, meaning just the tiny saturation trickle. One direction open, the other shut.' },
    { kind: 'para', text: 'Now hand that turnstile an alternating voltage — the kind the wall socket supplies, swinging positive then negative, fifty times a second in India at 50 Hz. The positive half pushes current the way the diode lets it pass; the negative half pushes the way the diode refuses. So the load sees current only during the positive half-cycles: a choppy, one-directional, pulsating flow. That conversion — alternating in, one-directional out — is the single most common job in electronics, and every phone charger, laptop adapter and laboratory power supply performs it before anything else happens inside the box.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by a rectifier', text: 'A rectifier is said to be an electronic circuit that converts alternating voltage, which reverses direction every half-cycle, into direct voltage of one fixed polarity, by conducting current only when the input pushes in the allowed direction. In five-year-old words: it is the turnstile for electricity — the push from one side walks right through, the push from the other side bumps into a locked bar, so the back-and-forth shove becomes a one-way shove that always drives the same way around the loop.' },
    { kind: 'figure', caption: 'The one-way valve, drawn. The top row wires the diode forward: its triangle points along the easy direction, the green arrow shows current sweeping through the load, and the bulb lights. The bottom row flips the diode: the same source now pushes against the bar, a red cross marks the shut path, and only the faintest leakage would ever sneak past. Every rectifier you will ever draw is this picture with more diodes added.', svg: m7Cfig1 },
    { kind: 'para', text: 'Read the figure once more with the meter in your mind. The source is identical in both rows — same sine, same peak. Only the diode orientation changed. That is the deep point of this lesson: rectification is not a property of the source; it is a property of the wiring around the valve. Hold onto the turnstile picture, because the entire chapter from here — filters that smooth the chop, bridges that double the flow, and the transistor that adds a third leg — grows out of this one panel.' },
    { kind: 'heading', text: 'The Half-Wave Rectifier: Keep Half, Lose Half' },
    { kind: 'para', text: 'Now build the simplest rectifier. Take one diode. Put it in series with the load, across the alternating source. During the positive half-cycle the anode rides above the cathode, the junction forward biases, and the turnstile opens: the load gets the hump. During the negative half-cycle the anode sits below the cathode, the junction reverse biases, and the load gets nothing but the leakage whisper. The circuit is called a half-wave rectifier, and the name is the whole description: half of every wave survives, the other half is thrown away.' },
    { kind: 'para', text: 'What does the load actually receive, on average? Think of it as billing. A steady battery of voltage V_dc would push the same total charge around the loop in one period as the choppy hump-train does. That battery voltage is the dc value — the average of the output taken over the full period. The hump lasts half the period and the flat zero lasts the other half, so the average must come from integrating the half-sine and dividing by the whole period. That little piece of bookkeeping is worth deriving once, slowly, because the exam quotes the result forever after.' },
    { kind: 'equation', latex: 'V_{dc} = \\frac{1}{2\\pi}\\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta = \\frac{V_m}{\\pi},\\qquad V_{rms} = \\frac{V_m}{2}', note: 'The dc value is the signed area of one hump divided by the full period. The rms rides on the half-cycle only too: the heating power of the hump-train equals that of a sine of peak V_m switched on for half the time.' },
    { kind: 'derivation', title: 'Why the average of the half-sine is V_m over π', statement: 'One diode keeps one hump per period. The chain below integrates that hump over the full period and lands on the exact dc fraction.', steps: [
      { label: 'Split the period', formula: '\\int_0^{2\\pi} v(\\theta)\\,d\\theta = \\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta + \\int_{\\pi}^{2\\pi} 0\\,d\\theta', explanation: 'The diode conducts only on the positive half, so the output is the sine there and a flat zero everywhere else. Only the first integral carries area.' },
      { label: 'Integrate the half-sine', formula: '\\int_0^{\\pi} \\sin\\theta\\,d\\theta = \\big[-\\cos\\theta\\big]_0^{\\pi} = 1 - (-1) = 2', explanation: 'The antiderivative of sine is minus cosine. At π it gives minus minus one; at 0 it gives minus one; the difference is exactly 2.' },
      { label: 'Divide by the whole period', formula: 'V_{dc} = \\frac{1}{2\\pi} \\cdot V_m \\cdot 2 = \\frac{V_m}{\\pi}', explanation: 'The area V_m times 2 is spread over the full period 2π. One factor of 2 cancels, and the peak shrinks by π.' },
      { label: 'Book the rms for later', formula: 'V_{rms} = \\sqrt{\\frac{1}{2\\pi}\\int_0^{\\pi} V_m^2\\sin^2\\theta\\,d\\theta} = \\frac{V_m}{2}', explanation: 'The same half-period logic on the square of the wave gives an rms of exactly half the peak — the number the ripple and efficiency ledgers need next.' },
    ], result: '$V_{dc} = V_m/π = 0.31831 V_m$, and the rms is $V_m/2$' },
    { kind: 'para', text: 'Read the number slowly. One over π is 0.318309886, quoted to five places as 0.31831. So the dc output is just under a third of the peak: a 20 V peak leaves only 6.3662 V of steady equivalent. Our own numeric integration of the hump-train — millions of tiny slices, summed — returns the same 1/π to six places, which is the kind of cross-check you should never skip. And note the rhythm: one hump arrives per input cycle, so the output frequency equals the input frequency, f_out = f_in. The half-wave rectifier never invents extra humps; it only deletes them.' },
    { kind: 'figure', caption: 'The half-wave story in two waves. The lime wave is the input sine, swinging above and below zero. The orange wave is the output at the load: the positive humps pass untouched, and where the input swung negative the output lies flat on the axis — those gaps are the blocked half-cycles. The dashed amber line sits at 0.31831 of the peak: the battery voltage that would deliver the same charge per cycle. Notice how far below the crest it runs — most of each hump is fluctuation, not dc.', svg: m7Cfig2 },
    { kind: 'para', text: 'Is that orange line a good dc supply? Far from it. The output wobbles from the full peak down to zero, twice per cycle if you count the fall and the flat. Engineers price that wobble with the ripple factor, written r: take the ratio of rms to dc, square it, subtract one, and take the square root. For the half-wave output the rms-to-dc ratio is π/2 = 1.5708, so r = the square root of (1.5708 squared minus 1) = the square root of 1.4674 = 1.211. The register quotes it as 1.21.' },
    { kind: 'callout', tone: 'insight', title: 'A ripple above 1: more wobble than level', text: 'A ripple factor of 1.21 says the fluctuating part of the output is 121 percent of the dc part — the wobble is bigger than the level. The half-wave output is not really dc with a ripple on top; it is a hump-train with a small dc component hiding under it. That is why no serious supply stops at the diode. The filter of section four exists precisely to crush this number toward zero.' },
    { kind: 'para', text: 'Now price the rectifier itself. Rectification efficiency is the dc power delivered to the load divided by the ac power the source spends. For a resistive load it collapses to the square of the dc-to-rms ratio: (2/π) squared, which is 4/π² = 0.4053. So the theoretical ceiling is about 0.405 — barely two fifths of the input power ever becomes dc, even in a perfect diode. The standard register quotes 40.6 percent: books that round π to 3.14 first get 4/9.8596 = 0.406, and the register stuck. Real circuits land lower still, because the diode drops its 0.7 V knee and the wiring warms up.' },
    { kind: 'para', text: 'One more register before the upgrades, and it is about stress. During the blocked half-cycle the diode is off, and the full source peak sits across its terminals — cathode riding at the crest, anode dragged to the trough. The peak inverse voltage, PIV for short, is the reverse voltage a diode must survive without breaking down. The half-wave circuit is gentle here: PIV = V_m, exactly the source peak. Choose a diode rated above it and the circuit is safe. The fuller circuits below are less forgiving, which is where the PIV craft earns its own section.' },

    { kind: 'heading', text: 'The Full-Wave Rectifier: Both Humps, One Direction' },
    { kind: 'para', text: 'Throwing away half of every cycle should bother you. The negative half is perfectly good energy; only its direction is wrong. So fix the direction instead of discarding the half. Two classic wirings do this. The center-tap rectifier uses a transformer secondary wound with a middle connection and two diodes, one on each half winding: each diode conducts on its own half-cycle, and the center tap ties the two outputs into one load. The bridge rectifier uses four diodes in a diamond and no special winding: two valves steer the current on the positive half, the other two on the negative half. Both are called full-wave rectifiers, and both deliver the same gift: both halves of the input, turned to point the same way.' },
    { kind: 'para', text: 'Follow one negative half through the bridge. The current enters the diamond at the bottom corner, escapes through whichever two diodes face the load, crosses the load in the same direction as before, and returns to the source. The polarity across the load never flips. So the output is the absolute value of the sine: every trough folded up into a crest. Two humps now arrive per input cycle, and that rhythm change is a register of its own: the output frequency doubles, f_out = 2f_in. A 50 Hz mains feed becomes a 100 Hz hump-train before any filter is added.' },
    { kind: 'figure', caption: 'The bridge and its reward. Left: the four-diode diamond, fed across the top and bottom corners marked AC, with the load hung across the right and left corners. D1 and D3 steer one half-cycle, D2 and D4 the other; whichever pair conducts, current crosses the load the same way. Right: the output — no flat gaps anymore, humps back to back — and the dashed amber average now sits at 0.63662 of the peak, exactly twice the half-wave line.', svg: m7Cfig3 },
    { kind: 'para', text: 'How much dc does the folded wave carry? Reason it in one breath: the fold keeps the positive humps and stacks a second copy of them where the gaps used to be. Same period, double the area. So the average must be exactly double the half-wave average. The engine states it as an identity, not an approximation: 2/π equals 2 times 1/π, digit for digit. The full-wave dc register is V_dc = 2V_m/π = 0.63662 V_m. Two thirds of the peak, more or less — a proper supply now, not a trickle.' },
    { kind: 'derivation', title: 'The full-wave average: the fold doubles the area', statement: 'The folded output is the absolute value of the sine. Integrating it over the period and dividing gives the full-wave dc register, with the exact doubling built in.', steps: [
      { label: 'Fold the negative half', formula: 'v(\\theta) = |V_m\\sin\\theta|', explanation: 'The bridge wiring flips the polarity of every negative half-cycle, so the output equals the absolute value of the sine: troughs become crests.' },
      { label: 'Double the half-sine area', formula: '\\int_0^{2\\pi} |V_m\\sin\\theta|\\,d\\theta = 2 \\int_0^{\\pi} V_m\\sin\\theta\\,d\\theta = 4V_m', explanation: 'The folded wave repeats the positive hump twice per period, so the area is exactly twice the half-wave area you already integrated: 2 times 2V_m makes 4V_m.' },
      { label: 'Divide by the whole period', formula: 'V_{dc} = \\frac{4V_m}{2\\pi} = \\frac{2V_m}{\\pi} = 2 \\cdot \\frac{V_m}{\\pi}', explanation: 'Same divisor as before, double the area: the doubling survives the division untouched, which is why the 2× tie is exact, not accidental.' },
    ], result: '$V_{dc} = 2V_m/π = 0.63662 V_m$, exactly twice the half-wave dc' },
    { kind: 'para', text: 'The smoother output shows up in the ripple ledger too. The rms of the full-wave output is V_m/√2 = 0.70711 V_m, because the square of the folded wave is the same as a full sine\'s. The rms-to-dc ratio is π/(2√2) = 1.1107, and the ripple factor works out to the square root of 0.2337 = 0.4834, quoted as 0.48. Compare the pair: 1.21 against 0.48. The ratio 0.48/1.21 is about 0.40, so the full-wave ripple is roughly 40 percent of the half-wave ripple — less than half the wobble, before any capacitor appears.' },
    { kind: 'para', text: 'The efficiency doubles with the same exactness. The full-wave ledger runs (V_dc/V_rms) squared with both doors improved: it becomes 8/π² = 0.8106, and 0.8106 is exactly 2 times 0.4053. The register quotes 81.2 percent against 40.6 percent, and the doubling is the register\'s whole point: 81.2 = 2 × 40.6. Four diodes instead of one buy you double the dc per unit of ac input — the lost half-cycle comes back to work. That pairing, one number and its exact double, is among the most asked rows in this chapter\'s exam table.' },
    { kind: 'para', text: 'The price is the stress ledger. In the center-tap circuit, while one diode conducts, the other diode\'s anode sits at the bottom of its half winding while its cathode is pulled to the crest of the opposite half — the full winding, peak to peak, lands across the idle diode. So the center-tap PIV register is 2V_m: twice the peak of one half winding. The bridge is gentler. Its idle diodes see only the source peak shunted through a conducting diode, so the bridge PIV register is V_m. Same output, very different diode ratings — the craft that section five works out line by line.' },
    { kind: 'table', caption: 'The half-wave against the full-wave register: the exam\'s favorite comparison table. Every cell is a pinned number from this lesson, and the tie column tells you which rows double exactly and which only smooth.', head: ['Register', 'Half-wave', 'Full-wave', 'The tie'], rows: [
      ['dc output', 'V_m/π = 0.31831 V_m', '2V_m/π = 0.63662 V_m', 'exactly 2×'],
      ['rms output', 'V_m/2 = 0.5 V_m', 'V_m/√2 = 0.70711 V_m', 'not 2×'],
      ['ripple factor', '1.21 (fuller run 1.211)', '0.48 (fuller run 0.4834)', 'about 40 percent of it'],
      ['efficiency', '40.6 percent', '81.2 percent', 'exactly 2×'],
      ['PIV per diode', 'V_m', '2V_m center tap; V_m bridge', 'bridge halves the stress'],
      ['output frequency', 'f_in', '2f_in', 'two humps per cycle'],
      ['diodes needed', '1', '2 center tap; 4 bridge', 'more valves, smoother flow'],
    ] },
    { kind: 'para', text: 'Read the table row by row, because each row is one exam question wearing a costume. The dc row and the efficiency row double exactly — the fold\'s arithmetic. The rms row does not double, and papers love that trap: 0.5 against 0.70711, not 1.0. The ripple row improves by about a factor of 2.5, not 2. The PIV row splits the full-wave answer in two: quote both registers or lose the mark. The frequency row is the fastest giveaway on any waveform sketch: count humps per cycle and you have identified the circuit.' },

    { kind: 'heading', text: 'The Capacitor Filter: Smoothing the Sawtooth' },
    { kind: 'para', text: 'A ripple of 0.48 is progress, but your phone wants better. The fix is wonderfully domestic: put a reservoir beside the load. A water tank smooths a stuttering pump — when the pump gushes, the tank fills; when the pump pauses, the tank feeds the house. The electrical tank is a capacitor, and the circuit is called a capacitor filter: the capacitor sits in parallel with the load, right after the rectifier. It charges to the crest of each hump, and when the hump falls away the diode shuts and the capacitor alone feeds the load.' },
    { kind: 'para', text: 'Watch one cycle. Near the crest the diode conducts and the capacitor snaps up to the peak. The hump passes, the diode closes, and the load drains the capacitor: the voltage sags gently downward. Then the next hump arrives, overtakes the sagging capacitor, and the diode opens for a quick refill. The output is now a sawtooth — a slow glide down, a sharp jump up, repeating. With a full-wave rectifier feeding it, the refills arrive every half input cycle, so the drain window is 1/(2f) seconds. That window is the whole design formula in disguise.' },
    { kind: 'equation', latex: 'V_r \\approx \\frac{I}{2fC},\\qquad V_{dc} \\approx V_m - \\frac{V_r}{2}', note: 'The discharge moves roughly Q = I × t, so the sag is the load current times the drain window 1/(2f) divided by the capacitance. The dc mean sits halfway up the sawtooth: the peak minus half the ripple.' },
    { kind: 'example', title: 'The filter ledger, worked', steps: [
      'Sol. Take the pinned ledger: V_m = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz, full-wave feeding the filter.',
      'Take the drain window: the humps arrive every 1/(2f) = 1/100 = 0.01 s, half an input cycle each.',
      'Now, price the sag: Vr ≈ I/(2fC) = 0.05/(100 × 10⁻⁴) = 0.05/0.01 = 5.0 V.',
      'So, the output sawtooths between the 10 V crest and the 5 V valley: a 5.0 V swing.',
      'Check the mean: V_dc ≈ V_m − Vr/2 = 10 − 2.5 = 7.5 V, the halfway line of the sawtooth.',
      'Hence the 100 µF reservoir lifts the raw 0.63662 × 10 = 6.3662 V hump-train to a 7.5 V rail with 5 V of visible ripple — smoother, but still loose.',
    ], answer: 'Vr = 5.0 V; the dc mean sits at about 7.5 V.' },
    { kind: 'figure', caption: 'The reservoir at work. The orange sawtooth glides down from the 10 V crest to the 5 V valley while the load drains the capacitor, then snaps back up at each refill. The dashed teal line is the dc mean at 7.5 V, halfway up the swing, and the red bracket measures the ripple Vr = 5.0 V. Make the tank bigger and the glide flattens toward that teal line — that is the whole art of filter design.', svg: m7Cfig4 },
    { kind: 'para', text: 'The formula is a law of proportions, and the exam asks it as one. Ripple scales linearly with the load current I: double the drain and the sag doubles, from 5.0 V to 10.0 V at 100 mA. It scales as 1/f: a 100 Hz hump-train (the full-wave gift) drains in half the window and sags to 2.5 V. And it scales as 1/C, the law the section title names: doubling the tank to 200 µF halves the sag to 2.5 V and lifts the mean to 8.75 V; quadrupling it to 400 µF quarters the sag to 1.25 V and lifts the mean to 9.375 V. Bigger tank, flatter line, steadier rail.' },
    { kind: 'callout', tone: 'warn', title: 'Bigger C is not free', text: 'The 1/C law tempts you to bolt on an enormous capacitor. Two costs bite back. First, at switch-on the discharged tank looks like a short circuit, and the surge current that rushes in stresses the diodes — real supplies add a small series resistor to tame it. Second, the refill pulses become tall and narrow, so the diodes carry their current in sharp spikes that heat them unevenly. The exam only asks the form Vr ≈ I/(2fC), but the honest engineer remembers the surge.' },

    { kind: 'heading', text: 'The Worked DC Ledgers and the PIV Craft' },
    { kind: 'para', text: 'The exam\'s favorite read goes like this: given the peak, produce the dc. One multiplication each way, from the two pinned fractions. At V_m = 20 V the half-wave ledger gives 20/π = 6.3662 V, and the full-wave ledger gives 40/π = 12.7324 V — and the second is exactly twice the first, because 0.63662 is exactly twice 0.31831. Work it once slowly, then keep the pair as a template for every peak the paper throws at you.' },
    { kind: 'para', text: 'The same read extends down the rest of the register, because every row is a fraction of the same peak. The rms rows: the half-wave rms is half the peak, 10.0 V at V_m = 20, and the full-wave rms is V_m/√2 = 20/√2 = 14.1421 V. The ripple rows are pure ratios — 1.21 and 0.48 — so they never change with the peak at all. Only the PIV row grows with the winding: 20 V of hold-off for a half-wave or bridge diode at this peak, twice that for a center-tap diode. One peak in, every row out — that is what makes the register worth memorizing as fractions.' },
    { kind: 'example', title: 'The V_m = 20 ledgers, worked', steps: [
      'Sol. Take the peak: V_m = 20 V, sine input, resistive load.',
      'Now, the half-wave read: V_dc = V_m/π = 20/π = 6.3662 V — the 0.31831 fraction times 20.',
      'Take the full-wave read: V_dc = 2V_m/π = 40/π = 12.7324 V — the 0.63662 fraction times 20.',
      'Check the tie: 12.7324 = 2 × 6.3662 exactly; the fold doubled the area and the divisor stayed put.',
      'Hence quote the pair with the doubling named, and the mark is yours: 6.3662 V and 12.7324 V.',
    ], answer: 'Half-wave 6.3662 V; full-wave 12.7324 V — exactly twice.' },
    { kind: 'para', text: 'Now the PIV craft, worked for the center tap, because this is where papers harvest marks. The trick is to look at the idle diode at the exact instant the other diode conducts. Suppose the top half winding is at its crest: D1 conducts, and D1\'s cathode — tied to the load\'s top rail — rides at +V_m above the center tap. At that same instant D2\'s anode, hanging on the bottom half winding, sits at −V_m. The voltage across D2 is the difference: +V_m minus −V_m, which is 2V_m. Walk it in steps and the factor of 2 stops being a memorized register and becomes obvious.' },
    { kind: 'list', marker: 'roman', items: [
      'Pick the instant: the top half winding stands at its crest, so D1 is forward biased and conducting.',
      'Fix the cathode rail: through the conducting D1, the load rail rides at +V_m above the center tap.',
      'Read the idle anode: the bottom half winding is at its trough, so D2\'s anode sits at −V_m.',
      'Subtract across the idle diode: V_D2 = −V_m − (+V_m) = −2V_m, so D2 must hold 2V_m in reverse.',
      'Set the rating: any diode in a center-tap full-wave rectifier needs PIV of 2V_m, at 15 V per half winding that is 30 V of hold-off.',
    ] },
    { kind: 'para', text: 'The bridge earns its popularity on this exact ledger. Its idle diodes never see the whole winding: the source peak reaches them shunted through one conducting diode, so each must hold only V_m. Same dc output, same 81.2 percent, same doubled frequency — but half the reverse stress per diode, and no special tapped winding. At a 15 V peak the center-tap diode waits under 30 V of reverse pressure while the bridge diode waits under 15 V; the ratio is exactly 2. That is why the bridge diamond, four cheap diodes on one chip, won the mass market the moment diodes became integrated circuits.' },

    { kind: 'heading', text: 'The Transistor Named: The Third Terminal' },
    { kind: 'para', text: 'Rectifiers deliver steady power, but power alone runs nothing clever. A radio needs a signal steered and amplified; a logic circuit needs a switch that flips on command. Both jobs ask for a valve with a handle — a third terminal that decides how hard the other two conduct. That part is the transistor: a three-legged semiconductor device in which a small current at the control leg (the base) commands a much larger current between the other two legs (the collector and the emitter). Chapter 7.1 built the doped crystal it lives on; lesson 7.2 built the junctions it is made of; now the junctions get a handle.' },
    { kind: 'para', text: 'Keep the turnstile picture and add one twist: the transistor\'s turnstile has a guard. Push current into the base leg, and the guard opens the collector-to-emitter gate wide. Ease the base current off, and the gate pinches shut. The gate current is large; the guard current is small; the ratio is the current gain β, and lesson 7.6 will pin it with real ledgers (β = 100 and its α = 0.990099 twin). Lesson 7.5 will seat the same three legs in three configurations — common base, common emitter, common collector — and lesson 7.4 will snap the gate fully open and fully shut as a logic switch. Every one of those lessons starts here, at the naming of the third terminal.' },
    { kind: 'callout', tone: 'historical', title: 'Two chips in two years', text: 'The integrated circuit arrived twice, almost together. In 1958 Jack Kilby, at Texas Instruments, built the first IC: several components carved into one sliver of germanium, wired by hand. In 1959 Robert Noyce, at Fairchild, solved the wiring with his planar process — components and their interconnects printed onto silicon in layers — the design every chip since has followed. Both men were standing on the 1947 transistor. Once rectifiers, filters and transistors could share one die, the power supply shrank from a shelf to a square centimeter.' },
    { kind: 'para', text: 'And the transistor pays its rent inside this very lesson\'s circuits. A transistor in series after the filter can watch the output and trim it — the series regulator idea — holding the rail steady while the load current wanders. Switching supplies go further, chopping and rectifying at high frequency so the 1/f law of the filter shrinks the ripple without giant capacitors. None of that changes the registers you learned here; it just builds on them. Diode physics decides what is possible; the transistor decides how tightly you can hold it.' },
    { kind: 'callout', tone: 'exam', title: 'What the paper asks from 7.3', text: 'JEE Main and NEET ask this lesson as a register, verbatim. The dc fractions: 0.31831 V_m and 0.63662 V_m, with the exact doubling. The ripple pair: 1.21 and 0.48. The efficiency pair: 40.6 and 81.2 percent, with 81.2 = 2 × 40.6. The PIV craft: V_m for half-wave and bridge, 2V_m for the center tap. The frequency: f_out = f_in versus 2f_in. The filter form Vr ≈ I/(2fC) with the 5.0 V and 7.5 V ledger. Memorize the pairs as pairs — every wrong option in the paper is one member of a pair wearing the other\'s clothes.' },

    { kind: 'heading', text: 'The Register at a Glance' },
    { kind: 'para', text: 'Compress the lesson into one breath before the drill. A diode is a one-way valve; one diode keeps half the wave; two or four fold the wave whole; a capacitor tank rides the fold and sags a little between refills; the sag shrinks as the tank grows. Everything the exam asks is a number attached to one of those five clauses, and the table of terms below pins the vocabulary to the numbers.' },
    { kind: 'para', text: 'Say each term\'s gloss out loud once, because the exam phrases questions in the gloss, not the name. A question that says one-way valve wants the rectifier rows; one that says smoother output wants the ripple pair; one that says diode stress wants the PIV craft; one that says reservoir wants the filter law. The vocabulary is the question paper\'s own indexing system — learn the index and you find the right register before you even start computing.' },
    { kind: 'terms', items: [
      { term: 'Rectifier', def: 'A circuit that converts alternating voltage into one-polarity voltage by conducting only when the input pushes in the allowed direction; the diode\'s turnstile job.' },
      { term: 'Half-wave rectifier', def: 'One diode in series with the load: keeps the positive humps, blocks the negative half. V_dc = 0.31831 V_m, ripple 1.21, efficiency 40.6 percent, PIV = V_m.' },
      { term: 'Full-wave rectifier', def: 'Two diodes on a center-tapped winding, or four in a bridge: both half-cycles delivered in one direction. V_dc = 0.63662 V_m, ripple 0.48, efficiency 81.2 percent, f_out = 2f_in.' },
      { term: 'Ripple factor (r)', def: 'The fluctuating part of the output measured against its dc part: r = the square root of ((V_rms/V_dc) squared minus 1). The registers are 1.21 and 0.48.' },
      { term: 'Peak inverse voltage (PIV)', def: 'The largest reverse voltage a rectifier diode must hold while blocking. Registers: V_m for the half-wave and the bridge, 2V_m for the center tap.' },
      { term: 'Capacitor filter', def: 'A tank capacitor across the load that charges at each crest and feeds the load between humps. Ripple Vr ≈ I/(2fC); the worked ledger gives 5.0 V of ripple on a 7.5 V mean.' },
      { term: 'Transistor', def: 'A three-terminal semiconductor device: a small base current commands a large collector-to-emitter current. The chapter\'s doorway to switching and amplification, and to the IC era of 1958 and 1959.' },
    ] },
    { kind: 'para', text: 'Carry the five formula cards below as the whole lesson\'s armor. Each card is one exam row, and each note is the arithmetic that proves the row. If you can rebuild the 5.0 V and 7.5 V filter ledger from the fourth card, and the 30 V center-tap hold-off from the fifth, you own this lesson — everything else is reading the question carefully.' },
    { kind: 'formula', name: 'The dc ledgers', latex: 'V_{dc} = \\frac{V_m}{\\pi} = 0.31831\\,V_m \\;\\; (\\text{half-wave}), \\qquad V_{dc} = \\frac{2V_m}{\\pi} = 0.63662\\,V_m \\;\\; (\\text{full-wave})', note: 'The half-sine average and its exact double. At V_m = 20 V the pair reads 6.3662 V and 12.7324 V.' },
    { kind: 'formula', name: 'The ripple registers', latex: 'r_{HW} = \\sqrt{\\frac{\\pi^2}{4} - 1} \\approx 1.21, \\qquad r_{FW} = \\sqrt{\\frac{\\pi^2}{8} - 1} \\approx 0.48', note: 'From the rms-to-dc ratios π/2 = 1.5708 and π/(2√2) = 1.1107. The fuller runs give 1.211 and 0.4834; the full-wave wobble is about 40 percent of the half-wave wobble.' },
    { kind: 'formula', name: 'The efficiency registers', latex: '\\eta_{HW} = \\left(\\frac{2}{\\pi}\\right)^{2} = 0.4053 \\approx 40.6\\%, \\qquad \\eta_{FW} = \\frac{8}{\\pi^2} = 0.8106 \\approx 81.2\\% = 2\\,\\eta_{HW}', note: 'The exact doubling: 8/π² is exactly twice 4/π², and the registers keep it: 81.2 = 2 × 40.6.' },
    { kind: 'formula', name: 'The capacitor filter law', latex: 'V_r \\approx \\frac{I}{2fC}, \\qquad V_{dc} \\approx V_m - \\frac{V_r}{2}', note: 'The worked ledger: I = 50 mA, f = 50 Hz, C = 100 µF, V_m = 10 V gives Vr = 5.0 V and V_dc ≈ 7.5 V. Ripple scales as I, as 1/f, and as 1/C.' },
    { kind: 'formula', name: 'The PIV registers', latex: 'PIV_{HW} = V_m, \\qquad PIV_{center\\ tap} = 2V_m, \\qquad PIV_{bridge} = V_m', note: 'The idle center-tap diode sees the whole winding, crest to trough. At 15 V per half winding it must hold 30 V; the bridge diode holds only 15 V.' },
    { kind: 'equation', latex: '\\frac{2V_m}{\\pi} = 2 \\times \\frac{V_m}{\\pi} \\qquad \\text{and} \\qquad \\frac{8}{\\pi^2} = 2 \\times \\frac{4}{\\pi^2}', note: 'The two exact doublings of this lesson, standing side by side: the dc output doubles when the wave folds, and the efficiency doubles with it. Every other full-wave improvement — ripple, frequency, filter behavior — follows from these two.' },
    { kind: 'para', text: 'One last framing before the drill. This lesson did two jobs at once: it taught the rectifier registers you will quote on every paper, and it introduced the transistor you will live with for the rest of the chapter. Hold the pairs together — 0.31831 with 0.63662, 1.21 with 0.48, 40.6 with 81.2, V_m with 2V_m — and the quiz below should feel like reading your own notes back to you.' },
    { kind: 'quiz', title: 'Check your grip on the rectifier register', items: [
      {
        q: 'A half-wave rectifier feeds a resistive load from a sine source of peak $V_m$. The dc output, as a fraction of the peak, is...',
        options: [
          '0.63662 of $V_m$, the full-wave register',
          '0.5 of $V_m$, half of the peak',
          '0.31831 of $V_m$ — the average of the half-sine, V_m/π',
          'the peak itself, $V_m$',
          '0.159 of $V_m$, one over 2π',
        ],
        answer: 2,
        explain: 'The half-wave output keeps one hump per period, and its signed average is V_m/π = 0.31831 V_m. The 0.63662 row belongs to the full-wave rectifier, where the fold doubles the area. Half of the peak is the naive guess the blocked half-cycle punishes, one over 2π forgets that the hump contributes area 2 over the period 2π, and the peak itself is a crest value, never an average.',
      },
      {
        q: 'How does the ripple factor of the full-wave rectifier compare with the half-wave register?',
        options: [
          'it falls from 1.21 to 0.48 — the two humps cut the wobble to about 40 percent of the half-wave value',
          'it rises from 0.48 to 1.21, because four diodes add their own noise',
          'it stays at 1.21, since the ripple depends only on the source',
          'it drops to exactly zero, because a full-wave output is pure dc',
          'it is undefined, since ripple is only defined for the half-wave circuit',
        ],
        answer: 0,
        explain: 'The registers are r = 1.21 (fuller run 1.211) for the half-wave and r = 0.48 (fuller run 0.4834) for the full-wave, and the ratio 0.48/1.21 is about 0.40. Keeping both humps halves the drain gaps and lifts the dc line, so the wobble shrinks to under half — not to zero. A full-wave output still sawtooths between humps; the capacitor filter, not the fold, is what drives ripple toward zero.',
      },
      {
        q: 'exam-style (JEE Main pattern): a bridge rectifier runs off a sine of peak $V_m$. The peak inverse voltage each diode must hold is...',
        options: [
          '$V_m$, the source peak shunted through a conducting diode',
          '$2V_m$, the full secondary winding',
          '$V_m/2$, since two diodes share the block',
          '$4V_m$, one register per diode',
          'zero, since the bridge conducts on both halves',
        ],
        answer: 0,
        explain: 'In the bridge, an idle diode sees the source peak only through a conducting diode in series, so its reverse stress is V_m — half the center-tap register of 2V_m, where the idle diode stares across the entire secondary. The 2V_m option is the center-tap answer borrowed into the bridge, the halves and quarters misread the sharing, and the bridge most certainly does block on both halves — just never with more than V_m across any one diode.',
      },
      {
        q: 'A full-wave rectifier with a capacitor filter: $V_m$ = 10 V, C = 100 µF, I = 50 mA, f = 50 Hz. The ripple $V_r$ is about...',
        options: [
          '10 V, the whole peak',
          '7.5 V',
          '2.5 V',
          '1.0 V',
          '5.0 V — the ledger $I/(2fC)$ = 0.05/0.01',
        ],
        answer: 4,
        explain: 'The drain window is half an input cycle, 1/(2f) = 0.01 s, so Vr ≈ I/(2fC) = 0.05/(100 × 10⁻⁴) = 5.0 V. The 7.5 V row is the dc mean (V_m − Vr/2), not the swing; 2.5 V would need C = 200 µF or f = 100 Hz; 1.0 V would need four times the tank; and 10 V is the crest itself. Mean and swing are different rows of the same ledger — papers love swapping them.',
      },
      {
        q: 'The rectification efficiency register of the full-wave rectifier, and its exact tie to the half-wave register, is...',
        options: [
          '40.6 percent, the same register as the half-wave',
          '81.2 percent — exactly twice the half-wave register, 81.2 = 2 × 40.6',
          '100 percent, since both humps are used',
          '48 percent, read straight off the ripple factor',
          '40.6 percent, halved again because four diodes conduct in turn',
        ],
        answer: 1,
        explain: 'The exact ledger runs 4/π² = 0.4053 for the half-wave and 8/π² = 0.8106 for the full-wave, and 0.8106 is exactly 2 times 0.4053; the registers keep the doubling at 40.6 and 81.2. Using both humps buys double, not perfection — a fifth of the power still rides as ripple. The ripple factor 0.48 has no percent meaning, and adding diodes costs a little power rather than refunding it.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises on rectifiers and the third terminal', sets: [
      { level: 'L1', questions: [
        {
          q: 'In your own words: why does a single diode rectify an alternating voltage at all? Name the one-way property you are relying on, and the silicon register that marks where conduction really begins.',
          solution: [
            'Sol. An alternating source pushes current one way during the positive half-cycle and the other way during the negative half-cycle.',
            'Take the diode from lesson 7.2: it is a p-n junction, and a junction conducts only when forward biased.',
            'So, on the positive half the anode rides above the cathode, the junction opens, and the load receives the hump.',
            'Now, on the negative half the junction is reverse biased: reverse it by even 0.5 V and the current sits at the saturation trickle, I/I₀ = −1.',
            'Check the forward door too: conduction really opens past the 0.7 V knee register for silicon, so the crest has to climb over that knee first.',
            'Hence one-way conduction is the whole trick: the diode passes one polarity and blocks the other, and the load sees a one-directional, pulsating flow.',
          ],
          answer: 'A diode conducts only when forward biased and blocks in reverse, so it passes one half-cycle and rejects the other; silicon opens up past the 0.7 V knee.',
        },
        {
          q: 'A full-wave rectifier doubles the frequency of the hump-train: f_out = 2f_in. Explain why, from the shape of the output alone, without writing a single integral.',
          solution: [
            'Sol. Frequency counts how many repeating humps arrive per second, so count humps.',
            'Take the half-wave output first: one hump per input cycle, because the negative half is blocked flat.',
            'Now, the full-wave wiring folds every negative half upward into a crest instead of blocking it.',
            'So, one input cycle now delivers two humps back to back: the original positive hump plus the folded negative half.',
            'Check the rhythm: two humps per cycle means the repeating period halves, and a halved period is a doubled frequency.',
            'Hence f_out = 2f_in: a 50 Hz mains feed leaves the bridge as a 100 Hz hump-train, before any filter appears.',
          ],
          answer: 'The fold turns every negative half into a second positive hump, so two humps arrive per input cycle and the output frequency doubles: f_out = 2f_in.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A half-wave rectifier runs off a sine of peak $V_m$ = 12 V. Compute the dc output at the load.',
          solution: [
            'Sol. The half-wave dc register is V_dc = V_m/π = 0.31831 V_m.',
            'Take the peak: V_m = 12 V, so V_dc = 12/π.',
            'Now, 12/π = 3.8197 V — the 0.31831 fraction times 12.',
            'Check it against the register: 0.31831 × 12 = 3.81972, and rounding to four places gives the same 3.8197 V.',
            'Hence the load averages a little under a third of the peak: 3.8197 V of steady equivalent.',
          ],
          answer: 'V_dc = 12/π = 3.8197 V.',
        },
        {
          q: 'The same 12 V peak now feeds a full-wave bridge. Compute the dc output, and state its exact tie to the half-wave value you just found.',
          solution: [
            'Sol. The full-wave dc register is V_dc = 2V_m/π = 0.63662 V_m.',
            'Take the peak: V_m = 12 V, so V_dc = 24/π = 7.6394 V.',
            'Now, check the tie against the half-wave read: 7.6394 = 2 × 3.8197 exactly, digit for digit.',
            'So, the fold doubled the hump area while the divisor stayed at one full period, and the doubling survives the division untouched.',
            'Hence the bridge delivers 7.6394 V — twice the 3.8197 V of the single-diode circuit, from the same source.',
          ],
          answer: 'V_dc = 24/π = 7.6394 V, exactly twice the half-wave 3.8197 V.',
        },
        {
          q: 'exam-style (JEE Main pattern): a sine of peak $V_m$ = 20 V feeds (a) a half-wave rectifier and (b) a full-wave bridge. Read both dc outputs and name the exact tie between them.',
          solution: [
            'Sol. Both reads hang off the two pinned fractions: 0.31831 and its exact double 0.63662.',
            'Take the half-wave read: V_dc = 20/π = 6.3662 V.',
            'Now, the full-wave read: V_dc = 2 × 20/π = 40/π = 12.7324 V.',
            'Check the tie: 12.7324 = 2 × 6.3662 exactly — the fold doubled the area and the period kept the divisor.',
            'Hence quote the pair with the doubling named: 6.3662 V and 12.7324 V, exactly a factor of 2 apart.',
          ],
          answer: 'Half-wave 6.3662 V; full-wave 12.7324 V; the full-wave value is exactly twice the half-wave value.',
          figures: [{ caption: 'The V_m = 20 ledgers as bars: the half-wave bar stands at 6.3662 V and the full-wave bar at 12.7324 V, exactly twice as tall — the dashed tie marks the doubling that the fold forces.', svg: m7CfigS1 }],
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (NEET pattern): state the ripple factor register of the half-wave and the full-wave rectifier, give the fuller engine runs behind each, and say which output feels smoother.',
          solution: [
            'Sol. The ripple factor prices the wobble against the dc: r = the square root of ((V_rms/V_dc) squared minus 1).',
            'Take the half-wave doors: V_rms/V_dc = (V_m/2)/(V_m/π) = π/2 = 1.5708.',
            'Now, r = the square root of (1.5708 squared minus 1) = the square root of 1.4674 = 1.211, quoted as 1.21.',
            'Take the full-wave doors: the ratio runs π/(2√2) = 1.1107, so r = the square root of 0.2337 = 0.4834, quoted as 0.48.',
            'Check the smoothing: 0.48/1.21 is about 0.40, so the full-wave wobble is roughly 40 percent of the half-wave wobble.',
            'Hence the full-wave output feels smoother — two humps per cycle shrink the drain gaps and lift the dc line.',
          ],
          answer: 'Half-wave r = 1.21 (fuller run 1.211); full-wave r = 0.48 (fuller run 0.4834); the full-wave output is the smoother one.',
        },
        {
          q: 'Compute both rectification efficiency registers and show that the full-wave register is exactly twice the half-wave register.',
          solution: [
            'Sol. Efficiency is dc power out over ac power in, and for a resistive load it collapses to (V_dc/V_rms) squared.',
            'Take the half-wave doors: (2/π) squared = 4/π² = 0.4053.',
            'Now, the full-wave doors: (2√2/π) squared = 8/π² = 0.8106.',
            'Check the identity: 0.8106 = 2 × 0.4053 exactly — both doors improved, the doubling is exact, not a rounding accident.',
            'So, the registers quote 40.6 percent and 81.2 percent, with 81.2 = 2 × 40.6.',
            'Hence the fold buys double the dc per unit of ac input, and the register pair keeps the exact doubling.',
          ],
          answer: 'Half-wave 40.6 percent (0.4053); full-wave 81.2 percent (0.8106); 81.2 = 2 × 40.6 exactly.',
        },
        {
          q: 'The PIV craft: a center-tap full-wave rectifier runs with 15 V peak per half winding. What reverse voltage must each diode hold while it waits, and why?',
          solution: [
            'Sol. Look at the idle diode at the instant the other diode conducts.',
            'Take the crest of the top half winding: D1 conducts, and through it the load rail rides at +V_m above the center tap.',
            'Now, read the idle anode: the bottom half winding sits at its trough, so D2\'s anode is at −V_m.',
            'So, the reverse voltage across D2 is +V_m minus −V_m, which is 2V_m.',
            'Check the number: 2 × 15 V = 30 V of hold-off, the center-tap PIV register.',
            'Hence each center-tap diode must be rated for 2V_m — here 30 V — twice the stress a bridge diode ever sees.',
          ],
          answer: 'PIV = 2V_m = 30 V: the idle diode spans the whole winding, crest of one half to trough of the other.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'The worked filter ledger: a full-wave rectifier with V_m = 10 V feeds a capacitor filter, C = 100 µF, into a load drawing I = 50 mA, at f = 50 Hz. Compute the ripple Vr and the dc mean.',
          solution: [
            'Sol. The full-wave humps refill the tank every half input cycle, so the drain window is 1/(2f).',
            'Take the window: 1/(2 × 50) = 0.01 s.',
            'Now, price the sag: Vr ≈ I/(2fC) = 0.05/(100 × 10⁻⁴) = 0.05/0.01 = 5.0 V.',
            'So, the output sawtooths from the 10 V crest down to the 5 V valley, a 5.0 V swing.',
            'Check the mean: V_dc ≈ V_m − Vr/2 = 10 − 2.5 = 7.5 V.',
            'Hence the ledger reads Vr = 5.0 V on a 7.5 V mean — smoother than the raw hump-train, but still visibly loose.',
          ],
          answer: 'Vr = 5.0 V; the dc mean sits at about 7.5 V.',
          figures: [{ caption: 'The worked ledger as a mini sawtooth: crest 10 V, valley 5 V, the dashed teal mean at 7.5 V, and the red bracket measuring Vr = 5.0 V between crest and valley.', svg: m7CfigS2 }],
        },
        {
          q: 'Keep the same source and load as the worked ledger, but double the tank to C = 200 µF. Find the new ripple and the new dc mean.',
          solution: [
            'Sol. The filter law says the ripple scales as 1/C, so a doubled tank halves the sag.',
            'Take the old swing: Vr = 5.0 V at C = 100 µF.',
            'Now, Vr = 0.05/(100 × 2 × 10⁻⁴) = 0.05/0.02 = 2.5 V.',
            'So, the output now sawtooths from 10 V down to 7.5 V.',
            'Check the mean: V_dc ≈ 10 − 2.5/2 = 10 − 1.25 = 8.75 V.',
            'Hence doubling the tank lifted the rail from 7.5 V to 8.75 V and crushed the swing from 5.0 V to 2.5 V.',
          ],
          answer: 'Vr = 2.5 V and the dc mean rises to about 8.75 V.',
        },
        {
          q: 'State the filter form Vr ≈ I/(2fC) and use it to predict three changes to the worked ledger: doubling C, doubling f, and doubling I. Give the number each prediction lands on.',
          solution: [
            'Sol. The law is a set of proportions: ripple grows with I and shrinks with both f and C.',
            'Take doubling C: 100 µF to 200 µF halves the sag — 5.0 V becomes 2.5 V.',
            'Now, doubling f: the full-wave hump-train at 100 Hz halves the drain window, so the sag again halves to 2.5 V.',
            'So, doubling I: 50 mA to 100 mA doubles the drain, and the sag rises to 10.0 V.',
            'Check the pattern: one halving from C, one halving from f, one doubling from I — every move is linear, exactly as the form promises.',
            'Hence the predictions read 2.5 V, 2.5 V and 10.0 V, and the form is the whole design tool.',
          ],
          answer: 'Double C: 2.5 V. Double f: 2.5 V. Double I: 10.0 V — linear in I, inverse in both f and C.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (NEET pattern): the center-tap circuit and the bridge both deliver the same full-wave output at the same dc registers. Compare the peak inverse voltage each topology demands of its diodes, and name the factor by which the bridge stresses its diodes less.',
          solution: [
            'Sol. Same output, different stress ledgers — compare what the idle diode sees in each.',
            'Take the center tap first: the idle diode\'s cathode rides at +V_m while its anode sits at −V_m, so it must hold 2V_m.',
            'Now, the bridge: the idle diode sees the source peak only through a conducting diode in series, so it holds V_m.',
            'Check the ratio: 2V_m against V_m is exactly a factor of 2, whatever the peak.',
            'So, at V_m = 15 V the center-tap diode waits under 30 V while the bridge diode waits under 15 V.',
            'Hence the bridge halves the reverse stress per diode — and it needs no tapped winding, which is why it won the mass market.',
          ],
          answer: 'Center-tap PIV = 2V_m; bridge PIV = V_m; the bridge stresses each diode exactly half as hard.',
          figures: [{ caption: 'The center-tap craft: the full secondary spans 2 Vₘ while each half winding spans Vₘ; the idle diode blocks across the whole winding, so it must hold the full 2 Vₘ.', svg: m7CfigS3 }],
        },
        {
          q: 'exam-style (JEE Main pattern): prove from the exact ledgers that the full-wave efficiency is twice the half-wave efficiency, then quote both registers as percents.',
          solution: [
            'Sol. Efficiency for a resistive load is (V_dc/V_rms) squared, so run both doors.',
            'Take the half-wave doors: V_dc/V_rms = (V_m/π)/(V_m/2) = 2/π, so η = 4/π² = 0.4053.',
            'Now, the full-wave doors: V_dc/V_rms = (2V_m/π)/(V_m/√2) = 2√2/π, so η = 8/π² = 0.8106.',
            'Check the identity: 8/π² = 2 × 4/π² exactly — the fold doubled the numerator and the rms moved once, leaving the factor 2 untouched.',
            'So, the registers quote 40.6 percent and 81.2 percent, and 81.2 = 2 × 40.6.',
            'Hence the doubling is arithmetic, not folklore: quote 40.6 and 81.2 with the exact tie named.',
          ],
          answer: '4/π² = 0.4053 and 8/π² = 0.8106 = 2 × 0.4053; the registers are 40.6 percent and 81.2 percent.',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Derive the half-wave dc output from scratch: integrate the hump-train over one full period and show that V_dc = V_m/π = 0.31831 V_m.',
          solution: [
            'Sol. The dc value is the signed area of one full period, divided by the period.',
            'Split the period: the output is V_m sin θ on 0 to π and a flat 0 on π to 2π, so only the first stretch carries area.',
            'Now, integrate the half-sine: the antiderivative of sin θ is −cos θ, and evaluating from 0 to π gives 1 − (−1) = 2.',
            'So, the area is V_m × 2, and dividing by the full period 2π gives V_dc = 2V_m/2π = V_m/π.',
            'Check the digits: 1/π = 0.318309886, quoted as 0.31831 — a numeric slice-by-slice integration of the hump-train returns the same fraction.',
            'Hence the half-wave dc register is V_dc = 0.31831 V_m, earned by one integral and kept forever.',
          ],
          answer: 'V_dc = (1/2π) times the half-sine area 2V_m = V_m/π = 0.31831 V_m.',
        },
        {
          q: 'The 1/C law: starting from Q = I × t and the drain window t = 1/(2f), derive the filter form Vr ≈ I/(2fC). Then check it down the ladder C = 100 µF, 200 µF, 400 µF at I = 50 mA, f = 50 Hz, quoting ripple and dc mean at each rung.',
          solution: [
            'Sol. Between refills the tank alone feeds the load: charge drained is Q = I × t with t = 1/(2f).',
            'Now, a charge Q pulled off a capacitance C drops the voltage by Q/C, so Vr ≈ (I × 1/(2f))/C = I/(2fC).',
            'Take the first rung: C = 100 µF gives Vr = 0.05/0.01 = 5.0 V, mean = 10 − 2.5 = 7.5 V.',
            'So, the second rung: C = 200 µF gives Vr = 2.5 V, mean = 10 − 1.25 = 8.75 V.',
            'Check the third rung: C = 400 µF gives Vr = 1.25 V, mean = 10 − 0.625 = 9.375 V — each doubling of C halves the ripple, the exact 1/C law.',
            'Hence the ladder reads 5.0, 2.5, 1.25 V of ripple on means of 7.5, 8.75, 9.375 V: bigger tank, flatter line, steadier rail.',
          ],
          answer: 'Vr ≈ I/(2fC) = It/C with t = 1/(2f); the ladder gives 5.0, 2.5 and 1.25 V of ripple on 7.5, 8.75 and 9.375 V means.',
        },
      ] },
    ] },
  ],
}
export { lessonMod7C }
