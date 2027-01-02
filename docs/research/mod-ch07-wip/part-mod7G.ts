import type { Lesson, Block } from '../../../src/data/library/types'

/**
 * SEAT G — lesson 7.7 "Special Purpose Diodes" (id mod-special-purpose-diodes,
 * export lessonMod7G). EXAM-GAP LANE RUN 67 whole-chapter swarm, modern-physics
 * ch.7 'Semiconductor Devices', part file for the orchestrator to assemble
 * into ch-07.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch07-wip/GROUND.md
 * (the census of pin_check_mod7.py, 139/139 GREEN pre-prose) and recomputed by
 * docs/research/mod-ch07-wip/v-mod7G.ts (TOTAL: 51 pass, 0 fail) — the engine
 * wins over prose. The SEAT G register: the Zener series-resistor ledgers —
 * V_in = 12 V, V_z = 6.2 V at I_z = 20 mA gives R_s = 290 Ω (spare 5.8 V;
 * Zener bill 0.124 W, resistor bill 0.116 W, supply bill 0.24 W) and
 * V_z = 5.1 V gives R_s = 345 Ω (spare 6.9 V, bill 0.102 W); the load keeps
 * V_z (load grabs 10 mA, keeper keeps 10 mA); the sag case 12 → 11 V leaves
 * 16.55 mA with the output unmoved, the surge case 12 → 13 V on the 5.1 V rig
 * leaves 22.9 mA, output still parked; breakdown named qualitatively
 * (tunneling below about 5 V, avalanche above); the LED energy register
 * E(eV) = 1240/λ(nm) — red 660 nm → 1.8788 eV (3.01017e-19 J fresh), green
 * 550 → 2.2545 (a 1.2000 ratio, 20 percent over red), blue 470 → 2.6383
 * (ratio 1.4042553, about 1.40 × red), IR GaAs 940 → 1.3191; the red knee
 * ~1.9 V, whose wavelength read 1240/1.9 = 652.63 nm sits near 660; the
 * 1240 register is the rounding of hc/e = 1239.8419843 eV·nm, up 0.0127
 * percent (fresh 0.012745); photon heat scraps against the 7.1 Si gap
 * 1.12 eV: red 0.7588 eV, blue 1.5183 eV; the solar cell: forward-biased
 * generator with no bias supply, Si V_oc register ~0.62 V, and the series
 * ladder 0.62/1.24/1.86/2.48 V against the 1.9 V red knee (three cells
 * short, four clear); the photodiode: reverse-biased reader; the varactor:
 * reverse bias widens the depletion gap (7.2 register 0.42378 µm) so
 * capacitance falls; the 7.3 callbacks V_dc = 2/π = 0.6366197723 V_m
 * (register 0.63662) with ripple 0.48 full-wave and 1.21 half-wave.
 * Constants: e = 1.602176634e-19 C, h = 6.62607015e-34 J·s, c = 2.99792458e8
 * m/s (all exact).
 *
 * Quiz key [4,1,3,4,2] (probed FREE against the live shipped library).
 * Prerequisites: mod-pn-junction, mod-current-gains-in-a-transistor (both
 * WRITTEN). Sources: openstax-up3-semiconductors, jee-main-2026-syllabus,
 * neet-2026-syllabus, codata-2018.
 * STUDY-NEVER-REPRODUCE: every figure, quiz item and exercise below is OUR
 * OWN engine-checked arithmetic on OUR OWN values; the OpenStax ground and
 * the history registers are absorbed and named, never copied.
 */

/* ------------------------------------------------------------------ */
/* seat G palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the COMMON_SPEC vivid table)          */
/* ------------------------------------------------------------------ */
const m7Gpal = {
  ink: '#1c1917', // primary text — warm ink
  mid: '#65a30d', // bright lime — values, second-level labels
  green: '#16a34a', // structure strokes — boxes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, photons
  red: '#dc2626', // breakdown, warnings, the red LED rung
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const m7Gfont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m7Gr = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m7G SVG helpers (plain text only — no $, no TeX, minus is U+2212)   */
/* ------------------------------------------------------------------ */
const m7Gsvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m7Gtxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m7Gpal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${m7Gpal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m7Gr(x)}" y="${m7Gr(y)}" font-family="${m7Gfont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m7Gline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m7Gpal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m7Gr(x1)}" y1="${m7Gr(y1)}" x2="${m7Gr(x2)}" y2="${m7Gr(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Gdot = (x: number, y: number, color = m7Gpal.ink, r = 4): string =>
  `<circle cx="${m7Gr(x)}" cy="${m7Gr(y)}" r="${r}" fill="${color}"/>`

const m7Grect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rx = 6): string =>
  `<rect x="${m7Gr(x)}" y="${m7Gr(y)}" width="${m7Gr(w)}" height="${m7Gr(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${rx ? ` rx="${rx}"` : ''}/>`

const m7Gpoly = (pts: string[], color: string, w = 2.4, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m7Garrow = (x1: number, y1: number, x2: number, y2: number, color = m7Gpal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 10, by = y2 - uy * 10
  const px = -uy, py = ux
  return m7Gline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m7Gr(x2)},${m7Gr(y2)} ${m7Gr(bx + px * 4.2)},${m7Gr(by + py * 4.2)} ${m7Gr(bx - px * 4.2)},${m7Gr(by - py * 4.2)}" fill="${color}"/>`
}

/* the horizontal diode symbol: anode left, cathode right, current → */
const m7GdiodeH = (cx: number, cy: number, s: number, color: string, zener = false): string => {
  const tri = `<polygon points="${m7Gr(cx - s)},${m7Gr(cy - 0.9 * s)} ${m7Gr(cx - s)},${m7Gr(cy + 0.9 * s)} ${m7Gr(cx + 0.7 * s)},${m7Gr(cy)}" fill="${color}" stroke="${color}" stroke-width="1.6"/>`
  const bar = m7Gline(cx + 0.7 * s, cy - 0.9 * s, cx + 0.7 * s, cy + 0.9 * s, color, 3)
  const bend = zener
    ? m7Gline(cx + 0.7 * s, cy - 0.9 * s, cx + 1.2 * s, cy - 0.55 * s, color, 3) +
      m7Gline(cx + 0.7 * s, cy + 0.9 * s, cx + 0.2 * s, cy + 0.55 * s, color, 3)
    : ''
  const wireL = m7Gline(cx - 1.7 * s, cy, cx - s, cy, color, 2.2)
  const wireR = m7Gline(cx + 0.7 * s, cy, cx + 1.7 * s, cy, color, 2.2)
  return wireL + tri + bar + bend + wireR
}

/* the vertical diode symbol: anode top, cathode bottom, current ↓ */
const m7GdiodeV = (cx: number, cy: number, s: number, color: string, zener = false): string => {
  const tri = `<polygon points="${m7Gr(cx - 0.9 * s)},${m7Gr(cy - s)} ${m7Gr(cx + 0.9 * s)},${m7Gr(cy - s)} ${m7Gr(cx)},${m7Gr(cy + 0.7 * s)}" fill="${color}" stroke="${color}" stroke-width="1.6"/>`
  const bar = m7Gline(cx - 0.9 * s, cy + 0.7 * s, cx + 0.9 * s, cy + 0.7 * s, color, 3)
  const bend = zener
    ? m7Gline(cx - 0.9 * s, cy + 0.7 * s, cx - 1.35 * s, cy + 1.2 * s, color, 3) +
      m7Gline(cx + 0.9 * s, cy + 0.7 * s, cx + 1.35 * s, cy + 1.2 * s, color, 3)
    : ''
  const wireT = m7Gline(cx, cy - 1.7 * s, cx, cy - s, color, 2.2)
  const wireB = m7Gline(cx, cy + 0.7 * s, cx, cy + 1.7 * s, color, 2.2)
  return wireT + tri + bar + bend + wireB
}

/* photon arrows: a small stack of orange arrows — in (to the junction) or out */
const m7Gphotons = (x1: number, y1: number, x2: number, y2: number, color = m7Gpal.orange): string =>
  m7Garrow(x1, y1, x2, y2, color, 2.4) +
  m7Garrow(x1 + 9, y1 - 11, x2 + 9, y2 - 11, color, 2.4)

/* battery: long line = +, short thick line = −, vertical wire through (x, y) */
const m7Gbat = (x: number, y: number): string =>
  m7Gline(x - 14, y - 6, x + 14, y - 6, m7Gpal.ink, 2.2) +
  m7Gline(x - 7, y + 4, x + 7, y + 4, m7Gpal.ink, 4) +
  m7Gline(x, y - 26, x, y - 6, m7Gpal.ink, 2.2) +
  m7Gline(x, y + 4, x, y + 26, m7Gpal.ink, 2.2)

/* resistor as a boxed part with the value printed inside */
const m7Gres = (x: number, y: number, w: number, h: number, label: string, color = m7Gpal.amber): string =>
  m7Grect(x, y, w, h, m7Gpal.panel2, color, 2) +
  m7Gtxt(x + w / 2, y + h / 2 + 4, label, 12, m7Gpal.ink)

/* ------------------------------------------------------------------ */
/* body figure F1 — the family portrait: one door, four jobs           */
/* ------------------------------------------------------------------ */
const m7Gfig1 = (): string => {
  const panels = [
    { x: 14, name: 'the Zener', fill: m7Gpal.panel, stroke: m7Gpal.green, zener: true, phIn: false, phOut: false, l1: 'reverse biased', l2: 'holds Vz steady', job: 'the voltage keeper' },
    { x: 199, name: 'the LED', fill: m7Gpal.panel2, stroke: m7Gpal.orange, zener: false, phIn: false, phOut: true, l1: 'forward biased', l2: 'current becomes light', job: 'the light maker' },
    { x: 384, name: 'the photodiode', fill: m7Gpal.panel2, stroke: m7Gpal.teal, zener: false, phIn: true, phOut: false, l1: 'reverse biased', l2: 'light becomes current', job: 'the light reader' },
    { x: 569, name: 'the solar cell', fill: m7Gpal.panel, stroke: m7Gpal.amber, zener: false, phIn: true, phOut: false, l1: 'forward biased', l2: 'light becomes power', job: 'the power plant' },
  ]
  const body: string[] = [m7Gtxt(370, 24, 'one junction, four jobs — the symbol tells you which', 14, m7Gpal.greenInk, 'middle', '700')]
  for (const p of panels) {
    const cx = p.x + 87
    body.push(m7Grect(p.x, 40, 174, 250, p.fill, p.stroke, 2))
    body.push(m7Gtxt(cx, 66, p.name, 14.5, m7Gpal.greenInk, 'middle', '700'))
    body.push(m7Gtxt(cx, 84, p.job, 12, m7Gpal.tealInk, 'middle', '600'))
    const sym = m7GdiodeH(cx - 8, 140, 17, p.stroke, p.zener)
    if (p.phOut) {
      body.push(m7Gphotons(cx + 26, 118, cx + 62, 84))
      body.push(m7Gphotons(cx + 26, 148, cx + 62, 114))
    }
    if (p.phIn) {
      body.push(m7Gphotons(cx - 58, 96, cx - 26, 124))
      body.push(m7Gphotons(cx - 58, 124, cx - 26, 152))
    }
    body.push(sym)
    body.push(m7Gtxt(cx, 196, p.l1, 12, m7Gpal.ink, 'middle', '700'))
    body.push(m7Gtxt(cx, 214, p.l2, 11.5, m7Gpal.ink, 'middle', '600'))
    body.push(m7Gtxt(cx, 244, p.zener ? 'the bent bar marks the keeper' : (p.phOut ? 'arrows leave: light exits' : 'arrows arrive: light enters'), 11, m7Gpal.tealInk, 'middle', '600'))
    body.push(m7Gtxt(cx, 262, 'same door, new job', 11, m7Gpal.amber, 'middle', '600'))
  }
  return m7Gsvg(752, 310, 'the diode family portrait: the Zener keeper, the LED light maker, the photodiode light reader and the solar cell power plant, drawn as four symbol panels', body)
}

/* ------------------------------------------------------------------ */
/* body figure F2 — the Zener V-I curve: whisper, cliff, shelf         */
/* ------------------------------------------------------------------ */
const m7Gfig2 = (): string => {
  const X = (v: number): number => 370 + v * 40   // V → px
  const Y = (i: number): number => 220 - i * 6    // mA → px
  const body: string[] = []
  // faint gridlines
  for (const v of [-8, -6, -4, -2, 0, 2]) body.push(m7Gline(X(v), 30, X(v), 410, m7Gpal.grid, 1.2, '4 7'))
  for (const i of [-30, -20, -10, 10, 20, 30]) body.push(m7Gline(40, Y(i), 460, Y(i), m7Gpal.grid, 1.2, '4 7'))
  // axes
  body.push(m7Garrow(46, 220, 472, 220, m7Gpal.ink, 2.4))
  body.push(m7Garrow(370, 414, 370, 34, m7Gpal.ink, 2.4))
  body.push(m7Gtxt(468, 240, 'V (volts)', 12.5, m7Gpal.ink, 'end', '700'))
  body.push(m7Gtxt(384, 46, 'I (mA)', 12.5, m7Gpal.ink, 'start', '700'))
  // forward branch: knee at 0.7 V
  body.push(m7Gpoly(['370,220', '386,214', '394,196', '398,160', '402,112', '406,64'], m7Gpal.green, 3))
  body.push(m7Gdot(X(0.7), Y(10), m7Gpal.green, 3.5))
  body.push(m7Gtxt(X(0.7), 246, '0.7 V', 11.5, m7Gpal.greenInk, 'middle', '700'))
  body.push(m7Gtxt(430, 120, 'forward: the door opens', 11.5, m7Gpal.greenInk, 'middle', '600'))
  // reverse branch: whisper then the cliff at −6.2 V
  body.push(m7Gpoly(['350,221', '250,222', '160,223', '138,224', '124,250', '120,340', '117,396'], m7Gpal.red, 3))
  body.push(m7Gdot(120, 340, m7Gpal.red, 4.5))
  body.push(m7Gline(120, 340, 120, 220, m7Gpal.red, 1.6, '5 5'))
  body.push(m7Gtxt(120, 246, '−6.2 V', 11.5, m7Gpal.red, 'middle', '700'))
  body.push(m7Gtxt(240, 180, 'reverse: a whisper flows', 11.5, m7Gpal.tealInk, 'middle', '600'))
  body.push(m7Gtxt(214, 330, 'breakdown: the cliff at Vz', 12, m7Gpal.red, 'middle', '700'))
  body.push(m7Gtxt(228, 356, 'the keeper zone', 11.5, m7Gpal.red, 'middle', '600'))
  body.push(m7Gtxt(150, 384, 'operating point: 20 mA parked on the cliff edge', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(255, 430, 'the sharp knee IS the feature: voltage stays, current swings', 12, m7Gpal.greenInk, 'middle', '700'))
  return m7Gsvg(500, 450, 'the Zener V-I curve: forward knee at 0.7 volts, reverse whisper, then a sharp breakdown cliff at minus 6.2 volts where 20 milliamperes of keeper current parks', body)
}

/* ------------------------------------------------------------------ */
/* body figure F3 — the LED color-energy ladder                        */
/* ------------------------------------------------------------------ */
const m7Gfig3 = (): string => {
  const base = 330
  const bars = [
    { cx: 150, eV: 1.3191, h: 125, fill: m7Gpal.amber, name: 'IR 940 nm', job: 'the remote beam' },
    { cx: 320, eV: 1.8788, h: 178, fill: m7Gpal.red, name: 'red 660 nm', job: 'the classic light' },
    { cx: 490, eV: 2.2545, h: 214, fill: m7Gpal.green, name: 'green 550 nm', job: 'screens and panels' },
    { cx: 660, eV: 2.6383, h: 251, fill: m7Gpal.tealInk, name: 'blue 470 nm', job: 'the white mix' },
  ]
  const body: string[] = [
    m7Gtxt(370, 26, 'the LED ladder: shorter wavelength, fatter energy packets', 14, m7Gpal.greenInk, 'middle', '700'),
    m7Gline(60, 140, 60, base, m7Gpal.ink, 2.2),
    m7Garrow(60, 140, 60, 116, m7Gpal.ink, 2.2),
    m7Gtxt(66, 106, 'photon energy (eV)', 12, m7Gpal.ink, 'start', '700'),
    m7Gline(60, base, 712, base, m7Gpal.ink, 2.4),
    m7Gline(60, base - 95, 712, base - 95, m7Gpal.grid, 1.2, '4 7'),
    m7Gtxt(54, base - 91, '1', 11, m7Gpal.tealInk, 'end', '600'),
    m7Gline(60, base - 190, 712, base - 190, m7Gpal.grid, 1.2, '4 7'),
    m7Gtxt(54, base - 186, '2', 11, m7Gpal.tealInk, 'end', '600'),
  ]
  for (const b of bars) {
    body.push(m7Grect(b.cx - 42, base - b.h, 84, b.h, b.fill, b.fill, 1.2, 4))
    body.push(m7Gtxt(b.cx, base - b.h - 10, `${b.eV.toFixed(4)} eV`, 13, m7Gpal.orange, 'middle', '700'))
    body.push(m7Gtxt(b.cx, base + 20, b.name, 12.5, m7Gpal.ink, 'middle', '700'))
    body.push(m7Gtxt(b.cx, base + 38, b.job, 11, m7Gpal.tealInk, 'middle', '600'))
  }
  body.push(m7Gtxt(370, 386, 'the knee voltage of each LED ≈ its photon energy in eV — the fee is the packet', 12, m7Gpal.greenInk, 'middle', '700'))
  return m7Gsvg(740, 396, 'the LED color energy ladder: infrared 940 nm at 1.3191 eV, red 660 nm at 1.8788 eV, green 550 nm at 2.2545 eV, blue 470 nm at 2.6383 eV, drawn as rising bars', body)
}

/* ------------------------------------------------------------------ */
/* body figure F4 — the photodiode reader vs the solar cell generator  */
/* ------------------------------------------------------------------ */
const m7Gfig4 = (): string => {
  const body: string[] = [
    m7Gtxt(370, 24, 'same junction, opposite wiring: the reader buys its bias, the generator makes its own', 13.5, m7Gpal.greenInk, 'middle', '700'),
    m7Grect(12, 40, 348, 252, m7Gpal.panel, m7Gpal.teal, 2),
    m7Grect(380, 40, 348, 252, m7Gpal.panel2, m7Gpal.amber, 2),
    m7Gtxt(186, 66, 'the photodiode — light reader', 14, m7Gpal.tealInk, 'middle', '700'),
    m7Gtxt(554, 66, 'the solar cell — power plant', 14, m7Gpal.amber, 'middle', '700'),
  ]
  // left: photodiode, reverse battery on the left wire
  body.push(m7Gline(40, 170, 76, 170, m7Gpal.ink, 2.2))
  body.push(m7Gbat(90, 170))
  body.push(m7Gline(104, 170, 122, 170, m7Gpal.ink, 2.2))
  body.push(m7GdiodeH(160, 170, 16, m7Gpal.teal))
  body.push(m7Gline(198, 170, 330, 170, m7Gpal.ink, 2.2))
  body.push(m7Gphotons(120, 96, 152, 138))
  body.push(m7Gtxt(150, 108, 'light in', 11.5, m7Gpal.orange, 'start', '700'))
  body.push(m7Gtxt(96, 206, 'reverse bias battery', 11.5, m7Gpal.ink, 'middle', '700'))
  body.push(m7Gtxt(186, 236, 'wired in reverse: a wide, swept', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(186, 254, 'waiting room counts each pair', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(186, 276, 'you supply the bias, light supplies the carriers', 11, m7Gpal.tealInk, 'middle', '600'))
  // right: solar cell, no battery, a load box
  body.push(m7Gline(410, 170, 514, 170, m7Gpal.ink, 2.2))
  body.push(m7GdiodeH(552, 170, 16, m7Gpal.amber))
  body.push(m7Gline(590, 170, 608, 170, m7Gpal.ink, 2.2))
  body.push(m7Gres(608, 152, 62, 36, 'lamp'))
  body.push(m7Gline(670, 170, 700, 170, m7Gpal.ink, 2.2))
  body.push(m7Gline(700, 170, 700, 258, m7Gpal.ink, 2.2))
  body.push(m7Gline(410, 258, 700, 258, m7Gpal.ink, 2.2))
  body.push(m7Gline(410, 258, 410, 170, m7Gpal.ink, 2.2))
  body.push(m7Gphotons(486, 96, 518, 138))
  body.push(m7Gtxt(516, 108, 'light in', 11.5, m7Gpal.orange, 'start', '700'))
  body.push(m7Gtxt(554, 206, 'NO bias supply anywhere', 11.5, m7Gpal.ink, 'middle', '700'))
  body.push(m7Gtxt(554, 236, 'light drags its own junction', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(554, 254, 'forward and pumps the load', 11.5, m7Gpal.ink, 'middle', '600'))
  body.push(m7Gtxt(554, 276, 'silicon open circuit voltage ≈ 0.62 V', 11, m7Gpal.amber, 'middle', '600'))
  return m7Gsvg(740, 306, 'the photodiode wired in reverse with a bias battery as the light reader, beside the solar cell with no battery at all as the forward biased generator feeding a lamp', body)
}

/* ------------------------------------------------------------------ */
/* solution figure S1 — the 290 Ω regulator rig (exercise L2 #1)       */
/* ------------------------------------------------------------------ */
const m7Gsfig1 = (): string => {
  const body: string[] = [
    m7Gtxt(320, 26, 'the register rig: 12 V in, Rs pays the spare, the keeper parks on its knee', 13, m7Gpal.greenInk, 'middle', '700'),
    // top rail with the series resistor
    m7Gline(84, 70, 150, 70, m7Gpal.ink, 2.2),
    m7Gres(150, 52, 130, 36, 'Rs = 290 Ω'),
    m7Gline(280, 70, 470, 70, m7Gpal.ink, 2.2),
    m7Garrow(300, 56, 380, 56, m7Gpal.orange, 2.4),
    m7Gtxt(340, 44, 'I = 20 mA', 12, m7Gpal.orange, 'middle', '700'),
    // right rail down, the Zener across the output
    m7Gline(470, 70, 470, 116, m7Gpal.ink, 2.2),
    m7Gline(470, 214, 470, 258, m7Gpal.ink, 2.2),
    m7GdiodeV(470, 166, 17, m7Gpal.red, true),
    m7Gtxt(516, 130, 'Vz = 6.2 V', 12.5, m7Gpal.red, 'start', '700'),
    m7Gtxt(516, 148, 'reverse biased', 11.5, m7Gpal.ink, 'start', '600'),
    m7Gtxt(516, 166, 'the keeper', 11.5, m7Gpal.ink, 'start', '600'),
    // the load branch (open in this ledger) + output label
    m7Gline(470, 150, 560, 150, m7Gpal.ink, 2.2, '5 5'),
    m7Gtxt(566, 154, 'output: 6.2 V steady', 12, m7Gpal.greenInk, 'start', '700'),
    // bottom rail back to the battery
    m7Gline(84, 258, 470, 258, m7Gpal.ink, 2.2),
    m7Gline(84, 70, 84, 130, m7Gpal.ink, 2.2),
    m7Gbat(84, 170),
    m7Gtxt(84, 216, '+ 12 V', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gline(84, 196, 84, 258, m7Gpal.ink, 2.2),
    m7Gtxt(320, 292, '5.8 V of the 12 V is spare — Rs swallows it at 20 mA', 12, m7Gpal.tealInk, 'middle', '700'),
  ]
  return m7Gsvg(660, 312, 'a 12 volt supply feeding a 290 ohm series resistor into a 6.2 volt Zener in reverse bias with 20 milliamperes of keeper current and a 6.2 volt output', body)
}

/* ------------------------------------------------------------------ */
/* solution figure S2 — ripple in, flat Vz out (exercise L5 #2)        */
/* ------------------------------------------------------------------ */
const m7Gsfig2 = (): string => {
  const wave: string[] = []
  for (let i = 0; i <= 24; i++) {
    const x = 60 + i * 22
    const y = 92 - 22 * Math.sin((i * Math.PI) / 6)
    wave.push(`${m7Gr(x)},${m7Gr(y)}`)
  }
  const body: string[] = [
    m7Gtxt(320, 26, 'one stage apart: the rectifier hands over humps, the Zener hands over a shelf', 13, m7Gpal.greenInk, 'middle', '700'),
    m7Gtxt(70, 56, 'the 7.3 rectifier output: ripple 0.48 rides every hump (the half wave was 1.21)', 11.5, m7Gpal.tealInk, 'start', '600'),
    m7Gpoly(wave, m7Gpal.amber, 2.8),
    m7Gline(60, 92, 588, 92, m7Gpal.amber, 1.6, '5 5'),
    m7Gtxt(600, 96, 'Vdc = 0.63662 Vm', 11.5, m7Gpal.amber, 'start', '700'),
    m7Garrow(300, 130, 300, 176, m7Gpal.green, 3),
    m7Gtxt(316, 158, 'through the Zener stage', 12, m7Gpal.greenInk, 'start', '700'),
    m7Gline(60, 232, 588, 232, m7Gpal.red, 3),
    m7Gtxt(70, 210, 'the Zener output: flat at Vz — the humps are eaten as keeper current', 11.5, m7Gpal.red, 'start', '600'),
    m7Gtxt(600, 236, 'Vz', 12.5, m7Gpal.red, 'start', '700'),
    m7Gtxt(320, 286, 'ripple 0.48 in, a flat line out: the cliff edge is the shelf the load stands on', 12, m7Gpal.tealInk, 'middle', '700'),
  ]
  return m7Gsvg(740, 304, 'the wavy full wave rectifier output with 0.48 ripple above, and below it the flat Zener regulated line held at Vz', body)
}

/* ------------------------------------------------------------------ */
/* solution figure S3 — the hc bridge to 1240 (exercise L6 #1)         */
/* ------------------------------------------------------------------ */
const m7Gsfig3 = (): string => {
  const body: string[] = [
    m7Gtxt(360, 26, 'the bridge from constants to the register, three hops', 13, m7Gpal.greenInk, 'middle', '700'),
    m7Grect(18, 70, 196, 96, m7Gpal.panel, m7Gpal.teal, 2),
    m7Gtxt(116, 100, '1. multiply h by c', 12, m7Gpal.tealInk, 'middle', '700'),
    m7Gtxt(116, 124, 'hc = 1.9864 × 10⁻²⁵', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gtxt(116, 146, 'in J·m per photon', 11.5, m7Gpal.ink, 'middle', '600'),
    m7Garrow(222, 118, 262, 118, m7Gpal.orange, 2.6),
    m7Grect(266, 70, 196, 96, m7Gpal.panel2, m7Gpal.amber, 2),
    m7Gtxt(364, 100, '2. divide by e, count nm', 12, m7Gpal.amber, 'middle', '700'),
    m7Gtxt(364, 124, 'hc/e = 1239.8419843', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gtxt(364, 146, 'in eV·nm', 11.5, m7Gpal.ink, 'middle', '600'),
    m7Garrow(470, 118, 510, 118, m7Gpal.orange, 2.6),
    m7Grect(514, 70, 208, 96, m7Gpal.panel, m7Gpal.green, 2),
    m7Gtxt(618, 100, '3. the register rounds', 12, m7Gpal.greenInk, 'middle', '700'),
    m7Gtxt(618, 124, 'E(eV) = 1240/λ(nm)', 12.5, m7Gpal.ink, 'middle', '700'),
    m7Gtxt(618, 146, 'up about 0.0127 percent', 11.5, m7Gpal.ink, 'middle', '600'),
    m7Gtxt(360, 226, 'and the ladder reads true: 660 → 1.8788, 550 → 2.2545, 470 → 2.6383, 940 → 1.3191', 12, m7Gpal.tealInk, 'middle', '700'),
    m7Gtxt(360, 254, 'four rungs, one bridge, no invented digit', 11.5, m7Gpal.amber, 'middle', '600'),
  ]
  return m7Gsvg(740, 286, 'three box bridge from hc equals 1.9864 times ten to the minus 25 joule metres, through dividing by the electron charge to 1239.8419843 electron volt nanometres, to the rounded 1240 register', body)
}

/* ------------------------------------------------------------------ */
/* BLOCKS A — the family portrait + the Zener section                  */
/* ------------------------------------------------------------------ */
const m7GblocksA: Block[] = [
  { kind: 'heading', text: 'One door, four jobs — the special purpose family' },
  { kind: 'para', text: 'Your house has one front door, yet it hosts many jobs. The mail carrier comes through it to deliver. A friend comes through it to play. A pizza arrives through it to be eaten. Nobody builds a new door for each guest. The p-n junction you met in 7.2 is exactly that door — one little sandwich of doped silicon, one built-in field, one junction. This lesson watches the same door do four different jobs, and each job gets its own name: the Zener, the LED, the photodiode, and the solar cell, with the varactor waiting quietly in the tuning shelf.' },
  { kind: 'para', text: 'Here is the plan in one breath. The Zener is the voltage keeper: run it in reverse, past breakdown, and it holds the output steady. The LED is the light maker: run it forward, and every electron that crosses pays for a packet of light. The photodiode is the light reader: run it in reverse and let light make the current. The solar cell is the power plant: give it light instead of a battery, and it drives your load by itself. Same junction, same physics — the only new decision is which way you wire it and how hard you dope it.' },
  { kind: 'figure', caption: 'The family portrait: four panels, one shared p-n junction. Arrows leaving mean light is made; arrows arriving mean light is read; the bent cathode bar is the Zener hook.', svg: m7Gfig1() },
  { kind: 'para', text: 'Read the portrait like a badge chart. The plain triangle-and-bar is the basic diode you already own. The Zener adds a bent bar at the cathode — the little Z-shaped hook that says "I work backwards on purpose". The LED and the photodiode both carry arrows: arrows leaving the junction mean the part makes light, arrows arriving mean the part eats light. The solar cell is the photodiode grown fat and generous — same symbol idea, opposite economics. Once you can read the arrows, you can identify every member of this family in a circuit diagram at a glance.' },
  { kind: 'para', text: 'Why does this lesson exist at all, when 7.3 already built rectifiers? Because a rectifier is the family\'s most boring member. It opens the door forward and slams it in reverse, and that is all. The exam register — JEE Main and NEET both — loves the other members, because each one turns bias from a nuisance into a feature. The questions are short: compute one resistor, read one energy, match one device to one bias. Two formulas carry nearly every mark, and we will earn both of them from the physics, not from memory.' },
  { kind: 'callout', tone: 'definition', title: 'Definition — the special purpose diode', text: 'A special purpose diode is said to be a p-n junction diode that is engineered — in its doping, its geometry and its operating bias — to perform one named job beyond simple rectification: the Zener regulates voltage in reverse breakdown, the LED emits light under forward bias, the photodiode detects light under reverse bias, and the solar cell generates power from light with no bias supply at all. In five-year-old words: it is the same door with a new job written on it — one door, and four name tags.' },
  { kind: 'para', text: 'Keep one thread in your pocket for the whole lesson: bias decides the job. Forward bias pushes carriers across. Reverse bias clears a wide empty zone and waits. Breakdown in reverse is usually a failure — except for the Zener, where it is the whole point. Light arriving can either be counted (the photodiode) or harvested (the solar cell). Every paragraph below is just this thread tied around one new member.' },

  { kind: 'heading', text: 'The Zener — the voltage keeper' },
  { kind: 'para', text: 'Picture a garden hose feeding a delicate sprinkler. The supply pressure wanders all day — the pump upstream grumbles, neighbors open their taps — but the sprinkler wants one steady pressure or it floods. So you fit a relief valve that opens at exactly the right pressure and dumps every extra drop. The Zener diode is that relief valve for voltage. A 12 V supply feeds a gadget that wants exactly 6.2 V; you fit a Zener across the gadget, and it quietly drinks whatever the supply has to spare.' },
  { kind: 'para', text: 'Formally: a Zener diode is said to be REGULATING if it operates in reverse bias at the breakdown knee, where the voltage across it stays pinned at $V_{Z}$ while large changes in current cost only tiny changes in voltage. In 7.2 the diode equation promised that reverse current would be a useless whisper of size $I_{0}$. The Zener engineers its doping so that the whisper becomes a controlled flood at a chosen voltage — and that flood is the feature. Textbooks name two breakdown registers, qualitatively: below about 5 V of Zener voltage, the field across the thin depletion layer is so fierce that electrons tunnel straight through the gap; above that, carriers smash into atoms and multiply in an avalanche relay. Both switch on steeply, which is why the knee is a cliff.' },
  { kind: 'para', text: 'And a cliff is a shelf. Look at the curve below: the forward side is the ordinary 0.7 V door from 7.2. The reverse side starts as a whisper, then plunges at $V_{Z}$. The operating point sits on the cliff edge, and the keeper current may wander up or down that cliff by tens of milliamps while the voltage across the junction barely moves. That is the whole business model: the load gets a steady $V_{Z}$, and the Zener quietly absorbs every wobble as current instead of voltage.' },
  { kind: 'figure', caption: 'The Zener V-I curve. Forward: the ordinary 0.7 V door. Reverse: a whisper, then the sharp cliff at Vz — with the operating point parked at 20 mA. Sharpness is not decoration; it is the regulation.', svg: m7Gfig2() },
  { kind: 'para', text: 'Now the bookkeeping. Between the supply and the keeper sits one humble series resistor, and it does the boring, noble work: it pays the difference between what the supply offers and what the load demands, and it sets how much current the whole rig drinks. Name the spare volts, hand them to Ohm, and the resistor value falls out. The derivation below is three lines of arithmetic that you will reuse for every Zener question the exam ever asks.' },
  { kind: 'derivation', title: 'The series-resistor ledger', statement: 'A supply $V_{in}$ feeds a load that must hold $V_{Z}$, with the Zener parked on its knee at keeper current $I_{Z}$. The series resistor $R_{s}$ must swallow the spare voltage while passing exactly the keeper current. Derive $R_{s}$, then plug the two register rigs: $V_{in} = 12$ V with $V_{Z} = 6.2$ V and with $V_{Z} = 5.1$ V, both at $I_{Z} = 20$ mA.', steps: [
    { label: 'Name the spare volts', formula: 'V_{Rs} = V_{in} - V_{Z}', explanation: 'The load holds Vz, so the resistor alone pays whatever is left between supply and load. At the 6.2 V rig that spare is 12 − 6.2 = 5.8 V; at the 5.1 V rig it is 12 − 5.1 = 6.9 V.' },
    { label: 'Ohm turns the spare volts into the current', formula: 'I_{Z} = \\frac{V_{Rs}}{R_{s}}', explanation: 'The same current runs through resistor and keeper — they sit in series. Choose the resistor so that this current is exactly the keeper current Iz the knee demands: 20 mA in our register.' },
    { label: 'Solve for the one unknown part', formula: 'R_{s} = \\frac{V_{in} - V_{Z}}{I_{Z}}', explanation: 'One algebraic flip and the design formula stands: spare volts over keeper amps. Every Zener regulator question is this one line wearing a costume.' },
    { label: 'Plug the two register rigs', formula: 'R_{s} = \\frac{12 - 6.2}{0.02\\ \\text{A}} = 290\\ \\Omega, \\qquad R_{s} = \\frac{12 - 5.1}{0.02\\ \\text{A}} = 345\\ \\Omega', explanation: 'The engine recomputes both: 5.8/0.02 = 290 Ω exactly, and 6.9/0.02 = 345 Ω exactly. The 5.1 V rig carries the bigger spare, so it needs the bigger resistor.' },
  ], result: '$R_{s} = (V_{in} - V_{Z})/I_{Z}$ — spare volts over keeper amps: 290 Ω for the 6.2 V keeper, 345 Ω for the 5.1 V keeper.' },
  { kind: 'example', title: 'The register rig: 12 V in, 6.2 V out, 20 mA on the knee', steps: [
    'The load wants 6.2 V; the supply offers 12 V; so the series resistor must swallow the spare 5.8 V — no other part will.',
    'The keeper current is pinned at 20 mA, so Ohm hands over Rs = 5.8/0.02 = 290 Ω — the register value, engine-checked.',
    'Now check the shelf: the operating point sits on the knee, so the load holds 6.2 V even while the current wanders a little either way.',
    'And the power bills: the Zener burns P = 6.2 × 0.02 = 0.124 W, the resistor burns 5.8 × 0.02 = 0.116 W, and together they make the supply pay 12 × 0.02 = 0.24 W — the ledger closes exactly.',
  ], answer: 'Rs = 290 Ω; output 6.2 V steady; the bills are 0.124 W in the Zener, 0.116 W in the resistor, 0.24 W from the supply' },
  { kind: 'para', text: 'The second register is the same recipe with a lower knee: keep the 12 V supply, ask for 5.1 V, and the spare grows to 6.9 V, so $R_{s} = 6.9/0.02 = 345$ Ω. Notice what did NOT change: the current. The keeper still drinks 20 mA; only the voltage split moved. And the Zener\'s own bill drops to 5.1 × 0.02 = 0.102 W, because a lower knee burns fewer watts at the same current. Two rigs, one formula, zero new ideas — that is the mark of a good ledger.' },
  { kind: 'para', text: 'Now watch the keeper work when the supply itself misbehaves. Let the input sag from 12 V to 11 V: the resistor now pays only 4.8 V, so the current falls to 4.8/290 = 16.55 mA — but the load still reads 6.2 V, because the operating point just slid a little way down the same cliff. Let the 5.1 V rig surge from 12 V to 13 V instead: the resistor pays 7.9 V and the current climbs to 7.9/345 = 22.9 mA, all of it INTO the Zener, while the output stays parked at 5.1 V. The current absorbs the news so the voltage does not have to.' },
  { kind: 'para', text: 'One more honest note before we leave the rig: the Zener does not erase ripple the way a magic box would. It clamps it. In 7.3 the capacitor filter left ripple riding on the dc; the Zener stage takes that wobbling output and eats the humps as keeper current, handing the load a flat knee voltage. We will quote the exact 7.3 registers in the exam corner — and in one exercise below, the two stages meet on the same graph.' },
  { kind: 'callout', tone: 'warn', title: 'The forward trap and the power bill', text: 'Two classic mark-losers. First, the trap: a Zener is wired in REVERSE for regulation — students who wire it forward get a plain 0.7 V diode and a very hot circuit. Second, the bill: the keeper burns real power, P = Vz × Iz — 0.124 W at the 6.2 V rig and 0.102 W at the 5.1 V rig. Pick a part comfortably above that rating, and remember the resistor burns its share too (0.116 W in the 290 Ω part). A ledger that forgets the resistor\'s bill is not a ledger.' },
]

/* ------------------------------------------------------------------ */
/* BLOCKS B — the LED, the photodiode + solar cell, the varactor,      */
/* the exam corner, terms, formula cards                               */
/* ------------------------------------------------------------------ */
const m7GblocksB: Block[] = [
  { kind: 'heading', text: 'The LED — the light maker' },
  { kind: 'para', text: 'Picture a toll booth on the junction bridge. Every electron that wants to cross must pay a toll, and the toll is not money — it is energy, paid in one exact packet. Pay less than the packet price and the gate stays shut: the LED sits dark. Pay the full price and the electron crosses, drops the packet into the junction, and the packet flies out as light. That packet is called a photon — the smallest possible piece of light — and its size is measured in electron volts, where one eV is the energy an electron gains crossing one volt. The LED is simply a p-n junction priced in photons.' },
  { kind: 'para', text: 'Formally: a light emitting diode is said to be EMITTING when forward bias drives electrons across the junction, and each recombination releases one photon whose energy equals the band gap of the material. The red LED register puts its turn-on knee near 1.9 V — and now you can see why: each red photon carries 1.8788 eV, so the electrons must arrive with about 1.9 volts worth of push before any crossing pays off. Under the knee, no crossing, no glow; over the knee, more current, more electrons, more light — but always the same color, because the packet size never changes.' },
  { kind: 'equation', latex: 'E_{\\text{ph}}(\\text{eV}) = \\frac{h c}{e\\,\\lambda} = \\frac{1240}{\\lambda(\\text{nm})}', note: 'the photon-energy register: divide 1240 by the wavelength in nanometres and the energy in eV falls out. The 1240 is the rounding of hc/e = 1239.8419843 eV·nm — up about 0.0127 percent, engine-checked.' },
  { kind: 'para', text: 'One number, one division, and the whole color ladder unfolds. Green light at 550 nm carries 1240/550 = 2.2545 eV — about 20 percent more than the red packet, because the wave is 110 nm shorter. Blue at 470 nm carries 1240/470 = 2.6383 eV, about 1.40 times the red packet and the fattest fee in the visible family. And the infrared beam of a TV remote, 940 nm from a gallium arsenide chip, carries just 1240/940 = 1.3191 eV — the thinnest packet in the family, and the one your eye cannot gather at all.' },
  { kind: 'table', caption: 'the LED register: one division per rung, all four engine-checked', head: ['rung', 'wavelength λ (nm)', 'photon energy E (eV)', 'where you meet it'], rows: [
    ['infrared (GaAs)', '940', '1.3191', 'TV remote beams, sensor gates'],
    ['red', '660', '1.8788', 'indicator lamps, the classic hobby LED'],
    ['green', '550', '2.2545', 'traffic lights, phone screens'],
    ['blue', '470', '2.6383', 'white LED mixes, Blu ray pickups'],
  ] },
  { kind: 'figure', caption: 'The LED ladder as bars: infrared, red, green, blue. Each bar height is the photon energy the register reads; each LED knee voltage sits near its own bar. Shorter wavelength, fatter packet.', svg: m7Gfig3() },
  { kind: 'para', text: 'The ladder explains a piece of history without any dates: blue LEDs arrived decades after red ones, because 2.6383 eV packets demand a much wider band gap crystal, and growing wide-gap crystals cleanly is genuinely hard. The knee voltage also gives you a party trick: read the knee, read the color. The red knee near 1.9 V converts back to a wavelength of 1240/1.9 = 652.63 nm — right next to the red rung at 660 nm. The fee in volts is the packet in electron volts; the two scales are the same story told twice.' },
  { kind: 'para', text: 'One honesty beat about size. The red packet is 1.8788 eV, which converts to 1.8788 × 1.602176634e-19 = about 3.01e-19 J. That is less than a billionth of a billionth of a billionth of a joule — a single packet would light nothing you could see. Brightness comes from crowds: a dim indicator streams roughly a quadrillion packets per second. The register works because the arithmetic is per packet, and the crowds are astronomically large.' },
  { kind: 'callout', tone: 'insight', title: 'One number runs the whole ladder', text: 'E(eV) = 1240/λ(nm) is the most reusable line in this lesson. It is not a magic constant: it is hc/e = 1239.8419843 eV·nm rounded to 1240, an error of about 0.0127 percent. Exams quote the register, so quote the register back — 1.8788, 2.2545, 2.6383, 1.3191 — and know that underneath it stands the exact photon law E = hc/λ with every constant exact.' },

  { kind: 'heading', text: 'The photodiode and the solar cell — the light reader and the power plant' },
  { kind: 'para', text: 'Two household gadgets, same morning. A video doorbell wakes the instant someone walks up, though it has no light switch. A garden lamp charges all day in the sun and glows all night, though nobody ever put a battery of bias in it. Both are our junction again — but now light is the main character. One member is built to COUNT light; the other is built to HARVEST it. The difference between them is a single wiring decision, and getting that decision straight is a guaranteed exam point.' },
  { kind: 'para', text: 'The photodiode is the reader. It sits in REVERSE bias — the same quiet, blocked direction the rectifier refused — and that is the trick. Reverse bias widens the depletion layer into a wide, empty, swept waiting room: no free carriers inside, but a strong built-in field across it. When a photon arrives and carries more than the band gap, it knocks an electron out of a bond and makes an electron-hole pair on the spot. The field sweeps both away instantly, a tiny current pulses through the circuit, and the meter reads the light. More photons, more pairs, more current — the reader is a counter, and a fast one, because the sweep is built in.' },
  { kind: 'figure', caption: 'The reader buys its bias: the photodiode in reverse, waiting room swept clean, counting pairs. The generator makes its own: the solar cell with no battery anywhere, dragging its own junction forward and pumping a lamp.', svg: m7Gfig4() },
  { kind: 'para', text: 'The solar cell is the generator, and here is the surprise worth underlining twice: it runs its junction FORWARD biased — with no bias supply at all. The light itself does the wiring. Absorbed photons make pairs exactly as in the reader; the built-in field separates them; and the separated charge piles up until it pushes the junction forward by itself. That self-made forward push is the voltage the cell delivers. The open-circuit voltage — the read with no load attached — is the register: about 0.62 V for silicon, the textbook V_oc figure. Connect a load and the same physics keeps pushing current through it: light in, power out, no battery ever.' },
  { kind: 'para', text: 'Now the energy honesty, using the 7.1 register for silicon\'s band gap: 1.12 eV. A photon must carry at least that much to make a pair at all — anything redder passes through unnoticed. And a photon carrying more than 1.12 eV cannot keep the whole sum: the gap drinks its 1.12 eV and the excess scatters as heat. The red 660 nm packet carries 1.8788 eV, so 1.8788 − 1.12 = 0.7588 eV is heat before the cell even starts spending on wires. The blue 470 nm packet, at 2.6383 eV, scraps 2.6383 − 1.12 = 1.5183 eV. Harvesting light means paying the gap toll first — that is the honest bookkeeping every solar panel lives with.' },
  { kind: 'example', title: 'The solar ladder: waking a red LED', steps: [
    'One silicon cell offers its 0.62 V open-circuit register; the red LED charges its 1.9 V knee. One cell alone: 0.62 V — far under the fee, the LED stays dark.',
    'Two cells in series: 2 × 0.62 = 1.24 V. Still under. Three cells: 3 × 0.62 = 1.86 V — heartbreakingly close, and still dark.',
    'Four cells: 4 × 0.62 = 2.48 V. The knee is cleared, current flows, and the red LED glows.',
    'The moral: a solar cell is a 0.62 V ticket booth; the LED charges 1.9 V admission — and series connection is how small tickets add up.',
  ], answer: 'four 0.62 V cells in series make 2.48 V and clear the 1.9 V red knee; three cells reach only 1.86 V and cannot' },
  { kind: 'callout', tone: 'insight', title: 'Reader versus generator — bias is the whole difference', text: 'Same junction, opposite economics. The photodiode waits in reverse bias, sweeping light-made pairs with a field YOU supplied — it is a meter. The solar cell runs forward with a bias the LIGHT supplied — it is a pump. If an exam question hands you a diode in the dark and asks its job, ask first: who paid the bias? The answer to that is the answer to the question.' },

  { kind: 'heading', text: 'The varactor — the capacitance knob' },
  { kind: 'para', text: 'Back in 7.2 we measured the depletion layer of an unbiased, symmetric junction: 0.42378 µm wide, half on each side. Then we watched reverse bias stretch that empty layer — the more reverse voltage, the wider the gap. Here is the pay-off nobody mentions until now: that empty layer is an insulator sandwiched between two conducting regions. Two conductors, an insulator between them — that is a capacitor. The p-n junction has been a capacitor all along, and reverse bias is its control knob.' },
  { kind: 'para', text: 'The capacitance follows the capacitor law: widen the insulating gap and the capacitance falls. So growing the reverse bias makes the varactor\'s capacitance SHRINK — the knob turns one way only, and the exam loves exactly that direction: more reverse bias, wider layer, smaller C. A varactor — the name is short for variable reactor — is therefore a voltage-controlled capacitor: a tuning part with no moving plates, no scratchy slider, no wear. Turn a voltage, retune a radio station. That is the whole survey: named, understood, one direction to remember.' },
  { kind: 'para', text: 'And with the varactor, the family secret is fully exposed. Every member we met is one p-n junction wearing a different bias and a different doping recipe. The Zener is reverse bias at the breakdown cliff. The photodiode is reverse bias in the quiet zone below it. The varactor is reverse bias with capacitance on your mind. The LED is forward bias priced in photons. The solar cell is forward bias powered by light. Learn the bias, and the job names itself.' },

  { kind: 'heading', text: 'The exam corner and the chapter door' },
  { kind: 'para', text: 'The exam register for this lesson is delightfully small. JEE Main and NEET ask four kinds of question: compute a series resistor (the 290 Ω and 345 Ω ledgers), read a photon energy (the 1240/λ division), match a device to its bias (reader reverse, generator forward, keeper reverse at breakdown, knob reverse with falling C), and steer the varactor direction. Every one of them is one line of engine-checked arithmetic plus one honestly-remembered direction. None of them needs a formula sheet longer than the card below.' },
  { kind: 'para', text: 'This lesson also closes a chapter, so look back once. 7.1 doped the crystal and counted its carriers; 7.2 built the junction and its field; 7.3 made the junction work as rectifier and amplifier stage fodder; 7.4 read its switching mind as logic; 7.5 and 7.6 measured the transistor\'s three postures and its current gains; 7.7 gave the same junction four professional jobs. The survey is complete — the door, the switch, the keeper, the light maker, the reader, the plant, the knob. Next the book walks into ch.8, The Modern Synthesis, where the survey\'s threads consolidate; the deep device-physics books wait beyond it, ready to widen every shelf you have stood on here.' },
  { kind: 'callout', tone: 'exam', title: 'The two formulas carry most marks', text: 'R_s = (V_in − V_z)/I_z: spare volts over keeper amps — 290 Ω and 345 Ω from the register rigs. E(eV) = 1240/λ(nm): the rounded hc/e bridge — 1.8788, 2.2545, 2.6383, 1.3191. Add the bias table (keeper reverse at breakdown, LED forward, reader reverse, plant forward with no supply, knob reverse with falling C) and the chapter\'s questions are all covered.' },
  { kind: 'list', marker: 'roman', items: [
    'the Zener: reverse bias at the sharp breakdown knee — holds Vz, drinks the wobble as current; Rs = (V_in − V_z)/I_z',
    'the LED: forward bias priced in photons — the knee sits near the packet energy, E(eV) = 1240/λ(nm)',
    'the photodiode: reverse bias as an empty swept waiting room — light makes pairs, the field counts them',
    'the solar cell: forward bias with no bias supply — light pumps its own junction; silicon Voc reads about 0.62 V',
    'the varactor: reverse bias widens the insulating gap — more bias, less capacitance, an electronic tuning knob',
  ] },
  { kind: 'terms', items: [
    { term: 'Zener diode', def: 'a heavily doped p-n junction run in reverse breakdown on purpose: the sharp knee at Vz pins the load voltage while the keeper current swings — 290 Ω and 345 Ω register rigs at 20 mA' },
    { term: 'breakdown (Zener and avalanche)', def: 'the controlled reverse flood: below about 5 V electrons tunnel through the thin layer; above it, carriers multiply in an avalanche relay — both build the sharp knee' },
    { term: 'series resistor Rs', def: 'the humble part that pays the spare volts and sets the keeper current: Rs = (V_in − V_z)/I_z — spare volts over keeper amps' },
    { term: 'photon', def: 'the smallest packet of light; its energy is the LED\'s toll: E(eV) = 1240/λ(nm), the rounding of hc/e = 1239.8419843 eV·nm' },
    { term: 'photodiode', def: 'the reverse-biased light reader: the wide swept depletion zone turns arriving photons into a counted current, fast and linear' },
    { term: 'solar cell', def: 'the forward-biased generator with no bias supply: light separates its own pairs and piles up about 0.62 V of open-circuit voltage in silicon' },
    { term: 'varactor', def: 'the reverse-biased capacitance knob: more reverse bias widens the insulating depletion gap, so capacitance falls — tuning without moving parts' },
  ] },
  { kind: 'formula', name: 'Zener series resistor', latex: 'R_{s} = \\dfrac{V_{in} - V_{Z}}{I_{Z}}', note: 'spare volts over keeper amps: 12 − 6.2 = 5.8 V at 20 mA gives 290 Ω; 12 − 5.1 = 6.9 V gives 345 Ω' },
  { kind: 'formula', name: 'LED photon energy', latex: 'E(\\text{eV}) = \\dfrac{1240}{\\lambda(\\text{nm})}', note: 'the hc/e bridge rounded: 660 nm → 1.8788, 550 → 2.2545, 470 → 2.6383, 940 → 1.3191 eV' },
  { kind: 'formula', name: 'Zener dissipation', latex: 'P_{Z} = V_{Z} I_{Z}', note: 'the keeper\'s power bill: 6.2 × 0.02 = 0.124 W, 5.1 × 0.02 = 0.102 W — the resistor burns its share too' },
  { kind: 'equation', latex: '1\\ \\text{eV} = 1.602176634 \\times 10^{-19}\\ \\text{J}', note: 'the eV-to-joule bridge (exact): the red 1.8788 eV packet is 1.8788 × 1.602176634e-19 = about 3.01e-19 J' },
]

/* ------------------------------------------------------------------ */
/* BLOCKS C — the quiz (pinned key [4,1,3,4,2]) + the exercises        */
/* ------------------------------------------------------------------ */
const m7GblocksC: Block[] = [
  { kind: 'quiz', title: 'Quick check — five tosses of the coin', items: [
    {
      q: 'A 12 V battery feeds a 6.2 V Zener through a series resistor, and the keeper holds 6.2 V across the load. What job is the resistor doing?',
      options: [
        'storing charge for the load between humps',
        'amplifying the Zener current so the load gets more',
        'dropping all 12 V so the load sees nothing',
        'nothing special — the Zener alone sets the whole circuit',
        'swallowing the spare 5.8 V and setting the current: Rs = 5.8/0.02 = 290 Ω delivers the 20 mA the knee demands',
      ],
      answer: 4,
      explain: 'The keeper already holds the load at 6.2 V, so the resistor only ever pays the SPARE volts, 12 − 6.2 = 5.8 V, and Ohm fixes the current: 5.8/0.02 = 290 Ω delivering 20 mA — the register rig. Option 1 invents a capacitor job that belongs to filters, option 2 zeroes the output, option 3 denies the ledger entirely, and only the spare-volts reading makes the rig add up.',
    },
    {
      q: 'A green LED emits at 550 nm. Which photon energy does the register read?',
      options: [
        '1.8788 eV',
        '2.2545 eV',
        '1.3191 eV',
        '2.6383 eV',
        '0.62 eV',
      ],
      answer: 1,
      explain: 'The register divides: E = 1240/550 = 2.2545 eV. Option 1 is the red 660 nm read, option 3 the infrared 940 nm read, option 4 the blue 470 nm read, and option 5 is the silicon solar cell open-circuit register — a voltage, not a photon energy at all. Each wrong rung belongs to a different color of the same ladder.',
    },
    {
      q: 'Light strikes a photodiode wired the way it is meant to work. How is it biased, and why that way?',
      options: [
        'forward biased, so the junction pushes current out like an LED',
        'unbiased, because light alone makes all the voltage it needs',
        'forward biased, because forward bias makes the depletion layer wider',
        'reverse biased, because the wide swept depletion zone catches every light-made pair and turns it into a counted current',
        'reverse biased, because charge must be stored in the junction first',
      ],
      answer: 3,
      explain: 'The reader sits in reverse: the wide, empty, swept layer is exactly where a photon-made electron-hole pair is wanted, and the built-in field removes it instantly — fast, linear counting. Option 1 describes the LED, option 2 describes the solar cell, option 3 is backwards physics since forward bias narrows the layer, and option 4 invents storage where there is only sweep.',
    },
    {
      q: 'A red LED stays dark at 1.5 V and begins to glow near 1.9 V. What sets that knee?',
      options: [
        'the plastic shell needs warming before light can escape',
        '1.9 V is the rating printed on the packet',
        'the LED stores light until enough voltage accumulates',
        'a tiny wire filament must get hot before it glows',
        'each red photon carries 1.8788 eV, and an electron cannot cross and emit until forward bias buys that packet — so the knee is the photon price',
      ],
      answer: 4,
      explain: 'The knee is an energy gate, not a warm-up: a crossing electron must pay the photon packet, 1.8788 eV for red, which converts to the 1.9 V knee register. Options 1, 2 and 3 are filament-era stories — there is no filament, no storage, no printed rating doing the physics; only the packet price also predicts why green and blue knees sit higher up the ladder.',
    },
    {
      q: 'You push MORE reverse bias onto a varactor in a radio tuning circuit. What happens to its capacitance?',
      options: [
        'it grows, because more voltage always means more stored charge',
        'it stays fixed — capacitance cannot depend on voltage',
        'it falls, because the reverse bias widens the insulating depletion layer between the plates',
        'it first falls and then rises again past the breakdown knee',
        'it turns into an inductor and the circuit detunes entirely',
      ],
      answer: 2,
      explain: 'The depletion layer IS the insulating gap of the capacitor, and reverse bias stretches it: wider gap, smaller C — a one-way knob. Option 0 applies the plate-charge instinct to the wrong geometry, option 1 forgets that the gap itself moves, option 3 invents a reversal no register shows, and option 4 confuses the varactor with a component it never becomes.',
    },
  ] },
  { kind: 'exercises', title: 'Exercises — the special purpose register', sets: [
    { level: 'L1', questions: [
      {
        q: 'Why does a Zener diode proudly run in reverse bias — the very region a rectifier refuses? Name the breakdown register qualitatively and say what the load sees while the Zener works.',
        solution: [
          'Sol. Split the refusal from the feature.',
          'Take the rectifier rule first: 7.3 ran current forward only, because reverse current was the useless whisper the diode equation promised.',
          'Now, the Zener trick: the doping is engineered so that at Vz the reverse whisper becomes a controlled flood — breakdown used as a feature, not suffered as a failure.',
          'Now, the register, named qualitatively: below about 5 V of Zener voltage electrons tunnel straight through the thin layer; above that, carriers multiply in an avalanche relay — and both switch on steeply.',
          'Check what the load sees: along that steep cliff the current may wander by tens of milliamps while the voltage barely moves, so the load holds Vz.',
          'Hence the Zener runs in reverse on purpose — the cliff edge is the shelf the load stands on.',
        ],
        answer: 'reverse breakdown is the feature — a sharp knee at Vz that holds the load voltage steady while the keeper current swings wide',
      },
      {
        q: 'Why does a red LED sit dark at 1.5 V and light up only near the 1.9 V register? Answer with an energy argument, not a bulb argument.',
        solution: [
          'Sol. Split the fee from the glow.',
          'Take the toll booth picture: an electron crossing the junction must buy the photon it will emit — no fee paid, no crossing, no light.',
          'Now, the register read: a 660 nm photon carries E = 1240/660 = 1.8788 eV, so the knee sits near 1.9 V — the fee in volts is the packet in electron volts.',
          'Now, the 1.5 V read: 1.5 eV is less than the 1.8788 eV packet, so the electron arrives short-changed and the LED stays dark.',
          'Check the other side: past the knee the extra voltage only buys MORE electrons — more light, never a different color, because the packet size is fixed by the material.',
          'Hence the knee is the photon price: 1.9 V of push for a 1.8788 eV red packet.',
        ],
        answer: 'the knee is the photon price — each crossing must buy a 1.8788 eV red packet, and 1.5 V cannot cover the fee',
      },
    ] },
    { level: 'L2', questions: [
      {
        q: 'exam-style: A 12 V supply feeds a 6.2 V Zener through a series resistor, with the keeper current pinned at 20 mA. Compute Rs and the power the Zener burns.',
        solution: [
          'Sol. Split the ledger into spare volts and keeper amps.',
          'Take the spare volts first: the load holds 6.2 V, so the resistor alone pays 12 − 6.2 = 5.8 V.',
          'Now, Ohm takes over: Rs = 5.8/0.02 = 290 Ω — the register value, engine-checked.',
          'Now, the power bill in the keeper: P = 6.2 × 0.02 = 0.124 W.',
          'Check the circuit: the figure shows 20 mA arriving through Rs, the node parked at 6.2 V, and the Zener drinking all of it with no load attached.',
          'Hence Rs = 290 Ω and the Zener burns 0.124 W.',
        ],
        answer: 'Rs = 290 Ω; the Zener burns 0.124 W at 6.2 V and 20 mA',
        figures: [{ caption: 'the register rig this solution wires: 12 V in, 290 Ω paying the spare 5.8 V, the 6.2 V keeper parked on its knee at 20 mA', svg: m7Gsfig1() }],
      },
      {
        q: 'exam-style: The same 12 V supply now feeds a 5.1 V Zener at the same 20 mA keeper current. Find Rs, and find the new current if the input climbs to 13 V.',
        solution: [
          'Sol. Run the same ledger on the lower knee.',
          'Take the spare volts: 12 − 5.1 = 6.9 V, so Rs = 6.9/0.02 = 345 Ω — the register value.',
          'Now, the surge: at 13 V input the resistor pays 13 − 5.1 = 7.9 V, so the current reads 7.9/345 = 22.9 mA (engine 0.0228986 A).',
          'Now, the voltage read: the operating point slides a little further down the same cliff, and the output stays parked at 5.1 V.',
          'Check the split: the extra current flows INTO the Zener — the keeper absorbs the surge so the load never feels it.',
          'Hence Rs = 345 Ω, and a 13 V input drives about 22.9 mA with the output unmoved at 5.1 V.',
        ],
        answer: 'Rs = 345 Ω; at 13 V the current rises to about 22.9 mA while the output still holds 5.1 V',
      },
      {
        q: 'Show that the load holds Vz even when it grabs current: a 290 Ω resistor feeds a 6.2 V Zener from a 12 V supply, and a load now draws 10 mA. Where does the current go?',
        solution: [
          'Sol. Split the total current between the two takers.',
          'Take the total first: the resistor still pays the spare 5.8 V across 290 Ω, so it still delivers 5.8/290 = 20 mA.',
          'Now, the split: the load grabs 10 mA, so the Zener keeps 20 − 10 = 10 mA of keeper current for itself.',
          'Now, the voltage read: with the Zener still parked on its knee, the node holds 6.2 V — exactly what the load wanted.',
          'Check the shelf: the keeper current halved from 20 mA to 10 mA, but the cliff is wide — 10 mA sits comfortably on the same shelf.',
          'Hence the load holds Vz: the Zener silently hands the spare 10 mA over to the load without moving the voltage.',
        ],
        answer: 'the resistor delivers 20 mA, the load takes 10 mA, the Zener keeps 10 mA — and the node still holds 6.2 V',
      },
    ] },
    { level: 'L3', questions: [
      {
        q: 'A red LED emits at 660 nm. Read its photon energy in eV, then convert that packet to joules.',
        solution: [
          'Sol. Read the register, then swap the unit.',
          'Take the register: E = 1240/660 = 1.8788 eV.',
          'Now, the bridge: 1 eV = 1.602176634e-19 J exactly, so E = 1.8788 × 1.602176634e-19 = about 3.01e-19 J (engine 3.01017e-19).',
          'Now, the size feel: one packet is under a billionth of a billionth of a billionth of a joule — brightness comes from enormous crowds, not fat packets.',
          'Check the knee: 1.8788 eV matches the 1.9 V red knee register, as the toll booth story promised.',
          'Hence the red packet reads 1.8788 eV, or about 3.01e-19 J.',
        ],
        answer: 'E = 1240/660 = 1.8788 eV, which is about 3.01e-19 J per red photon',
      },
      {
        q: 'A green LED emits at 550 nm. Read its photon energy, and say what percent more energy each green packet carries than a red 660 nm packet.',
        solution: [
          'Sol. Read the ladder, then compare rungs.',
          'Take the register: E = 1240/550 = 2.2545 eV.',
          'Now, the ratio: 2.2545/1.8788 = 1.20 — so each green packet carries 20 percent more energy than a red one.',
          'Now, the wavelength feel: 550 nm is 110 nm shorter than 660 nm, and the shorter wave is exactly what buys the fatter packet.',
          'Check the knee claim: a green LED knee should sit near 2.25 V — above the red 1.9 V register, just as the ladder orders.',
          'Hence the green packet reads 2.2545 eV, a clean 20 percent raise over the red packet.',
        ],
        answer: 'E = 1240/550 = 2.2545 eV — 20 percent more energy per packet than the 1.8788 eV red packet',
      },
      {
        q: 'A TV remote beams gallium arsenide infrared at 940 nm. Read the photon energy, and explain why your eye misses the beam while the TV catches every pulse.',
        solution: [
          'Sol. Read the register, then split by detector.',
          'Take the register: E = 1240/940 = 1.3191 eV.',
          'Now, the eye: your vision gathers packets from the red rung upward — a 1.3191 eV packet is too thin to trip it, so the beam is invisible.',
          'Now, the TV: the GaAs photodiode inside is built with a band gap under 1.3191 eV, so its carriers wake to every pulse the remote sends.',
          'Check the ladder order: 1.3191, then 1.8788, then 2.2545, then 2.6383 — infrared, red, green, blue, thinnest to fattest.',
          'Hence the remote packet reads 1.3191 eV — real, hardworking light that only the right detector can hear.',
        ],
        answer: 'E = 1240/940 = 1.3191 eV — below the eye gather line, above the GaAs detector gate',
      },
    ] },
    { level: 'L4', questions: [
      {
        q: 'A photodiode and an LED are the same junction with opposite jobs. State the bias each runs at, and explain why the photodiode MUST sit in reverse bias to read light quickly.',
        solution: [
          'Sol. Split the two biases, then justify the reader.',
          'Take the biases: the LED runs forward biased and burns current into photons; the photodiode runs reverse biased and counts photons into current.',
          'Now, the waiting room: reverse bias widens the depletion layer into a wide, empty, swept zone — exactly the place a light-made pair is wanted.',
          'Now, the sweep: the built-in field across that zone removes each photon-made electron-hole pair the instant it appears, so the current tracks the light almost instantly.',
          'Check the alternative: forward bias floods the zone with its own carriers and buries the signal — that is a radiator, not a reader.',
          'Hence LED forward, photodiode reverse: the empty swept waiting room IS the speed.',
        ],
        answer: 'LED forward biased; photodiode reverse biased — the wide swept depletion zone turns light into a clean, fast, counted current',
      },
      {
        q: 'A solar cell powers a garden lamp with no battery of bias anywhere in it. Explain what bias a solar cell runs at, who supplies it, and read the silicon open-circuit register.',
        solution: [
          'Sol. Split bias from supply.',
          'Take the surprise: the solar cell runs its junction FORWARD biased — yet no battery supplies it; the light itself drags the junction into forward.',
          'Now, the engine room: absorbed photons make electron-hole pairs, the built-in field separates them, and the separated charge piles up until it pushes the junction forward by itself.',
          'Now, the register: that self-made push reads about 0.62 V of open-circuit voltage for silicon — the no-load figure the textbooks quote.',
          'Check the family: the photodiode waits in reverse for YOUR supply; the cell makes its own — same junction, opposite economics.',
          'Hence the solar cell is a forward biased generator with no bias supply, and silicon delivers about 0.62 V.',
        ],
        answer: 'the cell runs forward biased with NO bias supply — light is the pump — and silicon open-circuit voltage reads about 0.62 V',
      },
      {
        q: 'A varactor sits in a radio tuning circuit. What happens to its capacitance when the reverse bias grows, and why does that make it a useful knob?',
        solution: [
          'Sol. Split the sandwich from the knob.',
          'Take the 7.2 picture: reverse bias widens the depletion layer — the symmetric junction register read 0.42378 µm — and that empty layer acts as the insulating gap of a capacitor.',
          'Now, the capacitor law: capacitance falls as the insulating gap widens, so MORE reverse bias means LESS capacitance.',
          'Now, the knob: a voltage now tunes the circuit — no moving plates, no scratchy slider, no wear, just a clean electronic hand turning the station.',
          'Check the direction trap: the exam loves the flip — growing reverse bias shrinks C, never grows it.',
          'Hence the varactor is a reverse biased capacitance knob: bias up, gap wide, C down.',
        ],
        answer: 'more reverse bias widens the depletion gap, so capacitance falls — a silent, instant, wear-free tuning knob',
      },
    ] },
    { level: 'L5', questions: [
      {
        q: 'exam-style: A blue LED emits at 470 nm. Compute its photon energy, and state by what factor it beats the red 660 nm packet.',
        solution: [
          'Sol. Read the top rung of the visible ladder.',
          'Take the register: E = 1240/470 = 2.6383 eV.',
          'Now, the factor: 2.6383/1.8788 = 1.4043 (engine 1.4042553) — about 1.40 times the red packet.',
          'Now, the knee claim: a blue LED knee sits near 2.64 V — the fattest fee in the visible family, and every volt of it is the packet price.',
          'Check the gap story: selling 2.6383 eV packets needs a much wider band gap crystal — that is why blue LEDs arrived decades after red ones.',
          'Hence the blue packet reads 2.6383 eV, about 1.40 times the 1.8788 eV red packet.',
        ],
        answer: 'E = 1240/470 = 2.6383 eV — about 1.40 times the 1.8788 eV red packet',
      },
      {
        q: 'exam-style: In 7.3 a full-wave rectifier with a capacitor filter still hands over ripple. Explain how a Zener stage finishes the job, quoting the 7.3 registers for the dc level and the ripple.',
        solution: [
          'Sol. Split the coarse job from the fine job.',
          'Take the 7.3 registers: the full-wave bridge averages Vdc = 0.63662 Vm but ripple 0.48 still rides every hump — and the half-wave was worse at 1.21.',
          'Now, the Zener move: park a Zener across the load, reverse biased at its knee; any wobble of the input now changes the ZENER current, not the load voltage.',
          'Now, the result: the load sees a flat Vz — the humps are eaten as keeper current instead of being smoothed by a bigger capacitor.',
          'Check the figure: the wavy line is the rectifier handover, the flat line is the Zener handover — one stage apart, same source.',
          'Hence the rectifier makes coarse dc and the Zener makes it steady: ripple 0.48 in, flat Vz out.',
        ],
        answer: 'the Zener clamps the rectifier humps at its knee — ripple 0.48 in, a flat Vz out, with Vdc = 0.63662 Vm feeding the stage',
        figures: [{ caption: 'the two handovers on one page: the 7.3 rectifier wave with its 0.48 ripple above, the Zener flat line at Vz below', svg: m7Gsfig2() }],
      },
    ] },
    { level: 'L6', questions: [
      {
        q: 'Derive E(eV) = 1240/λ(nm) from the photon law E = hc/λ, and name exactly how much the 1240 register rounds the true value.',
        solution: [
          'Sol. Build the bridge from the exact constants.',
          'Take the photon law: E = hc/λ, with h = 6.62607015e-34 J·s and c = 2.99792458e8 m/s, both exact.',
          'Now, the first hop: h × c = 1.9864e-25 J·m (engine 1.98644586e-25) — the packet per metre of wavelength.',
          'Now, the second hop: divide by e = 1.602176634e-19 C to swap joules for electron volts, and count λ in nanometres: hc/e = 1239.8419843 eV·nm.',
          'Now, the register: textbooks round 1239.8419843 up to 1240 — an error of about 0.0127 percent (engine 0.012745), engine-checked.',
          'Check the ladder with the register: 660 → 1.8788, 550 → 2.2545, 470 → 2.6383, 940 → 1.3191 — all four rungs true.',
          'Hence E(eV) = 1240/λ(nm) is the exact bridge 1239.8419843, rounded up by 0.0127 percent.',
        ],
        answer: 'E(eV) = hc/e over λ(nm) = 1239.8419843/λ(nm), shipped as the 1240 register — up about 0.0127 percent',
        figures: [{ caption: 'the three-hop bridge: h times c in joule metres, the division by e into eV·nm, and the 1240 rounding with its named 0.0127 percent', svg: m7Gsfig3() }],
      },
      {
        q: 'The Zener knee is famous for being SHARP. Name the two breakdown registers qualitatively and explain why sharpness is the whole business model of a voltage keeper.',
        solution: [
          'Sol. Split the two sprints that live under one cliff.',
          'Take register one: below about 5 V of Zener voltage, the field across the thin depletion layer grows so fierce that electrons tunnel straight through the gap — the Zener effect.',
          'Now, register two: above about 5 V, carriers accelerated by the same field smash into atoms and multiply — the avalanche relay.',
          'Now, why sharp: both mechanisms switch on steeply, so a few tenths of a volt of extra reverse voltage buys tens of milliamps of current — the curve drops like a cliff, not a slide.',
          'Check the business model: a cliff is a shelf — the keeper current can wander anywhere along it while the voltage stays put, and that IS regulation.',
          'Hence two qualitative registers — tunneling low, avalanche high — and both build the sharp knee the voltage keeper business runs on.',
        ],
        answer: 'tunneling below about 5 V, avalanche above it — both switch on steeply, and the sharp knee is what lets the load hold Vz',
      },
    ] },
  ] },
]

/* ------------------------------------------------------------------ */
/* the lesson assembly                                                 */
/* ------------------------------------------------------------------ */
const lessonMod7G: Lesson = {
  id: 'mod-special-purpose-diodes',
  number: '7.7',
  title: 'Special Purpose Diodes',
  concepts: [
    'the Zener voltage keeper',
    'the series resistor ledger',
    'reverse breakdown as a feature',
    'the LED photon energy register 1240 over lambda',
    'the photodiode reverse biased reader',
    'the solar cell forward biased generator',
    'the varactor capacitance knob',
  ],
  objectives: [
    'wire a Zener regulator and compute its series resistor from the spare volts and the keeper current',
    'read any LED photon energy with E(eV) = 1240/λ(nm) and connect it to that color knee voltage',
    'explain why the photodiode sits in reverse bias while the solar cell runs a self-made forward bias',
    'trace the varactor direction: more reverse bias, wider layer, smaller capacitance',
    'quote the register numbers — 290 Ω, 345 Ω, 1.8788, 2.2545, 2.6383, 1.3191, 0.62 V — and say where each comes from',
  ],
  prerequisites: ['mod-pn-junction', 'mod-current-gains-in-a-transistor'],
  sources: ['openstax-up3-semiconductors', 'jee-main-2026-syllabus', 'neet-2026-syllabus', 'codata-2018'],
  blocks: [...m7GblocksA, ...m7GblocksB, ...m7GblocksC],
}
export { lessonMod7G }
