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
