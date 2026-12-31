import type { Block, Lesson } from '../../../types'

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

export default lessonMd404
