import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 3 "Acceleration Analysis" — COMPLETE (4 of 4).
 *
 * CLOSED IN ENG RUN 43 (2026-12-26, the 01:35 IST fire): the whole-chapter
 * close — seats 3.3 'Klein's Construction' (tom303) and 3.4 'Inertia
 * Forces in Linkages: D'Alembert' (tom304) authored whole by the
 * orchestrator direct-write on the banked specs after the subagent wave
 * died empty again (2 whole-seat + 2 fast-tier staged launches — the RUN
 * 41/42 degraded-gateway law held a third cycle), then assembled 4 of 4,
 * the verifier extended to all four seats, the full gate chain run, the
 * chapter closed COMPLETE with ledgers + push per chapter close.
 * The verify-first ground was banked in ENG RUN 41 (the pin engine
 * scripts/pin_check_tm3.py — 119/119 GREEN pre-prose, every witness
 * recomputed from the raw registers at double precision — the C1-C5
 * ledger) and the master plan docs/research/tm-ch03-wip/
 * TM_CH03_MASTER_PLAN.md committed + pushed before any prose (the
 * bank-first law).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.8 'Acceleration in Mechanisms' + ch.15 arts 15.1-15.9 incl. 15.5
 * Klein's Construction, read to our paraphrase + METU OCW ME301 ch.4
 * 4-2-2 live-fetched — logged in SOURCE_LOG key eng-tm-ch03-ground and
 * docs/research/tm-ch03-wip/refs/REFERENCE_EXTRACT.md.
 * THE FOUR SEATS SHIPPED: 3.1 'Acceleration Polygons' (tom301 — 6,003
 * counted words, key [2,4,1,1,0], helper family tomH c301/f301), 3.2 'The
 * Coriolis Engine' (tom302 — 6,064 counted words, key [1,0,4,2,0], the
 * quick-return register, helper family tomI c302/f302), 3.3 'Klein's
 * Construction' (tom303 — the velocity triangle OCM + the two-circle
 * heart + the CQNO quadrilateral on the engine register, three roads one
 * answer at 7.5022314, key [4,3,1,0,1], helper family tomJ c303/f303)
 * and 3.4 'Inertia Forces in Linkages: D'Alembert' (tom304 — the piston
 * inertia census 37.5/22.5/zero, the offset construction, T = F_p*OM
 * 0.5496746, the rod and coupler collapses, key [4,1,2,4,0], helper
 * family tomK c304/f304).
 * THE ARC THE CHAPTER CARRIES: 3.1 earns the acceleration polygon; 3.2
 * earns the Coriolis engine on the quick-return register; 3.3 folds the
 * velocity and acceleration diagrams onto the engine configuration
 * (three roads, one answer at 7.5022314); 3.4 spends the field on
 * D'Alembert inertia forces leading into balancing (ch.10).
 * STUDY-NEVER-REPRODUCE absolute — every construction and drawing is OUR
 * OWN from OUR registers; no book figure or example appears here.
 */


// seat 3.1 (tom301), ENG RUN 41 — theory-of-machines ch.3 'Acceleration
// Polygons'. Orchestrator direct-write on the banked spec (the RUN 33/37/40
// fallback law; the gateway wave died empty twelve launches). Every number
// rides pin_check_tm3.py 119/119 ALL GREEN at engine truth exactly (the
// carried four-bar + engine slider-crank at the acceleration station, the
// exact-law two-road witness), SOURCE_LOG eng-tm-ch03-ground, helper family
// tomH (c301, f301). STUDY-NEVER-REPRODUCE absolute: no book sentence,
// figure or example appears here — the registers are OURS, the exposition
// and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomH — palette c301, font f301 (seat 3.1 only)
// ------------------------------------------------------------------
const c301 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f301 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomHSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomHTxt = (x: number, y: number, s: string, size = 13, color = c301.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f301}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomHLine = (x1: number, y1: number, x2: number, y2: number, color = c301.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomHRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomHCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomHDot = (x: number, y: number, color = c301.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomHPoly = (pts: [number, number][], color = c301.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomHArrow = (x1: number, y1: number, x2: number, y2: number, color = c301.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomHLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomHBadge = (cx: number, cy: number, label: string): string =>
  tomHCirc(cx, cy, 11, c301.panel, c301.ink, 1.5) + tomHTxt(cx, cy + 3.5, label, 10.5, c301.ink, 'middle', '700')
const tomHPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c301.panel}" stroke="${c301.ink}" stroke-width="1.5"/>` + tomHTxt(cx, y + size + 4, s, size, c301.ink, 'middle', '700')
}
const tomHHalo = (x: number, y: number, s: string, size = 13, color = c301.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f301}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomHF1..tomHF6 (every coordinate computed from the pinned
// register values; physics y-up mapped to canvas y-down by the local
// mappers, scales stated in the comments)
// ------------------------------------------------------------------
const tomHF1 = (): string => {
  // the two-component anatomy drawn at the coupler's far pin C
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE TWO-COMPONENT ANATOMY OF THE RELATIVE ACCELERATION', 11.5, c301.ink))
  // the mechanism skeleton (1.0 px per mm): A(40,190) D(190,190) B(70,131.96) C(180.2,110.5)
  const A: [number, number] = [40, 190]
  const Dp: [number, number] = [190, 190]
  const Bp: [number, number] = [70, 190 - 51.9615242]
  const Cp: [number, number] = [40 + 140.1751063, 190 - 99.5161869]
  g.push(tomHLine(A[0], A[1], Dp[0], Dp[1], c301.ink, 3))
  g.push(tomHLine(A[0], A[1], Bp[0], Bp[1], c301.teal, 3.5))
  g.push(tomHLine(Bp[0], Bp[1], Cp[0], Cp[1], c301.amber, 3.5))
  g.push(tomHLine(Cp[0], Cp[1], Dp[0], Dp[1], c301.orange, 3.5))
  for (const p of [A, Dp, Bp, Cp]) g.push(tomHDot(p[0], p[1], c301.ink, 4.5))
  g.push(tomHHalo(A[0] - 12, A[1] - 8, 'A', 12, c301.ink))
  g.push(tomHHalo(Dp[0] + 12, Dp[1] - 8, 'D', 12, c301.ink))
  g.push(tomHHalo(Bp[0] - 10, Bp[1] - 10, 'B', 12, c301.ink))
  g.push(tomHHalo(Cp[0], Cp[1] - 18, 'C', 12, c301.ink))
  // the zoom bubble on C: the two components of a_C/B
  const zx = 400, zy = 128 // zoom centre for the detail
  g.push(tomHLine(Cp[0] + 8, Cp[1] - 8, zx - 78, zy + 34, c301.sep, 1.4, '4 3'))
  g.push(tomHRect(zx - 118, 40, 250, 190, c301.white, c301.sep, 1.5, 8))
  g.push(tomHTxt(zx + 7, 60, 'the two pieces of a\u1D43\u1D47 (at C, read on B)', 11.5, c301.tealInk, 'middle', '700'))
  // radial: along the link toward B (unit C->B = (-0.9181259, -0.3962889))
  const ux = -0.9181259, uy = -0.3962889
  const rLen = 88
  g.push(tomHArrow(zx + 30 - ux * rLen, zy + 60 - uy * rLen, zx + 30, zy + 60, c301.teal, 3.5))
  g.push(tomHTxt(295, 216, 'a\u02B3 = v\u1D9B\u1D57\u00B2/BC \u2014 ALONG the link', 10.5, c301.teal, 'start'))
  // tangential: perpendicular (unit p(C->B) = (-uy, ux))
  const px = -uy, py = ux
  const tLen = 76
  g.push(tomHArrow(zx + 30, zy + 60, zx + 30 + px * tLen, zy + 60 + py * tLen, c301.amber, 3.5))
  g.push(tomHTxt(zx + 30 + px * tLen / 2 + 6, zy + 60 + py * tLen / 2 + 12, 'a\u1D57 = \u03B1\u00B7BC \u2014 ACROSS the link', 10.5, c301.amber, 'middle'))
  g.push(tomHDot(zx + 30, zy + 60, c301.red, 4))
  g.push(tomHTxt(30, 216, 'radial \u2225 link \u00B7 tangential \u27C2 link', 10.5, c301.mid, 'start'))
  g.push(tomHPill(400, 246, 'uniform \u03C9 kills a\u1D57 \u00B7 straight-line motion kills a\u02B3 \u2014 the two honest scoping notes', 11))
  return tomHSvg(800, 266, 'The two-component anatomy: the four-bar skeleton with a zoom bubble at pin C showing the radial component of the relative acceleration drawn along the link toward B and the tangential component drawn across the link, with pills carrying the two scoping notes.', g)
}

const tomHF2 = (): string => {
  // the polygon pipeline stages strip — four mini panels
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE ACCELERATION-PIPELINE STAGES \u2014 FROM SEED TO CLOSURE', 11.5, c301.ink))
  const stage = (x: number, title: string, art: string[], sub: string): void => {
    g.push(tomHRect(x, 34, 182, 168, c301.white, c301.sep, 1.5, 8))
    g.push(tomHTxt(x + 91, 54, title, 11.5, c301.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomHTxt(x + 91, 192, sub, 10, c301.mid))
  }
  // stage 1: the seed aB laid from the pole o'
  stage(10, '1 \u00B7 THE SEED', [
    tomHDot(60, 150, c301.ink, 3.5),
    tomHHalo(60, 166, "o'", 11, c301.ink),
    tomHArrow(60, 150, 60 + 11.5, 150 - 33, c301.teal, 3.5),
    tomHHalo(88, 118, 'a\u0299 = \u03C9\u00B7AB-cubed...', 9.5, c301.teal, 'start'),
  ], 'crank-pin a = \u03C9\u00B2\u00B7AB, aimed B\u2192A')
  // stage 2: the radial laid parallel to the link
  stage(206, '2 \u00B7 THE RADIALS', [
    tomHDot(60 + 196, 150, c301.ink, 3.5),
    tomHArrow(60 + 196, 150, 60 + 196 + 10.5, 150 - 30, c301.teal, 3),
    tomHArrow(60 + 196 + 10.5, 150 - 30, 60 + 196 + 10.5 + 8, 150 - 30 + 6, c301.amber, 3),
    tomHHalo(60 + 196 + 30, 108, '+ a\u02B3 (\u2225 link)', 10, c301.amber, 'start'),
  ], 'v\u00B2/length read from the velocity field')
  // stage 3: the tangential sweep across the link
  stage(402, '3 \u00B7 THE SWEEP', [
    tomHDot(60 + 392, 150, c301.ink, 3.5),
    tomHLine(60 + 392, 150, 60 + 392 + 10, 150 - 28, c301.teal, 2.4, '5 3'),
    tomHLine(60 + 392 + 10, 150 - 28, 60 + 392 + 46, 150 - 34, c301.amber, 2.4, '5 3'),
    tomHHalo(60 + 392 + 30, 96, 'sweep \u27C2 link', 10, c301.amber, 'start'),
    tomHHalo(60 + 392 + 30, 110, 'length UNKNOWN', 10, c301.amber, 'start'),
  ], 'drawn now, sized at closure')
  // stage 4: the closure on the known path direction
  stage(598, '4 \u00B7 THE CLOSURE', [
    tomHDot(60 + 588, 150, c301.ink, 3.5),
    tomHLine(60 + 588, 150, 60 + 588 + 54, 150 - 12, c301.orange, 2.4, '5 3'),
    tomHLine(60 + 588 + 10, 150 - 28, 60 + 588 + 54, 150 - 12, c301.amber, 2.4, '5 3'),
    tomHHalo(60 + 588 + 40, 122, 'cross = the point', 10, c301.orange, 'start'),
  ], 'the path direction closes the polygon')
  g.push(tomHPill(400, 232, 'seed \u2192 radials \u2192 sweeps \u2192 closure \u2014 the same four moves every polygon runs', 11.5))
  return tomHSvg(800, 252, 'The pipeline strip: four panels show the seed acceleration laid from the pole, the radial components added parallel to their links, the tangential sweep lines drawn across the links, and the closure where a known path direction crosses a sweep to seat the point.', g)
}

const tomHF3 = (): string => {
  // the four-bar acceleration polygon TO SCALE at theta=60 (S = 28 px per m/s2;
  // physics vectors pinned by pin_check_tm3.py; canvas y = 80 - S*ay, x = 620 + S*ax)
  const S = 28, OX = 620, OY = 80
  const P = (ax: number, ay: number): [number, number] => [OX + S * ax, OY - S * ay]
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE FOUR-BAR ACCELERATION POLYGON AT \u03B8 = 60\u00B0 \u2014 TO SCALE', 11.5, c301.ink))
  const o = P(0, 0)
  const b = P(-4.7374101, -8.2058330)   // aB from o'
  const xB = P(-6.3645412, -8.9081367)  // + radial a_C/B
  const aC = P(-8.8634707, -3.1184451)  // + tangential = a_C total
  const xD = P(0.2193436, -2.2216178)   // the D-road radial a_C/D
  g.push(tomHLine(40, 40, 40, 320, c301.sep, 1.2))
  g.push(tomHLine(40, 320, 720, 320, c301.sep, 1.2))
  g.push(tomHHalo(34, 44, 'm s\u207B\u00B2', 10, c301.mid, 'end'))
  g.push(tomHHalo(716, 292, 'the pole o\u2032 = zero acceleration', 10, c301.mid, 'end'))
  // the two roads drawn separately then the closure
  g.push(tomHArrow(o[0], o[1], b[0], b[1], c301.teal, 3.5))
  g.push(tomHArrow(b[0], b[1], xB[0], xB[1], c301.amber, 3))
  g.push(tomHLine(xB[0], xB[1], aC[0], aC[1], c301.amber, 2.4, '6 4'))
  g.push(tomHArrow(o[0], o[1], xD[0], xD[1], c301.orange, 3))
  g.push(tomHLine(xD[0], xD[1], aC[0], aC[1], c301.orange, 2.4, '6 4'))
  g.push(tomHArrow(o[0], o[1], aC[0], aC[1], c301.red, 2.2))
  for (const p of [o, b, xB, aC, xD]) g.push(tomHDot(p[0], p[1], c301.ink, 4))
  g.push(tomHHalo(o[0] + 10, o[1] - 6, "o'", 11.5, c301.ink, 'start'))
  g.push(tomHHalo(b[0] + 10, b[1] + 4, "b'  (a\u0299 = 9.4748202)", 10.5, c301.teal, 'start'))
  g.push(tomHHalo(xB[0] - 8, xB[1] - 6, 'x  (+a\u02B3\u1D9B\u1D57/BC\u2082 1.7723256)', 10, c301.amber, 'end'))
  g.push(tomHHalo(aC[0] - 8, aC[1] - 10, "a'  (|a\u1D9C| = 9.396053)", 10.5, c301.red, 'end'))
  g.push(tomHHalo(xD[0] + 10, xD[1] - 8, 'the D-road radial 2.2325311', 10, c301.orange, 'start'))
  g.push(tomHHalo((xB[0] + aC[0]) / 2 + 46, (xB[1] + aC[1]) / 2 + 14, 'sweep 6.3056089 \u2014 the 2\u00D72 close', 10, c301.amber))
  g.push(tomHPill(400, 352, 'both roads land on the same a\u2032 \u2014 the polygon IS the 2\u00D72 solve, drawn', 11.5))
  return tomHSvg(800, 364, 'The four-bar acceleration polygon to scale at the sixty-degree pose: the pole, the crank seed of 9.4748202 metres per second squared, the radial and tangential components of the coupler read, the rocker road with its radial 2.2325311 and sweep, both roads closing on the same total point at 9.396053.', g)
}

const tomHF4 = (): string => {
  // the acceleration image triangle: b'a' carries a_C/B, e' divides it 0.5
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE ACCELERATION IMAGE \u2014 TRIANGLE b\u2032a\u2032e\u2032 ~ TRIANGLE BCE', 11.5, c301.ink))
  // the link triangle (coupler B-C with midpoint E), 1 px per mm
  const Bp: [number, number] = [70, 138]
  const Cp: [number, number] = [190, 116.5]
  const Ep: [number, number] = [(Bp[0] + Cp[0]) / 2, (Bp[1] + Cp[1]) / 2]
  g.push(tomHRect(24, 34, 250, 170, c301.white, c301.sep, 1.5, 8))
  g.push(tomHTxt(148, 54, 'the coupler in the machine', 11, c301.tealInk, 'middle', '700'))
  g.push(tomHLine(Bp[0], Bp[1], Cp[0], Cp[1], c301.amber, 3.5))
  for (const p of [Bp, Cp, Ep]) g.push(tomHDot(p[0], p[1], c301.ink, 4.5))
  g.push(tomHHalo(Bp[0] - 10, Bp[1] - 8, 'B', 12, c301.ink))
  g.push(tomHHalo(Cp[0] + 12, Cp[1] - 6, 'C', 12, c301.ink))
  g.push(tomHHalo(Ep[0], Ep[1] - 12, 'E (midpoint)', 10.5, c301.ink))
  // the image triangle (scaled 4x for clarity): b' and a' from the pinned polygon
  const S = 4
  const map = (ax: number, ay: number): [number, number] => [420 + S * (ax + 8.8634707) * 1.0, 200 - S * (ay + 8.9081367)]
  const bi = map(-4.7374101, -8.2058330)
  const ai = map(-8.8634707, -3.1184451)
  const ei: [number, number] = [(bi[0] + ai[0]) / 2, (bi[1] + ai[1]) / 2]
  g.push(tomHRect(300, 34, 470, 170, c301.white, c301.sep, 1.5, 8))
  g.push(tomHTxt(536, 54, 'its image in the polygon (4\u00D7 zoom)', 11, c301.tealInk, 'middle', '700'))
  g.push(tomHLine(bi[0], bi[1], ai[0], ai[1], c301.amber, 3.5))
  g.push(tomHLine(bi[0], bi[1], ei[0], ei[1], c301.sep, 1.6, '4 3'))
  g.push(tomHLine(ai[0], ai[1], ei[0], ei[1], c301.sep, 1.6, '4 3'))
  for (const p of [bi, ai, ei]) g.push(tomHDot(p[0], p[1], c301.ink, 4.5))
  g.push(tomHHalo(bi[0] - 8, bi[1] + 14, "b'  (a\u0299)", 11, c301.teal))
  g.push(tomHHalo(ai[0] + 26, ai[1] - 6, "a'  (a\u1D9C)", 11, c301.red))
  g.push(tomHHalo(ei[0] - 14, ei[1] - 6, "e'  (a\u1D31)", 11, c301.orange, 'end'))
  g.push(tomHHalo(530, bi[1] - 3, "b'a' IS a\u1D9C/\u0299 \u2014 the image side", 10.5, c301.amber))
  g.push(tomHPill(400, 232, 'BE/BC = 0.5 \u21D2 b\u2032e\u2032/b\u2032a\u2032 = 0.5 EXACT \u2014 the division law, one derivative above the velocity image', 11))
  return tomHSvg(800, 252, 'The acceleration image: the coupler link with its midpoint E beside its image triangle in the polygon, the image side from b-prime to a-prime carrying the relative acceleration and the midpoint dividing it in the same one-half ratio, at a four-times zoom.', g)
}

const tomHF5 = (): string => {
  // the slider-crank acceleration polygon TO SCALE (S = 13 px per m/s2)
  const S = 13, OX = 600, OY = 62
  const P = (ax: number, ay: number): [number, number] => [OX + S * ax, OY - S * ay]
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE ENGINE SLIDER-CRANK POLYGON AT \u03B8 = 60\u00B0 \u2014 TO SCALE', 11.5, c301.ink))
  const o = P(0, 0)
  const b = P(-10, -17.3205081)          // aB = 20 EXACT aimed B->O
  const x = P(-11.2803889, -17.0365703)  // + radial 1.3114754 (A->B)
  const aA = P(-7.5022314, 0)            // the closure on the stroke line
  g.push(tomHLine(60, 40, 60, 320, c301.sep, 1.2))
  g.push(tomHLine(60, 320, 740, 320, c301.sep, 1.2))
  g.push(tomHLine(o[0], o[1], 740, o[1], c301.sep, 1.2, '5 4'))
  g.push(tomHArrow(o[0], o[1], b[0], b[1], c301.teal, 3.5))
  g.push(tomHArrow(b[0], b[1], x[0], x[1], c301.amber, 3))
  g.push(tomHLine(x[0], x[1], aA[0], aA[1], c301.amber, 2.4, '6 4'))
  g.push(tomHArrow(o[0], o[1], aA[0], aA[1], c301.red, 3))
  for (const p of [o, b, x, aA]) g.push(tomHDot(p[0], p[1], c301.ink, 4))
  g.push(tomHHalo(o[0] + 10, o[1] - 8, "o'", 11.5, c301.ink, 'start'))
  g.push(tomHHalo(b[0] - 10, b[1] + 16, "b'  a\u0299 = 20 EXACT", 10.5, c301.teal, 'end'))
  g.push(tomHHalo(x[0] - 10, x[1] - 12, 'x  +a\u02B3\u1D43/\u0299 1.3114754', 10, c301.amber, 'end'))
  g.push(tomHHalo(aA[0] + 14, aA[1] - 10, "a'  |a\u1D43| = 7.5022314", 10.5, c301.red, 'start'))
  g.push(tomHHalo((x[0] + aA[0]) / 2 + 40, (x[1] + aA[1]) / 2 - 10, 'sweep 17.4504693 \u27C2 rod', 10, c301.amber))
  g.push(tomHHalo(100, 110, 'the dashed line is the stroke direction', 10.5, c301.mid, 'start'))
  g.push(tomHHalo(100, 124, 'the closure rides it home', 10.5, c301.mid, 'start'))
  g.push(tomHPill(400, 342, 'seed 20 \u2192 radial 1.3114754 \u2192 sweep 17.4504693 \u2192 piston 7.5022314', 11.5))
  return tomHSvg(800, 364, 'The slider-crank acceleration polygon to scale: the seed of exactly twenty toward the crank centre, the rod radial of 1.3114754 laid parallel to the rod, the tangential sweep of 17.4504693 across it, closing on the stroke line at the piston acceleration of 7.5022314 metres per second squared.', g)
}

const tomHF6 = (): string => {
  // the two-law comparison + the two zero-crossing poses
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE APPROXIMATE LAW vs THE EXACT LAW \u2014 BOTH ROADS, ONE ANSWER', 11.5, c301.ink))
  // left: the two aP reads as near-equal bars (bar heights from 0..8 m/s2)
  const bar = (x: number, v: number, vMax: number, color: string, label: string, val: string): void => {
    const h = (v / vMax) * 150
    g.push(tomHRect(x, 210 - h, 70, h, color, '', 0, 6))
    g.push(tomHTxt(x + 35, 224, label, 10.5, c301.ink))
    g.push(tomHTxt(x + 35, 200 - h, val, 11, color, 'middle', '700'))
  }
  g.push(tomHLine(50, 210, 350, 210, c301.ink, 2))
  bar(80, 7.5, 8, c301.teal, 'approximate law', '7.5')
  bar(210, 7.5022314, 8, c301.amber, 'exact law', '7.5022314')
  g.push(tomHLine(150, 210 - (7.5 / 8) * 150, 210, 210 - (7.5 / 8) * 150, c301.red, 1.6, '4 3'))
  g.push(tomHHalo(180, 168, 'the miss: 0.0022314', 10, c301.red))
  g.push(tomHTxt(200, 44, 'at \u03B8 = 60\u00B0, n = l/r = 4 \u2014 0.03 percent apart', 10.5, c301.mid))
  // right: the two zero-crossing poses on a theta strip 60..90 deg
  g.push(tomHRect(400, 60, 360, 172, c301.white, c301.sep, 1.5, 8))
  g.push(tomHTxt(580, 80, 'the top-speed pose (a\u1D30 = 0)', 11, c301.tealInk, 'middle', '700'))
  const th = (deg: number): number => 430 + ((deg - 60) / 30) * 280
  g.push(tomHLine(430, 190, th(90), 190, c301.ink, 2.5))
  for (let d = 60; d <= 90; d += 10) {
    g.push(tomHLine(th(d), 190, th(d), 196, c301.sep, 1.6))
    g.push(tomHTxt(th(d), 208, `${d}\u00B0`, 10, c301.mid))
  }
  g.push(tomHArrow(th(76.7209779), 190, th(76.7209779), 116, c301.amber, 2.5))
  g.push(tomHHalo(th(76.7209779), 108, 'exact 76.7209779\u00B0', 10.5, c301.amber))
  g.push(tomHArrow(th(77.0121239), 190, th(77.0121239), 140, c301.orange, 2.5))
  g.push(tomHHalo(th(77.0121239) + 8, 152, 'approximate 77.0121239\u00B0', 10.5, c301.orange, 'start'))
  g.push(tomHTxt(580, 168, '0.2911461\u00B0 apart \u2014 both slightly UNDER 90\u00B0', 10.5, c301.mid))
  g.push(tomHPill(400, 246, 'the polygon needs no formula \u00B7 the law needs no drawing \u2014 and they agree', 11.5))
  return tomHSvg(800, 266, 'The two-law comparison: near-equal bars for the approximate 7.5 and exact 7.5022314 piston accelerations with the tiny miss marked, and a theta strip marking both zero-crossing poses at 76.7209779 and 77.0121239 degrees, both slightly under ninety.', g)
}

// ------------------------------------------------------------------
// solution figures tomHS1..tomHS2
// ------------------------------------------------------------------
const tomHS1 = (): string => {
  // the radial-seed recipe strip: the two roads to a^r
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE RADIAL SEED \u2014 TWO ROADS TO THE SAME NUMBER', 11.5, c301.ink))
  const cell = (x: number, title: string, art: string[], sub: string): void => {
    g.push(tomHRect(x, 34, 372, 168, c301.white, c301.sep, 1.5, 8))
    g.push(tomHTxt(x + 186, 56, title, 11.5, c301.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomHTxt(x + 186, 190, sub, 10.5, c301.mid))
  }
  cell(14, 'ROAD 1 \u2014 from the velocity field', [
    tomHArrow(120, 150, 120 + 96, 150, c301.teal, 3.5),
    tomHHalo(168, 140, 'v\u1D9B\u1D57  (measured off the velocity polygon)', 10, c301.teal),
    tomHHalo(280, 118, 'a\u02B3 = v\u1D9B\u1D57\u00B2 / BC', 12, c301.ink, 'middle', '700'),
    tomHHalo(280, 100, '= 0.4611714\u00B2 / 0.120 = 1.7723256', 10.5, c301.mid),
  ], 'the polygon road \u2014 works even when \u03C9 is not known yet')
  cell(414, 'ROAD 2 \u2014 from the spin itself', [
    tomHArrow(520, 150, 520 + 96, 150, c301.amber, 3.5),
    tomHHalo(568, 140, '\u03C9\u00B2 \u00B7 BC  (the link spinning at \u03C9)', 10, c301.amber),
    tomHHalo(672, 118, 'a\u02B3 = \u03C9\u00B2 \u00B7 length', 12, c301.ink, 'middle', '700'),
    tomHHalo(672, 100, '= 3.8430951\u00B2 \u00D7 0.120 = 1.7723256', 10.5, c301.mid),
  ], 'the \u03C9 road \u2014 works when the spin is already known')
  g.push(tomHPill(400, 232, 'same 1.7723256 m s\u207B\u00B2 both ways \u2014 pick whichever ingredient you own', 11.5))
  return tomHSvg(800, 252, 'The radial-seed recipe: two panels show the same coupler radial acceleration of 1.7723256 metres per second squared computed from the relative velocity squared over the length and from omega squared times the length.', g)
}

const tomHS2 = (): string => {
  // the sense-check deck: a^t parallel vs anti-parallel to v
  const g: string[] = []
  g.push(tomHTxt(400, 22, 'THE SENSE CHECK \u2014 DOES THE LINK SPEED UP OR SLOW DOWN?', 11.5, c301.ink))
  const cell = (x: number, title: string, art: string[], sub: string): void => {
    g.push(tomHRect(x, 34, 246, 178, c301.white, c301.sep, 1.5, 8))
    g.push(tomHTxt(x + 123, 56, title, 11.5, c301.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomHTxt(x + 123, 200, sub, 10.5, c301.mid))
  }
  cell(14, 'a\u1D57 WITH v \u2192 SPEEDING UP', [
    tomHArrow(60, 130, 60 + 100, 130, c301.green, 3.5),
    tomHHalo(110, 120, 'v', 12, c301.green),
    tomHArrow(60, 160, 60 + 100, 160, c301.amber, 3.5),
    tomHHalo(110, 176, 'a\u1D57 (same way)', 10.5, c301.amber),
  ], 'rocker read +4.3124639 \u2192 \u03C94 still climbing')
  cell(277, 'a\u1D57 AGAINST v \u2192 SLOWING', [
    tomHArrow(330, 130, 330 + 100, 130, c301.green, 3.5),
    tomHHalo(380, 120, 'v', 12, c301.green),
    tomHArrow(330 + 100, 160, 330, 160, c301.red, 3.5),
    tomHHalo(380, 176, 'a\u1D57 (opposed)', 10.5, c301.red),
  ], 'coupler read \u22122.9079666 \u2192 \u03C93 already falling')
  cell(540, 'THE DOT PRODUCT TELLS YOU', [
    tomHHalo(663, 120, 'a\u1D57 \u00B7 v > 0  speed up', 11, c301.green, 'middle', '700'),
    tomHHalo(663, 148, 'a\u1D57 \u00B7 v < 0  slow down', 11, c301.red, 'middle', '700'),
    tomHHalo(663, 176, 'the \u03B1 magnitude alone never says', 10, c301.mid),
  ], 'compute the dot, then name the sense honestly')
  g.push(tomHPill(400, 246, 'magnitude 91.2697195 and 52.5467408 rad s\u207B\u00B2 \u2014 but only the dot product names their stories', 11))
  return tomHSvg(800, 266, 'The sense-check deck: three panels show tangential acceleration parallel to velocity meaning speeding up with the rocker read, antiparallel meaning slowing with the coupler read, and the dot-product rule that names the sense.', g)
}

export const lessonTom301: Lesson = {
  id: 'tom-acceleration-polygons',
  number: '3.1',
  title: 'Acceleration Polygons',
  concepts: [
    'acceleration polygon',
    'radial (centripetal) component',
    'tangential component',
    'acceleration image',
    'angular-acceleration read',
    'sense check',
    'approximate vs exact piston law',
  ],
  objectives: [
    'Split any relative acceleration into its radial piece (along the link) and tangential piece (across the link) and compute each from the velocity field or the spin.',
    'Build the acceleration polygon of a planar mechanism from one known seed and the known path directions of the closing points.',
    'Read the acceleration image of any link straight off the polygon and extract the acceleration of any point on the link by the division law.',
    'Extract each link\u2019s angular acceleration as the tangential component divided by the length, and name its speed-up or slow-down sense honestly by the dot product.',
    'Cross-check a polygon read against the exact differentiated piston law and state the approximate law\u2019s miss without embarrassment.',
  ],
  prerequisites: ['tom-velocity-images-worked-mechanisms'],
  sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration'],
  blocks: [
    { kind: 'heading', text: 'From How Fast to How Fast It Changes' },
    { kind: 'para', text: 'Chapter 2 answered the velocity question for every point of a mechanism: given the crank turning at a known rate, the polygons and the instantaneous centres delivered every velocity in the field to seven decimals. This chapter asks the sharper question that machine design actually lives on: how fast is each of those velocities CHANGING? The connecting rod does not merely swing \u2014 its swing rate itself rises and falls twice per revolution; the piston does not merely slide \u2014 its slide speed climbs from zero at the dead centres to a maximum slightly short of mid-stroke and back. Those second-order numbers are the loads: the inertia forces of lesson 3.4 are read straight off them, and the balancing story of chapter 10 is their cancellation.' },
    { kind: 'para', text: 'The tool is the acceleration polygon, the direct sibling of chapter 2\u2019s velocity polygon. The discipline is the same \u2014 one seed, one closure, arithmetic you can audit \u2014 but each vector now carries internal structure that a velocity never had. A velocity of one point of a link relative to another was always perpendicular to the link, full stop. An acceleration splits into TWO perpendicular pieces, one along the link and one across it, and the whole craft of this lesson is pricing each piece honestly before the polygon is drawn. The carried workshop four-bar and the carried engine slider-crank will run the full pipeline, as they ran it in chapter 2 \u2014 same machines, one derivative higher, and the same two-methods-one-answer honesty at the end.' },
    { kind: 'callout', tone: 'insight', title: 'The chapter\u2019s internal audit', text: 'Seat 3.1 builds the polygon road, seat 3.3 folds the same numbers onto the machine by Klein\u2019s construction, and both must agree with the exact differentiated piston law to machine precision. At the worked pose the piston acceleration lands at 7.5022314 m s\u207B\u00B2 by ALL THREE roads. When three independent constructions agree that hard, the numbers are not luck \u2014 they are the mechanism telling the truth about itself.' },
    { kind: 'heading', text: 'The Two Pieces of a Relative Acceleration' },
    { kind: 'para', text: 'Take two points A and B on a rigid link, B moving relative to A. Chapter 2 established that the relative velocity v_BA is perpendicular to the link AB. Now let the link spin at rate \u03C9 and let that spin itself change at rate \u03B1 (alpha, the angular acceleration). The relative acceleration a_BA \u2014 the rate of change of v_BA \u2014 has no choice but to split into two pieces, because v_BA is changing in two independent ways at once: its SIZE can change (the spin is speeding up or slowing down) and its DIRECTION can change (the link is turning, dragging the perpendicular velocity direction around with it).' },
    { kind: 'para', text: 'The size change lives along v_BA itself, which is to say ACROSS the link: the tangential component $a^t = \alpha \times AB$, directed perpendicular to the link, with the sense that \u03B1 commands. The direction change is subtler: a velocity of magnitude v whose direction rotates at rate \u03C9 changes at rate v\u00B7\u03C9 \u2014 and since v_BA = \u03C9 \u00D7 AB, that read becomes \u03C9\u00B2 \u00D7 AB = v\u00B2/AB, directed along v_BA rotated by ninety degrees, which lands exactly ALONG the link, aimed at the reference point. This is the familiar centripetal idea wearing mechanism clothes: the radial component $a^r = \omega^2 \times AB = v_{BA}^2/AB$, always pointing from the moving point back toward the reference point along the link.' },
    { kind: 'derivation', title: 'Why the radial piece is \u03C9\u00B2\u00B7AB', statement: 'Let B rotate relative to A about the link axis with the link AB of length L at spin rate \u03C9. Show that the direction-change price of the relative velocity is exactly \u03C9\u00B2\u00B7L, directed along the link toward A.', steps: [
      { label: 'The relative velocity read', formula: 'v_{BA} = \\omega L', explanation: 'Chapter 2\u2019s founding read: the relative velocity of two points of one spinning rigid link is the spin rate times the length, directed perpendicular to the join.' },
      { label: 'Rotate the direction, price the change', formula: '|a_{dir}| = v_{BA}\\,\\omega = (\\omega L)\\,\\omega = \\omega^2 L', explanation: 'A vector of magnitude v whose direction rotates at rate \u03C9 changes at rate v\u03C9, aimed perpendicular to the velocity \u2014 which is along the link, because the velocity was across it.' },
      { label: 'Same number, two costumes', formula: '\\omega^2 L = \\frac{(\\omega L)^2}{L} = \\frac{v_{BA}^2}{L}', explanation: 'Whether you own the spin \u03C9 or only the velocity v_BA, the radial component prices identically \u2014 the two roads of Figure S1 \u2014 which is why the polygon can be built from a velocity diagram alone.' },
      { label: 'The aim is non-negotiable', formula: 'a^{r}_{BA} \\parallel BA\\ (\\text{toward } A)', explanation: 'The radial piece always points from the moving point along the link TOWARD the reference point. Getting the aim backwards flips the polygon\u2019s closure and every number downstream of it.' },
    ], result: '$a^r_{BA} = \omega^2\,AB = v_{BA}^2/AB$, directed along the link toward the reference point; $a^t_{BA} = \alpha\,AB$, directed across the link. The two pieces are perpendicular, and their vector sum is the total relative acceleration.' },
    { kind: 'callout', tone: 'warn', title: 'The two honest scoping notes', text: 'A point spinning at CONSTANT \u03C9 has no tangential piece \u2014 \u03B1 is zero, so the whole acceleration is radial. That is exactly why a uniform crank pin\u2019s acceleration is purely centripetal. And a point moving along a STRAIGHT line has no radial piece of its own \u2014 its velocity direction never turns, so the whole acceleration is along the path. That is why the piston\u2019s absolute acceleration lies along the stroke line. Every polygon in this chapter leans on these two zeros somewhere; Figure 1 carries them as pills.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 the two-component anatomy, drawn at the four-bar\u2019s coupler pin C: the radial piece of the relative acceleration lies along the link toward B, the tangential piece across it; the pills carry the two scoping notes (uniform \u03C9 kills the tangential piece, straight-line motion kills the radial piece).', svg: tomHF1() },
    { kind: 'heading', text: 'The Polygon Pipeline' },
    { kind: 'para', text: 'The polygon machinery runs in four moves, and Figure 2 draws each as its own panel. Move one: lay the SEED \u2014 the one point whose full acceleration is known in size and direction. In our machines that point is always the crank pin: a uniform crank means a purely radial, completely known acceleration. Move two: add the RADIAL pieces of every relative acceleration on the chain, each laid parallel to its own link, each sized from the velocity field by a\u00B2-pricing \u2014 the velocity magnitudes come free from chapter 2\u2019s polygons. Move three: draw the TANGENTIAL SWEEP lines \u2014 lines perpendicular to each link through the end of its radial piece \u2014 whose lengths are the unknowns the polygon exists to price. Move four: CLOSE the polygon on the known path direction of the final point; where the closing line crosses the last sweep, the polygon is shut and every unknown length falls out to scale.' },
    { kind: 'para', text: 'The bookkeeping rule that keeps the drawing honest: the polygon is a vector equation drawn to scale. For the four-bar\u2019s rocker pin C, the equation reads a_C = a_B + a_C/B, and each side expands into its radial-plus-tangential pieces; the unknown tangential magnitudes are the two leftover lengths, and the closure is the rocker path condition (a_C is constrained perpendicular to the rocker only in VELOCITY \u2014 in acceleration, a_C closes as radial-plus-tangential about the rocker\u2019s own pivot, which is what gives the second sweep). The polygon solves the resulting 2\u00D72 system graphically; the numbers below are the same solve done in double precision.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 the pipeline stages strip: the seed laid from the pole, the radials added parallel to their links, the tangential sweep lines drawn unsized, and the closure on the known path direction \u2014 the same four moves every polygon in this chapter runs.', svg: tomHF2() },
    { kind: 'heading', text: 'Worked Read A \u2014 the Workshop Four-Bar at \u03B8 = 60\u00B0' },
    { kind: 'para', text: 'The carried machine: ground AD 150 mm, crank AB 60, coupler BC 120, rocker CD 100, crank at 120 rpm \u2014 \u03C92 = 12.5663706 rad s\u207B\u00B9 \u2014 held at the chapter\u2019s standing pose \u03B8 = 60\u00B0, with B at (30, 51.9615242) and C at (140.1751063, 99.5161869) mm exactly as banked in chapters 1 and 2. The velocity field re-derives in one breath: v_B = \u03C92 \u00D7 0.060 = 0.7539822 m s\u207B\u00B9; the polygon road gives v_CB = 0.4611714 and v_C = 0.4724967 m s\u207B\u00B9, so \u03C93 = 3.8430951 and \u03C94 = 4.7249668 rad s\u207B\u00B9 \u2014 the chapter 2 numbers re-earned from primitives, machine-equal.' },
    { kind: 'para', text: 'Now the acceleration seeds. The crank pin\u2019s acceleration is purely radial: a_B = \u03C92\u00B2 \u00D7 0.060 = 9.4748202 m s\u207B\u00B2, aimed from B toward A. The coupler\u2019s relative read prices radially as a\u00B2_C/B = v\u00B2_CB/BC = 0.4611714\u00B2/0.120 = 1.7723256 m s\u207B\u00B2, aimed from C toward B. The rocker\u2019s own relative read prices as a\u00B2_C/D = v\u00B2_C/CD = 0.4724967\u00B2/0.100 = 2.2325311 m s\u207B\u00B2, aimed from C toward D. Three of the polygon\u2019s sides are already sized; two tangential sweeps remain unknown \u2014 the coupler\u2019s (perpendicular to CB at the end of its radial) and the rocker\u2019s (perpendicular to CD at the end of its radial).' },
    { kind: 'para', text: 'The 2\u00D72 close: write a_C both ways \u2014 a_B + radial CB + unknown sweep CB, and radial CD + unknown sweep CD \u2014 and solve the two perpendicularity conditions simultaneously. The engine prices the sweeps at 6.3056089 m s\u207B\u00B2 (coupler) and 9.1269719 m s\u207B\u00B2 (rocker). Divide each by its length and the angular accelerations fall out: \u03B13 = 6.3056089/0.120 = 52.5467408 rad s\u207B\u00B2 and \u03B14 = 9.1269719/0.100 = 91.2697195 rad s\u207B\u00B2. The rocker pin\u2019s total acceleration lands at |a_C| = 9.396053 m s\u207B\u00B2. Figure 3 draws the whole polygon to scale, both roads visible, closing on the same point.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 the four-bar acceleration polygon at \u03B8 = 60\u00B0, to scale: the seed 9.4748202 from the pole, the coupler radial 1.7723256 and sweep 6.3056089, the rocker radial 2.2325311 and sweep 9.1269719, both roads closing on |a_C| = 9.396053 m s\u207B\u00B2.', svg: tomHF3() },
    { kind: 'para', text: 'The senses deserve their own honest read, because magnitudes never carry them. The rocker\u2019s tangential piece points WITH the rocker pin\u2019s velocity (the dot product a\u1D57_C/D \u00B7 v_C reads +4.3124639): the rocker is SPEEDING UP at this pose, its \u03C94 still climbing toward some mid-swing peak. The coupler\u2019s tangential piece points AGAINST its own relative velocity (the dot reads \u22122.9079666): the coupler\u2019s spin is already FALLING. One mechanism, two opposite stories, and nothing in the bare magnitudes 91.2697195 and 52.5467408 told you which was which \u2014 the sense is a separate, explicit read.' },
    { kind: 'para', text: 'Why does the sense matter beyond bookkeeping? Because the angular acceleration is the second derivative the design questions need: a rocker whose \u03B14 climbs at 91.2697195 rad s\u207B\u00B2 while its \u03C94 climbs too is storing kinetic energy at a compounding rate, and the joint forces that ride lesson 3.4\u2019s inertia machinery scale with that combination. A link whose spin is falling tells the opposite story \u2014 the mechanism is spending what it stored. The same magnitude with the opposite sense would flip the free-body arrows of every downstream chapter. This is why the book\u2019s discipline prices the sense as its own read rather than burying it in a sign convention: at the worked pose the coupler\u2019s falling spin and the rocker\u2019s rising spin are both facts of the SAME polygon, separated only by the dot product.' },
    { kind: 'callout', tone: 'exam', title: 'The sense trap', text: 'Exam papers love asking whether \u03B1 came out positive or negative, and the honest answer is that the SIGN is a convention of your sweep direction \u2014 the physical fact is the dot product. Compute a\u1D57 \u00B7 v: positive means the link speeds up, negative means it slows. Answering \u201Cpositive\u201D without the dot product is answering a question nobody asked. Figure S2 is the antidote and the recipe.' },
    { kind: 'heading', text: 'The Acceleration Image' },
    { kind: 'para', text: 'Chapter 2\u2019s Mehmke image has a direct sibling one derivative up. In the velocity polygon, the triangle of a link\u2019s points was similar to the link itself. In the acceleration polygon the same similarity holds for the ACCELERATION image: for the coupler BC, the image points b\u2032 and a\u2032 (at a_B and a_C) define an image line b\u2032a\u2032 that carries the relative acceleration a_C/B, and any third point E of the coupler images onto that line with the SAME division ratio the link itself shows \u2014 b\u2032e\u2032/b\u2032a\u2032 = BE/BC. The proof is the same rigidity argument as chapter 2\u2019s: the relative accelerations of collinear points compose exactly as their positions do, because each relative acceleration is an affine function of position along a rigid link.' },
    { kind: 'para', text: 'The worked read is the coupler midpoint E. With BE/BC = 0.5, the image point e\u2032 sits at the midpoint of b\u2032a\u2032, and the pole-to-e\u2032 vector is E\u2019s absolute acceleration: a_E = \u00BD(a_B + a_C) as vectors. The engine prices it at |a_E| = 8.8489296 m s\u207B\u00B2 with components (\u22126.8004404, \u22125.6619401). Notice the image is doing real work here: E\u2019s acceleration was never drawn as its own polygon \u2014 one ratio read off a construction that already existed delivered it. Figure 4 draws the link triangle beside its image triangle and carries the 0.5 division explicitly.' },
    { kind: 'para', text: 'The image read is also the polygon\u2019s built-in error net. Because every interior point\u2019s acceleration is an affine function of its position on the link, any inconsistency in the polygon shows up as a kink in the image: if e\u2032 computed from the midpoint ratio disagreed with e\u2032 computed by an independent second polygon for E, the difference would localize the error to a specific side. The book\u2019s chapters lean on this repeatedly \u2014 the same midpoint read that delivered 8.8489296 m s\u207B\u00B2 for the four-bar\u2019s coupler and 12.3118652 m s\u207B\u00B2 for the engine\u2019s rod will reappear in lesson 3.4 as the centre-of-mass acceleration the inertia forces need, and in lesson 3.3 as the image point Klein\u2019s construction folds back onto the machine itself. One read, three consumers \u2014 that economy is the image\u2019s real price.' },
    { kind: 'para', text: 'A second economy deserves naming: the radial pieces never needed new measurements. Every radial in both worked reads was priced from the velocity field chapter 2 already delivered \u2014 v\u00B2/length is nothing but the velocity polygon\u2019s own numbers, squared and divided. This is why the two chapters chain so naturally: the velocity diagram is not preliminary warm-up, it is the acceleration diagram\u2019s grocery list. A mechanism\u2019s pose fixes its velocity field; the velocity field fixes every radial; the polygon adds only the tangential unknowns and closes them. Draw the velocity polygon once and the acceleration polygon\u2019s inputs are already on your desk \u2014 which is exactly how the worked reads above ran.' },
    { kind: 'figure', caption: 'Figure 4 \u2014 the acceleration image: the coupler with midpoint E beside the image triangle in the polygon; b\u2032a\u2032 carries a_C/B and the midpoint divides it at exactly 0.5, delivering |a_E| = 8.8489296 m s\u207B\u00B2 without a second polygon.', svg: tomHF4() },
    { kind: 'heading', text: 'Worked Read B \u2014 the Engine Slider-Crank at \u03B8 = 60\u00B0' },
    { kind: 'para', text: 'The carried engine: r 50 mm, l 200 mm (\u03BB 0.25), \u03C9 = 20 rad s\u207B\u00B9, at the standing pose \u03B8 = 60\u00B0 \u2014 crank pin B at (25, 43.3012702), piston pin A at (220.2562419, 0) mm. The seed is the cleanest in the chapter: a uniform crank means a_B = \u03C9\u00B2\u00B7r = 400 \u00D7 0.050 = 20 m s\u207B\u00B2 EXACT, aimed from B toward O. The rod\u2019s relative velocity comes from chapter 2\u2019s read \u2014 v_AB = \u03C9_rod \u00D7 l = 2.5607376 \u00D7 0.200 = 0.5121475 m s\u207B\u00B9 \u2014 and prices radially as a\u00B2_A/B = v\u00B2_AB/l = 0.5121475\u00B2/0.200 = 1.3114754 m s\u207B\u00B2, aimed from A toward B. The rod has no tangential piece of its own from the crank side (the crank is uniform), so its sweep is the polygon\u2019s only unknown on that chain.' },
    { kind: 'para', text: 'The close: the piston\u2019s acceleration must lie ALONG the stroke line (the straight-line scoping note \u2014 no radial piece of its own). So from the pole, draw the piston line; where it crosses the rod\u2019s sweep, the polygon shuts. The engine prices the rod\u2019s sweep at 17.4504693 m s\u207B\u00B2 and the piston\u2019s acceleration at |a_A| = 7.5022314 m s\u207B\u00B2, with the rod\u2019s total relative acceleration |a_A/B| = \u221A(1.3114754\u00B2 + 17.4504693\u00B2) = 17.4996814 m s\u207B\u00B2 and the rod\u2019s angular acceleration \u03B1_rod = 17.4504693/0.200 = 87.2523467 rad s\u207B\u00B2. The rod midpoint\u2019s image read gives |a_D| = 12.3118652 m s\u207B\u00B2 \u2014 a number seat 3.3 will need for the rod\u2019s inertia force. Figure 5 draws the polygon to scale.' },
    { kind: 'figure', caption: 'Figure 5 \u2014 the engine slider-crank acceleration polygon at \u03B8 = 60\u00B0, to scale: seed 20 EXACT, rod radial 1.3114754, sweep 17.4504693, closing on the stroke line at |a_A| = 7.5022314 m s\u207B\u00B2; the dashed line is the stroke direction.', svg: tomHF5() },
    { kind: 'callout', tone: 'insight', title: 'The piston is speeding up \u2014 and that is a read, not a guess', text: 'At this pose the piston moves at 0.9769086 m s\u207B\u00B9 and its acceleration vector points the same way (the a\u00B7v read is +7.3289943): it is still gaining speed on its way toward the top-speed pose. The top speed does NOT arrive at mid-stroke: the exact crossing sits at \u03B8 = 76.7209779\u00B0, slightly UNDER 90\u00B0. Everything downstream \u2014 the inertia force\u2019s direction in lesson 3.4, the torque\u2019s sign \u2014 depends on reads like this one being explicit.' },
    { kind: 'heading', text: 'The Analytic Companion \u2014 Two Roads, One Answer' },
    { kind: 'para', text: 'The piston acceleration also has a formula, and the polygon should be audited against it. The classic APPROXIMATE law \u2014 the one every exam syllabus prices \u2014 reads a_P = \u03C9\u00B2r(cos \u03B8 + cos 2\u03B8/n) with n = l/r. At our pose: 400 \u00D7 0.050 \u00D7 (cos 60\u00B0 + cos 120\u00B0/4) = 20 \u00D7 (0.5 \u2212 0.125) = 7.5 m s\u207B\u00B2. The EXACT law \u2014 the piston displacement differentiated twice with the full rod geometry kept \u2014 reads 7.5022314 m s\u207B\u00B2 at this pose, which is machine-equal to the polygon\u2019s road. The miss of the approximate law here is 0.0022314 m s\u207B\u00B2, about 0.03 percent: real, honest, and utterly invisible on any drawing. Figure 6 carries both bars and both zero-crossings.' },
    { kind: 'para', text: 'The top-speed pose makes the difference visible in a second way. Setting the approximate law to zero seats a_P = 0 at \u03B8 = 77.0121239\u00B0; the exact law seats it at 76.7209779\u00B0 \u2014 the approximate law misplaces the peak by 0.2911461\u00B0. Both agree on the qualitative fact that matters for design: the piston\u2019s speed peaks slightly BEFORE mid-stroke, at a crank-rod geometry a little under perpendicular. When a lesson needs the exact peak, differentiate exactly; when an exam option list offers 90\u00B0, 77\u00B0 and 76.7\u00B0, you now know which is honest and which is the classic approximation.' },
    { kind: 'para', text: 'There is a deeper habit being taught here than either formula: the polygon and the law are independent derivations of the same physical fact, and running both is the cheapest verification engineering owns. The polygon needs the pose drawn and the velocity field priced; the law needs four symbols and a calculator; they share NO intermediate step. That independence is exactly what makes the agreement meaningful \u2014 a bug in the drawing cannot conspire with a bug in the algebra. Every seat of this chapter closes on such a meeting: 3.1 lands the polygon against the differentiated law, 3.3 folds Klein\u2019s circles onto the same number, and 3.4 spends the whole audited field on inertia forces. Build the habit once here and every later chapter inherits it.' },
    { kind: 'figure', caption: 'Figure 6 \u2014 the two-law comparison: the approximate 7.5 against the exact 7.5022314 with the 0.0022314 miss marked, and the two zero-crossing poses 76.7209779\u00B0 (exact) against 77.0121239\u00B0 (approximate) \u2014 both slightly under 90\u00B0.', svg: tomHF6() },
    { kind: 'table', caption: 'The chapter\u2019s worked reads at \u03B8 = 60\u00B0 \u2014 every number engine-pinned by pin_check_tm3.py (119/119 ALL GREEN).', head: ['Read', 'Four-bar (120 rpm)', 'Engine (\u03C9 = 20)'], rows: [
      ['seed a_B (m s\u207B\u00B2)', '9.4748202', '20 EXACT'],
      ['radial a\u00B2 (m s\u207B\u00B2)', '1.7723256 / 2.2325311', '1.3114754'],
      ['tangential a\u1D57 (m s\u207B\u00B2)', '6.3056089 / 9.1269719', '17.4504693'],
      ['\u03B1 (rad s\u207B\u00B2)', '52.5467408 / 91.2697195', '87.2523467'],
      ['total |a| (m s\u207B\u00B2)', '9.396053 at C', '7.5022314 at A'],
      ['image midpoint (m s\u207B\u00B2)', '8.8489296 at E', '12.3118652 at D'],
      ['sense (\u03B1 dot v)', '\u22122.9079666 slow / +4.3124639 fast', '+7.3289943 fast'],
    ] },
    { kind: 'terms', items: [
      { term: 'Radial (centripetal) component', def: 'The piece of a relative acceleration directed ALONG the link toward the reference point; prices as \u03C9\u00B2\u00B7length or v\u00B2/length.' },
      { term: 'Tangential component', def: 'The piece directed ACROSS the link; prices as \u03B1\u00B7length and carries the spin\u2019s speed-up or slow-down.' },
      { term: 'Acceleration polygon', def: 'The scaled vector diagram that solves the mechanism\u2019s acceleration equation graphically: seed, radials, sweeps, closure.' },
      { term: 'Acceleration image', def: 'The similar-triangle read inside the polygon: a link\u2019s points image onto its acceleration line with the same division ratio as on the link.' },
      { term: 'Angular-acceleration read', def: '\u03B1 = a\u1D57/length for any link; the sense follows from the dot product of the tangential piece with the velocity.' },
      { term: 'Approximate piston law', def: 'a_P = \u03C9\u00B2r(cos \u03B8 + cos 2\u03B8/n); exact at the dead centres and honest to ~0.03 percent elsewhere for n = 4.' },
    ] },
    { kind: 'para', text: 'The recipe, compressed: seed the known acceleration; price every radial from the velocity field (or the spin); draw the sweeps; close on the known path directions; divide sweeps by lengths for the angular accelerations; name the senses by dot products; image any interior point you need. One seed, one closure, no memorized formula \u2014 and when a formula exists, use it as the audit, not as a substitute. The next lesson meets the one acceleration term this pipeline cannot seat by pinned-point arithmetic alone: The next lesson meets the one acceleration term this pipeline cannot seat by pinned-point arithmetic alone: the Coriolis component, born the moment a slide rides a rotating link.' },
    { kind: 'para', text: 'One more piece of groundwork before that meeting. Notice what this lesson did NOT need: no masses, no forces, no materials \u2014 everything here is pure kinematics, the geometry of change. The bridge to dynamics is deliberately short: lesson 3.4 multiplies today\u2019s accelerations by masses and the machine\u2019s entire load picture falls out. That is the reason this book spends a whole chapter on accelerations while the velocities got one \u2014 the acceleration field is where the forces live, and the polygon is where the forces become predictable. Keep the pipeline fresh: the next three lessons run it continuously, and the twelve exercises below are its full rehearsal \u2014 every one of them auditable to the digit.' },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A link spins at constant \u03C9 (no angular acceleration). What does the acceleration of one of its points relative to another look like?',
        options: [
          'Purely tangential, across the link',
          'Purely radial, along the link toward the reference point',
          'Zero \u2014 uniform spin means no acceleration',
          'Half radial, half tangential at every pose',
          'Along the velocity, perpendicular to the link',
        ], answer: 2,
        explain: 'With \u03B1 = 0 the tangential piece a\u1D57 = \u03B1\u00B7length vanishes, leaving only the radial a\u02B3 = \u03C9\u00B2\u00B7length aimed along the link. Option 1 reverses the two pieces; option 3 is the classic confusion of uniform velocity with uniform acceleration \u2014 a uniform spin still carries centripetal acceleration; options 4 and 5 invent splits the anatomy does not allow.' },
      { q: 'The four-bar\u2019s coupler prices a\u00B2_C/B = 1.7723256 m s\u207B\u00B2. Which pair of reads BOTH land on that number?',
        options: [
          '\u03C9\u00B2\u00B7BC with \u03C9 = 3.8430951, and v\u00B2_CB/BC with v_CB = 0.4611714',
          '\u03B1\u00B7BC and v_CB\u00B7BC',
          'v_C\u00B2/CD and \u03C9\u00B2\u00B7CD',
          'a_B\u00B7BC and v_CB/BC',
          '\u03C9\u00B2\u00B7AB and v\u00B2_B/AB',
        ], answer: 4,
        explain: 'The radial piece prices identically from the spin (3.8430951\u00B2 \u00D7 0.120) and from the velocity field (0.4611714\u00B2/0.120) \u2014 both land on 1.7723256. Option 1 misquotes the numbers (they are the right ROADS but the wrong link\u2019s values mixed); options 2, 3 and 5 cross wires between the coupler\u2019s and the rocker\u2019s or crank\u2019s quantities, the standard mix-up the census table exists to prevent.' },
      { q: 'At the worked pose the four-bar\u2019s coupler sweep reads 6.3056089 m s\u207B\u00B2 and its \u03B13 is 52.5467408 rad s\u207B\u00B2. What is the coupler\u2019s spin doing?',
        options: [
          'Speeding up, because \u03B13 is large',
          'Slowing down \u2014 the a\u1D57\u00B7v dot reads \u22122.9079666',
          'Constant, because the crank is uniform',
          'Impossible to tell from the given numbers',
          'Speeding up, because the rocker speeds up',
        ], answer: 1,
        explain: 'The sense is a separate read: the coupler\u2019s tangential piece opposes its relative velocity (dot \u22122.9079666), so the spin is already falling even though the magnitude 52.5467408 is big. Option 1 and 5 confuse magnitude or a neighbour\u2019s story with sense; option 3 wrongly transfers the crank\u2019s uniformity to the coupler; option 4 is the coward\u2019s answer \u2014 the dot product settles it.' },
      { q: 'Why does the engine piston\u2019s absolute acceleration carry NO radial component of its own?',
        options: [
          'Because the crank is uniform',
          'Because its path is a straight line \u2014 the velocity direction never turns',
          'Because the piston\u2019s mass is small',
          'Because the rod absorbs all the radial terms',
          'Because \u03B8 = 60\u00B0 is past mid-stroke',
        ], answer: 1,
        explain: 'Radial acceleration exists to turn a velocity\u2019s direction; a straight-line path never turns, so the piston\u2019s own acceleration lies wholly along the stroke line. Option 1 kills the crank pin\u2019s tangential piece, not the piston\u2019s radial piece; options 2 and 4 import forces into a kinematic argument; option 5 invents a pose-dependent rule that does not exist.' },
      { q: 'The approximate piston law reads 7.5 m s\u207B\u00B2 at \u03B8 = 60\u00B0 and the polygon lands on 7.5022314. What is the honest verdict?',
        options: [
          'Both are right; the approximate law\u2019s miss at this pose is 0.0022314 m s\u207B\u00B2 (0.03 percent)',
          'The polygon drifted \u2014 redo the drawing',
          'The approximate law is exact and the polygon is wrong by 0.0022314',
          'The two numbers measure different quantities',
          'The miss means n was misread \u2014 it should be 5',
        ], answer: 0,
        explain: 'The polygon and the exact differentiated law agree at machine precision (7.5022314); the approximate law drops the \u03BB-cubed terms and misses by 0.0022314 \u2014 real, honest, invisible on any drawing. Option 1 blames the tool that is right; option 2 inverts the verdict; option 4 invents a distinction the piston acceleration does not have; option 5 changes the register to rescue a formula.' },
    ] },
    { kind: 'exercises', title: 'Practice \u2014 the polygon pipeline, end to end', sets: [
      { level: 'L1', questions: [
        { q: 'State the two pieces of a relative acceleration on a rigid link, the formula and direction of each, and the one-line reason each exists.',
          solution: [
            'Split the acceleration by what changes about the relative velocity.',
            'Take the DIRECTION change: the link\u2019s turn rotates the velocity direction, pricing a\u02B3 = \u03C9\u00B2\u00B7length = v\u00B2/length, aimed ALONG the link toward the reference point.',
            'Now the SIZE change: the spin\u2019s own rate of change prices a\u1D57 = \u03B1\u00B7length, aimed ACROSS the link (parallel to the relative velocity).',
            'Check the perpendicularity: one piece along the link, one across \u2014 they are always at right angles.',
            'Hence the anatomy: radial from the turn, tangential from the rate change, and their vector sum is the total relative acceleration.',
          ], answer: 'a\u02B3 = \u03C9\u00B2\u00B7AB = v\u00B2/AB along the link toward the reference; a\u1D57 = \u03B1\u00B7AB across the link; turn vs rate-change.' },
        { q: 'A uniform crank turns at 120 rpm with crank length 60 mm. Price the crank pin\u2019s acceleration and name its direction.',
          solution: [
            'Split the read: uniform \u03C9 means \u03B1 = 0, so no tangential piece.',
            'Take the spin: \u03C9 = 2\u03C0 \u00D7 120/60 = 12.5663706 rad s\u207B\u00B9.',
            'Price the radial: a = \u03C9\u00B2 \u00D7 0.060 = 157.9136704 \u00D7 0.060 = 9.4748202 m s\u207B\u00B2.',
            'Aim it: radial acceleration always points from the moving point toward the centre of rotation \u2014 from the crank pin toward the crank shaft.',
            'Hence the read: 9.4748202 m s\u207B\u00B2 aimed inward along the crank.',
          ], answer: 'a = \u03C9\u00B2\u00B7AB = 9.4748202 m s\u207B\u00B2, purely radial, aimed from the pin toward the shaft.' },
        { q: 'A point slides along a straight guide with its speed changing. Which acceleration piece does it carry, and which does it not?',
          solution: [
            'Split by the anatomy: what changes is the speed\u2019s SIZE, not its direction.',
            'Take the direction fact: a straight path never turns the velocity, so no radial piece exists.',
            'Price the one piece that lives: a = dv/dt along the guide \u2014 the tangential analogue for rectilinear motion.',
            'Check against the scoping notes: straight-line motion kills the radial piece exactly as uniform spin kills the tangential one.',
            'Hence the read: purely line-wise acceleration, zero radial.',
          ], answer: 'Only the along-the-path piece (dv/dt); the radial piece is zero because a straight path never turns the velocity.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the carried four-bar at \u03B8 = 60\u00B0, price the two radial seeds of the acceleration polygon from the velocity field, and state each one\u2019s aim.', figures: [{ caption: 'The radial-seed recipe strip: the same coupler radial 1.7723256 m s\u207B\u00B2 priced from the velocity field and from the spin \u2014 two roads, one number.', svg: tomHS1() }], solution: [
          'Split the two links that meet at C: the coupler BC and the rocker CD.',
          'Take the coupler\u2019s read: v_CB = 0.4611714 m s\u207B\u00B9 prices a\u00B2_C/B = v\u00B2/BC = 0.4611714\u00B2/0.120 = 1.7723256 m s\u207B\u00B2, aimed from C toward B along the link.',
          'Now the rocker\u2019s read: v_C = 0.4724967 m s\u207B\u00B9 prices a\u00B2_C/D = v\u00B2/CD = 0.4724967\u00B2/0.100 = 2.2325311 m s\u207B\u00B2, aimed from C toward D.',
          'Check both by the \u03C9 road: 3.8430951\u00B2 \u00D7 0.120 = 1.7723256 and 4.7249668\u00B2 \u00D7 0.100 = 2.2325311 \u2014 the two roads agree to the digit.',
          'Hence the seeds: 1.7723256 aimed C\u2192B and 2.2325311 aimed C\u2192D.',
        ], answer: 'a\u00B2_C/B = 1.7723256 m s\u207B\u00B2 (C\u2192B); a\u00B2_C/D = 2.2325311 m s\u207B\u00B2 (C\u2192D); both roads agree.' },
        { q: 'The engine rod\u2019s relative velocity at \u03B8 = 60\u00B0 is 0.5121475 m s\u207B\u00B9. Price the rod\u2019s radial acceleration and explain why the crank side contributes no tangential seed.',
          solution: [
            'Split the rod\u2019s relative acceleration into its two pieces.',
            'Take the radial: a\u00B2_A/B = v\u00B2_AB/l = 0.5121475\u00B2/0.200 = 1.3114754 m s\u207B\u00B2, aimed from the piston pin A toward the crank pin B.',
            'Now the tangential side: the rod\u2019s tangential piece exists (the rod\u2019s spin rate changes), but it is an UNKNOWN the polygon prices \u2014 it is not a seed.',
            'Check the crank side: the crank turns uniformly, so the crank pin\u2019s acceleration is purely radial (a_B = 20 EXACT) \u2014 no tangential seed comes from there either.',
            'Hence the seed ledger: one radial seed on the rod (1.3114754), one radial seed on the crank (20), two unknown sweeps to close.',
          ], answer: 'a\u00B2_A/B = 1.3114754 m s\u207B\u00B2 aimed A\u2192B; the uniform crank gives no tangential seed, so the rod sweep is the polygon\u2019s unknown.' },
        { q: 'State the four moves of the acceleration-polygon pipeline in order, and name the one quantity each move contributes.',
          solution: [
            'Split the pipeline into seed, radials, sweeps, closure.',
            'Take move one: lay the SEED \u2014 the one fully-known acceleration (the crank pin\u2019s radial read) from the pole.',
            'Now move two: add every RADIAL piece, each parallel to its own link, each sized from the velocity field.',
            'So move three: draw the SWEEP lines \u2014 perpendicular to each link at its radial\u2019s end \u2014 contributing the unknown directions.',
            'Hence move four: CLOSE on the known path direction of the final point; the crossings size the sweeps and the polygon is solved.',
          ], answer: 'Seed (known a), radials (sized from v\u00B2/length), sweeps (unknown directions), closure (sizes the sweeps).' },
      ] },
      { level: 'L3', questions: [
        { q: 'Run the four-bar\u2019s full 2\u00D72 close at \u03B8 = 60\u00B0: state the two tangential sweeps, both angular accelerations, and the rocker pin\u2019s total acceleration.',
          solution: [
            'Split the equation: a_C = a_B + a_C/B = a_C/D, with only the two sweeps unknown.',
            'Take the knowns: a_B = 9.4748202 aimed B\u2192A; radials 1.7723256 (C\u2192B) and 2.2325311 (C\u2192D).',
            'Solve the two perpendicularity conditions simultaneously: the coupler sweep prices 6.3056089 m s\u207B\u00B2 and the rocker sweep 9.1269719 m s\u207B\u00B2.',
            'Now divide by lengths: \u03B13 = 6.3056089/0.120 = 52.5467408 rad s\u207B\u00B2 and \u03B14 = 9.1269719/0.100 = 91.2697195 rad s\u207B\u00B2.',
            'Close the total: |a_C| = 9.396053 m s\u207B\u00B2 (components \u22128.8634707, \u22123.1184451).',
            'Hence the field: two sweeps, two angular accelerations, one total \u2014 all engine-pinned.',
          ], answer: 'sweeps 6.3056089 / 9.1269719 m s\u207B\u00B2; \u03B13 52.5467408, \u03B14 91.2697195 rad s\u207B\u00B2; |a_C| 9.396053 m s\u207B\u00B2.' },
        { q: 'The engine polygon at \u03B8 = 60\u00B0 closes with the rod sweep 17.4504693 m s\u207B\u00B2 and piston acceleration 7.5022314 m s\u207B\u00B2. Extract \u03B1_rod, |a_A/B| and the rod midpoint\u2019s acceleration by the image law.', figures: [{ caption: 'The sense-check deck applied to the reads: the rocker\u2019s +4.3124639 means speeding up, the coupler\u2019s \u22122.9079666 means slowing \u2014 the dot product names what magnitudes hide.', svg: tomHS2() }], solution: [
            'Split the reads into spin, total-relative, and image pieces.',
            'Take the spin: \u03B1_rod = a\u1D57/l = 17.4504693/0.200 = 87.2523467 rad s\u207B\u00B2.',
            'Now the total relative: |a_A/B| = \u221A(1.3114754\u00B2 + 17.4504693\u00B2) = 17.4996814 m s\u207B\u00B2.',
            'So the image: the rod midpoint D divides b\u2032a\u2032 at 0.5, so a_D = \u00BD(a_B + a_A) as vectors.',
            'Check the components: (\u22128.7511157, \u22128.660254) gives |a_D| = 12.3118652 m s\u207B\u00B2.',
            'Hence the three reads: 87.2523467 rad s\u207B\u00B2, 17.4996814 m s\u207B\u00B2, 12.3118652 m s\u207B\u00B2 \u2014 the last one waiting for lesson 3.4\u2019s inertia force.',
          ], answer: '\u03B1_rod 87.2523467 rad s\u207B\u00B2; |a_A/B| 17.4996814 m s\u207B\u00B2; |a_D| 12.3118652 m s\u207B\u00B2 by the 0.5 image.' },
              ] },
      { level: 'L4', questions: [
        { q: 'The four-bar\u2019s crank is sped from 120 to 240 rpm at the same pose. What happens to every radial, every tangential magnitude, and every \u03B1? Justify per piece.',
          solution: [
            'Split the field into its geometry-dependent and speed-dependent parts.',
            'Take the geometry: the pose \u03B8 = 60\u00B0 is unchanged, so the velocity FIELD doubles but the DIRECTIONS are identical.',
            'Now the radials: a\u00B2 = v\u00B2/length scales with v\u00B2 \u2014 four times (1.7723256 \u2192 7.0893024; 2.2325311 \u2192 8.9301244).',
            'So the seed: a_B = \u03C9\u00B2\u00B7AB also quadruples (9.4748202 \u2192 37.8992808).',
            'Now the sweeps: the polygon is a linear solve in the accelerations \u2014 quadrupling every seed and radial quadruples every sweep (6.3056089 \u2192 25.2224356; 9.1269719 \u2192 36.5078876) and every \u03B1 (52.5467408 \u2192 210.1869632; 91.2697195 \u2192 365.0788780).',
            'Hence the law: double the speed, quadruple the accelerations \u2014 the inertia prices of lesson 3.4 ride the SQUARE.',
          ], answer: 'Every radial and seed \u00D74, every sweep and \u03B1 \u00D74; directions unchanged \u2014 acceleration scales with speed squared.' },
        { q: 'A coupler point P sits one-third of the way from B to C. Read its acceleration off the image law and explain why the ratio claim is exact.',
          solution: [
            'Split the read into the image structure.',
            'Take the division law: the image point p\u2032 divides b\u2032a\u2032 in the SAME ratio P divides BC \u2014 here b\u2032p\u2032/b\u2032a\u2032 = 1/3.',
            'Now the vector form: a_P = a_B + (1/3)(a_C \u2212 a_B).',
            'Check with the numbers: a_B = (\u22124.7374101, \u22128.2058330), a_C = (\u22128.8634707, \u22123.1184451); the difference is (\u22124.1260606, +5.0873879).',
            'So a_P = (\u22124.7374101 \u2212 1.3753535, \u22128.2058330 + 1.6957960) = (\u22126.1127636, \u22126.5100370), |a_P| = 8.9382 m s\u207B\u00B2 to four decimals.',
            'Hence the exactness: relative acceleration is an affine function of position on a rigid link \u2014 the image ratio is a theorem, not an approximation.',
          ], answer: 'a_P = a_B + (1/3)(a_C \u2212 a_B) = (\u22126.1127636, \u22126.5100370), |a_P| \u2248 8.9382 m s\u207B\u00B2; the ratio is exact by rigidity.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Two students price the same coupler\u2019s radial: student A uses v\u00B2/length from a hand-drawn velocity polygon read as 0.46 m s\u207B\u00B9; student B uses \u03C9\u00B2\u00B7length from a tachometer \u03C9 = 3.8430951. Their numbers disagree by 0.004 m s\u207B\u00B2. Diagnose.',
          solution: [
            'Split the discrepancy into formula error versus input error.',
            'Take the formulas: both roads are exact identities \u2014 v\u00B2/length and \u03C9\u00B2\u00B7length cannot disagree if the inputs agree.',
            'So the inputs: student A read v_CB = 0.46 off a drawing (true 0.4611714); the read error is 0.0011714.',
            'Now propagate: a\u00B2 = v\u00B2/length, so the acceleration error is 2\u00B7v\u00B7\u03B4v/length = 2 \u00D7 0.4611714 \u00D7 0.0011714/0.120 = 0.0090 \u2014 the same order as the observed 0.004.',
            'Check student B: \u03C9 from a tachometer carries no drawing error, so B\u2019s 1.7723256 is the truth.',
            'Hence the diagnosis: a drawing-read error, amplified by the SQUARE in the radial formula \u2014 measure velocities carefully or price radials from \u03C9 when you can.',
          ], answer: 'The v-road\u2019s small read error (0.0011714) squares into a 0.009-sized acceleration error; trust the \u03C9 road or draw more carefully.' },
              ] },
      { level: 'L6', questions: [
        { q: 'DESIGN: a flywheel press drives the carried engine geometry but must keep the piston\u2019s acceleration at \u03B8 = 60\u00B0 under 12 m s\u207B\u00B2. The drive speed is adjustable in integer steps of 5 rad s\u207B\u00B9 about the current 20. Find the largest allowed \u03C9, the piston acceleration there, and the margin.',
          solution: [
            'Split the design into the scaling law and the integer search.',
            'Take the law: at a fixed pose every acceleration scales with \u03C9\u00B2, so |a_A|(\u03C9) = 7.5022314 \u00D7 (\u03C9/20)\u00B2.',
            'Now test upward: \u03C9 = 25 gives 7.5022314 \u00D7 (25/20)\u00B2 = 11.7222366 \u2014 under 12.',
            'So test one more step: \u03C9 = 30 gives 7.5022314 \u00D7 2.25 = 16.8800207 \u2014 over 12, rejected.',
            'Check the margin at the winner: 12 \u2212 11.7222366 = 0.2777634 m s\u207B\u00B2 (2.3 percent headroom).',
            'Hence the design: \u03C9 = 25 rad s\u207B\u00B9, piston acceleration 11.7222366 m s\u207B\u00B2, margin 0.2777634 \u2014 and the rod sweep and \u03B1_rod have quadrupled-and-a-half accordingly (27.257\u2026 class reads, all scaling exactly).',
          ], answer: '\u03C9 = 25 rad s\u207B\u00B9; |a_A| = 11.7222366 m s\u207B\u00B2; margin 0.2777634 m s\u207B\u00B2 \u2014 the \u03C9 = 30 step breaches at 16.8800207.' },
      ] },
    ] },
  ],
}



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



// seat 3.3 (tom303), ENG RUN 43 — theory-of-machines ch.3 'Acceleration
// Analysis', the whole-chapter close. Orchestrator direct-write on the
// banked spec (spec-tom303.md) after the wave died empty again (2
// whole-seat + 2 fast-tier staged launches, all empty — the RUN 41/42
// degraded-gateway law held a third cycle). Every number rides
// scripts/pin_check_tm3.py 119/119 ALL GREEN at engine truth exactly
// (the C4 Klein ledger: OM 48.8454297, CM 25.607376, CQ 3.2786885,
// QN 43.6261734, NO 18.7555784, CN 43.7492034, OD1 47.7389105,
// OD2 30.7796631), SOURCE_LOG key eng-tm-ch03-ground. Helper family
// tomJ (c303, f303). STUDY-NEVER-REPRODUCE absolute: the registers are
// OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomJ — palette c303, font f303 (seat 3.3 only)
// ------------------------------------------------------------------
const c303 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f303 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomJSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomJTxt = (x: number, y: number, s: string, size = 13, color = c303.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomJLine = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomJRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomJCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomJDot = (x: number, y: number, color = c303.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomJPoly = (pts: [number, number][], color = c303.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomJArrow = (x1: number, y1: number, x2: number, y2: number, color = c303.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomJLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomJBadge = (cx: number, cy: number, label: string): string =>
  tomJCirc(cx, cy, 11, c303.panel, c303.ink, 1.5) + tomJTxt(cx, cy + 3.5, label, 10.5, c303.ink, 'middle', '700')
const tomJPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c303.panel}" stroke="${c303.ink}" stroke-width="1.5"/>` + tomJTxt(cx, y + size + 4, s, size, c303.ink, 'middle', '700')
}
const tomJHalo = (x: number, y: number, s: string, size = 13, color = c303.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f303}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// the engine register at theta = 60 deg (mm) — the Klein construction's
// home geometry; every coordinate is pin_check_tm3.py truth:
// O (0, 0) crank centre on the stroke line; C (25, 43.3012702) crank pin;
// P (220.2562419, 0) piston; M (0, 48.8454297) = vertical through O meets
// PC produced; K (33.6994498, 67.3856485), L (22.7023942, 17.7971781) the
// two-circle intersections; N (18.7555784, 0) on the stroke line;
// Q (28.200922, 42.5914133) on the rod; D the rod midpoint
// (122.6281210, 21.6506351); D1 (12.5, 46.0733500) on CM;
// D2 (21.8777892, 21.6506351) on CN.
// ------------------------------------------------------------------

const tomJF1 = (): string => {
  // body figure 1 — the velocity triangle OCM folded onto the configuration
  // (scale 3.0 px per mm; canvas y = 300 - 3.0 * y_mm)
  const s = 3.0
  const px = (x: number): number => 70 + s * x
  const py = (y: number): number => 300 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const P: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THE VELOCITY TRIANGLE OCM \u2014 FOLDED ONTO THE MACHINE ITSELF', 11.5, c303.ink))
  // the filled triangle first, lines on top
  g.push(tomJPoly([O, C, M, O], c303.teal, 0, c303.panel))
  // the stroke line beyond both ends + the piston
  g.push(tomJLine(px(-14), py(0), px(242), py(0), c303.sep, 1.6, '7 5'))
  g.push(tomJRect(P[0] - 7, P[1] - 13, 14, 26, c303.white, c303.ink, 1.8, 3))
  g.push(tomJLine(P[0] - 7, P[1] + 26, P[0] + 7, P[1] + 26, c303.mid, 2.2))
  g.push(tomJLine(P[0] - 5, P[1] + 31, P[0] + 5, P[1] + 31, c303.mid, 1.6))
  // crank, rod, the produced rod to M, the vertical OM
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.teal, 3.2))
  g.push(tomJLine(C[0], C[1], P[0], P[1], c303.ink, 2.8))
  g.push(tomJLine(C[0], C[1], M[0], M[1], c303.amber, 2.6, '6 4'))
  g.push(tomJLine(O[0], O[1], M[0], M[1], c303.orange, 3))
  // right-angle mark where OM meets the stroke line at O
  g.push(tomJPoly([[O[0] + 9, O[1]], [O[0] + 9, O[1] - 9], [O[0], O[1] - 9]], c303.mid, 1.4))
  // vertices
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.red, 4.5))
  g.push(tomJDot(M[0], M[1], c303.amber, 4.5))
  g.push(tomJTxt(O[0] - 16, O[1] + 4, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 18, C[1] - 8, 'C', 11.5, c303.ink, 'end'))
  g.push(tomJTxt(P[0] + 20, P[1] + 4, 'P', 11.5, c303.ink))
  g.push(tomJHalo(M[0] + 18, M[1] - 6, 'M', 11.5, c303.ink, 'start'))
  // the three length read-outs
  g.push(tomJHalo((O[0] + M[0]) / 2 - 12, (O[1] + M[1]) / 2, 'OM', 11, c303.orange, 'end'))
  g.push(tomJHalo((O[0] + M[0]) / 2 + 12, (O[1] + M[1]) / 2 + 10, '48.8454297 mm', 10, c303.mid, 'start'))
  g.push(tomJHalo((C[0] + M[0]) / 2 + 30, (C[1] + M[1]) / 2, 'CM 25.607376 mm', 10, c303.amber, 'start'))
  g.push(tomJHalo((O[0] + C[0]) / 2 - 4, (O[1] + C[1]) / 2 + 18, 'OC 50 mm', 10, c303.teal))
  g.push(tomJTxt(96, 330, 'the stroke line OP \u2014 the piston slides on it', 10, c303.mid, 'start'))
  g.push(tomJPill(400, 368, 'one ratio, \u03C9 = 20 rad s\u207B\u00B9: v_P = \u03C9\u00B7OM = 0.9769086, v_PC = \u03C9\u00B7CM = 0.5121475 m s\u207B\u00B9', 11.5))
  return tomJSvg(800, 396, 'The velocity triangle OCM folded onto the engine configuration at theta 60 degrees: the crank O C of 50 millimetres, the rod C P produced beyond C to M, the vertical O M perpendicular to the stroke line through O of 48.8454297 millimetres and the segment C M of 25.607376 millimetres. The triangle OCM is the velocity diagram revolved ninety degrees, so the piston velocity is omega times O M, 0.9769086 metres per second, and the rod relative velocity is omega times C M, 0.5121475 metres per second.', g)
}

const tomJF2 = (): string => {
  // body figure 2 — the two-circle construction on the machine to scale
  // (scale 2.0 px per mm; canvas y = 290 - 2.0 * y_mm; circle 2 radius
  // 100 mm dominates the frame, exactly as the real construction demands)
  const s = 2.0
  const px = (x: number): number => 200 + s * x
  const py = (y: number): number => 290 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const P: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const K: [number, number] = [px(33.6994498), py(67.3856485)]
  const L: [number, number] = [px(22.7023942), py(17.7971781)]
  const N: [number, number] = [px(18.7555784), py(0)]
  const Q: [number, number] = [px(28.200922), py(42.5914133)]
  const Cc: [number, number] = [px(122.628121), py(21.6506351)]
  const g: string[] = []
  g.push(tomJTxt(430, 22, 'THE TWO-CIRCLE HEART OF KLEIN\u2019S CONSTRUCTION \u2014 TO SCALE', 11.5, c303.ink))
  // the configuration underneath
  g.push(tomJLine(px(-10), py(0), px(238), py(0), c303.sep, 1.5, '7 5'))
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.teal, 2.6))
  g.push(tomJLine(C[0], C[1], P[0], P[1], c303.ink, 2.4))
  g.push(tomJLine(C[0], C[1], M[0], M[1], c303.amber, 2.2, '5 4'))
  // circle 1: centre C, radius CM (the velocity-image circle)
  g.push(tomJCirc(C[0], C[1], 25.607376 * s, 'none', c303.teal, 1.8))
  // circle 2: PC as diameter
  g.push(tomJCirc(Cc[0], Cc[1], 100 * s, 'none', c303.orange, 1.8, '7 4'))
  // the chord KL produced, through Q, down to N and past
  g.push(tomJLine(px(35.349), py(74.824), px(17.204), py(-6.997), c303.red, 2.6))
  // the quadrilateral sides CQ and NO as accents
  g.push(tomJLine(C[0], C[1], Q[0], Q[1], c303.orange, 3.4))
  g.push(tomJLine(N[0], N[1], O[0], O[1], c303.green, 3.4))
  // points
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.red, 4.5))
  g.push(tomJDot(M[0], M[1], c303.amber, 3.5))
  g.push(tomJDot(K[0], K[1], c303.red, 4.5))
  g.push(tomJDot(L[0], L[1], c303.red, 4.5))
  g.push(tomJDot(N[0], N[1], c303.green, 4.5))
  g.push(tomJDot(Q[0], Q[1], c303.orange, 4))
  g.push(tomJDot(Cc[0], Cc[1], c303.sep, 3))
  // labels (halo wherever a label crosses a line)
  g.push(tomJTxt(O[0] - 15, O[1] + 14, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 22, C[1] + 4, 'C', 11.5, c303.ink, 'end'))
  g.push(tomJTxt(P[0] + 16, P[1] + 14, 'P', 11.5, c303.ink))
  g.push(tomJHalo(M[0] - 6, M[1] - 8, 'M', 11, c303.amber, 'end'))
  g.push(tomJHalo(K[0] + 12, K[1] - 6, 'K', 11.5, c303.red, 'start'))
  g.push(tomJHalo(L[0] + 13, L[1] - 4, 'L', 11.5, c303.red, 'start'))
  g.push(tomJHalo(N[0] - 4, N[1] + 18, 'N', 11.5, c303.green))
  g.push(tomJHalo(Q[0] - 11, Q[1] - 8, 'Q', 11, c303.orange, 'end'))
  g.push(tomJHalo(Cc[0], Cc[1] + 16, 'midpoint of CP', 10.5, c303.mid))
  // the radius keys
  g.push(tomJHalo(px(2), py(96), 'circle 1: centre C, radius CM 25.607376 mm', 10.5, c303.teal, 'start'))
  g.push(tomJHalo(px(60), py(-64), 'circle 2: CP as diameter (radius 100 mm)', 10.5, c303.orange, 'start'))
  g.push(tomJTxt(52, 470, 'the chord KL produced crosses the stroke line at N and the rod at Q \u2014 CQ 3.2786885 mm, drawn to scale', 10, c303.mid, 'start'))
  g.push(tomJPill(430, 498, 'K and L are where the two circles cut; the chord through them carries the whole acceleration read', 11.5))
  return tomJSvg(800, 524, 'The two-circle Klein construction drawn to scale on the engine at theta 60 degrees: circle one centred at the crank pin C with radius C M of 25.607376 millimetres and circle two having the 200 millimetre rod C P as diameter. The circles intersect at K and L; the chord K L produced crosses the stroke line at N, 18.7555784 millimetres from O, and cuts the rod line at Q, 3.2786885 millimetres from C. The quadrilateral C Q N O is the acceleration diagram folded onto the machine with similarity ratio omega squared.', g)
}

const tomJF3 = (): string => {
  // body figure 3 — the acceleration quadrilateral CQNO lifted off the
  // machine and redrawn at READING scale (6.2 px per mm) so the tiny CQ
  // side becomes legible; the shape is the machine-coordinate truth,
  // only the scale differs (stated on the figure)
  const s = 6.2
  const px = (x: number): number => 130 + s * x
  const py = (y: number): number => 330 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const N: [number, number] = [px(18.7555784), py(0)]
  const Q: [number, number] = [px(28.200922), py(42.5914133)]
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THE ACCELERATION QUADRILATERAL CQNO \u2014 REDRAWN AT READING SCALE', 11.5, c303.ink))
  // the quadrilateral: O -> C (seed), C -> Q (rod radial), Q -> N (rod
  // tangential), N -> O (the stroke read)
  g.push(tomJPoly([O, C, Q, N, O], c303.sep, 1.2, c303.panel))
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.teal, 3.4))
  g.push(tomJLine(C[0], C[1], Q[0], Q[1], c303.orange, 3.4))
  g.push(tomJLine(Q[0], Q[1], N[0], N[1], c303.red, 3.4))
  g.push(tomJLine(N[0], N[1], O[0], O[1], c303.green, 3.4))
  // the diagonal CN (the rod's total relative acceleration)
  g.push(tomJLine(C[0], C[1], N[0], N[1], c303.ink, 2.2, '5 4'))
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.red, 4.5))
  g.push(tomJDot(N[0], N[1], c303.green, 4.5))
  g.push(tomJDot(Q[0], Q[1], c303.orange, 4.5))
  g.push(tomJTxt(O[0] - 16, O[1] + 6, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 18, C[1] + 16, 'C', 11.5, c303.ink, 'end'))
  g.push(tomJHalo(Q[0] + 16, Q[1] + 16, 'Q', 11.5, c303.ink, 'start'))
  g.push(tomJHalo(N[0] + 2, N[1] + 20, 'N', 11.5, c303.ink))
  // side read-outs (halo, clear of the geometry)
  g.push(tomJHalo(px(8), py(24), 'OC 50 mm', 10.5, c303.teal, 'end'))
  g.push(tomJHalo(px(26.2), py(47.5), 'CQ 3.2786885 mm', 10, c303.orange, 'start'))
  g.push(tomJHalo(px(26), py(20), 'QN 43.6261734 mm', 10.5, c303.red, 'start'))
  g.push(tomJHalo((N[0] + O[0]) / 2, py(2), 'NO 18.7555784 mm', 10.5, c303.green))
  g.push(tomJHalo(px(13), py(30), 'CN 43.7492034 mm', 10, c303.ink, 'end'))
  g.push(tomJTxt(470, 66, 'the shape is the machine-coordinate quadrilateral C Q N O', 10, c303.mid, 'start'))
  g.push(tomJTxt(470, 82, 'redrawn at 6.2 px per mm so CQ \u2014 just 3.2786885 mm on', 10, c303.mid, 'start'))
  g.push(tomJTxt(470, 98, 'the engine \u2014 reads clearly; the geometry is unchanged', 10, c303.mid, 'start'))
  g.push(tomJTxt(470, 130, 'side roles:', 10.5, c303.tealInk, 'start', '700'))
  g.push(tomJLine(470, 146, 500, 146, c303.teal, 3))
  g.push(tomJTxt(508, 150, 'OC \u00D7 \u03C9\u00B2 = the crank-pin seed a\u02B3_CO', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 166, 500, 166, c303.orange, 3))
  g.push(tomJTxt(508, 170, 'CQ \u00D7 \u03C9\u00B2 = the rod\u2019s radial a\u02B3_PC (\u2225 rod)', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 186, 500, 186, c303.red, 3))
  g.push(tomJTxt(508, 190, 'QN \u00D7 \u03C9\u00B2 = the rod\u2019s tangential a\u1D57_PC (\u27C2 rod)', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 206, 500, 206, c303.green, 3))
  g.push(tomJTxt(508, 210, 'NO \u00D7 \u03C9\u00B2 = the piston\u2019s a_P (along the stroke)', 10, c303.ink, 'start'))
  g.push(tomJLine(470, 226, 500, 226, c303.ink, 2.2, '5 4'))
  g.push(tomJTxt(508, 230, 'CN \u00D7 \u03C9\u00B2 = the rod\u2019s total a_PC', 10, c303.ink, 'start'))
  g.push(tomJPill(400, 384, 'the similarity ratio is \u03C9\u00B2 = 400 s\u207B\u00B2 \u2014 every side is one \u00D7400 from a length to an acceleration', 11.5))
  return tomJSvg(800, 420, 'The Klein acceleration quadrilateral C Q N O lifted off the engine and redrawn at reading scale: the teal crank side O C of 50 millimetres, the tiny orange rod-radial side C Q of 3.2786885 millimetres, the long red rod-tangential side Q N of 43.6261734 millimetres, the green piston side N O of 18.7555784 millimetres, and the dashed diagonal C N of 43.7492034 millimetres. Multiplying each side by omega squared, 400 per second squared, gives the corresponding acceleration component.', g)
}

const tomJF4 = (): string => {
  // body figure 4 — the omega-squared scaling strip: five rows, each
  // carrying a Klein length to its acceleration read through x400
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THE \u03C9\u00B2 LEDGER \u2014 FIVE LENGTHS, FIVE ACCELERATION READS', 11.5, c303.ink))
  const row = (y: number, n: string, name: string, len: string, res: string, color: string): void => {
    g.push(tomJRect(24, y, 752, 44, c303.white, c303.sep, 1.4, 8))
    g.push(tomJBadge(52, y + 22, n))
    g.push(tomJTxt(78, y + 26.5, name, 11, color, 'start', '700'))
    g.push(tomJTxt(300, y + 26.5, len, 11.5, c303.ink, 'start'))
    g.push(tomJArrow(452, y + 22, 520, y + 22, c303.mid, 2.4))
    g.push(tomJTxt(486, y + 12, '\u00D7 400', 10, c303.mid))
    g.push(tomJTxt(536, y + 26.5, res, 11.5, color, 'start', '700'))
  }
  row(38, '1', 'OC \u2014 the crank itself (the seed)', '50 mm', '20 m s\u207B\u00B2 EXACT', c303.teal)
  row(88, '2', 'CQ \u2014 the rod\u2019s radial arm', '3.2786885 mm', '1.3114754 m s\u207B\u00B2', c303.orange)
  row(138, '3', 'QN \u2014 the rod\u2019s tangential arm', '43.6261734 mm', '17.4504694 m s\u207B\u00B2', c303.red)
  row(188, '4', 'NO \u2014 the piston\u2019s arm', '18.7555784 mm', '7.5022314 m s\u207B\u00B2', c303.green)
  row(238, '5', 'CN \u2014 the rod\u2019s total relative arm', '43.7492034 mm', '17.4996814 m s\u207B\u00B2', c303.ink)
  g.push(tomJTxt(24, 308, 'the velocity ledger runs on the same pattern one derivative lower: v = \u03C9 \u00D7 length with \u03C9 = 20 rad s\u207B\u00B9', 10.5, c303.mid, 'start'))
  g.push(tomJTxt(24, 326, '(OM 48.8454297 mm \u2192 v_P 0.9769086 m s\u207B\u00B9; CM 25.607376 mm \u2192 v_PC 0.5121475 m s\u207B\u00B9)', 10.5, c303.mid, 'start'))
  g.push(tomJPill(400, 356, 'no polygon, no scale bookkeeping \u2014 one multiplication per read, straight off the drawing', 11.5))
  return tomJSvg(800, 384, 'The omega-squared scaling ledger of the Klein construction as five rows: O C of 50 millimetres times 400 gives the crank-pin seed of exactly 20 metres per second squared; C Q of 3.2786885 millimetres gives 1.3114754; Q N of 43.6261734 gives 17.4504694; N O of 18.7555784 gives the piston acceleration 7.5022314; C N of 43.7492034 gives the rod total 17.4996814 metres per second squared.', g)
}

const tomJF5 = (): string => {
  // body figure 5 — any point D on the rod: the image machinery read
  // DIRECTLY on the configuration (scale 3.0 px per mm; D the rod
  // midpoint, D1 the velocity-image foot on CM, D2 the acceleration-image
  // foot on CN with DD2 parallel to the stroke line)
  const s = 3.0
  const px = (x: number): number => 70 + s * x
  const py = (y: number): number => 300 - s * y
  const O: [number, number] = [px(0), py(0)]
  const C: [number, number] = [px(25), py(43.3012702)]
  const P: [number, number] = [px(220.2562419), py(0)]
  const M: [number, number] = [px(0), py(48.8454297)]
  const D: [number, number] = [px(122.628121), py(21.6506351)]
  const D1: [number, number] = [px(12.5), py(46.07335)]
  const D2: [number, number] = [px(21.8777892), py(21.6506351)]
  const N: [number, number] = [px(18.7555784), py(0)]
  const Q: [number, number] = [px(28.200922), py(42.5914133)]
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'ANY POINT ON THE ROD \u2014 THE IMAGE MACHINERY, ON THE MACHINE', 11.5, c303.ink))
  // the configuration, lightened
  g.push(tomJLine(px(-12), py(0), px(240), py(0), c303.sep, 1.5, '7 5'))
  g.push(tomJLine(O[0], O[1], C[0], C[1], c303.sep, 2.4))
  g.push(tomJLine(C[0], C[1], P[0], P[1], c303.sep, 2.2))
  g.push(tomJLine(C[0], C[1], M[0], M[1], c303.sep, 1.8, '5 4'))
  // the quadrilateral skeleton CN light too
  g.push(tomJLine(C[0], C[1], N[0], N[1], c303.sep, 1.8, '4 4'))
  // the image feet and their reads
  g.push(tomJLine(O[0], O[1], D1[0], D1[1], c303.teal, 3))
  g.push(tomJArrow(O[0], O[1], D1[0], D1[1], c303.teal, 3))
  g.push(tomJLine(O[0], O[1], D2[0], D2[1], c303.orange, 3))
  g.push(tomJArrow(O[0], O[1], D2[0], D2[1], c303.orange, 3))
  // DD2 parallel to the stroke (horizontal by construction)
  g.push(tomJLine(D[0], D[1], D2[0], D2[1], c303.amber, 2.4, '5 3'))
  // the rod division mark CD/CP = 0.5
  g.push(tomJDot(D[0], D[1], c303.red, 4.5))
  // points
  g.push(tomJDot(O[0], O[1], c303.ink, 4.5))
  g.push(tomJDot(C[0], C[1], c303.ink, 3.5))
  g.push(tomJDot(M[0], M[1], c303.ink, 3.5))
  g.push(tomJDot(N[0], N[1], c303.ink, 3.5))
  g.push(tomJDot(Q[0], Q[1], c303.ink, 3))
  g.push(tomJDot(D1[0], D1[1], c303.teal, 4))
  g.push(tomJDot(D2[0], D2[1], c303.orange, 4))
  // labels
  g.push(tomJTxt(O[0] - 16, O[1] + 4, 'O', 11.5, c303.ink))
  g.push(tomJHalo(C[0] - 18, C[1] + 16, 'C', 11, c303.mid, 'end'))
  g.push(tomJTxt(P[0] + 20, P[1] + 4, 'P', 11, c303.mid))
  g.push(tomJHalo(M[0], M[1] - 12, 'M', 11, c303.mid, 'middle'))
  g.push(tomJHalo(D[0] + 4, D[1] - 12, 'D (midpoint of CP)', 10, c303.red, 'start'))
  g.push(tomJHalo(D1[0] + 14, D1[1] - 8, 'D\u2081 on CM', 10, c303.teal, 'start'))
  g.push(tomJHalo(D2[0] + 6, D2[1] + 18, 'D\u2082 on CN', 10, c303.orange, 'start'))
  g.push(tomJHalo(N[0] + 4, N[1] + 16, 'N', 10, c303.mid))
  g.push(tomJHalo(Q[0] - 10, Q[1] - 6, 'Q', 10, c303.mid, 'end'))
  // the two reads
  g.push(tomJHalo(288, 118, 'OD\u2081 47.7389105 mm \u2192 v_D = \u03C9 \u00B7 OD\u2081 = 0.9547782 m s\u207B\u00B9', 10.5, c303.teal, 'start'))
  g.push(tomJHalo(240, 262, 'OD\u2082 30.7796631 mm \u2192 a_D = \u03C9\u00B2 \u00B7 OD\u2082 = 12.3118652 m s\u207B\u00B2', 10.5, c303.orange, 'start'))
  g.push(tomJHalo(460, 246, 'DD\u2082 \u2225 stroke line', 10, c303.amber, 'start'))
  g.push(tomJPill(400, 336, 'divide CM at D\u2081 in the rod ratio; run DD\u2082 \u2225 the stroke to CN \u2014 the image reads land on the machine', 11.5))
  return tomJSvg(800, 364, 'The Klein image machinery for any point D on the rod, drawn on the engine configuration: D is the rod midpoint, D one on C M divides it in the same half ratio and O D one of 47.7389105 millimetres gives the velocity of D as 0.9547782 metres per second; D D two runs parallel to the stroke line to meet C N at D two, and O D two of 30.7796631 millimetres gives the acceleration of D as 12.3118652 metres per second squared.', g)
}

const tomJF6 = (): string => {
  // body figure 6 — the three-roads strip: polygon, Klein, exact law all
  // landing on the same piston acceleration (a layout figure; no machine
  // geometry drawn)
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'THREE ROADS, ONE ANSWER \u2014 a_P AT THE ENGINE POSE \u03B8 = 60\u00B0', 11.5, c303.ink))
  const road = (x: number, n: string, title: string, lines: string[], color: string): void => {
    g.push(tomJRect(x, 44, 236, 148, c303.white, c303.sep, 1.5, 8))
    g.push(tomJBadge(x + 26, 68, n))
    g.push(tomJTxt(x + 118, 72, title, 10.5, color, 'middle', '700'))
    let yy = 100
    for (const ln of lines) {
      g.push(tomJTxt(x + 118, yy, ln, 10, c303.tealInk))
      yy += 22
    }
  }
  road(14, '1', 'THE POLYGON (seat 3.1)', [
    'seed a\u02B3_CO = 20 EXACT,',
    'rod radial 1.3114754,',
    'sweep 17.4504693 closes',
    'the polygon on \u22127.5022314',
  ], c303.teal)
  road(282, '2', 'KLEIN (this lesson)', [
    'the chord lands at N;',
    'NO = 18.7555784 mm;',
    '\u03C9\u00B2 = 400 s\u207B\u00B2;',
    '400 \u00D7 0.0187555784',
  ], c303.orange)
  road(550, '3', 'THE EXACT LAW', [
    'the differentiated',
    'slider-crank law, no',
    'rounding anywhere \u2014',
    'the engine\u2019s own truth',
  ], c303.green)
  // converging arrows to the shared verdict
  g.push(tomJArrow(132, 200, 340, 250, c303.teal, 2.6))
  g.push(tomJArrow(400, 200, 400, 250, c303.orange, 2.6))
  g.push(tomJArrow(668, 200, 460, 250, c303.green, 2.6))
  g.push(tomJPill(400, 278, 'a_P = 7.5022314 m s\u207B\u00B2 \u2014 three independent roads, one number', 12))
  g.push(tomJTxt(400, 322, 'the polygon and Klein roads share no intermediate step \u2014 the agreement is the machine', 10, c303.mid))
  g.push(tomJTxt(400, 340, 'telling the truth about itself, not a derivation agreeing with its own echo', 10, c303.mid))
  return tomJSvg(800, 362, 'Three independent roads to the piston acceleration at theta 60 degrees: the seat 3.1 acceleration polygon closing on 7.5022314 metres per second squared, the Klein chord read N O of 18.7555784 millimetres times omega squared 400 giving 7.5022314, and the exact differentiated slider-crank law. Three arrows converge on one verdict pill: a P equals 7.5022314 metres per second squared.', g)
}

// ------------------------------------------------------------------
// solution figures tomJS1..tomJS2
// ------------------------------------------------------------------
const tomJS1 = (): string => {
  // solution figure (a) — the five-move construction recipe as an ordered
  // diagram strip (each cell carries a mini sketch of its move)
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'KLEIN\u2019S CONSTRUCTION \u2014 THE FIVE-MOVE RECIPE', 11.5, c303.ink))
  const cell = (x: number, n: string, title: string, art: string[], note: string): void => {
    g.push(tomJRect(x, 34, 144, 210, c303.white, c303.sep, 1.5, 8))
    g.push(tomJBadge(x + 20, 56, n))
    g.push(tomJTxt(x + 38, 60, title, 9, c303.tealInk, 'start', '700'))
    g.push(...art)
    g.push(tomJTxt(x + 72, 226, note, 8.8, c303.mid))
  }
  // cell 1: the configuration to scale
  cell(14, '1', 'CONFIGURATION', [
    tomJLine(26, 170, 142, 170, c303.sep, 1.4, '4 3'),
    tomJLine(36, 170, 62, 141, c303.teal, 2.2),
    tomJLine(62, 141, 134, 170, c303.ink, 2),
    tomJDot(36, 170, c303.ink, 3), tomJDot(62, 141, c303.red, 3), tomJDot(134, 170, c303.ink, 3),
    tomJTxt(32, 184, 'O', 9, c303.ink), tomJTxt(60, 132, 'C', 9, c303.ink), tomJTxt(136, 184, 'P', 9, c303.ink),
  ], 'draw O, C, P true to scale')
  // cell 2: raise OM, produce PC to M
  cell(170, '2', 'VELOCITY READ', [
    tomJLine(184, 170, 286, 170, c303.sep, 1.4, '4 3'),
    tomJLine(188, 170, 212, 142, c303.teal, 2),
    tomJLine(212, 142, 280, 170, c303.ink, 1.8),
    tomJLine(188, 170, 188, 118, c303.orange, 2.2),
    tomJLine(212, 142, 188, 118, c303.amber, 1.8, '4 3'),
    tomJDot(188, 118, c303.amber, 3),
    tomJTxt(198, 116, 'M', 9, c303.amber), tomJTxt(182, 184, 'O', 9, c303.ink),
  ], 'OM \u27C2 OP; PC produced meets it')
  // cell 3: circle centre C radius CM
  cell(326, '3', 'FIRST CIRCLE', [
    tomJDot(398, 150, c303.red, 3),
    tomJCirc(398, 150, 34, 'none', c303.teal, 1.8),
    tomJLine(398, 150, 428, 138, c303.teal, 1.6, '4 3'),
    tomJTxt(434, 132, 'r = CM', 8.8, c303.teal, 'start'),
    tomJTxt(398, 200, 'C', 9, c303.ink),
  ], 'centre C, radius CM')
  // cell 4: circle with PC as diameter -> K, L
  cell(482, '4', 'SECOND CIRCLE', [
    tomJDot(504, 168, c303.ink, 3), tomJDot(596, 168, c303.ink, 3),
    tomJLine(504, 168, 596, 168, c303.sep, 1.4),
    tomJCirc(550, 168, 44, 'none', c303.orange, 1.8, '6 4'),
    tomJDot(519, 137, c303.red, 2.6), tomJDot(581, 199, c303.red, 2.6),
    tomJTxt(519, 127, 'K', 10.5, c303.red), tomJTxt(588, 203, 'L', 10.5, c303.red),
  ], 'PC as diameter cuts it at K, L')
  // cell 5: chord KL produced -> N, Q
  cell(638, '5', 'ACCELERATION READ', [
    tomJLine(652, 176, 766, 176, c303.sep, 1.4, '4 3'),
    tomJLine(658, 108, 706, 216, c303.red, 2),
    tomJDot(676, 158, c303.orange, 2.6), tomJDot(692, 196, c303.green, 2.6),
    tomJDot(658, 176, c303.ink, 3),
    tomJTxt(700, 152, 'Q', 9, c303.orange), tomJTxt(706, 206, 'N', 9, c303.green), tomJTxt(650, 190, 'O', 9, c303.ink),
  ], 'KL produced \u2192 N on PO, Q on PC')
  g.push(tomJPill(400, 278, 'two circles, one chord \u2014 the whole acceleration diagram read on the machine at ratio \u03C9\u00B2', 11.5))
  return tomJSvg(800, 306, 'The five-move Klein construction recipe as an ordered strip: one, draw the configuration O C P to scale; two, raise the perpendicular O M to the stroke line and produce the rod to meet it at M for the velocity read; three, draw the circle centred at C with radius C M; four, draw the circle with the rod as diameter meeting the first at K and L; five, produce the chord K L to meet the stroke line at N and the rod at Q, then read every acceleration as its length times omega squared.', g)
}

const tomJS2 = (): string => {
  // solution figure (b) — the N-side sign deck: three panels, the verdict
  // read from which side of O the chord foot N occupies
  const g: string[] = []
  g.push(tomJTxt(400, 22, 'WHICH SIDE OF O DOES N SIT ON? \u2014 THE SIGN DECK', 11.5, c303.ink))
  const cell = (x: number, n: string, title: string, art: string[], verdict: string, vcolor: string): void => {
    g.push(tomJRect(x, 34, 246, 216, c303.white, c303.sep, 1.5, 8))
    g.push(tomJBadge(x + 24, 58, n))
    g.push(tomJTxt(x + 123, 62, title, 10.5, c303.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomJTxt(x + 123, 232, verdict, 10, vcolor, 'middle', '700'))
  }
  // panel 1: N left of O — piston speeding up toward O
  cell(14, '1', 'N ON THE ODC SIDE (\u03B8 = 60\u00B0)', [
    tomJLine(38, 160, 236, 160, c303.sep, 1.6, '5 4'),
    tomJDot(130, 160, c303.ink, 4),
    tomJDot(160, 160, c303.green, 4.5),
    tomJTxt(126, 150, 'O', 10, c303.ink),
    tomJHalo(166, 148, 'N', 10, c303.green, 'start'),
    tomJArrow(214, 160, 168, 160, c303.teal, 3),
    tomJHalo(216, 178, 'v, a both toward O', 9.5, c303.teal, 'end'),
    tomJTxt(137, 196, 'N sits 18.7555784 mm from O', 9.5, c303.mid),
  ], 'SPEEDS UP \u2014 a_P +7.5022314 with the motion', c303.teal)
  // panel 2: N on O — the top-speed pose
  cell(277, '2', 'N COINCIDES WITH O', [
    tomJLine(301, 160, 499, 160, c303.sep, 1.6, '5 4'),
    tomJDot(400, 160, c303.ink, 4.5),
    tomJHalo(400, 146, 'N = O', 10, c303.ink),
    tomJCirc(400, 160, 10, 'none', c303.green, 1.6, '3 3'),
    tomJTxt(400, 196, 'the exact pose: 76.7209779\u00B0', 9.5, c303.mid),
  ], 'TOP SPEED \u2014 a_P = 0 (velocity at its peak)', c303.green)
  // panel 3: N right of O — retarding
  cell(540, '3', 'N PAST O (\u03B8 beyond 76.72\u00B0)', [
    tomJLine(564, 160, 762, 160, c303.sep, 1.6, '5 4'),
    tomJDot(670, 160, c303.ink, 4),
    tomJDot(640, 160, c303.red, 4.5),
    tomJTxt(666, 150, 'O', 10, c303.ink),
    tomJHalo(634, 148, 'N', 10, c303.red, 'end'),
    tomJArrow(594, 160, 636, 160, c303.amber, 3),
    tomJHalo(592, 148, 'v toward O', 9.5, c303.amber, 'end'),
    tomJArrow(660, 178, 700, 178, c303.red, 3),
    tomJHalo(704, 182, 'a away from O', 9.5, c303.red, 'start'),
    tomJTxt(673, 216, 'the verdict flips as N crosses O', 9.5, c303.mid),
  ], 'the piston RETARDS (a_P opposes the motion)', c303.red)
  g.push(tomJTxt(400, 280, 'the approximate \u27C2 assumption seats the top speed at 77.0121239\u00B0 \u2014 0.2911461\u00B0 late; the exact chord knows better', 10, c303.mid))
  return tomJSvg(800, 302, 'The N-side sign deck of the Klein construction in three panels: when N sits on the inner-dead-centre side of O, as at theta 60 degrees where N is 18.7555784 millimetres from O, the piston speeds up with a P of plus 7.5022314 along the motion; when N coincides with O at the exact pose 76.7209779 degrees the piston runs at top speed with zero acceleration; and once N crosses past O the verdict flips and the piston retards. The perpendicular-crank assumption would seat the top speed at 77.0121239 degrees, late by 0.2911461 degrees.', g)
}

export const lessonTom303: Lesson = {
  id: 'tom-kleins-construction',
  number: '3.3',
  title: 'Klein\u2019s Construction',
  concepts: [
    'Klein\u2019s construction',
    'velocity triangle OCM',
    'acceleration quadrilateral CQNO',
    'circle-diameter construction',
    'configuration-diagram method',
    'Ritterhaus and Bennett cousins',
    'turning-moment arm',
  ],
  objectives: [
    'Explain why the velocity and acceleration diagrams of a slider-crank can be folded directly onto its configuration drawing, and state the two similarity ratios (\u03C9 for velocities, \u03C9\u00B2 for accelerations) that make the fold legal.',
    'Construct the velocity triangle OCM \u2014 raise the perpendicular to the stroke line through the crank centre, produce the rod to meet it, and read v_P = \u03C9\u00B7OM and v_PC = \u03C9\u00B7CM straight off the machine.',
    'Construct the two-circle acceleration heart \u2014 circle centre C radius CM and circle with PC as diameter \u2014 locate K and L, and produce the chord KL to seat N on the stroke line and Q on the rod.',
    'Read the full acceleration field from the quadrilateral CQNO: the crank-pin seed, the rod\u2019s radial and tangential components, the piston\u2019s acceleration and the rod\u2019s total relative acceleration, each as a length multiplied by \u03C9\u00B2.',
    'Locate the velocity and acceleration of ANY point on the rod by the image feet D\u2081 and D\u2082 without touching a polygon, and verify the reads against the image machinery of lesson 3.1.',
    'Read the accelerate-or-retard verdict from which side of O the chord foot N occupies, name the exact top-speed pose 76.7209779\u00B0, and state honestly where the perpendicular-crank assumption would mis-seat it.',
  ],
  prerequisites: ['tom-acceleration-polygons'],
  sources: ['khurmi-gupta-theory-of-machines-ch08-ch15', 'metu-ocw-me301-acceleration'],
  blocks: [
    { kind: 'heading', text: 'The Diagram That Lives on the Machine' },
    { kind: 'para', text: 'Lesson 3.1 earned the acceleration polygon the honest way: a separate diagram, drawn at its own scale, on its own paper, with a pole and a scale bookkeeping that turned every length into an acceleration through an announced factor. The method is general \u2014 it works for any planar mechanism \u2014 but for the ONE machine this book keeps returning to, the engine slider-crank with its single crank circle and single stroke line, Klein saw in 1932 something better: the velocity diagram and the acceleration diagram both fold DIRECTLY onto the configuration drawing itself. No separate polygon. No scale table beyond one \u03C9 for the velocity reads and one \u03C9\u00B2 for the acceleration reads. The machine is drawn once, true to scale, and the two lines and two circles laid on top of it carry the whole kinematic field. The construction is not a trick; it is a similarity argument \u2014 the polygon triangles are similar to figures the machine already contains \u2014 and once the similarity ratios are established, every read is a ruler length multiplied by one constant.' },
    { kind: 'para', text: 'The register this chapter carries does not change: the engine at \u03B8 = 60\u00B0, crank radius r = 50 mm, rod length l = 200 mm (so n = l/r = 4), crank speed \u03C9 = 20 rad s\u207B\u00B9 uniform. The crank pin sits at C = (25, 43.3012702) mm, the piston at P = (220.2562419, 0) mm on the stroke line through the crank centre O. Figure 1 shows the machine and the first folded diagram at once: the velocity triangle OCM drawn on the configuration, with OM the perpendicular to the stroke line at O and M the point where the rod, PRODUCED beyond the crank pin, cuts that perpendicular.' },
    { kind: 'figure', caption: 'Figure 1 \u2014 the velocity triangle OCM folded onto the engine configuration at \u03B8 = 60\u00B0: the crank OC 50 mm, the rod CP produced beyond C to M, OM \u27C2 OP with OM 48.8454297 mm and CM 25.607376 mm; the similarity ratio \u03C9 = 20 rad s\u207B\u00B9 turns both lengths into velocity reads.', svg: tomJF1() },
    { kind: 'heading', text: 'The Velocity Triangle OCM \u2014 Why the Fold Is Legal' },
    { kind: 'para', text: 'The claim needs one derivation and it is worth writing out, because the same argument returns one derivative higher for the acceleration quadrilateral. Every velocity in the slider-crank is perpendicular to its own link: the crank pin\u2019s velocity v_C is \u27C2 OC, the piston\u2019s velocity v_P is \u27C2 the stroke line (that is, ALONG the stroke line), and the rod\u2019s relative velocity v_PC is \u27C2 CP. The velocity triangle of lesson 3.1 therefore has its three sides perpendicular to the three links OC, OP and CP. Now rotate the whole triangle by exactly ninety degrees. Each side, rotated, becomes PARALLEL to its own link: the rotated v_C side lies along the crank, the rotated v_P side lies along the stroke, the rotated v_PC side lies along the rod. The rotated triangle can be placed ON the machine \u2014 and the placement is forced, not chosen: one vertex sits at O, the side along the crank runs from O to C, the side along the stroke runs from O toward the stroke direction, and the third vertex is wherever the rod line cuts it. That vertex is M. The similarity ratio between the rotated triangle and the true velocity triangle is the rotation\u2019s constant, \u03C9: v_C = \u03C9\u00B7OC (the crank pin\u2019s speed is literally \u03C9 times the crank length), v_P = \u03C9\u00B7OM, and v_PC = \u03C9\u00B7CM.' },
    { kind: 'para', text: 'The worked read on the register needs only the two lengths. The vertical through O meets PC produced at M = (0, 48.8454297), so OM = 48.8454297 mm and the piston speed is v_P = 20 \u00D7 0.0488454297 = 0.9769086 m s\u207B\u00B9. The segment CM measures 25.607376 mm, so the rod\u2019s relative speed is v_PC = 20 \u00D7 0.025607376 = 0.5121475 m s\u207B\u00B9. Both numbers are already familiar: 0.9769086 is machine-equal to chapter 1\u2019s analytic road and chapter 2\u2019s two graphical roads, and 0.5121475 is machine-equal to the polygon road of this very chapter. Klein\u2019s fold is the THIRD independent construction to land on the same piston speed, and it needed no polygon at all.' },
    { kind: 'callout', tone: 'insight', title: 'Three chapters, one piston speed', text: 'Chapter 1 differentiated the loop equation analytically and landed on 0.9769086 m s\u207B\u00B9. Chapter 2 drew the velocity polygon and image and landed on the same seven decimals. This lesson folds the velocity triangle onto the configuration and lands there again without a separate diagram. Three constructions with no shared intermediate steps converging on one number is the strongest honesty certificate a graphical method can carry \u2014 and it is the reason the folded constructions deserve trust when a polygon is impractical.' },
    { kind: 'heading', text: 'The Two-Circle Heart \u2014 Building the Quadrilateral CQNO' },
    { kind: 'para', text: 'The acceleration fold runs on the same similarity logic at one derivative higher, but the rotated acceleration polygon is not a triangle \u2014 it has four sides (the seed, the rod\u2019s radial, the rod\u2019s tangential, the stroke closure), and folding it onto the machine needs a figure with the same four sides. Klein\u2019s two circles build it. The construction, shown to scale in Figure 2: FIRST, draw the circle centred at the crank pin C with radius CM \u2014 the velocity-image circle of the rod\u2019s folded velocity triangle. SECOND, draw the circle having the rod CP itself as DIAMETER (its centre is the rod\u2019s midpoint, its radius 100 mm on this register). The two circles intersect at two points, K = (33.6994498, 67.3856485) and L = (22.7023942, 17.7971781). THIRD, join K and L with the chord and PRODUCE it: the chord line crosses the stroke line at N = (18.7555784, 0) and cuts the rod line at Q = (28.200922, 42.5914133). The quadrilateral CQNO \u2014 reading its sides along C\u2192Q, Q\u2192N, N\u2192O and the seed O\u2192C \u2014 is the acceleration diagram folded onto the machine.' },
    { kind: 'figure', caption: 'Figure 2 \u2014 the two-circle construction to scale: the circle centre C radius CM 25.607376 mm, the circle with PC (200 mm) as diameter, their intersections K (33.6994498, 67.3856485) and L (22.7023942, 17.7971781), and the chord KL produced crossing the stroke line at N and the rod at Q.', svg: tomJF2() },
    { kind: 'para', text: 'Why the chord lands where it lands is the derivation the construction owns. The circle with CP as diameter carries a silent fact of Thales\u2019 theorem: any point X on it sees CP under a right angle, so \u27C2 XCP and \u27C2 XPC hold simultaneously for every X on that circle. The circle centred at C with radius CM is the locus of points whose distance from C equals the rod\u2019s folded relative-velocity length. A point X on BOTH circles therefore satisfies two conditions at once \u2014 it sees the rod end-on-end at right angles AND it sits at the folded velocity radius from C. For each such X, the foot of the perpendicular from X to the rod, scaled by \u03C9\u00B2, reproduces exactly the split of the rod\u2019s relative acceleration into radial-along and tangential-across pieces; the two solutions K and L are the two poses of that split (the acceleration diagram folds with either orientation of the tangential), and the chord joining them is the locus that separates the two pieces cleanly: KL produced crosses the rod at Q, the foot that carries the radial piece, and the stroke line at N, the foot that closes the piston\u2019s read. Every side of CQNO maps side-for-side onto lesson 3.1\u2019s quadrilateral o\u2032c\u2032x p\u2032 \u2014 the seed onto OC, the rod\u2019s radial onto CQ, the rod\u2019s tangential onto QN, the stroke closure onto NO \u2014 each polygon side scaled by 1/\u03C9\u00B2.' },
    { kind: 'heading', text: 'The Acceleration Read \u2014 Five Lengths, One Multiplication' },
    { kind: 'para', text: 'The worked read prices every component with a single multiplication by \u03C9\u00B2 = 400 s\u207B\u00B2. The lengths: CQ = 3.2786885 mm, QN = 43.6261734 mm, NO = 18.7555784 mm and the diagonal CN = 43.7492034 mm, with the seed OC = 50 mm. The reads: the crank-pin centripetal a\u02B3_CO = 400 \u00D7 0.050 = 20 m s\u207B\u00B2 EXACT, aimed from C toward O; the rod\u2019s radial component a\u02B3_PC = 400 \u00D7 0.0032786885 = 1.3114754 m s\u207B\u00B2, parallel to the rod; the rod\u2019s tangential a\u1D57_PC = 400 \u00D7 0.0436261734 = 17.4504694 m s\u207B\u00B2, perpendicular to the rod; the piston\u2019s acceleration a_P = 400 \u00D7 0.0187555784 = 7.5022314 m s\u207B\u00B2 along the stroke; and the rod\u2019s total relative acceleration a_PC = 400 \u00D7 0.0437492034 = 17.4996814 m s\u207B\u00B2. Figure 3 lifts the quadrilateral off the machine and redraws it at reading scale so the tiny radial side CQ \u2014 barely 3.3 mm on the actual engine \u2014 becomes legible, and Figure 4 lays the five reads out as the \u03C9\u00B2 ledger.' },
    { kind: 'figure', caption: 'Figure 3 \u2014 the acceleration quadrilateral CQNO lifted off the machine and redrawn at reading scale: OC 50 mm (the seed), CQ 3.2786885 mm (the rod\u2019s radial), QN 43.6261734 mm (the rod\u2019s tangential), NO 18.7555784 mm (the piston read) and the dashed diagonal CN 43.7492034 mm (the rod\u2019s total).', svg: tomJF3() },
    { kind: 'figure', caption: 'Figure 4 \u2014 the \u03C9\u00B2 ledger: each Klein length multiplied by \u03C9\u00B2 = 400 s\u207B\u00B2 lands on its acceleration read; the velocity ledger runs the same pattern one derivative lower with \u03C9 = 20 rad s\u207B\u00B9.', svg: tomJF4() },
    { kind: 'callout', tone: 'insight', title: 'The capstone witness \u2014 three roads, one answer', text: 'The piston acceleration a_P = 7.5022314 m s\u207B\u00B2 is now machine-equal to seat 3.1\u2019s polygon road AND to the exact differentiated law. Figure 5 draws the three roads converging. The polygon road and the Klein road share no intermediate step \u2014 one builds a separate diagram with a pole, the other reads a chord foot on the machine itself \u2014 so their agreement is a cross-construction witness, not a derivation echoing itself. When a graphical method and an analytic method and a second graphical method all land on 7.5022314, the number stops being a calculation and becomes a measurement of the register \u2014 and the seed beneath all three roads reads 20 EXACT, the one component every construction prices without a ruler.' },
    { kind: 'figure', caption: 'Figure 5 \u2014 the three-roads strip: the seat 3.1 polygon, the Klein chord read NO \u00D7 \u03C9\u00B2, and the exact differentiated law all landing on a_P = 7.5022314 m s\u207B\u00B2 at the engine pose \u03B8 = 60\u00B0.', svg: tomJF6() },
    { kind: 'heading', text: 'Any Point on the Rod \u2014 the Image Machinery, on the Machine' },
    { kind: 'para', text: 'The folded construction answers a question the polygon needed a whole image triangle for: where does ANY point D on the rod sit in the velocity and acceleration diagrams? The answer stays on the machine. For the VELOCITY: divide the folded relative side CM at D\u2081 in the same ratio that D divides the rod CD/CP \u2014 for the rod\u2019s midpoint, D\u2081 is the midpoint of CM at (12.5, 46.0733500) \u2014 and read v_D = \u03C9\u00B7OD\u2081: OD\u2081 = 47.7389105 mm gives v_D = 20 \u00D7 0.0477389105 = 0.9547782 m s\u207B\u00B9, machine-equal to chapter 2\u2019s rod-midpoint velocity. For the ACCELERATION: run a line through D PARALLEL to the stroke line (horizontal here) until it meets the diagonal CN at D\u2082 = (21.8777892, 21.6506351), and read a_D = \u03C9\u00B2\u00B7OD\u2082: OD\u2082 = 30.7796631 mm gives a_D = 400 \u00D7 0.0307796631 = 12.3118652 m s\u207B\u00B2, machine-equal to seat 3.1\u2019s acceleration-image road. Figure 6 draws both feet on the configuration. The parallel-line rule is the folded version of the acceleration-image similarity: the same ratio law at one derivative higher, needing no separate diagram because CN already carries the rod\u2019s folded relative acceleration.' },
    { kind: 'figure', caption: 'Figure 6 \u2014 the image machinery on the machine: D\u2081 divides CM in the rod ratio (v_D = \u03C9\u00B7OD\u2081 = 0.9547782 m s\u207B\u00B9) and the line through D parallel to the stroke meets CN at D\u2082 (a_D = \u03C9\u00B2\u00B7OD\u2082 = 12.3118652 m s\u207B\u00B2).', svg: tomJF5() },
    { kind: 'heading', text: 'The Sign of the Stroke \u2014 Which Side of O Does N Sit On?' },
    { kind: 'para', text: 'One geometrical accident makes the folded construction a SIGN instrument, not just a magnitude instrument: the chord foot N lands on one side of O or the other depending on the pose, and the piston\u2019s accelerate-or-retard verdict rides that side. At \u03B8 = 60\u00B0 the chord crosses the stroke line at N = (18.7555784, 0) \u2014 on the far side of O from the piston, the inner-dead-centre side \u2014 and the piston is SPEEDING UP: a_P = +7.5022314 m s\u207B\u00B2 points in the direction the piston is already moving (toward O on this register\u2019s inward stroke). As the crank turns toward the top-speed pose the chord foot slides along the stroke line toward O, crosses it exactly at 76.7209779\u00B0 \u2014 the exact pose where a_P = 0 and the piston speed peaks \u2014 and lands on the other side beyond it, where the verdict flips to retarding: the acceleration now opposes the motion as the piston decelerates toward the outer dead centre. The practical shortcut that seats top speed where the crank stands perpendicular to the rod (77.0121239\u00B0 by the approximate law, 0.2911461\u00B0 late) is named for what it is: an assumption the exact chord corrects. The solution figure deck carries the three N-poses side by side for the exam-room read.' },
    { kind: 'para', text: 'The sliding of N along the stroke line is worth one more reading, because it turns the construction into a whole-stroke instrument rather than a single-pose snapshot. Across the working sweep the foot travels from the inner dead centre\u2019s side of O \u2014 where the piston\u2019s inward acceleration and its maximum reverse push live \u2014 through the exact crossing at 76.7209779\u00B0 where the verdict is silent, and out to the far side where the retarding verdict holds to the stroke\u2019s end. The distance of N from O prices the verdict\u2019s strength: every millimetre of NO is 400 s\u207B\u00B2 of piston acceleration, so the verdict\u2019s magnitude is read with the same ruler multiplication as its sign is read by its side. No second diagram, no re-derivation \u2014 the same two circles, redrawn at each pose, hand over both the magnitude and the direction of the piston\u2019s acceleration bill, and the exercise deck drills exactly this two-part read.' },
    { kind: 'heading', text: 'The Cousins \u2014 Ritterhaus and Bennett' },
    { kind: 'para', text: 'Klein\u2019s two circles are the memorable road, but the quadrilateral CQNO can be reached by straightedge alone through two older cousins worth naming. The Ritterhaus construction raises MK parallel to the stroke line through M, joins K back to the piston\u2019s line with KQ parallel to MO, and drops the perpendicular QN to the rod \u2014 the same four sides of the same quadrilateral emerging from four straight lines, no compass circles at all. The Bennett construction reaches the same figure through a right-angle-crank detour drawn on the crank circle. Both are algebra-free re-routings of the identical similarity argument, and both inherit the identical \u03C9\u00B2 read. They matter for one practical reason: a construction that survives being drawn three different ways \u2014 two circles, pure straightedge, right-angle detour \u2014 is not a drafting accident but a theorem about the slider-crank, and whichever road your drafting kit favours lands on the same N and Q.' },
    { kind: 'table', caption: 'The Klein ledger at \u03B8 = 60\u00B0: every folded length and its read through one ratio.', head: ['Folded length', 'Value (mm)', 'Multiplied by', 'Read', 'Machine-equal witness'], rows: [
      ['OM', '48.8454297', '\u03C9 = 20 rad s\u207B\u00B9', 'v_P 0.9769086 m s\u207B\u00B9', 'ch.1 analytic + ch.2 polygon'],
      ['CM', '25.607376', '\u03C9 = 20 rad s\u207B\u00B9', 'v_PC 0.5121475 m s\u207B\u00B9', 'ch.2 polygon road'],
      ['OC (seed)', '50', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a\u02B3_CO 20 m s\u207B\u00B2 EXACT', 'the definition of the seed'],
      ['CQ', '3.2786885', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a\u02B3_PC 1.3114754 m s\u207B\u00B2', 'seat 3.1 polygon radial'],
      ['QN', '43.6261734', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a\u1D57_PC 17.4504694 m s\u207B\u00B2', 'seat 3.1 polygon sweep'],
      ['NO', '18.7555784', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a_P 7.5022314 m s\u207B\u00B2', 'seat 3.1 polygon + exact law'],
      ['CN (diagonal)', '43.7492034', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a_PC 17.4996814 m s\u207B\u00B2', 'seat 3.1 polygon total'],
      ['OD\u2081', '47.7389105', '\u03C9 = 20 rad s\u207B\u00B9', 'v_D 0.9547782 m s\u207B\u00B9', 'ch.2 rod-midpoint velocity'],
      ['OD\u2082', '30.7796631', '\u03C9\u00B2 = 400 s\u207B\u00B2', 'a_D 12.3118652 m s\u207B\u00B2', 'seat 3.1 acceleration image'],
    ] },
    { kind: 'heading', text: 'What Klein Hands the Next Lesson' },
    { kind: 'para', text: 'The OM distance that fell out of the velocity fold is not just a velocity read \u2014 it is the arm with which the piston\u2019s effort levers the crank. The identity T = F_p\u00B7OM, where F_p is the net piston effort and T the crank torque, falls out of the power balance and makes the folded construction the bridge from kinematics to the force side of machine analysis. The next lesson takes that hand-off: D\u2019Alembert\u2019s principle prices the inertia forces the acceleration field demands, the piston\u2019s share rides the same OM arm into a turning-moment read, and the rod\u2019s share collapses to one offset force through the h = TI/FI construction. The chapter\u2019s arc completes there \u2014 the field measured (3.1), the term priced (3.2), the fold drawn (this lesson), the field spent (3.4).' },
    { kind: 'terms', items: [
      { term: 'Klein\u2019s construction', def: 'The folded graphical construction for the slider-crank that reads the velocity triangle OCM and the acceleration quadrilateral CQNO directly on the configuration drawing, through the similarity ratios \u03C9 and \u03C9\u00B2.' },
      { term: 'Velocity triangle OCM', def: 'The velocity polygon revolved ninety degrees and seated on the machine: OM \u27C2 the stroke line through O, PC produced to M, with v_P = \u03C9\u00B7OM and v_PC = \u03C9\u00B7CM.' },
      { term: 'Acceleration quadrilateral CQNO', def: 'The acceleration polygon folded onto the machine: CQ carries the rod\u2019s radial piece, QN the tangential, NO the piston\u2019s acceleration, each read as length \u00D7 \u03C9\u00B2.' },
      { term: 'Two-circle heart', def: 'The circle centred at C with radius CM and the circle with CP as diameter; their intersections K and L, joined and produced, seat N on the stroke line and Q on the rod.' },
      { term: 'Configuration-diagram method', def: 'Any graphical analysis that reads kinematic quantities off the true-scale machine drawing itself rather than off a separate vector diagram; Klein\u2019s construction is the slider-crank\u2019s member of the family.' },
      { term: 'Image feet D\u2081 and D\u2082', def: 'The folded image points for any rod point D: D\u2081 divides CM in the rod ratio (velocity), D\u2082 is where the line through D parallel to the stroke meets CN (acceleration).' },
      { term: 'Ritterhaus construction', def: 'The straightedge-only cousin of Klein\u2019s fold: MK \u2225 stroke through M, KQ \u2225 MO, QN \u27C2 PC \u2014 the same CQNO quadrilateral with no compass work.' },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The velocity triangle is folded onto the configuration as triangle OCM. Which statement makes the fold legal?',
        options: [
          'The triangle\u2019s sides are parallel to the links before any rotation, so it can be seated directly',
          'The triangle is scaled up by the rod ratio n = l/r before being placed on the machine',
          'The fold works because the crank happens to stand at 60\u00B0 in the worked register',
          'M is defined as the rod\u2019s midpoint, so the triangle inherits the image ratio',
          'Each velocity is \u27C2 its own link, so rotating the triangle by 90\u00B0 makes every side \u2225 its link \u2014 the similarity ratio is exactly \u03C9',
        ], answer: 4,
        explain: 'The whole construction is a ninety-degree rotation of the velocity polygon: v_C, v_P and v_PC are each perpendicular to their own link, so after the quarter-turn each side lies along its link and the triangle seats on the machine with ratio \u03C9. Option 1 reverses the geometry; option 2 invents a rod scaling; option 3 ties a general theorem to one pose; option 4 confuses M with the image foot D\u2081.' },
      { q: 'In the acceleration fold, what are the two circles whose intersections seed the whole read?',
        options: [
          'The crank circle centred at O and the stroke-line circle through P',
          'The velocity-image circle of seat 3.1 and the circle through K and L centred at O',
          'Two circles both centred at C, with radii CM and CN',
          'The circle centred at C with radius CM, and the circle having CP as diameter',
          'The circle through O, C, P and the circle through K, L, N',
        ], answer: 3,
        explain: 'Klein\u2019s heart is the circle centred at the crank pin C with radius CM (the folded relative-velocity length) and the circle whose diameter is the rod CP itself. They cut at K and L, and the chord KL produced seats N on the stroke line and Q on the rod. Option 1 moves the action to the crank centre; option 2 double-centres on C; options 4 and 5 name circles the construction never draws.' },
      { q: 'On the register (\u03C9 = 20 rad s\u207B\u00B9), the chord foot N lands at NO = 18.7555784 mm. The piston\u2019s acceleration reads:',
        options: [
          '0.3751116 m s\u207B\u00B2 \u2014 multiplying by \u03C9 = 20 instead of \u03C9\u00B2',
          '7.5022314 m s\u207B\u00B2 \u2014 400 \u00D7 0.0187555784, the \u03C9\u00B2 read',
          '0.1407088 m s\u207B\u00B2 \u2014 squaring the length as well as the \u03C9',
          '0.0937779 m s\u207B\u00B2 \u2014 dividing the length by 200 mm',
          '18.7555784 m s\u207B\u00B2 \u2014 reading the length as already scaled',
        ], answer: 1,
        explain: 'The acceleration similarity ratio is \u03C9\u00B2 = 400 s\u207B\u00B2, so a_P = 400 \u00D7 0.0187555784 = 7.5022314 m s\u207B\u00B2, machine-equal to the polygon and exact-law roads. Option 1 uses the velocity ratio (it would answer a velocity question); option 3 squares the length on top of \u03C9\u00B2; option 4 divides by the rod length for no reason; option 5 skips the multiplication entirely.' },
      { q: 'At \u03B8 = 60\u00B0 the chord crosses the stroke line at N = (18.7555784, 0) with O at the origin and the piston out at x = 220.2562419. What verdict does the N-side read give?',
        options: [
          'The piston is speeding up \u2014 N sits on the inner-dead-centre side of O and a_P = +7.5022314 rides with the motion',
          'The piston is retarding \u2014 N on the IDC side always means deceleration',
          'The piston is at top speed \u2014 N near O means a_P is nearly zero here',
          'No verdict is possible without drawing the acceleration polygon as well',
          'The verdict depends on the crank\u2019s sense of rotation, which the construction ignores',
        ], answer: 0,
        explain: 'N at 18.7555784 mm sits between O and the inner dead centre, on the side of O AWAY from the piston, and that side carries the speeding-up verdict: a_P = 7.5022314 m s\u207B\u00B2 in the direction of the inward motion. Option 1 flips the sign law; option 2 misreads proximity as coincidence \u2014 the exact zero pose is 76.7209779\u00B0, not 60\u00B0; option 4 forgets the fold replaces the polygon; option 5 is false \u2014 the verdict rides N\u2019s side of O for either crank sense.' },
      { q: 'For a point D on the rod (not the midpoint), the folded image reads run:',
        options: [
          'Draw OD and double its length for v_D, halve it for a_D',
          'v_D = \u03C9\u00B7OD\u2081 with D\u2081 dividing CM in the ratio CD/CP, and a_D = \u03C9\u00B2\u00B7OD\u2082 where the line through D parallel to the stroke meets CN',
          'Both v_D and a_D come from one foot: D\u2082 on CN read at both \u03C9 and \u03C9\u00B2',
          'v_D needs the polygon and only a_D can be read on the machine',
          'v_D = \u03C9\u00B7OD\u2082 and a_D = \u03C9\u00B2\u00B7OD\u2081 \u2014 the two feet are interchangeable',
        ], answer: 1,
        explain: 'The velocity image divides the folded relative side CM at D\u2081 in the same ratio D divides the rod; the acceleration image runs a stroke-parallel line from D to CN, seating D\u2082. The reads are v_D = \u03C9\u00B7OD\u2081 and a_D = \u03C9\u00B2\u00B7OD\u2082. Option 1 invents length doubling; option 3 merges two distinct feet; option 4 surrenders the fold\u2019s whole point; option 5 swaps the feet \u2014 OD\u2081 (47.7389105 mm) gives the velocity 0.9547782 and OD\u2082 (30.7796631 mm) the acceleration 12.3118652, not the reverse.' },
    ] },
    { kind: 'exercises', title: 'Practice \u2014 reading the machine through the fold', sets: [
      { level: 'L1', questions: [
        { q: 'State the five moves of Klein\u2019s construction in order, and name the similarity ratio each stage of the read uses.',
          solution: [
            'Split the construction into its velocity half and its acceleration half before listing moves.',
            'Take move one: draw the configuration O, C, P true to scale \u2014 the fold reads a drawn machine, so the drawing itself is the first instrument.',
            'Now move two: raise OM perpendicular to the stroke line through O and produce PC to meet it at M; the velocity read runs at ratio \u03C9 (v_P = \u03C9\u00B7OM, v_PC = \u03C9\u00B7CM).',
            'Take moves three and four: draw the circle centred at C with radius CM, then the circle with CP as diameter; they cut at K and L.',
            'Now move five: produce the chord KL to meet the stroke line at N and the rod at Q; the acceleration read runs at ratio \u03C9\u00B2 (CQ, QN, NO, CN each multiplied by \u03C9\u00B2).',
            'Hence the one-line summary: one drawing, one perpendicular, two circles, one chord \u2014 \u03C9 for the velocity half, \u03C9\u00B2 for the acceleration half.',
          ], answer: '1 configuration to scale; 2 OM \u27C2 stroke, PC produced \u2192 M (ratio \u03C9); 3 circle C-CM; 4 circle PC-diameter \u2192 K, L; 5 chord KL produced \u2192 N, Q (ratio \u03C9\u00B2).' },
        { q: 'Name the three velocities the triangle OCM carries and write each as a length on the drawing times one constant.',
          solution: [
            'Split the triangle\u2019s three sides by the links they run along.',
            'Take the crank side: OC lies along the crank, so it carries v_C = \u03C9\u00B7OC \u2014 on the register, 20 \u00D7 0.050 = 1.0 m s\u207B\u00B9.',
            'Now the stroke side: OM lies along the (rotated) stroke direction, so it carries v_P = \u03C9\u00B7OM = 20 \u00D7 0.0488454297 = 0.9769086 m s\u207B\u00B9.',
            'Take the rod side: CM lies along the rod, so it carries v_PC = \u03C9\u00B7CM = 20 \u00D7 0.025607376 = 0.5121475 m s\u207B\u00B9.',
            'Hence the pattern: one constant \u03C9 = 20 rad s\u207B\u00B9 times a ruler length, three velocity reads with no polygon.',
          ], answer: 'v_C = \u03C9\u00B7OC = 1.0; v_P = \u03C9\u00B7OM = 0.9769086; v_PC = \u03C9\u00B7CM = 0.5121475 m s\u207B\u00B9.' },
        { q: 'Why does the construction need the rod PRODUCED beyond the crank pin to reach M, and what would go wrong if you stopped at P?',
          solution: [
            'Split the question into the geometry of the fold and the fate of the misdrawn foot.',
            'Take the geometry: the rotated velocity triangle\u2019s stroke side runs from O ALONG the stroke direction, and the rod side must close from C to that side\u2019s far end \u2014 the closure point is where the rod LINE (not just the segment) cuts the perpendicular.',
            'Now the check on the register: the perpendicular through O meets PC produced at M = (0, 48.8454297), which lies BEYOND C past the rod\u2019s far end from P \u2014 inside the segment PC the perpendicular is never met.',
            'Take the misdraw: stopping at P would read OM as zero and v_P as zero \u2014 an obviously wrong piston speed, the drawing\u2019s way of refusing the shortcut.',
            'Hence the discipline: the fold lives on the rod\u2019s full line, and producing it is part of the construction, not an optional flourish.',
          ], answer: 'The perpendicular through O cuts the rod\u2019s LINE beyond C (M = (0, 48.8454297)); stopping at P would force a false zero read.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Run the velocity half of the construction on the register and verify the piston speed against the chapter\u2019s two earlier roads.', figures: [{ caption: 'The five-move recipe strip: configuration, OM, the two circles, the chord \u2014 each move drawn in order.', svg: tomJS1() }], solution: [
          'Split the work into the drawing moves and the reads.',
          'Take the drawing: with O = (0, 0), C = (25, 43.3012702) and P = (220.2562419, 0) mm, the perpendicular through O is the y-axis; PC produced meets it at M = (0, 48.8454297).',
          'Now the piston read: OM = 48.8454297 mm, so v_P = \u03C9\u00B7OM = 20 \u00D7 0.0488454297 = 0.9769086 m s\u207B\u00B9.',
          'Take the rod read: CM = 25.607376 mm, so v_PC = 20 \u00D7 0.025607376 = 0.5121475 m s\u207B\u00B9.',
          'Check the witnesses: chapter 1\u2019s differentiated law and chapter 2\u2019s polygon both landed on 0.9769086, and the polygon\u2019s relative speed was 0.5121475 \u2014 three constructions, one answer.',
          'Hence the verification is complete: the fold reproduces the piston speed to seven decimals with no separate diagram.',
        ], answer: 'v_P = 0.9769086 m s\u207B\u00B9 and v_PC = 0.5121475 m s\u207B\u00B9 \u2014 machine-equal to the analytic and polygon roads.' },
        { q: 'Price the rod\u2019s two acceleration components from the folded quadrilateral and check their vector sum against the diagonal read.',
          solution: [
            'Split the read into the two sides and their sum.',
            'Take the radial side: CQ = 3.2786885 mm, so a\u02B3_PC = 400 \u00D7 0.0032786885 = 1.3114754 m s\u207B\u00B2 along the rod.',
            'Now the tangential side: QN = 43.6261734 mm, so a\u1D57_PC = 400 \u00D7 0.0436261734 = 17.4504694 m s\u207B\u00B2 perpendicular to the rod.',
            'Check the sum: the components are perpendicular, so a_PC = \u221A(1.3114754\u00B2 + 17.4504694\u00B2) = \u221A(1.7200 + 304.5189) = \u221A306.2389 \u2248 17.4997 m s\u207B\u00B2.',
            'Now the diagonal read: CN = 43.7492034 mm gives a_PC = 400 \u00D7 0.0437492034 = 17.4996814 m s\u207B\u00B2 \u2014 the same value at engine precision.',
            'Hence the quadrilateral is internally consistent: the two sides reconstruct the diagonal without a new measurement.',
          ], answer: 'a\u02B3_PC 1.3114754 + a\u1D57_PC 17.4504694 m s\u207B\u00B2 reconstruct the diagonal a_PC 17.4996814 m s\u207B\u00B2.' },
        { q: 'A model engine scales the register by one half (r 25 mm, l 100 mm) at the same \u03C9 = 20 rad s\u207B\u00B9. What are OM, CM, v_P and v_PC on the model?',
          solution: [
            'Split the scaling into the geometric lengths and the kinematic reads.',
            'Take the geometry: every configuration length scales by one half \u2014 the fold is similarity-true, so OM = 48.8454297/2 = 24.4227149 mm and CM = 25.607376/2 = 12.803688 mm.',
            'Now the velocity reads: the ratio \u03C9 is unchanged, so v_P = 20 \u00D7 0.0244227149 = 0.4884543 m s\u207B\u00B9 and v_PC = 20 \u00D7 0.012803688 = 0.2560738 m s\u207B\u00B9.',
            'Check the honest wording: halving the geometry at fixed \u03C9 halves every velocity \u2014 the reads scale linearly, nothing else moves.',
            'Hence the model\u2019s ledger: OM 24.4227149 mm, CM 12.803688 mm, v_P 0.4884543, v_PC 0.2560738 m s\u207B\u00B9.',
          ], answer: 'OM 24.4227149 mm, CM 12.803688 mm; v_P 0.4884543, v_PC 0.2560738 m s\u207B\u00B9.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The chord foot N slides along the stroke line as the crank turns. Read the verdict at \u03B8 = 60\u00B0, at the exact crossing pose, and just past it \u2014 and name the two poses that matter.', figures: [{ caption: 'The N-side sign deck: N on the IDC side speeds the piston up, N on O is the top-speed pose, N past O retards it.', svg: tomJS2() }], solution: [
          'Split the read by which side of O the foot N occupies.',
          'Take \u03B8 = 60\u00B0: N = (18.7555784, 0) sits on the inner-dead-centre side of O, so the piston speeds up \u2014 a_P = +7.5022314 m s\u207B\u00B2 along the inward motion.',
          'Now the crossing pose: N coincides with O exactly at 76.7209779\u00B0 \u2014 a_P = 0 there and the piston speed peaks.',
          'Take just past it: N lands on the far side and the verdict flips \u2014 the piston retards toward the outer dead centre.',
          'Check the approximate shortcut: seating the zero at crank-\u27C2-rod (77.0121239\u00B0) is 0.2911461\u00B0 late \u2014 usable in the shop, wrong at the decimal.',
          'Hence the two poses that matter: the exact crossing 76.7209779\u00B0 (the truth) and 77.0121239\u00B0 (the assumption\u2019s seat).',
        ], answer: 'Speeding up at 60\u00B0 (a_P +7.5022314); zero at exactly 76.7209779\u00B0; retarding past it \u2014 the \u27C2 assumption\u2019s 77.0121239\u00B0 is 0.2911461\u00B0 late.' },
        { q: 'Locate the velocity and acceleration of the rod\u2019s midpoint through the folded image feet and verify both against the chapter\u2019s earlier image roads.',
          solution: [
            'Split the work into the velocity foot and the acceleration foot.',
            'Take the velocity foot: D\u2081 divides CM in the ratio CD/CP = 0.5, so D\u2081 = (12.5, 46.0733500); OD\u2081 = 47.7389105 mm and v_D = \u03C9\u00B7OD\u2081 = 20 \u00D7 0.0477389105 = 0.9547782 m s\u207B\u00B9.',
            'Now the acceleration foot: the line through D = (122.6281210, 21.6506351) parallel to the stroke meets CN at D\u2082 = (21.8777892, 21.6506351); OD\u2082 = 30.7796631 mm.',
            'Take the acceleration read: a_D = \u03C9\u00B2\u00B7OD\u2082 = 400 \u00D7 0.0307796631 = 12.3118652 m s\u207B\u00B2.',
            'Check the witnesses: chapter 2\u2019s velocity image gave 0.9547782 and seat 3.1\u2019s acceleration image gave 12.3118652 \u2014 both machine-equal.',
            'Hence the folded image machinery is verified at both derivatives without a separate diagram.',
          ], answer: 'v_D = 0.9547782 m s\u207B\u00B9 (OD\u2081 47.7389105 mm); a_D = 12.3118652 m s\u207B\u00B2 (OD\u2082 30.7796631 mm) \u2014 both machine-equal to the image roads.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The diagonal read a_PC = 17.4996814 m s\u207B\u00B2 and the tangential read a\u1D57_PC = 17.4504694 m s\u207B\u00B2 differ by only 0.049212 m s\u207B\u00B2. Explain geometrically why the radial piece is so small at this pose, using the CQ length.',
          solution: [
            'Split the explanation into the side lengths and the pose geometry.',
            'Take the side that prices the radial piece: CQ = 3.2786885 mm against the rod\u2019s 200 mm \u2014 the folded radial arm is 1.64 percent of the rod.',
            'Now the pose geometry: the radial component a\u02B3_PC = v_PC\u00B2/l = 0.5121475\u00B2/0.2 = 1.3114754 m s\u207B\u00B2, small because the rod\u2019s RELATIVE velocity is small at \u03B8 = 60\u00B0 compared with the piston\u2019s 0.9769086.',
            'Check the consistency: 1.3114754 = 400 \u00D7 0.0032786885 \u2014 the tiny arm and the tiny component tell the same story at two derivatives.',
            'Hence the diagonal sits almost entirely along the tangential direction: 17.4996814 versus 17.4504694, the radial contributing just the 0.0492120 difference.',
          ], answer: 'CQ is only 3.2786885 mm of the rod\u2019s 200 (v_PC\u00B2/l = 1.3114754 m s\u207B\u00B2 is small at this pose), so the diagonal is nearly all tangential \u2014 the 0.0492120 gap.' },
        { q: 'A precision question: using the three-roads witness, argue why the Klein NO read (17.4504694) and the polygon sweep (17.4504693) differ in the seventh decimal, and which value each road owns.',
          solution: [
            'Split the question into the two roads\u2019 arithmetic and the honesty of the gap.',
            'Take the Klein road: NO = 18.7555784 mm printed at eight decimals \u00D7 400 = 17.4504694 m s\u207B\u00B2 \u2014 the value the chord\u2019s rounding carries.',
            'Now the polygon road: the sweep closed at 17.4504693 from the polygon\u2019s own printed lengths \u2014 a different rounding chain, one seventh-decimal off.',
            'Check the exact law: the double-precision engine seats the tangential at 17.4504693 (the polygon\u2019s value), and the chord\u2019s 17.4504694 is its honest print-rounding shadow.',
            'Hence neither road is wrong: each owns its own rounding, the gap is 1 in the seventh decimal, and the witness\u2019s power is that it survives the gap.',
          ], answer: 'The chord\u2019s printed length rounds to NO 18.7555784 (read 17.4504694); the polygon closes at 17.4504693 \u2014 a seventh-decimal rounding shadow, both honest.' },
      ] },
      { level: 'L5', questions: [
        { q: 'A colleague claims the folded construction must be redrawn for every pose because \u201Cthe circles move\u201D. Argue for or against, using the construction\u2019s similarity structure and the register\u2019s three-road witness.',
          solution: [
            'Split the claim into what changes with pose and what the similarity structure fixes.',
            'Take what changes: C, P, M, K, L, N, Q all move with \u03B8 \u2014 the DRAWING is per-pose, and so are the reads; the colleague is right about the drafting.',
            'Now what the structure fixes: the ratios \u03C9 and \u03C9\u00B2 never move, the recipe never changes, and the quadrilateral\u2019s side-for-side mapping onto the polygon holds at every pose \u2014 the METHOD is pose-free even though the DRAWING is not.',
            'Check the witness: at \u03B8 = 60\u00B0 the fold landed machine-equal on 0.9769086 and 7.5022314 against two independent roads; the similarity argument is what guarantees the same agreement at any \u03B8.',
            'Hence the verdict: redraw per pose (the colleague\u2019s point), but the construction\u2019s authority is the standing similarity \u2014 no per-pose re-derivation is ever needed.',
          ], answer: 'The drawing is per-pose but the method is not: \u03C9 and \u03C9\u00B2 and the side-for-side mapping hold at every \u03B8, which is exactly what the three-road witness certifies at the worked pose.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Design read: a compressor runs the same n = 4 slider-crank geometry at \u03C9 = 30 rad s\u207B\u00B9. Without redrawing anything, predict OM, NO, v_P and a_P at the equivalent \u03B8 = 60\u00B0 pose, and state which reads are safe to scale and why.',
          solution: [
            'Split the design read into the geometric lengths and the two ratio families.',
            'Take the geometry: with r and l unchanged (n = 4), the configuration at \u03B8 = 60\u00B0 is IDENTICAL \u2014 OM = 48.8454297 mm and NO = 18.7555784 mm carry over unchanged.',
            'Now the velocity family: v_P = \u03C9\u00B7OM = 30 \u00D7 0.0488454297 = 1.4653629 m s\u207B\u00B9 \u2014 linear in \u03C9, safe to scale from the register\u2019s 0.9769086 by 30/20.',
            'Take the acceleration family: a_P = \u03C9\u00B2\u00B7NO = 900 \u00D7 0.0187555784 = 16.8800206 m s\u207B\u00B2 \u2014 quadratic in \u03C9, scaled from 7.5022314 by (30/20)\u00B2 = 2.25.',
            'Check the ratio: 7.5022314 \u00D7 2.25 = 16.8800207 \u2014 machine-consistent at the print\u2019s seventh decimal.',
            'Hence the design read: lengths unchanged, v_P 1.4653629 m s\u207B\u00B9 (linear), a_P 16.8800206 m s\u207B\u00B2 (quadratic) \u2014 and the unscaled length reads are the ones that stay legal.',
          ], answer: 'OM 48.8454297 mm and NO 18.7555784 mm unchanged; v_P = 1.4653629 m s\u207B\u00B9 (\u00D71.5); a_P = 16.8800206 m s\u207B\u00B2 (\u00D72.25) \u2014 lengths safe, velocities linear, accelerations quadratic in \u03C9.' },
      ] },
    ] },
  ],
}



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



export const chapter3: Chapter = {
  number: 3,
  slug: 'acceleration-analysis',
  title: 'Acceleration Analysis',
  summary:
    'Acceleration polygons with the total, tangential and centripetal components; the Coriolis engine — when it appears, how it is priced, worked on slotted-link and quick-return mechanisms; Klein\u2019s construction for the slider-crank; and dynamic analysis of linkages by inertia forces (D\u2019Alembert) leading into balancing.',
  status: 'complete',
  lessons: [lessonTom301, lessonTom302, lessonTom303, lessonTom304],
  plannedLessons: [
    'Acceleration Polygons',
    'The Coriolis Engine',
    'Klein\u2019s Construction',
    'Inertia Forces in Linkages: D\u2019Alembert',
  ],
}
