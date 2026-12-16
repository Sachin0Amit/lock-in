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
