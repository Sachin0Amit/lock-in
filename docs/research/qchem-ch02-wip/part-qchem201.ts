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
