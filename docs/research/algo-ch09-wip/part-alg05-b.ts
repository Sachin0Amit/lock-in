import type { Block } from '../../../src/data/library/types'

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

export const blocks05b: Block[] = [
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
