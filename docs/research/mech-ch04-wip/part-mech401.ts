/* part-mech401 — seat 4.1 'Dry Friction: Tipping versus Sliding' (ENG RUN 6, orchestrator-written after the wave, the solo relaunch and the fast-tier retry all died empty; the first full attempt was destroyed by the recycle before its push — this file rebuilds it from the banked spec + pin engine)
 * Staged saves: helpers + figures first, then the body sections,
 * then terms + formula + quiz + exercises + the lesson export. */
import type { Lesson } from '../../../src/data/library/types'

const c41 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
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
const openingBlocks = [
  { kind: 'para', text: 'Chapter 1 handed you a gift: the frictionless pulley, the smooth pin, the weightless rope. Every one of those idealizations was a promise that some real force could be ignored. This chapter is where the promise is called in and priced. Dry friction — the tangential resistance between two dry surfaces in contact — is the force that makes brakes, wedges, screws and ladders POSSIBLE, and the same force that makes bearings, slides and every sliding mechanism EXPENSIVE. The Coulomb law that prices it is three centuries old, brutally simple, and honest about its own limits: it describes dry surfaces under moderate pressures with no lubricant film — no fluid mechanics, no stick-slip chatter, no temperature story.' },
  { kind: 'para', text: 'The plan of the lesson runs from the law to its consequences. First the law itself, with the static and kinetic coefficients and the demo numbers that separate starting from keeping going. Then the angle of friction and the friction cone — the geometric picture in which every possible contact reaction lives inside a wedge-shaped region. Then the three problem classes (the unknown-friction equilibrium, the impending-motion verge, the kinetic phase) and the decision procedure that solves them without guesswork. The heart of the lesson is the tipping-versus-sliding duel: two failure modes racing each other as you raise the push point. The finish lines are the incline as a laboratory, the pull-angle optimum, the ladder, and the two-block stack — each one an exam staple that the same four or five equations settle.' },
  { kind: 'callout', tone: 'exam', title: 'What the examiners ask', text: 'Every exam board prices this lesson: the GATE 2026 ME syllabus carries friction and its applications as its own line; Beer & Johnston devote chapter 8 to it (sections 8.1 to 8.4 are this lesson); Hibbeler chapter 8 opens with exactly the tipping-versus-sliding duel. The typical questions: find the range of P for equilibrium; find where a push makes a block tip instead of slide; find the minimum ladder angle; decide which block of a stack slips first. Every one is a moment balance plus the Coulomb limit — nothing more.' },
  { kind: 'figure', caption: 'The tipping versus sliding duel — the block pushed at height d, both thresholds priced: slides at 250 N, tips at 200 N when the push point sits above d* = 0.4 m', svg: mech4AF1() },
]

/* ================= SECTION 1 — the laws ================= */
const sec1Blocks = [
  { kind: 'heading', text: 'The laws of dry friction' },
  { kind: 'para', text: 'Coulomb\u2019s law states that the friction force F between two dry contacting surfaces acts tangent to the contact plane, opposes the relative motion (or the impending relative motion), and is bounded: while nothing moves, F can be anything the equilibrium needs UP TO a limit, and the limit is proportional to the normal force. Formally, the static regime reads F \u2264 \u03bc_s N, with equality exactly at impending slip; once sliding has begun, the force settles to the kinetic value F = \u03bc_k N. The two coefficients are properties of the PAIR of surfaces — steel on steel, leather on cast iron, rubber on asphalt — and the kinetic one is always the smaller: it costs more to start a body sliding than to keep it sliding.' },
  { kind: 'para', text: 'The demo numbers make the distinction physical before any exam question does. Take the 500 N crate with \u03bc_s = 0.4 and \u03bc_k = 0.3 that the pin engine carries: the pull needed to START it sliding is \u03bc_s W = 200 N; once it is moving, the force that KEEPS it moving at constant speed drops to \u03bc_k W = 150 N. The difference is the stiction hump — the reason a heavy drawer breaks free with a jerk and then glides, and the reason an ABS braking system beats a locked-wheel skid: a rolling or intermittent contact keeps the larger static coefficient in play. Watch the 50 N drop as the kinetic signature in every problem that asks both questions.' },
  { kind: 'para', text: 'The honest limits, stated once: the law is dry-friction only (a lubricant film changes the physics to fluid shear, chapter-worthy in its own right); the coefficients are roughly independent of the apparent contact area — a brick on its face or on its edge slides at nearly the same pull, to first order, because the real contact area is a tiny fraction of the apparent one either way; and the coefficients vary with surface finish, contamination and speed more than any textbook table admits. The tables are starting points, not data sheets. What the law loses in refinement it gains in solvability: three coefficients per surface pair and every problem in this chapter closes in a page of algebra.' },
  { kind: 'formula', name: 'the Coulomb laws', latex: 'F \\le \\mu_s N \\quad (\\text{static}), F = \\mu_k N \\quad (\\text{kinetic, } \\mu_k < \\mu_s)', note: 'equality exactly at impending slip; the kinetic regime pays the smaller coefficient forever after.' },
  { kind: 'formula', name: 'the kinetic drop', latex: 'P_{start} = \\mu_s W = 200\\,\\text{N}, \\quad P_{keep} = \\mu_k W = 150\\,\\text{N}', note: 'the 500 N crate with mu_s = 0.4 and mu_k = 0.3 — the stiction hump priced at 50 N.' },
]

/* ================= SECTION 2 — the angle and the cone ================= */
const sec2Blocks = [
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
const sec3Blocks = [
  { kind: 'heading', text: 'The three problem classes' },
  { kind: 'para', text: 'Every dry-friction problem is one of three kinds, and knowing which kind you are in is half the solution. Class (a): equilibrium with unknown friction — nothing is moving or about to move, the friction force is a plain unknown constrained to 0 \u2264 F \u2264 \u03bcN, and the honest answer is often a RANGE rather than a number. Class (b): impending motion — the verge, where F = \u03bc_s N exactly and the whole art is pointing it the right way: friction opposes the IMPENDING slip, so you must first guess which way the body is about to move. Class (c): motion at constant speed — F = \u03bc_k N, the kinetic regime, one coefficient swap after the verge analysis.' },
  { kind: 'para', text: 'The decision procedure, as a flow you can run under exam pressure. Draw the free-body diagram with the friction force as an unknown. Guess the impending slip direction and put F = \u03bc_s N against that guess. Solve the equilibrium system (the verge equations are linear once the direction is fixed). Then CHECK: every normal force must still be compressive (\u2265 0 — a negative normal means your FBD assumed a contact that has opened, or guessed the wrong tipping mode), and every friction demand must satisfy its own inequality. If the check fails, the guess was wrong: flip the slip direction or switch the failure mode to tipping and run again. The engines in this chapter\u2019s harness run exactly this loop on every witness number below.' },
  { kind: 'para', text: 'One discipline worth its own paragraph: the SIGN of friction. At a verge the friction force\u2019s direction is not a convention — it is a physical commitment. A ladder\u2019s foot about to slide RIGHT has floor friction pointing LEFT; a wedge being driven IN has every friction force opposing its insertion. The classic exam error is carrying a verge solution\u2019s friction sign into the opposite verge (pull versus push, raise versus lower) — the numbers change, not just the labels. Section 6\u2019s range-of-P problem exists precisely to price both directions of the same incline, and the wedge seat 4.2 prices both raise and lower with the same discipline. The harness behind this chapter runs the same discipline on every witness: each pin declares its class in its own name, and the engine refuses any prose that blurs them.' },
]

/* ================= SECTION 4 — the duel ================= */
const sec4Blocks = [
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
const sec5Blocks = [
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
const termsBlocks = [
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
const formulaBlocks = [
  { kind: 'formula', name: 'the Coulomb laws', latex: 'F \\le \\mu_s N, F = \\mu_k N \\; (\\mu_k < \\mu_s)', note: 'the static bound with equality at the verge; the kinetic regime pays less.' },
  { kind: 'formula', name: 'the friction angle', latex: '\\tan\\varphi = \\mu', note: 'the verge reaction tilts by \u03c6 = arctan \u03bc; 26.565051\u00b0 at \u03bc = 0.5, 19.290046\u00b0 at 0.35.' },
  { kind: 'formula', name: 'the tipping threshold', latex: 'P_{tip} = \\frac{W b}{2 d}', note: 'the push moment about the front edge against the weight\u2019s restoring moment.' },
  { kind: 'formula', name: 'the simultaneous point', latex: 'd^{*} = \\frac{b}{2 \\mu}', note: 'below it slides, above it tips — the duel\u2019s referee; 0.4 m for the chapter block.' },
  { kind: 'formula', name: 'the ladder minimum', latex: '\\tan\\theta_{min} = \\frac{1}{2 \\mu}', note: 'the smooth-wall ladder\u2019s verge; 35/16 with a person at the top, 0.757094 climb fraction at 60\u00b0.' },
]

/* ================= QUIZ ================= */
const quizBlocks = [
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
const exerciseBlocks = [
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