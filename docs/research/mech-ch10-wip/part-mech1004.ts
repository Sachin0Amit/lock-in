/* part-mech1004 — seat 10.4 'The Doorstep: from Rigid to Deformable' (ENG RUN 17, swarm seat).
 * The BOOK'S CLOSING LESSON. What the rigid model answered (one number per member — the 40 kN
 * tie is 40 kN), what it refused (σ, ε, δ — the deformable door on the witness rod A = 200 mm²,
 * F = 40 kN, E = 200 GPa, L = 2 m → 200 MPa / 0.001 / 2.000 mm), the vibration door (θ̈ + (g/L)θ = 0
 * IS ÿ + (k/m)y = 0; √(g/L) = 3.501785 vs √(k/m) = 14.1421 rad s⁻¹), the mechanism door (10.1's
 * crank-slider: Gruebler n = 4, j = 4 → 1 dof → one Lagrange equation), the variational door
 * (δ∫L dt = 0 — named honestly, not derived), and the whole-book census close. Every number rides
 * the 78 GREEN pins of scripts/pin_check_mech10.py at the pinned rounding exactly. Helper family
 * mech10D (disjoint from mech9A/mech9B/mech8A/mech8B/mech7A/mech7B), palette c94 per the seat
 * contract. STUDY-NEVER-REPRODUCE absolute: every witness, figure, quiz item and exercise below
 * is OUR OWN. */

/* ---------- local types (typed locally per the seat contract) ---------- */

type Mech10DBlock =
  | { kind: 'heading'; text: string }
  | { kind: 'para'; text: string }
  | { kind: 'callout'; tone: 'insight' | 'exam' | 'historical' | 'warn'; title: string; text: string }
  | { kind: 'example'; title: string; steps: string[] }
  | { kind: 'formula'; title: string; tex: string; note?: string }
  | { kind: 'terms'; title: string; items: { term: string; def: string }[] }
  | { kind: 'quiz'; title: string; items: { q: string; options: string[]; key: number; explain: string }[] }
  | { kind: 'exercises'; sets: { level: 'L1' | 'L2' | 'L3' | 'L4' | 'L5' | 'L6'; questions: { q: string; solution: string[]; answer: string; figures?: { caption: string; svg: string }[] }[] }[] }
  | { kind: 'figure'; caption: string; svg: string }

type Mech10DPart = {
  id: string
  number: string
  title: string
  concepts: string[]
  objectives: string[]
  prerequisites: string[]
  sources: string[]
  blocks: Mech10DBlock[]
}

/* ---------- helpers — family mech10D, palette c94 (disjoint per the chapter contract) ---------- */

const c94 = { ink: '#1e293b', mid: '#64748b', teal: '#059669', tealInk: '#334155', amber: '#d97706', orange: '#7c3aed', red: '#dc2626', green: '#2563eb', panel: '#e2e8f0', sep: '#94a3b8' }
const f94 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const mech10DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${Array.isArray(body) ? body.join('') : body}</svg>`
const mech10DTxt = (x: number, y: number, s: string, size = 12.5, color = c94.ink, anchor = 'middle', weight = '600'): string =>
  `<text${color === '#ffffff' ? '' : ' stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round"'} x="${x}" y="${y}" font-family="${f94}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const mech10DLine = (x1: number, y1: number, x2: number, y2: number, color = c94.ink, w = 2.2, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`
const mech10DRect = (x: number, y: number, w: number, h: number, fill: string, stroke = '', sw = 1.8, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10DZone = (x: number, y: number, w: number, h: number, fill: string, op = 0.12, rx = 0): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" opacity="${op}"/>`
const mech10DCirc = (cx: number, cy: number, r: number, fill: string, stroke = '', sw = 1.8): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"${stroke ? ` stroke="${stroke}" stroke-width="${sw}"` : ''}/>`
const mech10DArrow = (x1: number, y1: number, x2: number, y2: number, color = c94.ink, w = 2.2): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  const rad = (a * Math.PI) / 180
  const hx = x2 - 9 * Math.cos(rad), hy = y2 - 9 * Math.sin(rad)
  const v: [number, number] = [-Math.sin(rad), Math.cos(rad)]
  const p1 = `${(hx + v[0] * 6).toFixed(1)},${(hy + v[1] * 6).toFixed(1)}`
  const p2 = `${(hx - v[0] * 6).toFixed(1)},${(hy - v[1] * 6).toFixed(1)}`
  return `<line x1="${x1}" y1="${y1}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${color}"/>`
}
const mech10DBadge = (x: number, y: number, label: string, fill = c94.green): string => {
  const wpx = Math.max(30, label.length * 7.2 + 18)
  return `<rect x="${(x - wpx / 2).toFixed(1)}" y="${y - 11}" width="${wpx.toFixed(1)}" height="22" rx="11" fill="${fill}"/>` +
    `<text x="${x}" y="${y + 4.5}" font-family="${f94}" font-size="11" fill="#ffffff" text-anchor="middle" font-weight="700">${label}</text>`
}
const mech10DHatch = (x: number, y: number, w: number, color = c94.mid): string => {
  const out: string[] = [mech10DLine(x, y, x + w, y, color, 2.2)]
  for (let i = 0; i <= w; i += 9) out.push(mech10DLine(x + i, y, x + i - 6, y - 7, color, 1.3))
  return out.join('')
}
const mech10DDim = (x1: number, y1: number, x2: number, y2: number, label: string, color = c94.mid, off = 14): string => {
  const mx = (x1 + x2) / 2, my = (y1 + y2) / 2
  const vertical = Math.abs(x2 - x1) < Math.abs(y2 - y1)
  const lbl = vertical
    ? mech10DTxt(mx + 9, my + 4, label, 10.5, color, 'start')
    : mech10DTxt(mx, my - off, label, 10.5, color)
  return mech10DLine(x1, y1, x2, y2, color, 1.2) + mech10DCirc(x1, y1, 2.2, color) + mech10DCirc(x2, y2, 2.2, color) + lbl
}
const mech10DSpring = (x: number, y1: number, y2: number, color = c94.ink): string => {
  const n = 6, h = (y2 - y1 - 8) / n, amp = 10
  let d = `M ${x} ${y1} L ${x} ${y1 + 4}`
  for (let i = 0; i < n; i++) {
    const dir = i % 2 === 0 ? 1 : -1
    d += ` L ${x + dir * amp} ${y1 + 4 + h * (i + 0.5)} L ${x} ${y1 + 4 + h * (i + 1)}`
  }
  d += ` L ${x} ${y2}`
  return `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`
}

/* ==================== figure builders (computed from the pinned bank) ==================== */
/* F1 — the rigid-vs-deformable panel: the same 40 kN tie read two ways. */
const mech10DF1 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the same tie, read two ways', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'the rigid model answers one number per member; the deformable model asks what the member feels', 10, c94.mid))
  // panel A — the rigid read
  b.push(mech10DRect(30, 52, 680, 108, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(50, 74, 'THE RIGID READ', 12, c94.teal, 'start', '700'))
  b.push(mech10DTxt(50, 92, 'the whole story: the force it carries', 10.5, c94.mid, 'start'))
  b.push(mech10DRect(270, 88, 190, 20, c94.panel, c94.teal, 2))
  b.push(mech10DArrow(270, 98, 236, 98, c94.amber, 2.4))
  b.push(mech10DArrow(460, 98, 494, 98, c94.amber, 2.4))
  b.push(mech10DBadge(570, 98, '40 kN of tension', c94.teal))
  b.push(mech10DTxt(570, 126, 'the entire story', 10, c94.mid))
  b.push(mech10DTxt(370, 144, 'the rigid model refuses to ask: no stress, no strain, no stretch — one number is the entire story', 10.5, c94.mid))
  // panel B — the deformable read
  b.push(mech10DRect(30, 176, 680, 124, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(50, 198, 'THE DEFORMABLE READ', 12, c94.amber, 'start', '700'))
  b.push(mech10DTxt(50, 214, 'the same member, now asked what it feels', 10.5, c94.mid, 'start'))
  b.push(mech10DRect(50, 224, 130, 16, c94.panel, c94.amber, 2))
  b.push(mech10DArrow(50, 232, 34, 232, c94.amber, 2.2))
  b.push(mech10DArrow(180, 232, 204, 232, c94.amber, 2.2))
  b.push(mech10DTxt(50, 260, 'F = 40 kN', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(50, 278, 'A = 200 mm², E = 200 GPa, L = 2 m', 10.5, c94.mid, 'start'))
  b.push(mech10DLine(396, 218, 396, 282, c94.sep, 1.6))
  b.push(mech10DTxt(388, 254, 'the deformable chain', 10, c94.mid, 'end'))
  b.push(mech10DLine(396, 218, 406, 218, c94.sep, 1.6))
  b.push(mech10DLine(396, 250, 406, 250, c94.sep, 1.6))
  b.push(mech10DLine(396, 282, 406, 282, c94.sep, 1.6))
  b.push(mech10DBadge(480, 218, 'σ = F/A = 200 MPa', c94.amber))
  b.push(mech10DBadge(480, 250, 'ε = σ/E = 0.001', c94.green))
  b.push(mech10DBadge(480, 282, 'δ = εL = 2.000 mm', c94.red))
  return mech10DSvg(740, 312, 'The same tie read two ways: the rigid read shows a rod with arrows and one badge of forty kilonewtons of tension; the deformable read shows the same rod with a chain of three badges, stress two hundred megapascals, strain zero point zero zero one, elongation two point zero zero zero millimetres', b.join(''))
}
/* F2 — the σ/ε/δ anatomy: force → stress → strain → elongation on the witness rod. */
const mech10DF2 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the anatomy of the deformable chain', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'force → stress → strain → elongation: the chain the rigid model never runs', 10, c94.mid))
  // the hanging witness rod
  b.push(mech10DHatch(330, 58, 100, c94.mid))
  b.push(mech10DRect(374, 62, 22, 140, c94.panel, c94.ink, 2))
  b.push(mech10DArrow(385, 206, 385, 252, c94.amber, 2.6))
  b.push(mech10DTxt(398, 234, 'F = 40 kN', 11, c94.amber, 'start'))
  b.push(mech10DTxt(340, 88, 'A = 200 mm²', 10.5, c94.mid, 'end'))
  b.push(mech10DTxt(340, 106, 'E = 200 GPa', 10.5, c94.mid, 'end'))
  b.push(mech10DDim(412, 62, 412, 202, 'L = 2 m', c94.mid))
  // the chain badges with step notes
  b.push(mech10DBadge(170, 90, 'F = 40 kN', c94.green))
  b.push(mech10DArrow(170, 103, 170, 117, c94.mid, 1.6))
  b.push(mech10DBadge(170, 130, 'σ = F/A = 200 MPa', c94.amber))
  b.push(mech10DArrow(170, 143, 170, 157, c94.mid, 1.6))
  b.push(mech10DTxt(250, 134, 'divide by the area', 10, c94.mid, 'start'))
  b.push(mech10DBadge(170, 170, 'ε = σ/E = 0.001', c94.green))
  b.push(mech10DArrow(170, 183, 170, 197, c94.mid, 1.6))
  b.push(mech10DTxt(250, 174, 'compare with E', 10, c94.mid, 'start'))
  b.push(mech10DBadge(170, 210, 'δ = εL = 2.000 mm', c94.red))
  b.push(mech10DTxt(250, 214, 'scale by the length', 10, c94.mid, 'start'))
  b.push(mech10DTxt(370, 284, 'the honest scale: δ = 2.000 mm hides inside a 2 m rod — invisible to the eye, exact on the ledger', 10.5, c94.mid))
  return mech10DSvg(740, 300, 'The deformable chain anatomy: a hanging rod labelled area two hundred square millimetres, stiffness two hundred gigapascals and length two metres under a forty kilonewton load; a badge chain on the left prices force to stress, stress to strain and strain to elongation', b.join(''))
}
/* F3 — the vibration prototype pair: pendulum and spring-mass, one mathematics. */
const mech10DF3 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'one mathematics, two costumes', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'the pendulum and the spring-mass share the same ODE anatomy', 10, c94.mid))
  // pendulum (left)
  b.push(mech10DHatch(120, 74, 60, c94.mid))
  b.push(mech10DLine(150, 84, 150, 168, c94.sep, 1.4, '4 4'))
  b.push(mech10DLine(150, 84, 186.6, 152.9, c94.ink, 2.4))
  b.push(`<path d="M 150 108 A 24 24 0 0 1 161.2 105.1" fill="none" stroke="${c94.mid}" stroke-width="1.4"/>`)
  b.push(mech10DCirc(186.6, 152.9, 11, c94.teal))
  b.push(mech10DCirc(150, 84, 4, c94.ink))
  b.push(mech10DTxt(158, 118, 'θ', 10.5, c94.mid))
  b.push(mech10DTxt(128, 128, 'L = 0.8 m', 10.5, c94.ink, 'end'))
  b.push(mech10DTxt(206, 165, 'm = 2 kg', 10.5, c94.ink, 'start'))
  // spring-mass (right)
  b.push(mech10DHatch(560, 74, 60, c94.mid))
  b.push(mech10DSpring(590, 78, 148, c94.ink))
  b.push(mech10DRect(566, 148, 48, 36, c94.panel, c94.amber, 2, 3))
  b.push(mech10DTxt(620, 160, 'm = 2 kg', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(620, 178, 'k = 400 N m⁻¹', 10.5, c94.ink, 'start'))
  b.push(mech10DArrow(545, 100, 545, 200, c94.green, 1.8))
  b.push(mech10DTxt(537, 155, 'y', 10.5, c94.green, 'end'))
  // the ODE cards
  b.push(mech10DRect(60, 208, 300, 44, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(210, 234, 'd²θ/dt² + (g/L)θ = 0', 13, c94.ink, 'middle', '700'))
  b.push(mech10DRect(380, 208, 300, 44, '#ffffff', c94.panel, 1.6, 8))
  b.push(mech10DTxt(530, 234, 'd²y/dt² + (k/m)y = 0', 13, c94.ink, 'middle', '700'))
  b.push(mech10DTxt(370, 234, '↔', 15, c94.amber, 'middle', '700'))
  b.push(mech10DTxt(370, 268, 'one inertia term + one restoring term — the same mathematics in two costumes', 10.5, c94.mid))
  // the frequency badges
  b.push(mech10DBadge(150, 300, '√(g/L) = 3.501785 rad s⁻¹', c94.teal))
  b.push(mech10DTxt(150, 322, 'T = 1.7943 s,  f = 0.5573 Hz', 10, c94.mid))
  b.push(mech10DBadge(590, 300, '√(k/m) = 14.1421 rad s⁻¹', c94.amber))
  b.push(mech10DTxt(590, 322, 'T = 0.4443 s', 10, c94.mid))
  return mech10DSvg(740, 330, 'The vibration prototype pair: a pendulum of length zero point eight metres and a hanging spring-mass, with their equations shown as twin cards joined by a double arrow, and frequency badges three point five zero one seven eight five and fourteen point one four two one radians per second', b.join(''))
}
/* F4 — the shelf map: where the doorstep hands the reader on. */
const mech10DF4 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the shelf map — where the doorstep hands the reader on', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'the engineering shelf reads left to right; this book is its foundation stone', 10, c94.mid))
  b.push(mech10DBadge(92, 50, 'this book', c94.amber))
  // the five shelf boxes
  const bx = [50, 184, 318, 452, 586]
  b.push(mech10DZone(bx[0], 92, 104, 56, c94.teal, 0.12))
  b.push(mech10DRect(bx[0], 92, 104, 56, 'none', c94.teal, 2))
  for (let i = 1; i < 5; i++) b.push(mech10DRect(bx[i], 92, 104, 56, '#ffffff', c94.sep, 1.6))
  b.push(mech10DTxt(bx[0] + 52, 116, 'engineering', 10.5, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(bx[0] + 52, 132, 'mechanics', 10.5, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(bx[1] + 52, 116, 'strength of', 10.5, c94.ink))
  b.push(mech10DTxt(bx[1] + 52, 132, 'materials', 10.5, c94.ink))
  b.push(mech10DTxt(bx[2] + 52, 116, 'theory of', 10.5, c94.ink))
  b.push(mech10DTxt(bx[2] + 52, 132, 'machines', 10.5, c94.ink))
  b.push(mech10DTxt(bx[3] + 52, 116, 'machine', 10.5, c94.ink))
  b.push(mech10DTxt(bx[3] + 52, 132, 'design', 10.5, c94.ink))
  b.push(mech10DTxt(bx[4] + 52, 116, 'thermodynamics', 10.5, c94.ink))
  b.push(mech10DTxt(bx[4] + 52, 132, 'the shelf widens', 10.5, c94.mid))
  for (let i = 0; i < 4; i++) b.push(mech10DArrow(bx[i] + 104, 120, bx[i + 1], 120, c94.mid, 2))
  b.push(mech10DBadge(167, 78, 'door 1', c94.red))
  b.push(mech10DBadge(301, 78, 'doors 2 + 3', c94.red))
  b.push(mech10DBadge(435, 78, 'then', c94.sep))
  b.push(mech10DBadge(569, 78, 'then', c94.sep))
  // the legend
  b.push(mech10DTxt(60, 176, 'door 1 — the deformable door: Strength of Materials picks up at σ = F/A (Sec 2)', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 196, 'door 2 — the vibration door: Theory of Machines\u2019 vibrations chapters own the prototype ODE (Sec 3)', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 216, 'door 3 — the mechanism door: Theory of Machines\u2019 linkage dynamics, the crank-slider\u2019s 1 dof (Sec 4)', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 236, 'the variational door — the mathematics shelf\u2019s arc: δ∫L dt = 0, named in Sec 5', 10.5, c94.ink, 'start'))
  b.push(mech10DTxt(60, 256, 'machine design and thermodynamics wait beyond — the shelf climbs on', 10.5, c94.mid, 'start'))
  b.push(mech10DTxt(370, 284, 'each door is a refusal of the rigid model — the refusals ARE the map', 11, c94.tealInk, 'middle', '700'))
  return mech10DSvg(740, 300, 'The shelf map: five book boxes reading engineering mechanics, strength of materials, theory of machines, machine design and thermodynamics, with arrows labelled door one and doors two plus three showing where this book hands the reader on', b.join(''))
}
/* F5 — the whole-book spine: ten chapters re-walked. */
const mech10DF5 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the whole-book spine — ten chapters, one mechanic', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'what each chapter added, as the closing census re-walks it', 10, c94.mid))
  const rows: { ch: string; title: string; add: [string, string]; color: string }[] = [
    { ch: 'ch.1', title: 'The Statics Frame', add: ['the free-body diagram is born', 'vectors and particle equilibrium'], color: c94.green },
    { ch: 'ch.2', title: 'Moments and Rigid-Body Equilibrium', add: ['moments and couples priced', 'distributed loads folded in'], color: c94.green },
    { ch: 'ch.3', title: 'Structural Analysis', add: ['trusses by joints and sections', 'frames and machines read'], color: c94.green },
    { ch: 'ch.4', title: 'Friction and Its Applications', add: ['tipping vs sliding; wedges, screws', 'belts, brakes, clutches, rolling'], color: c94.green },
    { ch: 'ch.5', title: 'Centroids and Moments of Inertia', add: ['centroids by composite parts', 'second moments, parallel axis'], color: c94.green },
    { ch: 'ch.6', title: 'Virtual Work', add: ['equilibrium by imagined work', 'the dof language enters statics'], color: c94.orange },
    { ch: 'ch.7', title: 'Kinematics of Particles and Rigid Bodies', add: ['curvilinear components', 'plane-motion velocity construction'], color: c94.teal },
    { ch: 'ch.8', title: 'Kinetics: Force and Acceleration', add: ['F = ma beside the free-body', 'angular momentum, gyroscopic glance'], color: c94.teal },
    { ch: 'ch.9', title: 'Work, Energy and Impulse-Momentum', add: ['the work-energy engine', 'impulse-momentum, linear + angular'], color: c94.teal },
    { ch: 'ch.10', title: 'Lagrange\u2019s Equations and the Doorstep', add: ['generalised coordinates; Lagrange', 'the synthesis and the three doors'], color: c94.amber },
  ]
  rows.forEach((r, i) => {
    const y = 58 + i * 48
    b.push(mech10DZone(70, y, 460, 40, r.color, i === 9 ? 0.14 : 0.1, 6))
    b.push(mech10DRect(70, y, 460, 40, 'none', r.color, 1.4, 6))
    b.push(mech10DTxt(60, y + 25, r.ch, 11, c94.mid, 'end'))
    b.push(mech10DTxt(82, y + 25, r.title, 11.5, c94.ink, 'start', '700'))
    b.push(mech10DTxt(545, y + 15, r.add[0], 10, c94.mid, 'start', '400'))
    b.push(mech10DTxt(545, y + 30, r.add[1], 10, c94.mid, 'start', '400'))
    if (i < 9) b.push(mech10DArrow(300, y + 42, 300, y + 46, r.color, 1.6))
  })
  b.push(mech10DTxt(370, 552, 'the census this lesson closes: every chapter priced its question honestly — the doors ask the next ones', 10.5, c94.tealInk))
  return mech10DSvg(740, 560, 'The whole-book spine: ten stacked chapter bands from the statics frame through moments, structural analysis, friction, centroids and inertia, virtual work, kinematics, kinetics, work energy and impulse-momentum, ending at Lagrange and the doorstep, each band with what it added', b.join(''))
}
/* F6 — the closing register chart: answered, refused, opened. */
const mech10DF6 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(370, 22, 'the closing register — answered, refused, opened', 14, c94.tealInk, 'middle', '700'))
  b.push(mech10DTxt(370, 40, 'what ten chapters bought, and the doors the refusals open', 10, c94.mid))
  b.push(mech10DTxt(185, 62, 'WHAT THE RIGID MODEL ANSWERED', 11.5, c94.teal, 'middle', '700'))
  b.push(mech10DTxt(555, 62, 'WHAT THE DOORSTEP OPENS', 11.5, c94.amber, 'middle', '700'))
  const left: [string, string][] = [
    ['one number per member', 'the 40 kN tie: 40 kN, whole story'],
    ['reactions and internal forces', 'joints, sections, virtual work'],
    ['motion by four engines', 'Newton · energy · momentum · Lagrange'],
    ['coordinates and dof', 'the count that tames mechanisms'],
  ]
  const right: [string, string][] = [
    ['σ = F/A, ε = σ/E, δ = εL', 'how the member feels its load'],
    ['one ODE prototype, two costumes', 'the vibration door, Sec 3'],
    ['1 dof → one equation', 'the mechanism door, Sec 4'],
    ['δ∫L dt = 0, named', 'the variational door, Sec 5'],
  ]
  left.forEach((row, i) => {
    const y = 74 + i * 52
    b.push(mech10DZone(40, y, 290, 44, c94.teal, 0.08, 6))
    b.push(mech10DRect(40, y, 290, 44, 'none', c94.teal, 1.4, 6))
    b.push(mech10DTxt(185, y + 18, row[0], 11, c94.ink, 'middle', '700'))
    b.push(mech10DTxt(185, y + 34, row[1], 10, c94.mid, 'middle', '400'))
    b.push(mech10DZone(410, y, 290, 44, c94.amber, 0.08, 6))
    b.push(mech10DRect(410, y, 290, 44, 'none', c94.amber, 1.4, 6))
    b.push(mech10DTxt(555, y + 18, right[i][0], 11, c94.ink, 'middle', '700'))
    b.push(mech10DTxt(555, y + 34, right[i][1], 10, c94.mid, 'middle', '400'))
    b.push(mech10DArrow(334, y + 22, 406, y + 22, c94.mid, 1.8))
  })
  b.push(mech10DTxt(370, 296, 'the refused questions were never failures — they were the shelf map all along', 11, c94.tealInk, 'middle', '700'))
  return mech10DSvg(740, 320, 'The closing register chart: four rows pairing what the rigid model answered on the left with what the doorstep opens on the right, joined by arrows, ending with the variational principle named', b.join(''))
}
/* Solution figure S1 — the crank-slider dof census (for the L4 linkage exercise). */
const mech10DSol1 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(240, 20, 'the crank-slider dof census — n = 4 links, j = 4 joints', 11.5, c94.tealInk, 'middle', '700'))
  // the linkage at theta = 50 degrees
  b.push(mech10DLine(60, 200, 255, 200, c94.sep, 1.4, '5 4'))
  b.push(mech10DLine(300, 200, 320, 200, c94.sep, 1.4, '5 4'))
  b.push(mech10DLine(90, 200, 132.4, 149.4, c94.amber, 2.6))
  b.push(mech10DLine(132.4, 149.4, 277.5, 200, c94.ink, 2.6))
  b.push(mech10DRect(261, 184, 32, 32, '#ffffff', c94.ink, 2, 3))
  b.push(mech10DLine(250, 176, 310, 176, c94.sep, 1.4))
  b.push(mech10DLine(250, 224, 310, 224, c94.sep, 1.4))
  b.push(mech10DLine(60, 214, 120, 214, c94.mid, 2.2))
  for (let i = 0; i <= 60; i += 9) b.push(mech10DLine(60 + i, 214, 60 + i - 6, 221, c94.mid, 1.2))
  b.push(mech10DCirc(90, 200, 4, c94.ink))
  b.push(mech10DCirc(132.4, 149.4, 4, c94.amber))
  b.push(mech10DCirc(277.5, 200, 4, c94.amber))
  b.push(mech10DTxt(80, 192, 'O', 10.5, c94.ink, 'end'))
  b.push(mech10DTxt(132.4, 138, 'A', 10.5, c94.ink))
  b.push(mech10DTxt(96, 176, 'r = 0.10 m', 10, c94.amber, 'end'))
  b.push(mech10DTxt(200, 152, 'l = 0.30 m', 10, c94.amber))
  b.push(mech10DTxt(116, 190, 'θ = 50°', 10, c94.amber, 'start'))
  b.push(mech10DTxt(240, 240, 'joints: ground pin, pin A, pin B, the slider-guide pair — j = 4', 10, c94.mid))
  // the count column
  b.push(mech10DBadge(400, 60, 'F = 1 dof', c94.teal))
  b.push(mech10DTxt(340, 92, 'n = 4 links:', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 106, 'frame, crank, rod, slider', 10, c94.mid, 'start'))
  b.push(mech10DTxt(340, 130, 'j = 4 joints:', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 144, 'O, A, B, slider-guide', 10, c94.mid, 'start'))
  b.push(mech10DTxt(340, 168, 'F = 3(n−1) − 2j', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 182, '= 3×3 − 8 = 1', 10, c94.teal, 'start', '700'))
  b.push(mech10DTxt(340, 206, 'one coordinate θ', 10, c94.ink, 'start'))
  b.push(mech10DTxt(340, 220, 'drives everything', 10, c94.mid, 'start'))
  b.push(mech10DBadge(240, 262, 'the 10.1 closure: θ = 50° → x = 0.3543 m', c94.amber))
  return mech10DSvg(480, 284, 'The crank slider linkage drawn at fifty degrees with its four joints marked and a side column showing the Gruebler count of one degree of freedom', b.join(''))
}
/* Solution figure S2 — one swing, four engines (for the L5 census-recital exercise). */
const mech10DSol2 = (): string => {
  const b: string[] = []
  b.push(mech10DTxt(240, 20, 'one swing, four engines — the 10.2 witness re-read', 11.5, c94.tealInk, 'middle', '700'))
  // the swing
  b.push(mech10DHatch(60, 50, 60, c94.mid))
  b.push(mech10DLine(90, 60, 122, 110, c94.ink, 2.4))
  b.push(mech10DCirc(122, 110, 9, c94.teal))
  b.push(mech10DCirc(90, 60, 3.5, c94.ink))
  b.push(mech10DTxt(108, 74, 'θ₀ = 20°', 10, c94.amber, 'start'))
  b.push(mech10DTxt(66, 92, 'L = 0.8 m', 10, c94.ink, 'end'))
  b.push(mech10DTxt(98, 130, 'm = 2 kg', 10, c94.ink, 'start'))
  // the four engine chips
  b.push(mech10DBadge(205, 56, 'NEWTON', c94.red))
  b.push(mech10DTxt(260, 60, 'α = −(g/L) sin 20° = −4.1940 rad s⁻²', 10, c94.ink, 'start'))
  b.push(mech10DBadge(205, 96, 'ENERGY', c94.green))
  b.push(mech10DTxt(260, 100, 'v = 0.9729 m s⁻¹ from E = 0.9466 J', 10, c94.ink, 'start'))
  b.push(mech10DBadge(205, 136, 'IMPULSE', c94.orange))
  b.push(mech10DTxt(260, 140, 'not needed — no collision, no pulse', 10, c94.ink, 'start'))
  b.push(mech10DBadge(205, 176, 'LAGRANGE', c94.amber))
  b.push(mech10DTxt(260, 180, 'EOM: d²θ/dt² + 12.2625 θ = 0', 10, c94.ink, 'start'))
  b.push(mech10DTxt(240, 216, 'all four read the same swing — the engines audit each other', 10.5, c94.mid))
  b.push(mech10DBadge(240, 240, 'linearized at 20°: −4.2804 vs −4.1940 — 2.06 percent over', c94.red))
  return mech10DSvg(480, 260, 'A pendulum released at twenty degrees beside four engine chips naming the Newton acceleration, the energy speed, the unused impulse engine and the Lagrange equation of motion', b.join(''))
}

/* ==================== blocks ==================== */

const openingBlocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'The Doorstep — the Book\u2019s Last Lesson' },
  { kind: 'para', text: 'This is the last lesson of the book — the page where the rigid-body mechanic, having answered everything it can answer, stands at the edge of its own territory and points outward. Ten chapters have built one machine: a way of taking an engineered body — a truss, a brake, a flywheel, a mechanism — and pricing its forces and its motion with numbers a stranger can check. The machine works. But it works by an act of deliberate simplification that the first chapter made and this book has kept quietly ever since: every body was declared RIGID. The shape never changes, the members carry forces without feeling them, the geometry is frozen while the loads are lived. That declaration bought the whole book — and it also drew the book\u2019s border. This lesson walks to that border, names what the rigid model answered, names what it refused, and opens the doors the refusal points to.' },
  { kind: 'para', text: 'Begin with the honest summary. What the rigid model ANSWERED: one number per member. The tie of chapter 3 carries 40 kN — and in the rigid model, 40 kN is not the first fact about the tie but the ENTIRE fact. No area, no material, no stretch: the model asks only how much force flows through the member, and it answers with one number, honestly priced. Around that economy the ten chapters stacked their instruments: force vectors and the free-body diagram, the algebra of moments and couples, trusses by joints and sections, friction in its four honest applications, centroids and second moments, virtual work, kinematics, the kinetic diagram, the energy and momentum ledgers, and — in this chapter — Lagrange\u2019s coordinates, which let the whole statics-and-dynamics machine run on the fewest possible variables.' },
  { kind: 'para', text: 'What the rigid model REFUSED is just as exact a list, and every refusal is a door. Ask the rigid tie what it FEELS — the intensity of the load on its material — and the model has no area to divide by: the question is unanswerable inside it. Ask how far the tie stretches, and the model has no length that lengthens. Ask how the member vibrates when plucked, and the model has no restoring term to swing on. Ask how a mechanism\u2019s links move under a drive, and the model\u2019s methods grind against constraint forces the arithmetic never wanted. Each refusal opens a door: the deformable door into Strength of Materials, the vibration door and the mechanism door into Theory of Machines — and beneath all three runs the deep corridor of the variational principle, where the mathematics shelf takes over.' },
  { kind: 'para', text: 'The lesson runs its own census before the book\u2019s. Sections 1 and 2 close the rigid account and open the deformable door on a single witness rod; Section 3 matches the pendulum and the spring-mass as one mathematics; Section 4 reads the crank-slider\u2019s one degree of freedom as the mechanism door; Section 5 names the variational principle honestly and stops; Section 6 re-walks all ten chapters one page each, draws the shelf map, and closes the register — what \u201chonestly priced\u201d meant across the whole run. The formulas are few, the numbers are few, and every one of them has already been earned: this lesson recycles the book\u2019s own witnesses for their final appearance.' },
  { kind: 'callout', tone: 'insight', title: 'The refusal is the map', text: 'A closing lesson could apologize for the rigid model\u2019s limits. This one prices them instead: each refusal is not a defect but an ADDRESS. σ, ε and δ live at the start of Strength of Materials; the prototype ODE lives in the Theory of Machines\u2019 vibrations chapters; the one-dof equation lives in its linkage dynamics; δ∫L dt = 0 lives on the mathematics shelf. The book ends by telling the reader exactly where everything it did NOT teach is kept — which is what a doorstep is for.' },
]

const sec1Blocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'What the Rigid Model Answered' },
  { kind: 'para', text: 'The rigid model\u2019s greatest economy was concentration of the story. In chapter 3\u2019s trusses, a whole member — its material, its cross-section, its length — collapses into a single arrow with a single number: 40 kN of tension. The tie is 40 kN. That one number answered the builder\u2019s first question (will the arrangement stand?), the joint\u2019s question (what must each connection hold?), and the determinacy census\u2019s question (is the counting closed?). What it never answered — because the model never asked — is anything about the member\u2019s insides. The rigid model is a bookkeeping of force FLOW, and force flow is genuinely most of statics.' },
  { kind: 'para', text: 'The census of the whole book, named quickly: chapter 1 forged the instrument — force vectors, their resultants, and the free-body diagram, one body at a time, with the particle\u2019s equilibrium ΣF = 0 in components. Chapter 2 taught the turning ledger — moments, couples, Varignon\u2019s theorem — and folded distributed loads into their resultants. Chapter 3 took the instrument into structure: trusses by joints and by sections, the zero-force rules, the determinacy census, frames and machines with their multi-force members. Chapter 4 priced friction — tipping against sliding, wedges and the screw jack, belts and brakes and clutches, rolling resistance. Chapter 5 measured the bodies themselves: centroids by composite parts, the theorems of Pappus-Guldinus, second moments and the parallel-axis theorem, principal axes. Each chapter kept the same contract: one diagram, one census, numbers a stranger can audit.' },
  { kind: 'para', text: 'Then the book learned to move. Chapter 6 closed statics with virtual work — equilibrium from imagined displacements, reactions that do no work retiring from the arithmetic, and, quietly, the degree-of-freedom language this chapter has grown into dynamics. Chapter 7 built kinematics: curvilinear components for particles, the velocity constructions of general plane motion for rigid bodies. Chapter 8 put mass into the picture — the kinetic diagram beside the free-body, ma distributed honestly, angular momentum with its gyroscopic glimpse. Chapter 9 traded instants for ledgers: the work-energy engine pricing speed against position, the impulse-momentum engine pricing speed against time, both linear and angular. Chapter 10 rebuilt everything on generalized coordinates — constraints counted, degrees of freedom named, Lagrange\u2019s equations writing whole mechanisms as one equation per dof, and 10.3\u2019s synthesis showing the same Atwood answering 0.430683 m s⁻² through four engines at once.' },
  { kind: 'para', text: 'Read as one sentence: the rigid model answered every question that can be asked of a body whose shape never changes — what forces flow, how it turns, how it moves, how its motion is ledged. That is the achievement the shelf\u2019s next books assume. It is also the ceiling this lesson walks to.' },
]

const sec2Blocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'What It Refused — the Deformable Door' },
  { kind: 'para', text: 'Now hand the rigid model\u2019s favourite witness a question it cannot answer. The tie from Section 1 — 40 kN of tension, rigidly read — is a steel rod: cross-section A = 200 mm², length L = 2 m, Young\u2019s modulus E = 200 GPa. The rigid model stops at 40 kN, and stops correctly: within its declaration, that is everything. The deformable model lifts the declaration. The rod has an area, so the force has an intensity: σ = F/A = 40,000 N ÷ 200 mm² = 200 MPa — stress, the number the material itself feels on every square millimetre. The material has a stiffness, so the intensity has a strain: ε = σ/E = 200 ÷ 200,000 = 0.001 — dimensionless, one part in a thousand. The rod has a length, so the strain has a stretch: δ = εL = 0.001 × 2,000 mm = 2.000 mm. Three numbers, one chain, and the door stands open.' },
  { kind: 'para', text: 'Figure 1 draws the same tie twice. Left: the rigid read — one number, the whole story, the model refusing to ask more. Right: the deformable read — the same 40 kN running down the chain into σ, then ε, then δ, each step priced from data the rigid model never carried. Nothing about the rigid answer changes; the deformable model does not contradict 40 kN, it TRANSLATES it into what the member feels.' },
  { kind: 'figure', caption: 'Figure 1 — the same tie, read two ways: the rigid read prices one number (40 kN of tension); the deformable read runs the chain σ = F/A = 200 MPa → ε = σ/E = 0.001 → δ = εL = 2.000 mm.', svg: mech10DF1() },
  { kind: 'para', text: 'Figure 2 stretches the chain into an anatomy: force to stress by dividing the area, stress to strain by dividing the stiffness, strain to elongation by multiplying the length. Each arrow is one honest operation, each result carries its units — N mm⁻² for stress (which is MPa), no units at all for strain, millimetres for the give. The chain is the whole of Strength of Materials\u2019 first chapter, and the witness rod runs it end to end: 40 kN in, 200 MPa, 0.001, 2.000 mm out.' },
  { kind: 'figure', caption: 'Figure 2 — the deformable chain\u2019s anatomy: force → stress (÷ area) → strain (÷ E) → elongation (× length), priced on the witness rod.', svg: mech10DF2() },
  { kind: 'example', title: 'The witness rod, priced end to end', steps: [
    'Read the data: A = 200 mm², F = 40 kN = 40,000 N, E = 200 GPa = 200,000 MPa, L = 2 m = 2,000 mm.',
    'Stress first: σ = F/A = 40,000 ÷ 200 = 200 N mm⁻² = 200 MPa — the intensity the steel feels on every square millimetre.',
    'Then strain: ε = σ/E = 200 ÷ 200,000 = 0.001 — dimensionless; one part in a thousand of the rod\u2019s length.',
    'Then the give: δ = εL = 0.001 × 2,000 mm = 2.000 mm — the rod grows by two millimetres under load.',
    'Check the chain backwards: ε = δ/L = 2.000 ÷ 2,000 = 0.001 ✓; σ = Eε = 200,000 × 0.001 = 200 MPa ✓ — the loop closes.',
    'Name the meanings: stress is intensity (does the material yield?), strain is shape change per length, elongation is the member\u2019s honest give — three questions the rigid model structurally cannot ask.',
  ] },
  { kind: 'callout', tone: 'warn', title: 'Never quote σ from a rigid model', text: 'The classic overreach of a closing chapter would be to say \u201cthe tie carries 40 kN, therefore the stress is high\u201d. A rigid model has NO area, NO modulus and NO length that changes — any stress, strain or elongation quoted from a rigid read is invented, not priced. σ = F/A needs the member\u2019s A; ε = σ/E needs its E; δ = εL needs its L. If the data carries only forces and angles, the deformable door is SHUT — say so, and keep the rigid answer honest by leaving it a force.' },
  { kind: 'para', text: 'The door has an address. Strength of Materials — the shelf\u2019s next book, named here as this one closes — begins its first chapter exactly where the chain begins: stress from force and area, strain from stress and stiffness, elongation from strain and length. Everything this book froze, that book thaws: bending, torsion, shear, buckling, all of it grows from the same three-number chain the witness rod just walked. The rigid model answered the flow of force; the deformable model answers the FEELING of force — and safety lives in the feeling: the margin between 200 MPa and the steel\u2019s yield is the tie\u2019s real warrant.' },
]

const sec3Blocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'The Vibration Door' },
  { kind: 'para', text: 'The second refusal opens on motion that repeats. Take the 10.2 pendulum — m = 2 kg on a light string L = 0.8 m — and run Lagrange\u2019s engine one more time. The generalized coordinate is θ; the kinetic energy is ½mL²θ̇², the potential is mgL(1−cosθ); Lagrange\u2019s equation hands over mL²θ̈ + mgL sinθ = 0. Linearize honestly — sinθ ≈ θ for small swings, the approximation 10.2 priced at a 0.771 percent period error at 0.35 rad — and the equation collapses to θ̈ + (g/L)θ = 0. Now set it beside the 10.2 spring-mass — m = 2 kg on k = 400 N m⁻¹ — whose equation reads ÿ + (k/m)y = 0. Look at the pair: SAME MATHEMATICS. One inertia term, one restoring term, one square-root frequency.' },
  { kind: 'para', text: 'The witnesses confirm it numerically. The pendulum: ω = √(g/L) = √12.2625 = 3.501785 rad s⁻¹, period T = 2π/ω = 1.7943 s, f = 0.5573 Hz. The spring-mass: ω = √(k/m) = √200 = 14.1421 rad s⁻¹, period T = 0.4443 s. Different numbers — one swings slow and grand, the other hums — but the anatomy is identical: divide the restoring strength by the inertia and take the square root. The pendulum IS a spring-mass whose stiffness is gravity tuned by length; the spring-mass is a pendulum whose gravity is a coiled wire. Linearized Lagrange did not merely solve two systems — it revealed they are ONE system wearing two costumes.' },
  { kind: 'para', text: 'Figure 3 hangs the two costumes side by side and names the shared anatomy: the inertia term on the left of each equation, the restoring term on the right of each coefficient, the double arrow between the cards declaring the match. Under each, its own frequency badge — 3.501785 rad s⁻¹ for the pendulum, 14.1421 rad s⁻¹ for the spring-mass — the same square-root anatomy carrying two different tunings.' },
  { kind: 'figure', caption: 'Figure 3 — the vibration prototype pair: the pendulum and the spring-mass share one ODE anatomy — √(g/L) = 3.501785 vs √(k/m) = 14.1421 rad s⁻¹.', svg: mech10DF3() },
  { kind: 'example', title: 'Matching the prototypes', steps: [
    'Pendulum first: θ̈ + (g/L)θ = 0 with g/L = 9.81 ÷ 0.8 = 12.2625 — so ω = √12.2625 = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz.',
    'Spring-mass second: ÿ + (k/m)y = 0 with k/m = 400 ÷ 2 = 200 — so ω = √200 = 14.1421 rad s⁻¹, T = 0.4443 s.',
    'Map the anatomy: ÿ or θ̈ is the inertia face; (g/L) or (k/m) is the restoring face; ω² is restoring ÷ inertia in BOTH.',
    'Check the clock: the pendulum\u2019s period does not care about m (the mass cancelled in 10.2 and cancels here); the spring-mass\u2019s does — the difference lives inside the restoring term, not the mathematics ✓.',
    'Hence: one prototype — ÿ + ω²y = 0 — with ω² = g/L or k/m; the vibration chapters of Theory of Machines build damping and forcing on exactly this skeleton.',
  ] },
  { kind: 'para', text: 'The door has an address too: the vibrations chapters of Theory of Machines — the shelf\u2019s third book — open on precisely this prototype and spend their chapters teaching it to misbehave usefully: damping that spends the ledger, forcing that pumps it, resonance that pours energy in at the worst possible rate. This book stops at the honest prototype; the door names where the rest is kept. And the honesty chip stays pinned: the linearization that made the match is exact only at vanishing swings — at 20° the linearized acceleration read runs 2.06 percent over (−4.2804 against the exact −4.1940), and the period undersells by 0.771 percent at 0.35 rad. The prototype is a door, not the room.' },
]

const sec4Blocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'The Mechanism Door' },
  { kind: 'para', text: 'The third refusal is about MOVING GEOMETRY. The 10.1 crank-slider — crank r = 0.10 m, rod l = 0.30 m, frame, slider — carried n = 4 links and j = 4 joints, and Gruebler\u2019s count F = 3(n−1) − 2j = 9 − 8 = 1 priced it at ONE degree of freedom: the crank angle θ fixes everything. The closure equation x = r cosθ + √(l² − r² sin²θ) turns θ into the piston position — at θ = 50°, φ = 14.7942° and x = 0.3543 m. One input, whole mechanism. That one-coordinate structure is exactly what Lagrange\u2019s equation drinks: the mechanism\u2019s dynamics can be written as ONE equation in θ, with the three joints\u2019 constraint forces — the rod\u2019s tension, the guide\u2019s normal reactions — retiring themselves the way virtual work taught reactions to retire in chapter 6.' },
  { kind: 'para', text: 'Price the alternative honestly. Newton\u2019s route to the same dynamics draws the kinetic diagram beside the free-body for EACH link — the crank (rotating), the rod (general plane motion), the piston (translating) — then couples them through the joint forces the diagrams share. Doable, as chapter 8 proved; but three bodies mean nine equations with a constraint algebra on top, and the joints\u2019 forces — often the LEAST interesting numbers in the problem — must be carried the whole way. Lagrange\u2019s route spends the closure once and writes one equation of motion; the retired forces never enter. That trade — coordinates and energy in, constraint algebra out — is the mechanism door\u2019s whole mechanism.' },
  { kind: 'example', title: 'The crank-slider\u2019s one-equation read', steps: [
    'Count the door\u2019s hinges: n = 4 links, j = 4 joints — F = 3(4−1) − 2×4 = 1 dof; θ is the one coordinate.',
    'Close the geometry: x = r cosθ + √(l² − r² sin²θ); at θ = 50°: r cosθ = 0.0642788, the root = 0.2900548 — x = 0.3543 m, with φ = 14.7942° from sinφ = (r/l) sinθ.',
    'Write the dynamics: one Lagrange run on θ — the crank\u2019s and rod\u2019s inertias fold into a single effective term and the equation reads M(θ)·θ̈ + terms in θ̇² = drive torque — one equation, no joint forces anywhere in it.',
    'Check against the rigid statics instinct: the same 1 dof that made 10.1\u2019s position problem solvable makes the dynamics solvable — the count IS the promise ✓.',
    'Hence: the mechanism door opens because dof counting (10.1) and Lagrange\u2019s equation (10.2) aim at the same target — one coordinate, one equation, the retired forces paying for nothing.',
  ] },
  { kind: 'para', text: 'The door\u2019s address: Theory of Machines again — its linkage chapters (four-bars, slider-cranks, quick-return mechanisms), its gear trains and cam profiles, all live on the pipeline this chapter built: count the dof, choose the coordinates, let Lagrange write the motion. The shelf\u2019s third book is where the crank-slider stops being a witness and becomes a working machine.' },
]

const sec5Blocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'The Variational Door' },
  { kind: 'para', text: 'One paragraph, honestly spent. Beneath Lagrange\u2019s equations lies a deeper statement: δ∫L dt = 0 — the true motion is the one that makes the time-integral of the Lagrangian STATIONARY against every imagined variation of the path between two fixed endpoints. Lagrange\u2019s equations FLOW from that principle; this book used the equations and named the principle, deriving neither from the deeper ground. That is a scope, not a shortcut: the variational arc — why nature\u2019s bookkeeping takes this stationary form, and what Hamilton\u2019s and Jacobi\u2019s hands made of it — belongs to the mathematics shelf (Mathematical Methods for Engineering), and the reader now walks in carrying the equations the principle explains. The doorstep\u2019s last door opens onto mathematics itself.' },
  { kind: 'formula', title: 'The variational principle (named, not derived)', tex: '\\delta \\int_{t_1}^{t_2} L\\,\\mathrm{d}t = 0', note: 'the deeper statement Lagrange\u2019s equations flow from — one honest paragraph in Sec 5, the derivation on the mathematics shelf\u2019s arc.' },
  { kind: 'callout', tone: 'historical', title: '1788 — the Mécanique analytique', text: 'Joseph-Louis Lagrange published the Mécanique analytique in 1788 — the book that rebuilt mechanics on equations instead of diagrams, its preface famously promising that not a single figure would be found in its pages. The analytic tradition this book\u2019s last chapter stands in begins there: mechanics as algebra with units, coordinates chosen freely, constraints folded out of the arithmetic. Hamilton\u2019s principle and the variational arc came later and explained WHY the equations worked; the engineering shelf this volume sits on is the tradition\u2019s practical wing. The doorstep is a historical address as much as a curricular one.' },
]

const sec6Blocks: Mech10DBlock[] = [
  { kind: 'heading', text: 'The Whole-Book Census' },
  { kind: 'para', text: 'The book closes the way it opened: with a census. What follows re-walks all ten chapters, one page each — not to summarize (each chapter\u2019s own register already did that) but to hand the finished instrument to the reader one last time, part by part. Figure 4 draws the spine; the paragraphs under it are the walk.' },
  { kind: 'figure', caption: 'Figure 4 — the whole-book spine: ten chapters re-walked, each with the instrument it added.', svg: mech10DF5() },
  { kind: 'para', text: 'Chapter 1 — The Statics Frame. The free-body diagram: the engineer\u2019s first instrument. One body, isolated; every force named, species by species; ΣF = 0 in components for the particle, in 2D and 3D. Force vectors and their resultants gave the grammar; W = mg tied weight to the second law; the three laws of Newton were stated and immediately put to work. The chapter\u2019s discipline — draw the boundary, count the census, solve — is the book\u2019s discipline in miniature.' },
  { kind: 'para', text: 'Chapter 2 — Moments and Rigid-Body Equilibrium. The turning ledger: moment of a force about a point, the determinant form, Varignon\u2019s theorem as the component route made honest, couples and their free algebra, the moment about an axis. Then distributed loads folded into resultants — the wavy reality of pressure made solvable. Rigid-body equilibrium stood on the two conditions ΣF = 0 and ΣM = 0, and the free-body diagram grew from a particle skill into a machine skill.' },
  { kind: 'para', text: 'Chapter 3 — Structural Analysis. The instrument applied to structures: trusses solved joint by joint and sliced by sections, the two zero-force rules reading members for free, the determinacy census closing the count before any algebra, frames and machines breaking at their multi-force members. Every member got its one number — the economy this lesson began from.' },
  { kind: 'para', text: 'Chapter 4 — Friction and Its Applications. The imperfect world, priced: dry friction with tipping set against sliding, wedges and the screw jack trading force for turns, the capstan law and its belt-brake-clutch family, rolling resistance named and costed. Friction\u2019s honesty — an inequality that bites only at the verge — taught the book its first live boundary.' },
  { kind: 'para', text: 'Chapter 5 — Centroids, Centre of Gravity and Moments of Inertia. Measuring the bodies themselves: centroids by composite parts, the theorems of Pappus-Guldinus turning areas into volumes, second moments of area with the parallel-axis theorem, products of inertia and principal axes. The chapter banked the geometry every dynamics ledger later drew on — the rod\u2019s mL²/3 and the disc\u2019s ½mR² were minted here.' },
  { kind: 'para', text: 'Chapter 6 — Virtual Work. Statics\u2019 elegant end: equilibrium from imagined displacements, the workless-reaction register retiring supports from the arithmetic, machines and linked bodies solved as one moving census, the potential-energy reading folding conservative forces out. Quietly, the chapter taught the degree-of-freedom language — the seed this chapter\u2019s Lagrange grew.' },
  { kind: 'para', text: 'Chapter 7 — Kinematics of Particles and Rigid Bodies. Motion before force: curvilinear components (path, normal-tangential, radial-transverse) for particles; the velocity constructions — instant centres, velocity diagrams — for rigid bodies in general plane motion. The chapter built the geometry of motion that every kinetics engine assumes.' },
  { kind: 'para', text: 'Chapter 8 — Kinetics: Force and Acceleration. Mass enters: the kinetic diagram drawn beside the free-body, ma distributed for translation and rotation, the falling rod\u2019s α = (3g/2L) sinθ previewed and the gyroscopic glimpse of angular momentum. The chapter is Newton\u2019s own — the engine this lesson\u2019s census keeps first among four.' },
  { kind: 'para', text: 'Chapter 9 — Work, Energy and Impulse-Momentum. The ledgers: work-energy pricing speed against position with the honest KE audit, impulse-momentum pricing speed against time through pulses no one can record — linear and angular — with conservation as the special case where the ledger\u2019s column empties. The four-engine census found two of its four engines here.' },
  { kind: 'para', text: 'Chapter 10 — Lagrange\u2019s Equations and the Doorstep. The rebuild: generalized coordinates and constraints, the dof counts (the pendulum\u2019s 1, the crank-slider\u2019s 1, the five-bar\u2019s 2), Lagrange\u2019s equations derived from virtual work and worked on the witnesses — the pendulum\u2019s ω = 3.501785 rad s⁻¹, the spring-mass\u2019s 14.1421, the Atwood\u2019s a = 0.430683 m s⁻² with its retired tensions — then 10.3\u2019s synthesis: four formulations, one mechanics, and the honesty chip (the small-angle period undersells by 0.771 percent at 0.35 rad) carried to the end. This lesson is the chapter\u2019s last door.' },
  { kind: 'para', text: 'Walked, the book shows its shape: five chapters of statics, one of virtual work, three of dynamics, one of coordinates and doors — each layer finishing what the last left open. Figure 5 draws where the shape hands over: the shelf map.' },
  { kind: 'figure', caption: 'Figure 5 — the shelf map: the engineering shelf reads left to right; door 1 opens into Strength of Materials, doors 2 and 3 into Theory of Machines, and the variational arc waits on the mathematics shelf.', svg: mech10DF4() },
  { kind: 'para', text: 'Figure 6 closes the register in one chart: the rigid model\u2019s answers on the left, the doors the refusals opened on the right, and the doorstep between them. It is the whole lesson — and the whole book — in one glance.' },
  { kind: 'figure', caption: 'Figure 6 — the closing register: what the rigid model answered, and what each refusal opened.', svg: mech10DF6() },
  { kind: 'para', text: 'The register behind the whole run — what \u201chonestly priced\u201d meant, chapter by chapter: every number carried its units and its rounding (the pins were checked by script before the prose was written); every model declared its scope and its refusal (the rigid rod was rigid ON PURPOSE, the small angle small ON PURPOSE, the non-holonomic paragraph honest about the deep water it avoided); every engine was cross-checked against another (energy against Lagrange, momentum against the ramp areas, Lagrange against Newton on the same Atwood); and every hand-off was named — the next book, the third book, the mathematics shelf. That discipline is the book\u2019s actual subject: mechanics as a craft of checkable numbers.' },
  { kind: 'callout', tone: 'exam', title: 'The doorstep on the exam', text: 'The exam register this book serves (the GATE ME syllabus names Lagrange\u2019s equation explicitly, beside the whole rigid arc) asks the doorstep\u2019s three reads over and over: a dof count by Gruebler (the crank-slider\u2019s 1 dof, the five-bar\u2019s 2), a single Lagrange equation for a one-dof system (price ω and T from the prototype anatomy), and — the strength-of-materials opener — σ, ε, δ on a rod in one chain. The census is the revision map: one number per member (statics), the ODE prototype (vibrations), the one-equation mechanism (machines). Revise the witnesses, not the chapters.' },
  { kind: 'para', text: 'The last word belongs to the doorstep itself. A rigid-body mechanic is not a smaller version of the whole subject; it is the honest first volume of it — the volume that earns the reader\u2019s trust by refusing to guess what it cannot price. The three doors stand open: the deformable door, where the tie finally feels its 40 kN as 200 MPa and gives 2.000 mm; the vibration door, where the pendulum and the spring-mass confess they are one mathematics; the mechanism door, where one coordinate drives one equation through one machine. Behind them the variational corridor runs down to the mathematics shelf. The reader leaves the way every honest book should: told exactly what was learned, exactly what was refused, and exactly where the rest is kept.' },
]

const termsBlocks: Mech10DBlock[] = [
  { kind: 'terms', title: 'The doorstep register', items: [
    { term: 'stress', def: 'force per area, σ = F/A — the deformable model\u2019s first number; intensity, not total. The witness rod reads 200 MPa.' },
    { term: 'strain', def: 'dimensionless deformation per unit length, ε = σ/E on Hooke\u2019s law; the witness rod reads 0.001.' },
    { term: 'deformation', def: 'the body\u2019s honest give — here the axial elongation δ = εL = 2.000 mm; the rigid model refuses to price it.' },
    { term: 'linearization', def: 'replacing sinθ by θ for small swings — the honest approximation that turns Lagrange\u2019s pendulum equation into the vibration prototype; priced at 2.06 percent over at 20°.' },
    { term: 'variational principle', def: 'the statement that the true motion makes δ∫L dt = 0 stationary — the deeper form Lagrange\u2019s equations flow from; named here, derived on the mathematics shelf.' },
    { term: 'degree of freedom', def: 'the number of independent coordinates that fix a configuration — the crank-slider carries 1; each dof costs one Lagrange equation.' },
  ] },
]

const formulaBlocks: Mech10DBlock[] = [
  { kind: 'formula', title: 'Normal stress', tex: '\\sigma = \\dfrac{F}{A}', note: 'force per area — the 40 kN tie on 200 mm² reads 200 MPa; the door Strength of Materials opens with.' },
  { kind: 'formula', title: 'Strain', tex: '\\varepsilon = \\dfrac{\\sigma}{E}', note: 'stress over stiffness, dimensionless — 200 MPa on E = 200 GPa reads 0.001.' },
  { kind: 'formula', title: 'Elongation', tex: '\\delta = \\varepsilon\\,L', note: 'the member\u2019s give — 0.001 × 2 m = 2.000 mm; the number the rigid model refused.' },
  { kind: 'formula', title: 'The vibration prototype pair', tex: '\\ddot{\\theta} + \\dfrac{g}{L}\\,\\theta = 0 \\quad\\leftrightarrow\\quad \\ddot{y} + \\dfrac{k}{m}\\,y = 0', note: 'one anatomy, two costumes — ω = √(g/L) = 3.501785 and ω = √(k/m) = 14.1421 rad s⁻¹; the Theory of Machines vibrations seed.' },
]

const quizBlocks: Mech10DBlock[] = [
  { kind: 'quiz', title: 'Check yourself — 10.4', items: [
    { q: 'The rigid model has read a truss tie as 40 kN of tension. What is the WHOLE story the rigid model can tell about that member?',
      options: ['the member force alone — 40 kN of tension, one number', 'the force plus the stress of 200 MPa', 'the force plus the elongation of 2.000 mm', 'the force, the strain and the vibration frequency', 'nothing — a rigid model cannot read a tie at all'],
      key: 0,
      explain: 'The rigid model\u2019s economy is one number per member: the force it carries. Stress, strain and elongation need the deformable model — its area A, its stiffness E, its length L — which the rigid model does not own and cannot ask about.' },
    { q: 'The witness rod: A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m. What does the deformable model ADD to the rigid answer?',
      options: ['nothing — 40 kN remains the entire story', 'σ = 400 MPa and nothing else', 'ε = 0.01 with δ = 0.2 mm', 'σ = F/A = 200 MPa, ε = σ/E = 0.001, δ = εL = 2.000 mm', 'δ = 2.000 m — the rod doubles in length'],
      key: 3,
      explain: 'Run the chain honestly: σ = 40,000 N ÷ 200 mm² = 200 MPa; ε = 200 ÷ 200,000 = 0.001; δ = 0.001 × 2,000 mm = 2.000 mm. The wrong options slip a factor of two or confuse millimetres with metres — the classic doorstep slips.' },
    { q: 'The pendulum obeys θ̈ + (g/L)θ = 0 and the hanging spring-mass obeys ÿ + (k/m)y = 0. What is the honest reading of the pair?',
      options: ['the same mathematics twice — one prototype (inertia + restoring terms) in two costumes', 'two unrelated equations that happen to look alike', 'the pendulum is nonlinear, the spring-mass is linear — nothing matches', 'the pendulum equation is wrong; only the spring-mass one is valid', 'the two match only when g happens to equal k/m numerically'],
      key: 0,
      explain: 'Both are one-inertia-plus-one-restoring prototypes: ω = √(g/L) = 3.501785 and ω = √(k/m) = 14.1421 rad s⁻¹ share the same square-root anatomy. Linearized Lagrange IS the vibration prototype — the match is structural, not numeric.' },
    { q: 'The 10.1 crank-slider carries n = 4 links and j = 4 joints. Gruebler\u2019s count F = 3(n−1) − 2j prices how many degrees of freedom?',
      options: ['2', '1', '3', '0', '4'],
      key: 1,
      explain: 'F = 3(4−1) − 2×4 = 9 − 8 = 1: one generalized coordinate (the crank angle θ) drives the whole mechanism, so Lagrange writes its dynamics as one equation. Count the links again if a different key looks tempting — the frame counts.' },
    { q: 'δ∫L dt = 0 — what did this book claim about the variational principle?',
      options: ['it derived it from Newton\u2019s laws in full', 'it named it honestly as the deeper form Lagrange\u2019s equations flow from — one paragraph, no derivation', 'it used it to compute stresses in the truss members', 'it proved Lagrange\u2019s equations are wrong without it', 'it derived the elongation formula from it'],
      key: 1,
      explain: 'The doorstep names the principle and stops: the time-integral of L made stationary gives Lagrange\u2019s equations, but the derivation lives on the mathematics shelf\u2019s variational arc. Honesty about scope is the book\u2019s closing discipline.' },
  ] },
]

const exerciseBlocks: Mech10DBlock[] = [
  { kind: 'exercises', sets: [
    { level: 'L1', questions: [
      { q: 'A steel tie rod carries an axial pull F = 40 kN. Its cross-section is A = 160 mm², its length L = 1.2 m, and the steel\u2019s E = 200 GPa. Price the member\u2019s deformable story: σ, ε and δ.',
        solution: ['Split: the deformable chain — force to stress, stress to strain, strain to stretch.',
          'Take: σ = F/A = 40,000 N ÷ 160 mm² = 250 N mm⁻² = 250 MPa.',
          'So: ε = σ/E = 250 ÷ 200,000 = 0.00125 — dimensionless.',
          'Now: δ = εL = 0.00125 × 1,200 mm = 1.500 mm.',
          'Check: the chain runs backwards — ε = δ/L = 1.5/1200 = 0.00125 ✓, and σ = Eε = 200,000 × 0.00125 = 250 MPa ✓.',
          'Hence: σ = 250 MPa, ε = 0.00125, δ = 1.500 mm.'],
        answer: 'σ = 250 MPa; ε = 0.00125; δ = 1.500 mm' },
      { q: 'An aluminium rod of A = 500 mm² and L = 1.0 m carries F = 70 kN; aluminium\u2019s E = 70 GPa. Price σ, ε and δ — and say which number lands on the chapter\u2019s steel witness exactly.',
        solution: ['Split: same chain, softer material — E = 70,000 MPa now.',
          'Take: σ = F/A = 70,000 ÷ 500 = 140 MPa.',
          'So: ε = σ/E = 140 ÷ 70,000 = 0.002 — softer E doubles the strain at 0.7 of the steel\u2019s stress.',
          'Now: δ = εL = 0.002 × 1,000 mm = 2.000 mm.',
          'Check: the witness steel rod also read δ = 2.000 mm — a shorter, softer rod at higher stress stretches the SAME ✓.',
          'Hence: σ = 140 MPa, ε = 0.002, δ = 2.000 mm — the elongation matches the witness exactly.'],
        answer: 'σ = 140 MPa; ε = 0.002; δ = 2.000 mm (δ matches the witness rod)' },
      { q: 'A brass rod: A = 300 mm², F = 36 kN, E = 90 GPa, L = 1.8 m. Price the chain and verify one link of it backwards.',
        solution: ['Split: the chain again — σ, then ε, then δ.',
          'Take: σ = F/A = 36,000 ÷ 300 = 120 MPa.',
          'So: ε = σ/E = 120 ÷ 90,000 = 0.0013333.',
          'Now: δ = εL = 0.0013333 × 1,800 mm = 2.400 mm.',
          'Check backwards: ε = δ/L = 2.4/1800 = 0.0013333 ✓, and σ = Eε = 90,000 × 0.0013333 = 120 MPa ✓.',
          'Hence: σ = 120 MPa, ε = 0.0013333, δ = 2.400 mm.'],
        answer: 'σ = 120 MPa; ε = 0.0013333; δ = 2.400 mm' },
    ] },
    { level: 'L2', questions: [
      { q: 'The chapter\u2019s witness rod (A = 200 mm², F = 40 kN, E = 200 GPa) is re-forged at L = 4 m — twice as long, everything else the same. Which of σ, ε, δ change, and to what?',
        solution: ['Split: ask which formula each quantity lives in.',
          'Take: σ = F/A = 40,000 ÷ 200 = 200 MPa — force and area never met the length; UNCHANGED.',
          'So: ε = σ/E = 200 ÷ 200,000 = 0.001 — strain is intensity, not length; UNCHANGED.',
          'Now: δ = εL = 0.001 × 4,000 mm = 4.000 mm — DOUBLED: the stretch buys strain × length.',
          'Check: two 2 m witness rods in series each give 2.000 mm — 4.000 mm total ✓ (series stiffness halves).',
          'Hence: σ = 200 MPa and ε = 0.001 stand; δ = 4.000 mm.'],
        answer: 'σ = 200 MPa (same); ε = 0.001 (same); δ = 4.000 mm (doubled)' },
      { q: 'Rod P: A = 200 mm², E = 200 GPa, L = 2 m. Rod Q: A = 400 mm², E = 70 GPa, L = 1.4 m. Price each rod\u2019s axial stiffness AE/L and the elongation of each under the same 40 kN pull.',
        solution: ['Split: the member-as-spring read — axial stiffness k = AE/L.',
          'Take P: AE = 200 × 200,000 = 4×10⁷ N; k_P = 4×10⁷ ÷ 2,000 = 20,000 N mm⁻¹.',
          'Take Q: AE = 400 × 70,000 = 2.8×10⁷ N; k_Q = 2.8×10⁷ ÷ 1,400 = 20,000 N mm⁻¹.',
          'So: δ = F ÷ k = 40,000 ÷ 20,000 = 2.000 mm for BOTH rods — a dead heat.',
          'Check: P is stiffer material (E 2.86×), Q is fatter (A 2×) and shorter (L 0.7×) — the three factors conspire to equality ✓.',
          'Hence: k_P = k_Q = 20,000 N mm⁻¹; δ = 2.000 mm each — the same spring wearing two coats.'],
        answer: 'AE/L = 20,000 N mm⁻¹ for both; δ = 2.000 mm each' },
      { q: 'An unknown one-dof system reduces to the prototype ÿ + 25y = 0. Read its ω and T, and name which term is the inertia face and which the restoring face.',
        solution: ['Split: match against the prototype ÿ + (k/m)y = 0.',
          'Take: ω² = 25, so ω = 5 rad s⁻¹.',
          'So: T = 2π/ω = 2π/5 = 1.2566 s.',
          'Now: the ÿ coefficient (here 1) is the inertia face; the 25 is the restoring face — here k/m = 25.',
          'Check: f = 1/T = 0.7958 Hz, and ω = 2πf = 5 ✓ — the loop closes.',
          'Hence: ω = 5 rad s⁻¹, T = 1.2566 s; inertia in the ÿ coefficient, restoring in the 25.'],
        answer: 'ω = 5 rad s⁻¹; T = 1.2566 s; inertia = 1 (on ÿ), restoring = 25 (= k/m)' },
    ] },
    { level: 'L3', questions: [
      { q: 'The 10.2 pendulum witness: m = 2 kg on a light string L = 0.8 m. Write its small-angle ODE by Lagrange\u2019s route and price ω, T and f.',
        solution: ['Split: Lagrange with θ — T = ½mL²θ̇², V = mgL(1−cosθ).',
          'Take: d/dt(mL²θ̇) − (−mgL sinθ) = 0 → mL²θ̈ + mgL sinθ = 0.',
          'So: linearize honestly (sinθ ≈ θ) → θ̈ + (g/L)θ = 0, with g/L = 9.81 ÷ 0.8 = 12.2625.',
          'Now: ω = √12.2625 = 3.501785 rad s⁻¹; T = 2π/ω = 1.7943 s; f = 0.5573 Hz.',
          'Check: the mass m cancelled — a pendulum\u2019s clock does not care how heavy the bob is ✓ (the 8.1 promise, kept again).',
          'Hence: θ̈ + 12.2625θ = 0; ω = 3.501785 rad s⁻¹, T = 1.7943 s, f = 0.5573 Hz.'],
        answer: 'θ̈ + 12.2625θ = 0; ω = 3.501785 rad s⁻¹; T = 1.7943 s; f = 0.5573 Hz' },
      { q: 'The 10.2 spring-mass witness: m = 2 kg on k = 400 N m⁻¹. Write the ODE and price ω and T; then name the single change to m alone that DOUBLES ω.',
        solution: ['Split: the prototype read — ÿ + (k/m)y = 0.',
          'Take: ÿ + 200y = 0 with k/m = 400 ÷ 2 = 200; ω = √200 = 14.1421 rad s⁻¹.',
          'So: T = 2π/14.1421 = 0.4443 s.',
          'Now: to double ω, quarter the inertia — m → m/4 = 0.5 kg gives ω = √(400/0.5) = √800 = 28.2843 = 2 × 14.1421 ✓.',
          'Check: halving m instead gives ω = √400 = 20 — only ×1.4142, not ×2: the square root taxes every change ✓.',
          'Hence: ÿ + 200y = 0, ω = 14.1421 rad s⁻¹, T = 0.4443 s; m → m/4 doubles ω.'],
        answer: 'ÿ + 200y = 0; ω = 14.1421 rad s⁻¹; T = 0.4443 s; m → m/4 doubles ω' },
    ] },
    { level: 'L4', questions: [
      { q: 'Price the dof census: (a) the crank-slider with n = 4, j = 4; (b) the five-bar linkage n = 5, j = 5; (c) the cam-follower pair n = 3, j = 2. Use Gruebler F = 3(n−1) − 2j and say what each count buys under Lagrange.',
        solution: ['Split: one Gruebler row per mechanism.',
          'Take (a): F = 3(4−1) − 2×4 = 9 − 8 = 1 — one coordinate θ, one equation of motion.',
          'Take (b): F = 3(5−1) − 2×5 = 12 − 10 = 2 — two coordinates, two coupled equations.',
          'Take (c): F = 3(3−1) − 2×2 = 6 − 4 = 2 — the follower\u2019s lift and the cam\u2019s spin ride two coordinates.',
          'Check: each dof costs exactly one Lagrange run — the 10.2 five-step procedure, per coordinate ✓.',
          'Hence: 1, 2, 2 — the dof count IS the equation count.'],
        answer: '(a) 1 dof; (b) 2 dof; (c) 2 dof — one Lagrange equation per dof',
        figures: [{ caption: 'the crank-slider census: four links (frame, crank, rod, slider), four joints (ground pin, pin A, pin B, the slider-guide pair) — Gruebler prices 1 dof, one Lagrange equation.', svg: mech10DSol1() }] },
      { q: 'The 10.1 closure recital: crank r = 0.10 m, rod l = 0.30 m, θ = 50°. Re-derive φ and the slider position x, and confirm the mechanism needs only θ.',
        solution: ['Split: the closure equation carries everything from θ.',
          'Take: sinφ = (r/l) sinθ = (0.10 × 0.766044) ÷ 0.30 = 0.2553481 → φ = 14.7942°.',
          'So: x = r cosθ + l cosφ = 0.0642788 + 0.30 × 0.9668347 = 0.0642788 + 0.2900504 = 0.3543 m.',
          'Now: one input angle θ priced BOTH the rod\u2019s tilt φ and the piston\u2019s position x — the 1 dof at work.',
          'Check the stroke\u2019s far end: at θ = 0, x = r + l = 0.1000 + 0.3000 = 0.4000 m — the outer dead centre ✓.',
          'Hence: φ = 14.7942°, x = 0.3543 m — one coordinate, everything priced.'],
        answer: 'φ = 14.7942°; x = 0.3543 m (and x = 0.4000 m at θ = 0)' },
    ] },
    { level: 'L5', questions: [
      { q: 'The 10.2 swing witness (m = 2 kg, L = 0.8 m, released at θ₀ = 20°) re-read by the four-engine census: price the angular acceleration at release (Newton), the speed at the bottom (energy), say why impulse-momentum is not needed here, and write the Lagrange EOM.',
        solution: ['Split: four engines, one swing — the census relay of 10.3.',
          'Take (NEWTON): θ̈ = −(g/L) sinθ₀ = −12.2625 × 0.342020 = −4.1940 rad s⁻².',
          'Take (ENERGY): E = mgL(1−cosθ₀) = 2 × 9.81 × 0.8 × 0.060307 = 0.9466 J; v = √(2E/m) = √0.946546 = 0.9729 m s⁻¹.',
          'Say (IMPULSE): no collision, no unknowable pulse, no external-impulse question — the engine stays holstered.',
          'Write (LAGRANGE): θ̈ + (g/L)θ = 0 → θ̈ + 12.2625θ = 0; linearized at 20° it reads −4.2804 against the exact −4.1940 — 2.06 percent over, the honesty band priced.',
          'Hence: −4.1940 rad s⁻² at release; 0.9729 m s⁻¹ at the bottom; impulse holstered; EOM θ̈ + 12.2625θ = 0.'],
        answer: 'θ̈(20°) = −4.1940 rad s⁻²; v(bottom) = 0.9729 m s⁻¹; impulse not needed; EOM θ̈ + 12.2625θ = 0',
        figures: [{ caption: 'one swing, four engines: Newton at release, energy at the bottom, impulse holstered, Lagrange one line — the 10.2 witness re-read by the whole census.', svg: mech10DSol2() }] },
      { q: 'The rod promise recital: a uniform rod of length L = 1.2 m hinged at one end falls from horizontal. Energy and Lagrange both promise ω at vertical = √(3g/L). Price it, and confirm the acceleration number chapter 8 banked.',
        solution: ['Split: energy prices the speed; the EOM prices the acceleration; both from the same model.',
          'Take (energy): mgL/2 → ½(mL²/3)ω² → ω² = 3g/L = 3 × 9.81 ÷ 1.2 = 24.525 → ω = 4.952272 rad s⁻¹.',
          'Take (Lagrange): (mL²/3)θ̈ + (mgL/2) sinθ = 0 — integrating by energy returns exactly ω² = 3g/L ✓.',
          'So: the 8.1 acceleration number at horizontal: α = (3g/2L) sin90° = 29.43 ÷ 2.4 = 12.2625 rad s⁻² — banked and kept.',
          'Check: 3g/2L at L = 1.2 equals 12.2625 = g/L at L = 0.8 — the pendulum\u2019s own tuning number, met by coincidence of arithmetic ✓.',
          'Hence: ω = 4.952272 rad s⁻¹ — energy = Lagrange = the 8.1 number kept.'],
        answer: 'ω = 4.952272 rad s⁻¹; α(horizontal) = 12.2625 rad s⁻² — the promise kept' },
    ] },
    { level: 'L6', questions: [
      { q: 'The doorstep monster — one frame, five reads. A frame carries: (a) a tie the rigid model reads as 40 kN; (b) that tie is the witness rod (A = 200 mm², E = 200 GPa, L = 2 m); (c) a swing link of L = 0.8 m vibrating small; (d) a governor spring-mass m = 2 kg on k = 400 N m⁻¹; (e) a crank-slider (n = 4, j = 4). For each, name the model or engine that answers it and price the number.',
        solution: ['Split: five tasks, five addresses — the census decides before the arithmetic.',
          'Take (a): RIGID statics — one number per member: 40 kN of tension; the whole story the rigid model tells.',
          'Take (b): the DEFORMABLE door — σ = 40,000 ÷ 200 = 200 MPa; ε = 200 ÷ 200,000 = 0.001; δ = 0.001 × 2,000 = 2.000 mm.',
          'Take (c): the VIBRATION door — θ̈ + (g/L)θ = 0 with g/L = 12.2625 → ω = 3.501785 rad s⁻¹.',
          'Take (d): the same prototype — ÿ + (k/m)y = 0 with k/m = 200 → ω = 14.1421 rad s⁻¹.',
          'Take (e): the MECHANISM door — F = 3(4−1) − 2×4 = 1 dof; one Lagrange equation in θ.',
          'Check: no engine answers another\u2019s question — the census holds to the last line ✓.',
          'Hence: 40 kN; 200 MPa / 0.001 / 2.000 mm; 3.501785 rad s⁻¹; 14.1421 rad s⁻¹; 1 dof — the doorstep in five numbers.'],
        answer: '40 kN; σ = 200 MPa, ε = 0.001, δ = 2.000 mm; ω = 3.501785 rad s⁻¹; ω = 14.1421 rad s⁻¹; 1 dof' },
    ] },
  ] },
]

/* ==================== lesson export ==================== */

export const partMech1004: Mech10DPart = {
  id: 'mech1004',
  number: '10.4',
  title: 'The Doorstep: from Rigid to Deformable',
  concepts: [
    'stress σ = F/A',
    'strain ε = σ/E and elongation δ = εL',
    'the vibration prototype pair (pendulum ↔ spring-mass)',
    'degrees of freedom on mechanisms (Gruebler)',
    'the variational principle δ∫L dt = 0',
    'the whole-book census and the shelf map',
  ],
  objectives: [
    'Say exactly what the rigid model answered — one number per member (the 40 kN tie is 40 kN) — and recite the census it closes: vectors to free-bodies, equilibrium, trusses, friction, inertia, energy, momentum, and now Lagrange\u2019s coordinates.',
    'Price the deformable door\u2019s three numbers on the witness rod (A = 200 mm², F = 40 kN, E = 200 GPa, L = 2 m): σ = F/A = 200 MPa, ε = σ/E = 0.001, δ = εL = 2.000 mm — and re-price the chain on any new rod (the L1 ladder).',
    'Recognize the vibration prototype: θ̈ + (g/L)θ = 0 IS ÿ + (k/m)y = 0 — same mathematics, ω = √(g/L) = 3.501785 vs ω = √(k/m) = 14.1421 rad s⁻¹, T = 1.7943 vs 0.4443 s.',
    'Run a dof read on a mechanism: the 10.1 crank-slider (Gruebler n = 4, j = 4) carries 1 dof, so Lagrange writes its dynamics as one equation in θ — with the closure x(50°) = 0.3543 m and φ = 14.7942°.',
    'Name the variational principle δ∫L dt = 0 honestly — the deeper form Lagrange\u2019s equations flow from — without pretending this book derived it, and place it on the mathematics shelf\u2019s arc.',
    'Re-walk the whole book: the ten chapters\u2019 census (Figure 4\u2019s spine), the shelf map (strength-of-materials → theory-of-machines → machine-design → thermodynamics …, Figure 5), and what \u201chonestly priced\u201d meant across the run.',
  ],
  prerequisites: ['mech1003', 'mech1002'],
  sources: ['mit-ocw-2.003sc-lagrange', 'chula-42-111-virtual-work', 'beer-johnston-dynamics'],
  blocks: [...openingBlocks, ...sec1Blocks, ...sec2Blocks, ...sec3Blocks, ...sec4Blocks, ...sec5Blocks, ...sec6Blocks, ...termsBlocks, ...formulaBlocks, ...quizBlocks, ...exerciseBlocks],
}
