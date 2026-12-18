import type { Block, Lesson } from '../../../src/data/library/types'

/* part-som301 — seat 3.1 'Indeterminate Assemblies by Compatibility' (ENG RUN 23).
 * Every number rides the 178 GREEN pins of scripts/pin_check_sm3.py at the
 * pinned rounding exactly (W1 the two-wall stepped bar: steel AB A1 300 mm²,
 * L1 400 mm, E 200000; aluminum BC A2 500 mm², L2 600 mm, E 70000; flange
 * P 30 kN toward A; f1 6.6666667e-6 mm/N, f2 1.7142857e-5 mm/N; R_A 21600 N,
 * N_AB +21.6 kN, N_BC −8.4 kN, R_C 8400 N; σ 72.0 / −16.8 MPa; δ +0.144 /
 * −0.144 mm sum zero; W2 the parallel share: steel A 250 + aluminum A 400,
 * L 500, P 44 kN — k_s 5e7, k_a 2.8e7, P_s 28205.1282, P_a 15794.8718,
 * δ 0.2820513 mm, σ 112.8205 / 39.4872; W3 the fractions 0.6410256 /
 * 0.3589744; W4 the misfit: bolt A 100 + sleeve A 600, L 300, gap 0.15 —
 * F 6774.1935 N, σ 67.7419 / −11.2903, δ 0.1016129 + 0.0483871 = 0.1500000;
 * W6 release-and-superpose: δ_0 0.2 mm, f_total 2.3809524e-5, X 8400 N;
 * variants E1 R_A 10204.0816 / R_C 9795.9184, σ 40.8163 / −24.4898, δ
 * ±0.0612245; E2 16000 / 20000 N, δ 0.16, σ 80 / 40; E4 21897.8102 /
 * 28102.1898 N, δ 0.4379562, σ 145.9854 / 80.2920; E5 F 11666.6667,
 * σ 97.2222 / 24.3056, δ 0.1166667 / 0.0833333; E8 R_A 15000, σ 50 / −25,
 * δ ±0.1; E9 22222.2222 / 15555.5556, δ 0.1666667, σ 111.1111 / 38.8889).
 * Helper family somH (stems somH, c301, f301), palette c301 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register §§2.8-2.9 (deformations of members under axial loading,
 * statically indeterminate problems) + NPTEL IITKGP Analysis of Strain arc
 * + MIT 2.001 (SOURCE_LOG eng-sm-ch03-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c301 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f301 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somHSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somHTxt = (x: number, y: number, s: string, size = 13, color = c301.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f301}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somHLine = (x1: number, y1: number, x2: number, y2: number, color = c301.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somHRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somHCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somHDot = (x: number, y: number, color = c301.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somHPoly = (pts: [number, number][], color = c301.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somHArrow = (x1: number, y1: number, x2: number, y2: number, color = c301.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somHLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the two-wall stepped bar + its N-diagram: wall A, steel AB (A1 300,
 * L1 400), flange B with P 30 kN toward A, aluminum BC (A2 500, L2 600),
 * wall C; the internal-force strip below reads +21.6 kN then −8.4 kN. */
const somHF1 = (): string => {
  const parts: string[] = []
  parts.push(somHRect(40, 60, 16, 80, c301.panel, c301.ink, 2, 2))
  parts.push(somHTxt(48, 156, 'wall A', 11, c301.mid))
  parts.push(somHRect(56, 78, 200, 26, c301.teal, '', 0, 2))
  parts.push(somHTxt(156, 96, 'steel AB', 12, c301.white, 'middle', '700'))
  parts.push(somHTxt(156, 122, 'A₁ 300 mm², L₁ 400 mm', 10.5, c301.tealInk))
  parts.push(somHRect(256, 74, 34, 34, c301.amber, c301.ink, 2, 3))
  parts.push(somHTxt(320, 66, 'flange B', 11, c301.amber))
  parts.push(somHArrow(273, 40, 273, 70, c301.red, 3))
  parts.push(somHTxt(273, 30, 'P = 30 kN', 12, c301.red, 'middle', '700'))
  parts.push(somHRect(290, 78, 230, 26, c301.orange, '', 0, 2))
  parts.push(somHTxt(405, 96, 'aluminum BC', 12, c301.white, 'middle', '700'))
  parts.push(somHTxt(405, 122, 'A₂ 500 mm², L₂ 600 mm', 10.5, c301.tealInk))
  parts.push(somHRect(520, 60, 16, 80, c301.panel, c301.ink, 2, 2))
  parts.push(somHTxt(528, 156, 'wall C', 11, c301.mid))
  parts.push(somHLine(40, 176, 560, 176, c301.ink, 1.6, '4 3'))
  parts.push(somHRect(56, 192, 200, 20, c301.teal, '', 0, 2))
  parts.push(somHTxt(156, 206, 'N = +21.6 kN (tension)', 11, c301.white, 'middle', '700'))
  parts.push(somHRect(290, 192, 230, 20, c301.red, '', 0, 2))
  parts.push(somHTxt(405, 206, 'N = −8.4 kN (compression)', 11, c301.white, 'middle', '700'))
  parts.push(somHTxt(300, 244, 'the internal-force diagram jumps by 30 kN at the flange', 11.5, c301.tealInk, 'middle', '700'))
  return somHSvg(600, 262, 'The two-wall stepped bar: steel segment A B, loaded flange, aluminum segment B C, rigid walls, with the internal force diagram showing plus 21.6 kilonewtons tension and minus 8.4 kilonewtons compression', parts)
}

/* F2 — the method state machine: equilibrium -> force-deformation ->
 * compatibility -> solve; the loop every indeterminate axial problem rides. */
const somHF2 = (): string => {
  const parts: string[] = []
  const box = (x: number, y: number, w: number, h: number, title: string, sub: string, fill: string) => {
    parts.push(somHRect(x, y, w, h, fill, c301.ink, 1.8, 6))
    parts.push(somHTxt(x + w / 2, y + 24, title, 12.5, c301.white, 'middle', '700'))
    parts.push(somHTxt(x + w / 2, y + 44, sub, 10.5, c301.white))
  }
  box(30, 40, 150, 60, '1. equilibrium', 'ΣF = 0 at the joints', c301.teal)
  box(210, 40, 150, 60, '2. force-deformation', 'δ = NL / (EA)', c301.green)
  box(390, 40, 170, 60, '3. compatibility', 'the geometry equation', c301.orange)
  box(210, 150, 150, 56, '4. solve', 'unknowns = equations', c301.amber)
  parts.push(somHArrow(180, 70, 210, 70, c301.ink, 2.2))
  parts.push(somHArrow(360, 70, 390, 70, c301.ink, 2.2))
  parts.push(somHArrow(475, 100, 360, 165, c301.ink, 2.2))
  parts.push(somHArrow(210, 178, 105, 100, c301.ink, 2.2))
  parts.push(somHTxt(300, 250, 'the count: unknowns minus equilibrium equations = the degree of redundancy,', 11.5, c301.tealInk, 'middle', '700'))
  parts.push(somHTxt(300, 268, 'and ONE compatibility equation closes each redundant degree', 11.5, c301.tealInk, 'middle'))
  return somHSvg(600, 286, 'The method state machine: equilibrium, then force-deformation relations, then compatibility, then solve, with the loop arrows back into equilibrium', parts)
}

/* F3 — the parallel share: steel rod + aluminum tube between rigid plates,
 * P 44 kN; the share bars read 64.1% / 35.9%, δ common 0.2820513 mm. */
const somHF3 = (): string => {
  const parts: string[] = []
  parts.push(somHRect(60, 40, 440, 18, c301.panel, c301.ink, 2, 3))
  parts.push(somHTxt(280, 32, 'rigid plate', 11, c301.mid))
  parts.push(somHRect(180, 58, 46, 110, c301.teal, '', 0, 2))
  parts.push(somHTxt(203, 116, 'steel', 11.5, c301.white, 'middle', '700'))
  parts.push(somHTxt(238, 84, 'A 250 mm²', 10.5, c301.tealInk, 'start'))
  parts.push(somHTxt(238, 100, 'E 200000', 10.5, c301.tealInk, 'start'))
  parts.push(somHRect(120, 58, 44, 110, c301.orange, '', 0, 2))
  parts.push(somHTxt(142, 116, 'tube', 11.5, c301.white, 'middle', '700'))
  parts.push(somHTxt(112, 132, 'aluminum A 400 mm²', 10.5, c301.tealInk, 'end'))
  parts.push(somHRect(60, 168, 440, 18, c301.panel, c301.ink, 2, 3))
  parts.push(somHArrow(505, 80, 545, 80, c301.red, 3))
  parts.push(somHArrow(505, 150, 545, 150, c301.red, 3))
  parts.push(somHTxt(280, 208, 'P = 44 kN split by stiffness: k_s 5.0e7, k_a 2.8e7 N', 11.5, c301.tealInk, 'middle', '700'))
  parts.push(somHRect(90, 228, 231, 22, c301.teal, '', 0, 3))
  parts.push(somHTxt(205, 243, 'steel 64.1026% = 28205.1282 N', 11, c301.white, 'middle', '700'))
  parts.push(somHRect(321, 228, 129, 22, c301.orange, '', 0, 3))
  parts.push(somHTxt(385, 243, 'alu 35.8974%', 11, c301.white, 'middle', '700'))
  parts.push(somHTxt(280, 272, 'both stretch together: δ = 0.2820513 mm (the compatibility)', 11, c301.tealInk, 'middle'))
  return somHSvg(600, 290, 'Parallel members between rigid plates: steel rod and aluminum tube sharing 44 kilonewtons, with the share bars reading 64.1026 and 35.8974 percent and the common displacement 0.2820513 millimeters', parts)
}

/* F4 — the stiffness-fraction map: P_i/P = k_i/Σk drawn as stiffness bars
 * for three sample members (the design one-liner). */
const somHF4 = (): string => {
  const parts: string[] = []
  parts.push(somHLine(60, 200, 540, 200, c301.ink, 2))
  const bars: [string, number, string][] = [['steel A 250', 5.0, c301.teal], ['aluminum A 400', 2.8, c301.orange], ['brass A 300', 3.0, c301.amber]]
  let x = 100
  for (const [name, kv, col] of bars) {
    const h = kv * 20
    parts.push(somHRect(x, 200 - h, 90, h, col, '', 0, 3))
    parts.push(somHTxt(x + 45, 200 - h + 18, `k = ${kv.toFixed(1)}e7`, 11, c301.white, 'middle', '700'))
    parts.push(somHTxt(x + 45, 222, name, 10.5, c301.tealInk, 'middle'))
    x += 150
  }
  parts.push(somHTxt(300, 46, 'P_i = P × k_i / (k₁ + k₂ + k₃)', 13, c301.tealInk, 'middle', '700'))
  parts.push(somHTxt(300, 68, 'the stiffest member takes the biggest share — automatically,', 11, c301.mid, 'middle'))
  parts.push(somHTxt(300, 86, 'no compatibility algebra needed once the members are parallel', 11, c301.mid, 'middle'))
  parts.push(somHTxt(300, 252, 'k_i = E_i A_i / L_i — the axial stiffness, N per mm', 11.5, c301.ink, 'middle', '700'))
  return somHSvg(600, 270, 'The stiffness fraction law: bars for steel, aluminum and brass members with stiffness 5.0, 2.8 and 3.0 times ten to the seventh newtons per millimeter, each share proportional to its bar height', parts)
}

/* F5 — the misfit assembly: steel bolt A 100 through aluminum sleeve
 * A 600, both L 300; the nut closes a 0.15 mm gap; bolt stretched
 * 0.1016129, sleeve squeezed 0.0483871. */
const somHF5 = (): string => {
  const parts: string[] = []
  parts.push(somHRect(140, 70, 260, 60, c301.orange, '', 0, 3))
  parts.push(somHTxt(198, 100, 'aluminum sleeve', 11.5, c301.white, 'middle', '700'))
  parts.push(somHTxt(198, 116, 'A 600 mm²', 11.5, c301.white, 'middle', '700'))
  parts.push(somHRect(255, 58, 30, 84, c301.teal, '', 0, 2))
  parts.push(somHTxt(316, 64, 'steel bolt A 100 mm²', 11, c301.tealInk, 'start', '700'))
  parts.push(somHRect(230, 46, 80, 14, c301.amber, c301.ink, 2, 2))
  parts.push(somHTxt(262, 40, 'nut', 11, c301.amber, 'end'))
  parts.push(somHArrow(270, 18, 270, 44, c301.red, 2.5))
  parts.push(somHTxt(288, 30, 'tighten', 11, c301.red, 'start'))
  parts.push(somHRect(120, 160, 300, 12, c301.panel, '', 0, 2))
  parts.push(somHTxt(120, 190, 'the gap the nut closes: 0.15 mm', 11.5, c301.red, 'start', '700'))
  parts.push(somHTxt(120, 210, 'bolt stretches 0.1016129 mm (tension 67.7419 MPa)', 11, c301.tealInk, 'start'))
  parts.push(somHTxt(120, 228, 'sleeve compresses 0.0483871 mm (−11.2903 MPa)', 11, c301.tealInk, 'start'))
  parts.push(somHTxt(120, 246, 'sum = 0.1500000 exactly — the misfit IS the compatibility', 11.5, c301.tealInk, 'start', '700'))
  return somHSvg(560, 264, 'The misfit assembly: steel bolt through aluminum sleeve, the nut closing a 0.15 millimeter gap, bolt stretched and sleeve compressed with the two deformations summing to the gap', parts)
}

/* F6 — release-and-superpose: (a) the primary structure fixed at A only,
 * P at B stretches AB by 0.2 mm and the free end C swims; (b) the
 * redundant X 8400 N pushes it back; superpose = the real wall. */
const somHF6 = (): string => {
  const parts: string[] = []
  parts.push(somHTxt(150, 36, 'primary (wall C released)', 12, c301.tealInk, 'middle', '700'))
  parts.push(somHRect(60, 60, 14, 50, c301.panel, c301.ink, 2, 2))
  parts.push(somHRect(74, 70, 180, 22, c301.teal, '', 0, 2))
  parts.push(somHRect(254, 70, 190, 22, c301.orange, '', 0, 2))
  parts.push(somHArrow(344, 40, 344, 66, c301.red, 2.5))
  parts.push(somHTxt(344, 32, 'P 30 kN', 10.5, c301.red))
  parts.push(somHArrow(250, 110, 500, 110, c301.amber, 2.5))
  parts.push(somHTxt(380, 130, 'end C swims +0.2 mm', 11, c301.amber, 'middle'))
  parts.push(somHTxt(450, 36, 'redundant X alone', 12, c301.tealInk, 'middle', '700'))
  parts.push(somHRect(360, 60, 14, 50, c301.panel, c301.ink, 2, 2))
  parts.push(somHRect(374, 70, 180, 22, c301.teal, '', 0, 2))
  parts.push(somHRect(554, 70, 20, 22, c301.orange, '', 0, 2))
  parts.push(somHArrow(620, 81, 576, 81, c301.green, 2.5))
  parts.push(somHTxt(618, 60, 'X', 12, c301.green, 'end', '700'))
  parts.push(somHArrow(500, 110, 380, 110, c301.green, 2.5))
  parts.push(somHTxt(445, 150, 'X closes −0.2 mm', 11, c301.green, 'middle'))
  parts.push(somHTxt(320, 170, 'compatibility: the real wall does not move — δ₀ + X·f_total = 0', 11.5, c301.tealInk, 'middle', '700'))
  parts.push(somHTxt(320, 190, 'X = δ₀ / f_total = 0.2 / 2.3809524e-5 = 8400 N = R_C', 12, c301.red, 'middle', '700'))
  parts.push(somHTxt(320, 212, 'the release-and-superpose recipe: cut, measure the gap, push it shut', 11, c301.mid, 'middle'))
  return somHSvg(640, 230, 'Release and superpose: the primary structure with wall C removed swims 0.2 millimeters, the redundant force X pushes back 0.2 millimeters, superposition restores the wall', parts)
}

/* S1 — E1's delta ladder: the two-wall both-steel variant, +0.0612245 and
 * −0.0612245 closing to zero. */
const somHS1 = (): string => {
  const parts: string[] = []
  parts.push(somHLine(50, 150, 550, 150, c301.ink, 1.6, '4 3'))
  parts.push(somHRect(70, 120, 220, 18, c301.teal, '', 0, 2))
  parts.push(somHTxt(180, 133, 'segment 1: δ = +0.0612245 mm', 11, c301.white, 'middle', '700'))
  parts.push(somHRect(300, 120, 220, 18, c301.red, '', 0, 2))
  parts.push(somHTxt(410, 133, 'segment 2: δ = −0.0612245 mm', 11, c301.white, 'middle', '700'))
  parts.push(somHTxt(300, 60, 'E1: both-steel two-wall bar, P = 20 kN at the junction', 12, c301.tealInk, 'middle', '700'))
  parts.push(somHTxt(300, 82, 'R_A = 10204.0816 N, R_C = 9795.9184 N', 11.5, c301.ink, 'middle'))
  parts.push(somHTxt(300, 178, 'σ₁ = 40.8163 MPa (tension), σ₂ = −24.4898 MPa (compression)', 11, c301.tealInk, 'middle'))
  parts.push(somHTxt(300, 200, 'sum = 0.0612245 − 0.0612245 = 0 — the walls are rigid', 11.5, c301.amber, 'middle', '700'))
  return somHSvg(600, 218, 'Exercise E1 solution figure: the two segment elongations plus 0.0612245 and minus 0.0612245 millimeters closing to zero between rigid walls', parts)
}

/* S2 — E2's parallel share: steel 16000 N + brass 20000 N, δ 0.16 mm. */
const somHS2 = (): string => {
  const parts: string[] = []
  parts.push(somHRect(80, 36, 440, 16, c301.panel, c301.ink, 2, 3))
  parts.push(somHRect(180, 52, 44, 80, c301.teal, '', 0, 2))
  parts.push(somHTxt(202, 96, 'steel', 11, c301.white, 'middle', '700'))
  parts.push(somHRect(236, 52, 56, 80, c301.amber, '', 0, 2))
  parts.push(somHTxt(264, 96, 'brass', 11, c301.white, 'middle', '700'))
  parts.push(somHRect(80, 132, 440, 16, c301.panel, c301.ink, 2, 3))
  parts.push(somHRect(90, 170, 195, 22, c301.teal, '', 0, 3))
  parts.push(somHTxt(187, 185, 'steel 16000 N (44.44%)', 11, c301.white, 'middle', '700'))
  parts.push(somHRect(285, 170, 245, 22, c301.amber, '', 0, 3))
  parts.push(somHTxt(407, 185, 'brass 20000 N (55.56%)', 11, c301.white, 'middle', '700'))
  parts.push(somHTxt(300, 226, 'P = 36 kN at L = 400 mm; k_s 4.0e7, k_b 5.0e7 N', 11.5, c301.tealInk, 'middle', '700'))
  parts.push(somHTxt(300, 248, 'δ = 0.16 mm — one number, both members, the compatibility', 11, c301.amber, 'middle', '700'))
  return somHSvg(600, 266, 'Exercise E2 solution figure: steel and brass members sharing 36 kilonewtons as 16000 and 20000 newtons with common displacement 0.16 millimeters', parts)
}

export const lessonSom301: Lesson = {
  id: 'som-indeterminate-assemblies-compatibility',
  number: '3.1',
  title: 'Indeterminate Assemblies by Compatibility',
  concepts: ['statically indeterminate', 'compatibility equation', 'degree of redundancy', 'axial stiffness EA/L', 'parallel load share', 'rigid-wall reactions', 'misfit and prestrain', 'release-and-superpose', 'internal-force diagram', 'force-deformation relation'],
  objectives: [
    'Say precisely what makes an axial assembly statically indeterminate — more unknowns than equilibrium equations — and count the degree of redundancy.',
    'Run the three-step method (equilibrium, force-deformation, compatibility) on the two-wall stepped bar at the pinned geometry and read R_A 21600 N, N_AB +21.6 kN, N_BC −8.4 kN.',
    'Split a load between parallel members by the stiffness fraction law and compute both forces and the common displacement at the pinned census.',
    'Price a misfit assembly — loads that exist with no external force at all — from the gap the fastener closes.',
    'Use the release-and-superpose recipe as the general form of the method and verify it reproduces the direct algebra on the pinned witness.',
  ],
  prerequisites: ['som-deformation-elastic-plastic'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'para', text: 'Chapter 2 gave the vocabulary of deformation: Hooke\u2019s law for a single member, the strain census of the register, the laboratory that draws the diagram. Every problem there had one lucky property — the internal force in the member could be found from statics alone. Cut the member, draw the free body, sum the forces, read N. This chapter asks what happens when that luck runs out, and the answer is a method, not a trick. An assembly is said to be STATICALLY INDETERMINATE when its internal forces cannot be found from equilibrium alone — when the free-body diagram delivers fewer equations than there are unknowns. The missing equations are not lost; they are geometric. The members still have to FIT — their deformations must agree with the supports and with each other — and that agreement, written as algebra, is the COMPATIBILITY EQUATION.' },
    { kind: 'para', text: 'The chapter\u2019s central witness is deliberately small: a bar held between two rigid walls with a load applied partway along it. Statics gives one equation (the two wall reactions must sum with the applied load to zero) but there are two unknown reactions. One degree of redundancy — and one compatibility equation closes it: the walls are rigid, so the total change in length of the bar between them is exactly zero. That single geometric sentence, plus the force-deformation relation δ = NL/(EA) from chapter 2, turns an impossible statics problem into two easy equations in two unknowns. Every assembly this lesson prices — stepped bars, parallel members, misfit joints — rides the same three-step loop.' },
    { kind: 'figure', caption: 'The chapter\u2019s central witness: a stepped bar between rigid walls (steel AB: A₁ 300 mm², L₁ 400 mm; aluminum BC: A₂ 500 mm², L₂ 600 mm) with a 30 kN flange load at B — and its internal-force diagram, +21.6 kN tension in AB, −8.4 kN compression in BC.', svg: somHF1() },
    { kind: 'heading', text: 'When equilibrium runs out: counting the redundancy' },
    { kind: 'para', text: 'Start with the count, because the count tells you how much geometry you owe. For the witness bar, the unknowns are the two wall reactions R_A and R_C; planar axial statics along the bar\u2019s axis supplies exactly one independent equation. Unknowns (2) minus equations (1) leaves one — the bar is statically indeterminate to the FIRST DEGREE, and exactly one compatibility relation will be needed. The same count prices every assembly in this lesson: a parallel pair of members between rigid plates has two unknown member forces and one equilibrium equation (again first degree); a rigid plate hung from three members has three unknowns and two useful equations (second degree). The rule is worth memorizing as a definition: the DEGREE OF REDUNDANCY is the number of force unknowns in excess of the independent equilibrium equations, and the compatibility machinery must supply exactly that many geometric equations.' },
    { kind: 'callout', tone: 'definition', title: 'Statically indeterminate, first degree', text: 'An axial assembly is statically indeterminate to the first degree when one force unknown remains after equilibrium is exhausted. Its missing equation is geometric: the supports and members must deform COMPATIBLY — total stretch between rigid walls zero, common displacement across rigid plates, or a closed gap made up by the fastener. One redundant degree costs one compatibility equation; that is the whole price.' },
    { kind: 'para', text: 'Why not just trust statics with a guess? Because a wrong reaction silently corrupts every stress downstream — the bar would still be in equilibrium for one particular pair (R_A, R_C), just not the pair the PHYSICS selects. Equilibrium admits a whole family of solutions; compatibility picks the one member. This is the deep difference between determinate and indeterminate structures: in a determinate one, forces follow from statics and the material\u2019s stiffness never enters; in an indeterminate one, the load share DEPENDS on the stiffnesses — stiffer members take more of the load — which is why the material data (E for steel, E for aluminum) appears in the answer at all. It is also why indeterminate design is forgiving: a member that is a little over-stiff simply volunteers for a little more load.' },
    { kind: 'heading', text: 'The three-step method, on the witness bar' },
    { kind: 'para', text: 'Step 1 is equilibrium, written honestly with sign conventions. Take tension positive and let R_A and R_C be the magnitudes of the wall reactions. The flange load P = 30 kN points toward A. Summing axial forces along the bar: the internal force must jump at the flange by exactly P — the internal-force diagram is continuous everywhere except where a force is applied, where it steps by that force. If N_AB is the steel segment\u2019s internal force and N_BC the aluminum\u2019s, then N_AB − N_BC = P in the flange\u2019s neighborhood, and the wall reactions satisfy R_A + R_C = 30000 N. One equation, two unknowns — statics has said all it can say.' },
    { kind: 'para', text: 'Step 2 is the force-deformation relation, member by member. Each segment stretches or compresses by δ = NL/(EA) — chapter 2\u2019s whole harvest, applied twice with each segment\u2019s own area, length and modulus. The steel segment\u2019s flexibility is f₁ = L₁/(E₁A₁) = 400/(200000 × 300) = 6.6666667e-6 mm per newton; the aluminum\u2019s is f₂ = L₂/(E₂A₂) = 600/(70000 × 500) = 1.7142857e-5 mm per newton. Flexibility — displacement per unit force — is the natural bookkeeping unit here because the compatibility equation adds displacements, and flexible members contribute more displacement per newton of force they carry.' },
    { kind: 'derivation', title: 'The two-wall stepped bar, solved', statement: 'One equilibrium equation, one compatibility equation, two flexibilities — the full method on the central witness, every number riding the pin engine.', steps: [
      { label: 'Equilibrium', formula: 'R_A + R_C = P = 30000\\,\\text{N},\\quad N_{AB} = R_A,\\;\\; N_{BC} = R_A - P', explanation: 'With tension positive and the flange load pointing toward A, the steel segment carries R_A and the aluminum segment carries R_A − P. The two expressions share the same unknown — that is what makes the problem indeterminate.' },
      { label: 'Compatibility', formula: '\\delta_{AB} + \\delta_{BC} = f_1 R_A + f_2 (R_A - P) = 0', explanation: 'The walls are rigid, so the total length change of the assembly between them is exactly zero. The steel wants to stretch if R_A is tensile; the aluminum wants to shorten if R_A − P is negative; the sum must cancel.' },
      { label: 'Solve', formula: 'R_A (f_1 + f_2) = f_2 P \\;\\Rightarrow\\; R_A = \\frac{1.7142857\\text{e-}5 \\times 30000}{2.3809524\\text{e-}5} = 21600\\,\\text{N}', explanation: 'The algebra is one division: the aluminum\u2019s flexibility pulls the shared unknown up until the two segment deformations cancel. R_A comes out 21600 N — 21.6 kN — and R_C = P − R_A = 8400 N.' },
      { label: 'Internal forces and stresses', formula: 'N_{AB} = +21.6\\,\\text{kN},\\; N_{BC} = -8.4\\,\\text{kN};\\; \\sigma_{AB} = 72.0\\,\\text{MPa},\\; \\sigma_{BC} = -16.8\\,\\text{MPa}', explanation: 'The steel segment is stretched to 72.0 MPa (21600/300); the aluminum is compressed to −16.8 MPa (−8400/500). One flange load produced tension on one side and compression on the other — impossible to see from statics alone.' },
      { label: 'The check', formula: '\\delta_{AB} = 21.6\\text{e}3 \\times 6.6666667\\text{e-}6 = +0.144\\,\\text{mm},\\quad \\delta_{BC} = -8.4\\text{e}3 \\times 1.7142857\\text{e-}5 = -0.144\\,\\text{mm}', explanation: 'The two segment deformations are equal and opposite — +0.144 and −0.144 mm, summing to exactly zero. The compatibility equation is not an extra assumption; it is the geometry the walls impose, and the numbers obey it to the last decimal.' },
    ], result: 'R_A 21600 N and R_C 8400 N; the steel carries +21.6 kN (72.0 MPa), the aluminum −8.4 kN (−16.8 MPa); δ_AB +0.144 mm and δ_BC −0.144 mm close to zero — the method, end to end.' },
    { kind: 'figure', caption: 'The method as a loop: equilibrium at the joints, the force-deformation relation δ = NL/(EA) member by member, the geometric compatibility equation, then solve — with the count (unknowns − equations = degree) telling you how many compatibility equations you owe.', svg: somHF2() },
    { kind: 'callout', tone: 'insight', title: 'Where the load goes is a stiffness question', text: 'In the witness answer, the aluminum segment — softer per unit force (f₂ more than twice f₁) — carries LESS of the load\u2019s push-through and the steel more of the reaction. Indeterminate assemblies distribute force by stiffness, not by fairness. Double a member\u2019s axial stiffness EA/L and you have silently rewritten its job description. That is the physical content of the compatibility equation, and it is why the modulus — not just the area — enters every answer in this chapter.' },
    { kind: 'heading', text: 'Members in parallel: the stiffness-fraction law' },
    { kind: 'para', text: 'The second canonical assembly swaps series for parallel. A steel rod (A = 250 mm²) and an aluminum tube (A = 400 mm²) sit side by side between two rigid plates; both have length L = 500 mm; the plates are loaded by P = 44 kN along the common axis. The plates are rigid, so both members undergo the SAME displacement δ — that is the compatibility, and it is even simpler than the witness bar\u2019s. Equilibrium says the two member forces sum to the load: P_s + P_a = 44000 N. Two equations, two unknowns, and the solution has a beautiful one-line form: the load splits in proportion to the axial stiffnesses k = EA/L.' },
    { kind: 'derivation', title: 'The parallel share, from one common δ', statement: 'Equal displacement plus force balance gives the stiffness-fraction law — the load-share one-liner for every parallel assembly.', steps: [
      { label: 'The stiffnesses', formula: 'k_s = \\frac{E_s A_s}{L} = \\frac{200000 \\times 250}{500} = 5.0\\text{e}7\\,\\text{N},\\quad k_a = \\frac{70000 \\times 400}{500} = 2.8\\text{e}7\\,\\text{N}', explanation: 'Axial stiffness in newtons per millimeter of displacement. The steel rod is stiffer by the ratio 5.0e7/2.8e7 = 1.7857143 — despite the aluminum tube\u2019s larger area, because E dominates.' },
      { label: 'Compatibility', formula: '\\delta_s = \\delta_a = \\delta \\;\\Rightarrow\\; \\frac{P_s}{k_s} = \\frac{P_a}{k_a}', explanation: 'Rigid plates force one common displacement. This is the parallel twin of the witness bar\u2019s zero-sum: there the deformations cancelled; here they are equal.' },
      { label: 'The share', formula: 'P_s = P\\,\\frac{k_s}{k_s + k_a} = 44000 \\times 0.6410256 = 28205.1282\\,\\text{N},\\quad P_a = 44000 \\times 0.3589744 = 15794.8718\\,\\text{N}', explanation: 'The stiffness-fraction law. The steel takes 64.1026 percent of the load, the aluminum 35.8974 percent — the fractions are the stiffness bars of the assembly, and they always sum to one.' },
      { label: 'The common displacement', formula: '\\delta = \\frac{P_s}{k_s} = \\frac{28205.1282}{5.0\\text{e}7} = 0.2820513\\,\\text{mm}', explanation: 'Check it through the aluminum: 15794.8718/2.8e7 = 0.2820513 mm — the same number, which is the compatibility made visible. One displacement, two members, no argument.' },
      { label: 'The stresses', formula: '\\sigma_s = \\frac{28205.1282}{250} = 112.8205\\,\\text{MPa},\\quad \\sigma_a = \\frac{15794.8718}{400} = 39.4872\\,\\text{MPa}', explanation: 'The stiffer member takes more force AND may end up more stressed — here 112.8205 against 39.4872 MPa. Parallel design must check every member\u2019s stress, not just the total capacity.' },
    ], result: 'P_s 28205.1282 N (64.1026%), P_a 15794.8718 N (35.8974%), common δ 0.2820513 mm, stresses 112.8205 and 39.4872 MPa — the load went where the stiffness is.' },
    { kind: 'figure', caption: 'The parallel pair at the pinned census: steel rod A 250 mm² and aluminum tube A 400 mm² between rigid plates, 44 kN splitting 64.1026/35.8974 by stiffness, one common displacement δ = 0.2820513 mm.', svg: somHF3() },
    { kind: 'figure', caption: 'The stiffness-fraction map: each member\u2019s share of the load is its axial stiffness k = EA/L over the assembly\u2019s total — read shares off bar heights, no algebra needed once the members are parallel.', svg: somHF4() },
    { kind: 'callout', tone: 'theorem', title: 'The stiffness-fraction law', text: 'For n parallel axial members of stiffnesses k_i = E_iA_i/L_i between rigid plates carrying total load P: each member takes P_i = P·k_i/(k₁+…+k_n), and every member moves the same δ = P/(k₁+…+k_n). The law is the whole parallel theory: two members or twenty, the share is the stiffness fraction, and the design check is each member\u2019s stress P_i/A_i against its own allowable.' },
    { kind: 'heading', text: 'The misfit assembly: loads with no external force' },
    { kind: 'para', text: 'The third canonical assembly is the strangest and the most practical: an assembly that carries real member forces with NO external load at all. A steel bolt (A = 100 mm²) passes through an aluminum sleeve (A = 600 mm²); both are nominally 300 mm long, but the distance the head-to-nut pair must span is 0.15 mm larger than the free sleeve — a MISFIT. Tightening the nut closes the gap: the bolt stretches, the sleeve compresses, and the joint arrives at a self-equilibrated state. The compatibility is no longer zero-sum between walls or equality across plates — it is the GAP itself: bolt stretch plus sleeve compression must total exactly 0.15 mm, because that is the geometry the nut imposes.' },
    { kind: 'derivation', title: 'The misfit ledger', statement: 'One gap, two members, zero external force: the compatibility equation is the gap, and the forces follow.', steps: [
      { label: 'Equilibrium without loads', formula: 'F_{bolt} = F_{sleeve} = F \\;(\\text{the nut pulls one, squeezes the other})', explanation: 'With no external force, the bolt\u2019s tension and the sleeve\u2019s compression are equal and opposite — a pure internal pair. Statics is trivial here; ALL the content is in the geometry.' },
      { label: 'The flexibilities', formula: 'f_b = \\frac{300}{200000 \\times 100} = 1.5\\text{e-}5,\\quad f_{sl} = \\frac{300}{70000 \\times 600} = 7.1428571\\text{e-}6\\;\\text{mm/N}', explanation: 'Same bookkeeping as always: displacement per unit force. The slim bolt is nearly twice as flexible as the stubby sleeve — so it will take MORE of the deformation for the same force.' },
      { label: 'Compatibility is the gap', formula: 'F(f_b + f_{sl}) = 0.15 \\;\\Rightarrow\\; F = \\frac{0.15}{2.2142857\\text{e-}5} = 6774.1935\\,\\text{N}', explanation: 'The deformations must sum to the misfit — that sentence IS the equation. One division lands the self-equilibrated force: 6774.1935 N, tension in the bolt, compression in the sleeve.' },
      { label: 'The split of the gap', formula: '\\delta_b = 6774.1935 \\times 1.5\\text{e-}5 = 0.1016129\\,\\text{mm},\\quad \\delta_{sl} = 6774.1935 \\times 7.1428571\\text{e-}6 = 0.0483871\\,\\text{mm}', explanation: 'The bolt absorbs 0.1016129 mm of the 0.15 mm gap, the sleeve 0.0483871 — each in proportion to its flexibility. Sum: 0.1500000 exactly. The gap is the budget; flexibility is how it is spent.' },
      { label: 'The stresses', formula: '\\sigma_{bolt} = +\\frac{6774.1935}{100} = 67.7419\\,\\text{MPa},\\quad \\sigma_{sleeve} = -\\frac{6774.1935}{600} = -11.2903\\,\\text{MPa}', explanation: 'Real, designable stresses born from a wrench turn: the bolt works at 67.7419 MPa of tension, the sleeve at 11.2903 of compression — before any service load arrives. Preload is a load.' },
    ], result: 'F 6774.1935 N self-equilibrated; bolt +67.7419 MPa, sleeve −11.2903 MPa; δ_b 0.1016129 + δ_s 0.0483871 = the 0.15 mm misfit, spent strictly by flexibility.' },
    { kind: 'figure', caption: 'The misfit assembly at the pinned census: the nut closes a 0.15 mm gap; the bolt stretches 0.1016129 mm (67.7419 MPa tension) while the sleeve compresses 0.0483871 mm (−11.2903 MPa) — the deformations sum to the gap exactly.', svg: somHF5() },
    { kind: 'callout', tone: 'warn', title: 'Prestrain is a real load case', text: 'The misfit joint carries 6774.1935 N before anyone hangs anything on it. Designers meet this constantly — bolted flanges, press-fits, shrink-fits, cumulative fabrication tolerances — and the honest accounting is always the same: write the compatibility with the gap (or interference) as the right-hand side, spend it by flexibility, and ADD the prestrain stresses to the service-load stresses when checking the members. An assembly can be over-stressed by its own manufacturing, with no external force anywhere in the free-body diagram.' },
    { kind: 'heading', text: 'Release-and-superpose: the recipe behind the algebra' },
    { kind: 'para', text: 'The direct algebra of the witness bar hides a general recipe worth naming, because it scales to problems where the direct algebra gets tangled. RELEASE the redundant constraint — imagine sawing wall C off the witness bar. The assembly becomes determinate: primary structure, fixed at A only, carrying P at B. Compute the displacement the released end now makes — δ₀ = P·f₁ = 30000 × 6.6666667e-6 = 0.2 mm of free stretch, with the aluminum segment along for a rigid-body ride. Then apply the redundant itself: a unit force X at the released end produces displacement X·f_total per newton, where f_total = f₁ + f₂ = 2.3809524e-5 mm/N is the assembly\u2019s flexibility seen from the release. The real wall allows no motion, so the superposition must close the gap: X·f_total = δ₀, giving X = 0.2/2.3809524e-5 = 8400 N — the same R_C the direct algebra delivered. Cut, measure, push shut: every compatibility statement is that sentence wearing algebra.' },
    { kind: 'figure', caption: 'Release-and-superpose on the witness: the primary structure (wall C released) lets the end swim +0.2 mm; the redundant X pushes back; the compatibility statement δ₀ = X·f_total prices X at 8400 N — R_C returned by the recipe.', svg: somHF6() },
    { kind: 'table', caption: 'The three canonical assemblies and their compatibility statements — the whole chapter\u2019s machinery in one census.', head: ['assembly', 'unknowns vs equations', 'degree', 'the compatibility sentence', 'the witness answer'], rows: [
      ['two-wall stepped bar', '2 reactions, 1 equilibrium', '1', 'δ_AB + δ_BC = 0 (rigid walls)', 'R_A 21600 N, R_C 8400 N; δ ±0.144 mm'],
      ['parallel pair', '2 member forces, 1 equilibrium', '1', 'δ_s = δ_a (rigid plates)', '28205.1282 / 15794.8718 N; δ 0.2820513 mm'],
      ['misfit joint', '1 self-equilibrated pair', '0 statics / 1 geometry', 'δ_b + δ_s = the gap', 'F 6774.1935 N; gap spent 0.1016129 + 0.0483871'],
      ['three-bar flange', '3 member forces, 2 equilibrium', '2', 'common δ + symmetry', '22222.2222 / 15555.5556 N (exercises)'],
    ] },
    { kind: 'terms', items: [
      { term: 'Statically indeterminate', def: 'An assembly whose internal forces cannot be found from equilibrium alone — more force unknowns than independent equilibrium equations.' },
      { term: 'Degree of redundancy', def: 'The count of excess unknowns; one per missing equilibrium equation. Each degree costs exactly one compatibility equation to close.' },
      { term: 'Compatibility equation', def: 'The geometric statement the supports impose — zero total stretch between rigid walls, equal displacement across rigid plates, or a closed gap — written as an algebraic equation in the unknown forces.' },
      { term: 'Axial stiffness (k = EA/L)', def: 'Force per unit displacement of a member; the stiffness-fraction law splits parallel loads by k_i/Σk. The parallel witness\u2019s steel rod carries k = 5.0e7 N.' },
      { term: 'Flexibility (f = L/EA)', def: 'Displacement per unit force — the stiffness\u2019s reciprocal; the natural bookkeeping unit whenever deformations are added or subtracted in a compatibility sum.' },
      { term: 'Internal-force diagram (N-diagram)', def: 'The graph of N along the axis; continuous except at applied forces, where it jumps by exactly that force — the witness jumps 30 kN at the flange.' },
      { term: 'Misfit (prestrain)', def: 'A geometric discrepancy the assembly is forced to absorb; it generates self-equilibrated member forces with no external load — 6774.1935 N in the pinned bolt-sleeve joint.' },
      { term: 'Release-and-superpose', def: 'The general recipe: cut the redundant constraint, compute the free displacement δ₀ of the primary structure, then price the redundant X that closes it: X·f_total = δ₀.' },
      { term: 'Primary structure', def: 'The determinate remnant after releasing the redundant constraint; carries the applied loads and supplies the δ₀ that compatibility must undo.' },
      { term: 'Rigid support', def: 'A boundary that admits zero displacement — wall or plate — and therefore owns the compatibility equation rather than a force-deflection law.' },
      { term: 'Self-equilibrated state', def: 'A force system in equilibrium internally with zero resultant everywhere — the misfit joint\u2019s signature: the bolt\u2019s pull and the sleeve\u2019s push cancel on every cut.' },
      { term: 'Load share by stiffness', def: 'The physical law of indeterminate assemblies: stiffer members take more load, in exact proportion to EA/L — the reason moduli appear in the answers.' },
    ] },
    { kind: 'heading', text: 'Worked illustrations' },
    { kind: 'example', title: 'Count the degree, then name the equation you owe', steps: [
      'Split: three assemblies from the census — the two-wall bar, the parallel pair, the three-bar flange.',
      'Take the two-wall bar: unknowns R_A and R_C (2), equilibrium equations along the axis (1) — degree 1, owing δ_AB + δ_BC = 0.',
      'Take the parallel pair: unknowns P_s and P_a (2), equilibrium (1) — degree 1, owing δ_s = δ_a.',
      'Take the three-bar flange: unknowns in the three members (3), equilibrium gives the force sum plus (by symmetry) equal outer forces (2) — degree 2, owing the common-δ statement plus the symmetry sentence.',
      'Hence, the count is a contract: sign one compatibility equation per redundant degree and the problem is exactly determined.'],
      answer: 'Degrees 1, 1, 2; the owed equations are the zero-sum, the common-δ, and common-δ + symmetry respectively.' },
    { kind: 'example', title: 'The stiffness-fraction percentages, read off the census', steps: [
      'Split: the parallel pair\u2019s shares as percentages, from the pinned stiffnesses k_s 5.0e7 and k_a 2.8e7 N.',
      'Take the total: k_s + k_a = 7.8e7 N — the assembly\u2019s combined stiffness.',
      'Compute the steel fraction: 5.0e7/7.8e7 = 0.6410256 — 64.1026% of any load the plates carry.',
      'Compute the aluminum fraction: 2.8e7/7.8e7 = 0.3589744 — 35.8974%, and 64.1026 + 35.8974 = 100 exactly.',
      'Hence, the percentages are properties of the ASSEMBLY, not of the load: swap the 44 kN for any P and the split holds.'],
      answer: 'Steel 64.1026%, aluminum 35.8974% — fixed by EA/L alone, valid for every load this pair will ever carry.' },
    { kind: 'example', title: 'R_C by release-and-superpose, verified against the algebra', steps: [
      'Split: recover the witness bar\u2019s far-wall reaction without the simultaneous equations.',
      'Take the primary structure: wall C released; P = 30 kN at B stretches the steel alone by δ₀ = 30000 × 6.6666667e-6 = 0.2 mm.',
      'Compute the flexibility at the release: f_total = 6.6666667e-6 + 1.7142857e-5 = 2.3809524e-5 mm/N.',
      'Now, compatibility: X·f_total = δ₀, so X = 0.2/2.3809524e-5 = 8400 N.',
      'Check: the direct algebra gave R_C = P − R_A = 30000 − 21600 = 8400 N — the recipe and the algebra agree to the newton.'],
      answer: 'X = 8400 N — the release-and-superpose recipe reproduces R_C exactly; the compatibility equation is the recipe written as algebra.' },
    { kind: 'example', title: 'The same-material stepped bar — when only the areas differ', steps: [
      'Split: a two-wall bar with BOTH segments steel (A₁ 300, L₁ 400; A₂ 600, L₂ 800), P = 30 kN at the junction toward A.',
      'Take the flexibilities: f₁ = 400/(200000 × 300) = 6.6666667e-6; f₂ = 800/(200000 × 600) = 6.6666667e-6 — equal by the arithmetic accident 400/300 = 800/600.',
      'Compute the reaction: R_A = P·f₂/(f₁ + f₂) = 30000 × 0.5 = 15000 N — the load splits evenly between equal flexibilities.',
      'Now, the internal forces: N₁ = 15000 N tension, N₂ = −15000 N compression; stresses 50.0 and −25.0 MPa on 300 and 600 mm².',
      'Check the deformations: δ₁ = 15000 × 6.6666667e-6 = +0.1 mm; δ₂ = −15000 × 6.6666667e-6 = −0.1 mm — sum zero, the walls satisfied.'],
      answer: 'R_A 15000 N, σ 50.0 / −25.0 MPa, δ ±0.1 mm — equal flexibilities split everything evenly, regardless of the areas.' },
    { kind: 'example', title: 'The three-bar flange: degree two, closed by symmetry', steps: [
      'Split: a rigid plate hangs from two outer steel bars (A = 200 each) and one central aluminum bar (A = 400), all L = 300 mm, load P = 60 kN down the axis.',
      'Take equilibrium: 2P_o + P_m = 60000 N — one equation, three unknowns.',
      'Take symmetry: the outer bars are identical twins, so P_o(left) = P_o(right) — the second equilibrium-quality sentence.',
      'Compute the stiffnesses: k_o = 200000 × 200 = 4.0e7; k_m = 70000 × 400 = 2.8e7 N; the ratio k_m/k_o = 0.7.',
      'Now, compatibility: common δ means P_o/k_o = P_m/k_m, so P_m = 0.7·P_o; substituting: 2.7·P_o = 60000, P_o = 22222.2222 N, P_m = 15555.5556 N.',
      'Check: δ = 22222.2222 × 300/4.0e7 = 0.1666667 mm through the steel AND 15555.5556 × 300/2.8e7 = 0.1666667 mm through the aluminum — one displacement, three bars.'],
      answer: 'P_o 22222.2222 N each, P_m 15555.5556 N, common δ 0.1666667 mm; stresses 111.1111 (steel) and 38.8889 (aluminum) MPa.' },
    { kind: 'quiz', title: 'Check the method', items: [
      { q: 'What makes an axial assembly statically indeterminate?',
        options: ['the members are made of two different materials', 'the load is applied away from the midpoint', 'more force unknowns than independent equilibrium equations', 'the stresses exceed the yield strength anywhere', 'the members are shorter than one meter'],
        answer: 0,
        explain: 'Indeterminacy is a COUNT: unknowns minus equations. Two wall reactions and one axial equilibrium equation make the witness bar first-degree regardless of materials or load position; the material mix only matters because stiffness then decides the share.' },
      { q: 'In the witness bar (steel AB, aluminum BC, flange P = 30 kN toward A), the compatibility equation is',
        options: ['δ_AB + δ_BC = 0', 'δ_AB = δ_BC', 'δ_AB − δ_BC = 30 mm', 'δ_AB × δ_BC = 0', 'δ_AB = 2 δ_BC'],
        answer: 0,
        explain: 'Rigid walls admit zero total motion: the steel\u2019s stretch and the aluminum\u2019s contraction must cancel exactly — the pinned reads are +0.144 and −0.144 mm. Equality (option B) is the PARALLEL assembly\u2019s sentence, not the two-wall\u2019s.' },
      { q: 'Two members in parallel between rigid plates carry P together. The load split is decided by',
        options: ['the members\u2019 areas alone', 'each member\u2019s axial stiffness EA/L as a fraction of the total', 'the members\u2019 lengths alone', 'the load\u2019s magnitude', 'the order in which the members were assembled'],
        answer: 1,
        explain: 'Common displacement across rigid plates forces P_i/k_i to be the same for every member, so P_i = P·k_i/Σk. The witness split 64.1026/35.8974 rode k = EA/L, with E doing as much work as A.' },
      { q: 'The misfit joint (bolt A 100, sleeve A 600, L 300, gap 0.15 mm) closes with a self-equilibrated force of',
        options: ['4500 N', '15000 N', '6774.1935 N', '9677.4194 N', 'zero — no external force means no member force'],
        answer: 2,
        explain: 'F(f_b + f_sl) = 0.15 with f_b 1.5e-5 and f_sl 7.1428571e-6 mm/N gives F = 0.15/2.2142857e-5 = 6774.1935 N. Option E is the classic trap: no external force does NOT mean no member force — the geometry loads the joint.' },
      { q: 'Release-and-superpose prices the redundant X on the witness bar as',
        options: ['X = δ₀ / f_total = 0.2 / 2.3809524e-5 = 8400 N', 'X = P − R_A directly, with no compatibility step', 'X = δ₀ × f_total', 'X = P/2 by symmetry', 'X = δ₀ / f₁ only, ignoring the aluminum'],
        answer: 0,
        explain: 'The released end swims δ₀ = 0.2 mm; the redundant closes it at X per unit flexibility of the WHOLE assembly — both flexibilities sum to 2.3809524e-5 mm/N, so X = 8400 N = R_C. Option B skips the geometry; option D invents symmetry the bar does not own.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A two-wall bar has both segments steel (E 200000): segment 1 A₁ 250 mm², L₁ 300 mm; segment 2 A₂ 400 mm², L₂ 500 mm. A flange at the junction carries P = 20 kN toward wall A. Find both reactions and both segment stresses.',
          solution: ['Split: the witness recipe on a same-material bar.',
            'Take the flexibilities: f₁ = 300/(200000 × 250) = 6e-6; f₂ = 500/(200000 × 400) = 6.25e-6 mm/N.',
            'Compute R_A = P·f₂/(f₁ + f₂) = 20000 × 6.25e-6/1.225e-5 = 10204.0816 N; R_C = 9795.9184 N.',
            'Now, the stresses: σ₁ = 10204.0816/250 = 40.8163 MPa (tension); σ₂ = −9795.9184/400 = −24.4898 MPa (compression).',
            'Check the geometry: δ₁ = 10204.0816 × 6e-6 = +0.0612245 mm; δ₂ = −9795.9184 × 6.25e-6 = −0.0612245 mm — sum zero.'],
          answer: 'R_A 10204.0816 N, R_C 9795.9184 N; σ 40.8163 / −24.4898 MPa; δ ±0.0612245 mm close to zero.',
          figures: [{ caption: 'E1\u2019s delta ladder: +0.0612245 and −0.0612245 mm closing to zero between rigid walls, with the pinned reactions and stresses.', svg: somHS1() }] },
        { q: 'A steel rod (A = 200 mm²) and a brass tube (A = 500 mm², E = 100000 MPa) run in parallel between rigid plates, both L = 400 mm. The plates carry P = 36 kN. Split the load and find the common displacement.',
          solution: ['Split: the stiffness-fraction law.',
            'Take the stiffnesses: k_s = 200000 × 200 = 4.0e7; k_b = 100000 × 500 = 5.0e7 N.',
            'Compute the shares: P_s = 36000 × 4/9 = 16000 N; P_b = 36000 × 5/9 = 20000 N.',
            'Now, the common displacement: δ = P_s/k_s = 16000 × 400/4.0e7 = 0.16 mm.',
            'Check through the brass: 20000 × 400/5.0e7 = 0.16 mm — the same number, the compatibility made visible.'],
          answer: 'Steel 16000 N, brass 20000 N; common δ 0.16 mm; stresses 80.0 and 40.0 MPa.',
          figures: [{ caption: 'E2\u2019s parallel share: 16000/20000 N by the stiffness fractions 4/9 and 5/9, one common δ 0.16 mm.', svg: somHS2() }] },
        { q: 'On the witness bar\u2019s internal-force diagram, read the jump at the flange and explain what it equals.',
          solution: ['Split: read the N-diagram of the pinned witness.',
            'Take the two levels: N_AB = +21.6 kN (tension), N_BC = −8.4 kN (compression).',
            'Compute the jump: 21.6 − (−8.4) = 30 kN.',
            'Check the law: an internal-force diagram jumps at an applied force by exactly that force — here the flange\u2019s 30 kN.',
            'Hence, the diagram is a load map: every jump names a force and its location.'],
          answer: 'The jump is 30 kN — exactly the flange load; N-diagrams jump only at applied forces.' },
      ] },
      { level: 'L2', questions: [
        { q: 'A steel core (A = 150 mm²) runs inside a copper tube (A = 350 mm², E = 110000 MPa); both L = 600 mm between rigid plates. P = 50 kN. Find both member forces and the common displacement.',
          solution: ['Split: the stiffness-fraction law with copper\u2019s own modulus.',
            'Take the stiffnesses: k_core = 200000 × 150 = 3.0e7; k_tube = 110000 × 350 = 3.85e7 N.',
            'Compute the shares: P_core = 50000 × 3/6.85 = 21897.8102 N; P_tube = 50000 × 3.85/6.85 = 28102.1898 N.',
            'Now, δ = P_core × 600/3.0e7 = 0.4379562 mm.',
            'Check through the tube: 28102.1898 × 600/3.85e7 = 0.4379562 mm — consistent.'],
          answer: 'Core 21897.8102 N (σ 145.9854 MPa), tube 28102.1898 N (σ 80.2920 MPa); common δ 0.4379562 mm.' },
        { q: 'A misfit variant: steel bolt A 120 mm², aluminum sleeve A 480 mm², both L = 240 mm; the nut closes a 0.20 mm gap. Find the self-equilibrated force, both stresses, and how the gap is spent.',
          solution: ['Split: the misfit ledger on the variant geometry.',
            'Take the flexibilities: f_b = 240/(200000 × 120) = 1e-5; f_sl = 240/(70000 × 480) = 7.1428571e-6 mm/N.',
            'Compute F = 0.20/(1.7142857e-5) = 11666.6667 N.',
            'Now, the stresses: bolt 11666.6667/120 = 97.2222 MPa tension; sleeve −24.3056 MPa compression.',
            'Check the split: δ_b = 0.1166667 mm, δ_s = 0.0833333 mm; sum 0.2000000 — the gap, spent by flexibility.'],
          answer: 'F 11666.6667 N; σ +97.2222 / −24.3056 MPa; the 0.20 mm gap spends as 0.1166667 + 0.0833333.' },
        { q: 'The witness bar\u2019s aluminum segment is replaced by more steel (A₂ 600 mm², L₂ 800 mm), both segments E 200000, P = 30 kN at the junction toward A. Find R_A, both stresses, and the segment deformations.',
          solution: ['Split: the witness algebra on the all-steel geometry.',
            'Take the flexibilities: f₁ = 400/(200000 × 300) = 6.6666667e-6; f₂ = 800/(200000 × 600) = 6.6666667e-6 mm/N — equal.',
            'Compute R_A = 30000 × 0.5 = 15000 N; R_C = 15000 N.',
            'Now, the stresses: σ₁ = 15000/300 = 50.0 MPa; σ₂ = −15000/600 = −25.0 MPa.',
            'Check: δ₁ = +0.1 mm, δ₂ = −0.1 mm; sum zero — equal flexibilities split everything evenly.'],
          answer: 'R_A 15000 N; σ 50.0 / −25.0 MPa; δ ±0.1 mm — the areas moved the stresses but not the force split.' },
      ] },
      { level: 'L3', questions: [
        { q: 'State the stiffness-fraction law and verify the witness pair\u2019s percentages sum to one.',
          solution: ['Split: the law, then the arithmetic check.',
            'Take the law: P_i = P · k_i/(k₁ + … + k_n) with k_i = E_iA_i/L_i.',
            'Compute the witness fractions: 5.0e7/7.8e7 = 0.6410256 and 2.8e7/7.8e7 = 0.3589744.',
            'Now, the sum: 0.6410256 + 0.3589744 = 1.0000000 exactly.',
            'Hence, the fractions are a partition of the load — they sum to one for ANY parallel assembly, which is why the law needs no correction term.'],
          answer: 'P_i = P·k_i/Σk; 64.1026% + 35.8974% = 100% exactly — a load partition fixed by EA/L alone.' },
        { q: 'Re-derive R_A = 21600 N for the witness bar using the release-and-superpose recipe, naming each step.',
          solution: ['Split: release wall C, measure, close.',
            'Take the primary structure: bar fixed at A only; P = 30 kN at B stretches AB by δ₀ = 30000 × 6.6666667e-6 = 0.2 mm.',
            'Compute the assembly flexibility at the release: f_total = 6.6666667e-6 + 1.7142857e-5 = 2.3809524e-5 mm/N.',
            'Now, compatibility: X·f_total = δ₀ → X = 0.2/2.3809524e-5 = 8400 N (this is R_C).',
            'Check: R_A = P − R_C = 30000 − 8400 = 21600 N — the recipe returns the algebra\u2019s answer to the newton.'],
          answer: 'X = 8400 N closes the 0.2 mm gap; R_A = 21600 N follows — recipe and algebra agree exactly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A rigid plate hangs from two outer steel bars (A = 200 mm² each) and one central aluminum bar (A = 400 mm²), all L = 300 mm; P = 60 kN. Find all three member forces, the common displacement, and the stresses.',
          solution: ['Split: degree two, closed by symmetry + common δ.',
            'Take equilibrium: 2P_o + P_m = 60000 N.',
            'Compute the stiffnesses: k_o = 4.0e7, k_m = 2.8e7 N; the ratio 0.7.',
            'Now, compatibility: P_m = 0.7·P_o → 2.7·P_o = 60000 → P_o = 22222.2222 N, P_m = 15555.5556 N.',
            'Check: δ = 0.1666667 mm through every bar; σ_o = 111.1111 MPa, σ_m = 38.8889 MPa — three bars, one displacement.'],
          answer: 'Outer bars 22222.2222 N each (111.1111 MPa), center 15555.5556 N (38.8889 MPa); common δ 0.1666667 mm.' },
        { q: 'Explain why the material\u2019s modulus E appears in indeterminate axial answers but NOT in determinate ones.',
          solution: ['Split: contrast the two regimes.',
            'Take the determinate case: statics alone fixes N (cut and sum), so σ = N/A and δ = NL/EA — E only enters the DEFORMATION, never the force.',
            'Now, the indeterminate case: the compatibility equation contains δ_i = N_i·f_i, and f_i = L/EA — the geometry cannot be written without E.',
            'Compute the consequence: the load share P_i/P = k_i/Σk carries E_i in the numerator — stiffer material, bigger share (the witness\u2019s steel took 64.1026% because E_s 200000 dominates E_a 70000).',
            'Hence, E is the currency of indeterminate load-sharing: determinate members know their forces from statics; indeterminate members discover them from how much they resist moving.'],
          answer: 'E enters because compatibility sums E-dependent displacements; determinate forces never touch E.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: why can statics never alone solve the two-wall bar, and what exactly does the compatibility equation add?',
          solution: ['Split: the count, the family, the selector.',
            'Take the count: two unknown reactions, one axial equilibrium equation — a one-parameter FAMILY of equilibria exists (any R_A with R_C = P − R_A).',
            'Now, the trap: every family member satisfies force balance; a design built on a guessed member silently mis-stresses the segments.',
            'Take the selector: the walls are rigid, so the bar\u2019s total stretch must be exactly zero — a sentence about GEOMETRY, not forces.',
            'Compute its power: written in flexibilities it becomes f₁R_A + f₂(R_A − P) = 0, one linear equation that collapses the family to one point: R_A 21600 N.',
            'Hence, compatibility adds the missing physical law — that real members must fit their real supports — and the count (1° redundancy) promised exactly one such equation.'],
          answer: 'Statics leaves a one-parameter family; the rigid walls\u2019 zero-stretch sentence (δ_AB + δ_BC = 0) selects R_A 21600 N, R_C 8400 N — geometry completing equilibrium.' },
        { q: 'The prestrain essay: the pinned bolt-sleeve joint carries 6774.1935 N with zero external load. Explain where that force physically comes from and why it must appear in the design check.',
          solution: ['Split: the source, the ledger, the design duty.',
            'Take the source: the 0.15 mm misfit is stored geometry — the nut converts it into elastic deformation, stretching the bolt 0.1016129 mm and squeezing the sleeve 0.0483871 mm.',
            'Now, the ledger: the deformations sum to the gap (0.1500000 exactly) and the forces are equal-and-opposite (6774.1935 N each) — a self-equilibrated pair with no resultant anywhere.',
            'Take the design duty: service loads ADD to prestrain stresses; the bolt already works at 67.7419 MPa before its external job begins.',
            'Compute the margin loss: if the bolt\u2019s allowable is 250 MPa, preload has already spent 27.1% of it (67.7419/250).',
            'Hence, prestrain is a first-class load case: fabrication tolerances load members as surely as service does, and the compatibility ledger is how they are priced.'],
          answer: 'The nut spends the 0.15 mm gap as elastic deformation — bolt +67.7419 MPa, sleeve −11.2903 MPa — real stresses a design check must add to every service-load stress.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The general-recipe essay: state release-and-superpose as a universal algorithm for any first-degree axial assembly, then verify it reproduces BOTH the witness bar (R_C 8400 N) and exercise E1 (R_C 9795.9184 N).',
          solution: ['Split: the algorithm, then two verifications.',
            'Take the algorithm: (1) release the redundant constraint; (2) compute the primary structure\u2019s displacement δ₀ at the release under the real loads; (3) compute the assembly\u2019s flexibility f_total at the release; (4) close the gap X·f_total = δ₀.',
            'Verify on the witness: δ₀ = 30000 × 6.6666667e-6 = 0.2 mm; f_total = 2.3809524e-5 mm/N; X = 8400 N = R_C — matches the direct algebra.',
            'Verify on E1: δ₀ = 20000 × 6e-6 = 0.12 mm; f_total = 6e-6 + 6.25e-6 = 1.225e-5 mm/N; X = 0.12/1.225e-5 = 9795.9184 N = R_C — matches.',
            'Now, the generality: for degree n, release n constraints and solve n closure equations simultaneously — the method IS matrix flexibility analysis in embryo.',
            'Hence, compatibility is never a new physics per problem: it is one sentence — the real supports admit only the real motion — applied through a recipe that scales.'],
          answer: 'Cut, measure δ₀, close with X = δ₀/f_total: 8400 N and 9795.9184 N reproduced exactly; the recipe generalizes to any degree.' },
      ] },
    ] },
    { kind: 'para', text: 'One habit separates competent indeterminate analysis from fragile analysis: CHECK THE COMPATIBILITY NUMERICALLY. Every answer in this lesson closed its own loop — +0.144 and −0.144 summing to zero, 0.1016129 and 0.0483871 summing to the gap, 0.2820513 appearing through both members. The check costs one multiplication per member and catches sign slips, flexibility swaps and rounding drift in seconds. Run it every time; an indeterminate solution that has not closed its own geometric loop is a guess wearing algebra. And the loop closes in BOTH directions: given the forces, the deformations must reconstruct the imposed geometry; given only the geometry, the forces must fall out. A solution that passes one direction but not the other has a bookkeeping error hiding in the middle steps.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'Examination problems in this chapter almost always arrive wearing one of the three canonical costumes — the stepped bar between walls, the parallel pair under one load, the bolt-and-sleeve misfit — because each carries exactly one degree of redundancy and one clean compatibility sentence. The winning habit is to name the costume first, write its compatibility sentence second, and only then touch numbers: the witness bar\u2019s zero-sum, the parallel pair\u2019s common δ, the misfit\u2019s gap equation. Every pinned answer in this lesson — R_A 21600 N, the 64.1026/35.8974 split, F 6774.1935 N — came from that order, and the numbers fell out in one line of algebra each.' },
    { kind: 'callout', tone: 'insight', title: 'What the assembly remembers', text: 'A determinate member forgets its history: unload it and the forces vanish. An indeterminate assembly REMEMBERS — the residual misfit forces, the stiffness-imposed shares, the wall reactions all re-emerge from the same compatibility equations whether the load came from a machine, a temperature change, or a wrench. That is why the next lesson\u2019s thermal problems need no new theory at all: the walls forbid expansion, the compatibility ledger reopens, and the same three steps price the stress — with δ_T playing the role the misfit played here.' },
    { kind: 'para', text: 'The method now stands complete for mechanical loads: count the redundancy, write equilibrium, convert forces to deformations, impose the geometry, solve, and close the loop numerically. But assemblies live in rooms with seasons. Warm the witness bar and it wants to grow; the walls will not let it; something must give — and what gives is stress. The next lesson books that expansion honestly, as the second term of a two-term ledger every restrained member keeps.' },
  ],
}
