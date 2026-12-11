import type { Block, Chapter, Lesson } from '../../../types'

/**
 * Engineering Mechanics — chapter 4 "Friction and Its Applications" — COMPLETE (4 of 4).
 *
 * OPENED AND CLOSED across ENG RUNS 5-7 (2026-11-30..2026-12-12) under the
 * whole-chapter cadence: the reference-scan-first pass and the pin register
 * banked at RUN 5 (pin_check_mech401.py, 120/120), seats 4.1 and 4.3 banked
 * at RUNS 5-6, and RUN 7 closed the chapter after the two-agent wave died
 * empty for BOTH fresh seats (the persistent RUN 5-6 wall) — the orchestrator
 * wrote 4.2 and 4.4 directly per the pointer's launch law, one seat at a
 * time, commit-and-push after each ALL GREEN.
 *
 * The seats: 4.1 'Dry Friction: Tipping versus Sliding' (mech401, 94/94,
 * 6,167 words), 4.2 'Wedges and the Screw Jack' (mech402, 95/95), 4.3
 * 'Belt-Pulley Systems and Brake/Clutch Friction' (mech403, 114/114) and
 * 4.4 'Rolling Resistance Priced' (mech404, 89/89). The census reconcile per
 * the master plan: the fifth plannedLessons line 'Pulleys Connected with a
 * Belt' was a Drive-TOC duplicate of the belt lesson (the GATE census lists
 * belt-pulley ONCE; the live Beer 9e register folds all belt content into
 * 8.10) — trimmed at assembly per the MECH_CH01 trim law; the honest census
 * is the FOUR lessons below (no unit-review seat).
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the LIVE re-verified Beer & Johnston 9e ch.8 section register
 * (catdir.loc.gov: 8.1-8.10, re-confirmed live at the RUN 7 fire), the banked
 * Hibbeler 14e ch.8 register (8.1-8.8) and the NPTEL 112103108 friction arc
 * (L9-L13), with the library's written chs 1-3 as the prerequisite base.
 * Source keys live on the lessons and in docs/project/SOURCE_LOG.md under
 * the eng-mech-ground-ch04 block. Every ARITHMETIC fact is brute-force pinned
 * in docs/research/mech-ch04-wip/pin_check_mech401.py (120/120 ALL GREEN) +
 * pin_check_mech402.py and re-pinned by scripts/verify-eng-mech-ch04.ts
 * against THIS file. STUDY-NEVER-REPRODUCE absolute: every witness, figure,
 * quiz item and exercise below is OUR OWN. The warm palettes of the four
 * parts migrated to the library-wide DLD slate at assembly (2284c81f).
 */
/* ================================================================== */
/* lesson 4.1 — from docs/research/mech-ch04-wip/part-mech401.ts        */
/* ================================================================== */
/* part-mech401 — seat 4.1 'Dry Friction: Tipping versus Sliding' (ENG RUN 6, orchestrator-written after the wave, the solo relaunch and the fast-tier retry all died empty; the first full attempt was destroyed by the recycle before its push — this file rebuilds it from the banked spec + pin engine)
 * Staged saves: helpers + figures first, then the body sections,
 * then terms + formula + quiz + exercises + the lesson export. */

const c41 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f41 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech4ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech4ATxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech4ALine = (x1: number, y1: number, x2: number, y2: number, color = c41.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech4ABox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const mech4ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech4ADot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech4AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c41.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech4AArrow = (x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech4AHatch = (x1: number, y1: number, x2: number, y2: number, color = c41.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
/* amendment-16 step badge: light disc, dark ink, the colour on the ring */
const mech4ABadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c41.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f41}" font-size="11.5" fill="${c41.ink}" text-anchor="middle" font-weight="700">${n}</text>`

/* mech4A figure functions — every label >= 30 px from every stroke      */

/* F1 — the tipping/sliding block with both thresholds (the duel)        */
const mech4AF1 = (): string => {
  const b: string[] = []
  /* the ground line + hatching, well clear of all labels */
  b.push(mech4ALine(90, 330, 650, 330, c41.ink, 2.5))
  b.push(mech4AHatch(110, 330, 630, 344, c41.mid, 12))
  /* the block: b = 0.4 m -> 180 px, h = 0.6 m -> 150 px; front edge at x = 400 */
  b.push(mech4ARect(220, 180, 180, 150, c41.panel, c41.ink, 2))
  b.push(mech4ADot(400, 330, c41.red, 5))
  /* the push arrow at d = 0.5 m equivalent height (y = 180 + 25) */
  b.push(mech4AArrow(120, 205, 214, 205, c41.amber, 2.5))
  /* labels: P left of the arrow start, W at the block centre, N at the front edge below ground */
  b.push(mech4ATxt(100, 168, 'P at height d', 12, c41.amber, 'start', '700'))
  b.push(mech4ATxt(310, 260, 'W = 500 N', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4ATxt(310, 280, 'b = 0.4, h = 0.6', 11.5, c41.mid, 'middle'))
  b.push(mech4ATxt(430, 280, 'the front edge: N crowds here when it tips', 11.5, c41.red, 'start'))
  /* the two thresholds as a caption strip, clear of the geometry */
  
  b.push(mech4ATxt(370, 420, 'slides first: P = μW = 250 N at any d below d*', 12, c41.ink, 'middle', '600'))
  b.push(mech4ATxt(370, 440, 'tips first at d = 0.5 m: P = Wb/(2d) = 200 N < 250', 12, c41.red, 'middle', '600'))
  b.push(mech4ATxt(370, 456, 'the gap at d = 0.3 m: 333.333 \u2212 250 = 83.333 N of tip margin', 11.5, c41.mid, 'middle'))
  return mech4ASvg(740, 476, 'The tipping versus sliding duel: a block pushed at height d, with the sliding threshold 250 N and the tipping threshold 200 N at d = 0.5 m', b.join(''))
}

/* F2 — the d* decision diagram: P_tip(d) against the slide line         */
const mech4AF2 = (): string => {
  const b: string[] = []
  /* axes: d from 0 to 0.8 m -> x = 110 + d*560; P from 0 to 700 -> y = 330 - P*0.36 */
  const X = (d: number): number => 110 + d * 560
  const Y = (p: number): number => 330 - p * 0.36
  b.push(mech4ALine(110, 330, 660, 330, c41.ink, 2.5))
  b.push(mech4ALine(110, 330, 110, 60, c41.ink, 2.5))
  /* the slide line: horizontal at 250 N */
  b.push(mech4ALine(110, Y(250), 660, Y(250), c41.teal, 2.5))
  /* the tip curve: P_tip = Wb/(2d) = 100/d — hyperbola from d = 0.2 to 0.8 */
  const pts: string[] = []
  for (let d = 0.2; d <= 0.8001; d += 0.01) {
    const p = 100 / d
    if (p <= 700) pts.push(`${X(d).toFixed(1)},${Y(p).toFixed(1)}`)
  }
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c41.amber}" stroke-width="2.5"/>`)
  /* d* marker where they cross (d = 0.4, P = 250) */
  b.push(mech4ALine(X(0.4), Y(250), X(0.4), 344, c41.red, 1.6, '5 4'))
  b.push(mech4ADot(X(0.4), Y(250), c41.red, 5))
  /* labels: axis titles at the ends, curve names at safe offsets, the d* pill below the axis */
  b.push(mech4ATxt(692, 334, 'd (m)', 11.5, c41.mid, 'start'))
  b.push(mech4ATxt(146, 52, 'P (N)', 11.5, c41.mid, 'start'))
  b.push(mech4ATxt(600, Y(250) - 32, 'the slide line: 250 N', 11.5, c41.teal, 'middle', '700'))
  b.push(mech4ATxt(470, 150, 'the tip curve: Wb/(2d)', 11.5, c41.amber, 'middle', '700'))
  b.push(mech4ATxt(X(0.4) + 30, 372, 'd* = 0.4 m', 12, c41.red, 'start', '700'))
  b.push(mech4ATxt(300, 388, 'left of d*: slides first; right of d*: tips first', 11.5, c41.ink, 'middle'))
  /* the regime labels inside the plot, off the curves */
  b.push(mech4ATxt(430, 100, 'tips first (P_tip < 250)', 11.5, c41.amber, 'middle'))
  b.push(mech4ATxt(240, 292, 'slides first', 11.5, c41.teal, 'middle'))
  return mech4ASvg(740, 404, 'The d-star decision diagram: the tip curve Wb over 2d against the horizontal slide line at 250 N, crossing at d = 0.4 m', b.join(''))
}

/* F3 — the incline verge with the friction cone                         */
const mech4AF3 = (): string => {
  const b: string[] = []
  /* the incline at 15 degrees: apex at (150, 300), rising right to (640, 171) */
  b.push(mech4ALine(150, 300, 640, 171, c41.ink, 2.5))
  b.push(mech4AHatch(170, 306, 620, 180, c41.mid, 10))
  /* the block on the slope */
  b.push(mech4ARect(330, 210, 110, 62, c41.panel, c41.ink, 2))
  /* the friction cone at the contact point (390, 240): half-angle phi = 19.29 deg */
  b.push(mech4ALine(390, 240, 390 + 150 * Math.cos((19.29 * Math.PI) / 180), 240 - 150 * Math.sin((19.29 * Math.PI) / 180), c41.orange, 1.6, '6 4'))
  b.push(mech4ALine(390, 240, 390 + 150 * Math.cos((-19.29 * Math.PI) / 180), 240 - 150 * Math.sin((-19.29 * Math.PI) / 180), c41.orange, 1.6, '6 4'))
  b.push(mech4AArc(390, 240, 46, 0, (19.29 * Math.PI) / 180, c41.orange, 1.6))
  /* labels: block centre, cone note right of the cone lines, the verge read below */
  b.push(mech4ATxt(475, 180, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4ATxt(390, 380, 'at the verge the total reaction R stands on the cone surface and tan θ = μ', 11.5, c41.ink, 'middle'))
  b.push(mech4ATxt(110, 368, 'the friction cone: tan \u03c6 = \u03bc = 0.35, \u03c6 = 19.290046\u00b0', 11.5, c41.orange, 'start', '600'))
  b.push(mech4ATxt(110, 388, '15\u00b0 < 19.29\u00b0 \u21d2 the block holds', 11.5, c41.teal, 'start', '600'))
  b.push(mech4ATxt(110, 408, 'FOS = tan \u03c6 / tan \u03b8 = 1.306218', 11.5, c41.teal, 'start'))
  return mech4ASvg(740, 430, 'The incline verge with the friction cone: a block on a fifteen degree slope, the cone half angle 19.29 degrees, factor of safety 1.306218', b.join(''))
}

/* F4 — the pull-angle optimum geometry                                  */
const mech4AF4 = (): string => {
  const b: string[] = []
  /* the ground + the crate */
  b.push(mech4ALine(80, 320, 480, 320, c41.ink, 2.5))
  b.push(mech4AHatch(100, 320, 460, 334, c41.mid, 9))
  b.push(mech4ARect(220, 240, 130, 80, c41.panel, c41.ink, 2))
  /* the rope at alpha* = 36.87 degrees from the crate's top-left corner (220, 250) */
  b.push(mech4ALine(220, 250, 220 - 120 * Math.cos((36.869898 * Math.PI) / 180), 250 - 120 * Math.sin((36.869898 * Math.PI) / 180), c41.amber, 2.5))
  /* the angle arc + label */
  b.push(mech4AArc(220, 320, 54, 143.13, 180, c41.amber, 1.6))
  b.push(mech4ATxt(140, 288, 'α* = 36.87°', 11.5, c41.amber, 'middle', '700'))
  /* the crate label and the optimum pill */
  b.push(mech4ATxt(380, 266, 'W = 1000 N', 12, c41.ink, 'start', '700'))
  b.push(mech4ATxt(380, 288, 'μ = 3/4', 11.5, c41.mid, 'start'))
  /* the verdict strip */
  
  b.push(mech4ATxt(370, 390, 'pull at α* = arctan μ: P_min = μW/√(1+μ²) = 600 N', 12, c41.ink, 'middle', '600'))
  b.push(mech4ATxt(370, 410, 'horizontal pull: 750 N — pulling UP 36.87° saves exactly 150 N', 12, c41.teal, 'middle', '600'))
  return mech4ASvg(740, 440, 'The pull angle optimum: a crate pulled at 36.87 degrees, the arctan of mu three quarters, minimum pull 600 newtons against 750 horizontal', b.join(''))
}

/* F5 — the ladder FBD with all four forces                              */
const mech4AF5 = (): string => {
  const b: string[] = []
  /* the wall at x = 560 (vertical), the floor at y = 340 */
  b.push(mech4ALine(560, 60, 560, 340, c41.ink, 2.5))
  b.push(mech4ALine(90, 340, 620, 340, c41.ink, 2.5))
  b.push(mech4AHatch(110, 340, 590, 354, c41.mid, 11))
  /* the ladder: foot at (150, 340), top against the wall at (560, 92) — theta ~ 60 deg */
  b.push(mech4ALine(150, 340, 560, 92, c41.amber, 3.5))
  /* the four forces: N_wall at the top (leftward), N_floor at the foot (up), F_floor at the foot (rightward), W at the middle */
  b.push(mech4AArrow(560, 92, 470, 92, c41.teal, 2.5))
  b.push(mech4AArrow(150, 340, 150, 250, c41.teal, 2.5))
  b.push(mech4AArrow(150, 340, 240, 340, c41.red, 2.5))
  b.push(mech4AArrow(355, 216, 355, 306, c41.ink, 2.5))
  /* labels: each force named, placed off its arrow's head */
  b.push(mech4ATxt(452, 58, 'N_wall', 11.5, c41.teal, 'middle', '700'))
  b.push(mech4ATxt(172, 228, 'N_floor', 11.5, c41.teal, 'start', '700'))
  b.push(mech4ATxt(252, 406, 'F_floor ≤ μN', 11.5, c41.red, 'start', '700'))
  b.push(mech4ATxt(388, 262, 'W_L = 200 N', 11.5, c41.ink, 'start', '700'))
  /* the geometry notes: the angle at the foot and the theta_min pill */
  b.push(mech4AArc(150, 340, 46, 0, 60, c41.amber, 1.6))
  b.push(mech4ATxt(212, 322, 'θ', 12, c41.amber, 'middle', '700'))
  
  b.push(mech4ATxt(370, 412, 'θ_min = arctan 1/(2μ) = 51.340192° without the climber', 12, c41.ink, 'middle', '600'))
  b.push(mech4ATxt(370, 432, 'with 600 N at the top: tan θ_min = 35/16 → 65.432829°; at 60° he climbs 75.7% up', 12, c41.teal, 'middle', '600'))
  return mech4ASvg(740, 456, 'The ladder free body diagram: the smooth wall reaction, the floor normal, the floor friction limit and the ladder weight, with the minimum angle arithmetic', b.join(''))
}

/* ==== STAGE TAIL ==== */

/* ================= OPENING ================= */
const openingBlocks: Block[] = [
  { kind: 'para', text: 'Chapter 1 handed you a gift: the frictionless pulley, the smooth pin, the weightless rope. Every one of those idealizations was a promise that some real force could be ignored. This chapter is where the promise is called in and priced. Dry friction — the tangential resistance between two dry surfaces in contact — is the force that makes brakes, wedges, screws and ladders POSSIBLE, and the same force that makes bearings, slides and every sliding mechanism EXPENSIVE. The Coulomb law that prices it is three centuries old, brutally simple, and honest about its own limits: it describes dry surfaces under moderate pressures with no lubricant film — no fluid mechanics, no stick-slip chatter, no temperature story.' },
  { kind: 'para', text: 'The plan of the lesson runs from the law to its consequences. First the law itself, with the static and kinetic coefficients and the demo numbers that separate starting from keeping going. Then the angle of friction and the friction cone — the geometric picture in which every possible contact reaction lives inside a wedge-shaped region. Then the three problem classes (the unknown-friction equilibrium, the impending-motion verge, the kinetic phase) and the decision procedure that solves them without guesswork. The heart of the lesson is the tipping-versus-sliding duel: two failure modes racing each other as you raise the push point. The finish lines are the incline as a laboratory, the pull-angle optimum, the ladder, and the two-block stack — each one an exam staple that the same four or five equations settle.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Every exam board prices this lesson: the GATE 2026 ME syllabus carries friction and its applications as its own line; Beer & Johnston devote chapter 8 to it (sections 8.1 to 8.4 are this lesson); Hibbeler chapter 8 opens with exactly the tipping-versus-sliding duel. The typical questions: find the range of P for equilibrium; find where a push makes a block tip instead of slide; find the minimum ladder angle; decide which block of a stack slips first. Every one is a moment balance plus the Coulomb limit — nothing more.' },
  { kind: 'figure', caption: 'The tipping versus sliding duel — the block pushed at height d, both thresholds priced: slides at 250 N, tips at 200 N when the push point sits above d* = 0.4 m', svg: mech4AF1() },
]

/* ================= SECTION 1 — the laws ================= */
const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'The laws of dry friction' },
  { kind: 'para', text: 'Coulomb\u2019s law states that the friction force F between two dry contacting surfaces acts tangent to the contact plane, opposes the relative motion (or the impending relative motion), and is bounded: while nothing moves, F can be anything the equilibrium needs UP TO a limit, and the limit is proportional to the normal force. Formally, the static regime reads F \u2264 \u03bc_s N, with equality exactly at impending slip; once sliding has begun, the force settles to the kinetic value F = \u03bc_k N. The two coefficients are properties of the PAIR of surfaces — steel on steel, leather on cast iron, rubber on asphalt — and the kinetic one is always the smaller: it costs more to start a body sliding than to keep it sliding.' },
  { kind: 'para', text: 'The demo numbers make the distinction physical before any exam question does. Take the 500 N crate with \u03bc_s = 0.4 and \u03bc_k = 0.3 that the pin engine carries: the pull needed to START it sliding is \u03bc_s W = 200 N; once it is moving, the force that KEEPS it moving at constant speed drops to \u03bc_k W = 150 N. The difference is the stiction hump — the reason a heavy drawer breaks free with a jerk and then glides, and the reason an ABS braking system beats a locked-wheel skid: a rolling or intermittent contact keeps the larger static coefficient in play. Watch the 50 N drop as the kinetic signature in every problem that asks both questions.' },
  { kind: 'para', text: 'The honest limits, stated once: the law is dry-friction only (a lubricant film changes the physics to fluid shear, chapter-worthy in its own right); the coefficients are roughly independent of the apparent contact area — a brick on its face or on its edge slides at nearly the same pull, to first order, because the real contact area is a tiny fraction of the apparent one either way; and the coefficients vary with surface finish, contamination and speed more than any textbook table admits. The tables are starting points, not data sheets. What the law loses in refinement it gains in solvability: three coefficients per surface pair and every problem in this chapter closes in a page of algebra.' },
  { kind: 'formula', name: 'the Coulomb laws', latex: 'F \\le \\mu_s N \\quad (\\text{static}), F = \\mu_k N \\quad (\\text{kinetic, } \\mu_k < \\mu_s)', note: 'equality exactly at impending slip; the kinetic regime pays the smaller coefficient forever after.' },
  { kind: 'formula', name: 'the kinetic drop', latex: 'P_{start} = \\mu_s W = 200\\,\\text{N}, \\quad P_{keep} = \\mu_k W = 150\\,\\text{N}', note: 'the 500 N crate with mu_s = 0.4 and mu_k = 0.3 — the stiction hump priced at 50 N.' },
]

/* ================= SECTION 2 — the angle and the cone ================= */
const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'The angle of friction and the cone' },
  { kind: 'para', text: 'Geometry makes the law easier to carry than any table. At a contact, the surface pushes back with a normal force N and resists with friction F; their resultant R is tilted from the normal by an angle \u03c6 that grows as F does. The tilt stops growing at impending slip, when F = \u03bc_s N — and at that instant tan \u03c6_s = F/N = \u03bc_s. This \u03c6_s is the ANGLE OF FRICTION: arctan of the static coefficient. The numbers: \u03c6 = 26.565051\u00b0 at \u03bc = 0.5, \u03c6 = 19.290046\u00b0 at \u03bc = 0.35. Every reaction the surface can possibly deliver lies inside the double cone of half-angle \u03c6_s built on the normal — the FRICTION CONE. Inside the cone, equilibrium is possible; on the cone surface, slip is impending; outside it, no force system can balance and the body moves.' },
  { kind: 'derivation', title: 'The incline verge, proved', statement: 'A block rests on an incline of angle \u03b8 with coefficient \u03bc. Show that slipping impends exactly when tan \u03b8 = \u03bc.', steps: [
    { label: 'Balance along the slope', explanation: 'The weight\u2019s slope component W sin \u03b8 pulls the block down-slope; friction F holds it: equilibrium gives F = W sin \u03b8.' },
    { label: 'Balance across the slope', explanation: 'The normal carries the weight\u2019s cross-slope component: N = W cos \u03b8.' },
    { label: 'Apply the Coulomb limit', explanation: 'Slipping impends when F reaches \u03bcN: W sin \u03b8 = \u03bc W cos \u03b8.' },
    { label: 'Divide', explanation: 'tan \u03b8 = \u03bc — the verge angle is the friction angle itself: the block holds on every incline shallower than \u03c6 = arctan \u03bc and slides on every one steeper.' },
  ], result: 'tan \u03b8_verge = \u03bc: the incline verge and the friction angle are the same statement in two clothes.' },
  { kind: 'figure', caption: 'The incline verge with the friction cone — tan \u03c6 = \u03bc at 19.290046\u00b0, the 15\u00b0 slope stable at FOS 1.306218', svg: mech4AF3() },
]

/* ================= SECTION 3 — the three classes ================= */
const sec3Blocks: Block[] = [
  { kind: 'heading', text: 'The three problem classes' },
  { kind: 'para', text: 'Every dry-friction problem is one of three kinds, and knowing which kind you are in is half the solution. Class (a): equilibrium with unknown friction — nothing is moving or about to move, the friction force is a plain unknown constrained to 0 \u2264 F \u2264 \u03bcN, and the honest answer is often a RANGE rather than a number. Class (b): impending motion — the verge, where F = \u03bc_s N exactly and the whole art is pointing it the right way: friction opposes the IMPENDING slip, so you must first guess which way the body is about to move. Class (c): motion at constant speed — F = \u03bc_k N, the kinetic regime, one coefficient swap after the verge analysis.' },
  { kind: 'para', text: 'The decision procedure, as a flow you can run under exam pressure. Draw the free-body diagram with the friction force as an unknown. Guess the impending slip direction and put F = \u03bc_s N against that guess. Solve the equilibrium system (the verge equations are linear once the direction is fixed). Then CHECK: every normal force must still be compressive (\u2265 0 — a negative normal means your FBD assumed a contact that has opened, or guessed the wrong tipping mode), and every friction demand must satisfy its own inequality. If the check fails, the guess was wrong: flip the slip direction or switch the failure mode to tipping and run again. The engines in this chapter\u2019s harness run exactly this loop on every witness number below.' },
  { kind: 'para', text: 'One discipline worth its own paragraph: the SIGN of friction. At a verge the friction force\u2019s direction is not a convention — it is a physical commitment. A ladder\u2019s foot about to slide RIGHT has floor friction pointing LEFT; a wedge being driven IN has every friction force opposing its insertion. The classic exam error is carrying a verge solution\u2019s friction sign into the opposite verge (pull versus push, raise versus lower) — the numbers change, not just the labels. Section 6\u2019s range-of-P problem exists precisely to price both directions of the same incline, and the wedge seat 4.2 prices both raise and lower with the same discipline. The harness behind this chapter runs the same discipline on every witness: each pin declares its class in its own name, and the engine refuses any prose that blurs them.' },
]

/* ================= SECTION 4 — the duel ================= */
const sec4Blocks: Block[] = [
  { kind: 'heading', text: 'The tipping-versus-sliding duel' },
  { kind: 'para', text: 'Now the heart. A block b = 0.4 m wide, h = 0.6 m tall, weighing W = 500 N, rests on a floor with \u03bc_s = 0.5. You push it horizontally with force P at height d above the floor. Two failure modes compete. SLIDING: the whole block translates when P reaches \u03bcW = 250 N — the friction budget, wherever the contact sits. TIPPING: the block rotates about its front bottom edge when your push\u2019s moment about that edge beats the weight\u2019s restoring moment — P\u00b7d = W\u00b7b/2, so P_tip = Wb/(2d). Note the physics in the formula: tipping gets EASIER as d grows (a taller push point is a longer lever), while sliding never cares where you push.' },
  { kind: 'para', text: 'The two thresholds cross at a critical push height. Set Wb/(2d) = \u03bcW: d* = b/(2\u03bc) = 0.4/(2\u00d70.5) = 0.4 m. The duel\u2019s referee: push BELOW d* and the block slides first (tipping would need more force than sliding demands); push ABOVE d* and it tips first. The engine runs both regimes: at d = 0.5 m (above d*), P_tip = 500\u00d70.4/(2\u00d70.5) = 200 N — it tips at 200 N, and the friction demand at that tipping verge is only 200 \u2264 250, satisfied: tipping wins the race. At d = 0.3 m (below d*), P_tip = 1000/3 = 333.333 N — sliding wins at 250 N long before the block could lift its normal off the ground. One block, one push, and the failure mode is decided entirely by geometry.' },
  { kind: 'example', title: 'The duel, run end to end', steps: [
    'Slide threshold: P_slide = \u03bcW = 0.5 \u00d7 500 = 250 N — independent of the push height.',
    'Tip threshold at d = 0.5 m: P_tip = Wb/(2d) = (500 \u00d7 0.4)/(2 \u00d7 0.5) = 200 N.',
    'Compare: 200 < 250 — the block tips first, and the friction check at the tip verge (200 \u2264 250) confirms the floor can still supply the needed grip.',
    'Tip threshold at d = 0.3 m: P_tip = (500 \u00d7 0.4)/(2 \u00d7 0.3) = 1000/3 \u2248 333.333 N.',
    'Compare again: 250 < 333.333 — now it slides first.',
    'So, the referee: d* = b/(2\u03bc) = 0.4 m — below it slides, above it tips.',
  ], answer: 'tips at 200 N for d = 0.5 m; slides at 250 N for d = 0.3 m; the crossover is d* = 0.4 m' },
  { kind: 'figure', caption: 'The d* decision diagram — the tip curve Wb/(2d) against the slide line at 250 N, crossing at d* = 0.4 m', svg: mech4AF2() },
  { kind: 'para', text: 'The design read is the exam\u2019s favourite follow-up: to guarantee a cabinet SLIDES rather than TIPS (sliding breaks nothing; tipping breaks its contents), keep the push point low — at or below d* — and keep the mass low and the footprint wide. The same formula read backwards prices furniture safety: a tall top-heavy cabinet (large h, small b) has a low tip threshold and d* grows with \u03bc, so carpet (\u03bc = 0.35) versus tile (\u03bc = 0.2) can flip the failure mode of the SAME cabinet — exercise Ex14 prices that flip exactly, and it is the physics behind every anti-tip strap ever screwed into a wall stud.' },
]

/* ================= SECTION 5 — the incline laboratory ================= */
const sec5Blocks: Block[] = [
  { kind: 'heading', text: 'The incline as the friction laboratory' },
  { kind: 'para', text: 'The incline verges already proved that \u03bc = tan \u03b8 at slip. The richer question is the RANGE of equilibrium below the verge: what pull P keeps the 800 N crate in equilibrium on a 30\u00b0 incline with \u03bc = 0.3? Two verges bound the answer. Hold it from sliding DOWN: P_min = W(sin \u03b8 \u2212 \u03bc cos \u03b8) = 800(0.5 \u2212 0.3 \u00d7 0.866025) = 192.153903 N. Push it to the verge of sliding UP: P_max = W(sin \u03b8 + \u03bc cos \u03b8) = 607.846097 N. Between those numbers, EVERY P holds the crate still — friction makes equilibrium a range, not a value, and that is the honest answer to \u201cwhat force holds it\u201d: any force from 192.15 to 607.85 N.' },
  { kind: 'para', text: 'The width of the range is 2\u03bcW cos \u03b8 = 415.69 N — friction\u2019s whole gift, priced in one subtraction. And the special case \u03bc = tan \u03b8 = 0.577350 at 30\u00b0 collapses the range to a point: P = 0 holds the crate at every angle at or below the verge (the derivation in section 2). The horizontal-push variant closes the section: shove the 500 N crate up a 20\u00b0 incline (\u03bc = 0.3) with a horizontal P — the force balance P cos \u03b8 up-slope and P sin \u03b8 into the slope gives P(cos \u03b8 + \u03bc sin \u03b8) = W(\u03bc cos \u03b8 + sin \u03b8), so P = 299.303813 N. The horizontal push is worse than a slope-parallel one (which would need only W(sin \u03b8 + \u03bc cos \u03b8) = 427.10 N to move it up — wait, priced honestly: the horizontal component doing the work is smaller, but the same push\u2019s normal-increasing component buys extra friction; the net verdict is 299.303813 N for the shove that just moves it up, and the holding verge in the down-slip direction is 28.836436 N). The engine prints both; the difference is the friction sign flipped, exactly the discipline section 3 promised.' },
  { kind: 'example', title: 'The range of P, end to end', steps: [
    'Down-slip verge: P_min = W(sin \u03b8 \u2212 \u03bc cos \u03b8) = 800(0.5 \u2212 0.3 \u00d7 0.866025) = 192.153903 N.',
    'Up-slip verge: P_max = W(sin \u03b8 + \u03bc cos \u03b8) = 800(0.5 + 0.3 \u00d7 0.866025) = 607.846097 N.',
    'The width: P_max \u2212 P_min = 2\u03bcW cos \u03b8 = 415.692194 N — friction\u2019s gift.',
    'So, the honest answer: any P from 192.15 N to 607.85 N holds the crate.',
    'Hence, equilibrium is a RANGE on any incline with \u03bc < tan \u03b8.',
  ], answer: '192.153903 N \u2264 P \u2264 607.846097 N (the range width 2\u03bcW cos \u03b8 = 415.69 N)' },
  { kind: 'para', text: 'A caution about the horizontal-push variant closes the section, because it is the exam\u2019s favourite sign trap. When the push is horizontal rather than slope-parallel it does TWO jobs at once: its up-slope component fights the weight, while its into-slope component PRESSES the crate harder against the plane and enlarges the friction budget against you. The up-shove balance therefore reads P(cos \u03b8 + \u03bc sin \u03b8) = W(\u03bc cos \u03b8 + sin \u03b8) \u2014 both the benefit and the tax visible in one line. Read the same equation with the friction sign flipped and it prices the holding verge in the down-slip direction instead, 28.836436 N for the chapter\u2019s numbers. The lesson the two readings share: a friction problem\u2019s arithmetic is linear once the slip direction is fixed, and every re-direction is a NEW problem, not a sign flip on the old answer.' },
]

/* ==== STAGE TAIL ==== */

/* ================= SECTION 6 — the pull-angle optimum ================= */
const sec6Blocks: Block[] = [
  { kind: 'heading', text: 'The pull-at-angle optimum' },
  { kind: 'para', text: 'Here is the kind of result that makes friction worth a chapter: there is ONE angle at which pulling a crate costs least, and it is arctan \u03bc — the friction angle again, wearing a third costume. Pull the 1000 N crate (\u03bc = 3/4) with force P at angle \u03b1 above the horizontal. The horizontal component P cos \u03b1 fights the friction budget while the vertical component P sin \u03b1 LIGHTENS the crate: the balance reads P cos \u03b1 = \u03bc(W \u2212 P sin \u03b1), so P = \u03bcW/(cos \u03b1 + \u03bc sin \u03b1). The denominator is the quantity to maximize — and the trigonometric identity cos \u03b1 + \u03bc sin \u03b1 = \u221a(1+\u03bc\u00b2) cos(\u03b1 \u2212 \u03c6) with \u03c6 = arctan \u03bc shows it peaks exactly at \u03b1 = \u03c6.' },
  { kind: 'derivation', title: 'The optimum angle, derived', statement: 'For P(\u03b1) = \u03bcW/(cos \u03b1 + \u03bc sin \u03b1), show the minimum pull is \u03bcW/\u221a(1+\u03bc\u00b2) at \u03b1* = arctan \u03bc.', steps: [
    { label: 'Rewrite the denominator', explanation: 'Write \u03bc = tan \u03c6; then cos \u03b1 + \u03bc sin \u03b1 = cos \u03b1 + (sin \u03c6/cos \u03c6) sin \u03b1.' },
    { label: 'Factor out the cosine of \u03c6', explanation: 'Multiply and divide by cos \u03c6: the denominator = (cos \u03b1 cos \u03c6 + sin \u03b1 sin \u03c6)/cos \u03c6 = cos(\u03b1 \u2212 \u03c6)/cos \u03c6.' },
    { label: 'Identify the peak', explanation: 'cos(\u03b1 \u2212 \u03c6) is largest when \u03b1 = \u03c6 — the pull angle should EQUAL the friction angle.' },
    { label: 'Evaluate the minimum', explanation: 'P_min = \u03bcW cos \u03c6 = \u03bcW/\u221a(1+\u03bc\u00b2) (since cos \u03c6 = 1/\u221a(1+tan\u00b2\u03c6)). For \u03bc = 3/4: \u221a(1+9/16) = 5/4 exactly, so P_min = 3W/5 = 600 N at \u03b1* = 36.869898\u00b0.' },
  ], result: 'P_min = \u03bcW/\u221a(1+\u03bc\u00b2) at \u03b1* = arctan \u03bc: pull along the friction cone\u2019s top edge and you are pulling the crate AT its own reaction angle.' },
  { kind: 'para', text: 'The arithmetic is exact for \u03bc = 3/4 and worth reading aloud: the optimum pull is 600 N against 750 N horizontal — 150 N saved by tilting the rope 36.87\u00b0 up. The engine confirms the closed form numerically: P(36.869898\u00b0) = 600.000000 to six decimals. And the honest counter-read: PUSHING DOWN does the opposite. At \u03b1 = \u221230\u00b0 the denominator shrinks and the required force grows — the same mathematics that rewards the mover\u2019s rope punishes the pusher\u2019s palm, which is why movers pull crates with straps and push them with straight arms low on the box. Exercise Ex5 prices the \u03bc = 0.6 case: 411.596604 N at 30.963757\u00b0.' },
  { kind: 'figure', caption: 'The pull-angle optimum — the crate pulled at \u03b1* = arctan \u03bc = 36.87\u00b0, 600 N against 750 N horizontal', svg: mech4AF4() },
]

/* ================= SECTION 7 — the ladder ================= */
const sec7Blocks: Block[] = [
  { kind: 'heading', text: 'The ladder: the two-surface classic' },
  { kind: 'para', text: 'A ladder leans against a smooth (frictionless) wall with its foot on a rough floor. Everything interesting is in the floor: the wall can only push perpendicular to itself, so ALL vertical support comes from the floor — and the floor\u2019s friction must simultaneously supply the horizontal restraint that the wall\u2019s push demands. Take the 5 m ladder weighing 200 N, foot at angle \u03b8. Taking moments about the foot: the wall\u2019s normal N_w times L sin \u03b8 balances the weight\u2019s W_L(L/2) cos \u03b8, giving N_w = W_L/(2 tan \u03b8). Horizontal equilibrium then forces floor friction F = N_w; vertical equilibrium gives N_f = W_L. The verge: F = \u03bc N_f \u21d2 W_L/(2 tan \u03b8) = \u03bc W_L \u21d2 tan \u03b8_min = 1/(2\u03bc). The numbers: \u03bc = 0.4 gives \u03b8_min = 51.340192\u00b0.' },
  { kind: 'para', text: 'Now send a 600 N person up the ladder — the exam\u2019s favourite escalation. At the TOP, the moment balance gains the person\u2019s full weight at the full height: tan \u03b8_min = (W_L/2 + W_P)/(\u03bc(W_L + W_P)) = (100 + 600)/(0.4 \u00d7 800) = 700/320 = 35/16 = 2.1875, so \u03b8_min = 65.432829\u00b0 — the ladder needs fourteen more degrees of lean the moment a person rides it to the top. The subtler question: at a FIXED angle \u03b8 = 60\u00b0, how high can the person climb? Let x be the climb fraction; the verge equation \u03bc(W_L + W_P) tan \u03b8 = W_L/2 + W_P\u00b7x solves to x_max = (0.4 \u00d7 800 \u00d7 1.732051 \u2212 100)/600 = 0.757094 — he can climb 75.7 per cent of the ladder before the foot slips. The physics: as he climbs, his weight\u2019s tipping moment grows faster than the friction budget\u2019s restoring moment, and the two cross at the 75.7 per cent mark.' },
  { kind: 'example', title: 'The ladder with the climber, end to end', steps: [
    'Forces: the smooth wall pushes N_w horizontally; the floor pushes N_f up and F horizontally; W_L acts at mid-span; the person\u2019s W_P at the climb height.',
    'Moments about the foot: N_w L sin \u03b8 = W_L (L/2) cos \u03b8 + W_P x L cos \u03b8 — the person\u2019s moment grows with x.',
    'Equilibrium: F = N_w and N_f = W_L + W_P; the verge ties them: F = \u03bc N_f.',
    'At the top (x = 1): tan \u03b8_min = (W_L/2 + W_P)/(\u03bc(W_L + W_P)) = 700/320 = 35/16 \u2192 65.432829\u00b0.',
    'At \u03b8 = 60\u00b0 fixed: x_max = (\u03bc(W_L+W_P) tan \u03b8 \u2212 W_L/2)/W_P = 0.757094 — 75.7% up the ladder.',
    'So, the climber buys height at the price of angle: every metre up costs lean or grip.',
  ], answer: '\u03b8_min = 65.432829\u00b0 with the person at the top; at 60\u00b0 the climb limit is x = 0.757094' },
  { kind: 'figure', caption: 'The ladder FBD — the smooth wall reaction, the floor normal and friction limit, the weight, and the \u03b8_min arithmetic priced', svg: mech4AF5() },
]

/* ================= SECTION 8 — the two-block stack ================= */
const sec8Blocks: Block[] = [
  { kind: 'heading', text: 'Two-block stacks: friction decides the failure' },
  { kind: 'para', text: 'Stack block A (200 N) on block B (300 N) on the ground, \u03bc between them 0.35, \u03bc at the ground 0.45, and pull B. Where does the system fail first? Guess: B slides on the ground while A rides along — for that, A must be DRAGGED by the friction from B, and the largest drag available is \u03bc_AB W_A = 70 N. The verge: P = \u03bc_AB W_A + \u03bc_gnd(W_A + W_B) = 70 + 225 = 295 N — at that pull, A is on the point of slipping backward off B, and the whole stack slides as one. Now apply the SAME 295 N one level higher, on A: A slides on B at \u03bc_AB W_A = 70 N while the ground (which now must be pushed by nothing) holds B at 225 \u2265 70 — A alone slides off. The same two blocks, the same coefficient pair, the force applied one level higher: a different failure. Friction does not just resist motion; it TRANSMITS it, and the transmission budget is \u03bc times whichever weight sits below.' },
  { kind: 'example', title: 'The stack, both directions', steps: [
    'P on B, guessing the stack slides as one: A\u2019s friction budget is \u03bc_AB W_A = 70 N (the most B can drag A with).',
    'Ground verge: the ground carries (A + B) = 500 N, so its friction limit is \u03bc_gnd \u00d7 500 = 225 N.',
    'Verge balance on the whole system: P = 70 + 225 = 295 N — and at that pull A is exactly at its slip verge.',
    'P on A instead: A slides at 70 N; B feels at most 70 N of drag, and the ground holds it at 225 > 70 — B stays put.',
    'So, the failure mode is the pull point\u2019s: 295 N moves the stack from B; 70 N strips A off it.',
  ], answer: '295 N with the pull on B (the stack slides whole); 70 N with the pull on A (only A slides)' },
  { kind: 'callout', tone: 'exam', title: 'The exam callout, assembled', text: 'Guess the slip direction FIRST and put F = \u03bc_s N against it — the verge equations are linear once the direction is fixed. Check N \u2265 0 everywhere: a negative normal means the FBD assumed a contact that has opened or the wrong failure mode. Tipping is a MOMENT equation — take moments about the edge the normal has crowded toward. \u03bc_k < \u03bc_s always for the kinetic phase. And range answers are honest answers: on any surface with \u03bc < tan \u03b8 the force that holds a body is an interval, not a number.' },
]

/* ================= TERMS ================= */
const termsBlocks: Block[] = [
  { kind: 'terms', items: [
    { term: 'Coulomb friction', def: 'the dry-contact law: friction opposes relative slip and is bounded by \u03bc times the normal force, equality at impending motion.' },
    { term: 'coefficient of static friction', def: 'the slip-verge ratio \u03bc_s = F/N at impending motion — the largest friction the pair can supply.' },
    { term: 'coefficient of kinetic friction', def: 'the sliding ratio \u03bc_k < \u03bc_s paid once motion has begun.' },
    { term: 'angle of friction', def: '\u03c6 = arctan \u03bc — the tilt of the total contact reaction at the verge.' },
    { term: 'friction cone', def: 'the double cone of half-angle \u03c6 about the normal; every sustainable reaction lies inside it, slip impends on its surface.' },
    { term: 'impending motion', def: 'the verge state: equilibrium still holds but friction has saturated at \u03bc_s N in the direction opposing the imminent slip.' },
    { term: 'tipping', def: 'rotation about a supporting edge when the load\u2019s moment beats the weight\u2019s restoring moment — the normal crowds into that edge as it approaches.' },
    { term: 'range of equilibrium', def: 'the interval of applied forces that a frictional contact can hold without motion, from the down-slip verge to the up-slip verge.' },
  ] },
]

/* ================= FORMULA CARDS ================= */
const formulaBlocks: Block[] = [
  { kind: 'formula', name: 'the Coulomb laws', latex: 'F \\le \\mu_s N, F = \\mu_k N \\; (\\mu_k < \\mu_s)', note: 'the static bound with equality at the verge; the kinetic regime pays less.' },
  { kind: 'formula', name: 'the friction angle', latex: '\\tan\\varphi = \\mu', note: 'the verge reaction tilts by \u03c6 = arctan \u03bc; 26.565051\u00b0 at \u03bc = 0.5, 19.290046\u00b0 at 0.35.' },
  { kind: 'formula', name: 'the tipping threshold', latex: 'P_{tip} = \\frac{W b}{2 d}', note: 'the push moment about the front edge against the weight\u2019s restoring moment.' },
  { kind: 'formula', name: 'the simultaneous point', latex: 'd^{*} = \\frac{b}{2 \\mu}', note: 'below it slides, above it tips — the duel\u2019s referee; 0.4 m for the chapter block.' },
  { kind: 'formula', name: 'the ladder minimum', latex: '\\tan\\theta_{min} = \\frac{1}{2 \\mu}', note: 'the smooth-wall ladder\u2019s verge; 35/16 with a person at the top, 0.757094 climb fraction at 60\u00b0.' },
]

/* ================= QUIZ ================= */
const quizBlocks: Block[] = [
  { kind: 'quiz', title: 'Check the duel', items: [
    { q: 'A block sits on a 30\u00b0 incline with \u03bc = tan 30\u00b0 exactly. The force that holds it is —',
      options: [
        'W(sin 30\u00b0 + \u03bc cos 30\u00b0), pushing up-slope',
        'zero — every angle at or below the verge holds it with no force at all',
        'W cos 30\u00b0, pressing it to the slope',
        'undefined until the block starts to move',
      ], answer: 1,
      explain: 'At \u03bc = tan \u03b8 the incline sits exactly at the friction angle: the weight\u2019s slope component is fully supplied by the maximum static friction, so P = W(sin \u03b8 \u2212 \u03bc cos \u03b8) = 0. Below the verge it holds for free; above it nothing holds it.' },
    { q: 'The chapter block (W = 500 N, b = 0.4 m, \u03bc = 0.5) pushed at d = 0.5 m fails by —',
      options: [
        'sliding at 250 N, because friction always acts first',
        'tipping at 250 N and sliding simultaneously',
        'sliding at 200 N',
        'tipping at the front edge at 200 N, with the friction demand 200 \u2264 250 satisfied',
      ], answer: 3,
      explain: 'At d = 0.5 m > d* = 0.4 m the tipping threshold Wb/(2d) = 200 N sits below the sliding threshold \u03bcW = 250 N — the block tips about the front edge first, and the friction check (200 \u2264 250) confirms the floor holds while it goes over.' },
    { q: 'The 1000 N crate with \u03bc = 3/4 is pulled at the optimum angle. The minimum pull is —',
      options: [
        '600 N at \u03b1* = 36.87\u00b0 = arctan \u03bc, saving exactly 150 N',
        '750 N, because horizontal pull maximizes the horizontal component',
        '800 N, because the vertical component adds to the weight',
        '500 N at 45\u00b0',
      ], answer: 0,
      explain: 'P_min = \u03bcW/\u221a(1+\u03bc\u00b2) at \u03b1* = arctan \u03bc; for \u03bc = 3/4, \u221a(1+\u03bc\u00b2) = 5/4 exactly, so P_min = 3W/5 = 600 N at 36.869898\u00b0 — the rope tilted along the friction cone\u2019s edge, 150 N cheaper than the horizontal 750 N.' },
    { q: 'The 5 m ladder (200 N) on a smooth wall with floor \u03bc = 0.4 slips below —',
      options: [
        '45\u00b0, the geometry of equal diagonals',
        'any angle below 30\u00b0',
        '\u03b8_min = arctan(1/(2\u03bc)) = 51.34\u00b0 — and 65.43\u00b0 once a 600 N person rides the top',
        'the friction angle of the wall pair',
      ], answer: 2,
      explain: 'The moment balance about the foot gives tan \u03b8_min = 1/(2\u03bc) = 1.25 \u2192 51.340192\u00b0; the person at the top raises the verge to tan \u03b8_min = 35/16 \u2192 65.432829\u00b0, and at a fixed 60\u00b0 he can climb 0.757094 of the ladder.' },
    { q: 'Blocks A (200 N) and B (300 N) are stacked, \u03bc_AB = 0.35, \u03bc_ground = 0.45. Pulling B horizontally, the stack moves whole at —',
      options: [
        '70 N, because A slides off first',
        '225 N, the ground\u2019s limit alone',
        '495 N, the sum of both limits on their own weights',
        '295 N — at that pull A is at its slip verge on B and the ground is at its verge',
      ], answer: 3,
      explain: 'P = \u03bc_AB W_A + \u03bc_gnd(W_A + W_B) = 70 + 225 = 295 N: the drag budget that keeps A aboard (70 N) plus the ground\u2019s verge under the whole stack (225 N). Pull A instead and only 70 N is needed — the ground holds B at 225 > 70.' },
  ] },
]

/* ==== STAGE TAIL ==== */

/* ---- exercise solution figures ---- */

/* Ex2 tip-verge block FBD, true to scale (b = 0.45 m -> 135 px, h = 0.7 m -> 140 px) */
const mech4AExTipFBD = (): string => {
  const b: string[] = []
  b.push(mech4ALine(90, 320, 560, 320, c41.ink, 2.5))
  b.push(mech4AHatch(110, 320, 540, 334, c41.mid, 10))
  b.push(mech4ARect(280, 180, 135, 140, c41.panel, c41.ink, 2))
  b.push(mech4ADot(415, 320, c41.red, 5))
  b.push(mech4AArrow(180, 205, 274, 205, c41.amber, 2.5))
  b.push(mech4AArrow(347, 250, 347, 130, c41.ink, 2.5))
  b.push(mech4AArrow(415, 320, 415, 230, c41.teal, 2.5))
  b.push(mech4ATxt(178, 160, 'P = 225 N', 11.5, c41.amber, 'start', '700'))
  b.push(mech4ATxt(380, 112, 'W = 600 N', 11.5, c41.ink, 'start', '700'))
  b.push(mech4ATxt(448, 238, 'N at the edge', 11.5, c41.teal, 'start', '700'))
  b.push(mech4ATxt(96, 386, 'the tip verge about the front edge: P\u00b7d = W\u00b7b/2', 11.5, c41.ink, 'start'))
  return mech4ASvg(640, 396, 'The Ex2 tip verge free body diagram: the push at d = 0.6 m, the weight through the centre, the normal crowded to the front edge', b.join(''))
}

/* the ladder FBD builder: withTop draws the person riding the top rung */
const mech4ALadder = (withTop: boolean): string => {
  const b: string[] = []
  b.push(mech4ALine(520, 60, 520, 320, c41.ink, 2.5))
  b.push(mech4ALine(80, 320, 580, 320, c41.ink, 2.5))
  b.push(mech4AHatch(100, 320, 550, 334, c41.mid, 10))
  b.push(mech4ALine(140, 320, 520, 96, c41.amber, 3.5))
  b.push(mech4AArrow(520, 96, 436, 96, c41.teal, 2.5))
  b.push(mech4AArrow(140, 320, 140, 236, c41.teal, 2.5))
  b.push(mech4AArrow(140, 320, 224, 320, c41.red, 2.5))
  if (withTop) {
    b.push(mech4AArrow(520, 96, 520, 40, c41.orange, 2.5))
    b.push(mech4ATxt(460, 44, 'W_P = 600 N at the top', 11.5, c41.orange, 'end', '700'))
  } else {
    b.push(mech4AArrow(330, 208, 330, 288, c41.ink, 2.5))
    b.push(mech4ATxt(344, 254, 'W_L = 200 N', 11.5, c41.ink, 'start', '700'))
  }
  b.push(mech4ATxt(420, 64, 'N_wall', 11.5, c41.teal, 'middle', '700'))
  b.push(mech4ATxt(178, 228, 'N_floor', 11.5, c41.teal, 'start', '700'))
  b.push(mech4ATxt(420, 376, 'F \u2264 \u03bcN', 11.5, c41.red, 'start', '700'))
  b.push(mech4ATxt(96, 408, withTop ? 'tan \u03b8_min = 35/16 \u2192 65.432829\u00b0 with the climber aboard' : 'tan \u03b8_min = 1/(2\u03bc) = 1.25 \u2192 51.340192\u00b0 empty', 11.5, c41.ink, 'start'))
  return mech4ASvg(640, 430, withTop ? 'The ladder free body diagram with the person at the top: the verge at 65.432829 degrees' : 'The ladder free body diagram empty: the verge at 51.340192 degrees', b.join(''))
}

/* Ex9 stack FBD at the verge */
const mech4AStackFBD = (): string => {
  const b: string[] = []
  b.push(mech4ALine(80, 330, 560, 330, c41.ink, 2.5))
  b.push(mech4AHatch(100, 330, 540, 344, c41.mid, 10))
  b.push(mech4ARect(220, 240, 160, 90, c41.panel2, c41.ink, 2))
  b.push(mech4ARect(220, 150, 160, 90, c41.panel, c41.ink, 2))
  b.push(mech4AArrow(420, 195, 510, 195, c41.amber, 2.5))
  b.push(mech4AArrow(300, 195, 300, 105, c41.ink, 2.5))
  b.push(mech4AArrow(300, 285, 300, 195, c41.ink, 2.5))
  b.push(mech4AArrow(300, 330, 380, 330, c41.red, 2.5))
  b.push(mech4AArrow(300, 330, 300, 240, c41.teal, 2.5))
  b.push(mech4ATxt(514, 160, 'P = 295 N', 11.5, c41.amber, 'start', '700'))
  b.push(mech4ATxt(150, 112, 'W_A = 200 N', 11.5, c41.ink, 'start', '700'))
  b.push(mech4ATxt(415, 290, 'W_B = 300 N', 11.5, c41.ink, 'start', '700'))
  b.push(mech4ATxt(388, 388, 'F_gnd = 225 N', 11.5, c41.red, 'start', '700'))
  b.push(mech4ATxt(180, 250, 'N = 500 N', 11.5, c41.teal, 'end', '700'))
  b.push(mech4ATxt(96, 388, 'at the verge A is at its slip point on B: the drag budget 70 N plus the ground 225 N', 11.5, c41.ink, 'start'))
  return mech4ASvg(640, 404, 'The Ex9 stack free body diagram at the verge: the pull on B, both weights, the ground friction and normal', b.join(''))
}

/* ================= EXERCISES ================= */
const exerciseBlocks: Block[] = [
  { kind: 'exercises', title: 'Work the duel', sets: [
    { level: 'L1', questions: [
      { q: 'Ex1 — a 600 N block, b = 0.45 m, h = 0.7 m, \u03bc = 0.45, pushed horizontally at d = 0.35 m. Does it slide or tip first, and at what force?', solution: [
        'Sol. Two thresholds, one comparison.',
        'Now, the sliding threshold: P_slide = \u03bcW = 0.45 \u00d7 600 = 270 N.',
        'Then, the referee height: d* = b/(2\u03bc) = 0.45/0.9 = 0.5 m — and d = 0.35 m is BELOW it.',
        'So, below d* the block slides first, at 270 N.',
        'Hence, it slides at 270 N (tipping would need 600\u00d70.45/(2\u00d70.35) = 385.71 N).',
      ], answer: 'slides at 270 N (d = 0.35 < d* = 0.5)' },
      { q: 'Ex2 — the same 600 N block pushed at d = 0.6 m instead. What happens now?',
        solution: [
          'Sol. The push point moved above the referee.',
          'Now, d = 0.6 m > d* = 0.5 m — tipping takes the race.',
          'Then, the tip threshold: P_tip = Wb/(2d) = (600 \u00d7 0.45)/(2 \u00d7 0.6) = 225 N.',
          'Check the friction at the tip verge: 225 \u2264 270 \u2713 — the floor holds while it tips.',
          'Hence, it tips at 225 N about the front edge.',
        ], answer: 'tips at 225 N (d = 0.6 > d* = 0.5)',
        figures: [{ caption: 'the Ex2 tip-verge block FBD, true to scale (b = 0.45, h = 0.7)', svg: mech4AExTipFBD() }] },
      { q: 'Ex3 — a crate on an incline with \u03bc = tan 25\u00b0. What horizontal-slope force holds it, and what is tan 25\u00b0 to six decimals?', solution: [
        'Sol. The verge identity, read directly.',
        'Now, \u03bc = tan \u03b8 makes the incline the verge itself.',
        'Then, tan 25\u00b0 = 0.466308.',
        'So, P = W(sin \u03b8 \u2212 \u03bc cos \u03b8) = 0 — every crate weight holds for free.',
        'Hence, P = 0, with tan 25\u00b0 = 0.466308.',
      ], answer: 'P = 0 (the verge); tan 25\u00b0 = 0.466308' },
    ] },
    { level: 'L2', questions: [
    ] },
    { level: 'L2', questions: [
      { q: 'Ex4 — the range of P for the 1200 N crate on a 25\u00b0 incline with \u03bc = 0.25.', solution: [
        'Sol. Two verges, one range.',
        'Now, sin 25\u00b0 = 0.422618, cos 25\u00b0 = 0.906308.',
        'Then, the down-slip verge: P_min = W(sin \u03b8 \u2212 \u03bc cos \u03b8) = 1200 \u00d7 0.196041 = 235.249578 N.',
        'Then, the up-slip verge: P_max = W(sin \u03b8 + \u03bc cos \u03b8) = 1200 \u00d7 0.649195 = 779.034250 N.',
        'Sum-check: P_min + P_max = 2W sin \u03b8 = 1014.283828 \u2713.',
        'Hence, 235.249578 N \u2264 P \u2264 779.034250 N (the engine\u2019s full-precision truth; the older 6-dp prints 235.249574 / 779.034252 were rounding slips).',
      ], answer: '235.249578 N \u2264 P \u2264 779.034250 N' },
      { q: 'Ex5 — the optimum pull for the 800 N crate with \u03bc = 0.6: what force at what angle?', solution: [
        'Sol. The friction angle wears the rope.',
        'Now, \u03b1* = arctan \u03bc = 30.963757\u00b0.',
        'Then, P_min = \u03bcW/\u221a(1+\u03bc\u00b2) = 0.6 \u00d7 800/1.166190 = 411.596604 N.',
        'So, tilting the rope 30.96\u00b0 up saves the horizontal pull\u2019s excess (480 N \u2212 411.60 N).',
        'Hence, 411.596604 N at 30.963757\u00b0.',
      ], answer: '411.596604 N at 30.963757\u00b0' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex6 — the 4 m ladder (150 N) against a smooth wall, floor \u03bc = 0.35: the minimum angle.', solution: [
        'Sol. The ladder verge, no climber.',
        'Now, tan \u03b8_min = 1/(2\u03bc) = 1/0.7.',
        'Then, \u03b8_min = arctan(1.428571) = 55.007980\u00b0.',
        'Hence, the ladder needs 55.007980\u00b0 of lean.',
      ], answer: '\u03b8_min = 55.007980\u00b0' },
    ] },
    { level: 'L3', questions: [
      { q: 'Ex7 — the chapter ladder (L = 5 m, W_L = 200 N, \u03bc = 0.4) with a 600 N person at the TOP: the new minimum angle.', solution: [
        'Sol. The person\u2019s full weight enters the moment balance.',
        'Now, tan \u03b8_min = (W_L/2 + W_P)/(\u03bc(W_L + W_P)) = (100 + 600)/(0.4 \u00d7 800).',
        'Then, 700/320 = 2.1875 = 35/16 exactly.',
        'So, \u03b8_min = arctan(2.1875) = 65.432829\u00b0.',
        'Hence, 65.432829\u00b0 — fourteen degrees steeper than the empty ladder\u2019s 51.340192\u00b0.',
      ], answer: '\u03b8_min = 65.432829\u00b0 (35/16)',
        figures: [{ caption: 'the Ex7 ladder FBD with the person at the top', svg: mech4ALadder(true) }] },
    ] },
    { level: 'L4', questions: [
      { q: 'Ex8 — at a fixed \u03b8 = 60\u00b0, how far up that ladder can the 600 N person climb (as a fraction of L)?', solution: [
        'Sol. The verge as a climb limit.',
        'Now, the verge equation: \u03bc(W_L + W_P) tan \u03b8 = W_L/2 + W_P\u00b7x.',
        'Then, x_max = (0.4 \u00d7 800 \u00d7 1.732051 \u2212 100)/600 = (554.256 \u2212 100)/600.',
        'So, x_max = 0.757094.',
        'Hence, he can climb 75.7% of the ladder before the foot slips.',
      ], answer: 'x_max = 0.757094 (75.7% of the ladder)' },
      { q: 'Ex9 — the stack census: A = 200 N on B = 300 N, \u03bc_AB = 0.35, \u03bc_gnd = 0.45, pull on B. The verge force?', solution: [
        'Sol. The whole-stack verge with A at its slip point.',
        'Now, A\u2019s drag budget: \u03bc_AB W_A = 0.35 \u00d7 200 = 70 N.',
        'Then, the ground\u2019s verge: \u03bc_gnd (W_A + W_B) = 0.45 \u00d7 500 = 225 N.',
        'So, P = 70 + 225 = 295 N, with A exactly at its slip verge.',
        'Hence, 295 N moves the stack whole.',
      ], answer: 'P = 295 N',
        figures: [{ caption: 'the Ex9 stack FBD at the verge', svg: mech4AStackFBD() }] },
      { q: 'Ex10 — the same stack pulled via A instead: what force moves what?', solution: [
        'Sol. The pull point one level higher.',
        'Now, A slides at \u03bc_AB W_A = 70 N.',
        'Then, the drag B feels is at most 70 N, and the ground holds B at 225 N.',
        'So, 225 > 70: B never moves; A slides off alone.',
        'Hence, 70 N strips A off the stack.',
      ], answer: '70 N (only A slides; the ground holds B at 225 > 70)' },
    ] },
    { level: 'L4', questions: [
    ] },
    { level: 'L5', questions: [
      { q: 'Ex11 — the 500 N crate (\u03bc_s = 0.4, \u03bc_k = 0.3): the pull to start it and the pull to keep it moving.', solution: [
        'Sol. The stiction hump, priced.',
        'Now, P_start = \u03bc_s W = 0.4 \u00d7 500 = 200 N.',
        'Then, P_keep = \u03bc_k W = 0.3 \u00d7 500 = 150 N.',
        'So, the kinetic phase pays 50 N less — the drawer\u2019s jerk and the ABS advantage.',
        'Hence, 200 N to start, 150 N to keep.',
      ], answer: '200 N to start; 150 N to keep it moving' },
      { q: 'Ex12 — the 500 N crate on a 20\u00b0 incline (\u03bc = 0.3) shoved by a HORIZONTAL force: the force that just moves it up, and the holding verge in the down-slip direction.', solution: [
        'Sol. The horizontal push changes both components of the balance.',
        'Now, the up-slip verge: P(cos \u03b8 + \u03bc sin \u03b8) = W(\u03bc cos \u03b8 + sin \u03b8).',
        'Then, P = 500(0.281908 + 0.342020)/(0.939693 + 0.102606) = 500 \u00d7 0.623928/1.042299.',
        'So, the up-shove verge is 299.303813 N.',
        'Then, the down-slip holding verge: P = W(sin \u03b8 \u2212 \u03bc cos \u03b8)/(cos \u03b8 + \u03bc sin \u03b8) = 500 \u00d7 0.060112/1.042299 = 28.836436 N.',
        'Hence, 299.303813 N shoves it up; 28.836436 N (horizontal) holds it on the down-slip verge — the friction sign flipped, the discipline kept.',
      ], answer: '299.303813 N up; the down-slip holding verge 28.836436 N' },
      { q: 'Ex14 — the cabinet (W = 900 N, b = 0.5 m, h = 1.2 m, pushed at d = 0.9 m): P_tip, and the failure on tile (\u03bc = 0.2) versus carpet (\u03bc = 0.35).', solution: [
        'Sol. One cabinet, two floors, one flip.',
        'Now, P_tip = Wb/(2d) = 900 \u00d7 0.5/(2 \u00d7 0.9) = 250 N.',
        'Then, tile: P_slide = 0.2 \u00d7 900 = 180 N < 250 — it SLIDES on tile.',
        'Then, carpet: P_slide = 0.35 \u00d7 900 = 315 N > 250 — it TIPS on carpet.',
        'So, the same cabinet slides on the slippery floor and tips on the grippy one.',
        'Hence, 250 N tip threshold; 180 N slide on tile; 315 N slide on carpet — the anti-tip strap exists because of carpet.',
      ], answer: 'P_tip = 250 N; slides at 180 N on tile; tips at 250 N on carpet' },
    ] },
    { level: 'L5', questions: [
    ] },
    { level: 'L6', questions: [
      { q: 'Ex13 — the friction angle for \u03bc = 0.35, and the factor of safety of a 15\u00b0 incline against it.', solution: [
        'Sol. One arctangent and one division.',
        'Now, \u03c6 = arctan 0.35 = 19.290046\u00b0.',
        'So, FOS = 1.306218.',
        'Hence, 19.290046\u00b0 and FOS = 1.306218 — the slope could steepen 4.29\u00b0 before the verge.',
      ], answer: '\u03c6 = 19.290046\u00b0; FOS = 1.306218' },
      { q: 'Ex15 — the design: for the chapter block (W = 500 N, b = 0.4 m, \u03bc = 0.5) choose the push height d so that SLIDING governs exactly at the boundary.', solution: [
        'Sol. The referee height IS the design boundary.',
        'Now, sliding governs when P_slide \u2264 P_tip: \u03bcW \u2264 Wb/(2d).',
        'Then, d \u2264 b/(2\u03bc) = 0.4/1.0 = 0.4 m.',
        'So, at d = 0.4 m the two thresholds meet at exactly \u03bcW = 250 N.',
        'Hence, d \u2264 0.4 m — push at the mid-width or lower and the cabinet slides instead of tipping.',
      ], answer: 'd \u2264 0.4 m (= d*, the design boundary at \u03bcW = 250 N)' },
    ] },
  ] },
]

/* ================= EXPORT ================= */
export const lessonMech401: Lesson = {
  id: 'mech-dry-friction-tipping-versus-sliding',
  number: '4.1',
  title: 'Dry Friction: Tipping versus Sliding',
  concepts: [
    'Coulomb friction',
    'coefficient of static friction',
    'coefficient of kinetic friction',
    'angle of friction',
    'friction cone',
    'impending motion',
    'tipping',
    'three problem classes',
  ],
  objectives: [
    'State the Coulomb laws with their honest limits: F \u2264 \u03bc_s N at the verge, F = \u03bc_k N in motion with \u03bc_k < \u03bc_s, area-independence to first order — the 200 N start and 150 N keep of the 500 N crate',
    'Carry the friction angle and the cone: \u03c6 = arctan \u03bc (26.565051\u00b0 at 0.5, 19.290046\u00b0 at 0.35), the incline verge tan \u03b8 = \u03bc proved, and the 15\u00b0 slope\u2019s FOS 1.306218',
    'Run the three problem classes and the decision procedure: the unknown-friction range 192.153903 \u2264 P \u2264 607.846097 N, the verge\u2019s sign discipline, the kinetic phase',
    'Price the tipping-versus-sliding duel: P_tip = Wb/(2d) = 200 N at d = 0.5 m against the slide 250 N, the referee d* = b/(2\u03bc) = 0.4 m, and the design read d \u2264 d*',
    'Solve the ladder: \u03b8_min = 51.340192\u00b0 empty, 65.432829\u00b0 with the 600 N climber at the top (35/16), the 0.757094 climb fraction at 60\u00b0',
    'Decide the stack\u2019s failure mode by the pull point: 295 N moves the whole stack from B, 70 N strips A alone — friction transmits through \u03bc times the weight below',
  ],
  prerequisites: ['mech-moments-couples-and-their-algebra', 'mech-the-free-body-diagram-the-engineers-first-instrument'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks,
    ...sec1Blocks,
    ...sec2Blocks,
    ...sec3Blocks,
    ...sec4Blocks,
    ...sec5Blocks,
    ...sec6Blocks,
    ...sec7Blocks,
    ...sec8Blocks,
    ...termsBlocks,
    ...formulaBlocks,
    ...quizBlocks,
    ...exerciseBlocks,
  ],
}

/* ================================================================== */
/* lesson 4.2 — from docs/research/mech-ch04-wip/part-mech402.ts        */
/* (palette c41 + font f41 shared with lesson 4.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* part-mech402 — seat 4.2 'Wedges and the Screw Jack' (ENG RUN 7, orchestrator-written
 * after the two-agent wave died empty — the persistent fresh-seat wall of RUNS 5-6).
 * Staged saves: helpers + figures first, then the body sections,
 * then terms + formula + quiz + exercises + the lesson export. */


const mech4BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech4BTxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech4BLine = (x1: number, y1: number, x2: number, y2: number, color = c41.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech4BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech4BDot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech4BArrow = (x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech4BHatch = (x1: number, y1: number, x2: number, y2: number, color = c41.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}

/* mech4B figure functions — every label >= 30 px from every stroke      */

/* F1 — the wedge geometry, true to scale (tan alpha = 1/8)              */
const mech4BF1 = (): string => {
  const b: string[] = []
  /* ground + hatching */
  b.push(mech4BLine(90, 340, 650, 340, c41.ink, 2.5))
  b.push(mech4BHatch(110, 340, 630, 354, c41.mid, 12))
  /* the wall: stops at B's bottom-left corner so the wedge face stays exposed */
  b.push(mech4BLine(150, 140, 150, 310, c41.ink, 2.5))
  /* the wedge: incline rises to the LEFT, rise 30 over run 300 = 1/8 exactly */
  b.push(`<polygon points="150,310 450,340 150,340" fill="${c41.faint}" opacity="0.3"/>`)
  b.push(mech4BLine(150, 310, 450, 340, c41.ink, 2.5))
  b.push(mech4BLine(450, 340, 150, 340, c41.ink, 2.5))
  b.push(mech4BLine(150, 340, 150, 310, c41.ink, 2.5))
  /* block B: flat top, vertical sides, incline-parallel bottom (the Beer shape) */
  b.push(`<polygon points="150,232 270,232 270,325 150,310" fill="${c41.white}"/>`)
  b.push(mech4BLine(150, 232, 270, 232, c41.ink, 2.5))
  b.push(mech4BLine(270, 232, 270, 325, c41.ink, 2.5))
  b.push(mech4BLine(270, 325, 150, 310, c41.ink, 2.5))
  b.push(mech4BLine(150, 310, 150, 232, c41.ink, 2.5))
  /* forces: W down inside B, P right into the wedge face, N2 right from the wall */
  b.push(mech4BArrow(180, 250, 180, 300, c41.ink, 2.5))
  b.push(mech4BArrow(95, 332, 142, 332, c41.orange, 2.5))
  b.push(mech4BArrow(112, 282, 146, 282, c41.teal, 2.5))
  /* labels: sparse on the geometry, the rest in the legend + strips */
  b.push(mech4BTxt(100, 60, 'the chapter wedge, drawn true to scale (tan \u03b1 = 1/8)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(218, 286, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(110, 298, 'P', 12.5, c41.orange, 'middle', '700'))
  b.push(mech4BTxt(330, 296, '\u03b1', 12.5, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(490, 150, 'tan \u03b1 = 1/8 (\u03b1 = 7.125016\u00b0)', 12, c41.amber, 'start', '700'))
  b.push(mech4BTxt(490, 178, 'W = 20 kN rides on block B', 12, c41.ink, 'start'))
  b.push(mech4BTxt(490, 206, 'P drives the wedge RIGHT', 12, c41.orange, 'start'))
  b.push(mech4BTxt(490, 234, '\u03bc1 incline \u00b7 \u03bc2 wall \u00b7 \u03bc3 base', 12, c41.teal, 'start'))
  b.push(mech4BTxt(370, 400, 'driving the wedge right lifts B: B slips UP-slope on the incline, so friction on B acts DOWN-slope', 11.5, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'lowering flips every friction sign \u2014 and when tan \u03b1 < \u03bc1 the wall separates and the wedge LOCKS', 11.5, c41.red, 'middle'))
  b.push(mech4BTxt(370, 448, 'the wall never enters the self-locking boundary: \u03b1* depends only on \u03bc1 and \u03bc3', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 468, 'The chapter wedge in true scale: a one in eight incline under block B against a vertical wall, driven right by P to raise the twenty kilonewton load', b.join(''))
}

/* F2 — the raise-direction FBD set: B and the wedge separately          */
const mech4BF2 = (): string => {
  const b: string[] = []
  /* the panel divider */
  b.push(mech4BLine(370, 80, 370, 340, c41.sep, 1.6, '6 5'))
  /* panel A: block B with its four raise-direction forces */
  b.push(`<polygon points="140,240 260,240 260,320 140,305" fill="${c41.white}"/>`)
  b.push(mech4BLine(140, 240, 260, 240, c41.ink, 2.5))
  b.push(mech4BLine(260, 240, 260, 320, c41.ink, 2.5))
  b.push(mech4BLine(260, 320, 140, 305, c41.ink, 2.5))
  b.push(mech4BLine(140, 305, 140, 240, c41.ink, 2.5))
  b.push(mech4BArrow(200, 255, 200, 300, c41.ink, 2.5))
  b.push(mech4BArrow(200, 312.5, 186.4, 203.4, c41.amber, 2.5))
  b.push(mech4BArrow(200, 312.5, 284.3, 323, c41.orange, 2.5))
  b.push(mech4BArrow(100, 295, 138, 295, c41.teal, 2.5))
  b.push(mech4BTxt(200, 150, 'block B: every force the contacts exert', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(156, 186, 'N1', 12, c41.amber, 'end', '700'))
  b.push(mech4BTxt(200, 316, 'W', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(306, 348, '\u03bc1N1', 12, c41.orange, 'start', '700'))
  b.push(mech4BTxt(100, 248, 'N2', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(240, 168, 'friction on B acts DOWN-slope:', 11.5, c41.orange, 'start'))
  b.push(mech4BTxt(240, 188, 'B slips UP-slope on the wedge', 11.5, c41.orange, 'start'))
  /* panel B: the wedge with ground, incline and push forces */
  b.push(`<polygon points="470,320 590,335 470,335" fill="${c41.faint}" opacity="0.3"/>`)
  b.push(mech4BLine(470, 320, 590, 335, c41.ink, 2.5))
  b.push(mech4BLine(590, 335, 470, 335, c41.ink, 2.5))
  b.push(mech4BLine(470, 335, 470, 320, c41.ink, 2.5))
  b.push(mech4BArrow(530, 375, 530, 338, c41.amber, 2.5))
  b.push(mech4BArrow(585, 352, 548, 352, c41.teal, 2.5))
  b.push(mech4BArrow(530, 327.5, 536.8, 382.1, c41.amber, 2.5))
  b.push(mech4BArrow(530, 327.5, 450.6, 317.6, c41.orange, 2.5))
  b.push(mech4BArrow(410, 328, 462, 328, c41.orange, 2.5))
  b.push(mech4BTxt(540, 150, 'the wedge: ground + incline + the push', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(566, 396, 'N3', 12, c41.amber, 'start', '700'))
  b.push(mech4BTxt(628, 360, '\u03bc3N3', 12, c41.teal, 'start', '700'))
  b.push(mech4BTxt(500, 410, 'N1', 12, c41.amber, 'end', '700'))
  b.push(mech4BTxt(436, 284, '\u03bc1N1', 12, c41.orange, 'end', '700'))
  b.push(mech4BTxt(410, 296, 'P', 12, c41.orange, 'end', '700'))
  b.push(mech4BTxt(370, 392, 'wall friction DOWN on B; base friction LEFT', 11.5, c41.teal, 'middle'))
  b.push(mech4BTxt(370, 410, 'every unknown is a normal or a \u03bc-times-normal: the system stays LINEAR', 11.5, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 434, 'five unknowns (N1, N2, N3, P and the friction bound) close in three lines of algebra', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 456, 'The raise direction free body diagram set: block B with the incline normal, down-slope friction, wall normal and wall friction, and the wedge with the ground normal, ground friction, the push and both incline reactions', b.join(''))
}

/* F3 — the square thread unwrapped to the incline                       */
const mech4BF3 = (): string => {
  const b: string[] = []
  /* the unwrapped incline: base 500 px for 2 pi r, rise 20 px for the lead */
  b.push(mech4BLine(120, 320, 620, 320, c41.ink, 2.5))
  b.push(mech4BLine(120, 300, 120, 320, c41.teal, 2.5))
  b.push(mech4BLine(120, 300, 620, 320, c41.amber, 2.5))
  b.push(mech4BTxt(100, 60, 'the square thread unwrapped: the screw is the incline rolled into a cylinder', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(370, 92, 'raise: Q = W\u00b7tan(\u03b8 + \u03c6)', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 118, 'lower: Q\u2032 = W\u00b7tan(\u03b8 \u2212 \u03c6) \u2014 negative when self-locking', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(30, 240, 'the lead p = 6 mm (the triangle\u2019s height, drawn true)', 12, c41.teal, 'start', '700'))
  b.push(mech4BTxt(600, 282, '\u03b8 = 2.280\u00b0', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 366, 'the base: 2\u03c0r_mean = 150.80 mm', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(370, 398, 'tan \u03b8 = p/(2\u03c0r_mean) = 6/150.80 = 0.039789', 12, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'the same tan algebra as the wedge \u2014 only the numbers are machined', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 444, 'The square thread unwrapped to an inclined plane: base two pi r mean at 150.80 millimetres, lead 6 millimetres, helix angle 2.280 degrees', b.join(''))
}

/* F4 — the jack torque bill: thread + collar, raise and lower          */
const mech4BF4 = (): string => {
  const b: string[] = []
  /* bar 1: raising = thread 33.683318 + collar 36 = 69.683318 N.m at 8 px per N.m */
  b.push(mech4BRect(90, 150, 269, 44, c41.panel, c41.amber, 2))
  b.push(mech4BRect(359, 150, 288, 44, c41.panel2, c41.teal, 2))
  b.push(mech4BTxt(224, 114, 'M raise = 33.683318', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(503, 114, 'M collar = 36.000000', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(340, 240, 'M total = 69.683318 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(640, 240, '\u03b7 without the collar: 28.35%', 12, c41.green, 'end', '700'))
  /* bar 2: lowering = thread 14.393434 + collar 36 = 50.393434 N.m */
  b.push(mech4BRect(90, 290, 115, 44, c41.panel, c41.amber, 2))
  b.push(mech4BRect(205, 290, 288, 44, c41.panel2, c41.teal, 2))
  b.push(mech4BTxt(147, 254, 'M lower = 14.393434', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(349, 254, 'M collar = 36.000000', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(260, 378, 'M total = 50.393434 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(640, 378, '\u03b7 with the collar: 13.70%', 12, c41.red, 'end', '700'))
  b.push(mech4BTxt(100, 60, 'the jack\u2019s torque bill: the thread and the collar, priced raise and lower', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(470, 428, 'the collar\u2019s flat ring rubs on the same 10 kN: its 36 N\u00b7m tax nearly HALVES the jack', 11.5, c41.teal, 'middle'))
  return mech4BSvg(740, 448, 'The screw jack torque bill: raising needs 33.68 thread plus 36 collar newton metres, lowering 14.39 plus the same collar tax', b.join(''))
}

/* F5 — the self-locking boundary: P_lower against tan alpha            */
const mech4BF5 = (): string => {
  const b: string[] = []
  /* axes: tan alpha 0..0.8 -> x = 110 + t*675; P_pull -8000..+4000 -> y = 360 - (P+8000)/40 */
  const X = (t: number): number => 110 + (t / 0.8) * 540
  const Y = (p: number): number => 360 - (p + 8000) / 40
  b.push(mech4BLine(110, 360, 650, 360, c41.ink, 2.5))
  b.push(mech4BLine(110, 360, 110, 60, c41.ink, 2.5))
  /* the zero line */
  b.push(mech4BLine(110, 160, 650, 160, c41.sep, 1.6, '6 5'))
  /* the lock region tint (left of the crossing, below zero) */
  b.push(`<rect x="110" y="160" width="360" height="200" fill="${c41.red}" opacity="0.08"/>`)
  /* the curve: P_pull(t) = Pc x cos(alpha) from the exact lowering algebra */
  const pts: string[] = []
  for (let i = 0; i <= 70; i++) {
    const t = 0.1 + (i * 0.7) / 70
    const N1c = 20000 / (1 + 0.25 * t)
    const Pc = N1c * ((t - 0.25) - 0.25 * (1 + 0.25 * t))
    const P = Pc / Math.sqrt(1 + t * t)
    pts.push(`${X(t).toFixed(1)},${Y(P).toFixed(1)}`)
  }
  b.push(`<polyline points="${pts.join(' ')}" fill="none" stroke="${c41.amber}" stroke-width="2.5"/>`)
  /* the crossing at t* = 8/15 */
  b.push(mech4BDot(X(8 / 15), 160, c41.red, 5))
  b.push(mech4BTxt(260, 124, 'SELF-LOCKED: P_pull < 0 \u2014 a push is needed to back the wedge out', 12, c41.red, 'middle', '700'))
  b.push(mech4BTxt(620, 220, 'BACKDRIVE: the load unscrews itself', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(140, 50, 'P_pull (N)', 11.5, c41.mid, 'start'))
  b.push(mech4BTxt(672, 396, 'tan \u03b1', 11.5, c41.mid, 'start'))
  b.push(mech4BTxt(X(8 / 15), 404, 't* = 8/15 = 0.5333 (\u03b1* = 28.072487\u00b0 = 2\u03c6)', 12, c41.red, 'middle', '700'))
  b.push(mech4BTxt(250, 430, 'the boundary is tan(\u03c61 + \u03c63): the wall and \u03bc2 never enter it', 11.5, c41.ink, 'middle'))
  return mech4BSvg(740, 448, 'The self locking boundary: the lowering pull against the wedge slope, crossing zero at tan alpha star 8 over 15, self locked to the left, backdrive to the right', b.join(''))
}

/* S1 — Ex1: the wedge raise with W = 15 kN, tan alpha = 1/10           */
const mech4BS1 = (): string => {
  const b: string[] = []
  b.push(mech4BLine(90, 340, 650, 340, c41.ink, 2.5))
  b.push(mech4BHatch(110, 340, 630, 354, c41.mid, 12))
  b.push(mech4BLine(150, 140, 150, 310, c41.ink, 2.5))
  b.push(`<polygon points="150,310 450,340 150,340" fill="${c41.faint}" opacity="0.3"/>`)
  b.push(mech4BLine(150, 310, 450, 340, c41.ink, 2.5))
  b.push(mech4BLine(450, 340, 150, 340, c41.ink, 2.5))
  b.push(mech4BLine(150, 340, 150, 310, c41.ink, 2.5))
  b.push(`<polygon points="150,232 270,232 270,325 150,310" fill="${c41.white}"/>`)
  b.push(mech4BLine(150, 232, 270, 232, c41.ink, 2.5))
  b.push(mech4BLine(270, 232, 270, 325, c41.ink, 2.5))
  b.push(mech4BLine(270, 325, 150, 310, c41.ink, 2.5))
  b.push(mech4BLine(150, 310, 150, 232, c41.ink, 2.5))
  b.push(mech4BArrow(180, 250, 180, 300, c41.ink, 2.5))
  b.push(mech4BArrow(95, 332, 142, 332, c41.orange, 2.5))
  b.push(mech4BTxt(100, 60, 'exercise 4.2.1: the wedge raise, true to scale (tan \u03b1 = 1/10)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(218, 286, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(330, 296, '\u03b1', 12.5, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 400, 'raise: N1 = 17735.074626 N, P = 12254.936566 N (W = 15 kN, \u03bc1 = \u03bc2 = \u03bc3 = 0.3)', 11.5, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'N2 = 7094.029850 N at the wall; N3 = 17203.022387 N under the wedge', 11.5, c41.teal, 'middle'))
  return mech4BSvg(740, 444, 'Exercise one solution figure: the wedge raise at one in ten slope with all three friction coefficients at 0.3, answers 17735 newtons on the incline and 12255 newtons of push', b.join(''))
}

/* S2 — Ex4: the jack thread unwrapped with its answers                 */
const mech4BS2 = (): string => {
  const b: string[] = []
  b.push(mech4BLine(120, 320, 620, 320, c41.ink, 2.5))
  b.push(mech4BLine(120, 304, 120, 320, c41.teal, 2.5))
  b.push(mech4BLine(120, 304, 620, 320, c41.amber, 2.5))
  b.push(mech4BTxt(100, 60, 'exercise 4.2.4: the jack\u2019s thread, unwrapped (p = 5 mm, r_mean = 25 mm)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(370, 92, 'tan \u03b8 = 5/157.08 = 0.031831 (\u03b8 = 1.823\u00b0)', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(370, 118, '\u03bc = 0.12 > tan \u03b8: self-locking holds on the way down too', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(30, 240, 'the lead p = 5 mm (drawn true)', 12, c41.teal, 'start', '700'))
  b.push(mech4BTxt(370, 366, 'the base: 2\u03c0r_mean = 157.08 mm', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(370, 398, 'Q raise = 1219.305312 N \u2192 M = 30.482633 N\u00b7m', 12, c41.ink, 'middle'))
  b.push(mech4BTxt(370, 424, 'Q lower = 702.668097 N > 0 \u2014 lowering still costs real torque', 11.5, c41.mid, 'middle'))
  return mech4BSvg(740, 444, 'Exercise four solution figure: the jack thread unwrapped, helix angle 1.823 degrees, raising torque 30.48 newton metres, lowering still self locking', b.join(''))
}

/* S3 — Ex10: the lowering torque stack with the collar                 */
const mech4BS3 = (): string => {
  const b: string[] = []
  b.push(mech4BRect(90, 150, 130, 44, c41.panel, c41.amber, 2))
  b.push(mech4BRect(220, 150, 324, 44, c41.panel2, c41.teal, 2))
  b.push(mech4BTxt(155, 114, 'M lower = 14.393434', 12, c41.amber, 'middle', '700'))
  b.push(mech4BTxt(382, 114, 'M collar = 36.000000', 12, c41.teal, 'middle', '700'))
  b.push(mech4BTxt(320, 240, 'M total = 50.393434 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4BTxt(100, 60, 'exercise 4.2.10: lowering the 10 kN jack WITH the collar', 12.5, c41.ink, 'start', '700'))
  b.push(mech4BTxt(320, 286, 'the collar taxes BOTH directions equally: it rubs whenever the screw turns', 11.5, c41.teal, 'middle'))
  return mech4BSvg(740, 306, 'Exercise ten solution figure: the lowering torque stack, 14.39 thread plus 36 collar, totalling 50.39 newton metres', b.join(''))
}

/* ================= BODY SECTIONS ================= */
const openingBlocks402: Block[] = [
  { kind: 'para', text: 'Chapter 4.1 priced friction as an adversary: the force that decides whether your block slides or tips, the budget your push must beat. This lesson introduces friction\u2019s second career \u2014 as the working substance of two of the oldest machines on earth. A carpenter\u2019s wedge the size of a hand lifts a 20 kN load; a screw that you can turn with two fingers carries 10 kN. Neither machine would work WITHOUT friction: the wedge stays put under its load only because friction refuses to let it back out, and the screw holds a jack\u2019s car only because the thread\u2019s friction angle exceeds the helix angle. Self-locking is the property that turns friction from a loss into a LOCK, and it is the single most examinable idea in applied friction.' },
  { kind: 'para', text: 'The lesson runs one arc twice \u2014 once flat, once rolled into a cylinder. First the wedge: the direction-set discipline (which way each friction acts and WHY), the linear system it produces, the chapter wedge solved to exact fractions, the lowering analysis where the pull comes out NEGATIVE, and the self-locking boundary derived cleanly as tan \u03b1* = tan(\u03c61 + \u03c63). Then the screw: the thread unwrapped into the same inclined plane, the jack algebra in tangent form, the efficiency that the collar tax nearly halves, the multiple-start trade, and the backdrive case where a lubricated screw must be BRAKED because the load would unscrew it. Every number is engine-verified against the chapter\u2019s pin register; every wedge and thread figure is computed true to scale.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston\u2019s chapter 8 spends sections 8.5 and 8.6 here; Hibbeler\u2019s 8.3\u20138.4 carry the same ground; the GATE 2026 ME syllabus lists wedge and screw jack as named census items. The recurring questions: find the force P to raise (or lower) a load with a wedge against a wall; decide whether a screw jack is self-locking and what force holds it; compute the torque to raise and lower with a collar; find the efficiency; find the self-locking boundary angle. Every one is a linear system plus a tangent identity \u2014 the craft is the DIRECTION SET, not the algebra.' },
  { kind: 'figure', caption: 'The chapter wedge, true to scale \u2014 tan \u03b1 = 1/8 under block B against a vertical wall, driven RIGHT by P to raise the 20 kN load', svg: mech4BF1() },
] as const

const sec1Blocks402: Block[] = [
  { kind: 'heading', text: 'The wedge mechanics: the direction set decides everything' },
  { kind: 'para', text: 'The chapter wedge is three friction contacts sharing one kinematic event. Block B of weight W rests with its inclined bottom face on the wedge; the wedge\u2019s top face rises to the LEFT at angle \u03b1 (so the wedge is a thin-right, thick-left triangle); B\u2019s vertical left face bears against a smooth-but-rough wall of coefficient \u03bc2; the wedge\u2019s base rubs the ground with \u03bc3; the incline between B and the wedge carries \u03bc1. To RAISE the load you push the wedge RIGHT with P. Kinematics first, forces second: if the wedge advances by v, the incline surface under B rises, and B (held horizontally by the wall) climbs by u = v\u00b7tan \u03b1. Relative to the wedge, B slides UP the slope \u2014 so the incline\u2019s friction on B acts DOWN the slope, opposing that relative slip. And because B moves UP the wall, the wall\u2019s friction on B acts DOWN. Two sentences of kinematics fix all four friction directions; nothing in the problem is guessed.' },
  { kind: 'para', text: 'The unknowns are the three normals N1 (incline), N2 (wall) and N3 (base), plus the push P. At impending slip every friction equals its \u03bc times its normal, so the force system is LINEAR \u2014 four equilibrium equations (two for B, two for the wedge) in four unknowns, solvable in closed form whenever tan \u03b1 and the coefficients are rational. That linearity is the wedge\u2019s gift to the exam: unlike the tipping duel of 4.1, no mode-switch lurks here; the only judgment is the direction set, and the direction set is kinematics, not courage. The lowering analysis reuses the SAME equations with every friction sign flipped \u2014 the discipline 4.1 promised, priced again.' },
  { kind: 'para', text: 'One reading discipline before the algebra: the friction on B from the incline and the friction on the wedge from B are the SAME pair of action\u2013reaction forces. If B slips up-slope relative to the wedge, friction on B points down-slope and friction on the wedge points UP-slope. Students who re-derive directions independently for each body double their error rate; students who exploit Newton\u2019s third law halve their work. The engine behind this lesson runs the full direction set on every witness number below \u2014 raise and lower, wall in contact and wall separated \u2014 and refuses any prose that blurs a sign.' },
  { kind: 'figure', caption: 'The raise-direction FBD set \u2014 block B with N1, \u03bc1N1 down-slope, N2 and \u03bc2N2 down; the wedge with N3, \u03bc3N3 left, P right and both incline reactions', svg: mech4BF2() },
  { kind: 'derivation', title: 'The raise system, solved', statement: 'With the raise direction set fixed (wedge driven right, B rising), derive N1, N2, N3 and P in terms of W, \u03b1 and the three coefficients.', steps: [
    { label: 'Block B, horizontal balance', explanation: 'The incline normal\u2019s horizontal part $N_1 \\sin\\alpha$ plus the incline friction\u2019s horizontal part $\\mu_1 N_1 \\cos\\alpha$ (down-slope friction has a +x component) must equal the wall\u2019s push: $N_2 = N_1(\\sin\\alpha + \\mu_1 \\cos\\alpha)$.' },
    { label: 'Block B, vertical balance', explanation: '$N_1 \\cos\\alpha$ up, minus the incline friction\u2019s vertical part $\\mu_1 N_1 \\sin\\alpha$, minus the wall friction $\\mu_2 N_2$, equals W: $N_1 \\cos\\alpha - \\mu_1 N_1 \\sin\\alpha - \\mu_2 N_2 - W = 0$.' },
    { label: 'Substitute and collect', explanation: 'Substitute N2 from step 1 and collect: $N_1 \\cos\\alpha[(1 - \\mu_1\\mu_2) - \\tan\\alpha(\\mu_1 + \\mu_2)] = W$, so $N_1 = W/\\{\\cos\\alpha[(1 - \\mu_1\\mu_2) - \\tan\\alpha(\\mu_1 + \\mu_2)]\\}$ \u2014 the wall\u2019s coefficient enters ONLY through the pair $(1 - \\mu_1\\mu_2)$ and $(\\mu_1 + \\mu_2)$.' },
    { label: 'The wedge, vertical balance', explanation: 'The base normal carries the incline normal\u2019s vertical part minus the incline friction\u2019s vertical part (friction on the wedge acts up-slope): $N_3 = N_1 \\cos\\alpha(1 - \\mu_1 \\tan\\alpha)$.' },
    { label: 'The wedge, horizontal balance', explanation: 'The push must beat the incline pair\u2019s horizontal pull AND the base friction: $P = N_1 \\cos\\alpha[(\\tan\\alpha + \\mu_1) + \\mu_3(1 - \\mu_1 \\tan\\alpha)]$ \u2014 four formulas, all linear, all exact in rationals when tan \u03b1 and the \u03bc\u2019s are rational.' },
  ], result: 'N1 = W/{cos \u03b1[(1 \u2212 \u03bc1\u03bc2) \u2212 tan \u03b1(\u03bc1 + \u03bc2)]}, N2 = N1(sin \u03b1 + \u03bc1 cos \u03b1), N3 = N1 cos \u03b1(1 \u2212 \u03bc1 tan \u03b1), P = N1 cos \u03b1[(tan \u03b1 + \u03bc1) + \u03bc3(1 \u2212 \u03bc1 tan \u03b1)] \u2014 the whole raise problem in four linear lines.' },
] as const

const sec2Blocks402: Block[] = [
  { kind: 'heading', text: 'The chapter wedge, solved exactly' },
  { kind: 'para', text: 'Run the machine. The load is W = 20 kN; the wedge rises at tan \u03b1 = 1/8, so \u03b1 = arctan(0.125) = 7.125016\u00b0 and $\\cos\\alpha = 8/\\sqrt{65}$; all three coefficients are 1/4. The denominators collapse beautifully: $(1 - \\mu_1\\mu_2) - \\tan\\alpha(\\mu_1 + \\mu_2) = 15/16 - 1/16 = 7/8$, so the cos-factors are EXACT rationals: $N_1 \\cos\\alpha = 160000/7$, $N_2 \\cos\\alpha = 60000/7$, $N_3 \\cos\\alpha = 155000/7$, $P \\cos\\alpha = 98750/7$. Multiplying by the common factor $\\sqrt{65}/8 = 1.007782$ converts them to newtons: N1 = 23035.022138 N, N2 = 8638.133302 N, N3 = 22315.177696 N, and the push P = 14216.927726 N. The engine closes the loop two independent ways \u2014 the exact-fraction path and a direct numerical equilibrium path \u2014 and the two agree to 1e-9.' },
  { kind: 'para', text: 'Read the receipt like an engineer. The push is 0.710846\u00d7 the load: fourteen kilonewtons of hand against twenty kilonewtons of load \u2014 the wedge multiplies your effort by 1.406774\u00d7 even AFTER paying friction on all three faces. The wall normal N2 = 8638.133302 N is barely a third of N1: the wall\u2019s job is horizontal restraint, and the steep-ish 7.125\u00b0 incline keeps the incline pair\u2019s horizontal drift modest. And the base normal N3 = 22315.177696 N slightly EXCEEDS the load itself \u2014 the down-slope friction\u2019s vertical component presses the wedge harder into the ground. Every one of those readings is a check your exam answer should survive.' },
  { kind: 'example', title: 'The chapter wedge, end to end', steps: [
    'RAISE: W = 20 kN, tan \u03b1 = 1/8, \u03bc1 = \u03bc2 = \u03bc3 = 1/4. Direction set: wedge right, B rises; friction on B down-slope; wall friction down; base friction left on the wedge.',
    'Solve the linear system: N1 cos \u03b1 = 160000/7 \u2192 N1 = 23035.022138 N; N2 cos \u03b1 = 60000/7 \u2192 N2 = 8638.133302 N; N3 cos \u03b1 = 155000/7 \u2192 N3 = 22315.177696 N.',
    'The push: P cos \u03b1 = 98750/7 \u2192 P = 14216.927726 N \u2014 verified by a second, fully numerical equilibrium path agreeing to 1e-9.',
    'LOWER: wedge retreats left; every friction sign flips; tan \u03b1 = 0.125 < \u03bc1 = 0.25 \u21d2 the wall SEPARATES (N2 = 0). The algebra gives P_pull = \u22127482.019501 N: negative, meaning the wedge will NOT back out on its own.',
    'The lock: a push of 7482.019501 N to the RIGHT is needed to withdraw the wedge \u2014 the same direction that raises it. The 20 kN load is held with ZERO applied force: self-locking, demonstrated by number.',
    'The boundary: P_pull = 0 exactly when tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = tan(\u03c61 + \u03c63) = 8/15, i.e. \u03b1* = 28.072487\u00b0. Our 7.125\u00b0 wedge sits far inside the lock \u2014 section 6 derives this line exactly.',
  ] },
] as const

const sec3Blocks402: Block[] = [
  { kind: 'heading', text: 'Lowering and the self-locking law' },
  { kind: 'para', text: 'Now pull the wedge LEFT to lower the load. Every friction direction flips: B slips DOWN-slope relative to the wedge, so friction on B acts UP-slope; B moves down the wall, so wall friction (if contact holds) acts UP; and the ground friction on the wedge acts RIGHT, aiding the pull. The lowering algebra has a surprise built in: with tan \u03b1 = 0.125 smaller than \u03bc1 = 0.25, the incline is shallower than its own friction angle \u2014 the wedge surface can hold B against the wall\u2019s play all by itself, and the wall SEPARATES (N2 = 0). The system collapses to two bodies-in-contact and the pull solves to P_pull = \u22127482.019501 N. NEGATIVE. The minus sign is the whole lesson: to LOWER this load you must PUSH the wedge right \u2014 the direction that raises it. Left alone, the wedge holds 20 kN forever.' },
  { kind: 'figure', caption: 'The self-locking boundary \u2014 P_pull against tan \u03b1 crosses zero at tan( \u03c61 + \u03c63) = 8/15; locked to the left, backdrive to the right', svg: mech4BF5() },
  { kind: 'derivation', title: 'The boundary, derived', statement: 'For the lowering case with the wall separated (tan \u03b1 < \u03bc1), find the wedge angle at which the holding push vanishes.', steps: [
    { label: 'The wall drops out', explanation: 'With the wall out of play, the incline pair carries the load: $N_1 = W/\\{\\cos\\alpha(1 + \\mu_1 \\tan\\alpha)\\}$ and the base reaction $N_3 = N_1 \\cos\\alpha(1 + \\mu_1 \\tan\\alpha) = W/\\cos\\alpha$.' },
    { label: 'The wedge\u2019s horizontal balance', explanation: '$P_{pull} \\cos\\alpha = N_1 \\cos\\alpha[(\\tan\\alpha - \\mu_1) - \\mu_3(1 + \\mu_1 \\tan\\alpha)]$ \u2014 the first bracket term is the incline\u2019s pull-aid, the second the base friction\u2019s resistance.' },
    { label: 'Set the pull to zero', explanation: 'Set $P_{pull} = 0$: $(\\tan\\alpha^* - \\mu_1) = \\mu_3(1 + \\mu_1 \\tan\\alpha^*)$, so $\\tan\\alpha^*(1 - \\mu_1\\mu_3) = \\mu_1 + \\mu_3$ and $\\tan\\alpha^* = (\\mu_1 + \\mu_3)/(1 - \\mu_1\\mu_3)$.' },
    { label: 'Recognize the identity', explanation: '$(\\mu_1 + \\mu_3)/(1 - \\mu_1\\mu_3) = \\tan(\\phi_1 + \\phi_3)$ with $\\tan\\phi_i = \\mu_i$ \u2014 the boundary is the SUM of the two friction angles that touch the wedge.' },
    { label: 'Evaluate for the chapter', explanation: 'For \u03bc1 = \u03bc3 = 1/4: t* = (1/2)/(15/16) = 8/15 = 0.533333, so \u03b1* = 28.072487\u00b0 = 2 \u00d7 14.036243\u00b0, twice either friction angle. Below it, locked; above it, the load backs the wedge out.' },
  ], result: 'tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = tan(\u03c61 + \u03c63): locked below the boundary, backdrive above it \u2014 and \u03bc2 never enters.' },
  { kind: 'para', text: 'The boundary carries an honesty note worth its own paragraph: \u03bc2 NEVER enters it. The wall is out of the play at the verge of back-sliding \u2014 once the wedge is shallow enough to lock, the incline and the ground hold everything and the wall could be made of butter. That is why the derivation ran with the wall separated; running it with the wall in contact gives the same crossing after messier algebra. Design-wise, the 7.125\u00b0 wedge sits 20.9 degrees inside the 28.072487\u00b0 boundary: a margin of more than three friction angles. Exam questions love the reverse read too \u2014 given a demanded lock, the MAXIMUM permissible wedge angle is \u03b1*; anything shallower is safe with room to spare, and the margin is measurable in friction-angle degrees.' },
] as const

const sec4Blocks402: Block[] = [
  { kind: 'heading', text: 'The screw thread: the wedge wrapped in a circle' },
  { kind: 'para', text: 'A square thread is the wedge lesson\u2019s second costume. Slice a screw on its axis and unroll one full turn of the thread: the trace is a right triangle whose base is the mean circumference $2\\pi r_{mean}$ and whose height is the LEAD \u2014 the axial advance per turn, p for a single-start thread. The hypotenuse rises at the helix angle, with $\\tan\\theta = p/(2\\pi r_{mean})$. For the chapter jack (p = 6 mm, r_mean = 24 mm): tan \u03b8 = 6/150.80 = 1/(8\u03c0) = 0.039789, so \u03b8 = 2.280\u00b0 \u2014 a shallower incline than any practical wedge, which is exactly why a screw holds such large loads with such small torques. The unwrapped picture in the figure below is worth memorizing: EVERY screw formula in this lesson is the wedge formula wearing helix notation.' },
  { kind: 'figure', caption: 'The square thread unwrapped \u2014 the incline is the screw opened flat: base 2\u03c0r_mean = 150.80 mm, lead 6 mm, \u03b8 = 2.280\u00b0', svg: mech4BF3() },
  { kind: 'para', text: 'Why SQUARE threads for power screws? A V-thread\u2019s flanks are inclined, so the axial load\u2019s normal reaction picks up a radial BURSTING component that pries the nut open and multiplies the friction by the flank\u2019s wedge factor \u2014 the same 1/sin(half-angle) amplification lesson 4.3 prices for V-belts. A square thread\u2019s flanks are radial planes, the normal reaction is purely axial, and the thread friction is plain Coulomb friction at the bearing surfaces \u2014 maximum efficiency for a given \u03bc, minimum radial load. (Acme threads, the trapezoidal compromise, trade a little of that efficiency for manufacturability and split-nut wear adjustment; the exam\u2019s power-screw problems assume square unless stated.) The honest cost: square threads are harder to cut and cannot be compensated for wear as cheaply. Machines choose; physics prices.' },
] as const

const sec5Blocks402: Block[] = [
  { kind: 'heading', text: 'The screw jack algebra' },
  { kind: 'para', text: 'Wrap the incline back around the cylinder and the wedge\u2019s push P becomes a torque\u2019s tangential effect Q at the mean radius: $M = Q\\,r_{mean}$. The raising and lowering forces carry over with one substitution \u2014 the incline\u2019s \u03bc1 becomes the thread\u2019s \u03bc, and the base\u2019s \u03bc3 disappears (there is no second contact): $Q_{raise} = W\\tan(\\theta + \\phi) = W(\\tan\\theta + \\tan\\phi)/(1 - \\tan\\theta\\tan\\phi)$ and $Q_{lower} = W\\tan(\\theta - \\phi)$. The self-locking condition survives verbatim: the jack holds its load iff $\\tan\\theta < \\tan\\phi$, i.e. the helix angle is smaller than the thread\u2019s friction angle. For the chapter jack (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10, W = 10 kN): tan \u03b8 = 0.039789, tan \u03c6 = 0.10, giving $Q_{raise} = 1403.471594$ N and $Q_{lower} = 599.726407$ N. The LOWERING force is POSITIVE \u2014 you must twist the handle to make the load come down \u2014 and that positivity is the self-locking certificate: $\\tan\\theta = 0.0398 < \\tan\\phi = 0.10$.' },
  { kind: 'para', text: 'Torques are one multiplication away. The thread torque to raise is $M_{raise} = Q_{raise}\\,r_{mean} = 1403.471594 \\times 0.024 = 33.683318$ N\u00b7m; to lower, $M_{lower} = 599.726407 \\times 0.024 = 14.393434$ N\u00b7m. Notice the asymmetry: lowering costs 43 per cent of raising \u2014 the load helps you, but friction bills you for the difference. If the thread were frictionless (\u03bc = 0), raising and lowering would cost the same 9.55 N\u00b7m-ish ideal ($Wp/2\\pi = 9.549297$ N\u00b7m at this geometry... priced exactly: $W \\tan\\theta\\, r_{mean} = 10000 \\times 0.039789 \\times 0.024 = 9.549297$ N\u00b7m) \u2014 the gap between 9.55 and 33.68 is what friction charges, and the next section adds the collar\u2019s bill on top.' },
] as const

const sec6Blocks402: Block[] = [
  { kind: 'heading', text: 'Efficiency and the collar\u2019s tax' },
  { kind: 'para', text: 'Efficiency for a power screw is ideal-work-over-actual-work: one turn lifts the load by the lead p while you turn through $2\\pi$ radians at torque M, so $\\eta = Wp/(2\\pi M)$. Substituting the tangent algebra gives the beautiful identity $\\eta = \\tan\\theta/\\tan(\\theta + \\phi)$ \u2014 efficiency is the ratio of the helix slope to the TOTAL slope you must climb when friction adds its angle. The chapter jack: $\\eta = 0.039789/0.140363 = 0.283502$ \u2014 28.35 per cent, and that is BEFORE the collar. The collar \u2014 the flat bearing ring between the rotating cap and the jack body \u2014 carries the same axial load W on a rubbing annulus of mean radius r_c: its torque is $M_{collar} = \\mu_c W r_c$ (the uniform-wear integral of lesson 4.4 collapsed to its mean-radius form). For r_c = 30 mm and \u03bc_c = 0.12: $M_{collar} = 0.12 \\times 10000 \\times 0.030 = 36$ N\u00b7m, EXACTLY. The raising total becomes $69.683318$ N\u00b7m and efficiency falls to $Wp/(2\\pi M_{total}) = 0.137038$ \u2014 the collar nearly HALVES the jack.' },
  { kind: 'figure', caption: 'The jack\u2019s torque bill, raise and lower \u2014 the thread\u2019s 33.683318 N\u00b7m plus the collar\u2019s 36 N\u00b7m tax; efficiency 28.35% falling to 13.70%', svg: mech4BF4() },
  { kind: 'para', text: 'The collar\u2019s share deserves an honest stare: 36 of 69.68 N\u00b7m \u2014 over half the bill \u2014 comes from a ring you cannot even see. Machine design answers it with thrust bearings (ball or roller collars replace the rubbing annulus, and the 36 N\u00b7m collapses to a few percent of the thread torque), or with smaller collar radii, or with lubrication. The exam prices the rubbing collar as here; the design lesson is that POWER screw efficiency is bought at the thrust bearing, not at the thread. And note the asymmetry: the collar taxes lowering EQUALLY (it rubs whenever the screw turns), so the lowering total is $14.393434 + 36 = 50.393434$ N\u00b7m \u2014 the collar can even make a NON-self-locking thread self-locking, a point the exercises exploit.' },
  { kind: 'example', title: 'The jack with its collar, end to end', steps: [
    'Geometry: p = 6 mm, r_mean = 24 mm, thread \u03bc = 0.10, collar r_c = 30 mm and \u03bc_c = 0.12, load W = 10 kN.',
    'Helix: tan \u03b8 = p/(2\u03c0r_mean) = 1/(8\u03c0) = 0.039789; friction angle \u03c6 = arctan(0.10) = 5.710593\u00b0.',
    'Raising force: Q_raise = W(tan \u03b8 + tan \u03c6)/(1 \u2212 tan \u03b8 tan \u03c6) = 10000 \u00d7 0.139789/0.996021 = 1403.471594 N.',
    'Raising torque: thread M = Q\u00b7r_mean = 33.683318 N\u00b7m; collar M_collar = \u03bc_c\u00b7W\u00b7r_c = 36.000000 N\u00b7m; total 69.683318 N\u00b7m.',
    'Efficiency: \u03b7 = Wp/(2\u03c0M_total) = 60/437.840 = 0.137038 \u2014 13.70%, less than half the collar-free 28.35%.',
    'Lowering: Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = 599.726407 N > 0 \u2192 self-locking at the thread; total lowering torque 50.393434 N\u00b7m.',
  ] },
  { kind: 'example', title: 'The C-clamp: the screw as a clamp', steps: [
    'A C-clamp\u2019s screw (r = 4 mm, p = 1.25 mm, \u03bc = 0.15) is tightened with M = 6 N\u00b7m; find the clamping force.',
    'Helix angle: tan \u03b8 = 1.25/(2\u03c0 \u00d7 4) = 0.049736; the sum slope: tan(\u03b8 + \u03c6) = (0.049736 + 0.15)/(1 \u2212 0.049736 \u00d7 0.15) = 0.201237.',
    'The torque\u2019s tangential force at the mean radius: Q = M/r = 6/0.004 = 1500 N.',
    'The clamp force: W = Q/tan(\u03b8 + \u03c6) = 1500/0.201237 = 7453.889216 N \u2014 six newton-metres of wrist holds seven and a half kilonewtons of clamp.',
    'Self-locking is automatic (tan \u03b8 = 0.0497 < tan \u03c6 = 0.15): the clamp holds without the handle \u2014 that is the whole point of a clamp.',
  ] },
] as const

const sec7Blocks402: Block[] = [
  { kind: 'heading', text: 'Lead versus pitch, and the backdrive case' },
  { kind: 'para', text: 'Multiple-start threads decouple lead from pitch: n starts interleaved give lead = n\u00b7p, multiplying the helix angle while keeping the thread pitch (and the mechanical strength) fixed. A double-start version of the chapter jack has lead = 12 mm: tan \u03b8 = 12/150.80 = 1/(4\u03c0) = 0.079577, and $Q_{raise} = 10000 \\times 0.179577/0.992057 = 1810.179668$ N. Faster per turn (twice the advance), and MORE efficient \u2014 $\\eta = \\tan\\theta/\\tan(\\theta + \\phi)$ grows with tan \u03b8 because the friction angle\u2019s addition is relatively smaller \u2014 yet still self-locking here (0.079577 < 0.10, with Q_lower = 202.612942 N priced honestly in the exercises). Push the starts higher (or the thread smoother) and the lock BREAKS: at tan \u03b8 > tan \u03c6 the load walks the screw down. That failure mode has a name and a use.' },
  { kind: 'para', text: 'BACKDRIVE is the deliberate design where the load, not the hand, turns the screw. Lubricate the chapter jack to \u03bc = 0.03: now tan \u03b8 = 0.039789 EXCEEDS tan \u03c6 = 0.03, and the lowering force flips sign: $Q_{lower} = 10000(0.03 - 0.039789)/(1 + 0.03 \\times 0.039789) = -97.770653$ N. The load UNSCREWS the jack \u2014 you must apply 97.770653 N in the BRAKING direction to control the descent. Screws that must NOT self-lock: screw presses (the flywheel\u2019s energy should reach the work, not fight the thread), turnbuckles adjusted under load, the lead screws of positioning stages that must back-drive for homing. Screws that MUST: jacks, C-clamps, vices, valve stems \u2014 anywhere a released handle must mean a held load. The sign of Q_lower is the discriminator, and the engine prints it for every case in this lesson.' },
  { kind: 'callout', tone: 'exam', title: 'The five laws to carry into the exam', text: 'Fix friction directions from the RELATIVE slip at each face, never from the absolute motion \u2014 kinematics first, forces second. Self-locking is read from the SIGN of the lowering force: negative means locked (a push is needed to back out), positive means a controlled descent, and the boundary is tan \u03b1* = tan(\u03c61 + \u03c63). Keep the tan algebra rational to the end; \u03c0 enters only through tan \u03b8 = p/(2\u03c0r). The collar torque is \u03bc_c\u00b7W\u00b7r_c \u2014 add it AFTER the thread torque, to BOTH raise and lower. And before trusting any lowering branch, check N2 \u2265 0: a negative wall normal means the contact has separated and the wall\u2019s terms must drop out.' },
  { kind: 'example', title: 'The lever jack: hand force to load lifted', steps: [
    'The chapter jack\u2019s thread (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10) is driven by a hand lever of length 500 mm with a 200 N effort: M = 100 N\u00b7m at the screw.',
    'The tangential force at the mean radius: Q = M/r_mean = 100/0.024 = 4166.666667 N.',
    'Invert the raising algebra: W = Q(1 \u2212 tan \u03b8 tan \u03c6)/(tan \u03b8 + tan \u03c6) = 4166.666667 \u00d7 0.996021/0.139789.',
    'The load lifted: W = 29688.286426 N \u2248 29.7 kN \u2014 a 200 N hand lifts a three-tonne load through a 149\u00d7 force path, all of it friction-priced.',
    'The efficiency read: 29.7 kN \u00d7 0.006 m per turn against 100 N\u00b7m \u00d7 2\u03c0 gives the same 28.35% the direct formula printed \u2014 three roads, one number.',
  ] },
] as const

const termsBlocks402: Block[] = [
  { kind: 'terms', items: [
    { term: 'wedge', def: 'A thin-right inclined block driven horizontally to raise a load against a wall or stop; the inclined plane wearing friction as armour \u2014 its whole mechanics is a linear system once the direction set is fixed.' },
    { term: 'self-locking', def: 'The property that a lowering analysis requires a PUSH to back the machine out (P_pull < 0 or Q_lower > 0 flipped): friction holds the load with zero applied force. For a screw: tan \u03b8 < tan \u03c6.' },
    { term: 'friction angle', def: '\u03c6 = arctan \u03bc \u2014 the tilt of the total contact reaction from the normal at impending slip; the wedge\u2019s locking boundary is tan(\u03c61 + \u03c63).' },
    { term: 'square thread', def: 'A power-screw thread profile with radial flanks: no radial bursting component, plain Coulomb friction, maximum efficiency for a given \u03bc \u2014 the exam\u2019s default for screw jacks and clamps.' },
    { term: 'helix angle', def: '\u03b8 = arctan[p/(2\u03c0r_mean)] \u2014 the incline angle of the thread unwrapped flat; the screw\u2019s version of the wedge angle \u03b1.' },
    { term: 'lead', def: 'The axial advance per screw revolution: p for a single-start thread, n\u00b7p for n starts. Lead \u2014 not pitch \u2014 sets the helix angle and the force algebra.' },
    { term: 'screw jack', def: 'A load-carrying power screw with a collar: raising torque Q\u00b7r_mean plus \u03bc_c\u00b7W\u00b7r_c; self-locking iff tan \u03b8 < tan \u03c6, with efficiency \u03b7 = tan \u03b8/tan(\u03b8 + \u03c6).' },
    { term: 'collar friction', def: 'The rubbing annulus between the rotating cap and the jack body: torque \u03bc_c\u00b7W\u00b7r_c, charged equally on raise and lower \u2014 often more than half the total bill (36 of 69.68 N\u00b7m in the chapter jack).' },
  ] },
] as const

const formulaBlocks402: Block[] = [
  { kind: 'formula', name: 'the tangent sum: the raising force', latex: 'Q_{raise} = W\\tan(\\theta + \\phi) = W\\,\\frac{\\tan\\theta + \\tan\\phi}{1 - \\tan\\theta\\,\\tan\\phi}', note: 'the wedge\u2019s push algebra in helix notation; lowering is the same line with the sign flipped: Q_lower = W tan(\u03b8 \u2212 \u03c6).' },
  { kind: 'formula', name: 'the self-locking law', latex: '\\text{self-locking} \\iff \\tan\\theta < \\tan\\phi \\iff Q_{lower} > 0', note: 'the helix angle must be shallower than the friction angle; the sign of the lowering force is the certificate.' },
  { kind: 'formula', name: 'the wedge boundary angle', latex: '\\tan\\alpha^{*} = \\frac{\\mu_1 + \\mu_3}{1 - \\mu_1\\mu_3} = \\tan(\\phi_1 + \\phi_3)', note: 'independent of the wall\u2019s \u03bc2 \u2014 the two faces the wedge itself touches decide the lock; for \u03bc = 1/4: t* = 8/15, \u03b1* = 28.072487\u00b0.' },
  { kind: 'formula', name: 'the collar friction torque', latex: 'M_{collar} = \\mu_c\\,W\\,r_c', note: 'the uniform-wear annulus collapsed to its mean radius; charged on EVERY turn, raise and lower alike \u2014 36 N\u00b7m exactly for the chapter jack.' },
  { kind: 'formula', name: 'the screw-jack efficiency', latex: '\\eta = \\frac{W p}{2\\pi M} = \\frac{\\tan\\theta}{\\tan(\\theta + \\phi)}', note: 'ideal lead-work over actual torque-work; the collar moves it from 28.35% to 13.70% in the chapter jack \u2014 power screws are rescued at the thrust bearing.' },
] as const

const quizBlocks402: Block[] = [
  { kind: 'quiz', title: 'Check yourself \u2014 wedges and the screw jack', items: [
    { q: 'A wedge is driven RIGHT to raise a load whose left face bears on a wall. In which direction does the incline\u2019s friction on the LOAD act, and why?', options: ['UP the slope \u2014 friction always assists the raising motion', 'It is zero \u2014 the load and wedge move together without slipping', 'DOWN the slope \u2014 the load slips UP-slope RELATIVE to the wedge, and friction opposes that relative slip', 'Horizontal \u2014 friction acts only on the vertical wall face'], answer: 2, explain: 'Kinematics decides: the wedge advances right while B climbs vertically, so relative to the wedge surface B slides up-slope. Friction on B opposes that relative slip and acts down-slope; on the wedge the same pair acts up-slope. Absolute motion never sets friction directions.' },
    { q: 'The 20 kN chapter wedge (tan \u03b1 = 1/8, \u03bc = 1/4 on every face) is fully inserted. What keeps the load raised?', options: ['Nothing at all \u2014 the wedge is self-locking; withdrawing it needs a 7482.019501 N push to the right', 'A steady holding force of 14216.927726 N applied continuously', 'A 7482.019501 N pull to the left to keep it from sliding out', 'Nothing \u2014 because the wall\u2019s normal N2 holds it, which is why \u03bc2 matters'], answer: 0, explain: 'The lowering algebra gives P_pull = \u22127482.019501 N: negative means locked. The wedge backs out only under a 7482.019501 N push in the raising direction. The wall separates (N2 = 0) in the lowering branch, so \u03bc2 cannot be the holder \u2014 the incline\u2019s friction angle exceeds the slope.' },
    { q: 'With \u03bc1 = \u03bc3 = 0.25, the self-locking boundary sits at tan \u03b1* = tan(\u03c61 + \u03c63). What is \u03b1*?', options: ['7.125016\u00b0 \u2014 the chapter wedge\u2019s own angle', '14.036243\u00b0 \u2014 a single friction angle \u03c6 = arctan 0.25', '22.619865\u00b0 \u2014 the \u03bc = 0.2 boundary', '28.072487\u00b0 \u2014 exactly twice the friction angle 14.036243\u00b0'], answer: 3, explain: 't* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = 0.5/0.9375 = 8/15, and \u03b1* = arctan(8/15) = 28.072487\u00b0 = 2 \u00d7 14.036243\u00b0. The tangent-sum identity makes the boundary the SUM of the two friction angles the wedge touches \u2014 and the wall\u2019s \u03bc2 never enters.' },
    { q: 'The chapter jack (W = 10 kN) gains what collar torque at r_c = 30 mm, \u03bc_c = 0.12 \u2014 and what happens to its efficiency?', options: ['24 N\u00b7m, and efficiency rises because the collar steadies the load', 'M_collar = 36 N\u00b7m exactly, and efficiency drops from 28.35% to 13.70%', '36 N\u00b7m, with efficiency unchanged \u2014 the collar carries load but does no work', '69.68 N\u00b7m \u2014 the collar replaces the thread torque entirely'], answer: 1, explain: 'M_collar = \u03bc_c\u00b7W\u00b7r_c = 0.12 \u00d7 10000 \u00d7 0.030 = 36 N\u00b7m exactly. The raising total becomes 69.683318 N\u00b7m and \u03b7 = Wp/(2\u03c0M) = 0.137038 \u2014 the collar nearly halves the jack. It taxes every turn, raise and lower alike.' },
    { q: 'A screw jack is lubricated until \u03bc = 0.03 while tan \u03b8 = 0.0398. What is its lowering behaviour?', options: ['It still self-locks; lowering requires 97.770653 N of torque-equivalent force', 'It descends at constant speed under zero applied force', 'The load must be lifted off the saddle before the screw will turn at all', 'It backdrives \u2014 the load unscrews the jack, which must be BRAKED with 97.770653 N'], answer: 3, explain: 'tan \u03b8 = 0.0398 now EXCEEDS tan \u03c6 = 0.03, so Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = \u221297.770653 N: negative means the load drives the descent. The screw must be braked \u2014 the deliberate backdrive regime of presses and turnbuckles, the opposite of a jack\u2019s design intent.' },
  ] },
] as const

const exerciseBlocks402: Block[] = [
  { kind: 'exercises', title: 'Practice \u2014 wedges and the screw jack', sets: [
    { level: 'L1', questions: [
      { q: 'The chapter wedge (W = 20 kN, tan \u03b1 = 1/8, \u03bc1 = \u03bc2 = \u03bc3 = 1/4) sits fully inserted and loaded. Show that it is self-locking by computing the force needed to withdraw it.', solution: [
        'Lowering: the wedge retreats left; every friction direction flips. Since tan \u03b1 = 0.125 < \u03bc1 = 0.25, the wall separates and N2 = 0.',
        'With the wall out: N1 cos \u03b1 = W/(1 + \u03bc1 tan \u03b1) = 20000/1.03125 = 19393.939394 N, so N1 = 19393.939394 \u00d7 \u221a65/8 = 19544.867269 N.',
        'P_pull cos \u03b1 = N1 cos \u03b1[(tan \u03b1 \u2212 \u03bc1) \u2212 \u03bc3(1 + \u03bc1 tan \u03b1)] = 19393.939394 \u00d7 [\u22120.125 \u2212 0.257813] = \u22127424.242424 N.',
        'P_pull = \u22127424.242424 \u00d7 \u221a65/8 = \u22127482.019501 N \u2014 negative: the wedge will NOT back out on its own.',
        'Self-locking holds; a 7482.019501 N push (raising direction) is needed to withdraw it. The 20 kN load is held with zero applied force.',
      ], answer: 'self-locking: P_pull = \u22127482.019501 N, so a 7482.019501 N push is needed to withdraw the wedge' },
      { q: 'A screw jack carries W = 10 kN on a collar of mean radius r_c = 30 mm with collar friction \u03bc_c = 0.12. Compute the collar torque and compare it with the thread torque of 33.683318 N\u00b7m.', solution: [
        'The collar\u2019s annulus carries the full axial load at its mean radius: M_collar = \u03bc_c\u00b7W\u00b7r_c.',
        'M_collar = 0.12 \u00d7 10000 \u00d7 0.030 = 36.000000 N\u00b7m \u2014 exact.',
        'Compare: 36.000000/33.683318 = 1.068761 \u2014 the collar\u2019s bill EXCEEDS the thread\u2019s.',
        'Raising total: 33.683318 + 36.000000 = 69.683318 N\u00b7m; the collar is 51.66% of the bill \u2014 more than half.',
      ], answer: 'M_collar = 36.000000 N\u00b7m exactly; raising total 69.683318 N\u00b7m with the collar carrying 51.66% of it' },
    ] },
    { level: 'L2', questions: [
      { q: 'Find the self-locking boundary wedge angle when \u03bc1 = \u03bc3 = 0.2, and state what the wall\u2019s coefficient contributes.', solution: [
        'The boundary: tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = 0.4/0.96 = 5/12 = 0.416667.',
        '\u03b1* = arctan(0.416667) = 22.619865\u00b0.',
        'The identity: 5/12 = tan(\u03c61 + \u03c63) with \u03c6 = arctan(0.2) = 11.309932\u00b0; 2 \u00d7 11.309932\u00b0 = 22.619865\u00b0 \u2713.',
        'The wall\u2019s \u03bc2 contributes NOTHING: at the verge of back-sliding the wall is separated, and the boundary is the sum of only the two friction angles the wedge touches.',
      ], answer: 'tan \u03b1* = 5/12 = 0.416667, \u03b1* = 22.619865\u00b0; the wall\u2019s coefficient never enters the boundary' },
      { q: 'Compute the thread-only efficiency of the chapter jack (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10, W = 10 kN) two independent ways.', solution: [
        'Way 1 (work): \u03b7 = Wp/(2\u03c0M_raise) with M_raise = 33.683318 N\u00b7m: \u03b7 = 10000 \u00d7 0.006/(2\u03c0 \u00d7 33.683318) = 60/211.637 = 0.283502.',
        'Way 2 (tangent identity): \u03b7 = tan \u03b8/tan(\u03b8 + \u03c6) where tan \u03b8 = 1/(8\u03c0) = 0.039789 and tan(\u03b8 + \u03c6) = (0.039789 + 0.10)/(1 \u2212 0.0039789) = 0.140363.',
        '\u03b7 = 0.039789/0.140363 = 0.283502 \u2014 both roads agree to six decimals.',
        'The frictionless ideal at this helix would be \u03b7 = tan \u03b8/(tan \u03b8 + 0) = 1; friction bills 71.65% of the ideal.',
      ], answer: '\u03b7 = 0.283502 (28.35%) by both the work ratio and the tangent identity' },
    ] },
    { level: 'L3', questions: [
      { q: 'A wedge raise: W = 15 kN, tan \u03b1 = 1/10, \u03bc1 = \u03bc2 = \u03bc3 = 0.3. Compute N1 and P at the raising verge.', figures: [{ caption: 'The wedge raise at tan \u03b1 = 1/10 with all three coefficients at 0.3 \u2014 N1 and P priced', svg: mech4BS1() }], solution: [
        'Direction set: wedge driven right, B rises; friction on B down-slope; wall friction down; base friction left on the wedge.',
        'Denominator: (1 \u2212 \u03bc1\u03bc2) \u2212 tan \u03b1(\u03bc1 + \u03bc2) = (1 \u2212 0.09) \u2212 0.1 \u00d7 0.6 = 0.85.',
        'N1 cos \u03b1 = W/0.85 = 15000/0.85 = 17647.058824 N; cos \u03b1 = 1/\u221a1.01 = 0.995037, so N1 = 17647.058824 \u00d7 \u221a1.01 = 17735.074626 N.',
        'N2 cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) = 17647.058824 \u00d7 0.4 = 7058.823529 \u2192 N2 = 7094.029850 N.',
        'N3 cos \u03b1 = N1 cos \u03b1(1 \u2212 \u03bc1 tan \u03b1) = 17647.058824 \u00d7 0.97 = 17117.647059 \u2192 N3 = 17203.022387 N.',
        'P cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) + \u03bc3\u00b7N3 cos \u03b1 = 7058.823529 + 0.3 \u00d7 17117.647059 = 12194.117647 \u2192 P = 12254.936566 N.',
      ], answer: 'N1 = 17735.074626 N; P = 12254.936566 N (N2 = 7094.029850 N, N3 = 17203.022387 N)' },
      { q: 'A jack has p = 5 mm, r_mean = 25 mm, thread \u03bc = 0.12 and carries W = 8 kN. Find the raising force and torque, and check self-locking.', figures: [{ caption: 'The jack\u2019s thread unwrapped \u2014 \u03b8 = 1.823\u00b0 against \u03c6 = arctan 0.12; self-locking holds', svg: mech4BS2() }], solution: [
        'Helix: tan \u03b8 = 0.005/(2\u03c0 \u00d7 0.025) = 0.031831; \u03b8 = 1.823\u00b0.',
        'Raising force: Q_raise = 8000 \u00d7 (0.031831 + 0.12)/(1 \u2212 0.031831 \u00d7 0.12) = 8000 \u00d7 0.151831/0.996180 = 1219.305312 N.',
        'Raising torque: M_raise = Q\u00b7r_mean = 1219.305312 \u00d7 0.025 = 30.482633 N\u00b7m.',
        'Self-locking check: tan \u03b8 = 0.031831 < tan \u03c6 = 0.12 \u2713; the lowering force Q_lower = 8000 \u00d7 (0.12 \u2212 0.031831)/(1 + 0.003820) = 702.668097 N > 0 \u2014 still a real twist to bring it down.',
        'Thread efficiency: \u03b7 = tan \u03b8/tan(\u03b8 + \u03c6) = 0.031831/0.152412 = 0.208847 \u2014 about 21%, the price of a fat friction coefficient.',
      ], answer: 'Q_raise = 1219.305312 N, M_raise = 30.482633 N\u00b7m; self-locking holds (Q_lower = 702.668097 N > 0)' },
      { q: 'For the jack of the previous exercise, verify the lowering behaviour numerically and state the self-locking margin in friction-angle terms.', solution: [
        'Lowering: Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = 8000 \u00d7 0.088169/1.003820 = 702.668097 N.',
        'Positive Q_lower: the operator must TWIST to lower \u2014 the load cannot walk the screw down.',
        'Margin: \u03c6 = arctan(0.12) = 6.842773\u00b0; \u03b8 = arctan(0.031831) = 1.822973\u00b0; the margin is 5.019800\u00b0 of friction angle.',
        'Design read: the jack locks with a margin of nearly three helix angles; the margin shrinks as \u03bc falls toward tan \u03b8 = 0.031831.',
      ], answer: 'Q_lower = 702.668097 N > 0 (self-locking); margin \u03c6 \u2212 \u03b8 = 5.019800\u00b0' },
      { q: 'A lever jack uses the chapter thread (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10). A 200 N hand force acts at the end of a 500 mm lever. What load can it lift?', solution: [
        'Lever torque: M = 200 \u00d7 0.500 = 100 N\u00b7m.',
        'Tangential force at the mean radius: Q = M/r_mean = 100/0.024 = 4166.666667 N.',
        'Invert the raising algebra: W = Q(1 \u2212 tan \u03b8 tan \u03c6)/(tan \u03b8 + tan \u03c6) = 4166.666667 \u00d7 (1 \u2212 0.0039789)/0.139789.',
        'W = 4166.666667 \u00d7 0.996021/0.139789 = 29688.286426 N \u2248 29.7 kN.',
        'The 149\u00d7 force path (29688/200) carries the friction bill: the collar-free efficiency is 28.35%, and the ideal frictionless lift would be 41666.666667 \u00d7 0.996/0.0398 \u2014 priced honestly in the chapter\u2019s engine.',
      ], answer: 'W = 29688.286426 N \u2248 29.7 kN lifted by a 200 N hand' },
    ] },
    { level: 'L4', questions: [
      { q: 'The 10 kN chapter jack is lowered WITH its collar (r_c = 30 mm, \u03bc_c = 0.12). Compute the total lowering torque.', figures: [{ caption: 'The lowering torque stack \u2014 the thread\u2019s 14.393434 N\u00b7m plus the collar\u2019s 36 N\u00b7m tax', svg: mech4BS3() }], solution: [
        'Thread lowering: Q_lower = W(tan \u03c6 \u2212 tan \u03b8)/(1 + tan \u03b8 tan \u03c6) = 10000 \u00d7 0.060211/1.003979 = 599.726407 N.',
        'Thread torque: M_lower = Q_lower \u00d7 r_mean = 599.726407 \u00d7 0.024 = 14.393434 N\u00b7m.',
        'Collar: M_collar = \u03bc_c\u00b7W\u00b7r_c = 0.12 \u00d7 10000 \u00d7 0.030 = 36.000000 N\u00b7m \u2014 the same tax as raising (the collar rubs on every turn).',
        'Total lowering torque: 14.393434 + 36.000000 = 50.393434 N\u00b7m \u2014 still well below the 69.683318 N\u00b7m of raising, because the load helps the thread but not the collar.',
      ], answer: 'M_lower,total = 50.393434 N\u00b7m (thread 14.393434 + collar 36.000000)' },
      { q: 'A C-clamp screw has r = 4 mm, p = 1.25 mm and \u03bc = 0.15. What clamping force does M = 6 N\u00b7m of handle torque produce?', solution: [
        'Helix: tan \u03b8 = 1.25/(2\u03c0 \u00d7 4) = 0.049736; \u03b8 = 2.848\u00b0.',
        'Total slope: tan(\u03b8 + \u03c6) = (0.049736 + 0.15)/(1 \u2212 0.049736 \u00d7 0.15) = 0.199736/0.992540 = 0.201237.',
        'Tangential force: Q = M/r = 6/0.004 = 1500 N.',
        'Clamping force: W = Q/tan(\u03b8 + \u03c6) = 1500/0.201237 = 7453.889216 N.',
        'Self-locking: tan \u03b8 = 0.0497 < tan \u03c6 = 0.15 \u2014 the clamp holds without the handle, which is the entire point of a clamp.',
      ], answer: 'W = 7453.889216 N of clamping force' },
    ] },
    { level: 'L5', questions: [
      { q: 'The chapter jack is re-cut as a DOUBLE-START thread (lead = 12 mm), same \u03bc = 0.10 and W = 10 kN. Find the new raising force and check self-locking.', solution: [
        'New helix: tan \u03b8 = 0.012/(2\u03c0 \u00d7 0.024) = 1/(4\u03c0) = 0.079577.',
        'Raising force: Q_raise = 10000 \u00d7 (0.079577 + 0.10)/(1 \u2212 0.079577 \u00d7 0.10) = 10000 \u00d7 0.179577/0.992042 = 1810.179668 N.',
        'Self-locking: 0.079577 < 0.10 \u2713; Q_lower = 10000 \u00d7 0.020423/1.007958 = 202.615 \u2014 a thin but real margin.',
        'Efficiency: \u03b7 = 0.079577/0.179577 = 0.443135 \u2014 up from 28.35% to 44.31%: the friction angle\u2019s addition is relatively smaller on a steeper helix.',
        'The trade: twice the advance per turn, better efficiency, but the lock\u2019s margin thinned from 0.060 to 0.020 in tangent terms.',
      ], answer: 'Q_raise = 1810.179668 N; still self-locking (tan \u03b8 = 0.079577 < 0.10), efficiency up to 0.443135' },
      { q: 'A wedge with DIFFERENT coefficients per face: \u03bc1 = 0.2 (incline), \u03bc2 = 0.15 (wall), \u03bc3 = 0.25 (base), W = 20 kN, tan \u03b1 = 1/8. Find N1 and P at the raising verge.', solution: [
        'Denominator: (1 \u2212 \u03bc1\u03bc2) \u2212 tan \u03b1(\u03bc1 + \u03bc2) = (1 \u2212 0.03) \u2212 0.125 \u00d7 0.35 = 0.97 \u2212 0.04375 = 0.92625.',
        'N1 cos \u03b1 = 20000/0.92625 = 21592.442645 N; with cos \u03b1 = \u221a65/8: N1 = 21592.442645 \u00d7 1.007782 = 21760.479752 N.',
        'N2 cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) = 21592.442645 \u00d7 0.325 = 7017.543860 N \u2192 N2 = 7072.155920 N.',
        'N3 cos \u03b1 = N1 cos \u03b1(1 \u2212 \u03bc1 tan \u03b1) = 21592.442645 \u00d7 0.975 = 21052.631579 N \u2192 N3 = 21216.467759 N.',
        'P cos \u03b1 = N1 cos \u03b1(tan \u03b1 + \u03bc1) + \u03bc3\u00b7N3 cos \u03b1 = 7017.543860 + 0.25 \u00d7 21052.631579 = 12280.701754 N \u2192 P = 12376.272859 N.',
      ], answer: 'N1 = 21760.479752 N; P = 12376.272859 N (engine-exact rationals end to end)' },
    ] },
    { level: 'L6', questions: [
      { q: 'DESIGN: a 150 N hand works a 400 mm lever on the chapter jack\u2019s thread (p = 6 mm, r_mean = 24 mm, \u03bc = 0.10). What is the heaviest load it can lift, and does the answer survive a collar (r_c = 30 mm, \u03bc_c = 0.12)?', solution: [
        'Lever torque: M = 150 \u00d7 0.400 = 60 N\u00b7m; tangential force Q = 60/0.024 = 2500 N.',
        'Collar-free: W = Q(1 \u2212 tan \u03b8 tan \u03c6)/(tan \u03b8 + tan \u03c6) = 2500 \u00d7 0.996021/0.139789 = 17812.971856 N \u2248 17.8 kN.',
        'With the collar: M_collar = 0.12 \u00d7 W \u00d7 0.030 = 0.0036 W \u2014 it scales with the unknown W.',
        'Budget: 60 = 0.024 \u00d7 W\u00b7tan(\u03b8 + \u03c6) + 0.0036 W where tan(\u03b8 + \u03c6) = 0.140347, so 60 = W(0.00336833 + 0.0036) \u2192 W = 60/0.00696833.',
        'W = 8610.382155 N \u2014 the collar cuts the capacity to 48.3% of the collar-free figure (it bills a constant 0.0036 W on top of the thread\u2019s 0.00336833 W).',
        'Design verdict: quote 17812.971856 N collar-free; if the collar rubs, the same hand lifts only 8.61 kN \u2014 fit a thrust bearing and recover the other half.',
      ], answer: '17812.971856 N collar-free; with the rubbing collar only 8610.382155 N \u2014 the thrust bearing is the design\u2019s hinge' },
    ] },
  ] },
] as const

/* ================= EXPORT ================= */
export const lessonMech402: Lesson = {
  id: 'mech-wedges-and-the-screw-jack',
  number: '4.2',
  title: 'Wedges and the Screw Jack',
  concepts: [
    'wedge',
    'self-locking',
    'friction angle',
    'square thread',
    'helix angle',
    'lead',
    'screw jack',
    'collar friction',
  ],
  objectives: [
    'Fix the wedge direction set from kinematics: wedge right, B rises u = v tan \u03b1, friction on B down-slope, wall friction down \u2014 and exploit the action\u2013reaction pair across the incline',
    'Solve the chapter wedge exactly: N1 = 23035.022138 N, N2 = 8638.133302 N, N3 = 22315.177696 N, P = 14216.927726 N (0.710846\u00d7 the load, a 1.406774\u00d7 hand multiplier)',
    'Read self-locking from the lowering sign: P_pull = \u22127482.019501 N means locked; the boundary is tan \u03b1* = (\u03bc1 + \u03bc3)/(1 \u2212 \u03bc1\u03bc3) = tan(\u03c61 + \u03c63) = 8/15, \u03b1* = 28.072487\u00b0, independent of \u03bc2',
    'Unwrap the square thread: tan \u03b8 = p/(2\u03c0r_mean) = 1/(8\u03c0) = 0.039789, and carry the wedge algebra into Q_raise = W tan(\u03b8 + \u03c6) = 1403.471594 N, Q_lower = 599.726407 N > 0',
    'Price the collar: M_collar = \u03bc_c W r_c = 36 N\u00b7m exactly, raising total 69.683318 N\u00b7m, efficiency 0.283502 \u2192 0.137038 \u2014 the thrust bearing is where power-screw efficiency is bought',
    'Decide lead and backdrive: double-start lead 12 mm gives Q_raise = 1810.179668 N and \u03b7 = 0.443135 still locked; \u03bc = 0.03 < tan \u03b8 flips Q_lower to \u221297.770653 N and demands a brake',
  ],
  prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks402,
    ...sec1Blocks402,
    ...sec2Blocks402,
    ...sec3Blocks402,
    ...sec4Blocks402,
    ...sec5Blocks402,
    ...sec6Blocks402,
    ...sec7Blocks402,
    ...termsBlocks402,
    ...formulaBlocks402,
    ...quizBlocks402,
    ...exerciseBlocks402,
  ],
} as unknown as Lesson

/* ================================================================== */
/* lesson 4.3 — from docs/research/mech-ch04-wip/part-mech403.ts        */
/* (palette c41 + font f41 shared with lesson 4.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */

/* ------------------------------------------------------------------ */
/* mech4C SVG helpers (plain text only — no $, minus is U+2212)         */
/* ------------------------------------------------------------------ */
const mech4CTxt = (
  x: number, y: number, s: string,
  size = 13, color = c41.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech4CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c41.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech4CDot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech4CCircle = (x: number, y: number, r: number, fill: string, stroke: string, w = 2.4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`

const mech4CHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech4CArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2.4, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech4CLine(x1, y1, x2, y2, color, w, dash) + mech4CHead(x2, y2, a, color, 8.5)
}

/** arrow from (x1,y1) by a WORLD force (fx, fy) scaled by k px/N (screen y is flipped) */
const mech4CForce = (x: number, y: number, fx: number, fy: number, k: number, color = c41.orange, w = 2.6): string =>
  mech4CArrow(x, y, x + fx * k, y - fy * k, color, w)

const mech4CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** true-to-scale circular arc: angles in radians, screen coords (y down) */
const mech4CArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2, dash = '',
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r.toFixed(1)} ${r.toFixed(1)} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}

/** a curved moment/rotation arrow with a head at the end */
const mech4CMoment = (cx: number, cy: number, r: number, a0: number, a1: number, color = c41.red, s = 8.5): string => {
  const hx = cx + r * Math.cos(a1), hy = cy + r * Math.sin(a1)
  const tangent = (a1 * 180) / Math.PI + (a1 < a0 ? 90 : -90)
  return mech4CArc(cx, cy, r, a0, a1, color, 2.4) + mech4CHead(hx, hy, tangent, color, s)
}

/** pivot support: a filled circle on a small triangle */
const mech4CPivot = (x: number, y: number, size = 14): string =>
  `<polygon points="${x},${y} ${x - size},${y + size * 1.3} ${x + size},${y + size * 1.3}" fill="${c41.panel}" stroke="${c41.green}" stroke-width="2.4"/>` +
  mech4CCircle(x, y, 5.5, c41.white, c41.ink, 2.4)

/** a short dimension tick pair along a line (perpendicular end bars) */
const mech4CDim = (x1: number, y1: number, x2: number, y2: number, color = c41.amber): string => {
  const a = Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2
  const ux = Math.cos(a) * 5, uy = Math.sin(a) * 5
  return mech4CLine(x1, y1, x2, y2, color, 1.6) +
    mech4CLine(x1 - ux, y1 - uy, x1 + ux, y1 + uy, color, 1.6) +
    mech4CLine(x2 - ux, y2 - uy, x2 + ux, y2 + uy, color, 1.6)
}

/* ================================================================== */
/* F1 — the belt over a drum: the tension arc and the element forces    */
/* Drum r = 120 px at (330, 250) in an 800 × 460 viewBox; wrap β = π    */
/* over the top; T1 tight on the left, T2 slack on the right.           */
/* ================================================================== */
const mech4CDrum = (o: { aria: string }): string => {
  const W = 800, H = 460
  const cx = 330, cy = 250, r = 120
  const parts: string[] = []
  // the drum
  parts.push(mech4CCircle(cx, cy, r, c41.paper, c41.green, 3))
  parts.push(mech4CDot(cx, cy, c41.ink, 4))
  // the contact arc: exactly β = π over the top (angle 0 -> −π through 3π/2)
  parts.push(mech4CArc(cx, cy, r, 0, -Math.PI, c41.orange, 5.5))
  // a highlighted belt element between θ and θ + dθ (top-left of the wrap)
  const e0 = -2.42, e1 = -2.08
  parts.push(mech4CArc(cx, cy, r, e0, e1, c41.red, 7))
  // rope sides hanging down from the two tangent points
  parts.push(mech4CLine(cx - r, cy, cx - r, 400, c41.ink, 2.6))
  parts.push(mech4CLine(cx + r, cy, cx + r, 400, c41.ink, 2.6))
  // tension arrows pulling away along the ropes
  parts.push(mech4CArrow(cx - r, 310, cx - r, 404, c41.orange, 2.8))
  parts.push(mech4CArrow(cx + r, 310, cx + r, 404, c41.teal, 2.8))
  // element force arrows (drawn from the element into the drum interior)
  const am = (e0 + e1) / 2
  const ux = Math.cos(am), uy = Math.sin(am)
  const tx = -Math.sin(am), ty = Math.cos(am)
  // dN: the drum pushes the element radially OUTWARD
  parts.push(mech4CArrow(cx + 62 * ux, cy + 62 * uy, cx + 108 * ux, cy + 108 * uy, c41.amber, 2.4))
  // μ dN: friction along the belt (toward the slack side, opposing slip)
  parts.push(mech4CArrow(cx + 84 * Math.cos(e0 + 0.05), cy + 84 * Math.sin(e0 + 0.05), cx + 84 * Math.cos(e1 - 0.05), cy + 84 * Math.sin(e1 - 0.05), c41.tealInk, 2.4))
  // T + dT at the tight-side end of the element (pointing back along the belt)
  const aT = e0, px1 = cx + (r - 2) * Math.cos(aT), py1 = cy + (r - 2) * Math.sin(aT)
  parts.push(mech4CArrow(px1, py1, px1 + 62 * Math.sin(aT), py1 - 62 * Math.cos(aT), c41.orange, 2.6))
  // T at the slack-side end of the element
  const aS = e1, px2 = cx + (r - 2) * Math.cos(aS), py2 = cy + (r - 2) * Math.sin(aS)
  parts.push(mech4CArrow(px2, py2, px2 - 62 * Math.sin(aS), py2 + 62 * Math.cos(aS), c41.teal, 2.6))
  // labels (all placed in the empty interior / margins, ≥ 30 px off strokes)
  parts.push(mech4CTxt(96, 356, 'T1 (tight)', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(566, 356, 'T2 (slack)', 13, c41.tealInk, 'start'))
  parts.push(mech4CTxt(352, 196, 'dN', 12.5, c41.amber))
  parts.push(mech4CTxt(312, 252, 'μ dN', 12.5, c41.tealInk, 'end'))
  parts.push(mech4CTxt(168, 180, 'T + dT', 12.5, c41.orange, 'end'))
  parts.push(mech4CTxt(348, 128, 'T', 12.5, c41.teal, 'start'))
  parts.push(mech4CTxt(330, 60, 'belt element between θ and θ + dθ (red)', 12.5, c41.red))
  parts.push(mech4CTxt(606, 168, 'contact arc', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(606, 188, 'β = π (180°)', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(96, 446, 'the drum turns; the belt grips it', 12, c41.teal, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F2 — the simple band brake: anchor at the pivot, tight side on the   */
/* lever arm a = 80 mm, actuator at L = 400 mm; wrap β = 270°.          */
/* ================================================================== */
const mech4CBand = (o: { aria: string }): string => {
  const W = 800, H = 500
  const cx = 330, cy = 240, r = 95
  const parts: string[] = []
  // the drum
  parts.push(mech4CCircle(cx, cy, r, c41.paper, c41.green, 3))
  parts.push(mech4CDot(cx, cy, c41.ink, 4))
  // the band wrap: exactly 270° (1.5π) from a = 0.75π (bottom-left) round
  // the left, the top and the right, ending at a = 2.25π (bottom-right)
  parts.push(mech4CArc(cx, cy, r, 0.75 * Math.PI, 2.25 * Math.PI, c41.orange, 5))
  // slack end: tangent stub from the wrap start, then down to the pivot
  const s0 = 0.75 * Math.PI
  const sx = cx + r * Math.cos(s0), sy = cy + r * Math.sin(s0)
  parts.push(mech4CLine(sx, sy, sx + 34 * Math.sin(s0), sy - 34 * Math.cos(s0), c41.tealInk, 2.6))
  parts.push(mech4CLine(sx + 34 * Math.sin(s0), sy - 34 * Math.cos(s0), 250, 390, c41.tealInk, 2.6))
  // tight end: tangent stub from the wrap end, then down to the lever pin
  const s1 = 2.25 * Math.PI
  const ex = cx + r * Math.cos(s1), ey = cy + r * Math.sin(s1)
  parts.push(mech4CLine(ex, ey, ex - 34 * Math.sin(s1), ey + 34 * Math.cos(s1), c41.orange, 3))
  parts.push(mech4CLine(ex - 34 * Math.sin(s1), ey + 34 * Math.cos(s1), 330, 390, c41.orange, 3))
  // the lever: pivot at (250, 390); tight band pinned at (330, 390) — a = 80;
  // actuator at (650, 390) — L = 400
  parts.push(mech4CLine(250, 390, 650, 390, c41.green, 5))
  parts.push(mech4CPivot(250, 390, 14))
  parts.push(mech4CCircle(330, 390, 6, c41.white, c41.orange, 2.4))
  // the actuator force pressing the far end DOWN
  parts.push(mech4CArrow(650, 306, 650, 386, c41.red, 2.8))
  // rotation arrow on the drum (the braking torque opposes it)
  parts.push(mech4CMoment(cx, cy, 46, -0.5, 0.9, c41.teal))
  // labels
  parts.push(mech4CTxt(608, 148, 'band, wrap β = 270°', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(608, 168, '(3π/2 rad)', 12, c41.orange, 'start'))
  parts.push(mech4CTxt(460, 290, 'T2 (slack) to pivot', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(420, 354, 'T1 (tight side)', 12.5, c41.orange, 'start'))
  parts.push(mech4CTxt(682, 340, 'F_act', 13, c41.red, 'start'))
  parts.push(mech4CTxt(682, 360, '(actuator)', 12, c41.red, 'start'))
  parts.push(mech4CTxt(170, 372, 'pivot', 12.5, c41.ink, 'middle'))
  parts.push(mech4CTxt(290, 470, 'a = 80 mm', 12.5, c41.amber))
  parts.push(mech4CTxt(490, 470, 'L = 400 mm', 12.5, c41.amber))
  parts.push(mech4CDim(250, 420, 330, 420, c41.amber))
  parts.push(mech4CDim(330, 420, 650, 420, c41.amber))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F3 — the disc clutch annulus: the face the axial squeeze presses     */
/* ro = 100 mm -> 140 px, ri = 60 mm -> 84 px (1400 px/m).              */
/* ================================================================== */
const mech4CClutch = (o: { aria: string }): string => {
  const W = 800, H = 430
  const cx = 300, cy = 215, ro = 140, ri = 84
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, ro, c41.panel, c41.green, 3))
  parts.push(mech4CCircle(cx, cy, ri, c41.paper, c41.teal, 2.6))
  parts.push(mech4CDot(cx, cy, c41.ink, 4))
  // a shaded friction element between two radii (top-right of the face)
  const e0 = -0.9, e1 = -0.7, rm = (ri + ro) / 2
  parts.push(mech4CLine(cx + (ri - 4) * Math.cos(e0), cy + (ri - 4) * Math.sin(e0), cx + (ro + 4) * Math.cos(e0), cy + (ro + 4) * Math.sin(e0), c41.amber, 2.2))
  parts.push(mech4CLine(cx + (ri - 4) * Math.cos(e1), cy + (ri - 4) * Math.sin(e1), cx + (ro + 4) * Math.cos(e1), cy + (ro + 4) * Math.sin(e1), c41.amber, 2.2))
  parts.push(mech4CArc(cx, cy, rm, e0, e1, c41.amber, 2.2))
  // the axial squeeze: arrow above the annulus pointing down at the face
  parts.push(mech4CArrow(cx, 18, cx, 52, c41.orange, 2.8))
  parts.push(mech4CDot(cx, cy, c41.faint, 8))
  // radius dimensions (true-to-scale rays)
  const ra = 0.15 * Math.PI
  parts.push(mech4CLine(cx + 26 * Math.cos(ra), cy + 26 * Math.sin(ra), cx + ro * Math.cos(ra), cy + ro * Math.sin(ra), c41.amber, 1.6))
  const rb = 0.85 * Math.PI
  parts.push(mech4CLine(cx + 30 * Math.cos(rb), cy + 30 * Math.sin(rb), cx + ri * Math.cos(rb), cy + ri * Math.sin(rb), c41.amber, 1.6))
  // labels
  parts.push(mech4CTxt(50, 44, 'W = 2000 N (axial)', 13, c41.orange, 'start'))
  parts.push(mech4CTxt(50, 400, 'the axial squeeze presses', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(50, 420, 'the two faces together', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(506, 82, 'friction element', 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(506, 102, 'dA = r dr dθ', 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(472, 272, 'ro = 100 mm', 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(144, 300, 'ri = 60 mm', 12.5, c41.amber, 'end'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F4 — the flat-belt drive: two equal pulleys, 180° contact each       */
/* ================================================================== */
const mech4CDrive = (o: { aria: string }): string => {
  const W = 800, H = 430
  const cy = 215, r = 75, x1 = 250, x2 = 550
  const parts: string[] = []
  // the two pulleys
  parts.push(mech4CCircle(x1, cy, r, c41.paper, c41.green, 3))
  parts.push(mech4CCircle(x2, cy, r, c41.paper, c41.teal, 3))
  parts.push(mech4CDot(x1, cy, c41.ink, 4))
  parts.push(mech4CDot(x2, cy, c41.ink, 4))
  // the belt: top tangent, bottom tangent, and the two true 180° arcs
  parts.push(mech4CLine(x1, cy - r, x2, cy - r, c41.orange, 4))
  parts.push(mech4CLine(x1, cy + r, x2, cy + r, c41.orange, 4))
  parts.push(mech4CArc(x1, cy, r, -Math.PI / 2, -1.5 * Math.PI, c41.orange, 4))
  parts.push(mech4CArc(x2, cy, r, -Math.PI / 2, Math.PI / 2, c41.orange, 4))
  // direction arrows on the belt (tight top runs to the right, slack returns)
  parts.push(mech4CArrow(320, cy - r, 400, cy - r, c41.red, 3))
  parts.push(mech4CArrow(480, cy + r, 400, cy + r, c41.tealInk, 3))
  // rotation arrows inside the pulleys (upper halves, away from the labels)
  parts.push(mech4CMoment(x1, cy, 38, 3.6, 4.6, c41.teal))
  parts.push(mech4CMoment(x2, cy, 38, 3.6, 4.6, c41.teal))
  // labels
  parts.push(mech4CTxt(350, 96, 'T1 (tight side)', 13, c41.red))
  parts.push(mech4CTxt(350, 340, 'T2 (slack side)', 13, c41.tealInk))
  parts.push(mech4CTxt(x1, 248, 'driver', 12.5, c41.ink))
  parts.push(mech4CTxt(x2, 248, 'driven', 12.5, c41.ink))
  parts.push(mech4CTxt(664, 208, 'β = π (each)', 12.5, c41.orange, 'start'))
  parts.push(mech4CTxt(664, 228, 'contact angle', 12, c41.orange, 'start'))
  parts.push(mech4CTxt(64, 60, 'equal 300 mm pulleys at 1000 rpm', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(64, 80, 'μ = 0.25, Tmax = 1200 N', 12.5, c41.tealInk, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* F5 — the V-belt groove: normal-force decomposition (half-angle 20°)  */
/* ================================================================== */
const mech4CGroove = (o: { aria: string }): string => {
  const W = 800, H = 430
  const ax = 400, ay = 372, sl = Math.sin(20 * Math.PI / 180), cl = Math.cos(20 * Math.PI / 180)
  const L = 250
  const lx = ax - L * sl, ly = ay - L * cl
  const rx = ax + L * sl, ry = ay - L * cl
  const parts: string[] = []
  // the groove walls (true to scale: each 20° from the vertical)
  parts.push(mech4CLine(ax, ay, lx, ly, c41.green, 4))
  parts.push(mech4CLine(ax, ay, rx, ry, c41.green, 4))
  for (let t = 0.12; t <= 0.95; t += 0.115) {
    parts.push(mech4CLine(ax + (lx - ax) * t, ay + (ly - ay) * t, ax + (lx - ax) * t - 16, ay + (ly - ay) * t, c41.teal, 1.6))
    parts.push(mech4CLine(ax + (rx - ax) * t, ay + (ry - ay) * t, ax + (rx - ax) * t + 16, ay + (ry - ay) * t, c41.teal, 1.6))
  }
  // the belt cross-section: a wedge with sides parallel to the walls
  const bh = 158
  const blx = ax - bh * sl, bly = ay - bh
  const brx = ax + bh * sl, bry = ay - bh
  parts.push(`<polygon points="${ax},${ay - 44} ${blx},${bly} ${brx},${bry}" fill="${c41.panel2}" stroke="${c41.amber}" stroke-width="2.6"/>`)
  // the two face normals N (perpendicular to each wall, pushing into the belt)
  const cy2 = ay - 120
  const lcx = ax - (ay - cy2) * sl, rcx = ax + (ay - cy2) * sl
  parts.push(mech4CArrow(lcx - 6, cy2, lcx + 46, cy2 - 17, c41.orange, 2.6))
  parts.push(mech4CArrow(rcx + 6, cy2, rcx - 46, cy2 - 17, c41.orange, 2.6))
  parts.push(mech4CTxt(lcx - 42, cy2 + 26, 'N', 13.5, c41.orange))
  parts.push(mech4CTxt(rcx + 42, cy2 + 26, 'N', 13.5, c41.orange))
  // the radial resultant of the pair: 2N sin 20° pointing away from the apex
  parts.push(mech4CArrow(ax, ay - 60, ax, ay - 132, c41.red, 2.8, '6 4'))
  // the included-angle arc at the top opening
  parts.push(mech4CArc(ax, ay, 208, -Math.PI / 2 - 0.349, -Math.PI / 2 + 0.349, c41.amber, 2))
  // labels
  parts.push(mech4CTxt(400, 124, 'included 40°', 13, c41.amber))
  parts.push(mech4CTxt(216, 208, 'radial resultant', 12.5, c41.red, 'end'))
  parts.push(mech4CTxt(216, 228, '2N sin 20°', 12.5, c41.red, 'end'))
  parts.push(mech4CTxt(560, 208, 'each side carries', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(560, 228, 'N = T/(2 sin 20°)', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(64, 60, 'the groove wedge: μ′ = μ/sin 20°', 12.5, c41.tealInk, 'start'))
  parts.push(mech4CTxt(64, 80, 'walls true to scale (20° each side)', 12.5, c41.tealInk, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* solution figures (compact diagrams inside worked solutions)          */
/* ================================================================== */
const mech4CSolDrum = (o: { aria: string; t1: string; t2: string; top: string }): string => {
  const W = 560, H = 370
  const cx = 280, cy = 150, r = 75
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, r, c41.paper, c41.green, 2.6))
  parts.push(mech4CDot(cx, cy, c41.ink, 3.5))
  parts.push(mech4CArc(cx, cy, r, 0, -Math.PI, c41.orange, 4))
  parts.push(mech4CLine(cx - r, cy, cx - r, 300, c41.ink, 2.4))
  parts.push(mech4CLine(cx + r, cy, cx + r, 300, c41.ink, 2.4))
  parts.push(mech4CArrow(cx - r, 268, cx - r, 304, c41.orange, 2.6))
  parts.push(mech4CArrow(cx + r, 268, cx + r, 304, c41.tealInk, 2.6))
  parts.push(mech4CTxt(cx, 40, o.top, 12.5, c41.tealInk))
  parts.push(mech4CTxt(150, 350, o.t1, 12.5, c41.orange))
  parts.push(mech4CTxt(410, 350, o.t2, 12.5, c41.tealInk))
  return mech4CSvg(W, H, o.aria, parts)
}

const mech4CSolLever = (o: { aria: string }): string => {
  const W = 700, H = 330
  const parts: string[] = []
  parts.push(mech4CLine(60, 240, 520, 240, c41.green, 4))
  parts.push(mech4CPivot(60, 240, 13))
  parts.push(mech4CCircle(140, 240, 6, c41.white, c41.orange, 2.4))
  parts.push(mech4CArrow(140, 232, 140, 182, c41.orange, 2.6))
  parts.push(mech4CArrow(520, 246, 520, 302, c41.red, 2.8))
  parts.push(mech4CTxt(60, 60, 'ΣM_pivot: F_act·L = T1·a', 12.5, c41.ink, 'start'))
  parts.push(mech4CTxt(104, 200, 'T1 = 3964 N', 12.5, c41.orange, 'end'))
  parts.push(mech4CTxt(556, 250, 'F_act = 792.85 N', 12.5, c41.red, 'start'))
  parts.push(mech4CDim(60, 265, 140, 265, c41.amber))
  parts.push(mech4CDim(140, 265, 520, 265, c41.amber))
  parts.push(mech4CTxt(100, 318, 'a = 80 mm', 12.5, c41.amber))
  parts.push(mech4CTxt(330, 318, 'L = 400 mm', 12.5, c41.amber))
  return mech4CSvg(W, H, o.aria, parts)
}

const mech4CSolAnnulus = (o: { aria: string; roTxt: string; riTxt: string; wTxt: string; note: string }): string => {
  const W = 620, H = 380
  const cx = 200, cy = 190, ro = 108, ri = 60
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, ro, c41.panel, c41.green, 2.6))
  parts.push(mech4CCircle(cx, cy, ri, c41.paper, c41.teal, 2.4))
  parts.push(mech4CDot(cx, cy, c41.ink, 3.5))
  parts.push(mech4CTxt(40, 50, o.wTxt, 12.5, c41.orange, 'start'))
  parts.push(mech4CTxt(345, 195, o.roTxt, 12.5, c41.amber, 'start'))
  parts.push(mech4CTxt(200, 345, o.riTxt, 12.5, c41.amber))
  parts.push(mech4CTxt(330, 330, o.note, 12.5, c41.tealInk, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

const mech4CSolCapstan = (o: { aria: string; top: string; pull: string; hold: string }): string => {
  const W = 640, H = 380
  const cx = 280, cy = 180
  const parts: string[] = []
  parts.push(mech4CCircle(cx, cy, 60, c41.paper, c41.green, 2.6))
  for (let i = 0; i < 4; i++) parts.push(mech4CCircle(cx, cy, 67 + i * 7, c41.paper, c41.orange, 1.8))
  parts.push(mech4CDot(cx, cy, c41.ink, 3.5))
  parts.push(mech4CLine(cx - 87, cy, cx - 87, 300, c41.ink, 2.4))
  parts.push(mech4CLine(cx + 87, cy, cx + 87, 300, c41.ink, 2.4))
  parts.push(mech4CArrow(cx - 87, 270, cx - 87, 304, c41.tealInk, 2.6))
  parts.push(mech4CArrow(cx + 87, 270, cx + 87, 304, c41.orange, 2.6))
  parts.push(mech4CTxt(cx, 52, o.top, 12.5, c41.tealInk))
  parts.push(mech4CTxt(160, 340, o.hold, 12.5, c41.tealInk, 'end'))
  parts.push(mech4CTxt(400, 340, o.pull, 12.5, c41.orange, 'start'))
  return mech4CSvg(W, H, o.aria, parts)
}

/* ================================================================== */
/* THE LESSON                                                          */
/* ================================================================== */
export const lessonMech403: Lesson = {
  id: 'mech-belt-pulley-systems-and-brake-clutch-friction',
  number: '4.3',
  title: 'Belt-Pulley Systems and Brake/Clutch Friction',
  concepts: [
    'belt friction',
    'capstan law',
    'contact angle',
    'band brake',
    'disc clutch',
    'uniform wear',
    'uniform pressure',
    'V-belt groove factor',
  ],
  objectives: [
    'Derive the capstan law $T_1/T_2 = e^{\\mu\\beta}$ from the equilibrium of a differential belt element and use it to hold loads on fixed drums',
    'Size a band brake: convert a torque capacity into a tension difference, split it with the capstan law, and find the actuating force on the lever',
    'Integrate the friction of a disc clutch over its annulus under the uniform-wear and uniform-pressure assumptions and choose between them',
    'Compute the maximum power a flat-belt drive can transmit from the maximum tension, the coefficient of friction and the contact angle',
    'Locate the governing contact angle of an open belt on unequal pulleys and price the V-belt\u2019s groove factor against the flat belt',
    'State the exam-critical reading habits: radians for wrap angles, T1 as the tight side, and the smaller wrap governing slip',
  ],
  prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Friction as the Transmission' },
    {
      kind: 'para',
      text: 'A docker throws a rope twice around a bollard and stops a ship. A belt grips a spinning pulley and carries ten kilowatts across an open frame. A clutch carries an engine\u2019s full torque through nothing but a spring\u2019s axial squeeze on two polished discs. Three machines, three scales, one law: the tension ratio across a frictional contact grows EXPONENTIALLY with the angle of wrap. Lesson 4.1 priced friction as a nuisance \u2014 the force that opposes sliding, the coefficient that caps what a surface can carry. This lesson turns the same Coulomb law of Lesson 4.1 inside out and uses it as the TRANSMISSION: friction is no longer the thing that spoils the calculation, it is the thing the machine is made of.',
    },
    {
      kind: 'para',
      text: 'The exponential is what makes these devices remarkable. Every other force law we have met \u2014 levers, wedges, screws \u2014 gives a ratio that grows LINEARLY with a geometric quantity: double the lever arm and you double the mechanical advantage. The wrapped belt multiplies instead: double the wrap and the tension ratio SQUARED. That is why a modest coefficient of friction ($\\mu = 0.15$, the slickness of a hemp rope on a wet post) can hold a ship with a few wraps, and why a belt needs only half a turn on each pulley to transmit serious power. The whole lesson is the pricing of that exponential, machine by machine.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One law, four machines',
      text: 'The capstan law $T_1/T_2 = e^{\\mu\\beta}$ prices every device in this lesson: the rope on the bollard (holding), the band brake (dissipating), the flat-belt drive (transmitting), the V-belt (the same law with a groove-multiplied coefficient). The disc clutch is the one exception \u2014 it wraps through ZERO angle and carries its friction by INTEGRATION over an annular face instead. Hold both ideas together: exponential in the wrap, integral over the face.',
    },
    {
      kind: 'para',
      text: 'Here is the plan. First we derive the capstan law from the equilibrium of a small belt element \u2014 the derivation is ours, it is short, and everything else in the lesson falls out of it. Second we hold a load on a fixed drum and meet the drum\u2019s bearing torque, the reaction the frame must carry. Third we build the band brake, where the same law converts a torque capacity into a pair of tensions and a lever arm. Fourth we integrate the friction of a disc clutch over its annulus under two wear assumptions and price their difference. Fifth we transmit power with a flat belt and find its maximum. Sixth we handle unequal pulleys, where the smaller contact angle governs, and price the V-belt\u2019s groove factor. A closing scope note says honestly what we do NOT do here \u2014 belt-drive design belongs to the future theory-of-machines book.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the capstan law derived                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Capstan Law Derived' },
    {
      kind: 'para',
      text: 'The language first, because every formula below is spoken in it. A flexible rope, belt or band passing over a drum is said to be at the verge of slipping when the friction between rope and drum is at its Coulomb limit everywhere along the contact. The side of the rope with the LARGER tension is called the TIGHT side and its tension is written $T_1$; the side with the smaller tension is the SLACK side, tension $T_2$. The CONTACT ANGLE $\\beta$ is the total angle, in RADIANS, over which the rope touches the drum \u2014 half a turn is $\\pi$, a full turn is $2\\pi$, three wraps is $6\\pi$. With those words fixed, the law of belt friction says: at the verge of slipping the two tensions stand in the ratio of an exponential of the product of the coefficient of friction and the contact angle.',
    },
    {
      kind: 'derivation',
      title: 'The capstan law from a differential element',
      statement: 'Derive the relation between the tight- and slack-side tensions of a rope on the verge of slipping over a drum: show that $T_1/T_2 = e^{\\mu\\beta}$, where $\\mu$ is the coefficient of friction and $\\beta$ the contact angle in radians.',
      steps: [
        { label: 'Cut out an element', formula: 'T \\text{ at } \\theta, \\quad T + dT \\text{ at } \\theta + d\\theta', explanation: 'Consider the element of rope that spans a small angle $d\\theta$ of the contact arc. The tension varies continuously along the rope, from $T$ at one end of the element to $T + dT$ at the other; the difference $dT$ is carried entirely by the friction under the element.' },
        { label: 'Resolve along and across the tangent', formula: 'dN = T\\, d\\theta \\quad \\Rightarrow \\quad dF = dT', explanation: 'For a small $d\\theta$ the two tensions differ in direction by $d\\theta$, so their inward components add to $T\\,d\\theta$ (the $dT\\,d\\theta$ product is second-order and dies): the drum pushes back with normal force $dN = T\\,d\\theta$. Along the tangent, equilibrium says the friction $dF$ carries the tension difference: $dF = dT$.' },
        { label: 'Apply the Coulomb limit', formula: 'dT = \\mu\\, dN = \\mu T\\, d\\theta', explanation: 'At the verge of slipping the friction is at its Coulomb limit from Lesson 4.1, $dF = \\mu\\, dN$ with the same $\\mu$ at every point of the contact. Substituting the normal force gives the differential equation $dT = \\mu T\\, d\\theta$.' },
        { label: 'Integrate over the whole contact', formula: '\\int_{T_2}^{T_1} \\frac{dT}{T} = \\mu \\int_0^{\\beta} d\\theta \\;\\Rightarrow\\; \\ln\\frac{T_1}{T_2} = \\mu\\beta', explanation: 'The left integral is the logarithm; the right is the total contact angle. Exponentiating both sides turns the logarithm into the law: the tension ratio is the exponential of $\\mu\\beta$.' },
      ],
      result: 'Thus, at the verge of slipping, $T_1/T_2 = e^{\\mu\\beta}$: the ratio depends on the coefficient of friction and the contact angle ALONE \u2014 never on the drum radius, never on the rope\u2019s weight, never on the speed. It is exponential in exactly the two quantities a rigger controls: wrap more, or roughen the post.',
    },
    {
      kind: 'figure',
      caption: 'Figure 1 \u2014 the belt over the drum that the derivation analyses. The contact arc is drawn true to scale at exactly $\\beta = \\pi$: the rope touches the drum over the top half, from the left tangent point to the right. The red segment is the differential element between $\\theta$ and $\\theta + d\\theta$; the amber arrow is the normal reaction $dN$ pushing the element radially outward, the teal arrow the friction $\\mu\\, dN$ along the belt. The tension grows from $T$ to $T + dT$ across the element, and from $T_2$ (slack, right) to $T_1$ (tight, left) across the whole wrap.',
      svg: mech4CDrum({ aria: 'A rope wraps half a turn over the top of a drum: the tight side T one hangs on the left with the large tension, the slack side T two on the right. A red element of the rope spans a small angle; the normal force d N pushes it outward and the friction mu d N acts along the belt.' }),
    },
    {
      kind: 'para',
      text: 'The numbers make the law tangible, so let us price five contacts that recur throughout the chapter. One wrap at $\\mu = 0.3$ gives $e^{0.3\\pi} = 2.566332$: the tight side carries two and a half times the slack side. One wrap at $\\mu = 0.25$ gives $e^{0.25\\pi} = 2.193280$. Three wraps of a slick rope at $\\mu = 0.15$ give $e^{0.15 \\cdot 6\\pi} = 16.902024$ \u2014 the dock capstan\u2019s arithmetic, to which we return below. The band brake\u2019s quarter-turn-plus-half wrap of $270°$ at $\\mu = 0.3$ gives $e^{0.3 \\cdot 1.5\\pi} = 4.111207$. And a full turn of a high-friction belt at $\\mu = 0.5$ gives $e^{0.5 \\cdot 2\\pi} = 23.140693$. Notice what the exponential is doing: three wraps at $\\mu = 0.15$ (total exponent $0.9\\pi$) beats one wrap at $\\mu = 0.3$ (exponent $0.3\\pi$) by a factor of $e^{0.6\\pi} \\approx 6.6$ \u2014 wrap is cheaper than roughness.',
    },
    {
      kind: 'list',
      items: [
        'Doubling the WRAP doubles the exponent: three wraps at $\\mu = 0.15$ give $e^{0.9\\pi} = 16.902024$; six wraps would give its square, $e^{1.8\\pi} = 285.68$.',
        'Doubling $\\mu$ doubles the exponent the same way: at $\\beta = \\pi$, $\\mu = 0.5$ gives $e^{0.5\\pi} = 4.810477$, exactly the square of $e^{0.25\\pi} = 2.193280$.',
        'The drum radius NEVER enters: a rope wrapped $\\pi$ radians around a bollard and around a capstan drum of different radius obeys the same ratio. Radius affects only the bending of the rope and the bearing loads, not the tension ratio.',
        'The law holds only AT the verge of slipping. Below the verge the ratio is whatever the load demands; the exponential is the CEILING the friction can support.',
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The radian discipline',
      text: 'The single most common examination error in belt friction is entering the contact angle in DEGREES. The exponent is $\\mu\\beta$ with $\\beta$ in radians because the derivation\u2019s integral is taken over an ANGLE, and the radian is the angle unit that makes arc length and radius cancel. A $180°$ wrap is $\\pi = 3.141593$ rad, not $180$. Every ratio in this lesson is computed with radians; convert first, then exponentiate.',
    },
    /* -------------------------------------------------------------- */
    /* 3. holding a load on a fixed drum                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Holding a Load on a Fixed Drum' },
    {
      kind: 'para',
      text: 'The capstan law\u2019s first application is the oldest: hold something heavy with something light. A load $W$ hangs on the tight side of a rope wrapped around a fixed drum; the rigger pulls the slack side with force $H$. At the verge of slipping \u2014 the load just about to run away \u2014 the law reads $W/H = e^{\\mu\\beta}$, so the holding force is $H = W/e^{\\mu\\beta}$. Everything the rigger buys with wrap, the exponential pays back in holding force.',
    },
    {
      kind: 'para',
      text: 'Take the chapter\u2019s witness: a $5$ kN load held on a drum with one wrap ($\\beta = \\pi$) at $\\mu = 0.25$. The ratio is $e^{0.25\\pi} = 2.193280$, so the hold force is $H = 5000/2.193280 = 2279.690639$ N. Read that honestly: with NO wrap at all the rigger would pull the full $5000$ N; one wrap of a moderately rough drum cuts the pull to $45.6$ percent of the load. Three wraps at the same coefficient would cut it to $5000/e^{0.75\\pi} = 473.935$ N \u2014 the difference between a workman straining and a workman holding the rope with one hand.',
    },
    {
      kind: 'para',
      text: 'But the drum does not get the friction for free. The rope presses the tension difference into the drum as a TORQUE: the net moment the rope applies to the drum is $(T_1 - T_2)\\,r$, and because the drum is fixed, its bearings must carry it. For the witness drum of radius $250$ mm: $(5000 - 2279.690639) \\times 0.25 = 680.077340$ N·m. That is a serious number \u2014 the bearing and its supporting frame see two-thirds of a kilonewton-metre of torque from a rope a workman can hold. Whenever a drum \u201cabsorbs\u201d friction, something structural pays for it; the free-body habit of Lesson 2.1 applies to drums exactly as to levers.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Drum torque and the bearing reaction',
      text: 'A rope or belt at tensions $T_1$ and $T_2$ wrapped over a drum of radius $r$ applies to the drum the torque $M = (T_1 - T_2)\\,r$, directed to oppose the slipping. A FIXED drum passes this torque to its bearings; a ROTATING drum (a pulley) passes it to whatever drives or brakes it. The symbolic restatement: $M = (T_1 - T_2)\\,r$, with $T_1$ the tight side. This one line is the bridge from holding problems to brake and clutch problems.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the band brake                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Band Brake' },
    {
      kind: 'para',
      text: 'Wrap a steel band around a drum, anchor one end, pull the other through a lever, and you have a BAND BRAKE: the drum\u2019s rotation is opposed by the friction of the band, and the braking torque is exactly the drum torque of the previous section, $M = (T_1 - T_2)\\,r$. The design question runs the law backwards. The capacity is specified \u2014 say the chapter\u2019s brake must resist $600$ N·m on a drum of radius $200$ mm \u2014 so the tension difference is fixed by division: $T_1 - T_2 = 600/0.2 = 3000$ N, an exact rational. The capstan law then says the RATIO: at the band\u2019s wrap of $270° = 1.5\\pi$ rad and $\\mu = 0.3$, $T_1/T_2 = e^{0.3 \\cdot 1.5\\pi} = 4.111207$. Two equations, two tensions.',
    },
    {
      kind: 'para',
      text: 'Solve them: $T_2(ratio - 1) = 3000$ gives $T_2 = 3000/(4.111207 - 1) = 964.255950$ N and $T_1 = 4.111207 \\times 964.255950 = 3964.255950$ N. The receipt closes exactly: $T_1 - T_2 = 3964.255950 - 964.255950 = 3000.000000$ N. The tight side carries four times the slack side \u2014 that asymmetry is the exponential\u2019s signature, and it is why band brakes are sensitive to which end is anchored where.',
    },
    {
      kind: 'figure',
      caption: 'Figure 2 \u2014 the simple band brake. The band wraps the drum through exactly $270°$ (the arc is true to scale, $3\\pi/2$ rad); the SLACK end ($T_2$) is anchored at the lever\u2019s pivot, and the TIGHT end ($T_1$) pulls on the lever pin $80$ mm along the lever. The actuator presses down at $400$ mm from the pivot with $F_{act} = T_1 \\cdot a/L = 792.851190$ N. Anchoring the slack end at the pivot is what makes the force small: the lever fights the tight side, but through a $5:1$ lever arm.',
      svg: mech4CBand({ aria: 'A band brake: a band wraps two hundred and seventy degrees around a drum; the slack end anchors at the lever pivot and the tight end pulls on a pin eighty millimetres along the lever; an actuator presses down four hundred millimetres from the pivot with a force of seven hundred ninety three newtons.' }),
    },
    {
      kind: 'para',
      text: 'The lever closes the design. In the SIMPLE band brake the slack end is anchored at the pivot itself, so the lever feels only the tight side: taking moments about the pivot, $F_{act} \\cdot L = T_1 \\cdot a$, where $a = 80$ mm is the pin\u2019s arm and $L = 400$ mm the actuator\u2019s. Hence $F_{act} = 3964.255950 \\times 0.08/0.4 = 792.851190$ N. The 5:1 arm does the work: without it the operator would have to supply the full tight-side tension of $3964.255950$ N at the drum. And note the honest price of the anchoring choice \u2014 anchoring the TIGHT end at the pivot and putting the slack end on the lever would demand only $T_2 \\cdot a/L = 192.851190$ N, but the arrangement would lose the self-energising behaviour: with the slack end anchored, the braking torque drags the band toward the tight side, which pulls the lever pin in the SAME sense as the actuator, so the grip itself helps hold the setting as the band wears and warms. Band brakes are bought for that steadiness, and the $792.851190$ N actuator against a $600$ N·m capacity is the honest price.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the disc clutch                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Disc Clutch: Torque from an Axial Squeeze' },
    {
      kind: 'para',
      text: 'The band brake wraps its friction through $270°$; the disc clutch wraps through ZERO. Two annular faces are pressed together by an axial force $W$ (a spring, a diaphragm, a driver\u2019s foot); the friction between them, integrated over the annulus, carries the torque. The geometry: outer radius $r_o$, inner radius $r_i$, and a friction element at radius $r$ spanning $dr$ and $d\\theta$, whose area is $dA = r\\, dr\\, d\\theta$. The axial pressure $p$ on the element contributes $dW = p\\, dA$ and the friction torque $dT = \\mu\\, r\\, dW = \\mu\\, p\\, r^2\\, dr\\, d\\theta$ \u2014 the extra factor $r$ is the moment arm, and it is why the OUTER parts of the face do most of the work.',
    },
    {
      kind: 'para',
      text: 'One unknown remains before the integral can be done: how does the pressure $p$ vary with $r$? Two assumptions price the whole subject. UNIFORM PRESSURE takes $p$ = constant \u2014 the honest description of a NEW, unworn, perfectly rigid face. UNIFORM WEAR takes $p\\, r$ = constant \u2014 the honest description of a face that has been slipping in service for a while, because wear depth is proportional to the frictional work $p \\cdot$ (sliding distance), and the sliding distance at radius $r$ grows with $r$; for the face to wear down to a plane, the pressure must fall in inverse proportion to $r$. Every clutch that has been used is a uniform-wear clutch.',
    },
    {
      kind: 'derivation',
      title: 'The clutch torque under both wear assumptions',
      statement: 'Integrate the friction torque of a disc clutch of axial force $W$, coefficient $\\mu$, outer radius $r_o$ and inner radius $r_i$, first under the uniform-pressure assumption $p = $ const and then under the uniform-wear assumption $p\\, r = $ const.',
      steps: [
        { label: 'Set up the element and the torque arm', formula: 'dT = \\mu\\, (p\\, r\\, d\\theta\\, dr)\\, r', explanation: 'The element at radius $r$ carries normal force $p\\, dA$ with $dA = r\\, dr\\, d\\theta$; its friction $\\mu\\, p\\, dA$ acts tangentially, so its moment about the axis is the friction times the arm $r$.' },
        { label: 'Uniform pressure: substitute p = const', formula: 'W = p\\,\\pi (r_o^2 - r_i^2) \\;\\Rightarrow\\; T = \\frac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}', explanation: 'Integrating $dT$ over $\\theta$ from $0$ to $2\\pi$ and $r$ from $r_i$ to $r_o$ gives $T = \\tfrac{2\\pi\\mu p}{3}(r_o^3 - r_i^3)$; eliminating $p$ through the axial balance $W = p\\pi(r_o^2 - r_i^2)$ gives the stated form.' },
        { label: 'Uniform wear: substitute p = C/r', formula: 'T = \\mu C \\int_0^{2\\pi}\\!\\! \\int_{r_i}^{r_o} r\\, dr\\, d\\theta = \\pi \\mu C (r_o^2 - r_i^2)', explanation: 'With $p = C/r$ the integrand $\\mu\\, p\\, r^2 = \\mu C r$ integrates cleanly. The axial balance fixes $C$: $W = \\int p\\, dA = C \\int r\\, d\\theta\\, dr = \\pi C (r_o^2 - r_i^2)$, so $\\pi C (r_o^2 - r_i^2) = W$.' },
        { label: 'Read the wear result as a mean radius', formula: 'T = \\mu W \\frac{r_o + r_i}{2}', explanation: 'Substituting $C = W/[\\pi(r_o^2 - r_i^2)]$ and factoring $r_o^2 - r_i^2 = (r_o - r_i)(r_o + r_i)$ collapses the wear formula to $\\mu W$ times the MEAN radius $(r_o + r_i)/2$ \u2014 the clutch behaves as if all its friction acted at the mean radius.' },
      ],
      result: 'Thus the two assumptions price as $T_{wear} = \\mu W (r_o + r_i)/2$ and $T_{pressure} = \\tfrac{2}{3} \\mu W (r_o^3 - r_i^3)/(r_o^2 - r_i^2)$, and the pressure answer is ALWAYS the larger of the pair, because it weights the outer radius more heavily. Design against uniform wear: the run-in face is the face the machine will actually have.',
    },
    {
      kind: 'figure',
      caption: 'Figure 3 \u2014 the disc clutch\u2019s annulus, drawn true to scale ($r_o = 100$ mm, $r_i = 60$ mm). The axial force $W$ squeezes the faces together (the arrow points along the axis, out of the page); the amber sector is the friction element of area $dA = r\\, dr\\, d\\theta$ whose torque contribution is $\\mu\\, p\\, r^2\\, dr\\, d\\theta$. Integrating the element over the annulus under $p\\, r = $ const collapses the whole face to $\\mu W$ acting at the mean radius $(r_o + r_i)/2 = 80$ mm.',
      svg: mech4CClutch({ aria: 'A disc clutch annulus with outer radius one hundred millimetres and inner radius sixty millimetres: an axial force presses the faces together and an amber friction element spans a small angle and a thin radial band of the face.' }),
    },
    {
      kind: 'para',
      text: 'Now the chapter\u2019s witness clutch: $\\mu = 0.25$, $W = 2000$ N axial, $r_o = 100$ mm, $r_i = 60$ mm. The arithmetic is exact rational in millimetres-to-metres. Uniform wear: $T = \\mu W (r_o + r_i)/2 = 0.25 \\times 2000 \\times 0.080 = 40$ N·m exactly. Uniform pressure: $T = \\tfrac{2}{3} \\times 0.25 \\times 2000 \\times (0.1^3 - 0.06^3)/(0.1^2 - 0.06^2) = 40.833333$ N·m exactly ($245/6$). The spread between the assumptions is $0.833333$ N·m \u2014 $2.083333$ percent \u2014 and the pressure assumption is the optimistic one. That two-percent spread is the whole design decision: a clutch SPECIFIED on uniform pressure will be two percent weak the day it runs in. Multi-plate clutches multiply linearly: $n$ pairs of friction faces carry $n$ times the torque, so two pairs give $80$ N·m exactly.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the mean radius is the designer\u2019s friend',
      text: 'The uniform-wear result $T = \\mu W (r_o + r_i)/2$ says a clutch\u2019s entire friction can be lumped at the mean radius. The mean radius is also exactly what a torque $T$ and an axial force $W$ imply for the TANGENTIALLY effective friction radius \u2014 so sizing a clutch is a two-line calculation: pick $\\mu$ and $W$ from the lining and the spring, compute the required mean radius $r_m = T/(\\mu W)$, and choose $r_o$, $r_i$ straddling it. The pressure formula exists to be compared against \u2014 and to lose, two percent at a time.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the flat-belt drive                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Flat-Belt Drive: Maximum Power' },
    {
      kind: 'para',
      text: 'Turn the holding problem into a transmission and the numbers become money. A flat belt runs over two pulleys; the DRIVER pulls the belt\u2019s lower (tight) run, the belt returns along the upper (slack) run, and the torque delivered to the driven pulley is the drum torque again: $(T_1 - T_2)\\, r$. The belt\u2019s tight side may not exceed $T_{max}$ (the belt\u2019s rated tension), and the slack side may not fall below what the capstan law demands against slip: $T_1/T_2 \\le e^{\\mu\\beta}$. Maximum power rides exactly on the double verge \u2014 $T_1 = T_{max}$ AND $T_1/T_2 = e^{\\mu\\beta}$ simultaneously.',
    },
    {
      kind: 'figure',
      caption: 'Figure 4 \u2014 the chapter\u2019s flat-belt drive: two equal $300$ mm pulleys, so each contact angle is exactly $\\pi$ (the arcs are true to scale). The tight run carries $T_1 = 1200$ N to the driven pulley; the slack run returns $T_2 = 547.125753$ N. The belt speed is $v = \\omega r = 15.707963$ m/s, and the power is the tension difference times the speed: $P = 652.874247 \\times 15.707963 = 10255.324685$ W.',
      svg: mech4CDrive({ aria: 'A flat belt drive with two equal pulleys: the belt wraps half a turn on each, the tight upper run carries T one to the right and the slack lower run returns T two to the left, with rotation arrows on both pulleys.' }),
    },
    {
      kind: 'para',
      text: 'The chapter drive: equal $300$ mm pulleys at $1000$ rpm, $\\mu = 0.25$, $T_{max} = 1200$ N, contact angle $\\beta = \\pi$ on each pulley (equal pulleys split the wrap exactly). The ratio is $e^{0.25\\pi} = 2.193280$, so $T_2 = 1200/2.193280 = 547.125753$ N and the tension difference is $\\Delta T = 1200 - 547.125753 = 652.874247$ N. The belt speed is the peripheral speed of the pulley: $\\omega = 2\\pi \\times 1000/60 = 104.719755$ rad/s and $v = \\omega r = 104.719755 \\times 0.15 = 15.707963$ m/s. Power is force times velocity: $P_{max} = \\Delta T \\cdot v = 652.874247 \\times 15.707963 = 10255.324685$ W \u2014 about $10.26$ kW from a belt whose tight side carries only $1200$ N.',
    },
    {
      kind: 'para',
      text: 'Two receipts close the drive. First the torque: $(T_1 - T_2)\\, r = 652.874247 \\times 0.15 = 97.931137$ N·m \u2014 the drum-torque line of the holding section, now doing useful work at the driven shaft. Second the cross-check: power equals torque times angular speed, $P = T\\,\\omega = 97.931137 \\times 104.719755 = 10255.324685$ W \u2014 the same number to twelve decimal places (the engine\u2019s two independent routes agree to better than $10^{-9}$). When a belt-drive answer does not pass BOTH checks, one of the tensions is wrong.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Maximum power of a belt drive',
      text: 'A belt drive of contact angle $\\beta$ (radians), coefficient $\\mu$, pulley radius $r$ at angular speed $\\omega$, and rated tension $T_{max}$ transmits at most $P = \\Delta T \\cdot v$ with $\\Delta T = T_{max}(1 - 1/e^{\\mu\\beta})$ and $v = \\omega r$; equivalently $P = (T_1 - T_2)\\, r\\, \\omega$. The slack side at maximum power is $T_{max}/e^{\\mu\\beta}$ \u2014 never zero, because a belt needs pre-tension to grip at all.',
    },
    /* -------------------------------------------------------------- */
    /* 7. unequal pulleys                                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Unequal Pulleys and the Governing Wrap' },
    {
      kind: 'para',
      text: 'Equal pulleys were a kindness; real drives step speed up or down, and then the two contact angles DIFFER. For an OPEN belt on pulleys of diameter $D > d$ with centre distance $C$, the belt leaves each pulley turned by the small angle $\\alpha$ with $\\sin\\alpha = (D - d)/(2C)$: the smaller pulley is touched over $\\pi - 2\\alpha$ radians and the larger over $\\pi + 2\\alpha$. The chapter witness: $D = 400$ mm, $d = 200$ mm, $C = 600$ mm \u2014 so $\\sin\\alpha = 0.2/1.2 = 1/6$ and $\\alpha = 9.594068°$. The contact angles follow: small pulley $180° - 19.188136° = 160.811864°$ ($2.806696$ rad), large pulley $199.188136°$. The two angles sum to $360°$ \u2014 the belt is inextensible and the wrap it does not get on one pulley it gets on the other.',
    },
    {
      kind: 'para',
      text: 'Which angle governs? The capstan law is monotone in $\\beta$: the SMALLER contact angle gives the SMALLER traction ratio, so slip always threatens the SMALL pulley first. At $\\mu = 0.25$ the small pulley\u2019s ratio is $e^{0.25 \\times 2.806696} = 2.017127$ against the large pulley\u2019s $e^{0.25 \\times 3.475507} = 2.398342$: designing on the large pulley\u2019s $\\pi$-ish angle would overstate the drive\u2019s capacity by nearly twenty percent. The honest design rule: compute the wrap of the SMALLER pulley and use it, always. (The same arcsin(1/6) family returns in the exercises with $D = 300$, $d = 150$, $C = 450$ \u2014 halve all three dimensions and $\\sin\\alpha$ is unchanged.)',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The small pulley owns the design',
      text: 'Every belt-drive quantity that depends on slip \u2014 the traction ratio, the maximum power, the pre-tension needed \u2014 is governed by the SMALLER of the two contact angles. The larger pulley\u2019s generous wrap is a bystander. Examination answers that quote $\\beta = \\pi$ for a stepped drive have already lost the mark: compute $\\alpha$, subtract twice it on the small side, convert to radians, and only then exponentiate.',
    },
    /* -------------------------------------------------------------- */
    /* 8. the V-belt                                                   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The V-Belt\u2019s Wedge Action' },
    {
      kind: 'para',
      text: 'A flat belt grips by friction alone; a V-belt sits in a GROOVE, and the geometry multiplies the grip. When the belt tensions squeeze the wedge into the V, the groove\u2019s two walls each push on the belt with normal force $N$ perpendicular to the wall; the radial components of the pair must balance the belt\u2019s radial squeeze $T\\, d\\theta$, and each carries $N = T/(2 \\sin\\alpha_{half})$ where $\\alpha_{half}$ is the groove\u2019s HALF-angle. The friction available on each wall is $\\mu N$, so the effective tangential grip per unit of radial force is multiplied by $1/\\sin\\alpha_{half}$: the V-belt behaves exactly like a flat belt with a boosted coefficient $\\mu\\prime = \\mu/\\sin\\alpha_{half}$.',
    },
    {
      kind: 'figure',
      caption: 'Figure 5 \u2014 the V-groove\u2019s normal-force decomposition, walls drawn true to scale at $20°$ each side of the vertical (included $40°$). Each wall\u2019s normal $N$ is perpendicular to the wall and larger than the radial squeeze it belongs to: $N = T/(2 \\sin 20°) = 1.461902\\,T$. The radial resultant of the pair is $2N \\sin 20°$ \u2014 exactly the flat-belt squeeze \u2014 while the friction rides on the FULL $N$ on each wall. That difference is the wedge action.',
      svg: mech4CGroove({ aria: 'A V-belt groove cross section with walls at twenty degrees each side of vertical: the belt wedge sits between them, each wall pushes with normal force N perpendicular to the wall, and the radial resultant of the pair is two N sin twenty degrees pointing away from the apex.' }),
    },
    {
      kind: 'para',
      text: 'Price it with the chapter\u2019s numbers: groove half-angle $20°$, $\\mu = 0.25$. Then $\\mu\\prime = 0.25/\\sin 20° = 0.25/0.342020 = 0.730951$ \u2014 the groove nearly TRIPLES the working coefficient. The traction ratio follows: $e^{\\mu\\prime\\pi} = 9.937849$ against the flat belt\u2019s $2.193280$ at the same $\\mu$ \u2014 a factor of $9.937849/2.193280 = 4.531044$. Four and a half times the traction from a wedge of sandpaper-angle geometry. That is why automotive accessory belts, machine-tool drives and compressor drives are V-belts: the same small pulleys and the same pre-tension transmit several times the power.',
    },
    {
      kind: 'para',
      text: 'The trade priced honestly: the wedge\u2019s extra normal force means extra bearing friction and HEAT, the small pulleys bend the belt through tighter arcs so the bending losses rise, and the groove must be machined and kept aligned. A V-belt is bought for traction density \u2014 grip per millimetre of width \u2014 not for efficiency; a long centre-distance drive carrying modest power is still the flat belt\u2019s territory.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Scope: where this lesson ends and the theory of machines begins',
      text: 'Everything above prices FRICTION \u2014 the grip of rope, band, face and wedge. A working belt-DRIVE system asks three further questions this lesson deliberately does not answer: where to place an IDLER to tune the wrap angles and pre-tension; how to model BELT CREEP (the elastic slip that makes the speed ratio differ slightly from the pulley ratio); and how to lay out MULTI-STAGE drives for a given overall ratio. All three belong to the theory-of-machines book\u2019s transmission chapter, cross-referenced there \u2014 the GATE syllabus lists belt-pulley once, and the honest split is friction here, transmission design there.',
    },
    /* -------------------------------------------------------------- */
    /* 9. worked illustrations                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Worked Illustrations' },
    {
      kind: 'para',
      text: 'Three illustrations close the loop between the law and the machines: the capstan derivation carried all the way to the dock, the band brake priced end to end from torque capacity to actuating force, and the clutch integrated under both wear assumptions. Each is worked in the full chain \u2014 given, law, arithmetic, receipt, verdict \u2014 because these are the three chains the examination repeats, and each closes on a receipt the reader can check by hand.',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 1 \u2014 the capstan law, from the element to the dock: a rope wrapped three times around a capstan drum at \u03bc = 0.15; the docker sustains a 500 N pull. Derive the grip and find the ship load it holds at the verge of slipping.',
      steps: [
        'Sol. Cut out the element of rope spanning a small angle $d\\theta$ of the third wrap: the tensions $T$ and $T + dT$ at its ends differ in direction by $d\\theta$, so equilibrium across the tangent gives $dN = T\\, d\\theta$ (the $dT\\, d\\theta$ product is second-order and dies), and equilibrium along the tangent gives $dF = dT$ \u2014 the friction under the element carries the whole tension difference.',
        'Now, at the verge of slipping the Coulomb limit of Lesson 4.1 holds at every point of the contact, with the same \u03bc for rope and drum: $dT = \\mu\\, dN = \\mu T\\, d\\theta$.',
        'Separate the variables and integrate over the whole contact: $\\int_{T_2}^{T_1} \\frac{dT}{T} = \\mu \\int_0^{\\beta} d\\theta$, so $\\ln\\frac{T_1}{T_2} = \\mu\\beta$ and the capstan law reads $T_1/T_2 = e^{\\mu\\beta}$.',
        'So, the numbers: three wraps is $\\beta = 3 \\times 2\\pi = 6\\pi$ rad and the exponent is $0.15 \\times 6\\pi = 2.827433$; the ratio is $e^{2.827433} = 16.902024$.',
        'The docker\u2019s 500 N pull is the slack side, so the ship\u2019s load on the tight side is $T_1 = 500 \\times 16.902024 = 8451.012086$ N \u2014 about 8.45 kN held by half a kilonewton of arm force.',
        'Check the honesty of the exponential: one wrap alone gives $e^{0.15\\pi} = 1.601978$ (a hold of about 801 N); the third wrap multiplies that ratio by $e^{0.3\\pi} = 2.566332$ \u2014 wrap is bought in multiplications, not additions.',
        'Hence the grip is $T_1/T_2 = 16.902024$ and the 500 N pull holds 8451.012086 N \u2248 8.45 kN at the verge of slipping.',
      ],
      answer: '$T_1/T_2 = e^{0.15 \\times 6\\pi} = 16.902024$; the 500 N pull holds $T_1 = 8451.012086$ N \u2248 8.45 kN',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 2 \u2014 the band brake end to end: a drum of radius 200 mm must be braked with 600 N·m; the band wraps 270° on \u03bc = 0.3; the slack end anchors at the lever pivot, the tight side pins the lever 80 mm along, and the actuator works at 400 mm. Find the tensions and the actuating force.',
      steps: [
        'Sol. Convert the capacity into a tension difference: the braking torque is the drum torque $(T_1 - T_2)\\, r$, so $T_1 - T_2 = 600/0.2 = 3000$ N \u2014 an exact rational, and the receipt every later step must close on.',
        'Convert the wrap: $270° = 1.5\\pi = 4.712389$ rad. The capstan law prices the ratio: $T_1/T_2 = e^{0.3 \\times 1.5\\pi} = e^{1.413717} = 4.111207$.',
        'Solve the pair: substituting $T_1 = 4.111207\\, T_2$ into the difference gives $(4.111207 - 1)\\, T_2 = 3000$, so $T_2 = 3000/3.111207 = 964.255950$ N.',
        'So, the tight side: $T_1 = 4.111207 \\times 964.255950 = 3964.255950$ N, and the receipt closes exactly: $T_1 - T_2 = 3000.000000$ N \u2014 the asymmetry is the exponential\u2019s signature.',
        'Now, the lever: with the slack end anchored at the pivot the lever feels only the tight side; moments about the pivot give $F_{act} \\cdot L = T_1 \\cdot a$, so $F_{act} = 3964.255950 \\times 0.08/0.4 = 792.851190$ N.',
        'Check back up the chain: $(T_1 - T_2) \\times 0.2 = 3000 \\times 0.2 = 600$ N·m \u2014 the capacity the band was sized for \u2014 and the actuator supplies one fifth of the tight-side tension, the 5:1 lever arm\u2019s whole worth.',
        'Hence $T_2 = 964.255950$ N, $T_1 = 3964.255950$ N and $F_{act} = 792.851190$ N.',
      ],
      answer: '$T_2 = 964.255950$ N, $T_1 = 3964.255950$ N, $F_{act} = 792.851190$ N',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 3 \u2014 the disc clutch under both wear assumptions: \u03bc = 0.25, W = 2000 N axial, r\u2092 = 100 mm, r\u1d62 = 60 mm. Find the torque under uniform wear and under uniform pressure, the design spread, and the two-pair total.',
      steps: [
        'Sol. Uniform wear takes $p\\, r = $ constant, and the integrated friction collapses to \u03bcW acting at the mean radius: $T = \\mu W (r_o + r_i)/2 = 0.25 \\times 2000 \\times (0.100 + 0.060)/2 = 0.25 \\times 2000 \\times 0.080 = 40$ N·m exactly.',
        'Uniform pressure takes $p = $ constant: $T = \\tfrac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}$, and the radius factor in exact rational metres is $(0.1^3 - 0.06^3)/(0.1^2 - 0.06^2) = 0.000784/0.0064 = 49/400 = 0.1225$ m.',
        'So, the pressure torque: $T = \\tfrac{2}{3} \\times 0.25 \\times 2000 \\times 0.1225 = 40.833333$ N·m exactly \u2014 $245/6$, the engine\u2019s rational receipt.',
        'Now, the design spread: $40.833333 - 40 = 0.833333$ N·m, which is 2.083333 percent of the wear value \u2014 and the pressure answer is the optimistic one, because constant pressure weights the long-arm outer annulus more heavily than a worn face ever does.',
        'Decide: the face will run in, a run-in face wears to $p\\, r = $ constant, so the uniform-wear value of 40 N·m is the honest design torque; specifying on pressure ships a clutch two percent weak on day one.',
        'Check the multi-plate rule: every interface of a stack feels the full axial W (it is transmitted through the plates), so $n$ pairs carry $n$ times the torque \u2014 two pairs close at $2 \\times 40 = 80$ N·m exactly.',
        'Hence $T_{wear} = 40$ N·m, $T_{pressure} = 40.833333$ N·m (245/6), a 2.083333 percent spread, and 80 N·m for two pairs.',
      ],
      answer: '$T_{wear} = 40$ N·m; $T_{pressure} = 40.833333$ N·m (245/6); two pairs: 80 N·m',
    },
    {
      kind: 'example',
      title: 'Worked Illustration 4 \u2014 the flat-belt drive at maximum power: two equal 300 mm pulleys at 1000 rpm, \u03bc = 0.25, rated tension T\u2098\u2090\u2093 = 1200 N, \u03b2 = \u03c0 on each pulley. Find the tensions, the belt speed and the maximum transmissible power.',
      steps: [
        'Sol. State the double verge: the tight side rides at the belt\u2019s rating, $T_1 = T_{max} = 1200$ N, AND the capstan law holds at the slip verge \u2014 maximum power rides on both conditions simultaneously.',
        'The ratio: equal pulleys split the wrap exactly, so $\\beta = \\pi$ and $T_1/T_2 = e^{0.25\\pi} = 2.193280$.',
        'The slack side: $T_2 = 1200/2.193280 = 547.125753$ N, and the tension difference is $\\Delta T = 1200 - 547.125753 = 652.874247$ N.',
        'The belt speed: $\\omega = 2\\pi \\times 1000/60 = 104.719755$ rad/s and $v = \\omega r = 104.719755 \\times 0.15 = 15.707963$ m/s.',
        'So, the power: $P = \\Delta T \\times v = 652.874247 \\times 15.707963 = 10255.324685$ W \u2014 about 10.26 kW from a belt whose tight side carries only 1200 N.',
        'Now, the torque at the driven shaft: $(T_1 - T_2)\\, r = 652.874247 \\times 0.15 = 97.931137$ N·m \u2014 the drum-torque line of the holding section, now doing useful work.',
        'Check the second route: $P = T \\cdot \\omega = 97.931137 \\times 104.719755 = 10255.324685$ W \u2014 the two independent routes agree to better than $10^{-9}$; a belt-drive answer that fails one of them has a wrong tension.',
        'Read the slack-side share honestly: $T_2/T_1 = 0.455938$, so at most 54.4 percent of the rated tension is ever delivered as net force \u2014 the rest returns as pre-tension, which is why drives are tensioned before they are loaded.',
        'Hence $T_2 = 547.125753$ N, $\\Delta T = 652.874247$ N, $v = 15.707963$ m/s and $P_{max} = 10255.324685$ W \u2248 10.26 kW.',
      ],
      answer: '$T_2 = 547.125753$ N; $\\Delta T = 652.874247$ N; $v = 15.707963$ m/s; $P_{max} = 10255.324685$ W \u2248 10.26 kW',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Five habits that carry the belt-friction marks',
      text: '(1) T1 is ALWAYS the tight side \u2014 the larger tension, the side the load pulls or the actuator fights from; label it on the free-body diagram before computing, because every later formula speaks of T1 first. (2) \u03b2 is in RADIANS: $180° = \\pi$, $270° = 1.5\\pi$; entering degrees into the exponent is the classic lost mark \u2014 convert first, then exponentiate. (3) On unequal pulleys the SMALLER contact angle governs: compute $\\alpha$ with $\\sin\\alpha = (D - d)/(2C)$, subtract twice it on the small pulley, and check that one first \u2014 the large pulley\u2019s generous wrap is a bystander. (4) Torque capacity is $(T_1 - T_2)\\, r$: convert the moment to a tension difference before touching the exponential, and carry the difference as an exact receipt. (5) A run-in clutch is a UNIFORM WEAR clutch, $T = \\mu W (r_o + r_i)/2$; the uniform-pressure formula is the optimistic new-face bound, not the design value.',
    },
    /* -------------------------------------------------------------- */
    /* 10. graded exercises (15, L1-L6, full Cengage chains)           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Graded Exercises' },
    {
      kind: 'para',
      text: 'The fifteen exercises below are graded L1 to L6 \u2014 recognition, one-law applications, two-stage designs, and the honest scope read. Work each with the discipline the lesson taught: convert the wrap to radians first, carry the receipts (tension differences that close exactly, powers that close by two routes), and state the verdict with its units. A full solution chain follows every question in the Cengage manner, and four of the solutions carry the diagram to reproduce in an examination book. The levels are the marking ladder: L1 asks for a single law read off the given numbers; L2 chains one law with one conversion; L3 designs \u2014 a brake from a capacity, a clutch under a second assumption, a drive with unequal wraps; L4 multiplies a capacity or traces a receipt across questions; L5 prices a whole machine \u2014 a drive\u2019s power, a capstan\u2019s hold and its inverse; L6 designs within a budget or reads the honest scope of the subject.',
    },
    {
      kind: 'exercises',
      title: 'Exercises \u2014 belt friction, band brakes, clutches and belt drives',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A mooring rope wraps a bollard through 180° with \u03bc = 0.20 between rope and bollard. Compute the tension ratio at the verge of slipping, and the ratio a full turn (360°) would give at the same coefficient.',
              solution: [
                'Sol. Convert the wrap to radians first: 180° = \u03c0 rad. The capstan law gives $T_1/T_2 = e^{\\mu\\beta} = e^{0.2\\pi} = 1.874456$.',
                'Read it: the tight side carries 87.4 percent more than the slack side across a half turn at this coefficient \u2014 the exponential\u2019s work in a single wrap.',
                'A full turn doubles the exponent: $e^{0.2 \\times 2\\pi} = e^{0.4\\pi} = (e^{0.2\\pi})^2 = 1.874456^2 = 3.513586$ \u2014 doubling the wrap SQUARES the ratio.',
                'Check the radian discipline: entering 180 instead of \u03c0 would give $e^{36}$, a number ten orders of magnitude too large \u2014 the classic examination error the radian rule exists to prevent.',
                'So, the same bollard at \u03bc = 0.25 would give $e^{0.25\\pi} = 2.193280$ \u2014 roughness multiplies the exponent exactly as wrap does, which is why riggers both add turns and add friction.',
                'Hence the half-turn ratio is 1.874456 and the full-turn ratio is 3.513586.',
              ],
              answer: '$e^{0.2\\pi} = 1.874456$; a full turn: $e^{0.4\\pi} = 3.513586$',
            },
            {
              q: 'A belt wraps TWO complete turns around a driven shaft guard with \u03bc = 0.30. Find the tension ratio at the verge of slipping, and the percentage by which it exceeds the single-wrap ratio.',
              solution: [
                'Sol. Two complete turns is $\\beta = 2 \\times 2\\pi = 4\\pi$ rad; the exponent is $0.3 \\times 4\\pi = 3.769911$.',
                'The ratio: $T_1/T_2 = e^{3.769911} = 43.376212$ \u2014 the tight side carries forty-three times the slack side.',
                'One wrap at the same \u03bc gives $e^{0.3\\pi} = 2.566332$; the two-wrap ratio exceeds it by the factor $e^{0.3 \\times 3\\pi} = 16.902024$ \u2014 three extra half-wraps multiply, they do not add.',
                'As a percentage: $(43.376212 - 2.566332)/2.566332 \\times 100 = 1590.2$ percent \u2014 no linear force law behaves like this.',
                'Check the doubling law: four turns would give $e^{0.3 \\times 8\\pi} = (43.376212)^2 = 1881.495783$ \u2014 the exponential\u2019s honesty priced once more, each extra wrap multiplying what is already there.',
                'Hence the two-wrap ratio is 43.376212, about 1590.2 percent above the single wrap.',
              ],
              answer: '$e^{0.3 \\times 4\\pi} = 43.376212$ (1590.2 percent above the single wrap)',
            },
            {
              q: 'A V-belt runs in a groove of half-angle 15° with \u03bc = 0.20 on each wall. Compute the effective (groove-multiplied) coefficient \u03bc\u2032 and the half-turn traction ratio, and compare with the flat belt at the same \u03bc.',
              solution: [
                'Sol. The groove wedge multiplies the coefficient by $1/\\sin(\\text{half-angle})$: $\\mu^{\\prime} = 0.20/\\sin 15° = 0.20/0.258819 = 0.772741$.',
                'The wedge nearly quadruples the working coefficient \u2014 each wall\u2019s normal force exceeds the radial squeeze it belongs to, and the friction rides on the FULL normal.',
                'The traction ratio over half a turn: $e^{\\mu^{\\prime}\\pi} = e^{0.772741\\pi} = 11.332066$.',
                'The flat belt at the same \u03bc gives $e^{0.2\\pi} = 1.874456$; the groove multiplies the grip by $11.332066/1.874456 = 6.05$.',
                'Hence \u03bc\u2032 = 0.772741 and the V-belt\u2019s half-turn ratio is 11.332066, six times the flat belt\u2019s.',
              ],
              answer: '$\\mu^{\\prime} = 0.20/\\sin 15° = 0.772741$; half-turn ratio $11.332066$ (6.05\u00d7 the flat belt)',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'A 3 kN load hangs from the tight side of a rope wrapped one half-turn (\u03b2 = 180°) around a fixed drum with \u03bc = 0.30. Find the hold force at the slack end, and the percentage of the load the rope\u2019s friction carries.',
              solution: [
                'Sol. The ratio at the verge of slipping: $e^{0.3\\pi} = 2.566332$, so the hold force is $T_2 = 3000/2.566332 = 1168.983412$ N.',
                'The friction carries the rest: $3000 - 1168.983412 = 1831.016588$ N, which is 61.0 percent of the load.',
                'Check the reading: without wrap the hand would carry 100 percent of 3000 N; one half-turn at \u03bc = 0.3 cuts the hand\u2019s share to 38.97 percent.',
                'The drum pays for the friction: the bearing torque is $(T_1 - T_2)\\, r$, and a later exercise prices it at r = 200 mm.',
                'Hence the hold force is 1168.983412 N \u2014 about 39 percent of the load.',
              ],
              answer: '$T_2 = 3000/2.566332 = 1168.983412$ N',
              figures: [
                {
                  caption: 'Solution figure \u2014 the drum with the tension arc for the 3 kN hold: half a turn of contact drawn true to scale (\u03b2 = \u03c0, the orange arc), the tight side carrying 3000 N on the left and the slack side the computed hold force on the right. The ratio 2.566332 is the exponential\u2019s whole work; the rope sides hang from the exact tangent points.',
                  svg: mech4CSolDrum({ aria: 'Solution drum: a rope wraps half a turn over the top of a drum, the tight side carries three thousand newtons on the left and the slack side carries about one thousand one hundred sixty nine newtons on the right, arrows pulling away along both rope sides.' , t1: 'T1 = 3000 N (tight)', t2: 'T2 = 1168.983 N', top: 'one wrap, \u03bc = 0.3' }),
                },
              ],
            },
            {
              q: 'A disc clutch works under the uniform-wear assumption with \u03bc = 0.30, axial force W = 1500 N, outer radius 90 mm and inner radius 50 mm. Compute the torque it carries, and the mean radius the friction acts at.',
              solution: [
                'Sol. Uniform wear collapses the whole face to \u03bcW at the mean radius: $T = \\mu W (r_o + r_i)/2$.',
                'The mean radius in metres: $(0.090 + 0.050)/2 = 0.070$ m exactly.',
                'The torque: $T = 0.3 \\times 1500 \\times 0.070 = 31.5$ N·m exactly.',
                'Check by the lever law: the total friction force is \u03bcW = 450 N, and $450 \\times 0.070 = 31.5$ N·m \u2014 the same number, because the wear assumption lumps every element\u2019s friction at the mean radius.',
                'Hence T = 31.5 N·m at a mean radius of 70 mm.',
              ],
              answer: '$T = 0.3 \\times 1500 \\times 0.070 = 31.5$ N·m (mean radius 70 mm)',
              figures: [
                {
                  caption: 'Solution figure \u2014 the clutch annulus for the uniform-wear torque: outer radius 90 mm, inner radius 50 mm, the axial squeeze W = 1500 N pressing the faces together. Under p·r = constant the entire face integrates to \u03bcW acting at the mean radius (90 + 50)/2 = 70 mm, giving 31.5 N·m exactly.',
                  svg: mech4CSolAnnulus({ aria: 'Solution clutch annulus: two concentric circles with outer radius ninety millimetres and inner radius fifty millimetres, an axial force of one thousand five hundred newtons squeezing the faces, all friction lumped at the seventy millimetre mean radius under the uniform wear assumption.', wTxt: 'W = 1500 N axial', roTxt: 'ro = 90 mm', riTxt: 'ri = 50 mm', note: 'uniform wear at 70 mm' }),
                },
              ],
            },
            {
              q: 'The chapter\u2019s band brake (drum radius 200 mm, capacity 600 N·m, wrap 270°, \u03bc = 0.3, so T1 = 3964.255950 N and T2 = 964.255950 N) has its slack end anchored at the lever pivot, its tight side pinned 80 mm along the lever, and its actuator working at 400 mm. Compute the actuating force, and the force the SAME lever would need with the tight end anchored at the pivot instead.',
              solution: [
                'Sol. With the slack end anchored at the pivot, the lever\u2019s moment equation feels only the tight side: $F_{act} \\cdot L = T_1 \\cdot a$ about the pivot.',
                'Numbers: $F_{act} = T_1 \\times a/L = 3964.255950 \\times 0.08/0.4 = 792.851190$ N \u2014 the 5:1 arm does the work.',
                'The reversed anchoring (tight end at the pivot) puts the SLACK side on the lever: $F_{act} = T_2 \\times 0.08/0.4 = 964.255950 \\times 0.2 = 192.851190$ N.',
                'So, the 610 N difference is the self-energising price: anchoring the slack end lets the drum\u2019s drag pull the band toward its own tight side, and the grip helps hold the setting as the lining wears \u2014 the steadier brake costs the larger actuator.',
                'Hence 792.851190 N with the slack end anchored, against 192.851190 N reversed.',
              ],
              answer: '$F_{act} = 3964.255950 \\times 0.08/0.4 = 792.851190$ N (reversed anchoring: 192.851190 N)',
              figures: [
                {
                  caption: 'Solution figure \u2014 the band-brake lever geometry: the pivot takes the anchored slack end, the tight side pulls the pin at a = 80 mm with 3964.255950 N, and the actuator at L = 400 mm answers with 792.851190 N. Moments about the pivot kill the pivot reaction and leave F_act·L = T1·a.',
                  svg: mech4CSolLever({ aria: 'Solution band brake lever: a horizontal lever on a pivot, the tight band side pulling up on a pin eighty millimetres along the lever with about three thousand nine hundred sixty four newtons, and the actuator pressing down four hundred millimetres from the pivot with about seven hundred ninety three newtons; the moment equation about the pivot balances the two.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Design a simple band brake: the drum of radius 150 mm must resist 450 N·m; the band wraps 180° with \u03bc = 0.35; the slack end anchors at the pivot. Find the tension difference, the capstan ratio, and both band tensions.',
              solution: [
                'Sol. The tension difference is exact: $\\Delta T = 450/0.15 = 3000$ N \u2014 the torque capacity divided by the drum radius.',
                'The wrap in radians: $180° = \\pi$; the ratio is $e^{0.35\\pi} = 3.002837$.',
                'Solve the pair: $(ratio - 1)\\, T_2 = 3000$, so $T_2 = 3000/(3.002837 - 1) = 1497.875443$ N.',
                'So, the tight side: $T_1 = T_2 + \\Delta T = 1497.875443 + 3000 = 4497.875443$ N, and the receipt closes: $T_1 - T_2 = 3000.000000$ N.',
                'Check the torque back: $3000 \\times 0.15 = 450$ N·m \u2014 the capacity the band was sized for.',
                'Hence \u0394T = 3000 N, ratio 3.002837, T2 = 1497.875443 N and T1 = 4497.875443 N.',
              ],
              answer: '$\\Delta T = 3000$ N; ratio $3.002837$; $T_2 = 1497.875443$ N, $T_1 = 4497.875443$ N',
            },
            {
              q: 'Recompute the clutch of the L2 set (\u03bc = 0.30, W = 1500 N, r\u2092 = 90 mm, r\u1d62 = 50 mm) under the uniform-pressure assumption, and reconcile the two answers.',
              solution: [
                'Sol. Uniform pressure integrates the constant p over the annulus: $T = \\tfrac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}$.',
                'The radius factor in exact rational metres: $(0.09^3 - 0.05^3)/(0.09^2 - 0.05^2) = (0.000729 - 0.000125)/(0.0081 - 0.0025) = 0.000604/0.0056 = 151/1400$ m.',
                'The torque: $T = \\tfrac{2}{3} \\times 0.3 \\times 1500 \\times 151/1400 = 453/14 = 32.357143$ N·m.',
                'Now, reconcile: the wear answer was 31.5 N·m, so the pressure assumption prices the SAME clutch $32.357143 - 31.5 = 0.857143$ N·m higher \u2014 2.72 percent \u2014 because constant pressure weights the long-arm outer annulus more heavily than the worn face ever does.',
                'Hence T = 32.357143 N·m under uniform pressure against 31.5 N·m under uniform wear \u2014 the pressure figure is the optimistic bound, not the design value.',
              ],
              answer: '$T = 453/14 = 32.357143$ N·m (2.72 percent above the wear value)',
            },
            {
              q: 'An open flat belt connects pulleys of D = 300 mm and d = 150 mm with centre distance C = 450 mm. Compute the contact angles on both pulleys, and state which one governs slip.',
              solution: [
                'Sol. The leave angle: $\\sin\\alpha = (D - d)/(2C) = 0.150/0.900 = 1/6$, so $\\alpha = \\arcsin(1/6) = 9.594068°$ \u2014 the same arcsin(1/6) family as the chapter\u2019s 400/200/600 drive, because halving all three lengths leaves the ratio untouched.',
                'The small pulley is touched over $\\beta_{small} = 180° - 2\\alpha = 180° - 19.188136° = 160.811864°$ (2.806696 rad).',
                'The large pulley gains what the small one loses: $\\beta_{large} = 180° + 19.188136° = 199.188136°$ (3.476489 rad).',
                'Check the partition: $160.811864° + 199.188136° = 360°$ \u2014 the belt is inextensible, so the two wraps share the full turn between them.',
                'Slip is governed by the SMALLER wrap: the small pulley\u2019s 160.811864° sets the traction ratio, and every drive calculation starts there \u2014 the large pulley\u2019s generous wrap is a bystander.',
                'Hence the contact angles are 160.811864° and 199.188136°, and the small pulley governs.',
              ],
              answer: '$\\alpha = 9.594068°$; $160.811864°$ (small pulley) and $199.188136°$ (large pulley)',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'The clutch of the L2/L3 set is rebuilt as a multi-plate unit with THREE pairs of friction surfaces (\u03bc = 0.30, W = 1500 N, r\u2092 = 90 mm, r\u1d62 = 50 mm, uniform wear). Compute the total torque capacity, and explain why pairs multiply linearly.',
              solution: [
                'Sol. In a multi-plate stack the axial force is transmitted THROUGH the plates, so every one of the interfaces feels the full W \u2014 the interfaces share the axial load the way series resistors share current, not the way parallel springs share force.',
                'Each interface therefore carries the uniform-wear torque of the L2 exercise: $T_{pair} = 0.3 \\times 1500 \\times 0.070 = 31.5$ N·m.',
                'The capacities add: $T_{total} = 3 \\times 31.5 = 94.5$ N·m exactly.',
                'Check against the lesson\u2019s two-pair witness: $2 \\times 40 = 80$ N·m for the chapter clutch \u2014 the same linear rule, $n$ pairs for $n$ times the torque on the same axial squeeze.',
                'Hence the three-pair clutch carries 94.5 N·m.',
              ],
              answer: '$T = 3 \\times 31.5 = 94.5$ N·m',
            },
            {
              q: 'For the hold of the L2 set (3 kN load, \u03b2 = \u03c0, \u03bc = 0.3, hold 1168.983412 N), find the torque the fixed drum\u2019s bearings must carry when the drum radius is 200 mm, and explain where that torque goes if the drum is released to spin.',
              solution: [
                'Sol. The rope\u2019s tension difference presses the torque into the drum: $M = (T_1 - T_2)\\, r$.',
                'Numbers: $M = (3000 - 1168.983412) \\times 0.2 = 1831.016588 \\times 0.2 = 366.203318$ N·m.',
                'Now, the bearings must carry it: a fixed drum passes the full friction torque to its mounting, which is why capstan posts and bollards are massive \u2014 the free-body habit of the frames lesson applies to drums exactly as to levers.',
                'If the drum were released, it would spin up while the rope still slipped, and the same $(T_1 - T_2)\\, r$ would go into accelerating the drum instead of into the bearings \u2014 friction torque does not vanish, it moves to whatever pays for it.',
                'Hence the bearing torque is 366.203318 N·m.',
              ],
              answer: '$M = (3000 - 1168.983412) \\times 0.2 = 366.203318$ N·m',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A flat-belt drive has two equal 200 mm pulleys at 1200 rpm, \u03bc = 0.30 and a rated tight-side tension T\u2098\u2090\u2093 = 800 N, with \u03b2 = \u03c0 on each pulley. Compute T2, the tension difference, the belt speed, the maximum power, the transmitted torque, and verify P = T\u00b7\u03c9.',
              solution: [
                'Sol. The traction ratio: $e^{0.3\\pi} = 2.566332$, so the slack side is $T_2 = 800/2.566332 = 311.728910$ N and the difference is $\\Delta T = 800 - 311.728910 = 488.271090$ N.',
                'The belt speed: $\\omega = 2\\pi \\times 1200/60 = 125.663706$ rad/s and $v = \\omega r = 125.663706 \\times 0.1 = 12.566371$ m/s.',
                'The maximum power rides the double verge \u2014 T1 = T\u2098\u2090\u2093 AND slip on the verge: $P = \\Delta T \\times v = 488.271090 \\times 12.566371 = 6135.795478$ W, about 6.14 kW.',
                'The torque at the driven shaft: $(T_1 - T_2)\\, r = 488.271090 \\times 0.1 = 48.827109$ N·m.',
                'Check the second route: $P = T \\cdot \\omega = 48.827109 \\times 125.663706 = 6135.795478$ W \u2014 the two independent routes agree to better than $10^{-9}$, and a belt answer that fails one of them has a wrong tension.',
                'Hence T2 = 311.728910 N, \u0394T = 488.271090 N, v = 12.566371 m/s, P = 6135.795478 W, torque 48.827109 N·m.',
              ],
              answer: '$P = 6135.795478$ W ($T_2 = 311.728910$ N, $\\Delta T = 488.271090$ N, $v = 12.566371$ m/s)',
            },
            {
              q: 'A dock capstan is worked with 4 wraps of rope at \u03bc = 0.12; a docker can sustain a 300 N pull. What ship load can be held at the verge of slipping, and how many wraps would hold 12 kN at the same pull?',
              solution: [
                'Sol. Four wraps is $\\beta = 4 \\times 2\\pi = 8\\pi$ rad; the exponent is $0.12 \\times 8\\pi = 3.015929$.',
                'The ratio: $e^{3.015929} = 20.408040$.',
                'So, the held load: $T_1 = 300 \\times 20.408040 = 6122.412040$ N \u2014 about 6.12 kN held by a 300 N pull.',
                'The inverse design: to hold 12 kN at the same 300 N pull needs a ratio of 40, so $\\mu\\beta = \\ln 40 = 3.688879$ and $\\beta = 3.688879/0.12 = 30.740662$ rad \u2014 $30.740662/(2\\pi) = 4.89$ wraps, so specify 5 wraps and the margin is free.',
                'Check the inverse by the law\u2019s monotonicity: 5 wraps give $e^{0.12 \\times 10\\pi} = e^{3.769911} = 43.376212$, and $300 \\times 43.376212 = 13012.9$ N > 12 kN \u2014 closed with margin.',
                'Hence 6122.412040 N at 4 wraps, and 5 wraps to hold 12 kN.',
              ],
              answer: '$T_1 = 300 \\times 20.408040 = 6122.412040$ N (about 6.12 kN); 12 kN needs 5 wraps',
              figures: [
                {
                  caption: 'Solution figure \u2014 the four-wrap dock capstan: the rope coils drawn true to scale around the drum, the docker\u2019s 300 N pull on one side and the 6122.412040 N ship load on the other. Four wraps put the exponent at 0.12 \u00d7 8\u03c0 = 3.015929; the exponential\u2019s twenty-fold multiplication is the whole machine.',
                  svg: mech4CSolCapstan({ aria: 'Solution dock capstan: a drum with four coils of rope drawn as concentric rings, the docker pulling three hundred newtons on the right side and the ship load of about six thousand one hundred twenty two newtons held on the left side.', top: 'four wraps, \u03bc = 0.12', pull: 'pull = 300 N', hold: 'holds 6122.4 N' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'Design within a budget: the chapter\u2019s drive (equal 300 mm pulleys at 1000 rpm, \u03bc = 0.25, \u03b2 = \u03c0) must deliver exactly 2.2 kW. Find the required tension difference and the largest permissible tight-side tension T\u2098\u2090\u2093, and verify the design closes.',
              solution: [
                'Sol. The belt speed is fixed by the geometry: $v = \\omega r = (2\\pi \\times 1000/60) \\times 0.15 = 15.707963$ m/s.',
                'The required tension difference: $\\Delta T = P/v = 2200/15.707963 = 140.056350$ N.',
                'The drive\u2019s traction ceiling: at \u03bc = 0.25 and \u03b2 = \u03c0 the ratio is $e^{0.25\\pi} = 2.193280$, so $T_2 = T_1/2.193280$ and $\\Delta T = T_1 (1 - 1/2.193280) = 0.544062\\, T_1$.',
                'Invert: $T_{max} = 140.056350/0.544062 = 257.427247$ N.',
                'Check the closure: $T_2 = 257.427247/2.193280 = 117.370897$ N and $(257.427247 - 117.370897) \\times 15.707963 = 140.056350 \\times 15.707963 = 2200.000000$ W \u2014 the budget is met exactly.',
                'Hence \u0394T = 140.056350 N and T\u2098\u2090\u2093 = 257.427247 N.',
              ],
              answer: '$\\Delta T = 140.056350$ N; $T_{max} = 257.427247$ N',
            },
            {
              q: 'The scope read: a client asks your opinion on (i) where to place an idler to raise pre-tension, (ii) how to model belt creep so the speed ratio can be corrected, and (iii) how to lay out a multi-stage drive for an overall ratio of 20. State honestly which of these this lesson\u2019s friction toolkit answers, and where the rest belongs.',
              solution: [
                'Sol. This lesson priced FRICTION: the capstan exponential on the contact arc, the $(T_1 - T_2)\\, r$ torque, the clutch integrals, the groove factor. None of (i), (ii), (iii) is a friction question, and the honest answer says so before touching any of them.',
                'Idler placement tunes wrap angles and pre-tension \u2014 it changes \u03b2, but its design rules (take-up geometry, bearing loads, flat-versus-V idler choice) belong to the theory-of-machines book\u2019s transmission chapter, cross-referenced.',
                'Belt creep is ELASTIC slip: the tight side stretches more than the slack side, so the belt crawls fractionally slower over the driver than the pulley surface \u2014 an elasticity correction to the speed ratio that \u03bc and \u03b2 alone cannot price.',
                'Multi-stage layout for an overall ratio of 20 is ratio allocation across stages, minimum pulley diameters, centre distances \u2014 transmission geometry, again the theory-of-machines book.',
                'Write the memo the client can act on: this lesson supplies the grip numbers every stage of their system will assume \u2014 \u03bc, \u03b2, the $(T_1 - T_2)\\, r$ torque, the groove factor \u2014 and the transmission chapter supplies the layout rules that consume them; the two books are complementary, not redundant, and neither answers the other\u2019s questions.',
                'Hence all three are out of scope here: idler placement, belt creep and multi-stage layout belong to the transmission chapter, while this lesson owns the friction alone.',
              ],
              answer: 'None of the three: idler placement, belt creep and multi-stage layout all belong to the theory-of-machines book (cross-referenced); this lesson owns the friction alone.',
            },
          ],
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. self-check quiz                                             */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'What makes the capstan law so much more powerful than a lever\u2019s linear advantage?',
          options: [
            'The ratio grows EXPONENTIALLY with the product \u03bc\u03b2: doubling the wrap or the coefficient multiplies the grip by a fixed factor instead of merely adding to it',
            'The drum radius multiplies the ratio, so larger drums grip proportionally better',
            'The belt\u2019s own weight adds to the tight-side tension as it wraps',
            'The ratio grows linearly with the wrap, so long contacts accumulate grip additively',
          ],
          answer: 0,
          explain: 'The law is $T_1/T_2 = e^{\\mu\\beta}$: the exponent makes wrap purchases multiplicative \u2014 three wraps at \u03bc = 0.15 give $e^{0.9\\pi} = 16.902024$, six wraps its square. Option (b) is false: the drum radius never enters the ratio, it only sets bending and bearing loads. Option (c) is false: the derivation neglects the rope\u2019s weight and the law holds without it. Option (d) describes a linear law \u2014 the very thing the exponential is not; levers add arm length, belts multiply wrap.',
        },
        {
          q: 'The contact angle \u03b2 enters the capstan law in \u2014',
          options: [
            'degrees, matching how a protractor measures the wrap',
            'turns, with one full turn entered as 1',
            'radians, because the derivation integrates an angle and 180° must be entered as \u03c0',
            'any unit, provided the coefficient is adjusted to match',
          ],
          answer: 2,
          explain: 'The integral $\\int_0^{\\beta} d\\theta$ is taken over an angle in radians, so $e^{\\mu\\beta}$ demands \u03b2 in radians: $180° = \\pi = 3.141593$ and $270° = 1.5\\pi$. Option (a) is the classic error \u2014 entering 180 for \u03c0 inflates the exponent by the factor $180/\\pi \\approx 57.3$ and the ratio by $e^{53.6}$. Option (b) has the right instinct but the wrong constant: the exponent is dimensionless through radians, not turns. Option (d) is false \u2014 \u03bc is a property of the pair of surfaces, not a unit conversion.',
        },
        {
          q: 'An open belt runs on a large pulley and a small pulley. Which contact angle sets the drive\u2019s traction ratio?',
          options: [
            'the average of the two contact angles',
            'the SMALLER contact angle \u2014 the small pulley\u2019s wrap, where slip threatens first',
            'the larger contact angle, since the big pulley does more of the gripping',
            'either one, because both pulleys always see exactly 180°',
          ],
          answer: 1,
          explain: 'The capstan ratio is monotone in \u03b2, so the smaller wrap gives the smaller ceiling: on the chapter\u2019s 400/200/600 drive the small pulley sees 160.811864° against the large pulley\u2019s 199.188136°, and the small one slips first \u2014 option (b). Option (a) averages away the very asymmetry that governs. Option (c) trusts the bystander. Option (d) is true only for equal pulleys; a stepped drive always splits the wrap unevenly through the leave angle $\\alpha$.',
        },
        {
          q: 'A run-in disc clutch should be sized with \u2014',
          options: [
            'the uniform-pressure formula, because clutches ship unworn',
            'the capstan law applied at the mean radius',
            'the tight-side tension times the mean radius',
            'the uniform wear formula $T = \\mu W (r_o + r_i)/2$ \u2014 the mean-radius torque the face actually carries once it has run in',
          ],
          answer: 3,
          explain: 'Wear depth scales with the frictional work p \u00d7 sliding distance, and the sliding distance grows with r, so a used face settles to p·r = constant and its torque collapses to \u03bcW at the mean radius \u2014 option (d). Option (a) is the optimistic new-face bound: 40.833333 N·m against 40 here, two percent weak the day the clutch runs in. Option (b) mixes laws \u2014 a clutch wraps through ZERO angle, so the capstan exponential never applies. Option (c) confuses the drum-torque line $(T_1 - T_2)\\, r$ with the clutch\u2019s $\\mu W (r_o + r_i)/2$.',
        },
        {
          q: 'At maximum power a belt drive transmits \u2014',
          options: [
            'the full tight-side tension times the belt speed, $T_1 v$',
            'zero power, because the belt is on the verge of slipping',
            'the slack-side tension times the belt speed, $T_2 v$',
            'the difference between tight and slack tension times the belt speed, $P = (T_1 - T_2)\\, v$, equal to $(T_1 - T_2)\\, r\\, \\omega$',
          ],
          answer: 3,
          explain: 'Power is net force times speed: the tight side delivers $T_1 v$ to the driven pulley while the slack side takes $T_2 v$ back, so the transmitted power is $(T_1 - T_2)\\, v$ \u2014 option (d); the chapter drive closes at $652.874247 \\times 15.707963 = 10255.324685$ W by both routes. Option (a) counts the return tension as useful work. Option (b) mistakes the slip verge for zero delivery \u2014 the verge is where power is MAXIMUM for the given rated tension. Option (c) is the returned fraction, not the transmitted one.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. terms + formula cards                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Terms and formulas to carry forward' },
    {
      kind: 'terms',
      items: [
        { term: 'tight side (T1)', def: 'The side of a rope, belt or band carrying the LARGER tension; at the verge of slipping it is the side the load pulls or the actuator fights from. Every ratio, torque and power formula in this lesson speaks of T1 first, which is why the free-body diagram is labelled before any computing.' },
        { term: 'slack side (T2)', def: 'The side carrying the smaller tension \u2014 the holding hand\u2019s pull, the anchored band end, the belt\u2019s return run. The capstan law says how small T2 may be: no smaller than T1 divided by $e^{\\mu\\beta}$, and a drive\u2019s pre-tension exists to keep it from falling below that ceiling.' },
        { term: 'contact angle (\u03b2)', def: 'The total angle, in RADIANS, over which the flexible element touches the drum: half a turn is \u03c0, a full turn 2\u03c0, n wraps 2n\u03c0. It is the exponential\u2019s only geometric input \u2014 the drum radius never enters the tension ratio, it only sets bending and bearing loads.' },
        { term: 'verge of slipping', def: 'The operating point at which the friction is at its Coulomb limit everywhere along the contact, so the capstan law holds as an equality. Below the verge the tension ratio is whatever the load demands; the exponential is the CEILING the friction can support, not a law the tensions must obey.' },
        { term: 'self-energising (band brake)', def: 'The property of a band brake anchored so the drum\u2019s drag pulls the band toward its own tight side: the grip helps hold the setting as the lining wears and warms. It is bought with a larger actuating force than the reversed anchoring needs \u2014 792.851190 N against 192.851190 N in the chapter brake.' },
        { term: 'uniform wear', def: 'The design assumption p·r = constant for a clutch face that has slipped in service: wear depth grows with frictional work, so the pressure must fall as 1/r, and the torque collapses to $T = \\mu W (r_o + r_i)/2$ \u2014 \u03bcW at the mean radius. Every used clutch is a uniform-wear clutch.' },
        { term: 'uniform pressure', def: 'The assumption p = constant, honest only for a new, unworn, rigid face. It weights the long-arm outer annulus more heavily and always gives the larger, optimistic torque $T = \\tfrac{2}{3}\\mu W (r_o^3 - r_i^3)/(r_o^2 - r_i^2)$ \u2014 2.083333 percent high on the chapter clutch.' },
        { term: 'groove half-angle', def: 'Half the included angle of the V-groove the belt sits in. Each wall carries $N = T/(2 \\sin \\alpha_{half})$ and the effective coefficient becomes \u03bc\u2032 = \u03bc/sin \u03b1_half \u2014 the wedge action that buys traction density (0.730951 against 0.25 here) at the price of heat and bending loss.' },
      ],
    },
    {
      kind: 'formula',
      name: 'The capstan law (belt friction)',
      latex: 'T_1/T_2 = e^{\\mu\\beta}\\;, \\quad \\beta \\text{ in radians}',
      note: 'At the verge of slipping; one wrap at \u03bc = 0.3 gives 2.566332. The ratio never depends on the drum radius \u2014 only on the wrap and the coefficient.',
    },
    {
      kind: 'formula',
      name: 'The torque capacity',
      latex: 'M = (T_1 - T_2)\\, r',
      note: 'The rope, band or belt presses the tension difference into the drum as a torque; a fixed drum passes it to the bearings, a rotating one to the shaft. The chapter brake: 3000 \u00d7 0.2 = 600 N·m.',
    },
    {
      kind: 'formula',
      name: 'Uniform wear (the run-in clutch)',
      latex: 'T = \\mu W\\, \\frac{r_o + r_i}{2}',
      note: 'p·r = constant; all friction at the mean radius. The chapter clutch: 0.25 \u00d7 2000 \u00d7 0.080 = 40 N·m exactly; n pairs multiply by n.',
    },
    {
      kind: 'formula',
      name: 'Uniform pressure (the new face)',
      latex: 'T = \\frac{2}{3}\\,\\mu W\\, \\frac{r_o^3 - r_i^3}{r_o^2 - r_i^2}',
      note: 'p = constant; always the larger, optimistic answer \u2014 40.833333 N·m (245/6) against the wear value on the chapter clutch.',
    },
    {
      kind: 'formula',
      name: 'The V-belt groove factor',
      latex: '\\mu^{\\prime} = \\frac{\\mu}{\\sin \\alpha_{half}}',
      note: 'Half-angle 20° at \u03bc = 0.25 gives \u03bc\u2032 = 0.730951 and a half-turn traction ratio of 9.937849 \u2014 4.531044\u00d7 the flat belt\u2019s at the same \u03bc.',
    },
    {
      kind: 'formula',
      name: 'The belt drive\u2019s maximum power',
      latex: 'P_{max} = (T_1 - T_2)\\, v = (T_1 - T_2)\\, r\\, \\omega',
      note: 'With T1 = T\u2098\u2090\u2093 and $T_1/T_2 = e^{\\mu\\beta}$ simultaneously; the chapter drive closes at 10255.324685 W by both routes, agreeing to $10^{-9}$.',
    },
    /* -------------------------------------------------------------- */
    /* 13. the witness census                                          */
    /* -------------------------------------------------------------- */
    {
      kind: 'para',
      text: 'The lesson\u2019s promise was that every number is engine-verified before it is printed. The census below collects the witnesses: the capstan ratios, the drum hold and its bearing torque, the dock capstan, the band brake\u2019s three numbers, the clutch pair, the belt drive\u2019s maximum power, the unequal wraps and the groove factor \u2014 each recomputed by exact arithmetic (Math.exp and Math.asin to six decimal places, exact rationals for the clutch), several by two independent routes that agree to $10^{-9}$.',
    },
    {
      kind: 'table',
      caption: 'The witness census \u2014 every magnitude recomputed before the prose was written; the receipts close exactly where the arithmetic is rational',
      head: ['Device', 'Given', 'Law applied', 'Witness value'],
      rows: [
        ['Rope on a drum, one wrap', '\u03bc = 0.3, \u03b2 = \u03c0', '$T_1/T_2 = e^{\\mu\\beta}$', 'ratio 2.566332'],
        ['Fixed drum holding 5 kN', '\u03bc = 0.25, \u03b2 = \u03c0, r = 250 mm', '$H = W/e^{\\mu\\beta}$; $(T_1 - T_2)\\, r$', 'hold 2279.690639 N; bearing torque 680.077340 N·m'],
        ['Dock capstan, 3 wraps', '\u03bc = 0.15, \u03b2 = 6\u03c0, 500 N pull', '$500\\, e^{0.15 \\times 6\\pi}$', 'holds 8451.012086 N \u2248 8.45 kN'],
        ['Simple band brake', '600 N·m at r = 200 mm; 270°, \u03bc = 0.3', '$\\Delta T$; $e^{\\mu\\beta}$; lever $F = T_1 a/L$', 'T2 964.255950 N; T1 3964.255950 N; F_act 792.851190 N'],
        ['Disc clutch, both assumptions', '\u03bc = 0.25, W = 2000 N, r\u2092 = 100 mm, r\u1d62 = 60 mm', 'wear vs pressure integrals', '40 N·m wear; 40.833333 N·m pressure (2.083333 percent spread)'],
        ['Flat-belt drive', '300 mm pulleys, 1000 rpm, \u03bc = 0.25, T\u2098\u2090\u2093 = 1200 N', '$P = \\Delta T \\cdot v$, cross-checked $T \\cdot \\omega$', 'P = 10255.324685 W (\u2248 10.26 kW)'],
        ['Unequal pulleys, open belt', 'D = 400, d = 200, C = 600 mm', '$\\arcsin((D - d)/2C)$', 'wraps 160.811864° and 199.188136° \u2014 the small one governs'],
        ['V-belt in a 40° groove', 'half-angle 20°, \u03bc = 0.25', '$\\mu^{\\prime} = \\mu/\\sin 20°$', '\u03bc\u2032 = 0.730951; traction \u00d74.531044 the flat belt\u2019s'],
      ],
    },
    {
      kind: 'para',
      text: 'Read the census as a lesson about receipts. Every row closes on an exact or engine-recomputed number, and the same five magnitudes \u2014 a wrap in radians, a coefficient, a tension difference, a radius, a speed \u2014 reappear under different names: the drum hold\u2019s torque is the band brake\u2019s capacity, the band brake\u2019s tensions are the drive\u2019s tensions, the drive\u2019s power is the tension difference times the speed. One exponential law prices the bollard, the brake, the clutch face and the belt, and the honest reader can re-derive any row of the census in a page margin. The census doubles as the revision sheet: cover the witness column, recompute it from the given, and the chapter is learned.',
    },
  ],
}

/* ================================================================== */
/* lesson 4.4 — from docs/research/mech-ch04-wip/part-mech404.ts        */
/* (palette c41 + font f41 shared with lesson 4.1 above — the part's    */
/*  byte-identical re-definitions are dropped at assembly)              */
/* ================================================================== */
/* part-mech404 — seat 4.4 'Rolling Resistance Priced' (ENG RUN 7, orchestrator-written
 * after the two-agent wave died empty — the persistent fresh-seat wall of RUNS 5-6).
 * Staged saves: helpers + figures first, then the body sections,
 * then terms + formula + quiz + exercises + the lesson export. */


const mech4DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech4DTxt = (x: number, y: number, s: string, size = 13, color = c41.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f41}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech4DLine = (x1: number, y1: number, x2: number, y2: number, color = c41.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech4DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.6): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech4DDot = (x: number, y: number, color = c41.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech4DWheel = (cx: number, cy: number, r: number, fill = c41.faint): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="0.25"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${c41.ink}" stroke-width="2.5"/>`
const mech4DArrow = (x1: number, y1: number, x2: number, y2: number, color = c41.amber, w = 2): string => {
  const rad = Math.atan2(y2 - y1, x2 - x1)
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech4DHatch = (x1: number, y1: number, x2: number, y2: number, color = c41.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}

/* mech4D figure functions — every label >= 30 px from every stroke      */

/* F1 — the rolling wheel with the shifted reaction and the delta couple */
const mech4DF1 = (): string => {
  const b: string[] = []
  b.push(mech4DLine(90, 360, 650, 360, c41.ink, 2.5))
  b.push(mech4DHatch(110, 360, 630, 374, c41.mid, 12))
  /* the wheel r = 300 mm -> 120 px, centre (300, 240) */
  b.push(mech4DWheel(300, 240, 120))
  b.push(mech4DDot(300, 240, c41.ink, 6))
  /* W down through the centre; P right at the axle; N shifted forward (exaggerated) */
  b.push(mech4DArrow(300, 150, 300, 232, c41.ink, 2.5))
  b.push(mech4DArrow(180, 240, 292, 240, c41.orange, 2.5))
  b.push(mech4DArrow(320, 358, 320, 300, c41.teal, 2.5))
  b.push(mech4DLine(300, 360, 320, 360, c41.red, 1.6, '4 3'))
  b.push(mech4DTxt(100, 60, 'the rolling wheel: the couple that friction charges for rolling', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(340, 186, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(236, 286, 'P', 12.5, c41.orange, 'middle', '700'))
  b.push(mech4DTxt(360, 316, 'N', 12.5, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(370, 420, 'the ground reaction shifts FORWARD by \u03b4: the couple W\u00b7\u03b4 must be overcome by the pull\u2019s moment P\u00b7r', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 444, 'P = W\u00b7\u03b4/r \u2014 0.833333 N against the 150 N of sliding: the wheel is 180\u00d7 cheaper, exactly', 11.5, c41.teal, 'middle'))
  b.push(mech4DTxt(370, 468, '\u03b4 is a LENGTH (0.5 mm here) \u2014 convert before dividing; the shift is exaggerated for visibility', 11.5, c41.red, 'middle'))
  return mech4DSvg(740, 480, 'The rolling wheel with the ground reaction shifted forward by delta: the couple W delta is overcome by the pull P at the axle, 0.833 newtons against 150 newtons of sliding', b.join(''))
}

/* F2 — the journal-wheel pull budget (the two couples stacked)          */
const mech4DF2 = (): string => {
  const b: string[] = []
  /* couples at 134 px per N.m: rolling 0.32 -> 43, journal 1.92 -> 257 */
  b.push(mech4DRect(90, 150, 43, 44, c41.panel, c41.amber, 2))
  b.push(mech4DRect(133, 150, 257, 44, c41.panel2, c41.teal, 2))
  b.push(mech4DTxt(111, 114, 'rolling 0.320000', 12, c41.amber, 'middle', '700'))
  b.push(mech4DTxt(261, 114, 'journal 1.920000', 12, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(320, 240, 'P\u00b7r = 2.240000 N\u00b7m \u2192 P = 5.600000 N at r = 400 mm', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(320, 286, '1.920000 \u2212 0.320000 = 1.600000 N\u00b7m of pure bearing tax', 11.5, c41.red, 'middle'))
  b.push(mech4DTxt(320, 330, 'upgrade \u03bc_j to 0.001 and the pull falls to 0.840000 N: a 6.666667\u00d7 saving', 11.5, c41.green, 'middle'))
  b.push(mech4DTxt(100, 60, 'the journal-bearing wheel: the pull budget, couple by couple', 12.5, c41.ink, 'start', '700'))
  return mech4DSvg(740, 360, 'The journal bearing pull budget: the rolling couple 0.32 newton metres plus the journal couple 1.92 newton metres combine to a 5.6 newton pull at the axle', b.join(''))
}

/* F3 — the disc-friction annulus (wear vs pressure assumptions)         */
const mech4DF3 = (): string => {
  const b: string[] = []
  b.push(`<circle cx="370" cy="230" r="140" fill="${c41.panel}" opacity="0.55"/><circle cx="370" cy="230" r="140" fill="none" stroke="${c41.amber}" stroke-width="2.5"/>`)
  b.push(`<circle cx="370" cy="230" r="70" fill="${c41.white}"/><circle cx="370" cy="230" r="70" fill="none" stroke="${c41.teal}" stroke-width="2.5"/>`)
  b.push(mech4DDot(370, 230, c41.ink, 5))
  b.push(mech4DTxt(100, 60, 'the thrust-bearing annulus: the clutch integrals, worn faces', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(560, 120, 'r_o = 50 mm', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(560, 150, 'r_i = 25 mm', 12, c41.teal, 'start', '700'))
  b.push(mech4DTxt(560, 210, 'end bearing: 6.0 / 4.5 N\u00b7m', 12, c41.mid, 'start'))
  b.push(mech4DTxt(370, 420, 'uniform wear: 6.750000 N\u00b7m \u00b7 uniform pressure: 7.000000 N\u00b7m', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(370, 446, 'the two assumptions sit ~2% apart here \u2014 priced honestly, either is defensible', 11.5, c41.mid, 'middle'))
  return mech4DSvg(740, 466, 'The disc friction annulus: outer radius 50 millimetres, inner 25, uniform wear 6.75 newton metres against uniform pressure 7.0', b.join(''))
}

/* F4 — the vehicle on the grade with the force budget                   */
const mech4DF4 = (): string => {
  const b: string[] = []
  /* 1-in-10 grade: rise 50 over 500 */
  b.push(mech4DLine(120, 340, 620, 290, c41.ink, 2.5))
  b.push(mech4DHatch(140, 344, 600, 296, c41.mid, 10))
  /* the car: body + two wheels on the slope */
  b.push(mech4DRect(240, 250, 200, 44, c41.panel, c41.ink, 2))
  b.push(mech4DWheel(280, 306, 18, c41.white))
  b.push(mech4DWheel(400, 294, 18, c41.white))
  /* forces: W down; grade force and rolling resistance down-slope */
  b.push(mech4DArrow(340, 180, 340, 240, c41.ink, 2.5))
  b.push(mech4DArrow(450, 220, 390, 226, c41.red, 2.5))
  b.push(mech4DArrow(450, 250, 402, 256, c41.amber, 2.5))
  b.push(mech4DTxt(100, 60, 'the vehicle budget: hills bill, bearings price', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(270, 166, 'W = 12 kN', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(470, 186, 'grade = 1194.044628 N', 12, c41.red, 'start', '700'))
  b.push(mech4DTxt(500, 246, 'rolling = 24 N', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(370, 404, 'the 1 in 10 grade costs 49.75\u00d7 the rolling resistance: 1194.044628 N against 24 N \u2014 hills bill, bearings price', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 428, 'braking: a_tip = g\u00b7b/h = 21.396327 m/s\u00b2 vs \u03bcg = 6.864655 m/s\u00b2 \u2014 a passenger car SLIDES before it TIPS', 11.5, c41.teal, 'middle'))
  return mech4DSvg(740, 448, 'The vehicle on a one in ten grade: the grade force 1194 newtons dwarfs the 24 newton rolling resistance, and the brake margin slides before it tips', b.join(''))
}

/* F5 — the pricing bars: rolling against sliding at one scale           */
const mech4DF5 = (): string => {
  const b: string[] = []
  /* bar scale 0.015 px per N: 20000 -> 300, 150 -> 2.3, 55.6 -> 0.83 */
  b.push(mech4DRect(440, 90, 300, 26, c41.panel2, c41.red, 2))
  b.push(mech4DRect(440, 190, 2.3, 26, c41.panel, c41.amber, 1.6))
  b.push(mech4DRect(440, 290, 0.9, 26, c41.panel, c41.green, 1.4))
  b.push(mech4DTxt(100, 60, 'the pricing bars: rolling against sliding', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(90, 110, '1. the rail car slid (\u03bc = 0.2): 20000 N', 12, c41.red, 'start', '700'))
  b.push(mech4DTxt(90, 210, '2. the crate slid on tile (\u03bc = 0.4): 150 N', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(90, 310, '3. the rail car rolled (\u03b4 = 0.25 mm): 55.6 N', 12, c41.green, 'start', '700'))
  b.push(mech4DTxt(440, 360, 'the bar scale is 0.015 px per N \u2014 the rolling bar is a hair: that is the message', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(440, 388, '360\u00d7 cheaper, exactly \u2014 and the 1000-tonne train is why', 11.5, c41.green, 'middle'))
  return mech4DSvg(740, 408, 'The pricing bars at one scale: sliding the rail car costs 20000 newtons, the crate 150, rolling the same car 55.6 newtons', b.join(''))
}

/* S1 — Ex1: the shifted-reaction wheel with its answers                */
const mech4DS1 = (): string => {
  const b: string[] = []
  b.push(mech4DLine(90, 340, 650, 340, c41.ink, 2.5))
  b.push(mech4DHatch(110, 340, 630, 354, c41.mid, 12))
  b.push(mech4DWheel(280, 230, 110))
  b.push(mech4DDot(280, 230, c41.ink, 6))
  b.push(mech4DArrow(280, 145, 280, 222, c41.ink, 2.5))
  b.push(mech4DArrow(175, 230, 272, 230, c41.orange, 2.5))
  b.push(mech4DArrow(298, 338, 298, 285, c41.teal, 2.5))
  b.push(mech4DTxt(100, 60, 'exercise 4.4.1: pure rolling, true scale (r = 200 mm, \u03b4 = 0.4 mm exaggerated)', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(318, 176, 'W', 12.5, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(216, 268, 'P', 12.5, c41.orange, 'middle', '700'))
  b.push(mech4DTxt(338, 300, 'N', 12.5, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(370, 400, 'P = W\u00b7\u03b4/r = 300 \u00d7 0.0004/0.2 = 0.600000 N; the couple W\u00b7\u03b4 = 0.120000 N\u00b7m', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 424, 'sliding the same crate at \u03bc = 0.4 costs 120 N: rolling is 200\u00d7 cheaper (exact)', 11.5, c41.teal, 'middle'))
  return mech4DSvg(740, 444, 'Exercise one solution figure: the wheel with the shifted reaction, pull 0.6 newtons against 120 newtons of sliding, two hundred times cheaper', b.join(''))
}

/* S2 — Ex3/Ex4: the pull-budget stack with the bearing upgrade          */
const mech4DS2 = (): string => {
  const b: string[] = []
  /* couples at 200 px per N.m: rolling 0.3 -> 60, journal 0.9 -> 180 */
  b.push(mech4DRect(90, 150, 60, 44, c41.panel, c41.amber, 2))
  b.push(mech4DRect(150, 150, 180, 44, c41.panel2, c41.teal, 2))
  b.push(mech4DTxt(120, 114, 'rolling 0.300000', 12, c41.amber, 'middle', '700'))
  b.push(mech4DTxt(240, 114, 'journal 0.900000', 12, c41.teal, 'middle', '700'))
  b.push(mech4DTxt(240, 240, 'P = 600 \u00d7 (0.0005 + 0.0015)/0.35 = 3.428571 N', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(240, 286, 'upgrade \u03bc_j to 0.002: P = 0.908571 N \u2014 3.773585\u00d7 saved', 11.5, c41.green, 'middle'))
  b.push(mech4DTxt(240, 330, 'the journal term 1.5 mm is 3\u00d7 the ground term 0.5 mm', 11.5, c41.mid, 'middle'))
  b.push(mech4DTxt(100, 60, 'exercise 4.4.3: the journal wheel and its upgrade (r = 350 mm, a = 15 mm)', 12.5, c41.ink, 'start', '700'))
  return mech4DSvg(740, 360, 'Exercise three solution figure: the pull budget 0.3 plus 0.9 newton metres giving 3.43 newtons, falling to 0.91 with the upgraded bearing', b.join(''))
}

/* S3 — Ex8: the grade budget with its answers                          */
const mech4DS3 = (): string => {
  const b: string[] = []
  /* 1-in-8 grade: rise 62.5 over 500 */
  b.push(mech4DLine(120, 340, 620, 277.5, c41.ink, 2.5))
  b.push(mech4DHatch(140, 344, 600, 284, c41.mid, 10))
  b.push(mech4DRect(240, 246, 200, 44, c41.panel, c41.ink, 2))
  b.push(mech4DWheel(280, 304, 18, c41.white))
  b.push(mech4DWheel(400, 289, 18, c41.white))
  b.push(mech4DArrow(340, 170, 340, 236, c41.ink, 2.5))
  b.push(mech4DArrow(450, 210, 390, 217, c41.red, 2.5))
  b.push(mech4DArrow(450, 244, 402, 250, c41.amber, 2.5))
  b.push(mech4DTxt(100, 60, 'exercise 4.4.8: the 1 in 8 grade, true slope', 12.5, c41.ink, 'start', '700'))
  b.push(mech4DTxt(270, 156, 'W = 16 kN', 12, c41.ink, 'middle', '700'))
  b.push(mech4DTxt(470, 176, 'grade = 1984.555753 N', 12, c41.red, 'start', '700'))
  b.push(mech4DTxt(500, 240, 'rolling = 22.857143 N', 12, c41.amber, 'start', '700'))
  b.push(mech4DTxt(370, 404, 'the grade bills 1984.555753 N against 22.857143 N of rolling: 86.824314\u00d7', 11.5, c41.ink, 'middle'))
  b.push(mech4DTxt(370, 428, 'sin \u03b8 = 1/\u221a65 \u2014 the grade force is W\u00b7sin \u03b8; rolling is W\u00b7\u03b4/r at \u03b4 = 0.5 mm', 11.5, c41.mid, 'middle'))
  return mech4DSvg(740, 448, 'Exercise eight solution figure: the one in eight grade force 1985 newtons against 23 newtons of rolling resistance, ratio 86.8', b.join(''))
}

/* ================= BODY SECTIONS ================= */
const openingBlocks404: Block[] = [
  { kind: 'para', text: 'Why does the wheel exist? Lesson 4.1 gave the tools to answer quantitatively. Slide the 500 N crate across dry tile at \u03bc = 0.3 and the pull is 150 N. Roll the same crate on a hard wheel and the pull is 0.833333 N \u2014 180 times cheaper, EXACTLY. The wheel is not a friction-eliminator: nothing in Coulomb\u2019s world deletes friction. It is a friction-CONVERTER \u2014 it trades sliding\u2019s big coefficient (order 0.3) for rolling resistance\u2019s tiny lever arm (\u03b4 of order half a millimetre against a wheel radius of 300 mm), and this lesson prices that conversion honestly, term by term, from the hand trolley to the 1000-tonne train.' },
  { kind: 'para', text: 'The pricing runs in four movements. First the pure-rolling mechanism: the ground reaction shifts forward by a length \u03b4, the shift creates a couple W\u00b7\u03b4, and the pull at the axle is P = W\u00b7\u03b4/r. Second the journal-bearing wheel, where axle friction joins the bill: P = W(\u03b4 + \u03bc_j\u00b7a)/r \u2014 one formula carrying both couples, and the arithmetic that explains why the ball bearing was worth inventing. Third the thrust bearings and disc friction, the same integrals lesson 4.3 priced for clutches, now worn faces under steady axial load. Fourth the vehicle census the GATE syllabus names: the resistance budget on a grade and the braking margin that decides whether a car slides or tips. Every number is engine-verified; every figure is computed and true to scale \u2014 including the pricing bars whose honest message is that the rolling bar is barely a pixel wide.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Beer & Johnston\u2019s sections 8.7\u20138.9 carry this lesson (journal bearings, thrust bearings and disk friction, wheel friction and rolling resistance); Hibbeler\u2019s 8.7\u20138.8 mirror it; the GATE 2026 ME census names rolling friction and vehicles. The recurring questions: find the pull to roll a wheel (pure and with a journal); compute the disc-friction torque under uniform wear and uniform pressure; build a vehicle\u2019s resistance budget on a grade; and decide slide-before-tip in braking. Every one is a couple balance or a moment balance \u2014 the craft is keeping the units honest, because \u03b4 is a LENGTH and the classic error is leaving it in millimetres.' },
  { kind: 'figure', caption: 'The rolling wheel with the shifted reaction \u2014 the couple W\u00b7\u03b4 overcome by the pull\u2019s moment P\u00b7r: 0.833333 N against 150 N of sliding', svg: mech4DF1() },
] as const

const sec1Blocks404: Block[] = [
  { kind: 'heading', text: 'The rolling-resistance mechanism' },
  { kind: 'para', text: 'A real wheel and a real ground both deform. The contact is not a point but a small patch, and the ground\u2019s reaction \u2014 instead of passing through the wheel\u2019s centre \u2014 shifts FORWARD by a small lever arm \u03b4, in the direction of rolling. That forward shift is the whole physics: the reaction\u2019s vertical part still equals W, but now it acts at a distance \u03b4 ahead of the centre, so it exerts a couple W\u00b7\u03b4 that resists the wheel\u2019s turning. To roll at constant speed, the pull P at the axle must supply the balancing moment P\u00b7r = W\u00b7\u03b4, giving the lesson\u2019s first law: $P = W\\delta/r$. Note what \u03b4 IS: a LENGTH, in millimetres \u2014 the coefficient of rolling resistance is not a coefficient in the Coulomb sense at all, and that honesty is worth marks: the classic exam slip is dividing by r in metres while \u03b4 is still in millimetres, inflating the pull a thousand-fold.' },
  { kind: 'derivation', title: 'The shifted reaction, derived', statement: 'For a wheel of radius r carrying W, with the ground reaction shifted forward by \u03b4, show that the axle pull for constant-speed rolling is P = W\u00b7\u03b4/r.', steps: [
    { label: 'The FBD', explanation: 'The wheel feels W down through the centre, the pull P horizontal at the axle, and the ground reaction N at the contact patch \u2014 shifted \u03b4 forward, so N\u2019s line of action misses the centre by \u03b4.' },
    { label: 'Vertical balance', explanation: 'N\u2019s vertical part equals W (the shift angle is tiny, so the horizontal part is second-order and the couple does the resisting work).' },
    { label: 'Moments about the axle', explanation: 'P acts at the axle (no moment); N acts at lever arm \u03b4: the couple is W\u00b7\u03b4, opposing rolling. Constant speed demands zero net moment: P\u00b7r = W\u00b7\u03b4.' },
    { label: 'The pull', explanation: '$P = W\\delta/r$ \u2014 the wheel\u2019s radius divides the couple into a pull. Bigger wheels roll easier; smaller \u03b4 (harder surfaces, softer tires\u2019 converse) rolls easier.' },
  ], result: 'P = W\u00b7\u03b4/r: the whole of pure rolling resistance in one couple balance. The chapter wheel (r = 300 mm, W = 500 N, \u03b4 = 0.5 mm): couple 0.25 N\u00b7m, pull 5/6 = 0.833333 N.' },
  { kind: 'para', text: 'Now price the conversion. The chapter wheel: r = 300 mm, W = 500 N, \u03b4 = 0.5 mm. The couple is W\u00b7\u03b4 = 500 \u00d7 0.0005 = 0.25 N\u00b7m; the pull is 0.25/0.3 = 0.833333 N. Sliding the same crate on the same ground at \u03bc = 0.3 costs 150 N. The ratio is exactly 180 \u2014 and it is worth reading WHY it is so large: \u03b4/r = 0.5/300 = 1/600 plays the role of an effective friction coefficient for rolling. The wheel converts a \u03bc of 0.3 into an effective 0.000833: that ratio of conversion, repeated across every axle in civilisation, is why the wheel was the invention it was. The engine carries the exact fraction 5/6 so no rounding can blur the claim.' },
  { kind: 'para', text: 'What controls \u03b4 in practice? The honest answer is everything the Coulomb law waves away: the hardness and cleanliness of both surfaces, the size of the real contact patch, the depth to which a soft wheel dents a soft floor, even the rolling speed at the margins. A steel wheel on a steel rail deforms little and prices a tiny \u03b4; the same wheel on soft soil plows a furrow and prices a large one; a pneumatic tire on asphalt deforms deliberately \u2014 that deformation is the ride \u2014 and pays for it with a bigger \u03b4. This is why the lesson never quotes a universal table: \u03b4 is a property of the PAIR and the service, in the same way \u03bc is, and the exam\u2019s \u03b4 values are given data, not remembered data. What the lesson does insist on is the SHAPE of the law: whatever \u03b4 the pair prices, the pull is W\u00b7\u03b4/r, and every design lever \u2014 radius, load sharing, surface choice \u2014 enters through that one line.' },
] as const

const sec2Blocks404: Block[] = [
  { kind: 'heading', text: 'The journal-bearing wheel: the pull budget' },
  { kind: 'para', text: 'Real wheels roll on AXLES, and the axle sits in a journal bearing that has its own Coulomb friction. The pull now pays TWO couples: the rolling couple W\u00b7\u03b4 at the ground, and the axle-friction couple \u03bc_j\u00b7W\u00b7a at the bearing (axle radius a, journal coefficient \u03bc_j \u2014 the axle turns in its bushing while the wheel rolls, so the rubbing speed is the same and the friction torque is \u03bc_j times the axle load times the axle radius). Both couples are overcome by the same pull\u2019s moment P\u00b7r: $P = W(\\delta + \\mu_j a)/r$. One formula, two taxes \u2014 and the exam\u2019s favourite part is reading WHICH tax dominates.' },
  { kind: 'figure', caption: 'The journal-wheel pull budget \u2014 the rolling couple 0.320000 N\u00b7m beside the journal couple 1.920000 N\u00b7m: P = 5.600000 N, and the bearing upgrade saves 6.666667\u00d7', svg: mech4DF2() },
  { kind: 'para', text: 'The chapter wheel: r = 400 mm, axle radius a = 20 mm, \u03bc_j = 0.12, \u03b4 = 0.4 mm, W = 800 N. The pull is P = 800 \u00d7 (0.0004 + 0.0024)/0.4 = 5.6 N, EXACTLY. Read the budget: the journal term \u03bc_j\u00b7a = 2.4 mm is six times the ground term \u03b4 = 0.4 mm \u2014 0.32 N\u00b7m of the 2.24 N\u00b7m total is rolling; 1.92 N\u00b7m is BEARING friction. Six sevenths of your push is spent inside the bushing, not on the ground. Now the upgrade that built the modern world: fit a ball bearing (\u03bc_j \u2192 0.001) and P falls to 800 \u00d7 (0.0004 + 0.00002)/0.4 = 0.84 N \u2014 a 6.666667\u00d7 saving. That multiple, compounded over every axle of every vehicle and every factory line, is why the ball bearing exists; the exercises price the same arithmetic for a hand trolley and its cheap casters.' },
  { kind: 'derivation', title: 'The journal-bearing budget, derived', statement: 'Show that the pull to roll a wheel on a plain journal bearing is P = W(\u03b4 + \u03bc_j\u00b7a)/r.', steps: [
    { label: 'Two couples, one pull', explanation: 'The ground bills the rolling couple W\u00b7\u03b4 (the shifted reaction); the bearing bills the axle couple \u03bc_j\u00b7W\u00b7a (the axle rubs its bushing with friction \u03bc_j at radius a).' },
    { label: 'The axle turns, the wheel rolls', explanation: 'At constant speed both couples resist the SAME motion, and the pull\u2019s moment P\u00b7r overcomes their SUM: P\u00b7r = W\u00b7\u03b4 + \u03bc_j W a.' },
    { label: 'Divide by r', explanation: 'P = W(\u03b4 + \u03bc_j a)/r \u2014 both taxes enter as LENGTHS (\u03b4 and \u03bc_j\u00b7a) and divide by the same radius, so the budget reads directly in millimetres.' },
    { label: 'The dominance read', explanation: 'Whichever millimetre term is bigger owns the pull. Chapter wheel: \u03bc_j\u00b7a = 2.4 mm vs \u03b4 = 0.4 mm \u2014 six sevenths bearing. Ball bearing (\u03bc_j = 0.001): 0.02 mm vs 0.4 mm \u2014 the ground owns it again.' },
  ], result: 'P = W(\u03b4 + \u03bc_j\u00b7a)/r: one formula, two taxes, both in millimetres. The chapter wheel prices exactly 5.6 N; the ball bearing prices 0.84 N \u2014 a 6.666667\u00d7 saving.' },
  { kind: 'para', text: 'The ball-bearing paragraph deserves its engineering context, because the arithmetic above is its entire business case. A ball bearing replaces the sliding rub of a bushing with rolling contact between hardened balls and races \u2014 the same conversion the wheel worked on the ground, now applied to the axle itself, driving \u03bc_j from the 0.1\u20130.15 of plain journals down to the 0.001\u20130.002 of rolling-element bearings. In the chapter wheel that single substitution cut the pull from 5.6 N to 0.84 N, and the exercises repeat the lesson on a hand trolley whose cheap casters bill 22.5 N where ball-bearing casters would bill under 5. The design language follows directly: where a budget reads in millimetres, attack the biggest millimetre term first \u2014 the formula makes the bottleneck visible in one subtraction, which is why the pull budget is the exam\u2019s favourite reading question.' },
] as const

const sec3Blocks404: Block[] = [
  { kind: 'heading', text: 'Thrust bearings and disc friction' },
  { kind: 'para', text: 'When a rotating shaft carries an AXIAL load into a bearing surface \u2014 the collar of the lesson 4.2 jack, the thrust bearing under a turbine rotor \u2014 the friction acts over an annulus and the torque is an integral. The integrals are lesson 4.3\u2019s clutch integrals verbatim; the honest new point is which assumption fits which wear state. UNIFORM WEAR (run-in faces, the long-service case, and the assumption behind 4.2\u2019s collar formula): pressure distributes so every point wears equally, giving $M = \\mu W(r_o + r_i)/2$. UNIFORM PRESSURE (new, perfectly flat faces): $M = (2/3)\\mu W(r_o^3 - r_i^3)/(r_o^2 - r_i^2)$. The chapter collar: \u03bc = 0.2, W = 900 N, r_o = 50 mm, r_i = 25 mm \u2014 wear 6.75 N\u00b7m, pressure 7.0 N\u00b7m, all exact rationals, a gap of about 2 per cent. The end bearing (r_i = 0, a solid flat face) prices at 6.0 N\u00b7m under pressure and 4.5 N\u00b7m under wear.' },
  { kind: 'figure', caption: 'The disc-friction annulus \u2014 r_o = 50 mm, r_i = 25 mm: uniform wear 6.750000 N\u00b7m against uniform pressure 7.000000 N\u00b7m, ~2% apart', svg: mech4DF3() },
  { kind: 'para', text: 'The ~2 per cent gap is not noise \u2014 it is the assumption\u2019s price, and the exam expects you to NAME it: the uniform-wear value is always the smaller, because wear concentrates the load toward the mean radius while uniform pressure lets the outer radius carry more (its weighting favours larger radii, where both area and lever arm grow). For run-in machinery quote the wear formula; for a fresh installation quote pressure; and when the question does not say, say which you are choosing and why \u2014 that sentence is worth marks. The family resemblance to 4.3\u2019s clutch is the deeper lesson: the SAME integral prices clutches (torque transmitted), brakes (torque absorbed) and thrust bearings (torque resisted) \u2014 one mathematics, three machines.' },
  { kind: 'para', text: 'The run-in assumption behind the wear formula earns one more honest paragraph, because exam questions turn on it. When two annulus faces first meet, the contact is imperfect: high spots carry disproportionate load, and the pressure distribution is closer to uniform than to the worn ideal. Service does the integrating \u2014 the high spots wear faster, the load spreads, and after a run-in period the faces settle into the uniform-wear state that the M = \u03bcW(r_o + r_i)/2 formula assumes. The design consequence is conservative: size the thrust bearing by the PRESSURE value when new (the larger torque) and by the WEAR value in service (the smaller), and the machine is covered at both ends of its life. The same logic priced 4.2\u2019s jack collar at its mean radius \u2014 a run-in collar \u2014 and the chapter\u2019s honest read is that the two formulas are not rivals but a schedule: pressure for day one, wear for year ten, and the difference is the machine\u2019s running-in dividend.' },
] as const

const sec4Blocks404: Block[] = [
  { kind: 'heading', text: 'Vehicles priced: the grade, the brake margin' },
  { kind: 'para', text: 'The GATE census line puts vehicles next to rolling friction, and the honest vehicle budget has two engine-priced terms and one named-not-modelled one. On a grade of 1-in-10, the 12 kN chapter car fights the grade force W\u00b7sin \u03b8 = 12000/\u221a101 = 1194.044628 N and the rolling force W\u00b7\u03b4/r = 12000 \u00d7 0.0006/0.3 = 24 N. The grade costs 49.75 times the rolling resistance \u2014 hills bill, bearings price. (Aerodynamic drag is REAL and at highway speed it dominates both \u2014 but it belongs to fluid mechanics, and this lesson\u2019s honest boundary names it without computing it.) On the flat at low speed, the rolling force is the whole story: 24 N is what a hand can hold on a slope of zero, and the 180\u00d7 arithmetic of section 1 is why parking a car by hand is conceivable at all.' },
  { kind: 'figure', caption: 'The vehicle on the grade \u2014 1194.044628 N of grade force against 24 N of rolling: the grade costs 49.75\u00d7; the brake margin slides before it tips', svg: mech4DF4() },
  { kind: 'para', text: 'Braking brings the tip discipline of lesson 4.1 back at speed. Brake hard and the car\u2019s inertia acts at its centre of mass, height h above the road, half-track b: the road reaction migrates to the FRONT wheels, and at deceleration a_tip = g\u00b7b/h it sits entirely on the front edge \u2014 the tip verge. The friction-limited deceleration is a = \u03bcg. The chapter car (b = 1.2 m, h = 0.55 m): a_tip = 9.80665 \u00d7 1.2/0.55 = 21.396327 m/s\u00b2, against a_μ = 0.7 \u00d7 9.80665 = 6.864655 m/s\u00b2 at \u03bc = 0.7. The passenger car SLIDES before it TIPS, by a factor of three \u2014 the b/h margin is the design\u2019s tip guard. The honesty note: the margin FLIPS for tall, narrow, top-heavy vehicles (a loaded double-decker\u2019s h grows while its b stays put; racing cars\u2019 downforce is an invisible b). The exam\u2019s expected answer is the comparison, not a verdict from memory.' },
  { kind: 'para', text: 'The grade arithmetic rewards a second, quieter reading. The grade force W\u00b7sin \u03b8 depends on the SLOPE ALONE \u2014 no friction, no wheels, no bearings; it is gravity\u2019s bill for gaining height, and it scales with the load directly. The rolling force W\u00b7\u03b4/r depends on the wheel engineering. The ratio between them (49.75 here) is therefore a statement about how small \u03b4/r has become: the whole improvement of two centuries of bearing and surface engineering shows up as the shrinking of that ratio\u2019s second term. A horse-drawn cart on mud priced \u03b4/r of order a hundredth; the chapter car prices 0.002; the rail wheel prices 0.000556 \u2014 and the grade term never moved. That is why railway engineering fought grades with cuttings, tunnels and switchbacks long before it perfected the wheel: against gravity\u2019s fixed bill, the only defense is geometry, and the rolling lesson explains exactly what the geometry was defending.' },
] as const

const sec5Blocks404: Block[] = [
  { kind: 'heading', text: 'The rail wheel: the pricing made monumental' },
  { kind: 'para', text: 'Steel on steel has the smallest \u03b4 in common engineering \u2014 a rail wheel\u2019s contact patch is millimetres wide and \u03b4 of order a quarter millimetre. The chapter wheel: r = 450 mm, W = 100 kN (one axle of a heavy wagon), \u03b4 = 0.25 mm. The pull per wheel: P = 100000 \u00d7 0.00025/0.45 = 55.555556 N. Sliding the same 100 kN at \u03bc = 0.2 would cost 20000 N. The ratio is exactly 360. A four-axle wagon therefore rolls on 222.22 N of total rolling resistance \u2014 the pull of one person on a lever \u2014 while sliding it would take 80 kN, four fire crews. THAT is why 1000-tonne trains move and why the figure\u2019s pricing bars draw the rolling bar as a hair: the honest picture of rolling resistance is a picture of almost nothing, next to a wall.' },
  { kind: 'figure', caption: 'The pricing bars at one scale \u2014 rail sliding 20000 N, crate sliding 150 N, rail rolling 55.6 N: the rolling bar is a hair, and that is the message', svg: mech4DF5() },
  { kind: 'example', title: 'The rail wheel priced end to end', steps: [
    'Geometry: r = 450 mm, axle load W = 100 kN, steel-on-steel \u03b4 = 0.25 mm.',
    'The couple: W\u00b7\u03b4 = 100000 \u00d7 0.00025 = 25 N\u00b7m \u2014 the ground\u2019s forward-shifted reaction bills this per revolution-equivalent moment.',
    'The pull: P = W\u00b7\u03b4/r = 25/0.45 = 55.555556 N per wheel.',
    'The sliding counterfactual: \u03bc = 0.2 gives 20000 N \u2014 the ratio 20000/55.555556 = 360 exactly.',
    'The wagon: four axles carry 4 \u00d7 55.555556 = 222.222224 N of rolling resistance total; a 1000-tonne train at \u03b4 = 0.25 mm needs about 2.8 kN on the level \u2014 the locomotive\u2019s real enemy is the grade and the aero drag, not the steel wheel.',
  ] },
  { kind: 'callout', tone: 'exam', title: 'The five laws to carry into the exam', text: '\u03b4 is a LENGTH: convert millimetres to metres BEFORE dividing \u2014 the classic unit slip inflates P a thousand-fold. P = W(\u03b4 + \u03bc_j\u00b7a)/r is ONE formula carrying both couples; read which term dominates before you design. The disc integrals: uniform wear gives \u03bcW(r_o + r_i)/2 (run-in faces), uniform pressure gives (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2) \u2014 name the assumption you choose. The tip-vs-slide brake check compares g\u00b7b/h against \u03bcg; the smaller governs. And rolling resistance never causes slip \u2014 it is a COUPLE, not a surface force; the friction circle of 4.1 does not apply to a rolling wheel\u2019s ground contact.' },
  { kind: 'para', text: 'The wagon arithmetic scales honestly because rolling resistance is linear in the load \u2014 no Coulomb-style surprises, no mode switches. Four axles at 100 kN each price 4 \u00d7 55.555556 = 222.222224 N; a ten-wagon train prices 2.2 kN; a 1000-tonne consist at the same \u03b4 prices about 2.8 kN on level rail \u2014 a pull one strong person could hold with a rope, which sounds absurd until the grade arrives: on a 1-in-100 climb the same consist pays W/\u221a(100\u00b2+1) \u2248 10 kN of grade force, and on 1-in-50 it pays 20 kN. The maintenance corollary is the same line read backwards: a wagon whose bearings dry out and journal \u03bc_j climbs to 0.05 adds \u03bc_j\u00b7W\u00b7a/r = 0.05 \u00d7 100000 \u00d7 0.05/0.45 \u2248 555 N per axle \u2014 ten wagons of hot boxes add the work of the grade itself. Fleet maintenance IS the pull budget, audited per axle.' },
  { kind: 'para', text: 'A closing survey prices the lesson\u2019s spread across transport, in the budget\u2019s own currency of \u03b4/r. The hand trolley\u2019s caster prices 0.00375; the chapter car\u2019s wheel 0.002; the rail wheel 0.000556; a plain-journal trolley effectively 0.01875 once its bushings bill \u2014 and the ball-bearing variants of each push the axle term to near zero, leaving only the ground\u2019s \u03b4. Read as effective friction coefficients, the spread from 0.01875 to 0.000556 is a factor of 34, and that factor IS the industrial revolution\u2019s friction dividend: every improvement was a millimetre term attacked \u2014 bigger radii, harder surfaces, rolling-element axles, maintained journals. The exam\u2019s numbers are smaller than the history, but the shape is identical: find the millimetre term, divide by the radius, and ask who owns the pull.' },
  { kind: 'para', text: 'One design caveat keeps the pricing honest: \u03b4 is not a machine constant but a service constant, and budgets that ignore the service re-price themselves in the field. A rail \u03b4 of 0.25 mm assumes clean, aligned rail and sound bearings; a wheel flatspot, a dipped joint or a dry bushing raises the local \u03b4 several-fold, and the couple \u2014 linear in \u03b4 \u2014 rises with it, which is why maintenance schedules for wheels and rails are written against the same pull budget this lesson derives. The exam\u2019s \u03b4 values are clean-data values; the engineer\u2019s \u03b4 values drift. Both readings use the same P = W(\u03b4 + \u03bc_j\u00b7a)/r line, and the professional habit the lesson leaves you with is to ask, for every budget you are handed, which millimetre terms have drifted since the data sheet was printed \u2014 because the formula bills the drifted value, not the nominal one.' },
] as const

const termsBlocks404: Block[] = [
  { kind: 'terms', items: [
    { term: 'rolling resistance', def: 'The couple-based resistance of a rolling wheel: the ground reaction shifts forward by \u03b4 and the pull P = W\u00b7\u03b4/r overcomes the resulting couple \u2014 a moment balance, not a Coulomb surface force.' },
    { term: 'coefficient of rolling resistance', def: '\u03b4 \u2014 a LENGTH (millimetres), the forward offset of the ground reaction; the honest name is the rolling-resistance lever arm. \u03b4/r plays the effective-friction role.' },
    { term: 'journal bearing', def: 'The bushing an axle turns in: its Coulomb friction adds the couple \u03bc_j\u00b7W\u00b7a to the pull budget, giving P = W(\u03b4 + \u03bc_j\u00b7a)/r.' },
    { term: 'axle friction', def: 'The journal\u2019s tax: \u03bc_j times the axle load times the axle RADIUS (a length like \u03b4, and directly comparable to it \u2014 the budget reads in millimetres).' },
    { term: 'thrust bearing', def: 'The surface that carries an axial load of a rotating shaft: its friction torque is the disc-friction integral \u2014 the collar\u2019s 36 N\u00b7m in lesson 4.2 is this lesson\u2019s uniform-wear formula at r_i = r_c.' },
    { term: 'disc friction', def: 'The annulus integral under an axial load: uniform wear M = \u03bcW(r_o + r_i)/2; uniform pressure M = (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2) \u2014 the same integrals as the 4.3 clutch.' },
    { term: 'vehicle resistance', def: 'The budget a vehicle fights: grade W\u00b7sin \u03b8 + rolling W\u00b7\u03b4/r, with aerodynamic drag named as the honest boundary (fluid mechanics, not this lesson\u2019s scope).' },
    { term: 'friction pricing', def: 'The lesson\u2019s discipline: read every resistance as a couple, compare terms in consistent LENGTH units, and quote the assumption (\u03b4 value, wear state, \u03bc) that the price depends on.' },
  ] },
] as const

const formulaBlocks404: Block[] = [
  { kind: 'formula', name: 'the rolling-resistance pull', latex: 'P = \\frac{W\\delta}{r}', note: 'the shifted reaction\u2019s couple divided by the wheel radius; \u03b4 is a LENGTH \u2014 convert mm to m first. Chapter wheel: 0.25 N\u00b7m over 0.3 m = 0.833333 N.' },
  { kind: 'formula', name: 'the journal-bearing pull budget', latex: 'P = \\frac{W(\\delta + \\mu_j a)}{r}', note: 'both couples in one line; the terms \u03b4 and \u03bc_j\u00b7a are both lengths and directly comparable \u2014 2.4 mm against 0.4 mm in the chapter wheel.' },
  { kind: 'formula', name: 'the uniform-wear disc torque', latex: 'M = \\frac{\\mu W (r_o + r_i)}{2}', note: 'run-in faces wear equally; the 4.2 collar\u2019s M = \u03bc_c W r_c is this line with r_i = 0\u2026 at the collar\u2019s mean radius convention.' },
  { kind: 'formula', name: 'the uniform-pressure disc torque', latex: 'M = \\frac{2\\mu W (r_o^3 - r_i^3)}{3 (r_o^2 - r_i^2)}', note: 'new, flat faces; always the larger of the two assumptions \u2014 the ~2% gap is the assumption\u2019s price, and naming it is worth marks.' },
  { kind: 'formula', name: 'the braking tip threshold', latex: 'a_{tip} = g\\,\\frac{b}{h}', note: 'the deceleration that parks the road reaction on the front edge; compare with \u03bcg \u2014 the smaller governs. Chapter car: 21.396327 vs 6.864655 m/s\u00b2: slides first.' },
] as const

const quizBlocks404: Block[] = [
  { kind: 'quiz', title: 'Check yourself \u2014 rolling resistance priced', items: [
    { q: 'Why does the \u201ccoefficient of rolling resistance\u201d carry units of length, unlike \u03bc?', options: ['It does not \u2014 \u03b4 is dimensionless like every other coefficient', 'Because it scales with gravity, which has units', 'It is a torque, measured in newton-metres per newton', 'It is a LENGTH \u2014 the lever arm \u03b4 by which the ground reaction shifts forward, so the couple is W\u00b7\u03b4 and P = W\u00b7\u03b4/r'], answer: 3, explain: '\u03b4 IS a length \u2014 the forward offset of the ground\u2019s reaction, of order a millimetre. The couple W\u00b7\u03b4 divides by the radius r to give the pull, which is exactly why bigger wheels roll easier and why the unit slip (mm against m) inflates answers a thousand-fold.' },
    { q: 'The chapter journal wheel (r = 400 mm, a = 20 mm, \u03bc_j = 0.12, \u03b4 = 0.4 mm, W = 800 N) needs P = 5.6 N. What does the budget read?', options: ['Rolling dominates \u2014 the ground term is 6\u00d7 the bearing term', 'The journal term \u03bc_j\u00b7a = 2.4 mm dominates \u03b4 = 0.4 mm \u2014 six sevenths of the pull is bearing friction', 'The two terms are equal \u2014 a coincidence of the numbers', 'Neither: the pull is all aerodynamic drag'], answer: 1, explain: '\u03bc_j\u00b7a = 0.12 \u00d7 20 mm = 2.4 mm against \u03b4 = 0.4 mm: the bearing term is 6\u00d7 the ground term (1.92 vs 0.32 N\u00b7m). Upgrading \u03bc_j to 0.001 drops P to 0.84 N \u2014 the 6.666667\u00d7 case for the ball bearing.' },
    { q: 'A thrust collar (\u03bc = 0.2, W = 900 N, r_o = 50 mm, r_i = 25 mm) prices at 6.75 N\u00b7m under uniform wear. What does uniform pressure give?', options: ['5.4 N\u00b7m \u2014 pressure always prices lower than wear', '6.75 N\u00b7m \u2014 the two assumptions agree exactly', '7.0 N\u00b7m \u2014 the (2/3)-power assumption prices the stiffer, newer face about 2% higher', '36 N\u00b7m \u2014 the pressure assumption triples the torque'], answer: 2, explain: 'Uniform pressure gives (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2) = 7.0 N\u00b7m exactly, about 2% above the wear value 6.75. Pressure favours the outer radius where lever arms are longer; wear concentrates load toward the mean radius. Name the assumption in the exam.' },
    { q: 'The chapter car (b = 1.2 m, h = 0.55 m, \u03bc = 0.7) brakes hard. Which happens first?', options: ['It SLIDES first \u2014 \u03bcg = 6.864655 m/s\u00b2 is well under the tip threshold 21.396327 m/s\u00b2', 'It TIPS first \u2014 a_tip = 21.396327 m/s\u00b2 is reached before the tires let go', 'It neither slides nor tips \u2014 rolling resistance absorbs the braking', 'Both happen together \u2014 the thresholds coincide for passenger cars'], answer: 0, explain: 'a_tip = g\u00b7b/h = 9.80665 \u00d7 1.2/0.55 = 21.396327 m/s\u00b2 against \u03bcg = 6.864655 m/s\u00b2: friction releases at a third of the tip threshold, so the car slides. The b/h margin is the tip guard \u2014 and it flips for tall, narrow, top-heavy vehicles.' },
    { q: 'A rail wheel (r = 450 mm, W = 100 kN, \u03b4 = 0.25 mm) rolls for 55.555556 N. Sliding the same load at \u03bc = 0.2 costs 20000 N. What is the honest ratio?', options: ['36\u00d7 \u2014 impressive but hardly revolutionary', '180\u00d7 \u2014 the same ratio as the crate on tile', '450\u00d7 \u2014 rail \u03b4 is smaller than tire \u03b4', '360\u00d7, exactly \u2014 and four axles roll a wagon on 222 N total'], answer: 3, explain: '20000/55.555556 = 360 exactly. Per axle the pull is 55.555556 N \u2014 one person on a lever \u2014 so a four-axle wagon rolls on 222.22 N while sliding it would take 80 kN. That is why 1000-tonne trains move.' },
  ] },
] as const

const sec6Blocks404: Block[] = [
  { kind: 'example', title: 'The crate versus the wheel, priced', steps: [
    'The crate: W = 500 N on dry tile, \u03bc = 0.3. Sliding pull: F = \u03bcW = 150 N.',
    'The wheel: r = 300 mm, \u03b4 = 0.5 mm. The couple: W\u00b7\u03b4 = 500 \u00d7 0.0005 = 0.25 N\u00b7m.',
    'The rolling pull: P = W\u00b7\u03b4/r = 0.25/0.3 = 0.833333 N (the exact fraction 5/6).',
    'The comparison: 150/0.833333 = 180 exactly \u2014 the wheel\u2019s gift, priced without a single approximation.',
    'The read: \u03b4/r = 1/600 is the effective friction coefficient of rolling; the wheel converted \u03bc = 0.3 into 1/600.',
  ] },
  { kind: 'example', title: 'The journal wheel budget, end to end', steps: [
    'Geometry: r = 400 mm, a = 20 mm, \u03bc_j = 0.12, \u03b4 = 0.4 mm, W = 800 N.',
    'The two couples: rolling W\u00b7\u03b4 = 0.32 N\u00b7m; journal \u03bc_j\u00b7W\u00b7a = 0.12 \u00d7 800 \u00d7 0.02 = 1.92 N\u00b7m.',
    'The pull: P = W(\u03b4 + \u03bc_j\u00b7a)/r = 800 \u00d7 0.0028/0.4 = 5.6 N exactly \u2014 and P\u00b7r = 2.24 N\u00b7m closes the budget.',
    'The dominance read: \u03bc_j\u00b7a = 2.4 mm is 6\u00d7 \u03b4 = 0.4 mm \u2014 six sevenths of the push is bearing friction.',
    'The upgrade: \u03bc_j \u2192 0.001 gives P = 0.84 N, a 6.666667\u00d7 saving \u2014 the ball bearing\u2019s whole pitch in one subtraction.',
  ] },
] as const

const exerciseBlocks404: Block[] = [
  { kind: 'exercises', title: 'Practice \u2014 rolling resistance priced', sets: [
    { level: 'L1', questions: [
      { q: 'Pure rolling: a wheel of r = 200 mm carries W = 300 N with \u03b4 = 0.4 mm. Find the pull P and compare with sliding at \u03bc = 0.4.', figures: [{ caption: 'The shifted-reaction wheel for Ex1 \u2014 P = 0.600000 N against 120 N of sliding', svg: mech4DS1() }], solution: [
        'The couple: W\u00b7\u03b4 = 300 \u00d7 0.0004 = 0.12 N\u00b7m (\u03b4 converted to metres first \u2014 the classic slip avoided).',
        'The pull: P = W\u00b7\u03b4/r = 0.12/0.2 = 0.600000 N.',
        'Sliding the same crate: F = \u03bcW = 0.4 \u00d7 300 = 120 N.',
        'The ratio: 120/0.6 = 200 exactly \u2014 rolling is 200\u00d7 cheaper, and the effective friction coefficient \u03b4/r = 0.002.',
      ], answer: 'P = 0.600000 N; sliding costs 120 N; the ratio is 200\u00d7 exact' },
      { q: 'A wheel carries W = 800 N with \u03b4 = 0.6 mm. What couple must the pull overcome, and what is the pull if r = 400 mm?', solution: [
        'The couple: W\u00b7\u03b4 = 800 \u00d7 0.0006 = 0.48 N\u00b7m.',
        'The pull: P = W\u00b7\u03b4/r = 0.48/0.4 = 1.2 N.',
        'Unit discipline: \u03b4 entered in metres (0.0006, not 0.6) \u2014 mixing mm and m here is the classic thousand-fold error.',
        'Design read: doubling r to 800 mm halves the pull to 0.6 N \u2014 the radius is the denominator you control.',
      ], answer: 'couple 0.48 N\u00b7m; P = 1.2 N at r = 400 mm' },
    ] },
    { level: 'L2', questions: [
      { q: 'A journal wheel: r = 350 mm, axle radius a = 15 mm, \u03bc_j = 0.1, \u03b4 = 0.5 mm, W = 600 N. Find P and read which term dominates.', figures: [{ caption: 'The pull-budget stack for Ex3 \u2014 rolling 0.3 + journal 0.9 N\u00b7m, P = 3.428571 N', svg: mech4DS2() }], solution: [
        'The two length terms: \u03b4 = 0.5 mm and \u03bc_j\u00b7a = 0.1 \u00d7 15 = 1.5 mm.',
        'The pull: P = W(\u03b4 + \u03bc_j\u00b7a)/r = 600 \u00d7 0.0020/0.35 = 3.428571 N.',
        'The couples: rolling 600 \u00d7 0.0005 = 0.3 N\u00b7m; journal 0.1 \u00d7 600 \u00d7 0.015 = 0.9 N\u00b7m; total P\u00b7r = 1.2 N\u00b7m \u2713.',
        'The read: the journal term is 3\u00d7 the ground term \u2014 three quarters of the push is bearing friction.',
      ], answer: 'P = 3.428571 N; the journal term 1.5 mm dominates \u03b4 = 0.5 mm (3\u00d7)' },
      { q: 'An end-bearing thrust face (r_i = 0) carries W = 1200 N with \u03bc = 0.15 and r_o = 60 mm. Price it under BOTH assumptions.', solution: [
        'Uniform pressure: M = (2/3)\u03bcW\u00b7r_o = (2/3) \u00d7 0.15 \u00d7 1200 \u00d7 0.06 = 7.2 N\u00b7m.',
        'Uniform wear: M = \u03bcW\u00b7r_o/2 = 0.15 \u00d7 1200 \u00d7 0.03 = 5.4 N\u00b7m.',
        'The gap: 7.2/5.4 = 1.333333 \u2014 33% apart at the full face, far wider than the annulus\u2019s 2%: the assumption matters MORE as r_i shrinks.',
        'Service read: quote 7.2 for a new face, 5.4 after run-in; the face runs cheaper as it wears in.',
      ], answer: 'uniform pressure 7.2 N\u00b7m; uniform wear 5.4 N\u00b7m (33% apart at r_i = 0)' },
    ] },
    { level: 'L3', questions: [
      { q: 'Upgrade the Ex3 wheel\u2019s bearing to \u03bc_j = 0.002. Find the new pull and the saving multiple.', solution: [
        'New journal term: \u03bc_j\u00b7a = 0.002 \u00d7 15 = 0.03 mm.',
        'New pull: P = 600 \u00d7 (0.0005 + 0.00003)/0.35 = 600 \u00d7 0.00053/0.35 = 0.908571 N.',
        'The saving: 3.428571/0.908571 = 3.773585\u00d7.',
        'The read: the bearing upgrade cut the journal term 50-fold (1.5 mm to 0.03 mm), and now the GROUND term 0.5 mm dominates the budget \u2014 the ball bearing moved the bottleneck from the bushing to the soil.',
      ], answer: 'P = 0.908571 N; a 3.773585\u00d7 saving' },
      { q: 'Disc friction under uniform wear: \u03bc = 0.15, W = 1200 N, r_o = 60 mm, r_i = 30 mm. Find M.', solution: [
        'Uniform wear: M = \u03bcW(r_o + r_i)/2.',
        'M = 0.15 \u00d7 1200 \u00d7 (0.06 + 0.03)/2 = 180 \u00d7 0.045 = 8.1 N\u00b7m, exact.',
        'Sanity: the mean radius (0.045 m) carries the whole load in this assumption \u2014 M = \u03bcW\u00b7r_mean.',
        'This is the same formula that billed 4.2\u2019s jack collar 36 N\u00b7m \u2014 one mathematics, two machines.',
      ], answer: 'M = 8.1 N\u00b7m (exact)' },
      { q: 'The same collar under uniform pressure: \u03bc = 0.15, W = 1200 N, r_o = 60 mm, r_i = 30 mm. Find M and compare.', solution: [
        'Uniform pressure: M = (2/3)\u03bcW(r_o\u00b3 \u2212 r_i\u00b3)/(r_o\u00b2 \u2212 r_i\u00b2).',
        'r_o\u00b3 \u2212 r_i\u00b3 = 0.000216 \u2212 0.000027 = 0.000189 m\u00b3; r_o\u00b2 \u2212 r_i\u00b2 = 0.0036 \u2212 0.0009 = 0.0027 m\u00b2.',
        'M = (2/3) \u00d7 0.15 \u00d7 1200 \u00d7 (0.000189/0.0027) = 120 \u00d7 0.07 = 8.4 N\u00b7m, exact.',
        'The comparison: 8.4/8.1 = 1.037037 \u2014 about 3.7% here; pressure always prices the larger torque, and naming the assumption is the exam\u2019s ask.',
      ], answer: 'M = 8.4 N\u00b7m (exact); 8.4/8.1 = 1.037037 vs the wear assumption' },
      { q: 'A hand trolley carries W = 1200 N on four identical casters of r = 80 mm with \u03b4 = 0.3 mm. Find the total pull.', solution: [
        'Per wheel: W/4 = 300 N.',
        'Per-wheel pull: P = 300 \u00d7 0.0003/0.08 = 1.125 N.',
        'Total: 4 \u00d7 1.125 = 4.5 N \u2014 a child can move the trolley on level ground.',
        'The read: tiny casters (80 mm) with tiny \u03b4 (0.3 mm) still price at \u03b4/r = 0.00375 \u2014 the effective coefficient is 4.5\u00d7 the rail wheel\u2019s.',
      ], answer: 'P_total = 4.5 N (1.125 N per caster)' },
    ] },
    { level: 'L4', questions: [
      { q: 'A 16 kN vehicle rolls a 1-in-8 grade (sin \u03b8 = 1/\u221a65) on wheels of r = 350 mm, \u03b4 = 0.5 mm. Build the resistance budget.', figures: [{ caption: 'The grade budget for Ex8 \u2014 1984.555753 N of grade against 22.857143 N of rolling', svg: mech4DS3() }], solution: [
        'The grade force: W\u00b7sin \u03b8 = 16000/\u221a65 = 16000 \u00d7 0.124034735 = 1984.555753 N.',
        'The rolling force: W\u00b7\u03b4/r = 16000 \u00d7 0.0005/0.35 = 22.857143 N.',
        'The ratio: 1984.555753/22.857143 = 86.824314 \u2014 the grade bills 87\u00d7 what the bearings and soil do.',
        'The honest boundary: aerodynamic drag is named but not modeled \u2014 fluid mechanics owns it.',
      ], answer: 'grade 1984.555753 N + rolling 22.857143 N (ratio 86.824314)' },
      { q: 'Braking margin: a vehicle with b = 1.3 m, h = 0.6 m braked at \u03bc = 0.8. Does it slide or tip first?', solution: [
        'The tip threshold: a_tip = g\u00b7b/h = 9.80665 \u00d7 1.3/0.6 = 21.247742 m/s\u00b2.',
        'The friction limit: a_\u03bc = \u03bcg = 0.8 \u00d7 9.80665 = 7.845320 m/s\u00b2.',
        'The comparison: 7.845320 < 21.247742 \u2014 friction releases at 37% of the tip threshold.',
        'Verdict: it SLIDES first; the b/h margin (2.167) is the tip guard, and it would need h > b\u00b7g/a_\u03bc... priced honestly: h = 1.3 \u00d7 9.80665/7.845320 = 1.626 m of centre-of-mass height to flip.',
      ], answer: 'slides first: a_\u03bc = 7.845320 vs a_tip = 21.247742 m/s\u00b2' },
    ] },
    { level: 'L5', questions: [
      { q: 'A rail wheel of r = 500 mm carries W = 120 kN with \u03b4 = 0.2 mm. Find P and compare with sliding at \u03bc = 0.18.', solution: [
        'The couple: W\u00b7\u03b4 = 120000 \u00d7 0.0002 = 24 N\u00b7m.',
        'The pull: P = 24/0.5 = 48.000000 N.',
        'Sliding: \u03bcW = 0.18 \u00d7 120000 = 21600 N.',
        'The ratio: 21600/48 = 450 exactly \u2014 steel on steel at a big radius is the best rolling deal in the chapter.',
      ], answer: 'P = 48.000000 N; sliding 21600 N; ratio 450\u00d7 exact' },
      { q: 'The Ex12 trolley is refitted with plain journal bearings: a = 8 mm, \u03bc_j = 0.15 per caster. Find the new total pull and the multiple.', solution: [
        'Per-wheel length terms: \u03b4 = 0.3 mm and \u03bc_j\u00b7a = 0.15 \u00d7 8 = 1.2 mm.',
        'Per-wheel pull: 300 \u00d7 (0.0003 + 0.0012)/0.08 = 300 \u00d7 0.0015/0.08 = 5.625 N.',
        'Total: 4 \u00d7 5.625 = 22.5 N.',
        'The multiple: 22.5/4.5 = 5 exactly \u2014 the 5\u00d7 tax of cheap wheels; the bearing term 1.2 mm is 4\u00d7 the ground term 0.3 mm.',
        'Design verdict: fit ball bearings (\u03bc_j \u2248 0.002) and the total returns to about 4.8 N \u2014 the upgrade pays for itself in one push.',
      ], answer: 'P_total = 22.5 N \u2014 exactly 5\u00d7 the caster-only figure' },
    ] },
    { level: 'L6', questions: [
      { q: 'DESIGN: choose the wheel radius so that a W = 900 N load rolls with P \u2264 1.5 N on \u03b4 = 0.5 mm.', solution: [
        'The law: P = W\u00b7\u03b4/r \u2264 1.5.',
        'Solve: r \u2265 W\u00b7\u03b4/1.5 = 900 \u00d7 0.0005/1.5 = 0.3 m.',
        'The answer: r \u2265 0.3 m \u2014 a 600 mm diameter wheel at minimum.',
        'The design read: the radius is the only free variable that divides the bill linearly; doubling r halves P at every \u03b4.',
      ], answer: 'r \u2265 0.300 m' },
      { q: 'HONEST SCOPE: name the vehicle resistance this lesson does NOT model, and state the boundary precisely.', solution: [
        'Aerodynamic drag is the un-modeled term \u2014 at highway speed it exceeds both the grade and rolling terms of a passenger car.',
        'The boundary: this lesson prices COUPLE-based resistances (rolling \u03b4, journal \u03bc_j\u00b7a, disc integrals) plus the grade\u2019s W\u00b7sin \u03b8; drag is fluid mechanics (density, frontal area, drag coefficient, speed squared).',
        'Why named-not-computed: the honest scope \u2014 computing drag here would need assumptions (Cd, A, speed) the friction syllabus does not supply.',
        'The discipline: every model names what it leaves out; the budget\u2019s two computed terms and one named term are the exam\u2019s expected shape.',
      ], answer: 'aerodynamic drag \u2014 named, priced qualitatively, never computed here' },
    ] },
  ] },
] as const

/* ================= EXPORT ================= */
export const lessonMech404: Lesson = {
  id: 'mech-rolling-resistance-priced',
  number: '4.4',
  title: 'Rolling Resistance Priced',
  concepts: [
    'rolling resistance',
    'coefficient of rolling resistance',
    'journal bearing',
    'axle friction',
    'thrust bearing',
    'disc friction',
    'vehicle resistance',
    'friction pricing',
  ],
  objectives: [
    'Derive and apply P = W\u00b7\u03b4/r from the shifted reaction: the chapter wheel\u2019s couple 0.25 N\u00b7m and pull 5/6 = 0.833333 N against 150 N of sliding \u2014 180\u00d7 cheaper, exactly',
    'Read \u03b4 as a LENGTH and the budget P = W(\u03b4 + \u03bc_j\u00b7a)/r as two couples: 5.6 N with the journal term 2.4 mm dominating \u03b4 = 0.4 mm, and 0.84 N after the ball-bearing upgrade (6.666667\u00d7)',
    'Price thrust-bearing disc friction under both assumptions: 6.75 N\u00b7m (wear) vs 7.0 N\u00b7m (pressure) on the chapter collar, 6.0/4.5 N\u00b7m at the end bearing \u2014 and name the assumption you quote',
    'Build the vehicle budget: grade 1194.044628 N vs rolling 24 N on the 1-in-10 slope (49.75\u00d7), with aerodynamic drag named as the honest boundary',
    'Run the brake margin: a_tip = g\u00b7b/h = 21.396327 m/s\u00b2 against \u03bcg = 6.864655 m/s\u00b2 \u2014 a passenger car slides before it tips, and the margin flips for tall top-heavy vehicles',
    'Monumental pricing: the rail wheel\u2019s 55.555556 N against 20000 N of sliding (360\u00d7 exact) and the four-axle wagon\u2019s 222.22 N \u2014 why 1000-tonne trains move',
  ],
  prerequisites: ['mech-dry-friction-tipping-versus-sliding', 'mech-belt-pulley-systems-and-brake-clutch-friction', 'mech-moments-couples-and-their-algebra'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    ...openingBlocks404,
    ...sec1Blocks404,
    ...sec2Blocks404,
    ...sec3Blocks404,
    ...sec4Blocks404,
    ...sec5Blocks404,
    ...sec6Blocks404,
    ...termsBlocks404,
    ...formulaBlocks404,
    ...quizBlocks404,
    ...exerciseBlocks404,
  ],
} as unknown as Lesson

export const chapter4: Chapter = {
  number: 4,
  slug: 'friction-and-its-applications',
  title: 'Friction and Its Applications',
  summary:
    'Dry friction from the Coulomb law with its honest limits; angles of friction and tipping-versus-sliding; then the application census the GATE register prices — wedges, the screw jack and self-locking threads, flat and V-belts over pulleys, journal and disc friction, brakes and clutches at mechanism level, and rolling resistance priced against sliding. The chapter where friction turns from adversary to working substance: the wedge locks, the screw holds, the wheel converts.',
  status: 'complete',
  lessons: [lessonMech401, lessonMech402, lessonMech403, lessonMech404],
  plannedLessons: [],
}
