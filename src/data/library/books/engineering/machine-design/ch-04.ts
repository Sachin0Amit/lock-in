import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Machine Design — chapter 4 "Joints: Bolted, Riveted and Welded" —
 * CLOSED COMPLETE (4 of 4), ENG RUN 57 (2026-12-31, the 07:35 IST fire).
 *
 * AUTHORED IN ENG RUN 57: seats 4.1 'The Bolt as a Preloaded Spring'
 * (md401), 4.2 'Riveted Joints and Their Efficiency' (md402), 4.3 'Fillet
 * and Butt Welds Priced' (md403) and 4.4 'Eccentric Loads on Weld Groups'
 * (md404) — ALL FOUR ORCHESTRATOR DIRECT-WRITTEN on the banked specs
 * (spec-md401..404.md) after the swarm wave died empty (the degraded-gateway
 * law, eleventh cycle; the direct-write fallback behind every seat, the RUN
 * 50-56 precedent) — and BORN ELI5 (amendment 17, 2026-12-28): the
 * docs/project/ELI5_PEDAGOGY.md voice carries every seat (tiny sentences,
 * home-first analogies, name-and-gloss, warm coach), with the formal
 * definition anchors and the Cengage solution staircase kept, and EVERY pin
 * intact. The verify-first ground was banked pre-prose (the pin engine
 * scripts/pin_check_md4.py — 81/81 GREEN, 6 hand-constant slips + 1 key-name
 * slip caught BEFORE any prose) and the bank-first commit pushed (ff044edb)
 * before any prose (the bank-first law). Reference ground
 * (reference-scan-first): SOURCE_LOG keys eng-md-ch4-shigley-ch89 (Shigley's
 * Mechanical Engineering Design — REAL BOOK, ch.8 'Screws, Fasteners, and
 * the Design of Nonpermanent Joints' 8.1-8.15 + ch.9 'Welding, Bonding, and
 * the Design of Permanent Joints' 9.1-9.10 — the EXACT live section register
 * via the Library of Congress ECIP TOC, fetched live 2026-12-31),
 * eng-md-ch4-khurmi-rivets (the Indian pole via the MRCET notes TOC + S.
 * Chand record), eng-md-ch4-boltjoint-web (Bolt Science + UP ME401 +
 * RoyMech), eng-md-ch4-weld-web (the throat band), gate-2026-me-syllabus.
 * THE REGISTERS (ours): M17 the bolt as a preloaded spring (d 12, A_t 84.3
 * declared; S_p 600, S_y 640 EXACT; k_b 421500 EXACT, k_m 1686000 EXACT;
 * C 0.2 EXACT; F_i 37935 EXACT at sigma_i 450; the 0.2*S_p floor 10116
 * EXACT; P 16000 -> F_b 41135 EXACT / F_c 25135 EXACT; sigma_b 487.959668;
 * n_y 1.311584; P_sep 47418.75 EXACT; floor walk 34773.75 EXACT; the
 * amplitude law 37.959668 vs 189.798339, ratio C EXACT; T 91.044 N.m);
 * M18 the riveted census (solid 67200 EXACT; tear 48000 EXACT = 5/7;
 * single shear 5760*pi = 18095.573685, eta 0.269279 — the lap GOVERNING;
 * bearing 28800 EXACT = 3/7; the butt double shear 11520*pi = 36191.147369,
 * eta 0.538559 EXACTLY 2x — the GOVERNING MODE FLIPS to bearing; margin
 * 1.5*d = 24 EXACT); M19 the welds priced by the throat (h 8 -> 0.707*h =
 * 5.656 EXACT, true 5.656854; single fillet 54297.6 EXACT; lap pair
 * 108595.2 EXACT; true-throat pair 108611.601590, gap < 0.02 percent;
 * transverse pair 135744 EXACT; butt 12*100*120 = 144000 EXACT — the parent
 * line; length walk at P 96000: 176.803395 total / 88.401697 per side);
 * M20 the eccentric weld group (L 120, b 100, h 6, throat 4.242 EXACT;
 * A 1018.08 EXACT; P 24000 at e 150: tau' 23.573786; J 888000 EXACT;
 * r_max sqrt(6100) = 78.102497; M 3,600,000 EXACT; tau'' 74.642089;
 * tau_max sqrt(perpendicular) = 78.276209; n 1.226426 SAFE-but-thin;
 * size walk h 10: tau'' 44.785254 / tau' 14.144272 / tau_max 46.965725 /
 * n 2.044044; load walk P_max 29434.230747).
 * Keys seated FREE vs the FRESH LIVE census (1,208 lessons / 856 distinct
 * keys, dumped 2026-12-31T02:15:09.268Z): md401 [0,3,3,2,1], md402
 * [4,1,4,2,3], md403 [1,0,3,0,2], md404 [4,2,1,0,1] — pairwise >= 3
 * (4/4/4/5/4/4), disjoint from the live bank, the md ch.1-3 banks and every
 * carried seated key.
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR OWN
 * from OUR registers; no book figure or example appears here.
 */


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



// seat 4.2 (md402), ENG RUN 57 — machine-design ch.4, lesson 'Riveted Joints and Their Efficiency'.
// Orchestrator direct-write on the banked spec (spec-md402.md) after the swarm wave died empty
// (the degraded-gateway law, eleventh cycle — the direct-write fallback behind every seat, per
// the RUN 50-56 precedent). Born ELI5 (amendment 17): the voice of docs/project/ELI5_PEDAGOGY.md
// carries the whole seat; every formal anchor and the Cengage staircase stay (Sol. inline,
// Now,/So,/Hence, ∴ terminal, no step numbers).
// REGISTER M18 (the riveted joint, all OUR declared numbers):
//   allowables declared: plate sigma_t 120 MPa, rivet tau 90 MPa, bearing sigma_b 180 MPa.
//   LAP strip: t 10 mm, pitch p 56 mm, rivet d 16 mm (driven), one rivet per pitch.
//   solid p*t*sigma_t = 67200 N EXACT; tearing (p-d)*t*sigma_t = 48000 N EXACT (eta 5/7 =
//   0.714286); single shear (pi/4)*d^2*tau = 5760*pi = 18095.573685 N (eta 0.269279);
//   bearing d*t*sigma_b = 28800 N EXACT (eta 3/7 = 0.428571); LAP GOVERNING = shear,
//   eta = 0.269279. BUTT (double strap): double shear 11520*pi = 36191.147369 N
//   (eta 0.538559 = 2x lap EXACT) — the GOVERNING MODE FLIPS to bearing, eta = 3/7 = 0.428571.
//   margin m = 1.5*d = 24 mm EXACT (the edge-distance shop rule).
// The real-book map: Shigley ch.9 — 9.9 Bolted and Riveted Joints Loaded in Shear (section
//   TITLE only, no numbers reproduced); Khurmi & Gupta's riveted-joint chapter structure
//   (rivet heads, lap/butt forms, pitch/margin anatomy, the tearing/shear/bearing census,
//   efficiency) via SOURCE_LOG eng-md-ch4-khurmi-rivets. Study-never-reproduce honored.
// All numbers ride scripts/pin_check_md4.py (81/81 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdN — palette c782, font f782 (seat 4.2 only)
// ------------------------------------------------------------------
const c782 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f782 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdNSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdNTxt = (x: number, y: number, s: string, size = 13, color = c782.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f782 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdNLine = (x1: number, y1: number, x2: number, y2: number, color = c782.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c782.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNDot = (x: number, y: number, color = c782.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdNArrow = (x1: number, y1: number, x2: number, y2: number, color = c782.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdNLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdNHalo = (x: number, y: number, s: string, size = 13, color = c782.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f782 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdNPoly = (pts: [number, number][], color = c782.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c782.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdNPill = (cx: number, cy: number, s: string, size = 11.5, color = c782.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c782.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f782 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdNBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c782.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f782 + '" font-size="11" fill="' + c782.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdNPlate = (x: number, y: number, w: number, h: number, fill = c782.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c782.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the lap joint anatomy
// ------------------------------------------------------------------
const mdNF1 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE LAP JOINT ANATOMY — PITCH, RIVET, MARGIN', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 280, '#f1f4f0'))
  // upper plate
  g.push(mdNRect(120, 90, 560, 55, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(120, 175, 560, 55, '#e7ddd0', c782.sep, 1.6))
  // rivets
  for (const cx of [200, 400, 600]) {
    g.push(mdNCirc(cx, 160, 16, '#c9d6c9', c782.teal, 2.4))
    g.push(mdNCirc(cx, 160, 8, '#eef2ee', c782.teal, 1.4))
    g.push(mdNHalo(cx, 128, 'd = 16', 10.5, c782.ink))
  }
  // pitch dimension
  g.push(mdNArrow(200, 248, 400, 248, c782.teal, 1.8))
  g.push(mdNArrow(400, 248, 200, 248, c782.teal, 1.8))
  g.push(mdNHalo(300, 262, 'pitch p = 56 mm', 11, c782.tealInk))
  // margin dimension
  g.push(mdNArrow(120, 110, 184, 110, c782.amber, 1.8))
  g.push(mdNHalo(152, 100, 'm = 24', 10.5, c782.ink))
  // loads
  g.push(mdNArrow(80, 160, 118, 160, c782.red, 3))
  g.push(mdNArrow(720, 160, 682, 160, c782.red, 3))
  g.push(mdNHalo(760, 164, 'P', 12, c782.red))
  g.push(mdNTxt(450, 306, 't = 10 mm each plate; one rivet per pitch carries the strip\u2019s pull — the repeating cell of every riveted seam', 11, c782.mid))
  return mdNSvg(900, 322, 'The lap joint anatomy with three rivets, the pitch dimension of 56 millimetres and the margin of 24 millimetres', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the three failure modes
// ------------------------------------------------------------------
const mdNF2 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THREE WAYS TO LOSE — TEAR, SHEAR, CRUSH', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 240, '#f1f4f0'))
  // tearing
  g.push(mdNTxt(190, 60, '1. TEARING between holes', 11.5, c782.ink))
  g.push(mdNRect(90, 80, 200, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNCirc(150, 105, 14, '#eef2ee', c782.teal, 2))
  g.push(mdNCirc(250, 105, 14, '#eef2ee', c782.teal, 2))
  g.push(mdNLine(215, 80, 215, 130, c782.red, 3))
  g.push(mdNHalo(215, 145, 'the rip runs hole to hole', 10.5, c782.red))
  // shear
  g.push(mdNTxt(450, 60, '2. SHEAR of the rivet', 11.5, c782.ink))
  g.push(mdNRect(360, 80, 180, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(360, 130, 180, 50, '#e7ddd0', c782.sep, 1.6))
  g.push(mdNCirc(450, 130, 16, '#c9d6c9', c782.teal, 2.4))
  g.push(mdNLine(450, 96, 450, 164, c782.red, 3, '7 4'))
  g.push(mdNHalo(450, 200, 'the plane slides at the seam', 10.5, c782.red))
  // bearing
  g.push(mdNTxt(710, 60, '3. BEARING (crushing)', 11.5, c782.ink))
  g.push(mdNRect(620, 80, 180, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(620, 130, 180, 50, '#e7ddd0', c782.sep, 1.6))
  g.push(mdNCirc(710, 130, 16, '#c9d6c9', c782.teal, 2.4))
  g.push(mdNPoly([[698, 116], [722, 116], [716, 142], [704, 142]], c782.amber, 2.4, '#f6e3cf'))
  g.push(mdNHalo(710, 200, 'the hole stretches oval', 10.5, c782.red))
  g.push(mdNTxt(450, 240, 'the joint is only as strong as its weakest mode — the census is the design', 11, c782.mid))
  g.push(mdNTxt(450, 266, 'whichever of the three capacities is smallest IS the joint\u2019s strength', 11, c782.tealInk))
  return mdNSvg(900, 284, 'The three riveted joint failure modes: plate tearing between holes, rivet shear at the seam and bearing crushing oval', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the efficiency census bars
// ------------------------------------------------------------------
const mdNF3 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE EFFICIENCY CENSUS ON OUR STRIP — THREE BARS, ONE GOVERNS', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 260, '#f1f4f0'))
  const bars: [string, number, string, string][] = [
    ['tearing', 0.714286, '#d8e5d8', '48,000 of 67,200 = 5/7 = 0.714286'],
    ['shear (single)', 0.269279, '#e7ddd0', '18,095.573685 of 67,200 = 0.269279'],
    ['bearing', 0.428571, '#e0dbe8', '28,800 of 67,200 = 3/7 = 0.428571'],
  ]
  let y = 70
  for (const [name, eta, fill, detail] of bars) {
    g.push(mdNRect(190, y, eta * 480, 40, fill, c782.sep, 1.6))
    g.push(mdNHalo(196, y + 25, name, 11.5, c782.ink, 'start'))
    g.push(mdNTxt(660, y + 25, detail, 10.5, c782.mid, 'start'))
    y += 62
  }
  g.push(mdNPoly([[670, 190], [700, 190]], c782.red, 2.5))
  g.push(mdNHalo(706, 194, 'governing', 11, c782.red, 'start'))
  g.push(mdNPill(400, 258, 'lap efficiency eta = 0.269279 — the shear bar is the weakest', 11))
  g.push(mdNTxt(450, 288, 'efficiency = weakest capacity / solid strip — the tax the joint pays the plate', 11, c782.mid))
  return mdNSvg(900, 302, 'Three efficiency bars for the lap joint: tearing 0.714286, shear 0.269279 governing, bearing 0.428571', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the butt joint double strap
// ------------------------------------------------------------------
const mdNF4 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE BUTT JOINT — DOUBLE STRAP, TWO SHEAR PLANES', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 258, '#f1f4f0'))
  // main plates
  g.push(mdNRect(80, 130, 240, 55, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(480, 130, 240, 55, '#dfe7df', c782.sep, 1.6))
  // straps
  g.push(mdNRect(300, 96, 200, 30, '#e0dbe8', c782.sep, 1.6))
  g.push(mdNRect(300, 190, 200, 30, '#e0dbe8', c782.sep, 1.6))
  // rivets through all
  for (const cx of [350, 450]) {
    g.push(mdNLine(cx, 86, cx, 230, c782.teal, 5, ''))
    g.push(mdNCirc(cx, 130, 11, '#c9d6c9', c782.teal, 1.8))
    g.push(mdNCirc(cx, 190, 11, '#c9d6c9', c782.teal, 1.8))
  }
  // shear planes
  g.push(mdNLine(400, 130, 430, 130, c782.red, 2.6, '5 3'))
  g.push(mdNLine(400, 190, 430, 190, c782.red, 2.6, '5 3'))
  g.push(mdNHalo(452, 134, 'plane 1', 10, c782.red, 'start'))
  g.push(mdNHalo(452, 194, 'plane 2', 10, c782.red, 'start'))
  g.push(mdNArrow(52, 158, 78, 158, c782.red, 3))
  g.push(mdNArrow(748, 158, 722, 158, c782.red, 3))
  g.push(mdNTxt(450, 262, 'same rivet d = 16: shear capacity doubles to 11,520*pi = 36,191.147369 N', 11, c782.mid))
  g.push(mdNHalo(450, 288, 'AND THE GOVERNING MODE FLIPS TO BEARING — 3/7 = 0.428571', 11.5, c782.amber))
  return mdNSvg(900, 302, 'The butt joint with double straps showing two shear planes through each rivet and the governing mode flipping to bearing', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the mode-flip walk
// ------------------------------------------------------------------
const mdNF5 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE MODE FLIP — STRENGTHEN ONE MODE, ANOTHER BECOMES THE WEAKEST', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 260, '#f1f4f0'))
  // lap census
  g.push(mdNTxt(240, 62, 'LAP (single shear)', 11.5, c782.tealInk))
  g.push(mdNRect(120, 76, 0.714286 * 140, 30, '#d8e5d8', c782.sep, 1.5))
  g.push(mdNRect(120, 112, 0.269279 * 140, 30, '#e7ddd0', c782.red, 2.2))
  g.push(mdNRect(120, 148, 0.428571 * 140, 30, '#e0dbe8', c782.sep, 1.5))
  g.push(mdNHalo(270, 128, '0.269279 governs', 10.5, c782.red, 'start'))
  // butt census
  g.push(mdNTxt(640, 62, 'BUTT (double shear)', 11.5, c782.tealInk))
  g.push(mdNRect(520, 76, 0.714286 * 140, 30, '#d8e5d8', c782.sep, 1.5))
  g.push(mdNRect(520, 112, 0.538559 * 140, 30, '#d8e5d8', c782.sep, 1.5))
  g.push(mdNRect(520, 148, 0.428571 * 140, 30, '#e0dbe8', c782.red, 2.2))
  g.push(mdNHalo(670, 164, '0.428571 governs — the flip', 10.5, c782.red, 'start'))
  // arrow between
  g.push(mdNArrow(430, 120, 500, 120, c782.amber, 3))
  g.push(mdNHalo(464, 106, 'double the shear', 10.5, c782.amber))
  g.push(mdNTxt(450, 218, 'tearing never moved (5/7), bearing never moved (3/7) — yet the verdict changed', 11, c782.mid))
  g.push(mdNTxt(450, 244, 'design is the art of the BALANCED census: buy capacity where the census is thin', 11, c782.tealInk))
  g.push(mdNTxt(450, 290, 'the honest close: our lap strip reports 27 percent — a real designer would re-balance before signing', 11, c782.mid))
  return mdNSvg(900, 304, 'The mode flip walk: lap census governed by shear at 0.269279, butt census governed by bearing at 0.428571', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the pitch strip repeating cell
// ------------------------------------------------------------------
const mdNF6 = (): string => {
  const g: string[] = []
  g.push(mdNTxt(450, 22, 'THE REPEATING CELL — WHY THE CENSUS TALKS IN PER-PITCH STRIPS', 11.5, c782.ink))
  g.push(mdNPlate(50, 38, 800, 250, '#f1f4f0'))
  // long seam
  g.push(mdNRect(80, 90, 640, 50, '#dfe7df', c782.sep, 1.6))
  g.push(mdNRect(80, 170, 640, 50, '#e7ddd0', c782.sep, 1.6))
  for (let cx = 120; cx <= 680; cx += 56 * 3) {
    const x = Math.min(cx, 672)
    g.push(mdNCirc(x, 160, 14, '#c9d6c9', c782.teal, 2.2))
  }
  // highlight one cell
  g.push(mdNRect(302, 74, 148, 164, 'none', c782.amber, 2.4, 8))
  g.push(mdNHalo(376, 66, 'one cell = one pitch = one rivet', 11, c782.amber))
  g.push(mdNRect(316, 90, 120, 50, 'none', c782.teal, 1.8, 4))
  g.push(mdNHalo(376, 250, 'the solid line: the UNRIVETED strip p*t = 56*10 carries 67,200 N', 11, c782.tealInk))
  g.push(mdNTxt(450, 276, 'a whole seam is N cells in a row — design ONE cell honestly and the seam is designed', 11, c782.mid))
  return mdNSvg(900, 292, 'A long riveted seam with one highlighted pitch cell showing the repeating cell idea of riveted design', g.join(''))
}

export const lessonMd402: Lesson = {
  id: 'md-riveted-joints-efficiency',
  number: '4.2',
  title: 'Riveted Joints and Their Efficiency',
  concepts: ['rivet', 'lap joint', 'butt joint', 'pitch', 'tearing', 'single shear', 'double shear', 'bearing', 'efficiency', 'margin'],
  objectives: [
    'Meet the OLDEST fastener: the rivet never preloads anything — it is a soft filler pin whose whole census (tear, shear, crush) must be honest from the first bolt.',
    'Read the repeating cell: one pitch p = 56 mm of a t = 10 mm plate with one d = 16 mm rivet — design one cell honestly and the whole seam is designed.',
    'Price the solid strip and the three failure capacities on OUR register: solid 67,200 N EXACT, tearing 48,000 N EXACT (5/7), single shear 18,095.573685 N, bearing 28,800 N EXACT (3/7).',
    'Report the lap joint\u2019s efficiency honestly: the shear bar governs at 0.269279 — a 27 percent tax on the plate.',
    'Walk the butt joint\u2019s mode flip: double shear lifts the shear bar to 0.538559 EXACTLY twice, and the governing mode FLIPS to bearing (3/7 = 0.428571).',
    'Keep the shop rules honest: the 1.5*d margin (24 mm EXACT), the pitch levers, and the seal question (caulking named, not reproduced).',
  ],
  prerequisites: ['md-bolt-preloaded-spring'],
  sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-khurmi-rivets', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the soft pin ==================== */
    { kind: 'heading', text: 'A chain of paper loops' },
    { kind: 'para', text: 'Pull two pieces of paper together and try to make the join permanent. Staples work — until you learn their three ways to die. Pull hard enough and one of exactly three things happens: the paper RIPS between the staples, or a staple itself SNAPS, or a staple PUNCHES through the paper like a cookie cutter. Three ways to lose, and the join is exactly as strong as whichever loses first. Now replace paper with steel plate, staples with hot-driven rivets, and you have the oldest load-bearing joint in engineering — the joint that built boilers, bridges, ships and the Eiffel Tower, decades before anyone machined a reliable screw thread.' },
    { kind: 'para', text: 'The rivet\u2019s personality is the opposite of the bolt\u2019s, and the contrast is the lesson\u2019s engine. Last lesson\u2019s bolt was a PRELOADED spring: stretched on purpose, selling an invisible clamp, protecting its own fatigue life by arithmetic. The rivet does NONE of that. It is a soft metal pin slipped red-hot into aligned holes and hammered so its tail flattens into a second head — it fills the hole snugly, it squeezes the plates only by its cooling shrink, and it carries load the honest blunt way: by resisting shear across the seam. No preload, no joint diagram, no load factor C. Its whole story is a CENSUS: three ways to lose, three capacities, and the smallest of them is the truth.' },
    { kind: 'para', text: 'That census has a name of its own — EFFICIENCY — and it is the lesson\u2019s headline number. Efficiency asks: the riveted strip carries X newtons; the SAME strip of unriveted plate would carry Y; how much of the plate\u2019s own strength did the joint keep? A riveted seam is a tax on the plate: every hole removes metal, every rivet adds a shear plane and a bearing patch, and the efficiency reports the bill as a single fraction. Our lap joint will report 0.269279 — twenty-seven percent — and by the end of the lesson you will know exactly which failure mode set that number, why the butt joint\u2019s number is different, and what a designer does about it.' },
    { kind: 'callout', tone: 'definition', title: 'Riveted joint efficiency', text: 'The efficiency of a riveted joint is the ratio of its weakest failure capacity to the strength of the solid (un-riveted) strip it interrupts: eta = min(tearing, shear, bearing) / (p*t*sigma_t). The three capacities: TEARING of the plate along the row of holes, SHEAR of the rivets across the seam plane, and BEARING (crushing) of the plate against the rivet shank. In five-year-old words: a chain of paper loops is only as strong as its weakest loop — and efficiency is the weakest loop\u2019s strength told as a fraction of the uncut paper.' },
    { kind: 'terms', items: [
      { term: 'rivet', def: 'a soft metal fastener with a pre-formed head, set hot and hammered into a second head — the removable-bolt\u2019s permanent blunt ancestor.' },
      { term: 'pitch (p)', def: 'center-to-center distance between rivets in a row — the repeating length of the seam\u2019s cell.' },
      { term: 'margin (m)', def: 'the edge distance from the last rivet\u2019s center to the plate edge — the 1.5*d shop rule keeps the edge from shearing off.' },
      { term: 'lap joint', def: 'the plates overlap and one rivet shears on ONE plane — the simplest form, and the one whose census teaches shear.' },
      { term: 'butt joint (double strap)', def: 'the plates butt and straps bridge them — each rivet shears on TWO planes, doubling the shear capacity.' },
      { term: 'tearing', def: 'plate failure along the row: the metal between holes rips in tension — capacity (p−d)*t*sigma_t per pitch.' },
      { term: 'single shear', def: 'one shearing plane through the rivet at the seam — capacity (pi/4)*d²*tau per rivet.' },
      { term: 'double shear', def: 'two shearing planes (butt with straps) — capacity exactly twice the single-shear value.' },
      { term: 'bearing', def: 'the local crushing of plate against shank — capacity d*t*sigma_b per pitch; the hole stretches oval.' },
      { term: 'efficiency (eta)', def: 'weakest capacity over solid-strip strength — the joint\u2019s tax rate on the plate, reported as one honest fraction.' },
    ] },
    /* ==================== section 2: the repeating cell ==================== */
    { kind: 'heading', text: 'The repeating cell: design one pitch, design the seam' },
    { kind: 'para', text: 'A riveted seam runs for meters — a boiler drum\u2019s circumference, a ship\u2019s hull plate, a bridge girder\u2019s flange. Nobody prices the whole seam at once, and nobody needs to. The seam is a REPEATING CELL stamped over and over: one pitch of length p, one rivet of diameter d, one strip of plate of thickness t. Every cell carries exactly the same pull (the membrane tension of the vessel divided by the number of cells), fails in exactly the same three ways, and reports exactly the same efficiency. Design ONE cell honestly — pick p, d, t so the three capacities are balanced — and the entire seam, however long, is designed. This is the same trick the maths shelf used on repeating decimals: find the unit, price the unit, multiply.' },
    { kind: 'para', text: 'OUR register declares the cell now, once, and every number below rides it. The plate: t = 10 mm thick, allowable tension sigma_t = 120 MPa (our shop\u2019s honest value for the joint\u2019s steel — declared, not copied). The rivet: d = 16 mm driven, allowable shear tau = 90 MPa. The bearing pair: allowable sigma_b = 180 MPa. The pitch: p = 56 mm — one rivet per pitch, the simple chain-lap. And the margin rule: the edge distance m = 1.5*d = 1.5*16 = 24 mm EXACT — too close to the edge and the plate shears a sliver off at the last rivet, a fourth way to lose that the margin rule buys out cheaply.' },
    { kind: 'figure', caption: 'The lap joint anatomy — pitch 56, rivet 16, margin 24: the repeating cell of every riveted seam', svg: mdNF1() },
    { kind: 'para', text: 'Now the solid strip, the denominator of the whole lesson: a 56 mm length of UNRIVETED 10 mm plate at 120 MPa carries p*t*sigma_t = 56*10*120 = 67,200 N EXACT. That is the strength the joint taxes. Hold the number — every capacity below reports against it, and the efficiency is literally a bar chart against this line. The riveted cell must survive the same 67,200 N pull through three different mechanisms, and each mechanism reports its own capacity: the smallest one sets what the cell truly carries.' },
    /* ==================== section 3: the census ==================== */
    { kind: 'heading', text: 'The census: three ways to lose, priced' },
    { kind: 'para', text: 'Mode one: TEARING of the plate between the holes. The holes remove metal, so between two rivets only a (p − d) width of plate carries tension: P_tear = (p − d)*t*sigma_t = (56 − 16)*10*120 = 40*10*120 = 48,000 N EXACT. The efficiency: 48,000/67,200 = 5/7 = 0.714286. Read that fraction with pleasure — our pitch leaves a plate that keeps five sevenths of itself, a clean rational number, because tearing is the PLATE\u2019S own failure and the plate\u2019s arithmetic is simple multiplication. Notice the lever hiding inside the formula: efficiency against tearing improves with a WIDER pitch (more metal between holes) and worsens with bigger holes.' },
    { kind: 'derivation', title: 'Why tearing is priced per pitch — the per-cell trick, derived', statement: 'A long seam carries a uniform membrane pull; slicing it into pitch-length cells turns one big design into one honest cell, and the tearing line falls out of the slice.', steps: [
      { label: 'the uniform seam', explanation: 'a boiler shell or hull plate under internal pressure carries the SAME membrane tension at every station along the seam — no cell is special, which is the license to design one and repeat it.' },
      { label: 'slice at the rivets', explanation: 'cut the seam mentally down the middle of each rivet row: each slice leaves a cell of length p containing one rivet and one share of the pull — the repeating cell of the whole census.' },
      { label: 'the net section', explanation: 'within the cell the tension can only pass through the metal BETWEEN the holes: width p minus one hole diameter d — the net area (p − d)*t.' },
      { label: 'the tear line', explanation: 'capacity = net area times the plate allowable: (p − d)*t*sigma_t — on our cell 40*10*120 = 48,000 N EXACT, the clean plate arithmetic.' },
      { label: 'the fraction', explanation: 'efficiency = 48,000/67,200 = 5/7 = 0.714286 — and because both lines scale linearly with t and sigma_t, the TEARING efficiency depends only on the pitch-to-hole ratio (p−d)/p: a pure geometry fraction.' },
      { label: 'the license edge', explanation: 'the trick holds while every cell is identical — staggered rows and chain patterns break the single-cell fiction and are priced per rupture path; the census habit survives, the one-line shortcut does not.' },
    ], result: 'tearing per pitch = (p − d)*t*sigma_t, with efficiency (p−d)/p of the plate line — the repeating-cell license, spent honestly.' },
    { kind: 'para', text: 'Mode two: SHEAR of the rivet. The pull across the seam tries to slice the rivet like a guillotine through soft cheese, on ONE plane in the lap joint: P_shear = (pi/4)*d²*tau = (pi/4)*256*90 = 5760*pi = 18,095.573685 N. The pi enters because the rivet\u2019s cross-section is a circle, and it never cancels — shear capacities live with pi forever. The efficiency: 18,095.573685/67,200 = 0.269279. That is the census\u2019s thin bar: one rivet of 16 mm per 56 mm pitch simply does not carry much before it slices. The lever: MORE rivets per pitch (a double-riveted seam) or thicker rivets — shear capacity grows with d² and with count.' },
    { kind: 'para', text: 'Mode three: BEARING — the honest plate-crush. The rivet presses against the hole\u2019s wall over a projected rectangle d by t, and the wall crushes: P_bear = d*t*sigma_b = 16*10*180 = 28,800 N EXACT. The efficiency: 28,800/67,200 = 3/7 = 0.428571. Bearing is not a crack or a slice — it is the hole stretching oval, the quiet deformation that shows up as elongated holes and leaking seams long before anything actually breaks. The lever: thicker plate (more crush area) or a bigger allowable — the same sigma_b that boilers respect.' },
    { kind: 'figure', caption: 'The three failure modes — tear between holes, shear at the seam plane, crush the hole oval', svg: mdNF2() },
    { kind: 'table', caption: 'The lap census on OUR cell — one row per mode, one governing verdict', head: ['mode', 'capacity (N)', 'efficiency', 'the lever'], rows: [
      ['solid strip (denominator)', '67,200 EXACT', '1 by definition', 'the uncut plate\u2019s strength'],
      ['tearing between holes', '48,000 EXACT', '5/7 = 0.714286', 'wider pitch, smaller holes'],
      ['single shear of the rivet', '18,095.573685', '0.269279', 'more rivets, thicker rivets'],
      ['bearing of the wall', '28,800 EXACT', '3/7 = 0.428571', 'thicker plate, bigger allowable'],
      ['GOVERNING = shear', '18,095.573685', '0.269279', 'the weakest bar IS the joint'],
    ] },
    { kind: 'para', text: 'The census\u2019s verdict writes itself: the joint is only as strong as its weakest mode, and on our lap cell the SHEAR bar is thinnest. The lap joint\u2019s efficiency is therefore eta = 0.269279 — the cell carries 18,095.573685 N where the solid plate would carry 67,200 N, a 73 percent tax. Is that a bad number? It is an HONEST number, and it is the number our declared cell deserves: one 16 mm rivet per 56 mm of 10 mm plate is a shear-thin design, and the census says so without mercy. A real designer\u2019s next move is not to argue with the number but to rebalance the cell — and the butt joint shows what happens when you pull exactly one lever.' },
    { kind: 'figure', caption: 'The efficiency census bars — tearing 5/7, shear 0.269279 governing, bearing 3/7', svg: mdNF3() },
    /* ==================== section 4: the flip ==================== */
    { kind: 'heading', text: 'The butt joint and the mode flip' },
    { kind: 'para', text: 'The lap joint\u2019s hidden vice is not even in the census: the lap puts the load path OFF-CENTER — the two plates\u2019 lines of pull are separated by the joint\u2019s thickness, so the seam carries a quiet bending with its shear, and the plates lever against each other at the ends. The butt joint fixes the geometry: the plates stay in one plane, and straps (single on the inside for light work, double — one each side — for the honest census below) bridge the gap. The rivets now pass through plate-and-strap-and-plate, and the seam\u2019s shear plane splits in TWO: the rivet must be sliced at both the outer interfaces to fail. Same rivet, same d = 16, same tau = 90 — but the capacity doubles.' },
    { kind: 'para', text: 'The arithmetic is one line and one delight: P_shear(double) = 2*(pi/4)*d²*tau = 11,520*pi = 36,191.147369 N, and the shear efficiency doubles with it: 36,191.147369/67,200 = 0.538559 — EXACTLY twice the lap\u2019s 0.269279, because doubling a capacity doubles its fraction. Now watch the census re-rank itself, because this is the lesson\u2019s signature move. Tearing never moved: still 48,000 EXACT, still 5/7 = 0.714286. Bearing never moved: still 28,800 EXACT, still 3/7 = 0.428571. But shear jumped from LAST place to FIRST-and-a-half — and the weakest bar is now BEARING. The butt joint\u2019s efficiency is eta = 3/7 = 0.428571, set by a mode nobody touched.' },
    { kind: 'figure', caption: 'The butt joint — double straps, two shear planes per rivet, and the governing mode flipped to bearing', svg: mdNF4() },
    { kind: 'callout', tone: 'theorem', title: 'The mode-flip law', text: 'Strengthen one mode of a riveted census and ANOTHER mode becomes the governing one. On our cell: double shear lifts the shear bar from 0.269279 to 0.538559 (EXACTLY 2x) and the governing mode flips from shear to bearing — the butt joint\u2019s eta = 3/7 = 0.428571 is set by the untouched bar. Efficiency is decided by the MINIMUM of the census, so design is the art of BALANCING the census, not maximizing any single mode. In five-year-old words: if you fix the weakest link in a chain, the second-weakest becomes the weakest — keep fixing and checking, or the chain breaks somewhere new and surprising.' },
    { kind: 'para', text: 'The design moral deserves its own paragraph, because it generalizes far past rivets. The census is a MINIMUM of three mechanisms, so the best cell is the BALANCED cell: pitch, rivet size and count chosen so the three bars stand at nearly equal heights — no capacity wasted far above the governing one, no mode left embarrassingly thin. Our teaching cell is deliberately unbalanced (shear-thin at 0.269279 in the lap; bearing-thin at 0.428571 in the butt) so you can SEE the census move; a production cell would walk the levers — widen or narrow the pitch, add a second rivet per pitch, thicken the plate or the straps — until the bars stand level, and then the efficiency is as high as THAT geometry allows. The census is not a test you pass; it is a balance you tune.' },
    { kind: 'figure', caption: 'The mode-flip walk — the same two untouched bars, a doubled third, and a new verdict', svg: mdNF5() },
    { kind: 'example', title: 'The double-riveted lap — the rebalance lever, walked once', steps: [
      'The verdict from the single-riveted lap is eta = 0.269279, governed by shear — the thin bar every rebalance must target.',
      'Lever one, the cheapest: a SECOND rivet per pitch (the double-riveted lap). Shear capacity doubles: 2*5760*pi = 36,191.147369 N.',
      'Re-price the denominator honestly: the pitch is unchanged at 56 mm, so the solid strip stays 67,200 N EXACT — shear rises to 0.538559.',
      'Re-rank the census: tearing 0.714286, shear 0.538559, bearing 0.428571 — bearing now governs; the joint climbs from 0.269279 to 0.428571.',
      'Read the cost side too: the second rivet doubles the bearing patches (2*28,800 = 57,600 against the same denominator — 0.857143, not governing) and tightens the spacing rules.',
      'So the honest summary: one lever moved the tax rate from 73 percent to 57 percent — and the NEXT lever would target bearing (thicker plate), never shear again.',
      'The law of the walk: rebalance aims at the GOVERNING bar, and the census is re-run from scratch after every move — the minimum is a moving target.',
    ] },
    /* ==================== section 5: honesty ==================== */
    { kind: 'heading', text: 'The honesty section: what the census leaves out' },
    { kind: 'para', text: 'The three-mode census is the classical treatment and it is honest — but three honest omissions belong in every engineer\u2019s pocket. First: the census prices a CLEAN strip; real boiler plates lap-seam in patterns (chain, zig-zag, multiple rows) where the pitch you walk past a rivet is not the pitch that governs across a staggered row — the per-row census generalizes, the discipline (price every plausible rupture path) does not change. Second: the rivet\u2019s cooling shrink actually clamps the plates a little — real riveted seams gain friction grip the census politely ignores, which is why riveted seams long outperformed their paper census. Third: the SEAL question — a riveted boiler leaks; the industry\u2019s answer was caulking (hammering the seam edges together) and later seal welding, a practice whose physics the census does not price at all. Name all three; price none of them here; respect that the classical efficiency is a lower bound on an old, clever art.' },
    { kind: 'para', text: 'One honest word about the making, too, because the shop built these joints, because the making is half the art. A rivet arrives as a simple cylinder with one head formed; the setter heats it cherry-red, slips it through aligned holes, and hammers or presses the tail into a second head while the metal is soft. The driving spreads the shank to FILL the hole — the fit is tight by making, not by machining — and as the hot metal cools it shrinks a few thousandths, gripping the plates lightly together. That shrink-grip is the rivet’s only hint of preload, and it is far too small and too uncertain to price: the census treats the rivet as a pure shear pin, which is the honest lower bound and the reason the census has survived a century of real boilers.' },
    { kind: 'para', text: 'The inspection eye finishes the section, because riveted structures still stand — bridges, tanks, the odd boiler survivor — and their exam question is always the census read backwards. Start at the SEAM: rust weeping from a joint is a seal failure, and the seal question rides outside the census. Move to the HOLES: elongated (oval) holes are bearing speaking — the wall has crushed toward its 0.428571 bar. Then the RIVET HEADS: missing or cracked heads unload individual pins and shift the census to their neighbors. Then the PLATE between holes: a hairline tear along a row is tearing arriving at its 5/7 bar. The census’s three rows are also the inspection’s three stations — the same arithmetic, read from the metal’s end instead of the drawing’s.' },
    { kind: 'para', text: 'The margin rule closes the honesty section with its small, practical wisdom: m = 1.5*d = 24 mm EXACT. Too small a margin and the last rivet\u2019s bearing patch tears a sliver off the plate edge — a fourth failure the census above does not list because the rule exists to prevent it. Too large a margin and the plate tip flaps unloaded, wasting metal. The 1.5*d line is the shop\u2019s compromise, carried by every riveted drawing since the boiler age, and it costs one multiplication. Practical rules like this are the census\u2019s quiet siblings: not derived in the lesson, but load-bearing in every real design review.' },
    { kind: 'figure', caption: 'The repeating cell along the seam — design one pitch honestly and the whole seam is designed', svg: mdNF6() },
    { kind: 'list', items: [
      'Declare the cell once: t = 10, p = 56, d = 16, with allowables 120/90/180 — every capacity and every efficiency rides these six numbers.',
      'Price the denominator first: solid strip 67,200 N EXACT — every capacity reports against it.',
      'Run the census in order: tearing 48,000 EXACT (5/7), single shear 18,095.573685 (0.269279), bearing 28,800 EXACT (3/7).',
      'Report the minimum: the lap\u2019s eta = 0.269279, governed by shear — the honest 27 percent tax.',
      'Double the shear honestly: the butt\u2019s two planes give 36,191.147369 (0.538559, EXACTLY 2x) — and watch the verdict flip to bearing, 3/7 = 0.428571.',
      'Rebalance, do not argue: the census is a minimum — walk the pitch, count and thickness levers until the bars stand level.',
      'Respect the margin: 1.5*d = 24 mm EXACT keeps the edge from inventing a fourth way to lose.',
      'Name the omissions: staggered rows, shrink grip, and the seal question ride outside the classical census — lower bound, old art.',
    ] },
    { kind: 'example', title: 'The pitch chosen backwards — a target efficiency, walked to a pitch', steps: [
      'The demand arrives in design language: this seam must keep at least 35 percent of the plate against TEARING — eta_tear >= 0.35.',
      'Recall the derived geometry fraction: eta_tear = (p − d)/p — thickness and allowable cancel, only geometry remains.',
      'Solve once symbolically: (p − 16)/p >= 0.35 gives p − 16 >= 0.35p, so 0.65p >= 16, and p >= 24.6 mm.',
      'Read the trap before trusting it: a pitch of 25 mm on a 16 mm rivet leaves only 9 mm of plate between holes — tearing passes while SHEAR collapses and the 24 mm margin rule fits no rivet row.',
      'So the honest design walks BOTH directions: eta_tear >= 0.35 sets a MINIMUM pitch of 24.6 mm, the census’s other bars set a practical band around it, and the spacing rules fence the window.',
      'On our declared cell (p = 56), eta_tear = 5/7 = 0.714286 — far above the demand; the binding bars are shear and bearing, exactly as the census reported.',
      'The example’s law: a target efficiency is a CONSTRAINT, not a design — the design is the balanced cell that satisfies every bar at once.',
    ] },
    { kind: 'para', text: 'One more honest sentence about the denominator, because the efficiency’s meaning lives there. The solid strip p*t*sigma_t prices the plate that NEVER EXISTED — a seam without holes is not a real alternative, since the plates must be joined somehow. So efficiency is not a statement that riveted design wastes 73 percent; it is a STATEMENT OF ACCOUNT: the holes and pins that make joining possible cost the plate a measured fraction of its strength, and the census reports the invoice. The engineer’s job is not to lament the fraction but to keep it as low as the joining method allows — and to know, when the drawing is signed, exactly which bar set the number.' },
    /* ==================== section 6: the close ==================== */
    { kind: 'heading', text: 'The close: the family so far' },
    { kind: 'para', text: 'Set the two joints side by side and the chapter\u2019s first half reads itself. The bolt (4.1) was a stretched spring selling invisible clamp — its census was a single diagram (who carries P) and its discipline was a window between floor and cliff. The rivet (4.2) is a blunt pin selling nothing invisible — its census is three honest capacities and its discipline is BALANCE: the weakest mode governs, the designer tunes the cell until no mode shames the others. The bolt\u2019s arithmetic protected ITSELF (the amplitude law); the rivet\u2019s arithmetic protects the PLATE (the efficiency tax). Removable versus permanent; spring versus pin; one diagram versus a census.' },
    { kind: 'para', text: 'And the next lesson completes the family\u2019s third answer to the same question. The weld does not fasten two parts at all — it MELTS them into one, so there is no fastener to shear and no hole to tear: the joint IS the parent metal, priced along a single skinny section called the throat. Where the rivet reported an efficiency (a tax on the plate), the weld reports a CAPACITY per millimetre of bead (a salary for the throat). Where the bolt lived between two fences and the rivet balanced three bars, the weld lives on one line: t = 0.707*h. Bring the census habit with you — the eccentric weld group of 4.4 will need every bit of it — and meet the throat honestly.' },
    { kind: 'para', text: 'The last honest paragraph belongs to the pattern atlas, because the census\u2019s single-cell fiction is exactly that — a fiction real seams upgrade. Chain rows stack the rivets in line: every rupture path crosses the same number of holes, and the per-row census reads straight through. Zig-zag rows stagger the pins: a diagonal rupture path crosses holes from both rows but travels a longer metal distance, and the honest census prices EVERY plausible path, not just the straight one. Multiple-row seams add straps and more planes in the butt form, and the same min-of-the-census law ranks them all. The cell is where the lesson lives; the atlas is where the practice grew — and the two agree because the census, unlike the shortcut, never assumed the seam was simple.' },
    { kind: 'callout', tone: 'exam', title: 'The exam frame of the census', text: 'The examination asks this seat three ways, and the census answers all three. Asked for a CAPACITY: compute all three lines and quote the minimum (18,095.573685 N on our lap). Asked for an EFFICIENCY: divide that minimum by the solid strip (0.269279) and name the governing mode. Asked to DESIGN: choose pitch, rivet count and thickness so the bars balance — and show the re-run census proving no mode was left thin. The three-question frame is one discipline: the census is always computed whole, never assumed.' },
    { kind: 'para', text: 'And a closing caution worth its own line, since it is the seat\u2019s most common student slip: the pi in the shear line NEVER cancels against the plate lines — tearing and bearing are rectangles (width times thickness times allowable) while shear is a CIRCLE (pi over four times diameter squared times allowable). Mixing the shapes mixes the census: a rectangular rivet area against a circular one is the classic half-mark error the examiners wait for. Circle for the pin, rectangle for the plate — say it once more and keep it for the weld lesson, where the same discipline returns as throat versus leg.' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 4.2', sets: [
      { level: 'L1', questions: [
        { q: 'Name the three failure modes of a riveted joint and the one line each is priced with.',
          solution: [
            'Sol. The census has three rows, one formula each.',
            'Now, tearing of the plate between holes: (p − d)*t*sigma_t.',
            'So, shear of the rivets: (pi/4)*d²*tau — times the number of shear planes.',
            'Hence bearing of the wall: d*t*sigma_b; the joint\u2019s strength is the MINIMUM of the three.',
            '∴ Tear, shear, bear — three lines, one governing minimum.',
          ], answer: 'Tearing (p−d)*t*sigma_t; shear (pi/4)*d²*tau; bearing d*t*sigma_b — the minimum governs.' },
        { q: 'Define joint efficiency in one sentence and say what the denominator is on OUR cell.',
          solution: [
            'Sol. Efficiency asks how much of the plate\u2019s own strength the joint kept.',
            'Now, eta = weakest capacity / solid strip strength.',
            'So, the denominator is the UNRIVETED strip: p*t*sigma_t.',
            'Hence on our cell: 56*10*120 = 67,200 N EXACT — every capacity reports against this line.',
            '∴ eta = min(tear, shear, bear)/67,200 — the tax rate on the plate.',
          ], answer: 'eta = weakest capacity over solid strip p*t*sigma_t = 67,200 N EXACT on our cell.' },
        { q: 'OUR margin rule: compute m for d = 16 and say what failure the rule prevents.',
          solution: [
            'Sol. The shop rule is m = 1.5*d.',
            'Now, m = 1.5*16 = 24 mm EXACT.',
            'So, the last rivet\u2019s center sits 24 mm from the plate edge.',
            'Hence too little margin lets the edge tear a sliver off at the last rivet — a fourth failure the rule buys out; too much wastes metal.',
            '∴ m = 24 mm EXACT, guarding the edge.',
          ], answer: 'm = 1.5*16 = 24 mm EXACT — it prevents the plate edge shearing a sliver at the last rivet.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the solid strip on OUR cell (p = 56, t = 10, sigma_t = 120) and the tearing capacity; report both efficiencies of tearing.',
          solution: [
            'Sol. Denominator first: p*t*sigma_t = 56*10*120 = 67,200 N EXACT.',
            'Now, tearing: (p − d)*t*sigma_t = (56 − 16)*10*120 = 48,000 N EXACT.',
            'So, eta_tear = 48,000/67,200 = 5/7 = 0.714286.',
            'Hence the plate between holes keeps five sevenths of itself — tearing is the PLATE\u2019S arithmetic, clean and rational.',
            '∴ 67,200 EXACT and 48,000 EXACT; eta_tear = 0.714286.',
          ], answer: 'Solid 67,200 N EXACT; tearing 48,000 N EXACT; efficiency 5/7 = 0.714286.' },
        { q: 'Compute the single-shear capacity of the d = 16 rivet at tau = 90 MPa and the lap\u2019s governing efficiency.',
          solution: [
            'Sol. One shear plane: P = (pi/4)*d²*tau.',
            'Now, P = (pi/4)*256*90 = 5760*pi = 18,095.573685 N.',
            'So, eta_shear = 18,095.573685/67,200 = 0.269279 — the thinnest bar.',
            'Hence the lap\u2019s governing efficiency is 0.269279: one rivet per 56 mm pitch is shear-thin, and the census says so.',
            '∴ 18,095.573685 N; the lap reports eta = 0.269279 governed by shear.',
          ], answer: 'Single shear 5760*pi = 18,095.573685 N; lap efficiency eta = 0.269279, governed by shear.' },
        { q: 'Compute the bearing capacity and its efficiency on OUR cell, and describe what bearing failure looks like on the plate.',
          solution: [
            'Sol. The projected crush area is d by t: P_bear = d*t*sigma_b.',
            'Now, P_bear = 16*10*180 = 28,800 N EXACT; eta_bear = 28,800/67,200 = 3/7 = 0.428571.',
            'So, bearing is not a crack or a slice — the hole wall crushes.',
            'Hence the visible symptom: the round hole stretches OVAL, the quiet deformation that shows as elongated holes and weeping seams long before a fracture.',
            '∴ 28,800 N EXACT, eta = 0.428571; the failure is the oval, not the break.',
          ], answer: 'Bearing 28,800 N EXACT (eta 3/7 = 0.428571) — the failure is the hole stretching oval.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The butt joint (double strap) doubles the shear planes. Compute the new shear capacity and efficiency, and state EXACTLY how they relate to the lap\u2019s.',
          solution: [
            'Sol. Two planes: P = 2*(pi/4)*d²*tau = 11,520*pi.',
            'Now, P = 11,520*pi = 36,191.147369 N.',
            'So, eta_shear = 36,191.147369/67,200 = 0.538559.',
            'Hence 0.538559 is EXACTLY twice 0.269279 — doubling a capacity doubles its fraction against the same denominator.',
            '∴ 36,191.147369 N at eta = 0.538559 = 2x the lap\u2019s shear bar.',
          ], answer: 'Double shear 11,520*pi = 36,191.147369 N; eta = 0.538559 — EXACTLY 2x the lap value.', figures: [{ caption: 'the read drawn: one shear plane on the lap against two on the butt — the bar doubles with the planes (18,095.573685 to 36,191.147369 N), eta 0.269279 to 0.538559, EXACTLY 2x', svg: mdNS1() }] },
        { q: 'After the doubling, which mode governs the BUTT joint, and what is its efficiency? Name the law this demonstrates.',
          solution: [
            'Sol. Re-rank the census: tearing 5/7 = 0.714286; shear 0.538559; bearing 3/7 = 0.428571.',
            'Now, the smallest is bearing — untouched by the doubling.',
            'So, the butt\u2019s efficiency is eta = 3/7 = 0.428571, set by the bar nobody moved.',
            'Hence the MODE-FLIP law: strengthen one mode and another becomes governing — efficiency is a minimum, so design balances the census.',
            '∴ Bearing governs at 0.428571 — the mode flip.',
          ], answer: 'Bearing governs: eta = 3/7 = 0.428571 — the mode-flip law: the minimum re-ranks when one bar is strengthened.', figures: [{ caption: 'the checkout drawn: the same census re-ranked — on the lap shear governs (0.269279), on the butt bearing governs (0.428571); strengthen one mode and another speaks', svg: mdNS2() }] },
        { q: 'A designer widens the pitch from 56 to 64 on the same cell. Walk tearing\u2019s capacity and efficiency, and name the mode that must be re-checked next.',
          solution: [
            'Sol. Tearing: (64 − 16)*10*120 = 48*1200 = 57,600 N.',
            'Now, the denominator grew too: 64*10*120 = 76,800 N.',
            'So, eta_tear = 57,600/76,800 = 3/4 = 0.75 — tearing improved.',
            'Hence the shear bar did NOT grow: 18,095.573685/76,800 = 0.235615 — shear is now even thinner.',
            '∴ Tearing rose to 0.75; the next re-check is shear — widening pitch taxes the pin.',
          ], answer: 'Tearing 57,600 N, eta 0.75; shear falls to 0.235615 — widen pitch and the shear bar governs harder.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Balance the census on paper: what single change lifts OUR lap\u2019s shear bar to match bearing (0.428571), and what does the joint then govern on?',
          solution: [
            'Sol. The shear bar needs to reach 28,800/67,200 = 0.428571 of the unchanged denominator.',
            'Now, shear capacity must rise from 18,095.573685 to 28,800 N — a factor 28,800/18,095.573685.',
            'So, the clean lever is a second rivet per pitch (double-riveted lap): shear capacity doubles to 36,191.147369, eta 0.538559.',
            'Hence the census re-ranks: bearing 0.428571 governs — the same flip the butt joint showed, bought with one extra rivet per cell.',
            '∴ Add the second rivet: shear 0.538559, bearing 0.428571 governs — balanced-by-flip, the census\u2019s honest trade.',
          ], answer: 'A second rivet per pitch doubles shear to 36,191.147369 N (eta 0.538559); bearing then governs at 3/7 = 0.428571.' },
        { q: 'Explain why the lap joint carries a hidden bending the butt joint avoids, and why the census never prices it.',
          solution: [
            'Sol. In the lap, the two plates\u2019 pull lines are separated by the joint thickness — the load path is off-center.',
            'Now, an off-center pull on a seam adds a moment: the plates lever against each other near the joint ends.',
            'So, the seam carries bending PLUS shear; the rivets see a slightly skewed, not purely planar, load.',
            'Hence the classical census prices the planar shear honestly and leaves the secondary bending to geometry fixes (butt joints, straps, staggering) — the reason heavy seams are butted, not lapped.',
            '∴ The lap\u2019s eccentric pull path adds quiet bending; the butt\u2019s in-plane geometry removes it.',
          ], answer: 'The lap\u2019s off-center load path adds a moment at the seam; the butt\u2019s in-plane straps remove it — why heavy seams are butted.' },
        { q: 'Explain, via the census, why a designer would RARELY report the average of the three efficiencies as the joint\u2019s number.',
          solution: [
            'Sol. The joint fails at the FIRST mode to reach its limit — the minimum, not the mean.',
            'Now, an average of 5/7, 0.269279 and 3/7 lands near 0.47 — a number no mode can honor.',
            'So, quoting the average would promise capacity the shear plane cannot deliver.',
            'Hence efficiency is defined as the minimum over the solid strip: honest, conservative, and mode-named.',
            '\u2234 The average is not conservative — it is a fiction; the minimum is the design.',
          ], answer: 'The joint fails at the weakest mode: efficiency is the MINIMUM over the solid strip — the average promises capacity no mode delivers.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A boiler seam must carry 40 kN per pitch cell. Check OUR butt cell (eta 0.428571 of 67,200 EXACT) and, if short, propose the honest smallest fix.',
          solution: [
            'Sol. The butt cell\u2019s governing capacity: 0.428571*67,200 = 28,800 N EXACT (bearing governs).',
            'Now, 28,800 < 40,000 — the cell is short by 11,200 N.',
            'So, the fix must lift the BEARING bar (the governing one): thicken the plate (t up) or raise sigma_b — plate thickness multiplies both bearing AND the denominator.',
            'Hence the honest smallest fix on our cell: add a second rivet per pitch — shear doubles to 0.538559*67,200 = 36,191.147369, still short; so the real fix is t = 14 mm: solid 14*56*120 = 94,080, bearing 16*14*180 = 40,320 EXACT >= 40,000 PASS.',
            '∴ The cell fails at 28,800; the honest fix is plate thickness — bearing governs, so feed the bearing bar.',
          ], answer: 'Butt cell carries 28,800 EXACT < 40,000 — governing is bearing, so thicken the plate (t = 14 gives bearing 40,320 EXACT).', figures: [{ caption: 'the read drawn: one shear plane on the lap against two on the butt — the bar doubles with the planes (18,095.573685 to 36,191.147369 N), eta 0.269279 to 0.538559, EXACTLY 2x', svg: mdNS1() }] },
        { q: 'Write the inspection note: a 90-year-old riveted tank reports elongated (oval) holes at a seam row. Diagnose by the census and rank the follow-ups.',
          solution: [
            'Sol. Oval holes are the BEARING symptom — the wall crushes before anything breaks.',
            'Now, bearing elongation means the row has run near its 0.428571 bar (on our register) under real loads above the design fraction.',
            'So, the follow-ups rank: (1) re-price the census with today\u2019s loads — which bar governs now; (2) inspect for the flip — did corrosion thin the plate and drop bearing further; (3) check the margins and the seal — oval holes weep.',
            'Hence the diagnosis is never "rivets are bad": the census names the governing bar and the corrosion history names why it slipped.',
            '∴ Oval holes = bearing speaking; re-run the census before touching steel.',
          ], answer: 'Oval holes are bearing failure: re-price the census under today\u2019s loads, check corrosion-thinned plate, then the seal.', figures: [{ caption: 'the checkout drawn: the same census re-ranked — on the lap shear governs (0.269279), on the butt bearing governs (0.428571); strengthen one mode and another speaks', svg: mdNS2() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the chapter\u2019s first half in four sentences: the spring, the pin, the census, the balance.',
          solution: [
            'Sol. The spring: 4.1\u2019s bolt sells invisible clamp, priced by the joint diagram — C = 0.2 on our register, the amplitude divided by 1/C.',
            'Now, the pin: 4.2\u2019s rivet sells nothing invisible — it is a blunt shear pin with no preload and no diagram.',
            'So, the census: tear 5/7, shear 0.269279, bear 3/7 on our lap cell — the minimum (shear) IS the joint, eta = 0.269279.',
            'Hence the balance: double the shear and the verdict flips to bearing (3/7) — design is tuning the census\u2019s bars level, never maximizing one.',
            '∴ Spring, pin, census, balance — the removable joint and the permanent pin, one chapter\u2019s two honest answers.',
          ], answer: 'The bolt\u2019s diagram and the rivet\u2019s census: C-split versus min-of-three; the flip teaches balance — the first half of joints in four sentences.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 4.2', items: [
      { q: 'A riveted joint\u2019s strength is decided by…',
        options: ['the average of the three failure capacities', 'the largest of the three capacities', 'the smallest of the three capacities', 'the rivet\u2019s tensile strength', 'the plate\u2019s yield strength alone'],
        answer: 4,
        explain: 'The census is a MINIMUM: tear, shear and bear are three parallel ways to lose, and the joint fails at whichever capacity is smallest. Efficiency reports that minimum against the solid strip — never an average, never a maximum.' },
      { q: 'On OUR lap cell (p 56, t 10, d 16, allowables 120/90/180), the governing mode and efficiency are…',
        options: ['tearing at 0.714286', 'shear at 0.269279', 'bearing at 0.428571', 'shear at 0.538559', 'tearing at 0.269279'],
        answer: 1,
        explain: 'The three bars: tearing 48,000/67,200 = 5/7 = 0.714286; single shear 18,095.573685/67,200 = 0.269279; bearing 28,800/67,200 = 3/7 = 0.428571. The minimum is shear — one rivet per pitch is shear-thin, and the lap reports 0.269279.' },
      { q: 'Switching the lap to a butt joint with double straps does what to the census?',
        options: ['doubles every capacity', 'doubles tearing only', 'changes nothing — the rivet is the same', 'halves the solid strip', 'doubles shear exactly and flips the governing mode to bearing'],
        answer: 4,
        explain: 'Double shear lifts the shear bar to 36,191.147369/67,200 = 0.538559 — EXACTLY twice 0.269279. Tearing and bearing never move, so the weakest bar is now bearing (3/7 = 0.428571): the mode-flip law — strengthen one mode, another governs.' },
      { q: 'The margin rule m = 1.5*d exists to prevent…',
        options: ['the rivet shearing twice', 'the pitch growing too wide', 'the plate edge tearing a sliver at the last rivet', 'the seam leaking', 'the head cracking'],
        answer: 2,
        explain: 'm = 1.5*16 = 24 mm EXACT keeps the last rivet\u2019s bearing patch clear of the plate edge. Too little margin and the edge shears a sliver — a fourth failure mode the rule buys out cheaply; the census never has to list it.' },
      { q: 'A designer reports "our lap efficiency is 73 percent." The census\u2019s honest reading is…',
        options: ['correct — efficiency is the tax the joint pays', 'impossible — efficiency cannot exceed 50 percent', 'the plate is overloaded', 'the efficiency is 27 percent — 73 is the LOSS, not the efficiency', 'the rivets are double-shear'],
        answer: 3,
        explain: 'Our lap reports eta = 0.269279 — the joint KEEPS 27 percent of the plate\u2019s strength and TAXES 73 percent. The designer quoted the tax as the efficiency: the denominator is the solid strip, and the fraction kept is the min of the census.' },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdNS1(): string {
  const g: string[] = []
  g.push(mdNTxt(430, 20, 'DOUBLE SHEAR — ONE RIVET, TWO PLANES, TWICE THE BAR', 11.5, c782.ink))
  g.push(mdNPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdNLine(200, 60, 200, 200, c782.teal, 7, ''))
  g.push(mdNLine(170, 110, 230, 110, c782.red, 2.6, '6 4'))
  g.push(mdNLine(170, 160, 230, 160, c782.red, 2.6, '6 4'))
  g.push(mdNHalo(240, 114, 'plane 1', 11, c782.red, 'start'))
  g.push(mdNHalo(240, 164, 'plane 2', 11, c782.red, 'start'))
  g.push(mdNPill(560, 90, 'lap: 5760*pi = 18,095.573685', 11))
  g.push(mdNPill(560, 140, 'butt: 11520*pi = 36,191.147369', 11))
  g.push(mdNHalo(560, 178, 'the fraction doubles with the capacity', 10.5, c782.tealInk))
  g.push(mdNTxt(430, 232, 'same denominator 67,200 — eta 0.269279 to 0.538559, EXACTLY 2x', 10.5, c782.mid))
  return mdNSvg(860, 248, 'Solution figure: one rivet with two shear planes and the doubled capacity pills', g.join(''))
}
function mdNS2(): string {
  const g: string[] = []
  g.push(mdNTxt(430, 20, 'THE MODE FLIP — RE-RANKING THE CENSUS', 11.5, c782.ink))
  g.push(mdNPlate(30, 34, 800, 210, '#f1f4f0'))
  // lap ranking
  g.push(mdNTxt(150, 56, 'LAP', 11, c782.tealInk))
  g.push(mdNRect(60, 66, 100, 22, '#d8e5d8', c782.sep, 1.4))
  g.push(mdNRect(60, 94, 38, 22, '#e7ddd0', c782.red, 2.2))
  g.push(mdNRect(60, 122, 60, 22, '#e0dbe8', c782.sep, 1.4))
  g.push(mdNHalo(104, 110, 'shear governs', 10, c782.red, 'start'))
  // butt ranking
  g.push(mdNTxt(640, 56, 'BUTT', 11, c782.tealInk))
  g.push(mdNRect(560, 66, 100, 22, '#d8e5d8', c782.sep, 1.4))
  g.push(mdNRect(560, 94, 75, 22, '#d8e5d8', c782.sep, 1.4))
  g.push(mdNRect(560, 122, 60, 22, '#e0dbe8', c782.red, 2.2))
  g.push(mdNHalo(604, 138, 'bearing governs', 10, c782.red, 'start'))
  g.push(mdNArrow(240, 110, 520, 110, c782.amber, 3))
  g.push(mdNHalo(380, 100, 'double the shear', 11, c782.amber))
  g.push(mdNTxt(430, 232, 'the minimum decides — the flip is the lesson: balance the bars, do not worship one', 10.5, c782.mid))
  return mdNSvg(860, 248, 'Solution figure: the lap census governed by shear re-ranked to the butt census governed by bearing', g.join(''))
}



// seat 4.3 (md403), ENG RUN 57 — machine-design ch.4, lesson 'Fillet and Butt Welds Priced'.
// Orchestrator direct-write on the banked spec (spec-md403.md) after the swarm wave died empty
// (the degraded-gateway law, eleventh cycle — the direct-write fallback behind every seat, per
// the RUN 50-56 precedent). Born ELI5 (amendment 17); the Cengage staircase stays (Sol. inline,
// Now,/So,/Hence, ∴ terminal, no step numbers).
// REGISTER M19 (the welds priced by the throat, all OUR declared numbers):
//   h 8 mm leg -> throat t = 0.707*h = 5.656 mm EXACT (the shop pricing line); true throat
//   h/sqrt(2) = 5.656854 mm (the honesty line — 0.707 rounds DOWN, the margin keeps it).
//   allowables declared: weld shear tau_w 96 MPa, weld tension sigma_w 120 MPa.
//   single fillet t*L*tau = 5.656*100*96 = 54297.6 N EXACT; lap pair 2*t*L*tau = 108595.2 N
//   EXACT; true-throat pair = 108611.601590 N (the gap < 0.02 percent); transverse pair
//   2*t*L*sigma = 135744 N EXACT; butt 12*100*120 = 144000 N EXACT (full thickness);
//   length walk at P 96000: total 176.803395 mm, per side 88.401697 mm.
// The real-book map: Shigley ch.9 — 9.2 Butt and Fillet Welds, 9.3-9.5 the weld stress and
//   strength register (section TITLES only, no numbers reproduced); the throat band
//   (t = 0.707*leg for equal-leg 90-degree fillets) via SOURCE_LOG eng-md-ch4-weld-web.
// All numbers ride scripts/pin_check_md4.py (81/81 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdO — palette c792, font f792 (seat 4.3 only)
// ------------------------------------------------------------------
const c792 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f792 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdOSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdOTxt = (x: number, y: number, s: string, size = 13, color = c792.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f792 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdOLine = (x1: number, y1: number, x2: number, y2: number, color = c792.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdOCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c792.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdODot = (x: number, y: number, color = c792.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdOArrow = (x1: number, y1: number, x2: number, y2: number, color = c792.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdOLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdOHalo = (x: number, y: number, s: string, size = 13, color = c792.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f792 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdOPoly = (pts: [number, number][], color = c792.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdORect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c792.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdOPill = (cx: number, cy: number, s: string, size = 11.5, color = c792.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c792.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f792 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdOBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c792.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f792 + '" font-size="11" fill="' + c792.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdOPlate = (x: number, y: number, w: number, h: number, fill = c792.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c792.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the fillet cross-section with the throat line
// ------------------------------------------------------------------
const mdOF1 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE FILLET\u2019S CROSS-SECTION — THE THROAT IS THE ONLY PASSPORT', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 252, '#f1f4f0'))
  // plate edges
  g.push(mdORect(140, 120, 300, 44, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(440, 120, 300, 44, '#e7ddd0', c792.sep, 1.8))
  // the weld bead triangle bridging the corner
  g.push(mdOPoly([[420, 120], [420, 90], [456, 120]], '#c9d6c9', 2.4, '#dcead9'))
  g.push(mdOLine(420, 90, 456, 120, c792.amber, 2.4))
  // leg dimension
  g.push(mdOArrow(404, 120, 404, 92, c792.teal, 1.8))
  g.push(mdOHalo(396, 100, 'h = 8', 11, c792.tealInk, 'end'))
  g.push(mdOArrow(470, 112, 444, 92, c792.teal, 1.8))
  g.push(mdOHalo(486, 100, 'leg h = 8', 11, c792.tealInk, 'start'))
  // throat line (perpendicular, shortest)
  g.push(mdOLine(429, 97, 447, 113, c792.red, 3))
  g.push(mdOHalo(470, 138, 'throat t = 0.707*h = 5.656 mm EXACT', 11, c792.red, 'start'))
  g.push(mdOHalo(470, 156, 'the shortest cut through the bead — the plane that shears first', 11, c792.ink, 'start'))
  g.push(mdOTxt(450, 206, 'the bead\u2019s FAT legs do not carry the load — the skinny waist does', 11, c792.mid))
  g.push(mdOTxt(450, 232, 'equal-leg 90-degree fillet: the throat sits at 45 degrees, h/sqrt(2) of the leg', 11, c792.mid))
  g.push(mdOTxt(450, 258, 'true throat 5.656854; the shop prices 0.707*h = 5.656 — rounding DOWN, the margin keeps it', 11, c792.tealInk))
  return mdOSvg(900, 296, 'The fillet weld cross section showing the 8 millimetre legs and the perpendicular throat line of 5.656 millimetres', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the butt seam
// ------------------------------------------------------------------
const mdOF2 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE BUTT SEAM — TWO PLATES BECOME ONE, FULL THICKNESS', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 240, '#f1f4f0'))
  g.push(mdORect(100, 120, 320, 52, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(480, 120, 320, 52, '#dfe7df', c792.sep, 1.8))
  // the fusion zone
  g.push(mdOPoly([[420, 120], [450, 108], [480, 120], [480, 172], [450, 184], [420, 172]], '#c9d6c9', 2.2, '#dcead9'))
  g.push(mdOLine(450, 108, 450, 184, c792.teal, 2.2, '5 4'))
  g.push(mdOHalo(450, 96, 'the fused zone — no fastener at all', 11, c792.tealInk))
  g.push(mdOArrow(70, 146, 98, 146, c792.red, 3))
  g.push(mdOArrow(830, 146, 802, 146, c792.red, 3))
  g.push(mdOHalo(60, 150, 'P', 12, c792.red))
  g.push(mdOHalo(240, 200, 't = 12 mm plate', 11, c792.ink))
  g.push(mdOTxt(450, 238, 'a full-penetration butt weld priced on the PARENT section: t*L*sigma_w', 11, c792.mid))
  g.push(mdOTxt(450, 264, 'the joint\u2019s dream: the seam carries what the plate carries — 144,000 N EXACT on our walk', 11, c792.tealInk))
  return mdOSvg(900, 280, 'The butt weld seam showing two plates fused into one with the full thickness section priced', g.join(''))
}

// ------------------------------------------------------------------
// body figure F3 — the lap pair plan view
// ------------------------------------------------------------------
const mdOF3 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE LAP PAIR IN PLAN — TWO PARALLEL BEADS SHARE P', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 254, '#f1f4f0'))
  // top plate over bottom plate
  g.push(mdORect(180, 80, 440, 70, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(140, 170, 520, 70, '#e7ddd0', c792.sep, 1.8))
  // beads
  g.push(mdORect(180, 150, 440, 10, '#c9d6c9', c792.teal, 1.8))
  g.push(mdORect(140, 240, 520, 10, '#c9d6c9', c792.teal, 1.8))
  g.push(mdOHalo(400, 66, 'bead 1: L = 100 mm', 11, c792.ink))
  g.push(mdOHalo(700, 226, 'bead 2: L = 100 mm', 11, c792.ink, 'end'))
  g.push(mdOArrow(80, 130, 138, 130, c792.red, 3))
  g.push(mdOHalo(64, 134, 'P', 12, c792.red))
  g.push(mdMPill5())
  g.push(mdOTxt(450, 306, 'each bead carries half of P through its throat: 54,297.6 N EXACT apiece', 11, c792.mid))
  g.push(mdOTxt(450, 330, 'the pair prices 108,595.2 N EXACT — two honest throats, one honest load', 11, c792.tealInk))
  return mdOSvg(900, 348, 'The lap joint plan view with two parallel weld beads of 100 millimetres sharing the pull', g.join(''))
}
// small helper pill for F3 only
function mdMPill5(): string {
  return '<rect x="560" y="118" width="240" height="30" rx="15" fill="#eef2ee" stroke="#0f766e" stroke-width="1.4"/><text x="680" y="138" font-family="Segoe UI" font-size="11" fill="#1f2937" text-anchor="middle" font-weight="600">P/2 through each throat</text>'
}

// ------------------------------------------------------------------
// body figure F4 — the strength census bars
// ------------------------------------------------------------------
const mdOF4 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE PRICING CENSUS — FOUR LINES ON OUR REGISTER', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 250, '#f1f4f0'))
  const rows: [string, number, string, string][] = [
    ['single fillet', 54297.6, '#dcead9', '5.656*100*96 = 54,297.6 EXACT'],
    ['lap pair', 108595.2, '#c9d6c9', '2*54,297.6 = 108,595.2 EXACT'],
    ['transverse pair', 135744, '#e7ddd0', '2*5.656*100*120 = 135,744 EXACT'],
    ['butt seam', 144000, '#e0dbe8', '12*100*120 = 144,000 EXACT'],
  ]
  let y = 70
  for (const [name, v, fill, detail] of rows) {
    g.push(mdORect(200, y, v / 144000 * 460, 36, fill, c792.sep, 1.6))
    g.push(mdOHalo(206, y + 23, name, 11.5, c792.ink, 'start'))
    g.push(mdOTxt(680, y + 23, detail, 10.5, c792.mid, 'start'))
    y += 46
  }
  g.push(mdOLine(660, 62, 660, 250, c792.sep, 1.2, '6 4'))
  g.push(mdOHalo(664, 56, 'solid-plate line: 144,000', 10.5, c792.tealInk, 'start'))
  g.push(mdOTxt(450, 278, 'the butt seam REACHES the parent line — the weld\u2019s honest brag; fillets pay the throat tax', 11, c792.mid))
  return mdOSvg(900, 292, 'The strength census bars: single fillet, lap pair, transverse pair and butt seam against the solid plate line', g.join(''))
}

// ------------------------------------------------------------------
// body figure F5 — the length walk layout
// ------------------------------------------------------------------
const mdOF5 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE LENGTH WALK — 96,000 N DEMANDS A BEAD OF 176.803395 mm', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 240, '#f1f4f0'))
  g.push(mdORect(200, 110, 300, 90, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(500, 110, 100, 90, '#e7ddd0', c792.sep, 1.8))
  // beads sized to the walk
  g.push(mdORect(200, 148, 88, 12, '#c9d6c9', c792.teal, 2))
  g.push(mdORect(200, 110, 88, 12, '#c9d6c9', c792.teal, 2))
  g.push(mdOHalo(246, 100, '88.4 each side (round to 90)', 11, c792.tealInk))
  g.push(mdOArrow(60, 155, 198, 155, c792.red, 3))
  g.push(mdOHalo(74, 168, 'P = 96,000', 11, c792.red))
  g.push(mdOHalo(430, 236, 'bracket plate welded to the column — the layout sketch pays the round-up', 11, c792.ink))
  g.push(mdOPill(640, 130, 'L_total = P/(t*tau)', 11))
  g.push(mdOTxt(660, 168, '96,000/(5.656*96)', 11, c792.mid))
  g.push(mdOTxt(660, 190, '= 176.803395 mm total', 11, c792.mid))
  g.push(mdOTxt(660, 212, '88.401697 per side', 11, c792.mid))
  g.push(mdOTxt(450, 272, 'the shop rounds UP, never down — a bead is cut by the torch, not by the calculator', 11, c792.tealInk))
  return mdOSvg(900, 288, 'The length walk layout: a bracket with two beads of 88.4 millimetres per side for the 96000 newton demand', g.join(''))
}

// ------------------------------------------------------------------
// body figure F6 — the size rules band
// ------------------------------------------------------------------
const mdOF6 = (): string => {
  const g: string[] = []
  g.push(mdOTxt(450, 22, 'THE SIZE RULES — WHERE h MAY LIVE', 11.5, c792.ink))
  g.push(mdOPlate(50, 38, 800, 250, '#f1f4f0'))
  g.push(mdOArrow(120, 230, 120, 60, c792.mid, 1.8))
  g.push(mdOArrow(120, 230, 760, 230, c792.mid, 1.8))
  g.push(mdOHalo(104, 70, 'h', 11, c792.mid))
  g.push(mdOHalo(766, 246, 'plate t', 11, c792.mid))
  // the allowed band: h >= 3, h <= t (12 here)
  g.push(mdORect(240, 150, 380, 60, '#dcead9', c792.teal, 2))
  g.push(mdOHalo(430, 186, 'the legal band', 11.5, c792.tealInk))
  g.push(mdOLine(240, 60, 240, 230, c792.green, 2, '6 4'))
  g.push(mdOHalo(240, 252, 'h = 3 floor', 10.5, c792.ink))
  g.push(mdOLine(620, 60, 620, 230, c792.red, 2, '6 4'))
  g.push(mdOHalo(620, 252, 'h = t ceiling', 10.5, c792.ink))
  g.push(mdMDot6(430, 130))
  g.push(mdOHalo(430, 118, 'OUR h = 8 on t = 12 plates', 11, c792.tealInk))
  g.push(mdOTxt(450, 286, 'below the floor the bead overheats and cracks; above the ceiling the plate burns, not the bead', 11, c792.mid))
  g.push(mdOTxt(450, 310, 'the 3/4-t practice sits inside the band — the shop\u2019s comfortable default', 11, c792.mid))
  return mdOSvg(900, 326, 'The weld size rules band from the 3 millimetre floor to the plate thickness ceiling with our 8 millimetre choice marked', g.join(''))
}
// dot helper for F6 only
function mdMDot6(x: number, y: number): string {
  return '<circle cx="' + x + '" cy="' + y + '" r="5" fill="#b91c1c"/>'
}

export const lessonMd403: Lesson = {
  id: 'md-fillet-butt-welds',
  number: '4.3',
  title: 'Fillet and Butt Welds Priced',
  concepts: ['fillet weld', 'butt weld', 'leg size', 'throat', 'weld length', 'parallel weld', 'transverse weld', 'weld allowable'],
  objectives: [
    'Meet the family\u2019s third answer: the weld is not a fastener at all — it melts the parts into one, and the joint\u2019s whole price lives on one skinny section.',
    'Name the two forms and their sections: the FILLET\u2019s corner bead with leg h and perpendicular throat, and the BUTT\u2019s full-thickness fused seam.',
    'Carry the throat law to OUR register: h = 8 gives t = 0.707*h = 5.656 mm EXACT, with the true throat 5.656854 named honestly — the shop rounds down, the margin keeps the difference.',
    'Price the fillet family on our allowables (tau_w 96, sigma_w 120): single fillet 54,297.6 N EXACT, lap pair 108,595.2 N EXACT, transverse pair 135,744 N EXACT.',
    'Price the butt seam at full thickness: 12*100*120 = 144,000 N EXACT — the weld that reaches the parent metal\u2019s own line.',
    'Walk the length backwards: a 96,000 N demand needs 176.803395 mm of throat, 88.401697 mm per side — and the shop rounds UP.',
  ],
  prerequisites: ['md-bolt-preloaded-spring'],
  sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-weld-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the melted joint ==================== */
    { kind: 'heading', text: 'Two popsicle sticks and a bead of glue' },
    { kind: 'para', text: 'Glue two popsicle sticks together and look closely at the bead you laid. It has fat edges where the glue piled up and a skinny middle where it sagged — and when you pull the sticks apart, the joint does not fail at the fat edges. It fails at the skinny middle, the thinnest continuous path the glue offers. Children learn this the honest way, one broken kite spar at a time. Welding engineers learn the same law and gave the skinny middle a name: the THROAT. The whole of this lesson is one sentence long — a weld is priced by its throat, because the throat is the shortest cut through the bead and the shortest cut shears first.' },
    { kind: 'para', text: 'But first, feel how radically the weld differs from the family\u2019s first two members. The bolt joined two parts and stayed removable; the rivet joined them permanently but remained a SEPARATE pin with its own census. The weld does something neither could: it MELTS the parts into one continuous piece of metal. There is no fastener to shear, no hole tearing the plate, no clamp to maintain. The joint IS the parent metal — re-created locally by an electric arc at three thousand degrees. That is why the weld\u2019s arithmetic is so much simpler than the rivet\u2019s census: instead of pricing three ways a separate pin can die, we price ONE path through one continuous bead.' },
    { kind: 'para', text: 'Two bead shapes cover the lesson\u2019s whole world. The FILLET weld is the corner bead — laid where two surfaces meet at an angle (a lap, a T, a bracket on a column), roughly triangular, sized by its LEG h. The BUTT weld is the seam — laid in the gap between two plates that meet edge to edge, fused to full thickness. The fillet is the workhorse of structures (nearly every bracket and stiffener carries them); the butt is the honest champion of pressure vessels and pipe. The chapter\u2019s next lesson will twist a whole GROUP of fillets with an off-center load; this one prices the beads themselves.' },
    { kind: 'callout', tone: 'definition', title: 'The throat of a fillet weld', text: 'For an equal-leg 90-degree fillet weld of leg size h, the throat is the shortest (perpendicular) distance from the weld\u2019s root to its face: t = h/sqrt(2), which the shop prices as t = 0.707*h. The throat section carries the load — a fillet\u2019s strength is its throat area times the allowable: P = t*L*allowable, summed over every bead in the joint. In five-year-old words: the bead is fat at the edges and skinny in the middle, and the skinny middle is the only path the pull can squeeze through — price the middle, ignore the fat.' },
    { kind: 'terms', items: [
      { term: 'leg size (h)', def: 'the fillet\u2019s nominal side length along each surface — the number on the drawing; the throat hides inside it.' },
      { term: 'throat (t)', def: 'the shortest perpendicular cut through the bead, t = 0.707*h — the only section that carries load.' },
      { term: 'weld length (L)', def: 'the bead\u2019s run length along the joint — the other lever of fillet design: strength grows linearly with it.' },
      { term: 'parallel weld', def: 'a fillet laid along the load\u2019s direction (the lap pair) — priced in throat shear.' },
      { term: 'transverse weld', def: 'a fillet laid across the load (corner and T joints) — priced here conservatively by the tension allowable.' },
      { term: 'butt weld', def: 'the fused seam between edge-to-edge plates — priced on the parent section at full thickness.' },
      { term: 'weld allowable', def: 'the stress the weld metal may carry: tau_w 96 MPa in shear, sigma_w 120 MPa in tension on our register — declared, electrode-class dependent.' },
      { term: 'end return', def: 'the bead\u2019s little wrap around a plate end — the practice that keeps a stopping bead from unzipping.' },
    ] },
    /* ==================== section 2: the throat law ==================== */
    { kind: 'heading', text: 'The throat law, read off the bead' },
    { kind: 'para', text: 'Now build the throat from first principles, because the 0.707 deserves to be understood, not memorized. An equal-leg fillet fills a 90-degree corner: its cross-section is an isosceles right triangle with legs h on each surface. The load tries to shear the bead along its shortest continuous section — and in a right triangle the shortest distance from the right-angle corner to the opposite face is the PERPENDICULAR, which geometric construction drops from the apex to the hypotenuse. That perpendicular is the throat. Pythagoras (or a two-line argument on the similar triangles) gives its length: t = h/sqrt(2). For h = 8: the true throat is 8/1.41421356 = 5.656854 mm. The shop\u2019s pricing line rounds to 0.707*h = 5.656 mm EXACT — and rounds DOWN, which is the honest direction: the priced capacity sits a hair UNDER the true one, and the margin absorbs the rounding.' },
    { kind: 'para', text: 'Priced honestly, the gap is nearly nothing. Our pair of h-8, L-100 fillets carries 2*t*L*tau_w = 2*5.656*100*96 = 108,595.2 N EXACT on the shop line. On the true throat the same pair prices 108,611.601590 N — a difference of about 16 N, under 0.02 percent. That is the whole story of the 0.707: a shop-friendly constant that buys a two-significant-figure shortcut for a rounding the codes themselves consider noise. Use 0.707 for design, quote 5.656854 when the auditor asks, and never let anyone sell you a fancier constant as a safety improvement — the weld\u2019s real uncertainties (penetration, porosity, the heat-affected zone) live on a scale the constant cannot touch.' },
    { kind: 'figure', caption: 'The fillet cross-section — legs of 8, the perpendicular throat of 5.656, the only passport for the load', svg: mdOF1() },
    { kind: 'para', text: 'Allowables before any capacity: the weld metal\u2019s strength depends on the ELECTRODE — the filler wire\u2019s class sets the deposited metal\u2019s grade. OUR register declares the joint\u2019s working allowables directly: tau_w = 96 MPa in throat shear and sigma_w = 120 MPa in tension across a butt\u2019s section — honest working values for a mid-class electrode on structural steel, declared once and used for every line below. The code practice of deriving allowables from the electrode\u2019s tensile strength by fixed factors is named here and not reproduced; our register keeps the lesson\u2019s arithmetic self-contained, and the discipline (declare the class, then derive or declare the allowable — never both loosely) rides with it.' },
    /* ==================== section 3: the fillet family ==================== */
    { kind: 'heading', text: 'Pricing the fillet family' },
    { kind: 'para', text: 'The simplest fillet joint is the LAP PAIR: two plates overlapping, one bead along each edge, the load passed from plate to plate through both throats in parallel. Each bead runs L = 100 mm. One bead alone: P = t*L*tau_w = 5.656*100*96 = 54,297.6 N EXACT. The pair shares the load equally (the beads are identical and the lap is symmetric enough for honest design): 2*54,297.6 = 108,595.2 N EXACT. Feel the two levers working together — strength grows LINEARLY in throat thickness (bigger h) and LINEARLY in length (longer beads): a fillet joint is bought by the millimetre of throat-run, which is exactly why the length walk below works as a design tool.' },
    { kind: 'para', text: 'The TRANSVERSE fillet is the bead laid ACROSS the load — the corner welds of a T-joint or the two vertical beads of a bracket. The pull now tries to tear the bead in tension rather than slide-shear it, so the register prices it with the tension allowable: our pair of transverse fillets carries 2*t*L*sigma_w = 2*5.656*100*120 = 135,744 N EXACT. One honest historical note belongs here: older texts credited transverse fillets a strength bonus (the 45-degree throat sits favorably for the inclined failure path), quoting a 1.414 factor over the parallel case. The modern codes price ALL fillets by throat shear — the conservative, uniform way — and OUR register follows the modern discipline: every fillet, whatever its direction, is bought at the throat\u2019s counter with the governing allowable. The bonus is real geometry; the conservative pricing is the margin\u2019s job.' },
    { kind: 'figure', caption: 'The lap pair in plan — two parallel beads of 100 mm sharing the pull through their throats', svg: mdOF3() },
    { kind: 'table', caption: 'The pricing census on OUR register — every fillet line and the butt\u2019s brag', head: ['joint line', 'formula used', 'capacity (N)', 'the lever it rides'], rows: [
      ['single fillet (h 8, L 100)', 't*L*tau_w', '54,297.6 EXACT', 'one throat, one run'],
      ['lap pair (two parallel)', '2*t*L*tau_w', '108,595.2 EXACT', 'two throats in parallel'],
      ['true-throat pair (audit line)', '2*(h/sqrt(2))*L*tau_w', '108,611.601590', 'the 0.707 gap, < 0.02 percent'],
      ['transverse pair', '2*t*L*sigma_w', '135,744 EXACT', 'tension allowable, same throat'],
      ['butt seam (t 12, L 100)', 't*L*sigma_w', '144,000 EXACT', 'full parent thickness'],
    ] },
    { kind: 'derivation', title: 'The throat from Pythagoras — why 0.707 is not a magic number', statement: 'An equal-leg fillet is an isosceles right triangle; its shortest section is the perpendicular from the root corner to the face, and the square root of two prices it.', steps: [
      { label: 'the triangle', explanation: 'the bead fills a 90-degree corner: legs h along each surface, and the face (the hypotenuse) running at 45 degrees between their tips.' },
      { label: 'the shortest cut', explanation: 'the shortest distance from the right-angle corner (the root) to the face is the perpendicular — by geometry, the shortest segment from a point to a line is the one that meets it at 90 degrees.' },
      { label: 'the similar-triangle walk', explanation: 'drop the perpendicular: it splits the big triangle into two smaller ones similar to it, each with legs in the 1-to-sqrt(2) ratio of the original.' },
      { label: 'the length', explanation: 'the perpendicular’s length follows from the 45-degree geometry: t = h/sqrt(2) = 0.7071068*h — the 0.707 is just this square root, rounded at the third digit.' },
      { label: 'our numbers', explanation: 'h = 8: true throat 8/1.41421356 = 5.656854 mm; the shop line 0.707*8 = 5.656 mm EXACT — the rounding is at the fourth significant figure and rounds DOWN.' },
      { label: 'why the rounding is safe', explanation: 'capacity is linear in throat: the priced pair sits 16.4 N under the true pair (108,595.2 vs 108,611.601590) — under 0.02 percent, on the conservative side, where a margin lives.' },
    ], result: 't = h/sqrt(2) = 0.707*h — Pythagoras at the corner, not a convention; the shop’s constant is the same truth rounded down.' },
    { kind: 'para', text: 'The derivation’s last step deserves its own sentence of respect, because the direction of a rounding is a design decision. Rounding the throat DOWN (5.656 instead of 5.656854) prices every fillet a hair conservatively: the advertised capacity is slightly less than the bead truly offers, so the joint’s margin quietly keeps the difference. Had the shop rounded up, every bead on the drawing would promise 0.02 percent more than it owns — and margins are built from honest small directions, not lucky ones. The 0.707 habit is thus doubly right: easy to carry, and pointed the safe way.' },
    { kind: 'figure', caption: 'The pricing census — single fillet, lap pair, transverse pair, butt seam against the solid-plate line', svg: mdOF4() },
    /* ==================== section 4: the butt ==================== */
    { kind: 'heading', text: 'The butt weld: the seam that becomes the plate' },
    { kind: 'para', text: 'The butt weld abandons the corner and fills a GAP: two plates meet edge to edge, the arc melts the gap and the filler, and the fused zone bridges them at (ideally) full thickness. Pricing it needs no geometry fractions at all: the load passes through a rectangle of plate-thickness times weld-length — P = t*L*sigma_w. OUR walk: a 12 mm plate, a 100 mm seam, the tension allowable 120: 12*100*120 = 144,000 N EXACT. Now the sentence every weld designer knows by heart: that 144,000 is EXACTLY the solid plate\u2019s own capacity on the same section — the full-penetration butt weld, done right, carries what the parent carries. The joint has no efficiency tax (the rivet\u2019s 27 percent bill never arrives); the seam IS the plate.' },
    { kind: 'para', text: 'The idealism deserves one honest paragraph of shade, because "done right" is doing real work in that sentence. A butt weld is full-strength when it is FULL-PENETRATION: the fusion reaches through the whole thickness, the root is sound, and the heat-affected zone — the strip of parent metal the arc overheated and re-hardened — carries no nasty surprise. Partial penetration, an unwelded root gap, or a brittle HAZ crack each shave the seam below the parent line, and none of those defects are visible from outside. That is why butt welds in serious service are inspected (radiography, ultrasonics) while most fillets are not: the butt\u2019s brag is paid for in inspection. The lesson prices the honest ideal; the shop earns it with the torch and proves it with the probe.' },
    { kind: 'figure', caption: 'The butt seam — two plates fused to full thickness, priced on the parent section', svg: mdOF2() },
    { kind: 'callout', tone: 'insight', title: 'The family\u2019s three answers, priced side by side', text: 'Set the three joints against the same pull and the chapter\u2019s logic closes: the BOLT sells a clamp (removable, preload-protected, priced by C), the RIVET sells a pin (permanent, census-priced, taxed 27-43 percent), and the WELD sells CONTINUITY (permanent, throat-priced, tax-free when full-penetrating). Each answer trades something: the bolt its complexity, the rivet its efficiency, the weld its inspectability. Choosing among them is not picking a winner — it is picking which trade the service can afford. In five-year-old words: knots, staples, and glue — three ways to join, each honest about what it costs you.' },
    /* ==================== section 5: the length walk ==================== */
    { kind: 'heading', text: 'The length walk: designing in reverse' },
    { kind: 'para', text: 'Real design usually starts from the DEMAND, not the joint: the bracket must carry P, the allowable and the leg are fixed, and the question is how much bead to lay. The throat\u2019s linear arithmetic answers in one division. Total throat length required: L_total = P/(t*tau_w). OUR walk: a bracket must carry P = 96,000 N on h-8 fillets (t = 5.656) at tau_w = 96: L_total = 96,000/(5.656*96) = 96,000/542.976 = 176.803395 mm of throat in total. Split over two beads: 88.401697 mm per side. The shop\u2019s move: round UP — the torch lays 90 mm, the drawing reads 90, and the rounded joint carries 2*5.656*90*96 = 97,758.72 N, a hair above demand. Never round down: a bead is laid by hand and flame, and the calculator\u2019s 0.401697 mm is not a promise the torch can keep.' },
    { kind: 'para', text: 'The walk\u2019s second lesson is where the bead goes, not just how long it is. Throat length wants to sit where the load PATH is direct: beads along the plate\u2019s loaded edges, equal shares, no long unbranded runs that do nothing and no short runs that do everything. The classic layout puts the two main beads symmetric about the load\u2019s line (our 88.401697-each-side walk), and adds END RETURNS — the little wrap around each plate end — so a stopping bead cannot unzip from its own termination. The layout sketch is where fillet design is actually won: the arithmetic gives a number of millimetres, and the layout decides whether those millimetres stand where the pull can use them.' },
    { kind: 'figure', caption: 'The length walk — 96,000 N demands 176.803395 mm of throat, 88.401697 per side, laid at 90', svg: mdOF5() },
    { kind: 'example', title: 'Two beads or one thick one — the same newtons, two honest shapes', steps: [
      'The demand: 108,595.2 N EXACT (the lap pair’s own number, set as the target).',
      'Shape one, the length lever: keep h = 8 (t = 5.656) and solve for run: L = 108,595.2/542.976 = 200 mm total — two beads of 100 mm, the layout we priced.',
      'Shape two, the leg lever: keep L = 100 per bead and solve for h: 108,595.2 = 2*0.707*h*100*96 gives h = 8 — the same answer read backwards; both levers were already at the honest point.',
      'Shape three, the mixed move: h = 10 (t = 7.07 EXACT) needs only L = 108,595.2/678.72 = 160 mm total — 80 per side, a shorter but chunkier pair.',
      'The fences arbitrate: h = 10 still sits under the 12 mm plate ceiling, and 80 mm per side still clears the end-return practice — both shapes are legal.',
      'The tiebreak is the service: long thin beads spread heat and distortion; short thick beads concentrate it — the layout decides by the plate’s temperament, not the calculator’s.',
      'The example’s law: throat-run is the weld’s currency; how you mint it (length versus leg) is the layout’s honest freedom, fenced by the size rules.',
    ] },
    /* ==================== section 6: the size rules ==================== */
    { kind: 'heading', text: 'The size rules: where h may live' },
    { kind: 'para', text: 'One discipline fence remains, and it is the quiet reason welds behave in shops: the leg size may not be chosen freely. The FLOOR: h must exceed about 3 mm — a thinner bead cools too fast, traps slag, and cracks from its own shrinkage; the arc also struggles to even run a useful bead that small. The CEILING: h should not exceed the THINNER plate\u2019s thickness — the bead cannot strengthen a plate it is allowed to burn; oversized corner beads overheat the parent, distort it, and waste filler. Between the fences sits the comfortable practice band (the 3/4-of-thickness habit for plates of moderate thickness), and OUR h = 8 on 12 mm plates sits inside it honestly. Size rules are the weld\u2019s version of the bolt\u2019s preload floor: a discipline fence that turns metallurgy into a number the drawing can carry.' },
    { kind: 'para', text: 'And with the fence set, the seat\u2019s register closes into one clean picture: the throat law prices every fillet (5.656 on our h-8), the allowables convert millimetres to newtons (54,297.6 per fillet), the census ranks the joint forms (single 54,297.6, lap pair 108,595.2, transverse pair 135,744, butt 144,000 against the parent\u2019s own line), the length walk buys millimetres backwards from demand (88.401697 per side for 96,000 N), and the size rules fence the leg between 3 and the plate. The next lesson picks up the whole fillet vocabulary and hands it an OFF-CENTER load: a bracket\u2019s weld group, twisted by an eccentric pull — the direct shear of this lesson plus a moment\u2019s twist, composed honestly at the group\u2019s worst point.' },
    { kind: 'figure', caption: 'The size rules band — from the 3 mm floor to the plate-thickness ceiling, with our h = 8 marked', svg: mdOF6() },
    { kind: 'list', items: [
      'Price by the throat, always: t = 0.707*h = 5.656 mm EXACT on our h-8 bead — the skinny middle, never the fat legs.',
      'Quote the true throat when audited: 5.656854 mm — the 0.707 gap is under 0.02 percent and rounds DOWN.',
      'Convert with the declared allowables: tau_w 96 in throat shear, sigma_w 120 in tension — electrode class behind them, named not loose.',
      'Sum the throats in parallel: the lap pair carries 108,595.2 N EXACT — two honest beads, one honest load.',
      'Price transverse beads conservatively: 135,744 N EXACT via sigma_w — the modern uniform discipline, the old 1.414 bonus left to the margin.',
      'Let the butt brag: 144,000 N EXACT equals the parent line — and pay for the brag with inspection.',
      'Walk lengths backwards: 96,000 N needs 176.803395 mm of throat (88.401697 per side) — round UP, never down.',
      'Fence the leg size: 3 mm floor, thinner-plate ceiling — h = 8 on t = 12 sits honestly in the band.',
    ] },
    { kind: 'list', items: [
      'Declare the register once: h = 8, t = 5.656 EXACT, tau_w 96, sigma_w 120 — every capacity below rides these four numbers.',
      'Quote EXACT strings in every answer: 54,297.6 single, 108,595.2 lap pair, 108,611.601590 true-throat audit, 135,744 transverse pair, 144,000 butt.',
      'Walk backwards from demand: L_total = P/(t*allowable) — 176.803395 mm for 96,000 N — and round UP per bead, never down.',
      'Fence every leg choice: the 3 mm floor for the arc’s sake, the thinner-plate ceiling for the parent’s sake.',
      'Lay beads where the load path lives: symmetric about the pull, equal shares, end returns at every termination.',
      'Rank joint lines with the census: the butt reaches the parent line tax-free; fillets pay the 0.707 throat tax honestly.',
      'Respect the HAZ: the arc re-hardens parent metal beside every bead — the butt’s brag is proven by inspection, the fillet’s margin carries its own.',
      'Keep the roundings pointed safe: 0.707 rounds down, lengths round up, allowables already carry the bead’s variation — margins live on directions.',
    ] },
    { kind: 'para', text: 'A word on the joint\u2019s making, because the throat’s honesty ultimately lives in the torch hand. The bead’s leg is nominally the drawing’s h, but the deposited metal varies along the run — a steady hand and a steady machine keep the throat near its priced value; a hurried one lays beads that swim fat and thin. The code’s answer is the ALLOWABLE itself: tau_w 96 on our register already discounts the deposited metal well below its parent-grade capacity, so ordinary bead variation rides inside the margin. What the allowable cannot absorb is the gross defect — the skipped run, the unwelded gap at a plate edge, the crater crack where an arc stopped without an end return. Hence the practice discipline of this lesson’s list: end returns at terminations, continuous runs on loaded edges, and no bead started or stopped where the walk says the load is heaviest.' },
    { kind: 'para', text: 'And the exam frame, in the family’s usual three keys. Asked for a CAPACITY: throat times run times allowable, summed over beads — quote the EXACT register strings (54,297.6, 108,595.2, 135,744, 144,000). Asked for a DESIGN: walk the length backwards and round UP, checking the h-fences on the way. Asked to COMPARE joint lines: rank the census against the parent line and name the tax each form pays (the butt pays none; the fillets pay the throat’s 0.707). One discipline, three questions — the same census habit the rivet taught, returned at the throat’s counter.' },
    { kind: 'callout', tone: 'exam', title: 'The exam frame of the throat', text: 'Every weld question is one of four moves, and all four ride the register: price (t*L*allowable, EXACT strings quoted), walk (L = P/(t*allowable), rounded up), fence (3 mm floor, thinner-plate ceiling), and compose (beads in parallel sum; the family census ranks against the parent line). If a question mixes the moves, do them in that order — the throat prices, the walk buys, the fence vets, the census reports.' },
    { kind: 'para', text: 'Where the load PATH sits deserves its own paragraph, because it is the quiet difference between a correct number and a correct joint. The throat’s arithmetic assumes the pull flows THROUGH the beads evenly — which is true when the beads are symmetric about the load’s line and equal in length. Skew the layout (one long bead far from the pull, one short bead near it) and the short bead carries more than its share: the load follows stiffness and geometry, not the drawing’s generosity. Hence the layout habit of this seat — equal beads, symmetric about the pull, the eccentric case RESERVED for the next lesson where the moment gets its own honest arithmetic. Symmetry here, eccentricity there: the chapter saves its hardest composition for last on purpose.' },
    { kind: 'para', text: 'The history’s quiet lesson belongs here too, told honestly and briefly. Riveting ruled the boiler age because the rivet’s art was old and its inspection was possible (a driving hammer and a caliper). Welding displaced it through the twentieth century as arc machines, electrode classes and — decisively — inspection instruments matured: once radiography could look inside a seam, the butt’s full-parent brag became a provable engineering statement instead of a craftsman’s boast. The moral for the student is the family’s deepest: joints do not win on capacity alone; they win on capacity they can PROVE. The rivet’s census, the bolt’s preload discipline, and the weld’s throat pricing are all the same idea wearing three uniforms — make the strength a number, then make the number believable.' },
    { kind: 'para', text: 'One last fence-note before the exercises, because students ask it every year: why not simply weld EVERYTHING and retire the bolts? Because the family’s trades are real. Machines get assembled, aligned, and SERVICED — the bolt’s removability is not nostalgia, it is maintenance. Structures get transported in pieces and field-joined — sometimes the bolt or the rivet’s repeatability beats the field weld’s weather dependence. And some services (vibration, thermal cycling across the bolt’s window) are gentler on a preloaded clamp than on a rigid continuous seam. The weld is the family’s strongest ANSWER, not its only honest one — and the chapter’s last lesson will show that even the weld’s answer needs the bolt’s humility when the load arrives off-center.' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 4.3', sets: [
      { level: 'L1', questions: [
        { q: 'Why is a fillet weld priced by its throat and not its leg?',
          solution: [
            'Sol. The bead\u2019s cross-section is a triangle with fat legs and a skinny middle.',
            'Now, the load takes the shortest continuous path through the bead — the perpendicular cut, the throat.',
            'So, the throat shears first; the legs add nothing to capacity.',
            'Hence pricing by leg would overstate the joint — the throat is the honest passport.',
            '∴ The throat is the shortest cut, and the shortest cut fails first.',
          ], answer: 'The throat is the shortest section through the bead, so it shears first — capacity lives there, not at the legs.' },
        { q: 'Compute the throat of an h = 8 fillet both ways (shop and true) and state which direction the rounding goes.',
          solution: [
            'Sol. Shop line: t = 0.707*h = 0.707*8 = 5.656 mm EXACT.',
            'Now, true line: t = h/sqrt(2) = 8/1.41421356 = 5.656854 mm.',
            'So, the shop constant rounds DOWN (5.656 < 5.656854).',
            'Hence the priced capacity sits a hair under the true one — the rounding direction is the safe one.',
            '∴ 5.656 EXACT priced; 5.656854 true; rounding down.',
          ], answer: 'Shop 0.707*8 = 5.656 mm EXACT; true 5.656854 mm; 0.707 rounds down, the safe direction.' },
        { q: 'What does a full-penetration butt weld promise about strength, and what does it cost to keep the promise?',
          solution: [
            'Sol. The promise: the seam carries the parent section\u2019s own capacity.',
            'Now, on our walk: 12*100*120 = 144,000 N EXACT — exactly the solid plate line.',
            'So, there is no efficiency tax like the rivet\u2019s.',
            'Hence the cost of the brag: the weld must truly be full-penetration and sound, which buys it the inspection bill (radiography, ultrasonics) that fillets escape.',
            '∴ 144,000 N EXACT equals the parent — paid for in inspection.',
          ], answer: 'The butt matches the parent\u2019s 144,000 N EXACT on our walk — the brag is kept by real penetration and proved by inspection.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute ONE h-8, L-100 fillet\u2019s capacity at tau_w = 96 MPa, then the lap pair\u2019s.',
          solution: [
            'Sol. One throat: P = t*L*tau_w = 5.656*100*96.',
            'Now, 5.656*100 = 565.6 mm² of throat area; 565.6*96 = 54,297.6 N EXACT.',
            'So, the pair shares the load: 2*54,297.6 = 108,595.2 N EXACT.',
            'Hence two identical beads in parallel double the capacity — fillet arithmetic is linear in everything.',
            '∴ Single 54,297.6 EXACT; pair 108,595.2 EXACT.',
          ], answer: 'Single fillet 54,297.6 N EXACT; the lap pair 108,595.2 N EXACT.' },
        { q: 'Price the transverse pair (same h, L) with sigma_w = 120 and explain why the register uses the tension allowable there.',
          solution: [
            'Sol. Transverse beads sit ACROSS the pull: P = 2*t*L*sigma_w.',
            'Now, 2*5.656*100*120 = 135,744 N EXACT.',
            'So, the tension allowable enters because the pull tears across the bead rather than sliding along it.',
            'Hence the modern discipline prices ALL fillets conservatively by throat and the governing allowable — the old 1.414 transverse bonus is left to the margin.',
            '∴ 135,744 N EXACT, priced the conservative uniform way.',
          ], answer: 'Transverse pair 135,744 N EXACT via 2*t*L*sigma_w — the pull tears across the bead, so the tension allowable governs.', figures: [{ caption: 'the read drawn: the transverse pair priced across the bead — 2*5.656*100*120 = 135,744 N EXACT; the pull tears across the bead, so the tension allowable governs the transverse fillet', svg: mdOS1() }] },
        { q: 'A bracket must carry 96,000 N on h-8 fillets (tau_w 96). Compute the required total throat length and the per-side length for a two-bead layout.',
          solution: [
            'Sol. Walk backwards: L_total = P/(t*tau_w) = 96,000/(5.656*96).',
            'Now, 5.656*96 = 542.976 N/mm of run; 96,000/542.976 = 176.803395 mm.',
            'So, two beads share it: 88.401697 mm per side.',
            'Hence the shop rounds UP to 90 per side — the rounded pair carries 97,758.72 N, above demand.',
            '∴ 176.803395 mm total; 88.401697 per side; lay 90.',
          ], answer: 'Total 176.803395 mm; 88.401697 mm per side — round up to 90 and the pair carries 97,758.72 N.', figures: [{ caption: 'the checkout drawn: the length walk from demand to millimetres — 96,000/542.976 = 176.803395 mm total, 88.401697 per side, laid at 90 so the rounded pair carries 97,758.72 N above demand', svg: mdOS2() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Compare the butt seam\u2019s 144,000 N EXACT against the transverse pair\u2019s 135,744 N EXACT on the same 100 mm run, and name what the 6 percent difference buys.',
          solution: [
            'Sol. Same section height (12 vs 2*5.656 = 11.312) and same 100 mm run, different allowables (120 vs 120) — but the butt prices FULL thickness.',
            'Now, butt: 12*100*120 = 144,000; transverse pair: 2*5.656*100*120 = 135,744.',
            'So, the butt carries 144,000/135,744 = 1.06 times the transverse pair — about 6 percent more.',
            'Hence the extra is the missing throat tax: the butt\u2019s section is the whole plate; the fillets\u2019 is only their throats.',
            '∴ The 6 percent is the throat tax the butt never pays — its seam IS the plate.',
          ], answer: '144,000 vs 135,744 — the butt\u2019s 6 percent edge is the throat tax the fillet pays and the seam does not.' },
        { q: 'The audit asks for the true-throat capacity of the lap pair. Compute it and state the gap against the shop line.',
          solution: [
            'Sol. True throat: t = 8/sqrt(2) = 5.656854 mm.',
            'Now, pair capacity: 2*5.656854*100*96 = 108,611.601590 N.',
            'So, the shop line priced 108,595.2 N EXACT.',
            'Hence the gap is about 16.4 N on 108.6 kN — under 0.02 percent, and the shop line rounds DOWN (conservative).',
            '∴ True pair 108,611.601590 N; the 0.707 shortcut costs nothing honest.',
          ], answer: 'True-throat pair 108,611.601590 N vs shop 108,595.2 EXACT — a sub-0.02-percent gap rounding down.' },
        { q: 'A designer proposes raising h from 8 to 10 to meet a growing load. Walk the throat and the pair capacity, and name the fence that must be re-checked.',
          solution: [
            'Sol. Throat scales with h: t = 0.707*10 = 7.07 mm EXACT.',
            'Now, pair capacity: 2*7.07*100*96 = 135,744 N EXACT.',
            'So, the pair gains exactly the same 25 percent the leg did — linear in h.',
            'Hence re-check the fence: the ceiling is the THINNER plate\u2019s thickness — h = 10 on t = 12 plates still sits inside the band (h <= t).',
            '∴ t = 7.07 EXACT; pair 135,744 EXACT; the t-ceiling holds — the change is legal.',
          ], answer: 'Throat 7.07 EXACT, pair 135,744 EXACT (linear in h); the plate-thickness ceiling t >= h still holds on 12 mm plates.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Combine the levers: the bracket\u2019s demand grows to 135,000 N on h-8 beads. Find the required total length and propose an honest layout using BOTH levers (length and leg) within the size rules.',
          solution: [
            'Sol. Pure length first: L_total = 135,000/542.976 = 248.629... mm — over 124 mm per side, an awkward long bead.',
            'Now, the leg lever: step h to 10 (t = 7.07 EXACT) — capacity per mm rises to 7.07*96 = 678.72 N/mm.',
            'So, L_total = 135,000/678.72 = 198.9 mm total, 99.5 mm per side — a comfortable 100 mm bead.',
            'Hence the honest layout: h = 10, two beads of 100 mm (inside the h <= 12 ceiling), carrying 2*7.07*100*96 = 135,744 EXACT >= 135,000 PASS.',
            '∴ Both levers together: h 10 at 100 per side — the balanced answer, inside every fence.',
          ], answer: 'At h 10: 198.9 mm total, 99.5 per side — lay h-10 beads of 100 mm, carrying 135,744 EXACT against the 135,000 demand.', figures: [{ caption: 'the read drawn: the transverse pair priced across the bead — 2*5.656*100*120 = 135,744 N EXACT; the pull tears across the bead, so the tension allowable governs the transverse fillet', svg: mdOS1() }] },
        { q: 'Explain, with the heat-affected zone, why the butt\u2019s full-parent brag needs inspection while the fillet\u2019s conservative pricing does not.',
          solution: [
            'Sol. The arc overheats parent metal beside every bead — the HAZ re-hardens locally.',
            'Now, the butt\u2019s brag PRICES the whole section as sound parent: any HAZ brittleness or root defect breaks the equality 144,000 = parent line.',
            'So, the equality must be PROVEN — radiography and ultrasonics look for the hidden defects.',
            'Hence the fillet never claimed the parent\u2019s strength: its conservative throat price carries its own margin, so a small HAZ surprise does not break the design\u2019s promise.',
            '∴ The brag is bought with inspection; the conservative price is its own insurance.',
          ], answer: 'The butt claims the parent line and must prove penetration and a sound HAZ; the fillet\u2019s conservative throat price carries its margin by construction.', figures: [{ caption: 'the checkout drawn: the length walk from demand to millimetres — 96,000/542.976 = 176.803395 mm total, 88.401697 per side, laid at 90 so the rounded pair carries 97,758.72 N above demand', svg: mdOS2() }] },
        { q: 'Two layouts carry the same 108,595.2 N EXACT: two h-8 beads of 100 mm, or two h-10 beads of 80 mm. Compare them honestly and name what arbitrates.',
          solution: [
            'Sol. Both are legal on the walk: the register\u2019s currency is throat-run (t x L), and 5.656*200 = 7.07*160 EXACTLY.',
            'Now, the h-8/200 layout spreads heat along a longer line — less distortion per millimetre, thinner beads.',
            'So, the h-10/160 layout concentrates heat — faster to lay, chunkier fusion, more local shrinkage.',
            'Hence the fences do not arbitrate (both sit inside the band); the SERVICE does: distortion-sensitive plates take the long thin pair.',
            '\u2234 Same newtons, different temperament — the layout chooses by the plate, not the calculator.',
          ], answer: 'Throat-run is identical (5.656*200 = 7.07*160 EXACT); the fences pass both — distortion temperament arbitrates the layout.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A T-joint carries 60,000 N on a single transverse fillet pair (two corner beads). Choose h and L honestly within the size rules on 12 mm plates.',
          solution: [
            'Sol. Transverse pricing: P = 2*t*L*sigma_w = 2*0.707*h*L*120.',
            'Now, try h = 6 (t = 4.242 EXACT): capacity per mm of run = 2*4.242*120 = 1,018.08 N/mm.',
            'So, L_total = 60,000/1,018.08 = 58.937 mm — 29.47 mm per bead; lay 30 mm.',
            'Hence check the fences: h = 6 sits between the 3 mm floor and the 12 mm ceiling; the rounded pair carries 2*4.242*30*120 = 30,542.4... wait — 2*4.242*30*120 = 30,542.4 N? No: 4.242*30*120 = 15,271.2 per bead, 30,542.4 total — SHORT.',
            '∴ The honest fix: lengthen to 60 mm per bead (2*4.242*60*120 = 61,084.8 >= 60,000 PASS) — the walk again, rounded up.',
          ], answer: 'h 6 needs 58.937 mm total: lay 60 mm per bead — 61,084.8 N EXACT against the 60,000 demand, inside every fence.' },
        { q: 'Write the shop\u2019s one-page weld card for OUR register: the four numbers a welder must know and the one habit they must keep.',
          solution: [
            'Sol. The numbers: throat law t = 0.707*h (5.656 EXACT at h 8); the allowables tau_w 96 / sigma_w 120; the fences h >= 3 and h <= thinner plate; and the walk L_total = P/(t*allowable), rounded UP.',
            'Now, the habit: the bead goes where the load path lives — equal beads, symmetric about the pull, with end returns.',
            'So, the card reads: price by throat, convert by allowable, fence the size, walk the length, lay it symmetric.',
            'Hence a weld is a process like the bolt\u2019s clamp: the capacity exists only where the torch laid the throat honestly.',
            '∴ Four numbers, one habit — the throat, the allowable, the fence, the walk, and the honest layout.',
          ], answer: 'Throat 5.656 at h 8, allowables 96/120, fences 3-to-t, the backward walk — and the habit: beads symmetric about the load path, rounded up.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the family\u2019s three answers in one paragraph each: what the bolt, the rivet, and the weld sell — and what each trade costs.',
          solution: [
            'Sol. The bolt sells a CLAMP: removable, priced by the joint diagram (C = 0.2 on our register), its fatigue amplitude divided by 1/C — the cost is the whole preload discipline and the K-band\u2019s honesty.',
            'Now, the rivet sells a PIN: permanent, census-priced (tear, shear, bear; our lap eta 0.269279) — the cost is the efficiency tax and the balance work.',
            'So, the weld sells CONTINUITY: permanent, throat-priced (5.656 EXACT on h-8), tax-free at full penetration (144,000 = the parent line) — the cost is inspectability and the size-rule fences.',
            'Hence no winner exists: the service chooses which trade it can afford — removable versus permanent versus one-piece, each honest about its bill.',
            '∴ Clamp, pin, continuity — three answers, three prices, one chapter\u2019s logic.',
          ], answer: 'The bolt sells clamp (cost: preload discipline), the rivet a pin (cost: efficiency tax), the weld continuity (cost: inspectability) — three honest trades.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 4.3', items: [
      { q: 'The throat of an equal-leg 90-degree fillet is…',
        options: ['equal to the leg h', '0.707 times the leg — the perpendicular shortest cut', 'half the leg', 'the bead\u2019s face width', 'the plate\u2019s thickness'],
        answer: 1,
        explain: 'The throat is the perpendicular distance from root to face across the triangular bead: t = h/sqrt(2), priced as 0.707*h. On our h-8 bead: 5.656 mm EXACT (true 5.656854). It is the shortest continuous path, so it shears first and carries the pricing.' },
      { q: 'OUR lap pair (two h-8, L-100 fillets, tau_w 96) carries…',
        options: ['108,595.2 N EXACT', '54,297.6 N EXACT total', '135,744 N EXACT', '144,000 N EXACT', '5,656 N EXACT'],
        answer: 0,
        explain: 'One bead: 5.656*100*96 = 54,297.6 N EXACT; the pair doubles it: 108,595.2 N EXACT. The transverse pair (135,744) and the butt (144,000) are different joint lines on the same register — the census ranks them, the lap pair is the lap pair.' },
      { q: 'Why does OUR register price transverse fillets conservatively by throat rules rather than taking the old 1.414 bonus?',
        options: ['because the bonus is wrong', 'because transverse welds fail instantly', 'because sigma_w is smaller than tau_w', 'because modern codes price all fillets uniformly by throat and the margin absorbs the old bonus', 'because the throat is larger in transverse beads'],
        answer: 3,
        explain: 'The 1.414 transverse credit is real geometry, but the modern discipline prices every fillet at the throat\u2019s counter with the governing allowable — conservative, uniform, auditable. Our register follows it: 135,744 EXACT via sigma_w, the bonus left to the margin.' },
      { q: 'A full-penetration butt weld on a 12 mm plate, L = 100, sigma_w = 120 prices at…',
        options: ['144,000 N EXACT — exactly the parent line', '85,486 N — the throat tax applies', '108,595.2 N EXACT', '135,744 N EXACT', 'it cannot be priced without the electrode number'],
        answer: 0,
        explain: 'The butt prices on the parent section: 12*100*120 = 144,000 N EXACT — the same number the solid plate carries on that section. That equality IS the butt\u2019s brag, and it holds only when penetration is real and sound, which is why serious butt welds are inspected.' },
      { q: 'The length walk says 96,000 N needs 176.803395 mm of throat on h-8 beads. The shop\u2019s honest move is…',
        options: ['lay 88 mm per side — close enough', 'lay 88.4 mm per side exactly', 'lay 90 mm per side — round UP, never down', 'lay 176 mm total on one bead', 'double the leg instead of lengthening'],
        answer: 2,
        explain: 'A bead is laid by torch, not calculator: 88.401697 mm per side rounds UP to 90, and the rounded pair carries 97,758.72 N — above demand. Rounding down would ship a joint below its own design pull; the walk\u2019s remainder is never traded away.' },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdOS1(): string {
  const g: string[] = []
  g.push(mdOTxt(430, 20, 'TRANSVERSE PRICING — TENSION ACROSS THE BEAD', 11.5, c792.ink))
  g.push(mdOPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdORect(120, 90, 200, 40, '#dfe7df', c792.sep, 1.8))
  g.push(mdORect(120, 130, 200, 40, '#e7ddd0', c792.sep, 1.8))
  g.push(mdOPoly([[150, 130], [150, 100], [180, 130]], '#c9d6c9', 2, '#dcead9'))
  g.push(mdOPoly([[310, 130], [310, 100], [280, 130]], '#c9d6c9', 2, '#dcead9'))
  g.push(mdOArrow(90, 145, 118, 145, c792.red, 3))
  g.push(mdOArrow(470, 145, 442, 145, c792.red, 3))
  g.push(mdOHalo(80, 150, 'P', 12, c792.red))
  g.push(mdOHalo(600, 110, '2*t*L*sigma_w', 11.5, c792.ink))
  g.push(mdOHalo(600, 140, '= 2*5.656*100*120', 11, c792.ink))
  g.push(mdMPill2())
  g.push(mdOTxt(430, 232, 'the pull tears across the bead — the tension allowable prices it, conservatively', 10.5, c792.mid))
  return mdOSvg(860, 248, 'Solution figure: a T joint with two transverse corner beads priced by the tension allowable', g.join(''))
}
function mdMPill2(): string {
  return '<rect x="540" y="158" width="220" height="30" rx="15" fill="#eef2ee" stroke="#0f766e" stroke-width="1.4"/><text x="650" y="178" font-family="Segoe UI" font-size="11" fill="#1f2937" text-anchor="middle" font-weight="600">= 135,744 N EXACT</text>'
}
function mdOS2(): string {
  const g: string[] = []
  g.push(mdOTxt(430, 20, 'THE LENGTH WALK — FROM DEMAND TO MILLIMETRES', 11.5, c792.ink))
  g.push(mdOPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdOPill(430, 70, 'L_total = P/(t*tau_w)', 12))
  g.push(mdOTxt(430, 108, '96,000/(5.656*96) = 96,000/542.976', 11, c792.mid))
  g.push(mdOTxt(430, 130, '= 176.803395 mm total', 11, c792.ink))
  g.push(mdORect(180, 160, 88, 14, '#c9d6c9', c792.teal, 2))
  g.push(mdORect(460, 160, 88, 14, '#c9d6c9', c792.teal, 2))
  g.push(mdOHalo(224, 152, '88.4 → lay 90', 11, c792.tealInk))
  g.push(mdOHalo(504, 152, '88.4 → lay 90', 11, c792.tealInk))
  g.push(mdOHalo(430, 208, 'rounded pair carries 97,758.72 N — above demand', 11, c792.amber))
  g.push(mdOTxt(430, 236, 'the torch lays millimetres, the calculator only suggests them — round UP', 10.5, c792.mid))
  return mdOSvg(860, 252, 'Solution figure: the length walk from 96000 newtons to two beads of 90 millimetres each', g.join(''))
}



// seat 4.4 (md404), ENG RUN 57 — machine-design ch.4, lesson 'Eccentric Loads on Weld Groups'.
// Orchestrator direct-write on the banked spec (spec-md404.md) after the swarm wave died empty
// (the degraded-gateway law, eleventh cycle — the direct-write fallback behind every seat, per
// the RUN 50-56 precedent). Born ELI5 (amendment 17); the Cengage staircase stays (Sol. inline,
// Now,/So,/Hence, ∴ terminal, no step numbers). This seat CLOSES the chapter: the close beats
// ride in the final section (4.1 stretched the bolt, 4.2 counted the rivet's census, 4.3 priced
// the throat, 4.4 twists the group).
// REGISTER M20 (the eccentric weld group, all OUR declared numbers):
//   group: two vertical fillets, each L 120 mm, separated b 100 mm; weld h 6 -> throat
//   t = 0.707*6 = 4.242 mm EXACT; weld area A = 2*L*t = 1018.08 mm2 EXACT.
//   load P 24000 N at eccentricity e 150 mm (from the group centroid, along the horizontal).
//   direct shear tau' = P/A = 23.573786 N/mm2 (everywhere, pointing down).
//   line-group polar moment J = L*b^2/2 + L^3/6 = 888000 EXACT (mm3, line units).
//   farthest point r_max = sqrt((b/2)^2 + (L/2)^2) = sqrt(6100) = 78.102497 mm (the TOP corner).
//   M = P*e = 3,600,000 N.mm EXACT; twist shear tau'' = M*r_max/(J*t) = 74.642089 N/mm2
//   (pointing PERPENDICULAR to the weld — horizontal at the top point).
//   composition: tau_max = sqrt(tau'^2 + tau''^2) = 78.276209 N/mm2 (perpendicular vectors).
//   margin n = 96/78.276209 = 1.226426 — SAFE but thin. Size walk h 6 -> 10 (t 7.07 EXACT):
//   tau'' 44.785254, tau' 14.144272, tau_max 46.965725, n 2.044044. Load walk: P_max =
//   29434.230747 N at tau_allow 96 (h 6).
// The real-book map: Shigley ch.9 — 9.3 Stresses in Welded Joints in Torsion, 9.4 in Bending,
//   9.5 The Strength of Welded Joints (section TITLES only, no numbers reproduced); the
//   classical line method named honestly against the code's section methods.
// All numbers ride scripts/pin_check_md4.py (81/81 green at engine truth).
// STUDY-NEVER-REPRODUCE absolute: the registers, the exposition and every drawing are
// OURS; no book figure or book example appears here.

// ------------------------------------------------------------------
// helper family mdP — palette c802, font f802 (seat 4.4 only)
// ------------------------------------------------------------------
const c802 = { ink: '#1f2937', mid: '#6b7280', teal: '#0f766e', tealInk: '#275d59', amber: '#9a4a08', orange: '#5b21b6', red: '#b91c1c', green: '#1d4ed8', panel: '#e3e7e2', sep: '#94a3b8', white: '#ffffff', cream: '#f7fafc' }
const f802 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const mdPSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '">' + (Array.isArray(body) ? body.join('') : body) + '</svg>'
const mdPTxt = (x: number, y: number, s: string, size = 13, color = c802.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f802 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '">' + s + '</text>'
const mdPLine = (x1: number, y1: number, x2: number, y2: number, color = c802.ink, w = 2.5, dash = ''): string =>
  '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdPCirc = (cx: number, cy: number, r: number, fill = 'none', stroke = c802.ink, sw = 1.8, dash = ''): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdPDot = (x: number, y: number, color = c802.ink, r = 4): string =>
  '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + color + '"/>'
const mdPArrow = (x1: number, y1: number, x2: number, y2: number, color = c802.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = (x2 - ah * Math.cos(ang - 0.42)) + ',' + (y2 - ah * Math.sin(ang - 0.42))
  const p3 = (x2 - ah * Math.cos(ang + 0.42)) + ',' + (y2 - ah * Math.sin(ang + 0.42))
  return mdPLine(x1, y1, x2, y2, color, w) + '<polygon points="' + x2 + ',' + y2 + ' ' + p2 + ' ' + p3 + '" fill="' + color + '"/>'
}
const mdPHalo = (x: number, y: number, s: string, size = 13, color = c802.ink, anchor = 'middle', weight = '600'): string =>
  '<text x="' + x + '" y="' + y + '" font-family="' + f802 + '" font-size="' + size + '" fill="' + color + '" text-anchor="' + anchor + '" font-weight="' + weight + '" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
const mdPPoly = (pts: [number, number][], color = c802.ink, w = 2.5, fill = 'none', dash = ''): string =>
  '<polyline points="' + pts.map((p) => p[0] + ',' + p[1]).join(' ') + '" fill="' + fill + '" stroke="' + color + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdPRect = (x: number, y: number, w: number, h: number, fill = 'none', stroke = c802.ink, sw = 1.6, rx = 0, dash = ''): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '"' + (stroke ? ' stroke="' + stroke + '" stroke-width="' + sw + '"' : '') + (rx ? ' rx="' + rx + '"' : '') + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>'
const mdPPill = (cx: number, cy: number, s: string, size = 11.5, color = c802.ink): string => {
  const w = s.length * size * 0.52 + 28
  return '<rect x="' + (cx - w / 2) + '" y="' + (cy - size * 1.15) + '" width="' + w + '" height="' + size * 2.3 + '" rx="' + size * 1.15 + '" fill="#eef2ee" stroke="' + c802.teal + '" stroke-width="1.4"/><text x="' + cx + '" y="' + (cy + size * 0.42) + '" font-family="' + f802 + '" font-size="' + size + '" fill="' + color + '" text-anchor="middle" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">' + s + '</text>'
}
const mdPBadge = (cx: number, cy: number, s: string): string =>
  '<circle cx="' + cx + '" cy="' + cy + '" r="11" fill="#eef2ee" stroke="' + c802.teal + '" stroke-width="1.8"/><text x="' + cx + '" y="' + (cy + 4) + '" font-family="' + f802 + '" font-size="11" fill="' + c802.ink + '" text-anchor="middle" font-weight="700">' + s + '</text>'
const mdPPlate = (x: number, y: number, w: number, h: number, fill = c802.panel): string =>
  '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fill + '" stroke="' + c802.sep + '" stroke-width="1"/>'

// ------------------------------------------------------------------
// body figure F1 — the bracket with its eccentric load
// ------------------------------------------------------------------
const mdPF1 = (): string => {
  const g: string[] = []
  g.push(mdPTxt(450, 22, 'THE BRACKET — A LOAD THAT PULLS AND TWISTS AT THE SAME TIME', 11.5, c802.ink))
  g.push(mdPPlate(50, 38, 800, 280, '#f1f4f0'))
  // column (wall)
  g.push(mdPRect(80, 60, 50, 230, '#e7ddd0', c802.sep, 1.8))
  // bracket arm
  g.push(mdPRect(130, 140, 420, 50, '#dfe7df', c802.sep, 1.8))
  // weld group on the column face (two vertical beads)
  g.push(mdPRect(118, 80, 10, 120, '#c9d6c9', c802.teal, 2))
  g.push(mdPRect(118, 170, 10, 120, '#c9d6c9', c802.teal, 2))
  g.push(mdPHalo(150, 96, 'L = 120 each', 11, c802.ink, 'start'))
  // centroid mark
  g.push(mdPDot(400, 165, c802.teal, 6))
  g.push(mdPHalo(400, 150, 'group centroid', 11, c802.tealInk))
  // eccentric load
  g.push(mdPArrow(620, 110, 620, 220, c802.red, 3.5))
  g.push(mdPHalo(620, 96, 'P = 24,000 N', 11.5, c802.red))
  // eccentricity dimension
  g.push(mdPArrow(400, 245, 620, 245, c802.amber, 2))
  g.push(mdPArrow(620, 245, 400, 245, c802.amber, 2))
  g.push(mdPHalo(510, 262, 'e = 150 mm', 11, c802.amber))
  // twist hint
  g.push(mdPHalo(240, 300, 'the same P that pulls the group ALSO twists it: M = P*e', 11.5, c802.ink))
  return mdPSvg(900, 318, 'A bracket welded to a column with two vertical welds and an eccentric downward load 150 millimetres from the group centroid', g.join(''))
}

// ------------------------------------------------------------------
// body figure F2 — the group plan with centroid and r_max
// ------------------------------------------------------------------
const mdPF2 = (): string => {
  const g: string[] = []
  g.push(mdPTxt(450, 22, 'THE GROUP IN PLAN — CENTROID, SPAN, AND THE WORST CORNER', 11.5, c802.ink))
  g.push(mdPPlate(50, 38, 800, 280, '#f1f4f0'))
  // the two welds as vertical lines
  g.push(mdPLine(330, 90, 330, 270, c802.teal, 7))
  g.push(mdPLine(430, 90, 430, 270, c802.teal, 7))
  g.push(mdPHalo(330, 78, 'weld 1 (L = 120)', 11, c802.ink))
  g.push(mdPHalo(430, 78, 'weld 2 (L = 120)', 11, c802.ink))
  // centroid
  g.push(mdPDot(380, 180, c802.red, 6))
  g.push(mdPHalo(380, 198, 'centroid', 11, c802.red))
  // b dimension
  g.push(mdPArrow(334, 296, 426, 296, c802.amber, 1.8))
  g.push(mdPArrow(426, 296, 334, 296, c802.amber, 1.8))
  g.push(mdPHalo(380, 312, 'b = 100', 11, c802.amber))
  // r_max to top corner
  g.push(mdPLine(380, 180, 430, 90, c802.red, 2.6))
  g.push(mdPDot(430, 90, c802.red, 6))
  g.push(mdPHalo(452, 92, 'r_max = sqrt(6100) = 78.102497', 11, c802.red, 'start'))
  g.push(mdPHalo(452, 110, 'the TOP corner of either weld', 11, c802.ink, 'start'))
  // neutral axes
  g.push(mdPLine(240, 180, 520, 180, c802.sep, 1.2, '6 4'))
  g.push(mdPLine(380, 70, 380, 270, c802.sep, 1.2, '6 4'))
  g.push(mdPHalo(252, 172, 'x-axis', 10.5, c802.mid, 'start'))
  g.push(mdOTxt2())
  g.push(mdPTxt(450, 296 - 40, 'the group\u2019s polar moment J = L*b\u00b2/2 + L\u00b3/6 = 888,000 EXACT (line units)', 11, c802.tealInk))
  return mdPSvg(900, 318, 'The weld group plan view with centroid at the middle, span 100 millimetres and the worst corner 78.1 millimetres out', g.join(''))
}
// small label helper for F2 only
function mdOTxt2(): string {
  return '<text x="392" y="60" font-family="Segoe UI" font-size="10.5" fill="#6b7280" text-anchor="start" font-weight="600">y-axis</text>'
}

// ------------------------------------------------------------------
// body figure F3 — the direct vs twist vector walk at the worst point
// ------------------------------------------------------------------
const mdPF3 = (): string => {
  const g: string[] = []
  g.push(mdPTxt(450, 22, 'AT THE WORST POINT — ONE SHEAR DOWN, ONE SHEAR SIDEWAYS', 11.5, c802.ink))
  g.push(mdPPlate(50, 38, 800, 270, '#f1f4f0'))
  // zoom on the top corner of weld 2
  g.push(mdPCirc(330, 150, 122, '#f7fafc', c802.sep, 1.2))
  g.push(mdPDot(330, 150, c802.red, 7))
  g.push(mdPHalo(330, 130, 'the top corner', 11, c802.red))
  // direct shear (vertical, down)
  g.push(mdPArrow(330, 150, 330, 250, c802.teal, 3.5))
  g.push(mdPHalo(344, 268, "tau' = 23.573786 (down)", 11, c802.tealInk, 'start'))
  // twist shear (horizontal, outward)
  g.push(mdPArrow(330, 150, 480, 150, c802.amber, 3.5))
  g.push(mdPHalo(376, 140, "tau'' = 74.642089 (sideways)", 11, c802.amber, 'start'))
  // resultant
  g.push(mdPArrow(330, 150, 470, 244, c802.red, 3.5))
  g.push(mdPHalo(486, 250, 'tau_max = 78.276209', 11.5, c802.red, 'start'))
  // perpendicular note
  g.push(mdPRect(600, 84, 200, 144, '#eef2ee', c802.teal, 1.6, 8))
  g.push(mdPHalo(700, 116, 'why the simple', 11, c802.tealInk))
  g.push(mdPHalo(700, 136, 'square-root law:', 11, c802.tealInk))
  g.push(mdPHalo(700, 166, "the two shears", 11, c802.ink))
  g.push(mdPHalo(700, 186, 'meet at 90 degrees', 11, c802.ink))
  g.push(mdPHalo(700, 216, 'at THIS corner', 11, c802.ink))
  g.push(mdPTxt(450, 300, 'direct shear points down everywhere; the twist shear circles the centroid — at the top corner they are perpendicular', 11, c802.mid))
  return mdPSvg(900, 318, 'The vector composition at the worst corner: direct shear down 23.57, twist shear sideways 74.64, resultant 78.28', g.join(''))
}

// ------------------------------------------------------------------
// body figure F4 — the perpendicular composition triangle
// ------------------------------------------------------------------
const mdPF4 = (): string => {
  const g: string[] = []
  g.push(mdPTxt(450, 22, 'THE COMPOSITION TRIANGLE — PYTHAGORAS AT THE CORNER', 11.5, c802.ink))
  g.push(mdPPlate(50, 38, 800, 250, '#f1f4f0'))
  g.push(mdPLine(200, 220, 200, 120, c802.teal, 4))
  g.push(mdPLine(200, 120, 620, 120, c802.amber, 4))
  g.push(mdPLine(200, 220, 620, 120, c802.red, 4))
  g.push(mdPHalo(214, 170, "tau'", 12, c802.tealInk, 'start'))
  g.push(mdPHalo(410, 108, "tau''", 12, c802.amber))
  g.push(mdPHalo(400, 190, 'tau_max = sqrt(tau\u2019\u00b2 + tau\u2019\u2019\u00b2)', 12, c802.red))
  g.push(mdOHalo3())
  g.push(mdPHalo(700, 230, '= 78.276209 N/mm\u00b2', 11.5, c802.red))
  g.push(mdPTxt(450, 280, 'the right angle is not luck — it is the geometry of the top corner; the worst point composes honestly', 11, c802.mid))
  return mdPSvg(900, 296, 'The right triangle composing the two shear components into the resultant 78.276 newtons per square millimetre', g.join(''))
}
function mdOHalo3(): string {
  return '<text x="700" y="200" font-family="Segoe UI" font-size="11.5" fill="#1f2937" text-anchor="start" font-weight="600" paint-order="stroke" stroke="#ffffff" stroke-width="3">sqrt(23.573786\u00b2 + 74.642089\u00b2)</text>'
}

// ------------------------------------------------------------------
// body figure F5 — the size walk bars
// ------------------------------------------------------------------
const mdPF5 = (): string => {
  const g: string[] = []
  g.push(mdPTxt(450, 22, 'THE SIZE WALK — h 6 TO h 10 BUYS THE MARGIN BACK', 11.5, c802.ink))
  g.push(mdPPlate(50, 38, 800, 260, '#f1f4f0'))
  const bars: [string, number, string, string][] = [
    ["tau' (h 6)", 23.573786, '#dcead9', 'direct, down'],
    ["tau'' (h 6)", 74.642089, '#e7ddd0', 'twist, sideways'],
    ['tau_max (h 6)', 78.276209, '#f6d5cf', 'n = 1.226426 — thin'],
    ['tau_max (h 10)', 46.965725, '#dcead9', 'n = 2.044044 — signed'],
  ]
  let y = 70
  for (const [name, v, fill, detail] of bars) {
    g.push(mdPRect(220, y, v / 80 * 380, 38, fill, c802.sep, 1.6))
    g.push(mdPHalo(226, y + 24, name, 11.5, c802.ink, 'start'))
    g.push(mdOTxt3())
    g.push(mdPTxt(680, y + 24, detail, 10.5, c802.mid, 'start'))
    y += 48
  }
  g.push(mdPLine(600, 62, 600, 250, c802.red, 2, '6 4'))
  g.push(mdPHalo(604, 58, 'tau_allow = 96', 10.5, c802.red, 'start'))
  g.push(mdPTxt(450, 286, 'both shears scale 1/t — the throat is the group\u2019s whole currency', 11, c802.mid))
  return mdPSvg(900, 300, 'The size walk bars: the two shears and the resultant at h 6 versus the resultant at h 10 with the allowable line', g.join(''))
}
function mdOTxt3(): string {
  return ''
}

// ------------------------------------------------------------------
// body figure F6 — the load walk line
// ------------------------------------------------------------------
const mdPF6 = (): string => {
  const g: string[] = []
  g.push(mdPTxt(450, 22, 'THE LOAD WALK — HOW MUCH P THE h-6 GROUP HONESTLY CARRIES', 11.5, c802.ink))
  g.push(mdPPlate(50, 38, 800, 238, '#f1f4f0'))
  g.push(mdPArrow(120, 230, 120, 60, c802.mid, 1.8))
  g.push(mdPArrow(120, 230, 760, 230, c802.mid, 1.8))
  g.push(mdPHalo(104, 70, 'tau_max', 11, c802.mid))
  g.push(mdPHalo(766, 246, 'P (N)', 11, c802.mid))
  // stress grows linearly with P: tau_max = 78.276209 at 24000; 96 at 29434.23
  g.push(mdPLine(120, 168, 700, 92, c802.teal, 3))
  g.push(mdPDot(480, 130, c802.teal, 6))
  g.push(mdPHalo(492, 126, 'our walk: 24,000 -> 78.276209', 11, c802.ink, 'start'))
  const x96 = 120 + (29434.230747 / 30000) * 580
  const y96 = 230 - (96 / 110) * 170
  g.push(mdPDot(x96, y96, c802.red, 6))
  g.push(mdPHalo(x96, y96 + 22, '29,434.230747 -> 96.0', 11, c802.red))
  g.push(mdPLine(120, 230 - (96 / 110) * 170, 760, 230 - (96 / 110) * 170, c802.red, 1.6, '6 4'))
  g.push(mdPHalo(700, 230 - (96 / 110) * 170 - 10, 'the allowable ceiling', 10.5, c802.red, 'end'))
  g.push(mdPTxt(450, 288, 'stress is linear in P — the margin trades place for load, and the line prices the trade', 11, c802.mid))
  return mdPSvg(900, 304, 'The load walk line rising to the allowable ceiling at 29434 newtons for the h 6 group', g.join(''))
}

export const lessonMd404: Lesson = {
  id: 'md-eccentric-weld-groups',
  number: '4.4',
  title: 'Eccentric Loads on Weld Groups',
  concepts: ['eccentric load', 'weld group', 'centroid', 'direct shear', 'secondary shear', 'polar moment', 'resultant', 'factor of safety'],
  objectives: [
    'Meet the chapter\u2019s last honest complication: a load applied OFF the weld group\u2019s centroid pulls AND twists at once — M = P*e is the twist.',
    'Split the load honestly: direct shear tau\u2019 = P/A = 23.573786 N/mm\u00b2 everywhere (down), and secondary shear tau\u2019\u2019 = M*r/(J*t) growing with distance from the centroid.',
    'Price the group\u2019s geometry on OUR register: throat 4.242 EXACT, area 1,018.08 EXACT, line polar moment J = 888,000 EXACT, worst corner r_max = 78.102497.',
    'Compose the worst point honestly: tau\u2019 down and tau\u2019\u2019 sideways meet at 90 degrees — tau_max = sqrt(tau\u2019\u00b2 + tau\u2019\u2019\u00b2) = 78.276209 N/mm\u00b2.',
    'Report the margin and fix it: n = 1.226426 is SAFE but thin; the size walk to h = 10 buys n = 2.044044, and the load walk prices P_max = 29,434.230747 N.',
    'Close the chapter: the bolt\u2019s clamp, the rivet\u2019s census, the throat\u2019s price, and now the group\u2019s twist — one family, four honest arithmetics.',
  ],
  prerequisites: ['md-fillet-butt-welds'],
  sources: ['eng-md-ch4-shigley-ch89', 'eng-md-ch4-weld-web', 'gate-2026-me-syllabus'],
  blocks: [
    /* ==================== section 1: the one-handle pot ==================== */
    { kind: 'heading', text: 'The pot held by one handle' },
    { kind: 'para', text: 'Carry a heavy pot of soup with both handles and the work is shared, friendly, even. Now carry it by ONE handle near the body: that handle strains a little more, and the FAR handle — holding empty air — strains most of all. Distance turns a straight pull into a twist. That is the whole physics of this lesson, held in one kitchen picture: a weld group is a family of handles bolted (welded) to a bracket, and if the load arrives OFF the family\u2019s center, the handles near the load relax while the far ones pay the twist\u2019s premium. Every eccentric weld-group question is the pot question: where is the center, how big is the twist, and which handle pays the most?' },
    { kind: 'para', text: 'The lesson\u2019s cast is assembled from everything chapter 4 built. The bracket carries a load P — but applied at an ECCENTRICITY e from the group\u2019s centroid, not through it. That single geometric fact splits the load\u2019s work in two: the same P that PULLS the group (direct shear, shared evenly like 4.3\u2019s lap pair) also TWISTS it (a moment M = P*e, spinning the whole group about its centroid). The bolt lesson\u2019s discipline returns as a habit — split the problem before computing — and the rivet lesson\u2019s census habit returns as honesty: no single number governs until the two shear components are composed at the group\u2019s WORST point.' },
    { kind: 'para', text: 'OUR register declares the whole stage once, and every number below rides it. The group: two vertical fillet welds, each L = 120 mm long, separated by b = 100 mm, laid with leg h = 6 mm — so each bead\u2019s throat is t = 0.707*6 = 4.242 mm EXACT, and the group\u2019s total weld area is A = 2*L*t = 2*120*4.242 = 1,018.08 mm\u00b2 EXACT. The load: P = 24,000 N applied at e = 150 mm from the centroid. The allowable, carried from 4.3: tau_w = 96 MPa in throat shear. The question the lesson answers with those numbers: what is the group\u2019s WORST stress, and does 96 still cover it?' },
    { kind: 'figure', caption: 'The bracket — the load that pulls and twists at once, 150 mm off the group centroid', svg: mdPF1() },
    { kind: 'callout', tone: 'definition', title: 'The eccentric weld group\u2019s split', text: 'A load P applied at eccentricity e from a weld group\u2019s centroid is replaced by (1) the same P acting THROUGH the centroid — producing direct shear tau\u2019 = P/A over the group\u2019s weld area — plus (2) a twisting moment M = P*e about the centroid — producing secondary shear tau\u2019\u2019 = M*r/(J*t) that grows linearly with the distance r from the centroid. The group\u2019s worst stress is the honest composition of the two at the farthest weld point. In five-year-old words: one handle carries the pot\u2019s weight; every handle also feels the spin — and the handle farthest from the center feels the spin hardest.' },
    { kind: 'terms', items: [
      { term: 'eccentricity (e)', def: 'the perpendicular distance from the group\u2019s centroid to the load\u2019s line of action — the geometry fact that creates the twist.' },
      { term: 'centroid', def: 'the weld group\u2019s balancing point — for our symmetric pair, the midpoint between the beads; moments are taken about it.' },
      { term: 'direct shear (tau\u2019)', def: 'the even share: P spread over the group\u2019s weld area, pointing along the load — same everywhere in the group.' },
      { term: 'secondary shear (tau\u2019\u2019)', def: 'the twist\u2019s share: M*r/(J*t), zero at the centroid, growing with distance r — the far handles\u2019 premium.' },
      { term: 'line method', def: 'the classical treatment that prices each weld as a LINE of unit thickness — polar moment in line units, then divided by the throat.' },
      { term: 'polar moment (J)', def: 'the group\u2019s twist-resistance: J = L*b\u00b2/2 + L\u00b3/6 for two vertical welds — the bigger J, the smaller the twist\u2019s stress.' },
      { term: 'r_max', def: 'the farthest weld point from the centroid — sqrt(6100) = 78.102497 mm here, the TOP corner of either bead: where the twist pays most.' },
      { term: 'composition', def: 'adding the two shear components at the worst point as VECTORS — perpendicular here, so the square-root law decides.' },
    ] },
    /* ==================== section 2: the geometry ==================== */
    { kind: 'heading', text: 'The group\u2019s geometry, priced once' },
    { kind: 'para', text: 'Before any stress, the group needs its shape facts, and the honest method is the LINE method: treat each weld bead as a line segment (its length), with the throat entering at the end when areas and stresses are priced. For our symmetric pair the centroid is easy — the midpoint between the beads, at the beads\u2019 vertical middle. The beads\u2019 span b = 100 sets how far each line sits from the centroid (50 mm each side), and the bead length L = 120 sets how far its ends reach (60 mm above and below). The worst corner is thus at horizontal distance 50 and vertical distance 60 from the centroid: r_max = sqrt(50\u00b2 + 60\u00b2) = sqrt(6100) = 78.102497 mm — a corner of either bead, top or bottom by symmetry; we price the top.' },
    { kind: 'para', text: 'The group\u2019s twist resistance is its POLAR MOMENT about the centroid — the line method\u2019s J. Each vertical weld line of length L sitting at horizontal distance b/2 from the centroid contributes two pieces: its own area times the square of its offset (the transport term, L*(b/2)\u00b2) plus its own length\u00b3 over twelve (the line\u2019s self-term, L\u00b3/12). Two welds together: J = 2*L*(b/2)\u00b2 + 2*(L\u00b3/12) = L*b\u00b2/2 + L\u00b3/6. OUR walk: 120*100\u00b2/2 = 600,000 plus 120\u00b3/6 = 288,000 — J = 888,000 EXACT in line units (mm\u00b3). Read J\u2019s two terms as advice: the SPAN term (600,000) rewards spreading the group wide, and the LENGTH term (288,000) rewards making the beads long — both levers buy twist resistance, and the span lever buys more of it per millimetre.' },
    { kind: 'figure', caption: 'The group in plan — centroid at the middle, span 100, worst corner 78.102497 mm out, J = 888,000 EXACT', svg: mdPF2() },
    { kind: 'table', caption: 'The group\u2019s stage — every geometry number declared once', head: ['quantity', 'symbol', 'value', 'where it comes from'], rows: [
      ['bead length', 'L', '120 mm', 'declared — each vertical weld'],
      ['bead span', 'b', '100 mm', 'declared — center to center'],
      ['weld leg', 'h', '6 mm', 'declared — inside 4.3\u2019s fences'],
      ['throat', 't', '4.242 mm EXACT', '0.707*6 — the 4.3 law'],
      ['weld area', 'A', '1,018.08 mm\u00b2 EXACT', '2*L*t — both beads\u2019 throats'],
      ['polar moment (line)', 'J', '888,000 EXACT', 'L*b\u00b2/2 + L\u00b3/6'],
      ['worst corner', 'r_max', '78.102497 mm', 'sqrt(50\u00b2 + 60\u00b2) = sqrt(6100)'],
      ['load and eccentricity', 'P, e', '24,000 N, 150 mm', 'declared — the machine\u2019s demand'],
      ['twisting moment', 'M', '3,600,000 N\u00b7mm EXACT', 'P*e'],
      ['allowable', 'tau_w', '96 MPa', 'carried from 4.3'],
    ] },
    { kind: 'derivation', title: 'The polar moment of the pair — the line method, derived once', statement: 'J prices how stubbornly the group resists being spun about its centroid: each weld line contributes its offset’s square times its length, plus its own length-cubed self-term.', steps: [
      { label: 'what J means', explanation: 'the twist’s stress at a point grows with its distance r from the centroid and the moment M, divided by the group’s twist stiffness J — the bigger J, the smaller every twist stress.' },
      { label: 'the transport term', explanation: 'each vertical weld line sits at horizontal distance b/2 from the centroid: its length L times that offset squared gives L*(b/2)² — the lever-arm contribution of being FAR from the center.' },
      { label: 'the self term', explanation: 'each line also resists spin about its OWN middle: length cubed over twelve (L³/12) — the contribution of its own extent along the spin’s circle.' },
      { label: 'sum the pair', explanation: 'two welds: J = 2*L*(b/2)² + 2*(L³/12) = L*b²/2 + L³/6 — the two-lever formula the table declared.' },
      { label: 'our walk', explanation: '120*100²/2 = 600,000 (span) + 120³/6 = 288,000 (length) = 888,000 EXACT in line units (mm³); the throat divides at stress time, restoring honest units.' },
      { label: 'the lever ranking', explanation: 'the span term carries 68 percent of J on our pair — spreading the group wide is the twist’s master lever, and it compounds as the SQUARE of the span.' },
    ], result: 'J = L*b²/2 + L³/6 = 888,000 EXACT for our pair — the transport term dominating, the span lever compounding as b².' },
    { kind: 'para', text: 'The derivation’s lever ranking is worth one more paragraph of respect, because it quietly reorders the whole design conversation. Students arrive expecting the THROAT to be the answer to everything — chapter 4.3 taught the throat’s counter, after all — but the twist’s arithmetic ranks GEOMETRY first: the span term (which grows as the square of the group’s width) bought two-thirds of our J, and doubling the span would nearly quadruple it while the throat lever multiplies its savings only linearly. The honest design sequence for a thin-margin eccentric group is therefore: shrink the eccentricity if the service allows (the twist’s source), then SPREAD the group (the square lever), and only then spend the throat (the linear lever). The torch is the most expensive fix in the shop; geometry is the cheapest — and J’s two terms are the receipt that proves it.' },
    /* ==================== section 3: the split and the walk ==================== */
    { kind: 'heading', text: 'The split: one load, two shears' },
    { kind: 'para', text: 'Now split the load, exactly as the definition promised. Part one, the PULL: P = 24,000 N acting through the centroid spreads evenly over the group\u2019s weld area — tau\u2019 = P/A = 24,000/1,018.08 = 23.573786 N/mm\u00b2, pointing DOWN (along the load) at every point of both beads, absolutely uniform. This is 4.3\u2019s lap-pair arithmetic wearing a group\u2019s clothes: area times allowable, no geometry premium. Part two, the TWIST: M = P*e = 24,000*150 = 3,600,000 N\u00b7mm EXACT spinning the group about its centroid. The twist\u2019s shear at any point a distance r out: tau\u2019\u2019 = M*r/(J*t) — the moment\u2019s leverage divided by the group\u2019s twist resistance and the throat. At the worst corner: tau\u2019\u2019 = 3,600,000*78.102497/(888,000*4.242) = 74.642089 N/mm\u00b2, pointing PERPENDICULAR to the radius — horizontal at the top corner, because the twist pushes sideways as it spins.' },
    { kind: 'para', text: 'Pause and read the two numbers like a doctor, because their ratio IS the lesson. Direct shear: 23.573786, everywhere, the polite part. Twist shear: 74.642089 at the corner, three times the direct share — the eccentricity\u2019s premium, and the reason the whole lesson exists. A concentric bracket (e = 0) would carry only the polite part; our e = 150 multiplied the demand by M and the corner multiplied it again by r_max. The design moral already glows through the arithmetic: eccentricity is not a detail — it is a stress MULTIPLIER, and the honest designer either shrinks e (move the load\u2019s line toward the centroid) or grows J (spread the group) before growing anything else.' },
    { kind: 'figure', caption: 'At the worst corner — one shear down (23.573786), one shear sideways (74.642089), and their resultant', svg: mdPF3() },
    /* ==================== section 4: the composition ==================== */
    { kind: 'heading', text: 'The composition: Pythagoras at the corner' },
    { kind: 'para', text: 'The two shears meet at the worst corner as VECTORS, and their geometry is the lesson\u2019s gift: the direct shear points DOWN (along the load) everywhere, while the twist shear points PERPENDICULAR to its radius — and at the top corner of a vertical weld, that perpendicular direction is HORIZONTAL. Down meets sideways at 90 degrees. Perpendicular vectors compose by the square-root law — Pythagoras, the oldest tool in the shelf: tau_max = sqrt(tau\u2019\u00b2 + tau\u2019\u2019\u00b2) = sqrt(23.573786\u00b2 + 74.642089\u00b2) = sqrt(555.72 + 5571.44) = sqrt(6127.16) = 78.276209 N/mm\u00b2. Not luck and not convenience — the right angle is the GEOMETRY of a vertical weld\u2019s top corner under a vertical load: the composition law here is exact, and the corner is the place to apply it because both components peak there together.' },
    { kind: 'para', text: 'The margin, honestly: n = tau_w/tau_max = 96/78.276209 = 1.226426. The verdict has two words and both matter: SAFE — 96 covers 78.276209, the group survives the demand; and THIN — 1.23 is not a margin a fatigue-conscious designer loves (chapter 3\u2019s alphabet would ask hard questions about the corner\u2019s spectrum). The honest engineering response is not to shrug at legal-but-thin but to BUY margin, and the group offers exactly two levers, same as always: geometry (grow J or shrink e) and the throat (grow h). The next section walks the throat lever because it is the shop\u2019s cheapest honest fix.' },
    { kind: 'figure', caption: 'The composition triangle — sqrt(23.573786\u00b2 + 74.642089\u00b2) = 78.276209; n = 1.226426, safe but thin', svg: mdPF4() },
    { kind: 'callout', tone: 'theorem', title: 'The composition law at the worst corner', text: 'At the farthest weld point, the direct shear tau\u2019 (along the load) and the secondary shear tau\u2019\u2019 (perpendicular to the radius) compose as perpendicular vectors: tau_max = sqrt(tau\u2019\u00b2 + tau\u2019\u2019\u00b2). For a vertical weld pair under a vertical eccentric load, the two components meet at EXACTLY 90 degrees at the top and bottom corners — the square-root law is exact, not an approximation. In five-year-old words: one push straight down, one push straight sideways — the corner feels their team, and the team is stronger than either alone but weaker than their simple sum.' },
    { kind: 'example', title: 'Concentric versus eccentric — the same group, the two lives', steps: [
      'Run the SAME bracket twice: first with the load’s line through the centroid (e = 0), then at our e = 150.',
      'Concentric: M = 0 — no twist at all. The whole group carries only tau’ = 23.573786, and the margin is n = 96/23.573786 = 4.072229.',
      'Eccentric at 150: tau’ stays 23.573786 (the direct share is e-blind) but the corner adds tau’’ = 74.642089 — tau_max 78.276209, n = 1.226426.',
      'Read the two margins as the price list of eccentricity: 4.07 to 1.23 — the SAME welds, the SAME load size, one moved line of action.',
      'Hence the design rule that precedes all levers: move the load’s line toward the centroid FIRST — every millimetre of e removed is twist bought back at zero material cost.',
      'When the service fixes the line (a shaft must land where the coupling sits, a pipe where the flange is), only then spend geometry and throat — the walks of the next section.',
      'The example’s law: eccentricity is not a stress INCREASE, it is a stress MULTIPLIER with a receipt — and the receipt’s first line is always e itself.',
    ] },
    /* ==================== section 5: the two walks ==================== */
    { kind: 'heading', text: 'The size walk and the load walk' },
    { kind: 'para', text: 'The throat lever first, because it is the shop\u2019s one-line fix. Both shears carry the throat in their denominators — tau\u2019 = P/A with A = 2*L*t, and tau\u2019\u2019 = M*r/(J*t) — so BOTH scale exactly as 1/t, and growing the leg from h = 6 (t = 4.242) to h = 10 (t = 0.707*10 = 7.07 mm EXACT) divides the whole stress picture by 7.07/4.242. The walk: tau\u2019 falls to 23.573786*4.242/7.07 = 14.144272; tau\u2019\u2019 falls to 74.642089*4.242/7.07 = 44.785254; the composition gives tau_max = sqrt(14.144272\u00b2 + 44.785254\u00b2) = 46.965725; the margin climbs to n = 96/46.965725 = 2.044044. One number on the drawing — six millimetres to ten — and the verdict moves from safe-but-thin to signed-with-conviction. Check the fences from 4.3 as you spend the lever: h = 10 still sits under the thinner plate\u2019s thickness and comfortably over the 3 mm floor.' },
    { kind: 'para', text: 'The load lever second, because the question every reviewer eventually asks is "how MUCH does it carry?" — and the answer rides the linearity. Stress grows exactly linearly in P (both components are proportional to P through M and A), so the P that lands tau_max exactly on the allowable is the simple proportion: P_max = 96/78.276209*24,000 = 29,434.230747 N. That is the h-6 group\u2019s honest certificate: carry up to 29,434.230747 N at this eccentricity and the worst corner touches exactly 96; carry more and the corner exceeds it, linearly. The two walks together are the group\u2019s whole design language: spend the throat when the machine is fixed (the size walk), or declare the certificate when the group is fixed (the load walk) — and never confuse which one is being traded.' },
    { kind: 'figure', caption: 'The size walk — h 6 to h 10 divides every stress by 1.67; n climbs 1.226426 to 2.044044', svg: mdPF5() },
    { kind: 'figure', caption: 'The load walk — the h-6 group\u2019s honest certificate: 29,434.230747 N at this eccentricity', svg: mdPF6() },
    { kind: 'example', title: 'The certificate, read as a reviewer would', steps: [
      'The drawing arrives: two h-6 fillets, L = 120, b = 100, bracket carrying P = 24,000 N at e = 150 — reviewer\u2019s first question: which point governs?',
      'The centroid is the beads\u2019 midpoint; the farthest point is the top (or bottom) corner: r_max = sqrt(50\u00b2 + 60\u00b2) = 78.102497 mm — quote it before any stress.',
      'The split: tau\u2019 = 24,000/1,018.08 = 23.573786 down; M = 3,600,000 EXACT twisting; tau\u2019\u2019 = 74.642089 sideways at the corner — the twist owns the picture.',
      'The composition: the two are perpendicular at that corner — sqrt of squares gives 78.276209; Pythagoras, exact, no approximation.',
      'The margin: 96/78.276209 = 1.226426 — SAFE but thin; the honest reviewer says so in exactly those words.',
      'The recommendation, cheapest first: h to 10 (n = 2.044044), or shrink e, or spread b (the J-lever: the span term bought 600,000 of the 888,000).',
      'The certificate either way: at h 6 the group honestly carries 29,434.230747 N at this eccentricity — the line the shop signs.',
    ] },
    /* ==================== section 6: honesty + the chapter close ==================== */
    { kind: 'heading', text: 'The honesty section, and the family\u2019s close' },
    { kind: 'para', text: 'The line method\u2019s honest edges, named as the chapter\u2019s habit demands. It prices welds as LINES: correct to a first order for thin throats on compact groups, and the throat division at the end restores the units honestly. It treats the TWIST as torsion about the centroid: for groups whose welds are compact (ours), the classical J walk is the standard treatment; codes also price large groups section-by-section in torsion and bending separately (named — Shigley\u2019s 9.3 and 9.4 are those treatments — and not reproduced here). It assumes the bracket is stiff enough to hold its shape while the group deforms: a floppy bracket redistributes load and the clean split blurs. And the rivet-group parallel deserves its one line: an eccentrically loaded RIVET group walks the same split (direct share plus twist share, composed at the farthest fastener) — the census habit travels well; only the section arithmetic changes from throats to pin areas.' },
    { kind: 'para', text: 'Now close the family, because this lesson ends chapter 4 and the four answers deserve one breath together. 4.1 stretched the bolt: the clamp, the joint diagram, C = 0.2 EXACT on our register, the amplitude divided five-fold — the removable joint\u2019s whole discipline between a floor and a cliff. 4.2 counted the rivet\u2019s census: tear 5/7, shear 0.269279, bear 3/7 — the permanent pin\u2019s honest minimum, and the mode flip that taught balance. 4.3 priced the weld\u2019s throat: 0.707*h = 5.656 EXACT on the h-8 bead, the lap pair\u2019s 108,595.2, the butt\u2019s full-parent 144,000 — continuity bought at the throat\u2019s counter. And 4.4 twisted the group: tau\u2019 23.573786 plus tau\u2019\u2019 74.642089 composed to 78.276209, the margin 1.226426 made honest by the size walk\u2019s 2.044044. Four arithmetics, one habit — split the load, price the honest section, compose at the worst point, and never ship a number without its margin.' },
    { kind: 'para', text: 'And the shelf\u2019s road ahead, one honest sentence: chapter 4\u2019s joints connect the parts chapter 5 will SHAFT together — the next chapter walks the shaft design equation, its keys and couplings, where the machine\u2019s torque actually flows between the members this chapter joined. The joints\u2019 habit travels: declare the register, split the load, price the section, compose honestly, sign the margin. Wherever the shelf goes next, the discipline is already whole.' },
    { kind: 'list', items: [
      'Declare the stage once: L 120, b 100, h 6, t 4.242 EXACT, A 1,018.08 EXACT, J 888,000 EXACT, P 24,000 at e 150.',
      'Split before computing: tau\u2019 = P/A = 23.573786 down, everywhere; M = P*e = 3,600,000 EXACT twisting about the centroid.',
      'Find the honest worst point first: r_max = sqrt(6100) = 78.102497 — the top corner of either bead.',
      'Price the twist\u2019s premium there: tau\u2019\u2019 = M*r_max/(J*t) = 74.642089 — three times the direct share; the eccentricity is a stress MULTIPLIER.',
      'Compose as vectors: perpendicular at that corner — tau_max = sqrt(tau\u2019\u00b2 + tau\u2019\u2019\u00b2) = 78.276209, the square-root law exact by geometry.',
      'Report the margin in two words: SAFE but thin (n = 1.226426) — legal is not the same as loved.',
      'Spend the cheapest lever first: the size walk to h 10 buys n = 2.044044; the load walk prices the h-6 certificate at 29,434.230747 N.',
      'Keep the census habit: geometry levers (spread b, grow J) and load levers (shrink e) before any throat is spent.',
    ] },
    { kind: 'para', text: 'One more honest paragraph on the units discipline, because the line method’s two-stage bookkeeping is where students lose their footing. The J of 888,000 is priced in LINE units — millimetres cubed of weld LINE, not of throat area. The twist formula then divides by the throat once, at the end: tau’’ = M*r/(J*t). Keep the stages distinct and the units audit themselves: M in N·mm, r in mm, J in mm³ of line, t in mm — N·mm*mm/(mm³*mm) = N/mm², honest stress at the finish line. Fold the throat in early (pretend J includes it) and the units still work, but the geometry and the throat stop being separable levers — and the whole point of the two walks was that they are separable, because the shop prices geometry in millimetres of layout and the throat in millimetres of bead, on different days, with different tools.' },
    { kind: 'para', text: 'The inspection note completes the honesty section with the group’s real-world signature. A concentric group wears evenly; an eccentric group wears in a GRADIENT — the far corners’ paint creases first, the near beads’ seams stay clean, and the twist’s fatigue signature (if the load cycles) lives exactly where this lesson computed it: at the top and bottom corners of the far beads. So the inspector walks the arithmetic’s map: the corner r_max named, the crack-or-crease expected there first, the composition’s verdict (two words) re-derived from the service load. A group whose inspection history matches its arithmetic is a group whose drawing was honest; one whose wear surprises the map is a drawing whose centroid or load line was guessed. The map and the metal agree — or the review is not done.' },
    { kind: 'para', text: 'The reviewer’s checklist deserves its own paragraph, because eccentric groups are where reviews catch real trouble. Ask for the centroid first — a wrong centroid poisons every downstream number. Ask which point governs and WHY (both components must peak there; if the claimed worst point is not the farthest, the claim is wrong). Ask whether the composition angle was verified (perpendicular at the vertical corners, general elsewhere — the seat’s most copied shortcut misapplied). Ask what the margin’s two words are, and what lever bought them. And ask for the certificate: the P that lands the corner exactly on the allowable — every eccentric group should ship with that one number, because it is the line between service and overload, priced once and signed.' },
    { kind: 'callout', tone: 'exam', title: 'The exam frame of the eccentric group', text: 'The examiner’s four moves, in order: geometry (centroid, r_max, J — quoted EXACT), split (tau’ = P/A, M = P*e, tau’’ = M*r/(J*t)), compose (perpendicular at the corners — sqrt of squares; tau_max quoted), and judge (the two-word verdict plus the lever that would buy margin, priced). Every eccentric-group question is some ordering of these four; the discipline is doing them in order, quoting the register’s strings exactly, and never composing before the geometry is declared.' },
    { kind: 'para', text: 'The family’s habits, carried once more into the exercises below, in the order the reviewer taught: declare, split, compose, judge. Declare the register’s strings EXACT — 4.242, 1,018.08, 888,000, 78.102497, 3,600,000, 23.573786, 74.642089, 78.276209, 1.226426, 2.044044, 29,434.230747 — because the chapter’s whole credibility lives in digits that were pinned by an engine before any prose was written. Split before composing, compose before judging, and never let a lever’s arithmetic blur which lever it was. The exercises walk every lever twice — once for the number, once for the habit — because the seat’s real deliverable is not the bracket; it is the reviewer the reader is becoming.' },
    /* ==================== exercises ==================== */
    { kind: 'exercises', title: 'Practice — seat 4.4', sets: [
      { level: 'L1', questions: [
        { q: 'What does eccentricity do to a weld group\u2019s load, in one sentence with the two pieces named?',
          solution: [
            'Sol. An eccentric load arrives OFF the group\u2019s centroid.',
            'Now, it splits into the same P through the centroid (direct shear) plus a twist M = P*e about the centroid (secondary shear).',
            'So, the group is pulled and spun at once.',
            'Hence the worst point feels both — and the farthest point feels the spin hardest.',
            '∴ Pull plus twist: the eccentricity\u2019s two-part tax.',
          ], answer: 'Eccentricity splits P into direct shear (through the centroid) plus a twist M = P*e — pull and spin at once.' },
        { q: 'Compute M for P = 24,000 N at e = 150 mm, and say which part of the group\u2019s geometry resists it.',
          solution: [
            'Sol. The twisting moment is M = P*e.',
            'Now, M = 24,000*150 = 3,600,000 N\u00b7mm EXACT.',
            'So, the resistance is the group\u2019s polar moment J about the centroid.',
            'Hence J = L*b\u00b2/2 + L\u00b3/6 = 888,000 EXACT on our pair — the span and length levers, priced.',
            '∴ M = 3,600,000 EXACT, resisted by J = 888,000 EXACT.',
          ], answer: 'M = 24,000*150 = 3,600,000 N\u00b7mm EXACT; the group\u2019s J = 888,000 EXACT resists the twist.' },
        { q: 'Where is the worst point of our two-bead group, and what two distances build it?',
          solution: [
            'Sol. The worst point is the farthest weld material from the centroid.',
            'Now, that is the TOP (or bottom) corner of either bead: half-span 50 mm horizontally, half-length 60 mm vertically.',
            'So, r_max = sqrt(50\u00b2 + 60\u00b2) = sqrt(6100) = 78.102497 mm.',
            'Hence both shear components peak together there — direct (uniform) and twist (grows with r).',
            '∴ The top corner at r_max = 78.102497 mm governs the group.',
          ], answer: 'The top/bottom corner of either bead: sqrt(50\u00b2 + 60\u00b2) = 78.102497 mm — both components peak there.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Compute the group\u2019s weld area and the direct shear tau\u2019 on OUR register.',
          solution: [
            'Sol. Each bead\u2019s throat: t = 0.707*6 = 4.242 mm EXACT.',
            'Now, the area: A = 2*L*t = 2*120*4.242 = 1,018.08 mm\u00b2 EXACT.',
            'So, the direct share: tau\u2019 = P/A = 24,000/1,018.08 = 23.573786 N/mm\u00b2.',
            'Hence it points down, uniformly, at every point of both beads — the polite part of the split.',
            '∴ A = 1,018.08 EXACT; tau\u2019 = 23.573786.',
          ], answer: 'A = 2*120*4.242 = 1,018.08 mm\u00b2 EXACT; tau\u2019 = 24,000/1,018.08 = 23.573786 N/mm\u00b2, uniform and downward.' },
        { q: 'Price the twist shear at the worst corner: tau\u2019\u2019 = M*r_max/(J*t).',
          solution: [
            'Sol. The walk: tau\u2019\u2019 = 3,600,000*78.102497/(888,000*4.242).',
            'Now, the numerator: 3,600,000*78.102497 = 281,168,988.3; the denominator: 888,000*4.242 = 3,766,896.',
            'So, tau\u2019\u2019 = 74.642089 N/mm\u00b2 — the twist\u2019s premium at the corner.',
            'Hence it points perpendicular to the radius: horizontal at the top corner of a vertical bead.',
            '∴ tau\u2019\u2019 = 74.642089 N/mm\u00b2, sideways.',
          ], answer: 'tau\u2019\u2019 = 3,600,000*78.102497/(888,000*4.242) = 74.642089 N/mm\u00b2 — perpendicular to the radius, horizontal there.' },
        { q: 'Compose the worst stress and the margin: what is tau_max and n against tau_w = 96?',
          solution: [
            'Sol. The two components are perpendicular at that corner — Pythagoras composes them.',
            'Now, tau_max = sqrt(23.573786\u00b2 + 74.642089\u00b2) = 78.276209 N/mm\u00b2.',
            'So, n = 96/78.276209 = 1.226426.',
            'Hence the verdict in two words: SAFE but thin — 96 covers the corner with barely a quarter of itself to spare.',
            '∴ tau_max = 78.276209; n = 1.226426.',
          ], answer: 'tau_max = sqrt(23.573786\u00b2 + 74.642089\u00b2) = 78.276209 N/mm\u00b2; n = 96/78.276209 = 1.226426 — safe but thin.', figures: [{ caption: 'the read drawn: direct shear and torsion composed at the far corner — tau-direct 23.573786 and tau-torsion 74.642089 compose to tau_max 78.276209 N/mm2, n = 1.226426, safe but thin', svg: mdPS1() }] },
      ] },
      { level: 'L3', questions: [
        { q: 'Walk the size lever: recompute tau\u2019, tau\u2019\u2019, tau_max and n at h = 10.',
          solution: [
            'Sol. New throat: t = 0.707*10 = 7.07 mm EXACT — both shears scale by 4.242/7.07.',
            'Now, tau\u2019 = 23.573786*4.242/7.07 = 14.144272; tau\u2019\u2019 = 74.642089*4.242/7.07 = 44.785254.',
            'So, tau_max = sqrt(14.144272\u00b2 + 44.785254\u00b2) = 46.965725 N/mm\u00b2.',
            'Hence n = 96/46.965725 = 2.044044 — the margin more than half-recovers its courage.',
            '∴ tau\u2019 14.144272, tau\u2019\u2019 44.785254, tau_max 46.965725, n = 2.044044.',
          ], answer: 'At h 10: tau\u2019 14.144272, tau\u2019\u2019 44.785254, tau_max 46.965725, n = 2.044044 — the throat lever spent honestly.', figures: [{ caption: 'the checkout drawn: the two honest trades — the size walk h 6 to 10 lifts the margin 1.226426 to 2.044044, and the load walk prices P_max 29,434.230747 N', svg: mdPS2() }] },
        { q: 'Walk the load lever: what P lands tau_max exactly on 96 for the h-6 group, and why is the answer exactly proportional?',
          solution: [
            'Sol. Both components are proportional to P (through A and M): tau_max = P*k with k = 78.276209/24,000.',
            'Now, P_max = 96/78.276209*24,000 = 29,434.230747 N.',
            'So, the h-6 group\u2019s certificate reads 29,434.230747 N at this eccentricity.',
            'Hence linearity makes the walk one division — no re-derivation of J, no new geometry: the same group, scaled honestly.',
            '∴ P_max = 29,434.230747 N — the certificate the shop signs.',
          ], answer: 'P_max = 96/78.276209*24,000 = 29,434.230747 N — linearity in P makes the certificate one division.' },
        { q: 'The reviewer asks for the geometry lever instead: how does doubling b to 200 change J, and which J-term grew most?',
          solution: [
            'Sol. J = L*b\u00b2/2 + L\u00b3/6 — only the span term feels b.',
            'Now, at b = 200: J = 120*40,000/2 + 288,000 = 2,400,000 + 288,000 = 2,688,000 — nearly TRIPLE the original 888,000.',
            'So, the span term grew from 600,000 to 2,400,000 (four-fold, since it scales as b\u00b2) while the length term sat still.',
            'Hence tau\u2019\u2019 divides by roughly 3 — the twist\u2019s premium shrinks faster than any throat purchase could buy.',
            '∴ J = 2,688,000 at b = 200 — the span lever is the twist\u2019s real master, and it scales as the square.',
          ], answer: 'J climbs to 2,688,000 EXACT — the span term scales as b\u00b2 and does the heavy lifting; tau\u2019\u2019 falls about three-fold.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Prove the perpendicular composition is EXACT at the top corner (not an approximation) — and name the corner where it is not.',
          solution: [
            'Sol. The direct shear points DOWN (the load\u2019s direction) at every point.',
            'Now, the twist shear points PERPENDICULAR TO THE RADIUS from the centroid.',
            'So, at the top corner of a vertical bead, the radius runs diagonally up-and-out — its perpendicular is exactly horizontal.',
            'Hence down meets horizontal at EXACTLY 90 degrees: sqrt of squares, no approximation, at the top (and bottom) corner of a vertical-weld pair under a vertical load.',
            '∴ Exact at the vertical corners; NOT perpendicular at intermediate points along the bead — there the honest composition uses the full vector angle.',
          ], answer: 'Down meets the twist\u2019s perpendicular exactly at 90 degrees at the top/bottom corners; mid-bead points need the general vector angle.', figures: [{ caption: 'the read drawn: direct shear and torsion composed at the far corner — tau-direct 23.573786 and tau-torsion 74.642089 compose to tau_max 78.276209 N/mm2, n = 1.226426, safe but thin', svg: mdPS1() }] },
        { q: 'An eccentricity lands at e = 100 instead of 150 (same P, same group). Walk tau\u2019\u2019, tau_max and n — and name the law the walk demonstrates.',
          solution: [
            'Sol. M = 24,000*100 = 2,400,000 — the twist falls with e; tau\u2019 never moves (P and A unchanged): 23.573786.',
            'Now, tau\u2019\u2019 = 2,400,000*78.102497/(888,000*4.242) = 49.761393.',
            'So, tau_max = sqrt(23.573786\u00b2 + 49.761393\u00b2) = 55.052628; n = 96/55.052628 = 1.743809.',
            'Hence the law: shrinking e taxes only the TWIST — the direct share is e-blind; the margin climbs from 1.226426 to 1.743809.',
            '∴ tau\u2019\u2019 49.761393, tau_max 55.052628, n = 1.743809 — moving the load\u2019s line is the free lever.',
          ], answer: 'At e = 100: tau\u2019\u2019 = 49.761393, tau_max = 55.052628, n = 1.743809 — e-taxes only the twist; tau\u2019 is e-blind.' },
        { q: 'The reviewer asks why the composition at MID-bead is not the same sqrt-of-squares shortcut. Answer honestly with the vector geometry.',
          solution: [
            'Sol. The shortcut is exact ONLY where the two components are perpendicular.',
            'Now, mid-bead, the radius from the centroid runs mostly horizontal (the corner\u2019s vertical offset is spent).',
            'So, the twist shear there points mostly VERTICAL — nearly parallel to the direct shear, not perpendicular.',
            'Hence the composition is the general vector law with the real angle: smaller than the corner\u2019s sqrt-sum in some spots, larger in others — the corner still governs because both components peak there.',
            '\u2234 The shortcut is the corner\u2019s exact law, not a lesson-wide constant — the angle must be verified wherever the worst point is claimed.',
          ], answer: 'Mid-bead the twist shear turns nearly vertical (radius mostly horizontal) — the angle changes, so the sqrt shortcut is corner-exact only; the corner still governs because both peaks live there.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A bracket\u2019s service doubles P to 48,000 N at the same e = 150 on the h-10 group. Does it hold? Price the margin honestly.',
          solution: [
            'Sol. The h-10 group\u2019s baseline: tau_max = 46.965725 at P = 24,000.',
            'Now, linearity: at 48,000 the stress doubles — tau_max = 93.93145.',
            'So, against tau_w = 96: n = 96/93.93145 = 1.022028.',
            'Hence it holds — barely: legal, thinner than the h-6 baseline ever was at 24,000; the honest verdict is re-price the service, not celebrate the pass.',
            '∴ tau_max = 93.93145, n = 1.022028 — holds by 2 percent; the reviewer\u2019s eyebrow stays raised.',
          ], answer: 'At 48,000 N on h 10: tau_max = 93.93145, n = 1.022028 — legal by 2 percent, too thin to love; re-price or grow J.' },
        { q: 'Design the fix: the service insists on P = 48,000 N at e = 150. Choose honestly between h, b, and e — and show the winning arithmetic.',
          solution: [
            'Sol. The levers: throat (h 10 -> 12 buys t 8.484, a 1.2x stress cut), span (b 100 -> 140 grows the J-span term as b\u00b2), and eccentricity (e 150 -> 100 cuts M by a third).',
            'Now, the honest first lever is e — but the service fixed the load\u2019s LINE, so e is not ours to move.',
            'So, combine the two geometry levers: b = 140 gives J = 120*19,600/2 + 288,000 = 1,176,000 + 288,000 = 1,464,000; and h = 10 keeps t = 7.07.',
            'Then r_max = sqrt(70\u00b2 + 60\u00b2) = sqrt(8500) = 92.195444; tau\u2019 = 48,000/(2*120*7.07) = 28.285... tau\u2019\u2019 = 48,000*150*92.195444/(1,464,000*7.07) = 67.35...',
            'Hence tau_max = sqrt(28.29\u00b2 + 67.35\u00b2) \u2248 73.05 — n \u2248 1.3148: honest margin, bought with SPAN (the b\u00b2 lever), not the torch alone.',
            '∴ The winning trade: spread the group — span scales as the square, and the twist\u2019s premium yields to geometry before yield does.',
          ], answer: 'b = 140 with h = 10: tau_max about 73.05, n about 1.31 — the span lever (b\u00b2) buys what the throat alone cannot.', figures: [{ caption: 'the checkout drawn: the two honest trades — the size walk h 6 to 10 lifts the margin 1.226426 to 2.044044, and the load walk prices P_max 29,434.230747 N', svg: mdPS2() }] },
      ] },
      { level: 'L6', questions: [
        { q: 'Assemble the whole chapter in one breath: the four arithmetics, the one habit, and the shelf\u2019s next door.',
          solution: [
            'Sol. 4.1 stretched the bolt: C = 0.2 EXACT, the clamp between floor (10,116) and cliff (47,418.75), the amplitude divided by 1/C.',
            'Now, 4.2 counted the rivet: tear 5/7, shear 0.269279, bear 3/7 — the minimum governed, the flip taught balance.',
            'So, 4.3 priced the throat: 0.707*h = 5.656 EXACT, the pair 108,595.2, the butt\u2019s full-parent 144,000 — continuity at the throat\u2019s counter.',
            'Hence 4.4 twisted the group: 23.573786 + 74.642089 composed to 78.276209, the margin bought back to 2.044044 — the worst point, honestly composed.',
            '∴ One habit across all four: declare the register, split the load, price the honest section, compose at the worst point, sign the margin — and chapter 5\u2019s shafts inherit the discipline whole.',
          ], answer: 'The bolt\u2019s diagram, the rivet\u2019s census, the throat\u2019s price, the group\u2019s twist — one habit, four arithmetics, and the shaft chapter next.', figures: [{ caption: 'the read drawn: direct shear and torsion composed at the far corner — tau-direct 23.573786 and tau-torsion 74.642089 compose to tau_max 78.276209 N/mm2, n = 1.226426, safe but thin', svg: mdPS1() }] },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself — seat 4.4', items: [
      { q: 'An eccentric load on a weld group splits into…',
        options: ['two equal shears everywhere', 'pure bending only', 'a torque with no direct share', 'twice the load on the nearest weld', 'direct shear through the centroid plus a twist M = P*e about it'],
        answer: 4,
        explain: 'The eccentric P is replaced by the same P through the centroid (direct shear, uniform, along the load) plus the twisting moment M = P*e (secondary shear growing with distance r). The nearest weld relaxes and the farthest pays the premium — the pot held by one handle.' },
      { q: 'On OUR group, the worst stress composition at the top corner is…',
        options: ['tau\u2019 + tau\u2019\u2019 = 98.2 — a simple sum', 'only tau\u2019 = 23.573786 — the twist misses the top', 'tau_max = sqrt(23.573786\u00b2 + 74.642089\u00b2) = 78.276209 — the vectors are perpendicular there', 'only tau\u2019\u2019 = 74.642089 — the direct share misses the corner', 'the average of the two components'],
        answer: 2,
        explain: 'At the top corner of a vertical bead, the direct shear runs down and the twist shear runs exactly horizontal — perpendicular vectors compose by Pythagoras: sqrt(555.72 + 5571.44) = 78.276209 N/mm\u00b2. The simple sum (98.2) would overstate; the right angle is exact at that corner.' },
      { q: 'The h-6 group\u2019s margin is n = 1.226426. The size walk to h = 10 gives…',
        options: ['n = 1.226426 unchanged — the leg does not matter', 'n = 2.044044 — both shears scale as 1/t', 'n = 1.47 — the leg helps a little', 'n = 0.82 — thicker welds attract stress', 'it cannot be walked without redoing J'],
        answer: 1,
        explain: 'Both shears carry t in their denominators, so the whole stress picture divides by 7.07/4.242: tau\u2019 14.144272, tau\u2019\u2019 44.785254, tau_max 46.965725, n = 96/46.965725 = 2.044044. The throat is the group\u2019s whole currency — the walk is exact.' },
      { q: 'The h-6 group\u2019s load certificate at e = 150 reads…',
        options: ['29,434.230747 N — the P that lands tau_max on 96', '24,000 N — the applied demand', '47,418.75 N — from the bolt lesson\u2019s cliff', '96,000 N — the weld lesson\u2019s walk', 'unlimited — welds do not fatigue'],
        answer: 0,
        explain: 'Stress is exactly linear in P, so the certificate is one proportion: P_max = 96/78.276209*24,000 = 29,434.230747 N. At that load the worst corner touches the allowable exactly; beyond it the corner exceeds, linearly. The other numbers belong to other lessons\u2019 registers.' },
      { q: 'The strongest geometry lever against the TWIST is…',
        options: ['a longer bead length — it multiplies J linearly', 'a wider span — the J span-term scales as b\u00b2', 'a shorter eccentricity — e enters J directly', 'a thicker plate behind the weld', 'more welds stacked at the same place'],
        answer: 1,
        explain: 'J = L*b\u00b2/2 + L\u00b3/6: the span term scales with the SQUARE of b (600,000 of our 888,000), so widening the group buys twist resistance fastest — b 100 to 200 nearly tripled J while L and h sat still. Shortening e helps too, but e is the service\u2019s choice, not the drawing\u2019s.' },
    ] },
  ],
}

// ------------------------------------------------------------------
// solution figures (exercises)
// ------------------------------------------------------------------
function mdPS1(): string {
  const g: string[] = []
  g.push(mdPTxt(430, 20, 'COMPOSED AT THE CORNER — PYTHAGORAS, EXACT', 11.5, c802.ink))
  g.push(mdPPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdPLine(140, 190, 140, 110, c802.teal, 4))
  g.push(mdPLine(140, 110, 460, 110, c802.amber, 4))
  g.push(mdPLine(140, 190, 460, 110, c802.red, 4))
  g.push(mdPHalo(152, 156, 'tau\u2019 down', 11, c802.tealInk, 'start'))
  g.push(mdPHalo(300, 100, 'tau\u2019\u2019 sideways', 11, c802.amber))
  g.push(mdPHalo(320, 170, 'tau_max = 78.276209', 11.5, c802.red))
  g.push(mdPRect(560, 80, 250, 110, '#eef2ee', c802.teal, 1.6, 8))
  g.push(mdPHalo(685, 108, 'n = 96/78.276209', 11, c802.ink))
  g.push(mdPHalo(685, 134, 'n = 1.226426', 12, c802.red))
  g.push(mdPHalo(685, 164, 'SAFE but thin', 11, c802.amber))
  g.push(mdPTxt(430, 236, 'the right angle is the corner\u2019s geometry — the composition is exact, the verdict is two words', 10.5, c802.mid))
  return mdPSvg(860, 252, 'Solution figure: the composition triangle with the resultant 78.276 and the thin margin verdict', g.join(''))
}
function mdPS2(): string {
  const g: string[] = []
  g.push(mdPTxt(430, 20, 'THE SIZE WALK AND THE LOAD WALK — THE TWO HONEST TRADES', 11.5, c802.ink))
  g.push(mdPPlate(30, 34, 800, 210, '#f1f4f0'))
  g.push(mdPPill(200, 80, 'h 6: n = 1.226426', 11))
  g.push(mdPArrow(200, 100, 200, 150, c802.teal, 2.5))
  g.push(mdPPill(200, 175, 'h 10: n = 2.044044', 11))
  g.push(mdPHalo(200, 210, 'the torch lever', 10.5, c802.tealInk))
  g.push(mdPPill(600, 80, 'P 24,000: tau 78.276209', 11))
  g.push(mdPArrow(600, 100, 600, 150, c802.amber, 2.5))
  g.push(mdPPill(600, 175, 'P 29,434.230747: tau 96', 11))
  g.push(mdPHalo(600, 210, 'the load lever', 10.5, c802.amber))
  g.push(mdPTxt(430, 240, 'spend the throat when the machine is fixed; sign the certificate when the group is fixed', 10.5, c802.mid))
  return mdPSvg(860, 256, 'Solution figure: the size walk buying margin with the torch and the load walk signing the certificate', g.join(''))
}



export const chapter4: Chapter = {
  number: 4,
  slug: 'joints-bolted-riveted-welded',
  title: 'Joints: Bolted, Riveted and Welded',
  summary:
    'Threaded fasteners and the bolt as a preloaded spring — the joint diagram under external load; bolt strength grades and preloading discipline; riveted joints (butt and lap, efficiency); welded joints — butt and fillet welds priced by the throat, treated under combined loading; eccentric loaded welds and the honest inspection census.',
  status: 'complete',
  lessons: [lessonMd401, lessonMd402, lessonMd403, lessonMd404],
  plannedLessons: [],
}