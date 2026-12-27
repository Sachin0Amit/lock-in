import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 4.2 "The Orbital Census"
 * Quantum Chemistry ch.4 'The Hydrogen Atom's Orbitals'
 * (EXAM-GAP LANE RUN 53, rotation slot 10). Prereqs: lesson 4.1
 * 'qchem-spherical-separation' (the separated R/Theta/Phi equations)
 * and the lane's Bohr seed 'qchem-bohrs-chemical-seed'. The GATE CY
 * 2026 syllabus prices this seat's lines verbatim — 'Hydrogen and
 * hydrogen-like atoms: atomic orbitals; radial distribution function'
 * — and CSIR-NET prices 'including shapes of atomic orbitals'. This
 * lesson is the chapter's census seat: the three quantum numbers read
 * off the separated solution, the n-squared orbital census, the
 * reduced energy ladder, the photon lines and the four series limits,
 * the Z-squared hydrogenic-ion law, the delta-l selection rule priced
 * from the cos-theta matrix elements, and the thermal honesty of the
 * Boltzmann population at room temperature.
 *
 * Every arithmetic fact below is pinned in
 * docs/research/qchem-ch04-wip/pin_check_qchem4.py (the SEAT-B R42
 * register) and is recomputed by the engine
 * docs/research/qchem-ch04-wip/v-qchem402.ts. Official ground that
 * fires the register: the GATE CY 2026 syllabus 'Structure' lines
 * (re-verified verbatim), the CSIR-NET chemical-sciences syllabus, the
 * NIST CODATA-2018 constants spine, and OpenStax University Physics
 * vol. 3 sec. 8.2/8.3. LAW: ENGINE WINS OVER PROSE — no number outside
 * the register and the engine's own recomputed witnesses.
 * STUDY-NEVER-REPRODUCE absolute: every figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 *
 * STAGED SAVES: identity + section 1 -> figures -> sections 2-4 ->
 * sections 5-7 -> quiz -> exercises, engine re-run after each stage.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette (the vivid 13 — spec law: these hexes ONLY, never    */
/* the forbidden hues, never the retired set) + font                   */
/* ------------------------------------------------------------------ */
const qchemBC = {
  ink: '#166534', // deep green ink — primary text
  tealInk: '#0f766e', // deep teal ink — secondary text
  mid: '#65a30d', // lime — tertiary labels, axes, ghost lines
  green: '#16a34a', // green — structure strokes, shell rows
  teal: '#0d9488', // teal — secondary accents, ion columns
  amber: '#d97706', // amber — connectors, ticks, markers
  orange: '#ea580c', // orange — highlights, key values
  red: '#dc2626', // red — forbidden channels, dead lines
  amberPanel: '#fef3c7', // pale amber fill
  orangePanel: '#ffedd5', // pale orange fill
  gold: '#fcd34d', // gold — separators, glow fills
  mint: '#5eead4', // mint — faint grids, guide lines
  white: '#ffffff',
}
const qchemBF = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const qchemBR = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* qchemB SVG helpers (plain text only — no dollar signs, no TeX,      */
/* minus is U+2212, superscripts are Unicode, no carets, no backslash) */
/* ------------------------------------------------------------------ */
const qchemBTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = qchemBC.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="${qchemBC.white}" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${qchemBR(x)}" y="${qchemBR(y)}" font-family="${qchemBF}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const qchemBLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = qchemBC.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${qchemBR(x1)}" y1="${qchemBR(y1)}" x2="${qchemBR(x2)}" y2="${qchemBR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBDot = (x: number, y: number, color = qchemBC.ink, r = 3.5): string =>
  `<circle cx="${qchemBR(x)}" cy="${qchemBR(y)}" r="${r}" fill="${color}"/>`

const qchemBRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${qchemBR(x)}" y="${qchemBR(y)}" width="${qchemBR(w)}" height="${qchemBR(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const qchemBEll = (cx: number, cy: number, rx: number, ry: number, fill: string, stroke: string, sw = 1.8, dash = ''): string =>
  `<ellipse cx="${qchemBR(cx)}" cy="${qchemBR(cy)}" rx="${qchemBR(rx)}" ry="${qchemBR(ry)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBArrow = (x1: number, y1: number, x2: number, y2: number, color = qchemBC.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemBLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${qchemBR(x2)},${qchemBR(y2)} ${qchemBR(bx + px * 4.5)},${qchemBR(by + py * 4.5)} ${qchemBR(bx - px * 4.5)},${qchemBR(by - py * 4.5)}" fill="${color}"/>`
}

const qchemBPoly = (pts: [number, number][], color = qchemBC.ink, w = 2.4, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${qchemBR(p[0])},${qchemBR(p[1])}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemBSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const qchemBPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${qchemBR(x)}" y="${qchemBR(y)}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${qchemBC.amberPanel}" stroke="${qchemBC.ink}" stroke-width="1.5"/>` + qchemBTxt(cx, y + size + 4, s, size, qchemBC.ink, 'middle', '700')
}

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig F1 — the orbital census tree: n rows, subshell chips, counts */
const qchemBFig1 = (): string => {
  const p: string[] = []
  const rows: { n: number; y: number; chips: { label: string; mult: number }[] }[] = [
    { n: 1, y: 104, chips: [{ label: '1s', mult: 1 }] },
    { n: 2, y: 190, chips: [{ label: '2s', mult: 1 }, { label: '2p', mult: 3 }] },
    { n: 3, y: 276, chips: [{ label: '3s', mult: 1 }, { label: '3p', mult: 3 }, { label: '3d', mult: 5 }] },
    { n: 4, y: 362, chips: [{ label: '4s', mult: 1 }, { label: '4p', mult: 3 }, { label: '4d', mult: 5 }, { label: '4f', mult: 7 }] },
  ]
  for (const row of rows) {
    // faint row separator
    p.push(qchemBLine(30, row.y + 42, 650, row.y + 42, qchemBC.mint, 1.2, '4 5'))
    // the shell chip
    p.push(qchemBRect(40, row.y - 20, 78, 40, qchemBC.orangePanel, qchemBC.amber, 2))
    p.push(qchemBTxt(79, row.y + 5, `n = ${row.n}`, 14, qchemBC.ink, 'middle', '700'))
    // spine to the subshell chips
    p.push(qchemBLine(118, row.y, 138, row.y, qchemBC.mid, 1.8))
    // subshell chips
    let cx = 146
    for (const chip of row.chips) {
      const w = 76
      p.push(qchemBRect(cx, row.y - 19, w, 38, qchemBC.amberPanel, qchemBC.ink, 1.8))
      p.push(qchemBTxt(cx + w / 2, row.y - 2, chip.label, 14, qchemBC.ink, 'middle', '700'))
      p.push(qchemBTxt(cx + w / 2, row.y + 14, `${chip.mult} orbital${chip.mult > 1 ? 's' : ''}`, 9.5, qchemBC.tealInk, 'middle', '600'))
      cx += w + 14
    }
    // the shell census at the right
    const orb = row.chips.reduce((a, b) => a + b.mult, 0)
    p.push(qchemBLine(cx + 4, row.y, 556, row.y, qchemBC.mid, 1.4, '3 4'))
    p.push(qchemBTxt(560, row.y - 4, `n² = ${orb} orbitals`, 12.5, qchemBC.orange, 'start', '700'))
    p.push(qchemBTxt(560, row.y + 14, `2n² = ${2 * orb} with spin`, 11, qchemBC.tealInk, 'start', '700'))
  }
  p.push(qchemBTxt(79, 58, 'shell', 11, qchemBC.mid, 'middle', '700'))
  p.push(qchemBTxt(300, 58, 'the subshells, named by the letters s p d f', 11, qchemBC.mid, 'middle', '700'))
  p.push(qchemBTxt(598, 58, 'the census', 11, qchemBC.mid, 'middle', '700'))
  p.push(qchemBPill(340, 420, 'the census: n² orbitals per shell — 1, 4, 9, 16 — and 2n² electron states with spin', 12))
  return qchemBSvg(680, 444, 'The orbital census tree: four shell rows for n equal to 1, 2, 3 and 4, each listing its subshell chips 1s; 2s and 2p; 3s, 3p and 3d; 4s, 4p, 4d and 4f, with per-subshell orbital counts 1, 3, 5 and 7 and the shell totals n-squared equal to 1, 4, 9 and 16 orbitals, doubled to 2, 8, 18 and 32 electron states when spin is counted.', p)
}

/* Fig F2 — the energy ladder with the four rungs and the two lines */
const qchemBFig2 = (): string => {
  const p: string[] = []
  const y0 = 56 // E = 0
  const depth1 = 320 // px for 13.598287 eV of binding
  const yE = (ev: number): number => y0 + (depth1 * ev) / 13.598287
  const y1 = yE(13.598287), y2 = yE(3.399572), y3 = yE(1.510921), y4 = yE(0.849893)
  // continuum
  p.push(qchemBLine(56, y0, 640, y0, qchemBC.mid, 1.8, '7 5'))
  p.push(qchemBTxt(640, y0 - 10, 'E = 0 — the continuum (n → ∞)', 11.5, qchemBC.mid, 'end', '700'))
  // rungs
  const rung = (y: number, w: number, color: string): string =>
    qchemBLine(80, y, 80 + w, y, color, 3.2)
  p.push(rung(y1, 250, qchemBC.green))
  p.push(rung(y2, 250, qchemBC.green))
  p.push(rung(y3, 250, qchemBC.green))
  p.push(rung(y4, 250, qchemBC.green))
  // shell tags at the left of each rung
  p.push(qchemBTxt(72, y1 + 4, 'n = 1', 12.5, qchemBC.ink, 'end', '700'))
  p.push(qchemBTxt(72, y2 + 4, 'n = 2', 12.5, qchemBC.ink, 'end', '700'))
  p.push(qchemBTxt(72, y3 + 4, 'n = 3', 12.5, qchemBC.ink, 'end', '700'))
  p.push(qchemBTxt(72, y4 + 4, 'n = 4', 12.5, qchemBC.ink, 'end', '700'))
  // energy labels at the right of each rung (staggered for the crowded top)
  p.push(qchemBTxt(342, y1 + 4, 'E_1 = −13.598287 eV', 12.5, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(342, y1 + 20, 'the ground state', 10.5, qchemBC.mid, 'start'))
  p.push(qchemBTxt(342, y2 - 8, 'E_2 = −3.399572 eV', 12.5, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(342, y4 - 2, 'E_4 = −0.849893 eV', 12, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(342, y3 + 16, 'E_3 = −1.510921 eV', 12, qchemBC.orange, 'start', '700'))
  // transition arrows
  p.push(qchemBArrow(486, y2, 486, y1 - 4, qchemBC.teal, 2.6))
  p.push(qchemBTxt(500, (y1 + y2) / 2 - 6, 'Lyman-α', 12.5, qchemBC.tealInk, 'start', '700'))
  p.push(qchemBTxt(500, (y1 + y2) / 2 + 12, '121.5684 nm', 12, qchemBC.teal, 'start', '700'))
  p.push(qchemBArrow(520, y3, 520, y2 - 4, qchemBC.amber, 2.6))
  p.push(qchemBTxt(534, (y2 + y3) / 2 - 8, 'H-α', 12.5, qchemBC.amber, 'start', '700'))
  p.push(qchemBTxt(534, (y2 + y3) / 2 + 10, '656.4696 nm', 12, qchemBC.amber, 'start', '700'))
  p.push(qchemBTxt(360, 422, 'the ladder: E_n = −13.598287/n² eV on the reduced register', 11.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBPill(340, 446, 'every rung of hydrogen is n²-fold degenerate — a luxury chapter 5 will revoke', 12))
  return qchemBSvg(680, 470, 'The hydrogen energy ladder: the continuum at E = 0 and four bound rungs at n = 1, 2, 3, 4 with binding energies 13.598287, 3.399572, 1.510921 and 0.849893 electron-volts, with the Lyman-alpha transition from n = 2 to n = 1 at 121.5684 nanometers and the H-alpha transition from n = 3 to n = 2 at 656.4696 nanometers drawn as downward arrows.', p)
}

/* Fig F3 — the series-limit map on a log-wavelength ruler */
const qchemBFig3 = (): string => {
  const p: string[] = []
  const xOf = (lam: number): number => 80 + (Math.log10(lam) - 1.85) * 385.7
  const ry = 170
  // the visible band first (background)
  p.push(qchemBRect(xOf(380), ry - 12, xOf(760) - xOf(380), 24, qchemBC.amberPanel, qchemBC.gold, 1.4))
  p.push(qchemBTxt((xOf(380) + xOf(760)) / 2, ry + 30, 'visible band', 11, qchemBC.amber, 'middle', '700'))
  // the ruler
  p.push(qchemBArrow(70, ry, 636, ry, qchemBC.ink, 2.2))
  p.push(qchemBTxt(660, ry - 12, 'λ (nm, log)', 11, qchemBC.ink, 'end', '700'))
  // region labels
  p.push(qchemBTxt(240, 120, 'ultraviolet', 12, qchemBC.tealInk, 'middle', '700'))
  p.push(qchemBTxt(500, 120, 'infrared', 12, qchemBC.tealInk, 'middle', '700'))
  // the four series limits (diamonds)
  const diamond = (x: number, y: number, color: string): string =>
    `<polygon points="${qchemBR(x)},${qchemBR(y - 7)} ${qchemBR(x + 7)},${qchemBR(y)} ${qchemBR(x)},${qchemBR(y + 7)} ${qchemBR(x - 7)},${qchemBR(y)}" fill="${color}"/>`
  const lim = (n1: number): number => (n1 * n1 * 1e9) / 10967758.34
  const marks: { lam: number; above: boolean; l1: string; l2: string; color: string }[] = [
    { lam: lim(1), above: true, l1: 'Lyman limit', l2: '91.176 nm', color: qchemBC.red },
    { lam: lim(2), above: true, l1: 'Balmer limit', l2: '364.705 nm', color: qchemBC.orange },
    { lam: lim(3), above: false, l1: 'Paschen limit', l2: '820.6 nm', color: qchemBC.amber },
    { lam: lim(4), above: true, l1: 'Brackett limit', l2: '1458.8 nm', color: qchemBC.green },
  ]
  for (const m of marks) {
    const x = xOf(m.lam)
    p.push(qchemBLine(x, ry, x, m.above ? ry - 26 : ry + 26, m.color, 1.6, '3 3'))
    p.push(diamond(x, ry, m.color))
    if (m.above) {
      p.push(qchemBTxt(x, ry - 44, m.l1, 11.5, m.color, 'middle', '700'))
      p.push(qchemBTxt(x, ry - 30, m.l2, 11.5, qchemBC.ink, 'middle', '700'))
    } else {
      p.push(qchemBTxt(x, ry + 46, m.l1, 11.5, m.color, 'middle', '700'))
      p.push(qchemBTxt(x, ry + 60, m.l2, 11.5, qchemBC.ink, 'middle', '700'))
    }
  }
  // the two bright lines (dots)
  p.push(qchemBDot(xOf(121.5684), ry, qchemBC.teal, 4.5))
  p.push(qchemBTxt(xOf(121.5684), ry + 46, 'Lyman-α 121.5684 nm', 11, qchemBC.teal, 'middle', '700'))
  p.push(qchemBDot(xOf(656.4696), ry, qchemBC.orange, 4.5))
  p.push(qchemBTxt(xOf(656.4696), ry - 14, 'H-α 656.4696 nm', 11, qchemBC.orange, 'middle', '700'))
  p.push(qchemBTxt(340, 248, 'each series crowds toward its own limit n1²/R_H as the upper level climbs', 11.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBPill(340, 274, 'one ruler, four astronomers — Lyman, Balmer, Paschen, Brackett', 12))
  return qchemBSvg(680, 298, 'The series-limit map: a logarithmic wavelength ruler in nanometers carrying the four series limits as diamonds — Lyman at 91.176, Balmer at 364.705, Paschen at 820.6 and Brackett at 1458.8 nanometers — with the bright lines Lyman-alpha at 121.5684 nanometers in the ultraviolet and H-alpha at 656.4696 nanometers inside the shaded visible band, and the limit wavelength equal to n1-squared over the Rydberg constant.', p)
}

/* Fig F4 — the Z-squared scaling: H, He+ and Li2+ ladders side by side */
const qchemBFig4 = (): string => {
  const p: string[] = []
  const y0 = 66 // continuum
  const depth1 = 280 // px depth of E1 on every column (same shape, deeper labels)
  const yE = (ev: number): number => y0 + (depth1 * ev) / 13.605693
  const cols: { x: number; Z: number; label: string; color: string; E1: number; lam: string }[] = [
    { x: 150, Z: 1, label: 'H (Z = 1)', color: qchemBC.green, E1: 13.605693, lam: '121.5023 nm' },
    { x: 340, Z: 2, label: 'He+ (Z = 2)', color: qchemBC.teal, E1: 54.422772, lam: '30.376 nm' },
    { x: 530, Z: 3, label: 'Li2+ (Z = 3)', color: qchemBC.orange, E1: 122.4512, lam: '13.5003 nm' },
  ]
  for (const col of cols) {
    // continuum stub
    p.push(qchemBLine(col.x - 70, y0, col.x + 70, y0, qchemBC.mid, 1.6, '6 4'))
    // rungs n = 1, 2, 3
    const y1 = y0 + depth1, y2 = yE(13.605693 / 4), y3 = yE(13.605693 / 9)
    p.push(qchemBLine(col.x - 62, y1, col.x + 62, y1, col.color, 3.4))
    p.push(qchemBLine(col.x - 62, y2, col.x + 62, y2, col.color, 2.6))
    p.push(qchemBLine(col.x - 62, y3, col.x + 62, y3, col.color, 2.6))
    p.push(qchemBTxt(col.x, y1 + 20, col.label, 12.5, col.color, 'middle', '700'))
    p.push(qchemBTxt(col.x, y1 + 36, `E_1 = ${col.E1} eV`, 11.5, qchemBC.ink, 'middle', '700'))
    // the 2->1 arrow
    p.push(qchemBArrow(col.x + 84, y2, col.x + 84, y1 - 4, col.color, 2.4))
    p.push(qchemBTxt(col.x + 84, (y1 + y2) / 2 - 4, '2→1', 10.5, col.color, 'middle', '700'))
    p.push(qchemBTxt(col.x + 84, y1 + 52, col.lam, 10.5, col.color, 'middle', '700'))
    // n = 2 energy tag
    p.push(qchemBTxt(col.x, y2 - 8, `E_2 = ${qchemBCF4Tag(col.Z)} eV`, 10.5, qchemBC.mid, 'middle'))
  }
  p.push(qchemBTxt(340, 36, 'same shape — the Z² law multiplies every energy by Z²', 12.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBTxt(340, 424, 'and divides every wavelength by Z²: one electron, any nucleus', 11.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBPill(340, 450, 'the isoelectronic ladder: E_1 = Z² × 13.605693 eV for Z = 1, 2, 3', 12))
  return qchemBSvg(680, 472, 'The Z-squared scaling of hydrogen-like ions: three ladders for H, He+ and Li2+ with identical shapes and continuum at E = 0, ground-state depths labeled 13.605693, 54.422772 and 122.4512 electron-volts, and the 2 to 1 lines at 121.5023, 30.376 and 13.5003 nanometers, showing that every energy scales as Z squared and every wavelength as one over Z squared.', p)
}
/* helper tag for the F4 n = 2 labels: E_2 = Z-squared x 13.605693/4 eV */
const qchemBCF4Tag = (Z: number): string => {
  const v = (Z * Z * 13.605693) / 4
  return v.toFixed(6)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol S1 — the 2→1 arrow on the ladder: Lyman-alpha arithmetic */
const qchemBSolFig1 = (): string => {
  const p: string[] = []
  p.push(qchemBLine(70, 70, 320, 70, qchemBC.green, 3))
  p.push(qchemBTxt(60, 74, 'n = 2', 12, qchemBC.ink, 'end', '700'))
  p.push(qchemBLine(70, 200, 320, 200, qchemBC.green, 3))
  p.push(qchemBTxt(60, 204, 'n = 1', 12, qchemBC.ink, 'end', '700'))
  p.push(qchemBArrow(370, 70, 370, 196, qchemBC.teal, 2.6))
  p.push(qchemBTxt(384, 130, 'ΔE = 13.598287 × 0.75', 11.5, qchemBC.tealInk, 'start', '700'))
  p.push(qchemBTxt(384, 148, 'ΔE = 10.198715 eV', 12, qchemBC.teal, 'start', '700'))
  p.push(qchemBRect(510, 78, 150, 84, qchemBC.amberPanel, qchemBC.ink, 1.8))
  p.push(qchemBTxt(585, 106, 'λ = h c / ΔE', 11.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBTxt(585, 128, '1239.841984 / 10.198715', 10.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBTxt(585, 148, '= 121.5684 nm', 12.5, qchemBC.orange, 'middle', '700'))
  p.push(qchemBTxt(340, 226, 'the ladder route and the Rydberg route price the same photon', 11, qchemBC.tealInk, 'middle'))
  return qchemBSvg(680, 248, 'The Lyman-alpha arithmetic strip: the n = 2 and n = 1 rungs of the hydrogen ladder with the transition arrow carrying the gap 13.598287 times 0.75 equal to 10.198715 electron-volts, and the conversion box dividing 1239.841984 by 10.198715 to give the wavelength 121.5684 nanometers.', p)
}

/* Sol S2 — the series-limit zoom: lambda_limit = n1-squared over R_H */
const qchemBSolFig2 = (): string => {
  const p: string[] = []
  const xOf2 = (lam: number): number => 300 + (Math.log10(lam) - 1.9) * (320 / 0.7)
  p.push(qchemBRect(40, 60, 210, 76, qchemBC.amberPanel, qchemBC.ink, 1.8))
  p.push(qchemBTxt(145, 90, 'set n2 → ∞ in', 10.5, qchemBC.tealInk, 'middle'))
  p.push(qchemBTxt(145, 112, '1/λ = R_H(1/n1² − 1/n2²)', 11, qchemBC.ink, 'middle', '700'))
  p.push(qchemBArrow(262, 98, 292, 98, qchemBC.amber, 2.4))
  p.push(qchemBArrow(300, 130, 640, 130, qchemBC.ink, 2))
  p.push(qchemBTxt(650, 134, 'λ, nm', 10.5, qchemBC.ink, 'start', '700'))
  p.push(qchemBLine(xOf2(91.176), 130, xOf2(91.176), 92, qchemBC.red, 1.6, '3 3'))
  p.push(qchemBDot(xOf2(91.176), 130, qchemBC.red, 5))
  p.push(qchemBTxt(xOf2(91.176), 80, 'Lyman limit (n1 = 1)', 10.5, qchemBC.red, 'middle', '700'))
  p.push(qchemBTxt(xOf2(91.176), 150, '91.176 nm', 11, qchemBC.ink, 'middle', '700'))
  p.push(qchemBLine(xOf2(364.705), 130, xOf2(364.705), 92, qchemBC.orange, 1.6, '3 3'))
  p.push(qchemBDot(xOf2(364.705), 130, qchemBC.orange, 5))
  p.push(qchemBTxt(xOf2(364.705), 80, 'Balmer limit (n1 = 2)', 10.5, qchemBC.orange, 'middle', '700'))
  p.push(qchemBTxt(xOf2(364.705), 150, '364.705 nm', 11, qchemBC.ink, 'middle', '700'))
  p.push(qchemBTxt(340, 196, 'the limit of each series is n1²/R_H — exactly 4× between the first two', 11, qchemBC.tealInk, 'middle'))
  p.push(qchemBTxt(340, 222, 'lines pile up on the short-wavelength side of their own limit', 10.5, qchemBC.mid, 'middle'))
  return qchemBSvg(680, 246, 'The series-limit zoom: sending the upper level to infinity in the Rydberg formula leaves the limit wavelength n1-squared over the Rydberg constant, shown on a mini ruler with the Lyman limit at 91.176 nanometers and the Balmer limit at 364.705 nanometers, exactly a factor of four apart.', p)
}

/* Sol S3 — the isoelectronic comparison: H vs He+ under the Z-squared law */
const qchemBSolFig3 = (): string => {
  const p: string[] = []
  // H column
  p.push(qchemBLine(140, 60, 260, 60, qchemBC.mid, 1.6, '6 4'))
  p.push(qchemBLine(150, 110, 250, 110, qchemBC.green, 2.6))
  p.push(qchemBLine(150, 190, 250, 190, qchemBC.green, 3.2))
  p.push(qchemBTxt(200, 214, 'H (Z = 1)', 12, qchemBC.green, 'middle', '700'))
  p.push(qchemBTxt(200, 230, 'E_1 = 13.605693 eV', 10.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBArrow(288, 110, 288, 186, qchemBC.teal, 2.2))
  p.push(qchemBTxt(300, 144, '121.5023 nm', 10.5, qchemBC.teal, 'start', '700'))
  // the Z-squared arrow
  p.push(qchemBArrow(352, 130, 416, 130, qchemBC.amber, 2.6))
  p.push(qchemBTxt(384, 118, '× Z²', 12.5, qchemBC.amber, 'middle', '700'))
  p.push(qchemBTxt(384, 148, '× 4 for He+', 10.5, qchemBC.mid, 'middle'))
  // He+ column
  p.push(qchemBLine(456, 60, 576, 60, qchemBC.mid, 1.6, '6 4'))
  p.push(qchemBLine(466, 110, 566, 110, qchemBC.teal, 2.6))
  p.push(qchemBLine(466, 190, 566, 190, qchemBC.teal, 3.2))
  p.push(qchemBTxt(516, 214, 'He+ (Z = 2)', 12, qchemBC.teal, 'middle', '700'))
  p.push(qchemBTxt(516, 230, 'E_1 = 54.422772 eV', 10.5, qchemBC.ink, 'middle', '700'))
  p.push(qchemBArrow(604, 110, 604, 186, qchemBC.orange, 2.2))
  p.push(qchemBTxt(614, 144, '30.376 nm', 10.5, qchemBC.orange, 'start', '700'))
  p.push(qchemBTxt(340, 36, 'one electron, any nucleus: same shape, Z²-deeper rungs, 1/Z²-shorter lines', 11.5, qchemBC.ink, 'middle', '700'))
  return qchemBSvg(680, 250, 'The isoelectronic comparison: the hydrogen ladder and the He+ ladder drawn with identical shapes, joined by a times Z-squared arrow labeled times four for helium, with ground energies 13.605693 and 54.422772 electron-volts and the 2 to 1 lines at 121.5023 and 30.376 nanometers.', p)
}

/* ------------------------------------------------------------------ */
/* the lesson                                                          */
/* ------------------------------------------------------------------ */

export const lessonQchemB: Lesson = {
  id: 'qchem-orbital-census',
  number: '4.2',
  title: 'The Orbital Census',
  concepts: ['principal quantum number', 'azimuthal quantum number', 'magnetic quantum number', 'degeneracy', 'subshell', 'selection rule', 'hydrogenic ion', 'Bohr ladder'],
  objectives: [
    'Read the three quantum numbers off the separated solution of lesson 4.1 and state their allowed ranges — n = 1, 2, 3, …, l = 0 … n − 1, m_l = −l … +l',
    'Name the orbitals 1s through 4f and count the census: n² orbitals per shell (1, 4, 9, 16) and 2n² electron states with spin (2, 8, 18, 32)',
    'Compute the hydrogen energy ladder E_n = −13.598287/n² eV and its photon lines — Lyman-alpha at 121.5684 nm and H-alpha at 656.4696 nm — from the reduced Rydberg constant',
    'Price the hydrogen-like ion ladder by the Z² law: He+ bound at 54.422772 eV with its 30.376 nm line, Li2+ at 122.4512 eV',
    'Verify the Δl = ±1 selection rule from the cos θ matrix elements — 0.57735027 for the 0→1 channel and exactly zero for the 0→2 channel',
  ],
  prerequisites: ['qchem-spherical-separation', 'qchem-bohrs-chemical-seed'],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata', 'openstax-university-physics'],
  blocks: [
    { kind: 'heading', text: 'Three Numbers Name Everything' },
    { kind: 'para', text: 'Lesson 4.1 separated the hydrogen wavefunction into three ordinary equations — the R-equation for the radius, the Theta-equation for the colatitude, and the Phi-equation for the azimuth — and solved each one in turn. The separation was never merely a computational trick; it was a census in disguise. Each ordinary equation refused whole families of solutions unless a parameter inside it took one value from a discrete list, and those three lists are the three quantum numbers of the hydrogen atom. This lesson reads the numbers off the solutions, counts the structures they build, and prices the energy the structures carry.' },
    { kind: 'para', text: 'The order of minting matters, because each number is born from a different boundary condition. The Phi-equation, the easiest of the three, demands that the azimuthal factor return to itself after one full turn; single-valuedness admits only integer indices, and the integer it admits is the magnetic quantum number m. The Theta-equation demands regularity of the polar factor at the poles, where the coordinates pinch; that demand quantizes the angular momentum and its index l, and locks l to whole steps. The R-equation, last and hardest, demands that the radial factor fade to zero at infinity instead of exploding, and only a negative energy from a geometric ladder permits it; the ladder index is the principal quantum number n.' },
    { kind: 'callout', tone: 'definition', title: 'The principal quantum number n', text: 'A bound stationary state of the hydrogen atom is said to be labeled by the principal quantum number n if its energy is one of the ladder values $E_n = -\\tfrac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\cdot\\tfrac{1}{n^2}$, where μ is the electron–nucleus reduced mass and n is a positive integer. In symbols: $n = 1,\\, 2,\\, 3,\\, \\ldots$, and the state is bound for every such n.' },
    { kind: 'para', text: 'The principal quantum number prices the state. Everything energetic about a hydrogen orbital — its binding energy, and through the energy every spectral line it can produce — is fixed by n alone; the other two numbers steer the electron inside the shell without touching that energy. This energy-only governance is why the hydrogen spectrum collapses into one tidy ladder, and it is also, as chapter 5 will show, a luxury unique to one-electron atoms. For the moment it is the fact that makes the census worth taking: count the orbitals, and you have counted the whole energy bookkeeping of the atom.' },
    { kind: 'callout', tone: 'definition', title: 'The azimuthal quantum number l', text: 'The azimuthal (orbital angular momentum) quantum number is said to be associated with a state if the state’s angular momentum magnitude is fixed by it through $|\\mathbf{L}| = \\sqrt{l(l+1)}\\,\\hbar$, with l a non-negative integer bounded by the shell. In symbols: $l = 0,\\, 1,\\, \\ldots,\\, n-1$ — exactly n allowed values in the n-th shell.' },
    { kind: 'callout', tone: 'definition', title: 'The magnetic quantum number m', text: 'The magnetic quantum number is said to be associated with a state if the state’s angular momentum projection on a chosen axis is $L_z = m\\,\\hbar$, with m an integer between −l and +l. In symbols: $m = -l,\\, -l+1,\\, \\ldots,\\, +l$ — exactly $2l+1$ projections for each l. The name is a relic of the Zeeman experiment that first sorted them: a field lifts the projection degeneracy and the lines split along m.' },
    { kind: 'para', text: 'Together the three numbers write a complete address. A hydrogen orbital is a triple $(n, l, m)$, and the range rules of the three definitions are not three independent postulates — they are three audits of the same separated solution, each boundary condition pruning the one below it. For example, walk the audit up the first three shells and watch the census assemble itself.' },
    { kind: 'list', marker: 'roman', items: [
      '(i) the first shell: $n = 1$ allows $l = 0$ alone, and $l = 0$ allows $m = 0$ alone — one address, the 1s orbital, the ground state with 13.598287 eV of binding energy;',
      '(ii) the second shell: $n = 2$ allows $l = 0$ or $l = 1$; the s choice carries one projection, the p choice three — four addresses, 2s and the three 2p orbitals;',
      '(iii) the third shell: $n = 3$ allows $l = 0, 1, 2$, carrying 1, 3 and 5 projections respectively — nine addresses, the pattern $n^2$ already visible.',
    ] },
    { kind: 'para', text: 'The counts 1, 4, 9 are the opening of a census the next section takes in full. Notice what the range rules did on the way: the shell width in l was set from above by n, and the projection count from below by l. Neither rule consults the energy. The ladder of energies and the comb of orientations are independent pieces of structure, joined only through the shared index n — and that independence is precisely what lets the census factor into clean closed counts.' },
    { kind: 'equation', latex: 'n = 1,\\, 2,\\, 3,\\, \\ldots; \\qquad l = 0,\\, 1,\\, \\ldots,\\, n-1; \\qquad m = -l,\\, \\ldots,\\, +l', note: 'the complete range rule — three boundary-condition audits reading n off the R-equation, l off the Theta-equation and m off the Phi-equation of lesson 4.1.' },
    { kind: 'terms', items: [
      { term: 'principal quantum number (n)', def: 'the energy ladder index of the hydrogen atom: n = 1, 2, 3, …; it fixes the binding energy E_n = 13.598287/n² eV on the reduced register and caps the azimuthal quantum number at l = n − 1.' },
      { term: 'azimuthal quantum number (l)', def: 'the orbital angular momentum index: l = 0, 1, …, n − 1, fixing |L| = √(l(l+1)) ℏ. The spectroscopic letters s, p, d, f attach to l = 0, 1, 2, 3.' },
      { term: 'magnetic quantum number (m)', def: 'the projection index: m = −l, …, +l, fixing L_z = m ℏ. It counts 2l + 1 projections per subshell and is the quantum number the Zeeman effect sorts.' },
      { term: 'subshell', def: 'the set of orbitals sharing one (n, l) pair — for example the five 3d orbitals. A subshell holds 2l + 1 orbitals, one per projection m.' },
      { term: 'orbital', def: 'one complete (n, l, m) address: a single stationary state of the one-electron atom, drawn as the region where the wavefunction has its amplitude.' },
      { term: 'degeneracy', def: 'the number of distinct states sharing one energy. The hydrogen shell n carries n² orbital states (times two with spin); any energy that depends on n alone makes the whole shell degenerate.' },
    ] },
    { kind: 'callout', tone: 'insight', title: 'Three verdicts, not three postulates', text: 'Nothing in this section was assumed. The integer m came from demanding one wavefunction, one value of φ; the capped ladder of l came from demanding finiteness at the poles; the ladder of n came from demanding decay at infinity. Every quantum number is a boundary condition wearing a name — which is why the same numbers reappear, unchanged, in every exactly-solvable problem the syllabus lists, from the particle in a box to the rotor to the hydrogen atom.' },
    { kind: 'para', text: 'With the numbers named and ranged, the census question writes itself: how many orbitals does each shell hold, what are their names, and how does the count grow with n? The answer is one short table — and one historical accident of alphabet.' },
    { kind: 'heading', text: 'The Orbital Census' },
    { kind: 'para', text: 'Take the census formally. For a given shell n, the azimuthal range rule admits l = 0 through l = n − 1, and each admitted l admits 2l + 1 projections m. The count is therefore a sum over subshells, and the sum closes exactly: $1 + 3 + 5 + \\cdots + (2n-1) = n^2$. Each integer l carries a spectroscopic letter — s for l = 0, p for l = 1, d for l = 2, f for l = 3 — so the census has names as well as numbers, and the names are the vocabulary every later chapter will use.' },
    { kind: 'callout', tone: 'historical', title: 'Where the letters s, p, d, f came from', text: 'The letters are fossils of pre-quantum spectroscopy. Observers of the alkali atoms sorted their many emission lines into series they described as sharp, principal, diffuse and fundamental, and the initials survived into the quantum theory that explained the sorting: each alkali series was built on transitions to or from orbitals of one fixed l. The letters outlived the theory that coined them, which is why a twenty-first-century spectroscopist still writes 3d and means l = 2.' },
    { kind: 'para', text: 'The census table assembles the whole structure for the first four shells. Read each row twice: once across the subshells, where the letters grow one per shell, and once down the last column, where the with-spin counts 2, 8, 18, 32 will become the shell capacities of the periodic table in chapter 5.' },
    { kind: 'table', caption: 'The orbital census for the first four shells', head: ['shell n', 'subshells present', 'orbitals (n²)', 'states with spin (2n²)'], rows: [
      ['n = 1', '1s', '1', '2'],
      ['n = 2', '2s, 2p', '4', '8'],
      ['n = 3', '3s, 3p, 3d', '9', '18'],
      ['n = 4', '4s, 4p, 4d, 4f', '16', '32'],
    ] },
    { kind: 'figure', caption: 'Figure F1 — the orbital census tree: each shell row lists its subshell chips with their 2l + 1 orbital counts, and the shell totals close on n² = 1, 4, 9, 16 orbitals — 2, 8, 18, 32 states once spin is counted.', svg: qchemBFig1() },
    { kind: 'para', text: 'Figure F1 draws the census as a tree, and the tree carries two lessons the table hides. First, the letters arrive one per shell: d appears for the first time at n = 3 and f at n = 4, because the range rule caps l at n − 1. Second, the branching is exactly the 2l + 1 comb, so the totals 1, 4, 9, 16 are not numerology — they are the closed sum of odd integers. A shell of n holds n² orbitals because n² is what the comb sums to, and nothing more mysterious than that.' },
    { kind: 'callout', tone: 'warn', title: 'There is no 2d orbital', text: 'The most common census error is inventing subshells the range rule forbids. A 2d orbital would demand l = 2 inside the n = 2 shell, where l can only be 0 or 1 — it does not exist, and any count that includes it overshoots the census. Check every list against the cap l = n − 1 before counting: d first appears at n = 3, f at n = 4, and the next letter (g, for l = 4) would first appear at n = 5.' },
    { kind: 'para', text: 'The census also fixes the degeneracy of the ladder before any energy is computed. Because the hydrogen energy will turn out to depend on n alone, all n² orbital states of a shell share one energy, and the degeneracy of the n-th rung is exactly the census count. That degeneracy is the hinge between this section and the next: the ladder is not a ladder of single states but a ladder of shells, and the multiplicity of each rung is n² — or 2n² once the electron’s spin is folded in.' },
    { kind: 'formula', name: 'Subshell size', latex: 'N_{\\text{orb}}(l) = 2l + 1', note: 'each subshell l carries 2l + 1 orbitals, one per projection m = −l … +l: 1, 3, 5, 7 for s, p, d, f.' },
    { kind: 'formula', name: 'Shell census', latex: '\\sum_{l=0}^{n-1} (2l+1) = n^2', note: 'the closed sum of the first n odd integers: the shell holds exactly n² orbitals — 1, 4, 9, 16 for n = 1 … 4.' },
    { kind: 'formula', name: 'Shell census with spin', latex: 'N = 2n^2', note: 'two spin projections per orbital double the census: 2, 8, 18, 32 — the periodic table’s shell capacities.' },
    { kind: 'heading', text: 'The Energy Ladder' },
    { kind: 'para', text: 'The census counted the states; now price them. Lesson 4.1 assembled the machinery — the reduced mass μ for the electron–proton pair, the Coulomb potential, and the boundary condition at infinity. Applied to the R-equation, that machinery produces the ladder in one closed form, and every number the ladder quotes follows from two measured constants: the Rydberg wave number R_H and the product h c.' },
    { kind: 'derivation', title: 'The ladder from the reduced Coulomb problem', statement: 'Derive the bound-state energy ladder of hydrogen and price its first four rungs in electron-volts.', steps: [
      { label: 'The reduced Coulomb potential', formula: 'V(r) = -\\frac{e^2}{4\\pi\\varepsilon_0\\, r}', explanation: 'the electron and the proton orbit their common center of mass, so the electron mass is replaced by the reduced mass μ = 0.999456 m_e — lesson 4.1’s correction, a shift of 544 parts per million.' },
      { label: 'The ladder energies', formula: 'E_n = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\cdot\\frac{1}{n^2}', explanation: 'the boundary condition at infinity (decay, not explosion) admits exactly one negative energy per positive integer n; the n² in the denominator is the whole ladder law.' },
      { label: 'Read through the Rydberg constant', formula: 'E_n = -\\,h c R_H \\cdot \\frac{1}{n^2}, \\qquad R_H = 10967758.34\\ \\text{m}^{-1}', explanation: 'the prefactor is exactly h c times the reduced Rydberg constant — the wave number of the series limits, pinned by lesson 4.1’s register to extraordinary precision.' },
      { label: 'Convert to electron-volts', formula: 'E_1 = -\\frac{h c R_H}{e} = -13.598287\\ \\text{eV}', explanation: 'h c = 1.239841984e-6 eV·m times R_H gives the ionization energy: 13.598287 eV on the reduced register, a hair below the bare 13.605693 eV an infinitely heavy nucleus would give.' },
    ], result: 'The ladder reads $E_n = -\\tfrac{13.598287\\ \\text{eV}}{n^2}$: the four lowest rungs bind at 13.598287, 3.399572, 1.510921 and 0.849893 eV, and every gap in the spectrum is a difference of two such rungs.' },
    { kind: 'para', text: 'Read the ladder’s shape before its numbers. Because the energy goes as 1/n², the second rung sits at exactly one quarter of the ground-state depth, the third at one ninth, the fourth at one sixteenth — and the rungs crowd together as they rise, piling toward zero from below. The spacing between adjacent rungs collapses geometrically, which is why the spectrum’s lines crowd toward series limits and why the upper ladder is effectively a continuum for any real instrument. A ladder built this way is called a Bohr ladder, after the model that first wrote the 1/n² law down.' },
    { kind: 'table', caption: 'The reduced-mass ladder of hydrogen', head: ['rung', 'binding energy (eV)', 'fraction of E_1', 'orbital degeneracy n²'], rows: [
      ['n = 1', '13.598287', '1', '1'],
      ['n = 2', '3.399572', '1/4', '4'],
      ['n = 3', '1.510921', '1/9', '9'],
      ['n = 4', '0.849893', '1/16', '16'],
    ] },
    { kind: 'figure', caption: 'Figure F2 — the energy ladder: four rungs at 13.598287, 3.399572, 1.510921 and 0.849893 eV below the continuum, with the Lyman-alpha (2→1) and H-alpha (3→2) photon arrows drawn to scale against the rung depths.', svg: qchemBFig2() },
    { kind: 'para', text: 'Figure F2 shows the ladder to scale, and the scale is the teaching: the n = 3 and n = 4 rungs are already within a hair of the continuum, while the ground state lies more than ten times deeper than the fourth rung. The two arrows price the first photon lines — the 2→1 drop at 121.5684 nm and the 3→2 drop at 656.4696 nm — and the next section derives both from the ladder arithmetic rather than quoting them.' },
    { kind: 'para', text: 'One honesty note belongs on the ladder itself. The n²-fold degeneracy just counted is a property of the pure Coulomb problem, and hydrogen is the only neutral atom that solves it exactly: every other atom’s inner electrons screen the nucleus, the energy stops depending on n alone, and the shell splits. The census of section 2 and the ladder of this section therefore describe one electron and one nucleus — the exact hydrogenic register. What multi-electron atoms do to this tidy structure is chapter 5’s opening door, and the tidy structure is what makes that chapter intelligible.' },
    { kind: 'callout', tone: 'warn', title: 'Degeneracy is a hydrogen luxury', text: 'It is tempting to quote “the n = 2 level holds 4 states” as if it were a general truth about atoms. It is not: it is true of hydrogen and the hydrogen-like ions of section 5, where one electron sees an unscreened nucleus. In sodium the 3s and 3p levels already sit at visibly different energies, because the inner electrons screen the nucleus. Quote the n² degeneracy only where the Coulomb problem is exact — exams reward the honesty.' },
    { kind: 'formula', name: 'Bohr ladder (hydrogen)', latex: 'E_n = -\\frac{h c R_H}{n^2} = -\\frac{13.598287\\ \\text{eV}}{n^2}', note: 'the reduced-mass ladder: rungs at 13.598287, 3.399572, 1.510921, 0.849893 eV — exact 1/n² fractions of the ground state.' },
    { kind: 'formula', name: 'Bare ladder (infinite nucleus)', latex: 'E_n = -\\frac{h c R_\\infty}{n^2} = -\\frac{13.605693\\ \\text{eV}}{n^2}', note: 'the same ladder with the nuclear mass taken infinite: 13.605693 and 3.401423 eV for n = 1, 2 — the register the hydrogen-like ions are priced on.' },
    { kind: 'heading', text: 'The Photon Lines' },
    { kind: 'para', text: 'A bound electron that drops from rung n₂ to a lower rung n₁ must dispose of the energy difference, and in an isolated atom the currency is one photon: h ν = E_{n₂} − E_{n₁}. Every line of the hydrogen spectrum is therefore a subtraction between two ladder entries, and the whole visible and ultraviolet spectrum compresses into one compact formula — the Rydberg formula — that Balmer fitted empirically a generation before anyone knew why it worked.' },
    { kind: 'derivation', title: 'From the ladder to the Rydberg formula', statement: 'Convert the ladder law into a formula for the wavelength of the photon emitted in a transition n₂ → n₁.', steps: [
      { label: 'The photon carries the gap', formula: 'h\\nu = E_{n_2} - E_{n_1} = h c R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)', explanation: 'both rungs are negative; the difference is positive and factors cleanly because both share the same 1/n² shape — this is where the ladder law pays for its tidiness.' },
      { label: 'Convert frequency to wavelength', formula: '\\nu = c/\\lambda \\;\\Rightarrow\\; \\frac{1}{\\lambda} = R_H\\left(\\frac{1}{n_1^2} - \\frac{1}{n_2^2}\\right)', explanation: 'divide through by h c: the wave number of any hydrogen line is the Rydberg constant times a difference of two inverse squares — Balmer’s 1885 fit, now derived.' },
      { label: 'Fix a series by its lower rung', formula: 'n_1 = 1,\\, 2,\\, 3,\\, 4 \\;\\Rightarrow\\; \\text{Lyman, Balmer, Paschen, Brackett}', explanation: 'holding n₁ fixed and running n₂ upward generates one series per lower rung; each series is named for the astronomer who mapped it.' },
    ], result: 'Every hydrogen line obeys $\\tfrac{1}{\\lambda} = R_H\\left(\\tfrac{1}{n_1^2} - \\tfrac{1}{n_2^2}\\right)$ with $R_H = 10967758.34\\ \\text{m}^{-1}$ — one constant, two integers, the whole spectrum.' },
    { kind: 'example', title: 'Illustration: Lyman-alpha recomputed from the ladder', steps: [
      'Sol. Split: the gap from the ladder, then the wavelength from the gap.',
      'The 2→1 gap: ΔE = 13.598287 × (1 − 1/4) = 13.598287 × 0.75 = 10.198715 eV.',
      'Convert with h c = 1239.841984 eV·nm: λ = 1239.841984/10.198715 = 121.5684 nm.',
      'Check by the Rydberg route: 1/λ = R_H(1/1² − 1/2²) = R_H × 3/4 gives the same 121.5684 nm — the ladder route and the wave-number route are one arithmetic wearing two coats.',
    ], answer: 'λ(Lyman-α) = 121.5684 nm — the far-ultraviolet photon that empties the n = 2 room.' },
    { kind: 'para', text: 'The same arithmetic prices every other line. The 3→2 drop releases 13.598287 × 5/36 = 1.888651 eV, which converts to 656.4696 nm — H-alpha, the deep red line that dominates emission nebulae and gave Balmer’s series its name. The two Illustrations bracket the register: one line in the far ultraviolet, one in the visible, both from the same two constants. When an exam asks for a hydrogen wavelength, it is asking for exactly this subtraction.' },
    { kind: 'para', text: 'Each series crowds toward a limit because the upper rungs crowd toward zero. As n₂ grows, the gap E_{n₂} − E_{n₁} rises toward the full binding energy of the lower rung, and never past it: the limiting wavelength is exactly λ_limit = n₁²/R_H. Four series matter by name — Lyman (n₁ = 1, ultraviolet), Balmer (n₁ = 2, visible and near ultraviolet), Paschen (n₁ = 3) and Brackett (n₁ = 4) in the infrared — and their four limits are four direct readings of the same constant.' },
    { kind: 'figure', caption: 'Figure F3 — the series-limit map: the four series limits 91.176, 364.705, 820.6 and 1458.8 nm placed on a logarithmic wavelength ruler, with Lyman-alpha and H-alpha marked as the brightest members of the first two series and the visible band shaded.', svg: qchemBFig3() },
    { kind: 'para', text: 'Figure F3 lays the four limits on one logarithmic ruler, and the log scale earns its keep: on it, each series occupies a comfortable span, the limits sit at exact factors of 4, 9 and 16 of the Lyman limit, and the visible band catches H-alpha like a fly in amber. The map is also a reading guide for real spectra — lines from one series pile up on the short-wavelength side of their limit, which is how astronomers assign an unmarked line to its family.' },
    { kind: 'table', caption: 'The four named series of hydrogen', head: ['series', 'lower rung n₁', 'series limit (nm)', 'region'], rows: [
      ['Lyman', '1', '91.176', 'far ultraviolet'],
      ['Balmer', '2', '364.705', 'near ultraviolet / visible'],
      ['Paschen', '3', '820.6', 'infrared'],
      ['Brackett', '4', '1458.8', 'infrared'],
    ] },
    { kind: 'para', text: 'The limits close the ladder’s story: the same Rydberg constant that prices every rung prices every limit, and the four astronomers’ names label four windows into one arithmetic. Everything so far has described one proton and one electron. The next section keeps the electron and swaps the nucleus — and the entire structure survives, priced by one new integer.' },
    { kind: 'heading', text: 'Hydrogen-Like Ions' },
    { kind: 'para', text: 'Strip the atom down to one electron and any nucleus — He+ with charge Z = 2, Li2+ with Z = 3, all the way up the periodic table — and the lesson’s whole machinery survives intact. These hydrogen-like ions solve the same Schrödinger equation with one symbol changed: the Coulomb potential carries the nuclear charge Z, so the prefactor of the ladder squares it. The isoelectronic honesty is the section’s spine: one electron, any nucleus, one law — and the law is the simplest scaling in atomic physics.' },
    { kind: 'derivation', title: 'The Z-squared scaling law', statement: 'Show how the hydrogen ladder rescales when the proton is replaced by a nucleus of charge Z, and price He+ and Li2+.', steps: [
      { label: 'The potential gains Z', formula: 'V(r) = -\\frac{Z e^2}{4\\pi\\varepsilon_0\\, r}', explanation: 'every derivation of section 3 goes through unchanged except that e² is replaced by Z e² wherever the nucleus appears — one substitution, nothing else moves.' },
      { label: 'The ladder gains Z squared', formula: 'E_n(Z) = -\\frac{\\mu e^4}{2(4\\pi\\varepsilon_0)^2\\hbar^2}\\cdot\\frac{Z^2}{n^2}', explanation: 'the Z enters the prefactor squared, because the prefactor carries e⁴: the ladder law E_n = −Z² × 13.605693/n² eV holds on the bare register.' },
      { label: 'Price the ions', formula: 'E_1(\\text{He}^{+}) = 4 \\times 13.605693 = 54.422772\\ \\text{eV}, \\quad E_1(\\text{Li}^{2+}) = 9 \\times 13.605693 = 122.4512\\ \\text{eV}', explanation: 'helium’s remaining electron binds four times harder than hydrogen’s, lithium’s once-ionized electron nine times harder — the electron is the same, the well is Z² deeper.' },
      { label: 'The wavelengths shrink by Z squared', formula: '\\lambda \\propto \\frac{1}{Z^2} \\;\\Rightarrow\\; \\lambda(\\text{He}^{+},\\, 2 \\to 1) = 30.376\\ \\text{nm}', explanation: 'each photon energy is Z² times the hydrogen gap, and λ = h c/ΔE divides by Z² — the He+ 2→1 line sits at one quarter of hydrogen’s bare Lyman-alpha wavelength, 121.5023 nm.' },
    ], result: 'The isoelectronic ladder reads $E_1 = Z^2 \\times 13.605693\\ \\text{eV}$ — 13.605693, 54.422772, 122.4512 eV for Z = 1, 2, 3 — and every line shortens by $1/Z^2$.' },
    { kind: 'figure', caption: 'Figure F4 — the Z² scaling: the H, He+ and Li2+ ladders drawn with identical shapes and Z²-deeper labels, E1 = 13.605693, 54.422772 and 122.4512 eV, with the 2→1 lines at 121.5023, 30.376 and 13.5003 nm.', svg: qchemBFig4() },
    { kind: 'para', text: 'Figure F4 draws the three ladders side by side, and the drawing’s trick is the teaching: the shapes are identical, because Z² multiplies every energy by the same factor and the ladder’s 1/n² skeleton never changes. What the eye reads as three copies of one ladder, the labels price as three different atoms — and the 2→1 arrows show the photon families marching into the ultraviolet as Z grows: 121.5023, 30.376, 13.5003 nm, each a clean division by Z².' },
    { kind: 'table', caption: 'The isoelectronic register: one electron, any nucleus', head: ['ion', 'Z', 'E_1 (eV)', '2→1 line (nm)'], rows: [
      ['H', '1', '13.605693', '121.5023'],
      ['He+', '2', '54.422772', '30.376'],
      ['Li2+', '3', '122.4512', '13.5003'],
    ] },
    { kind: 'para', text: 'The He+ line in the table has an astronomer’s name. Stellar spectra show a strong ultraviolet recombination feature near 30.38 nm, quoted in the literature as the HeII 303.8 Å line: ionized helium capturing an electron, then cascading down the same ladder this lesson prices. The register’s 30.376 nm is that line computed from first principles — one more proof that the hydrogen-like machinery is not a classroom abstraction but the working tool of stellar spectroscopy.' },
    { kind: 'para', text: 'The Z² law also contracts the geometry. The Bohr radius of a hydrogen-like ion scales as a_n(Z) = a₀ n²/Z, so the He+ ground orbit has radius a₀/2 = 0.2645886 Å and the Li2+ ground orbit a₀/3 = 0.1763924 Å — the Z²-deeper well is also a 1/Z-tighter well, the same Coulomb mathematics read through length instead of energy. Deep and tight are two views of one fact: the electron is held closer, so it takes more energy to free it.' },
    { kind: 'callout', tone: 'insight', title: 'Why the same ladder survives', text: 'Nothing about the Z² law is new machinery. The separation of lesson 4.1 never used the value of the nuclear charge; the quantum numbers of section 1 mint unchanged; the census of section 2 counts identically; and the ladder of section 3 rescales by one squared factor. One electron, any nucleus — the exactly-solvable family is one family, and the syllabus lines that list the hydrogen atom alongside the box and the oscillator are listing its membership card.' },
    { kind: 'heading', text: 'The Selection Rule, Priced' },
    { kind: 'para', text: 'Not every downward drop radiates. The full quantum story says a transition emits light in proportion to its dipole matrix element — the overlap of the initial state, the dipole operator, and the final state. If that integral vanishes, the line is forbidden, whatever the energy ladder would like: selection rules are the ladder’s traffic laws, and this section prices the most important one from scratch rather than postulating it.' },
    { kind: 'para', text: 'The angular part of the story is surprisingly small. For the dipole operator’s angular factor cos θ, the whole question reduces to integrals of the form ⟨Y_lm|cos θ|Y_l′m′⟩ over the sphere — how strongly the spherical harmonic of the final state couples to the initial one. Two witnesses decide the rule: one channel that lives, one that dies, both computed exactly.' },
    { kind: 'derivation', title: 'Pricing the cos-theta matrix elements', statement: 'Compute ⟨Y00|cos θ|Y10⟩ and ⟨Y00|cos θ|Y20⟩ over the full sphere, and read off the fate of the s→p and s→d channels.', steps: [
      { label: 'The living channel', formula: '\\langle Y_{00} | \\cos\\theta | Y_{10} \\rangle = \\tfrac{1}{\\sqrt{3}} = 0.57735027', explanation: 'Y00 is isotropic and Y10 carries cos θ, so the integrand is cos²θ; its polar integral is 2/3 and the azimuthal loop gives 2π, leaving exactly 1/√3 — the 0→1 channel lives with strength 0.57735027.' },
      { label: 'The dead channel', formula: '\\langle Y_{00} | \\cos\\theta | Y_{20} \\rangle = 0', explanation: 'Y20 carries (3cos²θ − 1), so the integrand is an odd function of u = cos θ: positive and negative lobes cancel in exact symmetry, and the integral is zero — not small, zero.' },
      { label: 'The rule, priced', formula: '\\Delta l = \\pm 1', explanation: 'cos θ couples l to l ± 1 and nothing else: the s→p line (Δl = +1) carries the 0.57735027 witness, the s→d line (Δl = +2) carries the zero witness. The selection rule is the matrix element, computed.' },
    ], result: 'The dipole rule $\\Delta l = \\pm 1$ is not a decree: it is $\\langle Y_{00}|\\cos\\theta|Y_{10}\\rangle = 0.57735027$ against $\\langle Y_{00}|\\cos\\theta|Y_{20}\\rangle = 0$ — one live channel, one dead channel, both priced.' },
    { kind: 'para', text: 'The dead channel deserves a second look, because exam questions love it. Why does the s→d line die? Because cos θ can turn a spherical harmonic over by exactly one rung of l and no more: the three-powers integrand (3cos²θ − 1)·cos²θ is odd about the equator, its lobes cancel pairwise, and no numerical fuzz can revive it. One matrix element, honestly computed, forbids a whole family of spectral lines — the 1s→3d jump is energetically available and optically silent.' },
    { kind: 'callout', tone: 'insight', title: 'Selection rules are symmetry wearing arithmetic', text: 'The zero in the dead channel comes from parity — the integrand changes sign under reflection about the equatorial plane, so the integral cancels itself. Every selection rule in quantum mechanics works this way: an operator with definite symmetry cannot connect states of the wrong symmetry, and the matrix element does the bookkeeping. When a rule seems arbitrary, ask which symmetry produces it — the answer is always an integral like this one, waiting to be computed.' },
    { kind: 'para', text: 'Exam-style, this lesson is priced at exactly two syllabus altitudes. The GATE 2026 CY syllabus lists, under hydrogen and hydrogen-like atoms, “atomic orbitals; radial distribution function” — the census vocabulary of sections 1 and 2 plus the radial bookkeeping lesson 4.3 will develop. The CSIR-NET chemical-sciences syllabus lists the “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals” — the census, the shapes, and the ladder of this lesson inside one family. Both lines reward the same three skills: range rules recited cold, the census counted without inventing subshells, and one ladder arithmetic done from constants rather than memory.' },
    { kind: 'callout', tone: 'exam', title: 'Exam corner: the verbatim lines', text: 'GATE 2026 CY (official syllabus, Section “Structure”): “Hydrogen and hydrogen-like atoms: atomic orbitals; radial distribution function.” CSIR-NET Chemical Sciences (official syllabus): “exactly-solvable systems: particle-in-a-box, harmonic oscillator and the hydrogen atom, including shapes of atomic orbitals; orbital and spin angular momenta.” This lesson delivers the orbital census and the shapes’ quantum-number scaffold; lesson 4.3 adds the radial distribution function; lesson 4.4 adds the spin angular momenta. Exam-style questions here ask for counts, ladder prices and the Δl = ±1 verdict — all three are arithmetic, not memory.' },
    { kind: 'formula', name: 'Dipole selection rule', latex: '\\Delta l = \\pm 1, \\qquad \\Delta m = 0, \\, \\pm 1', note: 'priced by ⟨Y00|cos θ|Y10⟩ = 0.57735027 (lives) and ⟨Y00|cos θ|Y20⟩ = 0 (dies); Δm comes from the azimuthal factor of the dipole operator.' },
    { kind: 'heading', text: 'The Thermal Honesty' },
    { kind: 'para', text: 'One register number remains, and it is the strangest: at room temperature, how many hydrogen atoms sit in the n = 2 room, ready to absorb or emit Lyman light? The Boltzmann distribution answers for any thermal bath: the population of a state of energy E above the ground state carries the factor exp(−E/kT), with kT the thermal energy scale. Everything in this lesson — the 10.198715 eV gap, the 0.025693 eV thermal scale — meets in one exponent.' },
    { kind: 'derivation', title: 'The Boltzmann population of the n = 2 room', statement: 'Compute the equilibrium population ratio N₂/N₁ for hydrogen at 298.15 K, and convert it to an order of magnitude.', steps: [
      { label: 'The thermal scale', formula: 'kT = \\frac{1.380649 \\times 10^{-23} \\times 298.15}{1.602176634 \\times 10^{-19}} = 0.025693\\ \\text{eV}', explanation: 'Boltzmann’s constant times room temperature, converted to electron-volts: the whole thermal budget of a 298.15 K bath is one fortieth of an electron-volt.' },
      { label: 'The gap in thermal units', formula: '\\frac{\\Delta E}{kT} = \\frac{10.198715}{0.025693} = 396.95', explanation: 'the 2→1 gap is nearly four hundred thermal units deep — the exponent that will decide everything.' },
      { label: 'The Boltzmann factor', formula: '\\frac{N_2}{N_1} = e^{-396.95} = 4.037 \\times 10^{-173}', explanation: 'exp of minus 396.95: the population of the n = 2 room is 4.037e-173 of the ground-state population — a number with 172 zeros after its decimal point.' },
      { label: 'In base ten', formula: '\\log_{10}\\left(\\frac{N_2}{N_1}\\right) = -172.39', explanation: 'the honest way to quote such a number: its logarithm. Minus 172.39 means not one atom in 10¹⁷² sits in the n = 2 room at 298.15 K.' },
    ], result: 'At 298.15 K, $N_2/N_1 = 4.037 \\times 10^{-173}$ (log₁₀ = −172.39): the ladder is astronomically steep at room temperature, and the atom’s excited rooms are empty.' },
    { kind: 'para', text: 'Read that number slowly, because no other register entry teaches scale the way it does. A laboratory flask holds perhaps 10²³ hydrogen atoms; the Boltzmann census says its n = 2 population is 4.037 × 10⁻¹⁷³ of the ground population — not one excited atom, not in the age of the universe. Room-temperature hydrogen is ground-state hydrogen, full stop. Any absorption experiment at the Lyman wavelengths must first pump the atoms by other means, because the thermal bath will never do it.' },
    { kind: 'para', text: 'The stellar honesty completes the picture. A stellar atmosphere at 10⁴ K carries a thermal scale of about 0.861733 eV — about thirty-three times the room-temperature budget — and its Boltzmann census for the same 10.198715 eV gap is about seven excited atoms per million: a factor of roughly 10¹⁶⁷ richer than the laboratory. Those few per-million atoms are exactly the audience the Lyman lines need, which is why stellar ultraviolet spectra blaze with hydrogen while the laboratory bottle stays dark. Same ladder, same arithmetic, different thermal bath.' },
    { kind: 'callout', tone: 'insight', title: 'Why the ladder’s steepness is a gift', text: 'The 4.037e-173 emptiness looks like bad news for spectroscopy, and in the laboratory it is. But it is also the reason the ground state is a reliable starting point: every atom a measurement meets is in the same known state, and every laser transition begins from a population that the thermal bath cannot scramble. The steepness that starves laboratory spectroscopy feeds atomic certainty — and stellar atmospheres, running hotter, reopen the ladder room by room.' },
    { kind: 'para', text: 'The lesson’s register is now complete. Three quantum numbers name every orbital; the census counts 1, 4, 9, 16 orbitals and 2, 8, 18, 32 states; the ladder prices 13.598287, 3.399572, 1.510921, 0.849893 eV; the lines fall at 121.5684 and 656.4696 nm, crowding into limits at 91.176, 364.705, 820.6 and 1458.8 nm; the ions rescale everything by Z² — 54.422772 and 122.4512 eV for He+ and Li2+; the Δl = ±1 rule prices at 0.57735027 against an exact zero; and the thermal bath empties the ladder with 4.037 × 10⁻¹⁷³. Every number is one arithmetic, from one constants spine — and the exercises that follow run the arithmetic until it is yours.' },
    { kind: 'quiz', title: 'Checkpoint: the census, the ladder, the lines', items: [
      { q: 'How many orbitals does the n = 3 shell contain, and how many electron states once spin is counted?', options: ['9 orbitals and 18 states', '3 orbitals and 6 states', '6 orbitals and 12 states', '9 orbitals and 9 states', '18 orbitals and 36 states'], answer: 0, explain: 'The census is n² = 9 orbitals — one 3s, three 3p, five 3d — and each orbital doubles under the two spin projections, giving 2n² = 18 states. Counting only subshells (3) or only m projections (6) misses the multiplication; 18 orbitals doubles the wrong quantity.' },
      { q: 'Which list names every orbital of the n = 2 shell?', options: ['2s only', '2s and 2p', '2s, 2p and 2d', '2p only', '1s and 2s'], answer: 1, explain: 'The azimuthal range l = 0 … n − 1 gives l = 0 (the 2s orbital) and l = 1 (the three 2p orbitals) and nothing else. The letter d belongs to l = 2, which the cap l = n − 1 = 1 forbids in this shell — a 2d orbital does not exist.' },
      { q: 'The binding energy of the n = 4 level of hydrogen (reduced register) is', options: ['13.598287 eV', '3.399572 eV', '1.510921 eV', '0.849893 eV', '13.605693 eV'], answer: 3, explain: 'The ladder divides the reduced ground-state binding by n²: 13.598287/16 = 0.849893 eV. The 13.598287 value is the n = 1 rung, 3.399572 is n = 2 and 1.510921 is n = 3; 13.605693 eV is the bare infinite-mass ground energy, not any rung of the reduced ladder.' },
      { q: 'A hydrogen-like ion of nuclear charge Z: how do its energies and wavelengths compare with the bare Z = 1 ladder?', options: ['energies scale as Z and wavelengths as Z', 'energies scale as Z² and wavelengths as Z²', 'energies scale as Z and wavelengths as 1/Z', 'energies scale as Z² and wavelengths as 1/Z²', 'neither changes — only the nuclear mass shifts'], answer: 3, explain: 'The Coulomb prefactor carries Z², so E_1 = Z² × 13.605693 eV — He+ binds at 54.422772 eV. Wavelengths are h c divided by the gap, so they shrink as 1/Z²: the He+ 2→1 line sits at 30.376 nm, one quarter of the bare Lyman-alpha wavelength.' },
      { q: 'The dipole matrix element ⟨Y00|cos θ|Ylm⟩ couples l only to l ± 1. Which line therefore dies?', options: ['2p → 1s (Δl = −1)', '3p → 1s (Δl = −1)', '3s → 2p (Δl = +1)', '2p → 2s (Δl = −1, Δn = 0)', '1s → 3d (Δl = +2)'], answer: 4, explain: 'The s→d channel asks cos θ to cross two rungs of l; the witness integral ⟨Y00|cos θ|Y20⟩ = 0 exactly — odd symmetry cancels it. The p→s channels carry Δl = −1 and live (witness 0.57735027), and Δn = 0 is not an angular-momentum crime: 2p → 2s fails only if the energies forbid it, not the dipole rule.' },
    ] },
    { kind: 'exercises', title: 'Exercises: run the census arithmetic', sets: [
      { level: 'L1', questions: [
        { q: 'List every subshell of the n = 3 shell, give the orbital count of each, and show that the total equals n².',
          solution: [
            'Sol. Split: the l range, the per-subshell counts, then the total.',
            'The azimuthal range rule gives l = 0, 1, 2 for n = 3 — the 3s, 3p and 3d subshells.',
            'Each subshell holds 2l + 1 orbitals: 1 for 3s, 3 for 3p, 5 for 3d.',
            'Sum: 1 + 3 + 5 = 9 = 3² — the shell census of section 2, closed exactly.',
          ],
          answer: 'n = 3 carries 3s, 3p and 3d with 1 + 3 + 5 = 9 orbitals — the n² = 9 census (18 states with spin).' },
        { q: 'How many magnetic projections m does an l = 2 (d) orbital admit, and what are their values?',
          solution: [
            'Sol. Read the projection range rule directly.',
            'The magnetic range is m = −l, …, +l, so l = 2 admits five integers.',
            'They are m = −2, −1, 0, +1, +2 — the count 2l + 1 = 5 that the census sums.',
          ],
          answer: 'Five projections: m = −2, −1, 0, +1, +2 (2l + 1 = 5 for the d subshell).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the binding energy of the n = 2 rung of hydrogen from the reduced ground-state energy.',
          solution: [
            'Sol. Divide the ground binding by n².',
            'The ladder law: E_n = E_1/n² with E_1 = 13.598287 eV on the reduced register.',
            'E_2 = 13.598287/4 = 3.399572 eV — exactly one quarter of the ground depth.',
          ],
          answer: 'E_2 = 3.399572 eV, one quarter of the 13.598287 eV ground-state binding.' },
        { q: 'Compute the binding energy of the n = 3 rung of hydrogen and its ratio to the ground state.',
          solution: [
            'Sol. Apply the 1/n² law and form the ratio.',
            'E_3 = 13.598287/9 = 1.510921 eV.',
            'The ratio to the ground state is 1/9: the ladder compresses as n grows.',
          ],
          answer: 'E_3 = 1.510921 eV — one ninth of the ground-state binding.' },
        { q: 'Give the with-spin census of the first four shells and name the shell capacities it produces.',
          solution: [
            'Sol. Double the n² census, shell by shell.',
            'The orbital census is n² = 1, 4, 9, 16; each orbital carries two spin projections.',
            'With spin: 2n² = 2, 8, 18, 32 — the periodic table’s shell capacities.',
          ],
          answer: '2n² = 2, 8, 18, 32 for n = 1, 2, 3, 4 — the electron capacities of the first four shells.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Recompute the Lyman-alpha wavelength of hydrogen from the energy ladder, using h c = 1239.841984 eV·nm.',
          solution: [
            'Sol. Split: the gap from the ladder, then the wavelength from the gap.',
            'The 2→1 gap: ΔE = 13.598287 × (1 − 1/4) = 10.198715 eV.',
            'Convert: λ = h c/ΔE = 1239.841984/10.198715 = 121.5684 nm.',
            'Check: the Rydberg route 1/λ = R_H × 3/4 returns the same 121.5684 nm.',
          ],
          answer: 'λ(Lyman-α) = 121.5684 nm from ΔE = 10.198715 eV.',
          figures: [{ caption: 'the 2→1 arrow on the ladder with the gap and conversion that price Lyman-alpha', svg: qchemBSolFig1() }] },
        { q: 'Recompute the H-alpha wavelength of hydrogen (the 3→2 Balmer-alpha line) from the ladder.',
          solution: [
            'Sol. Take the 3→2 gap and convert.',
            'ΔE = 13.598287 × (1/4 − 1/9) = 13.598287 × 5/36 = 1.888651 eV.',
            'λ = 1239.841984/1.888651 = 656.4696 nm — the red line that named the Balmer series.',
          ],
          answer: 'λ(H-α) = 656.4696 nm from ΔE = 1.888651 eV.' },
        { q: 'Compute the thermal energy kT at 298.15 K in electron-volts.',
          solution: [
            'Sol. Multiply Boltzmann’s constant by the temperature, then convert.',
            'kT = 1.380649e-23 × 298.15 = 4.116405e-21 J.',
            'Divide by the electron charge: 4.116405e-21/1.602176634e-19 = 0.025693 eV.',
          ],
          answer: 'kT(298.15 K) = 0.025693 eV — one fortieth of an electron-volt.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the Boltzmann population ratio N₂/N₁ for hydrogen at 298.15 K and quote it in base ten.',
          solution: [
            'Sol. Split: the gap in thermal units, then the exponential.',
            'ΔE/kT = 10.198715/0.025693 = 396.95 thermal units deep.',
            'N₂/N₁ = exp(−396.95) = 4.037 × 10⁻¹⁷³.',
            'In base ten: log₁₀(N₂/N₁) = −172.39 — the honest quotation of a number this small.',
          ],
          answer: 'N₂/N₁ = 4.037 × 10⁻¹⁷³, log₁₀ = −172.39: the n = 2 room is empty at 298.15 K.' },
        { q: 'Compute the Lyman and Balmer series limits of hydrogen and explain why every series converges to one.',
          solution: [
            'Sol. Send the upper level to infinity in the Rydberg formula.',
            'The limit wavelength is λ_limit = n1²/R_H with R_H = 10967758.34 m⁻¹.',
            'Lyman (n1 = 1): 1/R_H = 91.176 nm; Balmer (n1 = 2): 4/R_H = 364.705 nm — exactly four times.',
            'Each series converges because the upper rungs crowd toward zero energy: the photon energy approaches the lower rung’s full binding and cannot exceed it.',
          ],
          answer: 'Lyman limit 91.176 nm; Balmer limit 364.705 nm — each series piles up against n1²/R_H.',
          figures: [{ caption: 'the series-limit zoom: n1²/R_H with the first two limits marked on the ruler', svg: qchemBSolFig2() }] },
        { q: 'Compute ⟨Y00|cos θ|Y10⟩ and ⟨Y00|cos θ|Y20⟩ and decide which dipole channel survives.',
          solution: [
            'Sol. Split: the living integral, then the dead one.',
            '⟨Y00|cos θ|Y10⟩: the integrand is cos²θ, whose polar integral is 2/3 and azimuthal loop 2π, leaving 1/√3 = 0.57735027 — the 0→1 channel lives.',
            '⟨Y00|cos θ|Y20⟩: the integrand is odd in u = cos θ, so the lobes cancel exactly and the integral is 0 — the 0→2 channel dies.',
            'Verdict: s→p lines carry Δl = +1 and radiate; s→d lines are forbidden by an exact zero, not a small number.',
          ],
          answer: '⟨Y00|cos θ|Y10⟩ = 0.57735027 (lives); ⟨Y00|cos θ|Y20⟩ = 0 (dies) — the Δl = ±1 rule, priced.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Price the He+ ladder: the ground-state binding energy and the 2→1 photon wavelength, on the bare register.',
          solution: [
            'Sol. Apply the Z² law with Z = 2.',
            'E_1(He+) = 4 × 13.605693 = 54.422772 eV.',
            'The 2→1 gap: 54.422772 × 0.75 = 40.817079 eV, so λ = 1239.841984/40.817079 = 30.376 nm.',
            'This is the line astronomers quote as HeII 303.8 Å — the register’s recombination honesty.',
          ],
          answer: 'E_1(He+) = 54.422772 eV; λ(2→1) = 30.376 nm (the HeII 303.8 Å line).',
          figures: [{ caption: 'the isoelectronic comparison: H beside He+ under the × Z² arrow', svg: qchemBSolFig3() }] },
        { q: 'Compute the Paschen and Brackett series limits of hydrogen.',
          solution: [
            'Sol. Continue the n1²/R_H pattern into the infrared.',
            'Paschen (n1 = 3): 9/R_H = 820.6 nm — rounding to one decimal per the register.',
            'Brackett (n1 = 4): 16/R_H = 1458.8 nm.',
            'Both limits sit far red of Balmer’s 364.705 nm: the ladder’s upper rungs price infrared photons.',
          ],
          answer: 'Paschen limit 820.6 nm; Brackett limit 1458.8 nm.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Price the Li2+ ladder: ground-state binding, the 2→1 wavelength, and the compression factor relative to the bare hydrogen line.',
          solution: [
            'Sol. Apply the Z² law with Z = 3.',
            'E_1(Li2+) = 9 × 13.605693 = 122.4512 eV.',
            'The 2→1 gap: 122.4512 × 0.75 = 91.838429 eV, so λ = 1239.841984/91.838429 = 13.5003 nm.',
            'Compression: the bare hydrogen 2→1 line is 121.5023 nm, and 121.5023/9 = 13.5003 nm — every wavelength divides by Z² exactly.',
          ],
          answer: 'E_1(Li2+) = 122.4512 eV; λ(2→1) = 13.5003 nm — one ninth of the bare Lyman-alpha 121.5023 nm.' },
        { q: 'Assemble the isoelectronic register: E_1 and the 2→1 wavelength for Z = 1, 2, 3, then name the one correction the bare register ignores.',
          solution: [
            'Sol. Build the Z-table from the bare spine, one row per nucleus.',
            'Z = 1: E_1 = 13.605693 eV, line 121.5023 nm; Z = 2: 54.422772 eV, line 30.376 nm; Z = 3: 122.4512 eV, line 13.5003 nm.',
            'The pattern is E_1 ∝ Z² and λ ∝ 1/Z² — the Coulomb prefactor carries Z² and nothing else in the equation knows the nucleus exists.',
            'The ignored correction: the finite nuclear mass (the reduced-mass replacement μ for m_e of lesson 4.1) — it shifts each ion’s ladder by a few parts in ten thousand, largest for the lightest nucleus, and lesson 4.1’s register prices it for hydrogen.',
          ],
          answer: 'E_1 = 13.605693, 54.422772, 122.4512 eV and λ(2→1) = 121.5023, 30.376, 13.5003 nm for Z = 1, 2, 3; the bare register ignores the finite-mass (reduced-mass) correction.' },
      ] },
    ] },
  ],
}
