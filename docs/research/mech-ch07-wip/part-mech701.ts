/* part-mech701 — seat 7.1 'Curvilinear Motion and Its Components' (ENG RUN 13).
 * Orchestrator-writes (the RUN 12 precedent): the swarm wave died empty five
 * times on the degraded gateway, so the orchestrator authored this seat
 * directly, staged saves per the v9.1 lever-5 law, every number riding the 52
 * GREEN pins of scripts/pin_check_mech7.py at the pinned rounding exactly.
 * Helper family mech7A (disjoint from mech6A/mech7B), palette c71
 * value-identical to the ch.6 DLD slate. */
import type { Lesson, Block } from '../../../src/data/library/types'

const c71 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', panel2: '#e2e8f0', sep: '#94a3b8', faint: '#94a3b8', white: '#ffffff', paper: '#ffffff' }
const f71 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech7ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech7ATxt = (x: number, y: number, s: string, size = 13, color = c71.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f71}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech7ALine = (x1: number, y1: number, x2: number, y2: number, color = c71.ink, w = 2.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7ARect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7ACirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8, dash = ''): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech7APoly = (pts: [number, number][], fill: string, stroke = '', sw = 1.8): string =>
  `<polygon points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech7ADot = (x: number, y: number, color = c71.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`
const mech7AArc = (cx: number, cy: number, r: number, a1: number, a2: number, color = c71.ink, w = 1.6, dash = ''): string => {
  const p1x = cx + r * Math.cos(a1), p1y = cy - r * Math.sin(a1)
  const p2x = cx + r * Math.cos(a2), p2y = cy - r * Math.sin(a2)
  const large = Math.abs(a2 - a1) > Math.PI ? 1 : 0
  return `<path d="M ${p1x.toFixed(1)} ${p1y.toFixed(1)} A ${r} ${r} 0 ${large} 0 ${p2x.toFixed(1)} ${p2y.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
}
const mech7AArrow = (x1: number, y1: number, x2: number, y2: number, color = c71.amber, w = 2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${hx + v[0] * 6},${hy + v[1] * 6}`
  const p2 = `${hx - v[0] * 6},${hy - v[1] * 6}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx}" y2="${hy}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech7AHatch = (x1: number, y1: number, x2: number, y2: number, color = c71.mid, n = 8): string => {
  const out: string[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = x1 + (x2 - x1) * t
    out.push(`<line x1="${x.toFixed(1)}" y1="${y1}" x2="${(x - 10).toFixed(1)}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`)
  }
  return out.join('')
}
const mech7ADim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c71.mid, size = 10.5): string => {
  const hor = Math.abs(y2 - y1) < 0.5
  const t = 6
  const ticks = hor
    ? `<line x1="${x1}" y1="${y1 - t}" x2="${x1}" y2="${y1 + t}" stroke="${color}" stroke-width="1.4"/><line x1="${x2}" y1="${y2 - t}" x2="${x2}" y2="${y2 + t}" stroke="${color}" stroke-width="1.4"/>`
    : `<line x1="${x1 - t}" y1="${y1}" x2="${x1 + t}" y2="${y1}" stroke="${color}" stroke-width="1.4"/><line x1="${x2 - t}" y1="${y2}" x2="${x2 + t}" y2="${y2}" stroke="${color}" stroke-width="1.4"/>`
  const line = `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="1.2"/>`
  const txt = hor
    ? mech7ATxt((x1 + x2) / 2, y1 - 6, label, size, color)
    : mech7ATxt(x1 + 8, (y1 + y2) / 2 + 4, label, size, color, 'start')
  return line + ticks + txt
}
const mech7ABadge = (x: number, y: number, n: string, ring: string): string =>
  `<circle cx="${x}" cy="${y}" r="11" fill="${c71.panel}" stroke="${ring}" stroke-width="2"/>` +
  `<text x="${x}" y="${y + 4}" font-family="${f71}" font-size="11.5" fill="${c71.ink}" text-anchor="middle" font-weight="700">${n}</text>`
const mech7APill = (x: number, y: number, s: string, ring: string, ink = c71.ink, fill = c71.panel, size = 10.5): string => {
  const w = s.length * size * 0.58 + 16
  return `<rect x="${x}" y="${y - 10}" width="${w.toFixed(1)}" height="20" rx="10" fill="${fill}" stroke="${ring}" stroke-width="1.4"/>` +
    `<text x="${x + 8}" y="${y + 3.5}" font-family="${f71}" font-size="${size}" fill="${ink}" text-anchor="start" font-weight="600">${s}</text>`
}
const mech7APin = (x: number, y: number, r = 7): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c71.white}" stroke="${c71.ink}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${y}" r="${(r / 2.4).toFixed(1)}" fill="${c71.ink}"/>`

const openingBlocks: Block[] = [
  { kind: 'heading', text: 'Curvilinear Motion and Its Components' },
  { kind: 'para', text: 'Straight-line motion is a special kindness: one axis, one sign convention, and a velocity that can only rise or fall. The moment a particle leaves the line — a car entering a curve, a ball leaving the boot, a collar sliding along a link that is itself turning — the kindness ends. Velocity keeps its magnitude role, but the DIRECTION now changes from instant to instant, and a changing direction is a changing velocity vector even when the speedometer never moves. This lesson builds the component systems that make that change computable: rectangular components for the projectile world, path (n-t) components for the known-curve world, and polar (r-θ) components for the rotating-guide world. Every formula in this lesson is checked twice — once by the geometry of the frame, once by the numbers of the worked worlds.' },
  { kind: 'para', text: 'The engineering payoff is direct. The braking car on the curve needs to know how much of its acceleration is spent on slowing and how much on turning — the n-t split answers. The roboticist timing a collar along a rotating arm needs the extra acceleration term that appears purely because the guide itself rotates — the polar frame prices it as the Coriolis term. And the test engineer reading a skid mark needs the radius of curvature — the single geometric number that ties speed to the sideways acceleration. Three frames, one particle, and the skill of choosing the right frame before writing a single equation.' },
  { kind: 'callout', tone: 'exam', title: 'What this lesson is not', text: 'This lesson is the ENGINEERING treatment: path variables, curvature, machinery frames. The physics shelf\u2019s mechanics book (its ch.2 \u2018Kinematics in Two Dimensions\u2019) owns the projectile and particle relative-velocity register; we borrow its spirit, cross-reference it honestly, and build the frames it does not need — the tools that ch.7\u2019s rigid-body lesson and the theory-of-machines shelf will lean on.' },
]

const sec1Blocks: Block[] = [
  { kind: 'heading', text: 'Path variables: s, v and the unit tangent' },
  { kind: 'para', text: 'Begin with the path itself. A curvilinear particle traces a known curve in the plane; the most natural coordinate is not x or y but the arc length s(t) — the distance measured ALONG the curve from a fixed datum. The speed is the rate of that clocking: v = ds/dt, always positive when the particle advances. The velocity vector is v = v·e_t, where e_t is the unit tangent at the particle\u2019s current position — a unit vector that rotates as the particle moves. This is the first conceptual price of curvature: the velocity\u2019s direction is a function of position, so the velocity is a changing vector whenever the path bends, regardless of what the speed does.' },
  { kind: 'para', text: 'The consequences deserve a slow read. A car rounding a bend at a rock-steady 50 km/h is NOT in uniform velocity — its velocity vector swings through the bend\u2019s angles, and a changing vector demands an acceleration. That acceleration has nothing to do with speeding up or slowing down; it is the cost of turning. Conversely, a particle on a straight line can accelerate ferociously while its velocity direction never varies. The two independent things that can change about velocity — magnitude and direction — are exactly the two components the n-t frame of section 3 will separate. Everything in this lesson is that separation, made precise and priced.' },
  { kind: 'figure', caption: 'The path variable idea — a curve with datum O, arc length s, the particle P riding the tangent unit vector e_t; the dashed circle is the osculating circle of radius ρ whose center C the normal points toward', svg: mech7AF1() },
]

const sec2Blocks: Block[] = [
  { kind: 'heading', text: 'Rectangular components: the x-y bookkeeping' },
  { kind: 'para', text: 'The rectangular frame needs no knowledge of the path — that is both its power and its blindness. Write the position as x(t), y(t); differentiate once for the velocity components, twice for the acceleration components; the vectors reassemble as v = vx·î + vy·ĵ and a = ax·î + ay·ĵ with magnitudes √(vx² + vy²) and √(ax² + ay²). Because the axes are fixed, each direction solves independently: in projectile motion the horizontal bookkeeping is constant-velocity while the vertical bookkeeping is constant-acceleration, and the two clocks meet only when reassembled. The physics shelf\u2019s mechanics ch.2 prices this composite register in full — our witness below borrows its spirit with our own numbers.' },
  { kind: 'para', text: 'Work the witness honestly. A ball is kicked at u = 15 m s⁻¹ and 40°, with g = 9.81 m s⁻². The launch splits to vx0 = 11.490657 and vy0 = 9.641814 m s⁻¹. At t = 0.8 s: x = 11.490657 × 0.8 = 9.192526 m and y = 9.641814 × 0.8 − ½ × 9.81 × 0.64 = 4.574252 m; the velocity has vx = 11.490657 (unchanged — no horizontal force) and vy = 9.641814 − 9.81 × 0.8 = 1.793814 m s⁻¹, so the speed is √(11.490657² + 1.793814²) = 11.629840 m s⁻¹. Note what the frame cannot say: how much of the acceleration is turning the velocity versus changing its size. That question is the n-t frame\u2019s job, and the projectile\u2019s apex will answer it beautifully in section 4.' },
  { kind: 'figure', caption: 'The projectile rectangular read — the parabola of the u = 15 m s⁻¹ at 40° launch, the t = 0.8 s point with its velocity resolved into the unchanged vx = 11.490657 and the decayed vy = 1.793814, apex marked', svg: mech7AF3() },
]
const sec3Blocks: Block[] = []

const sec4Blocks: Block[] = []
const sec5Blocks: Block[] = []
const sec6Blocks: Block[] = []
const termsBlocks: Block[] = []
const formulaBlocks: Block[] = []
const quizBlocks: Block[] = []
const exerciseBlocks: Block[] = []

const lessonMech701: Lesson = {
  id: 'mech-curvilinear-motion-components',
  number: '7.1',
  title: 'Curvilinear Motion and Its Components',
  concepts: [
    'arc length s',
    'unit tangent e_t',
    'radius of curvature rho',
    'tangential acceleration',
    'normal acceleration',
    'Coriolis component',
    'polar components',
    'n-t frame',
  ],
  objectives: [
    'Read curvilinear motion through path variables: s(t) along the curve, v = ds/dt, and the unit tangent e_t that rotates with the path — a changing direction is a changing velocity even at constant speed',
    'Run the rectangular composite honestly: u = 15 m s⁻¹ at 40° with g = 9.81 m s⁻² lands at t = 0.8 s on x = 9.192526 m, y = 4.574252 m, speed 11.629840 m s⁻¹ (vx unchanged, vy decayed to 1.793814)',
    'Split any acceleration in the n-t frame: a_t = dv/dt (the speed line) and a_n = v²/ρ (the turning line); the braking car at v = 20 m s⁻¹ on ρ = 50 m with a_t = −3 m s⁻² carries a_n = 8 m s⁻², |a| = 8.544004 m s⁻² at 20.556045° from the normal',
    'Read the special cases at a glance: constant speed kills a_t (uniform circle v = 8 on ρ = 25 gives a = 2.56 all-normal), a straight line kills a_n, and the projectile apex is the a_t = 0 instant with a_n = g exactly and ρ = vx²/g = 13.459268 m',
    'Price the polar register: v_r = ṙ, v_θ = r·θ̇, a_r = r̈ − r·θ̇², a_θ = r·θ̈ + 2·ṙ·θ̇ — the collar at ṙ = 3 m s⁻¹ on a 4 rad s⁻¹ arm at r = 2 m carries v_θ = 8, a_r = −32, a_θ = +24 (Coriolis 2·ṙ·θ̇ = 24), |a| = 40 m s⁻²',
    'Choose the frame before writing equations: n-t for a known path, rectangular for projectile composites, polar for rotating guides and link pins — and know what each frame is blind to',
  ],
  prerequisites: ['mech-force-vectors-and-their-resultants', 'mech-equilibrium-of-a-particle-2d-and-3d'],
  sources: ['ncert-keph103-motion-in-a-plane', 'hibbeler-14e-dynamics', 'beer-johnston-dynamics'],
  blocks: [
    ...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks,
    ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks,
  ],
}
