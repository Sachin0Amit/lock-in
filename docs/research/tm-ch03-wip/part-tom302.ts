import type { Block, Lesson } from '../../../src/data/library/types'

// seat 3.2 (tom302), ENG RUN 42 — theory-of-machines ch.3 'Acceleration
// Analysis'. Orchestrator direct-write on the banked spec (the RUN 41/33/37/40
// fallback law; the gateway wave died empty four launches this cycle — whole
// wave 3/3, fast-tier staged probe 1/1 — the subagent channel is dead today).
// Every number rides pin_check_tm3.py 119/119 ALL GREEN at engine truth
// exactly (the NEW quick-return register: O2P 145.4656456, split
// 0.215968/0.5900356, omegaL 4.0561851, aCor 1.7520125, polygon
// 5.0213123/4.4659466, alphaL 30.7010399, |aQ| 5.066807), SOURCE_LOG
// eng-tm-ch03-ground, helper family tomI (c302, f302). STUDY-NEVER-REPRODUCE
// absolute: no book sentence, figure or example appears here — the registers
// are OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomI — palette c302, font f302 (seat 3.2 only)
// ------------------------------------------------------------------
const c302 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f302 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomISvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomITxt = (x: number, y: number, s: string, size = 13, color = c302.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomILine = (x1: number, y1: number, x2: number, y2: number, color = c302.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomIRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomICirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomIDot = (x: number, y: number, color = c302.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomIPoly = (pts: [number, number][], color = c302.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomIArrow = (x1: number, y1: number, x2: number, y2: number, color = c302.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomILine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomIBadge = (cx: number, cy: number, label: string): string =>
  tomICirc(cx, cy, 11, c302.panel, c302.ink, 1.5) + tomITxt(cx, cy + 3.5, label, 10.5, c302.ink, 'middle', '700')
const tomIPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c302.panel}" stroke="${c302.ink}" stroke-width="1.5"/>` + tomITxt(cx, y + size + 4, s, size, c302.ink, 'middle', '700')
}
const tomIHalo = (x: number, y: number, s: string, size = 13, color = c302.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f302}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomIF1..tomIF6 (every coordinate computed from the pinned
// register values; physics y-up mapped to canvas y-down by the local
// mappers, scales stated in the comments)
// ------------------------------------------------------------------
const tomIF1 = (): string => {
  // the delta-t bookkeeping: velocity triangles at t and t+dt (slider B on
  // rotating link OA), then the change ledger — scale 42 px per m/s
  const g: string[] = []
  g.push(tomITxt(400, 22, 'THE \u03B4t BOOKKEEPING \u2014 ONE SLIDE, ONE TURN, FOUR CHANGES', 11.5, c302.ink))
  // panel 1: the instant t (link at 30 deg, slider at r = 100 px)
  const O1: [number, number] = [120, 250]
  const dir1: [number, number] = [Math.cos(-Math.PI / 6), Math.sin(-Math.PI / 6)]
  const B1: [number, number] = [O1[0] + 100 * dir1[0], O1[1] + 100 * dir1[1]]
  g.push(tomIRect(20, 40, 240, 240, c302.white, c302.sep, 1.5, 8))
  g.push(tomITxt(140, 62, 'at time t', 11.5, c302.tealInk, 'middle', '700'))
  g.push(tomIArrow(O1[0], O1[1], O1[0] + 150 * dir1[0], O1[1] + 150 * dir1[1], c302.teal, 3))
  g.push(tomITxt(O1[0] - 14, O1[1] - 12, 'O', 11.5, c302.ink))
  g.push(tomITxt(O1[0] + 142, O1[1] - 78, 'A', 11.5, c302.ink))
  g.push(tomIDot(B1[0], B1[1], c302.red, 4.5))
  g.push(tomITxt(B1[0] + 16, B1[1] - 6, 'B', 11, c302.ink))
  // slide velocity v at B, perpendicular to OA, CCW sense
  const vdir: [number, number] = [-dir1[1], dir1[0]]
  g.push(tomIArrow(B1[0], B1[1], B1[0] + 58 * vdir[0], B1[1] + 58 * vdir[1], c302.amber, 3))
  g.push(tomIHalo(238, 238, 'v', 11.5, c302.amber, 'start'))
  g.push(tomIHalo(140, 262, 'the slider sits at radius r on the turning link', 10, c302.mid))
  // panel 2: the instant t+dt (link turned by dt, slider at r+dr)
  const O2p: [number, number] = [420, 250]
  const dir2: [number, number] = [Math.cos(-Math.PI / 6 - 0.22), Math.sin(-Math.PI / 6 - 0.22)]
  const B2: [number, number] = [O2p[0] + 118 * dir2[0], O2p[1] + 118 * dir2[1]]
  g.push(tomIRect(320, 40, 240, 240, c302.white, c302.sep, 1.5, 8))
  g.push(tomITxt(440, 62, 'at time t + \u03B4t', 11.5, c302.tealInk, 'middle', '700'))
  g.push(tomIArrow(O2p[0], O2p[1], O2p[0] + 150 * dir2[0], O2p[1] + 150 * dir2[1], c302.teal, 3))
  g.push(tomITxt(O2p[0] - 14, O2p[1] - 12, 'O', 11.5, c302.ink))
  g.push(tomIDot(B2[0], B2[1], c302.red, 4.5))
  g.push(tomIHalo(B2[0] - 18, B2[1] + 2, 'B\u2032', 11, c302.ink, 'end'))
  const vdir2: [number, number] = [-dir2[1], dir2[0]]
  g.push(tomIArrow(B2[0], B2[1], B2[0] + 70 * vdir2[0], B2[1] + 70 * vdir2[1], c302.amber, 3))
  g.push(tomIHalo(B2[0] + 40 * vdir2[0], B2[1] + 40 * vdir2[1] - 10, 'v + \u03B4v', 11.5, c302.amber, 'end'))
  g.push(tomIHalo(440, 262, 'link turned by \u03B4\u03B8 = \u03C9\u00B7\u03B4t; slider out by \u03B4r', 10, c302.mid))
  // panel 3: the change ledger triangle (v+dv laid, then the pieces)
  g.push(tomIRect(620, 40, 170, 240, c302.white, c302.sep, 1.5, 8))
  g.push(tomITxt(705, 62, 'the change ledger', 11.5, c302.tealInk, 'middle', '700'))
  const L1: [number, number] = [648, 100]
  const L2: [number, number] = [648 + 62 * vdir[0], 100 + 62 * vdir[1]]
  const L3: [number, number] = [648 + 78 * vdir2[0], 100 + 78 * vdir2[1]]
  g.push(tomIArrow(L1[0], L1[1], L2[0], L2[1], c302.amber, 3))
  g.push(tomIArrow(L1[0], L1[1], L3[0], L3[1], c302.orange, 3))
  g.push(tomIArrow(L2[0], L2[1], L3[0], L3[1], c302.red, 2.4))
  g.push(tomIHalo(638, 116, 'v', 11, c302.amber, 'end'))
  g.push(tomIHalo(L3[0] + 6, L3[1] - 6, 'v + \u03B4v', 10.5, c302.orange, 'start'))
  g.push(tomIHalo((L2[0] + L3[0]) / 2 + 8, (L2[1] + L3[1]) / 2 + 16, '\u03B4v', 10.5, c302.red, 'start'))
  g.push(tomIHalo(705, 262, 'split \u03B4v along / across', 10, c302.mid))
  g.push(tomIPill(400, 316, 'radial ledger \u2192 dv/dt \u2212 \u03C9\u00B2r \u00B7 tangential ledger \u2192 2v\u03C9 + r\u03B1 \u2014 the 2v\u03C9 is NEW', 11.5))
  return tomISvg(800, 340, 'The delta-t bookkeeping: two panels show a slider on a turning link at time t and at time t plus delta-t with the slide velocity grown and the link turned, and the change ledger triangle splits the velocity change into a radial piece and a tangential piece whose tangential ledger lands two v omega plus r alpha.', g)
}

const tomIF2 = (): string => {
  // the 2-v-omega anatomy: the two v-omega terms drawn separately
  const g: string[] = []
  g.push(tomITxt(400, 22, 'WHY THE COEFFICIENT IS 2 \u2014 THE TWO v\u03C9 TERMS, DRAWN', 11.5, c302.ink))
  // panel 1: the direction-rotation term — v's direction swept by the turn
  const g1: string[] = []
  const C1: [number, number] = [200, 150]
  g1.push(tomIArrow(C1[0] - 90, C1[1], C1[0] + 90, C1[1], c302.teal, 3))
  g1.push(tomITxt(C1[0] - 102, C1[1] + 4, 'v\u2092\u1D43', 11, c302.teal, 'end'))
  g1.push(tomIArrow(C1[0] - 90, C1[1] - 46, C1[0] + 90, C1[1] - 46, c302.teal, 3))
  g1.push(tomITxt(C1[0] - 94, C1[1] - 42, 'v\u2092\u1D43 at t + \u03B4t', 11, c302.teal, 'end'))
  g1.push(tomICirc(C1[0], C1[1], 46, 'none', c302.sep, 1.4, '4 3'))
  g1.push(tomIArrow(C1[0] + 90, C1[1] - 46, C1[0] + 90, C1[1], c302.amber, 3))
  g1.push(tomIHalo(C1[0] + 100, C1[1] - 20, 'v\u00B7\u03B4\u03B8', 10.5, c302.amber, 'start'))
  g1.push(tomITxt(200, 208, 'the turn rotates the slide direction at rate \u03C9 \u2192 v\u03C9', 10.5, c302.mid))
  g.push(tomIRect(20, 34, 370, 186, c302.white, c302.sep, 1.5, 8))
  g.push(...g1)
  // panel 2: the peripheral-growth term — the radius grows under the spin
  const g2: string[] = []
  const O2: [number, number] = [600, 190]
  g2.push(tomIArrow(O2[0], O2[1], O2[0] + 34, O2[1] - 118, c302.teal, 3))
  g2.push(tomITxt(O2[0] + 12, O2[1] - 130, 'A', 11, c302.ink))
  g2.push(tomIDot(O2[0] + 40, O2[1] - 62, c302.red, 4.5))
  g2.push(tomIDot(O2[0] + 44, O2[1] - 116, c302.red, 4.5))
  g2.push(tomIArrow(O2[0] + 40, O2[1] - 62, O2[0] + 4, O2[1] - 62, c302.amber, 2.6))
  g2.push(tomIArrow(O2[0] + 44, O2[1] - 116, O2[0] + 8, O2[1] - 116, c302.amber, 2.6))
  g2.push(tomIHalo(O2[0] - 8, O2[1] - 58, '\u03C9\u00B7r', 10.5, c302.amber, 'end'))
  g2.push(tomIHalo(O2[0] - 4, O2[1] - 112, '\u03C9(r + \u03B4r)', 10.5, c302.amber, 'end'))
  g2.push(tomIHalo(O2[0] + 60, O2[1] - 88, '\u03C9\u00B7\u03B4r', 10.5, c302.orange, 'start'))
  g2.push(tomITxt(600, 208, 'the slide grows the radius at rate v \u2192 \u03C9\u00B7v', 10.5, c302.mid))
  g.push(tomIRect(410, 34, 370, 186, c302.white, c302.sep, 1.5, 8))
  g.push(...g2)
  g.push(tomIPill(400, 252, 'two independent v\u03C9 pieces \u2014 one from the turn, one from the slide \u2014 sum to 2v\u03C9', 11.5))
  return tomISvg(800, 278, 'The two v omega terms: the left panel shows the turn rotating the slide velocity direction pricing one v omega piece and the right panel shows the slide growing the radius so the peripheral velocity grows another v omega piece, and the two sum to the Coriolis coefficient two.', g)
}

const tomIF3 = (): string => {
  // the four-case direction-rule deck: rotate v 90 degrees in the omega sense
  const g: string[] = []
  g.push(tomITxt(400, 22, 'THE DIRECTION RULE \u2014 ROTATE v BY 90\u00B0 IN THE \u03C9 SENSE', 11.5, c302.ink))
  const panel = (x: number, title: string, wsign: 1 | -1, vout: 1 | -1, sub: string): void => {
    g.push(tomIRect(x, 34, 182, 190, c302.white, c302.sep, 1.5, 8))
    g.push(tomITxt(x + 91, 54, title, 10.5, c302.tealInk, 'middle', '700'))
    const cx = x + 91, cy = 140
    // the rotating link with its omega curl arrow
    g.push(tomILine(cx - 46, cy, cx + 46, cy, c302.teal, 3))
    g.push(tomIDot(cx, cy, c302.ink, 3.5))
    const ca = wsign === 1 ? cy - 40 : cy + 40
    g.push(tomIArrow(cx - 30, ca, cx + 30, ca, c302.sep, 2.2))
    g.push(tomITxt(cx - 46, ca + (wsign === 1 ? -8 : 14), '\u03C9 ' + (wsign === 1 ? 'CCW' : 'CW'), 10.5, c302.mid, 'end'))
    // the slide vector v (outward = to the right)
    const vlen = 44 * vout
    g.push(tomIArrow(cx, cy, cx + vlen, cy, c302.amber, 3))
    // the Coriolis direction: rotate v by 90 deg in the omega sense
    const corY = cy - wsign * 44 * vout
    g.push(tomIArrow(cx, cy, cx, corY, c302.red, 3.2))
    g.push(tomIHalo(cx + (vout === 1 ? 54 : -54), cy + 4, 'v', 11, c302.amber, vout === 1 ? 'start' : 'end'))
    g.push(tomIHalo(cx + 8, corY + (wsign === 1 ? -6 : 8), '2\u03C9v', 11, c302.red, 'start'))
    g.push(tomITxt(x + 91, 208, sub, 9.8, c302.mid))
  }
  panel(10, '1 \u00B7 CCW \u00D7 OUTWARD', 1, 1, 'Coriolis points up-left of the slide')
  panel(206, '2 \u00B7 CCW \u00D7 INWARD', 1, -1, 'Coriolis points down-left of the slide')
  panel(402, '3 \u00B7 CW \u00D7 OUTWARD', -1, 1, 'Coriolis points down-right of the slide')
  panel(598, '4 \u00B7 CW \u00D7 INWARD', -1, -1, 'Coriolis points up-right of the slide')
  g.push(tomIPill(400, 258, 'the rule never changes: v turned a quarter-turn the way \u03C9 is turning', 11.5))
  return tomISvg(800, 284, 'The four-case direction deck: four panels pair the link spin sense counter-clockwise or clockwise with the slide direction outward or inward, and each draws the slide vector and the Coriolis direction obtained by rotating the slide ninety degrees in the spin sense.', g)
}

// ------------------------------------------------------------------
// the register figures (the NEW quick-return at theta = 60, every
// coordinate computed from pin_check_tm3.py's pinned values; physics
// y-up mapped to canvas y-down, scale 1.35 px/mm, velocities 210 px
// per m/s, accelerations 13.5 px per m/s2)
// ------------------------------------------------------------------
const tomIF4 = (): string => {
  // the quick-return register TO SCALE with the velocity split drawn at P
  const S = 1.35, CX = 300, CY = 200 // O1 at (300,200); P phys (25,43.3012702)
  const M = (x: number, y: number): [number, number] => [CX + S * x, CY - S * y]
  const O1 = M(0, 0)
  const P = M(25, 43.3012702)
  const O2 = M(0, -100)
  const g: string[] = []
  g.push(tomITxt(400, 22, 'THE QUICK-RETURN REGISTER AT \u03B8 = 60\u00B0 \u2014 TO SCALE, THE VELOCITY SPLIT', 11.5, c302.ink))
  // the slot line O2 -> P produced beyond P (unit O2->P = (0.1718666, 0.9851276))
  const su: [number, number] = [0.1718666, 0.9851276]
  const P2 = M(25 + 62 * su[0], 43.3012702 + 62 * su[1])
  g.push(tomILine(O2[0], O2[1], P2[0], P2[1], c302.orange, 3))
  g.push(tomILine(O1[0], O1[1], P[0], P[1], c302.teal, 3.5))
  // the ground pivots
  g.push(tomIDot(O1[0], O1[1], c302.ink, 4.5))
  g.push(tomIDot(O2[0], O2[1], c302.ink, 4.5))
  g.push(tomITxt(O1[0] - 22, O1[1] + 4, 'O\u2081', 11.5, c302.ink))
  g.push(tomITxt(O2[0] - 24, O2[1] + 4, 'O\u2082', 11.5, c302.ink))
  g.push(tomIDot(P[0], P[1], c302.red, 4.5))
  // velocity split at P: vP = 0.6283185 along (-0.8660254, 0.5);
  // components: v_slide 0.215968 along slot unit, v_perp 0.5900356 along (-0.9851276, 0.1718666)
  const VS = 210 // px per m/s
  const vs: [number, number] = [0.1718666 * 0.215968 * VS, -0.9851276 * 0.215968 * VS]
  const vp: [number, number] = [-0.9851276 * 0.5900356 * VS, -0.1718666 * 0.5900356 * VS]
  const vP: [number, number] = [-0.8660254 * 0.6283185 * VS, -0.5 * 0.6283185 * VS]
  g.push(tomIArrow(P[0], P[1], P[0] + vs[0], P[1] + vs[1], c302.amber, 3))
  g.push(tomIArrow(P[0], P[1], P[0] + vp[0], P[1] + vp[1], c302.green, 3))
  g.push(tomILine(P[0] + vs[0], P[1] + vs[1], P[0] + vP[0], P[1] + vP[1], c302.amber, 1.6, '4 3'))
  g.push(tomILine(P[0] + vp[0], P[1] + vp[1], P[0] + vP[0], P[1] + vP[1], c302.green, 1.6, '4 3'))
  g.push(tomIArrow(P[0], P[1], P[0] + vP[0], P[1] + vP[1], c302.red, 2.2))
  g.push(tomIHalo(P[0] + vs[0] + 10, P[1] + vs[1] + 18, 'v_slide 0.215968', 10.5, c302.amber, 'start'))
  g.push(tomIHalo(P[0] + vp[0] - 10, P[1] + vp[1] + 22, 'v\u27C2 0.5900356', 10.5, c302.green, 'end'))
  g.push(tomIHalo(P[0] + vP[0] - 12, P[1] + vP[1] - 6, 'vP 0.6283185', 10.5, c302.red, 'end'))
  g.push(tomIHalo(O1[0] + 30, O1[1] - 12, 'crank 50 mm \u00B7 120 rpm', 10.5, c302.teal, 'start'))
  g.push(tomIHalo(O2[0] + 12, O2[1] - 13, 'O\u2082P = 145.4656456 mm', 10.5, c302.orange, 'start'))
  g.push(tomIHalo(60, 92, '\u03C9_lever = 0.5900356 / 0.1454656', 10.5, c302.ink, 'start'))
  g.push(tomIHalo(60, 108, '          = 4.0561851 rad s\u207B\u00B9', 10.5, c302.ink, 'start'))
  g.push(tomIPill(400, 372, 'the pin\u2019s velocity splits along and across the slot \u2014 the across piece spins the lever', 11.5))
  return tomISvg(800, 396, 'The quick-return register to scale at the sixty-degree pose: the crank from O1 to the pin P, the slotted lever line from O2 through P produced, and the pin velocity of 0.6283185 metres per second resolved into the outward slide of 0.215968 along the slot and the across piece of 0.5900356 that spins the lever at 4.0561851 radians per second.', g)
}

const tomIF5 = (): string => {
  // the Coriolis overlay: a_Cor perpendicular to the slot at P, the lever's
  // centripetal toward O2, the lever's own spin sense marked
  const S = 1.35, CX = 300, CY = 200
  const M = (x: number, y: number): [number, number] => [CX + S * x, CY - S * y]
  const O1 = M(0, 0)
  const P = M(25, 43.3012702)
  const O2 = M(0, -100)
  const g: string[] = []
  g.push(tomITxt(400, 22, 'THE CORIOLIS READ ON THE REGISTER \u2014 2\u03C9v AT THE SLOT', 11.5, c302.ink))
  const su: [number, number] = [0.1718666, 0.9851276]
  const P2 = M(25 + 62 * su[0], 43.3012702 + 62 * su[1])
  g.push(tomILine(O2[0], O2[1], P2[0], P2[1], c302.orange, 3))
  g.push(tomILine(O1[0], O1[1], P[0], P[1], c302.teal, 3.5))
  g.push(tomIDot(O1[0], O1[1], c302.ink, 4.5))
  g.push(tomIDot(O2[0], O2[1], c302.ink, 4.5))
  g.push(tomITxt(O1[0] - 26, O1[1] + 18, 'O\u2081', 11.5, c302.ink))
  g.push(tomITxt(O2[0] - 24, O2[1] + 4, 'O\u2082', 11.5, c302.ink))
  g.push(tomIDot(P[0], P[1], c302.red, 4.5))
  // the lever's spin sense curl at O2 (CCW)
  g.push(tomIArrow(O2[0] + 34, O2[1] - 8, O2[0] + 22, O2[1] - 30, c302.sep, 2.2))
  g.push(tomIHalo(O2[0] + 40, O2[1] - 26, '\u03C9_L CCW', 10.5, c302.mid, 'start'))
  // a_Cor = 1.7520125 along (-0.9851276, 0.1718666) at P
  const AS = 13.5 // px per m/s2
  const acx: [number, number] = [-0.9851276 * 1.7520125 * AS, -0.1718666 * 1.7520125 * AS]
  const arx: [number, number] = [-0.1718666 * 2.3932936 * AS, 0.9851276 * 2.3932936 * AS]
  g.push(tomIArrow(P[0], P[1], P[0] + arx[0], P[1] + arx[1], c302.amber, 3))
  g.push(tomIArrow(P[0], P[1], P[0] + acx[0], P[1] + acx[1], c302.red, 3.5))
  g.push(tomIHalo(P[0] + arx[0] - 8, P[1] + arx[1] + 20, 'a\u02B3_Q/O\u2082 2.3932936', 10.5, c302.amber, 'end'))
  g.push(tomIHalo(P[0] + acx[0] - 12, P[1] + acx[1] - 8, 'a_Cor 1.7520125', 10.5, c302.red, 'end'))
  g.push(tomIHalo(430, 150, 'a_Cor = 2 \u00D7 4.0561851 \u00D7 0.215968', 10.5, c302.ink, 'start'))
  g.push(tomIHalo(430, 166, '      = 1.7520125 m s\u207B\u00B2 \u27C2 slot', 10.5, c302.ink, 'start'))
  g.push(tomIHalo(430, 190, 'the rule: v_slide turned 90\u00B0 CCW', 10.5, c302.mid, 'start'))
  g.push(tomIHalo(430, 206, '(the lever\u2019s own spin sense)', 10.5, c302.mid, 'start'))
  g.push(tomIPill(400, 372, 'ignore this side and the lever polygon closes wrong by tens of percent', 11.5))
  return tomISvg(800, 396, 'The Coriolis overlay on the quick-return register: the lever spins counter-clockwise at 4.0561851 radians per second, the outward slide of 0.215968 metres per second prices a Coriolis component of 1.7520125 metres per second squared drawn perpendicular to the slot, beside the lever centripetal of 2.3932936 aimed from the pin toward O2.', g)
}

const tomIF6 = (): string => {
  // the full acceleration polygon TO SCALE — pole o'; the aQ road:
  // a_P seed -> a_Cor (known) -> a_rel (along slot, unknown) closes on aQ;
  // the lever road: a^r_Q/O2 -> a^t_Q/O2 (perp slot, unknown) reaches aQ too.
  // Register-frame vectors (pinned): aP (-3.9478418,-6.8377363), aCor
  // (-1.7259444,+0.3011042), aRel -5.0213123*slot = (-0.863, -4.946...),
  // aQ (-4.810814,-1.5901579)?? — canvas: S = 13.5, pole at (150, 330),
  // physics x right, y DOWN as drawn (canvas frame = register frame, y down)
  // canvas dirs (physics y-up flipped to canvas y-down): aP (−0.5,+0.866);
  // aCor (−0.9851276,−0.1718666); aRel +slot (0.1718666,−0.9851276);
  // a^r (−0.1718666,+0.9851276); a^t (−0.9851276,−0.1718666)
  const S = 26
  const pole: [number, number] = [600, 90]
  const apEnd: [number, number] = [pole[0] - S * 7.8956835 * 0.5, pole[1] + S * 7.8956835 * 0.8660254]
  const corEnd: [number, number] = [apEnd[0] - S * 1.7520125 * 0.9851276, apEnd[1] - S * 1.7520125 * 0.1718666]
  const aqEnd: [number, number] = [corEnd[0] + S * 5.0213123 * 0.1718666, corEnd[1] - S * 5.0213123 * 0.9851276]
  // the lever road from the pole: a^r (toward O2 = −slot) then a^t (perp slot)
  const rEnd: [number, number] = [pole[0] - S * 2.3932936 * 0.1718666, pole[1] + S * 2.3932936 * 0.9851276]
  const tEnd: [number, number] = [rEnd[0] - S * 4.4659466 * 0.9851276, rEnd[1] - S * 4.4659466 * 0.1718666]
  const g: string[] = []
  g.push(tomITxt(400, 22, 'THE FULL ACCELERATION POLYGON \u2014 THE CORIOLIS SIDE AS A KNOWN', 11.5, c302.ink))
  // the aQ road
  g.push(tomIArrow(pole[0], pole[1], apEnd[0], apEnd[1], c302.teal, 3.5))
  g.push(tomIArrow(apEnd[0], apEnd[1], corEnd[0], corEnd[1], c302.red, 3.2))
  g.push(tomILine(corEnd[0], corEnd[1], aqEnd[0], aqEnd[1], c302.amber, 2.6, '6 4'))
  g.push(tomIDot(aqEnd[0], aqEnd[1], c302.ink, 4))
  // the lever road
  g.push(tomIArrow(pole[0], pole[1], rEnd[0], rEnd[1], c302.orange, 3))
  g.push(tomILine(rEnd[0], rEnd[1], tEnd[0], tEnd[1], c302.orange, 2.4, '6 4'))
  // the closing line pole -> aq
  g.push(tomILine(pole[0], pole[1], aqEnd[0], aqEnd[1], c302.green, 2.2, '5 4'))
  g.push(tomIHalo(pole[0] + 12, pole[1] + 4, "o'", 11.5, c302.ink, 'start'))
  g.push(tomIHalo((pole[0] + apEnd[0]) / 2 - 12, (pole[1] + apEnd[1]) / 2 + 18, 'a_P 7.8956835', 10.5, c302.teal, 'end'))
  g.push(tomIHalo(474, 288, 'a_Cor 1.7520125 (known)', 10.5, c302.red, 'middle'))
  g.push(tomIHalo(473.8, 168, 'a_rel 5.0213123', 10.5, c302.amber, 'start'))
  g.push(tomIHalo((pole[0] + rEnd[0]) / 2 + 8, (pole[1] + rEnd[1]) / 2 + 14, 'a\u02B3_Q/O\u2082 2.3932936', 10.5, c302.orange, 'start'))
  g.push(tomIHalo((rEnd[0] + tEnd[0]) / 2 - 8, (rEnd[1] + tEnd[1]) / 2 - 6, 'a\u1D57_Q/O\u2082 4.4659466', 10.5, c302.orange, 'end'))
  g.push(tomIHalo(aqEnd[0] + 12, aqEnd[1] - 19, "a_Q 5.066807", 10.5, c302.green, 'start'))
  g.push(tomIHalo(120, 352, '\u03B1_lever = 4.4659466 / 0.1454656 = 30.7010399 rad s\u207B\u00B2', 10.5, c302.mid, 'start'))
  g.push(tomIPill(400, 384, 'two roads, one aQ \u2014 the Coriolis side rides as a KNOWN, the two unknowns close honestly', 11.5))
  return tomISvg(800, 408, 'The full acceleration polygon of the quick-return to scale: from the pole the seed aP of 7.8956835, then the known Coriolis side of 1.7520125, then the unknown relative slide of 5.0213123 along the slot closing on aQ of 5.066807, while the lever road of centripetal 2.3932936 and tangential 4.4659466 reaches the same point, pricing the lever angular acceleration at 30.7010399 radians per second squared.', g)
}

// ------------------------------------------------------------------
// solution figures tomIS1..tomIS2
// ------------------------------------------------------------------
const tomIS1 = (): string => {
  // the when-does-it-appear census: three panels
  const g: string[] = []
  g.push(tomITxt(400, 22, 'WHEN DOES THE TERM APPEAR? \u2014 THE CENSUS', 11.5, c302.ink))
  const cell = (x: number, n: string, title: string, art: string[], verdict: string, vcolor: string): void => {
    g.push(tomIRect(x, 34, 246, 200, c302.white, c302.sep, 1.5, 8))
    g.push(tomIBadge(x + 24, 58, n))
    g.push(tomITxt(x + 130, 62, title, 10.5, c302.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomITxt(x + 123, 214, verdict, 10.5, vcolor, 'middle', '700'))
  }
  cell(14, '1', 'PURE STRAIGHT SLIDE', [
    tomILine(50, 160, 226, 160, c302.teal, 3),
    tomIDot(120, 160, c302.red, 4.5),
    tomIArrow(120, 160, 168, 160, c302.amber, 3),
    tomIHalo(176, 152, 'v', 10.5, c302.amber, 'start'),
    tomIHalo(138, 186, '\u03C9 = 0', 10.5, c302.mid),
  ], 'no Coriolis term', c302.mid)
  cell(277, '2', 'PINNED PAIR (seat 3.1)', [
    tomIDot(320, 150, c302.ink, 4),
    tomIDot(430, 130, c302.ink, 4),
    tomILine(320, 150, 430, 130, c302.teal, 3),
    tomIArrow(430, 130, 452, 96, c302.amber, 2.6),
    tomIHalo(458, 90, 'v', 10.5, c302.amber, 'start'),
    tomIHalo(375, 186, 'v_slide = 0 \u2014 the pair is pinned', 10, c302.mid),
  ], 'no Coriolis term', c302.mid)
  cell(540, '3', 'SLIDE ON A TURNING LINK', [
    tomILine(570, 170, 750, 130, c302.teal, 3),
    tomIDot(660, 150, c302.red, 4.5),
    tomIArrow(660, 150, 706, 142, c302.amber, 3),
    tomIArrow(660, 150, 648, 108, c302.red, 3.2),
    tomIHalo(712, 134, 'v_slide', 10, c302.amber, 'start'),
    tomIHalo(600, 100, '2\u03C9v', 11, c302.red, 'start'),
    tomIHalo(760, 186, '\u03C9 \u2260 0 and v_slide \u2260 0', 10, c302.mid, 'end'),
  ], '2\u03C9v APPEARS', c302.red)
  g.push(tomIPill(400, 262, 'both factors must live \u2014 the term is the product of the turn and the slide', 11.5))
  return tomISvg(800, 288, 'The appearance census: three panels show a pure straight slide with no term, the pinned-pair world of the acceleration polygons with no term, and a block sliding on a turning link where the two omega v term appears, because both the spin and the slide are alive.', g)
}

const tomIS2 = (): string => {
  // the five-move recipe strip
  const g: string[] = []
  g.push(tomITxt(400, 22, 'THE RECIPE \u2014 FIVE MOVES WHEN THE POLYGON MEETS A SLOT', 11.5, c302.ink))
  const move = (x: number, n: string, lines: string[]): void => {
    g.push(tomIRect(x, 40, 142, 168, c302.white, c302.sep, 1.5, 8))
    g.push(tomIBadge(x + 26, 64, n))
    let yy = 92
    for (const ln of lines) {
      g.push(tomITxt(x + 71, yy, ln, 9.8, c302.tealInk))
      yy += 22
    }
  }
  move(14, '1', ['SPLIT the pin\u2019s', 'velocity along', 'and across the slot'])
  move(168, '2', ['\u03C9 of the slotted', 'link = across piece', '\u00F7 slot length'])
  move(322, '3', ['PRICE 2\u03C9v:', '\u03C9 of the slot link', '\u00D7 v of the slide'])
  move(476, '4', ['TURN it 90\u00B0', 'in the \u03C9 sense', '(the direction rule)'])
  move(630, '5', ['CARRY it as a', 'KNOWN side of', 'the polygon'])
  for (const x of [156, 310, 464, 618]) g.push(tomIArrow(x, 124, x + 12, 124, c302.sep, 2.4))
  g.push(tomIPill(400, 244, 'split \u2192 \u03C9 \u2192 2\u03C9v \u2192 rotate \u2192 carry \u2014 the same five moves every slotted machine runs', 11.5))
  return tomISvg(800, 270, 'The five-move recipe strip: split the pin velocity along and across the slot, divide the across piece by the slot length to get the slotted link spin, price two omega v from that spin and the slide, turn it ninety degrees in the spin sense, and carry it into the polygon as a known side.', g)
}

// ------------------------------------------------------------------
// the lesson
// ------------------------------------------------------------------
export const lessonTom302: Lesson = {
  id: 'tom-coriolis-engine',
  number: '3.2',
  title: 'The Coriolis Engine',
  concepts: [
    'Coriolis component',
    'sliding on a rotating link',
    '2\u03C9v pricing',
    'direction rule',
    'quick-return mechanism',
    'slotted lever',
    'inverted slider-crank',
  ],
  objectives: [
    'Derive the Coriolis component from the \u03B4t bookkeeping of a block sliding along a link that is itself turning, and name each of the four \u03B4-terms in the ledger.',
    'Price the component as 2\u03C9v and aim it by the direction rule \u2014 rotate the slide velocity ninety degrees in the spin\u2019s sense.',
    'State the two honest zero-cases (\u03C9 = 0, v_slide = 0) that explain why the acceleration polygons of lesson 3.1 never met the term.',
    'Run the full velocity split on a quick-return register: components along and across the slot, the lever\u2019s \u03C9, and the Coriolis read.',
    'Close a complete acceleration polygon with the Coriolis side carried as a KNOWN, extracting the slide acceleration, the lever\u2019s tangential piece and its \u03B1.',
    'Apply the five-move recipe to any slotted machine \u2014 the shaper\u2019s slotted-bar drive, the crank-and-slotted-lever quick return, the Whitworth.',
  ],
  prerequisites: ['tom-acceleration-polygons'],
  sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration'],
  blocks: [
    { kind: 'heading', text: 'The Blind Spot of the Polygon' },
    { kind: 'para', text: 'Lesson 3.1 built the acceleration polygon on one quiet assumption that was never announced because it never failed: every relative acceleration it priced lived between two points PINNED to their links. The coupler\u2019s pin C rode on the coupler; the rocker\u2019s pin C rode on the rocker; the distance between them was the rigid link itself, and so the relative acceleration split cleanly into the radial-along and tangential-across pieces the anatomy allows. The moment a machine puts a block SLIDING ALONG a link that is itself TURNING, that comfort ends. The slider\u2019s velocity relative to the slot still points along the slot, but the slot\u2019s own direction is rotating under the slider, and the rate of change of a rotating direction is itself an acceleration \u2014 one the pinned-pair anatomy has no name for. That nameless piece is the Coriolis component, and this lesson is about pricing it honestly rather than discovering it as a polygon that refuses to close.' },
    { kind: 'para', text: 'The machines that force the issue are everywhere in the power and production shop: the crank-and-slotted-lever quick return that drives a shaper\u2019s ram, the Whitworth quick return, the inverted slider-crank of the oscillating-cylinder engine. Each carries a pin riding in a slot cut into a swinging link. The pin\u2019s motion along the slot is a slide; the slot\u2019s motion is a turn; the two together manufacture the extra acceleration term. Figure 1 opens the ledger: one slider on one turning link, examined across a small interval of time, with every change named.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 the \u03B4t bookkeeping: the slider at radius r at time t and at radius r + \u03B4r at time t + \u03B4t with the link turned by \u03B4\u03B8, and the change ledger splitting \u03B4v into the radial ledger (dv/dt \u2212 \u03C9\u00B2r) and the tangential ledger (2v\u03C9 + r\u03B1).', svg: tomIF1() },
    { kind: 'heading', text: 'The \u03B4t Bookkeeping \u2014 the Derivation the Lesson Owns' },
    { kind: 'para', text: 'Take the simplest machine that can host the effect: a link OA turning about O at rate \u03C9, with a block B free to slide along it. At time t the block sits at radius r from O and slides outward with speed v along the link; the link\u2019s spin may itself be changing at rate \u03B1. At time t + \u03B4t four small things have happened at once: the block has moved out to r + \u03B4r (where \u03B4r = v\u00B7\u03B4t), its slide speed has grown to v + \u03B4v (where \u03B4v = dv/dt \u00B7 \u03B4t), the link has turned through \u03B4\u03B8 = \u03C9\u00B7\u03B4t, and the spin has grown to \u03C9 + \u03B1\u00B7\u03B4t. The block\u2019s velocity is always the vector sum of its slide along the link and the peripheral velocity \u03C9r it inherits from the turn \u2014 so the velocity at the later instant must be compared with the velocity at the earlier one, direction for direction, to harvest the change \u03B4v_total.' },
    { kind: 'para', text: 'The comparison is bookkeeping, and Figure 1\u2019s right panel is the ledger. Resolve \u03B4v_total along the link (the RADIAL ledger) and across it (the TANGENTIAL ledger). Along the link, two contributions appear: the slide\u2019s own growth dv/dt, and the retreat of the peripheral velocity\u2019s line of sight as the link turns, which costs \u03C9\u00B2r aimed inward \u2014 the coincident point\u2019s centripetal acceleration, borrowed honestly from the link\u2019s own rotation. Across the link, THREE contributions appear, and this is the heart of the lesson: the slide velocity\u2019s DIRECTION rotates with the link, contributing v\u00B7\u03B4\u03B8/\u03B4t = v\u03C9; the peripheral velocity grows because the radius grows, contributing \u03C9\u00B7\u03B4r/\u03B4t = \u03C9v; and the spin itself may grow, contributing r\u00B7\u03B4\u03C9/\u03B4t = r\u03B1. The tangential ledger therefore reads v\u03C9 + \u03C9v + r\u03B1 = 2v\u03C9 + r\u03B1.' },
    { kind: 'callout', tone: 'insight', title: 'Why the coefficient is exactly 2', text: 'Two of the three tangential terms are numerically identical \u2014 v\u03C9 each \u2014 yet they are physically different animals: one is the slide direction being dragged around by the turn (the direction-rotation term), the other is the peripheral velocity growing because the slide carries the block out to larger radii (the peripheral-growth term). Figure 2 draws them separately. Their sum is 2v\u03C9, the CORIOLIS COMPONENT \u2014 a term with no analogue whatsoever in the pinned-pair world of lesson 3.1, and the whole reason slotted machines get their own lesson.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 the two v\u03C9 terms drawn separately: the direction-rotation piece (the turn sweeping the slide velocity\u2019s direction) and the peripheral-growth piece (the slide growing the radius so the peripheral velocity \u03C9r grows).', svg: tomIF2() },
    { kind: 'heading', text: 'The Pricing Law and the Direction Rule' },
    { kind: 'para', text: 'The magnitude is cheap once the ledger is understood: the Coriolis component prices as 2\u03C9v, where \u03C9 is the angular velocity of the ROTATING LINK (the slot\u2019s carrier) and v is the velocity of the slide ALONG that link \u2014 not the block\u2019s total velocity, and not the peripheral velocity. Both factors must be alive: \u03C9 = 0 (a straight guide) kills the term, and v = 0 (a pin fixed in its hole, the pinned-pair world) kills it too. Figure 3 turns the direction question into a deck of four cases. The rule: rotate the relative-velocity vector v by ninety degrees in the SENSE of \u03C9 \u2014 counter-clockwise spin turns an outward slide\u2019s Coriolis piece to the slide\u2019s left; clockwise spin turns it to the right; an inward slide flips the result. The rule never varies, and it is the single most-misremembered line of this chapter in exam halls: the rotation is of the SLIDE velocity, by a quarter-turn, in the spin\u2019s sense.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 the four-case direction deck: \u03C9 counter-clockwise or clockwise crossed with the slide outward or inward; in every case the Coriolis direction is the slide vector rotated ninety degrees in the spin\u2019s sense.', svg: tomIF3() },
    { kind: 'callout', tone: 'insight', title: 'Where the term was hiding all along', text: 'The zero-cases explain the history of this chapter. Lesson 3.1\u2019s polygons ran on pinned pairs: v_slide = 0 everywhere, so the term never appeared and the polygon anatomy was complete. The straight-guide sliders of the pure sliding pairs: \u03C9 = 0, term dead again. Only the slotted machines \u2014 slide alive AND turn alive \u2014 ever pay the 2\u03C9v tax. The term also vanishes at the instant a slider reverses its slide (v_slide = 0 at the slot\u2019s dead points), a fact worth remembering when a quick-return\u2019s polygon closes suspiciously easily at those poses.' },
    { kind: 'heading', text: 'The Machine Census \u2014 Where the Engine Runs' },
    { kind: 'para', text: 'The census of slotted machines is short and worth memorising as a family rather than as separate inventions. The crank-and-slotted-lever quick return pins a crank to a slotted lever that oscillates \u2014 the pin\u2019s passage along the slot makes the lever\u2019s forward (cutting) stroke slow and its return stroke fast, the entire point of the mechanism. The Whitworth quick return runs the same idea with the crank driving a slotted link that rotates fully. The shaper\u2019s slotted-bar drive is the shop-floor embodiment of the first. The physics Coriolis term met in rotating reference frames \u2014 weather systems curving on a spinning planet, the engineering-mechanics turntable \u2014 is the same 2\u03C9v mathematics wearing a different costume; this lesson stays in the mechanism\u2019s costume, but the family resemblance is honest and worth naming once.' },
    { kind: 'para', text: 'The oscillating-cylinder engine belongs in the census too, and for a reason worth spelling out: there the guide is a CYLINDER swinging about a trunnion while a piston rod slides inside it \u2014 the same inverted-slider pair with the roles of pin and guide dressed differently. The analytical machinery does not care which body is called the slider: what matters is that one body slides along the other while the other turns, and the ledger above applies verbatim. This role-symmetry is the quiet reason the Coriolis component appears in so many seemingly unrelated corners of mechanism theory \u2014 oscillating cylinders, shaper drives, Whitworth radials, even the slotted bars of textile machinery. One ledger, many costumes: that is the chapter\u2019s deepest economy, and it is why a five-move recipe closes this lesson rather than a per-machine ritual.' },
    { kind: 'heading', text: 'The Worked Register \u2014 a Quick-Return at \u03B8 = 60\u00B0' },
    { kind: 'para', text: 'Now the register this chapter will carry forward. A crank of length 50 mm turns at 120 rpm about O\u2081 \u2014 that is \u03C9\u2082 = 2\u03C0 \u00D7 120/60 = 12.5663706 rad s\u207B\u00B9 \u2014 and its pin P drives a slotted lever pivoted at O\u2082, placed 100 mm directly below O\u2081. At the worked pose \u03B8 = 60\u00B0 the pin sits at P = (25, 43.3012702) mm in the register frame, and the slot line from O\u2082 through P measures O\u2082P = 145.4656456 mm. The pin\u2019s velocity is v_P = \u03C9\u2082 \u00D7 0.050 = 0.6283185 m s\u207B\u00B9, perpendicular to the crank O\u2081P, aimed by the crank\u2019s counter-clockwise sense. Figure 4 draws the register to scale with the split.' },
    { kind: 'figure', caption: 'Figure 4 \u2014 the quick-return register to scale at \u03B8 = 60\u00B0: the crank O\u2081P, the slot line O\u2082P produced, and the pin velocity 0.6283185 m s\u207B\u00B9 resolved into the outward slide 0.215968 along the slot and the across piece 0.5900356 that spins the lever.', svg: tomIF4() },
    { kind: 'para', text: 'The velocity split is pure projection, and it deserves the slow walk it always gets. The slot direction from O\u2082 to P is the unit vector (0.1718666, 0.9851276); the pin velocity\u2019s component along the slot is v_slide = 0.215968 m s\u207B\u00B9, aimed OUTWARD (the dot product with the slot direction is positive); the component across the slot is 0.5900356 m s\u207B\u00B9. The across piece is precisely what spins the lever: the coincident point of the lever at the pin\u2019s location swings perpendicular to the slot at that speed, so the lever\u2019s angular velocity is \u03C9_L = 0.5900356/0.1454656 = 4.0561851 rad s\u207B\u00B9, counter-clockwise \u2014 read honestly from the direction of the across piece. Check the split by addition: 0.215968 along the slot plus 0.5900356 across it reconstructs 0.6283185 perpendicular to the crank to seven decimals, which is the machine telling us the projection was clean.' },
    { kind: 'heading', text: 'The Coriolis Read on the Register' },
    { kind: 'para', text: 'The radial ledger deserves its own slow walk, because one of its two entries is easy to misattribute. The block\u2019s slide speed grows at dv/dt by whatever drive pushes it along the slot \u2014 that entry is the slider\u2019s own story. The second entry is the turn\u2019s doing: as the link rotates through \u03B4\u03B8, the direction of the peripheral velocity \u03C9r rotates with it, and the component of that rotation along the link reads \u03C9r\u00B7\u03B4\u03B8/\u03B4t = \u03C9\u00B2r aimed INWARD, toward O. That inward piece is exactly the centripetal acceleration of the coincident point of the link at the slider\u2019s location \u2014 the point of the link that happens to share the block\u2019s position at the instant. The ledger borrows it honestly: the slider\u2019s radial equation prices its own slide growth minus the coincident point\u2019s centripetal, dv/dt \u2212 \u03C9\u00B2r. When the polygon needs the relative acceleration of the slider with respect to the coincident point, this radial ledger is its along-the-slot component, and the tangential ledger is its across-the-slot component.' },
    { kind: 'para', text: 'The tangential ledger\u2019s third entry, r\u03B1, completes the anatomy: it is the Euler term, the piece every rotating machine pays when its spin rate itself changes. Note what the ledger does NOT contain: no \u03C9\u00B2r across the slot, no v\u00B2/r along it \u2014 the geometry of slide-along-turning-link distributes the pieces differently from circular motion, which is precisely why the pinned-pair mental model fails here. The full inventory of the relative acceleration of the slider with respect to the coincident point is then: along the slot, dv/dt (the slide\u2019s own growth); across the slot, 2v\u03C9 + r\u03B1. The 2v\u03C9 is the Coriolis component, and the polygon equation of this chapter writes it as a KNOWN side once \u03C9 and v_slide are read from the velocity field. Every quick-return polygon in every course is this ledger wearing a drawing.' },
    { kind: 'para', text: 'With both factors alive \u2014 the lever turning at \u03C9_L = 4.0561851 rad s\u207B\u00B9 and the slide running along its slot at v_slide = 0.215968 m s\u207B\u00B9 \u2014 the Coriolis component prices at a_Cor = 2 \u00D7 4.0561851 \u00D7 0.215968 = 1.7520125 m s\u207B\u00B2. Its direction comes from the rule: the slide vector points outward along the slot, the lever spins counter-clockwise, so rotating the slide ninety degrees counter-clockwise lands the Coriolis piece perpendicular to the slot on the side the figure flags \u2014 in register components (−1.7259444, +0.3011042). Figure 5 overlays it on the register beside the lever\u2019s own centripetal piece.' },
    { kind: 'figure', caption: 'Figure 5 \u2014 the Coriolis overlay: a_Cor = 1.7520125 m s\u207B\u00B2 perpendicular to the slot (the outward slide turned ninety degrees counter-clockwise), beside the lever\u2019s centripetal a\u02B3_Q/O\u2082 = 2.3932936 aimed from the pin toward O\u2082.', svg: tomIF5() },
    { kind: 'para', text: 'The honest note that makes the term respectable: compare the Coriolis piece with the lever\u2019s own centripetal a\u02B3_Q/O\u2082 = \u03C9_L\u00B2 \u00D7 O\u2082P = 4.0561851\u00B2 \u00D7 0.1454656 = 2.3932936 m s\u207B\u00B2. The Coriolis read is 1.7520125 \u2014 over seventy percent of the lever\u2019s centripetal at this pose, from a slider moving at barely a third of a metre per second. A polygon that forgets it does not close slightly wrong; it closes wrong by tens of percent, and every force read downstream inherits the error. This is why the quick-return family gets the term named after it in kinematics courses: the effect is not a refinement, it is a load-bearing member of the computation.' },
    { kind: 'heading', text: 'The Full Acceleration Polygon \u2014 the Coriolis Side as a Known' },
    { kind: 'para', text: 'The inverted-slider acceleration equation, made numeric, now runs the full polygon. The coincident lever point Q (the slot point under the pin) accelerates as a_Q = a_P + a_slide-rel + a_Cor, while the lever\u2019s own anatomy demands a_Q = a\u02B3_Q/O\u2082 + a\u1D57_Q/O\u2082. The knowns: a_P = \u03C9\u2082\u00B2 \u00D7 0.050 = 157.9136704 \u00D7 0.050 = 7.8956835 m s\u207B\u00B2 aimed from P toward O\u2081 (the seed, uniform crank); a\u02B3_Q/O\u2082 = 2.3932936 m s\u207B\u00B2 aimed from Q toward O\u2082 along the slot; a_Cor = 1.7520125 m s\u207B\u00B2 known in DIRECTION (perpendicular to the slot) by the rule. The two unknowns: the relative-slide acceleration along the slot (magnitude unknown) and the lever\u2019s tangential piece across the slot (magnitude unknown). Two unknown magnitudes, two directions known \u2014 the polygon closes the way lesson 3.1\u2019s did, by sweeping lines and intersecting.' },
    { kind: 'figure', caption: 'Figure 6 \u2014 the full acceleration polygon to scale: the seed a_P 7.8956835, the KNOWN Coriolis side 1.7520125, the unknown relative slide closing along the slot at 5.0213123, and the lever road (2.3932936 centripetal, 4.4659466 tangential) reaching the same a_Q = 5.066807.', svg: tomIF6() },
    { kind: 'para', text: 'The polygon\u2019s verdict: the relative-slide acceleration lands at 5.0213123 m s\u207B\u00B2 along the slot (the slide is speeding up as the pin climbs outward \u2014 its direction agrees with the outward slide velocity), the lever\u2019s tangential piece lands at 4.4659466 m s\u207B\u00B2 across the slot, and the lever\u2019s angular acceleration prices as \u03B1_L = 4.4659466/0.1454656 = 30.7010399 rad s\u207B\u00B2. The coincident point\u2019s total acceleration is |a_Q| = 5.066807 m s\u207B\u00B2 with register components (−4.810814, −1.5901579). Every one of these numbers rides the pin engine: pin_check_tm3.py verifies the split, the \u03C9 read, the Coriolis pricing, the polygon closure and the \u03B1 read at double precision, 119 checks green, and the polygon\u2019s two roads land on the same a_Q to the seventh decimal.' },
    { kind: 'para', text: 'The audit walk deserves its own paragraph, because it is the habit that separates a checked polygon from a hoped-for one. Lay the two roads on the figure and read them independently: the chain road prices the seed a_P from the crank alone (7.8956835 = 157.9136704 \u00D7 0.050, no lever knowledge involved), adds the Coriolis side priced from the velocity split alone (2 \u00D7 4.0561851 \u00D7 0.215968, no seed involved), and lets the closure along the slot discover the slide\u2019s own growth; the lever road prices the centripetal from the lever\u2019s own \u03C9 read (4.0561851\u00B2 \u00D7 0.1454656) and lets the closure across the slot discover the lever\u2019s tangential piece. The two roads share only the velocity split \u2014 everything downstream is computed on disjoint intermediates. That disjointness is what makes the meeting at a_Q = 5.066807 (register components \u22124.810814, \u22121.5901579) informative: a slip in the split could never conspire with a slip in the closure, and the seventh-decimal agreement is the polygon\u2019s certificate that the Coriolis side was carried honestly, with the right magnitude AND the right sense.' },
    { kind: 'table', caption: 'The chapter\u2019s quick-return register at \u03B8 = 60\u00B0 \u2014 every number engine-pinned by pin_check_tm3.py (119/119 ALL GREEN).', head: ['Read', 'Value', 'Direction / note'], rows: [
      ['v_P (pin velocity)', '0.6283185 m s\u207B\u00B9', '\u27C2 crank, \u03C9\u2082 \u00D7 0.050'],
      ['v_slide (along slot)', '0.215968 m s\u207B\u00B9', 'outward, along O\u2082\u2192P'],
      ['v across slot', '0.5900356 m s\u207B\u00B9', '\u27C2 slot \u2192 spins the lever'],
      ['\u03C9_lever', '4.0561851 rad s\u207B\u00B9', '0.5900356 / 0.1454656, CCW'],
      ['a_P (seed)', '7.8956835 m s\u207B\u00B2', 'P \u2192 O\u2081'],
      ['a_Cor', '1.7520125 m s\u207B\u00B2', '2\u03C9v, \u27C2 slot by the rule'],
      ['a\u02B3_Q/O\u2082', '2.3932936 m s\u207B\u00B2', 'Q \u2192 O\u2082 along slot'],
      ['a_slide-rel', '5.0213123 m s\u207B\u00B2', 'along slot, outward'],
      ['a\u1D57_Q/O\u2082', '4.4659466 m s\u207B\u00B2', '\u27C2 slot'],
      ['\u03B1_lever', '30.7010399 rad s\u207B\u00B2', '4.4659466 / 0.1454656'],
      ['|a_Q|', '5.066807 m s\u207B\u00B2', '(−4.810814, −1.5901579)'],
    ] },
    { kind: 'heading', text: 'The Recipe \u2014 Five Moves for Any Slotted Machine' },
    { kind: 'para', text: 'A worked mini-read makes the zero-cases numeric before the recipe compresses them. Suppose the lever carries the pin at a pose where the slide momentarily reverses \u2014 v_slide = 0 at that instant \u2014 while the lever still spins at \u03C9_L. The Coriolis pricing gives 2 \u00D7 4.0561851 \u00D7 0 = 0: the term vanishes, and the polygon for that pose runs on the pinned-pair anatomy alone, with the slide\u2019s dv/dt along the slot and the lever\u2019s tangential sweep as the only unknowns. Conversely, at the extreme poses of the crank where the pin\u2019s velocity is entirely along the slot, the across piece \u2014 and with it the lever\u2019s \u03C9 \u2014 passes through zero: the term dies from the other factor. The two dead poses are the term\u2019s two certificates of absence, and a good analyst checks which one a given instant sits nearest before trusting a closure that came out too easily.' },
    { kind: 'callout', tone: 'insight', title: 'The chapter\u2019s second audit line', text: 'Seat 3.1 closed on a three-road meeting (polygon, Klein, exact law all landing on 7.5022314 at the engine pose). Seat 3.2 closes on its own two-road meeting: the a_P + a_Cor + a_rel chain and the a\u02B3 + a\u1D57 lever road land on the same a_Q = 5.066807 m s\u207B\u00B2, machine-pinned by pin_check_tm3.py. Neither road shares an intermediate step with the other \u2014 one carries the slider\u2019s ledger, the other the lever\u2019s anatomy \u2014 so the agreement is again the mechanism telling the truth about itself, not a derivation agreeing with its own echo.' },
    { kind: 'para', text: 'Compress the lesson into the procedure every slotted machine runs. One: split the pin\u2019s known velocity along and across the slot \u2014 pure projection. Two: divide the across piece by the slot length to get the slotted link\u2019s \u03C9. Three: price a_Cor = 2\u03C9 \u00D7 v_slide from the lever\u2019s \u03C9 and the slide\u2019s own speed. Four: turn the slide velocity ninety degrees in the \u03C9 sense to aim it. Five: carry the result into the acceleration polygon as a KNOWN side, letting the two remaining unknowns close as sweeps. Figure 7 (the recipe strip) rides the solution bank, and the census strip beside it answers the exam-room question \u201Cwhen do I add this term?\u201D with the two zero-cases drawn. The terms block collects the vocabulary; the next lesson compresses everything the polygon machinery has built into the one construction this book keeps returning to \u2014 Klein\u2019s, where velocity and acceleration fold directly onto the engine\u2019s own configuration drawing.' },
    { kind: 'para', text: 'One habit, learned here, pays for the whole chapter: read the velocity split BEFORE pricing any acceleration of a slotted machine. The split is the only step where a sign can slip silently \u2014 the along piece points outward or inward depending on the pose, the across piece spins the lever one way or the other \u2014 and every downstream number (the \u03C9 read, the Coriolis side, the closure) inherits the split\u2019s honesty. The register\u2019s split carried three independent checks: the reconstruction to 0.6283185, the positive dot product that aimed the slide outward, and the direction read that seated the lever\u2019s counter-clockwise sense. Run the same three checks on every slotted pose you ever analyse, and the Coriolis engine will behave \u2014 not because the term is tame, but because its two factors were read with certificates.' },
    { kind: 'terms', items: [
      { term: 'Coriolis component', def: 'The supplementary acceleration 2\u03C9v that appears when a body slides along a link that is itself rotating; aimed perpendicular to the slot by rotating the slide velocity ninety degrees in the spin\u2019s sense.' },
      { term: 'Direction-rotation term', def: 'One of the two v\u03C9 halves: the slide velocity\u2019s direction rotates with the turning link, contributing v\u03C9 across the slot.' },
      { term: 'Peripheral-growth term', def: 'The other v\u03C9 half: the slide grows the radius, so the peripheral velocity \u03C9r grows at \u03C9v across the slot.' },
      { term: 'Inverted slider-crank', def: 'A mechanism whose slider pair\u2019s guide is a turning link \u2014 the quick-return family\u2019s kinematic skeleton and the home turf of the Coriolis component.' },
      { term: 'Quick-return mechanism', def: 'A drive (crank-and-slotted-lever or Whitworth) whose geometry makes the working stroke slow and the return stroke fast; its analysis requires the Coriolis read.' },
      { term: 'Coincident point', def: 'The point of the slotted link currently sharing the slider\u2019s position; its acceleration anatomy (radial + tangential + the shared Coriolis bookkeeping) frames the polygon equation.' },
      { term: 'Relative-slide acceleration', def: 'The rate of change of the slide velocity along the slot; a polygon unknown whose direction is known (along the slot) and whose magnitude the closure prices.' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A block slides outward at v along a link turning at \u03C9. The tangential ledger of its velocity change lands on which sum, and which term in it is NEW to this chapter?',
        options: [
          'v\u03C9 + r\u03B1 \u2014 the peripheral-growth term is new',
          '2v\u03C9 + r\u03B1 \u2014 the 2v\u03C9 (Coriolis) part is new',
          'v\u00B2/r + r\u03B1 \u2014 the centripetal term is new',
          '\u03C9\u00B2r \u2014 there is no tangential ledger',
          '2\u03C9\u00B2r + r\u03B1 \u2014 the spin-squared term is new',
        ], answer: 1,
        explain: 'The tangential ledger collects three pieces: the direction-rotation v\u03C9, the peripheral-growth \u03C9v, and r\u03B1 \u2014 summing to 2v\u03C9 + r\u03B1. The 2v\u03C9 pair is the Coriolis component, absent from the pinned-pair world of lesson 3.1. Option 1 drops one v\u03C9 (the classic undercount); option 3 prices the radial ledger into the wrong slot; option 4 denies the ledger itself; option 5 invents a spin-squared tax that no derivation produces.' },
      { q: 'The coefficient is exactly 2. What is the honest reason?',
        options: [
          'Two numerically equal but physically distinct v\u03C9 terms: the slide direction rotates (v\u03C9) AND the radius grows under the spin (\u03C9v)',
          'One v\u03C9 comes from the crank and one from the lever',
          'The direction rule contributes a factor of two',
          'It is an empirical correction confirmed by experiment',
          'The slot doubles the slide velocity\u2019s effect',
        ], answer: 0,
        explain: 'The \u03B4t ledger shows two independent contributions that both evaluate to v\u03C9: dragging the slide\u2019s DIRECTION around at rate \u03C9, and growing the radius (hence the peripheral velocity \u03C9r) at rate v. Distinct physics, equal arithmetic \u2014 that is why the coefficient is exactly 2 and not approximately so. Option 1 credits the wrong machines; option 2 confuses the magnitude law with the direction rule; options 4 and 5 are folklore, not derivation.' },
      { q: 'On the carried quick-return register (\u03C9_L = 4.0561851 rad s\u207B\u00B9, v_slide = 0.215968 m s\u207B\u00B9 outward, lever counter-clockwise), the Coriolis component prices and aims as:',
        options: [
          '0.8760063 m s\u207B\u00B2 along the slot, outward',
          '2.3932936 m s\u207B\u00B2 toward O\u2082',
          '8.2761659 m s\u207B\u00B2 \u27C2 slot \u2014 using \u03C9\u00B2v',
          '1.7520125 m s\u207B\u00B2 along the slot \u2014 using \u03C9v without the 2',
          '1.7520125 m s\u207B\u00B2 \u27C2 slot, the outward slide rotated 90\u00B0 CCW',
        ], answer: 4,
        explain: 'The pricing is 2 \u00D7 4.0561851 \u00D7 0.215968 = 1.7520125 m s\u207B\u00B2, and the direction rule turns the outward slide ninety degrees in the lever\u2019s counter-clockwise sense, landing perpendicular to the slot. Option 1 drops the factor 2 and aims along the slot; option 2 quotes the lever\u2019s centripetal instead; option 3 squares the \u03C9 \u2014 the classic \u03C9\u00B2v confusion; option 4 prices correctly but aims along the slot, the classic direction-rule miss.' },
      { q: 'In which machine family does the polygon NEED the Coriolis side, and why did lesson 3.1\u2019s polygons never miss it?',
        options: [
          'Every four-bar; lesson 3.1 ignored it by approximation',
          'Only the engine slider-crank; the piston absorbs the term',
          'Slotted machines (quick returns, shaper drives): both \u03C9 and v_slide are alive there; lesson 3.1\u2019s pinned pairs had v_slide = 0 and straight guides had \u03C9 = 0',
          'Only high-speed machines; the term scales with speed squared',
          'Rotating-frame physics only; mechanisms never carry it',
        ], answer: 2,
        explain: 'The term is the product of the turn and the slide \u2014 both factors must live. Slotted machines host both simultaneously; lesson 3.1\u2019s pinned pairs ran on v_slide = 0 and pure guides on \u03C9 = 0, so the term was exactly zero, not approximately zero. Option 1 and 2 misplace the effect; option 4 invents an \u03C9\u00B2 scaling; option 5 denies the mechanism costume the same mathematics legitimately wears.' },
      { q: 'The full quick-return polygon closes with a\u1D57_Q/O\u2082 = 4.4659466 m s\u207B\u00B2 across a slot of length 0.1454656 m. The lever\u2019s angular acceleration reads:',
        options: [
          '30.7010399 rad s\u207B\u00B2 \u2014 the tangential divided by the slot length',
          '2.3932936 rad s\u207B\u00B2 \u2014 the centripetal divided by the length',
          '0.0325705 rad s\u207B\u00B2 \u2014 the length divided by the tangential',
          '87.2523467 rad s\u207B\u00B2 \u2014 reusing the engine rod\u2019s \u03B1',
          '4.4659466 rad s\u207B\u00B2 \u2014 the tangential taken as already divided',
        ], answer: 0,
        explain: '\u03B1_L = a\u1D57/length = 4.4659466/0.1454656 = 30.7010399 rad s\u207B\u00B2 \u2014 the same division law lesson 3.1 used for every link\u2019s spin rate of change. Option 1 divides the wrong component; option 2 inverts the division; option 3 imports another machine\u2019s number (the engine rod\u2019s 87.2523467 rides a different register); option 4 skips the division entirely.' },
    ] },
    { kind: 'exercises', title: 'Practice \u2014 the Coriolis engine, end to end', sets: [
      { level: 'L1', questions: [
        { q: 'State the Coriolis component\u2019s magnitude law, its direction rule, and the two zero-cases that kill it.',
          solution: [
            'Split the law into magnitude and direction, as every component in this chapter lives by both.',
            'Take the magnitude: a_Cor = 2\u03C9v, with \u03C9 the angular velocity of the rotating (slotted) link and v the slide velocity ALONG it.',
            'Now the direction: rotate the slide-velocity vector by ninety degrees in the sense of \u03C9 \u2014 CCW spin turns it one way, CW the other.',
            'Check the zero-cases: \u03C9 = 0 (straight guide) kills it; v_slide = 0 (pinned pair) kills it too \u2014 the term is the product of the two.',
            'Hence the one-line answer: 2\u03C9v, perpendicular to the slot by the quarter-turn rule, alive only while both the turn and the slide live.',
          ], answer: 'a_Cor = 2\u03C9v; direction = v rotated 90\u00B0 in the \u03C9 sense; vanishes when \u03C9 = 0 or v_slide = 0.' },
        { q: 'A block slides along a straight guide (no rotation) with speed 3 m s\u207B\u00B9 while the guide\u2019s frame is fixed. What Coriolis component does it carry, and what would change if the guide itself turned at 2 rad s\u207B\u00B9?',
          solution: [
            'Split the question into the two zero-cases the census teaches.',
            'Take the fixed guide: \u03C9 = 0, so a_Cor = 2 \u00D7 0 \u00D7 3 = 0 \u2014 the straight slide carries none.',
            'Now the turning guide: \u03C9 = 2 and v = 3 both alive, so a_Cor = 2 \u00D7 2 \u00D7 3 = 12 m s\u207B\u00B2.',
            'Aim it: rotate the slide vector ninety degrees in the guide\u2019s spin sense \u2014 perpendicular to the guide.',
            'Hence the contrast: none on the straight guide, 12 m s\u207B\u00B2 across the guide the moment it turns.',
          ], answer: 'Zero on the fixed guide; 2 \u00D7 2 \u00D7 3 = 12 m s\u207B\u00B2 perpendicular to the guide once it turns at 2 rad s\u207B\u00B9.' },
        { q: 'Name the two v\u03C9 halves inside the Coriolis coefficient and give each its physical story in one sentence.',
          solution: [
            'Split the 2v\u03C9 into its two ledger entries from the \u03B4t bookkeeping.',
            'Take the direction-rotation half: the turning link sweeps the slide velocity\u2019s DIRECTION around at rate \u03C9, pricing v\u03C9 across the slot.',
            'Now the peripheral-growth half: the slide carries the block to larger radii at rate v, so the peripheral velocity \u03C9r grows at \u03C9v across the slot.',
            'Check they are distinct: one is a direction effect, the other a magnitude-of-\u03C9r effect \u2014 equal numbers, different physics.',
            'Hence the coefficient 2: v\u03C9 + \u03C9v, the ledger\u2019s honest sum.',
          ], answer: 'Direction-rotation v\u03C9 (the turn sweeps the slide\u2019s direction) plus peripheral-growth \u03C9v (the slide grows \u03C9r); equal numerically, distinct physically.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The carried quick-return at \u03B8 = 60\u00B0: the pin\u2019s velocity 0.6283185 m s\u207B\u00B9 splits into 0.215968 along the slot and 0.5900356 across. Verify the split by reconstruction and read the lever\u2019s \u03C9.', figures: [{ caption: 'The appearance census: the pure slide and the pinned pair carry no term \u2014 only the slide-on-a-turning-link case pays 2\u03C9v.', svg: tomIS1() }], solution: [
          'Split the check into reconstruction and the \u03C9 read.',
          'Take the slot length: O\u2082P = 145.4656456 mm = 0.1454656 m (pinned).',
          'Reconstruct the pin velocity from the components: the two pieces are perpendicular (along and across the slot), so v_P = \u221A(0.215968\u00B2 + 0.5900356\u00B2) = \u221A(0.0466422 + 0.3481420) = \u221A0.3947842 = 0.6283185 m s\u207B\u00B9 \u2014 machine-equal.',
          'Now the \u03C9 read: the across piece spins the lever, so \u03C9_L = 0.5900356/0.1454656 = 4.0561851 rad s\u207B\u00B9.',
          'Check the sense: the across piece\u2019s direction about O\u2082 reads counter-clockwise at this pose.',
          'Hence the register: split verified to seven decimals and \u03C9_L = 4.0561851 rad s\u207B\u00B9 CCW.',
        ], answer: 'v_P reconstructed 0.6283185 m s\u207B\u00B9 EXACT; \u03C9_L = 4.0561851 rad s\u207B\u00B9 counter-clockwise.' },
        { q: 'Price the Coriolis component on the register and state its aim relative to the slot.',
          solution: [
            'Split the read into magnitude and aim.',
            'Take the magnitude: a_Cor = 2 \u03C9_L \u00D7 v_slide = 2 \u00D7 4.0561851 \u00D7 0.215968 = 1.7520125 m s\u207B\u00B2.',
            'Now the aim: the slide points outward along the slot; the lever spins CCW; rotating the slide 90\u00B0 CCW lands the piece perpendicular to the slot.',
            'Check the size against the lever\u2019s centripetal: \u03C9_L\u00B2 \u00D7 0.1454656 = 2.3932936 \u2014 the Coriolis piece is 73 percent of it, far too big to drop.',
            'Hence the read: 1.7520125 m s\u207B\u00B2 perpendicular to the slot (register components −1.7259444, +0.3011042).',
          ], answer: 'a_Cor = 1.7520125 m s\u207B\u00B2, perpendicular to the slot; 73 percent of the lever\u2019s centripetal 2.3932936.' },
        { q: 'A shaper\u2019s slotted lever spins at 3 rad s\u207B\u00B9 while its block slides along the slot at 0.5 m s\u207B\u00B9. Price and aim the Coriolis component; then repeat for the slide reversed to 0.5 m s\u207B\u00B9 inward.',
          solution: [
            'Split the two cases by the slide\u2019s direction.',
            'Take the outward case: a_Cor = 2 \u00D7 3 \u00D7 0.5 = 3 m s\u207B\u00B2; rotate the outward slide 90\u00B0 in the spin sense.',
            'Now the inward case: the magnitude is unchanged (2 \u00D7 3 \u00D7 0.5 = 3 m s\u207B\u00B2) but the slide vector flipped, so the rotated result flips too \u2014 opposite side of the slot.',
            'Check against the four-case deck: CCW-outward and CCW-inward land on opposite sides, same magnitude.',
            'Hence the pair: 3 m s\u207B\u00B2 both times, opposite sides of the slot.',
          ], answer: '3 m s\u207B\u00B2 both times; the inward slide flips the component to the opposite side of the slot.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The register\u2019s full polygon: with a_P 7.8956835 (P\u2192O\u2081), a\u02B3_Q/O\u2082 2.3932936 (Q\u2192O\u2082) and a_Cor 1.7520125 (\u27C2 slot) known, explain how the two unknowns close and read the verdicts.', figures: [{ caption: 'The five-move recipe strip: split, read \u03C9, price 2\u03C9v, rotate, carry as a known side.', svg: tomIS2() }], solution: [
          'Split the closure into directions known and magnitudes unknown.',
          'Take the knowns: the seed aims P\u2192O\u2081; the centripetal aims Q\u2192O\u2082 (along the slot); the Coriolis side aims \u27C2 slot by the rule.',
          'Now the unknowns: the relative-slide acceleration runs ALONG the slot (direction known, magnitude not) and the lever\u2019s tangential piece runs \u27C2 slot (same story).',
          'Draw the two sweep lines and intersect: the slide lands at 5.0213123 m s\u207B\u00B2 along the slot (outward, speeding up) and the tangential at 4.4659466 m s\u207B\u00B2.',
          'Check both roads: the a_P + a_Cor + a_rel chain and the a\u02B3 + a\u1D57 lever road land on the same a_Q = 5.066807 m s\u207B\u00B2.',
          'Hence \u03B1_L = 4.4659466/0.1454656 = 30.7010399 rad s\u207B\u00B2, and the register is complete.',
        ], answer: 'a_slide-rel 5.0213123 along the slot; a\u1D57_Q/O\u2082 4.4659466; \u03B1_L 30.7010399 rad s\u207B\u00B2; both roads close on |a_Q| 5.066807.' },
        { q: 'At the slot\u2019s inner dead point the slide velocity passes through zero while the lever still spins at \u03C9_L. What does the polygon look like there, and why?',
          solution: [
            'Split the pose into its two factors.',
            'Take the slide: v_slide = 0 at the reversal instant, so a_Cor = 2\u03C9 \u00D7 0 = 0 \u2014 the term dies exactly there.',
            'Now the polygon: with the Coriolis side gone, the closure runs on the pinned-pair anatomy alone \u2014 seed, centripetal, the slide\u2019s dv/dt along the slot and the lever\u2019s tangential sweep.',
            'Check the lesson-3.1 parallel: the pose momentarily lives in the old world; the polygon closes with one fewer known side.',
            'Hence the honest note: dead-centre poses of slotted machines are Coriolis-free instants, and a polygon that closes suspiciously easily there is not wrong \u2014 it is momentarily term-free.',
          ], answer: 'a_Cor = 0 at the slide reversal; the polygon momentarily runs on the lesson-3.1 anatomy with one fewer known side.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The lever\u2019s tangential piece at the worked pose is 4.4659466 m s\u207B\u00B2 across the slot. Read \u03B1_L, and state the lever\u2019s total angular story (\u03C9 and \u03B1 together) in words.',
          solution: [
            'Split the story into the spin rate and its rate of change.',
            'Take \u03C9_L from the velocity split: 4.0561851 rad s\u207B\u00B9, counter-clockwise.',
            'Now \u03B1_L from the tangential: 4.4659466/0.1454656 = 30.7010399 rad s\u207B\u00B2.',
            'Check the sense pairing: the tangential piece\u2019s aim across the slot agrees with the lever\u2019s swing direction at this pose, so the lever is speeding up in its CCW swing.',
            'Hence the story: the lever swings CCW at 4.0561851 rad s\u207B\u00B9 and that swing is growing at 30.7010399 rad s\u207B\u00B2 at the worked pose.',
          ], answer: '\u03B1_L = 30.7010399 rad s\u207B\u00B2; the lever spins CCW at 4.0561851 rad s\u207B\u00B9 with its swing growing.' },
        { q: 'A Whitworth variant doubles the crank length to 100 mm at the same 120 rpm while the slot geometry keeps \u03C9_L and v_slide related by the same split ratios. Price the new a_Cor if v_slide doubles with the crank.',
          solution: [
            'Split the scaling into its two factors.',
            'Take the \u03C9 side: the register\u2019s \u03C9_L stays 4.0561851 rad s\u207B\u00B9 by the variant\u2019s assumption.',
            'Now the slide side: v_slide doubles to 0.431936 m s\u207B\u00B9.',
            'Price: a_Cor = 2 \u00D7 4.0561851 \u00D7 0.431936 = 3.504025 m s\u207B\u00B2 \u2014 exactly twice the register\u2019s 1.7520125.',
            'Check the linearity: the Coriolis magnitude is linear in v_slide at fixed \u03C9, so doubling the slide doubles the term.',
            'Hence the read: 3.504025 m s\u207B\u00B2, perpendicular to the slot by the same rule.',
          ], answer: 'a_Cor = 3.504025 m s\u207B\u00B2 (2 \u00D7 4.0561851 \u00D7 0.431936); linear doubling of the slide doubles the term.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A polygon is drawn for the register with the Coriolis side accidentally omitted. Argue quantitatively how far the lever\u2019s \u03B1 read can drift, using the register\u2019s pinned numbers.',
          solution: [
            'Split the argument into what the missing side feeds and what the closure then misprices.',
            'Take the missing side: 1.7520125 m s\u207B\u00B2 \u27C2 slot vanishes from the knowns.',
            'Now the closure: the tangential sweep must absorb the Coriolis side\u2019s \u27C2-slot contribution alone, so a\u1D57 lands wrong by order 1.7520125 m s\u207B\u00B2.',
            'Price the drift: \u0394\u03B1 \u2248 1.7520125/0.1454656 \u2248 12.04 rad s\u207B\u00B2 against the true 30.7010399 \u2014 order forty percent.',
            'Check the honest wording: the exact drift depends on the pose\u2019s geometry, but the ORDER is tens of percent \u2014 the figure\u2019s promise, kept numerically.',
            'Hence the verdict: omitting the side does not perturb the answer, it rewrites it.',
          ], answer: 'The tangential piece misprices by order 1.7520125 m s\u207B\u00B2, drifting \u03B1_L by order 12 rad s\u207B\u00B2 \u2014 tens of percent of the true 30.7010399.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design check: a quick-return is proposed with a 60 mm crank at 150 rpm and a slot split (projected at its pose) of v_slide 0.30 m s\u207B\u00B9 and \u03C9_L 5 rad s\u207B\u00B9. Price a_Cor, compare it with the lever\u2019s centripetal at slot length 0.20 m, and state whether the term may be dropped.',
          solution: [
            'Split the design check into pricing, comparison and verdict.',
            'Take the pricing: a_Cor = 2 \u00D7 5 \u00D7 0.30 = 3 m s\u207B\u00B2.',
            'Now the lever\u2019s centripetal: \u03C9_L\u00B2 \u00D7 length = 25 \u00D7 0.20 = 5 m s\u207B\u00B2.',
            'Compare: the Coriolis side is 60 percent of the centripetal \u2014 same order, not a correction.',
            'Check the register precedent: 1.7520125 against 2.3932936 was 73 percent, and the rule held there too.',
            'Hence the verdict: the term may NOT be dropped; any polygon or force read that omits it inherits a same-order error.',
          ], answer: 'a_Cor = 3 m s\u207B\u00B2 against a centripetal of 5 m s\u207B\u00B2 \u2014 60 percent; the term is load-bearing and must be carried.' },
      ] },
    ] },
  ],
}

export default lessonTom302
