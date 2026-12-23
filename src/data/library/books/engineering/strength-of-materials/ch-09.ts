import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 9 "Columns, Buckling and Energy Methods"
 * — COMPLETE (4 of 4) — THE BOOK-CLOSING CHAPTER.
 *
 * BANKED ACROSS ENG RUNS 33-34 (2026-12-22/23) under the whole-chapter
 * cadence, all four seats as docs/research/sm-ch09-wip/part-som90{1,2,3,4}.ts.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_sm9.py — 43/43 GREEN pre-prose, every witness
 * engine-computed at the 7-decimal rounding, the C1-C8 ledger) and the
 * master plan docs/research/sm-ch09-wip/SM_CH09_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law). Reference ground: Beer,
 * Johnston, DeWolf & Mazurek ch.11/13 arcs and Gere & Goodno ch.10-11 arcs
 * read through the downloaded book PDFs + the LibreTexts 15.1 column
 * census + NPTEL IIT KGP lectures + GATE 2026 ME Section 2 + the library's
 * own ch.1-8 registers (E 200 GPa, nu 0.30, sigma_y 250 MPa, I_z 80.0e6
 * mm⁴ / I_y 28.8e6 mm⁴, EI_z 16,000 kN·m² / EI_y 5,760 kN·m², the WS2
 * rectangle 120x200, the simply supported L 6 m specimen) — logged in
 * SOURCE_LOG + docs/research/sm-ch09-wip/refs/REFERENCE_EXTRACT.md.
 * THE AMENDMENT-16 SVG AUDIT: scripts/sm9_svg_harness.ts over all 33
 * chapter figures (6 body + 2/2/2/3 solution per seat), ridden to ZERO on
 * BOTH passes before this assembly (the static round AND the agent-browser
 * bbox pass via audit-svg-overlaps.page.js — ENG RUN 35).
 * THE SEATS: 9.1 'Euler's Column and the End-Condition Census' (som901),
 * 9.2 'Slenderness: Buckling versus Crushing' (som902), 9.3 'Castigliano's
 * Theorem' (som903), 9.4 'Strain Energy and Impact Loading' (som904).
 * Every seat's counted words ride the countLessonWords floors (>= 6,000
 * each; RUN 34's census 6,140/6,011/6,056/6,051 = 24,258 chapter words,
 * re-printed live by the assembler's job-2 census and verify-sm-ch09.ts).
 * Six-plus body figures + 2/2/2/3 solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families somP/somQ/somR/somS
 * disjoint (palettes c901..c904 value-identical), quiz keys probed FREE vs
 * the LIVE census (9.1 [1,0,4,1,3], 9.2 [3,2,0,0,1], 9.3 [3,4,1,0,0],
 * 9.4 [0,3,1,4,4]; zero LIVE collisions, >= 4 distinct digits per key).
 * THE ARC THE CHAPTER CARRIES: 9.1 earns the instability itself — the
 * rigid-bar stability lesson, the Euler ODE EI v″ + P v = 0, the sine-mode
 * solution, and the END-CONDITION CENSUS on the carried WS2 column at L 4 m
 * both axes (pinned-pinned Le = L, fixed-free Le = 2L, fixed-pinned
 * Le = 0.7L with the exact tan(nL) = nL root 4.4934095 named alongside,
 * fixed-fixed Le = 0.5L; the FD eigenvalue second road); 9.2 prices WHERE
 * Euler is allowed — radius of gyration, slenderness, the two transition
 * reads (yield-intersect 88.8576588, practical cap 125.6637061), the
 * Johnson parabola on the intermediate regime, the 6,000 kN crushing cap,
 * and the secant formula's honest one-read at e = 20 mm (ec/r² = 1 EXACT,
 * the RK4 shooting road agreeing); 9.3 earns Castigliano's second theorem
 * δ = ∂U/∂P and lands THREE ch.8 anchors by a FIFTH independent road —
 * U = 20P²/(3EI) EXACT, δ_load 2.5 mm, δ_mid 2.875 mm by the dummy-load
 * artifice, θ_A 1.5e-3 rad by the dummy couple; 9.4 closes the book's
 * energy story — the member-family energy decks (axial 2.4 kJ, bending
 * 15 J, shear honestly negligible at 0.312%), the modulus of resilience
 * 0.15625 MPa and the 15 kJ yield bank, and the impact ladder (δ_st
 * 8.3333e-3 mm, IF 110.5490758, σ_max 46.0621149 MPa, the energy identity
 * verified, sudden IF = 2 and the exact IF = 12 at h = 0.5 mm) — and hands
 * the shelf to Machine Design.
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 9.1 (som901) ==================== */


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
  g.push(somPHalo(96, 98, 'θ', 12, c901.amber), somPTxt(128, 88, 'restoring couple wins', 11, c901.mid, 'start'))
  g.push(somPTxt(110, 140, 'STABLE below the critical load', 11, c901.teal))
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
    g.push(somPRect(x0, 44, 140, 132, '#ffffff', c901.sep, 1.2, 6))
    g.push(somPTxt(cx, 62, name, 11, col, 'middle', '700'))
    g.push(somPLine(x0 + 20, 130, x0 + 120, 130, c901.sep, 2))
    g.push(somPPoly([[x0 + 70, 78], [x0 + 70, 130]], col, 2.2))
    g.push(somPArrow(x0 + 70, 78, x0 + 70, 94, col, 2))
    g.push(somPHalo(cx, 96, 'P', 11, col, 'middle', '700'))
    g.push(somPBadge(cx, 146, 'Le'))
    g.push(somPTxt(cx, 170, le, 10, c901.ink))
    g.push(somPTxt(cx, 190, pcr, 10.5, col, 'middle', '700'))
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
  const crush = 6000 * scale
  g.push(somPLine(x0 + crush, 44, x0 + crush, 190, c901.red, 2, '6 4'))
  let y = 58
  for (const [name, v, col, sig] of bars) {
    const w = v * scale
    g.push(somPRect(x0, y, w, 22, col, '', 0, 4))
    g.push(somPHalo(x0 + w + 8, y + 15, `${v.toLocaleString('en-US', { maximumFractionDigits: 4 })} kN`, 10.5, c901.ink, 'start'))
    g.push(somPTxt(x0 - 10, y + 15, name, 10.5, c901.ink, 'end'))
    g.push(somPHalo(x0 + w / 2, y + 30, sig, 9.5, c901.mid))
    y += 34
  }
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
  g.push(somPPill(180, 296, 'I_z 80.0e6 mm⁴ → EI 16,000 kN·m²', 10.5))
  g.push(somPPill(180, 330, 'I_y 28.8e6 mm⁴ → EI 5,760 kN·m²', 10.5))
  // verdict panel
  g.push(somPRect(330, 60, 300, 110, '#ffffff', c901.sep, 1.2, 6))
  g.push(somPTxt(480, 82, 'both axes pinned, L = 4 m', 11, c901.ink))
  g.push(somPTxt(480, 104, 'strong axis: 9,869.6044 kN', 11, c901.teal, 'middle', '700'))
  g.push(somPTxt(480, 124, 'weak axis: 3,553.0576 kN', 11, c901.red, 'middle', '700'))
  g.push(somPTxt(480, 148, 'ratio 2.7777778 = (200/120)² EXACT', 10, c901.mid))
  g.push(somPRect(330, 182, 300, 60, c901.panel, c901.red, 1.2))
  g.push(somPTxt(480, 204, 'the column bows about the WEAK axis', 11, c901.red, 'middle', '700'))
  g.push(somPTxt(480, 224, 'h³ vs b³: the shape law of rectangular buckling', 10, c901.ink))
  g.push(somPTxt(480, 262, 'brace the weak direction — bracing is design leverage', 10.5, c901.mid))
  return somPSvg(700, 346, 'The WS2 section with strong and weak axes and the both-axes verdict: buckling takes the weak axis at 3553.06 kilonewtons', g)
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
  g.push(somPHalo(240, 186, 'nL = 4.4934095', 11, c901.red, 'start', '700'))
  g.push(somPPill(500, 254, 'Le = π/nL · L = 0.699156L = 2.7966226 m', 10.5))
  g.push(somPRect(70, 60, 160, 120, c901.panel, c901.ink, 1.2, 6))
  g.push(somPTxt(150, 84, 'table vs exact', 10.5, c901.ink, 'middle', '700'))
  g.push(somPHalo(150, 106, '0.7L read:', 10, c901.mid, 'middle'))
  g.push(somPHalo(150, 124, '20,142.0498 kN', 10.5, c901.ink, 'middle', '700'))
  g.push(somPHalo(150, 144, 'exact root:', 10, c901.mid, 'middle'))
  g.push(somPHalo(150, 162, '20,190.7286 kN', 10.5, c901.teal, 'middle', '700'))
  g.push(somPTxt(350, 292, 'the 0.7L table read is 0.24% conservative — the theory\u2019s own root prices the honest bound', 11, c901.mid))
  return somPSvg(700, 304, 'The tan(nL)=nL construction: the exact fixed-pinned root at 4.4934 against the diagonal, with the 0.7L table comparison', g)
}

// ------------------------------------------------------------------
// lesson export (9.1)
// ------------------------------------------------------------------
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
        '9,869.6044 kN — π²·16,000/4² at engine precision',
        '2,467.4011 kN — the fixed-free read borrowed for the pinned case',
        '6,000 kN — the crushing load mistaken for the buckling load',
        '39,478.4176 kN — the second mode\u2019s load',
        '3,553.0576 kN — the weak-axis read',
      ], answer: 0, explain: 'P_cr = π²·EI_z/Le² with Le = L = 4 m gives π²·16,000/16 = 9,869.6044011 kN — option 0, and the FD eigenvalue road confirms it to 6e-9. Option 2 is the crushing cap (σ_y·A = 6,000 kN), a DIFFERENT verdict. Option 1 is the fixed-free read (Le = 8 m). Option 3 is the n = 2 mode (4×). Option 4 is the weak-axis pinned read — the axis that actually governs unbraced, but not what a strong-axis census quote prices.' },
      { q: 'An unbraced pin-ended WS2 column buckles…', options: [
        'about its strong axis — the bigger I must be better',
        'about whichever axis the load\u2019s eccentricity chooses',
        'never — the pinned ends stabilize both axes equally',
        'in torsion, because the rectangle twists under load',
        'about its weak axis, at 3,553.0576 kN for L = 4 m',
      ], answer: 4, explain: 'Buckling takes the axis that gives the SMALLER critical load: I_y = 28.8e6 mm⁴ gives EI_y = 5,760 kN·m² and P_cr = 3,553.0576 kN, versus 9,869.6044 kN on the strong axis — a ratio of exactly (200/120)² = 2.7777778. Option 0 inverts the physics. Option 1 invents an eccentricity the ideal column does not have. Option 3 confuses buckling with torsional-flexural modes of open sections — not this rectangle\u2019s verdict. Option 2 denies the axis anisotropy the section\u2019s own geometry imposes.' },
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

/* ==================== seat 9.2 (som902) ==================== */


// seat 9.2 (som902), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground, helper family
// somQ (c902, f902), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somQ — palette c902, font f902 (seat 9.2 only)
// ------------------------------------------------------------------
const c902 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f902 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somQSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somQTxt = (x: number, y: number, s: string, size = 13, color = c902.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somQLine = (x1: number, y1: number, x2: number, y2: number, color = c902.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somQCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQDot = (x: number, y: number, color = c902.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somQPoly = (pts: [number, number][], color = c902.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somQArrow = (x1: number, y1: number, x2: number, y2: number, color = c902.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somQLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somQBadge = (cx: number, cy: number, label: string): string =>
  somQCirc(cx, cy, 11, c902.panel, c902.ink, 1.5) + somQTxt(cx, cy + 3.5, label, 10.5, c902.ink, 'middle', '700')
const somQPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c902.panel}" stroke="${c902.ink}" stroke-width="1.5"/>` + somQTxt(cx, y + size + 4, s, size, c902.ink, 'middle', '700')
}
const somQHalo = (x: number, y: number, s: string, size = 13, color = c902.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f902}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somQF1..somQF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somQF1 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE RADIUS OF GYRATION — THE SECTION\u2019S OWN SLENDERNESS CURRENCY', 11.5, c902.ink))
  g.push(somQRect(90, 60, 120, 200, c902.panel, c902.ink, 2))
  g.push(somQLine(150, 48, 150, 272, c902.ink, 1.5, '5 4'), somQLine(70, 160, 230, 160, c902.teal, 1.5, '5 4'))
  g.push(somQTxt(150, 44, 'z axis, r_z = 57.7350 mm', 10, c902.ink))
  g.push(somQTxt(238, 163, 'r_y = 34.6410 mm', 10, c902.teal, 'start'))
  g.push(somQArrow(150, 160, 210, 160, c902.teal, 2), somQArrow(150, 160, 150, 100, c902.ink, 2))
  g.push(somQPill(175, 296, 'r = √(I/A):  I_z 80.0e6 / 24,000 → 57.7350 mm', 10.5))
  g.push(somQPill(150, 330, 'I_y 28.8e6 / 24,000 → 34.6410 mm', 10.5))
  g.push(somQRect(330, 60, 300, 130, '#ffffff', c902.sep, 1.2, 6))
  g.push(somQTxt(480, 84, 'λ = Le/r — the slenderness ratio', 11.5, c902.ink, 'middle', '700'))
  g.push(somQTxt(480, 108, 'strong axis: λ = 4,000/57.7350 = 69.2820323', 10.5, c902.teal))
  g.push(somQTxt(480, 128, 'weak axis: λ = 4,000/34.6410 = 115.4700538', 10.5, c902.amber))
  g.push(somQTxt(480, 152, 'one section, two slendernesses — the axis picks', 10, c902.mid))
  g.push(somQTxt(480, 220, 'r is the distance at which the section\u2019s area', 10, c902.mid))
  g.push(somQTxt(480, 238, 'would ride to make its own I — the compactness read', 10, c902.mid))
  return somQSvg(700, 346, 'The WS2 section with both gyration radii and the two slenderness ratios 69.28 and 115.47', g)
}
const somQF2 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE σcr–λ MAP — WHERE THE EULER HYPERBOLA MEETS THE CAPS', 12, c902.ink))
  const x0 = 120, y0 = 210, wpx = 460, hpx = 150
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 20, c902.ink, 2))
  g.push(somQTxt(x0 + wpx / 2, y0 + 30, 'λ = Le/r', 10.5, c902.ink))
  g.push(somQHalo(x0 - 12, y0 - hpx - 8, 'σcr MPa', 10.5, c902.ink, 'middle'))
  // Euler hyperbola: sigma = pi-squared E / lam-squared; scale: lam 40..200 -> x, sigma 10..2000 -> y (log-ish linear cap)
  const pts: [number, number][] = []
  for (let lam = 45; lam <= 200; lam += 2) {
    const s = Math.min(2200, Math.PI * Math.PI * 200000 / (lam * lam))
    const px = x0 + (lam - 40) / 160 * wpx
    const py = y0 - Math.min(s, 2200) / 2200 * hpx
    pts.push([px, py])
  }
  g.push(somQPoly(pts, c902.teal, 2.4))
  // yield line 250
  const y250 = y0 - 250 / 2200 * hpx
  g.push(somQLine(x0, y250, x0 + wpx, y250, c902.red, 1.8, '6 4'))
  g.push(somQHalo(x0 + wpx - 60, y250 - 6, 'σy = 250', 10, c902.red, 'middle'))
  // 0.5 sigma line 125
  const y125 = y0 - 125 / 2200 * hpx
  g.push(somQLine(x0, y125, x0 + wpx, y125, c902.amber, 1.8, '6 4'))
  g.push(somQHalo(x0 + wpx - 160, y125 - 6, '0.5 σy = 125', 10, c902.amber, 'middle'))
  // the two lambdas
  const lx1 = x0 + (88.8576588 - 40) / 160 * wpx
  const lx2 = x0 + (125.6637061 - 40) / 160 * wpx
  g.push(somQLine(lx1, y0, lx1, y0 - hpx - 12, c902.green, 1.5, '4 3'))
  g.push(somQHalo(lx1, y0 + 14, 'π√(E/σy) = 88.8577', 9.5, c902.green, 'middle'))
  g.push(somQLine(lx2, y0, lx2, y0 - hpx - 12, c902.orange, 1.5, '4 3'))
  g.push(somQHalo(lx2, y0 + 14, 'π√(2E/σy) = 125.6637', 9.5, c902.orange, 'middle'))
  g.push(somQTxt(350, 262, 'the hyperbola dives through 250 at λ = 88.8577 and through 125 at λ = 125.6637 — the two honest transitions', 10.5, c902.mid))
  return somQSvg(700, 284, 'The Euler stress hyperbola against the yield and half-yield lines with the two transition slendernesses marked', g)
}
const somQF3 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE REGIME MAP — STOCKY, INTERMEDIATE, SLENDER', 12, c902.ink))
  g.push(somQRect(70, 50, 180, 60, c902.panel, c902.ink, 1.5, 6))
  g.push(somQTxt(160, 74, 'STOCKY  λ ≲ 40', 11, c902.ink, 'middle', '700'))
  g.push(somQTxt(160, 94, 'crushing governs: P = 6,000 kN', 10, c902.mid))
  g.push(somQRect(260, 50, 180, 60, '#e2e8f0', c902.amber, 1.5, 6))
  g.push(somQTxt(350, 74, 'INTERMEDIATE', 11, c902.amber, 'middle', '700'))
  g.push(somQTxt(350, 94, 'Johnson parabola prices the mix', 10, c902.ink))
  g.push(somQRect(450, 50, 180, 60, '#e2e8f0', c902.teal, 1.5, 6))
  g.push(somQTxt(540, 74, 'SLENDER  λ ≥ λc', 11, c902.teal, 'middle', '700'))
  g.push(somQTxt(540, 94, 'Euler speaks honestly', 10, c902.ink))
  g.push(somQArrow(540, 116, 540, 150, c902.teal, 2), somQArrow(350, 116, 350, 150, c902.amber, 2))
  g.push(somQTxt(540, 168, 'weak axis λ 115.4701: slender by', 10, c902.teal))
  g.push(somQTxt(540, 184, 'yield, transition by the 0.5σy cap', 10, c902.teal))
  g.push(somQTxt(350, 168, 'strong axis λ 69.2820: intermediate', 10, c902.amber))
  g.push(somQTxt(350, 184, 'Johnson read 181.0839 MPa', 10, c902.amber))
  g.push(somQRect(70, 204, 560, 30, c902.panel, c902.ink, 1.2))
  g.push(somQTxt(350, 224, 'the three-step recipe: calculate λ and λc → compare → choose Euler or Johnson', 11, c902.ink))
  g.push(somQTxt(350, 254, 'the carried column\u2019s two axes straddle the boundary — the honest census quotes BOTH conventions', 10.5, c902.mid))
  return somQSvg(700, 272, 'The regime map: stocky, intermediate and slender bands with the carried column lambdas dropped onto their regimes', g)
}
const somQF4 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE JOHNSON PARABOLA — THE INTERMEDIATE REGIME\u2019S HONEST CAP', 12, c902.ink))
  g.push(somQPill(350, 46, 'σcr = σy [ 1 − λ/(2λc) ]   with λc = π√(2E/σy) = 125.6637061', 11))
  const x0 = 120, y0 = 200, wpx = 460, hpx = 110
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 16, c902.ink, 2))
  // Johnson from 0 to 125.6637
  const ptsJ: [number, number][] = []
  for (let lam = 0; lam <= 125.7; lam += 2) {
    const s = 250 * (1 - lam / (2 * 125.6637061))
    const px = x0 + lam / 200 * wpx
    const py = y0 - s / 250 * hpx
    ptsJ.push([px, py])
  }
  g.push(somQPoly(ptsJ, c902.amber, 2.4))
  // Euler beyond
  const ptsE: [number, number][] = []
  for (let lam = 126; lam <= 200; lam += 2) {
    const s = Math.PI * Math.PI * 200000 / (lam * lam)
    const px = x0 + lam / 200 * wpx
    const py = y0 - s / 250 * hpx
    ptsE.push([px, py])
  }
  g.push(somQPoly(ptsE, c902.teal, 2.4))
  const xjoin = x0 + 125.6637061 / 200 * wpx
  const yjoin = y0 - 125 / 250 * hpx
  g.push(somQDot(xjoin, yjoin, c902.red, 5))
  g.push(somQHalo(xjoin + 10, yjoin - 8, 'both read 125.0 MPa = 0.5 σy', 10, c902.red, 'start'))
  g.push(somQBadge(x0 + 69.2820323 / 200 * wpx, y0 - 181.0838881 / 250 * hpx + 14, 'A'))
  g.push(somQHalo(x0 + 69.2820323 / 200 * wpx + 14, y0 - 181.0838881 / 250 * hpx + 18, 'λ 69.28 → 181.0839 MPa', 10, c902.ink, 'start'))
  g.push(somQBadge(x0 + 115.4700538 / 200 * wpx, y0 - 135.1398135 / 250 * hpx + 14, 'B'))
  g.push(somQHalo(x0 + 115.4700538 / 200 * wpx + 14, y0 - 135.1398135 / 250 * hpx + 18, 'λ 115.47 → 135.1398 MPa', 10, c902.ink, 'start'))
  g.push(somQTxt(350, 240, 'the parabola starts at σy (λ = 0, pure crushing) and hands off to the hyperbola at exactly half yield', 10.5, c902.mid))
  return somQSvg(700, 258, 'The Johnson parabola joining the Euler hyperbola at half yield, with the two lambda reads marked', g)
}
const somQF5 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE SECANT FORMULA — ECCENTRIC P, AMPLIFIED, AND ITS OWN LIMIT', 11.5, c902.ink))
  g.push(somQLine(120, 60, 120, 200, c902.sep, 2), somQDot(120, 200, c902.ink))
  g.push(somQPoly([[120, 200], [150, 186], [185, 180], [220, 184], [240, 200]], c902.amber, 2.2))
  g.push(somQArrow(100, 60, 100, 130, c902.red, 2.2), somQTxt(88, 100, 'P', 12, c902.red, 'end', '700'))
  g.push(somQHalo(120, 194, 'e', 11, c902.red), somQArrow(108, 204, 130, 204, c902.red, 1.5))
  g.push(somQHalo(185, 168, 'v_max = e(sec θ − 1)', 10.5, c902.amber))
  g.push(somQPill(180, 240, 'e = 20 mm, c = 60 mm, ec/r² = 1.0 EXACT', 10.5))
  g.push(somQRect(300, 60, 330, 130, '#ffffff', c902.sep, 1.2, 6))
  g.push(somQTxt(465, 84, 'σmax = (P/A) [ 1 + (ec/r²) sec θ ]', 11.5, c902.ink, 'middle', '700'))
  g.push(somQTxt(465, 108, 'θ = (L/2)√(P/EI) — at P = 1,000 kN:', 10.5, c902.mid))
  g.push(somQTxt(465, 128, 'θ = 0.8333333 rad, sec θ = 1.4871829', 10.5, c902.ink))
  g.push(somQTxt(465, 148, 'σmax = 41.6667 × 2.4871829 = 103.6326214 MPa', 10.5, c902.teal, 'middle', '700'))
  g.push(somQTxt(465, 172, 'the RK4 two-roads check: M_max 29,743.6582632 N·m', 10, c902.mid))
  g.push(somQRect(300, 200, 330, 44, c902.panel, c902.red, 1.2))
  g.push(somQTxt(465, 220, 'the singularity: θ(Pcr) = π/2 EXACT — sec θ blows up', 10.5, c902.red, 'middle', '700'))
  g.push(somQTxt(465, 238, 'the formula\u2019s own limit lands on Euler\u2019s load', 10, c902.ink))
  g.push(somQTxt(350, 272, 'eccentricity\u2019s quiet tax: the amplification factor 2.4871829 doubles the core stress before buckling', 10.5, c902.mid))
  return somQSvg(700, 288, 'The secant formula anatomy: eccentric load, amplified deflection, the 103.63 MPa read and the pi/2 singularity', g)
}
const somQF6 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'THE THREE-STEP RECIPE — AND THE CARRIED COLUMN\u2019S HONEST VERDICT', 11.5, c902.ink))
  const steps: [number, string, string][] = [
    [140, 'CALCULATE', 'λ = Le/r and λc = π√(2E/σy)'],
    [350, 'COMPARE', 'λ vs λc: 69.28 and 115.47'],
    [560, 'CHOOSE', 'Euler above, Johnson below'],
  ]
  for (const [cx, t, d] of steps) {
    g.push(somQRect(cx - 85, 44, 170, 62, c902.panel, c902.ink, 1.5, 6))
    g.push(somQTxt(cx, 68, t, 11.5, c902.tealInk, 'middle', '700'))
    g.push(somQTxt(cx, 90, d, 9.5, c902.ink))
  }
  g.push(somQArrow(225, 75, 258, 75, c902.ink, 2), somQArrow(435, 75, 468, 75, c902.ink, 2))
  g.push(somQRect(70, 124, 560, 76, '#ffffff', c902.sep, 1.2, 6))
  g.push(somQTxt(350, 146, 'THE CARRIED 4 m COLUMN\u2019S VERDICT (both conventions, both honest)', 10.5, c902.ink, 'middle', '700'))
  g.push(somQTxt(350, 166, 'weak axis λ 115.4701: BELOW the strict cap 125.6637 → Johnson 135.1398 MPa', 10, c902.amber))
  g.push(somQTxt(350, 184, 'yet ABOVE the yield-intersect 88.8577 → Euler 148.0441 MPa also quoted — label each read', 10, c902.teal))
  g.push(somQPill(220, 228, 'Euler-valid length lever: 4.3531185 m (weak)', 10))
  g.push(somQPill(480, 228, 'strong axis: 7.2551975 m', 10))
  g.push(somQTxt(350, 262, 'the 4 m column sits JUST below the strict cap — one more metre of length and Euler speaks freely', 10.5, c902.mid))
  return somQSvg(700, 278, 'The three-step slenderness recipe with the carried column verdict quoting both conventions', g)
}

// ------------------------------------------------------------------
// lesson export (9.2)
// ------------------------------------------------------------------
const somQF7 = (): string => {
  const g: string[] = []
  g.push(somQTxt(350, 20, 'SOL. FIGURE — THE σcr–λ READ LOCATED: λ = 115.4700538, BOTH CONVENTIONS QUOTED', 11, c902.ink))
  const x0 = 120, y0 = 210, wpx = 460, hpx = 150
  g.push(somQLine(x0, y0, x0 + wpx, y0, c902.ink, 2), somQLine(x0, y0, x0, y0 - hpx - 20, c902.ink, 2))
  g.push(somQTxt(x0 + wpx / 2, y0 + 30, 'λ = Le/r', 10.5, c902.ink))
  g.push(somQHalo(x0 - 12, y0 - hpx - 8, 'σcr MPa', 10.5, c902.ink, 'middle'))
  const pts: [number, number][] = []
  for (let lam = 45; lam <= 200; lam += 2) {
    const s = Math.min(2200, Math.PI * Math.PI * 200000 / (lam * lam))
    pts.push([x0 + (lam - 40) / 160 * wpx, y0 - Math.min(s, 2200) / 2200 * hpx])
  }
  g.push(somQPoly(pts, c902.teal, 2.4))
  const y250 = y0 - 250 / 2200 * hpx
  g.push(somQLine(x0, y250, x0 + wpx, y250, c902.red, 1.8, '6 4'))
  g.push(somQHalo(x0 + 60, y250 - 6, 'σy = 250', 10, c902.red, 'middle'))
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
  g.push(somQHalo(lamX + 135, pyJ + 14, 'Johnson 135.1398 — the 0.5σy cap\u2019s read', 9.5, c902.amber, 'middle'))
  g.push(somQRect(110, 246, 480, 30, c902.panel, c902.ink, 1.2, 6))
  g.push(somQTxt(350, 266, 'the exercise\u2019s read located on the map — the verdict names its convention, both honest', 9.5, c902.ink))
  return somQSvg(700, 288, 'The sigma-cr lambda graph with the weak-axis exercise read located and both convention reads quoted', g)
}
export const lessonSom902: Lesson = {
  id: 'som-slenderness-buckling-versus-crushing',
  number: '9.2',
  title: 'Slenderness: Buckling versus Crushing',
  concepts: ['radius of gyration', 'slenderness ratio', 'critical stress', 'transition slenderness', 'Johnson formula', 'crushing load', 'secant formula', 'eccentric loading', 'regime census'],
  objectives: [
    'Convert the Euler load into a stress read and locate the section\u2019s two slendernesses λ = Le/r on the carried WS2 column',
    'Price the two honest transition slendernesses — the yield-intersect 88.8576588 and the practical 0.5σy cap 125.6637061 — and label each convention',
    'Apply the Johnson parabolic transition on the intermediate regime with its continuity read, and cap every design at the 6,000 kN crushing load',
    'Read the secant formula once, honestly — the amplification factor, the π/2 singularity on Euler\u2019s own load, and the eccentricity tax',
  ],
  prerequisites: ['som-euler-column-end-condition-census'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Question the Census Left Open' },
    { kind: 'para', text: 'Lesson 9.1 ended on a cliff: the strong-axis fixed-pair Euler reads (839.2521 and 1644.9341 MPa) stood far above the material\u2019s yield, and the pinned strong-axis read of 411.2335 MPa crossed it too. None of that arithmetic was wrong — it was arithmetic outside the elastic theory\u2019s jurisdiction. This lesson builds the border wall. The instrument is the slenderness ratio λ = Le/r, where r = √(I/A) is the radius of gyration: the distance at which the section\u2019s whole area would ride to reproduce its own second moment. On the carried WS2 rectangle (A = 24,000 mm²) the two radii are r_z = √(80.0e6/24,000) = 57.7350269 mm and r_y = √(28.8e6/24,000) = 34.6410162 mm, and at L = 4 m with pinned ends the two slendernesses are λ_z = 69.2820323 and λ_y = 115.4700538. Figure F1 draws the section and its two currencies.' },
    { kind: 'para', text: 'Why λ carries the whole argument: divide Euler\u2019s load by the area and the section vanishes from the formula. σ_cr = P_cr/A = π²E/(Le/r)² = π²E/λ² — the critical stress depends on the MATERIAL and the SLENDERNESS, on nothing else about the section. That collapse is the slenderness census\u2019s power: one curve prices every column a material can make, and the carried column\u2019s two axes land on it at 69.2820323 and 115.4700538. The curve is a hyperbola that starts absurdly high at small λ and dives through the material\u2019s caps — and the honest census is the story of WHERE it dives through them.' },
    { kind: 'para', text: 'Divide Euler’s load by the area and watch the section collapse into a single number: σ_cr = P_cr/A = π²EI/(A·Le²), and since I = A·r² by the definition of the radius of gyration, the area cancels and σ_cr = π²E/(Le/r)² = π²E/λ². The λ² in the denominator is the whole map of this lesson: the Euler stress read depends on the MATERIAL (E) and on ONE geometric ratio, the effective length measured in units of the section’s own buckling radius. The curve’s anatomy is a hyperbola and its ends are the lesson’s two warnings. As λ grows the read falls toward zero — very slender columns buckle at vanishing stress, which is why slenderness limits exist in practice, not just in formulas. As λ shrinks the read diverges to infinity — an impossibility no material honours, because the stress cannot exceed what the crystal lattice carries: the hyperbola is a CEILING that logic caps at yield, and the formula must surrender the stage there. Everything between — the wall at 88.8576588 where the ceiling meets yield, the practical cap at 125.6637061 where experiments say elastic buckling actually stops, the Johnson parabola that bridges the gap honestly — is this lesson’s work, and every one of those numbers is pinned at engine precision in the witness ledger.' },
    { kind: 'figure', caption: 'Figure F1 — The radius of gyration: the WS2 section with both axes, r_z = 57.7350 mm and r_y = 34.6410 mm, and the two slenderness reads', svg: somQF1() },
    { kind: 'para', text: 'Read the two r values off Figure F1 and the section confesses its stability character in millimetres. r_z = sqrt(80.0e6/24,000) = 57.7350269 mm about the strong axis; r_y = sqrt(28.8e6/24,000) = 34.6410162 mm about the weak — the SAME section, the SAME material, two different buckling radii, because r measures how far the section’s area rides from the axis it is bent about. The units are honest millimetres (mm⁴ over mm², square-rooted), and the ratio of the two radii is the same 200/120 shape signature the last lesson quoted as an EI ratio: r_z/r_y = 1.6666667, so the strong axis rides 66.7% further from its own centroidal axis than the weak. Feed them into λ = Le/r at Le = 4,000 mm and the two slendernesses fall out at once — 69.2820323 strong, 115.4700538 weak — the SAME column wearing two different stability characters on its two axes. That is the quiet revolution r performs: it converts section geometry into a length scale, so the census’s question — where does Euler stop being legal? — becomes a comparison of two plain numbers, the column’s λ and the material’s λ_c. Sections do not fail at stresses; they fail at slendernesses, and r is the conversion.' },
    { kind: 'heading', text: 'Two Transitions, Honestly Labeled' },
    { kind: 'para', text: 'The Euler hyperbola meets the yield stress exactly where π²E/λ² = σ_y, which solves to λ_y = π√(E/σ_y) = π√(200,000/250) = 88.8576588 — the yield-INTERSECT slenderness. Above it the Euler stress is below yield (the material still elastic when buckling arrives: the theory\u2019s assumptions hold); below it the hyperbola claims stresses the metal cannot supply. But experiments sharpen the wall further: real columns stop obeying the elastic story near HALF yield, because imperfections, residual stresses and early plastification eat the margin long before σ_y. The practical validity cap is therefore λ_c = π√(2E/σ_y) = π√(200,000/125) = 125.6637061 — and this convention is LABELLED as practical, not theoretical. Figure F2 draws the hyperbola against both caps with both transitions marked.' },
    { kind: 'para', text: 'The strong axis tells the wall’s story in the forward direction, and it is worth walking once. λ_z = 69.2820323 sits far BELOW the yield-intersect wall at 88.8576588, so the Euler read there — 411.2335153 MPa, nearly 1.65 times yield — is arithmetic outside the theory’s jurisdiction, void the moment it is quoted as capacity. The honest path down the map: at λ_z the practical convention hands the stage to Johnson, whose parabola reads 181.0838881 MPa; the crushing cap stands at 6,000 kN on the load side, and the parabola’s read as a LOAD is 181.0838881 × 24,000 = 4,346.0133 kN — below the cap, an honest intermediate verdict. Read the same column on the weak axis and the geography shifts: λ_y = 115.4700538 is between the walls, the yield-intersect convention calls 148.0440660 MPa legal, the practical convention answers 135.1398135 MPa through Johnson — and as a load the stricter read is 135.1398135 × 24,000 = 3,243.3553 kN, which the exercises quote against the pinned Euler load 3,553.0575844 kN. The lesson in the two walks: the map’s axes are conventions stacked on physics, and the designer’s duty is to know WHICH convention is speaking before trusting ANY number the map prints. The recipe at the lesson’s end makes that duty procedural.' },
    { kind: 'para', text: 'Mark the wall first: λ_y = π√(E/σ_y) = 88.8576588, the slenderness at which the Euler read equals the yield stress exactly — π²E/λ² = 250 MPa, the hyperbola kissing the cap. The wall’s meaning is jurisdictional, and it is worth stating with care. ABOVE 88.8576588 the Euler read is below yield, so IF the column buckles, it buckles while still elastic — the formula’s assumptions hold and its number is honest. BELOW 88.8576588 the read climbs past 250 MPa, claiming the column can stand loads that would crush it: the formula is not merely conservative there, it is VOID — the material yields before any bifurcation the formula could predict. What the wall does NOT say is equally important: columns do not stop buckling below it. A stubby column still prefers to bow if its imperfections are fed — it just bows in a regime where yield and instability interact, and no elastic eigenvalue predicts that dance. The wall separates two theories, not two behaviours; the regime below needs the empirical transition this lesson builds on the Johnson parabola, and the recipe at the lesson’s end chooses between them by arithmetic, not by taste.' },
    { kind: 'para', text: 'The carried column sits honestly on both sides of that wall, and the census quotes BOTH reads. The weak axis at λ_y = 115.4700538: Euler gives σ_cr = π²·200,000/115.4700538² = 148.0440660 MPa — below yield, an elastic read legal by the intersect convention; but 115.4700538 is BELOW the practical cap 125.6637061, so the strict convention files it in the transition regime. The strong axis at λ_z = 69.2820323 is unambiguously intermediate: Euler\u2019s 411.2335153 MPa is void (above yield), and the intermediate regime\u2019s honest price is the Johnson read. One section, two axes, two regimes — and the recipe must be run per axis, per end condition, every time.' },
    { kind: 'para', text: 'The second wall is a convention, and honesty demands it be labeled as one. Experiments on real columns — with their crookedness, eccentricities and residual stresses — show elastic buckling reads to be optimistic well before the yield-intersect: tested columns stop behaving elastically near HALF the yield stress, so the practical validity cap is drawn at λ_c = π√(2E/σ_y) = 125.6637061, the slenderness where π²E/λ² = 125 MPa = 0.5 σ_y. The factor √2 inside the wall is the whole difference between the two conventions: between 88.8576588 and 125.6637061 the strict yield read still calls the column elastic while the experimental convention refuses. Neither wall is a law of nature — λ_c is a codified experience line (the Purdue register quotes exactly this 0.5 σ_y convention), and design codes draw their own experience lines near it. The carried column walks straight into the disagreement: λ_y = 115.4700538 sits between the two walls, so the weak-axis pinned read of 148.0440660 MPa is LEGAL by the yield-intersect convention and INTERMEDIATE by the practical cap — Johnson’s parabola reads 135.1398135 MPa there. This lesson quotes BOTH reads and labels both conventions every time, because a design verdict that hides its convention is not a verdict, it is a wager.' },
    { kind: 'figure', caption: 'Figure F2 — The σcr–λ map: the Euler hyperbola against the 250 MPa and 125 MPa caps, with λ = 88.8577 and 125.6637 marked', svg: somQF2() },
    { kind: 'heading', text: 'The Johnson Parabola and the Crushing Cap' },
    { kind: 'para', text: 'The intermediate regime\u2019s working formula is Johnson\u2019s quadratic transition: σ_cr = σ_y[1 − λ/(2λ_c)] — a parabola that starts at the yield stress for a stocky column (λ = 0, pure crushing) and hands off to the Euler hyperbola at exactly the practical cap, where BOTH formulas read 125.0 MPa = 0.5σ_y. That continuity is the formula\u2019s honesty certificate: the engine checks it (Johnson at λ_c = 125.0 exactly; Euler at λ_c = 125.0 exactly) and the two regimes join without a seam. On the carried column the Johnson reads are 181.0838881 MPa at the strong axis (λ 69.2820323) and 135.1398135 MPa at the weak axis (λ 115.4700538). Figure F3 sorts the regimes and Figure F4 draws the parabola with its two reads.' },
    { kind: 'para', text: 'Johnson’s parabola is the honest bridge across the gap the two walls leave open, and its anatomy is three reads. The form is σ_cr = σ_y[1 − λ/(2λ_c)]: a parabola in λ that starts AT the yield cap (λ = 0 reads the full σ_y — the stocky column’s crushing verdict, correctly), falls continuously, and crosses the Euler hyperbola exactly at λ_c, where both formulas read 125 MPa = 0.5 σ_y EXACTLY — the continuity the engine pins as the transition’s certificate. The parabola’s foot sits at λ = 2λ_c = 251.3274122, where it reads zero — which is why the parabola is used only UP TO λ_c and never beyond: past the continuity point the Euler branch takes over, and the parabola’s tail below zero would be nonsense. On the carried column the parabola prices 181.0838881 MPa at λ_z = 69.2820323 and 135.1398135 MPa at λ_y = 115.4700538 — reads that sit below the hyperbola’s overclaims (411.2335153 and 148.0440660) exactly where the practical cap demands humility. Johnson’s curve is empirical, not derived — it fits test data in the intermediate band with its two parameters fixed by the continuity — and that is its virtue: where the elastic theory’s jurisdiction ends, honest experience takes the pen, and the parabola is that pen’s cleanest stroke.' },
    { kind: 'para', text: 'Below the parabola\u2019s foot lies the stocky regime, and its cap is the chapter\u2019s hardest number precisely because it is the simplest: a short column cannot buckle at all — it crushes when the area yields, at P = σ_y·A = 250 × 24,000 = 6,000 kN EXACT. That load is the ceiling of every regime and every end condition: no elastic theory, no transition curve, no end-condition discount can push a design past the load at which the material itself quits. The census of 9.1 already showed the fixed-pair Euler reads sailing past it; the Johnson reads sit below it (181.0839 and 135.1398 MPa × 24,000 mm² = 4,346.0 and 3,243.4 kN — both under 6,000), which is exactly what makes them design-legal. The length levers close the frame: the weak-axis column turns Euler-valid above L = λ_c·r_y = 4.3531185 m and the strong axis above 7.2551975 m — the carried 4 m sits just short of the strict cap, one design metre away from a cleaner story.' },
    { kind: 'para', text: 'The stocky regime’s cap is the chapter’s hardest number precisely because it is the simplest: σ_y·A = 250 × 24,000 = 6,000 kN EXACT — the load at which the carried section’s material yields across its whole area, with no buckling discussion invited. This cap is geometry-blind: no end condition, no slenderness, no radius of gyration can push a column’s capacity past the load its cross-section carries at uniform yield, which is why the census ledger drew it as the line the fixed-pair Euler reads could not respectfully cross. The design vocabulary falls out at once. A column whose λ is small crushes at 6,000 kN long before any bifurcation — it is a short block wearing a column’s name. A column whose Euler read sits above the cap is in the same boat one wall earlier: the census numbers exist, but the jurisdiction does not. And a column whose honest read (Euler above λ_c, Johnson below) sits below the cap is genuinely stability-governed — the only case where the buckling formulas are the whole design. The cap also fixes the ceiling of every transition formula: Johnson’s parabola starts there (λ = 0 reads the full 250 MPa), and every intermediate read this lesson prices is a discount off 6,000 kN, never an addition to it.' },
    { kind: 'figure', caption: 'Figure F3 — The regime map: stocky, intermediate, slender — with the carried column\u2019s two axes dropped onto their honest regimes', svg: somQF3() },
    { kind: 'para', text: 'Figure F3’s bands are the recipe drawn as geography, and the carried column’s two axes land on opposite shores of the same intermediate sea. The map reads: stocky at small λ (crushing governs, 6,000 kN is the whole story), slender above λ_c = 125.6637061 (Euler governs, the hyperbola is honest), and the intermediate sea between — Johnson’s parabola up to λ_c by the practical convention, with the yield-intersect wall at 88.8576588 drawn as the stricter convention’s earlier shoreline. The strong axis drops at λ_z = 69.2820323: deep in the intermediate band by either convention, Johnson’s 181.0838881 MPa the honest read, the Euler 411.2335153 MPa a number to disregard. The weak axis drops at λ_y = 115.4700538: still intermediate by the practical cap (Johnson 135.1398135 MPa) yet elastic by the yield-intersect convention (Euler 148.0440660 MPa) — the both-conventions column this lesson’s verdict strip quotes. The three-step recipe is the map compressed to a procedure: FIRST compute λ = Le/r and λ_c = π√(2E/σ_y) for the governing axis; SECOND compare — λ above λ_c chooses Euler, below chooses Johnson (with the yield-intersect wall quoted as the stricter second opinion); THIRD apply the chosen formula and check the read against the 6,000 kN cap. Three steps, every column, every exam.' },
    { kind: 'figure', caption: 'Figure F4 — The Johnson parabola: its continuity with the Euler hyperbola at 0.5σ_y, and the two carried-column reads 181.0839 and 135.1398 MPa', svg: somQF4() },
    { kind: 'para', text: 'The length levers turn the map into a design instrument, and Figure F4’s ledger prices them in metres. λ_c·r_y = 125.6637061 × 34.6410162 mm = 4.3531185 m: a weak-axis pinned column must grow to 4.3531185 m before it escapes the practical cap and earns the Euler hyperbola’s jurisdiction. λ_c·r_z = 125.6637061 × 57.7350269 mm = 7.2551975 m: the strong axis needs 7.2551975 m for the same escape. The carried column at L = 4 m therefore sits in the hardest band of the map on BOTH axes — long enough to be a real column, short enough that the elastic read overclaims. And the margin is delicate in exactly the way the both-conventions verdict says: the weak axis at λ_y = 115.4700538 is 8.1% short of the strict cap — 0.3531185 m more length and the weak-axis column would settle its own verdict, because above λ_c BOTH conventions call Euler honest and the disagreement evaporates. Design levers move the same dial from both sides: lengthening the column pushes λ up toward the hyperbola’s honest land; shortening it, bracing it (which raises λ by shortening Le — toward the SAME cap through the other door), or deepening the section can push λ down into Johnson’s band or up past the wall — the census arithmetic prices every move before any metal is cut.' },
    { kind: 'heading', text: 'The Secant Formula\u2019s Honest One-Read' },
    { kind: 'para', text: 'Real columns are never perfectly centric; the secant formula prices that honesty. For a pinned column loaded with eccentricity e, the peak stress is σ_max = (P/A)[1 + (ec/r²) sec θ] with θ = (L/2)√(P/EI) — the amplification factor that grows from 1 as P climbs. One honest read on the carried weak-axis column: e = 20 mm (c = 60 mm, so ec/r² = 20 × 60/1200 = 1.0 EXACT), at P = 1,000 kN: θ = 2,000 × √(1,000,000/(200,000 × 28.8e6)) = 0.8333333 rad, sec θ = 1.4871829, and σ_max = 41.6667 × (1 + 1.4871829) = 103.6326214 MPa. The RK4 shooting road (integrating EI v″ = −P(v + e) and finding the peak of v + e) reproduces M_max = 29,743.6582632 N·m and the same σ_max — two roads, one truth. Figure F5 draws the anatomy.' },
    { kind: 'para', text: 'The secant formula prices the imperfection the census deliberately ignored, and its setup is worth walking slowly. Load the pinned column with force P at eccentricity e from the axis; the column then behaves as a beam-column — bent from the first increment, with the deflection AMPLIFIED by the compression. Solving EI v″ = −P(v + e) for the pinned case gives the peak moment as M_max = P·e·sec(θ) with θ = (L/2)√(P/EI) — the load’s moment arm grown by the amplification factor sec θ, which starts near 1 at small P and climbs as P approaches the critical load. On the carried column’s weak axis with e = 20 mm: c = h/2 = 60 mm, r_y² = 1,200 mm² exactly (28.8e6/24,000), so the eccentricity ratio ec/r² = 20 × 60/1,200 = 1.0 EXACT — a clean, teachable case. At P = 1,000 kN: θ = (L/2)√(P/EI_y) = 2,000 × √(1,000,000/5.76e12) = 0.8333333 rad, sec θ = 1.4871829, and the peak stress σ_max = (P/A)(1 + (ec/r²)·sec θ) = 41.6667 × 2.4871829 = 103.6326214 MPa. The read says what experience says: an eccentric column carries less than a centric one, and the tax grows as the load climbs.' },
    { kind: 'para', text: 'The formula\u2019s own limit is its most elegant verdict: as P → P_cr, θ → (L/2)√(P_cr/EI) = (L/2)(π/L) = π/2 EXACTLY — sec θ diverges and the predicted stress runs away, which is the secant formula rediscovering Euler\u2019s cliff from the eccentric side. The three-step recipe closes the lesson: CALCULATE λ and λ_c, COMPARE, CHOOSE Euler above the cap or Johnson below it — with the convention named on every read. Figure F6 states the recipe and the carried column\u2019s both-conventions verdict. Rankine\u2019s empirical family (1/P_R = 1/P_c + 1/P_e) is named as the design-code cousin and left unpriced — this chapter\u2019s contract is the honest mechanics, not the code constants.' },
    { kind: 'para', text: 'The formula’s own limit is its most elegant verdict, and the engine pins it exactly. As P → P_cr, θ = (L/2)√(P/EI) → (L/2)·(π/L) = π/2 EXACTLY — and sec(π/2) diverges, so the predicted σ_max runs to infinity: the eccentric column’s amplified response blows up at precisely Euler’s load. The secant formula does not replace the buckling theory; it CONTAINS it — the singularity sits exactly on the bifurcation the last lesson priced, which is as fine a consistency certificate as two formulas can hand each other. Below the singularity the formula gives honest one-reads, and the engine certifies its one read with a second road: an RK4 shooting integration of EI v″ = −P(v + e) walks the deflected shape numerically and lands M_max = 29,743.6582632 N·m, whose stress read matches the closed form’s 103.6326214 MPa to 2e-3 tolerance — two roads, one truth, the book’s standing discipline. The honest use is narrow and should be stated as such: the secant formula is a SANITY read for a known eccentricity at a known load, not a design ladder — it assumes elastic behaviour (reads above yield are void, same as Euler), it prices ONE eccentricity case at a time, and it says nothing about initial crookedness that the e parameter cannot represent. Its role in this chapter is the boundary witness: centric or not, the same elastic cliff ends the story.' },
    { kind: 'para', text: 'The recipe now runs end to end on the carried column, and the verdict strip is the lesson’s summary in three lines. STRONG AXIS: λ_z = 69.2820323 < λ_c = 125.6637061, so Johnson governs and reads 181.0838881 MPa — a load capacity of 181.0838881 × 24,000 = 4,346.0133 kN, below the 6,000 kN crushing cap, an honest intermediate verdict; the Euler read 411.2335153 MPa is void by BOTH conventions and is quoted only as the overclaim it is. WEAK AXIS: λ_y = 115.4700538 < λ_c, so the practical convention again says Johnson, 135.1398135 MPa — capacity 3,243.3553 kN — while the yield-intersect convention alone would bless the Euler read 148.0440660 MPa (capacity 3,553.0575844 kN, the pinned census figure); both are quoted, both labeled, and the design choice between them is a convention decision the lesson refuses to hide. ECCENTRIC CHECK: at P = 1,000 kN with e = 20 mm the secant one-read prices 103.6326214 MPa — fine below the weak-axis capacity, an honest sanity line, and its π/2 singularity certifies that the whole map still ends at Euler’s cliff. Three lines, three tools — the parabola for the intermediate sea, the two conventions honestly quoted where they disagree, the secant read for the imperfection — and the chapter’s remaining work is to earn the same honesty for DEFLECTIONS, which is Castigliano’s stage.' },
    { kind: 'para', text: 'The exam archetypes of this lesson are four, and the recipe answers each with the same three steps. The FIRST asks for a regime call on a given λ — compute λ = Le/r, compare with λ_c, name the formula, quote the read (the carried column’s two axes are the canonical worked pair). The SECOND asks for the transition slendernesses themselves — π√(E/σ_y) = 88.8576588 and π√(2E/σ_y) = 125.6637061, both exact, both to be written with their conventions named. The THIRD asks for a capacity — the chosen formula’s stress times the area, then the 6,000 kN cap check (the exercises run this on both axes and on the Johnson reads). The FOURTH is the secant one-read — e, c, the ec/r² ratio, θ at the given P, the amplified σ_max (the carried 103.6326214 MPa at 1,000 kN with its 1.0 EXACT eccentricity ratio). Every archetype resolves on the map of Figure F3, and the honest examiner’s trick — quoting an Euler read below the wall and asking whether it is legal — dissolves the moment the convention duty is honored: the read is legal BY THE YIELD-INTERSECT WALL and intermediate BY THE PRACTICAL CAP, and the answer quotes both. The lesson ends where the chapter’s last two lessons begin: the deflection engine of Castigliano and the energy family that closes the book.' },
    { kind: 'figure', caption: 'Figure F5 — The secant formula: the eccentric load, the amplified deflection, the 103.6326 MPa read, and the π/2 singularity landing on Euler\u2019s load', svg: somQF5() },
    { kind: 'para', text: 'The beam-column deserves its own name in the lesson’s vocabulary, because it is a third species the book has not priced before. A beam carries bending from transverse loads and the deflection is independent of any axial force the first-order theory admits; a column carries compression and bends only through instability; a BEAM-COLUMN carries both at once, and the compression acts on the bending deflection to amplify it — the moment at any station is the transverse-load moment PLUS P times the total eccentricity there (the applied e plus the deflected v). That second-order term is why the secant formula’s amplification factor exists and why it grows with P: the load feeds its own moment arm, the same feedback the Euler ODE captured, but here it saturates at finite deflection instead of bifurcating, because the eccentricity keeps the column bent from the start. The honest consequence for design: first-order beam theory UNDER-prices every compressed beam, and the error grows with P/EI — negligible for a stiff short member, decisive near the critical load. The carried column’s one-read prices the species honestly: at P = 1,000 kN the amplified peak moment is P·e·sec θ = 1,000 × 0.02 × 1.4871829 = 29.7436583 kN·m — the engine’s RK4 road landing 29,743.6582632 N·m, the same number to tolerance — and the stress 103.6326214 MPa against the centric 41.6667 MPa base stress: the compression more than doubles the peak stress through amplification alone.' },
    { kind: 'figure', caption: 'Figure F6 — The three-step recipe and the carried column\u2019s verdict: calculate, compare, choose — with the length levers 4.3531185 and 7.2551975 m', svg: somQF6() },
    { kind: 'example', title: 'Worked example — C3: the slenderness census of the carried column', steps: [
      'The radii: r_z = √(80.0e6/24,000) = 57.7350269 mm (strong), r_y = √(28.8e6/24,000) = 34.6410162 mm (weak) — the section\u2019s two compactness currencies.',
      'The slendernesses at L = 4 m pinned (Le = L): λ_z = 4,000/57.7350269 = 69.2820323; λ_y = 4,000/34.6410162 = 115.4700538.',
      'The Euler stress reads: σ_cr(λ_z) = π²·200,000/69.2820323² = 411.2335153 MPa; σ_cr(λ_y) = 148.0440660 MPa.',
      'The transition slendernesses: the yield-intersect π√(E/σ_y) = 88.8576588 (Euler stress = yield); the practical cap π√(2E/σ_y) = 125.6637061 (Euler valid above it — the 0.5σ_y experimental convention, honestly labeled).',
      'The regime calls: strong axis 69.2820323 < 88.8576588 — intermediate, Euler\u2019s 411.2335 MPa VOID; weak axis 115.4700538 — above the intersect (Euler legal by that read), below the strict cap (transition by the practical convention): both reads quoted, both labeled.',
      'The Johnson parabola: σ_cr = 250[1 − λ/(2·125.6637061)] gives 181.0838881 MPa at λ_z and 135.1398135 MPa at λ_y; the continuity check lands 125.0 MPa on BOTH formulas at λ_c — no seam.',
      'The crushing cap: σ_y·A = 250 × 24,000 = 6,000 kN EXACT — the ceiling of every regime; the Johnson loads (4,346.0 and 3,243.4 kN) sit honestly below it.',
      'The secant one-read: e = 20 mm gives ec/r² = 1.0 EXACT; at P = 1,000 kN, θ = 0.8333333 rad and σ_max = 103.6326214 MPa; θ(P_cr) = π/2 EXACT — the formula\u2019s own limit is Euler\u2019s cliff.',
    ], answer: 'The slenderness census prices the carried column\u2019s two axes at λ = 69.2820323 (strong, intermediate, Johnson 181.0838881 MPa) and 115.4700538 (weak, transition by the strict cap, Euler 148.0440660 MPa legal by the yield-intersect and Johnson 135.1398135 MPa by the practical convention), caps everything at the 6,000 kN crushing load, and reads the secant formula once at 103.6326214 MPa with its π/2 singularity landing exactly on Euler\u2019s load.' },
    { kind: 'para', text: 'Solve on the carried registers; every regime call names its convention; every design read checks the 6,000 kN cap.' },
    { kind: 'exercises', title: 'Seat 9.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'What does the radius of gyration physically measure about a section?', solution: 'The compactness of the area about an axis: r = √(I/A) is the distance at which the whole area would ride to reproduce its own second moment. A bigger r means the area sits farther from the axis — stiffer against buckling per unit of area — which is why λ = Le/r collapses every column of a material onto one stress curve.' },
        { q: 'Why does the critical stress formula σ_cr = π²E/λ² contain no area and no I?', solution: 'Because dividing Euler\u2019s load P_cr = π²EI/Le² by A cancels I/A into r²: σ_cr = π²E/(Le/r)² = π²E/λ². The section\u2019s geometry survives only through the slenderness — one hyperbola prices every column the material can make, which is what makes the regime census portable.' },
        { q: 'The carried column\u2019s weak axis has r_y = 34.6410162 mm. What slenderness does L = 4 m pinned produce?', solution: 'λ = Le/r = 4,000/34.6410162 = 115.4700538. The same section on its strong axis reads λ = 4,000/57.7350269 = 69.2820323 — two slendernesses for one section, and the design must run the census on BOTH (the column fails on the weaker story).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the yield-intersect slenderness for the carried material (E = 200 GPa, σ_y = 250 MPa).', solution: 'λ_y = π√(E/σ_y) = π√(200,000/250) = π√800 = 88.8576588. At this slenderness the Euler stress equals the yield stress exactly — above it Euler reads legal (below yield), below it the elastic claim crosses the material\u2019s line. The practical convention doubles the wall: λ_c = π√(2E/σ_y) = 125.6637061.' },
        { q: 'Price the weak-axis Euler stress read at λ = 115.4700538 and call its regime honestly.', solution: 'σ_cr = π²·200,000/115.4700538² = 148.0440660 MPa — below yield (148.0441 < 250), so the elastic read is legal by the yield-intersect convention. But λ 115.4700538 < λ_c 125.6637061, so the strict 0.5σ_y convention files it in the transition regime, where Johnson reads 135.1398135 MPa. The honest census quotes BOTH with labels — the two conventions disagree by 12.9 MPa, and the design chooses the conservative one.', figures: [{ caption: 'The σcr–λ map with the exercise\u2019s weak-axis read located at λ = 115.4700538: the Euler point 148.0441 on the hyperbola and the Johnson read 135.1398 on the parabola, both conventions quoted.', svg: somQF7() }] },
        { q: 'What is the crushing load of the carried column and why does no end condition escape it?', solution: 'P = σ_y·A = 250 × 24,000 = 6,000 kN EXACT. Crushing is the material\u2019s own verdict — no elastic theory can push a design past the load at which the area yields. The fixed-pair Euler reads of 9.1 (20,142.0498 and 39,478.4176 kN) sail past it and are void; the Johnson reads (4,346.0 and 3,243.4 kN) sit below it and are legal.' },
      ] },
      { level: 'L3', questions: [
        { q: 'At λ = 69.2820323 (the strong axis), which formula governs and what does it read?', solution: 'Johnson: λ is below both transitions, so σ_cr = 250[1 − 69.2820323/251.3274123] = 181.0838881 MPa. Euler\u2019s 411.2335153 MPa is void — it exceeds yield by 64%. The load read: 181.0838881 × 24,000/1000 = 4,346.0 kN, honestly under the 6,000 kN cap.' },
        { q: 'Verify the Johnson/Euler continuity at λ_c = 125.6637061.', solution: 'Johnson at λ_c: 250[1 − 125.6637061/251.3274123] = 250 × 0.5 = 125.0 MPa. Euler at λ_c: π²·200,000/125.6637061² = 125.0 MPa. Both formulas read exactly half-yield at the cap — the parabola hands off to the hyperbola without a seam, which is the continuity certificate the engine pins (C3f).' },
      ] },
      { level: 'L4', questions: [
        { q: 'How long must the WS2 column be (weak axis, pinned) before Euler speaks freely under the strict convention?', solution: 'The Euler-validity length lever is L = λ_c·r_y = 125.6637061 × 34.6410162 = 4,353.1185 mm = 4.3531185 m. The carried 4 m sits 0.35 m short — one design metre away from the clean Euler regime. The strong axis needs λ_c·r_z = 7.2551975 m: the weak axis reaches slenderness sooner because its radius is smaller.' },
        { q: 'The eccentric read: e = 20 mm, P = 1,000 kN on the weak axis. Price σ_max and check the two roads.', solution: 'ec/r² = 20 × 60/34.6410162² = 1.0 EXACT; θ = (L/2)√(P/EI_y) = 2,000 × √(1,000,000/5.76e12) = 0.8333333 rad; sec θ = 1.4871829; σ_max = (1,000,000/24,000)(1 + 1.4871829) = 41.6667 × 2.4871829 = 103.6326214 MPa. The RK4 shooting road integrates EI v″ = −P(v + e) and lands M_max = 29,743.6582632 N·m — the same σ_max. Two roads, one truth.', figures: [{ caption: 'The eccentric column\u2019s amplified deflection and the maximum-moment section where σ_max is read.', svg: somQF5() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'As P → P_cr, where does the secant formula\u2019s θ go, and what does that mean?', solution: 'θ = (L/2)√(P/EI) → (L/2)√(π²EI/L²/EI) = (L/2)(π/L) = π/2 EXACTLY. sec(π/2) diverges, so the predicted σ_max runs away — the secant formula rediscovers Euler\u2019s cliff from the eccentric side: centric or not, the same elastic load ends the story, and the amplification factor is the tax paid on the way there.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize the lesson: why does the design of the carried column need BOTH conventions quoted, and what is the final honest verdict?', solution: 'The weak axis sits BETWEEN the two transitions (88.8576588 < 115.4700538 < 125.6637061), so the two conventions disagree: Euler\u2019s 148.0440660 MPa is legal by the yield-intersect, while the strict practical cap demands the Johnson read 135.1398135 MPa. A design that quotes only one convention is hiding a 12.9 MPa disagreement. The honest verdict: cap the unbraced weak-axis column at the Johnson load 3,243.4 kN (conservative), quote Euler\u2019s 3,553.0576 kN as the elastic read, and remember the 6,000 kN crushing ceiling stands over everything. Slenderness does not replace the census — it tells you which of the census\u2019s answers to believe.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'The radius of gyration r of a section about an axis measures…', options: [
        'the distance from the axis to the section\u2019s centroid',
        'the column\u2019s effective length per unit slenderness',
        'the section\u2019s depth divided by two',
        'the distance at which the whole area would ride to reproduce its own second moment I',
        'the yield strain of the material',
      ], answer: 3, explain: 'r = √(I/A): compress the whole area to one annulus of radius r and the second moment is preserved — option 3. Option 0 is the centroid, a different distance. Option 2 is c, the extreme-fiber distance, which the secant formula uses but the slenderness does not. Option 1 scrambles λ\u2019s own definition. Option 4 belongs to the material, not the geometry.' },
      { q: 'On the carried WS2 column at L = 4 m pinned, the weak-axis slenderness reads…', options: [
        '57.7350269 — a radius borrowed as a ratio',
        '69.2820323 — the strong axis\u2019s read',
        '115.4700538 — 4,000/34.6410162 at engine precision',
        '88.8576588 — the transition slenderness mistaken for the column\u2019s own',
        '125.6637061 — the practical cap itself',
      ], answer: 2, explain: 'λ = Le/r_y = 4,000/34.6410162 = 115.4700538 — option 2. Option 1 is the strong-axis slenderness (r_z = 57.7350269 mm gives 69.2820323). Options 2 and 4 are the two transition slendernesses of the MATERIAL — real numbers, but properties of E and σ_y, not of this column\u2019s geometry. The design compares the column\u2019s λ against them; it must never confuse the two sides of that comparison.' },
      { q: 'A column with λ = 69.2820323 (E 200 GPa, σ_y 250 MPa) should have its critical stress priced by…', options: [
        'the Johnson parabola — λ is below both transitions, Euler\u2019s 411.2335 MPa read is void',
        'the Euler hyperbola — always the first choice',
        'the crushing load alone — the column cannot buckle',
        'the secant formula — every real column is eccentric',
        'Rankine\u2019s formula — the only design-legal one',
      ], answer: 0, explain: 'λ 69.2820323 sits below the yield-intersect 88.8576588 (and below the practical cap 125.6637061), so the intermediate regime\u2019s Johnson parabola governs: 250[1 − 69.2820323/251.3274123] = 181.0838881 MPa. Euler\u2019s 411.2335153 MPa exceeds yield by 64% — option 1 is exactly the jurisdiction error lesson 9.1 ended on. Option 2 overclaims stockiness (this λ is intermediate, not stocky). Option 3 is the eccentricity tool, not the regime tool. Option 4\u2019s family is named in the chapter but its constants are a design-code story, not this census.' },
      { q: 'The crushing load of the carried column (A = 24,000 mm², σ_y = 250 MPa) is…', options: [
        '6,000 kN EXACT — the ceiling no end condition escapes',
        '4,346.0 kN — the strong-axis Johnson load',
        '3,553.0576 kN — the weak-axis Euler load',
        '9,869.6044 kN — the strong-axis Euler load',
        '20,142.0498 kN — the fixed-pinned Euler read',
      ], answer: 0, explain: 'σ_y·A = 250 × 24,000 = 6,000 kN EXACT — option 0, the material\u2019s own verdict. The other options are real census reads (weak-axis Euler, strong-axis Johnson, strong-axis pinned Euler, fixed-pinned Euler) but all of them are BUCKLING stories; the crushing cap is the floor of every regime and the ceiling of every elastic claim — the fixed-pair Euler reads of 9.1 stand far above it and are void precisely there.' },
      { q: 'As P approaches Euler\u2019s P_cr, the secant formula\u2019s angle θ reaches…', options: [
        'π — the formula completes a full wave',
        'π/2 EXACTLY, and sec θ diverges — the formula\u2019s own limit is Euler\u2019s load',
        '0 — the amplification vanishes at the cliff',
        '1 radian, by definition of the eccentricity term',
        'whatever the eccentricity e chooses — the limit is e-dependent',
      ], answer: 1, explain: 'θ = (L/2)√(P/EI); at P = P_cr = π²EI/L² the square root is π/L, so θ = (L/2)(π/L) = π/2 exactly — and sec(π/2) diverges, running the predicted stress off to infinity. Option 1 is the elegant verdict: the eccentric story and the centric story share the same cliff. Option 0 miscounts the wave. Option 2 inverts the growth. Option 4 is wrong precisely because the e-dependence lives in the ec/r² FACTOR, not in θ\u2019s limit — the singularity is Euler\u2019s, not the eccentricity\u2019s.' },
    ] },
  ],
}

/* ==================== seat 9.3 (som903) ==================== */


// seat 9.3 (som903), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground, helper family
// somR (c903, f903), STUDY-NEVER-REPRODUCE absolute.

// ------------------------------------------------------------------
// helper family somR — palette c903, font f903 (seat 9.3 only)
// ------------------------------------------------------------------
const c903 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f903 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somRSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somRTxt = (x: number, y: number, s: string, size = 13, color = c903.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somRLine = (x1: number, y1: number, x2: number, y2: number, color = c903.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somRCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRDot = (x: number, y: number, color = c903.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somRPoly = (pts: [number, number][], color = c903.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somRArrow = (x1: number, y1: number, x2: number, y2: number, color = c903.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somRLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somRBadge = (cx: number, cy: number, label: string): string =>
  somRCirc(cx, cy, 11, c903.panel, c903.ink, 1.5) + somRTxt(cx, cy + 3.5, label, 10.5, c903.ink, 'middle', '700')
const somRPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c903.panel}" stroke="${c903.ink}" stroke-width="1.5"/>` + somRTxt(cx, y + size + 4, s, size, c903.ink, 'middle', '700')
}
const somRHalo = (x: number, y: number, s: string, size = 13, color = c903.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f903}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somRF1..somRF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somRF1 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'ENERGY AS AREA — THE M²/2EI LEDGER ON THE CARRIED SPECIMEN', 11.5, c903.ink))
  const x0 = 90, x2m = 263.3, xc = 350, x4m = 436.7, xd = 610, yb = 150, scale = 4.0
  g.push(somRLine(x0, yb, xd, yb, c903.ink, 2))
  g.push(somRPoly([[x0, yb], [x2m, yb - 12 * scale], [x4m, yb - 12 * scale], [xd, yb]], c903.teal, 2.4))
  g.push(somRHalo(xc, yb - 12 * scale - 8, '12 kN·m plateau', 10.5, c903.teal))
  g.push(somRTxt(x0, yb + 16, '0', 9.5, c903.mid), somRTxt(x2m, yb + 16, '2', 9.5, c903.mid), somRTxt(xc, yb + 16, '3', 9.5, c903.mid), somRTxt(x4m, yb + 16, '4', 9.5, c903.mid), somRTxt(xd, yb + 16, '6 m', 9.5, c903.mid))
  g.push(somRRect(x0, yb - 12 * scale, x2m - x0, 12 * scale, '#05966922', c903.teal, 1))
  g.push(somRRect(x2m, yb - 12 * scale, x4m - x2m, 12 * scale, '#05966922', c903.teal, 1))
  g.push(somRRect(x4m, yb - 12 * scale, xd - x4m, 12 * scale, '#05966922', c903.teal, 1))
  g.push(somRTxt(xc, 40, 'the energy stored is the M²/2EI area under this diagram — every span pays', 11, c903.ink))
  g.push(somRPill(350, 200, 'U = ∫ M²/(2EI) dx = 20P²/(3EI) EXACT', 11.5))
  g.push(somRPill(350, 226, 'at P = 6 kN: U = 15 J EXACT (two roads)', 11))
  g.push(somRTxt(350, 262, 'the squared moment punishes the plateau: the middle two metres carry most of the 15 J', 10.5, c903.mid))
  return somRSvg(700, 278, 'The moment diagram of the carried specimen with the strain-energy area shaded and the 15 joule total', g)
}
const somRF2 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'CASTIGLIANO\u2019S SECOND THEOREM — THE DERIVATIVE OF THE STORED ENERGY', 11.5, c903.ink))
  g.push(somRPill(350, 46, 'δ = ∂U/∂P  (forces)     θ = ∂U/∂M₀  (couples)', 11.5))
  g.push(somRLine(90, 90, 270, 90, c903.sep, 2), somRArrow(180, 60, 180, 84, c903.red, 2.2))
  g.push(somRTxt(168, 52, 'P', 12, c903.red, 'end', '700'))
  g.push(somRPoly([[90, 90], [135, 100], [180, 106], [225, 100], [270, 90]], c903.amber, 2))
  g.push(somRTxt(180, 124, 'the displacement δ at P, in P\u2019s own direction', 10.5, c903.ink))
  g.push(somRTxt(180, 142, '= the rate the stored energy grows with P', 10.5, c903.mid))
  g.push(somRRect(340, 70, 290, 90, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(485, 92, 'why it works: store U(P) = ∫M²/2EI dx', 10.5, c903.ink))
  g.push(somRTxt(485, 112, 'load P by dP → U grows by δ·dP', 10.5, c903.ink))
  g.push(somRTxt(485, 132, '(work = force × displacement) → δ = ∂U/∂P', 10.5, c903.teal, 'middle', '700'))
  g.push(somRRect(90, 170, 520, 34, c903.panel, c903.ink, 1.2))
  g.push(somRTxt(350, 192, 'linear-elastic + small-deflection only — the theorem\u2019s two honest assumptions', 11, c903.ink))
  g.push(somRTxt(350, 226, 'one derivative per load family: forces give displacements, couples give rotations', 10.5, c903.mid))
  return somRSvg(700, 244, 'Castigliano theorem statement: the displacement equals the derivative of the stored strain energy', g)
}
const somRF3 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE DUMMY-LOAD ARTIFICE — PRICING A DISPLACEMENT WHERE NO LOAD ACTS', 11.5, c903.ink))
  const x0 = 90, x2m = 263.3, xc = 350, x4m = 436.7, xd = 610, yb = 120
  g.push(somRLine(x0, yb, xd, yb, c903.ink, 2))
  g.push(somRArrow(x2m, 70, x2m, 94, c903.red, 2.2), somRTxt(x2m + 10, 84, 'P', 11, c903.red, 'start', '700'))
  g.push(somRArrow(x4m, 70, x4m, 94, c903.red, 2.2), somRTxt(x4m + 10, 84, 'P', 11, c903.red, 'start', '700'))
  g.push(somRArrow(xc, 70, xc, 94, c903.green, 2.2, ), somRTxt(xc, 64, 'Q (dummy)', 10.5, c903.green, 'middle', '700'))
  g.push(somRTxt(x0, yb + 16, '0', 9.5, c903.mid), somRTxt(x2m, yb + 16, '2', 9.5, c903.mid), somRTxt(xc, yb + 16, '3', 9.5, c903.mid), somRTxt(x4m, yb + 16, '4', 9.5, c903.mid), somRTxt(xd, yb + 16, '6 m', 9.5, c903.mid))
  g.push(somRRect(90, 160, 520, 66, c903.panel, c903.ink, 1.2, 6))
  g.push(somRTxt(350, 182, '1. apply a dummy Q at the point that interests you (midspan has NO real load)', 10.5, c903.ink))
  g.push(somRTxt(350, 200, '2. solve U(P, Q) symbolically — keep Q alive through the integral', 10.5, c903.ink))
  g.push(somRTxt(350, 218, '3. differentiate ∂U/∂Q, THEN set Q = 0 — the order is the theorem', 10.5, c903.teal, 'middle', '700'))
  g.push(somRTxt(350, 252, 'differentiating AFTER the vanish kills the road: the dummy\u2019s whole job is to survive until the derivative', 10.5, c903.mid))
  return somRSvg(700, 270, 'The dummy load artifice: a fictitious Q at midspan, differentiated before being vanished', g)
}
const somRF4 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE FIFTH-ROAD VERDICT — THREE ANCHORS, ONE ENERGY DERIVATIVE', 12, c903.ink))
  const rows: [string, string, string, string][] = [
    ['load-point δ (x = 2 and 4)', '2.5 mm', 'ch.8 EI v(2) = −40', '#059669'],
    ['midspan δ (x = 3, dummy Q)', '2.875 mm', 'ch.8 EI v(3) = −46', '#d97706'],
    ['end slope θ_A (dummy M₀)', '1.5e-3 rad', 'ch.8 EI v′(0) = −24', '#7c3aed'],
  ]
  let y = 52
  for (const [name, ours, anchor8, col] of rows) {
    g.push(somRRect(90, y, 520, 46, '#ffffff', c903.sep, 1.2, 6))
    g.push(somRTxt(120, y + 20, name, 10.5, c903.ink, 'start'))
    g.push(somRTxt(120, y + 36, 'this lesson, by Castigliano', 9.5, c903.mid, 'start'))
    g.push(somRTxt(430, y + 28, ours, 13, col, 'middle', '700'))
    g.push(somRTxt(600, y + 28, '≈ ' + anchor8, 9.5, c903.mid, 'end'))
    y += 54
  }
  g.push(somRRect(90, 218, 520, 34, c903.panel, c903.teal, 1.5))
  g.push(somRTxt(350, 240, 'ALL EQUAL: the FIFTH independent road lands on the same three truths', 11.5, c903.tealInk, 'middle', '700'))
  g.push(somRTxt(350, 272, 'ch.8 integration, Macaulay, moment-area, superposition — now energy joins the ladder', 10.5, c903.mid))
  return somRSvg(700, 288, 'The fifth road verdict table: three deflection anchors from Castigliano matching chapter eight values', g)
}
const somRF5 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE REGION LADDER — HOW 20P²/(3EI) ASSEMBLES', 12, c903.ink))
  const rows: [string, string, string][] = [
    ['span [0, 2]:  M = P·x', '∫ M² dx = P²·8/3', 'share 8/3'],
    ['span [2, 4]:  M = 2P (plateau)', '∫ M² dx = 8P²', 'share 8'],
    ['span [4, 6]:  M = P·(6−x)', '∫ M² dx = P²·8/3', 'share 8/3'],
  ]
  let y = 48
  for (const [m, integ, share] of rows) {
    g.push(somRRect(90, y, 520, 40, '#ffffff', c903.sep, 1.2, 6))
    g.push(somRTxt(110, y + 17, m, 10.5, c903.ink, 'start'))
    g.push(somRTxt(110, y + 33, integ, 9.5, c903.mid, 'start'))
    g.push(somRTxt(560, y + 25, share + ' P²', 10.5, c903.teal, 'end', '700'))
    y += 48
  }
  g.push(somRPill(350, 212, 'total ∫M² dx = (16/3 + 8) P² = 40P²/3   →   U = 40P²/3 ÷ 2EI = 20P²/(3EI)', 10.5))
  g.push(somRPill(350, 240, 'δ_load = ∂U/∂P = 20P/(3EI) → 2.5 mm at P = 6 kN, EI = 16,000 kN·m²', 10.5))
  g.push(somRTxt(350, 276, 'the plateau pays double: its moment is 2P, its energy contribution 4× per metre — the squared law at work', 10.5, c903.mid))
  return somRSvg(700, 292, 'The region ladder: three span integrals assembling the 20P squared over 3EI closed form', g)
}
const somRF6 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'THE THEOREM\u2019S FAMILY — AXIAL, TRUSS, AND THE INDETERMINATE FORWARD', 11.5, c903.ink))
  g.push(somRRect(70, 44, 180, 96, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(160, 66, 'AXIAL MEMBER', 10.5, c903.teal, 'middle', '700'))
  g.push(somRTxt(160, 88, 'U = P²L/(2AE)', 10.5, c903.ink))
  g.push(somRTxt(160, 108, 'δ = PL/(AE)', 10.5, c903.ink))
  g.push(somRTxt(160, 128, '0.8333333 mm at 1,000 kN', 9.5, c903.mid))
  g.push(somRRect(260, 44, 180, 96, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(350, 66, 'TRUSS MEMBER', 10.5, c903.amber, 'middle', '700'))
  g.push(somRTxt(350, 88, 'U = Σ F²L/(2AE)', 10.5, c903.ink))
  g.push(somRTxt(350, 108, 'δ = Σ (∂F/∂P)·FL/AE', 10.5, c903.ink))
  g.push(somRTxt(350, 128, 'the joints sum the family', 9.5, c903.mid))
  g.push(somRRect(450, 44, 180, 96, '#ffffff', c903.sep, 1.2, 6))
  g.push(somRTxt(540, 66, 'INDETERMINATE', 10.5, c903.orange, 'middle', '700'))
  g.push(somRTxt(540, 88, 'compatibility by energy:', 10.5, c903.ink))
  g.push(somRTxt(540, 108, '∂U/∂R = 0 at a redundant', 10.5, c903.ink))
  g.push(somRTxt(540, 128, 'named — lesson\u2019s forward pointer', 9.5, c903.mid))
  g.push(somRRect(70, 156, 560, 34, c903.panel, c903.ink, 1.2))
  g.push(somRTxt(350, 178, 'the derivative rule is one law across the family: differentiate the stored energy at the load', 10.5, c903.ink))
  g.push(somRTxt(350, 212, 'the limits hold everywhere: linear-elastic material, small deflections, no temperature or pre-strain terms', 10.5, c903.mid))
  g.push(somRTxt(350, 240, 'NPTEL lecs 42-43 carry the indeterminate register — this lesson names the door, the next book opens it', 10.5, c903.mid))
  return somRSvg(700, 258, 'The theorem family: axial, truss and indeterminate uses with the axial 0.8333 millimetre read', g)
}

// ------------------------------------------------------------------
// lesson export (9.3)
// ------------------------------------------------------------------
const somRF7 = (): string => {
  const g: string[] = []
  g.push(somRTxt(350, 20, 'SOL. FIGURE — THE AXIAL ROAD: δ = PL/(AE) AT P = 1,000 kN ON THE WS2 BAR', 10.5, c903.ink))
  g.push(somRRect(60, 88, 16, 64, c903.panel, c903.ink, 1.5))
  g.push(somRRect(76, 104, 440, 32, '#ffffff', c903.ink, 2))
  g.push(somRTxt(296, 96, 'WS2 bar: A = 24,000 mm², L = 4,000 mm, E = 200,000 MPa', 10, c903.mid))
  g.push(somRArrow(516, 120, 588, 120, c903.red, 2.5))
  g.push(somRTxt(574, 106, 'P = 1,000 kN', 10.5, c903.red))
  g.push(somRTxt(296, 152, 'δ = PL/(AE) = 1,000,000 × 4,000/(24,000 × 200,000) = 0.8333333 mm', 10.5, c903.ink))
  g.push(somRTxt(296, 172, 'U = P²L/(2AE) = 416,666.67 N·mm; check δ = 2U/P = 0.8333333 mm — books close', 10, c903.mid))
  g.push(somRLine(76, 190, 516, 190, c903.teal, 2, '6 4'))
  g.push(somRArrow(296, 190, 296, 212, c903.teal, 2))
  g.push(somRTxt(296, 228, 'δ = 0.8333333 mm — drawn at 60× exaggeration; the bar stretches, nothing yields (σ = 41.7 MPa)', 10, c903.ink))
  g.push(somRRect(120, 246, 460, 30, c903.panel, c903.ink, 1.2, 6))
  g.push(somRTxt(350, 266, 'the derivative of the stored energy is the displacement — the theorem\u2019s sanity read', 9.5, c903.ink))
  return somRSvg(700, 288, 'The axial bar with the PL over AE deflection read of 0.8333 millimetres and its energy identity', g)
}
export const lessonSom903: Lesson = {
  id: 'som-castiglianos-theorem',
  number: '9.3',
  title: 'Castigliano\u2019s Theorem',
  concepts: ['strain energy', 'Castigliano\u2019s second theorem', 'dummy load', 'energy methods', 'deflection pricing', 'compatibility', 'region ladder', 'truss family', 'indeterminate forward'],
  objectives: [
    'Store the carried specimen\u2019s bending energy honestly — U = ∫M²/(2EI) dx = 20P²/(3EI) EXACT, 15 J at the working load',
    'State and USE Castigliano\u2019s second theorem δ = ∂U/∂P, with the dummy-load artifice for displacements where no load acts',
    'Land the three ch.8 anchors — 2.5 mm, 2.875 mm, 1.5e-3 rad — by the FIFTH independent road and verify the ladder\u2019s unity',
    'Name the theorem\u2019s family (axial, truss, indeterminate) and its honest limits (linear-elastic, small-deflection)',
  ],
  prerequisites: ['som-indeterminate-superposition'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Energy Road Opens' },
    { kind: 'para', text: 'Four roads have already priced the carried specimen\u2019s deflections: chapter 8 integrated the elastic curve region by region, collapsed it into one Macaulay expression, read the same numbers geometrically by moment-area, and superposed table cases to solve the propped variant. All four ran on FORCES and MOMENTS — equilibrium and integration, the statics engine. This lesson opens the second engine: ENERGY. A loaded body stores work as strain energy, and Castigliano\u2019s insight is that the stored energy\u2019s DERIVATIVE with respect to a force is the displacement at that force, in its own direction. No integration of the elastic curve, no boundary conditions, no continuity ladders — one integral and one derivative. The carried specimen is the proving ground: if the energy road lands on the SAME three anchors the statics roads found, the method earns its place in the toolbox.' },
    { kind: 'para', text: 'Four roads is already a discipline no single derivation can match, so the fifth road arrives with a burden of proof rather than a promise of novelty. Double integration walked the elastic curve region by region with two constants per region; Macaulay collapsed the regions into one bracketed integral and two constants; the moment-area theorems read the answers as areas and centroid walks on the M/EI diagram; superposition summed tabulated standard cases to the same deflections. Each road shares NO arithmetic with the others beyond the beam itself, and all four landed 2.5 mm at the load points, 2.875 mm at midspan and 1.5e-3 rad at support A — the anchors this chapter quotes in kN·m³ as EI v(2) = −40, EI v(3) = −46 and EI v′(0) = −24. Castigliano’s theorem earns its seat by attacking from the side those roads never touch: the SCALAR account of stored strain energy, differentiated with respect to the load itself. If the fifth road lands the same three anchors — and the engine pins that it does, to the last digit — then the specimen’s deflection ledger is certified by five independent arithmetics, and any error in any register would show as a lone dissenter. That is what consistency means in this book: not agreement by accident, but agreement through unshared roads.' },
    { kind: 'para', text: 'The energy itself is honest area. The bending strain energy of a member is U = ∫M²/(2EI) dx — the moment diagram\u2019s ordinate SQUARED, divided by twice the flexural rigidity, integrated along the span. On the carried four-point specimen (L = 6 m, two 6 kN loads at x = 2 and 4, R_A = R_B = 6 kN, EI = 16,000 kN·m²) the moment ladder runs M = Px on [0, 2], the 2P plateau on [2, 4], P(6−x) on [4, 6], and the integral assembles region by region into U = 20P²/(3EI) EXACT. At P = 6 kN that is U = 20 × 36/(3 × 16,000) = 0.015 kN·m = 15 J — fifteen joules of spring in a six-metre beam, and the engine\u2019s midpoint-numerics road lands the same 0.015 to the last digit. Figure F1 shades the area; Figure F5 assembles the ladder.' },
    { kind: 'para', text: 'The sign-free symmetry of M² is worth a deliberate pause, because it explains why the energy road is so robust. Bending strain energy integrates M²/(2EI) over the span, and the SQUARE destroys the hogging-sagging distinction: a sagging kilonewton-metre and a hogging kilonewton-metre store identical energy, because the material is stretched on one face and compressed on the other in both cases — the energy lives in the DISTRESS, not in the direction. The carried specimen’s moment diagram has three regions (6x rising to 12, the 12 plateau, 6(6−x) falling), and all three store positive energy; the plateau, carrying the full 12 kN·m over 2 m, taxes the integral four times as hard per metre as the 6 kN·m ends. Squared moments also explain the scaling law the exercises ride: double the loads and every M doubles, so M² quadruples and U quadruples — energy scales with the SQUARE of the load family, the same quadratic architecture the impact lesson will exploit. The 15 J total at P = 6 kN is small by everyday standards — a fraction of the work of lifting the specimen itself — but it is the bank from which the deflections are paid, and its exact closed form 20P²/(3EI) is the contract every derivative in this lesson honours.' },
    { kind: 'figure', caption: 'Figure F1 — Energy as area: the carried specimen\u2019s M diagram with the M²/2EI shading, the 15 J total, and the plateau\u2019s double tax', svg: somRF1() },
    { kind: 'para', text: 'The work account behind the theorem deserves its Clapeyron sentence, because δ = ∂U/∂P looks like bookkeeping magic until the energy is seen AS work. Load the specimen gradually — each load P growing from zero in step with the deflection it causes — and the external work done is ½ΣP·δ: the ½ because the load averages half its final value while the deflection grows under it, the standard result for a linear-elastic body. At the end of the loading the energy books close: external work in equals strain energy stored, ½ΣP·δ = U. Now grow ONE load, P, by a small dP, holding the others fixed: the stored energy rises by dU, the new load does dP × δ (its displacement already reached, times the increment), and the OTHER loads each do their force times the tiny extra deflection dδ they gain — terms of order dP·dδ that vanish in the limit. Close the books again: dU = δ·dP to first order, and the derivative δ = ∂U/∂P falls out as a work identity, not a trick. The factor-½ story is also why the theorem demands LINEAR elasticity: the books close at ½ΣPδ only when deflections are proportional to loads, and they close in the load’s own direction only when the system is conservative. Both conditions hold on this specimen, and the engine’s 15 J bank prices them.' },
    { kind: 'heading', text: 'The Theorem, Earned' },
    { kind: 'para', text: 'Castigliano\u2019s second theorem states δ = ∂U/∂P: the displacement of a load\u2019s own point of application, in the load\u2019s own direction, is the rate at which the stored energy grows as that load grows. The earn is one line of work accounting. Load the body by P, then add a small increment dP: the extra work the load pair does is δ·dP (the existing displacement times the new force — the body was already there). The energy bookkeeping says that same increment is dU = (∂U/∂P)·dP. Equating the two, δ = ∂U/∂P. The couple form θ = ∂U/∂M₀ follows the same accounting with rotations instead of displacements. Figure F2 draws the statement and its earn. The theorem\u2019s assumptions travel with it: the material linear-elastic, the deflections small enough that superposition holds — the same contract chapter 8\u2019s roads signed.' },
    { kind: 'para', text: 'The proof in one more sentence: U is a quadratic form in the loads — U = ½ΣPᵢδᵢ with each δᵢ itself a linear function of all the loads — and differentiating that quadratic with respect to ONE load collapses the cross terms by symmetry (the flexibility matrix is symmetric: Maxwell’s reciprocity, the deep fact the moment-area chapter already met), leaving exactly the displacement at that load in its own direction. The couple form θ = ∂U/∂M₀ is the same statement one derivative up: a couple’s generalized displacement is a rotation, so differentiating U with respect to an applied couple returns the slope at the couple’s station, in the couple’s own sense. Two discipline rules keep the theorem honest. First, differentiate at the REAL load state: U must contain every load the structure actually carries before any derivative is taken, because ∂U/∂P prices the displacement caused by the WHOLE system, not P’s solo contribution. Second, one derivative per load-family: a force derivative yields a translation, a couple derivative yields a rotation, and mixing them (differentiating a force for a slope) is the classic examination error. The engine’s ladder below — δ_load by the force derivative, θ_A by the couple derivative — rides both rules, and the anchors match ch.8 to the last decimal because the physics underneath is one and the same.' },
    { kind: 'figure', caption: 'Figure F2 — Castigliano\u2019s second theorem: δ = ∂U/∂P for forces, θ = ∂U/∂M₀ for couples, and the one-line work-accounting earn', svg: somRF2() },
    { kind: 'para', text: 'Apply it where a load actually sits: the carried specimen\u2019s two loads are both P (6 kN each), so U = 20P²/(3EI) differentiates to ∂U/∂P = 40P/(3EI) — which is the SUM of the two load-point displacements (the derivative sees both loads at once, because both carry the same P). Symmetry splits the sum: δ_load = 20P/(3EI) = 20 × 6/(3 × 16,000) m = 2.5 mm at EACH load point. That is chapter 8\u2019s anchor exactly — the EI v(2) = −40 kN·m³ of the double-integration ledger, 40/16,000 × 1,000 = 2.5 mm — landed by a road that never touched a boundary condition.' },
    { kind: 'para', text: 'The load-point read lands first because no artifice is needed: both loads are the same P (6 kN each at x = 2 and x = 4), so U = 20P²/(3EI) is a function of one parameter and the derivative is immediate — δ_load = dU/dP = 20P/(3EI) = 20 × 6/(3 × 16,000) kN·m per kN = 2.5 mm at BOTH load points. The symmetry is doing honest work here: the specimen carries equal loads at mirror stations, so the two load points deflect equally, and ONE derivative prices them both. Match against the chapter’s bank: EI v(2) = −40 kN·m³ gives v(2) = −40/16,000 m = −2.5 mm, sagging downward — and the energy road’s 2.5 mm is its magnitude, the sign convention owned by the coordinate choice rather than the theorem. The derivative also hands the scaling law for free: δ_load ∝ P (the 2.5 mm doubles to 5 mm at 12 kN), while U ∝ P² (the 15 J quadruples to 60 J) — the quadratic bank paying a linear displacement, the architecture every exercise below rides. What the read does NOT price is the midspan — no load sits at x = 3, so ∂U/∂P at the existing loads says nothing about v(3); the dummy-load artifice exists precisely for that gap, and it is the next section’s work.' },
    { kind: 'heading', text: 'The Dummy-Load Artifice' },
    { kind: 'para', text: 'The theorem prices displacements where loads ACT; the midspan of this specimen has none. The artifice is elegant: apply a DUMMY force Q at midspan, keep it alive through the whole energy integral, differentiate ∂U/∂Q — and only THEN let Q = 0. The derivative at Q = 0 is the midspan displacement the dummy was standing in for. On the carried specimen the dummy changes the reactions (R_A = P + Q/2) and writes four moment regions, but at Q = 0 the integral collapses cleanly and δ_mid = 23P/(3EI) = 2.875 mm — chapter 8\u2019s deepest sag, EI v(3) = −46, landed again. The ORDER is the law: differentiate first, vanish second — a dummy that dies before the derivative is a dummy that never existed. Figure F3 draws the artifice; the engine\u2019s unit-load integral road reproduces 2.875 to 1e-4.' },
    { kind: 'para', text: 'Write the moment as a superposition and the artifice becomes transparent. With the dummy Q alive at midspan, the reactions are (P + Q/2) at each support and the moment field splits EXACTLY into M(x) = M_P(x) + Q·m_Q(x): M_P the real-load field (6x, 12, 6(6−x)) and m_Q the field of a unit pair at midspan (x/2 on the left half, (6−x)/2 on the right, peak 1.5 at x = 3). The energy is then U(P, Q) = ∫(M_P + Q·m_Q)²/(2EI) dx, a quadratic in Q, and its derivative ∂U/∂Q = ∫(M_P + Q·m_Q)·m_Q/EI dx — the cross term M_P·m_Q carrying the answer. THE CARDINAL RULE: differentiate while Q is alive, THEN let Q vanish; setting Q = 0 first kills the cross term and prices nothing. The vanishing is also physically honest: Q is multiplied by its own displacement δ_Q in the work account, and the work identity holds for ANY Q including zero — so the derivative exists at Q = 0 and prices the displacement where NO load acts. On this specimen the integral collapses to the pinned closed form δ_mid = 23P/(3EI) = 2.875 mm at P = 6 kN — matching EI v(3) = −46 from chapter 8 — and the engine’s second road (a midpoint numeric sum of the same integral) lands identical to 1e-4, the two-roads discipline riding inside the theorem itself.' },
    { kind: 'figure', caption: 'Figure F3 — The dummy-load artifice: the fictitious Q at midspan, kept alive through U(P, Q), differentiated, then vanished', svg: somRF3() },
    { kind: 'para', text: 'The same artifice prices ROTATIONS with a dummy COUPLE. Apply M₀ at the left support A (its unit moment field on this simply supported span is m₁(x) = 1 − x/6 — full at A, zero at B, the couple\u2019s static signature), differentiate, vanish: θ_A = ∂U/∂M₀ = 4P/EI = 1.5e-3 rad — chapter 8\u2019s slope ledger, EI v′(0) = −24 kN·m³, landed in magnitude by the energy road. Three anchors, three derivatives of one 15-joule integral: Figure F4\u2019s verdict table puts the fifth road beside the four statics roads and finds them all equal. That equality is the chapter\u2019s quiet thesis — deflection is ONE truth, and every honest method walks to it by a different door.' },
    { kind: 'para', text: 'The dummy-couple road repeats the artifice one derivative up, and the unit field is the whole work. Apply the dummy couple M₀ at support A; its moment field on this simply supported span is m₁(x) = 1 − x/6 — full unity at A where the couple acts, falling linearly to zero at B where the couple’s moment must vanish (a simply supported end carries no applied moment). The combined field is M(x) = M_P(x) + M₀·m₁(x), the energy is quadratic in M₀, and ∂U/∂M₀ at M₀ = 0 collapses to ∫M_P·m₁/EI dx — the pinned closed form θ_A = 4P/EI = 4 × 6/16,000 = 1.5e-3 rad. Match the bank: EI v′(0) = −24 kN·m³ gives |v′(0)| = 24/16,000 = 1.5e-3, the slope magnitude; the SIGN follows the couple’s sense by the theorem’s construction — the derivative returns the rotation IN the direction the couple would push, which is why the road quotes θ_A positive against the coordinate convention’s negative v′. The symmetry of the method is its beauty: translations and rotations are the same theorem wearing different generalized forces, the dummy is a question asked in the language of loads, and the energy answers in the language of displacements. Three anchors now stand priced by the fifth road, and Figure F4’s ledger lines them up against their chapter-8 twins for the equality verdict.' },
    { kind: 'figure', caption: 'Figure F4 — The fifth-road verdict: 2.5 mm, 2.875 mm and 1.5e-3 rad from Castigliano, equal to the ch.8 anchors they were pinned against', svg: somRF4() },
    { kind: 'para', text: 'What the fifth-road verdict CERTIFIES deserves stating, because three equal numbers across five roads is evidence of a very particular kind. Each road is a different computational path over the same physics: the two integrations differ in their bracket semantics, moment-area never integrates at all, superposition never touches a region boundary, and the energy road never computes a deflected shape — it differentiates a scalar. An error in any register (a moment value, a stiffness, a span) would propagate DIFFERENTLY through the five roads and break the agreement at five different sensitivities; five roads landing 2.5, 2.875 and 1.5e-3 to the last pinned digit therefore certify the registers themselves — the E, the I, the spans, the load positions — not merely the arithmetic. This is the two-roads rule grown to its adult form, and it is the standard this final chapter holds itself to: the buckling census rode two roads (closed form against a finite-difference eigenvalue, 6e-9 apart), the secant read rode two roads (closed form against RK4 shooting, 2e-3 apart), and the energy family of the next lesson will ride its own pairs. The specimen’s deflection ledger is now the most-certified object in the book, and the theorem’s remaining duties — the axial checksum and the family of uses — are sanity rides on a road already proven.' },
    { kind: 'heading', text: 'The Region Ladder and the Family' },
    { kind: 'para', text: 'Figure F5 shows the integral assembling: the two end spans contribute P²·8/3 each to ∫M² dx, the plateau contributes 8P², the total is 40P²/3, and division by 2EI leaves the closed form 20P²/(3EI). The squared moment\u2019s tax is visible in the shares — the plateau carries double the moment and pays quadruple per metre, which is why the middle two metres dominate the 15 joules. The theorem\u2019s family extends the same derivative rule across the shelf: an axial member stores U = P²L/(2AE) and differentiates to the trivial δ = PL/(AE) (0.8333333 mm at 1,000 kN on the WS2 bar — the engine\u2019s C5e read); a truss sums F²L/(2AE) over its members; and an INDETERMINATE structure surrenders its redundant R to the compatibility condition ∂U/∂R = 0 — the energy road\u2019s answer to chapter 8\u2019s superposition, named here as the forward pointer the next mechanics book opens. Figure F6 lays the family out.' },
    { kind: 'para', text: 'The SECOND road to the energy integral deserves its paragraph, because midpoint numerics are the exam’s honest fallback when a closed form stalls. Divide each region into equal strips and evaluate M²/(2EI) at each strip’s midpoint, summing strip-width times ordinate: on the linear regions the square is quadratic and midpoints are exact for quadratics; on the plateau the integrand is constant and exact trivially. The engine runs 4,000 midpoints across the six-metre span and lands the same 20P²/(3EI) to 1e-4 relative — the closed form and the numeric sum agreeing through no shared algebra. The region SHARES the engine quotes are the ladder’s honest arithmetic: the two end spans carry ∫M² dx = P²·8/3 each (the square of the 6x field integrated over two metres, doubled by symmetry) and the plateau carries 8P² (the constant 12² = 144 over 2 m at P = 6 — wait, at general P the plateau is 2P over 2 m, so ∫M² dx = (2P)² × 2 = 8P², and the ends each carry P²·8/3: total 8P² + 16P²/3 = 40P²/3, and U = (40P²/3)/(2EI) = 20P²/(3EI) — the closed form re-derived from the shares, every step algebra you can check by hand in three lines. That is the standard the book holds: no number ships that a reader cannot re-derive from the quoted shares.' },
    { kind: 'figure', caption: 'Figure F5 — The region ladder: three span integrals assembling 20P²/(3EI), the plateau\u2019s quadruple tax, and the derivative\u2019s 2.5 mm read', svg: somRF5() },
    { kind: 'figure', caption: 'Figure F6 — The theorem\u2019s family: axial (0.8333333 mm at 1,000 kN), truss, and the indeterminate forward pointer — one derivative law across all three', svg: somRF6() },
    { kind: 'para', text: 'The axial checksum is the theorem’s simplest ride and the best sanity anchor, because every step is one line. An axial bar of length L, area A, modulus E under force P stores U = P²L/(2AE) — the force-displacement curve is a straight line to δ = PL/(AE), the work is the triangle under it, and the energy is the triangle’s area. Differentiate: δ = dU/dP = PL/(AE), the familiar axial deflection the book has quoted since chapter 3, now earned as a derivative rather than a stiffness formula. On the carried WS2 bar at P = 1,000 kN: δ = 1,000,000 N × 4,000 mm/(24,000 mm² × 200,000 MPa) = 0.8333333 mm, and the bank behind it is U = (1,000,000)² × 4,000/(2 × 24,000 × 200,000) = 416,666.67 N·mm — check the identity δ = 2U/P: 2 × 416,666.67/1,000,000 = 0.8333333, the books closing exactly as Clapeyron demands. The checksum’s value is the cross-road it provides: the stiffness road (chapter 3), the work triangle and the energy derivative are three arithmetics with no shared steps, landing one number — the pattern that certifies this whole chapter. Every energy formula in the family is a stiffness formula wearing a derivative, and the bar’s 0.8333333 mm is the smallest, cleanest proof of it.' },
    { kind: 'para', text: 'The scaling laws fall out of the quadratic architecture and they are the exam’s favourite two-liner. Energy scales as the SQUARE of the load family: the carried specimen’s U = 20P²/(3EI) doubles its loads to 12 kN and quadruples its bank to 60 J — no re-integration, one substitution. Displacements scale LINEARLY: δ_load = 20P/(3EI) doubles to 5 mm at the doubled loads, because differentiation halves the power. The trap the exams set is the reverse temptation — reading U as proportional to P — and the antidote is the architecture sentence: every member energy is a quadratic in its load divided by twice the stiffness, so every energy is a parabola and every displacement its slope. The same laws run the truss family: each member stores F²L/(2AE) in its axial force F, the total is the sum over members, and δ = ∂U/∂P differentiates term by term — members whose force does not depend on P (∂F/∂P = 0) drop out of the derivative, which is the theorem selecting the load path automatically. The scaling read on the bar’s checksum: double the axial load to 2,000 kN and U jumps to 1,666,666.67 N·mm (fourfold) while δ doubles to 1.6666667 mm — the same parabola-and-slope shape at every scale of this chapter.' },
    { kind: 'para', text: 'The honest limits close the theorem’s teaching, because a tool without stated bounds is a trap. The theorem demands LINEAR ELASTICITY: the ½ΣPδ book account and the symmetric flexibility that makes the cross terms collapse both fail if the material yields or the deflections reorder the geometry — no plasticity, no large-deflection paths, no cable slackening. It demands CONSERVATIVITY: temperature loads, pre-strains and follower forces (loads that rotate with the structure — the buckling lesson’s P is one!) carry no potential, and ∂U/∂P prices nothing for them; the column’s own P entered this chapter through the potential-free door and was priced by eigenvalues, not by derivatives. It demands the derivative at the REAL load state with ONE family per derivative, as the rules above pinned. And it prices displacements of LOAD points only without artifice — the dummy-load road exists precisely because the theorem’s reach is the derivative’s reach. Within those walls the theorem is the book’s most economical deflection engine: one integral, one derivative, no region constants. Beyond them the door it opens is the indeterminate use — ∂U/∂R = 0 at a redundant support prices the redundant reaction by stationary energy (the NPTEL register names the method; this lesson names the door and leaves it for the courses ahead) — and the next lesson closes the book with the same scalar energy doing its last and most dramatic work: impact.' },
    { kind: 'para', text: 'The exam archetypes of the energy road are four, and they ride the same closed form every time. The FIRST is the bank itself — integrate M²/(2EI) over the regions (the shares P²·8/3, P²·8/3, 8P² summing to 40P²/3, the half pricing U = 20P²/(3EI), the 15 J read at 6 kN). The SECOND is the load-point derivative — dU/dP = 20P/(3EI), the 2.5 mm pair, with the scaling laws (U ×4 at doubled load, δ ×2) as the cheap follow-up. The THIRD is the dummy road — a displacement where no load sits, priced by differentiate-then-vanish (the midspan 2.875 mm and the slope 1.5e-3 rad on this specimen, both matching their chapter-8 anchors). The FOURTH is the axial checksum — PL/AE with the 0.8333333 mm read and the δ = 2U/P identity as the books-close line. The discipline the exam rewards is the one this lesson preached: differentiate at the REAL load state, one family per derivative, dummies alive until the derivative is taken, linear-elastic assumed and stated. The forward door — ∂U/∂R = 0 at a redundant — is named for the courses ahead, and the closing lesson takes the same scalar energy to its most dramatic application: a falling weight, a stiff bar, and the arithmetic of the crash.' },
    { kind: 'para', text: 'The theorem’s name carries its own lesson in craft. Alberto Castigliano published the derivative principle in 1873-1875 as a young Italian railway engineer, in a thesis the establishment received slowly — and the method survived precisely because it turned deflection problems into bookkeeping: one integral for the bank, one derivative for the withdrawal, no region constants, no boundary conditions beyond the span itself. The exam’s duty to the name is the discipline this lesson has ridden: state the linear-elastic assumption, differentiate at the real load state, keep dummies alive until the derivative lands, and match the result against an independent road when one exists — on this specimen, three ch.8 anchors landed equal, and on every future structure the reader meets, the fifth road is the cheapest independent audit a deflection ledger can buy. The book’s final lesson takes the same bank to its crash arithmetic, where the quadratic architecture is not a convenience but the whole physics.' },
    { kind: 'example', title: 'Worked example — C5: the Castigliano ladder on the carried specimen', steps: [
      'The registers: SS L = 6 m, two loads P = 6 kN at x = 2 and 4, R_A = R_B = P by symmetry, M = Px | 2P | P(6−x) kN·m, EI = 16,000 kN·m².',
      'The energy integral region by region: ∫M² dx over [0,2] gives P²·8/3, over [2,4] gives 8P², over [4,6] gives P²·8/3 — total 40P²/3.',
      'The closed form: U = (40P²/3)/(2EI) = 20P²/(3EI) EXACT; at P = 6 kN, EI = 16,000: U = 720/48,000 = 0.015 kN·m = 15 J.',
      'The two-roads check: midpoint numerics (400,000 steps) integrate the same three regions and land 0.015 kN·m — identical to the closed form at 1e-6.',
      'The load-point read: δ_load = ∂U/∂P = 40P/(3EI) is the SUM of the two equal load-point displacements; symmetry halves it: δ_load = 20P/(3EI) = 2.5 mm — the ch.8 anchor EI v(2) = −40.',
      'The dummy-load midspan: apply Q at x = 3, keep it alive (R_A = P + Q/2, four regions), differentiate ∂U/∂Q, then Q → 0: δ_mid = 23P/(3EI) = 2.875 mm — the ch.8 anchor EI v(3) = −46; the unit-load integral road lands 2.875 to 1e-4.',
      'The dummy-couple slope: apply M₀ at A (unit field 1 − x/6), differentiate ∂U/∂M₀, vanish: θ_A = 4P/EI = 1.5e-3 rad — the ch.8 anchor EI v′(0) = −24; the integral road agrees to 1e-4.',
      'The axial trivial road: on the WS2 bar (A 24,000 mm², L 4 m), δ = PL/(AE) = 1,000,000 × 4,000/(24,000 × 200,000) = 0.8333333 mm at P = 1,000 kN — the theorem\u2019s simplest family member.',
    ], answer: 'U = 20P²/(3EI) = 15 J EXACT at the working load; Castigliano\u2019s derivatives land δ_load = 2.5 mm, δ_mid = 2.875 mm (dummy Q) and θ_A = 1.5e-3 rad (dummy M₀) — all three equal to the ch.8 anchors — with the axial family read 0.8333333 mm at 1,000 kN. The fifth road is fully banked.' },
    { kind: 'para', text: 'Solve on the carried registers (SS L 6 m, P 6 kN at 2/4, EI 16,000 kN·m²); every derivative states which load or dummy it differentiates; every read cross-checks a ch.8 anchor where one exists.' },
    { kind: 'exercises', title: 'Seat 9.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'In one sentence, what does Castigliano\u2019s second theorem price?', solution: 'The displacement at a load\u2019s own point of application, in the load\u2019s own direction, as the derivative of the stored strain energy with respect to that load: δ = ∂U/∂P. Couples price rotations the same way: θ = ∂U/∂M₀.' },
        { q: 'Why does the plateau region pay quadruple the end spans\u2019 energy per metre?', solution: 'Energy rides the SQUARED moment: the plateau\u2019s M = 2P against the end spans\u2019 M = Px means per metre the plateau stores (2P)² = 4P² where an end span stores P²·x²-class terms — the square turns a factor of 2 in moment into a factor of 4 in energy. The 8P² plateau share against 8P²/3+8P²/3 end shares makes the point on the carried specimen.' },
        { q: 'What two assumptions does the theorem inherit from the linear theory?', solution: 'A linear-elastic material (U is a clean quadratic in the loads, so the derivative is meaningful) and small deflections (superposition holds, so the loads\u2019 energy contributions add and the dummy-load artifice is legal). Break either and the energy is no longer a differentiable function of the loads in the way the theorem needs.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute U for the carried specimen at P = 6 kN and verify the two roads.', solution: 'U = 20P²/(3EI) = 20 × 36/(3 × 16,000) = 0.015 kN·m = 15 J. The midpoint-numerics road integrates M²/(2EI) over the three regions (400,000 steps) and lands the same 0.015 — closed form and numerics agree to 1e-6 (the engine\u2019s C5a).' },
        { q: 'If both loads double to P = 12 kN, what happens to U and to δ_load?', solution: 'U ~ P²: quadruples to 4 × 15 = 60 J. δ_load = 20P/(3EI) ~ P: doubles to 5 mm. The energy punishes overload quadratically while the deflection grows linearly — which is exactly why energy methods feel overload so sharply in resilience and impact work (lesson 9.4\u2019s territory).' },
        { q: 'Price the load-point displacement by Castigliano and match it to the ch.8 anchor.', solution: 'δ_load = 20P/(3EI) = 20 × 6/(3 × 16,000) m = 0.0025 m = 2.5 mm at each load point. The derivative sees BOTH loads (∂U/∂P sums their displacements); symmetry splits the sum equally. Chapter 8\u2019s integration ledger reads EI v(2) = −40 kN·m³ → 40/16,000 × 1,000 = 2.5 mm — equal to the last digit.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Why must the dummy Q survive until AFTER the derivative?', solution: 'The theorem\u2019s derivative is defined at the load level: δ_mid = ∂U/∂Q evaluated at Q = 0. If Q is set to zero first, U(P, 0) no longer contains Q and the derivative is identically zero — the midspan displacement was priced by a dummy that was never allowed to do its job. Differentiate while Q is alive, then vanish: the order IS the theorem.' },
        { q: 'Price the midspan displacement by the dummy-load road and state the anchor it matches.', solution: 'With dummy Q at x = 3: R_A = P + Q/2, the moment ladder gains Q-terms in all four regions, and ∂U/∂Q at Q = 0 collapses to the unit-load integral ∫M·m₁/EI dx with m₁ the midspan unit field — giving δ_mid = 23P/(3EI) = 2.875 mm. The ch.8 anchor is EI v(3) = −46 kN·m³ → 46/16,000 × 1,000 = 2.875 mm. The engine\u2019s integral road agrees to 1e-4 (C5c).', figures: [{ caption: 'The dummy-Q superposition sketch: the real loads plus the dashed dummy at midspan, differentiated before vanishing.', svg: somRF3() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the end slope θ_A with a dummy couple and match the ch.8 anchor.', solution: 'A couple M₀ at A writes the unit moment field m₁(x) = 1 − x/6 on the simply supported span (full at A, zero at B). θ_A = ∂U/∂M₀|₀ = ∫M·m₁/EI dx = 4P/EI = 4 × 6/16,000 = 1.5e-3 rad. Chapter 8\u2019s slope ledger reads EI v′(0) = −24 kN·m³ → |−24|/16,000 = 1.5e-3 rad. The engine\u2019s integral road agrees to 1e-4 (C5d); the sign follows the dummy\u2019s orientation convention, pinned consistent with ch.8\u2019s negative v′(0).' },
        { q: 'Price the axial bar\u2019s deflection at P = 1,000 kN on the WS2 section and name the family law.', solution: 'U_axial = P²L/(2AE) differentiates to δ = PL/(AE) = 1,000,000 × 4,000/(24,000 × 200,000) = 0.8333333 mm. The family law: EVERY member\u2019s deflection is its stored energy differentiated at the load — axial P²L/(2AE), bending ∫M²/(2EI), torsion T²L/(2GJ) named in 9.4\u2019s family.', figures: [{ caption: 'The axial road on the WS2 bar: P = 1,000 kN, the PL/AE deflection 0.8333333 mm drawn at 60\u00d7 exaggeration, and the energy identity δ = 2U/P closing the books.', svg: somRF7() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'An indeterminate propped cantilever carries the same two loads as the carried specimen. State the energy road to the redundant R.', solution: 'Treat the prop reaction R as a load: U(P, R) = ∫M²/(2EI) dx with M written in terms of both. The support\u2019s compatibility (zero deflection there) is Castigliano\u2019s condition ∂U/∂R = 0 — one derivative replaces ch.8\u2019s whole compatibility ledger. The engine of ch.8\u2019s DF8 (R_B = 4 kN EXACT) is recovered by energy: the derivative condition IS the compatibility equation, squared moments and all.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Synthesize: what does the fifth road add to the shelf\u2019s craft that the four statics roads did not?', solution: 'A road that skips the elastic curve entirely: no boundary conditions, no continuity ladders, no table lookups — one quadratic integral and one derivative. It prices displacements where no load acts (the dummy artifice), rotations (the dummy couple), and hands indeterminate structures their compatibility for free (∂U/∂R = 0). Its cost: the full symbolic U(P) must be carried alive, and it inherits the linear theory\u2019s assumptions. On the carried specimen it landed all three ch.8 anchors exactly — 2.5 mm, 2.875 mm, 1.5e-3 rad — proving the toolbox\u2019s unity: deflection is one truth, and energy is the shortest honest path to it when the load points are few.' },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'Castigliano\u2019s second theorem prices…', options: [
        'the rotation at every support of any loaded beam',
        'the stress at the outer fiber of the critical section',
        'the strain energy stored at midspan of the beam',
        'the displacement at a load\u2019s point of application, in the load\u2019s own direction, as ∂U/∂P',
        'the buckling load of any slender member',
      ], answer: 3, explain: 'δ = ∂U/∂P: the derivative of the STORED ENERGY with respect to a force is that force-point\u2019s displacement in the force\u2019s direction — option 3. Option 2 borrows the couple form (θ = ∂U/∂M₀) for the wrong quantity. Option 0 overgeneralizes: rotations need a dummy couple at the station, and supports are just one possible station. Options 3 and 4 are other chapters\u2019 currencies — stress is the flexure ladder\u2019s, buckling is 9.1\u2019s.' },
      { q: 'On the carried specimen, the strain energy at P = 6 kN reads…', options: [
        '0 J — no work is stored in a statically determinate beam',
        '5 J — the plateau\u2019s share alone, mistaken for the total',
        '30 J — the squaring forgotten in the assembly',
        '1.5 J — a unit slip in the kN·m³ trail',
        '15 J EXACT — U = 20P²/(3EI), two roads agree',
      ], answer: 4, explain: 'U = 20 × 36/(3 × 16,000) = 0.015 kN·m = 15 J EXACT, and the midpoint-numerics road lands the same number to 1e-6 — option 4 with its two-road certificate. Option 1 is a real share (the plateau contributes 8P²/2EI of the 40P²/3 total) but not the sum. Option 2 doubles it. Option 3 slips the kN·m³ → J chain by ten. Option 0 denies the spring the beam provably is — the 2.5 mm sag IS stored work.' },
      { q: 'The dummy-load artifice is needed because…', options: [
        'the theorem only works on simply supported beams',
        'the theorem prices displacements at load points, and a dummy stands in where no real load acts',
        'dummy loads make the energy integral converge faster',
        'real loads must be removed before any derivative is taken',
        'the energy must always be zero at the dummy\u2019s station',
      ], answer: 1, explain: 'δ = ∂U/∂P differentiates AT a load — midspan of the carried specimen has no load, so a fictitious Q is applied, carried alive through U(P, Q), differentiated, THEN vanished: option 1. Option 2 invents a convergence story. Option 3 inverts the order — removing the real load destroys the problem. Option 4 invents a boundary condition the energy never had. The whole craft is the ORDER: differentiate first, vanish second.' },
      { q: 'The midspan deflection of the carried specimen by the dummy-Q road is…', options: [
        '2.875 mm — 23P/(3EI), matching ch.8\u2019s EI v(3) = −46',
        '2.5 mm — the load-point value borrowed for midspan',
        '5.0 mm — the sum of the two load-point reads',
        '1.4375 mm — the quarter-point value of ch.8\u2019s ledger',
        '2.0 mm — the plateau moment misread as a deflection',
      ], answer: 0, explain: 'δ_mid = ∂U/∂Q|_(Q→0) = 23P/(3EI) = 23 × 6/48,000 m = 2.875 mm — option 0, equal to chapter 8\u2019s anchor 46/16,000 × 1,000 and to the engine\u2019s integral road to 1e-4. Option 1 is the load-point deflection — the dummy exists precisely because midspan is NOT a load point. Option 2 is ∂U/∂P\u2019s SUM (both load points), never halved by symmetry. Option 3 is the quarter-point sag — a real ch.8 number for the wrong station. Option 4 confuses a moment with a displacement.' },
      { q: 'The axial member\u2019s Castigliano read on the WS2 bar at P = 1,000 kN is…', options: [
        '0.8333333 mm — PL/(AE) at engine precision',
        '8.3333333 mm — a factor-ten unit slip',
        '0.0833333 mm — the bar\u2019s strain misapplied',
        '2.5 mm — the beam\u2019s load-point value reused',
        '0 — axial members store no energy',
      ], answer: 0, explain: 'δ = PL/(AE) = 1,000,000 N × 4,000 mm/(24,000 mm² × 200,000 N/mm²) = 0.8333333 mm — option 0, the engine\u2019s C5e read. Option 1 is exactly ten times it — the classic mm/m slip the shelf\u2019s unit-chain law guards against. Option 3 borrows a beam answer for a bar. Option 4 denies U = P²L/(2AE) — the axial member is the family\u2019s simplest spring, and 9.4\u2019s impact ladder rides it.' },
    ] },
  ],
}

/* ==================== seat 9.4 (som904) ==================== */


// seat 9.4 (som904), ENG RUN 33 orchestrator-write STAGED PARTIAL (the
// degraded-gateway ladder: two waves died empty; the orchestrator staged the
// skeleton + figures + core blocks — the next fire's seat ENRICHES the prose
// to the 6,000-word floor). Every number rides pin_check_sm9.py 43/43 GREEN
// at engine truth exactly, SOURCE_LOG eng-sm-ch09-ground, helper family
// somS (c904, f904), STUDY-NEVER-REPRODUCE absolute. THIS LESSON CLOSES THE
// BOOK: its assembly flips the som STATUS to 'complete' (RUN 34 close chain).

// ------------------------------------------------------------------
// helper family somS — palette c904, font f904 (seat 9.4 only)
// ------------------------------------------------------------------
const c904 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f904 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const somSSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somSTxt = (x: number, y: number, s: string, size = 13, color = c904.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f904}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somSLine = (x1: number, y1: number, x2: number, y2: number, color = c904.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somSCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSDot = (x: number, y: number, color = c904.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somSPoly = (pts: [number, number][], color = c904.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somSArrow = (x1: number, y1: number, x2: number, y2: number, color = c904.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somSLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const somSBadge = (cx: number, cy: number, label: string): string =>
  somSCirc(cx, cy, 11, c904.panel, c904.ink, 1.5) + somSTxt(cx, cy + 3.5, label, 10.5, c904.ink, 'middle', '700')
const somSPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c904.panel}" stroke="${c904.ink}" stroke-width="1.5"/>` + somSTxt(cx, y + size + 4, s, size, c904.ink, 'middle', '700')
}
const somSHalo = (x: number, y: number, s: string, size = 13, color = c904.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f904}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// six body figures somSF1..somSF6 (compact staged decks; enrichable)
// ------------------------------------------------------------------
const somSF1 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE ENERGY FAMILY — AXIAL, BENDING, SHEAR, AND THE HONEST SHEAR READ', 11.5, c904.ink))
  g.push(somSRect(60, 44, 190, 120, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(155, 66, 'AXIAL', 10.5, c904.teal, 'middle', '700'))
  g.push(somSLine(85, 90, 225, 90, c904.sep, 2), somSArrow(100, 76, 100, 90, c904.teal, 2), somSArrow(210, 76, 210, 90, c904.teal, 2))
  g.push(somSTxt(155, 112, 'U = P²L/(2AE)', 10.5, c904.ink))
  g.push(somSTxt(155, 130, '2.4 kJ at σ = 100 MPa', 10.5, c904.teal, 'middle', '700'))
  g.push(somSRect(255, 44, 190, 120, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(350, 66, 'BENDING', 10.5, c904.amber, 'middle', '700'))
  g.push(somSPoly([[275, 100], [310, 82], [350, 78], [390, 82], [425, 100]], c904.amber, 2))
  g.push(somSTxt(350, 124, 'U = ∫M²/(2EI) dx', 10.5, c904.ink))
  g.push(somSTxt(350, 142, '15 J at P = 6 kN', 10.5, c904.amber, 'middle', '700'))
  g.push(somSRect(450, 44, 190, 120, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(545, 66, 'SHEAR', 10.5, c904.orange, 'middle', '700'))
  g.push(somSRect(490, 86, 110, 22, c904.panel, c904.orange, 1.5), somSArrow(505, 80, 505, 94, c904.orange, 1.8), somSArrow(585, 80, 585, 94, c904.orange, 1.8))
  g.push(somSTxt(545, 124, 'U_s = f_s∫V²/(2GA) dx', 10.5, c904.ink))
  g.push(somSTxt(545, 142, '0.0468 J = 0.312% of bending', 10.5, c904.orange, 'middle', '700'))
  g.push(somSRect(60, 176, 580, 34, c904.panel, c904.ink, 1.2))
  g.push(somSTxt(350, 198, 'f_s = 6/5 for the rectangle; the shear share is honest AND negligible in slender members', 11, c904.ink))
  g.push(somSTxt(350, 230, 'torsion joins the family by the same law: U_t = T²L/(2GJ) — named, the ch.4 register\u2019s G', 10.5, c904.mid))
  return somSSvg(700, 246, 'The energy family: axial 2.4 kJ, bending 15 J, shear 0.0468 J with the negligible share verdict', g)
}
const somSF2 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'RESILIENCE — THE ENERGY THE ELASTIC SPRING CAN BANK', 12, c904.ink))
  const x0 = 110, y0 = 190, w = 220, h = 120
  g.push(somSLine(x0, y0, x0 + w + 60, y0, c904.ink, 2), somSLine(x0, y0, x0, y0 - h, c904.ink, 2))
  g.push(somSPoly([[x0, y0], [x0 + w * 0.62, y0 - h], [x0 + w * 0.62, y0], [x0, y0]], c904.teal, 2.2))
  g.push(somSPoly([[x0 + w * 0.62, y0 - h], [x0 + w, y0 - h * 0.8], [x0 + w * 1.15, y0 - h * 0.5]], c904.red, 2.2))
  g.push(somSHalo(x0 + w * 0.62, y0 - h - 10, 'σy = 250 MPa', 10.5, c904.red, 'middle'))
  g.push(somSHalo(x0 + w * 0.3, y0 - 34, 'u_r triangle', 10, c904.teal, 'middle', '700'))
  g.push(somSHalo(x0 + w * 0.85, y0 - h * 0.65, 'toughness =', 10, c904.mid, 'start'))
  g.push(somSHalo(x0 + w * 0.85, y0 - h * 0.5, 'the whole diagram', 10, c904.mid, 'start'))
  g.push(somSTxt(330, 180, 'ε', 11, c904.ink, 'middle'))
  g.push(somSPill(220, 226, 'u_r = σy²/(2E) = 0.15625 N/mm² EXACT', 11))
  g.push(somSPill(500, 130, 'yield bank of the WS2 bar:', 10.5))
  g.push(somSPill(500, 158, 'u_r × V = 15 kJ EXACT (V = 9.6e7 mm³)', 11))
  g.push(somSTxt(350, 262, 'the elastic spring\u2019s whole account: fifteen kilojoules before the first permanent deformation', 10.5, c904.mid))
  return somSSvg(700, 280, 'The stress strain diagram with the resilience triangle shaded and the 15 kilojoule yield bank of the bar', g)
}
const somSF3 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE IMPACT ANATOMY — A WEIGHT, A HEIGHT, AN AMPLIFIED BAR', 12, c904.ink))
  g.push(somSLine(150, 60, 210, 60, c904.sep, 2), somSTxt(180, 52, 'W = 10 kN at h = 50 mm', 10.5, c904.red, 'middle', '700'))
  g.push(somSArrow(180, 66, 180, 148, c904.red, 2.2))
  g.push(somSTxt(196, 110, 'h', 11, c904.red, 'start', '700'))
  g.push(somSRect(160, 152, 40, 100, c904.panel, c904.ink, 2))
  g.push(somSLine(150, 262, 230, 262, c904.ink, 2.5))
  g.push(somSHalo(232, 200, 'δst = 0.0083333 mm', 10, c904.teal, 'start'))
  g.push(somSHalo(220, 216, 'δmax = 0.9212423 mm', 10, c904.red, 'start'))
  g.push(somSHalo(226, 232, '(×110.5490758)', 10, c904.red, 'start'))
  g.push(somSTxt(180, 284, 'the WS2 bar: A 24,000 mm², L 4 m', 10, c904.mid))
  g.push(somSRect(330, 60, 300, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(480, 84, 'IF = 1 + √(1 + 2h/δst)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(480, 108, '2h/δst = 100/0.0083333 = 12,000 EXACT', 10, c904.mid))
  g.push(somSTxt(480, 128, 'IF = 1 + √12,001 = 110.5490758', 11, c904.teal, 'middle', '700'))
  g.push(somSTxt(480, 150, 'σmax = IF·σst = 46.0621149 MPa', 11, c904.red, 'middle', '700'))
  g.push(somSTxt(480, 172, 'σst = 0.4166667 MPa static', 10, c904.mid))
  g.push(somSRect(330, 200, 300, 44, c904.panel, c904.ink, 1.2))
  g.push(somSTxt(480, 220, 'the SAME bar that carried 2.4 kJ gently at 100 MPa', 10, c904.ink))
  g.push(somSTxt(480, 238, 'takes a 46 MPa punch from a 10 kN drop — stiffness decides', 10, c904.mid))
  return somSSvg(700, 296, 'The impact anatomy: weight drop height and the amplified bar with the impact factor 110.55', g)
}
const somSF4 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE IF CURVE — WHERE h SITS ON THE AMPLIFICATION LADDER', 12, c904.ink))
  const x0 = 120, y0 = 200, w = 460, h = 110
  g.push(somSLine(x0, y0, x0 + w, y0, c904.ink, 2), somSLine(x0, y0, x0, y0 - h - 16, c904.ink, 2))
  const pts: [number, number][] = []
  for (let k = 0; k <= 200; k += 2) {
    const IFv = 1 + Math.sqrt(1 + k)
    const px = x0 + k / 200 * w
    const py = y0 - Math.min(IFv, 115) / 115 * h
    pts.push([px, py])
  }
  g.push(somSPoly(pts, c904.teal, 2.4))
  g.push(somSTxt(x0 + w / 2, y0 + 20, '2h/δst', 10.5, c904.ink))
  g.push(somSHalo(x0 - 14, y0 - h - 6, 'IF', 11, c904.ink, 'middle'))
  const mk = (k: number, label: string, col: string) => {
    const IFv = 1 + Math.sqrt(1 + k)
    const px = x0 + k / 200 * w, py = y0 - IFv / 115 * h
    g.push(somSDot(px, py, col, 5))
    g.push(somSHalo(px + 8, py - 6, label, 10, col, 'start'))
  }
  mk(0, 'h = 0: IF = 2 EXACT (sudden)', c904.amber)
  mk(120, 'h = 0.5 mm: IF = 12 EXACT', c904.orange)
  {
    const px = x0 + 199 / 200 * w, py = y0 - (1 + Math.sqrt(1 + 199)) / 115 * h
    g.push(somSDot(px, py, c904.red, 5))
    g.push(somSHalo(690, 170, 'h = 50 mm: IF = 110.5490758', 10, c904.red, 'end'))
  }
  g.push(somSTxt(350, 240, 'the square root flattens the cliff: doubling the height never doubles the factor', 10.5, c904.mid))
  g.push(somSTxt(350, 264, 'the two EXACT reads (2 and 12) are the curve\u2019s honest anchors — the engine pins both', 10.5, c904.mid))
  return somSSvg(700, 282, 'The impact factor curve with the three marked reads: sudden 2, quasi-sudden 12 and the 50 mm drop 110.55', g)
}
const somSF5 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE ENERGY IDENTITY — THE IMPACT\u2019S OWN CONSERVATION CHECK', 12, c904.ink))
  g.push(somSRect(80, 50, 240, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(200, 74, 'THE LEFT BOOK', 10.5, c904.teal, 'middle', '700'))
  g.push(somSTxt(200, 98, 'W·(h + δmax)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(200, 118, 'the potential the weight actually', 10, c904.mid))
  g.push(somSTxt(200, 136, 'spends through the FULL deflection', 10, c904.mid))
  g.push(somSTxt(200, 162, '= 509,212.42298 N·mm', 11, c904.teal, 'middle', '700'))
  g.push(somSRect(380, 50, 240, 130, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(500, 74, 'THE RIGHT BOOK', 10.5, c904.amber, 'middle', '700'))
  g.push(somSTxt(500, 98, 'σmax²·V/(2E)', 11.5, c904.ink, 'middle', '700'))
  g.push(somSTxt(500, 118, 'the strain energy the bar stores', 10, c904.mid))
  g.push(somSTxt(500, 136, 'at its amplified peak stress', 10, c904.mid))
  g.push(somSTxt(500, 162, '= 509,212.42298 N·mm', 11, c904.amber, 'middle', '700'))
  g.push(somSRect(80, 196, 540, 34, c904.panel, c904.teal, 1.5))
  g.push(somSTxt(350, 218, 'IDENTICAL TO THE LAST DIGIT — the IF ladder and the energy ledger are one story', 11, c904.tealInk, 'middle', '700'))
  g.push(somSTxt(350, 252, 'this is the check every impact computation owes: the two books must balance or the IF is fiction', 10.5, c904.mid))
  return somSSvg(700, 268, 'The energy identity: the potential book and the strain energy book both at 509212.4 N mm', g)
}
const somSF6 = (): string => {
  const g: string[] = []
  g.push(somSTxt(350, 20, 'THE BOOK CLOSES — THE STIFFNESS TENSION AND THE ENERGY MAP', 12, c904.ink))
  g.push(somSRect(70, 44, 270, 110, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(205, 66, 'THE STIFFNESS TENSION', 10.5, c904.red, 'middle', '700'))
  g.push(somSTxt(205, 88, 'stiffer bar → smaller δst', 10.5, c904.ink))
  g.push(somSTxt(205, 106, '→ bigger IF per drop', 10.5, c904.ink))
  g.push(somSTxt(205, 128, 'but σst smaller — σmax = IF·σst', 10.5, c904.ink))
  g.push(somSTxt(205, 146, 'the honest verdict: flexibility cushions, stiffness amplifies', 9.5, c904.mid))
  g.push(somSRect(360, 44, 270, 110, '#ffffff', c904.sep, 1.2, 6))
  g.push(somSTxt(495, 66, 'THE CHAPTER\u2019S ENERGY MAP', 10.5, c904.teal, 'middle', '700'))
  g.push(somSTxt(495, 88, '9.3: U = ∫M²/2EI — one beam', 10.5, c904.ink))
  g.push(somSTxt(495, 106, '9.4: the member family + impact', 10.5, c904.ink))
  g.push(somSTxt(495, 124, 'one derivative law, one conservation law', 10.5, c904.ink))
  g.push(somSTxt(495, 146, 'and the book\u2019s story closes on energy', 9.5, c904.mid))
  g.push(somSRect(70, 168, 560, 40, c904.panel, c904.teal, 1.5))
  g.push(somSTxt(350, 190, 'STRENGTH OF MATERIALS — COMPLETE: nine chapters, from the first stress element to the falling weight', 11, c904.tealInk, 'middle', '700'))
  g.push(somSTxt(350, 228, 'the shelf\u2019s second book ends where its energy story began: every load is a spring\u2019s account', 10.5, c904.mid))
  return somSSvg(700, 244, 'The book closing deck: the stiffness tension, the chapter energy map and the completion strip', g)
}

// ------------------------------------------------------------------
// lesson export (9.4)
// ------------------------------------------------------------------
export const lessonSom904: Lesson = {
  id: 'som-strain-energy-and-impact-loading',
  number: '9.4',
  title: 'Strain Energy and Impact Loading',
  concepts: ['strain energy', 'axial member energy', 'bending energy', 'shear energy', 'modulus of resilience', 'impact factor', 'sudden loading', 'energy conservation', 'book close'],
  objectives: [
    'Assemble the member energy family — axial P²L/(2AE), bending ∫M²/(2EI), shear f_s∫V²/(2GA) — with the honest 0.312% shear verdict',
    'Bank the elastic spring\u2019s account: u_r = σy²/(2E) = 0.15625 N/mm² and the WS2 bar\u2019s 15 kJ yield bank',
    'Price impact loading end to end: δst, the IF ladder, σmax = 46.0621149 MPa, and the conservation identity that certifies it',
    'Close the book\u2019s energy story — the stiffness tension, the family map, and the nine-chapter arc\u2019s verdict',
  ],
  prerequisites: ['som-castiglianos-theorem'],
  sources: ['beer-mechanics-of-materials', 'gere-goodno-mechanics-of-materials', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The Member Family\u2019s Energy' },
    { kind: 'para', text: 'Lesson 9.3 opened the energy engine on one beam; this closing lesson runs it across the whole member family. An AXIAL member stores U = P²L/(2AE) — on the carried WS2 bar (A = 24,000 mm², L = 4 m) that is 2.4 kJ at a gentle σ = 100 MPa (P = 2,400 kN). A BENDING member stores U = ∫M²/(2EI) dx — 9.3\u2019s own integral, 15 J on the carried specimen at P = 6 kN. A SHEAR-loaded member stores U_s = f_s·∫V²/(2GA) dx with the rectangle\u2019s shape factor f_s = 6/5 — and on the carried specimen that computes to 4.68e-5 kN·m = 0.0468 J, which is 0.312% of the bending energy. That last number is the honest verdict the figure leads with: shear energy in slender members is real, correct, and negligible — quoted, labeled, and then set aside by its own arithmetic. Figure F1 lays the family out; torsion joins by the same law (U_t = T²L/(2GJ), named with chapter 4\u2019s G register and left unpriced).' },
    { kind: 'para', text: 'Walk the three priced members once and the family’s arithmetic is one page. The AXIAL bar under 2,400 kN at 100 MPa stores U = P²L/(2AE) = 2.4 kJ on the carried WS2 bar — the biggest bank in the family at the book’s standard stress, because the whole cross-section works uniformly. The BENDING beam at the 6 kN service loads stores 15 J — three hundred times less, because only the outer fibres near yield-stress levels do the carrying while the neutral axis idles: bending is a structurally expensive way to store energy, which is why shafts and columns and bars out-store beams of the same volume. The SHEAR term is the honest afterthought: U_s = f_s·∫V²/(2GA) dx with the rectangle’s form factor f_s = 6/5 prices the shear distortion the Euler-Bernoulli theory ignored, and on the carried specimen it reads 0.0468 J — 0.312% of the bending energy, negligible in a slender beam and said so honestly. The percentages are the design sentence: in slender members the bending term IS the story (99.69% here), and the shear term joins only when spans shorten and sections deepen. Every family number is engine-pinned — 2.4 kJ, 15 J, 0.0468 J, 0.312% — and the exercises ride them all, because the impact ladder that closes the lesson needs the family’s arithmetic at exact precision to certify its energy books.' },
    { kind: 'para', text: 'The family shares one architecture worth naming before any impact arrives: every member energy is a QUADRATIC in its load, divided by twice the member\u2019s stiffness currency (AE, EI, GA). That shape is what makes Castigliano\u2019s derivative a deflection (the quadratic differentiates to linear) and what makes the impact ladder of the second half of this lesson a clean energy balance. The member is a spring; the energy is the spring\u2019s account; everything in this lesson is reading that account under two very different deposit schedules — the gentle static load and the falling weight.' },
    { kind: 'para', text: 'Torsion completes the family with the ch.4 register, and the shared architecture is worth naming before the impact arrives. A circular shaft under torque T stores U_t = T²L/(2GJ) — J the polar second moment the torsion chapter priced (πd⁴/32 for a solid shaft), G = 76,923.0769 MPa the shear modulus the elastic-constants chapter derived from E and ν (200,000/(2 × 1.3) = 76,923.0769, the carried number to its last decimal). The family’s ONE architecture: every member energy is a QUADRATIC in its load divided by TWICE the member’s stiffness — axial P²/2(AE/L), torsion T²/2(GJ/L), bending the integral M²/2(EI) because the beam’s stiffness is distributed along its span. The architecture hands the whole family its derivative rule (Castigliano’s, last lesson), its scaling law (energy quadratic, displacement linear), and its work identity (U = ½ × load × displacement) — one sentence each, no new machinery. It also hands the impact lesson its engine: a dropped weight trades its potential energy INTO that quadratic bank, and the peak force and stress are read off the parabola where the energy lands. The book’s last technical chapter is thus the family’s payoff chapter: nine chapters of registers and stiffnesses become one quadratic sentence, and the sentence prices the crash.' },
    { kind: 'figure', caption: 'Figure F1 — The energy family: axial 2.4 kJ, bending 15 J, shear 0.0468 J = 0.312% — the honest negligible verdict, and torsion named', svg: somSF1() },
    { kind: 'para', text: 'The form factor deserves its honesty paragraph, because f_s = 6/5 is not a decoration — it is the Timoshenko correction the slender-beam theory owed. The Euler-Bernoulli beam bends without shear distortion; real sections ALSO shear, the cross-sections tilting into S-curves the elementary theory forbids, and the energy of that distortion is priced by f_s·∫V²/(2GA) with the factor depending on the section’s shape: 6/5 for the solid rectangle (the carried WS2), higher for flanged sections, approaching 1 for thin-tube webs. On the six-metre specimen the correction is 0.312% — genuine but negligible, and the lesson says so in those words rather than quietly dropping it. The honesty matters at the boundaries: a DEEP beam (span comparable to depth) drives the shear share up through the V² term and the short lever arm of bending, and at some geometry the 0.312% becomes 30% — the theory’s own arithmetic telling you when to stop trusting it. The same duty ran through the whole book: the small-slope reduction in the deflection chapters, the thin-wall assumption in the pressure-vessel register, the elastic jurisdiction in this chapter’s columns — every formula carries its domain, and the family figure’s honest 0.312% is the domain discipline’s last and smallest exhibit. Slender members: shear joins the ledger, nods, and sits down.' },
    { kind: 'heading', text: 'Resilience — the Spring\u2019s Bank' },
    { kind: 'para', text: 'How much energy can the elastic story hold before the material yields? The modulus of resilience answers per unit volume: u_r = σ_y²/(2E) — the triangular area under the stress-strain line up to yield. For the carried material (σ_y = 250 MPa, E = 200 GPa) it reads u_r = 250²/(2 × 200,000) = 0.15625 N/mm² EXACT. Multiply by the WS2 bar\u2019s volume (24,000 mm² × 4,000 mm = 9.6e7 mm³) and the bar\u2019s whole yield bank is 15 kJ EXACT — the same fifteen that 9.3\u2019s beam stored in joules, here in kilojoules for the whole bar at its yield point. Beyond the triangle lies TOUGHNESS — the area under the whole stress-strain diagram through fracture — named honestly as the material\u2019s story (the Materials Science shelf\u2019s territory), not this book\u2019s. Figure F2 draws the triangle and the bank.' },
    { kind: 'para', text: 'The modulus of resilience is the material’s own spring rating, and its anatomy is a triangle. Per unit volume, the elastic energy at the yield point is u_r = σ_y²/(2E) — the area of the stress-strain triangle from 0 to σ_y at slope E — and on the carried steel it reads 0.15625 N/mm²: 250²/(2 × 200,000), an EXACT pinned read. Multiply by the WS2 bar’s volume V = 24,000 × 4,000 = 9.6e7 mm³ and the bar’s total elastic bank at yield is 15 kJ — the yield-strain-energy capacity the whole bar holds before its first fibre yields. Two design readings fall out. The material’s: u_r rewards LOW modulus and HIGH yield — spring steels, rubber, composites — which is why a spring’s material is chosen for resilience, not for stiffness. The member’s: the bank scales with VOLUME at fixed material, so a bigger bar banks more energy but also STIFFENS (bigger A raises AE, shrinking δ_st) — the tension the impact ladder will price honestly, where more area means less deflection means HARDER landings at the same drop. The 15 kJ figure also calibrates the lesson’s impact case: the dropped weight in this lesson’s ledger delivers 509,212.42298 N·mm ≈ 0.51 kJ on landing — about 3.4% of the bar’s total yield bank, which is WHY the impact read stays elastic and the certificate below can close its books without a yield caveat.' },
    { kind: 'figure', caption: 'Figure F2 — Resilience: the u_r triangle at 0.15625 N/mm², the WS2 bar\u2019s 15 kJ yield bank, and toughness named beyond yield', svg: somSF2() },
    { kind: 'para', text: 'Toughness is resilience’s overripe sibling and the boundary of this book’s elastic world, worth naming honestly at the exact place the triangle ends. Resilience prices the triangle UNDER the elastic line — every joule recoverable, the spring returns it all on unloading. Toughness prices the WHOLE area under the stress-strain curve to fracture — the yield plateau, the strain-hardening climb, the necking fall — and it is the property that absorbs crashes past the elastic limit: a tough material deforms, holds on, and spends energy through plastic work that no elastic formula returns. This book’s machinery — superposition, Castigliano, the impact ladder below — lives INSIDE the triangle: linear, reversible, conservative. The moment a member yields under impact, the ladder’s arithmetic (and every formula before it) loses jurisdiction, which is why every impact read in this lesson carries its below-yield certificate — σ_max = 46.0621149 MPa against 250, a factor of nearly six of headroom. The design hierarchy is worth memorizing as a sentence: stiffness for precision, strength for the working load, resilience for the elastic bank, toughness for the crash — four different titles measured by four different areas on the same curve, and this final chapter prices the third while certifying it against the fourth.' },
    { kind: 'heading', text: 'The Impact Ladder' },
    { kind: 'para', text: 'Now drop a weight on the spring. A load W applied GENTLY compresses the bar by δ_st = WL/(AE) and stores U_st = W·δ_st/2 — the static book. The same weight DROPPED from height h does something violent: it overspeeds past the static equilibrium and only the stored energy can stop it, so the bar stretches to δ_max = IF·δ_st with the impact factor IF = 1 + √(1 + 2h/δ_st). On the carried bar with W = 10 kN and h = 50 mm: δ_st = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm — a whisper of a static sag; 2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √12,001 = 110.5490758. The amplified reads: σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa and δ_max = 0.9212423 mm. Figure F3 draws the anatomy; Figure F4 places the height on the IF curve.' },
    { kind: 'para', text: 'The gentle-load baseline is the ladder’s first rung and the reference every impact factor is measured against. Apply W = 10 kN SLOWLY to the WS2 bar (L 4 m, A 24,000 mm², E 200 GPa): the bar compresses δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm — eight-and-a-third micrometres — and the stress reads σ_st = W/A = 10,000/24,000 = 0.4166667 MPa, a whisper against the 250 MPa yield. The bank behind the whisper: U_st = W·δ_st/2 = 10,000 × 0.0083333/2 = 41.6666667 N·mm, and the engine prices it a SECOND road — U_st = W²L/(2AE) = (10,000)² × 4,000/(2 × 24,000 × 200,000) = 41.6666667 N·mm, identical because the quadratic architecture and the work triangle are the same statement. The subscript st stands for STATIC, and its meaning is the whole comparison: a gently applied load pays for its deflection gradually, the energy books close at ½Wδ, and the member never sees more than its static stress. Drop the same weight from a height and the books no longer close at ½Wδ — the weight spends its POTENTIAL (W times the drop PLUS the extra deflection) into the same elastic bank, and the factor by which that exceeds the static half is the impact factor the next rung prices. The bar’s tiny δ_st is about to matter enormously: it is the DENOMINATOR of the ladder.' },
    { kind: 'para', text: 'Two EXACT reads anchor the ladder\u2019s ends. The sudden load (h = 0 — the weight applied all at once, no drop): IF = 1 + √1 = 2 EXACTLY — a suddenly applied load always doubles the static stress, the energy account\u2019s purest statement. And the quasi-sudden drop h = 0.5 mm: 2h/δ_st = 120, IF = 1 + √121 = 12 EXACTLY — a clean integer the engine pins for the teaching ledger. Between them the square-root law flattens the cliff: the IF grows with the SQUARE ROOT of the drop height, so doubling h never doubles the factor — the 50 mm drop\u2019s 110.5490758 is terrifying but not twice the 12.5 mm drop\u2019s factor. Figure F4\u2019s curve carries all three anchors.' },
    { kind: 'para', text: 'The impact factor’s anatomy rewards a slow read, because every symbol is a lever. IF = 1 + √(1 + 2h/δ_st): the leading 1 is the static state itself, the square-root term is the DROP’s leverage, and the ratio 2h/δ_st inside it compares the potential energy of the fall (W·h, doubled by the algebra’s ½-architecture) against the static bank (½W·δ_st). On the carried case: h = 50 mm against δ_st = 0.0083333 mm gives 2h/δ_st = 100/0.0083333 = 12,000 EXACT — the engine’s pinned integer, and the arithmetic that explains everything that follows: the bar is so stiff (so small a δ_st) that a modest 50 mm drop carries twelve THOUSAND times the static bank’s leverage. IF = 1 + √12,001 = 110.5490758 — the member sees one hundred and ten times its static stress, not because the weight grew but because the ENERGY of the fall concentrates into a spring that barely yields. That concentration is the design story of the whole lesson: impact severity is a RATIO, not a force — soften the spring (raise δ_st) and the same fall prices less; stiffen it and the same fall bites harder. The stress and deflection landings on the next rung certify that this 110-fold read stays inside the elastic triangle, which is the only place the ladder’s arithmetic is legal.' },
    { kind: 'figure', caption: 'Figure F3 — The impact anatomy: W = 10 kN at h = 50 mm on the WS2 bar, δ_st and δ_max drawn, IF = 110.5490758, σ_max = 46.0621149 MPa', svg: somSF3() },
    { kind: 'para', text: 'The landings convert the factor into numbers a design can check, and both certify elastic. Stress: σ_max = IF × σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa — against the 250 MPa yield, a factor of 5.4 of headroom, so the bar absorbs the drop WITHOUT yielding and the elastic arithmetic keeps its jurisdiction (had the read crossed 250, the honest verdict would be a yielded member and a PAST-this-book analysis). Deflection: δ_max = IF × δ_st = 110.5490758 × 0.0083333 = 0.9212423 mm — the bar compresses nine-tenths of a millimetre under the landing, 110.5490758 times its static whisper, and returns it all on rebound (no yield, no set). The pair is the certificate the conservation books will re-derive independently: the member survived the 0.51 kJ landing inside its 15 kJ bank, spending 3.4% of capacity. Note the asymmetry worth remembering: the stress factor and the deflection factor are the SAME number — impact scales the whole static state uniformly, one IF on every read — because the elastic system has one shape and the impact only scales its amplitude. That uniformity is also the ladder’s limitation, stated honestly: it prices a LINEAR spring hit by ONE mass with no losses; real landings have contact compliance, wave effects and damping, all of which softening the read slightly — the ladder is the honest ceiling, and designs keep their margin below it.' },
    { kind: 'figure', caption: 'Figure F4 — The IF curve: the sudden anchor 2, the quasi-sudden EXACT 12 at h = 0.5 mm, and the 110.5490758 read — the square-root flattening made visible', svg: somSF4() },
    { kind: 'para', text: 'The curve’s two EXACT anchors make the whole IF family checkable in the head. At h = 0 — the weight applied all at once, no drop, the SUDDEN load — IF = 1 + √1 = 2 EXACTLY: a suddenly applied load always doubles the static stress, because the full weight arrives before the spring has deflected, the member must absorb W·δ/2-equivalent dynamics from a standing start, and the books close at twice the static state. That single exact read is a design proverb: anything dropped onto anything sees AT LEAST twice its static stress, even with zero drop height. The second anchor prices the quasi-sudden transition: at h = 0.5 mm — sixty times δ_st, yet still tiny against everyday drops — IF = 1 + √(1 + 120) = 1 + 11 = 12 EXACTLY, the engine’s clean integer. The curve’s shape between and beyond the anchors is the square root’s shape: steep at first (IF climbs fast while h is comparable to δ_st) and then shallow (the √ dilutes every doubling of h into a mere ×1.41 of the excess). The dilution is the designer’s friend and trap at once: dropping from 5,000 mm instead of 50 mm raises IF from 110.5490758 to only 1 + √(1 + 1,200,000) ≈ 1,096.5 — a tenfold drop-height buys a tenfold IF (the √ of 100), NOT a hundredfold — but every factor of the square root is still a factor the member pays. The lesson’s honest summary: drop height is leverage, δ_st is the fulcrum, and the curve never comes back down.' },
    { kind: 'heading', text: 'The Conservation Certificate' },
    { kind: 'para', text: 'Every impact computation owes one check: the energy books must balance. The LEFT book is the potential the weight actually spends — W(h + δ_max), the drop height PLUS the full deflection (the weight keeps working through the stretch). The RIGHT book is the strain energy stored at the amplified peak — σ_max²·V/(2E) over the bar\u2019s volume. On the carried impact: W(h + δ_max) = 10,000 × (50 + 0.9212423) = 509,212.42298 N·mm, and σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm — identical to the last digit, the engine\u2019s C7e double-road certificate. The IF ladder and the energy ledger are one story told twice; a computation whose books do not balance has invented an IF. Figure F5 shows the two books side by side.' },
    { kind: 'para', text: 'The certificate’s two books deserve their full arithmetic, because the identity is the lesson’s seal. The LEFT book is the potential the weight actually spends: W(h + δ_max) — the fall through the drop height h PLUS the extra descent through the bar’s compression δ_max (the weight rides the top of the bar down as the bar compresses, so its potential bill includes both). LEFT: 10,000 N × (50 + 0.9212423) mm = 10,000 × 50.9212423 = 509,212.423 N·mm. The RIGHT book is the elastic bank the bar actually holds at peak compression: σ_max²·V/(2E) — the resilience formula at the ACTUAL peak stress over the whole volume — 46.0621149² × 9.6e7/(2 × 200,000) = 2,121.711 × 9.6e7/4e5 = 509,212.42298 N·mm. The books agree to the last quoted digit — the engine’s identity, pinned both roads — and their agreement is not decoration: it certifies that the IF arithmetic, the uniform scaling and the quadratic bank are one consistent story, with no energy invented or lost. (The honest footnote the books carry: a real landing also spends heat in contact and sound in the air, so the true peak stress is slightly BELOW the ladder’s read — the formula is the no-loss ceiling, which is the safe direction for design.) The identity W(h + δ_max) = σ_max²V/(2E) is this chapter’s last formula and the book’s last conservation statement, and it closes exactly.' },
    { kind: 'para', text: 'The design tension closes the lesson. A STIFFER bar (bigger AE) shrinks δ_st — which makes 2h/δ_st bigger and the IF bigger: the same drop lands HARDER per unit of static stress, even though σ_st itself is smaller. Flexibility cushions; stiffness amplifies. That tension — no free lunches between the two books — is the impact law\u2019s honest design read. Figure F6 states it beside the chapter\u2019s energy map, and the strip beneath both panels says what the whole shelf\u2019s second book has earned: nine chapters, from the first stress element to the falling weight, every load priced as a spring\u2019s account. The book closes complete.' },
    { kind: 'para', text: 'The lever set deserves its honest table, because impact design is full of counterintuitive signs. LENGTH: longer bar → bigger δ_st → smaller 2h/δ_st → smaller IF — softness helps, which is why impact absorbers are long and slender. MODULUS: softer material (smaller E) → bigger δ_st → smaller IF — the same lever through the material. DROP HEIGHT: smaller h → smaller IF, down to the sudden-load floor of 2 — never below. AREA: the trap. Bigger area → stiffer bar (AE up) → SMALLER δ_st → LARGER IF — and although σ_st falls (W/A), the product IF × σ_st can still RISE: on the carried numbers, doubling A changes δ_st to 0.0041667 mm, IF to 1 + √(1 + 24,000) ≈ 155.93, and σ_max to 155.93 × 0.2083333 = 32.49 MPa — the stress FELL (the area won) but by far less than the area doubled, because the stiffness tax ate most of the gain. The general sentence: an impact member wants to be SOFT (long, low-modulus, generous δ_st), and area is a stress lever that pays a stiffness tax. The same tension explains real hardware: leaf springs are long and thin, buffers are elastomers, and nobody absorbs a crash by adding cross-section at constant length without checking the IF arithmetic first. The lesson’s design duty is exactly that check — and the exercises run it at engine precision on the carried bar.' },
    { kind: 'figure', caption: 'Figure F5 — The conservation certificate: W(h + δ_max) = 509,212.42298 N·mm and σ_max²V/(2E) = 509,212.42298 N·mm — the books balance', svg: somSF5() },
    { kind: 'para', text: 'The nine-chapter arc deserves its summary walk, because this book has been one continuous ledger with a single cast of registers. Chapter 1 defined stress and priced the bar’s A; chapter 2 completed the elastic constants and delivered G and the Poisson web; chapter 3 made the axial member a stiffness (AE) and priced its first deflection — the same PL/AE the energy road re-derived last lesson; chapter 4 spun the shaft, priced GJ and the torsion shear; chapter 5 drew the shear and moment diagrams this chapter’s energy integrals consumed; chapter 6 bent the beam, priced I and the section modulus the buckling census inherited; chapter 7 transformed stress and strain so the weak axis and the principal directions could be named; chapter 8 deflected the beam four ways and set the anchors (2.5, 2.875, 1.5e-3) that Castigliano landed a fifth way; and chapter 9 — this chapter — closed the loop with the two verdicts the whole book was building toward: WHERE structures stop being elastic (the column’s jurisdiction line, the slenderness map, the transition) and WHAT structures do with energy (the family, the bank, the crash). The carried registers — E 200 GPa, ν 0.30, A 24,000 mm², I_z 80.0e6 mm⁴, I_y 28.8e6 mm⁴, σ_y 250 MPa — have appeared in every chapter since their birth, and the engine re-pinned them all the way: no number in the book that another number cannot check.' },
    { kind: 'figure', caption: 'Figure F6 — The book closes: the stiffness tension, the chapter\u2019s energy map, and the nine-chapter completion strip', svg: somSF6() },
    { kind: 'para', text: 'What the reader now owns is a complete elastic toolkit with its jurisdiction stamped on every tool, and the exam register is the honest inventory. The toolkit: stress and strain analyses with their transformations; axial, torsion and bending stiffnesses; the SFBM diagrams; deflection by five roads; the buckling census with its end conditions, slenderness map and transition; the energy family with Castigliano’s derivative and the impact ladder with its conservation seal. The jurisdiction stamps: elasticity (every formula’s first wall), small slope (the deflection family’s), thin-wall and Euler-Bernoulli where named, the 0.5 σ_y convention honestly labeled, the sudden-load floor of 2 — each a boundary the book drew rather than hid. The GATE ME Section 2 register rides the same inventory: the syllabus’s strength-of-materials block is exactly this book’s nine chapters, and the exercises have quoted its pinned arithmetic at exam precision throughout. The shelf’s registry order sends the engineering lane onward to theory-of-machines next — links, cams, gears and the dynamics this statics-and-materials book deliberately set aside — and the strength-of-materials book’s own status now flips to COMPLETE: nine chapters, thirty-one lessons, every lesson gated, every number two-road certified where the arithmetic allowed it and honestly single-road where it did not. The statics story ends here, told.' },
    { kind: 'para', text: 'The chapter’s own ledger, for the record: the energy family priced on every member (2.4 kJ axial, 15 J bending, 0.0468 J shear at 0.312%, torsion named with its register); the resilience triangle at 0.15625 N/mm² and the bar’s 15 kJ yield bank; the impact ladder with its EXACT anchors (sudden 2, quasi-sudden 12), its carried read (IF 110.5490758, σ_max 46.0621149 MPa, δ_max 0.9212423 mm), and its conservation certificate closed to the last digit (509,212.42298 N·mm both books). Every figure, exercise and quiz item in this final seat quotes the same pinned witnesses, and the five-road deflection certificate of the previous lesson stands behind them. The book’s last word belongs to the discipline it preached from its first page: no number without a road to check it, no formula without a jurisdiction, no lesson without the carried registers carrying it through.' },
    { kind: 'example', title: 'Worked example — C7: the impact ledger on the carried bar', steps: [
      'The registers: WS2 bar A = 24,000 mm², L = 4,000 mm, E = 200,000 N/mm²; W = 10,000 N dropped from h = 50 mm.',
      'The static sag: δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm; σ_st = W/A = 0.4166667 MPa.',
      'The static book: U_st = W·δ_st/2 = 10,000 × 0.0083333/2 = 41.6666667 N·mm — the W²L/(2AE) road lands the identical read (C7b, two roads).',
      'The amplification: 2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √(1 + 12,000) = 1 + √12,001 = 110.5490758.',
      'The amplified reads: σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa; δ_max = IF·δ_st = 0.9212423 mm.',
      'The conservation check: W(h + δ_max) = 10,000 × 50.9212423 = 509,212.42298 N·mm; σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm — identical (C7e).',
      'The ladder\u2019s anchors: sudden load h = 0 gives IF = 2 EXACT; the quasi-sudden h = 0.5 mm gives 2h/δ_st = 120 and IF = 1 + √121 = 12 EXACT (C7f).',
      'The verdict: a 10 kN weight dropped from 50 mm punches the bar at 46.0621149 MPa — 110.5490758 times its static stress — while the bar\u2019s 15 kJ yield bank (u_r·V) dwarfs the 509 J deposited; the elastic story holds with room to spare, and the books balance.',
    ], answer: 'δ_st = 0.0083333 mm, IF = 110.5490758 (2h/δ_st = 12,000 EXACT), σ_max = 46.0621149 MPa, δ_max = 0.9212423 mm, and the conservation identity certifies both books at 509,212.42298 N·mm — with the sudden and quasi-sudden EXACT anchors (IF 2 and 12) framing the ladder.' },
    { kind: 'para', text: 'Solve on the carried WS2 bar (A 24,000 mm², L 4 m, E 200 GPa, σ_y 250 MPa) unless stated; every impact read certifies its energy books.' },
    { kind: 'exercises', title: 'Seat 9.4 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Why is every member energy a QUADRATIC in its load?', solution: 'Because energy is stored work: the member\u2019s resistance grows linearly with deformation, so the work to reach deformation x is the triangle ∫(stiffness·x)dx = stiffness·x²/2 — a quadratic. Axial P²L/(2AE), bending ∫M²/(2EI), torsion T²L/(2GJ) all carry the same architecture: load squared over twice the stiffness currency.' },
        { q: 'What does the modulus of resilience measure, and what is its read for the carried material?', solution: 'The elastic energy the material banks per unit volume before yielding: u_r = σ_y²/(2E) — the triangle under the stress-strain line. For σ_y = 250 MPa and E = 200,000 N/mm²: u_r = 62,500/400,000 = 0.15625 N/mm² EXACT. Beyond the triangle lies toughness — the whole-diagram area, the material\u2019s story.' },
        { q: 'Why is the shear-energy share negligible in slender members?', solution: 'The carried specimen\u2019s honest read: U_s = 0.0468 J against bending\u2019s 15 J — 0.312%. Shear deformations scale with the section\u2019s area GA and the beam\u2019s slenderness makes bending\u2019s L³-class contributions dominate; the f_s = 6/5 shape factor cannot close a 320× gap. The verdict is quoted, labeled, and set aside BY ITS OWN ARITHMETIC, not by assumption.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the axial energy of the carried bar at σ = 100 MPa and state the P² law\u2019s consequence.', solution: 'P = σ·A = 100 × 24,000 = 2,400 kN; U = P²L/(2AE) = (2.4e6)² × 4,000/(2 × 24,000 × 200,000) = 2.4e6 N·mm = 2.4 kJ. The quadratic law: doubling the stress to 200 MPa QUADRUPLES the energy to 9.6 kJ — which is why overload burns the elastic bank so fast (15 kJ at yield, reached by a √4 = 2× stress climb from 100 MPa).', figures: [{ caption: 'The energy family decks with the axial bar\u2019s 2.4 kJ read and the quadratic law\u2019s consequence.', svg: somSF1() }] },
        { q: 'What is the WS2 bar\u2019s yield bank, and how does it compare with the impact\u2019s deposit?', solution: 'u_r·V = 0.15625 × 24,000 × 4,000 = 15,000,000 N·mm = 15 kJ EXACT. The 10 kN / 50 mm impact deposits W(h + δ_max) = 509,212.42298 N·mm ≈ 0.509 kJ — about 3.4% of the bank. The elastic story holds with room to spare: the punch peaks at 46.0621149 MPa, well under the 250 MPa cap, because the deposited energy is small against the spring\u2019s whole account.' },
        { q: 'Compute δ_st and σ_st for the W = 10 kN static load on the carried bar.', solution: 'δ_st = WL/(AE) = 10,000 × 4,000/(24,000 × 200,000) = 0.0083333 mm; σ_st = W/A = 10,000/24,000 = 0.4166667 MPa. The whisper-scale sag is the whole point: the SMALLER the static deflection, the BIGGER the amplification any drop produces — the stiffness tension\u2019s raw material.' },
      ] },
      { level: 'L3', questions: [
        { q: 'A load applied suddenly (h = 0) doubles the static stress. Why EXACTLY 2?', solution: 'IF = 1 + √(1 + 2h/δ_st); at h = 0, IF = 1 + √1 = 2 EXACTLY. The energy story: a suddenly applied load does work W·δ_max against a spring that must absorb it all as σ²V/(2E), with no gravity assist and no static settling — solving the balance gives twice the static deflection and stress. It is the ladder\u2019s floor, not its edge: any actual drop climbs above 2.' },
        { q: 'Verify the quasi-sudden EXACT read at h = 0.5 mm.', solution: '2h/δ_st = 1/0.0083333 = 120 EXACT; IF = 1 + √121 = 1 + 11 = 12 EXACTLY. The clean integer is the engine\u2019s C7f pin — a teaching anchor showing the square-root law\u2019s flatness: twelvefold amplification from a HALF-MILLIMETRE drop, against 110.5490758 from 50 mm (barely nine times more factor for a hundred times the height).', figures: [{ caption: 'The IF curve with its two EXACT anchors — sudden 2 and quasi-sudden 12 — framing the square-root flattening.', svg: somSF4() }] },
      ] },
      { level: 'L4', questions: [
        { q: 'Price the full impact read: IF, σ_max, δ_max for W = 10 kN at h = 50 mm.', solution: '2h/δ_st = 100/0.0083333 = 12,000 EXACT; IF = 1 + √12,001 = 110.5490758. σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa; δ_max = IF·δ_st = 0.9212423 mm. The bar stretches to nearly a millimetre under a load whose static sag was eight micrometres — the amplification is the story.' },
        { q: 'Certify the impact with the conservation identity.', solution: 'LEFT book: W(h + δ_max) = 10,000 × (50 + 0.9212423) = 509,212.42298 N·mm. RIGHT book: σ_max²·V/(2E) = 46.0621149² × 9.6e7/(2 × 200,000) = 509,212.42298 N·mm. Identical to the last digit (the engine\u2019s C7e). The IF ladder and the energy ledger are one story: any computation whose books disagree has invented its factor.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The design tension: the bar is replaced by one of double area (48,000 mm²). What happens to δ_st, the IF, and σ_max for the same drop?', solution: 'AE doubles → δ_st halves to 0.0041667 mm → 2h/δ_st doubles to 24,000 → IF = 1 + √24,001 = 155.9139... (bigger, as the tension predicts). But σ_st halves to 0.2083333 MPa, so σ_max = 155.9139 × 0.2083333 ≈ 32.4821 MPa — LOWER than 46.0621149. The stiffer spring amplifies the FACTOR yet reduces the PEAK: flexibility cushions the factor, stiffness buys the area. The honest design reads BOTH books.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Close the book: what single idea has the shelf\u2019s second book priced from the first stress element to the falling weight?', solution: 'That every load is a spring\u2019s account. Chapter 1 priced the stress element; the family grew through strain, axial members, torsion, diagrams, bending, transformation, deflection, buckling — and this chapter priced the account itself: energy stored quadratic in load, derivable to deflection (Castigliano), bankable to yield (resilience), and conserved under the suddenest deposit (impact\u2019s balanced books). The nine-chapter arc ends where mechanics ends: force names the load, ENERGY prices what it costs. The book closes complete — 9 of 9 chapters — and hands the shelf to Machine Design, which spends every factor of safety this book earned.', figures: [{ caption: 'The book-closing deck: the stiffness tension, the energy map, and the nine-chapter completion strip.', svg: somSF6() }] },
      ] },
    ] },
    { kind: 'quiz', items: [
      { q: 'The axial strain energy of the carried bar at σ = 100 MPa reads…', options: [
        '2.4 kJ — P²L/(2AE) at engine precision',
        '2.4 J — a factor-of-a-thousand unit slip',
        '4.8 kJ — the triangle rule misapplied',
        '15 kJ — the yield bank mistaken for the working read',
        '0.24 kJ — the area borrowed as energy',
      ], answer: 0, explain: 'U = P²L/(2AE) with P = 2,400 kN, L = 4 m, A = 24,000 mm², E = 200 GPa gives 2.4e6 N·mm = 2.4 kJ — option 0, the engine\u2019s C6a. Option 1 slips the N·mm → kJ chain by 1,000. Option 2 doubles the triangle. Option 3 is the bar\u2019s bank at YIELD (15 kJ, u_r·V) — a real number for the wrong load. Option 4 scrambles the formula\u2019s anatomy.' },
      { q: 'The modulus of resilience of the carried material reads…', options: [
        '156.25 N/mm² — a unit-chain slip',
        '0.3125 N/mm² — the triangle doubled',
        '0.0625 N/mm² — E misread as 800 GPa',
        '0.15625 N/mm² — σy²/(2E) EXACT',
        '250 N/mm² — the yield stress mistaken for the energy',
      ], answer: 3, explain: 'u_r = σ_y²/(2E) = 250²/(2 × 200,000) = 62,500/400,000 = 0.15625 N/mm² EXACT — option 3, the engine\u2019s C6b, and multiplied by the bar\u2019s 9.6e7 mm³ it banks exactly 15 kJ. Option 1 doubles the triangle (that is the FULL rectangle to yield, not the resilience). Option 2 and 3 are unit-chain errors. Option 4 confuses a stress with an energy density — the whole point of u_r is that yield is a STRESS but resilience is a bank.' },
      { q: 'A load applied suddenly (h = 0) produces an impact factor of…', options: [
        '1 — the static case, no amplification',
        '2 EXACTLY — the sudden load\u2019s floor',
        '√2 — the square-root law at the origin',
        '12 — the quasi-sudden anchor misplaced',
        '110.5490758 — the 50 mm drop\u2019s factor',
      ], answer: 1, explain: 'IF = 1 + √(1 + 2h/δ_st) at h = 0 gives 1 + √1 = 2 EXACTLY — option 1, the engine\u2019s C7f anchor: a suddenly applied load always doubles the static stress because the spring must absorb the full work with no gravity assist. Option 0 denies the suddenness. Option 2 invents a law. Option 3 is the h = 0.5 mm anchor (IF = 12 EXACT — a different rung). Option 4 is the 50 mm drop — the ladder\u2019s far end, not its floor.' },
      { q: 'For W = 10 kN dropped h = 50 mm on the carried bar, the peak stress reads…', options: [
        '0.4166667 MPa — the static stress without amplification',
        '4.606 MPa — a factor-ten slip on the IF',
        '250 MPa — yield, because impact always yields',
        '110.5490758 MPa — the IF quoted as a stress',
        '46.0621149 MPa — IF·σ_st at engine precision',
      ], answer: 4, explain: 'σ_max = IF·σ_st = 110.5490758 × 0.4166667 = 46.0621149 MPa — option 4, the engine\u2019s C7d, certified by the conservation books at 509,212.42298 N·mm. Option 0 is the static read the impact amplifies. Option 1 slips a factor of ten. Option 3 quotes the FACTOR as if it were the stress — the ladder\u2019s most tempting fumble. Option 2 claims the bank\u2019s ceiling is always hit; the elastic story holds at 46 MPa with 250 in reserve.' },
      { q: 'The shear-energy verdict on the carried specimen is honest because…', options: [
        'shear energy is always zero in beams',
        'the f_s factor cancels the GA term exactly',
        'Castigliano\u2019s theorem forbids shear energy',
        'the plateau region carries no shear, so none is stored',
        'it is QUOTED at 0.0468 J = 0.312% of bending and set aside by its own arithmetic',
      ], answer: 4, explain: 'U_s = f_s∫V²/(2GA)dx with f_s = 6/5 computes 4.68e-5 kN·m = 0.0468 J on the carried specimen — 0.312% of bending\u2019s 15 J, the engine\u2019s C6d — and the honest read QUOTES the number and sets it aside BY ARITHMETIC, never by assumption: option 4. Option 0 overclaims (shear energy is real and nonzero). Option 1 invents a cancellation. Option 3 is even wrong about the specimen (V = 6 kN lives on the end spans, and the plateau\u2019s V = 0 is exactly why the share is small). Option 2 misattributes a theorem.' },
    ] },
  ],
}


export const chapter9: Chapter = {
  number: 9,
  slug: 'columns-and-energy-methods',
  title: 'Columns, Buckling and Energy Methods',
  summary:
    'Euler\u2019s theory of columns for the pin-ended case and every end condition census; slenderness ratio and the design implications; eccentric loading and secant formula named; then the energy close — strain energy of members, Castigliano\u2019s theorem applied to deflections, and impact loading priced.',
  status: 'complete',
  lessons: [lessonSom901, lessonSom902, lessonSom903, lessonSom904],
  plannedLessons: [],
}
