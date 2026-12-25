import type { Block, Lesson } from '../../../src/data/library/types'

// seat 3.4 (tom304), ENG RUN 43 — theory-of-machines ch.3 'Acceleration
// Analysis', the whole-chapter close. Orchestrator direct-write on the
// banked spec (spec-tom304.md) after the wave died empty again (2
// whole-seat + 2 fast-tier staged launches, all empty — the RUN 41/42
// degraded-gateway law held a third cycle). Every number rides
// scripts/pin_check_tm3.py 119/119 ALL GREEN at engine truth exactly
// (the C5 D'Alembert ledger: FI_piston 11.2533471, IDC 37.5 EXACT,
// ODC 22.5 reversed, T = Fp*OM 0.5496746, FI3 26.5467888, TI3 0.6305609,
// h 23.7528122, FI_rod 30.7796631, TI_rod 0.8725235, h_rod 28.3474015),
// SOURCE_LOG key eng-tm-ch03-ground. Helper family tomK (c304, f304).
// STUDY-NEVER-REPRODUCE absolute: the registers are OURS, the exposition
// and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomK — palette c304, font f304 (seat 3.4 only)
// ------------------------------------------------------------------
const c304 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f304 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomKSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomKTxt = (x: number, y: number, s: string, size = 13, color = c304.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f304}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomKLine = (x1: number, y1: number, x2: number, y2: number, color = c304.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomKRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomKCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomKDot = (x: number, y: number, color = c304.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomKPoly = (pts: [number, number][], color = c304.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomKArrow = (x1: number, y1: number, x2: number, y2: number, color = c304.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomKLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomKBadge = (cx: number, cy: number, label: string): string =>
  tomKCirc(cx, cy, 11, c304.panel, c304.ink, 1.5) + tomKTxt(cx, cy + 3.5, label, 10.5, c304.ink, 'middle', '700')
const tomKPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c304.panel}" stroke="${c304.ink}" stroke-width="1.5"/>` + tomKTxt(cx, y + size + 4, s, size, c304.ink, 'middle', '700')
}
const tomKHalo = (x: number, y: number, s: string, size = 13, color = c304.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f304}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomKF1..tomKF6. Force registers (all pin_check_tm3.py
// truth): piston m_R 1.5 kg, a_P 7.5022314 m s^-2 toward O at theta=60
// (the piston is speeding up on its inward stroke), FI_piston
// 11.2533471 N aimed away from O; rod m 2.5 kg, I_G 0.010, midpoint
// D (122.6281210, 21.6506351) mm, a_D (-8.7511157, -8.660254) m s^-2,
// FI_rod 30.7796631 N opposite a_D, TI_rod 0.8725235 N*m CW,
// h_rod 28.3474015 mm from D on the CW-moment side (unit offset
// (0.7034467, -0.7107828)); four-bar coupler m3 3 kg, I_G3 0.012,
// E (85.0875532, 75.7388556) mm, a_E (-6.8004404, -5.6619401),
// FI3 26.5467888 N, TI3 0.6305609 N*m CCW, h 23.7528122 mm on the
// CCW-moment side (unit offset (-0.6395581, 0.7684649)).
// ------------------------------------------------------------------

const tomKF1 = (): string => {
  // body figure 1 — the D'Alembert free-body idea: a mass with a real
  // force and acceleration, then the same body dressed with the declared
  // inertia force so the sum reads zero
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'D\u2019ALEMBERT\u2019S MOVE \u2014 DYNAMICS DRESSED AS STATICS', 11.5, c304.ink))
  // panel 1: the real world
  g.push(tomKRect(20, 44, 370, 216, c304.white, c304.sep, 1.5, 8))
  g.push(tomKTxt(205, 66, 'the real world', 11, c304.tealInk, 'middle', '700'))
  g.push(tomKRect(150, 120, 90, 60, c304.panel, c304.ink, 2, 6))
  g.push(tomKTxt(195, 155, 'm', 12, c304.ink))
  g.push(tomKArrow(244, 150, 330, 150, c304.teal, 3.2))
  g.push(tomKHalo(336, 142, 'F', 11.5, c304.teal, 'start'))
  g.push(tomKArrow(330, 196, 244, 196, c304.orange, 3))
  g.push(tomKHalo(238, 190, 'a', 11.5, c304.orange, 'end'))
  g.push(tomKTxt(205, 240, 'F = m\u00B7a \u2014 the body accelerates, the sum is NOT zero', 10, c304.mid))
  // panel 2: the dressed body
  g.push(tomKRect(410, 44, 370, 216, c304.white, c304.sep, 1.5, 8))
  g.push(tomKTxt(595, 66, 'the D\u2019Alembert dressing', 11, c304.tealInk, 'middle', '700'))
  g.push(tomKRect(540, 120, 90, 60, c304.panel, c304.ink, 2, 6))
  g.push(tomKTxt(585, 155, 'm', 12, c304.ink))
  g.push(tomKArrow(634, 120, 720, 120, c304.teal, 3.2))
  g.push(tomKHalo(726, 112, 'F', 11.5, c304.teal, 'start'))
  g.push(tomKArrow(536, 120, 470, 120, c304.red, 3.2))
  g.push(tomKHalo(464, 112, 'FI = \u2212m\u00B7a', 11, c304.red, 'end'))
  g.push(tomKTxt(595, 240, 'F + FI = 0 \u2014 fictitious equilibrium, every static tool legal', 10, c304.mid))
  g.push(tomKTxt(400, 292, 'the inertia force is not a new physics \u2014 it is the acceleration\u2019s bill, declared on the other side of the ledger', 10.5, c304.mid))
  g.push(tomKPill(400, 318, 'torque twin: TI = \u2212I_G\u00B7\u03B1 \u2014 the same move for spinning bodies', 11.5))
  return tomKSvg(800, 346, 'The D\u2019Alembert principle as two panels: on the left a mass pushed by a real force F accelerates in the direction of F with F equal to m times a and the force sum not zero; on the right the same mass is dressed with the declared inertia force F I of minus m times a, pointing opposite the acceleration, so the dressed sum F plus F I reads zero and every static tool becomes legal. The torque twin T I of minus I G alpha does the same for spinning bodies.', g)
}

const tomKF2 = (): string => {
  // body figure 2 — the offset inertia-force construction: FI through G
  // plus the couple TI, replaced by ONE force at the offset point
  // h = TI/FI perpendicular to a_G
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'THE OFFSET CONSTRUCTION \u2014 TWO EFFECTS, ONE FORCE', 11.5, c304.ink))
  // panel 1: FI through G + couple
  g.push(tomKRect(20, 44, 370, 250, c304.white, c304.sep, 1.5, 8))
  g.push(tomKTxt(205, 66, 'what the link carries', 11, c304.tealInk, 'middle', '700'))
  g.push(tomKLine(60, 170, 350, 170, c304.teal, 5))
  g.push(tomKDot(205, 170, c304.ink, 5))
  g.push(tomKHalo(205, 194, 'G', 11.5, c304.ink))
  g.push(tomKArrow(209, 170, 300, 170, c304.red, 3.2))
  g.push(tomKHalo(306, 162, 'FI = \u2212m\u00B7a_G', 11, c304.red, 'start'))
  // the couple TI as a curved arrow (two arcs + arrowheads approximated by arcs)
  g.push(`<path d="M 150 128 A 62 40 0 1 1 262 126" fill="none" stroke="${c304.orange}" stroke-width="2.6"/>`)
  g.push(tomKArrow(262, 126, 274, 124, c304.orange, 2.6))
  g.push(tomKHalo(205, 104, 'TI = \u2212I_G\u00B7\u03B1', 11, c304.orange))
  g.push(tomKTxt(205, 276, 'a force through G plus a couple \u2014 two effects to carry', 10, c304.mid))
  // panel 2: the single offset force
  g.push(tomKRect(410, 44, 370, 250, c304.white, c304.sep, 1.5, 8))
  g.push(tomKTxt(595, 66, 'the single-force replacement', 11, c304.tealInk, 'middle', '700'))
  g.push(tomKLine(450, 170, 740, 170, c304.teal, 5))
  g.push(tomKDot(595, 170, c304.ink, 5))
  g.push(tomKHalo(595, 194, 'G', 11.5, c304.ink))
  // offset point Q at h perpendicular to a_G (drawn above the link)
  g.push(tomKDot(595, 128, c304.red, 4.5))
  g.push(tomKHalo(610, 124, 'Q', 11, c304.red, 'start'))
  g.push(tomKLine(595, 170, 595, 128, c304.amber, 2.4, '5 3'))
  g.push(tomKHalo(586, 150, 'h = TI/FI', 10.5, c304.amber, 'end'))
  g.push(tomKArrow(599, 128, 700, 128, c304.red, 3.2))
  g.push(tomKHalo(706, 120, 'FI', 11, c304.red, 'start'))
  g.push(tomKTxt(595, 276, 'one force at the offset point \u2014 same FI, same couple, one arrow', 10, c304.mid))
  g.push(tomKTxt(400, 322, 'the offset side is chosen so FI\u00B7h about G reproduces the couple\u2019s sense \u2014 the side a_D is pushed to, h is drawn to', 10.5, c304.mid))
  g.push(tomKPill(400, 348, 'h = TI/FI, perpendicular to a_G \u2014 any accelerating link collapses to one force with one line of action', 11.5))
  return tomKSvg(800, 376, 'The offset inertia-force construction in two panels: on the left an accelerating link carries the inertia force F I through its centre of mass G plus the inertia couple T I drawn as a curved arrow; on the right the same two effects are replaced by one force F I applied at the point Q offset from G by h equal to T I over F I, perpendicular to the acceleration direction, on the side that reproduces the couple\u2019s sense. Any accelerating link thus collapses to a single force with a single line of action.', g)
}

const tomKF3 = (): string => {
  // body figure 3 — the piston inertia extremes strip: IDC 37.5 N EXACT
  // aimed at the crank, the top-speed zero at 76.7209779 deg, ODC 22.5 N
  // reversed (three mini slider-crank poses, m_R 1.5 kg)
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'THE PISTON\u2019S INERTIA OVER THE STROKE \u2014 THE EXTREMES CENSUS', 11.5, c304.ink))
  const cell = (x: number, n: string, title: string, art: string[], verdict: string, vcolor: string): void => {
    g.push(tomKRect(x, 34, 246, 236, c304.white, c304.sep, 1.5, 8))
    g.push(tomKBadge(x + 24, 58, n))
    g.push(tomKTxt(x + 123, 62, title, 10.5, c304.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomKTxt(x + 123, 246, verdict, 10, vcolor, 'middle', '700'))
  }
  // panel 1: IDC — a = 25 EXACT, FI 37.5 EXACT aimed at the crank
  cell(14, '1', 'INNER DEAD CENTRE (\u03B8 = 0\u00B0)', [
    tomKLine(38, 150, 236, 150, c304.sep, 1.5, '5 4'),
    tomKDot(80, 150, c304.ink, 4.5),
    tomKLine(80, 150, 112, 150, c304.teal, 3),
    tomKLine(112, 150, 196, 150, c304.ink, 2.4),
    tomKRect(196, 137, 16, 26, c304.white, c304.ink, 1.8, 3),
    tomKHalo(76, 138, 'O', 10, c304.ink, 'end'),
    tomKArrow(188, 122, 128, 122, c304.red, 3),
    tomKHalo(124, 114, 'FI 37.5 N', 10, c304.red, 'end'),
    tomKHalo(196, 186, 'a = 25 m s\u207B\u00B2 EXACT toward O', 9.5, c304.mid, 'end'),
  ], 'FI 37.5 N EXACT \u2014 the maximum, at the crank', c304.red)
  // panel 2: the top-speed pose — FI zero
  cell(277, '2', 'TOP SPEED (\u03B8 = 76.7209779\u00B0)', [
    tomKLine(301, 150, 499, 150, c304.sep, 1.5, '5 4'),
    tomKDot(340, 150, c304.ink, 4.5),
    tomKLine(340, 150, 372, 132, c304.teal, 3),
    tomKLine(372, 132, 458, 150, c304.ink, 2.4),
    tomKRect(458, 137, 16, 26, c304.white, c304.ink, 1.8, 3),
    tomKHalo(336, 138, 'O', 10, c304.ink, 'end'),
    tomKCirc(436, 150, 10, 'none', c304.green, 1.6, '3 3'),
    tomKHalo(436, 122, 'FI = 0', 10.5, c304.green),
    tomKHalo(458, 186, 'a_P = 0 \u2014 the exact chord crossing', 9.5, c304.mid, 'end'),
  ], 'the piston coasts \u2014 its inertia vanishes', c304.green)
  // panel 3: ODC — FI 22.5 N reversed
  cell(540, '3', 'OUTER DEAD CENTRE (\u03B8 = 180\u00B0)', [
    tomKLine(564, 150, 762, 150, c304.sep, 1.5, '5 4'),
    tomKDot(680, 150, c304.ink, 4.5),
    tomKLine(680, 150, 648, 150, c304.teal, 3),
    tomKLine(648, 150, 600, 150, c304.ink, 2.4),
    tomKRect(584, 137, 16, 26, c304.white, c304.ink, 1.8, 3),
    tomKHalo(684, 138, 'O', 10, c304.ink, 'start'),
    tomKArrow(596, 122, 656, 122, c304.orange, 3),
    tomKHalo(660, 114, 'FI 22.5 N', 10, c304.orange, 'start'),
    tomKHalo(600, 186, 'a = \u221215 m s\u207B\u00B2 \u2014 away from O', 9.5, c304.mid, 'start'),
  ], 'FI 22.5 N REVERSED \u2014 away from the crank', c304.orange)
  g.push(tomKTxt(400, 296, 'the law underneath: a = \u03C9\u00B2r(cos \u03B8 + cos 2\u03B8/n) with \u03C9\u00B2r = 20 m s\u207B\u00B2, n = 4 \u2014 25 EXACT, \u221215, and zero between', 10, c304.mid))
  g.push(tomKPill(400, 322, '37.5 N in, 22.5 N back, zero at 76.7209779\u00B0 \u2014 the stroke never balances itself', 11.5))
  return tomKSvg(800, 350, 'The piston inertia extremes over the stroke for the 1.5 kilogram piston on the register: at the inner dead centre the acceleration is exactly 25 metres per second squared toward the crank so the inertia force is 37.5 newtons EXACT aimed at the crank; at the exact top-speed pose of 76.7209779 degrees the acceleration and the inertia force vanish together; and at the outer dead centre the acceleration is minus 15 so the inertia force is 22.5 newtons reversed, away from the crank. The law underneath is a equals omega squared r times cos theta plus cos two theta over n with omega squared r equal to 20 and n equal to 4.', g)
}

const tomKF4 = (): string => {
  // body figure 4 — the engine register at theta=60 with the inertia
  // overlay: FI_piston opposite a_P at A, the rod's FI at its offset
  // point (h_rod 28.3474015 mm from D on the CW-moment side)
  const s = 3.0
  const px = (x: number): number => 70 + s * x
  const py = (y: number): number => 300 - s * y
  const O: [number, number] = [px(0), py(0)]
  const B: [number, number] = [px(25), py(43.3012702)]
  const A: [number, number] = [px(220.2562419), py(0)]
  const D: [number, number] = [px(122.628121), py(21.6506351)]
  const Q: [number, number] = [px(142.5695063), py(1.5019744)]
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'THE FIELD SPENT \u2014 THE REGISTER\u2019S INERTIA FORCES AT \u03B8 = 60\u00B0', 11.5, c304.ink))
  // the configuration
  g.push(tomKLine(px(-12), py(0), px(240), py(0), c304.sep, 1.5, '7 5'))
  g.push(tomKLine(O[0], O[1], B[0], B[1], c304.teal, 3))
  g.push(tomKLine(B[0], B[1], A[0], A[1], c304.ink, 2.8))
  // the piston
  g.push(tomKRect(A[0] - 7, A[1] - 13, 14, 26, c304.white, c304.ink, 1.8, 3))
  g.push(tomKDot(O[0], O[1], c304.ink, 4.5))
  g.push(tomKDot(B[0], B[1], c304.red, 4))
  // the rod midpoint D and its acceleration
  g.push(tomKDot(D[0], D[1], c304.amber, 4.5))
  g.push(tomKArrow(D[0], D[1], D[0] - 34, D[1] + 34, c304.amber, 2.8))
  g.push(tomKHalo(D[0] - 40, D[1] + 42, 'a_D 12.3118652 (\u22128.7511157, \u22128.660254)', 9.5, c304.amber, 'end'))
  g.push(tomKHalo(D[0] - 12, D[1] - 10, 'D', 11, c304.amber, 'end'))
  // the rod's offset inertia force: from Q along +FI direction (up-right)
  g.push(tomKDot(Q[0], Q[1], c304.red, 4))
  g.push(tomKArrow(Q[0], Q[1], Q[0] + 42, Q[1] - 42, c304.red, 3))
  g.push(tomKHalo(Q[0] + 48, Q[1] - 44, 'FI_rod 30.7796631 N', 10, c304.red, 'start'))
  g.push(tomKLine(D[0], D[1], Q[0], Q[1], c304.amber, 1.8, '4 3'))
  g.push(tomKHalo((D[0] + Q[0]) / 2 + 52, (D[1] + Q[1]) / 2 + 6, 'h_rod 28.3474015 mm \u27C2 a_D', 9.5, c304.amber, 'start'))
  // the piston's acceleration and inertia force
  g.push(tomKArrow(A[0] - 6, A[1] - 34, A[0] - 60, A[1] - 34, c304.amber, 3))
  g.push(tomKHalo(A[0] - 64, A[1] - 38, 'a_P 7.5022314 toward O', 9.5, c304.amber, 'end'))
  g.push(tomKArrow(A[0] + 10, A[1] - 56, A[0] + 64, A[1] - 56, c304.red, 3))
  g.push(tomKHalo(A[0] + 2, A[1] - 64, 'FI_piston 11.2533471 N', 10, c304.red, 'end'))
  // labels
  g.push(tomKTxt(O[0] - 16, O[1] + 4, 'O', 11.5, c304.ink))
  g.push(tomKHalo(B[0] - 14, B[1] - 8, 'B', 11, c304.ink, 'end'))
  g.push(tomKTxt(A[0] + 4, A[1] + 26, 'A', 11.5, c304.ink))
  g.push(tomKTxt(96, 330, 'crank 50 mm, rod 200 mm, \u03C9 20 rad s\u207B\u00B9 \u2014 the same register every seat of this chapter reads', 10, c304.mid, 'start'))
  g.push(tomKPill(400, 358, 'the piston\u2019s inertia rides the stroke line; the rod\u2019s rides one offset force \u2014 the machine carries both', 11.5))
  return tomKSvg(800, 386, 'The engine register at theta 60 degrees with its inertia forces drawn: the piston\u2019s acceleration of 7.5022314 metres per second squared points toward O along the stroke, so the piston inertia force of 11.2533471 newtons points away from O; the rod midpoint D accelerates with components minus 8.7511157 and minus 8.660254, and the rod\u2019s whole inertia collapses to one force of 30.7796631 newtons applied at the point offset 28.3474015 millimetres from D perpendicular to a D on the couple-consistent side.', g)
}

const tomKF5 = (): string => {
  // body figure 5 — the turning-moment identity: Klein's OM distance IS
  // the moment arm with which the piston effort levers the crank
  // (T = F_p*OM = 0.5496746 N*m on the register)
  const s = 3.0
  const px = (x: number): number => 70 + s * x
  const py = (y: number): number => 320 - s * y
  const O: [number, number] = [px(0), py(0)]
  const B: [number, number] = [px(25), py(43.3012702)]
  const A: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'OM BECOMES AN ARM \u2014 THE TURNING-MOMENT IDENTITY', 11.5, c304.ink))
  // the configuration + the velocity fold skeleton
  g.push(tomKLine(px(-12), py(0), px(242), py(0), c304.sep, 1.5, '7 5'))
  g.push(tomKLine(O[0], O[1], B[0], B[1], c304.teal, 3))
  g.push(tomKLine(B[0], B[1], A[0], A[1], c304.ink, 2.8))
  g.push(tomKLine(O[0], O[1], M[0], M[1], c304.orange, 2.8, '6 4'))
  g.push(tomKLine(B[0], B[1], M[0], M[1], c304.sep, 1.8, '5 4'))
  g.push(tomKDot(O[0], O[1], c304.ink, 4.5))
  g.push(tomKDot(B[0], B[1], c304.red, 4))
  g.push(tomKDot(M[0], M[1], c304.orange, 4))
  // the piston effort at A along the stroke (the inertia-only net effort)
  g.push(tomKArrow(A[0] - 8, A[1] - 30, A[0] - 70, A[1] - 30, c304.green, 3.2))
  g.push(tomKHalo(A[0] - 74, A[1] - 34, 'F_p 11.2533471 N', 10, c304.green, 'end'))
  // the equivalent-arm callout on the OM segment (the honest identity:
  // T = F_p*OM because v_P/omega IS OM — power road and arm road coincide)
  g.push(tomKLine(O[0] + 14, O[1] - 10, M[0] + 14, M[1] - 6, c304.amber, 1.6, '3 3'))
  g.push(tomKHalo(150, py(20) - 6, 'OM 0.0488454297 m — the equivalent arm (v_P/\u03C9)', 10.5, c304.amber, 'start'))
  // the torque arc at O
  g.push(`<path d="M ${O[0] + 34} ${O[1] + 6} A 36 36 0 0 0 ${O[0] + 8} ${O[1] - 34}" fill="none" stroke="${c304.red}" stroke-width="2.8"/>`)
  g.push(tomKArrow(O[0] + 8, O[1] - 34, O[0] + 4, O[1] - 44, c304.red, 2.8))
  g.push(tomKHalo(O[0] + 52, O[1] + 22, 'T 0.5496746 N\u00B7m', 10.5, c304.red, 'start'))
  g.push(tomKHalo(B[0] - 14, B[1] - 8, 'B', 11, c304.ink, 'end'))
  g.push(tomKHalo(M[0] + 16, M[1] - 4, 'M', 11, c304.orange, 'start'))
  g.push(tomKTxt(A[0] - 2, A[1] + 26, 'A', 11.5, c304.ink))
  g.push(tomKTxt(300, 366, 'two roads to one torque: T = F_p\u00B7OM (the arm road) and T = F_p\u00B7v_P/\u03C9 (the power road) \u2014', 10.5, c304.mid))
  g.push(tomKTxt(300, 384, 'both land on 0.5496746 N\u00B7m because v_P/\u03C9 IS OM \u2014 Klein\u2019s fold and the power balance agree', 10.5, c304.mid))
  g.push(tomKPill(400, 410, '11.2533471 N \u00D7 0.0488454297 m = 0.5496746 N\u00B7m \u2014 the kinematic read becomes a force read', 11.5))
  return tomKSvg(800, 438, 'The turning-moment identity drawn on the engine configuration: the piston effort F p of 11.2533471 newtons acts along the stroke line at A, and the crank centre O leverages it through the arm O M of 0.0488454297 metres \u2014 the same distance the Klein velocity fold produced \u2014 giving the crank torque T of 0.5496746 newton metres. The power road F p times v P over omega lands on the identical number because v P over omega is exactly O M.', g)
}

const tomKF6 = (): string => {
  // body figure 6 — the four-bar coupler's inertia read: FI3 at E
  // opposite a_E, the offset application point 23.7528122 mm away on the
  // CCW-moment side (the carried workshop four-bar register; scale 2.6)
  const s = 2.6
  const px = (x: number): number => 60 + s * x
  const py = (y: number): number => 300 - s * y
  const Ap: [number, number] = [px(0), py(0)]
  const Dp: [number, number] = [px(150), py(0)]
  const B: [number, number] = [px(30), py(51.9615242)]
  const C: [number, number] = [px(140.1751063), py(99.5161869)]
  const E: [number, number] = [px(85.0875532), py(75.7388556)]
  const Q3: [number, number] = [px(69.8957077), py(93.9952205)]
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'THE FOUR-BAR COUPLER \u2014 THE SAME THREE READS, ANY LINKAGE', 11.5, c304.ink))
  // the four-bar
  g.push(tomKLine(Ap[0], Ap[1], B[0], B[1], c304.teal, 3))
  g.push(tomKLine(B[0], B[1], C[0], C[1], c304.ink, 3.2))
  g.push(tomKLine(C[0], C[1], Dp[0], Dp[1], c304.teal, 3))
  g.push(tomKLine(Ap[0] - 14, Ap[1], Dp[0] + 14, Dp[1], c304.sep, 3))
  g.push(tomKDot(Ap[0], Ap[1], c304.ink, 4.5))
  g.push(tomKDot(Dp[0], Dp[1], c304.ink, 4.5))
  g.push(tomKDot(B[0], B[1], c304.red, 4))
  g.push(tomKDot(C[0], C[1], c304.red, 4))
  // the coupler midpoint E, its acceleration and its inertia force
  g.push(tomKDot(E[0], E[1], c304.amber, 4.5))
  g.push(tomKArrow(E[0], E[1], E[0] - 38, E[1] + 32, c304.amber, 2.8))
  g.push(tomKHalo(E[0] - 6, E[1] + 52, 'a_E 8.8489296 m s\u207B\u00B2', 10, c304.amber, 'middle'))
  g.push(tomKHalo(E[0] + 14, E[1] + 18, 'E (midpoint)', 10, c304.amber, 'start'))
  // the offset point Q3 and FI3 (up-left of E, CCW-moment side; FI3
  // itself points up-RIGHT, opposite a_E)
  g.push(tomKDot(Q3[0], Q3[1], c304.red, 4))
  g.push(tomKLine(E[0], E[1], Q3[0], Q3[1], c304.amber, 1.8, '4 3'))
  g.push(tomKArrow(Q3[0], Q3[1], Q3[0] + 31, Q3[1] - 22, c304.red, 3))
  g.push(tomKHalo(Q3[0] + 37, Q3[1] - 18, 'FI3 26.5467888 N', 10, c304.red, 'start'))
  g.push(tomKHalo((E[0] + Q3[0]) / 2 - 10, (E[1] + Q3[1]) / 2 - 6, 'h 23.7528122 mm', 9.5, c304.amber, 'end'))
  // labels
  g.push(tomKTxt(Ap[0] - 4, Ap[1] + 18, 'A', 11, c304.ink))
  g.push(tomKTxt(Dp[0] + 4, Dp[1] + 18, 'D', 11, c304.ink))
  g.push(tomKHalo(B[0] - 6, B[1] - 10, 'B', 11, c304.ink, 'end'))
  g.push(tomKHalo(C[0] + 10, C[1] - 6, 'C', 11, c304.ink, 'start'))
  g.push(tomKTxt(500, 96, 'ground AD 150 mm, crank AB 60 mm,', 10, c304.mid, 'start'))
  g.push(tomKTxt(500, 114, 'coupler BC 120 mm, rocker CD 100 mm,', 10, c304.mid, 'start'))
  g.push(tomKTxt(500, 132, '\u03C9\u2082 12.5663706 rad s\u207B\u00B9, \u03B8 = 60\u00B0', 10, c304.mid, 'start'))
  g.push(tomKTxt(500, 164, 'the coupler\u2019s ledger:', 10.5, c304.tealInk, 'start', '700'))
  g.push(tomKTxt(500, 184, 'a_E from the acceleration image \u2014 8.8489296', 10, c304.ink, 'start'))
  g.push(tomKTxt(500, 202, 'FI3 = 3 \u00D7 8.8489296 = 26.5467888 N', 10, c304.ink, 'start'))
  g.push(tomKTxt(500, 220, 'TI3 = 0.012 \u00D7 52.5467408 = 0.6305609 N\u00B7m', 10, c304.ink, 'start'))
  g.push(tomKTxt(500, 238, 'h = TI3/FI3 = 23.7528122 mm \u27C2 a_E', 10, c304.ink, 'start'))
  g.push(tomKPill(400, 352, 'field \u2192 a_G \u2192 FI \u2192 TI \u2192 h \u2014 the identical five reads price ANY planar link', 11.5))
  return tomKSvg(800, 372, 'The four-bar coupler inertia read on the carried workshop register: the coupler midpoint E accelerates at 8.8489296 metres per second squared with components minus 6.8004404 and minus 5.6619401, the coupler inertia force F I three of 26.5467888 newtons opposes it, the inertia torque T I three of 0.6305609 newton metres rides the coupler angular acceleration of 52.5467408 radians per second squared, and the single replacement force acts 23.7528122 millimetres from E perpendicular to a E on the couple-consistent side.', g)
}

// ------------------------------------------------------------------
// solution figures tomKS1..tomKS2
// ------------------------------------------------------------------
const tomKS1 = (): string => {
  // solution figure (a) — the D'Alembert procedure checklist as an ordered
  // five-move strip: field -> a_G -> FI -> TI -> h
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'THE D\u2019ALEMBERT PROCEDURE \u2014 FIVE MOVES, ANY LINKAGE', 11.5, c304.ink))
  const cell = (x: number, n: string, title: string, art: string[], note: string): void => {
    g.push(tomKRect(x, 34, 144, 200, c304.white, c304.sep, 1.5, 8))
    g.push(tomKBadge(x + 20, 56, n))
    g.push(tomKTxt(x + 38, 60, title, 9, c304.tealInk, 'start', '700'))
    g.push(...art)
    g.push(tomKTxt(x + 72, 216, note, 8.8, c304.mid))
  }
  cell(14, '1', 'THE FIELD', [
    tomKDot(36, 130, c304.ink, 3), tomKDot(104, 108, c304.ink, 3), tomKDot(132, 150, c304.ink, 3),
    tomKLine(36, 130, 104, 108, c304.teal, 2), tomKLine(104, 108, 132, 150, c304.ink, 2),
    tomKTxt(84, 176, 'ch.3\u2019s reads', 8.8, c304.teal),
  ], 'the acceleration field, link by link')
  cell(170, '2', 'a_G AT EACH CG', [
    tomKLine(198, 140, 278, 140, c304.teal, 4),
    tomKDot(238, 140, c304.amber, 4),
    tomKArrow(238, 140, 276, 152, c304.amber, 2.6),
    tomKTxt(240, 172, 'a_G', 9, c304.amber),
  ], 'from the image or the polygon')
  cell(326, '3', 'FI = \u2212m\u00B7a_G', [
    tomKLine(354, 140, 434, 140, c304.teal, 4),
    tomKDot(394, 140, c304.amber, 4),
    tomKArrow(394, 140, 356, 128, c304.red, 2.6),
    tomKTxt(392, 172, 'FI opposite a_G', 8.8, c304.red),
  ], 'the force bill, declared')
  cell(482, '4', 'TI = \u2212I_G\u00B7\u03B1', [
    tomKLine(510, 140, 590, 140, c304.teal, 4),
    tomKDot(550, 140, c304.amber, 4),
    tomKArc(),
    tomKTxt(552, 172, 'opposing \u03B1', 8.8, c304.orange),
  ], 'the torque bill, declared')
  cell(638, '5', 'h = TI/FI', [
    tomKLine(666, 156, 746, 156, c304.teal, 4),
    tomKDot(706, 156, c304.amber, 4),
    tomKDot(706, 120, c304.red, 3.5),
    tomKLine(706, 156, 706, 120, c304.amber, 1.8, '3 2'),
    tomKArrow(710, 120, 744, 110, c304.red, 2.4),
    tomKTxt(708, 182, 'one force, one line', 8.8, c304.red),
  ], 'the single offset force')
  g.push(tomKTxt(400, 262, 'from there the machine is statics: pin-by-pin free bodies, the joint-force cascade, the bearing reactions priced', 10, c304.mid))
  g.push(tomKPill(400, 288, 'every move is arithmetic on numbers chapter 3 already certified \u2014 nothing new is invented', 11.5))
  return tomKSvg(800, 316, 'The D\u2019Alembert procedure checklist as five ordered cells: one, take the acceleration field the previous lessons certified; two, read the centre-of-mass acceleration of each link; three, declare the inertia force minus m times a G opposite the acceleration; four, declare the inertia torque minus I G alpha opposing the angular acceleration; five, collapse force and couple into one offset force at h equal to T I over F I perpendicular to the acceleration, from which the machine is analysed by statics alone.', g)
}

// small helper for the KS1 couple arc (kept local to the solution figure)
const tomKArc = (): string =>
  `<path d="M 524 118 A 30 22 0 1 1 580 116" fill="none" stroke="${c304.orange}" stroke-width="2.2"/>`

const tomKS2 = (): string => {
  // solution figure (b) — the balancing preview: the reciprocating
  // inertia force over the half-stroke (the approximate law curve with
  // the exact extremes and crossing pinned), the residue ch.10 cancels
  const g: string[] = []
  g.push(tomKTxt(400, 22, 'THE RESIDUE THAT RIDES TO BALANCING \u2014 FI_piston OVER THE STROKE', 11.5, c304.ink))
  // axes: theta 0..180 deg mapped to x 90..710, FI +37.5 (up) .. -22.5
  // plot: FI_x(theta) = 30*(cos t + cos 2t/4) N (the inertia force signed
  // toward ODC positive), computed at 2-degree steps — the APPROXIMATE
  // law curve; the exact crossing 76.7209779 deg is marked honestly
  const X0 = 90
  const X1 = 710
  const Y0 = 70
  const Y1 = 210
  const fy = (v: number): number => Y0 + (37.5 - v) * (Y1 - Y0) / 60
  const fx = (deg: number): number => X0 + (deg / 180) * (X1 - X0)
  g.push(tomKLine(X0, Y1 + 10, X1 + 8, Y1 + 10, c304.sep, 1.6))
  g.push(tomKLine(X0 - 4, Y0 - 6, X0 - 4, Y1 + 10, c304.sep, 1.6))
  // the zero line
  g.push(tomKLine(X0, fy(0), X1, fy(0), c304.sep, 1.2, '4 4'))
  g.push(tomKHalo(X0 - 8, fy(0) + 3, '0', 9.5, c304.mid, 'end'))
  // the curve (the approximate law, honest per the label)
  const pts: [number, number][] = []
  for (let d = 0; d <= 180; d += 2) {
    const t = (d * Math.PI) / 180
    const fi = 30 * (Math.cos(t) + Math.cos(2 * t) / 4)
    pts.push([fx(d), fy(fi)])
  }
  g.push(tomKPoly(pts, c304.teal, 2.6))
  // the extremes marks
  g.push(tomKDot(fx(0), fy(37.5), c304.red, 4))
  g.push(tomKHalo(fx(0) + 10, fy(37.5) - 4, '+37.5 N EXACT (IDC)', 10, c304.red, 'start'))
  g.push(tomKDot(fx(180), fy(-22.5), c304.orange, 4))
  g.push(tomKHalo(660, 230, '\u221222.5 N (ODC)', 10, c304.orange, 'end'))
  // the exact crossing
  const tc = (76.7209779 * Math.PI) / 180
  g.push(tomKDot(fx(76.7209779), fy(30 * (Math.cos(tc) + Math.cos(2 * tc) / 4)), c304.green, 4.5))
  g.push(tomKLine(fx(76.7209779), fy(0), fx(76.7209779), Y1 + 10, c304.green, 1.6, '4 3'))
  g.push(tomKHalo(fx(76.7209779) + 6, fy(0) - 8, 'zero at 76.7209779\u00B0 (exact)', 10, c304.green, 'start'))
  g.push(tomKHalo(fx(77.0121239), Y1 + 36, 'the \u27C2 assumption says 77.0121239\u00B0 \u2014 0.2911461\u00B0 late', 9.5, c304.mid, 'end'))
  // axis captions
  g.push(tomKTxt(58, Y0 + 4, 'FI (N)', 9.5, c304.mid, 'end'))
  g.push(tomKTxt(fx(0), Y1 + 24, '0\u00B0', 9.5, c304.mid))
  g.push(tomKTxt(fx(90), Y1 + 24, '90\u00B0', 9.5, c304.mid))
  g.push(tomKTxt(fx(180), Y1 + 24, '180\u00B0', 9.5, c304.mid))
  g.push(tomKTxt(400, 262, 'the curve is the approximate law a = \u03C9\u00B2r(cos \u03B8 + cos 2\u03B8/n) \u2014 the exact engine differs by the small correction seat 3.1 priced', 10, c304.mid))
  g.push(tomKTxt(400, 280, 'no external force cancels this residue inside the machine: it is the hand-off chapter 10\u2019s balancing clears', 10, c304.mid))
  g.push(tomKPill(400, 306, '37.5 N in, 22.5 N back, zero once \u2014 the unbalanced reciprocating residue, drawn', 11.5))
  return tomKSvg(800, 334, 'The balancing preview: the reciprocating inertia force over the half stroke as a computed curve, rising to plus 37.5 newtons EXACT at the inner dead centre, crossing zero at exactly 76.7209779 degrees where the perpendicular-crank assumption would sit 0.2911461 degrees late, and reaching minus 22.5 newtons at the outer dead centre. The curve is the approximate law with the exact extremes pinned, and the whole residue is the unbalanced reciprocating force that chapter 10 balancing will cancel.', g)
}

export const lessonTom304: Lesson = {
  id: 'tom-inertia-forces-dalembert',
  number: '3.4',
  title: 'Inertia Forces in Linkages: D\u2019Alembert',
  concepts: [
    'D\u2019Alembert principle',
    'inertia force',
    'inertia torque',
    'reversed effective force',
    'offset inertia force',
    'piston inertia',
    'turning moment',
    'dynamic statics',
  ],
  objectives: [
    'State D\u2019Alembert\u2019s principle as a restatement of Newton\u2019s second law \u2014 declare the inertia force FI = \u2212m\u00B7a and the inertia torque TI = \u2212I_G\u00B7\u03B1, and explain why the dressed machine becomes a problem of statics.',
    'Replace a link\u2019s force-plus-couple pair by ONE inertia force applied at the offset h = TI/FI perpendicular to a_G, with the offset side chosen to reproduce the couple\u2019s sense.',
    'Price the piston\u2019s inertia over the whole stroke: 37.5 N EXACT at the inner dead centre, 22.5 N reversed at the outer, zero at the exact top-speed pose 76.7209779\u00B0, and 11.2533471 N at the worked pose.',
    'Turn the kinematic read into a force read with the identity T = F_p\u00B7OM \u2014 the same OM the Klein fold produced \u2014 and verify it by the power road.',
    'Collapse any link\u2019s inertia to its single offset force by the three reads (a_G from the image, \u03B1 from a\u1D57/length, h = TI/FI) on the engine\u2019s rod and the four-bar\u2019s coupler.',
    'Name the hand-off: the offset forces feed the static free-body cascade, and the unbalanced reciprocating residue is exactly what the balancing chapter will cancel.',
  ],
  prerequisites: ['tom-kleins-construction'],
  sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration'],
  blocks: [
    { kind: 'heading', text: 'The Field Meets Its Price' },
    { kind: 'para', text: 'Three lessons measured the acceleration field. Seat 3.1 built the polygon and priced every component; seat 3.2 taught the field\u2019s one foreign word, the Coriolis term, and priced it; seat 3.3 folded the whole read onto the machine itself so a chord foot and a ruler multiplication replace a page of diagram work. This lesson SPENDS the field. Every gram of accelerating mass demands force \u2014 the piston\u2019s 1.5 kilograms accelerating at 7.5022314 m s\u207B\u00B2 demand 11.2533471 newtons of applied force \u2014 and every link spinning with angular acceleration demands torque. A mechanism is a force-processing machine: kinematics tells it what the accelerations ARE, and dynamics prices what they COST. The instrument for the pricing is one of the oldest moves in mechanics, and this lesson runs it on the exact registers the chapter has already certified.' },
    { kind: 'para', text: 'The move is D\u2019Alembert\u2019s, and Figure 1 draws it. Treat the product \u2212m\u00B7a as if it were a force \u2014 the REVERSED EFFECTIVE force, the inertia force \u2014 applied to the body alongside the real forces, and declare the system in (fictitious) equilibrium. Nothing about the physics changes; the acceleration is still there, the body still moves. What changes is the bookkeeping: with the inertia forces declared, every accelerating machine becomes a problem of STATICS \u2014 the discipline the engineer\u2019s whole toolkit was built for. Force polygons close. Moment arms balance. Pin equilibria cascade joint by joint. The fiction pays because it converts a differential-equation problem into a free-body problem.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 the D\u2019Alembert move: a mass under a real force F accelerates (F = m\u00B7a, sum not zero); dressed with the declared inertia force FI = \u2212m\u00B7a the sum reads zero and static tools apply; the torque twin TI = \u2212I_G\u00B7\u03B1 does the same for spinning bodies.', svg: tomKF1() },
    { kind: 'heading', text: 'The Principle \u2014 Dynamics Dressed as Statics' },
    { kind: 'para', text: 'The derivation is one line each, and writing it out shows the principle is a restatement, not a new law. Newton\u2019s second law for a body of mass m: F = m\u00B7a, where F collects every REAL force. Subtract m\u00B7a from both sides: F \u2212 m\u00B7a = 0. Now name the second term: FI = \u2212m\u00B7a. The equation reads F + FI = 0 \u2014 an EQUILIBRIUM equation in the standard statics form, balanced by a force that exists only on paper. The magnitude of FI is m\u00B7a, exactly the force that would be needed to produce the acceleration; its direction is opposite the acceleration (hence REVERSED effective force); its line of action passes through the mass\u2019s centre of gravity G. The rotational twin follows the same subtraction on the angular equation: T \u2212 I_G\u00B7\u03B1 = 0 becomes T + TI = 0 with TI = \u2212I_G\u00B7\u03B1, the inertia torque, opposing the angular acceleration \u03B1 with magnitude I_G\u00B7\u03B1.' },
    { kind: 'para', text: 'Why the fiction is honest: the inertia force produces no work, changes no motion, and appears in no physical measurement \u2014 it is a device for moving terms across an equation\u2019s equals sign and then pretending they were always forces. Its whole value is procedural. A link that accelerates translationally at a_G and rotationally at \u03B1 carries, in the dressed world, one force FI = \u2212m\u00B7a_G through G and one couple TI = \u2212I_G\u00B7\u03B1 \u2014 and the statics cascade can consume those exactly as it consumes gravity loads and spring forces. Every number the cascade will need is arithmetic on quantities the acceleration chapter already certified; nothing new is measured, nothing invented.' },
    { kind: 'para', text: 'The boundaries of the fiction deserve their own paragraph, because the dressing is easy to over-trust. The inertia force is not a force the ground feels, not a load the bearings measure directly, and not a second Newton\u2019s law \u2014 it exists only inside the dressed bookkeeping, and it must be declared per body, per frame, consistently: an inertial observer prices a body\u2019s motion with F = m\u00B7a and no declaration, while the dressed analyst moves m\u00B7a across the equals sign and calls the machine static. Mixing the two habits in one free body is the classic error \u2014 the acceleration must appear exactly once, either as the right-hand side of Newton\u2019s law or as the declared reversed force, never both. The discipline is one line long but absolute: for every dressed body, write the real forces, write the declarations, demand the sums read zero, and never let a real acceleration slip in as well. Run that way, the fiction is airtight, and the exercises at this lesson\u2019s end hold every dressed free body to exactly that standard.' },
    { kind: 'heading', text: 'The Offset Construction \u2014 Two Effects, One Force' },
    { kind: 'para', text: 'Statics has an old bookkeeping identity that makes the dressed link even simpler: a force F applied at a point offset h from the centre of mass G is EQUIVALENT to the same force applied THROUGH G plus a couple of moment F\u00B7h. The converse is what the linkage analyst wants: a link carrying BOTH a force FI through G and a couple TI can be replaced by ONE force FI, same magnitude and direction, applied at a point offset h = TI/FI from G, PERPENDICULAR to the a_G direction \u2014 on the side chosen so the couple the offset force produces about G has the same sense as TI. Figure 2 draws the construction. This is the move that collapses any accelerating link\u2019s whole inertia \u2014 translation and rotation together \u2014 into a single force with a single line of action, which is exactly the shape the free-body cascade wants to consume.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 the offset construction: FI through G plus the couple TI (left) is replaced by ONE force FI at the offset point h = TI/FI from G, perpendicular to a_G, on the couple-consistent side (right).', svg: tomKF2() },
    { kind: 'para', text: 'The side convention is the one place the construction can go quietly wrong, so the register prices it twice as a certificate. There are always two candidate offset points \u2014 the perpendicular to a_G extends both ways from G \u2014 and the couple\u2019s sense alone chooses: the offset point is the one whose FI\u00B7h moment about G matches TI\u2019s sense. On the engine rod the inertia torque runs clockwise (the rod\u2019s counter-clockwise angular acceleration is being opposed), so the offset point sits on the clockwise-moment side of D, 28.3474015 mm along the perpendicular; on the four-bar coupler the inertia torque runs counter-clockwise (that coupler is being slowed), so its offset point sits on the counter-clockwise side of E, 23.7528122 mm out. The test is mechanical \u2014 compute the sign of the moment the offset force makes about G and match it to TI \u2014 and the figures in this lesson draw both registers on their certified sides, so the reader can check the convention against two worked cases rather than memorize a rule.' },
    { kind: 'heading', text: 'The Piston\u2019s Inertia \u2014 the Extremes Census' },
    { kind: 'para', text: 'The piston is the simplest body in the machine: it translates along the stroke line, so its inertia is one force with no couple. On the register (m_R = 1.5 kg, \u03C9\u00B2r = 20 m s\u207B\u00B2, n = 4) the stroke\u2019s extremes price it in closed form. At the inner dead centre the exact acceleration is a = \u03C9\u00B2r(1 + 1/n) = 20 \u00D7 1.25 = 25 m s\u207B\u00B2 EXACT, aimed toward the crank, so the inertia force is FI = 1.5 \u00D7 25 = 37.5 N EXACT \u2014 the stroke\u2019s maximum, aimed AT the crank. At the outer dead centre a = \u03C9\u00B2r(\u22121 + 1/n) = \u221215 m s\u207B\u00B2, so FI = 22.5 N aimed AWAY from the crank \u2014 reversed, because the acceleration itself has flipped. Between the extremes the force passes through zero exactly once, at the top-speed pose 76.7209779\u00B0 that seat 3.3\u2019s chord located \u2014 the perpendicular-crank shortcut would seat it 0.2911461\u00B0 late at 77.0121239\u00B0, and the exact chord wins \u2014: there the piston coasts, its velocity peaking, its inertia vanishing. Figure 3 draws the three poses side by side.' },
    { kind: 'para', text: 'At the chapter\u2019s worked pose \u03B8 = 60\u00B0 the exact-law read is a_P = 7.5022314 m s\u207B\u00B2, so FI = 1.5 \u00D7 7.5022314 = 11.2533471 N, directed opposite the piston\u2019s acceleration. The approximate law would price 1.5 \u00D7 7.5 = 11.25 N \u2014 the 0.0033471 N difference is the honest shadow of the \u03BB\u00B3 correction the exact differentiated law carries, and on a 1.5 kg piston it is three thousandths of a newton. The lesson carries the exact value throughout, and the census strip beside the extremes shows where in the stroke the worked pose sits: on the speeding-up side of the zero, N still on the inner-dead-centre side of O.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 the piston inertia extremes census: 37.5 N EXACT aimed at the crank at the inner dead centre, zero at the exact top-speed pose 76.7209779\u00B0, and 22.5 N reversed at the outer dead centre (m_R = 1.5 kg, \u03C9\u00B2r = 20 m s\u207B\u00B2, n = 4).', svg: tomKF3() },
    { kind: 'heading', text: 'The Worked Pose \u2014 the Field Spent on the Engine' },
    { kind: 'para', text: 'Figure 4 draws the whole register dressed. The piston\u2019s acceleration a_P = 7.5022314 m s\u207B\u00B2 points toward O along the stroke (the piston is speeding up on its inward stroke), so FI_piston = 11.2533471 N points away from O \u2014 the reversed effective force drawn at the piston pin. The rod is richer: its centre of gravity sits at the midpoint D = (122.6281210, 21.6506351) mm, the acceleration image of seat 3.1 prices a_D = 12.3118652 m s\u207B\u00B2 there with components (\u22128.7511157, \u22128.660254), and the rod\u2019s angular acceleration \u03B1_rod = 87.2523467 rad s\u207B\u00B2 came from the tangential read. With rod mass 2.5 kg and I_G = 0.010 kg\u00B7m\u00B2: FI_rod = 2.5 \u00D7 12.3118652 = 30.7796631 N through D, opposite a_D; TI_rod = 0.010 \u00D7 87.2523467 = 0.8725235 N\u00B7m opposing the rod\u2019s angular acceleration. The offset construction collapses the pair: h_rod = TI_rod/FI_rod = 0.8725235/30.7796631 = 0.0283474015 m = 28.3474015 mm, perpendicular to a_D, on the side the couple\u2019s sense selects \u2014 and the figure marks that application point on the machine.' },
    { kind: 'figure', caption: 'Figure 4 \u2014 the register dressed: FI_piston 11.2533471 N opposite a_P at the piston, and the rod\u2019s inertia collapsed to one force FI_rod 30.7796631 N at the point 28.3474015 mm from D perpendicular to a_D (the couple-consistent side).', svg: tomKF4() },
    { kind: 'callout', tone: 'insight', title: 'The direction census the figure certifies', text: 'Figure 4 is worth reading as a census of directions, because every arrow on it is a sign decision the chapter has already paid for. The piston\u2019s acceleration points toward O (it is speeding up on its inward stroke), so its inertia force points away from O \u2014 the reversal is the whole D\u2019Alembert move in one arrow. The rod midpoint\u2019s acceleration points down-and-left toward the crank region, so the rod\u2019s declared force points up-and-right through its offset point. The rod\u2019s couple sense is clockwise, so the offset sits clockwise of D. Every arrow\u2019s direction was computed, never guessed, and the exercise deck asks the reader to reproduce the same census on new masses \u2014 the fastest audit that the sign machinery has actually transferred. Read the figure once that way and the dressing stops being a formula to apply and becomes a picture to trust.' },
    { kind: 'heading', text: 'The Turning Moment \u2014 OM Becomes an Arm' },
    { kind: 'para', text: 'The kinematic half of the chapter handed the dynamic half a gift it cashes here. With the gas load honestly zero at the worked pose (the inertia-only first model \u2014 the gas superposition rides a later chapter), the net piston effort is F_p = m_R\u00B7a_P = 11.2533471 N, and the crank torque needed to drive the motion is T = F_p\u00B7v_P/\u03C9 by the power balance. But v_P/\u03C9 IS OM \u2014 seat 3.3\u2019s folded velocity read, the perpendicular through O meeting the rod produced. So T = F_p\u00B7OM: the same OM distance Klein\u2019s construction produced as a velocity arm is the turning-moment arm, and the torque prices as T = 11.2533471 \u00D7 0.0488454297 = 0.5496746 N\u00B7m. The two roads \u2014 the arm road and the power road \u2014 are machine-equal by construction, and Figure 5 draws the identity on the configuration. This is the bridge the whole chapter was built to cross: the kinematic read became a force read without one new measurement.' },
    { kind: 'figure', caption: 'Figure 5 \u2014 the turning-moment identity: the piston effort F_p 11.2533471 N acting through the equivalent arm OM 0.0488454297 m gives T 0.5496746 N\u00B7m; the power road T = F_p\u00B7v_P/\u03C9 lands on the identical number because v_P/\u03C9 is OM.', svg: tomKF5() },
    { kind: 'heading', text: 'Every Link, the Same Three Reads \u2014 the Four-Bar Proves It' },
    { kind: 'para', text: 'The rod\u2019s pricing used three reads: a_G from the acceleration image, \u03B1 from the tangential component divided by the link length, and the offset h = TI/FI. The carried four-bar register proves the recipe is linkage-general, not slider-crank-specific. The coupler BC (120 mm, midpoint E) carries m3 = 3 kg with I_G3 = 0.012 kg\u00B7m\u00B2. Seat 3.1\u2019s acceleration image priced a_E = 8.8489296 m s\u207B\u00B2 at E with components (\u22126.8004404, \u22125.6619401), and the coupler\u2019s angular acceleration is \u03B13 = 52.5467408 rad s\u207B\u00B2 (the coupler slowing \u2014 its inertia torque will oppose the slowing). The pricing: FI3 = 3 \u00D7 8.8489296 = 26.5467888 N through E, opposite a_E; TI3 = 0.012 \u00D7 52.5467408 = 0.6305609 N\u00B7m; h = 0.6305609/26.5467888 = 0.0237528122 m = 23.7528122 mm perpendicular to a_E on the couple-consistent side. Figure 6 draws it. ANY planar link of ANY mechanism reduces by the identical three reads \u2014 the procedure is the chapter\u2019s real deliverable, and the checklist strip in the solution bank carries it as five moves.' },
    { kind: 'figure', caption: 'Figure 6 \u2014 the four-bar coupler\u2019s inertia read: FI3 26.5467888 N through E opposite a_E, TI3 0.6305609 N\u00B7m, and the single replacement force 23.7528122 mm from E perpendicular to a_E on the couple-consistent side.', svg: tomKF6() },
    { kind: 'heading', text: 'The Cascade, Previewed on the Register' },
    { kind: 'para', text: 'With the register dressed, the first three lines of the statics cascade can be written right here \u2014 not to finish the force analysis (that is a later chapter\u2019s machinery), but to show what the dressing has bought. Line one, the piston\u2019s dressed free body: along the stroke line it carries the declared inertia force 11.2533471 N pointing away from O, and it must be balanced by the contact force the rod\u2019s small end delivers through the piston pin \u2014 so the rod pushes the piston toward O with exactly 11.2533471 N at this pose. Line two, the rod\u2019s dressed free body: it carries its own single offset force 30.7796631 N acting 28.3474015 mm out from D, plus the two unknown pin reactions at its big end (crank pin) and small end (piston pin) \u2014 four unknown components, and the dressed body supplies exactly four equations (two force sums, two moment sums), so the rod closes honestly.' },
    { kind: 'para', text: 'Line three is the crank\u2019s: the small-end force the rod delivers lands on the piston as the 11.2533471 N balance, the big-end force transmits through the rod\u2019s geometry to the crank pin, and the moment of that pin force about O \u2014 priced through the Klein arm, as the turning-moment section showed \u2014 demands the drive torque 0.5496746 N\u00B7m. Three lines, three bodies, every number already certified, no new measurement anywhere. What the cascade does NOT yet carry is equally worth naming: the gas load on the piston (honestly zero in this inertia-only model), gravity (neglected at mechanism speeds by the book\u2019s standing convention, stated here so the omission is a decision, not an oversight), and friction at the pins. Those arrive with the force-analysis chapters; the dressing\u2019s job \u2014 converting kinematics into consumable static loads \u2014 is complete.' },
    { kind: 'para', text: 'The preview also fixes the reader\u2019s expectations about what the later chapters will add without changing this lesson\u2019s numbers. The equivalent-dynamical-system refinement replaces the rod\u2019s single-mass model with a two-mass equivalent so the pin forces transfer more faithfully; the correction couple adjusts for rods whose centre of gravity is not at the geometric midpoint; the gas-load superposition adds the working-pressure force to the same dressed bodies at the same pose. None of it touches the acceleration field \u2014 seats 3.1 through 3.3 remain the chapter\u2019s kinematic truth \u2014 and none of it changes the five-move procedure. The recipe is stable across the whole dynamic arc of the book: field, a_G, FI, TI, h, and then whatever statics the next chapter brings to the table.' },
    { kind: 'heading', text: 'Where This Leads \u2014 the Cascade and the Balancing Hand-Off' },
    { kind: 'para', text: 'With every link dressed, the machine is static, and the rest is the cascade the statics toolkit owns: pin by pin, each joint\u2019s free body closes its force polygon, the bearing reactions price themselves, and the frame feels the net of everything the moving mass demanded. Two destinations wait beyond this lesson\u2019s promise. The equivalent-dynamical-system refinements \u2014 two-mass rod models, correction couples for rods whose mass distribution is not a simple midpoint \u2014 ride later chapters, as does the gas-load superposition that turns the inertia-only model into the full crank-effort diagram. And the reciprocating residue itself \u2014 37.5 N EXACT inward at one dead centre, 22.5 N reversed at the other, zero once per stroke \u2014 is the unbalanced force the balancing chapter exists to cancel: Figure 7 in the solution bank draws the residue across the stroke as the hand-off it is. The chapter\u2019s arc closes clean: the field measured (3.1), the term priced (3.2), the fold drawn (3.3), the field spent (this lesson) \u2014 and the bill handed to balancing.' },
    { kind: 'table', caption: 'The D\u2019Alembert ledger at \u03B8 = 60\u00B0: every dressed quantity and its read.', head: ['Body', 'Mass / I_G', 'Acceleration read', 'Inertia force', 'Inertia torque / offset'], rows: [
      ['Piston (m_R)', '1.5 kg', 'a_P 7.5022314 m s\u207B\u00B2 toward O', 'FI 11.2533471 N away from O', 'no couple \u2014 pure translation'],
      ['Rod (midpoint D)', '2.5 kg, 0.010 kg\u00B7m\u00B2', 'a_D 12.3118652 (\u22128.7511157, \u22128.660254)', 'FI_rod 30.7796631 N', 'TI_rod 0.8725235 N\u00B7m; h_rod 28.3474015 mm'],
      ['Coupler (midpoint E)', '3 kg, 0.012 kg\u00B7m\u00B2', 'a_E 8.8489296 (\u22126.8004404, \u22125.6619401)', 'FI3 26.5467888 N', 'TI3 0.6305609 N\u00B7m; h 23.7528122 mm'],
      ['Piston at IDC', '1.5 kg', 'a 25 m s\u207B\u00B2 EXACT', 'FI 37.5 N EXACT', 'the stroke\u2019s maximum'],
      ['Piston at ODC', '1.5 kg', 'a \u221215 m s\u207B\u00B2', 'FI 22.5 N reversed', 'away from the crank'],
      ['Piston at top speed', '1.5 kg', 'a_P 0 at 76.7209779\u00B0 EXACT', 'FI 0', 'the stroke\u2019s one zero'],
    ] },
    { kind: 'terms', items: [
      { term: 'D\u2019Alembert principle', def: 'The restatement of Newton\u2019s second law as an equilibrium: declare the reversed effective force FI = \u2212m\u00B7a (and torque TI = \u2212I_G\u00B7\u03B1) alongside the real loads, and the accelerating body balances.' },
      { term: 'Inertia force', def: 'The fictitious force FI = \u2212m\u00B7a_G, magnitude m\u00B7a_G, direction opposite the centre-of-mass acceleration, line of action through G; the acceleration\u2019s bill declared on the statics side of the ledger.' },
      { term: 'Inertia torque', def: 'The fictitious couple TI = \u2212I_G\u00B7\u03B1 opposing the link\u2019s angular acceleration; the rotational half of the dressed load.' },
      { term: 'Reversed effective force', def: 'The inertia force under its classical name \u2014 the effective (accelerating) force with its direction reversed, m\u00B7a pointing against the motion\u2019s change.' },
      { term: 'Offset inertia force', def: 'The single force that replaces the FI-through-G plus TI pair: same FI, applied h = TI/FI from G, perpendicular to a_G, on the couple-consistent side.' },
      { term: 'Dynamic statics', def: 'The working discipline the dressing buys: accelerating machinery analysed exclusively with static tools \u2014 force polygons, moment arms, pin equilibria.' },
      { term: 'Turning-moment identity', def: 'T = F_p\u00B7OM: the crank torque equals the piston effort times the Klein arm, exact because the power balance makes v_P/\u03C9 = OM.' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A link\u2019s centre of mass accelerates at a_G. The inertia force D\u2019Alembert declares for it is:',
        options: [
          'm\u00B7a_G in the SAME direction as the acceleration, applied at the pivot',
          'm\u00B7a_G in the direction of the velocity, applied at G',
          'A torque only \u2014 translation needs no declaration',
          'Half of m\u00B7a_G at each end of the link, always',
          '\u2212m\u00B7a_G \u2014 magnitude m\u00B7a_G, OPPOSITE the acceleration, line of action through G',
        ], answer: 4,
        explain: 'The inertia force is the reversed effective force: FI = \u2212m\u00B7a_G, numerically the accelerating force, direction opposite the acceleration, acting through the centre of gravity so the dressed sum reads zero. Option 1 forgets the reversal; option 2 confuses force with velocity direction; option 3 drops translation; option 4 invents a split with no derivation behind it.' },
      { q: 'A link carries FI = 30 N through G and TI = 0.6 N\u00B7m. The single offset force that replaces the pair sits:',
        options: [
          '0.02 m from G ALONG a_G \u2014 the offset rides the acceleration',
          '0.02 m from G PERPENDICULAR to a_G, on the side that reproduces the couple\u2019s sense \u2014 h = TI/FI',
          '20 m from G along the link \u2014 h = FI/TI',
          'At G itself \u2014 the couple cannot be carried by a single force',
          'Anywhere on the link \u2014 the moment is translation-invariant',
        ], answer: 1,
        explain: 'The offset construction divides the couple by the force: h = TI/FI = 0.6/30 = 0.02 m, laid PERPENDICULAR to the a_G direction on the side whose FI\u00B7h moment about G matches TI\u2019s sense. Option 1 aims the offset along the acceleration (producing no couple at all); option 3 inverts the division and invents the link-span figure; option 4 denies the construction; option 5 confuses couple sense with moment invariance.' },
      { q: 'On the register (m_R 1.5 kg, \u03C9\u00B2r 20 m s\u207B\u00B2, n 4), the piston inertia at the TWO dead centres reads:',
        options: [
          '37.5 N at both \u2014 the extremes are symmetric',
          '22.5 N at the IDC and 37.5 N at the ODC \u2014 reversed both ways',
          '37.5 N EXACT aimed at the crank at the IDC, and 22.5 N REVERSED at the ODC',
          'Zero at both \u2014 the piston is momentarily at rest at each dead centre',
          '11.2533471 N at both \u2014 the worked pose value everywhere',
        ], answer: 2,
        explain: 'At the inner dead centre a = \u03C9\u00B2r(1 + 1/n) = 25 m s\u207B\u00B2 EXACT, so FI = 1.5 \u00D7 25 = 37.5 N EXACT aimed at the crank; at the outer dead centre a = \u03C9\u00B2r(\u22121 + 1/n) = \u221215, so FI = 22.5 N reversed. The asymmetry (37.5 versus 22.5) is the cosine-plus term\u2019s signature. Option 1 assumes symmetry the law denies; option 2 swaps the extremes; option 3 confuses rest with zero acceleration \u2014 the piston is at rest but maximally accelerating; option 5 pins the stroke\u2019s middle value to its ends.' },
      { q: 'The chapter\u2019s turning-moment identity reads T = F_p\u00B7OM. Why is the Klein OM distance the legal arm?',
        options: [
          'Because OM is the crank radius, and torque is force times crank length',
          'It is an approximation good to one percent, like the \u27C2 assumption',
          'Because OM is perpendicular to the rod, and rod-perpendicular arms always price torque',
          'Because Klein\u2019s construction measures the piston effort directly as a length',
          'Because the power balance gives T = F_p\u00B7v_P/\u03C9, and the fold proved v_P = \u03C9\u00B7OM \u2014 so v_P/\u03C9 is OM, machine-exact',
        ], answer: 4,
        explain: 'The identity is the power balance dressed in kinematic clothes: T\u00B7\u03C9 = F_p\u00B7v_P, so T = F_p\u00B7v_P/\u03C9, and seat 3.3\u2019s similarity fold certified v_P = \u03C9\u00B7OM \u2014 substitute and the arm is OM exactly, no approximation anywhere. Option 1 mistakes OM for the crank; option 2 slanders an exact identity with the \u27C2 assumption\u2019s honest error bar; option 3 invents a perpendicularity rule; option 4 confuses the velocity read with a force read.' },
      { q: 'The D\u2019Alembert procedure\u2019s five moves, in the honest order, run:',
        options: [
          'Field, a_G at each CG, FI = \u2212m\u00B7a_G, TI = \u2212I_G\u00B7\u03B1, then h = TI/FI \u2014 and the machine is statics from there',
          'h first, then FI, TI, a_G, the field \u2014 the offset drives everything',
          'Statics cascade first, inertia forces inserted wherever a pin will not balance',
          'FI and TI first from the masses alone, the acceleration field last',
          'The order is free \u2014 the five moves commute',
        ], answer: 0,
        explain: 'The procedure consumes the chapter\u2019s certified field first (the reads), prices each link\u2019s centre-of-mass acceleration, declares the force and torque bills, and only then collapses them to the offset force that the static cascade consumes. Option 1 reverses the dependency \u2014 h is arithmetic ON FI and TI; option 3 smuggles inertia into a cascade that needs it declared up front; option 4 tries to price forces without accelerations; option 5 is false \u2014 each move feeds the next.' },
    ] },
    { kind: 'exercises', title: 'Practice \u2014 spending the field honestly', sets: [
      { level: 'L1', questions: [
        { q: 'State the two declarations D\u2019Alembert\u2019s principle adds to a moving body, with their magnitudes, directions and lines of action.',
          solution: [
            'Split the declarations into the translational and the rotational.',
            'Take the force: FI = \u2212m\u00B7a_G \u2014 magnitude m times the centre-of-mass acceleration, direction OPPOSITE a_G, line of action through G.',
            'Now the torque: TI = \u2212I_G\u00B7\u03B1 \u2014 magnitude I_G times the angular acceleration, sense OPPOSING \u03B1, applied as a free couple on the body.',
            'Check the effect: with both declared alongside the real loads, the dressed sum of forces and moments reads zero \u2014 equilibrium in the statics form.',
            'Check the boundary too: the declarations are bookkeeping, not new physics \u2014 the acceleration appears exactly once, as the declaration or as Newton\u2019s right-hand side, never both.',
            'Hence the one-line answer: the acceleration\u2019s force bill and the angular acceleration\u2019s torque bill, both reversed, both declared.',
          ], answer: 'FI = \u2212m\u00B7a_G through G opposite a_G; TI = \u2212I_G\u00B7\u03B1 opposing \u03B1 \u2014 the dressed body balances.' },
        { q: 'The piston\u2019s mass doubles to 3 kg on the register. What happens to the worked-pose inertia force and the IDC extreme?',
          solution: [
            'Split the question into the two poses and the one law: FI = m\u00B7a.',
            'Take the worked pose: a_P is unchanged at 7.5022314 m s\u207B\u00B2 (mass does not enter kinematics), so FI = 3 \u00D7 7.5022314 = 22.5066942 N \u2014 exactly double 11.2533471.',
            'Now the IDC extreme: a stays 25 m s\u207B\u00B2 EXACT, so FI = 3 \u00D7 25 = 75 N EXACT \u2014 double the 37.5.',
            'Check the honest wording: every inertia read scales LINEARLY with mass at fixed geometry and speed.',
            'Hence the answer: 22.5066942 N at the worked pose and 75 N EXACT at the IDC \u2014 both doubled, the accelerations untouched.',
          ], answer: 'FI worked pose 22.5066942 N; IDC extreme 75 N EXACT \u2014 linear doubling, accelerations unchanged.' },
        { q: 'Why does the piston\u2019s inertia force carry NO inertia torque while the rod\u2019s does?',
          solution: [
            'Split the answer into the two bodies\u2019 motions.',
            'Take the piston: it TRANSLATES along the stroke line \u2014 its angular velocity and angular acceleration are identically zero, so TI = \u2212I_G\u00B7\u03B1 = 0.',
            'Now the rod: it swings (its tilt angle changes) and that swing accelerates \u2014 \u03B1_rod 87.2523467 rad s\u207B\u00B2 on the register \u2014 so the torque bill is real: TI_rod = 0.010 \u00D7 87.2523467 = 0.8725235 N\u00B7m.',
            'Check the general rule: a pure translation bills force only; any spinning or swinging link bills both.',
            'Hence the piston rides the stroke line with one force, and the rod needs the full offset construction.',
          ], answer: 'The piston\u2019s \u03B1 is identically zero (pure translation); the rod swings with \u03B1_rod 87.2523467 rad s\u207B\u00B2, billing TI_rod 0.8725235 N\u00B7m.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Price the piston\u2019s inertia at the worked pose and at both dead centres, and state each force\u2019s direction along the stroke.', figures: [{ caption: 'The D\u2019Alembert procedure checklist: field, a_G, FI, TI, h \u2014 five moves to a dressed machine.', svg: tomKS1() }], solution: [
          'Split the read into the three poses the census teaches.',
          'Take the worked pose \u03B8 = 60\u00B0: a_P = 7.5022314 m s\u207B\u00B2 toward O, so FI = 1.5 \u00D7 7.5022314 = 11.2533471 N aimed AWAY from O (toward the outer end).',
          'Now the IDC: a = 25 m s\u207B\u00B2 EXACT toward O, so FI = 37.5 N EXACT aimed at the crank.',
          'Take the ODC: a = \u221215 m s\u207B\u00B2, so FI = 22.5 N aimed away from the crank \u2014 reversed.',
          'Check the pattern: the inertia force ALWAYS opposes the acceleration, so its direction flips exactly where the acceleration does (past 76.7209779\u00B0).',
          'Hence the ledger: 11.2533471 N away from O at 60\u00B0; 37.5 N EXACT at the crank at IDC; 22.5 N reversed at ODC.',
        ], answer: 'FI 11.2533471 N away from O at 60\u00B0; 37.5 N EXACT at the crank at IDC; 22.5 N reversed at ODC.' },
        { q: 'A shaper\u2019s ram translates at 0.8 m s\u207B\u00B2 with mass 12 kg. Price and aim its inertia force, and state what the dressed free body looks like.',
          solution: [
            'Split the work into the pricing and the dressing.',
            'Take the pricing: FI = m\u00B7a = 12 \u00D7 0.8 = 9.6 N.',
            'Now the aim: opposite the 0.8 m s\u207B\u00B2 acceleration, line of action through the ram\u2019s centre of mass.',
            'Check the dressing: pure translation bills no couple, so the dressed ram is one 9.6 N force through G balancing whatever drives it.',
            'Hence the read: 9.6 N through G, opposite the acceleration \u2014 the ram\u2019s whole inertia in one arrow.',
          ], answer: 'FI 9.6 N through the ram\u2019s G, opposite the 0.8 m s\u207B\u00B2 acceleration; no couple.' },
        { q: 'The register\u2019s crank speeds up to \u03C9 = 30 rad s\u207B\u00B9 with the same geometry. Price the piston inertia at the IDC and the ODC and state the scaling law.',
          solution: [
            'Split the read into the extremes formula and the scaling.',
            'Take the IDC: a = \u03C9\u00B2r(1 + 1/n) = 900 \u00D7 0.05 \u00D7 1.25 = 56.25 m s\u207B\u00B2, so FI = 1.5 \u00D7 56.25 = 84.375 N.',
            'Now the ODC: a = \u03C9\u00B2r(\u22121 + 1/n) = 900 \u00D7 0.05 \u00D7 (\u22120.75) = \u221233.75 m s\u207B\u00B2, so FI = 1.5 \u00D7 33.75 = 50.625 N reversed.',
            'Check the scaling: \u03C9 grew by 1.5, so \u03C9\u00B2 grew by 2.25 \u2014 37.5 \u00D7 2.25 = 84.375 EXACT and 22.5 \u00D7 2.25 = 50.625 EXACT.',
            'Check the zero\u2019s move too: the top-speed pose itself does NOT scale with \u03C9 \u2014 it is pure geometry at n = 4, still 76.7209779\u00B0 exact \u2014 only the force magnitudes ride \u03C9\u00B2.',
            'Hence the law: inertia forces scale QUADRATICALLY in \u03C9 (linearly in \u03C9\u00B2) at fixed geometry \u2014 speed is the expensive variable.',
          ], answer: 'IDC 84.375 N; ODC 50.625 N reversed \u2014 both \u00D72.25 because \u03C9\u00B2 went 400 to 900.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Carry the rod\u2019s full inertia pricing on the register: a_D, FI_rod, TI_rod, h_rod \u2014 and state where the single replacement force acts.', figures: [{ caption: 'The balancing preview strip: the reciprocating residue 37.5 to \u221222.5 N across the stroke, the hand-off chapter 10 cancels.', svg: tomKS2() }], solution: [
          'Split the pricing into the three reads the procedure orders.',
          'Take a_G: seat 3.1\u2019s acceleration image priced the rod midpoint at a_D = 12.3118652 m s\u207B\u00B2, components (\u22128.7511157, \u22128.660254).',
          'Now the force: FI_rod = m\u00B7a_D = 2.5 \u00D7 12.3118652 = 30.7796631 N through D, opposite a_D.',
          'Take the torque: \u03B1_rod = 87.2523467 rad s\u207B\u00B2 from the tangential read, so TI_rod = 0.010 \u00D7 87.2523467 = 0.8725235 N\u00B7m opposing it.',
          'Now the collapse: h_rod = TI_rod/FI_rod = 0.8725235/30.7796631 = 0.0283474015 m = 28.3474015 mm, PERPENDICULAR to a_D on the couple-consistent side.',
          'Hence the single force: 30.7796631 N acting 28.3474015 mm from D on the side the couple\u2019s sense selects \u2014 the rod\u2019s whole inertia in one arrow.',
        ], answer: 'a_D 12.3118652; FI_rod 30.7796631 N; TI_rod 0.8725235 N\u00B7m; h_rod 28.3474015 mm \u27C2 a_D on the couple-consistent side.' },
        { q: 'Verify the turning-moment identity by BOTH roads on the register: the arm road and the power road.',
          solution: [
            'Split the verification into the two roads.',
            'Take the arm road: T = F_p\u00B7OM with F_p = 11.2533471 N and OM = 0.0488454297 m \u2014 T = 11.2533471 \u00D7 0.0488454297 = 0.5496746 N\u00B7m.',
            'Now the power road: T = F_p\u00B7v_P/\u03C9 = 11.2533471 \u00D7 0.9769086/20.',
            'Check the inner identity: v_P/\u03C9 = 0.9769086/20 = 0.04884543 m = OM/1000 \u2014 the fold\u2019s read IS the power balance\u2019s ratio.',
            'Complete the road: T = 11.2533471 \u00D7 0.04884543 = 0.5496746 N\u00B7m \u2014 machine-equal to the arm road at every printed decimal.',
            'Hence the identity holds: one number 0.5496746 N\u00B7m, two roads, zero new measurement.',
          ], answer: 'Both roads land on T = 0.5496746 N\u00B7m because v_P/\u03C9 = OM exactly.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The approximate law prices the worked-pose inertia at 11.25 N; the exact law says 11.2533471 N. Quantify the gap, explain its source, and judge when it matters.',
          solution: [
            'Split the question into the arithmetic, the source and the engineering judgement.',
            'Take the arithmetic: 11.2533471 \u2212 11.25 = 0.0033471 N \u2014 three thousandths of a newton on an 11 N force, about 0.03 percent.',
            'Now the source: the approximate law a = \u03C9\u00B2r(cos \u03B8 + cos 2\u03B8/n) drops the \u03BB\u00B3-order correction the exact differentiated law carries; at n = 4 the correction is small but nonzero.',
            'Check when it matters: a single pose at this scale \u2014 never in the shop; a fatigue census integrating the force over 10\u2079 cycles, or a high-speed machine where \u03C9\u00B2r is large \u2014 the residue accumulates and the exact law pays.',
            'Hence the judgement: carry the exact value in the ledger (the chapter\u2019s law), cite the approximate as its shop-speed shadow \u2014 honest at both resolutions.',
          ], answer: 'Gap 0.0033471 N (0.03 percent), from the dropped \u03BB\u00B3 correction; negligible per-pose, material in census integrals and at high speed.' },
        { q: 'A design variant halves the coupler\u2019s mass and doubles its I_G3 (m3 1.5 kg, I_G3 0.024 kg\u00B7m\u00B2, same registers). Price the new FI3, TI3 and h, and state what moved.',
          solution: [
            'Split the variant into the force half and the torque half.',
            'Take the force: FI3 = m3\u00B7a_E = 1.5 \u00D7 8.8489296 = 13.2733944 N \u2014 halved, because the acceleration field is untouched.',
            'Now the torque: TI3 = 0.024 \u00D7 52.5467408 = 1.2611218 N\u00B7m \u2014 doubled.',
            'Take the offset: h = TI3/FI3 = 1.2611218/13.2733944 = 0.0950112488 m \u2014 compare with the original 0.0237528122 m: the offset QUADRUPLED (torque doubled, force halved).',
            'Check the honest wording: h moved from 23.7528122 to 95.0112488 mm \u2014 the single force now acts four times farther from E, on the same couple-consistent side.',
            'Hence the design lesson: mass prices the force, I_G prices the torque, and h answers to their RATIO \u2014 the two knobs move it independently.',
          ], answer: 'FI3 13.2733944 N (halved); TI3 1.2611218 N\u00B7m (doubled); h 95.0112488 mm (quadrupled) \u2014 the ratio is the lever.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A colleague proposes skipping the inertia forces entirely for a slow press working at 30 rpm, arguing \u201Cthe accelerations are tiny at that speed\u201D. Judge the claim quantitatively using the register\u2019s scaling and the IDC extreme.',
          solution: [
            'Split the judgement into the scaling law and the absolute floor.',
            'Take the scaling: inertia forces run with \u03C9\u00B2 \u2014 at 30 rpm the crank\u2019s \u03C9 = \u03C0 rad s\u207B\u00B9 (\u2248 3.1415927), against the register\u2019s 20: the factor is (\u03C0/20)\u00B2 \u2248 0.0247.',
            'Now the floor: the register\u2019s IDC inertia was 37.5 N, so the press\u2019s equivalent is 37.5 \u00D7 0.0247 \u2248 0.93 N \u2014 real but small against a press\u2019s tonne-class working loads.',
            'Check the honest scope: the claim survives for the press\u2019s FORMING loads, but the same press\u2019s return stroke, its bearings\u2019 wear census and its balancing budget still see the residue, and any speed-up multiplies it by the square of the speed ratio.',
            'Hence the verdict: defensible at 30 rpm for the forming loads alone; the procedure stays in the analysis because the residue never actually vanishes and it scales dangerously.',
          ], answer: 'At 30 rpm the IDC residue drops to order 1 N (factor (\u03C0/20)\u00B2 \u2248 0.0247) \u2014 defensible for forming loads, but the residue never vanishes and scales with \u03C9\u00B2.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design check: a compressor piston (m_R 2.2 kg) runs the register geometry at \u03C9 = 24 rad s\u207B\u00B9. Price the IDC inertia force, the worked-pose force at \u03B8 = 60\u00B0 (exact law), and the turning moment at the worked pose; state which numbers scale quadratically and which linearly.',
          solution: [
            'Split the design check into the extremes, the pose and the torque, tracking each scaling.',
            'Take the kinematic base: at \u03C9 = 24 the register\u2019s a_P scales by (24/20)\u00B2 = 1.44 \u2014 a_P worked pose = 7.5022314 \u00D7 1.44 = 10.8032132 m s\u207B\u00B2 (exact-law scaling is clean in \u03C9\u00B2).',
            'Now the mass: 2.2/1.5 = 1.4666667 linear.',
            'Take the IDC: a = \u03C9\u00B2r(1 + 1/n) = 576 \u00D7 0.05 \u00D7 1.25 = 36 m s\u207B\u00B2 EXACT, so FI = 2.2 \u00D7 36 = 79.2 N EXACT \u2014 quadratic in \u03C9, linear in m.',
            'Now the worked pose: FI = 2.2 \u00D7 10.8032132 = 23.7670690 N.',
            'Take the torque: OM is unchanged (geometry!), so T = F_p\u00B7OM = 23.7670690 \u00D7 0.0488454297 = 1.1609127 N\u00B7m \u2014 quadratic in \u03C9 and linear in m, riding the SAME arm.',
            'Hence the design read: IDC 79.2 N EXACT; worked pose 23.7670690 N; T 1.1609127 N\u00B7m \u2014 accelerations and the arm quadratic/unchanged, forces and torque linear in mass.',
          ], answer: 'IDC 79.2 N EXACT; worked pose FI 23.7670690 N; T 1.1609127 N\u00B7m \u2014 accelerations quadratic in \u03C9, the OM arm unchanged, forces linear in m.' },
      ] },
    ] },
  ],
}

export default lessonTom304
