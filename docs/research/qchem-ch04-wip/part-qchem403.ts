import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat C — lesson 4.3 "The Node Arithmetic"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE, rotation slot 10 chemistry). Prereqs: lesson 4.2
 * 'qchem-spherical-separation' (the radial/angular factorization)
 * and lesson 4.1's 'qchem-orbital-census' (the quantum numbers).
 * The GATE CY 2026 syllabus prices this seat's lines verbatim —
 * 'Hydrogen and hydrogen-like atoms: atomic orbitals; radial
 * distribution function' — and CSIR-NET prices 'the hydrogen atom,
 * including shapes of atomic orbitals'. This lesson is the chapter's
 * node seat: the node families, the ten-row census, the exact node
 * radii of 2s and 3s, the mean-radius ladder, the virial split, the
 * spherical-cap witnesses and the rms spread.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch04-wip/pin_check_qchem4.py (GREEN across the
 * six seats; the seat-C register lives in its SEAT 3 block). LAW:
 * ENGINE WINS OVER PROSE — no number outside the register.
 * STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz
 * item and exercise below is OUR OWN.
 *
 * STAGED SAVES: skeleton -> sections 1-3 + quiz + exercises ->
 * sections 4-7, self-check re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat C palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* blue/indigo, never the retired set) + font                          */
/* ------------------------------------------------------------------ */
const qchemCPal = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — axes, ghost lines, dashes
  green: '#16a34a', // green — structure, s-family, main curves
  teal: '#0d9488', // teal — p-family, potential ledger
  amber: '#d97706', // amber — node markers, connectors
  orange: '#ea580c', // orange — totals, key values
  red: '#dc2626', // red — refusal accents (unused reserve)
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — separators
  mint: '#5eead4', // mint — faint grids
  white: '#ffffff',
}
const qchemCFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const qchemCR = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemC SVG helpers (plain text only — no $, minus is U+2212,        */
/* superscripts are Unicode, no carets, no backslashes)                */
/* ------------------------------------------------------------------ */
const qchemCTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = qchemCPal.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${qchemCPal.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${qchemCR(x)}" y="${qchemCR(y)}" font-family="${qchemCFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemCLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = qchemCPal.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${qchemCR(x1)}" y1="${qchemCR(y1)}" x2="${qchemCR(x2)}" y2="${qchemCR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemCDot = (x: number, y: number, color = qchemCPal.ink, r = 3.5): string =>
  `<circle cx="${qchemCR(x)}" cy="${qchemCR(y)}" r="${r}" fill="${color}"/>`

const qchemCRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${qchemCR(x)}" y="${qchemCR(y)}" width="${qchemCR(w)}" height="${qchemCR(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemCPoly = (pts: [number, number][], color = qchemCPal.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${qchemCR(p[0])},${qchemCR(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the node census grid: ten orbitals, stacked node squares */
const qchemCFig1 = (): string => {
  const p: string[] = []
  const rows: [string, number, number][] = [
    ['1s', 0, 0], ['2s', 1, 0], ['2p', 0, 1], ['3s', 2, 0], ['3p', 1, 1],
    ['3d', 0, 2], ['4s', 3, 0], ['4p', 2, 1], ['4d', 1, 2], ['4f', 0, 3],
  ]
  p.push(qchemCTxt(340, 30, 'the node census: radial + angular = n − 1', 14, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCTxt(97, 58, 'radial', 11, qchemCPal.green, 'middle', '700'))
  p.push(qchemCTxt(181, 58, 'angular', 11, qchemCPal.teal, 'middle', '700'))
  p.push(qchemCTxt(262, 58, 'total', 11, qchemCPal.orange, 'middle', '700'))
  rows.forEach(([name, rad, ang], i) => {
    const y = 84 + i * 36
    p.push(qchemCTxt(58, y + 6, name, 13, qchemCPal.ink, 'middle', '700'))
    if (rad === 0) {
      p.push(qchemCLine(86, y, 104, y, qchemCPal.mid, 1.6, '3 3'))
    } else {
      for (let k = 0; k < rad; k++) p.push(qchemCRect(84 + k * 26, y - 11, 22, 22, qchemCPal.green, qchemCPal.ink, 1.4))
    }
    if (ang === 0) {
      p.push(qchemCLine(86 + rad * 26, y, 104 + rad * 26, y, qchemCPal.mid, 1.6, '3 3'))
    } else {
      for (let k = 0; k < ang; k++) p.push(qchemCRect(84 + rad * 26 + k * 26, y - 11, 22, 22, qchemCPal.teal, qchemCPal.ink, 1.4))
    }
    p.push(qchemCTxt(262, y + 6, `= ${rad + ang}`, 13.5, qchemCPal.orange, 'middle', '700'))
  })
  p.push(qchemCRect(96, 452, 16, 16, qchemCPal.green, qchemCPal.ink, 1.2))
  p.push(qchemCTxt(120, 465, 'radial node — a sphere r = const about the nucleus', 11, qchemCPal.ink, 'start'))
  p.push(qchemCRect(400, 452, 16, 16, qchemCPal.teal, qchemCPal.ink, 1.2))
  p.push(qchemCTxt(424, 465, 'angular node — a plane or cone', 11, qchemCPal.ink, 'start'))
  return qchemCSvg(680, 484, 'The node census grid: ten hydrogen orbitals from 1s to 4f, each row stacking green squares for radial nodes and teal squares for angular nodes, totals 0, 1, 1, 2, 2, 2, 3, 3, 3, 3 — always n minus 1.', p)
}

/* Fig F2 — the 2s and 3s radial wavefunctions to scale with nodes */
const qchemCFig2 = (): string => {
  const p: string[] = []
  const X0 = 70
  const XS = 570 / 22 // px per unit of rho = r/a
  const xx = (rho: number): number => X0 + rho * XS
  // panel A: 2s, f = (2 - rho) exp(-rho/2), zero line y=130, 30 px per unit
  const yA = 130
  p.push(qchemCTxt(355, 44, '2s: R₂₀ ∝ (2 − ρ) exp(−ρ/2) — one radial node', 12.5, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(X0, yA, 640, yA, qchemCPal.mid, 1.6, '5 4'))
  const ptsA: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const rho = (i * 22) / 220
    ptsA.push([xx(rho), yA - (2 - rho) * Math.exp(-rho / 2) * 30])
  }
  p.push(qchemCPoly(ptsA, qchemCPal.green, 2.4))
  p.push(qchemCLine(xx(2), yA - 54, xx(2), yA + 24, qchemCPal.amber, 1.8, '4 3'))
  p.push(qchemCDot(xx(2), yA, qchemCPal.amber, 4))
  p.push(qchemCTxt(xx(2), yA + 40, 'node at 2a', 11, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCTxt(600, 78, 'inner lobe', 11, qchemCPal.green, 'middle', '700'))
  p.push(qchemCTxt(600, 94, 'then sign flip', 11, qchemCPal.green, 'middle'))
  // panel B: 3s, g = (27 - 18 rho + 2 rho²) exp(-rho/3), zero line y=350, 4 px per unit
  const yB = 350
  p.push(qchemCTxt(355, 214, '3s: R₃₀ ∝ (27 − 18ρ + 2ρ²) exp(−ρ/3) — two radial nodes', 12.5, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(X0, yB, 640, yB, qchemCPal.mid, 1.6, '5 4'))
  const ptsB: [number, number][] = []
  for (let i = 0; i <= 220; i++) {
    const rho = (i * 22) / 220
    ptsB.push([xx(rho), yB - (27 - 18 * rho + 2 * rho * rho) * Math.exp(-rho / 3) * 4])
  }
  p.push(qchemCPoly(ptsB, qchemCPal.orange, 2.4))
  for (const [rho, lab] of [[1.901924, 'node 1.901924a'], [7.098076, 'node 7.098076a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), yB - 96, xx(rho), yB + 26, qchemCPal.amber, 1.8, '4 3'))
    p.push(qchemCDot(xx(rho), yB, qchemCPal.amber, 4))
    p.push(qchemCTxt(xx(rho), yB + 42, lab, 11, qchemCPal.amber, 'middle', '700'))
  }
  p.push(qchemCTxt(100, 250, 'core peak 27', 11, qchemCPal.orange, 'middle', '700'))
  p.push(qchemCTxt((xx(1.901924) + xx(7.098076)) / 2, 410, 'middle lobe dips negative', 11, qchemCPal.orange, 'middle'))
  p.push(qchemCTxt(480, 330, 'outer lobe: small, positive, long', 11, qchemCPal.orange, 'middle'))
  // shared axis
  p.push(qchemCLine(X0, 420, 640, 420, qchemCPal.ink, 1.8))
  for (const [rho, lab] of [[0, '0'], [5, '5a'], [10, '10a'], [15, '15a'], [20, '20a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), 420, xx(rho), 426, qchemCPal.ink, 1.6))
    p.push(qchemCTxt(xx(rho), 440, lab, 11, qchemCPal.ink, 'middle'))
  }
  p.push(qchemCTxt(638, 408, 'r in units of a (ρ = r/a)', 11, qchemCPal.tealInk, 'end'))
  return qchemCSvg(680, 470, 'Radial wavefunctions to scale: the 2s curve dies once at r = 2a; the 3s curve dies twice, at 1.901924a and 7.098076a, with a tall core peak, a negative middle lobe and a small positive outer lobe.', p)
}

/* Fig F3 — the mean-radius ladder: ten bars 1.5a .. 24a */
const qchemCFig3 = (): string => {
  const p: string[] = []
  const vals = [1.5, 6, 5, 13.5, 12.5, 10.5, 24, 23, 21, 18]
  const names = ['1s', '2s', '2p', '3s', '3p', '3d', '4s', '4p', '4d', '4f']
  const cols = [qchemCPal.green, qchemCPal.green, qchemCPal.teal, qchemCPal.green, qchemCPal.teal, qchemCPal.amber, qchemCPal.green, qchemCPal.teal, qchemCPal.amber, qchemCPal.orange]
  const base = 370
  const S = 13 // px per a
  p.push(qchemCTxt(340, 30, 'the mean-radius ladder: ⟨r⟩ = (a/2)(3n² − l(l+1))', 14, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(60, base, 640, base, qchemCPal.ink, 1.8))
  vals.forEach((v, i) => {
    const x = 84 + i * 56
    const h = v * S
    p.push(qchemCRect(x, base - h, 34, h, cols[i], qchemCPal.ink, 1.4))
    p.push(qchemCTxt(x + 17, base - h - 8, `${v}a`, 12, qchemCPal.ink, 'middle', '700'))
    p.push(qchemCTxt(x + 17, base + 18, names[i], 12.5, qchemCPal.ink, 'middle', '700'))
  })
  p.push(qchemCTxt(340, 414, 'same shell: s above p above d above f — the larger l, the less the electron penetrates, the smaller its mean radius', 11.5, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(680, 430, 'Bar chart of the mean-radius ladder: 1.5a for 1s, 6a for 2s, 5a for 2p, 13.5a for 3s, 12.5a for 3p, 10.5a for 3d, 24a for 4s, 23a for 4p, 21a for 4d and 18a for 4f.', p)
}

/* Fig F4 — the 1s cumulative probability with the witnesses marked */
const qchemCFig4 = (): string => {
  const p: string[] = []
  const X0 = 90, XS = 180, Y0 = 380, YS = 320
  const xx = (rho: number): number => X0 + rho * XS
  const yy = (P: number): number => Y0 - P * YS
  const cap = (rho: number): number => 1 - Math.exp(-2 * rho) * (1 + 2 * rho + 2 * rho * rho)
  p.push(qchemCTxt(370, 26, 'the 1s cumulative probability P(r ≤ ρa)', 14, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCTxt(370, 45, 'P = 1 − exp(−2ρ)(1 + 2ρ + 2ρ²)', 11, qchemCPal.tealInk, 'middle'))
  for (const g of [0, 0.25, 0.5, 0.75, 1]) {
    p.push(qchemCLine(X0, yy(g), 650, yy(g), g === 0 ? qchemCPal.ink : qchemCPal.mint, g === 0 ? 1.8 : 1.2, g === 0 ? '' : '4 4'))
    p.push(qchemCTxt(80, yy(g) + 4, `${g}`, 10.5, qchemCPal.tealInk, 'end'))
  }
  for (const [rho, lab] of [[1, 'a'], [2, '2a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), Y0, xx(rho), 60, qchemCPal.mid, 1.4, '5 4'))
    p.push(qchemCTxt(xx(rho), 398, lab, 11.5, qchemCPal.ink, 'middle', '700'))
  }
  p.push(`<rect x="${qchemCR(xx(1))}" y="${qchemCR(yy(cap(2)))}" width="${qchemCR(xx(2) - xx(1))}" height="${qchemCR(yy(cap(1)) - yy(cap(2)))}" fill="${qchemCPal.amberPanel}" fill-opacity="0.6" stroke="none"/>`)
  const pts: [number, number][] = []
  for (let i = 0; i <= 180; i++) {
    const rho = (i * 3) / 180
    pts.push([xx(rho), yy(cap(rho))])
  }
  p.push(qchemCPoly(pts, qchemCPal.green, 2.6))
  p.push(qchemCLine(xx(1), yy(cap(1)), 310, 318, qchemCPal.mid, 1.4, '3 3'))
  p.push(qchemCDot(xx(1), yy(cap(1)), qchemCPal.amber, 4.5))
  p.push(qchemCTxt(314, 323, 'inside a: 0.32332358', 11.5, qchemCPal.amber, 'start', '700'))
  p.push(qchemCTxt(360, 216, 'annulus a → 2a: 0.43857311', 11.5, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCLine(xx(2), yy(cap(2)), 500, 162, qchemCPal.mid, 1.4, '3 3'))
  p.push(qchemCDot(xx(2), yy(cap(2)), qchemCPal.orange, 4.5))
  p.push(qchemCTxt(504, 168, 'beyond 2a: 0.23810331', 11, qchemCPal.orange, 'start', '700'))
  p.push(qchemCDot(xx(0.5), yy(cap(0.5)), qchemCPal.teal, 4.5))
  p.push(qchemCTxt(190, 374, 'inside a/2: 0.08030140', 11, qchemCPal.teal, 'start', '700'))
  p.push(qchemCLine(X0, Y0, 650, Y0, qchemCPal.ink, 1.8))
  p.push(qchemCTxt(370, 424, 'r in units of a (ρ = r/a)', 11.5, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(680, 440, 'The 1s cumulative probability curve rising from 0 to 1: 0.32332358 has accumulated inside one Bohr radius, 0.43857311 more arrives in the annulus to 2a, 0.23810331 remains beyond, 0.08030140 inside half a Bohr radius.', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol 1 — the 3s node quadratic factored, roots marked */
const qchemCSol1 = (): string => {
  const p: string[] = []
  const X0 = 60, XS = 51, Z = 120, S = 3.0
  const xx = (rho: number): number => X0 + rho * XS
  const yy = (q: number): number => Z - q * S
  const q = (rho: number): number => 27 - 18 * rho + 2 * rho * rho
  p.push(qchemCTxt(280, 26, 'the 3s node quadratic q(ρ) = 27 − 18ρ + 2ρ²', 13, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(40, Z, 530, Z, qchemCPal.mid, 1.6, '5 4'))
  const pts: [number, number][] = []
  for (let i = 0; i <= 180; i++) {
    const rho = (i * 9) / 180
    pts.push([xx(rho), yy(q(rho))])
  }
  p.push(qchemCPoly(pts, qchemCPal.orange, 2.4))
  for (const [rho, lab] of [[1.901924, '1.901924a'], [7.098076, '7.098076a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), Z - 10, xx(rho), Z + 26, qchemCPal.amber, 1.8, '4 3'))
    p.push(qchemCDot(xx(rho), Z, qchemCPal.amber, 4))
    p.push(qchemCTxt(xx(rho), Z + 42, lab, 11.5, qchemCPal.amber, 'middle', '700'))
  }
  p.push(qchemCLine(40, 210, 530, 210, qchemCPal.ink, 1.6))
  for (const [rho, lab] of [[0, '0'], [3, '3a'], [6, '6a'], [9, '9a']] as [number, string][]) {
    p.push(qchemCLine(xx(rho), 210, xx(rho), 215, qchemCPal.ink, 1.5))
    p.push(qchemCTxt(xx(rho), 230, lab, 10.5, qchemCPal.ink, 'middle'))
  }
  p.push(qchemCTxt(280, 250, 'R₃₀ flips sign at each root: +, −, + across the three lobes — two radial nodes', 10.5, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(560, 260, 'The 3s node quadratic drawn to scale, crossing zero at 1.901924 and 7.098076 Bohr radii, the two node radii of the 3s orbital.', p)
}

/* Sol 2 — the virial ledger bar of the 1s ground state */
const qchemCSol2 = (): string => {
  const p: string[] = []
  const Z = 100, S = 4.3 // px per eV
  const tH = 13.605693 * S, vH = 27.211386 * S
  p.push(qchemCTxt(280, 24, 'the virial ledger of the 1s ground state', 13, qchemCPal.ink, 'middle', '700'))
  p.push(qchemCLine(50, Z + 13.605693 * 4.3, 510, Z + 13.605693 * 4.3, qchemCPal.mid, 1.6, '6 4'))
  p.push(qchemCTxt(510, Z + 13.605693 * 4.3 - 8, 'E₁ = −13.605693 eV', 11.5, qchemCPal.tealInk, 'end', '700'))
  p.push(qchemCLine(50, Z, 510, Z, qchemCPal.ink, 1.8))
  p.push(qchemCTxt(46, Z + 4, '0', 10.5, qchemCPal.ink, 'end'))
  p.push(qchemCRect(110, Z - tH, 64, tH, qchemCPal.green, qchemCPal.ink, 1.6))
  p.push(qchemCTxt(184, Z - tH / 2 + 4, '⟨T⟩ = +13.605693 eV', 12, qchemCPal.green, 'start', '700'))
  p.push(qchemCRect(110, Z, 64, vH, qchemCPal.teal, qchemCPal.ink, 1.6))
  p.push(qchemCTxt(184, Z + 92, '⟨V⟩ = −27.211386 eV', 12, qchemCPal.teal, 'start', '700'))
  p.push(qchemCTxt(280, 236, 'twice as deep as high: ⟨V⟩ = 2E₁, ⟨T⟩ = −E₁, and the two bars sum to E₁', 11, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(560, 250, 'The virial ledger: the kinetic bar rises 13.605693 electronvolts above zero, the potential bar falls 27.211386 below it at exactly twice the height, and their sum is the dashed energy line.', p)
}

/* Sol 3 — the 2p probability budget at its most-probable sphere 4a */
const qchemCSol3 = (): string => {
  const p: string[] = []
  const CX = 165, CY = 135, R = 92
  const Ri = R * Math.sqrt(0.371163)
  p.push(qchemCTxt(280, 24, 'the 2p probability budget at its most-probable sphere r = 4a', 13, qchemCPal.ink, 'middle', '700'))
  p.push(`<circle cx="${CX}" cy="${CY}" r="${R}" fill="${qchemCPal.white}" stroke="${qchemCPal.ink}" stroke-width="2"/>`)
  p.push(`<circle cx="${CX}" cy="${CY}" r="${qchemCR(Ri)}" fill="${qchemCPal.amberPanel}" stroke="${qchemCPal.amber}" stroke-width="2"/>`)
  p.push(qchemCDot(CX, CY, qchemCPal.ink, 3))
  p.push(qchemCTxt(CX, CY - 10, 'inside 4a', 11.5, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCTxt(CX, CY + 10, '0.371163', 12.5, qchemCPal.amber, 'middle', '700'))
  p.push(qchemCLine(CX + R, CY - 20, 330, CY - 22, qchemCPal.mid, 1.5, '3 3'))
  p.push(qchemCTxt(338, CY - 25, 'beyond 4a:', 12, qchemCPal.ink, 'start', '700'))
  p.push(qchemCTxt(338, CY - 6, '0.628837', 13, qchemCPal.orange, 'start', '700'))
  p.push(qchemCTxt(338, CY + 18, 'the mean ⟨r⟩ = 5a', 11, qchemCPal.tealInk, 'start'))
  p.push(qchemCTxt(338, CY + 36, 'lives out here', 11, qchemCPal.tealInk, 'start'))
  p.push(qchemCTxt(280, 248, '0.371163 inside the peak sphere, 0.628837 beyond — the tail owns the majority', 11, qchemCPal.tealInk, 'middle'))
  return qchemCSvg(560, 260, 'The 2p probability budget: an inner disc holding 0.371163 of the probability inside the most-probable sphere of radius 4a, the remaining 0.628837 in the outer region where the mean radius 5a sits.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemC: Lesson = {
  id: 'qchem-node-arithmetic',
  number: '4.3',
  title: 'The Node Arithmetic',
  concepts: ['radial node', 'angular node', 'radial distribution function', 'expectation value', 'virial theorem', 'most probable radius', 'penetration'],
  objectives: [
    'Count radial nodes as n − l − 1, angular nodes as l, total nodes as n − 1, and fill the whole census table for the n = 1 through n = 4 shells',
    'Locate the radial nodes exactly: the 2s node at 2a and the 3s nodes at 1.901924a and 7.098076a',
    'Compute the mean-radius ladder from ⟨r⟩ = (a/2)(3n² − l(l+1)) — 1.5a through 24a — and contrast it with the most-probable radii',
    'Verify the virial split ⟨V⟩ = 2E, ⟨T⟩ = −E on the ground state: −27.211386 eV and +13.605693 eV against the hartree 27.211386 eV',
    'Compute spherical-cap probabilities for the 1s state — including the famous 0.32332358 inside one Bohr radius — and the rms spread 1.732051a',
  ],
  prerequisites: ['qchem-spherical-separation', 'qchem-orbital-census'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    /* ================= section 1 ================= */
    { kind: 'heading', text: 'Nodes: Where the Wave Dies' },
    { kind: 'para', text: 'Lesson 4.2 split every hydrogen wavefunction into a radial factor and an angular factor, and the census lesson handed each orbital its quantum numbers $n$, $l$, $m_l$. This lesson watches what those factors do with their ZEROS. A wavefunction that dies on a surface is as informative as one that lives: the surfaces where $\\psi = 0$ exactly carve the orbital into lobes, fix its symmetry, and decide how closely the electron may press toward the nucleus. The GATE 2026 CY syllabus asks for atomic orbitals and the radial distribution function in one breath — and the node arithmetic is the grammar of both.' },
    { kind: 'para', text: 'A zero of the wavefunction is not merely a small value. On a node the probability density is exactly zero: the electron is never found there — not rarely, NEVER. Between two adjacent nodes the wavefunction changes sign, and that sign structure is what later decides which orbital combinations bond and which cancel. Node counting is therefore not bookkeeping trivia; it is the first thing a chemist should ask of any new orbital. Get the nodes right and the shape, the peaks and the chemistry follow.' },
    { kind: 'callout', tone: 'definition', title: 'Node — the surface of exactly zero probability density', text: 'An orbital is said to possess a node if the wavefunction vanishes identically on a surface — $\\psi = 0$ at every point of the surface — so that the probability density is exactly zero there and the electron is never detected on it. A node that is a sphere of radius $r_0$ about the nucleus is radial; a node that is a plane or a cone through the nucleus is angular. In symbols: radial nodes satisfy $R_{nl}(r_0) = 0$, angular nodes satisfy $Y_l^{m_l} = 0$ on the surface.' },
    { kind: 'para', text: 'The two families partition the node budget, and the partition is exact. The radial family lives in the factor $R_{nl}$: each member is a sphere $r = r_0$, invisible from any single direction but fatal on its shell. The angular family lives in the spherical harmonic $Y_l^{m_l}$: each member is a plane or cone of directions, present at every radius but only along certain angles. One family owns the radii, the other owns the directions, and neither can borrow from the other.' },
    { kind: 'para', text: 'For example, the n = 3 shell already shows the partition at work in all three of its shapes. The 3s orbital, with l = 0, hides both its nodes in the radial factor — two spheres, no angular surfaces at all. The 3p orbital, with l = 1, splits the budget: one angular plane through the nucleus plus one radial sphere. The 3d orbital, with l = 2, spends everything on shape — two angular surfaces, no radial sphere anywhere. Three orbitals, three splits, one constant total: two nodes each.' },
    { kind: 'terms', items: [
      { term: 'radial node', def: 'A radial node is said to be a sphere of radius r₀ on which the radial factor R_nl vanishes identically, so the whole wavefunction dies there. The count is n − l − 1; the 2s node at 2a and the 3s pair at 1.901924a and 7.098076a are the canonical examples.' },
      { term: 'angular node', def: 'An angular node is said to be a surface through the nucleus — a plane or a cone — on which the angular factor Y vanishes identically. The count equals l, and an angular node never costs a radius: planes and cones are direction-blind to distance.' },
      { term: 'radial distribution function', def: 'The radial distribution function is said to be the probability of finding the electron between r and r + dr regardless of direction: P(r) dr = r²|R_nl(r)|² dr. Nodes of R_nl are zeros of P(r); peaks of P(r) are the most-probable radii of the lesson’s second half.' },
      { term: 'annulus probability', def: 'An annulus probability is said to be the probability of lying between two radii, P(r₁ ≤ r ≤ r₂) — the difference of two cumulative cap probabilities, and the natural budget unit for shells of space in this lesson’s sixth section.' },
    ] },
    { kind: 'para', text: 'Every row of the n = 3 reading obeys one law, and the law is worth deriving before any table confirms it. The radial factor of a hydrogen orbital contains the associated Laguerre polynomial of order n − l − 1, a polynomial with exactly n − l − 1 real positive roots; each root is a sphere where the function dies. The angular factor contains l nodal surfaces — l cones when m_l = ±l, planes otherwise. Add the counts and the l cancels: (n − l − 1) + l = n − 1. Every hydrogen orbital of shell n carries exactly n − 1 nodes, whatever its shape, whatever its orientation, whatever the nuclear charge.' },
    { kind: 'equation', latex: 'N_{\\text{radial}} + N_{\\text{angular}} = (n - l - 1) + l = n - 1', note: 'the total-node law: add the two families and l cancels — every orbital of shell n carries exactly n − 1 nodes, independent of shape and of Z. The law is the audit key for the whole census table of section 2.' },

    /* ================= section 2 ================= */
    { kind: 'heading', text: 'The Census Table' },
    { kind: 'para', text: 'Arithmetic you can carry into an exam hall should be arranged so the eye can audit it. The table below lists all ten orbitals of the n = 1 through n = 4 shells with their radial, angular and total node counts. No entry is independent: every row re-derives itself from n and l in two subtractions and one addition. What the table buys is not information but confidence — ten rows, one law, zero exceptions.' },
    { kind: 'table', caption: 'The full node census of the n = 1 through n = 4 shells — ten orbitals, one law: radial (n − l − 1) + angular (l) = total (n − 1).', head: ['orbital', 'radial nodes (n − l − 1)', 'angular nodes (l)', 'total nodes (n − 1)'], rows: [
      ['1s', '0', '0', '0'],
      ['2s', '1', '0', '1'],
      ['2p', '0', '1', '1'],
      ['3s', '2', '0', '2'],
      ['3p', '1', '1', '2'],
      ['3d', '0', '2', '2'],
      ['4s', '3', '0', '3'],
      ['4p', '2', '1', '3'],
      ['4d', '1', '2', '3'],
      ['4f', '0', '3', '3'],
    ] },
    { kind: 'para', text: 'Figure F1 lays the same census out as a grid, because eyes audit pictures faster than tables. Each orbital is a row: green squares count radial nodes, teal squares count angular nodes, and the orange total at the right never budges from n − 1. Read the picture twice, once down and once across, and the law becomes muscle memory.' },
    { kind: 'figure', caption: 'Figure F1 — the census as a grid: every orbital of the n = 1 to n = 4 shells stacks its radial nodes (green squares) and angular nodes (teal squares) into the same total n − 1 (orange). Down the s column the radial count climbs 0, 1, 2, 3; across each shell the total never moves.', svg: qchemCFig1() },
    { kind: 'para', text: 'Now the reading drill, which is the actual exam skill. Down the s column the radial count climbs 0, 1, 2, 3: an s orbital of shell n owns n − 1 concentric spheres, nested like the layers of an onion with the nucleus at the core. Across any row the total is frozen — 1s at zero, the n = 2 pair at one, the n = 3 trio at two, the n = 4 quartet at three. And within a shell, radial and angular counts trade places exactly: whatever the angular family gains, the radial family surrenders.' },
    { kind: 'callout', tone: 'warn', title: 'm_l never multiplies nodes', text: 'The magnetic number m_l rotates nodes but never creates them: the 2p orbital has one angular node whether m_l = 0 (the xy plane) or m_l = ±1 (a cone). Counting nodes per m_l is the classic census slip — the node budget is set by n and l alone. Orientation is free; count is not.' },
    { kind: 'example', title: 'Illustration: reading one census row', steps: [
      'Sol. The problem: audit the 4p row of the census against the total-node law — radial n − l − 1, angular l, total n − 1.',
      'For example, take n = 4, l = 1: the radial count reads 4 − 1 − 1 = 2 spheres; the angular count is l = 1, a single plane; the total is 3.',
      'Cross-check against the table: the 4p row reads 2, 1, 3 — audit passed.',
      'The same audit on 4f: 4 − 3 − 1 = 0 radial, l = 3 angular, total 3 — the f orbital spends its entire budget on shape and keeps no radial sphere at all.',
    ], answer: '4p: 2 radial + 1 angular = 3 total nodes = n − 1; the law audits every row in two subtractions.' },

    /* ================= section 3 ================= */
    { kind: 'heading', text: 'Locating the Radial Nodes' },
    { kind: 'para', text: 'Counting nodes is bookkeeping; locating them is physics. The census grants the 2s orbital one radial sphere and the 3s two, but it is silent about where those spheres sit — and the radii are examinable to six decimals. The strategy is uniform for every case: write the radial factor, discard every factor that cannot vanish, and solve what remains. For hydrogen the polynomial factor does all the dying; the exponential does none.' },
    { kind: 'para', text: 'Work in the dimensionless radius ρ = r/a throughout this section, with a = a₀ = 5.2917721e-11 m = 0.5291772 Å, the Bohr radius of the NIST CODATA constants spine. In this variable the 1s exponential reads exp(−ρ), the 2s reads exp(−ρ/2), and the 3s reads exp(−ρ/3) — the decay slows as n climbs, and that slowing is precisely the tail that later inflates every mean radius in the ladder of section 4.' },
    { kind: 'derivation', title: 'The node of the 2s radial factor', statement: 'Show that the 2s orbital dies on exactly one sphere and locate that sphere exactly.', steps: [
      { label: 'Assemble the radial factor', formula: 'R_{20}(r) = \\frac{1}{2\\sqrt{2}\\,a^{3/2}}\\,(2 - \\rho)\\,e^{-\\rho/2}, \\quad \\rho = r/a', explanation: 'The 2s solution of the radial equation carries a normalization constant, a linear polynomial and an exponential — the three pieces the associated Laguerre machinery produces at n = 2, l = 0.' },
      { label: 'Kill the harmless factors', explanation: 'The normalization constant, 1 over 2√2 times a to the minus 3/2, never vanishes, and the exponential exp(−ρ/2) is positive for every finite radius — neither can kill the function. A node can only come from the polynomial factor.' },
      { label: 'Solve and convert', formula: '2 - \\rho = 0 \\;\\Rightarrow\\; \\rho = 2 \\;\\Rightarrow\\; r = 2a', explanation: 'One root, one sphere: the single radial node of the 2s orbital is the surface r = 2a — inside it the radial factor is positive, outside it negative, and the sign flip is exactly what a radial node means.' },
    ], result: 'the 2s node is the sphere $r = 2a$ — one sign flip, one lobe inside, one lobe outside, exactly as the census promised.' },
    { kind: 'para', text: 'The node at 2a is worth a pause, because it is chemistry, not decoration. An inner lobe hugs the nucleus inside 2a; an outer lobe carries the wavefunction’s sign out into bonding territory. Two s orbitals on neighboring atoms can add constructively or destructively depending on how their lobes meet — the whole vocabulary of sigma bonding and antibonding is the node arithmetic of this section wearing chemist’s clothes. And the node itself is forbidden ground: a 2s electron is never detected ON the sphere r = 2a, though it passes through it in every radial story told about it.' },
    { kind: 'derivation', title: 'The two nodes of the 3s radial factor', statement: 'Solve the 3s radial factor for its zeros and locate both spheres to six decimal places.', steps: [
      { label: 'Write the radial factor', formula: 'R_{30}(r) \\propto \\left(27 - 18\\rho + 2\\rho^2\\right)e^{-\\rho/3}, \\quad \\rho = r/a', explanation: 'At n = 3, l = 0 the Laguerre polynomial is quadratic — the census promised two radial nodes, and a quadratic carries exactly two roots.' },
      { label: 'Kill the exponential', explanation: 'exp(−ρ/3) never vanishes for finite r, so the nodes are the roots of the quadratic alone: 27 − 18ρ + 2ρ² = 0.' },
      { label: 'Solve the quadratic', formula: '\\rho = \\frac{18 \\pm \\sqrt{324 - 216}}{4} = \\frac{18 \\pm \\sqrt{108}}{4} = \\frac{9 \\pm 3\\sqrt{3}}{2}', explanation: 'The discriminant 324 − 216 = 108 = 36 × 3 keeps √3 in the answer — the exact form survives, irrational and proud.' },
      { label: 'Convert both roots to radii', formula: '\\sqrt{3} = 1.732051: \\quad r_1 = 1.901924\\,a, \\quad r_2 = 7.098076\\,a', explanation: 'The minus root is the inner node, the plus root the outer; both spheres sit exactly where the 3s curve crosses zero in Figure F2 below.' },
    ], result: 'the 3s orbital dies twice: $r = 1.901924\\,a$ and $r = 7.098076\\,a$ — two sign-flip spheres, +, −, + across the three lobes.' },
    { kind: 'para', text: 'The pair of roots is not symmetric, and the asymmetry is physics again. The inner node sits close to the core at 1.901924a, where the density is enormous; the outer node floats at 7.098076a, out where the distribution is thin. Between them the middle lobe runs negative — its deepest excursion barely a seventh of the core peak’s height — and beyond the outer node a small positive lobe stretches the tail past 15a. Figure F2 shows both s curves to scale, and the scale is the honest teacher: the 3s core towers, the lobes whisper.' },
    { kind: 'figure', caption: 'Figure F2 — the 2s and 3s radial wavefunctions drawn to scale against r in units of a: the 2s dies once, at r = 2a; the 3s dies twice, at r = 1.901924a and r = 7.098076a, with a tall core peak, a negative middle lobe and a small positive outer lobe. The exponential factor never reaches zero — every node is a zero of the polynomial factor.', svg: qchemCFig2() },
    { kind: 'para', text: 'The census hides one more structural fact: why 2p, 3d and 4f carry no radial nodes at all. Every radial factor opens with $\\rho^l$ — the wavefunction is pinned to zero at the nucleus for any l above zero, pinned so hard that the polynomial that follows starts from that pin. For the circular states, l = n − 1, the Laguerre polynomial degenerates to a constant: nothing is left to change sign, so the radial factor never dies at any finite radius. The radial distribution of a circular state rises once from zero, peaks once at n²a, and decays once to infinity — one clean hump. That is precisely why 2p at 4a, 3d at 9a and 4f at 16a are the cleanest peaks in the chapter and lesson 4.5’s favorite witnesses.' },

    /* ================= section 4 ================= */
    { kind: 'heading', text: 'Where the Electron Lives: Mean versus Most Probable' },
    { kind: 'para', text: 'Two radii compete for the title of where the electron lives, and they are not the same number. The most probable radius is where the radial distribution P(r) peaks — the likeliest single shell for one detection. The mean radius ⟨r⟩ is the centroid — the average distance over every possible detection, each weighted by its probability. The two coincide only for symmetric distributions, and hydrogen’s exponential tail is pure asymmetry: every mean in this lesson sits beyond its peak.' },
    { kind: 'derivation', title: 'The mean-radius ladder', statement: 'Carry out the expectation-value integral of r for a general hydrogen orbital, and price the whole ten-orbital ladder from the result.', steps: [
      { label: 'State the integral', formula: '\\langle r \\rangle_{nl} = \\int_0^{\\infty} r\\,|R_{nl}(r)|^2\\,r^2\\,dr', explanation: 'The spherical separation of lesson 4.2 contributes the measure r²; the extra factor r is what an average of distance demands. The angular part integrates to one — the mean is blind to m_l and to orientation.' },
      { label: 'Insert the Laguerre machinery', formula: '\\langle r \\rangle_{nl} = \\frac{a}{2}\\left(3n^2 - l(l+1)\\right)', explanation: 'Three standard Laguerre integrals collapse into one line: the mean depends on n and l and on nothing else — not on m_l, not on the orientation, not separately on Z (the Bohr radius a already carries the Z scaling).' },
      { label: 'Run the ladder', explanation: '1s 1.5a; 2s 6a; 2p 5a; 3s 13.5a; 3p 12.5a; 3d 10.5a; 4s 24a; 4p 23a; 4d 21a; 4f 18a. Ten orbitals, two rules visible at once: down the s column the mean runs as 1.5n²a, and within each shell it falls as l(l+1) grows.' },
    ], result: '$\\langle r \\rangle = \\frac{a}{2}(3n^2 - l(l+1))$ — at fixed n the mean shrinks as l climbs: the 4s electron averages 24a, its 4f partner only 18a.' },
    { kind: 'equation', latex: '\\langle r \\rangle = \\frac{a}{2}\\left(3n^2 - l(l+1)\\right)', note: 'the mean-radius rule: 2s 6a against 2p 5a, 3s 13.5a against 3d 10.5a — at fixed n, the larger the l(l+1) subtracted, the smaller the centroid. Penetration is this subtraction made physical.' },
    { kind: 'para', text: 'The ladder rewards a slow read. Climb the shells at l = 0 and the means run 1.5a, 6a, 13.5a, 24a — near enough to 1.5n²a that the eye can extrapolate any s orbital without the formula. Hold the shell fixed and raise l instead: each step subtracts l(l+1) from 3n² and pulls the mean inward, because the centrifugal barrier of lesson 4.2 pushes amplitude away from the nucleus as angular momentum grows. The s electron penetrates to the very core; the f electron barely gets past the fence. The centroid remembers both tendencies in one number.' },
    { kind: 'para', text: 'For example, the circular states — the l = n − 1 orbitals — make the mean-versus-peak contrast crisp, because their radial distributions have a single clean hump and no node to blur the story. Three of them anchor the bridge to lesson 4.5, where the peaks become the star of the show:' },
    { kind: 'list', marker: 'roman', items: [
      'the 2p electron (n = 2, l = 1): mean 5a, most-probable radius 4a — the peak of its r⁴ exp(−r/a) distribution, and the sphere whose interior holds only 0.371163 of its probability;',
      'the 3d electron (n = 3, l = 2): mean 10.5a against a peak at 9a = n²a — no radial node anywhere, one clean hump, and still a full 1.5a of tail tax;',
      'the 4f electron (n = 4, l = 3): mean 18a against a peak at 16a = n²a — the least penetrating orbital of its shell, yet two whole Bohr radii of skirt beyond its crest.',
    ] },
    { kind: 'para', text: 'Figure F3 draws the whole ladder as ten bars — s states in green, p in teal, d in amber, f in orange. The staircase rises across each shell and drops within it, and the drop is the penetration effect drawn to scale: the 4f bar stands a full six Bohr radii shorter than the 4s bar of its own shell. No diagram in this chapter compresses more examinable arithmetic into one frame.' },
    { kind: 'figure', caption: 'Figure F3 — the mean-radius ladder ⟨r⟩ = (a/2)(3n² − l(l+1)) for all ten orbitals: 1.5a, 6a, 5a, 13.5a, 12.5a, 10.5a, 24a, 23a, 21a, 18a. Within one shell the bars fall as l climbs — penetration in one picture.', svg: qchemCFig3() },
    { kind: 'callout', tone: 'insight', title: 'One formula, two physics lessons', text: 'The ladder’s two behaviors are one physics: the nuclear pull writes the n² growth into every mean (the 1.5n²a climb of the s column), and the centrifugal barrier writes the l(l+1) subtraction (the fall within each shell). Penetration is not a vague metaphor — it is the term l(l+1), priced in Bohr radii. When an exam asks why 4s dwarfs 4f, the answer is one subtraction: 48a/2 against 36a/2.' },
    { kind: 'para', text: 'For the ground state the contrast is starkest of all: mean 1.5a, most probable radius a. The 1s electron is more likely to be detected at r = a than at any other single radius, yet its average distance is half a Bohr radius farther out. Nothing is contradictory in the pair: the crest is where the population is densest, the centroid is where it balances, and the exponential skirt — nearly a quarter of the probability beyond 2a, as section 6 will price — tips the balance outward. Every entry of the ladder carries the same tail tax, which is why mean stands above peak throughout.' },

    /* ================= section 5 ================= */
    { kind: 'heading', text: 'The Virial Split' },
    { kind: 'para', text: 'The energy ledger of a bound electron carries two entries — kinetic and potential — and most of quantum mechanics prices them by separate, painful integrals. For the Coulomb field it never has to: the virial theorem welds the two entries together, so one computed energy prices both. The weld is exact, it is stationary-state, and it is one of the few places where a quantum answer can be audited with nothing more than arithmetic.' },
    { kind: 'equation', latex: '\\langle 1/r \\rangle = \\frac{1}{n^2 a}', note: 'the Coulomb ledger: the mean inverse radius depends on n alone. Combined with ⟨V⟩ = −(e²/4πε₀)⟨1/r⟩ it rebuilds the ladder E_n = −13.605693/n² eV without ever pricing ⟨T⟩ separately — on the ground state ⟨1/r⟩ = 1/a and the potential debt is exactly one hartree.' },
    { kind: 'derivation', title: 'The virial split of the Coulomb energy', statement: 'Derive ⟨V⟩ = 2E_n and ⟨T⟩ = −E_n for any stationary state of the hydrogen atom, then price the ground-state ledger.', steps: [
      { label: 'State the theorem for the 1/r field', formula: '2\\langle T \\rangle + \\langle V \\rangle = 0', explanation: 'For a potential that grows as r to the power k, the virial relation reads 2⟨T⟩ = k⟨V⟩. The Coulomb field has k = −1, so 2⟨T⟩ = −⟨V⟩ — the kinetic and potential entries are locked in a fixed 2 : 1 opposition.' },
      { label: 'Add the definition of total energy', formula: '\\langle T \\rangle + \\langle V \\rangle = E_n', explanation: 'The total energy is the sum of its two stationary-state entries, and the spectrum already prices it: E_n = −13.605693/n² eV from the measured ladder of lesson 4.1.' },
      { label: 'Solve the pair', formula: '\\langle V \\rangle = 2E_n, \\qquad \\langle T \\rangle = -E_n', explanation: 'Two linear equations, two entries: the potential carries twice the total, negatively; the kinetic carries the total, positively. No wavefunction integral was harmed in the making of this result.' },
      { label: 'Price the ground state', formula: '\\langle V \\rangle = -27.211386\\ \\text{eV}, \\qquad \\langle T \\rangle = +13.605693\\ \\text{eV}', explanation: 'E₁ = −13.605693 eV, so the potential debt is −27.211386 eV and the kinetic credit +13.605693 eV. The debt’s size, 27.211386 eV, is the hartree — the atomic unit in which the rest of this book’s energies are quoted.' },
    ], result: '$\\langle V \\rangle = 2E_n$ and $\\langle T \\rangle = -E_n$: the ground state runs −27.211386 eV of potential against +13.605693 eV of kinetic, net −13.605693 eV — a 2 : 1 split, exact.' },
    { kind: 'para', text: 'The hartree deserves a sentence of dignity. One hartree is 27.211386 eV — twice the ground-state binding energy, the natural energy unit of the NIST CODATA atomic scale, the bracket in which ionizations and bond energies are denominated. On the ground state of hydrogen the books read cleanly: ⟨V⟩ = −1 hartree exactly, ⟨T⟩ = +0.5 hartree, E₁ = −0.5 hartree. Any table of atomic energies you will ever consult is written in this split’s currency.' },
    { kind: 'callout', tone: 'theorem', title: 'The virial theorem holds for every stationary Coulomb state', text: 'The split ⟨V⟩ = 2E_n, ⟨T⟩ = −E_n is not a ground-state accident. It holds for every stationary state of a 1/r potential — every n, every l, every m_l — and equally for every hydrogen-like ion, where rescaling by Z² moves the energies but never the ratio. What it refuses is anything non-stationary or non-Coulomb: a superposition of two shells keeps no such ledger, and a harmonic-oscillator field, with k = +2, splits 1 : 1 instead. The 2 : 1 ratio is the fingerprint of the inverse-square force itself.' },
    { kind: 'callout', tone: 'warn', title: 'The classic slip: doubling the wrong entry', text: 'The split is 2 : 1 with signs attached: ⟨V⟩ = 2E_n is negative, ⟨T⟩ = −E_n is positive. The common exam error prices the kinetic share as +27.211386 eV by doubling the magnitude on the wrong side — the kinetic entry is the SMALLER one, always. And the theorem audits stationary states only: a wave packet mid-collapse owes no virial ledger until it settles into an eigenstate.' },
    /* ================= section 6 ================= */
    { kind: 'heading', text: 'Spherical Cap Probabilities' },
    { kind: 'para', text: 'Nodes counted, averages priced — one ancient question remains. Draw a sphere of radius R about the nucleus: what is the chance of catching a ground-state electron inside it? The answer is a spherical cap probability, a single integral with a closed form, and its witnesses are among the most-quoted numbers in atomic physics. This section derives the form and then audits every witness against it.' },
    { kind: 'derivation', title: 'The spherical cap probability of the 1s state', statement: 'Integrate the 1s probability density over the ball r ≤ R and obtain the cumulative closed form behind every witness of this lesson.', steps: [
      { label: 'Set up the ball integral', formula: 'P(r \\le R) = \\int_0^R \\frac{1}{\\pi a^3}\\,e^{-2r/a}\\,4\\pi r^2\\,dr', explanation: 'The normalized 1s density is 1/(πa³) times the exponential of −2r/a; the 4πr² dr is the shell volume of the radial distribution, direction already averaged away by the spherical symmetry.' },
      { label: 'Swap to the dimensionless variable', formula: '\\rho = r/a: \\quad P = 4\\int_0^{\\rho_0} \\rho^2 e^{-2\\rho}\\,d\\rho', explanation: 'With ρ = r/a and ρ₀ = R/a the a³ factors cancel and the integral is pure dimensionless mathematics — the Bohr radius never appears inside the working, only in the final translation back to radii.' },
      { label: 'Integrate by parts, twice', formula: '\\int \\rho^2 e^{-2\\rho}\\,d\\rho = -\\tfrac{1}{2}\\rho^2 e^{-2\\rho} - \\tfrac{1}{2}\\rho e^{-2\\rho} - \\tfrac{1}{4}e^{-2\\rho}', explanation: 'Each integration by parts peels one power of ρ into the exponential; the boundary term at infinity dies because the exponential out-decays any polynomial.' },
      { label: 'Assemble and normalize', formula: 'P(r \\le \\rho_0 a) = 1 - e^{-2\\rho_0}\\left(1 + 2\\rho_0 + 2\\rho_0^2\\right)', explanation: 'As ρ₀ runs to infinity the bracket vanishes under the exponential and P runs to 1 — the normalization check; at ρ₀ = 0 the probability is 0. The cumulative curve is the one drawn in Figure F4 below.' },
      { label: 'Run the witnesses', explanation: 'ρ₀ = 1: 1 − 5e⁻² = 0.32332358. ρ₀ = 2: 1 − 13e⁻⁴ = 0.76189669. ρ₀ = 1/2: 1 − 2.5e⁻¹ = 0.08030140. Three radii, three closed-form decimals, zero numerics needed.' },
    ], result: '$P(r \\le \\rho a) = 1 - e^{-2\\rho}(1 + 2\\rho + 2\\rho^2)$ — the famous 0.32332358 inside one Bohr radius, 0.76189669 inside two, 0.08030140 inside half of one.' },
    { kind: 'para', text: 'Figure F4 plots the cumulative curve from 0 to 3 Bohr radii and marks its witnesses on the climb. Every decimal the lesson quotes about the 1s electron is one height on this curve, and the three marked heights — a third of the way up at a, three-quarters at 2a, a tenth at a/2 — are worth memorizing as a shape, not just as strings of digits.' },
    { kind: 'figure', caption: 'Figure F4 — the 1s cumulative probability P(r ≤ ρa) = 1 − exp(−2ρ)(1 + 2ρ + 2ρ²): 0.32332358 has accumulated inside one Bohr radius, 0.43857311 more arrives in the annulus out to 2a, 0.23810331 remains beyond, and only 0.08030140 lives inside a/2.', svg: qchemCFig4() },
    { kind: 'para', text: 'Read the witnesses off Figure F4 one at a time, because each teaches a different lesson about volume versus density. Inside one Bohr radius the answer is 0.32332358: the density is largest exactly at the nucleus, yet only 32.33 percent of the probability fits inside the first Bohr shell — the sphere is too small a stage for its own star. Push the boundary to 2a and the cumulative climbs to 0.76189669; the annulus between a and 2a contributed 0.43857311 all by itself, the single richest shell of space the ground state owns.' },
    { kind: 'para', text: 'At the other extreme, shrink the boundary to a/2: the inner core holds only 0.08030140. The paradox is instructive — the density near the nucleus dwarfs everything farther out, but a sphere of radius a/2 carries one-eighth the volume of the a-sphere, and volume is the multiplier that turns density into probability. Probability is a census of space, not a census of density; every mispriced cap answer on every exam is a casualty of forgetting which one integrates.' },
    { kind: 'para', text: 'Aim the same spherical question at the 2p electron and the point sharpens. Its radial distribution climbs as r⁴ and peaks at 4a, yet the sphere r ≤ 4a holds only 0.371163 of its probability — the closed form 1 − (103/3)e⁻⁴, confirmed by direct numeric summation of the dimensionless integral. Nearly 63 percent of the 2p electron lives beyond its own most-probable sphere, out where its mean radius of 5a sits. Peaks advertise; tails decide.' },
    { kind: 'example', title: 'Illustration: the annulus arithmetic', steps: [
      'Sol. The problem: using the two cap witnesses alone, build the full probability budget of the ground state over the three regions — inside a, the annulus a to 2a, and beyond 2a.',
      'For example, start from the caps: P(r ≤ a) = 0.32332358 and P(r ≤ 2a) = 0.76189669, both closed forms of the cumulative law.',
      'The annulus is a subtraction: 0.76189669 − 0.32332358 = 0.43857311 — no new integral needed, budgets inherit.',
      'The tail closes the books: 1 − 0.76189669 = 0.23810331, and indeed 0.32332358 + 0.43857311 + 0.23810331 = 1.00000000.',
      'The ranking — annulus first, core second, tail third — is the volume-versus-density contest of this section in its purest form.',
    ], answer: 'core 0.32332358 + annulus 0.43857311 + tail 0.23810331 = 1.00000000 — the annulus owns the largest share.' },

    /* ================= section 7 ================= */
    { kind: 'heading', text: 'The rms Radii and the Spread' },
    { kind: 'para', text: 'A centroid without a spread describes a crowd poorly, and a mean radius without a second moment describes an orbital just as poorly. The mean square ⟨r²⟩ is the natural next rung: it weights the far tail even more brutally than the mean does, and its square root — the rms radius — is the single number that measures how far the electron’s probability mass truly reaches.' },
    { kind: 'derivation', title: 'The rms radius and the spread', statement: 'Compute the second moment ⟨r²⟩ for a general hydrogen orbital, run its ten-row ladder, and set the rms radii against the means of section 4.', steps: [
      { label: 'Define the second moment', formula: '\\langle r^2 \\rangle_{nl} = \\int_0^{\\infty} r^2\\,|R_{nl}(r)|^2\\,r^2\\,dr = \\frac{a^2 n^2}{2}\\left(5n^2 + 1 - 3l(l+1)\\right)', explanation: 'The same measure as before with one more power of r, and the Laguerre machinery again collapses the integral into a polynomial rule in n and l — no m_l, no orientation.' },
      { label: 'Run the ladder', explanation: '1s 3a²; 2s 42a²; 2p 30a²; 3s 207a²; 3p 180a²; 3d 126a²; 4s 648a²; 4p 600a²; 4d 504a²; 4f 360a². The mean squares run as n⁴ — the tail’s leverage grows fast with size.' },
      { label: 'Take the root and compare', formula: '\\text{rms}_{1s} = \\sqrt{3}\\,a = 1.732051\\,a, \\qquad \\text{rms}_{2p} = \\sqrt{30}\\,a = 5.477226\\,a', explanation: 'The 1s rms of 1.732051a stands against a mean of 1.5a; the 2p rms of 5.477226a against a mean of 5a. In both cases the rms beats the mean, and the gap is the variance made visible.' },
    ], result: '$\\sqrt{\\langle r^2 \\rangle}$ exceeds $\\langle r \\rangle$ on every rung — 1.732051a against 1.5a for 1s, 5.477226a against 5a for 2p — because the exponential tail skews every hydrogen radial distribution outward.' },
    { kind: 'table', caption: 'The second moment ⟨r²⟩ and the mean radius ⟨r⟩ for the ten orbitals of the census — the raw material of the rms comparison.', head: ['orbital', '⟨r²⟩', 'mean radius ⟨r⟩'], rows: [
      ['1s', '3a²', '1.5a'],
      ['2s', '42a²', '6a'],
      ['2p', '30a²', '5a'],
      ['3s', '207a²', '13.5a'],
      ['3p', '180a²', '12.5a'],
      ['3d', '126a²', '10.5a'],
      ['4s', '648a²', '24a'],
      ['4p', '600a²', '23a'],
      ['4d', '504a²', '21a'],
      ['4f', '360a²', '18a'],
    ] },
    { kind: 'para', text: 'The rms-versus-mean honesty first: the rms always wins, on every rung of the ladder. A mean is a centroid; the rms, built from squares, hands the far tail a louder vote — and hydrogen’s tail always votes. The two pinned witnesses fix the pattern: 1.732051a against 1.5a for the ground state, 5.477226a against 5a for the 2p. Read the ratio instead of the gap and a subtler fact surfaces: the relative spread rms/mean actually falls along the ladder, from about 1.155 on 1s to about 1.054 on 4f. Absolute wobble grows with size; relative wobble shrinks — big orbitals are loose in Bohr radii but disciplined in percent.' },
    { kind: 'formula', name: 'Node census', latex: 'N_{\\text{radial}} = n - l - 1, \\quad N_{\\text{angular}} = l, \\quad N_{\\text{total}} = n - 1', note: 'the audit key of the whole lesson — fill any census row from two subtractions and one addition.' },
    { kind: 'formula', name: 'Mean radius', latex: '\\langle r \\rangle = \\frac{a}{2}\\left(3n^2 - l(l+1)\\right)', note: 'the centroid ladder 1.5a through 24a; at fixed n it falls as l(l+1) grows — penetration priced.' },
    { kind: 'formula', name: '1s cap probability', latex: 'P(r \\le \\rho a) = 1 - e^{-2\\rho}\\left(1 + 2\\rho + 2\\rho^2\\right)', note: 'witnesses 0.32332358 at ρ = 1, 0.76189669 at ρ = 2, 0.08030140 at ρ = 1/2; the annulus 0.43857311 and the tail 0.23810331 follow by subtraction.' },
    { kind: 'formula', name: 'Second moment', latex: '\\langle r^2 \\rangle = \\frac{a^2 n^2}{2}\\left(5n^2 + 1 - 3l(l+1)\\right)', note: 'rms 1.732051a for 1s and 5.477226a for 2p — the rms always exceeds the mean.' },
    { kind: 'callout', tone: 'exam', title: 'Priced here, verbatim', text: 'GATE CY 2026, Section-1 Structure, lists: ‘Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function.’ — this lesson is where that line is paid: the census table, the node radii, the mean-radius ladder and the radial-distribution witnesses all live above. CSIR-NET chemical sciences lists: ‘exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.’ — the hydrogen-atom clause is this chapter’s ground and the shapes clause is the census itself. NEET-UG and JEE Main drill the node counts n − l − 1, l and n − 1 as one-liners; CUET has asked the 32.33 percent witness directly. Exam-style: know 1.901924a, 7.098076a, the ladder 1.5a through 24a, and 0.32332358 cold.' },
    { kind: 'para', text: 'One bridge closes the lesson. The node arithmetic, the ladders and the ledger above are properties of the orbital alone — the wavefunction knows nothing yet of the electron’s private spin. Lesson 4.4 adds that spin and doubles every census this lesson built; lesson 4.5 will revisit the peaks first met here at 4a, 9a and 16a. The numbers will survive both additions — that is what makes them arithmetic.' },

    /* ================= quiz ================= */
    { kind: 'quiz', title: 'Self-check', items: [
      { q: 'A hydrogen orbital has quantum numbers n and l. Its TOTAL number of nodes (radial plus angular) is:',
        options: ['n − 1, independent of l', 'n − l − 1', 'l', 'n² − 1', '2n²'],
        answer: 0,
        explain: 'Radial nodes contribute n − l − 1 and angular nodes contribute l; added, the l cancels and the total is n − 1 for every orbital of shell n. The distractors are the radial count alone, the angular count alone, and shell-capacity formulas — none is the node total. Z never enters: the node arithmetic is pure hydrogen topology.' },
      { q: 'The two radial nodes of the 3s orbital sit at radii:',
        options: ['a and 2a', '1.901924a and 7.098076a', '1.5a and 13.5a', '3a and 6a', 'nowhere — 3s has no radial nodes'],
        answer: 1,
        explain: 'The 3s radial factor is proportional to (27 − 18ρ + 2ρ²) exp(−ρ/3); the exponential never vanishes, and the quadratic’s roots are (9 ± 3√3)/2, giving 1.901924a and 7.098076a. The 1.5a and 13.5a pair quotes mean radii, not nodes, and the census guarantees 3s exactly two radial spheres (n − l − 1 = 2).' },
      { q: 'Within the n = 4 shell, which orbital has the SMALLEST mean radius?',
        options: ['4s, at 24a', '4p, at 23a', '4d, at 21a', 'they all share one mean radius', '4f, at 18a'],
        answer: 4,
        explain: '⟨r⟩ = (a/2)(3n² − l(l+1)) falls as l(l+1) grows: 4s subtracts 0, 4p subtracts 2, 4d subtracts 6, 4f subtracts 12, so the ladder runs 24a, 23a, 21a, 18a and 4f sits lowest. The equal-radius option confuses the shell with its orbitals — penetration, not n alone, separates the means within one shell.' },
      { q: 'For the hydrogen ground state, the virial theorem splits the total energy E₁ = −13.605693 eV as:',
        options: ['⟨V⟩ = −27.211386 eV and ⟨T⟩ = +13.605693 eV', '⟨V⟩ = −13.605693 eV and ⟨T⟩ = −13.605693 eV', '⟨V⟩ = +13.605693 eV and ⟨T⟩ = −27.211386 eV', '⟨V⟩ = 0 and ⟨T⟩ = E₁', 'the split cannot be fixed without numerics'],
        answer: 0,
        explain: 'For the Coulomb field 2⟨T⟩ + ⟨V⟩ = 0, and with ⟨T⟩ + ⟨V⟩ = E₁ the pair solves to ⟨V⟩ = 2E₁ = −27.211386 eV and ⟨T⟩ = −E₁ = +13.605693 eV. Kinetic energy is positive by construction — a negative-kinetic option betrays the uncertainty principle — and the split follows from the theorem, not from numerics.' },
      { q: 'The probability that a ground-state hydrogen electron lies within ONE Bohr radius of the nucleus is:',
        options: ['exactly 0.5', '0.67667642', '0.91969860', '0.32332358', '0.08030140'],
        answer: 3,
        explain: 'P(r ≤ a) = 1 − 5e⁻² = 0.32332358 — the famous witness of the cap formula. 0.67667642 is the complement 5e⁻², the probability OUTSIDE a; 0.91969860 is 2.5e⁻¹, the complement of the inner core; 0.08030140 is the probability inside a/2. With continuous densities, volume — not density alone — is the arbiter.' },
    ] },

    /* ================= exercises ================= */
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Compute the mean radius ⟨r⟩ of the 2p orbital from the ladder formula, then explain in one sentence why the answer exceeds the 2p most-probable radius of 4a.', solution: [
          'Sol. Split: the formula, the plug-in, the tail that pulls.',
          'The formula from the lesson: ⟨r⟩ = (a/2)(3n² − l(l+1)) — the centroid of the radial distribution.',
          'Plug in n = 2, l = 1: 3n² = 12 and l(l+1) = 2, so ⟨r⟩ = (a/2)(12 − 2) = (a/2)(10) = 5a.',
          'The contrast: the 2p radial distribution peaks at r = 4a, yet the mean sits at 5a — the exponential tail beyond the peak drags the average outward, and a mean is a centroid, never a crest.',
        ], answer: '⟨r⟩(2p) = 5a — larger than the 4a peak because the radial tail outweighs the inner deficit: the mean is a centroid, not a crest.' },
        { q: 'Compute the mean radius of the 3d orbital and state both its node count and its most-probable radius. Which of the three numbers would you quote for how far away the 3d electron lives, and why is the question honestly ambiguous?', solution: [
          'Sol. Split: the plug-in, the census, the honesty.',
          'Plug in n = 3, l = 2: 3n² = 27 and l(l+1) = 6, so ⟨r⟩ = (a/2)(27 − 6) = (a/2)(21) = 10.5a.',
          'The census: radial nodes n − l − 1 = 0 and angular nodes l = 2 — the 3d spends its whole node budget on shape, two cones, and keeps no radial sphere.',
          'Most probable: the circular-state rule puts the 3d radial peak at n²a = 9a.',
          'The honesty: mean 10.5a and peak 9a answer different questions — the mean is the centroid of the whole distribution, the peak is where a single detection is most likely, and neither is the distance.',
        ], answer: '⟨r⟩(3d) = 10.5a; nodes 0 radial + 2 angular; most-probable radius 9a — mean and peak differ, so how far needs a convention.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute ⟨r⟩ for the 3s orbital and for the 3d orbital, and use the two node counts to explain why the s electron’s mean radius is the largest in the n = 3 shell.', solution: [
          'Sol. Split: two plug-ins, then the census as the why.',
          'For 3s: n = 3, l = 0 gives ⟨r⟩ = (a/2)(27 − 0) = 13.5a.',
          'For 3d: the same shell with l = 2 gives (a/2)(27 − 6) = 10.5a — the ladder falls as l climbs.',
          'The census why: the 3s orbital carries two radial nodes at 1.901924a and 7.098076a, and beyond the outer node sits a live outer lobe whose tail reaches past 15a; the 3d has no radial nodes and no such far skirt.',
          'So the s electron both penetrates the core and haunts the outskirts — and both ends of that reach inflate its centroid to 13.5a, the shell maximum.',
        ], answer: '⟨r⟩(3s) = 13.5a against ⟨r⟩(3d) = 10.5a — the s orbital’s two radial nodes open an outer lobe whose tail inflates the mean.' },
        { q: 'The 4f electron is a circular-state electron. Compute its mean radius and its most-probable radius from the two rules of this lesson, and verify that the gap between them is exactly 2a.', solution: [
          'Sol. Split: the mean rule, the peak rule, the gap.',
          'Mean: ⟨r⟩ = (a/2)(3n² − l(l+1)) with n = 4, l = 3 — 3n² = 48, l(l+1) = 12, so ⟨r⟩ = (a/2)(48 − 12) = (a/2)(36) = 18a.',
          'Peak: the circular rule puts the radial maximum of any l = n − 1 state at n²a = 16a — the same rule that parked 2p at 4a and 3d at 9a.',
          'The gap: 18a − 16a = 2a, and it is the familiar tail tax — even the least-penetrating orbital of the shell carries an exponential skirt that lifts its centroid two Bohr radii beyond its crest.',
        ], answer: '⟨r⟩(4f) = 18a and peak 16a = n²a — the circular-state gap is exactly 2a, pure tail.' },
        { q: 'For the ground state of hydrogen, derive the probability that the electron lies within one Bohr radius of the nucleus, and interpret the result against the half-and-half intuition a classical shell model would suggest.', solution: [
          'Sol. Split: the cap formula, the witness, the interpretation.',
          'The cap formula of the lesson: P(r ≤ ρa) = 1 − exp(−2ρ)(1 + 2ρ + 2ρ²); at ρ = 1 it reads P(r ≤ a) = 1 − exp(−2)(1 + 2 + 2) = 1 − 5e⁻².',
          'Evaluate: e⁻² = 0.13533528, so 5e⁻² = 0.67667642 and P = 1 − 0.67667642 = 0.32332358.',
          'The interpretation: barely 32.33 percent inside a — the classical picture of a compact electron shell half-in and half-out is refuted; the density concentrates near the nucleus, but the volume of the outer shells of space wins the census.',
        ], answer: 'P(r ≤ a) = 1 − 5e⁻² = 0.32332358 — under one-third, not one-half: a nucleus-hugger with a long skirt.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive the INNER radial node of the 3s orbital: write the radial factor, discard the harmless terms, solve the quadratic, and quote the radius to six decimal places.', solution: [
          'Sol. Split: the factor, the exponential, the quadratic, the number.',
          'The 3s radial factor: R₃₀ ∝ (27 − 18ρ + 2ρ²) exp(−ρ/3) with ρ = r/a — a quadratic times an exponential.',
          'Discard the harmless: exp(−ρ/3) is positive for every finite r, so nodes come only from the quadratic.',
          'Solve 2ρ² − 18ρ + 27 = 0: ρ = (18 ± √(324 − 216))/4 = (18 ± √108)/4 = (9 ± 3√3)/2.',
          'The inner root: (9 − 3√3)/2 = (9 − 5.196152)/2 = 1.901924, and since ρ = r/a the inner node is the sphere r = 1.901924a.',
        ], answer: 'inner 3s node: r = 1.901924a — the smaller root of 27 − 18ρ + 2ρ² = 0.',
        figures: [{ caption: 'the 3s node quadratic q(ρ) = 27 − 18ρ + 2ρ² drawn to scale, its two roots crossing zero at ρ = 1.901924 and ρ = 7.098076 — the inner and outer node radii in units of a.', svg: qchemCSol1() }] },
        { q: 'Continue the same quadratic to the OUTER 3s node, then map the sign of R₃₀ in the three regions it cuts: inside the inner node, between the nodes, and beyond the outer node.', solution: [
          'Sol. Split: the outer root, then the sign map.',
          'The outer root: (9 + 3√3)/2 = (9 + 5.196152)/2 = 7.098076, so the outer node is the sphere r = 7.098076a.',
          'The sign map: at ρ = 0 the quadratic reads 27, positive — so R₃₀ is positive inside 1.901924a.',
          'Between the nodes the quadratic dips negative (its vertex sits at ρ = 4.5 with value −13.5), so R₃₀ is negative on 1.901924a below r below 7.098076a.',
          'Beyond 7.098076a the quadratic is positive again and only the exponential tames it: R₃₀ positive — the far outer lobe where the 3s tail lives and where the mean radius gathers its excess.',
        ], answer: 'outer 3s node: r = 7.098076a; sign pattern +, −, + across the three regions — the two sign flips ARE the two radial nodes.' },
        { q: 'How likely is a ground-state electron to be found beyond TWO Bohr radii? Derive the tail probability from the cap formula and quote it to eight decimal places.', solution: [
          'Sol. Split: the cap at ρ = 2, then the tail.',
          'Cap formula at ρ = 2: P(r ≤ 2a) = 1 − exp(−4)(1 + 4 + 8) = 1 − 13e⁻⁴.',
          'Evaluate: e⁻⁴ = 0.01831564, so 13e⁻⁴ = 0.23810331 and P(r ≤ 2a) = 0.76189669.',
          'The tail: P(r above 2a) = 1 − 0.76189669 = 0.23810331 — nearly a quarter of the ground-state probability lives beyond two Bohr radii.',
          'Check: the same 13e⁻⁴ is the lesson’s pinned witness, and the annulus exercise turns the two caps into a full budget of space.',
        ], answer: 'P(r above 2a) = 13e⁻⁴ = 0.23810331 — 23.81 percent of the 1s probability lies beyond 2a.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Build the probability budget of the ground state for the annulus a to 2a: combine the two cap witnesses of this lesson, quote the annulus probability, and say which of the three regions — core, annulus, tail — owns the largest share.', solution: [
          'Sol. Split: cap minus cap, then the budget.',
          'Inside a: P(r ≤ a) = 1 − 5e⁻² = 0.32332358. Within 2a: P(r ≤ 2a) = 1 − 13e⁻⁴ = 0.76189669.',
          'The annulus is the difference: P(a ≤ r ≤ 2a) = 0.76189669 − 0.32332358 = 0.43857311.',
          'The budget: core 0.32332358, annulus 0.43857311, tail 0.23810331 — they sum to 1.00000000, as any honest budget must.',
          'The verdict: the annulus owns the largest share, 43.86 percent, even though the density is largest at the center — volume beats density in the middle shells of space.',
        ], answer: 'P(a ≤ r ≤ 2a) = 0.43857311 — the annulus is the richest region, ahead of the core 0.32332358 and the tail 0.23810331.' },
        { q: 'Apply the virial theorem to the hydrogen ground state: price the mean potential energy ⟨V⟩ through the mean inverse radius ⟨1/r⟩ = 1/(n²a), and reconcile the result with 2E₁.', solution: [
          'Sol. Split: the ledger identity, the price, the reconciliation.',
          'The identity: ⟨V⟩ = −(e²/4πε₀)⟨1/r⟩, and the lesson’s ledger gives ⟨1/r⟩ = 1/(n²a) — on the ground state, ⟨1/r⟩ = 1/a.',
          'Price it: ⟨V⟩ = −(e²/4πε₀a) = −27.211386 eV — exactly one hartree of Coulomb debt.',
          'The reconciliation: E₁ = −13.605693 eV, and the virial theorem for the Coulomb field demands ⟨V⟩ = 2E₁ = −27.211386 eV — the two routes agree to every quoted digit.',
        ], answer: '⟨V⟩ = −27.211386 eV = 2E₁ — the full ground-state potential debt, one hartree.',
        figures: [{ caption: 'the virial ledger of the 1s ground state: the kinetic bar +13.605693 eV above the zero line, the potential bar −27.211386 eV below it at exactly twice the height, and the dashed energy line E₁ = −13.605693 eV where the two balance.', svg: qchemCSol2() }] },
        { q: 'Price the mean kinetic energy ⟨T⟩ of the hydrogen ground state from the virial split, verify the ledger ⟨T⟩ + ⟨V⟩ = E₁, and explain why the kinetic energy of a bound Coulomb system is POSITIVE even though the total energy is negative.', solution: [
          'Sol. Split: the split, the ledger, the sign honesty.',
          'The virial split: ⟨T⟩ = −E_n for the Coulomb field, so on the ground state ⟨T⟩ = −E₁ = +13.605693 eV.',
          'The ledger: ⟨T⟩ + ⟨V⟩ = 13.605693 − 27.211386 = −13.605693 eV, which is E₁ exactly — the books close.',
          'The sign honesty: kinetic energy is a sum of squared contributions, positive by construction; zero kinetic energy would put the electron at rest at the bottom of the well, and the uncertainty principle forbids exactly that.',
          'The balance: binding is the bookkeeping of signs — the potential debt, 2⟨T⟩ in magnitude, outweighs the kinetic credit ⟨T⟩, and the net −⟨T⟩ = −13.605693 eV is what holds the atom together.',
        ], answer: '⟨T⟩ = +13.605693 eV = −E₁; the ledger closes (⟨T⟩ + ⟨V⟩ = E₁) and the positivity is the uncertainty principle at work.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Compute the mean square radius ⟨r²⟩ and the rms radius of the 1s orbital, then quantify the spread: how many Bohr radii separate the rms radius from the mean radius of 1.5a, and what does the excess measure?', solution: [
          'Sol. Split: the second-moment formula, the root, the spread.',
          'The formula: ⟨r²⟩ = (a²n²/2)(5n² + 1 − 3l(l+1)); for 1s, n = 1 and l = 0 give ⟨r²⟩ = (a²/2)(5 + 1) = 3a².',
          'The root: rms = √(3a²) = √3 a = 1.732051a.',
          'The spread: the mean is 1.5a, so the rms exceeds it by 0.232051a — about 15 percent.',
          'What the excess measures: the variance ⟨r²⟩ − ⟨r⟩² = 3a² − 2.25a² = 0.75a² — the radial distribution is not a spike at 1.5a but a skew shape with a long exponential tail, and the rms, being tail-sensitive, sits above the centroid.',
        ], answer: '⟨r²⟩ = 3a², rms = 1.732051a against ⟨r⟩ = 1.5a — the 0.232051a excess is the tail-skew of the 1s distribution.' },
        { q: 'Compute ⟨r²⟩ and the rms radius of the 2p orbital, and compare with its mean radius of 5a. Then compare the ratio rms/mean for 2p against the ratio for 1s and say which orbital is relatively more spread.', solution: [
          'Sol. Split: the plug-in, the root, the ratio.',
          'Plug in n = 2, l = 1: ⟨r²⟩ = (a²·4/2)(5·4 + 1 − 3·2) = 2a²(20 + 1 − 6) = 2a²(15) = 30a².',
          'The root: rms = √30 a = 5.477226a.',
          'The ratios: for 2p, rms/mean = 5.477226/5 = 1.0954; for 1s, 1.732051/1.5 = 1.1547.',
          'The verdict: 1s is the relatively wider orbital — its 15.5 percent rms excess over the mean beats 2p’s 9.5 percent, because the 1s shape is stretched by BOTH the inner penetration lobe and the far tail.',
        ], answer: '⟨r²⟩(2p) = 30a², rms = 5.477226a vs mean 5a (ratio 1.0954); 1s’s ratio 1.1547 wins — the 1s distribution is relatively more spread.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Translate, then integrate: find the probability that a ground-state electron lies within HALF a Bohr radius, r below a/2. Be explicit about the change of variable before you apply the cap formula.', solution: [
          'Sol. Split: the variable change, the cap, the number.',
          'The cap formula is written in ρ = r/a, so the bound r below a/2 becomes ρ below 1/2 — halve the radius, halve the dimensionless variable.',
          'Apply the formula at ρ₀ = 1/2: P = 1 − exp(−1)(1 + 1 + 2 × 1/4) = 1 − 2.5e⁻¹.',
          'Evaluate: e⁻¹ = 0.36787944, so 2.5e⁻¹ = 0.91969860 and P = 0.08030140.',
          'The reading: only 8.03 percent inside half a Bohr radius — the density is enormous there, but a sphere of radius a/2 carries only one-eighth the volume of the a-sphere, and volume wins.',
        ], answer: 'P(r ≤ a/2) = 1 − 2.5e⁻¹ = 0.08030140 — 8.03 percent: tiny volume beats huge density.' },
        { q: 'The 2p electron’s radial distribution peaks at 4a. Set up the dimensionless integral for the probability of finding the 2p electron inside its own most-probable sphere, quote the numerically integrated value, and reconcile it with the mean radius ⟨r⟩ = 5a.', solution: [
          'Sol. Split: the density, the integral, the reconciliation.',
          'The 2p radial density: from R₂₁ ∝ (r/a) exp(−r/2a), the radial probability density is proportional to r⁴ exp(−r/a) — a ρ⁴ rise against an exponential fall, peaking exactly at r = 4a.',
          'The integral: with x = r/a, the wanted probability is the ratio of the integral of x⁴ exp(−x) from 0 to 4 to the same integral from 0 to infinity.',
          'Carried out: the closed form is 1 − (103/3)e⁻⁴, and direct numeric summation gives 0.371163 — barely 37 percent inside the peak sphere.',
          'The reconciliation: the mean ⟨r⟩ = 5a lies OUTSIDE the 4a sphere — the region beyond 4a carries 62.88 percent of the probability and drags the centroid outward, the mean-versus-peak honesty of the whole lesson in one number.',
        ], answer: 'P(2p inside 4a) = 0.371163 — the peak sphere owns only 37 percent; the mean 5a lives in the outer region.',
        figures: [{ caption: 'the 2p probability budget at its most-probable sphere: 0.371163 of the probability inside r = 4a (shaded core) against 0.628837 beyond it — the mean radius 5a falls in the outer region.', svg: qchemCSol3() }] },
      ] },
    ] },
  ],
}
