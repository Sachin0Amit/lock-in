import type { Block, Lesson } from '../../../src/data/library/types'

// seat 8.4 (som804), ENG RUN 31, every number rides
// pin_check_sm8.py 144 GREEN at engine truth exactly, SOURCE_LOG
// eng-sm-ch08-ground (Beer 7e ch.9 9.5/9.7/9.8 indeterminate-superposition
// read live pp. 561-591; Gere/Goodno 9e ch.10 arc carried; NPTEL IITG),
// helper family somC (c804, f804), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somC — palette c804, font f804 (seat 8.4 only)
// ------------------------------------------------------------------
const c804 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f804 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somCSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somCTxt = (x: number, y: number, s: string, size = 13, color = c804.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f804}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somCLine = (x1: number, y1: number, x2: number, y2: number, color = c804.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somCCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCDot = (x: number, y: number, color = c804.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somCPoly = (pts: [number, number][], color = c804.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somCArrow = (x1: number, y1: number, x2: number, y2: number, color = c804.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somCLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somCBadge = (cx: number, cy: number, label: string): string =>
  somCCirc(cx, cy, 11, c804.panel, c804.ink, 1.5) + somCTxt(cx, cy + 3.5, label, 10.5, c804.ink, 'middle', '700')
const somCPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c804.panel}" stroke="${c804.ink}" stroke-width="1.5"/>` + somCTxt(cx, y + size + 4, s, size, c804.ink, 'middle', '700')
}

// ------------------------------------------------------------------
// six body figures somCF1..somCF6
// ------------------------------------------------------------------
const somCF1 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'THE SPECIMEN GROWS A WALL — ONE DEGREE INDETERMINATE', 12, c804.ink))
  // fixed support hatch at A
  g.push(somCRect(xa - 16, 44, 12, 28, c804.ink))
  for (let i = 0; i < 4; i++) g.push(somCLine(xa - 16, 46 + i * 8, xa - 6, 42 + i * 8, c804.ink, 1.4))
  g.push(somCTxt(xa - 20, 88, 'FIXED A', 10.5, c804.ink, 'end', '700'))
  g.push(somCArrow(x2m, 32, x2m, 44, c804.red, 2.2), somCArrow(x4m, 32, x4m, 44, c804.red, 2.2))
  g.push(somCTxt(x2m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'), somCTxt(x4m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'))
  g.push(somCRect(xa, 44, xd - xa, 14, c804.panel, c804.ink))
  // roller at B
  g.push(somCCirc(xd - 6, 64, 6, c804.white, c804.ink, 1.6))
  g.push(somCLine(xd - 14, 76, xd + 6, 76, c804.ink, 2.2))
  g.push(somCTxt(xd, 88, 'ROLLER B', 10.5, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 112, 'unknowns: R_A, M_A, R_B — but statics gives only two equations', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(350, 132, 'ONE redundant: choose R_B as the release — the compatibility ledger will close it', 10.5, c804.teal, 'middle', '700'))
  g.push(somCTxt(350, 154, 'the two 6 kN loads stay; EI 16,000 kN·m² stays; only the support grows', 10, c804.mid))
  return somCSvg(700, 168, 'The propped cantilever specimen with the fixed wall at A, the roller at B and both loads carried', g)
}

const somCF2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'THE RELEASE — THE PRIMARY CANTILEVER AND ITS TIP SAG', 12, c804.ink))
  g.push(somCRect(xa - 16, 44, 12, 28, c804.ink))
  g.push(somCArrow(x2m, 32, x2m, 44, c804.red, 2.2), somCArrow(x4m, 32, x4m, 44, c804.red, 2.2))
  g.push(somCTxt(x2m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'), somCTxt(x4m + 12, 38, '6 kN', 10.5, c804.red, 'start', '700'))
  g.push(somCRect(xa, 44, xd - xa, 14, c804.panel, c804.ink))
  const curve: [number, number][] = []
  for (let i = 0; i <= 40; i++) {
    const x = (i * 6.0) / 40
    const eiv = x <= 2 ? (3 * x ** 2 * x / 6) - 0 : 0
    const d = x <= 2 ? (6 * x ** 2 * (18 - x) / 6) : (x <= 4 ? 64 + (6 * (x - 2) * ((x - 2) ** 2) * 0 + (x - 2) * 0 + (6 * x ** 2 * (18 - x) / 6 - 64)) : 224 - 0)
    curve.push([xa + x * 93.33, 44 + Math.min(d / 288, 1) * 60])
  }
  g.push(somCPoly(curve, c804.amber, 2.6))
  g.push(somCDot(xd, 44 + 60, c804.teal, 4))
  g.push(somCTxt(xd - 10, 116, 'tip sag 18 mm', 10.5, c804.teal, 'middle', '700'))
  g.push(somCTxt(350, 140, 'EI delta1 = P a²(3L−a)/6EI = 64 kN·m³ (a = 2) · EI delta2 = 224 kN·m³ (a = 4)', 10.5, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 160, 'sum 288 kN·m³ = 18.0 mm · the unit release at the tip: L³/3EI = 72 kN·m³ = 4.5 mm per kN', 10.5, c804.tealInk, 'middle', '700'))
  return somCSvg(700, 174, 'The primary cantilever released from the roller with both tip deflections and the unit release priced', g)
}

const somCF3 = (): string => {
  const g: string[] = []
  g.push(somCTxt(350, 20, 'THE COMPATIBILITY LEDGER — 288 = 72 × R_B', 12, c804.ink))
  g.push(somCRect(80, 44, 540, 44, c804.panel, c804.sep, 1.2))
  g.push(somCTxt(350, 62, 'the roller at B allows NO deflection', 11, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 80, '288 − 72 × R_B = 0  →  R_B = 4 kN EXACT', 12, c804.amber, 'middle', '700'))
  g.push(somCBadge(110, 112, '1'), somCTxt(350, 116, 'R_A = 12 − 4 = 8 kN — the wall shares the vertical carry', 10.5, c804.ink))
  g.push(somCBadge(110, 140, '2'), somCTxt(350, 144, 'M_A = 4 × 6 − 6 × 2 − 6 × 4 = 12 kN·m hogging — the wall moment', 10.5, c804.ink))
  g.push(somCBadge(110, 168, '3'), somCTxt(350, 172, 'the 4.5 mm-per-kN unit release cancels the 18 mm primary sag exactly', 10.5, c804.ink))
  g.push(somCTxt(350, 196, 'compatibility is one equation because the release was chosen to kill exactly one unknown', 10, c804.mid))
  return somCSvg(700, 210, 'The compatibility ledger closing the redundant reaction at four kilonewtons from the primary and unit deflections', g)
}

const somCF4 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'THE PROPPED M DIAGRAM — HOGGING 12, SAGGING 8, CONTRAFLEXURE 1.5', 12, c804.ink))
  // axis
  g.push(somCLine(xa, 96, xd, 96, c804.sep, 1.4, '6 4'))
  // M(x) = 8x - 12 - 6<x-2> - 6<x-4>, scale 2.2 px per kN·m, up = sagging
  const mx = (x: number) => 8 * x - 12 - 6 * Math.max(0, x - 2) - 6 * Math.max(0, x - 4)
  const pts: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    pts.push([xa + x * 93.33, 96 - mx(x) * 2.2])
  }
  g.push(somCPoly(pts, c804.amber, 2.6))
  // labels
  g.push(somCDot(xa, 96 + 12 * 2.2, c804.red, 4))
  g.push(somCTxt(xa + 30, 96 + 12 * 2.2 + 4, 'M(0) = −12', 10, c804.red, 'start', '700'))
  g.push(somCDot(x4m, 96 - 8 * 2.2, c804.teal, 4))
  g.push(somCTxt(x4m + 8, 96 - 8 * 2.2 - 6, 'M(4) = +8 — the sagging peak', 10, c804.teal, 'start', '700'))
  const cxp = xa + 1.5 * 93.33
  g.push(somCDot(cxp, 96, c804.orange, 4.5))
  g.push(somCTxt(cxp, 78, 'contraflexure x = 1.5', 10, c804.orange, 'middle', '700'))
  g.push(somCDot(xd, 96, c804.teal, 3.5))
  g.push(somCTxt(xd, 112, 'M(6) = 0 — the roller end free', 9.5, c804.mid, 'middle', '700'))
  g.push(somCTxt(350, 140, 'M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ kN·m, sagging-positive — the integration checks itself at B', 10.5, c804.mid))
  return somCSvg(700, 154, 'The propped beam moment diagram with the wall hogging twelve, the sagging peak eight at x four and the contraflexure point at one and a half metres', g)
}

const somCF5 = (): string => {
  const g: string[] = []
  const xa = 70, xc = 350, xd = 630
  g.push(somCTxt(350, 20, 'THE PROPPED ELASTIC CURVE — FLAT AT THE WALL, MAX AT √12', 12, c804.ink))
  g.push(somCLine(xa, 50, xd, 50, c804.sep, 1.4, '6 4'))
  const curve: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    const eiv = (4 / 3) * x ** 3 - 6 * x ** 2 - Math.max(0, x - 2) ** 3 - Math.max(0, x - 4) ** 3
    curve.push([xa + x * 93.33, 50 + (eiv / 40) * 40])
  }
  g.push(somCPoly(curve, c804.amber, 2.8))
  const ladder: [number, number, string][] = [[1, -14 / 3, '−14/3'], [2, -40 / 3, '−40/3'], [3, -19, '−19'], [4, -56 / 3, '−56/3'], [5, -34 / 3, '−34/3']]
  for (const [st, eiv, lab] of ladder) {
    const px = xa + st * 93.33
    g.push(somCDot(px, 50 + (eiv / 40) * 40, c804.teal, 3.5))
    g.push(somCTxt(px, 50 + (eiv / 40) * 40 + 14, lab, 9.5, c804.tealInk, 'middle', '700'))
  }
  const xstar = 3.4641016
  const eivstar = -19.7128129
  g.push(somCDot(xa + xstar * 93.33, 50 + (eivstar / 40) * 40, c804.orange, 5))
  g.push(somCTxt(xa + xstar * 93.33 + 8, 50 + (eivstar / 40) * 40 - 10, 'max −19.7128129', 10, c804.orange, 'start', '700'))
  g.push(somCTxt(xc, 130, 'x* = the root of EI v′ on [2,4] = the root of 12 = 3.4641016 m · delta_max = 1.2320508 mm', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(xc, 150, 'compatibility EI v(6) = 288 − 216 − 64 − 8 = 0 — the integration ITSELF verifies R_B', 10, c804.tealInk))
  return somCSvg(700, 164, 'The propped elastic curve with the fixed-end flat start, the ladder values and the maximum marked at the root of twelve', g)
}

const somCF6 = (): string => {
  const g: string[] = []
  g.push(somCTxt(350, 20, 'THE STIFFNESS VERDICT — WHAT THE WALL BUYS', 12, c804.ink))
  g.push(somCRect(70, 40, 270, 120, c804.white, c804.sep, 1.4, 8))
  g.push(somCTxt(205, 62, 'SIMPLY SUPPORTED (8.1)', 10.5, c804.mid, 'middle', '700'))
  g.push(somCTxt(205, 84, 'delta ladder (mm):', 10, c804.ink))
  g.push(somCTxt(205, 102, '1.4375 · 2.5 · 2.875 · 2.5 · 1.4375', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(205, 122, 'max at midspan by symmetry', 10, c804.mid))
  g.push(somCTxt(205, 140, 'no moment anchor anywhere', 10, c804.mid))
  g.push(somCRect(360, 40, 270, 120, c804.white, c804.sep, 1.4, 8))
  g.push(somCTxt(495, 62, 'PROPPED CANTILEVER (8.4)', 10.5, c804.teal, 'middle', '700'))
  g.push(somCTxt(495, 84, 'delta ladder (mm):', 10, c804.ink))
  g.push(somCTxt(495, 102, '0.2916667 · 0.8333333 · 1.1875 · 1.1666667 · 0.7083333', 10, c804.amber, 'middle', '700'))
  g.push(somCTxt(495, 122, 'max 1.2320508 mm at 3.4641016 m', 10, c804.mid))
  g.push(somCTxt(495, 140, 'the wall hogs 12 kN·m against the loads', 10, c804.mid))
  g.push(somCTxt(350, 186, '2.875 → 1.2320508 mm: the wall moment STEALS CURVATURE from the span', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(350, 206, 'the price the wall pays: 12 kN·m of hogging at A — stiffness is bought, never free', 10, c804.tealInk))
  return somCSvg(700, 220, 'The stiffness verdict deck comparing the simply supported and propped deflection ladders and naming the wall moment as the price', g)
}

// ------------------------------------------------------------------
// two solution figures somCS1..somCS2
// ------------------------------------------------------------------
const somCS1 = (): string => {
  const g: string[] = []
  g.push(somCTxt(350, 20, 'S1 — THE R_B COMPATIBILITY READ, DRAWN', 12, c804.ink))
  g.push(somCRect(80, 40, 540, 40, c804.panel, c804.sep, 1.2))
  g.push(somCTxt(350, 58, 'primary sag at B (both loads): 64 + 224 = 288 kN·m³ = 18 mm DOWN', 10.5, c804.ink, 'middle', '700'))
  g.push(somCTxt(350, 76, 'unit upward release at B: 72 kN·m³ = 4.5 mm UP per kN of R_B', 10.5, c804.ink, 'middle', '700'))
  g.push(somCArrow(350, 88, 350, 108, c804.teal, 2.4))
  g.push(somCTxt(350, 122, '18 = 4.5 × R_B  →  R_B = 4 kN — the roller wakes and pays exactly the primary sag', 10.5, c804.amber, 'middle', '700'))
  g.push(somCTxt(350, 144, 'the two roads agree: superposition (18/4.5) and the integration\u2019s own v(6) = 0', 10, c804.mid))
  return somCSvg(700, 158, 'Solution sketch of the redundant reaction read from the compatibility ledger of primary and unit deflections', g)
}

const somCS2 = (): string => {
  const g: string[] = []
  const xa = 70, x2m = 256.7, xc = 350, x4m = 443.3, xd = 630
  g.push(somCTxt(350, 20, 'S2 — THE FIXED-END MOMENT LADDER, TO SCALE', 12, c804.ink))
  g.push(somCLine(xa, 90, xd, 90, c804.sep, 1.4, '6 4'))
  const mx = (x: number) => 8 * x - 12 - 6 * Math.max(0, x - 2) - 6 * Math.max(0, x - 4)
  const pts: [number, number][] = []
  for (let i = 0; i <= 60; i++) {
    const x = (i * 6.0) / 60
    pts.push([xa + x * 93.33, 90 - mx(x) * 2.2])
  }
  g.push(somCPoly(pts, c804.amber, 2.6))
  for (const [st, lab] of [[0, '−12'], [2, '+4'], [3, '+6'], [4, '+8'], [6, '0']] as [number, string][]) {
    const px = xa + st * 93.33
    g.push(somCDot(px, 90 - mx(st) * 2.2, c804.teal, 3.5))
    g.push(somCTxt(px, 90 - mx(st) * 2.2 - 8, lab, 10, c804.tealInk, 'middle', '700'))
  }
  g.push(somCTxt(xc, 124, 'the ladder −12, 4, 6, 8, 4, 0 kN·m closes at the roller — the integration\u2019s own boundary check', 10.5, c804.amber))
  g.push(somCTxt(xc, 144, 'contraflexure at x = 1.5 m: the curvature changes sign where the wall\u2019s hogging loses the fight', 10, c804.mid))
  return somCSvg(700, 158, 'Solution sketch of the propped beam moment ladder from minus twelve at the wall to zero at the roller', g)
}

// ------------------------------------------------------------------
// lesson export
// ------------------------------------------------------------------
export const lessonSom804: Lesson = {
  id: 'som-indeterminate-superposition',
  number: '8.4',
  title: 'Indeterminate Beams by Superposition',
  concepts: ['statically indeterminate beams', 'propped cantilever', 'redundant reaction', 'compatibility', 'primary structure', 'superposition', 'fixed-end moment', 'point of contraflexure'],
  objectives: [
    'Recognize the degree of indeterminacy of the propped specimen and choose the redundant release honestly',
    'Price the primary structure\u2019s tip deflections from the standard table and close the compatibility ledger at R_B = 4 kN',
    'Integrate the indeterminate elastic curve from the fixed end and let its own v(6) = 0 verify the redundant',
    'Compare the propped and simply supported stiffness verdicts and name what the wall moment buys and costs',
  ],
  prerequisites: ['som-moment-area-theorems'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Specimen Grows a Wall' },
    { kind: 'para', text: 'Three seats built the deflection machinery on the carried specimen — integration, brackets, areas — and every read assumed the beam was statically determinate: reactions from statics alone, moment diagram from the reactions alone, deflection from the moment diagram alone. This seat changes the support and the story at once. The left support A becomes FIXED — slope and deflection both arrested — while the roller stays at B. Count the unknowns: a vertical reaction and a wall moment at A, a vertical reaction at B — three unknowns against two equilibrium equations. One degree statically indeterminate, the simplest honest case, and the gateway case: every real bridge girder, machine frame and building floor over two supports lives one or more degrees past statics.' },
    { kind: 'para', text: 'The loads do not change: the same two 6 kN forces at x = 2 and x = 4 on the same 6 m span with the same EI = 16,000 kN·m². That discipline is the whole point — the specimen carries forward, so when the answer arrives you will be able to lay the propped ladder beside the simply supported ladder of seat 8.1 and SEE what the wall bought. The machinery you will use is the machinery seats 8.1-8.3 built: the deflection formulas of the standard table, the bracket integration of seat 8.2, and the compatibility idea that a support which forbids motion gets a deflection equation instead of an equilibrium one.' },
    { kind: 'figure', caption: 'Figure F1 — The propped specimen: the fixed wall at A, the roller at B, both loads carried, the three support unknowns named against the two statics equations', svg: somCF1() },
    { kind: 'para', text: 'Figure F1 draws the new support and states the counting honestly. The wall at A carries a vertical reaction R_A AND a moment M_A — the hatching marks a support that grips the beam\u2019s end section, refusing it both translation and rotation. The roller at B carries R_B alone. Statics delivers two equations — vertical equilibrium and one moment sum — against three unknowns, so one unknown is beyond statics: the beam is one degree indeterminate, and that one degree is not an error to fix but information to price. The caption names the strategy before any algebra: choose R_B as the release, because the roller\u2019s constraint is the one whose physical statement — zero deflection at B — is a deflection equation, and deflection equations are exactly what seats 8.1-8.3 taught us to write.' },
    { kind: 'para', text: 'Why release R_B rather than the wall moment M_A? The choice is free in principle — any one of the three unknowns can be the redundant — but the arithmetic is not equally kind. Releasing R_B leaves a cantilever, whose tip deflection is ONE table entry; releasing M_A leaves a simply supported beam with an applied end couple, whose deflection field is a messier pair of table entries; releasing R_A is geometrically incoherent for a fixed support. The craft rule: release the constraint whose ABSENCE produces the structure you can price fastest, and whose PRESENCE you can state as one deflection or one slope equation. On this specimen the roller wins on both counts — and that is exactly how the real tables are built: each support arrangement has its natural release.' },
    { kind: 'heading', text: 'Release and Price: the Primary Structure' },
    { kind: 'para', text: 'Superposition\u2019s move is a controlled demolition: remove the redundant constraint and keep the loads, leaving the PRIMARY structure — here a cantilever fixed at A and free at B, carrying both 6 kN loads. The primary is determinate (two unknowns, two equations: R_A = 12 kN, M_A = 36 kN·m by end moments... the engine records the cantilever\u2019s own wall moment as 12 + 24 = 36 kN·m), and its deflection at the released support is computable from seat 8.4\u2019s own table anchors. For a point load P at distance a from the wall on a cantilever of span L, the tip deflection is P a²(3L − a)/6EI — the table anchor the worked examples of seat 8.1 already banked at 4.0 mm (a = 2) and 14.0 mm (a = 4).' },
    { kind: 'para', text: 'Superpose the two loads honestly — the elastic curve is linear in the loads, so the tip sags simply add: EI delta1 = 6 × 4 × (18 − 2)/6 = 64 kN·m³ and EI delta2 = 6 × 16 × (18 − 4)/6 = 224 kN·m³, summing to 288 kN·m³. In millimetres: 288/16,000 × 1000 = 18.0 mm of tip sag — the roller, if it were absent, would watch the beam\u2019s end drop eighteen millimetres. And the second half of the ledger prices the substitute: an upward unit force at the tip deflects the cantilever tip by L³/3EI = 216/3 = 72 kN·m³ = 4.5 mm per kN. Those two numbers — 18 mm of sag, 4.5 mm per kN of rescue — are the whole compatibility story, one ratio away from the answer.' },
    { kind: 'para', text: 'The linearity that licenses the addition deserves its own sentence, because it is the theorem the whole seat rides. The elastic-curve ODE EI v″ = M(x) is LINEAR in the loads: double the loads, double the deflections; two load cases together deflect exactly as the sum of their separate deflections. That is why the two tip sags add (64 + 224 = 288) and why the rescue force enters the same ledger linearly (72 per kilonewton). Superposition is not an approximation — it is exact for linear elastic beams at small deflection, the same regime the whole chapter lives in. The moment it breaks (large deflections, material nonlinearity, contact) is the moment the stiffness machinery of later courses takes over, and the honest engineer knows which regime they are standing in.' },
    { kind: 'para', text: 'The standard table this seat rides also deserves its census, because the exercises will call its entries by name. Four anchors carry the whole seat: the cantilever tip under a point load P at distance a — Pa²(3L−a)/6EI, the entry the compatibility ledger prices both load cases with; the cantilever tip under a UNIT tip force — L³/3EI, the rescue rate; the simply supported center load — PL³/48EI, the 1.6875 mm anchor seat 8.1 banked; and the simply supported end moment — ML/3EI, the entry that prices any applied-couple release. Every entry is itself a deflection read of the kind seats 8.1-8.3 computed — the table is the chapter’s own machinery, pre-computed and shelved. Know what each entry prices and the superposition method is not formula recall but ledger assembly: the craft this seat exists to teach.' },
    { kind: 'figure', caption: 'Figure F2 — The release deck: the primary cantilever with both loads, the two tip deflections 64 and 224 kN·m³, the 18 mm sum, and the unit release at 72 kN·m³', svg: somCF2() },
    { kind: 'para', text: 'Figure F2 shows the demolition and its price. The wall remains; the roller is gone; the amber curve is the primary cantilever\u2019s exaggerated deflected shape, drooping toward the free end. The teal dot at the tip marks the 18 mm sag, and the caption line carries the arithmetic: the load at a = 2 contributes 64 kN·m³, the load at a = 4 contributes 224 — the nearer load steals the bigger share of the stiffness budget, which is why the standard table prices each load separately and superposition sums them. The bottom line banks the rescue rate: 4.5 mm per kilonewton of upward force at the tip. Two numbers, one ratio — the figure is deliberately spare because the computation is deliberately spare.' },
    { kind: 'heading', text: 'The Compatibility Ledger' },
    { kind: 'para', text: 'Compatibility is one sentence with the force of an equation: the roller at B allows NO vertical motion, so the primary\u2019s 18 mm sag plus the rescue force\u2019s effect must cancel exactly. In the engine\u2019s units: 288 − 72 × R_B = 0, solving R_B = 288/72 = 4 kN EXACTLY. The cleanliness is not luck — the specimen\u2019s geometry was chosen two books ago with clean numbers, and the compatibility ledger inherits them. Statics then closes the rest: vertical equilibrium gives R_A = 12 − 4 = 8 kN, and the moment sum about A gives the wall moment M_A = 4 × 6 − 6 × 2 − 6 × 4 = 12 kN·m, HOGGING — the wall grips the beam\u2019s end and bends it against the loads.' },
    { kind: 'para', text: 'Notice what the ledger did NOT need: no continuity conditions, no constant bookkeeping, no second-order ODE — the redundant was priced from two deflection numbers and one support statement. That is the method\u2019s economy, and it scales: a two-span continuous beam has two redundants and writes two compatibility equations (zero deflection at each interior support), each assembled from the same table entries. The degree of indeterminacy counts the equations; the table counts the entries; superposition does the rest. The exam power and the design-office power are the same power — deflections are the currency every redundant is priced in.' },
    { kind: 'figure', caption: 'Figure F3 — The compatibility ledger: 288 − 72 × R_B = 0 pins R_B = 4 kN, then statics closes R_A = 8 kN and the hogging wall moment 12 kN·m', svg: somCF3() },
    { kind: 'para', text: 'Figure F3 is the ledger on one canvas. The top band states the constraint — the roller allows no deflection — and the amber line carries the equation: 288 minus 72 times R_B equals zero, so R_B is 4 kN exactly. The three numbered rows close the support set: R_A at 8 kN by vertical equilibrium, the wall moment at 12 kN·m hogging by the moment sum, and the honesty note that the 4.5 mm-per-kN rescue cancels the 18 mm sag exactly. The bottom line names the design principle the ledger embodies: one release, one equation, one unknown — choose the release so its compatibility statement is a deflection you can price, and the indeterminate beam becomes a determinate calculation wearing one extra equation.' },
    { kind: 'para', text: 'The method’s census habit is worth one explicit paragraph, because the exam papers love to hide the degree. The counting rule: unknowns minus equations equals the degree, and for beams the unknowns live at the SUPPORTS (a pin carries two force unknowns, a roller one, a fixed end two forces plus a moment — three), while the equations are the two planar statics identities. This specimen: three at the supports, two equations, one degree. A two-span continuous beam on three rollers: three unknowns, two equations, one degree — the SAME degree as our propped case, closed by ONE compatibility equation. A fixed-both-ends beam: six unknowns, two equations, FOUR degrees. The census takes ten seconds and it sizes the ledger before any arithmetic: every degree is one compatibility equation, and every compatibility equation is one table call.' },
    { kind: 'para', text: 'The ledger also teaches what a redundant IS, which is worth naming before the worked example. A redundant is not an extra force — it is a constraint whose value the structure CHOOSES by refusing to deform. The roller at B does not know it carries 4 kN; it knows only that the beam may not pass through it, and the beam’s stiffness distributes the loads so that the no-penetration law holds. Every indeterminate structure solves the same problem internally — the compatibility equations ARE the structure’s decision procedure. When this seat closes 288 − 72 R_B = 0, it is reading the beam’s own decision off the deflection table; when chapter 9’s energy methods close the same number by Castigliano, they will be reading the same decision in strain-energy currency. Two languages, one beam.' },
    { kind: 'example', title: 'Worked example — DF8/DF9: the propped beam\u2019s moment diagram and its own elastic curve', steps: [
      'Assemble the moment field from the closed supports: M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ kN·m, sagging-positive — the wall\u2019s hogging enters as the constant −12.',
      'The ladder: M(0) = −12, M(2) = 4, M(3) = 6, M(4) = 8, M(5) = 4, M(6) = 0 — and M(6) = 0 is not decoration: the roller end MUST be moment-free, so the diagram closing at zero is the integration\u2019s own boundary check.',
      'The contraflexure station: M crosses zero where 8x − 12 = 0, at x = 1.5 m EXACT — the curvature changes sign there, and the elastic curve will show its inflection.',
      'Integrate from the fixed end: EI v″ = M(x) with v′(0) = 0 and v(0) = 0 pinning C1 = 0 and C2 = 0 — EI v′ = 4x² − 12x − 3⟨x−2⟩² − 3⟨x−4⟩², EI v = (4/3)x³ − 6x² − ⟨x−2⟩³ − ⟨x−4⟩³.',
      'The compatibility read: EI v(6) = 288 − 216 − 64 − 8 = 0 — the integration ITSELF verifies R_B = 4 kN, a second road on the redundant.',
      'The deflection ladder: EI v(1) = −14/3, v(2) = −40/3, v(3) = −19, v(4) = −56/3, v(5) = −34/3 kN·m³ — in millimetres 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333.',
      'The maximum: v′ = 0 on [2, 4] reduces to x² − 12 = 0, so x* = 3.4641016 m; EI v(x*) = −19.7128129 kN·m³, delta_max = 1.2320508 mm.',
      'The verdict: the propped maximum 1.2320508 mm is LESS than half the simply supported midspan 2.875 mm — the wall steals curvature, and the exercises will price the trade.',
    ], answer: 'R_B = 4 kN closes the ledger twice (superposition and integration); the wall hogs 12 kN·m with contraflexure at x = 1.5 m; the propped sag peaks at 1.2320508 mm at x = 3.4641016 m.' },
    { kind: 'figure', caption: 'Figure F4 — The propped M diagram to scale: hogging 12 at the wall, sagging 8 at x = 4, contraflexure at x = 1.5 m, and the roller end closing at zero', svg: somCF4() },
    { kind: 'para', text: 'Figure F4 draws the moment field the closed supports bought, and the shape is the chapter\u2019s new signature: the curve STARTS below the axis (the wall\u2019s −12 kN·m hogging — tension on top at the grip), climbs through the contraflexure point at x = 1.5 m where the bending sense flips, peaks at +8 kN·m under the second load, and descends to zero at the roller. The orange dot marks the contraflexure — the inflection of the elastic curve to come — and the caption carries the bracket expression that generated the curve. Compare the simply supported twin: its diagram was all sagging, triangle-plateau-triangle. The wall did not move the loads; it moved the DIAGRAM — and every deflection number this seat quotes is downstream of that moved diagram.' },
    { kind: 'figure', caption: 'Figure F5 — The propped elastic curve: flat at the wall, the ladder values, the maximum −19.7128129 kN·m³ at 3.4641016 m, and the compatibility read at B', svg: somCF5() },
    { kind: 'para', text: 'Figure F5 draws what the integration produced. The curve leaves the wall FLAT — the fixed end\u2019s zero slope, the boundary condition that pinned C1 — then sags gently to the maximum marked in orange at x = 3.4641016 m, then recovers to land exactly on the axis at B: the compatibility read EI v(6) = 0 drawn as the curve\u2019s own ending. The teal dots carry the ladder in the engine\u2019s fractional currency (−14/3, −40/3, −19, −56/3, −34/3 kN·m³), and the caption converts the peak to 1.2320508 mm. Note where the maximum SITS: not at midspan — the wall pulled the sag\u2019s peak toward itself, to the root of twelve — because the beam now fights the loads with a moment anchor on one side only, and the balance point of that fight is asymmetric.' },
    { kind: 'para', text: 'The off-center maximum also carries a lesson about WHERE the wall’s help concentrates. The propped curve is flat at the wall (the fixed end’s zero slope), sags to its 1.2320508 mm peak at 3.4641016 m — LEFT of midspan, on the wall’s side — and recovers to zero at the roller. The peak’s position is the balance point between the wall’s hogging (strongest at A, gone by 1.5 m of leverage) and the loads’ sagging (strongest under the loads). The wall pulls the balance toward itself; the simply supported twin had no such pull, so its peak sat at the symmetry axis. When a design conversation asks “where does this beam sag worst?”, the answer is a property of the SUPPORTS as much as the loads — and the root-of-twelve station is the specimen’s honest answer.' },
    { kind: 'heading', text: 'The Stiffness Verdict' },
    { kind: 'para', text: 'Lay the two ladders side by side and the wall\u2019s purchase is visible at a glance: the simply supported sags of 1.4375, 2.5, 2.875, 2.5, 1.4375 mm collapse to 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333 mm — the propped beam sags less than HALF as much at every station, and its governing number drops from 2.875 to 1.2320508 mm, a 57 percent reduction. The mechanism is the wall moment: 12 kN·m of hogging at A bends the beam AGAINST the loads, stealing curvature from the span exactly where the loads were bending it most. Stiffness was bought, and the currency it was bought in is the fixed-end moment the wall must carry — 12 kN·m of bending the support steel and its anchorage must resist, forever, under every load case.' },
    { kind: 'para', text: 'That trade is the indeterminate design conversation in miniature. The simply supported beam is honest and cheap: two pins, no moment anchor, all the sag. The propped beam is stiff and expensive: a foundation that can deliver 12 kN·m without rotating, tolerance for the reactions it imposes (the 4 kN at B is REAL — a support that shifts under load), and a sensitivity the determinate beam never had: settle the roller a few millimetres and the compatibility ledger changes, redistributing every internal action. Determinate structures carry their loads regardless of support motion; indeterminate structures price support motion into every reaction. Seat 8.3\u2019s theorems and this seat\u2019s ledger are the tools that price it — and chapter 9\u2019s energy methods will price it again in Castigliano\u2019s currency, on the same specimen.' },
    { kind: 'para', text: 'The sensitivity paragraph deserves its number, because the settle what-if in the exercises rides it. Move the roller DOWN by 2 mm and the compatibility statement changes from “zero deflection at B” to “minus two millimetres at B”: the ledger becomes 288 − 72 R_B = −32 kN·m³, and the roller’s take grows from 4 kN to 4.4444444 kN — a ninth of the original value, redistributed by two millimetres of ground. The wall moment moves with it, every internal action re-prices. That is the honest cost of indeterminacy: the structure buys stiffness with sensitivity, and the designer’s specification must state the tolerance the supports will be built to. The determinate twin shrugs at settlement; the propped specimen listens to every millimetre.' },
    { kind: 'figure', caption: 'Figure F6 — The stiffness verdict deck: the two ladders side by side, the 57 percent reduction, and the wall moment named as the price', svg: somCF6() },
    { kind: 'para', text: 'Figure F6 closes the chapter with the verdict cards. The left card is seat 8.1\u2019s ladder; the right card is this seat\u2019s; the amber line between them carries the comparison — 2.875 down to 1.2320508 mm, less than half — and the teal line names the mechanism and the price in one sentence: the wall moment steals curvature, and 12 kN·m of hogging is what it costs. The design moral sits underneath: stiffness is bought, never free. Every propped or continuous beam in the built world is this trade — and every one of them was priced by the arithmetic this chapter taught: integrate, bracket, or walk the areas, then close the compatibility ledger.' },
    { kind: 'para', text: 'The exam register that falls out of this seat is precise, and it is worth stating as the battery’s opening brief. Four skills get tested, in rising order: the CENSUS (count unknowns and equations; name the degree in one line), the RELEASE (choose the redundant and justify it by the priceability of the primary), the LEDGER (write one compatibility equation from the table entries and close the redundant exactly), and the VERDICT (integrate the indeterminate curve, self-verify at the released support, and compare against the determinate twin). Every question in the battery below rides one of those four rungs, and the full essay at L6 climbs all of them. The pinned numbers — 64, 224, 288, 72, 4, 8, 12, the ladder fractions, 3.4641016, 1.2320508 — are already engine-verified; the craft is running the four rungs in order without dropping one.' },
    { kind: 'para', text: 'A last word on the CONTINUOUS family, because the propped case is its one-degree member and the exam papers scale it. A two-span continuous beam on three rollers carries the same single degree this seat closed: ONE interior support is redundant, ONE compatibility equation prices it — the deflection at that support, assembled from the spans’ table entries exactly as 288 − 72 R_B was. Add a third span and the degree rises to two: two interior supports, two compatibility equations, solved simultaneously — the ledger grows but the grammar does not. The three-moment theorem of the classical literature and the moment-distribution method of the hardy-cross tradition are bookkeeping devices for exactly those multi-degree ledgers, and both are one step past the machinery this seat built. The propped cantilever is not a toy; it is the unit cell of every continuous structure in the built world.' },
    { kind: 'para', text: 'With that, the specimen’s chapter-long evolution is complete: chapter 5 read its internal actions, chapter 6 its bending stresses, chapter 7 its transformed states, and this chapter its elastic curve — determinate and indeterminate, by integration, brackets, areas and a compatibility ledger. The engineering shelf’s second book closes its eighth seat with the beam no longer a diagram but a SHAPE, and every number in that shape riding a verify-first engine at seven decimals. The exercises below are the recital; the next fire closes the chapter’s gates.' },
    { kind: 'para', text: 'One more read of the propped SHAPE before the exercises, because the geometry tells the story the numbers only confirm. The propped curve is the primary cantilever’s dramatic droop (18 mm at the tip) pulled back by the rescue force’s own deflection field (4 kN lifting 18 mm at the tip), and the overlap of those two fields IS the final curve: still drooping, but only to 1.2320508 mm, and landing exactly on the roller. Superposition draws as well as it computes — sketch the released shape, sketch the rescue shape, and the propped shape is their algebraic sum at every station. The sketching habit is worth building now: it catches sign errors that arithmetic hides, and it is the fastest sanity-check any closed redundant will ever get.' },
    { kind: 'para', text: 'And the forward link that closes the chapter: chapter 9 will make the specimen’s columns carry what its beams carried here. The buckling seat will ask how a member that is INDETERMINATE in its stiffness fails by instability, and the energy seat will re-derive this seat’s compatibility ledger in Castigliano’s currency — the same R_B = 4 kN falling out of a derivative of strain energy. The whole deflection machinery of chapter 8 is the loading layer for both: the elastic curve is the shape whose energy the theorems differentiate. Keep the ledgers — ladders, constants, areas, compatibilities — because the next chapter reads them back.' },
    { kind: 'exercises', title: 'Seat 8.4 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Count the support unknowns of the propped specimen, count the available statics equations, and state the degree of indeterminacy.', solution: [
          'Unknowns: R_A, M_A (the wall grips both) and R_B — three.',
          'Statics: vertical equilibrium plus one moment sum — two equations.',
          'Three minus two: ONE degree statically indeterminate.',
        ], answer: 'Three unknowns against two equations — one degree indeterminate, priced by one compatibility equation.' },
        { q: 'State the compatibility condition that closes the redundant R_B, and write it as the engine\u2019s ledger equation.', solution: [
          'The roller at B allows no vertical deflection: the primary\u2019s sag there plus the rescue force\u2019s lift must cancel.',
          'In engine units: EI delta_primary = 288 kN·m³, EI unit release = 72 kN·m³ per kN — 288 − 72 R_B = 0.',
          'R_B = 4 kN exactly.',
        ], answer: '288 − 72 R_B = 0 → R_B = 4 kN — the zero-deflection statement of the roller, priced in deflections.' },
        { q: 'Quote the primary structure of this release and name the deflection formula each load uses.', solution: [
          'Primary: cantilever fixed at A, free at B, carrying both 6 kN loads — the roller removed.',
          'Each load prices by the cantilever tip formula P a²(3L − a)/6EI.',
          'At a = 2: 64 kN·m³; at a = 4: 224 kN·m³ — superposition sums them to 288.',
        ], answer: 'The released cantilever, both loads priced by Pa²(3L−a)/6EI at 64 and 224 kN·m³ — the standard table doing the work.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Verify the unit-release value L³/3EI = 72 kN·m³ on this specimen and convert it to millimetres per kilonewton.', solution: [
          'L³/3 = 216/3 = 72 kN·m³ (EI already factored as the divisor).',
          '72/16,000 × 1000 = 4.5 mm of tip lift per kilonewton of upward force.',
          'That 4.5 is the exchange rate the compatibility ledger divides by.',
        ], answer: '72 kN·m³ = 4.5 mm per kN — the rescue rate at the tip, the ledger\u2019s divisor.' },
        { q: 'Close R_A and M_A by statics once R_B = 4 kN is known, with the moment sum shown explicitly.', solution: [
          'Vertical equilibrium: R_A = 12 − 4 = 8 kN.',
          'Moment sum about A: M_A + 6 × 2 + 6 × 4 − 4 × 6 = 0 → M_A = 24 − 36 = −12, magnitude 12 kN·m HOGGING.',
          'The sign: the wall moment bends the beam against the loads — tension on top at the grip.',
        ], answer: 'R_A = 8 kN and M_A = 12 kN·m hogging — the wall\u2019s share of the carry, closed by one moment sum.' },
        { q: 'Evaluate M(2) and M(4) from the propped expression M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ and compare each against the simply supported twin.', solution: [
          'M(2) = 16 − 12 − 0 − 0 = 4 kN·m — the SS twin read 12 (the plateau onset).',
          'M(4) = 32 − 12 − 12 − 0 = 8 kN·m — the SS twin read 12 (the plateau).',
          'The wall moment has SUBTRACTED 8 kN·m at every station past the contraflexure — the diagram moved, the loads did not.',
        ], answer: 'M(2) = 4 and M(4) = 8 kN·m against the twin\u2019s flat 12 — the wall\u2019s −12 shifted the whole diagram down at the ends.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Locate the contraflexure station of the propped beam and explain what physically happens there.', solution: [
          'The moment crosses zero where 8x − 12 = 0: x = 1.5 m exactly.',
          'Left of 1.5 m the wall\u2019s hogging wins (tension on top); right of it the loads\u2019 sagging wins (tension below).',
          'The curvature changes SIGN there — the elastic curve carries its inflection at 1.5 m.',
        ], answer: 'x = 1.5 m — the hogging-to-sagging handover, the elastic curve\u2019s inflection point.' },
        { q: 'Integrate the propped moment field once from the fixed end and write EI v′, quoting which boundary condition pins which constant.', solution: [
          'EI v″ = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩; integrate: EI v′ = 4x² − 12x − 3⟨x−2⟩² − 3⟨x−4⟩² + C1.',
          'The wall refuses rotation: v′(0) = 0 pins C1 = 0.',
          'The slope expression is complete with one condition — the fixed end speaks twice (slope and deflection), and this was its first word.',
        ], answer: 'EI v′ = 4x² − 12x − 3⟨x−2⟩² − 3⟨x−4⟩² with C1 = 0 from v′(0) = 0 — the wall\u2019s first boundary word.' },
        { q: 'Complete the integration to EI v, verify the compatibility read EI v(6) = 0 term by term, and state what that read proves.', solution: [
          'EI v = (4/3)x³ − 6x² − ⟨x−2⟩³ − ⟨x−4⟩³ + C2, with v(0) = 0 pinning C2 = 0.',
          'At x = 6: (4/3)216 − 216 − 64 − 8 = 288 − 288 = 0.',
          'The integration reproduces the roller\u2019s zero — it PROVES R_B = 4 kN was the right redundant, by a second road (the integration road on the superposition answer).',
        ], answer: '288 − 216 − 64 − 8 = 0 at B — the integration itself verifies the redundant, two roads on R_B.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Build the propped deflection ladder at x = 1 through 5 from EI v = (4/3)x³ − 6x² − ⟨x−2⟩³ − ⟨x−4⟩³, and convert all five to millimetres.', solution: [
          'EI v(1) = 4/3 − 6 = −14/3; EI v(2) = 32/3 − 24 = −40/3; EI v(3) = 36 − 54 − 1 = −19.',
          'EI v(4) = 256/3 − 96 − 8 = −56/3; EI v(5) = 500/3 − 150 − 27 − 1 = −34/3 — all kN·m³.',
          'Millimetres (÷16,000 × 1000): 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333.',
        ], answer: 'The ladder −14/3, −40/3, −19, −56/3, −34/3 kN·m³ converts to 0.2916667, 0.8333333, 1.1875, 1.1666667, 0.7083333 mm.', figures: [
          { svg: somCS1(), caption: 'S1 — the R_B compatibility read drawn: 18 mm of primary sag against 4.5 mm-per-kN of rescue, closing at 4 kN' },
        ] },
      ] },
      { level: 'L5', questions: [
        { q: 'The what-if: the roller settles 2 mm after construction. Write the new compatibility ledger (288 − 72 R_B = −EI × 2e-3 in kN·m³) and solve for the redistributed R_B, quoting the sign discipline.', solution: [
          'The roller now sits 2 mm BELOW the axis: the beam must sag TO it — EI v(6) = EI × (−2e-3) = −32 kN·m³ (down is negative in EI·v).',
          'Ledger: 288 − 72 R_B = −32 → R_B = 320/72 = 4.4444444 kN.',
          'The settle INCREASED the roller\u2019s take — the indeterminate beam redistributes its internal actions with every support motion; the determinate twin would never notice.',
        ], answer: 'A 2 mm settle re-prices R_B to 4.4444444 kN — support motion redistributes everything in an indeterminate beam.', figures: [
          { svg: somCS2(), caption: 'S2 — the fixed-end moment ladder drawn: −12, 4, 6, 8, 4, 0 kN·m, closing at the roller' },
        ] },
        { q: 'Superpose in reverse: show that the propped solution PLUS a 4 kN upward point force at B on the primary cantilever reconstructs the simply supported ladder at every station — the check that the release was honest.', solution: [
          'The propped solution IS primary-loads + 4 kN-up-at-B on the cantilever, by construction — the identity to verify is the reverse read.',
          'At B: 288 (primary sag) − 4 × 72 (the rescue) = 0 — the cantilever tip lands on the axis, becoming the roller.',
          'At the stations: EI v_prop(x) = EI v_primary(x) − 4 × EI v_unit(x); the engine verifies the identity at 1, 2, 3, 4, 5 — the release was honest, the reconstruction closes.',
    { kind: 'para', text: 'The reverse-superposition check in the battery is the seat’s quiet masterpiece of verification, and it deserves its frame before you meet it. The propped solution was BUILT as primary-loads plus a 4 kN tip rescue on the cantilever; reversing the construction — taking the propped curve and subtracting the rescue’s own field — must walk you back to the primary cantilever’s curve exactly. At the tip the arithmetic is one line (288 − 4 × 72 = 0); at the interior stations the engine verifies the identity on the full ladder. A construction that verifies in BOTH directions is not just consistent — it is self-contained, needing no external truth to stand on. That is the standard this chapter holds every closure to: forward road, reverse road, one curve.' },
        ], answer: 'The propped curve is the cantilever curve minus 4 kN of tip rescue at every station — the superposition identity, verified both ways.' },
        { q: 'Design-note essay: write the honest specification comparison a client should see between the SS and propped versions of this specimen — sag, utilization, support demands, and the settle sensitivity.', solution: [
          'Sag: 2.875 mm (SS) vs 1.2320508 mm (propped) — the propped design more than halves the governing deflection.',
          'Utilization against the 12 mm roof: 23.9583 percent vs 10.26709 percent.',
          'Support demands: SS needs two verticals; propped needs two verticals PLUS a 12 kN·m moment anchor that never relaxes.',
          'Sensitivity: SS reactions are motion-blind; propped reactions re-price with every settlement (the 2 mm what-if moved R_B by a ninth).',
        ], answer: 'The propped beam buys half the sag at the price of a permanent moment anchor and settle sensitivity — the specification states both sides.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The full essay: choose the redundant, release, price the primary from the table, close the compatibility ledger, assemble the moment field, integrate the indeterminate elastic curve, verify the redundant by the integration\u2019s own boundary read, locate the maximum, and compare the stiffness verdicts — every number the engine-pinned value.', solution: [
          'The release: R_B chosen; the primary cantilever sags 64 + 224 = 288 kN·m³ = 18 mm at B; the unit release rates 72 kN·m³ = 4.5 mm per kN.',
          'The ledger: 288 − 72 R_B = 0 → R_B = 4 kN EXACT; statics closes R_A = 8 kN, M_A = 12 kN·m hogging.',
          'The moment field: M(x) = 8x − 12 − 6⟨x−2⟩ − 6⟨x−4⟩ — ladder −12, 4, 6, 8, 4, 0, contraflexure at 1.5 m.',
          'The curve: C1 = C2 = 0 from the wall; EI v(6) = 288 − 216 − 64 − 8 = 0 — the integration verifies R_B; ladder −14/3, −40/3, −19, −56/3, −34/3 kN·m³.',
          'The maximum: x* = 3.4641016 m, EI v(x*) = −19.7128129, delta_max = 1.2320508 mm against the SS 2.875 mm — the wall stole curvature and paid 12 kN·m.',
        ], answer: 'The full indeterminate chain — release, price, close, integrate, self-verify, locate, compare — every number the engine\u2019s, the specimen\u2019s wall honestly priced.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Seat 8.4 check', items: [
      { q: 'The propped specimen is statically indeterminate to degree…', options: [
        'zero — the roller can be dropped with no loss',
        'one — three support unknowns against two statics equations',
        'two — both supports add a moment unknown each',
        'three — one per load applied',
        'four — the degree counts the loads, not the supports',
      ], answer: 1, explain: 'The wall carries R_A and M_A, the roller carries R_B: three unknowns. Statics offers two equations (vertical equilibrium, one moment sum). Three minus two is ONE — option 1 — and that degree is not an error but a priced unknown, closed by the compatibility ledger. Option 0 denies the wall\u2019s grip. Option 2 miscounts: the roller carries no moment. Option 3 and 4 confuse load count with support unknowns — the degree counts EQUATIONS OWED, which is a support property.' },
      { q: 'The compatibility ledger that closes R_B reads…', options: [
        'M(6) = 0 — the roller is moment-free',
        'v′(0) = 0 — the wall refuses rotation',
        '288 − 72 R_B = 0 — the primary sag cancelled by the unit rescue',
        'R_A + R_B = 12 — vertical equilibrium',
        'v(3) = 0 — midspan symmetry',
      ], answer: 2, explain: 'Compatibility prices the constraint the release removed: the roller forbids deflection, so the primary\u2019s 288 kN·m³ (18 mm) of sag must be cancelled by 72 kN·m³ (4.5 mm) per kN of R_B — 288 − 72 R_B = 0, R_B = 4 kN. Option 0 is true but AUTOMATIC (it closed the moment field, not the redundant). Option 1 is the wall\u2019s boundary condition — it pinned C1. Option 3 is plain statics, which cannot close a redundant. Option 4 is not even true of the propped beam — the maximum is off-center and the midspan sags 1.1875 mm.' },
      { q: 'The propped beam\u2019s maximum deflection sits…', options: [
        'at midspan, as in the simply supported twin',
        'at x = 3.4641016 m — the root of twelve, pulled toward the wall',
        'at x = 4 m, under the second load',
        'at x = 1.5 m — the contraflexure',
        'at the roller, where deflection must vanish',
      ], answer: 1, explain: 'Setting EI v′ = 0 on [2, 4] reduces to x² − 12 = 0, so x* = 3.4641016 m and the sag there is 1.2320508 mm — the wall\u2019s moment anchor pulled the peak off midspan toward itself. Option 0 inherits the twin\u2019s symmetry the propped beam no longer has. Option 2 confuses the sagging-moment peak (M(4) = 8) with the deflection peak — deflection integrates the moment twice. Option 3 quotes the CONTRAFLEXURE — where curvature changes sign, not where deflection peaks. Option 4 names a point where deflection is zero by definition.' },
      { q: 'Compared with the simply supported twin, the propped beam\u2019s governing sag…', options: [
        'grows to 2.875 × 2 — the wall adds moment energy',
        'drops to 1.2320508 mm — the wall moment steals curvature from the span',
        'is unchanged — supports only carry reactions',
        'drops to zero — the wall makes the beam rigid',
        'drops to 0.8333333 mm — the load-point value mistaken for the max',
      ], answer: 1, explain: 'The wall\u2019s 12 kN·m of hogging bends the beam AGAINST the loads, removing curvature exactly where the loads were bending it most — the governing sag falls from 2.875 mm to 1.2320508 mm, a 57 percent cut. Option 0 inverts the physics. Option 2 denies the whole deflection machinery of this chapter. Option 3 overstates the case — a fixed END is rigid, but the SPAN still sags 1.2320508 mm. Option 4 quotes one ladder station (x = 2) instead of the maximum at 3.4641016 m.' },
      { q: 'If the roller settles 2 mm after construction, the redistributed R_B becomes…', options: [
        'still 4 kN — reactions ignore support motion',
        '0 kN — the roller has lost contact',
        '4.4444444 kN — the beam must sag TO the settled roller, so the rescue demand changes',
        '12 kN — the wall takes everything',
        '2 kN — half the original, by the half-settle intuition',
      ], answer: 2, explain: 'Settlement changes the compatibility statement: the roller now sits 2 mm below the axis, so EI v(6) = −32 kN·m³ instead of zero — the ledger becomes 288 − 72 R_B = −32, giving R_B = 320/72 = 4.4444444 kN. Option 0 describes the DETERMINATE twin — reactions there are motion-blind; the whole sensitivity is the indeterminate beam\u2019s price. Option 1 contradicts the ledger (the rescue demand GREW). Option 3 confuses the wall moment with the roller reaction. Option 4\u2019s linear intuition ignores that the settle ADDS to the sag the rescue must cover — the demand went up, not down.' },
    ] },
  ],
}
