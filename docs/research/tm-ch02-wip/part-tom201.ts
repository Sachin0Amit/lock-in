import type { Block, Lesson } from '../../../src/data/library/types'

// seat 2.1 (tom201), ENG RUN 40 — theory-of-machines ch.2 'The Instantaneous-
// Centre Method'. Orchestrator staged-write fallback (the RUN 33/37
// precedent) after two solo relaunches died empty. Every number rides
// pin_check_tm2.py 110/110 ALL GREEN at engine truth exactly (the carried
// four-bar IC census, the six-centre location, the I24 two-road read, the
// slider-crank I14-at-infinity read), SOURCE_LOG eng-tm-ch02-ground, helper
// family tomE (c201, f201). STUDY-NEVER-REPRODUCE absolute: no book
// sentence, figure or example appears here — the registers 150/60/120/100
// @ 120 rpm and 50/200 @ 20 rad/s are OURS, the exposition and every
// drawing are ours.

// ------------------------------------------------------------------
// helper family tomE — palette c201, font f201 (seat 2.1 only)
// ------------------------------------------------------------------
const c201 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f201 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomETxt = (x: number, y: number, s: string, size = 13, color = c201.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f201}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomELine = (x1: number, y1: number, x2: number, y2: number, color = c201.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomERect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomECirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomEDot = (x: number, y: number, color = c201.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomEPoly = (pts: [number, number][], color = c201.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomEArrow = (x1: number, y1: number, x2: number, y2: number, color = c201.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomELine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomEBadge = (cx: number, cy: number, label: string): string =>
  tomECirc(cx, cy, 11, c201.panel, c201.ink, 1.5) + tomETxt(cx, cy + 3.5, label, 10.5, c201.ink, 'middle', '700')
const tomEPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c201.panel}" stroke="${c201.ink}" stroke-width="1.5"/>` + tomETxt(cx, y + size + 4, s, size, c201.ink, 'middle', '700')
}
const tomEHalo = (x: number, y: number, s: string, size = 13, color = c201.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f201}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomEF1..tomEF7 (all coordinates code-computed from the
// pinned registers; the four-bar drawn at 2.0 px per mm, the
// slider-crank at 1.15 px per mm, both uniform scales)
// ------------------------------------------------------------------
const tomEF1 = (): string => {
  // the N = n(n-1)/2 counting strip — three panels n = 3, 4, 6
  const g: string[] = []
  g.push(tomETxt(380, 22, 'THE COUNTING LAW N = n(n\u22121)/2 — PAIRS OF LINKS, DRAWN COMPLETE', 11.5, c201.ink))
  const panels: { cx: number; n: number; pts: [number, number][]; nPick: number }[] = [
    { cx: 130, n: 3, nPick: 3, pts: [[130, 88], [78, 178], [182, 178]] },
    { cx: 380, n: 4, nPick: 6, pts: [[380, 82], [452, 140], [380, 198], [308, 140]] },
    { cx: 630, n: 6, nPick: 15, pts: [] },
  ]
  // n = 6 hexagon points on a r 62 circle at (630, 140)
  const hex: [number, number][] = []
  for (let i = 0; i < 6; i++) {
    const a = (Math.PI / 3) * i - Math.PI / 2
    hex.push([630 + 62 * Math.cos(a), 140 + 62 * Math.sin(a)])
  }
  panels[2].pts = hex
  for (const p of panels) {
    g.push(tomECirc(p.cx, 140, 62, c201.white, c201.sep, 1.5))
    // every pair chord
    for (let i = 0; i < p.pts.length; i++) {
      for (let j = i + 1; j < p.pts.length; j++) {
        g.push(tomELine(p.pts[i][0], p.pts[i][1], p.pts[j][0], p.pts[j][1], c201.sep, 1.4))
      }
    }
    for (let i = 0; i < p.pts.length; i++) g.push(tomEDot(p.pts[i][0], p.pts[i][1], c201.ink, 4.5))
    g.push(tomEPill(p.cx, 232, `n = ${p.n} links → N = ${p.nPick} centres`, 12))
  }
  g.push(tomETxt(380, 262, 'each chord is one PAIR of links — the centre count is the pair count: 3, 6, 15', 11, c201.mid))
  return tomESvg(760, 276, 'The counting law strip: three panels show n equals 3 links joined by all 3 pairwise chords, n equals 4 by all 6 chords, and n equals 6 by all 15 chords, each panel pill-labelled with the count N from n times n minus one over two.', g)
}

const tomEF2 = (): string => {
  // the three centre types deck — fixed / permanent / neither
  const g: string[] = []
  g.push(tomETxt(390, 22, 'THE THREE CENTRE TYPES — FIXED, PERMANENT, NEITHER', 11.5, c201.ink))
  const cell = (x: number, title: string, art: string[], sub: string): void => {
    g.push(tomERect(x, 36, 246, 170, c201.white, c201.sep, 1.5, 8))
    g.push(tomETxt(x + 123, 58, title, 12.5, c201.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomETxt(x + 123, 196, sub, 10.5, c201.mid))
  }
  // FIXED: a pin anchored to hatched ground
  const artFixed = [
    tomELine(40, 175, 250, 175, c201.ink, 3),
    tomELine(52, 175, 46, 184, c201.sep, 1.4), tomELine(76, 175, 70, 184, c201.sep, 1.4), tomELine(100, 175, 94, 184, c201.sep, 1.4),
    tomELine(145, 175, 145, 120, c201.teal, 3.5),
    tomECirc(145, 120, 9, c201.white, c201.ink, 2),
    tomEDot(145, 120, c201.red, 4),
    tomEHalo(163, 116, 'I12 at the pin', 10.5, c201.red, 'start'),
  ]
  cell(16, 'FIXED — pinned to the frame', artFixed, 'stays at the frame pin every pose')
  // PERMANENT: two moving links pinned to each other
  const artPerm = [
    tomELine(300, 120, 402, 92, c201.teal, 3.5),
    tomELine(402, 92, 500, 150, c201.amber, 3.5),
    tomECirc(402, 92, 9, c201.white, c201.ink, 2),
    tomEDot(402, 92, c201.red, 4),
    tomEHalo(420, 84, 'I23 rides the joint pin', 10.5, c201.red, 'start'),
  ]
  cell(272, 'PERMANENT — at a moving joint', artPerm, 'rides the pin through every pose')
  // NEITHER: two free links, the centre floats off both
  const artNei = [
    tomELine(560, 160, 650, 128, c201.teal, 3.5),
    tomELine(650, 128, 736, 170, c201.amber, 3.5),
    tomEDot(712, 88, c201.red, 4),
    tomELine(650, 128, 712, 88, c201.sep, 1.4, '4 4'),
    tomELine(736, 170, 712, 88, c201.sep, 1.4, '4 4'),
    tomEHalo(756, 74, 'I13: off both links, moves each pose', 10.5, c201.red, 'end'),
  ]
  cell(528, 'NEITHER — found, not owned', artNei, 'moves with the configuration')
  g.push(tomEPill(390, 246, 'primary = fixed + permanent · secondary = neither (located by construction)', 11.5))
  return tomESvg(780, 262, 'The three centre types deck: a fixed centre sits at a frame pin above hatched ground, a permanent centre rides the pin joining two moving links, and a neither centre floats off both links located by two dashed construction lines, with a pill summarising primary equals fixed plus permanent and secondary equals neither.', g)
}

const tomEF3 = (): string => {
  // the location-rules deck — 6 cells
  const g: string[] = []
  g.push(tomETxt(395, 22, 'WHERE THE CENTRE SITS — SIX LOCATION RULES', 11.5, c201.ink))
  const cell = (x: number, y: number, title: string, art: string[], sub: string): void => {
    g.push(tomERect(x, y, 246, 178, c201.white, c201.sep, 1.5, 8))
    g.push(tomETxt(x + 123, y + 20, title, 12, c201.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomETxt(x + 123, y + 168, sub, 10.5, c201.mid))
  }
  // 1 pin joint
  cell(14, 34, '1 · PIN JOINT', [
    tomELine(50, 150, 130, 118, c201.teal, 3), tomELine(130, 118, 210, 148, c201.amber, 3),
    tomECirc(130, 118, 8, c201.white, c201.ink, 2), tomEDot(130, 118, c201.red, 4),
    tomEHalo(130, 100, 'I at the pin axis', 10.5, c201.red),
  ], 'one shared point: the pin')
  // 2 pure rolling
  cell(274, 34, '2 · PURE ROLLING', [
    tomELine(294, 172, 500, 172, c201.ink, 2.5),
    tomECirc(392, 122, 46, c201.white, c201.teal, 3),
    tomEDot(392, 172, c201.red, 4.5),
    tomEHalo(392, 190, 'I at the contact point', 10.5, c201.red),
  ], 'the contact point, planted')
  // 3 sliding, straight surface
  cell(534, 34, '3 · SLIDING, STRAIGHT', [
    tomELine(554, 168, 760, 168, c201.ink, 2.5),
    tomERect(600, 120, 58, 44, c201.panel, c201.teal, 2.5, 4),
    tomEArrow(629, 110, 629, 62, c201.red, 2),
    tomEPill(716, 90, '\u221E on the normal', 10.5),
    tomEHalo(600, 186, 'one shared velocity direction', 10, c201.mid),
  ], 'at infinity on the normal')
  // 4 sliding, curved surface
  cell(14, 224, '4 · SLIDING, CURVED', [
    tomELine(40, 356, 250, 342, c201.ink, 2.5),
    tomELine(58, 350, 82, 330, c201.sep, 1.6), tomELine(96, 346, 118, 326, c201.sep, 1.6),
    tomERect(110, 306, 56, 40, c201.panel, c201.teal, 2.5, 4),
    tomEDot(200, 290, c201.red, 4),
    tomELine(138, 306, 200, 290, c201.sep, 1.6, '4 4'),
    tomEHalo(200, 278, 'I: the curvature centre', 10.5, c201.red),
  ], 'the curvature centre, this pose')
  // 5 sliding, circular path
  cell(274, 224, '5 · SLIDING, CIRCULAR', [
    tomECirc(392, 320, 52, 'none', c201.sep, 1.6, '5 4'),
    tomEDot(392, 320, c201.red, 4),
    tomERect(366, 296, 52, 40, c201.panel, c201.teal, 2.5, 4),
    tomEHalo(392, 286, 'I: the circle centre', 10.5, c201.red),
  ], 'the circle centre, every pose')
  // 6 the straight slider-crank
  cell(534, 224, '6 · THE PISTON CASE', [
    tomELine(554, 360, 760, 360, c201.ink, 2.5),
    tomERect(600, 314, 58, 42, c201.panel, c201.amber, 2.5, 4),
    tomELine(580, 335, 600, 335, c201.teal, 3),
    tomELine(700, 268, 700, 352, c201.sep, 1.4, '5 4'),
    tomELine(742, 268, 742, 352, c201.sep, 1.4, '5 4'),
    tomEPill(640, 286, 'I14 at \u221E', 10.5),
    tomEHalo(650, 380, 'piston in straight guides', 10, c201.mid),
  ], 'rule 3 on the engine piston')
  return tomESvg(790, 430, 'The six-cell location-rules deck: a pin joint seats its centre at the pin, a rolling wheel at the contact point, a block sliding on a straight surface sends its centre to infinity along the common normal, a block on a curved surface seats the centre of curvature for that configuration, a block on a circular guide keeps the circle centre for all configurations, and the engine piston re-applies the straight-slide rule with parallel dashed perpendiculars running to infinity.', g)
}

const tomEF4 = (): string => {
  // the Kennedy proof deck — three panels
  const g: string[] = []
  g.push(tomETxt(390, 22, 'KENNEDY\u2019S THEOREM — WHY THE THREE CENTRES MUST BE COLLINEAR', 11.5, c201.ink))
  const panel = (x: number, title: string, art: string[], verdict: string, vColor: string): void => {
    g.push(tomERect(x, 36, 246, 210, c201.white, c201.sep, 1.5, 8))
    g.push(tomETxt(x + 123, 56, title, 12, c201.tealInk, 'middle', '700'))
    g.push(...art)
    g.push(tomETxt(x + 123, 232, verdict, 10.5, vColor, 'middle', '700'))
  }
  // panel 1: three bodies, three pairwise centres
  panel(14, 'THREE BODIES, THREE CENTRES', [
    tomEPoly([[60, 150], [140, 100]], c201.teal, 3),
    tomEPoly([[140, 100], [220, 150]], c201.amber, 3),
    tomEDot(60, 150, c201.red, 4.5), tomEDot(140, 100, c201.red, 4.5), tomEDot(220, 150, c201.red, 4.5),
    tomEHalo(52, 168, 'I12', 11, c201.red), tomEHalo(140, 86, 'I23', 11, c201.red), tomEHalo(228, 168, 'I13', 11, c201.red),
    tomETxt(140, 190, 'one centre per pair — three pairs', 10.5, c201.mid),
  ], 'the claim: they share ONE line', c201.ink)
  // panel 2: I23 off the line — contradiction
  panel(272, 'IF I23 LIES OFF THE LINE', [
    tomEDot(340, 120, c201.red, 4.5), tomEDot(440, 120, c201.red, 4.5),
    tomELine(320, 120, 460, 120, c201.sep, 1.6, '5 4'),
    tomEDot(400, 190, c201.red, 4.5),
    tomEArrow(400, 190, 400, 158, c201.amber, 2),
    tomEArrow(400, 190, 432, 176, c201.teal, 2),
    tomEHalo(400, 206, 'two conflicting \u27C2 directions', 10.5, c201.red),
  ], 'one point, two velocities — impossible', c201.red)
  // panel 3: I23 on the line — both demands agree
  panel(530, 'IF I23 LIES ON THE LINE', [
    tomEDot(600, 120, c201.red, 4.5), tomEDot(700, 120, c201.red, 4.5),
    tomELine(580, 120, 740, 120, c201.sep, 1.6, '5 4'),
    tomEDot(650, 190, c201.red, 4.5),
    tomELine(650, 190, 650, 120, c201.sep, 1.6),
    tomEArrow(650, 190, 682, 178, c201.amber, 2),
    tomEHalo(650, 208, 'both \u27C2 demands agree', 10.5, c201.teal),
  ], 'one shared line — the theorem stands', c201.teal)
  return tomESvg(780, 250, 'The Kennedy proof deck: three panels — three bodies carrying three pairwise centres, the contradiction panel where an off-line centre would need two different perpendicular velocity directions at once, and the agreement panel where a centre on the line satisfies both perpendicularity demands with one shared direction.', g)
}

const tomEF5 = (): string => {
  // the circle-diagram pipeline — generic four links
  const g: string[] = []
  g.push(tomETxt(380, 22, 'THE CIRCLE DIAGRAM — EACH UNKNOWN CENTRE COMPLETES TWO TRIANGLES', 11.5, c201.ink))
  const cxc = 420, cyc = 175, r = 95
  g.push(tomECirc(cxc, cyc, r, 'none', c201.sep, 1.6))
  const p1: [number, number] = [403.5, 268.56]
  const p2: [number, number] = [326.44, 191.5]
  const p3: [number, number] = [467.5, 92.73]
  const p4: [number, number] = [492.77, 236.12]
  // known centres: solid chords 12, 23, 34, 41
  g.push(tomELine(p1[0], p1[1], p2[0], p2[1], c201.teal, 2.6))
  g.push(tomELine(p2[0], p2[1], p3[0], p3[1], c201.teal, 2.6))
  g.push(tomELine(p3[0], p3[1], p4[0], p4[1], c201.teal, 2.6))
  g.push(tomELine(p4[0], p4[1], p1[0], p1[1], c201.teal, 2.6))
  // produced lines to the two crossings (computed from the chord geometry)
  g.push(tomELine(p1[0], p1[1], 518.61, 383.67, c201.sep, 1.4, '5 4'))
  g.push(tomELine(p4[0], p4[1], 518.61, 383.67, c201.sep, 1.4, '5 4'))
  g.push(tomELine(p2[0], p2[1], 14.47, 409.9, c201.sep, 1.4, '5 4'))
  g.push(tomELine(p1[0], p1[1], 14.47, 409.9, c201.sep, 1.4, '5 4'))
  g.push(tomEDot(518.61, 383.67, c201.red, 5))
  g.push(tomEDot(14.47, 409.9, c201.orange, 5))
  g.push(tomEHalo(518.61, 404, 'I13 = crossing of 1\u20132 and 4\u20133 produced', 11, c201.red))
  g.push(tomEHalo(120, 430, 'I24 = crossing of 2\u20133 and 1\u20134 produced', 11, '#7c3aed'))
  const cxc0 = 420, cyc0 = 175, rr = 95
  for (const [i, p] of [[1, p1], [2, p2], [3, p3], [4, p4]] as [number, [number, number]][]) {
    const dx = p[0] - cxc0, dy = p[1] - cyc0, dl = Math.hypot(dx, dy)
    g.push(tomEBadge(p[0] + (dx / dl) * 20, p[1] + (dy / dl) * 20, String(i)))
    g.push(tomEDot(p[0], p[1], c201.ink, 3.5))
  }
  g.push(tomETxt(380, 452, 'solid chords = centres already known · the two dashed fans produce the crossings that seat the unknowns', 11, c201.mid))
  return tomESvg(760, 470, 'The generic circle diagram: four badged points on a circle joined by solid chords for the four known centres, with dashed produced lines fanning down to two crossings that seat the unknown centres I13 and I24, each crossing labelled with the pair of chords that produce it.', g)
}

const tomEF6 = (): string => {
  // the workshop four-bar at theta = 60 — all six centres, 2.0 px/mm
  // px = 300 + 2x, py = 500 - 2y on the pinned millimetre coordinates
  const g: string[] = []
  g.push(tomETxt(400, 22, 'THE WORKSHOP FOUR-BAR AT \u03B8 = 60\u00B0 — ALL SIX CENTRES, TO SCALE', 11.5, c201.ink))
  const A: [number, number] = [300, 500]
  const B: [number, number] = [360, 396.08]
  const C: [number, number] = [580.35, 300.97]
  const D: [number, number] = [600, 500]
  const I13: [number, number] = [556.19, 56.26]
  const I24: [number, number] = [119.23, 500]
  // ground with hatching
  g.push(tomELine(I24[0], I24[1], 660, 500, c201.ink, 3))
  for (const hx of [140, 200, 260, 320, 460, 520, 620]) g.push(tomELine(hx, 500, hx - 7, 509, c201.sep, 1.4))
  // Kennedy lines (produced)
  g.push(tomELine(A[0], A[1], I13[0], I13[1], c201.sep, 1.5, '6 4'))
  g.push(tomELine(D[0], D[1], I13[0], I13[1], c201.sep, 1.5, '6 4'))
  g.push(tomELine(C[0], C[1], I24[0], I24[1], c201.sep, 1.5, '6 4'))
  // links
  g.push(tomELine(A[0], A[1], B[0], B[1], c201.teal, 4))
  g.push(tomELine(B[0], B[1], C[0], C[1], c201.amber, 4))
  g.push(tomELine(C[0], C[1], D[0], D[1], c201.teal, 4))
  // pins
  for (const p of [A, B, C, D]) g.push(tomECirc(p[0], p[1], 7, c201.white, c201.ink, 2))
  g.push(tomEDot(A[0], A[1], c201.ink, 3.5))
  g.push(tomEDot(B[0], B[1], c201.ink, 3.5))
  g.push(tomEDot(C[0], C[1], c201.ink, 3.5))
  g.push(tomEDot(D[0], D[1], c201.ink, 3.5))
  // secondary centres
  g.push(tomEDot(I13[0], I13[1], c201.red, 5.5))
  g.push(tomEDot(I24[0], I24[1], '#7c3aed', 5.5))
  // labels
  g.push(tomEHalo(286, 520, 'A · I12 (fixed)', 11, c201.ink))
  g.push(tomEHalo(344, 384, 'B · I23 (permanent)', 11, c201.ink, 'end'))
  g.push(tomEHalo(594, 288, 'C · I34 (permanent)', 11, c201.ink))
  g.push(tomEHalo(614, 520, 'D · I14 (fixed)', 11, c201.ink, 'start'))
  g.push(tomEHalo(570, 44, 'I13 (128.0957, 221.8683)', 11, c201.red, 'start'))
  g.push(tomEHalo(150, 484, 'I24 (\u221290.3850, 0) — behind A, off the drawing', 11, '#7c3aed', 'start'))
  // angle marker at A
  g.push(tomETxt(352, 466, '60\u00B0', 10.5, c201.mid))
  // legend
  g.push(tomEPill(252, 556, 'crank AB 60 · coupler BC 120 · rocker CD 100 · ground AD 150 mm · 120 rpm', 10))
  g.push(tomEPill(618, 556, 'dashed = the two Kennedy lines that seat I13 and I24', 10))
  return tomESvg(800, 586, 'The workshop four-bar drawn to scale at sixty degrees with ground A to D hatched, crank, coupler and rocker in colour, all four pin centres badged as fixed or permanent, the secondary centre I13 seated where the two dashed Kennedy lines cross above the mechanism, and the secondary centre I24 marked on the ground line behind A outside the drawing, with register and Kennedy-line pills beneath.', g)
}

const tomEF7 = (): string => {
  // the engine slider-crank IC read — 1.15 px/mm, uniform scale
  // px = 80 + 1.15x, py = 510 - 1.15y on the pinned millimetre coordinates
  const g: string[] = []
  g.push(tomETxt(310, 22, 'THE ENGINE SLIDER-CRANK AT \u03B8 = 60\u00B0 — I14 AT INFINITY, I13 ON THE VERTICAL', 11.5, c201.ink))
  const O: [number, number] = [80, 510]
  const B: [number, number] = [108.75, 460.2]
  const A: [number, number] = [333.3, 510]
  const I13: [number, number] = [333.3, 71.28]
  // stroke line
  g.push(tomELine(40, 510, 420, 510, c201.ink, 3))
  for (const hx of [60, 130, 200, 270, 340, 400]) g.push(tomELine(hx, 510, hx - 6, 518, c201.sep, 1.3))
  // crank produced to I13 (O, B, I13 collinear — dashed beyond B)
  g.push(tomELine(O[0], O[1], B[0], B[1], c201.teal, 4))
  g.push(tomELine(B[0], B[1], I13[0], I13[1], c201.sep, 1.5, '6 4'))
  // rod
  g.push(tomELine(B[0], B[1], A[0], A[1], c201.amber, 4))
  // vertical through A up to I13
  g.push(tomELine(A[0], A[1], I13[0], I13[1], c201.sep, 1.5, '6 4'))
  // the infinity rays: perpendiculars to the stroke line are parallel
  g.push(tomELine(250, 330, 250, 505, c201.sep, 1.3, '5 4'))
  g.push(tomELine(415, 330, 415, 505, c201.sep, 1.3, '5 4'))
  g.push(tomEPill(332, 320, 'parallel \u27C2 rays \u21D2 I14 at infinity', 11))
  // pins and piston
  g.push(tomECirc(O[0], O[1], 6, c201.white, c201.ink, 2))
  g.push(tomECirc(B[0], B[1], 6, c201.white, c201.ink, 2))
  g.push(tomERect(318, 492, 30, 18, c201.panel, c201.amber, 2.2, 3))
  g.push(tomEDot(I13[0], I13[1], c201.red, 5.5))
  // velocity arrows
  g.push(tomEArrow(B[0], B[1], 78.4, 442.7, c201.teal, 2.2))
  g.push(tomEHalo(64, 436, 'vB = 1.0 m/s', 10.5, c201.teal))
  g.push(tomEArrow(A[0], A[1] - 9, 293.3, 501, c201.amber, 2.2))
  g.push(tomEHalo(296, 530, 'vA = 0.9769086 m/s toward the inner dead centre', 10.5, '#d97706'))
  // labels
  g.push(tomEHalo(66, 530, 'O', 11, c201.ink))
  g.push(tomEHalo(96, 448, 'B', 11, c201.ink, 'end'))
  g.push(tomEHalo(340, 62, 'I13 (220.2562, 381.4950)', 11, c201.red, 'start'))
  g.push(tomEHalo(352, 478, 'A (220.2562, 0)', 11, c201.ink, 'start'))
  g.push(tomEHalo(190, 470, 'rod, 12.5039\u00B0 to the stroke line', 10.5, '#d97706', 'start'))
  // read legend on the right
  g.push(tomETxt(505, 130, 'THE IC READS AT THIS POSE', 11, c201.tealInk, 'start', '700'))
  g.push(tomETxt(505, 154, 'I13B = 390.5124838 mm', 10.5, c201.ink, 'start'))
  g.push(tomETxt(505, 174, 'I13A = 381.4950017 mm', 10.5, c201.ink, 'start'))
  g.push(tomETxt(505, 194, 'vA = vB \u00D7 I13A / I13B', 10.5, c201.ink, 'start'))
  g.push(tomETxt(505, 214, '     = 1.0 \u00D7 0.9769086 m/s', 10.5, c201.ink, 'start'))
  g.push(tomETxt(505, 234, '\u03C9_rod = vB / I13B = 2.5607376 rad/s', 10.5, c201.ink, 'start'))
  g.push(tomETxt(505, 254, 'I14: at infinity (rule 3 of Figure 3)', 10.5, '#7c3aed', 'start'))
  return tomESvg(760, 560, 'The engine slider-crank at sixty degrees to scale: crank O to B with the pin velocity arrow, rod B to A meeting the hatched stroke line at twelve point five degrees, the piston block at A with its velocity arrow toward the inner dead centre, the dashed crank line produced to the red instant centre I13 high on the vertical through A, two parallel dashed perpendiculars below labelling I14 at infinity, and a legend panel listing the pinned reads.', g)
}

// ------------------------------------------------------------------
// solution figures tomES1..tomES2 (exercise solutions)
// ------------------------------------------------------------------
const tomES1 = (): string => {
  // the circle diagram mapped onto the carried four-bar (the same honest
  // chord geometry as Figure 5, annotated with the mechanism's labels)
  const g: string[] = []
  g.push(tomETxt(380, 22, 'THE CIRCLE DIAGRAM ON THE WORKSHOP FOUR-BAR — THE TWO TRIANGLE COMPLETIONS', 11.5, c201.ink))
  g.push(tomECirc(420, 175, 95, 'none', c201.sep, 1.6))
  const p1: [number, number] = [403.5, 268.56]
  const p2: [number, number] = [326.44, 191.5]
  const p3: [number, number] = [467.5, 92.73]
  const p4: [number, number] = [492.77, 236.12]
  g.push(tomELine(p1[0], p1[1], p2[0], p2[1], c201.teal, 2.6))
  g.push(tomELine(p2[0], p2[1], p3[0], p3[1], c201.teal, 2.6))
  g.push(tomELine(p3[0], p3[1], p4[0], p4[1], c201.teal, 2.6))
  g.push(tomELine(p4[0], p4[1], p1[0], p1[1], c201.teal, 2.6))
  g.push(tomELine(p1[0], p1[1], 518.61, 383.67, c201.sep, 1.4, '5 4'))
  g.push(tomELine(p4[0], p4[1], 518.61, 383.67, c201.sep, 1.4, '5 4'))
  g.push(tomELine(p2[0], p2[1], 14.47, 409.9, c201.sep, 1.4, '5 4'))
  g.push(tomELine(p1[0], p1[1], 14.47, 409.9, c201.sep, 1.4, '5 4'))
  g.push(tomEDot(518.61, 383.67, c201.red, 5))
  g.push(tomEDot(14.47, 409.9, c201.orange, 5))
  g.push(tomEHalo(518.61, 402, 'I13', 12, c201.red, 'middle', '700'))
  g.push(tomEHalo(38, 430, 'I24', 12, '#7c3aed', 'middle', '700'))
  const cxc1 = 420, cyc1 = 175
  for (const [i, p] of [[1, p1], [2, p2], [3, p3], [4, p4]] as [number, [number, number]][]) {
    const dx = p[0] - cxc1, dy = p[1] - cyc1, dl = Math.hypot(dx, dy)
    g.push(tomEBadge(p[0] + (dx / dl) * 20, p[1] + (dy / dl) * 20, String(i)))
    g.push(tomEDot(p[0], p[1], c201.ink, 3.5))
  }
  g.push(tomETxt(424, 288, '1 ground', 10.5, c201.mid, 'start'))
  g.push(tomETxt(306, 186, '2 crank', 10.5, c201.mid, 'end'))
  g.push(tomETxt(478, 86, '3 coupler', 10.5, c201.mid, 'start'))
  g.push(tomETxt(512, 244, '4 rocker', 10.5, c201.mid, 'start'))
  g.push(tomERect(300, 448, 460, 42, c201.panel, c201.sep, 1.2, 6))
  g.push(tomETxt(530, 464, 'chord 1\u20132 carries line I12\u2013I23 (pins A\u2013B); chord 4\u20133 carries line I14\u2013I34 (pins D\u2013C);', 10.5, c201.ink))
  g.push(tomETxt(530, 480, 'their crossing seats I13 \u2014 and chord 2\u20133 with chord 1\u20134 seat I24 the same way', 10.5, c201.ink))
  return tomESvg(760, 500, 'The circle diagram mapped onto the workshop four-bar: badged points one to four labelled ground, crank, coupler and rocker, solid chords for the four pin centres, dashed produced lines fanning to the crossings that seat I13 on the right and I24 on the left, and a panel stating which chord pairs complete which triangles.', g)
}

const tomES2 = (): string => {
  // the I24 ratio-road strip — the two readings agreeing
  const g: string[] = []
  g.push(tomETxt(380, 22, 'THE I24 RATIO ROAD — TWO READINGS, ONE SPEED', 11.5, c201.ink))
  const y0 = 118
  g.push(tomELine(60, y0, 470, y0, c201.ink, 3))
  for (const hx of [80, 140, 200, 260, 320, 380, 440]) g.push(tomELine(hx, y0, hx - 6, y0 + 8, c201.sep, 1.3))
  g.push(tomEDot(120, y0, '#7c3aed', 5.5))
  g.push(tomEDot(246.54, y0, c201.ink, 4.5))
  g.push(tomEDot(456.54, y0, c201.ink, 4.5))
  g.push(tomEHalo(120, y0 - 14, 'I24', 11.5, '#7c3aed', 'middle', '700'))
  g.push(tomEHalo(246.54, y0 + 24, 'A (I12)', 11, c201.ink))
  g.push(tomEHalo(456.54, y0 + 24, 'D (I14)', 11, c201.ink))
  // span brackets
  g.push(tomEArrow(120, y0 - 34, 246.54, y0 - 34, c201.teal, 1.8))
  g.push(tomEHalo(183, y0 - 42, 'I24A = 90.3849660 mm', 10.5, c201.teal))
  g.push(tomEArrow(120, y0 + 44, 456.54, y0 + 44, '#7c3aed', 1.8))
  g.push(tomEHalo(288, y0 + 62, 'I24D = 240.3849660 mm', 10.5, '#7c3aed'))
  // the two read boxes
  g.push(tomERect(492, 60, 276, 64, c201.white, c201.teal, 1.8, 8))
  g.push(tomETxt(630, 82, 'read as a point of the crank', 10.5, c201.tealInk, 'middle', '700'))
  g.push(tomETxt(630, 102, 'v(I24) = \u03C92 \u00D7 I24A', 10.5, c201.ink))
  g.push(tomETxt(630, 118, '= 1.1358110 m/s', 10.5, c201.ink))
  g.push(tomERect(492, 136, 276, 64, c201.white, '#7c3aed', 1.8, 8))
  g.push(tomETxt(630, 158, 'read as a point of the rocker', 10.5, c201.tealInk, 'middle', '700'))
  g.push(tomETxt(630, 178, 'v(I24) = \u03C94 \u00D7 I24D', 10.5, c201.ink))
  g.push(tomETxt(630, 194, '= 1.1358110 m/s', 10.5, c201.ink))
  g.push(tomEPill(630, 226, 'one shared point \u21D2 one shared speed — machine precision', 11))
  return tomESvg(780, 250, 'The I24 ratio-road strip: the ground line with I24, pin A and pin D spaced to scale, span arrows of ninety point three eight five and two hundred forty point three eight five millimetres, two read boxes computing the shared point speed as omega2 times I24A and omega4 times I24D, both landing on 1.1358110 metres per second, and an equality pill beneath.', g)
}

// ------------------------------------------------------------------
// the lesson export — seat 2.1
// ------------------------------------------------------------------
export const lessonTom201: Lesson = {
  id: 'tom-instantaneous-centre-method',
  number: '2.1',
  title: 'The Instantaneous-Centre Method',
  concepts: [
    'instantaneous centre',
    'virtual centre',
    "Kennedy's three-centres theorem",
    'primary and secondary centres',
    'circle diagram',
    'velocity read v = \u03C9 \u00D7 r',
    'location rules',
    'angular-velocity ratio theorem',
  ],
  objectives: [
    'Explain why every rigid link in plane motion is rotating about some definite point at every instant, and read any point velocity as \u03C9 times the distance to that point.',
    'Count the instantaneous centres of any planar chain by the pair-counting law N = n(n\u22121)/2 and classify them as fixed, permanent or neither.',
    'Seat a centre directly from a pin, a rolling contact or a sliding contact, including the straight-slide case whose centre sits at infinity.',
    'State and prove Kennedy\u2019s three-centres-in-line theorem from the shared-velocity argument.',
    'Work the circle diagram to locate every secondary centre of a four-bar from the four pin centres alone.',
    'Measure the full velocity field of a four-bar and a slider-crank by instantaneous centres and cross-check the reads by two independent roads.',
  ],
  prerequisites: ['tom-four-bar-family-grashof-law'],
  sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'metu-ocw-me301-velocity'],
  blocks: [
    { kind: 'heading', text: 'From Classifying to Measuring' },
    { kind: 'para', text: 'Chapter 1 taught you to LOOK at a mechanism: to count its links, name its pairs, test its mobility and file it among the four-bars and the slider-cranks. That vocabulary was the price of admission; this chapter pays the dividend. We now MEASURE the mechanism: given the crank turning at a definite speed, we ask how fast every other point moves — the rocker pin, the coupler midpoint, the piston itself. The question sounds like calculus, and the analytic road of chapter 1\u2019s piston law indeed answers it for one special machine. The two graphical roads of this chapter answer it for ANY planar mechanism, drawn to scale, with ruler and compass arithmetic.' },
    { kind: 'para', text: 'The first road is the instantaneous-centre method. Its central claim is almost outrageous in its simplicity: at every instant of its motion, ANY rigid link in plane motion — however complicated its path looks — is rotating about some definite point. Find that point, read every velocity off it by one multiplication, and the whole velocity field of the mechanism falls out. The workshop four-bar of chapter 1 (crank AB 60 mm, coupler BC 120, rocker CD 100, ground AD 150, crank at 120 rpm) will serve as the running machine: its crank pins turn, its rocker swings, and by the end of this lesson you will be able to read the rocker\u2019s angular speed to seven decimals without solving a single equation.' },
    { kind: 'callout', tone: 'insight', title: 'Two roads, one answer', text: 'This lesson builds the instantaneous-centre road; lesson 2.2 builds the relative-velocity polygon road. They share no machinery — one locates points and multiplies distances, the other adds and subtracts vectors — yet both must land on the SAME seven-decimal numbers for the SAME machines. That agreement is the strongest internal audit this book owns: when two independent constructions agree to machine precision, the numbers are not luck. Watch for the two-methods witness at \u03C93 = 3.8430951 rad/s and \u03C94 = 4.7249668 rad/s.' },
    { kind: 'heading', text: 'Any Plane Motion Is, for an Instant, a Rotation' },
    { kind: 'para', text: 'Take a rigid link moving in the plane in the most general way — sliding, turning, both at once. Freeze one instant of time. The claim of this section is that AT that instant, the velocities of the link\u2019s points are exactly those of a pure rotation about some point I: each point moves perpendicular to the line joining it to I, with speed proportional to its distance from I. The point I is called the INSTANTANEOUS CENTRE (or virtual centre) of the link for that instant. A heartbeat later the link may rotate about a different point — I generally moves — but within the instant, the rotation model is exact, not an approximation.' },
    { kind: 'para', text: 'Why must such a point exist? Consider two points A and B of the link whose velocities vA and vB are known in direction. Because the link is rigid, the velocities cannot carry A toward or away from B along the line AB — any such component would stretch or compress the link. So each velocity has its along-the-link component cancelled: vA makes angle \u03B1 with AB and vB makes angle \u03B2, and rigidity forces the along-AB reads to match. The perpendicularity structure that remains is precisely the fingerprint of a rotation. The derivation below makes it a theorem.' },
    { kind: 'derivation', title: 'The velocity read v = \u03C9 \u00B7 AI', statement: 'Let A and B be two points of a rigid link in plane motion, their velocity directions known. Draw the line through A perpendicular to vA and the line through B perpendicular to vB; let them meet at I. Then every point P of the link moves perpendicular to PI with speed \u03C9 \u00B7 PI, where \u03C9 is one common angular rate.', steps: [
      { label: 'Rigidity along the link', formula: 'v_A\\cos\\alpha = v_B\\cos\\beta', explanation: 'The components of vA and vB along the link AB must agree — any difference would change the distance AB and break rigidity. Here \u03B1 and \u03B2 are the angles the two velocities make with AB.' },
      { label: 'Both perpendiculars seat one point', formula: 'AI \\perp v_A,\\quad BI \\perp v_B', explanation: 'The perpendicular through A to vA and the perpendicular through B to vB meet at I (parallel case deferred to the slider rule below). I is the candidate rotation centre.' },
      { label: 'Read the speeds off I', formula: 'v_A = \\omega\\cdot AI,\\quad v_B = \\omega\\cdot BI', explanation: 'Rotating about I at rate \u03C9 gives each point speed \u03C9 times its distance from I, directed perpendicular to the join. Substituting these reads into the rigidity identity: \u03C9\u00B7AI\u00B7cos\u03B1 = \u03C9\u00B7BI\u00B7cos\u03B2 — which holds by the construction of the two perpendiculars.' },
      { label: 'One \u03C9 for the whole link', formula: '\\frac{v_A}{AI} = \\frac{v_B}{BI} = \\omega', explanation: 'The same \u03C9 serves every point — so once I is located and ONE velocity is known, every other velocity follows by proportion alone. This is the velocity read this chapter runs on.' },
    ], result: 'Every point P of the link satisfies v = \u03C9 \u00B7 (distance P to I), directed perpendicular to PI. The instantaneous centre converts a velocity problem into one multiplication per point.' },
    { kind: 'callout', tone: 'warn', title: 'The centre is virtual — it need not lie on the link', text: 'I is a point of the PLANE, not a point of the link. For a rolling wheel it lands on the rim (a material point); for a connecting rod it floats in the air beside the rod; and for a sliding block it runs away to infinity entirely. Nothing in the derivation requires I to be material — only that the perpendiculars through known velocity directions meet there. When a worked read in this lesson seats I24 at 90.385 mm BEHIND the frame pin A, off the physical drawing, that is the virtuality doing honest work, not an error to be rounded away.' },
    { kind: 'heading', text: 'Counting the Centres: the Pair Law' },
    { kind: 'para', text: 'An instantaneous centre belongs to a PAIR of links: I12 is the point about which links 1 and 2 rotate relative to each other. So the census question is a counting question — how many pairs can you draw from n links? The first link pairs with n\u22121 others, the second with n\u22122 new ones, and so on: N = (n\u22121) + (n\u22122) + \u2026 + 1 = n(n\u22121)/2. Figure 1 draws the counting complete: three links give 3 chords, four give 6, six give 15. No centre hides.' },
    { kind: 'figure', caption: 'Figure 1 — the counting law N = n(n\u22121)/2 drawn complete: for n = 3, 4 and 6 links, every pairwise chord is drawn, and the chord count IS the centre count — 3, 6 and 15.', svg: tomEF1() },
    { kind: 'para', text: 'For the carried workshop four-bar the census reads n = 4, so N = 4\u00D73/2 = 6 centres. Four of them are gifts: the frame pins. I12 sits at A (ground-crank), I23 at B (crank-coupler), I34 at C (coupler-rocker), I14 at D (ground-rocker) — each pin joins two links that share that exact point, so the centre is the pin axis itself. The remaining two, I13 (ground-coupler) and I24 (crank-rocker), join links that touch NOWHERE — they are the honest finds of this lesson, and sections below seat them by construction. The table files all six.' },
    { kind: 'table', caption: 'The workshop four-bar\u2019s six instantaneous centres — four seated by pins, two to be constructed.', head: ['Centre', 'Pair of links', 'Joins', 'Seat', 'Type'], rows: [
      ['I12', 'ground \u00D7 crank', 'nothing — the crank is pinned', 'pin axis A', 'fixed · primary'],
      ['I23', 'crank \u00D7 coupler', 'pin B', 'pin axis B', 'permanent · primary'],
      ['I34', 'coupler \u00D7 rocker', 'pin C', 'pin axis C', 'permanent · primary'],
      ['I14', 'ground \u00D7 rocker', 'pin D', 'pin axis D', 'fixed · primary'],
      ['I13', 'ground \u00D7 coupler', 'nothing — they never touch', 'line AB \u00D7 line DC', 'secondary'],
      ['I24', 'crank \u00D7 rocker', 'nothing — they never touch', 'line BC \u00D7 line AD', 'secondary'],
    ] },
    { kind: 'heading', text: 'Fixed, Permanent, Neither' },
    { kind: 'para', text: 'The six centres do not all behave alike, and the differences matter when you audit a construction. A FIXED centre stays at the same spot of the plane in every configuration — the frame pins I12 and I14 are fixed because the ground never moves. A PERMANENT centre rides the mechanism but stays at its joint pin for every configuration — I23 and I34 move WITH their pins yet never leave them. A centre that is neither fixed nor permanent is configuration-dependent: I13 and I24 relocate with every crank angle, floating wherever the Kennedy lines seat them. The classification is worth a name: fixed and permanent centres are PRIMARY — readable straight off the drawing — while the rest are SECONDARY and must be earned by construction.' },
    { kind: 'figure', caption: 'Figure 2 — the three centre types. Fixed: parked at a frame pin over hatched ground. Permanent: riding a moving joint pin. Neither: floating off both its links, located only by construction. Primary = fixed + permanent; secondary = neither.', svg: tomEF2() },
    { kind: 'para', text: 'The primary/secondary split is also a workload split. A mechanism with n links always shows its primary centres on the drawing — count the frame pins (fixed) and the joint pins among moving links (permanent). Everything else is secondary, and the whole craft of sections to come is a machine for finding secondary centres from primary ones. For the four-bar the split is 4 primary + 2 secondary; for a six-link chain the census grows to 15 and the secondary share grows faster than the primary — which is exactly why the Kennedy machinery of the next sections pays for itself.' },
    { kind: 'heading', text: 'Locating Centres: the Location Rules' },
    { kind: 'para', text: 'Some centres need no Kennedy construction at all — the CONTACT GEOMETRY seats them directly. The rules descend straight from the velocity read. At a PIN JOINT the two links share a material point moving with one common velocity, so the centre is the pin axis itself (rule 1). At a PURE ROLLING contact the touching points of roller and race share one instantaneous velocity — zero, if the race is the ground — so the contact point itself is the centre (rule 2). A SLIDING contact is subtler: the block\u2019s points all move along the surface, their velocity directions are all parallel, and the perpendiculars through them are therefore parallel too — they meet at infinity along the common normal (rule 3). Two refinements complete the set: if the sliding surface is curved, the common normal still passes through the centre of curvature of the contact configuration, seating the centre THERE (rule 4); and if the sliding path is itself a circle of fixed radius, that circle\u2019s centre seats the centre for ALL configurations (rule 5). Figure 3 draws all five plus the engine application.' },
    { kind: 'figure', caption: 'Figure 3 — the location-rules deck. Rule 1 pins, rule 2 rolls, rule 3 slides straight to infinity along the common normal, rule 4 seats the centre of curvature for a curved slide, rule 5 keeps the circle centre for a circular guide, and cell 6 applies rule 3 to the engine piston — the I14-at-infinity case worked in Figure 7.', svg: tomEF3() },
    { kind: 'para', text: 'Rule 3 deserves a second read because it powers the chapter\u2019s most famous read. A piston moving in straight guides translates: every point of the piston block has the SAME velocity — same size, same direction (along the stroke line). Perpendiculars to one direction, drawn through different points, are parallel lines; parallel lines meet at infinity; so the ground-piston centre I14 sits at infinity along the stroke line\u2019s normal — equivalently, the link \u201Crotates about infinity\u201D, which is the precise statement that it translates. When section below works the engine slider-crank, this rule converts a scary case into the easiest centre in the mechanism.' },
    { kind: 'callout', tone: 'exam', title: 'The rules are the exam\u2019s favourite one-liners', text: 'GATE papers love the three sliding cases precisely because they separate memorised slogans from understood geometry. The honest summary: straight surface → centre at infinity ALONG THE COMMON NORMAL; curved surface → at the configuration\u2019s centre of curvature; circular guide → at the circle\u2019s centre, every configuration. Option lists that swap \u201Cinfinity\u201D between the straight and circular cases, or that drop the \u201Calong the normal\u201D qualifier, are the standard traps — Figure 3 is the antidote.' },
    { kind: 'heading', text: 'Kennedy\u2019s Theorem: Three Centres, One Line' },
    { kind: 'para', text: 'The location rules seat primary centres; Kennedy\u2019s theorem is the engine that seats the rest. For any THREE bodies in plane motion — call them 1, 2, 3 — the theorem says: the three pairwise instantaneous centres I12, I23 and I13 lie on ONE straight line. It costs one figure and three sentences to prove, and the proof is worth walking because it is the shared-velocity idea wearing working clothes.' },
    { kind: 'derivation', title: 'Kennedy\u2019s three-centres-in-line theorem', statement: 'Let three bodies move in the plane with pairwise centres I12, I23 and I13. Then the three points are collinear.', steps: [
      { label: 'I13 is shared by bodies 1 and 3', explanation: 'As a point rigidly attached to body 1, the centre I13 can only move perpendicular to the line joining it to I12 — body 1 rotates about I12, so every point of body 1 obeys that perpendicularity.' },
      { label: 'The same point belongs to body 3', explanation: 'As a point rigidly attached to body 3, I13 must ALSO move perpendicular to the line joining it to I23 — body 3 rotates about I23, and the demand applies to every point of body 3, I13 included.' },
      { label: 'One point, one velocity', explanation: 'I13 is one physical point of the plane with ONE velocity. If it lay off the line I12\u2013I23, the two perpendicularity demands would point in different directions — two conflicting velocities at one point, which is impossible. Both demands agree only when I13 lies ON the line through I12 and I23, where the two perpendiculars coincide.' },
    ], result: 'I12, I23 and I13 are collinear. Permuting the labels gives the same verdict for every triple — the three pairwise centres of any three plane bodies share one line.' },
    { kind: 'figure', caption: 'Figure 4 — the Kennedy proof deck. Panel 1: three bodies carry three pairwise centres. Panel 2: a centre off the line would need two conflicting perpendicular velocity directions at one point — impossible. Panel 3: on the line, both demands agree in one shared direction.', svg: tomEF4() },
    { kind: 'para', text: 'Notice what the proof did NOT use: no link lengths, no speeds, no angles. Kennedy\u2019s theorem is pure constraint geometry, which is why it holds for every configuration of every planar mechanism — the line through I12 and I23 moves with the mechanism, and I13 rides that line wherever the mechanism takes it. Pair it with the counting law and the primary centres, and the secondary-centre problem becomes a straightedge exercise: each unknown centre lies on TWO Kennedy lines at once, and the crossing seats it.' },
    { kind: 'heading', text: 'The Circle Diagram: a Machine for Secondary Centres' },
    { kind: 'para', text: 'The bookkeeping for \u201Cwhich two Kennedy lines seat which centre\u201D deserves a diagram, and the classical one is the CIRCLE DIAGRAM. Draw n points on a circle — point i stands for link i — and join two points by a SOLID chord when their centre is known, by nothing yet when it is not. Each unknown centre completes two triangles of chords: I13, for instance, lies on the line through I12 and I23 (Kennedy on bodies 1, 2, 3) AND on the line through I14 and I34 (Kennedy on bodies 3, 4, 1) — so on the diagram it is seated by producing chord 1\u20132 and chord 4\u20133 to their crossing. Figure 5 draws the pipeline on four generic links; the dashed fans run to the two crossings that seat the two unknowns of a four-bar.' },
    { kind: 'figure', caption: 'Figure 5 — the generic circle diagram. Solid chords: the four known pin centres. Each dashed fan produces a pair of chords to a crossing: I13 from chords 1\u20132 and 4\u20133, I24 from chords 2\u20133 and 1\u20134. Every unknown centre completes the two Kennedy triangles that share its pair.', svg: tomEF5() },
    { kind: 'para', text: 'The recipe generalises to any chain. To seat Iik: list the two triples that CONTAIN the pair (i, k) — here (1,2,3) and (3,4,1) for I13 — read off each triple\u2019s line of two known centres, and cross the lines. For chains richer than four links the same two-triangle completion repeats; the circle keeps the bookkeeping honest because every Kennedy triple appears as a triangle on it. One warning the diagram cannot carry: the crossing may land anywhere in the plane — on a link, off the drawing, or at infinity if the two produced lines run parallel. The construction does not care where your paper ends.' },
    { kind: 'heading', text: 'Worked Example A — the Four-Bar\u2019s Full Velocity Field' },
    { kind: 'para', text: 'Now the machinery earns its keep on the carried machine. The workshop four-bar: ground AD = 150 mm along the +x line, crank AB = 60, coupler BC = 120, rocker CD = 100, crank angle \u03B8 = 60\u00B0 from AD, crank speed 120 rpm. The engine arithmetic first: \u03C92 = 2\u03C0 \u00D7 120/60 = 12.5663706 rad/s, and the crank pin\u2019s speed is vB = \u03C92 \u00D7 AB = 12.5663706 \u00D7 0.060 m = 0.7539822 m/s, directed perpendicular to AB — the ONE seed velocity every other read will descend from. The configuration solves by circle intersection: B sits at (30, 51.9615242) mm and C at (140.1751063, 99.5161869) mm; the coupler and rocker closure checks re-verify to 120 and 100 mm exactly.' },
    { kind: 'figure', caption: 'Figure 6 — the workshop four-bar at \u03B8 = 60\u00B0, to scale, with all six centres. Four pins seat the primary centres; the dashed Kennedy lines (line AB produced and line DC produced for I13; line BC produced onto the ground line for I24) seat the two secondary centres — I13 above the mechanism at (128.0957, 221.8683) mm, I24 on the ground line at (\u221290.3850, 0) mm, behind A and off the physical linkage.', svg: tomEF6() },
    { kind: 'example', title: 'Seating the six centres and reading the field', steps: [
      'The four primary centres are the pins: I12 at A(0, 0), I23 at B(30, 51.9615242), I34 at C(140.1751063, 99.5161869), I14 at D(150, 0) — all millimetres.',
      'Now seat I13 by Kennedy on bodies 1, 2, 3: it lies on line I12\u2013I23, which is the crank line AB produced; by Kennedy on bodies 3, 4, 1 it also lies on line I34\u2013I14, the rocker line DC produced. Crossing the two lines: I13 = (128.0957029, 221.8682657) mm — above the mechanism.',
      'Seat I24 the same way: Kennedy on bodies 2, 3, 4 puts it on line I23\u2013I34 (the coupler line BC produced); Kennedy on bodies 1, 2, 4 puts it on line I12\u2013I14 (the ground line AD itself). The coupler line crosses the ground line at I24 = (\u221290.3849660, 0) mm — 90.385 mm BEHIND A, outside the drawing. The centre exists; the paper merely ends.',
      'Check the seating geometry: the distance from I13 to B is 196.1914059 mm and from I13 to C is 122.9469120 mm — the two radii the coupler\u2019s pins ride at this instant.',
      'Take the seed read: vB = 0.7539822 m/s at B, a distance I13B = 196.1914059 mm = 0.1961914 m from I13. The coupler rotates about I13 at \u03C93 = vB / I13B = 0.7539822 / 0.1961914059 = 3.8430951 rad/s.',
      'Now read C as a point of the coupler: vC = \u03C93 \u00D7 I13C = 3.8430951 \u00D7 0.1229469120 m = 0.4724967 m/s, perpendicular to the line I13\u2013C.',
      'C is ALSO the rocker\u2019s pin, and the rocker rotates about the fixed centre D: \u03C94 = vC / CD = 0.4724967 / 0.100 m = 4.7249668 rad/s. Every velocity in the linkage is now known from one seed multiplication chain.',
    ], answer: 'I13 = (128.0957029, 221.8682657) mm; I24 = (\u221290.3849660, 0) mm; \u03C93 = 3.8430951 rad/s; vC = 0.4724967 m/s; \u03C94 = 4.7249668 rad/s.' },
    { kind: 'para', text: 'Linger on the I24 seating, because it carries the lesson\u2019s honesty in one dot. The coupler line BC, produced BACKWARD past B, meets the ground line 90.385 mm behind A — nowhere near the physical linkage, and a student drawing quickly at small scale would swear the lines did not cross within the sheet. The mechanism does not consult the sheet: crank and rocker genuinely rotate relative to each other about that point at this instant, and the next section\u2019s cross-check will extract real, agreeing numbers from it. Virtual centres off the drawing are normal engineering, not errors.' },
    { kind: 'heading', text: 'The I24 Ratio Road: the Cross-Check' },
    { kind: 'para', text: 'A good construction audits itself, and I24 offers a second, independent road to \u03C94 that never touches I13. The crank rotates about A at \u03C92, so ANY point rigidly attached to the crank — I24 included, virtual though it is — moves with speed \u03C92 times its distance from A. The rocker rotates about D at \u03C94, so the SAME point, read as a point of the rocker, must move with speed \u03C94 times its distance from D. One point, one velocity, two reads: the equality is a cross-check, and rearranged it is the ANGULAR-VELOCITY RATIO THEOREM in action.' },
    { kind: 'table', caption: 'The I24 ratio road — two independent reads of one virtual point\u2019s speed, agreeing to machine precision.', head: ['Road', 'Read', 'Arithmetic', 'Result'], rows: [
      ['as a point of the crank (2)', 'v(I24) = \u03C92 \u00D7 I24A', '12.5663706 \u00D7 0.0903849660 m', '1.1358110 m/s'],
      ['as a point of the rocker (4)', 'v(I24) = \u03C94 \u00D7 I24D', '4.7249668 \u00D7 0.2403849660 m', '1.1358110 m/s'],
      ['the ratio theorem', '\u03C94 = \u03C92 \u00D7 I24A / I24D', '12.5663706 \u00D7 90.3849660 / 240.3849660', '4.7249668 rad/s'],
    ] },
    { kind: 'para', text: 'Both reads land on 1.1358110 m/s — agreement at the seventh decimal, from constructions that share nothing but the seating lines. The third row is the theorem doing the forward job: divide the two distance reads and \u03C94 falls out without ever locating I13. This is the two-road honesty the book runs on: the IC method built its answer twice, once through the coupler\u2019s centre and once through the crank-rocker centre, and the numbers met.' },
    { kind: 'heading', text: 'Worked Example B — the Slider-Crank and the Infinite Centre' },
    { kind: 'para', text: 'The second carried machine adds the infinity case to the field. The engine slider-crank from chapter 1: crank r = 50 mm, rod l = 200 mm (\u03BB = 0.25), \u03B8 = 60\u00B0, \u03C9 = 20 rad/s. The geometry: B = (25, 43.3012702) mm, the rod leans \u03C6 = 12.5039166\u00B0 to the stroke line, and the piston pin sits at A = (220.2562419, 0) mm. The seed velocity is exact: vB = \u03C9 \u00D7 r = 20 \u00D7 0.050 = 1.0 m/s, perpendicular to the crank.' },
    { kind: 'figure', caption: 'Figure 7 — the engine slider-crank IC read at \u03B8 = 60\u00B0, to scale. The straight-slider rule (Figure 3, cell 6) seats I14 at infinity: the parallel dashed rays are perpendiculars to the stroke line that never meet. I13 seats at the crossing of the produced crank line and the vertical through A, at (220.2562, 381.4950) mm, and the velocity arrows carry the seed read to the piston.', svg: tomEF7() },
    { kind: 'example', title: 'Reading the piston speed through an infinite centre', steps: [
      'Seat the primary centres: I12 at O (the crank\u2019s ground pin), I23 at B (crank-rod), I34 at A (rod-piston).',
      'Seat I14 by rule 3 of the location deck: the piston slides in straight guides, so every piston point shares one velocity along the stroke line; their perpendiculars are parallel and meet at infinity — I14 is at infinity along the stroke line.',
      'Seat I13 by Kennedy: on bodies 1, 2, 3 it lies on the line I12\u2013I23 — the crank line produced; on bodies 3, 4, 1 it lies on the line I34\u2013I14 — and a line through a finite point toward an infinite centre is the DIRECTION perpendicular to the stroke line, i.e. the vertical through A. The crank line crosses the vertical through A at I13 = (220.2562419, 381.4950017) mm.',
      'Read the distances: I13B = 390.5124838 mm = 0.3905124838 m; I13A = 381.4950017 mm = 0.3814950017 m.',
      'Take the rod\u2019s spin from the seed: \u03C9_rod = vB / I13B = 1.0 / 0.3905124838 = 2.5607376 rad/s.',
      'Read the piston pin as a point of the rod: vA = \u03C9_rod \u00D7 I13A = 2.5607376 \u00D7 0.3814950017 = 0.9769086 m/s, along the stroke line toward the inner dead centre.',
      'Check by the chapter 1 analytic road: differentiating the exact piston law x(\u03B8) and multiplying by \u03C9 gives dx/d\u03B8 \u00D7 \u03C9 = 0.9769086 m/s at \u03B8 = 60\u00B0 — machine-precision agreement between the graphical and analytic roads.',
    ], answer: 'I13 = (220.2562419, 381.4950017) mm; \u03C9_rod = 2.5607376 rad/s; vA = 0.9769086 m/s toward the inner dead centre — the IC road and the analytic piston law agree to seven decimals.' },
    { kind: 'heading', text: 'The Angular-Velocity Ratio Theorem' },
    { kind: 'para', text: 'The I24 road of Worked Example A generalises into one sentence worth memorising: for any two links x and y, their angular speeds stand in the ratio of the distances of their common centre Ixy from the two links\u2019 own centres. Formally, \u03C9x/\u03C9y = (distance from Ixy to y\u2019s centre)/(distance from Ixy to x\u2019s centre) — for the carried four-bar, \u03C92/\u03C94 = I24D/I24A, and the arithmetic row of the check table confirmed it. The theorem is the ratio form of the shared-point argument: the common centre is ONE point with ONE speed, so the two multiplications \u03C9x \u00D7 (its distance from x\u2019s centre) and \u03C9y \u00D7 (its distance from y\u2019s centre) must return the same number.' },
    { kind: 'formula', name: 'The velocity read', latex: 'v = \\omega\\cdot (\\text{distance to } I)', note: 'every point of a link rotating about its instantaneous centre I; direction perpendicular to the join. The one multiplication the whole method runs on.' },
    { kind: 'formula', name: 'The counting law', latex: 'N = \\frac{n(n-1)}{2}', note: 'a planar chain of n links owns exactly N instantaneous centres — one per pair of links. Four-bar: 6; six-link chain: 15.' },
    { kind: 'formula', name: 'The angular-velocity ratio theorem', latex: '\\frac{\\omega_x}{\\omega_y} = \\frac{d(I_{xy},\\,y\\text{\\u2019s centre})}{d(I_{xy},\\,x\\text{\\u2019s centre})}', note: 'the ratio road: read two distances off the drawing, divide, and the speed ratio falls out — worked as the I24 cross-check above.' },
    { kind: 'callout', tone: 'warn', title: 'The honest scoping: fast, but it wants a scale drawing', text: 'The instantaneous-centre method is FAST when it is available — six centres, two crossings, one multiplication chain. But look at what it consumed: a configuration drawn carefully to scale. The distances I13B, I13C, I24A, I24D are MEASURED off the paper, so the method\u2019s accuracy is the drawing\u2019s accuracy, and a new pose means a new drawing. The relative-velocity method of lesson 2.2 lifts that burden — it computes for any configuration from link lengths and angles alone — at the price of a polygon construction. The two roads answer the same question; the exam asks both.' },
    { kind: 'para', text: 'One more habit before the exercises: NAME the speeds you did not compute. The field of Worked Example A is complete — crank pin, rocker pin, both angular speeds — but the coupler\u2019s midpoint or any other interior point is a two-line away: it rides the coupler, so it rotates about I13 at \u03C93, and its speed is \u03C93 times its own distance from I13. Lesson 2.2\u2019s velocity image will make that read one straightedge stroke; for now, the distance rule is enough. The exercises run the same machinery on scaled registers, new poses supplied honestly by proportion, and one design read — the kind GATE hides in the last question of a set.' },
    { kind: 'terms', items: [
      { term: 'instantaneous centre', def: 'the point I about which a link in plane motion rotates AT one instant; every point of the link moves perpendicular to its join to I with speed \u03C9 \u00D7 distance. Virtual: it need not be material or even near the linkage.' },
      { term: 'virtual centre', def: 'the same point under its other name — emphasising that \u201Ccentre of rotation\u201D describes the instantaneous velocity field, not a physical pivot.' },
      { term: 'fixed centre', def: 'an instantaneous centre that never moves in the plane — every frame pin. Primary by birth.' },
      { term: 'permanent centre', def: 'a centre that rides the mechanism but stays at its joint pin in every configuration — the pin joining two moving links. Primary by birth.' },
      { term: 'secondary centre', def: 'a centre that is neither fixed nor permanent — configuration-dependent, seated by Kennedy construction (circle diagram or direct line crossings).' },
      { term: 'Kennedy\u2019s theorem', def: 'the three pairwise instantaneous centres of any three bodies in plane motion are collinear; the seating engine for every secondary centre.' },
      { term: 'circle diagram', def: 'the bookkeeping figure: n points on a circle, solid chords for known centres, each unknown centre seated at the crossing of the two chords produced — the two Kennedy triangles sharing its pair.' },
      { term: 'angular-velocity ratio theorem', def: '\u03C9x/\u03C9y = the ratio of Ixy\u2019s distances from the two links\u2019 reference centres; the shared-point argument rearranged into a division.' },
    ] },
    { kind: 'exercises', title: 'Exercises — the centre habit on fresh reads', sets: [
      { level: 'L1', questions: [
        { q: 'Define the instantaneous centre of a link in plane motion, and state the velocity read that follows from it.', solution: [
          'Split the definition into its two claims.',
          'Take the first: at any instant, a rigid link in plane motion rotates about SOME definite point I of the plane — the instantaneous (virtual) centre for that instant.',
          'Now the second: I need not be a material point of the link — it may float beside the linkage or sit at infinity entirely; it only describes the velocity field.',
          'So the read: every point P of the link moves perpendicular to the line PI, with speed v = \u03C9 \u00D7 (distance from P to I), one common \u03C9 for the whole link.',
          'Check the structure: that is exactly the velocity field of a pure rotation — which is the claim, made exact within the instant.',
          'Hence the one-line answer: the instantaneous centre is the momentary rotation centre of the link, and it converts every velocity question into one multiplication.',
        ], answer: 'The point I about which the link rotates at that instant; v = \u03C9 \u00D7 (distance to I), directed perpendicular to the join, for every point of the link.' },
        { q: 'How many instantaneous centres does a planar chain of n links own? Evaluate for n = 3, 4 and 6, and classify the six of the carried four-bar.', solution: [
          'Take the counting law: a centre belongs to a PAIR of links, so the count is the pair count N = n(n\u22121)/2.',
          'Now n = 3: N = 3\u00D72/2 = 3 centres.',
          'Now n = 4: N = 4\u00D73/2 = 6 centres — the four-bar\u2019s census.',
          'Now n = 6: N = 6\u00D75/2 = 15 centres.',
          'So classify the four-bar\u2019s six: 4 primary — I12 and I14 fixed at the frame pins A and D, I23 and I34 permanent at the moving joint pins B and C — and 2 secondary, I13 and I24, seated by construction.',
          'Check: 4 + 2 = 6 = 4\u00D73/2. The census closes.',
        ], answer: 'N = n(n\u22121)/2: 3, 6 and 15 for n = 3, 4, 6; the four-bar carries 4 primary + 2 secondary = 6.' },
        { q: 'State where the instantaneous centre sits for (a) a pin joint, (b) a pure rolling contact, (c) a block sliding on a straight surface — and explain the infinity case in one sentence.', solution: [
          'Split the three contacts.',
          'Take (a): the two links share the pin\u2019s material point with one common velocity, so the centre sits at the pin axis itself.',
          'Now (b): roller and race touch at one point whose instantaneous velocity is shared (zero against a fixed race), so the centre is the contact point itself.',
          'So (c): every point of the sliding block moves ALONG the surface with parallel velocity directions; the perpendiculars through them are parallel lines, and parallel lines meet at infinity.',
          'Hence the infinity sentence: a straight-slide centre sits at infinity ALONG THE COMMON NORMAL — equivalently, the block translates, which is rotation about an infinitely distant centre.',
        ], answer: '(a) the pin axis · (b) the contact point · (c) at infinity along the common normal — the translate-as-infinite-rotation case.' },
      ] },
      { level: 'L2', questions: [
        { q: 'For the workshop four-bar (AB 60, BC 120, CD 100, AD 150 mm; \u03B8 = 60\u00B0; crank 120 rpm), compute the seed velocity vB, complete the circle diagram of its six centres, and name the two chord pairs that seat each secondary centre.', figures: [{ caption: 'The circle diagram mapped onto the workshop four-bar: solid chords for the four pin centres, dashed produced lines to the two crossings seating I13 and I24, with the chord-pair recipe boxed.', svg: tomES1() }], solution: [
          'Split the task: seed velocity first, then the diagram.',
          'Take the crank speed: \u03C92 = 2\u03C0 \u00D7 120/60 = 12.5663706 rad/s.',
          'Now the seed: vB = \u03C92 \u00D7 AB = 12.5663706 \u00D7 0.060 m = 0.7539822 m/s, directed perpendicular to AB.',
          'Draw the diagram: points 1\u20134 for ground, crank, coupler, rocker; solid chords 1\u20132, 2\u20133, 3\u20134, 4\u20131 for the four pin centres (the figure shows the completed picture).',
          'So I13 completes triangles 123 and 341: produce chord 1\u20132 (the line through I12 and I23 — the crank line) and chord 4\u20133 (the line through I14 and I34 — the rocker line); their crossing seats I13.',
          'And I24 completes triangles 234 and 124: produce chord 2\u20133 (the coupler line through I23 and I34) and chord 1\u20134 (the ground line through I12 and I14); their crossing seats I24.',
          'Hence the seating recipe: I13 = line AB \u00D7 line DC = (128.0957029, 221.8682657) mm; I24 = line BC \u00D7 line AD = (\u221290.3849660, 0) mm — and the seed read is vB = 0.7539822 m/s.',
        ], answer: 'vB = 0.7539822 m/s \u27C2 AB; I13 from chords 1\u20132 \u00D7 4\u20133; I24 from chords 2\u20133 \u00D7 1\u20134.' },
        { q: 'In the engine slider-crank (r 50 mm, l 200 mm, \u03B8 = 60\u00B0, \u03C9 = 20 rad/s), state where I12, I23, I34 and I14 sit, and explain why I14\u2019s seat costs no construction at all.', solution: [
          'Split the four centres by their location rules.',
          'Take the pins: I12 at the crank\u2019s ground pin O; I23 at the crank-rod pin B = (25, 43.3012702) mm; I34 at the rod-piston pin A = (220.2562419, 0) mm.',
          'Now I14 — ground with piston — has no pin: the piston slides in straight guides.',
          'So rule 3 applies: every point of the piston shares ONE velocity along the stroke line, their perpendiculars are parallel, and the centre sits at infinity along the stroke line.',
          'Check the physics: rotation about an infinitely distant centre IS translation — the piston has no spin, and the infinite seat encodes exactly that.',
          'Hence the census: three pins read off the drawing and one infinity — the cheapest centre in the mechanism.',
        ], answer: 'I12 at O, I23 at B, I34 at A, and I14 at infinity along the stroke line — the straight-slide rule, no construction needed.' },
        { q: 'Three bodies 1, 2, 3 have centres I12 and I23 already known. State the two Kennedy lines that carry I13, and what single condition makes the construction possible.', solution: [
          'Take Kennedy on bodies 1, 2, 3: the three pairwise centres are collinear, so I13 lies on the line through I12 and I23.',
          'That is only ONE line — a point is not yet seated.',
          'Now bring in the third centre I31 \u2261 I13 with the OTHER pairing: I13 must ALSO lie on the line through the centres of the triple (3, 1, and the body each pairs with) — for a four-bar, the line I34\u2013I14 from bodies 3, 4, 1.',
          'So the condition: a SECOND Kennedy line from another triple sharing the pair (1, 3); the crossing of the two lines seats the centre.',
          'Check against the circle diagram: chord 1\u20132 produced and chord 4\u20133 produced — exactly the two-triangle completion.',
          'Hence the rule: every secondary centre rides TWO Kennedy lines at once; one line is never enough.',
        ], answer: 'I13 lies on line I12\u2013I23 and, from the other triple, on the second Kennedy line (e.g. I34\u2013I14); their crossing seats it.' },
      ] },
      { level: 'L3', questions: [
        { q: 'Carry out the I24 ratio road on the workshop four-bar at \u03B8 = 60\u00B0: read the two distances, compute the shared point\u2019s speed BOTH ways, and extract \u03C94 from the ratio alone.', figures: [{ caption: 'The I24 ratio-road strip: the ground line with I24, A and D to scale, span arrows 90.3849660 mm and 240.3849660 mm, and the two read boxes both landing on 1.1358110 m/s.', svg: tomES2() }], solution: [
          'Split the road into its two reads of ONE virtual point.',
          'Take the distances off the seating: I24A = 90.3849660 mm = 0.0903849660 m (I24 behind A), I24D = 240.3849660 mm = 0.2403849660 m.',
          'Now read I24 as a point of the crank: v(I24) = \u03C92 \u00D7 I24A = 12.5663706 \u00D7 0.0903849660 = 1.1358110 m/s.',
          'So read the SAME point as a member of the rocker: v(I24) = \u03C94 \u00D7 I24D — and since one point owns one velocity, \u03C94 \u00D7 0.2403849660 = 1.1358110.',
          'Check the ratio form: \u03C94 = 12.5663706 \u00D7 90.3849660 / 240.3849660 = 4.7249668 rad/s — matching the I13 road\u2019s \u03C94 to all seven decimals.',
          'Hence the audit closes: two roads, one answer, and the ratio theorem did the second road with no polygon and no second crossing.',
        ], answer: 'v(I24) = 1.1358110 m/s by both reads; \u03C94 = 4.7249668 rad/s from the ratio I24A/I24D alone.' },
        { q: 'For the engine slider-crank at \u03B8 = 60\u00B0 (\u03C9 = 20 rad/s, r 50 mm, l 200 mm), read the piston speed vA and the rod\u2019s angular speed from the instantaneous centres, using I13B = 390.5124838 mm and I13A = 381.4950017 mm.', solution: [
          'Split the read: rod spin first, piston speed second.',
          'Take the seed: vB = \u03C9 \u00D7 r = 20 \u00D7 0.050 = 1.0 m/s (exact), perpendicular to the crank.',
          'Now the rod rotates about I13 = (220.2562419, 381.4950017) mm, so its spin is \u03C9_rod = vB / I13B = 1.0 / 0.3905124838 m = 2.5607376 rad/s.',
          'So read the piston pin as a point of the rod: vA = \u03C9_rod \u00D7 I13A = 2.5607376 \u00D7 0.3814950017 = 0.9769086 m/s, along the stroke line toward the inner dead centre.',
          'Check by the analytic road: the chapter 1 piston law differentiated and multiplied by \u03C9 gives 0.9769086 m/s at this pose — machine-precision agreement.',
          'Hence the field: vB 1.0, vA 0.9769086 m/s, rod spin 2.5607376 rad/s — all from one seed and two distances.',
        ], answer: '\u03C9_rod = 2.5607376 rad/s; vA = 0.9769086 m/s toward the inner dead centre — the IC read equals the analytic read.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The workshop four-bar\u2019s crank is sped up from 120 rpm to 240 rpm at the same pose \u03B8 = 60\u00B0. Compute the new vB, \u03C93 and \u03C94, and justify why NO centre relocates.', solution: [
          'Split the question: what doubles, and what does not.',
          'Take the crank rate: \u03C92 = 2\u03C0 \u00D7 240/60 = 25.1327412 rad/s — exactly double.',
          'Now the seed: vB = 25.1327412 \u00D7 0.060 = 1.5079645 m/s.',
          'So the whole field doubles with it: \u03C93 = 2 \u00D7 3.8430951 = 7.6861902 rad/s and \u03C94 = 2 \u00D7 4.7249668 = 9.4499336 rad/s.',
          'Check the geometry claim: the instantaneous centres depend only on the CONFIGURATION (the link lengths and \u03B8), not on the speed — I13, I24 and all distances are unchanged, so every read is the old read times two.',
          'Hence the law: speeds scale, geometry does not — one pose, one seating, any speed.',
        ], answer: 'vB = 1.5079645 m/s; \u03C93 = 7.6861902 rad/s; \u03C94 = 9.4499336 rad/s; all centres unchanged (speed scales, geometry does not).' },
        { q: 'A six-link planar chain has 2 frame pins and 3 moving joint pins. Census its 15 centres: how many are primary, how many secondary, and what fraction must be earned by construction?', solution: [
          'Take the census law: N = 6\u00D75/2 = 15 centres.',
          'Split the primary class: fixed centres = the 2 frame pins; permanent centres = the 3 moving joint pins.',
          'Now count: primary = 2 + 3 = 5.',
          'So secondary = 15 \u2212 5 = 10.',
          'Check the fraction: 10/15 = 2/3 of the census must be earned by Kennedy construction — the secondary share grows faster than the primary as chains grow (the four-bar\u2019s split was 4:2, only 1/3 secondary).',
          'Hence the census: 5 primary + 10 secondary = 15; two thirds of the work is construction.',
        ], answer: '15 centres: 5 primary (2 fixed + 3 permanent) and 10 secondary — 2/3 earned by construction.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Use the angular-velocity ratio theorem as a STANDALONE road on the workshop four-bar: from the single seating I24 (\u221290.3849660, 0) mm with pins A(0, 0) and D(150, 0), compute \u03C94/\u03C92 and then \u03C94, and explain why this road never needs the coupler\u2019s centre.', solution: [
          'Split the theorem into its two distance reads.',
          'Take the distances along the ground line: I24A = 90.3849660 mm, I24D = 240.3849660 mm (I24 lies behind A, so the span A to D is 150 mm and I24A + AD = I24D checks: 90.3849660 + 150 = 240.3849660 — consistent).',
          'Now the ratio: \u03C94/\u03C92 = I24A/I24D = 90.3849660/240.3849660 \u2248 0.376 — the rocker turns at about 0.376 times the crank rate.',
          'So \u03C94 = 12.5663706 \u00D7 90.3849660/240.3849660 = 4.7249668 rad/s.',
          'Check against the full field: the I13 road gave \u03C93 = 3.8430951 and vC = 0.4724967 m/s leading to \u03C94 = 4.7249668 — the ratio road lands on the same number having never located I13, never measured I13B or I13C.',
          'Hence the road\u2019s power: one centre, two distances, one division — the cheapest complete answer in the chapter.',
        ], answer: '\u03C94/\u03C92 = I24A/I24D \u2248 0.376; \u03C94 = 4.7249668 rad/s — the ratio road skips the coupler\u2019s centre entirely.' },
      ] },
      { level: 'L6', questions: [
        { q: 'DESIGN: a rock crusher\u2019s linkage is geometrically identical to the workshop four-bar (so it shares the same I24A/I24D ratio 0.376\u2026 at \u03B8 = 60\u00B0), but the process needs the rocker to swing at \u03C94 \u2265 6.0 rad/s. The crank drive is adjustable from 100 to 200 rpm. Find the minimum integer crank speed (in rpm) that meets the spec at this pose, and the margin it delivers.', solution: [
          'Split the design into demand, ratio, and speed choice.',
          'Take the demand: \u03C94 \u2265 6.0 rad/s at \u03B8 = 60\u00B0.',
          'Now test the proposed 150 rpm: \u03C92 = 2\u03C0 \u00D7 150/60 = 15.7079633 rad/s, so \u03C94 = 15.7079633 \u00D7 90.3849660/240.3849660 = 5.9062085 rad/s < 6.0 — FAILS by 0.0937915.',
          'So invert the ratio theorem for the required crank rate: \u03C92 = 6.0 \u00D7 I24D/I24A = 6.0 \u00D7 240.3849660/90.3849660 = 15.9574082 rad/s.',
          'Check the rpm: N = \u03C92 \u00D7 60/(2\u03C0) = 15.9574082 \u00D7 9.5492966 = 152.38 rpm — so the minimum integer speed is 153 rpm; but the honest margin read: 155 rpm.',
          'Now verify 155 rpm: \u03C92 = 2\u03C0 \u00D7 155/60 = 16.2315620 rad/s, \u03C94 = 16.2315620 \u00D7 90.3849660/240.3849660 = 6.1030821 rad/s \u2265 6.0 \u2713, margin 0.1030821 rad/s \u2248 1.7%.',
          'Hence the design: 155 rpm (153 is the bare integer minimum; 155 keeps a working margin inside the 100\u2013200 rpm drive range) delivers \u03C94 = 6.1030821 rad/s at this pose.',
        ], answer: 'Minimum integer 153 rpm; spec-safe choice 155 rpm giving \u03C94 = 6.1030821 rad/s (margin \u2248 1.7%).' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'The instantaneous centre of a link in plane motion is best described as:', options: [
        'a fixed pivot welded to the machine frame',
        'the midpoint of the link, where the velocity is always zero',
        'the point of the link that happens to be at rest only at the ends of its stroke',
        'the point of the PLANE about which the whole link rotates at that instant, every point moving perpendicular to its join to it at speed \u03C9 \u00D7 distance',
        'the centre of gravity of the link, where the resultant force must act',
      ], answer: 3, explain: 'Option 3 is the definition the whole method runs on: a momentary rotation centre in the plane, with the velocity read v = \u03C9 \u00D7 distance applying to every point. Option 0 confuses the general centre with the two FIXED centres a four-bar happens to own. Option 1 invents a zero-velocity midpoint no rigid-body kinematics produces. Option 2 describes a crank\u2019s dead points, not a centre. Option 4 imports dynamics — force, not velocity — into a purely kinematic idea, and the centre of gravity has no perpendicularity property.' },
      { q: 'The carried four-bar (ground, crank, coupler, rocker) owns how many instantaneous centres, and how do they classify?', options: [
        'three — one per moving link, each at a pin',
        'six — four primary (two fixed, two permanent) and two secondary',
        'four — one per pin, all of them fixed',
        'twelve — two per link, half fixed and half moving',
        'six — all secondary, because a four-bar has no fixed pivots',
      ], answer: 1, explain: 'The pair law gives N = 4\u00D73/2 = 6, and the split is 4 primary + 2 secondary: I12, I14 fixed at the frame pins; I23, I34 permanent at the moving joint pins; I13, I24 secondary. Option 0 undercounts — it counts links, not pairs. Option 2 drops the two centres that join non-adjacent links. Option 3 doubles the count with a per-link fiction. Option 5 gets the count but erases the frame pins — a four-bar always has two fixed centres.' },
      { q: 'Kennedy\u2019s theorem states that, for any three bodies in plane motion:', options: [
        'their three instantaneous centres all coincide at one point',
        'their centres are always equally spaced along the ground line',
        'the centre of any two of them must lie ON the third body',
        'their three centres form a triangle similar to the three bodies',
        'their three pairwise instantaneous centres lie on one straight line',
      ], answer: 4, explain: 'Collinearity is the theorem — the shared-velocity proof forces the third centre onto the line through the other two. Option 0 overstates it: the centres coincide only in degenerate cases, not generally. Option 1 invents equal spacing the proof never claims. Option 2 confuses centres with contact points. Option 3 dresses the theorem in a similarity the geometry does not own. Only option 4 matches the proof\u2019s single conclusion: one line through all three.' },
      { q: 'In the engine slider-crank (piston in straight guides), the ground\u2013piston centre I14 sits:', options: [
        'at the crank\u2019s ground pin O, since every rotation traces back to it',
        'at the midpoint of the stroke, by symmetry of the guides',
        'at the wrist pin A, because the piston is pinned there to the rod',
        'at infinity along the stroke line — the piston translates, so the perpendiculars to its velocities are parallel and meet at infinity',
        'at the centre of the crank circle, since the piston orbits it',
      ], answer: 3, explain: 'The straight-slider rule seats I14 at infinity along the stroke line: one shared velocity direction for every piston point means parallel perpendiculars. Option 0 misassigns the crank\u2019s own centre to the ground-piston pair. Option 1 invents a symmetry seat no rule gives. Option 2 names I34\u2019s pin — that centre joins rod and piston, not ground and piston. Option 4 mistakes the piston\u2019s path for an orbit; translation along a line is rotation about an infinitely distant centre, which is exactly option 3.' },
      { q: 'The angular-velocity ratio theorem lets you compute \u03C94/\u03C92 on a four-bar directly from:', options: [
        'the ratio of the crank length to the rocker length',
        'the ratio of the two links\u2019 masses',
        'the ratio of the distances of their common centre I24 from the pins A and D — I24A over I24D',
        'the transmission angle at the pose',
        'the number of joints joining crank to rocker',
      ], answer: 2, explain: 'The theorem is a shared-point argument: I24 belongs to both crank and rocker, so \u03C92 \u00D7 I24A = \u03C94 \u00D7 I24D, and the speed ratio is the distance ratio I24A/I24D. Option 0 is the classic length-ratio trap — link lengths alone never fix the speed ratio of a four-bar at an arbitrary pose. Option 1 imports mass into kinematics. Option 3\u2019s transmission angle measures quality of force transmission, not speed ratio. Option 4 counts topology, which is pose-independent and cannot encode a velocity ratio at all.' },
    ] },
  ],
}

export default lessonTom201



