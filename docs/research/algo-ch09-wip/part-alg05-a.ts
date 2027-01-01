import type { Block } from '../../../src/data/library/types'

/**
 * Seat 9.5 part A — "Geometric Algorithms: Convex Hull, Sweep Line, Cross Products".
 * Theory: the cross product as a turn signal, the segment-crossing test, the convex
 * hull as a rubber band, Graham's scan, and the shoelace area. Every number below is
 * computed from the pinned registers (orient((0,0),(2,0),(1,2)) = +4, hull of the
 * eight-point witness [(0,0),(3,1),(4,4),(0,3)], area 10). SVG builders are
 * module-private and carry the geo5a prefix so the assembler can inline them safely.
 * Palette: the sanctioned CS palette only.
 */

const geo5aC = {
  ink: '#1e293b', slate: '#334155', mid: '#64748b', soft: '#94a3b8', hair: '#e2e8f0', white: '#ffffff',
  blue: '#2563eb', green: '#059669', violet: '#7c3aed', red: '#dc2626',
  greenBg: '#dcfce7', greenInk: '#047857', greyBg: '#cbd5e1', redBg: '#fee2e2', blueBg: '#dbeafe', sand: '#fef9c3',
}
const geo5aFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const geo5aR = (n: number) => Math.round(n * 100) / 100

const geo5aText = (x: number, y: number, s: string, size = 12, color: string = geo5aC.ink, anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600') =>
  `<text x="${geo5aR(x)}" y="${geo5aR(y)}" font-family="${geo5aFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo5aLine = (x1: number, y1: number, x2: number, y2: number, color: string = geo5aC.slate, w = 2, dash?: string) =>
  `<line x1="${geo5aR(x1)}" y1="${geo5aR(y1)}" x2="${geo5aR(x2)}" y2="${geo5aR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5aRect = (x: number, y: number, w: number, h: number, fill: string = geo5aC.white, stroke: string = geo5aC.hair, sw = 1, rad = 0) =>
  `<rect x="${geo5aR(x)}" y="${geo5aR(y)}" width="${geo5aR(w)}" height="${geo5aR(h)}" rx="${geo5aR(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo5aDot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${geo5aR(x)}" cy="${geo5aR(y)}" r="${r}" fill="${color}"/>`

const geo5aRing = (x: number, y: number, color: string, r = 7, w = 2.4) =>
  `<circle cx="${geo5aR(x)}" cy="${geo5aR(y)}" r="${r}" fill="${geo5aC.white}" stroke="${color}" stroke-width="${w}"/>`

const geo5aPath = (pts: [number, number][], color: string, w = 2, dash?: string) =>
  `<polyline points="${pts.map((p) => `${geo5aR(p[0])},${geo5aR(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5aPoly = (pts: [number, number][], fill: string, stroke: string, w: number) =>
  `<polygon points="${pts.map((p) => `${geo5aR(p[0])},${geo5aR(p[1])}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

const geo5aArrow = (x1: number, y1: number, x2: number, y2: number, color: string = geo5aC.slate, w = 2): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.5
  const py = ux * 4.5
  return geo5aLine(x1, y1, bx, by, color, w) +
    `<polygon points="${geo5aR(x2)},${geo5aR(y2)} ${geo5aR(bx + px)},${geo5aR(by + py)} ${geo5aR(bx - px)},${geo5aR(by - py)}" fill="${color}"/>`
}

/** A chip whose width is computed from its label (no overflowing pills). */
const geo5aChip = (cx: number, cy: number, label: string, bg: string, ink: string, size = 11.5, weight = '600'): string => {
  const w = label.length * size * 0.62 + 18
  const h = size + 11
  return geo5aRect(cx - w / 2, cy - h / 2, w, h, bg, bg, 1, h / 2) + geo5aText(cx, cy + size * 0.36, label, size, ink, 'middle', weight)
}

/** A round rank badge: white digits on a dark disc (never white-on-white). */
const geo5aBadge = (cx: number, cy: number, digit: string, bg: string = geo5aC.slate): string =>
  geo5aDot(cx, cy, bg, 9.5) + geo5aText(cx, cy + 4, digit, 11.5, geo5aC.white, 'middle', '700')

/** The small arc that smooths a corner of a walk: from just before the corner to just after it. */
const geo5aBend = (a: [number, number], m: [number, number], c: [number, number], color: string, r = 14): string => {
  const ul = Math.hypot(m[0] - a[0], m[1] - a[1]) || 1
  const vl = Math.hypot(c[0] - m[0], c[1] - m[1]) || 1
  const ux = (m[0] - a[0]) / ul
  const uy = (m[1] - a[1]) / ul
  const vx = (c[0] - m[0]) / vl
  const vy = (c[1] - m[1]) / vl
  const sx = m[0] - ux * r
  const sy = m[1] - uy * r
  const ex = m[0] + vx * r
  const ey = m[1] + vy * r
  const sweep = ux * vy - uy * vx < 0 ? 1 : 0
  return `<path d="M ${geo5aR(sx)} ${geo5aR(sy)} A ${r} ${r} 0 0 ${sweep} ${geo5aR(ex)} ${geo5aR(ey)}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round"/>`
}

const geo5aSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/** Body figure: the cross-product sign panel — left turn +4, right turn −4, straight 0. */
const geo5aFigSignPanel = (): string => {
  const C = geo5aC
  const W = 660
  const H = 334
  const OY = 62
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'One multiplication, three answers', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'walk from p0 to p1, then ask where p2 sits', 11.5, C.mid)
  const panels = [
    { ox: 14, chip: 'left turn', bg: C.greenBg, ink: C.greenInk, value: '+4', bend: C.green, pts: [[40, 198], [160, 198], [100, 106]], names: ['p0', 'p1', 'p2'], triple: 'p0 (0,0), p1 (2,0), p2 (1,2)', foot: ['p2 sits left of the walk,', 'so the value is positive'] },
    { ox: 230, chip: 'right turn', bg: C.redBg, ink: C.red, value: '−4', bend: C.red, pts: [[40, 198], [100, 106], [160, 198]], names: ['p0', 'p1', 'p2'], triple: 'p0 (0,0), p1 (1,2), p2 (2,0)', foot: ['swap the last two points', 'and the sign flips to negative'] },
    { ox: 446, chip: 'straight', bg: C.sand, ink: C.ink, value: '0', bend: C.soft, pts: [[40, 198], [100, 152], [160, 106]], names: ['p0', 'p1', 'p2'], triple: 'p0 (0,0), p1 (1,1), p2 (2,2)', foot: ['all three sit on one line,', 'so the value is zero'] },
  ]
  for (const pn of panels) {
    b += geo5aRect(pn.ox, OY, 200, 258, C.white, C.hair, 1, 8)
    b += geo5aChip(pn.ox + 100, OY + 28, pn.chip, pn.bg, pn.ink)
    b += geo5aChip(pn.ox + 100, OY + 62, pn.value, pn.bg, pn.ink, 17, '700')
    b += geo5aText(pn.ox + 100, OY + 88, pn.triple, 11.5, C.mid)
    const g = pn.pts.map((p) => [pn.ox + p[0], OY + p[1]] as [number, number])
    b += geo5aPath(g, C.slate, 2.4)
    if (pn.chip !== 'straight') b += geo5aBend(g[0], g[1], g[2], pn.bend, 14)
    for (const p of g) b += geo5aDot(p[0], p[1], C.blue, 5)
    b += geo5aText(g[0][0] - 14, g[0][1] + 4, pn.names[0], 12, C.ink, 'end')
    b += geo5aText(g[2][0] + 14, g[2][1] + 4, pn.names[2], 12, C.ink, 'start')
    b += geo5aText(g[1][0] + 14, g[1][1] + 4, pn.names[1], 12, C.ink, 'start')
    b += geo5aText(pn.ox + 100, OY + 230, pn.foot[0], 11, C.mid)
    b += geo5aText(pn.ox + 100, OY + 246, pn.foot[1], 11, C.mid)
  }
  return geo5aSvg(W, H, 'Three panels of the cross product sign: a left turn at p1 with value plus four, a right turn with value minus four, and three collinear points with value zero', b)
}

/** Body figure: the eight-nail witness with the rubber band (the hull) drawn around four nails. */
const geo5aFigHullBand = (): string => {
  const C = geo5aC
  const W = 560
  const H = 500
  const X = (x: number) => 92 + x * 98
  const Y = (y: number) => 436 - y * 82
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'Eight nails and one rubber band', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'the band is the hull; it touches four nails and skips four', 11.5, C.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5aLine(X(i), Y(4), X(i), Y(0), C.hair, 1)
    b += geo5aLine(X(0), Y(i), X(4), Y(i), C.hair, 1)
  }
  b += geo5aPoly([[X(0), Y(0)], [X(3), Y(1)], [X(4), Y(4)], [X(0), Y(3)]], C.blueBg, C.blue, 3)
  const inside: [number, number][] = [[1, 1], [2, 2], [3, 3], [1, 2]]
  for (const p of inside) b += geo5aDot(X(p[0]), Y(p[1]), C.mid, 4.5)
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  for (const p of hull) b += geo5aDot(X(p[0]), Y(p[1]), C.blue, 5.5)
  b += geo5aText(X(0), Y(0) + 20, '(0,0)', 11.5, C.blue, 'middle')
  b += geo5aText(X(3), Y(1) + 22, '(3,1)', 11.5, C.blue, 'middle')
  b += geo5aText(X(4) - 14, Y(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5aText(X(0), Y(3) - 18, '(0,3)', 11.5, C.blue, 'middle')
  b += geo5aText(X(1), Y(1) + 22, '(1,1)', 11.5, C.mid, 'middle')
  b += geo5aText(X(2) + 16, Y(2) + 4, '(2,2)', 11.5, C.mid, 'start')
  b += geo5aText(X(1) - 14, Y(2) + 4, '(1,2)', 11.5, C.mid, 'end')
  b += geo5aText(X(3) + 16, Y(3) + 4, '(3,3)', 11.5, C.mid, 'start')
  b += geo5aDot(96, 480, C.blue, 5.5) + geo5aText(110, 484, 'hull vertex: the band touches it', 11.5, C.ink, 'start')
  b += geo5aDot(330, 480, C.mid, 4.5) + geo5aText(344, 484, 'inside nail: the band skips it', 11.5, C.ink, 'start')
  return geo5aSvg(W, H, 'The eight points (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3) on a grid with a blue band around (0,0), (3,1), (4,4), (0,3); the other four points lie inside', b)
}

/** Body figure: the polar-angle sort around the anchor, with rank badges and the shared 45° ray. */
const geo5aFigPolarFan = (): string => {
  const C = geo5aC
  const W = 560
  const H = 496
  const X = (x: number) => 92 + x * 98
  const Y = (y: number) => 424 - y * 82
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'Sorting the nails by angle around the anchor', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'the anchor is the lowest nail (0,0); rank 1 has the smallest angle', 11.5, C.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5aLine(X(i), Y(4), X(i), Y(0), C.hair, 1)
    b += geo5aLine(X(0), Y(i), X(4), Y(i), C.hair, 1)
  }
  const pts: { p: [number, number]; rank: number; chip: [number, number]; label: [number, number, 'middle' | 'start' | 'end'] }[] = [
    { p: [3, 1], rank: 1, chip: [404, 356], label: [386, 326, 'middle'] },
    { p: [1, 1], rank: 2, chip: [172, 328], label: [190, 362, 'middle'] },
    { p: [2, 2], rank: 3, chip: [288, 284], label: [272, 254, 'end'] },
    { p: [3, 3], rank: 4, chip: [368, 162], label: [402, 182, 'start'] },
    { p: [4, 4], rank: 5, chip: [484, 76], label: [470, 100, 'end'] },
    { p: [1, 2], rank: 6, chip: [208, 272], label: [176, 264, 'end'] },
    { p: [0, 3], rank: 7, chip: [92, 158], label: [108, 182, 'start'] },
  ]
  for (const q of pts) b += geo5aLine(X(0), Y(0), X(q.p[0]), Y(q.p[1]), C.soft, 1.4, '4 4')
  b += geo5aDot(X(0), Y(0), C.blue, 6.5)
  b += geo5aText(X(0), Y(0) + 20, 'anchor (0,0)', 11.5, C.blue)
  for (const q of pts) {
    b += geo5aDot(X(q.p[0]), Y(q.p[1]), C.blue, 5)
    b += geo5aText(q.label[0], q.label[1], `(${q.p[0]},${q.p[1]})`, 11.5, C.ink, q.label[2])
    b += geo5aBadge(q.chip[0], q.chip[1], String(q.rank))
  }
  b += geo5aText(176, 414, 'the ranks follow a growing angle', 11, C.mid, 'start')
  b += geo5aRect(16, 456, 528, 32, C.sand, C.sand, 1, 8)
  b += geo5aText(280, 477, 'four nails share the 45° ray (1,1), (2,2), (3,3), (4,4): nearest goes first', 11.5, C.ink)
  return geo5aSvg(W, H, 'Rays from the anchor (0,0) to the other seven points, each with a rank badge: (3,1) rank 1, then (1,1), (2,2), (3,3), (4,4) on one shared ray, then (1,2) rank 6 and (0,3) rank 7', b)
}

/** Body figure: the shoelace ledger beside the hull, with the four cross-multiplied terms summing to 20. */
const geo5aFigShoelace = (): string => {
  const C = geo5aC
  const W = 660
  const H = 470
  const X = (x: number) => 66 + x * 66
  const Y = (y: number) => 404 - y * 70
  let b = geo5aRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5aText(W / 2, 28, 'The shoelace ledger for the band', 15, C.ink, 'middle', '700')
  b += geo5aText(W / 2, 48, 'walk the hull in order and cross-multiply along every edge', 11.5, C.mid)
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  const terms = ['0', '8', '12', '0']
  const s = hull.map((p) => [X(p[0]), Y(p[1])] as [number, number])
  b += geo5aPoly(s, C.blueBg, C.blue, 2.5)
  for (let i = 0; i < 4; i++) {
    const a = s[i]
    const c = s[(i + 1) % 4]
    const dx = c[0] - a[0]
    const dy = c[1] - a[1]
    const len = Math.hypot(dx, dy) || 1
    const ux = dx / len
    const uy = dy / len
    const nx = uy
    const ny = -ux
    const mx = (a[0] + c[0]) / 2
    const my = (a[1] + c[1]) / 2
    b += geo5aArrow(mx + nx * 13 - ux * 18, my + ny * 13 - uy * 18, mx + nx * 13 + ux * 18, my + ny * 13 + uy * 18, C.blue, 2)
    b += geo5aChip(mx + nx * 32, my + ny * 32, terms[i], C.blueBg, C.blue)
  }
  for (const p of s) b += geo5aDot(p[0], p[1], C.blue, 5)
  b += geo5aText(X(0) - 12, Y(0) + 4, '(0,0)', 11.5, C.blue, 'end')
  b += geo5aText(X(3) + 14, Y(1) + 4, '(3,1)', 11.5, C.blue, 'start')
  b += geo5aText(X(4) - 12, Y(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5aText(X(0) - 12, Y(3) + 4, '(0,3)', 11.5, C.blue, 'end')
  b += geo5aRect(368, 70, 280, 372, C.white, C.hair, 1, 8)
  b += geo5aText(382, 96, 'Shoelace ledger, walked in order', 12.5, C.ink, 'start', '700')
  const lines = [
    'edge (0,0)→(3,1):  0·1 − 3·0 = 0',
    'edge (3,1)→(4,4):  3·4 − 4·1 = 8',
    'edge (4,4)→(0,3):  4·3 − 0·4 = 12',
    'edge (0,3)→(0,0):  0·0 − 0·3 = 0',
  ]
  lines.forEach((t, i) => { b += geo5aText(382, 126 + i * 24, t, 11.5, C.slate, 'start') })
  b += geo5aRect(380, 218, 256, 76, C.greenBg, C.greenBg, 1, 8)
  b += geo5aText(508, 244, 'sum = 0 + 8 + 12 + 0 = 20', 12.5, C.greenInk, 'middle', '700')
  b += geo5aText(508, 274, 'area = 20 / 2 = 10', 15, C.greenInk, 'middle', '700')
  const notes = [
    'Each term takes x of one vertex and',
    'y of the next vertex, then subtracts',
    'the other pairing. The criss-cross',
    'looks like lacing a shoe, which is',
    'why the rule is called the shoelace.',
  ]
  notes.forEach((t, i) => { b += geo5aText(382, 322 + i * 20, t, 11.5, C.mid, 'start') })
  return geo5aSvg(W, H, 'The hull quadrilateral with arrows along its four edges labelled 0, 8, 12 and 0, beside a ledger that adds the four shoelace terms to 20 and halves it to area 10', b)
}

export const blocks05a: Block[] = [
  {
    kind: 'para',
    text: "Picture a corkboard with eight nails hammered into it. Now stretch a rubber band around all the nails and let go. The band snaps tight. It touches a few nails on the outside and skips the rest. That tight band is the whole idea of this lesson. It is called the convex hull, and by the end you will be able to draw it with a pencil, measure the space it encloses, and use its tricks on other questions too.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Convex hull',
    text: "The convex hull of a set $Q$ of points in the plane is said to be the smallest convex polygon that contains every point of $Q$. In five-year-old words: it is the rubber band. Put the band around all the nails, let go, and the shape it makes is the hull. The nails the band touches are the hull vertices. Every other nail sits inside and changes nothing.",
  },
  {
    kind: 'para',
    text: "We build three tools, one at a time. The first is a turn signal: one tiny multiplication that says left, right, or straight. The second is the rubber band itself, built by a walk called Graham's scan. The third is a curtain that slides across the plane, called a sweep line, and only looks at what it touches. Every number in this lesson comes from our own small examples. Follow them with a pencil and the whole method will sit in your hand.",
  },
  {
    kind: 'heading',
    text: 'The Cross Product: A Turn Signal',
  },
  {
    kind: 'para',
    text: "Think of walking from home to school, then from school to the park. At the school you either turn left, turn right, or walk straight on. A friend walking with you could say which. But a computer cannot see the street. It needs a number. One multiplication gives that number, and the sign of the number is the answer.",
  },
  {
    kind: 'para',
    text: "The number is called the cross product of two steps. We write it as $\\operatorname{orient}(p_0, p_1, p_2)$. The word orient means direction, and here it asks one question. As you walk from $p_0$ to $p_1$, on which side does $p_2$ sit? The formula looks busy, but it is only two differences and two multiplications.",
  },
  {
    kind: 'equation',
    latex: '\\operatorname{orient}(p_0, p_1, p_2) = (x_1 - x_0)(y_2 - y_0) - (x_2 - x_0)(y_1 - y_0)',
    note: 'Positive means p2 lies left of the walk from p0 to p1, negative means right, and zero means all three points share one line.',
  },
  {
    kind: 'derivation',
    title: 'Reading one turn from its sign',
    statement: 'Take the three points $p_0 = (0,0)$, $p_1 = (2,0)$, $p_2 = (1,2)$ and decide which way the walk turns at $p_1$.',
    steps: [
      {
        label: 'Write down the two steps',
        explanation: 'Now subtract the corner point $p_0$ from both other points: the step to $p_1$ is $(2,0)$ and the step to $p_2$ is $(1,2)$. Nothing has been multiplied yet.',
      },
      {
        label: 'Cross-multiply',
        explanation: 'So the first product is $2 \\cdot 2 = 4$ and the second is $1 \\cdot 0 = 0$. Subtract them to get $4 - 0 = 4$.',
      },
      {
        label: 'Read the sign',
        explanation: 'Hence $\\operatorname{orient}((0,0),(2,0),(1,2)) = +4$. The sign is positive, so $p_2$ lies left of the walk: a left turn.',
      },
    ],
    result: 'orient((0,0),(2,0),(1,2)) = +4 is a left turn; the reversed triple gives −4, a right turn; a collinear triple gives 0',
  },
  {
    kind: 'figure',
    caption: 'The sign of the cross product is a turn signal. Walking from p0 to p1, the point p2 sits left in the first panel, so orient((0,0),(2,0),(1,2)) = +4. Swap the last two points and the same walk turns right, giving −4. Put all three points on one line and the value is 0.',
    svg: geo5aFigSignPanel(),
  },
  {
    kind: 'para',
    text: "Try the reversed walk yourself. Swap the last two points and the formula gives $1 \\cdot 0 - 2 \\cdot 2 = -4$. The sign flipped, and so did the turn. Now try three nails on one line, say $(0,0)$, $(1,1)$ and $(2,2)$. Both products are $2$, and the answer is $0$. So the rule is short enough to say in one breath: positive is left, negative is right, zero is straight.",
  },
  {
    kind: 'terms',
    items: [
      { term: 'Cross product (orient)', def: 'The number $(x_1-x_0)(y_2-y_0) - (x_2-x_0)(y_1-y_0)$ for three points $p_0, p_1, p_2$. Its sign tells which side of the walk $p_0 \\to p_1$ the point $p_2$ lies on.' },
      { term: 'Left turn (counterclockwise)', def: 'The turn at $p_1$ when $\\operatorname{orient}(p_0,p_1,p_2)$ is positive, as with the pinned triple, which gives $+4$.' },
      { term: 'Right turn (clockwise)', def: 'The turn at $p_1$ when $\\operatorname{orient}(p_0,p_1,p_2)$ is negative. Reversing two points flips the sign, so $+4$ becomes $-4$.' },
      { term: 'Collinear', def: 'Three points are said to be collinear if they lie on one straight line. The orient value is then exactly $0$.' },
      { term: 'Proper crossing', def: 'Two segments cross properly when each one has an endpoint strictly on each side of the other one\'s line. A shared endpoint is only a touch.' },
      { term: 'Hull vertex', def: 'An input point that the rubber band touches. Every other input point lies inside the hull polygon or on its boundary.' },
    ],
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Whole numbers, no rounding',
    text: "Why not just measure the angle with a protractor formula? Because that needs square roots and an inverse tangent, and both bring rounding. The cross product needs only multiplication and subtraction. With whole-number coordinates the answer is a whole number, so $+4$ is truly positive and $0$ is truly zero. A computer can trust it completely.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Keep the corner in the middle',
    text: "The order of the three points matters. Always write the corner, the point you are turning at, in the middle: orient$(p_0, p_1, p_2)$ turns at $p_1$. If you move the corner to the front or the back, the sign may flip and a left turn will masquerade as a right one. Read the formula slowly once, then use it the same way every time.",
  },
  {
    kind: 'heading',
    text: 'Do Two Segments Cross?',
  },
  {
    kind: 'para',
    text: "Lay two straight sticks on the floor. Do they cross? Your eyes know at once. A computer asks two smaller questions instead. Are the two ends of the first stick on opposite sides of the second stick's line? And are the two ends of the second stick on opposite sides of the first stick's line? If both answers are yes, the sticks cross properly.",
  },
  {
    kind: 'para',
    text: "Each smaller question is a cross product, so the whole test is four of them. If the two signs for a pair are opposite, the stick straddles the line. The word straddle means to stand with one foot on each side, like a child sitting on a fence.",
  },
  {
    kind: 'equation',
    latex: 'a \\to b \\text{ and } c \\to d \\text{ cross properly} \\iff \\operatorname{orient}(c,d,a) \\cdot \\operatorname{orient}(c,d,b) < 0 \\text{ and } \\operatorname{orient}(a,b,c) \\cdot \\operatorname{orient}(a,b,d) < 0',
    note: 'Each product is negative exactly when its two orientation values have opposite strict signs, so each stick has one end on each side of the other stick\'s line.',
  },
  {
    kind: 'example',
    title: 'Do the sticks (0,0)–(4,4) and (1,0)–(1,3) cross?',
    steps: [
      "Sol. Name the first stick $a \\to b$ with $a = (0,0)$ and $b = (4,4)$, and the second stick $c \\to d$ with $c = (1,0)$ and $d = (1,3)$; a proper crossing needs both sticks to straddle each other's line.",
      "Now test the second stick against the first stick's line: $\\operatorname{orient}(c,d,a) = 3$ and $\\operatorname{orient}(c,d,b) = -9$, so the signs differ and $a$ and $b$ sit on opposite sides.",
      "So test the first stick against the second stick's line: $\\operatorname{orient}(a,b,c) = -4$ and $\\operatorname{orient}(a,b,d) = 8$, again with opposite signs.",
      "Hence both straddle tests pass, and the two sticks cross properly at the point $(1,1)$.",
    ],
    answer: 'Yes, the sticks cross properly, at (1,1).',
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'A touch is not a crossing',
    text: "The test uses strict signs on purpose. If two sticks share an endpoint, one orientation value is $0$, the product is $0$, and the test says no. That is a choice, not a mistake. We count proper crossings only, where the sticks pass through each other. Later, when a curtain sweeps three sticks, you will see one pair that only touches, and we will honestly leave it out.",
  },
  {
    kind: 'heading',
    text: 'The Convex Hull: The Rubber Band',
  },
  {
    kind: 'para',
    text: "Back to the corkboard. Lay out eight nails at these spots: $(0,3)$, $(1,1)$, $(2,2)$, $(4,4)$, $(0,0)$, $(1,2)$, $(3,1)$ and $(3,3)$. Stretch the band around all of them and let go. The band hugs four nails: $(0,0)$, $(3,1)$, $(4,4)$ and $(0,3)$. The other four stay inside, and the band never bends inward to visit them.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Convex set and convex polygon',
    text: "A set of points is said to be convex if the straight segment joining any two of its points stays inside the set. A polygon is said to be convex if all its interior angles are at most $180°$ and it never caves in. In five-year-old words: a convex shape has no dents. A rubber band pulled around anything can only make a convex shape, because the band cannot bend inward.",
  },
  {
    kind: 'figure',
    caption: 'The eight-nail witness with its rubber band. The blue band is the convex hull: it runs from (0,0) to (3,1) to (4,4) to (0,3) and back. The grey nails (1,1), (2,2), (3,3) and (1,2) sit inside the band, so they are not hull vertices.',
    svg: geo5aFigHullBand(),
  },
  {
    kind: 'para',
    text: "Read the figure slowly. Start at the lowest nail, $(0,0)$, and walk along the band with the inside on your left. You meet $(3,1)$, then $(4,4)$, then $(0,3)$, then you are home. So the hull is $[(0,0),(3,1),(4,4),(0,3)]$, listed counterclockwise. The word counterclockwise means the opposite way to a clock's hands. Keeping one fixed direction is a small habit that prevents many mistakes.",
  },
  {
    kind: 'heading',
    text: 'Graham Scan: Walk, Pop, Keep',
  },
  {
    kind: 'para',
    text: "How does a computer find those four nails without eyes? It plays a simple game invented by Ronald Graham. Stand at the lowest nail. Line up all the other nails by angle, like friends spreading out in a fan around you. Then visit them in that order and keep a stack, like threading beads onto a bracelet. Whenever the band would bend the wrong way, you slip the last bead off again.",
  },
  {
    kind: 'para',
    text: "The sort comes first. The anchor is the nail with the smallest $y$; if several share that height, take the smallest $x$ among them. Every other nail is then ranked by its angle from the anchor. Ties happen when two nails sit on the same ray. In that case the nearer nail goes first. Our witness has four nails on one ray, so this rule matters here.",
  },
  {
    kind: 'figure',
    caption: 'The angle sort around the anchor (0,0). Rank 1 is (3,1), with the smallest angle. The nails (1,1), (2,2), (3,3) and (4,4) all sit on the same 45° ray, so they take ranks 2 to 5 in order of distance, nearest first. Then come (1,2) and (0,3).',
    svg: geo5aFigPolarFan(),
  },
  {
    kind: 'algorithm',
    title: "Graham's scan",
    lines: [
      { code: 'anchor ← the point with the smallest y (ties: smallest x)', note: 'the lowest nail; every angle is measured from here' },
      { code: 'sort the other points by angle around anchor; ties by distance, nearest first', note: 'this sort costs O(n log n) and dominates the whole scan' },
      { code: 'stack ← empty', note: 'the bracelet we thread beads onto' },
      { code: 'for each point p in sorted order:', note: 'visit the nails in the fan order' },
      { code: '    while stack holds at least 2 points and orient(second top, top, p) ≤ 0:', note: 'the band would turn right or go straight: the top nail is in the way' },
      { code: '        pop the top of stack', note: 'this nail is not a hull vertex; it pops once and never returns' },
      { code: '    push p onto stack', note: 'thread on the next bead' },
      { code: 'return stack', note: 'what remains is the hull, in counterclockwise order' },
    ],
    note: 'Cost: O(n log n). The sort dominates. Each nail is pushed once and popped at most once, so the walk itself is only O(n).',
  },
  {
    kind: 'para',
    text: "Why does popping work? Because a right turn is a confession. If the stack top bends the wrong way, that nail lies inside the triangle formed by its two neighbours and the new point. A nail inside a triangle can never be a corner of the band. So it pops, and the band gets tighter. The condition pops on a straight walk too, since a nail in the middle of a straight edge is not a corner.",
  },
  {
    kind: 'example',
    title: "Graham's scan on the eight-nail witness",
    steps: [
      "Sol. The lowest nail is $(0,0)$, so it is the anchor; sorting the other seven by angle gives $(3,1)$ first, then $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$ on the shared $45°$ ray nearest first, then $(1,2)$, then $(0,3)$.",
      "Now push $(0,0)$ and $(3,1)$, then push $(1,1)$: the turn $(0,0) \\to (3,1) \\to (1,1)$ gives orient $+2$, a left turn, so $(1,1)$ stays for the moment.",
      "So when $(2,2)$ arrives the turn $(3,1) \\to (1,1) \\to (2,2)$ gives orient $-2$, a right turn, and $(1,1)$ pops; the same kind of right turn pops $(2,2)$ and then $(3,3)$, leaving $(0,0)$, $(3,1)$ and $(4,4)$ on the stack.",
      "Now $(1,2)$ pushes, because the turn $(3,1) \\to (4,4) \\to (1,2)$ gives $+7$, but when $(0,3)$ arrives the turn $(4,4) \\to (1,2) \\to (0,3)$ gives $-5$, so $(1,2)$ pops and $(0,3)$ pushes.",
      "Hence the stack reads $[(0,0), (3,1), (4,4), (0,3)]$, and these four nails are the hull.",
    ],
    answer: 'hull = [(0,0), (3,1), (4,4), (0,3)]; the nails popped along the way were (1,1), (2,2), (3,3) and (1,2)',
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: "Graham's scan is correct and costs O(n log n)",
    text: "When the walk ends, the stack holds exactly the hull vertices in counterclockwise order. Why can you trust it? Every nail that pops makes a right turn, so it lies inside the triangle of its neighbours, and no such nail can be a hull corner. Every nail that remains keeps making left turns, so the path never caves in and must be the band. The sort costs $O(n \\log n)$, and the walk costs $O(n)$ because each nail is pushed once and popped at most once.",
  },
  {
    kind: 'callout',
    tone: 'historical',
    title: 'The people behind the band and the curtain',
    text: "Ronald L. Graham published his scan in 1972, in the journal Information Processing Letters. R. A. Jarvis published his gift-wrapping march, a different hull algorithm, in 1973, in the same journal. The sweep-line technique for segment intersections is due to Michael Shamos and Dan Hoey, whose paper appeared in 1976 at the Symposium on Foundations of Computer Science. Each idea is a few pages long. Each still runs inside every geometry library today.",
  },
  {
    kind: 'heading',
    text: 'Measuring The Band: The Shoelace',
  },
  {
    kind: 'para',
    text: "How much corkboard does the band enclose? A child would count squares. A cleaner way is to walk around the shape and multiply across, the way you lace a shoe. For every edge, take the $x$ of the starting corner and the $y$ of the ending corner, then subtract the other pairing. Add everything up, drop the minus sign if there is one, and halve. That is the shoelace formula.",
  },
  {
    kind: 'equation',
    latex: '\\operatorname{area}(P) = \\tfrac{1}{2} \\left| \\sum_{i} \\left( x_i y_{i+1} - x_{i+1} y_i \\right) \\right|',
    note: 'The vertices are taken in order around the polygon, and the last index wraps back to the first vertex. The formula works for any simple polygon, convex or not.',
  },
  {
    kind: 'derivation',
    title: 'The area inside the band',
    statement: 'Measure the area enclosed by the hull $[(0,0),(3,1),(4,4),(0,3)]$ with the shoelace formula.',
    steps: [
      {
        label: 'Walk the edges and cross-multiply',
        explanation: 'Now take each edge in order and compute $x_i y_{i+1} - x_{i+1} y_i$. The four terms are $0 \\cdot 1 - 3 \\cdot 0 = 0$, then $3 \\cdot 4 - 4 \\cdot 1 = 8$, then $4 \\cdot 3 - 0 \\cdot 4 = 12$, then $0 \\cdot 0 - 0 \\cdot 3 = 0$.',
      },
      {
        label: 'Add the terms',
        explanation: 'So the signed sum is $0 + 8 + 12 + 0 = 20$.',
      },
      {
        label: 'Halve the sum',
        explanation: 'Hence the area is $|20| / 2 = 10$. The band encloses ten unit squares of corkboard.',
      },
    ],
    result: 'the hull [(0,0), (3,1), (4,4), (0,3)] encloses area 10',
  },
  {
    kind: 'figure',
    caption: 'The shoelace ledger. Each blue arrow walks one edge of the hull in counterclockwise order, and the chip beside it is that edge\'s cross-multiplied term: 0, 8, 12 and 0. The terms sum to 20, and half of that is the area, 10.',
    svg: geo5aFigShoelace(),
  },
  {
    kind: 'para',
    text: "Notice what the shoelace did not need. No triangles were cut out. No heights were measured. The same walk that found the hull now measures it, with one multiplication per corner. If you ever forget the formula, draw the arrows again: $x$ of this corner times $y$ of the next, minus the other way round.",
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'Three tools, one habit',
    text: "Look back at what you now own. The cross product tells left from right. Four cross products tell whether two sticks cross. A stack that pops on right turns finds the band. A walk with cross-multiplication measures it. Every tool leans on the same tiny multiplication, so if you can compute orient by hand, you can do all of this by hand.",
  },
]
