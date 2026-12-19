import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Strength of Materials — chapter 4 "Torsion of Circular Shafts" —
 * COMPLETE (4 of 4).
 *
 * BANKED IN ENG RUN 25 (2026-12-19, the 07:35 IST fire), CLOSED IN ENG RUN
 * 26 (2026-12-19, the 13:35 IST fire) under the whole-chapter cadence: the
 * verify-first ground was banked first (the pin engine scripts/
 * pin_check_sm4.py — 189/189 GREEN pre-prose, every witness engine-computed
 * at double precision with the engine-truth corrections applied BEFORE any
 * prose: the hollow comparator priced against the SAME-OUTER solid 60 —
 * weight 0.5556 / J 0.8025 / tau 1.2462 — the two-wall split T_A 480 /
 * T_C 320 short-stiff-takes-more, two Bredt twist unit-scale fixes) and
 * the master plan docs/research/sm-ch04-wip/SM_CH04_MASTER_PLAN.md
 * committed + pushed before any prose (the bank-first law). The wave (4
 * parallel authoring agents) + one fast-tier solo relaunch ALL died empty
 * (the 28th-31st record, the degraded-gateway law) — all four seats landed
 * by ORCHESTRATOR-WRITES per the amendment-5 ladder, banked + pushed per
 * seat (31f7a3a3 / ee4a8d41+7fcf286b / 5ba6d64d / 0906e70b). THE RUN 26
 * PRE-CLOSE CATCH: the RUN 25 prose drifted from the probed quiz keys (the
 * RUN 22 engine-truth class, quiz variant) — the as-written keys collided
 * twice vs the LIVE census and broke the spread laws; the options were
 * re-seated to the probed-FREE keys per the hin re-seat law
 * (scripts/reseat_sm4_keys.py, commit ab9bdd14: per-question option swaps,
 * content verbatim, positions moved; explains ride the concept, untouched).
 * THE SEATS: 4.1 'The Torsion Formula Earned' (som401), 4.2 'Angle of
 * Twist and Power Transmission' (som402), 4.3 'Indeterminate Shafts and
 * Design' (som403), 4.4 'The Honest Limits: Noncircular and Thin-Walled'
 * (som404). Every seat's counted words ride the countLessonWords floors
 * (>= 6,000): som401 6,013, som402 6,006, som403 6,014, som404 6,055 —
 * the chapter 24,088. Six-plus body figures + two solution figures per
 * seat, all code-computed SVG on the DLD slate, helper families
 * somK/somL/somM/somN disjoint (palettes c401/c402/c403/c404
 * value-identical), every number riding the 189 GREEN pins at the pinned
 * rounding. THE ARC THE CHAPTER CARRIES: 4.1 earns the torsion formula
 * from the three-step geometry-material-equilibrium read on the witness
 * shaft WS1 (d 40, L 1.5 m, T 800 N·m: J 251327.4123 mm⁴, tau_max
 * 63.6620 MPa with the linear ladder 15.9155/31.8310/47.7465/63.6620,
 * phi 0.0620681 rad = 3.5564 deg, gamma_max 8.2758e-4, Zp 12566.3706);
 * 4.2 turns the crank — phi = TL/(GJ), P = T·omega with the 10 kW/600 rpm
 * register (T 159.1549 N·m), the same-torque twins, the design register
 * where TWIST GOVERNS (tau_allow 40 -> d 27.2632 vs the 2-deg limit ->
 * d 27.8749; chosen d 28 margins 0.9231/0.9823); 4.3 opens indeterminacy
 * (the two-wall split 480/320 short-stiff-takes-more, the mixed
 * flexibility split 304.4599/495.5401, the parallel shares
 * 164.9485/835.0515, release-and-superpose X 320 = T_C) and the design
 * craft (the four-line checklist, stress concentrations K 1.35 fillet /
 * 1.70 keyway); 4.4 names the honest limits — the square read (45.0721
 * approx, corners zero), the rectangle ladder (a/b 2: c1 0.246, c2
 * 0.229), the Bredt box (q 369.8225 N/mm, tau 92.4556 MPa) and the
 * thin-tube identity (Bredt = the exact thin limit, 42.4413 both roads)
 * — and the three-shaft finale (solid FAILS 159.1549, tube PASS FOS
 * 3.4009). STUDY-NEVER-REPRODUCE absolute; reference ground SOURCE_LOG
 * eng-sm-ch04-ground (Beer 8e ch.3 Torsion register incl. Statically
 * Indeterminate Shafts + Design of Transmission Shafts; Gere & Goodno 9e
 * ch.3 via the Cengage faculty TOC; NPTEL IITKGP 105105108 lecs 18-21
 * Torsion-I..IV; MIT 2.001/3.11; GATE 2026 ME + VTU BCV301 — six
 * independent legs, two real books).
 */


/* ==================== seat 4.1 (som401) ====================


/* part-som401 — seat 4.1 'The Torsion Formula Earned' (ENG RUN 25,
 * orchestrator-writes after the wave + fast-tier solo relaunch died empty —
 * the 28th-31st record; THE NINTH RECYCLE hit mid-seat, state rebuilt from
 * origin/main 3106db93 per the bank-first law, zero work lost). Every
 * number rides pin_check_sm4.py 189 GREEN at engine truth exactly (W1 the
 * witness shaft: d 40 mm, L 1.5 m, T 800 N·m, G 76923.0769 MPa — J
 * 251327.4123 mm⁴, tau_max 63.6620 MPa, the ladder 15.9155/31.8310/
 * 47.7465/63.6620, phi 0.0620681 rad = 3.5564 deg, gamma_max 8.2758e-4,
 * Zp 12566.3706; W2 the hollow 60/40: J 1021017.6122, tau 23.5060, phi
 * 0.0152789 rad, priced against the same-outer solid 60 — J 1272345.0247,
 * tau 18.8628, weight ratio 0.5556, J ratio 0.8025, tau ratio 1.2462; W4
 * the stepped shaft: phi_AB 0.0248273 + phi_BC 0.0073565 = 0.0321847 rad
 * = 1.8440 deg; W6 the yield margin: tau_y 144.3376, FOS 2.2672 / 6.1405).
 * Helper family somK (stems somK, c401, f401), palette c401 value-identical
 * to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. Reference ground: Beer ch.3
 * Torsion + Gere & Goodno 9e ch.3 + NPTEL IITKGP 105105108 lecs 18-21 +
 * MIT 2.001 (SOURCE_LOG eng-sm-ch04-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c401 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f401 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somKSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somKTxt = (x: number, y: number, s: string, size = 13, color = c401.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f401}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somKLine = (x1: number, y1: number, x2: number, y2: number, color = c401.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somKRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somKCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somKDot = (x: number, y: number, color = c401.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somKPoly = (pts: [number, number][], color = c401.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somKArrow = (x1: number, y1: number, x2: number, y2: number, color = c401.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somKLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the witness shaft + the tau ladder across the radius: torque arrows
 * both ends, the shaft bar, radius ticks 0/5/10/15/20 with the pinned tau
 * reads 15.9155 / 31.8310 / 47.7465 / 63.6620 MPa, the linear climb drawn. */
const somKF1 = (): string => {
  const p: string[] = []
  p.push(somKArrow(40, 90, 96, 90, c401.amber, 3))
  p.push(somKTxt(58, 76, 'T = 800 N·m', 12.5, c401.amber))
  p.push(somKRect(96, 74, 380, 32, c401.teal, '', 0, 3))
  p.push(somKTxt(286, 66, 'solid steel shaft d 40 mm, L 1.5 m', 12.5, c401.tealInk))
  p.push(somKArrow(476, 90, 532, 90, c401.amber, 3))
  p.push(somKTxt(522, 76, 'T', 12.5, c401.amber))
  for (const [cx, rho, tau] of [[176, '5', '15.9155'], [246, '10', '31.8310'], [316, '15', '47.7465'], [386, '20', '63.6620']] as [number, string, string][]) {
    p.push(somKLine(cx, 106, cx, 150, c401.sep, 1.4, '4 3'))
    p.push(somKDot(cx, 150, c401.green, 4))
    p.push(somKTxt(cx, 166, `ρ ${rho} mm`, 11, c401.mid))
    p.push(somKTxt(cx, 182, `τ ${tau}`, 11.5, c401.ink, 'middle', '700'))
  }
  p.push(somKLine(96, 150, 386, 150, c401.sep, 1.2))
  p.push(somKLine(96, 106, 96, 190, c401.sep, 1.2))
  p.push(somKTxt(240, 206, 'the ladder climbs LINEARLY: τ(ρ) = τ_max·ρ/c', 12.5, c401.ink))
  p.push(somKTxt(96, 224, 'center: ρ = 0 → τ = 0', 11, c401.mid, 'start'))
  p.push(somKTxt(386, 224, 'surface: ρ = c = 20 mm → τ_max', 11, c401.mid, 'end'))
  return somKSvg(640, 244, 'The witness shaft under 800 newton-metres of torque with the shear-stress ladder across its radius', p.join(''))
}

/* F2 — the geometry law: two cross-sections a distance L apart, the twist
 * angle φ between the radius lines, the γ ladder annotation. */
const somKF2 = (): string => {
  const p: string[] = []
  p.push(somKCirc(130, 120, 52, c401.panel, c401.ink, 2.2))
  p.push(somKLine(130, 120, 182, 120, c401.green, 2.8))
  p.push(somKDot(130, 120, c401.ink, 3.5))
  p.push(somKTxt(130, 196, 'section 1', 11.5, c401.mid))
  p.push(somKCirc(400, 120, 52, c401.panel, c401.ink, 2.2))
  p.push(somKLine(400, 120, 452, 120, c401.sep, 1.6, '5 4'))
  p.push(somKLine(400, 120, 447, 98, c401.green, 2.8))
  p.push(somKDot(400, 120, c401.ink, 3.5))
  p.push(somKTxt(434, 96, 'φ', 14, c401.green, 'start', '700'))
  p.push(somKTxt(400, 196, 'section 2 (twisted by φ)', 11.5, c401.mid))
  p.push(somKArrow(190, 120, 342, 120, c401.sep, 1.6))
  p.push(somKTxt(266, 108, 'L = 1500 mm', 12, c401.ink))
  p.push(somKTxt(316, 50, 'plane sections stay plane; radii stay straight', 12, c401.amber, 'middle', '700'))
  p.push(somKLine(500, 70, 500, 170, c401.sep, 1.4))
  p.push(somKTxt(514, 84, 'γ(ρ) = ρ·φ/L', 12.5, c401.ink, 'start', '700'))
  p.push(somKTxt(514, 108, 'surface fiber: γ_max', 11, c401.mid, 'start'))
  p.push(somKTxt(514, 128, 'center: γ = 0', 11, c401.mid, 'start'))
  p.push(somKTxt(514, 152, 'linear in the radius', 11, c401.mid, 'start'))
  return somKSvg(640, 224, 'Two circular sections separated by L with the twist angle phi and the shear-strain ladder', p.join(''))
}

/* F3 — hollow vs solid-60 cross-sections + the honest-trade bars:
 * weight 55.6%, J 80.25%, τ +24.6% (the trade table drawn). */
const somKF3 = (): string => {
  const p: string[] = []
  p.push(somKCirc(140, 110, 62, c401.teal, '', 0))
  p.push(somKTxt(140, 114, 'solid 60', 12, c401.white, 'middle', '700'))
  p.push(somKTxt(140, 196, 'area 2827.4334 mm²', 11.5, c401.tealInk))
  p.push(somKCirc(340, 110, 62, c401.teal, '', 0))
  p.push(somKCirc(340, 110, 41.5, c401.white, c401.teal, 1.6))
  p.push(somKTxt(340, 114, 'hollow', 12, c401.tealInk, 'middle', '700'))
  p.push(somKTxt(340, 196, 'area 1570.7963 mm² (60/40)', 11.5, c401.tealInk))
  const bars: [string, number, string][] = [['weight', 0.5556, '55.6%'], ['stiffness J', 0.8025, '80.25%'], ['stress τ', 1.2462, '+24.6%']]
  bars.forEach(([name, frac, lab], i) => {
    const y = 76 + i * 44
    p.push(somKRect(490, y, 120, 20, c401.panel, '', 0, 3))
    p.push(somKRect(490, y, Math.round(100 * frac), 20, frac > 1 ? c401.amber : c401.green, '', 0, 3))
    p.push(somKTxt(484, y + 14, name, 11.5, c401.ink, 'end'))
    p.push(somKTxt(622, y + 14, lab, 12, frac > 1 ? c401.amber : c401.green, 'start', '700'))
  })
  p.push(somKLine(490, 60, 610, 60, c401.sep, 1.4))
  p.push(somKTxt(320, 224, 'the hollow keeps 80.25% of the stiffness at 55.6% of the weight — and pays +24.6% stress', 12, c401.ink))
  return somKSvg(680, 244, 'Hollow versus same-outer-diameter solid cross-sections with the honest trade bars', p.join(''))
}

/* F4 — the stepped shaft WS3 + the phi stacking: AB d 40 L 600 + BC d 60
 * L 900, T 800 through both; phi_AB 0.0248273 + phi_BC 0.0073565 rad. */
const somKF4 = (): string => {
  const p: string[] = []
  p.push(somKRect(80, 92, 200, 30, c401.teal, '', 0, 3))
  p.push(somKTxt(180, 84, 'AB: d 40, L 600', 11.5, c401.tealInk))
  p.push(somKRect(280, 82, 240, 50, c401.green, '', 0, 3))
  p.push(somKTxt(400, 74, 'BC: d 60, L 900', 11.5, c401.tealInk))
  p.push(somKArrow(30, 107, 80, 107, c401.amber, 3))
  p.push(somKArrow(520, 107, 570, 107, c401.amber, 3))
  p.push(somKTxt(44, 96, 'T = 800', 11.5, c401.amber))
  p.push(somKTxt(560, 96, 'T = 800', 11.5, c401.amber))
  p.push(somKLine(80, 170, 280, 170, c401.sep, 1.4))
  p.push(somKLine(280, 170, 520, 170, c401.sep, 1.4))
  p.push(somKPoly([[80, 170], [280, 170], [280, 148], [520, 138]], c401.orange, 2.2))
  p.push(somKDot(80, 170, c401.orange, 3.5))
  p.push(somKDot(280, 148, c401.orange, 3.5))
  p.push(somKDot(520, 138, c401.orange, 3.5))
  p.push(somKTxt(180, 190, 'φ_AB = 0.0248273 rad', 11.5, c401.orange, 'middle', '700'))
  p.push(somKTxt(400, 124, 'φ_BC = 0.0073565 rad', 11.5, c401.orange, 'middle', '700'))
  p.push(somKTxt(300, 214, 'φ_total = 0.0321847 rad = 1.8440° — the thick segment barely adds', 12.5, c401.ink))
  p.push(somKTxt(180, 232, 'τ_AB 63.6620 MPa', 11.5, c401.ink, 'middle', '700'))
  p.push(somKTxt(400, 232, 'τ_BC 18.8628 MPa', 11.5, c401.ink, 'middle', '700'))
  return somKSvg(640, 252, 'The stepped shaft with its twist stacking and per-segment stress reads', p.join(''))
}

/* F5 — the T-diagram with the gear jump: AB reads 0, jump +800 at the gear,
 * BC reads 800 — the internal-torque census. */
const somKF5 = (): string => {
  const p: string[] = []
  p.push(somKCirc(90, 80, 26, c401.panel, c401.ink, 2))
  p.push(somKTxt(90, 85, 'A', 12, c401.ink, 'middle', '700'))
  p.push(somKLine(116, 80, 296, 80, c401.teal, 3))
  p.push(somKCirc(320, 80, 26, c401.amber, c401.ink, 2))
  p.push(somKTxt(320, 85, 'B', 12, c401.white, 'middle', '700'))
  p.push(somKLine(346, 80, 550, 80, c401.teal, 3))
  p.push(somKRect(566, 64, 14, 32, c401.ink, '', 0, 2))
  p.push(somKTxt(573, 112, 'C (wall)', 11, c401.mid))
  p.push(somKArrow(320, 40, 296, 54, c401.amber, 2.4))
  p.push(somKTxt(320, 30, 'gear applies +800 N·m', 11.5, c401.amber))
  p.push(somKLine(80, 170, 580, 170, c401.sep, 1.6))
  p.push(somKLine(80, 130, 80, 210, c401.sep, 1.6))
  p.push(somKPoly([[90, 170], [320, 170], [320, 170], [346, 130], [550, 130]], c401.green, 2.4, c401.panel))
  p.push(somKTxt(200, 186, 'AB reads 0', 11.5, c401.mid))
  p.push(somKTxt(452, 146, 'BC reads 800 N·m', 11.5, c401.green, 'middle', '700'))
  p.push(somKLine(320, 170, 320, 130, c401.red, 2.4))
  p.push(somKTxt(352, 162, 'jump = 800 (the gear\u2019s own torque)', 11.5, c401.red, 'start'))
  p.push(somKTxt(330, 232, 'internal torque is piecewise: it can only change where an external torque sits', 12.5, c401.ink))
  return somKSvg(640, 252, 'The internal torque diagram with the 800 newton-metre jump at the gear station', p.join(''))
}

/* F6 — the yield-margin map: the tau ladder bars vs the tau_y 144.3376 line,
 * FOS 2.2672 annotated. */
const somKF6 = (): string => {
  const p: string[] = []
  const bars: [string, number][] = [['ρ5', 15.9155], ['ρ10', 31.8310], ['ρ15', 47.7465], ['ρ20', 63.6620]]
  bars.forEach(([name, v], i) => {
    const x = 110 + i * 90
    const hgt = Math.round(v * 1.15)
    p.push(somKRect(x, 200 - hgt, 54, hgt, c401.green, '', 0, 3))
    p.push(somKTxt(x + 27, 216, name, 11.5, c401.mid))
    p.push(somKTxt(x + 27, 200 - hgt - 8, String(v), 11, c401.ink, 'middle', '700'))
  })
  const yty = 200 - Math.round(144.3376 * 1.15)
  p.push(somKLine(80, yty, 460, yty, c401.red, 2.4, '7 5'))
  p.push(somKTxt(462, yty + 4, 'τ_y = 144.3376', 11.5, c401.red, 'start', '700'))
  p.push(somKTxt(300, 250, 'FOS = τ_y / τ_max = 144.3376 / 63.6620 = 2.2672', 12.5, c401.ink, 'middle', '700'))
  p.push(somKTxt(300, 270, 'the yield line sits 2.27 ladders above the surface fiber', 12, c401.mid))
  p.push(somKTxt(300, 46, 'the margin map (MPa)', 13, c401.ink, 'middle', '700'))
  return somKSvg(640, 290, 'The yield margin map with the stress ladder bars and the shear yield line', p.join(''))
}

export const lessonSom401: Lesson = {
  id: 'som-torsion-formula-earned',
  number: '4.1',
  title: 'The Torsion Formula Earned',
  concepts: ['torsion formula', 'polar moment of inertia', 'shear-stress ladder', 'angle of twist', 'hollow versus solid', 'plane sections stay plane', 'yield margin'],
  objectives: [
    'Earn the elastic torsion formula from geometry, material and equilibrium — not memorize it',
    'Read the linear shear-stress ladder on a circular shaft at any radius',
    'Price hollow shafts honestly against solid ones with the weight-stiffness-stress trade',
    'Stack the angle of twist across stepped shafts segment by segment',
    'Size the yield margin using the shear-yield bridge from chapter 3',
  ],
  prerequisites: ['som-saint-venant-concentrations-multiaxial'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'The moment the axial story leaves the line' },
    { kind: 'para', text: 'Three chapters of this book pulled and pushed along a single line. The specimen bar was cut by a normal stress, strained along its axis, bolted between walls, heated, and notched — and every one of those stories kept its force and its deformation pointing the same way. A rotating shaft breaks that habit. Grab a wrench and twist a bar about its own axis: the force never points along the bar at all, it circulates. The internal answer to a circulating load is a circulating stress — shear, living in the cross-section plane — and the bar answers by rotating one end relative to the other through an angle so small you would miss it if you blinked. That rotating answer is the angle of twist, and the circulating internal load is the torque, measured in newton-metres.' },
    { kind: 'para', text: 'The honest first question is the one this book always asks: can we GUESS the stress, or must we EARN it? In chapter 1 the axial read σ = P/A came from a one-line cut and a one-line equilibrium. Torsion refuses that shortcut. You cannot cut a twisted shaft and balance torques alone, because equilibrium tells you the torque T crosses the section — but nothing about how T is DISTRIBUTED over the area. The same torque on a solid shaft, a hollow one, or a square one spreads completely differently. The distribution is a geometry story, and geometry stories in this book are earned in three steps: kinematics first (what the deformation looks like), then the material (how stress rides on that deformation), then equilibrium (how the stress must integrate back to the torque). Every circular-shaft formula you will ever use is that three-step earn, run once and forever.' },
    { kind: 'para', text: 'So the chapter\u2019s first lesson carries the whole shelf\u2019s most-used formula on its back, and carries it honestly. We will earn τ = T·ρ/J from first principles on a witness shaft we can price end to end, read the linear ladder it predicts, price a hollow shaft against a solid one without sentiment, stack twist across a stepped shaft, draw the internal-torque diagram with its jumps, and close with the yield margin — the same discipline that closed chapters 1 through 3, now spinning.' },
    { kind: 'terms', items: [
      { term: 'torque T', def: 'the twisting moment applied to a shaft, in N·m; the torsion twin of the axial force P' },
      { term: 'angle of twist φ', def: 'the rotation of one cross-section relative to another, in RADIANS in every formula; tiny for metal shafts' },
      { term: 'shear strain γ', def: 'the angular distortion of a small element, γ(ρ) = ρ·φ/L — linear in the radius ρ' },
      { term: 'polar moment of inertia J', def: 'the cross-section\u2019s twist resistance, ∫ρ² dA over the area; mm⁴; J = πd⁴/32 for a solid circle' },
      { term: 'polar modulus Zp', def: 'J divided by the outer radius c, in mm³; the stress-ready form of the section property' },
      { term: 'shear modulus G', def: 'the material\u2019s stiffness in shear, τ = G·γ; our register steel carries G = 76923.0769 MPa' },
      { term: 'torsional rigidity GJ', def: 'the product that prices twist: φ = TL/(GJ); the stiffer the rigidity, the smaller the twist' },
    ] },
    { kind: 'heading', text: 'The three-step earn' },
    { kind: 'para', text: 'Take a solid circular shaft of radius c, length L, and twist one end relative to the other by an angle φ. The earn starts with a geometric bet about the deformation — the same bet Saint-Venant\u2019s license taught us to make carefully in chapter 3: for a CIRCULAR bar, plane cross-sections stay plane and circular, and each radius line stays straight while the whole section rotates rigidly about the axis. That bet is not obvious — square sections break it, which is exactly seat 4.4\u2019s territory — but for circles it is exact, and it says the rotation accumulates linearly along the length: a section at distance x from the fixed end has rotated by φ·x/L.' },
    { kind: 'derivation', title: 'The torsion earn, run once and forever', statement: 'A solid circular shaft of radius c and length L carries a torque T with one end fixed. Earn the stress distribution and the twist angle from geometry, material and equilibrium — no recall, three honest steps.', steps: [
      { label: 'Geometry: the strain ladder', formula: '\\gamma(\\rho) = \\frac{\\rho\\,\\varphi}{L}', explanation: 'A small fiber at radius ρ shears by the relative rotation of the two sections it joins: the outer fiber at ρ = c distorts most, the center fiber not at all. Shear strain is an angle, so γ(ρ) = ρ·φ/L — LINEAR in the radius, zero at the center, maximum at the surface. This linearity is geometry\u2019s gift; no material has spoken yet.' },
      { label: 'Material: Hooke in shear', formula: '\\tau(\\rho) = G\\,\\gamma(\\rho) = \\frac{G\\varphi}{L}\\,\\rho', explanation: 'In the elastic range the shear stress rides the strain through the shear modulus G — the constant chapter 2 derived as E/(2(1+ν)). Our register steel carries E 200 GPa and ν 0.30, so G = 200000/2.6 = 76923.0769 MPa. The stress distribution inherits the linearity: τ(ρ) grows from zero at the center to G·φ·c/L at the surface.' },
      { label: 'Equilibrium: integrate the ladder', formula: 'T = \\int_A \\tau(\\rho)\\,\\rho\\,\\,dA = \\frac{G\\varphi}{L} \\int_A \\rho^2\\, dA = \\frac{G\\varphi}{L}\\, J', explanation: 'Each stress element τ·dA at lever arm ρ carries a moment τ·ρ·dA about the axis; their sum must equal the applied torque T. The integral ∫ρ² dA over the whole cross-section is the polar moment of inertia J — pure section geometry. The ladder\u2019s linearity makes the integral clean.' },
      { label: 'Solve: the two earned formulas', formula: '\\varphi = \\frac{T\\,L}{G\\,J} \\qquad \\tau(\\rho) = \\frac{T\\,\\rho}{J}', explanation: 'Two results for one earn: the twist formula φ = TL/(GJ) and the stress formula τ = Tρ/J. At the surface ρ = c the elastic torsion formula reads τ_max = T·c/J — or, with the polar modulus Zp = J/c, τ_max = T/Zp. Every one of the chapter\u2019s numbers rides these two lines.' },
    ], result: 'φ = TL/(GJ) and τ(ρ) = Tρ/J — stress is a section question, twist a section-plus-material question, both exact inside the four-assumption passport.' },
    { kind: 'equation', latex: 'J = \\frac{\\pi d^4}{32}', note: 'solid circular section — the diameter\u2019s FOURTH power: doubling d multiplies J by sixteen' },
    { kind: 'equation', latex: 'J = \\frac{\\pi}{32}\\left(d_o^4 - d_i^4\\right)', note: 'hollow circular section — outer and inner diameters; the same fourth-power law on each boundary' },
    { kind: 'para', text: 'Notice what the earn bought us that guessing never could. The stress formula carries no material at all — τ = Tρ/J is pure geometry times load — while the twist formula carries the material through GJ. That split is worth naming: STRESS is a section question, TWIST is a section-plus-material question. And notice the exponent: J carries d to the fourth power, so the section\u2019s size dominates everything. The witness shaft below will show what that fourth power does to a 25 percent diameter change.' },
    { kind: 'figure', caption: 'The geometry law: two circular sections a length L apart, the radius line rotating by φ, the shear strain γ(ρ) = ρ·φ/L linear in the radius — zero at the center, maximum at the surface.', svg: somKF2() },
    { kind: 'para', text: 'Figure F2 is the earn\u2019s first step drawn honestly. The left section is the fixed face; the right one has rotated by φ — and the crucial content of the picture is what did NOT move: the section stayed flat and round, and its radius line is still straight. The outer fiber traveled further than the inner one for the same rotation, which is precisely the linear ladder γ(ρ) = ρφ/L. Everything else in this chapter is bookkeeping on that picture.' },
    { kind: 'example', title: 'The witness shaft, priced end to end', steps: [
      'Split: the witness shaft is solid steel, d 40 mm, L 1.5 m (1500 mm), carrying T 800 N·m; the register gives G 76923.0769 MPa.',
      'Take: J = πd⁴/32 = π·40⁴/32 = 251327.4123 mm⁴ — the section\u2019s whole story in one number.',
      'Take: τ_max = T·c/J with c 20 mm: 800000·20/251327.4123 = 63.6620 MPa. The second road 16T/(πd³) gives the same 63.6620 — two roads, one truth.',
      'Take: φ = TL/(GJ) = 800000·1500/(251327.4123·76923.0769) = 0.0620681 rad = 3.5564° — under four degrees over a metre and a half.',
      'Check: γ_max = c·φ/L = 20·0.0620681/1500 = 8.2758e-4, and G·γ_max = 76923.0769·8.2758e-4 = 63.6620 MPa — Hooke closes the loop on the pinned read.',
      'Check: the ladder at ρ 5/10/15/20 mm reads 15.9155 / 31.8310 / 47.7465 / 63.6620 MPa — each exactly τ_max·ρ/c, the linearity the earn promised.',
      'Hence: the witness shaft is priced end to end — J 251327.4123 mm⁴, τ_max 63.6620 MPa, φ 0.0620681 rad, Zp = J/c = 12566.3706 mm³ — and every later seat reuses these pins.',
    ], answer: 'J 251327.4123 mm⁴; τ_max 63.6620 MPa at the surface; φ 0.0620681 rad = 3.5564°; the ladder 15.9155/31.8310/47.7465/63.6620 MPa — one shaft, fully priced.' },
    { kind: 'heading', text: 'The ladder, read' },
    { kind: 'figure', caption: 'The witness shaft under 800 N·m with the shear-stress ladder across its radius: 15.9155 / 31.8310 / 47.7465 / 63.6620 MPa at ρ 5/10/15/20 mm — the linear climb τ(ρ) = τ_max·ρ/c.', svg: somKF1() },
    { kind: 'para', text: 'Figure F1 is the earn\u2019s payoff drawn to scale. The ladder is the whole distribution: zero at the center, 63.6620 MPa at the surface, perfectly straight between. Read it as the shaft\u2019s own honesty report — the material near the axis is loafing, the material at the skin is working, and the average of the ladder integrated with its lever arms returns exactly 800 N·m. A hollow shaft, next section, will simply refuse to employ the loafing middle.' },
    { kind: 'para', text: 'The ladder also explains why torsion is unforgiving of cracks and keyways: the working material is the skin. An axial bar stressed uniformly loses one fiber and its neighbors absorb the load; a twisted shaft loses material exactly where the stress peaked. That is why seat 4.4\u2019s concentration reads — fillets and keyways multiplying the surface stress — matter more in shafts than almost anywhere else, and why shaft design lives or dies at the surface.' },
    { kind: 'para', text: 'A reading discipline belongs with the ladder, and it is worth stating as a habit rather than a formula. Every torsion question is answered in the same order — the section first (J or Zp, from the geometry alone), then the stress (τ = Tρ/J at the radius the question names), then the twist (φ = TL/(GJ) with the material allowed to speak), then the margin (the read against τ_y or the allowable). That order is not stylistic: each step feeds the next, and skipping to the answer invites the two classic slips — quoting a stress from an uncomputed J, or a twist in degrees fed to a formula that eats radians. The exercises at this seat’s end run the discipline until it is reflex; seat 4.2 will add the power line to the same chain and seat 4.3 will hang design on it.' },
    { kind: 'para', text: 'It is also worth saying what the ladder means physically, because the formula’s simplicity hides a stranger picture. The material of the shaft does not all twist equally — every cross-section rotates rigidly by the same growing angle, yet the FIBERS between two adjacent sections shear by amounts proportional to their radius. The center fiber is technically unstressed; it contributes nothing to the torque capacity and everything to the weight bill. Engineering materials cost money and mass, and the ladder says plainly that a solid circular shaft spends both on material that does little. The next section turns that observation into the hollow-shaft trade, one of the oldest and most satisfying economies in engineering.' },
    { kind: 'callout', tone: 'warn', title: 'The center-of-the-earth trap', text: 'The most common exam slip is reading τ_max at the CENTER of the shaft — the axial habit of σ = P/A, which is uniform, smuggled into torsion. Torsion\u2019s center carries ZERO shear stress: the ladder starts at zero and climbs. The second slip is quoting φ in degrees inside a formula — φ = TL/(GJ) eats radians, always; 3.5564° must enter the ledger as 0.0620681 rad. The third is mixing J and Zp: τ = T·c/J and τ = T/Zp are the same statement, but T/J alone is dimensionally wrong.' },
    { kind: 'heading', text: 'Hollow versus solid: the honest trade' },
    { kind: 'para', text: 'Now put the ladder to work. The solid shaft\u2019s middle carries almost nothing — at ρ 10 mm, exactly half the radius, the stress is 31.8310 MPa, barely half the surface read. Why pay steel for it? Replace the middle with air: a hollow shaft with outer diameter 60 and inner 40, the hollow comparator WS2. Its J = π(60⁴ − 40⁴)/32 = 1021017.6122 mm⁴ — four times the witness shaft\u2019s, from a ring of steel. At the same 800 N·m its surface stress is 800000·30/1021017.6122 = 23.5060 MPa, and its twist is 0.0152789 rad = 0.8754° — the stiffest story per kilogram in the chapter.' },
    { kind: 'para', text: 'But honesty demands the correct comparator: the same-outer-diameter SOLID d 60, not the smaller witness. The solid 60 has J 1272345.0247 mm⁴, τ 18.8628 MPa, and a cross-sectional area of 2827.4334 mm². The hollow keeps 80.25 percent of that stiffness (1021017.6122/1272345.0247) while using 55.56 percent of the material (1570.7963/2827.4334) — and pays for the diet with 24.62 percent more surface stress (23.5060/18.8628). That is the whole trade in three ratios, and it is the trade every transmission design makes: weight saved now, stress margin spent now.' },
    { kind: 'table', caption: 'The hollow-vs-solid trade at T 800 N·m (engine truth)', head: ['quantity', 'solid d 60', 'hollow 60/40', 'ratio (hollow/solid)'],
      rows: [
        ['area (weight)', '2827.4334 mm²', '1570.7963 mm²', '0.5556'],
        ['J', '1272345.0247 mm⁴', '1021017.6122 mm⁴', '0.8025'],
        ['τ_max', '18.8628 MPa', '23.5060 MPa', '1.2462'],
        ['φ (L 1.5 m)', '0.0122608 rad', '0.0152789 rad', '1.2462'],
      ] },
    { kind: 'figure', caption: 'The honest trade drawn: the hollow keeps 80.25% of the stiffness at 55.6% of the weight and pays +24.6% surface stress — the table in picture form.', svg: somKF3() },
    { kind: 'para', text: 'The table\u2019s fourth row is the twist read, and it obeys the same law the stress row does: the hollow twists 24.62 percent more than the solid 60 — exactly the inverse of the J ratio 0.8025 — because twist and J are exactly inversely proportional at fixed T and L. Notice the elegance: the stress ratio and the twist ratio are IDENTICAL (1.2462 both rows), because both divide by the same J. Read the table as a menu: the hollow is the right order when weight is the currency (aircraft, bicycles, long spans between bearings), the solid when the currency is peak strength or simplicity (short stubs, spindles, where the inner boundary would cost more to machine than the steel weighs).' },
    { kind: 'para', text: 'Nature filed this patent long before we did: bone shafts are hollow, bamboo is hollow, bird wing-bones are hollow — every weight-carrying tube in biology puts its material where the ladder works and abandons the middle where it does not. The fourth-power law is why the trick works so well: J depends on where the area sits, not how much of it there is, and the ring puts ALL of its area at the large radii where ρ² is biggest.' },
    { kind: 'heading', text: 'Two diameters, one torque: the stepped shaft' },
    { kind: 'para', text: 'Real transmission lines change diameter — bearings seat on one size, couplings on another. The stepped shaft WS3 carries the witness\u2019s 800 N·m through a d 40 segment AB of length 600 mm into a d 60 segment BC of length 900 mm. The stress side is per-segment: AB carries the witness\u2019s 63.6620 MPa (same d, same T), BC carries 800000·30/1272345.0247 = 18.8628 MPa. The twist side stacks: each segment contributes φ = TL/(GJ) with its OWN J, and the total is the sum — φ_AB = 0.0248273 rad plus φ_BC = 0.0073565 rad gives 0.0321847 rad = 1.8440° end to end.' },
    { kind: 'figure', caption: 'The stepped shaft WS3: AB (d 40, 600 mm) twisting 0.0248273 rad, BC (d 60, 900 mm) adding 0.0073565 rad — φ_total 0.0321847 rad = 1.8440°, with each segment\u2019s stress read.', svg: somKF4() },
    { kind: 'para', text: 'Figure F4 shows why the thick segment barely contributes: despite being longer (900 versus 600 mm), its J is five times larger, so its twist share is 0.0073565 against the thin segment\u2019s 0.0248273 — under a quarter of the total. The lesson generalizes into the multi-segment recipe this chapter will use everywhere: compute each segment\u2019s φ = T·L/(G·J) with the segment\u2019s own T, L and J, then add. Superposition of twists is legitimate because twist is linear in T — the same license chapter 3 used for deformations.' },
    { kind: 'heading', text: 'The internal-torque diagram' },
    { kind: 'para', text: 'Before stacking anything, the torque carried by each station must be known — and that is the T-diagram\u2019s job, the torsion twin of chapter 5\u2019s coming shear and moment diagrams. The rule is one sentence: internal torque is constant between external torques and JUMPS at each one, the jump equal to that external torque itself. A gear applying +800 N·m at station B on a shaft whose free end A carries nothing and whose wall C reacts with −800 N·m gives the piecewise census: AB reads 0, BC reads 800, and the jump at B is exactly 800.' },
    { kind: 'figure', caption: 'The internal-torque diagram: segment AB reads 0, the gear at B jumps the read by 800 N·m (its own torque), and BC carries 800 to the reacting wall.', svg: somKF5() },
    { kind: 'para', text: 'Figure F5\u2019s jump is the diagram\u2019s whole grammar: the T-diagram can only change where an external torque sits, so every jump is a station, every station a gear or a coupling or a wall, and every jump\u2019s height is that station\u2019s own torque. Seat 4.2 will build production lines on this grammar — motors at one end, loads at stations between — and the multi-segment stacking of this seat becomes a simple census once the T-diagram is drawn. Draw the diagram FIRST; it is the cheapest insurance against twisting the wrong segment in your head.' },
    { kind: 'heading', text: 'The yield margin' },
    { kind: 'para', text: 'The register steel yields in tension at σ_y 250 MPa, but torsion stresses in shear. Chapter 3\u2019s multiaxial register supplies the honest bridge: the distortion-energy (von Mises) criterion reads shear yield as τ_y = σ_y/√3 = 250/1.7320508 = 144.3376 MPa. Against the witness shaft\u2019s 63.6620 MPa the factor of safety is 144.3376/63.6620 = 2.2672; against the hollow\u2019s 23.5060 MPa it is 6.1405. Both margins are comfortable at 800 N·m — the shafts would need roughly 2.27 and 6.14 times the torque to reach first yield at the skin.' },
    { kind: 'figure', caption: 'The margin map: the ladder bars against the τ_y 144.3376 MPa line — FOS 2.2672 on the witness shaft, the yield line 2.27 ladder-heights above the surface fiber.', svg: somKF6() },
    { kind: 'para', text: 'The margin map\u2019s honest footnote: first yield at the skin is not the end of the story — a ductile shaft redistributes and carries more (the elastoplastic torsion story is graduate-school territory this shelf names but does not price) — but design codes still price the elastic margin, because service loads are meant to stay elastic with room for the unexpected. The von-Mises bridge itself carries an honest ≈: real shaft steels\u2019 shear yield sits close to but not exactly on σ_y/√3, and seat 4.4\u2019s concentration reads will spend margin accordingly.' },
    { kind: 'callout', tone: 'theorem', title: 'The torsion earn, stated once', text: 'For a circular shaft in the elastic range: plane sections stay plane and radii stay straight (geometry); τ = Gγ with γ(ρ) = ρφ/L (material); equilibrium integrates the ladder to T. The two earned lines — φ = TL/(GJ) and τ = Tρ/J — hold for solid and hollow circles alike, J = πd⁴/32 and J = π(d_o⁴ − d_i⁴)/32. Twist and J are inversely proportional; stress and the radius are directly proportional. Every number in this chapter rides these lines.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This lesson\u2019s examination costumes: the J-first question (compute J before anything — πd⁴/32 or π(d_o⁴ − d_i⁴)/32), the ladder question (τ at ρ as a fraction of τ_max — ρ/c, always linear), the two-roads τ_max check (Tc/J and 16T/πd³ must agree), the radian trap (φ in, degrees out), the stepped stack (Σ TL/GJ with each segment\u2019s own values), the T-diagram jump (the gear\u2019s own torque), and the hollow trade (weight, J, τ — three ratios, no sentiment). Name the costume, run the pinned ladder, quote the units.' },
    { kind: 'callout', tone: 'historical', title: 'Coulomb\u2019s wires, Saint-Venant\u2019s memoir', text: 'Charles-Augustin de Coulomb twisted iron wires in 1784 and published the torsion pendulum that bears his name — the first honest measurement of stiffness in rotation, and the reason torsion balances measured magnetic forces for a century. The elastic theory waited for Barré de Saint-Venant, whose 1855 memoirs solved torsion of noncircular sections by the semi-inverse method — the same memoirs chapter 3 quoted for his decay principle. The circle came first because it is the one section where plane sections survive; the noncircular wreckage Saint-Venant mapped is seat 4.4\u2019s honest limits. Coulomb measured, Saint-Venant earned — the shelf\u2019s whole method in two names.' },
    { kind: 'para', text: 'One more honest word before the hand-off. Everything this lesson earned is licensed by its assumptions: small strains (twists of a few degrees), linear elasticity (stresses below yield — the margin map is the license), circular sections (plane sections survive — the bet that fails on squares), and pure torsion (no bending riding along). When a real shaft bends while it twists, the two stories superpose their stresses and the margin must be priced on the combination — chapter 8\u2019s combined-loading territory, named here so it never surprises. Within the license, the two earned formulas are exact: no chart reads, no approximations, no ≈. It is the last exact formula the chapter carries, and it is worth savoring — the honest limits arrive in three seats.' },
    { kind: 'para', text: 'The hand-off: we have the stress ladder and the twist formula, but the chapter\u2019s engine room is still dark — how much POWER does a spinning shaft actually carry, how does the design ladder price stress against twist, and which limit governs? Seat 4.2 turns the crank: P = T·ω, the same-torque twins, and the both-limits rule that turns these formulas into a designed shaft.' },
    { kind: 'quiz', title: 'Seat 4.1 check', items: [
      { q: 'In the elastic range, how does the shear stress τ vary with the radius ρ in a solid circular shaft carrying a fixed torque?',
        options: ['It is uniform across the whole cross-section, like the axial read P/A', 'It grows with the SQUARE of the radius, because the lever arm is ρ', 'It is largest at the center where the material twists most', 'It is zero at the surface and maximum at the center', 'It grows LINEARLY with the radius: τ(ρ) = T·ρ/J, zero at the center, maximum at the surface'],
        answer: 4,
        explain: 'The three-step earn gives γ(ρ) = ρφ/L — linear in the radius — and Hooke passes the linearity straight to τ(ρ) = Tρ/J. The center fiber (ρ 0) carries zero shear; the surface carries τ_max. Uniform belongs to the AXIAL story; the ρ² law belongs to J itself (the integral of τ·ρ), not to the stress ladder.' },
      { q: 'The polar moment of inertia of a SOLID circular shaft of diameter 40 mm is —',
        options: ['πd³/16 = 12566.4 mm³ (that is the polar modulus, not a moment)', '15707.9633 mm⁴ (the d 20 value)', '1256.6371 mm² (that is the cross-sectional area)', '251327.4123 mm⁴', '5026.5482 mm⁴ (a quarter of the truth)'],
        answer: 3,
        explain: 'J = πd⁴/32 = π·40⁴/32 = π·80000 = 251327.4123 mm⁴ — the witness shaft\u2019s pinned J. The πd³/16 form is the polar modulus Zp (dimension mm³ — a stress-ready J/c), 15707.9633 is J for d 20 (fourth-power shrink), and 1256.6371 mm² is the AREA πd²/4 — area is not a twist property.' },
      { q: 'The witness shaft (d 40, L 1.5 m, T 800 N·m, G 76923.0769 MPa) carries a maximum shear stress of —',
        options: ['31.8310 MPa (the mid-radius read, not the surface)', '23.5060 MPa (the hollow comparator\u2019s read)', '144.3376 MPa (that is the shear YIELD τ_y, not the working stress)', '159.1549 N·m per mm² (units scrambled)', '63.6620 MPa'],
        answer: 4,
        explain: 'τ_max = T·c/J = 800000·20/251327.4123 = 63.6620 MPa — and the second road 16T/(πd³) agrees. 31.8310 MPa is the ladder\u2019s ρ 10 read (half the radius, half the stress); 144.3376 MPa is τ_y = 250/√3, the yield line the margin is measured AGAINST; 23.5060 MPa belongs to the hollow 60/40.' },
      { q: 'The geometric bet that makes the circular torsion earn exact is —',
        options: ['Plane cross-sections stay plane and circular, and radii stay straight while sections rotate rigidly', 'The cross-section bulges outward proportionally to the torque', 'Shear stress distributes uniformly so equilibrium is one line', 'The shaft\u2019s length shortens by half the twist angle', 'The material\u2019s volume changes under pure shear'],
        answer: 0,
        explain: 'For CIRCULAR sections the plane-stays-plane bet is exact — it is what makes γ(ρ) = ρφ/L linear and the whole earn clean. Bulging and volume change do not happen in elastic shear (dilatation e = 0 under pure shear, chapter 3\u2019s law); uniform distribution is exactly what torsion REFUSES to do — that is why the earn has three steps at all. The plane bet fails on noncircular sections: seat 4.4\u2019s warping story.' },
      { q: 'The hollow comparator (outer 60 / inner 40) keeps what fraction of the SAME-OUTER-DIAMETER solid d 60\u2019s stiffness J, and at what stress cost?',
        options: ['J ratio 0.8025 with ZERO stress penalty — the middle carried nothing anyway', 'J ratio 0.5556 with a 24.6% stress penalty (weight confused with stiffness)', 'J ratio 0.8025 with a 24.6% LOWER stress (diet for free)', 'J ratio 1.2462 with a 20% lower stress (ratios inverted)', 'J ratio 0.8025 with a 24.6% HIGHER surface stress — the honest trade'],
        answer: 4,
        explain: 'J_hollow/J_solid60 = 1021017.6122/1272345.0247 = 0.8025, and τ_hollow/τ_solid60 = 23.5060/18.8628 = 1.2462 — 80.25% of the stiffness, +24.62% stress, at 55.56% of the weight. 0.5556 is the WEIGHT ratio, not the stiffness ratio; stress never comes free — removing the middle raises the surface read because J shrank more than the load did.' },
    ] },
    { kind: 'exercises', title: 'Seat 4.1 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A solid steel shaft of diameter 50 mm and length 2 m carries a torque of 1200 N·m (G 76923.0769 MPa). Compute its polar moment of inertia, its maximum shear stress, and its angle of twist in radians.',
          solution: ['Split: three reads — J, τ_max, φ — each from one earned line.',
            'Take: J = πd⁴/32 = π·50⁴/32 = 613592.3152 mm⁴.',
            'Take: τ_max = T·c/J = 1200000·25/613592.3152 = 48.8924 MPa — or 16T/(πd³), same road.',
            'Take: φ = TL/(GJ) = 1200000·2000/(613592.3152·76923.0769) = 0.0508479 rad.',
            'Check: the fourth-power sanity — d 50 versus the witness\u2019s d 40: J grew 2.44× and τ_max fell from 63.6620 to 48.8924 MPa at 1.5× the torque.',
            'Hence: J 613592.3152 mm⁴, τ_max 48.8924 MPa, φ 0.0508479 rad — one torque, three pinned reads.'],
          answer: 'J 613592.3152 mm⁴; τ_max 48.8924 MPa; φ 0.0508479 rad.',
          figures: [{ caption: 'The d 50 variant shaft under 1200 N·m with its surface read 48.8924 MPa and twist 0.0508479 rad — the S1 ladder drawn small.', svg: somKSvg(560, 210, 'The d 50 shaft with its stress and twist reads', [somKArrow(24, 88, 66, 88, c401.amber, 2.6), somKRect(66, 72, 300, 30, c401.teal, '', 0, 3), somKTxt(216, 66, 'd 50 mm, L 2 m, T 1200 N·m', 12, c401.tealInk), somKArrow(366, 88, 408, 88, c401.amber, 2.6), somKTxt(120, 132, 'τ_max 48.8924 MPa', 12, c401.ink, 'start', '700'), somKTxt(120, 154, 'φ 0.0508479 rad = 2.913°', 12, c401.ink, 'start'), somKTxt(120, 176, 'J 613592.3152 mm⁴', 12, c401.mid, 'start'), somKLine(66, 102, 366, 102, c401.sep, 1.2), somKTxt(280, 196, 'the ladder at ρ 12.5: 24.4462 MPa', 11.5, c401.mid)]) }] },
        { q: 'On the witness shaft (d 40, T 800 N·m), read the shear stress at radius ρ 10 mm — and say what law puts that number exactly halfway between zero and 63.6620 MPa.',
          solution: ['Split: a ladder read — the law is τ(ρ) = τ_max·ρ/c.',
            'Take: τ(10) = 63.6620·10/20 = 31.8310 MPa.',
            'Check: half the radius gives half the stress — the ladder is LINEAR, the earn\u2019s geometry gift.',
            'Hence: 31.8310 MPa at ρ 10, exactly halfway, because the ladder is a straight line from 0 at the center to 63.6620 at the skin.'],
          answer: '31.8310 MPa — half of τ_max, by the linearity of τ(ρ) = τ_max·ρ/c.' },
        { q: 'Compute the polar moment of inertia of a solid shaft of diameter 20 mm, and state how many times smaller it is than the witness shaft\u2019s (d 40).',
          solution: ['Split: J = πd⁴/32 at d 20.',
            'Take: J = π·20⁴/32 = 15707.9633 mm⁴.',
            'Check: the ratio to the witness is 251327.4123/15707.9633 = 16.0 exactly — halving d divides J by 2⁴.',
            'Hence: 15707.9633 mm⁴, sixteen times smaller — the fourth-power wall at its harshest.'],
          answer: 'J 15707.9633 mm⁴ — sixteen times smaller than d 40 (the fourth-power law).' },
      ] },
      { level: 'L2', questions: [
        { q: 'A hollow steel shaft has outer diameter 50 mm and inner diameter 30 mm and carries T 600 N·m. Compute J and the maximum shear stress.',
          solution: ['Split: the hollow J formula first, then the surface stress.',
            'Take: J = π(50⁴ − 30⁴)/32 = π(6250000 − 810000)/32 = 534070.7511 mm⁴.',
            'Take: τ_max = T·c/J = 600000·25/534070.7511 = 28.0863 MPa.',
            'Check: c is the OUTER radius — the ladder still climbs from the INNER wall (ρ 15: 16.8518 MPa) to the outer surface; the hole does not zero the ladder, it starts it higher.',
            'Hence: J 534070.7511 mm⁴, τ_max 28.0863 MPa.'],
          answer: 'J 534070.7511 mm⁴; τ_max 28.0863 MPa at the outer surface.' },
        { q: 'Re-read the witness hollow trade (60/40 against the same-outer solid 60): the ratios are weight 0.5556, stiffness 0.8025, stress 1.2462. Say in one honest sentence what each ratio buys and what it costs.',
          solution: ['Split: three ratios, three currencies.',
            'Take: weight 0.5556 — the hollow carries 44.4% LESS mass into the same duty: the BUY.',
            'Take: stiffness 0.8025 — it gives up 19.75% of the twist resistance: the PAY, felt as 24.62% more twist.',
            'Take: stress 1.2462 — the surface works 24.62% harder, so the yield margin shrinks from 7.6520 to 6.1405 on the register steel: the PRICE.',
            'Check: the ratios are consistent — stress and twist ratios are both exactly 1/0.8025, because both divide by J.',
            'Hence: buy weight, pay stiffness and margin — the trade is honest only when all three rows are read.'],
          answer: 'The hollow buys 44.4% weight, pays 19.75% stiffness and spends 24.62% more surface stress — one trade, three currencies.',
          figures: [{ caption: 'The trade table in picture form: the three ratio bars — weight 55.6% (green, the buy), stiffness 80.25% (green), stress 124.6% (amber, the price) — redrawn for E5.', svg: somKSvg(560, 190, 'The honest trade bars for exercise E5', [(() => { const rows: [string, number, string][] = [['weight', 0.5556, '55.6% — the BUY'], ['stiffness J', 0.8025, '80.25%'], ['stress τ_max', 1.2462, '+24.6% — the PRICE']]; const p: string[] = []; rows.forEach(([nm, fr, lab], i) => { const y = 40 + i * 44; p.push(somKRect(180, y, 220, 22, c401.panel, '', 0, 3)); p.push(somKRect(180, y, Math.round(180 * fr), 22, fr > 1 ? c401.amber : c401.green, '', 0, 3)); p.push(somKTxt(172, y + 15, nm, 12, c401.ink, 'end')); p.push(somKTxt(406, y + 15, lab, 11.5, fr > 1 ? c401.amber : c401.green, 'start', '700')); }); p.push(somKLine(180, 32, 400, 32, c401.sep, 1.4)); p.push(somKTxt(290, 172, 'stress and twist ratios = 1/0.8025 — one law, two rows', 11.5, c401.mid)); return somKSvg(560, 190, 'Trade bars', p.join('')) })()]) }] },
        { q: 'On the witness shaft (φ 0.0620681 rad over L 1500 mm), compute the shear strain at mid-radius (ρ 10 mm) and verify Hooke in shear there.',
          solution: ['Split: γ(ρ) = ρ·φ/L, then τ = G·γ.',
            'Take: γ(10) = 10·0.0620681/1500 = 4.1379e-4 rad.',
            'Take: τ = G·γ = 76923.0769·4.1379e-4 = 31.8310 MPa — the E2 read, closed by Hooke.',
            'Check: the surface pair (8.2758e-4, 63.6620 MPa) and the mid pair (4.1379e-4, 31.8310 MPa) sit on the same line through the origin — γ and τ ladder together.',
            'Hence: γ mid 4.1379e-4, τ mid 31.8310 MPa — the material law rides the geometry law exactly.'],
          answer: 'γ 4.1379e-4 at mid-radius; G·γ = 31.8310 MPa — Hooke verified on the ladder.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Stack the twist across the stepped shaft WS3 (AB: d 40, L 600; BC: d 60, L 900; T 800 N·m through both) and give φ_total in radians and degrees.',
          solution: ['Split: each segment contributes φ = TL/(GJ) with its own J.',
            'Take: J_AB = 251327.4123 mm⁴ → φ_AB = 800000·600/(251327.4123·76923.0769) = 0.0248273 rad.',
            'Take: J_BC = π·60⁴/32 = 1272345.0247 mm⁴ → φ_BC = 800000·900/(1272345.0247·76923.0769) = 0.0073565 rad.',
            'Take: φ_total = 0.0248273 + 0.0073565 = 0.0321847 rad = 1.8440°.',
            'Check: the LONGER, THICKER segment contributes under a quarter of the twist — J\u2019s fourth power beats L\u2019s first power.',
            'Hence: φ_total 0.0321847 rad = 1.8440° — the stack is a two-line sum, superposition licensed by linearity.'],
          answer: 'φ_total = 0.0321847 rad = 1.8440° (0.0248273 + 0.0073565).' },
        { q: 'Re-derive the register shear modulus G from E 200 GPa and ν 0.30, and explain why torsion cannot be priced with E alone.',
          solution: ['Split: the ch.2 identity and the material question behind it.',
            'Take: G = E/(2(1+ν)) = 200000/(2·1.3) = 76923.0769 MPa.',
            'Take: torsion distorts in SHEAR — the ladder is γ, not ε — so the material response is G, and E alone prices the WRONG deformation.',
            'Check: Poisson\u2019s ν is the bridge: a shear state induces axial echoes (chapter 3\u2019s generalized law), and those echoes are exactly what makes G differ from E/2 when ν ≠ 0.',
            'Hence: G 76923.0769 MPa on the register — the twist formula eats G, and G comes from E and ν, never from E alone.'],
          answer: 'G = E/(2(1+ν)) = 76923.0769 MPa — torsion distorts in shear, so the shear modulus, not E, prices it.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Compute the elastic factor of safety of the witness shaft against shear yield (τ_y = σ_y/√3 with σ_y 250 MPa), and defend the √3 bridge in one honest sentence.',
          solution: ['Split: the bridge, then the margin.',
            'Take: τ_y = 250/√3 = 250/1.7320508 = 144.3376 MPa.',
            'Take: FOS = 144.3376/63.6620 = 2.2672.',
            'Check: the bridge — pure shear is a biaxial tension-compression state at ±45° with σ = τ; the distortion-energy criterion collapses it to σ_vM = τ√3, so yield arrives when τ = σ_y/√3. Chapter 3\u2019s multiaxial register, applied.',
            'Hence: FOS 2.2672 — the shaft would carry about 2.27× the torque (about 1814 N·m) before first yield at the skin.'],
          answer: 'FOS 2.2672 against τ_y 144.3376 MPa — the von-Mises bridge turns the tensile yield register into an honest shear-yield read.' },
        { q: 'Design probe: choose the minimum solid diameter to carry T 800 N·m at an allowable shear stress of 60 MPa.',
          solution: ['Split: invert the stress formula for d.',
            'Take: τ_max = 16T/(πd³) ≤ 60 → d³ ≥ 16·800000/(π·60) = 67905.0.',
            'Take: d ≥ $67905.0^{1/3}$ = 40.7978 mm — say 41 mm standard.',
            'Check: at d 41, τ = 16·800000/(π·41³) = 58.4 MPa — inside the 60 allowance; at d 40 it would be 63.6620, outside.',
            'Hence: d_min 40.7978 → 41 mm — the cube-root ladder, and the standard-size round-up that seat 4.3 will formalize.'],
          answer: 'd_min = 40.7978 mm, round UP to the standard 41 mm (τ 58.4 MPa inside the 60 allowance).' },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: state the four assumptions behind the elastic torsion formula and name, for each, the physical situation that breaks it.',
          solution: ['Split: four assumptions, four honest breakers.',
            'Take: SMALL STRAIN — twists of a few degrees, fibers nearly straight. Broken by very long slender shafts or huge torques: the geometry itself stops being the linear ladder.',
            'Take: LINEAR ELASTIC material — τ below the yield line. Broken when τ_max passes τ_y: the ladder flattens at the skin (elastoplastic redistribution, named in the margin map\u2019s footnote).',
            'Take: CIRCULAR section — the plane-stays-plane bet. Broken by squares and rectangles: sections WARP out of plane, the earn\u2019s step one fails, chart constants replace the exact formula (seat 4.4).',
            'Take: PURE TORSION — torque only, no bending or axial riding along. Broken by real transmission lines: bending adds normal stresses that superpose on the shear ladder (combined loading, named for chapter 8).',
            'Hence: the formula is exact INSIDE its passport — quote the conditions with the number, the shelf\u2019s standing habit.'],
          answer: 'Small strain, linear elastic, circular section, pure torsion — and long-shaft geometry, yielding, noncircular warping and combined loading are their respective breakers.' },
        { q: 'The essay: when is the hollow shaft the right order, and when the solid — argue from the trade table\u2019s three ratios, not from habit.',
          solution: ['Split: the currencies decide — weight, stiffness, margin, and the cost of making the hole.',
            'Take: WEIGHT is the currency → hollow wins: 44.4% less mass for 19.75% stiffness given up (aircraft, bicycles, long spans between bearings).',
            'Take: PEAK STRENGTH or simplicity is the currency → solid wins: the lowest surface stress per diameter, no inner bore to machine or protect from dirt and corrosion.',
            'Take: the hole must be MAKABLE — a tiny hollow (60/58) saves almost nothing (J barely moves) and costs machining; the trade only pays when the bore is a real fraction of the diameter.',
            'Check: the witness numbers — 60/40 keeps 80.25% J at 55.56% weight: a genuinely efficient bore. A 60/56 bore would keep ~93% J at ~84% weight — diminishing returns already.',
            'Hence: hollow when weight is priced, solid when margin or simplicity is priced — and the bore earns its keep only in proportion to its size.'],
          answer: 'Hollow for weight-critical duties with a genuinely substantial bore; solid for peak margin, simplicity, or bores too small to pay their way.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis: derive τ = T·ρ/J from the three-step earn — geometry, material, equilibrium — and verify each intermediate on the witness shaft (d 40, L 1500 mm, T 800 N·m, G 76923.0769 MPa), ending at the pinned 63.6620 MPa.',
          solution: ['Split: the three steps, each verified on the pins.',
            'Take (geometry): plane sections rotate rigidly; the fiber at ρ shears γ(ρ) = ρφ/L. Verify: at φ 0.0620681, γ_surface = 20·0.0620681/1500 = 8.2758e-4 — the pinned γ_max.',
            'Take (material): τ = G·γ = Gφρ/L. Verify: 76923.0769·8.2758e-4 = 63.6620 MPa at the skin — but φ is still an unknown!',
            'Take (equilibrium): T = ∫τρ dA = (Gφ/L)·J where J = ∫ρ²dA = πd⁴/32 = 251327.4123 mm⁴; solve φ = TL/(GJ) = 800000·1500/(251327.4123·76923.0769) = 0.0620681 rad — the unknown closes.',
            'Take (back-substitute): τ(ρ) = Gφρ/L = Tρ/J → τ_max = 800000·20/251327.4123 = 63.6620 MPa — the same number the material step guessed, now EARNED.',
            'Check: the two roads (Tc/J and 16T/πd³) agree to all five decimals; the ladder at ρ 10 gives 31.8310, the E2 pin.',
            'Hence: the formula is earned end to end — and every shaft in this chapter now rides it: J first, ladder second, margin last.'],
          answer: 'Geometry gives γ = ρφ/L, material gives τ = Gγ, equilibrium gives φ = TL/(GJ); back-substitution lands τ_max = T·c/J = 63.6620 MPa on the witness shaft — the earn, verified at every step.' },
      ] },
    ] },
  ],
}
// ---- STAGE-3 END ----

/* ==================== seat 4.2 (som402) ====================


/* part-som402 — seat 4.2 'Angle of Twist and Power Transmission' (ENG RUN 25,
 * orchestrator-writes — the wave + fast-tier solo relaunch died empty, the
 * 28th-31st record). Every number rides pin_check_sm4.py 189 GREEN at engine
 * truth exactly (W1 the power law: 10 kW at 600 rpm, omega 62.8318531 rad/s,
 * T 159.1549 N·m; W2 the same-torque pair 15 kW at 900 rpm, omega
 * 94.2477796, T 159.1549; W3 stress-governed d 27.2631950 at tau_allow 40;
 * W4 twist-governed branch: phi_allow 2 deg = 0.0349066 rad over L 1000,
 * J_min 59272.8924, d_twist 27.8749474 — TWIST GOVERNS; W5 the multi-
 * segment stack: AB 500 N·m over 500 mm + BC 1200 N·m over 400 mm, d 40 —
 * phi 0.0129310 + 0.0248273 = 0.0377583 rad = 2.1635 deg, jump 700 at B;
 * W6 the diameter sensitivity: phi d40 0.0620681 vs d50 0.0254239, ratio
 * 0.4096, J ratio 2.4414). Helper family somL (stems somL, c402, f402),
 * palette c402 value-identical to the DLD slate. STUDY-NEVER-REPRODUCE
 * absolute: every witness, figure, quiz item and exercise below is OUR OWN.
 * Reference ground: Beer ch.3 Torsion + Gere & Goodno 9e ch.3 + NPTEL
 * IITKGP 105105108 lecs 18-21 + MIT 2.001 (SOURCE_LOG eng-sm-ch04-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c402 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f402 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somLSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somLTxt = (x: number, y: number, s: string, size = 13, color = c402.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f402}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somLLine = (x1: number, y1: number, x2: number, y2: number, color = c402.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somLRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somLCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somLDot = (x: number, y: number, color = c402.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somLPoly = (pts: [number, number][], color = c402.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somLArrow = (x1: number, y1: number, x2: number, y2: number, color = c402.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somLLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the motor-gear-load line + the T-diagram: motor 10 kW 600 rpm,
 * shaft to the load, internal T 159.1549 N·m constant between. */
const somLF1 = (): string => {
  const p: string[] = []
  p.push(somLRect(60, 70, 90, 52, c402.panel, c402.ink, 2, 4))
  p.push(somLTxt(105, 92, 'motor', 12, c402.ink, 'middle', '700'))
  p.push(somLTxt(105, 108, '10 kW · 600 rpm', 10.5, c402.mid))
  p.push(somLLine(150, 96, 400, 96, c402.teal, 4))
  p.push(somLCirc(430, 96, 26, c402.amber, c402.ink, 2))
  p.push(somLTxt(430, 100, 'load', 11, c402.white, 'middle', '700'))
  p.push(somLTxt(275, 84, 'T = 159.1549 N·m constant', 12, c402.tealInk, 'middle', '700'))
  p.push(somLLine(60, 160, 470, 160, c402.sep, 1.6))
  p.push(somLLine(60, 130, 60, 190, c402.sep, 1.6))
  p.push(somLRect(60, 140, 410, 20, c402.green, '', 0, 2))
  p.push(somLTxt(265, 154, 'T internal = 159.1549 N·m (flat between stations)', 11, c402.white, 'middle', '700'))
  p.push(somLTxt(265, 210, 'one motor, one load: the line between them carries the FULL torque', 12, c402.ink))
  return somLSvg(530, 230, 'The motor-gear-load line with its flat internal torque diagram', p.join(''))
}

/* F2 — the P/ω map: the same-torque twins (10 kW@600, 15 kW@900, 20 kW@1200)
 * on one straight line through the origin, slope = T. */
const somLF2 = (): string => {
  const p: string[] = []
  p.push(somLArrow(70, 200, 70, 40, c402.mid, 1.8))
  p.push(somLArrow(70, 200, 500, 200, c402.mid, 1.8))
  p.push(somLTxt(40, 46, 'P (kW)', 11.5, c402.mid))
  p.push(somLTxt(522, 236, 'ω (rad/s)', 11.5, c402.mid, 'end'))
  p.push(somLLine(70, 200, 470, 56, c402.green, 2.6))
  const twins: [number, number, string, string][] = [[62.8318531, 10, '600 rpm', '10 kW'], [94.2477796, 15, '900 rpm', '15 kW'], [125.6637061, 20, '1200 rpm', '20 kW']]
  twins.forEach(([om, kw, rpm, lab], i) => {
    const x = 70 + om * 3.2
    const y = 200 - kw * 7.2
    p.push(somLDot(x, y, c402.red, 5))
    p.push(somLTxt(x, y - 12, lab, 11.5, c402.ink, 'middle', '700'))
    p.push(somLTxt(x, 216, rpm, 10.5, c402.mid))
  })
  p.push(somLTxt(330, 256, 'one straight line: slope = T = 159.1549 N·m', 12.5, c402.ink, 'middle', '700'))
  p.push(somLTxt(330, 240, 'P = T·ω — the ratio P/ω prices the shaft', 12, c402.mid))
  return somLSvg(530, 260, 'The power versus angular speed line carrying the three same-torque twins', p.join(''))
}

/* F3 — the stress-governed design ladder: T → τ_allow → d³ = 16T/(πτ) →
 * d 27.2632 mm (the cube-root read drawn). */
const somLF3 = (): string => {
  const p: string[] = []
  const steps: [string, string][] = [['T', '159.1549 N·m'], ['τ_allow', '40 MPa'], ['d³ = 16T/(πτ)', '20263.2 mm³'], ['d = cube root', '27.2632 mm']]
  steps.forEach(([a, b], i) => {
    const x = 60 + i * 122
    p.push(somLRect(x, 90, 104, 40, i === 3 ? c402.green : c402.panel, i === 3 ? '' : c402.sep, 1.6, 4))
    p.push(somLTxt(x + 52, 106, a, 11.5, c402.ink, 'middle', '700'))
    p.push(somLTxt(x + 52, 122, b, 11, c402.tealInk))
    if (i < 3) p.push(somLArrow(x + 104, 110, x + 122, 110, c402.mid, 2))
  })
  p.push(somLTxt(265, 60, 'the STRESS branch of the design ladder', 12.5, c402.ink, 'middle', '700'))
  p.push(somLTxt(265, 160, 'the cube root is the whole difficulty: d grows as the cube root of T', 12, c402.mid))
  p.push(somLTxt(265, 182, 'double the torque → only 26% more diameter (cube root of 2 = 1.2599)', 12, c402.mid))
  return somLSvg(530, 202, 'The stress-governed design ladder from torque to minimum diameter', p.join(''))
}

/* F4 — the twist-governed branch: both limits as bars (27.2632 stress vs
 * 27.8749 twist) — twist wins, the larger-diameter rule annotated. */
const somLF4 = (): string => {
  const p: string[] = []
  const bars: [string, number, string, string][] = [['stress branch', 27.2631950, c402.green, 'τ_allow 40'], ['twist branch', 27.8749474, c402.amber, 'φ_allow 2°']]
  bars.forEach(([name, v, col, sub], i) => {
    const x = 130 + i * 150
    const hgt = Math.round(v * 2.4)
    p.push(somLRect(x, 200 - hgt, 90, hgt, col, '', 0, 3))
    p.push(somLTxt(x + 45, 196 - hgt, String(v), 12, c402.ink, 'middle', '700'))
    p.push(somLTxt(x + 45, 216, name, 11.5, c402.ink, 'middle', '700'))
    p.push(somLTxt(x + 45, 232, sub, 10.5, c402.mid))
  })
  p.push(somLLine(110, 200, 400, 200, c402.sep, 1.6))
  p.push(somLTxt(390, 96, 'both limits, ALWAYS', 12, c402.red, 'start', '700'))
  p.push(somLTxt(390, 116, 'the larger diameter wins', 12, c402.ink, 'start', '700'))
  p.push(somLTxt(390, 136, 'here: twist governs', 12, c402.amber, 'start', '700'))
  p.push(somLTxt(265, 258, '27.8749 > 27.2632 — the serviceability limit is the stricter master this time', 12.5, c402.ink))
  return somLSvg(530, 278, 'The two design limit bars with the twist branch governing', p.join(''))
}

/* F5 — the multi-segment φ stacking: gear A +500, gear B +700, wall C;
 * AB 500 N·m over 500 mm + BC 1200 N·m over 400 mm, d 40 throughout. */
const somLF5 = (): string => {
  const p: string[] = []
  p.push(somLCirc(70, 84, 22, c402.amber, c402.ink, 2))
  p.push(somLTxt(70, 88, 'A', 11.5, c402.white, 'middle', '700'))
  p.push(somLLine(92, 84, 258, 84, c402.teal, 4))
  p.push(somLCirc(280, 84, 22, c402.amber, c402.ink, 2))
  p.push(somLTxt(280, 88, 'B', 11.5, c402.white, 'middle', '700'))
  p.push(somLLine(302, 84, 460, 84, c402.teal, 4))
  p.push(somLRect(476, 70, 13, 28, c402.ink, '', 0, 2))
  p.push(somLTxt(482, 114, 'C wall', 10.5, c402.mid))
  p.push(somLTxt(70, 46, 'gear A +500 N·m', 11, c402.amber))
  p.push(somLTxt(285, 46, 'gear B +700 N·m', 11, c402.amber))
  p.push(somLTxt(180, 66, 'AB: 500 N·m over 500 mm', 10.5, c402.tealInk))
  p.push(somLTxt(380, 66, 'BC: 1200 N·m over 400 mm', 10.5, c402.tealInk))
  p.push(somLLine(60, 180, 490, 180, c402.sep, 1.6))
  p.push(somLLine(60, 150, 60, 210, c402.sep, 1.6))
  p.push(somLRect(92, 160, 188, 14, c402.green, '', 0, 2))
  p.push(somLRect(302, 132, 158, 42, c402.orange, '', 0, 2))
  p.push(somLTxt(186, 200, 'φ_AB = 0.0129310 rad', 11, c402.green, 'middle', '700'))
  p.push(somLTxt(381, 200, 'φ_BC = 0.0248273 rad', 11, c402.orange, 'middle', '700'))
  p.push(somLLine(280, 174, 280, 132, c402.red, 2.2))
  p.push(somLTxt(288, 126, 'jump 700', 10.5, c402.red, 'start'))
  p.push(somLTxt(275, 228, 'φ_total = 0.0377583 rad = 2.1635° — and the T-diagram jumped by gear B\u2019s own 700', 12, c402.ink))
  return somLSvg(530, 248, 'The two-segment twist stack with the torque jump at gear B', p.join(''))
}

/* F6 — the 1/d⁴ sensitivity curve: φ vs d at T 800, L 1500 — φ_d40 0.0620681,
 * φ_d50 0.0254239 marked; the fourth-power wall labeled. */
const somLF6 = (): string => {
  const p: string[] = []
  p.push(somLArrow(60, 210, 60, 40, c402.mid, 1.8))
  p.push(somLArrow(60, 210, 500, 210, c402.mid, 1.8))
  p.push(somLTxt(34, 44, 'φ (rad)', 11.5, c402.mid))
  p.push(somLTxt(505, 240, 'd (mm)', 11.5, c402.mid, 'end'))
  const dots: string[] = ['<defs><clipPath id="somLF6c"><rect x="0" y="0" width="530" height="210"/></clipPath></defs>']
  for (let i = 1; i <= 12; i++) {
    const d = 20 + i * 3.4
    const phi = 0.0620681 * Math.pow(40 / d, 4)
    const x = 60 + d * 7.6
    const y = 210 - phi * 2200
    dots.push(somLDot(x, y, c402.green, 3))
  }
  dots.push(somLDot(60 + 40 * 7.6, 210 - 0.0620681 * 2200, c402.red, 5))
  dots.push(somLDot(60 + 50 * 7.6, 210 - 0.0254239 * 2200, c402.amber, 5))
  p.push('<g clip-path="url(#somLF6c)">' + dots.join('') + '</g>')
  p.push(somLLine(415, 75, 372, 74, c402.red, 1.2, '3 3'))
  p.push(somLTxt(460, 76, 'd 40: 0.0620681', 11, c402.red, 'middle', '700'))
  p.push(somLLine(450, 138, 445, 150, c402.amber, 1.2, '3 3'))
  p.push(somLTxt(488, 132, 'd 50: 0.0254239', 11, c402.amber, 'middle', '700'))
  p.push(somLTxt(280, 244, 'φ ∝ 1/d⁴ — 25% more diameter cuts the twist by ~59%', 12.5, c402.ink, 'middle', '700'))
  p.push(somLTxt(280, 264, 'the fourth-power wall: stiffness is bought with diameter, expensively', 12, c402.mid))
  return somLSvg(530, 284, 'The twist versus diameter curve showing the fourth-power wall', p.join(''))
}

export const lessonSom402: Lesson = {
  id: 'som-angle-of-twist-power-transmission',
  number: '4.2',
  title: 'Angle of Twist and Power Transmission',
  concepts: ['power transmission', 'P = T·ω', 'angle of twist design', 'stress versus twist limits', 'both-limits rule', 'torque diagram jumps', 'fourth-power wall'],
  objectives: [
    'Convert power and speed into the torque a shaft must carry — P = T·ω with ω in rad/s',
    'Design a shaft on the stress limit and on the twist limit, and know that BOTH must be checked',
    'Identify the governing limit honestly and round UP to the standard size',
    'Stack the angle of twist across multi-segment lines with the T-diagram read first',
    'Feel the fourth-power wall that makes diameter the expensive currency of stiffness',
  ],
  prerequisites: ['som-torsion-formula-earned'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'From the formula to the engine room' },
    { kind: 'para', text: 'Seat 4.1 earned the two formulas — τ = Tρ/J and φ = TL/(GJ) — and priced one static torque through them. But a transmission shaft is not a static specimen: it SPINS, and its job is to carry power from a motor to a load. Power in rotation has the same product structure power always has — effort times rate — but rotation prices the rate in radians per second, not metres per second. The crank that links the electrical world (kilowatts) to the mechanical one (newton-metres) is one line: P = T·ω. This seat turns that crank until the design of a real shaft falls out, then walks the twist side of the ledger with the same honesty.' },
    { kind: 'para', text: 'The unit ledger first, because it is where every slip is born. Speed in revolutions per MINUTE must enter the formula as ω in radians per SECOND: one revolution is 2π radians and one minute is 60 seconds, so ω = 2π·rpm/60. With P in WATTS and ω in rad/s, T comes out in newton-metres. The register motor — 10 kW at 600 rpm — then prices its torque at ω = 2π·600/60 = 62.8318531 rad/s and T = 10000/62.8318531 = 159.1549 N·m. Write the units on every line and the crank cannot slip; skip them and 159 N·m becomes 9.5 or 955 in one careless move.' },
    { kind: 'equation', latex: 'P = T\\,\\omega \\qquad \\omega = \\frac{2\\pi\\cdot rpm}{60}', note: 'P in watts, ω in rad/s, T in N·m — the three-unit ledger that every power question rides' },
    { kind: 'terms', items: [
      { term: 'power P', def: 'the rate of energy delivery, in watts; in rotation P = T·ω — the product that prices every shaft\u2019s duty' },
      { term: 'angular speed ω', def: 'rotation rate in RADIANS per second; ω = 2π·rpm/60 — the rpm’s converted twin' },
      { term: 'rated torque', def: 'the torque a power line carries, T = P/ω; the only number the shaft actually feels' },
      { term: 'allowable shear stress τ_allow', def: 'the yield stress discounted by a factor of safety; the stress branch\u2019s ceiling' },
      { term: 'allowable twist φ_allow', def: 'the serviceability ceiling on rotation over a span — gears in phase, pointers honest' },
      { term: 'governing limit', def: 'whichever branch demands the larger diameter; the both-limits rule\u2019s verdict' },
      { term: 'torque diagram', def: 'the piecewise census of internal torque along a line — flat between stations, jumping at each gear by its own torque' },
    ] },
    { kind: 'figure', caption: 'The motor-gear-load line: 10 kW at 600 rpm on the left, the load on the right, and the internal torque 159.1549 N·m flat between the stations.', svg: somLF1() },
    { kind: 'para', text: 'Figure F1 is the simplest possible line — one motor, one load — and its T-diagram is flat: between the two stations the shaft carries the full 159.1549 N·m and nothing changes. The honest content of the picture is the DIRECTION of the read: the torque in the shaft is fixed by the power line\u2019s two ends, not by the shaft itself. A weaker motor or a slower one changes the shaft\u2019s duty before any section property is chosen. Design always starts at the power line, never at the steel.' },
    { kind: 'para', text: 'Notice too what the flat diagram already tells a designer before any diameter is chosen: with only two stations, EVERY cross-section works at the full 159.1549 N·m, so no segment can be slimmed for local duty. Multi-station lines will break that flatness — the diagram will step up or down at each gear, and the sizing will follow the steps. The single-span line is the torsion twin of the tie-bar in axial work: uniform duty, uniform section, the simplest honest design. It is the right first case precisely because every complication later is a deviation from it, visible on the diagram.' },
    { kind: 'heading', text: 'The same-torque twins' },
    { kind: 'para', text: 'Now the seat\u2019s best teaching pair. The 15 kW motor at 900 rpm: ω = 2π·900/60 = 94.2477796 rad/s, T = 15000/94.2477796 = 159.1549 N·m — the SAME torque as the 10 kW at 600. And the third twin, 20 kW at 1200 rpm: ω = 125.6637061 rad/s, T = 159.1549 N·m again. Three different motors, three different duties, one torque — because torque prices the RATIO P/ω, and 10/600 = 15/900 = 20/1200 kilowatts per rpm. The shaft does not know how strong the motor is or how fast it spins; it knows only the ratio.' },
    { kind: 'figure', caption: 'The P-ω map: the three same-torque twins — 10 kW@600, 15 kW@900, 20 kW@1200 rpm — sitting on one straight line whose slope is the torque 159.1549 N·m.', svg: somLF2() },
    { kind: 'para', text: 'Figure F2 draws the census: every P-ω pair with the same ratio lies on the same straight line through the origin, and the SLOPE of that line is the torque. High-speed machines ride steep lines — lots of power, little torque, slender shafts. Heavy slow machines ride shallow lines — modest power, huge torque, fat shafts. That is why a 500 kW turbine generator can run on a shaft no thicker than your wrist (30,000 rpm) while a 50 kW lorry engine needs a heavy flywheel shaft (2,000 rpm). The ratio is the whole story.' },
    { kind: 'para', text: 'The twins also carry a practical warning about GEARBOXES, the machines whose whole job is moving a duty along the P-ω line. A reduction gearbox trades speed for torque at (nearly) constant power: 10 kW entering at 3000 rpm leaves at 300 rpm with ten times the torque — 318.3 N·m instead of 31.8. The OUTPUT shaft of a reducer therefore works ten times harder than its input twin of the same diameter, which is why reducer output shafts are visibly fat and why the gearbox rating plate lists torque, not power, as the shaft-side number. Every line in this chapter\u2019s ladder starts by asking: WHERE on the line does this shaft sit?' },
    { kind: 'callout', tone: 'warn', title: 'The torque-is-not-power trap', text: 'The most common design slip is shopping for a shaft by POWER alone — “it is only 10 kW, any shaft will do.” The shaft feels TORQUE, and 10 kW at 5 rpm is a 19,098 N·m monster while 10 kW at 3000 rpm is a 31.8 N·m breeze — a 600-to-1 spread from the same kilowatts. Always convert to T first; the motor\u2019s nameplate kw never twisted anything by itself.' },
    { kind: 'example', title: 'The twins, priced end to end', steps: [
      'Split: price the three same-torque twins through the full unit ledger — ω, T, and the ratio that binds them.',
      'Take: twin one — 10 kW at 600 rpm: ω = 2π·600/60 = 62.8318531 rad/s, T = 10000/62.8318531 = 159.1549 N·m.',
      'Take: twin two — 15 kW at 900 rpm: ω = 94.2477796 rad/s, T = 15000/94.2477796 = 159.1549 N·m.',
      'Take: twin three — 20 kW at 1200 rpm: ω = 125.6637061 rad/s, T = 20000/125.6637061 = 159.1549 N·m.',
      'Check: the ratios — 10/600 = 15/900 = 20/1200 = 0.0166667 kW per rpm; identical ratios, identical torques, to all five decimal places.',
      'Check: on the witness section (d 40, J 251327.4123 mm⁴) all three twins would run τ_max 63.6620 MPa and twist 0.0620681 rad per 1.5 m — three nameplates, one mechanical duty.',
      'Hence: the shaft\u2019s duty lives in the ratio P/ω; the nameplate alone is marketing.',
    ], answer: 'Three motors — 10 kW@600, 15 kW@900, 20 kW@1200 rpm — one torque 159.1549 N·m: the ratio prices the shaft.' },
    { kind: 'heading', text: 'The design ladder: the stress branch' },
    { kind: 'para', text: 'With T known, the stress branch of the design ladder is one inversion of the earned formula. The shaft must keep τ_max = 16T/(πd³) below the allowable τ_allow — the register\u2019s 40 MPa carries the usual allowance discipline (yield 144.3376 discounted for uncertainty, fatigue, and the concentration reads of seat 4.4). Inverting: d³ ≥ 16T/(π·τ_allow) = 16·159154.9431/(π·40) = 20263.2 mm³, and the cube root gives d = 27.2632 mm. The cube root is the branch\u2019s whole difficulty: diameter grows as the cube root of torque, so doubling the duty buys only 26 percent more steel ($2^{1/3}$ = 1.2599).' },
    { kind: 'figure', caption: 'The stress-governed design ladder: torque 159.1549 N·m, allowance 40 MPa, d³ 20263.2 mm³, minimum diameter 27.2632 mm — the cube root drawn as the last rung.', svg: somLF3() },
    { kind: 'para', text: 'The cube-root law deserves one more look, because it is the quiet good news of shaft design. Diameter grows as $T^{1/3}$: a shaft asked to carry EIGHT times the torque needs only twice the diameter. Compare that with the axial world, where area — and weight — grow directly with load, and the torsion designer\u2019s bargain looks almost generous. The same law cuts the other way at the margins: the last percent of torque costs almost nothing in diameter, so conservative allowances are cheap at design time and priceless at 3 a.m. when the overload arrives. The stress branch is the FORGIVING branch — the twist branch, with its fourth power, is where the money goes.' },
    { kind: 'para', text: 'A worked contrast fixes the two branches in the mind side by side, because students remember pairs better than rules. Take the register duty and halve the torque: the stress branch now asks d³ = 16·79577.4716/(π·40) = 10132.1 mm³, so d_stress falls to 21.6 mm — a 21 percent cut on a 50 percent torque cut, the cube-root softness at work. The twist branch asks J_min = 79577.4716·1000/(76923.0769·0.0349066) = 29636.4 mm⁴, so d_twist falls to 23.4 mm — a 16 percent cut. Halve the duty and the TWIST branch still governs (23.4 against 21.6), because halving hurts the fourth-power branch LESS in relative terms than the cube branch: the governing limit can be stubborn under scale changes, and only recomputing both branches reveals who owns the design. The register answer at full duty — 28 mm, twist-governed — stays twist-governed even at half duty; that is the pair\u2019s whole lesson.' },
    { kind: 'heading', text: 'The twist branch — and the both-limits rule' },
    { kind: 'para', text: 'Stress is not the only master. A shaft that carries its torque comfortably may still twist too much: machine tools, timing drives, and long line shafts have SERVICEABILITY limits on rotation — gears must stay in phase, pointers must point, coupling teeth must mesh. The register asks: no more than 2 degrees of twist (0.0349066 rad) over a one-metre span at the working torque. The twist formula inverts to J ≥ T·L/(G·φ_allow) = 159154.9431·1000/(76923.0769·0.0349066) = 59272.8924 mm⁴, and J = πd⁴/32 back-solves to d = 27.8749474 mm — LARGER than the stress branch\u2019s 27.2632. The TWIST limit governs this design.' },
    { kind: 'figure', caption: 'The both-limits rule drawn: stress asks 27.2632 mm, twist asks 27.8749 mm — the larger diameter wins, and twist is this shaft\u2019s stricter master.', svg: somLF4() },
    { kind: 'para', text: 'Figure F4 is the seat\u2019s centerpiece law: check BOTH limits, every time, and take the larger diameter. Neither branch knows the other exists — the stress ladder says nothing about serviceability, the twist ledger says nothing about yield — and a design that checks only one is a design that hopes. The governing limit can flip either way with the numbers: shorter, stiffer spans push the stress branch forward; long, precision lines push the twist branch forward. In seat 4.3\u2019s design variant the stress branch governs — the mirror image, drawn there for the rhyme.' },
    { kind: 'para', text: 'Where do the two ceilings COME from? The stress allowance is material bookkeeping: the shear yield 144.3376 MPa on the register steel, discounted by a factor of safety for load uncertainty, material scatter, and the concentration reads seat 4.4 will price — 40 MPa is roughly a 3.6 discount on yield, a normal static-design posture for shafts that also see fatigue. The twist allowance is MACHINE bookkeeping: a gear pair whose shaft winds up 5° has drifted its mesh by 5° worth of tooth lead — noise, wear, and lost timing; a pointer shaft that twists 2° reads 2° high forever. Neither ceiling subsumes the other, which is why the rule is BOTH, always, with the verdict written down.' },
    { kind: 'para', text: 'When is the twist branch likely to call the size? Three honest predictors, each visible in the branch\u2019s own formula. LONG spans — φ grows directly with L, so a ten-metre line shaft demands ten times the J of a metre-long stub at the same allowance. PRECISION duty — a 2° allowance is strict; a coupling that tolerates 5° relaxes the branch by 2.5×, and the fourth-root means that halves its diameter demand. LIGHT-ALLOY or long-polymer shafts — G 76923.0769 on steel, but about 27,000 on aluminum and under 5,000 on many polymers: the twist branch inflates the diameter by the fourth root of the G ratio, which is why aluminum drive shafts are visibly larger than steel twins at equal stiffness. Stress knows none of this; only the twist branch does.' },
    { kind: 'para', text: 'The close-out habit completes the ladder: the governing minimum 27.8749474 mm is not a catalogue size, so round UP to the standard 28 mm — never down, the allowance discipline forbids it — and RE-CHECK both limits on the chosen size. At d 28: J = π·28⁴/32 = 60343.7117 mm⁴, τ = 159154.9431·14/60343.7117 = 36.9246 MPa (margin 0.9231 of the allowance), φ = 159154.9431·1000/(60343.7117·76923.0769) = 0.0342887 rad = 1.9645° (margin 0.9823 of the 2° limit). Both inside, the design honestly closed — and the margins are tight, which is exactly what a good design looks like: no steel wasted, no limit violated.' },
    { kind: 'callout', tone: 'theorem', title: 'The both-limits rule', text: 'Every transmission-shaft design runs the full ladder: torque from the power line (T = P/ω); the stress branch (d³ ≥ 16T/(π·τ_allow)); the twist branch (J ≥ T·L/(G·φ_allow), d from the fourth root); the GOVERNING diameter is the larger of the two; round UP to the standard size and re-check both limits on the chosen d. A design that skips a branch is not conservative — it is unaudited.' },
    { kind: 'para', text: 'The re-check numbers reward a second read, because they show the shape of an honest close-out. At the chosen d 28 the stress runs at 92.31 percent of its ceiling and the twist at 98.23 percent of its — both margins thin, both positive, and the TWIST margin is the thinner because twist governed. That asymmetry is the design\u2019s signature: the governing limit always runs closest to its ceiling, so a service engineer reading the margins can tell which branch called the size. A design whose non-governing margin is ALSO thin has a nearly-governing second limit — worth noting in the ledger, because a modest duty increase will flip the governance and demand the next size up.' },
    { kind: 'para', text: 'One design habit closes the seat before the costumes: WRITE THE LEDGER, not just the answer. A transmission-shaft design is a small dossier — the power line (source, speed, ratio, T), the two branch demands, the governing verdict, the chosen standard size, the two re-check margins, and the named riders (fatigue, critical speed, concentrations). The dossier costs ten minutes, survives every review, and turns a future duty change from a redesign into a re-check: duty up 20 percent? Re-run three lines and compare. The shafts that fail in service almost never fail because a formula was wrong; they fail because the ledger was never written and the second branch was never checked. The both-limits rule is arithmetic; writing it down is engineering.' },
    { kind: 'heading', text: 'Multi-segment lines: stacking the twist' },
    { kind: 'para', text: 'Real lines have stations between the motor and the wall, and each station\u2019s gear changes the internal torque. The register line: gear A applies +500 N·m, gear B applies +700 N·m further along, and the wall C reacts. The T-diagram reads first (seat 4.1\u2019s grammar): AB carries 500 N·m over its 500 mm, BC carries 1200 N·m over its 400 mm — the jump at B is 700, gear B\u2019s own torque. Then the twist stacks segment by segment, each with its own T and L: φ_AB = 500000·500/(251327.4123·76923.0769) = 0.0129310 rad and φ_BC = 1200000·400/(251327.4123·76923.0769) = 0.0248273 rad, for a total of 0.0377583 rad = 2.1635° at the wall.' },
    { kind: 'figure', caption: 'The two-segment stack: AB twists 0.0129310 rad at 500 N·m, BC adds 0.0248273 rad at 1200 N·m — total 2.1635°, with the 700 jump at gear B marked on the T-diagram.', svg: somLF5() },
    { kind: 'para', text: 'Figure F5 carries two lessons in one picture. First, the stack is a SUM — superposition is licensed because twist is linear in T, the same license chapter 3 used for deformations and seat 4.1 used for stepped shafts. Second, the heavy segment dominates: BC carries 2.4× the torque, and although it is SHORTER (400 against 500 mm), its twist share is nearly twice AB\u2019s. On multi-segment lines, draw the T-diagram first and let it tell you which segment the design must satisfy — the peak internal torque, not the motor\u2019s nameplate, is the shaft\u2019s true duty.' },
    { kind: 'para', text: 'A practical census closes the multi-segment craft, because real lines ask it. Which stations see the PEAK torque? Follow the diagram: the internal torque accumulates from the free end (or the reacting wall, whichever side you cut from), and every gear either adds or subtracts according to the power flow through it — a gear TAKING power off the line subtracts, a gear DELIVERING power to the line adds. The register line’s B station adds 700 (it drives something else on), so the wall-side segment is the loaded one; reverse the flow — B taking power off — and the peak would sit between A and B instead. The diagram is five minutes of arithmetic that redirects the whole design; skip it and the shaft gets sized for the wrong segment, which is how undersized wall-side shafts survive handbooks and fail in service.' },
    { kind: 'heading', text: 'The fourth-power wall' },
    { kind: 'para', text: 'One sensitivity closes the seat, because it prices the currency of stiffness. At fixed torque and length, φ ∝ 1/J ∝ 1/d⁴. The witness shaft\u2019s φ was 0.0620681 rad at d 40; the same duty at d 50 twists 0.0620681·(40/50)⁴ = 0.0254239 rad — 59 percent less twist from 25 percent more diameter. The curve in figure F6 falls off a cliff: stiffness in torsion is bought with diameter, and the exchange rate is brutal. It is the same fourth-power wall the hollow trade rode in seat 4.1 — J lives where the radius is big — and it is why designers reach for diameter (or for the hollow ring) long before they reach for a stronger steel: no material change moves G by more than a few percent, while a bore or a size step moves J by multiples.' },
    { kind: 'figure', caption: 'The 1/d⁴ wall: twist versus diameter at fixed duty — d 40 twists 0.0620681 rad, d 50 only 0.0254239 rad; 25% more diameter buys ~59% less twist.', svg: somLF6() },
    { kind: 'para', text: 'The wall also explains the material-choice hierarchy of transmission design. The register steel\u2019s G is 76923.0769 MPa; alloy steels, even exotic ones, move G by only a few percent — stiffness is a BOND-PROPERTY, nearly invariant across the steel family. Strength, by contrast, doubles and triples across the same family (σ_y 250 on the register, 600+ on a quenched alloy). So the design ladder\u2019s branches shop in different markets: the stress branch can upgrade its material when duty grows, while the twist branch has only diameter and shape to spend. When serviceability governs — as it does here — the honest moves are the geometric ones: bigger d, a hollow ring, or shorter spans. No steel ever invented will twist less per newton-metre at the same size; only geometry buys stiffness.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This seat\u2019s examination costumes: the conversion question (rpm → ω → T, always 2π/60); the same-torque pair (compare P/ω ratios, never the numbers alone); the stress branch (d³ = 16T/(πτ_allow), the cube root); the twist branch (J = TL/(Gφ_allow), the fourth root); the governing question (which branch wins and WHY — longer spans and tighter serviceability push twist); the standard-size close-out (round UP, re-check both); the stack (draw the T-diagram, jump at the gear, sum the segments); and the 1/d⁴ read. Name the costume, run the ladder, quote the margins.' },
    { kind: 'callout', tone: 'historical', title: 'Watt\u2019s horsepower and the line-shafting century', text: 'James Watt priced his engines against horses — 33,000 foot-pounds per minute, the horsepower that made power a saleable commodity — and the nineteenth century then spent a hundred years moving that power through factories on LINE SHAFTS: one steam engine, floors of overhead spinning steel, leather belts dropping power to every lathe. The line-shafting engineers were the first torsion designers under duty — they learned the both-limits rule by watching shafts that carried their stress fine but wound up like springs until belts slipped and gears lost phase. The millwright\u2019s rule of thumb — “size for twist, check for stress” — is this seat\u2019s centerpiece law in workshop English. No quotes invented; the practice is the record.' },
    { kind: 'para', text: 'The hand-off: the ladder now runs from kilowatts to a chosen diameter, but every line so far was STATICALLY DETERMINATE — one motor, one load, torques known by cutting and balancing. The moment a shaft is held at BOTH ends, or shares its duty with a neighbor through rigid gears, equilibrium alone goes silent and the walls begin to share the torque in proportions geometry decides. Seat 4.3 opens that ledger: the indeterminate shafts, the compatibility equation, and the four-line design checklist that consolidates the whole chapter\u2019s craft.' },
    { kind: 'para', text: 'One final honesty note before the hand-off, and it belongs to the whole chapter: every design number this seat produced is ELASTIC and STATIC. Real transmission shafts also spin past their critical speeds (the vibration chapters\u2019 territory), see fluctuating torques that fatigue the surface (chapter 2\u2019s knee, waiting), and carry keyway and fillet concentrations that multiply the local stress (seat 4.4\u2019s chart reads). The 36.9246 MPa margin at d 28 is the STATIC margin — the first entry in the design ledger, not the last. The shelf\u2019s habit is to write the entry honestly, name the riders that will revise it, and let each later chapter pay its own visit. That discipline — nothing hidden, nothing pretended — is what separates a designed shaft from a guessed one, and it is the chapter\u2019s quiet gift to every machine chapter that follows.' },
    { kind: 'quiz', title: 'Seat 4.2 check', items: [
      { q: 'A motor delivers 10 kW at 600 rpm. The torque its shaft must carry is —',
        options: ['10 N·m — one kilowatt, one newton-metre', '95.5 N·m (the rpm divided, never converted)', '159.1549 N·m — ω = 2π·600/60 = 62.8318531 rad/s, T = P/ω', '15915.49 N·m (watts read as kilowatts)', '600 N·m — one rpm, one newton-metre'],
        answer: 3,
        explain: 'The conversion ledger: ω = 2π·600/60 = 62.8318531 rad/s, then T = 10000 W/62.8318531 = 159.1549 N·m. 95.5 would be rpm treated as ω directly (9000/94.2-style slips), 15915.49 forgets that P was given in kW, and the per-rpm and per-kW answers are unit puns — torque prices the ratio P/ω with ω in RADIANS per second, always.' },
      { q: 'Which limit governed the register design (T 159.1549 N·m, τ_allow 40 MPa, φ_allow 2° over L 1000 mm) — and what is the rule when the two branches disagree?',
        options: ['Stress governed: 27.2632 mm; always take the smaller diameter to save steel', 'Neither — pick a round number and move on', 'Twist governed: 27.8749 mm; take the LARGER of the two branch diameters, round up, re-check both', 'Both tied exactly; take either', 'Stress governed because stress always governs steel shafts'],
        answer: 2,
        explain: 'The stress branch asks 27.2632 mm, the twist branch 27.8749 mm — the twist branch is larger, so twist governs, and the design takes the LARGER diameter (27.8749 → standard 28), then re-checks both limits (36.9246 MPa, 1.9645° — both inside). The smaller-diameter option violates the stress branch\u2019s own logic: whichever limit is stricter, its diameter is the one that survives. No branch always governs — the numbers decide, every time.' },
      { q: 'The same shaft runs the same torque at 1200 rpm instead of 600 rpm. What happens to the power it transmits?',
        options: ['It DOUBLES: P = T·ω and ω doubled while T stayed fixed', 'It quarters — speed steals power', 'Nothing — torque decides power, speed is irrelevant', 'It halves — the shaft loses efficiency at speed', 'It squares — power grows with ω²'],
        answer: 0,
        explain: 'P = T·ω is a product: at the same torque, doubling the angular speed doubles the power — 10 kW at 600 rpm becomes 20 kW at 1200 rpm (the third same-torque twin, T 159.1549 N·m both times). The shaft feels exactly the same stress and twist; only the power ledger grew. Speed changes the PRICE of the shaft, not its duty.' },
      { q: 'On the register line (gear A +500 N·m, gear B +700 N·m, wall C), the T-diagram jump at station B is —',
        options: ['500 N·m (gear A\u2019s torque, misplaced)', '1200 N·m (the segment BC\u2019s internal torque)', '1700 N·m (the sum of all applied torques)', '700 N·m — the jump equals gear B\u2019s OWN torque', 'Zero — internal torque never jumps at gears'],
        answer: 4,
        explain: 'The T-diagram\u2019s grammar (seat 4.1): internal torque is piecewise-constant and jumps by exactly the external torque at each station — AB carries 500, BC carries 1200, and the jump 1200 − 500 = 700 IS gear B\u2019s own torque. 1200 is the READ of BC, not the jump; 1700 ignores directions; and a flat diagram through a gear station is how the wrong segment gets designed.' },
      { q: 'At fixed torque and length, how does a 25 percent diameter increase (d 40 → d 50) change the angle of twist?',
        options: ['Cuts it by 25% — twist tracks diameter linearly', 'Increases it — bigger shafts twist more under the same torque', 'Cuts it by half — every size step halves the twist', 'Cuts it ~59% — φ ∝ 1/J ∝ 1/d⁴, and (40/50)⁴ = 0.4096', 'No change — twist depends only on the material'],
        answer: 3,
        explain: 'φ = TL/(GJ) with J = πd⁴/32: the ratio φ_50/φ_40 = (40/50)⁴ = 0.4096 — the pinned pair 0.0620681 → 0.0254239 rad, a 59 percent reduction. Linear answers belong to LENGTH (φ ∝ L); square-law answers belong to area; the FOURTH power is J\u2019s signature. And twist surely changes with size — only G is material-only.' },
    ] },
    { kind: 'exercises', title: 'Seat 4.2 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'Convert 1200 rpm to angular speed in rad/s, and price the torque of a 20 kW motor running at that speed.',
          solution: ['Split: two unit-ladder reads.',
            'Take: ω = 2π·1200/60 = 125.6637061 rad/s.',
            'Take: T = P/ω = 20000/125.6637061 = 159.1549 N·m.',
            'Check: the third same-torque twin — 20/1200 = 10/600 kW per rpm, so the torque MUST match the register motor\u2019s 159.1549.',
            'Hence: ω 125.6637061 rad/s, T 159.1549 N·m — the ratio, not the nameplate, prices the shaft.'],
          answer: 'ω 125.6637061 rad/s; T 159.1549 N·m — the third same-torque twin.' },
        { q: 'A 7.5 kW motor runs at 500 rpm. Compute its shaft torque.',
          solution: ['Split: the same two-line ledger.',
            'Take: ω = 2π·500/60 = 52.3598776 rad/s.',
            'Take: T = 7500/52.3598776 = 143.2394 N·m.',
            'Check: the ratio 7.5/500 = 0.015 kW per rpm differs from the register\u2019s 0.0166667 — so the torque is DIFFERENT, 143.2394 against 159.1549.',
            'Hence: T 143.2394 N·m — the ratio, again, is the whole story.'],
          answer: 'T 143.2394 N·m (ω 52.3598776 rad/s).' },
        { q: 'The witness shaft\u2019s twist was φ 0.0620681 rad over its 1.5 m span. Express it in degrees, and state which unit enters the twist formula and which unit is reported.',
          solution: ['Split: the degree/radian ledger.',
            'Take: degrees = rad·180/π = 0.0620681·57.29577951 = 3.5564°.',
            'Take: the formula φ = TL/(GJ) eats RADIANS — 3.5564 must never enter it directly.',
            'Check: 1° = 0.0174533 rad — the witness\u2019s 0.0620681 rad is 3.5564 of them, the honest census.',
            'Hence: 3.5564° reported, 0.0620681 rad computed — radians in the ledger, degrees at the whiteboard.'],
          answer: '3.5564° — radians in every formula, degrees in every report.',
          figures: [{ caption: 'The same-torque twins as one P-ω line for E3\u2019s frame: three motors, one slope 159.1549 N·m — the S1 picture drawn small.', svg: somLSvg(560, 200, 'The same-torque line for exercise E3', [somLArrow(50, 170, 50, 40, c402.mid, 1.8), somLArrow(50, 170, 500, 170, c402.mid, 1.8), somLLine(50, 170, 480, 62, c402.green, 2.4), somLDot(50 + 62.8318531 * 3.4, 170 - 10 * 5.4, c402.red, 4.5), somLTxt(268, 88, '10 kW @ 600 rpm', 11, c402.red, 'middle', '700'), somLDot(50 + 94.2477796 * 3.4, 170 - 15 * 5.4, c402.red, 4.5), somLTxt(372, 68, '15 kW @ 900', 11, c402.red, 'middle', '700'), somLDot(50 + 125.6637061 * 3.4, 170 - 20 * 5.4, c402.red, 4.5), somLTxt(480, 48, '20 kW @ 1200', 11, c402.red, 'middle', '700'), somLTxt(280, 190, 'one line, slope = T = 159.1549 N·m', 12, c402.ink, 'middle', '700')]) }] },
      ] },
      { level: 'L2', questions: [
        { q: 'Design the minimum solid diameter for the register torque T 159.1549 N·m when the allowable shear stress is tightened to 30 MPa.',
          solution: ['Split: invert the stress branch at the new allowance.',
            'Take: d³ ≥ 16T/(π·τ_allow) = 16·159154.9431/(π·30) = 27017.5 mm³.',
            'Take: d ≥ $27017.5^{1/3}$ = 30.0070 mm.',
            'Check: the honest near-miss — the answer sits 0.007 mm from a clean 30; at exactly d 30 the stress would read 30.02 MPa, a hair over.',
            'Hence: d_min 30.0070 → round UP to the standard 30 mm is NOT allowed (it violates), so take 31 mm — the allowance discipline forbids rounding down a violation.'],
          answer: 'd_min 30.0070 mm — the standard 30 misses by a hair (30.02 MPa), so 31 mm is the honest catalogue answer.' },
        { q: 'For the register design, compute the minimum polar moment J_min demanded by the 2° twist limit over 1 m, and say which formula produced it.',
          solution: ['Split: the twist branch inversion.',
            'Take: φ_allow = 2° = 0.0349066 rad (the degree/radian ledger).',
            'Take: J ≥ T·L/(G·φ_allow) = 159154.9431·1000/(76923.0769·0.0349066) = 59272.8924 mm⁴.',
            'Check: compare with the stress branch\u2019s demand — the stress branch only fixes d³; the twist branch fixes J directly, then d⁴ = 32J/π.',
            'Hence: J_min 59272.8924 mm⁴ from J = TL/(G·φ_allow) — the serviceability ledger written in section properties.'],
          answer: 'J_min 59272.8924 mm⁴ — the twist branch\u2019s demand, from J = TL/(G·φ_allow).' },
        { q: 'Verify the fourth-power ratio directly: compute J for d 50 and d 40, and confirm the twist ratio 0.4096 from the J ratio.',
          solution: ['Split: two J values, one division.',
            'Take: J(40) = π·40⁴/32 = 251327.4123 mm⁴; J(50) = π·50⁴/32 = 613592.3152 mm⁴.',
            'Take: J(50)/J(40) = 613592.3152/251327.4123 = 2.4414 = (50/40)⁴.',
            'Take: φ(50)/φ(40) = J(40)/J(50) = 0.4096 — the inverse, exactly.',
            'Check: 0.0620681·0.4096 = 0.0254239 rad — the pinned d 50 read.',
            'Hence: J ratio 2.4414, twist ratio 0.4096 — the fourth-power wall verified end to end.'],
          answer: 'J ratio 2.4414, twist ratio 0.4096 — φ and J are exact inverses at fixed duty.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Stack the register line\u2019s twist end to end (AB 500 N·m over 500 mm, BC 1200 N·m over 400 mm, d 40 throughout, G 76923.0769 MPa) and report the total in radians and degrees.',
          solution: ['Split: T-diagram first, then the per-segment ledger.',
            'Take: J = π·40⁴/32 = 251327.4123 mm⁴ on both segments.',
            'Take: φ_AB = 500000·500/(251327.4123·76923.0769) = 0.0129310 rad.',
            'Take: φ_BC = 1200000·400/(251327.4123·76923.0769) = 0.0248273 rad.',
            'Take: φ_total = 0.0129310 + 0.0248273 = 0.0377583 rad = 2.1635°.',
            'Check: BC carries 2.4× the torque yet only 1.9× the twist share — its 20% shorter length partly offsets.',
            'Hence: 0.0377583 rad = 2.1635° at the wall — the stack is two multiplies and a sum.'],
          answer: 'φ_total 0.0377583 rad = 2.1635° (0.0129310 + 0.0248273).' },
        { q: 'The essay: a fixed shaft carries the same torque at 600 rpm and at 1200 rpm. Price the power change, the stress change, and the twist change — three reads, one line.',
          solution: ['Split: the power line, then the two section reads.',
            'Take: power — P = T·ω doubles: 10 kW → 20 kW at the same T 159.1549 N·m.',
            'Take: stress — τ = T·c/J: torque unchanged, section unchanged → stress unchanged, 63.6620 MPa on the witness.',
            'Take: twist — φ = TL/(GJ): unchanged, 0.0620681 rad per the same span.',
            'Check: the shaft\u2019s mechanical duty NEVER moved; only the power ledger grew — speed is the multiplier on the NAMEPLATE, not on the section.',
            'Hence: power doubles, stress and twist stand still — the same-torque twins drawn as three reads.'],
          answer: 'Power doubles (10 → 20 kW); stress (63.6620 MPa) and twist (0.0620681 rad) stay exactly put — the same-torque twins.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design variant: T 300 N·m, τ_allow 45 MPa, twist limit 3° over L 800 mm. Run BOTH branches, name the governing one, and give the governing diameter.',
          solution: ['Split: the full ladder, both branches.',
            'Take: stress branch — d³ ≥ 16·300000/(π·45) = 33953.3 → d_stress = 32.3812 mm.',
            'Take: twist branch — φ_allow = 3° = 0.0523599 rad; J_min = 300000·800/(76923.0769·0.0523599) = 59587.6107 mm⁴ → d_twist = 27.9119 mm.',
            'Take: the larger wins — 32.3812 > 27.9119: STRESS governs this time, the mirror of the register design.',
            'Check: why the flip — the torque grew 1.885× but the twist allowance loosened to 3° over a SHORTER 800 mm span: the serviceability side relaxed, the strength side tightened.',
            'Hence: governing d 32.3812 → round UP to 33 mm standard, then re-check both (τ ≈ 42.5 MPa inside 45; φ ≈ 1.54° inside 3°).'],
          answer: 'd_stress 32.3812 GOVERNS over d_twist 27.9119 — take 33 mm standard and re-check (≈42.5 MPa, ≈1.54°, both inside).',
          figures: [{ caption: 'The mirror ladder for E9: stress 32.3812 against twist 27.9119 — this time the strength branch is the taller bar (S2).', svg: somLSvg(560, 220, 'The both-limits bars for exercise E9', [somLRect(120, 200 - 78, 90, 78, c402.amber, '', 0, 3), somLTxt(165, 114, '32.3812', 12, c402.ink, 'middle', '700'), somLTxt(165, 216, 'stress branch', 11.5, c402.ink, 'middle', '700'), somLTxt(165, 232, 'GOVERNS', 11, c402.amber, 'middle', '700'), somLRect(300, 200 - 67, 90, 67, c402.green, '', 0, 3), somLTxt(345, 126, '27.9119', 12, c402.ink, 'middle', '700'), somLTxt(345, 216, 'twist branch', 11.5, c402.ink, 'middle', '700'), somLLine(100, 200, 420, 200, c402.sep, 1.6), somLTxt(280, 204, '', 11, c402.mid), somLTxt(280, 258, 'the mirror of the register design — the taller bar wins either way', 12, c402.ink, 'middle', '700')]) }] },
        { q: 'Read the register line\u2019s T-diagram (gear A +500, gear B +700, wall C) and explain, with the numbers, why the motor\u2019s end is NOT the heavily loaded segment.',
          solution: ['Split: the T-diagram census, then the design consequence.',
            'Take: AB (motor side) carries 500 N·m; BC carries 500 + 700 = 1200 N·m; the wall reacts 1200.',
            'Take: the peak duty lives on the WALL side — BC — because gear B ADDS its torque to the line rather than delivering it.',
            'Take: design consequence — the BC segment (and the wall joint) sees 2.4× the AB stress at the same diameter: τ_BC/τ_AB = 1200/500 = 2.4.',
            'Check: the jump law made this readable in one line — the diagram, not the nameplate, locates the duty.',
            'Hence: the wall-side segment is the loaded one; on multi-gear lines the peak torque sits wherever the diagram peaks, not where the power enters.'],
          answer: 'AB 500, BC 1200 N·m (jump 700 at B) — the wall-side segment carries 2.4× the stress; the T-diagram, not the motor end, names the duty.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: why must the angle of twist be computed in RADIANS, and where do degrees belong in an honest ledger? Ground every claim in the register numbers.',
          solution: ['Split: the mathematics, the register, the reporting convention.',
            'Take: the mathematics — φ is defined as arc/radius, an angle\u2019s natural measure; every derived formula (γ = ρφ/L, φ = TL/(GJ)) assumes radians, and no constant can repair a wrong unit.',
            'Take: the register — φ 0.0620681 rad = 3.5564°; feed 3.5564 into φ = TL/(GJ) and the predicted twist is 57.3× too large — the ladder collapses.',
            'Take: 1° = 0.0174533 rad exactly — the conversion is a multiplication, never a habit.',
            'Take: the reporting convention — humans reason in degrees, formulas in radians; the honest ledger converts at the boundary and labels both.',
            'Hence: radians compute, degrees communicate — and the register\u2019s 3.5564° is the story of the difference.'],
          answer: 'Radians compute (γ = ρφ/L and the twist formula assume them), degrees communicate (3.5564° = 0.0620681 rad) — convert at the ledger\u2019s boundary, never inside a formula.' },
        { q: 'The essay: why do torque diagrams jump at gear stations, and what does the jump\u2019s HEIGHT mean physically? Use the register line\u2019s 500/700/1200 census.',
          solution: ['Split: the cut argument, the census, the meaning.',
            'Take: the cut argument — internal torque is the sum of external torques on one side of a cut; move the cut across a station and exactly one new torque joins the sum.',
            'Take: the census — AB\u2019s cut sees gear A\u2019s 500 alone; BC\u2019s cut sees 500 + 700; the jump at B is 700, gear B\u2019s own contribution.',
            'Take: the meaning — the jump\u2019s height IS the station\u2019s torque: the diagram is an inventory of who injects what, in order along the line.',
            'Check: the wall\u2019s reaction closes the books: 1200 = 500 + 700 — equilibrium\u2019s one equation, satisfied.',
            'Hence: every jump is a station, every height a torque — the diagram reads like a ledger of injections, and the peak segment designs the shaft.'],
          answer: 'Moving a cut across a station adds exactly that station\u2019s torque to the internal sum — the jump (700 at B) is the gear\u2019s own torque, and the peak read (1200) designs the shaft.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis: run the full design ladder on the register duty — 10 kW at 600 rpm, τ_allow 40 MPa, twist limit 2° over a 1 m span — from kilowatts to a standard diameter with both re-checks, quoting every pinned number.',
          solution: ['Split: four lines — power, stress branch, twist branch, close-out.',
            'Take: power — ω = 62.8318531 rad/s, T = 159.1549 N·m.',
            'Take: stress branch — d³ ≥ 16·159154.9431/(π·40) = 20263.2 → d_stress 27.2632 mm.',
            'Take: twist branch — φ_allow 0.0349066 rad; J_min 59272.8924 mm⁴ → d_twist 27.8749474 mm — GOVERNS.',
            'Take: close-out — round UP to d 28; J(28) = 60343.7117 mm⁴.',
            'Take: re-check stress — τ = 159154.9431·14/60343.7117 = 36.9246 MPa ≤ 40 (margin 0.9231).',
            'Take: re-check twist — φ = 159154.9431·1000/(60343.7117·76923.0769) = 0.0342887 rad = 1.9645° ≤ 2° (margin 0.9823).',
            'Hence: d 28 mm closes the design honestly — tight margins, no violated limit, every number on the pin engine.'],
          answer: 'T 159.1549 → stress 27.2632 vs twist 27.8749 (twist governs) → d 28 standard → re-checks 36.9246 MPa and 1.9645°, both inside — the full ladder, honestly closed.' },
      ] },
    ] },
  ],
}
// ---- STAGE-2 END ----

/* ==================== seat 4.3 (som403) ====================


/* part-som403 — seat 4.3 'Indeterminate Shafts and Design' (ENG RUN 25,
 * orchestrator-writes — the wave + fast-tier solo relaunch died empty, the
 * 28th-31st record). Every number rides pin_check_sm4.py 189 GREEN at
 * engine truth exactly (W1 the two-wall shaft: T0 800 N·m at junction B,
 * steel AB d 40 L 400 + BC d 40 L 600 — T_A 480 N·m short/stiff side,
 * T_C 320, phi 0.0099313 rad = 0.5690 deg, tau AB 38.1972 / BC 25.4648;
 * W2 the mixed two-wall: f_AB 2.0689e-8, f_BC 1.2712e-8 — T_A 304.4599,
 * T_C 495.5401, phi 0.0062979, tau 24.2281 / 20.1901; W3 the parallel gear
 * pair d 40 + d 60 L 500, T 1000 — T1 164.9485, T2 835.0515, fractions
 * 0.1649485/0.8350515, phi common 0.0042660; W4 k1 38665755.7, k2
 * 195745388.4, ratio 0.1975309; W5 release-and-superpose: free twist
 * 0.0165472, X 320 = T_C; W6 the design consolidation: d_stress 27.2632 vs
 * d_twist 27.8749 GOVERNS -> d 28, tau 36.9246 margin 0.9231, phi 1.9645
 * margin 0.9823). Helper family somM (stems somM, c403, f403), palette
 * c403 value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute:
 * every witness, figure, quiz item and exercise below is OUR OWN.
 * Reference ground: Beer ch.3 Torsion + Gere & Goodno 9e ch.3 + NPTEL
 * IITKGP 105105108 lecs 18-21 + MIT 2.001 (SOURCE_LOG eng-sm-ch04-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c403 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f403 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somMSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somMTxt = (x: number, y: number, s: string, size = 13, color = c403.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f403}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somMLine = (x1: number, y1: number, x2: number, y2: number, color = c403.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somMRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somMCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somMDot = (x: number, y: number, color = c403.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somMPoly = (pts: [number, number][], color = c403.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somMArrow = (x1: number, y1: number, x2: number, y2: number, color = c403.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somMLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the two-wall shaft + its T-diagram: walls A and C, T0 800 applied
 * at junction B, internal 480 toward A / 320 toward C. */
const somMF1 = (): string => {
  const p: string[] = []
  p.push(somMRect(70, 74, 14, 34, c403.ink, '', 0, 2))
  p.push(somMTxt(77, 124, 'wall A', 11, c403.mid))
  p.push(somMRect(84, 82, 172, 20, c403.teal, '', 0, 3))
  p.push(somMCirc(264, 92, 20, c403.amber, c403.ink, 2))
  p.push(somMTxt(264, 96, 'B', 11, c403.white, 'middle', '700'))
  p.push(somMRect(284, 82, 200, 20, c403.teal, '', 0, 3))
  p.push(somMRect(484, 74, 14, 34, c403.ink, '', 0, 2))
  p.push(somMTxt(491, 124, 'wall C', 11, c403.mid))
  p.push(somMArrow(264, 46, 264, 68, c403.amber, 2.6))
  p.push(somMTxt(264, 38, 'T0 = 800 N·m applied at the junction', 11.5, c403.amber))
  p.push(somMTxt(174, 116, 'AB: d 40, L 400', 10.5, c403.tealInk))
  p.push(somMTxt(384, 116, 'BC: d 40, L 600', 10.5, c403.tealInk))
  p.push(somMLine(70, 160, 500, 160, c403.sep, 1.6))
  p.push(somMLine(70, 132, 70, 188, c403.sep, 1.6))
  p.push(somMRect(84, 150, 180, 14, c403.green, '', 0, 2))
  p.push(somMRect(284, 138, 200, 26, c403.orange, '', 0, 2))
  p.push(somMTxt(174, 202, 'T_AB = 480 N·m', 11.5, c403.green, 'middle', '700'))
  p.push(somMTxt(384, 202, 'T_BC = 320 N·m', 11.5, c403.orange, 'middle', '700'))
  p.push(somMTxt(285, 228, 'the SHORTER segment takes MORE — stiffness, not length, divides the torque', 12, c403.ink))
  return somMSvg(570, 248, 'The two-wall shaft with its internal torque diagram split 480 and 320', p.join(''))
}

/* F2 — the mixed-diameter two-wall flexibility map: f_AB 2.0689e-8 vs
 * f_BC 1.2712e-8 rad/(N·mm), split 304.4599 / 495.5401 N·m. */
const somMF2 = (): string => {
  const p: string[] = []
  p.push(somMRect(70, 70, 14, 34, c403.ink, '', 0, 2))
  p.push(somMRect(84, 78, 164, 18, c403.teal, '', 0, 3))
  p.push(somMTxt(169, 60, 'AB: d 40, L 400', 10.5, c403.tealInk))
  p.push(somMCirc(254, 87, 18, c403.amber, c403.ink, 2))
  p.push(somMTxt(254, 91, 'B', 10.5, c403.white, 'middle', '700'))
  p.push(somMRect(272, 72, 190, 30, c403.green, '', 0, 3))
  p.push(somMTxt(367, 60, 'BC: d 50, L 600', 10.5, c403.tealInk))
  p.push(somMRect(462, 70, 14, 34, c403.ink, '', 0, 2))
  const rows: [string, string, string][] = [['f_AB', '2.0689e-8 rad/(N·mm)', 'T_A 304.4599 N·m'], ['f_BC', '1.2712e-8 rad/(N·mm)', 'T_C 495.5401 N·m']]
  rows.forEach(([a, b, c], i) => {
    const y = 128 + i * 34
    p.push(somMRect(80, y, 160, 24, c403.panel, '', 0, 3))
    p.push(somMTxt(90, y + 16, a, 11.5, c403.ink, 'start', '700'))
    p.push(somMTxt(248, y + 16, b, 10.5, c403.ink, 'start'))
    p.push(somMTxt(470, y + 16, c, 11, c403.red, 'end', '700'))
  })
  p.push(somMTxt(285, 210, 'the FLEXIBILITY split: T_A = T0·f_BC/(f_AB + f_BC) — the softer side takes less', 12, c403.ink))
  p.push(somMTxt(285, 230, 'compatibility phi_AB = phi_BC closes what equilibrium alone cannot', 12, c403.mid))
  return somMSvg(570, 250, 'The mixed-diameter two wall with its flexibility table and torque split', p.join(''))
}

/* F3 — the parallel gear pair + share bars: shaft1 d 40 L 500, shaft2
 * d 60 L 500, rigid gears, T 1000 — 16.5% / 83.5%. */
const somMF3 = (): string => {
  const p: string[] = []
  p.push(somMCirc(80, 90, 24, c403.amber, c403.ink, 2))
  p.push(somMTxt(80, 94, 'G1', 10.5, c403.white, 'middle', '700'))
  p.push(somMCirc(80, 170, 24, c403.amber, c403.ink, 2))
  p.push(somMTxt(80, 174, 'G2', 10.5, c403.white, 'middle', '700'))
  p.push(somMRect(104, 82, 220, 16, c403.teal, '', 0, 3))
  p.push(somMTxt(214, 76, 'shaft 1: d 40, L 500', 10.5, c403.tealInk))
  p.push(somMRect(104, 162, 220, 16, c403.green, '', 0, 3))
  p.push(somMTxt(214, 156, 'shaft 2: d 60, L 500', 10.5, c403.tealInk))
  p.push(somMCirc(324, 90, 24, c403.amber, c403.ink, 2))
  p.push(somMCirc(324, 170, 24, c403.amber, c403.ink, 2))
  p.push(somMLine(324, 114, 324, 146, c403.ink, 3))
  p.push(somMTxt(352, 108, 'rigid coupling', 10.5, c403.mid, 'start'))
  p.push(somMTxt(80, 210, 'T 1000 N·m in', 11, c403.ink, 'middle', '700'))
  const bars: [string, number, string][] = [['shaft 1', 0.1649485, '164.9485'], ['shaft 2', 0.8350515, '835.0515']]
  bars.forEach(([nm, fr, lab], i) => {
    const y = 64 + i * 60
    p.push(somMRect(400, y, 150, 22, c403.panel, '', 0, 3))
    p.push(somMRect(400, y, Math.round(140 * fr), 22, i === 0 ? c403.teal : c403.green, '', 0, 3))
    p.push(somMTxt(392, y + 15, nm, 11.5, c403.ink, 'end'))
    p.push(somMTxt(556, y + 15, `${lab} N·m`, 11.5, c403.ink, 'start', '700'))
  })
  p.push(somMTxt(475, 212, 'shares by J (same L, same G): 16.5% / 83.5%', 12, c403.ink))
  return somMSvg(640, 240, 'The parallel gear pair with its torque share bars', p.join(''))
}

/* F4 — the stiffness-fraction map: k = GJ/L; k1 38665755.7 vs k2
 * 195745388.4 N·mm/rad; the fraction law T_i = T·k_i/Σk. */
const somMF4 = (): string => {
  const p: string[] = []
  const bars: [string, number, string][] = [['k1 (d 40, L 500)', 0.1975309, '3.8666e7'], ['k2 (d 60, L 500)', 1.0, '1.9575e8']]
  bars.forEach(([nm, fr, lab], i) => {
    const y = 70 + i * 54
    p.push(somMRect(190, y, 220, 26, c403.panel, '', 0, 3))
    p.push(somMRect(190, y, Math.round(200 * fr), 26, i === 0 ? c403.teal : c403.green, '', 0, 3))
    p.push(somMTxt(182, y + 17, nm, 11, c403.ink, 'end'))
    p.push(somMTxt(416, y + 17, `${lab} N·mm/rad`, 11.5, c403.ink, 'start', '700'))
  })
  p.push(somMTxt(300, 40, 'the stiffness law: k = G·J/L', 13, c403.ink, 'middle', '700'))
  p.push(somMTxt(300, 196, 'T_i = T·k_i / Σk — the fraction law (ch.3\\u2019s W3, in torsion)', 12, c403.ink, 'middle', '700'))
  p.push(somMTxt(300, 216, 'k ratio 0.1975309 — and the shares follow it exactly: 0.1649485', 12, c403.mid))
  return somMSvg(570, 236, 'The stiffness fraction map for the parallel pair', p.join(''))
}

/* F5 — the release-and-superpose picture: release wall C -> free twist
 * 0.0165472 at the junction; closing torque X 320 restores. */
const somMF5 = (): string => {
  const p: string[] = []
  p.push(somMRect(60, 66, 14, 32, c403.ink, '', 0, 2))
  p.push(somMTxt(67, 114, 'wall A', 11, c403.mid))
  p.push(somMRect(74, 74, 162, 16, c403.teal, '', 0, 3))
  p.push(somMCirc(244, 82, 18, c403.amber, c403.ink, 2))
  p.push(somMTxt(244, 86, 'B', 10.5, c403.white, 'middle', '700'))
  p.push(somMRect(262, 74, 180, 16, c403.teal, '', 0, 3, ))
  p.push(somMRect(442, 66, 14, 32, c403.panel, c403.red, 2, 2))
  p.push(somMTxt(449, 114, 'wall C (released)', 11, c403.red))
  p.push(somMArrow(244, 40, 244, 62, c403.amber, 2.4))
  p.push(somMTxt(244, 32, 'T0 = 800 N·m', 11, c403.amber))
  p.push(somMPoly([[256, 80], [296, 58], [326, 86]], c403.orange, 2.2))
  p.push(somMTxt(340, 56, 'free twist at B: φ_free = 0.0165472 rad', 11.5, c403.orange, 'start', '700'))
  p.push(somMArrow(449, 140, 449, 170, c403.green, 2.4))
  p.push(somMTxt(449, 186, 'apply X at C', 11, c403.green, 'middle', '700'))
  p.push(somMTxt(255, 218, 'X·(L_A + L_B)/(GJ) = φ_free → X = 320 N·m = T_C — the same road ch.3 walked', 12, c403.ink))
  p.push(somMTxt(255, 238, 'release, twist, close: the superposition ledger', 12, c403.mid))
  return somMSvg(570, 258, 'The release and superpose picture for the two wall shaft', p.join(''))
}

/* F6 — the four-line design checklist flow: torque 159.1549 -> stress
 * 27.2632 / twist 27.8749 -> governing 28 -> re-checks 36.9246 / 1.9645. */
const somMF6 = (): string => {
  const p: string[] = []
  const rows: [string, string, string][] = [
    ['1. torque from the power line', '10 kW @ 600 rpm → T = 159.1549 N·m', c403.teal],
    ['2. stress branch', 'd³ ≥ 16T/(π·40) → 27.2632 mm', c403.green],
    ['3. twist branch', 'J ≥ TL/(G·0.0349066) → 27.8749 mm GOVERNS', c403.amber],
    ['4. margin on both', 'd 28: τ 36.9246 (0.9231), φ 1.9645° (0.9823)', c403.red],
  ]
  rows.forEach(([a, b, col], i) => {
    const y = 48 + i * 46
    p.push(somMRect(60, y, 460, 36, c403.panel, '', 0, 4))
    p.push(somMRect(60, y, 8, 36, col, '', 0, 4))
    p.push(somMTxt(80, y + 15, a, 12, c403.ink, 'start', '700'))
    p.push(somMTxt(80, y + 30, b, 11, c403.tealInk, 'start'))
  })
  p.push(somMTxt(290, 244, 'the four-line checklist — the whole chapter\\u2019s craft in four rows', 12.5, c403.ink, 'middle', '700'))
  return somMSvg(580, 264, 'The four line design checklist with the register numbers', p.join(''))
}

export const lessonSom403: Lesson = {
  id: 'som-indeterminate-shafts-design',
  number: '4.3',
  title: 'Indeterminate Shafts and Design',
  concepts: ['statically indeterminate shafts', 'compatibility equation', 'flexibility split', 'torsional stiffness k = GJ/L', 'parallel gear shares', 'release and superpose', 'the design checklist'],
  objectives: [
    'Recognize when a torsion problem outgrows equilibrium — one equation, two unknown wall torques',
    'Write the compatibility equation φ_AB = φ_BC and solve the two-wall split both directly and by flexibilities',
    'Share torque between parallel shafts through the stiffness law k = GJ/L',
    'Use release-and-superpose as the second road to the same split',
    'Consolidate the chapter into the four-line design checklist with margins on both limits',
  ],
  prerequisites: ['som-angle-of-twist-power-transmission'],
  sources: ['beer-mechanics-of-materials', 'nptel-iitkgp-som', 'mit-2001-multiaxial-stress'],
  blocks: [
    { kind: 'heading', text: 'When equilibrium goes quiet' },
    { kind: 'para', text: 'Every shaft so far gave its internal torques to a single cut: draw the T-diagram, read the numbers, done. That peace is a gift of STATIC DETERMINACY — exactly enough unknowns for the equilibrium equations to name them all. This seat crosses the line where the gift runs out. Fix a shaft between TWO walls and apply a torque T0 somewhere along it: now TWO unknown wall torques react, and equilibrium about the axis offers exactly ONE equation, T_A + T_C = T0. One equation, two unknowns — the arithmetic stalls, and no cleverness with free-body diagrams can restart it. The shaft is statically INDETERMINATE, and the missing information is not force bookkeeping at all: it is GEOMETRY.' },
    { kind: 'para', text: 'The missing equation is the compatibility condition — the same second book chapter 3 opened for axially indeterminate assemblies, now written in angles. Both segments join at the junction B, and the junction can only rotate by ONE angle: whatever twist the wall-side segment sees, the motor-side segment sees the same. φ_AB = φ_BC. Each φ expands through the earned twist formula into torque, length, and stiffness, and the stalling equilibrium equation suddenly has a partner. Two equations, two unknowns, and the walls divide the torque in proportions GEOMETRY decides — not symmetry, not habit, but stiffness. The chapter\\u2019s central honest lesson lives here: where statics cannot speak, deformation does.' },
    { kind: 'terms', items: [
      { term: 'statically indeterminate', def: 'more unknown reactions than equilibrium equations — the split must come from deformation' },
      { term: 'compatibility equation', def: 'the geometric book the members share: φ_AB = φ_BC for the two-wall shaft; one equation per degree of redundancy' },
      { term: 'flexibility f', def: 'the twist per unit torque of a segment, f = L/(GJ), in rad/(N·mm); flexibilities add in series' },
      { term: 'torsional stiffness k', def: 'the torque per unit twist of a segment, k = GJ/L, in N·mm/rad; stiffnesses add in parallel' },
      { term: 'degree of redundancy', def: 'the count of extra unknowns beyond equilibrium — one per compatibility equation required' },
      { term: 'release-and-superpose', def: 'the two-step road: release one constraint, twist freely, then apply the closing torque that restores compatibility' },
    ] },
    { kind: 'heading', text: 'The two-wall shaft, solved directly' },
    { kind: 'para', text: 'The central witness: a steel shaft d 40 throughout, held between wall A and wall C, with a torque T0 = 800 N·m applied at the junction B — 400 mm of shaft on the left, 600 on the right. Equilibrium says T_A + T_C = 800000 N·mm (magnitudes). Compatibility says the junction rotates identically seen from either side: T_A·L_A/(GJ) = T_C·L_B/(GJ) — the common GJ cancels, leaving T_A·400 = T_C·600. Two lines, two unknowns: T_A = 800000·600/1000 = 480000 N·mm = 480 N·m, T_C = 320 N·m. The SHORTER segment takes MORE — 60 percent of the torque from 40 percent of the length — because stiffness, not length, divides the load.' },
    { kind: 'figure', caption: 'The two-wall shaft and its internal torque diagram: AB carries 480 N·m, BC carries 320 N·m — the short stiff side takes more, the split set by geometry.', svg: somMF1() },
    { kind: 'para', text: 'A worked re-read of the direct solve rewards the patient eye, because the algebra hides a design insight. The compatibility line T_A·L_A = T_C·L_B says the walls divide the torque in INVERSE proportion to the segment lengths — and inverse proportion is stiffness language: k = GJ/L makes the shorter segment proportionally stiffer, so it attracts proportionally more torque. In the witness the ratio is 600/400 = 1.5, and indeed T_A/T_C = 480/320 = 1.5 exactly. Whenever the sections are identical, the whole indeterminate solve collapses to one ratio of lengths — worth knowing for exams, and worth distrusting everywhere else, because the moment a diameter changes, the length-only rule breaks and the full flexibility machinery must run.' },
    { kind: 'para', text: 'The moment-equation arithmetic also rewards a units check that catches a whole family of slips. T_A + T_C = T0 lives in N·mm when the compatibility equation multiplies by lengths in mm — so every wall torque carried through the algebra is an N·mm number (480000, 320000) until the final division by 1000 reports it in N·m. Mixing the units mid-stream — a torque in N·m against a length in mm — produces answers wrong by a factor of 1000, and the error is invisible to inspection because the numbers stay plausible. The shelf\u2019s discipline applies with full force: write the unit on every line, convert once at the boundary (kW to W, rpm to rad/s, m to mm), and let the final line do the cosmetic division.' },
    { kind: 'para', text: 'The stress reads price the split honestly. Segment AB, carrying 480 N·m on the d 40 section, runs τ_AB = 16·480000/(π·40³) = 38.1972 MPa; segment BC runs 16·320000/(π·40³) = 25.4648 MPa. The common twist: φ = 480000·400/(251327.4123·76923.0769) = 0.0099313 rad = 0.5690° — verifiable from the other side as 320000·600/(GJ), the compatibility check closing the loop. Notice the design consequence hiding in the arithmetic: the loaded wall-side segment AB is where yield will arrive first, and its 38.1972 MPa against the 144.3376 yield line gives a factor of safety of 3.7787 — seat 4.3\\u2019s own margin ladder, returned below as an exercise.' },
    { kind: 'heading', text: 'The flexibility road' },
    { kind: 'para', text: 'When the two segments differ in DIAMETER, the clean cancellation of GJ dies, and the honest general tool is the flexibility — the twist per unit torque, f = L/(GJ), in rad/(N·mm). The mixed two-wall: AB stays d 40 (J 251327.4123) but BC grows to d 50 (J 613592.3152). The flexibilities: f_AB = 400/(251327.4123·76923.0769) = 2.0689e-8 and f_BC = 600/(613592.3152·76923.0769) = 1.2712e-8 rad/(N·mm). Compatibility now reads T_A·f_AB = T_C·f_BC, and with T_A + T_C = 800000 the split is T_A = 800000·f_BC/(f_AB + f_BC) = 304.4599 N·m, T_C = 495.5401 N·m. The THICK side now takes the bigger share — 495.54 against 304.46 — because stiffness, measured here through the thin side\\u2019s eyes, still divides the load.' },
    { kind: 'figure', caption: 'The mixed-diameter two-wall and its flexibility table: f_AB 2.0689e-8 against f_BC 1.2712e-8 — the thick side takes 495.5401 N·m.', svg: somMF2() },
    { kind: 'para', text: 'The mixed two-wall also prices the COST of stiffness honestly, and the ledger is worth reading twice. Segment BC grew from d 40 to d 50 — 56 percent more steel by area — and bought its share from 40 percent (the equal-section witness would have given it 320) to 61.9 percent (495.54). The flexibility f_BC fell from 1.9333e-8 to 1.2712e-8, a 34 percent cut. Stiffness is bought with the FOURTH power of diameter but paid for LINEARLY in weight, which is the same exchange rate seat 4.1 priced in the hollow trade — and the indeterminate split is where that exchange rate cashes out in LOAD SHARE rather than in twist. Every doubler, sleeve, and bearing-seat thickening on a real line shifts the wall shares exactly this way; the design tool is the same flexibility table, sized to the job.' },
    { kind: 'para', text: 'The stress reads on the mixed split deserve their own sentence, because they complete the design picture the split opened. Segment AB runs 16·304459.8612/(π·40³) = 24.2281 MPa and BC runs 16·495540.1388/(π·50³) = 20.1901 MPa — the THIN side now carries the higher stress (24.2281 against 20.1901), the same share/d³ inversion the parallel pair showed. The mixed witness\u2019s factors of safety: 5.9553 on AB and 7.1514 on BC — both comfortable, but the thin side is again the yield frontier. The pattern is now a law of the indeterminate world: the split follows stiffness, the STRESS follows share divided by strength of section, and the two rankings need not agree — so BOTH members get their own margin row in the ledger, and neither is assumed safe because it is strong.' },
    { kind: 'para', text: 'The two witnesses together teach the rule better than either alone. In the first, the short side won (480/320); in the second, the thick side won (304.46/495.54 — the thick side is also the long side, and it still won). The share never follows length or diameter alone; it follows k = GJ/L, the stiffness — the ratio that folds both geometry facts into one number. Students who memorize “short side takes more” will mispredict the second witness; students who compute the stiffness will predict both. The shelf\\u2019s habit holds: compute, never recall.' },
    { kind: 'callout', tone: 'warn', title: 'The sign discipline of the split', text: 'The two-wall split is a MAGNITUDE split — T_A + T_C = T0 with both walls resisting the same applied torque, their internal torques pointing opposite ways along the shaft. The classic slip is adding a sign to the compatibility equation because the axial twin (chapter 3\\u2019s W1) carried one: here both segments twist in the SAME direction at the junction, so φ_AB = φ_BC compares magnitudes. Write the diagram first, mark which way each wall resists, and the signs stay honest.' },
    { kind: 'heading', text: 'The parallel gear pair' },
    { kind: 'para', text: 'Indeterminacy has a second face: not one shaft held twice, but TWO shafts sharing one duty. Couple a d 40 shaft and a d 60 shaft of equal length 500 mm between the same pair of rigid gears: the gears force both to twist by the SAME angle — parallel action — and the total torque divides between them. This is the torsion twin of chapter 3\\u2019s parallel pair, and the tool is the stiffness k = GJ/L rather than the flexibility: k1 = 76923.0769·251327.4123/500 = 38665755.7 N·mm/rad, k2 = 76923.0769·1272345.0247/500 = 195745388.4 N·mm/rad. The shares: T1 = 1000000·k1/(k1 + k2) = 164.9485 N·m, T2 = 835.0515 N·m — fractions 0.1649485 and 0.8350515 of the duty, the ratio tracking the J ratio 0.1975309.' },
    { kind: 'figure', caption: 'The parallel gear pair and its share bars: 164.9485 N·m on the d 40 shaft, 835.0515 N·m on the d 60 — 16.5% and 83.5% of the duty.', svg: somMF3() },
    { kind: 'figure', caption: 'The stiffness fraction map: k1 3.8666e7 against k2 1.9575e8 N·mm/rad — T_i = T·k_i/Σk reproduces the shares exactly.', svg: somMF4() },
    { kind: 'para', text: 'The parallel pair earns one more honest paragraph, because its arithmetic conceals a failure mode. The rigid gears FORGIVE nothing: if one shaft is even slightly loose in its coupling, the OTHER carries the whole duty until the backlash closes — the share law prices the perfect-fit world. Real duplex drives therefore preload their couplings, key both shafts, and design each member to survive TEMPORARILY carrying everything (the d 40 member of the witness pair would run 63.6620 MPa at the full 1000 N·m — exactly the witness shaft\u2019s stress, still inside the yield line with margin 2.2672). The lesson generalizes: indeterminate structures are only as shared as their connections are rigid, and the honest designer prices the unshared world too.' },
    { kind: 'para', text: 'The common twist closes the census: both shafts rotate together by φ = T1·L/(GJ1) = 164948.4536·500/(251327.4123·76923.0769) = 0.0042660 rad — and the same number falls out of shaft 2\\u2019s books, 835051.5464·500/(1272345.0247·76923.0769) = 0.0042660. That double check IS the compatibility equation wearing its verification clothes. The structural story is worth naming too: the pair acts as ONE composite shaft whose effective J is the SUM 1523672.437 mm⁴ — stiffer than either member, the whole point of parallel driveshafts, duplex propeller shafts, and multi-motor gear trains.' },
    { kind: 'para', text: 'Why does the composite-J view matter to a designer rather than just a mathematician? Because it is the road to SIMPLER drawings. Once the pair\u2019s combined stiffness is known (J_effective 1523672.437 mm⁴ on the shared length), the whole parallel assembly can be REPLACED on the next drawing by one equivalent shaft — the equivalent-J notation that makes multi-shaft gear trains drawable at all. The same trick prices duplex propeller shafts, twin motor couplings, and the multi-plate clutch stacks of the machine-design chapters ahead. The indeterminate machinery exists precisely so that complicated assemblies can be collapsed into honest equivalents: solve the share once, carry the equivalent forward, and never draw the redundancy twice.' },
    { kind: 'para', text: 'The parallel-pair arithmetic hides one more exam-grade gem worth digging out: the composite twist can be read TWO ways that must agree, and the agreement is a free answer-check on any problem. Read directly, phi = T·L/(G·J_effective) with the summed J; read member-wise, phi = T_i·L/(G·J_i) with the member\u2019s own share. In the witness pair the first gives 1000000·500/(76923.0769·1523672.437) = 0.0042660 rad and the second gives 164948.4536·500/(76923.0769·251327.4123) = 0.0042660 rad — the same number by two entirely different books. Whenever a parallel solve leaves time on the clock, run both roads; they cost two lines and catch every share-arithmetic slip the marker will otherwise find.' },
    { kind: 'callout', tone: 'theorem', title: 'Series and parallel, stated once', text: 'Torsion members combine exactly like springs. IN SERIES (one shaft, segments end to end): the same torque crosses each, flexibilities ADD, φ_total = T·Σf. IN PARALLEL (members coupled to twist together): the same twist lives in each, stiffnesses ADD, T_i = T·k_i/Σk with k = GJ/L. The two-wall shaft is series (both segments carry the wall torque chain); the gear pair is parallel. One rule each, and every indeterminate torsion problem in this book submits to one of them.' },
    { kind: 'heading', text: 'Release-and-superpose: the second road' },
    { kind: 'para', text: 'The direct solve and the flexibility split are one road; the classical second road releases a constraint and superposes — the same walk chapter 3 took for the two-wall bar. Release wall C: the shaft becomes free at C, and the applied T0 twists the junction freely by φ_free = T0·L_A/(GJ) = 800000·400/(251327.4123·76923.0769) = 0.0165472 rad. Now apply an unknown closing torque X at C and demand the junction return to its true seat: X must twist the WHOLE shaft (length L_A + L_B = 1000 mm) back through φ_free: X·1000/(GJ) = 0.0165472, so X = 320000 N·mm = 320 N·m — exactly T_C, the direct solve\\u2019s answer. Two roads, one truth, and the redundancy of the check is the point: an indeterminate solve that agrees with itself two ways is a solve worth shipping.' },
    { kind: 'figure', caption: 'The release-and-superpose picture: wall C released, the junction twists freely 0.0165472 rad, and the closing torque X 320 N·m restores compatibility.', svg: somMF5() },
    { kind: 'para', text: 'The release-and-superpose road also explains WHY the answer must come out identical, and the argument is worth one paragraph because it generalizes far past torsion. The true state of the shaft — walls and torque all active — is a single physical fact; the release and the closing torque are two BOOKKEEPING fictions whose sum reproduces that fact exactly. The released shaft violates the true boundary condition at C (it twists there freely); the closing torque X restores the condition while adding its own load. Superposition — licensed because every relation in the elastic book is linear in the loads — says the fictions\u2019 sum is the truth, so the X that repairs the boundary must be the reaction the wall actually supplies. Two roads, one truth, ALWAYS — linearity is the license, and the license expires exactly where the material goes nonlinear.' },
    { kind: 'heading', text: 'The design checklist, consolidated' },
    { kind: 'para', text: 'The chapter\\u2019s craft now fits four lines, and the register design runs them end to end. Line one, the torque: 10 kW at 600 rpm gives ω 62.8318531 rad/s and T 159.1549 N·m. Line two, the stress branch: d³ ≥ 16·159154.9431/(π·40) = 20263.2 mm³, d_stress 27.2632 mm. Line three, the twist branch: J ≥ 159154.9431·1000/(76923.0769·0.0349066) = 59272.8924 mm⁴, d_twist 27.8749474 mm — the larger, so twist GOVERNS. Line four, the close-out: round up to the standard d 28 and re-check BOTH — τ = 36.9246 MPa against the 40 allowance (margin 0.9231), φ = 1.9645° against the 2° limit (margin 0.9823). Both inside; the design honestly closed with its margins recorded.' },
    { kind: 'figure', caption: 'The four-line design checklist with the register numbers: torque, stress branch, twist branch, margins — the whole chapter in four rows.', svg: somMF6() },
    { kind: 'para', text: 'The checklist\\u2019s value is what it FORBIDS as much as what it commands. No shaft sized from a nameplate alone (line one exists), no design trusting one branch (lines two and three both run), no catalog size shipped unchecked (line four re-checks). And when the shaft is INDETERMINATE — this seat\\u2019s new territory — the checklist gains a line zero: solve the split first (compatibility), because the T-diagram cannot be drawn until the walls have agreed on their shares. The four lines assume a statically determinate line; the indeterminate census buys its T-diagram with a compatibility equation before line one can even start.' },
    { kind: 'para', text: 'One more class of indeterminate question belongs in this seat\u2019s toolkit even though our witnesses solved the simpler kind: the PRESTRAUGHT assembly — the misfit cousin of chapter 3\u2019s bolt-and-sleeve witness. If a coupling flange is shrunk onto a shaft slightly out of true, or a gear is pressed on with a small angular offset, the assembly is born stressed: the flange drags the shaft toward its own trueing, the shaft resists, and the residual torques are found by the same compatibility book — the misfit angle plays the role of T0, and the members\u2019 stiffnesses split it. No external load is present, yet real torques exist and real margins are consumed. The chapter\u2019s language prices it without new machinery: line zero becomes the misfit\u2019s compatibility equation, and the checklist runs unchanged.' },
    { kind: 'para', text: 'The exam framing of the two-wall problem deserves a moment of respect, because it is one of the oldest continuous examination questions in strength of materials — asked in substantially the same form for a century, from the line-shafting apprenticeship papers to the modern GATE paper. The reason examiners love it is the reason this book taught it first: the problem is SMALL enough to solve in three lines and RICH enough to test the whole indeterminate discipline — equilibrium first, compatibility second, stiffness bookkeeping third, and the margin arithmetic last. A candidate who can run the 480/320 split, price both segment stresses, and name which side yields first has demonstrated the entire craft in ninety seconds of algebra. The costumes listed below are that ninety seconds, drawn to scale.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This seat\\u2019s examination costumes: the two-wall split (equilibrium + compatibility, the 480/320 ladder); the mixed-diameter split (flexibilities, 304.4599/495.5401); the parallel share (k = GJ/L fractions, 164.9485/835.0515); the release-and-superpose re-derivation (X = T_C = 320); the redundancy census (one compatibility equation per degree); the FOS ladder on the split (3.7787 / 5.6681); and the four-line design with margins (0.9231 / 0.9823). Name the costume, run the pinned split, and always state WHICH side governs the stress.' },
    { kind: 'callout', tone: 'historical', title: 'The line-shafting halls and the second equation', text: 'The nineteenth-century factory floor ran dozens of machines off one overhead line shaft held in bearings at every bay — and every bearing was a redundant support whose load no equilibrium equation could name. The engineers who sized those line shafts and their hangers worked the compatibility idea daily, decades before it wore a textbook name: the shaft winds, the hangers share, and the shares follow the stiffness. When elastic theory formalized the second book — Navier\\u2019s school, then Saint-Venant\\u2019s memoirs — it wrote down what the millwrights already priced: geometry decides where statics cannot. The two-wall shaft is that whole century in one diagram. No quotes invented; the practice is the record.' },
    { kind: 'para', text: 'A final craft note binds the seat to the workshop, where indeterminate shafts are not textbook curiosities but the daily bread of rotating machinery. Every motor mounted between two bearings, every spur pinion cantilevered off a wall, every pump shaft running in its own frame — all are two-wall or multi-support systems whose bearing loads are statically indeterminate, and whose real designs are finished by the deflection book this chapter built: twist here, bending deflection in the beam chapters ahead. The compatibility habit — find the geometric book, add it to equilibrium, solve — transfers unchanged. The notation will grow (matrix methods will eventually automate it), but the STRUCTURE of the thinking is fully formed in this seat: statics names the sum, geometry names the split, and the margins close the design.' },
    { kind: 'para', text: 'And a structural note on the third wall, promised by the census: a shaft held at THREE supports with loads between is 2 degrees redundant, and the two compatibility equations now talk to each other — the junction rotations are not independent facts but links in one winding curve. The classical hand road is the force method (release two supports, superpose the closings) or the displacement method (stiffness matrix, two unknown rotations); both are the same book with different columns, and both are the vibration-and-structures chapters\u2019 formal territory. This seat\u2019s job was the 1-degree discipline that the bigger systems generalize — and the generalization is faithful: statics names the sums, geometry names the splits, and the margins close the design no matter how many walls hold the line.' },
    { kind: 'para', text: 'The hand-off: one seat remains in the chapter, and it is the honest one — where the circular formula\\u2019s passport runs out. Squares and rectangles WARP under torsion and their stress peaks hide mid-side while corners loaf at zero; thin-walled members compress the whole ladder into a single circulating shear flow; and the concentration reads multiply the surface stress exactly where the skin already works hardest. Seat 4.4 closes the chapter by naming every limit the first three seats quietly assumed away — and pricing three shafts at one torque to show what the honesty buys.' },
    { kind: 'quiz', title: 'Seat 4.3 check', items: [
      { q: 'In the two-wall witness (T0 800 N·m at the junction, AB 400 mm, BC 600 mm, same d 40), which wall takes more torque and why?',
        options: ['The far wall C, 320 N·m — farther walls always take more', 'The split cannot be found — the shaft is indeterminate', 'Both exactly 400 N·m — symmetry of the material demands it', 'Wall A with 320 N·m — longer segments carry more torque', 'Wall A with 480 N·m — the SHORTER segment is STIFFER (k = GJ/L), and stiffness divides the load'],
        answer: 4,
        explain: 'Compatibility phi_AB = phi_BC expands to T_A·L_A = T_C·L_B (common GJ cancels): T_A·400 = T_C·600, so T_A = 480, T_C = 320. The short side is stiffer (k proportional to 1/L) and stiffness — not length, not position — divides the load. Indeterminate means equilibrium alone cannot FIND the split, not that the split does not exist: compatibility finds it exactly.' },
      { q: 'The mixed two-wall (AB d 40 L 400, BC d 50 L 600) splits as T_A 304.4599 / T_C 495.5401. Which tool produced those numbers?',
        options: ['The symmetry rule — split by the diameter ratio 40/50', 'The flexibility split: T_A = T0·f_BC/(f_AB + f_BC) with f = L/(GJ), f_AB 2.0689e-8, f_BC 1.2712e-8', 'The stress ladder applied to each segment independently', 'Trial and error on the wall reactions', 'The parallel-share law with k = GJ/L — but the shafts are in SERIES, not parallel'],
        answer: 1,
        explain: 'The two segments are in SERIES (one torque chain), so the tool is the flexibility f = L/(GJ) — the twist per unit torque — and compatibility reads T_A·f_AB = T_C·f_BC. The parallel-share law with k = GJ/L belongs to members forced to twist TOGETHER (the gear pair); applying it here would split the torque by the wrong book entirely — the series/parallel confusion is exactly what this seat names and prices.' },
      { q: 'The parallel gear pair (d 40 + d 60, both L 500, rigid gears) carries T 1000 N·m. The d 40 shaft\u2019s share is —',
        options: ['500 N·m — equal lengths, equal shares', '197.5 N·m — the share by AREA ratio', '835.0515 N·m — the thin shaft works harder', '164.9485 N·m — the share by J ratio: k1/(k1+k2) = 0.1649485', 'Zero — the thick shaft carries everything'],
        answer: 3,
        explain: 'Parallel members twist together, so the split follows stiffness k = GJ/L: k1/k2 = J1/J2 = 0.1975309, and T1 = 1000·k1/(k1+k2) = 164.9485 N·m (T2 = 835.0515). The 50/50 split ignores geometry; the area-based numbers misprice the fourth-power law; and the thin shaft surely does not carry everything. The thick shaft takes 5.07 times the thin one\u2019s torque.' },
      { q: 'Release-and-superpose on the two-wall witness: after releasing wall C, the junction twists freely by phi_free = 0.0165472 rad. The closing torque X that restores compatibility is —',
        options: ['800 N·m — reapply the full torque at the released end', '480 N·m — wall A\u2019s share, misplaced at C', 'Zero — releasing means nothing closes it', '160 N·m — half the far wall\u2019s share', '320 N·m — X = phi_free·GJ/(L_A + L_B), and it equals T_C exactly'],
        answer: 4,
        explain: 'The closing torque acts over the WHOLE free length 1000 mm: X·1000/(GJ) = 0.0165472, so X = 320000 N·mm = 320 N·m — identical to T_C from the direct solve. That agreement is the method\u2019s proof: two independent roads to the same 320. 800 would reapply the whole load; 480 is wall A\u2019s share, not the far wall\u2019s closing torque.' },
      { q: 'In the four-line design checklist, which line FORBIDS shipping the catalog size untouched, and what does the register re-check actually read?',
        options: ['Line one — the torque line, and the re-check repeats T = 159.1549', 'No line — catalog sizes are pre-checked by the manufacturer', 'Line two — the stress branch re-derives 27.2632 at d 28', 'Line four — the margin line: at d 28, tau 36.9246 MPa (margin 0.9231) and phi 1.9645 degrees (margin 0.9823), both inside', 'Line three — the twist branch, and the re-check gives 2.0000 degrees exactly'],
        answer: 3,
        explain: 'Line four is the close-out discipline: round UP to the standard 28 mm, then recompute BOTH limits on the chosen size — tau 36.9246 against the 40 MPa ceiling (92.31% used) and phi 1.9645 against the 2 degree ceiling (98.23% used). Both inside, margins recorded. The manufacturer checked nothing about YOUR duty; only line four ships a size.' },
    ] },
    { kind: 'exercises', title: 'Seat 4.3 exercises', sets: [
      { level: 'L1', questions: [
        { q: 'A steel shaft d 40 is held between two walls; a torque T0 400 N·m is applied at a junction 300 mm from wall A and 500 mm from wall C. Find the two wall torques and the common twist angle (J 251327.4123 mm⁴, G 76923.0769 MPa).',
          solution: ['Split: equilibrium first, compatibility second.',
            'Take: T_A + T_C = 400000 N·mm (magnitudes).',
            'Take: compatibility — T_A·300 = T_C·500 (common GJ cancels).',
            'Take: solve — T_A = 400000·500/800 = 250000 N·mm = 250 N·m; T_C = 150 N·m.',
            'Check: phi = 250000·300/(251327.4123·76923.0769) = 0.0038793 rad — and from the BC side, 150000·500/(GJ) = 0.0038793. The loop closes.',
            'Hence: T_A 250 N·m, T_C 150 N·m, phi 0.0038793 rad — the short/stiff side takes more, again.'],
          answer: 'T_A 250 N·m, T_C 150 N·m; phi 0.0038793 rad — verified from both segments.',
          figures: [{ caption: 'The E1 variant two-wall shaft with its T-ladder 250/150 and common twist 0.0038793 rad (S1).', svg: somMSvg(560, 190, 'The E1 two wall variant with its split and twist', [somMRect(60, 70, 13, 30, c403.ink, '', 0, 2), somMRect(73, 78, 160, 16, c403.teal, '', 0, 3), somMCirc(233, 86, 17, c403.amber, c403.ink, 2), somMTxt(233, 90, 'B', 10, c403.white, 'middle', '700'), somMRect(250, 78, 180, 16, c403.teal, '', 0, 3), somMRect(430, 70, 13, 30, c403.ink, '', 0, 2), somMTxt(153, 64, 'L_A 300', 10.5, c403.tealInk), somMTxt(340, 64, 'L_B 500', 10.5, c403.tealInk), somMArrow(233, 36, 233, 58, c403.amber, 2.4), somMTxt(233, 30, 'T0 400 N·m', 10.5, c403.amber), somMTxt(120, 116, 'T_A 250 N·m', 11, c403.green, 'middle', '700'), somMTxt(340, 116, 'T_C 150 N·m', 11, c403.orange, 'middle', '700'), somMTxt(250, 146, 'phi = 0.0038793 rad = 0.2223 degrees, both segments', 12, c403.ink), somMTxt(250, 168, 'the short side takes 62.5% of the duty', 11, c403.mid)]) }] },
        { q: 'Re-read the two-wall witness split (480/320) and state in one sentence WHY the shorter side takes more.',
          solution: ['Split: the compatibility line, then the stiffness meaning.',
            'Take: compatibility forced T_A·L_A = T_C·L_B — the share is inversely proportional to the length.',
            'Take: stiffness k = GJ/L — the 400 mm segment is 1.5 times stiffer than the 600 mm one.',
            'Hence: the shorter side takes more because the walls must rotate the junction by ONE angle, and the stiffer segment resists with more torque — geometry, not habit.'],
          answer: 'The short side is stiffer (k = GJ/L), and compatibility gives the stiffer segment the larger torque — 480 against 320.' },
        { q: 'Express the witness\u2019s common twist 0.0099313 rad in degrees.',
          solution: ['Split: the degree/radian ledger.',
            'Take: 0.0099313·180/pi = 0.5690198 degrees.',
            'Check: about a sixth of the free witness shaft\u2019s 3.5564 degrees — the second wall holds most of the rotation back.',
            'Hence: 0.5690 degrees — indeterminacy buys stiffness, and the number is the receipt.'],
          answer: '0.5690198 degrees (display 0.5690).' },
      ] },
      { level: 'L2', questions: [
        { q: 'Two steel shafts — d 40 and d 80, both L 400 mm — are coupled between rigid gears and together carry T 2000 N·m. Find each share and the common twist (J40 251327.4123, J80 4021238.5966 mm⁴).',
          solution: ['Split: parallel action — the stiffness law.',
            'Take: k ratio = J ratio = 251327.4123/4021238.5966 = 0.0625 exactly (the fourth-power law, inverted).',
            'Take: T1 = 2000000·251327.4123/(251327.4123 + 4021238.5966) = 117647.0588 N·mm = 117.6471 N·m.',
            'Take: T2 = 2000 − 117.6471 = 1882.3529 N·m.',
            'Check: phi = 117647.0588·400/(251327.4123·76923.0769) = 0.0024341344 rad — and via shaft 2, 1882352.9412·400/(4021238.5966·G) = 0.0024341344. The double road closes.',
            'Hence: 117.6471 / 1882.3529 N·m, phi 0.0024341344 rad — the d 80 shaft takes 16 times the torque of its twin.'],
          answer: 'T1 117.6471, T2 1882.3529 N·m; phi 0.0024341344 rad — the fourth-power wall again.',
          figures: [{ caption: 'The E4 parallel variant: d 40 and d 80 in rigid-gear parallel — the J ratio (40/80)⁴ = 1/16 splits the duty 117.6471/1882.3529 N·m (S2).', svg: somMSvg(560, 214, 'The E4 parallel variant shafts with their share bars', [somMTxt(232, 46, 'rigid gear plates at both ends', 10.5, c403.mid), somMRect(52, 58, 10, 64, c403.ink, '', 0, 2), somMRect(392, 58, 10, 64, c403.ink, '', 0, 2), somMRect(62, 62, 330, 14, c403.teal, '', 0, 3), somMTxt(227, 58, 'shaft 1: d 40, L 400', 10.5, c403.tealInk), somMRect(62, 96, 330, 26, c403.green, '', 0, 3), somMTxt(227, 113, 'shaft 2: d 80, L 400', 10.5, c403.white, 'middle', '700'), somMArrow(406, 90, 444, 90, c403.amber, 2.6), somMTxt(476, 94, 'T 2000 N·m', 11, c403.amber, 'middle', '700'), somMTxt(62, 150, 'T1 117.6471 N·m — 5.9% of the duty', 10.5, c403.tealInk, 'start', '700'), somMRect(62, 156, 400, 16, c403.panel, '', 0, 3), somMRect(62, 156, 24, 16, c403.teal, '', 0, 3), somMRect(86, 156, 376, 16, c403.green, '', 0, 3), somMTxt(274, 168, 'T2 1882.3529 N·m — 94.1%', 10.5, c403.white, 'middle', '700'), somMTxt(280, 192, 'J ratio = (40/80)⁴ = 1/16 — the fourth-power wall, inverted', 11.5, c403.ink), somMTxt(280, 208, 'phi 0.0024341344 rad = 0.1395 deg — common to both shafts', 11.5, c403.mid)]) }] },
        { q: 'The parallel pair\u2019s fractions are 0.1649485 and 0.8350515. Compute each shaft\u2019s working stress (T 1000 N·m total) and name the honest surprise.',
          solution: ['Split: the percentages, then the stresses.',
            'Take: shaft 1 (d 40): T1 164.9485 N·m, tau = 16·164948.4536/(pi·40³) = 13.0824 MPa.',
            'Take: shaft 2 (d 60): T2 835.0515 N·m, tau = 16·835051.5464/(pi·60³) = 19.6865 MPa.',
            'Check: the THICK shaft runs the HIGHER stress despite the bigger share — tau scales as fraction·c/J, which grows like share/d³, and the share (5.07x) outruns the d³ growth only partially (2.16x at d 60 vs d 40: (60/40)³ = 3.375... the thin shaft\u2019s 13.0824 vs thick 19.6865 — the thick one loses).',
            'Hence: 13.0824 vs 19.6865 MPa — the surprise is real: the big shaft is the stressed one, and margins must be checked per member, never assumed.'],
          answer: '13.0824 MPa on d 40, 19.6865 MPa on d 60 — the thick shaft is the stressed one (share/d³ arithmetic), the honest surprise.' },
        { q: 'The mixed two-wall splits 304.4599/495.5401 while the witness split 480/320 the other way. Explain in two sentences why the answers flip.',
          solution: ['Split: two witnesses, one law.',
            'Take: in the mixed pair the THICK side is also the LONG side — but stiffness k = GJ/L folds both facts, and J\u2019s fourth power beats L\u2019s first: k_BC/k_AB = (J50/J40)·(400/600) = 2.4414·0.6667 = 1.6276 — the thick side is stiffer despite being longer.',
            'Hence: the share follows k, never L or d alone — the flip is the law\u2019s proof, not its exception.'],
          answer: 'The thick side\u2019s J (fourth power) outweighs its extra length (first power): k_BC/k_AB = 1.6276, so it takes 495.5401 — stiffness decides, always.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Re-derive the witness split by release-and-superpose (free twist at the junction, then the closing torque X), and confirm X equals T_C.',
          solution: ['Split: release, twist freely, close.',
            'Take: release wall C — the shaft is free there; T0 twists the junction through phi_free = 800000·400/(251327.4123·76923.0769) = 0.0165472 rad.',
            'Take: the closing torque X acts over the WHOLE 1000 mm: X·1000/(GJ) = 0.0165472.',
            'Take: solve — X = 0.0165472·251327.4123·76923.0769/1000 = 320000 N·mm = 320 N·m.',
            'Check: X = 320 = T_C from the direct solve — two roads, one truth, the check the method exists for.',
            'Hence: X 320 N·m — superposition confirmed the compatibility split.'],
          answer: 'X = 320 N·m = T_C — the second road lands on the first road\u2019s answer exactly.' },
        { q: 'The census: count the degrees of static indeterminacy and the matching compatibility equations for (a) the two-wall shaft, (b) the parallel gear pair, (c) a three-wall shaft with torques applied at two junctions.',
          solution: ['Split: unknowns minus equilibrium equations, per case.',
            'Take: (a) two wall torques, one equilibrium equation — 1 degree redundant, ONE compatibility equation (phi_AB = phi_BC).',
            'Take: (b) two shaft torques summing to the duty, one equation — 1 degree redundant, ONE compatibility equation (equal twists).',
            'Take: (c) three wall torques, one equilibrium equation — 2 degrees redundant, TWO compatibility equations (the junction rotations consistent along the shaft).',
            'Check: the rule — one compatibility equation per degree of redundancy, each a geometric book the members share.',
            'Hence: 1/1/2 — the census that sizes the solve before the algebra starts.'],
          answer: '(a) 1 degree, (b) 1 degree, (c) 2 degrees — one compatibility equation per degree, always.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Design variant: T 500 N·m, tau_allow 50 MPa, twist limit 4 degrees over L 1200 mm. Run both branches and name the governing diameter.',
          solution: ['Split: the full ladder, both branches.',
            'Take: stress branch — d³ = 16·500000/(pi·50) = 50929.6, so d_stress = 37.0672 mm.',
            'Take: twist branch — phi_allow = 4 degrees = 0.0698132 rad; J_min = 500000·1200/(76923.0769·0.0698132) = 111726.77 mm⁴, so d_twist = 32.6617 mm.',
            'Take: the larger wins — 37.0672 > 32.6617: STRESS governs (the mirror of the register design).',
            'Check: the flip\u2019s cause — the loose 4-degree allowance over a modest span relaxed serviceability while the tight 50 MPa allowance and bigger torque tightened strength.',
            'Hence: governing d 37.0672 — round UP to 38 mm standard, then re-check both branches on the chosen size.'],
          answer: 'd_stress 37.0672 GOVERNS over d_twist 32.6617 — take 38 mm standard and re-check.' },
        { q: 'The FOS ladder on the two-wall witness: compute each segment\u2019s factor of safety against shear yield (tau_y 144.3376 MPa) and say which segment yields first if the torque climbs.',
          solution: ['Split: the per-segment margin ladder.',
            'Take: tau_AB = 38.1972 MPa, so FOS_AB = 144.3376/38.1972 = 3.7787467.',
            'Take: tau_BC = 25.4648 MPa, so FOS_BC = 144.3376/25.4648 = 5.6681210.',
            'Take: the smaller margin wins the race — AB yields first, at about 3.78 times the present duty (about 3023 N·m at the junction).',
            'Check: the margin ratio 5.6681/3.7787 = 1.5 equals the inverse torque ratio 480/320 — margins track segment stresses exactly.',
            'Hence: AB first (3.7787), BC later (5.6681) — the loaded wall-side segment is the yield frontier.'],
          answer: 'FOS_AB 3.7787, FOS_BC 5.6681 — the short stiff segment AB is the yield frontier.' },
      ] },
      { level: 'L5', questions: [
        { q: 'The essay: why does statics alone fail on the two-wall shaft, and what exactly does the compatibility equation contribute? Name the axial twin from chapter 3 in passing.',
          solution: ['Split: the failure, the fix, the lineage.',
            'Take: the failure — two unknown wall torques, one moment equation: the equilibrium set is UNDERDETERMINED by exactly one equation; no diagram extracts a second equation from forces alone.',
            'Take: the fix — compatibility supplies the missing equation from GEOMETRY: the junction has one rotation, so both segment books must agree (T_A·f_AB = T_C·f_BC); two equations, two unknowns.',
            'Take: the lineage — chapter 3\u2019s two-wall bar walked the same road in displacement language (delta_AB + delta_BC = 0 there, the flange force opposing the walls; here phi_AB = phi_BC, magnitudes equal): the twin laws of the axial and torsion worlds.',
            'Check: the unifying sentence — wherever members share a constraint, equilibrium undercounts and deformation finishes the sentence.',
            'Hence: statics names the sum, compatibility names the split — the indeterminate craft in one line.'],
          answer: 'Equilibrium gives only T_A + T_C = T0; compatibility adds the geometric book phi_AB = phi_BC (the ch.3 twin) — and the two together name the 480/320 split.' },
        { q: 'The essay: stiffnesses add in parallel and flexibilities add in series — argue it from the definitions, then verify both halves on this seat\u2019s witnesses.',
          solution: ['Split: the argument, then the two verifications.',
            'Take: the argument — parallel members share ONE twist: phi = T_i/k_i equal for all, so T_i = phi·k_i and T = phi·Sum(k): the composite stiffness is the sum. Series members share ONE torque: phi_i = T·f_i and the twists add: the composite flexibility is the sum.',
            'Take: verify parallel — the gear pair\u2019s shares 0.1649485/0.8350515 reproduce k1/(k1+k2) exactly; the composite twist 0.0042660 = T/(k1+k2) on the summed stiffness.',
            'Take: verify series — the mixed two-wall\u2019s flexibilities 2.0689e-8 + 1.2712e-8 = 3.3401e-8 rad/(N·mm) price the whole-shaft twist book: the two segment twists ADD, exactly as the serial rule claims.',
            'Hence: parallel sums stiffness, series sums flexibility — and each witness verified its own half.'],
          answer: 'Parallel: same twist, T_i = phi·k_i, composite stiffness the sum (verified 0.1649485/0.8350515). Series: same torque, twists add (verified on the mixed pair) — one rule per topology.' },
      ] },
      { level: 'L6', questions: [
        { q: 'The synthesis: run the four-line design checklist on the register duty INCLUDING a new line zero — the shaft now runs wall-to-wall with the load applied at MID-SPAN. Solve the split, re-run the branches, and state how the design changes.',
          solution: ['Split: line zero, then the four lines on the halved duty.',
            'Take: line zero — wall-to-wall, load at mid-span: compatibility T_left·L_left = T_right·L_right with equal halves and equal sections gives T_left = T_right = 79.5775 N·m — each wall takes HALF (equal stiffness).',
            'Take: line one — the per-segment torque is 79.5775 N·m, HALF the free-shaft duty (the walls share what one wall would have carried alone).',
            'Take: line two — stress branch: d³ = 16·79577.4716/(pi·40) = 10132.1, d_stress = 21.6 mm.',
            'Take: line three — twist branch: J_min = 79577.4716·500/(76923.0769·0.0349066) = 29636.4 mm⁴, d_twist = 23.4 mm — twist still governs.',
            'Take: line four — round UP to 24 mm standard and re-check both branches on the chosen size.',
            'Hence: the design SHRANK from 28 to 24 because the second wall shared the duty — the checklist absorbs indeterminacy cleanly, and the walls\u2019 gift is priced at 4 mm of steel.'],
          answer: 'Line zero halves the duty (79.5775/79.5775); branches re-run to 21.6/23.4 (twist governs) — 24 mm standard, 4 mm bought back by the second wall.' },
      ] },
    ] },
  ],
}

/* ==================== seat 4.4 (som404) ====================


/* part-som404 — seat 4.4 'The Honest Limits: Noncircular and Thin-Walled'
 * (ENG RUN 25, orchestrator-writes — the wave + fast-tier solo relaunch
 * died empty, the 28th-31st record). Every number rides pin_check_sm4.py
 * 189 GREEN at engine truth exactly (W1 the square shaft a 40, L 1000,
 * T 600 N·m: tau_max approx 45.0721154 MPa via c1 0.208, phi approx
 * 0.0216090426 rad = 1.2381 deg via c2 0.141, J-equivalent c2·a⁴ =
 * 360960 vs the solid circular same-a 251327.4123, corners ZERO; W2 the
 * rectangle 60x30 a/b 2: tau approx 45.1671183 via c1 0.246, phi approx
 * 0.0210243 rad via c2 0.229; W3 the thin-walled box 60x60 t 4, T 2 kN·m,
 * L 800: A_m 2704, q 369.8225 N/mm, tau 92.4556, phi 0.0369822485 rad =
 * 2.1189 deg, J-equivalent 4Aₘ²·t/s = 562432; W4 the thin circular tube
 * r_m 50 t 3: A_m 7853.9816, q 127.3240, tau 42.4413 BOTH ROADS (Bredt =
 * exact thin limit), J_thin 2356194.4902, phi roads agree 0.0088276; W5
 * the concentration reads: fillet K 1.35 -> 85.9437 approx (FOS 1.6794),
 * keyway K 1.70 -> 108.2254 approx; W6 the finale at T 2 kN·m: solid d 40
 * tau 159.1549 FAILS (> tau_y 144.3376), thin tube 42.4413 PASS (FOS
 * 3.4009), box 92.4556 PASS; wall areas 1256.6371 / 942.4778 / 896).
 * Chart registers (OUR reads, quoted approx): square c1 0.208 c2 0.141;
 * rectangle a/b 2 c1 0.246 c2 0.229; fillet K(D/d 1.5, r/d 0.125) 1.35;
 * keyed K 1.70. Helper family somN (stems somN, c404, f404), palette c404
 * value-identical to the DLD slate. STUDY-NEVER-REPRODUCE absolute: every
 * witness, figure, quiz item and exercise below is OUR OWN. Reference
 * ground: Beer ch.3 Torsion (noncircular + thin-walled sections) + Gere &
 * Goodno 9e ch.3 + NPTEL IITKGP 105105108 lecs 18-21 + MIT 2.001
 * (SOURCE_LOG eng-sm-ch04-ground). */

/* ============ figure builders (computed from the pinned bank) ============ */
const c404 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f404 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const somNSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const somNTxt = (x: number, y: number, s: string, size = 13, color = c404.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f404}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const somNLine = (x1: number, y1: number, x2: number, y2: number, color = c404.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somNRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const somNCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somNDot = (x: number, y: number, color = c404.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const somNPoly = (pts: [number, number][], color = c404.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const somNArrow = (x1: number, y1: number, x2: number, y2: number, color = c404.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return somNLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}

/* F1 — the square shaft cross-section + the tau map: max at the MIDDLE of
 * each side, corners ZERO (the warping lesson). */
const somNF1 = (): string => {
  const p: string[] = []
  p.push(somNRect(140, 60, 120, 120, c404.teal, '', 0, 3))
  for (const [x, y, lab] of [[200, 54, '45.07'], [200, 196, '45.07'], [134, 120, '45.07'], [274, 120, '45.07']] as [number, number, string][]) {
    p.push(somNDot(x, y, c404.red, 5))
    p.push(somNTxt(x + (x < 200 ? -14 : 14), y + (y === 120 ? 4 : y < 100 ? -8 : 14), `τ ≈ ${lab}`, 10.5, c404.red, x < 200 ? 'end' : 'start', '700'))
  }
  for (const [x, y, lx, ly] of [[140, 60, 124, 48], [260, 60, 276, 48], [140, 180, 124, 194], [260, 180, 276, 194]] as [number, number, number, number][]) {
    p.push(somNCirc(x, y, 9, c404.panel, c404.mid, 1.6))
    p.push(somNTxt(lx, ly, '0', 10.5, c404.mid, 'middle', '700'))
  }
  p.push(somNTxt(200, 24, 'a = 40 mm square, T 600 N·m', 12, c404.ink, 'middle', '700'))
  p.push(somNTxt(200, 222, 'τ_max at the MIDDLE of each side; corners carry ZERO', 12.5, c404.ink))
  p.push(somNTxt(200, 242, 'the section warps out-of-plane — plane sections is a CIRCLE-only law', 12, c404.mid))
  return somNSvg(400, 262, 'The square shaft section with stress maxima mid side and zero at corners', p.join(''))
}

/* F2 — the rectangle c1/c2 chart-read census: a/b 1 -> 0.208/0.141,
 * a/b 2 -> 0.246/0.229 (OUR reads, approx). */
const somNF2 = (): string => {
  const p: string[] = []
  p.push(somNArrow(60, 190, 60, 40, c404.mid, 1.8))
  p.push(somNArrow(60, 190, 400, 190, c404.mid, 1.8))
  p.push(somNTxt(36, 44, 'c1, c2', 11, c404.mid))
  p.push(somNTxt(408, 204, 'a/b', 11, c404.mid))
  p.push(somNLine(60, 190 - 0.208 * 550, 60 + 2 * 160, 190 - 0.246 * 550, c404.green, 2.4))
  p.push(somNLine(60, 190 - 0.141 * 550, 60 + 2 * 160, 190 - 0.229 * 550, c404.amber, 2.4))
  p.push(somNDot(60, 190 - 0.208 * 550, c404.green, 4.5))
  p.push(somNDot(60, 190 - 0.141 * 550, c404.amber, 4.5))
  p.push(somNDot(60 + 2 * 160, 190 - 0.246 * 550, c404.green, 4.5))
  p.push(somNDot(60 + 2 * 160, 190 - 0.229 * 550, c404.amber, 4.5))
  p.push(somNTxt(60, 206, '1.0', 10.5, c404.mid))
  p.push(somNTxt(380, 206, '2.0', 10.5, c404.mid))
  p.push(somNTxt(60, 190 - 0.208 * 550 - 10, 'c1 0.208', 10.5, c404.green, 'middle', '700'))
  p.push(somNTxt(60 + 2 * 160 + 8, 190 - 0.246 * 550, 'c1 0.246', 10.5, c404.green, 'start', '700'))
  p.push(somNTxt(60 + 2 * 160 + 8, 190 - 0.229 * 550 + 14, 'c2 0.229', 10.5, c404.amber, 'start', '700'))
  p.push(somNTxt(60, 190 - 0.141 * 550 + 16, 'c2 0.141', 10.5, c404.amber, 'middle', '700'))
  p.push(somNTxt(230, 236, 'OUR chart reads, quoted ≈ — both constants climb toward 1/3', 12, c404.ink))
  return somNSvg(430, 256, 'The rectangle chart constants c1 and c2 against the aspect ratio', p.join(''))
}

/* F3 — the thin-walled box 60x60 t 4 + the shear-flow loop: q 369.8225
 * N/mm circulating, A_m 2704 shaded, the Bredt law annotated. */
const somNF3 = (): string => {
  const p: string[] = []
  p.push(somNRect(120, 60, 120, 120, c404.teal, '', 0, 3))
  p.push(somNRect(136, 76, 88, 88, c404.panel, '', 0, 2))
  p.push(somNTxt(180, 124, 'A_m', 12, c404.tealInk, 'middle', '700'))
  p.push(somNTxt(180, 140, '2704 mm²', 11, c404.tealInk))
  for (let i = 0; i < 12; i++) {
    const t = i / 12
    const x = 136 + 88 * t
    p.push(somNArrow(x, 70, x + 6, 70, c404.amber, 1.6))
    p.push(somNArrow(304 - 88 * t, 178, 298 - 88 * t, 178, c404.amber, 1.6))
  }
  p.push(somNTxt(180, 46, 'outer 60 × 60, wall t 4 (mean side 52)', 12, c404.ink, 'middle', '700'))
  p.push(somNTxt(320, 96, 'q = T/(2·A_m)', 12, c404.ink, 'start', '700'))
  p.push(somNTxt(320, 116, '= 2,000,000/5408', 11, c404.ink, 'start'))
  p.push(somNTxt(320, 136, '= 369.8225 N/mm', 11.5, c404.amber, 'start', '700'))
  p.push(somNTxt(320, 156, 'τ = q/t = 92.4556 MPa', 11.5, c404.ink, 'start', '700'))
  p.push(somNTxt(240, 210, 'the shear flow CIRCULATES as one loop — constant through the wall', 12, c404.ink))
  p.push(somNTxt(240, 230, 'Bredt-Batho: q = T/(2·A_m), τ = q/t, φ = T·L·s/(4·A_m²·t·G)', 12, c404.mid))
  return somNSvg(560, 250, 'The thin walled box with its circulating shear flow and the Bredt law', p.join(''))
}

// ---- STAGE-1 END ----

/* F4 — the thin circular tube: the two roads to tau 42.4413 (Bredt q/t vs
 * the exact-thin T·r_m/J) drawn as one identity. */
const somNF4 = (): string => {
  const p: string[] = []
  p.push(somNCirc(150, 120, 70, c404.teal, '', 0))
  p.push(somNCirc(150, 120, 64, c404.white, c404.teal, 1.6))
  p.push(somNTxt(150, 124, 'r_m 50, t 3', 11.5, c404.tealInk, 'middle', '700'))
  p.push(somNTxt(150, 214, 'mean circle: A_m = pi·r_m² = 7853.9816 mm²', 11.5, c404.tealInk))
  const rows: [string, string, string][] = [
    ['road 1 — Bredt', 'q = T/(2·A_m) = 127.3240; tau = q/t', '42.4413 MPa'],
    ['road 2 — exact thin', 'J_thin = 2pi·rₘ³·t = 2356194.4902', '42.4413 MPa'],
  ]
  rows.forEach(([a, b, c], i) => {
    const y = 70 + i * 46
    p.push(somNRect(270, y, 300, 38, c404.panel, '', 0, 4))
    p.push(somNTxt(282, y + 15, a, 11.5, c404.ink, 'start', '700'))
    p.push(somNTxt(282, y + 30, b, 10.5, c404.tealInk, 'start'))
    p.push(somNTxt(562, y + 24, c, 12, i === 0 ? c404.amber : c404.green, 'end', '700'))
  })
  p.push(somNTxt(420, 180, 'IDENTICAL — for the circle, Bredt IS the exact thin limit', 12.5, c404.ink, 'middle', '700'))
  p.push(somNTxt(420, 202, 'and the twist roads agree too: 0.0088276 rad both', 12, c404.mid))
  return somNSvg(590, 236, 'The thin circular tube with the two stress roads agreeing exactly', p.join(''))
}

/* F5 — the concentration reads: the stepped shaft with the fillet
 * K 1.35 -> 85.9437 approx, and the keyed section K 1.70 -> 108.2254. */
const somNF5 = (): string => {
  const p: string[] = []
  p.push(somNRect(60, 88, 200, 30, c404.teal, '', 0, 3))
  p.push(somNRect(260, 80, 180, 46, c404.green, '', 0, 3))
  p.push(somNTxt(160, 80, 'd 40 side: tau_nom 63.6620', 11, c404.tealInk))
  p.push(somNTxt(350, 74, 'D 60 side', 11, c404.tealInk))
  p.push(somNPoly([[252, 80], [262, 104], [268, 118], [276, 126]], c404.red, 2.2))
  p.push(somNTxt(288, 146, 'fillet r 5: K ≈ 1.35 → tau ≈ 85.9437', 11.5, c404.red, 'start', '700'))
  p.push(somNRect(470, 84, 10, 38, c404.amber, '', 0, 2))
  p.push(somNTxt(614, 66, 'keyway: K ≈ 1.70 → tau ≈ 108.2254', 11.5, c404.amber, 'end', '700'))
  p.push(somNLine(60, 170, 560, 170, c404.red, 2.2, '7 5'))
  p.push(somNTxt(612, 186, 'tau_y 144.3376', 11, c404.red, 'end', '700'))
  p.push(somNTxt(310, 196, 'the working skin is where concentrations bite — margins shrink there first', 12, c404.ink))
  p.push(somNTxt(310, 216, 'FOS at the fillet ≈ 1.6794 — chart reads ride with ≈ and cost margin', 12, c404.mid))
  return somNSvg(620, 236, 'The stepped shaft with its fillet and keyway concentration reads', p.join(''))
}

/* F6 — the weight-vs-strength finale bars: three shafts at T 2 kN·m —
 * solid d 40 159.1549 FAILS, tube 42.4413 PASS, box 92.4556 PASS. */
const somNF6 = (): string => {
  const p: string[] = []
  const bars: [string, number, string, string][] = [
    ['solid d 40', 159.1549, c404.red, 'FAILS — over tau_y'],
    ['tube r_m 50 t 3', 42.4413, c404.green, 'PASS — FOS 3.4009'],
    ['box 60×60 t 4', 92.4556, c404.green, 'PASS'],
  ]
  bars.forEach(([nm, v, col, verdict], i) => {
    const x = 90 + i * 160
    const hgt = Math.round(v / 159.1549 * 130)
    p.push(somNRect(x, 190 - hgt, 100, hgt, col, '', 0, 3))
    p.push(somNTxt(x + 50, 186 - hgt, String(v), 11.5, c404.ink, 'middle', '700'))
    p.push(somNTxt(x + 50, 206, nm, 11, c404.ink, 'middle', '700'))
    p.push(somNTxt(x + 50, 222, verdict, 10.5, col, 'middle', '700'))
  })
  const yty = 190 - Math.round(144.3376 / 159.1549 * 130)
  p.push(somNLine(70, yty, 520, yty, c404.red, 2, '7 5'))
  p.push(somNTxt(524, yty + 4, 'tau_y 144.3376', 10.5, c404.red, 'start', '700'))
  p.push(somNTxt(300, 246, 'wall areas: 1256.6371 / 942.4778 / 896 mm² — less steel, more margin', 12, c404.ink))
  p.push(somNTxt(300, 266, 'three shafts, one torque: the honest design column decides', 12, c404.mid))
  return somNSvg(600, 286, 'The finale bars pricing three shafts at one torque', p.join(''))
}

export const lessonSom404: Lesson = {
  id: 'som-honest-limits-noncircular-thin-walled',
  number: '4.4',
  title: 'The Honest Limits: Noncircular and Thin-Walled',
  concepts: ['warping', 'noncircular torsion', 'chart constants c1 and c2', 'Bredt-Batho shear flow', 'thin-walled tubes', 'stress concentrations in shafts', 'the honest design comparison'],
  objectives: [
    'Name the four assumptions behind the torsion formula and where each one cracks',
    'Price square and rectangular shafts with the c1/c2 chart reads, quoted honestly with approximation signs',
    'Apply the Bredt-Batho shear-flow law to thin-walled closed sections and verify it against the exact thin-circular limit',
    'Carry the chapter 3 concentration honesty into shafts — fillet and keyway reads with their margins',
    'Close the chapter by pricing three shafts at one torque and letting the wall-area column decide',
  ],
  prerequisites: ['som-indeterminate-shafts-design'],
  sources: ['beer-mechanics-of-materials', 'mit-2001-multiaxial-stress', 'nptel-iitkgp-som'],
  blocks: [
    { kind: 'heading', text: 'The passport, read honestly' },
    { kind: 'para', text: 'Every formula in this book carries assumptions the way a traveler carries a passport — and the elastic torsion formula tau = T·rho/J, earned so carefully in seat 4.1, carries FOUR entries: small strains, linear elasticity, a CIRCULAR section, and pure torsion. The first two were priced in the margin map; the fourth was named for chapter 8. The third entry — circularity — is the one this whole chapter has quietly leaned on, because plane-sections-stay-plane is a CIRCLE-ONLY law. This seat reads the passport honestly: what happens to a square shaft, a rectangle, a thin-walled box, a tube — and what the stress concentrations at fillets and keyways do to the skin that torsion works hardest. The chapter ends where the shelf\u2019s honesty always ends: naming the limits, quoting the approximations with their ≈ signs, and letting the design comparison decide what the discipline buys.' },
    { kind: 'para', text: 'The noncircular story begins with a geometric fact: a square cross-section CANNOT stay plane when it twists. The corners, being farthest from the axis on the diagonal, would have to travel farther than the side midpoints if the section remained flat — the material refuses, and the section WARPS: each cross-section bulges out of its plane into a gentle wavy shape. Warping kills step one of the three-step earn (there is no clean gamma = rho·phi/L ladder anymore), and the exact theory — Saint-Venant\u2019s semi-inverse method, the same 1855 memoirs this book has quoted twice — replaces it with chart constants that carry no simple formula. Our register quotes those constants as READS: the square\u2019s c1 0.208 and c2 0.141, the 2:1 rectangle\u2019s c1 0.246 and c2 0.229 — all ≈, all honest, all ours.' },
    { kind: 'terms', items: [
      { term: 'warping', def: 'the out-of-plane bulging of noncircular sections under torsion — the reason plane-sections-stay-plane fails off the circle' },
      { term: 'c1, c2', def: 'chart constants for rectangular sections: tau_max = T/(c1·a·b²), phi = T·L/(c2·a·b³·G) — OUR reads, quoted ≈' },
      { term: 'shear flow q', def: 'the constant force-per-length circulating in a thin closed wall, q = tau·t = T/(2·A_m), in N/mm' },
      { term: 'membrane area A_m', def: 'the area enclosed by the MEAN line of a thin closed wall — not the outer area; the Bredt trap' },
      { term: 'Bredt-Batho theorem', def: 'the thin-tube law: q = T/(2·A_m), tau = q/t, phi = T·L·s/(4·A_m²·t·G) — exact in the thin limit' },
      { term: 'stress concentration factor K', def: 'the multiplier geometry applies to the nominal stress at a discontinuity — fillet, keyway, step — a chart read, ≈' },
    ] },
    { kind: 'heading', text: 'The square shaft: corners at zero' },
    { kind: 'para', text: 'The square witness: a 40 × 40 mm bar, L 1000 mm, carrying T 600 N·m on the register steel. The chart law prices it: tau_max ≈ T/(c1·a·b²) = 600000/(0.208·40·1600) = 45.0721154 MPa — the compact 4.8077·T/a³ form gives 45.0721875, the same read (both ≈). The twist: phi ≈ T·L/(c2·a⁴·G) = 600000·1000/(0.141·2560000·76923.0769) = 0.0216090426 rad = 1.2381°. And the J-equivalent the chart implies, c2·a⁴ = 360960 mm⁴, exceeds the solid CIRCULAR same-side J of 251327.4123 — a fact that tempts beginners to call the square stiffer, until the stress side of the ledger answers: the square\u2019s tau_max of 45.07 sits at the MIDDLE of its sides while its CORNERS carry ZERO shear — the stress function must vanish where two free surfaces meet at right angles.' },
    { kind: 'para', text: 'The square read also rewards a units-and-orders check that keeps the chart honest. The constant c1 0.208 means the square’s effective stress coefficient 1/(c1·a·b²) = 4.8077/a³ against the circle’s 4.8363/a³ (16/π on the diameter form... precisely 16/(pi·a³) with a the diameter) — the square and the circle of the same side carry nearly the SAME peak stress coefficient, a coincidence worth naming because it surprises: the circle’s 4.8363 against the square’s 4.8077 differ by under one percent, yet the DISTRIBUTIONS could not be more different (ladder versus mid-side peaks with dead corners). Peak stress alone never tells the whole story; the map matters as much as the maximum — the lesson of every chart in this seat.' },
    { kind: 'figure', caption: 'The square shaft section: tau_max ≈ 45.07 MPa at the middle of each side, corners at zero — and the section warps out of plane.', svg: somNF1() },
    { kind: 'para', text: 'Figure F1 is the seat\u2019s first honest map, and its zeros are the content. The circular ladder climbed from a stressed center to a stressed skin; the square\u2019s map is a different animal — four maxima mid-side, four zeros at the corners, and a warping displacement field no flat drawing can fully show. The design lesson is exactly the one chapter 3\u2019s Saint-Venant license promised: where geometry breaks the assumptions, the simple formula stops telling the truth, and the chart (or a finite element) takes over — with the ≈ sign riding along as part of the answer, not an apology appended after it.' },
    { kind: 'para', text: 'The zero corners also carry a structural warning worth pricing. A square key seat, a square drive socket, a square architectural column — each one throws its working stress onto the mid-sides while the corners sit idle, and any notch cut INTO a side lands exactly where the stress already peaks. The circular shaft spreads its work evenly around the skin; the square concentrates it at four predictable lines. That is why transmission shafts are round even when the space around them is not — the circle is not a habit, it is the geometry that keeps every fiber of the skin equally employed.' },
    { kind: 'heading', text: 'The rectangle, priced' },
    { kind: 'para', text: 'Stretch the square into a 2:1 rectangle — 60 × 30 mm, same 600 N·m — and the constants climb: c1 0.246, c2 0.229 (OUR reads, ≈). The stress: tau_max ≈ 600000/(0.246·60·900) = 45.1671183 MPa; the twist: phi ≈ 600000·1000/(0.229·60·27000·76923.0769) = 0.0210243 rad. Two honest observations fall out. First, the constants RISE toward the thin-plate limit 1/3 as a/b grows — the chart in figure F2 shows both curves climbing — because a very thin rectangle behaves more and more like a plate in simple shear. Second, the thin DIRECTION controls the stress: the b in the a·b² denominator punishes the small dimension, which is why flat bars in torsion are avoided in transmission work and reserved for the light-duty leaf-spring world.' },
    { kind: 'figure', caption: 'The rectangle chart-read census: c1 and c2 climb with a/b toward the 1/3 thin-plate limit — OUR reads, quoted with ≈.', svg: somNF2() },
    { kind: 'para', text: 'The rectangle also earns its place as the bridge between the two worlds this seat prices. At a/b = 1 it is the square (c1 0.208); as a/b grows it walks toward the thin-plate limit (both constants to 1/3); and the SAME chart, read in reverse, prices the flanges and webs of the open sections the machine-design chapters will meet. Learning to READ a chart — pick the aspect ratio, take the constant, quote it with its ≈ — is the transferable skill; the rectangle is the classroom where the skill is smallest and the honesty most visible.' },
    { kind: 'para', text: 'A paragraph on the rectangle’s place in the exam economy, because it is the classic ladder question: given an aspect ratio, pick the constants, run BOTH reads, and quote the ≈. The exam’s hidden test is whether the candidate reads the chart CONSTANTS from the right column (c1 for stress, c2 for twist — swapping them lands the twist wrong by a factor the units cannot catch, since both are dimensionless) and whether the b-dominance sentence accompanies the numbers (the thin dimension squared in stress, cubed in twist). The register’s own discipline — constants quoted as OUR reads with their aspect ratio — is exactly what the marker wants to see, and the chart figure above is the whole answer in one drawing.' },
    { kind: 'callout', tone: 'warn', title: 'Three noncircular traps', text: 'Trap one: reusing pid³/16 on a square — the circular formula is a CIRCLE law; the square has its own constants and its own tau map. Trap two: reading tau_max at the corners — corners carry ZERO on noncircular sections; the maxima hide mid-side. Trap three: quoting the chart constants without the ≈ — they are READS of measured curves, good to a few percent, and a design that treats them as exact has spent margin it does not own.' },
    { kind: 'heading', text: 'The thin-walled box: Bredt\u2019s circulating flow' },
    { kind: 'para', text: 'Thin-walled CLOSED sections deserve better than chart reads, because they admit an exact (in the thin limit) and beautiful law: the Bredt-Batho shear flow. The witness box: outer 60 × 60, wall t 4, carrying T 2 kN·m over L 800 mm. The mean line sits 52 mm from face to face, so the membrane area A_m = 52² = 2704 mm² and the mean perimeter s = 208 mm. Bredt\u2019s law: the wall carries a CONSTANT circulating shear flow q = T/(2·A_m) = 2000000/5408 = 369.8225 N/mm — a loop of force per unit length running around the section like a current. The stress is the flow divided by the wall: tau = q/t = 92.4556 MPa. The twist integrates the flow around the loop: phi = T·L·s/(4·A_m²·t·G) = 0.0369822485 rad = 2.1189°.' },
    { kind: 'figure', caption: 'The thin-walled box and its circulating shear flow: q 369.8225 N/mm around the mean line, tau 92.4556 MPa — Bredt-Batho drawn as a current loop.', svg: somNF3() },
    { kind: 'para', text: 'Figure F3\u2019s current-loop picture is the honest physics: in a thin closed wall, the shear stress cannot vary much across a few millimetres of wall thickness, so the ladder compresses to a single constant flow, and equilibrium converts the torque into that flow with ONE division. The J-equivalent cross-check lands nearby: 4·A_m²·t/s = 562432 mm⁴ — the box behaves, for twist, like a circular shaft of that polar moment. And the A_m TRAP deserves its own sentence: A_m is the area enclosed by the MEAN line, not the outer 60 × 60 footprint — using 3600 instead of 2704 underprices the stress by 25 percent, the single most common Bredt error in examination halls and in practice alike.' },
    { kind: 'para', text: 'The circulating flow also explains why CLOSED sections are so much stiffer than OPEN ones in torsion. The flow is a continuous loop — cut the loop (a slit tube, a split channel, an open C-section) and the flow cannot circulate; the section falls back on the open-section mechanics, where stresses run order-of-magnitude higher for the same torque. The box witness carries 2 kN·m at 92.4556 MPa; the same box with a one-millimetre slit would need a fresh theory and a much fatter wall. Closed rings, closed boxes, closed tubes — the loop is the structure; this is why bicycle frames are tubes and why the machine-design chapters will close every torque path they draw.' },
    { kind: 'heading', text: 'The thin circular tube: two roads, one truth' },
    { kind: 'para', text: 'The chapter\u2019s most satisfying verification hides in the circular thin tube. Witness: mean radius r_m 50 (mean diameter 100), wall t 3, T 2 kN·m, L 800. Road one, Bredt: A_m = pi·r_m² = 7853.9816 mm², q = 2000000/15707.9632 = 127.3240 N/mm, tau = q/t = 42.4413 MPa. Road two, the exact thin-limit formula from seat 4.1\u2019s world: J_thin = 2pi·r_m³·t = 2356194.4902 mm⁴ and tau = T·r_m/J_thin = 42.4413 MPa — IDENTICAL to every decimal. For the circle, Bredt\u2019s theorem is not an approximation at all: it IS the exact thin-limit value of the torsion formula, and the twist roads agree too (0.0088276 rad both ways). The identity is worth framing: the elegant conservation-law theorem and the grind-it-out integral meet at the same number when the wall thins — physics checking physics.' },
    { kind: 'figure', caption: 'The thin circular tube: Bredt\u2019s q/t road and the exact-thin T·r_m/J road both read 42.4413 MPa — the theorem and the integral agree exactly.', svg: somNF4() },
    { kind: 'para', text: 'Bredt’s law also earns a design-behavior paragraph, because its inverse-square dependence on A_m is a design lever with no circular twin. Double the enclosed area at constant wall thickness and the flow — and the stress — HALVE; the box designer buys margin with the LAYOUT, not just the wall. That is why box girders run tall and wide rather than thick-walled: area is the cheapest currency in the section, thickness the most expensive. The witness box could halve its 92.4556 MPa by growing to 85 × 85 at the same 4 mm wall (A_m 77² = 5929) — the kind of one-line redesign the flow law makes visible, and the chart world cannot even express.' },
    { kind: 'callout', tone: 'theorem', title: 'Bredt-Batho, stated once', text: 'For a closed thin-walled section (wall t, mean perimeter s, membrane area A_m): the shear flow q = T/(2·A_m) is CONSTANT around the loop; tau = q/t; phi = T·L·s/(4·A_m²·t·G). Exact in the thin limit; for the CIRCLE it coincides exactly with tau = T·r_m/J_thin and phi = TL/(GJ_thin). A_m is the MEAN-LINE area. The theorem is the thin-walled world\u2019s whole statics — one conservation statement, three honest lines.' },
    { kind: 'para', text: 'The two-roads verification also teaches something about CHECKS in general, and it is worth one closing sentence of method: the best verification is an INDEPENDENT road, not a re-run of the same arithmetic. Bredt’s theorem and the torsion formula were derived from different starting points — a conservation statement about circulating flow versus an integral of a strain ladder — so their agreement on the circle is evidence about the PHYSICS, not about the algebra. The same discipline runs through the whole shelf: two roads to every number where two roads exist (16T/pid³ against Tc/J; the direct split against release-and-superpose; Bredt against J_thin), because a number that agrees with itself by two derivations is a number worth printing.' },
    { kind: 'heading', text: 'The concentration passes: fillets and keyways' },
    { kind: 'para', text: 'Shaft surfaces carry discontinuities — steps between bearing seats, fillets at the shoulders, keyways cut for the hubs — and torsion\u2019s skin-first stress map makes them dangerous places. Chapter 3\u2019s concentration honesty transfers intact: the nominal stress multiplies by a chart-read K at each discontinuity. Our reads: the stepped-shaft fillet at D/d 1.5, r/d 0.125 carries K ≈ 1.35, so the witness side\u2019s 63.6620 MPa becomes ≈ 85.9437 MPa at the fillet — and the factor of safety there drops from 2.2672 to ≈ 1.6794. The keyed section reads K ≈ 1.70: tau ≈ 108.2254 MPa. All ≈, all chart reads, all honest — and all pointing the same design moral: the margin is spent where the geometry turns, so the fillet radii and keyway proportions are not drawing details but SAFETY decisions.' },
    { kind: 'figure', caption: 'The concentration passes: the fillet K ≈ 1.35 lifts 63.6620 to ≈ 85.9437 MPa; the keyway K ≈ 1.70 to ≈ 108.2254 — margins shrink where geometry turns.', svg: somNF5() },
    { kind: 'para', text: 'The keyway deserves its own honest sentence, because it is the shaft\u2019s most human failure story. A keyway is a SLOT — a long notch with sharp end radii, cut exactly where a hub must transmit torque — and its K read is the largest of the common discontinuities. Fatigue cracks start at keyway corners with grim regularity; the machine-design chapters will price the fatigue K (larger still) and the remedies (sled-runner ends, half-round keys, splines). This chapter\u2019s contribution is the static read and the habit it teaches: the nominal 63.6620 MPa is the START of the stress conversation, never the end — the geometry has the last word, and the chart speaks for it.' },
    { kind: 'para', text: 'The concentration paragraph closes with the design-side ledger the reads feed. The fillet’s FOS ≈ 1.6794 is a STATIC margin; fatigue will discount it further (the machine-design chapters’ Kf, larger than K), and the keyway’s corners — sharp, long, and exactly where hubs hammer the shaft — are the classic fatigue initiation sites of rotating machinery. The remedies are drawing-room decisions with safety consequences: generous fillet radii (r/d toward 0.15 lifts the K down), sled-runner keyway ends, or spline teeth that spread the hub load. Every one of them costs drawing time and buys margin at the exact points the chart reads flagged — which is the whole argument for reading the charts at all: the map tells the designer WHERE the safety lives, before the fatigue chapter prices HOW MUCH.' },
    { kind: 'heading', text: 'The finale: three shafts, one torque' },
    { kind: 'para', text: 'The chapter closes by pricing three sections against the SAME duty — T 2 kN·m on the register steel — because honesty is easiest to see in a comparison. The solid d 40: tau = T·c/J = 2000000·20/251327.4123 = 159.1549 MPa, OVER the shear yield 144.3376 — it FAILS outright. The thin circular tube (r_m 50, t 3): tau = 42.4413 MPa, factor of safety 3.4009 — PASS, on 942.4778 mm² of wall. The box 60 × 60 × 4: tau = 92.4556 MPa — PASS, on 896 mm² of wall. Read the wall-area column alongside the stress column and the moral writes itself: the two thin-walled sections carry the torque the solid cannot, on LESS steel — the ladder\u2019s loafing center, abandoned twice over, pays for both the margin and the weight.' },
    { kind: 'figure', caption: 'The finale bars: solid d 40 at 159.1549 MPa FAILS over the yield line; the tube (42.4413) and the box (92.4556) pass on less steel — the honest comparison.', svg: somNF6() },
    { kind: 'para', text: 'The finale’s wall-area column deserves its last word: 1256.6371 against 942.4778 against 896 mm² — and the tube’s 75 percent and the box’s 71.3 percent of the solid’s area are not incidental savings but the DESIGN SPACE the thin-walled world opens. At equal weight the tube carries more than 1.3 times the solid’s torque capacity per unit stress spent; scale the wall up and the ratios move again — the honest next step is a trade table like seat 4.1’s, run across a wall-thickness sweep. What the comparison establishes for the closing chapter of this book is narrower and better: the ladder’s loafing center is not a curiosity but a budget, and every honest section spends it where the radius is big.' },
    { kind: 'para', text: 'The thin tube’s verdict line carries one more practical star: at 3.4009 the tube’s factor of safety is not merely the best of the three — it is the ONLY one with room for the concentration reads to land in. A K ≈ 1.35 fillet at a tube joint lifts 42.4413 to ≈ 57.3 MPa with FOS ≈ 2.52 still comfortably above unity, while the same read on the box (92.4556 → ≈ 124.8, FOS ≈ 1.16) nearly exhausts the static margin. Margin is a CURRENCY spent at the geometry’s turns, and the tube enters the market rich. The design moral generalizes beyond this comparison: choose the section whose stress maps leaves headroom exactly where the joints must go.' },
    { kind: 'para', text: 'The finale\u2019s honest footnote: the comparison is ELASTIC and STATIC, and each section carries its own riders — the tube and box gain their advantage from closed loops (an open slit in the wall collapses the stiffness by orders of magnitude), the box\u2019s corners need the warping caveat near restrained ends, and the fillet reads apply to every one of them at their joints. What the comparison honestly establishes is narrower and stronger: GIVEN the assumptions, the numbers are these, the margins are these, and the ranking is robust. The shelf\u2019s habit — quote conditions with conclusions — is the whole discipline in one sentence.' },
    { kind: 'example', title: 'The box beam, priced by Bredt end to end', steps: [
      'Split: the four-line Bredt ladder — mean line, membrane area, flow, stress.',
      'Take: mean side = 60 − 2·4 = 52 mm; A_m = 52² = 2704 mm²; mean perimeter s = 208 mm.',
      'Take: q = T/(2·A_m) = 2000000/5408 = 369.8225 N/mm — the circulating loop.',
      'Take: tau = q/t = 369.8225/4 = 92.4556 MPa.',
      'Take: phi = T·L·s/(4·A_m²·t·G) = 2000000·800·208/(4·2704²·4·76923.0769) = 0.0369822485 rad = 2.1189°.',
      'Check: the J-equivalent 4·A_m²·t/s = 562432 mm⁴ reproduces the twist — phi = TL/(G·J_eq) gives the same 0.0369822485.',
      'Check: the margin — 92.4556 against tau_y 144.3376 gives FOS 1.5611; against an allowance of 60 it would FAIL — the wall probe of exercise E10.',
      'Hence: A_m 2704, q 369.8225, tau 92.4556 MPa, phi 2.1189° — one torque, four lines, every number on the pin engine.',
    ], answer: 'The box 60×60×4 at 2 kN·m: q 369.8225 N/mm, tau 92.4556 MPa, phi 2.1189° — Bredt priced end to end, cross-checked by the J-equivalent.' },
    { kind: 'callout', tone: 'exam', title: 'The exam-corner pattern', text: 'This seat\u2019s examination costumes: the square read (tau ≈ T/(c1·a·b²) with corners zero); the rectangle ladder (a/b picks the constants, b dominates); the Bredt ladder (A_m to q to tau to phi, with the A_m mean-line trap flagged every time); the identity proof (Bredt = exact thin limit on the circle, 42.4413 both roads); the concentration ladder (nominal × K ≈, margins re-read); and the three-shaft comparison (FAIL/PASS with the wall-area column). Name the costume, quote the ≈, and never reuse pid³/16 on a noncircle.' },
    { kind: 'callout', tone: 'historical', title: 'Bredt\u2019s memo and Saint-Venant\u2019s ink', text: 'Rudolf Bredt published the thin-tube theorem in 1921, in the proceedings of the German engineers\u2019 society — the aviation age\u2019s fabric-and-wire fuselages and steel-tube frames needed exactly his circulating-flow law, and Harold Batho\u2019s independent statement followed in the American marine literature. The noncircular theory they both leaned on was sixty-six years older: Saint-Venant\u2019s 1855 semi-inverse method, which cracked the square and the rectangle by ASSUMING the warping shape and letting elasticity verify it. One memoir, one memo — the noncircular world\u2019s two parents. No quotes invented; the dates and the debt are the record.' },
    { kind: 'para', text: 'The chapter\u2019s ledger, read whole: seat 4.1 earned the exact formula on the circle\u2019s clean geometry; seat 4.2 turned it into power and design with the both-limits rule; seat 4.3 made the walls share through compatibility; and this seat drew the passport\u2019s borders — warping, chart reads, circulating flows, concentrations — and closed the chapter by pricing what the honesty buys. The witness numbers — 63.6620 and 45.0721 ≈ and 369.8225 and 42.4413 twice and 159.1549 failing — are one chapter\u2019s worth of the shelf\u2019s standing law: every formula quoted with its conditions, every chart read with its ≈, every design with its margins recorded.' },
    { kind: 'para', text: 'The hand-off to chapter 5: the rotating story now rests on earned foundations, and the shelf returns to the bending world it left at the axial close — shear force and bending moment diagrams, the load-shear-moment differential relations, and the singularity functions that make the diagrams drawable in one line. The T-diagram grammar this chapter built (flat between stations, jumps at the stations) is chapter 5\u2019s V-diagram and M-diagram grammar in miniature; the both-limits rule returns as the beam\u2019s stress-deflection pair; and the honest-limits seat\u2019s passport discipline returns the moment shear and bending share a section. The craft compounds — that is what a shelf is for.' },
    { kind: 'quiz', title: 'Seat 4.4 check', items: [
  { q: 'Where does the maximum shear stress live on a SQUARE shaft under torsion?',
    options: ['At the four corners — farthest from the axis', 'At the center, like every section', 'At the MIDDLE of each side; the corners carry ZERO shear', 'Uniformly around the perimeter', 'Along the diagonals only'],
    answer: 2,
    explain: 'The noncircular stress function vanishes where two free surfaces meet at a right angle — so the four corners carry zero, and the maxima hide at the middle of each side (≈ 45.07 MPa on the a 40 witness). Corners-max is the circular intuition smuggled onto a square; center-max belongs to nothing; and uniformity died with the plane-sections assumption.' },
  { q: 'Bredt-Batho\u2019s shear-flow law for a closed thin-walled section reads —',
    options: ['q = T·A_m/2, growing with the enclosed area', 'q = T/(2·A_outer), using the outer footprint area', 'q = T/(2·A_m), with A_m the area enclosed by the MEAN line of the wall', 'q = tau·t only, with no torque connection', 'q = T·t/(2·J)'],
    answer: 2,
    explain: 'The circulating flow is q = T/(2·A_m) — torque divided by TWICE the membrane area, and A_m is the MEAN-LINE area (52² = 2704 for the witness box, NOT the outer 3600). Using the outer area underprices the stress by 25 percent — the single most common Bredt error. The other forms are dimensionally or physically scrambled.' },
  { q: 'For the thin CIRCULAR tube (r_m 50, t 3, T 2 kN·m), Bredt\u2019s q/t road and the exact-thin T·r_m/J road give —',
    options: ['Different answers — Bredt is only approximate for circles', 'The same result only when t exceeds 5 mm', '42.4413 and 39.8 — the J road is always lower', '42.4413 MPa BOTH roads — for the circle, Bredt IS the exact thin limit', 'An indeterminate pair — a third road is needed'],
    answer: 3,
    explain: 'The identity: J_thin = 2pi·r_m³·t = 2356194.4902 mm⁴, and T·r_m/J = 42.4413 MPa — exactly Bredt\u2019s q/t read (q 127.3240/3). For the circle the theorem is not an approximation; it is the exact thin-limit VALUE of the torsion formula. That is why the two roads make the best free answer-check in the thin-walled world.' },
  { q: 'The solid d 40 shaft at T 2 kN·m runs tau 159.1549 MPa. The honest verdict against the register shear yield 144.3376 MPa is —',
    options: ['PASS — the yield is in tension, not shear, so 159 is fine', 'FAIL — but only the corners yield, which is harmless', 'PASS — first yield at the skin is acceptable for static duty', 'Cannot be decided without the factor of safety', 'FAIL — 159.1549 exceeds the shear yield 144.3376; the design needs a larger or thinner-walled section'],
    answer: 4,
    explain: '159.1549 > 144.3376 — the skin yields, and the honest static ledger calls FAIL (FOS 0.9062, below unity). The thin tube at 42.4413 (FOS 3.4009) and the box at 92.4556 carry the same torque safely on LESS steel — the finale\u2019s whole point. Yielding at the skin is not "acceptable"; it is the boundary the allowance discipline exists to avoid.' },
  { q: 'The stepped shaft\u2019s fillet reads K ≈ 1.35 on the d 40 side (tau_nominal 63.6620 MPa). The stress AT the fillet and the honest way to quote it are —',
    options: ['63.6620 MPa exactly — K applies only to bending', '≈ 47.2 MPa — K divides instead of multiplying', 'Exactly 85.9437 — chart constants are exact', '144.3376 MPa — fillets always reach yield', '≈ 85.9437 MPa — nominal × K, quoted with the ≈ because K is a chart read'],
    answer: 4,
    explain: 'The concentration ladder: nominal 63.6620 × K ≈ 1.35 = ≈ 85.9437 MPa, quoted with ≈ because K is a READ of a measured curve (the FOS there drops to ≈ 1.6794). K multiplies, never divides; it applies to torsion (that is why shaft fillets matter); and nothing "always reaches yield" — the margin decides, which is why the read is priced before the design ships.' },
] },
    { kind: 'exercises', title: 'Seat 4.4 exercises', sets: [
  { level: 'L1', questions: [
    { q: 'A square shaft a 30 mm carries T 300 N·m over L 1000 mm (c1 0.208, c2 0.141, G 76923.0769 MPa). Price tau_max and phi, honestly quoted.',
      solution: ['Split: the two chart reads, both with ≈.',
        'Take: tau_max ≈ T/(c1·a·b²) = 300000/(0.208·30·900) = 53.4189 MPa.',
        'Take: phi ≈ T·L/(c2·a⁴·G) = 300000·1000/(0.141·810000·76923.0769) = 0.0341476228 rad (≈ 1.9564°).',
        'Check: the compact forms agree — 4.8077·T/a³ = 53.4189 (same read).',
        'Hence: tau ≈ 53.4189 MPa, phi ≈ 0.0341476228 rad — chart reads, corners zero, ≈ riding along.'],
      answer: 'tau_max ≈ 53.4189 MPa; phi ≈ 0.0341476228 rad — both chart reads, honestly quoted.' },
    { q: 'Explain in two sentences why the corners of a square shaft carry zero shear stress.',
      solution: ['Split: the free-surface argument.',
        'Take: at a corner, TWO perpendicular free surfaces meet; the shear-stress function must vanish on any free surface (no external traction), so it vanishes at the corner from both sides at once.',
        'Hence: corners loaf at zero while the side midpoints work — the warping geometry rearranges the whole ladder away from the circle\u2019s clean distribution.'],
      answer: 'Two free surfaces meet at right angles at each corner, and the stress function must vanish on both — the corners carry zero.' },
    { q: 'Compute the membrane area A_m of the witness box (outer 60 × 60, wall t 4) and say why it is NOT 3600 mm².',
      solution: ['Split: the mean line, then the area.',
        'Take: the mean line sits at 60 − 2·4 = 52 mm per side.',
        'Take: A_m = 52² = 2704 mm².',
        'Check: 3600 is the OUTER footprint — the flow circulates along the wall\u2019s CENTERLINE, so the enclosed area is the mean-line one.',
        'Hence: 2704 mm² — the Bredt trap named and dodged.'],
      answer: 'A_m 2704 mm² (mean side 52) — the flow follows the mean line, not the outer boundary.' },
  ] },
  { level: 'L2', questions: [
    { q: 'A box section outer 80 × 80 with wall t 5 carries T 4 kN·m over L 800 mm. Run the full Bredt ladder.',
      solution: ['Split: mean line, A_m, q, tau, phi.',
        'Take: mean side 70; A_m = 70² = 4900 mm²; s = 280 mm.',
        'Take: q = 4000000/(2·4900) = 408.1633 N/mm.',
        'Take: tau = q/5 = 81.6327 MPa.',
        'Take: phi = 4000000·800·280/(4·4900²·5·76923.0769) = 0.0242565598 rad (≈ 1.3902°).',
        'Check: the J-equivalent 4·A_m²·t/s = 343000 mm⁴ reproduces the twist.',
        'Hence: q 408.1633 N/mm, tau 81.6327 MPa, phi ≈ 0.0242565598 rad — the ladder, four lines.'],
      answer: 'A_m 4900, q 408.1633 N/mm, tau 81.6327 MPa, phi ≈ 0.0242565598 rad.',
      figures: [{ caption: 'The E4 box with its shear-flow loop q 408.1633 N/mm and stress 81.6327 MPa (S1).', svg: somNSvg(560, 190, 'The E4 box section with its circulating shear flow', [somNRect(60, 40, 110, 110, c404.teal, '', 0, 3), somNRect(73, 53, 84, 84, c404.panel, '', 0, 2), somNTxt(115, 100, 'A_m 4900', 11, c404.tealInk, 'middle', '700'), somNTxt(115, 118, 'mean side 70', 10, c404.tealInk), somNArrow(160, 50, 175, 50, c404.amber, 1.8), somNArrow(160, 140, 175, 140, c404.amber, 1.8), somNTxt(200, 52, 'q 408.1633 N/mm circulating', 11, c404.amber, 'start', '700'), somNTxt(200, 74, 'tau = q/5 = 81.6327 MPa', 11.5, c404.ink, 'start', '700'), somNTxt(200, 96, 'phi ≈ 0.0242565598 rad', 11, c404.mid, 'start'), somNTxt(200, 118, 'J-equivalent 343000 mm⁴', 11, c404.mid, 'start'), somNTxt(280, 160, 'the loop closes: torque in, flow around, stress out', 12, c404.ink, 'middle', '700')]) }] },
    { q: 'Verify the identity q = tau·t on the witness box, and say what the identity MEANS physically.',
      solution: ['Split: the numbers, then the meaning.',
        'Take: q 369.8225 N/mm; tau·t = 92.4556·4 = 369.8224 — the identity closes (engine truth to the last decimal).',
        'Take: the meaning — the flow is the stress smeared across the wall thickness: tau per AREA, q per LENGTH; one wall, one loop, two bookkeepings of the same circulating force.',
        'Hence: q = tau·t is the definition of the flow — and it is why thin walls make the constant-flow picture honest.'],
      answer: '92.4556 × 4 = 369.8225 N/mm — the flow is the stress smeared over the wall thickness, one loop, two books.' },
    { q: 'A thin circular tube has r_m 40, t 2.5 and carries T 1 kN·m. Price tau by BOTH roads and confirm the identity.',
      solution: ['Split: Bredt first, then the exact-thin road.',
        'Take: A_m = pi·40² = 5026.5482 mm²; q = 1000000/10053.0965 = 99.4718 N/mm; tau = q/2.5 = 39.7887 MPa.',
        'Take: J_thin = 2pi·40³·2.5 = 1005309.6491 mm⁴; tau = T·r_m/J = 1000000·40/1005309.6491 = 39.7887 MPa.',
        'Check: identical to all five decimals — the circle\u2019s Bredt-exact identity, again.',
        'Hence: 39.7887 MPa both roads — the free answer-check every tube problem offers.'],
      answer: '39.7887 MPa by both roads (J_thin 1005309.6491) — the identity holds.' },
  ] },
  { level: 'L3', questions: [
    { q: 'A rectangle a 40 × b 20 (a/b 2) carries T 600 N·m. Price tau_max and phi with the chart constants (c1 0.246, c2 0.229), and say which dimension dominates.',
      solution: ['Split: the two chart reads.',
        'Take: tau_max ≈ T/(c1·a·b²) = 600000/(0.246·40·400) = 152.4390 MPa.',
        'Take: phi ≈ T·L/(c2·a·b³·G) = 600000·1000/(0.229·40·8000·76923.0769) = 0.1064410480 rad (≈ 6.0973°).',
        'Check: compare the square witness (45.0721 ≈) — the same torque on the half-height rectangle nearly TRIPLES the stress: b enters SQUARED in the stress denominator.',
        'Hence: tau ≈ 152.4390 MPa, phi ≈ 0.1064410480 rad — the thin direction dominates, the leaf-spring warning priced.'],
      answer: 'tau ≈ 152.4390 MPa, phi ≈ 0.1064410480 rad — b dominates (squared in stress, cubed in twist).',
      figures: [{ caption: 'The E7 rectangle 40 × 20 with its mid-side maxima 152.4390 ≈ MPa and corners zero (S2).', svg: somNSvg(560, 190, 'The E7 rectangle section with its stress map', [somNRect(70, 55, 150, 75, c404.teal, '', 0, 3), somNDot(145, 55, c404.red, 4.5), somNDot(145, 130, c404.red, 4.5), somNDot(70, 92, c404.red, 4.5), somNDot(220, 92, c404.red, 4.5), somNTxt(145, 47, '≈ 152.4', 10, c404.red, 'middle', '700'), somNTxt(145, 146, '≈ 152.4', 10, c404.red, 'middle', '700'), somNCirc(70, 55, 6, c404.panel, c404.mid, 1.4), somNCirc(220, 55, 6, c404.panel, c404.mid, 1.4), somNCirc(70, 130, 6, c404.panel, c404.mid, 1.4), somNCirc(220, 130, 6, c404.panel, c404.mid, 1.4), somNTxt(300, 80, 'a/b = 2: c1 0.246, c2 0.229 (≈)', 11.5, c404.ink, 'start'), somNTxt(300, 104, 'corners zero, maxima mid-side', 11.5, c404.red, 'start', '700'), somNTxt(300, 128, 'the thin b controls everything', 11.5, c404.mid, 'start'), somNTxt(280, 170, 'the rectangle priced: 152.4390 ≈ MPa on 600 N·m', 12, c404.ink, 'middle', '700')]) }] },
    { q: 'The fillet ladder: on the witness shaft (tau_nominal 63.6620 MPa), price the fillet stress and the remaining factor of safety (K ≈ 1.35, tau_y 144.3376 MPa).',
      solution: ['Split: nominal, multiplier, margin.',
        'Take: tau_fillet ≈ 1.35·63.6620 = 85.9437 MPa.',
        'Take: FOS ≈ 144.3376/85.9437 = 1.6794439.',
        'Check: the un-notched margin was 2.2672 — the fillet SPENT 0.5878 of margin; the keyway (K ≈ 1.70 → 108.2254) would spend more (FOS ≈ 1.3339).',
        'Hence: tau ≈ 85.9437 MPa, FOS ≈ 1.6794 — the concentration ladder, margins quoted with ≈.'],
      answer: 'tau ≈ 85.9437 MPa, FOS ≈ 1.6794 — the fillet spends the margin; the ≈ rides along.' },
  ] },
  { level: 'L4', questions: [
    { q: 'Prove the identity: derive tau = q/t from the circulating flow and tau = T·r_m/J_thin from the exact thin road, and show both give 42.4413 MPa on the witness tube.',
      solution: ['Split: road one, road two, the meeting.',
        'Take: road one — equilibrium of half the loop gives the flow T = 2·A_m·q (torque = flow × 2 × enclosed area), so q = 2000000/15707.9632 = 127.3240 N/mm and tau = 127.3240/3 = 42.4413 MPa.',
        'Take: road two — the thin-tube polar moment J_thin = Integral(r² dA) ≈ 2pi·r_m³·t = 2356194.4902 mm⁴; tau = T·r_m/J = 2000000·50/2356194.4902 = 42.4413 MPa.',
        'Take: the meeting — algebraically, T·r_m/(2pi·r_m³·t) = T/(2pi·r_m²·t) = T/(2·(pi·r_m²)·t) = T/(2·A_m·t) = q/t: the two roads are the SAME LINE, rewritten.',
        'Hence: 42.4413 MPa both roads — the identity is not luck, it is algebra: Bredt IS the torsion formula in the thin limit.'],
      answer: 'q/t = T/(2·A_m·t) = T·r_m/(2pi·r_m³·t) — one line rewritten; 42.4413 MPa both roads, identity proven.' },
    { q: 'The wall design probe: choose the wall thickness t for the witness box (outer 60 × 60) to hold tau_allow 60 MPa at T 2 kN·m. Solve for t honestly.',
      solution: ['Split: the Bredt stress as a function of t.',
        'Take: tau(t) = T/(2·(60−t)²·t) — the mean side shrinks as the wall grows.',
        'Take: set 60 = 2000000/(2·(60−t)²·t): (60−t)²·t = 16666.6667.',
        'Take: solve numerically (bisection, honestly named) — t = 5.6402 mm (A_m 2954.9904).',
        'Check: tau at t 5.6402 = 2000000/(2·2954.9904·5.6402) = 60.0 exactly — the check closes.',
        'Hence: t_min 5.6402 mm — round UP to 6 mm standard wall (tau drops to ≈ 55.6, inside).'],
      answer: 't_min 5.6402 mm (bisection on (60−t)²·t = 16666.6667) — take the 6 mm standard wall.' },
  ] },
  { level: 'L5', questions: [
    { q: 'The warping essay: what is warping, which sections warp, what restrains it, and what does our theory assume about it?',
      solution: ['Split: definition, scope, restraint, assumption.',
        'Take: definition — noncircular sections rotate AND bulge out of plane (the corners would need unequal travels if the section stayed flat); the out-of-plane displacement field is the warp.',
        'Take: scope — every noncircular section warps; the circle does not (its symmetry keeps the section plane, the gift seat 4.1 spent).',
        'Take: restraint — supports that clamp the section (flanged walls, welds, bearings) resist the bulge and CHANGE the stress and twist near the restraint; free members warp freely.',
        'Take: our assumption — the chart reads and Bredt\u2019s law assume FREE warping (long members, restraints far away); near restrained ends the honest read needs the restrained-warping theory, named here and priced elsewhere.',
        'Hence: warping is the passport entry that separates the circular exact world from the chart-read world — and the ≈ signs are its signature.'],
      answer: 'Warping is the out-of-plane bulge every noncircular twist carries; our reads assume it FREE — restrained ends need the bigger theory.' },
    { q: 'The honesty essay: why do chart reads and Bredt\u2019s law BOTH carry conditions, and how does an engineer quote them without losing the reader?',
      solution: ['Split: the two instruments, their conditions, the quoting habit.',
        'Take: the chart reads (c1, c2, K) are MEASURED curves — good to a few percent for the geometry ranges printed; outside those ranges they are silence, and the ≈ sign is the honest tag.',
        'Take: Bredt\u2019s law is EXACT in the thin limit — its condition is thinness (t small against the section) and closed-ness (the loop unbroken); a thick wall or a slit voids it.',
        'Take: the quoting habit — number, units, then conditions in the same breath: "tau ≈ 85.9437 MPa at the fillet (K ≈ 1.35, our chart read)" — the reader never has to guess what was assumed.',
        'Take: the failure mode the habit prevents — quoting 85.9437 as exact spends margin the read does not own; quoting it as "roughly 86" hides the precision the chart does own.',
        'Hence: conditions ride WITH conclusions — the shelf\u2019s standing law, and this seat\u2019s whole discipline.'],
      answer: 'Chart reads are measured curves (≈, valid in range); Bredt is exact in the thin closed limit — quote each with its conditions in the same breath.' },
  ] },
  { level: 'L6', questions: [
    { q: 'The synthesis: price the three shafts at T 2 kN·m end to end — solid d 40, thin tube r_m 50 t 3, box 60×60×4 — with stress, margin verdict, and wall area; then argue which design wins and WHY the ranking is robust.',
      solution: ['Split: three ladders, one verdict.',
        'Take: solid d 40 — tau = 2000000·20/251327.4123 = 159.1549 MPa > tau_y 144.3376: FAILS (FOS 0.9062), wall area 1256.6371 mm².',
        'Take: thin tube — q = 127.3240, tau = 42.4413 MPa, FOS 3.4008738: PASS, wall area 942.4778 mm².',
        'Take: box 60×60×4 — q 369.8225, tau 92.4556 MPa, FOS 1.5611: PASS, wall area 896 mm².',
        'Take: the ranking — tube first (lowest stress AND lightest-but-one), box second (stiffer in bend, heavier penalty in torsion stress), solid last (heaviest AND failing).',
        'Check: robustness — the ranking does not depend on the ≈ reads (all three priced exactly on circle/box laws); it depends only on the elastic-static assumptions, which the ledger names.',
        'Hence: the tube wins the torsion duty on every column — stress, margin, weight — and the chapter closes with the honest comparison it promised.'],
      answer: 'Solid FAILS (159.1549), tube PASS (42.4413, FOS 3.4009, 942.4778 mm²), box PASS (92.4556, 896 mm²) — the tube wins on every column, and the ranking is exact-law robust.' },
  ] },
] },
  ],
}


export const chapter4: Chapter = {
  number: 4,
  slug: 'torsion-of-circular-shafts',
  title: 'Torsion of Circular Shafts',
  summary:
    'The torsion formula earned from the geometry of a twisted circular shaft; angle of twist and power transmission; statically indeterminate shafts; design of transmission shafts; stress concentrations; and the honest limits — noncircular members and thin-walled hollow shafts named, not hidden.',
  status: 'complete',
  lessons: [lessonSom401, lessonSom402, lessonSom403, lessonSom404],
  plannedLessons: [],
}
