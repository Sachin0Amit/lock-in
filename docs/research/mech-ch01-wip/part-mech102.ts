import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c11 = {
  ink: '#166534', // primary text — rich green ink
  mid: '#65a30d', // mid text — bright lime
  teal: '#0d9488', // captions, light strokes, secondary structure
  tealInk: '#0f766e', // teal ink text
  amber: '#d97706', // connectors, ticks, operand text
  orange: '#ea580c', // accent — arrows, highlights, key values
  red: '#dc2626', // refusal / negative verdict
  green: '#16a34a', // structure strokes — boxes, axes, node circles
  panel: '#fef3c7', // amber tinted fill
  panel2: '#ffedd5', // orange tinted fill
  sep: '#fcd34d', // light separators
  faint: '#5eead4', // faint dots, unpicked borders
  white: '#ffffff',
  paper: '#fffdf5',
}
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech1B SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const mech1BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c11.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c11.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech1BDot = (x: number, y: number, color = c11.ink, r = 4): string =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}"/>`

const mech1BHead = (x: number, y: number, degAngle: number, color: string, s = 9): string => {
  const a = (degAngle * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1], u[0]]
  const p1 = [x - u[0] * s + v[0] * s * 0.6, y - u[1] * s + v[1] * s * 0.6]
  const p2 = [x - u[0] * s - v[0] * s * 0.6, y - u[1] * s - v[1] * s * 0.6]
  return `<polygon points="${x},${y} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}" fill="${color}"/>`
}

const mech1BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2.4,
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech1BLine(x1, y1, x2, y2, color, w) + mech1BHead(x2, y2, a, color, 9)
}

const mech1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/** arc on a circle from screen-angle a0 to a1 (radians; 0 = east, clockwise positive) */
const mech1BArc = (
  cx: number, cy: number, r: number, a0: number, a1: number, color: string, w = 2,
): string => {
  const x1 = cx + r * Math.cos(a0), y1 = cy + r * Math.sin(a0)
  const x2 = cx + r * Math.cos(a1), y2 = cy + r * Math.sin(a1)
  const ccw = a1 < a0
  const big = Math.abs(a1 - a0) > Math.PI ? 1 : 0
  return `<path d="M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${r} ${r} 0 ${big} ${ccw ? 0 : 1} ${x2.toFixed(1)} ${y2.toFixed(1)}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`
}

/* ------------------------------------------------------------------ */
/* F1 — the parallelogram-law construction: P = 40 N, Q = 60 N at 60°  */
/* scale 3.2 px/N, origin O = (150, 340)                               */
/* ------------------------------------------------------------------ */
const mech1BPara = (o: { aria: string; rLab?: string; alphaLab?: string }): string => {
  const O: [number, number] = [150, 340]
  const k = 3.2
  const Pt: [number, number] = [O[0] + 40 * k, O[1]] // P along +x
  const Qt: [number, number] = [O[0] + 60 * k * Math.cos(Math.PI / 3), O[1] - 60 * k * Math.sin(Math.PI / 3)]
  const Rt: [number, number] = [Pt[0] + (Qt[0] - O[0]), Pt[1] + (Qt[1] - O[1])]
  const p: string[] = []
  p.push(mech1BLine(60, O[1], 560, O[1], c11.faint, 1.6, '6 5')) // baseline
  p.push(mech1BLine(O[0], O[1], Pt[0], Pt[1], c11.green, 2.8) + mech1BHead(Pt[0], Pt[1], 0, c11.green, 10))
  p.push(mech1BLine(O[0], O[1], Qt[0], Qt[1], c11.orange, 2.8) + mech1BHead(Qt[0], Qt[1], -60, c11.orange, 10))
  p.push(mech1BLine(Pt[0], Pt[1], Rt[0], Rt[1], c11.teal, 1.8, '5 4'))
  p.push(mech1BLine(Qt[0], Qt[1], Rt[0], Rt[1], c11.teal, 1.8, '5 4'))
  p.push(mech1BLine(O[0], O[1], Rt[0], Rt[1], c11.amber, 3) + mech1BHead(Rt[0], Rt[1], -36.586776, c11.amber, 11))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4.5) + mech1BTxt(O[0] - 16, O[1] + 18, 'O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BArc(O[0], O[1], 26, 0, -Math.PI / 3, c11.orange, 2))
  p.push(mech1BTxt(O[0] + 48 * Math.cos(-Math.PI / 6) + 14, O[1] + 48 * Math.sin(-Math.PI / 6) - 6, '60°', 12.5, c11.orange))
  p.push(mech1BArc(O[0], O[1], 96, 0, -36.586776 * Math.PI / 180, c11.amber, 2))
  p.push(mech1BTxt(O[0] + 120 * Math.cos(-18.3 * Math.PI / 180) + 30, O[1] + 120 * Math.sin(-18.3 * Math.PI / 180), o.alphaLab ?? 'α = 36.59°', 12.5, c11.amber, 'start'))
  p.push(mech1BTxt((O[0] + Pt[0]) / 2, O[1] + 20, 'P = 40 N', 13, c11.green))
  p.push(mech1BTxt((O[0] + Qt[0]) / 2 - 34, (O[1] + Qt[1]) / 2 - 6, 'Q = 60 N', 13, c11.orange, 'end'))
  p.push(mech1BTxt((O[0] + Rt[0]) / 2 + 44, (O[1] + Rt[1]) / 2 - 14, o.rLab ?? 'R = 87.18 N', 13, c11.amber, 'start'))
  p.push(mech1BTxt(320, 26, 'THE PARALLELOGRAM LAW: R IS THE DIAGONAL THROUGH O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 400, 'place P and Q tail to tail at O; the diagonal from O is the resultant', 11.5, c11.tealInk))
  return mech1BSvg(640, 420, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F2 — resolution into components: 300 N at the 3-4-5 angle           */
/* scale 0.9 px/N, origin (140, 330)                                   */
/* ------------------------------------------------------------------ */
const mech1BCompTri = (o: { aria: string }): string => {
  const O: [number, number] = [140, 330]
  const k = 0.9
  const Fx = 240 * k, Fy = 180 * k
  const T: [number, number] = [O[0] + Fx, O[1] - Fy]
  const p: string[] = []
  p.push(mech1BLine(70, O[1], 540, O[1], c11.green, 2))
  p.push(mech1BLine(O[0], 408, O[0], 100, c11.teal, 2))
  p.push(mech1BTxt(548, O[1] + 5, 'x', 13, c11.ink, 'start'))
  p.push(mech1BTxt(O[0] - 4, 92, 'y', 13, c11.ink, 'end'))
  p.push(mech1BLine(O[0], O[1], T[0], T[1], c11.orange, 3) + mech1BHead(T[0], T[1], -36.869898, c11.orange, 11))
  p.push(mech1BLine(O[0], O[1], T[0], O[1], c11.amber, 2, '5 4') + mech1BHead(T[0], O[1], 0, c11.amber, 8))
  p.push(mech1BLine(T[0], O[1], T[0], T[1], c11.amber, 2, '5 4') + mech1BHead(T[0], T[1], -90, c11.amber, 8))
  p.push(mech1BLine(T[0] - 10, O[1], T[0] - 10, O[1] - 10, c11.teal, 1.4) + mech1BLine(T[0] - 10, O[1] - 10, T[0], O[1] - 10, c11.teal, 1.4))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4.5))
  p.push(mech1BTxt(O[0] - 16, O[1] + 18, 'O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt((O[0] + T[0]) / 2, O[1] + 22, 'Fx = 240 N', 12.5, c11.amber))
  p.push(mech1BTxt(T[0] + 12, (O[1] + T[1]) / 2 + 4, 'Fy = 180 N', 12.5, c11.amber, 'start'))
  p.push(mech1BTxt((O[0] + T[0]) / 2 - 40, (O[1] + T[1]) / 2 - 12, 'F = 300 N', 13, c11.orange, 'end'))
  p.push(mech1BArc(O[0], O[1], 56, 0, -36.869898 * Math.PI / 180, c11.teal, 2))
  p.push(mech1BTxt(O[0] + 92 * Math.cos(-18.4 * Math.PI / 180) + 26, O[1] + 92 * Math.sin(-18.4 * Math.PI / 180), '36.8699°', 12, c11.tealInk, 'start'))
  p.push(mech1BTxt(320, 26, 'RESOLUTION INTO COMPONENTS: F = (240, 180) N', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 400, 'the (3, 4, 5) triangle: cos = 4/5, sin = 3/5 — components exact, no calculator needed', 11.5, c11.tealInk))
  return mech1BSvg(640, 420, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F3 — the 3D direction-cosine cage for v = (2, 6, 9)                 */
/* axonometric: unit x = (0.52, 0.30), unit y = (1, 0), unit z = (0,−1)*/
/* k = 22, origin (180, 320)                                           */
/* ------------------------------------------------------------------ */
const mech1BCage = (o: { aria: string; title: string; comps: string[]; vLab: string; note: string }): string => {
  const O: [number, number] = [180, 320]
  const k = 22
  const px = (v: number[]): [number, number] => [O[0] + k * (v[0] * 0.52 + v[1]), O[1] + k * (v[0] * 0.30 - v[2])]
  const p: string[] = []
  const X = px([9, 0, 0]), Y = px([0, 11, 0]), Z = px([0, 0, 11])
  p.push(mech1BLine(O[0], O[1], X[0], X[1], c11.green, 2) + mech1BHead(X[0], X[1], Math.atan2(X[1] - O[1], X[0] - O[0]) * 180 / Math.PI, c11.green, 8))
  p.push(mech1BLine(O[0], O[1], Y[0], Y[1], c11.teal, 2) + mech1BHead(Y[0], Y[1], 0, c11.teal, 8))
  p.push(mech1BLine(O[0], O[1], Z[0], Z[1], c11.teal, 2) + mech1BHead(Z[0], Z[1], -90, c11.teal, 8))
  p.push(mech1BTxt(X[0] + 10, X[1] + 16, 'x', 13, c11.ink, 'start'))
  p.push(mech1BTxt(Y[0] + 6, Y[1] - 10, 'y', 13, c11.ink, 'start'))
  p.push(mech1BTxt(Z[0] - 4, Z[1] - 10, 'z', 13, c11.ink, 'end'))
  const C1 = px([2, 0, 0]), C2 = px([2, 6, 0]), V = px([2, 6, 9])
  p.push(mech1BLine(O[0], O[1], C1[0], C1[1], c11.amber, 2, '5 4'))
  p.push(mech1BLine(C1[0], C1[1], C2[0], C2[1], c11.amber, 2, '5 4'))
  p.push(mech1BLine(C2[0], C2[1], V[0], V[1], c11.amber, 2, '5 4'))
  p.push(mech1BLine(O[0], O[1], V[0], V[1], c11.orange, 2.8) + mech1BHead(V[0], V[1], Math.atan2(V[1] - O[1], V[0] - O[0]) * 180 / Math.PI, c11.orange, 10))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4))
  p.push(mech1BTxt(O[0] - 16, O[1] + 16, 'O', 12.5, c11.ink, 'middle', '700'))
  p.push(mech1BTxt((O[0] + C1[0]) / 2, C1[1] + 16, o.comps[0], 11.5, c11.amber))
  p.push(mech1BTxt((C1[0] + C2[0]) / 2, C2[1] + 16, o.comps[1], 11.5, c11.amber))
  p.push(mech1BTxt(C2[0] + 10, (C2[1] + V[1]) / 2 + 4, o.comps[2], 11.5, c11.amber, 'start'))
  p.push(mech1BTxt(V[0] + 12, V[1] - 6, o.vLab, 13, c11.orange, 'start'))
  p.push(mech1BTxt(430, 396, 'α = 79.52° from x', 12, c11.tealInk, 'middle'))
  p.push(mech1BTxt(540, 300, 'β = 56.94°', 12, c11.tealInk, 'start'))
  p.push(mech1BTxt(192, 130, 'γ = 35.10°', 12, c11.tealInk, 'start'))
  p.push(mech1BTxt(320, 26, o.title, 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 424, o.note, 11.5, c11.tealInk))
  return mech1BSvg(640, 440, o.aria, p)
}

/* ------------------------------------------------------------------ */
/* F4 — the cross-product right-hand / unit-normal diagram             */
/* ------------------------------------------------------------------ */
const mech1BCross = (o: { aria: string; title: string; nLab: string; note: string }): string => {
  const O: [number, number] = [230, 300]
  const a: [number, number] = [170, -97]
  const b: [number, number] = [80, -142]
  const A: [number, number] = [O[0] + a[0], O[1] + a[1]]
  const B: [number, number] = [O[0] + b[0], O[1] + b[1]]
  const C: [number, number] = [A[0] + b[0], A[1] + b[1]]
  const mid: [number, number] = [O[0] + (a[0] + b[0]) / 2, O[1] + (a[1] + b[1]) / 2]
  const p: string[] = []
  p.push(`<polygon points="${O[0]},${O[1]} ${A[0]},${A[1]} ${C[0]},${C[1]} ${B[0]},${B[1]}" fill="${c11.panel}" fill-opacity="0.45" stroke="${c11.amber}" stroke-width="1.6"/>`)
  p.push(mech1BArrow(O[0], O[1], A[0], A[1], c11.orange, 2.8))
  p.push(mech1BArrow(O[0], O[1], B[0], B[1], c11.orange, 2.8))
  p.push(mech1BArrow(mid[0], mid[1], mid[0], mid[1] - 120, c11.teal, 2.8))
  const aAng = Math.atan2(a[1], a[0])
  const bAng = Math.atan2(b[1], b[0])
  p.push(mech1BArc(O[0], O[1], 44, aAng, bAng, c11.green, 2.4))
  p.push(mech1BHead(O[0] + 46 * Math.cos(bAng - 0.18), O[1] + 46 * Math.sin(bAng - 0.18), (bAng - 0.18) * 180 / Math.PI + 90, c11.green, 8))
  p.push(mech1BDot(O[0], O[1], c11.ink, 4.5))
  p.push(mech1BTxt(O[0] - 16, O[1] + 18, 'O', 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(A[0] + 12, A[1] + 26, 'a = (2, 3, 6)', 12.5, c11.orange, 'start'))
  p.push(mech1BTxt(B[0] - 10, B[1] - 12, 'b = (1, 4, 8)', 12.5, c11.orange, 'end'))
  p.push(mech1BTxt(mid[0] + 12, mid[1] - 130, o.nLab, 12.5, c11.tealInk, 'start'))
  p.push(mech1BTxt(O[0] + 250, O[1] - 60, 'curl a → b', 12, c11.green, 'start'))
  p.push(mech1BTxt(320, 26, o.title, 13, c11.ink, 'middle', '700'))
  p.push(mech1BTxt(320, 400, o.note, 11.5, c11.tealInk))
  return mech1BSvg(640, 420, o.aria, p)
}

export const lessonMech102: Lesson = {
  id: 'mech-force-vectors-and-their-resultants',
  number: '1.2',
  title: 'Force Vectors and Their Resultants',
  concepts: [
    'vector',
    'resultant',
    'parallelogram law',
    'rectangular components',
    'unit vector',
    'direction cosines',
    'dot product',
    'cross product',
  ],
  objectives: [
    'Classify scalars and vectors, and explain why a force needs a magnitude, a direction and a point of application',
    'Construct the resultant of two concurrent forces by the parallelogram law and compute it by the law of cosines and the law of sines',
    'Resolve any force into rectangular components using the exact Pythagorean families, and rebuild magnitude and direction with atan2 honesty',
    'Add many concurrent forces by summing components, in the plane and in space',
    'Build the unit vector along a line from two points, read a force as magnitude times unit vector, and verify direction cosines with the cos² identity',
    'Use the dot product for projections and the cross product for magnitudes, areas and unit normals, verifying every identity numerically',
  ],
  prerequisites: ['mech-the-free-body-diagram-the-engineers-first-instrument'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One force that does the work of many' },
    {
      kind: 'para',
      text: 'Lesson 1.1 gave you the free-body diagram, and the very first diagram worth drawing already poses the problem this lesson solves. A crate on a loading dock is held by one cable pulling north-east and a second cable pulling due east; a windlass adds a third pull along a guide rail. Three arrows, three different directions, one crate. The crate moves — or does not move — according to the NET effect of all three pulls, not according to any one of them. So before we can predict anything, we must be able to answer a deceptively simple question: what SINGLE force could replace these three and leave the crate exactly as well off? That single force is called the resultant, and finding it is the first computational act of engineering mechanics.',
    },
    {
      kind: 'para',
      text: 'The replacement is legitimate because of a physical fact about particles. When several concurrent forces — forces whose lines of action pass through ONE point — act on a particle, the particle responds only to their combined push and pull. It cannot distinguish between the team of forces and one force delivering the same combined shove: same strength, same direction, applied at the same point. This equivalence — many concurrent forces on one side, one force on the other — is the principle of the resultant, and it is what makes statics computable. Beer and Johnston build their whole second chapter on it: first for two forces, then for any number, in a plane and then in space.',
    },
    {
      kind: 'para',
      text: 'But the resultant cannot be found by arithmetic alone, and that is the deeper lesson waiting inside the word VECTOR. A force is not a number. It carries a magnitude (how hard it pulls) AND a direction (which way), and in the free-body discipline of Lesson 1.1 it also carries a point of application. Adding forces means adding these directed quantities correctly, and "correctly" has a precise geometric meaning — the parallelogram law — together with a precise algebraic meaning — components and unit vectors. This lesson builds the whole toolkit in the proper order: scalars versus vectors, the parallelogram law, resolution into components (with a family of exact triangles that makes most exam arithmetic painless), addition by summing components, the extension to three dimensions through direction cosines, and finally the two working identities of the dot and cross products — the tools that turn vector statements into numbers you can check.',
    },
    /* -------------------------------------------------------------- */
    /* 2. scalars and vectors                                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Scalars and vectors: force carries a direction' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Scalar and vector',
      text: 'A quantity is said to be a SCALAR if it is completely characterised by a magnitude (a number with a unit), and a VECTOR if it is characterised by a magnitude AND a direction. Thus, mass is a scalar — 75 kg says everything about the mass — while force is a vector: a 500 N pull is not fully described until its direction is stated, because a 500 N pull east and a 500 N pull north-east are different forces with different effects.',
    },
    {
      kind: 'para',
      text: 'The vocabulary first. Temperature, time, mass, work and energy are scalars: one number with a unit settles them. Displacement, velocity, acceleration, momentum and — the hero of this book — force are vectors: they answer two questions, "how much?" and "which way?". Notation keeps the distinction visible. A vector is written with an arrow, $\u005cvec F$, and its magnitude — a plain non-negative number — is written without it, $F$, or with explicit bars, $\u005c|\u005cvec F\u005c|$. In handwriting the arrow is a small overbar; in print it matters enough that Beer and Johnston devote a full section to getting students out of the habit of adding forces like scalars. The magnitude of our 500 N pull is $500$ and the unit newton travels with the number; the vector is the whole directed arrow.',
    },
    {
      kind: 'para',
      text: 'A force vector carries one more piece of data than a geometry vector usually does: a POINT OF APPLICATION. The same 500 N applied at a door handle and at the hinge produce different outcomes — that difference is the business of moments, waiting in chapter 2. In THIS chapter, by the particle idealisation of Lesson 1.1, every force acts through the same point (the particle), so the point of application drops out and we may slide forces freely along their lines of action. What remains is the pure direction-and-magnitude game, and that is the game this lesson formalises.',
    },
    {
      kind: 'para',
      text: 'Two forces equal in magnitude and direction are EQUAL vectors, wherever they are drawn. A vector is an arrow, not a location — the free-vector idea. This is why a force triangle can be drawn anywhere on the page: we draw it beside the problem, not on the problem. For example:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the weight of a 10 kg mass is $98.0665$ N of force directed vertically downward — and the weight of a 75 kg person is $75 \u00d7 9.80665 = 735.49875$ N, again directed down. The magnitudes came from scalar arithmetic (Lesson 1.1\u2019s $W = mg$); the direction came free with the physics.',
        'For example, two 100 N forces acting at the same point in the SAME direction are together equivalent to one 200 N force in that direction; in OPPOSITE directions they are equivalent to nothing at all — a 200 N north pull and a 200 N south pull cancel exactly. Magnitude arithmetic alone cannot say this; direction is load-bearing.',
        'For example, two 100 N forces at right angles are NOT equivalent to any single pull along either line: the resultant runs along the diagonal between them with magnitude $\u221a(100\u00b2 + 100\u00b2) = 141.42$ N. The diagonal is a new direction, born of the geometry.',
      ],
    },
    {
      kind: 'para',
      text: 'That third example already shows the shape of the whole lesson: directions combine geometrically. The rule that says exactly how is the parallelogram law, and we now state it formally and put it to work.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the parallelogram law                                       */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The parallelogram law and the resultant of two forces' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The parallelogram law',
      text: 'Two forces $\u005cvec P$ and $\u005cvec Q$ acting at a point $O$ are together equivalent to a single force $\u005cvec R$ — the RESULTANT — which is the diagonal of the parallelogram formed by drawing $\u005cvec P$ and $\u005cvec Q$ as adjacent sides from $O$. Thus, $\u005cvec R = \u005cvec P + \u005cvec Q$ in vector notation, where the sum is defined by this construction and by nothing else.',
    },
    {
      kind: 'para',
      text: 'Read the definition twice: once as a recipe, once as a claim. As a recipe: place the two arrows tail to tail at $O$, complete the parallelogram with dashed copies of each force translated to the other\u2019s tip, and the diagonal from $O$ is the resultant — same tail, single arrow, ready to use in a free-body diagram. As a claim: this diagonal is not a drawing convenience but the physically equivalent force; it is the experimental content of mechanics that forces add this way, exactly as the definition says. The same construction read head-to-tail — draw $\u005cvec P$, then draw $\u005cvec Q$ starting from $\u005cvec P$\u2019s tip, then join the start of $\u005cvec P$ to the tip of $\u005cvec Q$ — is the TRIANGLE rule, and it draws the same diagonal with less ink. Triangle and parallelogram are one law wearing two costumes.',
    },
    {
      kind: 'figure',
      caption: 'The parallelogram law at work. P = 40 N and Q = 60 N act at O with 60° between them; the dashed copies complete the parallelogram and the amber diagonal is the resultant R = 87.18 N, lying 36.59° from P. The dashed baseline records that the construction lives at the single point O — the particle idealisation of Lesson 1.1 in action.',
      svg: mech1BPara({ aria: 'Two force arrows P equal to 40 newtons and Q equal to 60 newtons drawn from a common origin with 60 degrees between them, dashed parallelogram sides, and the resultant diagonal R equal to 87.18 newtons marked at 36.59 degrees from P.' }),
    },
    {
      kind: 'para',
      text: 'A construction is not a number, and engineering wants numbers. The magnitude and direction of the diagonal can be computed from the two magnitudes and the angle between the forces — the triangle $\u005cvec P$, $\u005cvec Q$, $\u005cvec R$ has known sides and one known angle, so the standard triangle identities finish the job. For the pinned witness of this lesson — $P = 40$ N, $Q = 60$ N, angle $\u03b8 = 60\u00b0$ — the magnitude follows from the law of cosines with the PLUS sign: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8 = 1600 + 3600 + 2(40)(60)(0.5) = 7600$, so $R = \u221a7600 = 20\u221a19 = 87.177979$ N. The direction follows from the law of sines: $\u005csin\u03b1 = Q\u005csin\u03b8/R$ gives $\u03b1 = \u005casin(60 \u00d7 0.866025/87.177979) = 36.586776\u00b0$ from $\u005cvec P$. Watch the sign convention: the PLUS in the law of cosines appears because $\u03b8$ is the angle between the two forces placed TAIL to tail; the triangle\u2019s interior angle at $O$ is its supplement $120\u00b0$. The derivation below shows why the plus is correct by building the resultant from components — which is also the bridge to the faster method that dominates the rest of the lesson.',
    },
    {
      kind: 'derivation',
      title: 'The law-of-cosines resultant, from the component sum',
      statement: 'Two forces $\u005cvec P$ and $\u005cvec Q$ act at a point with angle $\u03b8$ between them. Show that the resultant has magnitude $\u005csqrt(P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8)$ — the law of cosines with a plus — by resolving both forces into rectangular components and summing.',
      steps: [
        {
          label: 'Set the frame on P',
          formula: '\u005cvec P = (P, 0), \u005cquad \u005cvec Q = (Q\u005ccos\u03b8, \u005c, Q\u005csin\u03b8)',
          explanation: 'Aim the x-axis along $\u005cvec P$; then $\u005cvec P$ has no y-part, and $\u005cvec Q$, tilted by $\u03b8$, resolves into $Q\u005ccos\u03b8$ along x and $Q\u005csin\u03b8$ along y. Nothing is assumed here except the resolution rule of the next section, $F_x = F\u005ccos\u03b8$, $F_y = F\u005csin\u03b8$.',
        },
        {
          label: 'Sum the components',
          formula: 'R_x = P + Q\u005ccos\u03b8, \u005cquad R_y = Q\u005csin\u03b8',
          explanation: 'Components along the same axis are plain scalars and add arithmetically — this is the one legitimate place where vectors behave like numbers, and it is the engine of the whole component method.',
        },
        {
          label: 'Rebuild the magnitude',
          formula: 'R\u00b2 = (P + Q\u005ccos\u03b8)\u00b2 + (Q\u005csin\u03b8)\u00b2 = P\u00b2 + 2PQ\u005ccos\u03b8 + Q\u00b2(\u005ccos\u00b2\u03b8 + \u005csin\u00b2\u03b8)',
          explanation: 'Square, expand, and collect. The identity $\u005ccos\u00b2\u03b8 + \u005csin\u00b2\u03b8 = 1$ collapses the last bracket, leaving exactly the law of cosines with the plus sign.',
        },
        {
          label: 'Confirm at the witness',
          formula: 'R\u00b2 = 40\u00b2 + 60\u00b2 + 2(40)(60)(0.5) = 7600, \u005cquad R = 20\u221a19 = 87.177979',
          explanation: 'For the 40/60/60 witness the cross term contributes $+2400$, which is why the resultant (87.18 N) exceeds both $\u005csqrt(1600 + 3600) = 72.11$ N (the right-angle case) and the naive difference of magnitudes. At $\u03b8 = 120\u00b0$ the same term turns negative ($\u005ccos 120\u00b0 = \u22120.5$) and $R$ falls to $20\u221a7 = 52.915026$ N — the forces fight each other.',
        },
      ],
      result: 'The resultant of two forces at angle $\u03b8$ has magnitude $\u005csqrt(P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8)$ and direction $\u03b1$ from $\u005cvec P$ with $\u005csin\u03b1 = Q\u005csin\u03b8/R$ — the engine verifies both laws and their law-of-sines agreement at the 40/60/60 witness and at the 120° twin.',
    },
    {
      kind: 'para',
      text: 'One caution before we leave the geometric method, because it is a standard examination trap: the law of cosines has two costumes and the wrong one is always on sale. The resultant triangle has sides $P$, $Q$, $R$, and its INTERIOR angle between the $P$ and $Q$ sides is $180\u00b0 \u2212 \u03b8$; writing the triangle\u2019s law of cosines as $R\u00b2 = P\u00b2 + Q\u00b2 \u2212 2PQ\u005ccos(180\u00b0 \u2212 \u03b8)$ is correct, and since $\u005ccos(180\u00b0 \u2212 \u03b8) = \u2212\u005ccos\u03b8$ it lands you back at the plus. Students who grab the minus version with $\u03b8$ itself compute $R\u00b2 = 1600 + 3600 \u2212 2400 = 2800$ — the $120\u00b0$ answer — for a $60\u00b0$ problem. The check that catches the error is a direction check, not a magnitude check: the resultant of two forces must lie INSIDE the angular span between them. The minus-sign costume puts $\u03b1$ at $79.106605\u00b0$ from $\u005cvec P$ — beyond $\u005cvec Q$\u2019s own $60\u00b0$ — which is impossible for a sum of two vectors whose directions both sit inside that span. Whenever $\u03b1$ falls outside the angle between the forces, you grabbed the wrong costume; recompute with the plus.',
    },
    {
      kind: 'example',
      title: 'Forces P = 40 N and Q = 60 N act at a point with 60° between them. Find the magnitude of the resultant and its angle from P, and verify the answer by the law of sines.',
      steps: [
        'Sol. State the law: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\u005ccos\u03b8$ with $P = 40$, $Q = 60$, $\u03b8 = 60\u00b0$.',
        'Now, substitute: $R\u00b2 = 1600 + 3600 + 2(40)(60)(0.5) = 1600 + 3600 + 2400 = 7600$.',
        'So, $R = \u221a7600 = 20\u221a19 = 87.177979$ N \u2014 between the bounds $|60 \u2212 40| = 20$ and $40 + 60 = 100$, as a resultant must be.',
        'Take the direction from the law of sines: $\u005csin\u03b1 = Q\u005csin\u03b8/R = 60 \u00d7 0.8660254/87.177979 = 0.5958768$, hence $\u03b1 = 36.586776\u00b0$ from $\u005cvec P$.',
        'Check: $\u005csin\u03b1/Q = 0.5958768/60 = 0.00993128$ and $\u005csin\u03b8/R = 0.8660254/87.177979 = 0.00993128$ \u2014 the sines agree, so the triangle is honest.',
        'Hence the two cables are equivalent to one pull of $87.18$ N at $36.59\u00b0$ from the 40 N force, and the third triangle angle ($60\u00b0 \u2212 \u03b1 = 23.41\u00b0$ from Q) confirms the geometry.',
      ],
      answer: '$R = 20\u221a19 = 87.177979$ N at $\u03b1 = 36.586776\u00b0$ from P; law of sines verified exactly',
    },
    /* -------------------------------------------------------------- */
    /* 4. resolution into components: the Pythagorean family census   */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Resolution into components: the Pythagorean family' },
    {
      kind: 'para',
      text: 'The parallelogram law settles WHAT the resultant means; it does not yet give a fast way to compute a many-force resultant, because parallelograms chain badly — the diagonal of the first pair must become a side of the second, and the drawing sprawls. The way out is to stop treating vectors as arrows to be drawn and start storing them as NUMBERS. Every force in a plane can be split into two perpendicular parts — an x-part and a y-part — called its RECTANGULAR COMPONENTS, and once two forces live in the same coordinate frame, adding them is column-by-column arithmetic: x-parts with x-parts, y-parts with y-parts. The geometric jungle collapses to four additions. The cost is one decomposition step per force, and the Pythagorean families make even that step cheap.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Rectangular components',
      text: 'A force $\u005cvec F$ making angle $\u03b8$ with the x-axis is said to be resolved into its rectangular components when it is replaced by the two perpendicular forces $\u005cvec F_x$ and $\u005cvec F_y$ whose vector sum is $\u005cvec F$. Thus, $F_x = F\u005ccos\u03b8$ and $F_y = F\u005csin\u03b8$ in magnitudes, with the sign of each component set by the quadrant — and $\u005cvec F = \u005cvec F_x + \u005cvec F_y$ exactly, by the parallelogram law applied to a right angle.',
    },
    {
      kind: 'para',
      text: 'The two formulas come straight from the right triangle the components form with the original arrow: the hypotenuse is $F$, the adjacent side is $F_x$, the opposite side is $F_y$. Most examination angles are not nice, but a surprising number are members of the Pythagorean families — right triangles whose sides are whole numbers — and for those the components come out EXACT, no calculator and no rounding. Drill the six workhorse triples until you recognise them on sight:',
    },
    {
      kind: 'table',
      caption: 'The Pythagorean family census — the six engine-verified primitive triples this book drills (an exhaustive sweep below hypotenuse 41 finds exactly one more, 12-35-37; these six are the workhorses)',
      head: ['Triple', 'Check', 'Angle from the first leg', 'Typical hypotenuse forces'],
      rows: [
        ['3-4-5', '$9 + 16 = 25$', '$36.869898\u00b0$', '300 N, 400 N, 500 N'],
        ['5-12-13', '$25 + 144 = 169$', '$67.380135\u00b0$', '260 N, 520 N'],
        ['8-15-17', '$64 + 225 = 289$', '$61.927513\u00b0$', '340 N'],
        ['7-24-25', '$49 + 576 = 625$', '$73.739795\u00b0$', '700 N (the sled of Illustration 3)'],
        ['20-21-29', '$400 + 441 = 841$', '$46.397181\u00b0$', '580 N'],
        ['9-40-41', '$81 + 1600 = 1681$', '$77.319617\u00b0$', '820 N'],
      ],
    },
    {
      kind: 'para',
      text: 'Every entry is verified by direct arithmetic in the engine, and the angle column is computed as $\u005coperatorname{atan2}$ of the true ratio — which brings us to the lesson\u2019s first honesty lecture. The 3-4-5 angle is $36.869898\u00b0$. It is NOT $37\u00b0$. The rounded label "37" appears in solution manuals and classroom chatter alike, and every student who substitutes $\u005ccos 37\u00b0 = 0.7986$ instead of the exact $4/5 = 0.8$ imports a half-percent error into every component and every downstream resultant. When a problem says "a force making the 3-4-5 angle", the angle IS $\u005carctan(3/4)$ and the components are EXACT fractions of the magnitude; when it says $37\u00b0$, the components are not members of the family at all. Learn the families as component recipes, not as rounded angles.',
    },
    {
      kind: 'figure',
      caption: 'The 3-4-5 component triangle. A 300 N force at the honest angle 36.8699° resolves into Fx = 240 N and Fy = 180 N exactly, because cos = 4/5 and sin = 3/5. The dashed amber legs and the right-angle marker show the resolution as a genuine right triangle with hypotenuse 300.',
      svg: mech1BCompTri({ aria: 'A 300 newton force arrow at 36.8699 degrees above the x-axis with dashed component legs 240 newtons along x and 180 newtons along y and a right-angle marker.' }),
    },
    {
      kind: 'para',
      text: 'Apply the recipe down the family: a 300 N force at the 3-4-5 angle resolves into $(240, 180)$ N — multiply the magnitude by $4/5$ and $3/5$. Its neighbours scale identically: 400 N gives $(320, 240)$ N, and 500 N gives $(400, 300)$ N. The same logic on the 5-12-13 triangle: cos $= 5/13$, sin $= 12/13$, so a 260 N force at $67.380135\u00b0$ resolves into $(100, 240)$ N exactly. Note how the engine-verifiable pairs stack into a small census table — these exact pairs are the currency of every worked chain below.',
    },
    {
      kind: 'table',
      caption: 'The component census — exact resolutions for the forces this lesson and its exercises chain together',
      head: ['Force', 'Family / angle', 'Fx', 'Fy'],
      rows: [
        ['$300$ N', '3-4-5, $36.869898\u00b0$', '$240$ N', '$180$ N'],
        ['$400$ N', '3-4-5, $36.869898\u00b0$', '$320$ N', '$240$ N'],
        ['$500$ N', '3-4-5, $36.869898\u00b0$', '$400$ N', '$300$ N'],
        ['$260$ N', '5-12-13, $67.380135\u00b0$', '$100$ N', '$240$ N'],
        ['$260$ N mirrored ($x < 0$)', '5-12-13, $112.619865\u00b0$', '$\u2212100$ N', '$240$ N'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'The 37° trap',
      text: 'Writing the 3-4-5 angle as 37° is a rounding habit, not a fact: $36.869898\u00b0 \u2260 37\u00b0$. The symptom downstream is components like $300\u005ccos 37\u00b0 = 239.59$ N instead of the exact $240$ N, and resultants that miss clean values by invisible slivers. Rule: if a triangle ratio is named (3-4-5, 5-12-13), work with the RATIOS; if a decimal angle is named, take its sine and cosine as given and expect inexact components.',
    },
    /* -------------------------------------------------------------- */
    /* 5. rectangular components and unit vectors                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Rectangular components and unit vectors' },
    {
      kind: 'para',
      text: 'Once a force is resolved, we want a compact notation that stores the two components in one object — and a way to go BACK from components to magnitude and direction. The notation is the unit-vector form. The symbols $\u005cvec i$ and $\u005cvec j$ denote unit vectors (vectors of magnitude exactly 1) pointing along the positive x- and y-axes; a third symbol $\u005cvec k$ will join them for the z-axis in the 3D section. Every force in the plane then has the unique address:',
    },
    {
      kind: 'equation',
      latex: '\u005cvec F = F_x\u005c,\u005cvec i + F_y\u005c,\u005cvec j',
      note: 'where $F_x = F\u005ccos\u03b8$ and $F_y = F\u005csin\u03b8$ carry the signs of their quadrants',
    },
    {
      kind: 'para',
      text: 'The two directions of travel are both worth drilling. Components FROM the magnitude: given $F$ and $\u03b8$, compute $F_x = F\u005ccos\u03b8$, $F_y = F\u005csin\u03b8$ — with the Pythagorean families giving exact values whenever $\u03b8$ belongs to one. Magnitude FROM the components: the hypotenuse rule gives $F = \u005csqrt(F_x\u00b2 + F_y\u00b2)$ — for $(240, 180)$ this is $\u005csqrt(57600 + 32400) = \u221a90000 = 300$ N, the family member we started from. Direction from the components: the naive $\u005ctan\u03b8 = F_y/F_x$ needs one piece of care that examinations love to test — the arctangent of a ratio cannot see quadrants, because $F_y/F_x$ and $(\u2212F_y)/(\u2212F_x)$ have the SAME ratio while pointing in opposite directions. The honest tool is the two-argument arctangent, written $\u005coperatorname{atan2}(F_y, F_x)$, which uses the signs of both arguments to return the angle in the correct quadrant.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The atan2 honesty rule',
      text: 'For components $F_x = \u2212100$ and $F_y = 240$, the plain ratio gives $\u005carctan(240/\u2212100) = \u221267.38\u00b0$, which points into the fourth quadrant — a lie; the force points into the second. The honest command is $\u005coperatorname{atan2}(240, \u2212100) = 112.619865\u00b0 = 180\u00b0 \u2212 67.380135\u00b0$: the mirrored 5-12-13 direction. Habit to build: when $F_x < 0$, add $180\u00b0$ to the arctangent of the ratio and the quadrant fixes itself.',
    },
    {
      kind: 'para',
      text: 'The unit-vector form does more than store components — it separates a vector into a MAGNITUDE times a DIRECTION. Factoring $F$ out of both components, $\u005cvec F = F(F_x/F, F_y/F)$, and the parenthesised pair has squared length $(F_x/F)\u00b2 + (F_y/F)\u00b2 = F\u00b2/F\u00b2 = 1$: it is a UNIT vector pointing along the force. This is the decomposition that makes the 3D section work: magnitude (a scalar, the physics) times unit vector (the geometry). For example:',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'For example, the 500 N family member: $\u005cvec F = 400\u005c,\u005cvec i + 300\u005c,\u005cvec j = 500(0.8\u005c,\u005cvec i + 0.6\u005c,\u005cvec j)$ — magnitude 500 N, direction the unit vector $(0.8, 0.6)$, which is the 3-4-5 angle dressed as numbers.',
        'For example, the mirrored 5-12-13 force of 260 N: $\u005cvec F = \u2212100\u005c,\u005cvec i + 240\u005c,\u005cvec j = 260(\u22120.3846\u005c,\u005cvec i + 0.9231\u005c,\u005cvec j)$ — the unit direction is exactly $(\u22125, 12)/13$, and the negative x-sign is what the quadrant care is for.',
        'For example, a force whose components are $(0, \u221298.0665)$ N is $98.0665$ N pointing along $\u2212\u005cvec j$ — the weight of a 10 kg mass, straight down: the unit vector carries the whole physical direction in two symbols.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 6. addition by summing components                              */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Addition by summing components' },
    {
      kind: 'para',
      text: 'Now the payoff of the whole component machinery, in one sentence: to add ANY number of concurrent forces, resolve each into components in one shared frame, add the x-parts, add the y-parts, and rebuild the resultant from the two sums. No parallelograms chaining into heptagons; just one decomposition and two additions, however many forces arrive. In symbols, for forces $\u005cvec F_1, \u005cvec F_2, \u005cldots, \u005cvec F_n$:',
    },
    {
      kind: 'equation',
      latex: 'R_x = \u005csum F_x, \u005cquad R_y = \u005csum F_y, \u005cquad R = \u005csqrt(R_x\u00b2 + R_y\u00b2), \u005cquad \u03b8 = \u005coperatorname{atan2}(R_y, R_x)',
      note: 'the four-line engine of every concurrent-force problem in this chapter',
    },
    {
      kind: 'para',
      text: 'The method\u2019s honesty is part of its power. Each component is a scalar with a sign; a force leaning left contributes a negative $F_x$; nothing is remembered, nothing is hand-waved. The worked Illustration below is the lesson\u2019s signature chain — a 500 N force at the 3-4-5 angle and a 260 N force on the mirrored 5-12-13 direction, chosen so every intermediate number is exact and only the final magnitude needs a square root. Follow it move by move, because the exercises repeat this shape at every level.',
    },
    {
      kind: 'example',
      title: 'F1 = 500 N acts at the 3-4-5 angle above the +x axis; F2 = 260 N acts at the same angle from the −x axis (the mirrored 5-12-13 direction, x negative). Find the resultant by summing components, and verify it against the law of cosines.',
      steps: [
        'Sol. Resolve $F_1$: at the 3-4-5 angle, $F_{1x} = 500 \u00d7 4/5 = 400$ N and $F_{1y} = 500 \u00d7 3/5 = 300$ N \u2014 exact.',
        'Resolve $F_2$: the mirrored 5-12-13 direction has unit components $(\u22125/13, 12/13)$, so $F_{2x} = \u2212260 \u00d7 5/13 = \u2212100$ N and $F_{2y} = 260 \u00d7 12/13 = 240$ N \u2014 exact, with the negative sign doing the quadrant work.',
        'Now, sum: $R_x = 400 + (\u2212100) = 300$ N and $R_y = 300 + 240 = 540$ N.',
        'So, $R = \u221a(300\u00b2 + 540\u00b2) = \u221a381600 = 20\u221a954 = 617.737808$ N, and $\u03b8 = \u005coperatorname{atan2}(540, 300) = 60.945396\u00b0$ from the +x axis \u2014 first quadrant, no correction needed.',
        'Check by the geometric route: the angle between the forces is $112.619865\u00b0 \u2212 36.869898\u00b0 = 75.749967\u00b0$, whose cosine is exactly $16/65$, so the law of cosines gives $R\u00b2 = 500\u00b2 + 260\u00b2 + 2(500)(260)(16/65) = 317600 + 64000 = 381600$ \u2014 the same 381600, both routes agreeing.',
        'Hence the two cables are equivalent to one force of $617.74$ N at $60.95\u00b0$ above the +x axis.',
      ],
      figures: [
        {
          caption: 'The component diagram for Illustration 2: F1 = (400, 300) N in orange, F2 = (−100, 240) N in teal with its dashed negative x-leg, and the resultant R = (300, 540) N in green at 60.95°. The two dashed component pairs make the addition visible leg by leg.',
          svg: mech1BSvg(640, 440, 'The component diagram: force F1 of 500 newtons resolved to 400 and 300, force F2 of 260 newtons resolved to minus 100 and 240, and resultant R of 300 and 540 newtons at 60.95 degrees.', [
            mech1BLine(80, 360, 560, 360, c11.green, 2),
            mech1BLine(200, 420, 200, 60, c11.teal, 2),
            mech1BTxt(566, 364, 'x', 13, c11.ink, 'start'),
            mech1BTxt(196, 52, 'y', 13, c11.ink, 'end'),
            mech1BLine(200, 360, 400, 360, c11.amber, 2, '5 4'),
            mech1BLine(400, 360, 400, 210, c11.amber, 2, '5 4'),
            mech1BLine(200, 360, 150, 360, c11.amber, 2, '5 4'),
            mech1BLine(150, 360, 150, 240, c11.amber, 2, '5 4'),
            mech1BArrow(200, 360, 400, 210, c11.orange, 2.8),
            mech1BArrow(200, 360, 150, 240, c11.teal, 2.8),
            mech1BArrow(200, 360, 350, 90, c11.green, 3),
            mech1BDot(200, 360, c11.ink, 4.5),
            mech1BTxt(188, 376, 'O', 12.5, c11.ink, 'middle', '700'),
            mech1BTxt(330, 270, 'F1 = (400, 300) N', 12, c11.orange, 'start'),
            mech1BTxt(150, 226, 'F2 = (\u2212100, 240) N', 12, c11.tealInk, 'middle'),
            mech1BTxt(366, 100, 'R = (300, 540) N', 12, c11.ink, 'start'),
            mech1BTxt(302, 374, '400', 11.5, c11.amber),
            mech1BTxt(414, 290, '300', 11.5, c11.amber, 'start'),
            mech1BTxt(172, 374, '\u2212100', 11.5, c11.amber),
            mech1BTxt(136, 300, '240', 11.5, c11.amber, 'end'),
            mech1BArc(200, 360, 64, 0, -60.945396 * Math.PI / 180, c11.green, 2),
            mech1BTxt(292, 322, '60.95°', 11.5, c11.ink, 'start'),
            mech1BTxt(320, 26, 'THE COMPONENT DIAGRAM: F1 + F2 = R, LEG BY LEG', 13, c11.ink, 'middle', '700'),
            mech1BTxt(320, 430, 'exact legs in; one square root out — (300, 540) N, 381600 under the radical', 11.5, c11.tealInk),
          ]),
        },
      ],
      answer: '$R = 20\u221a954 = 617.737808$ N at $\u03b8 = 60.945396\u00b0$ from +x; the law-of-cosines cross-check agrees exactly (cos = 16/65)',
    },
    {
      kind: 'para',
      text: 'Why does the component method deserve to be the default? Because it degrades gracefully. With two forces the parallelogram law is elegant; with five forces it is a homework of chained diagonals. With components, five forces cost five resolutions and two sums — the SAME work as two forces. It also survives contact with three dimensions (Section 7) and with equilibrium (Lesson 1.3, where $\u005csum F_x = 0$ and $\u005csum F_y = 0$ are literally the component sums set to zero). Beer and Johnston\u2019s advice, which this lesson hard-codes into its exercise set: resolve FIRST, add components, and only then, if a direction angle is required, compute it from the sums — components before angles, every time.',
    },
    /* -------------------------------------------------------------- */
    /* 7. forces in three dimensions                                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Forces in three dimensions: unit vectors and direction cosines' },
    {
      kind: 'para',
      text: 'Real structures do not live in a plane. A hoist cable runs from an anchor on the floor to a hook above and to the side; a stay-guy pulls a mast down-and-out-and-back. The component method survives the third dimension untouched — there are simply three sums instead of two — but two new questions appear, and both are answered by the same object, the UNIT VECTOR ALONG A LINE. First: how do we specify a force\u2019s direction in space cleanly, given that "north-east-ish and up" is not engineering language? Second: how do we build the direction from the geometry the problem actually gives us — two points?',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The unit vector along a line',
      text: 'If $A$ and $B$ are two points with position vectors $\u005cvec r_A$ and $\u005cvec r_B$, the vector from $A$ to $B$ is $\u005cvec{AB} = \u005cvec r_B \u2212 \u005cvec r_A$, and the UNIT VECTOR along $AB$ is $\u005cvec\u005clambda_{AB} = \u005cvec{AB}/\u005c|\u005cvec{AB}\u005c|$ — the displacement divided by its own length. A force of magnitude $F$ directed from $A$ toward $B$ is then $\u005cvec F = F\u005c,\u005cvec\u005clambda_{AB}$: the scalar physics times the pure direction.',
    },
    {
      kind: 'para',
      text: 'The construction deserves a slow read because it is the 3D workhorse of the whole book. Take the difference of the two position vectors: that hands you a vector with the RIGHT direction but usually the wrong length (it measures the distance between the points, not the force). Dividing by that length strips the size away and leaves a pure direction — a vector of length 1, all steering and no push. Multiplying by the force magnitude puts the physics back. In the chapter\u2019s pinned witness, $A = (1, 2, 3)$ and $B = (3, 8, 12)$: the displacement is $(2, 6, 9)$, its length is $\u005csqrt(4 + 36 + 81) = \u221a121 = 11$ exactly, and the unit direction is $(2/11, 6/11, 9/11)$. A 550 N force along $AB$ is $550 \u00d7 (2, 6, 9)/11 = 50 \u00d7 (2, 6, 9) = (100, 300, 450)$ N — every component exact, because the length came out an integer.',
    },
    {
      kind: 'para',
      text: 'The components of a unit direction vector have names of their own: they are the DIRECTION COSINES, the cosines of the three angles $\u03b1$, $\u03b2$, $\u03b3$ that the vector makes with the positive x-, y- and z-axes. For $\u005cvec\u005clambda = (\u005ccos\u03b1, \u005ccos\u03b2, \u005ccos\u03b3)$ the witness reads $\u005ccos\u03b1 = 2/11$, $\u005ccos\u03b2 = 6/11$, $\u005ccos\u03b3 = 9/11$, giving the axis angles $79.524318\u00b0$, $56.944269\u00b0$ and $35.096801\u00b0$ — the vector leans furthest from the x-axis (whose component is smallest) and closest to the z-axis. And the direction cosines are not three independent numbers: they carry their own built-in receipt, the identity that this lesson derives below and chapter 1.3 will use as an automatic self-check on every cable direction.',
    },
    {
      kind: 'derivation',
      title: 'The direction-cosine identity: cos²α + cos²β + cos²γ = 1',
      statement: 'Show that the direction cosines of ANY vector satisfy $\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$ — so the three cosines always square-sum to exactly one, whatever the vector\u2019s length or direction.',
      steps: [
        {
          label: 'Write the cosines as components over magnitude',
          formula: '\u005ccos\u03b1 = \u005cfrac{v_x}{\u005c|\u005cvec v\u005c|}, \u005cquad \u005ccos\u03b2 = \u005cfrac{v_y}{\u005c|\u005cvec v\u005c|}, \u005cquad \u005ccos\u03b3 = \u005cfrac{v_z}{\u005c|\u005cvec v\u005c|}',
          explanation: 'Each direction cosine is the vector\u2019s component along that axis divided by the vector\u2019s magnitude — the adjacent-side-over-hypotenuse reading of the angle $\u03b1$ between $\u005cvec v$ and the x-axis, and likewise for $\u03b2$ and $\u03b3$.',
        },
        {
          label: 'Square and sum',
          formula: '\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = \u005cfrac{v_x\u00b2 + v_y\u00b2 + v_z\u00b2}{\u005c|\u005cvec v\u005c|\u00b2}',
          explanation: 'The squares share the same denominator, so they collect over it — and the numerator is now exactly the magnitude-squared formula for the original components.',
        },
        {
          label: 'Recognise the magnitude',
          formula: 'v_x\u00b2 + v_y\u00b2 + v_z\u00b2 = \u005c|\u005cvec v\u005c|\u00b2 \u005cquad \u005cRightarrow \u005cquad \u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = \u005cfrac{\u005c|\u005cvec v\u005c|\u00b2}{\u005c|\u005cvec v\u005c|\u00b2} = 1',
          explanation: 'The definition of magnitude cancels the fraction to 1 — for every vector in space, with no assumption beyond the Pythagorean build of the magnitude itself.',
        },
        {
          label: 'Witness it on the pinned census',
          formula: '\u005cfrac{4 + 36 + 81}{121} = \u005cfrac{121}{121} = 1',
          explanation: 'For $\u005cvec v = (2, 6, 9)$ the squares are 4, 36, 81 and the magnitude squared is 121: the identity holds exactly, and the engine confirms it on every witness direction of the chapter.',
        },
      ],
      result: 'The direction cosines of every vector satisfy $\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$ exactly — the receipt that tells you a computed triple of cosines is a genuine direction and not three numbers in a trench coat.',
    },
    {
      kind: 'figure',
      caption: 'The 3D direction-cosine cage. The axonometric axes carry v = (2, 6, 9) (orange) with its dashed amber component path 2 along x, 6 along y, 9 along z; the direction angles are α = 79.52° from x, β = 56.94° from y and γ = 35.10° from z, and their cosines square-sum to exactly 1.',
      svg: mech1BCage({
        aria: 'A three-dimensional axonometric cage with axes x, y and z, the vector v equal to 2, 6, 9 drawn as an orange arrow, dashed component legs labelled 2, 6 and 9, and direction angle labels alpha 79.52, beta 56.94 and gamma 35.10 degrees.',
        title: 'THE DIRECTION-COSINE CAGE: v = (2, 6, 9), |v| = 11',
        comps: ['2', '6', '9'],
        vLab: 'v = (2, 6, 9)',
        note: 'cosines (2/11, 6/11, 9/11): squares (4 + 36 + 81)/121 = 1 exactly',
      }),
    },
    {
      kind: 'table',
      caption: 'The direction-cosine census — unit directions as receipts: each row squares-sums to exactly 1',
      head: ['Direction', 'Unit vector', 'cos α, cos β, cos γ', 'Axis angles (α, β, γ)'],
      rows: [
        ['$AB$ from $(1,2,3)$ to $(3,8,12)$', '$(2, 6, 9)/11$', '$2/11, \\ 6/11, \\ 9/11$', '$79.524318\u00b0, \\ 56.944269\u00b0, \\ 35.096801\u00b0$'],
        ['the 3-4-12 family', '$(3, 4, 12)/13$', '$3/13, \\ 4/13, \\ 12/13$', '$76.657636\u00b0, \\ 72.079787\u00b0, \\ 22.619865\u00b0$'],
        ['identity receipt', '$(\u005ccos\u03b1, \u005ccos\u03b2, \u005ccos\u03b3)$', '$\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$', 'for every vector, always'],
      ],
    },
    {
      kind: 'example',
      title: 'A cable runs from A = (1, 2, 3) m to B = (3, 8, 12) m and pulls its anchor at A with a tension of 550 N directed from A toward B. Write the force as a Cartesian vector.',
      steps: [
        'Sol. Take the displacement: $\u005cvec{AB} = (3 \u2212 1, \\ 8 \u2212 2, \\ 12 \u2212 3) = (2, 6, 9)$ m.',
        'Compute its length: $\u005c|\u005cvec{AB}\u005c| = \u221a(4 + 36 + 81) = \u221a121 = 11$ m \u2014 an integer, which is why this witness was chosen.',
        'Build the unit vector: $\u005cvec\u005clambda_{AB} = (2/11, \\ 6/11, \\ 9/11)$, with direction cosines $2/11$, $6/11$, $9/11$.',
        'Multiply by the magnitude: $\u005cvec F = 550 \u005c,\u005cvec\u005clambda_{AB} = 50 \u00d7 (2, 6, 9) = (100, 300, 450)$ N \u2014 exact components, no rounding anywhere.',
        'Check with the receipt: $(100\u00b2 + 300\u00b2 + 450\u00b2) = 10000 + 90000 + 202500 = 302500$, and $\u221a302500 = 550$ N \u2014 the magnitude comes back exactly; the cosines square-sum to $(4 + 36 + 81)/121 = 1$.',
        'Hence the cable pulls its anchor with the Cartesian force $(100, \\ 300, \\ 450)$ N \u2014 ready to enter any equilibrium sum of Lesson 1.3.',
      ],
      figures: [
        {
          caption: 'The 3D cage for Illustration 4: the force of 550 N lives along the pinned (2, 6, 9) direction; its exact Cartesian form is (100, 300, 450) N, and the dashed legs carry the component sizes.',
          svg: mech1BCage({
            aria: 'The axonometric cage showing a force arrow along the direction 2, 6, 9 with dashed component legs labelled 100, 300 and 450 newtons.',
            title: 'A 550 N FORCE ALONG AB = (2, 6, 9): EXACT COMPONENTS',
            comps: ['100', '300', '450'],
            vLab: 'F = 550 N',
            note: 'F = 550(2, 6, 9)/11 = (100, 300, 450) N — magnitude × unit vector',
          }),
        },
      ],
      answer: '$\u005cvec F = (100, \\ 300, \\ 450)$ N, built from $\u005cvec\u005clambda_{AB} = (2, 6, 9)/11$',
    },
    /* -------------------------------------------------------------- */
    /* 8. THE IDENTITIES FOLD — dot and cross                         */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Dot and Cross Products: the Working Identities' },
    {
      kind: 'para',
      text: 'Every multiplication you have met so far has been scalar times vector — a magnitude stretching or shrinking a direction. Vectors can also be multiplied by EACH OTHER, and the surprise is that there is not one way but two, each with its own personality and its own engineering job. The DOT PRODUCT reads how much of one vector lies ALONG another — it answers projection questions: how much of a slanted pull actually drives the sled forward? The CROSS PRODUCT reads how much one vector is TILTED from another — it answers perpendicularity questions: how big is the parallelogram the two vectors span, and which way does its normal point? This section is the lesson\u2019s identities fold: the two products, their properties, and their pinned numeric census, all in one place — because from chapter 2 onward these are working tools, not topics.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The dot product (scalar product)',
      text: 'The dot product of vectors $\u005cvec a$ and $\u005cvec b$ is said to be the scalar $\u005cvec a \u005ccdot \u005cvec b = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8$, where $\u03b8$ is the angle between them ($0\u00b0$ to $180\u00b0$). In rectangular components the same scalar is $\u005cvec a \u005ccdot \u005cvec b = a_x b_x + a_y b_y + a_z b_z$. Both forms are in force at once: the geometric form tells you WHAT it measures, the component form tells you how to COMPUTE it.',
    },
    {
      kind: 'derivation',
      title: 'The two dot-product forms agree',
      statement: 'Show that the component formula $a_x b_x + a_y b_y$ (written in the plane) equals the geometric formula $\u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8$, so the computational shortcut is licensed by the geometric definition.',
      steps: [
        {
          label: 'Parametrise both vectors by their angles',
          formula: '\u005cvec a = \u005c|\u005cvec a\u005c|(\u005ccos\u03c6, \u005c \u005csin\u03c6), \u005cquad \u005cvec b = \u005c|\u005cvec b\u005c|(\u005ccos\u03c8, \u005c \u005csin\u03c8)',
          explanation: 'Every plane vector can be written as its length times the unit vector at its own angle — $\u03c6$ for $\u005cvec a$, $\u005cpsi$ for $\u005cvec b$ — so the angle between them is $\u03b8 = \u03c8 \u2212 \u03c6$.',
        },
        {
          label: 'Multiply components term by term',
          formula: 'a_x b_x + a_y b_y = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|(\u005ccos\u03c6\u005ccos\u03c8 + \u005csin\u03c6\u005csin\u03c8)',
          explanation: 'Straight algebra: the products of the i-parts and of the j-parts collect into one bracket of trigonometric products.',
        },
        {
          label: 'Apply the cosine difference identity',
          formula: '\u005ccos\u03c6\u005ccos\u03c8 + \u005csin\u03c6\u005csin\u03c8 = \u005ccos(\u03c8 \u2212 \u03c6) = \u005ccos\u03b8',
          explanation: 'The standard identity does the geometry in one stroke — and the bracket becomes the cosine of the angle between the vectors, which is exactly the geometric definition.',
        },
        {
          label: 'Carry the same algebra to 3D',
          formula: 'a_x b_x + a_y b_y + a_z b_z = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8',
          explanation: 'The same computation with unit vectors built from direction cosines, using $\u005ccos\u03b8 = \u005ccos\u03b1_a\u005ccos\u03b1_b + \u005ccos\u03b2_a\u005ccos\u03b2_b + \u005ccos\u03b3_a\u005ccos\u03b3_b$, extends the agreement to space — the component form is universal.',
        },
      ],
      result: 'The geometric and component forms of the dot product are the same object: $\u005cvec a \u005ccdot \u005cvec b = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005ccos\u03b8 = a_x b_x + a_y b_y + a_z b_z$ — compute with components, interpret geometrically.',
    },
    {
      kind: 'para',
      text: 'The dot product\u2019s properties follow in one pass, each with its verified instance from the pinned census $\u005cvec a = (2, 3, 6)$ (so $\u005c|\u005cvec a\u005c| = \u005csqrt 49 = 7$) and $\u005cvec b = (1, 4, 8)$ (so $\u005c|\u005cvec b\u005c| = \u005csqrt 81 = 9$):',
    },
    {
      kind: 'list',
      items: [
        'Commutative: $\u005cvec a \u005ccdot \u005cvec b = \u005cvec b \u005ccdot \u005cvec a = 62$ — the census computes $2 + 12 + 48 = 62$ either way; order is irrelevant.',
        'Distributive over addition: $\u005cvec a \u005ccdot (\u005cvec b + \u005cvec a) = \u005cvec a \u005ccdot \u005cvec b + \u005cvec a \u005ccdot \u005cvec a = 62 + 49 = 111$ \u2014 verified exactly.',
        'Self-dot: $\u005cvec a \u005ccdot \u005cvec a = 4 + 9 + 36 = 49 = \u005c|\u005cvec a\u005c|\u00b2$ \u2014 the squared magnitude is the self-dot; this is why dotting with itself measures a vector\u2019s size.',
        'Perpendicularity: $\u005cvec a \u005ccdot \u005cvec b = 0$ if and only if the vectors are perpendicular (for nonzero vectors) \u2014 the witness $(4, 1, \u22123) \u005ccdot (1, 2, 2) = 4 + 2 \u2212 6 = 0$ certifies that pair as perpendicular with no angle computation at all.',
        'The angle recovered: $\u005ccos\u03b8 = \u005cfrac{\u005cvec a \u005ccdot \u005cvec b}{\u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|} = 62/63$, so $\u03b8 = 10.222179\u00b0$ \u2014 a shallow angle: two nearly-aligned vectors, which is exactly what a large positive dot says.',
      ],
    },
    {
      kind: 'para',
      text: 'The engineering use is the PROJECTION: the amount of $\u005cvec b$ pointing along $\u005cvec a$ is the scalar $(\u005cvec a \u005ccdot \u005cvec b)/\u005c|\u005cvec a\u005c|$ — the dot divided by the length of the direction you project onto. Here the projection of $\u005cvec b$ on $\u005cvec a$ is $62/7 = 8.857143$ units of a-length. The sled Illustration below turns this into the question an engineer actually asks: how much of a slanted pull is doing useful work along the track, and how much is wasted lifting against it?',
    },
    {
      kind: 'example',
      title: 'A sled is hauled by a 700 N force directed along the unit vector (4, 3)/5, while the track runs along the unit vector (3, 4)/5. Find the component of the pull along the track, the component across it, and the angle between pull and track.',
      steps: [
        'Sol. Compute the cosine of the angle between the two unit directions: $\u005ccos\u03b8 = (4/5)(3/5) + (3/5)(4/5) = 12/25 + 12/25 = 24/25$ \u2014 exact, no calculator.',
        'So, the angle is $\u03b8 = \u005carccos(24/25) = 16.260205\u00b0$: the pull is only a little off the track.',
        'Take the projection (the dot with the unit track vector): the drive component is $700 \u00d7 24/25 = 672$ N along the track \u2014 this is the part that actually drags the sled forward.',
        'The across-track component is the perpendicular remainder: $700 \u005csin\u03b8 = 700 \u00d7 7/25 = 196$ N \u2014 the part wasted lifting the runners (here the 7-24-25 family pays out again).',
        'Check: $672\u00b2 + 196\u00b2 = 451584 + 38416 = 490000 = 700\u00b2$ \u2014 the two components rebuild the full pull exactly.',
        'Hence $672$ N drives the sled and $196$ N wastes itself across the track, with the pull inclined at $16.26\u00b0$ to the run.',
      ],
      answer: 'drive $672$ N along the track, waste $196$ N across it; $\u03b8 = 16.260205\u00b0$ (cos $\u03b8 = 24/25$)',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The cross product (vector product)',
      text: 'The cross product of vectors $\u005cvec a$ and $\u005cvec b$ is said to be the VECTOR $\u005cvec a \u005ctimes \u005cvec b$ whose magnitude is $\u005c|\u005cvec a\u005ctimes\u005cvec b\u005c| = \u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005csin\u03b8$ and whose direction is perpendicular to BOTH $\u005cvec a$ and $\u005cvec b$, pointed by the right-hand rule: curl the fingers of the right hand from $\u005cvec a$ toward $\u005cvec b$ through the angle $\u03b8$, and the thumb gives $\u005cvec a \u005ctimes \u005cvec b$. In rectangular components, $\u005cvec a \u005ctimes \u005cvec b = (a_y b_z \u2212 a_z b_y, \\ a_z b_x \u2212 a_x b_z, \\ a_x b_y \u2212 a_y b_x)$.',
    },
    {
      kind: 'figure',
      caption: 'The cross product read. The parallelogram spanned by a = (2, 3, 6) and b = (1, 4, 8) is the tinted panel; curling from a to b (green arc) drives the right hand so the thumb — the teal arrow — is the unit normal n = (0, −2, 1)/√5. The magnitude |a×b| = 5√5 = 11.180340 is simultaneously the parallelogram\u2019s area and |a||b|sin θ: two identities, one number.',
      svg: mech1BCross({
        aria: 'A tinted parallelogram spanned by two orange vectors a and b from a common origin, a green curl arc from a to b, and a teal upward arrow showing the unit normal direction, labelled n equal to 0, minus 2, 1 over root 5.',
        title: 'THE CROSS PRODUCT: AREA + NORMAL, BY THE RIGHT HAND',
        nLab: 'n = (0, \u22122, 1)/\u221a5',
        note: '|a\u00d7b| = |a||b| sin \u03b8 = 5\u221a5 = 11.180340 — the parallelogram\u2019s area',
      }),
    },
    {
      kind: 'para',
      text: 'The cross product\u2019s properties, each verified on the same census pair, show a temperament opposite to the dot\u2019s at every point:',
    },
    {
      kind: 'list',
      items: [
        'Anticommutative: $\u005cvec b \u005ctimes \u005cvec a = \u2212(\u005cvec a \u005ctimes \u005cvec b)$ \u2014 the census computes $\u005cvec a \u005ctimes \u005cvec b = (0, \u221210, 5)$ and $\u005cvec b \u005ctimes \u005cvec a = (0, 10, \u22125)$; reversing the order flips the normal. Order is everything here, which is why the right-hand rule names a DIRECTION and not just a size.',
        'Self-cross: $\u005cvec a \u005ctimes \u005cvec a = (0, 0, 0)$ \u2014 a vector is parallel to itself, $\u005csin 0\u00b0 = 0$: no span, no area, no normal.',
        'Parallelism detector: $\u005cvec a \u005ctimes \u005cvec b = \u005cvec 0$ if and only if the vectors are parallel \u2014 the witness $(3, 6, 9) \u005ctimes (1, 2, 3) = (18 \u2212 18, \\ 9 \u2212 9, \\ 6 \u2212 6) = \u005cvec 0$ certifies $(3, 6, 9) = 3(1, 2, 3)$ as parallel without dividing.',
        'The area reading: $\u005c|\u005cvec a \u005ctimes \u005cvec b\u005c| = 5\u221a5 = 11.180340$ is the area of the parallelogram spanned by $\u005cvec a$ and $\u005cvec b$ \u2014 the cross is a vector, and its MAGNITUDE is that area.',
        'The two identities AGREE: the geometric magnitude $\u005c|\u005cvec a\u005c|\u005c|\u005cvec b\u005c|\u005csin\u03b8 = 63 \u00d7 \u221a(1 \u2212 (62/63)\u00b2) = \u221a125$ equals the component-route $\u005csqrt(0\u00b2 + 10\u00b2 + 5\u00b2) = \u221a125$ exactly \u2014 the lesson\u2019s signature check, both routes one number.',
        'The unit normal: $(\u005cvec a \u005ctimes \u005cvec b)/\u005c|\u005cvec a \u005ctimes \u005cvec b\u005c| = (0, \u22122, 1)/\u221a5$ \u2014 a unit vector (squares $(4 + 1)/5 = 1$) perpendicular to both spanners: $(0, \u22122, 1) \u005ccdot \u005cvec a = \u22126 + 6 = 0$ and $(0, \u22122, 1) \u005ccdot \u005cvec b = \u22128 + 8 = 0$, both zero as the definition demands.',
      ],
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Two instruments, one pair of vectors',
      text: 'For the same census pair the dot reads 62 (they lean together) and the cross reads 11.18 (they are also somewhat tilted). The instruments are complementary: the dot is largest when vectors ALIGN ($\u005ccos\u03b8$ peaks at 1) and dies when they are perpendicular; the cross is largest when they TILT ($\u005csin\u03b8$ peaks at 1) and dies when they are parallel. Between them they settle every angular relationship a mechanics problem can ask \u2014 and in chapter 2 the cross grows into the moment of a force, the quantity that turns forces about points.',
    },
    /* -------------------------------------------------------------- */
    /* 9. exam corner + the component census receipt                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The exam corner' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: resolve first, add second, name the angle last',
      text: 'Four habits collect the marks on this material, drilled in this order. RESOLVE FIRST: the component sum is the default route for ANY force system; the parallelogram law earns its keep as the two-force geometric check (the cos = 16/65 cross-check of Illustration 2) and as the source of the law of cosines, not as the everyday computer. SPEND THE FAMILY: a direction seeded with (3, 4, 5), (5, 12, 13), (7, 24, 25) or their kin resolves in exact integers — examiners plant these angles on purpose, so recognize $\\cos\\theta = 4/5$ on sight and write components with no calculator. NAME ANGLES WITH ATAN2 HONESTY: the reference arctangent is not the direction angle until the quadrant signs have spoken — the force (\u2212100, 240) N points at $112.619865\u00b0$, not $67.380135\u00b0$, and one quadrant slip costs the whole mark. CLOSE THE RECEIPTS: in space, cos\u00b2\u03b1 + cos\u00b2\u03b2 + cos\u00b2\u03b3 = 1 is a free self-check on every computed direction (121/121 on the pinned witness); in the plane, rebuild the magnitude from the summed components to catch transcription slips. THE TWO PRODUCTS ARE ONE MARK EACH: dot for projection (how much of the pull drives ALONG the track) and perpendicularity (dot = 0); cross for the spanned area and the unit normal, and for parallelism (cross = the zero vector). Guaranteed openers from this lesson\u2019s register: a two-force resultant at a seeded angle ($87.177979$ N), a component sum with one mirrored force ($617.737808$ N), a direction-cosine rebuild ($780$ N from three cables), and one projection question (cos $\u03b8 = 62/63$).',
    },
    {
      kind: 'table',
      caption: 'The component census — the exact-Pythagorean fast paths and the honest angles. The (3, 4, 5) angle is 36.869898°, NOT 37°: the "\u2248 37\u00b0" reflex is the trap this table exists to kill; likewise the (5, 12, 13) angle is 67.380135°, not 67°.',
      head: ['Force', 'Direction family', 'Components (N)', 'Honest direction angle'],
      rows: [
        ['$300$ N at the 3-4-5 angle', '$(3, 4, 5)$', '$(240, 180)$', '$36.869898\u00b0$ from +x'],
        ['$400$ N at the 3-4-5 angle', '$(3, 4, 5)$', '$(320, 240)$', '$36.869898\u00b0$ from +x'],
        ['$500$ N at the 3-4-5 angle', '$(3, 4, 5)$', '$(400, 300)$', '$36.869898\u00b0$ from +x'],
        ['$260$ N at the mirrored 5-12-13 angle', '$(\u22125/13, \\ 12/13)$', '$(\u2212100, 240)$', '$67.380135\u00b0$ above the \u2212x axis ($112.619865\u00b0$ from +x)'],
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. terms                                                      */
    /* -------------------------------------------------------------- */
    {
      kind: 'terms',
      items: [
        { term: 'vector', def: 'A quantity carrying a magnitude AND a direction, written $\\vec F$ with plain magnitude $F$ or $\\|\\vec F\\|$. Force is this chapter\u2019s working vector — a 500 N pull is not fully described until its direction is stated — while mass, time and energy are scalars, settled by one number.' },
        { term: 'resultant', def: 'The single force that replaces a system of concurrent forces with the same external effect on the particle: same magnitude, same direction, same point. Found geometrically by the parallelogram law for two forces, and algebraically by summing rectangular components for any number, in a plane or in space.' },
        { term: 'parallelogram law', def: 'Place two forces tail to tail at $O$, complete the parallelogram with translated copies, and the diagonal from $O$ is the resultant: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\\cos\\theta$ (the law of cosines), with direction from $P$ by the law of sines. The head-to-tail triangle draws the same diagonal with less ink.' },
        { term: 'rectangular components', def: 'The perpendicular shadows of a force on the axes: $F_x = F\\cos\\theta$, $F_y = F\\sin\\theta$. Once every force is resolved, addition becomes two scalar sums $R_x = \\Sigma F_x$, $R_y = \\Sigma F_y$ — and the exact-Pythagorean families (3, 4, 5) and (5, 12, 13) pay those components in integers.' },
        { term: 'unit vector', def: 'A vector of length 1 carrying pure direction, stripped of size. Along a line $AB$ it is $\\vec\\lambda_{AB} = \\vec{AB}/\\|\\vec{AB}\\|$ — the displacement divided by its own length — and a force of magnitude $F$ along it is $\\vec F = F\\,\\vec\\lambda_{AB}$: the scalar physics times the pure direction.' },
        { term: 'direction cosines', def: 'The components of a unit direction: $\\cos\\alpha, \\cos\\beta, \\cos\\gamma$, the cosines of the angles the vector makes with the positive x-, y- and z-axes. They are not independent — they satisfy the receipt $\\cos\u00b2\\alpha + \\cos\u00b2\\beta + \\cos\u00b2\\gamma = 1$, the built-in check that a computed triple is a genuine direction.' },
        { term: 'dot product', def: 'The scalar $\\vec a \\cdot \\vec b = \\|\\vec a\\|\\|\\vec b\\|\\cos\\theta = a_x b_x + a_y b_y + a_z b_z$: geometric form for meaning, component form for computing. It reads ALIGNMENT — largest when vectors align, zero exactly when they are perpendicular — and answers projection questions: how much of this force drives along that line?' },
        { term: 'cross product', def: 'The vector $\\vec a \\times \\vec b$ of magnitude $\\|\\vec a\\|\\|\\vec b\\|\\sin\\theta$, perpendicular to BOTH factors, pointed by the right-hand rule; anticommutative, so order names the direction. Its magnitude is the area of the parallelogram the two vectors span, and it detects parallelism: $\\vec a \\times \\vec b = \\vec 0$ if and only if the vectors are parallel.' },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 11. formula cards                                              */
    /* -------------------------------------------------------------- */
    {
      kind: 'formula',
      name: 'Resultant by the law of cosines',
      latex: 'R^2 = P^2 + Q^2 + 2PQ\\cos\\theta',
      note: 'the parallelogram law computed; direction from P by the law of sines, sin \u03b1 / Q = sin \u03b8 / R \u2014 witness: 40 N and 60 N at 60\u00b0 give R = 87.177979 N at \u03b1 = 36.586776\u00b0',
    },
    {
      kind: 'formula',
      name: 'Rectangular components',
      latex: 'F_x = F\\cos\\theta, \\qquad F_y = F\\sin\\theta',
      note: 'the exact families (3, 4, 5) and (5, 12, 13) pay integer components; the honest angles are 36.869898\u00b0 and 67.380135\u00b0 \u2014 NOT 37\u00b0',
    },
    {
      kind: 'formula',
      name: 'The unit vector along a line',
      latex: '\\vec\\lambda_{AB} = \\frac{\\vec r_B − \\vec r_A}{\\|\\vec r_B − \\vec r_A\\|}, \\qquad \\vec F = F\\,\\vec\\lambda_{AB}',
      note: 'two points buy the direction; the witness (2, 6, 9)/11 turns a 550 N pull into the exact Cartesian force (100, 300, 450) N',
    },
    {
      kind: 'formula',
      name: 'The direction-cosine identity',
      latex: '\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1',
      note: 'the 3D receipt: every genuine direction squares-sums to one \u2014 witness (4 + 36 + 81)/121 = 121/121 for the pinned (2, 6, 9)',
    },
    {
      kind: 'formula',
      name: 'The dot product',
      latex: '\\vec a \\cdot \\vec b = \\|\\vec a\\|\\,\\|\\vec b\\|\\cos\\theta = a_x b_x + a_y b_y + a_z b_z',
      note: 'the projection scalar; census pair gives 62 and cos \u03b8 = 62/63 (\u03b8 = 10.222179\u00b0); zero if and only if perpendicular',
    },
    {
      kind: 'formula',
      name: 'The cross product magnitude',
      latex: '\\|\\vec a \\times \\vec b\\| = \\|\\vec a\\|\\,\\|\\vec b\\|\\sin\\theta',
      note: 'the spanned parallelogram\u2019s area; census witness 5\u221a5 = 11.180340 by BOTH routes; zero if and only if parallel',
    },
    /* -------------------------------------------------------------- */
    /* 12. self-check quiz (key pinned [2, 0, 3, 1, 2])               */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'Two concurrent forces $P = 40$ N and $Q = 60$ N act at $60\u00b0$ to each other. The squared magnitude $R\u00b2$ of their resultant, by the parallelogram law, is \u2014',
          options: [
            '5200 N\u00b2, from R\u00b2 = P\u00b2 + Q\u00b2 = 1600 + 3600 \u2014 the cross term never contributes',
            '10000 N\u00b2, from R\u00b2 = (P + Q)\u00b2 = 1600 + 3600 + 4800 \u2014 the angle between the forces is irrelevant',
            '7600 N\u00b2, from R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ cos 60\u00b0 = 1600 + 3600 + 2400, so R = \u221a7600 = 87.177979 N',
            '2400 N\u00b2, from the cross term 2PQ cos 60\u00b0 alone \u2014 the two squares cancel at 60\u00b0',
          ],
          answer: 2,
          explain: 'The parallelogram law spends ALL three terms: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\\cos\\theta$, and at $60\u00b0$ the cross term is $2(40)(60)(1/2) = 2400$, so $R\u00b2 = 7600$ and $R = 20\\sqrt{19} = 87.177979$ N. Option (a) drops the cross term \u2014 that is the PERPENDICULAR-case value, licensed only at $\u03b8 = 90\u00b0$ where $\u005ccos\u03b8 = 0$. Option (b) is the collinear same-sense square: $(P + Q)\u00b2$ silently sets $\u005ccos\u03b8 = 1$, i.e. $\u03b8 = 0\u00b0$, which contradicts the given $60\u00b0$. Option (d) keeps only the cross term \u2014 the squares carry the two magnitudes and never cancel; a resultant assembled from nothing but the mutual tilt the leftover $\u221a2400 = 48.99$ N would be a “resultant” assembled from nothing but the mutual tilt — a value no licensed route produces. The law is one equation with all three terms, not a menu.',
        },
        {
          q: 'A 300 N force acts at the (3, 4, 5) angle above the +x axis (cos \u03b8 = 4/5, sin \u03b8 = 3/5). Its rectangular components are \u2014',
          options: [
            '(240, 180) N \u2014 Fx = 300 \u00d7 4/5 and Fy = 300 \u00d7 3/5, both exact',
            '(180, 240) N \u2014 the legs swapped, x taking the 3 leg and y taking the 4 leg',
            '(300, 180) N \u2014 the full magnitude kept on x and only the 3 leg on y',
            '(240, 300) N \u2014 the full magnitude kept on y and only the 4 leg on x',
          ],
          answer: 0,
          explain: 'Resolution multiplies the magnitude by the direction cosines: $F_x = F\\cos\u03b8 = 300 × 4/5 = 240$ N and $F_y = F\\sin\u03b8 = 300 × 3/5 = 180$ N, so the force is $(240, 180)$ N exactly \u2014 the (3, 4, 5) family pays in integers, no calculator. Option (b) swaps the legs: that pair describes 300 N at the COMPLEMENTARY angle $53.130102\u00b0$, where $\u005ccos\u03b8 = 3/5$. Options (c) and (d) keep $F$ itself as one component \u2014 but a component is the shadow of $F$ on an axis, strictly shorter than $F$ unless the force lies ON that axis; here the force is $36.869898\u00b0$ off both axes, so BOTH components must come in below 300. The honest angle is $36.869898\u00b0$, not $37\u00b0$: the family, not the slide-rule reflex, is the authority.',
        },
        {
          q: 'For $v = (2, 6, 9)$ the direction cosines are cos \u03b1 = 2/11, cos \u03b2 = 6/11, cos \u03b3 = 9/11. The direction-cosine identity says their squares sum to \u2014',
          options: [
            '9/121 \u2014 only the largest cosine squared survives the sum',
            '41/121 \u2014 the squares 4, 36 and 81 minus the magnitude squared',
            '11/121 \u2014 the components summed, divided by the magnitude squared',
            '121/121 = 1 exactly \u2014 (4 + 36 + 81)/121, the identity in action',
          ],
          answer: 3,
          explain: 'The identity $\u005ccos\u00b2\u03b1 + \u005ccos\u00b2\u03b2 + \u005ccos\u00b2\u03b3 = 1$ is exact for every vector: here $(2/11)\u00b2 + (6/11)\u00b2 + (9/11)\u00b2 = (4 + 36 + 81)/121 = 121/121 = 1$. Option (a) squares only one cosine \u2014 the identity demands all three, and even the largest cosine squared alone is $(9/11)\u00b2 = 81/121$, not $9/121$. Option (b) invents a subtraction: nothing in the derivation removes the magnitude squared \u2014 the numerator IS $v_x\u00b2 + v_y\u00b2 + v_z\u00b2 = \u005c|v\u005c|\u00b2$, which is why the fraction collapses to 1. Option (c) adds the components ($2 + 6 + 9 = 17$, not 11) \u2014 sums of raw components carry no cosine meaning; the identity squares FIRST, then sums. A triple of cosines that fails this receipt is arithmetic noise, not a direction.',
        },
        {
          q: 'For $a = (2, 3, 6)$ and $b = (1, 4, 8)$, the angle \u03b8 between them satisfies \u2014',
          options: [
            'cos \u03b8 = 62/7 \u2014 the dot divided by |a| only; |b| never enters',
            'cos \u03b8 = 62/63, so \u03b8 = arccos(62/63) = 10.222179\u00b0 \u2014 a shallow angle between nearly aligned vectors',
            'cos \u03b8 = 62/81 \u2014 the dot divided by |b|\u00b2; |a| never enters',
            'cos \u03b8 = 63/62 \u2014 larger than 1, so the vectors are antiparallel',
          ],
          answer: 1,
          explain: 'The dot is $a \\cdot b = 2 + 12 + 48 = 62$, the lengths are $\|a\| = 7$ and $\|b\| = 9$, and $\u005ccos\u03b8 = 62/(7 × 9) = 62/63$ \u2014 BOTH lengths enter the denominator. Then $\u03b8 = 10.222179\u00b0$, shallow, exactly what a large positive dot demands. Option (a) computes the projection of $b$ on $a$ in a-units ($62/7 = 8.857143$) \u2014 a length, not a cosine; it can exceed 1 with no contradiction. Option (b) divides by $\|b\|\u00b2$: one length times one SQUARED length is a mismatched unit, licensed by nothing. Option (d) inverts the fraction and then misreads the out-of-range value $63/62 > 1$ as antiparallelism \u2014 a cosine outside $[\u22121, 1]$ is a sign the arithmetic slipped, never a geometric verdict.',
        },
        {
          q: 'With $a = (2, 3, 6)$ and $b = (1, 4, 8)$, the cross product $a × b$ equals \u2014',
          options: [
            '(0, 10, \u22125) \u2014 the right-hand rule run from b toward a',
            '(10, 0, \u22125) \u2014 the j-slot and k-slot results interchanged',
            '(0, -10, 5), with magnitude \u221a125 = 5\u221a5 = 11.180340 \u2014 the parallelogram\u2019s area',
            '(0, \u221210, \u22125) \u2014 both non-i components negative',
          ],
          answer: 2,
          explain: 'The component formula gives $a × b = (a_y b_z \u2212 a_z b_y, \\ a_z b_x \u2212 a_x b_z, \\ a_x b_y \u2212 a_y b_x) = (24 \u2212 24, \\ 6 \u2212 16, \\ 8 \u2212 3) = (0, \u221210, 5)$, and its magnitude is $\u221a(0 + 100 + 25) = \u221a125 = 5√5 = 11.180340$ \u2014 which the geometric identity confirms: $63 × (5√5/63) = 5√5$, both routes one number. Option (a) is $b × a$, the anticommutative flip: curling the right hand from $b$ toward $a$ reverses the thumb. Option (b) scrambles the slots \u2014 the cyclic pattern fixes each slot to its own pair of components, and interchanging them is not a licensed rearrangement. Option (d) flips the k-slot: the third slot is $a_x b_y \u2212 a_y b_x = 8 \u2212 3 = +5$, and its sign is exactly what the right-hand rule and the normal $(0, \u22122, 1)/√5$ read.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 13. graded exercises (15, L1–L6, full Cengage solutions)       */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — resultants, components, and the two products',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'A 300 N force acts at the (3, 4, 5) angle above the +x axis. Resolve it into rectangular components, then rebuild the magnitude and the direction angle from the components.',
              solution: [
                'Sol. Read the family: (3, 4, 5) has leg 4 adjacent to the angle (along x) and leg 3 opposite it (along y), so cos \u03b8 = 4/5 and sin \u03b8 = 3/5.',
                'Resolve: $F_x = 300 × 4/5 = 240$ N and $F_y = 300 × 3/5 = 180$ N \u2014 exact integers, the family paying out with no calculator.',
                'Rebuild the magnitude: $√(240\u00b2 + 180\u00b2) = √(57600 + 32400) = √90000 = 300$ N \u2014 the round trip returns the given magnitude.',
                'Rebuild the angle: $θ = \\operatorname{atan2}(180, \\ 240) = 36.869898\u00b0$ \u2014 the honest angle; the reflex \u201c37\u00b0\u201d is the trap this lesson names.',
                'Hence $F = (240, \\ 180)$ N, a 300 N force at $36.869898\u00b0$ above the +x axis.',
              ],
              answer: 'F = (240, 180) N; |F| = 300 N at 36.869898° from +x — exact by the (3, 4, 5) family',
              figures: [
                {
                  caption: 'The (3, 4, 5) resolution drill for Exercise 1: legs 240 and 180 under hypotenuse 300, the honest angle 36.869898° marked at O — the family that pays exact components.',
                  svg: mech1BCompTri({
                    aria: 'Exercise 1: a 300 newton force at the 3, 4, 5 angle resolved into dashed legs 240 and 180 newtons along the axes, with the honest angle 36.8699 degrees marked at the origin.',
                  }),
                },
              ],
            },
            {
              q: 'A 260 N force acts at the (5, 12, 13) angle above the +x axis. Resolve it into rectangular components and verify the magnitude round-trips.',
              solution: [
                'Sol. The (5, 12, 13) family: leg 5 adjacent (along x), leg 12 opposite (along y), hypotenuse 13 \u2014 so cos \u03b8 = 5/13 and sin \u03b8 = 12/13.',
                'Resolve: $F_x = 260 × 5/13 = 100$ N and $F_y = 260 × 12/13 = 240$ N \u2014 exact, because $260 = 20 × 13$ lets the hypotenuse cancel.',
                'Rebuild: $√(100\u00b2 + 240\u00b2) = √(10000 + 57600) = √67600 = 260$ N \u2014 consistent.',
                'Direction: $θ = \\operatorname{atan2}(240, \\ 100) = 67.380135\u00b0$ \u2014 the 5-12-13 honest angle, steeper than its 3-4-5 cousin.',
                'Hence $F = (100, \\ 240)$ N at $67.380135\u00b0$ above the +x axis.',
              ],
              answer: 'F = (100, 240) N; |F| = 260 N at 67.380135° from +x — exact by the (5, 12, 13) family',
            },
            {
              q: 'A force has Cartesian form (−100, 240) N. Find its magnitude and its direction angle from the +x axis, and explain why the reference arctangent alone is not the answer.',
              solution: [
                'Sol. Magnitude first: $√((\u2212100)\u00b2 + 240\u00b2) = √(10000 + 57600) = √67600 = 260$ N.',
                'Reference angle: arctan$(240/100) = 67.380135\u00b0$ \u2014 the 5-12-13 angle again, but only as a REFERENCE.',
                'Quadrant check: $F_x = \u2212100 < 0$ and $F_y = 240 > 0$, so the vector lives in the second quadrant; atan2 does the correction: $θ = 180\u00b0 \u2212 67.380135\u00b0 = 112.619865\u00b0$ from +x \u2014 equivalently $67.380135\u00b0$ above the \u2212x axis.',
                'Verify by resolution: $260\\cos 112.619865\u00b0 = 260 × (\u22125/13) = \u2212100$ and $260\\sin 112.619865\u00b0 = 240$ \u2014 both components return exactly.',
                'Hence the force is 260 N at $112.619865\u00b0$ from +x; the negative x-component was the quadrant signal all along, and ignoring it would misplace the force by $45.24\u00b0$ into the first quadrant.',
              ],
              answer: '|F| = 260 N at 112.619865° from +x (67.380135° above the −x axis); components (−100, 240) N',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'Two perpendicular pulls act on a pin: 240 N due east and 180 N due north. Find the resultant by components and verify it by the law of cosines.',
              solution: [
                'Sol. Components: the east pull is $(240, 0)$ N and the north pull $(0, 180)$ N; perpendicular forces share no axis work, so $R = (240 + 0, \\ 0 + 180) = (240, 180)$ N.',
                'Magnitude: $√(240\u00b2 + 180\u00b2) = √90000 = 300$ N \u2014 the (3, 4, 5) family read backwards from legs 240 and 180.',
                'Direction: $θ = \\operatorname{atan2}(180, \\ 240) = 36.869898\u00b0$ from the eastward axis.',
                'Cross-check by the law of cosines at $\u03b8 = 90\u00b0$: $R\u00b2 = 240\u00b2 + 180\u00b2 + 2(240)(180)\\cos 90\u00b0 = 57600 + 32400 + 0 = 90000$ \u2014 the cross term dies at right angles, and the same 300 N returns.',
                'Hence the resultant is 300 N at $36.869898\u00b0$ north of east.',
              ],
              answer: 'R = (240, 180) N; |R| = 300 N at 36.869898° from +x (the law of cosines with cos 90° = 0 agrees)',
            },
            {
              q: 'For a = (2, 3, 6) and b = (1, 4, 8), compute a·b by components, recover the angle between the vectors from the geometric form, and verify a·a and b·b as receipts.',
              solution: [
                'Sol. Component form: $a \\cdot b = (2)(1) + (3)(4) + (6)(8) = 2 + 12 + 48 = 62$.',
                'Lengths: $\|a\| = √(4 + 9 + 36) = √49 = 7$ and $\|b\| = √(1 + 16 + 64) = √81 = 9$, so $\|a\|\|b\| = 63$.',
                'Geometric form: $\\cos\u03b8 = 62/63$, so $θ = \\arccos(62/63) = 10.222179\u00b0$ \u2014 shallow, as a large positive dot demands.',
                'Receipts: $a \\cdot a = 4 + 9 + 36 = 49 = \|a\|\u00b2$ and $b \\cdot b = 1 + 16 + 64 = 81 = \|b\|\u00b2$ \u2014 the self-dot is the squared magnitude, both exact here.',
                'Hence $a \\cdot b = 62$ with $\u005ccos\u03b8 = 62/63$ and $\u03b8 = 10.222179\u00b0$ between the vectors.',
              ],
              answer: 'a·b = 62 with |a| = 7, |b| = 9; cos θ = 62/63 and θ = 10.222179°',
            },
            {
              q: 'A 300 N pull at the (3, 4, 5) angle and a 400 N pull at the SAME angle act on the same pin. Sum them by components and explain why the resultant\u2019s angle comes out unchanged.',
              solution: [
                'Sol. Resolve both: 300 N at the 3-4-5 angle is $(240, 180)$ N and 400 N at the same angle is $(320, 240)$ N \u2014 two exact family payouts.',
                'Sum: $R = (240 + 320, \\ 180 + 240) = (560, 420)$ N.',
                'Magnitude: $√(560\u00b2 + 420\u00b2) = √(313600 + 176400) = √490000 = 700$ N.',
                'Direction: $\\operatorname{atan2}(420, \\ 560) = 36.869898\u00b0$ \u2014 the SAME angle as both forces. No accident: each force is a multiple of the unit direction $(4/5, 3/5)$, hence collinear, and collinear same-sense forces add to a longer vector on the same line.',
                'Hence $R = 700$ N at $36.869898\u00b0$ \u2014 same-family forces stay in family.',
              ],
              answer: 'R = (560, 420) N = 700 N at 36.869898° from +x — collinear same-family forces stay in family',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Forces P = 40 N and Q = 60 N act at 60° to each other. Find the resultant by the law of cosines and its direction from P by the law of sines; then verify the direction by the component route and close the force triangle.',
              solution: [
                'Sol. Law of cosines: $R\u00b2 = P\u00b2 + Q\u00b2 + 2PQ\\cos 60\u00b0 = 1600 + 3600 + 2(40)(60)(0.5) = 1600 + 3600 + 2400 = 7600$.',
                'So $R = √7600 = 20√19 = 87.177979$ N \u2014 inside the bounds $\|Q \u2212 P\| = 20$ and $P + Q = 100$, as any resultant must be.',
                'Direction by the law of sines: $\\frac{\\sin\u03b1}{Q} = \\frac{\\sin 60\u00b0}{R}$, so $\\sin\u03b1 = 51.961524/87.177979$ and $α = \\arcsin(51.961524/87.177979) = 36.586776\u00b0$ from the 40 N force.',
                'Component-route agreement: $\\operatorname{atan2}(60\\sin 60\u00b0, \\ 40 + 60\\cos 60\u00b0) = \\operatorname{atan2}(51.961524, \\ 70) = 36.586776\u00b0$ \u2014 both routes give the same $36.586776\u00b0$; the angle from Q is $60\u00b0 \u2212 36.586776\u00b0 = 23.413224\u00b0$.',
                'Force-triangle closure: $36.586776\u00b0 + 120\u00b0 + 23.413224\u00b0 = 180\u00b0$ \u2014 \u03b1, the supplement of the 60\u00b0 angle, and the angle at Q\u2019s side close the triangle exactly.',
                'Hence the resultant is $87.177979$ N at $36.586776\u00b0$ from the 40 N force.',
              ],
              answer: 'R = √7600 = 20√19 = 87.177979 N at α = 36.586776° from P (and 23.413224° from Q)',
            },
            {
              q: 'F1 = 500 N acts at the (3, 4, 5) angle above +x; F2 = 260 N acts at 112.619865° from +x (the mirrored 5-12-13 direction). Sum the forces by components, find the resultant\u2019s magnitude and direction, and cross-check the magnitude by the law of cosines.',
              solution: [
                'Sol. Resolve $F_1$: at the 3-4-5 angle, $F_1 = (400, \\ 300)$ N \u2014 exact.',
                'Resolve $F_2$: the mirrored 5-12-13 direction has unit components $(\u22125/13, 12/13)$, so $F_2 = (\u2212100, \\ 240)$ N \u2014 the negative x-leg doing the quadrant work.',
                'Sum: $R = (400 \u2212 100, \\ 300 + 240) = (300, \\ 540)$ N.',
                'Magnitude: $√(300\u00b2 + 540\u00b2) = √(90000 + 291600) = √381600 = 20√954 = 617.737808$ N.',
                'Direction: $θ = \\operatorname{atan2}(540, \\ 300) = 60.945396\u00b0$ from +x \u2014 first quadrant, no correction.',
                'Geometric cross-check: the angle between the forces is $112.619865\u00b0 \u2212 36.869898\u00b0 = 75.749967\u00b0$ with $\u005ccos\u03b8 = 16/65$ exactly, so $R\u00b2 = 500\u00b2 + 260\u00b2 + 2(500)(260)(16/65) = 317600 + 64000 = 381600$ \u2014 the same 381600 under the radical, both routes one number.',
                'Hence $R = 617.737808$ N at $60.945396\u00b0$ from the +x axis.',
              ],
              answer: 'R = (300, 540) N; |R| = 20√954 = 617.737808 N at 60.945396° from +x — the law-of-cosines route (cos between = 16/65) agrees exactly',
              figures: [
                {
                  caption: 'The component-sum diagram for Exercise 8, drawn head to tail: F1 laid down from O, F2 riding on F1\u2019s tip, and R closing the triangle from O — the head-to-tail reading of (400, 300) + (\u2212100, 240) = (300, 540) N.',
                  svg: mech1BSvg(640, 420, 'Exercise 8: the head to tail component sum with F1 of 400 and 300 newtons, F2 of minus 100 and 240 newtons riding on F1 tip, and resultant R of 300 and 540 newtons closing the triangle at 60.95 degrees.', [
                    mech1BLine(70, 330, 560, 330, c11.green, 2),
                    mech1BLine(120, 390, 120, 50, c11.teal, 2),
                    mech1BTxt(568, 334, 'x', 13, c11.ink, 'start'),
                    mech1BTxt(114, 56, 'y', 13, c11.ink, 'end'),
                    mech1BLine(120, 330, 340, 330, c11.amber, 2, '5 4'),
                    mech1BLine(340, 330, 340, 165, c11.amber, 2, '5 4'),
                    mech1BLine(340, 165, 285, 165, c11.amber, 2, '5 4'),
                    mech1BLine(285, 165, 285, 33, c11.amber, 2, '5 4'),
                    mech1BArrow(120, 330, 340, 165, c11.orange, 2.8),
                    mech1BArrow(340, 165, 285, 33, c11.teal, 2.8),
                    mech1BArrow(120, 330, 285, 33, c11.green, 3),
                    mech1BDot(120, 330, c11.ink, 4.5),
                    mech1BTxt(104, 346, 'O', 13, c11.ink, 'middle', '700'),
                    mech1BTxt(250, 255, 'F1 = (400, 300) N', 12, c11.orange, 'start'),
                    mech1BTxt(240, 24, 'F2 = (\u2212100, 240) N', 12, c11.tealInk, 'middle'),
                    mech1BTxt(205, 150, 'R = (300, 540) N', 12, c11.ink, 'end'),
                    mech1BTxt(230, 344, '400', 11.5, c11.amber),
                    mech1BTxt(352, 250, '300', 11.5, c11.amber, 'start'),
                    mech1BTxt(312, 179, '\u2212100', 11.5, c11.amber),
                    mech1BTxt(297, 100, '240', 11.5, c11.amber, 'start'),
                    mech1BArc(120, 330, 46, 0, -60.945396 * Math.PI / 180, c11.green, 2),
                    mech1BTxt(185, 291, '60.95°', 11.5, c11.ink),
                    mech1BTxt(320, 26, 'THE HEAD-TO-TAIL COMPONENT SUM: F1 THEN F2, R CLOSES FROM O', 13, c11.ink, 'middle', '700'),
                    mech1BTxt(320, 408, 'head to tail: F2 rides on F1\u2019s tip; R closes the triangle from O', 11.5, c11.tealInk),
                  ]),
                },
              ],
            },
            {
              q: 'For a = (2, 3, 6) and b = (1, 4, 8), compute a×b by the component formula, then verify its magnitude by BOTH routes — the component square-root and the geometric |a||b| sin θ — using cos θ = 62/63 from the dot census.',
              solution: [
                'Sol. Component formula: $a × b = (a_y b_z \u2212 a_z b_y, \\ a_z b_x \u2212 a_x b_z, \\ a_x b_y \u2212 a_y b_x)$.',
                'Substitute: $(3 × 8 \u2212 6 × 4, \\ 6 × 1 \u2212 2 × 8, \\ 2 × 4 \u2212 3 × 1) = (24 \u2212 24, \\ 6 \u2212 16, \\ 8 \u2212 3) = (0, \u221210, 5)$.',
                'Magnitude by components: $√(0\u00b2 + 100 + 25) = √125 = 5√5 = 11.180340$.',
                'Magnitude by the geometric identity: $\|a\|\|b\|\\sin\u03b8$ with $\\sin\u03b8 = √(1 \u2212 (62/63)\u00b2) = 5√5/63$, so $63 × (5√5/63) = 5√5$ \u2014 the two identities agree exactly.',
                'Hence $a × b = (0, \\ \u221210, \\ 5)$ with magnitude $5√5 = 11.180340$ \u2014 one number by two independent routes.',
              ],
              answer: 'a×b = (0, −10, 5); |a×b| = √125 = 5√5 = 11.180340, and |a||b| sin θ gives the same 5√5',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Three cables pull one ring with Cartesian forces (180, 0, 0) N, (0, 240, 0) N and (0, 0, 720) N. Find the resultant\u2019s magnitude, its direction cosines, its axis angles, and verify the direction-cosine identity.',
              solution: [
                'Sol. The three pulls are already Cartesian and mutually perpendicular, so the sums are trivial: $R = (180 + 0 + 0, \\ 0 + 240 + 0, \\ 0 + 0 + 720) = (180, \\ 240, \\ 720)$ N.',
                'Magnitude: $√(180\u00b2 + 240\u00b2 + 720\u00b2) = √(32400 + 57600 + 518400) = √608400 = 780$ N exactly, since $780\u00b2 = 608400$.',
                'Direction cosines: $\\cos\u03b1 = 180/780 = 3/13$, $\\cos\u03b2 = 240/780 = 4/13$, $\\cos\u03b3 = 720/780 = 12/13$ \u2014 the (3, 4, 12, 13) quadruple.',
                'Identity receipt: $(9 + 16 + 144)/169 = 169/169 = 1$ exactly \u2014 the triple is a genuine direction.',
                'Axis angles: $α = \\arccos(3/13) = 76.657636\u00b0$, $β = \\arccos(4/13) = 72.079787\u00b0$, $γ = \\arccos(12/13) = 22.619865\u00b0$ \u2014 note $\u03b3$ is exactly $90\u00b0 \u2212 67.380135\u00b0$, the 5-12-13 complement.',
                'Hence one 780 N force with direction cosines $(3/13, \\ 4/13, \\ 12/13)$ replaces the three cables.',
              ],
              answer: '|R| = 780 N with cosines (3/13, 4/13, 12/13); axis angles 76.657636°, 72.079787°, 22.619865°; the identity (9 + 16 + 144)/169 = 1 confirms the direction',
            },
            {
              q: 'A direction in space is carried by the vector (2, 6, 9). Compute its direction cosines and axis angles, verify the cos² identity, and then write the Cartesian force of a 275 N pull along this direction.',
              solution: [
                'Sol. Length: $√(2\u00b2 + 6\u00b2 + 9\u00b2) = √(4 + 36 + 81) = √121 = 11$ \u2014 an integer, which is why this witness pays exact ratios.',
                'Direction cosines: $\\cos\u03b1 = 2/11$, $\\cos\u03b2 = 6/11$, $\\cos\u03b3 = 9/11$.',
                'Axis angles: $α = \\arccos(2/11) = 79.524318\u00b0$, $β = \\arccos(6/11) = 56.944269\u00b0$, $γ = \\arccos(9/11) = 35.096801\u00b0$ \u2014 the vector leans farthest from x (smallest cosine) and nearest to z.',
                'Identity: $(4 + 36 + 81)/121 = 121/121 = 1$ exactly \u2014 the receipt closes.',
                'The force: $F = 275 × (2, 6, 9)/11 = 25 × (2, 6, 9) = (50, \\ 150, \\ 225)$ N; rebuild the magnitude: $√(2500 + 22500 + 50625) = √75625 = 275$ N.',
                'Hence the 275 N pull is $(50, \\ 150, \\ 225)$ N along axis angles $79.524318\u00b0$, $56.944269\u00b0$, $35.096801\u00b0$.',
              ],
              answer: 'cosines (2/11, 6/11, 9/11); angles 79.524318°, 56.944269°, 35.096801°; F = 275(2, 6, 9)/11 = (50, 150, 225) N',
              figures: [
                {
                  caption: 'The 3D axis cage for Exercise 11: the pinned direction (2, 6, 9) with axis angles \u03b1 = 79.52°, \u03b2 = 56.94° and \u03b3 = 35.10°, and the 275 N pull riding it as (50, 150, 225) N \u2014 magnitude times unit vector.',
                  svg: mech1BCage({
                    aria: 'Exercise 11: an axonometric cage with the direction 2, 6, 9 drawn as an orange arrow over dashed amber component legs, with axis angles alpha, beta and gamma marked.',
                    title: 'THE 3D AXIS CAGE: v = (2, 6, 9), |v| = 11',
                    comps: ['2', '6', '9'],
                    vLab: 'v = (2, 6, 9)',
                    note: 'cosines (2/11, 6/11, 9/11): squares (4 + 36 + 81)/121 = 121/121 = 1',
                  }),
                },
              ],
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Find \u03bb so that (2, \u03bb, 1) is perpendicular to (1, −1, 3), verify the answer by recomputing the dot, and show the nearby value \u03bb = 4 fails.',
              solution: [
                'Sol. The perpendicularity test: two nonzero vectors are perpendicular if and only if their dot is zero. Compute $(2, \\ \u03bb, \\ 1) \\cdot (1, \\ \u22121, \\ 3) = 2 \u2212 \u03bb + 3 = 5 \u2212 \u03bb$.',
                'Set the dot to zero: $5 \u2212 \u03bb = 0$ gives $λ = 5$.',
                'Verify: $(2, 5, 1) \\cdot (1, \u22121, 3) = 2 \u2212 5 + 3 = 0$ \u2014 certified. The neighbor $λ = 4$ leaves the dot at $2 \u2212 4 + 3 = 1 ≠ 0$: near-misses do not count.',
                'Same test on the lesson\u2019s witness: $(4, 1, \u22123) \\cdot (1, 2, 2) = 4 + 2 \u2212 6 = 0$ \u2014 the dot product settles perpendicularity with no angle computation at all.',
                'Hence $λ = 5$.',
              ],
              answer: 'λ = 5 — the dot 2 − λ + 3 = 5 − λ must vanish; λ = 4 leaves dot = 1 ≠ 0',
            },
            {
              q: 'For the census pair a = (2, 3, 6), b = (1, 4, 8) with a·b = 62: find the projection of b along a, the perpendicular remainder of b, and show the remainder equals |a×b|/|a|.',
              solution: [
                'Sol. The projection of $b$ along $a$ is the dot divided by the length projected onto: $(a \\cdot b)/\|a\| = 62/7 = 8.857143$ a-units \u2014 the amount of $b$ pointing along $a$.',
                'The perpendicular remainder: $|\u005cvec b_\u005cperp|\u00b2 = \u005c|b\u005c|\u00b2 \u2212 (8.857143)\u00b2 = 81 \u2212 3844/49 = (3969 \u2212 3844)/49 = 125/49$, so $|\u005cvec b_\u005cperp| = √125/7 = 5√5/7 = 1.597191$.',
                'The cross connection: $\|a × b\|/\|a\| = 11.180340/7 = 1.597191$ \u2014 EXACTLY the remainder. The cross magnitude cut down by $\|a\|$ IS the perpendicular part of $b$ relative to $a$.',
                'Rebuild check: $8.857143\u00b2 + 1.597191\u00b2 = 3844/49 + 125/49 = 3969/49 = 81 = \|b\|\u00b2$ \u2014 projection plus remainder rebuilds $b$ exactly.',
                'Hence the along part is $62/7 = 8.857143$ a-units and the across part is $5√5/7 = 1.597191$, certified two ways.',
              ],
              answer: 'projection = 62/7 = 8.857143 a-units; perpendicular remainder = 5√5/7 = 1.597191 = |a×b|/|a|',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'For the census pair a = (2, 3, 6), b = (1, 4, 8) with a×b = (0, −10, 5): build the unit normal, verify it is unit and perpendicular to BOTH spanners, compute b×a, and read the parallelogram\u2019s area.',
              solution: [
                'Sol. Unit normal: divide the cross by its own magnitude: $(0, \u221210, 5)/(5√5) = (0, \u22122, 1)/√5$.',
                'Receipt 1 (unit): squares $(4 + 1)/5 = 1$ \u2014 length exactly 1.',
                'Receipt 2 (perpendicular to both): $(0, \u22122, 1) \\cdot (2, 3, 6) = \u22126 + 6 = 0$ and $(0, \u22122, 1) \\cdot (1, 4, 8) = \u22128 + 8 = 0$ \u2014 both zero, as the definition demands.',
                'Orientation: $b × a = (0, 10, \u22125) = \u2212(a × b)$ \u2014 anticommutative; curling the right hand from $b$ toward $a$ flips the thumb, so the right-hand rule from $a$ toward $b$ fixes $(0, \u22122, 1)/√5$ as THE normal.',
                'Area reading: the parallelogram spanned by $a$ and $b$ has area $\|a × b\| = 5√5 = 11.180340$; the triangle half of it is $5.590170$.',
                'Hence the unit normal is $(0, \u22122, 1)/√5$, $b × a = (0, 10, \u22125)$, and the spanned area is $11.180340$.',
              ],
              answer: 'n = (0, −2, 1)/√5 (unit, perpendicular to both a and b); b×a = (0, 10, −5) = −(a×b); area |a×b| = 5√5 = 11.180340',
              figures: [
                {
                  caption: 'The right-hand normal read for Exercise 14: curling from a toward b sets the thumb along the unit normal n = (0, \u22122, 1)/\u221a5; the magnitude 5\u221a5 = 11.180340 arrives twice \u2014 by components and by |a||b| sin \u03b8.',
                  svg: mech1BCross({
                    aria: 'Exercise 14: the tinted parallelogram spanned by a and b from a common origin, the green curl arc from a to b, and the teal unit normal arrow labelled n.',
                    title: 'THE RIGHT-HAND NORMAL READ: a\u00d7b = (0, \u221210, 5)',
                    nLab: 'n = (0, \u22122, 1)/\u221a5',
                    note: '|a\u00d7b| = 5\u221a5 = 11.180340 = |a||b| sin \u03b8 — both identities, one number',
                  }),
                },
              ],
            },
            {
              q: 'The 120° twin: forces P = 40 N and Q = 60 N act at 120° to each other. Find the resultant by the law of cosines AND by components, give its direction from P, and compare with the 60° twin of Exercise 7.',
              solution: [
                'Sol. Law of cosines at $120\u00b0$: $R\u00b2 = 1600 + 3600 + 2(40)(60)\\cos 120\u00b0 = 5200 \u2212 2400 = 2800$, so $R = √2800 = 20√7 = 52.915026$ N.',
                'Component route: $P = (40, 0)$ and $Q = (60\\cos 120\u00b0, \\ 60\\sin 120\u00b0) = (\u221230, \\ 51.961524)$, so $R = (40 \u2212 30, \\ 0 + 51.961524) = (10, \\ 51.961524)$.',
                'Magnitude from components: $√(100 + 2700) = √2800$ \u2014 the same 2800 under the radical, both routes agreeing.',
                'Direction: $α = \\operatorname{atan2}(51.961524, \\ 10) = 79.106605\u00b0$ from $P$; the law of sines gives the same: $\\arcsin(60\\sin 120\u00b0/52.915026) = \\arcsin(0.981981) = 79.106605\u00b0$.',
                'Compare the 60\u00b0 twin: there $R = 87.177979$ N at $36.586776\u00b0$; opening the angle to $120\u00b0$ cut the resultant from $87.18$ to $52.92$ N and swung it toward Q \u2014 the cross term $2PQ\\cos\u03b8$ fell from $+2400$ to $\u22122400$.',
                'Hence the $120\u00b0$ resultant is $52.915026$ N at $79.106605\u00b0$ from the 40 N force.',
              ],
              answer: 'R = √2800 = 20√7 = 52.915026 N at 79.106605° from P; the component route (10, 51.961524) gives the same √2800',
            },
          ],
        },
      ],
    },
  ],
}
