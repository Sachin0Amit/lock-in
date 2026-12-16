import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT D — lesson 2.4 'Photons Have Momentum' (EXAM-GAP LANE RUN 27,
 * task 2-D of the mod-ch02 swarm; modern-physics ch.2 'Photons and the
 * Photoelectric Effect', the continuation of ch.1's register).
 *
 * Every arithmetic fact below is pinned in
 * docs/research/mod-ch02-wip/pin_check_mod2.py (101/101 GREEN, run BEFORE
 * any prose — the engine wins over the prose). Official ground this fire:
 * CODATA-2018 exact constants, Einstein's 1905 light-quantum paper (the
 * momentum paragraph), and the IPhO official syllabus. Sources keys:
 * codata-2018, einstein-1905, ipho-syllabus.
 *
 * THE PINS THIS SEAT CASHES: p(500 nm) = 1.3252e-27 kg m/s, p(0.1 nm
 * X-ray) = 6.6261e-24, p(600 nm) = 1.1043e-27, the 400/700 momentum ratio
 * 1.75 = 700/400; radiation pressure at the solar constant I = 1361 W/m^2:
 * 4.540e-6 Pa absorbing / 9.080e-6 Pa reflecting; the sail census: 1000
 * m^2 absorbing sail = 4.540e-3 N, 100 kg craft = 4.54e-5 m/s^2, doubling
 * the area doubles the force; the Compton named shift with lambda_C =
 * 2.4263102389e-12 m = 2.426 pm (CODATA-2018), shift(90 deg) = 2.426 pm,
 * shift(180 deg) = 4.853 pm, angle-only. Quiz key [3,4,2,2,0] probed FREE
 * against the LIVE shipped census. The two folds — 'Dual Behaviour of
 * Matter' and 'Compton Named' — are SECTIONS inside this lesson (mode
 * 'section': formal definition + worked example each). The FULL Compton
 * craft (spectra, electron kinematics) rides ch.4 'X-Rays and the Compton
 * Craft' — the pointer is named in prose. STUDY-NEVER-REPRODUCE: every
 * figure, Illustration, quiz item and exercise below is OUR OWN.
 */

/* ------------------------------------------------------------------ */
/* seat D palette + font (vivid warm ONLY — no blue, no indigo)        */
/* ------------------------------------------------------------------ */
const c2D = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — secondary labels
  teal: '#059669', // structure strokes, curves, the wave face
  tealInk: '#334155', // dark labels, titles
  amber: '#d97706', // connectors, ticks, incident arrows
  orange: '#ea580c', // accent — key values, the particle face
  red: '#dc2626', // refusal / recoil / forbidden region
  panel: '#fef3c7', // amber-100 tinted panel
  panel2: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, dashed guides
  white: '#ffffff',
  paper: '#fffdf5',
}
const f2D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2D = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* mod2D SVG helpers (plain text only — no carets, minus is U+2212)    */
/* ------------------------------------------------------------------ */
const mod2DTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2D.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2D(x)}" y="${r2D(y)}" font-family="${f2D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod2DLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2D.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2D(x1)}" y1="${r2D(y1)}" x2="${r2D(x2)}" y2="${r2D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod2DDot = (x: number, y: number, color = c2D.ink, r = 3.5): string =>
  `<circle cx="${r2D(x)}" cy="${r2D(y)}" r="${r}" fill="${color}"/>`

const mod2DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2D(x)}" y="${r2D(y)}" width="${r2D(w)}" height="${r2D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2DArrow = (x1: number, y1: number, x2: number, y2: number, color = c2D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod2DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2D(x2)},${r2D(y2)} ${r2D(bx + px * 4.5)},${r2D(by + py * 4.5)} ${r2D(bx - px * 4.5)},${r2D(by - py * 4.5)}" fill="${color}"/>`
}

/* wavy photon: sine carried along the segment (the light-quantum glyph) */
const mod2DWave = (
  x1: number, y1: number, x2: number, y2: number,
  amp = 6, waves = 5, color = c2D.teal, w = 2.4,
): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const px = -uy, py = ux
  const pts: string[] = []
  const n = 72
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const off = amp * Math.sin(t * waves * 2 * Math.PI)
    pts.push(`${r2D(x1 + ux * len * t + px * off)},${r2D(y1 + uy * len * t + py * off)}`)
  }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

const mod2DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned physics (mirrors pin_check_mod2.py §6–§7) */
const h2D = 6.62607015e-34 // J s, exact
const cSp2D = 299792458 // m/s, exact
const me2D = 9.1093837015e-31 // kg, CODATA-2018
const lamC2D = h2D / (me2D * cSp2D) // 2.4263102389e-12 m, the Compton wavelength
const I2D = 1361.0 // W/m^2, the solar constant at 1 AU (pinned)

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the massless shell: E = pc, m = 0 */
const mod2DFig1 = (): string => {
  const p: string[] = []
  const x0 = 80, y0 = 270
  // the forbidden-below / massive-above shading (triangle above the shell line)
  p.push(`<polygon points="${x0},${y0} ${x0},90 660,90" fill="${c2D.panel2}" opacity="0.45"/>`)
  p.push(mod2DTxt(370, 24, 'THE MASSLESS SHELL: E = pc', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(370, 44, 'relativity\u2019s energy\u2013momentum relation \u2192 one division to p = h/\u03BB', 11, c2D.mid, 'middle'))
  // axes
  p.push(mod2DArrow(x0, y0, 700, y0, c2D.ink, 2.2))
  p.push(mod2DArrow(x0, y0, x0, 90, c2D.ink, 2.2))
  p.push(mod2DTxt(690, 288, 'pc (J)', 11.5, c2D.ink, 'end'))
  p.push(mod2DTxt(60, 100, 'E (J)', 11.5, c2D.ink, 'end'))
  // the shell line (slope 198/580)
  p.push(mod2DLine(x0, y0, 660, 72, c2D.teal, 2.8))
  p.push(mod2DTxt(560, 150, 'the massless shell: E = pc', 11.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(560, 168, 'photon: m = 0', 11, c2D.teal, 'middle'))
  // the massive region label + rest-energy line
  p.push(mod2DTxt(270, 108, 'm > 0 \u2014 massive particles ride here', 11.5, c2D.tealInk, 'middle'))
  p.push(mod2DLine(x0, 240, 330, 240, c2D.amber, 2, '6 4'))
  p.push(mod2DTxt(340, 244, 'E = mc\u00B2 (rest energy)', 11, c2D.amber, 'start'))
  // photon census dots ON the line: 700 nm low, 400 nm far out
  p.push(mod2DDot(250, 212, c2D.orange, 5))
  p.push(mod2DLine(250, 212, 250, y0, c2D.mid, 1.2, '3 4'))
  p.push(mod2DTxt(230, 288, 'p(700 nm) = 9.4658\u00D710\u207B\u00B2\u2078 kg m/s', 10.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(240, 220, '700 nm photon: E = 1.771 eV', 10.5, c2D.mid, 'end'))
  p.push(mod2DDot(450, 144, c2D.orange, 5))
  p.push(mod2DLine(450, 144, 450, y0, c2D.mid, 1.2, '3 4'))
  p.push(mod2DTxt(452, 288, 'p(400 nm) = 1.6565\u00D710\u207B\u00B2\u2077 kg m/s', 10.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(462, 140, '400 nm photon: E = 3.100 eV', 10.5, c2D.orange, 'start'))
  // E ticks on the y-axis
  p.push(mod2DTxt(74, 148, '3.100 eV', 10.5, c2D.mid, 'end'))
  p.push(mod2DTxt(74, 216, '1.771 eV', 10.5, c2D.mid, 'end'))
  return mod2DSvg(740, 300, 'The massless shell: a particle with m = 0 must ride the line E = pc, so the photon inherits p = E/c = h/lambda', p)
}

/* Fig 2 — the inverse law: p = h/λ with the visible census + X-ray note */
const mod2DFig2 = (): string => {
  const p: string[] = []
  const x0 = 80, y0 = 240, Wp = 600
  const gx = (lam: number): number => x0 + (lam / 800) * Wp
  const gy = (pk: number): number => y0 - (pk / 3.4) * 170 // p in units of 1e-27
  p.push(mod2DTxt(360, 24, 'THE INVERSE LAW: p = h/\u03BB', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(360, 42, 'momentum falls as wavelength rises \u2014 the pinned census', 11, c2D.mid, 'middle'))
  p.push(mod2DArrow(x0, y0, 690, y0, c2D.ink, 2.2))
  p.push(mod2DArrow(x0, y0, x0, 62, c2D.ink, 2.2))
  p.push(mod2DTxt(684, 276, '\u03BB (nm)', 11.5, c2D.ink, 'end'))
  p.push(mod2DTxt(62, 66, 'p (kg m/s)', 11, c2D.ink, 'end'))
  for (const g of [1, 2, 3]) {
    p.push(mod2DLine(x0, gy(g), 680, gy(g), c2D.grid, 1))
    p.push(mod2DTxt(74, gy(g) + 4, `${g}\u00D710\u207B\u00B2\u2077`, 10.5, c2D.mid, 'end'))
  }
  // the hyperbola
  const pts: string[] = []
  for (let lam = 190; lam <= 800; lam += 8) {
    pts.push(`${r2D(gx(lam))},${r2D(gy(662.607 / lam))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c2D.teal}" stroke-width="2.8"/>`)
  // census dots
  for (const [lam, lbl, lx, anchor] of [
    [400, '400 nm: 1.6565\u00D710\u207B\u00B2\u2077', 372, 'end'],
    [500, '500 nm: 1.3252\u00D710\u207B\u00B2\u2077', 447, 'end'],
    [600, '600 nm: 1.1043\u00D710\u207B\u00B2\u2077', 522, 'end'],
    [700, '700 nm: 9.4658\u00D710\u207B\u00B2\u2078', 597, 'end'],
  ] as Array<[number, string, number, string]>) {
    const pk = 662.607 / lam
    p.push(mod2DDot(gx(lam), gy(pk), c2D.orange, 4.5))
    p.push(mod2DTxt(lx, gy(pk) - 8, lbl, 10.5, c2D.orange, anchor))
  }
  // the ×1.75 bracket between the 400 and 700 census points
  p.push(mod2DLine(gx(400), gy(1.65652), gx(400), 116, c2D.mid, 1.2, '3 4'))
  p.push(mod2DLine(gx(700), gy(0.94658), gx(700), 116, c2D.mid, 1.2, '3 4'))
  p.push(mod2DArrow(gx(400), 110, gx(700), 110, c2D.tealInk, 1.8))
  p.push(mod2DTxt((gx(400) + gx(700)) / 2, 102, '\u00D71.75 = 700/400', 11.5, c2D.tealInk, 'middle', '700'))
  // the X-ray off-scale note
  p.push(mod2DRect(490, 56, 220, 46, c2D.panel, c2D.sep, 1.6))
  p.push(mod2DTxt(600, 74, 'X-ray at 0.1 nm:', 10.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(600, 92, '6.6261\u00D710\u207B\u00B2\u2074 kg m/s (5000\u00D7)', 11, c2D.orange, 'middle', '700'))
  // x ticks
  for (const lam of [200, 400, 500, 600, 700, 800]) {
    p.push(mod2DLine(gx(lam), y0, gx(lam), y0 + 6, c2D.mid, 1.6))
    p.push(mod2DTxt(gx(lam), y0 + 22, `${lam}`, 10.5, c2D.mid, 'middle'))
  }
  p.push(mod2DTxt(680, y0 + 40, '800 nm \u2192', 10.5, c2D.mid, 'end'))
  return mod2DSvg(720, 280, 'Photon momentum against wavelength: the inverse curve p = h/lambda with the visible census and the X-ray far off scale', p)
}

/* Fig 3 — the sail pressure panel: absorb vs reflect, the bar census */
const mod2DFig3 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(380, 24, 'RADIATION PRESSURE AT THE SOLAR CONSTANT', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(380, 42, 'I = 1361 W/m\u00B2 \u2014 absorbing 4.540\u00D710\u207B\u2076 Pa, reflecting 9.080\u00D710\u207B\u2076 Pa', 11, c2D.mid, 'middle'))
  // left mini-panel: absorbing
  p.push(mod2DRect(40, 60, 320, 120, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(200, 80, 'ABSORBING SAIL', 11.5, c2D.tealInk, 'middle', '700'))
  for (const yy of [95, 120, 145]) {
    p.push(mod2DArrow(60, yy, 140, yy, c2D.amber, 2.2))
  }
  p.push(mod2DTxt(100, 88, 'sunlight', 10.5, c2D.mid, 'middle'))
  p.push(mod2DRect(160, 82, 14, 78, c2D.ink, c2D.ink, 1.5))
  p.push(mod2DTxt(167, 172, 'the photon stops', 10.5, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(245, 112, 'stops: \u0394p = p', 11, c2D.orange, 'start', '700'))
  // right mini-panel: mirror
  p.push(mod2DRect(400, 60, 320, 120, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(560, 80, 'MIRROR SAIL', 11.5, c2D.tealInk, 'middle', '700'))
  for (const yy of [95, 120, 145]) {
    p.push(mod2DArrow(420, yy, 500, yy, c2D.amber, 2.2))
    p.push(mod2DArrow(540, yy, 620, yy, c2D.amber, 2.2))
  }
  p.push(mod2DRect(520, 82, 14, 78, c2D.teal, c2D.teal, 1.5))
  p.push(mod2DTxt(527, 172, 'the photon rebounds', 10.5, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(580, 112, 'reverses: \u0394p = 2p', 11, c2D.orange, 'middle', '700'))
  // the pressure bars
  const yb = 280
  p.push(mod2DLine(80, yb, 680, yb, c2D.ink, 2))
  p.push(mod2DRect(180, yb - 50, 120, 50, c2D.teal, c2D.teal, 1.5))
  p.push(mod2DRect(380, yb - 100, 120, 100, c2D.orange, c2D.orange, 1.5))
  p.push(mod2DTxt(240, yb - 58, 'absorbing: 4.540\u00D710\u207B\u2076 Pa', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(440, yb - 108, 'reflecting: 9.080\u00D710\u207B\u2076 Pa', 11, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(310, yb - 118, 'exactly \u00D72', 11, c2D.red, 'middle', '700'))
  p.push(mod2DTxt(80, yb + 18, 'pressure scale \u00D710\u207B\u2076 Pa', 10.5, c2D.mid, 'start'))
  p.push(mod2DTxt(380, 312, '1000 m\u00B2 absorbing sail: F = 4.540\u00D710\u207B\u00B3 N \u2014 a 100 kg craft gains a = 4.54\u00D710\u207B\u2075 m/s\u00B2', 11.5, c2D.tealInk, 'middle', '700'))
  return mod2DSvg(760, 320, 'Radiation pressure at the solar constant: an absorbing surface takes I/c, a mirror takes 2I/c, and the 1000 square-metre sail census follows', p)
}

/* Fig 4 — the Compton billiard with the named shift */
const mod2DFig4 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(380, 24, 'THE PHOTON\u2013ELECTRON BILLIARD: THE SHIFT GETS ITS NAME', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(380, 42, 'Compton, 1923: X-rays off graphite \u2014 the wave picture has no room for this', 11, c2D.mid, 'middle'))
  // incoming photon
  p.push(mod2DWave(40, 200, 212, 200, 6, 5, c2D.teal, 2.4))
  p.push(`<polygon points="214,200 202,195 202,205" fill="${c2D.teal}"/>`)
  p.push(mod2DTxt(120, 176, 'incoming photon', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(120, 224, 'momentum p = h/\u03BB', 10.5, c2D.mid, 'middle'))
  // the electron at rest
  p.push(`<circle cx="240" cy="200" r="26" fill="${c2D.white}" stroke="${c2D.teal}" stroke-width="2.5"/>`)
  p.push(mod2DTxt(240, 205, 'e\u207B', 11, c2D.tealInk, 'middle', '700'))
  // scattered photon at 40 degrees
  const ox = 240 + 150 * Math.cos((40 * Math.PI) / 180)
  const oy = 200 - 150 * Math.sin((40 * Math.PI) / 180)
  p.push(mod2DWave(240, 200, ox, oy, 6, 5, c2D.orange, 2.4))
  p.push(mod2DTxt(368, 86, 'scattered photon', 11, c2D.orange, 'start', '700'))
  p.push(mod2DTxt(368, 102, '\u03BB\u2032 = \u03BB + \u0394\u03BB', 11, c2D.orange, 'start'))
  // angle arc
  const arc: string[] = []
  for (let a = 140; a <= 320; a += 6) {
    const rad = (a * Math.PI) / 180
    arc.push(`${r2D(240 + 45 * Math.cos(rad))},${r2D(200 - 45 * Math.sin(rad))}`)
  }
  p.push(`<polyline points="${arc.join(' ')}" fill="none" stroke="${c2D.amber}" stroke-width="1.8" stroke-dasharray="4 3"/>`)
  p.push(mod2DTxt(278, 162, '\u03B8', 12.5, c2D.amber, 'middle', '700'))
  // recoiling electron
  p.push(mod2DArrow(240, 200, 180, 270, c2D.red, 2.6))
  p.push(mod2DDot(180, 272, c2D.red, 4))
  p.push(mod2DTxt(150, 292, 'recoiling electron', 10.5, c2D.red, 'middle'))
  // the named-shift box
  p.push(mod2DRect(500, 66, 240, 184, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(620, 90, 'THE NAMED SHIFT', 12, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(620, 114, '\u0394\u03BB = \u03BB\u2032 \u2212 \u03BB', 12, c2D.ink, 'middle'))
  p.push(mod2DTxt(620, 138, '\u0394\u03BB = (h/m\u2091c)(1 \u2212 cos \u03B8)', 12.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(620, 164, 'the Compton wavelength:', 10.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(620, 182, 'h/(m\u2091c) = 2.426\u00D710\u207B\u00B9\u00B2 m', 11, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(620, 200, '= 2.426 pm (CODATA-2018)', 10.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(620, 222, 'shift(90\u00B0) = 2.426 pm', 11, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(620, 240, 'shift(180\u00B0) = 4.853 pm', 11, c2D.tealInk, 'middle'))
  p.push(mod2DTxt(380, 316, 'the shift depends ONLY on \u03B8 \u2014 no \u03BB, no material', 11.5, c2D.tealInk, 'middle', '700'))
  return mod2DSvg(760, 330, 'The Compton billiard: an X-ray photon scatters from a free electron at angle theta with the named shift, one Compton wavelength at 90 degrees and two at 180', p)
}

/* Fig 5 — the two-instrument ledger (the Dual Behaviour fold's body figure) */
const mod2DFig5 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(370, 24, 'ONE RADIATION, TWO FACES', 13.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(370, 42, 'the instrument decides which face shows', 11, c2D.mid, 'middle'))
  // left: wave face
  p.push(mod2DRect(30, 60, 330, 150, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(195, 84, 'WAVE FACE', 12.5, c2D.teal, 'middle', '700'))
  p.push(mod2DWave(250, 104, 330, 104, 5, 3, c2D.teal, 2))
  p.push(mod2DTxt(50, 110, 'interference \u2014 double slits add up', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(50, 130, 'diffraction \u2014 bending around edges', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(50, 150, 'polarisation \u2014 the transverse shake', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(50, 170, 'Maxwell\u2019s continuous field', 10.5, c2D.mid, 'start'))
  // right: particle face
  p.push(mod2DRect(380, 60, 330, 150, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(545, 84, 'PARTICLE FACE', 12.5, c2D.orange, 'middle', '700'))
  for (const xx of [560, 578, 596]) p.push(mod2DDot(xx, 104, c2D.orange, 4))
  p.push(mod2DTxt(400, 110, 'photoelectric ejection \u2014 h\u03BD vs \u03C6', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(400, 130, 'Compton collision \u2014 the billiard shift', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(400, 150, 'photons counted one by one', 11, c2D.tealInk, 'start'))
  p.push(mod2DTxt(400, 170, 'Einstein\u2019s 1905 quanta', 10.5, c2D.mid, 'start'))
  // bottom banner
  p.push(mod2DTxt(370, 232, 'p = h/\u03BB carries BOTH words: \u03BB the wave\u2019s wavelength, p the particle\u2019s momentum', 11.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(370, 250, 'JEE Unit 17 \u00B7 AP Physics 2: the exam calls it the dual nature of radiation', 10.5, c2D.mid, 'middle'))
  return mod2DSvg(740, 260, 'The two-instrument ledger: the same radiation shows a wave face to interference benches and a particle face to ejection and collision instruments', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (embedded inside exercise figures arrays)          */
/* ------------------------------------------------------------------ */

/* Sol Fig 6 — the momentum census bars */
const mod2DFig6 = (): string => {
  const p: string[] = []
  const rows: Array<[number, string]> = [
    [200, '3.3130\u00D710\u207B\u00B2\u2077'],
    [300, '2.2087\u00D710\u207B\u00B2\u2077'],
    [400, '1.6565\u00D710\u207B\u00B2\u2077'],
    [500, '1.3252\u00D710\u207B\u00B2\u2077'],
    [600, '1.1043\u00D710\u207B\u00B2\u2077'],
    [700, '9.4658\u00D710\u207B\u00B2\u2078'],
  ]
  p.push(mod2DTxt(350, 24, 'THE MOMENTUM CENSUS, p = h/\u03BB', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(350, 42, 'bars in units of 10\u207B\u00B2\u2077 kg m/s', 10.5, c2D.mid, 'middle'))
  let yy = 64
  for (const [lam, lbl] of rows) {
    const wpx = (662.607 / lam) * 132.8
    p.push(mod2DRect(170, yy, wpx, 22, c2D.teal, c2D.teal, 1.2))
    p.push(mod2DTxt(160, yy + 16, `${lam} nm`, 11, c2D.mid, 'end'))
    p.push(mod2DTxt(178 + wpx, yy + 16, lbl, 11, c2D.orange, 'start', '700'))
    yy += 34
  }
  p.push(mod2DLine(170, 55, 170, 256, c2D.ink, 2))
  p.push(mod2DTxt(640, 76, 'p(400)/p(700)', 10.5, c2D.tealInk, 'start'))
  p.push(mod2DTxt(640, 92, '= 700/400 = 1.75', 10.5, c2D.tealInk, 'start', '700'))
  p.push(mod2DRect(60, 262, 620, 26, c2D.panel2, c2D.sep, 1.6))
  p.push(mod2DTxt(370, 280, 'X-ray 0.1 nm: p = 6.6261\u00D710\u207B\u00B2\u2074 kg m/s \u2014 5000\u00D7 the 500 nm photon, off this chart', 11, c2D.tealInk, 'middle', '700'))
  return mod2DSvg(700, 290, 'The momentum census as bars: from 3.3130 at 200 nm down to 0.9466 at 700 nm in units of 10 to the minus 27 kg m/s, with the X-ray 5000-fold above', p)
}

/* Sol Fig 7 — the pressure arithmetic chain */
const mod2DFig7 = (): string => {
  const p: string[] = []
  p.push(mod2DTxt(350, 24, 'THE PRESSURE ARITHMETIC', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(350, 42, 'I = 1361 W/m\u00B2 at Earth\u2019s orbit (the solar constant)', 10.5, c2D.mid, 'middle'))
  // box 1
  p.push(mod2DRect(40, 70, 150, 60, c2D.white, c2D.teal, 1.8))
  p.push(mod2DTxt(115, 95, 'I = 1361 W/m\u00B2', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(115, 112, 'solar constant', 9.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(190, 100, 240, 100, c2D.amber, 2.2))
  p.push(mod2DTxt(215, 92, '\u00F7 c', 10.5, c2D.amber, 'middle', '700'))
  // box 2
  p.push(mod2DRect(240, 70, 150, 60, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(315, 92, 'P = I/c', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(315, 110, '4.540\u00D710\u207B\u2076 Pa', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(315, 124, 'absorbing', 9.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(390, 100, 440, 100, c2D.amber, 2.2))
  p.push(mod2DTxt(415, 92, '\u00D72 (mirror)', 10.5, c2D.amber, 'middle', '700'))
  // box 3
  p.push(mod2DRect(440, 70, 180, 60, c2D.panel, c2D.sep, 1.8))
  p.push(mod2DTxt(530, 92, 'P = 2I/c', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(530, 110, '9.080\u00D710\u207B\u2076 Pa', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(530, 124, 'reflecting', 9.5, c2D.mid, 'middle'))
  // down to force
  p.push(mod2DArrow(315, 130, 315, 170, c2D.amber, 2.2))
  p.push(mod2DTxt(330, 156, '\u00D7 A = 1000 m\u00B2', 10.5, c2D.amber, 'start', '700'))
  p.push(mod2DRect(240, 170, 150, 60, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(315, 192, 'F = P\u00B7A', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(315, 210, '4.540\u00D710\u207B\u00B3 N', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(315, 224, '1000 m\u00B2 sail', 9.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(390, 200, 440, 200, c2D.amber, 2.2))
  p.push(mod2DTxt(415, 192, '\u00F7 m = 100 kg', 10.5, c2D.amber, 'middle', '700'))
  // box 5
  p.push(mod2DRect(440, 170, 180, 60, c2D.panel2, c2D.sep, 1.8))
  p.push(mod2DTxt(530, 192, 'a = F/m', 11, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(530, 210, '4.54\u00D710\u207B\u2075 m/s\u00B2', 11.5, c2D.orange, 'middle', '700'))
  p.push(mod2DTxt(530, 224, 'the craft gains speed', 9.5, c2D.mid, 'middle'))
  p.push(mod2DTxt(350, 258, 'double the area \u2192 double the force (F \u221D A); double the mass \u2192 halve the acceleration', 10.5, c2D.tealInk, 'middle'))
  return mod2DSvg(700, 270, 'The pressure arithmetic chain: 1361 over c gives 4.540 times ten to the minus 6 Pa absorbing, double for a mirror, times the sail area gives the force, over the mass gives the acceleration', p)
}

/* Sol Fig 8 — the shift census: Δλ against θ */
const mod2DFig8 = (): string => {
  const p: string[] = []
  const x0 = 80, y0 = 230, Wp = 540
  const gx = (th: number): number => x0 + (th / 180) * Wp
  const gy = (d: number): number => y0 - (d / 5) * 160
  p.push(mod2DTxt(350, 24, 'THE SHIFT CENSUS: \u0394\u03BB(\u03B8) = (h/m\u2091c)(1 \u2212 cos \u03B8)', 13, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(350, 42, 'in picometres \u2014 angle-only, no \u03BB dependence', 10.5, c2D.mid, 'middle'))
  p.push(mod2DArrow(x0, y0, 660, y0, c2D.ink, 2.2))
  p.push(mod2DArrow(x0, y0, x0, 60, c2D.ink, 2.2))
  p.push(mod2DTxt(656, 250, '\u03B8', 11.5, c2D.ink, 'end'))
  p.push(mod2DTxt(72, 64, '\u0394\u03BB (pm)', 11, c2D.ink, 'end'))
  for (const g of [1, 2, 3, 4, 5]) {
    p.push(mod2DLine(x0, gy(g), 620, gy(g), c2D.grid, 0.8))
    p.push(mod2DTxt(74, gy(g) + 4, `${g}`, 10.5, c2D.mid, 'end'))
  }
  const pts: string[] = []
  for (let th = 0; th <= 180; th += 4) {
    const d = 2.4263 * (1 - Math.cos((th * Math.PI) / 180))
    pts.push(`${r2D(gx(th))},${r2D(gy(d))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c2D.teal}" stroke-width="2.8"/>`)
  // dashed guides + census dots
  p.push(mod2DLine(x0, gy(2.4263), gx(90), gy(2.4263), c2D.sep, 1.4, '4 4'))
  p.push(mod2DLine(x0, gy(4.8526), gx(180), gy(4.8526), c2D.sep, 1.4, '4 4'))
  p.push(mod2DDot(gx(90), gy(2.4263), c2D.orange, 4.5))
  p.push(mod2DTxt(gx(90), gy(2.4263) - 10, '90\u00B0: 2.426 pm', 11, c2D.orange, 'middle', '700'))
  p.push(mod2DDot(gx(180), gy(4.8526), c2D.orange, 4.5))
  p.push(mod2DTxt(gx(180) - 8, gy(4.8526) - 10, '180\u00B0: 4.853 pm', 11, c2D.orange, 'end', '700'))
  p.push(mod2DTxt(120, 214, '\u03B8 = 0\u00B0: no shift', 10.5, c2D.mid, 'start'))
  for (const th of [0, 45, 90, 135, 180]) {
    p.push(mod2DLine(gx(th), y0, gx(th), y0 + 6, c2D.mid, 1.6))
    p.push(mod2DTxt(gx(th), y0 + 20, `${th}\u00B0`, 10.5, c2D.mid, 'middle'))
  }
  p.push(mod2DRect(420, 178, 240, 46, c2D.panel, c2D.sep, 1.6))
  p.push(mod2DTxt(540, 196, 'the SAME shift for every incident \u03BB', 10.5, c2D.tealInk, 'middle', '700'))
  p.push(mod2DTxt(540, 212, '0.05 nm or 0.20 nm: both 2.426 pm at 90\u00B0', 10, c2D.mid, 'middle'))
  return mod2DSvg(700, 270, 'The Compton shift census: delta lambda climbs from zero at 0 degrees through one Compton wavelength 2.426 pm at 90 degrees to 4.853 pm at 180', p)
}

/* ================================================================== */
/* lesson 2.4 — Photons Have Momentum                                  */
/* ================================================================== */
export const lessonMod2D: Lesson = {
  id: 'mod-photons-have-momentum',
  number: '2.4',
  title: 'Photons Have Momentum',
  concepts: [
    'photon momentum',
    'massless shell',
    'radiation pressure',
    'solar constant',
    'solar sail',
    'dual behaviour of radiation',
    'Compton shift',
    'Compton wavelength',
  ],
  objectives: [
    'derive p = E/c = h/\u03BB from the massless shell E\u00B2 = p\u00B2c\u00B2 + m\u00B2c\u2074 with m = 0',
    'compute photon momenta across the spectrum and compare their magnitudes against everyday momentum scales',
    'derive radiation pressure P = I/c for an absorbing surface and P = 2I/c for a perfect reflector at normal incidence',
    'evaluate the pressure census at the solar constant I = 1361 W/m\u00B2 and size the solar-sail force and acceleration',
    'state the two-instrument ledger of dual behaviour and sort real instruments into wave face and particle face',
    'name the Compton shift \u0394\u03BB = (h/m\u2091c)(1 \u2212 cos \u03B8), evaluate it at 90\u00B0 and 180\u00B0, and locate the full craft in chapter 4',
  ],
  prerequisites: ['mod-einsteins-equation', 'mod-stopping-potential'],
  sources: ['codata-2018', 'einstein-1905', 'ipho-syllabus'],
  blocks: [
    /* ---------------- section 1: the opening ---------------- */
    { kind: 'heading', text: 'Momentum: the Missing Half of the Photon' },
    { kind: 'para', text: 'Lesson 2.1 handed the light quantum its energy, $E = h\\nu$, and lesson 2.2 made that energy measurable with a stopping potential. But energy is only half of a particle\u2019s mechanical identity. A thrown ball carries energy \u2014 and momentum; a cue ball transfers both, and billiards is played with the second as much as the first. So the question this lesson answers is unavoidable: if light really comes in particles, those particles must carry momentum, and the theory must say how much. The answer will turn out to be one division \u2014 $p = h/\\lambda$ \u2014 and it will turn out to be the key that unlocks radiation pressure, solar sails, and the 1923 discovery that finally forced physicists to take the photon seriously as a billiard ball.' },
    { kind: 'para', text: 'The suspicion that light pushes is older than the quantum theory by three centuries. Johannes Kepler, watching comet tails in 1610, proposed that the Sun\u2019s light itself blows the tail backward \u2014 away from the Sun, always, whatever direction the comet travels. He was right for the wrong reasons: sunlight really does push the fine dust of a comet\u2019s tail more strongly than gravity pulls it (the dust grains are tiny and their area-to-mass ratio is huge). But for centuries the push was a conjecture without a number. It was James Clerk Maxwell who, in 1865, extracted the prediction from his equations of the electromagnetic field: a beam of light falling on a surface exerts a pressure proportional to its intensity. The classical theory said light pushes. What it could not say \u2014 what it had no vocabulary for \u2014 was that the push comes in packets.' },
    { kind: 'para', text: 'Einstein\u2019s 1905 light-quantum paper, the one lesson 2.1 built its case on, ends with exactly this gift. Having proposed that the energy of light is localised in quanta of size $h\\nu$, Einstein pointed out that each quantum must also carry momentum \u2014 and by the symmetry of a wave packet moving at $c$, the momentum must be $h\\nu/c$, which is $h/\\lambda$ written in the wavelength\u2019s language. He then proposed a test: radiation pressure, and the deflection of tiny suspended particles by light. The quantum of momentum was born in the same annus mirabilis as the quantum of energy, a full eighteen years before anyone scattered one off an electron and watched it happen.' },
    { kind: 'para', text: 'There is a paradox sitting in plain sight, and it is worth staring at before we compute anything. Newton defined momentum as mass times velocity, $p = mv$. But a photon\u2019s rest mass is exactly zero, and it moves at $c$ \u2014 so $mv$ reads $0 \\times c$, which is zero, which is wrong. The photon carries real, measurable momentum; radiation pressure is real; comet tails are real. The resolution is not a cleverer definition of \u201Ceffective mass\u201D but a stricter one: relativity redefines momentum through energy, and for a massless particle the two are the same quantity in different units. Momentum without mass is not a contradiction \u2014 it is the definition.' },
    { kind: 'para', text: 'The route through this lesson: first the massless shell, the one-line relativity argument that converts the photon\u2019s energy into its momentum; then the census \u2014 the actual momenta of visible and X-ray photons, pinned to nine digits; then the push, radiation pressure at the solar constant; then the sail, where the census turns into engineering; then the two folds this lesson hosts \u2014 the dual behaviour of matter, the exam\u2019s two-instrument ledger, and the Compton shift, the formula that got its discoverer a Nobel Prize and this book a chapter 4.' },

    /* ---------------- section 2: the massless shell ---------------- */
    { kind: 'heading', text: 'From the Massless Shell: E = pc' },
    { kind: 'para', text: 'Special relativity compresses the whole dynamics of a free particle into one invariant relation between energy and momentum. It is not a dynamical law \u2014 it says nothing about forces \u2014 it is a bookkeeping constraint: whatever the particle is doing, its energy and momentum must land on this curve. The relation reads' },
    { kind: 'equation', latex: 'E^2 = p^2c^2 + m^2c^4', note: 'the relativistic energy\u2013momentum relation; the last term is the rest energy $mc^2$, the floor a massive particle can never go below.' },
    { kind: 'para', text: 'Read the relation by mass. For a massive particle at rest, $p = 0$, and what survives is $E = mc^2$: the rest energy, the particle\u2019s minimum. Moving, it carries more \u2014 the $p^2c^2$ term. But for a photon the rest mass $m$ is exactly zero, and the floor vanishes: the relation collapses to $E^2 = p^2c^2$, hence $E = pc$. A massless particle has no energy ledger apart from its momentum. Its energy IS its momentum, counted in different units \u2014 joules on one side, kilogram-metres per second times $c$ on the other. In the energy\u2013momentum plane, the photon lives on the straight line $E = pc$, the massless shell, and nowhere else; massive particles ride above it, forever separated by their rest energy.' },
    { kind: 'derivation', title: 'Momentum from the massless shell', statement: 'One invariant, one substitution, one division: the whole photon momentum formula, from relativity\u2019s constraint to Planck\u2019s constant over the wavelength.', steps: [
      { label: 'The invariant', formula: 'E^2 = p^2c^2 + m^2c^4', explanation: 'Every observed (E, p) pair of a free particle satisfies this one relation; nothing about the particle\u2019s inner machinery enters.' },
      { label: 'Set m = 0', formula: 'E^2 = p^2c^2 \\;\\Rightarrow\\; E = pc', explanation: 'A massless particle has no rest-energy floor: its energy is its momentum in energy units. The $E = -pc$ branch is the antiparticle\u2019s, on the same shell.' },
      { label: 'Insert the quantum', formula: 'pc = h\\nu \\;\\Rightarrow\\; p = \\frac{h\\nu}{c}', explanation: 'Lesson 2.1 fixed the energy packet, $E = h\\nu$; the shell now prices its momentum as the same packet divided by $c$.' },
      { label: 'Trade \u03BD for \u03BB', formula: 'c = \\nu\\lambda \\;\\Rightarrow\\; p = \\frac{h}{\\lambda}', explanation: 'One division turns the frequency form into the wavelength form \u2014 and the wave word $\u03BB$ has walked into the particle word $p$.' },
    ], result: '$p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}$ \u2014 a particle with no rest mass still carries momentum, priced entirely by its wavelength.' },
    { kind: 'para', text: 'Look hard at $p = h/\\lambda$, because it is the hinge of the whole chapter. The left-hand side, momentum, is the particle word \u2014 the quantity billiards is played with, the quantity that pushes walls and knocks electrons flying. The right-hand side is the wave word \u2014 wavelength, the spacing of the very fringes that proved light was a wave in the first place. Planck\u2019s constant sits between them as the exchange rate. The formula does not say light is a particle or a wave; it says the two descriptions are two readings of one ledger, and it prices the conversion. That double reading has a name \u2014 the dual behaviour of matter \u2014 and this lesson hosts the fold that formalises it below.' },
    { kind: 'equation', latex: 'p = \\frac{E}{c} = \\frac{h\\nu}{c} = \\frac{h}{\\lambda}', note: 'the photon momentum, in all three of its costumes: energy over $c$, frequency form, wavelength form.' },
    { kind: 'figure', caption: 'The massless shell: a particle with m = 0 must ride the straight line E = pc \u2014 and riding it, the photon\u2019s energy and momentum are the same thing in different units. The two orange dots are the pinned visible census: the 700 nm photon sits near the origin with 1.771 eV of energy and 9.4658\u00D710\u207B\u00B2\u2078 kg m/s of momentum; the 400 nm photon is far out on the same line with 3.100 eV and 1.6565\u00D710\u207B\u00B2\u2077 kg m/s. Same line, different distance \u2014 wavelength buys position on the shell.', svg: mod2DFig1() },
    { kind: 'callout', tone: 'warn', title: 'No mass, yet momentum', text: 'Newton\u2019s $p = mv$ goes silent for $m = 0$; the shell $E = pc$ takes over. A photon\u2019s momentum is never mass times velocity \u2014 it is energy divided by $c$. The exam trap is to reason \u201Crest mass zero, therefore momentum zero\u201D: the premise is right, the inference is not. Radiation pressure, comet tails and the whole of this lesson exist because that inference fails.' },
    { kind: 'para', text: 'One bookkeeping convenience before the numbers. Since $E = pc$, momentum is often quoted in energy units: $pc$ in electron-volts. The chapter\u2019s pinned conversion constant $hc = 1239.841984$ eV\u00B7nm then does double duty, because $p\\lambda = h$, so $pc \\cdot \\lambda = hc$ in the same units. For the 500 nm photon at the centre of the chapter\u2019s census, $E = 2.480$ eV and therefore $pc = 2.480$ eV: the momentum, quoted in energy units, equals the energy. Dividing by $c$ converts to kilogram-metres per second, and that division is the next section\u2019s whole business.' },

    /* ---------------- section 3: the census ---------------- */
    { kind: 'heading', text: 'Momentum by the Numbers' },
    { kind: 'para', text: 'A formula this short deserves a census. Planck\u2019s constant is $6.62607015\\times10^{-34}$ J\u00B7s, exact by definition since 2019, so $p = h/\\lambda$ is a single division and there is nowhere to hide. At the chapter\u2019s working wavelength, 500 nm of green light, the division gives $p = 1.3252\\times10^{-27}$ kg m/s. To feel the scale: a snail of one gram crawling at one millimetre per second carries $10^{-6}$ kg m/s \u2014 twenty-one orders of magnitude more. One photon of sunlight pushes less than anything you have ever felt. And yet through a window of one square metre on a sunny day flow $3.4\\times10^{21}$ photons each second, and their momenta add up to something measurable \u2014 that is the story of the next section.' },
    { kind: 'table', caption: 'The pinned census: photon energy and momentum across the spectrum. Momentum climbs as wavelength falls \u2014 and the instrument face follows, wave benches at the bottom of the table, the Compton billiard at its top.', head: ['wavelength \u03BB', 'energy E = hc/\u03BB', 'momentum p = h/\u03BB', 'where the quantum shows'], rows: [
      ['0.1 nm (X-ray)', '12.398 keV', '6.6261\u00D710\u207B\u00B2\u2074 kg m/s', 'particle face \u2014 the Compton billiard'],
      ['400 nm (violet)', '3.100 eV', '1.6565\u00D710\u207B\u00B2\u2077 kg m/s', 'photocells of high work function'],
      ['500 nm (green)', '2.480 eV', '1.3252\u00D710\u207B\u00B2\u2077 kg m/s', 'the chapter\u2019s working wavelength'],
      ['600 nm (orange)', '2.066 eV', '1.1043\u00D710\u207B\u00B2\u2077 kg m/s', 'the sodium threshold\u2019s far side'],
      ['700 nm (red)', '1.771 eV', '9.4658\u00D710\u207B\u00B2\u2078 kg m/s', 'wave face \u2014 interference benches'],
    ] },
    { kind: 'para', text: 'The census has one law written all over it: momentum is inversely proportional to wavelength. Double the wavelength, halve the momentum \u2014 the ratio is exact, not approximate, because $h$ cancels: $p(\\lambda_1)/p(\\lambda_2) = \\lambda_2/\\lambda_1$. The pinned pair to remember is the visible bracket: the 400 nm violet photon carries 1.75 times the momentum of the 700 nm red photon, and $1.75 = 700/400$ exactly. In the same spirit the 500 nm photon beats the 600 nm photon by a clean factor of 1.2. No physics beyond one division is doing any work here \u2014 which is precisely why examiners love the ratio questions: they test whether you carry the inverse law in your head.' },
    { kind: 'figure', caption: 'The inverse law at work: p = h/\u03BB drawn as the exact hyperbola, with the pinned census dots \u2014 1.6565, 1.3252, 1.1043 and 0.9466 (all \u00D710\u207B\u00B2\u2077 kg m/s) at 400, 500, 600 and 700 nm. The bracket spanning the visible band reads \u00D71.75 = 700/400: violet momentum versus red. The X-ray point at 0.1 nm would sit 5000 times higher than the top of this frame.', svg: mod2DFig2() },
    { kind: 'para', text: 'Now the far end of the census, where the numbers stop being quaint. An X-ray photon of wavelength 0.1 nm \u2014 five thousand times shorter than green light \u2014 carries $p = 6.6261\\times10^{-24}$ kg m/s: exactly 5000 times the 500 nm value, by the same inverse law. That is the momentum regime where photons begin to push electrons around like respectable billiard balls, and it is no accident that the scattering experiment which finally demonstrated photon momentum (section 6 below) was done with X-rays. Compare regimes properly: hand the electron\u2019s worth of 2.480 eV to a real electron instead of a photon and the electron\u2019s momentum is $\\sqrt{2mE} \\approx 8.5\\times10^{-25}$ kg m/s \u2014 some 640 times the photon\u2019s. Equal energy does not mean equal momentum; the massless carrier is the lightweight of the two.' },
    { kind: 'callout', tone: 'insight', title: 'Twelve orders of wavelength, one law', text: 'From 700 nm red light to the 0.1 nm X-ray the wavelength shrinks by 7000\u00D7 and the momentum swells by the same factor: $9.4658\\times10^{-28}$ \u2192 $6.6261\\times10^{-24}$ kg m/s. One division \u2014 $p = h/\\lambda$ \u2014 spans the whole register. The inverse law is the cheapest formula in the chapter and the most re-asked.' },
    { kind: 'terms', items: [
      { term: 'photon momentum', def: 'the momentum a light quantum carries: $p = E/c = h/\\lambda$ \u2014 nonzero despite zero rest mass, priced entirely by the wavelength.' },
      { term: 'massless shell', def: 'the line $E = pc$ in the energy\u2013momentum plane: the only place a particle with $m = 0$ can live, and the constraint that hands the photon its momentum.' },
    ] },

    /* ---------------- section 4: radiation pressure ---------------- */
    { kind: 'heading', text: 'Radiation Pressure: Light That Pushes' },
    { kind: 'para', text: 'Momentum delivered to a surface per unit area per unit time is, by definition, a pressure \u2014 the same definition that lets a gas push a piston with $p = nkT$. Photons are simply a very sparse gas with very fast molecules. When a photon is absorbed by a wall, the wall must swallow its momentum whole: one $h/\\lambda$ per photon. When a photon is reflected by a perfect mirror, the wall must do more \u2014 first cancel the incoming momentum, then supply the outgoing momentum in the reversed direction \u2014 so each reflected photon pays $2h/\\lambda$. Count the photons striking per second, multiply by what each pays, divide by the area, and the pressure falls out. Remarkably, the wavelength cancels from the final answer: violet light and infrared light of the same intensity push equally hard.' },
    { kind: 'derivation', title: 'Radiation pressure, from the photon census', statement: 'A collimated beam carries energy and momentum in a fixed ratio: each joule of light drags in exactly 1/c kilogram-metres per second of momentum. Pressure is that delivery rate per square metre \u2014 and the wavelength never survives the arithmetic.', steps: [
      { label: 'Flux of photons', formula: '\\dot{N} = \\frac{I\\,A}{E_{\\text{ph}}}', explanation: 'A beam of intensity $I$ sweeps energy $I \\cdot A$ through an area $A$ each second; dividing by the photon energy $E_{\\text{ph}}$ counts photons per second.' },
      { label: 'Momentum each one carries', formula: 'p_{\\text{ph}} = \\frac{E_{\\text{ph}}}{c}', explanation: 'The massless shell again: momentum is energy over $c$ \u2014 every joule carries the same momentum whether violet or infrared.' },
      { label: 'Absorbing wall', formula: 'P = \\frac{\\dot{N}\\,p_{\\text{ph}}}{A} = \\frac{I}{c}', explanation: 'An absorbed photon hands the wall its whole momentum; momentum delivered per area per time is pressure \u2014 the intensity divided by the speed of light.' },
      { label: 'Mirror wall', formula: 'P = \\frac{\\dot{N}\\,(2p_{\\text{ph}})}{A} = \\frac{2I}{c}', explanation: 'A perfect reflector must also cancel the rebounding photon\u2019s momentum, so each photon pays $2p$ \u2014 exactly double, wavelength again cancelled.' },
    ], result: '$P_{\\text{abs}} = \\dfrac{I}{c}$ \u2014 and a perfect mirror pays exactly twice: $P_{\\text{ref}} = \\dfrac{2I}{c}$.' },
    { kind: 'equation', latex: 'P_{\\text{absorb}} = \\frac{I}{c} \\qquad P_{\\text{reflect}} = \\frac{2I}{c}', note: 'radiation pressure at normal incidence; the mirror pays double because it must also reverse the photon\u2019s outgoing momentum.' },
    { kind: 'para', text: 'Evaluate the pair at the one intensity the Sun pins for us. At Earth\u2019s orbit the solar flux is $I = 1361$ W/m\u00B2, the solar constant \u2014 the same number the chapter\u2019s energy census used. An absorbing black surface facing the Sun therefore feels $P = 1361/299792458 = 4.540\\times10^{-6}$ pascals, and a perfect mirror feels $9.080\\times10^{-6}$ pascals, exactly twice. For comparison, the atmosphere on your shoulders presses with 101325 pascals: sunlight\u2019s push is some 22 billion times gentler. Nobody feels it; but nothing in space absorbs it away either, and the number is honest, pinned arithmetic \u2014 intensity divided by an exact constant.' },
    { kind: 'figure', caption: 'Radiation pressure made concrete: an absorbing wall takes one photon-momentum per photon, a mirror takes two, and at the solar constant the pressures are 4.540\u00D710\u207B\u2076 Pa and 9.080\u00D710\u207B\u2076 Pa \u2014 the \u00D72 is exact. The bar census below the panels sets up the sail arithmetic: 1000 m\u00B2 of absorbing sail collects 4.540\u00D710\u207B\u00B3 newtons, and a 100 kg craft gains 4.54\u00D710\u207B\u2075 m/s\u00B2.', svg: mod2DFig3() },
    { kind: 'callout', tone: 'insight', title: 'Tiny pressure, free forever', text: '$4.540\\times10^{-6}$ Pa is about 22 billion times lighter than the atmosphere\u2019s 101325 Pa \u2014 but sunlight never refuels and never tires. Rockets pay for every newton-second with propellant; a sail collects its push from a star for the price of geometry. The exam gives you $I/c$ and $2I/c$; the engineering gives you the rest.' },

    /* ---------------- section 5: the sail ---------------- */
    { kind: 'heading', text: 'The Solar-Sail Census' },
    { kind: 'para', text: 'Turn the pressure into a spacecraft. Force is pressure times area, so the absorbing sail of the census \u2014 $A = 1000$ m\u00B2, a square 32 metres on a side \u2014 collects $F = 4.540\\times10^{-6} \\times 1000 = 4.540\\times10^{-3}$ newtons: the weight of about half a gram on Earth. Give the craft a mass of 100 kg and Newton\u2019s second law delivers $a = F/m = 4.54\\times10^{-5}$ m/s\u00B2. Small \u2014 a car does 0 to 100 in terms of $3$ m/s\u00B2 \u2014 but the sail pays no propellant bill, and the push never stops while the Sun is up. Sustained for one year ($3.156\\times10^7$ s) that acceleration adds $4.54\\times10^{-5} \\times 3.156\\times10^7 \\approx 1.43$ km/s of velocity, for free, every year.' },
    { kind: 'example', title: 'A 1000 m\u00B2 absorbing solar sail rides at Earth\u2019s orbit. Find the pressure it feels, the force on it, and the acceleration of its 100 kg craft.', steps: [
      'Sol. Split the chain: pressure first, then force, then acceleration.',
      'Take the pressure: absorbing, so $P = I/c = 1361/299792458 = 4.540\\times10^{-6}$ Pa.',
      'Now, the force: pressure times area $= 4.540\\times10^{-6} \\times 1000 = 4.540\\times10^{-3}$ N.',
      'Now, the acceleration: $a = F/m = 4.540\\times10^{-3}/100 = 4.54\\times10^{-5}$ m/s\u00B2.',
      'Check: doubling the sail area to 2000 m\u00B2 would double $F$ to $9.080\\times10^{-3}$ N and the acceleration to $9.08\\times10^{-5}$ m/s\u00B2 \u2014 the push is pure geometry.',
      'Hence the Sun, through sunlight alone, drags the craft at $4.54\\times10^{-5}$ m/s\u00B2 \u2014 about 1.43 km/s of extra speed per year, for free.',
    ], answer: 'P = 4.540\u00D710\u207B\u2076 Pa; F = 4.540\u00D710\u207B\u00B3 N; a = 4.54\u00D710\u207B\u2075 m/s\u00B2 (\u2248 1.43 km/s of free \u0394v per year)' },
    { kind: 'para', text: 'The census has two levers, and both are worth naming because the exam pulls them. Area: force is linear in $A$, so doubling the sail area doubles the force \u2014 a 500 m\u00B2 sail takes 2.270\u00D710\u207B\u00B3 N and a 2000 m\u00B2 sail takes 9.080\u00D710\u207B\u00B3 N, always at the same intensity. Mass: acceleration is inversely proportional to $m$, so the same 1000 m\u00B2 sail drags a 200 kg craft at $2.27\\times10^{-5}$ m/s\u00B2, exactly half. And reflectivity: a mirror doubles everything at a stroke, since $2I/c$ replaces $I/c$ \u2014 the same 1000 m\u00B2 as a perfect reflector delivers 9.080\u00D710\u207B\u00B3 N and $9.08\\times10^{-5}$ m/s\u00B2. Three levers, one pressure, no new physics beyond this lesson\u2019s two pinned formulas.' },

    /* ---------------- FOLD 1 (section): Dual Behaviour of Matter ---------------- */
    { kind: 'heading', text: 'Dual Behaviour of Matter' },
    { kind: 'para', text: 'Two facts sit side by side in every laboratory, refusing to merge into one picture. Shine light through a double-slit bench and it interferes \u2014 bands of bright and dark that only a wave, superposing over two paths, can draw. Shine the same light on a vacuum photocell and electrons come out one quantum at a time, $K_{max} = h\\nu - \\phi$ \u2014 a behaviour only a particle census can explain. Neither instrument lies. The fringes are real; the ejected electrons are real. What the classical mind lacked was permission to hold both truths at once. Radiation is said to show dual behaviour when the experiment performed on it decides which face appears: wavelength-scale instruments \u2014 slits, gratings, interferometers \u2014 always see the wave; collision-scale instruments \u2014 photocells, X-ray scatterers \u2014 always see the particle.' },
    { kind: 'callout', tone: 'definition', title: 'Dual behaviour of radiation', text: 'Radiation is said to exhibit dual behaviour when it presents a wave face (interference, diffraction, polarisation \u2014 the superposition of amplitudes) to wavelength-scale instruments and a particle face (photoelectric ejection, photon collisions \u2014 the exchange of quanta) to particle-scale instruments. The two faces are not alternating opinions but two readings of one entity, joined quantitatively by $E = h\\nu$ and $p = h/\\lambda$. Symbolically: an interference bench interrogates the wave, a photocell interrogates the particle \u2014 and the answer each returns is the truth about the same light.' },
    { kind: 'para', text: 'The ledger is best carried as an inventory \u2014 for each instrument, which face does it interrogate, and what does it read out:' },
    { kind: 'list', marker: 'roman', items: [
      'double-slit bench and diffraction grating: wave face \u2014 fringes whose spacing is set by the wavelength $\u03BB$; the particle census has no room for cancelled light plus bright light from nothing',
      'thin-film colours and interferometers: wave face \u2014 phase differences between paths, again pure $\u03BB$ bookkeeping',
      'vacuum photocell: particle face \u2014 one photon kicks out one electron, $K_{max} = h\u03BD \u2212 \u03C6$, intensity changing the count but never the energy',
      'X-ray scattering off electrons (the Compton billiard, section 6): particle face \u2014 wavelength changes on collision exactly as momentum conservation demands',
    ] },
    { kind: 'figure', caption: 'The two-instrument ledger: to the left, wavelength-scale benches read the wave face (interference, diffraction, polarisation); to the right, collision-scale instruments read the particle face (photoelectric ejection, the Compton billiard). The hinge that joins the columns is p = h/\u03BB \u2014 a wave\u2019s wavelength on the right side of the bar, a particle\u2019s momentum on the left.', svg: mod2DFig5() },
    { kind: 'para', text: 'Why must one entity carry both faces? Because $p = h/\\lambda$ forces it. The fringes prove the beam has a wavelength $\u03BB$; the shell proof proved a beam with energy also has momentum $p = h/\u03BB$; so the beam that draws fringes is the same beam that delivers momentum packets. Deny either face and the other collapses: a pure wave carries momentum smoothly, not in quanta \u2014 yet the photoelectric effect counts quanta; a pure particle stream cannot superpose with itself \u2014 yet fringes exist. The dual behaviour is not a compromise or a mood; it is what one invariant \u2014 Planck\u2019s constant standing between two readings \u2014 makes compulsory.' },
    { kind: 'example', title: 'Sort the bench: a double-slit assembly, a diffraction grating, a vacuum photocell, and a graphite X-ray scatterer \u2014 which face does each interrogate?', steps: [
      'Sol. Split by instrument: what does each one DO to the beam?',
      'Take the double slits and the grating: both superpose the beam across path differences of order $\u03BB$ and read out fringe patterns. Superposition is the wave\u2019s signature act \u2014 wave face.',
      'Now, the photocell: light ejects electrons one quantum at a time, $K_{max} = h\u03BD \u2212 \u03C6$, with brighter light raising the count but never the energy. One-for-one exchange \u2014 particle face.',
      'Now, the graphite scatterer: the X-ray leaves with a longer wavelength after colliding with an electron, a billiard\u2019s outcome. Momentum delivered in one packet \u2014 particle face.',
      'Hence the sorting: slits and grating \u2192 wave face; photocell and Compton scatterer \u2192 particle face \u2014 and the instrument, not the light, picks the face.',
    ], answer: 'double slits and grating \u2192 wave face (fringes); photocell and graphite scatterer \u2192 particle face (quanta exchanged)' },
    { kind: 'callout', tone: 'exam', title: 'Where the exam lives', text: 'JEE Main and Advanced carry the ledger as Unit 17, \u201CDual Nature of Radiation and Matter\u201D: expect the two-instrument sorting, $p = h/\u03BB$ numerics, and radiation pressure $I/c$ and $2I/c$ at normal incidence. AP Physics 2 phrases the same census through the photon model of light and wave\u2013particle duality; the IPhO syllabus lists photon momentum among its quantum-physics essentials. The sorting question is nearly free marks if the inventory above is memorised.' },

    /* ---------------- FOLD 2 (section): Compton Named ---------------- */
    { kind: 'heading', text: 'Compton Named' },
    { kind: 'para', text: 'In 1923 Arthur Compton did the experiment that made photon momentum undeniable. He scattered X-rays off graphite and watched the scattered beam: alongside the incoming wavelength, a second, longer wavelength appeared. The wave theory of scattering \u2014 Thomson\u2019s \u2014 had no room for this: an electron driven by a passing wave should re-radiate at exactly the driving frequency, so the wavelength should survive the collision unchanged. But treat the encounter as billiards \u2014 one photon of momentum $p = h/\\lambda$ striking a loosely bound electron, both energy and momentum conserved \u2014 and a wavelength change follows immediately: the photon hands the electron some of its energy, and since $p = E/c$ for a photon, less energy means less momentum means a longer wavelength. Compton\u2019s shift is the recoil of a quantum billiard, written in wavelength.' },
    { kind: 'callout', tone: 'definition', title: 'The Compton shift (named)', text: 'A photon scattered by a free electron through an angle $\u03B8$ is said to undergo the Compton shift $\u0394\u03BB = \u03BB\u2032 \u2212 \u03BB = \\dfrac{h}{m_e c}(1 - \\cos\\theta)$: its wavelength grows by an amount set only by the scattering angle. The constant $\\dfrac{h}{m_e c} = \u03BB_C = 2.4263102389\\times10^{-12}$ m $= 2.426$ pm (CODATA-2018) is the Compton wavelength of the electron \u2014 the natural unit of the shift.' },
    { kind: 'equation', latex: '\\Delta\\lambda = \\lambda\' - \\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)', note: 'the Compton shift, named; $h/(m_e c) = \u03BB_C = 2.4263102389\u00D710^{-12}$ m $= 2.426$ pm (CODATA-2018).' },
    { kind: 'para', text: 'The formula pays out two census values immediately, and both are pinned. At $\\theta = 90\u00B0$, $\\cos\u03B8 = 0$ and the shift is exactly one Compton wavelength: $\\Delta\u03BB = 2.426$ pm. At $\\theta = 180\u00B0$ \u2014 backscatter, the photon bounced straight back toward its source \u2014 $\\cos\u03B8 = -1$, the factor doubles to $1-(-1) = 2$, and the shift is $4.853$ pm, the maximum possible. Everywhere between, $\\Delta\u03BB$ slides smoothly between 0 and 4.853 pm. And here is the property that made the shift a clean test of the photon picture: at fixed angle the shift is the same for every incident wavelength. It contains no $\u03BB$ at all. A 0.05 nm X-ray and a 0.2 nm X-ray scattered at 90\u00B0 both gain exactly 2.426 pm; what changes between them is only the relative size of the gain \u2014 4.85% of the shorter wave, 1.21% of the longer \u2014 which is why X-rays, with wavelengths comparable to the shift itself, were the only regime where the effect was visible.' },
    { kind: 'figure', caption: 'The Compton billiard: an X-ray photon strikes a loosely bound electron and leaves at angle \u03B8 with a longer wavelength \u03BB\u2032 = \u03BB + \u0394\u03BB, while the electron recoils. The box names the shift: \u0394\u03BB = (h/m\u2091c)(1 \u2212 cos \u03B8), built from the Compton wavelength 2.426 pm \u2014 2.426 pm at 90\u00B0, 4.853 pm at 180\u00B0, and nothing else enters but the angle.', svg: mod2DFig4() },
    { kind: 'derivation', title: 'The Compton shift, in four moves', statement: 'Treat the photon and one loosely bound electron as a relativistic billiard: conserve energy and momentum exactly, eliminate the electron\u2019s recoil quantities, and the named shift is what survives. Chapter 4 does the full algebra and the spectra; here is the skeleton.', steps: [
      { label: 'Energy ledger', formula: "h\\nu + m_ec^2 = h\\nu' + \\gamma m_ec^2", explanation: 'The photon hands over part of its energy; the electron\u2019s total energy climbs from its rest value $m_ec^2$ to $\u03B3m_ec^2$.' },
      { label: 'Momentum ledger, both axes', formula: "\\frac{h\\nu}{c} = \\frac{h\\nu'}{c}\\cos\\theta + \\gamma m_e v\\cos\\varphi, \\qquad 0 = \\frac{h\\nu'}{c}\\sin\\theta - \\gamma m_e v\\sin\\varphi", explanation: 'The scattered photon leaves at angle $\u03B8$, the electron at angle $\u03C6$; the incoming beam has no sideways momentum, so the two sideways contributions must cancel.' },
      { label: 'Eliminate the electron', formula: '\\text{square, add, and use } \\gamma^2 = \\frac{1}{1 - v^2/c^2}', explanation: 'Squaring both ledgers and adding kills $\u03C6$ and $v$ together \u2014 the relativistic identity does the dirty work, leaving only $h$, $m_e$, $c$ and $\u03B8$.' },
      { label: 'Read the survivor', formula: "\\lambda' - \\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta)", explanation: 'The incident wavelength has cancelled: the shift is angle-only, a fact the census above cashes in at 90\u00B0 and 180\u00B0.' },
    ], result: '$\\Delta\\lambda = \\dfrac{h}{m_e c}(1 - \\cos\\theta) = \\lambda_C(1 - \\cos\\theta)$, with $\\lambda_C = h/(m_e c) = 2.426$ pm \u2014 named, and angle-only.' },
    { kind: 'para', text: 'Run the visibility numbers honestly, because they carry the historical punch. Against 500 nm sunlight, a 2.426 pm shift is a relative nudge of $2.426/5\\times10^5 \\approx 4.85\\times10^{-6}$ \u2014 half a part per hundred thousand, utterly invisible in any spectrometer of the 1920s. Against 50 pm X-rays the same shift is 4.85 per cent \u2014 a second spectral line, cleanly resolved, sitting right beside the unshifted one. That contrast \u2014 same shift, different visibility \u2014 is why the photon billiard had to be caught with X-rays, and it is the sharpest illustration of this lesson\u2019s recurring theme: the shift formula carries the particle face, and only the most collision-scale instruments get to see it.' },
    { kind: 'example', title: 'X-rays of wavelength 50 pm scatter off free electrons at 90\u00B0 and at 180\u00B0. Find both scattered wavelengths.', steps: [
      'Sol. Split: the shift is angle-only, one evaluation per angle.',
      'Take the constant: $\u03BB_C = h/(m_ec) = 2.426$ pm (CODATA-2018).',
      'Now, $\u03B8 = 90\u00B0$: $\u0394\u03BB = \u03BB_C(1 - \\cos 90\u00B0) = \u03BB_C(1 - 0) = 2.426$ pm, so $\u03BB\u2032 = 50 + 2.426 = 52.426$ pm.',
      'Now, $\u03B8 = 180\u00B0$: $\u0394\u03BB = \u03BB_C(1 - (-1)) = 2\u03BB_C = 4.853$ pm, so $\u03BB\u2032 = 54.853$ pm.',
      'Check: the same 2.426 pm machinery at both angles \u2014 only the factor $(1 - \\cos\,\u03B8)$ changes; relative to the incident 50 pm the two shifts are 4.85% and 9.71%.',
      'Hence the scattered spectrum carries two new lines \u2014 52.426 pm and 54.853 pm \u2014 shifted by exactly one and exactly two Compton wavelengths.',
    ], answer: '\u03BB\u2032 = 52.426 pm at 90\u00B0 (shift 2.426 pm); \u03BB\u2032 = 54.853 pm at 180\u00B0 (shift 4.853 pm)' },
    { kind: 'callout', tone: 'insight', title: 'Why Compton needed X-rays', text: 'The shift is angle-only: 2.426 pm at 90\u00B0 whatever the incident wavelength. Against 500 nm sunlight that is a 0.0005% nudge \u2014 invisible; against 50 pm X-rays it is 4.85% \u2014 a second spectral line, unmistakable. The formula never changes; only the regime that can resolve it does. This is the two-instrument ledger of section 5 in action: the collision-scale face shows only to collision-scale instruments.' },
    { kind: 'para', text: 'A pointer before the exercises. What this lesson carries is the named shift and its census: the formula, the Compton wavelength 2.426 pm, the two pinned values at 90\u00B0 and 180\u00B0, and the angle-only property. What chapter 4 \u2014 X-Rays and the Compton Craft \u2014 carries is the full machinery: the measured spectra with their paired shifted and unshifted lines, the kinematics of the recoiling electron, the relation between the two scattering angles, and the craft questions that close the X-ray story. When you reach that chapter, today\u2019s named shift is the key it hands you at the door.' },
    { kind: 'callout', tone: 'warn', title: 'The chapter 4 pointer, pinned', text: 'The FULL Compton craft \u2014 measured spectra, electron kinematics, the recoil-angle pairs \u2014 rides chapter 4, X-Rays and the Compton Craft. This lesson owns the named shift alone: $\u0394\u03BB = (h/m_e c)(1 - \\cos\u03B8)$ with its 90\u00B0 and 180\u00B0 census. Do not expect the spectral craft here, and do not re-derive it there \u2014 carry the formula across the chapters.' },

    /* ---------------- section 7: the close ---------------- */
    { kind: 'heading', text: 'The Lesson in One Breath' },
    { kind: 'para', text: 'Assemble the ledger and it reads as one sentence: relativity\u2019s invariant $E^2 = p^2c^2 + m^2c^4$ collapses for $m = 0$ to $E = pc$, so the photon\u2019s energy packet drags a momentum packet with it, $p = h/\\lambda$; the packet census runs from $9.4658\\times10^{-28}$ kg m/s at 700 nm to $6.6261\\times10^{-24}$ at 0.1 nm, inversely as the wavelength; the momentum flux is a pressure, $I/c$ absorbed and $2I/c$ reflected, worth $4.540\\times10^{-6}$ Pa and $9.080\\times10^{-6}$ Pa at the solar constant $1361$ W/m\u00B2; and 1000 m\u00B2 of absorbing sail therefore takes $4.540\\times10^{-3}$ N and a 100 kg craft gains $4.54\\times10^{-5}$ m/s\u00B2. The same $p = h/\\lambda$ that pushes sails forced the exam\u2019s two-instrument ledger \u2014 dual behaviour \u2014 and in 1923 it wrote its signature on scattered X-rays: the Compton shift, named $\u0394\u03BB = (h/m_ec)(1 - \\cos\u03B8)$ with $\u03BB_C = 2.426$ pm.' },
    { kind: 'list', marker: 'roman', items: [
      'the shell: $m = 0$ forces $E = pc$; with $E = h\u03BD$ and $c = \u03BD\u03BB$ this is $p = h/\u03BB$ \u2014 one division from the invariant to the census',
      'the census: 1.3252\u00D710\u207B\u00B2\u2077 kg m/s at 500 nm, 1.1043\u00D710\u207B\u00B2\u2077 at 600 nm, and the visible bracket 400/700 = 1.75 exactly',
      'the push: $P = I/c$ absorbing, $2I/c$ reflecting \u2014 at $I = 1361$ W/m\u00B2 that is 4.540\u00D710\u207B\u2076 Pa and 9.080\u00D710\u207B\u2076 Pa',
      'the sail: 1000 m\u00B2 absorbing \u2192 4.540\u00D710\u207B\u00B3 N; 100 kg \u2192 4.54\u00D710\u207B\u2075 m/s\u00B2; doubling the area doubles the force',
      'the folds: dual behaviour \u2014 the instrument decides the face; Compton named \u2014 $\u0394\u03BB = \u03BB_C(1 - \\cos\u03B8)$, 2.426 pm at 90\u00B0, 4.853 pm at 180\u00B0, angle-only, full craft in chapter 4',
    ] },
    { kind: 'terms', items: [
      { term: 'radiation pressure', def: 'momentum delivered per unit area per unit time by a beam: $I/c$ on an absorbing surface, $2I/c$ on a perfect reflector, at normal incidence.' },
      { term: 'solar constant', def: 'the solar energy flux at Earth\u2019s orbit, $I = 1361$ W/m\u00B2 \u2014 the pinned intensity of this lesson\u2019s pressure and sail census.' },
      { term: 'solar sail', def: 'a large, thin, reflective or absorbing sheet that propels a craft by radiation pressure alone: force $P \\cdot A$, acceleration $P A / M$, no propellant.' },
      { term: 'dual behaviour of radiation', def: 'the wave face (interference, diffraction) shown to wavelength-scale instruments and the particle face (ejection, collisions) shown to collision-scale instruments \u2014 the instrument decides.' },
      { term: 'Compton shift', def: 'the wavelength gain $\u0394\u03BB = (h/m_e c)(1 - \\cos\u03B8)$ of a photon scattered by a free electron; angle-only, maximum $2\u03BB_C$ at 180\u00B0.' },
      { term: 'Compton wavelength', def: '$\u03BB_C = h/(m_e c) = 2.4263102389\\times10^{-12}$ m $= 2.426$ pm (CODATA-2018) \u2014 the shift\u2019s natural unit, one $\u03BB_C$ per 90\u00B0 of scattering.' },
    ] },
    { kind: 'formula', name: 'Photon momentum', latex: 'p = \\frac{h}{\\lambda} = \\frac{E}{c}', note: 'the census: 1.3252\u00D710\u207B\u00B2\u2077 kg m/s at 500 nm; 1.1043\u00D710\u207B\u00B2\u2077 at 600 nm; 6.6261\u00D710\u207B\u00B2\u2074 at 0.1 nm.' },
    { kind: 'formula', name: 'Radiation pressure (normal incidence)', latex: 'P_{\\text{abs}} = \\frac{I}{c}, \\qquad P_{\\text{ref}} = \\frac{2I}{c}', note: 'at the solar constant I = 1361 W/m\u00B2: 4.540\u00D710\u207B\u2076 Pa and 9.080\u00D710\u207B\u2076 Pa.' },
    { kind: 'formula', name: 'Solar-sail push', latex: 'F = P\\,A \\;\\Rightarrow\\; a = \\frac{P\\,A}{M}', note: '1000 m\u00B2 absorbing sail: 4.540\u00D710\u207B\u00B3 N; a 100 kg craft: 4.54\u00D710\u207B\u2075 m/s\u00B2; F scales linearly with A.' },
    { kind: 'formula', name: 'Compton shift (named)', latex: '\\Delta\\lambda = \\frac{h}{m_e c}\\,(1 - \\cos\\theta) = \\lambda_C (1 - \\cos\\theta)', note: '\u03BB_C = 2.426 pm (CODATA-2018); shift(90\u00B0) = 2.426 pm, shift(180\u00B0) = 4.853 pm; angle-only.' },
    { kind: 'callout', tone: 'historical', title: 'Four centuries of light pressure', text: 'Kepler (1610) blamed sunlight for comet tails streaming away from the Sun \u2014 the first radiation-pressure argument on record. Maxwell (1865) computed the pressure from his field equations; Lebedev (1901) and Nichols and Hull (1903) measured it on the bench. Einstein (1905) quantised the push \u2014 each joule of light carries $1/c$ kg m/s of momentum \u2014 and Compton (1923) caught the quantum billiard red-handed in the X-ray shift that now bears his name, collecting the 1927 Nobel Prize for it. The formula this lesson built in one division took three centuries to earn.' },
    { kind: 'para', text: 'Close the loop that opened the lesson. Kepler saw comet tails and guessed that light pushes; Maxwell said how much; Einstein said the push comes in packets of momentum $h/\\lambda$; Compton caught a packet mid-collision and read its momentum off the recoil. Every number in the chain \u2014 $1.3252\\times10^{-27}$ kg m/s at 500 nm, $4.540\\times10^{-6}$ Pa at the solar constant, $2.426$ pm per 90\u00B0 of Compton angle \u2014 is one division away from $p = h/\\lambda$. The photon\u2019s momentum is the chapter\u2019s quiet master formula: small enough to hide for three centuries, sharp enough to name a Nobel Prize.' },
    /* ---------------- self-check quiz (key [3,4,2,2,0], probed FREE) ---------------- */
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The momentum of a single 500 nm photon is',
        options: ['3.313\u00D710\u207B\u2074\u2070 kg m/s', '6.626\u00D710\u207B\u00B3\u2074 kg m/s', '2.480 kg m/s', '1.3252\u00D710\u207B\u00B2\u2077 kg m/s', '3.973\u00D710\u207B\u00B9\u2079 kg m/s'],
        answer: 3,
        explain: 'One division: p = h/\u03BB = 6.62607015\u00D710\u207B\u00B3\u2074 / 5.00\u00D710\u207B\u2077 = 1.3252\u00D710\u207B\u00B2\u2077 kg m/s. The 3.313\u00D710\u207B\u2074\u2070 value multiplies h by \u03BB instead of dividing; 6.626\u00D710\u207B\u00B3\u2074 is Planck\u2019s constant itself, never divided by the wavelength; 2.480 is the photon\u2019s ENERGY in eV mislabelled as momentum; and 3.973\u00D710\u207B\u00B9\u2079 J is the energy in joules (hc/\u03BB), not the energy over c. Momentum without mass rides on E/c \u2014 and h/\u03BB is that same number.',
      },
      {
        q: 'Sunlight of intensity 1361 W/m\u00B2 falls normally on a surface that ABSORBS it completely. The radiation pressure is',
        options: ['4.540\u00D710\u207B\u00B3 Pa', '1.361\u00D710\u207B\u00B3 Pa', '9.080\u00D710\u207B\u2076 Pa', '4.540\u00D710\u207B\u2079 Pa', '4.540\u00D710\u207B\u2076 Pa'],
        answer: 4,
        explain: 'An absorbing surface takes I/c: 1361/299792458 = 4.540\u00D710\u207B\u2076 Pa. The 9.080\u00D710\u207B\u2076 Pa value is the perfect-reflector pressure, 2I/c \u2014 the trap is forgetting that the doubling belongs to mirrors, not absorbers. 4.540\u00D710\u207B\u00B3 Pa misreads the 1000 m\u00B2 sail FORCE (4.540\u00D710\u207B\u00B3 N) as a pressure; 1.361\u00D710\u207B\u00B3 is the intensity rescaled by hand; and 4.540\u00D710\u207B\u2079 slips three decimal places on the same division.',
      },
      {
        q: 'Light draws interference fringes on one bench and ejects electrons in a photocell on another. The dual behaviour of radiation says the light is',
        options: ['a wave only \u2014 the fringes settle it for good', 'a particle only \u2014 the ejection settles it for good', 'both: a wave face to wavelength-scale instruments and a particle face to collision-scale instruments \u2014 the instrument decides', 'a wave at low intensity and a particle at high intensity', 'neither \u2014 it is a classical field with no quantum face'],
        answer: 2,
        explain: 'The two-instrument ledger is the definition: slits, gratings and interferometers interrogate the wave (fringes from superposition), photocells and Compton scatterers interrogate the particle (one photon, one electron; momentum in packets). Neither face cancels the other \u2014 p = h/\u03BB carries both words. The intensity option is the photoelectric trap: intensity changes the COUNT of electrons, never their energy, so intensity never switches the face.',
      },
      {
        q: 'An X-ray photon scatters from a free electron through 90\u00B0. Its wavelength shift \u0394\u03BB is',
        options: ['0 pm \u2014 the shift vanishes at 90\u00B0', '4.853 pm', '2.426 pm', '2.426 nm', '1.213 pm'],
        answer: 2,
        explain: '\u0394\u03BB = \u03BB_C(1 \u2212 cos \u03B8) with \u03BB_C = h/(m_e c) = 2.4263102389\u00D710\u207B\u00B9\u00B2 m = 2.426 pm (CODATA-2018); at 90\u00B0 the cosine is zero, so the shift is exactly one Compton wavelength. The 4.853 pm value is the 180\u00B0 backscatter (the factor doubles); 1.213 pm would be half the shell, belonging to \u03B8 = 60\u00B0; 2.426 nm slips the units by 1000\u00D7; and the shift vanishes only at \u03B8 = 0\u00B0, never at 90\u00B0.',
      },
      {
        q: 'The full Compton craft \u2014 the measured scattered spectra and the recoiling electron\u2019s kinematics \u2014 is developed',
        options: ['in chapter 4, X-Rays and the Compton Craft', 'in lesson 2.1, Einstein\u2019s Equation', 'in this lesson\u2019s exercises only', 'nowhere \u2014 the named shift is the whole story', 'in the chapter 1 radiation-law lessons'],
        answer: 0,
        explain: 'This lesson pins the pointer in prose: it carries the NAMED shift \u2014 the formula, \u03BB_C = 2.426 pm, the 90\u00B0/180\u00B0 census and the angle-only property \u2014 while the FULL craft (spectra with shifted and unshifted lines, electron kinematics, recoil-angle pairs) rides chapter 4, X-Rays and the Compton Craft. Lesson 2.1 owns the energy quantum E = h\u03BD, not the collision; the exercises drill the named shift but cannot replace the spectra; and chapter 1’s radiation laws predate the photon billiard entirely.',
      },
    ] },

    /* ---------------- exercises (15: L1..L6 = 2/3/3/3/2/2) ---------------- */
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Compute the momentum of a 600 nm photon, in kg m/s.',
          solution: [
            'Sol. Split: one division, p = h/\u03BB.',
            'Take the numbers: h = 6.62607015\u00D710\u207B\u00B3\u2074 J s and \u03BB = 600 nm = 6.00\u00D710\u207B\u2077 m.',
            'Now, divide: p = 6.62607015\u00D710\u207B\u00B3\u2074 / 6.00\u00D710\u207B\u2077 = 1.1043\u00D710\u207B\u00B2\u2077 kg m/s.',
            'Hence the orange photon\u2019s momentum \u2014 quoted in energy units it would read pc = 2.066 eV, the photon\u2019s energy.',
          ],
          answer: 'p = 1.1043\u00D710\u207B\u00B2\u2077 kg m/s',
        },
        {
          q: 'Compute the momentum of a 0.1 nm X-ray photon and state how many times larger it is than the 600 nm photon\u2019s.',
          solution: [
            'Sol. Split: same division, then the ratio by the inverse law.',
            'Take the wavelength: \u03BB = 0.1 nm = 1.00\u00D710\u207B\u00B9\u2070 m.',
            'Now, divide: p = 6.62607015\u00D710\u207B\u00B3\u2074 / 1.00\u00D710\u207B\u00B9\u2070 = 6.6261\u00D710\u207B\u00B2\u2074 kg m/s.',
            'Now, the ratio: momenta are inversely proportional to wavelengths, so p(0.1 nm)/p(600 nm) = 600/0.1 = 6000.',
            'Hence the X-ray photon carries 6.6261\u00D710\u207B\u00B2\u2074 kg m/s \u2014 6000\u00D7 the orange photon\u2019s momentum, which is why X-rays, not sunlight, play billiards.',
          ],
          answer: 'p = 6.6261\u00D710\u207B\u00B2\u2074 kg m/s, exactly 6000\u00D7 the 600 nm value',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Verify with the pinned census that the 500 nm photon beats the 600 nm photon in momentum by a factor of exactly 1.2.',
          solution: [
            'Sol. Split: evaluate both momenta, then take the ratio.',
            'Take the census: p(500 nm) = 1.3252\u00D710\u207B\u00B2\u2077 and p(600 nm) = 1.1043\u00D710\u207B\u00B2\u2077 kg m/s.',
            'Now, the ratio: 1.32521/1.10434 = 1.2000.',
            'Check: the inverse law predicts the ratio as 600/500 = 1.2 exactly \u2014 h cancels from the quotient.',
            'Hence the census certifies the inverse law: the shorter photon carries 1.2\u00D7 the momentum.',
          ],
          figures: [{ svg: mod2DFig6(), caption: 'The momentum census the ratio comes from: bars of 0.9466, 1.1043, 1.3252, 1.6565, 2.2087 and 3.3130 (\u00D710\u207B\u00B2\u2077 kg m/s) for 700 down to 200 nm, with the 0.1 nm X-ray 5000\u00D7 above the 500 nm value \u2014 off the chart.' }],
          answer: '1.3252\u00D710\u207B\u00B2\u2077 / 1.1043\u00D710\u207B\u00B2\u2077 = 1.2000 = 600/500 exactly',
        },
        {
          q: 'Sunlight of intensity I = 1361 W/m\u00B2 (the solar constant) falls normally on a black, fully absorbing panel. Find the radiation pressure on it.',
          solution: [
            'Sol. Split: absorbing means P = I/c, one division.',
            'Take the constants: I = 1361 W/m\u00B2 and c = 299792458 m/s, exact.',
            'Now, divide: P = 1361/299792458 = 4.540\u00D710\u207B\u00B6 Pa.',
            'Check: no area appears \u2014 pressure is per square metre by definition; the panel\u2019s size enters only when the force is wanted.',
            'Hence the absorbing panel feels 4.540\u00D710\u207B\u00B6 pascals \u2014 about 22 billion times lighter than the atmosphere\u2019s 101325 Pa.',
          ],
          figures: [{ svg: mod2DFig7(), caption: 'The arithmetic chain: 1361 W/m\u00B2 divided by c gives the absorbing pressure 4.540\u00D710\u207B\u2076 Pa; the mirror\u2019s doubling gives 9.080\u00D710\u207B\u2076 Pa; times the 1000 m\u00B2 sail area and over the 100 kg mass, the acceleration 4.54\u00D710\u207B\u2075 m/s\u00B2.' }],
          answer: 'P = 4.540\u00D710\u207B\u2076 Pa',
        },
        {
          q: 'The same sunlight now falls on a perfect mirror. Find the pressure, and explain in one sentence why it is exactly double the absorbing value.',
          solution: [
            'Sol. Split: reflecting means P = 2I/c.',
            'Take the doubling: each photon must have its incoming momentum cancelled AND its outgoing momentum supplied, so every photon pays 2p instead of p.',
            'Now, the pressure: P = 2 \u00D7 1361/299792458 = 9.080\u00D710\u207B\u2076 Pa.',
            'Hence the mirror feels 9.080\u00D710\u207B\u2076 Pa \u2014 exactly double the absorber\u2019s 4.540\u00D710\u207B\u2076 Pa, because momentum reversal pays twice.',
          ],
          answer: 'P = 9.080\u00D710\u207B\u2076 Pa \u2014 exactly 2I/c, since a mirror both stops and re-launches each photon',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A 1000 m\u00B2 absorbing solar sail faces the Sun at Earth\u2019s orbit and carries a 100 kg craft. Find the force on the sail and the craft\u2019s acceleration.',
          solution: [
            'Sol. Split: pressure, then force, then acceleration.',
            'Take the pressure from the census: absorbing, P = I/c = 4.540\u00D710\u207B\u2076 Pa.',
            'Now, the force: F = P\u00B7A = 4.540\u00D710\u207B\u2076 \u00D7 1000 = 4.540\u00D710\u207B\u00B3 N.',
            'Now, the acceleration: a = F/m = 4.540\u00D710\u207B\u00B3/100 = 4.54\u00D710\u207B\u2075 m/s\u00B2.',
            'Hence sunlight alone drags the craft at 4.54\u00D710\u207B\u2075 m/s\u00B2 \u2014 about 1.43 km/s of extra speed for every year the sail rides full-on.',
          ],
          figures: [{ svg: mod2DFig7(), caption: 'The sail census as a chain: 1361 \u2192 \u00F7c \u2192 4.540\u00D710\u207B\u2076 Pa \u2192 \u00D71000 m\u00B2 \u2192 4.540\u00D710\u207B\u00B3 N \u2192 \u00F7100 kg \u2192 4.54\u00D710\u207B\u2075 m/s\u00B2 \u2014 each box one multiplication or division.' }],
          answer: 'F = 4.540\u00D710\u207B\u00B3 N; a = 4.54\u00D710\u207B\u2075 m/s\u00B2',
        },
        {
          q: 'State the two-instrument ledger of the dual behaviour of matter, and place each of these on its correct face: a diffraction grating, a vacuum photocell, a double-slit bench, a graphite X-ray scatterer.',
          solution: [
            'Sol. Split the definition from the sorting.',
            'Take the definition: radiation shows dual behaviour when wavelength-scale instruments read the wave face (superposition) and collision-scale instruments read the particle face (quanta exchanged).',
            'Now, the sorting: the grating and the double-slit bench superpose the beam over path differences of order \u03BB and draw fringes \u2014 wave face.',
            'Now, the photocell: one photon ejects one electron with K_max = h\u03BD \u2212 \u03C6 \u2014 particle face. The graphite scatterer: the photon bounces with a wavelength shift \u2014 particle face.',
            'Hence grating and slits \u2192 wave; photocell and Compton scatterer \u2192 particle \u2014 the exam register (JEE Unit 17, AP Physics 2) asks exactly this sorting.',
          ],
          answer: 'wave face: grating, double slits (fringes); particle face: photocell (ejection), graphite scatterer (Compton shift)',
        },
        {
          q: 'An X-ray photon scatters from a free electron through exactly 90\u00B0. Compute its wavelength shift, quoting the constant you use.',
          solution: [
            'Sol. Split: the named shift, one cosine.',
            'Take the constant: \u03BB_C = h/(m_e c) = 2.4263102389\u00D710\u207B\u00B9\u00B2 m = 2.426 pm (CODATA-2018).',
            'Now, the shift: \u0394\u03BB = \u03BB_C(1 \u2212 cos 90\u00B0) = \u03BB_C(1 \u2212 0) = \u03BB_C.',
            'Hence the 90\u00B0 shift is 2.426 pm \u2014 exactly one Compton wavelength, whatever the incident X-ray\u2019s wavelength.',
          ],
          answer: '\u0394\u03BB = \u03BB_C = 2.426 pm at 90\u00B0',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'A 0.1 nm X-ray photon scatters straight back toward its source (\u03B8 = 180\u00B0) from a free electron. Find the shift and the scattered wavelength.',
          solution: [
            'Sol. Split: the named shift at backscatter.',
            'Take the cosine: cos 180\u00B0 = \u22121, so the factor is 1 \u2212 (\u22121) = 2 \u2014 the maximum possible.',
            'Now, the shift: \u0394\u03BB = 2\u03BB_C = 2 \u00D7 2.426 pm = 4.853 pm.',
            'Now, the scattered wavelength: \u03BB\u2032 = \u03BB + \u0394\u03BB = 100 pm + 4.853 pm = 104.853 pm.',
            'Hence backscatter carries the largest shift the billiard allows: 4.853 pm, and the photon leaves at 104.853 pm.',
          ],
          figures: [{ svg: mod2DFig8(), caption: 'The shift census at work: the \u0394\u03BB(\u03B8) curve climbs from zero through 2.426 pm at 90\u00B0 to its maximum 4.853 pm at 180\u00B0 \u2014 the backscatter point this question evaluates, with the same shift guaranteed at every incident wavelength.' }],
          answer: '\u0394\u03BB = 4.853 pm (2\u03BB_C); \u03BB\u2032 = 104.853 pm',
        },
        {
          q: 'Show that the Compton shift is angle-only: evaluate \u0394\u03BB at 90\u00B0 for incident X-rays of 0.05 nm and of 0.20 nm, and compare the two RELATIVE shifts.',
          solution: [
            'Sol. Split: the absolute shift first, the relative second.',
            'Take the shift: \u0394\u03BB = \u03BB_C(1 \u2212 cos 90\u00B0) = \u03BB_C = 2.426 pm \u2014 the formula contains no \u03BB, so both incident wavelengths shift identically.',
            'Now, the relative shifts: 2.426 pm is 2.426/50 = 4.85% of the 0.05 nm beam but 2.426/200 = 1.21% of the 0.20 nm beam.',
            'Check: same absolute shift, four-times-smaller relative effect at four-times-longer wavelength \u2014 the visibility law.',
            'Hence the shift is angle-only in absolute terms; only its relative size depends on \u03BB \u2014 which is why X-rays of short \u03BB made the effect visible.',
          ],
          answer: 'both shifts 2.426 pm; relative shifts 4.85% (0.05 nm) vs 1.21% (0.20 nm) \u2014 angle-only absolutely, \u03BB-dependent relatively',
        },
        {
          q: 'Two absorbing sails face the Sun at Earth\u2019s orbit: one of 500 m\u00B2, one of 1000 m\u00B2. Compute both forces and verify what doubling the area does.',
          solution: [
            'Sol. Split: one pressure, two areas.',
            'Take the pressure: absorbing, P = I/c = 4.540\u00D710\u207B\u2076 Pa, the same for both sails.',
            'Now, the small sail: F = 4.540\u00D710\u207B\u2076 \u00D7 500 = 2.270\u00D710\u207B\u00B3 N.',
            'Now, the doubled sail: F = 4.540\u00D710\u207B\u2076 \u00D7 1000 = 4.540\u00D710\u207B\u00B3 N.',
            'Hence doubling the area doubles the force, exactly \u2014 radiation push is pure geometry: F = (I/c)\u00B7A, linear in A.',
          ],
          answer: '2.270\u00D710\u207B\u00B3 N and 4.540\u00D710\u207B\u00B3 N \u2014 doubling A doubles F exactly',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'A 100 kg sailcraft with a 1000 m\u00B2 absorbing sail starts from rest, riding full-on at Earth\u2019s orbit. How long does it take to gain 100 m/s of speed, in days?',
          solution: [
            'Sol. Split: acceleration from the census, then time from kinematics.',
            'Take the acceleration: a = F/m = 4.540\u00D710\u207B\u00B3/100 = 4.54\u00D710\u207B\u2075 m/s\u00B2.',
            'Now, the kinematics: from rest, v = a\u00B7t, so t = v/a = 100/4.54\u00D710\u207B\u2075 = 2.203\u00D710\u207B\u2076 s.',
            'Now, convert: 2.203\u00D710\u207B\u2076 s / 86400 s per day = 25.5 days.',
            'Hence a little over three weeks of steady sunlight buys 100 m/s \u2014 slow by rocket standards, free by any standards.',
          ],
          answer: 't = 2.203\u00D710\u207B\u2076 s \u2248 25.5 days',
        },
        {
          q: 'Model the Sun\u2019s light as if ALL of its 1361 W/m\u00B2 arrived as 500 nm photons (the chapter\u2019s honest census model). How many photons strike one square metre of sail each second, and what force do they deliver? Check the force against P = I/c.',
          solution: [
            'Sol. Split: the count, then the momentum bill, then the check.',
            'Take the photon energy: E = hc/\u03BB = 1239.841984/500 eV = 2.480 eV = 3.973\u00D710\u207B\u00B9\u2079 J.',
            'Now, the count: N = I/E = 1361/3.973\u00D710\u207B\u00B9\u2079 = 3.426\u00D710\u00B2\u00B9 photons per second per m\u00B2.',
            'Now, the momentum bill: each absorbed photon pays p = h/\u03BB = 1.3252\u00D710\u207B\u00B2\u2077 kg m/s, so F = N\u00B7p = 3.426\u00D710\u00B2\u00B9 \u00D7 1.3252\u00D710\u207B\u00B2\u2077 = 4.540\u00D710\u207B\u2076 N per m\u00B2.',
            'Check: 4.540\u00D710\u207B\u2076 N/m\u00B2 is 4.540\u00D710\u207B\u2076 Pa \u2014 exactly I/c, as the shell proof demanded (the wavelength cancels).',
            'Hence 3.426\u00D710\u00B2\u00B9 photons per second per square metre, delivering 4.540\u00D710\u207B\u2076 Pa \u2014 the census and the formula agree to four digits.',
          ],
          answer: 'N = 3.426\u00D710\u00B2\u00B9 photons/s/m\u00B2; F = 4.540\u00D710\u207B\u2076 N per m\u00B2 = I/c \u2713',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A 0.1 nm X-ray photon back-scatters (\u03B8 = 180\u00B0) from a free electron. Using the named shift alone, find the scattered wavelength, the FRACTION of the photon\u2019s energy transferred to the electron, and that energy in eV. (The full recoil kinematics is chapter 4\u2019s craft.)',
          solution: [
            'Sol. Split: the shifted wavelength, then the energy ledger.',
            'Take the shift: \u0394\u03BB = 2\u03BB_C = 4.853 pm at 180\u00B0, so \u03BB\u2032 = 100 pm + 4.853 pm = 104.853 pm.',
            'Now, the energy prices: E = hc/\u03BB, so the fraction lost is E\u2032/E = \u03BB/\u03BB\u2032 = 100/104.853.',
            'Now, the transferred fraction: 1 \u2212 100/104.853 = 4.853/104.853 = 0.04629 \u2014 4.63% of the photon\u2019s energy.',
            'Check the size: E(0.1 nm) = 12398.4 eV, so the electron collects 0.04629 \u00D7 12398.4 \u2248 574 eV \u2014 a real kick, and the reason X-rays (not visible light) made the shift measurable.',
            'Hence \u03BB\u2032 = 0.104853 nm with 4.63% (\u2248 574 eV) handed to the electron \u2014 chapter 4 completes the recoil angles and spectra.',
          ],
          answer: '\u03BB\u2032 = 0.104853 nm; 4.63% of the photon\u2019s energy (\u2248 574 eV) goes to the electron',
        },
        {
          q: 'Derive the radiation pressure of a collimated beam on a perfect absorber purely from the photon census (no appeal to Maxwell), showing the result holds for ANY wavelength mixture, and evaluate it at the solar constant.',
          solution: [
            'Sol. Split: momentum delivered per joule, then per second, then per area.',
            'Take the single photon: momentum p = E/c from the massless shell \u2014 the ratio E/p = c is the same for every wavelength.',
            'Now, the beam: let the beam deliver power \u2118 = \u03A3E\u1D62 per second across a mix of wavelengths \u03BB\u1D62; its momentum rate is \u03A3E\u1D62/c = \u2118/c \u2014 whatever the wavelength mix.',
            'Now, the pressure: divide by the area A: P = (\u2118/A)/c = I/c \u2014 only the intensity survives, no wavelength anywhere.',
            'Now, evaluate: P = 1361/299792458 = 4.540\u00D710\u207B\u2076 Pa; a perfect reflector doubles it to 9.080\u00D710\u207B\u2076 Pa.',
            'Hence the census proof reproduces the field theory\u2019s answer exactly: pressure is intensity over c, mix-independent \u2014 4.540\u00D710\u207B\u2076 Pa at the solar constant.',
          ],
          answer: 'P = I/c = 4.540\u00D710\u207B\u2076 Pa (absorbing), 2I/c = 9.080\u00D710\u207B\u2076 Pa (mirror) \u2014 wavelength-mix independent',
        },
      ] },
    ] },
  ],
}
