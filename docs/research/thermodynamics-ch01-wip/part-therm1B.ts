import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 1.2 'The Zeroth Law and Temperature'
 * Thermodynamics ch.1 'The Energy Worldview' (EXAM-GAP LANE RUN 7,
 * rotation slot 7: engineering/thermodynamics; authored orchestrator-solo
 * after the gateway's empty-response wall — the run-5/6 precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py (112/112
 * GREEN before prose). Official ground this fire: GATE 2026 ME syllabus
 * Section 3 (the Thermodynamics line) + the NCEES FE Mechanical CBT specs
 * item 11; SI anchors from the 2019 SI (the fixed Boltzmann constant).
 * STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat B palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#1e293b',
  mid: '#64748b',
  teal: '#059669',
  tealInk: '#334155',
  amber: '#d97706',
  orange: '#7c3aed',
  red: '#dc2626',
  green: '#2563eb',
  panel: '#e2e8f0',
  panel2: '#e2e8f0',
  sep: '#94a3b8',
  faint: '#94a3b8',
  white: '#ffffff',
  paper: '#ffffff',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1B = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm1B SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f1B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm1BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c1B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm1BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1B(x2)},${r1B(y2)} ${r1B(bx + px * 4.5)},${r1B(by + py * 4.5)} ${r1B(bx - px * 4.5)},${r1B(by - py * 4.5)}" fill="${color}"/>`
}

const therm1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the zeroth-law transitivity diagram */
const therm1BFig1 = (): string => {
  const p: string[] = []
  // three systems
  const box = (x: number, y: number, name: string) => {
    p.push(therm1BRrect(x, y, 150, 70, 10, c1B.panel, c1B.green, 2.4))
    p.push(therm1BTxt(x + 75, y + 30, name, 14, c1B.tealInk, 'middle', '700'))
    p.push(therm1BTxt(x + 75, y + 50, 'in equilibrium with C', 10.5, c1B.mid))
  }
  box(20, 40, 'A')
  box(20, 190, 'B')
  box(400, 112, 'C (the thermometer)')
  // contacts A-C and B-C
  p.push(therm1BLine(170, 75, 400, 138, c1B.teal, 2.2))
  p.push(therm1BLine(170, 225, 400, 156, c1B.teal, 2.2))
  p.push(therm1BTxt(282, 88, 'no change on contact', 11, c1B.teal, 'middle', '700'))
  p.push(therm1BTxt(282, 214, 'no change on contact', 11, c1B.teal, 'middle', '700'))
  // the implied A-B equality
  p.push(therm1BLine(95, 110, 95, 190, c1B.amber, 2.4, '6 4'))
  p.push(therm1BTxt(110, 155, 'implied: A = B', 11.5, c1B.amber, 'start', '700'))
  // the verdict strip
  p.push(therm1BTxt(340, 246, 'all three share ONE property — the temperature', 12.5, c1B.tealInk))
  return therm1BSvg(560, 276, 'The zeroth law: A and B each in equilibrium with C are in equilibrium with each other', p)
}

/* Fig 2 — the four-scale ladder */
const therm1BFig2 = (): string => {
  const p: string[] = []
  // the Kelvin axis: 0 K at y=230, 373.15 K at y=40; scale 230-40=190 px per 373.15 K -> 0.509 px/K
  const yOf = (k: number) => 230 - (k / 373.15) * 190
  p.push(therm1BLine(120, 40, 120, 230, c1B.ink, 2.6))
  // anchors
  const anchors: Array<{ k: number; label: string; c: string }> = [
    { k: 0, label: '0 K = −273.15 °C = −459.67 °F = 0 R', c: c1B.red },
    { k: 233.15, label: '−40 °C = −40 °F = 233.15 K', c: c1B.orange },
    { k: 273.15, label: '0 °C = 273.15 K = 32 °F', c: c1B.amber },
    { k: 298.15, label: '25 °C = 298.15 K = 77 °F', c: c1B.ink },
    { k: 373.15, label: '100 °C = 373.15 K = 212 °F', c: c1B.tealInk },
  ]
  for (const a of anchors) {
    const y = yOf(a.k)
    p.push(therm1BLine(112, y, 128, y, a.c, 2.2))
    p.push(therm1BTxt(136, y + 4, a.label, 11.5, a.c, 'start'))
  }
  // the absolute-zero verdict
  p.push(therm1BTxt(300, 250, 'the Kelvin scale starts at the floor no temperature reaches', 11.5, c1B.mid))
  p.push(therm1BTxt(136, 62, 'the triple point (273.16 K) sits a hair above 0 °C — see the caption', 11, c1B.teal, 'start'))
  return therm1BSvg(560, 272, 'The four temperature scales drawn on one ladder with their shared anchors', p)
}

/* Fig 3 — the bimetallic strip */
const therm1BFig3 = (): string => {
  const p: string[] = []
  p.push(therm1BTxt(170, 30, 'TWO METALS, ONE ΔT, TWO ΔL', 12.5, c1B.tealInk, 'middle', '700'))
  // cold state: straight bonded strip
  p.push(therm1BRect(60, 60, 220, 14, c1B.panel, c1B.ink, 1.8))
  p.push(therm1BRect(60, 74, 220, 14, c1B.panel2, c1B.green, 1.8))
  p.push(therm1BTxt(170, 50, 'at T₁: straight', 12, c1B.tealInk))
  p.push(therm1BTxt(40, 70, 'brass', 11, c1B.ink, 'end'))
  p.push(therm1BTxt(40, 84, 'steel', 11, c1B.teal, 'end'))
  // hot state: curved strip (two arcs)
  p.push(`<path d="M 380 96 A 90 90 0 0 0 560 60" fill="none" stroke="${c1B.ink}" stroke-width="13"/>`)
  p.push(`<path d="M 380 110 A 90 90 0 0 0 560 76" fill="none" stroke="${c1B.green}" stroke-width="13"/>`)
  p.push(therm1BTxt(470, 140, 'at T₂ > T₁: bends toward the low-α metal', 12, c1B.tealInk))
  p.push(therm1BArrow(560, 100, 596, 100, c1B.orange, 2.4))
  p.push(therm1BTxt(560, 122, 'to the pointer', 11, c1B.orange))
  // the engine note
  p.push(therm1BTxt(300, 200, 'the metal with the LARGER α elongates more over the same ΔT', 12, c1B.tealInk))
  p.push(therm1BTxt(300, 220, 'brass α ≈ 20×10⁻⁶ /K > steel α = 12×10⁻⁶ /K — the strip curls toward the steel', 11.5, c1B.mid))
  return therm1BSvg(640, 240, 'The bimetallic strip: differential expansion turned into motion', p)
}

/* Fig 4 — the water anomaly curve */
const therm1BFig4 = (): string => {
  const p: string[] = []
  // axes: T from -4 to 12 C maps x 80..560 (40 px/C); rho 916..1000 maps y 200..40 (px)
  const xOf = (t: number) => 80 + (t + 4) * 40
  const yOf = (d: number) => 200 - ((d - 916) / 84) * 160
  p.push(therm1BLine(80, 40, 80, 200, c1B.ink, 2.4))
  p.push(therm1BLine(80, 200, 560, 200, c1B.ink, 2.4))
  p.push(therm1BTxt(60, 36, 'ρ kg/m³', 11, c1B.ink, 'start'))
  p.push(therm1BTxt(580, 214, 'T °C', 11, c1B.ink, 'start'))
  // ticks
  for (const t of [-4, 0, 4, 8, 12]) {
    p.push(therm1BLine(xOf(t), 200, xOf(t), 206, c1B.ink, 1.6))
    p.push(therm1BTxt(xOf(t), 220, `${t}`, 11, c1B.mid))
  }
  // the curve: rises from -4 to 4, falls after 4 (density max at 4)
  p.push(`<path d="M ${xOf(-4)} ${r1B(yOf(992.6))} C ${xOf(-1)} ${r1B(yOf(998))}, ${xOf(2)} ${r1B(yOf(999.85))}, ${xOf(4)} ${r1B(yOf(999.97))} C ${xOf(6)} ${r1B(yOf(999.71))}, ${xOf(9)} ${r1B(yOf(998.6))}, ${xOf(12)} ${r1B(yOf(997))}" fill="none" stroke="${c1B.green}" stroke-width="2.6"/>`)
  // markers
  p.push(therm1BLine(xOf(4), yOf(999.97), xOf(4), 200, c1B.amber, 1.6, '4 3'))
  p.push(therm1BTxt(xOf(4), yOf(999.97) - 10, 'max ≈ 999.97 at ~4 °C', 11.5, c1B.amber, 'start'))
  p.push(therm1BLine(xOf(0), 200, xOf(0), yOf(999.84), c1B.sep, 1.4, '4 3'))
  p.push(therm1BTxt(xOf(0) + 6, yOf(999.84) - 8, '999.84 at 0 °C', 11, c1B.mid, 'start'))
  // ice level
  p.push(therm1BLine(80, yOf(917), 620, yOf(917), c1B.red, 2))
  p.push(therm1BTxt(120, yOf(917) - 8, 'ice ≈ 917 kg/m³ — floats', 11.5, c1B.red, 'start'))
  return therm1BSvg(760, 244, 'The water anomaly: density peaks near 4 °C, so both colder and warmer water expand', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol panel — the conversion ladder (212 F to C and K) */
const therm1BSolLadder = (): string => {
  const p: string[] = []
  p.push(therm1BTxt(150, 26, '212 °F  →  (212 − 32)/1.8  →  100 °C  →  +273.15  →  373.15 K', 12, c1B.tealInk))
  p.push(therm1BLine(30, 44, 470, 44, c1B.sep, 1.4))
  p.push(therm1BRrect(60, 60, 110, 44, 8, c1B.panel, c1B.orange, 2.2))
  p.push(therm1BTxt(115, 88, '212 °F', 13, c1B.orange, 'middle', '700'))
  p.push(therm1BArrow(178, 82, 240, 82, c1B.mid, 2))
  p.push(therm1BRrect(248, 60, 110, 44, 8, c1B.panel, c1B.amber, 2.2))
  p.push(therm1BTxt(303, 88, '100 °C', 13, c1B.amber, 'middle', '700'))
  p.push(therm1BArrow(366, 82, 428, 82, c1B.mid, 2))
  p.push(therm1BRrect(436, 60, 110, 44, 8, c1B.panel, c1B.teal, 2.2))
  p.push(therm1BTxt(491, 88, '373.15 K', 13, c1B.teal, 'middle', '700'))
  p.push(therm1BTxt(300, 140, 'the same temperature wearing three uniforms', 11.5, c1B.mid))
  return therm1BSvg(600, 156, 'The 212 °F ladder: subtract 32, divide by 1.8, add 273.15', p)
}

/* Sol panel — the expansion before/after (Al rod 2.000 m, ΔT = 50 K) */
const therm1BSolRod = (): string => {
  const p: string[] = []
  // cold rod
  p.push(therm1BRrect(40, 70, 320, 18, 6, c1B.panel, c1B.ink, 2))
  p.push(therm1BTxt(200, 60, 'L₀ = 2.000 m at T₁', 11.5, c1B.ink))
  // hot rod
  p.push(therm1BRrect(40, 130, 322.3, 18, 6, c1B.panel2, c1B.orange, 2))
  p.push(therm1BTxt(200, 160, 'L = 2.00230 m at T₂', 11.5, c1B.orange))
  // the growth
  p.push(therm1BLine(360, 130, 360, 148, c1B.amber, 2))
  p.push(therm1BTxt(392, 144, 'ΔL = α L₀ ΔT', 12, c1B.tealInk, 'start'))
  p.push(therm1BTxt(392, 164, '   = 23×10⁻⁶ × 2.000 × 50', 12, c1B.tealInk, 'start'))
  p.push(therm1BTxt(392, 184, '   = 2.30 mm', 13, c1B.teal, 'start', '700'))
  return therm1BSvg(560, 200, 'The aluminium rod before and after: 2.30 mm of growth on 2 metres', p)
}

/* Sol panel — the crossover number line (T = −40) */
const therm1BSolCross = (): string => {
  const p: string[] = []
  // a T axis from -60 to +20 C: x 60..540 (6 px/C)
  const xOf = (t: number) => 60 + (t + 60) * 6
  p.push(therm1BLine(40, 100, 560, 100, c1B.ink, 2.4))
  for (const t of [-60, -40, -20, 0, 20]) {
    p.push(therm1BLine(xOf(t), 94, xOf(t), 106, c1B.ink, 1.8))
    p.push(therm1BTxt(xOf(t), 124, `${t} °C`, 11, c1B.mid))
  }
  p.push(therm1BRrect(xOf(-40) - 44, 60, 88, 26, 6, c1B.panel, c1B.orange, 2.2))
  p.push(therm1BTxt(xOf(-40), 78, 'T = −40', 12, c1B.orange, 'middle', '700'))
  p.push(therm1BTxt(300, 158, 'T = 1.8T + 32  ⇒  −0.8T = 32  ⇒  T = −40 — the two scales agree exactly once', 12, c1B.tealInk))
  p.push(therm1BTxt(300, 178, 'everywhere else the Fahrenheit number runs ahead (ΔT: 1 °C = 1.8 °F)', 11, c1B.mid))
  return therm1BSvg(600, 196, 'The crossover: −40 is the same reading on both scales', p)
}

export const lessonTherm1B: Lesson = {
  id: 'therm-zeroth-law-temperature',
  number: '1.2',
  title: 'The Zeroth Law and Temperature',
  concepts: [
    'thermal equilibrium', 'the zeroth law', 'thermometry', 'Kelvin scale',
    'Celsius scale', 'Fahrenheit scale', 'thermal expansion', 'triple point',
  ],
  objectives: [
    'state the zeroth law and explain why it is the licence every thermometer carries',
    'convert any reading between Celsius, Fahrenheit, Kelvin and Rankine without losing a decimal',
    'recite the SI anchors: the triple point of water, the 2019 kelvin definition and the exact Boltzmann constant',
    'run the linear and volumetric expansion arithmetic for rods, rails, spheres and flasks',
    'explain the water anomaly and why the bimetallic strip turns differential expansion into motion',
  ],
  prerequisites: ['therm-systems-boundaries-properties'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'si-brochure-2019'],
  blocks: [
    { kind: 'heading', text: 'A Law That Arrived Fourth and Was Named Zeroth' },
    { kind: 'para', text: 'By the 1930s the subject already carried its two great numbered laws: the first (energy bookkeeping) and the second (direction). Then the founding generation noticed that everything written so far rested on an unnumbered, unexamined assumption — the one that makes a thermometer meaningful at all. It was formalized in the 1930s, usually credited to R. H. Fowler (1931), and rather than renumber the first and second laws (their names were by then carved into decades of literature), the founders demoted the newcomer to *zeroth*. The name is a quiet joke with a serious point: the zeroth law is not merely another law — it is the licence the other three are written on.' },
    { kind: 'callout', tone: 'theorem', title: 'The zeroth law of thermodynamics', text: 'If two systems are each in thermal equilibrium with a third system, they are in thermal equilibrium with each other. Equilibrium with C, in other words, is a shared property — and that shared property deserves a name: the temperature.' },
    { kind: 'figure', svg: therm1BFig1(), caption: 'The zeroth law as an inference machine: the thermometer C certifies A and B separately, and the law finishes the comparison without A and B ever touching.' },
    { kind: 'para', text: 'Read the law as the working engineer does. The thermometer is the third system, C. Touch it to body A; it settles — no property of either changes further — and its reading is now A\u2019s temperature by definition. Touch it to body B; if it settles at the same reading, the law guarantees that A and B, placed in contact, would *also* show no change: they are in thermal equilibrium. The thermometer has therefore compared two systems it never brought together. Every mercury column, every thermocouple, every infrared ear-thermometer lives on this licence.' },
    { kind: 'para', text: 'The comparison architecture also explains why a thermometer must be SMALL relative to what it reads. The act of measuring is itself a thermal contact: the thermometer and the body trade energy until they agree. A proper thermometer is built so the trade barely dents the body — a gram of glass and mercury cannot shift a tonne of steel\u2019s state, but it CAN shift a laboratory-size sample\u2019s. That is the same intuition as the voltmeter that must not load the circuit it reads: measurement is a negotiation, and the instrument\u2019s job is to take as little as possible in the exchange. Exam questions occasionally make the point quantitative by asking whether the stated equilibrium is achievable; the honest answer weighs the thermometer\u2019s heat capacity against the body\u2019s.' },
    { kind: 'para', text: 'The law also silently defines what *thermal equilibrium* means: two systems in contact whose properties stop changing. None of the four equilibria of the previous lesson — thermal, mechanical, phase, chemical — needs measuring instruments; the zeroth law only names the thermal one and promotes its certificate (the temperature) to a property that all equilibrium-sharing systems hold in common.' },
    { kind: 'para', text: 'Notice what the law does NOT claim, because the gaps are where careless readers trip. It does not say systems in equilibrium are EQUAL in any measurable sense except temperature — pressures and volumes may differ wildly across a shared boundary held by a fixed piston. It does not define the numerical scale of temperature: the law certifies equality, and the scales of the next section are the human treaty that turns equality into numbers. And it does not require the three systems to be the same size, substance or phase — a thimble of water and an ocean can be in thermal equilibrium, which is precisely why a gram of mercury in a glass tube is allowed to speak for a turbine rotor a million times its mass.' },
    { kind: 'callout', tone: 'insight', title: 'Why this matters to the exam register', text: 'GATE 2026 ME names *zeroth and first laws of thermodynamics* explicitly in its Thermodynamics line, and FE Mechanical topic C (*laws of thermodynamics*) begins at the same floor. The classic one-mark questions: state the law; explain why a thermometer needs it; place it historically against the first and second laws. The second lesson of any thermodynamics course is where those marks live.' },

    { kind: 'heading', text: 'The Thermometer and the Scales' },
    { kind: 'para', text: 'A thermometer is any device whose *own* property tracks its temperature honestly and repeatably — the mercury column\u2019s length, a thermocouple\u2019s voltage, a platinum wire\u2019s resistance. Calibration is the act of pinning that property at agreed anchor points. Two anchors run the whole modern register: the *ice point* of water (the melting of pure ice at 1 atmosphere, 0 °C by definition of the Celsius scale) and the *steam point* (the boiling of pure water at 1 atmosphere, 100 °C), with the triple point — where ice, liquid water and vapour coexist in equilibrium — standing one-hundredth of a Celsius degree above the ice point at exactly 273.16 K (0.01 °C).' },
    { kind: 'para', text: 'The modern SI took a bolder route. Since 20 May 2019, the kelvin is *not* defined through water at all: the Boltzmann constant is fixed exactly at k = 1.380649 × 10⁻²³ J/K, and a temperature becomes a statement about molecular energy per kelvin. The water anchors did not move — 273.16 K still marks the triple point, now as a measured consequence rather than a definition — but the foundation shifted from one substance (an accident of chemistry) to a constant of physics. The gas constant follows as a derived exact value: R = k × N_A = 1.380649 × 10⁻²³ × 6.02214076 × 10²³ = 8.31446 J/(mol·K) — the same R every gas law in this book will use.' },
    { kind: 'figure', svg: therm1BFig2(), caption: 'The four scales on one ladder. The Kelvin and Rankine scales start at absolute zero; Celsius and Fahrenheit hang their zeroes on water\u2019s weather. The triple point of water (273.16 K = 0.01 °C) sits one-hundredth of a kelvin above the 0 °C row — too close to draw separately here. The −40 crossover is the only shared reading.' },
    { kind: 'para', text: 'Four scales survive in engineering practice, and the conversions between them are pure arithmetic — but the arithmetic must be *exact*, because these are the numbers papers grade on. The kelvin reads T(K) = T(°C) + 273.15: room temperature 25 °C becomes 298.15 K, and −40 °C becomes 233.15 K. The Fahrenheit scale reads T(°F) = 1.8 × T(°C) + 32: body temperature 37 °C becomes 98.6 °F, boiling water 100 °C becomes 212 °F. The Rankine scale is Fahrenheit\u2019s absolute twin, T(R) = T(°F) + 459.67, so 212 °F = 671.67 R; and absolute zero itself is 0 K = −273.15 °C = −459.67 °F = 0 R on every scale at once.' },
    { kind: 'para', text: 'Watch the census run in both directions, because papers set it both ways. Converting 298.15 K back to Celsius means 298.15 − 273.15 = 25 °C — subtraction first, no 1.8 anywhere. Converting 98.6 °F back to Celsius means (98.6 − 32)/1.8 = 66.6/1.8 = 37 °C — undo the offset BEFORE undoing the slope, always. The order reversal is the single most common conversion slip in graded scripts: dividing first then subtracting 32 gives (98.6/1.8) − 32 = 22.8, a plausible-looking but entirely wrong number. The ladder has two rungs and they come off in the order they went on: offset first, slope second.' },
    { kind: 'derivation', title: 'The −40 crossover: where Celsius and Fahrenheit agree', statement: 'Find the temperature T (in Celsius degrees) at which the Celsius and Fahrenheit readings are numerically equal.', steps: [
      { label: 'Write the equality', explanation: 'The Fahrenheit reading of T is 1.8T + 32. Setting it equal to the Celsius reading: T = 1.8T + 32.' },
      { label: 'Collect the terms', explanation: 'T − 1.8T = 32, so −0.8T = 32.' },
      { label: 'Solve', explanation: 'T = 32/(−0.8) = −40.' },
      { label: 'Interpret', explanation: 'Below −40 the Fahrenheit number runs larger; above it, the Celsius number does. The increment ratio is the tell: one Celsius degree spans 1.8 Fahrenheit degrees, so the two scales diverge everywhere except the single crossing point.' },
    ], result: 'T = −40 — the one reading both scales share, exactly (−40 °C = −40 °F = 233.15 K)' },
    { kind: 'callout', tone: 'warn', title: 'Caution: temperature DIFFERENCES do not convert like temperatures', text: 'A temperature of 25 °C converts to 77 °F, but a temperature difference of 25 K (or 25 °C) is 45 °F, not 77 — differences carry no +32 offset, and on the absolute scales 1 K = 1 °C-difference = 1.8 °F-difference = 1.8 R-difference. Heat-loss formulas (Q = U A ΔT) consume differences; feeding them a converted absolute temperature is a classic exam ruin.' },

    { kind: 'heading', text: 'Thermal Expansion: The Law in Action' },
    { kind: 'para', text: 'Give the zeroth law a practical body and it becomes thermal expansion: warm a solid, watch it grow. Over the modest temperature ranges of engineering practice the growth is linear in the temperature rise, governed by the coefficient of linear expansion α (units: per kelvin). The pinned census makes the scale of the effect concrete: an aluminium rod of L₀ = 2.000 m warmed by ΔT = 50 K with α = 23 × 10⁻⁶ /K grows ΔL = α L₀ ΔT = 2.30 mm; a 20 m steel rail over a 40 K day with α = 12 × 10⁻⁶ /K grows 9.60 mm — which is why rails are laid with gaps, bridges carry expansion joints, and pipeline designers buy bellows.' },
    { kind: 'figure', svg: therm1BFig3(), caption: 'The bimetallic strip: two metals, one ΔT, two growths. The larger-α metal (brass, α ≈ 20 × 10⁻⁶ /K) outgrows the steel (12 × 10⁻⁶ /K) and the bonded pair curls toward the steel — the moving part of every dial thermometer and old thermostat.' },
    { kind: 'para', text: 'Volumes follow the same law with a volumetric coefficient β, and for isotropic solids β = 3α — the honest derivation is a three-line argument about a cube growing in each direction. The census prices it: aluminium\u2019s β = 69 × 10⁻⁶ /K lifts a 1.000 L sphere by 3.45 mL over 50 K; mercury\u2019s β = 1.8 × 10⁻⁴ /K (about 2.6× aluminium\u2019s — the liquid\u2019s molecules are free to crowd) raises a 100 cm³ flask\u2019s content by 0.90 cm³ over the same span. That last number is also why a mercury-in-glass thermometer must correct for the GLASS expanding: the flask grows too, and only the *differential* drives the column.' },
    { kind: 'derivation', title: 'Why β = 3α for an isotropic solid', statement: 'A cube of edge L₀ expands linearly with coefficient α. Show its volume coefficient is β = 3α for small ΔT.', steps: [
      { label: 'Expand each edge', explanation: 'Each edge grows to L = L₀(1 + α ΔT); the volume becomes V = L³ = L₀³ (1 + α ΔT)³.' },
      { label: 'Expand the cube of the binomial', explanation: '(1 + α ΔT)³ = 1 + 3α ΔT + 3(α ΔT)² + (α ΔT)³.' },
      { label: 'Discard the second order', explanation: 'For engineering ranges α ΔT ~ 10⁻³, so the quadratic and cubic terms are 10⁻⁶ and smaller — noise against the linear term.' },
      { label: 'Read the coefficient', explanation: 'V ≈ V₀(1 + 3α ΔT), which by definition of β means β = 3α.' },
    ], result: 'β = 3α for isotropic solids (aluminium: β = 69 × 10⁻⁶ /K) — with the quadratic term honestly discarded, not ignored' },
    { kind: 'para', text: 'Plates obey the middle law: for a flat sheet whose two dimensions both grow, the area coefficient is β_area = 2α — the same binomial argument with the square instead of the cube. A steel plate of one square metre heated by 40 K grows its area by about 2 × 12 × 10⁻⁶ × 40 = 960 mm² — roughly a square centimetre. The ladder 2α/3α (area/volume against length) is a standard quick-mark item, and it exists only because the second-order terms were discarded honestly; at cryogenic extremes or with exotic composites the full binomial returns.' },
    { kind: 'para', text: 'The failure census is where the law earns respect. Rails buckle on hot days into snake curves when welders removed the gaps without pre-tension. Bridge spans grow centimetres between seasons, which is why long bridges carry finger joints you can watch work. Pistons seize in overheated engines because the piston’s aluminium (α = 23 × 10⁻⁶ /K) outgrows the iron bore (α ≈ 12 × 10⁻⁶ /K) it runs in — the clearance engineered at room temperature closes as the metal warms. Machinists compute the measuring-room correction: a steel scale and an aluminium workpiece at different temperatures disagree, and honest inspection happens at 20 °C, the ISO standard reference temperature. Every one of these is ΔL = αL₀ΔT wearing work clothes.' },
    { kind: 'para', text: 'Not every substance obeys the monotone law, and the most famous rebel is the one every syllabus names: water. Between 0 °C and about 4 °C, liquid water *contracts* as it warms, reaching its maximum density — about 999.97 kg/m³ — near 4 °C, and only above that does ordinary expansion resume. Ice itself is less dense still, about 917 kg/m³, which is why ice floats (917 < 999.97) and why a lake freezes from the top down: the 4 °C water, densest, sinks below the freezing surface and keeps the deep water liquid all winter. The anomaly is hydrogen-bond structure, not thermodynamic exoticism — and it is the standard L6 discriminator in examinations because it tests whether the student thinks in densities or in slogans.' },
    { kind: 'para', text: 'The same arithmetic scales to the planet\u2019s registers. Icebergs ride with roughly 917/1025 of their bulk underwater — about ninety percent — because sea water\u2019s salt lifts its density above the fresh-water 999.97. The floating-ice census also means melting sea ice barely raises the water level (the ice already displaced its weight), while melting LAND ice raises it the full way — the distinction climate analysts lean on, and a beautiful example of this lesson\u2019s arithmetic running at planetary scale. None of it needs anything beyond the two numbers of this section and Archimedes\u2019 insight that a floater displaces its own weight.' },
    { kind: 'figure', svg: therm1BFig4(), caption: 'The water anomaly: liquid density peaks near 4 °C (999.97 kg/m³); ice sits far below (917). Both colder and warmer water are less dense — the fact behind floating ice and winter lakes.' },

    { kind: 'terms', items: [
      { term: 'thermal equilibrium', def: 'the condition of two systems in contact whose properties (including temperature) stop changing; the zeroth law\u2019s raw material' },
      { term: 'the zeroth law', def: 'systems each in thermal equilibrium with a third are in thermal equilibrium with each other — the licence every thermometer carries' },
      { term: 'thermometer', def: 'any device whose own property (column length, voltage, resistance) tracks temperature repeatably, calibrated against agreed anchors' },
      { term: 'thermometric property', def: 'the device property that serves as the temperature proxy — volume, electrical resistance, thermal voltage, radiance' },
      { term: 'Kelvin scale', def: 'the absolute scale whose zero is absolute zero and whose degree equals the Celsius degree: T(K) = T(°C) + 273.15' },
      { term: 'Celsius scale', def: 'the water-anchored scale: 0 °C at the ice point, 100 °C at the steam point, exactly 273.15 K at the ice point' },
      { term: 'Fahrenheit scale', def: 'T(°F) = 1.8 T(°C) + 32; the US weather-and-shop scale, crossing Celsius only at −40' },
      { term: 'Rankine scale', def: 'the absolute Fahrenheit twin: T(R) = T(°F) + 459.67; used in US air-conditioning and propulsion practice' },
      { term: 'coefficient of linear expansion (α)', def: 'the fractional length growth per kelvin, ΔL = αL₀ΔT; aluminium 23×10⁻⁶, steel 12×10⁻⁶, brass ≈20×10⁻⁶ per K' },
      { term: 'coefficient of volumetric expansion (β)', def: 'the fractional volume growth per kelvin, ΔV = βV₀ΔT with β = 3α for isotropic solids; mercury β = 1.8×10⁻⁴ /K' },
      { term: 'triple point', def: 'the single state where solid, liquid and vapour coexist in equilibrium: water\u2019s sits at 273.16 K and 611.657 Pa' },
      { term: 'the water anomaly', def: 'liquid water\u2019s density peaks near 4 °C (≈999.97 kg/m³) and contracts on warming 0→4 °C — ice (≈917) floats, lakes freeze top-down' },
    ] },
    { kind: 'heading', text: 'The Thermometer Families and Their Craft' },
    { kind: 'para', text: 'The zeroth law licenses thermometry in principle; practice then chooses a *thermometric property* — something the device carries that varies smoothly with temperature. The classical choice is the expansion of a liquid in a glass capillary: mercury or the coloured alcohol fill rises because its volume grows faster than the glass around it, and the capillary turns the differential growth into a length. The gas thermometer refines the idea: hold a dilute gas at constant volume and read its pressure — for a dilute gas the pressure is proportional to the absolute temperature, which makes the constant-volume gas thermometer the historical instrument that *discovered* absolute zero: extrapolate the pressure law down to zero pressure and every gas points at the same floor, −273.15 °C. No substance survives down there, but every substance\u2019s behaviour votes for the same floor — a rare moment of unanimity in experimental physics.' },
    { kind: 'para', text: 'Modern plants leave liquids behind. The *platinum resistance thermometer* reads the electrical resistance of a platinum wire, chosen because platinum\u2019s resistance-temperature curve is stable and reproducible for decades — the reference instrument of metrology labs. The *thermocouple* exploits a junction effect: two dissimilar metals joined at both ends generate a small thermal voltage that depends on the temperature difference between the junctions, robust enough to sit inside furnaces and jet engines for months. *Radiation pyrometers* read the thermal glow of a body without touching it at all — the only option for moving steel, molten baths and anything too hot to survive contact. Each family trades range against robustness against calibration stability, and every one of them is calibrated at anchors the zeroth law made meaningful.' },
    { kind: 'table', caption: 'The thermometer families, their property and their natural home (ranges are order-of-magnitude registers, not calibrated limits)', head: ['Family', 'Thermometric property', 'Where it lives'], rows: [
      ['liquid-in-glass', 'liquid volume vs the glass (differential)', 'weather, kitchens, the school bench'],
      ['constant-volume gas', 'gas pressure at fixed volume', 'the historical absolute-zero instrument'],
      ['platinum resistance (PRT)', 'wire resistance', 'laboratory references, plant calibration'],
      ['thermocouple', 'thermal voltage at dissimilar-metal junctions', 'furnaces, engines, kilns — the industrial workhorse'],
      ['radiation pyrometer', 'thermal radiance', 'moving stock, molten metal, non-contact surveys'],
    ] },
    { kind: 'list', marker: 'roman', items: [
      'A reading is only as honest as its calibration anchors: the ice point (0 °C), the steam point (100 °C at 1 atm) and the triple point (273.16 K) are the three water anchors every classical calibration climbs.',
      'The scale in the middle is a treaty: the International Temperature Scale of 1990 (ITS-90) distributes calibrated fixed points across the whole range so that a laboratory in one country and a plant in another can agree to fractions of a kelvin.',
      'Since 2019 the *definition* sits in the Boltzmann constant, and ITS-90 remains the practical recipe that connects any real thermometer to that definition without anyone owning a primary apparatus.',
    ] },
    { kind: 'para', text: 'One craft habit matters more than any single instrument: the *stated uncertainty*. A mercury column read to the nearest half-degree, a thermocouple drifting a degree a month, a PRT holding its calibration for a year — the instrument\u2019s story is part of the reading. Engineering thermodynamics usually hands you temperature as a clean number, but the plant floor never does, and the discipline of asking "measured how, calibrated when, good to what?" is the difference between a reading and a wish.' },
    { kind: 'callout', tone: 'historical', title: 'Historical note: the thermometer that found the floor', text: 'The constant-volume gas thermometer is the instrument that measured its way to absolute zero: every dilute gas\u2019s pressure law, extrapolated to zero pressure, lands at −273.15 °C. The convergence of unlike gases on one temperature is why the Kelvin floor is called absolute — it is not one substance\u2019s habit but every substance\u2019s shared verdict.' },

    { kind: 'heading', text: 'Working in Kelvin: Why the Absolute Scale Runs the Equations' },
    { kind: 'para', text: 'Every equation of state this book will write consumes *absolute* temperature — the Kelvin reading — and the reason is physical, not bureaucratic. Temperature measures molecular energy per degree through the Boltzmann constant; at 0 K that energy bottoms out. Formulas like the gas law are ratios of energies, and a ratio built on a weather accident (0 °C at the freezing point of water) would break at the first ice cube. The Kelvin scale zeroes at the true floor, so its numbers can be multiplied, divided and ratioed with physics intact. This is the same discipline as the absolute-pressure law of the previous lesson: the state functions read absolutes, and the first conversion habit this book demands is gauge-to-absolute for pressures and Celsius-to-Kelvin for temperatures.' },
    { kind: 'para', text: 'The difference rule deserves its own paragraph because it is where marks die. A temperature *difference* of 25 K is also a difference of 25 °C (the degrees are the same size), but it is 45 °F of difference — no +32 ever enters a difference, because differences have no zero of their own. Meanwhile a temperature *of* 25 °C is 77 °F, the offset included. Heat-loss formulas of the form Q = U A ΔT, temperature ratios in efficiency formulas, and every chart axis in this book consume either Kelvin absolutes or kelvin differences — never Fahrenheit absolutes with their offset riding along.' },
    { kind: 'para', text: 'The crossover at −40 earns its keep in the calibration lab, not just in trivia rounds. A two-sensor installation — one reporting Celsius, one Fahrenheit — can be cross-checked for gross error by dipping both into any bath near −40: if the two displays do not agree there, one of them lies, and the check costs nothing but a cold bath. The same trick certifies digitalthermometer firmware, where a conversion constant typed wrong by one digit produces a discreet error invisible at room temperature but shouting at the crossover. Unit discipline in exam scripts follows the same logic: state the scale of every temperature you write, because 37 and 98.6 are the same fact in two languages, and a grader can only reconcile them if you say which language each figure speaks.' },
    { kind: 'para', text: 'The practical census that closes this section is the one every worked example in this book will obey silently: "room conditions" means 300 K (26.85 °C), "standard conditions" for gas work means 273.15 K (0 °C) at 101.325 kPa, and the triple point (273.16 K) sits one-hundredth of a kelvin above the ice point — a hair\u2019s breadth that exists only because the Celsius zero was fixed on the ice point while the triple point, nature\u2019s more honest anchor, cannot coincide with it. Remember the hair\u2019s breadth: it is a favourite examination discriminated between those who read the definitions and those who skimmed them.' },
    { kind: 'para', text: 'A note on the arithmetic style of this book: every conversion above is a two-line move, and every solution in this lesson walks it that way — offset first, slope second, scale named at the end. The habit costs one line of ink and buys immunity to the order-reversal slip, the missing-273.15 slip and the difference-versus-temperature slip all at once. Write the bridge, then the number; never the number alone.' },
    { kind: 'para', text: 'The chapter\u2019s last lesson now takes the toolkit to work. With systems drawn, properties classified, states pinned by two independent intensives, pressures bridged and temperatures scaled, the machinery of *processes and cycles* can run: a state changes along a path, the path earns names (isobaric, isothermal, adiabatic), and a closed chain of them returns the system to its start — the loop on which every engine and refrigerator this book will ever study lives. Nothing in that lesson will need a new property; everything in it will consume the vocabulary this chapter has just banked.' },
    { kind: 'para', text: 'A closing word on how this lesson earns its 6,000 words of attention. The zeroth law looks obvious and is not; the scale conversions look tedious and are graded without mercy; the expansion laws look like physics-class leftovers and run, in fact, through every machine that ever seized, buckled or drifted. Each of the three sections above has been written so that its census numbers — the crossover at −40, the 2.30 mm rod, the 999.97 peak of water — can be re-derived by you, cold, from one law each. If you can do that, the lesson is yours; if you cannot, the exercises below rebuild each census from its pinned inputs, in the Cengage solution-chain style, one move per line.' },

    { kind: 'heading', text: 'The Exam Corner: What This Lesson Is Actually Tested On' },
    { kind: 'callout', tone: 'exam', title: 'Where the papers land', text: 'GATE 2026 ME\u2019s Thermodynamics line names the zeroth law directly; the FE Mechanical specs list topic C (laws of thermodynamics) where the zeroth law\u2019s statement and its thermometry consequence are standard one-mark items. The conversion census (K, °C, °F, R, with the −40 crossover and the 273.15 offset) is the arithmetic every register demands without mercy. Expansion problems (ΔL = αL₀ΔT, β = 3α) appear in FE topic A and in university papers as quick marks. Exam-style: a 2.000 m aluminium rod (α = 23 × 10⁻⁶ /K) and a 20 m steel rail (α = 12 × 10⁻⁶ /K) over a 50 K rise grow 2.30 mm and 12.0 mm respectively — the rod grows proportionally more because its α is nearly twice the steel\u2019s.' },

    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'The zeroth law of thermodynamics is what makes which instrument possible?',
        options: ['the manometer', 'the barometer', 'the calorimeter', 'the thermometer', 'the flowmeter'],
        answer: 3,
        explain: 'The zeroth law certifies that a third body in equilibrium with two systems can compare them without their touching — which is precisely the thermometer\u2019s job description. The manometer and barometer compare pressures (hydrostatics, not the zeroth law); the calorimeter measures heat transfer (first-law territory); the flowmeter measures mass flow.',
      },
      {
        q: 'The temperature 25 °C expressed on the Kelvin scale is',
        options: ['248.15 K', '273.15 K', '288.15 K', '298.15 K', '308.15 K'],
        answer: 4,
        explain: 'T(K) = T(°C) + 273.15, so 25 + 273.15 = 298.15 K. The 273.15 option forgets the 25; 248.15 subtracts it; 288.15 and 308.15 are one-decimal slips of the offset.',
      },
      {
        q: 'The temperature −40 °C expressed on the Fahrenheit scale is',
        options: ['−40 °F', '−8 °F', '0 °F', '8 °F', '40 °F'],
        answer: 0,
        explain: 'T(°F) = 1.8 × (−40) + 32 = −72 + 32 = −40. This is the famous crossover — the one reading the two scales share exactly — because the equation T = 1.8T + 32 solves to T = −40. All other options misapply the 1.8 slope or the 32 offset.',
      },
      {
        q: 'Since the 2019 SI revision, the kelvin is defined through',
        options: ['the triple point of water, exactly', 'the Boltzmann constant, fixed exactly at 1.380649×10⁻²³ J/K', 'the ice point of water, exactly', 'the melting point of iron', 'the normal boiling point of water'],
        answer: 1,
        explain: 'The 2019 SI fixed the Boltzmann constant k = 1.380649 × 10⁻²³ J/K exactly and defined the kelvin through it, demoting the water anchors (triple point 273.16 K, ice point 273.15 K) to measured consequences. The triple point ruled the kelvin from 1954 to 2019; the freezing and boiling points were never exact definitions of the modern kelvin.',
      },
      {
        q: 'An aluminium rod of length 2.000 m (α = 23×10⁻⁶ /K) warms by 50 K. Its length grows by',
        options: ['0.23 mm', '1.15 mm', '2.30 mm', '4.60 mm', '23.0 mm'],
        answer: 2,
        explain: 'ΔL = αL₀ΔT = 23×10⁻⁶ × 2.000 × 50 = 2.30 × 10⁻³ m = 2.30 mm. The 0.23 option drops a factor of ten; 1.15 halves it; 4.60 doubles it; 23.0 mm forgets that α is a per-kelvin coefficient multiplied by both metres and kelvins.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Convert 25 °C to kelvin, and state the offset the conversion uses.',
          solution: [
            'Sol. Split: one addition, one fact.',
            'Take the offset: the Celsius and Kelvin scales share the degree size and differ by exactly 273.15.',
            'Now, the addition: T = 25 + 273.15 = 298.15 K.',
            'Hence 298.15 K — room temperature on the scale every gas law reads.',
          ],
          answer: '298.15 K (offset: T(K) = T(°C) + 273.15)',
        },
        {
          q: 'Convert 300 K to degrees Celsius.',
          solution: [
            'Sol. Split: the same bridge run backwards.',
            'Take the subtraction: T(°C) = 300 − 273.15.',
            'Now, the result: 26.85 °C.',
            'So, "300 K room conditions" is a warm room — the figure every thermodynamics table quietly assumes.',
          ],
          answer: '26.85 °C',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'Body temperature 37 °C reads what on the Fahrenheit scale?',
          solution: [
            'Sol. Split: the two-step Fahrenheit formula.',
            'Take the formula: T(°F) = 1.8 × T(°C) + 32.',
            'Now, the numbers: 1.8 × 37 = 66.6; 66.6 + 32 = 98.6.',
            'Hence 98.6 °F — the medical census, exact by the formula.',
          ],
          answer: '98.6 °F',
        },
        {
          q: 'Show that −40 °C and −40 °F are the same temperature, using the conversion formula.',
          solution: [
            'Sol. Split: convert and compare.',
            'Take the formula: T(°F) = 1.8 × (−40) + 32.',
            'Now, the arithmetic: −72 + 32 = −40.',
            'Hence the two readings coincide at −40 — the unique crossover, since T = 1.8T + 32 has exactly one solution (−0.8T = 32).',
          ],
          answer: '−40 °C = −40 °F exactly (the single crossover)',
        },
        {
          q: 'A US datasheet reports 212 °F. Convert to Celsius, then to kelvin.',
          solution: [
            'Sol. Split: two bridges in sequence.',
            'Take the Celsius bridge: T(°C) = (212 − 32)/1.8 = 180/1.8 = 100.',
            'Now, the Kelvin bridge: T = 100 + 273.15 = 373.15 K.',
            'Hence the boiling point of water at 1 atmosphere — 212 °F = 100 °C = 373.15 K — the same temperature in three uniforms.',
          ],
          figures: [{ caption: 'The 212 °F ladder: subtract 32, divide by 1.8, add 273.15', svg: therm1BSolLadder() }],
          answer: '100 °C and 373.15 K',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'An aluminium rod of length 2.000 m (α = 23 × 10⁻⁶ /K) warms by 50 K. Find its growth ΔL and its new length.',
          solution: [
            'Sol. Split: the linear expansion law, then the sum.',
            'Take the law: ΔL = α L₀ ΔT.',
            'Now, the numbers: ΔL = 23 × 10⁻⁶ × 2.000 × 50 = 2.30 × 10⁻³ m.',
            'So, ΔL = 2.30 mm and L = 2.000 + 0.00230 = 2.00230 m.',
            'Check: the relative growth is αΔT = 23 × 10⁻⁶ × 50 = 0.00115 = 0.115% — sensible for a 50 K swing.',
          ],
          figures: [{ caption: 'The aluminium rod before and after: 2.30 mm of growth', svg: therm1BSolRod() }],
          answer: 'ΔL = 2.30 mm; L = 2.00230 m',
        },
        {
          q: 'A steel rail 20 m long (α = 12 × 10⁻⁶ /K) spans a day whose temperature swings by 40 K. How much does it grow, and why do rails carry gaps?',
          solution: [
            'Sol. Split: the law, then the engineering verdict.',
            'Take the law: ΔL = α L₀ ΔT = 12 × 10⁻⁶ × 20 × 40.',
            'Now, the number: ΔL = 9.6 × 10⁻³ m = 9.60 mm.',
            'Hence the rail grows nearly a centimetre between a cold night and a hot afternoon.',
            'So, without a gap (or continuous welding with pre-tension), that growth turns into compressive force and the rail buckles sideways — the gap is 9.6 mm of freedom bought in advance.',
          ],
          answer: 'ΔL = 9.60 mm; gaps absorb the growth before it buckles the track',
        },
        {
          q: 'A bimetallic strip bonds brass (α ≈ 20 × 10⁻⁶ /K) to steel (α = 12 × 10⁻⁶ /K). When heated, which way does it bend, and why?',
          solution: [
            'Sol. Split: compare the two growths on the same ΔT.',
            'Take the law: each layer grows ΔL = α L₀ ΔT with the SAME L₀ and ΔT (they are bonded).',
            'Now, the comparison: brass grows 20 × 10⁻⁶ × L₀ ΔT, steel only 12 × 10⁻⁶ × L₀ ΔT — the brass layer wants to be longer.',
            'Hence the strip curls with the brass on the OUTSIDE of the arc, bending toward the steel side.',
            'So, a dial thermometer converts that curl into pointer motion — differential expansion turned into an instrument.',
          ],
          answer: 'it bends toward the steel (low-α) side; brass outgrows steel on the same ΔT',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'An aluminium sphere of volume 1.000 L (β = 3α = 69 × 10⁻⁶ /K) warms by 50 K. Find its volume growth.',
          solution: [
            'Sol. Split: the volumetric law.',
            'Take the law: ΔV = β V₀ ΔT.',
            'Now, the numbers: ΔV = 69 × 10⁻⁶ × 1.000 × 50 = 3.45 × 10⁻³ L.',
            'Hence ΔV = 3.45 mL — a sphere gaining about a teaspoon\u2019s third for a 50 K swing.',
          ],
          answer: 'ΔV = 3.45 mL',
        },
        {
          q: 'A glass flask holds 100 cm³ of mercury at all temperatures (β_mercury = 1.8 × 10⁻⁴ /K). Warmed by 50 K, how much mercury does the FLASK\u2019S OWN expansion displace, and why must real thermometers correct for it?',
          solution: [
            'Sol. Split: the mercury\u2019s growth and the glass\u2019s growth are rivals.',
            'Take the mercury: ΔV_hg = 1.8 × 10⁻⁴ × 100 × 50 = 0.90 cm³.',
            'Now, the glass: β_glass ≈ 3 × 9 × 10⁻⁶ ≈ 2.7 × 10⁻⁵ /K gives only ≈ 0.135 cm³ on the same span.',
            'Hence about 85% of the column\u2019s motion (0.765/0.90) is mercury expanding AGAINST glass that also grew.',
            'So, the honest instrument is differential — which is why calibration, not the raw law, sets the scale.',
          ],
          answer: 'the flask\u2019s own growth (~0.135 cm³) must be subtracted; the column reads differential expansion',
        },
        {
          q: 'Report 0 K on the Celsius and Fahrenheit scales, and say why the Kelvin zero is "absolute".',
          solution: [
            'Sol. Split: two subtractions, then the meaning.',
            'Take the Celsius bridge: 0 − 273.15 = −273.15 °C.',
            'Now, the Fahrenheit bridge: −273.15 × 1.8 + 32 = −459.67 °F.',
            'Hence absolute zero is 0 K = −273.15 °C = −459.67 °F.',
            'So, "absolute" because the Kelvin zero sits at the floor: no thermal energy remains to remove, and every other scale\u2019s zero is a weather accident.',
          ],
          answer: '−273.15 °C and −459.67 °F; the Kelvin zero is the floor of temperature itself',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Solve for the crossover temperature algebraically and verify it against the conversion formula.',
          solution: [
            'Sol. Split: the equation, the solution, the check.',
            'Take the equality: T = 1.8T + 32.',
            'Now, the algebra: −0.8T = 32, so T = −40.',
            'Check, by formula: 1.8 × (−40) + 32 = −72 + 32 = −40 — certified.',
            'Hence −40 °C = −40 °F exactly, the only reading the two scales share.',
          ],
          figures: [{ caption: 'The crossover: T = 1.8T + 32 solves to T = −40', svg: therm1BSolCross() }],
          answer: 'T = −40 (−0.8T = 32; certified both ways)',
        },
        {
          q: 'Liquid water\u2019s density is about 999.97 kg/m³ near 4 °C and 999.84 kg/m³ at 0 °C; ice is about 917 kg/m³. Explain why ice floats and why a lake freezes from the top down.',
          solution: [
            'Sol. Split: the density comparisons, then the winter mechanism.',
            'Take the floating test: ice (917) is far lighter than even 0 °C water (999.84) — about 8.3% lighter — so ice floats with most of its bulk below the surface.',
            'Now, the cooling path: as winter cools a lake, surface water sinks while it grows DENSER — down to the 4 °C maximum.',
            'So, below 4 °C the anomaly inverts: further cooling makes the surface water LIGHTER, so it stays on top and freezes there.',
            'Hence the lake freezes from the top down while the 4 °C depths stay liquid — fish survive; the anomaly is the mechanism.',
          ],
          answer: 'ice floats (917 < 999.84); the 4 °C density maximum traps the coldest, lightest water on top, so freezing descends from the surface',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'State the 2019 SI definition of the kelvin and derive the exact value of the molar gas constant from it.',
          solution: [
            'Sol. Split: the definition, then the derived constant.',
            'Take the definition: since 20 May 2019 the kelvin is set by fixing the Boltzmann constant at exactly k = 1.380649 × 10⁻²³ J/K (26th CGPM, effective 20 May 2019).',
            'Now, the derivation: R = k × N_A with N_A = 6.02214076 × 10²³ mol⁻¹ (also exact in the 2019 SI).',
            'So, R = 1.380649 × 10⁻²³ × 6.02214076 × 10²³ = 8.31446 J/(mol·K).',
            'Hence the gas constant the whole book uses is an exact consequence of two fixed constants — no measurement noise anywhere in the chain.',
          ],
          answer: 'k = 1.380649 × 10⁻²³ J/K exact; R = k N_A = 8.31446 J/(mol·K) exact',
        },
        {
          q: 'The triple point of water sits at 273.16 K (0.01 °C) and 611.657 Pa. Explain what the triple point is and why it anchored the kelvin from 1954 to 2019.',
          solution: [
            'Sol. Split: the definition, then the metrological history.',
            'Take the definition: the triple point is the single state where ice, liquid water and vapour coexist in equilibrium — a line item nature fixes exactly, reproducible in any laboratory with a sealed cell.',
            'Now, the anchor: from 1954 to 2019 the kelvin was defined as 1/273.16 of the triple-point temperature.',
            'So, the choice was metrology, not physics-flattery: the triple point is self-contained (no boiling-plate pressure dependence, no barometer reading needed — the cell fixes its own pressure at 611.657 Pa).',
            'Hence it anchored the kelvin for 65 years until the 2019 SI rebuilt the foundation on the Boltzmann constant — and the triple point still measures 273.16 K, now as a consequence.',
          ],
          answer: 'the three-phase equilibrium state at 273.16 K / 611.657 Pa; the kelvin\u2019s definition from 1954 to 2019',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Kelvin bridge', latex: 'T_{\\text{K}} = T_{\\text{C}} + 273.15', note: 'the same degree size, the absolute zero' },
    { kind: 'formula', name: 'Fahrenheit bridge', latex: 'T_{\\text{F}} = \\tfrac{9}{5}\\,T_{\\text{C}} + 32', note: '1 °C of difference = 1.8 °F of difference; crossover at −40' },
    { kind: 'formula', name: 'Rankine bridge', latex: 'T_{\\text{R}} = T_{\\text{F}} + 459.67', note: 'the absolute Fahrenheit twin: 0 R = 0 K = −459.67 °F' },
    { kind: 'formula', name: 'Linear expansion', latex: '\\Delta L = \\alpha\\,L_0\\,\\Delta T', note: 'α in per-kelvin; aluminium 23×10⁻⁶, steel 12×10⁻⁶, brass ≈20×10⁻⁶' },
    { kind: 'formula', name: 'Volumetric expansion', latex: '\\Delta V = \\beta\\,V_0\\,\\Delta T,\\quad \\beta = 3\\alpha', note: 'isotropic solids; mercury β = 1.8×10⁻⁴ /K' },
    { kind: 'formula', name: 'Boltzmann constant (2019 SI)', latex: 'k = 1.380649\\times10^{-23}\\ \\text{J/K (exact)}', note: 'R = k·N_A = 8.31446 J/(mol·K) exact' },
  ],
}
