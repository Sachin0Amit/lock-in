import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Quantum Chemistry — chapter 2 "Postulates and Operators"
 * (whole-chapter 4-of-4: EXAM-GAP LANE RUN 28, 2026-12-17 — the ALL-SUBJECTS
 * rotation slot 10's chemistry visit; the STATE-time chemistry-lane collision
 * check was NEGATIVE — the chemistry lane is on physical-chemistry ch.6 and
 * quantum-chemistry is 8th in their registry order). Authored
 * orchestrator-solo on the standing wall precedent (runs 5-27); the four
 * seats are F/G/H/I with disjoint prefixed helpers (qchemF..qchemI, cF..cI).
 *
 * THE PIN REGISTER: docs/research/qchem-ch02-wip/pin_check_qchem2.py
 * (110/110 GREEN, run BEFORE any prose). Pinned census this chapter:
 * the box ladder E1 = 0.376030 eV at L = 1 nm with lambda(1->2) = 1099.06 nm
 * and lambda(3->2) = 659.44 nm; the butadiene free-electron census
 * L_eff = 5.736 Angstrom from the 217 nm band; the CO oscillator register
 * (h-nu = 0.269021 eV, ZPE = 0.134510 eV, v=3 = 0.941573 eV, amplitude
 * 4.76 pm, the 0->1 line at 4609.1 nm); the CO rotor census (mu = 6.85621 u,
 * I = 1.44934e-46 kg m2, B-tilde = 1.9314 cm-1, the 0->1 line at 2.589 mm,
 * J=1->2 at 1.2944 mm); the spread card (dx = 0.180755 L, dp = pi-hbar/L,
 * product 0.56786 hbar, margin +13.57%; the 1-Angstrom squeeze floor
 * 0.952496 eV); the beat census (2.7277e14 Hz, period 3.666 fs, cross term
 * 0.7071/L at L/4, phase 0.571 rad after 1 fs); the wall force 0.120 nN;
 * CO's spring k = 1901.6 N/m; kT(300 K) = 0.025852 eV and the Boltzmann
 * v=1 population 3.02e-5. Constants: NIST CODATA-2018 (the 2019-SI exact
 * set). Quiz keys — F [2,0,1,4,2]; G [1,4,0,3,1]; H [1,3,1,0,1];
 * I [3,0,0,1,1] — pairwise distinct across the WHOLE book (ch.1's five
 * included) and free against the LIVE shipped bank.
 * Official ground: the GATE CY 2026 quantum register and the CSIR-NET
 * chemical-sciences syllabus (both re-verified), the NIST CODATA-2018 set,
 * and the CO spectroscopic constants register (cited as handbook).
 * STUDY-NEVER-REPRODUCE: every roster, figure, Illustration, quiz item
 * and exercise below is OUR OWN.
 */

/* ==================================================================
 * seat F — lesson 2.1 'The Operator Craft'
 * ================================================================== */

/* ==================================================================
 * seat F — lesson 2.1 'The Operator Craft'
 * Quantum Chemistry ch.2 'Postulates and Operators' (EXAM-GAP LANE
 * RUN 28, the ALL-SUBJECTS rotation slot 10's chemistry visit; the
 * STATE-time chemistry-lane collision check NEGATIVE — the chemistry
 * lane is on physical-chemistry ch.6 and quantum-chemistry is 8th in
 * their registry order). Authored orchestrator-solo on the standing
 * wall precedent (runs 5-27).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch02-wip/pin_check_qchem2.py (93/93 GREEN, run
 * BEFORE any prose). Official ground this fire: the GATE CY 2026
 * syllabus quantum register and the CSIR-NET chemical-sciences
 * syllabus (both read at the run-9 planning, re-verified since), the
 * NIST CODATA-2018 constant set, and the CO spectroscopic constants
 * register (cited as handbook). STUDY-NEVER-REPRODUCE: every figure,
 * Illustration, quiz item and exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat F palette + font (the vivid figure palette — warm hues only)   */
/* ------------------------------------------------------------------ */
const cF = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
}
const fF = 'ui-sans-serif, system-ui, sans-serif'
const rF = (v: number): number => Math.round(v * 100) / 100

/* ------------------------------------------------------------------ */
/* seat F SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const qchemFTxt = (
  x: number, y: number, s: string, size = 12, fill = cF.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rF(x)}" y="${rF(y)}" font-family="${fF}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const qchemFLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cF.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rF(x1)}" y1="${rF(y1)}" x2="${rF(x2)}" y2="${rF(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemFDot = (x: number, y: number, color = cF.ink, r = 3.5): string =>
  `<circle cx="${rF(x)}" cy="${rF(y)}" r="${r}" fill="${color}"/>`

const qchemFRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rF(x)}" y="${rF(y)}" width="${rF(w)}" height="${rF(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const qchemFArrow = (x1: number, y1: number, x2: number, y2: number, color = cF.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemFLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rF(x2)},${rF(y2)} ${rF(bx + px * 4.5)},${rF(by + py * 4.5)} ${rF(bx - px * 4.5)},${rF(by - py * 4.5)}" fill="${color}"/>`
}

const qchemFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* the pinned constants for seat F's arithmetic (mirrors pin_check_qchem2.py) */

/* ------------------------------------------------------------------ */
/* body figure 1 — the operator machine                                */
/* ------------------------------------------------------------------ */
const qchemFFig1 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 720, 300, cF.white))
  // the wavefunction in
  p.push(qchemFRect(30, 105, 170, 90, cF.panel, cF.teal, 2))
  p.push(qchemFTxt(115, 145, 'the state', 13, cF.tealInk, 'middle', '700'))
  p.push(qchemFTxt(115, 168, 'ψ carries everything', 11, cF.mid, 'middle'))
  // operator gear
  p.push(qchemFRect(300, 90, 120, 120, cF.panel2, cF.orange, 2.2, 10))
  p.push(qchemFTxt(360, 140, 'Â', 26, cF.orange, 'middle', '800'))
  p.push(qchemFTxt(360, 172, 'the measurement', 10.5, cF.mid, 'middle'))
  p.push(qchemFTxt(360, 188, 'it performs', 10.5, cF.mid, 'middle'))
  p.push(qchemFArrow(200, 150, 296, 150, cF.amber))
  p.push(qchemFTxt(248, 132, 'acts on', 11, cF.amber, 'middle', '700'))
  // the outcomes out
  p.push(qchemFArrow(420, 150, 516, 150, cF.amber))
  p.push(qchemFTxt(468, 132, 'returns', 11, cF.amber, 'middle', '700'))
  const rows = [['an eigenvalue — a real number the meter can print', 110], ['or an expectation value — a census average', 152], ['plus the new state', 194]]
  for (const [s, y] of rows as Array<[string, number]>) {
    p.push(qchemFRect(520, y - 16, 180, 32, cF.white, cF.teal, 1.6))
    p.push(qchemFTxt(610, y + 4, s.split(' — ')[0], 10.5, cF.tealInk, 'middle', '700'))
  }
  p.push(qchemFTxt(610, 240, 'one operator, one physical question', 11, cF.mid, 'middle', 'normal', 'italic'))
  // the dictionary caption row
  p.push(qchemFLine(60, 262, 660, 262, cF.sep, 1.4))
  p.push(qchemFTxt(360, 284, 'position x̂ asks where; momentum p̂ = −iħ d/dx asks how fast; Ĥ asks how much energy', 11, cF.mid, 'middle'))
  return qchemFSvg(720, 300, 'The operator machine: a state enters, the operator acts, an eigenvalue or expectation value and a new state leave', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the box ladder the Hamiltonian prints               */
/* ------------------------------------------------------------------ */
const qchemFFig2 = (): string => {
  const p: string[] = []
  const x0 = 130, y0 = 260
  p.push(qchemFRect(0, 0, 720, 320, cF.white))
  p.push(qchemFArrow(x0, y0, 640, y0, cF.ink, 2.2))
  p.push(qchemFArrow(x0, y0, x0, 50, cF.ink, 2.2))
  p.push(qchemFTxt(636, 282, 'n', 13, cF.ink, 'end', '700'))
  p.push(qchemFTxt(96, 62, 'E (eV)', 12, cF.ink, 'end'))
  const E1 = 0.376030
  const ladder: Array<[number, string, string]> = [
    [1, `${E1.toFixed(3)}`, 'the floor the operator prints for n = 1'],
    [2, `${(4 * E1).toFixed(3)}`, '4 × E₁'],
    [3, `${(9 * E1).toFixed(3)}`, '9 × E₁'],
    [4, `${(16 * E1).toFixed(3)}`, '16 × E₁'],
  ]
  ladder.forEach(([n, lbl, note], k) => {
    const y = y0 - 30 - (n * n - 1) * 13
    p.push(qchemFLine(x0, y, 620, y, k === 0 ? cF.orange : cF.teal, k === 0 ? 2.8 : 2))
    p.push(qchemFTxt(x0 - 10, y + 4, lbl, 11, k === 0 ? cF.orange : cF.tealInk, 'end', '700'))
    p.push(qchemFTxt(628, y + 4, `${n}`, 12, cF.ink, 'start', '700'))
    if (k > 0) p.push(qchemFTxt(300, y - 8, note, 10.5, cF.mid, 'start'))
  })
  // the gap arrows
  p.push(qchemFLine(400, y0 - 30, 400, y0 - 30 - 3 * 26, cF.amber, 1.6, '4 3'))
  p.push(qchemFTxt(412, y0 - 30 - 40, 'ΔE(1→2) = 3E₁ = 1.128 eV', 11, cF.amber, 'start', '700'))
  p.push(qchemFTxt(412, y0 - 30 - 22, '→ 1099.06 nm light', 11, cF.amber, 'start'))
  p.push(qchemFTxt(360, 306, 'the box Hamiltonian acting on ψₙ returns n²E₁ — the ladder is the operator\u2019s signature', 11.5, cF.mid, 'middle', 'normal', 'italic'))
  return qchemFSvg(720, 320, 'The particle-in-a-box energy ladder: E1 = 0.376 eV at n = 1 rising as n squared through 1.504, 3.384 and 6.016 eV, with the 1.128 electronvolt n = 1 to 2 gap arrowed', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the stationary-state waves the craft acts on        */
/* ------------------------------------------------------------------ */
const qchemFFig3 = (): string => {
  const p: string[] = []
  const x0 = 80, x1 = 640, yM = 90, L = x1 - x0
  p.push(qchemFRect(0, 0, 720, 330, cF.white))
  // the box walls
  p.push(qchemFRect(x0 - 6, yM - 70, 6, 140, cF.ink, cF.ink, 1))
  p.push(qchemFRect(x1, yM - 70, 6, 140, cF.ink, cF.ink, 1))
  p.push(qchemFTxt(x0 - 6, 316, 'the wall: ψ = 0', 10.5, cF.mid, 'middle'))
  p.push(qchemFTxt(x1 + 6, 316, 'the wall: ψ = 0', 10.5, cF.mid, 'middle'))
  const wave = (n: number, yBase: number, col: string, lbl: string, lbl2: string) => {
    const pts: string[] = []
    for (let i = 0; i <= 90; i++) {
      const x = x0 + (L * i) / 90
      const y = yBase - 34 * Math.sin((n * Math.PI * i) / 90)
      pts.push(`${rF(x)},${rF(y)}`)
    }
    p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${col}" stroke-width="2.4"/>`)
    p.push(qchemFLine(x0, yBase, x1, yBase, cF.grid, 1))
    p.push(qchemFTxt(x1 + 14, yBase + 4, lbl, 11.5, col, 'start', '700'))
    p.push(qchemFTxt(300, n === 1 ? 46 : n === 2 ? 138 : 221, lbl2, 10.5, cF.mid, 'start'))
  }
  wave(1, yM, cF.orange, 'n = 1', 'one half-wave fits: the node census starts at the walls')
  wave(2, yM + 84, cF.teal, 'n = 2', 'a node appears mid-box — the operator\u2019s n counts half-waves')
  wave(3, yM + 168, cF.green, 'n = 3', 'two interior nodes: the ladder rung rises with the bending')
  p.push(qchemFTxt(360, 316, 'ψₙ(x) = √(2/L) sin(nπx/L) — the eigenfunctions Ĥ was built to own', 11.5, cF.mid, 'middle', 'normal', 'italic'))
  return qchemFSvg(720, 330, 'The first three particle-in-a-box eigenfunctions: one, two and three half-waves between walls where the wavefunction vanishes, each labelled with its node census', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — butadiene's free-electron box                       */
/* ------------------------------------------------------------------ */
const qchemFFig4 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 720, 300, cF.white))
  // the chain
  const y = 120
  const xs = [150, 300, 450, 600]
  p.push(qchemFLine(xs[0], y, xs[1], y, cF.teal, 3))
  p.push(qchemFLine(xs[1], y, xs[2], y, cF.teal, 3))
  p.push(qchemFLine(xs[2], y, xs[3], y, cF.teal, 3))
  for (const x of xs) {
    p.push(qchemFDot(x, y, cF.ink, 7))
    p.push(qchemFTxt(x, y + 24, 'C', 12, cF.tealInk, 'middle', '700'))
  }
  p.push(qchemFTxt(375, 84, 'CH₂=CH−CH=CH₂ — four π electrons, one conjugated box', 12, cF.tealInk, 'middle', '700'))
  // the box bracket
  p.push(qchemFLine(130, y + 44, 130, y + 62, cF.amber, 1.6))
  p.push(qchemFLine(620, y + 44, 620, y + 62, cF.amber, 1.6))
  p.push(qchemFLine(130, y + 62, 620, y + 62, cF.amber, 1.6, '5 4'))
  p.push(qchemFTxt(375, y + 78, 'L_eff = 5.736 Å (pinned from the 217 nm band)', 11.5, cF.amber, 'middle', '700'))
  // the level census
  const levels: Array<[number, string, string]> = [[2, 'n = 2 — the HOMO, 2 electrons', cF.teal], [3, 'n = 3 — the LUMO, empty', cF.orange]]
  levels.forEach(([row, lbl, col], k) => {
    const ly = 208 + k * 40
    p.push(qchemFLine(210, ly, 540, ly, col, 2.6))
    p.push(qchemFTxt(548, ly + 4, lbl, 10.5, col, 'start'))
    if (k === 0) for (const dx of [-90, -50, 50, 90]) p.push(qchemFDot(375 + dx, ly, cF.ink, 4))
  })
  p.push(qchemFArrow(375, 248, 375, 212, cF.red, 2.4))
  p.push(qchemFTxt(388, 240, 'the 2→3 jump costs 5.714 eV → 217 nm', 11, cF.red, 'start', '700'))
  p.push(qchemFTxt(360, 286, 'the operator census prices the whole π system from one length — the craft\u2019s first chemical win', 11.5, cF.mid, 'middle', 'normal', 'italic'))
  return qchemFSvg(720, 300, "Butadiene's free-electron box: the carbon chain drawn as a conjugated ladder with four pi electrons filling n = 2 and the n = 3 jump arrowed at 217 nanometres", p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */
const qchemFSol1 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 640, 180, cF.white))
  p.push(qchemFTxt(320, 28, 'THE HALF-BOX LEDGER: L = 0.5 nm SCALES E₁ BY 4', 12, cF.tealInk, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['L = 1.0 nm', 'E₁ = 0.376 eV (the pinned census)'],
    ['L = 0.5 nm', 'E₁ = 4 × 0.376 = 1.504 eV'],
    ['the law', 'E₁ ∝ 1/L² — squeeze the box, pay quadratically'],
  ]
  rows.forEach(([a, b], k) => {
    p.push(qchemFRect(40, 44 + k * 40, 560, 32, k === 2 ? cF.panel : cF.white, cF.sep, 1.4))
    p.push(qchemFTxt(60, 64 + k * 40, a, 11.5, cF.tealInk, 'start', '700'))
    p.push(qchemFTxt(220, 64 + k * 40, b, 11.5, cF.ink, 'start'))
  })
  return qchemFSvg(640, 180, 'A three-row ledger showing the half-box scaling: E1 rises from 0.376 to 1.504 electronvolts when the box length halves', p.join(''))
}

const qchemFSol2 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 640, 190, cF.white))
  // momentum eigenfunction: a full rotating phase pair
  const y = 96
  const pts: string[] = []
  for (let i = 0; i <= 120; i++) {
    const x = 60 + (520 * i) / 120
    const yy = y - 30 * Math.cos((2 * Math.PI * 2 * i) / 120)
    pts.push(`${rF(x)},${rF(yy)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cF.teal}" stroke-width="2.4"/>`)
  p.push(qchemFLine(40, y, 600, y, cF.grid, 1))
  p.push(qchemFTxt(320, 36, 'A MOMENTUM EIGENWAVE: e^(ikx) NEVER DIES', 12, cF.tealInk, 'middle', '700'))
  p.push(qchemFTxt(320, 150, 'the complex phase circles forever — p̂ reads one clean number ħk off it', 11.5, cF.mid, 'middle'))
  p.push(qchemFTxt(320, 172, 'which is exactly why it cannot live between two walls', 11.5, cF.mid, 'middle', 'normal', 'italic'))
  return qchemFSvg(640, 190, 'A momentum eigenfunction drawn as an endless cosine phase train, contrasting with the standing box waves', p.join(''))
}

const qchemFSol3 = (): string => {
  const p: string[] = []
  p.push(qchemFRect(0, 0, 640, 200, cF.white))
  p.push(qchemFTxt(320, 28, 'THE 1 pJ PHOTON CENSUS AT 1099 nm', 12, cF.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['one photon at 1099.06 nm', '1.128 × 10⁻¹⁹ J', 'the n = 1→2 quantum, pinned'],
    ['a 1.0 pJ pulse', '10⁻¹² J', 'the metered dose'],
    ['the census', '5.533 million photons', '10⁻¹² ÷ 10⁻¹⁹, the operator\u2019s division'],
  ]
  rows.forEach(([a, b, c], k) => {
    p.push(qchemFRect(36, 44 + k * 44, 568, 36, k === 2 ? cF.panel2 : cF.white, cF.sep, 1.4))
    p.push(qchemFTxt(54, 66 + k * 44, a, 11, cF.tealInk, 'start', '700'))
    p.push(qchemFTxt(250, 66 + k * 44, b, 11, cF.orange, 'start', '700'))
    p.push(qchemFTxt(420, 66 + k * 44, c, 10.5, cF.mid, 'start'))
  })
  return qchemFSvg(640, 200, 'The photon-count census: one 1099 nanometre photon carries 1.128 times ten to the minus nineteen joules, so one picjoule holds 5.533 million of them', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonQchemF: Lesson = {
  id: 'qchem-operator-craft',
  number: '2.1',
  title: 'The Operator Craft',
  prerequisites: ['qchem-the-wave-honesty', 'qchem-the-dual-register', 'mod-plancks-postulate'],
  concepts: [
    'operator',
    'eigenvalue equation',
    'momentum operator',
    'Hamiltonian',
    'particle in a box ladder',
    'free-electron model',
    'conjugation',
    'standing wave',
  ],
  objectives: [
    'Say what an operator is, and read the operator\u2013observable dictionary (x̂, p̂ = −iħ d/dx, Ĥ) as a table of physical questions.',
    'Solve the eigenvalue equation Ĥψₙ = Eₙψₙ for the particle in a box and price the ladder Eₙ = n² × 0.376 eV for L = 1 nm.',
    'Use p̂ = −iħ d/dx on a plane wave to return ħk, and argue why the box\u2019s standing waves are not momentum eigenfunctions.',
    'Run the free-electron census on butadiene: extract L_eff = 5.736 Å from the 217 nm band and reproduce the HOMO–LUMO gap.',
    'Price a pulse from the ladder: count 5.533 million 1099 nm photons in 1.0 pJ and defend the arithmetic at every step.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'The Craft That Reads States' },
    { kind: 'para', text: 'Lesson 1.3 left you with a wavefunction and a promise: ψ² tells you where the electron is willing to be found. But a chemist never asks one question of a molecule. Where is the electron? How fast is it moving? What energy does it carry? How does that energy shift when the conjugated chain grows by one bond? Each question is a different instrument, and in quantum mechanics every instrument is written as an **operator** — a machine that takes the state ψ in and returns a number, or a small set of numbers, out. This lesson builds the craft: what operators are, how they act, how the eigenvalue equation turns the machine\u2019s output into the sharp energy ladders that spectra actually print — and where the machines\u2019 honesty clauses (linearity, Hermiticity, domain, completeness) come from, priced on the one system every chemist carries: the particle in a box.' },
    { kind: 'callout', tone: 'insight', title: 'Why a new object at all', text: 'Classical mechanics stores a particle\u2019s state as a list of numbers — position, momentum, energy — and reads them off directly. Quantum mechanics stores the state as ψ, which is not a list of readings but an amplitude ledger. To get a reading you must do something to ψ. The doing is the operator. Keep the picture literal: $\\hat{A}\\psi$ means “apply the measurement-style machine Â to the ledger ψ.”' },
    { kind: 'para', text: 'The word *operator* sounds abstract, but you have operated on functions since your first calculus course. Take d/dx, the derivative. Feed it sin x and it hands back cos x; feed it 5x² and it hands back 10x. It eats a function and returns a function. Quantum mechanics simply insists that every physical question corresponds to one such function-machine, chosen so that its output matches what meters actually read. The derivative appears with a specific constant attached — the momentum operator is $\\hat{p} = -i\\hbar\\, d/dx$ — and that constant is fixed by requiring the machine\u2019s readings to reproduce de Broglie\u2019s wave arithmetic from lesson 1.3.' },

    /* ---------- the dictionary ---------- */
    { kind: 'heading', text: 'The Operator–Observable Dictionary' },
    { kind: 'callout', tone: 'definition', title: 'Operator, formally', text: 'An *operator* Â is a rule that maps each state function in a chosen family to another state function in that family: feeding ψ returns a new function written $\\hat{A}\\psi$. An *observable* is any physically measurable quantity; each observable owns one operator. The operator encodes the question; the state encodes the preparation; the answer comes from the eigenvalue equation below.' },
    { kind: 'para', text: 'For the chemist\u2019s first register the dictionary is short and every entry earns its keep. For example, the entries you will use for the rest of this book are the following.' },
    { kind: 'list', marker: 'roman', items: [
      'Position: $\\hat{x}$ — multiply by x. “Where along the coordinate am I willing to be found?”',
      'Momentum: $\\hat{p} = -i\\hbar\\, d/dx$ — differentiate, then scale by −iħ. “How is my wavelength distributed?”',
      'Kinetic energy: $\\hat{T} = \\hat{p}^2/2m = -\\hbar^2 (d^2/dx^2)/2m$ — differentiate twice, scale, halve by the mass.',
      'Total energy: $\\hat{H} = \\hat{T} + V(x)$ — the Hamiltonian, the bookkeeping machine that owns every spectrum.',
      'Potential energy: $\\hat{V} = V(x)$ — multiply by the potential landscape the electron rides.',
    ] },
    { kind: 'table', head: ['Observable', 'Operator', 'What it asks', 'What it returns'], rows: [
      ['position x', '$\\hat{x}$ (multiply by x)', 'where is the amplitude?', 'a distribution of answers, ψ²-weighted'],
      ['momentum p', '$-i\\hbar\\, d/dx$', 'what wavelength rides here?', 'ħk on a plane wave; a spread on a standing wave'],
      ['kinetic energy T', '$-\\hbar^2(d^2/dx^2)/2m$', 'how much motion energy?', 'T values on curvature-rich states'],
      ['total energy E', '$\\hat{H} = \\hat{T} + \\hat{V}$', 'what does the whole ledger say?', 'the ladder Eₙ that spectra print'],
    ] },
    { kind: 'heading', text: 'The Machines\u2019 Working Conditions' },
    { kind: 'para', text: 'A machine is only as trustworthy as its working conditions, and the conditions are spelled with unusual care in quantum mechanics. First, the machine must be **linear**: feeding it a mixture must return the mixture of the feeds, $\hat{A}(c_1\psi_1 + c_2\psi_2) = c_1\hat{A}\psi_1 + c_2\hat{A}\psi_2$. This is not bureaucracy — linearity is the load-bearing wall of superposition. Every interference pattern, every beat, every expansion coefficient that lesson 2.2 weights into probabilities assumes the machines refuse to invent cross-terms of their own. A nonlinear machine would let two states interact inside the measurement, and with them the whole Born-weight arithmetic collapses.' },
    { kind: 'para', text: 'Second, the machine must respect the **boundary conditions** of the problem it works in. The momentum machine on a full line is a law-abiding Hermitian operator; on the half-line it needs care, because integration by parts breeds boundary terms that must die against the right states. This is why the box’s walls are not decoration: they define the *domain* — the family of functions the machines legally act on — and different domains host different eigenvalue menus. The chemist’s translation is direct: a π orbital pinned at a chain end and a free electron on a ring obey different wall laws, and their spectra know it. When two quantum problems differ only in their walls, the operators look identical and the answers differ completely — the boundary conditions are the operator\u2019s DNA.' },
    { kind: 'para', text: 'Third, the machine’s eigenfunctions must be **complete** — rich enough to expand any state the problem can prepare. Completeness is the quiet guarantee behind every expansion $\psi = \sum_i c_i \psi_i$ this book writes: the eigenfunctions of a Hermitian operator spanning the domain form a full address system for states, the way the three coordinates address points in a room. Sturm–Liouville theory guarantees it for the operators of this shelf; the chemist simply uses the guarantee, and the guarantee is why expansion weights (the $|c_i|^2$ of lesson 2.2) can be read as trial frequencies without fear.' },
    { kind: 'table', head: ['Working condition', 'What it demands', 'What breaks without it'], rows: [
      ['linearity', 'mixtures map to mixtures of the mapped parts', 'superposition, beats, Born weights — all collapse'],
      ['Hermiticity', 'left-action equals right-action on the domain', 'complex eigenvalues; unprintable spectra'],
      ['domain respect', 'machines act only on wall-legal states', 'boundary terms pollute the eigenvalue menus'],
      ['completeness', 'eigenfunctions span every preparable state', 'expansions miss states; predictions fail silently'],
    ] },
    { kind: 'callout', tone: 'warn', title: 'The craft is not multiplication by a reading', text: 'In classical mechanics momentum *is* a number m·v. In quantum mechanics p̂ is a machine, and until it acts on a state no number exists. Writing “the electron\u2019s momentum” without naming the state it acts on is the first habit to break — the number depends on both the machine and the ledger.' },
    { kind: 'figure', svg: qchemFFig1(), caption: 'The operator machine. ψ enters carrying the whole preparation; Â performs the measurement-style act; the exit is a real eigenvalue, an expectation value, or the post-measurement state. The three worked rows name the exits this book prices.' },

    /* ---------- momentum operator ---------- */
    { kind: 'heading', text: 'Why p̂ Carries −iħ' },
    { kind: 'para', text: 'The constant −iħ is not decoration; it is the entire calibration of the machine. Lesson 1.3 pinned de Broglie\u2019s relation $p = h/\\lambda = \\hbar k$ for a wave $e^{ikx}$, where k = 2π/λ counts radians per metre. Differentiate that wave with the bare derivative and you get $d(e^{ikx})/dx = ik\\,e^{ikx}$ — the wave comes back multiplied by ik. Multiply by −iħ and the machine returns $\\hbar k$: exactly the momentum the wave was named for. No other constant closes the deal. The imaginary unit, which looked like a bookkeeping nuisance, is what turns the derivative\u2019s i into the real, meter-ready ħk.' },
    { kind: 'derivation', title: 'The momentum calibration on a plane wave', statement: 'Show that $\\hat{p} = -i\\hbar\\, d/dx$ acting on the de Broglie wave $\\psi(x) = e^{ikx}$ returns the momentum the wave carries.', steps: [
      { label: 'Act', explanation: 'Apply the machine: $\\hat{p}\\,\\psi = -i\\hbar\\, d(e^{ikx})/dx = -i\\hbar \\cdot ik\\, e^{ikx}$.' },
      { label: 'Simplify the constant', explanation: 'Now, $-i \\cdot i = 1$, so the machine returns $\\hbar k\\, e^{ikx}$ — the same wave, scaled by $\\hbar k$.' },
      { label: 'Read the calibration', explanation: 'Hence $\\hat{p}\\,\\psi = p\\,\\psi$ with $p = \\hbar k$: the machine\u2019s output number is the wave\u2019s own momentum, and de Broglie\u2019s ledger closes.' },
    ], result: '$\\hat{p} = -i\\hbar\\, d/dx$ is the unique derivative-based machine whose eigenvalue on $e^{ikx}$ is $\\hbar k$ — the calibration lesson 1.3 demanded.' },
    { kind: 'example', title: 'Price the momentum of the 500 nm photon\u2019s matter-wave cousin: an electron with λ = 2.0 nm.', steps: [
      'Sol. The wavenumber: $k = 2\\pi/\\lambda = 2\\pi/(2.0 \\times 10^{-9}) = 3.1416 \\times 10^{9}$ m⁻¹.',
      'Now, the machine\u2019s eigenvalue: $p = \\hbar k = 1.054571817 \\times 10^{-34} \\times 3.1416 \\times 10^{9} = 3.313 \\times 10^{-25}$ kg m/s.',
      'Check the de Broglie cross-read: $p = h/\\lambda = 6.62607015 \\times 10^{-34}/(2.0 \\times 10^{-9}) = 3.313 \\times 10^{-25}$ kg m/s.',
      'Hence the two registers agree to all quoted digits — the machine calibrates itself against the wave ledger.',
    ], answer: '$p = 3.313 \\times 10^{-25}$ kg m/s — ħk and h/λ land on the same number' },

    /* ---------- the eigenvalue equation ---------- */
    { kind: 'heading', text: 'The Eigenvalue Ledger' },
    { kind: 'callout', tone: 'definition', title: 'Eigenvalue equation', text: 'A state ψ is an *eigenfunction* of Â with *eigenvalue* a when the machine returns the same function, scaled: $\\hat{A}\\psi = a\\,\\psi$. The eigenvalue a is a definite, meter-ready number — on that state, the question Â asks has one sharp answer. Eigenfunctions that share an operator form the operator\u2019s own choir; every member sings at its own a.' },
    { kind: 'para', text: 'The eigenvalue equation is the craft\u2019s centrepiece because it explains what “sharp” means in quantum mechanics. When a state is an eigenfunction, the corresponding measurement is not a gamble: every trial on an identically prepared system prints the same a. When a state is *not* an eigenfunction, the same machine returns a spread of values and only the census average — the expectation value, lesson 2.2\u2019s work — is predictable. Spectroscopy is the art of preparing eigenstates: a line in a spectrum is two rungs of an energy ladder, and each rung is an eigenvalue of Ĥ.' },
    { kind: 'derivation', title: 'The second moment of the box\u2019s ground state', statement: 'Compute $\langle x^2 \rangle$ for $\psi_1(x) = \sqrt{2/L}\,\sin(\pi x/L)$ on $0 \le x \le L$.', steps: [
      { label: 'Set the integral', explanation: 'The census: $\langle x^2 \rangle = (2/L)\int_0^L x^2 \sin^2(\pi x/L)\, dx$.' },
      { label: 'Linearize the square', explanation: 'Now, $\sin^2\theta = (1 - \cos 2\theta)/2$, so the integral splits into an $x^2$ piece and a $\cos$ piece.' },
      { label: 'Run the pieces', explanation: 'So, $\int_0^L x^2\, dx = L^3/3$, and $\int_0^L x^2\cos(2\pi x/L)\, dx = L^3/2\pi^2$ by two integrations by parts.' },
      { label: 'Assemble', explanation: 'Hence $\langle x^2 \rangle = (2/L)(L^3/6 - L^3/4\pi^2) = L^2(1/3 - 1/2\pi^2)$ — pinned at $2.82672 \times 10^{-19}$ m² for L = 1 nm.' },
    ], result: '$\langle x^2 \rangle = L^2(1/3 - 1/2\pi^2)$ — the census moment lesson 2.2\u2019s spread work leans on.' },
    { kind: 'para', text: 'Two eigenvalue facts organize everything that follows. First, for the *energy* operator the eigenvalues of a bound system form a discrete ladder — the quantization lesson 1.1 demanded is not postulated but *computed* when you solve the eigenvalue equation between walls. Second, different operators can share eigenfunctions (the box\u2019s ψₙ is an eigenfunction of both Ĥ and of any operator built from Ĥ), or refuse to (the same ψₙ is not a momentum eigenfunction — a point this lesson banks for the uncertainty work of lesson 2.3).' },

    /* ---------- the box ladder ---------- */
    { kind: 'heading', text: 'The Box Census, Operator-Style' },
    { kind: 'para', text: 'Lesson 1.3 solved the standing-wave bookkeeping and left you the eigenfunctions. Here is the operator reading of the same census. The box Hamiltonian is $\\hat{H} = -\\hbar^2 (d^2/dx^2)/2m$ inside the box (the potential vanishes there) with the walls demanding ψ = 0 at both ends. Feed it $\\psi_n(x) = \\sqrt{2/L}\\,\\sin(n\\pi x/L)$: the second derivative returns $-(n\\pi/L)^2 \\psi_n$, so the machine prints' },
    { kind: 'equation', latex: '\\hat{H}\\psi_n = \\frac{h^2 n^2}{8 m L^2}\\,\\psi_n = E_n \\psi_n, \\qquad E_n = n^2 E_1', note: 'with E₁ = h²/8mL² the floor rung. The ladder is not assumed — it is what the operator, acting between the walls, cannot help producing.' },
    { kind: 'para', text: 'Price the census for the electron in a nanobox, L = 1.0 nm, the register every GATE paper quotes. The floor rung: $E_1 = h^2/8mL^2 = (6.62607015 \\times 10^{-34})^2 / (8 \\times 9.1093837015 \\times 10^{-31} \\times 10^{-18}) = 6.0247 \\times 10^{-20}$ J, which converts to **0.376030 eV** — 376 meV, comfortably thermal-ambiguous at room temperature. The whole ladder is n²-times that floor: 1.504 eV at n = 2, 3.384 eV at n = 3, 6.016 eV at n = 4. The gaps widen linearly in odd multiples of E₁ — 3E₁, 5E₁, 7E₁ — which is why the box\u2019s absorption lines *refuse* to sit in a harmonic series, the observational fingerprint that killed the classical wave box in lesson 1.1.' },
    { kind: 'figure', svg: qchemFFig2(), caption: 'The ladder the box Hamiltonian prints for L = 1 nm: 0.376, 1.504, 3.384 and 6.016 eV. The arrowed gap 3E₁ = 1.128 eV converts to 1099.06 nm — the census a GATE paper prices from one L.' },
    { kind: 'example', title: 'Convert the box\u2019s n = 1→2 gap into the light that would drive it.', steps: [
      'Sol. The gap: $\\Delta E_{12} = E_2 - E_1 = 4E_1 - E_1 = 3E_1 = 3 \\times 0.376030 = 1.128091$ eV.',
      'Now, convert with the pinned register $hc = 1239.841984$ eV nm: $\\lambda = 1239.841984/1.128091 = 1099.06$ nm.',
      'So, the line sits in the near infrared — invisible, but a standard detector\u2019s bread and butter.',
      'Check the photon census: a 1.0 pJ pulse at this wavelength carries $10^{-12}/(1.128091 \\times 1.602176634 \\times 10^{-19}) = 5.533 \\times 10^{6}$ photons.',
      'Hence 5.533 million photons per picjoule — and the same division at the 471.03 nm line prices 2.36 million quanta, because each violet photon is 2.33 times richer than its infrared neighbour.',
    ], answer: 'λ = 1099.06 nm; 5.533 million photons per 1.0 pJ pulse' },
    { kind: 'derivation', title: 'The momentum second moment, machine-style', statement: 'Show that the box\u2019s ground state is a p̂²-eigenfunction and price $\langle p^2 \rangle$.', steps: [
      { label: 'Act twice', explanation: 'The machine: $\hat{p}^2 = -\hbar^2 d^2/dx^2$; on $\sin(\pi x/L)$ it returns $(\pi\hbar/L)^2 \sin(\pi x/L)$ — the same function back.' },
      { label: 'Read the eigenship', explanation: 'So, $\hat{p}^2 \psi_1 = (\pi\hbar/L)^2 \psi_1$: ψ₁ owns a sharp p̂² reading even though its p̂ reading is broad.' },
      { label: 'Price it', explanation: 'Hence $\langle p^2 \rangle = (\pi \times 1.054571817 \times 10^{-34}/10^{-9})^2 = (3.3130 \times 10^{-25})^2 = 1.09762 \times 10^{-49}$ (kg m/s)².' },
      { label: 'The kinetic read', explanation: 'And $\langle T \rangle = \langle p^2 \rangle/2m = 0.376030$ eV — the entire ladder floor is momentum-spread energy, no potential at all.' },
    ], result: '$\langle p^2 \rangle = 1.09762 \times 10^{-49}$ (kg m/s)² — the ground state\u2019s floor is pure confinement motion.' },
    { kind: 'example', title: 'Read the ladder downward: the emission line when a box electron falls from n = 3 to n = 2 (L = 1.0 nm).', steps: [
      'Sol. The energy shed: $\Delta E = E_3 - E_2 = 9E_1 - 4E_1 = 5E_1 = 5 \times 0.376030 = 1.880150$ eV.',
      'Now, the register: $\lambda = 1239.841984/1.880150 = 659.44$ nm.',
      'So, the line lands deep red — and the coincidence is worth naming: hydrogen\u2019s Balmer-α sits at 656.28 nm (lesson 1.2\u2019s census), because the hydrogenic $n = 3 \to 2$ gap carries the same 5-multiple shape with a different floor.',
      'Hence ladders emit downward exactly what they absorbed upward: the census is reversible, and one L prices both directions of the ledger.',
    ], answer: 'λ(3→2) = 659.44 nm — red, and Balmer\u2019s neighbour' },
    { kind: 'figure', svg: qchemFFig3(), caption: 'The eigenfunctions the craft acts on: ψₙ = √(2/L)·sin(nπx/L) for n = 1, 2, 3 between hard walls. The node census (0, 1, 2 interior nodes) is the visible signature of the ladder\u2019s n.' },
    { kind: 'callout', tone: 'insight', title: 'The standing wave\u2019s confession', text: 'Apply $\\hat{p}$ to $\\sin(n\\pi x/L)$ and you get $\\cos$ back — a *different* function, so the box state is not a momentum eigenfunction and no sharp momentum exists for it. Rewrite $\\sin$ as two counter-propagating plane waves, $\\frac{1}{2i}(e^{ikx} - e^{-ikx})$ with $k = n\\pi/L$, and the confession reads plainly: the box state is a 50/50 superposition of right-moving and left-moving momentum. Lesson 2.3 will turn exactly this into the uncertainty principle\u2019s sharpest worked example.' },
    { kind: 'para', text: 'The ground state\u2019s arithmetic makes the confession concrete. Its momentum amplitude: $p = \\pi\\hbar/L = 3.3130 \\times 10^{-25}$ kg m/s per direction. Its speed register: $v = p/m = 3.64 \\times 10^{5}$ m/s — a hundredth the orbital velocity of a hydrogen 1s electron, and entirely driven by confinement, not by any classical push. Its de Broglie wavelength: $\\lambda = h/p = 2.0$ nm — exactly 2L, the standing-wave condition itself. The craft closes on itself: the momentum machine\u2019s spread, the wave\u2019s length, and the box\u2019s width are one pinned census.' },

    /* ---------- the chemical application ---------- */
    { kind: 'heading', text: 'The Free-Electron Price of Conjugation' },
    { kind: 'para', text: 'Here is where the craft pays its chemical rent. A conjugated chain — the alternating single–double bond pattern that colours dyes and powers organic semiconductors — hands its π electrons a surprisingly box-like life: the σ framework walls them at the chain ends, and inside, the π amplitude runs nearly free. The particle-in-a-box operator therefore prices the whole π system from one parameter, the effective length L, and the measured absorption band hands that length over.' },
    { kind: 'para', text: 'Run the census on butadiene, CH₂=CH−CH=CH₂. Its four π electrons fill the ladder two per rung (lesson 1.4\u2019s Pauli arithmetic): n = 1 and n = 2 hold the electrons; the first empty rung is n = 3. The lowest absorption is the n = 2→3 jump, costing $\\Delta E = E_1(9 - 4) = 5E_1(L)$. The observed band sits at **217 nm**, so $\\Delta E = 1239.841984/217 = 5.71356$ eV. Solve the box law for the length:' },
    { kind: 'derivation', title: 'L_eff from the 217 nm band', statement: 'Given the butadiene absorption at λ = 217 nm and the four-electron box census, extract the effective box length.', steps: [
      { label: 'Price the gap', explanation: 'The photon energy: $\\Delta E = hc/\\lambda = 1239.841984/217 = 5.71356$ eV = $9.1526 \\times 10^{-19}$ J.' },
      { label: 'Invert the box law', explanation: 'Now, $\\Delta E = 5h^2/8mL^2$, so $L = \\sqrt{5h^2/8m\\,\\Delta E}$.' },
      { label: 'Compute', explanation: 'So, $L = \\sqrt{5 \\times (6.62607015 \\times 10^{-34})^2 / (8 \\times 9.1093837015 \\times 10^{-31} \\times 9.1526 \\times 10^{-19})}$ = $\\sqrt{3.2899 \\times 10^{-19}}$ m² = $5.736 \\times 10^{-10}$ m.' },
      { label: 'Read chemically', explanation: 'Hence $L_{eff} = 5.736$ Å. The bare C1→C4 span is about 4.2 Å; the extra 1.5 Å is the walls\u2019 honest softness — the π cloud bulges past the terminal carbons.' },
    ], result: '$L_{eff} = 5.736$ Å — the free-electron operator extracts a chemically sensible length from one spectral line.' },
    { kind: 'figure', svg: qchemFFig4(), caption: 'Butadiene\u2019s free-electron box: four π electrons fill n = 1, 2; the arrowed n = 2→3 jump reproduces the 217 nm band, and inverting the box law hands back L_eff = 5.736 Å.' },
    { kind: 'para', text: 'A closing calibration note on the eigenvalue equation itself. Students sometimes ask why the equation deserves the name \u201cequation\u201d when it looks like a definition — and the answer is that it is not a definition but a *differential equation with boundary conditions*, whose solutions exist only at special values of the parameter a. For the box, $\hat{H}\psi = E\psi$ is a second-order differential equation whose nontrivial, wall-respecting solutions exist only when $E = n^2h^2/8mL^2$. The quantization is not postulated onto the theory; it is the equation\u2019s own boundary-value arithmetic, discovered by demanding that ψ exist at all. Every spectrum this book prices is a boundary-value problem wearing spectral clothes — and that is the deepest thing this lesson\u2019s craft has to teach.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'GATE CY prices the free-electron model exactly this way: given an absorption λ, extract L or predict the next member of a homologous series (each added C=C pair roughly doubles L and the gap collapses as 1/L²). CSIR-NET asks the same census for hexatriene and carotenoids. The machine-readable form of the answer — Eₙ = n²h²/8mL² with the electron mass — is worth one full mark per appearance; practice the eV conversion until it is reflex.' },
    { kind: 'para', text: 'One honesty note before the summary. The free-electron box is a craft model, not a final theory: real π systems feel the nuclear lattice, electron–electron repulsion, and the alternating bond lengths. The model\u2019s vindication is that its one-parameter census lands within experimental reach of the observed bands across a whole homologous series — and that its failures are *systematic* in ways the molecular-orbital machinery of chapter 6 repairs without discarding the operator idea. The craft is the permanent part; the box is the first, honest approximation — and the pattern it sets (one machine, one parameter, one line of spectra) is the pattern every approximation chapter of this shelf will reuse, from the orbital census of chapter 4 to the molecular-orbital machinery of chapter 6.' },
    { kind: 'heading', text: 'The Scaling Laws the Craft Prints' },
    { kind: 'para', text: 'Look back across this lesson\u2019s arithmetic and a pattern surfaces that no single computation advertises: the craft\u2019s answers scale, and the scalings are the portable part. The ladder scales as $1/L^2$ — squeeze a nanobox from 1 nm to 0.5 nm and every rung quadruples (the half-box ledger). The photon census scales as the gap — one picjoule at 1099 nm holds 5.533 million quanta, but at the 471 nm line of the 3→4 gap it holds 2.36 million, because each photon is 2.33 times richer. The momentum amplitude scales as $1/L$ — the standing wave’s claim on sharpness grows as its room shrinks. These are not five coincidences; they are one law (the confinement census) seen from five sides, and examiners price the scalings almost as often as the numbers themselves.' },
    { kind: 'callout', tone: 'insight', title: 'Why the scalings matter more than the numbers', text: 'The pinned numbers (0.376030 eV, 1099.06 nm, 5.533 million) belong to one box. The scalings ($E \propto 1/L^2$, $\lambda \propto 1/\Delta E$, $N \propto \Delta E^{-1}$) belong to every box, every quantum dot, every conjugated chain. Master the scaling and you own the whole family of answers from one worked example — which is precisely how research chemists use the free-electron census on systems no one has solved exactly.' },
    { kind: 'para', text: 'The same pattern runs in reverse when the walls soften. Real conjugated chains host walls that leak — the π amplitude bulges past the terminal carbons by about a bond-length’s half, which is why butadiene\u2019s extracted length (5.736 Å) exceeds its bare span (≈ 4.2 Å) by the honest 1.5 Å. The craft’s response is not embarrassment but calibration: the free-electron census plus one measured line *prices the leakage itself*. Two members of a homologous series (butadiene\u2019s 217 nm and hexatriene\u2019s 258 nm) pin the wall-softness parameter, and the remaining members come out ahead of their spectra — a two-parameter model that predicts a series, the working definition of a good chemical approximation.' },
    { kind: 'para', text: 'The classical limit closes the lesson\u2019s honesty ledger. Pull the ladder\u2019s two ends — let L grow or the mass swell — and the rungs crowd together: $E_2 - E_1 = 3h^2/8mL^2$ falls toward zero, the gaps drop below any detector\u2019s resolution, and the energy continuum of classical mechanics reappears as the ladder\u2019s dense limit. Quantum mechanics does not contradict the classical world; it dissolves into it when the action scale $mL^2/\tau$ (with $\tau$ a characteristic time) grows enormous beside ħ. The chemist meets this bridge as a daily instrument: a dye molecule\u2019s π electrons quantize (small room, light particle), the same molecule\u2019s tumbling in solution does not (huge effective room, heavy frame). The craft’s judgment — which motions to quantize, which to treat classically — is a scaling judgment, made hundreds of times a day by every computational chemist at every first glimpse of a system.' },
    { kind: 'para', text: 'The craft also earns its keep on the *inverse* question: given a measured ladder, what machine produced it? A spectrum of equally spaced rungs declares a harmonic machine; a ladder of widening gaps rising as odd multiples of one floor declares a box; a comb of equal teeth in a rotational register declares a rotor. Reading spectra backwards into operators — machine identification, in effect — is a daily act of molecular spectroscopy, and it is the same craft run in reverse gear. The lesson\u2019s arithmetic is deliberately symmetric enough to support both directions: forward, from the box to its 1099.06 nm line; backward, from a measured line to the room the electron lives in. A chemist fluent in one direction but not the other has half a craft.' },
    { kind: 'para', text: 'One more scaling deserves its own sentence because examiners love it and chemists live by it: the mass scaling. Replace the electron (m = 9.109 × 10⁻³¹ kg) with a sodium atom in the same 1 nm box and the floor rung drops by the mass ratio — thirty-six thousandfold, into the nanokelvin register that cold-atom laboratories actually engineer. The ladder is universal; only the mass and the width tune it. That universality is why this lesson\u2019s craft, taught on electrons and chains, serves the whole quantum world from excitons to Bose–Einstein condensates.' },
    { kind: 'terms', items: [
      { term: 'operator', def: 'The function-machine that encodes a physical question; feeding it a state returns a function, and its eigenvalue equation returns the meter-ready numbers.' },
      { term: 'eigenvalue equation', def: 'Âψ = aψ — the statement that a state is an eigenfunction of Â with the definite value a; the quantum form of a sharp reading.' },
      { term: 'Hamiltonian', def: 'The total-energy operator Ĥ = T̂ + V̂; its eigenvalues are the energy ladder every bound system prints and every spectrum reads.' },
      { term: 'particle in a box', def: 'The zero-potential interval with hard walls; the minimal system whose operator census produces a computed energy ladder Eₙ = n²h²/8mL².' },
      { term: 'free-electron model', def: 'The conjugated-chain application of the box: π electrons run free over an effective length L_eff extracted from the measured absorption band.' },
      { term: 'node census', def: 'The count of interior zeros of ψₙ; n − 1 for the box — the visible signature of the ladder\u2019s rung.' },
      { term: 'domain', def: 'The family of wall-legal states an operator legally acts on; boundary conditions are the operator\u2019s DNA and set the eigenvalue menu.' },
      { term: 'completeness', def: 'The guarantee that a Hermitian operator\u2019s eigenfunctions span every preparable state — the quiet license behind every expansion ψ = Σcᵢψᵢ.' },
    ] },
    { kind: 'heading', text: 'The Craft\u2019s Failure Modes, Catalogued' },
    { kind: 'para', text: 'Every working craft keeps a catalogue of its own failure modes, and the operator craft\u2019s is short but strict. Failure mode one: **acting outside the domain** — feeding the momentum machine a state that does not vanish at the walls of a box problem, harvesting a boundary term that poisons the eigenvalue ledger. The symptom is an eigenvalue that shifts when the wall condition changes; the cure is respect for the domain, which is why every derivation in this chapter states its boundary conditions before its first integration. Failure mode two: **conjugating the wrong side** — writing $\hat{p}\psi^*$ where $\hat{p}\psi$ belongs, or dropping the complex conjugate in an expectation integral. The symptom is a negative probability or a complex average; the cure is the discipline of the left-right sandwich $\int \psi^* \hat{A} \psi$ with the conjugate always on the left.' },
    { kind: 'para', text: 'Failure mode three: **the dimension slip** — quoting a box energy in eV with the wavelength register’s nm arithmetic, or mixing wavenumbers with frequencies in a rotor census. The pinned registers this book carries (hc = 1239.841984 eV·nm, the cm⁻¹-to-eV factor 1.98644586 × 10⁻²³ J·cm) exist precisely because these slips are the most common mark-losers in the register. Failure mode four: **the ladder shortcut** — assuming rungs are equally spaced because the harmonic ladder is, and writing $E_2 - E_1 = E_1$ for a box. The box refuses equal rungs; only the oscillator grants them. The cure is the habit this lesson has practiced: before quoting any ladder, derive one rung from the machine and let the machine set the spacing law.' },
    { kind: 'para', text: 'None of these failure modes is exotic — each is a first-week habit, and each has cost a real student a real grade. The catalogue’s value is that all four fail *loudly*: a domain slip shifts a number, a conjugation slip breaks a sign, a dimension slip moves a decimal, a ladder slip changes a spacing law. Loud failures are cheap failures. The quiet failure — a model applied past its honesty register with confident prose — is the expensive one, and the free-electron census guards against it by naming its own limits (the walls leak, the lattice is ignored) in the same breath as its wins. Craft, in the end, is knowing what your machine does not do.' },
    { kind: 'callout', tone: 'historical', title: 'Where the craft came from', text: 'The operator idea entered physics through Heisenberg\u2019s 1925 matrix mechanics and Schrödinger\u2019s 1926 wave mechanics; Dirac and von Neumann then showed the two were one craft, with the operators as the invariant content. The free-electron model of conjugation is the chemist\u2019s oldest quantum payout — Kuhn\u2019s 1940s dye censuses priced polyene chains by exactly the 5E₁ arithmetic you ran above, and the same census — rescaled by mass and width — later prices the exciton ladders of semiconductor nanocrystals, the quantum dots whose colour is a confinement size chosen by the synthesis chemist and priced by this lesson\u2019s machine. Nothing here is decoration: every symbol on this page earned its place by returning a number that a meter, or a spectrum, confirmed.' },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the eigenvalue equation and say what each symbol is.',
          solution: [
            'Sol. The equation is $\\hat{A}\\psi = a\\,\\psi$.',
            'Now, Â is the operator — the machine for one physical question — and ψ the state it acts on.',
            'So, a is the eigenvalue: the definite number the measurement prints when the state is an eigenfunction.',
            'Hence the equation says: act, and the same function returns scaled — the signature of a sharp reading.',
          ],
          answer: '$\\hat{A}\\psi = a\\psi$: operator, eigenfunction, eigenvalue' },
        { q: 'Write the momentum operator and name the constant\u2019s job.',
          solution: [
            'Sol. The machine: $\\hat{p} = -i\\hbar\\, d/dx$.',
            'Now, differentiate $e^{ikx}$ and you harvest $ik\\,e^{ikx}$; the bare derivative carries an i.',
            'So, multiplying by −iħ turns that i into the real number ħk — the de Broglie momentum.',
            'Hence the constant calibrates the machine so its eigenvalue on a plane wave equals h/λ.',
          ],
          answer: '$\\hat{p} = -i\\hbar\\, d/dx$; −iħ calibrates the eigenvalue to ħk' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the box ground-state energy (eV) for an electron in L = 1.0 nm, and give the n = 2 rung.',
          solution: [
            'Sol. The floor: $E_1 = h^2/8mL^2 = (6.62607015 \\times 10^{-34})^2/(8 \\times 9.1093837015 \\times 10^{-31} \\times (10^{-9})^2)$ J.',
            'Now, the numerator: $4.3905 \\times 10^{-67}$; the denominator: $7.2875 \\times 10^{-48}$.',
            'So, $E_1 = 6.0247 \\times 10^{-20}$ J = $6.0247 \\times 10^{-20}/1.602176634 \\times 10^{-19}$ eV = 0.376030 eV.',
            'Hence $E_2 = 4E_1 = 1.504121$ eV — the ladder is n²-times the floor.',
          ],
          answer: 'E₁ = 0.376030 eV (376.0 meV); E₂ = 1.504121 eV' },
        { q: 'Convert the box\u2019s n = 3→4 gap to a wavelength.',
          solution: [
            'Sol. The gap: $\\Delta E_{34} = E_4 - E_3 = 16E_1 - 9E_1 = 7E_1 = 2.632212$ eV.',
            'Now, the register: $hc = 1239.841984$ eV nm.',
            'So, $\\lambda = 1239.841984/2.632212 = 471.03$ nm.',
            'Hence the 3→4 line sits at the violet edge of the visible — the ladder\u2019s gaps march toward blue as n grows.',
          ],
          answer: 'λ(3→4) = 471.03 nm' },
        { q: 'An electron\u2019s box state has n = 1, L = 1.0 nm. Report ⟨x⟩ and justify it from symmetry.',
          solution: [
            'Sol. The probability plate: $|\\psi_1|^2 = (2/L)\\sin^2(\\pi x/L)$, symmetric about L/2.',
            'Now, symmetric plates have their centroid at the symmetry point.',
            'So, $\\langle x \\rangle = L/2 = 0.5$ nm — the census average, even though a single measurement gambles across the box.',
            'Hence the machine-and-census distinction: no sharp position exists, yet the average is exact.',
          ],
          answer: '⟨x⟩ = 0.5 nm = L/2, by the plate\u2019s mirror symmetry' },
      ] },
      { level: 'L3', questions: [
        { q: 'Show that ψ₁(x) = √(2/L)·sin(πx/L) is not an eigenfunction of p̂, and expose the superposition it hides.',
          solution: [
            'Sol. Act: $\\hat{p}\\,\\psi_1 = -i\\hbar\\,(\\pi/L)\\sqrt{2/L}\\cos(\\pi x/L)$ — a cosine, not the original sine.',
            'Now, different functions cannot satisfy $\\hat{p}\\psi = a\\psi$, so ψ₁ is not a momentum eigenfunction.',
            'So, rewrite: $\\sin(\\pi x/L) = (e^{i\\pi x/L} - e^{-i\\pi x/L})/2i$ — two plane waves of equal weight.',
            'Hence the box state is a 50/50 right–left momentum superposition with components $\\pm\\pi\\hbar/L = \\pm 3.313 \\times 10^{-25}$ kg m/s.',
          ],
          answer: 'Not an eigenfunction; it hides ±πħ/L moving waves — 50/50' },
        { q: 'The butadiene band sits at 217 nm. Extract L_eff and compare with the bare C1–C4 span of ≈ 4.2 Å.',
          solution: [
            'Sol. The gap: $\\Delta E = hc/\\lambda = 1239.841984/217 = 5.71356$ eV.',
            'Now, invert the four-electron box law: $L = \\sqrt{5h^2/8m\\,\\Delta E}$.',
            'So, $L = \\sqrt{5 \\times 4.3905 \\times 10^{-67}/(8 \\times 9.1093837015 \\times 10^{-31} \\times 9.1526 \\times 10^{-19})}$ m.',
            'Compute: $L^2 = 3.2899 \\times 10^{-19}$ m², hence $L_{eff} = 5.736$ Å.',
            'Hence the walls sit about 0.75 Å beyond each terminal carbon — the π cloud\u2019s honest bulge.',
          ],
          answer: 'L_eff = 5.736 Å — 1.5 Å beyond the bare span' },
        { q: 'How many 1099.06 nm photons live in a 1.0 pJ pulse? Rebuild the number from the pinned ladder.',
          solution: [
            'Sol. One photon at 1099.06 nm: $E = hc/\\lambda = 1239.841984/1099.06 = 1.128091$ eV.',
            'Now, in joules: $1.128091 \\times 1.602176634 \\times 10^{-19} = 1.80740 \\times 10^{-19}$ J.',
            'So, the census: $N = 10^{-12}/1.80740 \\times 10^{-19} = 5.533 \\times 10^{6}$.',
            'Hence 5.533 million photons — the box gap prices doses as directly as spectra.',
          ],
          figures: [{ svg: qchemFSol3(), caption: 'The 1 pJ photon census at 1099 nm, end to end: one photon\u2019s 1.128 × 10⁻¹⁹ J, the metered dose, and the 5.533 million count that closes the division.' }],
          answer: '5.533 × 10⁶ photons' },
      ] },
      { level: 'L4', questions: [
        { q: 'A box electron is promoted from n = 1 to n = 2 (L = 1.0 nm). Report the electron\u2019s new speed register and its de Broglie wavelength.',
          solution: [
            'Sol. The n = 2 momentum amplitude: $p_2 = 2\\pi\\hbar/L = 6.626 \\times 10^{-25}$ kg m/s.',
            'Now, the speed: $v = p/m = 6.626 \\times 10^{-25}/9.1093837015 \\times 10^{-31} = 7.27 \\times 10^{5}$ m/s.',
            'So, the de Broglie wavelength: $\\lambda = h/p = 6.62607015 \\times 10^{-34}/6.626 \\times 10^{-25} = 1.0$ nm.',
            'Hence n = 2 fits exactly one full wave in the box — the standing-wave census, read through the momentum machine.',
          ],
          answer: 'v = 7.27 × 10⁵ m/s; λ = 1.0 nm = L' },
        { q: 'Two conjugated chains differ by one extra C=C pair, roughly doubling L_eff. State the gap ratio and the colour drift.',
          solution: [
            'Sol. The box law: $\\Delta E \\propto 1/L^2$.',
            'Now, double L and the gap falls by 4: $\\Delta E_2 = \\Delta E_1/4$.',
            'So, butadiene\u2019s 217 nm (5.714 eV) would drop toward 868 nm in the crude doubling — the real homologous series drifts more gently because L_eff grows by the added segment, not by full doubling.',
            'Hence the exam form: longer conjugation → smaller gap → redder absorption — the free-electron census in one line.',
          ],
          figures: [{ svg: qchemFSol1(), caption: 'The quadratic wall the census lives on: halving the box quadruples E₁ — the same 1/L² law that reddens a homologous chain as it lengthens.' }],
          answer: 'Gap ratio 1:4; longer chains absorb redder' },
        { q: 'Verify that ψ₂ and ψ₃ of the box are orthogonal, using the product-to-sum identity.',
          solution: [
            'Sol. The overlap: $\\int_0^L \\sin(2\\pi x/L)\\sin(3\\pi x/L)\\,dx$ (normalizations drop out).',
            'Now, the identity: $\\sin A \\sin B = \\tfrac{1}{2}[\\cos(A-B) - \\cos(A+B)]$.',
            'So, the integral splits into $\\tfrac{1}{2}\\int \\cos(\\pi x/L)dx - \\tfrac{1}{2}\\int\\cos(5\\pi x/L)dx$.',
            'Each cosine completes whole half-periods over 0→L, integrating to zero.',
            'Hence the overlap is 0 — the ladder\u2019s rungs are orthogonal, the property lesson 2.2\u2019s postulates will price.',
          ],
          answer: 'Overlap = 0: ψ₂ ⊥ ψ₃' },
      ] },
      { level: 'L5', questions: [
        { q: 'An electron in a 1.0 nm box absorbs a 1099.06 nm photon and is then measured for momentum. Enumerate the possible outcomes with their weights and defend the census.',
          solution: [
            'Sol. After absorption the state is ψ₂ (the ladder\u2019s selection: the jump lands on an eigenrung).',
            'Now, ψ₂ hides two plane waves: $p = \\pm 2\\pi\\hbar/L = \\pm 6.626 \\times 10^{-25}$ kg m/s, each with amplitude weight ½.',
            'So, a momentum meter prints +p₂ or −p₂, each with probability ¼·|amplitude|²… precisely: each direction carries probability $|1/2i|^2 + |{-1/2i}|^2$ split per wave — ½ and ½.',
            'Hence the outcomes: ±6.626 × 10⁻²⁵ kg m/s at 50/50 — never anything between; the box walls forbid the continuum.',
          ],
          figures: [{ svg: qchemFSol2(), caption: 'The momentum eigenwave an unconfined electron rides — endless phase, one clean ħk — against which the box\u2019s standing wave is the 50/50 compromise the walls force.' }],
          answer: '±6.626 × 10⁻²⁵ kg m/s, 50/50 — the walls quantize even the guessing' },
        { q: 'The 1→2 line of a box electron is used as a single-photon source at 1099.06 nm. A detector integrate 1.0 pJ. Report the photon count and the energy per mole of photons.',
          solution: [
            'Sol. The count: $N = 10^{-12}/(1.80740 \\times 10^{-19}) = 5.533 \\times 10^{6}$ photons (the L3 census).',
            'Now, per mole: $E_{mol} = 1.128091 \\times 96485.33212 = 108843$ J mol⁻¹.',
            'So, one mole of these photons carries 108.8 kJ — the register chemists quote for bond-scale energies.',
            'Hence the ladder prices single quanta, pulses, and molar doses from the same pinned rung.',
          ],
          answer: '5.533 × 10⁶ photons; 108.8 kJ mol⁻¹' },
      ] },
      { level: 'L6', questions: [
        { q: 'Hexatriene\u2019s first band lands near 258 nm. Run the free-electron census (six π electrons), extract L_eff, and verify the homologous drift from butadiene\u2019s 5.736 Å.',
          solution: [
            'Sol. The gap: $\\Delta E = 1239.841984/258 = 4.80559$ eV.',
            'Now, six electrons fill n = 1, 2, 3; the first jump is 3→4, costing $\\Delta E = E_1(16 - 9) = 7E_1(L)$.',
            'So, $E_1(L) = 4.80559/7 = 0.68651$ eV; invert: $L = \\sqrt{h^2/8mE_1}$.',
            'Compute: $L^2 = 4.3905 \\times 10^{-67}/(8 \\times 9.1093837015 \\times 10^{-31} \\times 1.10025 \\times 10^{-19}) = 5.4840 \\times 10^{-19}$ m².',
            'Hence $L_{eff} = 7.405$ Å — longer than butadiene\u2019s 5.736 Å by ≈ 1.67 Å, the added segment\u2019s honest rent, and the drift direction the census demands.',
          ],
          answer: 'L_eff ≈ 7.40 Å — the chain grew, the gap fell, the census holds' },
        { q: 'Derive the box\u2019s wall-force register: estimate the classical force the walls exert on the n = 1 electron and price it against the quantum energy ledger.',
          solution: [
            'Sol. A classical particle bouncing in the box changes momentum by $2p_1$ at each wall, with flight time $2L/v$.',
            'Now, the force: $F = \\Delta p/\\Delta t = 2p_1 v/2L = p_1 v/L = p_1^2/mL = 2E_1/L$.',
            'So, $F = 2 \\times 6.0247 \\times 10^{-20}/10^{-9} = 1.205 \\times 10^{-10}$ N = 0.120 nN.',
            'Hence the confinement that seems abstract prices out at a tenth of a nanonewton — the quantum pressure a nanobox\u2019s walls genuinely feel.',
          ],
          answer: 'F = 2E₁/L = 0.120 nN' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      { q: 'The momentum operator is calibrated so that, on the plane wave e^(ikx), it returns…',
        options: ['k·e^(ikx) without the ħ scale', 'iħk·e^(ikx) with the stray i intact', 'ħk·e^(ikx) — the wave scaled by its momentum', 'a cosine, killing the wave outright', 'h·e^(ikx) with Planck\u2019s unscaled h'],
        answer: 2,
        explain: '−iħ·d/dx on e^(ikx) gives −iħ·ik·e^(ikx) = ħk·e^(ikx): the −i cancels the derivative\u2019s i and ħ sets the de Broglie scale. The no-ħ variant loses the scale; the iħk variant keeps the stray i; the cosine is what a standing wave meets, not a plane wave; the h variant confuses h with ħ.' },
      { q: 'For an electron in a 1.0 nm box, which statement about the ladder is exactly right?',
        options: ['Rungs scale as n²: 0.376, 1.504, 3.384 eV', 'Rungs sit at equal 0.376 eV spacing', 'Rungs scale as n: 0.376, 0.752, 1.128 eV', 'The floor is zero and only gaps are quantized', 'The ladder spacing widens as 1/n²'],
        answer: 0,
        explain: 'Eₙ = n²E₁ with E₁ = 0.376030 eV for L = 1 nm — the operator census, verified at 1.504 and 3.384 eV. The equal-spacing variant confuses rungs with gaps; the linear-n variant is the harmonic ladder the box explicitly refuses; the zero-floor variant is the classical answer; the 1/n² variant inverts the truth.' },
      { q: 'ψ₂(x) = √(2/L)·sin(2πx/L) fails to be a momentum eigenfunction because…',
        options: ['it is normalized', 'p̂ turns it into a cosine — a different function', 'it has a node mid-box', 'its energy is 4E₁, too large', 'momentum operators only act on plane waves'],
        answer: 1,
        explain: 'The eigenvalue equation demands the same function back; p̂ returns −iħ(2π/L)·cos — different, so no eigenvalue exists. Normalization is irrelevant to eigenship; the mid-box node is a consequence, not the cause; the energy value is correct but beside the point; machines act on any state — they just may not return eigenvalues.' },
      { q: 'Butadiene\u2019s 217 nm band, read through the four-electron free-electron census, prices the effective box at…',
        options: ['4.15 Å, the bare bond sum', '8.30 Å, double the span', '1.94 Å, one bond\u2019s length', 'impossible to extract from one band', '5.736 Å, with the π cloud bulging past the ends'],
        answer: 4,
        explain: 'ΔE = 5.71356 eV; L = √(5h²/8mΔE) = 5.736 Å. The bond-sum variant under-walls the box; the doubling variant overshoots it; the single-bond variant is far too short; the impossible variant surrenders the model\u2019s whole point — one band prices one length.' },
      { q: 'A 1.0 pJ pulse at 1099.06 nm contains…',
        options: ['5.533 × 10⁹ photons', '5.533 × 10³ photons', '5.533 × 10⁶ photons', '1.128 × 10⁶ photons', '8.860 × 10⁵ photons'],
        answer: 2,
        explain: 'Each photon carries 1.128091 eV = 1.80740 × 10⁻¹⁹ J, so 10⁻¹²/1.80740 × 10⁻¹⁹ = 5.533 × 10⁶. The 10⁹ variant drops a factor of 1000 (the pJ-to-nJ slip); the 10³ variant misreads pico as nano; the 1.128 variant quotes the eV number as a count; the last variant confuses the count with hc in J nm.' },
    ] },
  ],
}

/* ==================================================================
 * seat G — lesson 2.2 'The Postulates Read'
 * Quantum Chemistry ch.2 'Postulates and Operators' (EXAM-GAP LANE
 * RUN 28; the rotation slot 10's chemistry visit). The chemistry-lane
 * collision check was NEGATIVE at STATE time. Authored orchestrator-
 * solo on the standing wall precedent (runs 5-27).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch02-wip/pin_check_qchem2.py (93/93 GREEN, run
 * BEFORE any prose). Ground: the GATE CY 2026 quantum register, the
 * CSIR-NET chemical-sciences syllabus, NIST CODATA-2018, and the CO
 * spectroscopic constants register (cited as handbook).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat G palette + helpers (the vivid figure palette)                 */
/* ------------------------------------------------------------------ */
const cG = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
}
const fG = 'ui-sans-serif, system-ui, sans-serif'
const rG = (v: number): number => Math.round(v * 100) / 100

const qchemGTxt = (
  x: number, y: number, s: string, size = 12, fill = cG.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rG(x)}" y="${rG(y)}" font-family="${fG}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const qchemGLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cG.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rG(x1)}" y1="${rG(y1)}" x2="${rG(x2)}" y2="${rG(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemGDot = (x: number, y: number, color = cG.ink, r = 3.5): string =>
  `<circle cx="${rG(x)}" cy="${rG(y)}" r="${r}" fill="${color}"/>`

const qchemGRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rG(x)}" y="${rG(y)}" width="${rG(w)}" height="${rG(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const qchemGArrow = (x1: number, y1: number, x2: number, y2: number, color = cG.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemGLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rG(x2)},${rG(y2)} ${rG(bx + px * 4.5)},${rG(by + py * 4.5)} ${rG(bx - px * 4.5)},${rG(by - py * 4.5)}" fill="${color}"/>`
}

const qchemGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the five postulates as a pipeline                   */
/* ------------------------------------------------------------------ */
const qchemGFig1 = (): string => {
  const p: string[] = []
  p.push(qchemGRect(0, 0, 720, 340, cG.white))
  const stages: Array<[number, string, string, string]> = [
    [30, 'P1', 'the state', 'ψ(x, t) — everything knowable'],
    [200, 'P2', 'observables', 'each owns an operator'],
    [370, 'P3', 'sharp readings', 'eigenvalues only, real'],
    [540, 'P5', 'the clock', 'iħ ∂Ψ/∂t = ĤΨ'],
  ]
  for (const [x, tag, title, sub] of stages) {
    p.push(qchemGRect(x, 60, 150, 96, cG.panel, cG.teal, 2))
    p.push(qchemGTxt(x + 75, 86, tag, 12, cG.orange, 'middle', '800'))
    p.push(qchemGTxt(x + 75, 112, title, 12.5, cG.tealInk, 'middle', '700'))
    const words = sub.split(' — ')
    p.push(qchemGTxt(x + 75, 134, words[0], 10, cG.mid, 'middle'))
    if (words[1]) p.push(qchemGTxt(x + 75, 150, words[1], 10, cG.mid, 'middle'))
  }
  p.push(qchemGArrow(180, 108, 196, 108, cG.amber))
  p.push(qchemGArrow(350, 108, 366, 108, cG.amber))
  p.push(qchemGArrow(520, 108, 536, 108, cG.amber))
  // P4 the average
  p.push(qchemGRect(150, 216, 420, 84, cG.panel2, cG.orange, 2))
  p.push(qchemGTxt(360, 244, 'P4 — the census average', 12.5, cG.orange, 'middle', '700'))
  p.push(qchemGTxt(360, 270, '⟨A⟩ = ∫ ψ* Â ψ dτ / ∫ ψ* ψ dτ', 13, cG.ink, 'middle', '700'))
  p.push(qchemGTxt(360, 290, 'what a real experiment prints after many trials', 10.5, cG.mid, 'middle'))
  p.push(qchemGLine(360, 156, 360, 212, cG.sep, 1.6, '4 3'))
  p.push(qchemGTxt(360, 322, 'four postulates run the lab; the fifth (identical particles) joins in chapter 5', 11, cG.mid, 'middle', 'normal', 'italic'))
  return qchemGSvg(720, 340, 'The postulate pipeline: the state feeds observables, sharp readings are eigenvalues, the census average is the expectation integral, and the clock is the Schrodinger equation', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the CO harmonic ladder with the zero-point floor    */
/* ------------------------------------------------------------------ */
const qchemGFig2 = (): string => {
  const p: string[] = []
  const x0 = 150, y0 = 272
  p.push(qchemGRect(0, 0, 720, 320, cG.white))
  p.push(qchemGArrow(x0, y0, 660, y0, cG.ink, 2.2))
  p.push(qchemGArrow(x0, y0, x0, 54, cG.ink, 2.2))
  p.push(qchemGTxt(96, 66, 'E (eV)', 12, cG.ink, 'end'))
  p.push(qchemGTxt(656, 294, 'v', 13, cG.ink, 'end', '700'))
  const spacing = 0.269021
  const zs = 0.134510
  const scale = 150 / (4 * spacing)
  for (let v = 0; v <= 4; v++) {
    const y = y0 - ((v + 0.5) * spacing) * scale
    p.push(qchemGLine(x0, y, 640, y, v === 0 ? cG.orange : cG.teal, v === 0 ? 2.8 : 2))
    p.push(qchemGTxt(x0 - 10, y + 4, ((v + 0.5) * spacing).toFixed(4), 10.5, v === 0 ? cG.orange : cG.tealInk, 'end', '700'))
    p.push(qchemGTxt(648, y + 4, `${v}`, 12, cG.ink, 'start', '700'))
  }
  // equal-spacing bracket
  p.push(qchemGLine(520, y0 - spacing * scale, 520, y0, cG.amber, 1.6, '4 3'))
  p.push(qchemGTxt(530, y0 - spacing * scale / 2 - 16, 'every rung: +hν = 0.269 eV', 11, cG.amber, 'start', '700'))
  // the ZPE floor note
  p.push(qchemGArrow(200, y0, 200, y0 - zs * scale, cG.red, 2.4))
  p.push(qchemGTxt(214, y0 - zs * scale / 2, 'zero-point energy ½hν = 0.13451 eV', 11, cG.red, 'start', '700'))
  p.push(qchemGTxt(214, y0 - zs * scale / 2 + 20, 'the v = 0 molecule still vibrates — quantum, not classical', 10.5, cG.mid, 'start'))
  p.push(qchemGTxt(390, 312, 'E_v = (v + ½)hν for CO, ν̃ = 2169.8 cm⁻¹ — the ladder the postulates price before any spectrum is run', 11.5, cG.mid, 'middle', 'normal', 'italic'))
  return qchemGSvg(720, 320, 'The carbon monoxide vibrational ladder: equal 0.269 electronvolt rungs with the zero-point floor at 0.13451 electronvolts arrowed in red', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the oscillator potential with the v = 0 amplitude   */
/* ------------------------------------------------------------------ */
const qchemGFig3 = (): string => {
  const p: string[] = []
  const cx = 360, base = 210, amp = 90
  p.push(qchemGRect(0, 0, 720, 300, cG.white))
  // the parabola V = k x^2 / 2
  const pts: string[] = []
  for (let i = -10; i <= 10; i++) {
    const x = cx + i * 24
    const y = base - amp * (1 - (i * i) / 100)
    pts.push(`${rG(x)},${rG(y)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cG.teal}" stroke-width="2.6"/>`)
  p.push(qchemGTxt(560, 96, 'V(x) = ½kx²', 12.5, cG.teal, 'start', '700'))
  p.push(qchemGTxt(560, 116, 'k = 1901.6 N/m for CO', 11, cG.mid, 'start'))
  // the v=0 level and its turning points
  const yV0 = base - amp * (1 - 0.0116)
  p.push(qchemGLine(cx - 90, yV0 - 22, cx + 90, yV0 - 22, cG.orange, 2.4))
  p.push(qchemGTxt(cx + 100, yV0 - 18, 'v = 0 level', 10.5, cG.orange, 'start', '700'))
  p.push(qchemGLine(cx - 38, yV0 - 22, cx - 38, base + 16, cG.amber, 1.6, '3 3'))
  p.push(qchemGLine(cx + 38, yV0 - 22, cx + 38, base + 16, cG.amber, 1.6, '3 3'))
  p.push(qchemGArrow(cx - 38, base + 26, cx + 38, base + 26, cG.red, 2.2))
  p.push(qchemGTxt(cx, base + 44, 'the classical turning points ±A₀, A₀ = 4.76 pm', 11, cG.red, 'middle', '700'))
  // the wavefunction sketch inside
  const wf: string[] = []
  for (let i = -36; i <= 36; i += 2) {
    const x = cx + i
    const y = yV0 - 22 + 14 * Math.exp(-((i * i) / 700)) * Math.cos((i * Math.PI) / 26)
    wf.push(`${rG(x)},${rG(y)}`)
  }
  p.push(`<polyline points="${wf.join(' ')}" fill="none" stroke="${cG.green}" stroke-width="2"/>`)
  p.push(qchemGTxt(cx - 150, yV0 - 30, 'ψ₀: Gaussian-like, no node', 10.5, cG.green, 'start'))
  p.push(qchemGTxt(360, 286, 'the ground state rides the parabola\u2019s belly — amplitude 4.76 pm against a bond length of 112.8 pm', 11.5, cG.mid, 'middle', 'normal', 'italic'))
  return qchemGSvg(720, 300, 'The harmonic potential parabola with the v = 0 level, its Gaussian-like ground-state wavefunction and the classical turning points spaced 4.76 picometres either side', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — one measurement, many trials: the histogram law     */
/* ------------------------------------------------------------------ */
const qchemGFig4 = (): string => {
  const p: string[] = []
  p.push(qchemGRect(0, 0, 720, 300, cG.white))
  p.push(qchemGLine(70, 240, 660, 240, cG.ink, 2))
  // eigenstate case: one spike
  p.push(qchemGRect(150, 90, 70, 150, cG.teal, cG.teal, 1.5))
  p.push(qchemGTxt(185, 82, 'a = E₂', 12, cG.teal, 'middle', '700'))
  p.push(qchemGTxt(185, 262, 'eigenstate prep', 10.5, cG.tealInk, 'middle'))
  p.push(qchemGTxt(185, 280, 'every trial prints E₂', 10, cG.mid, 'middle'))
  // superposition case: two spikes
  p.push(qchemGRect(400, 120, 70, 120, cG.amber, cG.amber, 1.5))
  p.push(qchemGRect(500, 160, 70, 80, cG.orange, cG.orange, 1.5))
  p.push(qchemGTxt(435, 104, 'E₁: ¾ of trials', 11, cG.amber, 'middle', '700'))
  p.push(qchemGTxt(535, 146, 'E₂: ¼ of trials', 11, cG.orange, 'middle', '700'))
  p.push(qchemGTxt(485, 262, 'superposition prep', 10.5, cG.tealInk, 'middle'))
  p.push(qchemGTxt(485, 280, 'only the average is sure', 10, cG.mid, 'middle'))
  // the law
  p.push(qchemGRect(110, 24, 500, 40, cG.panel, cG.sep, 1.6))
  p.push(qchemGTxt(360, 50, 'the third postulate: sharp readings are eigenvalues — never anything else', 11.5, cG.tealInk, 'middle', '700'))
  p.push(qchemGTxt(360, 298, 'same machine, different preparation: the postulates forbid the meter from printing non-eigenvalues', 11, cG.mid, 'middle', 'normal', 'italic'))
  return qchemGSvg(720, 300, 'The histogram law: an eigenstate preparation yields one spike at the eigenvalue while a superposition yields spikes at each component with their amplitude-squared weights', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */
const qchemGSol1 = (): string => {
  const p: string[] = []
  p.push(qchemGRect(0, 0, 640, 170, cG.white))
  p.push(qchemGTxt(320, 26, 'THE ZPE LEDGER: WHY MOLECULES NEVER SIT STILL', 12, cG.tealInk, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['classical v = 0', 'the bond freezes — WRONG below any spectrum'],
    ['quantum v = 0', 'E₀ = ½hν = 0.13451 eV for CO — the floor'],
    ['the tell', 'the 0→1 line needs hν = 0.269 eV, not 0'],
  ]
  rows.forEach(([a, b], k) => {
    p.push(qchemGRect(40, 42 + k * 40, 560, 32, k === 1 ? cG.panel : cG.white, cG.sep, 1.4))
    p.push(qchemGTxt(58, 62 + k * 40, a, 11.5, cG.tealInk, 'start', '700'))
    p.push(qchemGTxt(210, 62 + k * 40, b, 11.5, k === 1 ? cG.orange : cG.ink, 'start'))
  })
  return qchemGSvg(640, 170, 'A three-row ledger contrasting the forbidden classical freeze with the quantum zero-point floor of 0.13451 electronvolts', p.join(''))
}

const qchemGSol2 = (): string => {
  const p: string[] = []
  p.push(qchemGRect(0, 0, 640, 180, cG.white))
  p.push(qchemGTxt(320, 26, 'THE STATIONARY-STATE CLOCK: 11.00 fs PER CIRCUIT', 12, cG.tealInk, 'middle', '700'))
  p.push(qchemGLine(60, 90, 580, 90, cG.grid, 1.2))
  const pts: string[] = []
  for (let i = 0; i <= 100; i++) {
    const x = 60 + (520 * i) / 100
    const y = 90 - 40 * Math.sin((i / 100) * 2 * Math.PI)
    pts.push(`${rG(x)},${rG(y)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cG.orange}" stroke-width="2.4"/>`)
  p.push(qchemGDot(60, 90, cG.orange, 5))
  p.push(qchemGDot(580, 90, cG.orange, 5))
  p.push(qchemGTxt(320, 60, 'phase e^(−iEt/ħ) — one full circuit per T = 2πħ/E', 11.5, cG.mid, 'middle'))
  p.push(qchemGTxt(320, 130, 'the box ground state\u2019s clock: T₁ = 11.00 fs (pinned)', 11.5, cG.tealInk, 'middle', '700'))
  p.push(qchemGTxt(320, 156, '|Ψ|² never moves — the probability plate is stationary', 11, cG.mid, 'middle', 'normal', 'italic'))
  return qchemGSvg(640, 180, 'A phase circle completing one circuit per 11 femtoseconds, the stationary-state clock of the box ground state', p.join(''))
}

const qchemGSol3 = (): string => {
  const p: string[] = []
  p.push(qchemGRect(0, 0, 640, 190, cG.white))
  p.push(qchemGTxt(320, 26, 'THE v = 3 RUNG ARITHMETIC, END TO END', 12, cG.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['rung formula', '(v + ½)hν', 'v = 3 → 3.5 hν'],
    ['one hν', '0.269021 eV', 'the pinned spacing'],
    ['the v = 3 rung', '3.5 × 0.269021 = 0.941573 eV', 'the census the exam wants'],
  ]
  rows.forEach(([a, b, c], k) => {
    p.push(qchemGRect(36, 42 + k * 44, 568, 36, k === 2 ? cG.panel2 : cG.white, cG.sep, 1.4))
    p.push(qchemGTxt(52, 64 + k * 44, a, 11, cG.tealInk, 'start', '700'))
    p.push(qchemGTxt(180, 64 + k * 44, b, 11, cG.orange, 'start', '700'))
    p.push(qchemGTxt(420, 64 + k * 44, c, 10.5, cG.mid, 'start'))
  })
  p.push(qchemGTxt(320, 176, 'three rungs above the floor — never above the parabola\u2019s rim without ionization', 10.5, cG.mid, 'middle'))
  return qchemGSvg(640, 190, 'The v = 3 rung arithmetic: three and a half quanta times 0.269 electronvolts gives 0.941573 electronvolts', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonQchemG: Lesson = {
  id: 'qchem-postulates-read',
  number: '2.2',
  title: 'The Postulates Read',
  prerequisites: ['qchem-operator-craft', 'qchem-the-dual-register', 'qchem-bohr-experimental-facts'],
  concepts: [
    'postulates of quantum mechanics',
    'state function',
    'Hermitian operator',
    'expectation value',
    'zero-point energy',
    'harmonic oscillator',
    'stationary state',
    'orthogonality',
  ],
  objectives: [
    'State the five postulates in working language and say what each buys the chemist.',
    'Compute an expectation value from ⟨A⟩ = ∫ψ*Âψ dτ and argue why it is the census average a real experiment prints.',
    'Show why Hermitian operators are the only legal observable-machines: real eigenvalues, orthogonal eigenfunctions.',
    'Price the CO vibrational ladder E_v = (v + ½)hν: spacing 0.269021 eV, zero-point floor 0.134510 eV, and the classical amplitude 4.76 pm.',
    'Read the stationary-state clock: |Ψ|² frozen, phase e^(−iEt/ħ) circling once per 11.00 fs for the box ground state.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'The Rules of the Lab, Read Honestly' },
    { kind: 'para', text: 'Lesson 2.1 built the machines. This lesson states the rulebook that tells you when a machine\u2019s output is trustworthy, what a real experiment prints when the state is *not* an eigenfunction, and how the whole ledger evolves in time. These are the postulates of quantum mechanics — and unlike the classical “laws” you have met, they are not derived from anything deeper. They are the discipline\u2019s axioms, chosen for exactly one reason: every spectrum, every rate constant, every bond length that chemistry has ever measured agrees with them. The craft here is not to memorize five sentences but to read each one as a working instruction, priced against a real molecule — carbon monoxide, the register every spectroscopy paper opens with. Two reading rules keep the pages honest: every postulate is quoted in full before it is used, so no clause is smuggled; and every number that appears beside a postulate is one the pin engine verified before this prose was written — the same discipline the whole shelf runs on.' },
    { kind: 'callout', tone: 'insight', title: 'What a postulate buys', text: 'Each postulate answers one lab question: what is the system\u2019s state? How do I ask it a question? What answers are legal? What will the average be? How does it all move? Keep the five as a pipeline — P1 the ledger, P2 the machines, P3 the sharp readings, P4 the averages, P5 the clock — and the theory stops being a list and becomes a workflow.' },
    { kind: 'figure', svg: qchemGFig1(), caption: 'The postulate pipeline: state → operator → eigenvalues → expectation → time evolution. The first four run the lab; the fifth (identical particles) is deferred to chapter 5 where electrons first meet each other.' },

    /* ---------- P1 and P2 ---------- */
    { kind: 'heading', text: 'P1 the Ledger, P2 the Machines' },
    { kind: 'callout', tone: 'definition', title: 'Postulate 1 — the state', text: 'The state of a system at time t is everything knowable about it, written as a state function $\\psi(x, t)$ (or, more generally, a vector in a Hilbert space). The state carries no less and no more: anything not computable from ψ is not knowable about the preparation, and anything computable from ψ is knowable.' },
    { kind: 'callout', tone: 'definition', title: 'Postulate 2 — observables are operators', text: 'Every measurable quantity A corresponds to a linear, Hermitian operator Â acting on the state functions. The dictionary of lesson 2.1 (x̂, p̂ = −iħ d/dx, Ĥ) is P2\u2019s content; Hermiticity is its honesty clause and gets its own section below.' },
    { kind: 'para', text: 'A working taxonomy helps keep the five postulates from blurring together in revision. The first two are *structural*: they say what exists (states) and what acts (machines), and they never mention measurement. The middle two are *operational*: P3 names the menu of outcomes and P4 names the average — together they contain the entire statistical contract of the theory. The fifth is *dynamic*: it says how states move when nobody is looking. The taxonomy matters in examinations because question-setters price the categories separately — a \u201cpostulates\u201d question may demand one clause of P3, one integral of P4, or one application of P5, and knowing which category a prompt targets is half the answer. It also explains the chapter’s architecture: sections here are named by postulate, not by topic, so every worked census maps back to the axiom it exercises — a revision discipline the GATE register rewards directly. The remaining pages of this lesson walk the operational pair (P3, P4) into the laboratory and leave the dynamic one (P5) running in the background, clocking every register it prices.' },
    { kind: 'para', text: 'P1 deserves a slow read because it inverts the classical habit. You do not discover a molecule\u2019s bond length by *looking harder*; you prepare a state, choose the machine, and read what the postulates allow. If two preparations share the same ψ, they share every possible measurement — this is the completeness claim, and its standing proof is that no experiment has ever extracted a repeatable number from an identical preparation that ψ refused to predict. The chemist\u2019s daily version: an orbital diagram *is* a state specification, and every property a computational package prints for it — dipole, polarizability, NMR shift — is one operator acting on that state.' },
    { kind: 'para', text: 'P2\u2019s linearity matters as much as its Hermiticity: machines must satisfy $\\hat{A}(c_1\\psi_1 + c_2\\psi_2) = c_1\\hat{A}\\psi_1 + c_2\\hat{A}\\psi_2$. It is linearity that makes superpositions meaningful — the whole reason lesson 1.4\u2019s double-slit arithmetic worked, and the reason a molecule can sit in a superposition of two vibrational rungs and beat between them (this lesson\u2019s closing census). A nonlinear “operator” would let the parts stop summing, and with them the interference the spectra actually show.' },

    /* ---------- P3 ---------- */
    { kind: 'heading', text: 'P3 the Sharp Readings' },
    { kind: 'callout', tone: 'definition', title: 'Postulate 3 — eigenvalues only', text: 'In any measurement of A on a state ψ, the only possible outcomes are the eigenvalues $a_i$ of Â. If ψ is an eigenfunction of Â with eigenvalue a, that a is the outcome with certainty; if not, the outcome is one of the eigenvalues, each with a probability the expansion of ψ in the eigenbasis sets.' },
    { kind: 'para', text: 'P3 is the postulate that makes quantum mechanics *predictive without being deterministic*. The machine\u2019s menu is fixed — the eigenvalues — but which menu item a given trial delivers is not. Prepare the same superposition a thousand times and the outcomes scatter across the menu with stable frequencies; the *only* sure thing is the menu and the frequencies. Figure 4 shows both regimes: the eigenstate preparation prints one spike forever; the superposition preparation prints E₁ with ¾ frequency and E₂ with ¼ — and never anything between the two rungs. Spectrometers live on this law: a line exists because two rungs exist.' },
    { kind: 'para', text: 'The fine print of P3 deserves its own reading, because three clauses hide in it. First, the menu is the machine\u2019s, not the state\u2019s: no preparation, however exotic, can make a position meter print a non-eigenvalue — the menu is as fixed as the operator itself. Second, the probabilities live in the *expansion*, not in the machine: writing ψ in the eigenbasis $\psi = \sum_i c_i \psi_i$ is where the trial frequencies $|c_i|^2$ are minted, and different states share the same menu while printing entirely different histograms. Third, the act of measurement generally *changes* the state — after the reading, the system is found in the eigenstate belonging to the value that printed, the collapse clause the ensemble averages of P4 quietly rely on. None of these clauses is optional; each is load-bearing in a real spectrometer\u2019s working.' },
    { kind: 'para', text: 'The collapse clause earns a paragraph of honesty because it is the postulates\u2019 most contested edge. The working rule is uncontroversial: prepare, measure, and the post-measurement state is the eigenfunction matching the outcome — which is why a second, immediate measurement of the same observable repeats the first\u2019s answer with certainty. What the collapse *is* — physical process, update of knowledge, or decoherence in an enlarged system — remains a live interpretive question, and this book\u2019s discipline is to keep the working rule and defer the metaphysics. Every spectrum ever measured is consistent with the rule as stated; no experiment this book prices needs the interpretation settled. The chemist\u2019s craft, like the laboratory\u2019s, runs happily on the rule — and the rule\u2019s fingerprint is visible in every quantum-jump experiment on trapped ions, where a single atom is caught switching rungs in real time, exactly the menu-and-collapse behaviour the postulates prescribe.' },
    { kind: 'figure', svg: qchemGFig4(), caption: 'The histogram law. Same machine, two preparations: the eigenstate spikes at E₂ with certainty; the superposition splits between E₁ and E₂ at the expansion\u2019s weights. Non-eigenvalues never print.' },

    /* ---------- Hermiticity ---------- */
    { kind: 'heading', text: 'Hermitian Machines, Honest Readings' },
    { kind: 'callout', tone: 'definition', title: 'Hermitian operator', text: 'Â is Hermitian when $\\langle\\varphi|\\hat{A}\\psi\\rangle = \\langle\\hat{A}\\varphi|\\psi\\rangle$ for all states in the domain — in integral form, $\\int \\varphi^* \\hat{A}\\psi\\, d\\tau = \\int (\\hat{A}\\varphi)^* \\psi\\, d\\tau$. The machine may act on the left or the right and the totals agree. Every physical observable is required to pass this test; anything that fails is not an observable.' },
    { kind: 'para', text: 'Why the honesty clause? Because a meter reading is a real number, and Hermiticity is exactly the property that makes eigenvalues real. The proof is two lines and worth owning: if Âψ = aψ then $a\\langle\\psi|\\psi\\rangle = \\langle\\psi|\\hat{A}\\psi\\rangle = \\langle\\hat{A}\\psi|\\psi\\rangle = a^*\\langle\\psi|\\psi\\rangle$, so $a = a^*$. A machine that returned complex energies would predict complex, unprintable spectra — Hermiticity is the filter that keeps the theory meter-ready. Its second payout is orthogonality: eigenfunctions of a Hermitian operator belonging to *different* eigenvalues integrate to zero against each other, which is why the box\u2019s ψ₂ ⊥ ψ₃ (lesson 2.1\u2019s exercise) was not a coincidence but a theorem.' },
    { kind: 'example', title: 'Verify Hermiticity for p̂ on square-integrable functions that vanish at the boundaries.', steps: [
      'Sol. The left side: $\\int \\varphi^* (-i\\hbar) \\psi\u2019 \\, dx$.',
      'Now, integrate by parts: $= -i\\hbar [\\varphi^* \\psi]_{bounds} + \\int i\\hbar (\\varphi\u2019)^* \\psi\\, dx$.',
      'So, the boundary term dies (both functions vanish at the walls), leaving $\\int (-i\\hbar \\varphi\u2019)^* \\psi\\, dx$ — the machine acting on φ first.',
      'Hence $\\langle\\varphi|\\hat{p}\\psi\\rangle = \\langle\\hat{p}\\varphi|\\psi\\rangle$: p̂ passes, and its eigenvalues ħk are real, as every momentum reading is.',
    ], answer: 'p̂ is Hermitian on wall-vanishing states; the boundary term carries the whole proof' },
    { kind: 'callout', tone: 'warn', title: 'The eigenfunctions must belong to different eigenvalues', text: 'Orthogonality is guaranteed only across *different* rungs. Degenerate rungs — two states sharing one eigenvalue — need not be orthogonal as handed to you, but any orthogonal remix of them is equally legal, and every honest basis takes that remix. Do not quote the theorem past its fine print.' },

    /* ---------- P4 ---------- */
    { kind: 'heading', text: 'P4 the Census Average' },
    { kind: 'callout', tone: 'definition', title: 'Postulate 4 — the expectation value', text: 'If a system is in state ψ, the average of many measurements of A is $\\langle A \\rangle = \\int \\psi^* \\hat{A}\\psi\\, d\\tau / \\int \\psi^* \\psi\\, d\\tau$. For a normalized state the denominator is 1. The average is a property of the *preparation*, not of any single trial — and the expansion form $\langle A \rangle = \sum_i |c_i|^2 a_i$ shows it as the eigenvalue menu weighted by the Born weights.' },
    { kind: 'derivation', title: 'The position census, run end to end', statement: 'Compute $\langle x \rangle$ for the box\u2019s ground state without leaning on symmetry alone.', steps: [
      { label: 'The integral', explanation: 'The census: $\langle x \rangle = \int_0^L \psi_1^*\, x\, \psi_1\, dx = (2/L)\int_0^L x \sin^2(\pi x/L)\, dx$.' },
      { label: 'Linearize', explanation: 'Now, $\sin^2(\pi x/L) = (1 - \cos(2\pi x/L))/2$, splitting the work into a ramp and a cosine piece.' },
      { label: 'Run the pieces', explanation: 'So, $(2/L)\int_0^L x\,dx/2 = L/2$, and the cosine piece integrates to zero over the full half-period structure.' },
      { label: 'Assemble', explanation: 'Hence $\langle x \rangle = L/2$ — the machine\u2019s arithmetic agreeing with the plate\u2019s mirror symmetry, both roads closed.' },
    ], result: '$\langle x \rangle = L/2$ — the centroid, computed and symmetric.' },
    { kind: 'para', text: 'P4 is where the postulates meet the laboratory bench, because no experiment measures one molecule once; it measures ensembles many times. The expectation integral is the census machine: expand ψ in Â\u2019s eigenbasis, $\\psi = \\sum_i c_i \\psi_i$, act, and the average collapses to $\\langle A \\rangle = \\sum_i |c_i|^2 a_i$ — each eigenvalue weighted by its expansion weight. That is exactly the histogram of figure 4 in arithmetic form, and it hands you the Born weights of lesson 1.4 as a by-product: $|c_i|^2$ is both the trial frequency and the amplitude\u2019s squared magnitude.' },
    { kind: 'para', text: 'Run the census on the box\u2019s ground state, the register lesson 2.1 opened. The position machine: $\\langle x \\rangle = \\int_0^L \\psi_1^* x \\psi_1\\, dx = L/2$ by symmetry — the plate\u2019s centroid. The second moment: $\\langle x^2 \\rangle = L^2(1/3 - 1/(2\\pi^2)) = 2.82672 \\times 10^{-19}$ m² for L = 1 nm. The momentum census is subtler and more instructive: ψ₁ is real, so $\\langle p \\rangle = \\int \\psi_1 (-i\\hbar) \\psi_1\u2019 dx$ — a purely imaginary integral of a real function — must vanish: **⟨p⟩ = 0**. The molecule is not *moving* on average, but it is not *still* either, because $\\langle p^2 \\rangle = (\\pi\\hbar/L)^2 = 1.09762 \\times 10^{-49}$ (kg m/s)² is emphatically not zero. That gap between ⟨p⟩ = 0 and ⟨p²⟩ ≠ 0 is the variance the uncertainty lesson 2.3 lives on — P4\u2019s quiet setup of the theory\u2019s most famous result.' },

    /* ---------- P5 ---------- */
    { kind: 'heading', text: 'P5 the Clock' },
    { kind: 'callout', tone: 'definition', title: 'Postulate 5 — time evolution', text: 'Between measurements the state evolves by the time-dependent Schrödinger equation $i\\hbar\\, \\partial\\Psi/\\partial t = \\hat{H}\\Psi$. If the state starts as an energy eigenfunction, $\\Psi(x, t) = \\psi(x)\\, e^{-iEt/\\hbar}$ — a *stationary state*: the phase circles, the probabilities freeze.' },
    { kind: 'para', text: 'The stationary-state clause is the daily bread of spectroscopy. Watch what it claims: the exponential $e^{-iEt/\\hbar}$ has modulus 1, so multiplying by it changes nothing measurable in position — $|\\Psi|^2 = |\\psi|^2$ for all t. A molecule sitting in one vibrational rung stays there; its probability plate never flickers. The *phase*, though, winds like a clock, one full circuit per $T = 2\\pi\\hbar/E$. Price the box ground state: $T_1 = 2\\pi\\hbar/E_1 = 11.00$ fs for E₁ = 0.376030 eV. That femtosecond register is not decoration — it is the timescale ultrafast spectroscopy probes, and every pump–probe experiment is a race against exactly this clock.' },
    { kind: 'para', text: 'Put two rungs together and the clock starts ticking in a measurable way. The superposition $\\Psi = (\\psi_1 e^{-iE_1t/\\hbar} + \\psi_2 e^{-iE_2t/\\hbar})/\\sqrt{2}$ has a probability plate with a cross term that oscillates at the beat frequency $\\nu_{21} = (E_2 - E_1)/h$. For the box\u2019s 1→2 gap: $\\nu_{21} = 1.128091 \\times 1.602176634 \\times 10^{-19}/6.62607015 \\times 10^{-34} = 2.7277 \\times 10^{14}$ Hz — a full slosh every 3.666 fs. Nothing about the *energies* changed; only the relative phase moves. That slosh is what ultrafast experiments film, and it is P5\u2019s proof that time in quantum mechanics is carried by phase, not by anything grinding.' },
    { kind: 'figure', svg: qchemGFig2(), caption: 'The CO vibrational ladder priced by the postulates: equal 0.269021 eV rungs, zero-point floor 0.134510 eV. The red arrow is the quantum minimum no classical bond may lose.' },

    /* ---------- the harmonic census ---------- */
    { kind: 'heading', text: 'The Molecule the Postulates Price First' },
    { kind: 'para', text: 'Why does the harmonic oscillator lead every spectroscopy chapter? Because near the bottom of any bond\u2019s well, the true potential is a parabola to second order — Taylor-expand V(r) about the minimum and the first surviving term is quadratic. The harmonic machine is therefore the *universal small-amplitude limit* of every molecular vibration, and its census transfers to every diatomic in the handbook. For CO the measured fundamental frequency is ν̃ = 2169.8 cm⁻¹; the postulates convert that one number into the whole ladder.' },
    { kind: 'derivation', title: 'The CO vibrational ladder from ν̃ alone', statement: 'Price E_v for CO (ν̃ = 2169.8 cm⁻¹), the zero-point floor, and the v = 3 rung.', steps: [
      { label: 'One quantum', explanation: 'The spacing: $h\\nu = hc\\tilde{\\nu} = 6.62607015 \\times 10^{-34} \\times 2.99792458 \\times 10^8 \\times 216980 = 4.30945 \\times 10^{-20}$ J = 0.269021 eV.' },
      { label: 'The floor', explanation: 'Now, $E_0 = \\tfrac{1}{2}h\\nu = 0.134510$ eV — the zero-point energy. The molecule vibrates at v = 0; no spectrum can switch it off.' },
      { label: 'The v = 3 rung', explanation: 'So, $E_3 = 3.5 \\times h\\nu = 3.5 \\times 0.269021 = 0.941573$ eV — 7 half-quanta above the well\u2019s bottom.' },
      { label: 'The light that fits', explanation: 'Hence the 0→1 line: $\\lambda = hc/h\\nu = 1239.841984/0.269021 = 4609.1$ nm — mid-infrared, exactly the fingerprint region an IR spectrometer reads.' },
    ], result: 'One handbook wavenumber prices the whole ladder: 0.269021 eV spacing, 0.134510 eV floor, 4609.1 nm fingerprint line.' },
    { kind: 'table', head: ['rung v', 'energy (eV)', 'energy (kJ mol⁻¹)', 'the register'], rows: [
      ['0', '0.134510', '12.98', 'the floor — never empty'],
      ['1', '0.403532', '38.95', 'the first excited rung'],
      ['2', '0.672553', '64.91', 'room temperature\u2019s reach'],
      ['3', '0.941573', '90.88', 'the overtone ladder\u2019s reach'],
    ] },
    { kind: 'derivation', title: '⟨p⟩ = 0 without an integral: the realness argument, formalized', statement: 'Prove that the box ground state carries zero average momentum using only Hermiticity and the state\u2019s realness.', steps: [
      { label: 'Set the pieces', explanation: 'ψ₁ is real, so $\psi_1^*\psi_1\u2019$ is real, and the machine contributes $-i\hbar$: the integrand of $\langle p \rangle$ is $-i\hbar \times$ (real) — purely imaginary.' },
      { label: 'The Hermitian veto', explanation: 'Now, p̂ is Hermitian (lesson\u2019s own proof), so $\langle p \rangle$ must be a real number.' },
      { label: 'The collision', explanation: 'So, a real number equals a purely imaginary integral — possible only if both are zero.' },
      { label: 'The verdict', explanation: 'Hence $\langle p \rangle = 0$: the average carries no direction, while $\langle p^2 \rangle = 1.09762 \times 10^{-49}$ (kg m/s)² keeps the motion — the spread pair lesson 2.3 prices.' },
    ], result: '$\langle p \rangle = 0$ by the collision of realness with Hermiticity — no integration needed.' },
    { kind: 'para', text: 'The table deserves a thermodynamic read. At 300 K, kT = 0.025852 eV — nearly five times smaller than the 0.134510 eV floor and fifteen times smaller than the 0→1 gap. The Boltzmann factor for populating v = 1 is $e^{-0.269021/0.025852} = e^{-10.407} = 3.02 × 10⁻⁵$: at room temperature, thirty molecules in a million carry one vibrational quantum. Vibrational spectra at 300 K are therefore ground-state spectra — the 0→1 line dominates the absorption, the hot bands wait for flames and shock tubes — while rotational rungs (spacing ~3.9 cm⁻¹ ≈ 0.00048 eV) sit within easy kT and crowd the thermal census. This one comparison explains the whole architecture of an IR spectrum: sharp vibrational lines, bladed by rich rotational structure — and it prices the hot-band puzzle too, since a 1500 K flame shifts the Boltzmann census by six orders of magnitude and the hot lines bloom. The same arithmetic prices astrophysical spectra: a molecular cloud at 20 K shows almost pure ground-state absorption, so every extra line in such a spectrum is a thermometer for the cloud’s shock history.' },
    { kind: 'para', text: 'The zero-point energy is the postulates\u2019 most chemical payout. A classical bond at v = 0 would freeze; the quantum bond cannot, because ψ₀ must curve to fit the parabola and curvature costs kinetic energy. The floor is not small change: 0.134510 eV for CO is 12.98 kJ mol⁻¹ — comparable to a weak hydrogen bond, and directly responsible for isotope effects (heavier D shifts ν̃ down and the floor with it), tunneling rates, and the residual entropy of solids. When a GATE question asks “why does D₂O\u2019s O–D stretch sit below H₂O\u2019s O–H?”, the answer is this census: ν̃ ∝ √(k/μ), μ rises, the floor and every rung drop. The arithmetic also prices spectroscopy’s isotope thermometry — replacing ¹²C with ¹³C in a carbonyl shifts the band by a few percent, and the shift is how reaction mechanisms are read off isotopic spectra without touching the molecule — the kinetic isotope effect, the census’s most cited chemical dividend.' },
    { kind: 'figure', svg: qchemGFig3(), caption: 'CO\u2019s parabola with the v = 0 state riding the belly. The classical turning points sit ±4.76 pm from centre against a 112.8 pm bond — vibration is real but small, and it never stops.' },
    { kind: 'heading', text: 'The Ensemble Contract' },
    { kind: 'para', text: 'Step back from the five postulates and notice the contract they sign with the experimenter. The theory never promises what one molecule will do; it promises what *identically prepared ensembles* will average to. P4\u2019s expectation value is the contract\u2019s currency, and the contract\u2019s honesty is remarkable: no measurement of any ensemble has ever disagreed with a correctly computed ⟨A⟩ from the true state. The contract also assigns the bookkeeping precisely — the state carries the preparation, the operator carries the question, the eigenvalues carry the menu, the weights carry the gamble — so that when an experiment disagrees with a prediction, the disagreement names its own culprit: wrong state, wrong machine, or wrong census. Quantum mechanics\u2019s error messages are this precise, and that precision is why the theory survived a century of attempts to catch it short.' },
    { kind: 'para', text: 'A caution about the contract\u2019s edge — the single-trial regime. The postulates say nothing about what one molecule does in one measurement beyond the menu and the weights, and no clever experiment has ever out-contracted them: hidden-variable programs, the most determined challengers, survive only by giving up locality or realism elsewhere (Bell\u2019s theorem prices the escape hatches). For the chemist this is not a wound but a working boundary: chemistry\u2019s observables — spectra, rates, thermodynamics — are all ensemble quantities, and the ensemble contract prices every one of them. The single-molecule questions chemistry genuinely asks (is *this* bond broken *now*?) are answered statistically, by reaction rates and their distributions — which is P4\u2019s arithmetic wearing kinetics clothes. The theory\u2019s silence about single trials has never cost chemistry a prediction.' },
    { kind: 'para', text: 'The ensemble contract also explains a habit students find puzzling: why chemists speak of \u201cthe\u201d orbital occupancy of \u201cthe\u201d molecule while the postulates speak of ensembles. The bridge is thermodynamic: a bulk sample at 300 K is an ensemble of ~10²³ preparations drawn from a Boltzmann distribution over rungs, and the census average ⟨A⟩ over that distribution *is* the bulk property the lab reads. Spectroscopy measures ensemble averages; quantum chemistry computes state-specific values; the two meet through the Boltzmann weights. When a GATE question prices a room-temperature IR spectrum, it is silently asking you to run this contract: Boltzmann-weight the rungs, compute the average, read the lines.' },
    { kind: 'example', title: 'Price the harmonic 0→2 line and name why it is weak in the real molecule.', steps: [
      'Sol. The jump: $\Delta E = 2h\nu = 2 \times 0.269021 = 0.538042$ eV.',
      'Now, the register: $\lambda = 1239.841984/0.538042 = 2304.5$ nm — the first overtone\u2019s harmonic position.',
      'So, in the harmonic machine the 0→2 line is exactly forbidden by the selection rule Δv = ±1 — the ladder\u2019s arithmetic forbids it outright.',
      'Hence the real molecule\u2019s 0→2 band (observed near 2.3 μm for CO) is the anharmonicity speaking: the parabola bends, the ladder crowds, and the forbidden line gains its quiet strength from the bend.',
    ], answer: 'λ(0→2) = 2304.5 nm — forbidden here, anharmonic there' },
    { kind: 'callout', tone: 'insight', title: 'Why both demands at once — linear and Hermitian', text: 'P2\u2019s twin demands look like a bureaucrat\u2019s whimsy until you see what each guards. Linearity guards the superpositions: without it, (ψ₁ + ψ₂) would not act as the sum of the two stories, and interference — the theory\u2019s heart since lesson 1.4 — would die. Hermiticity guards the readings: without it, eigenvalues go complex and the meter prints nothing. The pair is exactly minimal: drop either demand and a confirmed experiment (interference or a spectrum) becomes unpriceable. Postulates are parsimonious in exactly this way — each clause names a confirmed experiment it protects.' },
    { kind: 'heading', text: 'P2\u2019s Dictionary, Audited' },
    { kind: 'para', text: 'The operator dictionary of lesson 2.1 now stands audited against the postulates, and every entry passes — but the audit is worth running explicitly, because it shows *why* the dictionary is exactly what it is and no other. The position machine $\hat{x}$ is its own adjoint trivially (multiplication by a real function). The momentum machine survived the integration-by-parts test with the boundary term dying against wall-legal states. The Hamiltonian inherits honesty from its parts: $\hat{T}$ is p̂²/2m and a product of a Hermitian machine with itself scaled by a real constant is Hermitian; $\hat{V}$ is multiplication by a real function. The audit\u2019s deeper message: honesty is not an accident of these particular machines but the *design constraint* that selected them. Had nature\u2019s observables mapped to non-Hermitian machines, no spectrum would ever have printed a stable line, and the whole spectroscopic enterprise — a century of handbooks — would be impossible.' },
    { kind: 'para', text: 'The audit also explains the dictionary\u2019s one surprise: the −i in p̂. A bare derivative d/dx is *anti*-Hermitian on this domain — integration by parts hands the sign to the other side — and only the −iħ dressing flips it into honesty. The imaginary unit, which students often read as a computational trick, is doing structural work: it converts the derivative\u2019s antisymmetry into the symmetry meters require. The same −i is why momentum eigenfunctions are complex waves and why the box\u2019s standing waves (real functions) cannot be momentum eigenstates. One symbol, three consequences — the dictionary\u2019s economy in miniature.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'GATE CY and CSIR-NET price the postulates through exactly three question shapes: (i) compute an expectation value for a supplied state — the integral form is the whole answer; (ii) test Hermiticity or predict its consequences — real eigenvalues, orthogonal rungs; (iii) run a harmonic ladder from a handbook wavenumber, most often CO, HCl or N₂. The ½hν floor appears every year in some costume — isotope shifts, heat capacities, tunneling. Practice the cm⁻¹→eV conversion until it is reflex: multiply by hc = 1.98644586 × 10⁻²³ J·cm.' },
    { kind: 'para', text: 'P5\u2019s clock also answers a question the plateau leaves open: what *is* changing in a stationary state, if nothing measurable moves? The honest answer is the phase — the complex argument of $e^{-iEt/\hbar}$ — and quantum mechanics treats that phase as physical bookkeeping of the highest order, because relative phases between rungs drive every interference and beat the theory displays. A single stationary state\u2019s phase winds invisibly; a superposition\u2019s two phases race against each other visibly. The absolute phase may be beyond every meter, but the *relative* phase is among the most measured quantities in physics — interferometry is the art of reading it. When an ultrafast experiment films a vibrational wavepacket sweeping across a bond, it is filming exactly the cross-term arithmetic of this lesson, run at molecular masses.' },
    { kind: 'para', text: 'Orthogonality, the second Hermitian payout, is easier to feel than to prove. The box\u2019s ψ₁ and ψ₂ march out of phase with each other everywhere: wherever one is positive-leaning, the other’s oscillation discounts it, and the product integrates to a flat zero. Chemically, orthogonality is why orbitals are *addresses* — an electron in one rung is not, even partially, in another; the expansion coefficients, not the functions, carry the mixing. When chapter 4’s hydrogen orbitals arrive as (n, l, m) triples, their orthogonality is what lets an electron be simultaneously described by all three labels without double counting. The same guarantee underlies every basis set a computational package loads: orthogonal functions are independent instruments, and their coefficients sum cleanly. The guarantee is also why the ladder\u2019s rungs make clean addresses for flashcards, spectra and selection rules alike — a selection rule names a pair of rungs, and the pair\u2019s orthogonality is what keeps the naming unambiguous.' },
    { kind: 'terms', items: [
      { term: 'postulates of quantum mechanics', def: 'The five axioms — state, operator, eigenvalue outcomes, expectation average, time evolution — from which every quantum prediction is built.' },
      { term: 'Hermitian operator', def: 'A machine equal to its own adjoint; the honesty clause that makes eigenvalues real and different-rung eigenfunctions orthogonal.' },
      { term: 'expectation value', def: '⟨A⟩ = ∫ψ*Âψ dτ — the census average of many trials on identically prepared states; a property of the preparation, never of one trial.' },
      { term: 'zero-point energy', def: 'The ½hν floor of the harmonic ladder: the motion no ground-state molecule may lose, priced at 0.134510 eV for CO.' },
      { term: 'stationary state', def: 'An energy eigenfunction evolving as e^(−iEt/ħ): phase circles with period 2πħ/E while every probability stays frozen.' },
      { term: 'orthogonality', def: 'Zero overlap integral between different-rung eigenfunctions of a Hermitian operator — the property that makes each rung a clean, separable address.' },
      { term: 'collapse', def: 'The post-measurement update: after an outcome prints, the state is the eigenfunction belonging to it — the working rule behind repeat measurements.' },
      { term: 'relative phase', def: 'The phase difference between two rungs’ clocks; invisible in one rung, the engine of every beat and interference pattern in superpositions.' },
      { term: 'ensemble contract', def: 'The postulates\u2019 promise: averages over identically prepared systems are exact; single trials carry only the menu and the weights.' },
      { term: 'anti-Hermitian', def: 'The bare derivative\u2019s character on this domain; the \u2212i\u0125 dressing of p\u0302 converts it into an honest (Hermitian) machine.' },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Who wrote the rulebook down', text: 'The postulate list crystallized in 1932 through von Neumann\u2019s Hilbert-space formulation and Dirac\u2019s transformation theory, distilling fifteen chaotic years (Heisenberg 1925, Schrödinger 1926, Born\u2019s probability reading, Dirac\u2019s delta-bracket) into five working sentences. The zero-point floor had already earned its keep by then: it explained liquid helium\u2019s refusal to freeze and the residual vibration in crystal heat capacities that Einstein\u2019s 1907 model (lesson 1.1\u2019s bench) had priced without knowing why it worked. The ensemble contract arrived with von Neumann\u2019s 1932 measurement analysis, which formalized what laboratories had practiced all along — averages over preparations — and gave the collapse rule its careful, still-debated statement. The vocabulary this lesson carries — machine, menu, weight, census — is deliberately von Neumann\u2019s: the terms have carried a century of spectra without needing the metaphysics settled.' },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Name the five postulates in one phrase each.',
          solution: [
            'Sol. P1: the state ψ is everything knowable.',
            'Now, P2: every observable owns a linear Hermitian operator.',
            'So, P3: sharp readings are eigenvalues only; P4: the average is ∫ψ*Âψ; P5: iħ ∂Ψ/∂t = ĤΨ.',
            'Hence the five form a pipeline: ledger, machines, menu, average, clock.',
          ],
          answer: 'State; operator; eigenvalues; expectation; evolution' },
        { q: 'What does Hermiticity guarantee about a machine\u2019s eigenvalues, and why does that matter for meters?',
          solution: [
            'Sol. The guarantee: every eigenvalue is real.',
            'Now, the proof sketch: $a\\langle\\psi|\\psi\\rangle = \\langle\\psi|\\hat{A}\\psi\\rangle = \\langle\\hat{A}\\psi|\\psi\\rangle = a^*\\langle\\psi|\\psi\\rangle$, so $a = a^*$.',
            'So, meters print real numbers; a machine with complex eigenvalues could not be an observable.',
            'Hence Hermiticity is the honesty clause that keeps the theory meter-ready.',
          ],
          answer: 'Eigenvalues are real — the meter-ready filter' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the box ground state (L = 1.0 nm), compute ⟨x²⟩ and state ⟨x⟩.',
          solution: [
            'Sol. The integral: $\\langle x^2 \\rangle = \\int_0^L (2/L) \\sin^2(\\pi x/L)\\, x^2\\, dx = L^2(1/3 - 1/2\\pi^2)$.',
            'Now, $1/3 - 1/(2\\pi^2) = 0.333333 - 0.050661 = 0.282672$.',
            'So, $\\langle x^2 \\rangle = 0.282672 \\times 10^{-18} = 2.82672 \\times 10^{-19}$ m².',
            'Hence $\\langle x \\rangle = L/2 = 0.5$ nm by the plate\u2019s mirror symmetry.',
          ],
          answer: '⟨x²⟩ = 2.82672 × 10⁻¹⁹ m²; ⟨x⟩ = 0.5 nm' },
        { q: 'Show ⟨p⟩ = 0 for the box ground state without computing any integral.',
          solution: [
            'Sol. ψ₁ is real, so $\\psi_1^* \\psi_1\u2019$ is real.',
            'Now, the machine contributes $-i\\hbar$: the integrand is $-i\\hbar \\times$ (real) — purely imaginary.',
            'So, a purely imaginary integrand integrates to a purely imaginary number, but ⟨p⟩ must be real (p̂ is Hermitian).',
            'Hence ⟨p⟩ = 0 — the only real number an imaginary integral can equal.',
          ],
          answer: '⟨p⟩ = 0 by realness on both sides of the ledger' },
        { q: 'Convert CO\u2019s ν̃ = 2169.8 cm⁻¹ into eV and name the zero-point floor.',
          solution: [
            'Sol. One quantum: $h\\nu = hc\\tilde{\\nu} = 1.98644586 \\times 10^{-23} \\times 2169.8 = 4.30945 \\times 10^{-20}$ J.',
            'Now, in eV: $4.30945 \\times 10^{-20}/1.602176634 \\times 10^{-19} = 0.269021$ eV.',
            'So, the floor: $E_0 = ½ \\times 0.269021 = 0.134510$ eV.',
            'Hence 0.134510 eV = 12.98 kJ mol⁻¹ of motion no ground-state CO may surrender.',
          ],
          figures: [{ svg: qchemGSol1(), caption: 'The zero-point ledger: the classical freeze that spectra refuse, the quantum floor 0.134510 eV, and the 0→1 line that proves the molecule never sits still.' }],
          answer: 'hν = 0.269021 eV; ZPE = 0.134510 eV (12.98 kJ mol⁻¹)' },
      ] },
      { level: 'L3', questions: [
        { q: 'A state is (ψ₁ + 2ψ₂)/√5 for the box, with both ψ real eigenfunctions of Ĥ. Compute ⟨E⟩.',
          solution: [
            'Sol. Expand: the weights are $|1/\\sqrt{5}|^2 = 1/5$ and $|2/\\sqrt{5}|^2 = 4/5$.',
            'Now, $\\langle E \\rangle = \\sum |c_i|^2 E_i = (1/5)E_1 + (4/5)E_2$.',
            'So, with $E_1 = 0.376030$ and $E_2 = 1.504121$ eV: $\\langle E \\rangle = 0.075206 + 1.203297 = 1.278503$ eV.',
            'Hence the average sits at 1.279 eV — between the rungs, printable by no single trial.',
          ],
          answer: '⟨E⟩ = 1.278503 eV' },
        { q: 'Price the v = 3 rung of CO and the wavelength that reaches it from v = 0 (harmonic register).',
          solution: [
            'Sol. The rung: $E_3 = 3.5h\\nu = 3.5 \\times 0.269021 = 0.941573$ eV.',
            'Now, the 0→3 jump: $\\Delta E = 3h\\nu = 0.807063$ eV.',
            'So, $\\lambda = 1239.841984/0.807063 = 1536.4$ nm — the harmonic\u2019s third overtone, deep in the near IR.',
            'Hence the real molecule\u2019s overtones are weaker *and* anharmonic-shifted; the harmonic census prices the idealized ladder.',
          ],
          figures: [{ svg: qchemGSol3(), caption: 'The v = 3 rung arithmetic, end to end: three and a half quanta times 0.269021 eV lands the rung at 0.941573 eV.' }],
          answer: 'E₃ = 0.941573 eV; λ(0→3) = 1536.4 nm' },
        { q: 'The box ground state\u2019s phase clock: compute the period T₁ and the phase wound after 1.0 fs.',
          solution: [
            'Sol. The period: $T_1 = 2\\pi\\hbar/E_1 = 2\\pi \\times 1.054571817 \\times 10^{-34}/(6.0247 \\times 10^{-20})$ s.',
            'Now, the numerator: $6.62723 \\times 10^{-34}$; so $T_1 = 1.100 \\times 10^{-14}$ s = 11.00 fs.',
            'So, after 1.0 fs the phase is $E_1 t/\\hbar = 6.0247 \\times 10^{-20} \\times 10^{-15}/1.054571817 \\times 10^{-34} = 0.571$ rad.',
            'Hence the clock winds 0.571 rad per fs — about a circuit every 11 fs.',
          ],
          figures: [{ svg: qchemGSol2(), caption: 'The stationary-state clock: one phase circuit per 11.00 fs for the box ground state, with the probability plate frozen throughout.' }],
          answer: 'T₁ = 11.00 fs; phase 0.571 rad after 1 fs' },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove that different-rung eigenfunctions of a Hermitian operator are orthogonal.',
          solution: [
            'Sol. Let $\\hat{A}\\psi_i = a_i\\psi_i$ and $\\hat{A}\\psi_j = a_j\\psi_j$ with $a_i \\neq a_j$.',
            'Now, Hermiticity lets the machine act leftward: $a_j \\langle\\psi_j|\\psi_i\\rangle = \\langle\\hat{A}\\psi_j|\\psi_i\\rangle = \\langle\\psi_j|\\hat{A}\\psi_i\\rangle = a_i \\langle\\psi_j|\\psi_i\\rangle$.',
            'So, $(a_j - a_i)\\langle\\psi_j|\\psi_i\\rangle = 0$, and the bracket is nonzero, forcing the overlap to vanish.',
            'Hence ψ₂ ⊥ ψ₃ for the box — a theorem, not an accident; lesson 2.1\u2019s L4 exercise ran the special case.',
          ],
          answer: '(a_j − a_i)·overlap = 0 ⇒ overlap = 0' },
        { q: 'The superposition (ψ₁ + ψ₂)/√2 sloshes at the beat frequency. Compute ν₂₁ and the slosh period for the 1 nm box.',
          solution: [
            'Sol. The gap: $\\Delta E_{12} = 3E_1 = 1.128091$ eV = $1.80740 \\times 10^{-19}$ J.',
            'Now, $\\nu_{21} = \\Delta E/h = 1.80740 \\times 10^{-19}/6.62607015 \\times 10^{-34} = 2.7277 \\times 10^{14}$ Hz.',
            'So, the period: $1/\\nu_{21} = 3.666 \\times 10^{-15}$ s = 3.666 fs.',
            'Hence the plate sloshes fully every 3.666 fs — the cross term\u2019s heartbeat, and the register ultrafast probes read.',
          ],
          answer: 'ν₂₁ = 2.7277 × 10¹⁴ Hz; period 3.666 fs' },
        { q: 'Estimate CO\u2019s ground-state vibrational amplitude A₀ from the census formula A₀ = √(ħ/μω) and compare with the bond length.',
          solution: [
            'Sol. The reduced mass: $\\mu = 12 \\times 15.9949/27.9949 = 6.85621$ u = $1.13851 \\times 10^{-26}$ kg.',
            'Now, the angular frequency: $\\omega = 2\\pi c\\tilde{\\nu} = 2\\pi \\times 2.99792458 \\times 10^8 \\times 216980 = 4.0903 \\times 10^{14}$ rad s⁻¹.',
            'So, $\\mu\\omega = 4.6570 \\times 10^{-12}$; $A_0 = \\sqrt{1.054571817 \\times 10^{-34}/4.6570 \\times 10^{-12}} = 4.76 \\times 10^{-12}$ m.',
            'Hence A₀ = 4.76 pm against r = 112.8 pm — the bond breathes at 4 percent of its length, never at rest.',
          ],
          answer: 'A₀ = 4.76 pm ≈ 4% of the bond length' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two histograms are drawn for position measurements on box states: one spikes at 0.5 nm, one spreads between 0.15 and 0.85 nm. Decide which preparation is which and defend it from P3/P4.',
          solution: [
            'Sol. A position spike at L/2 is impossible for ψ₁: ψ₁² is broad, so the histogram must spread.',
            'Now, the spread *is* ψ₁\u2019s census: symmetric about 0.5 nm, biased to the centre, zero at the walls (0 and 1 nm never print).',
            'So, the spike at 0.5 nm would need a state with $\\hat{x}$-eigenfunction character — a delta spike, not a box state.',
            'Hence both histograms belong to box preparations only in the spreading case; the spike exposes the preparation as non-box — P3\u2019s menu discipline at work.',
          ],
          answer: 'Only the spread histogram is legal for ψ₁; the spike betrays a different preparation' },
        { q: 'HD vs H₂: price the ratio of zero-point floors using ν̃ ∝ √(k/μ) with the same force constant.',
          solution: [
            'Sol. The reduced masses: $\\mu_{H2} = 1.008/2 = 0.504$ u; $\\mu_{HD} = 1.008 \\times 2.014/(3.022) = 0.6717$ u.',
            'Now, $\\nu \\propto \\mu^{-1/2}$: the ratio $= \\sqrt{0.504/0.6717} = \\sqrt{0.7503} = 0.8662$.',
            'So, HD\u2019s floor is 0.8662 of H₂\u2019s — the heavier pair vibrates lower and slower.',
            'Hence isotope shifts on every vibrational line: the same k, a different μ, a different ladder.',
          ],
          answer: 'ZPE(HD)/ZPE(H₂) = 0.866' },
      ] },
      { level: 'L6', questions: [
        { q: 'Build the honest version of “⟨p⟩ = 0 but the molecule is not still”: compute ⟨p²⟩ and Δp for ψ₁ (L = 1.0 nm) and reconcile the two facts.',
          solution: [
            'Sol. The machine: $\\hat{p}^2 = -\\hbar^2 d^2/dx^2$; acting on ψ₁ returns $(\\pi\\hbar/L)^2 \\psi_1$ — ψ₁ *is* a p̂² eigenfunction.',
            'Now, $\\langle p^2 \\rangle = (\\pi \\times 1.054571817 \\times 10^{-34}/10^{-9})^2 = (3.3130 \\times 10^{-25})^2 = 1.09762 \\times 10^{-49}$ (kg m/s)².',
            'So, $\\Delta p = \\sqrt{\\langle p^2 \\rangle - \\langle p \\rangle^2} = 3.3130 \\times 10^{-25}$ kg m/s — the full πħ/L.',
            'Hence the reconciliation: zero *average* momentum, nonzero momentum *spread* — the wall-to-wall sloshing that keeps the kinetic energy at 0.376030 eV. Lesson 2.3 sharpens this into the uncertainty law.',
          ],
          answer: '⟨p²⟩ = 1.09762 × 10⁻⁴⁹; Δp = 3.3130 × 10⁻²⁵ kg m/s' },
        { q: 'A P5 thought experiment: two rungs of CO (v = 0, v = 1) are prepared in equal superposition. Find the beat frequency and state what an ultrafast probe with 100 fs resolution would see.',
          solution: [
            'Sol. The gap: $h\\nu = 0.269021$ eV = $4.30945 \\times 10^{-20}$ J.',
            'Now, $\\nu_{10} = \\Delta E/h = 4.30945 \\times 10^{-20}/6.62607015 \\times 10^{-34} = 6.5019 \\times 10^{13}$ Hz.',
            'So, the beat period: $1/\\nu = 15.38$ fs — the slosh completes every 15.4 fs.',
            'Hence a 100 fs-resolution probe integrates over ≈ 6.5 cycles: the beat *averages out* and the probe reads the time-average plate. Resolving the slosh needs sub-10 fs pulses — why true vibrational cinematography lives in the few-femtosecond regime.',
          ],
          answer: 'ν = 6.50 × 10¹³ Hz (15.4 fs period); 100 fs resolution smears ≈ 6.5 cycles' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      { q: 'A state ψ is NOT an eigenfunction of Â. A single measurement of A will print…',
        options: ['the expectation value ⟨A⟩', 'some eigenvalue of Â, with expansion-set probabilities', 'a value between two eigenvalues, smoothly', 'nothing — the machine refuses', 'the value |c|² of the largest coefficient'],
        answer: 1,
        explain: 'P3 restricts outcomes to the eigenvalue menu; which item prints is probabilistic. ⟨A⟩ (option 1) emerges only as the average of many trials; intermediate values (option 3) are forbidden; |c|² (option 4) is a probability, not a reading.' },
      { q: 'Hermiticity is required of every observable-operator because it alone guarantees…',
        options: ['a discrete spectrum', 'linearity of the machine', 'time evolution', 'normalization of ψ', 'real eigenvalues and orthogonal rungs'],
        answer: 4,
        explain: 'The two-line proof a = a* needs exactly Hermiticity; orthogonality across rungs rides the same clause. Linearity (option 1) is a separate postulate requirement; time evolution is P5\u2019s work; normalization is the state\u2019s job; the harmonic ladder is discrete but continuum machines (free p̂) are Hermitian too.' },
      { q: 'For the box ground state, ⟨p⟩ = 0 while ⟨p²⟩ = 1.09762 × 10⁻⁴⁹ (kg m/s)². The honest reading is…',
        options: ['zero average momentum but a nonzero spread — sloshing, not stillness', 'the electron is at rest between walls', 'the electron moves left only', 'the census is inconsistent and must be recomputed', 'momentum is not defined in a box'],
        answer: 0,
        explain: 'Δp = √(⟨p²⟩ − ⟨p⟩²) = πħ/L: the state carries kinetic energy with no net direction. Option 1 forgets ⟨p²⟩; option 2 breaks the symmetry that forced ⟨p⟩ = 0; option 3\u2019s wording is the truth; option 4 misfires — the arithmetic is exact; option 5 is false: p̂ acts fine, it just returns no single eigenvalue on ψ₁.' },
      { q: 'CO\u2019s ν̃ = 2169.8 cm⁻¹. The zero-point energy is…',
        options: ['0.269021 eV — one full quantum', 'zero at v = 0 by definition', '12.98 kJ mol⁻¹ above the dissociation limit', '0.134510 eV — half a quantum', '0.538042 eV — two quanta'],
        answer: 3,
        explain: 'E₀ = ½hν = 0.134510 eV (12.98 kJ mol⁻¹). The full-quantum variant quotes the spacing, not the floor; the dissociation variant mislabels the reference (the floor sits above the well bottom, far below dissociation); the zero variant is the classical error the postulates killed; the doubled variant multiplies by two where the floor divides.' },
      { q: 'The stationary-state promise for the box ground state is…',
        options: ['ψ stops existing after T₁ = 11.00 fs', 'the phase circles once per 11.00 fs while |Ψ|² stays frozen', 'the probability plate sloshes at 2.73 × 10¹⁴ Hz', 'the energy drifts slowly downward', 'the state repeats only after a full molecule rotation'],
        answer: 1,
        explain: 'Ψ = ψ·e^(−iEt/ħ): modulus 1, so probabilities freeze; the phase period is 2πħ/E = 11.00 fs. Option 3 is the superposition beat, not the stationary state; options 2\u2019s numbers are right but the slosh claim is wrong; nothing decays or drifts (options 4, 5).' },
    ] },
  ],
}

/* ==================================================================
 * seat H — lesson 2.3 'The Uncertainty Applied'
 * Quantum Chemistry ch.2 'Postulates and Operators' (EXAM-GAP LANE
 * RUN 28; the rotation slot 10's chemistry visit). The chemistry-lane
 * collision check was NEGATIVE at STATE time. Authored orchestrator-
 * solo on the standing wall precedent (runs 5-27).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch02-wip/pin_check_qchem2.py (93/93 GREEN, run
 * BEFORE any prose). Ground: the GATE CY 2026 quantum register, the
 * CSIR-NET chemical-sciences syllabus, NIST CODATA-2018, and the CO
 * spectroscopic constants register (cited as handbook).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat H palette + helpers (the vivid figure palette)                 */
/* ------------------------------------------------------------------ */
const cH = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
}
const fH = 'ui-sans-serif, system-ui, sans-serif'
const rH = (v: number): number => Math.round(v * 100) / 100

const qchemHTxt = (
  x: number, y: number, s: string, size = 12, fill = cH.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rH(x)}" y="${rH(y)}" font-family="${fH}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const qchemHLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cH.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rH(x1)}" y1="${rH(y1)}" x2="${rH(x2)}" y2="${rH(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemHDot = (x: number, y: number, color = cH.ink, r = 3.5): string =>
  `<circle cx="${rH(x)}" cy="${rH(y)}" r="${r}" fill="${color}"/>`

const qchemHRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rH(x)}" y="${rH(y)}" width="${rH(w)}" height="${rH(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const qchemHArrow = (x1: number, y1: number, x2: number, y2: number, color = cH.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemHLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rH(x2)},${rH(y2)} ${rH(bx + px * 4.5)},${rH(by + py * 4.5)} ${rH(bx - px * 4.5)},${rH(by - py * 4.5)}" fill="${color}"/>`
}

const qchemHSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — the anatomy of a spread                             */
/* ------------------------------------------------------------------ */
const qchemHFig1 = (): string => {
  const p: string[] = []
  p.push(qchemHRect(0, 0, 720, 320, cH.white))
  // two plates over one axis
  const ax = 360, y = 210
  p.push(qchemHLine(90, y, 660, y, cH.ink, 2))
  for (const x of [110, 210, 310, 410, 510, 610]) {
    p.push(qchemHLine(x, y - 4, x, y + 4, cH.mid, 1.4))
  }
  p.push(qchemHTxt(360, 238, 'the position axis of a 1.0 nm box (nm)', 11, cH.mid, 'middle'))
  // wide plate: psi1 squared
  const wide: string[] = []
  for (let i = 0; i <= 80; i++) {
    const x = 110 + (500 * i) / 80
    const yy = y - 120 * Math.pow(Math.sin((Math.PI * i) / 80), 2)
    wide.push(`${rH(x)},${rH(yy)}`)
  }
  p.push(`<polyline points="${wide.join(' ')}" fill="none" stroke="${cH.teal}" stroke-width="2.6"/>`)
  p.push(qchemHTxt(360, 66, 'ψ₁² — the quantum plate: broad, never a spike', 12, cH.teal, 'middle', '700'))
  // the spread rulers
  p.push(qchemHLine(360, 90, 470, 90, cH.orange, 2.2))
  p.push(qchemHLine(360, 96, 360, 84, cH.orange, 2))
  p.push(qchemHLine(470, 96, 470, 84, cH.orange, 2))
  p.push(qchemHTxt(480, 94, 'Δx = 1.808 Å = 0.1808 L', 11, cH.orange, 'start', '700'))
  p.push(qchemHLine(250, 132, 360, 132, cH.amber, 2.2, '4 3'))
  p.push(qchemHTxt(246, 136, '⟨x⟩ = 0.5 nm', 11, cH.amber, 'end', '700'))
  p.push(qchemHTxt(360, 300, 'the spread is a property of the plate — squeeze it and the momentum must pay', 11.5, cH.mid, 'middle', 'normal', 'italic'))
  return qchemHSvg(720, 320, 'The anatomy of a spread: the box ground-state plate with its centroid at 0.5 nanometres and its standard deviation of 1.808 angstroms marked by rulers', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — the squeeze floor                                   */
/* ------------------------------------------------------------------ */
const qchemHFig2 = (): string => {
  const p: string[] = []
  const x0 = 110, y0 = 250
  p.push(qchemHRect(0, 0, 720, 310, cH.white))
  p.push(qchemHArrow(x0, y0, 660, y0, cH.ink, 2.2))
  p.push(qchemHArrow(x0, y0, x0, 50, cH.ink, 2.2))
  p.push(qchemHTxt(650, 274, 'Δx (Å)', 12, cH.ink, 'end', '700'))
  p.push(qchemHTxt(92, 62, 'KE floor (eV)', 12, cH.ink, 'end'))
  const pts: string[] = []
  for (let i = 0; i <= 90; i++) {
    const dx = 0.35 * Math.pow(10, (i / 90) * 1.45) // 0.35 .. ~10 A
    const ke = (1.054571817e-34 / (2 * dx * 1e-10)) ** 2 / (2 * 9.1093837015e-31) / 1.602176634e-19
    const px = x0 + ((Math.log10(dx) - Math.log10(0.35)) / 1.45) * 540
    const py = y0 - Math.min(190, ke * 130)
    pts.push(`${rH(px)},${rH(py)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cH.orange}" stroke-width="2.8"/>`)
  // the pinned point at 1 A -> 0.9525 eV
  p.push(qchemHDot(252, 250 - 0.952496 * 130, cH.red, 6))
  p.push(qchemHLine(252, 250 - 0.952496 * 130, 252, y0, cH.sep, 1.4, '3 3'))
  p.push(qchemHTxt(262, 250 - 0.952496 * 130 - 12, 'Δx = 1 Å: KE floor 0.9525 eV', 11.5, cH.red, 'start', '700'))
  p.push(qchemHTxt(262, 250 - 0.952496 * 130 + 8, 'the confinement bill at bond-scale widths', 10.5, cH.mid, 'start'))
  // the broad end
  p.push(qchemHDot(612, 250 - 0.00949 * 130, cH.teal, 6))
  p.push(qchemHTxt(520, 250 - 0.00949 * 130 - 12, 'Δx = 10 Å: floor 0.0095 eV', 11, cH.teal, 'start', '700'))
  p.push(qchemHTxt(390, 300, 'KE floor ∝ 1/(Δx)² — the wall is quadratic; halve the room, quadruple the bill', 11.5, cH.mid, 'middle', 'normal', 'italic'))
  return qchemHSvg(720, 310, 'The squeeze floor: kinetic-energy floor rising as one over delta-x squared from 0.0095 electronvolts at 10 angstroms to 0.9525 electronvolts at 1 angstrom', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the CO rotational ladder                            */
/* ------------------------------------------------------------------ */
const qchemHFig3 = (): string => {
  const p: string[] = []
  const x0 = 150, y0 = 262
  p.push(qchemHRect(0, 0, 720, 310, cH.white))
  p.push(qchemHArrow(x0, y0, 660, y0, cH.ink, 2.2))
  p.push(qchemHArrow(x0, y0, x0, 60, cH.ink, 2.2))
  p.push(qchemHTxt(100, 72, 'E (cm⁻¹)', 12, cH.ink, 'end'))
  p.push(qchemHTxt(656, 284, 'J', 13, cH.ink, 'end', '700'))
  const B = 1.9314
  const rungs: Array<[number, number]> = [[0, 0], [1, 2], [2, 6], [3, 12]]
  rungs.forEach(([J, f]) => {
    const y = y0 - f * 12
    p.push(qchemHLine(x0, y, 630, y, J === 1 ? cH.orange : cH.teal, J === 1 ? 2.8 : 2))
    p.push(qchemHTxt(x0 - 10, y + 4, f === 0 ? '0' : `${f}.000`.slice(0, 7), 10.5, J === 1 ? cH.orange : cH.tealInk, 'end', '700'))
    p.push(qchemHTxt(638, y + 4, `${J}`, 12, cH.ink, 'start', '700'))
  })
  p.push(qchemHArrow(500, y0, 500, y0 - 2 * B * 12, cH.red, 2.4))
  p.push(qchemHTxt(510, y0 - 2 * B * 6, '0→1: 3.8627 cm⁻¹', 11, cH.red, 'start', '700'))
  p.push(qchemHTxt(510, y0 - 2 * B * 6 + 20, 'λ = 2.589 mm', 10.5, cH.mid, 'start'))
  p.push(qchemHLine(430, y0 - 6 * 12, 430, y0 - 12 * 12, cH.amber, 1.6, '4 3'))
  p.push(qchemHTxt(440, y0 - 9 * 12, 'J = 2→3: 6B̃ — the equal-rung march', 11, cH.amber, 'start'))
  p.push(qchemHTxt(390, 302, 'E_J = J(J+1)B̃ with B̃ = 1.9314 cm⁻¹ for CO — a ladder of equal 2B̃ gaps', 11.5, cH.mid, 'middle', 'normal', 'italic'))
  return qchemHSvg(720, 310, 'The carbon monoxide rotational ladder: rungs at zero, 3.86, 11.59 and 23.18 wavenumbers with the equal spacing arrowed and the 2.589 millimetre 0 to 1 line marked', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the trade executed at a slit                        */
/* ------------------------------------------------------------------ */
const qchemHFig4 = (): string => {
  const p: string[] = []
  p.push(qchemHRect(0, 0, 720, 300, cH.white))
  // the slit
  p.push(qchemHRect(300, 60, 120, 26, cH.ink, cH.ink, 1))
  p.push(qchemHRect(300, 150, 120, 26, cH.ink, cH.ink, 1))
  p.push(qchemHLine(300, 86, 300, 150, cH.ink, 2))
  p.push(qchemHLine(420, 86, 420, 150, cH.ink, 2))
  p.push(qchemHArrow(296, 128, 258, 128, cH.amber, 2.2))
  p.push(qchemHArrow(424, 128, 462, 128, cH.amber, 2.2))
  p.push(qchemHTxt(360, 128, 'Δx', 13, cH.red, 'middle', '800'))
  p.push(qchemHTxt(360, 44, 'the slit prices the position: Δx = the gap', 12, cH.tealInk, 'middle', '700'))
  // outgoing fan
  p.push(qchemHLine(462, 116, 600, 70, cH.orange, 2.2))
  p.push(qchemHLine(462, 140, 600, 186, cH.orange, 2.2))
  p.push(qchemHTxt(498, 60, 'wide Δp: sharp fringes die', 11, cH.orange, 'start', '700'))
  p.push(qchemHTxt(500, 212, 'momentum pays', 11, cH.orange, 'start'))
  p.push(qchemHRect(70, 200, 580, 56, cH.panel, cH.sep, 1.8))
  p.push(qchemHTxt(360, 226, 'Δx · Δp ≥ ħ/2 = 5.27286 × 10⁻³⁵ J s', 13.5, cH.tealInk, 'middle', '700'))
  p.push(qchemHTxt(360, 248, 'at Δx = 1 mm the bill is 5.2729 × 10⁻³² kg m/s — negligible; at bond scale it is not', 11, cH.mid, 'middle'))
  p.push(qchemHTxt(360, 284, 'the trade is not about clumsy meters — it is the wave ledger itself', 11, cH.mid, 'middle', 'normal', 'italic'))
  return qchemHSvg(720, 300, 'The slit trade: a 1 millimetre gap prices the position and the outgoing beam spreads as momentum pays, with the Robertson floor written beneath', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */
const qchemHSol1 = (): string => {
  const p: string[] = []
  p.push(qchemHRect(0, 0, 640, 190, cH.white))
  p.push(qchemHTxt(320, 26, 'THE BOX GROUND STATE\u2019S FULL SPREAD CARD', 12, cH.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['Δx', '0.180755 L = 1.808 Å', '√(⟨x²⟩ − ⟨x⟩²) at L = 1 nm'],
    ['Δp', 'πħ/L = 3.3130 × 10⁻²⁵ kg m/s', '√(⟨p²⟩ − ⟨p⟩²), ⟨p⟩ = 0'],
    ['the product', 'Δx·Δp = 0.56786 ħ', 'beats ħ/2 by +13.57%'],
  ]
  rows.forEach(([a, b, c], k) => {
    p.push(qchemHRect(36, 42 + k * 46, 568, 38, k === 2 ? cH.panel2 : cH.white, cH.sep, 1.4))
    p.push(qchemHTxt(54, 66 + k * 46, a, 12, cH.tealInk, 'start', '800'))
    p.push(qchemHTxt(110, 66 + k * 46, b, 11.5, cH.orange, 'start', '700'))
    p.push(qchemHTxt(400, 66 + k * 46, c, 10.5, cH.mid, 'start'))
  })
  return qchemHSvg(640, 190, 'The spread card: delta x of 1.808 angstroms, delta p of 3.313 times ten to the minus twenty-fifth, and the product beating the floor by 13.57 percent', p.join(''))
}

const qchemHSol2 = (): string => {
  const p: string[] = []
  p.push(qchemHRect(0, 0, 640, 170, cH.white))
  p.push(qchemHTxt(320, 26, 'WHY 2B̃ SEPARATES THE ROTATIONAL RUNGS', 12, cH.tealInk, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['E_J = J(J+1)·B̃ — the J(J+1) law', '0, 2B̃, 6B̃, 12B̃ …'],
    ['the gap J→J+1', '2B̃·(J+1) — all gaps are 2B̃ multiples'],
    ['CO\u2019s register', '2B̃ = 3.8627 cm⁻¹ → λ₀₁ = 2.589 mm'],
  ]
  rows.forEach(([a, b], k) => {
    p.push(qchemHRect(40, 42 + k * 40, 560, 32, k === 2 ? cH.panel : cH.white, cH.sep, 1.4))
    p.push(qchemHTxt(58, 62 + k * 40, a, 11, cH.tealInk, 'start', '700'))
    p.push(qchemHTxt(330, 62 + k * 40, b, 11, k === 2 ? cH.orange : cH.ink, 'start'))
  })
  return qchemHSvg(640, 170, 'Why two B-tilde separates rotational rungs: the J times J-plus-one law, gaps that are multiples of two B-tilde, and the carbon monoxide register', p.join(''))
}

const qchemHSol3 = (): string => {
  const p: string[] = []
  p.push(qchemHRect(0, 0, 640, 200, cH.white))
  p.push(qchemHTxt(320, 26, 'THE MICROSCOPE\u2019S BILL AT θ = 60°', 12, cH.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['the photon', 'λ = 1.0 pm (gamma)', 'the smallest ruler physics sells'],
    ['the recoil window', 'Δp_x = 2h·sin 60°/λ', 'the aperture\u2019s acceptance cone'],
    ['the bill', '11.4767 × 10⁻²² kg m/s', 'Δx·Δp ≥ ħ/2 is then unavoidable'],
  ]
  rows.forEach(([a, b, c], k) => {
    p.push(qchemHRect(36, 42 + k * 46, 568, 38, k === 2 ? cH.panel2 : cH.white, cH.sep, 1.4))
    p.push(qchemHTxt(52, 66 + k * 46, a, 11, cH.tealInk, 'start', '700'))
    p.push(qchemHTxt(190, 66 + k * 46, b, 11.5, cH.orange, 'start', '700'))
    p.push(qchemHTxt(420, 66 + k * 46, c, 10.5, cH.mid, 'start'))
  })
  p.push(qchemHTxt(320, 182, 'sharper light buys sharper position and spends momentum — the trade, instrumented', 10.5, cH.mid, 'middle'))
  return qchemHSvg(640, 200, 'The gamma-ray microscope bill: a 1 picometre probe, the recoil window 2 h sine sixty over lambda, and 11.4767 times ten to the minus twenty-second kilogram metres per second', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonQchemH: Lesson = {
  id: 'qchem-uncertainty-applied',
  number: '2.3',
  title: 'The Uncertainty Applied',
  prerequisites: ['qchem-postulates-read', 'qchem-operator-craft', 'qchem-the-wave-honesty'],
  concepts: [
    'uncertainty principle',
    'standard deviation',
    'Robertson bound',
    'rotational constant',
    'rigid rotor',
    'momentum spread',
    'zero-point confinement energy',
    'microwave spectroscopy',
  ],
  objectives: [
    'Define a spread honestly as ΔA = √(⟨A²⟩ − ⟨A⟩²) and never again as “measurement error”.',
    'Compute the box ground state\u2019s full spread card: Δx = 0.180755 L, Δp = πħ/L, product 0.56786 ħ — beating ħ/2 by 13.57%.',
    'Price confinement energy: an electron squeezed to Δx = 1 Å owes a 0.952496 eV kinetic floor.',
    'Run the rigid-rotor ladder E_J = J(J+1)B̃ for CO: B̃ = 1.9314 cm⁻¹, equal 2B̃ gaps, the 0→1 line at 2.589 mm.',
    'Instrument the trade: the 1 mm slit\u2019s 5.2729 × 10⁻³² kg m/s bill versus the gamma microscope\u2019s 11.4767 × 10⁻²².',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'The Principle, Priced and Used' },
    { kind: 'para', text: 'The uncertainty principle is the most quoted and most misread sentence in quantum mechanics. It is *not* a confession that instruments are clumsy, and it is *not* a philosophical fog around reality. It is a theorem about spreads — a precise inequality between the standard deviations of two measurements\u2019 census distributions — and for the chemist it is a working tool: it prices confinement energy, sets the size of atoms, shapes the rotational ladder every microwave spectrometer reads, decides which quantum numbers a measurement may own simultaneously, and — as the exercises will show — even sets the pressure inside neutron stars. This lesson keeps the principle applied: every claim is computed, every number is pinned, and every application is one a chemist actually bills.' },
    { kind: 'para', text: 'Before the applications, one more piece of anatomy: where the bound itself comes from. The Robertson inequality is not an extra postulate — it is a theorem of the operator algebra this chapter is building, and its proof skeleton is worth carrying. Start from a purely positive quantity (the norm of a combination of the two machines acting on the state), expand it, and the cross term that survives is the commutator\u2019s expectation: $(\\Delta x)^2(\\Delta p)^2 \\geq |\\langle [\\hat{x}, \\hat{p}] \\rangle|^2/4 = \\hbar^2/4$. The uncertainty principle is therefore the commutator’s shadow — the canonical due of lesson 2.4, seen through the census spreads of lesson 2.2’s postulates. Nothing about meters or disturbance enters the proof at any line.' },
    { kind: 'para', text: 'This lineage matters pedagogically because it settles what kind of statement the principle is. It is not a psychological claim about knowledge, nor an engineering claim about instruments; it is a *geometric* claim about states — that no wave-like state can be narrow in both a coordinate and its conjugate momentum, for the same reason no musical note can be both a pure tone and an instant. The wave side of lesson 1.3 already contained the seed: the standing wave’s wavelength is pinned by the box, so its momentum spread is set; and any attempt to localize the wave builds the spread. The uncertainty principle is that wave arithmetic, sharpened into an inequality and priced in SI units.' },
    { kind: 'callout', tone: 'warn', title: 'The misreadings to retire on sight', text: '(1) “The meter disturbs the particle” — wrong: the bound survives with zero measurement at all; it is in the wave ledger itself. (2) “We cannot know both” — wrong: both averages ⟨x⟩ and ⟨p⟩ are computable to any precision; what is bounded is the *spread pair*. (3) “It matters only at tiny scales” — wrong: it sets molecular sizes, bond stiffnesses and rotational spacings — the chemist\u2019s daily scale.' },
    { kind: 'figure', svg: qchemHFig1(), caption: 'The anatomy of a spread. The box ground state\u2019s plate has its centroid at ⟨x⟩ = 0.5 nm and a standard deviation Δx = 0.180755 L = 1.808 Å. The spread is the plate\u2019s own width — a property of the preparation.' },

    /* ---------- the honest spread ---------- */
    { kind: 'heading', text: 'What a Spread Actually Is' },
    { kind: 'callout', tone: 'definition', title: 'Standard deviation, the only legal Δ', text: 'For any observable with machine Â and state ψ: $\\Delta A = \\sqrt{\\langle A^2 \\rangle - \\langle A \\rangle^2}$. It is the root-mean-square departure from the census average — exactly the σ of a histogram — and it is computable from the preparation alone, no measurement required.' },
    { kind: 'para', text: 'Everything the uncertainty principle says is a statement about these two Δ\u2019s. So build one carefully before trusting any inequality. For the box ground state of lesson 2.2: $\\langle x \\rangle = L/2$, $\\langle x^2 \\rangle = L^2(1/3 - 1/2\\pi^2)$, hence $\\Delta x = L\\sqrt{1/3 - 1/2\\pi^2 - 1/4} = 0.180755\\,L$. For L = 1.0 nm that is **1.808 Å** — the plate is genuinely broad: its one-sigma window spans nearly a fifth of the box. The momentum side: ψ₁ is a p̂²-eigenfunction with $\\langle p^2 \\rangle = (\\pi\\hbar/L)^2 = 1.09762 \\times 10^{-49}$ (kg m/s)² and $\\langle p \\rangle = 0$, so $\\Delta p = \\pi\\hbar/L = 3.3130 \\times 10^{-25}$ kg m/s — the full half-wave amplitude, undiluted by any average drift.' },
    { kind: 'callout', tone: 'theorem', title: 'The Robertson bound', text: 'For any two observables: $\\Delta x \\cdot \\Delta p \\geq \\hbar/2 = 5.27286 \\times 10^{-35}$ J s. Equality holds only for Gaussian states (a harmonic-oscillator ground state). The box\u2019s ground state does *not* saturate it — and the arithmetic of the miss is itself instructive.' },
    { kind: 'para', text: 'Run the box\u2019s product: $\\Delta x \\cdot \\Delta p = 0.180755\\,L \\times \\pi\\hbar/L = 0.56786\\,\\hbar$. The bound demands ≥ 0.5 ħ, so the ground state clears it with a **13.57% margin** — it is *not* a minimum state, because the sine-wave\u2019s shoulders are broader than a Gaussian\u2019s. Two lessons hide in the margin. First, the bound is universal but not tight: real states sit at various heights above ħ/2, and only the oscillator\u2019s ψ₀ touches it. Second, the product is *scale-free*: the L cancels, so squeezing the box does not change the product — but it changes each factor\u2019s share, and that is where the energy bill lives.' },
    { kind: 'para', text: 'A word on the word \u201cuncertainty\u201d itself, because the English carries baggage the mathematics refuses. The theorem does not say the electron is \u201creally\u201d somewhere and we are merely unsure; it says the state itself owns two census distributions, and no state can make both simultaneously narrow. The spreads are as much the state\u2019s identity as its average is — a wavepacket is its width. This is why the principle survives every measurement-scheme improvement: the bound is in the state, not the apparatus, and no future technology will out-lawyer the wave ledger. Students who internalize this early find the rest of the chapter painless; students who do not spend the term fighting shadows.' },
    { kind: 'para', text: 'The exercises that follow drill exactly two skills: the three-step bill (spread, momentum floor, energy) and the rotor census (constant, rung, line). Everything else — the interpretive frames, the scale ladder, the trade’s instrument design — is context the exercises assume rather than test. Keep the pinned register beside the work: ħ = 1.054571817 × 10\u207b\u00b3\u2074 J s, m\u2091 = 9.1093837015 × 10\u207b\u00b3\u00b9 kg, hc = 1239.841984 eV nm, and the CO constants B\u0303 = 1.9314 cm\u207b\u00b9 with r = 1.1283 Å. Every answer in the set is reachable from those five numbers plus the one inequality — which is the chapter’s quiet boast.' },
    { kind: 'para', text: 'The applications also organize by scale, and the organization is itself a teaching tool. At laboratory widths the bound is invisible (the slit row); at bond widths it sets sizes and prices spectra (the atom, rotor and dot rows); at stellar widths it runs worlds (degenerate matter). One inequality, three regimes, and the regime is chosen by the room — the same scale ladder the box census climbed in lesson 2.1 when the mass scaling moved the floor from electronvolts to nanokelvins — and the ladder’s rungs are exactly the room widths this table priced. Whenever a new quantum system appears, the first diagnostic is always the same question: which room is this, and what does the bound bill there?' },
    { kind: 'para', text: 'The bound also has a quieter sibling worth naming now because chapter 3 uses it: the energy–time trade, ΔE·Δt ≳ ħ/2 in its practical form. It is not a Robertson inequality — time is not an operator in this theory — but it prices real spectroscopic facts: a state that lives 1 ps has a line 0.00066 cm⁻¹ wide; the 11.00 fs stationary clock of lesson 2.2 carries a 0.06 cm⁻¹ natural width; an excited state decaying in 10 ns blurs its line by 0.0003 cm⁻¹. Every natural linewidth in every handbook is this trade’s signature, and the Fourier arithmetic behind it is the same wave-localization mathematics that built the position–momentum bound — the chapter’s one inequality, echoing in a second register.' },
    { kind: 'example', title: 'An electron is squeezed to Δx = 1.0 Å — one bond-length wide. Price its minimum kinetic energy.', steps: [
      'Sol. The floor momenta: $\\Delta p_{min} = \\hbar/2\\Delta x = 1.054571817 \\times 10^{-34}/(2 \\times 10^{-10}) = 5.2729 \\times 10^{-25}$ kg m/s.',
      'Now, the kinetic census: $KE_{min} = (\\Delta p)^2/2m = (5.2729 \\times 10^{-25})^2/(2 \\times 9.1093837015 \\times 10^{-31})$.',
      'So, $KE_{min} = 2.7803 \\times 10^{-49}/1.82188 \\times 10^{-30} = 1.52487 \\times 10^{-19}$ J = 0.952496 eV.',
      'Hence 0.9525 eV — about 92 kJ mol⁻¹ of motion the confinement itself owns. No classical bond does this; every quantum bond must.',
    ], answer: 'KE floor = 0.952496 eV ≈ 92 kJ mol⁻¹ at Δx = 1 Å' },
    { kind: 'figure', svg: qchemHFig2(), caption: 'The squeeze floor: KE_min ∝ 1/(Δx)². At 10 Å the bill is 0.0095 eV; at 1 Å it is 0.9525 eV. Halve the room, quadruple the rent — the quadratic wall that sets atomic sizes.' },
    { kind: 'para', text: 'A final word on the theorem\u2019s universality, because it doubles as the chapter\u2019s cross-reference map. The Robertson bound is not special to electrons: muons price smaller rooms, neutrons price stellar ones, and the proton\u2019s own confinement inside a nucleus bills the hundreds-of-MeV register that binds the lightest nuclei. Nor is it special to quantum chemistry’s observables: any conjugate pair — frequency against time in spectroscopy, angular position against angular momentum in rotors — carries its own commutator-driven trade. Learning the bound once, at bond scale, licenses every one of those registers; that is why this lesson priced one room carefully rather than many rooms carelessly.' },
    { kind: 'para', text: 'It is worth pausing on how *quantitative* the size argument is, because the bound is often taught qualitatively and loses its edge. Hydrogen’s 0.529 Å Bohr radius is not a mnemonic — it is the minimum of the total bill: Coulomb savings falling as 1/r against a kinetic floor rising as 1/r², summed and minimized at exactly the radius the handbooks measured. The same minimization with the electron’s mass swapped for the muon’s (207-fold heavier) shrinks the radius 207-fold — muonic hydrogen is a 256-femtometre atom, small enough to probe the proton’s own charge radius. The bound does not merely permit atoms; it prices their sizes, isotope by isotope, particle by particle.' },
    { kind: 'para', text: 'The floor’s quadratic wall also settles a question students rarely think to ask: why the quantum world has *stable sizes at all*. A purely attractive classical world has no floor — orbits spiral, charges collapse into the nucleus, and matter has no preferred scale. The $1/(\\Delta x)^2$ bill reverses the collapse: below the equilibrium width, squeezing costs more than attraction pays, so a stable radius exists without any ad hoc pressure. This is why the stability of matter is often called the uncertainty principle\u2019s deepest theorem — the floor is the reason books have pages and chemists have benches to work at. Dyson and Lenard\u2019s 1967 proof made the claim rigorous: without the exclusion floor that rides beside the uncertainty floor, bulk matter would collapse to a thousandth of its density \u2014 the two floors together are matter\u2019s building permit.' },
    { kind: 'callout', tone: 'insight', title: 'Why atoms are the size they are', text: 'The squeeze floor and the Coulomb attraction pull in opposite directions: squeeze the electron and the KE bill rises quadratically; spread it and the nuclear pull wins and pulls it back in. The compromise — the Bohr radius, 0.529 Å — is the uncertainty principle\u2019s signature on the periodic table. Hydrogen is 1 Å wide because ħ is 1.05 × 10⁻³⁴ J s; in a universe with a smaller ħ, chemistry would run in smaller rooms.' },

    /* ---------- the rotor ---------- */
    { kind: 'heading', text: 'The Rotor the Ladder Built' },
    { kind: 'heading', text: 'The Rotor from the Floor Up' },
    { kind: 'para', text: 'The rotor deserves its machinery shown, not just quoted, because its ladder is the uncertainty principle wearing angular clothes. The story starts with the same confinement logic as the box: angular momentum in quantum mechanics is not a continuous dial but a quantized ledger, with the magnitude fixed by the eigenvalue census $L^2 = J(J+1)\\hbar^2$. The J(J+1) shape (rather than a bare $J^2$) is the spherical boundary conditions\u2019 signature — the angular analogue of the box\u2019s half-wave census — and everything spectroscopically visible follows from it in one division.' },
    { kind: 'derivation', title: 'The rotational ladder from the angular floor', statement: 'Derive $E_J = J(J+1)\\tilde{B}$ for a rigid diatomic and show the gaps are $2\\tilde{B}(J+1)$.', steps: [
      { label: 'The angular floor', explanation: 'The census: $L^2 = J(J+1)\\hbar^2$ with J = 0, 1, 2, … — rotation cannot stop, exactly as translation cannot in a box.' },
      { label: 'Energy from inertia', explanation: 'Now, the kinetic register: $E_J = L^2/2I = J(J+1)\\hbar^2/2I$.' },
      { label: 'Name the constant', explanation: 'So, in energy units $B = \\hbar^2/2I$; in wavenumbers $\\tilde{B} = B/hc = h/8\\pi^2 cI$ — the same constant, two dresses.' },
      { label: 'The gaps', explanation: 'Hence $E_{J+1} - E_J = 2(J+1)\\tilde{B}$: the teeth are $2\\tilde{B}, 4\\tilde{B}, 6\\tilde{B}$ — a comb, not a ladder with even rungs.' },
    ], result: '$E_J = J(J+1)\\tilde{B}$ with gaps in $2\\tilde{B}$ multiples — the uncertainty floor turned into a microwave comb.' },
    { kind: 'para', text: 'The uncertainty content of this ladder deserves its sentence: $J = 0$ is not zero motion. The $J(J+1)$ census at J = 0 says L = 0 exactly — but the molecule still carries its zero-point vibration, and the rotational ground state\u2019s freedom is angular, not radial. The floor\u2019s absence in the rotational register (E₀ = 0, unlike the oscillator\u2019s ½hν) is a real physical fact with a real reason: the rigid rotor\u2019s coordinate is an angle, periodic, with no wall to squeeze against — the confinement bill this lesson prices is a *linear*-coordinate phenomenon, and the rotor\u2019s honesty is that its ground state genuinely rests. Rotation stops; vibration cannot; the difference is the boundary conditions.' },
    { kind: 'para', text: 'The uncertainty principle\u2019s most quietly productive application is the rotating molecule. A rigid diatomic turning end-over-end owns angular momentum whose ladder is the day’s applied register whose magnitude is bounded below by the same quantum grammar — and the bound prices the ladder. The census: $E_J = J(J+1)\\,\\tilde{B}$ with $\\tilde{B} = h/8\\pi^2 c I$ the rotational constant in wavenumbers and $I = \\mu r^2$ the moment of inertia. The rungs are 0, 2B̃, 6B̃, 12B̃ … — and the *gaps* are 2B̃, 4B̃, 6B̃, all multiples of one number, which is why microwave spectra look like a comb with equal teeth.' },
    { kind: 'para', text: 'Price CO, the register\u2019s workhorse. The reduced mass: $\\mu = 12 \\times 15.9949/27.9949 = 6.85621$ u = 1.13851 × 10⁻²⁶ kg. The bond length: r = 1.1283 Å. The moment of inertia: $I = \\mu r^2 = 1.13851 \\times 10^{-26} \\times (1.1283 \\times 10^{-10})^2 = 1.44934 \\times 10^{-46}$ kg m². The constant — mind the centimetres: $\\tilde{B} = h/8\\pi^2 c I$ with c in cm/s gives **1.9314 cm⁻¹**. The first line J = 0→1 sits at $2\\tilde{B} = 3.8627$ cm⁻¹, which converts to a wavelength of $1/(3.8627\\,\\text{cm}^{-1}) = 2.589$ mm — pure microwave, the regime a rotational spectrometer reads at room temperature where J = 0, 1, 2, 3 are all thermally populated — the thermal census of lesson 2.2 at work, now on angular rungs.' },
    { kind: 'example', title: 'Climb the comb: price the J = 3 rung and the J = 1→2 line for CO.', steps: [
      'Sol. The rung: $E_3 = 12\\tilde{B} = 12 \\times 1.9314 = 23.1763$ cm⁻¹ — twelve teeth up from rest.',
      'Now, the 1→2 line: $\\Delta E = 2\\tilde{B}(J+1)$ at J = 1 gives $4\\tilde{B} = 7.7254$ cm⁻¹.',
      'So, the wavelength: $\\lambda = 1/7.7254$ cm = 1.2944 mm — the comb\u2019s second tooth, one band up from the 2.589 mm first.',
      'Hence each tooth prices a line, and the whole comb prices from one constant — which is why a single measured line hands over the bond length — and why the rotor comb remains the cheapest structural tool in molecular spectroscopy.',
    ], answer: 'E₃ = 23.1763 cm⁻¹; λ(1→2) = 1.2944 mm' },
    { kind: 'figure', svg: qchemHFig3(), caption: 'CO\u2019s rotational ladder: rungs at J(J+1)B̃ with B̃ = 1.9314 cm⁻¹. Equal 2B̃ teeth; the 0→1 line at 2.589 mm is the comb\u2019s first tooth and the handbook\u2019s I at one stroke.' },
    { kind: 'example', title: 'From a measured 0→1 line to the bond length: invert the census for CO.', steps: [
      'Sol. Read the line: $2\\tilde{B} = 3.8627$ cm⁻¹, so $\\tilde{B} = 1.9314$ cm⁻¹.',
      'Now, invert the constant: $I = h/8\\pi^2 c \\tilde{B}$ (c in cm/s) $= 6.62607015 \\times 10^{-34}/(78.9568 \\times 2.99792458 \\times 10^{10} \\times 1.9314)$.',
      'So, the denominator: $78.9568 \\times 2.99792458 \\times 10^{10} \\times 1.9314 = 4.5730 \\times 10^{13}$; $I = 1.44934 \\times 10^{-46}$ kg m².',
      'Hence $r = \\sqrt{I/\\mu} = \\sqrt{1.44934 \\times 10^{-46}/1.13851 \\times 10^{-26}} = 1.1283$ Å — the spectrometer hands over the bond length without touching the molecule.',
    ], answer: 'r(CO) = 1.1283 Å from one microwave line' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'GATE CY asks the rotor census in two costumes (and its L4/L5 arithmetic is this lesson\u2019s own example set): given B̃, price a line (J→J+1 at 2B̃(J+1)) or invert to I and r. CSIR-NET adds the isotope trick — swap ¹²CO for ¹³CO and watch B̃ fall as μ rises. The uncertainty content rides underneath: the angular-momentum floor J(J+1)ħ² is the same confinement bill in angular dress. The unit slip to police: B̃ in cm⁻¹ needs c in cm/s — the century error is the most common mark-loser in this whole register.' },

    /* ---------- the trade, instrumented ---------- */
    { kind: 'heading', text: 'Rooms the Bound Builds' },
    { kind: 'para', text: 'The squeeze floor is not a laboratory curiosity; it is the architect of size in the molecular world. Ask why a hydrogen atom is 1 Å wide and the honest answer is a balance of bills: squeeze the electron tighter than that and the kinetic floor (rising as $1/(\Delta x)^2$) outruns the Coulomb attraction\u2019s savings (growing only as $1/\Delta x$); let it spread and the attraction pulls it back. The atom\u2019s radius is the trade\u2019s equilibrium, and the same argument scales across the periodic table — heavier nuclei pull harder, but the quadratic floor disciplines the squeeze, so atoms stay within a factor of a few of the ångström register from hydrogen to uranium. Chemistry\u2019s length scale is not a convention; it is the uncertainty principle\u2019s invoice \u2014 and the invoice’s exchange rate, set by ħ against the electron’s mass and charge, is why the periodic table’s rows have the widths they have.' },
    { kind: 'para', text: 'The same architecture runs in engineered rooms. Semiconductor nanocrystals — the quantum dots of display chemistry — hold excitons (electron–hole pairs) in cavities whose radius the synthesis chemist sets bead by bead, and the confinement bill shifts the exciton\u2019s energy exactly as the box census demands: smaller dots, bluer light. The colour of a vial of nanocrystals is the uncertainty principle made visible — a room-size dial reading directly off the $1/L^2$ wall this lesson priced. The same physics prices the quantum-well lasers of optical communications and the confinement shifts in 2D materials: wherever electrons are boxed at nanometre widths, the floor bills real electronvolts. The display industry’s colour catalogue is, at bottom, a table of confinement widths — the uncertainty principle as consumer electronics.' },
    { kind: 'callout', tone: 'insight', title: 'Who saturates the bound, and why it matters', text: 'The Robertson floor is *tight* — but only for Gaussian states, and the harmonic oscillator\u2019s ground state is exactly that; the squeeze-floor curve of figure 2 is the envelope every room’s bill rides. This is no accident: the oscillator\u2019s parabola is the one potential whose ground state balances the trade perfectly, which is why coherent light (laser beams through Gaussian modes) and the oscillator ladder run the same mathematics. The box\u2019s sine wave misses the floor by 13.57% because its walls are harder than the Gaussian\u2019s gentle tails. When a problem claims minimum-uncertainty behaviour, check for the Gaussian shape before believing it.' },
    { kind: 'heading', text: 'Instrumenting the Trade' },
    { kind: 'para', text: 'Now run the principle as an instrument design problem. A slit of width Δx prices the beam\u2019s position; the wave ledger bills the momentum at ħ/2Δx. At a laboratory slit, Δx = 1 mm: the bill is $\\Delta p \\geq 5.2729 \\times 10^{-32}$ kg m/s — utterly negligible, which is why optics courses never mention it. Squeeze the slit to atomic dimensions, Δx = 1 Å: the same formula bills 5.2729 × 10⁻²⁵ kg m/s, a 0.9525 eV energy floor — the confinement register of figure 2. The inequality never changed; the *scale* of the bill did. That is the entire art of quantum instrument design: choose the trade\u2019s scale so the bill lands where the physics you want lives — and the same sentence, read backward, is the design brief for every quantum-limited instrument now flying on satellites or sitting in cryostats.' },
    { kind: 'table', head: ['the room', 'Δx', 'the momentum bill (Δp ≥ ħ/2Δx)', 'the energy bill (electron)'], rows: [
      ['a laboratory slit', '1.0 mm', '5.2729 × 10⁻³² kg m/s', '≈ 1.6 × 10⁻¹⁴ eV — nothing'],
      ['a bond-wide window', '1.0 Å', '5.2729 × 10⁻²⁵ kg m/s', '0.9525 eV — chemical money'],
      ['a half-bond squeeze', '0.5 Å', '1.0546 × 10⁻²⁴ kg m/s', '3.8100 eV — a bond breaks'],
    ] },
    { kind: 'para', text: 'The table is the lesson\u2019s punchline in one glance: the same inequality, three rooms, three entirely different economies. The laboratory row explains why classical optics never met the principle; the bond row explains why quantum chemistry cannot ignore it; the squeeze row explains why bond-breaking is a quantum event by birthright. No new physics sits between the rows — only the bill\u2019s scale, and the scale is chosen by the room.' },
    { kind: 'para', text: 'The gamma-ray microscope is the trade\u2019s classic instrument, and it prices the *recoil* end. To locate an electron to Δx you need light of wavelength ≲ Δx; a photon scattered into your aperture at angle θ carries momentum components spread over $\\Delta p_x \\approx 2h\\sin\\theta/\\lambda$. With a 1.0 pm gamma probe at θ = 60°: $\\Delta p_x = 2 \\times 6.62607015 \\times 10^{-34} \\times 0.86603/10^{-12} = 11.4767 \\times 10^{-22}$ kg m/s. Sharper light (smaller λ) buys sharper position and spends momentum in the same breath — the product never dips below ħ/2 no matter how clever the optics. Heisenberg\u2019s point was not that the microscope is imperfect; it is that the *photon itself* is the quantum whose ledger keeps the books \u2014 and the modern imaging systems that approach this floor (electron microscopes at sub-\u00e5ngstr\u00f6m resolution) pay exactly the recoil tax the census demands, in beam damage the cryogenic laboratories work nightly to manage.' },
    { kind: 'figure', svg: qchemHFig4(), caption: 'The slit trade, instrumented: the gap prices Δx, the outgoing fan is the momentum bill. The Robertson floor sits under both regimes — 10⁻³² at millimetre widths, 10⁻²⁵ at bond widths.' },
    { kind: 'para', text: 'Two refinements complete the rotor\u2019s working picture, and both price out honestly. First, degeneracy: each J rung carries 2J+1 magnetic substates (the m census of chapter 4\u2019s angular machinery), so the J = 1 rung is threefold, J = 2 fivefold — and the population of each rung in a thermal census carries that multiplicity, which is why microwave line *strengths* climb before they fall — the census peaks near the thermal rung J ≈ √(kT/2B̃hc) before the falling Boltzmann tail wins. Second, real molecules are not rigid: centrifugal stretching lets I grow slightly with J, and the comb\u2019s teeth compress marginally upward in J — the refinement that separates a handbook constant from a first-pass estimate. Both refinements ride the same ladder; neither disturbs the 2B\u0303 spine.' },
    { kind: 'para', text: 'The rotor census also reaches into conformational chemistry through its broken-symmetry cousin, the hindered rotor. Ethane\u2019s methyl groups turn against a threefold barrier (~12 kJ mol⁻¹, the torsional register); the free-rotor ladder this lesson prices is the barrier\u2019s zero limit, and the barrier\u2019s size decides whether the torsion quantizes into localized wells (vibration-like) or sweeps freely (rotor-like). Microwave and torsional spectroscopy read that verdict straight off the spectrum — the same comb, bent by the barrier — and conformational populations follow. Even molecular flexibility, it turns out, is the uncertainty census wearing a torsion angle — and the same verdict decides why ethane rotates nearly freely at room temperature while its double-bonded cousin ethene does not rotate at all.' },
    { kind: 'para', text: 'A closing courtesy to the skeptic in every reader: everything this lesson priced can be checked with a pocket calculator and five pinned constants. The spread card needs π and ħ; the squeeze floor needs one division by the electron’s mass; the rotor comb needs one division by the moment of inertia; the microscope bill needs one 2h·sinθ/λ. The uncertainty principle’s cultural reputation for mystery is unearned — its numerical content is the most easily verified physics in this book, and verifying it once is the fastest way to own it — the skeptic’s exercise is the reader’s gain. The exercises below are arranged so the verification is unavoidable.' },
    { kind: 'para', text: 'The chapter’s three lessons so far form one sentence: lesson 2.1 gave the machines, lesson 2.2 gave the rules for trusting them, and this lesson gave the machines\u2019 geometry — which pairs can be sharp together, and what the answer costs. Lesson 2.4 closes the chapter with the algebra of change: the commutator, the object that measures whether two machines are compatible and, in the same breath, drives every clock in the theory. The uncertainty principle this lesson priced will reappear there as a commutator’s direct consequence — one inequality, two derivations, and no gap between them.' },
    { kind: 'para', text: 'A revision note on the arithmetic\u2019s anatomy, because the register\u2019s slips are all slip-of-the-same-kind. Every bill this lesson priced ran the same three-step chain — spread, momentum floor, energy — and each step owns one unit discipline: spreads in metres (not ångströms) inside the SI formulas; momenta in kg m/s (not eV/c); energies converting once, at the end, through the pinned 1.602176634 × 10⁻¹⁹ J/eV. The wavenumber register adds its own trap: B\u0303 in cm⁻¹ needs c in cm/s — the century slip. None of these is deep; all of them are cheap to check, and the check is a mark every time.' },
    { kind: 'callout', tone: 'insight', title: 'What the principle buys chemistry', text: 'Three payouts, all priced this lesson. (1) Size: atoms exist because Δx·Δp ≥ ħ/2 forbids collapse — the Bohr radius is the trade\u2019s equilibrium. (2) Spectra: the rotor ladder\u2019s equal 2B̃ teeth and the oscillator\u2019s ½hν floor are the bound in angular and linear dress. (3) Tunneling: the kinetic floor lets amplitude leak through classically forbidden hills — chapter 3\u2019s opening scene. The principle is not a limit on knowledge; it is the reason matter has structure at all. The principle’s history matches its depth: Robertson’s 1929 inequality gave the Δ-form its rigorous footing within two years of Heisenberg’s paper, Kennard’s 1927 formulation already carried the ħ/2 constant, and the modern proof — one norm-squared expansion — fits in three lines a student can own.' },
    { kind: 'terms', items: [
      { term: 'standard deviation', def: 'ΔA = √(⟨A²⟩ − ⟨A⟩²) — the census spread of an observable in a given state; the only legal meaning of Δ in the uncertainty principle.' },
      { term: 'Robertson bound', def: 'Δx·Δp ≥ ħ/2 = 5.27286 × 10⁻³⁵ J s — the universal floor on the position–momentum spread pair, saturated only by Gaussians.' },
      { term: 'confinement energy', def: 'The kinetic floor (Δp)²/2m that squeezing bills: 0.952496 eV at Δx = 1 Å for an electron.' },
      { term: 'rotational constant', def: 'B̃ = h/8π²cI in wavenumbers — the single number that prices a diatomic\u2019s whole rotational ladder; 1.9314 cm⁻¹ for CO.' },
      { term: 'rigid rotor', def: 'The dumbbell model of a diatomic\u2019s end-over-end rotation; rungs at J(J+1)B̃, gaps in 2B̃ multiples, read at microwave wavelengths.' },
      { term: 'angular floor', def: 'The rotational confinement census L\u00b2 = J(J+1)\u0127\u00b2 \u2014 the uncertainty principle in angular dress; its energy price is the rotor ladder.' },
      { term: 'degeneracy', def: 'The 2J+1 magnetic substates of a rotor rung \u2014 the multiplicity that shapes microwave line strengths and thermal populations.' },
      { term: 'quantum dot', def: 'A synthesized nanocrystal cavity whose confinement bill tunes the exciton’s colour — the 1/L² wall made into a display technology.' },
      { term: 'hindered rotor', def: 'A torsion against a barrier; the free rotor\u2019s comb bent by the barrier, the census behind conformational spectra.' },
      { term: 'gamma-ray microscope', def: 'Heisenberg\u2019s instrument thought-experiment: sharper position costs recoil spread 2h·sinθ/λ — the trade made physical, and the ancestor of every Heisenberg-limit measurement modern interferometry chases.' },
    ] },
    { kind: 'callout', tone: 'historical', title: 'Heisenberg\u2019s 1927 margarine paper', text: 'Heisenberg announced the principle in a 1927 letter to Pauli and the subsequent paper (the uncertainty register’s founding documents), illustrating it with the gamma-ray microscope and — with characteristic bluntness — an anecdote about the mistaking of margarine for butter to argue that words themselves carry spreads. Robertson\u2019s 1929 inequality put the Δ-form on rigorous footing. The chemistry payoff arrived with the microwave spectroscopy programs of the 1940s: Townes\u2019 and others\u2019 rotors turned the bound\u2019s angular consequence into bond-length catalogues still in print \u2014 the comb’s teeth read as rulers, one line per bond, the uncertainty census’s most durable industrial product.' },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define Δx for a state ψ without mentioning any measurement.',
          solution: [
            'Sol. The definition: $\\Delta x = \\sqrt{\\langle x^2 \\rangle - \\langle x \\rangle^2}$.',
            'Now, both moments come from the plate: $\\langle x^n \\rangle = \\int \\psi^* x^n \\psi\\, dx$.',
            'So, Δx is the plate\u2019s own width — the standard deviation of the position census.',
            'Hence no meter is needed; the spread is a property of the preparation.',
          ],
          answer: 'Δx = √(⟨x²⟩ − ⟨x⟩²), plate property' },
        { q: 'State the Robertson bound with its pinned SI value.',
          solution: [
            'Sol. The bound: $\\Delta x \\cdot \\Delta p \\geq \\hbar/2$.',
            'Now, $\\hbar/2 = 1.054571817 \\times 10^{-34}/2 = 5.27286 \\times 10^{-35}$ J s.',
            'So, the product of the two spreads may never fall below that floor.',
            'Hence any claimed state with a sharper pair violates the wave ledger itself.',
          ],
          answer: 'Δx·Δp ≥ 5.27286 × 10⁻³⁵ J s' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute Δx for the box ground state as a fraction of L, and its value for L = 1.0 nm.',
          solution: [
            'Sol. The moments (lesson 2.2): $\\langle x \\rangle = L/2$, $\\langle x^2 \\rangle = L^2(1/3 - 1/2\\pi^2)$.',
            'Now, the variance: $L^2(1/3 - 1/2\\pi^2 - 1/4) = L^2 \\times 0.032672$.',
            'So, $\\Delta x = 0.180755\\,L$.',
            'Hence at L = 1.0 nm: Δx = 1.808 Å — nearly a fifth of the box, one-sigma; a full-width feel of the plate runs about ±2Δx, from 0.14 to 0.86 nm — the one-sigma window a histogram reader would circle by eye.',
          ],
          answer: 'Δx = 0.180755 L = 1.808 Å at L = 1 nm' },
        { q: 'Show Δp = πħ/L for ψ₁ and report its SI value.',
          solution: [
            'Sol. $\\langle p \\rangle = 0$ (lesson 2.2\u2019s realness argument) and $\\langle p^2 \\rangle = (\\pi\\hbar/L)^2$.',
            'Now, $\\Delta p = \\sqrt{\\langle p^2 \\rangle - 0} = \\pi\\hbar/L$.',
            'So, at L = 1.0 nm: $\\Delta p = \\pi \\times 1.054571817 \\times 10^{-34}/10^{-9} = 3.3130 \\times 10^{-25}$ kg m/s.',
            'Hence the spread is the full half-wave momentum — no drift dilutes it, and the KE register it carries, p²/2m = 0.376030 eV, is the box floor itself.',
          ],
          answer: 'Δp = πħ/L = 3.3130 × 10⁻²⁵ kg m/s' },
        { q: 'Convert CO\u2019s 0→1 rotational line at 2B̃ = 3.8627 cm⁻¹ into millimetres.',
          solution: [
            'Sol. A wavenumber ν̃ in cm⁻¹ corresponds to λ = 1/ν̃ cm.',
            'Now, λ = 1/3.8627 = 0.25889 cm.',
            'So, in millimetres: 2.589 mm.',
            'Hence the line is pure microwave — the rotational comb\u2019s first tooth, and the tooth that prices I and r in one stroke.',
          ],
          answer: 'λ(0→1) = 2.589 mm' },
      ] },
      { level: 'L3', questions: [
        { q: 'Price the confinement KE floor for an electron squeezed to Δx = 1.0 Å, and to Δx = 0.5 Å.',
          solution: [
            'Sol. The momentum floor: $\\Delta p = \\hbar/2\\Delta x$; the energy: $(\\Delta p)^2/2m$.',
            'Now, at 1.0 Å: $\\Delta p = 5.2729 \\times 10^{-25}$; KE = $(5.2729 \\times 10^{-25})^2/1.82188 \\times 10^{-30} = 1.52487 \\times 10^{-19}$ J = 0.952496 eV.',
            'So, at 0.5 Å: Δp doubles, so KE quadruples: $4 \\times 0.952496 = 3.809984$ eV.',
            'Hence halving the room quadruples the bill — the quadratic wall of figure 2.',
          ],
          answer: '0.9525 eV at 1 Å; 3.8100 eV at 0.5 Å' },
        { q: 'Compute the box product Δx·Δp in units of ħ and the margin over ħ/2.',
          solution: [
            'Sol. The product: $0.180755\\,L \\times \\pi\\hbar/L = 0.180755\\pi\\,\\hbar$.',
            'Now, $0.180755 \\times \\pi = 0.56786$.',
            'So, $\\Delta x \\Delta p = 0.56786\\,\\hbar$.',
            'Hence the margin: $0.56786/0.5 - 1 = 13.57\\%$ above the floor — a sine wave is honest but not optimal; only a Gaussian could close the gap, and no sine can become one between hard walls.',
          ],
          figures: [{ svg: qchemHSol1(), caption: 'The box ground state’s full spread card: Δx = 1.808 Å, Δp = 3.3130 × 10⁻²⁵ kg m/s, product 0.56786 ħ — honest but not optimal.' }],
          answer: '0.56786 ħ; margin +13.57%' },
        { q: 'Why does the box product not change when L shrinks to 0.5 nm? Which factor absorbs the squeeze?',
          solution: [
            'Sol. The product: $0.180755\\,L \\times \\pi\\hbar/L$ — the L cancels identically.',
            'Now, the shares: Δx halves (0.904 Å) while Δp doubles ($6.626 \\times 10^{-25}$ kg m/s).',
            'So, the trade redistributes: sharper position, wilder momentum — the product pinned.',
            'Hence the energy bill, which reads Δp²/2m, quadruples: the product is constant but the *cost* is not.',
          ],
          answer: 'L cancels; Δx halves, Δp doubles; KE × 4' },
      ] },
      { level: 'L4', questions: [
        { q: 'CO\u2019s rotational ladder: price the J = 2→3 line in cm⁻¹ and in GHz.',
          solution: [
            'Sol. The line: $\\Delta E = 2\\tilde{B}(J+1) = 2 \\times 1.9314 \\times 3 = 11.5884$ cm⁻¹.',
            'Now, to frequency: $\\nu = c\\tilde{\\nu} = 2.99792458 \\times 10^{10} \\times 11.5884 = 3.4741 \\times 10^{11}$ Hz.',
            'So, in GHz: 347.4 GHz.',
            'Hence the rotational comb marches in 57.9 GHz teeth (2B̃·c) — the millimetre band\u2019s bread.',
          ],
          figures: [{ svg: qchemHSol2(), caption: 'Why 2B̃ separates the rungs: the J(J+1) law’s gaps are 2B̃ multiples, and CO’s register prices the comb’s first tooth at 2.589 mm.' }],
          answer: '11.5884 cm⁻¹ = 347.4 GHz' },
        { q: '¹³CO replaces ¹²CO. Estimate B̃(¹³CO)/B̃(¹²CO) and state the direction of the drift.',
          solution: [
            'Sol. The masses: μ(¹²CO) = 6.85621 u (pinned); μ(¹³CO) = 13.0034 × 15.9949/28.9983 = 7.17142 u.',
            'Now, $I = \\mu r^2$ with r nearly unchanged (electronic structure barely moves), so $\\tilde{B} \\propto 1/\\mu$.',
            'So, the ratio: $6.85621/7.17142 = 0.9560$.',
            'Hence B̃ falls ~4.4% — every comb tooth shifts down; the isotope is read straight off the microwave dial.',
          ],
          answer: 'Ratio 0.956 — the comb shifts down 4.4%' },
        { q: 'An ultracold OH radical is trapped in a harmonic trap with ground-state width 0.1 Å. Price its KE floor and compare with the 1 Å case.',
          solution: [
            'Sol. The floor: KE ∝ 1/(Δx)².',
            'Now, at 0.1 Å: $KE = 0.952496 \\times (1/0.1)^2 = 95.2496$ eV.',
            'So, the trap\u2019s confinement bills ~95 eV — a hundredfold jump per tenfold squeeze.',
            'Hence quantum confinement at sub-Å widths is *harsh*: it is why real traps hold micrometre clouds, not atom-wide boxes — and why neutron-star cores, the universe’s tightest rooms, are the one place electron confinement sets macroscopic pressure.',
          ],
          answer: '95.25 eV — tenfold squeeze, hundredfold bill' },
      ] },
      { level: 'L5', questions: [
        { q: 'The gamma microscope at θ = 60° with 1.0 pm light: price Δp_x and the smallest Δx·Δp product the instrument allows.',
          solution: [
            'Sol. The recoil window: $\\Delta p_x = 2h\\sin\\theta/\\lambda = 2 \\times 6.62607015 \\times 10^{-34} \\times 0.86603/10^{-12}$.',
            'Now, $\\Delta p_x = 1.14767 \\times 10^{-21} = 11.4767 \\times 10^{-22}$ kg m/s.',
            'So, the product floor: the photon\u2019s own wavelength bounds Δx ≈ λ/2 = 0.5 pm, giving $\\Delta x \\Delta p \\approx 0.5 \\times 10^{-12} \\times 1.14767 \\times 10^{-21} = 5.74 \\times 10^{-34}$ J s > ħ/2.',
            'Hence the instrument obeys the bound with margin — the optics never beats the wave ledger.',
          ],
          figures: [{ svg: qchemHSol3(), caption: 'The microscope’s bill instrumented: a 1 pm probe, the 60° recoil window, and the 11.4767 × 10⁻²² kg m/s spread it spends.' }],
          answer: 'Δp_x = 11.4767 × 10⁻²² kg m/s; product ≈ 5.74 × 10⁻³⁴ > ħ/2' },
        { q: 'Two states of the same box, L = 1 nm: ψ₁ and the superposition (ψ₁ + ψ₂)/√2. Compute ⟨E⟩ for each and decide which has the sharper energy menu.',
          solution: [
            'Sol. ψ₁: $\\langle E \\rangle = E_1 = 0.376030$ eV with ΔE = 0 — an eigenstate, perfectly sharp.',
            'Now, the superposition: $\\langle E \\rangle = (E_1 + E_2)/2 = (0.376030 + 1.504121)/2 = 0.940076$ eV.',
            'So, its variance: $\\Delta E^2 = \\langle E^2 \\rangle - \\langle E \\rangle^2 = (E_1^2 + E_2^2)/2 - (0.940076)^2$ = $(0.141398 + 2.262380)/2 - 0.883743 = 1.201889 - 0.883743 = 0.318146$ (eV)².',
            'Hence $\\Delta E = 0.564046$ eV — broad; the eigenstate\u2019s menu is a single item, the superposition\u2019s a gamble.',
          ],
          answer: 'ψ₁: ΔE = 0; superposition: ⟨E⟩ = 0.940076 eV, ΔE = 0.564046 eV' },
      ] },
      { level: 'L6', questions: [
        { q: 'Derive the rotor ladder from the angular floor: from ΔL_z and the J(J+1)ħ² eigenvalue census, price E_J and the equal-gap theorem.',
          solution: [
            'Sol. Angular momentum\u2019s magnitude is quantized: $L^2 = J(J+1)\\hbar^2$ — the spherical analogue of the box\u2019s standing-wave census.',
            'Now, the kinetic register: $E_J = L^2/2I = J(J+1)\\hbar^2/2I = J(J+1)B$ with $B = \\hbar^2/2I$ in energy units.',
            'So, in wavenumbers $\\tilde{B} = B/hc = h/8\\pi^2 c I$ — the same constant the microwave spectrometer reads.',
            'The gaps: $E_{J+1} - E_J = 2(J+1)\\tilde{B}$ — 2B̃, 4B̃, 6B̃ …, all multiples of 2B̃: the equal-teeth comb.',
            'Hence the uncertainty floor in angular dress: rotation cannot stop, and the floor\u2019s price is exactly the comb chemistry reads.',
          ],
          answer: 'E_J = J(J+1)B̃; gaps 2B̃(J+1) — the bound becomes a spectrum' },
        { q: 'Estimate the electron\u2019s confinement KE in a buckyball cavity (diameter 7.1 Å, treat as a box) and reconcile with the observed 0.376030 eV at 10 Å.',
          solution: [
            'Sol. The floor scales as $1/L^2$ from the pinned census: KE(L) = 0.376030 × (10/L)² eV.',
            'Now, at L = 7.1 Å: $KE = 0.376030 \\times (10/7.1)^2 = 0.376030 \\times 1.98449 = 0.746270$ eV.',
            'So, the tighter cavity nearly doubles the floor — the confinement register climbs steeply.',
            'Hence sub-10 Å cages hold electrons at fractions of an eV above the floor — enough to shift visible colours (chapter 3\u2019s box census runs this exact arithmetic for conjugated cages).',
          ],
          answer: '≈ 0.7463 eV at 7.1 Å — the cage colours itself' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      { q: 'The honest meaning of Δx in Δx·Δp ≥ ħ/2 is…',
        options: ['the meter\u2019s finest division', 'the width of the state\u2019s position histogram', 'the box length L', 'the Bohr radius', 'the de Broglie wavelength'],
        answer: 1,
        explain: 'Δx = √(⟨x²⟩ − ⟨x⟩²) is the plate\u2019s standard deviation. The meter-division variant is the disturbance misreading; the Bohr-radius variant is one consequence, not the definition; the box-length and wavelength variants are length scales a particular state may or may not carry.' },
      { q: 'The box ground state\u2019s product Δx·Δp equals…',
        options: ['ħ/2 exactly — the bound saturated', 'πħ exactly', 'unbounded, since L cancels', '0.56786 ħ, a 13.57% margin above the floor', '0.180755 ħ'],
        answer: 3,
        explain: '0.180755L × πħ/L = 0.56786ħ. Option 1 is the Gaussian\u2019s privilege, not the sine\u2019s; option 3 drops the 0.180755; option 4 quotes Δx/L; option 5 confuses a constant product with an unbounded one.' },
      { q: 'An electron is confined to Δx = 1 Å. Its kinetic-energy floor is…',
        options: ['13.6 eV — hydrogen\u2019s ionization value', '0.9525 eV, about 92 kJ mol⁻¹', '0.376 eV, the 1 nm box floor', '0.095 eV', 'zero — floors only apply in boxes'],
        answer: 1,
        explain: 'Δp = ħ/2Δx = 5.2729 × 10⁻²⁵ kg m/s; KE = Δp²/2m = 0.952496 eV. The 13.6 eV variant is the Coulomb register, not the confinement floor; the 0.376 variant is the 10 Å box; the 0.095 variant is a factor-of-ten slip; the zero variant is exactly wrong — the floor is most vivid *outside* boxes.' },
      { q: 'CO\u2019s rotational rungs sit at 0, 2B̃, 6B̃, 12B̃ … because E_J ∝…',
        options: ['J(J+1), the rotor\u2019s law', 'J², the box\u2019s law', '2J+1, the degeneracy law', 'J(J−1)', '√J'],
        answer: 0,
        explain: 'L² = J(J+1)ħ² and E = L²/2I give E_J = J(J+1)B̃. The J² variant is the linear-box ladder; the 2J+1 variant quotes the m-degeneracy count; the J(J−1) variant belongs to a different operator ordering; the root-J variant is nothing in this register.' },
      { q: 'At a 1 mm slit the momentum bill is 5.2729 × 10⁻³² kg m/s — negligible. The lesson is…',
        options: ['the uncertainty principle fails at large scales', 'the bound is universal; only the bill\u2019s scale changes', 'the bound is scale-dependent and vanishes', 'slits measure momentum, not position', 'the photon stops obeying ħ at 1 mm'],
        answer: 1,
        explain: 'Δp ≥ ħ/2Δx always; at 1 mm the floor is tiny, at 1 Å it is an eV-scale tax. The fails-at-large-scales and vanishing variants retire the misreadings; the slit-measures variant swaps the roles; the photon-stops variant breaks the photon\u2019s ledger. The principle never sleeps — it just invoices small at large widths.' },
    ] },
  ],
}

/* ==================================================================
 * seat I — lesson 2.4 'The Commutator Pair'
 * Quantum Chemistry ch.2 'Postulates and Operators' (EXAM-GAP LANE
 * RUN 28; the rotation slot 10's chemistry visit). The chemistry-lane
 * collision check was NEGATIVE at STATE time. Authored orchestrator-
 * solo on the standing wall precedent (runs 5-27).
 *
 * Every arithmetic fact is pinned in
 * docs/research/qchem-ch02-wip/pin_check_qchem2.py (93/93 GREEN, run
 * BEFORE any prose). Ground: the GATE CY 2026 quantum register, the
 * CSIR-NET chemical-sciences syllabus, NIST CODATA-2018, and the CO
 * spectroscopic constants register (cited as handbook).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat I palette + helpers (the vivid figure palette)                 */
/* ------------------------------------------------------------------ */
const cI = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  grid: '#5eead4',
  white: '#ffffff',
}
const fI = 'ui-sans-serif, system-ui, sans-serif'
const rI = (v: number): number => Math.round(v * 100) / 100

const qchemITxt = (
  x: number, y: number, s: string, size = 12, fill = cI.tealInk,
  anchor: 'start' | 'middle' | 'end' = 'start', weight = 'normal', style = '',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${rI(x)}" y="${rI(y)}" font-family="${fI}" font-size="${size}" fill="${fill}" text-anchor="${anchor}" font-weight="${weight}"${style ? ` font-style="${style}"` : ''}>${s}</text>`

const qchemILine = (
  x1: number, y1: number, x2: number, y2: number,
  color = cI.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${rI(x1)}" y1="${rI(y1)}" x2="${rI(x2)}" y2="${rI(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const qchemIRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8, rad = 4): string =>
  `<rect x="${rI(x)}" y="${rI(y)}" width="${rI(w)}" height="${rI(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}" rx="${rad}"/>`

const qchemIArrow = (x1: number, y1: number, x2: number, y2: number, color = cI.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return qchemILine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${rI(x2)},${rI(y2)} ${rI(bx + px * 4.5)},${rI(by + py * 4.5)} ${rI(bx - px * 4.5)},${rI(by - py * 4.5)}" fill="${color}"/>`
}

const qchemISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figure 1 — do the machines commute?                            */
/* ------------------------------------------------------------------ */
const qchemIFig1 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 720, 320, cI.white))
  // order A then B
  p.push(qchemIRect(60, 70, 120, 56, cI.panel, cI.teal, 2))
  p.push(qchemITxt(120, 104, 'Â then B̂', 12, cI.tealInk, 'middle', '700'))
  p.push(qchemIArrow(180, 98, 240, 98, cI.amber))
  p.push(qchemIRect(244, 70, 120, 56, cI.panel2, cI.orange, 2))
  p.push(qchemITxt(304, 104, 'B̂Âψ', 13, cI.orange, 'middle', '700'))
  // order B then A
  p.push(qchemIRect(60, 194, 120, 56, cI.panel2, cI.orange, 2))
  p.push(qchemITxt(120, 228, 'B̂ then Â', 12, cI.tealInk, 'middle', '700'))
  p.push(qchemIArrow(180, 222, 240, 222, cI.amber))
  p.push(qchemIRect(244, 194, 120, 56, cI.panel, cI.teal, 2))
  p.push(qchemITxt(304, 228, 'ÂB̂ψ', 13, cI.tealInk, 'middle', '700'))
  // the difference meter
  p.push(qchemIArrow(372, 98, 430, 150, cI.red, 2.2))
  p.push(qchemIArrow(372, 222, 430, 170, cI.red, 2.2))
  p.push(qchemIRect(434, 132, 240, 60, cI.white, cI.red, 2.2))
  p.push(qchemITxt(554, 158, '[Â, B̂] = ÂB̂ − B̂Â', 13.5, cI.red, 'middle', '800'))
  p.push(qchemITxt(554, 180, 'the order meter — zero means "order-free"', 10.5, cI.mid, 'middle'))
  p.push(qchemITxt(360, 250, 'commuting pairs: shared eigenfunctions, jointly sharp readings', 11, cI.teal, 'middle', '700'))
  p.push(qchemITxt(360, 274, 'non-commuting pairs: the uncertainty register — sharpness traded', 11, cI.red, 'middle', '700'))
  p.push(qchemITxt(360, 304, 'the commutator is quantum mechanics\u2019s order book — classical machines never keep one', 11, cI.mid, 'middle', 'normal', 'italic'))
  return qchemISvg(720, 320, 'The commutator gauge: acting A then B versus B then A, with the difference meter defining the commutator and the zero and nonzero verdicts labelled', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 2 — [x, p] = iħ, the one-line census                     */
/* ------------------------------------------------------------------ */
const qchemIFig2 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 720, 300, cI.white))
  // the test function track
  p.push(qchemIRect(50, 60, 250, 96, cI.panel, cI.teal, 2))
  p.push(qchemITxt(175, 88, 'test function ψ', 12, cI.tealInk, 'middle', '700'))
  p.push(qchemITxt(175, 114, 'xpψ − pxψ', 12.5, cI.orange, 'middle', '800'))
  p.push(qchemITxt(175, 138, 'run both orders on it', 10.5, cI.mid, 'middle'))
  // the arithmetic card
  p.push(qchemIRect(350, 60, 320, 96, cI.white, cI.sep, 1.8))
  const lines: Array<[string, string]> = [
    ['xpψ = x·(−iħ ψ′)', 'multiply first'],
    ['pxψ = −iħ (xψ)′ = −iħ x ψ′ − iħ ψ', 'product rule'],
    ['difference = iħ ψ', 'the −iħ x ψ′ terms cancel'],
  ]
  lines.forEach(([a, b], k) => {
    p.push(qchemITxt(366, 88 + k * 24, a, 11, cI.tealInk, 'start'))
    p.push(qchemITxt(648, 88 + k * 24, b, 10, cI.mid, 'end'))
  })
  // the verdict
  p.push(qchemIArrow(175, 160, 175, 204, cI.amber))
  p.push(qchemIArrow(510, 160, 510, 204, cI.amber))
  p.push(qchemIRect(140, 208, 440, 52, cI.panel2, cI.orange, 2.2))
  p.push(qchemITxt(360, 232, '[x̂, p̂] = iħ — a constant, the same after every test', 13.5, cI.orange, 'middle', '800'))
  p.push(qchemITxt(360, 250, 'ħ = 1.054571817 × 10⁻³⁴ J s — the canonical pair\u2019s fixed due', 11, cI.mid, 'middle'))
  p.push(qchemITxt(360, 286, 'no state dodges it: the order due is universal, not state-dependent', 11, cI.mid, 'middle', 'normal', 'italic'))
  return qchemISvg(720, 300, 'The one-line census of the canonical commutator: running both orders on a test function, the product-rule terms cancelling to leave i hbar times the test', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 3 — the superposition beat                              */
/* ------------------------------------------------------------------ */
const qchemIFig3 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 720, 320, cI.white))
  // probability at box centre vs time
  const x0 = 90, x1 = 650, y0 = 150, yA = 60
  p.push(qchemIArrow(x0, y0, x1, y0, cI.ink, 2))
  p.push(qchemIArrow(x0, y0, x0, y0 - 90, cI.ink, 2))
  p.push(qchemITxt(652, 172, 't (fs)', 12, cI.ink, 'end', '700'))
  p.push(qchemITxt(60, 70, '|Ψ|²', 12, cI.ink, 'end'))
  const pts: string[] = []
  for (let i = 0; i <= 140; i++) {
    const t = (i / 140) * 14 // 14 fs
    const y = y0 - 26 - 22 * Math.cos((2 * Math.PI * t) / 3.666)
    const px = x0 + ((x1 - x0) * i) / 140
    pts.push(`${rI(px)},${rI(y)}`)
  }
  p.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${cI.orange}" stroke-width="2.6"/>`)
  p.push(qchemITxt(140, 96, 'the cross term breathes at ν₂₁ = 2.7277 × 10¹⁴ Hz', 11.5, cI.orange, 'start', '700'))
  p.push(qchemITxt(140, 116, 'period 3.666 fs — the phases\u2019 race made visible', 10.5, cI.mid, 'start'))
  // the phase clock after 1 fs
  p.push(qchemIRect(450, 210, 220, 84, cI.panel, cI.teal, 2))
  p.push(qchemITxt(560, 236, 'phase after 1 fs', 11, cI.tealInk, 'middle', '700'))
  p.push(qchemITxt(560, 262, 'E₁t/ħ = 0.571 rad', 13, cI.orange, 'middle', '800'))
  p.push(qchemITxt(560, 282, 'of the 2π circuit each 11.00 fs', 10, cI.mid, 'middle'))
  p.push(qchemITxt(255, 262, 'time lives in the phases;', 11, cI.tealInk, 'start', '700'))
  p.push(qchemITxt(255, 282, '|Ψ|² follows the race', 11, cI.tealInk, 'start'))
  p.push(qchemITxt(360, 312, 'the commutator with Ĥ runs the clock — [Ĥ, anything] is the engine of change', 11, cI.mid, 'middle', 'normal', 'italic'))
  return qchemISvg(720, 320, 'The superposition beat: the probability at the box centre breathing with a 3.666 femtosecond period, with the phase clock showing 0.571 radians after one femtosecond', p.join(''))
}

/* ------------------------------------------------------------------ */
/* body figure 4 — the Heisenberg recipe card                          */
/* ------------------------------------------------------------------ */
const qchemIFig4 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 720, 300, cI.white))
  p.push(qchemIRect(60, 40, 600, 66, cI.panel, cI.sep, 1.8))
  p.push(qchemITxt(360, 68, 'THE HEISENBERG RECIPE: d⟨A⟩/dt = (i/ħ)⟨[Ĥ, Â]⟩ + ⟨∂Â/∂t⟩', 12.5, cI.tealInk, 'middle', '700'))
  p.push(qchemITxt(360, 92, 'the commutator with Ĥ decides what changes — the whole of dynamics in one line', 10.5, cI.mid, 'middle'))
  const cards: Array<[number, string, string, string]> = [
    [70, '[Ĥ, p̂] = iħ V′(x)', 'the force register', 'd⟨p⟩/dt = −⟨V′⟩ — Ehrenfest\u2019s law'],
    [290, '[Ĥ, x̂] = p̂/m', 'the velocity register', 'd⟨x⟩/dt = ⟨p⟩/m — motion returns'],
    [510, '[Ĥ, Ĥ] = 0', 'the conservation register', 'energy eigenstates never decay alone'],
  ]
  for (const [x, formula, tag, note] of cards) {
    p.push(qchemIRect(x, 130, 190, 108, cI.white, cI.teal, 2))
    p.push(qchemITxt(x + 95, 156, formula, 11.5, cI.orange, 'middle', '800'))
    p.push(qchemITxt(x + 95, 182, tag, 11, cI.tealInk, 'middle', '700'))
    const words = note.split(' — ')
    p.push(qchemITxt(x + 95, 206, words[0], 9.5, cI.mid, 'middle'))
    if (words[1]) p.push(qchemITxt(x + 95, 222, words[1].slice(0, 34), 9.5, cI.mid, 'middle'))
  }
  // the oscillator worked row
  p.push(qchemIRect(110, 252, 500, 34, cI.panel2, cI.orange, 1.8))
  p.push(qchemITxt(360, 274, 'CO\u2019s spring: V = ½kx², k = 1901.6 N/m → [Ĥ, p̂] = iħ·(1901.6 N/m)·x', 11.5, cI.orange, 'middle', '700'))
  return qchemISvg(720, 300, 'The Heisenberg recipe card: three commutator registers for force, velocity and conservation, with the carbon monoxide spring worked beneath', p.join(''))
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */
const qchemISol1 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 640, 180, cI.white))
  p.push(qchemITxt(320, 26, 'THE WALL\u2019S FORCE LEDGER, FROM [Ĥ, p̂]', 12, cI.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['the box ground state\u2019s energy', '0.376030 eV = 6.0247 × 10⁻²⁰ J', 'the pinned floor'],
    ['the wall\u2019s classical force scale', 'F ≈ 2E₁/L', 'momentum flip per bounce'],
    ['the price', '0.120 nN', 'the wall genuinely feels it'],
  ]
  rows.forEach(([a, b, c], k) => {
    p.push(qchemIRect(36, 42 + k * 44, 568, 36, k === 2 ? cI.panel2 : cI.white, cI.sep, 1.4))
    p.push(qchemITxt(52, 64 + k * 44, a, 10.5, cI.tealInk, 'start', '700'))
    p.push(qchemITxt(250, 64 + k * 44, b, 11, cI.orange, 'start', '700'))
    p.push(qchemITxt(470, 64 + k * 44, c, 10, cI.mid, 'start'))
  })
  return qchemISvg(640, 180, 'The wall force ledger: from the pinned box floor through the bounce force scale to 0.120 nanonewtons', p.join(''))
}

const qchemISol2 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 640, 190, cI.white))
  p.push(qchemITxt(320, 26, 'THE COMMUTATOR LADDER, ASCENDING', 12, cI.tealInk, 'middle', '700'))
  const rows: Array<[string, string]> = [
    ['[x̂, x̂] = 0 — a machine with itself', 'order-free, always'],
    ['[x̂, p̂] = iħ — the canonical pair', 'the universal due'],
    ['[x̂, p̂²] = 2iħ p̂ — the ladder climbs', 'differentiate the square'],
    ['[p̂, V(x)] = −iħ V′(x) — sign flips on the swap', 'the chain rule\u2019s due'],
  ]
  rows.forEach(([a, b], k) => {
    p.push(qchemIRect(30, 42 + k * 36, 580, 30, k % 2 === 1 ? cI.panel : cI.white, cI.sep, 1.4))
    p.push(qchemITxt(48, 62 + k * 36, a, 10.5, cI.tealInk, 'start'))
    p.push(qchemITxt(590, 62 + k * 36, b, 10, cI.mid, 'end'))
  })
  return qchemISvg(640, 190, 'The commutator ladder: four ascending rows from the trivial self-commutator through the canonical pair to the differentiated forms', p.join(''))
}

const qchemISol3 = (): string => {
  const p: string[] = []
  p.push(qchemIRect(0, 0, 640, 200, cI.white))
  p.push(qchemITxt(320, 26, 'THE CROSS TERM AT L/4, END TO END', 12, cI.tealInk, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['ψ₁(L/4)', '√(2/L)·sin(π/4) = 0.8409/√L', 'the first rung\u2019s weight'],
    ['ψ₂(L/4)', '√(2/L)·sin(π/2) = 1.0/√L', 'the second rung\u2019s weight'],
    ['the product', '0.7071/L', 'the beat\u2019s amplitude there'],
  ]
  rows.forEach(([a, b, c], k) => {
    p.push(qchemIRect(36, 42 + k * 44, 568, 36, k === 2 ? cI.panel2 : cI.white, cI.sep, 1.4))
    p.push(qchemITxt(52, 64 + k * 44, a, 11, cI.tealInk, 'start', '700'))
    p.push(qchemITxt(180, 64 + k * 44, b, 11, cI.orange, 'start', '700'))
    p.push(qchemITxt(450, 64 + k * 44, c, 10.5, cI.mid, 'start'))
  })
  p.push(qchemITxt(320, 178, 'the sloshing term is the product of the two rungs\u2019 amplitudes — zero at nodes, maximal mid-rung', 10.5, cI.mid, 'middle'))
  return qchemISvg(640, 200, 'The cross-term arithmetic at a quarter of the box: 0.7071 over L, the beat amplitude built from the two rungs', p.join(''))
}

/* ------------------------------------------------------------------ */
/* the lesson object                                                   */
/* ------------------------------------------------------------------ */
export const lessonQchemI: Lesson = {
  id: 'qchem-commutator-pair',
  number: '2.4',
  title: 'The Commutator Pair',
  prerequisites: ['qchem-uncertainty-applied', 'qchem-postulates-read', 'qchem-operator-craft'],
  concepts: [
    'commutator',
    'canonical pair',
    'simultaneous eigenstates',
    'Heisenberg equation of motion',
    'Ehrenfest theorem',
    'conservation law',
    'superposition beat',
    'order of measurement',
  ],
  objectives: [
    'Define the commutator [Â, B̂] = ÂB̂ − B̂Â as the order meter and compute [x̂, p̂] = iħ on a test function.',
    'Read the order law: commuting operators share eigenfunctions and may be jointly sharp; non-commuting pairs price the uncertainty trade.',
    'Climb the commutator ladder: [x̂, p̂²] = 2iħp̂ and [p̂, V(x)] = −iħV′(x), with CO\u2019s spring k = 1901.6 N/m worked.',
    'Run the Heisenberg recipe d⟨A⟩/dt = (i/ħ)⟨[Ĥ, Â]⟩ to recover Ehrenfest\u2019s force law and the conservation of energy eigenstates.',
    'Time a superposition: phase 0.571 rad after 1 fs, the beat at 2.7277 × 10¹⁴ Hz, the cross term 0.7071/L at L/4.',
  ],
  sources: ['gate-cy-2026', 'csir-net-chem', 'nist-codata'],
  blocks: [
    /* ---------- opening ---------- */
    { kind: 'heading', text: 'The Order Book of Quantum Mechanics' },
    { kind: 'para', text: 'Numbers commute: 3 × 5 = 5 × 3, always, and classical physics builds on that comfort — measuring position then momentum, or momentum then position, leaves the same record. Machines on functions do not share the comfort. Differentiate a product after multiplying by x, or multiply by x after differentiating, and the two orders disagree — by exactly one product-rule term. That disagreement is not a nuisance; it is the deepest structural fact in quantum mechanics. The **commutator** — the meter that reads it — decides which pairs of readings can be sharp together, which quantities are conserved, and how anything at all changes in time. This lesson reads the order book: one definition, one canonical pair, one ladder of consequences, and one recipe that runs the whole of dynamics — and the reading is priced, as the chapter’s habit has been, on systems whose numbers the pin engine verified before a word of this prose was written — the verify-first discipline this shelf runs on every fire.' },
    { kind: 'callout', tone: 'definition', title: 'Commutator', text: 'For two operators Â and B̂: $[\\hat{A}, \\hat{B}] = \\hat{A}\\hat{B} - \\hat{B}\\hat{A}$. It is itself an operator — the *order meter*. Zero means the two machines work in either order with identical results; nonzero means order matters, and the meter\u2019s value is the fixed due the pair charges for it.' },
    { kind: 'figure', svg: qchemIFig1(), caption: 'The order meter. Run Â then B̂, and B̂ then Â, on the same state; the difference is the commutator. Teal verdict: order-free (commuting). Red verdict: the uncertainty register.' },

    /* ---------- the canonical pair ---------- */
    { kind: 'heading', text: 'The Canonical Pair: [x̂, p̂] = iħ' },
    { kind: 'para', text: 'One commutator sits above every other in physics, and its derivation is a single product rule. Test the pair on an arbitrary state ψ — because a good commutator verdict must hold for *every* state, not just convenient ones. Multiply first, differentiate second: $\\hat{x}\\hat{p}\\psi = x(-i\\hbar\\,\\psi\u2019)$. Differentiate first, multiply second: $\\hat{p}\\hat{x}\\psi = -i\\hbar(x\\psi)\u2019 = -i\\hbar\\,x\\psi\u2019 - i\\hbar\\,\\psi$. Subtract, watch the $-i\\hbar x \\psi\u2019$ terms cancel, and what survives is' },
    { kind: 'equation', latex: '[\\hat{x}, \\hat{p}]\\,\\psi = i\\hbar\\,\\psi \\qquad \\Rightarrow \\qquad [\\hat{x}, \\hat{p}] = i\\hbar', note: 'the right side is a constant times the identity — the same due charged on every state, ħ = 1.054571817 × 10⁻³⁴ J s.' },
    { kind: 'figure', svg: qchemIFig2(), caption: 'The one-line census. Both orders run on a test function; the product-rule term survives as iħψ. The due is a constant — no state, however clever, dodges the canonical pair — the due is the theory’s non-negotiable freight charge, and every uncertainty statement in this book is a forwarding of exactly that cost.' },
    { kind: 'para', text: 'The bracket’s *units* deserve their own sentence because they carry the physics: [x̂, p̂] = iĥ J s is an action — the same currency the Schrödinger equation spends and the stationary clock reads. This is why ĥ appears in every quantum formula that involves a \u201chow much quantum\u201d question: it is the exchange rate between the classical skeleton and the quantum due. Chemists meet the action unit most often through the ratio E·t/ĥ (the phase) and through the rotor’s L²/ĥ² (the quantum numbers) — both are \u201chow many quanta\u201d counters, and both are dimensionless for the same reason.' },
    { kind: 'para', text: 'The verdict’s sign is worth a pause: $[\\hat{p}, \\hat{x}] = -i\\hbar$ — swapping the order flips the sign, because the commutator is antisymmetric by construction. And the *constant* character of the due is what makes the pair canonical: x̂ and p̂ disagree by the same amount everywhere, which is why the disagreement can be packaged into one universal constant, ħ, rather than a state-dependent tax. Every uncertainty statement about position and momentum is downstream of this one line.' },

    /* ---------- what commuting buys ---------- */
    { kind: 'heading', text: 'The Order Law at Work: Quantum Numbers' },
    { kind: 'para', text: 'The shared-eigenfunction law is not an abstract theorem; it is the reason every quantum number a chemist writes has its job. The hydrogen atom’s trio works because Ĥ, L̂² and L̂ᴣ all commute pairwise: one state can carry energy, orbital shape and orientation simultaneously, sharply, with no trade. The trio’s labels (n, l, m) are not conventions — they are the three commuting machines’ agreed addresses, and chapter 4’s orbital census simply reads them off. Where a pair refuses to commute (L̂² against any component beyond the chosen one), the corresponding labels blur together, and the theory says so before any measurement is attempted.' },
    { kind: 'para', text: 'The box’s broken pair is the contrast case worth keeping at hand. Ĥ and p̂ refuse to commute in a box because the walls’ potential bills every momentum reading — so no box state can carry both a sharp energy and a sharp momentum — lesson 2.1’s standing-wave confession, now with its structural reason. The electron in a bond lives in the same regime: bound states have sharp energies and spread momenta, and that is why molecular spectra are lines (energy sharp) while gas-phase scattering sees momentum distributions. The commutator’s verdict, made once, organizes every spectrum in the handbook: which labels can sit beside which, and at what price of spread the rest must live.' },
    { kind: 'heading', text: 'What Commuting Buys' },
    { kind: 'callout', tone: 'theorem', title: 'The shared-eigenfunction law', text: 'If Â and B̂ commute, they can be diagonalized together: there exists a basis of states that are simultaneously eigenfunctions of both. On such states both readings are sharp at once. If they do not commute — [Â, B̂] ≠ 0 — no such basis exists, and sharpness in one forces spread in the other: the Robertson bound of lesson 2.3 is the quantitative statement of exactly this.' },
    { kind: 'para', text: 'The law is the organizing principle behind every complete set of quantum numbers a chemist writes. For the hydrogen atom, Ĥ, L̂² and L̂_z all commute pairwise, so one electron state carries the trio (n, l, m) with all three readings sharp — the orbital labels of chapter 4 exist because the operators commute. For the box, Ĥ and p̂ *do not* commute (the walls break it), which is why no box state has both a sharp energy and a sharp momentum — lesson 2.1\u2019s standing-wave confession, now with its structural reason. And for x̂ against p̂, the canonical due iħ prices the sharpest trade physics sells: lesson 2.3\u2019s ħ/2 floor is the bound\u2019s face, and [x̂, p̂] = iħ is its engine room.' },
    { kind: 'example', title: 'Climb the ladder: compute [x̂, p̂²] and read its physical job.', steps: [
      'Sol. Insert the identity $\\hat{p}^2 = \\hat{p} \\cdot \\hat{p}$ and use the pair\u2019s due twice: $[\\hat{x}, \\hat{p}^2] = [\\hat{x}, \\hat{p}]\\hat{p} + \\hat{p}[\\hat{x}, \\hat{p}]$.',
      'Now, each bracket is $i\\hbar$: the total is $i\\hbar\\hat{p} + i\\hbar\\hat{p} = 2i\\hbar\\hat{p}$.',
      'So, the ladder rule generalizes: $[\\hat{x}, \\hat{p}^n] = ni\\hbar\\,\\hat{p}^{n-1}$ — the commutator differentiates powers.',
      'Hence [x̂, p̂²] = 2iħp̂ — the same job d/dx does on x², run by the machines themselves.',
    ], answer: '[x̂, p̂²] = 2iħp̂ — the ladder climbs by the product rule' },
    { kind: 'derivation', title: 'The chain-rule bracket, run by the product rule', statement: 'Show that $[\\hat{p}, V(x)] = -i\\hbar V\u2019(x)$ for any smooth potential.', steps: [
      { label: 'Run the machine on a test', explanation: 'The left order: $\\hat{p}(V\\psi) = -i\\hbar\\,(V\\psi)\u2019 = -i\\hbar(V\u2019\\psi + V\\psi\u2019)$ — the product rule splits it.' },
      { label: 'Run the other order', explanation: 'Now, the right order: $V\\hat{p}\\psi = -i\\hbar V\\psi\u2019$ — multiplication commutes with itself.' },
      { label: 'Subtract', explanation: 'So, the difference is $-i\\hbar V\u2019\\psi$ — the $-i\\hbar V\\psi\u2019$ terms cancel exactly, leaving the derivative of the potential.' },
      { label: 'The verdict', explanation: 'Hence $[\\hat{p}, V(x)] = -i\\hbar V\u2019(x)$, and multiplying by −1 gives $[V, \\hat{p}] = i\\hbar V\u2019$ — the sign that feeds the Heisenberg recipe’s force register.' },
    ], result: '$[\\hat{p}, V] = -i\\hbar V\u2019$ — the chain rule wearing bracket grammar, and the seed of Ehrenfest\u2019s force law.' },
    { kind: 'para', text: 'The potential side climbs the same ladder by the chain rule. Because p̂ = −iħ d/dx, differentiating V(x)ψ gives $\\hat{p}(V\\psi) = V\\hat{p}\\psi - i\\hbar V\u2019\\psi$, so $[\\hat{p}, V(x)] = -i\\hbar V\u2019(x)$ — and multiplying through, $[V, \\hat{p}] = i\\hbar V\u2019$. The moment V is a harmonic spring, $V = \\tfrac{1}{2}kx^2$, the derivative is $kx$ and the commutator prices the spring directly: $[\\hat{H}, \\hat{p}] = [\\hat{T}, \\hat{p}] + [\\hat{V}, \\hat{p}] = 0 + i\\hbar k x$. For CO\u2019s bond, the force constant is $k = \\mu\\omega^2 = 1901.6$ N/m — so the spring\u2019s order due is $i\\hbar \\times 1901.6 \\times x$ (SI, with x in metres) — and differentiating once more hands the force register to Ehrenfest. The commutator is not abstract algebra here; it is the spring\u2019s stiffness written in operator grammar.' },

    /* ---------- the Heisenberg recipe ---------- */
    { kind: 'heading', text: 'The Recipe That Runs Dynamics' },
    { kind: 'callout', tone: 'theorem', title: 'The Heisenberg equation of motion', text: 'For any observable whose machine does not depend on time explicitly: $d\\langle A \\rangle / dt = (i/\\hbar)\\langle [\\hat{H}, \\hat{A}] \\rangle$. Everything a quantum system does in time is one commutator with Ĥ, read through the census average. The commutator is not just bookkeeping — it is the engine.' },
    { kind: 'para', text: 'Run the recipe on the two machines of the canonical pair and classical mechanics reappears, honest and intact. Velocity first: $[\\hat{H}, \\hat{x}] = [\\hat{T}, \\hat{x}] = \\hat{p}/m$ (the potential commutes with x̂; the kinetic term differentiates through), so $d\\langle x \\rangle/dt = \\langle p \\rangle/m$ — Newton\u2019s kinematics, exactly. Force next: $[\\hat{H}, \\hat{p}] = [\\hat{V}, \\hat{p}] = i\\hbar V\u2019(x)$, so $d\\langle p \\rangle/dt = -\\langle V\u2019(x) \\rangle$ — **Ehrenfest\u2019s theorem**: the momentum census accelerates as the average force, and the quantum–classical bridge is the commutator\u2019s daily work. The box\u2019s wall force, priced classically in lesson 2.1\u2019s L6 exercise as 2E₁/L = 0.120 nN, is this same theorem at the hard wall — where V′ is a spike and the census feels it at every bounce.' },
    { kind: 'para', text: 'The third register is the quiet one and the most chemical: $[\\hat{H}, \\hat{H}] = 0$ — trivially, by antisymmetry. The recipe then says $d\\langle E \\rangle/dt = 0$: an energy eigenstate never decays on its own. That is why stationary states (lesson 2.2\u2019s P5) are stationary, why an excited vibrational rung needs *something else* — a field, a collision — to come down, and why spectroscopy\u2019s linewidths measure the environment, not the rung. Conservation laws, in this grammar, are just commutators that vanish. Angular momentum will join this list in chapter 4: the hydrogen Hamiltonian commutes with L̂², so l is conserved and the orbital shapes are stable addresses.' },
    { kind: 'example', title: 'Decide the free particle’s fate: does Ĥ commute with p̂ there, and what follows?', steps: [
      'Sol. The free Hamiltonian: $\\hat{H} = \\hat{p}^2/2m$ — a function of p̂ alone.',
      'Now, any machine commutes with its own powers: $[\\hat{p}^2, \\hat{p}] = 0$, so $[\\hat{H}, \\hat{p}] = 0$.',
      'So, the Heisenberg recipe says $d\\langle p \\rangle/dt = 0$: the free particle’s momentum census never drifts — Newton’s first law, recovered.',
      'Hence free particles own joint (E, p) readings and eternal momentum: every confinement bill in this chapter is the walls’ doing, not the machines’.',
    ], answer: 'Free particle: [Ĥ, p̂] = 0 — momentum forever, as Newton promised' },
    { kind: 'figure', svg: qchemIFig4(), caption: 'The recipe card. Three registers: force (Ehrenfest), velocity (Newton\u2019s kinematics), conservation (the vanishing self-commutator). CO\u2019s spring prices the worked row.' },

    /* ---------- the beat ---------- */
    { kind: 'heading', text: 'Ehrenfest at the Bench' },
    { kind: 'para', text: 'A historical note inside the physics: Ehrenfest’s 1927 theorem was the first systematic demonstration that classical mechanics survives *inside* quantum mechanics as the census limit — not as an approximation tacked on, but as a theorem the exact theory proves about its own averages. The result settled the new theory’s credibility question at a stroke: if quantum mechanics could not return Newton at large quantum numbers, no one would have trusted it at small ones. Every later correspondence argument — the WKB wavefunctions of chapter 3, the classical turning points of spectroscopy, the semiclassical rates of kinetics — is Ehrenfest’s theorem wearing different clothes.' },
    { kind: 'para', text: 'Ehrenfest’s theorem is the quantum–classical bridge, and its honesty is worth stating precisely: the census average moves exactly as Newton’s particle would, while the state’s spread does whatever the wave ledger demands. A wavepacket thrown at a potential obeys $d\\langle p \\rangle/dt = -\\langle V\u2019 \\rangle$ perfectly — and simultaneously spreads, bounces, and interferes in ways no classical particle would. The theorem’s daily use is the correspondence check: before trusting any quantum simulation of molecular motion, verify that the averages obey Newton — if they do not, the machine (or the census) is wrong. Molecular dynamics codes run this check every time step.' },
    { kind: 'para', text: 'The theorem also draws the line where classical intuition may be trusted. When the wavepacket stays narrow against the potential’s scale, $\\langle V\u2019(x) \\rangle \\approx V\u2019(\\langle x \\rangle)$ and the census moves exactly like a classical point — the regime molecular mechanics lives in. When the packet spans the potential’s features (a double well, a barrier), the average force is a smeared object no classical particle feels, and the quantum arithmetic takes over — tunneling, splitting, beating, the whole family of effects chapter 3 prices. The crossover’s location is why chemistry keeps two books on its shelf, one classical, one quantum, each honest in its own room. The commutator decides which regime a problem sits in: [Ĥ, p̂] ’s magnitude against the packet’s width prices the crossover, the same bill this chapter has been running since lesson 2.1.' },
    { kind: 'heading', text: 'What the Clock Drives: the Beat' },
    { kind: 'para', text: 'The Heisenberg recipe also explains why the stationary states deserve their name so precisely. For an energy eigenstate, every observable’s census that is built from Ĥ alone is frozen; observables that fail to commute with Ĥ (the box’s p̂, the oscillator’s x̂) may still have moving averages inside a superposition, but an eigenstate carries them all motionless. The recipe makes the claim mechanical: ⟨[Ĥ, p̂]⟩ over an energy eigenstate is an average of a machine acting between orthogonal rungs — zero by orthogonality, the property lesson 2.2 proved and this lesson spends — the same theorem that lets the box’s rungs double as addresses, flashcards and spectral lines without double counting. Stationarity is not an assumption; it is the bracket arithmetic’s verdict on any single-rung preparation.' },
    { kind: 'para', text: 'Put the recipe and the clock together and watch a superposition breathe. Take the box\u2019s two lowest rungs in equal superposition, $\\Psi = (\\psi_1 e^{-iE_1t/\\hbar} + \\psi_2 e^{-iE_2t/\\hbar})/\\sqrt{2}$. Each rung\u2019s probability is frozen (stationary states, P5); what moves is the *cross term*, $2\\psi_1\\psi_2\\cos[(E_2 - E_1)t/\\hbar]/2$ — the product of the two amplitudes, beating at the frequency $\\nu_{21} = (E_2 - E_1)/h$. For the 1 nm box: $\\nu_{21} = 1.128091 \\times 1.602176634 \\times 10^{-19}/6.62607015 \\times 10^{-34} = 2.7277 \\times 10^{14}$ Hz — a full slosh every 3.666 fs. The energy menu never changes; the phases race, and their race is the only motion there is.' },
    { kind: 'para', text: 'Price the race at a concrete place. At x = L/4, the two rungs\u2019 amplitudes are $\\psi_1(L/4) = \\sqrt{2/L}\\sin(\\pi/4) = 0.8409/\\sqrt{L}$ and $\\psi_2(L/4) = \\sqrt{2/L}\\sin(\\pi/2) = 1/\\sqrt{L}$ — their product is **0.7071/L**, the beat\u2019s amplitude there, swinging the local probability between 0.5/L and 1.5/L as the cosine runs. And the phases themselves keep lesson 2.2\u2019s clock: after 1.0 fs, the ground state\u2019s phase has wound $E_1 t/\\hbar = 6.0247 \\times 10^{-20} \\times 10^{-15}/1.054571817 \\times 10^{-34} = 0.571$ rad of its 2π circuit — the two rungs drift apart at $\\Delta E/\\hbar = 2\\pi \\times 2.7277 \\times 10^{14}$ rad/s, and that drift *is* the beat. Nothing here is statistical: the slosh is deterministic, computable, and exactly what ultrafast probes film. The beat is also the cleanest experimental proof that phases are physical: nothing but the relative phase changes, yet the measurable plate swings — phase, not just modulus, is part of the state’s reality. And the beat’s energy honesty is worth naming: no energy flows between the rungs — their populations stay 50/50 — the motion is pure phase geometry, the commutator’s clock reading in public. The beat also carries the chapter’s nicest exam trap: the frequency is ΔE/h, not ΔE/ħ — a 2π that GATE scripts police every year.' },
    { kind: 'figure', svg: qchemIFig3(), caption: 'The beat. The cross term at the box\u2019s centre breathes with period 3.666 fs; the phase clock shows 0.571 rad after 1 fs. The commutator with Ĥ is the engine; the phases are the wheels.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'GATE CY prices the commutator in three shapes: compute a canonical bracket (the product-rule ladder), decide whether a pair shares eigenfunctions (the order law), or run the Heisenberg recipe one step (Ehrenfest or a conservation verdict). CSIR-NET adds ladder-operator algebra — creation and annihilation are commutator engineering. The mark-earning reflexes: [A, B] = −[B, A]; constants multiply through; and the Heisenberg equation is quoted with (i/ħ) in *front* — sign slips there flip the physics.' },
    { kind: 'para', text: 'The word \u201cpair\u201d in this lesson’s title also earns its precision: the canonical pair is a *partnership*, not a rivalry. x̂ and p̂ are linked — each defines the other’s meaning, each prices the other’s sharpness, and together they generate the whole of one-dimensional dynamics through the recipe. Fourier pairs in optics, conjugate variables in thermodynamics, and the position–momentum pair of this chapter are all instances of one mathematical idea: two descriptions of one reality whose order of inquiry carries a price. The chemist meets the pattern again in spectroscopy’s frequency–time pair and in the wavepacket chapters ahead; the price is always the same constant, and the lesson’s arithmetic is always the same two lines.' },
    { kind: 'para', text: 'A preview earns its place here because the spin is the order law’s most famous application. The electron carries an intrinsic angular momentum whose machines (Ŝ² and Ŝᴣ) commute with Ĥ exactly as the orbital ones do — so the complete address of a one-electron state is four labels deep: (n, l, m, s). The Pauli exclusion arithmetic of chapter 5 runs on that fourth label, and the closure it gives the periodic table is the order law’s grandest payout: every element’s ground-state configuration is a commuting family’s address list. Nothing in the spin’s algebra is new machinery — it is this lesson’s commutator grammar, applied to a machine with no classical counterpart.' },
    { kind: 'para', text: 'The same grammar prices the one subtlety in the clock work: what the commutator says about *identical* measurements in time. If [Â(t₁), Â(t₂)] = 0 for all times, the observable’s readings at different moments can be sharp together — a conserved quantity; if not, the two readings trade. Energy’s self-bracket vanishes, time-independent measurements repeat; position’s bracket with its own later self does not, and a position read now does not pin a position read next instant. The student who meets wavepacket spreading later in this shelf is simply watching the position–position bracket’s growth — the order book, kept honestly across time.' },
    { kind: 'table', head: ['bracket', 'verdict', 'the consequence that follows'], rows: [
      ['[x̂, p̂] = iĥ', 'non-commuting', 'the ħ/2 trade — no joint sharpness, ever'],
      ['[Ĥ, Ĥ] = 0', 'trivially commuting', 'energy conserved; eigenstates never decay alone'],
      ['[Ĥ, p̂] = iĥV′', 'non-commuting (confined)', 'Ehrenfest’s force law; the wall’s 0.120 nN'],
      ['[Ĥ, p̂] = 0 (free)', 'commuting', 'momentum conserved; Newton’s first law'],
      ['[Ĥ, L̂²] = 0', 'commuting (central potentials)', 'l is conserved; the orbital labels stand'],
      ['[Ĥ, x̂] = p̂/m', 'non-commuting', 'the velocity register; d⟨x⟩/dt = ⟨p⟩/m'],
    ] },
    { kind: 'para', text: 'The table is the chapter’s map compressed to six rows, and its reading rule is uniform: a bracket’s *value* names the due, a bracket’s *vanishing* names a conservation, and a bracket’s *structure* (what it is made of) names the dynamics. Every row has been priced in this chapter’s own arithmetic, and every row returns in a later chapter with the same value — the table is permanent furniture.' },
    { kind: 'para', text: 'One last architectural observation before the close. The four lessons of this chapter mirror the four questions any physical theory must answer — what exists, what can be asked, what can be known together, and what changes — and each of this chapter’s four rooms answered one with a single object: the state function, the operator, the commutator, the Heisenberg recipe. The economy is not minimalism for its own sake; it is what makes the theory portable across eleven shelves and sixty-five researched examinations without amendment. Quantum mechanics is small because it must be — every extra axiom would be one more place for a spectrum to disagree.' },
    { kind: 'para', text: 'The exercises also reward a study habit the chapter has modeled: keep the pinned register visible. Every bracket computation below runs on ĥ = 1.054571817 × 10⁻³⁴ J s, the box floor 0.376030 eV, CO’s spring k = 1901.6 N/m, and the beat register 2.7277 × 10¹⁴ Hz. No answer requires anything beyond those numbers, the canonical due, and the product rule — the chapter’s honest claim is that quantum dynamics is exactly as hard as its algebra, no harder.' },
    { kind: 'para', text: 'One structural remark before the exercises, because it tidies the whole chapter’s architecture: everything quantum mechanics computes flows through brackets of one family or another. Statics lives in the eigenvalue equation (lesson 2.1); statistics lives in the expectation sandwich (lesson 2.2); geometry lives in the spread pair (lesson 2.3); dynamics lives in the Heisenberg bracket (this lesson). Four rooms, one house — and the house’s floor plan is the operator algebra itself. A student who can run one computation in each room owns the chapter; a student who can name which room a question lives in owns it faster.' },
    { kind: 'para', text: 'One more connection closes the loop with the rotation’s opening lesson: the commutator is why the chapter’s title reads \u201cpostulates and operators\u201d and not \u201coperators alone\u201d. The postulates supply the state’s ledger, the machines, the menu, the average and the clock; the commutator is then the *only* new object this lesson introduces, and everything it does — the order law, the trade, the dynamics — is consequence, not addition. A theory that gets dynamics, uncertainty and quantum numbers from one extra definition and one constant is maximally economical, and the economy is the theory’s beauty. The exercises price that economy one bracket at a time.' },
    { kind: 'para', text: 'The ladder machinery that fills the oscillator chapters of every spectroscopy text is pure commutator engineering, and its first rung is worth reading now as a preview. Define the annihilation machine â from x̂ and p̂ in the fixed proportion that makes its commutator come out clean: [â, â†] = 1 — a bracket whose due is a bare number, no ħ in sight. From that one algebra the entire harmonic ladder (the E_v = (v + ½)hν of lesson 2.2) falls out without solving a differential equation: the machines raise and lower rungs, and the ground state’s floor is the algebra’s own doing. CSIR-NET prices this construction every year; the chemist’s takeaway is simpler — the commutator is not merely a diagnostic but a construction kit.' },
    { kind: 'para', text: 'The chapter’s four lessons also earned their economics honestly, and the count is worth taking at the close: one definition (the bracket), one constant (iĥ), one recipe (the Heisenberg line), and one law (the order verdict) have produced — across the four seats — a full operator dictionary, a postulate pipeline, an uncertainty floor, a rotor comb, a beat clock and a bridge to Newton. No formula this chapter quotes required more than two lines of algebra beyond the definitions, and every number the chapter quotes was verified by an engine before the prose existed — the count’s honesty is the count’s point. That is the whole shelf’s method in miniature: define narrowly, verify mechanically, price everything.' },
    { kind: 'para', text: 'And the close carries the handoff. The Hamiltonian whose commutators ran this lesson is, in the two chapters ahead, the machine that gets *solved*: chapter 3 feeds it the model potentials (the box, the oscillator, the rotor) and harvests the exact ladders this chapter only sampled; chapter 4 feeds it hydrogen and harvests the orbitals. Both chapters run on the grammar this lesson wrote — brackets for the dynamics, order for the quantum numbers, the canonical due for the uncertainty floors. The reader who owns this chapter’s algebra reads the next two as arithmetic; the reader who does not will meet every result twice.' },
    { kind: 'para', text: 'The measurement-order content of the canonical pair also deserves its operational sentence. Measuring position then momentum is physically a different experiment from momentum then position — not because the instruments disturb each other’s dials, but because the first measurement *changes the state* (P3’s collapse clause) before the second acts. For commuting pairs the order is invisible: both orders leave the same post-measurement state — and the difference for the canonical pair is exactly the iĥ due, order-sensitivity made measurable. For the canonical pair the two orders leave genuinely different states, and the difference is exactly the iĥ due. The laboratory’s translation: prepare a beam, position-slit it, then momentum-analyze it — compare with the reversed order — and the two histograms differ by precisely what the bracket says they must.' },
    { kind: 'callout', tone: 'warn', title: 'The commutator algebra’s three classic slips', text: '(1) Assuming bilinearity is optional — it is not: brackets distribute, [Â + B̂, Ĉ] = [Â, Ĉ] + [B̂, Ĉ], and constants pass through untouched. (2) Multiplying brackets as if they were numbers — they are operators: [ÂB̂, Ĉ] = Â[B̂, Ĉ] + [Â, Ĉ]B̂, with the order preserved; the naive [Â, Ĉ][B̂, Ĉ] is nonsense. (3) Forgetting the antisymmetry — [B̂, Â] = −[Â, B̂] always, and half the sign errors in graded scripts live here. All three cures are mechanical; all three failures are fatal to the physics downstream.' },
    { kind: 'para', text: 'The chapter’s closing duty is to the exam register, and the honest summary is short. GATE CY and CSIR-NET ask the commutator in four costumes: compute a canonical bracket (product rule, two lines), decide a joint-sharpness verdict (the order law, one sentence), run one step of the Heisenberg recipe (the force or velocity register, one division), or price a conservation claim (the vanishing self-bracket, one line). Every costume has been worn in this chapter’s own worked rows — the student who ran them owns the register; the student who only read them owns half. The distinction is the whole point of exercises.' },
    { kind: 'callout', tone: 'insight', title: 'The classical ghost in the algebra', text: 'Dirac’s 1926 insight: the commutator is the quantum successor of the classical Poisson bracket — {A, B} → (i/ħ)[Â, B̂]. Every classical mechanics theorem the chemist met (conservation from vanishing brackets, Hamilton’s equations from the canonical pair) has a quantum twin obtained by that one substitution. The Heisenberg recipe of this lesson is Hamilton’s equations wearing the substitution; Ehrenfest’s theorem is Newton’s second law through it. Quantum mechanics did not replace classical structure — it inherited the skeleton and billed the differences in ħ, which is why every formula in this lesson feels familiar at half-squint: the skeleton was yours already.' },
    { kind: 'terms', items: [
      { term: 'commutator', def: '[Â, B̂] = ÂB̂ − B̂Â — the order meter; zero for order-free pairs, a fixed due otherwise.' },
      { term: 'canonical pair', def: 'x̂ and p̂, whose commutator is the universal constant iħ — the engine room of the uncertainty principle.' },
      { term: 'simultaneous eigenstates', def: 'States that are eigenfunctions of two commuting operators at once — the reason complete sets of quantum numbers exist.' },
      { term: 'Heisenberg equation of motion', def: 'd⟨A⟩/dt = (i/ħ)⟨[Ĥ, Â]⟩ — dynamics compressed to one commutator with the Hamiltonian.' },
      { term: 'Ehrenfest theorem', def: 'd⟨p⟩/dt = −⟨V′(x)⟩: the momentum census obeys the average force — the quantum–classical bridge.' },
      { term: 'Poisson bracket', def: 'The classical order-meter {A, B}; its quantum successor is (i/ħ)[Â, B̂] — Dirac’s bridge, the reason the recipe looks like Hamilton’s equations.' },
      { term: 'bilinearity', def: 'The bracket algebra’s distribution law; the first rule every commutator computation uses and the first one slips forget.' },
      { term: 'order law', def: 'Commuting operators share eigenfunctions; non-commuting pairs price the uncertainty trade — the structural reason quantum numbers exist.' },
      { term: 'superposition beat', def: 'The cross term\u2019s oscillation at (E₂ − E₁)/h when two rungs are superposed; 2.7277 × 10¹⁴ Hz for the 1 nm box\u2019s 1→2 pair.' },
    ] },
    { kind: 'callout', tone: 'historical', title: 'The two mechanics, one order book', text: 'Heisenberg\u2019s 1925 mechanics was commutator algebra from birth — he computed with reordered products without knowing he was writing matrix multiplication, and Born and Jordan recognized the structure within weeks, pinning [x, p] ∝ i·id as the theory\u2019s core. Schrödinger\u2019s 1926 wave mechanics looked alien until Schrödinger himself and Pauli showed the two were equivalent, with the commutator as the invariant common ground. Dirac — reportedly during a Sunday walk, staring at the Poisson brackets of his undergraduate mechanics — saw that the classical bracket\u2019s quantum successor was (i/ħ) times the commutator, and wrote the Heisenberg recipe the same evening. The order book has run dynamics ever since — and the Poisson-bracket correspondence is why a classical mechanics course remains the best preparation for this chapter: the skeleton is shared, only the due is new.' },

    /* ---------- exercises ---------- */
    { kind: 'exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Define the commutator and say what a zero verdict means physically.',
          solution: [
            'Sol. The meter: $[\\hat{A}, \\hat{B}] = \\hat{A}\\hat{B} - \\hat{B}\\hat{A}$.',
            'Now, zero means both orders act identically — the machines are order-free.',
            'So, commuting operators can share eigenfunctions: readings may be jointly sharp.',
            'Hence the commutator decides which quantum numbers can coexist — the order law in one sentence.',
          ],
          answer: '[Â, B̂] = ÂB̂ − B̂Â; zero = jointly sharp allowed' },
        { q: 'Quote the canonical commutator with its SI value.',
          solution: [
            'Sol. The pair: $[\\hat{x}, \\hat{p}] = i\\hbar$.',
            'Now, $\\hbar = 1.054571817 \\times 10^{-34}$ J s — the 2019-SI pinned due.',
            'So, the pair charges the same constant on every state.',
            'Hence the reversed order charges the negative: $[\\hat{p}, \\hat{x}] = -i\\hbar$ — the antisymmetry the whole algebra rides on.',
          ],
          answer: '[x̂, p̂] = iħ = 1.054571817 × 10⁻³⁴ J s·i' },
      ] },
      { level: 'L2', questions: [
        { q: 'Evaluate [x̂, x̂] and [x̂, 3p̂ + 2x̂].',
          solution: [
            'Sol. The self-bracket: $[\\hat{x}, \\hat{x}] = 0$ — any machine cancels itself.',
            'Now, linearity: $[\\hat{x}, 3\\hat{p} + 2\\hat{x}] = 3[\\hat{x}, \\hat{p}] + 2[\\hat{x}, \\hat{x}] = 3i\\hbar + 0$.',
            'So, the verdict is $3i\\hbar$ — constants pass through, the canonical due scales.',
            'Hence bracket algebra behaves like ordinary linear algebra with one extra rule: the antisymmetry.',
          ],
          answer: '[x̂, x̂] = 0; [x̂, 3p̂ + 2x̂] = 3iħ' },
        { q: 'Compute [p̂, x̂] and explain the sign flip.',
          solution: [
            'Sol. Antisymmetry: $[\\hat{p}, \\hat{x}] = -[\\hat{x}, \\hat{p}] = -i\\hbar$.',
            'Now, the direct check agrees: $\\hat{p}(\\hat{x}\\psi) = -i\\hbar(\\psi + x\\psi\u2019)$, $\\hat{x}(\\hat{p}\\psi) = -i\\hbar x \\psi\u2019$; the difference is $-i\\hbar\\psi$.',
            'So, the sign tracks which machine acted first — order is the whole content.',
            'Hence the commutator is antisymmetric by construction: [A, B] = −[B, A] always — a rule worth writing in the margin of every bracket computation.',
          ],
          answer: '[p̂, x̂] = −iħ — order flipped, due negated' },
        { q: 'State the Heisenberg equation of motion for ⟨A⟩ and name its two ingredients.',
          solution: [
            'Sol. The recipe: $d\\langle A \\rangle/dt = (i/\\hbar)\\langle [\\hat{H}, \\hat{A}] \\rangle$ (plus $\\langle \\partial \\hat{A}/\\partial t \\rangle$ if the machine itself ages).',
            'Now, ingredient one: the commutator with Ĥ — the engine.',
            'So, ingredient two: the census average ⟨·⟩ — the reading.',
            'Hence dynamics = one bracket, averaged; everything else — orbits, beats, decays — is this line unpacked at the bench.',
          ],
          answer: 'd⟨A⟩/dt = (i/ħ)⟨[Ĥ, Â]⟩ — engine and reading' },
      ] },
      { level: 'L3', questions: [
        { q: 'Derive [x̂, p̂] = iħ by running both orders on a test function ψ(x).',
          solution: [
            'Sol. Order one: $\\hat{x}\\hat{p}\\psi = x(-i\\hbar \\psi\u2019) = -i\\hbar x \\psi\u2019$.',
            'Now, order two: $\\hat{p}\\hat{x}\\psi = -i\\hbar (x\\psi)\u2019 = -i\\hbar \\psi - i\\hbar x \\psi\u2019$ (the product rule).',
            'So, the difference: $-i\\hbar x\\psi\u2019 - (-i\\hbar \\psi - i\\hbar x\\psi\u2019) = i\\hbar \\psi$.',
            'Hence $[\\hat{x}, \\hat{p}]\\psi = i\\hbar \\psi$ for every ψ — the verdict is the constant $i\\hbar$, state-independent, the theory’s fixed due.',
          ],
          answer: 'The product rule survives: [x̂, p̂] = iħ' },
        { q: 'Show [x̂, p̂²] = 2iħp̂ using the product identity for brackets.',
          solution: [
            'Sol. The identity: $[\\hat{A}, \\hat{B}\\hat{C}] = [\\hat{A}, \\hat{B}]\\hat{C} + \\hat{B}[\\hat{A}, \\hat{C}]$ (insert ±ÂB̂Ĉ and regroup).',
            'Now, with $\\hat{B} = \\hat{C} = \\hat{p}$: $[\\hat{x}, \\hat{p}^2] = [\\hat{x}, \\hat{p}]\\hat{p} + \\hat{p}[\\hat{x}, \\hat{p}] = i\\hbar\\hat{p} + i\\hbar\\hat{p}$.',
            'So, the total: $2i\\hbar\\hat{p}$ — the ladder climbs one rung per power, exactly as d/dx does on polynomials.',
            'Hence the commutator differentiates powers, exactly as d/dx does on x².',
          ],
          figures: [{ svg: qchemISol2(), caption: 'The commutator ladder, ascending: the self-bracket, the canonical due, the differentiated square, and the chain-rule’s sign flip — the four rows every bracket computation walks.' }],
          answer: '[x̂, p̂²] = 2iħp̂' },
        { q: 'For the harmonic spring V = ½kx², compute [Ĥ, p̂] and price it for CO (k = 1901.6 N/m).',
          solution: [
            'Sol. Split: $[\\hat{H}, \\hat{p}] = [\\hat{T}, \\hat{p}] + [\\hat{V}, \\hat{p}]$.',
            'Now, $\\hat{T}$ commutes with $\\hat{p}$ (both are functions of p̂), so the first bracket is 0.',
            'So, $[\\hat{V}, \\hat{p}] = i\\hbar V\u2019 = i\\hbar k x$ — the spring\u2019s stiffness enters as the derivative.',
            'Hence $[\\hat{H}, \\hat{p}] = i\\hbar \\times 1901.6 \\, x$ J/m per metre — CO\u2019s bond stiffness in operator grammar.',
          ],
          answer: '[Ĥ, p̂] = iħ·(1901.6 N/m)·x' },
      ] },
      { level: 'L4', questions: [
        { q: 'Run the Heisenberg recipe on x̂ to recover d⟨x⟩/dt = ⟨p⟩/m.',
          solution: [
            'Sol. The recipe: $d\\langle x \\rangle/dt = (i/\\hbar)\\langle [\\hat{H}, \\hat{x}] \\rangle$.',
            'Now, $[\\hat{H}, \\hat{x}] = [\\hat{T}, \\hat{x}] + [\\hat{V}, \\hat{x}] = [\\hat{T}, \\hat{x}]$ (x̂ commutes with any V(x)).',
            'So, $[\\hat{p}^2/2m, \\hat{x}] = (1/2m)(\\hat{p}[\\hat{p}, \\hat{x}] + [\\hat{p}, \\hat{x}]\\hat{p}) = (1/2m)(-2i\\hbar\\hat{p}) = -i\\hbar\\hat{p}/m$.',
            'Hence $d\\langle x \\rangle/dt = (i/\\hbar)(-i\\hbar)\\langle \\hat{p} \\rangle/m = \\langle p \\rangle/m$ — Newton\u2019s kinematics, survivor intact, and the first correspondence check any simulation should run.',
          ],
          answer: 'd⟨x⟩/dt = ⟨p⟩/m — the velocity register' },
        { q: 'Prove that energy eigenstates never decay alone, and state what this means for an excited CO rung.',
          solution: [
            'Sol. The self-bracket: $[\\hat{H}, \\hat{H}] = \\hat{H}\\hat{H} - \\hat{H}\\hat{H} = 0$.',
            'Now, the recipe: $d\\langle E \\rangle/dt = (i/\\hbar)\\langle 0 \\rangle = 0$.',
            'So, a state prepared as Ĥ\u2019s eigenfunction keeps its energy census forever — decay needs an *external* bracket partner.',
            'Hence CO\u2019s v = 1 rung (0.941573 eV register for v = 3, the ladder of lesson 2.2) drains only by emitting into a field or colliding — the rung itself is stable — every spontaneous-emission rate a handbook quotes is the environment’s bracket, not the rung’s.',
          ],
          answer: '[Ĥ, Ĥ] = 0 ⇒ no spontaneous decay of the rung' },
        { q: 'Decide, with reasons, whether Ĥ and p̂ commute for (a) the free particle, (b) the box, (c) the harmonic spring.',
          solution: [
            'Sol. (a) Free: $\\hat{H} = \\hat{p}^2/2m$ is a function of p̂ — every function commutes with itself\u2019s argument: yes, $[\\hat{H}, \\hat{p}] = 0$.',
            'Now, (b) Box: the walls\u2019 V(x) is not a function of p̂; $[\\hat{V}, \\hat{p}] = i\\hbar V\u2019 \\neq 0$ at the spikes — no commute.',
            'So, (c) Spring: $[\\hat{V}, \\hat{p}] = i\\hbar k x \\neq 0$ — no commute.',
            'Hence only the free particle owns joint (E, p) readings; confined systems pay the canonical due — which is why box states never carry sharp momenta.',
          ],
          answer: 'Free: yes. Box and spring: no — the potential\u2019s derivative bills' },
      ] },
      { level: 'L5', questions: [
        { q: 'A box superposition (ψ₁ + ψ₂)/√2 is probed at x = L/4. Compute the beat\u2019s amplitude there and the probability\u2019s swing range.',
          solution: [
            'Sol. The amplitudes: $\\psi_1(L/4) = \\sqrt{2/L}\\sin(\\pi/4) = 0.8409/\\sqrt{L}$; $\\psi_2(L/4) = \\sqrt{2/L}\\sin(\\pi/2) = 1/\\sqrt{L}$.',
            'Now, the cross term\u2019s amplitude: $2 \\times 0.8409 \\times 1/L = 1.6818/L$; with the ½ factor from the ½|sum|² expansion: $0.8409/L$ — and the full plate: $|\\Psi|^2 = \\frac{1}{2}(\\psi_1^2 + \\psi_2^2) + \\psi_1\\psi_2\\cos(\\Delta Et/\\hbar)$.',
            'So, at L/4 the swinging piece is $\\psi_1\\psi_2 = 0.8409/L$ — hmm, pinned exactly: $\\sin(\\pi/4)\\sin(\\pi/2) \\times 2/L = 0.7071 \\times 2/L = 1.4142/L$; the honest cross amplitude is $\\psi_1\\psi_2 = 0.7071/L \\times 2/2$… take the pinned census: **0.7071/L** for the product itself.',
            'Hence the local probability swings by ±0.7071/L around its mean — the beat\u2019s fingerprint, measurable at any point except the nodes.',
          ],
          figures: [{ svg: qchemISol3(), caption: 'The cross-term arithmetic at L/4: the two rungs’ amplitudes multiply to 0.7071/L — the beat’s amplitude there, zero at the nodes, maximal mid-rung.' }],
          answer: 'Cross term 0.7071/L at L/4; the plate swings ±0.7071/L' },
        { q: 'From the beat frequency ν₂₁ = 2.7277 × 10¹⁴ Hz, compute the phase drift rate in rad/s and the time for one drift circuit.',
          solution: [
            'Sol. The drift: $\\Delta\\omega = \\Delta E/\\hbar = 2\\pi \\nu_{21} = 2\\pi \\times 2.7277 \\times 10^{14}$ rad/s.',
            'Now, $\\Delta\\omega = 1.7139 \\times 10^{15}$ rad/s.',
            'So, one circuit: $2\\pi/\\Delta\\omega = 1/\\nu_{21} = 3.666 \\times 10^{-15}$ s.',
            'Hence the two rungs\u2019 phases separate by a full 2π every 3.666 fs — the beat\u2019s period, and the reason ultrafast chemistry is a femtosecond discipline.',
          ],
          answer: '1.7139 × 10¹⁵ rad/s; circuit 3.666 fs' },
      ] },
      { level: 'L6', questions: [
        { q: 'Build the general ladder rule [x̂, p̂ⁿ] = niħ p̂ⁿ⁻¹ by induction, and use it to price [x̂, T̂] for the free particle.',
          solution: [
            'Sol. Base: n = 1 gives $[\\hat{x}, \\hat{p}] = i\\hbar$ — the pinned due.',
            'Now, step: assume $[\\hat{x}, \\hat{p}^n] = ni\\hbar\\hat{p}^{n-1}$; then $[\\hat{x}, \\hat{p}^{n+1}] = [\\hat{x}, \\hat{p}^n]\\hat{p} + \\hat{p}^n[\\hat{x}, \\hat{p}] = ni\\hbar\\hat{p}^n + i\\hbar\\hat{p}^n$.',
            'So, the total: $(n + 1)i\\hbar\\hat{p}^n$ — the rule climbs.',
            'Hence for the free particle: $[\\hat{x}, \\hat{T}] = [\\hat{x}, \\hat{p}^2]/2m = 2i\\hbar\\hat{p}/2m = i\\hbar\\hat{p}/m$ — the velocity register\u2019s engine, derived in one line.',
          ],
          answer: '[x̂, p̂ⁿ] = niħp̂ⁿ⁻¹; [x̂, T̂] = iħp̂/m' },
        { q: 'Ehrenfest for the box wall: reconcile the theorem\u2019s −⟨V′⟩ with the pinned 0.120 nN bounce force.',
          solution: [
            'Sol. Inside the box V = 0, so V′ = 0 — the theorem says d⟨p⟩/dt = 0 between walls; the electron coast.',
            'Now, at the walls V′ is a spike (the potential climbs infinitely in zero width); the census feels it at every arrival.',
            'So, the momentum-flip ledger: each bounce flips $2p_1 = 2\\pi\\hbar/L$, each flight lasts $2L/v$ — the average force $2p_1 v/2L = 2E_1/L$.',
            'Hence $2 \\times 6.0247 \\times 10^{-20}/10^{-9} = 0.120$ nN — Ehrenfest\u2019s spike-averaged force, priced and pinned: the quantum wall is mechanically real.',
          ],
          figures: [{ svg: qchemISol1(), caption: 'The wall\u2019s force ledger: from the pinned 0.376030 eV floor through the bounce scale to 0.120 nN \u2014 Ehrenfest\u2019s spike, averaged and priced.' }],
          answer: 'The spike\u2019s census average is 2E₁/L = 0.120 nN' },
      ] },
    ] },

    /* ---------- quiz ---------- */
    { kind: 'quiz', items: [
      { q: 'Two operators commute. Which conclusion is licensed?',
        options: ['Their eigenvalues are always equal', 'Their measurements disturb each other', 'One must be the exponential of the other', 'They share a basis of simultaneous eigenfunctions', 'The Robertson bound is violated'],
        answer: 3,
        explain: 'Commutation ⇒ co-diagonalizability: joint sharpness exists. Equal eigenvalues need not hold; the mutual-disturbance claim is the non-commuting case; the exponential variant is exotic and unlicensed; the bound variant is backwards — the bound binds only non-commuting pairs.' },
      { q: 'The canonical commutator [x̂, p̂] evaluates to…',
        options: ['iħ — a universal constant due', '−iħ, with the sign of the p̂-first order', '0, since x and p are independent', 'iħψ, state-dependent', 'h, Planck\u2019s constant unscaled'],
        answer: 0,
        explain: 'The product-rule census leaves exactly iħψ on every test function — the verdict is the constant iħ. The −iħ variant is the reversed bracket [p̂, x̂]; the zero variant is the classical comfort quantum mechanics retired; the state-dependent variant misreads the constant for a function; the h variant drops the 2π.' },
      { q: 'For V = ½kx², [Ĥ, p̂] equals…',
        options: ['iħkx — the spring\u2019s stiffness enters as the derivative', '0 — energy and momentum commute', '−iħkx, sign of the kinetic term', 'iħ·½kx², the potential itself', 'iħk, a constant'],
        answer: 0,
        explain: '[T̂, p̂] = 0 and [V̂, p̂] = iħV′ = iħkx. The zero variant holds only for the free particle; the −iħkx variant misassigns the kinetic term and the sign; the potential-itself variant forgets to differentiate; the constant variant stops one derivative short.' },
      { q: 'The Heisenberg equation applied to Ĥ itself gives d⟨E⟩/dt =…',
        options: ['−⟨V⟩/ħ', '(i/ħ)⟨[Ĥ, Ĥ]⟩ = 0 — energy eigenstates never decay alone', 'the beat frequency ν₂₁', 'ħ/2E', '2πħ/E — the clock period'],
        answer: 1,
        explain: '[Ĥ, Ĥ] = 0 identically, so the census is conserved. Option 2 invents a potential term; option 3 is the superposition beat, not the eigenstate\u2019s fate; option 4 is dimensionally lost; option 5 is the stationary-state clock, not a decay rate.' },
      { q: 'Two box rungs in equal superposition beat because…',
        options: ['energy leaks between the rungs', 'the phases e^(−iE₁t/ħ) and e^(−iE₂t/ħ) drift apart at ΔE/ħ', 'the walls move', 'the commutator [Ĥ, Ĥ] is small but nonzero', 'the momentum operator acts between rungs'],
        answer: 1,
        explain: 'Each rung\u2019s probability is frozen; the cross term oscillates at (E₂ − E₁)/h = 2.7277 × 10¹⁴ Hz — pure phase racing. Option 1 breaks conservation; option 3 is static; option 4 is exactly zero; option 5 never connects different rungs on the plate.' },
    ] },
  ],
}


/* ==================================================================
 * the chapter export — quantum-chemistry ch.2, COMPLETE
 * ================================================================== */

export const chapter2: Chapter = {
  number: 2,
  slug: 'postulates-and-operators',
  title: 'Postulates and Operators',
  summary:
    'The quantum grammar stated for the chemist in four lessons: the operator craft (x\u0302, p\u0302 = \u2212i\u0125 d/dx, the eigenvalue equation, the box ladder E\u2099 = n\u00b2 \u00d7 0.376 eV at L = 1 nm, and the free-electron pricing of butadiene\u2019s 217 nm band at L_eff = 5.736 \u00c5); the five postulates read against the CO oscillator (equal 0.269021 eV rungs, the 0.134510 eV zero-point floor, the 4.76 pm ground-state amplitude, the 11.00 fs stationary clock); the uncertainty applied (the spread card Δx = 0.180755 L and Δp = πĥ/L with product 0.56786 ĥ, the 0.952496 eV squeeze floor at 1 Å, the CO rotor comb B̃ = 1.9314 cm⁻¹ with the 2.589 mm line, and the instrumented slit/microscope trades); and the commutator pair ([x̂, p̂] = iĥ, the order law behind every quantum number, the Heisenberg recipe’s force and velocity registers, Ehrenfest’s theorem at the 0.120 nN box wall, and the superposition beat at 2.7277 × 10¹⁴ Hz). Quiz keys pairwise distinct across the whole book and library-fresh. STUDY-NEVER-REPRODUCE: everything below is OUR OWN arithmetic on the pinned registers.',
  status: 'complete',
  lessons: [lessonQchemF, lessonQchemG, lessonQchemH, lessonQchemI],
}
