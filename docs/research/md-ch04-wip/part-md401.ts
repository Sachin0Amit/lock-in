import type { Block, Lesson } from '../../../types'

// seat 4.1 (md401), ENG RUN 57 — machine-design ch.4, lesson 'The Bolt as a Preloaded Spring'.
// Orchestrator direct-write on the banked spec (spec-md401.md) after the swarm wave died empty
// (the degraded-gateway law, eleventh cycle — the direct-write fallback behind every seat, per
// the RUN 50-56 precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat — tiny sentences, home-first analogies, name-and-gloss, warm coach —
// while every formal anchor and every Cengage solution staircase stays (Sol. inline, Now,/So,/
// Hence, ∴ terminal line, no step numbers).
// REGISTER M17 (the bolt as a preloaded spring, all OUR declared numbers):
//   bolt d 12 mm, A_t 84.3 mm2 declared; grade 8.8-style S_p 600 MPa, S_ut 800 MPa,
//   S_y = 0.8*800 = 640 MPa EXACT. E 200000 N/mm2, grip L_b 40 mm.
//   k_b = A_t*E/L_b = 421500 N/mm EXACT; k_m = 4*k_b = 1686000 N/mm EXACT (steel share declared,
//   the 3-6 band named); C = k_b/(k_b+k_m) = 0.2 EXACT.
//   F_i = 0.75*S_p*A_t = 37935 N EXACT (sigma_i 450 MPa EXACT, the reusable-connection rule);
//   the 0.2*S_p PRELOAD FLOOR = 0.2*600*84.3 = 10116 N EXACT (sigma 120 MPa) — OUR shop's
//   discipline. P = 16000 N: bolt share C*P = 3200 N EXACT, members share (1-C)*P = 12800 N
//   EXACT; F_b = F_i + C*P = 41135 N EXACT; F_c = F_i - (1-C)*P = 25135 N EXACT.
//   sigma_b = 487.959668 MPa; n_y = 640/487.959668 = 1.311584.
//   Separation: P_sep = F_i/(1-C) = 47418.75 N EXACT; floor walk P = (37935-10116)/0.8 =
//   34773.75 N EXACT. THE AMPLITUDE LAW: preloaded sigma_a = C*P/A_t = 37.959668 MPa vs
//   unpreloaded P/A_t = 189.798339 MPa — ratio EXACTLY C: preload raises the MEAN, never the
//   AMPLITUDE. Torque rule T = K*F_i*d, K = 0.2 dry nut factor: 91044 N.mm = 91.044 N.m EXACT.
// The real-book map: Shigley ch.8 — 8.4 Joints-Fastener Stiffness, 8.5 Joints-Member Stiffness,
//   8.7 Tension Joints-The External Load, 8.9 Statically Loaded Tension Joint with Preload,
//   8.10 Gasketed Joints, 8.11 Fatigue Loading of Tension Joints (section TITLES only, no
//   numbers reproduced). Bolt Science / UP ME401 / RoyMech the joint-diagram behavior.
// All numbers ride scripts/pin_check_md4.py (81/81 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdM — palette c772, font f772 (seat 4.1 only)
// ------------------------------------------------------------------
const c772 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f772 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdMSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdMTxt = (x: number, y: number, s: string, size = 13, color = c772.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f772 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdMLine = (x1: number, y1: number, x2: number, y2: number, color = c772.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdMCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c772.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdMDot = (x: number, y: number, color = c772.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdMArrow = (x1: number, y1: number, x2: number, y2: number, color = c772.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdMLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdMHalo = (x: number, y: number, s: string, size = 13, color = c772.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f772 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdMPoly = (pts: [number, number][], color = c772.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdMRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c772.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdMPill = (cx: number, cy: number, s: string, size = 11.5, color = c772.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c772.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f772 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdMBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c772.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f772 + '" font-size="11" fill="' + c772.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdMPlate = (x: number, y: number, w: number, h: number, fill = c772.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c772.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the joint diagram: two springs share the load
// ------------------------------------------------------------------
const mdMF1 = (): string => {
  const g: string[] = []
  g.push(mdMTxt(450, 22, 'THE JOINT DIAGRAM — TWO SPRINGS SHARE P, NOT EQUALLY', 11.5, c772.ink))
  g.push(mdMPlate(50, 34, 800, 290, '#f1f4f0'))
  // the preloaded state (left)
  g.push(mdMTxt(235, 60, 'PRELOADED (no outside load)', 11.5, c772.tealInk))
  g.push(mdMRect(200, 80, 24, 120, '#dfe7df', c772.sep, 1.4))
  g.push(mdMRect(246, 80, 24, 120, '#dfe7df', c772.sep, 1.4))
  g.push(mdMLine(262, 90, 262, 190, c772.teal, 3))
  g.push(mdMZig(262, 90))
  g.push(mdMTxt(262, 215, 'bolt stretched: F_i = 37,935 N', 11, c772.ink))
  g.push(mdMTxt(262, 232, 'members squeezed: F_i = 37,935 N', 11, c772.mid))
  g.push(mdMTxt(262, 258, 'the clamp — the gift you cannot see', 11, c772.amber))
  // the loaded state (right)
  g.push(mdMTxt(655, 60, 'P ARRIVES (16,000 N)', 11.5, c772.tealInk))
  g.push(mdMRect(600, 80, 24, 120, '#dfe7df', c772.sep, 1.4))
  g.push(mdMRect(646, 80, 24, 120, '#dfe7df', c772.sep, 1.4))
  g.push(mdMLine(646, 90, 646, 194, c772.teal, 3))
  g.push(mdMZig(646, 90))
  g.push(mdMArrow(745, 60, 745, 200, c772.red, 3))
  g.push(mdMTxt(745, 54, 'P', 12, c772.red))
  g.push(mdMHalo(655, 215, 'bolt +3,200 N (C*P) → 41,135 N', 11, c772.ink))
  g.push(mdMHalo(655, 232, 'clamp −12,800 N ((1−C)*P) → 25,135 N', 11, c772.ink))
  g.push(mdMHalo(655, 258, 'the bolt barely notices: C = 0.2', 11, c772.amber))
  // the share dial
  g.push(mdMLine(440, 90, 440, 250, c772.sep, 1.2))
  g.push(mdMPill(440, 130, 'C = k_b/(k_b+k_m)', 11))
  g.push(mdMTxt(440, 160, 'soft bolt', 10.5, c772.mid))
  g.push(mdMTxt(440, 176, 'in a', 10.5, c772.mid))
  g.push(mdMTxt(440, 192, 'stiff joint', 10.5, c772.mid))
  g.push(mdMTxt(450, 316, 'the two spring lines share P in the ratio of their stiffnesses — the diagram IS the arithmetic', 11, c772.mid))
  return mdMSvg(900, 330, 'The bolted joint diagram: two springs sharing an external load, the bolt gaining a fifth and the clamp losing four fifths', g.join(''))
}
// the zigzag spring glyph helper (F1/F2 only)
function mdMZig(cx: number, yTop: number): string {
  const seg: string[] = []
  let y = yTop
  let dir = 1
  for (let i = 0; i < 6; i++) {
    seg.push('<line x1="' + cx + '" y1="' + y + '" x2="' + (cx + 9 * dir) + '" y2="' + (y + 8) + '" stroke="#0f766e" stroke-width="2.4" stroke-linecap="round"/>')
    y += 8
    dir = -dir
  }
  return seg.join('')
}

// ------------------------------------------------------------------
// body figure F2 — the stiffness bars
// ------------------------------------------------------------------
const mdMF2 = (): string => {
  const g: string[] = []
  g.push(mdMTxt(450, 22, 'WHO IS STIFF? THE BOLT IS A NOODLE, THE JOINT IS A BRICK', 11.5, c772.ink))
  g.push(mdMPlate(50, 38, 800, 240, '#f1f4f0'))
  // bolt bar: 421500 -> scale 1/421500*180 = 180 px
  g.push(mdMRect(150, 80, 150, 46, '#d8e5d8', c772.teal, 2))
  g.push(mdMHalo(310, 108, 'k_b = 421,500 N/mm', 11.5, c772.ink, 'start'))
  g.push(mdMTxt(150, 148, 'bolt (the noodle)', 11, c772.mid))
  // member bar: 1686000 -> 720 px too wide; scale to 600 px
  g.push(mdMRect(150, 180, 600, 46, '#e7ddd0', c772.amber, 2))
  g.push(mdMHalo(762, 208, 'k_m = 1,686,000 N/mm', 11.5, c772.ink, 'start'))
  g.push(mdMTxt(150, 248, 'members (the brick)', 11, c772.mid))
  g.push(mdMTxt(450, 270, 'same E, same steel — the difference is SHAPE: a thin rod stretches, a fat joint barely squeezes', 11, c772.mid))
  g.push(mdMTxt(450, 292, 'C = k_b/(k_b+k_m) = 421,500/2,107,500 = 0.2 EXACT — one fifth of P rides the bolt', 11, c772.tealInk))
  return mdMSvg(900, 310, 'Stiffness bars: the bolt spring at 421500 newtons per millimetre against the member stack at 1686000', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the F_b/F_c walk under rising P
// ------------------------------------------------------------------
const mdMF3 = (): string => {
  const g: string[] = []
  g.push(mdMTxt(450, 22, 'THE WALK AS P GROWS — BOLT UP A FIFTH, CLAMP DOWN FOUR FIFTHS', 11.5, c772.ink))
  g.push(mdMPlate(50, 38, 800, 292, '#f1f4f0'))
  const steps: [number, string, number, number][] = [
    [130, 'P = 0', 37935, 37935],
    [300, 'P = 8,000', 39535, 31335],
    [470, 'P = 16,000', 41135, 25135],
    [640, 'P = 24,000', 42735, 18935],
  ]
  for (const [x, label, fb, fc] of steps) {
    const hB = fb / 47418.75 * 200
    const hC = fc / 47418.75 * 200
    g.push(mdMRect(x - 16, 280 - hB, 14, hB, '#d8e5d8', c772.teal, 1.6))
    g.push(mdMRect(x + 2, 280 - hC, 14, hC, '#e7ddd0', c772.amber, 1.6))
  }
  g.push(mdMArrow(90, 280, 90, 70, c772.mid, 1.6))
  g.push(mdMTxt(84, 62, 'N', 10.5, c772.mid))
  g.push(mdMPoly([[104, 279], [270, 265], [440, 251], [610, 237]], c772.teal, 2.2))
  g.push(mdMPoly([[104, 279], [270, 289], [440, 299], [610, 309]], c772.amber, 2.2))
  for (const [x, label] of steps) {
    g.push(mdMHalo(x, 296, label, 10.5, c772.ink))
  }
  g.push(mdMHalo(700, 236, 'F_b: 37,935 → 41,135', 10.5, c772.ink, 'start'))
  g.push(mdMHalo(700, 312, 'F_c: 37,935 → 25,135', 10.5, c772.ink, 'start'))
  g.push(mdMLine(660, 80, 660, 280, c772.red, 1.6, '6 4'))
  g.push(mdMHalo(660, 70, 'the clamp hits zero at P_sep = 47,418.75 N', 10.5, c772.red))
  g.push(mdMTxt(450, 322, 'the bolt climbs C*P each step; the clamp falls (1−C)*P — they lean on the same ledger', 11, c772.mid))
  return mdMSvg(900, 336, 'The bolt force rising and clamp force falling as the external load grows, hitting zero at 47418.75 newtons', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the separation cliff
// ------------------------------------------------------------------
const mdMF4 = (): string => {
  const g: string[] = []
  g.push(mdMTxt(450, 22, 'THE CLIFF — CLAMP VS LOAD, AND THE TWO GUARD RAILS', 11.5, c772.ink))
  g.push(mdMPlate(50, 38, 800, 282, '#f1f4f0'))
  g.push(mdMArrow(120, 290, 120, 60, c772.mid, 1.8))
  g.push(mdMArrow(120, 290, 800, 290, c772.mid, 1.8))
  g.push(mdMTxt(96, 70, 'F_c', 11, c772.mid))
  g.push(mdMTxt(806, 300, 'P', 11, c772.mid))
  // clamp line: from 37935 at P=0 to 0 at P_sep=47418.75; x scale: (P/50000)*640+120
  g.push(mdMLine(120, 163, 726, 290, c772.amber, 3))
  g.push(mdMHalo(170, 150, 'F_c = F_i − (1−C)*P', 11, c772.ink, 'start'))
  // floor line
  g.push(mdMLine(120, 246, 800, 246, c772.green, 2, '6 4'))
  g.push(mdMHalo(700, 238, 'the 0.2*S_p floor: 10,116 N', 10.5, c772.ink, 'start'))
  // markers
  const x1 = 120 + (16000 / 50000) * 640
  g.push(mdMDot(x1, 290 - (25135 / 47418.75) * 127, c772.teal, 5))
  g.push(mdMHalo(x1, 306, 'OUR P = 16,000 → clamp 25,135', 10.5, c772.ink))
  const x2 = 120 + (34773.75 / 50000) * 640
  g.push(mdMDot(x2, 246, c772.red, 5))
  g.push(mdMHalo(x2 - 8, 226, 'floor walk 34,773.75 N', 10.5, c772.ink, 'end'))
  const x3 = 120 + (47418.75 / 50000) * 640
  g.push(mdMDot(x3, 290, c772.red, 5))
  g.push(mdMHalo(x3 - 6, 316, 'separation 47,418.75 N', 10.5, c772.red, 'end'))
  g.push(mdMTxt(450, 336, 'between the floor and the cliff sits everything the joint promises — the discipline keeps the distance', 11, c772.mid))
  return mdMSvg(900, 352, 'The clamp load line falling to zero at the separation load with the shop floor line and two marked walk points', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the amplitude comparison
// ------------------------------------------------------------------
const mdMF5 = (): string => {
  const g: string[] = []
  g.push(mdMTxt(450, 22, 'WHY THE WRENCH BUYS FATIGUE LIFE — SAME P, TWO STRESS STORIES', 11.5, c772.ink))
  g.push(mdMPlate(50, 38, 800, 300, '#f1f4f0'))
  // unpreloaded band 0..189.798339
  g.push(mdMRect(120, 90, 560, 40, '#fbeaea', c772.red, 1.6))
  g.push(mdMHalo(130, 82, 'unpreloaded bolt: swings 0 → 189.798339 MPa', 11, c772.ink, 'start'))
  g.push(mdMLine(120, 130, 680, 130, c772.sep, 1))
  // preloaded band 450..487.959668 around mean
  const yMean = 240
  g.push(mdMRect(120, yMean - 14, 560, 28, '#e3f2ef', c772.teal, 1.6))
  g.push(mdMLine(120, yMean, 680, yMean, c772.teal, 2.4))
  g.push(mdMHalo(130, yMean - 22, 'preloaded bolt: mean 487.959668, amplitude 37.959668 MPa', 11, c772.ink, 'start'))
  g.push(mdMHalo(130, yMean + 46, 'the band is FIVE times thinner — and thin bands live long (ch.3\u2019s lines)', 11, c772.tealInk, 'start'))
  g.push(mdMPill(400, 310, 'amplitude ratio = C = 0.2 EXACT', 11))
  g.push(mdMTxt(450, 336, 'preload never touches the amplitude\u2019s NUMERATOR partner — it divides the swing, it does not soften the load', 11, c772.mid))
  return mdMSvg(900, 352, 'Two stress bands: the unpreloaded bolt swinging from zero to 190 megapascals and the preloaded bolt cycling narrowly at 38 around a raised mean', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the tightening discipline ladder
// ------------------------------------------------------------------
const mdMF6 = (): string => {
  const g: string[] = []
  g.push(mdMTxt(450, 22, 'THE TIGHTENING LADDER — FROM FINGER TIGHT TO THE WRENCH\u2019S NUMBER', 11.5, c772.ink))
  g.push(mdMPlate(50, 38, 800, 300, '#f1f4f0'))
  const rows: [number, string, string, string][] = [
    [80, 'finger tight', '≈ 0 — the parts just kiss', '#f3f0e6'],
    [130, 'the 0.2*S_p floor', '10,116 N (σ = 120 MPa) — OUR shop minimum', '#e7ddd0'],
    [180, 'halfway practice', '0.5*S_p would give 25,290 N — off-register here', '#e7e0d2'],
    [230, 'the reusable rule', 'F_i = 0.75*S_p*A_t = 37,935 N (σ = 450 MPa)', '#d8e5d8'],
    [280, 'the yield door', 'S_y = 640 MPa (σ = 540 MPa) — never ship here', '#fbeaea'],
  ]
  for (const [y, name, detail, fill] of rows) {
    g.push(mdMRect(120, y - 16, 560, 36, fill, c772.sep, 1.4, 6))
    g.push(mdMHalo(132, y + 5, name, 11.5, c772.ink, 'start'))
    g.push(mdMTxt(668, y + 5, detail, 10.5, c772.mid, 'end'))
  }
  g.push(mdMPill(400, 306, 'T = K*F_i*d = 0.2*37,935*12 = 91.044 N.m', 11))
  g.push(mdMTxt(450, 336, 'the wrench does not know S_p — it knows torque; the K = 0.2 nut factor is the honest bridge', 11, c772.mid))
  return mdMSvg(900, 352, 'The tightening ladder from finger tight through the shop floor and the reusable rule to the yield door, with the torque pill', g.join(''))
}

export const lessonMd401: Lesson = {
  id: 'md-bolt-preloaded-spring',
  number: '4.1',
  title: 'The Bolt as a Preloaded Spring',
  concepts: ['preload', 'joint diagram', 'bolt stiffness', 'member stiffness', 'load factor', 'clamp force', 'separation', 'gasket'],
  objectives: [
    'Open the chapter\u2019s family album: bolts are the removable joint, and this lesson prices the hidden thing a tightened bolt actually sells — the clamp.',
    'Name the two springs and their rates: bolt k_b = A_t*E/L_b = 421,500 N/mm EXACT, members k_m = 4*k_b = 1,686,000 N/mm EXACT, and read the load factor C = k_b/(k_b+k_m) = 0.2 EXACT off the joint diagram.',
    'Walk the external load P = 16,000 N through the joint: the bolt gains C*P = 3,200 N EXACT to 41,135 N EXACT, the clamp loses (1−C)*P = 12,800 N EXACT to 25,135 N EXACT.',
    'Keep the two guard rails honest: the separation cliff at P_sep = F_i/(1−C) = 47,418.75 N EXACT and OUR 0.2*S_p preload floor of 10,116 N EXACT, with the floor walk priced at 34,773.75 N EXACT.',
    'Claim the fatigue payoff in one line: preload raises the mean (450 → 487.959668 MPa) and divides the amplitude by exactly 1/C — 189.798339 down to 37.959668 MPa.',
    'Bridge wrench to preload with the K = 0.2 nut factor: T = 91.044 N.m EXACT, and know where that bridge sags (the gasket world, the friction scatter).',
  ],
  prerequisites: ['md-miners-rule-cumulative'],
  sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-boltjoint-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the stretched band ==================== */
    { kind: 'heading', text: 'The door held by a stretched rubber band' },
    { kind: 'para', text: 'Here is the strangest bargain in the whole shelf: a bolt\u2019s greatest gift to a machine is not the bolt. It is the invisible squeeze the bolt leaves behind. Chapter 3 taught the bolt itself how to survive — the shelf, the lines, the jar of damage. Chapter 4 turns to the JOINT, and the first lesson is the strangest: to hold two plates together, you first stretch the fastener. On purpose. With a wrench. On purpose.' },
    { kind: 'para', text: 'Try the picture a five-year-old already owns. A door must stay shut in a windstorm, and the latch is a rubber band stretched tight across the gap. Now the wind pushes. Does the band fight the wind? Only a little of the push reaches the band — most of it is spent first UN-stretching the band, letting the door creep toward the frame. While any stretch remains, the door stays shut. The band\u2019s reserve of stretch IS the door\u2019s safety. A bolted joint is exactly this: the bolt is the band, pre-stretched between nut and head; the plates are the door; the external load is the wind. Until the wind eats the whole reserve, the plates stay pressed and the bolt barely works.' },
    { kind: 'para', text: 'Engineers call the pre-stretch PRELOAD — name it now, keep it forever: preload is the tension deliberately built into a bolt at tightening, and the equal-and-opposite squeeze it leaves in the joint is called the CLAMP force. Every number in this lesson prices that invisible squeeze: who carries the outside load when it comes, how much reserve is safe, where the cliff is, and why a wrench turning a nut is really buying fatigue life for the bolt. The lesson\u2019s promise: by the end you can draw the joint diagram — the two-spring picture — and read every bolted-joint number off it like a map.' },
    { kind: 'callout', tone: 'definition', title: 'Preload, clamp, and the joint diagram', text: 'A PRELOADED bolted joint is one tightened so the bolt carries a built-in tension F_i before any external load arrives, leaving an equal clamp pressure between the members. Under an external tensile load P, the bolt force rises to F_b = F_i + C*P and the clamp falls to F_c = F_i − (1−C)*P, where C = k_b/(k_b+k_m) is the load factor — the bolt\u2019s share of P set by the stiffness split. In five-year-old words: the stretched rubber band across the door spends most of the wind\u2019s push just relaxing a little — only a small share of the push ever reaches the band itself, and the door stays shut until the band is fully loose.' },
    { kind: 'terms', items: [
      { term: 'preload (F_i)', def: 'the tension deliberately built into a bolt at tightening — the stretched-rubber-band reserve, set by the wrench before any working load exists.' },
      { term: 'clamp (F_c)', def: 'the equal and opposite squeeze the preload leaves in the members — the invisible force doing the actual holding between the plates.' },
      { term: 'grip (L_b)', def: 'the stacked thickness of clamped material that the bolt\u2019s stretch lives along — shorter grips make stiffer bolts.' },
      { term: 'proof strength (S_p)', def: 'the stress a bolt must survive with no permanent set — the honest ceiling for tightening, 600 MPa on our register.' },
      { term: 'load factor (C)', def: 'the bolt\u2019s share of any external load, C = k_b/(k_b+k_m) — one fifth on our joint; the whole diagram is this one fraction.' },
      { term: 'nut factor (K)', def: 'the fudge constant bundling every friction between wrench and clamp, T = K*F_i*d — 0.2 on dry threads, a wandering band in truth.' },
      { term: 'separation', def: 'the moment the clamp reaches exactly zero and the plates physically open — the cliff at P_sep = F_i/(1−C).' },
      { term: 'gasket joint', def: 'a joint with a soft third spring in series — the famous C-breaker that makes the bolt feel nearly everything.' },
    ] },
    { kind: 'figure', caption: 'The joint diagram — two springs share P: the bolt gains a fifth, the clamp pays four fifths', svg: mdMF1() },
    /* ==================== section 2: the two springs ==================== */
    { kind: 'heading', text: 'The two springs: a noodle against a brick' },
    { kind: 'para', text: 'Why does the wind\u2019s push split unevenly between band and door? Because the two share the load in proportion to their STIFFNESS — how many newtons it takes to move each by one millimetre. This is the same Hooke idea you met in the mechanics shelf: a spring\u2019s rate k is force per displacement, and two springs loaded together divide the force by their rates. The bolt is one spring; the squeezed plates are the other. Everything else in this lesson is bookkeeping between those two rates.' },
    { kind: 'para', text: 'The bolt\u2019s rate is almost insulting in its simplicity. The bolt is a rod of area A_t and length L_b made of steel with modulus E, and a rod\u2019s rate is k = A_t*E/L. OUR register declares the bolt: d = 12 mm with tensile-stress area A_t = 84.3 mm², E = 200,000 N/mm², and the stretch length (the GRIP — the stacked thickness of the clamped plates) L_b = 40 mm. So k_b = A_t*E/L_b = 84.3*200,000/40 = 421,500 N/mm EXACT. Push the bolt with 421,500 newtons and it stretches one millimetre. Feel the units — a rod\u2019s rate grows with area and shrinks with length: fat and short is stiff, thin and long is soft.' },
    { kind: 'para', text: 'The member stack is stiffer by a mile, and the honest reason is SHAPE, not material: it is the same steel at the same modulus, but the compressed volume of plates is fat and squat while the bolt is a skinny rod with a narrow neck at the threads. The honest first-principles method prices the member cone-by-cone (the frustum construction — named here, built carefully in the real method); OUR register declares the teaching simplification openly: k_m = 4*k_b = 1,686,000 N/mm EXACT, steel against steel typically three to six times stiffer than its bolt, and OUR joint sits at four. When you meet a real joint, you price the frustums; when you are learning the diagram, the ratio carries the lesson — and every ratio in the 3-to-6 band tells the same story: the members barely move.' },
    { kind: 'figure', caption: 'The stiffness bars — the bolt is a noodle, the joint is a brick; C reads off the split', svg: mdMF2() },
    { kind: 'derivation', title: 'The share split, derived once honestly', statement: 'Two springs loaded by the same handshake: compatibility (they move together) and equilibrium (the load divides) give C = k_b/(k_b+k_m).', steps: [
      { label: 'compatibility', explanation: 'the bolt and the member stack are squeezed between the same two surfaces, so any further opening moves BOTH by the same displacement: the bolt stretches a little more and the members decompress a little — one shared delta.' },
      { label: 'the two rises', explanation: 'the bolt gains force k_b*delta and the members LOSE force k_m*delta — the clamp relaxes exactly as much as the bolt tightens, because they are the same handshake seen from two sides.' },
      { label: 'equilibrium at the interface', explanation: 'the external load P must equal the clamp\u2019s fall plus the bolt\u2019s rise: P = (k_b + k_m)*delta — the two springs act in parallel against the opening.' },
      { label: 'solve the shared delta', explanation: 'delta = P/(k_b+k_m) — one line of algebra, the joint\u2019s whole secret in one denominator.' },
      { label: 'the bolt\u2019s rise', explanation: 'the bolt\u2019s added force is k_b*delta = k_b*P/(k_b+k_m) — define C = k_b/(k_b+k_m) and the rise is C*P: the bolt\u2019s share of the load.' },
      { label: 'the clamp\u2019s fall', explanation: 'the members\u2019 lost force is k_m*delta = k_m*P/(k_b+k_m) = (1−C)*P — and the conservation identity C + (1−C) = 1 holds by construction, no arithmetic luck.' },
      { label: 'our numbers', explanation: 'C = 421,500/2,107,500 = 0.2 EXACT and (1−C) = 0.8 EXACT: the walk below is this fraction spent four ways.' },
    ], result: 'F_b = F_i + C*P and F_c = F_i − (1−C)*P with C = k_b/(k_b+k_m) — the joint diagram\u2019s entire engine, derived from one shared displacement.' },
    { kind: 'para', text: 'Now the star of the lesson walks on stage. The LOAD FACTOR C is the fraction of any external load that the bolt itself feels: C = k_b/(k_b+k_m). With our rates: C = 421,500/(421,500+1,686,000) = 421,500/2,107,500 = 0.2 EXACT. One fifth of every outside newton reaches the bolt; four fifths are spent relaxing the clamp. And because the whole load must go somewhere, the members\u2019 share is (1−C) = 0.8 EXACT. Notice what the formula says without any arithmetic at all: make the bolt softer (or the joint stiffer) and C shrinks — the bolt sees LESS of the load. This single fraction is the most valuable real estate in bolted-joint design, and the whole lesson is learning to live on it.' },
    { kind: 'callout', tone: 'insight', title: 'Why the soft bolt wins', text: 'The counter-intuitive heart of this lesson: you do NOT want a stiff bolt. A soft bolt in a stiff joint has a small C, so the bolt\u2019s own force barely moves when the machine works — and in fatigue (ch.3\u2019s whole alphabet) what kills bolts is the SWING, not the standing load. The designers\u2019 trick nobody guesses: thin the bolt\u2019s shank, lengthen the grip, add compliance — on purpose — to make the noodle softer. In five-year-old words: the lazy band that barely tightens is the one that never snaps, because the wind spends its whole push un-stretching it.' },
    /* ==================== section 3: the walk ==================== */
    { kind: 'table', caption: 'OUR register at a glance — every number the lesson walks, declared once and used everywhere', head: ['quantity', 'symbol', 'value', 'where it comes from'], rows: [
      ['bolt size and stress area', 'd, A_t', '12 mm, 84.3 mm²', 'declared — our fine-thread M12-class register'],
      ['proof / yield strength', 'S_p, S_y', '600 / 640 MPa', 'grade 8.8-style: S_y = 0.8*800 EXACT'],
      ['modulus and grip', 'E, L_b', '200,000 N/mm², 40 mm', 'steel declared, stacked-plate thickness declared'],
      ['bolt rate', 'k_b', '421,500 N/mm EXACT', 'A_t*E/L_b — the noodle'],
      ['member rate', 'k_m', '1,686,000 N/mm EXACT', '4*k_b declared — the brick, 3-6 band named'],
      ['load factor', 'C', '0.2 EXACT', 'k_b/(k_b+k_m) — the bolt\u2019s fifth'],
      ['preload (reusable rule)', 'F_i', '37,935 N EXACT', '0.75*S_p*A_t at sigma_i 450 MPa'],
      ['shop floor', 'F_floor', '10,116 N EXACT', '0.2*S_p*A_t at sigma 120 MPa'],
      ['external load walked', 'P', '16,000 N', 'declared working pull per bolt'],
      ['loaded bolt force', 'F_b', '41,135 N EXACT', 'F_i + C*P'],
      ['surviving clamp', 'F_c', '25,135 N EXACT', 'F_i − (1−C)*P'],
      ['separation cliff', 'P_sep', '47,418.75 N EXACT', 'F_i/(1−C)'],
    ] },
    { kind: 'heading', text: 'The walk: where 16,000 newtons go' },
    { kind: 'para', text: 'Time to spend real numbers. OUR register declares the external load P = 16,000 N per bolt — a healthy working pull on this M12-class joint. Before P arrives, the tightening has already loaded both springs equally: the bolt is stretched by F_i and the plates squeezed by the same F_i (the two forces are the same handshake seen from two sides — action and reaction). After P arrives, the split is pure C-bookkeeping: the bolt\u2019s share is C*P = 0.2*16,000 = 3,200 N EXACT, and the members\u2019 share is (1−C)*P = 0.8*16,000 = 12,800 N EXACT. Check the conservation: 3,200 + 12,800 = 16,000 — every newton accounted for, no free lunches.' },
    { kind: 'para', text: 'So the bolt\u2019s total force climbs to F_b = F_i + C*P and the clamp sinks to F_c = F_i − (1−C)*P. With F_i still to be declared: the reusable-connection rule sets the preload at three quarters of proof strength, F_i = 0.75*S_p*A_t = 0.75*600*84.3 = 37,935 N EXACT (proof strength S_p = 600 MPa on OUR grade-8.8-style register — the stress a bolt must survive with no permanent set; S_y = 0.8*800 = 640 MPa EXACT is its yield). The walk then lands: F_b = 37,935 + 3,200 = 41,135 N EXACT and F_c = 37,935 − 12,800 = 25,135 N EXACT. Read those two numbers like a doctor: the bolt went up by less than a tenth of its preload, and the clamp — the invisible squeeze doing all the holding — still carries 25,135 N of reserve. The joint barely breathed.' },
    { kind: 'figure', caption: 'The F_b / F_c walk as P grows — the bolt climbs a fifth of each step, the clamp pays four fifths', svg: mdMF3() },
    { kind: 'example', title: 'The walk in one pass — the register, end to end', steps: [
      'Start at the tightening: the wrench leaves F_i = 37,935 N EXACT in the bolt (0.75*600*84.3) and the same 37,935 N of clamp in the members — the diagram\u2019s flat baseline.',
      'Now the machine pulls: P = 16,000 N arrives. Announce the split before computing: the bolt takes C*P = 3,200 N EXACT, the members pay (1−C)*P = 12,800 N EXACT — say the shares first, check the sum second (3,200 + 12,800 = 16,000).',
      'Bolt line: F_b = 37,935 + 3,200 = 41,135 N EXACT — the bolt grew by 8.4 percent of itself; say the percentage aloud, it keeps the intuition honest.',
      'Clamp line: F_c = 37,935 − 12,800 = 25,135 N EXACT — the clamp lost a third of itself; the plates still press hard.',
      'Stresses: the bolt stands at 41,135/84.3 = 487.959668 MPa against yield 640 — margin n_y = 1.311584; the plates\u2019 interface pressure eased proportionally.',
      'Guard rail one: the floor sits at 10,116 N EXACT of clamp; we are at 25,135 — comfortably above, the joint rattles nowhere.',
      'Guard rail two: the cliff sits at 47,418.75 N EXACT of load; we are at 16,000 — less than half way, the joint separates nowhere.',
      'Fatigue: the swing is ±37.959668 MPa around 487.959668 — versus the unpreloaded ±189.798339. The jar (ch.3) spends the swing; the wrench bought a five-fold discount.',
      'Torque receipt: the setting that made all this was T = 91.044 N·m EXACT on dry threads — the shop\u2019s single signed number.',
      'Verdict: the joint works, the bolt survives, the clamp holds, and every claim rides one declared register — the diagram read like a map.',
    ] },
    { kind: 'para', text: 'Translate the forces to stresses, because ch.3\u2019s alphabet lives in MPa. The preload alone stresses the bolt to sigma_i = F_i/A_t = 37,935/84.3 = 450 MPa EXACT — comfortably under proof (600) and under yield (640). With P riding: sigma_b = F_b/A_t = 41,135/84.3 = 487.959668 MPa. The yield margin: n_y = S_y/sigma_b = 640/487.959668 = 1.311584. That margin is the wrench\u2019s report card: tightened to the 0.75 rule, the bolt still holds 1.31 to yield with a full external load aboard. Tighten harder and the report card sours — preload past proof buys almost nothing and risks yielding the bolt during the tightening itself, before the machine ever runs.' },
    /* ==================== section 4: the guard rails ==================== */
    { kind: 'heading', text: 'The cliff and the floor: the two guard rails' },
    { kind: 'para', text: 'Two fences bound everything this lesson promises, and both are worth drawing on your hand. The upper fence is the CLIFF: the clamp falls by (1−C) per newton of load, so it hits exactly zero when P_sep = F_i/(1−C). With our numbers: 37,935/0.8 = 47,418.75 N EXACT. Past that load the plates physically separate — the joint is not weaker, it is GONE: the bolt alone carries everything, the plates knock and fret, and the bolt\u2019s fatigue life collapses (it now swings the FULL load, the 189.798339 MPa story below). A jointed machine past its separation load is a machine wearing a costume of a joint.' },
    { kind: 'para', text: 'The lower fence is the FLOOR, and it is OUR shop\u2019s discipline rather than a law of nature: never ship a joint preloaded below 0.2*S_p*A_t = 0.2*600*84.3 = 10,116 N EXACT (a bolt stress of 120 MPa). Why a floor? Because a nearly-finger-tight bolt rattles: small cyclic loads eat the whole thin reserve, the plates micro-slip, the nut backs off, and corrosion finds the fretting scars. The floor\u2019s arithmetic is the walk in reverse — the clamp touches the floor when P = (F_i − 10,116)/0.8 = 27,819/0.8 = 34,773.75 N EXACT. So on OUR register the working window is honest and wide: a joint preloaded at 37,935 N keeps working loads up to 34,773.75 N before the clamp even TOUCHES the floor, and up to 47,418.75 N before the cliff itself. The discipline buys the whole distance between.' },
    { kind: 'figure', caption: 'The separation cliff and the 0.2*S_p floor — everything the joint promises lives between the fences', svg: mdMF4() },
    { kind: 'example', title: 'The floor walk as a design tool — sizing the working window backwards', steps: [
      'Read the requirement first: the machine\u2019s duty cycle says this bolt may see P = 34,000 N at the worst stop — the design question is whether OUR register survives it.',
      'Ask the clamp question: at P = 34,000 the clamp falls to 37,935 − 0.8*34,000 = 37,935 − 27,200 = 10,735 N — a hair above the 10,116 N floor.',
      'So, the verdict is PASS but by 619 N of clamp — honest arithmetic, uncomfortable margin; the discipline says re-price, not shrug.',
      'Check the cliff too: 34,000 is still under 47,418.75 EXACT — the joint separates nowhere; the floor is the binding fence here.',
      'The fixes, in order of cost: clean the threads (restore K = 0.2 exactly), lengthen the grip (drop C, slow the walk), or step the register up (a fatter A_t raises F_i and the floor together).',
      'Hence the floor walk is a design tool: it turns the shop discipline into a number the drawing can be checked against — the fence that says when a joint is merely legal versus honestly safe.',
      'The lesson the example teaches: the window 34,773.75 to 47,418.75 N EXACT is not trivia — it is the answer to every real question the machine will ask this joint.',
    ] },
    { kind: 'callout', tone: 'warn', title: 'The two classic blunders', text: 'Blunder one: tighten HARDER for safety. Past the 0.75 rule the tightening itself becomes the failure — the bolt yields in the wrench (a stretched-yielded bolt holds a smaller clamp, not a bigger one), and gaskets crush. Blunder two: tighten SOFTER for comfort. Below the floor the joint rattles itself loose — the failure arrives weeks later as a dropped nut, with no memory of the day the load first arrived. The 0.2*S_p floor and the 0.75 ceiling are not bookkeeping; they are the difference between a joint and a costume. In five-year-old words: a rubber band stretched just a little lets the door flap; one stretched until it snaps was never a latch at all.' },
    /* ==================== section 5: the torque bridge ==================== */
    { kind: 'heading', text: 'The wrench\u2019s bridge: torque to preload' },
    { kind: 'para', text: 'Nobody tightens a bolt by declaring a force. The shop tightens with a WRENCH — a torque. The bridge from torque T to preload F_i is the oldest approximation in fastener practice: T = K*F_i*d, where d is the nominal diameter and K is the NUT FACTOR — a fudge constant that bundles every friction in the joint (thread friction, nut-face friction, thread pitch). For dry, as-lubricated-from-the-box steel threads the classic value is K = 0.2. OUR walk: T = 0.2*37,935*12 = 91,044 N·mm = 91.044 N·m EXACT. That is a firm two-hand pull on a standard wrench — and it buys the entire 37,935 N clamp.' },
    { kind: 'para', text: 'Now the honesty paragraph, because the nut factor is the most lied-about number in the shop. K = 0.2 is a BAND, not a point: oil the threads and K can drop toward 0.15 (the same wrench then delivers 30 percent MORE preload — an over-stretched bolt); grit and corrosion push K toward 0.3 (the same wrench UNDER-tightens — a rattling floor-joint). That scatter is why serious joints do not trust torque alone: they measure the bolt\u2019s stretch, or turn the nut by angle past snug, or read the squeeze directly. The lesson\u2019s register prices the honest bridge K = 0.2 and flags the band; the discipline is to know which side of the band your joint lives on before you sign the wrench setting.' },
    { kind: 'figure', caption: 'The tightening ladder — finger tight to the yield door, with the wrench\u2019s number at the reusable rule', svg: mdMF6() },
    { kind: 'derivation', title: 'The torque bridge, read once from the thread ramp', statement: 'T = K*F_i*d bundles three honest contributors: lifting the load up the inclined thread ramp, spinning the nut against its seat friction, and the thread-flank friction — folded into one nut factor.', steps: [
      { label: 'the ramp', explanation: 'a thread is an inclined plane wrapped around a cylinder: advancing the nut one turn lifts the load along the flank against F_i — the ramp\u2019s contribution to torque is roughly F_i times half the pitch, a small share on a fine thread.' },
      { label: 'the collar', explanation: 'the nut\u2019s underside bears on the member with the full preload pressing; turning against that bearing friction costs a torque proportional to F_i times the collar radius times a friction coefficient — usually the LARGEST share.' },
      { label: 'the flanks', explanation: 'the mating thread flanks slide against each other under the preload\u2019s radial squeeze — another F_i-proportional friction torque.' },
      { label: 'the fold', explanation: 'all three terms are proportional to F_i times d times some friction numbers; practice collapses the whole bundle into one K: T = K*F_i*d, with K about 0.2 for dry steel threads.' },
      { label: 'our receipt', explanation: 'T = 0.2*37,935*12 = 91,044 N·mm = 91.044 N·m EXACT — and the honesty: oiled threads sink K toward 0.15, gritted threads lift it toward 0.3, so the same wrench can deliver double or half the intended clamp.' },
    ], result: 'T = K*F_i*d with K the friction bundle — 91.044 N·m EXACT on our register, a bridge whose honesty lives entirely in the K-band.' },
    { kind: 'list', items: [
      'Know the register before touching the wrench: A_t 84.3 mm², S_p 600 MPa, and the rule F_i = 0.75*S_p*A_t = 37,935 N EXACT.',
      'Know the friction state: dry K = 0.2 gives T = 91.044 N·m EXACT; oil or grit moves the band and moves the clamp with it.',
      'Mind the floor: below 0.2*S_p*A_t = 10,116 N EXACT of clamp, the joint rattles — re-tighten, do not ship.',
      'Mind the ceiling: never trade past 0.75*S_p — the tightening itself becomes the failure mode.',
      'Know the fences: floor-touch at 34,773.75 N EXACT, separation at 47,418.75 N EXACT — the working window the discipline buys.',
      'Check the bolt, not the wrench: where life is serious, verify by bolt stretch or turn-of-nut — torque alone is a band, not a fact.',
      'Sign the joint: a bolted joint is a process, not a part — the clamp exists only because someone tightened it correctly on a certain day.',
    ] },
    /* ==================== section 6: the amplitude law ==================== */
    { kind: 'heading', text: 'The payoff: the wrench buys fatigue life' },
    { kind: 'para', text: 'Here is where chapter 3 walks back in and the whole lesson pays its rent. Suppose the same 16,000 N load arrives and leaves, over and over — a machine cycling its working pull. Ask: what does the BOLT\u2019s stress swing through? Without preload, the bolt carries nothing when the load is away and everything when it arrives: the stress swings 0 to P/A_t = 16,000/84.3 = 189.798339 MPa. Amplitude 189.798339 MPa, mean about 95. With preload, the bolt always stands somewhere near F_i, and each cycle only nudges it: the stress swings ±C*P/A_t around the raised mean. The amplitude is C*P/A_t = 0.2*16,000/84.3 = 37.959668 MPa, around a mean of 487.959668 MPa (the F_b line). The ratio tells the whole story: 37.959668/189.798339 = 0.2 EXACTLY C. Preload DIVIDES the fatigue amplitude by 1/C — five-fold on our joint — while raising only the mean.' },
    { kind: 'para', text: 'And ch.3 already taught you which of the two kills: the AMPLITUDE. A raised mean eats margin on the Goodman line, but a smaller amplitude moves the whole operating point down the damage axis. That is the profound bargain of this lesson: the wrench trades a higher standing stress for a five-times-smaller swing, and for a steel bolt the swing is what spends the jar. Preloading is not about holding harder — the clamp is pleasant but the plates could be glued — it is about keeping the bolt\u2019s stress nearly STILL while the machine works. A quiet bolt is an old bolt. Say it again: the tightening torque is a fatigue-life purchase, not just a clamp.' },
    { kind: 'figure', caption: 'Same P, two stress stories — the unpreloaded swing of 189.798339 MPa against the preloaded band of ±37.959668', svg: mdMF5() },
    { kind: 'callout', tone: 'definition', title: 'The amplitude law of the preloaded bolt', text: 'For a bolt preloaded to F_i and carrying a cyclic external load of amplitude P, the bolt-stress amplitude is sigma_a = C*P/A_t and the mean is sigma_m = (F_i + C*P)/A_t; the amplitude ratio against the unpreloaded swing P/A_t is EXACTLY C. Preload raises the mean and never raises the amplitude; the smaller C, the smaller the swing. In five-year-old words: the wind pushes the stretched band only a finger\u2019s width — it pushes the loose band across the whole room. The band that starts stretched lives longest.' },
    /* ==================== section 7: honesty ==================== */
    { kind: 'heading', text: 'The honesty section: where the diagram bends' },
    { kind: 'para', text: 'Every model in this lesson is a cartoon of a real joint, and the honest engineer knows where the ink bends. The stiffness ratio: real members are priced as stacked CONES (frustums) radiating from under the nut and head, and their combined rate depends on grip length, plate count, hole clearance and materials — the declared 4x is the teaching midpoint of a 3-to-6 band. The thread run-out: the bolt\u2019s stretch length is not exactly the grip; part of the stretch sits in the threads and the head, which the careful method adds as extra compliance. The load introduction: if P is applied at the PLATES\u2019 outer faces (a gasket between flanges), the members see the load directly and C rises; if P is introduced INSIDE the grip, some of it bypasses the springs entirely. None of this breaks the diagram — it moves the fences, and the discipline is to know your own joint\u2019s fences before shipping the wrench setting.' },
    { kind: 'para', text: 'The gasket deserves its own honest sentence, because it is the famous C-breaker. A soft gasket between the flanges is a third spring in series with the members — and a SOFT one. The joint\u2019s combined member stiffness collapses toward the gasket\u2019s rate, C climbs toward 1, and suddenly the bolt feels nearly EVERYTHING: the walk steepens, the amplitude protection shrinks, and the separation cliff walks left. That is why gasketed joints live by strict preload discipline (and why ch.3\u2019s fatigue rules matter most exactly there — the bolt\u2019s jar is filling). Soft joints are not banned; they are signed with tighter fences. When the next lesson hands you the rivet — a fastener with NO preload at all — you will read its whole census differently: the rivet never bought any amplitude protection, so its arithmetic must be honest about every mode from the first bolt.' },
    { kind: 'para', text: 'Carry the chapter\u2019s map before the exercises: 4.1 priced the removable joint — the bolt as a stretched spring, the clamp as its product, C as the split, the two fences, the torque bridge, the amplitude law. The next lessons replace the spring with older, blunter fasteners: the rivet counts its three ways to lose (tearing, shear, bearing) and reports an efficiency; the weld melts the parts into one and prices a single throat; the last lesson twists a whole weld group with an off-center load. Every one of them is the same question this lesson asked: when the machine pulls, WHO pays — and how much reserve did the shop leave between the floor and the cliff?' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 4.1', sets: [
      { level: 'L1', questions: [
        { q: 'State the load factor C for a joint where the bolt rate is one fifth of the member rate, and say which spring gets the bigger share of an external load.',
          solution: [
            'Sol. Let k_b be the bolt rate and k_m the member rate with k_m = 5*k_b.',
            'Now, C = k_b/(k_b+k_m) = 1/(1+5) = 1/6.',
            'So, the bolt feels one sixth of P and the members feel five sixths.',
            'Hence the members get the bigger share — the stiff spring deflects less, so it absorbs more of the load while the bolt barely stretches further.',
            '∴ C = 1/6; the members carry 5/6 of the external load.',
          ], answer: 'C = k_b/(k_b+k_m) = 1/6 — the members carry five sixths of the load.' },
        { q: 'OUR bolt: A_t = 84.3 mm², E = 200,000 N/mm², grip 40 mm. Compute k_b and say what the number means physically.',
          solution: [
            'Sol. A rod spring\u2019s rate is k = A_t*E/L_b.',
            'Now, k_b = 84.3*200,000/40 = 421,500 N/mm EXACT.',
            'So, pushing the bolt with 421,500 N stretches it exactly 1 mm.',
            'Hence the number is a stiffness — force per millimetre of stretch — and it grows with area and shrinks with grip length.',
            '∴ k_b = 421,500 N/mm EXACT: one millimetre of stretch costs 421,500 newtons.',
          ], answer: 'k_b = 421,500 N/mm EXACT — the force needed to stretch the gripped bolt one millimetre.' },
        { q: 'What are the two things a tightened bolt leaves behind, and why can you not see either of them?',
          solution: [
            'Sol. The tightening leaves the bolt in tension and the members in compression.',
            'Now, the bolt\u2019s tension is the PRELOAD F_i and the members\u2019 squeeze is the CLAMP.',
            'So, both live inside finished parts — nothing moves, no gauge hangs on the assembly.',
            'Hence preload is invisible by inspection: it must be controlled at tightening time (torque, angle, or stretch) because no later test reads it back.',
            '∴ Preload in the bolt, clamp in the members — equal forces, both invisible, both set by the wrench.',
          ], answer: 'The preload (bolt tension) and the clamp (member squeeze) — internal forces set at tightening, invisible afterwards.' },
      ] },
      { level: 'L2', questions: [
        { q: 'OUR register: S_p = 600 MPa, A_t = 84.3 mm². Compute the reusable-connection preload F_i and the bolt stress it leaves.',
          solution: [
            'Sol. The reusable rule sets F_i = 0.75*S_p*A_t.',
            'Now, F_i = 0.75*600*84.3 = 37,935 N EXACT.',
            'So, the bolt stress is sigma_i = F_i/A_t = 37,935/84.3 = 450 MPa EXACT.',
            'Hence 450 sits under proof 600 and under yield 640 — the tightening is safe and leaves a large working window.',
            '∴ F_i = 37,935 N EXACT at sigma_i = 450 MPa EXACT.',
          ], answer: 'F_i = 37,935 N EXACT, leaving the bolt at 450 MPa — three quarters of proof, under yield.' },
        { q: 'With C = 0.2 and F_i = 37,935 N, an external load P = 16,000 N arrives. Give F_b and F_c and verify conservation.',
          solution: [
            'Sol. The bolt\u2019s share is C*P = 0.2*16,000 = 3,200 N EXACT; the members\u2019 share (1−C)*P = 12,800 N EXACT.',
            'Now, F_b = F_i + C*P = 37,935 + 3,200 = 41,135 N EXACT.',
            'So, F_c = F_i − (1−C)*P = 37,935 − 12,800 = 25,135 N EXACT.',
            'Hence conservation checks: the bolt gained 3,200, the clamp lost 12,800, and 3,200 + 12,800 = 16,000 = P — every newton booked.',
            '∴ F_b = 41,135 N EXACT, F_c = 25,135 N EXACT, ledger balanced.',
          ], answer: 'F_b = 41,135 N EXACT and F_c = 25,135 N EXACT — the split 3,200 + 12,800 sums exactly to P.' },
        { q: 'Compute the tightening torque for OUR register (K = 0.2 dry) and name the band the true K wanders in.',
          solution: [
            'Sol. The nut-factor bridge is T = K*F_i*d.',
            'Now, T = 0.2*37,935*12 = 91,044 N·mm = 91.044 N·m EXACT.',
            'So, a two-hand pull on a normal wrench delivers the whole 37,935 N clamp.',
            'Hence the honesty: oiled threads drive K toward 0.15 (over-stretch) and gritted threads toward 0.3 (rattle) — the bridge is a band, and the shop must know which side it lives on.',
            '∴ T = 91.044 N·m EXACT on K = 0.2, with the K-band named.',
          ], answer: 'T = 91.044 N·m EXACT via T = K*F_i*d, K = 0.2; the true nut factor wanders roughly 0.15-0.3.' },
      ] },
      { level: 'L3', questions: [
        { q: 'OUR joint under P = 16,000 N: convert F_b to stress and price the yield margin n_y against S_y = 640 MPa.',
          solution: [
            'Sol. The loaded bolt force is F_b = 41,135 N on area A_t = 84.3 mm².',
            'Now, sigma_b = 41,135/84.3 = 487.959668 MPa.',
            'So, the margin to yield is n_y = S_y/sigma_b = 640/487.959668 = 1.311584.',
            'Hence the wrench setting (0.75*S_p) leaves a 1.31 margin WITH the full working load aboard — tightening harder would spend margin for nothing.',
            '∴ sigma_b = 487.959668 MPa and n_y = 1.311584.',
          ], answer: 'sigma_b = 487.959668 MPa, n_y = 640/487.959668 = 1.311584.' },
        { q: 'Where is the separation cliff on OUR joint, and what physically changes the instant the clamp reaches zero?',
          solution: [
            'Sol. The clamp hits zero when (1−C)*P eats F_i: P_sep = F_i/(1−C).',
            'Now, P_sep = 37,935/0.8 = 47,418.75 N EXACT.',
            'So, past that load the plates separate — the bolt alone carries everything.',
            'Hence the joint\u2019s arithmetic changes kind: the bolt now swings the FULL load each cycle (the 189.798339 MPa amplitude), and the plates fret and knock — the joint survives in name only.',
            '∴ The cliff sits at P_sep = 47,418.75 N EXACT; past it the joint is a costume.',
          ], answer: 'P_sep = F_i/(1−C) = 47,418.75 N EXACT — past it the plates separate and the bolt carries everything.' },
        { q: 'OUR shop floor: clamp must never drop below 0.2*S_p*A_t. What external load first touches the floor, and how wide is the working window to the cliff?',
          solution: [
            'Sol. The floor force is 0.2*600*84.3 = 10,116 N EXACT.',
            'Now, the floor is touched when F_i − (1−C)*P = 10,116: P = (37,935 − 10,116)/0.8 = 27,819/0.8 = 34,773.75 N EXACT.',
            'So, the window from floor-touch to separation runs 34,773.75 to 47,418.75 N.',
            'Hence the discipline buys 12,645 N of honest working room between the last comfortable clamp and the cliff — the whole value of the floor rule.',
            '∴ Floor touched at 34,773.75 N EXACT; the window to the cliff is 12,645 N wide.',
          ], answer: 'The clamp touches the 10,116 N floor at P = 34,773.75 N EXACT; 12,645 N of room remains to the cliff.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove the amplitude law: a preloaded bolt\u2019s stress amplitude over the unpreloaded swing is EXACTLY C.',
          solution: [
            'Sol. Unpreloaded, the bolt stress swings from 0 to P/A_t: amplitude P/A_t.',
            'Now, preloaded, the force swings F_i to F_i + C*P: amplitude C*P/A_t.',
            'So, the ratio is (C*P/A_t)/(P/A_t) = C — exactly, with no approximation.',
            'Hence on OUR joint: unpreloaded amplitude 16,000/84.3 = 189.798339 MPa; preloaded 0.2*16,000/84.3 = 37.959668 MPa; ratio 0.2 EXACT.',
            '∴ The amplitude divides by 1/C: preload raises the mean and never raises the swing.',
          ], answer: 'Ratio = (C*P/A_t)/(P/A_t) = C EXACTLY — 37.959668 vs 189.798339 MPa on our register.', figures: [{ caption: 'the read drawn: the unpreloaded swing 0 to 189.798339 MPa against the narrow preloaded band 37.959668 around the raised mean 487.959668 — same P, the amplitude divides by 1/C exactly', svg: mdMS1() }] },
        { q: 'A designer proposes doubling the grip length from 40 to 80 mm and keeping everything else. Walk the effect on k_b, C, and the bolt\u2019s fatigue swing.',
          solution: [
            'Sol. k_b = A_t*E/L_b halves: 421,500 falls to 210,750 N/mm.',
            'Now, with k_m unchanged at 1,686,000, C = 210,750/(210,750+1,686,000) = 0.111111 (one ninth).',
            'So, the bolt\u2019s share of P drops from a fifth to a ninth.',
            'Hence the fatigue amplitude falls by the same factor — the longer noodle is the softer bolt, and softer bolts live longer (the amplitude law with a smaller C).',
            '∴ Longer grip: k_b halves, C drops to 1/9, the swing shrinks — the cheap fatigue upgrade.',
          ], answer: 'k_b = 210,750 N/mm, C = 1/9 — the amplitude falls by the same factor; softer bolts survive longer.' },
        { q: 'Explain, with the joint diagram, why tightening PAST proof strength buys almost nothing and costs real risk.',
          solution: [
            'Sol. Preload past 0.75*S_p pushes sigma_i toward the yield door (640 MPa).',
            'Now, the clamp\u2019s benefit (a larger F_i, a farther cliff) grows only linearly in F_i.',
            'So, the risk grows nonlinearly: yielding during tightening permanently lengthens the bolt, which RELAXES the clamp — the failure mode of the tightening itself.',
            'Hence over-preload can leave LESS clamp than the 0.75 rule while spending margin; the 0.75 ceiling is where the trade stops paying.',
            '∴ The ceiling holds because past it the tightening becomes the failure.',
          ], answer: 'Past 0.75*S_p the risk of yield-during-tightening grows while the clamp\u2019s benefit flattens — the trade stops paying.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A gasket is slipped between OUR flanges. Walk the chain: what happens to member stiffness, C, the bolt\u2019s swing, and the cliff?',
          solution: [
            'Sol. The soft gasket is a third spring in series with the member stack.',
            'Now, series compliance collapses the member rate toward the gasket\u2019s rate — k_m falls hard.',
            'So, C = k_b/(k_b+k_m) climbs toward 1: the bolt feels nearly everything.',
            'Hence the bolt\u2019s fatigue amplitude rises (the protection shrinks toward zero — the jar fills faster), and the cliff walks LEFT (P_sep = F_i/(1−C) shrinks).',
            '∴ Soft gasket: k_m down, C up, swing up, cliff left — the famous C-breaker, managed by preload discipline.',
          ], answer: 'The gasket\u2019s series compliance drops k_m, raises C toward 1, enlarges the bolt\u2019s swing, and pulls the separation cliff left.', figures: [{ caption: 'the checkout drawn: the clamp line falling gently for the steel joint (C = 0.2) and steeply for the gasketed one — series compliance collapses k_m, breaks C toward 1 and walks the separation cliff left', svg: mdMS2() }] },
        { q: 'Two identical joints are built on the same drawings. One is torqued on gritted threads (K = 0.3), one on oiled threads (K = 0.15), same wrench setting. Which fails, and how?',
          solution: [
            'Sol. Torque buys preload through T = K*F_i*d: at fixed T, F_i scales as 1/K.',
            'Now, the oiled bolt (K = 0.15) receives TWICE the nominal preload — it may yield during tightening or crush a gasket.',
            'So, the gritted bolt (K = 0.3) receives HALF the nominal preload — it may sit below the 0.2*S_p floor and rattle loose.',
            'Hence the two failures are opposite: over-stretch versus under-clamp — both born from the same wrench and the ignored K-band.',
            '∴ The K-band is the hazard: same torque, opposite failures; control friction or measure the stretch.',
          ], answer: 'The oiled one over-stretches (K 0.15 doubles F_i); the gritted one under-clamps (K 0.3 halves F_i) — same wrench, opposite failures.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Write the design memo: a new technician must tighten OUR joint correctly. List the five numbers they must know and the one habit they must keep.',
          solution: [
            'Sol. The five numbers: A_t = 84.3 mm² and S_p = 600 MPa (the register), F_i = 0.75*S_p*A_t = 37,935 N EXACT (the setting), the floor 0.2*S_p*A_t = 10,116 N EXACT (the discipline), and the working window 34,773.75 to 47,418.75 N EXACT (the fences).',
            'Now, the habit: know the friction state — the K = 0.2 band is where honesty lives.',
            'So, the memo reads: torque to 91.044 N·m EXACT on clean dry threads, never on unknown friction.',
            'Hence a joint is not a part, it is a PROCESS: the clamp was set by a wrench on a certain day, and only the process keeps it.',
            '∴ Five numbers and one habit — the register, the setting, the floor, the window, and the K-band.',
          ], answer: 'A_t 84.3 / S_p 600 / F_i 37,935 EXACT / floor 10,116 EXACT / window 34,773.75-47,418.75 EXACT, and the habit: respect the K-band.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 4.1', items: [
      { q: 'The load factor C = k_b/(k_b+k_m) tells you exactly one thing. What?',
        options: ['the bolt\u2019s proof strength', 'the fraction of the external load P that the bolt itself feels', 'the tightening torque needed', 'the clamp force at separation', 'the thread pitch allowance'],
        answer: 0,
        explain: 'C is the bolt\u2019s SHARE of any external load: the bolt force rises by C*P and the clamp falls by (1−C)*P. On our joint C = 0.2 — one fifth of P reaches the bolt, four fifths merely relax the clamp. It sets no torque and no strength by itself.' },
      { q: 'OUR bolt under P = 16,000 N with F_i = 37,935 N and C = 0.2: the clamp falls to…',
        options: ['12,800 N EXACT', '41,135 N EXACT', '37,935 N unchanged', '25,135 N EXACT', 'zero — the joint separated'],
        answer: 3,
        explain: 'F_c = F_i − (1−C)*P = 37,935 − 0.8*16,000 = 37,935 − 12,800 = 25,135 N EXACT. The bolt went UP to 41,135 N; the clamp went DOWN to 25,135 N; the split 3,200 + 12,800 books every newton of P.' },
      { q: 'Why does preload extend a bolt\u2019s fatigue life when the machine cycles its load?',
        options: ['because preload cools the threads', 'because tighter bolts carry larger loads', 'because preload removes the yield margin', 'because it raises the mean and divides the amplitude by exactly 1/C', 'because preload stiffens the members'],
        answer: 3,
        explain: 'The preloaded bolt swings only ±C*P/A_t around the raised mean — the amplitude ratio against the unpreloaded swing is EXACTLY C = 0.2 on our joint. Chapter 3\u2019s jar is spent by amplitude; the wrench divides the swing five-fold.' },
      { q: 'OUR shop\u2019s 0.2*S_p preload floor exists because below it…',
        options: ['the bolt yields during tightening', 'the members crush', 'the thin clamp rattles: cyclic loads eat the reserve, the joint slips and loosens', 'the thread pitch opens', 'the nut factor rises above 1'],
        answer: 2,
        explain: 'The floor keeps 0.2*S_p*A_t = 10,116 N EXACT of clamp as the minimum. Below it, small cyclic loads consume the whole thin reserve, plates micro-slip, the nut backs off, and fretting invites corrosion — the failure arrives weeks later as a dropped fastener.' },
      { q: 'A soft gasket is inserted between the flanges. The honest chain of consequences is…',
        options: ['k_m rises, C falls, the bolt relaxes', 'k_m collapses, C climbs toward 1, the bolt\u2019s swing grows and the cliff walks left', 'nothing changes — the gasket only seals', 'the preload doubles automatically', 'the bolt lengthens to match the stack'],
        answer: 1,
        explain: 'The gasket is a soft spring in series with the members: k_m collapses toward the gasket rate, so C = k_b/(k_b+k_m) climbs toward 1 — the bolt feels nearly everything, its fatigue amplitude grows, and P_sep = F_i/(1−C) shrinks. The famous C-breaker, managed by preload discipline.' },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdMS1(): string {
  const g: string[] = []
  g.push(mdMTxt(430, 20, 'THE AMPLITUDE LAW — SAME P, TWO SWINGS', 11.5, c772.ink))
  g.push(mdMPlate(30, 34, 800, 212, '#f1f4f0'))
  g.push(mdMRect(70, 70, 300, 36, '#fbeaea', c772.red, 1.6))
  g.push(mdMHalo(80, 62, 'no preload: 0 → 189.798339 MPa', 11, c772.ink, 'start'))
  g.push(mdMLine(70, 106, 370, 106, c772.sep, 1))
  g.push(mdMRect(70, 160, 60, 36, '#e3f2ef', c772.teal, 1.6))
  g.push(mdMHalo(140, 152, 'preloaded: ±37.959668 around 487.959668', 11, c772.ink, 'start'))
  g.push(mdMLine(70, 196, 370, 196, c772.sep, 1))
  g.push(mdMPill(600, 120, 'ratio = C = 0.2 EXACT', 11))
  g.push(mdMArrow(600, 145, 600, 185, c772.teal, 2))
  g.push(mdMHalo(600, 200, 'the wrench divides the swing', 10.5, c772.tealInk))
  g.push(mdMTxt(430, 236, '5x thinner band — the jar (ch.3) spends amplitude, and the wrench halves nothing but the swing', 10.5, c772.mid))
  return mdMSvg(860, 252, 'Solution figure: the unpreloaded stress band against the narrow preloaded band with the ratio pill', g.join(''))
}
function mdMS2(): string {
  const g: string[] = []
  g.push(mdMTxt(430, 20, 'THE GASKET BREAKS C — THE WALK STEEPENS', 11.5, c772.ink))
  g.push(mdMPlate(30, 34, 800, 220, '#f1f4f0'))
  // steel joint: shallow walk
  g.push(mdMLine(80, 90, 360, 150, c772.teal, 3))
  g.push(mdMHalo(90, 82, 'steel joint: C = 0.2', 11, c772.ink, 'start'))
  // gasket joint: steep walk
  g.push(mdMLine(80, 90, 300, 220, c772.red, 3))
  g.push(mdMHalo(210, 236, 'gasket joint: C → 1, cliff walks left', 11, c772.ink))
  g.push(mdMArrow(80, 230, 80, 60, c772.mid, 1.6))
  g.push(mdMArrow(80, 230, 420, 230, c772.mid, 1.6))
  g.push(mdMTxt(64, 70, 'F_c', 10.5, c772.mid))
  g.push(mdMTxt(430, 244, 'P', 10.5, c772.mid))
  g.push(mdMPill(620, 120, 'series spring: k_m collapses', 11))
  g.push(mdMHalo(620, 150, 'bolt feels nearly everything', 10.5, c772.amber))
  g.push(mdMTxt(430, 276, 'the same F_i buys a smaller window — soft joints are signed with tighter fences', 10.5, c772.mid))
  return mdMSvg(860, 292, 'Solution figure: the clamp line falling steeply for the gasketed joint versus gently for the steel joint', g.join(''))
}

export default lessonMd401
