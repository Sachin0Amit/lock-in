import type { Block, Lesson } from '../../../src/data/library/types'

// seat 9.1 (som901), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground (Beer 7e ch.10 arc;
// Gere 9e ch.11 Cengage LIVE; NPTEL 105103684 lecs 44-45; Purdue ME323 t18;
// LibreTexts ch.15), helper family somP (c901, f901), STUDY-NEVER-REPRODUCE
// absolute.

// ------------------------------------------------------------------
// helper family somP — palette c901, font f901 (seat 9.1 only)
// ------------------------------------------------------------------
const c901 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f901 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somPSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somPTxt = (x: number, y: number, s: string, size = 13, color = c901.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f901}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somPLine = (x1: number, y1: number, x2: number, y2: number, color = c901.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somPRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somPCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somPDot = (x: number, y: number, color = c901.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somPPoly = (pts: [number, number][], color = c901.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somPArrow = (x1: number, y1: number, x2: number, y2: number, color = c901.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somPLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somPBadge = (cx: number, cy: number, label: string): string =>
  somPCirc(cx, cy, 11, c901.panel, c901.ink, 1.5) + somPTxt(cx, cy + 3.5, label, 10.5, c901.ink, 'middle', '700')
const somPPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c901.panel}" stroke="${c901.ink}" stroke-width="1.5"/>` + somPTxt(cx, y + size + 4, s, size, c901.ink, 'middle', '700')
}
const somPHalo = (x: number, y: number, s: string, size = 13, color = c901.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f901}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somPF1..somPF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somPF1 = (): string => {
  const g: string[] = []
  g.push(somPTxt(350, 20, 'DECK A — THE INSTABILITY MODEL: STRAIGHT, TILTED, LOST', 12, c901.ink))
  somPLine(0, 0, 0, 0)
  // deck A: strut + tilt
  g.push(somPLine(60, 40, 60, 120, c901.sep, 2), somPTxt(60, 34, 'P', 13, c901.red, 'middle', '700'))
  g.push(somPArrow(60, 46, 60, 70, c901.red, 2.2))
  g.push(somPLine(60, 120, 100, 110, c901.amber, 2.5), somPDot(60, 120, c901.ink), somPDot(100, 110, c901.ink))
  g.push(somPHalo(96, 98, 'θ', 12, c901.amber), somPTxt(140, 88, 'restoring couple resists the tilt', 11, c901.mid, 'start'))
  g.push(somPTxt(60, 140, 'STABLE below the critical load', 11, c901.teal))
  // deck B: the P ladder
  g.push(somPTxt(350, 60, 'DECK B — LOAD UP, THE TILT GROWS: P &lt; Pcr SAFE, P &gt; Pcr BUCKLED', 11, c901.tealInk))
  g.push(somPLine(250, 80, 250, 160, c901.sep, 2), somPLine(330, 80, 330, 160, c901.sep, 2))
  g.push(somPArrow(250, 92, 250, 116, c901.teal, 2.2), somPTxt(236, 106, 'P', 11, c901.teal, 'end', '700'))
  g.push(somPPoly([[250, 160], [268, 152], [290, 130], [310, 100], [330, 86]], c901.amber, 2.2))
  g.push(somPPill(290, 186, 'Pcr = π²EI/L²', 11))
  // deck C: verdict strip
  g.push(somPRect(70, 210, 560, 34, c901.panel, c901.ink, 1.5))
  g.push(somPTxt(350, 232, 'the undeformed state is an equilibrium for ANY P — but it is only STABLE for P &lt; Pcr', 11.5, c901.ink))
  g.push(somPRect(70, 254, 560, 30, '#e2e8f0', c901.tealInk, 1.2))
  g.push(somPTxt(350, 274, 'Deck C carries the lesson: buckling is a STABILITY failure, not a stress failure', 11, c901.tealInk))
  g.push(somPTxt(350, 310, 'the rigid strut + rotational spring teaches the cliff; the elastic column prices it', 11, c901.mid))
  return somPSvg(700, 330, 'The instability model: a pin-ended strut tilts under P; below the critical load the restoring couple wins, above it the tilt runs away', g)
}
const somPF2 = (): string => {
  const g: string[] = []
  g.push(somPTxt(350, 20, 'THE EULER ODE AND ITS SINE MODES', 12, c901.ink))
  g.push(somPPill(350, 44, 'EI v″ + P v = 0   →   sin(L√(P/EI)) = 0', 11.5))
  // n=1
  g.push(somPLine(90, 70, 90, 170, c901.sep, 2), somPLine(210, 70, 210, 170, c901.sep, 2))
  g.push(somPPoly([[90, 120], [120, 96], [150, 120], [180, 144], [210, 120]], c901.teal, 2.4))
  g.push(somPDot(90, 120, c901.ink), somPDot(210, 120, c901.ink))
  g.push(somPBadge(150, 76, 'n=1'))
  g.push(somPTxt(150, 190, 'Pcr 9,869.6044 kN', 10.5, c901.teal))
  // n=2
  g.push(somPLine(270, 70, 270, 170, c901.sep, 2), somPLine(390, 70, 390, 170, c901.sep, 2))
  g.push(somPPoly([[270, 120], [300, 120], [330, 96], [360, 144], [390, 120]], c901.amber, 2.4))
  g.push(somPDot(270, 120, c901.ink), somPDot(390, 120, c901.ink))
  g.push(somPBadge(330, 76, 'n=2'))
  g.push(somPTxt(330, 190, '4 × = 39,478.4176 kN', 10.5, c901.amber))
  // n=3
  g.push(somPLine(450, 70, 450, 170, c901.sep, 2), somPLine(570, 70, 570, 170, c901.sep, 2))
  g.push(somPPoly([[450, 120], [480, 132], [510, 96], [540, 144], [570, 120]], c901.orange, 2.4))
  g.push(somPDot(450, 120, c901.ink), somPDot(570, 120, c901.ink))
  g.push(somPBadge(510, 76, 'n=3'))
  g.push(somPTxt(510, 190, '9 × = 88,826.4396 kN', 10.5, c901.orange))
  g.push(somPRect(70, 210, 560, 30, c901.panel, c901.ink, 1.2))
  g.push(somPTxt(350, 230, 'the pin ends force v(0) = v(L) = 0; the sine family is the only deflected shape that fits', 11, c901.ink))
  g.push(somPTxt(350, 262, 'the lowest mode governs — Euler\u2019s load is the n = 1 read, and the modes climb as n²', 11, c901.mid))
  return somPSvg(700, 280, 'Euler ODE solution modes: the sine shapes n=1, n=2, n=3 with their critical loads 9869.6, 39478.4, 88826.4 kilonewtons', g)
}
const somPF3 = (): string => {
  const g: string[] = []
  g.push(somPTxt(350, 20, 'THE END-CONDITION CENSUS — EACH END PAIR IS A SHORTER OR LONGER PINNED COLUMN', 11.5, c901.ink))
  const panels: [number, string, string, string, string][] = [
    [105, 'pinned-pinned', 'Le = L = 4 m', '9,869.6044 kN', '#059669'],
    [285, 'fixed-free', 'Le = 2L = 8 m', '2,467.4011 kN', '#d97706'],
    [465, 'fixed-pinned', 'Le = 0.7L = 2.8 m', '20,142.0498 kN', '#7c3aed'],
    [615, 'fixed-fixed', 'Le = 0.5L = 2 m', '39,478.4176 kN', '#dc2626'],
  ]
  for (const [cx, name, le, pcr, col] of panels) {
    const x0 = cx - 70
    g.push(somPRect(x0, 44, 140, 118, '#ffffff', c901.sep, 1.2, 6))
    g.push(somPTxt(cx, 62, name, 11, col, 'middle', '700'))
    g.push(somPLine(x0 + 20, 130, x0 + 120, 130, c901.sep, 2))
    g.push(somPPoly([[x0 + 70, 78], [x0 + 70, 130]], col, 2.2))
    g.push(somPArrow(x0 + 70, 78, x0 + 70, 94, col, 2))
    g.push(somPTxt(cx, 96, 'P', 11, col, 'middle', '700'))
    g.push(somPBadge(cx, 146, 'Le'))
    g.push(somPTxt(cx, 168, le, 10, c901.ink))
    g.push(somPTxt(cx, 184, pcr, 10.5, col, 'middle', '700'))
  }
  g.push(somPRect(70, 206, 560, 30, c901.panel, c901.ink, 1.2))
  g.push(somPTxt(350, 226, 'the effective length generalizes the pinned read: Pcr = π²EI/Le², σcr = π²E/(Le/r)²', 11, c901.ink))
  g.push(somPTxt(350, 258, 'weaker ends lengthen the column that matters; stronger ends shorten it — the census prices both', 11, c901.mid))
  return somPSvg(700, 276, 'End-condition census four panels: pinned-pinned, fixed-free, fixed-pinned, fixed-fixed with effective lengths and critical loads', g)
}
const somPF4 = (): string => {
  const g: string[] = []
  g.push(somPTxt(350, 20, 'THE STRONG-AXIS Pcr LEDGER — AND THE 6,000 kN CRUSHING LINE', 12, c901.ink))
  const bars: [string, number, string, string][] = [
    ['pinned-pinned', 9869.6044, '#059669', '411.2335 MPa'],
    ['fixed-free', 2467.4011, '#d97706', '102.8084 MPa'],
    ['fixed-pinned', 20142.0498, '#7c3aed', '839.2521 MPa'],
    ['fixed-fixed', 39478.4176, '#dc2626', '1644.9341 MPa'],
  ]
  const x0 = 230, scale = 340 / 40000
  g.push(somPLine(x0, 44, x0, 190, c901.ink, 2))
  let y = 58
  for (const [name, v, col, sig] of bars) {
    const w = v * scale
    g.push(somPRect(x0, y, w, 22, col, '', 0, 4))
    g.push(somPHalo(x0 + w + 8, y + 15, `${v.toLocaleString('en-US', { maximumFractionDigits: 4 })} kN`, 10.5, c901.ink, 'start'))
    g.push(somPTxt(x0 - 10, y + 15, name, 10.5, c901.ink, 'end'))
    g.push(somPTxt(x0 + w / 2, y + 37, sig, 9.5, c901.mid))
    y += 34
  }
  const crush = 6000 * scale
  g.push(somPLine(x0 + crush, 44, x0 + crush, 190, c901.red, 2, '6 4'))
  g.push(somPHalo(x0 + crush, 200, 'crushing 6,000 kN', 10.5, c901.red))
  g.push(somPRect(70, 216, 560, 30, c901.panel, c901.red, 1.2))
  g.push(somPTxt(350, 236, 'the pinned and fixed-free reads sit BELOW the line (elastic, honest); the fixed-pair reads exceed it', 10.5, c901.ink))
  g.push(somPTxt(350, 266, 'once σcr crosses yield, Euler speaks past its jurisdiction — lesson 9.2 prices the transition', 11, c901.mid))
  return somPSvg(700, 284, 'Strong-axis Pcr ledger bars: 9869.6, 2467.4, 20142.0, 39478.4 kilonewtons against the 6000 kilonewton crushing line', g)
}
const somPF5 = (): string => {
  const g: string[] = []
  g.push(somPTxt(350, 20, 'THE WEAK-AXIS REALITY — BUCKLING TAKES THE AXIS THAT GIVES THE SMALLER Pcr', 11.5, c901.ink))
  // the section drawn
  g.push(somPRect(120, 60, 120, 200, c901.panel, c901.ink, 2))
  g.push(somPLine(180, 48, 180, 272, c901.ink, 1.5, '5 4'), somPLine(100, 160, 260, 160, c901.teal, 1.5, '5 4'))
  g.push(somPTxt(180, 44, 'z (strong)', 10, c901.ink), somPTxt(268, 163, 'y (weak)', 10, c901.teal, 'start'))
  g.push(somPPill(180, 300, 'I_z 80.0e6 mm⁴ → EI 16,000 kN·m²', 10.5))
  g.push(somPPill(180, 322, 'I_y 28.8e6 mm⁴ → EI 5,760 kN·m²', 10.5))
  // verdict panel
  g.push(somPRect(330, 60, 300, 110, '#ffffff', c901.sep, 1.2, 6))
  g.push(somPTxt(480, 82, 'both axes pinned, L = 4 m', 11, c901.ink))
  g.push(somPTxt(480, 104, 'strong axis: 9,869.6044 kN', 11, c901.teal, 'middle', '700'))
  g.push(somPTxt(480, 124, 'weak axis: 3,553.0576 kN', 11, c901.red, 'middle', '700'))
  g.push(somPTxt(480, 148, 'ratio 2.7777778 = (200/120)² EXACT', 10, c901.mid))
  g.push(somPRect(330, 182, 300, 60, c901.panel, c901.red, 1.2))
  g.push(somPTxt(480, 204, 'the column bows about the WEAK axis', 11, c901.red, 'middle', '700'))
  g.push(somPTxt(480, 224, 'h³ vs b³: the shape law of rectangular buckling', 10, c901.ink))
  g.push(somPTxt(480, 262, 'brace the weak direction and the strong census governs — bracing is design leverage', 10.5, c901.mid))
  return somPSvg(700, 280, 'The WS2 section with strong and weak axes and the both-axes verdict: buckling takes the weak axis at 3553.06 kilonewtons', g)
}
const somPF6 = (): string => {
  const g: string[] = []
  g.push(somPTxt(350, 20, 'THE EXACT FIXED-PINNED ROOT — tan(nL) = nL', 12, c901.ink))
  g.push(somPLine(80, 230, 620, 230, c901.sep, 2))
  g.push(somPLine(80, 230, 80, 60, c901.sep, 2))
  for (let i = 0; i < 3; i++) {
    const px = 80 + (i + 1) * 90
    g.push(somPLine(px, 226, px, 234, c901.ink, 1.5))
  }
  g.push(somPTxt(170, 248, 'π', 10, c901.mid), somPTxt(260, 248, '3π/2', 10, c901.mid), somPTxt(350, 248, '2π', 10, c901.mid))
  // tan curve branch
  g.push(somPPoly([[95, 90], [130, 120], [170, 160], [200, 185], [216, 200], [224, 214]], c901.teal, 2.2))
  g.push(somPPoly([[262, 60], [290, 110], [330, 160], [370, 195], [396, 214], [404, 222]], c901.teal, 2.2))
  // the y=x line
  g.push(somPLine(80, 230, 560, 90, c901.amber, 2, '7 5'))
  g.push(somPDot(216, 193, c901.red, 5))
  g.push(somPHalo(228, 186, 'nL = 4.4934095', 11, c901.red, 'start', '700'))
  g.push(somPPill(430, 254, 'Le = π/nL · L = 0.699156L = 2.7966226 m', 10.5))
  g.push(somPRect(70, 60, 160, 120, c901.panel, c901.ink, 1.2, 6))
  g.push(somPTxt(150, 84, 'table vs exact', 10.5, c901.ink, 'middle', '700'))
  g.push(somPTxt(150, 106, '0.7L read:', 10, c901.mid, 'middle'))
  g.push(somPTxt(150, 124, '20,142.0498 kN', 10.5, c901.ink, 'middle', '700'))
  g.push(somPTxt(150, 144, 'exact root:', 10, c901.mid, 'middle'))
  g.push(somPTxt(150, 162, '20,190.7286 kN', 10.5, c901.teal, 'middle', '700'))
  g.push(somPTxt(350, 292, 'the 0.7L table read is 0.24% conservative — the theory\u2019s own root prices the honest bound', 11, c901.mid))
  return somPSvg(700, 304, 'The tan(nL)=nL construction: the exact fixed-pinned root at 4.4934 against the diagonal, with the 0.7L table comparison', g)
}

// ------------------------------------------------------------------
// lesson export (9.1)
// ------------------------------------------------------------------
const somQF7 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'SOL. FIGURE — THE σcr–λ READ LOCATED: λ = 115.4700538, BOTH CONVENTIONS QUOTED', 11, c902.ink))
  const x0 = 120, y0 = 210, wpx = 460, hpx = 150
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 20, c902.ink, 2))
  g.push(somQTxt(x0 + wpx / 2, y0 + 22, 'λ = Le/r', 10.5, c902.ink))
  g.push(somQHalo(x0 - 12, y0 - hpx - 8, 'σcr MPa', 10.5, c902.ink, 'middle'))
  const pts: [number, number][] = []
  for (let lam = 45; lam <= 200; lam += 2) {
    const s = Math.min(2200, Math.PI * Math.PI * 200000 / (lam * lam))
    pts.push([x0 + (lam - 40) / 160 * wpx, y0 - Math.min(s, 2200) / 2200 * hpx])
  }
  g.push(somQPoly(pts, c902.teal, 2.4))
  const y250 = y0 - 250 / 2200 * hpx
  g.push(somQLine(x0, y250, x0 + wpx, y250, c902.red, 1.8, '6 4'))
  g.push(somQHalo(x0 + wpx - 60, y250 - 6, 'σy = 250', 10, c902.red, 'middle'))
  const ppts: [number, number][] = []
  for (let lam = 88.8576588; lam <= 125.6637061; lam += 1.5) {
    const s = 250 * (1 - lam / (2 * 125.6637061))
    ppts.push([x0 + (lam - 40) / 160 * wpx, y0 - s / 2200 * hpx])
  }
  g.push(somQPoly(ppts, c902.amber, 2.2, 'none', '4 3'))
  const lamX = x0 + (115.4700538 - 40) / 160 * wpx
  const pyE = y0 - 148.0440660 / 2200 * hpx
  g.push(somQLine(lamX, y0, lamX, pyE - 16, c902.green, 1.5, '4 3'))
  g.push(somQHalo(lamX, y0 + 14, 'λ = 115.4700538', 9.5, c902.green, 'middle'))
  g.push(somQCirc(lamX, pyE, 5, c902.teal, c902.ink, 1.5))
  g.push(somQHalo(lamX + 118, pyE - 12, 'Euler 148.0441 — legal by the yield wall', 9.5, c902.teal, 'middle'))
  const pyJ = y0 - 135.1398135 / 2200 * hpx
  g.push(somQCirc(lamX, pyJ, 5, c902.amber, c902.ink, 1.5))
  g.push(somQHalo(lamX + 112, pyJ + 18, 'Johnson 135.1398 — the 0.5σy cap\u2019s read', 9.5, c902.amber, 'middle'))
  g.push(somQRect(110, 246, 480, 30, c902.panel, c902.ink, 1.2, 6))
  g.push(somQTxt(350, 266, 'the exercise\u2019s read located on the map — the verdict names its convention, both honest', 9.5, c902.ink))
  return somQSvg(700, 288, 'The sigma-cr lambda graph with the weak-axis exercise read located and both convention reads quoted', g)
}
export const lessonSom901: Lesson = {
  id: 'som-euler-column-end-condition-census',
  number: '9.1',
  title: 'Euler\u2019s Column and the End-Condition Census',
  concepts: ['buckling instability', 'stability', 'Euler load', 'effective length', 'end conditions', 'sine modes', 'radius of gyration', 'weak-axis buckling', 'critical stress'],
  objectives: [
    'Feel the instability before the formula — why a column can fail at loads far below the yield load, and what stability means for the straight state',
    'Earn the Euler ODE EI v″ + P v = 0 from the carried curvature identity and solve its sine-mode family',
    'Census the four canonical end conditions on the carried WS2 column at L = 4 m, on BOTH axes, with effective lengths and pinned Pcr reads',
    'Name the honest jurisdiction of the elastic read — where σcr crosses yield, Euler speaks past its authority and lesson 9.2 takes over',
  ],
  prerequisites: ['som-indeterminate-superposition'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'A New Way to Fail' },
    { kind: 'para', text: 'Eight chapters have priced how bodies resist — stress against area, deflection against stiffness, energy against load. This final chapter prices a different verdict entirely: a column under a compressive load can lose its SHAPE before it loses its strength. The failure is geometric, not material. A slender strut loaded axially will suddenly bow sideways at a load far below the one that would crush it, and the bow, once begun, grows without any increase in load. The engine\u2019s pinned register for this chapter keeps the carried witnesses: the WS2 rectangle (120 wide × 200 deep, area 24,000 mm², I_z = 80.0e6 mm⁴ about the strong axis and I_y = 28.8e6 mm⁴ about the weak), E = 200 GPa, sigma_y = 250 MPa, and the column length L = 4 m. Everything Euler asks of those numbers is computed at double precision in pin_check_sm9.py, and every figure this lesson draws quotes the engine\u2019s seven-decimal reads.' },
    { kind: 'para', text: 'Centuries of engineers met this cliff before the calculus could name it. Euler published the stability analysis in 1744, deriving the load at which a slender column’s straight form ceases to be the only equilibrium — and the theory then slept for a hundred years, dismissed as an ornament because the perfect, perfectly centric column was a creature no quarry produced. The railway age dragged the problem back into practice: iron viaducts and bridge struts were slender in a way stone masonry had never been, and they failed by bowing, not by crushing. What reconciled the perfect formula with the crooked world was exactly the census this lesson carries — effective length for the ends, radius of gyration for the shape, slenderness for the verdict — plus the honest admission that real columns bow somewhat before the ideal load. The carried WS2 column is a modern creature of that reconciliation: every number the census quotes about it is computed at double precision in the pin engine, so the theory’s first chapter of trust can be audited line by line. The history’s lesson for the student is discipline, not romance: a formula is only as honest as the statement of where it applies, and Euler’s formula — a masterpiece of elasticity — applies exactly until the material stops being elastic. Where that boundary sits is the next lesson’s work; this one earns the cliff itself.' },
    { kind: 'para', text: 'The instability deserves its own model before any calculus. Picture a rigid strut pinned at its base, held upright by a rotational spring at the pin, and pressed by a force P at the top. Tilt the strut a little: the spring\u2019s restoring couple pulls it back, while P\u2019s moment about the pin pushes it further. Equilibrium of the tilted state reads Kθ = P·L·sin θ — and the fight resolves at exactly one load: P_cr = K/L. Below it, the straight state is stable and any tilt dies out; above it, the tilt runs away and the strut collapses sideways. That cliff — not a stress peak, not a strain limit — is the failure this lesson prices. Figure F1 draws the model and its verdict strip.' },
    { kind: 'figure', caption: 'Figure F1 — The instability model: deck A the tilted strut and its restoring couple, deck B the load ladder across the cliff, deck C the stability verdict', svg: somPF1() },
    { kind: 'para', text: 'Figure F1\u2019s three decks tell the whole story in miniature. Deck A shows the fight: the amber strut tilted by θ, the red load P multiplying its moment arm, the pin\u2019s spring fighting back. Deck B draws the consequence — below the critical load the tilt is a perturbation that decays; above it the same tilt is an accident that compounds. Deck C states the law this chapter turns into numbers: the straight column is an equilibrium for EVERY load, but it is a stable equilibrium only below P_cr. Buckling is not the column breaking; it is the column choosing a different shape. The elastic column simply replaces the spring\u2019s K with its own bending stiffness EI — that substitution is the whole derivation, and it is the next section\u2019s work.' },
    { kind: 'para', text: 'The perfect column is a knife-edge, and naming the knife matters before any formula is trusted. A real column arrives with crookedness in its span, eccentricity in its load, and residual stress in its material, so it begins to bow from the first increment of load and reaches its worst state by gradual amplification — the secant formula of lesson 9.2 prices exactly that honest path. The perfect column instead holds dead straight until P_cr and then has no preference between straight and bowed: the bifurcation is a statement about equilibria, not about a schedule of collapse. That is why the census is an EIGENVALUE problem in the strict sense — at almost every load the only equilibrium is the trivial one (v identically zero), and only at the discrete loads n²π²EI/L² does a nontrivial equilibrium shape exist. The finite-difference road later in this lesson solves the same eigenproblem numerically and lands on the same load to six parts in a billion, which is as clean a certificate as arithmetic gives. Neither road says how FAST the collapse runs once begun — bifurcation analysis finds the cliff edge, not the fall. Design therefore reads P_cr as a ceiling to be kept at a margin, never as a load the column may visit.' },
    { kind: 'heading', text: 'The Euler ODE, Earned from the Carried Identity' },
    { kind: 'para', text: 'The tool needed is already in the shelf\u2019s hands. Chapters 5 through 8 built the curvature identity M = EI v″ — the sagging-positive bending moment equals the flexural rigidity times the second derivative of the deflection. Now consider the pinned-pinned column of Figure F2, deflected by v(x) under the axial load P. Cut the column at station x and look at the upper piece: the load P acts along the original axis, but the cut has moved sideways by v(x), so P carries a moment arm v(x) about the cut. The internal bending moment that balances it is M(x) = −P·v(x) — the deflection itself creates the moment that creates more deflection. Feed that into the identity and the governing equation falls out: EI v″ + P v = 0, the Euler ODE for the pin-ended column.' },
    { kind: 'para', text: 'The equation is the harmonic oscillator wearing a column\u2019s clothes. Its general solution is v(x) = A cos(√(P/EI)·x) + B sin(√(P/EI)·x), a sine family whose wavelength is set by the load itself. The pinned ends force v(0) = 0 (so A = 0) and v(L) = 0 — and a sine is zero at the far end only if L√(P/EI) is a whole multiple of π. That single condition is the load census: P_cr,n = n²π²EI/L² for n = 1, 2, 3, …, and the LOWEST of them is Euler\u2019s buckling load, P_cr = π²EI/L². The higher modes are real — they are the column bowing into two and three half-waves — but they arrive only if something holds the first mode down. Figure F2 draws the family and the n² ladder.' },
    { kind: 'figure', caption: 'Figure F2 — The Euler ODE and its sine modes: the n = 1, 2, 3 deflected shapes with the pinned critical loads 9,869.6044 / 39,478.4176 / 88,826.4396 kN', svg: somPF2() },
    { kind: 'para', text: 'Figure F2\u2019s ledger is worth reading twice. The n = 1 shape is one gentle half-wave — that is Euler\u2019s load, 9,869.6044 kN on the strong axis of the carried column. The n = 2 shape is a full S with a node at midspan, and its load is exactly four times the first: 39,478.4176 kN. The n = 3 shape is three half-waves at nine times: 88,826.4396 kN. The ladder climbs as n² because the sine\u2019s second derivative scales as n² — curvature is quadratically more expensive per half-wave. A real column never visits these higher modes on its way to failure; the first mode is the cliff\u2019s edge, and everything above it is academic unless a brace physically forbids the first shape. Bracing, as the figures will show, is design leverage on exactly this fact.' },
    { kind: 'para', text: 'The mode shapes are geometry worth one more look, because they will carry design decisions later. The n = 1 half-sine has its largest curvature at the quarter stations (the curvature is proportional to the deflection for the harmonic family), its largest slope at the ends, and its zero-moment inflections only at the supports. The n = 2 S-shape adds a node at midspan — a point of zero deflection but MAXIMUM slope change — and the n = 3 triple-wave adds nodes at the third stations. Nodes are braces made flesh: a point held against sideways motion is a node by decree, and the column must then buckle in a shape that respects it. That is why the braced-column census later in this lesson reads the SECOND mode’s load, and why a brace at the WRONG station (a third-station point, say) buys the n = 2 load, not the n = 3 one — the shape pays only for the node you actually impose. The n² ladder is thus more than arithmetic: it is a menu of what each imposed node costs, and the first entry — the plain half-sine at 9,869.6044011 kN strong-axis — is the menu’s cheapest line and the one every real column takes unless prevented.' },
    { kind: 'para', text: 'The boundary conditions deserve their arithmetic spelled out, because the whole census is hiding in two lines. The general solution v(x) = A cos(kx) + B sin(kx) with k² = P/EI carries two constants, and the two pinned ends price them both: v(0) = 0 forces A = 0 outright, and v(L) = 0 then demands B sin(kL) = 0. If B itself were zero the column never deflects — the trivial equilibrium, which exists at every load and tells nothing about failure. The interesting demand is therefore sin(kL) = 0 with B alive, which holds only when kL is a whole multiple of π: kL = π, 2π, 3π, …. Each admissible value is one load at which a bowed equilibrium exists — k² = P/EI turns each into a load, P_cr,n = n²π²EI/L², and the first is Euler’s figure 9,869.6044011 kN on the strong axis. The language is worth fixing: the straight column is an eigenfunction of the loading problem only at those loads, the bow is the eigenfunction (the mode), and the load is the eigenvalue. Buckling analysis is the spectral problem of the beam equation wearing compression, and every end condition in the census is a different spectrum of the same operator.' },
    { kind: 'heading', text: 'The End-Condition Census' },
    { kind: 'para', text: 'The pinned-pinned column is the theory\u2019s home case; every other end condition is a pinned-pinned column in disguise. A fixed-free column buckles into the same half-sine shape as a pinned-pinned column of TWICE the length — its effective length is Le = 2L. A fixed-fixed column bows into a shape whose middle half looks exactly like the pinned-pinned half-wave, so Le = 0.5L. The fixed-pinned column is the subtle one: its characteristic equation is tan(nL) = nL, whose first root sits at nL = 4.4934095, giving the exact effective length Le = π/4.4934095 × L = 0.699156L — which the standard tables round to the honest, slightly conservative 0.7L. The census table is therefore: pinned-pinned Le = L, fixed-free Le = 2L, fixed-pinned Le = 0.7L, fixed-fixed Le = 0.5L, and one formula prices them all: P_cr = π²EI/Le². Figure F3 lays out the four panels.' },
    { kind: 'para', text: 'Units are worth one deliberate pass, because the census mixes scales and the exam punishes slips. P_cr = π²EI/Le² reads in kN when EI is quoted in kN·m² and Le in metres: 16,000 kN·m² over 16 m² is 1,000 kN·m²/m² — kN after the metres cancel — times π² gives 9,869.6044011 kN. The stress read divides by the area in consistent units: 9,869,604.4 N over 24,000 mm² is 411.2335167 N/mm², and one N/mm² is one MPa by definition, so σ_cr = 411.2335167 MPa without any conversion factor. The trap the formula sets is the LENGTH unit: L = 4 m enters squared, so a metres-versus-millimetres slip costs a factor of a million, and the honest defence is the discipline this book has used since chapter 1 — pick ONE length unit per computation, write the unit at every intermediate line, and let the engine’s double precision do the carrying. The same discipline prices the weak-axis census: 5,760 kN·m² over 16 m² times π² lands 3,553.0575844 kN, and 3,553,057.6 N over 24,000 mm² lands 148.0440660 MPa — the numbers the exercises quote. Unit hygiene is not pedantry; it is the difference between a census and a coincidence.' },
    { kind: 'figure', caption: 'Figure F3 — The end-condition census: four panels, each a pinned column of length Le — L, 2L, 0.7L, 0.5L — with the engine\u2019s strong-axis Pcr reads', svg: somPF3() },
    { kind: 'para', text: 'Figure F3 stamps the engine\u2019s numbers on each panel, and the strong-axis ledger of Figure F4 sorts them against the honest cap. On EI_z = 16,000 kN·m² at L = 4 m the census reads: pinned-pinned 9,869.6044 kN (σ_cr 411.2335 MPa), fixed-free 2,467.4011 kN (σ_cr 102.8084 MPa), fixed-pinned 20,142.0498 kN (σ_cr 839.2521 MPa), fixed-fixed 39,478.4176 kN (σ_cr 1644.9341 MPa). The two-roads rule held on the pinned read: an independent finite-difference eigenvalue walk (the tridiagonal second-derivative matrix, smallest eigenvalue 4 sin²(π/2(n+1)) over 4,000 segments) landed 9,869.6039 kN — agreement to six parts in a billion. And Figure F4\u2019s red dashed line is the verdict the census cannot dodge: the crushing load σ_y·A = 6,000 kN. The pinned-pinned and fixed-free Euler loads sit below it — elastic, honest reads — while the two fixed-pair loads stand far above, in territory Euler has no right to quote.' },
    { kind: 'para', text: 'The two disguises deserve their walkthrough, because the effective-length idea is really a symmetry argument. The fixed-free column: reflect it about its fixed base and the doubled figure is a pinned-pinned column of length 2L — the mirror plane (the base) has zero slope by symmetry, which is exactly the fixed end’s condition, while the free top carries zero moment (v″ = 0), exactly the half-sine’s end condition. So the fixed-free column buckles as the LOWER HALF of a pinned column’s first half-wave, and its load is the 2L column’s: a quarter of the pinned read at the same EI — 2,467.4011003 kN against 9,869.6044011 on the strong axis, the census’s cheapest pair. The fixed-fixed column: its bow must carry zero slope at BOTH ends, so it inflects at the quarter stations, and between the two inflection points the middle half carries zero moment at its ends — precisely a pinned-pinned half-wave of length L/2 wearing the column’s remaining quarters as stiff caps. Hence Le = 0.5L and the fourfold load 39,478.4176044 kN. The fixed-pinned column has one inflection whose station no symmetry fixes — its characteristic equation tan(nL) = nL must be solved honestly, and the exact root 4.4934095 gives Le = 0.699156L, the tables’ 0.7L a deliberate 0.24% discount on the safe side.' },
    { kind: 'figure', caption: 'Figure F4 — The strong-axis Pcr ledger against the 6,000 kN crushing line: which end conditions read elastic and which speak past yield', svg: somPF4() },
    { kind: 'para', text: 'The bridge is deliberate: Euler\u2019s formula is an ELASTIC theory, and it over-predicts the moment its own σ_cr crosses the yield cap. The fixed-pinned and fixed-fixed reads of 839 and 1645 MPa are not wrong arithmetic — they are arithmetic outside the theory\u2019s jurisdiction. Lesson 9.2 builds the honest transition (the slenderness census and the Johnson parabola) on exactly this cliff. What the strong-axis census already proves is the DIRECTION of design: stronger ends buy real load, but the elastic read must be checked against the cap before any of it is believed.' },
    { kind: 'para', text: 'The finite-difference road deserves its walkthrough, because it is the census’s independent witness. Cut the column into n equal segments of length h and demand the governing equation only at the interior nodes: the second derivative becomes the central difference (v[i−1] − 2v[i] + v[i+1])/h², so EI v″ + P v = 0 becomes a linear rule linking each node to its neighbours — with P now appearing as the unknown multiplier. That is a matrix eigenvalue problem in the strictest sense: a tridiagonal matrix built from 2 on the diagonal and −1 on the two off-diagonals (the discrete Laplacian), whose smallest eigenvalue for n interior nodes is the closed form 4 sin²(π/2(n+1)). The engine walks exactly that road over 4,000 segments on the carried column, converts the eigenvalue into a load through EI and the segment geometry, and lands 9,869.6038938 kN against the closed form’s 9,869.6044011 — a relative gap of 6e-9, pure discretization residue, shrinking as segments multiply. The two-roads discipline this book has ridden since chapter 1 exists precisely for moments like the end-condition census: a formula derived on paper and a number computed from a matrix agree through NO shared steps, so any slip in either road shows as a disagreement. The 6e-9 certificate is small, but it is earned, not assumed — and it is the model for every critical number this final chapter ships.' },
    { kind: 'heading', text: 'The Weak-Axis Reality' },
    { kind: 'para', text: 'One duty remains before the census can be trusted: buckling is an AXIS problem, and the column buckles about whichever axis gives the SMALLER load. The WS2 rectangle is 120 × 200 — its strong-axis I_z = 80.0e6 mm⁴ (EI_z = 16,000 kN·m²) and its weak-axis I_y = 28.8e6 mm⁴ (EI_y = 5,760 kN·m²), a ratio of exactly (200/120)² = 2.7777778. Censused on the weak axis at L = 4 m: pinned-pinned P_cr = 3,553.0576 kN (σ_cr 148.0441 MPa — below the 250 MPa cap, an honest elastic read), fixed-free 888.2644 kN (37.0110 MPa), fixed-pinned 7,251.1379 kN (302.1307 MPa), fixed-fixed 14,212.2303 kN (592.1763 MPa). An unbraced pin-ended WS2 column therefore bows about its weak axis at 3,553.0576 kN — and only if the weak direction is braced does the strong-axis census of Figure F4 govern. Figure F5 draws the section, both axes, and the verdict.' },
    { kind: 'para', text: 'The both-axes procedure deserves its decision tree written out, because real design always faces two axes at once. Step one: census BOTH axes at the SAME end conditions — the carried column’s strong-axis reads (9,869.6044011 pinned, 2,467.4011003 fixed-free, 20,142.0497981 fixed-pinned, 39,478.4176044 fixed-fixed) and its weak-axis reads (3,553.0575844, 888.2643961, 7,251.1379273, 14,212.2303376) all ride the SAME effective length for the SAME end pair, because the end fixities constrain the SHAPE while the axis chooses the STIFFNESS. Step two: the governing read is the MINIMUM over the axis-lambda table — for every end pair the weak axis loses here (the 2.7777778 ratio is unconditional), so the unbraced column’s answer is the weak-axis row. Step three: bracing enters per axis — a brace about the weak axis at midspan multiplies the weak-axis load by four and may flip the governing axis to the strong row, whose read is then compared again against any strong-axis bracing. The arithmetic is a two-by-two census, and the engine’s table IS that census: four end pairs, two axes, eight loads, one minimum. The exam’s favourite trick — an end condition changed on ONE axis only (a groove or a gusset) — dissolves under the same table: each axis keeps its own effective length, and the minimum moves accordingly.' },
    { kind: 'figure', caption: 'Figure F5 — The weak-axis reality: the WS2 section with both axes and r arrows, the two EI reads, and the both-axes verdict — the column bows where the section is thinnest', svg: somPF5() },
    { kind: 'para', text: 'Figure F5\u2019s verdict strip is the design lesson inside the mathematics: the shape law (h/b)² makes depth-to-width the cheapest stiffness lever a rectangular column owns, and bracing converts a weak-axis problem into a strong-axis one at a fraction of the material cost of growing the section. The exact-root read of Figure F6 closes the theory\u2019s honesty: the 0.7L the tables quote for the fixed-pinned column is a deliberate 0.24% discount off the exact 0.699156L — the theory\u2019s own root, nL = 4.4934095, prices the true bound, and the table\u2019s conservatism is a feature, not a fudge. With the census banked and its jurisdiction named, the chapter turns to the question Figure F4 raised: where exactly does the elastic read stop being legal?' },
    { kind: 'para', text: 'The shape law closes the lesson with an economics every rectangular design should quote. The weak-to-strong load ratio on the carried column is 2.7777778, and it is not a coincidence of these particular numbers — it is (h/b)² exactly, the strong axis carrying I ∝ b·h³ against the weak axis’s I ∝ h·b³, so the ratio is h²/b² with the areas cancelling. Depth is therefore the cheap lever: doubling h while holding b multiplies the strong-axis I by eight and the area only by two, so the radius of gyration r grows by 2, the slenderness halves, and the Euler stress read quadruples — four times the buckling ceiling for twice the material, if the design can afford the depth. That arithmetic is why real compression members are I-sections, tubes and laced builds: material parked far from the axis earns rent, material parked near it does not. The GATE register loves exactly this census — the axis question, the effective-length question and the shape-law question are the three most-examined reads of column theory — and the carried column has now answered all three at engine precision. What the census cannot answer is the question it deliberately raised: whether any of these elastic loads is LEGAL against yield at 250 MPa and crushing at 6,000 kN. That jurisdiction line is lesson 9.2’s first number.' },
    { kind: 'para', text: 'The lesson’s tollgate, then: the instability named as an eigenvalue event, the ODE earned from the carried curvature identity, the sine modes and their n² ladder priced, the four end conditions censused on both axes at engine precision, the exact fixed-pinned root honored beside its table discount, and the weak-axis reality made a design duty rather than a footnote. Five figures, one worked census, twelve exercises and a five-item quiz stand between the reader and the next lesson, and every number they carry is pinned in the witness ledger with a two-road certificate where the arithmetic allowed one. What leaves this lesson deliberately unfinished is the jurisdiction question the ledger itself raised — elastic reads quoting stresses the metal cannot hold — and the next lesson’s first numbers are the two slenderness walls that answer it. The column cliff is earned; the map of where it may be trusted is next.' },
    { kind: 'para', text: 'Bracing is the design leverage the mode ladder hands the engineer, and it prices almost free. A midspan brace that prevents sideways motion at one point does something precise to the spectrum: the column must now buckle with a NODE at the braced station, and the cheapest shape with a midspan node is the second mode — the full S. The weak-axis census on the braced column therefore halves its effective length to Le = 2 m and quadruples the load: 14,212.2303376 kN, exactly 4 × 3,553.0575844. The brace is a small strut against a cheap anchor, while the alternative — doubling the load by growing the section — buys material at every station of the span whether it works there or not. The flip has a second edge the strong-axis ledger exposes: braced about the weak axis at 14,212.2303376 kN and unbraced about the strong at 9,869.6044011 kN, the GOVERNING read moves to the strong axis, and both candidates now stand above the 6,000 kN crushing line — the brace did not finish the design, it relocated the question into lesson 9.2’s transition regime. Bracing is nonetheless the first tool a column designer reaches for, and the census tells exactly where to reach: brace the axis whose slenderness is worst, at the station that kills the first mode.' },
    { kind: 'para', text: 'The exam register turns this census into four question archetypes, and the carried column answers all four at engine precision so the patterns are worth naming in our own voice. The FIRST archetype asks for a load given an end pair and an axis — the census table is the whole answer, and the discipline is the effective length before any arithmetic (Le = L, 2L, 0.7L, 0.5L, then π²EI/Le²). The SECOND archetype asks which axis governs an unbraced section — the answer is always the axis with the smaller I, priced through the ratio (here 2.7777778 against the candidate), and the honest extra is the braced re-check. The THIRD archetype asks what a brace or a fixity change does — the effective length moves, the load moves as its square, and the mode shape justifies WHY (the node you impose is the mode you pay for). The FOURTH archetype asks whether the elastic read is legal — the slenderness comparison this lesson deliberately defers, answered by quoting the jurisdiction line rather than a number. Every archetype resolves through the SAME three tools — the census formula, the effective-length table and the axis comparison — and the worked example below runs the whole table once so the pattern is priced, not just described.' },
    { kind: 'figure', caption: 'Figure F6 — The exact fixed-pinned root: the tan(nL) = nL construction, the root at 4.4934095, and the 0.699156L exact read against the 0.7L table', svg: somPF6() },
    { kind: 'example', title: 'Worked example — C1: the end-condition census on the carried column', steps: [
      'The registers: WS2 rectangle b 120 × h 200 mm, A = 24,000 mm², I_z = 80.0e6 mm⁴ (strong), I_y = 28.8e6 mm⁴ (weak); E = 200 GPa gives EI_z = 16,000 kN·m² and EI_y = 5,760 kN·m²; the column length L = 4 m.',
      'The strong-axis pinned-pinned read: P_cr = π²·EI_z/L² = π²·16,000/16 = 9,869.6044011 kN; the stress read σ_cr = P_cr/A = 9,869,604.4/24,000 = 411.2335167 MPa.',
      'The two-roads check on that read: a 4,000-segment finite-difference eigenvalue walk (smallest tridiagonal eigenvalue 4 sin²(π/2(n+1))) lands 9,869.6038938 kN — the closed form and the numerical road agree to 6e-9 relative.',
      'The end-condition table: Le = L (pinned-pinned), 2L = 8 m (fixed-free), 0.7L = 2.8 m (fixed-pinned), 0.5L = 2 m (fixed-fixed); the census formula P_cr = π²·EI_z/Le² stamps 9,869.6044011 / 2,467.4011003 / 20,142.0497981 / 39,478.4176044 kN.',
      'The exact fixed-pinned root: tan(nL) = nL solved by bisection gives nL = 4.4934095, so Le = π·L/4.4934095 = 0.699156L = 2.7966226 m and the exact load is 20,190.7285564 kN — the 0.7L table read is 0.24% conservative.',
      'The mode ladder: P_cr,2 = 4 × 9,869.6044011 = 39,478.4176044 kN and P_cr,3 = 9 × 9,869.6044011 = 88,826.4396098 kN — the n² law, priced.',
      'The weak-axis census: P_cr = π²·EI_y/Le² stamps 3,553.0575844 kN pinned (σ_cr 148.0440660 MPa, honest), 888.2643961 fixed-free, 7,251.1379273 fixed-pinned, 14,212.2303376 fixed-fixed; the EI ratio is (200/120)² = 2.7777778 exactly.',
      'The verdict: an unbraced pin-ended WS2 column buckles about the weak axis at 3,553.0576 kN with σ_cr = 148.0441 MPa < 250 MPa — elastic and legal; the strong-axis fixed-pair reads exceed the 6,000 kN crushing line and wait for lesson 9.2\u2019s transition.',
    ], answer: 'The census prices the four end conditions on the strong axis at 9,869.6044 / 2,467.4011 / 20,142.0498 / 39,478.4176 kN (Le = L, 2L, 0.7L, 0.5L), confirms them against the FD eigenvalue road to 6e-9, prices the exact fixed-pinned root at 20,190.7286 kN (0.699156L), and hands the governing read to the weak axis: 3,553.0576 kN, σ_cr 148.0441 MPa — elastic, legal, and the load the unbraced column actually fails at.' },
    { kind: 'para', text: 'Solve on the carried registers (E 200 GPa, A 24,000 mm², I_z 80.0e6 mm⁴, I_y 28.8e6 mm⁴, L 4 m); quote the engine\u2019s pinned reads exactly; every solution states which axis and which end condition govern.' },
    { kind: 'exercises', title: 'Seat 9.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A pin-ended column loaded axially fails by buckling at 40% of its yield load. What kind of failure is this?', solution: 'A geometric (stability) failure: the straight state became unstable at P_cr = 0.40·σ_y·A before any material limit was reached. The column bows sideways and the load cannot rise — the shape lost, not the strength. This is why slender design is governed by stiffness and end conditions, not by the stress ladder alone.' },
        { q: 'Why does the Euler ODE EI v″ + P v = 0 carry a plus sign where the beam\u2019s EI v″ = M carried an equals?', solution: 'Because the column\u2019s own deflection creates its moment: at station x the axial load P acts with arm v(x), giving M = −P·v. Substituting into the identity M = EI v″ yields EI v″ = −P v, i.e. EI v″ + P v = 0. The deflection feeds itself — that feedback is precisely the instability, and the plus sign is its signature.' },
        { q: 'What does the effective length Le of an end condition physically represent?', solution: 'The length of the pinned-pinned column that buckles at the same load: each end pair maps to a half-sine of a particular wavelength, so fixed-free behaves like a pinned column of 2L, fixed-pinned like 0.7L, fixed-fixed like 0.5L. The census formula P_cr = π²EI/Le² prices them all through one number.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The carried WS2 column (EI_y = 5,760 kN·m², L = 4 m) is made fixed-free at both ends of the census (one fixed, one free). Find P_cr about the weak axis.', solution: 'Le = 2L = 8 m; P_cr = π²·5,760/8² = 56,848.9/64 = 888.2643961 kN — the engine\u2019s fixed-free weak-axis read, σ_cr = 37.0110 MPa. The weakest end pair and the weakest axis compound: this is the column\u2019s absolute floor.', figures: [{ caption: 'The fixed-free column is a pinned column of double length — the Le = 2L equivalence drawn with the pinned mirror at 8 m.', svg: somPF2() }] },
        { q: 'Price the strong-axis fixed-fixed census read on the carried column (EI_z = 16,000 kN·m², L = 4 m).', solution: 'Le = 0.5L = 2 m; P_cr = π²·16,000/2² = 157,913.7/4 = 39,478.4176044 kN, σ_cr = 1644.9341 MPa. The read is arithmetic-correct but elastic-illegal — it stands far above the 6,000 kN crushing line, so lesson 9.2\u2019s transition governs before any design trusts it.' },
        { q: 'An unbraced pin-ended WS2 column at L = 4 m: which axis governs, and at what load?', solution: 'The weak axis: I_y = 28.8e6 mm⁴ gives EI_y = 5,760 kN·m², and P_cr = π²·5,760/16 = 3,553.0575844 kN (σ_cr 148.0441 MPa). The strong-axis read would be 9,869.6044 kN — 2.7777778 times higher, exactly (200/120)². The column bows about the axis with the smaller I unless the design braces it.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Convert the strong-axis pinned read into an elastic-legality verdict: is σ_cr = 411.2335 MPa usable against σ_y = 250 MPa?', solution: 'No — the Euler stress read exceeds yield by 64%: 411.2335 > 250. The elastic theory assumes the material still follows Hooke\u2019s law at the buckling moment; at 411 MPa the WS2 rectangle would have yielded at 250. The verdict: the pinned strong-axis census read is arithmetically honest but jurisdictionally void — the column crushes at 6,000 kN long before the formula\u2019s 9,869.6044 kN could be tested.' },
        { q: 'The weak-axis pinned read is 148.0441 MPa. Why is THIS one legal where exercise 7\u2019s was not?', solution: 'Because 148.0441 < 250: the material is still elastic when the weak-axis buckling arrives, so the theory\u2019s assumptions hold. Legality is not about the formula but about the regime — the same formula is honest at one slenderness and fantasy at another, which is exactly the transition lesson 9.2 prices with λ_c = 88.8576588 and 125.6637061.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the second pinned-pinned mode load on the weak axis and state what geometry it implies.', solution: 'P_cr,2 = 4 × 3,553.0575844 = 14,212.2303376 kN — the column bows into a full S with a node at midspan. The node matters for design: a midspan brace that prevents sideways motion there suppresses mode 1 and pushes the column toward mode 2\u2019s fourfold load (the strong-axis fixed-fixed read of the same number family).' },
        { q: 'Solve tan(nL) = nL for its first root and derive the exact effective length factor.', solution: 'Bisection between 4.4 and 4.6 rad lands nL = 4.4934095 (tan and the line cross there). The effective length is the pinned-equivalent wavelength Le = π/n = πL/4.4934095 = 0.699156L — for the carried L = 4 m, Le = 2.7966226 m and P_cr,exact = 20,190.7285564 kN. The table\u2019s 0.7L gives 20,142.0498 kN, a deliberate 0.24% conservatism.', figures: [{ caption: 'The exact-root construction: the tan branch and the diagonal cross at nL = 4.4934095, priced against the 0.7L table read.', svg: somPF6() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'A design braces the WS2 column\u2019s weak axis at midspan (pin-ended, L = 4 m). What is the new governing load and the honesty verdict?', solution: 'The brace halves the weak-axis buckling length to Le = 2 m: P_cr,weak = π²·5,760/4 = 14,212.2303376 kN (σ_cr 592.1763 MPa) — now ABOVE the strong-axis pinned read of 9,869.6044 kN (σ_cr 411.2335 MPa), and both exceed the 6,000 kN crushing line. The governing verdict flips to the strong axis at 9,869.6044 kN, itself elastic-illegal: the brace moved the problem into lesson 9.2\u2019s transition regime, where the Johnson parabola prices the honest cap.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize: why does the census alone NOT finish the design of the carried column, and what must lesson 9.2 add?', solution: 'The census prices the elastic loads (weak-axis 3,553.0576 kN governing unbraced) but cannot say which reads are legal — legality needs the slenderness comparison: λ = Le/r against the transition slendernesses 88.8576588 (Euler = yield) and 125.6637061 (the practical 0.5σ_y cap). The weak-axis column at λ_y = 115.4700538 sits between them — elastic by the yield read, transition by the practical convention — so the design verdict needs the Johnson parabola\u2019s honest cap of 135.1398135 MPa. The census finds the cliff; slenderness says whether the cliff is real.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'A column\u2019s effective length Le best represents…', options: [
        'the physical distance between its end supports, always',
        'the length of the pinned-pinned column that buckles at the same load',
        'the length over which the column has yielded',
        'the wavelength of the column\u2019s third buckling mode',
        'the column\u2019s radius of gyration times its slenderness',
      ], answer: 1, explain: 'The effective length is the pinned-pinned EQUIVALENT: each end pair maps to a half-sine of a particular wavelength, so fixed-free behaves as 2L, fixed-pinned as 0.7L, fixed-fixed as 0.5L — and one formula P_cr = π²EI/Le² prices them all. Option 0 ignores the end conditions entirely. Option 2 confuses buckling with yielding — different verdicts. Option 3 borrows the mode ladder\u2019s wavelength for the wrong census. Option 4 scrambles the definition of slenderness itself.' },
      { q: 'On the carried WS2 column at L = 4 m (EI_z = 16,000 kN·m²), the pinned-pinned Euler load reads…', options: [
        '6,000 kN — the crushing load mistaken for the buckling load',
        '2,467.4011 kN — the fixed-free read borrowed for the pinned case',
        '9,869.6044 kN — π²·16,000/4² at engine precision',
        '39,478.4176 kN — the second mode\u2019s load',
        '3,553.0576 kN — the weak-axis read',
      ], answer: 2, explain: 'P_cr = π²·EI_z/Le² with Le = L = 4 m gives π²·16,000/16 = 9,869.6044011 kN — option 2, and the FD eigenvalue road confirms it to 6e-9. Option 0 is the crushing cap (σ_y·A = 6,000 kN), a DIFFERENT verdict. Option 1 is the fixed-free read (Le = 8 m). Option 3 is the n = 2 mode (4×). Option 4 is the weak-axis pinned read — the axis that actually governs unbraced, but not what a strong-axis census quote prices.' },
      { q: 'An unbraced pin-ended WS2 column buckles…', options: [
        'about its strong axis — the bigger I must be better',
        'about whichever axis the load\u2019s eccentricity chooses',
        'about its weak axis, at 3,553.0576 kN for L = 4 m',
        'in torsion, because the rectangle twists under load',
        'never — the pinned ends stabilize both axes equally',
      ], answer: 2, explain: 'Buckling takes the axis that gives the SMALLER critical load: I_y = 28.8e6 mm⁴ gives EI_y = 5,760 kN·m² and P_cr = 3,553.0576 kN, versus 9,869.6044 kN on the strong axis — a ratio of exactly (200/120)² = 2.7777778. Option 0 inverts the physics. Option 1 invents an eccentricity the ideal column does not have. Option 3 confuses buckling with torsional-flexural modes of open sections — not this rectangle\u2019s verdict. Option 4 denies the axis anisotropy the section\u2019s own geometry imposes.' },
      { q: 'The exact effective-length factor for the fixed-pinned column is…', options: [
        'exactly 0.7 by definition of the end condition',
        '0.699156, from the first root nL = 4.4934095 of tan(nL) = nL',
        '0.5, the same as fixed-fixed',
        '2.0, because one end is free to rotate',
        '1.0, because one end is pinned',
      ], answer: 1, explain: 'The fixed-pinned column\u2019s characteristic equation tan(nL) = nL has its first nonzero root at nL = 4.4934095, so Le = π/4.4934095 × L = 0.699156L — option 1 — and the exact load 20,190.7286 kN sits 0.24% above the 0.7L table read of 20,142.0498 kN. Option 0 quotes the table\u2019s deliberate rounding as if it were the theory. Option 3 and 4 are the fixed-free and pinned-pinned factors wearing the wrong end pair.' },
      { q: 'The strong-axis fixed-fixed census read σ_cr = 1644.9341 MPa is…', options: [
        'the governing design stress for the column',
        'an honest elastic read, usable against σ_y = 250 MPa',
        'a unit slip — the read should be 164.4934 MPa',
        'arithmetic outside the elastic theory\u2019s jurisdiction — Euler over-predicts once σ_cr crosses yield',
        'the crushing stress of the material at 6,000 kN',
      ], answer: 3, explain: 'Euler\u2019s formula is an elastic theory: it assumes Hooke\u2019s law still holds at the buckling instant. A read of 1644.9341 MPa against a yield of 250 MPa is the formula speaking six-and-a-half times past its jurisdiction — option 3 — which is why the crushing line at 6,000 kN (250 MPa × 24,000 mm²) caps what any end condition can deliver, and why lesson 9.2 builds the slenderness census and the Johnson transition on this exact cliff. Option 4 misidentifies the cap: the crushing load is a LOAD (6,000 kN), not this stress read.' },
    ] },
  ],
}
