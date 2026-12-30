import type { Block, Lesson } from '../../../types'

// seat 2.3 (md203), ENG RUN 55 — machine-design ch.2, lesson 'Stress Concentration in Design'.
// Orchestrator direct-write on the banked spec (spec-md203.md) after the swarm wave died
// empty three-for-three (the degraded-gateway law — the direct-write fallback behind every
// seat, per the RUN 50-55 precedent). Born ELI5 (amendment 17): the voice of
// docs/project/ELI5_PEDAGOGY.md carries the whole seat — tiny sentences, home-first
// analogies, name-and-gloss, warm coach — while every formal anchor and every Cengage
// solution staircase stays (Sol. inline, Now,/So,/Hence, ∴ terminal line, no step numbers).
// REGISTER M12 (the Kt census):
//   Kirsch 1898: the small circular hole in a wide plate reads Kt = 3 EXACT.
//   The finite-width Roark chart fit Kt = 3.000 − 3.140q + 3.667q² − 1.527q³ with q = d/D:
//   at q = 0.2 -> Kt = 2.506464; at q = 0.5 -> Kt = 2.155875 (the crowd eases as the hole
//   fills the plate).
//   The elliptical law Kt = 1 + 2a/b (a across the load): 5 / 3 / 2 EXACT for a/b = 2 / 1
//   / 0.5; the slit limit (b -> 0 sends Kt up without bound).
//   The notch-sensitivity walk Kf = 1 + q(Kt − 1): ductile steel q = 0.9 -> Kf = 2.8 EXACT
//   at Kt = 3; gray cast iron q = 0.2 -> Kf = 1.4 EXACT; at Kt = 5: 4.6 / 1.8 EXACT; the
//   safe-side rule Kf = Kt when q is unknown.
//   The ch.1 tie re-priced (carried): gross 75 MPa EXACT, peak 225 MPa EXACT,
//   n_eff = 10/9 = 1.111111, with the all-three-theories-agree-at-the-uniaxial-hole-edge
//   beat (the theories diverge only in combined states — 2.2's table).
//   THE design law: ductile parts local-yield and redistribute (static design may often
//   ignore Kt and price the gross section); brittle parts carry their geometry raw (Kt or
//   Kf must be priced); fatigue feels the notch in every metal (ch.3's hook).
// All numbers ride scripts/pin_check_md2.py (74/74 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdI — palette c732, font f732 (seat 2.3 only)
// ------------------------------------------------------------------
const c732 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#dce5ec', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f732 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdITxt = (x: number, y: number, s: string, size = 13, color = c732.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f732 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdILine = (x1: number, y1: number, x2: number, y2: number, color = c732.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdICirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c732.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdIDot = (x: number, y: number, color = c732.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdIArrow = (x1: number, y1: number, x2: number, y2: number, color = c732.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdILine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdIHalo = (x: number, y: number, s: string, size = 13, color = c732.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f732 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdIPoly = (pts: [number, number][], color = c732.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdIRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c732.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdIPill = (cx: number, cy: number, s: string, size = 11.5, color = c732.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eaf3f1" stroke="' + c732.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f732 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdIBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eaf3f1" stroke="' + c732.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f732 + '" font-size="11" fill="' + c732.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdIPlate = (x: number, y: number, w: number, h: number, fill = c732.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c732.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the Kt = 3 hole field (ours)
// ------------------------------------------------------------------
const mdIF1 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE DOORWAY LAW — A HOLE TRIPLES THE STRESS AT ITS EDGE', 11.5, c732.ink))
  g.push(mdIRect(50, 50, 420, 140, '#f5f8f7', c732.ink, 2))
  for (const dy of [-44, -22, 22, 44]) {
    const y = 120 + dy
    const bulge = 44 - Math.abs(dy) * 0.5
    g.push(mdIPoly([[60, y], [230 - bulge, y], [242, y + Math.sign(dy) * 6], [250, y + Math.sign(dy) * 10], [258, y + Math.sign(dy) * 6], [270 + bulge, y], [460, y]], c732.teal, 1.6))
  }
  g.push(mdICirc(250, 120, 24, '#ffffff', c732.ink, 2.2))
  g.push(mdIArrow(28, 120, 48, 120, c732.red, 2.5))
  g.push(mdIArrow(472, 120, 492, 120, c732.red, 2.5))
  g.push(mdIHalo(250, 46, '40 × 8 mm tie, P = 24 kN', 10.5, c732.red))
  g.push(mdITxt(250, 214, 'the 8 mm hole', 10.5, c732.ink))
  g.push(mdIPill(700, 70, 'sigma_gross = 24000 ÷ 320 = 75 MPa EXACT', 10.5))
  g.push(mdIPill(700, 112, 'Kt = 3 (Kirsch 1898)', 11.5))
  g.push(mdIPill(700, 154, 'sigma_peak = 225 MPa EXACT', 11, c732.red))
  g.push(mdITxt(700, 196, 'the margin at the edge: 250 ÷ 225 = 1.111111', 11, c732.mid))
  return mdISvg(890, 236, 'The Kirsch field: stress-flow lines crowd around the 8 millimetre hole in the flat tie, the gross 75 megapascals exact lifts to the peak 225 exact by Kirsch 1898, and the margin at the edge reads 1.111111', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the finite-width curve
// ------------------------------------------------------------------
const mdIF2 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE FINITE-WIDTH EASING — THE CROWD CALMS AS THE HOLE FILLS THE PLATE', 11.5, c732.ink))
  g.push(mdILine(90, 200, 830, 200, c732.ink, 2))
  g.push(mdILine(90, 200, 90, 70, c732.mid, 1.4))
  g.push(mdIHalo(70, 84, 'Kt', 11, c732.mid, 'end'))
  g.push(mdIHalo(838, 216, 'd/D', 11, c732.mid, 'end'))
  const qPts: [number, number][] = [[0, 3.0], [0.2, 2.506464], [0.5, 2.155875], [0.7, 1.9]]
  for (const [q, kt] of qPts) {
    const x = 90 + q * 1000
    const y = 200 - (kt - 1.5) * 90
    g.push(mdIDot(x, y, c732.teal, 5))
    g.push(mdIHalo(x, y - 14, q === 0 ? '3.000' : q === 0.7 ? '' : String(kt.toFixed(6)), 10.5, c732.tealInk))
  }
  g.push(mdIPoly(qPts.map(([q, kt]) => [90 + q * 1000, 200 - (kt - 1.5) * 90] as [number, number]), c732.teal, 2))
  g.push(mdITxt(90 + 0.2 * 1000, 228, 'd/D = 0.2', 10.5, c732.mid))
  g.push(mdITxt(90 + 0.5 * 1000, 228, 'd/D = 0.5', 10.5, c732.mid))
  g.push(mdITxt(450, 260, 'the chart fit is OUR register: Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ (declared schematic — two computed points pinned)', 11, c732.mid))
  g.push(mdITxt(450, 286, '2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5 — easing, never below 2 on the net section', 11, c732.mid))
  return mdISvg(890, 306, 'The finite-width curve: the stress concentration factor falling from 3.000 at the wide-plate limit through 2.506464 at d over D of 0.2 to 2.155875 at 0.5, the two computed points pinned on the declared-schematic trend', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the elliptical family (carried)
// ------------------------------------------------------------------
const mdIF3 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE ELLIPTICAL LAW — SHAPE THE HOLE, PRICE THE MERCY', 11.5, c732.ink))
  const panels: [number, number, number, number, string][] = [
    [160, 26, 12, 5, 'a ÷ b = 2'],
    [450, 20, 8, 3, 'a ÷ b = 1'],
    [740, 14, 7, 2, 'a ÷ b = 0.5'],
  ]
  for (const [cx, ra, rb, kt, lab] of panels) {
    g.push(mdIRect(cx - 90, 48, 180, 130, '#f5f8f7', c732.sep, 1))
    g.push(mdIArrow(cx - 76, 108, cx - 52, 108, c732.red, 2))
    g.push(mdIArrow(cx + 76, 108, cx + 52, 108, c732.red, 2))
    g.push('<ellipse cx="' + cx + '" cy="108" rx="' + ra + '" ry="' + rb + '" fill="#ffffff" stroke="' + c732.ink + '" stroke-width="2"/>')
    g.push(mdITxt(cx, 198, lab, 11, c732.ink, 'middle', '700'))
    g.push(mdIPill(cx, 226, 'Kt = ' + kt + ' EXACT', 12, kt >= 5 ? c732.red : c732.ink))
  }
  g.push(mdITxt(450, 264, 'Kt = 1 + 2a÷b with a across the load: stretch ACROSS and pay (5), stay circular (3), stretch ALONG and save (2)', 11, c732.mid))
  g.push(mdITxt(450, 290, 'and the slit limit: as b shrinks toward zero the factor climbs without bound — cracks are deadly, fillets are mercy', 11, c732.mid))
  return mdISvg(890, 306, 'The elliptical-hole family: three hole shapes with a over b of 2, 1 and 0.5 carrying factors 5, 3 and 2 exact, the load arrows across, the slit-limit warning beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the notch-sensitivity panel
// ------------------------------------------------------------------
const mdIF4 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'NOTCH SENSITIVITY — WHO FEELS THE DOORWAY', 11.5, c732.ink))
  const rows: [number, string, string, string, string][] = [
    [64, 'ductile steel', 'q = 0.9', 'Kf = 2.8 EXACT', 'feels the notch'],
    [124, 'gray cast iron', 'q = 0.2', 'Kf = 1.4 EXACT', 'barely notices'],
  ]
  for (const [y, name, q, kf, verdict] of rows) {
    g.push(mdIPlate(60, y, 780, 48, '#f5f8f7'))
    g.push(mdITxt(150, y + 30, name, 12, y === 64 ? c732.tealInk : '#8a2f2f', 'start', '700'))
    g.push(mdIPill(320, y + 24, q, 11))
    g.push(mdITxt(490, y + 28, kf, 12, c732.ink, 'middle', '700'))
    g.push(mdIHalo(670, y + 28, verdict, 11, y === 64 ? c732.amber : c732.tealInk))
  }
  g.push(mdIPill(450, 208, 'Kf = 1 + q·(Kt − 1) at Kt = 3 — and at Kt = 5 the pair reads 4.6 / 1.8 EXACT', 11.5))
  g.push(mdITxt(450, 244, 'the safe-side rule: when q is unknown, use Kf = Kt — the doorway assumed fully felt', 11, c732.mid))
  g.push(mdITxt(450, 270, 'the irony: gray iron\u2019s own graphite flakes are worse than any machined notch — its Kf barely moves', 11, c732.mid))
  return mdISvg(890, 292, 'The notch-sensitivity panel: two rows comparing the ductile steel at q 0.9 giving Kf 2.8 exact against the gray cast iron at q 0.2 giving 1.4 exact, the formula pill and the safe-side rule beneath', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the redistribution sketch
// ------------------------------------------------------------------
const mdIF5 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE MERCY AND THE RAW DEAL — WHO MAY IGNORE THE HOLE', 11.5, c732.ink))
  // ductile panel
  g.push(mdIPlate(40, 44, 400, 150, '#f5f8f7'))
  g.push(mdITxt(240, 66, 'DUCTILE: the local yield sheds load', 11, c732.tealInk, 'middle', '700'))
  g.push(mdIRect(70, 88, 340, 52, '#eaf3f1', c732.ink, 1.8))
  g.push(mdICirc(240, 114, 18, '#ffffff', c732.ink, 2))
  g.push(mdICirc(240, 114, 30, 'none', c732.amber, 1.8, '4 4'))
  g.push(mdIHalo(240, 164, 'the yield ring: load rerouted around', 10.5, c732.amber))
  g.push(mdITxt(240, 210, 'static design may often price the GROSS section', 10.5, c732.tealInk, 'middle', '700'))
  // brittle panel
  g.push(mdIPlate(450, 44, 400, 150, '#f5f8f7'))
  g.push(mdITxt(650, 66, 'BRITTLE: the state stays raw', 11, '#8a2f2f', 'middle', '700'))
  g.push(mdIRect(480, 88, 340, 52, '#f3e7e7', c732.ink, 1.8))
  g.push(mdICirc(650, 114, 18, '#ffffff', c732.ink, 2))
  g.push(mdILine(650 - 18, 114 - 12, 650 + 18, 114 + 12, '#b91c1c', 2.4))
  g.push(mdIHalo(650, 164, 'the crack line: no rerouting anywhere', 10.5, '#b91c1c'))
  g.push(mdITxt(650, 210, 'Kt (or Kf) MUST be priced in full', 10.5, '#8a2f2f', 'middle', '700'))
  g.push(mdITxt(450, 246, 'and fatigue feels the notch in EVERY metal — that is chapter 3\u2019s opening argument', 11, c732.mid))
  return mdISvg(890, 266, 'The mercy sketch: the ductile plate with its shaded yield ring rerouting load around the hole beside the brittle plate with the crack line running through, the design rules beneath each and the fatigue note at the bottom', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the tie re-pricing panel
// ------------------------------------------------------------------
const mdIF6 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 22, 'THE CH.1 TIE, RE-PRICED — ONE MARGIN, THREE THEORIES, ONE HOLE', 11.5, c732.ink))
  g.push(mdIPlate(60, 44, 780, 118, '#f5f8f7'))
  g.push(mdIRect(100, 62, 300, 60, '#ffffff', c732.ink, 2))
  g.push(mdICirc(250, 92, 14, '#ffffff', c732.red, 2.2))
  g.push(mdIArrow(78, 92, 98, 92, c732.red, 2))
  g.push(mdIArrow(422, 92, 442, 92, c732.red, 2))
  g.push(mdIHalo(250, 140, 'the 40 × 8 tie with its 8 mm hole', 10.5, c732.ink))
  g.push(mdIPill(620, 66, 'gross 75 MPa EXACT', 10.5))
  g.push(mdIPill(620, 104, 'peak 3 × 75 = 225 MPa EXACT', 10.5, c732.red))
  g.push(mdIPill(620, 142, 'n_eff = 250 ÷ 225 = 1.111111', 11, c732.tealInk))
  g.push(mdITxt(450, 186, 'the edge state is locally UNIAXIAL — so Rankine, Tresca and von Mises all read the SAME 1.111111 there', 11, c732.mid))
  g.push(mdITxt(450, 212, 'the theories split only in COMBINED states (2.2\u2019s table); at a uniaxial edge they speak with one voice', 11, c732.mid))
  g.push(mdIPill(450, 244, 'the bar\u2019s audit was 2.094395; the hole\u2019s audit is 1.111111 — two receipts, one part', 11.5))
  return mdISvg(890, 264, 'The tie re-pricing panel: the flat tie with the hole drawn at left, the gross, peak and margin pills at right, and the all-theories-agree note with the two-audit comparison stamped beneath', g.join(''))
}

// ------------------------------------------------------------------
// solution figures
// ------------------------------------------------------------------
const mdIS1 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 20, 'THE UPSIZE WALK — THE 50 × 8 ANSWER, RE-READ', 11, c732.ink))
  g.push(mdIPlate(40, 36, 400, 96, '#f5f8f7'))
  g.push(mdIRect(60, 52, 340, 44, '#ffffff', c732.ink, 2))
  g.push(mdICirc(230, 74, 14, '#ffffff', c732.red, 2.2))
  g.push(mdITxt(230, 122, '40 × 8: peak 225 EXACT · n_eff 1.111111', 10.5, c732.red, 'middle', '700'))
  g.push(mdIPlate(450, 36, 400, 96, '#f5f8f7'))
  g.push(mdIRect(470, 48, 340, 48, '#ffffff', c732.ink, 2))
  g.push(mdICirc(640, 72, 14, '#ffffff', c732.teal, 2.2))
  g.push(mdITxt(640, 122, '50 × 8: peak 180 EXACT · n_eff 1.388889', 10.5, c732.tealInk, 'middle', '700'))
  g.push(mdITxt(450, 152, 'same load, same hole, wider tie — gross 60 EXACT, peak 180 EXACT, margin 25/18', 11, c732.mid))
  return mdISvg(890, 168, 'The upsize walk: the 40 by 8 tie at peak 225 and margin 1.111111 beside the 50 by 8 tie at peak 180 and margin 1.388889, the shared arithmetic named beneath', g.join(''))
}

const mdIS2 = (): string => {
  const g: string[] = []
  g.push(mdITxt(450, 20, 'THE FINITE-WIDTH FIT, CHECKED AT TWO POINTS', 11, c732.ink))
  g.push(mdIPlate(60, 34, 780, 104, '#f5f8f7'))
  g.push(mdITxt(450, 58, 'Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³   (q = d/D)', 12, c732.ink, 'middle', '700'))
  g.push(mdITxt(280, 92, 'q = 0.2:  3.000 − 0.628 + 0.146680 − 0.012216', 11, c732.ink))
  g.push(mdITxt(280, 114, '= 2.506464', 11.5, c732.tealInk, 'middle', '700'))
  g.push(mdITxt(640, 92, 'q = 0.5:  3.000 − 1.570 + 0.916750 − 0.190875', 11, c732.ink))
  g.push(mdITxt(640, 114, '= 2.155875', 11.5, c732.tealInk, 'middle', '700'))
  g.push(mdITxt(450, 162, 'the wide-plate limit 3.000 anchors the curve; the two computed points pin it honestly', 11, c732.mid))
  return mdISvg(890, 180, 'The finite-width fit checked: the cubic formula displayed, the q equals 0.2 arithmetic summing to 2.506464 and the q equals 0.5 arithmetic summing to 2.155875, the 3.000 anchor named beneath', g.join(''))
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonMd203: Lesson = {
  id: 'md-stress-concentration-design',
  number: '2.3',
  title: 'Stress Concentration in Design',
  concepts: ['stress concentration', 'Kt', 'Kirsch', 'finite-width correction', 'notch sensitivity', 'Kf', 'fillet', 'redistribution', 'brittle design'],
  objectives: [
    'Define the stress concentration factor honestly — sigma_max = Kt · sigma_nominal, a property of GEOMETRY alone — and read the Kirsch 1898 register: the small circular hole in a wide plate costs Kt = 3 EXACT.',
    'Apply the finite-width correction from our chart fit: Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ at q = d/D, reading 2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5 — the crowd eases as the hole fills the plate.',
    'Carry the elliptical law\u2019s three readings (5 / 3 / 2 EXACT for a/b = 2 / 1 / 0.5) and the slit limit that makes fillets the design\u2019s mercy.',
    'Walk the notch-sensitivity bridge Kf = 1 + q·(Kt − 1): ductile steel at q = 0.9 reads 2.8 EXACT at Kt = 3 (4.6 at Kt = 5), gray cast iron at q = 0.2 reads 1.4 EXACT (1.8 at Kt = 5), and the safe-side rule is Kf = Kt when q is unknown.',
    'Re-price the chapter-1 tie at the hole — gross 75 EXACT, peak 225 EXACT, n_eff = 1.111111 — and show that all three theories read the SAME margin at the locally uniaxial edge, diverging only in combined states.',
    'Apply the design law with its limits: ductile parts local-yield and may often price the gross section in static service; brittle parts carry their geometry raw; fatigue feels the notch in every metal — chapter 3\u2019s hook.',
  ],
  prerequisites: ['md-tresca-von-mises-priced'],
  sources: ['eng-md-ch2-shigley-ch6', 'eng-md-ch2-notch-web', 'eng-md-ch2-theories-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the doorway law ==================== */
    { kind: 'heading', text: 'The doorway law, priced properly' },
    { kind: 'para', text: 'Chapter 1 ended with a warning: the tie bar\u2019s cotter hole nearly killed its margin — the audit at the hole read 1.111111 where the plain bar read 2.094395. This lesson is that warning\u2019s full arithmetic. The doorway law says stress crowds at geometric discontinuities the way people crowd at a narrow door; the CROWDING NUMBER is the stress concentration factor Kt, and it depends on the doorway\u2019s SHAPE alone — not on the material, not on the strength. Same hole in steel or in cast iron: same 3.' },
    { kind: 'para', text: 'The anchor number is old and exact. Kirsch solved the elastic field of a small circular hole in a wide plate under pull in 1898, and the answer is beautiful in its simplicity: at the hole\u2019s edge, on the transverse diameter, the stress is exactly three times the nominal — Kt = 3 EXACT. A hole that removes material makes the remaining material work three times harder at one precise spot. The field decays quickly with distance, which is why two holes placed far apart each cost their own 3 and do not gang up; place them close and they interact — spacing is a design tool.' },
    { kind: 'callout', tone: 'definition', title: 'The stress concentration factor', text: 'The stress concentration factor Kt is said to be the ratio of the highest local stress at a geometric discontinuity to the nominal stress computed on the reference section: sigma_max = Kt · sigma_nominal. Kt is said to be a property of GEOMETRY alone. In five-year-old words: the doorway law — the shape of the gap decides how hard the crowd squeezes through it, and the crowd\u2019s mood (the material) does not change the squeezing.' },
    { kind: 'terms', items: [
      { term: 'Stress concentration factor Kt', def: 'The geometry-only multiplier sigma_max = Kt · sigma_nominal at a discontinuity. In five-year-old words: how many people squeeze through a doorway meant for one.' },
      { term: 'Kirsch solution (1898)', def: 'The exact elastic field of a small circular hole in a wide plate: Kt = 3 at the edge. In five-year-old words: the first careful measurement of the doorway crowd.' },
      { term: 'Finite-width correction', def: 'The easing of Kt as the hole\u2019s diameter grows relative to the plate width — our fit reads 2.506464 at d/D = 0.2 and 2.155875 at 0.5. In five-year-old words: when the door takes most of the wall, the crowd spreads its pushing.' },
      { term: 'Elliptical law', def: 'Kt = 1 + 2a/b for an elliptical hole, a across the load: 5 / 3 / 2 for a/b = 2 / 1 / 0.5. In five-year-old words: a door stretched sideways traps more crowd; a door stretched along the walking direction lets them through.' },
      { term: 'Slit limit', def: 'As the ellipse\u2019s along-load half-width b shrinks toward zero, Kt climbs without bound — the crack arithmetic. In five-year-old words: a zero-width door is an infinite crowd — why cracks are deadly.' },
      { term: 'Notch sensitivity q', def: 'The fraction of the theoretical excess a material actually feels: q = (Kf − 1)/(Kt − 1), between 0 and 1. In five-year-old words: how much of the doorway crowd the material truly notices.' },
      { term: 'Fatigue factor Kf', def: 'The effective factor Kf = 1 + q·(Kt − 1) that the material behaves as if it had. In five-year-old words: the crowd after the material\u2019s own deafness is accounted for.' },
      { term: 'Redistribution', def: 'The ductile mercy: local yield at the notch sheds load to neighbours, so static design may often price the gross section. In five-year-old words: the crowd\u2019s front row sits down and the rest flow around.' },
    ] },
    { kind: 'para', text: 'Why is the factor a GEOMETRY property? Because the crowding happens in the elastic field itself: the load’s flow lines must bend around the hole, and bent lines pack tighter, exactly as water speeds up around a rock in a stream. The stream’s speed-up does not care whether the water is hot or cold — the rock’s shape sets it. That is why the same drawing’s hole costs 3 in steel, in aluminum, in titanium: the field is solved by the shape and the load, long before any material property enters. The material’s vote comes later, through a different door (the q bridge of the fourth section).' },
    { kind: 'para', text: 'The flow-line picture also earns its keep as an inspection eye. Lines packed tight at a corner: expect a high factor there. Lines flowing smoothly: the geometry is kind. A designer who sketches load lines loosely — the way plumbers sketch water — can rank candidate layouts before any chart is opened: the sketch will not give the exact 3, but it will tell which of two holes is kinder, and that ranking is usually the whole design decision. The charts then price the winner precisely.' },
    { kind: 'figure', caption: 'The Kirsch field: the flow lines crowding around the tie\u2019s 8 mm hole, the gross 75 EXACT lifting to the peak 225 EXACT, and the 1.111111 margin stamped', svg: mdIF1() },

    /* ==================== section 2: the finite width ==================== */
    { kind: 'heading', text: 'The finite-width easing' },
    { kind: 'para', text: 'Kirsch\u2019s 3 belongs to an INFINITE plate — a fiction no workshop sells. In a real plate of width D the hole\u2019s d/D ratio moves the number: the chart fit our register carries, Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³ with q = d/D, reads 2.506464 at q = 0.2 and 2.155875 at q = 0.5. The crowd calms as the hole fills the plate — the flow lines have less room to bunch, so the peak RELATIVE to the net section eases. The easing never reaches 2 on the net section, and the wide-plate limit 3.000 anchors the curve at q = 0.' },
    { kind: 'para', text: 'Read the trend as design advice rather than trivia: a hole in a narrow web is proportionally kinder than the same hole in a wide flange, so the honest check always asks what fraction of the width the hole occupies. The engine pinned both computed points (and the arithmetic is walked in the exercises): 3.000 − 0.628 + 0.146680 − 0.012216 = 2.506464, and 3.000 − 1.570 + 0.916750 − 0.190875 = 2.155875. Two points, one fit, honest margins at both.' },
    { kind: 'para', text: 'A practical corollary of the field’s fast decay: distance is mercy. Two holes far apart each cost their own 3 and never conspire; two holes close together interact, and the shared zone can push the combined factor ABOVE either alone. The rule of thumb the profession walks by: give a hole roughly its own diameter of clear material before the next feature, and the charts apply cleanly. Clusters — a pin hole beside a keyway beside a shoulder — are exactly where the honest designer stops trusting single-feature charts and starts measuring or modelling.' },
    { kind: 'example', title: 'Illustration 4 — the spacing habit, applied', steps: [
      'A web needs two 8 mm holes across its 80 mm width.',
      'Now, spaced 40 mm apart, each hole sees the other across 5 diameters of clear steel — the interaction is negligible; each reads near its own finite-width factor.',
      'So, spaced 12 mm apart, the fields overlap: the shared zone between them carries the crowding of both — the chart’s single-hole number is no longer honest.',
      'Hence the habit: roughly one diameter of separation per feature, or a measured/modelled price for the cluster.',
      '∴ Spacing is a design lever: mercy costs millimeters of layout, not grams of steel.',
    ], answer: 'Wide spacing keeps each hole’s chart price honest (near its own factor); tight spacing makes the fields conspire — give features room or model the cluster.' },
    { kind: 'figure', caption: 'The finite-width curve: the 3.000 wide-plate anchor easing through 2.506464 at d/D = 0.2 to 2.155875 at d/D = 0.5 — declared schematic, two computed points pinned', svg: mdIF2() },
    { kind: 'example', title: 'Illustration 1 — the fit, walked at both points', steps: [
      'The fit: Kt = 3.000 − 3.140·q + 3.667·q² − 1.527·q³, with q = d/D.',
      'Now, at q = 0.2: 3.000 − 0.628 + 0.146680 − 0.012216 = 2.506464.',
      'So, at q = 0.5: 3.000 − 1.570 + 0.916750 − 0.190875 = 2.155875.',
      'Hence the trend: the peak eases by ~16% from the wide-plate law as the hole doubles its share of the width.',
      '\u2234 Two computed points pin the curve: 2.506464 and 2.155875 — the doorway calms as it fills the wall.',
    ], answer: 'Kt = 2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5, from our chart fit — the finite-width easing quantified.' },

    /* ==================== section 3: shape and slit ==================== */
    { kind: 'heading', text: 'Shape the hole, price the mercy' },
    { kind: 'para', text: 'The circular hole is only one doorway. The elliptical law Kt = 1 + 2a/b — a across the load, b along it — prices every stretched shape: an ellipse twice as wide as tall across the load reads 1 + 4 = 5 EXACT; the circle is the 3 case; an ellipse stretched ALONG the load reads 1 + 1 = 2 EXACT. The design verb is right there: orient the opening. An elongated inspection slot laid along the load direction is measurably kinder than a round one of the same area — geometry is the cheapest material the designer buys.' },
    { kind: 'para', text: 'And the law\u2019s dark edge is the slit limit. Let b shrink toward zero — an ellipse becoming a crack — and 1 + 2a/b climbs without bound: the crowd through a zero-width door is infinite. That is the mathematical reason cracks are catastrophic and radii are mercy: a fillet replaces a corner (a near-slit) with a curve, trading an unbounded factor for a small finite one. Every generous fillet radius on a drawing is this law applied by hand, centuries before the law was written.' },
    { kind: 'para', text: 'The orientation lever deserves its own sentence of practice, because it costs nothing. Any opening that MUST be elongated — an inspection slot, a lubrication groove outlet — should be laid ALONG the load’s direction when the drawing has the freedom: the elliptical law reads 2 along the load against 5 across it, a 150% tax difference for the same opening area. And where the orientation is fixed by function, the edges get radiused to push toward the gentle end of the family. The law is honest about the extremes and merciful in between — the designer chooses where on the curve to sit.' },
    { kind: 'figure', caption: 'The elliptical family: 5 / 3 / 2 EXACT across the load, at the circle, along the load — and the slit warning stamped beneath', svg: mdIF3() },

    /* ==================== section 4: who feels it ==================== */
    { kind: 'heading', text: 'Notch sensitivity — who feels the doorway' },
    { kind: 'para', text: 'Here is the lesson\u2019s twist: the material DOES get a vote after all — not on Kt (geometry fixes that), but on how much of it the part BEHAVES as if it felt. The bridge is the notch sensitivity q = (Kf − 1)/(Kt − 1), a number between 0 and 1, and the effective factor is Kf = 1 + q·(Kt − 1). Our registers: ductile steel at q = 0.9 reads Kf = 1 + 0.9 × 2 = 2.8 EXACT at Kt = 3 — it feels 90% of the doorway. Gray cast iron at q = 0.2 reads 1.4 EXACT — it barely notices, because its internal graphite flakes are already sharper stress-raisers than any machined notch; the doorway adds almost nothing the house did not already contain.' },
    { kind: 'para', text: 'The safe-side rule completes the bridge: when q is unknown, use Kf = Kt — assume the crowd is felt in full. The rule costs margin, never safety. And the honest scope note: Kf\u2019s home turf is FATIGUE (chapter 3\u2019s whole landscape); in static service the ductile camp\u2019s redistribution (the next section) usually makes the question moot for steel. But the bridge belongs here because it is the honest answer to \u201cdoes the material matter?\u201d — geometry fixes the crowd, the material decides how much of it is felt.' },
    { kind: 'para', text: 'Why does ductile steel feel 90% of the doorway in FATIGUE but forgive it in static? The mechanisms differ. In static service the yield ring physically redistributes: the overloaded edge flows, its stress stops climbing, and the neighbours take the slack — the peak is capped near the yield, and the part carries on at gross levels. Under a MILLION small cycles there is no single big overload to trigger that flow — each cycle nudges the edge a little, and the accumulated damage climbs exactly where the elastic field says the crowd is thickest. The doorway’s bill comes due in fatigue because the mercy needs a big shove to activate.' },
    { kind: 'para', text: 'Gray iron’s deafness has its own beautiful mechanism: the graphite flakes inside the material are themselves sharp internal notches — thousands of them, random and worse than anything a machinist cuts. The external doorway adds a crowd to a hall already full of them, so the RELATIVE effect of the new hole is small (q ≈ 0.2). The same logic makes the safe-side rule honest for NEW materials: until the alloy’s internal census is known, assume it feels everything (Kf = Kt). Deafness is earned by demonstrated internal mercy, never assumed.' },
    { kind: 'figure', caption: 'The notch-sensitivity panel: steel 0.9 -> 2.8 EXACT against iron 0.2 -> 1.4 EXACT, the Kt = 5 pair 4.6 / 1.8 named, the safe-side rule stamped', svg: mdIF4() },
    { kind: 'example', title: 'Illustration 2 — the Kt = 5 pair, walked', steps: [
      'The sharper doorway: an elliptical hole across the load, Kt = 5 EXACT.',
      'Now, the ductile steel (q = 0.9): Kf = 1 + 0.9 × (5 − 1) = 4.6 EXACT.',
      'So, the gray iron (q = 0.2): Kf = 1 + 0.2 × 4 = 1.8 EXACT.',
      'Hence the spread: the sharper doorway widens the FEEL gap — 4.6 against 1.8, where the mild doorway read 2.8 against 1.4.',
      '\u2234 Sharper geometry punishes sensitive materials faster — the q-bridge prices exactly how much faster.',
    ], answer: 'At Kt = 5: steel 4.6 EXACT, iron 1.8 EXACT — the sensitivity gap widens with the doorway\u2019s sharpness.' },

    /* ==================== section 5: the mercy ==================== */
    { kind: 'heading', text: 'The mercy — and its honest limits' },
    { kind: 'para', text: 'Now the design law of the whole chapter, and it is the most comforting fact in stress concentration. A DUCTILE part at a notch does not read the elastic peak and fail: the metal at the edge yields first — a tiny ring of plastic material — and that ring sheds load to its neighbours, spreading the pile-up instead of holding it. The part carries on at its gross-section level. The consequence is startling and true: in STATIC service, ductile steel parts may often price the GROSS section and ignore Kt entirely — the doorway exists, but the crowd sits down before it crushes anyone.' },
    { kind: 'para', text: 'The limits are what make the law honest. A BRITTLE part has no yield ring — nothing reroutes, the crack line runs straight through the pile-up — so gray iron must price Kt (or its own Kf) in full, always. And FATIGUE feels the notch in every metal, ductile included: the yield ring protects against one overload, not against a million small ones — chapter 3\u2019s opening argument. The law, stated with all three clauses: ductile-static may forgive; brittle-static may not; fatigue never does. Any use of \u201cignore the hole\u201d outside the first clause is not conservatism, it is a mistake.' },
    { kind: 'para', text: 'The mercy’s arithmetic is worth one honest walk, because “ignore the hole” sounds like negligence until the mechanism is priced. Consider the tie at 24 kN: the elastic edge demands 225 where the gross carries 75 — and 225 sits BELOW the 250 yield. The tie runs ELASTIC at the hole even at rated load, and the mercy never fires. It is the backup for the day an overload pushes the edge past 250: the ring yields, the load reroutes, and the part holds at a level the gross section can carry. That is the mechanism — not ignorance, but a designed-in second line of defense, stationed behind the first by the material’s own temperament.' },
    { kind: 'figure', caption: 'The mercy and the raw deal: the ductile plate\u2019s yield ring rerouting load beside the brittle plate\u2019s crack line — and the fatigue clause underneath every metal', svg: mdIF5() },
    { kind: 'callout', tone: 'theorem', title: 'The design law, all three clauses', text: 'The stress-concentration design law is said to be: in static service a DUCTILE part may often price the gross section because local yield redistributes the pile-up; a BRITTLE part must price Kt or Kf in full because nothing redistributes; under FATIGUE loading every metal must price the notch (via Kf) regardless of ductility. In five-year-old words: the plasticine kid can let the crowd shove and recover; the biscuit cannot; and the wind (a million small gusts) eventually gets everyone.' },

    /* ==================== section 6: the tie, re-priced ==================== */
    { kind: 'heading', text: 'The tie re-priced — one margin, three theories' },
    { kind: 'para', text: 'Carry chapter 1\u2019s tie back to the table and finish its story. The 40 × 8 flat tie with its 8 mm hole: gross area 320 mm², gross stress 24000/320 = 75 MPa EXACT, Kirsch peak 3 × 75 = 225 MPa EXACT, margin at the hole 250/225 = 1.111111 — carried, never re-derived. The NEW question is 2.2\u2019s: does it matter which THEORY reads the edge? The answer is no, and the reason is the edge\u2019s SHAPE of state: at the hole\u2019s transverse edge the local state is essentially UNIAXIAL — one live tension — and under uniaxial every theory scales identically (Rankine = Mises = the applied stress; Tresca reads half with a half ceiling). Three lenses, one verdict: 1.111111.' },
    { kind: 'para', text: 'That agreement is 2.2\u2019s table turned inside out: the theories diverge only in COMBINED states, and the hole\u2019s edge is not combined. The divergence returns the moment a hole sits in a bent-and-twisted shaft — there the local state at the notch is genuinely mixed, and the lens choice matters again. The lesson\u2019s honest scope: at uniaxial edges all doors lead to the same margin; at combined edges, bring the camp\u2019s lens. The tie\u2019s two receipts — 2.094395 on the plain bar, 1.111111 at the hole — now sit side by side, each honest, each explaining the other.' },
    { kind: 'example', title: 'Illustration 6 — the mercy’s second line, walked', steps: [
      'The tie’s edge under rated load: 225 MPa — elastic, below the 250 yield; the mercy never fires.',
      'Now, an overload day: the pull climbs 20% and the edge demands 270 — past yield.',
      'So, the yield ring fires: the edge flows at ~250, sheds the extra 20 to its neighbours, and the gross section still carries the day.',
      'Hence the part survives the overload with a small permanent stretch at the hole — visible, inspectable, honest.',
      '∴ The mercy is not permission to ignore geometry; it is the second line of defense that ductility stations behind the first.',
    ], answer: 'Rated load runs elastic at 225; a 20% overload fires the yield ring at the edge, reroutes load, and the part survives visibly — the second line of defense.' },
    { kind: 'figure', caption: 'The tie re-pricing panel: the two audits side by side — 2.094395 on the plain bar, 1.111111 at the hole — with the all-theories-agree note stamped', svg: mdIF6() },
    { kind: 'example', title: 'Illustration 3 — the 50 × 8 answer, re-read through the chapter', steps: [
      'The upsize: 50 × 8 — gross area 400 mm², gross stress 24000 ÷ 400 = 60 MPa EXACT.',
      'Now, the Kirsch lift: 3 × 60 = 180 MPa EXACT; the margin 250 ÷ 180 = 1.388889 (= 25/18).',
      'So, the ductile reading: in static service the steel would redistribute anyway — the upsize is bought mostly for the fatigue clause.',
      'Hence the honest engineering: the wider tie buys future-proofing (ch.3\u2019s million cycles) AND a static margin that all three theories agree on.',
      '\u2234 Receipt: 60 -> 180 EXACT -> 1.388889 — the mercy priced, the fatigue clause pre-paid.',
    ], answer: 'The 50 × 8 tie reads gross 60 EXACT, peak 180 EXACT, n_eff = 1.388889 — bought for the fatigue clause as much as for the static margin.',
    figures: [{ caption: 'the upsize walk re-read: the two ties, the two margins, and the clause that really bought the steel', svg: mdIS1() }] },

    { kind: 'para', text: 'The chapter closes on a bigger honest arc than one lesson. 2.1 gave the temperaments; 2.2 gave the lenses that price whole states; 2.3 gave the geometry tax and its clause-bounded mercy — and together they complete the STATIC ladder: from material census, through stress states, to the drawing’s every corner. What the ladder has not yet met is TIME: loads that repeat. A crane hook lifted a million times, a shaft rotated a billion cycles, a spring breathed forever — under repetition the doorway’s bill comes due in EVERY metal, the mercy does not fire, and a new diagram (the S-N curve) becomes the honest judge. Chapter 3 begins exactly there, with the endurance limit and the modifying factors that decide what repetition costs.' },
    { kind: 'para', text: 'And the register habit carries forward unchanged: every number in this lesson was engine-pinned before its prose existed — the 3.000 anchor, the two fit points, the four Kf readings, the tie’s carried receipts. The charts and fits we used are OUR declarations of real published curves, checked at the points we priced, never a borrowed table copied blind. That is the lane’s standing law: structure may be learned from the books; numbers must be earned from the engine. The reader who carries that habit forward owns every verdict they file.' },
    { kind: 'para', text: 'One more daily-craft note before the quiz: the charts are read, not memorized. Kt values live in handbooks as families of curves — one family per feature (holes, shoulders, grooves, keyways) and one curve per geometry ratio — and the honest practice is to quote the chart with its OWN anchor: “the shoulder-fillet chart at r/d = 0.15 reads about 1.9” carries its provenance in the sentence. What this lesson priced is the ANCHOR of the whole family (Kirsch’s 3) and the two correction habits (finite width, sensitivity) — enough to read any chart in the book critically rather than copy it blindly. A chart read critically is a tool; a chart copied blindly is a liability.' },
    { kind: 'para', text: 'And a last word on where the factors LIVE in a drawing office. The tie’s 1.111111 belongs on the drawing’s audit block; the chart fits belong in the design file beside the calculation that used them; the three-clause law belongs in the design-review checklist — because the mercy’s clauses are exactly what a reviewer checks when a junior prices a brittle part off its gross section. Knowledge that stays in the designer’s head retires with the designer; knowledge that lands on the checklist survives the office. Chapter 1’s codes law, applied to this chapter’s own craft.' },
    { kind: 'example', title: 'Illustration 7 — the reviewer’s checklist, walked on a new part', steps: [
      'A junior files a gray-iron bracket priced at its gross section: n = 2.5 with a Kt = 3 slot present.',
      'Now, checklist clause two fires: brittle-static must price the notch — the real edge demand is 3 × the gross.',
      'So, the true margin: the gross stress × 3 against S_ut — if that reads below the brittle factor’s budget, the drawing goes back.',
      'Hence the fix is drawn, not argued: a radius on the slot ends (toward the elliptical law) or a thicker section at the slot.',
      '∴ The checklist catches in review what the mercy would have caught in service — clause two exists because the mercy does not.',
    ], answer: 'The reviewer applies clause two: the brittle bracket must price the notch; the true margin is the gross × 3 against S_ut, and the fix is geometric.' },
    { kind: 'para', text: 'The same checklist walks the ductile case politely. A steel plate with a hole priced at gross: clause one checks the material (ductile?), the loading family (static?), and the edge’s state (below yield at rated load?) — three yes answers and the gross pricing stands. Change one answer — brittle material, cyclic service, or an edge already past yield at rated load — and the pricing changes with it. The clauses are short because the questions are short: what material, what loading, what does the edge actually see? Three honest questions, asked every time.' },
    /* ==================== section 7: the quiz ==================== */
    { kind: 'heading', text: 'Check yourself' },
    { kind: 'quiz', title: 'Check yourself — seat 2.3', items: [
      { q: 'As the hole\u2019s d/D ratio grows in a finite plate, the stress concentration factor...',
        options: ['eases downward, toward about 2 on the net section', 'grows without bound', 'stays exactly 3', 'drops to 1', 'first falls, then rises past 3'],
        answer: 0,
        explain: 'The finite-width easing is real: our fit reads 2.506464 at d/D = 0.2 and 2.155875 at d/D = 0.5 — the crowd calms as the hole fills the plate, never reaching 1, anchored at 3.000 by the wide-plate limit.' },
      { q: 'Ductile steel with q = 0.9 behaves at a Kt = 3 doorway as if it carried which effective factor?',
        options: ['Kf = 3.9', 'Kf = 2.0', 'Kf = 1.9', 'Kf = 2.7', 'Kf = 2.8 EXACT'],
        answer: 4,
        explain: 'Kf = 1 + q·(Kt − 1) = 1 + 0.9 × 2 = 2.8 EXACT — the steel feels 90% of the theoretical crowd. The gray-iron comparison (q = 0.2 -> 1.4 EXACT) is the same bridge with a mostly-deaf material.' },
      { q: 'Which material may often IGNORE Kt and price the gross section in STATIC design?',
        options: ['gray cast iron', 'any brittle ceramic', 'ductile steel', 'all materials equally', 'none — Kt always governs'],
        answer: 2,
        explain: 'Ductile steel\u2019s local yield ring redistributes the pile-up — the static mercy. Gray iron (no redistribution) and every material under fatigue loading must price the notch; the law has three clauses and only the first grants the forgiveness.' },
      { q: 'Which hole orientation RELIEVES the concentration for the same opening?',
        options: ['stretched across the load (a/b = 2)', 'stretched ALONG the load (a/b = 0.5)', 'a square opening', 'a larger circular hole', 'orientation does not matter'],
        answer: 1,
        explain: 'The elliptical law Kt = 1 + 2a/b with a across the load: stretching ALONG the load gives 1 + 2(0.5) = 2 EXACT — kinder than the circle\u2019s 3. Stretching across worsens to 5; orientation is a free design lever.' },
      { q: 'The chapter-1 tie\u2019s margin at its cotter hole reads what, and do the three theories disagree there?',
        options: ['2.094395, with a 15.470054% split', '1.111111, and the theories agree (the edge is locally uniaxial)', '1.388889, with Tresca reading half', '3.000 EXACT, no split possible', '1.111111, with a full theory spread'],
        answer: 1,
        explain: 'The hole-edge state is essentially uniaxial (one live tension), and under uniaxial all three theories scale identically — Rankine, Tresca and Mises all read 250 ÷ 225 = 1.111111. The famous 15.470054% split belongs to COMBINED states like 2.2\u2019s State B, not to this edge.' },
    ] },

    /* ==================== section 8: the exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 2.3', sets: [
      { level: 'L1', questions: [
        { q: 'A plate carries a nominal 40 MPa at a Kt = 3 hole. Price the peak and the margin on the register steel.',
          solution: [
            'Sol. The multiplier: sigma_max = Kt \u00b7 sigma_nominal = 3 \u00d7 40 = 120 MPa.',
            'Now, the margin: n = 250 \u00f7 120 = 2.083333.',
            'So, the honest note: the gross margin read 250 \u00f7 40 = 6.25 \u2014 the hole spent more than half of it.',
            'Hence the doorway\u2019s bill: the same plate, one hole, margin 6.25 -> 2.083333.',
            '\u2234 sigma_peak = 120 MPa, n = 2.083333 \u2014 the doorway priced.',
          ], answer: 'sigma_peak = 120 MPa; n = 2.083333 (the gross margin was 6.25).' },
        { q: 'Restate the definition in one sentence, then name the year and the value of the circular-hole register.',
          solution: [
            'Sol. The definition: Kt is the ratio of the highest local stress at a discontinuity to the nominal stress \u2014 geometry alone decides it.',
            'Now, the register: Kirsch, 1898, the small circular hole in a wide plate.',
            'So, the value: Kt = 3 EXACT at the transverse edge.',
            'Hence the scope: material, strength, load level \u2014 none of them move the 3; only the doorway\u2019s shape does.',
            '\u2234 Kt, geometry alone; Kirsch 1898; the circle reads 3 EXACT.',
          ], answer: 'Kt = sigma_max/sigma_nominal is geometry alone; Kirsch (1898) fixed the circular hole at 3 EXACT.' },
        { q: 'A tie carries 24 kN over a 50 × 8 section. Price the gross stress and the Kirsch peak with its 8 mm hole.',
          solution: [
            'Sol. Gross area: 50 \u00d7 8 = 400 mm\u00b2; gross stress = 24000 \u00f7 400 = 60 MPa EXACT.',
            'Now, the lift: 3 \u00d7 60 = 180 MPa EXACT at the edge.',
            'So, the margin: 250 \u00f7 180 = 1.388889 (= 25/18).',
            'Hence the two-audit picture: the plain 50 \u00d7 8 bar would audit at 250 \u00f7 60 = 4.166667 \u2014 the hole spent most of that too.',
            '\u2234 Gross 60 EXACT, peak 180 EXACT, n_eff = 1.388889.',
          ], answer: 'Gross 60 MPa EXACT; peak 180 MPa EXACT; n_eff = 1.388889.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Walk the finite-width fit at d/D = 0.2 and d/D = 0.5 and state the easing.',
          solution: [
            'Sol. The fit: Kt = 3.000 \u2212 3.140q + 3.667q\u00b2 \u2212 1.527q\u00b3.',
            'Now, q = 0.2: 3.000 \u2212 0.628 + 0.146680 \u2212 0.012216 = 2.506464.',
            'So, q = 0.5: 3.000 \u2212 1.570 + 0.916750 \u2212 0.190875 = 2.155875.',
            'Hence the easing: about 16% down from the wide-plate law as the hole\u2019s share doubles \u2014 and never below 2 on the net section.',
            '\u2234 2.506464 and 2.155875 \u2014 the doorway calms as it fills the wall.',
          ], answer: '2.506464 at d/D = 0.2; 2.155875 at d/D = 0.5 \u2014 the finite-width easing quantified.',
          figures: [{ caption: 'the fit checked at two points: the arithmetic laid out, the 3.000 anchor named', svg: mdIS2() }] },
        { q: 'Price the elliptical family: Kt for a/b = 2, 1, 0.5 \u2014 and state the slit warning.',
          solution: [
            'Sol. The law: Kt = 1 + 2a/b, a across the load.',
            'Now, a/b = 2: 1 + 4 = 5 EXACT \u2014 the doorway stretched across the crowd.',
            'So, a/b = 1: 1 + 2 = 3 EXACT \u2014 Kirsch\u2019s circle. a/b = 0.5: 1 + 1 = 2 EXACT \u2014 the doorway stretched along the walk.',
            'Hence the warning: b -> 0 sends 2a/b up without bound \u2014 the crack arithmetic.',
            '\u2234 5 / 3 / 2 EXACT, and the slit limit is why fillets exist.',
          ], answer: 'Kt = 5, 3, 2 EXACT for a/b = 2, 1, 0.5; the slit limit sends the factor up without bound as b -> 0.' },
        { q: 'Walk Kf at Kt = 5 for both registers and name the safe-side rule.',
          solution: [
            'Sol. The bridge: Kf = 1 + q(Kt \u2212 1).',
            'Now, ductile steel q = 0.9: Kf = 1 + 0.9 \u00d7 4 = 4.6 EXACT.',
            'So, gray iron q = 0.2: Kf = 1 + 0.2 \u00d7 4 = 1.8 EXACT.',
            'Hence the rule: when q is unknown, use Kf = Kt = 5 \u2014 assume the crowd is felt fully; the rule costs margin, never safety.',
            '\u2234 4.6 / 1.8 EXACT, and the unknown-q habit is Kf = Kt.',
          ], answer: 'At Kt = 5: steel 4.6 EXACT, iron 1.8 EXACT; unknown q -> use Kf = Kt.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-price the chapter-1 tie at its hole and show all three theories read the same margin.',
          solution: [
            'Sol. The carries: gross 24000 \u00f7 320 = 75 MPa EXACT; peak 3 \u00d7 75 = 225 MPa EXACT.',
            'Now, the margin: 250 \u00f7 225 = 1.111111 (= 10/9).',
            'So, the state at the edge is locally UNIAXIAL \u2014 one live tension \u2014 and under uniaxial every theory scales identically.',
            'Hence Rankine = Mises = 1.111111 and Tresca = (225/2)/(250/2) = 1.111111: three lenses, one verdict.',
            '\u2234 The tie\u2019s hole audits at 1.111111 under ALL THREE theories \u2014 the split waits for combined states.',
          ], answer: 'Gross 75 EXACT, peak 225 EXACT, n_eff = 1.111111 under all three theories \u2014 the edge is locally uniaxial.',
          figures: [{ caption: 'the two audits side by side: the plain bar\u2019s 2.094395 and the hole\u2019s 1.111111, one part, two receipts', svg: mdIS1() }] },
        { q: 'Essay: the redistribution mercy \u2014 what it is, why it works, where it stops.',
          solution: [
            'Sol. What: a ductile part at a notch local-yields in a small ring and sheds load to neighbours.',
            'Now, why: yielding is flow \u2014 the overloaded edge stops carrying extra while the neighbours pick it up.',
            'So, the consequence: static design of ductile parts may often price the GROSS section and ignore Kt.',
            'Hence the stops: brittle parts have no yield ring (Kt priced in full), and fatigue feels the notch in every metal.',
            '\u2234 The mercy is real, mechanical, and clause-bounded \u2014 ductile-static yes; brittle-static no; fatigue never.',
          ], answer: 'The yield ring reroutes the pile-up, so ductile-static may price gross; brittle parts and all fatigue service must price the notch.' },
        { q: 'Essay: the 40 \u00d7 8 vs 50 \u00d7 8 decision \u2014 what actually bought the wider tie?',
          solution: [
            'Sol. The static reading: both margins clear (1.111111 and 1.388889) and the ductile mercy applies to both.',
            'Now, the fatigue clause: under a million cycles the notch is felt in every metal \u2014 Kf decides there, not the mercy.',
            'So, the wider tie lowers the gross (75 -> 60 EXACT) AND the peak (225 -> 180 EXACT), pre-paying the fatigue bill.',
            'Hence the honest verdict: the steel was bought for ch.3\u2019s million cycles at least as much as for the static margin.',
            '\u2234 The upsize is a fatigue purchase wearing a static disguise \u2014 the clause ordering matters.',
          ], answer: 'Both static margins were already workable; the wider tie pre-pays the fatigue clause (Kf pricing in ch.3) \u2014 that is what bought the steel.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Essay: the fillet-mercy census \u2014 the geometry habits that keep doorways kind.',
          solution: [
            'Sol. Generous fillet radii at shoulders: the slit limit says corners are near-cracks; a curve trades unbounded for finite.',
            'Now, hole spacing: two holes far apart each cost their own Kt; close holes gang up \u2014 spacing is a design tool.',
            'So, oriented openings: slots laid ALONG the load read Kt = 2 where across-the-load reads 5.',
            'Hence the census: radius, spacing, orientation \u2014 three free levers that geometry alone sets.',
            '\u2234 Geometry is the cheapest material: every one of these levers costs drawing ink, not grams of steel.',
          ], answer: 'Radii (vs the slit limit), generous spacing (vs ganging up), and along-the-load orientations (2 vs 5) \u2014 the three free geometry levers.' },
        { q: 'A new alloy arrives with unknown q. Price the honest factor for a Kt = 3 feature and justify the choice.',
          solution: [
            'Sol. The bridge needs q \u2014 and q is unknown for this alloy.',
            'Now, the safe-side rule: use Kf = Kt = 3 \u2014 assume the doorway is felt in full.',
            'So, the cost of the rule: margin \u2014 the design prices a factor the alloy may never actually feel.',
            'Hence the justification: the rule costs material, never safety \u2014 and a tested q can refund the margin later.',
            '\u2234 Kf = 3 (the full doorway), refunded to 1 + q \u00d7 2 the day the alloy\u2019s q is measured.',
          ], answer: 'Use Kf = Kt = 3 \u2014 the conservative default; a measured q later refunds the excess as margin.' },
        { q: 'Essay: why does the finite-width easing never reach 2?',
          solution: [
            'Sol. The easing reflects the crowd having less room to bunch as the hole fills the plate.',
            'Now, the net section shrinks at the same time \u2014 the nominal stress on the REMAINING material climbs.',
            'So, the peak relative to the NET section stays bounded away from 2 in the tested range \u2014 the fit reads 2.155875 at q = 0.5.',
            'Hence the honest framing: the easing is RELATIVE to the wide-plate law, not an absolute rescue.',
            '\u2234 The crowd calms, but a filled wall still crowds \u2014 the floor of the easing sits near 2.',
          ], answer: 'The easing is relative: the peak over the net-section nominal stays near and above 2 across the tested d/D range.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Essay: state the design law with all three clauses and one engineering example each.',
          solution: [
            'Sol. Clause one, ductile-static: a steel bracket with a drilled hole may price the gross section \u2014 the yield ring forgives.',
            'Now, clause two, brittle-static: a gray-iron lever with the same hole must price Kt or Kf \u2014 nothing reroutes.',
            'So, clause three, fatigue: every metal, every notch \u2014 Kf decides, and chapter 3\u2019s S-N arithmetic consumes it.',
            'Hence the audit habit: before applying \u201cignore the hole\u201d, name the material camp AND the loading family.',
            '\u2234 Three clauses, three examples \u2014 the law is one sentence with two escape hatches, and the escapes have names.',
          ], answer: 'Ductile-static may forgive (the steel bracket); brittle-static cannot (the iron lever); fatigue never does (every metal, via Kf).' },
        { q: 'Essay: the two receipts \u2014 why the tie carries BOTH 2.094395 and 1.111111, and why neither is wrong.',
          solution: [
            'Sol. 2.094395 is the PLAIN bar\u2019s audit: the 16 mm round bar against its gross section.',
            'Now, 1.111111 is the HOLE\u2019s audit: the flat 40 ×8 tie at the Kirsch peak.',
            'So, they price different features of one design \u2014 the drawing carries both, each on its own section.',
            'Hence the honesty: neither number is the part\u2019s \u201creal\u201d margin; each is the margin OF A SECTION, and the drawing names which.',
            '\u2234 A part has as many margins as it has critical sections \u2014 the audit names the section, always.',
          ], answer: 'They audit different sections (plain bar vs the hole\u2019s edge); a part carries one margin per critical section, and the drawing names each.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the seat and the chapter as an examiner: the receipt, the law, and the door to chapter 3.',
          solution: [
            'Sol. The receipt: Kirsch 3; the fit 2.506464 / 2.155875; the ellipse 5/3/2; Kf 2.8/1.4 and 4.6/1.8; the tie 75/225 EXACT -> 1.111111.',
            'Now, the law: ductile-static may forgive; brittle-static cannot; fatigue never does.',
            'So, the chapter\u2019s arc: temperaments (2.1), theories on states (2.2), geometry taxes and mercy (2.3) \u2014 the static ladder complete.',
            'Hence the door: fatigue feels every notch a million times \u2014 the S-N diagram, the endurance limit and Goodman\u2019s line are chapter 3\u2019s ground.',
            '\u2234 The static ladder is climbed; the variable-load world begins next \u2014 and it starts with the doorway\u2019s bill coming due a million times.',
          ], answer: 'The Kt census filed, the three-clause law stated, the static ladder complete \u2014 chapter 3 opens on fatigue, where every notch\u2019s bill comes due a million times.',
        },
      ] },
    ] },
  ],
}

export default lessonMd203
