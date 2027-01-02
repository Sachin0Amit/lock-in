import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT E — lesson 7.5 "Three Configurations of a Transistor" (id
 * mod-three-configurations-of-a-transistor, export lessonMod7E). EXAM-GAP
 * LANE RUN 67 whole-chapter swarm, modern-physics ch.7 'Semiconductor
 * Devices', part file for the orchestrator to assemble into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/
 * GROUND.md S5 (the census of pin_check_mod7.py, 139/139 GREEN pre-prose)
 * and recomputed by docs/research/mod-ch07-wip/v-mod7E.ts (73/73 GREEN) —
 * the engine wins over prose. The SEAT E register: the exact α↔β ledger
 * β = α/(1−α) and α = β/(1+β) with the pinned pairs β = 100 → α = 0.990099,
 * β = 200 → α = 0.995025, β = 49 → α = 0.98 exactly, α = 0.99 → β = 99,
 * α = 0.98 → β = 49, α = 0.975 → β = 39, and the honesty pin α < 1 ALWAYS
 * (β = 1e6 → α = 0.999999, the CB seat never amplifies current); the
 * configuration register CE (180° inversion, ~1 kΩ in, ~50 kΩ out, the
 * highest power gain), CB (no inversion, current gain α < 1, the voltage
 * seat), CC (no inversion, gain ~1, the buffer, ~750 kΩ in, ~50 Ω out —
 * a 15000-to-1 impedance ladder); the cross-ledger cited from 7.6's pinned
 * work (I_E = 5.0 mA, I_B = 0.05 mA → I_C = 4.95 mA, α = 0.99, β = 99;
 * V_CC = 10 V, R_C = 1 kΩ → 1 mA × 1 kΩ = 1 V per collector step) and the
 * engine-added matching ledgers (direct 750 kΩ into 50 Ω keeps
 * 6.66622e-5 of the push = 0.0067 percent; through the CC buffer 0.5 × 0.5
 * = 0.25 arrives, about 3750 times more; the CE trap 750 kΩ into 1 kΩ
 * keeps 1.33156e-3). History: the transistor 1947, the Nobel 1956.
 *
 * Quiz key [0,2,3,4,0] (probed FREE against the live shipped library;
 * pairwise distinct book-wide). Prerequisites: mod-rectifiers-and-
 * transistors, mod-doping-and-carriers. Sources: openstax-up3-
 * semiconductors, jee-main-2026-syllabus, neet-2026-syllabus, codata-2018.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the standard registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Ep = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — the input wave
  green: '#16a34a', // structure strokes — axes, curves
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — rails, guides
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // stops, dots, register marks
  orange: '#ea580c', // accent — the flipped output, key values
  red: '#dc2626', // the α = 1 ceiling, ratio marks
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Ef = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Er = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7E SVG helpers (plain text only — no $, no TeX, no caret, minus    */
/* is U+2212; every text carries the white halo)                       */
/* ------------------------------------------------------------------ */
const m7Esvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Et = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Ep.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m7Ep.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Er(x)}" y="${m7Er(y)}" font-family="${m7Ef}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Eline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Ep.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Er(x1)}" y1="${m7Er(y1)}" x2="${m7Er(x2)}" y2="${m7Er(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Edot = (x: number, y: number, color = m7Ep.ink, r = 3.5): string =>
  `<circle cx="${m7Er(x)}" cy="${m7Er(y)}" r="${r}" fill="${color}"/>`

const m7Erect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 0): string =>
  `<rect x="${m7Er(x)}" y="${m7Er(y)}" width="${m7Er(w)}" height="${m7Er(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Epoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Earrow = (x1: number, y1: number, x2: number, y2: number, color = m7Ep.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m7Eline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Er(x2)},${m7Er(y2)} ${m7Er(bx + px * 4.5)},${m7Er(by + py * 4.5)} ${m7Er(bx - px * 4.5)},${m7Er(by - py * 4.5)}" fill="${color}"/>`
}

const m7Esine = (x0: number, x1: number, yMid: number, amp: number, period: number, color: string, w = 2.2): string => {
  const pts: string[] = []
  const n = Math.max(48, Math.round((x1 - x0) / 3))
  for (let i = 0; i <= n; i++) {
    const x = x0 + ((x1 - x0) * i) / n
    const y = yMid - amp * Math.sin((2 * Math.PI * (x - x0)) / period)
    pts.push(`${m7Er(x)},${m7Er(y)}`)
  }
  return m7Epoly(pts, color, w)
}

/* ------------------------------------------------------------------ */
/* body figure builders (4 — the spec's F1..F4)                        */
/* ------------------------------------------------------------------ */

// F1 — the three-seats panel: the same transistor wired CB, CE, CC
const m7Efig1 = m7Esvg(760, 360, 'Three panels of the same transistor wired as common base, common emitter and common collector, each showing its input door, output door and pinned common leg', [
  m7Erect(30, 45, 220, 255, m7Ep.paper, m7Ep.sep, 1.6, 10),
  m7Erect(275, 45, 220, 255, m7Ep.paper, m7Ep.sep, 1.6, 10),
  m7Erect(520, 45, 220, 255, m7Ep.paper, m7Ep.sep, 1.6, 10),
  // panel 1: common base
  m7Et(140, 66, 'common base', 12.5, m7Ep.greenInk, 'middle', '700'),
  m7Eline(118, 172, 68, 172, m7Ep.ink, 2.2),
  m7Et(48, 176, 'B', 11, m7Ep.ink, 'end'),
  m7Eline(140, 150, 140, 108, m7Ep.ink, 2.2),
  m7Et(152, 100, 'C', 11, m7Ep.ink),
  m7Eline(140, 194, 140, 236, m7Ep.ink, 2.2),
  m7Et(170, 252, 'E', 11, m7Ep.ink),
  m7Erect(118, 150, 44, 44, m7Ep.panel2, m7Ep.ink, 2),
  m7Et(140, 178, 'T', 13, m7Ep.ink, 'middle', '700'),
  m7Earrow(140, 250, 140, 200, m7Ep.orange, 2.2),
  m7Et(152, 244, 'in', 11.5, m7Ep.orange, 'start'),
  m7Earrow(140, 104, 140, 80, m7Ep.green, 2.2),
  m7Et(152, 88, 'out', 11.5, m7Ep.green, 'start'),
  m7Eline(56, 176, 80, 176, m7Ep.teal, 1.6),
  m7Eline(60, 180, 76, 180, m7Ep.teal, 1.6),
  m7Eline(64, 184, 72, 184, m7Ep.teal, 1.6),
  m7Et(140, 322, 'gain α < 1, no flip', 11.5, m7Ep.tealInk),
  m7Et(140, 340, 'voltage gain lives here', 11.5, m7Ep.greenInk),
  // panel 2: common emitter
  m7Et(385, 66, 'common emitter', 12.5, m7Ep.greenInk, 'middle', '700'),
  m7Eline(363, 172, 313, 172, m7Ep.ink, 2.2),
  m7Et(293, 176, 'B', 11, m7Ep.ink, 'end'),
  m7Eline(385, 150, 385, 108, m7Ep.ink, 2.2),
  m7Et(397, 100, 'C', 11, m7Ep.ink),
  m7Eline(385, 194, 385, 236, m7Ep.ink, 2.2),
  m7Et(410, 252, 'E', 11, m7Ep.ink),
  m7Erect(363, 150, 44, 44, m7Ep.panel2, m7Ep.ink, 2),
  m7Et(385, 178, 'T', 13, m7Ep.ink, 'middle', '700'),
  m7Earrow(295, 172, 357, 172, m7Ep.orange, 2.2),
  m7Et(295, 160, 'in', 11.5, m7Ep.orange, 'start'),
  m7Earrow(385, 104, 385, 80, m7Ep.green, 2.2),
  m7Et(397, 88, 'out', 11.5, m7Ep.green, 'start'),
  m7Eline(373, 240, 397, 240, m7Ep.teal, 1.6),
  m7Eline(377, 244, 393, 244, m7Ep.teal, 1.6),
  m7Eline(381, 248, 389, 248, m7Ep.teal, 1.6),
  m7Et(385, 322, 'gain β, flips 180°', 11.5, m7Ep.tealInk),
  m7Et(385, 340, 'the power workhorse', 11.5, m7Ep.greenInk),
  // panel 3: common collector
  m7Et(630, 66, 'common collector', 12.5, m7Ep.greenInk, 'middle', '700'),
  m7Eline(608, 172, 558, 172, m7Ep.ink, 2.2),
  m7Et(538, 176, 'B', 11, m7Ep.ink, 'end'),
  m7Eline(630, 150, 630, 108, m7Ep.ink, 2.2),
  m7Et(642, 100, 'C', 11, m7Ep.ink),
  m7Eline(630, 194, 630, 236, m7Ep.ink, 2.2),
  m7Et(668, 252, 'E', 11, m7Ep.ink),
  m7Erect(608, 150, 44, 44, m7Ep.panel2, m7Ep.ink, 2),
  m7Et(630, 178, 'T', 13, m7Ep.ink, 'middle', '700'),
  m7Earrow(540, 172, 602, 172, m7Ep.orange, 2.2),
  m7Et(540, 160, 'in', 11.5, m7Ep.orange, 'start'),
  m7Earrow(630, 240, 630, 268, m7Ep.green, 2.2),
  m7Et(642, 262, 'out', 11.5, m7Ep.green, 'start'),
  m7Eline(618, 104, 642, 104, m7Ep.teal, 1.6),
  m7Eline(622, 108, 638, 108, m7Ep.teal, 1.6),
  m7Eline(626, 112, 634, 112, m7Ep.teal, 1.6),
  m7Et(630, 322, 'gain near 1, no flip', 11.5, m7Ep.tealInk),
  m7Et(630, 340, 'the buffer: 750 kΩ in, 50 Ω out', 11.5, m7Ep.greenInk),
])

// F2 — the α-vs-β curve with the α = 1 ceiling drawn
const m7Efig2 = m7Esvg(760, 360, 'The curve of alpha against beta climbing toward the alpha equals 1 ceiling, with register dots at beta 49, 100 and 200', [
  m7Earrow(80, 290, 710, 290, m7Ep.ink, 2.2),
  m7Earrow(80, 290, 80, 40, m7Ep.ink, 2.2),
  m7Et(400, 325, 'beta (I_C over I_B)', 13, m7Ep.ink),
  m7Et(94, 50, 'alpha', 13, m7Ep.ink, 'start'),
  m7Eline(80, 48, 700, 48, m7Ep.red, 1.8, '7 5'),
  m7Et(500, 40, 'the alpha = 1 ceiling: never reached', 12, m7Ep.red),
  m7Eline(80, 144.8, 88, 144.8, m7Ep.ink, 1.4),
  m7Et(72, 149, '0.98', 11, m7Ep.ink, 'end'),
  m7Et(72, 52, '1.00', 11, m7Ep.ink, 'end'),
  m7Et(72, 294, '0.95', 11, m7Ep.ink, 'end'),
  m7Eline(223.6, 290, 223.6, 296, m7Ep.ink, 1.4),
  m7Et(223.6, 310, '49', 11, m7Ep.ink),
  m7Eline(362.7, 290, 362.7, 296, m7Ep.ink, 1.4),
  m7Et(362.7, 310, '100', 11, m7Ep.ink),
  m7Eline(635.5, 290, 635.5, 296, m7Ep.ink, 1.4),
  m7Et(635.5, 310, '200', 11, m7Ep.ink),
  m7Epoly(Array.from({ length: 101 }, (_, i) => {
    const b = 20 + i * 2
    const a = b / (1 + b)
    return `${m7Er(90 + b * (600 / 220))},${m7Er(48 + (1 - a) * 4840)}`
  }), m7Ep.green, 2.6),
  m7Edot(223.6, 144.8, m7Ep.amber, 4.5),
  m7Et(240, 166, 'β = 49: α = 0.98', 12, m7Ep.amber),
  m7Edot(362.7, 95.9, m7Ep.amber, 4.5),
  m7Et(362.7, 120, 'β = 100: α = 0.990099', 12, m7Ep.tealInk),
  m7Edot(635.5, 72.1, m7Ep.amber, 4.5),
  m7Et(600, 100, 'β = 200: α = 0.995025', 12, m7Ep.tealInk),
  m7Et(400, 349, 'doubling β from 100 to 200 lifts α by only 0.004926', 12, m7Ep.ink),
])

// F3 — the phase-inversion panel: CE input up, output flipped
const m7Efig3 = m7Esvg(760, 340, 'Input and output waves of the common emitter seat: the input wiggle at the base rides up while the output at the collector dips down, the 180 degree flip', [
  m7Eline(80, 110, 690, 110, m7Ep.sep, 1.6, '5 4'),
  m7Esine(80, 690, 110, 22, 180, m7Ep.mid, 2.4),
  m7Eline(80, 250, 690, 250, m7Ep.sep, 1.6, '5 4'),
  m7Esine(80, 690, 250, -30, 180, m7Ep.orange, 2.4),
  m7Et(300, 58, 'input: base current wiggles up', 12.5, m7Ep.greenInk),
  m7Et(600, 95, 'the 180° flip: the CE seat alone', 12.5, m7Ep.orange),
  m7Eline(125, 92, 125, 276, m7Ep.amber, 1.6, '4 3'),
  m7Edot(125, 88, m7Ep.amber, 4),
  m7Edot(125, 280, m7Ep.amber, 4),
  m7Et(140, 190, 'the same moment: up in, down out', 12, m7Ep.amber, 'start'),
  m7Et(300, 308, 'output: collector voltage dips', 12.5, m7Ep.orange),
  m7Et(385, 332, 'CB and CC hold the phase: their outputs track their inputs', 12, m7Ep.ink),
])

// F4 — the impedance ladder: four doors on one log ruler
const m7Efig4 = m7Esvg(760, 340, 'Four impedance bars on one log ruler: the CC input at 750 kilohm, the CE output at 50 kilohm, the CE input at 1 kilohm and the CC output at 50 ohm', [
  m7Erect(95, 70, 500, 30, m7Ep.panel, m7Ep.amber, 2),
  m7Et(345, 90, 'CC input: about 750 kΩ', 12, m7Ep.ink),
  m7Erect(95, 125, 405.9, 30, m7Ep.panel2, m7Ep.orange, 2),
  m7Et(297.9, 145, 'CE output: about 50 kΩ', 12, m7Ep.ink),
  m7Erect(95, 180, 270, 30, m7Ep.panel, m7Ep.amber, 2),
  m7Et(230, 200, 'CE input: about 1 kΩ', 12, m7Ep.ink),
  m7Erect(95, 235, 165.9, 30, m7Ep.panel2, m7Ep.orange, 2),
  m7Et(177.9, 255, 'CC output: about 50 Ω', 12, m7Ep.ink),
  m7Earrow(640, 105, 640, 245, m7Ep.red, 2),
  m7Earrow(640, 245, 640, 105, m7Ep.red, 2),
  m7Et(654, 175, '15000 to 1', 12.5, m7Ep.red, 'start'),
  m7Earrow(560, 140, 560, 200, m7Ep.red, 2),
  m7Earrow(560, 200, 560, 140, m7Ep.red, 2),
  m7Et(574, 174, '50 to 1', 12.5, m7Ep.red, 'start'),
  m7Et(385, 320, 'one log ruler for all four doors', 12, m7Ep.tealInk),
])

/* ------------------------------------------------------------------ */
/* solution figure builders (exactly 3, on 3 distinct questions)       */
/* ------------------------------------------------------------------ */

const m7EfigS1 = m7Esvg(440, 220, 'Mini curve of alpha against beta with the beta 100 dot sitting at alpha 0.990099, under the dashed alpha 1 ceiling it can never cross', [
  m7Earrow(50, 180, 420, 180, m7Ep.ink, 2),
  m7Earrow(50, 180, 50, 30, m7Ep.ink, 2),
  m7Eline(50, 38, 410, 38, m7Ep.red, 1.6, '6 4'),
  m7Et(300, 32, 'the α = 1 ceiling', 11.5, m7Ep.red),
  m7Et(44, 42, '1.00', 11, m7Ep.ink, 'end'),
  m7Et(44, 98, '0.98', 11, m7Ep.ink, 'end'),
  m7Epoly(Array.from({ length: 51 }, (_, i) => {
    const b = 20 + i * 4
    const a = b / (1 + b)
    return `${m7Er(60 + b * 1.55)},${m7Er(38 + (1 - a) * 2800)}`
  }), m7Ep.green, 2.4),
  m7Edot(215, 65.7, m7Ep.amber, 4.5),
  m7Et(215, 92, 'β = 100: α = 0.990099', 11.5, m7Ep.amber),
  m7Et(136, 196, '49', 11, m7Ep.ink),
  m7Et(215, 196, '100', 11, m7Ep.ink),
  m7Et(370, 196, '200', 11, m7Ep.ink),
  m7Et(240, 214, 'beta', 12, m7Ep.ink),
  m7Et(66, 28, 'alpha', 12, m7Ep.ink, 'start'),
])

const m7EfigS2 = m7Esvg(440, 200, 'Two bars comparing the buffer input of 750 kilohm with its output of 50 ohm, a 15000 to 1 ladder', [
  m7Erect(40, 45, 300, 34, m7Ep.panel, m7Ep.amber, 2),
  m7Et(190, 66, 'the buffer door in: about 750 kΩ', 12, m7Ep.ink),
  m7Erect(40, 110, 36, 34, m7Ep.panel2, m7Ep.orange, 2),
  m7Et(90, 131, 'the buffer door out: about 50 Ω', 12, m7Ep.ink, 'start'),
  m7Et(190, 175, '15000 to 1: the ladder that makes a buffer', 12.5, m7Ep.red),
])

const m7EfigS3 = m7Esvg(440, 200, 'One wiggle through the common emitter seat: base current up, collector voltage down below the dashed collector rail', [
  m7Eline(40, 45, 400, 45, m7Ep.teal, 1.8, '8 5'),
  m7Et(220, 38, 'the collector rail', 11.5, m7Ep.greenInk),
  m7Earrow(140, 160, 140, 100, m7Ep.mid, 2.6),
  m7Et(140, 178, 'base current up', 11.5, m7Ep.greenInk),
  m7Earrow(300, 100, 300, 160, m7Ep.orange, 2.6),
  m7Et(300, 178, 'collector voltage down', 11.5, m7Ep.orange),
  m7Eline(140, 96, 300, 96, m7Ep.amber, 1.5, '4 3'),
  m7Et(220, 88, 'the same wiggle, flipped', 12, m7Ep.amber),
  m7Et(220, 196, 'up in becomes down out: the 180° flip', 12, m7Ep.ink),
])

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */
const lessonMod7E: Lesson = {
  id: 'mod-three-configurations-of-a-transistor',
  number: '7.5',
  title: 'Three Configurations of a Transistor',
  concepts: [
    'the three seats: common base, common emitter, common collector',
    'the common terminal and what common means',
    'the exact current-gain ledger β = α/(1−α) and α = β/(1+β)',
    'α < 1 always: no current amplification in the common-base seat',
    'the 180° phase inversion of the common-emitter seat',
    'impedance registers: about 1 kΩ to 50 kΩ for CE, 750 kΩ to 50 Ω for CC',
    'the emitter follower buffer and impedance matching',
  ],
  objectives: [
    'name the common terminal of each configuration and say what common does to the signal bookkeeping',
    'convert either way along the exact ledger β = α/(1−α) and α = β/(1+β), including β = 100 giving α = 0.990099 and α = 0.98 giving β = 49',
    'state the phase behavior of all three seats: the 180° inversion in CE, none in CB or CC',
    'recall the impedance registers: CE about 1 kΩ in and 50 kΩ out, CC about 750 kΩ in and 50 Ω out',
    'choose the right seat for a job: CE for power gain, CC for buffering, CB for voltage gain',
    'derive β = α/(1−α) from I_E = I_B + I_C and explain why α can never reach 1',
  ],
  prerequisites: ['mod-rectifiers-and-transistors', 'mod-doping-and-carriers'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'],
  blocks: [
    { kind: 'heading', text: 'Three Seats at One Table' },
    { kind: 'para', text: 'Meet the cast first. A bipolar transistor has exactly three legs: the base, the collector and the emitter. Nothing more. Yet every amplifier, radio and signal chain ever built asks this three-legged part to be two things at once — a door for the signal to come in, and a door for the amplified copy to go out. Three legs, two doors. One leg must do double duty. That small piece of bookkeeping is the whole lesson: whichever leg does the double duty earns the word common, and its name labels the entire configuration.' },
    { kind: 'para', text: 'Try the home picture. A seesaw does different work depending on where you sit: push at one end and you lift the other end; sit in the middle and you become the pivot that everything else moves around. The transistor is the seesaw. Wire the signal in at the emitter and out at the collector, with the base as the pivot, and you built the common-base seat. Wire it in at the base and out at the collector, pivot at the emitter: common emitter. In at the base, out at the emitter, pivot at the collector: common collector. Same seesaw, three seats, three different behaviors.' },
    { kind: 'para', text: 'Here is the surprise worth holding onto: the transistor never changes. Same chip, same three legs, same physics inside. Only the wiring seat changes — which leg you pin to the shared rail, which leg you talk into, which leg you listen to. The seat decides the gains, the phase behavior and the resistances the outside world feels. That is why engineers speak of configurations rather than different parts: one part, three personalities, and every exam in this chapter asks for all three.' },
    { kind: 'callout', tone: 'definition', title: 'What we mean by a common-X configuration', text: 'A transistor configuration is said to be common-X if terminal X is connected both to the input loop and to the output loop — X is the terminal held at the shared reference, doing double duty for signal entry and signal exit. In five-year-old words: common means the leg both friends use at the same time — one friend talks in, one friend listens out, and the leg in the middle belongs to both of them. Base for common base, emitter for common emitter, collector for common collector.' },
    { kind: 'para', text: 'Now name the legs properly, because the names carry the physics. The base is the thin control slice: a small current here commands a much bigger one elsewhere. The collector gathers: it collects the big current the base just commanded. The emitter sends out: the whole stream enters or leaves the device through it. Input and output must each claim a leg for themselves, and the third leg sits at the shared rail, serving both loops at once.' },
    { kind: 'figure', caption: 'The three seats of one transistor. In every panel the little box is the same device with the same three stubs: B for base, C for collector, E for emitter. The orange arrow is the signal door in, the green arrow is the amplified door out, and the small teal rake marks the common leg pinned to the shared rail. Follow the arrows: the seat alone decides which leg listens and which leg speaks.', svg: m7Efig1 },
    { kind: 'para', text: 'Read the figure panel by panel, because it is the whole lesson in one breath. Common base listens at the emitter and speaks at the collector. Common emitter listens at the base and speaks at the collector. Common collector listens at the base and speaks at the emitter. Nothing inside the box moved — only the wiring around it. Keep this picture; every register below hangs off one of its arrows.' },
    { kind: 'callout', tone: 'historical', title: 'A young part with an old menu', text: 'The transistor itself arrived in 1947, when Bardeen, Brattain and Shockley coaxed a crude point-contact part into amplifying at Bell Labs; the three shared the 1956 Nobel Prize in Physics for the discovery. Every amplifier since has offered the same three-seat menu, because the menu is arithmetic, not style: three legs, two doors, one shared leg. The seats were named long before the chip was born — vacuum tubes had their own common-cathode, common-grid and common-plate seats doing identical jobs.' },
    { kind: 'para', text: 'One more thing before the ledger. The seat idea transfers far beyond this chapter: any three-terminal device — transistor, field-effect part, even an old vacuum tube — offers the same common-X menu with the same trade-offs. Learn the menu once, here, with real numbers, and every later electronics course becomes a refresher instead of a new subject. That is the payoff for reading one lesson carefully.' },

    { kind: 'heading', text: 'The α↔β Ledger: One Stream, Two Ratios' },
    { kind: 'para', text: 'Fix the current bookkeeping before anything else, because both gains live inside it. The emitter carries the whole stream I_E. Inside the device, the base keeps a small slice I_B for its control work; the rest flows on, and the collector gathers it as I_C. Nothing is created or destroyed in there, so the three currents must balance: I_E = I_B + I_C. Say it in words once: what leaves the emitter equals what the base keeps plus what the collector gathers.' },
    { kind: 'para', text: 'Two ratios name the two seats\' gains. The first is alpha, written α: the collector\'s share of the emitter stream, α = I_C/I_E. That is the common-base seat\'s current gain, because in CB the stream enters at the emitter and leaves at the collector. The second is beta, written β: the collector\'s multiple of the base current, β = I_C/I_B. That is the common-emitter seat\'s gain, because in CE a small base current commands the big collector current. Two ratios, one stream — and that one-stream fact forces a ledger between them.' },
    { kind: 'equation', latex: 'I_E = I_B + I_C,\\qquad \\alpha = \\frac{I_C}{I_E},\\qquad \\beta = \\frac{I_C}{I_B}', note: 'The emitter carries the whole stream; the base keeps a small slice; the collector gathers the rest. α prices the collector\'s share of the stream; β prices its multiple of the base\'s slice.' },
    { kind: 'para', text: 'The two ratios are not independent — they are the same stream measured from two doors, so a strict ledger must connect them. The ledger exists, it is exact, and it is the exam\'s favorite conversion: β = α/(1−α) with its twin α = β/(1+β). One identity plus two definitions is all the input it needs. Watch the derivation run once, because you can reproduce it on any exam paper in under a minute.' },
    { kind: 'derivation', title: 'From the identity to the ledger', statement: 'One identity and two definitions are all we need: the emitter carries the whole stream, and the two seats name two different ratios of it. The chain below turns I_E = I_B + I_C into the exact conversion the exam asks for.', steps: [
      { label: 'Turn the definitions around', formula: 'I_E = \\frac{I_C}{\\alpha},\\qquad I_B = \\frac{I_C}{\\beta}', explanation: 'α = I_C/I_E and β = I_C/I_B, each solved for the current in the denominator. Nothing new yet — just the same two ratios read backwards.' },
      { label: 'Feed both into the identity', formula: '\\frac{I_C}{\\alpha} = \\frac{I_C}{\\beta} + I_C', explanation: 'The emitter current equals base plus collector, and each piece now wears its own gain. Every term carries one factor of I_C.' },
      { label: 'Divide by I_C and collect', formula: '\\frac{1}{\\alpha} = \\frac{1}{\\beta} + 1 = \\frac{1+\\beta}{\\beta}', explanation: 'One factor of I_C cancels — the ledger cannot depend on how large the currents are, only on the seat they flow through.' },
      { label: 'Solve for β', formula: '\\beta = \\frac{\\alpha}{1-\\alpha}', explanation: 'Inverting both sides gives the backward ledger. Solving the same equation for α instead gives the twin form α = β/(1+β) — the forward ledger.' },
    ], result: 'β = α/(1−α) and α = β/(1+β) — one exact ledger. Verified both ways: α = 0.99 gives β = 99, and β = 100 gives α = 0.990099.' },
    { kind: 'para', text: 'Now read the ledger\'s shape, because it hides the lesson\'s biggest honesty. As β grows, α creeps toward 1 but never arrives: the denominator 1+β is always bigger than the numerator β. At β = 49, α = 0.98 exactly. At β = 100, α = 0.990099. At β = 200, α = 0.995025. Doubling β from 100 to 200 bought only 0.004926 of extra α. The curve is steep where you do not need it and flat where you do — the next figure draws that ceiling plainly.' },
    { kind: 'figure', caption: 'The ceiling picture. The curve of α against β climbs steeply at first and then flattens, pressed under the dashed line α = 1 that it can approach but never touch. The register dots sit where the exam lives: β = 49 gives α = 0.98, β = 100 gives α = 0.990099, β = 200 gives α = 0.995025. Ten times more β buys the last few thousandths of α — the ceiling is arithmetic, not engineering.', svg: m7Efig2 },
    { kind: 'para', text: 'Run the ledger backwards and the same registers return: α = 0.99 means β = 0.99/0.01 = 99 exactly; α = 0.98 means β = 0.98/0.02 = 49; α = 0.975 means β = 0.975/0.025 = 39. In words: if the base keeps 1 percent of the stream, the collector\'s multiple of the base current is 99; if it keeps 2 percent, the multiple is 49; if it keeps 2.5 percent, the multiple is 39. Small slice, big leverage — that is the whole personality of β.' },
    { kind: 'example', title: 'The 100-fold ladder, worked', steps: [
      'Take β = 100 and run the forward ledger: α = β/(1+β) = 100/101.',
      'So, α = 0.990099 — the collector gathers 99.0099 percent of the emitter stream.',
      'Take the base share: 1 − α = 1/101 = 0.990099 percent, the slice the base keeps for itself.',
      'Now, run the same ledger at β = 200: α = 200/201 = 0.995025 — doubling β bought only 0.004926 more α.',
      'And at β = 49: α = 49/50 = 0.98 exactly, the tidy rung of the ladder.',
      'Hence the ledger is steep near the top: β must grow tenfold to add the last few thousandths of α.',
    ], answer: 'β = 100 gives α = 0.990099 (99.0099 percent collected, 0.990099 percent kept); β = 200 gives α = 0.995025; β = 49 gives α = 0.98 exactly.' },
    { kind: 'callout', tone: 'warn', title: 'α < 1 is arithmetic, not poor manufacturing', text: 'No transistor ever made, however expensive, however enormous its β, has delivered α = 1 or more. The identity α = β/(1+β) forbids it: even β = 10⁶ — a current multiplier of a million — leaves α = 0.999999, one millionth short of the ceiling. So the common-base seat has no current gain at all; its current gain is a share, and shares top out below 1. If an exam option claims α > 1 or α = 1, reject it on arithmetic alone.' },
    { kind: 'para', text: 'The ledger also tells you what a big β costs: nothing in current, everything in delicacy. A base current of one unit commands a stream a hundred times larger — but that same base must be fed its one unit steadily, without noise, or the whole amplified stream wobbles with it. Gain and fragility arrive together. The three seats do not create or destroy this trade; they just divide it differently, which is exactly where we go next.' },

    { kind: 'heading', text: 'The Common-Emitter Register: The Workhorse' },
    { kind: 'para', text: 'Seat the transistor as common emitter: signal in at the base, amplified copy out at the collector, emitter pinned to the shared rail. Both doors get a leg each, and the emitter does the double duty. This is the seat most amplifier stages live in, and its register explains why. The current gain is β — large, about 100 as our register value. The input resistance is moderate: about 1 kΩ, the resistance the source feels looking into the base door. The output resistance is high: about 50 kΩ at the collector door.' },
    { kind: 'para', text: 'Now the famous flip. Follow one upward wiggle of base current. The collector current rises β times harder. That bigger current pushes through the collector resistor, and the voltage drop across it grows. But the collector terminal sits on the far side of that resistor from the supply rail — so as the drop grows, the collector voltage falls. Up in became down out. The output is the input turned upside down: a 180° phase inversion, unique to this seat.' },
    { kind: 'figure', caption: 'The flip, wave by wave. The green wave is the base current wiggling up; the orange wave is the collector voltage dipping down at the same instant. The dashed amber tie marks one matching moment: input at its crest, output in its trough. Only the common-emitter seat draws this picture — common base and common collector hold their phase at 0°.', svg: m7Efig3 },
    { kind: 'para', text: 'Why the crown, then? Because power gain is voltage gain times current gain, and CE is the only seat holding a big share of both. β supplies the current muscle; the high 50 kΩ output door develops the big voltage swing. Multiply the two and no other seat comes close. Common base wins voltage but loses current; common collector wins current but wins no voltage. Common emitter wins enough of each to be the workhorse of nearly every amplifier stage you will ever draw.' },
    { kind: 'callout', tone: 'exam', title: 'The flip is the exam\'s trap', text: 'JEE Main and NEET ask the phase question straight: which configuration inverts the output? Only common emitter, by 180°. The trap options are CB and CC — both hold the phase at 0°. The second trap is the impedance register: CE is about 1 kΩ in and about 50 kΩ out, and papers love swapping those two numbers between the input and output doors. Memorize the register as one pair, never as two loose facts.' },

    { kind: 'heading', text: 'The Common-Base Register: Voltage Gain Without the Flip' },
    { kind: 'para', text: 'Seat it as common base: signal in at the emitter, out at the collector, base pinned to the shared rail. The current bookkeeping is unforgiving: what arrives at the collector is α of what entered, and α < 1 always. The seat literally hands back less current than it took in — 0.99 units out for every 1 unit in, at α = 0.99. On current alone, that looks like a bad deal, and the exam will absolutely offer it to you as one.' },
    { kind: 'para', text: 'But voltage is the other currency, and here the seat is rich. The input resistance is low — the emitter is a wide-open door — so a modest signal voltage drives a healthy input current. That current then flows into a high-resistance output door at the collector, where even a small current develops a big voltage swing. Small current in, big voltage out: the voltage gain lives exactly at that door-to-door conversion. And the phase? No flip at all — 0°, the output tracks the input faithfully.' },
    { kind: 'callout', tone: 'insight', title: 'Losing current, winning voltage', text: 'A seat can give back less of one currency and still be priceless in the other. CB gives back α < 1 of the current and pays itself back in voltage gain, low input resistance and speed. The general law: gain is never free — every configuration chooses which currency to keep. CB keeps voltage; CE keeps power; CC keeps the match. Read any datasheet with that sentence in hand and its tables organize themselves.' },
    { kind: 'para', text: 'Where does CB earn its keep in practice? Where the phase must not flip and the frequency runs high: fast stages, high-frequency amplifiers, and the cascode tricks waiting in later electronics. The exam keeps it simpler: CB is the seat with α < 1, no inversion, and the voltage gain. If an option claims that CB inverts the signal or amplifies current, the ledger has already said no — reject it without doing any new arithmetic.' },
    { kind: 'para', text: 'Notice one more quiet virtue. Because the emitter is both the input door and the stream\'s source, the CB seat treats the input current as the thing being handled — no β standing between the signal and the stream. That directness is why fast circuits like it: nothing inside the seat waits on a delicate base charge. Speed, voltage and honesty about current — that trio is the CB personality.' },

    { kind: 'heading', text: 'The Common-Collector Register: The Buffer' },
    { kind: 'para', text: 'Seat it as common collector — in at the base, out at the emitter, collector pinned to the rail. Another name tells the story: emitter follower. The output at the emitter follows the input at the base: voltage gain about 1, never more, and no phase flip. On voltage, the seat seems to do nothing. It is not nothing — it is patience: the seat refuses to amplify voltage because its real goods are current and matching.' },
    { kind: 'para', text: 'The current goods are real. The emitter carries I_E = I_B + I_C, so the current gain from base door to emitter door is (I_B + I_C)/I_B = 1 + β — at β = 100 the seat hands back 101 times the input current. And the doors are asymmetric in exactly the useful direction: input resistance about 750 kΩ, output resistance about 50 Ω. The input door is 15000 times stiffer than the output door — the ladder the next figure draws.' },
    { kind: 'figure', caption: 'The impedance ladder on one log ruler. Four doors, four bars: the CC input at about 750 kΩ, the CE output at about 50 kΩ, the CE input at about 1 kΩ, and the CC output at about 50 Ω. The red arrows read the ladders: CE steps 50 to 1 upward, CC steps 15000 to 1 from its input door down to its output door. That lopsidedness is the buffer\'s entire job description.', svg: m7Efig4 },
    { kind: 'para', text: 'What does a 15000 to 1 ladder buy? Matching. A high-resistance source — a microphone, a sensor, a guitar pickup — surrenders almost everything if you wire it straight into a low-resistance load. The buffer\'s high input door barely loads the source; its low output door drives the load without sagging. The waveform crosses the stage at its own size, but it crosses with its strength intact. That is the buffer\'s whole job, and it is a job worth paying a stage for.' },
    { kind: 'example', title: 'Matching 750 kΩ into 50 Ω, worked', steps: [
      'Take the sensor: 750 kΩ of internal resistance, waiting to feed a 50 Ω cable.',
      'Wire it straight in and the divider says the load keeps 50/(750000 + 50) = 6.66622e-5 of the push — about 0.0067 percent.',
      'Now, insert the CC buffer: its 750 kΩ input meets the 750 kΩ source and keeps exactly half, 0.5.',
      'At the output the 50 Ω register meets the 50 Ω cable and keeps the other half, another 0.5.',
      'So, the buffer delivers 0.5 × 0.5 = 0.25 of the push — about 3750 times more than the direct wire, with the waveform unchanged.',
      'Hence the CC seat earns its keep without any voltage gain at all: matching IS the amplification.',
    ], answer: 'Direct: 6.66622e-5 of the signal (about 0.0067 percent). Through the CC buffer: 0.25 — about 3750 times more, at voltage gain near 1.' },
    { kind: 'para', text: 'One sentence to keep: the CC seat amplifies nothing you can see on a voltage plot, and everything you can feel in a real chain. Whenever a question says buffer, follower, or impedance matching, the seat is common collector — and the registers 750 kΩ and 50 Ω are the numbers that prove it. If the same question adds a phase clause, the answer holds: CC does not invert, ever.' },

    { kind: 'heading', text: 'The Exam Register: One Table, Three Seats' },
    { kind: 'para', text: 'The exam asks this material as a table: three rows, the same columns, verbatim. Learn the rows as pairs of facts — phase with gain, doors with job — and the rest of any question is bookkeeping you already own. The table below is the register: every cell is a pinned fact from this lesson, and every trap option in the paper is a cell borrowed from the wrong row.' },
    { kind: 'para', text: 'Say the columns in one breath before you read the rows: phase, current gain, voltage gain, input door, output door, job. Then say the rows as stories: CB gives back less current and keeps the phase; CE flips and wins power; CC follows and matches. Six cells per row, one sentence each — that is the entire memorization load for this section of the exam.' },
    { kind: 'table', caption: 'The three-configuration register: the exam\'s favorite table. Every row is the same transistor wearing a different seat. The impedance cells carry the register values; CB\'s doors are quoted qualitatively, low into high.', head: ['Seat', 'Phase shift', 'Current gain', 'Voltage gain', 'Input R', 'Output R', 'Best job'], rows: [
      ['Common base (CB)', 'none (0°)', 'α < 1', 'high', 'low', 'high', 'voltage gain at speed'],
      ['Common emitter (CE)', '180° inversion', 'β (large, about 100)', 'high', 'about 1 kΩ', 'about 50 kΩ', 'the power workhorse'],
      ['Common collector (CC)', 'none (0°)', '1 + β (largest)', 'about 1', 'about 750 kΩ', 'about 50 Ω', 'the buffer'],
    ] },
    { kind: 'para', text: 'Read the table\'s diagonal story. Current gain: CC\'s 1 + β, then CE\'s β, then CB\'s α < 1. Voltage gain: CB and CE high, CC about 1. Phase: only CE flips. Doors: CC\'s ladder the most lopsided at 15000 to 1, CE\'s the mild 50 to 1, CB\'s reversed low-into-high. Every exam question in this section is one cell of that story, and every wrong option is another cell wearing a disguise.' },
    { kind: 'list', marker: 'roman', items: [
      'Need the biggest power gain? Pick CE — it alone pairs a large current gain (β) with a large voltage gain.',
      'Need to couple a big resistance into a small one without losing the signal? Pick CC — 750 kΩ in, 50 Ω out, gain near 1.',
      'Need voltage gain with no phase flip at speed? Pick CB — α < 1 is the price, voltage gain is the prize.',
      'Asked which seat inverts? Only CE, by 180°; CB and CC hold 0°.',
      'Asked to convert α and β? Use the ledger β = α/(1−α) and α = β/(1+β) — never guess.',
      'Asked for a register pair? Quote doors together: 1 kΩ with 50 kΩ for CE, 750 kΩ with 50 Ω for CC.',
    ] },
    { kind: 'terms', items: [
      { term: 'common terminal', def: 'the transistor leg shared by the input loop and the output loop; its name names the configuration — base in CB, emitter in CE, collector in CC' },
      { term: 'current gain α', def: 'I_C/I_E, the collector\'s share of the emitter stream; always below 1, the CB seat\'s gain' },
      { term: 'current gain β', def: 'I_C/I_B, the collector\'s multiple of the base current; the CE seat\'s gain, about 100 in our register' },
      { term: 'phase inversion', def: 'the 180° flip between input and output waveforms, unique to the common-emitter seat' },
      { term: 'emitter follower', def: 'the CC seat\'s other name: output follows input, voltage gain about 1, current gain 1 + β' },
      { term: 'input resistance', def: 'the resistance the source feels looking into the input door; register about 1 kΩ for CE, about 750 kΩ for CC' },
      { term: 'output resistance', def: 'the resistance the load feels looking back into the output door; register about 50 kΩ for CE, about 50 Ω for CC' },
      { term: 'impedance matching', def: 'pairing a high-resistance source with a high input door and a low-resistance load with a low output door — the buffer\'s job' },
    ] },
    { kind: 'formula', name: 'The current-gain ledger', latex: '\\beta = \\frac{\\alpha}{1-\\alpha},\\qquad \\alpha = \\frac{\\beta}{1+\\beta}', note: 'Exact both ways. β = 100 gives α = 0.990099; α = 0.98 gives β = 49; α = 0.975 gives β = 39; even β = 10⁶ gives only α = 0.999999.' },
    { kind: 'formula', name: 'The three current definitions', latex: 'I_E = I_B + I_C,\\quad \\alpha = \\frac{I_C}{I_E},\\quad \\beta = \\frac{I_C}{I_B}', note: 'The emitter carries the whole stream, the base keeps a small slice, the collector gathers the rest. One identity, two ratios, one ledger.' },
    { kind: 'formula', name: 'The CE impedance register', latex: 'r_{\\text{in}} \\approx 1\\ \\text{k}\\Omega,\\qquad r_{\\text{out}} \\approx 50\\ \\text{k}\\Omega', note: 'Moderate in, high out — plus the 180° flip and the highest power gain of the three seats. The workhorse\'s doors.' },
    { kind: 'formula', name: 'The CC buffer register', latex: 'r_{\\text{in}} \\approx 750\\ \\text{k}\\Omega,\\qquad r_{\\text{out}} \\approx 50\\ \\Omega,\\qquad A_V \\approx 1', note: 'High in, low out, gain near 1: a 15000 to 1 ladder built for matching. Current gain 1 + β, no phase flip.' },
    { kind: 'equation', latex: '\\alpha = \\frac{\\beta}{1+\\beta} < 1 \\quad \\text{for every positive } \\beta', note: 'Why α can never reach 1: the denominator 1+β always beats the numerator β. Even β = 10⁶ leaves the gap 1/(1+β) = 10⁻⁶, so α = 0.999999 — and the CB seat keeps no current gain.' },
    { kind: 'para', text: 'Where next? Lesson 7.6 dives into the gain ledgers you used here: it works I_E = 5.0 mA with I_B = 0.05 mA through the identity to get I_C = 4.95 mA, α = 0.99 and β = 99, then draws the load line and sits a Q-point on it. Lesson 7.4 already showed the transistor as a switch in its cutoff and saturation moods; the seats above are the amplifier moods of the same three legs. One device, three seats, two moods — that is the whole grammar of this chapter.' },
    { kind: 'callout', tone: 'exam', title: 'What the paper asks, verbatim', text: 'The three-configuration table is asked row for row: phase, gains, doors, job. The conversions are asked numerically: α at β = 100 (0.990099), β at α = 0.98 (49), β at α = 0.975 (39). And the honesty is asked as a trap: no configuration gives α ≥ 1, and the buffer is CC, not CE. Answer from the table and the ledger, and the section costs you no time at all.' },

    { kind: 'quiz', title: 'Check your grip on the three seats', items: [
      {
        q: 'The same transistor is wired three ways: common base, common emitter, common collector. Which seat delivers the highest power gain?',
        options: [
          'Common emitter — it alone pairs a large current gain β with a large voltage gain',
          'Common base, because its voltage gain is the largest of the three',
          'Common collector, because its current gain 1 + β is the largest',
          'All three tie, since the device inside is identical',
          'None of them: a transistor can amplify voltage or current, never power',
        ],
        answer: 0,
        explain: 'Power gain is voltage gain times current gain, and only the CE seat owns a big share of both: β times a large collector voltage swing. CB trades away current (α < 1) and CC trades away voltage (gain near 1), so each caps its own power product. Identical hardware books its gain differently in different seats, and every one of the three seats does amplify power.',
      },
      {
        q: 'A transistor has β = 200. What is α?',
        options: [
          '0.98',
          '0.99',
          '0.995025',
          '0.999999',
          'exactly 1',
        ],
        answer: 2,
        explain: 'The forward ledger runs α = β/(1+β), so α = 200/201 = 0.995025. The 0.98 row belongs to β = 49 and the 0.99 row to β = 99, while 0.999999 needs β near a million. Exactly 1 is unreachable for any positive β: the denominator 1+β always beats the numerator β, so α stays below the ceiling forever.',
      },
      {
        q: 'A 750 kΩ sensor must feed a 50 Ω cable with almost no signal loss and no phase flip. Which seat do you pick?',
        options: [
          'Common base, since its voltage gain is high',
          'Common emitter, since its power gain is the highest',
          'Any seat, since the gain registers have nothing to do with matching',
          'Common collector, since its input sits at about 750 kΩ and its output at about 50 Ω',
          'Common emitter, since its 1 kΩ input suits small signals best',
        ],
        answer: 3,
        explain: 'Matching is the CC buffer\'s whole job: the 750 kΩ input barely loads the sensor, the 50 Ω output drives the cable, and the gain near 1 with no phase flip delivers the waveform intact. CB\'s low input door would swallow the sensor\'s signal, and CE\'s 1 kΩ door is worse still — a 750 kΩ source into 1 kΩ keeps only about 0.13 percent of the push. The registers decide, not the raw gain.',
      },
      {
        q: 'In a CB stage the collector carries 97.5 percent of the emitter current (α = 0.975). What is β?',
        options: [
          '49',
          '99',
          '100',
          '0.98',
          '39',
        ],
        answer: 4,
        explain: 'The backward ledger gives β = α/(1−α) = 0.975/0.025 = 39. The 49 row belongs to α = 0.98, the 99 row to α = 0.99, and 0.98 is an α value, not a β at all. The base keeps only 2.5 percent of the stream, yet that small slice sets a 39-fold multiplier — small share, big leverage, exactly the ledger\'s lesson.',
      },
      {
        q: 'Which pair of identities holds exactly for every transistor, whatever its β?',
        options: [
          'β = α/(1−α) and α = β/(1+β)',
          'α = β/(1−β) and β = α/(1+α)',
          'β = α(1+α) and α = β(1+β)',
          'β = 1/(1−α) and α = 1/(1+β)',
          'α = β − 1 and β = α + 1',
        ],
        answer: 0,
        explain: 'The exact ledger from I_E = I_B + I_C is β = α/(1−α), and solving it back gives α = β/(1+β). Check the near-miss against α = 0.99: 1/(1−0.99) = 100, one too many, because the true form keeps the factor α in the numerator and returns 99. The other pairs fail the same test: try β = 100 in each, and only the true pair returns α = 0.990099 and β = 99.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises on the three configurations', sets: [
      { level: 'L1', questions: [
        {
          q: 'In your own words: what does the word common mean in common base, common emitter and common collector, and which leg plays that role in each seat?',
          solution: [
            'Sol. One transistor has just three legs, but an amplifier needs two doors: a door in for the signal and a door out for the amplified copy.',
            'So, one leg must be shared by both doors at once, and that shared leg is the common terminal.',
            'Take the names in order: common base pins the base to the shared rail, with the signal entering at the emitter and leaving at the collector.',
            'Now, common emitter pins the emitter to the shared rail, signal in at the base and out at the collector.',
            'And common collector pins the collector to the shared rail, signal in at the base and out at the emitter.',
            'Hence common names the leg both loops use at once: base for CB, emitter for CE, collector for CC.',
          ],
          answer: 'The common terminal is the leg shared by the input and output loops: base in CB, emitter in CE, collector in CC.',
        },
        {
          q: 'No transistor in the common-base seat ever shows current gain of 1 or more. Prove it from the definitions α = I_C/I_E and I_E = I_B + I_C.',
          solution: [
            'Sol. The emitter carries the whole stream: whatever the base keeps, the rest reaches the collector.',
            'Take the identity I_E = I_B + I_C with I_B > 0, so I_C is strictly less than I_E.',
            'So, α = I_C/I_E is a fraction whose top is smaller than its bottom: α < 1, always.',
            'Check the extreme: even at β = 10⁶ the ledger gives α = β/(1+β) = 0.999999 — closer to 1, never equal to it.',
            'Hence the CB seat can never amplify current, only rearrange it: voltage is its prize, and matching is CC\'s.',
          ],
          answer: 'α = I_C/I_E < 1 for every positive β — the base keeps a slice of I_E, so even β = 10⁶ leaves α = 0.999999.',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A CE stage has β = 100. Compute α, the percent of the emitter current the collector gathers, and the percent the base keeps.',
          solution: [
            'Sol. The forward ledger runs α = β/(1+β) = 100/101.',
            'So, α = 0.990099 — the register value for β = 100.',
            'Take the shares: the collector gathers 99.0099 percent of the emitter stream; the base keeps the remaining 0.990099 percent, exactly 1/101 of it.',
            'Check the books: 99.0099 + 0.990099 = 100 percent, so the stream is fully accounted for.',
            'Hence β = 100 means the base steers one ninety-ninth of the stream while the collector gathers the rest.',
          ],
          answer: 'α = 0.990099; the collector gathers 99.0099 percent of I_E and the base keeps 0.990099 percent.',
          figures: [{ caption: 'The ledger picture for β = 100: the curve of α against β touches 0.990099, still under the dashed α = 1 ceiling it can never cross.', svg: m7EfigS1 }],
        },
        {
          q: 'A transistor shows α = 0.98. Find β, and say which rung of the base-fraction ladder this sits on.',
          solution: [
            'Sol. Run the backward ledger: β = α/(1−α) = 0.98/0.02.',
            'So, β = 49 exactly — the register value pinned for α = 0.98.',
            'Take the base share: 1 − 0.98 = 0.02, so the base keeps 2 percent of the emitter stream.',
            'Check the ladder: a 2 percent base share maps to β = 0.98/0.02 = 49, matching the rung from lesson 7.6.',
            'Hence α = 0.98 and β = 49 are the same transistor read from two doors.',
          ],
          answer: 'β = 49 exactly; the base keeps 2 percent of I_E, the second rung of the base-fraction ladder.',
        },
        {
          q: 'α = 0.975. Find β and the percent of I_E the base keeps.',
          solution: [
            'Sol. The backward ledger: β = α/(1−α) = 0.975/0.025.',
            'So, β = 39 exactly — the register value for α = 0.975.',
            'Take the base share: 1 − 0.975 = 0.025, a 2.5 percent slice of the emitter stream.',
            'Check forward: α = β/(1+β) = 39/40 = 0.975, closing the loop both ways.',
            'Hence the smaller the base slice, the bigger the multiplier: 2.5 percent steers a 39-fold gain.',
          ],
          answer: 'β = 39 exactly; the base keeps 2.5 percent of I_E.',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style (JEE Main pattern): In a common-emitter stage the base current wiggles upward. State what happens at the collector terminal and give the register phase shift between input and output.',
          solution: [
            'Sol. Follow the chain: base current up drives collector current up β times harder.',
            'Take the collector loop: the bigger current drops more voltage across the collector resistor.',
            'So, the collector terminal itself falls — the output swings down while the input swings up.',
            'Check the register: that is the 180° phase inversion, unique to the CE seat; CB and CC stay at 0°.',
            'Hence the CE output is the mirror image of its input: up becomes down, half a cycle behind.',
          ],
          answer: 'The collector voltage swings down as the base current swings up — the 180° phase inversion of the CE seat.',
        },
        {
          q: 'Name the common-collector seat\'s full register: voltage gain, phase behavior, input resistance and output resistance. What other name does the seat go by?',
          solution: [
            'Sol. The CC seat takes the signal in at the base and hands it out at the emitter.',
            'Take the voltage bookkeeping: the output follows the input, so the voltage gain sits at about 1, with no phase flip.',
            'Take the impedance registers: input about 750 kΩ (high), output about 50 Ω (low).',
            'Check the name: a stage whose output follows the input is called an emitter follower, and its current gain is 1 + β.',
            'Hence the register reads: gain near 1, no inversion, 750 kΩ in, 50 Ω out — the buffer.',
          ],
          answer: 'CC: voltage gain about 1, no phase inversion, input about 750 kΩ, output about 50 Ω — the emitter follower, or buffer.',
        },
        {
          q: 'The CB seat\'s current gain is α < 1. Why do designers still use it, and where does the seat\'s gain actually live?',
          solution: [
            'Sol. Current is not the only currency in an amplifier; voltage is the other.',
            'Take the registers: the CB input resistance is low (the emitter is a wide-open door) and the output resistance is high.',
            'So, the seat turns a modest input current into a big output voltage swing — the voltage gain lives at that door-to-door conversion.',
            'Check the phase: no inversion, 0°, and the seat is comfortable at high frequencies.',
            'Hence CB pays current (α < 1) to buy voltage: it is the voltage-gain seat, not the current-gain seat.',
          ],
          answer: 'CB trades current gain (α < 1) for voltage gain: low input resistance, high output resistance, no phase flip.',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'State the CE impedance register and compute how many times the output resistance exceeds the input resistance.',
          solution: [
            'Sol. The CE registers: input about 1 kΩ, output about 50 kΩ.',
            'Take the ratio: 50 kΩ ÷ 1 kΩ = 50.',
            'So, the output door resists 50 times more than the input door.',
            'Check the meaning: a moderate input admits the signal easily; a high output hands the amplified swing on like a stiff source.',
            'Hence the CE ladder runs 1 kΩ to 50 kΩ, a 50-fold step upward.',
          ],
          answer: 'CE: about 1 kΩ in, about 50 kΩ out — the output exceeds the input 50-fold.',
        },
        {
          q: 'exam-style (NEET pattern): Give the CC impedance registers and compute the ladder ratio — how many times bigger is the input resistance than the output resistance? What job does that asymmetry do?',
          solution: [
            'Sol. The CC registers: input about 750 kΩ, output about 50 Ω.',
            'Take the ratio: 750000 ÷ 50 = 15000.',
            'So, the input door resists 15000 times more than the output door.',
            'Check the job: a huge input barely loads the source; a tiny output drives a heavy load without sagging.',
            'Hence the 15000 to 1 ladder is the buffer\'s whole reason to exist: high in, low out, waveform unchanged.',
          ],
          answer: 'CC: about 750 kΩ in and about 50 Ω out — a 15000 to 1 ladder that bridges a big resistance into a small one.',
          figures: [{ caption: 'The CC ladder on one log ruler: the 750 kΩ input door against the 50 Ω output door — 15000 to 1.', svg: m7EfigS2 }],
        },
        {
          q: 'exam-style (board pattern): A chain must (i) couple a high-resistance source into the circuit with almost no loss and (ii) later deliver real power to a low-resistance speaker. Which seats do you assign to the two jobs, with reasons?',
          solution: [
            'Sol. Split the two jobs: one is about matching doors, the other about raw gain.',
            'Take job (i): the source is high resistance, so the seat it meets must be higher still — the CC seat\'s 750 kΩ input barely loads it, and its 50 Ω output carries the signal on.',
            'Take job (ii): the speaker needs power, and only the CE seat pairs a large current gain (β) with a large voltage gain for the highest power gain of the three.',
            'So, the plan reads: CC buffer at the front, CE workhorse in the middle.',
            'Check the trap: putting CE first would load the source through its 1 kΩ door and lose most of the signal.',
            'Hence buffer first with CC, amplify with CE — the seats divide the labor.',
          ],
          answer: 'CC (the buffer: 750 kΩ in, 50 Ω out) for the matching job; CE (the highest power gain) for driving the speaker.',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style (JEE Main pattern): A superbeta transistor claims β = 10⁶. Compute α to six decimal places. Does any β, however large, ever deliver α ≥ 1? What does that settle about current gain in the CB seat?',
          solution: [
            'Sol. Apply the forward ledger: α = β/(1+β) = 10⁶/(10⁶ + 1).',
            'So, α = 0.999999 to six decimals — closer to 1 than any register above, yet still below it.',
            'Take the ceiling: 1+β is always bigger than β, so the fraction stays under 1 for every positive β, without exception.',
            'Check the gap: 1 − α = 1/(1+β) = 10⁻⁶ here — a millionth of headroom that no β can close.',
            'Hence no β ever delivers α ≥ 1: the CB seat has no current gain, by arithmetic rather than by engineering.',
          ],
          answer: 'α = 0.999999 at β = 10⁶; α < 1 for every β (the gap is 1/(1+β)), so the CB seat never amplifies current.',
        },
        {
          q: 'exam-style (NEET pattern): Rank the three configurations by power gain and name the register that settles each row.',
          solution: [
            'Sol. Power gain is voltage gain times current gain, so read both columns for each seat.',
            'Take CE: current gain β (about 100 typical) and a large voltage gain — the only seat with both, so the highest power gain.',
            'Take CB: voltage gain large but current gain α < 1 — the product is capped, and the seat wins its keep in voltage at speed.',
            'Take CC: current gain 1 + β (the largest) but voltage gain about 1 — the product again caps below CE.',
            'So, the ranking reads: CE first, CB and CC behind it, each for its own trade.',
            'Hence CE is the workhorse, CB the voltage seat, CC the buffer — one table, three trades.',
          ],
          answer: 'CE has the highest power gain (large β and large voltage gain); CB trades current (α < 1), CC trades voltage (gain about 1).',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research: derive β = α/(1−α) from the identity I_E = I_B + I_C together with the definitions α = I_C/I_E and β = I_C/I_B, then verify it at α = 0.99.',
          solution: [
            'Sol. Write the identity once: I_E = I_B + I_C — the emitter carries what the base keeps and the collector gathers.',
            'Take the definitions turned around: I_E = I_C/α and I_B = I_C/β.',
            'So, the identity becomes I_C/α = I_C/β + I_C; divide through by I_C: 1/α = 1/β + 1.',
            'Now, solve for β: 1/β = 1/α − 1 = (1−α)/α, so β = α/(1−α).',
            'Check the twin: solving the same equation for α gives α = β/(1+β), the forward ledger.',
            'Hence at α = 0.99: β = 0.99/0.01 = 99 exactly, the register.',
          ],
          answer: 'β = α/(1−α) (twin α = β/(1+β)); at α = 0.99 it gives β = 99 exactly.',
        },
        {
          q: 'Research: why does the CE seat invert? Follow one upward wiggle of base current through the collector loop, and use the register V_CC = 10 V with R_C = 1 kΩ to size the swing when I_C rises by 1 mA.',
          solution: [
            'Sol. The collector loop is a seesaw: the rail V_CC = 10 V pushes current down through R_C = 1 kΩ to the collector.',
            'Take the wiggle: base current rises, so collector current rises β fold — at β = 100 a 10 µA base wiggle lifts I_C by 1 mA.',
            'So, the drop across R_C grows: an extra 1 mA through 1 kΩ is an extra 1 V of drop.',
            'But the collector voltage is what remains after the drop: V_C = 10 V − I_C × 1 kΩ, so each extra milliampere pushes the collector 1 V lower.',
            'Check the direction: input up, drop up, output down — the 180° inversion is bookkeeping, not magic.',
            'Hence the CE seat inverts because the output is read at the bottom of a resistor whose drop grows whenever the input grows.',
          ],
          answer: 'Base current up, collector current up, the drop across R_C up, collector voltage down (1 mA × 1 kΩ = 1 V per step) — the 180° flip.',
          figures: [{ caption: 'One wiggle through the CE seat: base current up, collector voltage down below the dashed rail — the 180° flip as bookkeeping.', svg: m7EfigS3 }],
        },
      ] },
    ] },
  ],
}
export { lessonMod7E }
