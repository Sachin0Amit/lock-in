import type { Block, Lesson } from '../../../src/data/library/types'

// seat 8.2 (som802), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 *9.4 singularity register read live
// pp. 556-570; Gere/Goodno 9e ch.9 arc carried; NPTEL IITG lecs 28/32),
// helper family somA (c802, f802), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somA — palette c802, font f802 (seat 8.2 only)
// ------------------------------------------------------------------
const c802 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f802 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somATxt = (x: number, y: number, s: string, size = 13, color = c802.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f802}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somALine = (x1: number, y1: number, x2: number, y2: number, color = c802.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somADot = (x: number, y: number, color = c802.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somAPoly = (pts: [number, number][], color = c802.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somAArrow = (x1: number, y1: number, x2: number, y2: number, color = c802.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somALine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somABadge = (cx: number, cy: number, label: string): string =>
  somACirc(cx, cy, 11, c802.panel, c802.ink, 1.5) + somATxt(cx, cy + 3.5, label, 10.5, c802.ink, 'middle', '700')
const somAPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c802.panel}" stroke="${c802.ink}" stroke-width="1.5"/>` + somATxt(cx, y + size + 4, s, size, c802.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somAF1..somAF6
// ------------------------------------------------------------------
const somAF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, x4m = 443.3, xd = 630
  g.push(somATxt(350, 20, 'THE BRACKET ANATOMY — ONE EXPRESSION, THREE REGIONS', 12, c802.ink))
  g.push(somAArrow(x2m, 36, x2m, 48, c802.red, 2.2), somAArrow(x4m, 36, x4m, 48, c802.red, 2.2))
  g.push(somATxt(x2m + 12, 42, '6 kN', 10.5, c802.red, 'start', '700'), somATxt(x4m + 12, 42, '6 kN', 10.5, c802.red, 'start', '700'))
  g.push(somARect(xa, 48, xd - xa, 14, c802.panel, c802.ink))
  g.push(`<polygon points="${xa},62 ${xa - 9},78 ${xa + 9},78" fill="${c802.ink}"/>`, `<polygon points="${xd},62 ${xd - 9},78 ${xd + 9},78" fill="${c802.ink}"/>`)
  g.push(somALine(xa - 14, 78, xd + 14, 78, c802.ink, 2.5))
  g.push(somATxt(350, 100, 'M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩   kN·m, sagging-positive', 11.5, c802.ink, 'middle', '700'))
  // the switch-on visual
  g.push(somATxt(160, 128, '⟨x−2⟩: silent before 2 m', 10.5, c802.teal, 'middle', '700'))
  g.push(somABadge(256.7, 140, '2'))
  g.push(somAArrow(256.7, 148, 256.7, 162, c802.teal, 2))
  g.push(somATxt(256.7, 178, 'switches ON at x = 2', 10, c802.teal, 'middle', '700'))
  g.push(somATxt(443.3 + 60, 128, '⟨x−4⟩: silent before 4 m', 10.5, c802.amber, 'middle', '700'))
  g.push(somABadge(443.3, 140, '4'))
  g.push(somAArrow(443.3, 148, 443.3, 162, c802.amber, 2))
  g.push(somATxt(443.3, 178, 'switches ON at x = 4', 10, c802.amber, 'middle', '700'))
  g.push(somARect(80, 196, 540, 44, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 214, 'inside the brackets the beam remembers its loads;', 10.5, c802.tealInk))
  g.push(somATxt(350, 230, 'outside them the expression is still the plain 6x — one law, no seams', 10.5, c802.tealInk))
  return somASvg(700, 246, 'The Macaulay bracket anatomy showing the two load terms switching on at their stations on the carried specimen', g)
}

const somAF5 = (): string => {
  const g: string[] = []
  g.push(somATxt(350, 20, 'THE BRACKET TABLE, PINNED AT A NUMERIC STATION', 12, c802.ink))
  g.push(somATxt(350, 42, 'evaluate ⟨x−2⟩ⁿ at x = 2 + 0.0001 — the switch-on instant', 10.5, c802.tealInk))
  const rows: [string, string, string][] = [
    ['n = 1', '0.0001', 'the lever arm itself'],
    ['n = 2', '1e-8', 'the squared arm (slope terms)'],
    ['n = 3', '1e-12', 'the cubed arm (deflection terms)'],
  ]
  for (let i = 0; i < rows.length; i++) {
    const y = 72 + i * 30
    g.push(somARect(120, y - 18, 460, 26, i % 2 ? c802.white : c802.panel, c802.sep, 1.2))
    g.push(somATxt(160, y, rows[i][0], 11, c802.ink, 'middle', '700'))
    g.push(somATxt(300, y, rows[i][1], 11, c802.amber, 'middle', '700'))
    g.push(somATxt(470, y, rows[i][2], 10, c802.mid))
  }
  g.push(somATxt(350, 178, 'below the station: exactly 0 for every n — the bracket is silent', 10.5, c802.teal))
  g.push(somARect(120, 196, 460, 44, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 214, 'THE TWO STANDING LAWS', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(350, 230, 'integrate from the origin — constants shared, never re-anchored per region', 10, c802.tealInk))
  return somASvg(700, 252, 'The Macaulay bracket table pinned numerically at the switch-on station with the integrate-from-the-origin law', g)
}

const somAF2 = (): string => {
  const g: string[] = []
  g.push(somATxt(350, 20, 'THE CONSTANTS ECONOMY — SIX BECOMES TWO', 12, c802.ink))
  // left card: the region road
  somARect
  g.push(somARect(70, 40, 270, 150, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(205, 62, 'THE REGION ROAD (8.1)', 11, c802.mid, 'middle', '700'))
  g.push(somATxt(205, 84, 'six constants C1 … C6', 10.5, c802.ink))
  g.push(somATxt(205, 102, 'six conditions to close them', 10.5, c802.ink))
  g.push(somATxt(205, 120, 'two supports + four continuity', 10, c802.mid))
  g.push(somATxt(205, 138, 'honest, but the bookkeeping', 10, c802.mid))
  g.push(somATxt(205, 154, 'grows with every load added', 10, c802.mid))
  // right card: the bracket road
  g.push(somARect(360, 40, 270, 150, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(495, 62, 'THE MACAULAY ROAD (8.2)', 11, c802.teal, 'middle', '700'))
  g.push(somATxt(495, 84, 'TWO constants: C2 = 0, C1 = −24', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(495, 102, 'two conditions close them', 10.5, c802.ink))
  g.push(somATxt(495, 120, 'v(0) = 0 and v(6) = 0 only', 10, c802.mid))
  g.push(somATxt(495, 138, 'the continuity comes FREE —', 10, c802.mid))
  g.push(somATxt(495, 154, 'the brackets carry it automatically', 10, c802.mid))
  g.push(somAArrow(340, 115, 360, 115, c802.amber, 2.4))
  g.push(somATxt(350, 216, 'EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1 x + C2   — the whole span, one line', 11.5, c802.amber, 'middle', '700'))
  g.push(somATxt(350, 240, 'same numbers 8.1 earned: −23, −40, −46, −40, −23 kN·m³ at x = 1…5', 10.5, c802.tealInk))
  return somASvg(700, 254, 'The constants economy card comparing the six-constant region road with the two-constant Macaulay road', g)
}

const somAF3 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somATxt(350, 20, 'SLOPE CONTINUITY AT THE LOAD STEPS — NO KINKS WHERE NO COUPLES', 12, c802.ink))
  g.push(somALine(xa, 60, xd, 60, c802.sep, 1.4, '6 4'))
  const walk: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const mm = x <= 2 ? (x ** 3 - 24 * x) / 16000 * -1000 : x <= 4 ? (6 * x ** 2 - 36 * x + 8) / 16000 * -1000 : (18 * x ** 2 - x ** 3 - 84 * x + 72) / 16000 * -1000
    walk.push([xa + x * 93.33, 60 + mm * 20])
  }
  g.push(somAPoly(walk, c802.amber, 2.8))
  for (const [st, eiv, lab] of [[2, -12, 'EI·v′(2) = −12 both sides'], [4, 12, 'EI·v′(4) = +12 both sides']] as [number, number, string][]) {
    const px = xa + st * 93.33
    g.push(somADot(px, 60, c802.teal, 4))
    g.push(somALine(px, 44, px, 60, c802.sep, 1.2, '4 3'))
    g.push(somATxt(px, 38, lab, 10, c802.teal, 'middle', '700'))
  }
  g.push(somATxt(xc, 120, 'the slope passes through the load stations untouched — the bracket derivative chain', 10.5, c802.mid))
  g.push(somARect(100, 140, 500, 56, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 158, 'WHY AUTOMATIC: d/dx of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹ — still silent before a', 10.5, c802.tealInk))
  g.push(somATxt(350, 176, 'so the slope form carries the same brackets, and continuity rides for free', 10, c802.mid))
  g.push(somATxt(350, 226, 'the jump lives one derivative up: V steps at the load, M corners, v″ kinks — v never does', 10.5, c802.amber, 'middle', '700'))
  return somASvg(700, 244, 'The slope continuity deck showing the elastic curve passing the load stations without kinks and the derivative chain that guarantees it', g)
}

const somAF4 = (): string => {
  const g: string[] = []
  const xa = 70, x1m = 163.3, x2m = 256.7, xc = 350, x4m = 443.3, x5m = 536.7, xd = 630
  g.push(somATxt(350, 20, 'TWO ROADS, ONE TRUTH — THE IDENTITY WITH 8.1 AT 1e-12', 12, c802.ink))
  g.push(somALine(xa, 56, xd, 56, c802.sep, 1.4, '6 4'))
  const stations: [number, number, string][] = [[1, -23, '−23'], [2, -40, '−40'], [3, -46, '−46'], [4, -40, '−40'], [5, -23, '−23']]
  for (const [st, mm, eiv] of stations) {
    const px = xa + st * 93.33
    const closed = st <= 2 ? st ** 3 - 24 * st : st <= 4 ? 6 * st ** 2 - 36 * st + 8 : 18 * st ** 2 - st ** 3 - 84 * st + 72
    g.push(somADot(px, 56 + (mm / 48) * 54, c802.teal, 4))
    g.push(somATxt(px, 56 + (mm / 48) * 54 - 10, eiv, 10.5, c802.tealInk, 'middle', '700'))
    g.push(somATxt(px, 96, `x = ${st}`, 9.5, c802.mid))
  }
  g.push(somATxt(350, 122, 'Macaulay reads and region reads agree to 1e-12 at every station', 10.5, c802.amber, 'middle', '700'))
  g.push(somARect(100, 138, 500, 60, c802.panel, c802.sep, 1.2))
  g.push(somATxt(350, 156, 'WHY IT MUST HOLD', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(350, 174, 'the brackets only re-express the same integrated moment field —', 10, c802.tealInk))
  g.push(somATxt(350, 190, 'each ⟨x−a⟩³ piece is exactly the region-2/3 polynomial 8.1 integrated', 10, c802.tealInk))
  g.push(somATxt(350, 222, 'identity is not a coincidence; it is the same integral wearing two costumes', 10.5, c802.mid))
  return somASvg(700, 238, 'The identity deck showing the Macaulay and region roads landing on identical ledger values at all five stations', g)
}

const somAF6 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somATxt(350, 20, 'DEFLECTION ANYWHERE ON DEMAND — THE EXAM ECONOMY', 12, c802.ink))
  g.push(somATxt(350, 42, 'EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ − 24x, evaluated at any station you like', 10.5, c802.tealInk))
  // the two on-demand reads
  g.push(somARect(70, 60, 280, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somABadge(100, 84, '1'), somATxt(230, 88, 'READ AT x = 2.5', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(210, 112, 'EI v(2.5) = 15.625 − 0.125 − 60', 10.5, c802.tealInk))
  g.push(somATxt(210, 130, '= −44.5 kN·m³', 11, c802.amber, 'middle', '700'))
  g.push(somATxt(210, 150, 'delta = 2.78125 mm down', 10.5, c802.teal))
  g.push(somARect(350, 60, 280, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somABadge(380, 84, '2'), somATxt(510, 88, 'READ AT x = 4.5', 10.5, c802.ink, 'middle', '700'))
  g.push(somATxt(490, 112, 'EI v(4.5) = 91.125 − 15.625 − 0.125 − 108', 10.5, c802.tealInk))
  g.push(somATxt(490, 130, '= −32.625 kN·m³', 11, c802.amber, 'middle', '700'))
  g.push(somATxt(490, 150, 'delta = 2.0390625 mm down', 10.5, c802.teal))
  // the ladder of stations
  g.push(somALine(xa, 200, xd, 200, c802.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const eiv = x <= 2 ? x ** 3 - 24 * x : x <= 4 ? 6 * x ** 2 - 36 * x + 8 : 18 * x ** 2 - x ** 3 - 84 * x + 72
    curve.push([xa + x * 93.33, 200 + (eiv / 48) * 40])
  }
  g.push(somAPoly(curve, c802.amber, 2.6))
  for (const st of [2.5, 4.5]) {
    const eiv = st <= 4 ? 6 * st ** 2 - 36 * st + 8 : 18 * st ** 2 - st ** 3 - 84 * st + 72
    g.push(somADot(xa + st * 93.33, 200 + (eiv / 48) * 40, c802.orange, 4))
  }
  g.push(somATxt(xc, 252, 'the orange dots are the on-demand stations — no region bookkeeping, one expression', 10.5, c802.mid))
  return somASvg(700, 266, 'The on-demand read deck evaluating the single Macaulay expression at stations 2.5 and 4.5 with the full span curve behind', g)
}

// ------------------------------------------------------------------
// two solution figures somAS1..somAS2
// ------------------------------------------------------------------
const somAS1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350
  g.push(somATxt(350, 20, 'S1 — THE LOAD-POINT DEFLECTION BY MACAULAY', 12, c802.ink))
  g.push(somATxt(350, 40, 'EI v(2) = 8 − ⟨0⟩³ − 0 − 48 = −40 kN·m³ — the bracket just waking: ⟨x−2⟩³ at x = 2+1e-8', 10, c802.tealInk))
  g.push(somALine(xa, 70, xc + 200, 70, c802.sep, 1.2, '5 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const eiv = x <= 2 ? x ** 3 - 24 * x : x <= 4 ? 6 * x ** 2 - 36 * x + 8 : 18 * x ** 2 - x ** 3 - 84 * x + 72
    curve.push([xa + x * 93.33, 70 + (eiv / 48) * 54])
  }
  g.push(somAPoly(curve, c802.amber, 2.6))
  g.push(somADot(x2m, 70 + (-40 / 48) * 54, c802.teal, 4.5))
  g.push(somATxt(x2m, 70 + (-40 / 48) * 54 - 10, '−40 kN·m³', 10.5, c802.teal, 'middle', '700'))
  g.push(somAArrow(x2m, 90, x2m, 78, c802.red, 2))
  g.push(somATxt(x2m + 8, 96, '6 kN', 10, c802.red, 'start', '700'))
  g.push(somATxt(xc, 140, 'delta(2) = 40/16,000 × 1000 = 2.5 mm down — the first load point priced', 10.5, c802.amber))
  g.push(somATxt(xc, 160, 'the bracket contributes exactly 0 at the switch instant — the wake is continuous', 10, c802.mid))
  return somASvg(700, 174, 'Solution sketch of the load-point deflection by the Macaulay expression with the bracket waking at the switch instant', g)
}

const somAS2 = (): string => {
  const g: string[] = []
  g.push(somATxt(350, 20, 'S2 — THE COUPLE COUNTERFACTUAL, DRAWN HONESTLY', 12, c802.ink))
  g.push(somATxt(350, 42, 'no applied couple lives on this specimen — but name what WOULD change', 10.5, c802.tealInk))
  // left: M without couple
  g.push(somARect(70, 60, 260, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(200, 82, 'THIS SPECIMEN (forces only)', 10.5, c802.teal, 'middle', '700'))
  g.push(somATxt(200, 104, 'M jumps: degree-1 brackets in M', 10, c802.tealInk))
  g.push(somATxt(200, 122, 'slope continuous at the steps', 10, c802.tealInk))
  g.push(somATxt(200, 140, 'no kinks anywhere on v', 10, c802.tealInk))
  // right: M with couple
  g.push(somARect(370, 60, 260, 110, c802.white, c802.sep, 1.4, 8))
  g.push(somATxt(500, 82, 'WITH AN APPLIED COUPLE M0', 10.5, c802.amber, 'middle', '700'))
  g.push(somATxt(500, 104, 'M gains a degree-2 bracket M0⟨x−a⟩²/2', 10, c802.tealInk))
  g.push(somATxt(500, 122, 'v′ KINKS at the couple station', 10, c802.tealInk))
  g.push(somATxt(500, 140, 'v stays continuous — no hinge', 10, c802.tealInk))
  g.push(somATxt(350, 196, 'the bracket ladder M → v″ → v′ → v pushes each discontinuity one row down', 10.5, c802.amber))
  g.push(somATxt(350, 216, 'the Macaulay expression handles the couple case by adding ONE term — the method scales', 10, c802.mid))
  return somASvg(700, 230, 'Solution sketch of the applied couple counterfactual showing the degree two bracket and the slope kink it would create', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom802: Lesson = {
  id: 'som-macaulays-method',
  number: '8.2',
  title: "Macaulay's Method",
  concepts: ["Macaulay's method", 'singularity functions', 'Macaulay brackets', 'discontinuous loads', 'slope continuity', 'constants economy', 'on-demand deflection'],
  objectives: [
    'Collapse the three-region algebra of seat 8.1 into ONE bracket expression valid across the whole span',
    'Pin the bracket semantics numerically — silent below the station, (x−a)ⁿ above — and the integrate-from-the-origin law',
    'Solve TWO constants for the whole three-region beam and watch the continuity come free',
    'Evaluate the single expression on demand at any station and verify the identity with 8.1 to 1e-12',
  ],
  prerequisites: ['som-elastic-curve-double-integration'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'One Expression for the Whole Span' },
    { kind: 'para', text: 'Seat 8.1 earned the elastic curve the honest way — region by region, six constants, six conditions — and the reward was a ledger you can defend line by line. But notice the tax it charged: every additional load on the beam would have added a region, two constants and two conditions, and a five-load industrial beam would have drowned the algebra in bookkeeping. In 1919 William Henry Macaulay — a Cambridge mathematician working on the dynamics of frameworks — published the device that ends that tax: the bracket ⟨x−a⟩ⁿ, a function that is exactly zero for x below a and exactly (x−a)ⁿ for x at or above it. Write the moment with one bracket per load and the WHOLE beam obeys ONE expression; the regions dissolve into the brackets, and the constants collapse with them.' },
    { kind: 'para', text: 'This seat re-walks the carried specimen — the same simply supported 6 m span, the same two 6 kN loads at x = 2 and x = 4, the same EI = 16,000 kN·m² — and shows that the Macaulay expression returns every number seat 8.1 pinned, to the last decimal. The point is not to replace the region method: the region method is how you UNDERSTAND what integration is doing. The point is that the bracket method is the same integration with the bookkeeping automated — and automation is exactly what an exam paper, or a design check at midnight, demands. By the end of this seat you will be able to quote the deflection at ANY station of the span from a single line of algebra.' },
    { kind: 'figure', caption: 'Figure F1 — The bracket anatomy: the moment expression with the two load brackets switching on at x = 2 and x = 4, and the inside-outside reading of the same law', svg: somAF1() },
    { kind: 'para', text: 'Figure F1 draws the anatomy before any integration. The moment of the carried specimen is written M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ in kN·m, sagging-positive — the 6x of the reaction ladder, minus one bracket per load. The teal and amber badges mark the switch stations: the bracket ⟨x−2⟩ is SILENT for x below 2 m and contributes −6(x−2) only after; ⟨x−4⟩ wakes at 4 m the same way. Read the expression from the inside out: inside the brackets the beam remembers its loads; outside them — on the first segment — the expression is still the plain 6x that region 1 of seat 8.1 integrated. One law, no seams. The switch-on is continuous by construction: at x = 2 + ε the bracket contributes −6ε, which vanishes as ε does — and THAT continuity of the moment field is what will make the slope continuous without any extra conditions.' },
    { kind: 'para', text: 'A word on notation, because the exam papers use several dialects of the same idea. Some books write the bracket with pointed corners ⟨x−a⟩ (Macaulay\u2019s own notation, the one this seat uses); some write angle brackets with a superscript n in parentheses; some write the Heaviside step H(x−a) and hand-build the powers. They are all the same object: a function that is zero until x reaches a and then grows like (x−a) to its order. What matters — and what the pinned semantics of this seat protect — is that the notation carries TWO facts at once: the switch station a, and the ORDER n that says which rung of the integration ladder the term lives on. Keep those two facts separate in your head and every dialect reads the same.' },
    { kind: 'heading', text: 'The Bracket Semantics, Pinned' },
    { kind: 'para', text: 'A device this powerful deserves its semantics pinned, not gestured at. The bracket law has two clauses. Clause one: ⟨x−a⟩ⁿ = 0 for x < a, for EVERY power n — the beam has not yet reached the load, so the load contributes nothing. Clause two: for x ≥ a the bracket is the ordinary power (x−a)ⁿ — the lever arm raised to its order. The engine pins the clause at a numeric station so there is no ambiguity: evaluate ⟨x−2⟩ⁿ at x = 2 + 0.0001 and the three powers that matter to us read 0.0001 (n = 1, the moment bracket), 1e-8 (n = 2, the slope bracket) and 1e-12 (n = 3, the deflection bracket) — the switch-on is continuous, differentiable, and utterly honest. Below the station every power reads exactly zero; there is no approximation hiding in the silent zone.' },
    { kind: 'para', text: 'Two standing laws ride with the semantics. The integrate-from-the-origin law: integrate the bracket expression from x = 0 exactly as it stands — the derivative of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹, and integration neither splits nor re-anchors the constants; ONE pair of constants serves the whole span. And the couple-exclusion note: a concentrated COUPLE applied at a station would add a degree-2 bracket to M (the moment field jumps by the couple), which the method handles by one more term — but our carried specimen carries forces only, so no degree-2 moment bracket exists here, and the engine pins that fact as the absence of any M jump at x = 2 or x = 4.' },
    { kind: 'figure', caption: 'Figure F5 — The bracket table pinned at x = 2 + 0.0001 for n = 1, 2, 3, with the silent-zone law and the integrate-from-the-origin standing law', svg: somAF5() },
    { kind: 'para', text: 'Figure F5 is the semantics card you should be able to redraw from memory. The three rows pin the three powers at the switch-on instant — 0.0001, 1e-8, 1e-12 — each labelled with where it will live in the integration ladder: the moment carries n = 1, the slope carries n = 2, the deflection carries n = 3. The silent-zone line underneath pins the other half of the law: below the station, zero for every power, exactly. And the standing law at the bottom — integrate from the origin, constants shared — is the clause that makes the whole method economical: without it you would be back to re-anchoring constants per region, which is precisely the tax Macaulay invented the bracket to abolish.' },
    { kind: 'example', title: 'Worked example — DF3: the Macaulay closed form of the carried specimen', steps: [
      'Write the moment once: M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ (kN·m, sagging-positive) — one expression, both loads inside.',
      'The governing equation: EI v″ = M(x), unchanged from seat 8.1 — the bracket expression integrates exactly like any other.',
      'First integral: EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 — the brackets ride their derivative chain, n = 2 now.',
      'Second integral: EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1 x + C2 — one expression, TWO constants, the whole span.',
      'Condition one: v(0) = 0 gives 0 − 0 − 0 + 0 + C2 = 0, so C2 = 0 — the bracket law makes the left-support read trivial.',
      'Condition two: v(6) = 0 gives 216 − 64 − 8 + 6C1 = 0, so C1 = −144/6 = −24 kN·m³ — the same slope anchor seat 8.1 solved from six conditions.',
      'The reads on demand: EI v(1) = 1 − 0 − 0 − 24 = −23; EI v(3) = 27 − 1 − 0 − 72 = −46; EI v(5) = 125 − 27 − 1 − 120 = −23 kN·m³ — every value the region ledger quoted.',
      'The delta conversions: delta(3) = 46/16,000 × 1000 = 2.875 mm at midspan, delta(1) = 1.4375 mm — the pinned sags, one expression, two constants.',
    ], answer: 'The Macaulay closed form EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ − 24x serves the whole span with C1 = −24 and C2 = 0, and returns the ledger −23, −40, −46, −40, −23 kN·m³ — identical to seat 8.1 to 1e-12.' },
    { kind: 'para', text: 'Why do two conditions suffice when six stood in seat 8.1? Because the bracket form has already SPENT the continuity conditions — spent them automatically, inside the notation. When seat 8.1 integrated region 2 and region 3 separately, each region grew its own pair of constants, and the four continuity equations existed to stitch the three pairs into one curve. The bracket form never split the integration: the same C1 and C2 ride the whole span, and the terms that seat 8.1 stitched across the boundary (the shifted-origin polynomials) are precisely the brackets themselves. The stitching is pre-paid. That is the deepest way to see the economy: Macaulay\u2019s method does not find fewer conditions, it finds fewer UNKNOWN constants for the same curve — and the count of unknowns is what the support conditions close.' },
    { kind: 'figure', caption: 'Figure F2 — The constants economy: the six-constant region road against the two-constant bracket road, with the whole-span expression quoted', svg: somAF2() },
    { kind: 'para', text: 'Figure F2 is the economy card. The left card is seat 8.1\u2019s road: six constants, six conditions, four of them continuity stitches. The right card is the bracket road: two constants, closed by the two support conditions alone — and the four continuity stitches have vanished, not because they were ignored but because the bracket derivative chain enforces them automatically. That is the deep economy of the method: continuity of the deflection and slope is not a condition you impose on the Macaulay expression, it is a PROPERTY the expression carries. The amber line quotes the full closed form — EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1x + C2 with C1 = −24, C2 = 0 — and the ledger line under it confirms the numbers are the ones seat 8.1 earned. Two roads, six constants against two, one truth.' },
    { kind: 'heading', text: 'Slope Continuity at the Load Steps' },
    { kind: 'para', text: 'The claim that continuity comes free deserves its own proof, because it is the property examiners probe. Take the slope expression EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 and evaluate it just below and just above the first load. Below: 3x² + C1 at x = 2 reads 12 − 24 = −12 kN·m³. Above: the bracket has woken with value (x−2)² = ε², contributing −3ε² — and as ε goes to zero that contribution vanishes, so the slope reads −12 again. The engine pins both sides: EI v′(2⁻) = −12 = EI v′(2⁺), and the same read at x = 4 gives +12 on both sides. No kink exists, because no kink SOURCE exists: a concentrated force jumps the shear, corners the moment, and changes the RATE of curvature — but the slope and the deflection, one and two integrations further down the chain, stay smooth.' },
    { kind: 'para', text: 'The general law is worth naming in one line: each integration pushes every discontinuity one row down the ladder. A couple in the load jumps M itself; a force leaves M continuous but cornered, V jumped; the curvature v″ inherits the corner; the slope v′ smooths it; the deflection v smooths it again. That ladder — load → V → M → curvature → slope → deflection — is the smoothness hierarchy of beam theory, and the Macaulay brackets encode it exactly: the bracket power grows by one at every integration while the discontinuity order drops by one. When you meet a beam with an overhang or a couple, this hierarchy tells you in advance where the kinks will live and where they cannot.' },
    { kind: 'figure', caption: 'Figure F3 — The slope continuity deck: the elastic curve passing both load stations without kinks, the both-sides reads pinned, and the derivative-chain reason', svg: somAF3() },
    { kind: 'para', text: 'Figure F3 walks the proof visually. The amber curve is the elastic curve of the carried specimen — the same one seat 8.1 drew — and the teal dots sit exactly on the load stations x = 2 and x = 4, where the both-sides slope reads are quoted: −12 on both sides at the first station, +12 on both sides at the second. The panel underneath states the reason rather than the observation: the derivative of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹, still silent before a, so the slope form carries the same brackets and continuity rides for free. The last line names where the jump DOES live — one derivative up: the shear steps at the load, the moment corners, the curvature kinks, and v never does. That single sentence is the smoothness hierarchy, and it is the answer to the exam question “does the curve kink at the load?” before the question is asked.' },
    { kind: 'para', text: 'The couple case is worth thirty more words because seat 8.4 will nearly meet one: the propped cantilever\u2019s wall applies a concentrated moment at the fixed end. Had our specimen carried an applied couple M0 at some station a, the moment expression would have gained the term M0\u27e8x\u2212a\u27e9\u00b9 divided by nothing \u2014 the couple jumps M itself, so the bracket enters at degree 1 in M and climbs to degree 3 in v like any other, but the SLOPE picks up a kink one rung down the ladder. The method handles this by adding one term and accepting one kink \u2014 the expression stays single, the constants stay two, and the only price is that the deflection curve honestly bends harder at the couple station. None of that machinery is needed on this specimen, but the propped seat will quote the wall moment as a constant offset \u2014 the same idea in statics clothing.' },
    { kind: 'heading', text: 'The Identity with the Region Constants' },
    { kind: 'para', text: 'Two roads have now produced the same constants — C1 = −24 and C2 = 0 by six conditions and by two — and the same ledger. The identity deserves to be seen, not asserted, so the engine evaluates BOTH expressions at all five interior stations and compares: −23 against −23, −40 against −40, −46 against −46, −40 against −40, −23 against −23, agreement to 1e-12 at every station — floating-point round-off, nothing more. And the agreement is not a lucky coincidence of this specimen: the bracket ⟨x−2⟩³, evaluated on region 2 or 3, IS the term (x−2)³ that the region-2 integration would have produced if you had shifted its origin to x = 2 and folded the shift into the constants. The brackets are nothing but pre-computed origin shifts.' },
    { kind: 'para', text: 'That reading — brackets as origin shifts, automated — is the one to carry forward. It explains why the method is exact (no linearization of the load positions), why it scales (one more load is one more term, not two more constants and two more conditions), and why it fails only where the origin shifts themselves would be wrong: beams with internal hinges, springs at supports, or segments of different EI break the single-expression assumption and must drop back to the region method or the stiffness machinery of later courses. The carried specimen sits comfortably inside the bracket law\u2019s jurisdiction — prismatic, no hinges, forces only — and every number this chapter pins stays inside it.' },
    { kind: 'figure', caption: 'Figure F4 — The identity deck: both roads evaluated at the five stations, agreement to 1e-12, and the reason — the brackets are pre-computed origin shifts', svg: somAF4() },
    { kind: 'para', text: 'Figure F4 pins the identity. The five teal dots are the ledger stations with their EI·v values quoted — the SAME values figure F4 of seat 8.1 carried, because they are the same curve — and the caption line states the agreement: to 1e-12 at every station. The panel gives the reason in two lines: each bracket piece is exactly the polynomial the region integration would have produced from a shifted origin, so the two expressions differ by bookkeeping, not by mathematics. The final line is the sentence worth remembering: the identity is not a coincidence; it is the same integral wearing two costumes. When a verifier cross-checks two roads like this and the agreement lands at machine precision, the honest conclusion is that both roads computed one truth.' },
    { kind: 'para', text: 'The scaling law of the method is worth one explicit paragraph, because it is the reason the bracket road wins on real structures. Add a third load at x = 5 to the carried specimen and the Macaulay form gains exactly ONE term — −P⟨x−5⟩¹ in the moment, climbing to a −P⟨x−5⟩³ in the deflection — while the constants stay TWO and the conditions stay TWO. The region road, by contrast, gains a region, two constants and two conditions per load. At two loads the two roads cost about the same effort; at five loads the region road is drowning and the bracket road is unchanged. That scaling is why Macaulay\u2019s device became the exam standard and the hand-calculation standard alike: the method\u2019s cost is proportional to the COMPLEXITY of the load notation, not to the number of loads.' },
    { kind: 'heading', text: 'Deflection Anywhere on Demand' },
    { kind: 'para', text: 'The exam economy of the method is the on-demand read, and it deserves its own demo on stations the ledger never quoted. Take x = 2.5 m, halfway into the plateau: EI v(2.5) = 2.5³ − ⟨0.5⟩³ − 0 − 24×2.5 = 15.625 − 0.125 − 60 = −44.5 kN·m³ — one line, one bracket awake, and the sag 2.78125 mm. Take x = 4.5 m, just past the second load: EI v(4.5) = 4.5³ − ⟨2.5⟩³ − ⟨0.5⟩³ − 24×4.5 = 91.125 − 15.625 − 0.125 − 108 = −32.625 kN·m³, the sag 2.0390625 mm. Notice what did NOT happen: no region identification, no constant bookkeeping, no continuity arithmetic — the expression swallowed the station and returned the number. Notice also the sanity the answers carry: both sags sit between their neighbours\u2019 ledger values (−40 and −46 bracket −44.5; −46 and −40 bracket −40 at 4... check: EI v(4) = −40 and EI v(5) = −23 bracket −32.625), exactly what a smooth curve promises.' },
    { kind: 'para', text: 'The on-demand read is also the bridge to the rest of the chapter. Seat 8.3 will need the deflection SHAPE reconstructed from areas — the same curve this expression defines. Seat 8.4 will make the beam indeterminate and integrate a DIFFERENT moment field from the fixed end — but the bracket discipline (one expression, constants from the support conditions) survives intact there, because the propped cantilever\u2019s moment field is just as writable in brackets. And the numerical road of seat 8.1 remains the court of last resort for any load history the brackets grow unwieldy on. Three seats, three roads, one elastic curve — that is the chapter\u2019s architecture, and this seat built the road you will use fastest under exam conditions.' },
    { kind: 'para', text: 'The jurisdiction boundary of the method also deserves its honest line, because knowing where a tool fails is half of knowing the tool. The single-expression assumption needs: one prismatic EI (the bracket ladder cannot absorb a step in rigidity without dropping back to per-region constants), supports that impose deflection or slope conditions directly (a spring support imposes a FORCE condition — a mixed boundary the bracket form handles only awkwardly), and no internal hinges (a hinge makes the slope discontinuous BY DESIGN, which the bracket law cannot express). None of those exceptions touch the carried specimen, but every one of them appears in later courses — and the habit this seat builds, of stating the jurisdiction before running the machinery, is the habit that keeps those future calculations honest.' },
    { kind: 'para', text: 'One last discipline note before the exercise battery: the bracket road and the numerical road of seat 8.1 are complements, not rivals, and the strongest hand calculations use both in one sitting. The brackets give the closed form — exact, portable, one line per station; the numerical walk gives the SHAPE — every station at once, ready for the drawing or the stiffness conversation. On this specimen the two roads agree to a part in a thousand at worst and to 1e-12 station by station against the closed form, which is the practical meaning of two roads, one truth. When they ever disagree, the disagreement is a bug, and the bug is in the more complicated road — which is almost always the one you wrote by hand.' },
    { kind: 'figure', caption: 'Figure F6 — The on-demand deck: the single expression evaluated at x = 2.5 and x = 4.5 with the full-span curve behind and the orange on-demand stations marked', svg: somAF6() },
    { kind: 'para', text: 'Figure F6 shows the exam economy in action. The two cards quote the full arithmetic of the on-demand reads — every bracket contribution listed, the results −44.5 and −32.625 kN·m³, the sags 2.78125 mm and 2.0390625 mm — and the curve underneath carries the orange dots at those stations, sitting exactly where a smooth interpolation of the ledger would place them. The captions are the takeaway: no region bookkeeping, one expression. The method\u2019s whole value is that the expression is written ONCE and read FOREVER — and every future station on this span, or on any span whose moment you can write in brackets, is one line of arithmetic away.' },
    { kind: 'exercises', title: 'Seat 8.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'State the bracket law with both clauses, and evaluate ⟨x−2⟩, ⟨x−2⟩² and ⟨x−2⟩³ at x = 1.999 and at x = 2.0001.', solution: [
          'Clause one: ⟨x−a⟩ⁿ = 0 for x < a, every n — silent below the station.',
          'Clause two: for x ≥ a, ⟨x−a⟩ⁿ = (x−a)ⁿ — the ordinary power.',
          'At x = 1.999: all three read 0. At x = 2.0001: 0.0001, 1e-8, 1e-12 — the switch-on is continuous and differentiable.',
        ], answer: 'Zero below the station, the plain power above; the three powers read 0 at 1.999 and 0.0001, 1e-8, 1e-12 at 2.0001.' },
        { q: 'Write the moment of the carried specimen in Macaulay form and state what each term contributes on the middle plateau [2, 4].', solution: [
          'M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ kN·m, sagging-positive.',
          'On [2, 4]: the first bracket is awake contributing −6(x−2); the second is still silent.',
          'The sum: 6x − 6(x−2) = 12 kN·m — the plateau, exactly as chapter 5\u2019s diagram and seat 8.1\u2019s region 2 said.',
        ], answer: '6x − 6⟨x−2⟩ − 6⟨x−4⟩; on the plateau the awake first bracket alone turns the expression into the flat 12 kN·m.' },
        { q: 'How many integration constants does the Macaulay form of this three-region beam carry, and which conditions close them?', solution: [
          'Two: C1 (slope) and C2 (deflection) — one pair serves every region because the integration runs from the origin without re-anchoring.',
          'C2 closes from v(0) = 0: the left support, where every bracket is silent, so C2 = 0.',
          'C1 closes from v(6) = 0: 216 − 64 − 8 + 6C1 = 0 gives C1 = −24 kN·m³.',
        ], answer: 'Two constants — C2 = 0 from the left support and C1 = −24 from the right — the Macaulay economy against seat 8.1\u2019s six.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Integrate EI v″ = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ twice, showing the bracket power climbing at each stage, and name the power that ends up in the deflection expression.', solution: [
          'First integration: EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 — every bracket gained one power, n = 2.',
          'Second integration: EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1x + C2 — n = 3 in the deflection.',
          'The pattern: each integration adds one power because d/dx of ⟨x−a⟩ⁿ is n⟨x−a⟩ⁿ⁻¹; the deflection carries the cubed brackets.',
        ], answer: 'Powers climb 1 → 2 → 3 through the two integrations; the deflection expression carries the cubed brackets ⟨x−2⟩³ and ⟨x−4⟩³.' },
        { q: 'Verify slope continuity at x = 2 by evaluating EI v′ just below and just above the station, quoting both values.', solution: [
          'The slope form: EI v′ = 3x² − 3⟨x−2⟩² − 3⟨x−4⟩² + C1 = 3x² − 3⟨x−2⟩² − 24.',
          'Below (x = 2 − ε): brackets silent, EI v′ = 12 − 24 = −12 kN·m³.',
          'Above (x = 2 + ε): the awake bracket contributes −3ε² → 0, so EI v′ = 12 − 0 − 24 = −12 kN·m³ — identical; the engine pins −12 on both sides.',
        ], answer: 'EI v′(2⁻) = EI v′(2⁺) = −12 kN·m³ — slope continuity verified, and it came free of any imposed condition.' },
        { q: 'Compute the same-sides read at x = 4: evaluate EI v′(4⁻) and EI v′(4⁺) and explain why the verdict repeats the x = 2 story.', solution: [
          'Below (x = 4 − ε): only the first bracket awake: 3×16 − 3×4 − 24 = 48 − 12 − 24 = +12 kN·m³.',
          'Above (x = 4 + ε): the second bracket wakes contributing −3ε² → 0: still +12 kN·m³.',
          'The verdict repeats because the cause repeats: a concentrated force never kinks the slope — only a couple could.',
        ], answer: 'EI v′(4⁻) = EI v′(4⁺) = +12 kN·m³ — the same no-kink verdict, because forces change curvature rates, not slope values.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Close C1 from the right-support condition: substitute x = 6 into the Macaulay deflection expression, evaluate every bracket, and solve.', solution: [
          'EI v(6) = 216 − ⟨4⟩³ − ⟨2⟩³ + 6C1 + C2 = 216 − 64 − 8 + 6C1 + 0.',
          'The support demands EI v(6) = 0: 144 + 6C1 = 0.',
          'C1 = −24 kN·m³ — the same slope anchor the six-condition road of seat 8.1 returned.',
        ], answer: '216 − 64 − 8 + 6C1 = 0 gives C1 = −24 kN·m³ — one condition, one line, the anchor closed.' },
        { q: 'Evaluate the on-demand read at x = 2.5 step by step — every bracket contribution listed — and convert to the sag in millimetres.', solution: [
          'EI v(2.5) = 2.5³ − ⟨0.5⟩³ − ⟨−1.5⟩³ − 24×2.5.',
          'The powers: 15.625 − 0.125 − 0 − 60 (the second bracket is still silent at 2.5 < 4).',
          'EI v(2.5) = −44.5 kN·m³ → delta = 44.5/16,000 × 1000 = 2.78125 mm down.',
        ], answer: '15.625 − 0.125 − 60 = −44.5 kN·m³, sag 2.78125 mm — one line of algebra, one awake bracket.' },
        { q: 'Evaluate the on-demand read at x = 4.5 and verify the result sits between its ledger neighbours EI v(4) = −40 and EI v(5) = −23.', solution: [
          'EI v(4.5) = 4.5³ − ⟨2.5⟩³ − ⟨0.5⟩³ − 24×4.5 = 91.125 − 15.625 − 0.125 − 108.',
          'Sum: −32.625 kN·m³.',
          'Bracket check: −40 < −32.625 < −23 — the station sits exactly where a smooth curve descending toward the support must place it.',
        ], answer: 'EI v(4.5) = −32.625 kN·m³ (sag 2.0390625 mm), sandwiched honestly between −40 and −23.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove the identity claim on one station: expand the region-2 polynomial 6x² − 36x + 8 at x = 3 and the Macaulay read x³ − ⟨1⟩³ − 72, and show both give −46 — then explain what the difference between the two forms represents.', solution: [
          'Region road: 6×9 − 36×3 + 8 = 54 − 108 + 8 = −46 kN·m³.',
          'Bracket road: 27 − 1 − 0 − 72 = −46 kN·m³.',
          'The difference between the FORMS is a completed square of origin shifts — the bracket is the region polynomial re-expressed about x = 2 with the shift folded into the constants; the VALUE is invariant.',
        ], answer: 'Both roads read −46 kN·m³ at x = 3; the forms differ by bookkeeping alone — the same integral in two costumes.', figures: [
          { svg: somAS1(), caption: 'S1 — the load-point deflection by Macaulay: EI v(2) = −40 kN·m³, delta 2.5 mm, the bracket waking continuously' },
        ] },
        { q: 'The exam sprint: quote the deflection at x = 3.4641016 m (the propped case\u2019s max station, for contrast) using the SS Macaulay form, and interpret why the value is NOT the SS maximum.', solution: [
          'EI v(3.4641016) = 3.4641016³ − ⟨1.4641016⟩³ − 0 − 24×3.4641016.',
          'Powers: 41.5692 − 3.1385 − 83.1384 = −44.7077 kN·m³ — the engine pins the same value to seven decimals.',
          'Interpretation: the SS maximum sits at x = 3 (−46 kN·m³) by symmetry; 3.4641 m is where the PROPPED beam\u2019s max will live, and on the SS curve it is just another station left of the true peak.',
        ], answer: 'EI v(3.4641016) = −44.7077 kN·m³ — near but not at the SS peak; the station belongs to the propped story seat 8.4 tells.' },
        { q: 'A colleague writes the moment as M(x) = 6x − 6H(x−2) − 6H(x−4) with H the Heaviside step and then integrates to EI v = x³ − 3∫∫H terms... Spot the error and restate the correct bracket chain.', solution: [
          'The error: H is the degree-0 bracket (the SHEAR\u2019s language); the moment carries degree-1 brackets, and the deflection degree-3.',
          'Writing M with H(x−a) makes M jump at the load — but M is CONTINUOUS here; the jump belongs to V.',
          'The correct chain: M = 6x − 6⟨x−2⟩¹ − 6⟨x−4⟩¹ (n = 1), then n = 2 in v′, n = 3 in v — each integration raising the power.',
        ], answer: 'The step function belongs one derivative up (the shear); the moment carries degree-1 brackets and the deflection degree-3 — the power ladder is the fix.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Build the Macaulay form for the HALF-specimen (only the 6 kN load at x = 2, no load at 4, same supports), close its constants, and quote its midspan deflection in kN·m³ and mm.', solution: [
          'Statics first — the reactions change: R_A = 6×(6−2)/6 = 4 kN, R_B = 2 kN; the moment: M(x) = 4x − 6⟨x−2⟩.',
          'Integrate twice: EI v = (2/3)x³ − ⟨x−2⟩³ + C1x + C2; v(0) = 0 gives C2 = 0.',
          'v(6) = 0: (2/3)×216 − 64 + 6C1 = 144 − 64 + 6C1 = 0 → C1 = −80/6 = −40/3 kN·m³.',
          'EI v(3) = 18 − 1 − 40 = −23 kN·m³ → delta = 23/16,000 × 1000 = 1.4375 mm — exactly the one-load read seat 8.4\u2019s superposition will pin as the building block.',
        ], answer: 'The half-specimen closes to C1 = −40/3, C2 = 0 and reads EI v(3) = −23 kN·m³ (delta 1.4375 mm) — the one-load ledger seat 8.4 superposes.' },
        { q: 'Derive the smoothness hierarchy in one sentence per rung — load → V → M → v″ → v′ → v — and place the concentrated force and the concentrated couple on it.', solution: [
          'A concentrated force jumps V; a couple leaves V alone but jumps M.',
          'M integrates the V jump into a corner; v″ = M/EI inherits the corner; v′ smooths the corner; v smooths again.',
          'So: force = slope-continuous, curvature-kinked; couple = slope-KINKED, deflection-continuous; no hinge anywhere unless the structure itself has one.',
        ], answer: 'Each rung of the ladder smooths the previous discontinuity: forces kink nothing below v″, couples kink v′ only — v is always continuous short of a hinge.' },
        { q: 'The unit-chain sprint: given EI v(2.5) = −44.5 kN·m³ and EI = 16,000 kN·m², produce the sag in metres AND millimetres, and state the conversion as one memorized move.', solution: [
          'Metres: 44.5/16,000 = 2.78125e-3 m.',
          'Millimetres: ×1000 = 2.78125 mm.',
          'The move: kN·m³ over kN·m² times 1000 is millimetres — the unit chain every pinned number of this chapter rides, the same chain seat 8.1 banked and the exam papers test with a thousand-fold slip.',
        ], answer: '2.78125e-3 m = 2.78125 mm — the one-move chain kN·m³/kN·m²×1000, the chapter\u2019s unit law.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: write the Macaulay closed form of the carried specimen from scratch, close both constants from the supports alone, evaluate the ledger at all five interior stations, verify the slope continuity at both load steps, and reconcile the identity with seat 8.1 — every number the engine-pinned value.', solution: [
          'The form: EI v = x³ − ⟨x−2⟩³ − ⟨x−4⟩³ + C1x + C2, from M(x) = 6x − 6⟨x−2⟩ − 6⟨x−4⟩ integrated twice.',
          'The constants: C2 = 0 (v(0), all brackets silent) and C1 = −24 (v(6): 216 − 64 − 8 + 6C1 = 0) — two conditions for two constants.',
          'The ledger: EI v = −23, −40, −46, −40, −23 kN·m³ at x = 1…5; sags 1.4375, 2.5, 2.875, 2.5, 1.4375 mm.',
          'The continuity reads: EI v′ = −12 on both sides of x = 2, +12 on both sides of x = 4 — the brackets carry it free.',
          'The identity: every station agrees with the region road to 1e-12, because the brackets are pre-computed origin shifts — the same integral wearing two costumes.',
        ], answer: 'One expression, two constants, the full ledger, free continuity and a machine-precision identity with seat 8.1 — the Macaulay method end to end.', figures: [
          { svg: somAS2(), caption: 'S2 — the couple counterfactual: what an applied couple would add (a degree-2 bracket, a slope kink) and why this specimen has none' },
        ] },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.2 check', items: [
      { q: 'The Macaulay bracket ⟨x−a⟩ⁿ evaluates to…', options: [
        '(x−a)ⁿ everywhere — an ordinary power wearing brackets',
        '0 for x < a and (x−a)ⁿ for x ≥ a — silent below, awake above',
        '0 for x > a — a cutoff that silences after the station',
        '|x−a|ⁿ — the absolute-value power, symmetric about a',
        'a random switch decided by the load\u2019s direction',
      ], answer: 1, explain: 'The bracket law has exactly two clauses: identically zero below the station a — the beam has not yet met the load — and the ordinary power (x−a)ⁿ from a onward. Option 0 erases the whole point: without the silent zone there would be no regions to collapse and no constants to save. Option 2 inverts the law, which would make the moment jump DOWN after the load instead of stepping into it. Option 3\u2019s absolute value is the mirror-image function the brackets were invented to avoid — it kinks at a instead of waking smoothly. Option 4 invents a switch the definition does not contain.' },
      { q: 'For the carried three-region specimen, the Macaulay form needs how many constants, closed by which conditions?', options: [
        'Six constants closed by six conditions — same as the region method',
        'Four constants closed by the four continuity conditions',
        'Two constants closed by v(0) = 0 and v(6) = 0 — the supports alone',
        'One constant closed by symmetry',
        'Zero constants — the brackets close everything themselves',
      ], answer: 2, explain: 'Integrating from the origin without re-anchoring leaves ONE pair of constants, C1 and C2, and the two support zeros close them: C2 = 0 falls out of v(0) with every bracket silent, and C1 = −24 falls out of v(6) = 216 − 64 − 8 + 6C1. Option 0 is seat 8.1\u2019s honest tax, which the method exists to abolish. Option 1 miscounts — the continuity conditions are not imposed at all; the bracket derivative chain enforces them automatically. Option 3\u2019s symmetry shortcut is a check, not a closure. Option 4 forgets that SOME constants always ride an integrated second-order ODE.' },
      { q: 'At the load station x = 2, the slope of the elastic curve is…', options: [
        'kinked — the concentrated force bends the slope abruptly',
        'stepped — the slope jumps by the shear increment',
        'continuous: EI v′ = −12 kN·m³ on BOTH sides of the station',
        'zero — the slope vanishes at every load station',
        'undefined — the bracket makes the derivative ambiguous there',
      ], answer: 2, explain: 'A concentrated force puts the jump one derivative up the ladder: V steps, M corners, v″ kinks — and v′ passes through the station untouched, reading −12 kN·m³ on both sides (3×4 − 24 with the just-woken bracket contributing −3ε² → 0). Option 0 is the classic confusion — it is an applied COUPLE that kinks the slope. Option 1 confuses the slope with the shear it integrates. Option 3 invents zeros the ledger does not carry (the slope is zero only at midspan). Option 4 denies the continuity the bracket\u2019s derivative chain guarantees — the switch-on is differentiable, so the slope is perfectly well defined.' },
      { q: 'The on-demand read at x = 2.5 gives EI v(2.5) =…', options: [
        '−46 kN·m³ — the midspan value borrowed',
        '−44.5 kN·m³, sag 2.78125 mm — one bracket awake',
        '−40 kN·m³ — the load-point value reused',
        '−23 kN·m³ — the quarter-point value',
        '+44.5 kN·m³ — the sign flipped at the plateau',
      ], answer: 1, explain: 'At x = 2.5 only the first bracket is awake: EI v = 2.5³ − ⟨0.5⟩³ − 0 − 24×2.5 = 15.625 − 0.125 − 60 = −44.5 kN·m³, and the unit chain 44.5/16,000 × 1000 lands the sag at 2.78125 mm. Option 0 borrows the midspan peak — but 2.5 m is not yet the peak. Option 2 reuses the station at x = 2. Option 3 reaches for the quarter-point. Option 4 gets the arithmetic right and the sign wrong — the sag is DOWNWARD, EI v is negative, and the sign discipline is half the marks.' },
      { q: 'Why must the Macaulay identity with seat 8.1\u2019s region constants hold to machine precision?', options: [
        'Because both roads use the same EI — any two methods agree when EI matches',
        'Because the brackets are pre-computed origin shifts — the same integral re-expressed',
        'Because the engine rounds both to seven decimals before comparing',
        'Because the specimen is symmetric — symmetry forces all methods to agree',
        'It need not — the two roads are independent approximations that happen to land close',
      ], answer: 1, explain: 'The bracket ⟨x−a⟩³ evaluated beyond a IS the shifted-origin polynomial the region integration would have produced, with the shift folded into the constants — so the two expressions are the same integral wearing two costumes, and their agreement at every station is exact to floating-point round-off (1e-12), not approximate. Option 0 confuses a shared constant with a shared integral. Option 3 — the verifier compares raw doubles. Option 4\u2019s symmetry explains one station, not the identity across all of them. Option 5 surrenders the exactness that makes the method worth teaching — these are not two approximations, they are one truth in two notations.' },
    ] },
  ],
}
