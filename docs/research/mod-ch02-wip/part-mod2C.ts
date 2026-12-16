/* ==================================================================
 * seat C — lesson 2.3 'Work Functions' (part-mod2C.ts)
 * Modern Physics ch.2 — the EXAM-GAP LANE RUN 27 swarm, task 2-C.
 *
 * id mod-work-functions, quiz key [2,3,4,2,1] (pinned in
 * docs/research/mod-ch02-wip/pin_check_mod2.py — 101/101 GREEN before
 * any prose). Prerequisite: mod-einsteins-equation (2.2). Sources:
 * codata-2018, einstein-1905, ap-physics-2-ced.
 *
 * The pinned register this fire (web-verified 2026-12-17):
 *   phi (eV): Cs 1.90, K 2.29, Na 2.28, Zn 4.30, Cu 4.70, Ag 4.26, Pt 6.35
 *   honest spreads: Ag 4.26–4.73, Cs 1.90–2.14 across registers
 *   lambda_0 = hc/phi (nm): 652.55 / 543.79 / 541.42 / 291.09 / 288.34 /
 *   263.80 / 195.25; ordering Cs > Na > K > Ag > Zn > Cu > Pt
 *   E(650 nm) = 1.907 eV → ONLY Cs passes; K_max(Cu, 200 nm) = 1.499 eV;
 *   600-nm photon (2.066 eV) can never eject from Na (2.28) at any
 *   brightness; the classical time-lag census: one atom of area
 *   3.1416e-20 m^2 under 1.0e-3 W/m^2 gathers phi(Na) = 3.653e-19 J in
 *   1.163e4 s = 3.23 h against an observed lag < 1e-9 s — a miss of
 *   more than 13 orders of magnitude.
 * The engine wins over the prose: every number below is that register.
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat C palette + font (vivid warm ONLY — never blue/indigo)         */
/* ------------------------------------------------------------------ */
const c2C = {
  ink: '#1e293b', // primary text
  mid: '#64748b', // mid text — second-level labels
  teal: '#059669', // secondary structure, captions, PASS verdicts
  tealInk: '#334155', // teal-ink titles
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — key values, arrows, highlighted bars
  red: '#dc2626', // refusal / negative verdict / the failing side
  panelA: '#fef3c7', // amber-100 tinted panel
  panelB: '#ffedd5', // orange-100 tinted panel
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const f2C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r2C = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* mod2C SVG helpers (plain text only — no carets, minus is U+2212)    */
/* ------------------------------------------------------------------ */
const mod2CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c2C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r2C(x)}" y="${r2C(y)}" font-family="${f2C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mod2CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c2C.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r2C(x1)}" y1="${r2C(y1)}" x2="${r2C(x2)}" y2="${r2C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mod2CDot = (x: number, y: number, color = c2C.ink, r = 3.5): string =>
  `<circle cx="${r2C(x)}" cy="${r2C(y)}" r="${r}" fill="${color}"/>`

const mod2CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r2C(x)}" y="${r2C(y)}" width="${r2C(w)}" height="${r2C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const mod2CArrow = (x1: number, y1: number, x2: number, y2: number, color = c2C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return mod2CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r2C(x2)},${r2C(y2)} ${r2C(bx + px * 4.5)},${r2C(by + py * 4.5)} ${r2C(bx - px * 4.5)},${r2C(by - py * 4.5)}" fill="${color}"/>`
}

const mod2CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* the pinned physics for seat C (mirrors pin_check_mod2.py)           */
/* ------------------------------------------------------------------ */
const HC_EV_NM = 1239.841984 // hc in eV·nm (exact constants, rounded 6 dp)
const PHI2C: Array<[string, number, string]> = [
  // [metal, phi in eV, verdict colour role]
  ['Cs', 1.90, c2C.teal],
  ['Na', 2.28, c2C.teal],
  ['K', 2.29, c2C.teal],
  ['Ag', 4.26, c2C.amber],
  ['Zn', 4.30, c2C.amber],
  ['Cu', 4.70, c2C.amber],
  ['Pt', 6.35, c2C.red],
]
const E650 = HC_EV_NM / 650 // 1.907 eV — the verdict photon

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Body fig 1 — the phi bar-register: seven metals, one toll each */
const mod2CFig1 = (): string => {
  const p: string[] = []
  const x0 = 150, scale = 68.5714286 // px per eV (480 px spans 7 eV)
  p.push(mod2CTxt(360, 26, 'THE SEVEN-METAL WORK-FUNCTION REGISTER', 13.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(360, 43, 'seven clean-surface values; a measured φ shifts with the condition of the surface', 10.5, c2C.mid))
  const rows = [56, 80, 104, 128, 152, 176, 200]
  PHI2C.forEach(([m, phi, col], i) => {
    const w = phi * scale
    p.push(mod2CRect(x0, rows[i], w, 17, col === c2C.red ? c2C.panelB : c2C.panelA, col, 2))
    p.push(mod2CTxt(x0 - 8, rows[i] + 13.5, m, 12, c2C.ink, 'end', '700'))
    p.push(mod2CTxt(x0 + w + 8, rows[i] + 13.5, phi.toFixed(2), 11.5, col, 'start', '700'))
  })
  // the eV axis
  p.push(mod2CLine(x0, 228, 632, 228, c2C.ink, 2))
  for (let v = 0; v <= 7; v++) {
    const x = x0 + v * scale
    p.push(mod2CLine(x, 228, x, 234, c2C.mid, 1.4))
    p.push(mod2CTxt(x, 248, `${v}`, 10.5, c2C.mid))
  }
  p.push(mod2CTxt(390, 262, 'work function φ (eV)', 11.5, c2C.mid))
  p.push(mod2CTxt(630, 56, '1 eV = 1.602176634×10⁻¹⁹ J', 10.5, c2C.mid, 'end'))
  return mod2CSvg(720, 270, 'Bar register of the work functions of seven metals from caesium 1.90 electronvolts to platinum 6.35 electronvolts', p)
}

/* Body fig 2 — the lambda_0 strip against the visible band */
const mod2CFig2 = (): string => {
  const p: string[] = []
  const lamX = (lam: number): number => 80 + (lam - 150) * (580 / 550) // 150..700 nm
  p.push(mod2CTxt(360, 26, 'THRESHOLD WAVELENGTHS AGAINST THE VISIBLE BAND', 13.5, c2C.tealInk, 'middle', '700'))
  // the visible band panel (380–700 nm)
  p.push(mod2CRect(lamX(380), 118, lamX(700) - lamX(380), 50, c2C.panelA, c2C.sep, 1.4))
  p.push(mod2CTxt((lamX(380) + lamX(700)) / 2, 148, 'VISIBLE BAND 380–700 nm', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(lamX(210), 148, 'ultraviolet', 11.5, c2C.mid))
  // the wavelength axis
  p.push(mod2CArrow(70, 168, 676, 168, c2C.ink, 2.2))
  for (const lam of [200, 300, 400, 500, 600, 700]) {
    p.push(mod2CLine(lamX(lam), 168, lamX(lam), 174, c2C.mid, 1.4))
    p.push(mod2CTxt(lamX(lam), 190, `${lam}`, 10.5, c2C.mid))
  }
  p.push(mod2CTxt(375, 208, 'wavelength λ (nm)', 11.5, c2C.mid))
  // the seven thresholds: [metal, lambda_0 nm, colour, row]
  const marks: Array<[string, number, string, number]> = [
    ['Pt · 195.25', 195.25, c2C.red, 0],
    ['Cu · 263.80', 263.80, c2C.red, 1],
    ['Zn · 288.34', 288.34, c2C.red, 0],
    ['Ag · 291.09', 291.09, c2C.red, 1],
    ['K · 541.42', 541.42, c2C.teal, 0],
    ['Na · 543.79', 543.79, c2C.teal, 1],
    ['Cs · 652.55', 652.55, c2C.teal, 0],
  ]
  for (const [lbl, lam, col, row] of marks) {
    const x = lamX(lam)
    const yLab = row === 0 ? 58 : 88
    p.push(mod2CLine(x, 114, x, 174, col, 2.2))
    p.push(mod2CLine(x, yLab + 8, x, 112, col, 1.2, '3 3'))
    p.push(mod2CTxt(x, yLab, lbl, 11, col, 'middle', '700'))
  }
  // legend
  p.push(mod2CDot(88, 228, c2C.teal, 4.5))
  p.push(mod2CTxt(98, 232, 'opens inside the visible', 11, c2C.mid, 'start'))
  p.push(mod2CDot(292, 228, c2C.red, 4.5))
  p.push(mod2CTxt(302, 232, 'opens only in the ultraviolet', 11, c2C.mid, 'start'))
  return mod2CSvg(720, 250, 'Threshold wavelengths of the seven register metals laid on a wavelength axis against the visible band: caesium, sodium and potassium open in the visible, the other four only in the ultraviolet', p)
}

/* Body fig 3 — the time-lag clock pair: classical hours vs quantum instant */
const mod2CFig3 = (): string => {
  const p: string[] = []
  p.push(mod2CTxt(360, 26, 'THE TIME-LAG CLOCK PAIR', 13.5, c2C.tealInk, 'middle', '700'))
  // LEFT: the classical clock at 3.23 hours past the switch-on
  const cx = 185, cy = 118, R = 60
  p.push(`<circle cx="${cx}" cy="${cy}" r="${R}" fill="${c2C.white}" stroke="${c2C.red}" stroke-width="2.4"/>`)
  for (let k = 0; k < 12; k++) {
    const a = (k * Math.PI) / 6
    p.push(mod2CLine(cx + 52 * Math.sin(a), cy - 52 * Math.cos(a), cx + 59 * Math.sin(a), cy - 59 * Math.cos(a), c2C.mid, 1.6))
  }
  p.push(mod2CLine(cx, cy, cx + 34 * Math.sin((3.23 / 12) * 2 * Math.PI), cy - 34 * Math.cos((3.23 / 12) * 2 * Math.PI), c2C.ink, 3.5)) // hour hand
  p.push(mod2CLine(cx, cy, cx + 48 * Math.sin((14 / 60) * 2 * Math.PI), cy - 48 * Math.cos((14 / 60) * 2 * Math.PI), c2C.amber, 2.6)) // minute hand
  p.push(mod2CDot(cx, cy, c2C.ink, 3))
  p.push(mod2CTxt(cx, 208, 'classical wave theory', 12.5, c2C.red, 'middle', '700'))
  p.push(mod2CTxt(cx, 226, '1.163×10⁴ s ≈ 3.23 hours', 11.5, c2C.red, 'middle', '700'))
  // CENTRE: the verdict
  p.push(mod2CTxt(370, 118, 'a miss of more than', 11.5, c2C.red))
  p.push(mod2CTxt(370, 144, '10¹³', 21, c2C.red, 'middle', '800'))
  // RIGHT: the quantum instant at the surface
  p.push(mod2CRect(430, 190, 240, 20, c2C.panelB, c2C.ink, 2))
  p.push(mod2CTxt(550, 232, 'metal surface (sodium, φ = 2.28 eV)', 11, c2C.tealInk))
  p.push(mod2CArrow(455, 60, 540, 180, c2C.orange, 2.6))
  p.push(mod2CTxt(452, 52, 'one 500-nm photon,', 11, c2C.orange, 'start', '700'))
  p.push(mod2CTxt(452, 67, 'hf = 2.480 eV', 11, c2C.orange, 'start', '700'))
  p.push(mod2CTxt(555, 62, 'quantum verdict', 12, c2C.teal, 'middle', '700'))
  p.push(mod2CTxt(555, 80, 'ejection < 10⁻⁹ s', 12.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CDot(585, 183, c2C.teal, 4.5))
  p.push(mod2CArrow(588, 178, 638, 128, c2C.teal, 2.4))
  p.push(mod2CTxt(640, 120, 'e⁻ out:', 11, c2C.tealInk, 'end', '700'))
  p.push(mod2CTxt(640, 134, 'K_max = 0.200 eV', 11, c2C.tealInk, 'end', '700'))
  return mod2CSvg(720, 250, 'The time-lag clock pair: the classical wave theory needs 3.23 hours for one atom to gather the work function, while quantum ejection is observed within a nanosecond', p)
}

/* Body fig 4 — the wave-vs-photon verdict scoreboard (the five failures) */
const mod2CFig4 = (): string => {
  const p: string[] = []
  p.push(mod2CRect(28, 34, 664, 232, c2C.white, c2C.ink, 2))
  p.push(mod2CRect(28, 34, 664, 26, c2C.panelA, 'none', 0))
  p.push(mod2CRect(248, 34, 5, 232, c2C.red, 'none', 0))
  p.push(mod2CRect(498, 34, 5, 232, c2C.teal, 'none', 0))
  p.push(mod2CTxt(139, 51, 'THE FAILURE', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(373, 51, 'THE WAVE THEORY SAYS', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(604, 51, 'THE PHOTON ANSWERS', 11.5, c2C.tealInk, 'middle', '700'))
  const seps = [60, 101, 142, 183, 224]
  for (const y of seps) p.push(mod2CLine(28, y, 692, y, c2C.sep, 1.4))
  const rows: Array<[string[], string[], string[]]> = [
    [['a threshold frequency', 'exists at all'], ['any frequency works', 'if only it is bright enough'], ['below f₀ nothing,', 'however bright, ever']],
    [['intensity must not set', 'the electron energy'], ['a brighter wave carries', 'more energy per electron'], ['K_max reads hf alone,', 'blind to intensity']],
    [['the time-lag'], ['3.23 h for one atom', 'to gather the toll'], ['instant ejection,', '< 10⁻⁹ s']],
    [['what brightness buys'], ['faster electrons'], ['more electrons,', 'same energy each']],
    [['no ejection below f₀', '— ever'], ['patience should', 'eventually pay'], ['never: hf < φ', 'cannot pay the toll']],
  ]
  const centers = [80.5, 121.5, 162.5, 203.5, 244.5]
  rows.forEach(([a, b, c], i) => {
    const y = centers[i]
    const line = (arr: string[]): number => (arr.length === 2 ? -8 : 0)
    a.forEach((t, k) => p.push(mod2CTxt(139, y + line(a) + k * 16 + 4, t, 11.5, c2C.ink, 'middle', '600')))
    b.forEach((t, k) => p.push(mod2CTxt(373, y + line(b) + k * 16 + 4, t, 11, c2C.red, 'middle', '600')))
    c.forEach((t, k) => p.push(mod2CTxt(604, y + line(c) + k * 16 + 4, t, 11, c2C.teal, 'middle', '600')))
  })
  p.push(mod2CTxt(360, 288, 'the census the photon hypothesis answers in one line: K_max = hf − φ', 12, c2C.orange, 'middle', '700'))
  return mod2CSvg(720, 300, 'The wave-versus-photon verdict scoreboard listing the five failures of the wave theory and the one-line photon answer to each', p)
}

/* Body fig 5 — brightness buys count, not speed */
const mod2CFig5 = (): string => {
  const p: string[] = []
  p.push(mod2CTxt(360, 26, 'BRIGHTNESS BUYS COUNT, NOT SPEED', 13.5, c2C.tealInk, 'middle', '700'))
  // LEFT: the dim beam
  p.push(mod2CRect(60, 180, 240, 20, c2C.panelB, c2C.ink, 2))
  p.push(mod2CTxt(180, 222, 'sodium, λ = 400 nm', 11, c2C.tealInk))
  p.push(mod2CTxt(64, 58, 'dim beam', 11.5, c2C.amber, 'start', '700'))
  for (const [x1, y1, x2, y2] of [[80, 70, 130, 175], [145, 62, 185, 175], [205, 72, 240, 175]] as Array<[number, number, number, number]>) {
    p.push(mod2CArrow(x1, y1, x2, y2, c2C.amber, 2.2))
  }
  p.push(mod2CDot(262, 175, c2C.teal, 4.5))
  p.push(mod2CArrow(266, 170, 312, 118, c2C.teal, 2.4))
  p.push(mod2CTxt(316, 112, 'K_max = 0.820 eV', 11.5, c2C.tealInk, 'end', '700'))
  // RIGHT: the bright beam, same colour
  p.push(mod2CRect(420, 180, 240, 20, c2C.panelB, c2C.ink, 2))
  p.push(mod2CTxt(540, 222, 'sodium, λ = 400 nm', 11, c2C.tealInk))
  p.push(mod2CTxt(424, 58, 'same λ, 8× brighter', 11.5, c2C.orange, 'start', '700'))
  for (const [x1, y1, x2, y2] of [[432, 66, 462, 175], [470, 58, 500, 175], [508, 64, 538, 175], [546, 56, 576, 175], [584, 62, 614, 175], [622, 68, 646, 175], [560, 92, 590, 175]] as Array<[number, number, number, number]>) {
    p.push(mod2CArrow(x1, y1, x2, y2, c2C.orange, 2))
  }
  for (const x of [566, 596, 626]) {
    p.push(mod2CDot(x, 175, c2C.teal, 4.5))
    p.push(mod2CArrow(x + 4, 170, x + 44, 124, c2C.teal, 2.2))
  }
  p.push(mod2CTxt(660, 112, 'K_max = 0.820 eV', 11.5, c2C.tealInk, 'end', '700'))
  p.push(mod2CTxt(660, 126, 'unchanged', 10.5, c2C.teal, 'end', '700'))
  // the centre verdict
  p.push(mod2CTxt(360, 106, 'same colour', 11.5, c2C.mid))
  p.push(mod2CTxt(360, 126, '⇒ same energy each', 12, c2C.ink, 'middle', '700'))
  p.push(mod2CTxt(360, 146, 'brightness buys electrons per second', 10.5, c2C.mid))
  return mod2CSvg(720, 240, 'Two beams of the same 400 nanometre colour on sodium: the eight-times brighter beam ejects more electrons per second but the maximum kinetic energy stays 0.820 electronvolts on both sides', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (embedded inside exercise `figures` arrays)        */
/* ------------------------------------------------------------------ */

/* Sol fig 1 — the lambda_0 conversion machine */
const mod2CSol1 = (): string => {
  const p: string[] = []
  p.push(mod2CRect(30, 55, 160, 50, c2C.panelA, c2C.amber, 2))
  p.push(mod2CTxt(110, 78, 'hc', 13, c2C.ink, 'middle', '700'))
  p.push(mod2CTxt(110, 95, '1239.84 eV·nm', 11.5, c2C.amber, 'middle', '700'))
  p.push(mod2CArrow(190, 80, 238, 80, c2C.ink, 2.2))
  p.push(mod2CTxt(214, 70, '÷ φ', 12, c2C.ink, 'middle', '700'))
  p.push(mod2CRect(238, 55, 192, 50, c2C.white, c2C.teal, 2))
  p.push(mod2CTxt(334, 78, "φ = the metal's toll", 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(334, 95, 'in electronvolts', 10.5, c2C.mid))
  p.push(mod2CArrow(430, 80, 478, 80, c2C.ink, 2.2))
  p.push(mod2CTxt(454, 70, 'λ₀', 12, c2C.teal, 'middle', '700'))
  p.push(mod2CRect(478, 55, 172, 50, c2C.panelA, c2C.teal, 2))
  p.push(mod2CTxt(564, 78, 'λ₀ = 1239.84/φ nm', 11.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CTxt(564, 95, 'the opening line', 10.5, c2C.mid))
  p.push(mod2CTxt(340, 130, 'worked: Zn — 1239.84 ÷ 4.30 = 288.34 nm (ultraviolet)', 11.5, c2C.orange, 'middle', '700'))
  p.push(mod2CTxt(340, 148, 'worked: Cs — 1239.84 ÷ 1.90 = 652.55 nm (deep red)', 11.5, c2C.orange, 'middle', '700'))
  return mod2CSvg(680, 165, 'The threshold-wavelength conversion machine: divide the constant hc equal to 1239.84 electronvolt nanometres by the work function in electronvolts to obtain the threshold wavelength in nanometres', p)
}

/* Sol fig 2 — the 650-nm verdict line against the seven gates */
const mod2CSol2 = (): string => {
  const p: string[] = []
  const x0 = 64, scale = 24, base = 200
  p.push(mod2CTxt(340, 24, 'THE 650-NM VERDICT LINE', 12.5, c2C.tealInk, 'middle', '700'))
  const rows = [48, 72, 96, 120, 144, 168, 192]
  PHI2C.forEach(([m, phi, col], i) => {
    const w = phi * scale
    p.push(mod2CRect(x0, rows[i], w, 17, col === c2C.red ? c2C.panelB : c2C.panelA, col, 1.8))
    p.push(mod2CTxt(x0 - 8, rows[i] + 13, m, 10.5, c2C.ink, 'end', '700'))
    p.push(mod2CTxt(x0 + w + 6, rows[i] + 13, col === c2C.teal && m === 'Cs' ? 'in — 0.007 eV spare' : 'out', 10, m === 'Cs' ? c2C.teal : c2C.red, 'start', '700'))
  })
  const yLine = base - E650 * scale // 1.907 eV
  p.push(mod2CLine(50, yLine, 620, yLine, c2C.orange, 2.4, '8 5'))
  p.push(mod2CTxt(620, yLine - 7, 'E(650 nm) = 1.907 eV', 11, c2C.orange, 'end', '700'))
  // the eV axis
  p.push(mod2CLine(x0, 214, x0 + 168, 214, c2C.ink, 1.8))
  for (let v = 0; v <= 7; v++) {
    p.push(mod2CLine(x0 + v * scale, 214, x0 + v * scale, 219, c2C.mid, 1.2))
    p.push(mod2CTxt(x0 + v * scale, 230, `${v}`, 9, c2C.mid))
  }
  p.push(mod2CTxt(252, 230, 'φ (eV)', 9.5, c2C.mid, 'start'))
  // the zoom bubble on the Cs gap
  p.push(mod2CLine(112, 154, 376, 106, c2C.orange, 1.2, '4 4'))
  p.push(`<circle cx="420" cy="90" r="46" fill="${c2C.white}" stroke="${c2C.orange}" stroke-width="2"/>`)
  p.push(mod2CTxt(415, 66, '1.907 eV', 9.5, c2C.orange, 'middle', '700'))
  p.push(mod2CLine(385, 74, 445, 74, c2C.orange, 2.2))
  p.push(mod2CTxt(415, 90, '0.007 eV', 9, c2C.orange, 'middle', '700'))
  p.push(mod2CLine(385, 98, 445, 98, c2C.teal, 2.2))
  p.push(mod2CTxt(415, 114, 'Cs: 1.90', 9.5, c2C.teal, 'middle', '700'))
  p.push(mod2CTxt(340, 248, 'only caesium clears the bar — by 0.007 eV', 11.5, c2C.orange, 'middle', '700'))
  return mod2CSvg(680, 250, 'The 650-nanometre photon energy line at 1.907 electronvolts drawn across the seven work-function bars: only caesium stays under the line, with a zoom bubble showing the 0.007 electronvolt margin', p)
}

/* Sol fig 3 — the lag arithmetic on a logarithmic clock */
const mod2CSol3 = (): string => {
  const p: string[] = []
  p.push(mod2CTxt(340, 30, 'P_atom = 1.0×10⁻³ W m⁻² × 3.1416×10⁻²⁰ m² = 3.1416×10⁻²³ W', 11, c2C.ink, 'middle', '600'))
  p.push(mod2CTxt(340, 50, 't = φ ÷ P = 3.653×10⁻¹⁹ J ÷ 3.1416×10⁻²³ W = 1.163×10⁴ s = 3.23 h', 11, c2C.ink, 'middle', '600'))
  const tX = (t: number): number => 50 + ((Math.log10(t) + 9) / 14) * 590 // 1e-9 .. 1e5 s
  p.push(mod2CArrow(44, 120, 646, 120, c2C.ink, 2))
  for (let d = -9; d <= 5; d++) {
    const x = tX(Math.pow(10, d))
    p.push(mod2CLine(x, 120, x, 126, c2C.mid, 1.2))
    const sup = '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'
    const digits = Math.abs(d).toString().split('').map((ch) => sup[Number(ch)]).join('')
    p.push(mod2CTxt(x, 142, d < 0 ? `10${sup[0]}${digits}` : `10${digits}`, 9, c2C.mid))
  }
  p.push(mod2CTxt(345, 160, 'time gathering the toll (s) — log axis', 10, c2C.mid))
  p.push(mod2CDot(tX(1e-9), 120, c2C.teal, 5))
  p.push(mod2CTxt(68, 96, 'quantum observed', 10, c2C.teal, 'middle', '700'))
  p.push(mod2CTxt(68, 108, '< 10⁻⁹ s', 10.5, c2C.tealInk, 'middle', '700'))
  p.push(mod2CDot(tX(1.163e4), 120, c2C.red, 5))
  p.push(mod2CTxt(598, 96, 'classical prediction', 10, c2C.red, 'middle', '700'))
  p.push(mod2CTxt(598, 108, '1.163×10⁴ s = 3.23 h', 10.5, c2C.red, 'middle', '700'))
  p.push(mod2CArrow(60, 178, 592, 178, c2C.red, 2))
  p.push(mod2CArrow(592, 178, 60, 178, c2C.red, 2))
  p.push(mod2CTxt(326, 196, 'a miss of more than 10¹³', 12, c2C.red, 'middle', '700'))
  return mod2CSvg(680, 200, 'The classical time-lag arithmetic on a logarithmic time axis: the atom gathers 3.1416 times ten to the minus 23 watts, needing 3.23 hours against an observed lag below a nanosecond', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonMod2C: Lesson = {
  id: 'mod-work-functions',
  number: '2.3',
  title: 'Work Functions',
  concepts: [
    'work function φ', 'threshold frequency f₀', 'threshold wavelength λ₀', 'seven-metal register',
    '650-nm verdict', 'time-lag census', 'intensity independence', "Einstein's photoelectric equation",
  ],
  objectives: [
    'define the work function φ as the per-metal escape toll and read the seven-metal register with confidence',
    'convert any work function into its threshold wavelength through λ₀ = hc/φ = 1239.84/φ(eV) nm',
    'run the ejection verdict for any wavelength against the register, including the 650-nm scan where only caesium passes',
    'prove why no intensity however large can eject electrons below the threshold frequency',
    'reproduce the classical time-lag census (3.23 hours against an observed nanosecond) and the five failures it belongs to',
    'answer all five failures with the single line K_max = hf − φ',
  ],
  prerequisites: ['mod-einsteins-equation'],
  sources: ['codata-2018', 'einstein-1905', 'ap-physics-2-ced'],
  blocks: [
    { kind: 'heading', text: 'The Toll at the Surface' },
    { kind: 'para', text: 'Picture one electron in the outermost skin of a metal. It is not free: the positive lattice of ions holds it with electrostatic forces from every side, and the surface is the last boundary it must cross. To leave the metal, the electron must pay an energy price — the least energy that lifts it from the Fermi sea of the metal to a state of rest just outside the surface. That price is set by the metal itself, by the kind of atoms in the lattice, by the way they pack, and by the state of the surface on that day. Physics names the price the **work function**, written $\\phi$, and measures it in electronvolts. One electronvolt is the kinetic energy an electron gains falling through one volt: $1\\ \\text{eV} = 1.602176634\\times10^{-19}\\ \\text{J}$, exact by the 2019 SI. The work function is the toll booth of the photoelectric effect: no electron crosses without paying it.' },
    { kind: 'para', text: 'Lesson 2.2 built the other half of the story. Einstein\u2019s 1905 proposal — that light of frequency $f$ travels as quanta each carrying $E = hf$ — turned the photoelectric equation into a single line: $K_{\\text{max}} = hf - \\phi$. The photon brings the payment $hf$; the metal charges the fixed toll $\\phi$; whatever remains becomes the electron\u2019s kinetic energy outside, and the fastest escaping electron carries the maximum of it, $K_{\\text{max}}$. That one line is the whole machinery of this lesson. What the lesson adds is the metal\u2019s side of the ledger: the actual numbers of $\\phi$ for seven real metals, the threshold each number implies, the verdicts those thresholds hand down on particular wavelengths, and the five-question census in which the wave theory of light fails and the photon hypothesis answers everything at once.' },
    { kind: 'para', text: 'Two derived quantities organise everything. Since the photon payment is $hf$, ejection demands $hf \\ge \\phi$, so there is a **threshold frequency** $f_0 = \\phi/h$: below it, no photon can pay the toll, and above it every photon can. The same statement on the wavelength side gives a **threshold wavelength** $\\lambda_0 = hc/\\phi$ — the longest wavelength that still opens the metal for business. These are not approximations or trends; they are exact rearrangements of the one equation, and every register entry in this lesson reproduces them to the pinned decimals. When you can read a metal\u2019s $\\phi$, you can read its $f_0$ and its $\\lambda_0$ without any further physics — the conversions are arithmetic, and the arithmetic is where exam marks live.' },
    { kind: 'para', text: 'A word of honesty before the register opens. The work function is a *surface* property, and real surfaces are never the ideal diagrams of textbooks: different crystal faces of the same metal expose different atomic arrangements, adsorbed gas layers shift the price by tenths of an electronvolt, and oxide films shift it further. Registers therefore quote clean-surface values with an honest spread. We pin the textbook set — the seven metals of the next section — and quote the spreads where they matter (silver and caesium carry the widest). The physics is unaffected: whatever the surface paid on the day of measurement, the photon either brings more than that price or it does not.' },
    { kind: 'callout', tone: 'definition', title: 'Work function', text: 'A metal\u2019s work function $\\phi$ is said to be the minimum energy that must be supplied to free an electron from that metal\u2019s surface — the least payment that releases one electron from rest inside to rest just outside. Thus $hf_0 = \\phi$: light of frequency $f_0$ pays exactly the toll, light of lower frequency never can. $\\phi$ is measured in electronvolts and is a property of the surface, not of the light.' },
    { kind: 'terms', items: [
      { term: 'work function φ', def: 'the minimum energy needed to free an electron from a given metal surface; a fixed per-metal price measured in electronvolts, set by the lattice and the condition of the surface' },
      { term: 'threshold frequency f₀', def: 'the minimum light frequency that can eject electrons from a metal, $f_0 = \\phi/h$: below f₀ no ejection occurs at any intensity, above it every photon pays the toll with kinetic energy to spare' },
      { term: 'threshold wavelength λ₀', def: 'the longest wavelength that still ejects electrons from a metal, $\\lambda_0 = hc/\\phi$ — the metal\u2019s opening line in the spectrum; wavelengths longer than λ₀ are closed for business' },
      { term: 'electronvolt (eV)', def: 'the energy an electron gains through a potential difference of one volt: 1 eV = 1.602176634×10⁻¹⁹ J exactly; the natural unit for work functions because the register spans 1.90 to 6.35 eV' },
      { term: 'photocathode', def: 'the photosensitive metal surface in a photocell from which electrons are ejected; caesium and caesium-coated surfaces are chosen precisely because their low toll opens in the visible and near-infrared' },
      { term: 'surface sensitivity', def: 'the dependence of the measured work function on the state of the surface — crystal face, adsorbed gases, oxide layers — the reason registers quote spreads such as Ag 4.26–4.73 eV and Cs 1.90–2.14 eV' },
    ] },
    { kind: 'heading', text: 'The Seven-Metal Register' },
    { kind: 'para', text: 'The examiners\u2019 working set contains seven metals, and the register reads like a leaderboard of escape prices. At the cheap end sits **caesium** at $\\phi = 1.90$ eV — the toll so low that ordinary red light can pay it, which is exactly why real photocathodes are caesium-coated. Its alkali cousins follow almost on top of one another: **sodium** at 2.28 eV and **potassium** at 2.29 eV, separated by one hundredth of an electronvolt — a near-tie that will matter when we order threshold wavelengths. Then a wide gulf, and the engineering metals: **silver** at 4.26 eV, **zinc** at 4.30 eV, **copper** at 4.70 eV. Finally the most reluctant surface in the set, **platinum** at 6.35 eV, whose toll is more than three times caesium\u2019s: $6.35/1.90 = 3.34$, so a platinum surface demands photons with 3.34 times the energy before the first electron can leave.' },
    { kind: 'figure', caption: 'The seven-metal work-function register as bars: caesium, sodium and potassium carry tolls near 2 eV (and open in the visible), silver, zinc and copper sit near 4–5 eV, and platinum at 6.35 eV is the most reluctant surface in the set — three and a third times the price of caesium.', svg: mod2CFig1() },
    { kind: 'para', text: 'Each entry in the register implies a threshold frequency and a threshold wavelength, and the full table is worth keeping in one view because every verdict question in the exercises is answered from it. The frequency column $f_0 = \\phi e/h$ follows from $hf_0 = \\phi$ with $\\phi$ converted to joules; the wavelength column $\\lambda_0 = hc/\\phi$ is the same statement through $\\lambda = c/f$, with the product $hc = 1239.841984\\ \\text{eV·nm}$ doing the conversion in one division. Notice how the alkali trio\u2019s thresholds land inside or near the visible band while the engineering metals\u2019 thresholds hide in the ultraviolet — the pattern the next figure makes visible.' },
    { kind: 'table', caption: 'The pinned seven-metal register: work function, threshold frequency and threshold wavelength (clean-surface textbook values, hc = 1239.84 eV·nm).', head: ['metal', 'φ (eV)', 'f₀ (10¹⁴ Hz)', 'λ₀ (nm)', 'where it opens'], rows: [
      ['Cs', '1.90', '4.594', '652.55', 'visible — deep red'],
      ['Na', '2.28', '5.513', '543.79', 'visible — green'],
      ['K', '2.29', '5.537', '541.42', 'visible — green'],
      ['Ag', '4.26', '10.301', '291.09', 'ultraviolet'],
      ['Zn', '4.30', '10.397', '288.34', 'ultraviolet'],
      ['Cu', '4.70', '11.365', '263.80', 'ultraviolet'],
      ['Pt', '6.35', '15.354', '195.25', 'deep ultraviolet'],
    ] },
    { kind: 'para', text: 'Reading the table is reading the physics. The three metals that open in the visible are precisely the three cheap ones: caesium\u2019s 652.55 nm threshold sits in the deep red, and sodium and potassium open at 543.79 and 541.42 nm — two green lines only 2.37 nm apart, a reminder that potassium\u2019s slightly *higher* toll (2.29 against 2.28 eV) buys a slightly *shorter* opening wavelength. Silver, zinc, copper and platinum demand wavelengths so short the visible band cannot supply them: their thresholds at 195–291 nm live in the ultraviolet, which is why a zinc plate in ordinary daylight stays silent and why the classic classroom demonstrations of the effect use zinc under ultraviolet lamps, not under torches.' },
    { kind: 'callout', tone: 'warn', title: 'Measured φ depends on the surface condition', text: 'The register quotes clean-surface values, but a measured work function moves with the crystal face exposed, with adsorbed gases and with oxide films. The honest spreads are wide: silver runs from 4.26 to 4.73 eV across registers, caesium from 1.90 to 2.14 eV. The spread shifts the threshold wavelength with it — silver\u2019s λ₀ runs from 291.09 nm down to 262.12 nm — but it never changes the structure of the physics: for whichever φ your surface carries that day, λ₀ = 1239.84/φ and the verdicts below follow. In numerical answers, use the register value you are given; never average the spread.' },
    { kind: 'heading', text: "Threshold Wavelengths: Each Metal's Opening Line" },
    { kind: 'para', text: 'The threshold wavelength deserves its own derivation, short as it is, because it is the quantity that connects the register to the spectrum. The argument is one chain of equalities with a single physical input: at the threshold, an electron leaves with *nothing to spare*.' },
    { kind: 'derivation', title: 'The threshold wavelength from the toll', statement: 'At threshold the fastest ejected electron has zero kinetic energy, so the photon payment exactly covers the toll.', steps: [
      { label: 'Start from Einstein\u2019s equation', formula: 'K_{\\text{max}} = hf - \\phi', explanation: 'the photon brings hf, the metal charges φ, and the electron keeps the remainder as kinetic energy.' },
      { label: 'Set K_max = 0', formula: 'hf_0 = \\phi', explanation: 'at the threshold frequency the fastest electron leaves with zero kinetic energy — the payment matches the toll exactly.' },
      { label: 'Solve for the frequency', formula: 'f_0 = \\frac{\\phi}{h}', explanation: 'with φ in joules; in electronvolts the same line reads f₀ = φ(eV) × e/h, and e/h = 2.41799×10¹⁴ Hz per eV.' },
      { label: 'Convert to wavelength', formula: '\\lambda_0 = \\frac{c}{f_0} = \\frac{hc}{\\phi}', explanation: 'the wavelength of a photon whose energy is exactly the toll — the longest wavelength that still opens the metal.' },
      { label: 'Insert the pinned constant', formula: '\\lambda_0(\\text{nm}) = \\frac{1239.84}{\\phi(\\text{eV})}', explanation: 'because hc = 1239.841984 eV·nm for the exact 2019-SI constants h and c; one division turns any register entry into its opening line.' },
    ], result: '$\\lambda_0 = hc/\\phi$ — with hc = 1239.84 eV·nm, the threshold wavelength in nanometres is 1239.84 divided by the work function in electronvolts.' },
    { kind: 'para', text: 'The formula carries an immediate structural consequence: $\\lambda_0$ runs **inverse** to $\\phi$. Double the toll, halve the opening wavelength. The register\u2019s ordering of thresholds is therefore the exact reverse of its ordering of work functions: $\\lambda_0$ descends as Cs (652.55), Na (543.79), K (541.42), Ag (291.09), Zn (288.34), Cu (263.80), Pt (195.25) nm, while $\\phi$ climbs 1.90, 2.28, 2.29, 4.26, 4.30, 4.70, 6.35 eV. Platinum\u2019s toll being 3.34 times caesium\u2019s forces its opening line to 652.55/3.34 ≈ 195 nm — and indeed 1239.84/6.35 = 195.25 nm. One division, verified across the whole register, is the kind of check that costs thirty seconds in an exam and catches every slip.' },
    { kind: 'figure', caption: 'The seven threshold wavelengths laid on one wavelength axis against the visible band: caesium opens at deep-red 652.55 nm, sodium and potassium open almost together in the green, and silver, zinc, copper and platinum keep their gates shut until the ultraviolet arrives.', svg: mod2CFig2() },
    { kind: 'para', text: 'The strip makes the near-tie and the gulf visible at once. Sodium and potassium open within 2.4 nm of each other — indistinguishable to anything but a good monochromator — while caesium\u2019s gate sits 109 nm further down the spectrum, in a region where cheap red and near-infrared photons already pay. On the ultraviolet side the four engineering metals cluster: silver and zinc open within 3 nm of each other (291.09 against 288.34), copper 25 nm shorter, platinum alone down at 195.25 nm. A wavelength axis drawn once is worth a page of prose: you can see, without any arithmetic, which lamps can drive which metals.' },
    { kind: 'example', title: 'Find the threshold wavelength of zinc and of caesium, and state where each sits in the spectrum.', steps: [
      'Sol. Split the two metals; the machinery is one division each.',
      'Take hc in the exam-friendly unit: hc = 1239.84 eV·nm (the exact 2019-SI product, rounded).',
      'Now, zinc: λ₀ = 1239.84/4.30 = 288.34 nm — shortward of the 380 nm violet edge, so zinc opens in the ultraviolet and stays shut under visible light.',
      'Now, caesium: λ₀ = 1239.84/1.90 = 652.55 nm — longward of 620 nm, deep in the red, so cheap red photons already pay the toll.',
      'Check the inverse law: caesium\u2019s toll is 4.30/1.90 = 2.26 times zinc\u2019s, and 288.34/652.55 = 1/2.26 — the halves agree.',
      'Hence Zn opens at 288.34 nm (ultraviolet) and Cs at 652.55 nm (deep red) — and the check certifies both divisions at once.',
    ], answer: 'λ₀(Zn) = 288.34 nm, ultraviolet; λ₀(Cs) = 652.55 nm, deep red — the inverse law ties the two answers together' },
    { kind: 'heading', text: 'The 650-Nanometre Verdict' },
    { kind: 'para', text: 'Verdict questions are the exam\u2019s favourite way to test this material, and the 650 nm scan is the classic. Deep-red light of wavelength 650 nm carries a photon energy of $E = 1239.84/650 = 1.907$ eV. Now walk down the register and compare that single number with each toll in turn. Caesium charges 1.90 eV — the photon carries 1.907, so it pays with 0.007 eV to spare, and the escaping electrons have $K_{\\text{max}} = 1.907 - 1.90 = 0.007$ eV: a whisper of an electron, but an ejection. Sodium charges 2.28 eV — the payment falls short by 0.214 eV, and no electron leaves. Potassium charges 2.29 eV — short by 0.383 eV, silence. Silver, zinc, copper and platinum are short by 2.35 to 4.44 eV — not a verdict, a non-starter. One photon energy, seven comparisons, one survivor.' },
    { kind: 'para', text: 'The margin is worth savouring because it is so small. Caesium clears the 650-nm bar by 0.007 eV out of 1.907 — three parts in a thousand. Had the register quoted the high end of caesium\u2019s honest spread, 2.14 eV, the photon at 1.907 eV would *fail* there too: 650-nm light ejects from caesium at the low-spread value and cannot at the high-spread one. That is not a contradiction; it is surface sensitivity doing exactly what the definition says. The lesson: when a question pins a register value, judge against that value and nothing else — the margin arithmetic is the answer.' },
    { kind: 'example', title: 'A 650-nm beam falls in turn on each of the seven register metals. Which of them eject electrons, and what is the maximum kinetic energy where ejection occurs?', steps: [
      'Sol. Split the work: one photon energy, then seven comparisons.',
      'Take the photon energy: E(650 nm) = 1239.84/650 = 1.907 eV — the payment on offer for every surface.',
      'Now, the scan: Cs charges 1.90 eV (1.90 < 1.907 — pays, with 0.007 eV spare); Na charges 2.28 (short by 0.214); K charges 2.29 (short by 0.383); Ag 4.26, Zn 4.30, Cu 4.70 and Pt 6.35 all fall short by more than the whole payment.',
      'So, the verdict: only caesium ejects — sodium and potassium miss, and the engineering metals never even reach the question.',
      'Now, the kinetic energy where ejection occurs: K_max(Cs) = 1.907 − 1.90 = 0.007 eV, the tiniest surplus in the register.',
      'Hence one survivor — Cs, with K_max = 0.007 eV — and every other metal of the register stays silent at 650 nm.',
    ], figures: [{ svg: mod2CSol2(), caption: 'The verdict line: the 650-nm photon energy 1.907 eV drawn across the seven work-function gates — only the caesium bar stays under the line, by 0.007 eV.' }], answer: 'only Cs ejects (1.90 < 1.907), with K_max = 0.007 eV; Na and K miss by 0.214 and 0.383 eV and the four UV metals never open' },
    { kind: 'para', text: 'The same scan answers a design question that photograph detectors and solar-eye devices answer daily: which surface works at which wavelength? A detector for 650-nm light needs a photocathode with $\\phi < 1.907$ eV, and in our register exactly one metal qualifies. Push the wavelength shorter and the eligible set widens: at 543 nm the photon carries 2.283 eV, so sodium just opens along with caesium; at 400 nm (3.100 eV) sodium, potassium and caesium all work, and by 200 nm (6.199 eV) every metal in the register including platinum pays out. The eligible set is a pure consequence of one inequality, $1239.84/\\lambda > \\phi$, run seven times.' },
    { kind: 'heading', text: 'Brighter Is Not Deeper' },
    { kind: 'para', text: 'Now the question students get wrong most often: what does brightness buy? Consider sodium under 600-nm red light. The photon energy is $1239.84/600 = 2.066$ eV; the toll is 2.28 eV; the payment falls short by 0.214 eV. Can we force an ejection by turning the lamp up — ten times, a thousand times, a searchlight? No. Brightness multiplies the *number* of photons arriving per second, never the energy *of* each photon. Every 600-nm photon arrives with 2.066 eV, and 2.066 < 2.28: each one individually fails to pay, and a queue of failed payments is still failed. A sodium surface under 600-nm light — however bright — ejects nothing, forever.' },
    { kind: 'para', text: 'The point repays a second statement in wave language, because the wave theory predicts exactly the opposite. In Maxwell\u2019s picture the light wave\u2019s energy is spread smoothly over the beam, and a brighter beam pumps energy into an electron faster; given enough brightness, the electron should gather the toll and leave, whatever the colour. The photon picture draws the line where the wave theory cannot: the toll is charged **per electron, per event**, and the paying unit is one photon whose whole energy arrives at once. Colour — frequency — sets what each payment is worth; brightness sets how many payments arrive. The two dials never mix.' },
    { kind: 'figure', caption: 'The intensity experiment on one sodium surface at fixed 400-nm colour: the eight-times brighter beam delivers eight times more photons, hence eight times more ejected electrons per second — but every electron still leaves with exactly the same maximum kinetic energy of 0.820 eV, because every photon still brings 3.100 eV and the toll is still 2.28 eV.', svg: mod2CFig5() },
    { kind: 'para', text: 'Above threshold, then, brightness has a precise and limited job. At 400 nm on sodium, each photon carries 3.100 eV and leaves 0.820 eV for the electron after the toll: doubling the lamp doubles the photon flux, hence doubles the number of electrons per second and the photocurrent — while the *fastest* electron still leaves with 0.820 eV, the *stopping potential* still reads 0.820 V, and the threshold stays exactly where it was. Brighter light is a wider gate with the same exit speed. Any exam answer that lets intensity touch $K_{\\text{max}}$, $V_s$ or $f_0$ has mixed the two dials, and the marker will catch it.' },
    { kind: 'callout', tone: 'warn', title: 'No intensity can buy an ejection', text: 'Below the threshold frequency, no intensity however large — searchlight, laser array, solar surface — ejects a single electron, because each photon individually carries less than the toll. Above threshold, intensity multiplies the electron count and never the electron energy. The common exam trap asserts that brighter light means faster electrons: it is the wave theory\u2019s answer, and it is wrong by exactly the experiment Millikan and Lenard made famous.' },
    { kind: 'heading', text: 'The Wave Theory\u2019s Five Failures' },
    { kind: 'para', text: 'By 1905 the experimental photoelectric record contained a census of facts, and the wave theory of light — complete, victorious Maxwellian wave theory — answered every one of them wrongly. The census is worth assembling in full, because it is the cleanest example in physics of a theory failing on every observable at once, and because the photon hypothesis will erase the whole list with a single line. The classical setup is this: a light wave of intensity $I$ falls on a metal; its energy is spread continuously over the wavefront; an electron at the surface absorbs wave energy continuously until it has gathered the work function, whereupon it leaves. Predict what that picture says, then read what experiment says.' },
    { kind: 'para', text: 'The classical prediction of the time-lag is the loudest failure, and it can be computed from the census\u2019s own numbers. Take a dim but honest lamp delivering $I = 1.0\\times10^{-3}\\ \\text{W m}^{-2}$ on a sodium photocell, and let one surface atom present its classical cross-section: a circle of radius one angstrom, area $A = \\pi(10^{-10})^2 = 3.1416\\times10^{-20}\\ \\text{m}^2$. The wave delivers to that atom the power $P = IA = 3.1416\\times10^{-23}\\ \\text{W}$ — twenty-three orders of magnitude less than a watt. The toll is $\\phi = 2.28$ eV $= 3.653\\times10^{-19}$ J. The gathering time is the division $t = \\phi/P = 1.163\\times10^{4}$ s: **3.23 hours** of continuous arrival before the first electron can leave. Experiment sees the first electrons in less than a nanosecond — the classical prediction misses by more than thirteen orders of magnitude.' },
    { kind: 'derivation', title: 'The classical time-lag census', statement: 'One atom of area π(10⁻¹⁰)² = 3.1416×10⁻²⁰ m² gathers wave energy under I = 1.0×10⁻³ W m⁻² until it holds the work function of sodium.', steps: [
      { label: 'The atom\u2019s share of the wave', formula: 'P = IA = 1.0\\times10^{-3} \\times 3.1416\\times10^{-20}', explanation: 'the wave spreads its power smoothly, so the atom collects only the power falling on its own cross-section: 3.1416×10⁻²³ W.' },
      { label: 'The toll in joules', formula: '\\phi = 2.28\\ \\text{eV} = 2.28 \\times 1.602176634\\times10^{-19} = 3.653\\times10^{-19}\\ \\text{J}', explanation: 'the sodium work function converted with the exact elementary charge.' },
      { label: 'Divide toll by power', formula: 't = \\frac{\\phi}{P} = \\frac{3.653\\times10^{-19}}{3.1416\\times10^{-23}} = 1.163\\times10^{4}\\ \\text{s}', explanation: 'the classical gathering time — hours, because the atom intercepts so little of a smooth wave.' },
      { label: 'Convert and compare', formula: '1.163\\times10^{4}\\ \\text{s} = 3.23\\ \\text{h}, \\quad \\text{observed} < 10^{-9}\\ \\text{s}', explanation: 'the ratio 1.163×10⁴ / 10⁻⁹ ≈ 10¹³: the prediction is wrong by more than thirteen orders of magnitude — among the largest misses in the history of measurement.' },
    ], result: 'The wave theory demands 1.163×10⁴ s = 3.23 hours for the first ejection; observation shows less than 10⁻⁹ s — a miss of more than 13 orders of magnitude.' },
    { kind: 'figure', caption: 'The time-lag clock pair: the classical wave theory needs 3.23 hours for one atom of sodium to gather the 3.653×10⁻¹⁹ J toll at 3.1416×10⁻²³ W, while the quantum picture ejects within a nanosecond of the first adequate photon\u2019s arrival — a miss of more than 13 orders of magnitude.', svg: mod2CFig3() },
    { kind: 'para', text: 'The lag is one failure; the census holds five, and each is fatal on its own. Listed in the order the experiments fixed them, and with the wave theory\u2019s own verdict against each:' },
    { kind: 'list', marker: 'roman', items: [
      '**A threshold frequency exists.** For every metal there is a frequency $f_0 = \\phi/h$ below which nothing is ejected, however bright the light and however long the wait. The wave theory knows no per-metal frequency floor: energy is energy, and a bright enough wave of any colour should eventually pay.',
      '**Intensity must not set the electron energy — and does not.** Experiment: brighter light of the same colour ejects *more* electrons, but never *faster* ones; $K_{\\text{max}}$ and the stopping potential are blind to intensity. The wave theory predicts the opposite: a brighter wave carries more amplitude, hence more energy per electron, hence faster ejections at higher energies.',
      '**The time-lag is missing.** As computed above, the classical gathering time for one atom under a dim lamp is 3.23 hours; observation shows ejection within $10^{-9}$ s — a miss of more than thirteen orders of magnitude. Real photoelectric devices fire instantly.',
      '**$K_{\\text{max}}$ depends on frequency, not intensity.** Experiment: change the colour, and the electron energy follows the frequency — the stopping-potential line versus frequency is straight with slope $h/e$. The wave theory ties electron energy to wave amplitude and has no use for frequency at all in setting it.',
      '**Below $f_0$, no ejection ever.** Not at any intensity, not after any patience: photons with $hf < \\phi$ simply cannot pay. The wave theory\u2019s continuous accumulation only needs *time*, so it must predict eventual ejection at any colour — and no amount of waiting has ever obliged.',
    ] },
    { kind: 'para', text: 'Set side by side, the two columns make the scale of the collapse plain. The wave theory fails on all five observables simultaneously — a threshold it cannot have, an intensity law backwards, a time-lag wrong by thirteen orders, an energy law with the wrong dial, and a refusal below threshold it cannot explain. No patch of Maxwell\u2019s theory fixes one failure without breaking another: smoothing the energy fixes the lag but kills the threshold; sharpening the threshold kills the intensity law. The census is not a list of anomalies waiting for a better wave model — it is the sound of a picture failing at its foundations.' },
    { kind: 'figure', caption: 'The wave-versus-photon verdict scoreboard: the five failures of the census, what the wave theory says about each, and the one-line answer the photon hypothesis gives — the whole collapse of the classical picture on one card.', svg: mod2CFig4() },
    { kind: 'heading', text: 'One Line Answers All Five' },
    { kind: 'para', text: 'Einstein\u2019s 1905 hypothesis is one sentence: light of frequency $f$ travels in quanta of energy $hf$, and photoemission is a single quantum paying a single toll for a single electron. Run the sentence against the census and watch every item fall. A threshold frequency exists because the payment is quantised: $hf \\ge \\phi$ is a genuine inequality, not a rate. Intensity counts photons and not their energy, so brightness multiplies the electron *count* and leaves $K_{\\text{max}} = hf - \\phi$ untouched — the intensity dial and the energy dial never mix. The time-lag collapses because no gathering is needed: the first photon that arrives *with* $hf \\ge \\phi$ delivers the whole toll at once, and under any real lamp such photons arrive within nanoseconds — the observed instant. The electron energy follows frequency because the payment $hf$ *is* the frequency. And below $f_0$, no photon ever carries enough, so no patience ever helps.' },
    { kind: 'para', text: 'Notice what the photon hypothesis did *not* do. It did not amend the wave theory — did not add a damping term, a surface layer, or a correction factor. It replaced the assumption that killed the wave theory everywhere at once: the assumption that light\u2019s energy spreads continuously through the beam. Restore the quantum, and the five failures turn out to be five consequences of one sentence. That is the shape of a scientific revolution at its best — not five repairs, but one idea that makes five repairs unnecessary. The same sentence carries the Compton shift and the photon momentum of the next lesson; the toll register of this lesson is simply where it first touched ground.' },
    { kind: 'callout', tone: 'theorem', title: 'Einstein\u2019s one-line census', text: 'One quantum pays one toll for one electron: $K_{\\text{max}} = hf - \\phi$. Hence: (i) $f_0 = \\phi/h$ — a hard threshold; (ii) brightness sets the electron count, never the electron energy; (iii) ejection is immediate when a paying photon arrives — no gathering, no lag; (iv) $K_{\\text{max}}$ tracks frequency because the payment is $hf$; (v) below $f_0$ every photon fails singly, so no intensity or patience ever ejects. Five observations, one line.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'JEE Main\u2019s dual-nature unit asks this lesson\u2019s questions almost verbatim: read a work function, convert to a threshold wavelength, judge ejection at a given wavelength, and explain why intensity cannot eject below threshold. NEET asks the register as ordering questions — which metal opens in the visible, which needs ultraviolet. AP Physics 2\u2019s quantum unit poses the five-failure census as explanation items: why the wave theory fails on threshold, on intensity, and on the time-lag. The numerical core is always the same two moves — $E = 1239.84/\\lambda$ and $K_{\\text{max}} = E - \\phi$ — run once per metal. Drill the register until the seven tolls and seven thresholds are recall, not derivation.' },
    { kind: 'formula', name: 'Einstein\u2019s photoelectric equation', latex: 'K_{\\text{max}} = hf - \\phi', note: 'the photon payment hf minus the metal\u2019s toll φ equals the fastest electron\u2019s kinetic energy outside — the one line behind the whole lesson' },
    { kind: 'formula', name: 'Threshold wavelength', latex: '\\lambda_0 = \\frac{hc}{\\phi} = \\frac{1239.84}{\\phi(\\text{eV})}\\ \\text{nm}', note: 'the metal\u2019s opening line: wavelengths longer than λ₀ cannot eject at any intensity' },
    { kind: 'formula', name: 'Threshold frequency', latex: 'f_0 = \\frac{\\phi}{h} = \\frac{\\phi(\\text{eV})}{4.1357\\times10^{-15}\\ \\text{eV·s}}', note: 'below f₀ nothing is ever ejected; e/h = 2.41799×10¹⁴ Hz per eV converts the register in one multiplication' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'In the seven-metal register, which metal has the LOWEST work function and what is its value?',
        options: ['potassium, 2.29 eV', 'sodium, 2.28 eV', 'caesium, 1.90 eV', 'silver, 4.26 eV', 'platinum, 6.35 eV'],
        answer: 2,
        explain: 'Caesium carries the cheapest toll in the register at 1.90 eV — the reason real photocathodes are caesium-coated. Sodium (2.28) and potassium (2.29) are a near-tie just above it, silver\u2019s 4.26 eV is the cheapest of the engineering metals, and platinum\u2019s 6.35 eV is the most expensive surface in the set — the exact reverse of the ordering of threshold wavelengths.',
      },
      {
        q: 'The threshold wavelength of copper (φ = 4.70 eV) is closest to',
        options: ['195 nm', '288 nm', '653 nm', '264 nm', '544 nm'],
        answer: 3,
        explain: 'One division does it: λ₀ = 1239.84/4.70 = 263.80 nm, so 264 nm is the read. The distractors are the neighbours\u2019 thresholds: 288 nm is zinc\u2019s, 653 nm is caesium\u2019s and 544 nm is sodium\u2019s, while 195 nm belongs to the most expensive surface, platinum — mixing up the register is the trap this question exists to catch.',
      },
      {
        q: 'Five observations killed the wave theory of photoemission. Which statement below is NOT one of them?',
        options: ['no electrons emerge at all below the threshold frequency, however bright the light', 'the classical gathering time for one atom is 3.23 hours while ejection is observed within 10⁻⁹ s', 'brighter light of the same colour leaves the maximum kinetic energy unchanged', 'the maximum kinetic energy follows the frequency of the light, not its intensity', 'the emitted current rises steadily for minutes after a bright lamp is switched on'],
        answer: 4,
        explain: 'Options 1–4 are four of the five pinned failures — the hard threshold, the 3.23-hour lag against a nanosecond, intensity-blind K_max, and frequency-set energy (the fifth failure, intensity independence, is option 3\u2019s statement). A current that rises for minutes is the classical gathering picture\u2019s PREDICTION — precisely what is not observed, since the first adequate photon ejects at once. The wave theory\u2019s needs belong to the failure list; its slow currents belong to its corpse.',
      },
      {
        q: 'A 650-nm photon carries 1.907 eV. Which metals of the register can it eject from?',
        options: ['all seven metals', 'caesium and sodium only', 'caesium only', 'none of the seven', 'sodium and potassium only'],
        answer: 2,
        explain: 'The verdict is one comparison per metal: only caesium\u2019s toll (1.90 eV) sits below the 1.907 eV payment, and it passes by just 0.007 eV. Sodium misses by 0.214 eV and potassium by 0.383 eV, so the pair at 2.28–2.29 eV is out; the engineering metals at 4.26–6.35 eV are short by more than the entire payment. Even platinum would only open to wavelengths of 195.25 nm or shorter.',
      },
      {
        q: 'Sodium is lit with 400-nm light well above threshold. The lamp is made eight times brighter at the same wavelength. What happens?',
        options: ['the maximum kinetic energy rises eightfold', 'eight times as many electrons are ejected per second, each with the same K_max = 0.820 eV', 'the threshold wavelength of the sodium shifts shorter', 'the work function of the sodium surface drops', 'the first ejection is delayed because the surface needs more gathering time'],
        answer: 1,
        explain: 'Brightness multiplies the photon flux, so the electron count per second rises eightfold — but every 400-nm photon still brings 3.100 eV, the toll is still 2.28 eV, and every electron still leaves with K_max = 3.100 − 2.28 = 0.820 eV. The threshold and the work function belong to the metal, not to the lamp; and the gathering time is a wave-theory fiction the photon picture abolished — ejection was never delayed to begin with.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State what the work function of a metal measures, and name the metal of the seven-metal register with the lowest toll together with its value.',
          solution: [
            'Sol. Split the definition from the register read.',
            'Take the definition: the work function φ is the minimum energy that must be supplied to free one electron from the metal\u2019s surface — a fixed per-surface price, charged per electron, measured in electronvolts.',
            'Now, the register: the seven tolls read Cs 1.90, Na 2.28, K 2.29, Ag 4.26, Zn 4.30, Cu 4.70, Pt 6.35 eV — so the lowest belongs to caesium.',
            'Hence φ measures the per-electron escape toll of the surface; caesium carries the lowest at 1.90 eV.',
          ],
          answer: 'the minimum energy to free one electron from the surface; caesium, φ = 1.90 eV',
        },
        {
          q: 'From the register table, state the threshold wavelength of copper and the spectral band it sits in. What follows for copper under visible light?',
          solution: [
            'Sol. Split the table read from the consequence.',
            'Take the table: copper carries φ = 4.70 eV, so λ₀ = 1239.84/4.70 = 263.80 nm.',
            'Now, the band: 263.80 nm lies well short of the 380 nm violet edge — deep ultraviolet.',
            'Hence no visible wavelength (380–700 nm) can pay copper\u2019s toll: copper stays silent under all visible light, at any brightness.',
          ],
          answer: 'λ₀(Cu) = 263.80 nm, deep ultraviolet — no visible light can eject from copper at any intensity',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the threshold wavelength of zinc (φ = 4.30 eV) from hc = 1239.84 eV·nm, and verify your answer against the register.',
          solution: [
            'Sol. Split: one division plus one check.',
            'Take the formula: λ₀ = hc/φ = 1239.84/4.30.',
            'Now, the division: 1239.84/4.30 = 288.34 nm.',
            'Check against the register: the pinned entry for zinc reads exactly 288.34 nm — the division reproduces it.',
            'Hence λ₀(Zn) = 288.34 nm, ultraviolet — zinc\u2019s gate opens only to ultraviolet photons.',
          ],
          figures: [{ svg: mod2CSol1(), caption: 'The conversion machine at work on zinc: one division of 1239.84 eV·nm by the 4.30 eV toll gives the 288.34 nm opening line.' }],
          answer: '288.34 nm (ultraviolet), matching the pinned register entry',
        },
        {
          q: 'A caesium surface is lit with 400-nm light. Find the maximum kinetic energy of the ejected electrons and the stopping potential they would need.',
          solution: [
            'Sol. Split: photon energy first, then the subtraction.',
            'Take the payment: E(400 nm) = 1239.84/400 = 3.100 eV.',
            'Now, the toll: φ(Cs) = 1.90 eV, so K_max = 3.100 − 1.90 = 1.200 eV.',
            'Now, the stopping potential: an electron of 1.200 eV is stopped by 1.200 V, so V_s = 1.200 V.',
            'Hence K_max = 1.200 eV and V_s = 1.200 V — numerically equal because one electronvolt is exactly one volt\u2019s worth of stopping for one electron.',
          ],
          answer: 'K_max = 1.200 eV; V_s = 1.200 V',
        },
        {
          q: 'Will 500-nm light eject electrons from potassium (φ = 2.29 eV)? If yes, compute K_max and the stopping potential; if no, state the longest wavelength that would.',
          solution: [
            'Sol. Split: the verdict first, then the number.',
            'Take the payment: E(500 nm) = 1239.84/500 = 2.480 eV.',
            'Now, the verdict: 2.480 > φ = 2.29 eV, so the photon pays with 0.19 eV to spare — ejection occurs.',
            'Now, the surplus: K_max = 2.480 − 2.29 = 0.190 eV, and the stopping potential reads V_s = 0.190 V.',
            'Hence yes — K_max = 0.190 eV with V_s = 0.190 V; no shorter wavelength is needed, since 500 nm is already well below λ₀(K) = 541.42 nm.',
          ],
          answer: 'yes: E = 2.480 eV > 2.29 eV, so K_max = 0.190 eV and V_s = 0.190 V',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Run the 650-nm verdict for the full register: compute the photon energy, decide for each metal, and give K_max where ejection occurs.',
          solution: [
            'Sol. Split: one energy, seven verdicts.',
            'Take the payment: E(650 nm) = 1239.84/650 = 1.907 eV.',
            'Now, the scan: Cs charges 1.90 < 1.907 — pays; Na 2.28 and K 2.29 both exceed 1.907 — fail; Ag 4.26, Zn 4.30, Cu 4.70 and Pt 6.35 exceed it by far — fail.',
            'Now, the kinetic energy where ejection occurs: K_max(Cs) = 1.907 − 1.90 = 0.007 eV.',
            'Hence only caesium ejects at 650 nm, with K_max = 0.007 eV — the narrowest margin in the register.',
          ],
          figures: [{ svg: mod2CSol2(), caption: 'The verdict line for this scan: the 1.907 eV payment crosses all seven gates and only the caesium bar stays under it, by 0.007 eV.' }],
          answer: 'E(650) = 1.907 eV; only Cs passes (K_max = 0.007 eV); Na, K, Ag, Zn, Cu and Pt all fail',
        },
        {
          q: 'Copper under 200-nm ultraviolet: compute the photon energy, the maximum kinetic energy of the ejected electrons, and the stopping potential.',
          solution: [
            'Sol. Split: payment, toll, surplus.',
            'Take the payment: E(200 nm) = 1239.84/200 = 6.199 eV.',
            'Now, the toll: φ(Cu) = 4.70 eV, far below the payment — ejection is comfortably on.',
            'Now, the surplus: K_max = 6.199 − 4.70 = 1.499 eV, and the stopping potential reads V_s = 1.499 V.',
            'Hence K_max(Cu, 200 nm) = 1.499 eV with V_s = 1.499 V.',
          ],
          answer: 'K_max = 1.499 eV (V_s = 1.499 V)',
        },
        {
          q: 'A 600-nm beam falls on sodium. Show quantitatively that no ejection occurs, and state the change that would open the surface.',
          solution: [
            'Sol. Split the verdict from the remedy.',
            'Take the payment: E(600 nm) = 1239.84/600 = 2.066 eV.',
            'Now, the verdict: φ(Na) = 2.28 eV > 2.066 eV — every photon falls 0.214 eV short, so no electron leaves at any brightness.',
            'Now, the remedy: shorten the wavelength below λ₀(Na) = 1239.84/2.28 = 543.79 nm; there the payment exactly covers the toll and ejection begins.',
            'Hence 600 nm on sodium is dead — raising intensity changes nothing; only a wavelength below 543.79 nm opens the surface.',
          ],
          answer: 'E(600) = 2.066 eV < φ = 2.28 eV: no ejection at any intensity; the wavelength must drop below λ₀ = 543.79 nm',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Carry out the classical time-lag census: one sodium atom of cross-section π(10⁻¹⁰)² m² under 1.0×10⁻³ W m⁻² of wave light. Compare with the observed lag.',
          solution: [
            'Sol. Split: power per atom, toll in joules, division, verdict.',
            'Take the atom\u2019s share of the wave: P = IA = 1.0×10⁻³ × 3.1416×10⁻²⁰ = 3.1416×10⁻²³ W.',
            'Now, the toll in joules: φ(Na) = 2.28 eV = 2.28 × 1.602176634×10⁻¹⁹ = 3.653×10⁻¹⁹ J.',
            'Now, the gathering time: t = φ/P = 3.653×10⁻¹⁹/3.1416×10⁻²³ = 1.163×10⁴ s = 3.23 h.',
            'Now, the comparison: the observed lag is below 10⁻⁹ s, so the classical prediction is too long by a factor of 1.163×10¹³ — more than thirteen orders of magnitude.',
            'Hence the wave theory\u2019s 3.23 hours against a nanosecond of observation: the loudest of the five failures.',
          ],
          figures: [{ svg: mod2CSol3(), caption: 'The lag arithmetic on one log axis: the atom gathers 3.1416×10⁻²³ W, the toll needs 1.163×10⁴ s = 3.23 h, and the observed nanosecond sits thirteen decades to the left.' }],
          answer: 'P = 3.1416×10⁻²³ W; t = 1.163×10⁴ s = 3.23 h versus observed < 10⁻⁹ s — a miss of more than 13 orders of magnitude',
        },
        {
          q: 'Compute the threshold frequency of caesium from φ = 1.90 eV, and verify the identity f₀ = c/λ₀ using λ₀ = 652.55 nm.',
          solution: [
            'Sol. Split: the multiplication, then the identity check.',
            'Take the conversion factor: e/h = 1.602176634×10⁻¹⁹/6.62607015×10⁻³⁴ = 2.41799×10¹⁴ Hz per eV.',
            'Now, the multiplication: f₀ = 1.90 × 2.41799×10¹⁴ = 4.594×10¹⁴ Hz.',
            'Check the identity: c/λ₀ = 2.99792458×10⁸/652.55×10⁻⁹ = 4.594×10¹⁴ Hz — the same number, as f₀ = c/λ₀ demands.',
            'Hence f₀(Cs) = 4.594×10¹⁴ Hz, verified two independent ways.',
          ],
          answer: 'f₀(Cs) = 4.594×10¹⁴ Hz (= c/652.55 nm)',
        },
        {
          q: 'Sodium under 400-nm light reads a stopping potential of 0.820 V at 1.0 mW. Predict the stopping potential at 2.0 mW and at 0.5 mW (same wavelength), and explain what does change.',
          solution: [
            'Sol. Split: the invariance, then the only dial that moves.',
            'Take the law: V_s = K_max/e = (hf − φ)/e involves the photon energy hf and the toll φ — neither involves the intensity.',
            'Now, the predictions: at 2.0 mW, V_s = 0.820 V; at 0.5 mW, V_s = 0.820 V — unchanged, because every 400-nm photon still brings 3.100 eV and the toll is still 2.28 eV.',
            'Now, what does change: the photon flux — and with it the number of electrons per second, hence the photocurrent (doubled at 2.0 mW, halved at 0.5 mW).',
            'Hence brightness buys count and never speed: V_s stays 0.820 V while the current scales with the lamp.',
          ],
          answer: 'V_s = 0.820 V at both 2.0 mW and 0.5 mW; only the photocurrent (electron count) scales with intensity',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Enumerate the five failures of the wave theory of photoemission, and give the one-line photon answer to each.',
          solution: [
            'Sol. Split: five failures, five answers, one sentence of machinery.',
            'Take the census: (i) a threshold frequency exists below which nothing ejects; (ii) intensity must not set the electron energy, yet the wave theory needs it to; (iii) the classical time-lag is 3.23 hours where observation shows less than a nanosecond; (iv) K_max follows the frequency, not the intensity; (v) below f₀ no ejection ever occurs, whatever the brightness or the patience.',
            'Now, the one line: K_max = hf − φ — each photon pays one toll for one electron.',
            'Now, the five answers fall out: the quantised payment makes hf ≥ φ a hard threshold (i); brightness counts photons, not their energy, so K_max is intensity-blind (ii); no gathering is needed, so ejection is immediate (iii); the payment hf is the frequency, so the energy tracks colour (iv); and below f₀ every photon fails singly, so no patience ever helps (v).',
            'Hence one sentence retires the whole census — the mark of a replacement, not a repair.',
          ],
          answer: 'the five failures (hard threshold, intensity-blind K_max, the missing lag, frequency-set energy, never below f₀) are all answered by K_max = hf − φ',
        },
        {
          q: 'Silver\u2019s work function spreads from 4.26 to 4.73 eV across registers. Compute the range of threshold wavelengths this spread implies, and comment on what stays fixed.',
          solution: [
            'Sol. Split: two divisions, one comment.',
            'Take the low toll: λ₀ = 1239.84/4.26 = 291.09 nm — the pinned register value.',
            'Now, the high toll: λ₀ = 1239.84/4.73 = 262.12 nm.',
            'So, the spread: silver\u2019s opening line runs from 291.09 nm down to 262.12 nm as the surface condition raises the toll by 0.47 eV.',
            'Now, what stays fixed: the machinery λ₀ = hc/φ and the verdict rule λ < λ₀ — the spread moves the number, never the law.',
            'Hence silver opens anywhere in 262.12–291.09 nm depending on its surface, and every verdict must be judged against the φ actually quoted.',
          ],
          figures: [{ svg: mod2CSol1(), caption: 'The conversion machine applied to silver\u2019s spread: two tolls give two opening lines — 291.09 nm at φ = 4.26 eV and 262.12 nm at φ = 4.73 eV.' }],
          answer: 'λ₀ runs from 291.09 nm (φ = 4.26 eV) to 262.12 nm (φ = 4.73 eV); the law λ₀ = hc/φ is unchanged',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'You must build a detector for 650-nm light using the register\u2019s metals. Derive the eligibility condition, apply it to all seven metals, and give the longest wavelength at which sodium would still qualify.',
          solution: [
            'Sol. Split: the condition, the scan, and the sodium edge.',
            'Take the condition: a 650-nm photon carries E = 1239.84/650 = 1.907 eV, so a metal qualifies exactly when φ < 1.907 eV.',
            'Now, the scan: only Cs (1.90 eV) clears the bar; Na (2.28), K (2.29), Ag (4.26), Zn (4.30), Cu (4.70) and Pt (6.35) all fail — the detector must be caesium-coated, and even then K_max = 1.907 − 1.90 = 0.007 eV.',
            'Now, the sodium edge: sodium qualifies for wavelengths with 1239.84/λ > 2.28, i.e. λ < 543.79 nm — its threshold, in the green.',
            'Hence at 650 nm the register offers exactly one photocathode (Cs, by 0.007 eV), and sodium would need light below 543.79 nm to join.',
          ],
          answer: 'condition φ < 1.907 eV; only Cs qualifies (K_max = 0.007 eV); sodium joins only for λ < 543.79 nm',
        },
        {
          q: 'Explain, at research depth, why the work function is a surface fingerprint rather than a bulk constant, and why the photon picture survives the spread unscathed. Support the argument with the register\u2019s spreads and one numerical verdict that flips inside the spread.',
          solution: [
            'Sol. Split: the surface physics, the photon invariance, the number.',
            'Take the surface physics: the escaping electron crosses only the topmost atomic layers, so the toll it pays is set by the outermost arrangement — which crystal face is exposed, what gases are adsorbed, what oxide has grown. Faces of the same metal differ by tenths of an electronvolt; the register\u2019s spreads (Ag 4.26–4.73 eV, Cs 1.90–2.14 eV) are exactly this in numbers.',
            'Now, the photon invariance: Einstein\u2019s line K_max = hf − φ takes whatever φ the surface carries that day — the law never asked the toll to be a bulk constant, only that it be charged per electron per event. A spread in φ is a spread in thresholds, not a failure of the equation.',
            'Now, the number: 280-nm light carries E = 1239.84/280 = 4.428 eV. At the low spread (φ = 4.26 eV) it ejects, with K_max = 4.428 − 4.26 = 0.168 eV; at the high spread (φ = 4.73 eV) it cannot — the verdict flips inside one metal\u2019s spread.',
            'Hence φ is a surface fingerprint — measurable, tabulated with honest spreads — and the photon picture is untouched by the spread, because the payment-per-event structure holds for any toll the surface presents.',
          ],
          answer: 'φ is set by the outermost layers (face, adsorbates, oxide) so it varies — Ag 4.26–4.73, Cs 1.90–2.14 eV; K_max = hf − φ holds for whatever toll the surface presents — e.g. 280-nm light (4.428 eV) ejects from silver at the low spread (K_max = 0.168 eV) but not at the high',
        },
      ] },
    ] },
  ],
}
