}

let blocks05a: Block[]
{ // seat 05 part a (CS RUN 79 swarm)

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

blocks05a = [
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
}

let blocks05b: Block[]
{ // seat 05 part b (CS RUN 79 swarm)

/**
 * Seat 9.5 part B — "Geometric Algorithms: Convex Hull, Sweep Line, Cross Products".
 * More theory: ray casting ((2,1) inside, (5,5) outside), the sweep line on the three
 * sticks (crossing pairs (0,1) and (0,2); the endpoint touch (1,2) honestly not
 * counted), the closest pair 1.0 = (1,1)-(1,2) and its strip, the quiz with the
 * pinned key [0,3,0,4,1], and the formula cards. SVG builders are module-private
 * with the geo5b prefix. Palette: the sanctioned CS palette only.
 */

const geo5bC = {
  ink: '#1e293b', slate: '#334155', mid: '#64748b', soft: '#94a3b8', hair: '#e2e8f0', white: '#ffffff',
  blue: '#2563eb', green: '#059669', violet: '#7c3aed', red: '#dc2626',
  greenBg: '#dcfce7', greenInk: '#047857', greyBg: '#cbd5e1', redBg: '#fee2e2', blueBg: '#dbeafe', sand: '#fef9c3',
}
const geo5bFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const geo5bR = (n: number) => Math.round(n * 100) / 100

const geo5bText = (x: number, y: number, s: string, size = 12, color: string = geo5bC.ink, anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600') =>
  `<text x="${geo5bR(x)}" y="${geo5bR(y)}" font-family="${geo5bFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo5bLine = (x1: number, y1: number, x2: number, y2: number, color: string = geo5bC.slate, w = 2, dash?: string) =>
  `<line x1="${geo5bR(x1)}" y1="${geo5bR(y1)}" x2="${geo5bR(x2)}" y2="${geo5bR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5bRect = (x: number, y: number, w: number, h: number, fill: string = geo5bC.white, stroke: string = geo5bC.hair, sw = 1, rad = 0) =>
  `<rect x="${geo5bR(x)}" y="${geo5bR(y)}" width="${geo5bR(w)}" height="${geo5bR(h)}" rx="${geo5bR(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo5bDot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${geo5bR(x)}" cy="${geo5bR(y)}" r="${r}" fill="${color}"/>`

const geo5bRing = (x: number, y: number, color: string, r = 7, w = 2.4) =>
  `<circle cx="${geo5bR(x)}" cy="${geo5bR(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

const geo5bPoly = (pts: [number, number][], fill: string, stroke: string, w: number) =>
  `<polygon points="${pts.map((p) => `${geo5bR(p[0])},${geo5bR(p[1])}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

const geo5bArrow = (x1: number, y1: number, x2: number, y2: number, color: string = geo5bC.slate, w = 2, dash?: string): string => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 9
  const by = y2 - uy * 9
  const px = -uy * 4.5
  const py = ux * 4.5
  return geo5bLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${geo5bR(x2)},${geo5bR(y2)} ${geo5bR(bx + px)},${geo5bR(by + py)} ${geo5bR(bx - px)},${geo5bR(by - py)}" fill="${color}"/>`
}

/** A chip whose width is computed from its label. */
const geo5bChip = (cx: number, cy: number, label: string, bg: string, ink: string, size = 11.5, weight = '600'): string => {
  const w = label.length * size * 0.62 + 18
  const h = size + 11
  return geo5bRect(cx - w / 2, cy - h / 2, w, h, bg, bg, 1, h / 2) + geo5bText(cx, cy + size * 0.36, label, size, ink, 'middle', weight)
}

const geo5bSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

/** Body figure: ray casting. The ray from (2,1) crosses once (inside); the ray from (5,5) never crosses (outside). */
const geo5bFigRayCast = (): string => {
  const C = geo5bC
  const W = 620
  const H = 524
  const X = (x: number) => 70 + x * 84
  const Y = (y: number) => 450 - y * 76
  let b = geo5bRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5bText(W / 2, 28, 'Cast a ray and count the fence', 15, C.ink, 'middle', '700')
  b += geo5bText(W / 2, 48, 'an odd number of crossings means inside; an even number means outside', 11.5, C.mid)
  for (let i = 0; i <= 5; i++) {
    b += geo5bLine(X(i), Y(5), X(i), Y(0), C.hair, 1)
    b += geo5bLine(X(0), Y(i), X(5), Y(i), C.hair, 1)
  }
  const hull: [number, number][] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  b += geo5bPoly(hull.map((p) => [X(p[0]), Y(p[1])] as [number, number]), C.blueBg, C.blue, 3)
  // the inside point (2,1) and its ray, which happens to pass through the vertex (3,1)
  b += geo5bArrow(X(2), Y(1), 600, Y(1), C.green, 2.5)
  b += geo5bRing(X(3), Y(1), C.green, 9, 3)
  b += geo5bDot(X(2), Y(1), C.green, 6)
  b += geo5bText(X(2) - 14, Y(1) + 4, '(2,1)', 11.5, C.greenInk, 'end', '700')
  b += geo5bChip(X(3) - 38, Y(1) - 34, '1 crossing', C.greenBg, C.greenInk)
  b += geo5bChip(556, Y(1) - 24, 'inside', C.greenBg, C.greenInk)
  // the outside point (5,5) and its ray, which crosses nothing
  b += geo5bArrow(X(5), Y(5), 600, Y(5), C.red, 2.5, '6 4')
  b += geo5bDot(X(5), Y(5), C.red, 6)
  b += geo5bText(X(5) + 14, Y(5) + 20, '(5,5)', 11.5, C.red, 'start', '700')
  b += geo5bChip(545, Y(5) + 40, '0 crossings', C.redBg, C.red)
  // hull vertex labels
  b += geo5bText(X(0) + 4, Y(0) + 22, '(0,0)', 11.5, C.blue)
  b += geo5bText(X(4) - 14, Y(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5bText(X(0), Y(3) - 18, '(0,3)', 11.5, C.blue)
  b += geo5bText(X(3) + 22, Y(1) + 26, '(3,1)', 11.5, C.blue, 'start')
  b += geo5bDot(60, 486, C.green, 6) + geo5bText(74, 490, 'green ray: odd crossings, inside', 11.5, C.ink, 'start')
  b += geo5bDot(312, 486, C.red, 6) + geo5bText(326, 490, 'red ray: even crossings, outside', 11.5, C.ink, 'start')
  b += geo5bText(W / 2, 512, 'the green ray passes exactly through the vertex (3,1): the half-open rule counts it once', 11, C.mid)
  return geo5bSvg(W, H, 'The hull quadrilateral (0,0), (3,1), (4,4), (0,3) with a green ray from (2,1) crossing its boundary once at the vertex (3,1), and a red dashed ray from (5,5) crossing nothing', b)
}

/** Body figure: the sweep-line curtain at x = 2 on the three sticks, with two crossings and one touch. */
const geo5bFigSweep = (): string => {
  const C = geo5bC
  const W = 640
  const H = 486
  const X = (x: number) => 100 + x * 105
  const Y = (y: number) => 420 - y * 90
  let b = geo5bRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5bText(W / 2, 26, 'The curtain stops only at events', 15, C.ink, 'middle', '700')
  b += geo5bText(W / 2, 44, 'three sticks: two proper crossings, one endpoint touch that is not counted', 11.5, C.mid)
  // the curtain
  b += geo5bRect(X(2) - 10, 66, 20, 370, C.blueBg, C.blueBg, 1, 0)
  b += geo5bLine(X(2), 66, X(2), 436, C.blue, 1.6, '5 4')
  b += geo5bArrow(270, 58, 350, 58, C.blue, 2)
  b += geo5bText(362, 62, 'the curtain', 11.5, C.blue, 'start')
  // the sticks
  b += geo5bLine(X(0), Y(0), X(4), Y(4), C.blue, 3)
  b += geo5bLine(X(0), Y(4), X(4), Y(0), C.blue, 3)
  b += geo5bLine(X(1), Y(0), X(1), Y(3), C.violet, 3.5)
  b += geo5bText(X(4) + 15, Y(4) + 4, 's0', 12.5, C.blue, 'start', '700')
  b += geo5bText(X(4) + 15, Y(0) + 14, 's1', 12.5, C.blue, 'start', '700')
  b += geo5bText(X(1) - 12, Y(0) - 10, 's2', 12.5, C.violet, 'end', '700')
  b += geo5bText(X(0) - 12, Y(4) + 4, 's1', 12.5, C.blue, 'end', '700')
  b += geo5bText(X(0) - 12, Y(0) - 8, 's0', 12.5, C.blue, 'end', '700')
  // endpoints
  for (const p of [[0, 0], [4, 4], [0, 4], [4, 0], [1, 0]]) b += geo5bDot(X(p[0]), Y(p[1]), C.slate, 4)
  // the two proper crossings
  b += geo5bDot(X(2), Y(2), C.blue, 6) + geo5bRing(X(2), Y(2), C.blue, 10, 2.2)
  b += geo5bText(X(2) + 18, Y(2) - 8, 'crossing (2,2): pair (0,1)', 11.5, C.blue, 'start', '700')
  b += geo5bDot(X(1), Y(1), C.blue, 6) + geo5bRing(X(1), Y(1), C.blue, 10, 2.2)
  b += geo5bText(X(1) + 18, Y(1) - 8, 'crossing (1,1): pair (0,2)', 11.5, C.blue, 'start', '700')
  // the endpoint touch
  b += geo5bRing(X(1), Y(3), C.red, 9, 3)
  b += geo5bText(X(1) - 16, Y(3) + 4, '(1,3)', 11.5, C.red, 'end', '700')
  b += geo5bText(X(1) + 18, Y(3) + 4, 'touch, not counted', 11.5, C.red, 'start', '700')
  // event ticks
  const ticks: [number, string][] = [[0, 'x = 0'], [1, 'x = 1'], [2, 'x = 2'], [4, 'x = 4']]
  for (const t of ticks) {
    b += geo5bLine(X(t[0]), 438, X(t[0]), 448, C.slate, 2)
    b += geo5bText(X(t[0]), 466, t[1], 11.5, C.slate)
  }
  return geo5bSvg(W, H, 'Three sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and the upright s2 from (1,0) to (1,3), with a blue curtain at x = 2, two ringed crossings at (2,2) and (1,1), and a red ring at the endpoint touch (1,3)', b)
}

/** Body figure: the closest-pair strip of width two delta around the dividing line x = 1.5. */
const geo5bFigStrip = (): string => {
  const C = geo5bC
  const W = 620
  const H = 460
  const X = (x: number) => 80 + x * 92
  const Y = (y: number) => 410 - y * 82
  let b = geo5bRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5bText(W / 2, 24, 'The strip where a closer pair must hide', 15, C.ink, 'middle', '700')
  b += geo5bText(W / 2, 44, 'width 2δ = 2.0 around the dividing line x = 1.5', 11.5, C.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5bLine(X(i), Y(4), X(i), Y(0), C.hair, 1)
    b += geo5bLine(X(0), Y(i), X(4), Y(i), C.hair, 1)
  }
  b += geo5bRect(X(0.5), 90, X(2.5) - X(0.5), 305, C.sand, C.sand, 1, 0)
  b += geo5bLine(X(1.5), 90, X(1.5), 395, C.violet, 1.8, '6 4')
  b += geo5bText(X(1.5), 80, 'midline x = 1.5', 11.5, C.violet)
  b += geo5bArrow(X(1.5), 306, X(2.5), 306, C.violet, 2)
  b += geo5bText((X(1.5) + X(2.5)) / 2, 296, 'δ = 1.0', 11.5, C.violet)
  b += geo5bText(X(0.5) + 50, 412, 'strip edge x = 0.5', 11, C.mid)
  b += geo5bText(X(2.5) + 50, 412, 'strip edge x = 2.5', 11, C.mid)
  const outside: [number, number][] = [[0, 0], [0, 3], [3, 1], [3, 3], [4, 4]]
  for (const p of outside) b += geo5bDot(X(p[0]), Y(p[1]), C.mid, 5)
  // the tie pair (1,2)-(2,2), drawn as a dashed green segment
  b += geo5bLine(X(1), Y(2), X(2), Y(2), C.green, 2, '5 4')
  b += geo5bText((X(1) + X(2)) / 2, Y(2) + 18, 'also 1.0', 11, C.greenInk)
  // the pinned closest pair (1,1)-(1,2)
  b += geo5bLine(X(1), Y(1), X(1), Y(2), C.green, 4)
  b += geo5bDot(X(1), Y(1), C.green, 5.5) + geo5bRing(X(1), Y(1), C.green, 9, 2.2)
  b += geo5bDot(X(1), Y(2), C.green, 5.5) + geo5bRing(X(1), Y(2), C.green, 9, 2.2)
  b += geo5bDot(X(2), Y(2), C.green, 5.5) + geo5bRing(X(2), Y(2), C.green, 9, 2.2)
  b += geo5bChip(X(1), (Y(1) + Y(2)) / 2, '1.0', C.greenBg, C.greenInk)
  b += geo5bText(X(1), Y(1) + 24, '(1,1)', 11.5, C.greenInk, 'middle', '700')
  b += geo5bText(X(1) - 14, Y(2) - 10, '(1,2)', 11.5, C.greenInk, 'end', '700')
  b += geo5bText(X(2) + 14, Y(2) - 10, '(2,2)', 11.5, C.greenInk, 'start', '700')
  b += geo5bText(X(0), Y(0) + 24, '(0,0)', 11.5, C.mid)
  b += geo5bText(X(0), Y(3) - 16, '(0,3)', 11.5, C.mid)
  b += geo5bText(X(3), Y(1) + 24, '(3,1)', 11.5, C.mid)
  b += geo5bText(X(3), Y(3) - 16, '(3,3)', 11.5, C.mid)
  b += geo5bText(X(4), Y(4) - 16, '(4,4)', 11.5, C.mid)
  return geo5bSvg(W, H, 'The eight witness points with a yellow strip from x = 0.5 to x = 2.5 around the dashed midline x = 1.5; only (1,1), (1,2) and (2,2) lie inside, and the pair (1,1)-(1,2) is highlighted at distance 1.0', b)
}

blocks05b = [
  {
    kind: 'heading',
    text: 'Is The Point Inside? Cast A Ray',
  },
  {
    kind: 'para',
    text: "Here is a treasure map. Draw the fence of a fort on it. Now mark a spot on the map. Is the spot inside the fort or outside? A child's trick answers this every time. Stand on the spot and walk in a straight line to the edge of the map. Count how many times you climb over the fence. One climb, three climbs, five climbs: you started inside. Two, four, or none: you started outside. Odd means inside. Even means outside.",
  },
  {
    kind: 'para',
    text: "The straight walk is called a ray, like a sunbeam. The trick is called ray casting, because you cast the ray out like a fishing line and feel what it hits. For a polygon, the ray crosses an edge in two cases only. The edge must reach across the ray's height. And the crossing must land in front of you, not behind you. Each edge gets one small check.",
  },
  {
    kind: 'algorithm',
    title: 'Ray casting for one point',
    lines: [
      { code: 'count ← 0', note: 'we will count fence crossings' },
      { code: 'for each edge (a, b) of the polygon, taken in order:', note: 'every piece of fence gets one look' },
      { code: '    if (a.y > p.y) and (b.y > p.y) give different answers:', note: 'the edge straddles the height of the ray; the strict "greater than" is the half-open rule' },
      { code: '        x-cross ← a.x + (p.y − a.y) · (b.x − a.x) / (b.y − a.y)', note: "where the edge meets the ray's height" },
      { code: '        if x-cross > p.x: count ← count + 1', note: 'only a crossing in front of the point counts' },
      { code: 'return (count is odd)', note: 'odd means inside, even means outside' },
    ],
    note: 'Cost: one pass over the edges, so O(n) for a polygon with n vertices. No sorting is needed.',
  },
  {
    kind: 'para',
    text: "One trap deserves its own story. What if the ray passes exactly through a corner of the fence? The corner belongs to two edges. Count both and you get two crossings, which cancel out and tell a lie. The fix is the half-open rule. Let each edge own only its lower end. Then a corner on the ray is counted exactly once, by the edge that climbs away from it. Our own example hits this trap, so look at it closely.",
  },
  {
    kind: 'figure',
    caption: 'Ray casting on the hull [(0,0),(3,1),(4,4),(0,3)]. The green ray from (2,1) crosses the boundary once, at the vertex (3,1), so (2,1) is inside. The red ray from (5,5) crosses nothing at all, so (5,5) is outside. The half-open rule makes the vertex hit count once, not twice.',
    svg: geo5bFigRayCast(),
  },
  {
    kind: 'example',
    title: '(2,1) inside and (5,5) outside',
    steps: [
      "Sol. Cast a ray from $(2,1)$ straight to the right, along the line $y = 1$, and test each of the four edges of the hull $[(0,0),(3,1),(4,4),(0,3)]$.",
      "Now the edge $(0,0) \\to (3,1)$ ends exactly at the height $y = 1$ and does not straddle it under the half-open rule, while the edge $(3,1) \\to (4,4)$ climbs from $y = 1$ to $y = 4$ and does straddle it, crossing at $x = 3$, which is in front of $x = 2$.",
      "So the edge $(4,4) \\to (0,3)$ lies entirely above the ray, and the edge $(0,3) \\to (0,0)$ crosses the height at $x = 0$, which is behind the point; neither one counts.",
      "Now cast the ray from $(5,5)$ along the line $y = 5$: no edge of the hull reaches that high, so the count is $0$.",
      "Hence $(2,1)$ has one crossing and is inside, while $(5,5)$ has zero crossings and is outside.",
    ],
    answer: '(2,1) is inside, with 1 crossing; (5,5) is outside, with 0 crossings.',
  },
  {
    kind: 'table',
    caption: 'The ray from (2,1) toward the right, edge by edge. Exactly one crossing is counted, so the point is inside.',
    head: ['Edge of the hull', 'Straddles the height y = 1?', 'Crossing x', 'In front of x = 2?', 'Counted?'],
    rows: [
      ['(0,0) → (3,1)', 'No: it ends exactly at y = 1 (half-open rule)', '—', '—', 'No'],
      ['(3,1) → (4,4)', 'Yes: it climbs from y = 1 to y = 4', '3', 'Yes', 'Yes'],
      ['(4,4) → (0,3)', 'No: both ends are above y = 1', '—', '—', 'No'],
      ['(0,3) → (0,0)', 'Yes: it falls from y = 3 to y = 0', '0', 'No: it is behind', 'No'],
    ],
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Three ways to get the wrong count',
    text: "The first mistake is counting both edges at a corner that sits on the ray; the half-open rule exists to stop that. The second is counting a crossing behind the point instead of in front of it. The third is writing \"at or above\" instead of \"above\" in the straddle test, which makes the rule depend on where the polygon starts. Keep the strict test, and the answer is the same from every edge.",
  },
  {
    kind: 'callout',
    tone: 'definition',
    title: 'Simple polygon, inside, outside',
    text: "A polygon is said to be simple if its edges meet only at their endpoints, so its boundary never crosses itself. A point is said to be inside such a polygon if it is not on the boundary and every path from it to a point far away crosses the boundary an odd number of times. In five-year-old words: a simple fence has no knots in it. You are inside the fort if you must climb the fence an odd number of times to run away.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'The parity rule for ray casting',
    text: "For a simple polygon, a ray from a point that avoids every vertex crosses the boundary as often as any other path to infinity does. So an odd count means inside and an even count means outside. With the half-open rule the same rule holds even when the ray passes through vertices, because each such vertex is counted exactly once. The ray from $(2,1)$ in our example is the proof in action: it hits the vertex $(3,1)$ and still counts one crossing.",
  },
  {
    kind: 'heading',
    text: 'The Sweep Line: Move A Curtain',
  },
  {
    kind: 'para',
    text: "Think of a long curtain hanging at the left edge of a window. Slide it slowly to the right. At any moment you see only the thin strip it is touching. Things to the left are finished. Things to the right have not happened yet. A sweep line is that curtain, standing upright and sliding across the plane. A sweep-line algorithm only ever looks at what the curtain is touching.",
  },
  {
    kind: 'para',
    text: "Two lists drive the curtain. The first is the event schedule: the x positions where something can change, sorted from left to right. The second is the status: the objects touching the curtain right now, kept in order from top to bottom. Between events nothing changes, so the algorithm sleeps. At each event it wakes up, fixes both lists, and tests only the neighbours that have just met.",
  },
  {
    kind: 'algorithm',
    title: 'Sweep line: does any pair of segments cross?',
    lines: [
      { code: 'events ← every left endpoint and right endpoint, sorted by x (left before right at equal x)', note: 'the to-do list of stops for the curtain' },
      { code: 'status ← an empty ordered list of segments, kept by their height at the curtain', note: 'who is touching the curtain now, top to bottom' },
      { code: 'for each event at position x, in order:', note: 'the curtain moves; nothing can happen between stops' },
      { code: '    insert every segment whose left endpoint is at x', note: 'a new stick enters the picture' },
      { code: '    test every pair that has just become adjacent in the status', note: 'a crossing pair is always adjacent just before it crosses, so neighbours are enough' },
      { code: '        if the pair crosses properly, record the crossing', note: 'for the decision question we may stop at the first one' },
      { code: '    remove every segment whose right endpoint is at x, then test the pair it leaves behind', note: 'two old neighbours meet for the first time' },
    ],
    note: 'Cost: O((n + k) log n) for n segments and k reported crossings, with a balanced tree holding the status. To decide whether any crossing exists, the sweep stops at the first one and runs in O(n log n).',
  },
  {
    kind: 'para',
    text: "Take three sticks and lay them on the corkboard. The stick s0 runs from $(0,0)$ to $(4,4)$. The stick s1 runs from $(0,4)$ to $(4,0)$. The stick s2 stands upright, from $(1,0)$ to $(1,3)$. The first two sticks make a big X. The third stands inside the left half of that X. We ask one question: which pairs of sticks cross?",
  },
  {
    kind: 'figure',
    caption: 'The sweep-line curtain at x = 2 sliding across three sticks. s0 from (0,0) to (4,4) and s1 from (0,4) to (4,0) cross properly at (2,2): pair (0,1). s0 and the upright s2 cross properly at (1,1): pair (0,2). s1 and s2 only touch at the endpoint (1,3) of s2, and that touch is not counted. The curtain stops only at the event positions 0, 1, 2 and 4.',
    svg: geo5bFigSweep(),
  },
  {
    kind: 'para',
    text: "Now walk the curtain across by hand. Its first stop is $x = 0$, where s0 and s1 both begin. They become neighbours, so the algorithm tests them at once. They cross properly at $(2,2)$, and the crossing is recorded as the pair $(0,1)$. The next stop is $x = 1$. The upright stick s2 begins and ends at the same x, so it touches the curtain only at this stop. While it is there, it is tested against both neighbours.",
  },
  {
    kind: 'para',
    text: "Against s0, the upright stick crosses properly at $(1,1)$, so the pair $(0,2)$ is recorded. Against s1, the two sticks meet only at the point $(1,3)$, which is the top endpoint of s2. The strict test refuses a shared endpoint, so the pair $(1,2)$ is honestly not counted. At $x = 2$ the curtain reaches the crossing of s0 and s1, and the two swap places in the status. At $x = 4$ both leave, and the curtain exits the picture.",
  },
  {
    kind: 'table',
    caption: 'The event schedule for the three sticks: four stops, two counted crossing pairs, and one honest non-crossing.',
    head: ['Stop', 'x', 'What the curtain meets', 'Neighbours tested', 'Result'],
    rows: [
      ['first', '0', 'left ends of s0 and s1', 's0 with s1', 'crossing at (2,2) found: pair (0,1) counted'],
      ['second', '1', 's2 enters and leaves, because it stands upright', 's1 with s2, then s2 with s0', 'touch at (1,3): pair (1,2) not counted; crossing at (1,1): pair (0,2) counted'],
      ['third', '2', 'the recorded crossing of s0 and s1', 's0 with s1, swapping places', 'no new pair'],
      ['fourth', '4', 'right ends of s0 and s1', 'none left behind', 'the curtain leaves the picture'],
    ],
  },
  {
    kind: 'example',
    title: 'Count the crossings of the three sticks',
    steps: [
      "Sol. List the three pairs of sticks, (0,1), (0,2) and (1,2), and give each one the strict crossing test, which needs four orientation values per pair.",
      "Now s0 with s1: the ends of s1 give $-16$ and $16$ against the line of s0, and the ends of s0 give $16$ and $-16$ against the line of s1, so both products are negative and the pair (0,1) crosses properly at $(2,2)$.",
      "So s0 with s2: the ends of s2 give $3$ and $-9$ against the line of s0, and the ends of s0 give $-4$ and $8$ against the line of s2, so the pair (0,2) crosses properly at $(1,1)$.",
      "Now s1 with s2: the ends of s2 give $3$ and $-9$ against the line of s1, but the ends of s1 give $-12$ and $0$ against the line of s2, so one product is $0$ and the strict test fails; the sticks meet only at the endpoint $(1,3)$ of s2.",
      "Hence the counted crossing pairs are (0,1) and (0,2), and the endpoint touch (1,2) is honestly not counted.",
    ],
    answer: 'crossing pairs (0,1) and (0,2); the endpoint touch (1,2) is not counted',
  },
  {
    kind: 'callout',
    tone: 'insight',
    title: 'The honest touch',
    text: "We could have counted the touch. A convention that accepts shared endpoints would report three intersecting pairs instead of two. Neither convention is wrong, but a lesson must pick one and say so out loud. We count proper crossings only, because that is what the strict sign test computes and what the sweep is normally asked to report. So the register for this witness reads: crossing pairs (0,1) and (0,2); the endpoint touch (1,2) honestly not counted.",
  },
  {
    kind: 'callout',
    tone: 'warn',
    title: 'Sticks that stand upright',
    text: "A stick that stands upright lives at a single x. The moving curtain touches it only at its own event, so it enters and leaves the status at the very same stop. Two habits keep you safe. Always insert new sticks before removing old ones at the same x. And test an upright stick against both of its neighbours while it is there. Forget the second habit and you lose the crossing $(1,1)$ between s0 and s2.",
  },
  {
    kind: 'callout',
    tone: 'theorem',
    title: 'Why testing neighbours is enough',
    text: "If two segments cross properly, then just before their crossing point they are adjacent in the status. So testing only newly adjacent pairs finds every proper crossing. The idea of the proof is simple. If a third segment sat between them at that moment, it would have to cross one of the two first, and that earlier crossing would already have changed the order. The sweep costs $O((n + k) \\log n)$ for $n$ segments and $k$ crossings, or $O(n \\log n)$ to find just the first crossing.",
  },
  {
    kind: 'heading',
    text: 'The Closest Pair: The Strip Of Width Two Delta',
  },
  {
    kind: 'para',
    text: "One last question, borrowed from an earlier chapter. Of all the nails, which two lie closest together? The plain way compares every pair. Eight nails give $28$ pairs. A thousand nails give about half a million pairs. Chapter 3 showed a faster way, called divide and conquer, which runs in $O(n \\log n)$. Its secret is a thin strip. We can now draw that strip on our own eight nails.",
  },
  {
    kind: 'para',
    text: "Split the nails by x into a left half and a right half. Find the closest pair on each side. Let the smaller of the two distances be $\\delta$, the Greek letter delta. Any closer pair that straddles the split must have both nails within $\\delta$ of the dividing line. So both nails lie in a strip of width $2\\delta$. Sort the strip's nails by y and compare each one with only its next few neighbours. The strip is so thin that a constant number of comparisons per nail is enough.",
  },
  {
    kind: 'figure',
    caption: 'The strip for the eight-nail witness. The left half gives the distance 1.0 and the right half gives about 1.41, so δ = 1.0. The strip of width 2δ = 2.0 runs from x = 0.5 to x = 2.5 around the midline x = 1.5, and it holds only three nails: (1,1), (1,2) and (2,2). The pair (1,1)-(1,2) is pinned at distance 1.0; the pair (1,2)-(2,2) ties at the same distance.',
    svg: geo5bFigStrip(),
  },
  {
    kind: 'example',
    title: 'The closest pair on the eight-nail witness',
    steps: [
      "Sol. Sort the eight nails by x: the left half is $(0,0)$, $(0,3)$, $(1,1)$, $(1,2)$ and the right half is $(2,2)$, $(3,1)$, $(3,3)$, $(4,4)$.",
      "Now the left half holds the pair $(1,1)$ and $(1,2)$ at distance $1.0$, while the closest pairs of the right half, such as $(2,2)$ and $(3,3)$, sit at distance $\\sqrt{2}$, about $1.41$; so $\\delta = 1.0$.",
      "So the strip around the dividing line $x = 1.5$ is $2\\delta = 2.0$ wide, from $x = 0.5$ to $x = 2.5$, and it holds only three nails: $(1,1)$, $(1,2)$ and $(2,2)$.",
      "Now sort those three by y and compare neighbours: $(1,1)$ with $(1,2)$ gives $1.0$, and $(1,2)$ with $(2,2)$ also gives $1.0$; nothing beats $\\delta$, so the closest distance stays $1.0$.",
      "Hence the closest pair 1.0 = (1,1)-(1,2), the pinned pair; the pair $(1,2)$ and $(2,2)$ ties at the same distance.",
    ],
    answer: 'closest pair distance 1.0 = (1,1)-(1,2); (1,2)-(2,2) ties at 1.0',
  },
  {
    kind: 'table',
    caption: 'Distances from (1,2) to every other nail of the witness. Only two neighbours lie in the strip, and both sit at the minimum distance 1.0.',
    head: ['Other nail', 'Distance', 'Inside the strip?', 'Compared with (1,2) in y-order?'],
    rows: [
      ['(0,3)', '√2, about 1.41', 'No: x = 0', 'No'],
      ['(1,1)', '1.0', 'Yes', 'Yes: the pinned pair (1,1)-(1,2)'],
      ['(2,2)', '1.0', 'Yes', 'Yes: the tied pair (1,2)-(2,2)'],
      ['(4,4)', '√13, about 3.61', 'No: x = 4', 'No'],
      ['(0,0)', '√5, about 2.24', 'No: x = 0', 'No'],
      ['(3,1)', '√5, about 2.24', 'No: x = 3', 'No'],
      ['(3,3)', '√5, about 2.24', 'No: x = 3', 'No'],
    ],
  },
  {
    kind: 'para',
    text: "This is exactly the divide-and-conquer closest pair from chapter 3. That chapter drew the strip in the abstract. Here it is drawn on real nails, and you can check every distance by hand. The lesson to carry across chapters is this: a geometric algorithm often wins by refusing to look at most of its input. The band skips the nails inside it. The curtain ignores everything between events. The strip ignores everything far from the line.",
  },
  {
    kind: 'para',
    text: "So keep the sweep-line idea in one short sentence: move a curtain and only look at what it touches. Every tool in this lesson is a version of that sentence. The cross product refuses to measure angles. The scan refuses to keep dented corners. The ray refuses to count anything behind it. Less looking, more finding.",
  },
  {
    kind: 'callout',
    tone: 'exam',
    title: 'How this lesson shows up in examinations',
    text: "In GATE-style papers these topics appear as small numericals and as multiple-choice questions on running time. Expect to compute a cross product and name the turn, to run a scan on six to eight points and list the hull, to apply the shoelace to a small polygon, or to count the crossings of two or three segments. Typical multiple-choice items ask for the cost of Graham's scan, $O(n \\log n)$, of Jarvis's march, $O(nh)$ with $h$ hull vertices, or of the sweep for any-pair intersection, $O(n \\log n)$. These are patterns in the style of GATE, not questions from a real past paper, and no past question is reproduced here.",
  },
  {
    kind: 'quiz',
    title: 'Check yourself: five quick questions',
    items: [
      {
        q: 'What is the value of orient((0,0),(2,0),(1,2)), and what does it say about the walk from (0,0) through (2,0) to (1,2)?',
        options: ['+4, a left turn at (2,0)', '−4, a right turn at (2,0)', '0, so the three points are collinear', '+4, a right turn at (2,0)', '−4, so the points are collinear'],
        answer: 0,
        explain: 'The formula gives (2 − 0)·(2 − 0) − (1 − 0)·(0 − 0) = 4 − 0 = +4, and a positive value means the third point lies left of the walk. The value −4 belongs to the reversed triple, 0 belongs to three collinear points, and a positive value never signals a right turn.',
      },
      {
        q: "Graham's scan runs on the eight nails (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3). Which stack survives as the hull?",
        options: ['[(0,0), (1,1), (2,2), (3,3)]', '[(0,0), (0,3), (4,4), (3,1)]', '[(0,0), (3,1), (1,2), (0,3)]', '[(0,0), (3,1), (4,4), (0,3)]', '[(0,0), (3,1), (3,3), (4,4), (0,3)]'],
        answer: 3,
        explain: 'The scan pops (1,1), (2,2), (3,3) and (1,2) on right turns, so the stack ends as [(0,0), (3,1), (4,4), (0,3)]. The first option keeps inside nails, the second visits corners clockwise, the third keeps (1,2), which pops, and the fifth keeps (3,3), which also pops.',
      },
      {
        q: 'A ray from (2,1) travels to the right across the hull [(0,0),(3,1),(4,4),(0,3)]. How many boundary crossings are counted, and what is the verdict?',
        options: ['1 crossing, so (2,1) is inside', '2 crossings, so (2,1) is inside', '0 crossings, so (2,1) is outside', '1 crossing, so (2,1) is outside', '3 crossings, so (2,1) is inside'],
        answer: 0,
        explain: 'Only the edge from (3,1) to (4,4) straddles the height y = 1 in front of x = 2, so the count is 1 and odd means inside. Two crossings would double-count the vertex hit, zero crossings belongs to a point like (5,5), and a single crossing never means outside.',
      },
      {
        q: 'The sweep line crosses the sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and s2 from (1,0) to (1,3). Which pairs are counted as proper crossings?',
        options: ['(1,2) only', '(0,1) only', '(0,1) and (1,2)', '(0,2) only', '(0,1) and (0,2)'],
        answer: 4,
        explain: 's0 crosses s1 properly at (2,2) and s0 crosses s2 properly at (1,1), so both pairs (0,1) and (0,2) count. The pair (1,2) only touches at the endpoint (1,3) of s2 and is honestly not counted, which rules out every option that includes it or omits a true crossing.',
      },
      {
        q: 'On the eight-nail witness, the closest pair of nails lies at distance 1.0. Which pair is pinned as the answer?',
        options: ['(2,2) and (3,3)', '(1,1) and (1,2)', '(0,0) and (1,1)', '(3,1) and (3,3)', '(1,2) and (4,4)'],
        answer: 1,
        explain: 'The nails (1,1) and (1,2) sit one unit apart, the smallest distance in the set, so the pinned pair is (1,1)-(1,2). The pair (2,2)-(3,3) lies at about 1.41, (0,0)-(1,1) also at about 1.41, (3,1)-(3,3) at 2, and (1,2)-(4,4) at about 3.61.',
      },
    ],
  },
  {
    kind: 'formula',
    name: 'Orientation (cross product)',
    latex: '\\operatorname{orient}(p_0, p_1, p_2) = (x_1 - x_0)(y_2 - y_0) - (x_2 - x_0)(y_1 - y_0)',
    note: 'The sign names the turn: positive is left, negative is right, zero is collinear. Witness: orient((0,0),(2,0),(1,2)) = +4.',
  },
  {
    kind: 'formula',
    name: 'Proper crossing of two segments',
    latex: '\\operatorname{orient}(c,d,a) \\cdot \\operatorname{orient}(c,d,b) < 0 \\text{ and } \\operatorname{orient}(a,b,c) \\cdot \\operatorname{orient}(a,b,d) < 0',
    note: 'Strict signs on both lines. A shared endpoint makes one product 0, so a touch is not a crossing.',
  },
  {
    kind: 'formula',
    name: 'Shoelace area',
    latex: 'A = \\tfrac{1}{2} \\left| \\sum_{i} \\left( x_i y_{i+1} - x_{i+1} y_i \\right) \\right|',
    note: 'Walk the polygon in order, vertex by vertex. The hull [(0,0),(3,1),(4,4),(0,3)] gives 20 / 2 = 10.',
  },
  {
    kind: 'formula',
    name: 'Ray casting parity',
    latex: '\\text{inside} \\iff \\text{the number of crossings in front of the point is odd}',
    note: 'Count an edge only if it straddles the height of the ray and crosses in front of the point; use the half-open rule at vertices.',
  },
  {
    kind: 'formula',
    name: "Graham's scan cost",
    latex: 'T(n) = O(n \\log n) + O(n) = O(n \\log n)',
    note: 'The angle sort dominates. Each nail is pushed once and popped at most once during the walk.',
  },
  {
    kind: 'formula',
    name: 'Sweep-line cost',
    latex: 'O\\big((n + k) \\log n\\big)',
    note: 'With n segments and k reported crossings, using a balanced tree for the status. To decide whether any crossing exists, the sweep stops at the first one in O(n log n).',
  },
  {
    kind: 'formula',
    name: 'Closest-pair strip',
    latex: '\\delta = \\min(\\delta_L, \\delta_R), \\qquad \\text{strip width} = 2\\delta',
    note: 'Only points within δ of the dividing line can hold a closer pair. Witness: δ = 1.0, so the strip runs from x = 0.5 to x = 2.5.',
  },
]
}

let blocks05c: Block[]
{ // seat 05 part c (CS RUN 79 swarm)

/**
 * Seat 9.5 part C — "Geometric Algorithms: Convex Hull, Sweep Line, Cross Products".
 * The exercises block: L1, L2 and L3 with four questions each, every solution a short
 * Sol./Now,/So,/Hence chain, plus three solution figures (the Graham scan pop walk,
 * the strict crossing test, and the turn test at the four hull corners). All numbers
 * come from the pinned registers. SVG builders are module-private (geo5c prefix).
 * Palette: the sanctioned CS palette only.
 */

const geo5cC = {
  ink: '#1e293b', slate: '#334155', mid: '#64748b', soft: '#94a3b8', hair: '#e2e8f0', white: '#ffffff',
  blue: '#2563eb', green: '#059669', violet: '#7c3aed', red: '#dc2626',
  greenBg: '#dcfce7', greenInk: '#047857', greyBg: '#cbd5e1', redBg: '#fee2e2', blueBg: '#dbeafe', sand: '#fef9c3',
}
const geo5cFont = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const geo5cR = (n: number) => Math.round(n * 100) / 100

const geo5cText = (x: number, y: number, s: string, size = 12, color: string = geo5cC.ink, anchor: 'middle' | 'start' | 'end' = 'middle', weight = '600') =>
  `<text x="${geo5cR(x)}" y="${geo5cR(y)}" font-family="${geo5cFont}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const geo5cLine = (x1: number, y1: number, x2: number, y2: number, color: string = geo5cC.slate, w = 2, dash?: string) =>
  `<line x1="${geo5cR(x1)}" y1="${geo5cR(y1)}" x2="${geo5cR(x2)}" y2="${geo5cR(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5cRect = (x: number, y: number, w: number, h: number, fill: string = geo5cC.white, stroke: string = geo5cC.hair, sw = 1, rad = 0) =>
  `<rect x="${geo5cR(x)}" y="${geo5cR(y)}" width="${geo5cR(w)}" height="${geo5cR(h)}" rx="${geo5cR(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const geo5cDot = (x: number, y: number, color: string, r = 5) =>
  `<circle cx="${geo5cR(x)}" cy="${geo5cR(y)}" r="${r}" fill="${color}"/>`

const geo5cRing = (x: number, y: number, color: string, r = 7, w = 2.4) =>
  `<circle cx="${geo5cR(x)}" cy="${geo5cR(y)}" r="${r}" fill="none" stroke="${color}" stroke-width="${w}"/>`

/** A red cross marking a popped nail. */
const geo5cCross = (x: number, y: number, color: string = geo5cC.red, s = 7, w = 2.6): string =>
  geo5cLine(x - s, y - s, x + s, y + s, color, w) + geo5cLine(x - s, y + s, x + s, y - s, color, w)

const geo5cPath = (pts: [number, number][], color: string, w = 2, dash?: string) =>
  `<polyline points="${pts.map((p) => `${geo5cR(p[0])},${geo5cR(p[1])}`).join(' ')}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const geo5cPoly = (pts: [number, number][], fill: string, stroke: string, w: number) =>
  `<polygon points="${pts.map((p) => `${geo5cR(p[0])},${geo5cR(p[1])}`).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round"/>`

/** A chip whose width is computed from its label. */
const geo5cChip = (cx: number, cy: number, label: string, bg: string, ink: string, size = 11.5, weight = '700'): string => {
  const w = label.length * size * 0.62 + 18
  const h = size + 11
  return geo5cRect(cx - w / 2, cy - h / 2, w, h, bg, bg, 1, h / 2) + geo5cText(cx, cy + size * 0.36, label, size, ink, 'middle', weight)
}

const geo5cSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

type Pt = [number, number]
const X5 = (x: number) => 92 + x * 98
const Y5 = (y: number) => 436 - y * 82
const S5 = (p: Pt): Pt => [X5(p[0]), Y5(p[1])]

const geo5cFrame = (w: number, h: number, title: string, subtitle: string): string => {
  let b = geo5cRect(0, 0, w, h, geo5cC.white, geo5cC.hair, 1, 10)
  b += geo5cText(w / 2, 28, title, 15, geo5cC.ink, 'middle', '700')
  b += geo5cText(w / 2, 48, subtitle, 11, geo5cC.mid)
  for (let i = 0; i <= 4; i++) {
    b += geo5cLine(X5(i), Y5(4), X5(i), Y5(0), geo5cC.hair, 1)
    b += geo5cLine(X5(0), Y5(i), X5(4), Y5(i), geo5cC.hair, 1)
  }
  return b
}

/** Solution figure: the pop walk of Graham's scan — four dashed right turns and four red crosses. */
const geo5cFigPopWalk = (): string => {
  const C = geo5cC
  let b = geo5cFrame(560, 520, "The pops of the scan: four nails rejected", 'each dashed red path makes a right turn, so its middle nail leaves the stack')
  b += geo5cPoly([S5([0, 0]), S5([3, 1]), S5([4, 4]), S5([0, 3])], C.blueBg, C.blue, 3)
  const rejected: Pt[][] = [
    [S5([3, 1]), S5([1, 1]), S5([2, 2])],
    [S5([3, 1]), S5([2, 2]), S5([3, 3])],
    [S5([3, 1]), S5([3, 3]), S5([4, 4])],
    [S5([4, 4]), S5([1, 2]), S5([0, 3])],
  ]
  for (const r of rejected) b += geo5cPath(r, C.red, 2, '6 5')
  for (const p of [[1, 1], [2, 2], [3, 3], [1, 2]]) b += geo5cCross(X5(p[0]), Y5(p[1]), C.red)
  for (const p of [[0, 0], [3, 1], [4, 4], [0, 3]]) b += geo5cDot(X5(p[0]), Y5(p[1]), C.blue, 5.5)
  b += geo5cText(X5(0), Y5(0) + 20, '(0,0)', 11.5, C.blue)
  b += geo5cText(X5(3) - 4, Y5(1) + 24, '(3,1)', 11.5, C.blue)
  b += geo5cText(X5(4) - 14, Y5(4) - 8, '(4,4)', 11.5, C.blue, 'end')
  b += geo5cText(X5(0), Y5(3) - 18, '(0,3)', 11.5, C.blue)
  b += geo5cText(X5(1), Y5(1) + 24, '(1,1) popped', 11.5, C.red)
  b += geo5cText(X5(2) + 16, Y5(2) + 6, '(2,2) popped', 11.5, C.red, 'start')
  b += geo5cText(X5(3) + 16, Y5(3) + 4, '(3,3) popped', 11.5, C.red, 'start')
  b += geo5cText(X5(1) - 16, Y5(2) + 16, '(1,2) popped', 11.5, C.red, 'end')
  b += geo5cDot(96, 490, C.blue, 5.5) + geo5cText(110, 494, 'survivor: stays on the stack', 11.5, C.ink, 'start')
  b += geo5cCross(350, 490, C.red) + geo5cText(364, 494, 'popped: a right turn', 11.5, C.ink, 'start')
  return geo5cSvg(560, 520, 'The hull band in blue with four dashed red candidate paths that bend right, each through a nail marked with a red cross: (1,1), (2,2), (3,3) and (1,2) are popped; (0,0), (3,1), (4,4) and (0,3) survive', b)
}

/** Solution figure: the strict crossing test between the diagonal stick and the upright stick, value by value. */
const geo5cFigCrossTest = (): string => {
  const C = geo5cC
  const W = 620
  const H = 452
  const X = (x: number) => 80 + x * 115
  const Y = (y: number) => 402 - y * 80
  let b = geo5cRect(0, 0, W, H, C.white, C.hair, 1, 10)
  b += geo5cText(W / 2, 26, 'The strict crossing test, value by value', 15, C.ink, 'middle', '700')
  b += geo5cText(W / 2, 44, "the upright stick's ends give +3 and −9 against the diagonal stick's line", 11, C.mid)
  b += geo5cText(W / 2, 60, "the diagonal stick's ends give −4 and +8 against the upright stick's line", 11, C.mid)
  b += geo5cLine(X(0), Y(0), X(4), Y(4), C.blue, 3.5)
  b += geo5cLine(X(1), Y(0), X(1), Y(3), C.violet, 3.5)
  b += geo5cDot(X(1), Y(1), C.green, 7) + geo5cRing(X(1), Y(1), C.green, 11, 2.4)
  b += geo5cText(X(1) + 20, Y(1) - 10, 'crossing at (1,1)', 11.5, C.greenInk, 'start', '700')
  b += geo5cChip(154, Y(0) - 16, '+3', C.greenBg, C.greenInk)
  b += geo5cChip(154, Y(3) + 16, '−9', C.redBg, C.red)
  b += geo5cChip(50, Y(0) - 22, '−4', C.redBg, C.red)
  b += geo5cChip(566, Y(4) + 28, '+8', C.greenBg, C.greenInk)
  for (const p of [[0, 0], [4, 4], [1, 0], [1, 3]]) b += geo5cDot(X(p[0]), Y(p[1]), C.slate, 4.5)
  b += geo5cText(X(0) + 14, Y(0) + 22, '(0,0)', 11.5, C.ink, 'start')
  b += geo5cText(X(4) + 16, Y(4) + 4, '(4,4)', 11.5, C.ink, 'start')
  b += geo5cText(X(1), Y(0) + 24, '(1,0)', 11.5, C.ink)
  b += geo5cText(X(1) - 14, Y(3) + 4, '(1,3)', 11.5, C.ink, 'end')
  b += geo5cText(96, 112, 's0', 12.5, C.blue, 'start', '700')
  b += geo5cText(X(1) - 14, Y(2.5), 's2', 12.5, C.violet, 'end', '700')
  return geo5cSvg(W, H, 'The diagonal stick s0 from (0,0) to (4,4) and the upright stick s2 from (1,0) to (1,3) crossing at (1,1), with orientation badges plus three and minus nine beside the upright stick and minus four and plus eight beside the diagonal stick', b)
}

/** The filled wedge at a corner of a polygon, opening toward the polygon's interior. */
const geo5cWedge = (b: Pt, a: Pt, c: Pt, cx: number, cy: number, color: string, r = 22): string => {
  const ul = Math.hypot(a[0] - b[0], a[1] - b[1]) || 1
  const vl = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1
  const p1: Pt = [b[0] + ((a[0] - b[0]) / ul) * r, b[1] + ((a[1] - b[1]) / ul) * r]
  const p2: Pt = [b[0] + ((c[0] - b[0]) / vl) * r, b[1] + ((c[1] - b[1]) / vl) * r]
  const a1 = Math.atan2(p1[1] - b[1], p1[0] - b[0])
  const a2 = Math.atan2(p2[1] - b[1], p2[0] - b[0])
  const cw = ((a2 - a1) + Math.PI * 4) % (Math.PI * 2)
  const midA = a1 + cw / 2
  const mx = b[0] + Math.cos(midA) * r
  const my = b[1] + Math.sin(midA) * r
  const dist = (px: number, py: number) => Math.hypot(px - cx, py - cy)
  const towardInterior = dist(mx, my) < dist(b[0], b[1])
  const sweep = towardInterior ? 1 : 0
  const large = towardInterior ? (cw > Math.PI ? 1 : 0) : (Math.PI * 2 - cw > Math.PI ? 1 : 0)
  return `<path d="M ${geo5cR(b[0])} ${geo5cR(b[1])} L ${geo5cR(p1[0])} ${geo5cR(p1[1])} A ${r} ${r} 0 ${large} ${sweep} ${geo5cR(p2[0])} ${geo5cR(p2[1])} Z" fill="${color}" stroke="none"/>`
}

/** Solution figure: the turn test at all four corners of the hull, every wedge a left turn. */
const geo5cFigCorners = (): string => {
  const C = geo5cC
  let b = geo5cFrame(560, 520, 'The turn test at the four corners', 'walking counterclockwise, every corner turns left: all four values are positive')
  const hull: Pt[] = [[0, 0], [3, 1], [4, 4], [0, 3]]
  const s = hull.map(S5)
  b += geo5cPoly(s, C.blueBg, C.blue, 3)
  const cx = s.reduce((t, p) => t + p[0], 0) / 4
  const cy = s.reduce((t, p) => t + p[1], 0) / 4
  const values = ['+9', '+8', '+11', '+12']
  for (let i = 0; i < 4; i++) b += geo5cWedge(s[i], s[(i + 3) % 4], s[(i + 1) % 4], cx, cy, C.green, 24)
  for (const p of s) b += geo5cDot(p[0], p[1], C.blue, 5.5)
  b += geo5cChip(X5(0) + 36, Y5(0) + 22, values[0], C.greenBg, C.greenInk, 13)
  b += geo5cChip(X5(3), Y5(1) + 46, values[1], C.greenBg, C.greenInk, 13)
  b += geo5cChip(X5(4) - 4, Y5(4) - 28, values[2], C.greenBg, C.greenInk, 13)
  b += geo5cChip(X5(0) - 34, Y5(3) - 40, values[3], C.greenBg, C.greenInk, 13)
  b += geo5cText(X5(0) - 16, Y5(0) - 10, '(0,0)', 11.5, C.blue, 'end')
  b += geo5cText(X5(3) + 16, Y5(1) + 22, '(3,1)', 11.5, C.blue, 'start')
  b += geo5cText(X5(4) + 16, Y5(4) + 16, '(4,4)', 11.5, C.blue, 'start')
  b += geo5cText(X5(0) - 16, Y5(3) - 10, '(0,3)', 11.5, C.blue, 'end')
  b += geo5cDot(96, 490, C.green, 6) + geo5cText(110, 494, 'a green wedge is a left turn', 11.5, C.ink, 'start')
  b += geo5cChip(330, 490, '+9', C.greenBg, C.greenInk, 13) + geo5cText(354, 494, 'chip gives the orient value', 11.5, C.ink, 'start')
  return geo5cSvg(560, 520, 'The hull quadrilateral with a green wedge at each corner and orient values plus nine at (0,0), plus eight at (3,1), plus eleven at (4,4) and plus twelve at (0,3)', b)
}

blocks05c = [
  {
    kind: 'para',
    text: "Your turn to hold the pencil. The twelve questions below start with single cross products and end with the full scan and the curtain's bookkeeping. Each solution is a short chain of sentences. Cover the answer, try the chain yourself, and only then read on. Every number you need has already appeared in the lesson, so a sharp eye will find each answer twice.",
  },
  {
    kind: 'exercises',
    title: 'Exercises: from one turn to the whole band',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Compute orient((0,0),(3,0),(1,2)) and say which way the walk turns at (3,0).',
            solution: [
              "Sol. Subtract the corner $(0,0)$ from the other two points: the step to $(3,0)$ is $(3,0)$ and the step to $(1,2)$ is $(1,2)$.",
              "Now cross-multiply: the first product is $3 \\cdot 2 = 6$ and the second is $1 \\cdot 0 = 0$.",
              "So the value is $6 - 0 = +6$, and a positive value means the third point lies left of the walk.",
              "Hence orient((0,0),(3,0),(1,2)) = +6 and the walk turns left at $(3,0)$.",
            ],
            answer: '+6, so the walk turns left at (3,0)',
          },
          {
            q: 'Are the points (0,0), (1,1) and (3,3) collinear? Decide with the cross product.',
            solution: [
              "Sol. Subtract the corner $(0,0)$ from the other two points: the step to $(1,1)$ is $(1,1)$ and the step to $(3,3)$ is $(3,3)$.",
              "Now cross-multiply: the first product is $1 \\cdot 3 = 3$ and the second is $3 \\cdot 1 = 3$.",
              "So the value is $3 - 3 = 0$, and a zero value means the three points share one straight line.",
              "Hence (0,0), (1,1) and (3,3) are collinear, with orient((0,0),(1,1),(3,3)) = 0.",
            ],
            answer: 'Yes: orient((0,0),(1,1),(3,3)) = 0, so the three points are collinear',
          },
          {
            q: 'Which of the eight witness nails (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3) are not hull vertices? How do you know?',
            solution: [
              "Sol. Recall the hull of the witness: the rubber band runs through $[(0,0),(3,1),(4,4),(0,3)]$.",
              "Now compare that list with all eight nails: $(0,0)$, $(3,1)$, $(4,4)$ and $(0,3)$ are on the band.",
              "So the four nails missing from the band are $(1,1)$, $(2,2)$, $(3,3)$ and $(1,2)$.",
              "Hence these four are not hull vertices; each one lies inside the band and was popped by the scan on a right turn.",
            ],
            answer: '(1,1), (2,2), (3,3) and (1,2) are not hull vertices',
          },
          {
            q: 'Use the shoelace formula to find the area of the triangle with corners (0,0), (4,0) and (0,4).',
            solution: [
              "Sol. Walk the triangle in order and compute $x_i y_{i+1} - x_{i+1} y_i$ for each of its three edges.",
              "Now the three terms are $0 \\cdot 0 - 4 \\cdot 0 = 0$, then $4 \\cdot 4 - 0 \\cdot 0 = 16$, then $0 \\cdot 0 - 0 \\cdot 4 = 0$.",
              "So the signed sum is $0 + 16 + 0 = 16$.",
              "Hence the area of the triangle is $16 / 2 = 8$.",
            ],
            answer: 'area = 8',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The hull [(0,0),(3,1),(4,4),(0,3)] is walked counterclockwise. Compute orient((3,1),(4,4),(0,3)) and explain why its sign is no surprise.',
            solution: [
              "Sol. Subtract the corner $(3,1)$ from the other two points: the step to $(4,4)$ is $(1,3)$ and the step to $(0,3)$ is $(-3,2)$.",
              "Now cross-multiply: the first product is $1 \\cdot 2 = 2$ and the second is $(-3) \\cdot 3 = -9$.",
              "So the value is $2 - (-9) = +11$.",
              "Hence the turn at $(4,4)$ is a left turn, exactly as it must be at every corner of a convex polygon walked counterclockwise.",
            ],
            answer: 'orient((3,1),(4,4),(0,3)) = +11, a left turn at (4,4)',
          },
          {
            q: 'Cast a ray from (1,1) straight to the right across the hull [(0,0),(3,1),(4,4),(0,3)]. How many crossings are counted, and is (1,1) inside?',
            solution: [
              "Sol. Test each edge with the half-open straddle rule at the height $y = 1$, and keep only the crossings that land at an $x$ greater than $1$.",
              "Now the edge $(0,0) \\to (3,1)$ ends exactly at $y = 1$ and does not straddle, while the edge $(3,1) \\to (4,4)$ straddles and crosses at $x = 3$, which is in front of the point.",
              "So the edge $(4,4) \\to (0,3)$ lies above the ray, and the edge $(0,3) \\to (0,0)$ crosses at $x = 0$, behind the point; neither counts.",
              "Hence the count is $1$, an odd number, so (1,1) is inside the hull.",
            ],
            answer: '1 crossing, so (1,1) is inside the hull',
          },
          {
            q: 'The sweep line crosses the sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and s2 from (1,0) to (1,3). List the x positions of the stops in order and say at which stop each crossing is discovered.',
            solution: [
              "Sol. Collect the x value of every endpoint and sort them: the six endpoints give $x = 0$, $x = 1$ and $x = 4$.",
              "Now at $x = 0$ the sticks s0 and s1 become neighbours and test positive, so their crossing at $(2,2)$ adds a new stop at $x = 2$.",
              "So the full schedule of stops is $x = 0$, then $x = 1$, then $x = 2$, then $x = 4$.",
              "Now the crossing at $(1,1)$ between s0 and s2 is discovered during the $x = 1$ stop and lies at that same x, so it adds no later stop.",
              "Hence the stops run 0, 1, 2, 4; the pair (0,1) is found at the first stop and the pair (0,2) at the second.",
            ],
            answer: 'stops at x = 0, 1, 2, 4; the crossing (2,2) of pair (0,1) is discovered at x = 0, and the crossing (1,1) of pair (0,2) at x = 1',
          },
          {
            q: 'Do the sticks (0,0)–(4,4) and (1,0)–(1,3) cross properly? Show all four orientation values.',
            solution: [
              "Sol. Name the first stick $a \\to b$ with $a = (0,0)$ and $b = (4,4)$, and the second stick $c \\to d$ with $c = (1,0)$ and $d = (1,3)$.",
              "Now test the second stick against the first stick's line: $\\operatorname{orient}(c,d,a) = 3$ and $\\operatorname{orient}(c,d,b) = -9$, so the signs differ.",
              "So test the first stick against the second stick's line: $\\operatorname{orient}(a,b,c) = -4$ and $\\operatorname{orient}(a,b,d) = 8$, and again the signs differ.",
              "Hence both straddle tests pass with strict signs, and the sticks cross properly at $(1,1)$.",
            ],
            answer: 'Yes: the values are +3, −9, −4 and +8, so the sticks cross properly at (1,1)',
            figures: [
              {
                caption: "The crossing test value by value. The ends of the upright stick give +3 and −9 against the diagonal stick's line, and the ends of the diagonal stick give −4 and +8 against the upright stick's line. Both pairs have opposite signs, so the crossing at (1,1) is a proper one.",
                svg: geo5cFigCrossTest(),
              },
            ],
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: "Run Graham's scan on the eight-nail witness (0,3), (1,1), (2,2), (4,4), (0,0), (1,2), (3,1), (3,3). Give the sorted order, every pop with its orientation value, and the final hull.",
            solution: [
              "Sol. The anchor is the lowest nail $(0,0)$; sorting by angle gives $(3,1)$, then $(1,1)$, $(2,2)$, $(3,3)$, $(4,4)$ on the shared $45°$ ray, then $(1,2)$, then $(0,3)$.",
              "Now push $(0,0)$, $(3,1)$ and $(1,1)$, since the turn there gives $+2$; when $(2,2)$ arrives the turn $(3,1) \\to (1,1) \\to (2,2)$ gives $-2$ and $(1,1)$ pops.",
              "So $(2,2)$ pushes and pops on the turn $(3,1) \\to (2,2) \\to (3,3)$, which gives $-2$, and $(3,3)$ pushes and pops on the turn $(3,1) \\to (3,3) \\to (4,4)$, which also gives $-2$.",
              "Now $(4,4)$ pushes on a $+8$ turn, $(1,2)$ pushes on a $+7$ turn, and then $(1,2)$ pops on the turn $(4,4) \\to (1,2) \\to (0,3)$, which gives $-5$.",
              "Hence the stack ends as $[(0,0),(3,1),(4,4),(0,3)]$; the pops, in order, were (1,1), (2,2), (3,3) and (1,2).",
            ],
            answer: 'hull = [(0,0),(3,1),(4,4),(0,3)]; pops in order: (1,1) on −2, (2,2) on −2, (3,3) on −2, (1,2) on −5',
            figures: [
              {
                caption: "The pop walk of the scan. Each dashed red path is a candidate turn that bent to the right: (3,1) to (1,1) to (2,2), then (3,1) to (2,2) to (3,3), then (3,1) to (3,3) to (4,4), and finally (4,4) to (1,2) to (0,3). The four nails marked with a red cross are popped; the blue band is what remains.",
                svg: geo5cFigPopWalk(),
              },
            ],
          },
          {
            q: 'Check convexity with the turn test: compute orient at each corner of the hull [(0,0),(3,1),(4,4),(0,3)] while walking counterclockwise, and state what the signs prove.',
            solution: [
              "Sol. At each corner take the previous corner, the corner itself and the next corner, then apply the cross product.",
              "Now at $(0,0)$ the turn $(0,3) \\to (0,0) \\to (3,1)$ gives $9$; at $(3,1)$ the turn $(0,0) \\to (3,1) \\to (4,4)$ gives $8$; at $(4,4)$ the turn $(3,1) \\to (4,4) \\to (0,3)$ gives $11$; and at $(0,3)$ the turn $(4,4) \\to (0,3) \\to (0,0)$ gives $12$.",
              "So every value is strictly positive, which means every corner is a left turn.",
              "Hence the walk never caves in and never runs straight, so the quadrilateral is convex and its vertices are listed counterclockwise.",
            ],
            answer: 'the four turn values are +9, +8, +11 and +12; all positive, so the polygon is convex and counterclockwise',
            figures: [
              {
                caption: 'The turn test at the four corners. Each green wedge marks a left turn, and the chip beside it is the orient value: +9 at (0,0), +8 at (3,1), +11 at (4,4) and +12 at (0,3). All four signs agree, which is exactly what a convex counterclockwise polygon must show.',
                svg: geo5cFigCorners(),
              },
            ],
          },
          {
            q: 'For the eight-nail witness, the left half by x is (0,0), (0,3), (1,1), (1,2) and the right half is (2,2), (3,1), (3,3), (4,4). Find δ, list the nails inside the strip of width 2δ around x = 1.5, and show that the strip check keeps the closest distance at 1.0.',
            solution: [
              "Sol. The closest pair of the left half is $(1,1)$ with $(1,2)$ at distance $1.0$, and the closest pairs of the right half, such as $(2,2)$ with $(3,3)$, lie at distance $\\sqrt{2}$, about $1.41$.",
              "Now take the smaller of the two: $\\delta = 1.0$, so the strip around the line $x = 1.5$ has width $2\\delta = 2.0$ and runs from $x = 0.5$ to $x = 2.5$.",
              "So the strip holds exactly three nails: $(1,1)$, $(1,2)$ and $(2,2)$.",
              "Now sort them by y and compare neighbours: $(1,1)$ with $(1,2)$ gives $1.0$, and $(1,2)$ with $(2,2)$ also gives $1.0$, so nothing is smaller than $\\delta$.",
              "Hence the closest distance stays $1.0$, pinned as the pair (1,1)-(1,2), with the pair (1,2)-(2,2) tying at the same distance.",
            ],
            answer: 'δ = 1.0; the strip holds (1,1), (1,2) and (2,2); the closest distance stays 1.0 = (1,1)-(1,2)',
          },
          {
            q: 'The sweep line processes the sticks s0 from (0,0) to (4,4), s1 from (0,4) to (4,0) and s2 from (1,0) to (1,3). How many stops does the curtain make, how many crossing events are scheduled in advance, and why does the pair (1,2) add nothing?',
            solution: [
              "Sol. Count the endpoint events: three sticks have six endpoints, and their x values are $0$, $0$, $1$, $1$, $4$ and $4$.",
              "Now at $x = 0$ the pair (0,1) is tested and found to cross at $(2,2)$, so exactly one new crossing event is scheduled, at $x = 2$.",
              "So the stops are at $x = 0$, $x = 1$, $x = 2$ and $x = 4$: four stops in all, with the crossing at $(1,1)$ found during the $x = 1$ stop and lying at that same x, so it schedules nothing further.",
              "Now the pair (1,2) only touches at the endpoint $(1,3)$ of s2, so the strict test fails and no crossing event is created for it.",
              "Hence the curtain stops four times, exactly one crossing event is scheduled in advance, and the pair (1,2) contributes nothing.",
            ],
            answer: 'four stops, at x = 0, 1, 2 and 4; one crossing event scheduled in advance, at x = 2; the pair (1,2) is only a touch at (1,3)',
          },
        ],
      },
    ],
  },
]
