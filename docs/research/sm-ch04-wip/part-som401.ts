import type { Block, Lesson } from '../../../src/data/library/types'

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
  p.push(somKTxt(66, 76, 'T = 800 N·m', 12.5, c401.amber))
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
    p.push(somKTxt(616, y + 14, lab, 12, frac > 1 ? c401.amber : c401.green, 'start', '700'))
  })
  p.push(somKLine(490, 60, 610, 60, c401.sep, 1.4))
  p.push(somKTxt(320, 224, 'the hollow keeps 80.25% of the stiffness at 55.6% of the weight — and pays +24.6% stress', 12, c401.ink))
  return somKSvg(640, 244, 'Hollow versus same-outer-diameter solid cross-sections with the honest trade bars', p.join(''))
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
  p.push(somKLine(116, 80, 320, 80, c401.teal, 3))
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
  p.push(somKTxt(330, 162, 'jump = 800 (the gear\u2019s own torque)', 11.5, c401.red, 'start'))
  p.push(somKTxt(330, 232, 'internal torque is piecewise: it can only change where an external torque sits', 12.5, c401.ink))
  return somKSvg(640, 252, 'The internal torque diagram with the 800 newton-metre jump at the gear station', p.join(''))
}

/* F6 — the yield-margin map: the tau ladder bars vs the tau_y 144.3376 line,
 * FOS 2.2672 annotated. */
const somKF6 = (): string => {
  const p: string[] = []
  const bars: [string, number, string][] = [['ρ5', 15.9155], ['ρ10', 31.8310], ['ρ15', 47.7465], ['ρ20', 63.6620]]
  bars.forEach(([name, v], i) => {
    const x = 110 + i * 90
    const hgt = Math.round(v / 63.662 * 100)
    p.push(somKRect(x, 200 - hgt, 54, hgt, c401.green, '', 0, 3))
    p.push(somKTxt(x + 27, 216, name, 11.5, c401.mid))
    p.push(somKTxt(x + 27, 200 - hgt - 8, String(v), 11, c401.ink, 'middle', '700'))
  })
  const yty = 200 - Math.round(144.3376 / 63.662 * 100)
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
