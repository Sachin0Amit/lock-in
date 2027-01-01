import type { Block } from '../../../src/data/library/types'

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

export const blocks05c: Block[] = [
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
