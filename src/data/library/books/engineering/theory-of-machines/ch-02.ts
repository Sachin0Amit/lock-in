import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Theory of Machines — chapter 2 "Velocity Analysis" — COMPLETE (3 of 3).
 *
 * BANKED ACROSS ENG RUNS 38-40 (2026-12-24/25) under the whole-chapter
 * cadence, all three seats as docs/research/tm-ch02-wip/part-tom20{1,2,3}.ts.
 * The verify-first ground was banked first (the pin engine
 * scripts/pin_check_tm2.py — 110/110 GREEN pre-prose, every witness
 * engine-computed at the 7-decimal rounding, the C1-C3 ledger) and the
 * master plan docs/research/tm-ch02-wip/TM_CH02_MASTER_PLAN.md committed +
 * pushed before any prose (the bank-first law; the RUN 39 staged bank held
 * the three seat specs TRACKED as recycle protection, and RUN 40 rode the
 * amendment-5 ladder — wave deaths answered by fast-tier solo relaunches
 * and the orchestrator staged-write fallback for seat 2.1).
 * Reference ground: the real book Khurmi & Gupta, Theory of Machines,
 * ch.6 'Velocity in Mechanisms (Instantaneous Centre Method)' + ch.7
 * 'Relative Velocity Method' read to our paraphrase + METU OCW ME301 ch.4 +
 * Wikipedia specific-speed/Pelton + Thermopedia hydraulic turbines —
 * logged in SOURCE_LOG key eng-tm-ch02-ground and
 * docs/research/tm-ch02-wip/refs/REFERENCE_EXTRACT.md.
 * THE SEATS: 2.1 'The Instantaneous-Centre Method' (tom201 — 7,670 counted
 * words, key [3,1,4,3,2]), 2.2 'Velocity Images and Worked Mechanisms'
 * (tom202 — key [4,4,2,3,1]), 2.3 'Turbo Machinery — Reciprocating And
 * Rotary Pumps; Pelton Wheel, Kaplan And' (tom203 — key [2,4,0,0,1]; the
 * title quotes the GATE 2026 ME syllabus line the chapter rides, trailing
 * 'And' verbatim); all keys probed FREE vs the LIVE census
 * (scripts/probe_tm2_keys.py vs the 773-distinct dump), pairwise spread
 * 4/5/3 >= 3. Six-plus body figures + 2 solution figures per seat, all
 * code-computed SVG on the DLD slate, helper families tomE/tomF/tomG
 * disjoint (palettes c201..c203 value-identical).
 * THE ARC THE CHAPTER CARRIES: 2.1 earns the instantaneous-centre
 * machinery (the v = omega.r read, N = n(n-1)/2, fixed/permanent/neither,
 * the location rules incl. I14 at infinity, Kennedy + the circle diagram,
 * the four-bar read omega3 3.8430951 / omega4 4.7249668 by two agreeing
 * roads, the slider-crank vA 0.9769086 machine-equal to the analytic
 * road); 2.2 earns the relative-velocity method (the polygon pipeline,
 * the Mehmke image at scale omega, the image-division law, the SAME
 * numbers by the polygon road — two methods, one answer — plus the
 * midpoint images 0.5854070 / 0.9547782 at ratio 0.5 EXACT); 2.3 carries
 * the arithmetic to the machines (the Pelton register eta_h 0.9046912
 * against the ideal 0.9936, the Kaplan register Ns 537.2849659 in the
 * propeller band with the blade-twist story, the pump register's slip 3
 * percent EXACT and the double-acting identity 2 - a/A = 1.99 EXACT, the
 * gear pump's displacement census) — one arithmetic, three costumes.
 * STUDY-NEVER-REPRODUCE absolute.
 */


/* ==================== seat 2.1 (tom201) ==================== */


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

/* ==================== seat 2.2 (tom202) ==================== */


// seat 2.2 (tom202), ENG RUN 39, fast-tier retry — theory-of-machines ch.2
// 'Velocity Images and Worked Mechanisms'. Every number rides
// pin_check_tm2.py 110/110 ALL GREEN at engine truth exactly (the carried
// four-bar polygon, the Mehmke three reads, the slider-crank polygon, the
// two midpoint images), SOURCE_LOG eng-tm-ch02-ground, helper family tomF
// (c202, f202). STUDY-NEVER-REPRODUCE absolute: no book sentence, figure or
// example appears here — the registers 150/60/120/100 @ 120 rpm and
// 50/200 @ 20 rad/s are OURS, the exposition and every drawing are ours.

// ------------------------------------------------------------------
// helper family tomF — palette c202, font f202 (seat 2.2 only)
// ------------------------------------------------------------------
const c202 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f202 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomFSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomFTxt = (x: number, y: number, s: string, size = 13, color = c202.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomFLine = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomFCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFDot = (x: number, y: number, color = c202.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomFPoly = (pts: [number, number][], color = c202.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomFArrow = (x1: number, y1: number, x2: number, y2: number, color = c202.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomFLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomFBadge = (cx: number, cy: number, label: string): string =>
  tomFCirc(cx, cy, 11, c202.panel, c202.ink, 1.5) + tomFTxt(cx, cy + 3.5, label, 10.5, c202.ink, 'middle', '700')
const tomFPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c202.panel}" stroke="${c202.ink}" stroke-width="1.5"/>` + tomFTxt(cx, y + size + 4, s, size, c202.ink, 'middle', '700')
}
const tomFHalo = (x: number, y: number, s: string, size = 13, color = c202.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f202}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// body figures tomBF1..tomBF6 (all coordinates code-computed from the
// pinned registers; polygon scale 200 px per m/s unless stated)
// ------------------------------------------------------------------
const tomBF1 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE FOUR-BAR VELOCITY POLYGON — TO SCALE AT 200 PX PER M/S', 11.5, c202.ink))
  // left panel: the configuration, scale 1.2 px/mm, A at (70, 345)
  g.push(tomFLine(55, 345, 265, 345, c202.ink, 3))
  g.push(tomFLine(70, 345, 64, 353, c202.sep, 1.5))
  g.push(tomFLine(88, 345, 82, 353, c202.sep, 1.5))
  g.push(tomFLine(106, 345, 100, 353, c202.sep, 1.5))
  g.push(tomFLine(232, 345, 226, 353, c202.sep, 1.5))
  g.push(tomFLine(250, 345, 244, 353, c202.sep, 1.5))
  g.push(tomFLine(70, 345, 223.71, 78.76, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(250, 345, 223.71, 78.76, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(70, 345, 106, 282.65, c202.teal, 3.5))
  g.push(tomFLine(106, 282.65, 238.21, 225.58, c202.amber, 3.5))
  g.push(tomFLine(238.21, 225.58, 250, 345, c202.teal, 3.5))
  g.push(tomFDot(70, 345, c202.ink, 3.5))
  g.push(tomFDot(106, 282.65, c202.ink, 3.5))
  g.push(tomFDot(238.21, 225.58, c202.ink, 3.5))
  g.push(tomFDot(250, 345, c202.ink, 3.5))
  g.push(tomFDot(223.71, 78.76, c202.red, 4))
  g.push(tomFHalo(58, 360, 'A', 11))
  g.push(tomFHalo(96, 272, 'B', 11))
  g.push(tomFHalo(252, 222, 'C', 11))
  g.push(tomFHalo(262, 360, 'D', 11))
  g.push(tomFHalo(238, 70, 'I13', 11, c202.red, 'start'))
  g.push(tomFTxt(170, 398, 'the configuration at θ = 60° — the link triangle B, C, I13', 10.5, c202.mid))
  // right panel: the polygon, pole o(600,240), b(469.41,164.60), c(505.95,249.27)
  g.push(tomFLine(465.6, 253.3, 709.5, 229.2, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(445.63, 109.5, 521.8, 286.0, c202.sep, 1.5, '5 4'))
  g.push(tomFArrow(600, 240, 469.41, 164.6, c202.teal, 2.5))
  g.push(tomFArrow(600, 240, 505.95, 249.27, c202.amber, 2.5))
  g.push(tomFArrow(469.41, 164.6, 505.95, 249.27, c202.orange, 2.2))
  g.push(tomFDot(600, 240, c202.ink, 4))
  g.push(tomFDot(469.41, 164.6, c202.ink, 4))
  g.push(tomFDot(505.95, 249.27, c202.ink, 4))
  g.push(tomFHalo(612, 258, 'o', 12))
  g.push(tomFHalo(450, 154, 'b', 12))
  g.push(tomFHalo(494, 266, 'c', 12))
  g.push(tomFHalo(540, 310, 'ob = vB = 0.7539822 m/s — the crank pin absolute velocity', 11.5, c202.teal))
  g.push(tomFHalo(540, 330, 'oc = vC = 0.4724967 m/s — the rocker pin absolute velocity', 11.5, c202.amber))
  g.push(tomFHalo(540, 350, 'bc = |vC/B| = 0.4611714 m/s — the coupler velocity image', 11.5, c202.orange))
  g.push(tomFHalo(540, 370, 'a ≡ o: A is a ground pin, so its image sits on the pole', 11.5, c202.ink))
  return tomFSvg(760, 430, 'The four-bar velocity polygon drawn to scale at 200 pixels per metre per second: on the left the configuration at sixty degrees with the link triangle B, C, I13 and dashed instant-centre lines, on the right the polygon with pole o, the teal vector ob of 0.7539822 metres per second, the amber vector oc of 0.4724967 metres per second, the orange image side bc of 0.4611714 metres per second, and the dashed construction lines meeting at c.', g)
}

const tomBF2 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'WHY vBA IS ALWAYS PERPENDICULAR TO AB — THE RIGIDITY ARGUMENT', 11.5, c202.ink))
  g.push(tomFTxt(150, 48, '1 · THE RIGID LINK', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(80, 160, 230, 130, c202.teal, 4))
  g.push(tomFDot(80, 160, c202.ink, 3.5))
  g.push(tomFDot(230, 130, c202.ink, 3.5))
  g.push(tomFTxt(68, 175, 'A', 11))
  g.push(tomFTxt(242, 122, 'B', 11))
  g.push(tomFPill(155, 215, 'AB = constant, always', 11))
  g.push(tomFTxt(380, 48, '2 · THE ALONG-LINK PART MUST VANISH', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(300, 175, 470, 175, c202.ink, 3.5))
  g.push(tomFDot(300, 175, c202.ink, 3.5))
  g.push(tomFDot(470, 175, c202.ink, 3.5))
  g.push(tomFTxt(288, 180, 'A', 11))
  g.push(tomFTxt(482, 180, 'B', 11))
  g.push(tomFArrow(470, 175, 430, 100, c202.orange, 2.5))
  g.push(tomFHalo(424, 90, 'vBA', 11, c202.orange))
  g.push(tomFLine(470, 175, 430, 175, c202.red, 2, '4 3'))
  g.push(tomFLine(444, 169, 456, 181, c202.red, 1.6))
  g.push(tomFLine(456, 169, 444, 181, c202.red, 1.6))
  g.push(tomFTxt(450, 198, 'along AB → 0', 10, c202.red))
  g.push(tomFLine(430, 175, 430, 100, c202.green, 2, '4 3'))
  g.push(tomFTxt(390, 140, 'ω·AB survives', 10, c202.green))
  g.push(tomFTxt(380, 225, 'rigidity: AB fixed ⟹ no sliding along the link', 10, c202.mid))
  g.push(tomFTxt(630, 48, '3 · THE PERPENDICULAR READ', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(545, 170, 675, 125, c202.teal, 3.5))
  g.push(tomFDot(545, 170, c202.ink, 3.5))
  g.push(tomFDot(675, 125, c202.ink, 3.5))
  g.push(tomFTxt(533, 185, 'A', 11))
  g.push(tomFTxt(687, 118, 'B', 11))
  g.push(tomFArrow(675, 125, 653.7, 63.6, c202.orange, 2.5))
  g.push(tomFHalo(610, 78, 'vBA = ω · AB', 11, c202.orange))
  g.push(tomFPill(630, 205, 'vBA = ω · AB ⟂ AB, always', 11))
  return tomFSvg(760, 260, 'Three panels proving the perpendicular read: a rigid link whose length is constant, a relative velocity decomposed with the along-link part crossed out to zero because rigidity forbids sliding, and the surviving perpendicular component of magnitude omega times AB drawn on an inclined link.', g)
}

const tomBF3 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'MEHMKE VELOCITY IMAGE — THE POLYGON TRIANGLE IS THE LINK TRIANGLE, ROTATED 90°, SCALED BY ω3', 11.5, c202.ink))
  g.push(tomFTxt(120, 45, 'THE LINK TRIANGLE (MM)', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(45, 290, 240, 290, c202.ink, 3))
  g.push(tomFLine(60, 290, 54, 298, c202.sep, 1.5))
  g.push(tomFLine(84, 290, 78, 298, c202.sep, 1.5))
  g.push(tomFLine(108, 290, 102, 298, c202.sep, 1.5))
  g.push(tomFLine(204, 290, 198, 298, c202.sep, 1.5))
  g.push(tomFLine(228, 290, 222, 298, c202.sep, 1.5))
  g.push(tomFLine(60, 290, 200.91, 45.95, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(225, 290, 200.91, 45.95, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(93, 232.84, 214.19, 180.53, c202.amber, 3))
  g.push(tomFLine(214.19, 180.53, 200.91, 45.95, c202.green, 3))
  g.push(tomFLine(200.91, 45.95, 93, 232.84, c202.orange, 3))
  g.push(tomFDot(60, 290, c202.ink, 3))
  g.push(tomFDot(225, 290, c202.ink, 3))
  g.push(tomFDot(93, 232.84, c202.ink, 3.5))
  g.push(tomFDot(214.19, 180.53, c202.ink, 3.5))
  g.push(tomFDot(200.91, 45.95, c202.red, 4))
  g.push(tomFHalo(48, 304, 'A', 10.5))
  g.push(tomFHalo(237, 304, 'D', 10.5))
  g.push(tomFHalo(74, 246, 'B', 10.5))
  g.push(tomFHalo(226, 176, 'C', 10.5))
  g.push(tomFTxt(222, 42, 'I13', 10.5, c202.red, 'start'))
  g.push(tomFTxt(140, 198, 'BC', 9.5, c202.amber))
  g.push(tomFTxt(226, 110, 'CI13', 9.5, c202.green))
  g.push(tomFTxt(110, 140, 'BI13', 9.5, c202.orange))
  g.push(tomFTxt(600, 45, 'THE VELOCITY IMAGE b, c, o (M/S)', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFArrow(508.58, 137.22, 534.16, 196.49, c202.amber, 3))
  g.push(tomFArrow(534.16, 196.49, 600, 190, c202.green, 3))
  g.push(tomFArrow(600, 190, 508.58, 137.22, c202.orange, 3))
  g.push(tomFDot(508.58, 137.22, c202.ink, 3.5))
  g.push(tomFDot(534.16, 196.49, c202.ink, 3.5))
  g.push(tomFDot(600, 190, c202.ink, 4))
  g.push(tomFHalo(494, 130, 'b', 11))
  g.push(tomFHalo(548, 212, 'c', 11))
  g.push(tomFHalo(614, 206, 'o', 11))
  g.push(tomFTxt(600, 250, 'rotated 90° and scaled × 3.8430951 vs the link triangle', 10, c202.mid))
  g.push(tomFTxt(600, 272, '|bc| / |BC| = 3.8430951', 11, c202.teal, 'middle', '700'))
  g.push(tomFTxt(600, 288, '|bo| / |BI13| = 3.8430951', 11, c202.teal))
  g.push(tomFTxt(600, 304, '|co| / |CI13| = 3.8430951', 11, c202.teal))
  g.push(tomFTxt(380, 322, 'three reads, one number: the scale factor of the image IS the coupler angular speed ω3', 11, c202.ink))
  return tomFSvg(760, 330, 'The Mehmke velocity image deck: the link triangle B, C, I13 in millimetres on the left with its three sides coloured amber, green and orange, the velocity image triangle b, c, o in metres per second on the right with matching coloured sides rotated ninety degrees, and the three ratio reads all returning 3.8430951.', g)
}

const tomBF4 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE IMAGE-DIVISION LAW — A POINT ON THE LINK DIVIDES THE IMAGE AS IT DIVIDES THE LINK', 11.5, c202.ink))
  g.push(tomFTxt(180, 48, 'THE LINK: E DIVIDES BC', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(80, 190, 280, 150, c202.amber, 4))
  g.push(tomFDot(80, 190, c202.ink, 3.5))
  g.push(tomFDot(280, 150, c202.ink, 3.5))
  g.push(tomFDot(180, 170, c202.red, 4.5))
  g.push(tomFLine(129.2, 176.1, 130.8, 183.9, c202.ink, 1.6))
  g.push(tomFLine(229.2, 156.1, 230.8, 163.9, c202.ink, 1.6))
  g.push(tomFTxt(68, 204, 'B', 11))
  g.push(tomFTxt(292, 144, 'C', 11))
  g.push(tomFTxt(180, 192, 'E', 11, c202.red))
  g.push(tomFPill(180, 232, 'BE = EC = 60 mm', 11))
  g.push(tomFTxt(180, 262, 'E rides the coupler; its image e rides bc', 10, c202.mid))
  g.push(tomFTxt(610, 48, 'THE IMAGE: e DIVIDES bc', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(600, 190, 508.58, 137.22, c202.orange, 2))
  g.push(tomFLine(600, 190, 534.16, 196.49, c202.green, 2))
  g.push(tomFLine(508.58, 137.22, 534.16, 196.49, c202.amber, 3))
  g.push(tomFDot(600, 190, c202.ink, 4))
  g.push(tomFDot(508.58, 137.22, c202.ink, 3.5))
  g.push(tomFDot(534.16, 196.49, c202.ink, 3.5))
  g.push(tomFDot(521.37, 166.86, c202.red, 4.5))
  g.push(tomFPoly([[508.58, 137.22], [533.57, 117.23], [558.56, 97.25]], c202.sep, 1.5))
  g.push(tomFLine(520.3, 126.4, 521.9, 128.0, c202.ink, 1.6))
  g.push(tomFLine(545.3, 106.5, 546.9, 108.1, c202.ink, 1.6))
  g.push(tomFLine(558.56, 97.25, 534.16, 196.49, c202.sep, 1.5, '4 3'))
  g.push(tomFLine(533.57, 117.23, 521.37, 166.86, c202.green, 1.8, '4 3'))
  g.push(tomFHalo(494, 130, 'b', 11))
  g.push(tomFHalo(548, 212, 'c', 11))
  g.push(tomFHalo(540, 182, 'e', 11, c202.red))
  g.push(tomFTxt(552, 114, 'p1', 9.5, c202.sep, 'start'))
  g.push(tomFTxt(574, 94, 'p2', 9.5, c202.sep, 'start'))
  g.push(tomFPill(610, 240, 'be / bc = 0.5 EXACT', 11))
  g.push(tomFTxt(610, 272, 'the parallel-line construction finds e without measuring', 10, c202.mid))
  return tomFSvg(760, 300, 'The image-division law deck: on the left the coupler link B to C with midpoint E and the equal division pill, on the right the velocity image side b to c with the midpoint e found by the parallel-line construction through auxiliary points p1 and p2, reading be over bc exactly one half.', g)
}

const tomBF5 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE SLIDER-CRANK VELOCITY POLYGON — TO SCALE AT 200 PX PER M/S', 11.5, c202.ink))
  // left panel: the mechanism, scale 0.9 px/mm, O at (90, 350)
  g.push(tomFLine(40, 350, 330, 350, c202.sep, 1.5))
  g.push(tomFCirc(90, 350, 45, 'none', c202.sep, 1.2, '5 4'))
  g.push(tomFLine(78, 352, 102, 352, c202.ink, 2.5))
  g.push(tomFLine(82, 352, 76, 360, c202.sep, 1.5))
  g.push(tomFLine(96, 352, 90, 360, c202.sep, 1.5))
  g.push(tomFLine(90, 350, 112.5, 311.03, c202.teal, 3.5))
  g.push(tomFLine(112.5, 311.03, 288.23, 350, c202.amber, 3.5))
  g.push(tomFRect(276, 336, 24, 28, c202.panel, c202.ink, 1.8))
  g.push(tomFLine(266, 330, 266, 370, c202.sep, 1.5))
  g.push(tomFLine(310, 330, 310, 370, c202.sep, 1.5))
  g.push(tomFDot(90, 350, c202.ink, 3.5))
  g.push(tomFDot(112.5, 311.03, c202.ink, 3.5))
  g.push(tomFDot(288.23, 350, c202.ink, 3.5))
  g.push(tomFTxt(76, 376, 'O', 10.5))
  g.push(tomFHalo(100, 300, 'B', 10.5))
  g.push(tomFTxt(288, 382, 'A', 10.5))
  g.push(tomFHalo(40, 300, 'r = 50 mm', 10.5, c202.teal, 'start'))
  g.push(tomFTxt(205, 318, 'l = 200 mm', 10.5, c202.amber))
  g.push(tomFTxt(250, 398, 'r 50 mm · l 200 mm · λ = r/l = 0.25', 10.5, c202.mid))
  g.push(tomFTxt(250, 416, 'θ = 60° · ω = 20 rad/s', 10.5, c202.mid))
  // right panel: the polygon, o(600,160), b(426.79,60), a(404.62,160)
  g.push(tomFLine(385, 160, 710, 160, c202.sep, 1.5, '5 4'))
  g.push(tomFLine(432.2, 35.6, 398.13, 189.3, c202.sep, 1.5, '5 4'))
  g.push(tomFArrow(600, 160, 426.79, 60, c202.teal, 2.5))
  g.push(tomFArrow(600, 160, 404.62, 160, c202.amber, 2.5))
  g.push(tomFArrow(426.79, 60, 404.62, 160, c202.orange, 2.2))
  g.push(tomFDot(600, 160, c202.ink, 4))
  g.push(tomFDot(426.79, 60, c202.ink, 4))
  g.push(tomFDot(404.62, 160, c202.ink, 4))
  g.push(tomFHalo(612, 176, 'o', 12))
  g.push(tomFHalo(408, 50, 'b', 12))
  g.push(tomFHalo(390, 176, 'a', 12))
  g.push(tomFHalo(540, 310, 'ob = vB = 1.0000000 m/s — ⟂ crank, magnitude EXACT', 11.5, c202.teal))
  g.push(tomFHalo(540, 330, 'oa = vA = 0.9769086 m/s — along the stroke line', 11.5, c202.amber))
  g.push(tomFHalo(540, 350, 'ba = |vA/B| = 0.5121475 m/s — the rod image side', 11.5, c202.orange))
  g.push(tomFHalo(540, 370, 'ω_rod = ba / l = 2.5607376 rad/s — CLOCKWISE', 11.5, c202.ink))
  g.push(tomFTxt(540, 392, 'a sits LEFT of o — the piston moves toward the inner dead centre', 10.5, c202.mid))
  return tomFSvg(760, 430, 'The slider-crank velocity polygon drawn to scale at 200 pixels per metre per second: on the left the engine register with crank radius fifty, rod two hundred, lambda nought point two five and crank angle sixty degrees, on the right the polygon with pole o, the teal vector ob of exactly one metre per second perpendicular to the crank, the amber vector oa of 0.9769086 metres per second along the stroke line pointing toward the inner dead centre, and the orange rod image side ba of 0.5121475 metres per second.', g)
}

const tomBF6 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE ROD MIDPOINT IMAGE — COMPONENTS AND THE 0.5 RATIO READ', 11.5, c202.ink))
  g.push(tomFTxt(200, 48, 'THE COMPONENTS OF vE', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFArrow(130, 170, 370, 170, c202.sep, 1.5))
  g.push(tomFArrow(260, 250, 260, 70, c202.sep, 1.5))
  g.push(tomFArrow(260, 170, 149.42, 140, c202.teal, 2.5))
  g.push(tomFLine(260, 170, 149.42, 170, c202.red, 1.8, '4 3'))
  g.push(tomFLine(149.42, 170, 149.42, 140, c202.amber, 1.8, '4 3'))
  g.push(tomFTxt(204, 188, '−0.9214670 x', 10, c202.red))
  g.push(tomFTxt(118, 152, '+0.25 y', 10, c202.amber, 'start'))
  g.push(tomFHalo(185, 125, 'vE', 11, c202.teal))
  g.push(tomFPill(250, 232, '|vE| = 0.9547782 m/s', 11))
  g.push(tomFTxt(250, 268, 'vE = (vB + vA)/2 — components average the endpoints', 10, c202.mid))
  g.push(tomFTxt(620, 48, 'THE RATIO READ: be / ba = 0.5', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFLine(720, 190, 546.79, 90, c202.orange, 2))
  g.push(tomFLine(720, 190, 524.62, 190, c202.amber, 2))
  g.push(tomFLine(546.79, 90, 524.62, 190, c202.teal, 3))
  g.push(tomFDot(720, 190, c202.ink, 4))
  g.push(tomFDot(546.79, 90, c202.ink, 3.5))
  g.push(tomFDot(524.62, 190, c202.ink, 3.5))
  g.push(tomFDot(535.71, 140, c202.red, 4.5))
  g.push(tomFLine(537.4, 114.2, 545.1, 115.8, c202.ink, 1.6))
  g.push(tomFLine(526.4, 164.2, 534.0, 165.8, c202.ink, 1.6))
  g.push(tomFHalo(732, 204, 'o', 11))
  g.push(tomFHalo(534, 82, 'b', 11))
  g.push(tomFHalo(508, 206, 'a', 11))
  g.push(tomFHalo(552, 138, 'e', 11, c202.red))
  g.push(tomFPill(620, 246, '|be| / |ba| = 0.5 EXACT', 11))
  g.push(tomFTxt(605, 278, 'E the midpoint of the rod ⟹ e the midpoint of the image ba', 10, c202.mid))
  return tomFSvg(760, 300, 'The rod midpoint image deck: on the left the velocity of the rod midpoint E resolved into the component minus 0.9214670 along x and plus 0.25 along y with magnitude 0.9547782 metres per second, on the right the polygon side b to a with its midpoint e and equal-length ticks reading the ratio be over ba as exactly one half.', g)
}

// ------------------------------------------------------------------
// solution figures tomBS1..tomBS2 (exercise solutions)
// ------------------------------------------------------------------
const tomBS1 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'TWO ROADS, ONE ANSWER — THE CHAPTER WITNESS STRIP', 11.5, c202.ink))
  g.push(tomFRect(55, 40, 330, 190, c202.white, c202.sep, 1.5, 8))
  g.push(tomFRect(410, 40, 300, 190, c202.white, c202.sep, 1.5, 8))
  g.push(tomFTxt(220, 62, 'THE INSTANT-CENTRE ROAD · LESSON 2.1', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFTxt(560, 62, 'THE POLYGON ROAD · LESSON 2.2', 11, c202.tealInk, 'middle', '700'))
  g.push(tomFBadge(397.5, 95, '≡'))
  g.push(tomFBadge(397.5, 125, '≡'))
  g.push(tomFBadge(397.5, 155, '≡'))
  g.push(tomFBadge(397.5, 185, '≡'))
  g.push(tomFTxt(220, 95, 'four-bar ω3: 3.8430951 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(560, 95, 'four-bar ω3: 3.8430951 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(220, 125, 'four-bar ω4: 4.7249668 rad/s ACW', 11, c202.ink))
  g.push(tomFTxt(560, 125, 'four-bar ω4: 4.7249668 rad/s ACW', 11, c202.ink))
  g.push(tomFTxt(220, 155, 'slider-crank ω_rod: 2.5607376 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(560, 155, 'slider-crank ω_rod: 2.5607376 rad/s CW', 11, c202.ink))
  g.push(tomFTxt(220, 185, 'piston vA: 0.9769086 m/s toward IDC', 11, c202.ink))
  g.push(tomFTxt(560, 185, 'piston vA: 0.9769086 m/s toward IDC', 11, c202.ink))
  g.push(tomFPill(380, 262, 'MAGNITUDES MACHINE-EQUAL — SIGNS ARE THE SENSE CONVENTION', 12))
  return tomBSvgFix(g)
}
const tomBSvgFix = (g: string[]): string =>
  tomFSvg(760, 300, 'The two-methods one-answer witness strip: the instant-centre road of lesson 2.1 and the polygon road of lesson 2.2 in two columns, each returning the same four-bar omega three of 3.8430951 radians per second clockwise, omega four of 4.7249668 radians per second anticlockwise, slider-crank rod omega of 2.5607376 radians per second clockwise and piston velocity 0.9769086 metres per second, with the verdict pill beneath.', g)

const tomBS2 = (): string => {
  const g: string[] = []
  g.push(tomFTxt(380, 22, 'THE POLYGON RECIPE — FIVE MOVES FROM POLE TO SENSE', 11.5, c202.ink))
  const px = [88, 234, 380, 526, 672]
  for (let i = 0; i < 5; i++) g.push(tomFRect(px[i] - 70, 45, 140, 150, c202.white, c202.sep, 1.5, 8))
  g.push(tomFBadge(88, 65, '1'))
  g.push(tomFDot(88, 120, c202.ink, 4))
  g.push(tomFTxt(88, 142, 'o', 12))
  g.push(tomFTxt(88, 213, 'mark the pole o', 9.5, c202.mid))
  g.push(tomFTxt(88, 230, 'the zero-velocity origin', 9.5, c202.mid))
  g.push(tomFBadge(234, 65, '2'))
  g.push(tomFArrow(215, 150, 258, 85, c202.teal, 2.5))
  g.push(tomFDot(215, 150, c202.ink, 3))
  g.push(tomFDot(258, 85, c202.ink, 3))
  g.push(tomFTxt(206, 164, 'o', 11))
  g.push(tomFTxt(266, 80, 'b', 11))
  g.push(tomFTxt(234, 213, 'draw ob ∥ vB', 9.5, c202.mid))
  g.push(tomFTxt(234, 230, 'at the chosen scale', 9.5, c202.mid))
  g.push(tomFBadge(380, 65, '3'))
  g.push(tomFDot(360, 150, c202.ink, 3))
  g.push(tomFArrow(360, 150, 392, 90, c202.teal, 2))
  g.push(tomFLine(382.1, 67.0, 405.9, 122.1, c202.sep, 1.5, '4 3'))
  g.push(tomFLine(340, 150, 420, 150, c202.sep, 1.5, '4 3'))
  g.push(tomFTxt(380, 213, 'raise the ⟂ line at b', 9.5, c202.mid))
  g.push(tomFTxt(380, 230, 'and the ∥ line at o', 9.5, c202.mid))
  g.push(tomFBadge(526, 65, '4'))
  g.push(tomFLine(495, 155, 540, 90, c202.teal, 2))
  g.push(tomFLine(460, 155, 550, 155, c202.sep, 1.5, '4 3'))
  g.push(tomFLine(545.6, 77.8, 522, 155, c202.sep, 1.5, '4 3'))
  g.push(tomFDot(495, 155, c202.ink, 3))
  g.push(tomFDot(540, 90, c202.ink, 3))
  g.push(tomFDot(522, 155, c202.red, 4.5))
  g.push(tomFTxt(484, 170, 'o', 11))
  g.push(tomFTxt(510, 172, 'c', 11, c202.red))
  g.push(tomFTxt(548, 84, 'b', 11))
  g.push(tomFTxt(526, 213, 'the crossing fixes c', 9.5, c202.mid))
  g.push(tomFTxt(526, 230, 'the polygon closes', 9.5, c202.mid))
  g.push(tomFBadge(672, 65, '5'))
  g.push(tomFArrow(650, 155, 690, 95, c202.teal, 2))
  g.push(tomFArrow(690, 95, 672, 130, c202.orange, 2))
  g.push(tomFLine(650, 155, 672, 130, c202.amber, 2))
  g.push(tomFDot(650, 155, c202.ink, 3))
  g.push(tomFDot(690, 95, c202.ink, 3))
  g.push(tomFDot(672, 130, c202.ink, 3))
  g.push(tomFTxt(672, 213, 'read ob, oc, bc', 9.5, c202.mid))
  g.push(tomFTxt(672, 230, 'sense: how ab turns the link', 9.5, c202.mid))
  g.push(tomFTxt(380, 252, 'the same five moves solve the four-bar, the slider-crank, and every mechanism of this chapter', 10.5, c202.ink))
  return tomFSvg(760, 270, 'The polygon construction recipe strip in five badge-numbered panels: mark the pole, draw the known absolute vector, raise the two direction lines, close the polygon at the crossing, then read the magnitudes and the angular-velocity sense.', g)
}

// ------------------------------------------------------------------
// lesson — seat 2.2, ENG RUN 39
// ------------------------------------------------------------------
export const lessonTom202: Lesson = {
  id: 'tom-velocity-images-worked-mechanisms',
  number: '2.2',
  title: 'Velocity Images and Worked Mechanisms',
  concepts: ['relative velocity', 'velocity polygon', 'pole', 'Mehmke velocity image', 'image division law', 'angular-velocity sense', 'two-methods-one-answer'],
  objectives: [
    'Build the velocity polygon of any planar mechanism from the pole, one known absolute vector and two direction lines — and read every velocity off it.',
    'Prove from rigidity alone that the relative velocity of two points on one link is always perpendicular to the link, with magnitude ω times the link length.',
    'State Mehmke\u2019s velocity image theorem and read a link\u2019s angular speed three different ways from one triangle.',
    'Divide velocity images by the image-division law to find the velocity of any intermediate link point without new construction.',
    'Read the angular-velocity SENSE from the polygon and reconcile its sign with the instant-centre road under the anticlockwise-positive convention.',
    'Cross-check both graphical roads against the analytic loop-closure computation — two methods, one answer, at machine precision.',
  ],
  prerequisites: ['tom-instantaneous-centre-method'],
  sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'metu-ocw-me301-velocity'],
  blocks: [
    { kind: 'heading', text: 'From Virtual Centres to Vector Subtraction' },
    { kind: 'para', text: 'Lesson 2.1 measured velocity through a virtual point: find the instantaneous centre, read a radius, multiply by the angular speed. It worked — and it taught you where every velocity points — but it leaned on a construction you do not always own. When the centre sits at infinity (the slider-crank\u2019s rod spends its whole life there), when a point\u2019s radius is awkward to scale, or when a mechanism is too tangled for centre-hunting, the instant-centre road thins out. This lesson measures velocity through VECTOR SUBTRACTION instead: the relative-velocity method, the one tool that works for ANY configuration of ANY planar mechanism, honest about its own scope in a way the centre method cannot claim. One idea, one drawing discipline — the velocity polygon — and every velocity in the machine falls out of two intersecting lines.' },
    { kind: 'para', text: 'The method\u2019s grammar is short. Pick a pole — a point of the drawing that carries zero velocity. Draw the one velocity you know as an arrow from the pole, at the polygon\u2019s scale. From the arrow\u2019s tip, raise a line whose direction you know from rigidity: the perpendicular to the link joining the unknown point to the known one. From the pole, raise a second line along the direction the unknown point is constrained to move. The two lines cross, the polygon closes, and the crossing point IS the unknown velocity — drawn, measurable, and checkable. Nothing in the pipeline knows whether the mechanism is a four-bar, a slider-crank, or something worse; the same five moves solve them all.' },
    { kind: 'para', text: 'And the chapter\u2019s best witness is promised here, up front, so you can hold the lesson to it: the SAME two machines will give the SAME numbers by BOTH roads. The carried workshop four-bar — ground 150 mm, crank 60, coupler 120, rocker 100, at crank angle 60° turning at 120 rpm — will return the coupler speed 3.8430951 rad/s and the rocker speed 4.7249668 rad/s from the polygon, the very numbers lesson 2.1\u2019s instant-centre construction printed. The carried engine slider-crank — crank 50 mm, rod 200, at 60° turning at 20 rad/s — will return the rod\u2019s 2.5607376 rad/s and the piston\u2019s 0.9769086 m/s the same way. Two methods, one answer: that agreement is not a courtesy the exercises extend to you — it is the proof that the drawing is honest arithmetic.' },
    { kind: 'para', text: 'A word on the registers, because every figure and every worked example below rides them. The four-bar configuration sits at crank angle 60°: the crank pin B plots at (30, 51.9615242), the coupler-rocker pin C at (140.1751063, 99.5161869), and the coupler\u2019s instant centre I13 at (128.0957029, 221.8682657) — those three points are one rigid triangle, and the velocity image theorem of this lesson will read them like a book. The slider-crank sits at the same crank angle: crank pin B at (25, 43.3012702), piston pin A at (220.2562419, 0) on the stroke line. Every drawing in this lesson is computed from these coordinates, not sketched: when a figure and a formula seem to disagree, it is a bug — never a convention.' },

    { kind: 'heading', text: 'Relative Velocity on One Rigid Link' },
    { kind: 'para', text: 'Everything in the polygon method hangs on one sentence about rigidity, so we earn it properly before drawing anything. Take two points A and B on ONE rigid link. The link is rigid — the distance AB is the same at every instant of the motion. Now suppose the relative velocity vBA (the velocity of B as seen from A) had a component ALONG the link, pointing from A toward B or from B toward A. In the next instant, B would be farther from A, or nearer, than it was — the distance AB would have changed. But the link is rigid and the distance cannot change. The contradiction is immediate and absolute: the along-link component of vBA is not small, not negligible, not sometimes-zero — it is EXACTLY zero at every instant, whatever the accelerations are doing. What survives is only the component perpendicular to AB, and its size is fixed by how fast the link spins: a link turning at ω radians per second carries every point a perpendicular relative speed of ω times the radius, so vBA = ω·AB, directed perpendicular to AB.' },
    { kind: 'derivation', title: 'Rigidity kills the along-link component', statement: 'For two points A and B fixed on one rigid link, the relative velocity vBA is always perpendicular to AB and has magnitude ω·AB.', steps: [
      { label: 'The rigidity constraint', formula: 'd(AB)/dt = 0', explanation: 'The distance AB is a constant of the motion — that is the definition of a rigid body, and it is the only fact we need.' },
      { label: 'Differentiate the constraint', formula: '(vB − vA) · (unit vector along AB) = 0', explanation: 'The rate of change of the distance is the projection of the relative velocity onto the link direction; setting it to zero is the constraint speaking.' },
      { label: 'Read the direction', formula: 'vBA ⟂ AB', explanation: 'A vector with zero component along AB is purely perpendicular to it — no approximation, no special pose, every instant.' },
      { label: 'Read the magnitude', formula: '|vBA| = ω · AB', explanation: 'Pure rotation of the link about any point of itself sweeps B around A at radius AB with angular speed ω, so the perpendicular relative speed is ω times AB.' },
    ], result: 'vBA = ω·AB, always perpendicular to AB — the one relative-velocity fact the whole polygon method is built on.' },
    { kind: 'figure', caption: 'Figure 1 — the principle deck: a rigid link whose distance AB never changes; the along-link part of vBA crossed out to exactly zero because rigidity forbids sliding; and the survivor, the perpendicular component of magnitude ω·AB. This one figure is the engine of every polygon in the chapter.', svg: tomBF2() },
    { kind: 'callout', tone: 'theorem', title: 'The relative-velocity principle', text: 'For any two points A and B on one rigid body: the velocity of B relative to A, vBA = vB − vA, is ALWAYS perpendicular to the line AB, with magnitude |vBA| = ω·AB, where ω is the body\u2019s angular speed at that instant. The result holds at every configuration — including collinear poses, including the dead centres — because it follows from rigidity alone and borrows nothing from the mechanism\u2019s shape.' },
    { kind: 'para', text: 'Two honest warnings attach to this principle, because examinations set traps at exactly these spots. First: the principle speaks of VELOCITY, not acceleration. An accelerating link most certainly develops an along-link component of the relative ACCELERATION (that is the Coriolis-and-centripetal business of a later lesson) — but the velocity difference stays perpendicular through all of it. Do not let an acceleration argument talk you into an along-link velocity component. Second: the magnitude uses the FULL distance between the two points — on the coupler BC of our four-bar it is the whole 120 mm, not some radius to a pin. Students who half-remember the instant-centre method sometimes reach for a radius to the centre; here the only length is the link itself.' },

    { kind: 'heading', text: 'The Polygon Pipeline: Pole, Absolute, Two Guides, Closure' },
    { kind: 'para', text: 'Now the drawing discipline that turns the principle into numbers. The velocity polygon is a picture in which every POINT of the mechanism becomes a POINT of the drawing, placed at its velocity. The pole o is the origin of this velocity picture: it carries zero velocity, and every fixed point of the frame plots exactly on it — in our four-bar, both ground pins A and D are fixed, so their images a and d coincide with the pole, and we say a ≡ o. From the pole, draw the one velocity the kinematics hands you for free: the crank pin\u2019s, magnitude ω·r, perpendicular to the crank. That arrow — from o to the image point b — is the absolute velocity of B, drawn to scale. Everything else in the polygon is now forced by rigidity and by the constraints, line by intersecting line.' },
    { kind: 'para', text: 'The forcing goes like this for the four-bar\u2019s coupler-rocker pin C. The velocity of C is the velocity of B plus the velocity of C relative to B — vector subtraction run forward. The relative part vC/B obeys the principle just proved: perpendicular to the coupler BC, magnitude ω3·BC, though neither its sign nor ω3 is known yet. So: through the image point b, raise a line in the direction of vC/B — that is, perpendicular to BC. That line is the LOCUS of every velocity C could have if only the coupler\u2019s rotation were unknown. Meanwhile the rocker constrains C absolutely: C rides at radius CD about the fixed pin D, so its velocity must be perpendicular to CD. Through the pole o, raise the line in that known direction. Where the two guides cross, C\u2019s image point c is FIXED — the polygon closes — and the arrow from o to c is the absolute velocity of C, measured straight off the drawing.' },
    { kind: 'equation', latex: '\\omega_{AB} = \\frac{ab}{AB}', note: 'the angular speed of a link equals the length of its velocity image divided by the true length of the link — with the sense read from which way the image turns the link.' },
    { kind: 'list', items: [
      'Mark the pole o — the zero-velocity origin; every ground pin\u2019s image coincides with it (a ≡ o).',
      'Draw the known absolute vector first: from o, an arrow of magnitude ω·r, perpendicular to the driving crank — this is ob.',
      'Through b, raise the first guide: the direction of the relative velocity across the known link — perpendicular to that link.',
      'Through o, raise the second guide: the direction the unknown point is CONSTRAINED to move — perpendicular to the output link, or along the piston\u2019s stroke.',
      'Close the polygon at the intersection c of the two guides: oc is the unknown absolute velocity, bc is the relative velocity across the known link.',
      'Read off: each image length ÷ its true link length gives that link\u2019s angular speed; the sense comes from the direction in which the image turns the link — the next sections make that read mechanical.',
    ] },
    { kind: 'para', text: 'Notice what the pipeline never needed: no instant centre, no radius hunt, no special pose. It needed one known velocity, one rigidity direction, and one constraint direction. That is the honest scoping promised in the opening — and it is why the method survives the slider-crank, where the piston\u2019s centre runs off to infinity and the instant-centre method has to wave its hands. In the polygon the piston is no trouble at all: its guide line is simply the stroke axis itself.' },

    { kind: 'heading', text: 'The Mehmke Velocity Image' },
    { kind: 'para', text: 'The pipeline\u2019s deepest gift is a theorem. Look at what the polygon has quietly built: for the coupler of the four-bar, the image points of three points of ONE rigid link — B, C, and the link\u2019s instant centre I13 — are b, c, and the pole o (because I13 is momentarily fixed, its velocity is zero, and zero-velocity points plot on the pole). Those three image points form a triangle in the velocity drawing. Mehmke\u2019s velocity image theorem says the triangle b, c, o is SIMILAR to the link\u2019s own triangle B, C, I13 — similar with the same lettering sense — and the scale of the similarity is exactly ω3, the coupler\u2019s angular speed. Every side of the image is ω3 times the corresponding side of the link triangle: |bc| over |BC| equals |bo| over |BI13| equals |co| over |CI13| equals ω3. Three reads, one number — and the number is the very angular speed the polygon was built to find.' },
    { kind: 'derivation', title: 'The image triangle is the link triangle at scale ω', statement: 'For three points B, C, I13 rigidly fixed on one link turning at angular speed ω, with images b, c, o (o the zero-velocity pole): each side of triangle bco is ω times the corresponding side of triangle BCI13, and the whole image is the link triangle rotated through 90°.', steps: [
      { label: 'Convert every side to a relative velocity', formula: 'bc ↔ vC − vB,  co ↔ vI13 − vC,  ob ↔ vB − vI13', explanation: 'Each side of the image triangle is the difference of two image points — which is exactly the relative velocity of the corresponding pair of link points.' },
      { label: 'Apply the rigidity principle to each pair', formula: '|vC − vB| = ω·|BC|,  |vI13 − vC| = ω·|CI13|,  |vB − vI13| = ω·|BI13|', explanation: 'The relative velocity of two points on one rigid link is ω times their separating distance, perpendicular to it — for ALL three pairs, the same ω because the points share one rigid body.' },
      { label: 'Note the common rotation', formula: 'each side = ω · (the corresponding link side, turned 90°)', explanation: 'Every relative velocity is its link side rotated a quarter turn and scaled by ω — so the whole triangle is rotated 90° and scaled uniformly: the image is similar to the link triangle with the same lettering sense, scale ω.' },
    ], result: '|bc|/|BC| = |bo|/|BI13| = |co|/|CI13| = ω — the velocity image is the link triangle turned 90° and scaled by the link\u2019s angular speed.' },
    { kind: 'figure', caption: 'Figure 2 — the Mehmke deck: the link triangle B, C, I13 drawn at 1 px per millimetre beside the velocity image triangle b, c, o at 120 px per m/s, matching sides coloured. All three ratio reads return the same number 3.8430951 — the coupler\u2019s angular speed read three ways.', svg: tomBF3() },
    { kind: 'para', text: 'The theorem earns its keep twice over. First as a CHECK: once the polygon is closed, you may read ω3 from any of the three sides — from the coupler image bc over the true 120 mm, from the pole distance bo over the instant-centre radius BI13, from co over CI13 — and all three must return the same number. On the carried four-bar they all return 3.8430951; a drawing that returns three different numbers is a drawing with a drafting error, and the theorem has just caught it for free. Second as a SHORTCUT: the image triangle is the link triangle, so intermediate points of the link have images found by pure proportion — no new guide lines needed.' },
    { kind: 'callout', tone: 'theorem', title: 'The image-division law', text: 'If a point C lies on the link AB (or anywhere on the rigid body with A and B), its velocity image c divides the image segment ab in exactly the ratio that C divides the body: ac/ab = AC/AB. The proof is the similarity just established — the image is the body\u2019s picture, uniformly scaled and turned, so every internal proportion survives intact. A midpoint of the link owns the midpoint of the image; a point one-third along owns one-third of the image; and no new construction lines are ever needed.' },
    { kind: 'para', text: 'Take the law at face value and put a ruler to the carried four-bar: the coupler BC is 120 mm and the midpoint E splits it into 60 and 60. The image side bc is 0.4611714 m/s long, and the image of E must split it into 0.2305857 and 0.2305857 — halves, exactly. That one sentence will hand us the midpoint\u2019s velocity to seven decimal places in the worked example below, with no additional line drawn anywhere in the polygon. The division law is the reason velocity images feel less like drawings and more like algebra wearing a drawing\u2019s clothes.' },

    { kind: 'heading', text: 'Worked Example A — the Carried Workshop Four-Bar' },
    { kind: 'para', text: 'Time to run the whole pipeline on the carried register: ground AD 150 mm, crank AB 60, coupler BC 120, rocker CD 100, at crank angle 60°, crank speed 120 rpm. The crank turns anticlockwise (our positive sense throughout), so ω2 = 120 rpm = 12.5663706 rad/s, and the crank pin B moves perpendicular to AB at vB = ω2 × 0.060 = 0.7539822 m/s — in components, vector (−0.6529678, 0.3769911), up and to the left, since the perpendicular to a 60° crank is the 150° direction. That single vector is the seed; the polygon grows the rest.' },
    { kind: 'example', title: 'Worked example — the four-bar velocity polygon, solved and read', steps: [
      'Seed the polygon: ω2 = 12.5663706 rad/s (120 rpm, anticlockwise), so vB = 12.5663706 × 0.060 = 0.7539822 m/s, vector (−0.6529678, 0.3769911) — perpendicular to the 60° crank.',
      'Plot the seed: pole o, then ob = 0.7539822 m/s from it; a ≡ o because A is a ground pin. The scale here is 200 px per m/s, so ob draws 150.8 px — long enough to measure honestly.',
      'Guide 1 through b: the coupler\u2019s relative velocity vC/B is perpendicular to BC — raise the perpendicular-to-BC line at b. Guide 2 through o: C rides the rocker, so vC is perpendicular to CD — raise that line at o.',
      'Close: the guides meet at c. Read the image sides: |bc| = 0.4611714 m/s and |oc| = 0.4724967 m/s at the polygon\u2019s scale.',
      'Read the coupler: ω3 = |bc| / BC = 0.4611714 / 0.120 = 3.8430951 rad/s — and the SENSE is clockwise, because the image bc turns B about A in the negative direction; we record ω3 = −3.8430951 rad/s.',
      'Check by the second Mehmke read: |bo| / |BI13| = 0.7539822 / 0.1961914 = 3.8430951 — the pole distance over the instant-centre radius agrees. Check by the third: |co| / |CI13| = 0.4724967 / 0.1229469 = 3.8430951. Three reads, one number.',
      'Read the rocker: ω4 = |oc| / CD = 0.4724967 / 0.100 = 4.7249668 rad/s — anticlockwise, hence positive: ω4 = +4.7249668 rad/s.',
      'So the polygon hands over, in one drawing: vB = 0.7539822, |vC/B| = 0.4611714, vC = 0.4724967 m/s, ω3 = −3.8430951 (clockwise), ω4 = +4.7249668 (anticlockwise) — every number a velocity, an angular speed, or a sense.',
    ], answer: 'ω3 = −3.8430951 rad/s (clockwise) · ω4 = +4.7249668 rad/s (anticlockwise) · vC = 0.4724967 m/s · |vC/B| = 0.4611714 m/s — all read off one closed polygon.' },
    { kind: 'figure', caption: 'Figure 3 — the carried four-bar velocity polygon to scale at 200 px per m/s: the configuration with its link triangle B, C, I13 on the left; pole o, the seed ob = vB = 0.7539822 m/s, the closed image with oc = vC = 0.4724967 m/s and the coupler image bc = 0.4611714 m/s on the right; the dashed guide lines meeting at c.', svg: tomBF1() },
    { kind: 'callout', tone: 'insight', title: 'THE TWO-METHODS WITNESS', text: 'Open lesson 2.1\u2019s instant-centre construction on the SAME pose and it reads ω3 = 3.8430951 rad/s and ω4 = 4.7249668 rad/s — magnitudes machine-equal to the polygon\u2019s 3.8430951 and 4.7249668. The polygon never peeked at the centre construction: it grew from one seed vector and two constraint directions. That two independent roads land on the same seven decimals is the strongest honesty check this chapter owns — and it is the shape of the GATE examiner\u2019s favourite cross-check: solve by centres, verify by polygon, and the numbers must agree to the precision of your scale.' },
    { kind: 'para', text: 'Look once more at the figure and notice the geometry doing the auditing. The pole-distance read |bo| over |BI13| is not a coincidence of this pose — it is the Mehmke theorem working: B\u2019s image sits ω3 times the instant-centre radius away from the pole, exactly as B itself sits BI13 away from the momentary pivot I13. The polygon has, without ever locating I13 on its own paper, reproduced the instant-centre method\u2019s answer — and the dashed configuration lines in Figure 3 show why: the line A–B extended and the line D–C extended cross at I13, and the polygon\u2019s triangle b, c, o is that same triangle turned through 90° and scaled by 3.8430951.' },

    { kind: 'heading', text: 'The Coupler Midpoint Image' },
    { kind: 'para', text: 'Let E be the midpoint of the coupler BC — 60 mm from B, 60 mm from C. Designers care about such points instinctively: the midpoint is where a balancing mass would sit, where a tool point often rides, where the coupler\u2019s motion is most representative of the whole link. The polygon answers E\u2019s velocity with one application of the image-division law: E divides BC in ratio 1 : 1, so e divides bc in ratio 1 : 1 — e is simply the midpoint of the image side, no guide lines, no construction. Then ve = (vb + vc)/2, vector-averaged, and its length reads straight off: vE = 0.5854070 m/s.' },
    { kind: 'para', text: 'Check the arithmetic the law promises, because the image ratio is the auditable part: the distance from b to e is half the distance from b to c, and from e to c likewise — |vE − vB| / |vC − vB| = 0.5 EXACT, to the last digit the machine carries. There is no rounding drift here, and there should be none: the division law is a theorem about similar triangles, not a numerical accident. A point one-quarter along the coupler would own one-quarter of the image; a point at 80/120 along would own 0.6666667 of it. The whole family of coupler-point velocities comes free with the one closed polygon.' },
    { kind: 'figure', caption: 'Figure 4 — the image-division read: the link BC with midpoint E on the left; the image side bc with the parallel-line construction finding e on the right — two equal steps on the auxiliary ray, one parallel, and the midpoint lands without a single measurement. The read: be/bc = 0.5 EXACT.', svg: tomBF4() },
    { kind: 'para', text: 'Figure 4 shows the honest construction for a point you cannot simply halve — the classical parallel-line division, the same one draftsmen used before proportional dividers existed. Step off two equal intervals along any ray from b, join the second mark to c, and slide a parallel back from the first mark: it meets bc at the midpoint. The construction generalizes word for word to any ratio — five equal steps for a 2-to-3 division, and so on — but for midpoints the drawing almost draws itself, and for our register the answer is vE = 0.5854070 m/s with the image ratio 0.5 EXACT.' },

    { kind: 'heading', text: 'Worked Example B — the Engine Slider-Crank Polygon' },
    { kind: 'para', text: 'Now the machine the instant-centre method finds awkward: the carried engine slider-crank, crank r = 50 mm, rod l = 200 mm (λ = r/l = 0.25), at crank angle 60°, turning at ω = 20 rad/s. The crank pin B moves at vB = ω × r = 20 × 0.05 = 1.0000000 m/s EXACT — one of those rare numbers that is exactly what it claims to be — in the direction perpendicular to the 60° crank: vector (−0.8660254, 0.5). The piston A is the hard case for centre-hunting, because the rod\u2019s instant centre sits at the intersection of the crank line and the piston\u2019s stroke perpendicular — at infinity in the limiting sense, since A slides ALONG the stroke. The polygon shrugs: the piston\u2019s guide line is just the stroke direction.' },
    { kind: 'example', title: 'Worked example — the slider-crank velocity polygon, solved and read', steps: [
      'Seed the polygon: vB = 1.0000000 m/s EXACT, vector (−0.8660254, 0.5) — perpendicular to the crank at 60°, drawn from pole o at 200 px per m/s as a 200 px arrow.',
      'Guide 1 through b: the rod is rigid, so vA/B is perpendicular to the ROD — raise the perpendicular-to-rod line at b.',
      'Guide 2 through o: the piston is slaved to the cylinder, so vA is along the STROKE LINE — raise the horizontal line through o.',
      'Close: the guides meet at a, the piston\u2019s image, which lies ON the stroke axis — the slider constraint lives visibly inside the polygon.',
      'Read the rod image: |ba| = 0.5121475 m/s = ω_rod × l, so ω_rod = 0.5121475 / 0.200 = 2.5607376 rad/s — CLOCKWISE, recorded as ω_rod = −2.5607376 rad/s in our anticlockwise-positive convention.',
      'Read the piston: |oa| = 0.9769086 m/s, pointing toward the inner dead centre (leftward, at this pose) — recorded as vA = −0.9769086 m/s along the stroke axis.',
      'Witness the agreement: the instant-centre road of lesson 2.1 printed 2.5607376 and 0.9769086 for the same pose; the polygon reproduces both, machine-equal.',
    ], answer: 'ω_rod = −2.5607376 rad/s (clockwise) · vA = −0.9769086 m/s (toward the inner dead centre) · |vB| = 1.0000000 m/s EXACT — the polygon agrees with the IC road on both numbers.' },
    { kind: 'figure', caption: 'Figure 5 — the slider-crank velocity polygon to scale at 200 px per m/s: the engine register drawn on the left (crank circle dashed, piston on its guides); the polygon on the right with ob = vB = 1.0000000 m/s ⟂ crank, oa = vA = 0.9769086 m/s along the stroke line toward the inner dead centre, and the rod image ba = 0.5121475 m/s ⟂ rod. The dashed guides show both constraint directions meeting at a.', svg: tomBF5() },
    { kind: 'callout', tone: 'insight', title: 'Three roads, one answer', text: 'For the piston velocity the chapter now owns THREE independent computations: the polygon road (oa = 0.9769086 m/s), the instant-centre road (the same 0.9769086), and the analytic piston law — differentiate the exact stroke equation x_A = r·cosθ + √(l² − r²·sin²θ) and evaluate at θ = 60° with ω = 20: again −0.9769086 m/s. Three roads from three entirely different constructions, landing on the same seven decimals, is as strong as honesty gets in kinematics. When an examination asks for the piston velocity, any one road answers; when it asks you to VERIFY, you now own two independent witnesses.' },

    { kind: 'heading', text: 'The Rod Midpoint Image' },
    { kind: 'para', text: 'The rod\u2019s midpoint E — 100 mm from crank pin B, 100 mm from piston pin A — rides the connecting rod the way the coupler midpoint rode the four-bar: one rigid body, one image, one division. The image-division law puts e at the midpoint of ba, and the vector average ve = (vb + va)/2 does the arithmetic. With vB = (−0.8660254, 0.5) and vA = (−0.9769086, 0), the average is vE = (−0.9214670, 0.25) — that is, components −0.9214670 along x and +0.25 along y — and the magnitude reads |vE| = 0.9547782 m/s. The image ratio is again 0.5 EXACT: the midpoint of the rod owns the midpoint of the rod\u2019s image, to the last digit.' },
    { kind: 'para', text: 'Notice what the components tell physically. The y-component, +0.25 m/s, is the rod midpoint\u2019s upward drift at this pose — half of the crank pin\u2019s 0.5 upward, since the piston\u2019s own y-velocity is zero and the midpoint splits the difference. The x-component, −0.9214670 m/s, sits between the piston\u2019s −0.9769086 and the pin\u2019s −0.8660254, again the honest average of the two ends. A midpoint of any rigid link always carries the VECTOR AVERAGE of its endpoints\u2019 velocities — which is the image-division law wearing components. Engineers who size wrist pins and big ends use exactly this number: the rod midpoint is where the rod\u2019s translational inertia concentrates.' },
    { kind: 'figure', caption: 'Figure 6 — the rod midpoint image deck: the components of vE (−0.9214670 along x, +0.25 along y, magnitude 0.9547782 m/s) on the left; the polygon side ba with midpoint e and the 0.5 ratio read on the right. The midpoint law of the velocity image, carried to seven decimals.', svg: tomBF6() },

    { kind: 'heading', text: 'Reading the Sense from the Polygon' },
    { kind: 'para', text: 'Magnitudes fall off the drawing naturally; the SENSE needs a discipline, and the discipline deserves its own section because it is where marks are won and lost. The rule: to read the angular sense of a link from its velocity image, look at the image VECTOR and ask which way it rotates the link about its far point. Concretely for the four-bar coupler: the image side from b to c is the velocity of C relative to B — the vector that B\u2019s frame sees C moving along. If, laid onto the configuration at C, that vector turns the coupler about B clockwise, the coupler\u2019s ω is clockwise. On our register the image bc, transported to the configuration, swings C clockwise about B: hence ω3 = −3.8430951 rad/s, clockwise, the minus sign being our convention\u2019s handwriting for the sense.' },
    { kind: 'para', text: 'The same read on the rocker uses the pole instead of an interior point, because the rocker\u2019s far end D is fixed: the image oc, transported to C, is literally the velocity vector of C — and it points the way the rocker swings. On our register oc leans leftward along its perpendicular to CD, sweeping the rocker anticlockwise about D: ω4 = +4.7249668 rad/s. One habit makes the read automatic: always draw the polygon NEAR the configuration, and when in doubt, physically copy the image vector onto the mechanism point with tracing-paper honesty. The eye that sees the vector turn the link clockwise has read the sign correctly; the eye that guesses has not.' },
    { kind: 'callout', tone: 'warn', title: 'The sign convention, stated honestly', text: 'The polygon road returns ω3 = −3.8430951 rad/s while lesson 2.1\u2019s instant-centre ratio road printed 3.8430951. NOTHING disagrees. Magnitudes are machine-equal; the sign is the SENSE CONVENTION. Our book\u2019s convention throughout: anticlockwise is positive. The IC lesson reported angular speeds as magnitudes with named senses; the polygon reports signed numbers under the convention. Read minus as the word clockwise and the two roads never conflict. Examinations accept either form — but mixing them in one answer (a signed number and an unnamed sense) is the error the examiner prices.' },
    { kind: 'para', text: 'And a sentence about the piston, because its sign carries a physical meaning the others do not: vA = −0.9769086 m/s means the piston moves in the negative stroke direction — toward the inner dead centre, where the crank and rod fold together. At the neighbouring pose, θ = 120°, the same polygon would return a positive value, the piston receding toward the outer dead centre. The sign of a piston velocity is not convention — it is the direction of travel along the stroke, and the polygon draws it unambiguously: the image a sits on the side of the pole that the piston is actually heading.' },

    { kind: 'heading', text: 'The Analytic Third Road' },
    { kind: 'para', text: 'Honesty about method demands we name the road the machines themselves use. Loop-closure writes the vector equation of the mechanism\u2019s loop — crank plus coupler equals ground, in complex or component form — differentiates it for the velocity constraint equations, and solves the small linear system (two equations, two unknowns on the four-bar) by Cramer\u2019s rule or a two-by-two elimination. No drawing, no scale, no pole: just algebra executed at machine speed. On the carried four-bar this road returns ω3 = −3.8430951 and ω4 = +4.7249668; on the carried slider-crank it returns ω_rod = −2.5607376 and vA = −0.9769086. Same numbers, again — the analytic road is the third witness to the two graphical ones, and the piston-law read in the callout above was its lightest form.' },
    { kind: 'para', text: 'Why does this book keep the two graphical roads as the spine and name the analytic road as the machine\u2019s own check, rather than leading with the algebra? Because the polygon TEACHES the constraint structure — you watch the perpendicular-to-rod guide and the stroke-axis guide fight it out at the closure point — while the algebra merely encodes the same fight in symbols. The examination rewards both: a GATE question may demand the analytic two-line solution for speed, or the polygon for a mark scheme that wants the sense read visible. Master the drawing and the algebra becomes its transcription; master neither and the two disagree — which is the point of carrying all three.' },
    { kind: 'callout', tone: 'exam', title: 'GATE pricing of this lesson', text: 'Velocity polygons and relative-velocity questions are priced topics in GATE 2026 ME Section 2 (mechanisms and velocity analysis). The standard paper shapes: solve a four-bar or slider-crank polygon for one unknown velocity and one angular speed (3–4 marks); locate a coupler-point image by the division law (1–2 marks); and the discriminator — reading the SENSE correctly from the polygon, where the distractors are the sense-flipped magnitude. The two-methods witness is your verification habit: whichever road the question forces, the other road checks it in half the time.' },

    { kind: 'heading', text: 'The Vocabulary of the Method' },
    { kind: 'terms', items: [
      { term: 'Relative velocity', def: 'The velocity of one point as seen from another, vBA = vB − vA; on a rigid link it is always perpendicular to the link, magnitude ω·AB.' },
      { term: 'Velocity polygon', def: 'The scale drawing in which every mechanism point plots at its velocity; closed polygons mean consistent rigid bodies.' },
      { term: 'Pole', def: 'The polygon\u2019s zero-velocity origin o; every ground pin\u2019s image coincides with it (a ≡ o on the four-bar).' },
      { term: 'Velocity image', def: 'The picture a rigid link makes in the polygon — a segment (or triangle, with a third point) similar to the link\u2019s own geometry, scaled by ω and turned 90°.' },
      { term: 'Mehmke velocity image', def: 'The theorem that the polygon triangle of a link\u2019s three points is similar to the link\u2019s triangle with the same lettering sense: |bc|/|BC| = |bo|/|BI13| = |co|/|CI13| = ω — three reads, one number.' },
      { term: 'Image division law', def: 'A point dividing a link divides the link\u2019s image in the same ratio: ac/ab = AC/AB. Midpoints of links own midpoints of images, exactly.' },
      { term: 'Angular-velocity sense', def: 'The clockwise/anticlockwise reading taken from which way the image vector turns the link; recorded as a sign under the book\u2019s anticlockwise-positive convention.' },
      { term: 'Two-methods-one-answer', def: 'The chapter\u2019s witness discipline: the polygon and the instant-centre (and the analytic) roads must return machine-equal magnitudes for the same pose — or somebody\u2019s drawing is wrong.' },
    ] },
    { kind: 'formula', name: 'Relative velocity on a rigid link', latex: 'v_{BA} = \\omega_{AB}\\cdot AB, \\qquad \\mathbf{v}_{BA} \\perp \\overline{AB}', note: 'the principle every polygon is built on — rigidity\u2019s whole verdict on relative velocity.' },
    { kind: 'formula', name: 'Angular speed from the image', latex: '\\omega_{AB} = \\frac{ab}{AB}', note: 'image length over true length, with the sense read from the turn; negative under our convention means clockwise.' },
    { kind: 'formula', name: 'Mehmke scale reads', latex: '\\frac{|bc|}{|BC|} = \\frac{|bo|}{|BI_{13}|} = \\frac{|co|}{|CI_{13}|} = \\omega', note: 'three reads, one number — the built-in audit of every closed polygon.' },
    { kind: 'formula', name: 'Image division law', latex: '\\frac{ac}{ab} = \\frac{AC}{AB}', note: 'any point of a link divides its image in the same ratio; midpoints are free.' },
    { kind: 'para', text: 'Where next: lesson 2.3 carries this same relative-velocity arithmetic to machines where the frame is not a link but a blade — turbine buckets and pump pistons — and the velocity triangle replaces the velocity polygon, with the blade frame standing where the link frame stood here. The grammar survives the journey whole: one known absolute vector, relatives as guides, closure at the intersection, sense from the turn. A velocity triangle, you will find, is only a polygon that has finished its business early — three sides where the mechanism needed four, the blade\u2019s motion replacing the coupler\u2019s turn. The numbers you learned to trust at seven decimals here are the same numbers the turbine hands you there.' },
    { kind: 'exercises', title: 'Exercises — from the five-move recipe to the third road', sets: [
      { level: 'L1', questions: [
        { q: 'Walk the polygon recipe on the carried slider-crank at θ = 60° (crank 50 mm at 20 rad s⁻¹, rod 200 mm), naming what each of the five moves fixes.', solution: [
          'Split the known from the unknown: crank pin B owns the one velocity writable at sight — |vB| = 20 × 0.050 = 1.0 m s⁻¹ EXACT, perpendicular to the crank, anticlockwise-carried.',
          'Take moves 1 and 2 of the strip: mark the pole o, the zero-velocity origin, and draw ob ∥ vB at scale, carrying the 1.0.',
          'Now move 3: at b raise the perpendicular to the rod — rigidity\u2019s verdict vA/B ⟂ BA — and at o the stroke-axis line, the piston\u2019s only possible direction.',
          'So move 4 closes: the guides cross at a, and oa off the scale is the piston velocity — 0.9769086 m s⁻¹, on the IDC side of the pole.',
          'Check with move 5: image ba copied onto the link turns it clockwise — ω_rod = 2.5607376 rad s⁻¹, and 2.5607376 × 0.200 = 0.5121475 m s⁻¹ is the relative speed ba draws.',
          'Hence vA = 0.9769086 m s⁻¹ toward IDC and ω_rod = 2.5607376 rad s⁻¹ clockwise — the whole machine from one pole and two lines.',
        ], figures: [{ caption: 'The five-move recipe on the carried slider-crank: pole o, the crank-pin vector of exactly 1.0 m s⁻¹, the two guides, closure at a, the sense from how ba turns the rod.', svg: tomBS2() }], answer: 'Pole o; ob ∥ vB at scale (1.0 m s⁻¹ EXACT); guides ⟂BA at b, stroke-axis at o; closure fixes a: vA = 0.9769086 m s⁻¹ toward IDC, ω_rod = 2.5607376 rad s⁻¹ CW.' },
        { q: 'The carried four-bar\u2019s crank turns at 120 rpm, AB = 60 mm. Convert to rad s⁻¹ and compute vB with its direction.', solution: [
          'Split the conversion: rad s⁻¹ = rpm × 2π/60 — one revolution is 2π radians, one minute 60 seconds.',
          'Take the product: ω2 = 120 × 2π/60 = 12.5663706 rad s⁻¹ — the register\u2019s own crank speed.',
          'Now the rigid-link law on the crank: |vB| = ω2 × AB = 12.5663706 × 0.060 = 0.7539822 m s⁻¹.',
          'So the direction: vB ⟂ AB — rigidity forbids any along-crank component — carried anticlockwise with the crank.',
          'Check: the pinned vector (−0.6529678, +0.3769911) carries magnitude 0.7539822 — same number both ways, so the opening vector is honest.',
          'Hence ω2 = 12.5663706 rad s⁻¹, vB = 0.7539822 m s⁻¹ ⟂ AB — the polygon\u2019s opening vector ob.',
        ], answer: 'ω2 = 120 × 2π/60 = 12.5663706 rad s⁻¹; vB = 12.5663706 × 0.060 = 0.7539822 m s⁻¹, ⟂ AB, anticlockwise-carried.' },
        { q: 'On the carried four-bar the coupler spins at 3.8430951 rad s⁻¹ (magnitude, clockwise). Find vC/B\u2019s magnitude, direction and polygon role.', solution: [
          'Split the fact: B and C ride ONE rigid coupler, so vC/B ⟂ BC with |vC/B| = ω3 × BC — rigidity\u2019s whole verdict.',
          'Take the product: |vC/B| = 3.8430951 × 0.120 = 0.4611714 m s⁻¹ — the register\u2019s pinned relative speed.',
          'Now the direction: perpendicular to BC at the 60° pose, leaning as the clockwise spin demands.',
          'So its role: the image segment bc IS this relative vector at scale — ω3 times BC long, the side that closed triangle obc.',
          'Check by closure: vB + vC/B lands exactly on oc — the polygon\u2019s own guarantee.',
          'Hence |vC/B| = 0.4611714 m s⁻¹, perpendicular to BC — the relative side every four-bar polygon turns on.',
        ], answer: '|vC/B| = ω3 × BC = 3.8430951 × 0.120 = 0.4611714 m s⁻¹, perpendicular to BC — the polygon\u2019s side bc.' },
      ] },
      { level: 'L2', questions: [
        { q: 'Re-drive the carried four-bar at 240 rpm, same 60° pose. Find ω2, vB, ω3 and vC, and explain why the polygon\u2019s DIRECTIONS need no re-construction.', solution: [
          'Split the change: 240 rpm is twice 120, so ω2 = 240 × 2π/60 = 25.1327412 rad s⁻¹, twice the register\u2019s 12.5663706.',
          'Take the linearity: at a fixed pose every guide keeps its direction; only the polygon\u2019s SCALE doubles.',
          'Now double the velocities: vB = 2 × 0.7539822 = 1.5079644 m s⁻¹ and vC = 2 × 0.4724967 = 0.9449934 m s⁻¹.',
          'So double the angular speeds: ω3 = 2 × 3.8430951 = 7.6861902 rad s⁻¹, still clockwise, and ω4 = 2 × 4.7249668 = 9.4499336 rad s⁻¹, still anticlockwise.',
          'Check: ω3 × BC = 7.6861902 × 0.120 = 0.9223428 = 2 × 0.4611714 m s⁻¹ — the doubled relative velocity, consistent both ways.',
          'Hence ω2 = 25.1327412 rad s⁻¹, vB = 1.5079644, ω3 = −7.6861902 (CW), vC = 0.9449934 m s⁻¹ — one drawing, doubled scale, unchanged senses.',
        ], answer: 'ω2 = 25.1327412 rad s⁻¹; vB = 1.5079644 m s⁻¹; ω3 = −7.6861902 rad s⁻¹ (clockwise); vC = 0.9449934 m s⁻¹ — everything doubles linearly at a fixed pose.' },
        { q: 'For the carried slider-crank at θ = 60°, find the rod midpoint\u2019s velocity from vB = (−0.8660254, +0.5) and vA = (−0.9769086, 0) m s⁻¹, and confirm its image.', solution: [
          'Split the law: a point that bisects a link bisects its image, so vE is the VECTOR mean of the endpoints, vE = (vB + vA)/2.',
          'Take the components: vE = ((−0.8660254 − 0.9769086)/2, 0.25) = (−0.9214670, +0.25) m s⁻¹.',
          'Now the magnitude: √(0.9214670² + 0.25²) = √(0.8491014 + 0.0625) = √0.9116014 = 0.9547782 m s⁻¹, the register\u2019s pinned midpoint speed.',
          'So the image: e is the exact midpoint of side ba, ratio 0.5 EXACT — one bisection of a line already drawn.',
          'Check the trap: half of |vB| is 0.5, not 0.9547782 — a midpoint\u2019s SPEED is not half the tip\u2019s, for velocities add as vectors.',
          'Hence vE = (−0.9214670, +0.25), |vE| = 0.9547782 m s⁻¹, e the exact midpoint of ba.',
        ], answer: 'vE = (vB + vA)/2 = (−0.9214670, +0.25) m s⁻¹, |vE| = 0.9547782 m s⁻¹; e bisects the image ba (ratio 0.5 EXACT).' },
        { q: 'From vC = 0.4724967 m s⁻¹ and CD = 100 mm, read ω4 for the carried four-bar, sense from image oc.', solution: [
          'Split the read: C moves, D is fixed, so ω4 = vC/CD, image over true length, sense from how oc turns the link.',
          'Take the register\u2019s value, audited by multiplication: 4.7249668 × 0.100 = 0.4724967 m s⁻¹ — exactly the pinned vC.',
          'Now the sense: copied onto the mechanism, oc leans the way the rocker swings about D — anticlockwise.',
          'So under the anticlockwise-positive convention ω4 = +4.7249668 rad s⁻¹; lesson 2.1 printed the same magnitude as a named ACW sense.',
          'Check: the polygon drew oc along the perpendicular to CD, and closure at c guaranteed it.',
          'Hence ω4 = +4.7249668 rad s⁻¹, anticlockwise — one image segment delivering magnitude, audit and sense together.',
        ], answer: 'ω4 = vC/CD, audited by 4.7249668 × 0.100 = 0.4724967 — ω4 = +4.7249668 rad s⁻¹, anticlockwise about D.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The carried four-bar\u2019s polygon prints ω3 = 3.8430951 rad s⁻¹. Audit it with all three Mehmke reads, using I13B = 196.1914059 mm, I13C = 122.9469120 mm and BC = 120 mm.', solution: [
          'Split the theorem: the image triangle bco is similar to the link triangle BCI13 with the same lettering sense, so |bc|/|BC| = |bo|/|BI13| = |co|/|CI13| = ω3 — three reads, one number.',
          'Take the first read at the pole: ω3 × I13B = 3.8430951 × 0.1961914 = 0.7539822 m s⁻¹ — exactly the pinned vB.',
          'Now the second: ω3 × I13C = 3.8430951 × 0.1229469 = 0.4724967 m s⁻¹ — exactly the pinned vC.',
          'So the interior read: ω3 × BC = 3.8430951 × 0.120 = 0.4611714 m s⁻¹ — exactly the pinned |vC/B|.',
          'Check the meaning: three independent lengths times ONE number return three pinned velocities — the similarity is a measurement.',
          'Hence the three reads agree at 3.8430951 rad s⁻¹ — the Mehmke audit, passed.',
        ], answer: 'ω3 × I13B = 0.7539822, ω3 × I13C = 0.4724967, ω3 × BC = 0.4611714 — all three reads return ω3 = 3.8430951 rad s⁻¹.' },
        { q: 'E is the MIDPOINT of the carried coupler. Place e on bc by the image division law, then defend the register\u2019s vE = 0.5854070 m s⁻¹ against the claim that a midpoint\u2019s speed must average its endpoints\u2019 speeds, 0.7539822 and 0.4724967.', solution: [
          'Split the law: ac/ab = AC/AB for ANY point; with BE/EC = 1, e is the exact midpoint of bc, ratio 0.5 EXACT.',
          'Take the register\u2019s read: vE = 0.5854070 m s⁻¹, between the pin speeds as a midpoint\u2019s velocity must.',
          'Now test the claim: the scalar average is (0.7539822 + 0.4724967)/2 = 1.2264789/2 = 0.61323945 m s⁻¹ — far more than the register\u2019s 0.5854070.',
          'So name the error: vE = (vB + vC)/2 with vB and vC pointing different ways — the vector mean of two arrows is shorter than the average of their lengths.',
          'Check: 0.5854070 sits between 0.4724967 and 0.7539822, as a vector mean must.',
          'Hence e bisects bc exactly and vE = 0.5854070 m s⁻¹ — the division law is exact, and the scalar-average claim dies because velocity is a vector.',
        ], answer: 'be/ec = BE/EC = 1, so e bisects bc (ratio 0.5 EXACT); vE = 0.5854070 m s⁻¹, not the scalar average 0.61323945 — velocities add as vectors.' },
      ] },
      { level: 'L4', questions: [
        { q: 'Re-drive the carried slider-crank at ω = 10 rad s⁻¹, half speed, same 60° pose. Find |vB|, ω_rod, vA and |vE|, and state what does NOT change.', solution: [
          'Split what changes: the scale. |vB| = 10 × 0.050 = 0.5 m s⁻¹ EXACT — half the register\u2019s 1.0.',
          'Take the linearity: the constraints are linear in the velocities at a fixed pose, so everything halves and no direction turns.',
          'Now the rod: ω_rod = −2.5607376/2 = −1.2803688 rad s⁻¹, still clockwise; its relative speed |vA/B| = 1.2803688 × 0.200 = 0.2560738 m s⁻¹.',
          'So the piston: vA = −0.9769086/2 = −0.4884543 m s⁻¹ — toward IDC, half the pace.',
          'And the midpoint: components halve to (−0.4607335, +0.125), giving |vE| = 0.4773891 m s⁻¹, exactly 0.9547782/2.',
          'Hence |vB| = 0.5, ω_rod = −1.2803688 rad s⁻¹, vA = −0.4884543, |vE| = 0.4773891 m s⁻¹; pole, guides and senses untouched.',
        ], answer: '|vB| = 0.5 m s⁻¹ (EXACT); ω_rod = −1.2803688 rad s⁻¹ (CW); vA = −0.4884543 m s⁻¹ (toward IDC); |vE| = 0.4773891 m s⁻¹ — a congruent polygon at half scale.' },
        { q: 'The register carries I24A = 90.3849660 mm and I24D = 240.3849660 mm for the four-bar\u2019s centre I24, where line AB crosses line CD. Show that crank and rocker assign the SAME velocity to I24, and read the number.', solution: [
          'Split the geometry: I24, common to links 2 and 4, lies on crank line AB and rocker line CD at once — each link owns a radius to it.',
          'Take the crank\u2019s claim: ω2 × I24A = 12.5663706 × 0.0903849660 = 1.1358110 m s⁻¹, perpendicular to AB.',
          'Now the rocker\u2019s claim: ω4 × I24D = 4.7249668 × 0.2403849660 = 1.1358110 m s⁻¹, perpendicular to CD.',
          'So Kennedy\u2019s theorem speaks: two links, two radii, one identical velocity — 1.1358110 m s⁻¹, the pinned v(I24) for both.',
          'Check the subtlety: the two perpendiculars point DIFFERENT ways (AB and CD are not parallel), yet the magnitudes match to the last digit.',
          'Hence v(I24) = 1.1358110 m s⁻¹ from either link — centre-hunt and polygon live under one velocity law.',
        ], answer: 'ω2 × I24A = 12.5663706 × 0.0903849660 = 1.1358110 and ω4 × I24D = 4.7249668 × 0.2403849660 = 1.1358110 m s⁻¹ — the same v(I24) from both links.' },
      ] },
      { level: 'L5', questions: [
        { q: 'Reconcile the two roads on both machines. Lesson 2.1\u2019s instant-centre road printed, as magnitudes with named senses: ω3 = 3.8430951 rad s⁻¹ clockwise, ω4 = 4.7249668 anticlockwise, ω_rod = 2.5607376 clockwise, vA = 0.9769086 m s⁻¹ toward IDC; the polygons returned −3.8430951, +4.7249668, −2.5607376 and −0.9769086. Prove the agreement machine-exact and settle every sign.', solution: [
          'Split the witness strip: two columns, one per road, and the SAME four numbers land in both — 3.8430951, 4.7249668, 2.5607376, 0.9769086 — magnitudes machine-equal, no redraw owed.',
          'Take the sign audit: under the anticlockwise-positive convention the polygon\u2019s −3.8430951 IS the IC road\u2019s clockwise, and +4.7249668 IS its anticlockwise — the sign is sense-reporting, not a second fact.',
          'Now the slider-crank\u2019s witness on the IC road\u2019s own radii: ω_rod = 1.0/0.3905124838 = 2.5607376 rad s⁻¹, and 2.5607376 × 0.3814950017 = 0.9769086 m s⁻¹ — the piston read through a centre at infinity.',
          'So the piston\u2019s minus: −0.9769086 m s⁻¹ is the named toward-IDC wearing a sign — a travel direction, not a reversal.',
          'Check the mixed-form trap: a signed number plus an unnamed sense is the error the examiner prices — report sign and sense together on both machines.',
          'Hence two methods, one answer: ω3 = −3.8430951 (CW), ω4 = +4.7249668 (ACW), ω_rod = −2.5607376 (CW), vA = −0.9769086 m s⁻¹ toward IDC.',
        ], figures: [{ caption: 'The two-methods witness strip: instant-centre and polygon columns returning the same four numbers — the machine-equality audited here line by line.', svg: tomBS1() }], answer: 'Magnitudes machine-equal at 3.8430951, 4.7249668, 2.5607376, 0.9769086; signs settle as ω3 = −3.8430951 (CW), ω4 = +4.7249668 (ACW), ω_rod = −2.5607376 (CW), vA = −0.9769086 m s⁻¹ toward IDC.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Run the analytic third road on the carried slider-crank (r = 50 mm, l = 200 mm, θ = 60°, ω = 20 rad s⁻¹): from xA = r cosθ + l√(1 − λ² sin²θ) differentiate for vA and reconcile digit-for-digit with the polygon\u2019s −0.9769086 m s⁻¹.', solution: [
          'Split the setup: λ = r/l = 50/200 = 0.25, sinθ = 0.8660254, cosθ = 0.5, and the radical √(1 − 0.0625 × 0.75) = √0.953125 = 0.9762812095.',
          'Take the position to certify the pose: xA = 50 × 0.5 + 200 × 0.9762812095 = 25 + 195.2562419 = 220.2562419 mm, the register\u2019s pinned value — the algebra starts honest.',
          'Now differentiate: vA = dxA/dt = −rω sinθ (1 + λ cosθ/√(1 − λ² sin²θ)) — chain rule on the radical, lλ² folded into rλ.',
          'So evaluate the bracket: λ cosθ/√(…) = 0.125/0.9762812 = 0.1280369, making the factor 1.1280369, and vA = −20 × 0.050 × 0.8660254 × 1.1280369 = −0.9769086 m s⁻¹.',
          'Check: the polygon printed −0.9769086, digit for digit; the minus is the toward-IDC direction.',
          'Check the pose too: sinφ = 50 × 0.8660254/200 = 0.2165064, so φ = 12.5039166°, the pinned inclination. Hence three roads, one answer: the algebra is the polygon\u2019s transcription.',
        ], answer: 'vA = −rω sinθ (1 + λ cosθ/√(1 − λ² sin²θ)) = −20 × 0.050 × 0.8660254 × 1.1280369 = −0.9769086 m s⁻¹ — the polygon\u2019s number, digit for digit.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'A rigid link turns at ω while its frame translates freely; A and B are two points fixed to the link. What is the component of vBA along the link line AB?', options: ['Equal to ω·AB — the speed the rigidity formula hands over', 'Half of ω·AB, because the link midpoint moves at half the tip speed', 'Zero only while the angular acceleration is also zero', 'Small but never exactly zero whenever the link also translates', 'Exactly zero at every instant, whatever the translation and the acceleration are doing'], answer: 4, explain: 'Rigidity fixes the distance AB for good, so the along-link projection of vBA is exactly zero; only the perpendicular component of magnitude ω·AB survives. Option 0 misreads the rigidity formula, which prices the perpendicular part; option 3 is the translation myth — a moving frame adds the same velocity to both points and cancels; option 2 lets acceleration leak into a pure position constraint.' },
      { q: 'In the velocity polygon of the carried four-bar, where do the images of the ground pins A and D plot?', options: ['a midway along the image bc and d just beyond c, both at the polygon scale', 'a at the tip of the crank vector ob and d at the tip of the rocker vector oc', 'a above the pole and d below it, at heights proportional to ω·AB and ω·CD', 'a on the perpendicular raised at b and d on the perpendicular raised at c', 'both coincide exactly with the pole o, because ground pins have zero velocity'], answer: 4, explain: 'The pole is the zero-velocity origin, so every ground pin\u2019s image lands on it — on the four-bar o doubles as a and d. Option 1 misplaces the ground pins at the tips of the moving vectors, which are b and c; option 0 confuses them with coupler images; option 2 invents heights the polygon never draws.' },
      { q: 'On the carried four-bar, a point E of the coupler satisfies BE : EC = 1 : 2, with BE = 40 mm of the 120 mm coupler. Where does its image e plot along the polygon segment bc?', options: ['At the midpoint of bc — every interior point images to the middle of its segment', 'Two thirds of the way from b to c, because the image turn inverts lengths', 'One third of the way from b to c, since the division law keeps be/ec = BE/EC = 1/2', 'At c, because E sits nearer the slower pin and slow points crowd the image', 'Outside the segment bc on the side of b — the law only holds for midpoints'], answer: 2, explain: 'The image division law ac/ab = AC/AB preserves every division ratio, so be/ec = 1/2 places e one third of the way from b toward c. Option 0 is the midpoint default, true only when the point bisects the link; option 1 invents a length inversion the similarity never performs; option 4 denies the law\u2019s generality.' },
      { q: 'The polygon road returns ω3 = −3.8430951 rad s⁻¹ for the carried four-bar, while lesson 2.1\u2019s instant-centre road printed 3.8430951 rad s⁻¹ clockwise for the same coupler. What follows?', options: ['One road is wrong — redraw the polygon until the sign comes out positive', 'The coupler reverses its spin between the two constructions at the same pose', 'Sign and sense are independent — carry only magnitudes in every answer', 'Nothing disagrees: under the anticlockwise-positive convention the minus sign IS the named clockwise sense, and the magnitudes are machine-equal', 'The polygon must adopt the instant-centre road\u2019s sign, because signs are fixed by construction'], answer: 3, explain: 'Magnitudes are machine-equal at 3.8430951 and the sign is the sense convention: read minus as the word clockwise and the two roads return one answer. Option 0 orders a redraw that could only corrupt an honest drawing; option 1 invents a reversal no mechanism performs at a fixed pose; option 2 discards the sense, the error the examiner prices; option 4 mistakes convention for construction.' },
      { q: 'At θ = 60° the carried slider-crank\u2019s polygon gives vA = −0.9769086 m s⁻¹ and ω_rod = −2.5607376 rad s⁻¹. What does the pair of signs actually say?', options: ['The piston recedes toward the outer dead centre while the rod turns anticlockwise', 'The piston travels toward the inner dead centre while the rod turns clockwise', 'The piston reverses direction at this pose, because both signed numbers are negative', 'The rod has no angular velocity at all, since its instant centre lies at infinity', 'The signs are unreadable without first running the analytic loop-closure road'], answer: 1, explain: 'Under the book\u2019s convention each minus is a named sense: the piston\u2019s negative stroke velocity is travel toward the inner dead centre, the rod\u2019s negative sign is clockwise spin. Option 0 flips both readings; option 2 mistakes a steady direction for a reversal; option 3 confuses the centre at infinity with zero spin — the rod spins at 2.5607376 rad s⁻¹ precisely while its centre sits at infinity; option 4 hides behind a road the drawing never needed.' },
    ] },
  ],
}

/* ==================== seat 2.3 (tom203) ==================== */


// seat 2.3 (tom203), ENG RUN 39, theory-of-machines ch.2 — the velocity-story
// capstone seat. The GATE 2026 ME register names the fluid-machinery line
// INSIDE theory of machines: 'Reciprocating And Rotary Pumps; Pelton Wheel,
// Kaplan And' (registry roster verbatim, trailing 'And' included). The sibling
// fluid-mechanics book is PLANNED, not written — its future control-volume
// chapter will own the Bernoulli and Euler-equation derivations — so THIS seat
// reads the machines as velocity-story machines: the velocity triangle at a
// turbine bucket IS the relative-velocity polygon of lesson 2.2 with the blade
// frame replacing the link frame; the reciprocating pump's piston ride IS the
// ch.1 slider-crank with the discharge read from the piston law; the rotary
// gear pump is the positive-displacement cousin. One arithmetic, three
// costumes. Every number rides pin_check_tm2.py 110/110 at engine truth
// exactly, SOURCE_LOG eng-tm-ch02-ground, helper family tomG (c203, f203),
// STUDY-NEVER-REPRODUCE absolute. Honest ledger note: the witness line printed
// 351.16 for the two-jet water power, but the pinned witnesses themselves —
// 176.58 kW per jet and shaft power 319.5007293 = 0.9046912 × (2 × 176.58) —
// force the consistent read 353.16 kW (= 2 × 176.58), which this seat carries
// and derives openly in its worked example.

// ------------------------------------------------------------------
// helper family tomG — palette c203, font f203 (seat 2.3 only)
// ------------------------------------------------------------------
const c203 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8', white: '#ffffff' }
const f203 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const tomGSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const tomGTxt = (x: number, y: number, s: string, size = 13, color = c203.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const tomGLine = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const tomGCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGDot = (x: number, y: number, color = c203.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const tomGPoly = (pts: [number, number][], color = c203.ink, w = 2.5, fill = 'none', dash = ''): string =>
  `<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}" stroke="${color}" stroke-width="${w}" stroke-linejoin="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const tomGArrow = (x1: number, y1: number, x2: number, y2: number, color = c203.ink, w = 2.5): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const ah = 9
  const p2 = `${x2 - ah * Math.cos(ang - 0.42)},${y2 - ah * Math.sin(ang - 0.42)}`
  const p3 = `${x2 - ah * Math.cos(ang + 0.42)},${y2 - ah * Math.sin(ang + 0.42)}`
  return tomGLine(x1, y1, x2, y2, color, w) + `<polygon points="${x2},${y2} ${p2} ${p3}" fill="${color}"/>`
}
const tomGBadge = (cx: number, cy: number, label: string): string =>
  tomGCirc(cx, cy, 11, c203.panel, c203.ink, 1.5) + tomGTxt(cx, cy + 3.5, label, 10.5, c203.ink, 'middle', '700')
const tomGPill = (cx: number, cy: number, s: string, size = 12): string => {
  const wpx = Math.ceil(s.length * size * 0.62 + 24)
  const x = cx - wpx / 2
  const y = cy - size - 5
  return `<rect x="${x}" y="${y}" width="${wpx}" height="${size * 2 + 6}" rx="6" fill="${c203.panel}" stroke="${c203.ink}" stroke-width="1.5"/>` + tomGTxt(cx, y + size + 4, s, size, c203.ink, 'middle', '700')
}
const tomGHalo = (x: number, y: number, s: string, size = 13, color = c203.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f203}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}" paint-order="stroke" stroke="#ffffff" stroke-width="3" stroke-linejoin="round">${s}</text>`

// ------------------------------------------------------------------
// pinned witness numbers (engine truth: pin_check_tm2.py 110/110)
// ------------------------------------------------------------------
const P203 = {
  s2gh: 48.5221599, V1: 47.5517167, u: 21.8737897, Vr1: 25.6779270,
  Vr2: 21.8262380, Vw2: 0.7912627, etaH: 0.9046912, etaIdeal: 0.9936,
  D: 0.6962644, djet: 0.0633749, mR: 10.9864294,
  NsK: 537.2849659, QK: 94.3859252, DK: 5.3491408, uTip: 33.6096431,
  Vw1: 8.6602540, uRel: 24.9493891, Vr1K: 25.4454714, beta1: 11.3322821, wEuler: 291.0680476,
  A: 0.0078540, omega: 4.1887902, Qth: 0.0005236, QthL: 0.5235988,
  Qact: 0.5078908, aRod: 0.0000785, QDA: 1.0419616,
  v90: 0.2094395, vmean: 0.1333333,
}

// ------------------------------------------------------------------
// six body figures tomGF1..tomGF6 + two solution figures tomGS1/tomGS2
// ------------------------------------------------------------------
const tomGF1 = (): string => {
  const g: string[] = []
  const k = 5
  const x0 = 80, yV = 96, yB = 180
  const xV1 = x0 + P203.V1 * k
  const xU = x0 + P203.u * k
  g.push(tomGTxt(360, 22, 'PELTON INLET TRIANGLE TO SCALE — THE JET, THE BUCKET, THE RELATIVE READ', 11.5, c203.ink))
  g.push(tomGLine(xU, yB - 8, xU, yV + 8, c203.sep, 1.2, '4 4'))
  g.push(tomGLine(xV1, yB - 8, xV1, yV + 8, c203.sep, 1.2, '4 4'))
  g.push(tomGArrow(x0, yV, xV1, yV, c203.teal, 3))
  g.push(tomGTxt((x0 + xV1) / 2, yV - 12, 'V1 = 47.5517 m s⁻¹ (the jet)', 11, c203.teal, 'middle', '700'))
  g.push(tomGArrow(x0, yB, xU, yB, c203.amber, 3))
  g.push(tomGTxt((x0 + xU) / 2, yB + 20, 'u = 21.8738 m s⁻¹ (bucket recedes)', 11, c203.amber, 'middle', '700'))
  g.push(tomGArrow(xU, yB, xV1, yB, c203.green, 3))
  g.push(tomGTxt((xU + xV1) / 2, yB + 38, 'Vr1 = 25.6779 m s⁻¹ (the jet seen from the bucket)', 11, c203.green, 'middle', '700'))
  g.push(tomGTxt(520, 88, 'THE LAW ON THIS TRIANGLE', 11.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(520, 112, 'V = u + Vr  (vectors)', 12.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(520, 132, 'the lesson 2.2 polygon, one frame swapped:', 10.5, c203.mid))
  g.push(tomGTxt(520, 148, 'the bucket point replaces the link point', 10.5, c203.mid))
  g.push(tomGTxt(520, 172, 'inlet read: Vr1 = V1 − u', 11, c203.tealInk, 'middle', '700'))
  g.push(tomGTxt(520, 190, '= 47.5517 − 21.8738', 10.5, c203.mid))
  g.push(tomGPill(520, 218, 'Vr1 = 25.6779 m s⁻¹', 12))
  g.push(tomGTxt(360, 262, 'Scale 1 m s⁻¹ = 5 px; drawn from the carried register (H 120 m, Cv 0.98, u = 0.46 V1).', 10.5, c203.mid))
  g.push(tomGTxt(360, 280, 'All three are collinear — the triangle collapses to a line; the law still reads V1 = u + Vr1.', 10.5, c203.mid))
  return tomGSvg(720, 292, 'Pelton inlet triangle to scale: jet speed, bucket speed and relative speed on one collinear axis', g)
}

const tomGF2 = (): string => {
  const g: string[] = []
  const k = 7
  const ox = 240, oy = 240
  const xUt = ox + P203.u * k
  const dx = P203.Vr2 * k * Math.cos((180 - 15) * Math.PI / 180)
  const dyU = P203.Vr2 * k * Math.sin(15 * Math.PI / 180)
  const xVr = ox + dx, yVr = oy - dyU
  const xV2 = xUt + dx, yV2 = oy - dyU
  g.push(tomGTxt(360, 22, 'PELTON OUTLET TRIANGLE TO SCALE — FRICTION (k = 0.85) AND THE 15° DEVIATION', 11.5, c203.ink))
  g.push(tomGLine(ox - 40, oy, 620, oy, c203.sep, 1, '6 4'))
  g.push(tomGTxt(600, 232, 'direction of bucket motion', 10, c203.mid, 'end'))
  g.push(tomGArrow(ox, oy, xUt, oy, c203.amber, 3))
  g.push(tomGTxt((ox + xUt) / 2, oy + 22, 'u = 21.8738 m s⁻¹ (bucket recedes)', 11, c203.amber, 'middle', '700'))
  g.push(tomGArrow(ox, oy, xVr, yVr, c203.green, 3))
  g.push(tomGTxt(110, 186, 'Vr2 = 21.8262 m s⁻¹ (k = 0.85)', 11, c203.green, 'middle', '700'))
  g.push(tomGArrow(xUt, oy, xV2, yV2, c203.red, 3))
  g.push(tomGTxt(319, 206, 'V2 (the leaving jet)', 11, c203.red, 'middle', '700'))
  g.push(tomGLine(xVr, yVr, xV2, yV2, c203.sep, 1, '4 4'))
  g.push(tomGLine(xV2, yV2, xV2, oy, c203.sep, 1.2, '4 4'))
  g.push(tomGDot(xV2, oy, c203.red, 3))
  const arc: [number, number][] = []
  for (let a = 180; a >= 165; a -= 5) arc.push([ox + 34 * Math.cos(a * Math.PI / 180), oy - 34 * Math.sin(a * Math.PI / 180)])
  g.push(tomGPoly(arc, c203.amber, 1.6))
  g.push(tomGTxt(188, 236, '15°', 10.5, c203.amber, 'middle', '700'))
  g.push(tomGTxt(300, 284, 'Vw2 = u − Vr2 cos15° = 0.7913 m s⁻¹ (the residual whirl)', 10.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(560, 84, 'THE OUTLET READ', 11.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(560, 106, 'Vw2 = u − Vr2 cos15°', 11, c203.ink))
  g.push(tomGTxt(560, 124, '= 21.8738 − 21.0825', 10.5, c203.mid))
  g.push(tomGTxt(560, 142, '= 0.7913 m s⁻¹', 11.5, c203.teal, 'middle', '700'))
  g.push(tomGTxt(560, 166, 'the jet almost makes the u-turn;', 10.5, c203.mid))
  g.push(tomGTxt(560, 182, 'a small forward whirl survives,', 10.5, c203.mid))
  g.push(tomGTxt(560, 198, 'and the efficiency prices it (figure F3).', 10.5, c203.mid))
  g.push(tomGTxt(360, 316, 'Scale 1 m s⁻¹ = 7 px; k = 0.85 prices the bucket friction, the 15° deviation prices the imperfect turn.', 10.5, c203.mid))
  g.push(tomGTxt(360, 332, 'Read the residual whirl off the axis: Vw2 = 0.7913 m s⁻¹ — almost nothing survives the turn.', 10.5, c203.mid))
  return tomGSvg(720, 344, 'Pelton outlet triangle to scale: the friction-reduced relative speed at 15 degrees, the leaving jet and the residual whirl', g)
}

const tomGF3 = (): string => {
  const g: string[] = []
  const px0 = 100, px1 = 640, py0 = 300, py1 = 70
  const X = (rho: number): number => px0 + (px1 - px0) * rho
  const Y = (eta: number): number => py0 - (py0 - py1) * eta
  const pts: [number, number][] = []
  for (let i = 0; i <= 100; i++) {
    const rho = i / 100
    pts.push([X(rho), Y(4 * rho * (1 - rho))])
  }
  g.push(tomGTxt(360, 22, 'THE IDEAL-U-TURN EFFICIENCY CURVE 4ρ(1−ρ) — AND WHERE THE REGISTER PARKS THE BUCKET', 11.5, c203.ink))
  g.push(tomGArrow(px0, py0, 660, py0, c203.ink, 2))
  g.push(tomGArrow(px0, py0, px0, 56, c203.ink, 2))
  ;[0, 0.25, 0.5, 0.75, 1].forEach((t) => {
    g.push(tomGLine(X(t), py0, X(t), py0 + 6, c203.ink, 1.2))
    g.push(tomGTxt(X(t), py0 + 20, String(t), 10.5, c203.mid))
  })
  ;[0, 0.5, 1].forEach((t) => {
    g.push(tomGLine(px0 - 6, Y(t), px0, Y(t), c203.ink, 1.2))
    g.push(tomGTxt(px0 - 10, Y(t) + 4, String(t), 10.5, c203.mid, 'end'))
  })
  g.push(tomGTxt(380, 340, 'ρ = u/V1 (the speed ratio)', 11, c203.ink))
  g.push(tomGTxt(100, 44, 'η of the ideal u-turn bucket', 11, c203.ink, 'start'))
  g.push(tomGPoly(pts, c203.teal, 2.6))
  g.push(tomGLine(px0, Y(0.9046912), px1, Y(0.9046912), c203.amber, 1.6, '6 4'))
  g.push(tomGHalo(150, Y(0.9046912) + 15, 'actual register η_h = 0.9047 (friction + 15° priced)', 10.5, c203.amber, 'start', '700'))
  g.push(tomGLine(X(0.46), py0, X(0.46), Y(0.9936), c203.sep, 1.2, '4 4'))
  g.push(tomGArrow(X(0.46) + 8, Y(0.9046912), X(0.46) + 8, Y(0.9936) + 6, c203.amber, 1.6))
  g.push(tomGHalo(312, Y(0.9936) + 14, 'the gap 0.0889', 10.5, c203.amber, 'end', '700'))
  g.push(tomGCirc(X(0.46), Y(0.9936), 7, c203.white, c203.red, 1.6))
  g.push(tomGDot(X(0.46), Y(0.9936), c203.red, 4.5))
  g.push(tomGTxt(X(0.46), Y(0.9936) - 14, 'the register parks here: ρ = 0.46, η = 0.9936', 10.5, c203.ink, 'middle', '700'))
  g.push(tomGCirc(X(0.5), Y(1), 6.5, c203.white, c203.green, 1.6))
  g.push(tomGDot(X(0.5), Y(1), c203.green, 4))
  g.push(tomGHalo(388, 90, 'ρ = 0.5: the ideal ceiling η = 1', 10.5, c203.green, 'start', '700'))
  g.push(tomGTxt(360, 362, 'The curve is 4ρ(1−ρ) — ideal u-turn efficiency against speed ratio ρ, peaking at ρ = 0.5.', 10.5, c203.mid))
  g.push(tomGTxt(360, 378, 'The register parks the bucket at ρ = 0.46 — near, but honestly below, the ceiling.', 10.5, c203.mid))
  return tomGSvg(720, 390, 'Ideal Pelton efficiency curve 4 rho times 1 minus rho, with the register dot at rho 0.46 and the ceiling point at rho 0.5', g)
}

const tomGF4 = (): string => {
  const g: string[] = []
  const k = 8
  const ox = 170, oy = 240
  const xU = ox + P203.uTip * k
  const xW = ox + P203.Vw1 * k
  const yF = oy - 5 * k
  g.push(tomGTxt(360, 22, 'KAPLAN INLET TRIANGLE AT THE TIP — α = 30° AT THE VANES, β1 = 11.33° AT THE BLADE', 11.5, c203.ink))
  g.push(tomGLine(ox, oy, xW, oy, c203.teal, 1.6, '5 4'))
  g.push(tomGLine(ox, oy, ox, yF, c203.green, 1.6, '5 4'))
  g.push(tomGArrow(ox, oy, xU, oy, c203.amber, 3))
  g.push(tomGArrow(ox, oy, xW, yF, c203.ink, 2.6))
  g.push(tomGArrow(xU, oy, xW, yF, c203.red, 3))
  g.push(tomGTxt((ox + xU) / 2, oy + 22, 'u_tip = 33.6096 m s⁻¹ (blade speed at the tip)', 11, c203.amber, 'middle', '700'))
  g.push(tomGTxt(204, 280, 'Vw1 = 8.6603 m s⁻¹ (whirl)', 10.5, c203.teal, 'middle', '700'))
  g.push(tomGTxt(152, 222, 'Vf = 5 m s⁻¹ (axial)', 10.5, c203.green, 'end'))
  g.push(tomGTxt(252, 190, 'V (absolute)', 11, c203.ink, 'start'))
  g.push(tomGTxt(339, 206, 'Vr1 = 25.4455 m s⁻¹ (relative)', 11, c203.red, 'middle', '700'))
  const arcA: [number, number][] = []
  for (let a = 30; a >= 0; a -= 6) arcA.push([ox + 26 * Math.cos(a * Math.PI / 180), oy - 26 * Math.sin(a * Math.PI / 180)])
  g.push(tomGPoly(arcA, c203.ink, 1.4))
  g.push(tomGHalo(210, 224, 'α = 30°', 10.5, c203.ink, 'start', '700'))
  const arcB: [number, number][] = []
  for (let a = 180; a >= 168.7; a -= 3) arcB.push([xU + 34 * Math.cos(a * Math.PI / 180), oy - 34 * Math.sin(a * Math.PI / 180)])
  g.push(tomGPoly(arcB, c203.red, 1.4))
  g.push(tomGHalo(398, 222, 'β1 = 11.33°', 10.5, c203.red, 'end', '700'))
  g.push(tomGPoly([[xU, oy], [xU + 34 * Math.cos(168.7 * Math.PI / 180), oy - 34 * Math.sin(11.3 * Math.PI / 180)], [xU - 34, oy]], c203.panel, 1.2, c203.panel))
  g.push(tomGTxt(578, 84, 'THE TIP READ', 11.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(578, 106, 'Vf = 5 m s⁻¹ — common to every radius', 10.5, c203.mid))
  g.push(tomGTxt(578, 124, 'Vw1 = Vf / tan30° = 8.6602540 m s⁻¹', 10.5, c203.mid))
  g.push(tomGTxt(578, 142, 'u_tip = 33.6096431 m s⁻¹ at N 120 rpm', 10.5, c203.mid))
  g.push(tomGTxt(578, 160, 'Vr1 = √(Vf² + (u − Vw1)²) = 25.4455 m s⁻¹', 10.5, c203.mid))
  g.push(tomGTxt(578, 178, 'β1 = asin(Vf / Vr1) = 11.3322821°', 10.5, c203.mid))
  g.push(tomGTxt(578, 196, 'Euler work u·Vw1 = 291.0680476 J/kg', 10.5, c203.teal, 'middle', '700'))
  g.push(tomGTxt(360, 358, 'Scale 1 m s⁻¹ = 8 px; the boss rides at u = 0.4 × u_tip = 13.4439 m s⁻¹ while Vf stays 5 m s⁻¹.', 10.5, c203.mid))
  g.push(tomGTxt(360, 374, 'Every radius needs its own β1 — that is WHY the Kaplan blade twists from hub to tip.', 10.5, c203.mid))
  return tomGSvg(720, 388, 'Kaplan inlet triangle at the blade tip: axial flow, whirl, blade speed, relative speed and the blade inlet angle', g)
}

const tomGF5 = (): string => {
  const g: string[] = []
  const ax0 = 90, sc = 580 / 1200
  const X = (ns: number): number => ax0 + ns * sc
  g.push(tomGTxt(360, 22, 'THE SPECIFIC-SPEED CENSUS (METRIC) — Ns = N·√P / H¹·²⁵ — A DESIGN MAP, NOT A RANKING', 11.5, c203.ink))
  g.push(tomGRect(X(0), 70, X(60) - X(0), 52, c203.teal, '', 0, 4))
  g.push(tomGRect(X(60), 140, X(400) - X(60), 52, c203.green, '', 0, 4))
  g.push(tomGRect(X(300), 210, X(1200) - X(300), 52, c203.orange, '', 0, 4))
  g.push(tomGTxt(127, 88, 'PELTON / IMPULSE — Ns < 60', 11, c203.ink, 'start', '700'))
  g.push(tomGTxt(127, 106, 'high head, low flow; textbook single-jet sub-range 8.5-30 inside (indicative)', 10.5, c203.mid, 'start'))
  g.push(tomGTxt(291, 158, 'FRANCIS — 60 < Ns < 400', 11, c203.ink, 'start', '700'))
  g.push(tomGTxt(291, 176, 'medium head, medium flow — the runner runs full', 10.5, c203.mid, 'start'))
  g.push(tomGTxt(366, 236, 'PROPELLER / KAPLAN — 300 < Ns < 1200', 11, c203.white, 'start', '700'))
  g.push(tomGTxt(366, 254, 'low head, high flow — the blade swims in a river', 10.5, c203.white, 'start'))
  g.push(tomGLine(X(300), 64, X(300), 272, c203.sep, 1, '5 4'))
  g.push(tomGLine(X(400), 64, X(400), 272, c203.sep, 1, '5 4'))
  g.push(tomGHalo(259, 284, 'the honest overlap: 300-400', 10.5, c203.mid, 'middle', '600'))
  g.push(tomGCirc(X(537.2849659), 236, 7, c203.white, c203.red, 1.6))
  g.push(tomGDot(X(537.2849659), 236, c203.red, 4.5))
  g.push(tomGLine(X(537.2849659), 243, X(537.2849659), 288, c203.sep, 1, '3 3'))
  g.push(tomGTxt(300, 330, 'carried Kaplan register: Ns = 537.2849659', 10.5, c203.ink, 'start', '700'))
  g.push(tomGCirc(X(27.0029), 96, 7, c203.white, c203.red, 1.6))
  g.push(tomGDot(X(27.0029), 96, c203.red, 4.5))
  g.push(tomGLine(X(27.0029), 103, X(27.0029), 288, c203.sep, 1, '3 3'))
  g.push(tomGTxt(10, 330, 'Pelton register: Ns ≈ 27.0 (derived)', 10.5, c203.ink, 'start', '700'))
  g.push(tomGArrow(ax0, 292, 690, 292, c203.ink, 2))
  ;[0, 60, 300, 400, 600, 900, 1200].forEach((t) => {
    g.push(tomGLine(X(t), 292, X(t), 298, c203.ink, 1.2))
    g.push(tomGTxt(X(t), 312, String(t), 10.5, c203.mid))
  })
  g.push(tomGTxt(640, 300, 'specific speed Ns →', 11, c203.ink, 'end'))
  g.push(tomGTxt(360, 350, 'A design map, not a ranking: impulse at high head and thin flow, propeller at low head and river flow.', 10.5, c203.mid))
  g.push(tomGTxt(360, 366, 'The bands overlap 300-400 by design — the census habit places a machine, the machine\u2019s duty decides.', 10.5, c203.mid))
  return tomGSvg(720, 382, 'The metric specific speed census strip: impulse, Francis and propeller bands with the carried Kaplan register placed', g)
}

const tomGF6 = (): string => {
  const g: string[] = []
  const cx = 120, cy = 250, rc = 40
  const lp = 160
  const x90 = cx + Math.sqrt(lp * lp - rc * rc)
  g.push(tomGTxt(360, 22, 'THE RECIPROCATING PUMP DECK — ONE SLIDER-CRANK, THREE STATIONS, ONE DISCHARGE LAW', 11.5, c203.ink))
  g.push(tomGTxt(185, 60, 'THE SLIDER-CRANK, RE-COSTUMED AS A PUMP', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(185, 78, 'bore = stroke = 100 mm → r = 50 mm EXACT', 10.5, c203.mid))
  g.push(tomGTxt(185, 96, 'N = 40 rpm → ω = 4.1887902 rad/s', 10.5, c203.mid))
  g.push(tomGCirc(cx, cy, rc, c203.white, c203.sep, 1.6, '5 4'))
  g.push(tomGLine(cx, cy, cx, cy - rc, c203.ink, 3))
  g.push(tomGDot(cx, cy, c203.ink, 4.5))
  g.push(tomGDot(cx, cy - rc, c203.red, 4))
  g.push(tomGLine(cx, cy - rc, x90, cy, c203.teal, 3))
  g.push(tomGHalo(172, 196, 'rod l = 200 mm', 10.5, c203.tealInk, 'middle', '700'))
  g.push(tomGRect(226, 224, 108, 52, c203.white, c203.ink, 1.8))
  g.push(tomGLine(240, 218, 240, 282, c203.sep, 1, '4 3'))
  g.push(tomGLine(320, 218, 320, 282, c203.sep, 1, '4 3'))
  g.push(tomGTxt(240, 212, 'ODC', 10, c203.mid))
  g.push(tomGTxt(320, 212, 'IDC', 10, c203.mid))
  g.push(tomGRect(x90 - 12, 228, 24, 44, c203.panel, c203.ink, 1.6, 3))
  g.push(tomGDot(x90, cy, c203.red, 3.5))
  g.push(tomGArrow(x90 + 14, cy, x90 + 38, cy, c203.amber, 2))
  g.push(tomGTxt(290, 296, 'v = ωr = 0.2094 m s⁻¹ (peak)', 10.5, c203.amber, 'middle', '700'))
  g.push(tomGTxt(120, 308, 'crank r = 50 mm', 10.5, c203.mid))
  g.push(tomGTxt(185, 322, 'piston area A = (π/4) × 0.1² = 0.0078540 m²', 10.5, c203.mid))
  const rows: { yc: number; th: string; x: number; v: string; ann: string }[] = [
    { yc: 110, th: 'θ = 0°', x: 0, v: 'v = 0', ann: 'x = 0 mm (inner dead centre), v = 0' },
    { yc: 200, th: 'θ = 90°', x: 56.35, v: 'v = 0.2094 m s⁻¹', ann: 'x = 56.35 mm, v = ωr = 0.2094 m s⁻¹ PEAK' },
    { yc: 290, th: 'θ = 180°', x: 100, v: 'v = 0', ann: 'x = 100 mm = stroke (outer dead centre), v = 0' },
  ]
  rows.forEach((r, i) => {
    const pin = 490 + r.x * 0.56
    g.push(tomGBadge(416, r.yc, String(i + 1)))
    g.push(tomGTxt(416, r.yc - 26, r.th, 10.5, c203.mid))
    g.push(tomGRect(478, r.yc - 16, 84, 32, c203.white, c203.ink, 1.6))
    g.push(tomGLine(427, r.yc, pin - 10, r.yc, c203.teal, 2))
    g.push(tomGRect(pin - 8, r.yc - 12, 16, 24, c203.panel, c203.ink, 1.4, 2))
    if (i === 1) {
      g.push(tomGArrow(pin, r.yc - 24, pin + 34, r.yc - 24, c203.amber, 2))
      g.push(tomGTxt(pin + 17, r.yc - 32, r.v, 10.5, c203.amber, 'middle', '700'))
    } else {
      g.push(tomGDot(pin, r.yc - 24, c203.mid, 2.5))
      g.push(tomGTxt(pin, r.yc - 32, r.v, 10.5, c203.mid))
    }
    if (r.x > 0) {
      g.push(tomGLine(490, r.yc + 18, pin, r.yc + 18, c203.sep, 1.2))
      g.push(tomGLine(490, r.yc + 14, 490, r.yc + 22, c203.sep, 1.2))
      g.push(tomGLine(pin, r.yc + 14, pin, r.yc + 22, c203.sep, 1.2))
    }
    g.push(tomGTxt(520, r.yc + 36, r.ann, 10.5, c203.ink))
  })
  g.push(tomGTxt(360, 376, 'THE DISCHARGE LAW: Q_th = A · L · N / 60 on the carried register', 10.5, c203.ink, 'middle', '700'))
  g.push(tomGTxt(360, 394, 'A = 0.0078540 m² (bore 100 mm), L = 0.1 m, N = 40 rpm → Q_th = 0.0005236 m³/s = 0.5235988 L/s', 10.5, c203.mid))
  g.push(tomGTxt(360, 412, 'with Cd 0.97: Q_act = 0.5078908 L/s; slip = 1 − Cd = 3% EXACT; mean speed 2LN/60 = 0.1333333 m s⁻¹', 10.5, c203.mid))
  g.push(tomGTxt(360, 430, 'peak/mean = 0.2094395 / 0.1333333 = π/2 EXACT — the SHM identity on the rod-corrected ride', 10.5, c203.mid))
  return tomGSvg(720, 444, 'The reciprocating pump deck: the slider-crank costume and the three stations at 0, 90 and 180 degrees with displacement and speed reads', g)
}

const tomGS1 = (): string => {
  const g: string[] = []
  const x0 = 120, wpx = 480
  g.push(tomGTxt(320, 24, 'THE η-HONESTY STRIP — WHAT THE IDEAL U-TURN PROMISES, WHAT THE REGISTER BANKS', 11.5, c203.ink))
  g.push(tomGRect(x0, 60, 0.9936 * wpx, 32, c203.teal, '', 0, 4))
  g.push(tomGTxt(352, 80, 'ideal u-turn: η = 0.9936', 11.5, c203.white, 'middle', '700'))
  g.push(tomGRect(x0, 130, 0.9046912 * wpx, 32, c203.amber, '', 0, 4))
  g.push(tomGTxt(337, 150, 'actual register: η_h = 0.9047', 11.5, c203.white, 'middle', '700'))
  g.push(tomGLine(x0 + 0.9936 * wpx, 54, x0 + 0.9936 * wpx, 172, c203.sep, 1, '4 4'))
  g.push(tomGLine(x0 + 0.9046912 * wpx, 124, x0 + 0.9046912 * wpx, 172, c203.sep, 1, '4 4'))
  g.push(tomGArrow(575, 126, 575, 98, c203.amber, 1.6))
  g.push(tomGTxt(300, 114, 'the honest gap 0.0889: friction (k 0.85) + 15° deviation', 10.5, c203.amber, 'middle', '700'))
  g.push(tomGArrow(x0, 190, 620, 190, c203.ink, 2))
  ;[0, 0.5, 1].forEach((t) => {
    const tx = x0 + t * wpx
    g.push(tomGLine(tx, 190, tx, 196, c203.ink, 1.2))
    g.push(tomGTxt(tx, 210, t === 0.5 ? '0.5' : String(t), 10.5, c203.mid))
  })
  return tomGSvg(640, 222, 'The Pelton efficiency honesty strip: the ideal u-turn promise of 0.9936 against the actual 0.9047 with the gap labelled', g)
}

const tomGS2 = (): string => {
  const g: string[] = []
  g.push(tomGTxt(320, 24, 'THE SLIP LADDER — FROM THEORETICAL DISCHARGE TO THE HONEST DELIVERY', 11.5, c203.ink))
  g.push(tomGRect(60, 50, 220, 44, c203.panel, c203.ink, 1.5, 5))
  g.push(tomGTxt(170, 68, 'Q_th = 0.5235988 L/s', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(170, 84, 'theoretical: A·L·N/60', 10, c203.mid))
  g.push(tomGArrow(170, 94, 170, 116, c203.ink, 2))
  g.push(tomGTxt(250, 108, '× Cd 0.97', 10.5, c203.amber, 'start', '700'))
  g.push(tomGRect(60, 120, 220, 44, c203.panel, c203.ink, 1.5, 5))
  g.push(tomGTxt(170, 138, 'Q_act = 0.5078908 L/s', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(170, 154, 'what the pump really delivers', 10, c203.mid))
  g.push(tomGArrow(170, 164, 170, 186, c203.ink, 2))
  g.push(tomGTxt(250, 178, 'slip = 1 − Cd', 10.5, c203.amber, 'start', '700'))
  g.push(tomGRect(60, 190, 220, 44, c203.panel, c203.ink, 1.5, 5))
  g.push(tomGTxt(170, 208, 'slip = 3% EXACT', 11, c203.ink, 'middle', '700'))
  g.push(tomGTxt(170, 224, '0.03 of Q_th, lost in filling', 10, c203.mid))
  g.push(tomGArrow(280, 142, 336, 142, c203.sep, 1.5))
  g.push(tomGHalo(308, 112, 'the return stroke adds the rod side', 10, c203.mid, 'middle', '600'))
  g.push(tomGRect(340, 120, 280, 52, c203.white, c203.teal, 1.6, 5))
  g.push(tomGTxt(480, 140, 'double-acting factor 2 − a/A = 1.99 EXACT', 11, c203.tealInk, 'middle', '700'))
  g.push(tomGTxt(480, 158, 'Q_th(DA) = 1.0419616 L/s (a = 0.0000785 m²)', 10, c203.mid))
  return tomGSvg(640, 248, 'The pump slip ladder: theoretical discharge, times the coefficient of discharge, actual delivery, and the 3 percent slip', g)
}

// ------------------------------------------------------------------
// lesson export (2.3) — body blocks stage pending quiz + exercises
// ------------------------------------------------------------------
export const lessonTom203: Lesson = {
  id: 'tom-turbo-machinery-pumps-pelton-kaplan',
  number: '2.3',
  title: 'Turbo Machinery — Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And',
  concepts: ['velocity triangle', 'bucket frame', 'Pelton impulse register', 'Kaplan propeller register', 'specific speed', 'reciprocating pump discharge', 'slip'],
  objectives: [
    'Read the velocity triangle at a moving blade as the lesson 2.2 relative-velocity polygon with the blade frame replacing the link frame: V = u + Vr, the same one subtraction',
    'Work the Pelton impulse register end to end: jet speed, bucket speed, inlet and outlet relative speeds, the 15 degree deviation, hydraulic efficiency, water power, shaft power and runner geometry',
    'Place any turbine on the metric specific-speed census and read why impulse lives at high head and thin flow while the propeller lives at low head and river flow',
    'Work the Kaplan propeller register: the census confirmation, the flow demand, the runner diameter, the tip inlet triangle, and the blade-twist story from boss to tip',
    'Re-costume the ch.1 slider-crank as a reciprocating pump: theoretical discharge, slip, the piston speed identity, the double-acting correction — then meet the rotary gear pump as the positive-displacement cousin',
    'Compare the three registers in one table — the frame each rides, the vector law each uses, the efficiency each reports, the band each lives in — and know what chapter 3 adds to the polygons',
  ],
  prerequisites: ['tom-velocity-images-worked-mechanisms'],
  sources: ['khurmi-gupta-theory-of-machines-ch06-ch07', 'wikipedia-specific-speed-pelton', 'thermopedia-hydraulic-turbines', 'gate-2026-me-syllabus'],
  blocks: [
    { kind: 'heading', text: 'One Arithmetic, Three Costumes' },
    { kind: 'para', text: 'Lessons 2.1 and 2.2 built two graphical roads across the plane linkage: the velocity polygon for the four-bar, the relative-velocity image for the slider-crank — one arithmetic throughout, the subtraction $v_{BA} = v_B - v_A$ closed point by point on links you could lay out on a single sheet. This seat watches the same arithmetic leave the plane linkage for the machines the GATE 2026 ME register names inside theory of machines: the syllabus line reads \u2018Reciprocating And Rotary Pumps; Pelton Wheel, Kaplan And\u2019 — a fluid-machinery roster riding, deliberately and honestly, inside the machines chapter. The framing must be stated before the first number is touched. The sibling fluid-mechanics book is planned, not written, and its future control-volume chapter will own the Bernoulli and Euler-equation derivations that a full fluid-machinery treatment would carry; borrowing them here would duplicate a sibling that does not yet exist. What is left here — and it is a great deal — is the velocity story: read each machine as a frame and a subtraction, exactly the two ingredients lesson 2.2 trained. The velocity triangle at a turbine bucket IS the relative-velocity polygon of 2.2 with the blade frame replacing the link frame. The reciprocating pump\u2019s piston ride IS the chapter 1 slider-crank with the discharge read off the piston law. The rotary gear pump is the positive-displacement cousin whose story is displacement itself. The promise of the seat: one arithmetic, three costumes — an impulse turbine, a propeller turbine, and a pump — and every number carried on pinned registers the engine has checked.' },
    { kind: 'callout', tone: 'insight', title: 'What this seat refuses to do, and why that is honest', text: 'No control volumes, no Bernoulli derivations, no Euler turbomachinery equation proved from momentum — those belong to the fluid-mechanics book\u2019s future chapter. What this seat carries instead is the kinematic skeleton every one of those derivations stands on: the velocity triangle, the piston law, the displacement arithmetic. Machines are mechanisms wearing fluid costumes, and the mechanism arithmetic is ours to run.' },
    { kind: 'heading', text: 'The Velocity Triangle — the General Polygon' },
    { kind: 'para', text: 'Put a point of a moving blade where the water meets it. The water arrives with an absolute velocity V — measured from the ground, the dam, the casing. The blade point itself is moving: at a Pelton bucket it rides the rim at speed u; at a Kaplan blade a section at radius r rides at its own u(r). The velocity the water appears to have from the blade is the relative velocity Vr, and the three are bound by one vector law: V = u + Vr — read it aloud as \u2018absolute equals blade point plus relative\u2019. This is not a new tool. It is the lesson 2.2 subtraction wearing a different frame: there the link point replaced the ground; here the bucket point replaces the link point. The polygon is drawn the same way, to the same scale, with the same care over which arrow belongs to which frame. What changes is the costume: the frames now belong to rotating blades, and the quantities the exam wants — whirl components, deviations, efficiencies — are all reads off the polygon\u2019s edges.' },
    { kind: 'derivation', title: 'The velocity triangle is the 2.2 polygon in a blade frame', statement: 'At any point of a moving blade, the fluid\u2019s absolute velocity V, the blade point\u2019s velocity u and the relative velocity Vr satisfy V = u + Vr as vectors — the lesson 2.2 relative-velocity law with the blade frame replacing the link frame.', steps: [
      { label: 'Recall the 2.2 law', formula: 'v_{BA} = v_B - v_A', explanation: 'the velocity of A as seen from B is A\u2019s absolute velocity minus B\u2019s absolute velocity — one subtraction, which 2.2 drew as the polygon\u2019s closing edge.' },
      { label: 'Swap the frame', formula: 'V_r = V - u', explanation: 'now the observer is the blade point: the fluid\u2019s relative velocity is its absolute velocity V minus the blade point\u2019s own velocity u.' },
      { label: 'Rearrange', formula: 'V = u + V_r', explanation: 'the same sentence written in the machine\u2019s preferred direction: absolute = blade point + relative — the triangle\u2019s three edges.' },
      { label: 'Watch the Pelton limit', formula: 'V_{r1} = V_1 - u', explanation: 'at a Pelton inlet the jet and the bucket motion are collinear, so the triangle collapses to a line and the subtraction becomes a plain difference of speeds.' },
      { label: 'Watch the Kaplan generality', formula: 'V_r = \\sqrt{V_f^2 + (u - V_{w1})^2}', explanation: 'at an axial blade the absolute velocity has whirl and axial components, so the relative speed closes the right triangle between them — the polygon survives, only its shape changes.' },
    ], result: 'V = u + Vr — one subtraction, three costumes; every triangle this seat draws is this law with numbers poured in.' },
    { kind: 'formula', name: 'Velocity triangle at a blade', latex: 'V = u + V_r', note: 'absolute = blade point + relative; the one subtraction of lesson 2.2 in a rotating frame; $V_{r1} = V_1 - u$ is its collapsed Pelton-inlet form' },
    { kind: 'para', text: 'Three reading conventions keep the triangles honest for the rest of the seat. First, u always belongs to the frame — the blade point — never to the fluid; when the radius changes, u changes with it, and the triangle must be redrawn at the new radius. Second, the fluid\u2019s components get names: the whirl component Vw lies along the blade\u2019s direction of motion and is the component the machine bills for; the axial (or flow) component Vf passes straight through the machine and sets how much fluid the passages swallow. Third, the relative edge carries the physics of contact: whatever friction, turning and deviation the blade does to the flow shows up as a change in Vr between inlet and outlet, never as a change in u. With those conventions fixed, the Pelton register can be walked end to end.' },
    { kind: 'heading', text: 'The Pelton Register — Impulse, Worked End to End' },
    { kind: 'para', text: 'The carried impulse register: head H = 120 m over the nozzle, coefficient of velocity Cv = 0.98, flow Q = 0.15 m³/s per jet, two jets, runner turning at N = 600 rpm. The jet leaves the nozzle with the speed the head offers, discounted by the nozzle\u2019s friction through Cv: the ideal speed is √(2gH) = 48.5221599 m s⁻¹ on this head, and the actual jet speed is V1 = Cv·√(2gH) = 0.98 × 48.5221599 = 47.5517167 m s⁻¹. Every later number in the register is a consequence of these two — the head for the energy on offer, the coefficient for the honesty about the nozzle. Figure F1 draws the inlet read to scale: the jet arrives at V1 along the bucket\u2019s direction of travel, the bucket recedes at u, and the relative speed is the plain difference — the degenerate, collinear triangle the derivation above promised.' },
    { kind: 'figure', caption: 'Figure F1 — The Pelton inlet triangle to scale on the carried register: V1 = 47.5517, u = 21.8738, Vr1 = 25.6779 m s⁻¹ — a triangle collapsed, honestly, into one line', svg: tomGF1() },
    { kind: 'para', text: 'The design choice that sets the whole register is the bucket speed. The ideal u-turn bucket would want u = V1/2 — the speed ratio ρ = u/V1 = 0.5 where the curve of figure F3 peaks — but a real bucket must also carry water away, shed it cleanly, and survive the following bucket\u2019s neighbourhood; the register parks the bucket at u = 0.46 × V1 = 21.8737897 m s⁻¹, near but honestly below the ideal half. With the jet riding in at V1 = 47.5517167 and the bucket receding at 21.8737897, the inlet relative speed is Vr1 = V1 − u = 25.6779270 m s⁻¹ — the jet\u2019s speed as the bucket\u2019s crew sees it. Note what the 0.46 choice has already paid: at ρ = 0.5 the ideal read would be perfect; at ρ = 0.46 the ideal-u-turn ceiling already reads 4 × 0.46 × 0.54 = 0.9936, and the rest of the loss is still to come from friction and deviation.' },
    { kind: 'para', text: 'Inside the bucket, two honest prices are charged. The first is friction: the relative speed leaves smaller than it entered, scaled by the friction coefficient k = 0.85, so Vr2 = 0.85 × 25.6779270 = 21.8262380 m s⁻¹. The second is deviation: the bucket does not quite turn the flow through a full u-turn — the water leaves 15° short of complete reversal, because a bucket that turned the jet fully backward would shed it into the face of the following bucket. The outlet triangle of figure F2 draws the consequence to scale: the leaving relative velocity Vr2 inclined 15° away from the reversal direction, and the leaving absolute velocity V2 = u + Vr2 built from it. The whirl the leaving jet still carries is the small residual Vw2 = u − Vr2·cos15° = 21.8737897 − 21.0825269 = 0.7912627 m s⁻¹ — almost nothing survives the turn, which is exactly what a good bucket is for; the arithmetic of the next paragraph prices the almost.' },
    { kind: 'figure', caption: 'Figure F2 — The Pelton outlet triangle to scale: Vr2 = 21.8262 m s⁻¹ at the 15° deviation, the leaving jet V2, and the residual whirl Vw2 = 0.7913 m s⁻¹ read off the axis', svg: tomGF2() },
    { kind: 'para', text: 'The hydraulic efficiency bills the whirl change. Per unit of water, the work the bucket takes is proportional to the whirl the jet loses, and on this register the read is η_h = 2u(V1 − Vw2)/V1² = 2 × 21.8737897 × (47.5517167 − 0.7912627)/47.5517167² = 0.9046912. The ideal comparator is the u-turn bucket with no friction: η = 4u(V1 − u)/V1² = 4ρ(1−ρ) with ρ = u/V1 — the curve drawn in figure F3, peaking at ρ = 0.5 where it reads 1, and reading 0.9936 at the register\u2019s ρ = 0.46. The honesty gap between 0.9936 and 0.9046912 is 0.0889, and both of its owners are named: the friction price (k = 0.85 shrunk the relative speed) and the deviation price (15° left whirl on the exit). Nothing else is hidden; the curve, the dot and the gap are the whole story of where Pelton efficiency lives.' },
    { kind: 'figure', caption: 'Figure F3 — The ideal u-turn efficiency curve 4ρ(1−ρ) to scale: the register\u2019s dot at ρ = 0.46 reading 0.9936, the ceiling at ρ = 0.5, and the actual η_h = 0.9047 level with the honest 0.0889 gap', svg: tomGF3() },
    { kind: 'formula', name: 'Hydraulic efficiency (Pelton)', latex: '\\eta_h = \\dfrac{2u\\,(V_1 - V_{w2})}{V_1^2}', note: 'ideal u-turn bucket: $\\eta = 4u(V_1 - u)/V_1^2 = 4\\rho(1-\\rho)$ with $\\rho = u/V_1$, peaking at $\\rho = 0.5$' },
    { kind: 'example', title: 'Worked example — the Pelton ledger, from power to geometry', steps: [
      'The register stands: V1 = 47.5517167 m s⁻¹, u = 21.8737897 m s⁻¹, η_h = 0.9046912, Q = 0.15 m³/s per jet, two jets, H = 120 m, N = 600 rpm.',
      'Take the water power per jet first: P_w = ρgQH = 1000 × 9.81 × 0.15 × 120 = 176.58 kW — the head\u2019s endowment per jet, before any efficiency is charged.',
      'Now both jets: 2 × 176.58 = 353.16 kW of water power delivered to the runner\u2019s two buckets.',
      'So the shaft power: η_h × 353.16 = 0.9046912 × 353.16 = 319.5007293 kW — the hydraulic efficiency priced friction and deviation honestly, and the ledger lands engine-exact.',
      'Now the runner geometry, from the bucket speed and the speed: D = 60u/(πN) = 60 × 21.8737897/(π × 600) = 0.6962644 m — the pitch diameter that makes 21.8738 m s⁻¹ at 600 rpm.',
      'Check the jet: d = √(4Q/(πV1)) = √(4 × 0.15/(π × 47.5517167)) = 0.0633749 m — a 63.4 mm jet at 47.55 m s⁻¹.',
      'Hence the jet ratio: m = D/d = 0.6962644/0.0633749 = 10.9864294 — the bucket circle skimming just under eleven jet diameters.',
      'Read the verdict: a jet ratio in the efficient band means each bucket intercepts the jet cleanly without the jet crowding its neighbours — the register\u2019s geometry is comfortable, not squeezed.',
      'Check the chain\u2019s honesty: 319.5007293/353.16 = 0.9046912 exactly — the shaft power is the water power times the hydraulic efficiency, nothing else slipped in.',
      'The census preview: with P = 319.5007293 kW at N = 600 rpm and H = 120 m, the specific-speed formula of the next section reads Ns ≈ 27.0 — deep inside the impulse band; the derivation is carried openly on figure F5.',
    ], answer: 'Water power 176.58 kW per jet, 353.16 kW both jets; shaft power 319.5007293 kW at η_h = 0.9046912; D = 0.6962644 m, d = 0.0633749 m, jet ratio m = 10.9864294 — power, geometry and efficiency closed on one register.' },
    { kind: 'para', text: 'The ledger\u2019s one honest footnote: a draft of the witness line printed 351.16 for the two-jet water power, but the pinned witnesses themselves — 176.58 per jet and a shaft power of 319.5007293 — bind the consistent read 353.16 = 2 × 176.58, since 0.9046912 × 353.16 lands the pinned shaft power to the last decimal. This seat carries 353.16 and shows the arithmetic in the open; a lesson that hides a repair is no lesson. The geometry triplet (D, d, m) is worth a second look: all three come from u, N, Q and V1 — the register\u2019s own numbers — so a change of any input propagates cleanly through them, exactly the ratio-road the exercises will ask you to walk.' },
    { kind: 'heading', text: 'Specific Speed — the Census Strip' },
    { kind: 'para', text: 'One number files every turbine into its drawer: the specific speed Ns = N·√P/H¹·²⁵, with N in rpm, P in kW and H in metres — $N_s = N\\sqrt{P}/H^{1.25}$ in the formula card\u2019s notation. It is a shape index, not a merit mark: machines of similar geometry land in similar Ns bands whatever their size. The metric census this seat adopts divides the shelf into three bands: Pelton/impulse below 60; Francis from 60 to 400; propeller and Kaplan from 300 to 1200 — the Thermopedia bands, with the Indian textbook\u2019s single-jet Pelton sub-range of roughly 8.5-30 named as indicative inside the impulse band, not governing. The bands overlap between 300 and 400, and honest census drawings say so. The physics behind the map is a flow story: an impulse jet handles a thin slice of flow at a tall head — the jet\u2019s V1 is enormous, and the bucket takes it a bucketful at a time — while a propeller swims in a river at a low head and must pass the whole river through its annulus, hence many blades, a twisted blade, a high Ns. Figure F5 draws the strip with this seat\u2019s two registers placed: the Kaplan register lands at Ns = 537.2849659, squarely propeller; the Pelton register, worked from its own N, P and H in the ledger above, lands near 27 — deep impulse. The census is a design map, not a ranking.' },
    { kind: 'figure', caption: 'Figure F5 — The metric specific-speed census to scale: impulse below 60, Francis 60-400, propeller/Kaplan 300-1200, the honest 300-400 overlap, and the carried Kaplan register\u2019s dot at Ns = 537.2849659 with the Pelton register\u2019s derived dot near 27', svg: tomGF5() },
    { kind: 'formula', name: 'Specific speed (metric census)', latex: 'N_s = \\dfrac{N\\sqrt{P}}{H^{1.25}}', note: 'N in rpm, P in kW, H in m; the bands: Pelton/impulse < 60, Francis 60-400, propeller/Kaplan 300-1200 (the metric Thermopedia census)' },
    { kind: 'heading', text: 'The Kaplan Register — Propeller, Worked End to End' },
    { kind: 'para', text: 'The carried propeller register: N = 120 rpm, shaft power P = 10,000 kW, net head H = 12 m, overall efficiency η_o = 0.90. The first move is the census read, because a machine\u2019s identity should be confirmed before it is analysed. The head term: 12¹·²⁵ = 22.3345166. The numerator: N√P = 120 × √10000 = 120 × 100 = 12000. So Ns = 12000/22.3345166 = 537.2849659 — inside the propeller band 300-1200, and the census read CONFIRMS the machine choice rather than merely tolerating it. This is the design map doing its job: nobody chooses a propeller for a 200 m head, and nobody chooses a Pelton for 12 m; the specific speed is the arithmetic that says so before any geometry is drawn. A register that landed at 537 in any other band would be a scandal; here it is the door\u2019s key.' },
    { kind: 'para', text: 'The flow comes from the power register. The water must carry, each second, the energy that becomes 10,000 kW at 90 percent overall efficiency from a 12 m head: Q = P/(ρgH·η_o) = 10⁷/(1000 × 9.81 × 12 × 0.9) = 94.3859252 m³/s — a river, as the band promised. The runner must swallow it axially through the annulus between boss and tip, with the boss ratio fixed at 0.4 (the hub diameter is 0.4 of the tip diameter) and the axial (flow) velocity designed at Vf = 5 m s⁻¹: D = √(Q/((π/4)(1 − 0.4²)·Vf)) = √(94.3859252/(0.7853982 × 0.84 × 5)) = 5.3491408 m. The tip rides fastest: u_tip = πDN/60 = π × 5.3491408 × 120/60 = 33.6096431 m s⁻¹. Note the register\u2019s discipline: the boss, at 0.4 of the diameter, rides at 0.4 of the tip speed — u_boss = 13.4438572 m s⁻¹ — and that ratio is the seed of the twist story two paragraphs ahead.' },
    { kind: 'formula', name: 'Flow demand (power register)', latex: 'Q = \\dfrac{P}{\\rho g H \\eta_o}', note: 'the Kaplan register\u2019s read: P = 10,000 kW at H = 12 m with η_o = 0.90 gives Q = 94.3859252 m³/s; the axial-flow annulus then sets D' },
    { kind: 'para', text: 'Now the inlet triangle at the tip, drawn to scale in figure F4. The guide vanes set the absolute velocity\u2019s direction at α = 30° from the whirl direction; with the axial component fixed at Vf = 5, the whirl component is Vw1 = Vf/tan30° = 8.6602540 m s⁻¹. The blade tip moves at u_tip = 33.6096431 — faster than the whirl itself — so the relative whirl component is u − Vw1 = 33.6096431 − 8.6602540 = 24.9493891 m s⁻¹, pointing backward along the blade\u2019s motion. The relative speed closes the right triangle: Vr1 = √(Vf² + (u − Vw1)²) = √(25 + 622.47) = 25.4454714 m s⁻¹, and its inclination to the tangential direction — the blade\u2019s inlet angle — is β1 = asin(Vf/Vr1) = 11.3322821°. Read the triangle the way 2.2 taught: the absolute edge at 30° from the whirl, the frame edge u_tip along the whirl, and the relative edge Vr1 at 11.33° on the far side — one closed polygon, no new tools.' },
    { kind: 'figure', caption: 'Figure F4 — The Kaplan inlet triangle at the tip to scale: Vf = 5 m s⁻¹ axial, Vw1 = 8.6603 m s⁻¹ whirl at α = 30°, u_tip = 33.6096 m s⁻¹, and the relative edge Vr1 = 25.4455 m s⁻¹ meeting the blade at β1 = 11.33°', svg: tomGF4() },
    { kind: 'para', text: 'The triangle above was drawn at ONE radius — the tip. Walk down the blade toward the boss and nothing stays put: Vf is common to every radius (the axial river does not care where it passes), but u falls linearly to 13.4438572 at the boss, so the relative triangle flattens and β1 grows steeper at every station. A blade that met the flow correctly at the tip would attack it badly at the hub. The Kaplan answer is geometric and beautiful: the blade is TWISTED from hub to tip, each section pitched to its own radius\u2019s inlet angle — and because the register\u2019s load varies seasonally, the whole blade runs on an adjustable mount, re-pitching live to keep every section near its best β1. That is WHY Kaplan blades are adjustable and twisted — not decoration, but the velocity triangle solved continuously along the span. The work the flow pays for the ride: the Euler work per kilogram at the tip is u·Vw1 = 33.6096431 × 8.6602540 = 291.0680476 J/kg — the whirl the guide vanes built, multiplied by the speed of the blade that bills it.' },
    { kind: 'heading', text: 'The Reciprocating Pump Register — the Slider-Crank Re-Costumed' },
    { kind: 'para', text: 'The reciprocating pump is chapter 1\u2019s slider-crank wearing a fluid costume, and the register makes the identity exact: bore 100 mm, stroke 100 mm — so 2r = 100 EXACT, the ch.1 identity with r = 50 mm and the rod l = 200 mm carried from the chapter\u2019s engine — driven at N = 40 rpm, which is ω = 2πN/60 = 4.1887902 rad/s. The piston area is A = (π/4) × 0.1² = 0.0078540 m². Each revolution sweeps the piston through one stroke, so the theoretical discharge is the swept volume per second: Q_th = A·L·N/60 = 0.0078540 × 0.1 × 40/60 = 0.0005236 m³/s = 0.5235988 L/s. Figure F6 draws the costume and the three stations of the ride; the discharge law printed under the deck is the whole register in one line.' },
    { kind: 'figure', caption: 'Figure F6 — The reciprocating pump deck to scale: the slider-crank costume (r = 50 mm, l = 200 mm) and the three stations 0°, 90°, 180° with displacement and piston-speed reads, over the discharge law\u2019s headline numbers', svg: tomGF6() },
    { kind: 'para', text: 'Two reads come off the same deck. The first is the delivery honesty: a real piston does not fill and empty perfectly — valves lag, leakage seeps — and the register prices it with Cd = 0.97: Q_act = 0.97 × 0.5235988 = 0.5078908 L/s, and the slip is defined as slip = 1 − Cd = 3% EXACT — the fraction of the theoretical discharge the pump quietly does not deliver. The second read is the piston\u2019s own kinematics, straight from the ch.1 exact law: at crank angle 90° the rod\u2019s correction term vanishes (sin2θ is zero there), so the piston speed is exactly v = ωr = 4.1887902 × 0.05 = 0.2094395 m s⁻¹ — the peak of the ride. The mean piston speed is the stroke per second: 2LN/60 = 0.1333333 m s⁻¹, and the ratio peak/mean = 0.2094395/0.1333333 = π/2 EXACT — the SHM identity, survived intact even on the rod-corrected ride, whose displacement at 90° reads 56.35 mm, past half-stroke: the rod shifts the position of the peak-speed instant, never the size of the peak speed itself.' },
    { kind: 'formula', name: 'Reciprocating pump discharge', latex: 'Q_{th} = \\dfrac{A\\,L\\,N}{60}', note: 'single-acting; double-acting: $Q_{th} = (2A - a)\\,L\\,N/60$ with a the rod area; A = (π/4)d², L the stroke, N in rpm' },
    { kind: 'formula', name: 'Slip of a reciprocator', latex: '\\text{slip} = 1 - C_d', note: 'on the carried register Cd = 0.97 gives slip 3% EXACT; the rotary cousin\u2019s analogue is the volumetric loss through clearances' },
    { kind: 'para', text: 'Make the pump double-acting — fluid handled on both faces of the piston — and the discharge nearly doubles, but not exactly: the rod occupies area on its own side. The rod area is a = (π/4) × 0.01² = 0.0000785 m² for a 10 mm rod, and the double-acting theoretical discharge is Q_th(DA) = (2A − a)·L·N/60 = (2 × 0.0078540 − 0.0000785) × 0.1 × 40/60 = 1.0419616 L/s. The factor worth memorising is the discharge factor 2 − a/A = 2 − 0.01 = 1.99 EXACT: the rod costs one percent of the ideal doubling, because a/A = 0.0000785/0.0078540 = 0.01 EXACT on this register. The honest sentence: doubling the acting doubles the pumping except where the steel rod lives, and the arithmetic of the exception is one ratio.' },
    { kind: 'heading', text: 'The Rotary Gear Pump — the Positive-Displacement Cousin' },
    { kind: 'para', text: 'The rotary gear pump is the positive-displacement cousin with no piston at all: two meshing gears trap fluid in the tooth spaces and carry it around the casing from inlet to outlet, and the displacement is geometry — cubic centimetres per revolution — rather than a swept stroke. The carried register: displacement 16 cm³/rev at 1450 rpm. The theoretical discharge is the displacement times the speed: Q_th = 16 × 1450/60 = 386.7 cm³/s = 23.2 L/min — the same product law as the reciprocator\u2019s A·L·N/60, with the displacement doing the job of area times stroke. The honest delivery is discounted by the volumetric efficiency: at η_vol = 0.95, Q_act = 0.95 × 23.2 = 22.04 L/min, the 5% loss being back-leak through the clearances between teeth, tips and casing — the rotary analogue of slip, with a different address: not valves that fill imperfectly, but high-pressure fluid sneaking back to the suction side through manufacturing clearances. Note what the machine refuses to do: it cannot tailor its discharge to the load — positive displacement means the geometry dictates the flow, and the pressure takes care of itself.' },
    { kind: 'callout', tone: 'warn', title: 'Slip means two different things in this seat', text: 'In the reciprocating register, slip = 1 − Cd = 3% EXACT: the fraction of theoretical discharge lost to imperfect filling and valve leakage. In the rotary register, the analogous 5% loss is a volumetric-efficiency shortfall — back-leak through clearances — and not every book calls it slip. The exam\u2019s trap is the sign: slip is a LOSS, always subtracted from the theoretical read; an answer of −3%, or of 103% delivery, has the arithmetic inverted.' },
    { kind: 'heading', text: 'One Table, Three Registers, One Look Ahead' },
    { kind: 'table', caption: 'The seat\u2019s three registers (plus the rotary cousin) in one table — the frame, the vector law, the pinned verdict, the honest loss', head: ['Register', 'The frame it rides', 'The vector law it uses', 'The pinned verdict', 'The honest loss'], rows: [
      ['Pelton impulse', 'the bucket point at speed u', 'V1 = u + Vr1 collinear at inlet; V2 = u + Vr2 at 15° from reversal', 'η_h = 0.9046912; ideal 0.9936; shaft 319.5007293 kW', 'friction (k = 0.85) plus the 15° deviation'],
      ['Kaplan propeller', 'the blade section at radius r', 'V = u(r) + Vr with Vf common to all radii', 'Ns = 537.2849659; Q = 94.3859252 m³/s; D = 5.3491408 m', 'every radius needs its own β1; η_o = 0.90 overall'],
      ['Reciprocating pump', 'the piston of the ch.1 slider-crank', 'the piston law v(θ) = ωr(sinθ + (r/2l)sin2θ)', 'Q_th = 0.5235988 L/s; Q_act = 0.5078908 L/s; 2 − a/A = 1.99', 'slip = 1 − Cd = 3% EXACT'],
      ['Rotary gear pump', 'the trapped tooth-space volumes', 'no polygon — pure displacement, 16 cm³/rev', 'Q_th = 23.2 L/min; Q_act = 22.04 L/min', '5% back-leak through the clearances'],
    ] },
    { kind: 'para', text: 'Read the table down its law column and the seat\u2019s thesis closes: one subtraction — V = u + Vr — dressed three ways. The Pelton register\u2019s triangle collapses to a line at inlet and opens 15° at outlet; the Kaplan register\u2019s triangle must be redrawn at every radius because its frame speeds up along the span; the pump needs no polygon at all beyond the piston law the first chapter had already priced. What the three costumes share is the discipline: name the frame, subtract honestly, and let the efficiency or the slip say what the contact cost. Chapter 3 grows the polygons a second ring — acceleration — where every velocity edge sprouts a tangential and a normal component, and the same frame discipline decides which surprises a sliding frame is owed. The velocity shelf of chapter 2 ends here, with machines.' },
    { kind: 'callout', tone: 'exam', title: 'What the register asks at the exam', text: 'From this syllabus line the paper\u2019s habits are predictable: a Pelton efficiency chain (V1 from H and Cv, u from the speed ratio, Vw2 from k and the deviation angle, then η_h), a specific-speed placement (compute Ns, name the band, name the machine), and a pump discharge with slip or the double-acting factor. Each is a two-minute arithmetic on the formulas carded here — the danger is never the calculus, it is the frame discipline: whose speed is u, which velocity is relative, and which direction the slip subtracts.' },
    { kind: 'terms', items: [
      { term: 'velocity triangle', def: 'the vector decomposition at a moving blade: V = u + Vr — absolute equals blade point plus relative; the lesson 2.2 polygon with the blade frame replacing the link frame.' },
      { term: 'bucket (blade) frame', def: 'the reference frame riding the blade point at speed u; the frame whose motion is subtracted to obtain the relative velocity the fluid appears to have from the blade.' },
      { term: 'Pelton impulse register', def: 'this seat\u2019s carried impulse deck: H = 120 m, Cv = 0.98, V1 = 47.5517167 m s⁻¹, u = 21.8737897 m s⁻¹, two jets of 0.15 m³/s, N = 600 rpm, η_h = 0.9046912.' },
      { term: 'Kaplan propeller register', def: 'this seat\u2019s carried propeller deck: N = 120 rpm, P = 10,000 kW, H = 12 m, η_o = 0.90, Ns = 537.2849659, Q = 94.3859252 m³/s, D = 5.3491408 m, tip β1 = 11.3322821°.' },
      { term: 'specific speed', def: 'the shape index $N_s = N\\sqrt{P}/H^{1.25}$ (N rpm, P kW, H m); metric bands: impulse < 60, Francis 60-400, propeller/Kaplan 300-1200 — a design map, not a ranking.' },
      { term: 'reciprocating pump discharge', def: 'the swept-volume product $Q_{th} = ALN/60$; double-acting $(2A - a)LN/60$; on the register Q_th = 0.5235988 L/s and Q_th(DA) = 1.0419616 L/s.' },
      { term: 'slip', def: 'the theoretical discharge\u2019s lost fraction: slip = 1 − Cd, 3% EXACT on the carried register; the rotary cousin\u2019s analogue is the 5% back-leak through clearances.' },
      { term: 'jet ratio', def: 'm = D/d, the bucket circle\u2019s diameter over the jet\u2019s; 10.9864294 on the register — comfortably inside the efficient band the references quote.' },
    ] },
    { kind: 'exercises', title: 'Exercises — run the registers yourself', sets: [
      { level: 'L1', questions: [
        { q: 'The Pelton jet arrives at V1 = 47.5517167 m s⁻¹ while the bucket rides at u = 21.8737897 m s⁻¹. State the velocity-triangle law and read the inlet relative speed.', solution: [
          'Split the law first: V = u + Vr — absolute equals blade point plus relative, lesson 2.2\u2019s subtraction in a blade frame.',
          'Take the Pelton special case: jet and bucket are collinear at inlet, so the triangle collapses to a line — a plain difference of speeds.',
          'Now subtract: Vr1 = V1 − u = 47.5517167 − 21.8737897 = 25.6779270 m s⁻¹ — the jet\u2019s speed as the bucket\u2019s crew sees it.',
          'So name the edges: V1 absolute, u the frame, Vr1 relative — and u belongs to the bucket, never to the water.',
          'Check the sense: the bucket runs away from the jet, so the read must come out smaller — 25.6779270 < 47.5517167, as physics demands.',
          'Hence Vr1 = 25.6779270 m s⁻¹ — the inlet read every later Pelton number is built on.',
        ], answer: 'V = u + Vr; collinear at inlet, so Vr1 = V1 − u = 47.5517167 − 21.8737897 = 25.6779270 m s⁻¹.' },
        { q: 'State the single-acting discharge law and compute the theoretical delivery of the carried pump: bore 100 mm, stroke 100 mm, N = 40 rpm.', solution: [
          'Split the law: Q_th = A·L·N/60 — the swept volume per second, one stroke swept per revolution.',
          'Take the area first: A = (π/4) × 0.1² = 0.0078540 m² for the 100 mm bore.',
          'Now multiply: Q_th = 0.0078540 × 0.1 × 40/60 = 0.0005236 m³/s.',
          'So convert: 0.0005236 m³/s = 0.5235988 L/s — litres, the exam\u2019s preferred unit.',
          'Check the costume: the ch.1 slider-crank re-dressed — same geometry, a fluid question asked of the same ride.',
          'Hence Q_th = 0.0005236 m³/s = 0.5235988 L/s, before any coefficient is charged.',
        ], answer: 'Q_th = A·L·N/60 = 0.0078540 × 0.1 × 40/60 = 0.0005236 m³/s = 0.5235988 L/s.' },
        { q: 'The rotary gear pump displaces 16 cm³ per revolution at 1450 rpm with η_vol = 0.95. Read theoretical and actual delivery, and name the loss\u2019s address.', solution: [
          'Split the law: displacement × speed — the product law again, the tooth-space volume doing area-times-stroke\u2019s job.',
          'Take the product: Q_th = 16 × 1450/60 = 386.6667 cm³/s = 23.2 L/min.',
          'Now charge the volumetric honesty: Q_act = 0.95 × 23.2 = 22.04 L/min.',
          'So name the address: 5% back-leak through the clearances between teeth, tips and casing — the rotary analogue of slip, at a different address than valve lag.',
          'Check the character: positive displacement — geometry dictates the flow, the pressure takes care of itself, no tailoring to the load.',
          'Hence Q_th = 23.2 L/min and Q_act = 22.04 L/min, the 5% loss owned by clearance back-leak.',
        ], answer: 'Q_th = 16 × 1450/60 = 23.2 L/min; Q_act = 0.95 × 23.2 = 22.04 L/min — a 5% clearance back-leak.' },
      ] },
      { level: 'L2', questions: [
        { q: 'The same nozzle and Cv = 0.98 are moved to a 150 m head. Compute the new jet speed, then the new bucket speed at the same ratio u = 0.46·V1.', solution: [
          'Split the chain: V1 = Cv·√(2gH) — the head\u2019s ideal speed discounted by the nozzle\u2019s coefficient, with g = 9.81 m s⁻².',
          'Take the ideal speed at H = 150 m: √(2 × 9.81 × 150) = √2943 = 54.2494240 m s⁻¹ — the square root shown.',
          'Now discount: V1 = 0.98 × 54.2494240 = 53.1644355 m s⁻¹ — up from 47.5517167 on the 120 m register, in the ratio √(150/120).',
          'So carry the design ratio: u = 0.46 × 53.1644355 = 24.4556403 m s⁻¹ — the same 0.46 parking, riding faster with the jet.',
          'Check the scaling: V1 grows as √H and u as V1 — every downstream read rebuilds from these two numbers alone.',
          'Hence V1 = 53.1644355 m s⁻¹ and u = 24.4556403 m s⁻¹ on the 150 m register.',
        ], answer: '√(2 × 9.81 × 150) = 54.2494240; V1 = 0.98 × 54.2494240 = 53.1644355 m s⁻¹; u = 0.46 × 53.1644355 = 24.4556403 m s⁻¹.' },
        { q: 'Walk the carried pump\u2019s slip ladder — Q_th = 0.5235988 L/s, Cd = 0.97 — and read Q_act and the slip, saying what the slip is a fraction OF.', solution: [
          'Split the ladder\u2019s rungs: theoretical discharge, the × Cd step, actual delivery, the slip read — four stations, one honest loss.',
          'Take the first rung as given: Q_th = 0.5235988 L/s, the L1 read.',
          'Now charge the coefficient: Q_act = 0.97 × 0.5235988 = 0.5078908 L/s — the honest delivery once valves lag and leakage seeps.',
          'So read the last rung: slip = 1 − Cd = 1 − 0.97 = 3% EXACT — a fraction of the THEORETICAL read, never of the actual.',
          'Check the figure and the sign: the slip-ladder strip draws exactly these rungs — Q_th, the × Cd step, Q_act, the 3% read — and the ladder descends, never climbs, for slip is a loss: −3% or a 103% delivery has the arithmetic inverted.',
          'Hence Q_act = 0.5078908 L/s and slip = 3% EXACT, taken of Q_th.',
        ], figures: [{ caption: 'The slip ladder on the carried register: Q_th = 0.5235988 L/s descends the × Cd 0.97 step to Q_act = 0.5078908 L/s and the 3% slip read, with the double-acting box 2 − a/A = 1.99 at the right.', svg: tomGS2() }], answer: 'Q_act = 0.97 × 0.5235988 = 0.5078908 L/s; slip = 1 − Cd = 3% EXACT, a fraction of the theoretical discharge.' },
        { q: 'Compute the carried Kaplan\u2019s specific speed — N = 120 rpm, P = 10,000 kW, H = 12 m — name its band, then read Ns if the same machine ran at 150 rpm.', solution: [
          'Split the formula: Ns = N·√P/H¹·²⁵ (N rpm, P kW, H m) — a shape index, not a merit mark.',
          'Take the head term first: 12¹·²⁵ = 22.3345166.',
          'Now the numerator: N√P = 120 × √10000 = 120 × 100 = 12000.',
          'So divide: Ns = 12000/22.3345166 = 537.2849659 — inside the propeller/Kaplan band 300-1200, clear of the honest 300-400 overlap.',
          'Check the census doing its job: the read CONFIRMS the machine choice before any geometry is drawn — nobody parks a Pelton at 537.',
          'Take the ratio read last: Ns scales as N with P and H pinned, so at 150 rpm Ns = 537.2849659 × 150/120 = 671.6062074 — deeper in the same band.',
          'Hence Ns = 537.2849659, propeller band; at 150 rpm it reads 671.6062074.',
        ], answer: 'Ns = 120 × 100/22.3345166 = 537.2849659 — propeller/Kaplan band; at N = 150 rpm, Ns = 671.6062074.' },
      ] },
      { level: 'L3', questions: [
        { q: 'The ideal u-turn efficiency reads 0.9936 but the banked η_h is 0.9046912. Account for the whole gap, naming each owner and its number.', solution: [
          'Split the ceiling first: the ideal u-turn bucket — no friction, full reversal — reads η = 4ρ(1−ρ) with ρ = u/V1; the register parks at 0.46.',
          'Take the parked ceiling: 4 × 0.46 × 0.54 = 0.9936 EXACT — the curve\u2019s promise at ρ = 0.46, a hair below its 0.5 peak.',
          'Now owner one, friction: inside the bucket Vr shrinks by k = 0.85, so Vr2 = 0.85 × 25.6779270 = 21.8262380 m s⁻¹ — the relative edge leaves weakened.',
          'Now owner two, deviation: the exit turns 15° short of full reversal, so Vw2 = u − Vr2·cos15° = 21.8737897 − 21.0825269 = 0.7912627 m s⁻¹ — not the zero the ideal u-turn would bank.',
          'So price the actual: η_h = 2u(V1 − Vw2)/V1² = 2 × 21.8737897 × 46.7604540/2261.1658 = 0.9046912.',
          'Check the ledger closes: 0.9936 − 0.9046912 = 0.0889, and the strip\u2019s gap arrow labels exactly these two owners — nothing else hides in the gap.',
          'Hence the 0.0889 gap is owned by friction (k = 0.85, Vr2 = 21.8262380) and the 15° deviation (Vw2 = 0.7912627), landing η_h at 0.9046912.',
        ], figures: [{ caption: 'The η-honesty strip: the ideal u-turn bar at 0.9936 over the banked bar at 0.9046912, the 0.0889 gap arrow labelled with its two owners — friction (k 0.85) and the 15° deviation.', svg: tomGS1() }], answer: 'Ideal 0.9936 = 4 × 0.46 × 0.54; actual η_h = 0.9046912; gap 0.0889 owned by friction (Vr2 = 21.8262380) and the 15° deviation (Vw2 = 0.7912627).' },
        { q: 'Make the carried pump double-acting (10 mm rod). Why is the factor 1.99 and not 2, what is Q_th(DA), and what would a 20 mm rod give?', solution: [
          'Split the bookkeeping: both piston faces pump, so the return stroke adds the rod side — but the rod OCCUPIES area on its own side.',
          'Take the areas: A = 0.0078540 m² and the rod\u2019s a = (π/4) × 0.01² = 0.0000785 m².',
          'Now write the law: Q_th(DA) = (2A − a)·L·N/60 = (2 × 0.0078540 − 0.0000785) × 0.1 × 40/60 = 1.0419616 L/s.',
          'So read the factor: Q_th(DA)/Q_th(SA) = 2 − a/A = 2 − 0.01 = 1.99 EXACT — the rod costs one percent of the doubling, a/A = (10/100)² = 0.01 EXACT.',
          'Check the ratio: 1.0419616/0.5235988 reads 1.99 at the quoted precision — the doubling, minus exactly the rod\u2019s share.',
          'Now the 20 mm variant: area ratios go as diameter squared, so a/A = (20/100)² = 0.04, the factor drops to 2 − 0.04 = 1.96, and Q_th(DA) = 1.96 × 0.5235988 = 1.0262536 L/s.',
          'Hence factor 1.99 EXACT with Q_th(DA) = 1.0419616 L/s on the 10 mm rod; factor 1.96 with 1.0262536 L/s on a 20 mm rod.',
        ], answer: 'Factor 2 − a/A = 1.99 EXACT (a/A = 0.01), Q_th(DA) = 1.0419616 L/s; a 20 mm rod gives a/A = 0.04, factor 1.96, Q_th(DA) = 1.0262536 L/s.' },
      ] },
      { level: 'L4', questions: [
        { q: 'The Kaplan register must deliver P = 10,000 kW from H = 12 m at η_o = 0.90. Compute Q, then re-read it if η_o fell to 0.80 — which way does each move push the annulus?', solution: [
          'Split the power register: the water carries, each second, the energy that becomes shaft power after the overall efficiency — Q = P/(ρgH·η_o).',
          'Take the register\u2019s read: Q = 10⁷/(1000 × 9.81 × 12 × 0.9) = 94.3859252 m³/s — a river, as the propeller band promised.',
          'Now the honest variant: with η_o = 0.80 the SAME power needs more water — Q = 10⁷/(1000 × 9.81 × 12 × 0.8) = 106.1841658 m³/s.',
          'So read the ratio law: Q grows by 0.9/0.8 = 1.125, and 94.3859252 × 1.125 = 106.1841658 — 12.5% more river for the lazier machine.',
          'Check the geometry consequence: the annulus swallows Q at the design Vf = 5 m s⁻¹, so more Q demands more D — the register\u2019s own read stands at D = √(Q/((π/4)(1 − 0.4²)·Vf)) = 5.3491408 m, the diameter the tip triangle is drawn on.',
          'Hence Q = 94.3859252 m³/s at η_o = 0.90 and 106.1841658 m³/s at 0.80 — efficiency lost is river demanded.',
        ], answer: 'Q = 10⁷/(1000 × 9.81 × 12 × 0.9) = 94.3859252 m³/s; at η_o = 0.80, Q = 94.3859252 × 1.125 = 106.1841658 m³/s — bigger Q, bigger annulus.' },
        { q: 'From the carried Pelton register read D, d and the jet ratio m; then re-read D and m at N = 300 rpm with everything else pinned.', solution: [
          'Split the geometry triplet: all three come from the register\u2019s own numbers — u and N give D, Q and V1 give d, m divides them.',
          'Take D first: D = 60u/(πN) = 60 × 21.8737897/(π × 600) = 0.6962644 m — the pitch diameter that makes 21.8738 m s⁻¹ at 600 rpm.',
          'Now d: d = √(4Q/(πV1)) = √(4 × 0.15/(π × 47.5517167)) = 0.0633749 m — a 63.4 mm jet.',
          'So m = D/d = 0.6962644/0.0633749 = 10.9864294 — the bucket circle skimming just under eleven jet diameters, inside the efficient band.',
          'Now the speed change: D scales as 1/N with u pinned, so halving N to 300 rpm DOUBLES the diameter — D = 2 × 0.6962644 = 1.3925288 m.',
          'Check what does not move: d depends only on Q and V1, both pinned — d stays 0.0633749 m, so m, a doubled D over an unmoved d, doubles too: m = 2 × 10.9864294 = 21.9728588.',
          'Hence D = 0.6962644 m, d = 0.0633749 m, m = 10.9864294; at 300 rpm D = 1.3925288 m and m = 21.9728588, with d unmoved.',
        ], answer: 'D = 0.6962644 m, d = 0.0633749 m, m = 10.9864294; halving N doubles D to 1.3925288 m and m to 21.9728588 — d feels nothing.' },
      ] },
      { level: 'L5', questions: [
        { q: 'On the carried pump (N = 40 rpm, r = 50 mm, l = 200 mm) read the piston speed at θ = 90°, the mean speed and their ratio; then re-read all three at N = 60 rpm and say what changed.', solution: [
          'Split the ride: the ch.1 exact law v(θ) = ωr(sinθ + (r/2l)sin2θ) — and at θ = 90° the rod term dies, sin2θ vanishing there.',
          'Take ω first: ω = 2πN/60 = 2π × 40/60 = 4.1887902 rad s⁻¹.',
          'Now the peak: v(90°) = ωr = 4.1887902 × 0.05 = 0.2094395 m s⁻¹ — the rod absent at this station, the read EXACT, not approximate.',
          'So the mean: the stroke per second is 2LN/60 = 2 × 0.1 × 40/60 = 0.1333333 m s⁻¹.',
          'Check the identity: peak/mean = 0.2094395/0.1333333 = π/2 EXACT — the SHM identity survives the rod-corrected ride, whose 90° displacement (56.35 mm) shifts the peak\u2019s position, never its size.',
          'Now the 60 rpm re-read: ω = 6.2831853, v_peak = 0.3141593 m s⁻¹, mean = 2 × 0.1 × 60/60 = 0.2 m s⁻¹ — both speeds scale with N.',
          'Check the ratio again: 0.3141593/0.2 = π/2, unchanged — the ratio is a shape number, blind to the speed.',
          'Hence at 40 rpm: 0.2094395 and 0.1333333 m s⁻¹ with ratio π/2 EXACT; at 60 rpm: 0.3141593 and 0.2 m s⁻¹ with the ratio still π/2.',
        ], answer: 'v(90°) = ωr = 0.2094395 m s⁻¹, mean = 0.1333333 m s⁻¹, ratio π/2 EXACT; at 60 rpm: 0.3141593 and 0.2 m s⁻¹, ratio still π/2 — only the sizes moved.' },
      ] },
      { level: 'L6', questions: [
        { q: 'Specify the speed: a double-acting unit on the carried geometry (bore 100 mm, stroke 100 mm, 10 mm rod, Cd = 0.97) must deliver at least 1.5 L/s ACTUAL. Decide between the standard speeds 40 and 60 rpm, and verify the winner.', solution: [
          'Split the demand: the spec prices the ACTUAL delivery, so the theoretical read must clear 1.5/0.97 — the slip ladder climbed in reverse.',
          'Take the theoretical target: Q_th needed = 1.5/0.97 = 1.5463918 L/s.',
          'Now the 40 rpm endowment: Q_th(DA) = 1.0419616 L/s, and after the coefficient Q_act = 0.97 × 1.0419616 = 1.0107028 L/s < 1.5 — 40 rpm is defeated outright.',
          'So invoke the scaling law: Q_th ∝ N with geometry pinned, N needed = 40 × 1.5463918/1.0419616 = 59.3646 rpm — and speeds are chosen UP, never down: 60 rpm.',
          'Check the candidate\u2019s theory: at N = 60 the product law reads Q_th(DA) = (2A − a)·L·N/60 with N/60 = 1 — 1.5629423 L/s at full precision.',
          'Now charge the coefficient: Q_act = 0.97 × 1.5629423 = 1.5160541 L/s ≥ 1.5 — the spec clears, slip honestly priced.',
          'Check the other road: 40 rpm could only be rescued by a bigger bore or stroke — geometry the question fixed.',
          'Hence 60 rpm: Q_th(DA) = 1.5629423 L/s and Q_act = 1.5160541 L/s ≥ 1.5 L/s — the least standard speed that meets the spec.',
        ], answer: '40 rpm fails (Q_act = 1.0107028 L/s); N needed = 59.3646, so take 60 rpm: Q_th(DA) = 1.5629423 L/s, Q_act = 1.5160541 L/s ≥ 1.5 L/s.' },
      ] },
    ] },
    { kind: 'quiz', title: 'Check yourself', items: [
      { q: 'On the ideal u-turn curve η = 4ρ(1−ρ) with ρ = u/V1, the efficiency peaks at which speed ratio?', options: [
        '0.46 — the register\u2019s parked ratio, mistaken for the optimum',
        '0.54 — that parking\u2019s complement, mistaken for the optimum',
        '0.5 — where 4ρ(1−ρ) peaks EXACT: 4 × 0.5 × 0.5 = 1',
        '1/π ≈ 0.3183 — a constant borrowed from the pump\u2019s piston-ride identity',
        '0.25 — half of the half, read off no curve at all',
      ], answer: 2, explain: 'Differentiate 4ρ(1−ρ) or complete the square: the peak sits at ρ = 0.5, where η reads 1 — option 2. Option 0 confuses the register\u2019s HONEST parking at 0.46 (chosen for bucket clearance, not for the curve\u2019s top) with the optimum. Option 1 quotes 1 − ρ of that parking. Option 3 borrows π from the pump\u2019s piston-ride identity, a different machine\u2019s constant. Option 4 takes a square root no curve asked for. The register banks 0.9936 at 0.46 precisely because it sits near, but honestly below, the optimum.' },
      { q: 'The carried Kaplan register computes Ns = 537.2849659 (N = 120 rpm, P = 10,000 kW, H = 12 m). The honest placement on the metric census reads…', options: [
        'the impulse shelf, below 60 — as if the number lost a factor of ten',
        'the Francis band 60-400 — the head exponent fumbled so H¹·²⁵ read small',
        'the Pelton sub-band 8.5-30 — the single-jet range quoted as governing',
        'none of the bands — 537 overshooting a census that must top out lower',
        'the propeller/Kaplan band 300-1200 — and the read CONFIRMS the machine choice',
      ], answer: 4, explain: 'Ns = N·√P/H¹·²⁵ = 120 × 100/22.3345166 = 537.2849659, squarely in the propeller/Kaplan band 300-1200 — option 4, the census confirming the machine choice before any geometry. Option 0 misplaces a propeller on the impulse shelf. Option 1 files it as Francis by fumbling the 1.25 head exponent. Option 2 quotes the Pelton sub-band 8.5-30 as if it governed every machine. Option 3 distrusts a correct read — the bands top out at 1200 and 537 sits inside.' },
      { q: 'The carried single-acting pump reads Q_th = 0.5235988 L/s with Cd = 0.97. Slip and actual delivery read…', options: [
        'slip = 1 − Cd = 3% EXACT, and Q_act = 0.97 × 0.5235988 = 0.5078908 L/s',
        'slip = −3% — the pump GAINS 3% on the theoretical read',
        'slip = 97% — the coefficient of discharge itself read as the loss',
        'slip = 3% of Q_act, so Q_act = 1.03 × 0.5235988 = 0.5393068 L/s',
        'slip = 0.03 L/s — a percentage demoted to an absolute volume',
      ], answer: 0, explain: 'Slip is defined as 1 − Cd, a LOSS always subtracted from the theoretical read: 3% EXACT, Q_act = 0.5078908 L/s — option 0. Option 1 inverts the sign and grants the pump a gain it never earned. Option 2 quotes Cd itself as the loss — 97% would make the pump nearly useless. Option 3 takes the fraction of the WRONG base (the actual, not the theoretical) and inflates the delivery. Option 4 demotes a percentage to an absolute volume. The warn callout made the sign discipline the exam trap.' },
      { q: 'The carried pump runs double-acting, 10 mm rod on a 100 mm bore. The discharge factor and Q_th(DA) read…', options: [
        '2 − a/A = 1.99 EXACT, giving Q_th(DA) = 1.0419616 L/s',
        'exactly 2 — the rod is thin enough to ignore at any precision',
        '2 − 0.1 = 1.9 — the rod\u2019s DIAMETER ratio read where the AREA ratio belongs',
        '2 + a/A = 2.01 — the rod\u2019s area ADDED to the swept volume',
        '1.01 — the rod\u2019s share a/A misquoted as the factor itself',
      ], answer: 0, explain: 'The return stroke adds the rod side, but the rod occupies area there: Q_th(DA) = (2A − a)·L·N/60, factor 2 − a/A with a/A = (10/100)² = 0.01 EXACT — 1.99, and Q_th(DA) = 1.0419616 L/s — option 0. Option 1 ignores the rod the question named. Option 2 is the classic slip: 10/100 is a diameter ratio, but areas go as the square. Option 3 lets the rod ADD volume it physically blocks. Option 4 quotes the rod\u2019s share as the factor. One percent of the doubling, priced honestly.' },
      { q: 'At the Kaplan tip station (Vf = 5, Vw1 = 8.6602540, u_tip = 33.6096431 m s⁻¹), the relative velocity\u2019s whirl component reads…', options: [
        '42.2698971 m s⁻¹ — u_tip and Vw1 added as if they pointed alike',
        '24.9493891 m s⁻¹ — u_tip − Vw1, the blade tip outrunning the whirl',
        '8.6602540 m s⁻¹ — the absolute frame\u2019s whirl quoted as the relative component',
        '5 m s⁻¹ — Vf borrowed into the whirl slot',
        '25.4454714 m s⁻¹ — the full relative speed quoted as its whirl component',
      ], answer: 1, explain: 'The triangle\u2019s law V = u + Vr puts the relative whirl leg at u − Vw1 = 33.6096431 − 8.6602540 = 24.9493891 m s⁻¹ — option 1, the tip outrunning the whirl it meets. Option 0 adds components that oppose along the whirl axis. Option 2 quotes the absolute whirl as if the blade stood still. Option 3 swaps the axial component into the whirl slot. Option 4 quotes the hypotenuse 25.4454714 — the whole relative speed — where only its whirl leg was asked.' },
    ] },
  ],
}


export const chapter2: Chapter = {
  number: 2,
  slug: 'velocity-analysis',
  title: 'Velocity Analysis',
  summary:
    'Velocity of mechanism points by the instantaneous-centre method (the Kennedy-Arnhold theorem locating the centres) and by the relative-velocity method (velocity polygons); the velocity-image principle; and worked engines and quick-return mechanisms as the honest test beds.',
  status: 'complete',
  lessons: [lessonTom201, lessonTom202, lessonTom203],
  plannedLessons: [],
}
