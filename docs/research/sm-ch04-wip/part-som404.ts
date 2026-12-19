import type { Block, Lesson } from '../../../src/data/library/types'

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

