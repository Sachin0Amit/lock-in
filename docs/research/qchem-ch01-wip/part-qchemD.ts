import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat D — lesson 1.4 'The Dual Register'
 * Quantum Chemistry ch.1 'The Chemical Origins of Quantum'
 * (EXAM-GAP LANE RUN 9, the ALL-SUBJECTS rotation slot 10: chemistry —
 * the quantum-chemistry book's FIRST written chapter; this seat owns
 * the chemist's payoff lesson — photon and electron both carry the two
 * ledgers, the double slit makes the wave honest, Born's rule turns it
 * into the electron-density map, and the uncertainty floor explains why
 * the atom stands. The orbital idea is PREVIEWED only; the full craft
 * is ch.2+ per the book plan.)
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch01-wip/pin_check_qchem1.py (128/128 GREEN, run
 * before any prose). Official ground this fire: the GATE CY 2026
 * syllabus quantum register, the CSIR-NET chemical-sciences syllabus,
 * and NIST CODATA 2018 constants. STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat D palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const cD = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / the collapsed-atom path
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const fD = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rD = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemD SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const qchemDTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cD.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rD(x)}" y="${rD(y)}" font-family="${fD}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemDLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cD.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rD(x1)}" y1="${rD(y1)}" x2="${rD(x2)}" y2="${rD(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemDDot = (x: number, y: number, color = cD.ink, r = 3.5): string =>
  `<circle cx="${rD(x)}" cy="${rD(y)}" r="${r}" fill="${color}"/>`

const qchemDRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rD(x)}" y="${rD(y)}" width="${rD(w)}" height="${rD(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemDArrow = (x1: number, y1: number, x2: number, y2: number, color = cD.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemDLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rD(x2)},${rD(y2)} ${rD(bx + px * 4.5)},${rD(by + py * 4.5)} ${rD(bx - px * 4.5)},${rD(by - py * 4.5)}" fill="${color}"/>`
}

const qchemDSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned constants for seat D (mirrors pin_check_qchem1.py) */
const hD = 6.62607015e-34 // J s, exact (2019 SI)
const hbarD = 1.054571817e-34 // J s (CODATA)
const cDspeed = 299792458 // m/s, exact
const eD = 1.602176634e-19 // C, exact
const meD = 9.1093837015e-31 // kg (CODATA)
const a0D = 5.29177210903e-11 // m (Bohr radius, CODATA)
const alphaD = 7.2973525693e-3 // fine-structure constant
const RinfD = 10973731.568160 // m^-1 (CODATA)

/* electron de Broglie wavelength from an accelerating voltage (lesson 1.3's shortcut) */
const lamED = (V: number): number => hD / Math.sqrt(2 * meD * eD * V)

/* ------------------------------------------------------------------ */
/* body figures (STAGE 2)                                              */
/* ------------------------------------------------------------------ */

/* Fig 1 — the two-ledger table: photon and electron rows, E and p columns */
const qchemDFig1 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(360, 26, 'THE TWO LEDGERS — one beam of light, two books', 13.5, cD.tealInk, 'middle', '700'))
  // header band + grid
  p.push(qchemDRect(18, 44, 692, 26, cD.panel, 'none', 0))
  p.push(qchemDRect(18, 44, 692, 186, 'none', cD.ink, 2.2))
  p.push(qchemDLine(18, 70, 710, 70, cD.ink, 2))
  p.push(qchemDLine(18, 150, 710, 150, cD.mid, 1.4))
  p.push(qchemDLine(150, 44, 150, 230, cD.mid, 1.4))
  p.push(qchemDLine(430, 44, 430, 230, cD.mid, 1.4))
  // headers
  p.push(qchemDTxt(290, 62, 'energy ledger', 12.5, cD.teal, 'middle', '700'))
  p.push(qchemDTxt(570, 62, 'momentum ledger', 12.5, cD.teal, 'middle', '700'))
  // photon row
  p.push(qchemDTxt(84, 108, 'the photon', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 96, 'E = hν = hc/λ', 13, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 118, '500 nm → 2.4797 eV', 12, cD.amber))
  p.push(qchemDTxt(570, 96, 'p = h/λ = E/c', 13, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(570, 118, '500 nm → 1.3252×10⁻²⁷ kg m s⁻¹', 12, cD.amber))
  // electron row
  p.push(qchemDTxt(84, 188, 'the electron', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 178, 'KE = ½mv² (v set by the circuit)', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(290, 200, 'the rest book: 511.0 keV — closed, stays closed', 11.5, cD.amber))
  p.push(qchemDTxt(570, 178, 'p = mv = h/λ', 13, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(570, 200, '100 V → λ = 1.2264 Å (lesson 1.3)', 11.5, cD.amber))
  // the tie
  p.push(qchemDTxt(360, 256, 'E = pc ties the photon\u2019s books: 1.3252×10⁻²⁷ kg m s⁻¹ × 2.99792458×10⁸ m s⁻¹ → 2.4797 eV — verified', 11.5, cD.teal))
  return qchemDSvg(720, 280, 'The two-ledger table: photon and electron rows, energy and momentum columns, the pinned values in the cells', p)
}

/* Fig 2 — the double-slit buildup with the pinned 0.1226 mm spacing */
const qchemDFig2 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(380, 26, 'Δy = λL/d — the spacing our geometry owes', 13, cD.tealInk, 'middle', '700'))
  // source
  p.push(qchemDRect(30, 116, 34, 20, cD.panel, cD.ink, 2))
  p.push(qchemDTxt(47, 106, '100-V electrons', 11, cD.ink))
  p.push(qchemDTxt(47, 152, 'λ = 1.2264 Å', 11, cD.amber))
  // barrier with two slits (segments y 76..100, 110..130, 140..170)
  p.push(qchemDRect(180, 76, 6, 24, cD.ink, 'none', 0))
  p.push(qchemDRect(180, 110, 6, 20, cD.ink, 'none', 0))
  p.push(qchemDRect(180, 140, 6, 30, cD.ink, 'none', 0))
  p.push(qchemDArrow(172, 135, 172, 105, cD.amber, 1.8))
  p.push(qchemDTxt(166, 124, 'd = 1 µm', 11, cD.amber, 'end'))
  // wavelets from the two slit centres
  for (const [sy, col] of [[105, cD.teal], [135, cD.teal]] as Array<[number, string]>) {
    for (const r of [40, 62, 84]) {
      const pts: string[] = []
      for (let i = 0; i <= 24; i++) {
        const th = (-55 + (i / 24) * 110) * Math.PI / 180
        pts.push(`${rD(186 + r * Math.cos(th))},${rD(sy + r * Math.sin(th))}`)
      }
      p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="1.4" opacity="0.75"/>`)
    }
  }
  // screen + fringes
  p.push(qchemDLine(520, 40, 520, 210, cD.ink, 2.6))
  p.push(qchemDTxt(532, 50, 'screen', 10.5, cD.mid, 'start'))
  for (const [my, w] of [[47, 9], [73, 15], [99, 21], [125, 27], [151, 21], [177, 15], [203, 9]] as Array<[number, number]>) {
    p.push(qchemDRect(520, my - w / 2, w, w, cD.amber, 'none', 0))
  }
  // Δy bracket between adjacent maxima
  p.push(qchemDLine(556, 99, 556, 125, cD.orange, 1.8))
  p.push(qchemDLine(552, 99, 560, 99, cD.orange, 1.8))
  p.push(qchemDLine(552, 125, 560, 125, cD.orange, 1.8))
  p.push(qchemDTxt(564, 116, 'Δy = 0.1226 mm', 11.5, cD.orange, 'start', '700'))
  // L bracket
  p.push(qchemDArrow(186, 222, 520, 222, cD.mid, 1.6))
  p.push(qchemDArrow(520, 222, 186, 222, cD.mid, 1.6))
  p.push(qchemDTxt(353, 240, 'L = 1 m', 11.5, cD.ink))
  // the single-electron buildup strip (schematic)
  const stripes = [15, 42, 70, 97, 125]
  for (const [px, py, lbl] of [[60, 252, 'a few landings: dots'], [300, 252, 'more: stripes whisper'], [540, 252, 'the full beam: fringes']] as Array<[number, number, string]>) {
    p.push(qchemDRect(px, py, 140, 42, cD.paper, cD.mid, 1.4))
    p.push(qchemDTxt(px + 70, py + 56, lbl, 10, cD.mid))
  }
  const dots1 = [[12, 8], [40, 30], [70, 15], [95, 34], [120, 10], [25, 22], [60, 36], [110, 25], [85, 5], [130, 32]]
  for (const [dx, dy] of dots1) p.push(qchemDDot(60 + dx, 252 + dy, cD.mid, 2))
  const dots2 = [[22, 9], [19, 30], [24, 20], [49, 12], [52, 28], [69, 33], [72, 6], [96, 15], [99, 30], [123, 22], [126, 8], [70, 19], [45, 35], [100, 5]]
  for (const [dx, dy] of dots2) p.push(qchemDDot(300 + dx, 252 + dy, cD.mid, 2))
  for (const sx of stripes) p.push(qchemDRect(540 + sx - 2.5, 254, 5, 38, cD.amber, 'none', 0))
  return qchemDSvg(760, 320, 'The double-slit buildup: 100-V electrons, slits 1 micrometre apart, screen 1 metre away, fringes 0.1226 mm apart', p)
}

/* Fig 3 — the confinement KE floor vs confinement radius (log-log, the ×4 law) */
const qchemDFig3 = (): string => {
  const p: string[] = []
  const W = 720, H = 300, x0 = 84, y0 = 236, Wp = 560, Hp = 180
  const FLOOR = 3.4014232766
  const xr = (r: number): number => x0 + ((Math.log10(r) + 0.60206) / 1.20412) * Wp
  const ye = (e: number): number => y0 - ((Math.log10(e) + 0.69897) / 2.30103) * Hp
  p.push(qchemDTxt(360, 22, 'THE CONFINEMENT RENT — halve the room, quadruple the floor', 13, cD.tealInk, 'middle', '700'))
  // gridlines + y labels
  for (const e of [0.25, 0.5, 1, 2, 4, 8, 16, 32]) {
    p.push(qchemDLine(x0, ye(e), x0 + Wp, ye(e), cD.faint, 1))
    p.push(qchemDTxt(x0 - 6, ye(e) + 4, `${e}`, 9.5, cD.mid, 'end'))
  }
  // axes
  p.push(qchemDArrow(x0, y0, x0 + Wp + 22, y0, cD.ink, 2.2))
  p.push(qchemDArrow(x0, y0, x0, y0 - Hp - 16, cD.ink, 2.2))
  p.push(qchemDTxt(x0 + 300, y0 + 40, 'confinement radius Δx (units of a0)', 11.5, cD.ink, 'middle'))
  p.push(qchemDTxt(x0 - 14, y0 - Hp - 4, 'KE floor (eV)', 11.5, cD.ink, 'end'))
  for (const [r, lbl] of [[0.25, '¼a0'], [0.5, '½a0'], [1, 'a0'], [2, '2a0'], [4, '4a0']] as Array<[number, string]>) {
    p.push(qchemDLine(xr(r), y0, xr(r), y0 + 6, cD.mid, 1.6))
    p.push(qchemDTxt(xr(r), y0 + 22, lbl, 10.5, cD.mid))
  }
  // the 1/(dx)^2 curve
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const r = Math.pow(10, -0.535 + (i / 90) * (Math.log10(4) + 0.535))
    const e = FLOOR / (r * r)
    if (e <= 40) pts.push(`${rD(xr(r))},${rD(ye(e))}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cD.green}" stroke-width="2.8"/>`)
  // the KE1 dashed level
  p.push(qchemDLine(x0, ye(13.6057), x0 + Wp, ye(13.6057), cD.teal, 1.6, '6 4'))
  p.push(qchemDTxt(x0 + Wp - 6, ye(13.6057) + 14, 'KE₁ = R∞hc', 11, cD.teal, 'end', '700'))
  // marked census points
  for (const [r, e, lbl, anchor] of [
    [2, 0.8504, '2a0 → 0.8504 eV', 'start'],
    [1, 3.4014, 'a0 → the floor 3.4014 eV', 'start'],
    [0.5, 13.6057, '½a0 → 13.6057 eV = KE₁', 'start'],
  ] as Array<[number, number, string, string]>) {
    p.push(qchemDDot(xr(r), ye(e), cD.orange, 4.5))
    p.push(qchemDTxt(xr(r) + 10, ye(e) - 10, lbl, 11, cD.orange, anchor as 'start' | 'end'))
  }
  p.push(qchemDTxt(240, 215, '×4 on every halving', 11, cD.orange, 'middle', '700'))
  // the binding footnote (U+2212 minus law)
  p.push(qchemDTxt(360, 292, 'at r = a0 the orbit\u2019s total energy reads −13.6057 eV — the minus is the binding', 11, cD.amber))
  return qchemDSvg(W, H, 'The confinement KE floor rises as one over the radius squared: the a0 floor of 3.4014 eV sits one x4 rung below KE1', p)
}

/* Fig 4 — the orbital preview: a cut-through of the psi-squared cloud */
const qchemDFig4 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 15, 'THE ORBITAL PREVIEW — ψ² AS A PICTURE', 13, cD.tealInk, 'middle', '700'))
  // concentric probability shells (outer first)
  for (const [r, op] of [[112, 0.03], [86, 0.05], [58, 0.08], [28, 0.12]] as Array<[number, number]>) {
    p.push(`<circle cx="210" cy="140" r="${r}" fill="${cD.teal}" fill-opacity="${op}" stroke="${cD.sep}" stroke-width="1.2"/>`)
  }
  p.push(qchemDDot(210, 140, cD.ink, 5))
  p.push(qchemDTxt(210, 166, 'nucleus', 10.5, cD.mid))
  p.push(qchemDArrow(210, 140, 210, 46, cD.amber, 1.8))
  p.push(qchemDTxt(220, 66, 'a0 = 0.5292 Å', 11, cD.amber, 'start'))
  p.push(qchemDTxt(210, 246, 'bright core, fading shells — a density, not a path', 11.5, cD.teal))
  // the reading on the right
  p.push(qchemDTxt(400, 60, 'THE ELECTRON DENSITY', 13, cD.tealInk, 'start', '700'))
  p.push(qchemDTxt(400, 86, 'the Born map: ψ² says where the', 12, cD.ink, 'start'))
  p.push(qchemDTxt(400, 104, 'electron is likely to be found —', 12, cD.ink, 'start'))
  p.push(qchemDTxt(400, 122, 'no orbit, no path, a cloud', 12, cD.ink, 'start'))
  p.push(qchemDTxt(400, 152, 'the full census — s, p, d shapes,', 11.5, cD.mid, 'start'))
  p.push(qchemDTxt(400, 168, 'nodes and all — is ch.4\u2019s craft', 11.5, cD.mid, 'start'))
  p.push(qchemDTxt(400, 196, 'this lesson only opens the door:', 11.5, cD.amber, 'start'))
  p.push(qchemDTxt(400, 212, 'the cloud is the chemist\u2019s map', 11.5, cD.amber, 'start'))
  return qchemDSvg(700, 270, 'The orbital preview: a cut-through of the psi-squared cloud as concentric probability shells around the nucleus', p)
}

/* ------------------------------------------------------------------ */
/* solution figures (rebuilt from each solution\u2019s own numbers)          */
/* ------------------------------------------------------------------ */

/* Sol Fig A — the 500-nm photon's two books, tied by E = pc */
const qchemDFig5 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 24, 'THE 500-nm PHOTON\u2019S TWO BOOKS', 12.5, cD.tealInk, 'middle', '700'))
  p.push(qchemDRect(60, 44, 240, 70, cD.panel, cD.ink, 1.8))
  p.push(qchemDTxt(180, 68, 'E = hc/λ', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(180, 88, '1239.841984 eV·nm / 500 nm', 11, cD.amber))
  p.push(qchemDTxt(180, 106, '= 2.4797 eV', 12, cD.orange, 'middle', '700'))
  p.push(qchemDRect(400, 44, 240, 70, cD.panel, cD.ink, 1.8))
  p.push(qchemDTxt(520, 68, 'p = h/λ', 12.5, cD.ink, 'middle', '700'))
  p.push(qchemDTxt(520, 88, '6.62607015×10⁻³⁴ J s / 5.00×10⁻⁷ m', 10.5, cD.amber))
  p.push(qchemDTxt(520, 106, '= 1.3252×10⁻²⁷ kg m s⁻¹', 11.5, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(306, 79, 394, 79, cD.orange, 2.2))
  p.push(qchemDTxt(350, 68, '×c', 11.5, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 140, 'the tie, E = pc: 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J', 11.5, cD.teal))
  p.push(qchemDTxt(350, 158, '3.9729×10⁻¹⁹ J / 1.602176634×10⁻¹⁹ C = 2.4797 eV — the books agree', 11.5, cD.teal))
  p.push(qchemDTxt(350, 184, 'one wavelength, two ledgers, zero contradiction', 11, cD.mid))
  return qchemDSvg(700, 210, 'The 500-nm photon ledger: energy book and momentum book tied by E equals pc', p)
}

/* Sol Fig B — the fringe geometry and its doubling law */
const qchemDFig6 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 22, 'OUR DOUBLE SLIT — the spacing the geometry owes', 12.5, cD.tealInk, 'middle', '700'))
  p.push(qchemDRect(120, 52, 5, 40, cD.ink, 'none', 0))
  p.push(qchemDRect(120, 100, 5, 40, cD.ink, 'none', 0))
  p.push(qchemDRect(120, 148, 5, 42, cD.ink, 'none', 0))
  p.push(qchemDArrow(112, 144, 112, 96, cD.amber, 1.6))
  p.push(qchemDTxt(106, 124, 'd = 1 µm', 11, cD.amber, 'end'))
  for (const sy of [96, 144]) {
    for (const r of [50, 100, 150]) {
      const pts: string[] = []
      for (let i = 0; i <= 20; i++) {
        const th = (-55 + (i / 20) * 110) * Math.PI / 180
        pts.push(`${rD(125 + r * Math.cos(th))},${rD(sy + r * Math.sin(th))}`)
      }
      p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cD.teal}" stroke-width="1.3" opacity="0.7"/>`)
    }
  }
  p.push(qchemDTxt(200, 50, 'λ = 1.2264 Å', 11, cD.amber, 'start'))
  p.push(qchemDLine(470, 40, 470, 200, cD.ink, 2.4))
  for (const [my, w] of [[52, 14], [86, 20], [120, 26], [154, 20], [188, 14]] as Array<[number, number]>) {
    p.push(qchemDRect(470, my - w / 2, w, w, cD.amber, 'none', 0))
  }
  p.push(qchemDLine(505, 86, 505, 120, cD.orange, 1.8))
  p.push(qchemDLine(501, 86, 509, 86, cD.orange, 1.8))
  p.push(qchemDLine(501, 120, 509, 120, cD.orange, 1.8))
  p.push(qchemDTxt(512, 110, 'Δy = 0.1226 mm', 11.5, cD.orange, 'start', '700'))
  p.push(qchemDArrow(125, 212, 470, 212, cD.mid, 1.6))
  p.push(qchemDTxt(297, 226, 'L = 1 m', 11.5, cD.ink))
  // the scaling law, stated where there is room
  p.push(qchemDTxt(510, 60, 'Δy = λL/d', 12, cD.ink, 'start', '700'))
  p.push(qchemDTxt(510, 84, 'L = 1 m, d = 1 µm', 10.5, cD.mid, 'start'))
  p.push(qchemDTxt(510, 134, 'halve d ⇒ Δy ×2', 11.5, cD.teal, 'start', '700'))
  p.push(qchemDTxt(510, 154, '0.1226 mm → 0.2453 mm', 10.5, cD.amber, 'start'))
  p.push(qchemDTxt(510, 190, 'double L ⇒ Δy ×2 too', 11.5, cD.teal, 'start', '700'))
  return qchemDSvg(700, 240, 'The double-slit geometry: lambda 1.2264 angstrom, slits 1 micrometre apart, screen 1 metre away, fringes 0.1226 mm apart', p)
}

/* Sol Fig C — the confinement census: the ×4 staircase of KE floors */
const qchemDFig7 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 22, 'THE CONFINEMENT CENSUS — the ×4 staircase', 12.5, cD.tealInk, 'middle', '700'))
  p.push(qchemDLine(80, 190, 640, 190, cD.ink, 2.2))
  // dashed KE1 level
  p.push(qchemDLine(80, 50, 460, 50, cD.teal, 1.6, '6 4'))
  p.push(qchemDTxt(86, 44, 'KE₁ = 13.6057 eV (R∞hc)', 10.5, cD.teal, 'start', '700'))
  // bars (linear scale: 13.6057 eV -> 140 px)
  p.push(qchemDRect(115, 181.3, 110, 8.7, cD.amber, 'none', 0))
  p.push(qchemDTxt(170, 172, '0.8504 eV', 11.5, cD.mid))
  p.push(qchemDTxt(170, 208, 'Δx = 2a0', 11.5, cD.ink))
  p.push(qchemDRect(295, 155, 110, 35, cD.amber, 'none', 0))
  p.push(qchemDTxt(350, 146, '3.4014 eV', 11.5, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 208, 'Δx = a0', 11.5, cD.ink))
  p.push(qchemDRect(475, 50, 110, 140, cD.orange, 'none', 0))
  p.push(qchemDTxt(530, 42, '13.6057 eV = KE₁', 12, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(530, 208, 'Δx = a0/2', 11.5, cD.ink))
  // the two ×4 rungs
  p.push(qchemDArrow(228, 172, 292, 148, cD.orange, 2))
  p.push(qchemDTxt(258, 152, '×4', 11, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(408, 146, 470, 72, cD.orange, 2))
  p.push(qchemDTxt(438, 100, '×4', 11, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 228, 'the a0 floor is exactly a quarter of the Bohr orbit\u2019s kinetic energy — 4 × 3.4014 = 13.6057 eV', 11, cD.teal))
  return qchemDSvg(700, 240, 'The confinement census: KE floors of 0.8504, 3.4014 and 13.6057 eV for confinements 2a0, a0 and a0 over 2', p)
}

/* Sol Fig D — the momentum budget: delta-p doubles on every halving */
const qchemDFig8 = (): string => {
  const p: string[] = []
  p.push(qchemDTxt(350, 22, 'THE MOMENTUM BUDGET — Δp = ħ/(2Δx)', 12.5, cD.tealInk, 'middle', '700'))
  const rows: Array<[string, number, string, string]> = [
    ['Δx = 2a0', 4.9821e-25, '4.9821×10⁻²⁵ kg m s⁻¹', cD.amber],
    ['Δx = a0', 9.9643e-25, '9.9643×10⁻²⁵ kg m s⁻¹', cD.orange],
    ['Δx = a0/2', 1.9929e-24, '1.9929×10⁻²⁴ kg m s⁻¹', cD.orange],
  ]
  let ry = 52
  for (const [lbl, dp, val, col] of rows) {
    const w = (dp / 2.2e-24) * 480
    p.push(qchemDTxt(170, ry + 17, lbl, 11.5, cD.ink, 'end'))
    p.push(qchemDRect(180, ry, w, 24, col, 'none', 0))
    p.push(qchemDTxt(180 + w + 8, ry + 17, val, 11, col === cD.orange ? cD.orange : cD.mid, 'start', col === cD.orange ? '700' : '600'))
    ry += 40
  }
  p.push(qchemDArrow(295, 66, 392, 92, cD.orange, 2))
  p.push(qchemDTxt(345, 82, '×2', 11, cD.orange, 'middle', '700'))
  p.push(qchemDArrow(402, 106, 608, 132, cD.orange, 2))
  p.push(qchemDTxt(505, 122, '×2', 11, cD.orange, 'middle', '700'))
  p.push(qchemDTxt(350, 186, 'ħ = 1.054571817×10⁻³⁴ J s — halve the room, double the momentum spread', 11, cD.teal))
  return qchemDSvg(700, 210, 'The momentum budget: delta-p of 4.9821e-25, 9.9643e-25 and 1.9929e-24 kg m/s for confinements 2a0, a0 and a0 over 2', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemD: Lesson = {
  id: 'qchem-the-dual-register',
  number: '1.4',
  title: 'The Dual Register',
  concepts: [
    'wave-particle duality', 'complementarity', 'photon momentum', 'double-slit interference',
    'Born rule', 'probability density', 'uncertainty principle', 'electron density',
  ],
  objectives: [
    'write both ledgers for light — E = hν = hc/λ and p = h/λ = E/c — and read either book from the other',
    'compute the 500-nm photon\u2019s full ledger (2.4797 eV; 1.3252×10⁻²⁷ kg m s⁻¹) and verify the tie E = pc',
    'explain what the double-slit buildup (Jonsson 1961, Tonomura 1989) shows about the electron\u2019s wave, and convert our stated geometry (λ = 1.2264 Å, L = 1 m, d = 1 µm) into the 0.1226 mm fringe spacing',
    'state Born\u2019s rule and complementarity as the reading rules that turn ψ into the chemist\u2019s electron-density map',
    'derive the confinement KE floor from Δx Δp ≥ ħ/2 and identify the a0 floor as exactly KE₁/4 — the honest estimate of why the atom does not collapse',
  ],
  prerequisites: ['qchem-the-wave-honesty'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    { kind: 'heading', text: 'The Two Ledgers for One Light Beam' },
    { kind: 'para', text: 'Lesson 1.3 left the electron standing on both feet: a particle book (mass, charge, a path through the nickel crystal) and a wave book (a wavelength λ = h/p, confirmed by Davisson and Germer\u2019s 1927 rings at 54 V, where λ read 1.6690 Å). Honesty has a symmetry, and it cuts both ways. If the electron — the century\u2019s model particle — carries a wave ledger, the photon — its model wave — must carry a particle ledger. Light already owned the energy book: lesson 1.1\u2019s crisis register was built on E = hν, the quantum Planck minted and Einstein put to work. What light lacked was a momentum book with a measured exchange rate. This lesson opens that book — then asks what both ledgers read when the little object sits inside an atom.' },
    { kind: 'para', text: 'The momentum book has a date and an experiment. Einstein, in 1909, had already named the situation: radiation behaves in one and the same phenomenon as if it carried wave traits and quantum traits together — and the name has stuck. But naming is not proving. The proof came in 1923, when Arthur Compton scattered X-rays off nearly free electrons and found the scattered beam shifted to longer wavelength by an amount only one bookkeeping could explain: the photon must deliver momentum p = h/λ and the collision must conserve it. Compton\u2019s shift made the momentum ledger experimental fact. (The physics shelf\u2019s planned X-ray book will run the full Compton arithmetic on its own turf; here we borrow only the verdict.) By 1924 de Broglie had handed the same exchange rate, h/λ, to matter, and 1927\u2019s Davisson-Germer rings had signed for the electron. One constant, h, keeps every book.' },
    { kind: 'para', text: 'Put the ledgers side by side and read them at one honest wavelength: 500 nm, the green heart of the visible band. The energy book: E = hc/λ, and with hc = 1239.841984 eV·nm the division gives E = 1239.841984 / 500 = 2.4797 eV. The momentum book: p = h/λ = 6.62607015×10⁻³⁴ J s / 5.00×10⁻⁷ m = 1.3252×10⁻²⁷ kg m s⁻¹. And the books agree — they must, for the photon has no rest mass to complicate the account: E = pc. Multiply: 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J, which is 2.4797 eV again. Figure 1 lays the census out and runs the tie in its footer line.' },
    { kind: 'figure', svg: qchemDFig1(), caption: 'The two-ledger table as the photon and the electron both carry it. Left to right: the energy book and the momentum book; top to bottom: the photon\u2019s row with the pinned 500-nm values, the electron\u2019s row with lesson 1.3\u2019s 100-V wavelength. The photon\u2019s books are tied by E = pc — the footer line runs the check.' },
    { kind: 'callout', tone: 'historical', title: 'One constant keeps every book', text: 'The chain runs Einstein 1909 (the two ledgers named), Compton 1923 (the photon\u2019s momentum ledger proven in X-ray scattering), de Broglie 1924 (the same h/λ handed to matter), Davisson-Germer 1927 (the electron\u2019s wave book confirmed). Four names, one exchange rate: Planck\u2019s h. Nothing was revoked later — the ledgers were never merged into one picture, only held together by rules about when each may be read, which is Bohr\u2019s complementarity of 1927 and the business of this lesson\u2019s third section.' },
    { kind: 'terms', items: [
      { term: 'wave-particle duality', def: 'every quantum object keeps two ledgers — a wave book (λ, interference, diffraction) and a particle book (energy, momentum, whole-unit landings) — with h writing both: E = hν, p = h/λ' },
      { term: 'photon momentum', def: 'the photon\u2019s momentum book, p = h/λ = E/c; proven by Compton in 1923; at 500 nm it reads 1.3252×10⁻²⁷ kg m s⁻¹' },
      { term: 'double-slit interference', def: 'quanta crossing two slits land one by one yet accumulate a fringe pattern — the wave book made visible on a screen' },
      { term: 'fringe spacing', def: 'the distance Δy between adjacent bright maxima; for slits d apart and a screen L away, Δy = λL/d — our geometry\u2019s value is 0.1226 mm' },
      { term: 'complementarity', def: 'Bohr\u2019s 1927 reading rule: the wave and particle pictures are mutually exclusive within one experimental arrangement, yet both are needed for the full account' },
      { term: 'Born rule', def: 'the 1926 law that turns the wave into predictions: the probability of finding the particle in a small region at x is |ψ(x)|² times the region\u2019s size' },
      { term: 'probability density', def: 'the squared amplitude |ψ|² as a density of likelihood — not the particle, not charge, not energy; integrate it over a region for the chance of finding the electron' },
      { term: 'electron density', def: 'the chemist\u2019s reading of |ψ|² for a bound electron: a cloud, bright where the electron is likely to be found — the map every molecular picture is drawn on' },
      { term: 'uncertainty principle', def: 'Heisenberg\u2019s 1927 budget: Δx Δp ≥ ħ/2 with ħ = 1.054571817×10⁻³⁴ J s — the position and momentum books cannot both be sharp, whatever the apparatus' },
      { term: 'confinement energy floor', def: 'the KE the budget forces on a particle squeezed into Δx: KE ≥ ħ²/(8 m (Δx)²); at Δx = a0 it reads 3.4014 eV for the electron — the honest estimate of why the atom does not collapse' },
    ] },
    { kind: 'example', title: 'The full ledger of one green photon, read both ways', steps: [
      'Sol. Split the reading: energy book first, momentum book second, then the tie.',
      'Take the energy book: E = hc/λ = 1239.841984 / 500 = 2.4797 eV, with hc pinned at 1239.841984 eV·nm.',
      'Now, the momentum book: p = h/λ = 6.62607015×10⁻³⁴ J s / 5.00×10⁻⁷ m = 1.3252×10⁻²⁷ kg m s⁻¹.',
      'Check the tie, E = pc: 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J, and 3.9729×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 2.4797 eV — the energy book\u2019s own number.',
      'Hence one wavelength, two ledgers, one answer: the photon\u2019s books cannot disagree, because h runs both.',
    ] },
    { kind: 'para', text: 'One row deserves its own paragraph: the electron\u2019s energy book carries a line the photon\u2019s does not — the rest book. Einstein\u2019s E = mc² prices the electron\u2019s mere existence at mc² = 511.0 keV (510.99895 keV on the CODATA dial). Why does this enormous figure never appear in the chemistry register — not in lesson 1.2\u2019s ladder, not in any bond energy ahead? Because the chemistry register is non-relativistic, honestly so: the energies it prices sit four orders of magnitude and more below the rest book, and the rest energy is the same additive constant in every state of the same electron — it cancels from every difference, and every chemical question is a difference. The rest book is a boundary post: while kinetic energies stay eV-small (the 100-V electron, the 13.6057 eV ground orbit), the non-relativistic books are exact to chemistry\u2019s accuracy, and 511.0 keV stays closed.' },
    { kind: 'callout', tone: 'insight', title: 'Why the chemist owns the photon\u2019s momentum too', text: 'A photochemical absorption hands the molecule the photon\u2019s whole ledger: 2.4797 eV and 1.3252×10⁻²⁷ kg m s⁻¹ arrive together, one package per quantum. The energy book runs photochemistry — bond breaking, isomerisation, the excited states ahead. The momentum book is quieter but not empty: radiation pressure, the recoil of emission and absorption, and every conservation check that keeps a photochemical account balanced. When an exam asks for the momentum of a 500-nm photon, it is asking whether you know the package has two sides.' },

    { kind: 'heading', text: 'The Double Slit Made Honest: One Electron at a Time' },
    { kind: 'para', text: 'Diffraction, lesson 1.3\u2019s evidence, shows the electron\u2019s wave book reacting to one obstacle at a time. The double slit shows its most distinctive work: interference, the pattern a wave writes when two paths are open at once and the amplitudes add — reinforcing here, cancelling there. With electrons the experiment is ferociously delicate — slits far finer than the 1 µm of ordinary optics, to suit the electron\u2019s short wavelength — and Jonsson, in 1961, first made a true two-slit interference experiment with electrons work. The deepest version came in 1989, when Tonomura\u2019s group ran the experiment with electrons passing essentially one at a time, recording each landing. The film strip at the bottom of Figure 2 is that story in schematic: a few landings look scattered; as the count grows, the stripes whisper; the full beam prints clean fringes. No electron ever lands in two places or half-lands: every landing is one whole dot, and the fringes belong to the accumulation.' },
    { kind: 'para', text: 'Give the wave book a number to stand on — our own geometry, stated so the arithmetic can be checked. Take 100-V electrons, whose wavelength lesson 1.3\u2019s shortcut prices at λ = 12.264/√V Å = 1.2264 Å. Fire them at a barrier carrying two slits separated by d = 1 µm, with a screen held L = 1 m beyond. Wave bookkeeping (the same two-path addition the photon\u2019s Young experiment made famous) puts the bright maxima a spacing Δy = λL/d apart: the wavelength stretched onto the bench by L/d. Here that reads Δy = (1.2264×10⁻¹⁰ m × 1 m) / 1×10⁻⁶ m = 1.2264×10⁻⁴ m = 0.1226 mm — a fingernail-width fringe a metre from the slits, comfortably measurable. Every number in that sentence is pinned in the register.' },
    { kind: 'figure', svg: qchemDFig2(), caption: 'The double-slit buildup with our own geometry. 100-V electrons (λ = 1.2264 Å) cross slits d = 1 µm apart; on a screen L = 1 m away the maxima land Δy = λL/d = 0.1226 mm apart. The strip below is the Jonsson-Tonomura story: a few landings look random, the full beam prints fringes.' },
    { kind: 'example', title: 'One spacing, two doublings: reading Δy = λL/d as a proportion', steps: [
      'Sol. Split: the spacing itself first, then what the formula\u2019s shape promises.',
      'Take the spacing: Δy = λL/d = (1.2264×10⁻¹⁰ m × 1 m) / (1×10⁻⁶ m) = 1.2264×10⁻⁴ m, which is 0.1226 mm.',
      'Now, the first scaling: halve the slit separation (d = 1 µm → 0.5 µm) and the denominator halves, so Δy doubles: 0.2453 mm.',
      'Now, the second scaling: double the screen distance (L = 1 m → 2 m) and the numerator doubles, so Δy doubles again.',
      'Hence the fringe census is pure proportion: the wavelength magnified by L/d — change one ratio, the spacing answers in kind.',
    ] },
    { kind: 'para', text: 'The buildup teaches the thing textbooks struggle to say. Each dot is the particle book printing one whole, localized landing — an electron arrived, all of it, somewhere. The fringes are the wave book printing the statistics: the amplitude that rode both slits added itself, and where it added to nothing, nothing ever landed. So the pattern is not a picture of any one electron; it is a law about where the next electron is likely to land — the bright bands are likely, the dark bands are never. Physics needed a precise word for that \u2018likely\u2019: a rule converting the wave, which lives spread through space, into landing odds, which live at points. Max Born stated the rule in 1926; but first Bohr\u2019s 1927 principle must be faced — it says something bracing about when each book may be opened at all.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the fringe is not the electron, smeared', text: 'A persistent misreading: \u2018the electron is a wave, so it spreads over the screen and the fringe is the smear.\u2019 No — the Tonomura record is the rebuttal: each electron arrives as one dot, never a wash. What is spread is the AMPLITUDE ψ, the wave book\u2019s entry; what is squared and read as likelihood is ψ²; what lands is the whole electron, once. The pattern lives in the statistics; an account that turns the electron itself into a smeared film has confused the map with the arrival.' },

    { kind: 'heading', text: 'Complementarity: The Reading Rule' },
    { kind: 'para', text: 'Bohr\u2019s Como lecture of 1927 gave the two ledgers their custody rules. Complementarity states that the wave picture and the particle picture are mutually exclusive within one experimental arrangement — an apparatus can be built to read one book, but not both at once — and that the full account of a quantum object needs both books, read in complementary experiments. The double slit shows the custody directly. Build the arrangement that asks \u2018which slit?\u2019 — mark the path, even gently, even in principle — and the fringes vanish: the particle book is open, the wave book closed. Leave the paths unread, and the fringes return at Δy = λL/d: the wave book is open, the path book closed. No arrangement, however clever, opens both. This is not a confession of ignorance about \u2018what really happens\u2019 at the slits; it is a law about what can be co-read.' },
    { kind: 'list', marker: 'roman', items: [
      'For example, the marked-path arrangement: any which-slit record — a detector, a scattered probe photon — entangles the landing with path information, and the dots lose the fringes: the particle book\u2019s census, dot by dot.',
      'For example, the unread arrangement: both slits open and no record of path anywhere, and the same electrons accumulate the fringes at Δy = 0.1226 mm for our geometry — the wave book\u2019s interference census.',
      'For example, the custody rule itself: the two arrangements are complementary, not contradictory — each prints a complete, self-consistent book, and the full story is the two books read across experiments, never on one page.',
    ] },
    { kind: 'para', text: 'Two guards keep complementarity honest. First, it is not mysticism: nothing in it suspends logic or lets the books contradict each other — the ledgers agree wherever they overlap (the energy of a landing, the count of landings), and experiments that swap one book for the other always find the accounts consistent. Second, it is not vagueness: the rule bites precisely where it must. An exam question asking \u2018why do fringes vanish when we detect the path?\u2019 wants one line: path information and fringes are complementary readings, and one arrangement cannot print both. What the fringes leave behind is a need — the wave book now says \u2018likely\u2019 where a particle book would say \u2018here\u2019. Converting that likelihood into numbers is the next section\u2019s law.' },
    { kind: 'callout', tone: 'insight', title: 'Complementarity is bookkeeping, not defeat', text: 'The classical instinct says one object must HAVE one complete set of properties, readable or not. Complementarity declines the instinct — and it is not a retreat: \u2018having a position\u2019 and \u2018having a wavelength\u2019 are readings made by different arrangements, like voltage and current through one component. The quantum object is the whole of what complementary experiments jointly print, and the printout is consistent. Every later idea in this book — orbitals, nodes, densities — is a wave-book page, and the chemistry it computes is measurable, which is the standing proof that the page is honest.' },

    { kind: 'heading', text: 'Born\u2019s Rule: The Wave Becomes a Density Map' },
    { kind: 'para', text: 'In 1926 Max Born supplied the missing conversion — the rule that takes the wave, an amplitude spread through space, and turns it into landing statistics. In plain prose: the wavefunction ψ assigns to each location a complex amplitude; the probability of finding the particle in a small region around x is the SQUARED amplitude, |ψ(x)|², multiplied by the region\u2019s size. Square the wave, read a density. Applied to the double slit: ψ is the two-path amplitude (which is why it interferes), and the fringe pattern is |ψ|² laid along the screen — bright bands where the squared amplitude is large, dark bands where it squares to nothing. The wave book does not say where the electron IS; it says where the electron is LIKELY TO BE FOUND, and |ψ|² is the currency of that likelihood.' },
    { kind: 'callout', tone: 'definition', title: 'Probability density, formally', text: 'A particle described by wavefunction ψ(x) is said to be found in the small interval [x, x + dx] with probability |ψ(x)|² dx. Thus |ψ|² is a probability DENSITY: not the particle, not charge, not energy, not the wave itself — the density of likelihood, with units of one over length for one-dimensional readings. Integrating |ψ|² over any region gives the probability of finding the particle there; integrating over all space must give 1 (the particle is found somewhere), which is the normalization condition every wavefunction must satisfy.' },
    { kind: 'para', text: 'Now make the chemist\u2019s substitution — the whole reason this lesson sits in a chemistry book. Replace the free-flying electron with an electron bound to a nucleus. The wavefunction ψ is then a standing pattern around the atom, and |ψ|² becomes a probability density in the three dimensions around that nucleus — a cloud, brightest where the electron is likely to be found, fading outward where it is not. That cloud IS the chemist\u2019s electron density, the object every molecular drawing and every density-based technique of later chapters reads. And the scale is right, as the chapter\u2019s own numbers check: the 54-V electron whose diffraction confirmed all of this carries λ = 1.6690 Å, and the atom\u2019s ruler is a0 = 0.5292 Å (the Bohr radius). The wave spans 3.154 × a0 — three Bohr radii and a fraction. The electron\u2019s wave book is atom-sized; density maps and diffraction patterns live at the same length because both are the same book.' },
    { kind: 'example', title: 'The electron\u2019s wave against the atom\u2019s own ruler', steps: [
      'Sol. Split: the wave\u2019s length first, then the ruler.',
      'Take the wave: the 54-V electron of lesson 1.3\u2019s register carries λ = 1.6690 Å.',
      'Now, the ruler: a0 = 0.5292 Å, the Bohr radius — the length the hydrogen atom\u2019s own ground state sets.',
      'Divide: 1.6690 / 0.5292 = 3.154 — the wave spans 3.154 × a0, three Bohr radii and a fraction.',
      'Hence the electron\u2019s wave is atom-sized, which is why an atom\u2019s electronics cannot be classical: the wave book and the atom occupy the same length.',
    ] },
    { kind: 'figure', svg: qchemDFig4(), caption: 'The orbital preview: a cut-through of the ψ² cloud as concentric probability shells — bright core, fading rings, no path anywhere. The full shell census (s, p, d shapes and nodes) is chapter 4\u2019s craft; this lesson only opens the door.' },
    { kind: 'para', text: 'A word on where this is heading, honestly flagged as a preview. The picture in Figure 4 — a bright core, concentric shells of fading density, no path anywhere — is the seed of the orbital idea that carries this book\u2019s middle chapters. What textbooks print as \u2018orbitals\u2019 is the census of such clouds: named shells, directional shapes, nodal surfaces where |ψ|² vanishes, energies that ch.2 derives and ch.4 organizes into the full periodic craft. None of that machinery is claimed here; this lesson owns only the door and its hinge — Born\u2019s rule, which converts the wave into the density, and the scale argument showing the density lives where chemistry lives. The next section prices the floor under the cloud: what confinement at atomic size costs in kinetic energy.' },

    { kind: 'heading', text: 'The Uncertainty Floor: Why the Atom Stands' },
    { kind: 'para', text: 'Heisenberg\u2019s 1927 paper stated the budget every quantum bookkeeping must respect: the position book and the momentum book cannot both be sharp. Quantitatively, if a particle\u2019s position is confined to a spread Δx and its momentum to a spread Δp, then Δx Δp ≥ ħ/2, with ħ = 1.054571817×10⁻³⁴ J s (the CODATA value; ħ is h with a 2π haircut, the constant angular-momentum bookkeeping prefers). This is not a statement about clumsy instruments or disturbed systems — it is a law of readout, the custody rule written as an inequality: an arrangement sharp enough to read the position book to Δx blurs the momentum book by at least ħ/(2Δx). Squeeze one ledger, the other swells — and the swelling has a price, which is kinetic energy.' },
    { kind: 'para', text: 'Follow the price. Confine the electron to a room of size Δx: the budget owes a momentum spread Δp ≥ ħ/(2Δx), and a momentum spread is motion, and motion is kinetic energy — KE ≥ (Δp)²/2m even at the optimistic edge where the spread is all the motion there is. Assemble the two inequalities and the confinement rent appears: KE ≥ ħ²/(8 m (Δx)²), a floor that rises as 1/(Δx)². The derivation below walks it once, then makes the identification that gives the floor its meaning: at the atomic room size Δx = a0 = 0.5292 Å, the budget owes Δp ≥ 9.9643×10⁻²⁵ kg m s⁻¹, the floor prices at 3.4014 eV — and that floor is EXACTLY one quarter of the Bohr ground orbit\u2019s kinetic energy KE₁ = 13.6057 eV = R∞hc, by clean algebra with no rounding fudge. Figure 3 draws the rent curve and its ×4 staircase; the table below collects the three pinned rooms.' },
    { kind: 'derivation', title: 'The confinement KE floor, and its exact identification with KE₁/4', statement: 'Show that confining an electron to a room Δx forces a kinetic-energy floor KE ≥ ħ²/(8 m (Δx)²), and that at Δx = a0 the floor equals exactly one quarter of the Bohr ground orbit\u2019s kinetic energy KE₁ = R∞hc.', steps: [
      { label: 'The budget', explanation: 'The uncertainty principle with the room set to Δx forces the momentum spread: $\\Delta x\\, \\Delta p \\ge \\hbar/2$ gives $\\Delta p \\ge \\hbar/(2\\Delta x)$ — half a ħ of action is the cheapest book a Δx-sharp readout can keep.' },
      { label: 'The rent', explanation: 'A momentum spread is motion; even at the optimistic edge, $KE \\ge (\\Delta p)^2/2m = \\hbar^2/(8\\,m\\,(\\Delta x)^2)$ — the floor rises as one over the room squared: halve the room, quadruple the rent.' },
      { label: 'Price it at the atomic room', explanation: 'Set Δx = a0 = 0.5292 Å. The budget: Δp ≥ ħ/(2a0) = 9.9643×10⁻²⁵ kg m s⁻¹. The rent: KE floor = (Δp)²/2m = 3.4014 eV. Both numbers are pinned in the register.' },
      { label: 'The Bohr link', explanation: 'The Bohr ground orbit carries exactly one ħ of angular momentum, $m\\,v_1\\,a_0 = \\hbar$, so its kinetic energy is $KE_1 = m v_1^2/2 = \\hbar^2/(2\\,m\\,a_0^2) = 13.6057$ eV — which is $R_\\infty hc$, the register\u2019s bare-mass ground state.' },
      { label: 'The identification', explanation: 'Compare: floor $= \\hbar^2/(8 m a_0^2)$ against $KE_1 = \\hbar^2/(2 m a_0^2)$ — same numerator, denominators 8ma₀² against 2ma₀². The ratio is $1/4$ exactly, an algebraic identity with no rounding: 4 × 3.4014 = 13.6057.' },
      { label: 'Read the status honestly', explanation: 'The floor is an ESTIMATE: the budget spends half a ħ ($\\Delta p = \\hbar/2a_0$), the orbit a full ħ ($p_1 = \\hbar/a_0$); KE runs as p², so the estimate lands (½)² = ¼ below the exact KE — one ×4 rung up sits the real ladder, and that is ch.2\u2019s craft.' },
    ], result: 'KE floor = ħ²/(8 m (Δx)²); at Δx = a0 the floor is 3.4014 eV = KE₁/4 exactly, and 4 × 3.4014 eV = 13.6057 eV = R∞hc.' },
    { kind: 'figure', svg: qchemDFig3(), caption: 'The confinement rent, on log-log axes: the KE floor rises as 1/(Δx)², every halving quadrupling the rent. The pinned point (a0, 3.4014 eV) sits exactly one ×4 rung below KE₁ = 13.6057 eV = R∞hc — the identification the derivation above makes honest.' },
    { kind: 'table', caption: 'The confinement census — three rooms, one ×4 staircase (every value hangs on the pinned a0 arithmetic)', head: ['the room Δx', 'the budget Δp ≥ ħ/(2Δx) (kg m s⁻¹)', 'the rent KE floor (eV)', 'the rung'], rows: [
      ['2a0 = 1.0584 Å', '4.9821×10⁻²⁵ (half the a0 budget)', '0.8504 (a quarter of the a0 rent)', 'the roomy atom — rent far below KE₁'],
      ['a0 = 0.5292 Å', '9.9643×10⁻²⁵', '3.4014', 'the pinned floor — exactly KE₁/4'],
      ['a0/2 = 0.2646 Å', '1.9929×10⁻²⁴ (double the a0 budget)', '13.6057 (four times the a0 rent)', 'KE₁ itself: 4 × 3.4014 = R∞hc'],
    ] },
    { kind: 'para', text: 'Read the middle row slowly; it is the atom\u2019s stability with a price tag. Classical electrostatics has no floor under an orbiting, radiating electron: the collapse spiral into the nucleus is affordable at every stage, and a classical atom dies. Quantum bookkeeping changes the market: holding the electron inside a Bohr radius costs a kinetic floor of 3.4014 eV — not an option of state but a fee of READOUT, which the electron cannot refuse. Push deeper and the fee compounds as 1/(Δx)²: halve the room to a0/2 and the rent quadruples to 13.6057 eV, the full ground-orbit kinetic energy — the collapse now costs as much as the cheapest real state, and buys nothing. That is the honest, estimate-grade answer to \u2018why does the atom not collapse\u2019: the uncertainty floor prices the collapse out of the market.' },
    { kind: 'para', text: 'Two honesty clauses close the argument. First: the estimate, not a proof. The floor argument uses the budget\u2019s edge (half a ħ) rather than the orbit\u2019s full ħ, which is why it lands exactly one ×4 rung below the true KE₁; the exact hydrogen ladder — ionization at 13.6057 eV from the bare-mass ground state, lesson 1.2\u2019s 13.6 eV refined — is a boundary-value problem that ch.2 solves properly. What the estimate buys is the right price at the right scale, from two auditable lines of algebra. Second: the register stays non-relativistic throughout. Every energy on this page — 2.4797, 3.4014, 13.6057 eV — sits more than thirty thousand times below the rest book\u2019s 511.0 keV, which stays closed as the first section argued: the floors are readout fees, not rest energies.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'The GATE CY 2026 syllabus carries wave-particle duality, the uncertainty principle and the Born interpretation in its quantum block, with computational questions in exactly this lesson\u2019s currency: photon momentum, de Broglie readings, uncertainty floors. The CSIR-NET chemical-sciences syllabus lists the same ground for physical chemistry, with |ψ|² readings and complementarity statements as one-liners. The question forms are stable: price a photon\u2019s two books; convert double-slit geometry into a fringe spacing; square a confinement room into a KE floor; identify what |ψ|² is and is not. Every number this lesson prices is pinned — and the pinned numbers are the exam\u2019s numbers.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'A beam of 500 nm light delivers, per photon,',
        options: ['2.4797 eV of energy and no momentum, because photons are massless', '2.4797 eV of energy and momentum 1.3252×10⁻²⁷ kg m s⁻¹, tied together by E = pc', 'momentum 1.3252×10⁻²⁷ kg m s⁻¹ but an intensity-dependent energy', 'an energy of 1239.841984 eV and an intensity-set momentum', '2.4797 eV of energy and a momentum with no formula, measurable only separately'],
        answer: 4,
        explain: 'Both books arrive together: E = hc/λ = 1239.841984/500 = 2.4797 eV AND p = h/λ = 1.3252×10⁻²⁷ kg m s⁻¹, tied by E = pc (1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J = 2.4797 eV). Masslessness does not void the momentum book — Compton proved it; intensity sets how many photons arrive, never what each carries; and p = h/λ is the formula, no separate measurement needed.',
      },
      {
        q: 'In our double-slit geometry (λ = 1.2264 Å, L = 1 m, d = 1 µm, fringe spacing 0.1226 mm), the slits are replaced by a pair separated by only 0.5 µm, everything else unchanged. The fringe spacing',
        options: ['halves, to 0.0613 mm, because closer slits squeeze the pattern', 'stays 0.1226 mm, because the spacing reads only the wavelength', 'doubles, to 0.2453 mm, since Δy = λL/d and d has halved', 'quadruples, because the pattern intensifies when the slits are closer', 'becomes unmeasurable, because the experiment only works at exactly 1 µm'],
        answer: 2,
        explain: 'Δy = λL/d is a pure proportion: halving the denominator d doubles the spacing — 0.1226 mm → 0.2453 mm. The wavelength is unchanged (the electrons still get 100 V), so nothing squeezes the pattern; intensity is how many electrons land, not where the bands sit; and the formula works at any slit separation the apparatus can build.',
      },
      {
        q: 'Born\u2019s rule tells you that |ψ(x)|² is',
        options: ['the probability density of finding the particle near x — square the amplitude, read a likelihood, integrate over a region for the probability', 'the probability of finding the particle exactly at point x, to infinite precision', 'the particle\u2019s charge density, since ψ is an electric wave', 'the particle\u2019s kinetic energy density at x', 'the wave ψ itself, with the square merely rescaling the plot'],
        answer: 0,
        explain: 'The Born rule reads |ψ(x)|² as a density of likelihood: the chance of finding the particle in [x, x + dx] is |ψ(x)|² dx, and integration over a region gives the probability. A point probability would be zero — that is the dx the rule carries; ψ² is not charge, not energy; and the squaring is the whole conversion from amplitude to statistics, which is why the pattern lives in ψ².',
      },
      {
        q: 'The uncertainty principle\u2019s role in the atom\u2019s stability is best stated as',
        options: ['it cancels the electron\u2019s attraction to the nucleus, leaving no force to cause collapse', 'it makes the electron\u2019s position unknowable, so collapse could not even be observed', 'it sets the electron\u2019s speed, centrifugally balancing the nucleus classically', 'it prices confinement: squeezing the electron to atomic size forces Δp ≥ ħ/(2Δx) and hence a kinetic floor the collapse cannot pay — an estimate, 3.4014 eV at Δx = a0, exactly KE₁/4', 'it proves the electron stands still in the ground state, radiating nothing'],
        answer: 3,
        explain: 'The mechanism is a price, not a force: at Δx = a0 the budget owes Δp ≥ 9.9643×10⁻²⁵ kg m s⁻¹ and hence KE ≥ 3.4014 eV, and squeezing deeper compounds the rent as 1/(Δx)² — halve the room, quadruple the fee. The collapse is unaffordable, not unforced; \u2018unknowable\u2019 is not stability; and the ground-state electron is anything but still. The floor is an estimate: the budget spends half a ħ, the orbit a full one, and (½)² = ¼ is why 4 × 3.4014 = 13.6057 eV.',
      },
      {
        q: 'Complementarity, stated honestly, is the claim that',
        options: ['the electron is sometimes exactly a wave and sometimes exactly a particle, at random', 'the wave and particle pictures are mutually exclusive within one experimental arrangement, yet both are needed for the full account — which book prints is decided by the arrangement', 'the wave and particle pictures are two approximate faces of one classical object', 'both books can be read at once if the detector is gentle enough', 'the two ledgers contradict each other, and experiment must choose one forever'],
        answer: 1,
        explain: 'Bohr\u2019s Como statement is custody, not dice: one arrangement prints one book (mark the path, the fringes die; leave the path unread, the fringes return), and the full account needs both books across complementary experiments. Random switching is invented; the classical-object reading is the instinct replaced; no arrangement, however gentle, co-reads path and fringes; and the ledgers agree wherever they overlap — never a contradiction to choose between.',
      },
    ] },

    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'State the two ledgers of light, giving each book\u2019s equation and what it connects.',
          solution: [
            'Sol. Split the ledgers: the energy book and the momentum book.',
            'Take the energy book: E = hν = hc/λ, connecting a photon\u2019s energy to its frequency or wavelength.',
            'Now, the momentum book: p = h/λ = E/c, connecting the photon\u2019s momentum to its wavelength.',
            'Hence one constant h writes both books, and E = pc ties them: at 500 nm the pair reads 2.4797 eV and 1.3252×10⁻²⁷ kg m s⁻¹.',
          ],
          answer: 'E = hν = hc/λ (the energy book) and p = h/λ = E/c (the momentum book), tied by E = pc',
        },
        {
          q: 'What does Born\u2019s rule hand to the chemist? State the rule in one sentence.',
          solution: [
            'Sol. Split the rule from the chemist\u2019s reading of it.',
            'Take the rule: the probability of finding the particle in a small region at x is |ψ(x)|² times the region\u2019s size.',
            'Now, the chemist\u2019s substitution: for an electron bound to a nucleus, |ψ|² is the electron density — the cloud, brightest where the electron is likely to be found.',
            'Hence Born\u2019s rule turns a wavefunction into the density map every molecular picture of this book is drawn on.',
          ],
          answer: 'P = |ψ|² as a density of likelihood; for a bound electron, the electron-density cloud map',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Compute the energy of a 500 nm photon in eV.',
          solution: [
            'Sol. Split: one division of the hc product.',
            'Take the constant: hc = 1239.841984 eV·nm (the register\u2019s pinned product).',
            'Now, divide: E = 1239.841984 / 500 = 2.4797 eV.',
            'Hence the green heart of the visible band carries about two and a half electronvolts per photon.',
          ],
          answer: '2.4797 eV',
        },
        {
          q: 'Compute the momentum of the same 500 nm photon, and state the value\u2019s units.',
          solution: [
            'Sol. Split: p = h/λ is one division in SI.',
            'Take the inputs: h = 6.62607015×10⁻³⁴ J s and λ = 5.00×10⁻⁷ m.',
            'Now, divide: p = 6.62607015×10⁻³⁴ / 5.00×10⁻⁷ = 1.3252×10⁻²⁷ kg m s⁻¹.',
            'Hence a massless packet still carries a full momentum book — the ledger Compton proved.',
          ],
          answer: '1.3252×10⁻²⁷ kg m s⁻¹',
        },
        {
          q: 'State the fringe-spacing scaling: what happens to Δy if the slit separation halves, and if the screen distance doubles?',
          solution: [
            'Sol. Split the two changes; Δy = λL/d answers both.',
            'Take the halved separation: d → d/2 doubles 1/d, so Δy doubles — 0.1226 mm → 0.2453 mm.',
            'Now, the doubled screen: L → 2L doubles the numerator, so Δy doubles again.',
            'Hence both changes stretch the wavelength onto the bench by the same factor.',
          ],
          answer: 'both changes double Δy: 0.1226 mm → 0.2453 mm for the halved separation; the same for doubled L',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'Verify the tie E = pc for the 500-nm photon, working in joules and converting back to eV.',
          solution: [
            'Sol. Split: compute pc in joules, then convert.',
            'Take the product: pc = 1.3252×10⁻²⁷ × 2.99792458×10⁸ = 3.9729×10⁻¹⁹ J.',
            'Now, convert: 3.9729×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 2.4797 eV — matching the energy book\u2019s direct division to the pinned digits.',
            'Hence E = pc is verified: the massless packet\u2019s two ledgers cannot disagree, since h writes both.',
          ],
          figures: [{ svg: qchemDFig5(), caption: 'The 500-nm photon\u2019s two books and the tie: E = 2.4797 eV, p = 1.3252×10⁻²⁷ kg m s⁻¹, and pc returning the energy book\u2019s value.' }],
          answer: 'pc = 3.9729×10⁻¹⁹ J = 2.4797 eV = E — the tie holds',
        },
        {
          q: 'Compute the fringe spacing for our stated geometry: 100-V electrons (λ = 1.2264 Å), slits d = 1 µm apart, screen L = 1 m away.',
          solution: [
            'Sol. Split: the wavelength is given; the spacing is one division.',
            'Take the formula: Δy = λL/d with λ = 1.2264×10⁻¹⁰ m, L = 1 m, d = 1×10⁻⁶ m.',
            'Now, compute: Δy = (1.2264×10⁻¹⁰ × 1) / 1×10⁻⁶ = 1.2264×10⁻⁴ m = 0.1226 mm.',
            'Hence λ, magnified by L/d = 10⁶, lands at fingernail width: the wave book printed on the bench.',
          ],
          figures: [{ svg: qchemDFig6(), caption: 'The geometry and its spacing: λ = 1.2264 Å magnified by L/d = 10⁶ — Δy = 0.1226 mm, with both doublings marked.' }],
          answer: 'Δy = 0.1226 mm',
        },
        {
          q: 'State the electron\u2019s rest energy, and explain in two sentences why it never appears in the non-relativistic chemistry register.',
          solution: [
            'Sol. Split the number from the boundary argument.',
            'Take the number: mc² = 511.0 keV for the electron (510.99895 keV on the CODATA dial).',
            'Now, the argument: chemistry\u2019s energies sit four-plus orders below 511.0 keV, and the rest energy is the same additive constant in every state of the same electron.',
            'Hence it cancels from every energy difference, and every chemical question is a difference: the rest book stays closed.',
          ],
          answer: '511.0 keV (510.99895 keV); additive to every state, it cancels from every difference — chemistry\u2019s books never open it',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'An electron is confined to a room of size Δx = a0 = 0.5292 Å. Compute the minimum momentum spread the uncertainty budget owes.',
          solution: [
            'Sol. Split: the budget is one division of ħ.',
            'Take the principle: Δx Δp ≥ ħ/2 with ħ = 1.054571817×10⁻³⁴ J s.',
            'Now, solve: Δp ≥ ħ/(2Δx) = 1.054571817×10⁻³⁴ / (2 × 5.292×10⁻¹¹ m) = 9.9643×10⁻²⁵ kg m s⁻¹.',
            'Hence half a ħ of action is the cheapest momentum book an a0-sharp readout can keep.',
          ],
          figures: [{ svg: qchemDFig8(), caption: 'The momentum budget across three rooms: Δp doubles on every halving of Δx — 4.9821×10⁻²⁵, 9.9643×10⁻²⁵, 1.9929×10⁻²⁴ kg m s⁻¹ at 2a0, a0 and a0/2.' }],
          answer: 'Δp ≥ 9.9643×10⁻²⁵ kg m s⁻¹',
        },
        {
          q: 'Price the kinetic-energy floor the a0 confinement budget forces: KE = (Δp)²/2m at Δp = 9.9643×10⁻²⁵ kg m s⁻¹.',
          solution: [
            'Sol. Split: square the spread, divide by twice the mass, convert to eV.',
            'Take the square: (9.9643×10⁻²⁵)² = 9.9286×10⁻⁴⁹ kg² m² s⁻².',
            'Now, divide by 2m: 9.9286×10⁻⁴⁹ / (2 × 9.1093837015×10⁻³¹ kg) = 5.4509×10⁻¹⁹ J.',
            'Now, convert: 5.4509×10⁻¹⁹ / 1.602176634×10⁻¹⁹ = 3.4014 eV.',
            'Hence holding an electron inside a Bohr radius costs 3.4014 eV of unavoidable kinetic energy — the readout fee.',
          ],
          figures: [{ svg: qchemDFig7(), caption: 'The confinement census as a staircase: the floor at Δx = a0 is 3.4014 eV, one ×4 rung below KE₁ = 13.6057 eV and one above 0.8504 eV at 2a0.' }],
          answer: 'KE floor = 3.4014 eV',
        },
        {
          q: 'Show that the a0 confinement floor is exactly one quarter of the Bohr orbit\u2019s kinetic energy KE₁, using m v₁ a0 = ħ, and evaluate 4 × (the floor).',
          solution: [
            'Sol. Split: put both energies over the same denominator.',
            'Take the orbit: m v₁ a0 = ħ gives KE₁ = m v₁²/2 = ħ²/(2 m a0²) = 13.6057 eV = R∞hc.',
            'Now, the floor: the budget at Δx = a0 gives KE floor = ħ²/(8 m a0²).',
            'Now, compare: same numerator, denominators 8ma0² against 2ma0² — the ratio is exactly 1/4, an algebraic identity.',
            'Check: 4 × 3.4014 = 13.6057 eV — one ×4 rung below the exact KE, because the budget spends half a ħ and the orbit a full one, and (½)² = ¼.',
            'Hence the identification is exact: the floor is KE₁/4.',
          ],
          figures: [{ svg: qchemDFig7(), caption: 'The identification on the staircase: 4 × 3.4014 eV = 13.6057 eV = R∞hc — the a0 floor is exactly one quarter of KE₁.' }],
          answer: 'floor = ħ²/(8ma0²) = (1/4)·ħ²/(2ma0²) = KE₁/4; 4 × 3.4014 eV = 13.6057 eV = R∞hc',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Assemble the atom\u2019s stability in one argument: state the budget, price the a0 room, price the a0/2 room, and conclude why the classical collapse is unaffordable — flagging the argument\u2019s honest status.',
          solution: [
            'Sol. Split the argument into budget, prices, and verdict.',
            'Take the budget: Δx Δp ≥ ħ/2, so a room Δx owes Δp ≥ ħ/(2Δx) and a KE floor of ħ²/(8 m (Δx)²).',
            'Now, price the atomic room: at Δx = a0 the budget is 9.9643×10⁻²⁵ kg m s⁻¹ and the rent 3.4014 eV — exactly KE₁/4.',
            'Now, price the squeeze: at Δx = a0/2 the rent quadruples to 13.6057 eV, the full Bohr ground-orbit kinetic energy — the collapse costs the cheapest real state\u2019s energy and buys nothing.',
            'Hence the classical collapse spiral is unaffordable under quantum bookkeeping: a readout fee, not a state option — an estimate one ×4 rung below the exact KE, with the exact ladder waiting in ch.2.',
          ],
          answer: 'the budget prices confinement: 3.4014 eV at a0 (exactly KE₁/4), 13.6057 eV at a0/2 — the collapse is unaffordable; an honest estimate',
        },
        {
          q: 'The Jonsson (1961) and Tonomura (1989) experiments: state what each contributed, and what the single-electron buildup teaches about the two ledgers.',
          solution: [
            'Sol. Split the two experiments and their common lesson.',
            'Take Jonsson first: in 1961 he made a true two-slit interference experiment with electrons work — slits fine enough for the electron\u2019s short wavelength, and the fringes confirmed the wave book directly.',
            'Now, Tonomura: in 1989 the experiment ran with electrons passing essentially one at a time, each landing recorded as one whole dot — and the dots accumulated into the same fringes.',
            'Now, the lesson: each landing prints the particle book, the accumulation prints the wave book at Δy = λL/d — a law about likelihoods, not a smear of any electron.',
            'Hence the buildup is complementarity made visible in time: one book prints the arrivals, the other their statistics, and Born\u2019s rule converts between them.',
          ],
          answer: 'Jonsson 1961: the first true electron double-slit fringes; Tonomura 1989: the single-electron buildup — whole dots, fringe statistics, no smear',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'Compton\u2019s 1923 result is the proof of the photon\u2019s momentum book. In plain prose, state what the experiment measured and why the wave book alone cannot explain it; say where the full arithmetic lives, and do not invent numbers.',
          solution: [
            'Sol. Split the measurement from the two-book verdict.',
            'Take the measurement: X-rays scattered off nearly free electrons emerge with a wavelength shift that grows with the scattering angle — scattered light is reddened by the collision itself.',
            'Now, the wave book\u2019s failure: a classical wave would redistribute energy smoothly and could not produce a sharp, angle-dependent shift tied to single collisions.',
            'Now, the particle book\u2019s success: the photon arrives with p = h/λ, hands momentum to the electron, and both books conserve — the shift follows.',
            'Hence the momentum ledger became experimental fact; the full Compton arithmetic is the physics shelf\u2019s planned X-ray book\u2019s craft, borrowed here as a verdict only.',
          ],
          answer: 'an angle-dependent wavelength shift in scattered X-rays, explainable only by photon momentum p = h/λ; the arithmetic lives in the physics shelf\u2019s planned X-ray book',
        },
        {
          q: 'The quarter-identification, from the algebra side: starting only from the orbit\u2019s link m v₁ a0 = ħ and the budget\u2019s Δp = ħ/(2a0), show why the uncertainty estimate must land exactly a factor of four below the orbit\u2019s kinetic energy — and state what this factor buys the honest estimator.',
          solution: [
            'Sol. Split: write both momenta over the atomic room, then compare the energies.',
            'Take the orbit\u2019s momentum: m v₁ a0 = ħ gives p₁ = ħ/a0 — a full ħ over the room.',
            'Now, the budget\u2019s momentum: Δp = ħ/(2a0) — half a ħ over the same room.',
            'Now, the energies: KE runs as p²/2m, so the ratio is (Δp/p₁)² = (½)² = 1/4 — the floor is exactly one quarter of KE₁: 4 × 3.4014 = 13.6057 eV = R∞hc.',
            'Hence the factor buys honesty: the estimator knows the estimate stands one ×4 rung below the exact answer, because the budget prices half the action the orbit spends.',
          ],
          answer: 'p₁ = ħ/a0 against Δp = ħ/(2a0): momenta differ by ½, energies (as p²/2m) by ¼ — the estimate is exactly KE₁/4',
        },
      ] },
    ] },

    { kind: 'formula', name: 'Photon energy ledger', latex: 'E = h\\nu = \\dfrac{hc}{\\lambda}', note: 'the crisis register\u2019s ground; at 500 nm: 2.4797 eV (hc = 1239.841984 eV·nm)' },
    { kind: 'formula', name: 'Photon momentum ledger', latex: 'p = \\dfrac{h}{\\lambda} = \\dfrac{E}{c}', note: 'Compton\u2019s 1923 proof; at 500 nm: 1.3252×10⁻²⁷ kg m s⁻¹, tied to E by E = pc' },
    { kind: 'formula', name: 'Born rule (probability density)', latex: 'P = |\\psi|^2', note: 'square the amplitude, read a density: the chance of finding the particle in a region is |ψ|² times the region\u2019s size — the chemist\u2019s electron-density map' },
    { kind: 'formula', name: 'Uncertainty principle', latex: '\\Delta x\\, \\Delta p \\ge \\dfrac{\\hbar}{2}', note: 'the readout budget, ħ = 1.054571817×10⁻³⁴ J s; sharpness in one book blurs the other' },
    { kind: 'formula', name: 'Confinement KE floor', latex: 'KE \\ge \\dfrac{\\hbar^2}{8\\,m\\,(\\Delta x)^2}', note: 'the rent: at Δx = a0 the floor is 3.4014 eV = KE₁/4 exactly; 4 × 3.4014 = 13.6057 eV = R∞hc' },
  ],
}
