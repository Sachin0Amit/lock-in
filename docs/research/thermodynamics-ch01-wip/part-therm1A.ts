import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat A — lesson 1.1 'Systems, Boundaries, Properties'
 * Thermodynamics ch.1 'The Energy Worldview' (the book's FIRST written
 * lesson; EXAM-GAP LANE RUN 7, the ALL-SUBJECTS rotation slot 7:
 * engineering/thermodynamics — authored orchestrator-solo after the
 * gateway's empty-response wall killed both seat launches, the run-5/6
 * precedent).
 *
 * Every arithmetic fact is pinned in
 * docs/research/thermodynamics-ch01-wip/pin_check_thermo1.py (112/112
 * GREEN, run before any prose). Official ground this fire:
 * GATE 2026 ME syllabus Section 3 (gate2026.iitg.ac.in, ME_2026_Syllabus.pdf,
 * the Thermodynamics line transcribed verbatim) and the NCEES FE Mechanical
 * CBT specs (ncees.org, item 11 'Thermodynamics', 10-15 questions, topics
 * A-K). STUDY-NEVER-REPRODUCE: every figure, Illustration, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* seat A palette + font (the DLD slate census — 11 library-wide hexes) */
/* ------------------------------------------------------------------ */
const c1A = {
  ink: '#1e293b', // primary text — slate ink
  mid: '#64748b', // mid text — slate secondary
  teal: '#059669', // secondary structure, captions
  tealInk: '#334155', // slate ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#7c3aed', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#2563eb', // structure strokes — boxes, axes, node circles
  panel: '#e2e8f0', // light slate fill
  panel2: '#e2e8f0', // light slate fill
  sep: '#94a3b8', // light separators
  faint: '#94a3b8', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#ffffff',
}
const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1A = (v: number): number => Math.round(v * 10) / 10

/* ------------------------------------------------------------------ */
/* therm1A SVG helpers (plain text only — no $, minus is U+2212)       */
/* ------------------------------------------------------------------ */
const therm1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f1A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const therm1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1A.ink, w = 2.2, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const therm1ADot = (x: number, y: number, color = c1A.ink, r = 3.5): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const therm1ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const therm1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c1A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return therm1ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1A(x2)},${r1A(y2)} ${r1A(bx + px * 4.5)},${r1A(by + py * 4.5)} ${r1A(bx - px * 4.5)},${r1A(by - py * 4.5)}" fill="${color}"/>`
}

const therm1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* ------------------------------------------------------------------ */
/* body figures                                                        */
/* ------------------------------------------------------------------ */

/* Fig 1 — the system taxonomy: closed / open / isolated */
const therm1AFig1 = (): string => {
  const parts: string[] = []
  const panels: Array<{ x: number; name: string; sub: string }> = [
    { x: 12, name: 'CLOSED SYSTEM', sub: 'energy crosses, mass does not' },
    { x: 272, name: 'OPEN SYSTEM', sub: 'both mass and energy cross' },
    { x: 532, name: 'ISOLATED SYSTEM', sub: 'nothing crosses the boundary' },
  ]
  for (const p of panels) {
    parts.push(therm1ATxt(p.x + 105, 26, p.name, 13, c1A.tealInk, 'middle', '700'))
    parts.push(therm1ATxt(p.x + 105, 44, p.sub, 11, c1A.mid, 'middle'))
    // the boundary (dashed) and the system (solid)
    parts.push(therm1ARect(p.x + 12, 62, 186, 128, c1A.paper, c1A.sep, 1.6))
    parts.push(`<rect x="${r1A(p.x + 30)}" y="${r1A(84)}" width="150" height="84" rx="10" fill="${c1A.panel}" stroke="${c1A.green}" stroke-width="2.4" stroke-dasharray="6 4"/>`)
    // a few gas molecules inside
    const dots: Array<[number, number]> = [[70, 108], [95, 122], [120, 100], [145, 126], [88, 146], [130, 144], [158, 108], [62, 130]]
    for (const [dx, dy] of dots) parts.push(therm1ADot(p.x + dx, dy, c1A.teal, 3))
  }
  // panel 1: energy arrow crosses, mass does not (a wall mark)
  parts.push(therm1AArrow(105, 216, 105, 178, c1A.amber, 2.6))
  parts.push(therm1ATxt(105, 234, 'energy only', 11.5, c1A.amber))
  parts.push(therm1ALine(196, 202, 216, 202, c1A.red, 2.4))
  parts.push(therm1ALine(196, 212, 216, 212, c1A.red, 2.4, ''))
  parts.push(therm1ATxt(170, 240, 'mass: no path', 11, c1A.red))
  // panel 2: mass in, mass out, energy out
  parts.push(therm1AArrow(278, 200, 316, 200, c1A.teal, 2.6))
  parts.push(therm1ATxt(292, 220, 'mass in', 11, c1A.teal))
  parts.push(therm1AArrow(452, 200, 490, 200, c1A.teal, 2.6))
  parts.push(therm1ATxt(486, 220, 'mass out', 11, c1A.teal, 'start'))
  parts.push(therm1AArrow(377, 178, 377, 140, c1A.amber, 2.6))
  parts.push(therm1ATxt(400, 148, 'energy', 11, c1A.amber, 'start'))
  // panel 3: nothing crosses — a closed switch mark
  parts.push(therm1ALine(600, 202, 622, 202, c1A.red, 2.6))
  parts.push(therm1ALine(600, 214, 622, 214, c1A.red, 2.6))
  parts.push(therm1ATxt(636, 212, 'no crossing', 11, c1A.red, 'start'))
  return therm1ASvg(760, 252, 'The three system classes: closed, open, isolated', parts)
}

/* Fig 2 — the piston-cylinder closed system */
const therm1AFig2 = (): string => {
  const p: string[] = []
  // cylinder walls
  p.push(therm1ARect(150, 48, 14, 178, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ARect(256, 48, 14, 178, c1A.panel, c1A.ink, 2.2))
  // gas region (the system)
  p.push(therm1ARect(164, 92, 92, 134, c1A.panel, 'none', 0))
  p.push(therm1ARect(164, 92, 92, 134, 'none', c1A.red, 2.2))
  // molecules
  for (const [dx, dy] of [[180, 110], [206, 124], [232, 108], [188, 148], [222, 150], [238, 132], [176, 168], [212, 182], [236, 176], [198, 196]] as Array<[number, number]>) p.push(therm1ADot(dx, dy, c1A.teal, 3))
  // piston slab
  p.push(therm1ARect(164, 56, 92, 36, c1A.panel2, c1A.green, 2.4))
  p.push(therm1ALine(164, 74, 256, 74, c1A.green, 1.6))
  // load arrow on the piston
  p.push(therm1AArrow(210, 8, 210, 48, c1A.orange, 2.6))
  p.push(therm1ATxt(236, 20, 'load', 11.5, c1A.orange, 'start'))
  // labels
  p.push(therm1ATxt(210, 122, 'the system:', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(therm1ATxt(210, 138, 'the gas inside', 12, c1A.tealInk))
  p.push(therm1ATxt(318, 108, 'boundary (red)', 11.5, c1A.red, 'start'))
  p.push(therm1ALine(286, 104, 312, 104, c1A.red, 1.6, ''))
  p.push(therm1ATxt(318, 134, 'piston: movable boundary', 11.5, c1A.ink, 'start'))
  p.push(therm1ATxt(318, 158, 'surroundings: everything outside', 11.5, c1A.mid, 'start'))
  p.push(therm1ATxt(150, 100, 'mass stays in', 11.5, c1A.teal, 'end'))
  p.push(therm1ATxt(150, 118, 'energy may cross', 11.5, c1A.amber, 'end'))
  return therm1ASvg(540, 252, 'A piston-cylinder device: the gas is the system, the piston is a movable boundary', p)
}

/* Fig 3 — the continuum idea, molecular view versus continuum view */
const therm1AFig3 = (): string => {
  const p: string[] = []
  // left: molecular view
  p.push(therm1ARect(16, 40, 300, 150, c1A.paper, c1A.sep, 1.6))
  p.push(therm1ATxt(166, 28, 'MOLECULAR VIEW', 12.5, c1A.tealInk, 'middle', '700'))
  const mol: Array<[number, number]> = [
    [44, 62], [78, 74], [110, 58], [148, 70], [184, 62], [220, 78], [256, 64], [288, 76],
    [52, 100], [90, 112], [126, 96], [166, 108], [204, 98], [242, 110], [278, 102],
    [60, 140], [96, 152], [136, 140], [176, 150], [214, 142], [252, 154], [284, 144],
    [70, 176], [110, 184], [150, 178], [192, 184], [232, 180], [268, 184],
  ]
  for (const [dx, dy] of mol) p.push(therm1ADot(dx, dy, c1A.teal, 3))
  // a gap annotation
  p.push(therm1AArrow(120, 84, 96, 104, c1A.orange, 2))
  p.push(therm1ATxt(150, 88, 'mean free path ~ 68 nm', 11, c1A.orange, 'start'))
  // right: continuum view
  p.push(therm1ARect(404, 40, 300, 150, c1A.paper, c1A.sep, 1.6))
  p.push(therm1ATxt(554, 28, 'CONTINUUM VIEW', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(therm1ARect(422, 58, 264, 114, c1A.panel, 'none', 0))
  // smooth iso-density curves (dashed) sweeping down-right
  p.push(`<path d="M 422 96 C 480 88, 560 92, 686 116" fill="none" stroke="${c1A.teal}" stroke-width="2"/>`)
  p.push(`<path d="M 422 128 C 486 122, 566 126, 686 146" fill="none" stroke="${c1A.teal}" stroke-width="2"/>`)
  p.push(`<path d="M 422 158 C 492 154, 570 158, 686 168" fill="none" stroke="${c1A.teal}" stroke-width="2"/>`)
  p.push(therm1ATxt(554, 76, 'density = a smooth function of position', 11.5, c1A.ink))
  p.push(therm1ATxt(554, 164, 'no molecules, only fields', 11, c1A.mid))
  // bottom note
  p.push(therm1ATxt(380, 224, 'air at 0 °C, 101.325 kPa: ~2.69×10⁷ molecules fit in a 1 μm cube — about 14.7 mean free paths to a side', 11.5, c1A.tealInk))
  return therm1ASvg(740, 244, 'The continuum assumption: molecules versus smooth fields', p)
}

/* Fig 4 — pressure measurement: barometer and U-tube gauge */
const therm1AFig4 = (): string => {
  const p: string[] = []
  p.push(therm1ATxt(150, 18, 'THE BAROMETER', 12.5, c1A.tealInk, 'middle', '700'))
  p.push(therm1ATxt(560, 26, 'THE U-TUBE GAUGE', 12.5, c1A.tealInk, 'middle', '700'))
  // left: barometer
  p.push(therm1ARect(120, 44, 26, 176, c1A.paper, c1A.ink, 2.2))
  p.push(`<rect x="122" y="60" width="22" height="140" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ALine(146, 206, 240, 206, c1A.ink, 2.4))
  p.push(therm1ARect(96, 206, 148, 26, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ATxt(170, 224, 'mercury pool', 11, c1A.tealInk))
  // column height h
  p.push(therm1ALine(100, 60, 100, 206, c1A.amber, 1.6, '4 3'))
  p.push(therm1ALine(96, 60, 104, 60, c1A.amber, 1.6))
  p.push(therm1ALine(96, 206, 104, 206, c1A.amber, 1.6))
  p.push(therm1ATxt(72, 136, 'h ≈ 760 mm', 12, c1A.amber, 'end'))
  p.push(therm1ATxt(180, 36, 'vacuum above the column', 11, c1A.mid))
  p.push(therm1ATxt(180, 252, 'P_atm = ρ g h ≈ 101.4 kPa at 760 mm', 12, c1A.tealInk))
  // right: U-tube
  p.push(therm1ARect(470, 70, 120, 80, c1A.paper, c1A.ink, 2.2))
  p.push(therm1ATxt(530, 116, 'the vessel', 11.5, c1A.ink))
  p.push(therm1ALine(508, 150, 508, 218, c1A.ink, 2.2))
  p.push(therm1ALine(572, 150, 572, 218, c1A.ink, 2.2))
  p.push(therm1ALine(508, 218, 572, 218, c1A.ink, 2.2))
  p.push(`<rect x="510" y="176" width="20" height="42" fill="${c1A.panel}" stroke="none"/>`)
  p.push(`<rect x="560" y="164" width="10" height="54" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ALine(484, 176, 508, 176, c1A.amber, 1.6, '4 3'))
  p.push(therm1ALine(588, 164, 572, 164, c1A.amber, 1.6, '4 3'))
  p.push(therm1ATxt(452, 172, 'h', 12.5, c1A.amber, 'end'))
  p.push(therm1ATxt(600, 160, 'h', 12.5, c1A.amber, 'start'))
  p.push(therm1ATxt(530, 252, 'P_gauge = ρ g h — open end sees P_atm', 12, c1A.tealInk))
  p.push(therm1ATxt(530, 96, 'gas at P_abs', 11, c1A.teal))
  return therm1ASvg(740, 272, 'Pressure measurement: the mercury barometer and the U-tube manometer', p)
}

/* ------------------------------------------------------------------ */
/* solution figures                                                    */
/* ------------------------------------------------------------------ */

/* Sol panel builder — a barometer column with a marked height */
const therm1ASolBaro = (hmm: number, pKpa: string, cap: string): string => {
  const p: string[] = []
  const topY = 206 - (hmm / 1000) * 190
  p.push(therm1ARect(70, 34, 24, 172, c1A.paper, c1A.ink, 2))
  p.push(`<rect x="72" y="${r1A(topY)}" width="20" height="${r1A(206 - topY)}" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ARect(48, 206, 140, 24, c1A.panel, c1A.ink, 2))
  p.push(therm1ALine(44, topY, 106, topY, c1A.amber, 1.6, '4 3'))
  p.push(therm1ATxt(112, topY - 8, `h = ${hmm} mm`, 12, c1A.amber, 'start'))
  p.push(therm1ATxt(118, 252, `P = ρ g h = ${pKpa}`, 12.5, c1A.tealInk))
  p.push(therm1AArrow(200, 20, 200, 44, c1A.orange, 2.2))
  p.push(therm1ATxt(224, 28, 'vacuum', 10.5, c1A.mid, 'start'))
  return therm1ASvg(300, 270, cap, p)
}

/* Sol panel builder — a loaded piston with its force census */
const therm1ASolPiston = (): string => {
  const p: string[] = []
  p.push(therm1ARect(60, 60, 14, 150, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ARect(186, 60, 14, 150, c1A.panel, c1A.ink, 2.2))
  p.push(therm1ARect(74, 96, 112, 114, c1A.panel, c1A.red, 2.2))
  p.push(therm1ARect(74, 66, 112, 30, c1A.panel2, c1A.green, 2.4))
  p.push(therm1AArrow(130, 20, 130, 60, c1A.orange, 2.6))
  p.push(therm1ATxt(158, 34, 'P = 200 kPa', 12, c1A.orange, 'start'))
  p.push(therm1ATxt(130, 146, 'the gas', 12, c1A.tealInk))
  p.push(therm1ATxt(230, 88, 'd = 0.10 m', 12, c1A.ink, 'start'))
  p.push(therm1ALine(186, 96, 224, 96, c1A.sep, 1.4, '3 3'))
  p.push(therm1ATxt(230, 116, 'A = π/4 × d²', 12, c1A.ink, 'start'))
  p.push(therm1ATxt(230, 136, '  = 0.0078540 m²', 12, c1A.ink, 'start'))
  p.push(therm1ATxt(230, 156, 'F = P × A', 12, c1A.ink, 'start'))
  p.push(therm1ATxt(230, 176, '  = 1570.8 N', 12.5, c1A.teal, 'start', '700'))
  return therm1ASvg(350, 236, 'The piston-force census: pressure times area', p)
}

/* Sol panel builder — a U-tube manometer with a marked water column */
const therm1ASolMano = (): string => {
  const p: string[] = []
  p.push(therm1ARect(84, 40, 108, 66, c1A.paper, c1A.ink, 2.2))
  p.push(therm1ATxt(138, 78, 'the vessel', 11.5, c1A.ink))
  p.push(therm1ALine(110, 106, 110, 200, c1A.ink, 2.2))
  p.push(therm1ALine(166, 106, 166, 200, c1A.ink, 2.2))
  p.push(therm1ALine(110, 200, 166, 200, c1A.ink, 2.2))
  p.push(`<rect x="112" y="150" width="18" height="50" fill="${c1A.panel}" stroke="none"/>`)
  p.push(`<rect x="154" y="130" width="10" height="70" fill="${c1A.panel}" stroke="none"/>`)
  p.push(therm1ALine(70, 150, 110, 150, c1A.amber, 1.6, '4 3'))
  p.push(therm1ALine(186, 130, 166, 130, c1A.amber, 1.6, '4 3'))
  p.push(therm1ATxt(62, 144, '0.20 m', 11.5, c1A.amber, 'end'))
  p.push(therm1ATxt(138, 232, 'P_gauge = 1000 × 9.81 × 0.20', 12, c1A.tealInk))
  p.push(therm1ATxt(138, 252, '         = 1962 Pa ≈ 1.96 kPa', 12.5, c1A.teal, '', '700'))
  return therm1ASvg(280, 270, 'The water manometer: a 0.20 m column weighs 1962 Pa', p)
}

export const lessonTherm1A: Lesson = {
  id: 'therm-systems-boundaries-properties',
  number: '1.1',
  title: 'Systems, Boundaries, Properties',
  concepts: [
    'system and boundary', 'closed system', 'open system', 'isolated system',
    'intensive property', 'extensive property', 'continuum', 'state',
  ],
  objectives: [
    'draw the boundary of any device and classify the system as closed, open or isolated, saying exactly what crosses',
    'classify any property as intensive or extensive and build specific properties from extensive pairs',
    'state the state postulate and count how many independent intensive properties fix a simple compressible state',
    'convert between gauge, absolute and vacuum readings without losing a sign',
    'run the barometer and the U-tube manometer as arithmetic instruments and test when the continuum assumption is honest',
  ],
  prerequisites: ['mech-the-free-body-diagram-the-engineers-first-instrument'],
  sources: ['gate2026-me-syllabus', 'fe-mechanical-specs', 'cengel-boles-toc'],
  blocks: [
    { kind: 'heading', text: 'Why the Engineer Owns the Energy Ledger' },
    { kind: 'para', text: 'Open any syllabus that names thermodynamics — the GATE 2026 Mechanical Engineering paper opens its thermal-sciences section with the line *Thermodynamic systems and processes*, and the NCEES Fundamentals of Engineering exam devotes a whole block to *properties of ideal gases and pure substances* before it lets a candidate touch a single cycle. Both registers start in the same place because every power plant, refrigerator, engine and air-conditioner is, in the end, an accounting problem: energy moves, and the engineer is the accountant who must say exactly how much moved, across exactly which line, at exactly whose expense. Thermodynamics is the discipline that makes that accounting honest.' },
    { kind: 'para', text: 'The word *system* is doing the accounting work here. Before a single balance can be written, someone must decide what counts as *inside* and what counts as *outside* — and that decision, drawn on paper as a boundary, is the first instrument of the subject. This lesson builds the three instruments that every later chapter assumes: the system-and-boundary vocabulary that fixes what we are accounting for, the property vocabulary that fixes how we describe what we are accounting for, and the pressure-and-temperature vocabulary that fixes the two most-read numbers on any plant floor. The zeroth law and temperature measurement complete the toolkit in the next lesson; processes and cycles follow in the third.' },
    { kind: 'callout', tone: 'exam', title: 'Where the examiners land on this material', text: 'GATE 2026 ME, Section 3, names *thermodynamic systems and processes; properties of pure substances* as the opening of its Thermodynamics line — questions routinely ask for absolute-versus-gauge pressure arithmetic and for system classification on turbine/piston devices. The FE Mechanical specs list topics A (*properties of ideal gases and pure substances*), C (*laws of thermodynamics*) and D (*processes*) — the classification and pressure material of this lesson feeds all three. University papers open with the same two moves: define the system, then read the gauge.' },
    { kind: 'terms', items: [
      { term: 'system', def: 'the quantity of matter or the region in space chosen for study — everything else in the universe is the surroundings' },
      { term: 'boundary', def: 'the (real or imagined, fixed or movable) surface that separates the system from its surroundings; zero thickness, no volume, carries no property values' },
      { term: 'surroundings', def: 'everything outside the boundary; the system plus its surroundings together form the universe' },
      { term: 'closed system (control mass)', def: 'a system of fixed mass — no matter crosses the boundary, though energy may' },
      { term: 'open system (control volume)', def: 'a region in space through which mass crosses the boundary as well as energy — a turbine casing, a pipe junction, a compressor' },
      { term: 'isolated system', def: 'a system that exchanges neither mass nor energy with its surroundings — the idealised thermos flask' },
      { term: 'property', def: 'any macroscopic characteristic of a system whose value depends only on the current state, not on the path that arrived there — pressure, temperature, density, volume' },
      { term: 'intensive property', def: 'a property independent of the size (mass) of the system — pressure, temperature, density; dividing the system in half leaves it unchanged' },
      { term: 'extensive property', def: 'a property whose value is the sum over the parts — mass, total volume, total energy; doubling the system doubles it' },
      { term: 'specific property', def: 'an extensive property divided by the mass — specific volume, specific energy; the specific form is intensive' },
      { term: 'continuum', def: 'the idealisation that matter is spread smoothly through space with no molecular gaps — valid whenever the device scale dwarfs the mean free path' },
      { term: 'state', def: 'the condition of a system described by the values of its properties at an instant; when none of the properties changes with time, the state is fixed' },
      { term: 'equilibrium', def: 'the condition in which no property of the system changes with time when the system is isolated from its surroundings' },
    ] },
    { kind: 'heading', text: 'Systems and Their Boundaries' },
    { kind: 'para', text: 'A *system* is said to be whatever we choose to study; the choice is ours, but once made, the accounting must respect it. The boundary is the accountant\u2019s line: zero thickness, no volume, drawn on the device or imagined in space, and — this is the liberating part — drawn wherever it makes the arithmetic easiest. A boundary may be fixed (a rigid tank), movable (the face of a piston), real (the casing of a turbine) or entirely imaginary (a slice cut through a flowing pipe). What the boundary controls is the traffic: which quantities are allowed to cross, and which are locked inside.' },
    { kind: 'figure', svg: therm1AFig1(), caption: 'The three system classes. Traffic through the boundary decides the class: energy only (closed), mass and energy (open), nothing at all (isolated).' },
    { kind: 'para', text: 'The classification turns on exactly one question: what crosses? If mass is locked inside but energy may pass — through the walls as heat, or through a shaft or a moving piston as work — the system is **closed** (the older name, *control mass*, says the same thing from the mass\u2019s point of view: we follow a fixed lump of stuff). If mass crosses too — a turbine swallowing steam and coughing it out, a compressor inhaling air — the system is **open** (a *control volume*: we watch a region, not a lump). If nothing crosses, not even energy, the system is **isolated**. No physical isolation is perfect, so the isolated system is an idealisation that earns its keep in thought experiments — and in the statements of the second law, which is why it is introduced here and honoured later.' },
    { kind: 'list', marker: 'roman', items: [
      'For example, the gas trapped behind a sealed piston: no mass crosses the piston face or the cylinder walls, so the gas is a closed system — while the piston itself is a movable boundary that can pass energy as work.',
      'For example, the steam turbine of a power station: steam flows in and out continuously, so the turbine interior is an open system; the accounting is done per unit time (kg/s) rather than per fixed mass.',
      'For example, coffee in a well-stoppered vacuum flask over a few minutes: no mass leaves and, to the accuracy that matters over those minutes, no energy either — an approximately isolated system, honest as long as the minutes stay few.',
    ] },
    { kind: 'figure', svg: therm1AFig2(), caption: 'The piston-cylinder device, the closed-system workhorse. The red line is the boundary: it rides with the piston, so the mass inside never changes even as the volume does.' },
    { kind: 'callout', tone: 'insight', title: 'The boundary is a decision, not a fact', text: 'The same physical machine can be a closed or an open system depending on where you draw. Draw the boundary around a fixed slug of air in a duct and you have a closed system; draw it around the duct section and you have an open one. Neither drawing is wrong — each serves a different balance. Choosing the boundary that makes the balance simplest is a genuine engineering skill, and it is learned by drawing dozens of them.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: the piston is not the system', text: 'In the piston-cylinder device the system is the GAS, not the piston. The piston is a movable piece of the surroundings that pushes on the boundary. Papers love this trap: a question will hand you the piston\u2019s mass and ask for the gas pressure — the correct move is a force balance on the piston as a free body (the engineering-mechanics lesson you may have read first), followed by the reading of the result as the gas\u2019s boundary pressure.' },

    { kind: 'heading', text: 'Properties: Intensive, Extensive, Specific' },
    { kind: 'para', text: 'A *property* is any macroscopic characteristic whose value depends only on the system\u2019s current condition — never on the history of how the system got there. Pressure, temperature, density, mass and total volume are all properties; work and heat deliberately are not, because their values depend on the path taken between states, not on the states themselves. That state-versus-path divide is seeded here and harvested in the third lesson of this chapter, where it makes the cyclic integral of internal energy vanish.' },
    { kind: 'para', text: 'The first classification of properties is by size-sensitivity. Divide a system in half, in equilibrium, and inspect each half. Whatever has kept its value is **intensive** — pressure, temperature, density, every ratio of two extensive quantities. Whatever has been cut in half is **extensive** — mass, total volume, total internal energy. The third class is built, not divided: a **specific property** is an extensive property divided by the mass, and the specific form is intensive by construction.' },
    { kind: 'derivation', title: 'Why a specific property is intensive though its parents are extensive', statement: 'Take an extensive property X of a system of mass m, and define the specific property x = X/m. Show that x is intensive.', steps: [
      { label: 'Scale the system', explanation: 'Imagine two copies of the system side by side, each of mass m and property X, in mutual equilibrium so that no pressure or temperature gradient exists between them.' },
      { label: 'Add the extensives', explanation: 'The combined system has mass 2m and property 2X — that is precisely what extensive means.' },
      { label: 'Form the ratio', explanation: 'The specific property of the combined system is x = (2X)/(2m) = X/m — identical to each copy\u2019s value.' },
      { label: 'Conclude', explanation: 'The value of x survives any scaling of the system, which is the definition of an intensive property. Densities, specific volumes, specific heats and specific energies all inherit this guarantee.' },
    ], result: 'x = X/m is intensive for any extensive pair (X, m) — the mass division strips the size-dependence exactly' },
    { kind: 'table', caption: 'The classification census, with the pairs that feed the specific forms', head: ['Intensive (size-blind)', 'Extensive (size-proportional)', 'The specific form (intensive)'], rows: [
      ['pressure P', 'total volume V', 'v = V/m (specific volume)'],
      ['temperature T', 'mass m', '— (m itself is the divisor)'],
      ['density ρ', 'total energy E', 'e = E/m (specific energy)'],
      ['specific volume v', 'total internal energy U', 'u = U/m'],
      ['density ρ', 'total heat supplied Q', 'q = Q/m'],
    ] },
    { kind: 'para', text: 'Density and specific volume deserve their own sentence each. The **density** ρ is mass per unit volume, ρ = m/V, measured in kg/m³ in SI; the **specific volume** v is its exact reciprocal, v = V/m = 1/ρ, measured in m³/kg. Both describe the same compactness — the reciprocal pairing exists because thermodynamicists almost always follow a unit mass, while engineers almost always size a tank.' },
    { kind: 'example', title: 'A tank of 0.40 m³ holds 8.0 kg of a gas. Report the density and the specific volume.', steps: [
      'Sol. Split: two reciprocals, both from the same pair (m = 8.0 kg, V = 0.40 m³).',
      'Now, the density: ρ = m/V = 8.0/0.40 = 20 kg/m³.',
      'So, the specific volume: v = V/m = 0.40/8.0 = 0.05 m³/kg.',
      'Check: v = 1/ρ = 1/20 = 0.05 — the reciprocal law holds, as it must.',
    ], answer: 'ρ = 20 kg/m³ and v = 0.05 m³/kg — exact reciprocals of each other' },
    { kind: 'example', title: 'An oil storage cell of volume 0.15 m³ is filled with 120 kg of oil. Report ρ and v.', steps: [
      'Sol. The same two reciprocals with the oil\u2019s numbers.',
      'Take the density: ρ = 120/0.15 = 800 kg/m³ — the familiar figure for the light oils.',
      'Now, the specific volume: v = 0.15/120 = 0.00125 m³/kg.',
      'Hence the pair (800, 0.00125): the oil packs 800 kg into every cubic metre, and each kilogram owns a thousand and a quarter cubic millimetres.',
    ], answer: 'ρ = 800 kg/m³, v = 0.00125 m³/kg' },

    { kind: 'heading', text: 'How Many Numbers Fix a State?' },
    { kind: 'para', text: 'Fixing the *state* of a system means listing enough property values that nothing else about the system can surprise you. For the simple compressible systems this book studies — a gas or liquid whose only work mode is the pushing of a piston — the answer is remarkably cheap, and it is the foundation every later chapter stands on.' },
    { kind: 'callout', tone: 'definition', title: 'The state postulate', text: 'The state of a simple compressible system is fixed by specifying two independent intensive properties. Every other intensive property then takes a definite value — the equation of state is the ledger that maps the chosen pair onto all the rest.' },
    { kind: 'para', text: 'The word *independent* carries the load. Two properties are independent if neither can be computed from the other. For a single-phase gas, pressure and temperature qualify: knowing them fixes everything else. But boil the liquid and enter the two-phase region, and the pair (P, T) locks together — at 1 atmosphere, water boils at 100 °C and at no other temperature, so specifying both tells you nothing new. Inside that dome, the honest independent pair is (P, v) or (T, v). The equation of state and the two-phase dome are pure-substance material (chapter 3 of this book); what this lesson banks is the counting rule: two, and they must be independent.' },
    { kind: 'para', text: 'A system is in **equilibrium** when, isolated from its surroundings, nothing about it changes with time. That single sentence unpacks into four equilibria that must all hold: *thermal* (no temperature gradient — nothing flows as heat), *mechanical* (no pressure imbalance — the piston stops moving), *phase* (the phase mix is stable — no liquid quietly evaporating), and *chemical* (no reaction creeping forward). Thermodynamic properties — the kind the state postulate counts — are defined only for equilibrium states, and every *process* in the next lesson is written as a chain of equilibrium states held close together. Equilibrium is not stillness of the molecules; it is stillness of the *properties*.' },

    { kind: 'heading', text: 'The Continuum Bargain' },
    { kind: 'para', text: 'Thermodynamics talks about pressure and temperature at a point, but pressure and temperature are — strictly — molecular statistics: trillions of tiny impacts and collisions averaged. The **continuum** idealisation is the bargain that lets us ignore the trillions: as long as the region we care about contains enough molecules, we may pretend matter is spread smoothly and speak of density at a point without counting anything. When is the bargain honest? The census is brutal in its clarity.' },
    { kind: 'figure', svg: therm1AFig3(), caption: 'The continuum bargain. Left: the molecular truth — molecules, gaps, a mean free path of about 68 nm. Right: the engineering fiction that succeeds whenever the device scale dwarfs the gaps.' },
    { kind: 'para', text: 'Air at 0 °C and 101.325 kPa carries about 2.69 × 10¹⁹ molecules in a cubic centimetre — the Loschmidt count — which is 2.69 × 10¹⁶ per cubic millimetre and 2.69 × 10⁷ per cubic micrometre. A cubic micrometre of air therefore holds some twenty-seven million molecules even though it is only about fourteen mean free paths to a side (the mean free path at these conditions is about 68 nm, and 1 μm / 68 nm ≈ 14.7). Twenty-seven million voters is an election with a stable result: the density computed in that cube does not flicker as molecules enter and leave. The continuum bargain holds for every device on an engineering bench — it fails only in the rarefied reaches above about 90 km of altitude, where satellite orbits live and re-entry vehicles fly in gas that is, molecularly speaking, nearly empty. For everything this book studies, the bargain holds.' },
    { kind: 'callout', tone: 'insight', title: 'Why the bargain is an engineering superpower', text: 'Because of the continuum idealisation, thermodynamicists may write ρ(x, y, z), P(x, y, z), T(x, y, z) — smooth fields — and calculus applies. Derivatives, integrals, differential balances: the entire machinery of chapters 2 and 4 runs on this one licence. The molecular truth never left; it is merely averaged beyond caring.' },

    { kind: 'heading', text: 'Pressure and Its Three Readings' },
    { kind: 'para', text: 'Pressure is the normal force pushed on a unit area, P = F/A (SI unit: the pascal, 1 Pa = 1 N/m² — one newton spread over a square metre is a whisper; engineers speak in kilopascals and bars because the pascal is so small). The definition is worth a careful read: the force must be *normal* to the surface — a fluid at rest carries no shear — and it acts *inward*, pushing on whatever surface contains it.' },
    { kind: 'para', text: 'The subtlety that every examination tests is that pressure comes with three readings and two zeroes. The **absolute pressure** is measured from absolute zero — a perfect vacuum — and it is the reading that enters every gas law. The **gauge pressure** is measured from the local atmosphere: it is what a tyre gauge reports, zero when the tyre is flat at sea level despite the 101,325 Pa pressing on the inside. The **vacuum reading** is the amount by which the absolute pressure sits *below* the atmosphere, reported as a positive number. The bridge between them is one line of arithmetic, and the sign is where the marks are won and lost.' },
    { kind: 'equation', latex: 'P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}', note: 'the one-line bridge; a vacuum gauge reports P_vac = P_atm − P_abs, so P_abs = P_atm − P_vac' },
    { kind: 'para', text: 'Work the bridge on the pinned census. A vessel whose gauge reads 250 kPa on a day when the atmosphere is 101.325 kPa holds an absolute pressure of 101.325 + 250 = **351.325 kPa**. The same bridge with a vacuum gauge reading 40 kPa gives 101.325 − 40 = **61.325 kPa**. Push the vacuum gauge to 95 kPa — a respectable lab vacuum — and the absolute pressure is 101.325 − 95 = **6.325 kPa**: ninety-four percent of the air is gone, and the gauge is still reading "95" as if it were a large number. Reading gauges without the bridge is how plants mislabel vacuum lines.' },
    { kind: 'para', text: 'The standard atmosphere is the bridge\u2019s fixed reference: 1 atm = 101,325 Pa exactly = 1.01325 bar = 760 torr = 14.6959 psi. The mercury barometer measures it directly, and the measurement is pure hydrostatics.' },
    { kind: 'table', caption: 'The pressure-unit census every plant floor speaks (all rows anchored to 1 atm = 101,325 Pa exactly)', head: ['Unit', 'One of them equals', 'Where you meet it'], rows: [
      ['pascal (Pa)', '1 N/m²', 'the SI unit; the one every equation reads'],
      ['kilopascal (kPa)', '1,000 Pa', 'gauge faces, thermodynamic tables'],
      ['bar', '100,000 Pa exactly', 'European plant nameplates (1 atm = 1.01325 bar)'],
      ['atmosphere (atm)', '101,325 Pa exactly', 'the reference both zeroes hang from'],
      ['torr / mm Hg', '101,325/760 = 133.322 Pa', 'vacuum work, the barometer itself'],
      ['psi', '6,894.76 Pa', 'US-gauge hardware (1 atm = 14.6959 psi)'],
      ['metre of water', '1000 × 9.81 × 1 = 9,810 Pa', 'hydraulic head, low-range gauges'],
    ] },
    { kind: 'para', text: 'Read the census like an engineer, not a tourist. The bar and the atmosphere sit close together (1.01325 apart) but their zeroes differ — a vessel at "2 bar gauge" and "2 atm gauge" differ by 2,650 Pa, which is real money in a compressor audit. The torr exists because the barometer made it natural: vacuum engineers still say "down to 10 millitorr" where thermodynamicists would say 1.33 Pa. And the metre-of-water row is why tall draft tubes belong to low-pressure work — a 10 m water column spans just under one atmosphere, which is exactly the height a water barometer would need.' },
    { kind: 'para', text: 'One habit closes this section. Whenever a problem hands you a pressure, ask two questions before touching a formula: *which zero?* and *which unit?* The first question routes the reading through the bridge (gauge and vacuum readings must be converted to absolute before any equation of state will accept them); the second routes it through the census above. Every wrong pressure in an exam script fails one of those two questions, never the arithmetic itself.' },
    { kind: 'callout', tone: 'warn', title: 'Caution: equations of state read absolute pressure only', text: 'The ideal-gas law, the steam tables, the property charts of chapter 3 — every one of them consumes ABSOLUTE pressure. Feeding them a gauge reading is not a rounding error; it can be an error of 101 kPa — an atmosphere\u2019s worth. The classic casualty is the tyre-pressure problem: a tyre at "2 bar gauge" holds about 3 bar absolute (2.013 + 1.013), and using 2 in PV = nRT misses the gas mass by a third. Convert first, compute second.' },
    { kind: 'para', text: 'Where does temperature fit into this lesson? Only as a name: the second intensive property every state pair will lean on. Temperature has earned its own lesson rather than a paragraph because its foundations — what "same temperature" even means, and why a thermometer is allowed to certify anything at all — hide one of the deepest ideas in the whole subject: a law so foundational it was named *zeroth* only after three other laws had already claimed their numbers. That story, and the scale conversions every paper demands, are the next lesson\u2019s work.' },
    { kind: 'figure', svg: therm1AFig4(), caption: 'The two classical pressure instruments. The barometer balances the atmosphere against a mercury column; the U-tube gauge balances the vessel against the open end, and the height difference is the gauge pressure.' },
    { kind: 'derivation', title: 'The barometer column: why 760 mm of mercury is one atmosphere', statement: 'A glass tube, closed at the top and evacuated above the mercury, stands in a pool of mercury open to the atmosphere. Find the column height h that balances the atmospheric pressure P_atm.', steps: [
      { label: 'Isolate the column', explanation: 'Take the mercury column of height h and cross-section A as the free body. Above it: the evacuated tube top, contributing zero pressure.' },
      { label: 'Write the weight', explanation: 'The column weighs W = ρ g (h A) — density times gravity times volume — and the atmosphere pushes up on the pool beneath it with force P_atm × A, transmitted through the connected liquid.' },
      { label: 'Balance the forces', explanation: 'Equilibrium of the column: P_atm × A = ρ g h A. The area cancels — the balance is per unit area, which is why the barometer\u2019s reading is a length.' },
      { label: 'Solve and census', explanation: 'h = P_atm/(ρ g). With ρ = 13,600 kg/m³, g = 9.81 m/s² and P_atm = 101,325 Pa: h = 101,325/(13,600 × 9.81) ≈ 0.7597 m — call it 760 mm. Running the arithmetic the other way, a full 760 mm at g = 9.81 weighs 13,600 × 9.81 × 0.760 = 101,396 Pa ≈ 101.4 kPa, within a whisker of the standard atmosphere.' },
    ], result: 'h = P_atm/(ρ g) ≈ 760 mm of mercury — the definition of one atmosphere read backwards' },
    { kind: 'para', text: 'The U-tube manometer runs the same hydrostatics as a *differential* instrument: one leg sees the vessel, the other sees the open atmosphere, and the height difference h between the two liquid surfaces is exactly the gauge pressure of the vessel — P_gauge = ρ g h. With water (ρ = 1000 kg/m³) instead of mercury, a h = 0.20 m column weighs 1000 × 9.81 × 0.20 = 1962 Pa ≈ 1.96 kPa: water manometers trade the convenience of a small instrument for the inconvenience of needing a tall one, which is why mercury\u2019s 13.6× density bought the compact laboratory instrument.' },
    { kind: 'example', title: 'A piston of diameter 0.10 m rides in a cylinder whose gas sits at 200 kPa absolute. What force does the gas push on the piston with?', steps: [
      'Sol. Split: area first, then force.',
      'Take the area: A = π/4 × d² = π/4 × (0.10)² = 0.0078540 m².',
      'Now, the force: F = P × A = 200,000 Pa × 0.0078540 m² = 1570.8 N.',
      'Hence the gas pushes up on the piston with about 1.57 kN — a 160-kg dead weight\u2019s worth of force from a palm-sized piston.',
    ], figures: [{ caption: 'The piston-force census for the 0.10 m piston at 200 kPa', svg: therm1ASolPiston() }], answer: 'F = P A = 1570.8 N ≈ 1.57 kN, acting normal to the piston face' },
    { kind: 'example', title: 'A barometer in the laboratory stands at 755 mm of mercury (ρ = 13,600 kg/m³, g = 9.81 m/s²). Report the day\u2019s atmospheric pressure.', steps: [
      'Sol. The barometer equation read forwards: P = ρ g h.',
      'Now, the arithmetic: P = 13,600 × 9.81 × 0.755 = 100,729 Pa.',
      'So, the atmosphere that day is 100.73 kPa — about 0.6% shy of the standard 101.325, an honest weather-drift figure.',
    ], figures: [{ caption: 'The 755-mm column: 13,600 × 9.81 × 0.755 = 100,729 Pa', svg: therm1ASolBaro(755, '100,729 Pa ≈ 100.73 kPa', 'A 755-mm barometer column weighs 100.73 kPa') }], answer: 'P_atm ≈ 100.73 kPa that day' },
    { kind: 'example', title: 'A vessel is fitted with an open U-tube water manometer. The height difference between the two legs is 0.20 m. What is the vessel\u2019s gauge pressure?', steps: [
      'Sol. The manometer balance: P_gauge = ρ g h for the water column.',
      'Take the numbers: ρ = 1000 kg/m³, g = 9.81 m/s², h = 0.20 m.',
      'Now, the product: P_gauge = 1000 × 9.81 × 0.20 = 1962 Pa ≈ 1.96 kPa.',
      'Check: the same height in mercury would read 13.6 × 1.96 ≈ 26.7 kPa — the density factor is the whole difference between the two instruments.',
    ], figures: [{ caption: 'The 0.20 m water column weighs 1962 Pa', svg: therm1ASolMano() }], answer: 'P_gauge = 1962 Pa ≈ 1.96 kPa' },
    { kind: 'quiz', title: 'Self-check', items: [
      {
        q: 'A turbine in a steam plant swallows 40 kg/s of steam and exhausts the same flow. As a thermodynamic system, the turbine interior is',
        options: ['an open system — mass and energy both cross its boundary', 'a closed system, because the steam comes back out unchanged', 'an isolated system, since the casing separates it from the surroundings', 'a closed system with a moving boundary, like a piston-cylinder', 'not a thermodynamic system at all, because mass flows through it'],
        answer: 0,
        explain: 'Mass crosses the boundary continuously (in and out), and energy crosses with it — the definition of an open system (a control volume). The closed-system label fails because mass is NOT fixed inside; the isolated label fails because both mass and energy clearly cross; the piston-cylinder label fails because there is no sealed fixed lump; and a steady-flow device is precisely the classic example of an open system, so the last option is self-contradictory.',
      },
      {
        q: 'A vessel gauge reads 250 kPa on a day when the barometer stands at 101.325 kPa. The absolute pressure in the vessel is',
        options: ['148.675 kPa', '250.000 kPa', '351.325 kPa', '101.325 kPa', '451.325 kPa'],
        answer: 2,
        explain: 'The bridge is P_abs = P_atm + P_gauge = 101.325 + 250 = 351.325 kPa. The 148.675 option subtracts instead of adding (the vacuum bridge, misapplied); the 250 option forgets the atmosphere entirely — a gauge reading, not an absolute pressure; the 101.325 option is just the atmosphere itself; and 451.325 adds the atmosphere twice.',
      },
      {
        q: 'Which of the following is an extensive property?',
        options: ['pressure', 'temperature', 'density', 'specific volume', 'volume'],
        answer: 4,
        explain: 'Volume adds when systems are joined and halves when the system is halved — the definition of extensive. Pressure, temperature and density keep their values under that halving test (intensive), and specific volume — volume over mass — is intensive by construction because the size cancels in the ratio.',
      },
      {
        q: 'A mercury barometer stands at 760 mm (ρ = 13,600 kg/m³, g = 9.81 m/s²). The pressure it reports is approximately',
        options: ['98.1 kPa', '101.4 kPa', '103.4 kPa', '105.1 kPa', '99.3 kPa'],
        answer: 1,
        explain: 'P = ρgh = 13,600 × 9.81 × 0.760 = 101,396 Pa ≈ 101.4 kPa — a whisker above the standard atmosphere of 101.325 kPa (the small excess is the rounding of g). The other options either drop or pad a factor: 98.1 is g with the units misread, and the rest are arithmetic slips of one digit.',
      },
      {
        q: 'The continuum assumption — treating matter as smoothly spread — fails when',
        options: ['the system contains a liquid rather than a gas', 'the boundary is imaginary rather than a solid wall', 'the pressure exceeds one atmosphere', 'the device scale approaches the mean free path of the molecules', 'the temperature is exactly 0 °C'],
        answer: 3,
        explain: 'The continuum bargain holds as long as the region of interest holds enough molecules — it fails when the device scale shrinks toward the mean free path (~68 nm for air at standard conditions), as in the rarefied upper atmosphere. Liquids are even better continuum citizens than gases; the boundary being imaginary changes nothing; higher pressure packs molecules CLOSER, strengthening the bargain; and 0 °C is an ordinary temperature for air, with ~2.7×10¹⁹ molecules per cm³.',
      },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        {
          q: 'Gas is sealed inside a cylinder behind a piston that can move but lets nothing through. Classify the system (the gas) and name the kind of boundary the piston face is.',
          solution: [
            'Sol. Split the question: what crosses the boundary, and what kind of surface rides the gas?',
            'Take the traffic first: the piston face and the cylinder walls pass no matter — the gas\u2019s mass is fixed.',
            'Now, the energy: the piston can push on the gas and heat can pass through the walls, so energy may cross.',
            'Hence a fixed mass with energy-only traffic is a closed system, and the piston face is a movable boundary.',
          ],
          answer: 'a closed system; the piston face is a movable (free) boundary',
        },
        {
          q: 'A rigid tank of volume 0.40 m³ holds 8.0 kg of gas. Report the density and the specific volume.',
          solution: [
            'Sol. Split: both answers come from the pair (m, V) = (8.0 kg, 0.40 m³).',
            'Take the density: ρ = m/V = 8.0/0.40 = 20 kg/m³.',
            'Now, the reciprocal: v = V/m = 1/ρ = 0.05 m³/kg.',
            'Check: 20 × 0.05 = 1 — the reciprocal law certifies the pair.',
          ],
          answer: 'ρ = 20 kg/m³, v = 0.05 m³/kg',
        },
      ] },
      { level: 'L2', questions: [
        {
          q: 'A compressed-air line carries a gauge pressure of 250 kPa. The barometer reads 101.325 kPa. Report the absolute pressure.',
          solution: [
            'Sol. Split: this is the one-line bridge, sign discipline only.',
            'Take the bridge: P_abs = P_atm + P_gauge.',
            'Now, the numbers: P_abs = 101.325 + 250 = 351.325 kPa.',
            'Hence the gas laws would use 351,325 Pa — not 250,000 — because the equations of state read absolute pressure only.',
          ],
          answer: 'P_abs = 351.325 kPa',
        },
        {
          q: 'A vacuum gauge on a chamber reads 40 kPa while the atmosphere is 101.325 kPa. Report the absolute pressure inside.',
          solution: [
            'Sol. Split: a vacuum reading is the deficit below the atmosphere, so the bridge runs the other way.',
            'Take the bridge: P_abs = P_atm − P_vac.',
            'Now, the numbers: P_abs = 101.325 − 40 = 61.325 kPa.',
            'So, the chamber holds about 60% of the atmosphere\u2019s air — a partial vacuum, not a deep one.',
          ],
          answer: 'P_abs = 61.325 kPa',
        },
        {
          q: 'Specific volume is built from two extensive properties, yet it is classified as intensive. Explain, using the join-two-systems test.',
          solution: [
            'Sol. Split: the test is to join two identical systems and see what happens to the quantity.',
            'Take the join: mass doubles (2m) and total volume doubles (2V) — both behave as extensives.',
            'Now, the ratio: v = (2V)/(2m) = V/m — unchanged by the join.',
            'Hence a quantity whose value survives the scaling test is intensive; the mass division strips exactly the size-dependence its parents carry.',
          ],
          answer: 'v = V/m survives the join test unchanged, so it is intensive by construction',
        },
      ] },
      { level: 'L3', questions: [
        {
          q: 'A piston of diameter 0.10 m sits in a cylinder whose gas is at 200 kPa. What force does the gas exert on the piston face?',
          solution: [
            'Sol. Split: area, then force.',
            'Take the area: A = π/4 × d² = π/4 × (0.10)² = 0.0078540 m².',
            'Now, the force: F = P × A = 200,000 × 0.0078540 = 1570.8 N.',
            'Hence the gas pushes up with about 1.57 kN — the piston must carry that load (plus its own weight) to hold the state.',
          ],
          figures: [{ caption: 'The piston-force census: A = 0.0078540 m², F = 1570.8 N', svg: therm1ASolPiston() }],
          answer: 'F = 1570.8 N ≈ 1.57 kN',
        },
        {
          q: 'A storage cell of volume 0.15 m³ is filled with 120 kg of oil. Report the density and the specific volume of the oil.',
          solution: [
            'Sol. Split: the same reciprocal pair as the census, with the oil\u2019s numbers.',
            'Take the density: ρ = m/V = 120/0.15 = 800 kg/m³.',
            'Now, the specific volume: v = V/m = 0.15/120 = 0.00125 m³/kg.',
            'Check: 800 × 0.00125 = 1 — reciprocals certified.',
          ],
          answer: 'ρ = 800 kg/m³, v = 0.00125 m³/kg',
        },
        {
          q: 'A laboratory barometer stands at 755 mm of mercury. Taking ρ = 13,600 kg/m³ and g = 9.81 m/s², report the atmospheric pressure that day.',
          solution: [
            'Sol. Split: the barometer equation read forwards.',
            'Take the balance: P_atm = ρ g h.',
            'Now, the numbers: P_atm = 13,600 × 9.81 × 0.755 = 100,729 Pa.',
            'Hence the day\u2019s atmosphere is 100.73 kPa — about 0.6% below the standard 101.325 kPa, an honest weather drift.',
          ],
          figures: [{ caption: 'The 755-mm column: 13,600 × 9.81 × 0.755 = 100,729 Pa', svg: therm1ASolBaro(755, '100,729 Pa ≈ 100.73 kPa', 'A 755-mm barometer column weighs 100.73 kPa') }],
          answer: 'P_atm ≈ 100.73 kPa',
        },
      ] },
      { level: 'L4', questions: [
        {
          q: 'Using ρ = 13,600 kg/m³ and the conventional g = 9.80665 m/s², find the mercury column height that balances exactly 101,325 Pa.',
          solution: [
            'Sol. Split: the barometer equation solved for h.',
            'Take the balance: h = P_atm/(ρ g).',
            'Now, the numbers: h = 101,325/(13,600 × 9.80665) = 101,325/133,370.4 = 0.7597 m.',
            'Hence 759.7 mm — which is why the atmosphere is *defined* as 760 mm of mercury; the rounding hides in the last millimetre.',
          ],
          figures: [{ caption: 'The exact-101.325 column: h = 0.7597 m ≈ 760 mm', svg: therm1ASolBaro(760, '101,325 Pa = 1 atm (h = 0.7597 m)', 'The column that balances exactly one standard atmosphere') }],
          answer: 'h = 0.7597 m ≈ 760 mm of mercury',
        },
        {
          q: 'State the state postulate for a simple compressible system, and explain why the word "independent" is load-bearing.',
          solution: [
            'Sol. Split: the postulate, then the adjective.',
            'Take the postulate: two independent intensive properties fix the state of a simple compressible system.',
            'Now, the adjective: independent means neither can be computed from the other.',
            'So, the load-bearing case: inside the two-phase region, (P, T) lock together — at 1 atm water boils only at 100 °C — so that pair carries one piece of information, not two.',
            'Hence inside the dome the honest pair is (P, v) or (T, v); the counting rule is two, AND independent.',
          ],
          answer: 'two independent intensive properties fix the state; (P, T) fails independence inside the two-phase dome',
        },
        {
          q: 'A test-rig vessel wall of area 0.5 m² holds an absolute pressure of 150 kPa while the chamber outside is evacuated to a perfect vacuum. What total normal force does the wall carry?',
          solution: [
            'Sol. Split: force is pressure times area when the outside contributes nothing.',
            'Take the geometry: the wall carries the full absolute pressure because there is no atmospheric pressure pushing back.',
            'Now, the numbers: F = P × A = 150,000 × 0.5 = 75,000 N.',
            'Hence 75 kN — the same wall in open air would feel the 150 kPa *difference* against 101.325 kPa outside, i.e. only 48.7 kPa of net loading.',
          ],
          answer: 'F = 75,000 N = 75 kN (net loading falls to ~48.7 kPa once the atmosphere returns)',
        },
      ] },
      { level: 'L5', questions: [
        {
          q: 'Air at 0 °C and 101.325 kPa carries about 2.69 × 10¹⁹ molecules per cm³. How many molecules occupy a cubic micrometre, and what does that number certify?',
          solution: [
            'Sol. Split: a unit census, then the verdict.',
            'Take the conversion: 1 cm³ = 10¹² μm³, so the count per μm³ is 2.69 × 10¹⁹ / 10¹² = 2.69 × 10⁷.',
            'Now, the verdict: twenty-seven million molecules in a cube only ~14.7 mean free paths to a side (68 nm each).',
            'Hence the density computed in such a cube does not flicker — the continuum assumption is certified at 1 μm, and every bench-scale device inherits the certificate.',
          ],
          answer: '≈ 2.69 × 10⁷ molecules per μm³ — the continuum bargain holds with room to spare',
        },
        {
          q: 'An open U-tube manometer filled with water (ρ = 1000 kg/m³) shows a height difference of 0.20 m between its legs. Report the vessel\u2019s gauge pressure.',
          solution: [
            'Sol. Split: the manometer balance, then the product.',
            'Take the balance: P_gauge = ρ g h for the water column between the two surfaces.',
            'Now, the numbers: P_gauge = 1000 × 9.81 × 0.20 = 1962 Pa.',
            'Hence about 1.96 kPa — and in mercury the same height would weigh 13.6 times more, ≈ 26.7 kPa.',
          ],
          figures: [{ caption: 'The 0.20 m water column weighs 1962 Pa ≈ 1.96 kPa', svg: therm1ASolMano() }],
          answer: 'P_gauge = 1962 Pa ≈ 1.96 kPa',
        },
      ] },
      { level: 'L6', questions: [
        {
          q: 'A chamber\u2019s vacuum gauge reads 95 kPa with the barometer at 101.325 kPa. Report the absolute pressure and say what fraction of the atmosphere\u2019s molecules remain.',
          solution: [
            'Sol. Split: the bridge, then the fraction.',
            'Take the bridge: P_abs = P_atm − P_vac = 101.325 − 95 = 6.325 kPa.',
            'Now, the fraction: at fixed temperature, number density tracks absolute pressure, so 6.325/101.325 ≈ 0.0624.',
            'Hence about 6.2% of the molecules remain — a deep lab vacuum — even though the gauge still shows a large-looking 95.',
            'So, the lesson: never quote a vacuum line by its gauge number; the absolute reading is the honest one.',
          ],
          answer: 'P_abs = 6.325 kPa; about 6.2% of the atmospheric number density remains',
        },
        {
          q: 'For a single-phase gas, the pair (T, v) always fixes the state. Show why the pair (P, T) fails inside the two-phase region, using water at 1 atm as the example.',
          solution: [
            'Sol. Split: independence means two pieces of information.',
            'Take the single-phase case first: P = RT/v ties the three intensives together, so any two carry the third — (T, v) works everywhere off the dome.',
            'Now, the two-phase region: while liquid and vapour coexist, the pressure and temperature are locked to each other — at 1 atm, water boils at exactly 100 °C and no other temperature.',
            'So, specifying (1 atm, 100 °C) carries ONE piece of information: that the water sits somewhere inside the dome.',
            'Hence (P, T) fails independence there — the mixture\u2019s quality (the vapour fraction) remains unknown, and only a pair like (T, v) can finish the state.',
          ],
          answer: '(P, T) carries one datum inside the dome (they are locked); (T, v) stays independent and fixes the state',
        },
      ] },
    ] },
    { kind: 'formula', name: 'Absolute pressure bridge', latex: 'P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}', note: 'and P_abs = P_atm − P_vac for vacuum readings; gas laws read absolute only' },
    { kind: 'formula', name: 'Density', latex: '\\rho = m/V', note: 'SI: kg/m³; intensive' },
    { kind: 'formula', name: 'Specific volume', latex: 'v = V/m = 1/\\rho', note: 'SI: m³/kg; the reciprocal of density' },
    { kind: 'formula', name: 'Hydrostatic column', latex: 'P = \\rho g h', note: 'the barometer and the U-tube manometer in one line' },
    { kind: 'formula', name: 'Normal force from pressure', latex: 'F = P A', note: 'valid for uniform pressure on a flat area; the piston census' },
  ],
}
