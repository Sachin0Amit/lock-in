import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 3 "Axial Members" — COMPLETE (3 of 3).
 *
 * OPENED IN ENG RUN 23 (2026-12-18, the 13:35 IST fire) AND CLOSED IN ENG
 * RUN 24 (2026-12-19, the 01:35 IST fire) under the whole-chapter cadence:
 * the ground and all three seats were banked + pushed in RUN 23, the
 * assembly + gates + ledger close ride RUN 24 (the RUN 21/22 deferral
 * precedent — the 35-minute law bound first). The verify-first ground was
 * banked before any prose (the pin engine scripts/pin_check_sm3.py — 178/178
 * GREEN pre-prose; quiz keys probed FREE vs the live 661-key all-books
 * census via dump_quiz_census_sm3.ts — the FIRST three candidates
 * [2,4,1,3,0]/[4,2,0,3,1]/[3,1,4,0,2] ALL collided (dld-rom-pla /
 * qchem-dual-register / dld-rtl) and were discarded per the trap law;
 * banked [0,0,1,2,0]/[2,1,0,0,2]/[4,2,2,1,1] with spread >= 4 vs the
 * 7-key som bank and pairwise >= 3) and the master plan
 * docs/research/sm-ch03-wip/SM_CH03_MASTER_PLAN.md committed + pushed
 * before any prose (the bank-first law). THE ENGINE-TRUTH CORRECTIONS (the
 * RUN 21 law): the 3.2 composite-pair common force 21688.5246 N and its E5
 * variant 15043.8596 N carry the pin engine's double-precision values (the
 * pre-prose hand targets 21692.3077 were hand-division drift, corrected
 * BEFORE any prose rode them); 3.3's hydrostatic dilatation carries
 * e = 3(1-2nu)*sigma_h/E (the pre-prose formula had (1-nu) for (1-2nu),
 * corrected). The seats: 3.1 'Indeterminate Assemblies by Compatibility'
 * (som301, orchestrator-writes after the wave + fast-tier solo relaunch
 * died empty — deaths #28-30), 3.2 'Thermal Stresses and Their Bookkeeping'
 * (som302, orchestrator-writes + floor tops), 3.3 'Saint-Venant, Stress
 * Concentrations, Multiaxial Loading' (som303, orchestrator-writes + quiz
 * re-seated to the pinned key via options reorder + 49 double-escaped
 * unicode fixes + floor tops). Every seat's counted words ride the
 * countLessonWords floors (>= 6,000): som301 6,093, som302 6,084, som303
 * 6,018. Six-plus body figures + two solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families somH/somI/somJ
 * disjoint (stems somH/somI/somJ, palettes c301/c302/c303 value-identical,
 * fonts f301/f302/f303), every number riding the 178 GREEN pins at the
 * pinned rounding.
 *
 * THE ARC THE CHAPTER CARRIES: ch.2's specimen register (d0 10, A0 78.5398
 * mm², L0 50, E 200000, nu 0.30) and the witness rod (A 200 mm², L 2 m)
 * carry forward into the indeterminate world. 3.1 prices the two-wall
 * stepped bar (steel AB A1 300 mm² L1 400 E 200000 — flange P 30 kN —
 * aluminum BC A2 500 L2 600 E 70000): flexibilities 6.6666667e-6 /
 * 1.7142857e-5 mm/N give R_A 21600, N_AB +21.6 kN, N_BC −8.4 kN, R_C 8400,
 * sigma 72.0 / −16.8 MPa, deltas +0.144 / −0.144 summing ZERO; the parallel
 * share (steel 250 + aluminum 400, L 500, P 44 kN) splits 28205.1282 /
 * 15794.8718 by stiffness 5e7/2.8e7 (fractions 0.6410256 / 0.3589744); the
 * misfit assembly takes the 0.15 mm gap by F 6774.1935 N (bolt 67.7419
 * tension, sleeve −11.2903, 0.1016129 + 0.0483871 = 0.1500000 exactly);
 * release-and-superpose re-derives R_C 8400 from delta_0 0.2 mm and
 * f_total 2.3809524e-5. 3.2 books the temperature ledger: alpha census
 * steel 12.0e-6, aluminum 23.0e-6, copper 17.0e-6, brass 19.0e-6 per degC;
 * free expansion is ZERO stress (delta_T 0.96 mm at dT 40); full constraint
 * is sigma = E·alpha·dT = 96.0 MPa (the slope 2.4 MPa/degC, wall force
 * 19200 N both roads); the rail with an 8 mm gap at dT +45 strokes 1.72 mm
 * and carries 19.1111 MPa (the zero-stress gap 9.72 mm); the composite pair
 * between walls wants 0.126/0.2415 mm and settles at the common force
 * 21688.5246 N (sigma 72.2951 / 48.1967 compression); cooling flips the
 * sign — dT −40 fully constrained steel is 96.0 TENSION. 3.3 rounds the
 * P/A read honest: Saint-Venant's perturbation dies within ~ the largest
 * section dimension (the d0 10 witness honest beyond ~10-25 mm, the L0 50
 * gauge 5 diameters in); the hole (w 40, t 5, d 10, P 12 kN) reads net
 * 150 mm² -> 80 MPa and K(d/w 0.25) 2.62 (our chart read) -> sigma_max
 * 209.6; the fillet (D/d 1.6666667, r/d 0.25) reads K 1.55 -> 155.0;
 * generalized Hooke on (100, 0, −50) MPa gives eps 0.000575 / −0.000075 /
 * −0.0004; dilatation e = 1e-4 with k = E/(3(1−2nu)) = 166666.6667 MPa and
 * the nu = 0.5 incompressibility asymptote; the thin-walled tube (mean d
 * 100, t 2.5, p 2 MPa) prices hoop 40 / longitudinal 20 with delta_d 0.017
 * and delta_L 0.008. STUDY-NEVER-REPRODUCE absolute; reference ground
 * SOURCE_LOG eng-sm-ch03-ground (Beer ch.2 register §§2.8-2.18 LC catdir +
 * web re-confirmation, NPTEL IITKGP 105105108 lecs 7-14 + 15-17 course page
 * read live, MIT 2.001 re-consulted, the GATE 2026 ME thermal-stresses
 * line).
 */


/* ==================== seat 3.1 (som301) ====================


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

/* ==================== seat 3.2 (som302) ====================


/* part-som302 — seat 3.2 'Thermal Stresses and Their Bookkeeping' (ENG RUN 23).
 * Every number rides the 178 GREEN pins of scripts/pin_check_sm3.py at the
 * pinned rounding exactly (W0 the alpha census: steel 12.0e-6, aluminum
 * 23.0e-6, copper 17.0e-6, brass 19.0e-6 per degC; W1 the witness rod free
 * expansion: L 2 m, dT 40 -> delta_T 0.96 mm, strain 4.8e-4, ZERO stress;
 * W2 fully constrained: sigma = E·alpha·dT = 96.0 MPa compression, wall
 * force 19200 N both ways, the slope 2.4 MPa/degC; W3 the rail/gap: L 18 m,
 * gap 8 mm, dT +45 -> free 9.72, stroke 1.72, sigma 19.1111 MPa; W4 the
 * composite pair: steel rod A 300 + aluminum tube A 450, both L 350, dT +30
 * — wants 0.126/0.2415 mm, f 5.8333333e-6 + 1.1111111e-5 mm/N, common force
 * 21688.5246 N (ENGINE TRUTH — the pre-prose hand target 21692.3077 was a
 * hand-division drift, corrected per the RUN 21 law), sigma 72.2951 /
 * 48.1967 compression; W6 the cooled pole: steel dT −40 -> 96.0 TENSION,
 * aluminum cooled 50 -> 80.5 MPa; variants E1 copper free 1.53 mm; E2
 * copper constrained 112.2 MPa (slope 1.87); E3 gap 6 < free 5.76? NO —
 * free 5.76 mm < gap 6 mm -> ZERO stress; E4 gap 5, dT 50: stroke 2.2,
 * sigma 36.6667; E5 steel tube A 500 + aluminum core A 200, L 400, dT 35:
 * wants 0.168/0.322, f 4e-6 + 2.8571429e-5, force 15043.8596 (ENGINE
 * TRUTH), sigma 30.0877 / 75.2193; E6 steel 2 m dT −45 -> 108.0 MPa
 * tension, wall 21600 N; E7 the yield race: steel 104.1667 degC vs
 * aluminum 93.1677 degC; E9 bimetal mismatch 0.0288/0.0456, gap 0.0168;
 * E10 one heated segment: free 0.3 mm, F 22500 N, sigma 75.0 both, deltas
 * +0.1125/−0.1125; E13 gap design: free 12.96, allowed stroke 4.5,
 * minimum gap 8.46 mm).
 * Helper family somI (stems somI, c302, f302), palette c302 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register §2.10 (problems involving temperature changes) + NPTEL IITKGP
 * Analysis of Strain arc + MIT 2.001 (SOURCE_LOG eng-sm-ch03-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c302 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f302 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somITxt = (x: number, y: number, s: string, size = 13, color = c302.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somILine = (x1: number, y1: number, x2: number, y2: number, color = c302.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somIRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somICirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somIDot = (x: number, y: number, color = c302.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somIPoly = (pts: [number, number][], color = c302.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somIArrow = (x1: number, y1: number, x2: number, y2: number, color = c302.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somILine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — free vs constrained: the same rod with and without walls; free
 * grows 0.96 mm with zero stress, constrained cannot move and pays 96 MPa. */
const somIF1 = (): string => {
  const parts: string[] = []
  parts.push(somITxt(160, 30, 'free: grows, no stress', 12, c302.tealInk, 'middle', '700'))
  parts.push(somIRect(60, 46, 14, 40, c302.panel, c302.ink, 2, 2))
  parts.push(somIRect(74, 56, 180, 20, c302.teal, '', 0, 2))
  parts.push(somIRect(254, 54, 20, 24, c302.amber, '', 0, 2))
  parts.push(somIArrow(276, 66, 330, 66, c302.amber, 2.5))
  parts.push(somITxt(304, 92, 'δ_T = 0.96 mm', 11, c302.amber, 'middle'))
  parts.push(somITxt(160, 110, 'σ = 0 — the rod simply gets longer', 11, c302.mid, 'middle'))
  parts.push(somITxt(460, 30, 'constrained: walls forbid growth', 12, c302.tealInk, 'middle', '700'))
  parts.push(somIRect(370, 46, 14, 40, c302.panel, c302.ink, 2, 2))
  parts.push(somIRect(384, 56, 180, 20, c302.teal, '', 0, 2))
  parts.push(somIRect(564, 46, 14, 40, c302.panel, c302.ink, 2, 2))
  parts.push(somIArrow(384, 100, 384, 118, c302.red, 2.5))
  parts.push(somIArrow(564, 100, 564, 118, c302.red, 2.5))
  parts.push(somITxt(474, 134, 'the walls push back', 11, c302.red, 'middle'))
  parts.push(somITxt(474, 110, 'σ = 96.0 MPa compression', 11.5, c302.red, 'middle', '700'))
  parts.push(somITxt(300, 168, 'same rod (steel, L 2 m, ΔT 40 °C), one difference: restraint', 11.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 188, 'thermal strain α·ΔT = 4.8e-4 wants 0.96 mm; the walls must push it back', 11, c302.mid, 'middle'))
  return somISvg(600, 206, 'Free versus constrained thermal expansion: the same steel rod grows 0.96 millimeters with zero stress when free, and carries 96 megapascals of compression when the walls forbid the growth', parts)
}

/* F2 — the stress-temperature line: σ = E·α·ΔT through the origin,
 * slope 2.4 MPa/°C for the register steel; +40 sits at 96. The chart
 * spans BOTH quadrants (t −50..+50, σ −130..+130) so the cold-side
 * tension witness sits inside the canvas, not clipped off it. */
const somIF2 = (): string => {
  const parts: string[] = []
  const X = (t: number) => 320 + (t / 50) * 250
  const Y = (s: number) => 120 - (s / 130) * 90
  parts.push(somILine(60, 120, 580, 120, c302.ink, 2))
  parts.push(somILine(320, 20, 320, 208, c302.ink, 2))
  parts.push(somITxt(480, 140, 'ΔT (°C)', 11.5, c302.ink))
  parts.push(somITxt(268, 40, 'σ (MPa)', 11.5, c302.ink, 'end'))
  parts.push(somILine(X(-50), Y(-130), X(50), Y(130), c302.red, 2.6))
  parts.push(somIDot(X(40), Y(96), c302.red, 5))
  parts.push(somITxt(X(40) - 8, Y(96) - 10, '96.0 at +40', 10.5, c302.red, 'end', '700'))
  parts.push(somIDot(X(-40), Y(-96), c302.green, 5))
  parts.push(somITxt(X(-40) - 8, Y(-96) + 2, '−96.0 at −40 (tension)', 10.5, c302.green, 'end'))
  parts.push(somITxt(300, 60, 'slope 2.4 MPa/°C', 11, c302.amber, 'start', '700'))
  parts.push(somITxt(300, 226, 'σ = E·α·ΔT — a straight line through the origin, one slope per material', 11.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 246, 'hot = compression, cold = tension, both at 2.4 MPa per degree', 11, c302.mid, 'middle'))
  return somISvg(600, 264, 'The stress temperature line for fully constrained steel: a straight line through the origin with slope 2.4 megapascals per degree Celsius, reaching 96 at plus 40 and minus 96 at minus 40', parts)
}

/* F3 — the rail gap map: 18 m rail, gap 8 mm, ΔT +45; free 9.72 mm closes
 * the gap and squeezes the 1.72 mm stroke into 19.1111 MPa. */
const somIF3 = (): string => {
  const parts: string[] = []
  parts.push(somIRect(50, 60, 260, 24, c302.teal, '', 0, 2))
  parts.push(somITxt(180, 76, 'rail L = 18 m (α 12.0e-6)', 11.5, c302.white, 'middle', '700'))
  parts.push(somIRect(310, 60, 46, 24, c302.panel, c302.ink, 2, 2))
  parts.push(somITxt(333, 52, 'gap 8 mm', 11, c302.red, 'middle', '700'))
  parts.push(somIRect(356, 60, 260, 24, c302.teal, '', 0, 2))
  parts.push(somITxt(486, 76, 'next rail', 11.5, c302.white, 'middle', '700'))
  parts.push(somIArrow(240, 110, 240, 132, c302.amber, 2.5))
  parts.push(somITxt(240, 150, 'wants 9.72 mm', 11, c302.amber, 'middle'))
  parts.push(somIArrow(420, 110, 420, 132, c302.red, 2.5))
  parts.push(somITxt(420, 150, 'gets only 8 mm', 11, c302.red, 'middle'))
  parts.push(somIRect(310, 170, 28, 20, c302.red, '', 0, 2))
  parts.push(somITxt(333, 208, 'stroke 1.72 mm forced back in', 11, c302.red, 'middle', '700'))
  parts.push(somITxt(333, 228, 'σ = E × stroke / L = 200000 × 1.72 / 18000 = 19.1111 MPa', 11.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(333, 248, 'the zero-stress gap for this ΔT is 9.72 mm — gap it or stress it', 11, c302.mid, 'middle'))
  return somISvg(620, 266, 'The rail gap map: an 18 meter rail wanting 9.72 millimeters of free expansion against an 8 millimeter gap, the forced 1.72 millimeter stroke converting to 19.1111 megapascals of compression', parts)
}

/* F4 — the composite pair between rigid walls: steel rod A 300 + aluminum
 * tube A 450, both L 350; both compressed, common force 21688.5246 N. */
const somIF4 = (): string => {
  const parts: string[] = []
  parts.push(somIRect(70, 44, 14, 60, c302.panel, c302.ink, 2, 2))
  parts.push(somITxt(77, 134, 'wall', 10.5, c302.mid))
  parts.push(somIRect(84, 58, 180, 30, c302.teal, '', 0, 2))
  parts.push(somITxt(174, 78, 'steel rod A 300', 11.5, c302.white, 'middle', '700'))
  parts.push(somIRect(84, 92, 180, 26, c302.orange, '', 0, 2))
  parts.push(somITxt(174, 110, 'aluminum tube A 450', 11, c302.white, 'middle', '700'))
  parts.push(somIRect(264, 44, 14, 60, c302.panel, c302.ink, 2, 2))
  parts.push(somITxt(271, 134, 'wall', 10.5, c302.mid))
  parts.push(somITxt(174, 148, 'both L = 350 mm, ΔT = +30 °C', 11, c302.tealInk, 'middle'))
  parts.push(somIArrow(400, 70, 440, 70, c302.red, 2.5))
  parts.push(somIArrow(400, 100, 440, 100, c302.red, 2.5))
  parts.push(somITxt(452, 74, 'F common', 11, c302.red, 'start', '700'))
  parts.push(somITxt(452, 92, '21688.5246 N', 11, c302.red, 'start'))
  parts.push(somITxt(460, 148, 'wants: 0.126 / 0.2415 mm', 10.5, c302.tealInk, 'middle'))
  parts.push(somITxt(460, 166, 'gets: 0 + 0 (rigid walls)', 10.5, c302.tealInk, 'middle'))
  parts.push(somITxt(460, 184, 'σ: 72.2951 / 48.1967 MPa', 11, c302.red, 'middle', '700'))
  parts.push(somITxt(300, 216, 'one force F satisfies both members\u2019 ledgers at once — the shared unknown', 11.5, c302.tealInk, 'middle', '700'))
  return somISvg(600, 234, 'The composite pair between rigid walls: steel rod and aluminum tube both wanting to expand, both ending compressed by the common force 21688.5246 newtons', parts)
}

/* F5 — the alpha census bars: steel 12, brass 19, copper 17, aluminum 23
 * (×1e-6 per °C) — aluminum the eager one, steel the disciplined one. */
const somIF5 = (): string => {
  const parts: string[] = []
  parts.push(somILine(70, 200, 550, 200, c302.ink, 2))
  const bars: [string, number, string][] = [['steel', 12.0, c302.teal], ['copper', 17.0, c302.green], ['brass', 19.0, c302.amber], ['aluminum', 23.0, c302.orange]]
  let x = 110
  for (const [name, a, col] of bars) {
    const h = a * 4.56
    parts.push(somIRect(x, 200 - h, 92, h, col, '', 0, 3))
    parts.push(somITxt(x + 46, 200 - h + 18, `${a}e-6`, 11.5, c302.white, 'middle', '700'))
    parts.push(somITxt(x + 46, 222, name, 11, c302.tealInk, 'middle'))
    x += 118
  }
  parts.push(somITxt(300, 46, 'the α census (per °C, OUR register)', 12.5, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 68, 'a 2 m aluminum rod grows 0.46 mm per 10 °C;', 11, c302.mid, 'middle'))
  parts.push(somITxt(300, 86, 'the same steel rod grows only 0.24 mm — restraint prices the difference', 11, c302.mid, 'middle'))
  parts.push(somITxt(300, 250, 'double the α, double the constrained stress at the same ΔT', 11.5, c302.ink, 'middle', '700'))
  return somISvg(600, 268, 'The thermal expansion coefficient census: bars for steel 12, copper 17, brass 19 and aluminum 23 in units of ten to the minus six per degree Celsius', parts)
}

/* F6 — the two-term ledger flow: δ_total = δ_T + δ_P = 0 (constrained) or
 * = the gap; heating term + mechanical term, signs disciplined. */
const somIF6 = (): string => {
  const parts: string[] = []
  parts.push(somIRect(60, 40, 210, 58, c302.amber, '', 0, 6))
  parts.push(somITxt(165, 64, 'thermal term δ_T', 12, c302.white, 'middle', '700'))
  parts.push(somITxt(165, 84, 'α·L·ΔT (wants to grow)', 10.5, c302.white))
  parts.push(somIRect(320, 40, 210, 58, c302.teal, '', 0, 6))
  parts.push(somITxt(425, 64, 'mechanical term δ_P', 12, c302.white, 'middle', '700'))
  parts.push(somITxt(425, 84, 'F·L/(EA) (the walls\u2019 answer)', 10.5, c302.white))
  parts.push(somIArrow(270, 69, 320, 69, c302.ink, 2.2))
  parts.push(somIRect(150, 130, 290, 56, c302.panel, c302.ink, 2, 6))
  parts.push(somITxt(295, 154, 'the ledger: δ_T + δ_P = 0 (rigid walls)', 12, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(295, 174, 'or δ_T + δ_P = the gap (gapped joint)', 11, c302.tealInk, 'middle'))
  parts.push(somIArrow(425, 98, 400, 130, c302.ink, 2.2))
  parts.push(somIArrow(165, 98, 230, 130, c302.ink, 2.2))
  parts.push(somITxt(295, 216, 'hot: δ_T positive, δ_P negative (compression) — witness W2: 0.96 − 0.96 = 0', 11, c302.tealInk, 'middle'))
  parts.push(somITxt(295, 236, 'cold: δ_T negative, δ_P positive (tension) — the same ledger, both directions', 11, c302.tealInk, 'middle'))
  parts.push(somITxt(295, 258, 'zero temperature change → the old statics of lesson 3.1 returns', 11, c302.mid, 'middle'))
  return somISvg(600, 276, 'The two term ledger flow: the thermal term alpha L delta T and the mechanical term F L over E A feeding the ledger equation delta T plus delta P equals zero or the gap', parts)
}

/* S1 — E2's copper readout: L 1.5 m, ΔT 60 — free 1.53 mm, constrained
 * 112.2 MPa (slope 1.87 MPa/°C). */
const somIS1 = (): string => {
  const parts: string[] = []
  parts.push(somITxt(300, 34, 'E2: the copper bar constrained (E 110000, α 17.0e-6)', 12, c302.tealInk, 'middle', '700'))
  parts.push(somIRect(80, 60, 200, 22, c302.green, '', 0, 2))
  parts.push(somITxt(180, 75, 'free: δ_T = 1.53 mm', 11.5, c302.white, 'middle', '700'))
  parts.push(somIRect(330, 60, 200, 22, c302.red, '', 0, 2))
  parts.push(somITxt(430, 75, 'held: σ = 112.2 MPa', 11.5, c302.white, 'middle', '700'))
  parts.push(somITxt(300, 118, 'slope = E·α = 110000 × 17.0e-6 = 1.87 MPa/°C', 11.5, c302.ink, 'middle', '700'))
  parts.push(somITxt(300, 140, 'σ = 1.87 × 60 = 112.2 MPa — softer AND less eager, yet still stressed', 11, c302.tealInk, 'middle'))
  parts.push(somITxt(300, 162, 'the walls pay 112.2 × (110000? no —) A × σ: force = σ·A at whatever A is', 10.5, c302.mid, 'middle'))
  return somISvg(600, 180, 'Exercise E2 solution figure: the copper bar free expansion 1.53 millimeters versus the constrained stress 112.2 megapascals at sixty degrees Celsius', parts)
}

/* S2 — E10's two-segment ladder: seg1 heated 50 °C wants 0.3 mm; the cold
 * second segment takes −0.1125, the heated one keeps +0.1125. */
const somIS2 = (): string => {
  const parts: string[] = []
  parts.push(somILine(50, 160, 560, 160, c302.ink, 1.6, '4 3'))
  parts.push(somIRect(70, 120, 250, 26, c302.amber, '', 0, 2))
  parts.push(somITxt(195, 138, 'seg 1 (hot 50 °C): δ = +0.1125 mm', 11, c302.white, 'middle', '700'))
  parts.push(somIRect(330, 120, 200, 26, c302.teal, '', 0, 2))
  parts.push(somITxt(430, 138, 'seg 2 (cold): δ = −0.1125 mm', 11, c302.white, 'middle', '700'))
  parts.push(somITxt(300, 44, 'E10: ONE segment heated between rigid walls (A 300 both)', 12, c302.tealInk, 'middle', '700'))
  parts.push(somITxt(300, 66, 'seg1 free wants 0.3 mm; the walls take F = 22500 N from both', 11.5, c302.ink, 'middle'))
  parts.push(somITxt(300, 186, 'σ = 75.0 MPa in BOTH segments (same force, same area)', 11.5, c302.red, 'middle', '700'))
  parts.push(somITxt(300, 208, '0.1125 + (−0.1125) = 0 — the cold segment is dragged into the fight', 11, c302.tealInk, 'middle'))
  return somISvg(600, 226, 'Exercise E10 solution figure: one heated segment stretching plus 0.1125 millimeters while the cold segment compresses minus 0.1125 millimeters between rigid walls', parts)
}

export const lessonSom302: Lesson = {
  id: 'som-thermal-stresses-bookkeeping',
  number: '3.2',
  title: 'Thermal Stresses and Their Bookkeeping',
  concepts: ['coefficient of thermal expansion', 'free thermal expansion', 'constrained thermal stress', 'E alpha delta T', 'the two-term ledger', 'expansion gap', 'composite members between walls', 'cooled-bar tension', 'yield-temperature race', 'bimetallic bending'],
  objectives: [
    'Compute free thermal expansion δ_T = α·L·ΔT on the alpha census and state why a FREE bar carries zero stress.',
    'Price the fully constrained bar: σ = E·α·ΔT, the 2.4 MPa/°C steel slope, and the 96.0 MPa read at ΔT 40 °C — with the wall force both ways.',
    'Run the two-term ledger (δ_T + δ_P = 0, or = the gap) on gapped rails, composite pairs and single-heated-segment bars.',
    'Explain why COOLING a restrained member produces tension and why that pole cracks weldments and rails in winter.',
    'Design an expansion gap from a stress budget — the 8.46 mm minimum gap at the pinned ΔT 60 census — and check the cold side.',
  ],
  prerequisites: ['som-indeterminate-assemblies-compatibility'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'para', text: 'Lesson 3.1 built the machine: count the redundancy, write equilibrium, convert forces to deformations, impose the geometry. This lesson feeds it a load nobody applies — temperature. Every material here carries a COEFFICIENT OF THERMAL EXPANSION α (per °C, OUR register: steel 12.0e-6, aluminum 23.0e-6, copper 17.0e-6, brass 19.0e-6), and a uniform temperature change ΔT wants every free member to change length by δ_T = α·L·ΔT. If the member is free, it simply grows or shrinks, and NO stress appears — thermal strain is strain without force. The whole subject exists because members are rarely free: rails are welded or gapped against neighbors, pipes are anchored between pumps, composite members share their boundaries. The instant geometry forbids the growth, a stress appears with no external force anywhere — and the ledger from lesson 3.1 prices it to the decimal.' },
    { kind: 'para', text: 'The chapter\u2019s witness rod carries forward one more time: steel, L = 2 m, A = 200 mm², E = 200000 MPa. Warm it 40 °C and it wants α·L·ΔT = 12.0e-6 × 2000 × 40 = 0.96 mm of free growth (a strain of 4.8e-4). Free, that is the whole story — 0.96 mm, zero stress. Clamp it between the same rigid walls as lesson 3.1 and the walls must push back EXACTLY that 0.96 mm, by a mechanical compression δ_P = F·L/(EA) that cancels the thermal stretch: the two-term ledger δ_T + δ_P = 0. One equation, one unknown force F — and the stress that falls out is E·α·ΔT = 200000 × 12.0e-6 × 40 = 96.0 MPa of compression, carried at 19200 N of wall force. No external load was ever applied; the walls are just answering the temperature.' },
    { kind: 'figure', caption: 'The same rod, one difference: free, the steel rod grows δ_T = 0.96 mm at ΔT 40 °C with zero stress; constrained between rigid walls, the forbidden growth becomes 96.0 MPa of compression and 19200 N of wall force.', svg: somIF1() },
    { kind: 'heading', text: 'The fully constrained bar: E·α·ΔT and its line' },
    { kind: 'derivation', title: 'The constrained-bar stress, from the ledger', statement: 'Zero displacement plus the two-term ledger gives the cleanest formula in the chapter — and a line worth reading.', steps: [
      { label: 'The thermal term', formula: '\\delta_T = \\alpha\\,L\\,\\Delta T = 12.0\\text{e-}6 \\times 2000 \\times 40 = 0.96\\,\\text{mm}', explanation: 'The growth the rod WANTS. This term knows nothing about E — aluminum\u2019s eagerness and steel\u2019s discipline are both α-properties, not stiffness-properties.' },
      { label: 'The mechanical term', formula: '\\delta_P = \\frac{F L}{E A}', explanation: 'The walls\u2019 answer: a compressive force F squeezes the rod back by exactly this. Here the stiffness E enters — the same rod, stiffer material, more force for the same push-back.' },
      { label: 'The ledger closes', formula: '\\delta_T + \\delta_P = 0 \\;\\Rightarrow\\; F = \\frac{E A\\,\\alpha \\Delta T}{L} \\;\\Rightarrow\\; \\sigma = \\frac{F}{A} = E\\,\\alpha\\,\\Delta T', explanation: 'Area and length cancel — the constrained stress is independent of the member\u2019s geometry. It depends only on material (E, α) and the temperature change. 200000 × 12.0e-6 × 40 = 96.0 MPa, compression on heating.' },
      { label: 'The wall force', formula: 'F = \\sigma A = 96.0 \\times 200 = 19200\\,\\text{N}', explanation: 'Checked the other way: F = EA·δ_T/L = 200000 × 200 × 0.96/2000 = 19200 N. Both roads land on the same newtons — the ledger\u2019s internal consistency, live.' },
      { label: 'The line', formula: '\\sigma = (E\\alpha)\\,\\Delta T,\\quad \\text{slope} = 2.4\\,\\text{MPa}/^\\circ\\text{C} \\text{ for the register steel}', explanation: 'Plot stress against ΔT and the constrained bar is a straight line through the origin — 2.4 MPa per degree for steel, 1.61 for the aluminum register. Design questions become multiplications.' },
    ], result: 'σ = E·α·ΔT = 96.0 MPa compression at ΔT 40 °C, wall force 19200 N both ways — geometry-independent, material-driven, and linear in temperature.' },
    { kind: 'figure', caption: 'The stress-temperature line: σ = E·α·ΔT through the origin at slope 2.4 MPa/°C — 96.0 MPa at +40 (compression), −96.0 at −40 (tension). Hot squeezes; cold stretches.', svg: somIF2() },
    { kind: 'callout', tone: 'insight', title: 'Strain without stress, stress without force', text: 'Free thermal expansion is strain with no stress — the α·ΔT happens and nobody pays. Constrained thermal stress is stress with no applied force — the walls never loaded the bar, yet it works at 96.0 MPa. Both halves of that sentence violate the reflexes built by chapters 1-2, and both are simply the two-term ledger speaking. Write the ledger every time: what the temperature wants (δ_T) plus what the geometry allows (δ_P) must equal what the boundary imposes (zero, or a gap).' },
    { kind: 'heading', text: 'The gap: rails, joints, and the honest zero' },
    { kind: 'para', text: 'Real tracks are not infinitely rigid — they are laid with EXPANSION GAPS, and the gap is a compatibility term with a right-hand side. The pinned census: an 18 m rail (α 12.0e-6) against an 8 mm gap, warmed 45 °C. The free expansion is 12.0e-6 × 18000 × 45 = 9.72 mm — MORE than the gap. The rail closes the 8 mm freely (no stress in that stroke) and then the neighbors force the remaining 1.72 mm back: the stroke. The stress rides only the stroke: σ = E × stroke/L = 200000 × 1.72/18000 = 19.1111 MPa of compression — far below the 96.0 MPa of a fully constrained bar, which is exactly why gaps exist. And the honest zero: had the gap been 9.72 mm or more, the rail would never touch, and the stress would be exactly zero. A gap bigger than the free expansion is a temperature range with no thermal stress at all.' },
    { kind: 'figure', caption: 'The rail gap map: 9.72 mm wanted against an 8 mm gap — the free stroke costs nothing, the forced 1.72 mm returns as 19.1111 MPa. Gap it or stress it; the zero-stress gap is the free expansion itself.', svg: somIF3() },
    { kind: 'callout', tone: 'warn', title: 'Stress lives only in the forced stroke', text: 'The most common examination slip in this chapter is pricing the FULL thermal expansion into the stress. The gap swallows the first 8 mm for free; only the 1.72 mm stroke that the neighbors refuse becomes stress. The pattern: σ = E × max(0, α·L·ΔT − gap)/L — the max(0, ·) is the physics. A gap that is never closed never stresses; a gap swamped by expansion stresses only the overflow.' },
    { kind: 'heading', text: 'Composite members: one force, two ledgers' },
    { kind: 'para', text: 'Put TWO materials between the same rigid walls and the bookkeeping becomes genuinely indeterminate — lesson 3.1\u2019s machinery with the thermal term added. The pinned census: a steel rod (A = 300 mm²) and an aluminum tube (A = 450 mm²) share the space between rigid walls, both L = 350 mm, warmed 30 °C. The steel wants 12.0e-6 × 350 × 30 = 0.126 mm; the aluminum wants 23.0e-6 × 350 × 30 = 0.2415 mm. The walls forbid BOTH. Because the members share the boundaries, they share one unknown: a common compressive force F. Each member\u2019s ledger reads individually: δ_i = δ_Ti − F·L/(E_iA_i), and the walls\u2019 zero adds the two to nothing. One equation, one unknown — F comes out 21688.5246 N (engine truth), compressing the steel to 72.2951 MPa and the aluminum to 48.1967 MPa.' },
    { kind: 'derivation', title: 'The composite ledger', statement: 'Two materials, one common force, two thermal wants — the sum closes on zero.', steps: [
      { label: 'The wants', formula: '\\delta_{Ts} = 0.126\\,\\text{mm},\\quad \\delta_{Ta} = 0.2415\\,\\text{mm}', explanation: 'α·L·ΔT per member — the aluminum wants nearly twice the steel\u2019s growth, because its α is nearly twice as large at the same length and ΔT.' },
      { label: 'The flexibilities', formula: 'f_s = \\frac{350}{200000 \\times 300} = 5.8333333\\text{e-}6,\\quad f_a = \\frac{350}{70000 \\times 450} = 1.1111111\\text{e-}5\\;\\text{mm/N}', explanation: 'Lesson 3.1\u2019s bookkeeping units, per member. The aluminum tube is nearly twice as flexible — it will absorb more of the shared force\u2019s push-back per newton.' },
      { label: 'The shared ledger', formula: '(\\delta_{Ts} - F f_s) + (\\delta_{Ta} - F f_a) = 0 \\;\\Rightarrow\\; F = \\frac{0.126 + 0.2415}{1.6944444\\text{e-}5} = 21688.5246\\,\\text{N}', explanation: 'ENGINE TRUTH (the pre-prose hand target 21692.3077 was a division drift, corrected per the RUN 21 law): the combined wants of 0.3675 mm are bought back at 1.6944444e-5 mm per newton.' },
      { label: 'The stresses', formula: '\\sigma_s = \\frac{21688.5246}{300} = 72.2951\\,\\text{MPa},\\quad \\sigma_a = \\frac{21688.5246}{450} = 48.1967\\,\\text{MPa}', explanation: 'Both compressive — when both members want to GROW, restraint squeezes both. The steel lands more stressed (larger force on smaller area) even though the aluminum wanted more growth.' },
      { label: 'The check', formula: '(0.126 - 21688.5246 \\times 5.8333333\\text{e-}6) + (0.2415 - 21688.5246 \\times 1.1111111\\text{e-}5) = 0', explanation: 'Each member\u2019s residual is exactly cancelled by its share of F — the numeric closure habit of lesson 3.1, unchanged. Run it every time.' },
    ], result: 'F 21688.5246 N common; σ 72.2951 / 48.1967 MPa compression — two materials, one force, both ledgers closed on zero.' },
    { kind: 'figure', caption: 'The composite pair at the pinned census: steel rod and aluminum tube both wanting to grow, both ending compressed by the common force 21688.5246 N — stresses 72.2951 and 48.1967 MPa.', svg: somIF4() },
    { kind: 'figure', caption: 'The α census (our register): steel 12.0e-6, copper 17.0e-6, brass 19.0e-6, aluminum 23.0e-6 per °C — at the same ΔT the aluminum member wants nearly twice the steel\u2019s growth, and restraint prices the difference.', svg: somIF5() },
    { kind: 'para', text: 'Which member ends up MORE stressed is the composite census\u2019 quiet lesson, and it is worth slowing down for. The aluminum wanted nearly twice the growth (0.2415 against 0.126 mm) — yet the steel lands the higher stress, 72.2951 against 48.1967 MPa, because stress is force over AREA and the aluminum tube spreads the shared force over 450 mm² while the steel rod carries it on 300. The want drives the FORCE (a more eager member pulls the common F up), but the GEOMETRY prices the stress. In composite design, the member with the smaller area and the bigger modulus is usually the one to watch — the ledger tells you the force, and the area tells you who feels it.' },
    { kind: 'figure', caption: 'The two-term ledger flow: the thermal want α·L·ΔT and the mechanical answer F·L/(EA) feed one equation — δ_T + δ_P = 0 between rigid walls, or = the gap in a gapped joint; hot runs compression, cold runs tension, and the same ledger serves both poles.', svg: somIF6() },
    { kind: 'heading', text: 'The cooled pole: tension from the cold side' },
    { kind: 'para', text: 'The ledger\u2019s two poles deserve one more pass, because the WARM pole and the COLD pole are not symmetric in their consequences even though the magnitudes are identical. Heating a restrained member squeezes it — compression, which ductile members tolerate well and which buckling (a later chapter\u2019s subject) turns slender members\u2019 problem. Cooling a restrained member stretches it — tension, the direction in which cracks PROPAGATE: cold brittle steel under tension is the DBTT lesson\u2019s worst case, the Liberty-ship scenario re-derived in ledger arithmetic. The pinned witness: −40 °C on the constrained steel rod = 96.0 MPa of tension; −50 °C on the aluminum register = 80.5 MPa. The professional reading of any thermal design is therefore two-sided ALWAYS: price the hot stroke AND the cold stroke, because the same joint may live through both in one season.' },
    { kind: 'callout', tone: 'definition', title: 'Thermal stress — the formal definition', text: 'A member is said to carry THERMAL STRESS when its temperature-induced strain α·ΔT is prevented, wholly or partly, by restraint: the stress equals E·α·ΔT under full constraint (96.0 MPa on the witness at 40 °C), E·max(0, δ_T − gap)/L behind a gap (19.1111 MPa on the pinned rail), and E·α·ΔT minus the shared relief in composite members (72.2951/48.1967 MPa on the pinned pair). A free member carries ZERO thermal stress — the definition turns entirely on the restraint, never on the temperature alone.' },
    { kind: 'para', text: 'Properties of the constrained thermal stress, each with its verified instance from the census:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) it is geometry-independent — the witness\u2019s 96.0 MPa holds for ANY area and length of the same steel at the same ΔT, because area and length cancel in the ledger;',
      '(ii) it is linear in temperature — the E·α slope 2.4 MPa/°C for steel, 1.61 for the aluminum register, 1.87 for copper;',
      '(iii) it is two-poled — +96.0 MPa of compression at +40 °C and 96.0 MPa of tension at −40 °C, the same line through the origin;',
      '(iv) it costs no external force — the wall force 19200 N is a REACTION to the temperature, never an applied load;',
      '(v) it yields: the yield-temperature race ends at 104.1667 °C (steel) and 93.1677 °C (aluminum), after which the ledger\u2019s linear law gives way to the register\u2019s plateau.',
    ] },
    { kind: 'table', caption: 'The sign discipline of the two-term ledger — the whole lesson\u2019s bookkeeping in one census.', head: ['case', 'δ_T sign', 'what the walls do', 'δ_P sign', 'the stress', 'the pinned read'], rows: [
      ['hot, rigid walls', '+', 'push back (squeeze)', '−', 'compression', 'steel 2 m, +40 °C: 96.0 MPa, 19200 N'],
      ['cold, rigid walls', '−', 'hold out (stretch)', '+', 'tension', 'steel 2 m, −40 °C: 96.0 MPa tension'],
      ['hot, gapped', '+ (overflow only)', 'refuse the overflow', '−', 'compression on the stroke', 'rail 18 m, 8 mm gap, +45: 19.1111 MPa'],
      ['composite, hot', '+ both', 'one common squeeze', '− both', 'both compression', '21688.5246 N: 72.2951 / 48.1967 MPa'],
      ['one hot segment', '+ that segment', 'the cold twin dragged in', 'mixed', 'same σ in both', 'F 22500 N: 75.0 MPa both, δ ±0.1125'],
    ] },
    { kind: 'terms', items: [
      { term: 'Coefficient of thermal expansion (α)', def: 'Free strain per degree: δ_T = α·L·ΔT. Our register: steel 12.0e-6, aluminum 23.0e-6, copper 17.0e-6, brass 19.0e-6 per °C.' },
      { term: 'Free thermal expansion', def: 'Growth with zero stress — strain without force; the only case where temperature change costs nothing.' },
      { term: 'Constrained thermal stress', def: 'σ = E·α·ΔT when rigid geometry forbids the growth; geometry-independent, material-driven, linear in ΔT (steel slope 2.4 MPa/°C).' },
      { term: 'The two-term ledger', def: 'δ_T + δ_P = 0 between rigid walls, or = the gap in a gapped joint; the thermal want plus the mechanical answer must equal what the boundary imposes.' },
      { term: 'Expansion gap', def: 'A designed clearance that swallows free expansion; only the overflow (the stroke) becomes stress — σ = E·max(0, δ_T − gap)/L.' },
      { term: 'Stroke', def: 'The forced part of the thermal expansion — the amount the boundary pushes back; 1.72 mm on the pinned rail census, worth 19.1111 MPa.' },
      { term: 'Composite thermal member', def: 'Two materials sharing boundaries: one common force F, two individual ledgers δ_i = δ_Ti − F·f_i, summed to the boundary\u2019s sentence.' },
      { term: 'Cooled-bar tension', def: 'Cooling a restrained member produces tension: the walls hold it from shrinking; 96.0 MPa on the steel witness at −40 °C.' },
      { term: 'Yield-temperature race', def: 'The ΔT at which a constrained member first yields: σ_y/(E·α) — 104.1667 °C for the register steel, 93.1677 °C for our aluminum: aluminum yields first.' },
      { term: 'Bimetallic bending', def: 'Two bonded strips with different α bend toward the low-α side when heated — the mismatch (0.0168 mm on the pinned strip census) drives the curvature.' },
      { term: 'Wall force', def: 'The reaction the restraint applies: F = σ·A = EA·δ_T/L on the witness — 19200 N both ways at ΔT 40.' },
      { term: 'Zero-stress gap', def: 'The gap equal to the full free expansion α·L·ΔT — 9.72 mm on the pinned rail: any gap this large or larger carries no thermal stress at all.' },
      { term: 'Neutral temperature', def: 'The laying temperature of a continuous-welded rail chosen so hot and cold seasons split the restrained stress budget — the practice that makes gapless track safe (the historical close of this lesson).' },
    ] },
    { kind: 'heading', text: 'Worked illustrations' },
    { kind: 'example', title: 'The copper read, both directions of the ledger', steps: [
      'Split: a copper bar (E 110000, α 17.0e-6), L = 1.5 m, ΔT = 60 °C — free first, then constrained.',
      'Take the free read: δ_T = 17.0e-6 × 1500 × 60 = 1.53 mm — strain 1.02e-3, zero stress.',
      'Compute the constrained slope: E·α = 110000 × 17.0e-6 = 1.87 MPa/°C.',
      'Now, the constrained stress: σ = 1.87 × 60 = 112.2 MPa.',
      'Check the physics: copper is softer than steel (110000 vs 200000) but twice as eager per degree in stress terms only through the product — 1.87 vs 2.4 MPa/°C; the walls pay in proportion.'],
      answer: 'Free: 1.53 mm, zero stress. Constrained: 112.2 MPa — the E·α product, not either factor alone, sets the price.' },
    { kind: 'example', title: 'The gap that never closes', steps: [
      'Split: a 12 m rail, gap 6 mm, ΔT = 40 °C, α 12.0e-6.',
      'Take the free expansion: 12.0e-6 × 12000 × 40 = 5.76 mm.',
      'Compute the stroke: max(0, 5.76 − 6) = 0 — the gap swallows everything with 0.24 mm to spare.',
      'Now, the stress: σ = E × 0/12000 = 0 — the honest zero.',
      'Check the boundary: contact never happens; the rail is FREE all day at this temperature. The zero-stress gap for ΔT 40 is 5.76 mm.'],
      answer: 'Free 5.76 mm < gap 6 mm: zero stroke, zero stress — a gap oversized by 0.24 mm buys a stress-free range.' },
    { kind: 'example', title: 'The yield-temperature race', steps: [
      'Split: at what ΔT does a fully constrained member first reach yield?',
      'Take the steel register: σ_y 250, slope E·α = 2.4 MPa/°C → ΔT_y = 250/2.4 = 104.1667 °C.',
      'Compute the aluminum register: σ_y 150, slope 70000 × 23.0e-6 = 1.61 MPa/°C → ΔT_y = 150/1.61 = 93.1677 °C.',
      'Now, the read: despite the lower yield, the aluminum yields FIRST — its shallower stress slope cannot outrun its bigger α.',
      'Check the design meaning: constrained aluminum gear must budget thermal relief below ~93 °C rises; steel buys ~11 more degrees.'],
      answer: 'Steel 104.1667 °C, aluminum 93.1677 °C — the aluminum yields first; the race is run on the E·α slope against σ_y.' },
    { kind: 'example', title: 'The bimetallic strip: the mismatch as a driver', steps: [
      'Split: two bonded strips — steel (α 12.0e-6) and brass (α 19.0e-6) — L = 80 mm, heated 30 °C, both FREE to bend.',
      'Take the wants: steel 12.0e-6 × 80 × 30 = 0.0288 mm; brass 19.0e-6 × 80 × 30 = 0.0456 mm.',
      'Compute the mismatch: 0.0456 − 0.0288 = 0.0168 mm — the brass side insists on being longer than the bond allows.',
      'Now, the geometry: unequal growth in BONDED layers forces curvature — the strip bends toward the low-α (steel) side, brass outside the arc.',
      'Check the uses: thermostats, circuit breakers, oven thermometers — all running on exactly this mismatch; no walls, no stress — the bond converts the conflict into shape.'],
      answer: 'Mismatch 0.0168 mm over 80 mm bends the strip toward the steel side — the same ledger, spent on curvature instead of stress.' },
    { kind: 'example', title: 'One hot segment: the cold twin dragged in', steps: [
      'Split: a steel bar of two segments (both A = 300 mm²) — seg1 L = 500 mm heated 50 °C, seg2 L = 300 mm cold — between rigid walls.',
      'Take seg1\u2019s want: δ_T = 12.0e-6 × 500 × 50 = 0.3 mm; seg2 wants nothing.',
      'Compute the shared force: the walls\u2019 zero needs the total stretch gone: F = 0.3/((500+300)/(200000 × 300)) = 0.3/1.3333333e-5 = 22500 N.',
      'Now, the stresses: BOTH segments carry F on A = 300 → σ = 75.0 MPa compression in each — the cold segment is compressed by a temperature change it never felt.',
      'Check the deformations: δ₁ = 0.3 − 22500 × 500/6e7 = +0.1125 mm; δ₂ = −22500 × 300/6e7 = −0.1125 mm; sum zero.'],
      answer: 'F 22500 N, σ 75.0 MPa in both segments, δ +0.1125/−0.1125 — restraint couples members; the cold twin pays too.' },
    { kind: 'example', title: 'The cold pole, read on the register', steps: [
      'Split: two constrained members cooled — the steel witness (E 200000, α 12.0e-6) by 40 °C and the aluminum register (E 70000, α 23.0e-6) by 50 °C.',
      'Take the steel: σ = 200000 × 12.0e-6 × 40 = 96.0 MPa — TENSION on cooling.',
      'Compute the aluminum: σ = 70000 × 23.0e-6 × 50 = 80.5 MPa — also tension.',
      'Now, the reading: same formula, same line, opposite direction — the walls PULL on a shrinking member.',
      'Check the design consequence: cold-side tension is the crack-propagation direction; the DBTT story of lesson 2.3 is this ledger\u2019s failure mode.'],
      answer: 'Steel 96.0 MPa tension at −40 °C; aluminum 80.5 MPa at −50 °C — the cold pole is a tension machine.' },
    { kind: 'example', title: 'The gap dial, one more setting', steps: [
      'Split: the 12 m rail with its ΔT 50 census — free 7.2 mm — now against a 5 mm gap instead of the 6 mm no-contact case.',
      'Take the overflow: 7.2 − 5 = 2.2 mm of forced stroke.',
      'Compute the stress: σ = 200000 × 2.2/12000 = 36.6667 MPa compression.',
      'Now, the dial: gap 6 mm at ΔT 40 was ZERO stress; gap 5 mm at ΔT 50 is 36.6667 MPa; no gap at all would be 120 MPa (full constraint).',
      'Check the pattern: every millimeter of gap removed from the free want converts 200000/12000 = 16.6667 MPa of new stress — the dial\u2019s exchange rate.'],
      answer: 'Stroke 2.2 mm → 36.6667 MPa; each swallowed millimeter of free growth is 16.6667 MPa never felt.' },
    { kind: 'example', title: 'The zero-stress gap, read and designed', steps: [
      'Split: the 18 m rail\\u2019s two gap settings — the pinned 8 mm and the hypothetical 9.72 mm.',
      'Take the free want: α·L·ΔT = 12.0e-6 × 18000 × 45 = 9.72 mm.',
      'Compute the pinned case: gap 8 mm → stroke 1.72 mm → σ = 200000 × 1.72/18000 = 19.1111 MPa compression.',
      'Now, the zero case: gap = 9.72 mm → stroke 0 → σ = 0 — the whole 45 °C rise rides free.',
      'Check the rule: the zero-stress gap IS the free expansion; every millimeter short of it converts 200000/18000 = 11.1111 MPa of stress.'],
      answer: 'Gap 8 mm → 19.1111 MPa; gap 9.72 mm → zero; the exchange rate is 11.1111 MPa per swallowed millimeter.' },
    { kind: 'example', title: 'The wall force, both roads to 19200 N', steps: [
      'Split: the witness\\u2019s wall force computed two independent ways.',
      'Take the stress road: σ = E·α·ΔT = 96.0 MPa; F = σ·A = 96.0 × 200 = 19200 N.',
      'Compute the ledger road: F = EA·δ_T/L = 200000 × 200 × 0.96/2000 = 19200 N.',
      'Now, the meaning: the two roads are the ledger\\u2019s two sides — the force that makes the stress and the force that undoes the growth — and they agree because the ledger closes.',
      'Check the habit: any constrained-member answer can be verified this way in one line; if the two roads diverge, a sign or a unit has slipped.'],
      answer: 'F = 19200 N by both roads — σ·A and EA·δ_T/L agree because the ledger closes exactly.' },
    { kind: 'example', title: 'The composite closure check, run live', steps: [
      'Split: verify the pinned composite census closes numerically, member by member.',
      'Take the steel: residual = 0.126 − 21688.5246 × 5.8333333e-6 = 0.126 − 0.1265164.',
      'Compute: the steel\\u2019s share of F buys back 0.1265164 mm — slightly MORE than its want, a residual of −0.0005164 mm.',
      'Now, the aluminum: 0.2415 − 21688.5246 × 1.1111111e-5 = 0.2415 − 0.2409836 = +0.0005164 mm.',
      'Check the sum: −0.0005164 + 0.0005164 = 0 — the two residuals cancel to the last decimal; the walls hold, the ledger closes.'],
      answer: 'Residuals −0.0005164 and +0.0005164 sum to zero — the composite census closes exactly at F 21688.5246 N.' },
    { kind: 'quiz', title: 'Check the ledger', items: [
      { q: 'A fully constrained steel bar (E 200000, α 12.0e-6) is heated 40 °C. The stress is',
        options: ['96.0 MPa of tension', 'no stress — it cannot expand, so nothing happens', '96.0 MPa of compression', '19200 N of force but no stress', '2.4 MPa of compression'],
        answer: 2,
        explain: 'σ = E·α·ΔT = 200000 × 12.0e-6 × 40 = 96.0 MPa, COMPRESSIVE — the walls squeeze back the growth they forbid. Option C\u2019s number is the wall FORCE in newtons (19200), not the stress; option E is the slope per degree, not the read.' },
      { q: 'The stress-temperature line of a fully constrained bar has slope',
        options: ['0.96 MPa/°C', '2.4 MPa/°C for the register steel (the product E·α)', '24 MPa/°C', '96 MPa/°C', 'it is not a line — the stress saturates'],
        answer: 1,
        explain: 'σ = (E·α)·ΔT is linear through the origin; steel\u2019s product is 200000 × 12.0e-6 = 2.4 MPa/°C. Option A is the witness\u2019s free expansion in mm, option D the stress at 40 °C — numbers from the wrong ledger row.' },
      { q: 'A bar that is FREE to expand warms by ΔT. The stress it carries is',
        options: ['zero — free expansion is strain without stress', 'E·α·ΔT, same as constrained', 'proportional to the length', 'equal to the yield stress at large ΔT', 'compressive, always'],
        answer: 0,
        explain: 'No restraint, no force, no stress — the growth simply happens (0.96 mm on the witness). E·α·ΔT is the CONSTRAINED bar\u2019s line; length affects the millimeters, never the stress, of a free bar.' },
      { q: 'An 18 m rail (α 12.0e-6) against an 8 mm gap warms 45 °C. The rail stress is',
        options: ['19.1111 MPa compression — free 9.72 mm swamps the gap, stroke 1.72 mm', 'zero — the gap never closes', '96.0 MPa — fully constrained', '9.72 MPa', '19.1111 MPa of tension'],
        answer: 0,
        explain: 'Free expansion 9.72 mm > gap 8 mm: the first 8 mm costs nothing, the forced stroke 1.72 mm prices as σ = 200000 × 1.72/18000 = 19.1111 MPa compression. Option B forgets that free growth EXCEEDS the gap; option C ignores the gap entirely.' },
      { q: 'Cooling a fully constrained steel bar 40 °C produces',
        options: ['compression of 96 MPa', 'nothing — cold relaxes stress away', '96.0 MPa of TENSION — the walls hold it from shrinking', 'tension only if α were negative', 'a stress-free gap'],
        answer: 2,
        explain: 'The ledger reverses: δ_T negative (wants to shrink), the walls refuse, so they PULL — tension. The magnitude is the same 96.0 MPa, and this pole is why restrained members crack in cold snaps. Option A is the heating direction; option B is the reflex this lesson exists to break.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A copper bar (α 17.0e-6), free to expand, L = 1.5 m, warms 60 °C. How much does it grow, and what stress does it carry?',
          solution: ['Split: the free-expansion read.',
            'Take δ_T = α·L·ΔT = 17.0e-6 × 1500 × 60.',
            'Compute δ_T = 1.53 mm.',
            'Check the restraint: none — the bar is free.',
            'Hence, the stress is exactly zero: strain without force.'],
          answer: 'Growth 1.53 mm; stress 0 — free expansion is free.' },
        { q: 'The same copper bar (E 110000) is then clamped between rigid walls. What stress does the 60 °C rise produce?',
          solution: ['Split: the constrained line, slope E·α.',
            'Take the slope: 110000 × 17.0e-6 = 1.87 MPa/°C.',
            'Compute σ = 1.87 × 60 = 112.2 MPa.',
            'Check the direction: heating + rigid walls → compression.',
            'Hence, 112.2 MPa of compressive stress from a temperature change nobody applied as a load.'],
          answer: '112.2 MPa compression (slope 1.87 MPa/°C).',
          figures: [{ caption: 'E2\u2019s copper readout: free 1.53 mm against held 112.2 MPa — the E·α product 1.87 MPa/°C does the pricing.', svg: somIS1() }] },
        { q: 'A 12 m steel rail (α 12.0e-6) is laid with a 6 mm gap. The rail warms 40 °C. Does it stress?',
          solution: ['Split: compare the want against the gap.',
            'Take the free expansion: 12.0e-6 × 12000 × 40 = 5.76 mm.',
            'Compute the stroke: 5.76 − 6 = −0.24 → the gap is NOT closed.',
            'Now, the stress: zero — no contact, no force, no stress.',
            'Check the margin: the gap even has 0.24 mm left over for a little more warming.'],
          answer: 'No — free 5.76 mm < gap 6 mm; the rail stays stress-free (zero-stress gap 5.76 mm).' },
      ] },
      { level: 'L2', questions: [
        { q: 'The same 12 m rail now warms 50 °C against a 5 mm gap. Find the stroke and the stress.',
          solution: ['Split: the overflow ledger.',
            'Take the free expansion: 12.0e-6 × 12000 × 50 = 7.2 mm.',
            'Compute the stroke: 7.2 − 5 = 2.2 mm forced back.',
            'Now, the stress: σ = 200000 × 2.2/12000 = 36.6667 MPa compression.',
            'Check: only the stroke stresses — the swallowed 5 mm was free.'],
          answer: 'Stroke 2.2 mm; σ 36.6667 MPa compression.' },
        { q: 'A composite variant: steel tube (A = 500 mm²) around an aluminum core (A = 200 mm²), both L = 400 mm, between rigid walls, warmed 35 °C. Find the common force and both stresses.',
          solution: ['Split: two wants, one force, one ledger.',
            'Take the wants: steel 12.0e-6 × 400 × 35 = 0.168 mm; aluminum 23.0e-6 × 400 × 35 = 0.322 mm.',
            'Compute the flexibilities: f_s = 400/(200000 × 500) = 4e-6; f_a = 400/(70000 × 200) = 2.8571429e-5 mm/N.',
            'Now, the force: F = (0.168 + 0.322)/(3.2571429e-5) = 15043.8596 N (engine truth).',
            'Check the stresses: σ_s = 15043.8596/500 = 30.0877 MPa; σ_a = 15043.8596/200 = 75.2193 MPa — both compression, the slimmer core more stressed.'],
          answer: 'F 15043.8596 N; σ 30.0877 (steel) / 75.2193 (aluminum) MPa compression.' },
        { q: 'A 2 m steel bar is constrained and COOLED 45 °C. Find the stress and the wall force on A = 200 mm².',
          solution: ['Split: the cold pole of the ledger.',
            'Take the magnitude: σ = E·α·ΔT = 200000 × 12.0e-6 × 45 = 108.0 MPa.',
            'Now, the direction: cooling wants shrinkage; the walls hold it out — TENSION.',
            'Compute the wall force: F = 108.0 × 200 = 21600 N, pulling.',
            'Check against the hot direction: same arithmetic, opposite sign — the ledger has two poles.'],
          answer: '108.0 MPa of tension; the walls pull with 21600 N.' },
      ] },
      { level: 'L3', questions: [
        { q: 'At what temperature rise does each register member (steel σ_y 250, aluminum σ_y 150) first yield when fully constrained?',
          solution: ['Split: the yield-temperature race.',
            'Take the steel slope: E·α = 2.4 MPa/°C → ΔT_y = 250/2.4 = 104.1667 °C.',
            'Compute the aluminum slope: 70000 × 23.0e-6 = 1.61 MPa/°C → ΔT_y = 150/1.61 = 93.1677 °C.',
            'Now, the read: the aluminum yields first despite the lower stress ceiling — its α is heavy and its E light.',
            'Hence, constrained design budgets temperature rises against σ_y/(E·α), member by member.'],
          answer: 'Steel 104.1667 °C; aluminum 93.1677 °C — aluminum yields first.' },
        { q: 'Re-read the pinned composite census: where does the 21688.5246 N go, and are both members compressed?',
          solution: ['Split: the force\u2019s journey and the signs.',
            'Take the census: steel rod A 300 + aluminum tube A 450, L 350, ΔT +30.',
            'Compute the wants: 0.126 + 0.2415 = 0.3675 mm total, both positive — both want to grow.',
            'Now, the shared squeeze: F 21688.5246 N compresses BOTH (σ 72.2951 and 48.1967 MPa).',
            'Check: the aluminum wanted more growth but lands LESS stressed — its bigger area 450 vs 300 spreads the same force.'],
          answer: 'The common force 21688.5246 N compresses both members — 72.2951 MPa in the steel, 48.1967 in the aluminum.' },
      ] },
      { level: 'L4', questions: [
        { q: 'A bimetallic strip: steel (α 12.0e-6) and brass (α 19.0e-6) bonded strips, L = 80 mm, heated 30 °C. Compute both free growths, the mismatch, and say which way the strip bends.',
          solution: ['Split: two wants, one bond, one curvature.',
            'Take the wants: steel 0.0288 mm; brass 0.0456 mm.',
            'Compute the mismatch: 0.0456 − 0.0288 = 0.0168 mm.',
            'Now, the geometry: the bond forbids the length difference — the conflict converts to curvature, bending toward the LOW-α (steel) side.',
            'Check the mechanism: brass outside the arc, steel inside; larger α = more eager = the outside of the bend.'],
          answer: 'Wants 0.0288 / 0.0456 mm, mismatch 0.0168 mm; the strip bends toward the steel side.' },
        { q: 'A two-segment steel bar (A = 300 mm² both): seg1 L = 500 mm is heated 50 °C while seg2 L = 300 mm stays cold; the pair sits between rigid walls. Find F, the stress in BOTH segments, and each segment\u2019s deformation.',
          solution: ['Split: one hot segment, one dragged twin, one ledger.',
            'Take the want: seg1 grows α·L·ΔT = 12.0e-6 × 500 × 50 = 0.3 mm free; seg2 wants nothing.',
            'Compute the shared force: F = 0.3/((500 + 300)/(200000 × 300)) = 0.3/1.3333333e-5 = 22500 N.',
            'Now, the stresses: 22500/300 = 75.0 MPa compression in BOTH segments.',
            'Check the deformations: δ₁ = 0.3 − 0.1875 = +0.1125 mm; δ₂ = −0.1125 mm; sum zero — the walls satisfied, the cold twin compressed.'],
          answer: 'F 22500 N; σ 75.0 MPa both; δ +0.1125 / −0.1125 mm — restraint couples members that never felt the heat.',
          figures: [{ caption: 'E10\u2019s two-segment ladder: the hot segment keeps +0.1125 mm, the cold twin absorbs −0.1125 mm, both at 75.0 MPa.', svg: somIS2() }] },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: rails, bridges and long pipelines are engineered against thermal stress. Using the pinned rail numbers (18 m, 8 mm gap, ΔT 45 → 19.1111 MPa; zero-stress gap 9.72 mm), explain the design economics of gaps versus restraint.',
          solution: ['Split: the two design poles and the arithmetic between them.',
            'Take the restrained pole: no gap means full constraint — the same rail at ΔT 45 would carry E·α·ΔT = 200000 × 12.0e-6 × 45 = 108 MPa.',
            'Now, the gapped pole: the 8 mm gap cuts the stress to 19.1111 MPa — a 5.65× relief bought with 8 mm of clearance.',
            'Take the zero-stress pole: a 9.72 mm gap (the free expansion) makes the whole 45 °C range stress-free.',
            'Compute the cost side: gaps are play — joints rattle, wheels click, water corrodes; continuous-welded rail trades the gap for restrained stress and buys safety elsewhere (clip fasteners, neutral-temperature laying).',
            'Hence, the gap is a dial between motion and stress, and the ledger prices every setting.'],
          answer: 'Full restraint 108 MPa; 8 mm gap 19.1111 MPa; 9.72 mm gap zero — the gap dial trades clearance for stress, and every position is priced by δ_T + δ_P.' },
        { q: 'The bookkeeping-discipline essay: when is thermal stress a design load, and when is it honestly irrelevant? Use the ledger\u2019s two poles and at least two pinned numbers.',
          solution: ['Split: the restraint decides, not the temperature.',
            'Take the free pole: the witness rod free at ΔT 40 grows 0.96 mm with ZERO stress — temperature alone is never a load.',
            'Now, the restrained pole: the same rod clamped carries 96.0 MPa — the RESTRAINT converted the want into stress.',
            'Take the intermediate: the 8 mm rail gap carried only the overflow (19.1111 MPa on the 1.72 mm stroke) — partial restraint, partial price.',
            'Compute the design rule: thermal stress enters the check whenever δ_T is forbidden — rigid walls, cold welded joints, composite bonds, misfits; it stays irrelevant where growth is free.',
            'Hence, the honest question is never “how hot does it get?” but “who forbids the growth?” — the ledger answers only after restraint is named.'],
          answer: 'Temperature stresses nothing by itself; restraint does — 0 stress free, 96.0 MPa clamped, 19.1111 MPa behind a gap: name the restraint, then run the ledger.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The design essay: specify the minimum expansion gap for an 18 m rail that must never exceed σ_allow = 50 MPa at ΔT = +60 °C (α 12.0e-6, E 200000), and check the cold side honestly.',
          solution: ['Split: the budget, the free want, the gap, the pole.',
            'Take the stress budget as a stroke budget: stroke ≤ σ_allow·L/E = 50 × 18000/200000 = 4.5 mm.',
            'Compute the free want: δ_T = 12.0e-6 × 18000 × 60 = 12.96 mm.',
            'Now, the minimum gap: gap ≥ 12.96 − 4.5 = 8.46 mm — any smaller gap exceeds 50 MPa at 60 °C.',
            'Check the cold pole: cooling ΔT −30 wants 6.48 mm of shrinkage; if the gap can OPEN freely (it can — gaps widen on cooling), the cold side is tension-free for THIS joint, but a continuous-welded version would carry E·α·30 = 72 MPa of tension — the DBTT danger zone of lesson 2.3.',
            'Hence, the gap is two-sided design: hot side against compression, cold side against tension, and continuous rails need a neutral temperature laid in.'],
          answer: 'Minimum gap 8.46 mm (free 12.96 − allowed stroke 4.5); the cold side opens the gap freely here, but a welded alternative would run 72 MPa of cold tension — design both poles.' },
      ] },
    ] },
    { kind: 'para', text: 'One honesty note about the α census itself: coefficients of thermal expansion are not constants — they drift a few percent across wide temperature ranges, and design codes quote them per material CLASS at the service band. The register\u2019s steel 12.0e-6 is a room-temperature working number, honest to a few percent over the −30 to +60 °C band most civil and mechanical problems live in; cryogenic or turbine-hot design re-reads the tables. The lesson\u2019s arithmetic is exact for the numbers it pins; the honest engineer carries the band in the back pocket, the same way lesson 2.3 carried the calibration band on every read.' },
    { kind: 'para', text: 'A closing note on where the thermal term hides in practice: almost nowhere is restraint total and almost nowhere is freedom total. Bolted joints flex, supports spring, gaps corrode shut, and concrete creep slowly yields to the push. Every one of those is a boundary that accepts SOME displacement — which in the ledger means δ_P carries only part of δ_T, and the stress lands between the free zero and the constrained maximum. The professional habit is to price BOTH poles first (zero and E·α·ΔT), then ask which side of the range the real boundary lives on; the pinned rails showed the full dial — 0, 19.1111, 108 MPa for the same temperature event.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'Thermal problems arrive in exactly four costumes: fully constrained (σ = E·α·ΔT, no geometry), gapped (σ = E·max(0, δ_T − gap)/L), composite (one common F, individual ledgers summed to the boundary sentence), and the single-hot-segment (the whole assembly forced by one member\u2019s want — F = δ_T/Σf over the FULL length). Name the costume, write the ledger with the right right-hand side, and the numbers fall out — 96.0, 19.1111, 21688.5246, 22500 in this lesson\u2019s census, every one an engine pin.' },
    { kind: 'callout', tone: 'historical', title: 'The railway\u2019s long argument with the sun', text: 'Railway engineers have argued with thermal expansion since the first iron roads: early track copied the jointed-gap solution — clicking joints, one every rail length, stress-free by design. Continuous welded rail, laid from the 1960s onward, removed the clicks by REMOVING the gaps: kilometers of rail working at restrained stress year-round, made safe by anchoring the rail to sleepers strong enough to hold it at a chosen NEUTRAL TEMPERATURE and by rail steels whose ductility (the Charpy lesson again) tolerates the cold-side tension. The clicking joint and the silent welded rail are the two poles of this lesson\u2019s ledger, built in steel across a continent.' },
    { kind: 'para', text: 'The ledger also explains a puzzle every workshop hand knows: parts that fit hot refuse to fit cold. A shaft that slides into its bore at machining temperature seizes at winter dawn — the clearance was a gap sized at one temperature and spent by the ledger at another. The pinned rail arithmetic in miniature: a 0.02 mm clearance on a 100 mm steel shaft-bore pair is swallowed by a cooling of 0.02/(12.0e-6 × 100) = 16.7 °C against the sizing temperature. Interference fits use the same physics deliberately — assembly heat or cold opens the gap, room temperature closes it into the preload of lesson 3.1\u2019s misfit ledger. One law, two temperatures, every press-fit on the shop floor.' },
    { kind: 'para', text: 'The axial toolkit now handles forces nobody applies: assemblies load themselves through misfit (lesson 3.1) and temperature (this lesson) with the same three-step machine. One frontier remains in the chapter\u2019s register — the local truths that σ = P/A quietly assumes. Away from grips and discontinuities the read is honest; near a hole or a step it is not, and under three simultaneous stress components the whole one-dimensional bookkeeping needs its generalization. The final lesson prices all of it: Saint-Venant\u2019s principle, stress concentrations, and the multiaxial law.' },
  ],
}

/* ==================== seat 3.3 (som303) ====================


/* part-som303 — seat 3.3 'Saint-Venant, Stress Concentrations, Multiaxial
 * Loading' (ENG RUN 23). Every number rides the 178 GREEN pins of
 * scripts/pin_check_sm3.py at the pinned rounding exactly (W0 the P/A read:
 * P 10 kN on A0 78.5398 mm² -> sigma 127.3240 MPa; W1 Saint-Venant: the
 * perturbation dies within ~ the largest cross-section dimension — the
 * witness bar d0 10 mm honest beyond ~10-25 mm, the L0 50 gauge 5 diameters
 * in; W2 the hole: w 40, t 5, d 10, P 12 kN — gross 200 mm² 60 MPa, net
 * 150 mm² 80 MPa, d/w 0.25, K 2.62 (OUR chart read), sigma_max 209.6; W3
 * the fillet: w 40 -> 24, t 5, r 6 — D/d 1.6666667, r/d 0.25, K 1.55,
 * sigma_0 100, sigma_max 155.0; W4 generalized Hooke (nu 0.30): state
 * (100, 0, −50) MPa -> eps_x 0.000575, eps_y −0.000075, eps_z −0.0004; W5
 * dilatation e = 1e-4 = (1−2nu)·50/200000, k = 166666.6667 MPa, hydrostatic
 * 100 -> e = 6e-4 via e = 3(1−2nu)·sigma_h/E (the ENGINE-TRUTH correction:
 * the pre-prose formula had (1−nu) for (1−2nu)); W6 the thin tube: d 100,
 * t 2.5, p 2 — hoop 40, long 20, radial ~0, eps_h 1.7e-4, delta_d 0.017,
 * eps_l 4e-5, delta L(200) 0.008; variants E1 A_net 228, sigma 78.9474; E3
 * sigma_0 75, sigma_max 196.5; E4 K 1.80, sigma_0 90, sigma_max 162; E5
 * eps 0.00066/−0.00038/−0.00012, e 1.6e-4; E8 hoop 32, long 16, eps_h
 * 1.36e-4, delta_d 0.01088; E9 open tube eps_h 2e-4, delta_d 0.02, diff
 * 0.003; E10 FOS 1.1928 on sigma_max vs 3.125 on net; E13 line 6e-4).
 * Helper family somJ (stems somJ, c303, f303), palette c303 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.2
 * register §§2.12-2.18 (multiaxial loading; generalized Hooke's law,
 * dilatation; bulk modulus, Saint-Venant's principle, stress
 * concentrations) + NPTEL IITKGP lecs 15-17 (thin-walled vessels) + MIT
 * 2.001 (SOURCE_LOG eng-sm-ch03-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c303 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f303 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somJSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somJTxt = (x: number, y: number, s: string, size = 13, color = c303.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somJLine = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somJRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somJCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somJDot = (x: number, y: number, color = c303.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somJPoly = (pts: [number, number][], color = c303.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somJArrow = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somJLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — Saint-Venant zones: a concentrated pull spreads over ~ the largest
 * cross-section dimension; the witness bar honest beyond 10-25 mm. */
const somJF1 = (): string => {
  const parts: string[] = []
  parts.push(somJRect(80, 70, 320, 40, c303.teal, '', 0, 2))
  parts.push(somJTxt(295, 95, 'the specimen (d₀ 10 mm)', 11.5, c303.white, 'middle', '700'))
  parts.push(somJArrow(60, 60, 88, 74, c303.red, 2.5))
  parts.push(somJArrow(60, 120, 88, 106, c303.red, 2.5))
  parts.push(somJTxt(52, 46, 'grips', 11, c303.red, 'end'))
  parts.push(somJRect(80, 70, 110, 40, c303.amber, c303.amber, 2.5, 2))
  parts.push(somJTxt(135, 130, 'the perturbed zone', 10.5, c303.amber, 'middle', '700'))
  parts.push(somJTxt(135, 146, '≈ one dimension deep', 10, c303.mid, 'middle'))
  parts.push(somJTxt(300, 130, 'beyond ~10-25 mm: σ = P/A honest', 11, c303.tealInk, 'middle', '700'))
  parts.push(somJLine(430, 60, 430, 150, c303.ink, 1.6, '4 3'))
  parts.push(somJTxt(470, 76, 'gauge L₀ 50 mm', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 94, '= 5 diameters —', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 112, 'safely inside', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 130, 'the honest zone', 10.5, c303.tealInk, 'start'))
  return somJSvg(560, 168, 'Saint-Venant zones: the grip perturbation dies within about one cross-section dimension, leaving the P over A read honest along the middle of the specimen', parts)
}

/* F2 — the hole in the flat bar: w 40, t 5, d 10; the stress profile across
 * the net section peaks at 209.6 MPa (K 2.62 × net 80). */
const somJF2 = (): string => {
  const parts: string[] = []
  parts.push(somJRect(50, 60, 460, 50, c303.panel, c303.ink, 2, 2))
  parts.push(somJCirc(280, 85, 22, c303.teal, c303.tealInk, 2.5))
  parts.push(somJTxt(250, 95, 'hole d 10 (d/w 0.25)', 11, c303.tealInk, 'end', '700'))
  parts.push(somJArrow(24, 85, 50, 85, c303.red, 3))
  parts.push(somJArrow(536, 85, 510, 85, c303.red, 3))
  parts.push(somJTxt(280, 46, 'P = 12 kN on w 40 × t 5', 11.5, c303.ink, 'middle', '700'))
  parts.push(somJPoly([[60, 168], [240, 168], [258, 138], [302, 138], [320, 168], [500, 168]], c303.orange, 2.6))
  parts.push(somJLine(240, 168, 510, 168, c303.ink, 1.4))
  parts.push(somJDot(280, 138, c303.red, 5))
  parts.push(somJTxt(280, 122, 'σ_max ≈ 209.6 MPa', 11, c303.red, 'middle', '700'))
  parts.push(somJTxt(430, 186, 'far field: 60 MPa gross', 10.5, c303.mid, 'middle'))
  parts.push(somJTxt(190, 186, 'net 80 MPa (A_net 150 mm²)', 10.5, c303.tealInk, 'middle'))
  parts.push(somJTxt(280, 212, 'the hole concentrates: 2.62 × the net-section stress, right at its flank', 11.5, c303.tealInk, 'middle', '700'))
  return somJSvg(560, 228, 'The hole in the flat bar: gross stress 60 megapascals, net stress 80, and the concentration profile peaking at about 209.6 megapascals at the hole flank', parts)
}

/* F3 — the fillet step: w 40 -> 24, t 5, r 6; flow lines squeeze through
 * the step; K 1.55 on sigma_0 100 = 155.0 MPa at the fillet toe. */
const somJF3 = (): string => {
  const parts: string[] = []
  parts.push(somJPoly([[40, 60], [180, 60], [180, 68], [200, 68], [200, 74], [330, 74], [330, 114], [200, 114], [200, 106], [180, 106], [180, 120], [40, 120]], c303.panel, 2, c303.panel))
  parts.push(somJPoly([[40, 60], [180, 60], [180, 68], [200, 68], [200, 74], [330, 74], [330, 114], [200, 114], [200, 106], [180, 106], [180, 120], [40, 120]], c303.ink, 2.2))
  parts.push(somJCirc(200, 74, 12, c303.amber, c303.amber, 2.4))
  parts.push(somJTxt(262, 56, 'fillet r 6', 11, c303.amber, 'middle', '700'))
  parts.push(somJTxt(110, 92, 'w 40', 11, c303.tealInk, 'middle'))
  parts.push(somJTxt(265, 96, 'd 24', 11, c303.tealInk, 'middle'))
  parts.push(somJArrow(20, 90, 44, 90, c303.red, 3))
  parts.push(somJTxt(280, 146, 'D/d 1.6666667, r/d 0.25 → K 1.55 (our chart read)', 11, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(280, 166, 'σ₀ = 12000/(24 × 5) = 100 MPa → σ_max ≈ 155.0 MPa at the toe', 11.5, c303.red, 'middle', '700'))
  parts.push(somJTxt(280, 188, 'sharp corners are broken corners: the radius is the design', 11, c303.mid, 'middle'))
  return somJSvg(560, 204, 'The fillet step: width 40 stepping to 24 through a radius 6 fillet, flow lines squeezing through the toe where the stress reaches about 155 megapascals', parts)
}

/* F4 — the triaxial element: three stress components (100, 0, −50) and the
 * three normal strains they produce through the generalized law. */
const somJF4 = (): string => {
  const parts: string[] = []
  parts.push(somJRect(150, 70, 90, 90, c303.panel, c303.ink, 2, 3))
  parts.push(somJArrow(150, 90, 110, 90, c303.red, 2.5))
  parts.push(somJArrow(240, 90, 280, 90, c303.red, 2.5))
  parts.push(somJTxt(195, 80, 'σ_x 100', 11, c303.red, 'middle', '700'))
  parts.push(somJArrow(170, 160, 170, 196, c303.green, 2.5))
  parts.push(somJArrow(220, 70, 220, 34, c303.green, 2.5))
  parts.push(somJTxt(262, 30, 'σ_y 0', 11, c303.green, 'middle', '700'))
  parts.push(somJArrow(150, 140, 118, 158, c303.teal, 2.5))
  parts.push(somJArrow(240, 90, 272, 72, c303.teal, 2.5))
  parts.push(somJTxt(300, 108, 'σ_z −50', 11, c303.teal, 'middle', '700'))
  parts.push(somJTxt(195, 180, 'the element', 10.5, c303.tealInk, 'middle'))
  parts.push(somJTxt(400, 60, 'ε_x = +0.000575 (stretches)', 11, c303.tealInk, 'start'))
  parts.push(somJTxt(400, 82, 'ε_y = −0.000075 (Poisson)', 11, c303.tealInk, 'start'))
  parts.push(somJTxt(400, 104, 'ε_z = −0.0004 (compresses)', 11, c303.tealInk, 'start'))
  parts.push(somJTxt(400, 134, 'one law, three answers:', 11, c303.ink, 'start', '700'))
  parts.push(somJTxt(400, 154, 'each strain carries every stress,', 10.5, c303.mid, 'start'))
  parts.push(somJTxt(400, 172, 'weighted by ν = 0.30', 10.5, c303.mid, 'start'))
  parts.push(somJTxt(300, 216, 'ε_x = (σ_x − ν(σ_y + σ_z))/E — the generalized Hooke\u2019s law', 12, c303.tealInk, 'middle', '700'))
  return somJSvg(560, 234, 'The triaxial element with stress components 100, 0 and minus 50 megapascals and the three normal strains the generalized law returns', parts)
}

/* F5 — the dilatation map: e = (1−2ν)(σ_sum)/E; the k line E/(3(1−2ν))
 * rising to infinity as ν → 0.5 (the incompressible wall). */
const somJF5 = (): string => {
  const parts: string[] = []
  const ox = 70, oy = 180, w = 320, h = 120
  const X = (nu: number) => ox + (nu / 0.5) * w
  const Y = (k: number) => oy - (k / 500000) * h
  parts.push(somJLine(ox, oy, ox + w + 16, oy, c303.ink, 2))
  parts.push(somJLine(ox, oy, ox, oy - h - 14, c303.ink, 2))
  parts.push(somJTxt(ox + w / 2, oy + 20, 'ν (Poisson)', 11, c303.ink))
  parts.push(somJTxt(ox - 40, oy - h / 2 - 6, 'k (MPa)', 11, c303.ink, 'middle'))
  parts.push(somJPoly([[X(0.0), Y(66666.7)], [X(0.1), Y(83333.3)], [X(0.2), Y(111111.1)], [X(0.3), Y(166666.7)], [X(0.4), Y(277777.8)], [X(0.47), Y(530303.0)]], c303.red, 2.6))
  parts.push(somJDot(X(0.3), Y(166666.7), c303.red, 5))
  parts.push(somJTxt(X(0.3) + 6, Y(166666.7) + 18, 'steel k 166666.6667', 10.5, c303.red, 'start', '700'))
  parts.push(somJLine(X(0.5), oy, X(0.5), oy - h - 10, c303.amber, 2, '5 4'))
  parts.push(somJTxt(X(0.5) - 6, oy - h - 20, 'ν → 0.5: k → ∞', 10.5, c303.amber, 'end', '700'))
  parts.push(somJTxt(520, 90, 'e = 3(1−2ν)σ_h/E', 11.5, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(520, 112, 'hydrostatic 100 MPa', 10.5, c303.mid, 'middle'))
  parts.push(somJTxt(520, 130, '→ e = 6e-4', 10.5, c303.mid, 'middle'))
  parts.push(somJTxt(300, 224, 'dilatation e = (1−2ν)(σ_x+σ_y+σ_z)/E — half-ν away from incompressibility', 11.5, c303.tealInk, 'middle', '700'))
  return somJSvg(580, 242, 'The bulk modulus map: k rising from 66667 megapascals at zero Poisson to infinity as nu approaches 0.5, the incompressible wall', parts)
}

/* F6 — the thin-walled tube: p 2 MPa, d 100, t 2.5; the wall element under
 * hoop 40 / long 20; delta_d 0.017 mm, delta L(200) 0.008 mm. */
const somJF6 = (): string => {
  const parts: string[] = []
  parts.push(somJCirc(170, 120, 62, c303.panel, c303.ink, 2.5))
  parts.push(somJCirc(170, 120, 54, c303.teal, c303.tealInk, 2))
  parts.push(somJTxt(170, 116, 'tube d 100', 11, c303.white, 'middle', '700'))
  parts.push(somJTxt(170, 132, 't 2.5, p 2', 10.5, c303.white))
  parts.push(somJArrow(60, 120, 104, 120, c303.red, 2.5))
  parts.push(somJArrow(280, 120, 236, 120, c303.red, 2.5))
  parts.push(somJTxt(170, 40, 'p from inside', 10.5, c303.red))
  parts.push(somJRect(340, 90, 80, 80, c303.amber, c303.ink, 2, 3))
  parts.push(somJArrow(380, 84, 380, 60, c303.red, 2.2))
  parts.push(somJTxt(380, 50, 'σ_h 40', 11, c303.red, 'middle', '700'))
  parts.push(somJArrow(426, 130, 452, 130, c303.green, 2.2))
  parts.push(somJTxt(458, 128, 'σ_l 20', 11, c303.green, 'start', '700'))
  parts.push(somJTxt(440, 190, 'the wall element', 10.5, c303.tealInk, 'middle'))
  parts.push(somJTxt(300, 226, 'hoop = pd/2t = 40 MPa, longitudinal = pd/4t = 20 MPa, radial ≈ 0', 11.5, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(300, 246, 'ε_h = (40 − 0.3×20)/200000 = 1.7e-4 → Δd 0.017 mm; ε_l 4e-5 → ΔL 0.008 mm', 11, c303.mid, 'middle'))
  return somJSvg(560, 264, 'The thin walled tube under 2 megapascals: the wall element carrying hoop stress 40 and longitudinal stress 20 megapascals, with the diameter growing 0.017 millimeters', parts)
}

/* S1 — E3's hole-variant ladder: w 36, t 4, d 9, P 8.1 kN → net 108 mm²,
 * σ₀ 75, K 2.62 → σ_max 196.5. */
const somJS1 = (): string => {
  const parts: string[] = []
  parts.push(somJTxt(300, 36, 'E3: the hole variant, the ladder in one strip', 12, c303.tealInk, 'middle', '700'))
  parts.push(somJRect(60, 60, 140, 34, c303.panel, c303.ink, 2, 4))
  parts.push(somJTxt(130, 82, 'w 36 × t 4', 11, c303.ink, 'middle', '700'))
  parts.push(somJArrow(210, 77, 250, 77, c303.ink, 2))
  parts.push(somJRect(255, 60, 140, 34, c303.teal, '', 0, 4))
  parts.push(somJTxt(325, 82, 'A_net 108 mm²', 11, c303.white, 'middle', '700'))
  parts.push(somJArrow(400, 77, 440, 77, c303.ink, 2))
  parts.push(somJRect(445, 60, 120, 34, c303.amber, '', 0, 4))
  parts.push(somJTxt(505, 82, 'σ₀ 75 MPa', 11, c303.ink, 'middle', '700'))
  parts.push(somJTxt(300, 124, 'K(d/w 0.25) = 2.62 → σ_max = 2.62 × 75 = 196.5 MPa', 12, c303.red, 'middle', '700'))
  parts.push(somJTxt(300, 148, 'P 8.1 kN on (36 − 9) × 4 = 108 mm² net', 11, c303.mid, 'middle'))
  parts.push(somJTxt(300, 172, 'same chart read as the witness hole — d/w 0.25 both times', 11, c303.tealInk, 'middle'))
  return somJSvg(600, 190, 'Exercise E3 solution figure: the ladder from plate dimensions to net area 108 to nominal stress 75 to maximum stress 196.5 megapascals', parts)
}

/* S2 — E8's tube variant: d 80, t 2, p 1.6 → hoop 32, long 16, Δd 0.01088. */
const somJS2 = (): string => {
  const parts: string[] = []
  parts.push(somJCirc(150, 110, 54, c303.panel, c303.ink, 2.5))
  parts.push(somJCirc(150, 110, 47, c303.teal, c303.tealInk, 2))
  parts.push(somJTxt(150, 106, 'd 80, t 2', 11, c303.white, 'middle', '700'))
  parts.push(somJTxt(150, 122, 'p 1.6 MPa', 10.5, c303.white))
  parts.push(somJRect(320, 76, 76, 68, c303.amber, c303.ink, 2, 3))
  parts.push(somJTxt(358, 104, 'hoop 32', 11, c303.ink, 'middle', '700'))
  parts.push(somJTxt(358, 124, 'long 16', 11, c303.ink, 'middle', '700'))
  parts.push(somJTxt(470, 84, 'ε_h = (32 − 0.3×16)/200000', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 104, '= 1.36e-4', 10.5, c303.tealInk, 'start'))
  parts.push(somJTxt(470, 124, 'Δd = 0.01088 mm', 11, c303.red, 'start', '700'))
  parts.push(somJTxt(300, 190, 'the same 2:1 hoop-to-long ratio — pd/2t over pd/4t — at every pressure', 11.5, c303.tealInk, 'middle', '700'))
  parts.push(somJTxt(300, 212, 'the Poisson term halves the hoop growth: (32 − 4.8) = 27.2 drives it', 11, c303.mid, 'middle'))
  return somJSvg(600, 230, 'Exercise E8 solution figure: the tube variant at 1.6 megapascals with hoop 32 and longitudinal 16 and diameter growth 0.01088 millimeters', parts)
}

export const lessonSom303: Lesson = {
  id: 'som-saint-venant-concentrations-multiaxial',
  number: '3.3',
  title: 'Saint-Venant, Stress Concentrations, Multiaxial Loading',
  concepts: ["Saint-Venant's principle", 'stress concentration factor', 'net section', 'fillet radius', 'generalized Hooke\u2019s law', 'dilatation', 'bulk modulus', 'hydrostatic state', 'thin-walled tube', 'hoop and longitudinal stress', 'Poisson coupling'],
  objectives: [
    'State Saint-Venant\u2019s principle as the working rule that σ = P/A is honest only beyond ~ the largest cross-section dimension, and place the witness bar\u2019s gauge inside the honest zone.',
    'Read the concentration charts honestly: K as a charted value at d/w and r/d, the maximum stress as K times the net-section nominal — 209.6 MPa at the pinned hole, 155.0 at the pinned fillet.',
    'Apply the generalized Hooke\u2019s law to a triaxial state and carry all three strains — including the Poisson cross-terms the one-dimensional bookkeeping never saw.',
    'Compute dilatation and the bulk modulus, and explain the ν → 0.5 incompressible wall that sends k to infinity.',
    'Price a thin-walled tube as the first multiaxial structure: hoop 2× longitudinal, the Poisson-corrected diametral growth 0.017 mm, and the open-ended contrast.',
  ],
  prerequisites: ['som-thermal-stresses-bookkeeping'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'para', text: 'Two quiet assumptions carried every answer of chapters 1-3: that the stress at a section is P/A, and that one stress component at a time tells the story. This final lesson of the axial arc prices both assumptions and then generalizes the bookkeeping that survives them. SAINT-VENANT\u2019S PRINCIPLE is the good news: the way a load is applied — grip, weld, pin — rearranges the stress only within roughly the largest cross-section dimension of the member, so the P/A read is honest everywhere else. STRESS CONCENTRATIONS are the bad news: where geometry jumps — a hole, a step, a sharp fillet — the stress climbs to a multiple K of the nominal, exactly where failure starts. And MULTIAXIAL LOADING is the generalization: real elements carry three stress components at once, and the strain in any direction feels all three through Poisson\u2019s ratio. The chapter\u2019s witness specimen (d₀ = 10 mm, A₀ = 78.5398 mm²) carries the argument one last time: at P = 10 kN the honest far-field read is 127.3240 MPa, and every statement in this lesson is about when and where that number holds.' },
    { kind: 'figure', caption: 'Saint-Venant\u2019s principle on the witness bar: the grip perturbation dies within about one cross-section dimension (10 mm here); the L₀ 50 mm gauge sits 5 diameters in — safely inside the honest zone where σ = P/A = 127.3240 MPa.', svg: somJF1() },
    { kind: 'heading', text: 'Saint-Venant: where the P/A read is honest' },
    { kind: 'para', text: 'The principle is stated as a distance, and the distance is geometric: elastic perturbations — how the load entered, how the support holds, how a hole interrupts — smooth out to the uniform P/A picture within a decay length of the order of the member\u2019s largest cross-section dimension. For the witness round bar (d₀ 10 mm) the working band is roughly 10-25 mm from any disturbance — our stated rule of thumb, honest about being a rule: the exact decay depends on the disturbance\u2019s shape. Beyond it, σ = 10000/78.5398 = 127.3240 MPa is a REAL stress, not an average. This is why the laboratory of lesson 2.3 placed its gauge L₀ = 50 mm — five diameters — away from the grips: the extensometer reads inside the honest zone, and the register\u2019s elastic slope is a material constant, not a grip artifact. It is also why a 10 mm gauge on the same bar (one diameter) would be risky: the perturbation could still own the read.' },
    { kind: 'callout', tone: 'theorem', title: 'Saint-Venant\u2019s principle, the working form', text: 'The details of load application change the stress field appreciably only within distances comparable to the largest cross-section dimension; beyond that, the section carries the statically equivalent uniform stress. Two consequences bookend the principle: strain gauges and gauges-lengths must sit outside the perturbed zone (the 5-diameter witness gauge), and design calculations may use σ = P/A for member proportions while treating local peaks separately (the concentration factors of the next heading).' },
    { kind: 'para', text: 'The principle also explains why chapter 1\u2019s oblique-plane and chapter 2\u2019s register numbers agreed at all: every pin in those chapters was read mid-gauge, five diameters from the grips. And it explains what a beginner feels as dishonesty — that σ = P/A cannot be true at a pinned end — with the honest answer: true, it is NOT true there, and it does not need to be. The P/A read is a far-field statement; near a disturbance the field is richer, and the next heading prices exactly how much richer when the disturbance is a hole or a step.' },
    { kind: 'heading', text: 'Stress concentrations: the K factor at holes and steps' },
    { kind: 'para', text: 'Drill a hole through a flat bar and the load must detour around it — the flow lines squeeze past the hole\u2019s flanks, and the stress there climbs to K times the nominal. The theory of elasticity solves the infinite plate exactly (K = 3 at a small hole in a wide plate); real finite bars are priced by CHARTS — K read against the geometry ratios. Our chart register, used consistently in this lesson and quoted as chart reads (approximate by nature, honest about it): a central hole at d/w = 0.25 gives K ≈ 2.62; a shoulder fillet at D/d = 1.6666667, r/d = 0.25 gives K ≈ 1.55; a sharper fillet at D/d = 1.5, r/d = 0.125 gives K ≈ 1.80. The nominal to multiply is the NET-section stress — the load divided by the area that survives the hole or the step.' },
    { kind: 'derivation', title: 'The pinned hole, from gross to peak', statement: 'One flat bar, one hole, three numbers — gross, net, and the concentrated maximum.', steps: [
      { label: 'The geometry and the gross read', formula: 'w = 40\\,\\text{mm},\\; t = 5\\,\\text{mm},\\; d = 10\\,\\text{mm},\\; P = 12\\,\\text{kN};\\; A_{gross} = 200\\,\\text{mm}^2,\\; \\sigma_{gross} = 60\\,\\text{MPa}', explanation: 'The far-field stress the bar would carry without the hole — the Saint-Venant read, honest far from the disturbance.' },
      { label: 'The net section', formula: 'A_{net} = (w - d)\\,t = 30 \\times 5 = 150\\,\\text{mm}^2,\\quad \\sigma_{net} = \\frac{12000}{150} = 80\\,\\text{MPa}', explanation: 'The load divided by the surviving area — the nominal the concentration chart multiplies. d/w = 0.25 fixes the chart position.' },
      { label: 'The chart read', formula: 'K \\approx 2.62 \\;(\\text{our register at } d/w = 0.25)', explanation: 'Read from the classical flat-bar-with-hole chart; between the elasticity limit of 3 (wide plate) and 1 (no hole), as the geometry demands.' },
      { label: 'The peak', formula: '\\sigma_{max} \\approx K\\,\\sigma_{net} = 2.62 \\times 80 = 209.6\\,\\text{MPa}', explanation: 'The exact product of the pinned read — the stress the hole\u2019s flank actually feels. The bar still averages 60; the flank lives at 209.6.' },
      { label: 'The fillet twin', formula: '\\sigma_0 = \\frac{12000}{24 \\times 5} = 100\\,\\text{MPa},\\quad \\sigma_{max} \\approx 1.55 \\times 100 = 155.0\\,\\text{MPa}', explanation: 'The stepped bar (w 40 → 24, r 6): same load, a gentler concentration — the fillet\u2019s radius spreads the detour the hole\u2019s cliff forced.' },
    ], result: 'Gross 60 → net 80 → peak ≈ 209.6 MPa at the hole flank; the fillet twin peaks at ≈ 155.0 MPa — K prices the geometry\u2019s cruelty.' },
    { kind: 'figure', caption: 'The hole at the pinned census: P 12 kN on w 40 × t 5 — gross 60 MPa, net 80 MPa on 150 mm², and the concentration profile peaking at ≈ 209.6 MPa (K 2.62) at the hole flank.', svg: somJF2() },
    { kind: 'figure', caption: 'The fillet at the pinned census: the 40 → 24 step through r 6; D/d 1.6666667 and r/d 0.25 read K ≈ 1.55, so the toe feels ≈ 155.0 MPa on a 100 MPa nominal — the radius is the design.', svg: somJF3() },
    { kind: 'callout', tone: 'warn', title: 'Ductility softens K — sometimes', text: 'A ductile steel loaded statically can yield locally at the 209.6 MPa flank, shed the overload to neighbors, and keep going — the 250 MPa yield is not breached STRUCTURALLY even though the elastic arithmetic says 209.6 approaches it (the audit: FOS 1.1928 on the peak versus 3.125 on the net). Brittle members, hardened members, and EVERY fatigue history get no such amnesty: concentrations are where cracks start, and fatigue design lives on K. The honest rule: static-ductile design may use net-section stress with the caveat named; brittle or cyclic design must price K, always.' },
    { kind: 'para', text: 'Why the charts read RATIOS, not sizes: geometric similarity. Two flat bars with holes at the same d/w are the same elasticity problem scaled — the field lines are identical drawings at two magnifications, so K depends on d/w alone and not on whether the bar is 40 mm or 400 mm wide. That is why one chart curve serves every size, and why a designer fixes the RATIO first (d/w 0.25 gives K 2.62) and then the size. It is also why tolerances matter at the ratio level: a hole drilled 1 mm oversize on a 40 mm bar moves d/w from 0.25 toward 0.275, and the chart\u2019s slope — steepest at small ratios — prices the drift. The register\u2019s reads carry that sensitivity inside their honest \u2248.' },
    { kind: 'heading', text: 'Multiaxial loading: the generalized Hooke\u2019s law' },
    { kind: 'para', text: 'Now the deeper generalization: an element under three stress components at once. The one-dimensional law σ = Eε of chapter 2 was the single-component case; with σ_x, σ_y and σ_z simultaneous, Poisson coupling enters every line — the strain in each direction carries its own stress AND the Poisson echoes of the other two. The GENERALIZED HOOKE\u2019S LAW for an isotropic material: ε_x = (σ_x − ν(σ_y + σ_z))/E, and cyclically for the others. The pinned state on the register steel (E 200000, ν 0.30): (σ_x, σ_y, σ_z) = (100, 0, −50) MPa. The x-strain: (100 − 0.3 × (0 − 50))/200000 = 115/200000 = 0.000575 — the x-direction stretches MORE than σ_x alone would give, because the z-compression poisons in extra lateral stretch. The y-strain: (0 − 0.3 × (100 − 50))/200000 = −0.000075 — a net Poisson shrinkage from two competing echoes. The z-strain: (−50 − 0.3 × 100)/200000 = −0.0004.' },
    { kind: 'figure', caption: 'The triaxial element at the pinned state (100, 0, −50) MPa: three components in, three strains out — ε_x 0.000575, ε_y −0.000075, ε_z −0.0004 — each carrying its own stress and the Poisson echoes of the others.', svg: somJF4() },
    { kind: 'para', text: 'Properties of the generalized law, each with its verified instance from the census:' },
    { kind: 'list', marker: 'roman', items: [
      '(i) every strain carries every stress — ε_x 0.000575 at (100, 0, −50) exceeds the one-dimensional 0.0005 because the z-compression poisons in lateral stretch;',
      '(ii) the coupling is symmetric — the same ν weights every cross-term, so summing the three strains cancels every echo and leaves (1−2ν)(Σσ)/E;',
      '(iii) shape and volume separate — the deviatoric part distorts, the sum e dilates; the hydrostatic state squashes the cube square with e 6e-4 and zero distortion;',
      '(iv) the incompressible wall at ν = 0.5 zeros the dilatation and inverts k to infinity — rubber’s regime, the sealing mechanism;',
      '(v) thin tubes make it structural — the hoop element’s coupled growth 0.017 mm versus the uncoupled 0.02: a quarter of the read is Poisson’s.',
    ] },
    { kind: 'derivation', title: 'Dilatation and the bulk modulus', statement: 'Sum the three strains and the volume story falls out — with an incompressible wall at ν = 0.5.', steps: [
      { label: 'The sum', formula: 'e = \\varepsilon_x + \\varepsilon_y + \\varepsilon_z = \\frac{(1-2\\nu)(\\sigma_x + \\sigma_y + \\sigma_z)}{E}', explanation: 'Add the three generalized lines: every Poisson cross-term cancels against its neighbor, leaving the stress SUM times (1 − 2ν) over E. The pinned state: e = 0.4 × 50/200000 = 1e-4 — checked directly as 0.000575 − 0.000075 − 0.0004 = 0.0001.' },
      { label: 'The bulk modulus', formula: 'k = \\frac{E}{3(1-2\\nu)} = \\frac{200000}{1.2} = 166666.6667\\,\\text{MPa}', explanation: 'The hydrostatic stiffness — pressure per unit volume change. The register steel\u2019s k: 166666.6667 MPa, five-sixths of E and rising steeply as ν grows.' },
      { label: 'The hydrostatic line', formula: 'e = \\frac{3(1-2\\nu)\\,\\sigma_h}{E} = \\frac{3 \\times 0.4 \\times 100}{200000} = 6\\text{e-}4 \\quad (\\sigma_h = 100\\,\\text{MPa all axes})', explanation: 'ENGINE-TRUTH note: the pre-prose formula draft had (1−ν) for (1−2ν) — corrected before any prose rode it. All-axes 100 MPa compresses the unit volume by 6e-4, a factor of three over the uniaxial read because three axes squeeze at once.' },
      { label: 'The incompressible wall', formula: '\\nu \\to 0.5 \\;\\Rightarrow\\; e \\to 0,\\; k \\to \\infty', explanation: 'Half-Poisson means volume cannot change — rubber\u2019s regime (lesson 2.2\u2019s dilatation limit, now with its stiffness meaning): the bulk modulus diverges, and hydrostatic pressure meets an infinite wall.' },
    ], result: 'e = (1−2ν)(Σσ)/E — 1e-4 at the pinned state, 6e-4 hydrostatic; k 166666.6667 MPa with the ν → 0.5 wall at infinity.' },
    { kind: 'figure', caption: 'The bulk-modulus map: k climbs from 66666.7 MPa at ν = 0 through the steel\u2019s 166666.6667 toward infinity as ν → 0.5 — the incompressible wall; the dilatation law e = 3(1−2ν)σ_h/E rides the panel.', svg: somJF5() },
    { kind: 'heading', text: 'The thin-walled tube: the first multiaxial structure' },
    { kind: 'para', text: 'The chapter closes by pricing a structure that lives in multiaxial stress honestly: a thin-walled pressure tube — mean diameter d = 100 mm, wall t = 2.5 mm, internal pressure p = 2 MPa. The pressure fights on two fronts: it blows the tube SIDWAYS (the hoop direction, fighting the full circumference) and stretches it LENGTHWISE (fighting the capped ends). The thin-wall arithmetic: σ_hoop = pd/2t = 2 × 100/5 = 40 MPa; σ_long = pd/4t = 20 MPa; the radial stress is bounded by p itself — 2 MPa against 40 — and dies to ≈ 0 in the thin-wall honesty. The 2:1 hoop-to-long ratio is the tube\u2019s signature, the reason pipes burst LENGTHWISE (the hoop stress fails first around the circumference).' },
    { kind: 'para', text: 'Now the multiaxial bookkeeping earns its keep: the hoop strain feels the hoop stress AND the longitudinal echo — ε_h = (40 − 0.3 × 20)/200000 = 34/200000 = 1.7e-4, so the diameter grows Δd = 1.7e-4 × 100 = 0.017 mm. The longitudinal strain: ε_l = (20 − 0.3 × 40)/200000 = 8/200000 = 4e-5, stretching a 200 mm run by 0.008 mm. Notice what the Poisson term did: it SUBTRACTED a quarter of the hoop effect (12/48 of the gross (40 − 0) read would be 2e-4; the coupling cut it to 1.7e-4). A one-dimensional analyst overestimates the growth; the generalized law prices the coupling exactly. This is the pressure-vessel doorway the book\u2019s positioning promised — chapter 7 will transform these stresses properly; the thin-wall arithmetic here is the honest first word.' },
    { kind: 'figure', caption: 'The thin tube at the pinned census: p 2 MPa on d 100, t 2.5 — the wall element carries hoop 40 and longitudinal 20 MPa; the Poisson-corrected growth reads Δd 0.017 mm and ΔL 0.008 mm on a 200 mm run.', svg: somJF6() },
    { kind: 'table', caption: 'The chapter\u2019s closing census — three honest-reading instruments and their pinned numbers.', head: ['instrument', 'the question it answers', 'the pinned read', 'the honesty note'], rows: [
      ['Saint-Venant zone', 'where σ = P/A is honest', 'beyond ~10-25 mm on d₀ 10; 127.3240 MPa far-field', 'a rule of thumb; the gauge sits 5 diameters in'],
      ['hole K register', 'how much the geometry multiplies', 'K 2.62 at d/w 0.25 → 209.6 MPa peak', 'chart read, ≈ quoted; exact product'],
      ['fillet K register', 'the gentler jump', 'K 1.55 at r/d 0.25 → 155.0 MPa peak', 'sharper r/d 0.125 reads 1.80'],
      ['generalized Hooke', 'three stresses → three strains', '0.000575 / −0.000075 / −0.0004 at (100, 0, −50)', 'every strain carries all three stresses'],
      ['dilatation + k', 'the volume story', 'e 1e-4; hydrostatic 6e-4; k 166666.6667 MPa', 'ν → 0.5 is the incompressible wall'],
      ['thin tube', 'the first multiaxial structure', '40/20 MPa; Δd 0.017 mm; ΔL 0.008 mm', '2:1 hoop-to-long; radial dies to ≈ 0'],
    ] },
    { kind: 'terms', items: [
      { term: 'Saint-Venant\u2019s principle', def: 'Load-application details perturb the stress field only within ~ the largest cross-section dimension; beyond it the statically equivalent uniform read holds.' },
      { term: 'Stress concentration factor (K)', def: 'The charted multiplier from net-section nominal to local peak: K 2.62 at the pinned hole, 1.55 at the pinned fillet — quoted as chart reads.' },
      { term: 'Net section', def: 'The area that survives a hole or step: (w − d)·t = 150 mm² on the pinned bar — the denominator the K chart multiplies.' },
      { term: 'Fillet radius', def: 'The radius softening a shoulder step; larger r lowers K — the design lever for every shaft shoulder and bracket corner.' },
      { term: 'Generalized Hooke\u2019s law', def: 'ε_x = (σ_x − ν(σ_y + σ_z))/E and cyclic twins: every strain carries all three stress components through the Poisson coupling.' },
      { term: 'Dilatation (e)', def: 'The relative volume change e = ε_x + ε_y + ε_z = (1−2ν)(Σσ)/E — 1e-4 at the pinned state, 6e-4 under hydrostatic 100 MPa.' },
      { term: 'Bulk modulus (k)', def: 'The hydrostatic stiffness E/(3(1−2ν)) — 166666.6667 MPa for the register steel, diverging as ν → 0.5.' },
      { term: 'Hydrostatic state', def: 'Equal stress on all three axes; its strain response is pure volume change at e = 3(1−2ν)σ_h/E, no shape change.' },
      { term: 'Incompressible limit', def: 'ν → 0.5: dilatation dies, bulk modulus diverges — rubber\u2019s regime, named in lesson 2.2 and now priced.' },
      { term: 'Thin-walled tube', def: 't ≤ d/20-ish: hoop pd/2t and longitudinal pd/4t carry the pressure, radial ≈ 0 — the 2:1 hoop-to-long signature.' },
      { term: 'Hoop stress', def: 'The circumferential stress pd/2t = 40 MPa at the pinned tube — the largest stress in the wall, the one that bursts pipes lengthwise.' },
      { term: 'Poisson-corrected growth', def: 'The diametral change with coupling: ε_h = (σ_h − νσ_l)/E = 1.7e-4 → Δd 0.017 mm — a quarter less than the one-dimensional read.' },
    ] },
    { kind: 'heading', text: 'Worked illustrations' },
    { kind: 'example', title: 'Where may the gauge sit? A Saint-Venant placement', steps: [
      'Split: place a 20 mm strain gauge on the witness bar honestly.',
      'Take the rule: perturbation dies within ~ the largest dimension — 10 mm for d₀ 10, with 2.5× margin prudent.',
      'Compute the honest band: beyond ~10-25 mm from either grip.',
      'Now, the placement: a 20 mm gauge must fit INSIDE the honest zone — center it at mid-gauge, 25 mm from each grip: the L₀ 50 mm laboratory choice exactly.',
      'Check the failure mode: a gauge straddling the grip zone would read grip friction as material stiffness — the 2.3 lesson\u2019s compliance trap in a new costume.'],
      answer: 'Center at mid-bar: 25 mm from each grip puts the whole 20 mm gauge inside the ~10-25 mm honest zone — the 5-diameter logic.' },
    { kind: 'example', title: 'The concentration audit: peak versus net versus gross', steps: [
      'Split: the pinned hole bar audited at three readings — 60, 80, 209.6 MPa.',
      'Take the gross 60: the far-field average — right for member proportions away from the hole.',
      'Compute the net 80: the load-sharing read — right for static-ductile checks with the caveat named.',
      'Now, the peak ≈ 209.6: the flank\u2019s elastic truth — mandatory for brittle, hardened, or cyclic service.',
      'Check the audit: FOS 1.1928 on the peak versus 3.125 on the net — the SAME bar is safe by one book and marginal by the other; name the book before you ship the design.'],
      answer: '60 / 80 / 209.6 MPa — three honest numbers for three questions; FOS 1.1928 vs 3.125 decides which book governs.' },
    { kind: 'example', title: 'The hydrostatic squeeze, priced', steps: [
      'Split: the register steel under 100 MPa compressive on ALL three axes.',
      'Take the law: e = 3(1−2ν)σ_h/E = 3 × 0.4 × 100/200000.',
      'Compute e = 6e-4 — the unit volume shrinks by six parts in ten thousand.',
      'Now, the shape check: all strains equal (−2e-4 each), so the cube stays a cube — pure volume change, no distortion.',
      'Check the stiffness: k = σ_h/e\u2019s reciprocal logic — 100/6e-4 = 166666.6667 MPa, the pinned k to the decimal.'],
      answer: 'e = 6e-4, uniform; the element squashes square — hydrostatic stiffness 166666.6667 MPa confirmed.' },
    { kind: 'example', title: 'Why pipes burst lengthwise', steps: [
      'Split: the failure-direction question on the pinned tube.',
      'Take the wall element: hoop 40 MPa (circumferential) vs longitudinal 20 MPa — the 2:1 signature.',
      'Compute the failure geometry: a crack grows when tension pulls its faces apart; the hoop tension pulls ACROSS a lengthwise crack.',
      'Now, the read: the 2× stress finds lengthwise paths easiest to open — steam pipes split into zippers along their length, never into rings.',
      'Check the design echo: pipe welds are inspected hardest in the lengthwise-seam orientation, where the hoop stress works.'],
      answer: 'Hoop 40 vs long 20 — the 2:1 signature opens lengthwise cracks first; pipes burst as zippers, not rings.' },
    { kind: 'example', title: 'The open-ended tube: coupling removed', steps: [
      'Split: the same tube (p 2, d 100, t 2.5) with NO end caps — a free-floating ring section.',
      'Take the stress change: σ_long = 0 — nothing pulls lengthwise; hoop stays 40.',
      'Compute the hoop strain: ε_h = 40/200000 = 2e-4 (no Poisson subtraction — nothing to couple).',
      'Now, the growth: Δd = 2e-4 × 100 = 0.02 mm — versus the capped tube\u2019s 0.017 mm; the difference is exactly the longitudinal echo\u2019s 0.003 mm.',
      'Check the lesson: coupling is real, direction-dependent, and removable — the generalized law prices each configuration honestly.'],
      answer: 'Open tube: ε_h 2e-4, Δd 0.02 mm — 0.003 mm more than capped, the longitudinal echo\u2019s exact worth.' },
    { kind: 'example', title: 'The 2:1 signature at any pressure', steps: [
      'Split: does the hoop-to-longitudinal ratio survive a pressure change?',
      'Take the pinned tube: p 2 gives hoop 40 and long 20 — the ratio 2.',
      'Compute the variant tube (E8): p 1.6, d 80, t 2 gives hoop 1.6 × 80/(2 × 2) = 32 and long 1.6 × 80/(4 × 2) = 16 — the ratio 2 again.',
      'Now, the reason: the ratio is pd/2t over pd/4t = 2 — geometry, not pressure; every thin tube shares it.',
      'Check the design habit: knowing the ratio pins the whole wall state once ONE stress is read.'],
      answer: '32/16 on the variant, 40/20 on the witness — the 2:1 hoop-to-long signature is geometry, valid at every pressure.' },
    { kind: 'example', title: 'The gauge that lied', steps: [
      'Split: a 10 mm window set against the grip on the witness bar — what does it read?',
      'Take the honest far-field: 127.3240 MPa at P 10 kN, the read the mid-bar gauge earns.',
      'Now, the grip-adjacent window: inside the ~10-25 mm perturbation band, the field is NOT uniform — grip friction, barb seating and the clamp’s own squeeze distort it.',
      'Compute the consequence honestly: the window averages a field that swings both above and below 127.3240 near the grip — its number is neither the nominal nor the peak, just a location-dependent artifact.',
      'Check the rule: Saint-Venant’s band is a PLACEMENT law — instruments live outside it, concentrations live inside it, and confusing the two is how bad data wears a good formula.'],
      answer: 'The grip-adjacent window reads the perturbation, not the material — only the mid-bar placement earns the honest 127.3240 MPa.' },
    { kind: 'quiz', title: 'Check the read', items: [
      { q: 'Saint-Venant\u2019s principle says the uniform σ = P/A read is honest',
        options: ['everywhere in the member', 'only at the exact midplane', 'only for brittle materials', 'only when the member is straight', 'beyond roughly the largest cross-section dimension from any load application or geometry jump'],
        answer: 4,
        explain: 'The perturbation decays within ~ the largest cross-section dimension — 10 mm for the d₀ 10 witness, honest beyond ~10-25 mm. The witness gauge sits 5 diameters in precisely to honor this. Option A is the assumption this lesson exists to fix.' },
      { q: 'The pinned hole bar (w 40, t 5, d 10, P 12 kN, K 2.62 at d/w 0.25): the peak flank stress is',
        options: ['60 MPa', '80 MPa', '209.6 MPa — K × the net-section 80', '150 MPa', '250 MPa'],
        answer: 2,
        explain: 'σ_max ≈ K·σ_net = 2.62 × 12000/150 = 2.62 × 80 = 209.6 MPa. Options A and B are the gross and net nominals — the ladder\u2019s lower rungs; option D invents a factor of 1.5 nowhere in the chart.' },
      { q: 'Under the triaxial state (100, 0, −50) MPa on the register steel, ε_x =',
        options: ['0.0005 (σ_x/E alone)', '−0.0004', '0.000575 — σ_x plus the Poisson gift of the z-compression', '0.0003', '0.000575 minus a lateral penalty'],
        answer: 2,
        explain: 'ε_x = (100 − 0.3(0 − 50))/200000 = 115/200000 = 0.000575 — the −50 MPa z-compression pulls in extra lateral stretch through Poisson coupling, MORE than the one-dimensional 0.0005.' },
      { q: 'As ν approaches 0.5, the bulk modulus k = E/(3(1−2ν))',
        options: ['approaches zero', 'diverges to infinity — the incompressible wall', 'approaches E/2', 'stays constant', 'becomes negative'],
        answer: 1,
        explain: 'The (1−2ν) factor dies at ν = 0.5: dilatation e → 0 for any finite stress, so k → ∞ — volume simply cannot change. Rubber lives at that wall; the steel\u2019s ν 0.30 leaves k finite at 166666.6667 MPa.' },
      { q: 'The pinned thin tube (p 2 MPa, d 100, t 2.5): the Poisson-corrected diametral growth is',
        options: ['0.02 mm — ε_h = 40/200000', '0.017 mm — ε_h = (40 − 0.3 × 20)/200000 = 1.7e-4', '0.008 mm — the longitudinal read', '0.017 cm', 'zero — pressure does not enlarge thin tubes'],
        answer: 1,
        explain: 'The hoop strain carries the longitudinal echo: (40 − 0.3 × 20)/200000 = 34/200000 = 1.7e-4; × d 100 = 0.017 mm. Option A skips the coupling (that is the OPEN tube\u2019s 0.02), option C is the lengthwise growth.' },
    ] },
    { kind: 'exercises', title: 'Exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A flat bar w 50, t 6 carries P = 18 kN past a hole d 12. Compute the net-section stress.',
          solution: ['Split: the net-section read.',
            'Take A_net = (50 − 12) × 6 = 228 mm².',
            'Compute σ_net = 18000/228 = 78.9474 MPa.',
            'Check the gross for contrast: 18000/300 = 60 MPa — the hole\u2019s presence raises the local share by the area ratio.',
            'Hence, the net read is the nominal any K chart would multiply.'],
          answer: 'A_net 228 mm²; σ_net = 78.9474 MPa (gross 60).' },
        { q: 'On the witness bar (d₀ 10 mm), which gauge placement is honest: L₀ 50 mm centered mid-bar, or a 10 mm window touching the grip?',
          solution: ['Split: the Saint-Venant placement rule.',
            'Take the decay band: ~10-25 mm from any grip (the largest dimension is 10 mm).',
            'Compute the mid-bar window: 25 mm from each grip — the 50 mm gauge sits wholly inside the honest zone.',
            'Now, the grip-touching window: zero distance from the disturbance — inside the perturbed zone.',
            'Check the consequence: the honest gauge reads 127.3240 MPa at P 10 kN; the grip-straddling one reads grip friction as material.'],
          answer: 'The mid-bar 50 mm gauge (5 diameters in) is honest; the grip-touching window reads the perturbation, not the material.' },
        { q: 'A hole variant: w 36, t 4, d 9, P = 8.1 kN, K 2.62 at d/w 0.25. Compute σ₀ and σ_max.',
          solution: ['Split: the ladder, rung by rung.',
            'Take A_net = (36 − 9) × 4 = 108 mm².',
            'Compute σ₀ = 8100/108 = 75 MPa.',
            'Now, the peak: σ_max = 2.62 × 75 = 196.5 MPa.',
            'Check the ratio: d/w = 9/36 = 0.25 — the same chart position as the witness hole, so the same K.'],
          answer: 'σ₀ 75 MPa; σ_max ≈ 196.5 MPa.',
          figures: [{ caption: 'E3\u2019s ladder: w 36 × t 4 → A_net 108 → σ₀ 75 → K 2.62 → σ_max 196.5 MPa — the same chart position as the witness hole.', svg: somJS1() }] },
      ] },
      { level: 'L2', questions: [
        { q: 'A fillet variant: D/d 1.5, r/d 0.125 → K 1.80 (our register); d 20, t 6, P = 10.8 kN. Compute σ₀ and σ_max.',
          solution: ['Split: the sharper fillet\u2019s price.',
            'Take σ₀ = 10800/(20 × 6) = 90 MPa on the small section.',
            'Compute σ_max = 1.80 × 90 = 162 MPa.',
            'Now, the comparison: the witness fillet (r/d 0.25) read 1.55 — halving the relative radius raised K by 0.25.',
            'Check the design lever: more radius is the cheapest stress relief in machine design.'],
          answer: 'σ₀ 90 MPa; σ_max ≈ 162 MPa — the sharper r/d bought +0.25 of K.' },
        { q: 'Triaxial variant: (120, −40, 0) MPa on the register steel. Compute all three normal strains and the dilatation.',
          solution: ['Split: the generalized law, three lines, then the sum.',
            'Take ε_x = (120 − 0.3(−40 + 0))/200000 = 132/200000 = 0.00066.',
            'Compute ε_y = (−40 − 0.3(120 + 0))/200000 = −76/200000 = −0.00038.',
            'Now, ε_z = (0 − 0.3(120 − 40))/200000 = −24/200000 = −0.00012.',
            'Check the sum: 0.00066 − 0.00038 − 0.00012 = 1.6e-4 = (1 − 0.6) × 80/200000 — the (1−2ν) law verified.'],
          answer: 'ε 0.00066 / −0.00038 / −0.00012; e = 1.6e-4.' },
        { q: 'A tube variant: d 80, t 2, p 1.6 MPa. Compute both wall stresses and the diametral growth.',
          solution: ['Split: the thin-wall ladder with coupling.',
            'Take σ_h = 1.6 × 80/(2 × 2) = 32 MPa; σ_l = 1.6 × 80/(4 × 2) = 16 MPa.',
            'Compute ε_h = (32 − 0.3 × 16)/200000 = 27.2/200000 = 1.36e-4.',
            'Now, Δd = 1.36e-4 × 80 = 0.01088 mm.',
            'Check the ratio: 32/16 = 2 — the thin-wall signature holds at every pressure.'],
          answer: 'Hoop 32, long 16 MPa; ε_h 1.36e-4; Δd 0.01088 mm.',
          figures: [{ caption: 'E8\u2019s tube variant: hoop 32 / long 16 MPa, the Poisson-corrected growth 0.01088 mm — the 2:1 signature at every pressure.', svg: somJS2() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'State the bulk-modulus register for the chapter: steel k, the hydrostatic dilatation at σ_h 100, and the ν → 0.5 limit.',
          solution: ['Split: three pinned sentences.',
            'Take k = E/(3(1−2ν)) = 200000/1.2 = 166666.6667 MPa for the register steel.',
            'Compute the hydrostatic dilatation: e = 3(1−2ν)σ_h/E = 3 × 0.4 × 100/200000 = 6e-4.',
            'Now, the limit: ν → 0.5 sends (1−2ν) → 0 — e → 0 and k → ∞; volume becomes unmoving.',
            'Check the consistency: 100/6e-4 = 166666.6667 — the k definition and the dilatation law agree.'],
          answer: 'k 166666.6667 MPa; hydrostatic e 6e-4 at 100 MPa; ν = 0.5 is the incompressible wall (k → ∞).' },
        { q: 'For the pinned hole bar, compute both factors of safety — on the net stress and on the elastic peak — against the 250 MPa yield, and say what each is for.',
          solution: ['Split: two books, two duties.',
            'Take the net read: FOS_net = 250/80 = 3.125.',
            'Compute the peak read: FOS_peak = 250/209.6 = 1.1928.',
            'Now, the duties: the net book governs static-ductile design (local yield sheds to neighbors); the peak book governs brittle members and every fatigue history.',
            'Check the honesty: neither number is wrong — they answer different questions, and the design brief names which question is being asked.'],
          answer: 'FOS_net 3.125, FOS_peak 1.1928 — ductile-static vs brittle/fatigue books; name the book, then ship the number.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The same pinned tube with the end caps REMOVED (a free ring): compute ε_h and Δd, and account for the difference against the capped 0.017 mm.',
          solution: ['Split: remove the longitudinal component, re-run the law.',
            'Take σ_l = 0 uncapped; σ_h stays 40 MPa.',
            'Compute ε_h = 40/200000 = 2e-4 — no Poisson subtraction, nothing to couple.',
            'Now, Δd = 2e-4 × 100 = 0.02 mm.',
            'Check the account: capped read 0.017 mm; the 0.003 mm difference IS the longitudinal echo\u2019s worth (0.3 × 20/200000 × 100).'],
          answer: 'Open tube: ε_h 2e-4, Δd 0.02 mm — 0.003 mm more than capped; the removed coupling priced exactly.' },
        { q: 'The concentration audit essay-with-numbers: the pinned hole bar at P 12 kN — argue when the 80 MPa book is acceptable and when the 209.6 MPa book is mandatory.',
          solution: ['Split: the material, the history, the consequence.',
            'Take the material pole: ductile steel yields locally at 209.6 approaching the 250 wall, sheds the overload, and the NET section still governs collapse — FOS_net 3.125.',
            'Now, the history pole: under fatigue, the flank\u2019s 1.1928 margin is the crack nursery — cycles nucleate where K lives, and the net book is blind to it.',
            'Compute the consequence: a brittle grade (cast iron, hardened steel) with no yield amnesty fails at the flank; FOS_peak 1.1928 is the only honest number.',
            'Check the professional rule: static + ductile + benign → net with the caveat named; brittle, hardened, notched-in-service, or cyclic → K, always.'],
          answer: 'Net 80 (FOS 3.125) governs ductile-static; peak 209.6 (FOS 1.1928) governs brittle and fatigue — the audit names which book the service demands.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The practice essay: give three concrete design situations where Saint-Venant\u2019s principle decides an instrument or a detail placement, each anchored to a pinned number.',
          solution: ['Split: three situations, one principle.',
            'Take the laboratory: the extensometer\u2019s L₀ 50 mm gauge sits 5 diameters (25 mm) from the grips — outside the ~10-25 mm perturbation band — so E 200000 reads as a material constant.',
            'Now, the detail: a strain gauge rosette on a bracket must clear the bolt-hole cluster by ~ the plate\u2019s width — otherwise it reads the hole\u2019s K-field, not the member\u2019s load.',
            'Take the weld: a pipe weld\u2019s residual-stress zone perturbs the field within ~ one diameter; the pressure read pd/2t is honest a diameter away — the inspection grid spacing\u2019s logic.',
            'Check the common thread: every placement asks “how far from the disturbance is the largest dimension?” — Saint-Venant\u2019s decay length is a placement tool, not an excuse.'],
          answer: 'Gauge at 5 diameters, rosette past the hole cluster, inspection a diameter past the weld — the decay band (~10-25 mm on d₀ 10) is the working rule in all three.' },
        { q: 'The incompressibility essay: connect lesson 2.2\u2019s dilatation limit to this lesson\u2019s bulk modulus — why does ν = 0.5 mean BOTH e = 0 AND k = ∞, and what does rubber\u2019s regime imply for design?',
          solution: ['Split: one limit, two readings.',
            'Take the law: e = (1−2ν)(Σσ)/E — at ν = 0.5 the multiplier (1−2ν) vanishes, so NO stress state can change the volume.',
            'Compute the stiffness meaning: k = E/(3(1−2ν)) divides by the same vanishing factor — pressure per unit shrinkage diverges; the volume wall is infinite.',
            'Now, the design implication: rubber members transmit hydrostatic pressure without compressing — seals work because the squeezed volume must go SOMEWHERE (shape change, extrusion into gaps), never nowhere.',
            'Check the o-ring: confined rubber under pressure extrudes toward the gap — the incompressible wall turned into a sealing mechanism.',
            'Hence, ν = 0.5 is not a curiosity: it is why hydraulic seals seal and why rubber springs absorb shape-loads but shrug at hydrostatic ones.'],
          answer: 'At ν = 0.5 the (1−2ν) factor zeroes e and inverts k to infinity — rubber cannot compress, only reshapes: the physics behind every seal and o-ring extrusion.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis essay: derive the hydrostatic dilatation line e = 3(1−2ν)σ_h/E from the generalized Hooke\u2019s law, verify it at σ_h 100 (e 6e-4), and reconcile it with the uniaxial state\u2019s 1e-4 — why does tripling the axes NOT triple the strain?',
          solution: ['Split: the derivation, the verification, the reconciliation.',
            'Take the generalized lines under σ_h on all axes: ε_x = (σ_h − ν·2σ_h)/E = (1−2ν)σ_h/E, and each twin identical.',
            'Sum: e = 3(1−2ν)σ_h/E — the line, earned line by line.',
            'Verify: 3 × 0.4 × 100/200000 = 6e-4 at σ_h 100 — the pinned read.',
            'Now, the reconciliation: the UNIAXIAL state (100, 0, −50) carries stress SUM 50 against the hydrostatic\u2019s 300 — the line\u2019s driver is the SUM, not the count of axes.',
            'Check: e_uniaxial = 0.4 × 50/200000 = 1e-4 — one-sixth of 6e-4, exactly the ratio 50/300; the law never counted axes, it summed stresses.'],
          answer: 'e = (1−2ν)(Σσ)/E: 6e-4 at hydrostatic 100 (Σσ 300) vs 1e-4 at the pinned state (Σσ 50) — the stress sum, not the axis count, drives the volume.' },
      ] },
    ] },
    { kind: 'para', text: 'One more honesty layer closes the chapter: the K registers of this lesson are chart reads, and charts are EXPERIMENTS condensed. The classical curves behind 2.62, 1.55 and 1.80 were measured and computed across a century of elasticity work; finite-element analysis reproduces them to a few percent; and real parts carry tolerances that move d/w and r/d — so the honest quote is always σ_max ≈ K·σ_nominal with the approximation sign riding along. What is NOT approximate is the structure of the answer: geometry multiplies the nominal by a factor the chart owns, and the peak lives at the discontinuity\u2019s sharpest point. The multiplication is exact; the factor is a read; and the design margin exists precisely because the read carries a band. The same honesty runs through the whole chapter: the alpha census and the yield-temperature race carry service-band caveats, the two-term ledger carries sign discipline, and every chart read carries its approximation sign — the shelf’s habit of quoting numbers with their conditions is now fully formed.' },
    { kind: 'para', text: 'The synthesis this lesson performs is worth naming once more, slowly. Chapters 1 and 2 priced the MATERIAL (stress, strain, the register); chapter 3 priced the STRUCTURE (assemblies, temperature, geometry). What binds them is the honest sentence each instrument carries: Saint-Venant\u2019s decay band licenses the simple read where it may live; the K charts price the places it may not; the generalized law extends the bookkeeping to three simultaneous components without dropping a single Poisson echo; and the thin tube shows all three working at once \u2014 a far-field read for the wall proportions, a local honesty about every discontinuity, and a three-component ledger on the wall element. The pinned numbers \u2014 127.3240 far-field, 209.6 at the hole, 0.000575 in x, 6e-4 hydrostatic, 0.017 mm of coupled growth \u2014 are one chapter\u2019s worth of that discipline.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This lesson\u2019s examination costumes: the Saint-Venant placement question (is the gauge honest? answer by decay length), the ladder question (gross → net → K → peak: 60 → 80 → 2.62 → 209.6), the generalized-law triplet (three strains from one state, Poisson cross-terms mandatory), the k/dilatation pair (1e-4 state / 6e-4 hydrostatic / 166666.6667 k), and the thin-tube ladder (pd/2t and pd/4t, then the coupled growth 0.017 mm). Name the costume, run the pinned ladder, and quote the chart reads with their honest ≈.' },
    { kind: 'para', text: 'A practical word on how the three instruments of this lesson share a drawing board. A real bracket carries a hole AND a fillet AND a multiaxial state, and the professional sequence is always the same: establish the far-field with Saint-Venant\u2019s license (the P/A read, honest past the decay band), then walk the geometry\u2019s ladder at every discontinuity (gross to net to K to peak \u2014 60 to 80 to 2.62 to 209.6 on the pinned bar), then run the generalized law on the wall element that matters (the three strains, the echoes, the coupled growth). Each instrument\u2019s output feeds the next\u2019s input: the far-field sets the nominals, the charts set the multipliers, the law sets the deformations. No step can be skipped without an invisible assumption \u2014 and the pinned numbers exist precisely to keep every assumption visible.' },
    { kind: 'callout', tone: 'historical', title: 'The principle and the baron', text: 'Adhémar Jean Claude Barré de Saint-Venant — the hydraulics engineer who published the correct viscosity equations before Navier\u2019s death and corrected them after — stated his decay principle in 1855 memoirs on torsion and bending; it has survived every elasticity textbook since because it is the license under which all beam and bar theory operates. The concentration charts that price the holes and fillets grew from the 20th century\u2019s photoelasticity laboratories — the gelatin-and-polarized-light experiments whose fringes mapped K long before finite elements. The 1855 license and the laboratory charts are this lesson\u2019s two parents: one says where the simple formula may live, the other prices exactly what happens where it may not.' },
    { kind: 'para', text: 'The axial arc closes here. Three chapters walked the deformable body from the first cut (stress), through the material\u2019s answer (strain and the register), into the machinery of assemblies, temperature and multiaxial truth — every number on the pin engine, every figure code-computed, every honest caveat named. The shelf\u2019s next register line is torsion: the shaft, the twist, and the power it carries — the fourth chapter opens the engine\u2019s rotary half with the same law: earn every formula from the geometry, price every number with the machine.' },
  ],
}


export const chapter3: Chapter = {
  number: 3,
  slug: 'axial-members',
  title: 'Axial Members',
  summary:
    'Deformations under axial loading; statically indeterminate assemblies solved by compatibility; problems with temperature changes; Saint-Venant\u2019s principle, stress concentrations at discontinuities, and multiaxial loading with the generalised Hooke\u2019s law and bulk modulus; pressure-vessel and composite-member problems priced.',
  status: 'complete',
  lessons: [lessonSom301, lessonSom302, lessonSom303],
  plannedLessons: [],
}
