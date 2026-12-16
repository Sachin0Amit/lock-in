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
