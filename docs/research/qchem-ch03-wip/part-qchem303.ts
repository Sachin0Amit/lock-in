import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat L — lesson 3.3 'The Oscillator-and-Rotor'
 * Quantum Chemistry ch.3 'The Schrodinger Craft and the Model Systems'
 * (EXAM-GAP LANE RUN 40, rotation slot 10; seat brief spec-qchemL.md).
 *
 * Register: HCl/DCl ONLY. Ch.2 of this book already told the CO
 * oscillator/rotor register — no CO number is re-priced here. Every
 * arithmetic fact below is pinned in spec-qchemL.md and recomputed by
 * the engine v-qchem303.ts (ENGINE WINS OVER PROSE; where the spec
 * pins a display string at the master pin_check tolerance — k, A0,
 * theta_vib, E_0, D_e model/actual — the engine declares the band).
 * Exam ground: GATE CY 2026 'Structure' lines (harmonic and anharmonic
 * potentials; Hermite polynomials; rigid rotor) re-verified at pin
 * time; CSIR-NET chemical sciences; NIST CODATA-2018; the Herzberg /
 * CCCBDB HCl spectroscopic register. STUDY-NEVER-REPRODUCE: every
 * figure, derivation, quiz item and exercise is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat L palette + font (the vivid census — 13 hexes, no blue/indigo) */
/* ------------------------------------------------------------------ */
const cL = {
  ink: '#166534', // primary text — deep green ink
  mid: '#0f766e', // secondary text — teal ink
  green: '#16a34a', // structure strokes, ladder rungs
  lime: '#65a30d', // the harmonic comparator
  teal: '#0d9488', // parabolas, wavefunctions
  amber: '#d97706', // connectors, ticks, key values
  orange: '#ea580c', // highlights, arrows, the swing
  red: '#dc2626', // honesty marks, the frozen register
  amberPale: '#fef3c7', // panel fills
  orangePale: '#ffedd5', // the shortfall band, the swing fill
  gold: '#fcd34d', // bright fills
  tealPale: '#5eead4', // bright fills
  white: '#ffffff',
}
const fL = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const rL = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* seat L SVG helpers (plain text only — no $, no ^, no backslash;     */
/* minus is U+2212, superscripts are Unicode)                          */
/* ------------------------------------------------------------------ */
const qchemLTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = cL.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${cL.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rL(x)}" y="${rL(y)}" font-family="${fL}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemLLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cL.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rL(x1)}" y1="${rL(y1)}" x2="${rL(x2)}" y2="${rL(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemLDot = (x: number, y: number, color = cL.ink, r = 3.5): string =>
  `<circle cx="${rL(x)}" cy="${rL(y)}" r="${r}" fill="${color}"/>`

const qchemLRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${rL(x)}" y="${rL(y)}" width="${rL(w)}" height="${rL(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="4"/>`

const qchemLArrow = (x1: number, y1: number, x2: number, y2: number, color = cL.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemLLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rL(x2)},${rL(y2)} ${rL(bx + px * 4.5)},${rL(by + py * 4.5)} ${rL(bx - px * 4.5)},${rL(by - py * 4.5)}" fill="${color}"/>`
}

const qchemLArrow2 = (x1: number, y1: number, x2: number, y2: number, color = cL.amber, w = 2.2): string =>
  qchemLArrow(x1, y1, x2, y2, color, w) + qchemLArrow(x2, y2, x1, y1, color, w)

const qchemLSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the harmonic craft: parabola + equally-spaced ladder + ZPE floor */
const qchemLFig1 = (): string => {
  const p: string[] = []
  const xq = (q: number): number => 330 + q * 115
  const yV = (V: number): number => 390 - 62 * V
  // the parabola
  let d = ''
  for (let q = -2.3; q <= 2.3001; q += 0.04) {
    d += (d === '' ? 'M ' : 'L ') + rL(xq(q)) + ' ' + rL(yV(q * q))
  }
  p.push(`<path d="${d}" fill="none" stroke="${cL.teal}" stroke-width="2.4"/>`)
  // the ladder: rungs v = 0..4, dotted left extensions to the label column
  const lv: Array<[number, string]> = [[0.5, 'v = 0'], [1.5, 'v = 1'], [2.5, 'v = 2'], [3.5, 'v = 3'], [4.5, 'v = 4']]
  for (const [V, lab] of lv) {
    const y = yV(V)
    const xl = xq(-Math.sqrt(V)), xr = xq(Math.sqrt(V))
    p.push(qchemLLine(xl, y, xr, y, V === 0.5 ? cL.amber : cL.green, V === 0.5 ? 2.6 : 2))
    p.push(qchemLLine(78, y, xl, y, V === 0.5 ? cL.amber : cL.mid, 1, '2 3'))
    p.push(qchemLDot(xl, y, V === 0.5 ? cL.amber : cL.green, 3))
    p.push(qchemLDot(xr, y, V === 0.5 ? cL.amber : cL.green, 3))
    p.push(qchemLTxt(70, y + 4, lab, 11.5, cL.ink, 'end'))
  }
  // wavefunction sketches: psi0 hump, psi1 antisymmetric pair
  const a0 = xq(-Math.sqrt(0.5)), b0 = xq(Math.sqrt(0.5)), y0 = yV(0.5)
  p.push(`<path d="M ${rL(a0)} ${rL(y0)} Q ${rL((a0 + b0) / 2)} ${rL(y0 - 30)} ${rL(b0)} ${rL(y0)}" fill="none" stroke="${cL.teal}" stroke-width="1.6"/>`)
  const a1 = xq(-Math.sqrt(1.5)), b1 = xq(Math.sqrt(1.5)), y1 = yV(1.5), m1 = (a1 + b1) / 2
  p.push(`<path d="M ${rL(a1)} ${rL(y1)} Q ${rL((a1 + m1) / 2)} ${rL(y1 + 22)} ${rL(m1)} ${rL(y1)} Q ${rL((m1 + b1) / 2)} ${rL(y1 - 22)} ${rL(b1)} ${rL(y1)}" fill="none" stroke="${cL.teal}" stroke-width="1.6"/>`)
  // the hbar-omega spacing bracket on the open right side
  p.push(qchemLArrow2(560, yV(0.5), 560, yV(1.5), cL.amber, 2.2))
  p.push(qchemLTxt(560, yV(1.5) - 12, 'ħω = 0.370831 eV', 11, cL.amber, 'middle', '700'))
  // the ZPE floor callout
  p.push(qchemLTxt(112, yV(0.5) + 18, 'the ZPE floor: ½ħω = 0.185416 eV', 11, cL.amber, 'start', '700'))
  p.push(qchemLTxt(430, 400, 'the classical minimum: V = 0', 11, cL.mid, 'start'))
  // titles + notes
  p.push(qchemLTxt(320, 26, 'The harmonic craft: one parabola, one equally-spaced ladder', 13.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 50, 'ψv = N · Hv(ξ) · exp(−ξ²/2) — the Hermite polynomials force the ladder', 12, cL.mid))
  p.push(qchemLTxt(320, 418, 'every gap costs the same ħω = 0.370831 eV (ν̃e = 2990.955 cm⁻¹)', 12, cL.ink))
  p.push(qchemLTxt(320, 438, 'the floor at ½ħω = 0.185416 eV = 17.89 kJ/mol never empties', 12, cL.amber, 'middle', '700'))
  return qchemLSvg(640, 452, 'The harmonic parabola with its equally-spaced vibrational ladder and the zero-point floor', p.join(''))
}

/* Fig 2 — the amplitude of v = 0 on the parabola, with the bond-length ratio bar */
const qchemLFigAmp = (): string => {
  const p: string[] = []
  const s = 7.2 // px per pm
  const xc = 320
  const xpm = (pm: number): number => xc + pm * s
  const yV = (V: number): number => 210 - 180 * V // V in units of hbar-omega
  // the parabola: V = x²/(2A²) with A = 10.7272 pm (geometry only)
  const A = 10.7272
  let d = ''
  for (let x = -14.8; x <= 14.8001; x += 0.2) {
    const V = (x * x) / (2 * A * A)
    d += (d === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yV(V))
  }
  p.push(`<path d="${d}" fill="none" stroke="${cL.teal}" stroke-width="2.4"/>`)
  // the ZPE chord between the classical turning points
  const yz = yV(0.5), xl = xpm(-A), xr = xpm(A)
  p.push(qchemLLine(xl, yz, xr, yz, cL.amber, 2.6))
  p.push(qchemLDot(xl, yz, cL.amber, 4))
  p.push(qchemLDot(xr, yz, cL.amber, 4))
  p.push(qchemLLine(xl, yz, xl, 224, cL.amber, 1, '2 3'))
  p.push(qchemLLine(xr, yz, xr, 224, cL.amber, 1, '2 3'))
  p.push(qchemLTxt(xl, 238, '−A = −10.72 pm', 11, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(xr, 238, '+A = +10.72 pm', 11, cL.amber, 'middle', '700'))
  // the equilibrium line
  p.push(qchemLLine(xc, yV(0), xc, 92, cL.mid, 1.4, '4 3'))
  p.push(qchemLTxt(xc, 84, 'x = 0 (equilibrium)', 11, cL.mid))
  p.push(qchemLTxt(xc, 64, 'the chord sits one half-quantum above the minimum: ½ħω = 0.185416 eV', 12, cL.ink))
  // the ratio bar: bond vs swing, ONE scale
  const bx = 120, bw = 400, by = 272, bh = 20
  const swingW = (2 * 10.72 / 127.46) * bw
  p.push(qchemLRect(bx, by, bw, bh, cL.tealPale, cL.mid, 1.6))
  p.push(qchemLRect(xc - swingW / 2, by, swingW, bh, cL.orange, cL.orange, 1.2))
  p.push(qchemLTxt(xc, by - 8, 'the bond, to scale: r0 = 127.46 pm', 11.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(xc, by + bh + 18, 'the orange band is the v = 0 swing: ±10.72 pm — 8.4 % of the bond at each end', 11.5, cL.orange, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The amplitude of v = 0: how far a real bond actually swings', 13.5, cL.ink, 'middle', '700'))
  return qchemLSvg(640, 316, 'The v = 0 classical amplitude on the parabola compared with the HCl bond length', p.join(''))
}

/* Fig 3 — Morse vs harmonic: the honest dissociation shortfall */
const qchemLFig2 = (): string => {
  const p: string[] = []
  const xc = 190, spm = 2.2
  const xpm = (pm: number): number => xc + pm * spm
  const yE = (E: number): number => 420 - 62 * E // E in eV
  const k_N = 517.0, De = 5.25, a_pm = 0.017530 // Morse geometry (labels stay pinned)
  const Eh_eV = (x: number): number => 0.5 * k_N * (x * 1e-12) ** 2 / 1.602176634e-19
  const VM_eV = (x: number): number => De * (1 - Math.exp(-a_pm * x)) ** 2
  // harmonic parabola
  let dh = ''
  for (let x = -60; x <= 60.01; x += 1.5) {
    dh += (dh === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yE(Eh_eV(x)))
  }
  p.push(`<path d="${dh}" fill="none" stroke="${cL.lime}" stroke-width="2" stroke-dasharray="7 4"/>`)
  // Morse curve
  let dm = ''
  for (let x = -28; x <= 185.01; x += 2.5) {
    dm += (dm === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yE(VM_eV(x)))
  }
  p.push(`<path d="${dm}" fill="none" stroke="${cL.red}" stroke-width="2.6"/>`)
  // asymptotes: the Morse ceiling and the measured well depth
  p.push(qchemLLine(xpm(0), yE(De), 600, yE(De), cL.amber, 1.8, '7 4'))
  p.push(qchemLTxt(598, yE(De) - 8, 'D-e(model) = 5.250 eV — the Morse ceiling', 11, cL.amber, 'end', '700'))
  p.push(qchemLLine(xpm(0), yE(4.618), 600, yE(4.618), cL.red, 1.8))
  p.push(qchemLTxt(598, yE(4.618) + 16, 'measured D-e = 4.618 eV', 11, cL.red, 'end', '700'))
  p.push(qchemLRect(560, yE(De), 40, yE(4.618) - yE(De), cL.orangePale, cL.orange, 1.2))
  p.push(qchemLTxt(632, yE(De) - 26, 'the honest shortfall ≈ 0.63 eV', 10.5, cL.orange, 'end', '700'))
  // rungs: harmonic equal steps (lime) vs Morse contracting steps (red)
  const Ehv = [0.185416, 0.556247, 0.927078]
  for (const E of Ehv) {
    const xh = Math.sqrt(E / 1.61353e-3)
    p.push(qchemLLine(xpm(-xh), yE(E), xpm(xh), yE(E), cL.lime, 1.8))
  }
  for (let v = 0; v <= 5; v++) {
    const EeV = ((v + 0.5) * 2990.955 - (v + 0.5) * (v + 0.5) * 52.82) / 8065.544
    const f = Math.sqrt(EeV / De)
    const xR = -Math.log(1 - f) / a_pm
    const xL = Math.log(1 + f) / a_pm
    p.push(qchemLLine(xpm(xL), yE(EeV), xpm(xR), yE(EeV), cL.red, 1.8))
  }
  p.push(qchemLTxt(300, yE(0.927078) - 10, 'harmonic rungs: equal ħω steps', 11, cL.lime, 'middle', '700'))
  p.push(qchemLTxt(470, yE(1.841354) - 10, 'Morse rungs: contracting by 105.64 cm⁻¹ per rung', 11, cL.red, 'middle', '700'))
  // the shared ground rung + ZPE note
  p.push(qchemLTxt(96, yE(0.183777) - 8, 'v = 0 — the ZPE floor', 10.5, cL.ink, 'start', '700'))
  // axes
  p.push(qchemLArrow(60, 420, 60, 56, cL.mid, 1.8))
  p.push(qchemLTxt(60, 46, 'E (eV)', 11.5, cL.mid, 'middle', '700'))
  for (const E of [1, 2, 3, 4, 5]) {
    p.push(qchemLLine(54, yE(E), 60, yE(E), cL.mid, 1.4))
    p.push(qchemLTxt(48, yE(E) + 4, String(E), 10, cL.mid, 'end'))
  }
  p.push(qchemLLine(60, 420, 600, 420, cL.mid, 1.4, '3 3'))
  p.push(qchemLTxt(320, 440, 'stretch from equilibrium (pm)', 11, cL.mid))
  p.push(qchemLTxt(96, 440, 'compression ←', 10.5, cL.mid, 'start'))
  p.push(qchemLTxt(320, 26, 'The Morse honesty: the parabola lies about dissociation', 13.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 460, 'one curvature at the bottom (k = 517.0 N/m) — two very different fates at stretch', 12, cL.ink))
  return qchemLSvg(640, 474, 'Morse curve against the harmonic parabola with the dissociation-energy shortfall marked', p.join(''))
}

/* Fig 4 — the rigid rotor: the J ladder and its equally-spaced far-IR comb */
const qchemLFig3 = (): string => {
  const p: string[] = []
  const Bv = 10.5934
  const yJ = (E: number): number => 410 - E * 0.95
  // the J ladder
  for (let J = 0; J <= 5; J++) {
    const E = Bv * J * (J + 1)
    p.push(qchemLLine(90, yJ(E), 300, yJ(E), cL.green, 2.2))
    p.push(qchemLTxt(80, yJ(E) + 4, `J = ${J}`, 11.5, cL.ink, 'end'))
  }
  p.push(qchemLTxt(195, 76, 'E(J) = B̃ J(J+1), B̃ = 10.5934 cm⁻¹', 12, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(195, 100, 'gaps grow: 21.19, 42.37, 63.56, 84.75 cm⁻¹', 11, cL.mid))
  p.push(qchemLTxt(195, 438, 'J = 5 tops out at 317.8 cm⁻¹', 10.5, cL.mid))
  // the comb: lines at 2B(J+1)
  const lines = [2, 4, 6, 8, 10].map((m) => Bv * m)
  const lams = ['472.0 μm', '236.0 μm', '157.3 μm', '118.0 μm', '94.4 μm']
  const trans = ['0→1', '1→2', '2→3', '3→4', '4→5']
  const xw = (w: number): number => 370 + w * 2.18
  p.push(qchemLLine(370, 430, 612, 430, cL.mid, 1.6))
  p.push(qchemLTxt(490, 466, 'line wavenumber (cm⁻¹)', 10.5, cL.mid))
  for (let i = 0; i < lines.length; i++) {
    const x = xw(lines[i])
    p.push(qchemLLine(x, 430, x, 400, cL.amber, 3))
    p.push(qchemLTxt(x, 392, trans[i], 10.5, cL.ink))
    p.push(qchemLTxt(x, 448, lams[i], 10, cL.amber, 'middle', '700'))
  }
  p.push(qchemLArrow2(xw(lines[0]), 372, xw(lines[1]), 372, cL.amber, 2))
  p.push(qchemLTxt((xw(lines[0]) + xw(lines[1])) / 2, 362, '2B̃ = 21.1868 cm⁻¹', 10.5, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(490, 336, 'the far-IR comb: equal 2B̃ steps', 12, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The rigid rotor: the J ladder folds into the 2B̃ comb', 13.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 486, '472.0 μm = 635 GHz and 236.0 μm = 1270 GHz — the 2:1 wavelength rhythm', 12, cL.ink))
  return qchemLSvg(640, 504, 'The rigid-rotor energy ladder and the equally-spaced rotational line comb', p.join(''))
}

/* Fig 5 — hot rotor, frozen spring: the two population panels at 300 K */
const qchemLFig4 = (): string => {
  const p: string[] = []
  const pops = [1.0, 2.71, 3.686, 3.805, 3.258, 2.396, 1.539, 0.872, 0.438]
  const base = 340, H = 180
  // left panel: the rotor census
  p.push(qchemLLine(50, base, 300, base, cL.ink, 1.6))
  p.push(qchemLLine(50, base, 50, 110, cL.ink, 1.4))
  for (let J = 0; J <= 8; J++) {
    const bh = (pops[J] / 3.805) * H
    const cx = 65 + J * 27
    p.push(qchemLRect(cx - 9, base - bh, 18, bh, J === 3 ? cL.amber : cL.teal, J === 3 ? cL.amber : cL.teal, 1.2))
    p.push(qchemLTxt(cx, base + 16, String(J), 10, cL.mid))
  }
  p.push(qchemLTxt(146, base - H - 10, '3.805 — the peak', 10.5, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(175, 56, 'the rotor is HOT: Jmax = 3 at 300 K', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(175, 76, 'pop(J) = (2J+1)·exp(−θrot·J(J+1)/T), θrot = 15.24 K', 11, cL.mid))
  p.push(qchemLTxt(64, 225, 'relative population', 10.5, cL.mid, 'middle', '700'))
  // right panel: the frozen spring
  p.push(qchemLLine(360, base, 600, base, cL.ink, 1.6))
  p.push(qchemLRect(400, base - H, 70, H, cL.tealPale, cL.teal, 1.6))
  p.push(qchemLRect(510, base - 2, 70, 2, cL.red, cL.red, 1))
  p.push(qchemLArrow(545, 300, 545, base - 4, cL.red, 2))
  p.push(qchemLTxt(545, 292, 'v ≥ 1: 5.893 × 10⁻⁷', 11, cL.red, 'middle', '700'))
  p.push(qchemLTxt(435, base - H - 10, 'v = 0: 99.99994 %', 11, cL.teal, 'middle', '700'))
  p.push(qchemLTxt(480, 56, 'the spring is FROZEN: θvib = 4303.7 K', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(480, 76, 'exp(−ħω/kT) with ħω/kT = 14.344', 11, cL.mid))
  p.push(qchemLTxt(480, 360, 'v census at 300 K', 10.5, cL.mid))
  // divider + the temperature ladder strip
  p.push(qchemLLine(330, 100, 330, base, cL.mid, 1.2, '4 4'))
  p.push(qchemLTxt(320, 400, 'one temperature ladder decides both censuses', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 422, 'θrot = 15.24 K  «  300 K  «  θvib = 4303.7 K', 12.5, cL.amber, 'middle', '700'))
  return qchemLSvg(640, 440, 'Population contrast at 300 K: rotational census peaking at J = 3 against the frozen vibrational ladder', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol 1 — the amplitude sketch (E3) */
const qchemLSol1 = (): string => {
  const p: string[] = []
  const s = 7.2, xc = 320
  const xpm = (pm: number): number => xc + pm * s
  const yV = (V: number): number => 190 - 150 * V
  const A = 10.7272
  let d = ''
  for (let x = -14.8; x <= 14.8001; x += 0.2) {
    const V = (x * x) / (2 * A * A)
    d += (d === '' ? 'M ' : 'L ') + rL(xpm(x)) + ' ' + rL(yV(V))
  }
  p.push(`<path d="${d}" fill="none" stroke="${cL.teal}" stroke-width="2.2"/>`)
  const yz = yV(0.5), xl = xpm(-A), xr = xpm(A)
  p.push(qchemLLine(xl, yz, xr, yz, cL.amber, 2.4))
  p.push(qchemLDot(xl, yz, cL.amber, 4))
  p.push(qchemLDot(xr, yz, cL.amber, 4))
  p.push(qchemLLine(xl, yz, xl, 208, cL.amber, 1, '2 3'))
  p.push(qchemLLine(xr, yz, xr, 208, cL.amber, 1, '2 3'))
  p.push(qchemLTxt(xl, 222, '−A = −10.72 pm', 11, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(xr, 222, '+A = +10.72 pm', 11, cL.amber, 'middle', '700'))
  p.push(qchemLLine(xc, yV(0), xc, 96, cL.mid, 1.4, '4 3'))
  p.push(qchemLTxt(xc, 88, 'equilibrium', 10.5, cL.mid))
  p.push(qchemLTxt(320, 26, 'the v = 0 amplitude: the classical turning points of the ground state', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 246, 'the swing is ±10.72 pm — 8.4 % of the bond length r0 = 127.46 pm', 11.5, cL.orange, 'middle', '700'))
  return qchemLSvg(640, 262, 'The v = 0 amplitude sketch: turning points at plus and minus 10.72 picometres', p.join(''))
}

/* Sol 2 — the DCl isotope-shift double comb (E13) */
const qchemLSol2 = (): string => {
  const p: string[] = []
  const xa = (lam: number): number => 50 + lam * 0.55
  const ay = 170
  const hcl: Array<[number, number]> = [[472.0, 40], [236.0, 32], [157.3, 24], [118.0, 18]]
  const dcl: Array<[number, number]> = [[917.6, 40], [458.8, 32], [305.9, 24], [229.4, 18]]
  p.push(qchemLLine(50, ay, 610, ay, cL.ink, 1.6))
  for (const [lam, hh] of hcl) {
    p.push(qchemLLine(xa(lam), ay, xa(lam), ay - hh, cL.green, 3.4))
  }
  for (const [lam, hh] of dcl) {
    p.push(qchemLLine(xa(lam), ay, xa(lam), ay + hh, cL.teal, 3.4))
  }
  p.push(qchemLTxt(xa(472.0), ay - 48, '472.0', 9.5, cL.green, 'middle', '700'))
  p.push(qchemLTxt(xa(236.0), ay - 40, '236.0', 9.5, cL.green, 'middle', '700'))
  p.push(qchemLTxt(xa(917.6), ay + 54, '917.6', 9.5, cL.teal, 'middle', '700'))
  p.push(qchemLTxt(xa(458.8), ay + 46, '458.8', 9.5, cL.teal, 'middle', '700'))
  p.push(qchemLTxt(240, 96, 'HCl — first line 472.0 μm, comb 2B̃ = 21.1868 cm⁻¹', 11.5, cL.green, 'middle', '700'))
  p.push(qchemLTxt(430, 246, 'DCl — first line 917.6 μm, comb 2B̃ = 10.898 cm⁻¹', 11.5, cL.teal, 'middle', '700'))
  p.push(qchemLArrow2(xa(472.0), 60, xa(917.6), 60, cL.amber, 2.2))
  p.push(qchemLTxt((xa(472.0) + xa(917.6)) / 2, 50, '×1.944 — the reduced-mass ratio μ(DCl)/μ(HCl)', 11, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The isotope split: the DCl comb stretched by 1.944 against HCl', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 292, 'wavelength (μm) — HCl teeth up, DCl teeth down', 10.5, cL.mid))
  return qchemLSvg(640, 310, 'Double comb of rotational lines: HCl above the axis, DCl below, stretched by the mass ratio', p.join(''))
}

/* Sol 3 — the J->J+1 line census strip (E8) */
const qchemLSol3 = (): string => {
  const p: string[] = []
  const xw = (w: number): number => 60 + w * 5.68
  const ay = 150
  const lines = [21.1868, 42.3736, 63.5604, 84.7472]
  const lams = ['472.0 μm', '236.0 μm', '157.3 μm', '118.0 μm']
  const trans = ['J = 0→1', 'J = 1→2', 'J = 2→3', 'J = 3→4']
  p.push(qchemLLine(60, ay, 600, ay, cL.ink, 1.6))
  for (let i = 0; i < lines.length; i++) {
    p.push(qchemLLine(xw(lines[i]), ay, xw(lines[i]), ay - 44, cL.amber, 3.4))
    p.push(qchemLTxt(xw(lines[i]), ay - 54, trans[i], 10.5, cL.ink))
    p.push(qchemLTxt(xw(lines[i]), ay - 70, lams[i], 10.5, cL.amber, 'middle', '700'))
  }
  p.push(qchemLArrow2(xw(lines[0]), ay + 16, xw(lines[1]), ay + 16, cL.amber, 2))
  p.push(qchemLTxt((xw(lines[0]) + xw(lines[1])) / 2, ay + 32, '2B̃ = 21.1868 cm⁻¹ every step', 10.5, cL.amber, 'middle', '700'))
  p.push(qchemLTxt(320, 26, 'The J→J+1 line census, equally spaced in wavenumber', 12.5, cL.ink, 'middle', '700'))
  p.push(qchemLTxt(320, 218, 'the equal-step rhythm: 472.0 → 236.0 → 157.3 → 118.0 μm', 11.5, cL.ink))
  p.push(qchemLTxt(320, 238, 'wavenumber (cm⁻¹)', 10.5, cL.mid))
  return qchemLSvg(640, 252, 'Four equally spaced rotational lines with their transitions and wavelengths', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

const qchemLFigSolRT = (): string =>
  qchemLSvg(680, 220, 'One microwave line to one bond length', [
    qchemLRect(30, 40, 150, 130, cL.amberPale, cL.teal, 1.6),
    qchemLTxt(105, 68, 'measured line', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(105, 92, '21.1868 cm\u207b\u00b9', 12.5, cL.orange, 'middle'),
    qchemLTxt(105, 118, '2B\u0303 \u2192 B\u0303 = 10.5934', 11.5, cL.mid, 'middle'),
    qchemLArrow(185, 105, 255, 105, cL.amber),
    qchemLRect(262, 40, 150, 130, cL.orangePale, cL.teal, 1.6),
    qchemLTxt(337, 68, 'inertia', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(337, 92, 'I = h/8\u03c0\u00b2cB\u0303', 12.5, cL.mid, 'middle'),
    qchemLTxt(337, 118, '2.6425\u00d710\u207b\u2074\u2077 kg m\u00b2', 11.5, cL.mid, 'middle'),
    qchemLArrow(417, 105, 487, 105, cL.amber),
    qchemLRect(494, 40, 156, 130, cL.amberPale, cL.teal, 1.6),
    qchemLTxt(572, 68, 'geometry', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(572, 92, 'r\u2080 = \u221a(I/\u03bc)', 12.5, cL.mid, 'middle'),
    qchemLTxt(572, 118, '1.2746 \u00c5', 13, cL.orange, 'middle', 'bold'),
    qchemLLine(30, 190, 650, 190, cL.tealPale, 1.2),
    qchemLTxt(340, 210, 'the round trip: spectroscopy is the chemist\u2019s ruler', 11.5, cL.teal, 'middle'),
  ])

const qchemLFigSolAmp = (): string =>
  qchemLSvg(680, 260, 'The v = 0 classical turning amplitude', [
    qchemLLine(80, 210, 620, 210, cL.ink, 2.2),
    qchemLLine(80, 210, 80, 40, cL.ink, 2.2),
    qchemLLine(80, 210, 350, 60, cL.teal, 2.6),
    qchemLLine(350, 210, 80, 60, cL.teal, 2.6),
    qchemLLine(215, 210, 215, 48, cL.amber, 1.8, '6 4'),
    qchemLDot(215, 210, cL.orange, 4.5),
    qchemLDot(138, 135, cL.orange, 4.5),
    qchemLDot(292, 135, cL.orange, 4.5),
    qchemLLine(138, 135, 292, 135, cL.amber, 1.6, '4 3'),
    qchemLTxt(215, 232, 'bond length r\u2080 (well bottom)', 11.5, cL.mid, 'middle'),
    qchemLTxt(150, 120, '\u221210.72 pm', 11.5, cL.orange),
    qchemLTxt(300, 120, '+10.72 pm', 11.5, cL.orange),
    qchemLTxt(380, 90, 'v = 0 energy floor', 12, cL.ink, 'start', 'bold'),
    qchemLTxt(380, 110, '0.185416 eV above the bottom', 11.5, cL.mid, 'start'),
    qchemLTxt(380, 130, 'read as geometry: A = \u221a(2E\u2080/k) = 10.72 pm', 11.5, cL.mid, 'start'),
    qchemLTxt(340, 250, 'the same floor as a length \u2014 the wave swings a tenth of an \u00e5ngstr\u00f6m', 11.5, cL.teal, 'middle'),
  ])

const qchemLFigSolContrast = (): string =>
  qchemLSvg(680, 250, 'Hot rotor, frozen spring at 300 K', [
    qchemLRect(40, 50, 290, 150, cL.amberPale, cL.teal, 1.6),
    qchemLRect(350, 50, 290, 150, cL.orangePale, cL.teal, 1.6),
    qchemLTxt(185, 76, 'ROTATION \u2014 hot', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(185, 96, '\u03b8_rot = 15.24 K', 12, cL.mid, 'middle'),
    qchemLLine(80, 180, 290, 180, cL.ink, 1.8),
    qchemLLine(80, 168, 80, 180, cL.ink, 1.8), qchemLLine(150, 158, 150, 180, cL.ink, 1.8),
    qchemLLine(220, 146, 220, 180, cL.ink, 1.8), qchemLLine(290, 128, 290, 180, cL.ink, 1.8),
    qchemLTxt(80, 196, 'J=0', 10.5, cL.mid, 'middle'), qchemLTxt(150, 196, '1', 10.5, cL.mid, 'middle'),
    qchemLTxt(220, 196, '2', 10.5, cL.mid, 'middle'), qchemLTxt(290, 196, '3', 10.5, cL.orange, 'middle', 'bold'),
    qchemLTxt(185, 222, 'population peaks at J = 3', 11.5, cL.teal, 'middle'),
    qchemLTxt(495, 76, 'VIBRATION \u2014 frozen', 12.5, cL.ink, 'middle', 'bold'),
    qchemLTxt(495, 96, '\u03b8_vib = 4303.7 K', 12, cL.mid, 'middle'),
    qchemLLine(390, 180, 600, 180, cL.ink, 1.8),
    qchemLLine(390, 120, 390, 180, cL.teal, 1.8),
    qchemLDot(390, 180, cL.orange, 5),
    qchemLTxt(404, 140, 'v = 0 owns the register', 11.5, cL.mid, 'start'),
    qchemLTxt(404, 158, 'v \u2265 1 share: 5.893\u00d710\u207b\u2077', 11.5, cL.orange, 'start', 'bold'),
    qchemLTxt(495, 222, 'the floor is unrefundable at 300 K', 11.5, cL.teal, 'middle'),
    qchemLTxt(340, 244, 'one bond, two thermometers: 15.24 K against 4303.7 K', 11.5, cL.teal, 'middle'),
  ])

export const lessonQchemL: Lesson = {
  id: 'qchem-oscillator-and-rotor',
  number: '3.3',
  title: 'The Oscillator-and-Rotor',
  prerequisites: ['qchem-the-box-solved', 'qchem-uncertainty-applied'],
  concepts: [
    'harmonic oscillator',
    'Hermite polynomials',
    'zero-point energy',
    'Morse potential',
    'anharmonicity',
    'rigid rotor',
    'rotational constant',
    'isotope shift',
  ],
  objectives: [
    'Solve the harmonic TISE by the Hermite craft and state where quantization enters: $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$ rungs with a zero-point floor no vibrational state can empty.',
    'Run the HCl register end-to-end: reduced mass 0.97959 u, ħω = 0.370831 eV, ZPE 17.89 kJ/mol, force constant 517.0 N/m and the 10.72 pm ground-state amplitude.',
    'Apply the anharmonic Morse register: the 2885.31 cm⁻¹ fundamental sitting below ħω, the contracting E_v ladder and the dissociation honesty (model 5.250 eV against measured 4.618 eV).',
    'Price the rigid rotor: moment of inertia, B̃ = 10.5934 cm⁻¹, the J(J+1) ladder, the 472.0 and 236.0 μm lines, and the round-trip bond length 1.2746 Å.',
    'Run the population and isotope censuses: J_max = 3 at 300 K against a v ≥ 1 fraction of 5.893 × 10⁻⁷, and the DCl split (B̃ 5.4490, ω̃ 2145.12 cm⁻¹) by the sqrt-mu law.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'hcl-spectroscopic-register', 'herzberg-handbook'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'para', text: 'Lessons 3.1 and 3.2 solved potentials made of flat walls: the infinite box, the applied craft, the uncertainty register. The bond between two atoms is not made of walls. Stretch it a little and it pulls back with the same Hooke-law restorative force that prices a laboratory spring; compress it a little and it pushes back. Near the bottom of its well, every chemical bond is a parabola: $V(x) = \\tfrac{1}{2}kx^2$, with $x$ the stretch from equilibrium and $k$ the force constant, the bond\u2019s stiffness in newtons per metre. The time-independent Schr\u00f6dinger equation for this potential is the first of the chapter whose potential is neither zero nor a constant \u2014 and it is the one that prices every vibration a chemist ever runs, from an HCl stretch at 2990.955 cm⁻¹ to the softest modes of a protein backbone.' },
    { kind: 'para', text: 'This lesson rides one molecule the whole way: hydrogen chloride, the diatomic whose spectroscopic register is pinned to the digit. The plan is a round trip. First the harmonic craft itself \u2014 the parabola solved by the Hermite polynomials, the equally-spaced ladder, the zero-point floor. Then the register: what 2990.955 cm⁻¹ buys in electron-volts, kilojoules, newtons per metre and picometres. Then the Morse honesty \u2014 what the parabola lies about, and by exactly how much. Then the rotor: the same molecule spun, the $J(J+1)$ ladder, and the far-infrared comb that measures bond lengths. Then the two censuses that make the register physical \u2014 a rotor hot at 300 K while its spring sits frozen \u2014 and finally the isotope split, where swapping hydrogen for deuterium moves every number by a law worth one full mark on every paper that asks it.' },

    /* ---------- §1 the harmonic craft ---------- */
    { kind: 'heading', text: 'The Harmonic Craft' },
    { kind: 'para', text: 'Write the time-independent equation for the parabola and look at what it demands: $-\\tfrac{\\hbar^2}{2\\mu}\\tfrac{d^2\\psi}{dx^2} + \\tfrac{1}{2}kx^2\\psi = E\\psi$. Neither term is trivial \u2014 the kinetic part wants curvature, the potential part wants decay \u2014 and no sine wave survives. The craft that solves it is a three-move recipe. Move one: scale the coordinate to $\\xi = \\sqrt{\\mu\\omega/\\hbar}\\,x$, where $\\omega = \\sqrt{k/\\mu}$ is the classical angular frequency of the spring, so the equation sheds every unit. Move two: read the behavior at large stretch, where only $\\psi \\sim e^{-\\xi^2/2}$ can survive, and factor that envelope out. Move three: expand the remainder as a power series and let the equation dictate how the coefficients relate \u2014 a recursion. The recursion\u2019s polynomial solutions are the Hermite polynomials $H_v(\\xi)$, and the moment the student meets them here is the moment the GATE CY syllabus prices verbatim: \u201charmonic oscillator: harmonic and anharmonic potentials; hermite polynomials.\u201d' },
    { kind: 'para', text: 'The termination of that series is where quantization lives, and it is worth watching the mechanism once more because it repeats across this whole chapter. Left alone, the series grows like $e^{+\\xi^2}$ and cancels the decay we factored out \u2014 the wavefunction explodes and cannot be normalized. The series terminates into a polynomial only on a discrete set of energies; elsewhere it refuses. That is the entire origin of the vibrational ladder: not an imposed postulate but the normalizability demand closing a recursion. The surviving polynomials are the Hermite family \u2014 $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2 - 2$, and so on \u2014 and their sign changes supply the node census: rung $v$ carries exactly $v$ nodes, the same accounting the box\u2019s sine waves obeyed.' },
    { kind: 'derivation', title: 'The Hermite craft: from the TISE to the ladder', statement: 'Carry the three moves through and show that normalizability alone forces the energies $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$.', steps: [
      { label: 'Scale the equation', explanation: 'Substitute $\\xi = \\sqrt{\\mu\\omega/\\hbar}\\,x$: the TISE becomes $-\\tfrac{d^2\\psi}{d\\xi^2} + \\xi^2\\psi = \\tfrac{2E}{\\hbar\\omega}\\psi$, one dimensionless parameter carrying all the physics.' },
      { label: 'Tame the tails', explanation: 'For large $|\\xi|$ the $\\xi^2\\psi$ term dominates, and the only survivable tail is $e^{-\\xi^2/2}$; write $\\psi = h(\\xi)\\,e^{-\\xi^2/2}$ and hand the equation to $h$.' },
      { label: 'Expand in a series', explanation: 'The equation for $h$ admits a power series whose coefficients obey the Hermite recursion; its polynomial solutions are the Hermite polynomials $H_v$ \u2014 $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2 - 2$.' },
      { label: 'Terminate or explode', explanation: 'An unterminated series behaves as $e^{+\\xi^2}$ and kills normalizability. It terminates only when $2E/\\hbar\\omega$ is an odd positive integer $2v+1$ \u2014 quantization as the price of survival.' },
      { label: 'Read the ladder', explanation: 'Hence $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$ with $v = 0, 1, 2, \\dots$: a half-quantum floor, whole-quantum steps, and $v$ nodes on rung $v$ \u2014 the same node census as the box.' },
    ], result: '$E_v = (v+\\tfrac{1}{2})\\hbar\\omega = (v+\\tfrac{1}{2})hc\\,\\tilde{\\nu}_e$ \u2014 the Hermite-terminated ladder, equally spaced and floored at one half-quantum.' },
    { kind: 'equation', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\hbar\\omega = \\left(v + \\tfrac{1}{2}\\right)hc\\,\\tilde{\\nu}_e \\qquad v = 0, 1, 2, \\dots', note: 'the harmonic ladder: equally spaced, floored at one half-quantum; the GATE CY register prices the Hermite route to it verbatim' },
    { kind: 'para', text: 'Two structural facts fall out, and the rest of this lesson is their consequence. First, the spacing is uniform: every gap is exactly $\\hbar\\omega$, so a harmonic oscillator\u2019s spectrum is a single frequency repeated \u2014 the classical oscillation frequency itself, which is why infrared spectroscopy of a nearly-harmonic bond sees one strong line and its overtones fading fast. Contrast the box ($n^2$, gaps growing) and, ahead in §4, the rotor ($J(J+1)$, gaps growing differently): equal spacing is the harmonic signature, and spotting it is the fastest diagnostic an exam offers. Second, the bottom rung does not touch the minimum: at $v = 0$ the energy is $\\tfrac{1}{2}\\hbar\\omega$, the zero-point energy. A classical spring can stand still at the bottom of its well; a quantum one cannot, because a state pinned at rest would fix both position and momentum at once \u2014 the crime lesson 3.2 already prosecuted. The floor never empties, and in §3 it becomes exactly the bookkeeping that separates $D_0$ from $D_e$.' },
    { kind: 'figure', svg: qchemLFig1(), caption: 'The harmonic craft in one picture: the parabola, the Hermite wavefunctions on rungs v = 0 and v = 1, the equally-spaced ladder at ħω = 0.370831 eV per step, and the zero-point floor at 0.185416 eV that no vibrational state can touch.' },
    { kind: 'callout', tone: 'insight', title: 'Equal spacing is the signature', text: 'Three model systems, three spacings: the box steps as $n^2$, the rotor (§4) as $J(J+1)$, the oscillator in equal $\\hbar\\omega$ steps. When a level list shows one spacing everywhere, the exam wants \u201charmonic\u201d; when the spacings themselves contract rung by rung, §3\u2019s anharmonic honesty has begun. And the floor is not decoration: spectroscopy measures energy differences, so the half-quantum floor hides inside every bookkeeping that touches the bottom of the well \u2014 which is precisely the $D_0$ versus $D_e$ split priced in §3.' },

    /* ---------- §2 HCl on the parabola ---------- */
    { kind: 'heading', text: 'HCl on the Parabola' },
    { kind: 'para', text: 'Now put a real molecule on the parabola. HCl is a two-body vibrating system, and the craft\u2019s first move is the one lesson 3.1 made with the box: reduce the pair to a single effective particle. For two masses vibrating about their shared center of mass, the stretch coordinate obeys a one-body equation with the reduced mass $\\mu = m_1 m_2/(m_1 + m_2)$. With the hydrogen-1 mass $1.00782503223$ u and the chlorine-35 mass $34.968852682$ u, the product-over-sum gives $\\mu = 0.979593$ u \u2014 nearly the hydrogen mass alone, because the denominator is dominated by the heavy chlorine and the light atom does almost all the moving. In kilograms that is $1.62665 \\times 10^{-27}$ kg, and every oscillator and rotor number in this lesson is priced from it. This is also the first exam habit worth locking in: diatomic arithmetic always begins with the reduced mass, never with the bare hydrogen mass.' },
    { kind: 'para', text: 'The spectroscopic register pins the harmonic wavenumber at $\\tilde{\\nu}_e = 2990.955\\ \\mathrm{cm^{-1}}$ (the Herzberg/CCCBDB value), and the conversion is one multiplication: $\\hbar\\omega = hc\\,\\tilde{\\nu}_e = 0.370831$ eV. From that single quantum the parabola hands over everything else. The zero-point floor is half of it: $0.185416$ eV per molecule, which per mole is $17.89$ kJ/mol \u2014 about $7.17$ times $kT$ at 300 K, and anything but a technicality. The force constant follows from the frequency\u2019s definition, $k = \\mu\\omega^2 = 517.0$ N/m: a spring stiff enough that the ground state\u2019s classical amplitude is only $\\pm 10.72$ pm, about $8.4\\%$ of the $127.46$ pm bond length. Small swing, stiff spring, one arithmetic chain \u2014 every number in the harmonic register comes from two masses and one wavenumber.' },
    { kind: 'derivation', title: 'mu first, then everything', statement: 'From the two nuclear masses and the pinned wavenumber, price the reduced mass, the angular frequency, the force constant and the ground-state amplitude of H\u00b3\u2075Cl.', steps: [
      { label: 'Reduced mass', explanation: '$\\mu = \\dfrac{1.00782503223 \\times 34.968852682}{1.00782503223 + 34.968852682}\\ \\mathrm{u} = 0.979593\\ \\mathrm{u} = 1.62665 \\times 10^{-27}\\ \\mathrm{kg}$ \u2014 nearly the light atom, as the product-over-sum structure demands.' },
      { label: 'Angular frequency', explanation: '$\\omega = 2\\pi c\\,\\tilde{\\nu}_e$ with $\\tilde{\\nu}_e = 299095.5\\ \\mathrm{m^{-1}}$ gives $\\omega = 5.634 \\times 10^{14}\\ \\mathrm{rad\\,s^{-1}}$ \u2014 the classical frequency of the bond-spring, read off the infrared.' },
      { label: 'Force constant', explanation: '$k = \\mu\\omega^2 = 1.62665 \\times 10^{-27} \\times (5.634 \\times 10^{14})^2 = 517.0$ N/m \u2014 the bond\u2019s stiffness, the number a force-field inherits.' },
      { label: 'Amplitude', explanation: '$A_0 = \\sqrt{\\hbar/(\\mu\\omega)} = \\sqrt{1.054571817 \\times 10^{-34}/(\\mu\\omega)} = 10.72$ pm \u2014 the classical turning point of the $v = 0$ state, where the kinetic energy runs out.' },
      { label: 'Scale check', explanation: '$A_0/r_0 = 10.72/127.46 = 0.084$: the quantum swing is 8.4% of the bond \u2014 small enough that the parabola is a fair local picture, large enough that §3\u2019s corrections show.' },
    ], result: '$\\mu = 0.979593$ u, $\\omega = 5.634 \\times 10^{14}\\ \\mathrm{rad\\,s^{-1}}$, $k = 517.0$ N/m, $A_0 = 10.72$ pm \u2014 the whole harmonic register from two masses and one wavenumber.' },
    { kind: 'example', title: 'Price the zero-point bill: per molecule, per mole, and against the thermal scale at 300 K.', steps: [
      'Sol. Setup: the floor is $E_0 = \\tfrac{1}{2}\\hbar\\omega = \\tfrac{1}{2} \\times 0.370831 = 0.185416$ eV per molecule.',
      'Now, per mole: $0.185416 \\times 96.485 = 17.89$ kJ/mol \u2014 a substantial bond-energy tribute that no ground state gets back.',
      'Check against the thermal scale: $kT$ at 300 K is $0.025852$ eV, so the floor sits $0.185416/0.025852 = 7.17$ times above it.',
      'So, no room-temperature bath can pay that floor: the vibrational freezing priced in §5 is already visible in one division.',
      'Hence the ZPE is 0.185416 eV = 17.89 kJ/mol \u2248 7.17 kT(300 K) \u2014 real, molecular, and unrefundable.',
    ], answer: 'ZPE = 0.185416 eV = 17.89 kJ/mol \u2248 7.17 kT at 300 K \u2014 the floor is real and unrefundable' },
    { kind: 'figure', svg: qchemLFigSolAmp(), caption: 'The amplitude of v = 0 on the parabola: the ground state\u2019s classical turning points at ±10.72 pm, drawn to scale against the 127.46 pm bond. The quantum swing is 8.4% of the bond at each end \u2014 the honest size of a bond\u2019s tremor.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on the register', text: 'GATE CY asks this material as one-step arithmetic: given $\\tilde{\\nu}_e$, produce $\\hbar\\omega$ in eV or cm⁻¹, the ZPE, or $k$ from $\\mu\\omega^2$. CSIR-NET prices the same chain with the reduced mass left implicit \u2014 \u201cfor a diatomic with force constant $k$ and reduced mass $\\mu$\u2026\u201d \u2014 so the $\\omega = \\sqrt{k/\\mu}$ inversion must be reflex. The unit trap every paper sets: eV-per-molecule against kJ/mol. The quantities 0.185416 eV and 17.89 kJ/mol are one statement in two currencies; quote the currency the question demands, and never carry N/m into a kJ/mol answer unwonverted.' },

    /* ---------- §3 the Morse honesty ---------- */
    { kind: 'heading', text: 'The Morse Honesty' },
    { kind: 'para', text: 'The parabola has one fatal flaw: it never lets go. Stretch a real bond and it stiffens less than Hooke\u2019s law claims; stretch it far enough and it snaps into two free atoms. Morse\u2019s 1929 curve is the chemist\u2019s standard repair: $V = D_e(1 - e^{-ax})^2$, with $a$ fixing the curvature at the bottom, $k = 2D_ea^2$, so that near $x = 0$ nothing changes \u2014 the same spring, the same $\\hbar\\omega$ \u2014 while the stretched side now bends over toward the dissociation limit $D_e$. Solving the Morse problem, or expanding its energies in powers of $v + \\tfrac{1}{2}$, turns the equally-spaced harmonic register into the anharmonic one:' },
    { kind: 'equation', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\tilde{\\nu}_e - \\left(v + \\tfrac{1}{2}\\right)^2\\tilde{\\nu}_e x_e', note: 'the anharmonic register: the same ladder with a contraction second-order in (v+½); HCl pins ν̃e = 2990.955 cm⁻¹ and ν̃e·xₑ = 52.82 cm⁻¹' },
    { kind: 'para', text: 'For HCl the register pins $\\tilde{\\nu}_e x_e = 52.82\\ \\mathrm{cm^{-1}}$, and the honesty is visible at the very first gap. The $0 \\to 1$ fundamental is $E_1 - E_0 = 2885.31\\ \\mathrm{cm^{-1}}$, sitting $105.64\\ \\mathrm{cm^{-1}}$ below the harmonic $\\tilde{\\nu}_e = 2990.955\\ \\mathrm{cm^{-1}}$ \u2014 precisely the $2\\tilde{\\nu}_e x_e$ the formula predicts. Every higher gap contracts by that same $105.64\\ \\mathrm{cm^{-1}}$, the ladder bunches as it climbs, and eventually it runs out of well: the census peaks at $v = 28$, one rung short of the model\u2019s own dissociation ceiling. The measured truth runs the other way in: dissociation is observed from the $v = 0$ floor, $D_0 = 427.8$ kJ/mol $= 4.433$ eV, so the well depth is $D_e = D_0 + \\mathrm{ZPE} = 4.618$ eV. The Morse formula\u2019s own ceiling, $\\tilde{\\nu}_e^2/4\\tilde{\\nu}_e x_e = 42350\\ \\mathrm{cm^{-1}} = 5.250$ eV, overprices the real well by roughly 0.63 eV \u2014 the model\u2019s farewell gift: trust it for the ladder\u2019s shape, trust the measured 4.618 eV for the depth.' },
    { kind: 'table', caption: 'The anharmonic census of HCl (cm⁻¹), from ν̃e = 2990.955 and ν̃e·xₑ = 52.82: every gap contracts by the same 105.64 cm⁻¹, and the ladder bunches toward dissociation.', head: ['v', 'E_v (cm⁻¹)', 'gap to next (cm⁻¹)'], rows: [
      ['0', '1482.28', '2885.3'],
      ['1', '4367.59', '2779.7'],
      ['2', '7147.26', '2674.0'],
      ['3', '9821.30', '2568.4'],
      ['4', '12389.69', '2462.8'],
      ['5', '14852.45', '2357.1'],
    ] },
    { kind: 'figure', svg: qchemLFig2(), caption: 'The Morse honesty: the harmonic parabola (dashed) and the Morse curve (solid) share one curvature k = 517.0 N/m at the bottom, then part company. The harmonic rungs march evenly forever; the Morse rungs contract by 105.64 cm⁻¹ per rung and bunch under the ceiling. The model\u2019s D-e of 5.250 eV overprices the measured 4.618 eV by the shaded ≈ 0.63 eV.' },
    { kind: 'derivation', title: 'Where the ladder ends', statement: 'Show that the anharmonic census peaks at v = 28, and reconcile the Morse ceiling with the measured well depth.', steps: [
      { label: 'Maximize the census', explanation: 'Write $q = v + \\tfrac{1}{2}$, so $E(q) = q\\,\\tilde{\\nu}_e - q^2\\tilde{\\nu}_e x_e$. Setting $dE/dq = \\tilde{\\nu}_e - 2q\\tilde{\\nu}_e x_e = 0$ gives $q_* = \\tilde{\\nu}_e/2\\tilde{\\nu}_e x_e = 2990.955/105.64 = 28.31$.' },
      { label: 'Land on the rung', explanation: 'The integer rung nearest $q_*$ is $v = 28$, where the census peaks: $E_{28} = 42339\\ \\mathrm{cm^{-1}} = 5.249$ eV.' },
      { label: 'The model ceiling', explanation: 'The Morse formula\u2019s own depth is $\\tilde{\\nu}_e^2/4\\tilde{\\nu}_e x_e = 42350\\ \\mathrm{cm^{-1}} = 5.250$ eV \u2014 the peak rung stops just under it, as the quadratic must.' },
      { label: 'The measured depth', explanation: 'Dissociation is measured from the $v = 0$ floor: $D_0 = 427.8$ kJ/mol $= 4.433$ eV, so $D_e = 4.433 + 0.185 = 4.618$ eV.' },
      { label: 'The honesty', explanation: 'Model 5.250 eV against measured 4.618 eV: the Morse ceiling overprices the well by \u2248 0.63 eV \u2248 61 kJ/mol. Trust the measured register for depths; trust the model for shapes.' },
    ], result: 'The census peaks at v = 28 ($E_{28} = 42339\\ \\mathrm{cm^{-1}}$); model ceiling 5.250 eV, measured $D_e$ 4.618 eV \u2014 the Morse overprices by \u2248 0.63 eV.' },
    { kind: 'callout', tone: 'warn', title: 'D0 against De: the classic trap', text: '$D_0$ is measured from the $v = 0$ FLOOR; $D_e$ is measured from the BOTTOM of the well; they differ by exactly the zero-point energy. A paper that hands you 427.8 kJ/mol has handed you $D_0$, and adding the floor\u2019s 17.89 kJ/mol is the one step between the registers \u2014 skip it and every depth is off by 0.185416 eV. The same trap runs in reverse for the ladder itself: spectroscopy sees $E_1 - E_0 = 2885.31\\ \\mathrm{cm^{-1}}$, never $\\hbar\\omega$ raw. The anharmonic fundamental and the harmonic quantum differ by $2\\tilde{\\nu}_e x_e = 105.64\\ \\mathrm{cm^{-1}}$, and papers price that difference as a full mark.' },
    { kind: 'callout', tone: 'exam', title: 'The anharmonic register on the papers', text: 'GATE CY\u2019s \u201canharmonic potentials\u201d line prices exactly this: given $\\tilde{\\nu}_e$ and $\\tilde{\\nu}_e x_e$, produce the fundamental ($\\tilde{\\nu}_e - 2\\tilde{\\nu}_e x_e$), the per-rung contraction ($2\\tilde{\\nu}_e x_e$), or the Morse depth ($\\tilde{\\nu}_e^2/4\\tilde{\\nu}_e x_e$). CSIR-NET adds the termination census \u2014 \u201cat which $v$ does the ladder run out?\u201d \u2014 and the answer is always the $q_*$ argument of the derivation above: locate the quadratic\u2019s peak, round to the integer rung. For HCl that is $q_* = 28.31$, hence $v = 28$.' },

    /* ---------- §4 the rigid rotor ---------- */
    { kind: 'heading', text: 'The Rigid Rotor' },
    { kind: 'para', text: 'Vibration is the bond breathing; rotation is the bond spinning, and the rigid rotor is the second model system the chemist\u2019s chapter owes. Treat the molecule as a rigid dumbbell \u2014 two masses fixed at one bond length, spinning about their shared center \u2014 and the whole two-body dance reduces, once again, to the one particle of reduced mass $\\mu$ carrying the moment of inertia $I = \\mu r^2$. Classically the rotational energy is $I\\omega^2/2$; quantize the angular momentum (exactly the particle-on-a-ring\u2019s craft, now in a molecular coat) and the ladder arrives as $E_J = \\tilde{B}J(J+1)$ with the rotational constant quoted in wavenumbers, $\\tilde{B} = h/8\\pi^2cI$. \u201cRigid\u201d wears its approximation lightly: real bonds stretch a little as they spin, and pricing that centrifugal correction is the spectroscopy chapter\u2019s first honesty. The rigid model is the register\u2019s spine, and it is accurate enough to measure bond lengths to four decimal places.' },
    { kind: 'equation', latex: 'E_J = \\tilde{B}\\,J(J+1), \\qquad \\tilde{B} = \\frac{h}{8\\pi^2 c I} = \\frac{h}{8\\pi^2 c\\,\\mu r^2}, \\qquad J = 0, 1, 2, \\dots', note: 'the rigid rotor: one quantum number, one constant; HCl pins B̃ = 10.5934 cm⁻¹ and the line rule at 2B̃(J+1)' },
    { kind: 'para', text: 'The register pins $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}}$, and the ladder follows at once: $E_0 = 0$, $E_1 = 21.1868$, $E_2 = 63.5604$, $E_3 = 127.1208$, $E_4 = 211.868$, $E_5 = 317.8\\ \\mathrm{cm^{-1}}$ \u2014 gaps growing as $J(J+1)$ spreads. The electric-dipole selection rule admits one hop, $\\Delta J = +1$, costing $\\tilde{B}(J+1)(J+2) - \\tilde{B}J(J+1) = 2\\tilde{B}(J+1)$; the line census is therefore a comb \u2014 21.1868, 42.3736, 63.5604, 84.7472, 105.934 cm⁻¹ \u2014 equally spaced at $2\\tilde{B} = 21.1868\\ \\mathrm{cm^{-1}}$, and landing at wavelengths 472.0, 236.0, 157.3, 118.0, 94.4 \u00b5m: far infrared, from 635 GHz upward. One gatekeeping rule makes the census selective: only molecules with a permanent dipole moment rotate-absorb. HCl speaks loudly; N\u2082 and H\u2082 are silent in pure rotation \u2014 the classic one-liner the papers price as a full mark.' },
    { kind: 'figure', svg: qchemLFig3(), caption: 'The rotor\u2019s two faces: the J(J+1) ladder with its growing gaps (left), and the far-infrared comb it folds into \u2014 absorption lines at 2B̃(J+1), equally spaced by 21.1868 cm⁻¹, at wavelengths 472.0 down to 94.4 μm (right).' },
    { kind: 'para', text: 'Here is the round trip that makes the rotor worth the machinery. A comb of measured lines gives $\\tilde{B}$; $\\tilde{B}$ gives $I$; $I$ with the reduced mass gives $r$ \u2014 the bond length itself, read off a spectrum with no ruler anywhere near the molecule. The example below closes it for HCl at $r_0 = 1.2746\\ \\text{\\AA}$. Two honest footnotes belong on the answer sheet. First, the subscript: spectroscopy averages over the vibration, so this is the rotationally-averaged $r_0$, a whisker above the equilibrium $r_e$ the diffraction methods quote \u2014 the comparison is the spectroscopy chapter\u2019s opening story. Second, the energy scale: $E_3 = 127.1208\\ \\mathrm{cm^{-1}}$ is $0.0158$ eV, comfortably under $kT$ at 300 K ($0.025852$ eV) \u2014 rotation is thermally affordable, which is exactly the observation §5 turns into a census.' },
    { kind: 'example', title: 'The round trip: from the pinned E\u2083 rung to the bond length, with no ruler.', steps: [
      'Sol. Recover the constant: the register pins $E_3 = 127.1208\\ \\mathrm{cm^{-1}}$, and $E_J = \\tilde{B}J(J+1)$ at $J = 3$ gives $\\tilde{B} = 127.1208/12 = 10.5934\\ \\mathrm{cm^{-1}}$.',
      'Now, the inertia: $I = h/8\\pi^2c\\tilde{B} = 6.62607015 \\times 10^{-34}/(8\\pi^2 \\times 2.99792458 \\times 10^8 \\times 1059.34) = 2.6425 \\times 10^{-47}\\ \\mathrm{kg\\,m^2}$.',
      'And the bond: $r_0 = \\sqrt{I/\\mu} = \\sqrt{2.6425 \\times 10^{-47}/1.62665 \\times 10^{-27}} = 1.2746\\ \\text{\\AA} = 127.46$ pm.',
      'So, the honesty: no ruler touched the molecule \u2014 a line comb, $h$, and the reduced mass are the whole apparatus.',
      'Hence the round trip closes: $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}} \\to I = 2.6425 \\times 10^{-47}\\ \\mathrm{kg\\,m^2} \\to r_0 = 1.2746\\ \\text{\\AA}$ \u2014 spectroscopy measures bond lengths.',
    ], answer: 'B\u0303 = 10.5934 cm\u207b\u00b9 \u2192 I = 2.6425\u00d710\u207b\u2074\u2077 kg m\u00b2 \u2192 r\u2080 = 1.2746 \u00c5: the round trip closed' },
    { kind: 'callout', tone: 'exam', title: 'The rotor on the papers', text: 'GATE CY\u2019s \u201crotational motion \u2026 rigid rotor\u201d line is priced as two question families. Forward: given $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}}$, produce the $J = 0 \\to 1$ line ($2\\tilde{B} = 21.1868\\ \\mathrm{cm^{-1}}$, i.e. 472.0 \u00b5m) or any higher tooth. Inverse: given a line spacing, produce $\\tilde{B}$, then $I$, then the bond \u2014 the round trip above. CSIR-NET adds the selection-rule gate (only dipole-carrying molecules show pure-rotation spectra) and the spacing diagnostic: equal line spacing $2\\tilde{B}$ means rotor; equal level spacing $\\hbar\\omega$ means harmonic oscillator. The two families meet in §5\u2019s census contrast.' },

    /* ---------- §5 hot rotor, frozen spring ---------- */
    { kind: 'heading', text: 'Hot Rotor, Frozen Spring' },
    { kind: 'para', text: 'Boltzmann\u2019s factor decides which rungs a thermal bath can afford, and the sharpest way to read it is through characteristic temperatures $\\theta = hc\\tilde{\\nu}/k_B$ \u2014 the temperature whose $kT$ equals the quantum. The register gives HCl two of them, and they could hardly disagree more: $\\theta_{rot} = 1.43877 \\times 10.5934 = 15.24$ K against $\\theta_{vib} = 1.43877 \\times 2990.955 = 4303.7$ K. Room temperature, 300 K, sits between them with almost comic exaggeration: the rotational quantum costs $\\theta_{rot}/T = 0.051$ of $kT$ \u2014 pocket change \u2014 while the vibrational quantum costs $14.344\\,kT$ \u2014 a year\u2019s salary. One molecule, one thermal bath, two verdicts: the rotor is hot and the spring is frozen.' },
    { kind: 'para', text: 'The rotor is not merely warm \u2014 it is crowded, because degeneracy fights the decay. The population of state $J$ at temperature $T$ is $\\mathrm{pop}(J) = (2J+1)\\,e^{-\\theta_{rot}J(J+1)/T}$: the $2J+1$ magnetic sublevels stack the deck. At 300 K the census reads 1.000 ($J = 0$), 2.710 ($J = 1$), 3.686 ($J = 2$), 3.805 ($J = 3$ \u2014 the peak), 3.258 ($J = 4$), 2.396 ($J = 5$): the most-occupied state is $J = 3$, not $J = 0$, because rising degeneracy beats falling Boltzmann weight until the exponential wins. Cool to 100 K and the peak slides back to $J = 1$ (2.212 against 2.004 at $J = 2$). Meanwhile the spring\u2019s census is a wipeout: the fraction of molecules with $v \\geq 1$ is $e^{-\\hbar\\omega/kT} = e^{-14.344} = 5.893 \\times 10^{-7}$ \u2014 one molecule in about 1.7 million carries a vibrational quantum at 300 K. Hot rotor, frozen spring, same bath, same instant.' },
    { kind: 'figure', svg: qchemLFig4(), caption: 'The 300 K contrast, drawn to the same population scale: the rotational census crowds through J = 0\u20136 and peaks at J = 3 (3.805 relative units), while the vibrational census is a red hairline \u2014 v \u2265 1 holds 5.893 \u00d7 10\u207b\u2077 of the molecules. One temperature ladder, 15.24 K \u00ab 300 K \u00ab 4303.7 K, decides both.' },
    { kind: 'para', text: 'The contrast organizes two industries of measurement. Rotational spectroscopy is room-temperature work: the sample already populates $J = 0$ through $J \\approx 6$, every comb tooth at $2\\tilde{B}(J+1)$ has population on both ends, and a microwave or far-infrared spectrometer reads the comb straight off. Vibrational spectroscopy rides the photon instead of the bath: the $v = 0 \\to 1$ fundamental at 2885.31 cm⁻¹ carries the quantum that $kT$ cannot supply \u2014 $kT$ itself is only $208.5\\ \\mathrm{cm^{-1}}$ at 300 K, so each rotational step of 21.1868 cm⁻¹ is about a tenth of $kT$ while each vibrational step is about fourteen of it. That is why the two spectroscopies grew up as different crafts with different hardware \u2014 microwave ovens of the trade versus infrared lamps \u2014 and why every exam treats them as two question families sharing one reduced mass.' },
    { kind: 'callout', tone: 'insight', title: 'Why the two spectroscopies never merged', text: 'Because $\\theta_{rot} = 15.24$ K sits far below every laboratory temperature, rotational spectra are effectively temperature-independent in intensity pattern over a wide range \u2014 the same comb from a heat gun to an ice bath, with only the $J$-census sliding. Because $\\theta_{vib} = 4303.7$ K towers above them, vibrational spectra are equally indifferent \u2014 the sample is always in $v = 0$ whether it is winter or summer. Both crafts read ground-state structure; neither needs to wait for the bath. The astronomical consequence is the same luck: cold molecular clouds at 10\u201330 K still shout in rotation, which is how radio telescopes census the galaxy\u2019s HCl and its isotopes without ever warming a sample.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the diatomic spectroscopy register', text: 'The rotational and vibrational spectroscopy of diatomics is priced verbatim by GATE CY\u2019s structure lines (re-verified this run: \u201charmonic and anharmonic potentials \u2026 rotational motion \u2026 rigid rotor\u201d), and CSIR-NET prices the constants craft around the same register. Three asks dominate the papers, and all three are pinned in this lesson:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the $J_{max}$ census \u2014 which rotational state holds the most molecules at $T$? Locate the peak of $(2J+1)e^{-\\theta_{rot}J(J+1)/T}$: $J = 3$ at 300 K, $J = 1$ at 100 K.',
      '(ii) the line census \u2014 positions $2\\tilde{B}(J+1)$ and wavelengths: 472.0 \u2192 236.0 \u2192 157.3 \u2192 118.0 \u00b5m, the 2:1 wavelength rhythm of one equal-spaced comb.',
      '(iii) the freeze fraction \u2014 $e^{-\\theta_{vib}/T}$ at 300 K: $5.893 \\times 10^{-7}$ of the molecules carry a vibrational quantum while the rotor runs hot.',
    ] },

    /* ---------- §6 the isotope split ---------- */
    { kind: 'heading', text: 'The Isotope Split' },
    { kind: 'para', text: 'Swap the hydrogen for deuterium and watch what does not move: the electronic structure, the potential curve, the bond\u2019s stiffness $k$, the bond\u2019s length. Isotopes share one electronic potential \u2014 Born-Oppenheimer\u2019s standing gift \u2014 so every change the spectrum shows is mass bookkeeping. The reduced mass moves from $0.97959$ u to $\\mu(\\mathrm{DCl}) = 2.01410177812 \\times 34.968852682/(2.01410177812 + 34.968852682) = 1.90441$ u, a factor of $1.944$; the ratio that will matter is $\\mu(\\mathrm{HCl})/\\mu(\\mathrm{DCl}) = 0.51438$. Two laws distribute the change, and both are worth a mark apiece: the rotational constant scales as $1/\\mu$ (because $I = \\mu r^2$ with the bond unchanged), and the vibrational wavenumber scales as $1/\\sqrt{\\mu}$ (because $k = \\mu\\omega^2$ with the stiffness unchanged). Nothing in the split requires new chemistry \u2014 only the two scalings and the register.' },
    { kind: 'derivation', title: 'The sqrt-mu law at work', statement: 'From the HCl register alone, predict the rotational constant and vibrational wavenumber of DCl.', steps: [
      { label: 'The new reduced mass', explanation: '$\\mu(\\mathrm{DCl}) = 2.01410177812 \\times 34.968852682/(2.01410177812 + 34.968852682) = 1.90441$ u \u2014 the deuteron nearly doubles the pair\u2019s bookkeeping mass.' },
      { label: 'The mass ratio', explanation: '$\\mu(\\mathrm{HCl})/\\mu(\\mathrm{DCl}) = 0.97959/1.90441 = 0.51438$, whose square root is $0.717203$.' },
      { label: 'Rotational law', explanation: '$\\tilde{B} \\propto 1/\\mu$ at fixed bond length: $\\tilde{B}(\\mathrm{DCl}) = 10.5934 \\times 0.51438 = 5.4490\\ \\mathrm{cm^{-1}}$ \u2014 the comb\u2019s spacing nearly halves.' },
      { label: 'Vibrational law', explanation: '$k$ unchanged $\\Rightarrow \\omega \\propto \\mu^{-1/2}$: $\\tilde{\\nu}(\\mathrm{DCl}) = 2990.955 \\times 0.717203 = 2145.12\\ \\mathrm{cm^{-1}}$.' },
      { label: 'The bond check', explanation: '$I/\\mu = \\mu r^2/\\mu = r^2$: the mass cancels, so $r_0(\\mathrm{DCl}) = r_0(\\mathrm{HCl}) = 1.2746\\ \\text{\\AA}$ \u2014 the split is pure kinematics on a shared bond.' },
    ], result: '$\\tilde{B}(\\mathrm{DCl}) = 5.4490\\ \\mathrm{cm^{-1}}$ and $\\tilde{\\nu}(\\mathrm{DCl}) = 2145.12\\ \\mathrm{cm^{-1}}$ \u2014 the sqrt-mu law, priced from the register alone.' },
    { kind: 'para', text: 'The consequences are a spectrum you can hear. The DCl comb stretches by the mass factor: its first line sits at $1/(2 \\times 5.4490) = 917.6\\ \\mu\\mathrm{m}$ against HCl\u2019s 472.0 \u00b5m, and every tooth lands at $1.944$ times its HCl cousin\u2019s wavelength (917.6, 458.8, 305.9, 229.4 \u00b5m for the first four, drawn as the double comb of the exercise set below). The vibrational register falls to $2145.12\\ \\mathrm{cm^{-1}}$ \u2014 the harmonic wavenumber, scaled by $0.717203$ \u2014 which is the famous DCl shift every infrared table carries. And the bond never moved: $r_0 = 1.2746\\ \\text{\\AA}$ for both isotopes in the rigid model, because the mass cancels in $I/\\mu$. The split is a pure kinematic echo of one shared potential curve \u2014 which is exactly what makes it diagnostic.' },
    { kind: 'callout', tone: 'insight', title: 'What the split proves', text: 'Isotope shifts were among the first clean proofs that spectra encode nuclear masses and bond lengths rather than electronic guesswork: one shared potential, two masses, and the numbers land where the two scalings say they must \u2014 $5.4490$ and $2145.12\\ \\mathrm{cm^{-1}}$, to the digits the register pins. The practical face of the same fact is a fingerprint: a DCl impurity announces itself with comb teeth at 917.6, 458.8, 305.9 and 229.4 \u00b5m that no HCl transition can produce, and with an infrared band near 2145.12 cm⁻¹ beside HCl\u2019s 2885.31 cm⁻¹ fundamental. Reading that fingerprint \u2014 mass ratios from line positions \u2014 is the isotope question every paper asks.' },

    /* ---------- the lesson's ledger ---------- */
    { kind: 'terms', items: [
      { term: 'reduced mass', def: '$\\mu = m_1 m_2/(m_1 + m_2)$: the one-body mass that replaces a vibrating or rotating pair; HCl pins 0.979593 u \u2014 nearly the light atom, as the product-over-sum structure demands.' },
      { term: 'zero-point energy', def: 'the $\\tfrac{1}{2}\\hbar\\omega$ floor of the $v = 0$ rung; HCl: 0.185416 eV = 17.89 kJ/mol \u2014 carried by every molecule, refundable to no one.' },
      { term: 'Hermite polynomials', def: 'the polynomial family $H_v(\\xi)$ in which the harmonic wavefunctions terminate \u2014 $H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2 - 2$; rung $v$ carries $v$ nodes. Named verbatim in the GATE CY syllabus.' },
      { term: 'anharmonicity', def: 'the contraction of the vibrational ladder, second-order in $(v+\\tfrac{1}{2})$; HCl pins $\\tilde{\\nu}_e x_e = 52.82\\ \\mathrm{cm^{-1}}$, so every gap sheds $105.64\\ \\mathrm{cm^{-1}}$ and the fundamental sits at 2885.31 cm⁻¹.' },
      { term: 'Morse potential', def: '$V = D_e(1 - e^{-ax})^2$: the parabola repaired to dissociate \u2014 one shared bottom curvature, an honest stretched side, and a ladder that peaks at $v = 28$ for HCl.' },
      { term: 'rotational constant', def: '$\\tilde{B} = h/8\\pi^2 cI$: the rotor\u2019s energy unit in cm⁻¹; HCl: 10.5934 cm⁻¹ \u2014 the smaller the $\\tilde{B}$, the heavier or longer the rotor.' },
      { term: 'rotational temperature', def: '$\\theta_{rot} = hc\\tilde{B}/k_B$: the scale below which rotation freezes; HCl: 15.24 K, twenty-fold below the room \u2014 the rotor is always hot.' },
      { term: 'isotope shift', def: 'the mass-driven move of every spectral line on isotopic substitution: $\\tilde{B} \\propto 1/\\mu$ and $\\tilde{\\nu} \\propto 1/\\sqrt{\\mu}$ send DCl\u2019s register to 5.4490 and 2145.12 cm⁻¹ on the same 1.2746 \u00c5 bond.' },
    ] },
    { kind: 'formula', name: 'Harmonic vibrational ladder', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\hbar\\omega = \\left(v + \\tfrac{1}{2}\\right)hc\\,\\tilde{\\nu}_e', note: 'equally spaced; the $v = 0$ floor is the ZPE' },
    { kind: 'formula', name: 'Anharmonic (Morse) census', latex: 'E_v = \\left(v + \\tfrac{1}{2}\\right)\\tilde{\\nu}_e - \\left(v + \\tfrac{1}{2}\\right)^2\\tilde{\\nu}_e x_e', note: 'every gap contracts by $2\\tilde{\\nu}_e x_e$; HCl: 2990.955 and 52.82 cm⁻¹' },
    { kind: 'formula', name: 'Rotational constant and ladder', latex: 'E_J = \\tilde{B}J(J+1), \\qquad \\tilde{B} = \\frac{h}{8\\pi^2 c I} = \\frac{h}{8\\pi^2 c \\mu r^2}', note: 'lines at $2\\tilde{B}(J+1)$ for $\\Delta J = +1$; HCl: $\\tilde{B} = 10.5934\\ \\mathrm{cm^{-1}}$' },
    { kind: 'formula', name: 'Characteristic temperature', latex: '\\theta = \\frac{hc\\tilde{\\nu}}{k_B}', note: 'HCl: $\\theta_{rot} = 15.24$ K, $\\theta_{vib} = 4303.7$ K \u2014 the hot/cold verdict in two numbers' },
    { kind: 'formula', name: 'Rotational population census', latex: '\\mathrm{pop}(J) = (2J+1)\\,e^{-\\theta_{rot}J(J+1)/T}', note: 'degeneracy pushes the peak off $J = 0$; HCl: $J = 3$ at 300 K, $J = 1$ at 100 K' },
    { kind: 'formula', name: 'Reduced mass and the isotope laws', latex: '\\mu = \\frac{m_1 m_2}{m_1 + m_2}, \\qquad \\tilde{B} \\propto \\frac{1}{\\mu}, \\qquad \\tilde{\\nu} \\propto \\frac{1}{\\sqrt{\\mu}}', note: 'HCl \u2192 DCl: 0.97959 \u2192 1.90441 u; register moves to 5.4490 and 2145.12 cm⁻¹' },

    /* ---------- the checkpoint quiz ---------- */
    { kind: 'quiz', items: [
      {
        q: 'For HCl on its harmonic curve (ν̃e = 2990.955 cm⁻¹), the energy of the v = 0 level measured from the bottom of the well is',
        options: [
          'exactly zero \u2014 the parabola\u2019s minimum is a stationary equilibrium the molecule can occupy',
          '0.185416 eV \u2014 the zero-point floor, one half of the 0.370831 eV vibrational quantum',
          '0.370831 eV \u2014 the full vibrational spacing is the ground-state energy',
          '0.556247 eV \u2014 that is (3/2)ħω, the v = 1 rung above the minimum',
          '0.185416 kJ/mol \u2014 the same floor quoted in kilojoules per mole',
        ],
        answer: 1,
        explain: 'The ladder is $E_v = (v+\\tfrac{1}{2})\\hbar\\omega$, so the $v = 0$ rung sits at $\\tfrac{1}{2} \\times 0.370831 = 0.185416$ eV \u2014 option 1. Zero belongs to the classical minimum, which no quantum state occupies; 0.370831 eV is the spacing $\\hbar\\omega$, not the floor; 0.556247 eV is the $v = 1$ rung; and option 4 is the unit trap \u2014 the floor per mole is 17.89 kJ/mol, a thousand times the figure quoted there.',
      },
      {
        q: 'The measured 0\u21921 fundamental of HCl is 2885.31 cm⁻¹ while the harmonic register says ħω = 2990.955 cm⁻¹. The honest reading is',
        options: [
          'the measurement is off by 105.64 cm⁻¹ and should be corrected toward ħω',
          'anharmonicity: each gap contracts, and the fundamental sits 2ν̃e·xₑ = 105.64 cm⁻¹ below ħω',
          'the harmonic formula overprices by one quantum, so subtract ħω once from every level',
          'the fundamental should be 2 \u00d7 2990.955 cm⁻¹ because the transition spans two levels',
          'harmonic and anharmonic registers must agree to within 1 cm⁻¹ for a good model',
        ],
        answer: 1,
        explain: 'The anharmonic census $E_v = (v+\\tfrac{1}{2})\\tilde{\\nu}_e - (v+\\tfrac{1}{2})^2\\tilde{\\nu}_e x_e$ gives $E_1 - E_0 = \\tilde{\\nu}_e - 2\\tilde{\\nu}_e x_e = 2990.955 - 105.64 = 2885.31\\ \\mathrm{cm^{-1}}$: the shortfall is real physics, not measurement error. Subtracting a whole quantum confuses the contraction with the spacing; the fundamental spans one transition, not two; and a good model must reproduce the contraction, not average it away \u2014 the other options all dissolve the $2\\tilde{\\nu}_e x_e$ the register pins.',
      },
      {
        q: 'For the rigid rotor of HCl (B̃ = 10.5934 cm⁻¹), the J = 0\u21921 absorption line appears at',
        options: [
          '10.5934 cm⁻¹, because ΔJ = 1 costs one rotational constant',
          '472.0 μm divided by 2, since the line spans two rungs',
          '42.3736 cm⁻¹ \u2014 that is where the J = 1\u21922 transition lands',
          'zero wavenumber, because E\u2080 = 0 means no transition is possible from J = 0',
          '2B̃ = 21.1868 cm⁻¹, i.e. 472.0 μm \u2014 the line rule 2B̃(J+1) at J = 0',
        ],
        answer: 4,
        explain: 'The line rule is $\\Delta E = 2\\tilde{B}(J+1)$: at $J = 0$ that is $2 \\times 10.5934 = 21.1868\\ \\mathrm{cm^{-1}}$, whose wavelength is $1/21.1868$ cm $= 472.0\\ \\mu\\mathrm{m}$ \u2014 option 4. One $\\tilde{B}$ is the $E_1$ rung height, not a transition; 42.3736 cm⁻¹ belongs to $J = 1\\to2$; and $E_0 = 0$ is the floor\u2019s position, not a ban on transitions \u2014 the $0\\to1$ hop is the strongest tooth of the comb.',
      },
      {
        q: 'At 300 K the HCl rotational census peaks at J = 3, while the fraction of molecules with v \u2265 1 is 5.893 \u00d7 10\u207b\u2077. The honest explanation is',
        options: [
          'impossible \u2014 both censuses use the same Boltzmann factor and must agree',
          'a mistake \u2014 rotation and vibration should peak at the same quantum number',
          'evidence that the rotor is effectively colder than the oscillator in the same sample',
          'a sign that rotational levels are more widely spaced than vibrational levels',
          'the temperature ladder at work: θrot = 15.24 K sits far below 300 K while θvib = 4303.7 K towers above it',
        ],
        answer: 4,
        explain: 'Both censuses use the same Boltzmann factor \u2014 what differs is the quantum price each motion charges. $\\theta_{rot} = 15.24$ K makes rotational gaps about a twentieth of $kT$ (cheap \u2014 and the $2J+1$ degeneracy pushes the peak to $J = 3$), while $\\theta_{vib} = 4303.7$ K makes $\\hbar\\omega$ cost $14.344\\,kT$ (unaffordable, hence $5.893 \\times 10^{-7}$). Option 2 inverts the verdict \u2014 the rotor is the hot one; option 3 is backwards \u2014 rotational gaps are the cheap ones; options 0 and 1 reject a comparison the register prices every day.',
      },
      {
        q: 'Replacing \u00b9H by \u00b2H moves the reduced mass from 0.97959 u to 1.90441 u. The DCl registers become',
        options: [
          'B\u0303 = 5.4490 cm⁻¹ (B\u0303 \u221d 1/μ) and ν\u0303 = 2145.12 cm⁻¹ (ν\u0303 \u221d 1/√μ), on the same 1.2746 Å bond',
          'B\u0303 = 21.1868 cm⁻¹ and ν\u0303 = 2990.955 cm⁻¹ \u2014 the register is mass-independent',
          'B\u0303 = 5.4490 cm⁻¹ but ν\u0303 unchanged, since the force constant k is unchanged',
          'ν\u0303 = 2145.12 cm⁻¹ but B\u0303 unchanged, since the bond length is unchanged',
          'both scale as 1/μ, giving ν\u0303 = 1538.5 cm⁻¹ \u2014 the sqrt never enters',
        ],
        answer: 0,
        explain: 'The two scalings are different laws. Fixed stiffness $k = \\mu\\omega^2$ means $\\omega \\propto \\mu^{-1/2}$: factor 0.717203, so $\\tilde{\\nu}(\\mathrm{DCl}) = 2990.955 \\times 0.717203 = 2145.12\\ \\mathrm{cm^{-1}}$. Fixed bond means $I = \\mu r^2$, so $\\tilde{B} \\propto 1/\\mu$: factor 0.51438, and $\\tilde{B}(\\mathrm{DCl}) = 10.5934 \\times 0.51438 = 5.4490\\ \\mathrm{cm^{-1}}$. Option 2 ignores the inertia inside $\\omega$; option 3 ignores the $\\mu$ inside $I$; option 1 forgets the mass entirely; option 4 applies the $1/\\mu$ law to the frequency where the sqrt-mu law rules.',
      },
    ] },

    {
      kind: 'exercises',
      title: 'The oscillator-and-rotor register',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The zero-point floor of HCl is 0.185416 eV. Explain in one sentence why no amount of cooling can remove it, and why that floor is a direct fingerprint of the wave craft.',
              solution: [
                'Sol. Split the claim: a classical oscillator can sit motionless at the well bottom, so a genuine zero-energy ground state would need a wavefunction with no curvature and no width.',
                'Now, the well confines the wave, and a confined wave must bend — the kinetic-energy operator reads that bending as energy.',
                'So, the lowest state carries the curvature of the ground wave itself, priced at exactly half the rung spacing: $E_0 = \\tfrac{1}{2}\\hbar\\omega = 0.185416$ eV.',
                'Hence the floor is unrefundable — it is the uncertainty register of lesson 2.3 wearing a parabola.',
              ],
              answer: 'The confined ground-state wave must bend, and that bending is priced at half a rung: 0.185416 eV, forever',
            },
            {
              q: 'Why does the rotational spectrum of a rigid diatomic collapse to lines equally spaced by $2\\tilde{B}$ in wavenumber, rather than tracking the quadratic growth of the levels themselves?',
              solution: [
                'Sol. Take the level law: $E_J = \\tilde{B}J(J+1)$ in cm⁻¹.',
                'Now, a transition carries one quantum of angular momentum, $\\Delta J = +1$, so the line sits at the difference of neighbouring levels.',
                'Check the difference: $E_{J+1} - E_J = \\tilde{B}[(J+1)(J+2) - J(J+1)] = 2\\tilde{B}(J+1)$.',
                'Hence the lines differ by exactly $2\\tilde{B}$ because differences of a quadratic are linear — the comb is even while the ladder is not.',
              ],
              answer: 'Because the neighbour difference of B̃J(J+1) is 2B̃(J+1) — differences of a quadratic are linear',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Convert the HCl zero-point energy to a molar quantity and confirm the 17.89 kJ/mol register. What consequence does it have for the vibrational population at room temperature?',
              solution: [
                'Sol. Split the conversion: one molecule carries $E_0 = 0.185416$ eV.',
                'Take the mole: $0.185416 \\times 96.485 = 17.89$ kJ/mol.',
                'Now, kT at 300 K is 0.025852 eV, so the first excited rung at 0.556247 eV sits 21.5 kT above the floor.',
                'So, the v ≥ 1 population is $e^{-14.35} = 5.893\\times10^{-7}$ — the spring is vibrationally frozen at room temperature.',
                'Hence the molar floor is a real thermodynamic quantity: 17.89 kJ/mol of energy no rotation of the sample can touch.',
              ],
              answer: 'ZPE = 17.89 kJ/mol; the v ≥ 1 population at 300 K is 5.893e-07 — frozen',
            },
            {
              q: 'For HCl, compute the rotational energy of the J = 3 level in cm⁻¹, and the wavenumber of the J = 3 → 4 absorption line.',
              solution: [
                'Sol. Take the ladder: $E_J = \\tilde{B}J(J+1)$ with $\\tilde{B} = 10.5934$ cm⁻¹.',
                'Now, $E_3 = 10.5934 \\times 3 \\times 4 = 127.1208$ cm⁻¹.',
                'Take the line: $E_4 - E_3 = \\tilde{B}(4 \\times 5 - 3 \\times 4) = \\tilde{B} \\times 8 = 84.7472$ cm⁻¹.',
                'Hence the line lands at 84.7472 cm⁻¹ — four comb steps of 21.1868 above the origin, exactly on the even comb.',
              ],
              answer: 'E(J=3) = 127.1208 cm⁻¹; the J = 3 → 4 line sits at 84.7472 cm⁻¹',
            },
            {
              q: 'The J = 0 → 1 line of HCl is observed at 21.1868 cm⁻¹. Recover the bond length, quoting every constant you use, and state why this is called the round trip.',
              solution: [
                'Sol. Split the craft: the line at $2\\tilde{B}$ gives $\\tilde{B} = 10.5934$ cm⁻¹.',
                'Take the inertia: $I = h/(8\\pi^2 c \\tilde{B}) = 2.6425\\times10^{-47}$ kg m².',
                'Now, the geometry: $I = \\mu r_0^2$ with $\\mu$(HCl) = 0.979593 u = 1.6266×10⁻²⁷ kg.',
                'So, $r_0 = \\sqrt{I/\\mu} = 1.2746$ Å.',
                'Hence the round trip: a wavenumber measured in a microwave cavity returns a bond length to four decimal places — spectroscopy is the chemist’s ruler.',
              ],
              answer: 'B̃ = 10.5934 cm⁻¹ → I = 2.6425e-47 kg m² → r₀ = 1.2746 Å — the round trip closed',
              figures: [
                {
                  caption: 'The round trip: one microwave line through the inertia formula to the bond length',
                  svg: qchemLFigSolRT(),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The harmonic register prices the HCl 0 → 1 line at 2990.955 cm⁻¹, but the measured fundamental is 2885.31 cm⁻¹. Verify 2885.31 from the Morse register and name the shortfall.',
              solution: [
                'Sol. Take the Morse ladder: $E_v = (v+\\tfrac12)\\tilde{\\omega}_e - (v+\\tfrac12)^2\\tilde{\\omega}_e\\tilde{x}_e$ with 2990.955 and 52.82 cm⁻¹.',
                'Now, $E_0 = 1.5 \\times 2990.955 - 0.25 \\times 52.82 = 4473.2275$ cm⁻¹.',
                'So, $E_1 = 2.5 \\times 2990.955 - 2.25 \\times 52.82 = 7358.5425$ cm⁻¹.',
                'Check the difference: $7358.5425 - 4473.2275 = 2885.315 \\approx 2885.31$ cm⁻¹.',
                'Hence the shortfall is the quadratic term — the fundamental undercuts the harmonic price by exactly $2\\tilde{\\omega}_e\\tilde{x}_e = 105.64$ cm⁻¹.',
              ],
              answer: 'The fundamental is 2885.31 cm⁻¹, short of ω̃e by 2ω̃eχe = 105.64 cm⁻¹ — anharmonicity in one line',
            },
            {
              q: 'Compute the vibrational temperature of HCl from ω̃e = 2990.955 cm⁻¹ and use it to explain, in one line, why the 300 K census freezes the spring while the rotor turns.',
              solution: [
                'Sol. Take the definition: $\\theta_{\\mathrm{vib}} = hc\\tilde{\\omega}_e/k_B = 1.43877 \\times 2990.955$.',
                'Now, $\\theta_{\\mathrm{vib}} = 4303.7$ K.',
                'Compare the room: at 300 K the bath holds $300/4303.7 = 0.07$ of the vibrational temperature — Boltzmann suppresses the first rung by $e^{-14.35}$.',
                'Hence the contrast with θ_rot = 15.24 K, far below 300 K: the rotor is hot with many J rungs seeded, the spring is frozen on its zero-point floor.',
              ],
              answer: 'θ_vib = 4303.7 K vs θ_rot = 15.24 K — at 300 K the spring is frozen and the rotor is hot',
            },
            {
              q: 'Predict the fundamental vibrational frequency of DCl from the HCl register, state the scaling law you use, and reconcile it with ω̃e(DCl) = 2145.12 cm⁻¹.',
              solution: [
                'Sol. Split the physics: the force constant is set by the electrons, so it is isotope-independent.',
                'Now, $\\omega = \\sqrt{k/\\mu}$, so $\\tilde{\\omega} \\propto \\mu^{-1/2}$.',
                'Take the masses: $\\mu$(HCl)/$\\mu$(DCl) = 0.979593/1.904410 = 0.514660.',
                'So, the factor is $\\sqrt{0.514660} = 0.717203$, and $\\tilde{\\omega}_e$(DCl) = 2990.955 × 0.717203 = 2145.12 cm⁻¹.',
                'Hence prediction and measurement close the loop — the sqrt-mu law identifies deuterated bands unambiguously.',
              ],
              answer: 'ω̃e(DCl) = 2990.955 × 0.717203 = 2145.12 cm⁻¹ — the sqrt-mu law lands it',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'From ω̃e = 2990.955 cm⁻¹ and μ(HCl) = 0.979593 u, compute the HCl force constant in N/m and say what the value prices physically.',
              solution: [
                'Sol. Take the oscillator register: $\\omega = 2\\pi c\\,\\tilde{\\omega}_e = 2\\pi \\times 2.99792458\\times10^{10} \\times 2.990955\\times10^{5} = 5.6385\\times10^{14}$ rad/s.',
                'Now, the stiffness: $k = \\mu\\omega^2 = (1.6266\\times10^{-27}\\,\\mathrm{kg}) \\times (5.6385\\times10^{14})^2$.',
                'Check the square: $\\omega^2 = 3.1793\\times10^{29}$ s⁻².',
                'So, $k = 517$ N/m.',
                'Hence the physical read: 517 N/m is a stiff chemical spring — a 1 pm stretch stores about a quarter of a kJ/mol, the scale of a real bond’s restoring craft.',
              ],
              answer: 'k = μω² = 517 N/m — a stiff single-bond spring priced from one wavenumber',
            },
            {
              q: 'Compute the classical turning-point amplitude of the HCl v = 0 state, and reconcile the picometre answer with the zero-point energy you already know.',
              solution: [
                'Sol. Take the amplitude craft: at the turning point all the energy is potential, $\\tfrac12 kA^2 = E_0$.',
                'Now, $A = \\sqrt{2E_0/k} = \\sqrt{5.941\\times10^{-20}/517}$ m.',
                'Check the division: $2E_0 = 5.941\\times10^{-20}$ J over 517 N/m gives $1.1490\\times10^{-22}$ m².',
                'So, $A = 1.072\\times10^{-11}$ m = 10.72 pm.',
                'Hence the reconciliation: the same floor read as energy is 0.185416 eV, read as geometry is 10.72 pm — the wave swings a tenth of an ångström around the bond.',
              ],
              answer: 'A(v=0) = 10.72 pm — the zero-point floor seen as geometry instead of energy',
              figures: [
                {
                  caption: 'The v = 0 swing: the 10.72 pm amplitude on the parabola, riding above the true bottom',
                  svg: qchemLFigSolAmp(),
                },
              ],
            },
            {
              q: 'The Morse census prices the HCl dissociation energy at 5.250 eV, but thermochemistry says D_e = 4.618 eV. Diagnose the shortfall honestly and quantify it.',
              solution: [
                'Sol. Take the model number: $\\tilde{\\omega}_e^2/(4\\tilde{\\omega}_e\\tilde{x}_e) = (2990.955)^2/211.28 = 42350$ cm⁻¹ = 5.250 eV.',
                'Now, the measured register: D₀ = 427.8 kJ/mol = 4.433 eV, and $D_e = D_0 + E_0 = 4.433 + 0.185416 = 4.618$ eV.',
                'So, the model overprices by $5.250 - 4.618 = 0.632$ eV — about 61 kJ/mol.',
                'Hence the diagnosis: a two-parameter Morse curve fit to the first rungs cannot know the real well’s far wall — higher-order anharmonicities bend the approach to dissociation, and the census quotes its optimism honestly.',
              ],
              answer: 'The Morse estimate overprices D_e by 0.632 eV — a two-parameter well cannot know its own far wall',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Assemble the hot-rotor/frozen-spring census at 300 K: θ_rot, θ_vib, the most-populated J, and the v ≥ 1 population — then state the design lesson for microwave versus infrared spectroscopy of room-temperature gases.',
              solution: [
                'Sol. Take the temperatures: θ_rot = 1.43877 × 10.5934 = 15.24 K; θ_vib = 1.43877 × 2990.955 = 4303.7 K.',
                'Now, the rotor census: the population $(2J+1)e^{-\\theta_{\\mathrm{rot}}\\text{-scaled ladder}/T}$ peaks at J = 3 at 300 K (and at J = 1 at 100 K) — many rungs live.',
                'Check the spring: $e^{-\\hbar\\omega/kT} = e^{-14.35}$, so the v ≥ 1 share is $5.893\\times10^{-7}$ — the ground rung owns the molecule.',
                'So, the design lesson: microwave spectra of room-temperature gases are rich with populated lines, while infrared vibrational spectra are ground-state absorption unless the sample is heated.',
                'Hence the two instruments read the same bond at two different temperatures of excitation — the census is the syllabus line priced.',
              ],
              answer: 'θ_rot = 15.24 K with J_max = 3; θ_vib = 4303.7 K with v ≥ 1 share 5.893e-07 — microwave reads a hot comb, infrared reads a frozen floor',
              figures: [
                {
                  caption: 'The contrast panel: the rotor comb seeded to J = 3 against the oscillator pinned on v = 0',
                  svg: qchemLFigSolContrast(),
                },
              ],
            },
            {
              q: 'A rotational spectrum of a pure HCl sample shows one comb with B̃ = 10.5934 cm⁻¹ and a second, weaker comb with B̃ = 5.4490 cm⁻¹. Identify the second carrier quantitatively and explain the weaker intensity.',
              solution: [
                'Sol. Split the clue: $\\tilde{B} \\propto 1/\\mu$ at fixed bond length.',
                'Now, the ratio: $10.5934/5.4490 = 1.9440$, so the carrier’s reduced mass is 1.9440 times HCl’s.',
                'Take the isotope: replacing H (1.007825 u) by D (2.014102 u) moves μ from 0.979593 u to 1.904410 u — a factor 1.9440. Identified: DCl.',
                'Check the bond: the same scaling back through $r_0 = \\sqrt{I/\\mu}$ returns 1.2746 Å — the isotope rides one bond.',
                'Hence the weaker intensity: natural deuterium is only about 0.016 % of hydrogen, so the DCl comb rides at isotope abundance — the spacing identifies the mass, the intensity prices the census.',
              ],
              answer: 'The weak comb is DCl: μ ratio 1.9440 → B̃ = 5.4490 cm⁻¹ on the same 1.2746 Å bond, dimmed by deuterium’s natural abundance',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Derive the Morse-model dissociation census for HCl: show that E_v turns over at v = 28, quote the model D_e, and explain how two spectroscopic constants price the whole well.',
              solution: [
                'Sol. Take the ladder with the census constants: $E_v = (v+\\tfrac12) \\times 2990.955 - (v+\\tfrac12)^2 \\times 52.82$ cm⁻¹.',
                'Now, treat $E_v$ as a parabola in $x = v + \\tfrac12$: it peaks where $\\tilde{\\omega}_e - 2x\\,\\tilde{\\omega}_e\\tilde{x}_e = 0$, that is $x = 2990.955/105.64 = 28.31$.',
                'So, the last bound level is the integer just below the peak: v = 28.',
                'Check the peak height: $\\tilde{\\omega}_e^2/(4\\tilde{\\omega}_e\\tilde{x}_e) = 42350$ cm⁻¹ = 5.250 eV.',
                'Hence the census: two constants (ω̃e and ω̃eχe) price the whole ladder, its turnover, and the well depth — with the honest 0.632 eV optimism already diagnosed.',
              ],
              answer: 'E_v peaks at v = 28; D_e(model) = 42350 cm⁻¹ = 5.250 eV — a two-constant census of the whole well',
            },
            {
              q: 'Research craft: a hypothetical carrier has the same bond as HCl but double the reduced mass. Quantify what happens to B̃, to the 0 → 1 rotational line spacing, and to ω̃, and identify which register an astronomer would use to detect the change.',
              solution: [
                'Sol. Take the three laws at fixed bond: $I = \\mu r^2$ doubles; $\\tilde{B} \\propto 1/I$ halves; $\\omega \\propto \\mu^{-1/2}$ shrinks by $\\sqrt{2}$.',
                'Now, quantify: $\\tilde{B} \\to 5.2967$ cm⁻¹; the 0 → 1 line at $2\\tilde{B}$ moves from 21.1868 to 10.5934 cm⁻¹ — deeper into the microwave; $\\tilde{\\omega} \\to 0.7071\\,\\tilde{\\omega}$.',
                'Check against the real register: the known isotope pairs (HCl/DCl) show exactly these two scalings — the comb by the mass ratio, the spring by its square root.',
                'So, the astronomer’s tool is the rotational comb: the halved B̃ moves the lines by clean factors of two, an unambiguous fingerprint of the heavier carrier.',
                'Hence the lesson closes on itself: one bond, two registers, every mass change priced by 1/μ and 1/√μ.',
              ],
              answer: 'B̃ and the 0 → 1 spacing halve (1/μ law); ω̃ shrinks by 0.7071 (1/√μ law); the microwave comb is the detector',
            },
          ],
        },
      ],
    },
  ],
}
