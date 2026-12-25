import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 3 "Acceleration Analysis" — IN PROGRESS (1 of 4).
 *
 * BANKED IN ENG RUN 41 (2026-12-25, the 07:35 IST fire) under the
 * whole-chapter cadence with the time budget binding: seat 3.1 shipped
 * COMPLETE, seats 3.2-3.4 deferred to the next fire (the RUN 49
 * in-progress precedent — a staged part without its stage 3 never ships,
 * and a shipped seat is always the deepest COMPLETE stage).
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_tm3.py — 119/119 GREEN pre-prose, every witness
 * recomputed from the raw registers at double precision — the C1-C5
 * ledger) and the master plan docs/research/tm-ch03-wip/
 * TM_CH03_MASTER_PLAN.md committed + pushed before any prose (the
 * bank-first law; the sandbox recycle rolled the tree mid-run and the
 * state was rebuilt from origin/main c04868de with the engine re-run
 * green on the restored tree).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.8 'Acceleration in Mechanisms' + ch.15 arts 15.1-15.9 incl. 15.5
 * Klein's Construction, read to our paraphrase + METU OCW ME301 ch.4
 * 4-2-2 live-fetched — logged in SOURCE_LOG key eng-tm-ch03-ground and
 * docs/research/tm-ch03-wip/refs/REFERENCE_EXTRACT.md.
 * THE SEAT SHIPPED: 3.1 'Acceleration Polygons' (tom301 — 6,003 counted
 * words, key [2,4,1,1,0] probed FREE vs the 780-distinct live census,
 * exercises 3/3/2/2/1/1, 6 body + 2 solution figures, all code-computed
 * SVG on the DLD slate, helper family tomH c301/f301).
 * THE ARC THE CHAPTER CARRIES: 3.1 earns the acceleration polygon (the
 * radial/tangential anatomy, the four-move pipeline, the acceleration
 * image, the four-bar and slider-crank reads at theta = 60, the
 * approximate-vs-exact law witness 7.5 vs 7.5022314 with the miss
 * 0.0022314 and the two zero-crossings 76.7209779/77.0121239); 3.2 will
 * earn the Coriolis engine on the NEW quick-return register (a_Cor
 * 1.7520125, the full inverted-slider polygon); 3.3 will fold Klein's
 * velocity triangle OCM and acceleration quadrilateral CQNO onto the
 * engine configuration (three roads, one answer at 7.5022314); 3.4 will
 * spend the field on D'Alembert inertia forces leading into balancing.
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
  g.push(tomHHalo(Cp[0] + 12, Cp[1] - 10, 'C', 12, c301.ink))
  // the zoom bubble on C: the two components of a_C/B
  const zx = 400, zy = 128 // zoom centre for the detail
  g.push(tomHLine(Cp[0] + 8, Cp[1] - 8, zx - 78, zy + 34, c301.sep, 1.4, '4 3'))
  g.push(tomHRect(zx - 118, 40, 250, 190, c301.white, c301.sep, 1.5, 8))
  g.push(tomHTxt(zx + 7, 60, 'the two pieces of a\u1D43\u1D47 (at C, read on B)', 11.5, c301.tealInk, 'middle', '700'))
  // radial: along the link toward B (unit C->B = (-0.9181259, -0.3962889))
  const ux = -0.9181259, uy = -0.3962889
  const rLen = 88
  g.push(tomHArrow(zx + 30 - ux * rLen, zy + 60 - uy * rLen, zx + 30, zy + 60, c301.teal, 3.5))
  g.push(tomHTxt(zx + 30 - ux * rLen / 2 - 10, zy + 60 - uy * rLen / 2 - 8, 'a\u02B3 = v\u1D9B\u1D57\u00B2/BC \u2014 ALONG the link', 10.5, c301.teal, 'middle'))
  // tangential: perpendicular (unit p(C->B) = (-uy, ux))
  const px = -uy, py = ux
  const tLen = 76
  g.push(tomHArrow(zx + 30, zy + 60, zx + 30 + px * tLen, zy + 60 + py * tLen, c301.amber, 3.5))
  g.push(tomHTxt(zx + 30 + px * tLen / 2 + 6, zy + 60 + py * tLen / 2 + 12, 'a\u1D57 = \u03B1\u00B7BC \u2014 ACROSS the link', 10.5, c301.amber, 'middle'))
  g.push(tomHDot(zx + 30, zy + 60, c301.red, 4))
  g.push(tomHTxt(zx - 100, 212, 'radial \u2225 link (points at the reference pin); tangential \u27C2 link', 10.5, c301.mid))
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
    tomHHalo(60 + 392 + 34, 96, 'sweep \u27C2 link, length UNKNOWN', 10, c301.amber, 'start'),
  ], 'the tangential lines are drawn, not yet sized')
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
  g.push(tomHHalo(716, 334, 'the pole o\u2032 = zero acceleration', 10, c301.mid, 'end'))
  // the two roads drawn separately then the closure
  g.push(tomHArrow(o[0], o[1], b[0], b[1], c301.teal, 3.5))
  g.push(tomHArrow(b[0], b[1], xB[0], xB[1], c301.amber, 3))
  g.push(tomHLine(xB[0], xB[1], aC[0], aC[1], c301.amber, 2.4, '6 4'))
  g.push(tomHArrow(o[0], o[1], xD[0], xD[1], c301.orange, 3))
  g.push(tomHLine(xD[0], xD[1], aC[0], aC[1], c301.orange, 2.4, '6 4'))
  g.push(tomHArrow(o[0], o[1], aC[0], aC[1], c301.red, 2.2))
  for (const p of [o, b, xB, aC, xD]) g.push(tomHDot(p[0], p[1], c301.ink, 4))
  g.push(tomHHalo(o[0] + 10, o[1] - 6, "o'", 11.5, c301.ink, 'start'))
  g.push(tomHHalo(b[0] - 4, b[1] + 16, "b'  (a\u0299 = 9.4748202)", 10.5, c301.teal))
  g.push(tomHHalo(xB[0] - 58, xB[1] + 4, 'x  (+a\u02B3\u1D9B\u1D57/BC\u2082 1.7723256)', 10, c301.amber, 'end'))
  g.push(tomHHalo(aC[0] - 8, aC[1] - 10, "a'  (|a\u1D9C| = 9.396053)", 10.5, c301.red, 'end'))
  g.push(tomHHalo(xD[0] + 10, xD[1] - 8, 'the D-road radial 2.2325311', 10, c301.orange, 'start'))
  g.push(tomHHalo((xB[0] + aC[0]) / 2 + 46, (xB[1] + aC[1]) / 2 + 14, 'sweep 6.3056089 \u2014 the 2\u00D72 close', 10, c301.amber))
  g.push(tomHPill(400, 342, 'both roads land on the same a\u2032 \u2014 the polygon IS the 2\u00D72 solve, drawn', 11.5))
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
  g.push(tomHHalo(ei[0] - 8, ei[1] - 10, "e'  (a\u1D31)", 11, c301.orange))
  g.push(tomHHalo((bi[0] + ai[0]) / 2 + 30, (bi[1] + ai[1]) / 2 + 16, "b'a' IS a\u1D9C/\u0299 \u2014 the image side", 10.5, c301.amber))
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
  g.push(tomHHalo(x[0] - 12, x[1] + 14, 'x  +a\u02B3\u1D43/\u0299 1.3114754', 10, c301.amber, 'end'))
  g.push(tomHHalo(aA[0] + 14, aA[1] - 10, "a'  |a\u1D43| = 7.5022314", 10.5, c301.red, 'start'))
  g.push(tomHHalo((x[0] + aA[0]) / 2 + 40, (x[1] + aA[1]) / 2 - 10, 'sweep 17.4504693 \u27C2 rod', 10, c301.amber))
  g.push(tomHHalo(120, 300, 'the dashed line is the stroke direction \u2014 the closure rides it home', 10.5, c301.mid, 'start'))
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
  g.push(tomHTxt(200, 244, 'at \u03B8 = 60\u00B0, n = l/r = 4 \u2014 0.03 percent apart', 10.5, c301.mid))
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

export default lessonTom301


export const chapter3: Chapter = {
  number: 3,
  slug: 'acceleration-analysis',
  title: 'Acceleration Analysis',
  summary:
    'Acceleration polygons with the total, tangential and centripetal components; the Coriolis engine — when it appears, how it is priced, worked on slotted-link and quick-return mechanisms; Klein\u2019s construction for the slider-crank; and dynamic analysis of linkages by inertia forces (D\u2019Alembert) leading into balancing.',
  status: 'in-progress',
  lessons: [lessonTom301],
  plannedLessons: [
    'Acceleration Polygons',
    'The Coriolis Engine',
    'Klein\u2019s Construction',
    'Inertia Forces in Linkages: D\u2019Alembert',
  ],
}
