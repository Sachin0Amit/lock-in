import type { Lesson } from '../../../src/data/library/types'

/**
 * SEAT E — lesson 4.5 "Production of X-Rays (Coolidge's Tube)" (id
 * mod-coolidge-tube, export lessonMod4E). EXAM-GAP LANE RUN 52, Task 4-E2,
 * modern-physics ch.4, part file for the orchestrator to assemble into
 * ch-04.ts.
 *
 * Every arithmetic fact below is pinned in docs/research/mod-ch04-wip/
 * pin_check_mod4.py (157/157 GREEN, run BEFORE any prose; the Coolidge
 * register is its S5 block): the CODATA-2018 constants (h = 6.62607015e-34
 * J·s, c = 2.99792458e8 m/s, e = 1.602176634e-19 C, hc = 1239.842 eV·nm);
 * the 1913 Coolidge hot-cathode revolution; the Duane-Hunt floors reused
 * from the S1 register — 87 kV -> 14.25 pm, 100 kV -> 12.40 pm; the
 * efficiency law f = 1e-9·Z·V with the W target (Z = 74) — f(87 kV) =
 * 0.006438, f(60 kV) = 0.00444, f(100 kV) = 0.0074; the power ledger —
 * 87 kV × 100 mA -> 8700 W beam -> 56.011 W X-ray + 8643.99 W heat, and
 * 60 kV × 5 mA -> 300 W beam -> 1.332 W X-ray + 298.668 W heat; the
 * rotating-anode track speeds (15 cm track) — 3000 rpm -> 23.562 m/s,
 * 9000 rpm -> 70.686 m/s; the photon-rate conversion — 2.25 W at a 50 keV
 * mean photon energy -> 2.8087e14 photons/s; the soft photon read —
 * 15 keV -> 82.66 pm; the Bragg register — NaCl d = 0.282 nm with Cu K-alpha
 * λ = 0.15406 nm -> θ1 = 15.852 deg (first order), θ2 = 33.120 deg (second
 * order); the Mo K-alpha recompute — λ = 0.07107 nm -> sinθ = 0.126 ->
 * θ = 7.24 deg.
 *
 * Quiz key [0,3,0,4,2] (probed FREE against the live 788-key bank —
 * pin_check_mod4.py FINAL_KEYS prints exactly this for mod-coolidge-tube).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and exercise
 * below is OUR OWN engine-checked arithmetic on OUR OWN values; the
 * Coolidge-1913 / JEE-2026-syllabus ground is absorbed and named, never
 * copied.
 */

/* ------------------------------------------------------------------ */
/* seat E palette + font (the vivid warm set — no blue/indigo, no      */
/* retired hexes; every hex from the run-52 COMMON_SPEC palette list)  */
/* ------------------------------------------------------------------ */
const m4Epal = {
  ink: '#1c1917', // primary text — warm black ink
  mid: '#65a30d', // bright lime — formulas, values, second-level labels
  teal: '#0d9488', // vivid teal — captions, secondary structure
  tealInk: '#0f766e', // teal ink — teal primary text
  green: '#16a34a', // vivid green — structure strokes, axes
  greenInk: '#166534', // rich green ink — titles, emphasised labels
  amber: '#d97706', // bright amber — connectors, ticks, operand text
  orange: '#ea580c', // vivid orange — accent, key values, arrows
  red: '#dc2626', // vivid red — the wall, the heat
  panel: '#fef3c7', // amber-100 tinted fill
  panel2: '#ffedd5', // orange-100 tinted fill
  sep: '#fcd34d', // light separators
  grid: '#5eead4', // faint grids, unpicked borders
  white: '#ffffff',
}
const m4Efont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const m4Er = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* m4E SVG helpers (plain text only — no $, no TeX, no carets;         */
/* minus is U+2212, powers are Unicode superscripts)                   */
/* ------------------------------------------------------------------ */
const m4Esvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const m4Etxt = (
  x: number, y: number, s: string,
  size = 12.5, color = m4Epal.ink, anchor: 'start' | 'middle' | 'end' = 'middle', weight = '600',
): string =>
  `<text stroke="${m4Epal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${m4Er(x)}" y="${m4Er(y)}" font-family="${m4Efont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const m4Eline = (
  x1: number, y1: number, x2: number, y2: number,
  color = m4Epal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${m4Er(x1)}" y1="${m4Er(y1)}" x2="${m4Er(x2)}" y2="${m4Er(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Edot = (x: number, y: number, color = m4Epal.ink, r = 4): string =>
  `<circle cx="${m4Er(x)}" cy="${m4Er(y)}" r="${r}" fill="${color}"/>`

const m4Ecircle = (
  cx: number, cy: number, r: number, stroke: string, sw = 2, fill = 'none', dash = '',
): string =>
  `<circle cx="${m4Er(cx)}" cy="${m4Er(cy)}" r="${m4Er(r)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Erect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 4): string =>
  `<rect x="${m4Er(x)}" y="${m4Er(y)}" width="${m4Er(w)}" height="${m4Er(h)}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''} rx="${rx}"/>`

const m4Epoly = (pts: string[], color: string, w = 2.2, dash = ''): string =>
  `<polyline points="${pts.join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const m4Earrow = (x1: number, y1: number, x2: number, y2: number, color = m4Epal.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return m4Eline(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${m4Er(x2)},${m4Er(y2)} ${m4Er(bx + px * 4.5)},${m4Er(by + py * 4.5)} ${m4Er(bx - px * 4.5)},${m4Er(by - py * 4.5)}" fill="${color}"/>`
}

/* a zigzag photon arrow — the X-ray quantum on its way out */
const m4Ephoton = (x1: number, y: number, x2: number, color: string, w = 2.2, zig = 7): string => {
  const n = Math.max(6, Math.round(Math.abs(x2 - x1) / 18))
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const x = x1 + ((x2 - x1) * i) / n
    const yy = y + (i === 0 || i === n ? 0 : (i % 2 === 0 ? -zig : zig))
    pts.push(`${m4Er(x)},${m4Er(yy)}`)
  }
  return m4Epoly(pts, color, w)
}

/* svg wrapper with aria-label (kept as a function so every figure call site reads the same) */
function m4EsvgWrap(w: number, h: number, label: string, body: string[]): string {
  return m4Esvg(w, h, label, body)
}

/* ------------------------------------------------------------------ */
/* m4E body figures (all four referenced by the prose)                 */
/* ------------------------------------------------------------------ */

/* body figure 1 — the Coolidge tube cross-section */
const m4EFigTube = (): string => {
  const p: string[] = []
  // the evacuated glass envelope
  p.push(m4Erect(70, 70, 720, 290, m4Epal.white, m4Epal.greenInk, 2.5, 60))
  p.push(m4Etxt(400, 95, 'evacuated glass envelope', 12, m4Epal.teal))
  // filament supply leads
  p.push(m4Eline(10, 175, 98, 175, m4Epal.ink, 2))
  p.push(m4Eline(10, 235, 98, 235, m4Epal.ink, 2))
  p.push(m4Etxt(12, 152, 'filament supply (sets the tube current i)', 11.5, m4Epal.tealInk, 'start'))
  // focusing cup (open to the right)
  p.push(m4Eline(95, 135, 95, 255, m4Epal.amber, 3.5))
  p.push(m4Eline(95, 135, 140, 155, m4Epal.amber, 3.5))
  p.push(m4Eline(95, 255, 140, 238, m4Epal.amber, 3.5))
  p.push(m4Etxt(58, 122, 'focusing cup', 11.5, m4Epal.amber, 'start', '700'))
  // tungsten filament coil
  const coil: string[] = []
  for (let i = 0; i <= 6; i++) coil.push(`${m4Er(105 + i * 6)},${m4Er(i % 2 === 0 ? 212 : 188)}`)
  p.push(m4Epoly(coil, m4Epal.orange, 2.6))
  p.push(m4Etxt(60, 280, 'tungsten filament (hot cathode)', 11.5, m4Epal.orange, 'start', '700'))
  p.push(m4Eline(122, 266, 122, 220, m4Epal.orange, 1.2))
  // the electron beam converging on the focal spot
  p.push(m4Earrow(150, 178, 648, 187, m4Epal.tealInk, 2.2))
  p.push(m4Earrow(150, 190, 655, 193, m4Epal.tealInk, 2.2))
  p.push(m4Earrow(150, 202, 648, 199, m4Epal.tealInk, 2.2))
  p.push(m4Etxt(390, 155, 'electron beam (tube current i)', 12, m4Epal.tealInk, 'middle', '700'))
  // rotating tungsten anode with slanted target face
  p.push(`<polygon points="655,110 700,290 790,290 790,110" fill="${m4Epal.panel2}" stroke="${m4Epal.ink}" stroke-width="2"/>`)
  p.push(m4Eline(655, 110, 700, 290, m4Epal.ink, 2.5))
  p.push(m4Etxt(745, 258, 'tungsten', 11.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(745, 274, 'rotating anode', 11.5, m4Epal.greenInk, 'middle', '700'))
  // rotation arrow above the anode
  p.push(m4Epoly(['705,100', '730,82', '760,78', '788,88'], m4Epal.teal, 2, '5 4'))
  p.push(m4Earrow(762, 79, 788, 88, m4Epal.teal, 2))
  p.push(m4Etxt(745, 62, '3000 to 9000 rpm', 11.5, m4Epal.tealInk, 'middle', '700'))
  // focal spot
  p.push(m4Edot(675.8, 193, m4Epal.red, 5))
  p.push(m4Etxt(585, 120, 'focal spot', 11.5, m4Epal.red, 'start', '700'))
  p.push(m4Eline(620, 124, 671, 186, m4Epal.red, 1.2))
  // beryllium window on the bottom face
  p.push(m4Eline(590, 360, 680, 360, m4Epal.teal, 7))
  p.push(m4Etxt(635, 400, 'beryllium window', 11.5, m4Epal.tealInk, 'middle', '700'))
  p.push(m4Eline(635, 366, 635, 386, m4Epal.tealInk, 1.2))
  // the X-ray beam leaving through the window
  p.push(m4Earrow(676, 200, 618, 445, m4Epal.orange, 2.6))
  p.push(m4Earrow(676, 200, 652, 455, m4Epal.orange, 2.6))
  p.push(m4Earrow(676, 200, 690, 448, m4Epal.orange, 2.6))
  p.push(m4Etxt(545, 442, 'X-ray beam', 12, m4Epal.orange, 'start', '700'))
  return m4EsvgWrap(860, 470, 'Cross-section of a Coolidge tube: heated tungsten filament in a focusing cup boils off electrons that accelerate to a rotating tungsten anode, form a focal spot, and the X-rays leave through a beryllium window', p)
}

/* body figure 2 — the two-dials panel: filament current vs anode voltage */
const m4EFigDials = (): string => {
  const p: string[] = []
  const XL = (E: number) => 90 + (E * 300) / 87
  const XR = (E: number) => 470 + (E * 340) / 100
  const Y = (I: number) => 340 - I
  const curve = (A: number, Emax: number, X: (e: number) => number, color: string, w = 2.4): string => {
    const pts: string[] = []
    for (let E = 0.5; E <= Emax; E += 1) {
      const I = A * (E / 20) * Math.exp(1 - E / 20)
      pts.push(`${m4Er(X(E))},${m4Er(Y(I))}`)
    }
    return m4Epoly(pts, color, w)
  }
  p.push(m4Etxt(230, 55, 'dial 1 — filament current i', 14, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(650, 55, 'dial 2 — anode voltage V', 14, m4Epal.greenInk, 'middle', '700'))
  // left axes
  p.push(m4Earrow(90, 340, 400, 340, m4Epal.green, 2.2))
  p.push(m4Earrow(90, 340, 90, 80, m4Epal.green, 2.2))
  p.push(m4Etxt(245, 395, 'photon energy (keV)', 12.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(84, 88, 'intensity', 12.5, m4Epal.greenInk, 'end', '700'))
  for (const E of [20, 40, 60, 80]) {
    p.push(m4Eline(XL(E), 340, XL(E), 130, m4Epal.grid, 1, '2 6'))
    p.push(m4Etxt(XL(E), 358, `${E}`, 11, m4Epal.teal, 'middle'))
  }
  // the shared wall (both curves at 87 kV)
  p.push(m4Eline(XL(87), 340, XL(87), 130, m4Epal.red, 2.2, '6 4'))
  p.push(m4Etxt(388, 118, 'same wall: λₘᵢₙ = 14.25 pm', 11.5, m4Epal.red, 'end', '700'))
  p.push(curve(120, 87, XL, m4Epal.teal))
  p.push(curve(235, 87, XL, m4Epal.orange))
  p.push(m4Etxt(150, 100, 'high i', 11.5, m4Epal.orange, 'start', '700'))
  p.push(m4Etxt(160, 225, 'low i', 11.5, m4Epal.tealInk, 'start', '700'))
  p.push(m4Etxt(250, 150, 'the brightness dial —', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(250, 168, 'more photons per second,', 11.5, m4Epal.amber, 'start'))
  p.push(m4Etxt(250, 186, 'photons of the same energies', 11.5, m4Epal.amber, 'start'))
  // right axes
  p.push(m4Earrow(470, 340, 830, 340, m4Epal.green, 2.2))
  p.push(m4Earrow(470, 340, 470, 80, m4Epal.green, 2.2))
  p.push(m4Etxt(650, 395, 'photon energy (keV)', 12.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(464, 88, 'intensity', 12.5, m4Epal.greenInk, 'end', '700'))
  for (const E of [20, 40, 60, 80, 100]) {
    p.push(m4Eline(XR(E), 340, XR(E), 130, m4Epal.grid, 1, '2 6'))
    p.push(m4Etxt(XR(E), 358, `${E}`, 11, m4Epal.teal, 'middle'))
  }
  p.push(m4Eline(XR(60), 340, XR(60), 115, m4Epal.amber, 2.2, '6 4'))
  p.push(m4Eline(XR(87), 340, XR(87), 110, m4Epal.red, 2.2, '6 4'))
  p.push(m4Etxt(668, 128, '60 kV — λₘᵢₙ = 20.66 pm', 11.5, m4Epal.amber, 'end', '700'))
  p.push(m4Etxt(760, 146, '87 kV — λₘᵢₙ = 14.25 pm', 11.5, m4Epal.red, 'end', '700'))
  p.push(curve(180, 60, XR, m4Epal.amber))
  p.push(curve(215, 87, XR, m4Epal.orange))
  p.push(m4Etxt(545, 150, '60 kV beam', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(600, 100, '87 kV beam', 11.5, m4Epal.orange, 'start', '700'))
  p.push(m4Etxt(690, 88, 'the hardness dial —', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(690, 106, 'wall right + curve up', 11.5, m4Epal.amber, 'start'))
  return m4EsvgWrap(860, 430, 'The two dials of a Coolidge tube: raising the filament current grows the whole spectrum under an unchanged wall, while raising the anode voltage moves the Duane-Hunt wall from 20.66 pm at 60 kilovolts to 14.25 pm at 87 kilovolts and lifts the curve', p)
}

/* body figure 3 — the filtration spectrum: before and after the Al filter */
const m4EFigFilter = (): string => {
  const X = (E: number) => 90 + (E * 720) / 90
  const Y = (I: number) => 380 - I
  const raw = (E: number) => 300 * (E / 16) * Math.exp(1 - E / 16)
  const T = (E: number) => 1 / (1 + Math.pow(26 / E, 4))
  const p: string[] = []
  for (const E of [15, 30, 45, 60, 75]) {
    p.push(m4Eline(X(E), 380, X(E), 110, m4Epal.grid, 1, '2 6'))
    p.push(m4Etxt(X(E), 398, `${E}`, 11, m4Epal.teal, 'middle'))
  }
  p.push(m4Earrow(90, 380, 830, 380, m4Epal.green, 2.2))
  p.push(m4Earrow(90, 380, 90, 80, m4Epal.green, 2.2))
  p.push(m4Etxt(460, 425, 'photon energy (keV) — the 87 kV beam', 12.5, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Etxt(84, 88, 'intensity', 12.5, m4Epal.greenInk, 'end', '700'))
  // the eaten region between the two curves (soft end)
  const fill: string[] = []
  for (let E = 0.5; E <= 45; E += 1) fill.push(`${m4Er(X(E))},${m4Er(Y(raw(E)))}`)
  for (let E = 45; E >= 0.5; E -= 1) fill.push(`${m4Er(X(E))},${m4Er(Y(raw(E) * T(E)))}`)
  p.push(`<polygon points="${fill.join(' ')}" fill="${m4Epal.panel2}"/>`)
  // the two spectra
  const ptsA: string[] = []
  for (let E = 0.5; E <= 87; E += 0.75) ptsA.push(`${m4Er(X(E))},${m4Er(Y(raw(E)))}`)
  p.push(m4Epoly(ptsA, m4Epal.amber, 2.6))
  const ptsB: string[] = []
  for (let E = 0.5; E <= 87; E += 0.75) ptsB.push(`${m4Er(X(E))},${m4Er(Y(raw(E) * T(E)))}`)
  p.push(m4Epoly(ptsB, m4Epal.greenInk, 2.6))
  // the wall filtration never moves
  p.push(m4Eline(X(87), 380, X(87), 120, m4Epal.red, 2.2, '6 4'))
  p.push(m4Etxt(782, 108, 'λₘᵢₙ = 14.25 pm — filtration never moves the wall', 12, m4Epal.red, 'end', '700'))
  p.push(m4Etxt(640, 66, 'the filter eats the soft end —', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(640, 84, 'the hard end passes untouched', 11.5, m4Epal.greenInk, 'start'))
  p.push(m4Etxt(400, 120, 'unfiltered beam', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(360, 255, 'after the Al filter', 11.5, m4Epal.greenInk, 'start', '700'))
  // the 15 keV soft photon — the filter's first victim
  p.push(m4Edot(X(15), Y(raw(15) * T(15)), m4Epal.orange, 5))
  p.push(m4Etxt(X(15), 335, '15 keV ↔ 82.66 pm', 11.5, m4Epal.orange, 'middle', '700'))
  p.push(m4Etxt(X(15), 352, 'the filter eats these first', 11, m4Epal.orange, 'middle'))
  return m4EsvgWrap(860, 430, 'Filtration of an 87 kilovolt spectrum by an aluminium filter: the soft end is eaten (a 15 kiloelectronvolt photon at 82.66 picometres first), the hard end passes almost untouched, and the Duane-Hunt wall stays at 14.25 picometres', p)
}

/* body figure 4 — the Bragg geometry: 2d·sinθ path difference */
const m4EFigBragg = (): string => {
  const p: string[] = []
  // the value box
  p.push(m4Erect(110, 50, 460, 108, m4Epal.panel, m4Epal.sep, 1.8, 8))
  p.push(m4Etxt(130, 78, "Bragg's condition: 2d·sinθ = nλ", 13.5, m4Epal.greenInk, 'start', '700'))
  p.push(m4Etxt(130, 100, 'NaCl: d = 0.282 nm — Cu Kα: λ = 0.15406 nm', 12, m4Epal.tealInk, 'start'))
  p.push(m4Etxt(130, 122, 'n = 1 → θ₁ = 15.85°      n = 2 → θ₂ = 33.12°', 12, m4Epal.orange, 'start', '700'))
  // the crystal block and its planes
  p.push(m4Erect(120, 300, 700, 160, m4Epal.panel2, '', 0, 0))
  for (const y of [300, 370, 440]) p.push(m4Eline(120, y, 820, y, m4Epal.green, 2))
  p.push(m4Etxt(700, 430, 'NaCl crystal — atomic planes spaced d', 11.5, m4Epal.tealInk, 'end'))
  // the d arrow at the right edge
  p.push(m4Eline(838, 300, 838, 370, m4Epal.ink, 1.6))
  p.push(m4Eline(832, 300, 844, 300, m4Epal.ink, 1.6))
  p.push(m4Eline(832, 370, 844, 370, m4Epal.ink, 1.6))
  p.push(m4Etxt(854, 339, 'd', 13, m4Epal.ink, 'middle', '700'))
  // incident rays (angle θ to the planes)
  p.push(m4Earrow(209.5, 190, 400, 300, m4Epal.tealInk, 2.4))
  p.push(m4Earrow(88.2, 190, 400, 370, m4Epal.tealInk, 2.4))
  p.push(m4Etxt(40, 175, 'incident beam', 11.5, m4Epal.tealInk, 'start', '700'))
  // scattered rays
  p.push(m4Earrow(400, 300, 659.8, 150, m4Epal.orange, 2.4))
  p.push(m4Earrow(400, 370, 659.8, 220, m4Epal.orange, 2.4))
  p.push(m4Etxt(675, 138, 'reflected beam', 11.5, m4Epal.orange, 'start', '700'))
  // wavefront dashed segments (perpendicular to the rays through P)
  p.push(m4Eline(400, 300, 369.7, 352.5, m4Epal.ink, 1.4, '4 4'))
  p.push(m4Eline(400, 300, 430.3, 352.5, m4Epal.ink, 1.4, '4 4'))
  // the two d·sinθ extra-path pieces along the deeper ray
  p.push(m4Eline(369.7, 352.5, 400, 370, m4Epal.amber, 5))
  p.push(m4Eline(400, 370, 430.3, 352.5, m4Epal.amber, 5))
  p.push(m4Etxt(322, 334, 'd·sinθ', 11.5, m4Epal.amber, 'end', '700'))
  p.push(m4Eline(326, 338, 380, 359, m4Epal.amber, 1.2))
  p.push(m4Etxt(478, 334, 'd·sinθ', 11.5, m4Epal.amber, 'start', '700'))
  p.push(m4Eline(474, 338, 420, 359, m4Epal.amber, 1.2))
  // the angle θ marks
  p.push(m4Epoly(['380,300', '380.7,294.8', '382.7,290'], m4Epal.tealInk, 1.4, '3 3'))
  p.push(m4Etxt(368, 292, 'θ', 12, m4Epal.tealInk, 'end', '700'))
  p.push(m4Epoly(['417.3,290', '419.3,294.8', '420,300'], m4Epal.orange, 1.4, '3 3'))
  p.push(m4Etxt(430, 292, 'θ', 12, m4Epal.orange, 'start', '700'))
  // reflection points
  p.push(m4Edot(400, 300, m4Epal.red, 4.5))
  p.push(m4Edot(400, 370, m4Epal.red, 4.5))
  // the punchline
  p.push(m4Etxt(470, 486, 'path difference = 2d·sinθ — maxima when 2d·sinθ = nλ', 12.5, m4Epal.greenInk, 'middle', '700'))
  return m4EsvgWrap(900, 500, 'The Bragg geometry: two parallel rays strike atomic planes of spacing d at glancing angle theta; the deeper ray travels an extra path of two times d sine theta, giving maxima when two d sine theta equals n lambda, with the NaCl and Cu K-alpha angles 15.85 and 33.12 degrees', p)
}

/* ------------------------------------------------------------------ */
/* m4E solution figures (compact diagrams inside worked solutions)     */
/* ------------------------------------------------------------------ */

/* solution figure — the 87 kV power ledger audit */
const m4ESolLedger = (): string => {
  const p: string[] = []
  p.push(m4Erect(40, 40, 380, 30, m4Epal.panel, m4Epal.amber, 2))
  p.push(m4Etxt(230, 60, 'beam power: 8700 W (i × V)', 12, m4Epal.greenInk, 'middle', '700'))
  p.push(m4Erect(40, 90, 377.4, 30, m4Epal.red, '', 0, 0))
  p.push(m4Etxt(230, 110, 'heat: 8643.99 W (99.36%)', 12, m4Epal.red, 'middle', '700'))
  p.push(m4Erect(40, 140, 40, 18, m4Epal.green, '', 0, 0))
  p.push(m4Etxt(88, 154, 'X-rays: 56 W (0.64% — f = 0.006438)', 11.5, m4Epal.greenInk, 'start', '700'))
  p.push(m4Etxt(230, 172, 'the ledger closes: 56 + 8643.99 ≈ 8700 W', 11.5, m4Epal.tealInk, 'middle'))
  return m4Esvg(460, 186, 'The power ledger for this solution: the 8700 watt beam splits into 56 watts of X-rays and 8643.99 watts of heat at the 0.006438 efficiency of a tungsten target at 87 kilovolts', p)
}

/* solution figure — the Bragg ladder for NaCl + Cu Kα */
const m4ESolBragg = (): string => {
  const p: string[] = []
  const X = (s: number) => 50 + (s * 360) / 0.65
  p.push(m4Earrow(50, 130, 440, 130, m4Epal.green, 2))
  p.push(m4Etxt(245, 152, 'sin θ = nλ / 2d (λ = 0.15406 nm, d = 0.282 nm)', 11, m4Epal.greenInk, 'middle', '700'))
  for (const [n, s, th, col] of [[1, 0.27316, 'θ₁ = 15.85°', m4Epal.amber], [2, 0.54632, 'θ₂ = 33.12°', m4Epal.orange]] as [number, number, string, string][]) {
    p.push(m4Eline(X(s), 130, X(s), 45, col, 2.4, '5 4'))
    p.push(m4Edot(X(s), 130, col, 5))
    p.push(m4Etxt(X(s), 36, `n = ${n}: ${th}`, 12, col, 'middle', '700'))
    p.push(m4Etxt(X(s), 122, s.toFixed(3), 10.5, m4Epal.teal, 'middle'))
  }
  return m4Esvg(460, 170, 'The Bragg ladder for this solution: first order at sine theta 0.273 giving 15.85 degrees, second order at sine theta 0.546 giving 33.12 degrees', p)
}

/* solution figure — the rotating-anode track speeds */
const m4ESolTrack = (): string => {
  const p: string[] = []
  p.push(m4Ecircle(120, 90, 62, m4Epal.greenInk, 2.5, m4Epal.panel2))
  p.push(m4Ecircle(120, 90, 47, m4Epal.green, 1.6, 'none', '5 4'))
  p.push(m4Edot(120, 90, m4Epal.ink, 3.5))
  p.push(m4Epoly(['120,14', '150,22', '172,40'], m4Epal.amber, 2, ''))
  p.push(m4Earrow(168, 37, 174, 42, m4Epal.amber, 2))
  p.push(m4Etxt(120, 168, '15 cm track on the disc rim', 11.5, m4Epal.tealInk, 'middle', '700'))
  p.push(m4Etxt(230, 60, '3000 rpm = 50 rev/s → 23.56 m/s', 12, m4Epal.amber, 'start', '700'))
  p.push(m4Etxt(230, 88, '9000 rpm = 150 rev/s → 70.69 m/s', 12, m4Epal.orange, 'start', '700'))
  p.push(m4Etxt(230, 116, 'three times the speed,', 11.5, m4Epal.greenInk, 'start'))
  p.push(m4Etxt(230, 134, 'three times the cooling', 11.5, m4Epal.greenInk, 'start'))
  return m4Esvg(460, 180, 'The rotating anode track for this solution: the focal spot track moves at 23.56 metres per second at 3000 rpm and 70.69 metres per second at 9000 rpm', p)
}

/* ------------------------------------------------------------------ */
/* the lesson export                                                   */
/* ------------------------------------------------------------------ */
export const lessonMod4E: Lesson = {
  id: 'mod-coolidge-tube',
  number: '4.5',
  title: "Production of X-Rays (Coolidge's Tube)",
  concepts: [
    'the hot-cathode Coolidge tube',
    'thermionic emission from a tungsten filament',
    'the two dials — current sets intensity, voltage sets hardness',
    'the power ledger and the heat problem',
    'the rotating anode and its track speeds',
    'filtration and the soft end of the spectrum',
    "Bragg's law 2d·sinθ = nλ",
  ],
  objectives: [
    "explain why the 1913 hot-cathode design replaced the gas tube and name the parts of a Coolidge tube and their jobs — filament, focusing cup, rotating anode, beryllium window",
    'operate the two dials: predict what the filament current and the anode voltage each do to the spectrum, and compute the hardness floor (87 kV → λₘᵢₙ = 14.25 pm)',
    'run the power ledger: from tube current and voltage to beam power, X-ray power (through the efficiency f = 10⁻⁹·Z·V) and heat power, at real tube scales',
    'explain the rotating anode as the answer to the heat wall and compute its focal-track speeds (3000 rpm → 23.56 m s⁻¹; 9000 rpm → 70.69 m s⁻¹)',
    'explain why an aluminium filter hardens the beam and cuts dose, and place a 15 keV soft photon at 82.66 pm on the spectrum',
    "set up Bragg's law 2d·sinθ = nλ and compute the diffraction angles of Cu Kα on a NaCl crystal (first order 15.85°, second order 33.12°)",
  ],
  prerequisites: ['mod-production-register', 'mod-the-continuous-limit'],
  sources: ['codata-2018', 'coolidge-1913', 'jee-main-2026-syllabus'],
  blocks: [
    { kind: 'para', text: "Lesson 4.1 read a full spectrum off a working target and lesson 4.2 proved that no tube can push a photon past the Duane-Hunt wall. But both lessons waved a magic phrase at the machine itself: 'the tube runs at 87 kV and 100 mA'. Who decides those two numbers, and how does one machine let an operator set them independently? The answer is a piece of apparatus so successful that its 1913 design still sits at the heart of every radiography room, every CT scanner and every airport scanner on Earth: the hot-cathode X-ray tube of William D. Coolidge. This lesson opens the machine up. Inside you will find exactly two operating dials — a filament current that sets how many electrons boil off per second, and an anode voltage that sets how hard each electron strikes — and one brutal bookkeeping fact: almost all the electrical power you pay for comes out as heat, not X-rays. Everything in the tube's geometry, from the focusing cup to the spinning anode disc to the oil bath, exists to manage those two dials and that heat." },

    { kind: 'heading', text: 'The 1913 Revolution' },
    { kind: 'para', text: "Before 1913, X-ray tubes were gas tubes: partially evacuated glass bulbs in which a trickle of residual gas ions bombarded a cold cathode, knocking electrons loose by collision. The gas was not a nuisance — it was the engine. And that made the gas tube an instrument you fought with. The electron supply depended on gas pressure that drifted as the tube warmed and outgassed; the tube 'hardened' as it ran, its pressure falling until it refused to pass current at all; and intensity and hardness were tangled together, because the same gas collisions that supplied electrons also set the operating voltage. An operator regulated the beam by heating the glass to drive gas out and by fiddling with external coils — part science, part seance. Every quantity a physicist wanted to vary was chained to every other quantity." },
    { kind: 'callout', tone: 'historical', title: 'Coolidge, 1913', text: "William D. Coolidge's hot-cathode tube, announced in the Physical Review in 1913, cut the electron supply loose from the gas. A tungsten filament, heated white-hot by its own electric circuit, released electrons by thermionic emission; the evacuated envelope held no gas to drift or harden. Intensity and hardness became two independent dials, and 'reliable, reproducible X-rays' became a purchasable product. The design has been refined for over a century but never replaced — the tube in a modern CT scanner is still, structurally, Coolidge's tube." },
    { kind: 'para', text: "The physical key is thermionic emission. A metal's conduction electrons are held in by a work function (ch.2's photoelectric barrier); heating the metal to a high temperature gives a fraction of the electrons enough thermal energy to escape. Emission from a hot tungsten filament is ferociously temperature-sensitive — a modest temperature rise multiplies the emitted current many times over — and tungsten is the filament metal of choice for the same reason it is the target metal of choice: an extremely high melting point (3695 K) lets the filament run white-hot without evaporating away. The filament sits at a large negative potential relative to the anode; boiled-off electrons are repelled back if they drift sideways but swept away in bulk toward the target, so the emission rate, fixed by the filament temperature, becomes the tube current i." },
    { kind: 'terms', items: [
      { term: 'thermionic emission', def: 'the boiling of electrons off a hot metal surface; the emission rate rises steeply with filament temperature and fixes the electron supply of a Coolidge tube' },
      { term: 'hot cathode', def: "the heated filament assembly that supplies the electrons — Coolidge's replacement for the gas-tube cold cathode" },
      { term: 'gas tube', def: 'the pre-1913 design in which residual-gas ions bombarded a cold cathode; intensity, hardness and gas pressure were all chained together' },
      { term: 'tube current i', def: 'the rate at which electrons cross the tube and strike the target, set almost entirely by the filament temperature' },
    ] },

    { kind: 'heading', text: 'The Two Dials' },
    { kind: 'para', text: "A Coolidge tube hands the operator two knobs, and the whole pedagogy of the machine is that the knobs do different jobs. Dial one is the filament current. Raise it, the filament runs hotter, thermionic emission multiplies, more electrons cross per second — the tube current i rises. Intensity is a census: lesson 4.1's ledger, I ∝ Z·i·V², says the output scales linearly with i at fixed voltage. More electrons per second means more stopping events per second, more photons per second, a taller spectrum — brighter in every wavelength at once. Dial two is the anode voltage V. Raise it and every arriving electron carries a bigger budget eV; the whole spectrum hardens toward shorter wavelengths, with the Duane-Hunt floor λₘᵢₙ = hc/eV of lesson 4.2 sweeping down. At the radiography workhorse voltage of 87 kV the floor sits at λₘᵢₙ = 14.25 pm; at 100 kV it drops to 12.40 pm. The voltage also lifts the intensity (the V² in the ledger), but its distinctive job is hardness: no change of filament current can move the wall, and no change of voltage can leave it fixed." },
    { kind: 'para', text: "The two-dials figure below shows the two operations on one pair of spectrum sketches. On the left, two filament settings at the same 87 kV: the curves differ only in height, both slamming into the same wall at λₘᵢₙ = 14.25 pm — the brightness dial. On the right, two voltage settings at the same filament current: the 60 kV beam hits its wall at λₘᵢₙ = 20.66 pm and the 87 kV beam at 14.25 pm, and the harder beam is also taller — the hardness dial, moving the wall right and lifting the curve together." },
    { kind: 'figure', caption: "The two dials of a Coolidge tube. Filament current (left panel) scales the whole spectrum vertically under an unchanged Duane-Hunt wall (λₘᵢₙ = 14.25 pm at 87 kV for both curves). Anode voltage (right panel) moves the wall — 20.66 pm at 60 kV to 14.25 pm at 87 kV — and raises the intensity as well, since I ∝ Z·i·V².", svg: m4EFigDials() },
    { kind: 'para', text: "Independence is the point, so read the figure's silences too. Nothing on the left panel's x-axis changes: photon energies are set by the voltage alone, so turning up the filament buys photons you already had, in more quantity. And nothing on the right panel's height at the soft end changes much: the voltage sets the ceiling, not the census. This is why a radiographer speaks of kilovoltage and milliamperage as separate recipe ingredients — kVp for penetration, mA for dose rate — and why the exam question 'what happens to λₘᵢₙ if the filament current doubles?' has the flattest possible answer: nothing. The wall belongs to V alone." },
    { kind: 'callout', tone: 'warn', title: 'The dials are independent — say so twice', text: "The classic exam trap bundles the dials: 'the tube is run harder' (which dial?). Answers that move λₘᵢₙ when only the filament current changed, or that change photon energies when only the current changed, lose the mark. Fix the vocabulary: filament current → tube current i → intensity (photons per second). Anode voltage → electron energy eV → hardness (which wavelengths exist at all). One dial counts photons; the other prices them." },

    { kind: 'heading', text: 'The Tube at Depth' },
    { kind: 'para', text: "Now walk around the machine. The tube cross-section figure below labels the working parts, and each one exists for a reason the power ledger of the next section will make quantitative. At the left end, the filament circuit: an isolated low-voltage supply drives a few amperes through the tungsten filament coil, heating it to roughly 2700 K, while a separate high-voltage supply holds the cathode assembly tens of kilovolts below the anode. The filament sits inside a focusing cup — a shallow metal trough behind the filament at cathode potential — whose curved electric field squeezes the boiling cloud of electrons into a narrow beam converging on one small patch of the target. At the right end, the anode: a tungsten disc (or, in fixed designs, a plate) whose beveled face presents the target at a glancing angle, so that the electron beam stops on a small focal spot while the produced X-rays fan out along a much wider line focus — the geometric trick that keeps the spot small (sharp images) without melting it." },
    { kind: 'figure', caption: "The Coolidge tube cross-section: tungsten filament in its focusing cup (hot cathode), the converging electron beam at tube current i, the rotating tungsten anode with its focal spot, the beryllium window through which the useful X-ray beam leaves, and the two supplies — low-voltage filament heating and high-voltage acceleration.", svg: m4EFigTube() },
    { kind: 'para', text: "Two more parts complete the anatomy. The window: the useful beam must leave through the glass wall, and ordinary glass devours soft X-rays wholesale, so the beam exits through a thin beryllium window — beryllium being the one practical metal whose low atomic number lets even soft photons through. And the cooling: the envelope of a high-power tube sits in an oil bath, pumped through external heat exchangers, because — as the next section computes — the tube is a heater that happens to emit X-rays. Between cathode and anode the envelope is pumped to a hard vacuum (the whole point of the Coolidge redesign): any gas would scatter the beam, poison the emission and shorten the machine's life." },
    { kind: 'para', text: "The rotating anode deserves its own paragraph, because it is the heat problem wearing a mechanical solution. The focal spot absorbs nearly all the beam power, concentrated into a patch a few millimetres across. Melt the patch and the tube dies. The 1913-era fix, standard on every modern tube: spin the anode. The focal spot then sweeps along a circular track on the disc rim, so each patch of tungsten gets the beam for one instant per revolution and cools during the rest of the lap. The track speeds are worth computing once, in full, because they are startling: with a 15 cm diameter track, 3000 revolutions per minute means 50 revolutions per second, and the focal spot moves at v = π × 0.15 × 50 = 23.56 m s⁻¹ — highway speed, at the end of a shaft the size of a fist. Medical CT tubes push 9000 rpm, and the same one-line product gives 70.69 m s⁻¹ — a quarter of the speed of sound, inside a vacuum envelope, sustained for hours. The numbers explain themselves: no static piece of metal could drink 8700 watts in one spot, but a moving track spreads the drink around the whole circumference." },
    { kind: 'terms', items: [
      { term: 'focusing cup', def: 'the trough behind the filament, at cathode potential, whose field shapes the emitted electrons into a converging beam aimed at the focal spot' },
      { term: 'focal spot', def: 'the small target patch where the electron beam stops and the X-rays originate; small for image sharpness, cooled by the rotating track' },
      { term: 'line focus', def: 'the glancing-angle target face that makes the emitting region appear much wider than the electron footprint, spreading the heat without blurring the beam' },
      { term: 'beryllium window', def: 'the thin low-Z exit window that transmits soft X-rays ordinary glass would absorb' },
      { term: 'rotating anode', def: 'the spinning tungsten disc that spreads the beam power around a circular focal track — 23.56 m s⁻¹ at 3000 rpm, 70.69 m s⁻¹ at 9000 rpm on a 15 cm track' },
      { term: 'oil bath', def: "the insulating cooling oil around the envelope that carries the tube's enormous heat load to an external exchanger" },
    ] },

    { kind: 'heading', text: 'The Power Ledger at Real Scales' },
    { kind: 'para', text: "Run the machine's books. Every electron crossing the tube carries energy eV (87 keV at 87 kV — one electron-volt per volt, the identity E(keV) = V(kV) of lesson 4.2) and delivers it to the target, so the electrical power consumed — the beam power — is simply the current times the voltage, P = i·V. The bookkeeping is exact: at 87 kV each electron carries 1.393894×10⁻¹⁴ J, and at 100 mA the tube drives 6.2415×10¹⁷ electrons per second onto the target; multiply and the beam power is 8700 W — a large room heater, running inside a pear-shaped glass bulb. The question that runs the whole industry is: what fraction of those 8700 watts comes out as useful X-rays? Lesson 4.1's efficiency law answers: the bremsstrahlung efficiency of a target of atomic number Z at voltage V is f = 10⁻⁹·Z·V (V in volts). For the tungsten workhorse (Z = 74) at 87 kV, f = 10⁻⁹ × 74 × 87000 = 0.006438 — under one percent. The X-ray power is 8700 × 0.006438 = 56.011 W, and the remaining 8643.99 W is heat." },
    { kind: 'derivation', title: 'The tube power ledger from the census', statement: "Show that a Coolidge tube drawing tube current i at anode voltage V consumes beam power P = i·V, radiates the fraction f = 10⁻⁹·Z·V of it as X-rays, and dumps the rest as heat. Then evaluate the ledger at 87 kV and 100 mA on a tungsten target.", steps: [
      { label: 'Count the electrons', formula: '\\dot{N} = \\frac{i}{e}', explanation: 'A tube current i is charge per second; each electron carries the charge e = 1.602176634×10⁻¹⁹ C, so 100 mA drives i/e = 0.1/1.602176634×10⁻¹⁹ = 6.2415×10¹⁷ electrons per second into the target.' },
      { label: 'Weigh one electron', formula: 'E = eV', explanation: 'Each electron arrives with kinetic energy eV — at 87 kV exactly 87 keV, or 1.393894×10⁻¹⁴ J (the identity E(keV) = V(kV) in joules).' },
      { label: 'Multiply to the beam power', formula: 'P_{\\text{beam}} = \\dot{N} \\cdot eV = iV', explanation: 'The e cancels: 6.2415×10¹⁷ s⁻¹ × 1.393894×10⁻¹⁴ J = 8700 W. The tube is an i·V machine — the electrical ledger and the particle census agree without a remainder.' },
      { label: 'Apply the efficiency law', formula: 'P_{\\text{X}} = f \\cdot iV, \\qquad f = 10^{-9} \\cdot Z \\cdot V', explanation: "Lesson 4.1's bremsstrahlung ledger: the X-ray fraction grows with target Z and tube voltage. At Z = 74 (tungsten) and V = 87 kV: f = 10⁻⁹ × 74 × 87000 = 0.006438, so P_X = 8700 × 0.006438 = 56.011 W." },
      { label: 'Close the ledger with heat', formula: 'P_{\\text{heat}} = iV(1 - f)', explanation: 'Energy conservation closes the books: P_heat = 8700 − 56.011 = 8643.99 W. The anode must drink 8643.99 watts continuously; every cooling feature of section 3 exists for this single number.' },
    ], result: "P_beam = iV = 8700 W at 87 kV × 100 mA; X-rays 56.011 W (f = 0.006438); heat 8643.99 W. The tube converts 0.64% of its input into photons — and 99.36% into a thermal-management problem." },
    { kind: 'equation', latex: 'P_{\\text{beam}} = iV, \\qquad P_{\\text{X}} = 10^{-9}\\,Z\\,V\\; iV, \\qquad P_{\\text{heat}} = iV\\left(1 - 10^{-9}\\,Z\\,V\\right), \\tag{3}', note: 'the three-line ledger of every X-ray tube: beam power in, X-ray power out (through the efficiency f = 10⁻⁹·Z·V), heat power to be cooled. All numbers in the table below are this row evaluated at different settings.' },
    { kind: 'para', text: "The ledger table below runs the same three-line bookkeeping across the settings this chapter uses. The 87 kV row is the radiography workhorse computed above. The 60 kV × 5 mA row is a small dental-scale setting: beam 300 W, efficiency f = 10⁻⁹ × 74 × 60000 = 0.00444, X-ray power 1.332 W, heat 298.668 W — note that the fraction fell with the voltage, because the efficiency law carries the V. And the third row is the industrial-scale limit: a CT tube in the 100 kW class pushes a ten-thousand-watt-scale beam, of which even the 0.74% tungsten fraction at 100 kV (f = 0.0074) is 740 W of X-rays — and the heat power, 99260 W, is why a CT gantry houses a liquid-cooled machine around its tube." },
    { kind: 'table', caption: 'The power ledger at real scales, from P_beam = iV and the tungsten efficiency f = 10⁻⁹·Z·V (Z = 74); the X-ray and heat columns sum to the beam column', head: ['tube setting', 'beam power (W)', 'efficiency f', 'X-ray power (W)', 'heat power (W)'], rows: [
      ['87 kV × 100 mA (radiography workhorse)', '8700', '0.006438', '56.011', '8643.99'],
      ['60 kV × 5 mA (dental / small format)', '300', '0.00444', '1.332', '298.668'],
      ['100 kV × 1000 mA (CT class, 100 kW)', '100000', '0.0074', '740', '99260'],
    ] },
    { kind: 'para', text: "Two habits keep the ledger honest. First, the efficiency numbers carry their approximations: f = 10⁻⁹·Z·V is an engineering fit to bremsstrahlung output, good to tens of percent, so quote '56 W of X-rays' as a scale, not a metrological constant — the 8700 W beam, by contrast, is exact bookkeeping. Second, the heat column is the design driver, not a footnote: 99.36% of the input at the workhorse setting. A tube is rated by the heat its anode can store and drain (in heat units, over seconds and minutes), and most clinical tube failures are thermal failures. When an exam asks why anode rotation, oil baths, beveled targets and duty-cycle limits exist, the answer is one number per setting: read the heat column." },
    { kind: 'example', title: 'Illustration — the ledger at a dental setting: 60 kV × 5 mA', steps: [
      'Take the beam power: P = iV = 0.005 A × 60000 V = 300 W.',
      'Now, the efficiency: f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 60000 = 0.00444 — lower than the 87 kV value because the law carries the voltage.',
      'Now, the split: X-ray power = 300 × 0.00444 = 1.332 W; heat power = 300 − 1.332 = 298.668 W.',
      'Check the fractions: 1.332/300 = 0.00444 = f — the split is the efficiency, self-consistently.',
      'Hence 300 W in, 1.33 W of X-rays out, 298.67 W of heat to drain — 0.44% photon conversion at this softer setting.',
    ], answer: 'beam 300 W → X-rays 1.33 W + heat 298.67 W (f = 0.00444)' },

    { kind: 'heading', text: 'Filtration and Dose' },
    { kind: 'para', text: "The spectrum that leaves the target is not the spectrum that reaches the patient or the detector, and the difference is a design feature. Lesson 4.2 showed that emission itself sets no long-wavelength limit: the continuum offers every fraction of eV, however small. But soft photons are fragile travellers — they are absorbed strongly in the anode surface, in the window, in millimetres of air — and, when they do get through, they deposit their energy in the most superficial layers of anything they meet while contributing almost nothing to image formation. So every tube deliberately eats its own soft end: aluminium filtration plates are placed in the beam precisely to absorb the long-wavelength tail. The filtration figure below shows the operation on an 87 kV spectrum: the unfiltered continuum (amber) and the filtered spectrum (green), with the eaten region shaded. The soft end is amputated; the hard end passes essentially untouched; and the Duane-Hunt wall at λₘᵢₙ = 14.25 pm does not move — filtration changes what survives the journey, never what was made." },
    { kind: 'figure', caption: "Filtration of the 87 kV beam: the aluminium filter eats the soft end of the continuum — a 15 keV photon rides at 82.66 pm and is absorbed first — while the hard end passes untouched and the Duane-Hunt wall stays at λₘᵢₙ = 14.25 pm. The shaded region is the dose without the image.", svg: m4EFigFilter() },
    { kind: 'para', text: "Put a wavelength on the filter's first victim. A 15 keV photon — comfortably inside the continuum of an 87 kV tube — rides at λ = 1239.842/15 = 82.66 pm by the one-division engine of lesson 4.2. Photons of this class are absorbed heavily by the aluminium plate and the patient's skin alike, contributing dose (energy deposited) with little image signal, because the image information in radiography comes from the beam's differential transmission through tissue, which is a hard-photon business. Filtration is therefore a dose technology as much as a spectral one: it hardens the beam (raising the mean photon energy of what survives), cuts the superficial dose rate dramatically, and costs only a modest total intensity. Every regulatory beam-quality specification — minimum filtration, minimum half-value layer — is this figure written as a standard." },
    { kind: 'callout', tone: 'warn', title: 'Filtration moves nothing at the wall', text: "A recurring misconception: 'the filter shifts λₘᵢₙ to longer wavelengths.' It does not. λₘᵢₙ = hc/eV is an emission-side bookkeeping wall set by the tube voltage alone; a filter is an absorption-side spectator that can only remove photons. What filtration shifts is the spectrum's shape and its mean energy — and, crucially, it cannot manufacture any photon the tube never made." },

    { kind: 'heading', text: "The Crystallography Preview — Bragg's Law" },
    { kind: 'para', text: "Everything above made the beam; the last section of this lesson asks how the beam is measured. X-ray wavelengths — tens of picometres — are far too short for any ruled grating, but they are almost exactly the spacing of atomic planes in a crystal, and a crystal arranged so the beam strikes its planes at a glancing angle θ becomes the grating. The Bragg figure below draws the geometry: two parallel rays strike atomic planes of spacing d; the deeper ray penetrates one plane spacing and reflects off the second plane, travelling an extra path of d·sinθ on the way in and d·sinθ on the way out — a total of 2d·sinθ. The two reflected rays interfere constructively — a Bragg maximum, a bright diffracted beam — exactly when that extra path is a whole number of wavelengths: 2d·sinθ = nλ, with n the order of the reflection." },
    { kind: 'derivation', title: "Bragg's law from the path difference", statement: "Two parallel monochromatic rays of wavelength λ strike a family of atomic planes of spacing d at glancing angle θ. Find the condition for a diffracted maximum.", steps: [
      { label: "Split the deeper ray's journey", explanation: 'Ray 1 reflects at the top plane; ray 2 travels one plane deeper before reflecting. Construct the wavefront perpendicular to the rays through the upper reflection point: on the way in, ray 2 travels an extra distance d·sinθ before reaching the deeper plane.' },
      { label: 'Repeat on the way out', explanation: 'After reflection the geometry repeats: on the way out, ray 2 again travels an extra d·sinθ to rejoin the wavefront perpendicular to the reflected rays.' },
      { label: 'Total the extra path', formula: '\\Delta = d\\sin\\theta + d\\sin\\theta = 2d\\sin\\theta', explanation: 'The deeper ray runs 2d·sinθ further in total. This is pure geometry: d is fixed by the crystal, θ by the experimental setting.' },
      { label: 'Apply interference', formula: '2d\\sin\\theta = n\\lambda, \\quad n = 1, 2, 3, \\dots', explanation: 'Constructive interference requires the extra path to be a whole number of wavelengths; otherwise the two reflected waves partially cancel. n is the order of the maximum.' },
    ], result: "2d·sinθ = nλ — Bragg's law (1913, the same year as Coolidge's tube): the crystal spectrometer that measures every wavelength quoted in this chapter. For NaCl, d = 0.282 nm; for Cu Kα, λ = 0.15406 nm, giving the first-order reflection at θ₁ = 15.85° and the second order at θ₂ = 33.12°." },
    { kind: 'figure', caption: "The Bragg geometry: two parallel rays on atomic planes of spacing d at glancing angle θ; the deeper ray's extra path is d·sinθ in and d·sinθ out, so maxima sit at 2d·sinθ = nλ. For NaCl (d = 0.282 nm) and Cu Kα (λ = 0.15406 nm): θ₁ = 15.85°, θ₂ = 33.12°.", svg: m4EFigBragg() },
    { kind: 'para', text: "Run one real read so the law feels like a tool and not a relic. Sodium chloride's atomic planes sit at d = 0.282 nm; the copper Kα line — the standard workhorse wavelength of diffraction laboratories — carries λ = 0.15406 nm (lesson 4.3's fingerprint table). First order: sinθ₁ = λ/2d = 0.15406/0.564 = 0.2732, and the inverse sine gives θ₁ = 15.85°. Second order: sinθ₂ = 2λ/2d = 0.5463, giving θ₂ = 33.12°. Notice what the two angles buy: the crystal has turned an unmeasurable picometre difference between lines into an angle a goniometer reads to arc-minutes — and because sinθ can never exceed 1, the law also caps the orders a given crystal can deliver (2λ/2d = 0.5463 means no third-order Cu Kα maximum can exist past sinθ = 0.819, and orders die out entirely once nλ > 2d). The angle is the currency; the register of orders is the calibration." },
    { kind: 'example', title: 'Illustration — the second order on the same crystal', steps: [
      'Take the first-order result as the anchor: sinθ₁ = λ/2d = 0.15406/(2 × 0.282) = 0.2732 → θ₁ = 15.85°.',
      'Now, the second order: the path difference doubles with n, so sinθ₂ = nλ/2d = 2 × 0.2732 = 0.5463.',
      'Now, invert: θ₂ = arcsin(0.5463) = 33.12°.',
      'Check the ratio honestly: sinθ₂/sinθ₁ = 2 exactly, but θ₂/θ₁ = 33.12/15.85 = 2.09 — angles do NOT double when orders do; the sine is the linear variable.',
      'Hence θ₂ = 33.12° — and an angle read between the two maxima pins the crystal\'s d against a known λ, or the λ against a known d.',
    ], answer: 'θ₁ = 15.85° (n = 1), θ₂ = 33.12° (n = 2); the sines double, the angles do not' },

    { kind: 'heading', text: 'The Modern Register' },
    { kind: 'para', text: "Close the machine and look around: Coolidge's design now runs an empire. The table of settings above is, read sideways, the catalogue of applications — each application picks a point on the two-dial panel and a filtration recipe. The physics you assembled in this lesson (two dials, power ledger, heat management, filtered beam, Bragg-read wavelengths) is the working vocabulary of every one of them." },
    { kind: 'list', marker: 'disc', items: [
      'radiography — the 87 kV workhorse zone: hard filtered beam, tungsten target, dose-managed filtration; the ledger row you can now compute end to end',
      'computed tomography (CT) — the 100 kW class: rotating-anode tubes at 9000 rpm (focal-track speed 70.69 m s⁻¹) drinking tens of kilowatts of heat continuously',
      'security scanning — baggage X-ray at intermediate voltages, the same two dials tuned for material penetration rather than tissue dose',
      'X-ray fluorescence (XRF) — the beam used to knock out inner-shell electrons of unknown materials so their characteristic lines identify them (lessons 4.3 and 4.6\'s fingerprints)',
      'X-ray lithography and crystallography — the beam as a measuring light: Bragg geometries on known crystals turn picometre wavelengths into arc-minute angles',
    ] },
    { kind: 'callout', tone: 'insight', title: 'One machine, every lesson of this chapter', text: "The tube is the chapter's engine room: 4.1's two mechanisms are made by its two collision channels; 4.2's wall is its voltage dial; 4.3's spikes are its target's shell vocabulary; 4.5's ledger is its heat bill; and the crystal spectrometer that measured it all is this section's Bragg geometry. The machine and the physics were built together — Coolidge's tube and Bragg's law share a birth year, 1913, and each made the other measurable." },
    { kind: 'example', title: 'Illustration — how many photons is 2.25 watts?', steps: [
      'Take the X-ray power in the small-format beam: 2.25 W of 50 keV mean-energy photons (a filtered 87 kV-style beam hardened to a 50 keV mean).',
      'Now, one photon\'s energy in joules: 50 keV = 5.0000×10⁴ × 1.602176634×10⁻¹⁹ = 8.0109×10⁻¹⁵ J.',
      'Now, divide: the photon rate is 2.25/8.0109×10⁻¹⁵ = 2.8087×10¹⁴ photons per second.',
      'Check the scale: even a 1.33 W dental beam (the ledger above) delivers order 10¹⁴ photons per second — the census of lesson 4.2, at industrial rates.',
      'Hence 2.25 W at a 50 keV mean is 2.8087×10¹⁴ photons s⁻¹ — watts are photon-carrying trucks, never single particles.',
    ], answer: '2.8087×10¹⁴ photons per second (2.25 W at a 50 keV mean photon energy)' },
    { kind: 'formula', name: 'The two dials', latex: 'I \\propto Z\\,i\\,V^{2}, \\qquad \\lambda_{\\min} = \\frac{hc}{eV}', note: 'filament current i sets intensity (the census); anode voltage V sets hardness (the wall) — 87 kV → 14.25 pm, 100 kV → 12.40 pm' },
    { kind: 'formula', name: 'The power ledger', latex: 'P_{\\text{beam}} = iV, \\quad P_{\\text{X}} = 10^{-9} Z V\\, iV, \\quad P_{\\text{heat}} = P_{\\text{beam}} - P_{\\text{X}}', note: '87 kV × 100 mA: 8700 W → 56 W X-ray (f = 0.006438) + 8643.99 W heat; 60 kV × 5 mA: 300 W → 1.33 + 298.67 W' },
    { kind: 'formula', name: "Bragg's law", latex: '2d\\sin\\theta = n\\lambda', note: 'NaCl d = 0.282 nm with Cu Kα λ = 0.15406 nm: θ₁ = 15.85° (n = 1), θ₂ = 33.12° (n = 2) — the crystal spectrometer that reads every λ in this chapter' },
    { kind: 'para', text: "From the above discussion, it follows that the Coolidge tube is the chapter's physics cast in copper, glass and tungsten: two independent dials written as I ∝ Z·i·V² and λₘᵢₙ = hc/eV; a power ledger whose heat column drives every mechanical feature from the rotating anode (23.56 m s⁻¹ at 3000 rpm, 70.69 m s⁻¹ at 9000 rpm) to the oil bath; a filter that sculpts the beam for dose; and a crystal that reads the result. The exercises now run the machine: dial reasoning first, then ledgers, track speeds and Bragg angles, finishing with the design arguments that make the rotating anode and the aluminium filter non-negotiable." },

    { kind: 'quiz', title: 'Self-check — the machine and its dials', items: [
      {
        q: 'In a Coolidge tube the filament current is doubled while the anode voltage is left unchanged. What happens to the emitted spectrum?',
        options: [
          'It grows taller everywhere but keeps exactly the same Duane-Hunt wall — intensity scales with the electron supply, and λₘᵢₙ stays fixed at its voltage-set value',
          'The wall moves to shorter wavelengths in proportion to the current increase, since more electrons hit harder',
          'Nothing changes at all — the filament current has no effect until the voltage is raised with it',
          'The spectrum shifts wholesale to longer wavelengths because the hotter filament warms the target',
          'Both the intensity and the hardness double, since the two dials are mechanically coupled',
        ],
        answer: 0,
        explain: 'The filament current sets the electron supply: doubling it doubles the tube current i, and the intensity ledger I ∝ Z·i·V² doubles the output at every wavelength — a taller curve under an unchanged wall. The wall λₘᵢₙ = hc/eV belongs to the voltage alone (option 1 moves it without cause); option 2 denies the census dial entirely; option 3 inverts the hardness story (target temperature never sets photon energy here); option 4 invents a coupling Coolidge\'s 1913 design exists to destroy — independence is the whole point.',
      },
      {
        q: 'A tube runs 87 kV × 100 mA on a tungsten target (efficiency f = 0.006438). The heat power the anode must continuously survive is',
        options: [
          '87 W — the kilovoltage read directly as a power',
          '56 W — almost all of the beam emerges as X-rays',
          '8700 W — a tube converts its entire input to heat',
          '8700 − 8700 × 0.006438 = 8643.99 W — the beam power minus the 56.011 W that escapes as X-rays',
          '0.64 W — the beam power multiplied by the efficiency',
        ],
        answer: 3,
        explain: 'The ledger closes in three lines: beam power P = iV = 8700 W; X-ray power = f × 8700 = 56.011 W; heat = the remainder, 8643.99 W — which is why the anode spins and the oil bath exists. Option 0 confuses voltage with power; option 1 quotes the X-ray column as if it were the heat column; option 2 denies the 0.64% that does escape; option 4 computes the X-ray power and mislabels it as heat. The heat column is 99.36% of the beam — the design driver.',
      },
      {
        q: 'An aluminium filter plate is placed in an 87 kV beam. Which statement is exactly right?',
        options: [
          'The soft end is absorbed preferentially — a 15 keV photon riding at 82.66 pm goes first — the hard end passes essentially untouched, and λₘᵢₙ = 14.25 pm does not move',
          'The filter shifts λₘᵢₙ to longer wavelengths by absorbing the hardest photons at the wall',
          'The filter raises the tube\'s efficiency f, so more X-ray power emerges from the same beam',
          'The filter hardens the beam by accelerating the surviving photons as they pass through it',
          'The filter erases the Duane-Hunt wall entirely, because absorption has no sharp edge',
        ],
        answer: 0,
        explain: 'Filtration is absorption-side sculpting: soft photons are eaten first (15 keV ↔ 82.66 pm is the marked victim), the hard end sails through, and the emitted wall λₘᵢₙ = hc/eV is untouchable — a filter can only remove photons, never move the emission ceiling (option 1 reverses which end is eaten); option 2 confuses output with survival; option 3 invents photon acceleration in matter; option 4 mistakes a smooth absorption curve for the absence of the emission-side wall. What does change: the beam\'s shape, its mean energy, and the superficial dose.',
      },
      {
        q: 'A rotating anode spins at 9000 rpm with a 15 cm focal-track diameter. The focal-track speed, and the reason the anode spins at all, are',
        options: [
          '7.07 m s⁻¹ — and the spin raises the photon energy of the beam',
          '70.69 m s⁻¹ — and the spin hardens the beam through the centrifugal loading of the target',
          '141.4 m s⁻¹, twice the 70.69 value, since the spot passes twice per revolution',
          '23.56 m s⁻¹ — the 3000 rpm value; rotation changes intensity, not speed',
          '70.69 m s⁻¹ (π × 0.15 m × 150 revolutions per second) — the spin spreads the 8643.99 W of heat around the track so no single tungsten patch must drink it all',
        ],
        answer: 4,
        explain: 'The arithmetic: 9000 rpm = 150 rev s⁻¹; track circumference = π × 0.15 m; speed = 23.56 × 3 = 70.69 m s⁻¹ — and the purpose is thermal, not spectral: the focal spot sweeps the track, sharing the 8643.99 W heat load around the rim. Option 0 drops a factor; option 1 gets the speed but invents a centrifugal hardening that no law provides; option 2 double-counts the pass; option 3 quotes the 3000 rpm row and misexplains rotation. Rotation manages heat; the dials manage the spectrum — never confuse the machine\'s plumbing with its physics.',
      },
      {
        q: 'Cu Kα light (λ = 0.15406 nm) reflects off NaCl planes (d = 0.282 nm). The second-order Bragg angle satisfies',
        options: [
          'sinθ = λ/d = 0.546, giving θ = 33.12° — the factor of 2d was a typographical error',
          'θ = 2 × 15.85° = 31.70°, since successive orders simply double the angle',
          'sinθ = nλ/2d = 2 × 0.2732 = 0.5463, giving θ₂ = 33.12° — the order doubles the SINE, not the angle',
          'sinθ = λ/2d again, since every order diffracts at the same angle with different intensity',
          'sinθ = 0.2732/2 = 0.1366, since higher orders demand smaller angles',
        ],
        answer: 2,
        explain: 'Bragg\'s law is 2d·sinθ = nλ: order n multiplies the wavelength, so sinθ₂ = 2λ/2d = 0.5463 and θ₂ = arcsin(0.5463) = 33.12°. Option 0 lands on the right number by the wrong denominator (and its "typographical error" claim would break first order too); option 1 doubles the angle instead of the sine (33.12 ≠ 31.70 — the sine is the linear variable, exactly the Illustration\'s check); option 3 collapses all orders onto one angle; option 4 divides when the law multiplies. Read orders off the sine axis, then invert — never off the angle axis.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises — the Coolidge tube', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two operating dials of a Coolidge tube, what each one controls on the spectrum, and why the 1913 hot-cathode design made the beam reproducible where the gas tube was not.',
          solution: [
            'Sol. Split the dials, their spectral jobs, and the reproducibility argument.',
            'Take dial one — the filament current: it sets the filament temperature, thermionic emission fixes the electron supply, and through I ∝ Z·i·V² it controls INTENSITY (photons per second) at unchanged photon energies.',
            'Now, dial two — the anode voltage: it sets each electron\'s budget eV, and through λₘᵢₙ = hc/eV it controls HARDNESS — which wavelengths exist at all (87 kV → λₘᵢₙ = 14.25 pm).',
            'Now, the reproducibility: the gas tube\'s electron supply came from residual gas whose pressure drifted and hardened as it ran, chaining intensity to hardness; Coolidge\'s filament supplies electrons by temperature alone, in a hard vacuum, so both dials are set electrically and hold steady.',
            'Hence two independent, electrically-set dials — current for the census, voltage for the wall — is the 1913 revolution.',
          ],
          answer: 'filament current → intensity (I ∝ Z·i·V²); anode voltage → hardness (λₘᵢₙ = hc/eV); thermionic emission in a vacuum made both reproducible',
        },
        {
          q: 'Name four working parts of a Coolidge tube and give each one\'s job in one sentence.',
          solution: [
            'Sol. Split the parts along the electron\'s journey, out to the beam.',
            'Take the filament (hot cathode): heated white-hot, it boils off the electrons by thermionic emission — the tube\'s electron supply.',
            'Now, the focusing cup: the trough behind the filament at cathode potential squeezes the emitted cloud into a converging beam aimed at one small target patch.',
            'Now, the rotating anode: the spinning tungsten disc absorbs the beam on a small focal spot and carries the heat (8643.99 W at the workhorse setting) away along the moving track.',
            'And the beryllium window: the low-Z exit through which the useful beam leaves the envelope without the soft end being eaten by ordinary glass.',
            'Hence supply, focus, stop-and-cool, exit — four parts, one beam.',
          ],
          answer: 'filament = electron supply; focusing cup = beam shaping; rotating anode = stop + heat spread; beryllium window = soft-transmitting exit',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'exam-style — Compute the Duane-Hunt wavelength of an 87 kV tube and state the energy of the hardest photon it can emit.',
          solution: [
            'Sol. Split the one-division read from the energy identity.',
            'Take the engine from lesson 4.2: λₘᵢₙ(pm) = 1239.842/V(kV) = 1239.842/87 = 14.25 pm.',
            'Now, the energy face: the cliff photon carries one electron\'s whole budget, E = eV = 87 keV — the identity E(keV) = V(kV).',
            'Check the pair: 1239.842/14.25 pm = 87.0 keV — the division closes on itself.',
            'Hence λₘᵢₙ = 14.25 pm and no photon of the 87 kV beam carries more than 87 keV.',
          ],
          answer: 'λₘᵢₙ = 14.25 pm; hardest photon 87 keV',
        },
        {
          q: 'exam-style — A quality-control sheet lists two tubes: one at 87 kV, one at 100 kV. Compute both hardness floors and state which beam is harder, and by what spectral evidence.',
          solution: [
            'Sol. Split the two divisions and compare the walls.',
            'Take the 87 kV floor: λₘᵢₙ = 1239.842/87 = 14.25 pm.',
            'Now, the 100 kV floor: λₘᵢₙ = 1239.842/100 = 12.40 pm.',
            'Check the comparison: 12.40 pm < 14.25 pm — the 100 kV wall sits further toward short wavelengths, so the 100 kV beam is harder; its photons may carry up to 100 keV against 87 keV.',
            'Hence 14.25 pm versus 12.40 pm: hardness is read off the wall position, and the extra 13 kV bought 1.85 pm of reach.',
          ],
          answer: '87 kV → 14.25 pm; 100 kV → 12.40 pm; the 100 kV beam is harder',
        },
        {
          q: 'An operator doubles the filament current of an 87 kV tube and holds the voltage fixed. State the new λₘᵢₙ, and what happens to the photon emission rate and the beam power.',
          solution: [
            'Sol. Split the wall question from the census questions.',
            'Take the wall: λₘᵢₙ = hc/eV depends on the voltage only, so it stays at 14.25 pm — doubled filament current cannot move it.',
            'Now, the census: the tube current i doubles, so the photon rate doubles at every wavelength (I ∝ Z·i·V² at fixed V).',
            'Now, the beam power: P = iV doubles with the current — 8700 W → 17400 W at the same 87 kV.',
            'Check the ledger logic: the heat column doubles too — which is why duty cycles, not just dials, limit real machines.',
            'Hence λₘᵢₙ = 14.25 pm unchanged; photon rate and beam power both double.',
          ],
          answer: 'λₘᵢₙ stays 14.25 pm; photon rate doubles; beam power doubles to 17400 W',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'exam-style — Run the full power ledger of the workhorse setting: 87 kV × 100 mA on a tungsten target (f = 0.006438). Compute the beam power, the X-ray power and the heat power.',
          solution: [
            'Sol. Split the ledger into its three lines.',
            'Take the beam power: P = iV = 0.100 A × 87000 V = 8700 W.',
            'Now, the X-ray line: P_X = f × P = 0.006438 × 8700 = 56.011 W.',
            'Now, the heat line: P_heat = 8700 − 56.011 = 8643.99 W.',
            'Check the fractions: 56.011/8700 = 0.006438 = f, and 8643.99/8700 = 0.9936 — the split is the efficiency read twice.',
            'Hence 8700 W in, 56 W of X-rays out, 8643.99 W of heat for the anode to drink.',
          ],
          answer: 'beam 8700 W → X-rays 56.011 W + heat 8643.99 W (f = 0.006438)',
          figures: [{ svg: m4ESolLedger(), caption: 'The ledger audit for THIS solution: the 8700 W beam bar and its 56 W sliver against the 8643.99 W heat column.' }],
        },
        {
          q: 'exam-style — A dental-scale tube runs 60 kV × 5 mA on tungsten. Compute the beam power, the efficiency, the X-ray power and the heat power.',
          solution: [
            'Sol. Split the ledger the same three-line way.',
            'Take the beam power: P = iV = 0.005 × 60000 = 300 W.',
            'Now, the efficiency: f = 10⁻⁹·Z·V = 10⁻⁹ × 74 × 60000 = 0.00444.',
            'Now, the split: X-ray power = 300 × 0.00444 = 1.332 W; heat = 300 − 1.332 = 298.668 W.',
            'Check against the workhorse: f fell from 0.006438 to 0.00444 because the efficiency law carries V — softer beam, smaller fraction.',
            'Hence 300 W → 1.33 W of X-rays + 298.67 W of heat — the 0.44% conversion of a softer setting.',
          ],
          answer: 'beam 300 W → X-rays 1.33 W + heat 298.67 W (f = 0.00444)',
        },
        {
          q: 'A filtered beam delivers 2.25 W of X-ray power with a mean photon energy of 50 keV. Compute the photon emission rate in photons per second.',
          solution: [
            'Sol. Split the per-photon energy from the rate division.',
            'Take one photon\'s energy in joules: 50 keV = 5.0000×10⁴ × 1.602176634×10⁻¹⁹ = 8.0109×10⁻¹⁵ J.',
            'Now, divide the power by the per-photon energy: rate = 2.25/8.0109×10⁻¹⁵ = 2.8087×10¹⁴ photons per second.',
            'Check the scale: 2.8087×10¹⁴ × 8.0109×10⁻¹⁵ J = 2.25 W — the census closes on the power.',
            'Hence 2.8087×10¹⁴ photons s⁻¹ — watts of X-rays are torrents of quanta, never single particles.',
          ],
          answer: '2.8087×10¹⁴ photons per second (2.25 W at a 50 keV mean)',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'exam-style — A rotating anode has a 15 cm focal-track diameter. Compute the focal-track speed at 3000 rpm and at 9000 rpm, and state the factor between them.',
          solution: [
            'Sol. Split the two speeds from their common geometry.',
            'Take the rev rates: 3000 rpm = 50 rev s⁻¹ and 9000 rpm = 150 rev s⁻¹.',
            'Now, the track circumference: π × 0.15 m = 0.4712 m.',
            'Now, the speeds: v = 0.4712 × 50 = 23.56 m s⁻¹ at 3000 rpm, and 0.4712 × 150 = 70.69 m s⁻¹ at 9000 rpm.',
            'Check the factor: 70.69/23.56 = 3.000 exactly — speed scales with rev rate at fixed track.',
            'Hence 23.56 m s⁻¹ and 70.69 m s⁻¹ — a factor of 3, highway speed to racecar speed on a fist-sized disc.',
          ],
          answer: '23.56 m s⁻¹ at 3000 rpm; 70.69 m s⁻¹ at 9000 rpm — factor exactly 3',
          figures: [{ svg: m4ESolTrack(), caption: 'The track-speed read for THIS solution: the 15 cm rim at 50 and 150 revolutions per second.' }],
        },
        {
          q: 'exam-style — Cu Kα light (λ = 0.15406 nm) strikes NaCl atomic planes (d = 0.282 nm). Compute the first-order Bragg angle.',
          solution: [
            'Sol. Split the sine read from the inversion.',
            'Take Bragg\'s condition at n = 1: 2d·sinθ = λ, so sinθ = λ/2d = 0.15406/(2 × 0.282) = 0.2732.',
            'Now, invert: θ₁ = arcsin(0.2732) = 15.85°.',
            'Check the denominator: 2d = 0.564 nm — forgetting the factor of 2 is the classic slip and would give 32.2°, a wrong first-order angle.',
            'Hence θ₁ = 15.85° — the crystal turns the 0.15406 nm wavelength into an angle a goniometer reads.',
          ],
          answer: 'θ₁ = 15.85° (sinθ = 0.2732 = λ/2d)',
        },
        {
          q: 'exam-style — On the same NaCl crystal and the same Cu Kα line, compute the second-order Bragg angle, and verify the sine ratio between the two orders.',
          solution: [
            'Sol. Split the order-two sine from the angle inversion.',
            'Take the second order: 2d·sinθ = 2λ, so sinθ₂ = 2 × 0.15406/0.564 = 0.5463.',
            'Now, invert: θ₂ = arcsin(0.5463) = 33.12°.',
            'Check the ratio honestly: sinθ₂/sinθ₁ = 0.5463/0.2732 = 2.000 exactly, while θ₂/θ₁ = 33.12/15.85 = 2.09 — orders double the sine, not the angle.',
            'Hence θ₂ = 33.12°, with the sine doubling certified and the angle doubling explicitly refuted.',
          ],
          answer: 'θ₂ = 33.12° (sinθ₂ = 0.5463 = 2 × sinθ₁; the angles do NOT double)',
          figures: [{ svg: m4ESolBragg(), caption: 'The Bragg ladder for THIS solution: both orders read off the sine axis at 0.273 and 0.546.' }],
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'exam-style — A crystallographer switches the source from Cu Kα (0.15406 nm) to Mo Kα (0.07107 nm) on the same NaCl crystal (d = 0.282 nm). Compute the first-order Bragg angle and state why it fell.',
          solution: [
            'Sol. Split the new sine read from the comparison.',
            'Take the new sine: sinθ = λ/2d = 0.07107/0.564 = 0.126.',
            'Now, invert: θ = arcsin(0.126) = 7.24°.',
            'Now, the comparison: the wavelength more than halved (0.07107 vs 0.15406 nm), so the angle fell from 15.85° to 7.24° — shorter λ hugs the planes at smaller glancing angles.',
            'Check the law\'s shape: sinθ ∝ λ at fixed d and n — the halving law of lesson 4.2 reappearing as geometry.',
            'Hence θ = 7.24° for Mo Kα — the same crystal, a harder line, half the angle.',
          ],
          answer: 'θ = 7.24° (sinθ = 0.126 = 0.07107/0.564); the angle fell because λ halved',
        },
        {
          q: 'A 15 keV photon travels in an 87 kV beam toward the aluminium filter plate. Compute its wavelength, and state what the filter does to it and to the Duane-Hunt wall.',
          solution: [
            'Sol. Split the wavelength read from the filtration verdict.',
            'Take the one-division engine: λ = 1239.842/15 = 82.66 pm.',
            'Now, the verdict on the photon: soft photons are absorbed first — the filter plate removes most 82.66 pm photons before they reach anything downstream.',
            'Now, the wall: λₘᵢₙ = hc/eV = 1239.842/87 = 14.25 pm is an emission-side fact, and absorption cannot touch it — the wall stays at 14.25 pm.',
            'Check the roles: the tube makes photons (voltage sets the ceiling); the filter only deletes survivors — emission and absorption never swap jobs.',
            'Hence 82.66 pm, filtered out first, while the 14.25 pm wall stands untouched.',
          ],
          answer: 'λ = 82.66 pm — absorbed first by the filter; λₘᵢₙ = 14.25 pm unmoved',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Research argument: a static anode at the workhorse setting must survive 8643.99 W concentrated on a millimetre-scale spot. Explain why the rotating anode beats this heat wall, using the track speeds and the factor between the two speed settings, and state what limits the design in the end.',
          solution: [
            'Sol. Split the static failure from the rotating remedy and the residual limit.',
            'Take the static problem: 8643.99 W into one small patch melts tungsten locally — the tube\'s power is limited by the patch, not by the target\'s total size.',
            'Now, the remedy: spin the disc and the focal spot sweeps a 15 cm track — at 3000 rpm the spot moves at 23.56 m s⁻¹, so each patch drinks the beam for one instant per lap and cools for the rest of the revolution.',
            'Now, push the rev rate: at 9000 rpm the track runs 70.69 m s⁻¹ — three times the speed, three times the fresh tungsten fed under the beam per second, which is how CT-scale (100 kW class) tubes survive.',
            'Check the scaling: heat per patch falls as the track speed rises — the factor of 3 between the speeds is the design\'s cooling factor of 3.',
            'And the residual limit: rotation only spreads the heat, never deletes it — the 8643.99 W still lands somewhere every instant, so bearings, oil bath and duty cycles finally cap the machine.',
            'Hence the rotating anode converts a melting problem into a heat-transport problem — 23.56 to 70.69 m s⁻¹ of running room — with thermal storage and drainage as the final cap.',
          ],
          answer: 'rotation spreads 8643.99 W around the track (23.56 → 70.69 m s⁻¹, a cooling factor of 3); heat storage/drainage finally caps the design',
        },
        {
          q: 'Research argument: filtration is called "dose paid for image". Defend the phrase quantitatively and structurally: what the aluminium plate removes (with one wavelength), what it preserves, what it cannot change, and why the patient still receives dose from what survives.',
          solution: [
            'Sol. Split the removal, the preservation, the immovable wall, and the residual dose.',
            'Take the removal: soft photons are eaten first — a 15 keV photon rides at λ = 1239.842/15 = 82.66 pm, and the plate absorbs most of that class; they deposit energy superficially while adding little image signal.',
            'Now, the preservation: the hard end passes essentially untouched — the image-forming, tissue-penetrating photons survive with their energies intact.',
            'Now, the immovable part: λₘᵢₙ = hc/eV = 14.25 pm at 87 kV is set by the tube voltage alone; a filter deletes photons but cannot move the emission wall or manufacture any photon.',
            'Now, the residual dose: what survives still carries power (watts of it — 2.25 W is 2.8087×10¹⁴ photons s⁻¹), and every photon that interacts in the patient deposits some of its energy — dose is paid by the beam that makes the image.',
            'Hence "dose paid for image": filtration deletes the dose-only soft end (82.66 pm class first), keeps the image end, moves nothing at the wall — and the surviving hard beam still pays its dose.',
          ],
          answer: 'the filter deletes the 82.66 pm soft class, preserves the hard end, leaves λₘᵢₙ = 14.25 pm fixed; the surviving beam still deposits dose where it images',
        },
      ] },
    ] },
  ],
}


