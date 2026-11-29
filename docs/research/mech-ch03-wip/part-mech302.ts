import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* vivid palette + font (BOOK_FORMAT vivid table — warm hues only)     */
/* ------------------------------------------------------------------ */
const c31 = {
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
const f31 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* mech3B SVG helpers (plain text only — no $, minus is U+2212)        */
/* ------------------------------------------------------------------ */
const r1 = (v: number): number => Math.round(v * 10) / 10

const mech3BTxt = (
  x: number, y: number, s: string,
  size = 13, color = c31.ink, anchor = 'middle', weight = '600',
): string =>
  `<text x="${r1(x)}" y="${r1(y)}" font-family="${f31}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const mech3BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c31.ink, w = 2.5, dash = '',
): string =>
  `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(x2)}" y2="${r1(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const mech3BNode = (x: number, y: number, fill = c31.paper, r = 4.5): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r}" fill="${fill}" stroke="${c31.ink}" stroke-width="2.2"/>`

const mech3BHead = (x: number, y: number, deg: number, color: string, s = 9): string => {
  const a = (deg * Math.PI) / 180
  const u = [Math.cos(a), Math.sin(a)]
  const v = [-u[1]!, u[0]!]
  const p1 = [x - u[0]! * s + v[0]! * s * 0.6, y - u[1]! * s + v[1]! * s * 0.6]
  const p2 = [x - u[0]! * s - v[0]! * s * 0.6, y - u[1]! * s - v[1]! * s * 0.6]
  return `<polygon points="${r1(x)},${r1(y)} ${p1[0]!.toFixed(1)},${p1[1]!.toFixed(1)} ${p2[0]!.toFixed(1)},${p2[1]!.toFixed(1)}" fill="${color}"/>`
}

const mech3BArrow = (
  x1: number, y1: number, x2: number, y2: number, color = c31.amber, w = 2.6, dash = '',
): string => {
  const a = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI
  return mech3BLine(x1, y1, x2, y2, color, w, dash) + mech3BHead(x2, y2, a, color, 9.5)
}

const mech3BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

const mech3BRing = (x: number, y: number, color = c31.tealInk): string =>
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="13" fill="none" stroke="${color}" stroke-width="2.2"/>` +
  `<circle cx="${r1(x)}" cy="${r1(y)}" r="3" fill="${c31.orange}"/>`

const mech3BRect = (x: number, y: number, w: number, h: number, fill: string, stroke = c31.sep, rx = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`

/* pin support: triangle + hatched ground line */
const mech3BPin = (x: number, y: number): string => {
  const b = y + 16
  const hatch = [0, 1, 2].map((i) => mech3BLine(x - 12 + i * 12, b, x - 17 + i * 12, b + 7, c31.amber, 1.6)).join('')
  return (
    `<polygon points="${x - 12},${b} ${x + 12},${b} ${x},${y}" fill="${c31.panel2}" stroke="${c31.ink}" stroke-width="2"/>` +
    mech3BLine(x - 18, b, x + 18, b, c31.ink, 2.2) +
    hatch
  )
}

/* roller support: triangle + two rollers + hatched ground line */
const mech3BRoller = (x: number, y: number): string => {
  const b = y + 14
  const g = y + 22
  const hatch = [0, 1, 2].map((i) => mech3BLine(x - 12 + i * 12, g, x - 17 + i * 12, g + 7, c31.amber, 1.6)).join('')
  return (
    `<polygon points="${x - 12},${b} ${x + 12},${b} ${x},${y}" fill="${c31.panel2}" stroke="${c31.ink}" stroke-width="2"/>` +
    `<circle cx="${x - 6}" cy="${b + 4}" r="3.6" fill="${c31.paper}" stroke="${c31.ink}" stroke-width="1.6"/>` +
    `<circle cx="${x + 6}" cy="${b + 4}" r="3.6" fill="${c31.paper}" stroke="${c31.ink}" stroke-width="1.6"/>` +
    mech3BLine(x - 18, g, x + 18, g, c31.ink, 2.2) +
    hatch
  )
}

/* ------------------------------------------------------------------ */
/* THE TRUSS GEOMETRY — computed true to scale from the joint coords  */
/* A(0,0) B(3,0) C(6,0) D(9,0), E(3,4) F(6,4): 3 m panels, 4 m height  */
/* ------------------------------------------------------------------ */
const k3B = 56 // px per metre
const ox3B = 64
const oy3B = 296
const J3B: Record<string, [number, number]> = { A: [0, 0], B: [3, 0], C: [6, 0], D: [9, 0], E: [3, 4], F: [6, 4] }
const px3B = (j: string): [number, number] => {
  const [x, y] = J3B[j]!
  return [ox3B + x * k3B, oy3B - y * k3B]
}
/* [a, b, Pratt census force, overhang census force] — tension positive */
const M3B: Array<[string, string, number, number]> = [
  ['A', 'B', 600, -675],
  ['B', 'C', 750, -1350],
  ['C', 'D', 750, -1350],
  ['E', 'F', -600, 675],
  ['A', 'E', -1000, 1125],
  ['E', 'B', 800, -900],
  ['B', 'F', -250, 1125],
  ['F', 'C', 1200, -2700],
  ['F', 'D', -1250, 2250],
]

const mech3BMembers = (forces: number[], w = 3.4): string[] =>
  M3B.map(([a, b], i) => {
    const [x1, y1] = px3B(a)
    const [x2, y2] = px3B(b)
    return mech3BLine(x1, y1, x2, y2, forces[i]! < 0 ? c31.red : c31.green, w)
  })

type Lbl = Record<string, [number, number, string]>
const LBL_PRATT: Lbl = { A: [44, 300, 'end'], B: [208, 268, 'end'], C: [422, 268, 'start'], D: [568, 322, 'middle'], E: [232, 52, 'middle'], F: [400, 52, 'middle'] }
/* Overhang labels. C is the roller joint (400, 296) with the upward reaction arrow and
   its label "R_C = 2700 N" (box x 414..515, y 239.5..256.4) on the upper RIGHT, so the
   joint letter moves to the upper LEFT (372, 268, end -> box x 364..372, y 255..272.6):
   28 px from the FC member / reaction arrow (x = 400), 23 px above the BC chord (y = 296),
   42 px from the R_C label and 31 px from the C node circle — the old spot (422, 268)
   overlapped the R_C label box. */
const LBL_OVER: Lbl = { A: [44, 300, 'end'], B: [208, 268, 'end'], C: [372, 268, 'end'], D: [584, 276, 'start'], E: [232, 52, 'middle'], F: [400, 52, 'middle'] }
const LBL_RING: Lbl = { A: [44, 300, 'end'], B: [208, 268, 'end'], C: [422, 268, 'start'], D: [568, 322, 'middle'], E: [232, 52, 'middle'], F: [422, 40, 'start'] }

const mech3BJoints = (labels: Lbl, tint?: Set<string>): string[] => {
  const parts: string[] = []
  for (const j of Object.keys(J3B)) {
    const [x, y] = px3B(j)
    parts.push(mech3BNode(x, y, tint?.has(j) ? c31.panel2 : c31.paper))
  }
  for (const [j, [lx, ly, anc]] of Object.entries(labels)) parts.push(mech3BTxt(lx, ly, j, 13, c31.ink, anc, '700'))
  return parts
}

/* downward load arrow at a joint, label to the right (or left) */
const mech3BLoadDown = (j: string, label: string, side: 'right' | 'left' = 'right', len = 50): string[] => {
  const [x, y] = px3B(j)
  return [
    mech3BArrow(x, y, x, y + len, c31.orange, 2.6),
    mech3BTxt(x + (side === 'right' ? 14 : -14), y + len - 8, label, 12.5, c31.orange, side === 'right' ? 'start' : 'end'),
  ]
}
/* upward reaction arrow at a joint, label on the chosen side */
const mech3BReactUp = (j: string, label: string, side: 'right' | 'left' = 'right', len = 60): string[] => {
  const [x, y] = px3B(j)
  return [
    mech3BArrow(x, y, x, y - len, c31.amber, 2.8),
    mech3BTxt(x + (side === 'right' ? 14 : -18), y - len + 16, label, 12.5, c31.amber, side === 'right' ? 'start' : 'end'),
  ]
}
/* the T/C colour legend */
const mech3BLegend = (y: number): string[] => [
  mech3BLine(64, y, 96, y, c31.green, 3.4),
  mech3BTxt(104, y + 4, 'tension (T)', 12, c31.tealInk, 'start'),
  mech3BLine(204, y, 236, y, c31.red, 3.4),
  mech3BTxt(244, y + 4, 'compression (C) — from the full joints census', 12, c31.tealInk, 'start'),
]
/* the nine-force census panel */
const mech3BCensus = (x: number, y: number, forces: number[], title: string): string[] => {
  const w = 136
  const rowH = 24
  const h = 46 + 9 * rowH
  const parts: string[] = [mech3BRect(x, y, w, h, c31.panel), mech3BTxt(x + w / 2, y + 24, title, 13, c31.ink, 'middle', '700')]
  M3B.forEach(([a, b], i) => {
    const f = forces[i]!
    parts.push(mech3BTxt(x + 14, y + 48 + i * rowH, `${a}${b}  ${Math.abs(f)} N ${f < 0 ? 'C' : 'T'}`, 12.5, f < 0 ? c31.red : c31.tealInk, 'start'))
  })
  return parts
}
const PRATT_C = M3B.map((m) => m[2])
const OVER_C = M3B.map((m) => m[3])

/* ------------------------------------------------------------------ */
/* F1 — the Pratt bridge: the full census, all nine forces            */
/* ------------------------------------------------------------------ */
const mech3BCensusFig = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_PRATT))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  parts.push(...mech3BLegend(372))
  parts.push(...mech3BCensus(650, 40, PRATT_C, 'census (by joints)'))
  return mech3BSvg(800, 392, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F2 — the section cut through EF, BF, BC with the moment centres    */
/* ------------------------------------------------------------------ */
const mech3BSectionFig = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_RING, new Set(['A', 'B', 'E'])))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N', 'left'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  // the section: a straight dashed line at x = 300 crosses exactly EF, BF and BC
  const cx = 300
  parts.push(mech3BLine(cx, 28, cx, 364, c31.tealInk, 2.4, '8 6'))
  parts.push(mech3BTxt(cx, 20, 'the section', 12.5, c31.tealInk, 'middle', '700'))
  // the three cut forces on the kept left body, drawn along the cut members, away from the body
  parts.push(mech3BArrow(cx + 4, 72, cx + 68, 72, c31.orange, 2.6))
  parts.push(mech3BTxt(352, 56, 'EF 600 C', 12.5, c31.orange, 'middle', '700'))
  parts.push(mech3BArrow(cx + 4, 296, cx + 68, 296, c31.orange, 2.6))
  parts.push(mech3BTxt(350, 282, 'BC 750 T', 12.5, c31.orange, 'middle', '700'))
  const by = 296 - (cx - 232) / 0.75 // BF at x = cx
  parts.push(mech3BArrow(cx + 4, by - 5, cx + 4 + 0.6 * 44, by - 5 - 0.8 * 44, c31.orange, 2.6))
  parts.push(mech3BTxt(380, 182, 'BF 250 C', 12.5, c31.orange, 'middle', '700'))
  // moment centres B and F
  parts.push(mech3BRing(...px3B('B')), mech3BRing(...px3B('F')))
  parts.push(mech3BTxt(400, 388, 'ringed joints: the moment centres — ΣM about B kills BF and BC, ΣM about F kills EF and BF', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 410, 'orange arrows: the cut members replaced by forces pulling away from the kept left body (tension positive)', 12, c31.tealInk))
  return mech3BSvg(800, 424, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F3 — the moment-arm diagram for ΣM_B and ΣM_F                       */
/* ------------------------------------------------------------------ */
const mech3BArmsFig = (o: { aria: string }): string => {
  const parts: string[] = []
  // halo the two members whose forces the moments find
  const [ex, ey] = px3B('E')
  const [fx, fy] = px3B('F')
  const [bx, by] = px3B('B')
  const [cx2, cy2] = px3B('C')
  parts.push(mech3BLine(ex, ey, fx, fy, c31.sep, 9))
  parts.push(mech3BLine(bx, by, cx2, cy2, c31.sep, 9))
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_PRATT))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  // the arm of EF about B: 4 m, drawn as a dimension line beside EB
  const d1 = 212
  parts.push(mech3BLine(d1, 296, d1, 72, c31.tealInk, 2))
  parts.push(mech3BLine(d1 - 6, 296, d1 + 6, 296, c31.tealInk, 2))
  parts.push(mech3BLine(d1 - 6, 72, d1 + 6, 72, c31.tealInk, 2))
  parts.push(mech3BTxt(170, 250, '4 m', 12.5, c31.tealInk, 'middle', '700'))
  // the arm of BC about F: 4 m, drawn as a dimension line beside FC
  const d2 = 420
  parts.push(mech3BLine(d2, 72, d2, 296, c31.tealInk, 2))
  parts.push(mech3BLine(d2 - 6, 72, d2 + 6, 72, c31.tealInk, 2))
  parts.push(mech3BLine(d2 - 6, 296, d2 + 6, 296, c31.tealInk, 2))
  parts.push(mech3BTxt(452, 250, '4 m', 12.5, c31.tealInk, 'middle', '700'))
  parts.push(mech3BTxt(196, 388, 'ΣM about B: only EF has an arm (4 m) — M = 2400', 12, c31.tealInk, 'middle'))
  parts.push(mech3BTxt(600, 388, 'ΣM about F: only BC has an arm (4 m) — M = 3000', 12, c31.tealInk, 'middle'))
  void by
  return mech3BSvg(800, 404, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F4 — the overhang truss: the hold-down reaction at the pin          */
/* ------------------------------------------------------------------ */
const mech3BOverhangFig = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(OVER_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('C')))
  parts.push(...mech3BJoints(LBL_OVER))
  // the hold-down: the pin reaction points DOWN
  const [ax, ay] = px3B('A')
  parts.push(mech3BArrow(ax, ay + 26, ax, ay + 70, c31.red, 3))
  parts.push(mech3BTxt(ax + 14, ay + 64, 'R_A = −900 N (hold-down)', 12.5, c31.red, 'start', '700'))
  parts.push(...mech3BReactUp('C', 'R_C = 2700 N', 'right'))
  parts.push(...mech3BLoadDown('D', '1800 N'))
  // the legend sits 24 px under the hold-down label (box bottom 364.4) instead of 3.6 px
  parts.push(...mech3BLegend(396))
  parts.push(...mech3BCensus(650, 40, OVER_C, 'census (by joints)'))
  return mech3BSvg(800, 412, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* F5 — the valid-cut rules panel                                      */
/* ------------------------------------------------------------------ */
/* Label clearance (RUN 4, P09h/P09i): the engine estimates a label as 0.62 em per
   character, so a 12 px line of 27 characters is 200.9 px wide and sits >= 21.5 px
   inside its 244 px panel (borders at x and x + 244), while the lines of two
   neighbouring panels are >= 61 px apart (panel gap 18 px + 2 × 21.5 px). The earlier
   35-38 character lines were 261-283 px wide: they crossed the panel borders and
   collided with the neighbouring panel's text. Body lines are therefore wrapped to
   <= 27 characters on a 20 px pitch (y = 76..156); the miniatures move down to
   y0 = 276, their captions sit at y = 200 (28 px below the last text line's box
   bottom 160.2) and the cut lines start at y = 225 (20.8 px below the captions). */
const mech3BRulesFig = (o: { aria: string }): string => {
  const parts: string[] = []
  const H = 336
  const box = (x: number, fill: string): void => {
    parts.push(mech3BRect(x, 24, 244, 286, fill))
  }
  box(16, c31.panel)
  box(278, c31.panel2)
  box(540, c31.panel)
  parts.push(mech3BTxt(138, 50, 'Rule 1 — cut at most three', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(400, 50, 'Rule 2 — or find a concurrency', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(662, 50, 'Rule 3 — arrows point away', 13.5, c31.ink, 'middle', '700'))
  const line = (x: number, y: number, s: string): void => {
    parts.push(mech3BTxt(x + 122, y, s, 12, c31.ink))
  }
  line(16, 76, 'A rigid body gives')
  line(16, 96, 'three equations. Three cut')
  line(16, 116, 'members: one unknown each —')
  line(16, 136, 'solve directly. The daily')
  line(16, 156, 'case.')
  line(278, 76, 'Four cut members:')
  line(278, 96, 'indeterminate UNLESS three')
  line(278, 116, 'of them meet at one point')
  line(278, 136, '(take moments there) or run')
  line(278, 156, 'parallel.')
  line(540, 76, 'Draw each cut member as a')
  line(540, 96, 'force pulling AWAY from')
  line(540, 116, 'the kept body. A negative')
  line(540, 136, 'answer means compression.')
  // mini truss for rule 1: a(70,276) b(138,276) c(206,276) d(138,240); the zigzag enters
  // above a-d, crosses a-d at (100, 260), d-b at (138, 268) and b-c at (156, 276), then exits
  type Pt = { x: number; y: number }
  const drawMini = (x0: number, y0: number): Record<string, Pt> => {
    const p: Record<string, Pt> = { a: { x: x0, y: y0 }, b: { x: x0 + 68, y: y0 }, c: { x: x0 + 136, y: y0 }, d: { x: x0 + 68, y: y0 - 36 } }
    const seg = (i: string, j: string): string => mech3BLine(p[i]!.x, p[i]!.y, p[j]!.x, p[j]!.y, c31.green, 2.6)
    parts.push(seg('a', 'b'), seg('b', 'c'), seg('a', 'd'), seg('d', 'c'), seg('d', 'b'))
    for (const q of Object.values(p)) parts.push(mech3BNode(q.x, q.y, c31.paper, 3.6))
    return p
  }
  drawMini(70, 276)
  parts.push(`<polyline points="100,225 100,264 156,270 156,292" fill="none" stroke="${c31.tealInk}" stroke-width="2.2" stroke-dasharray="7 5" stroke-linecap="round"/>`)
  parts.push(mech3BTxt(138, 200, '3 cuts — fine', 12, c31.tealInk, 'middle', '700'))
  // mini truss for rule 2: a(332,276) b(400,276) c(468,276) d(400,240); the line crosses
  // a-d at (389, 246), d-b at (400, 249), d-c at (434, 258) and b-c at (434, 276)
  drawMini(332, 276)
  parts.push(`<polyline points="366,225 366,240 434,258 434,292" fill="none" stroke="${c31.red}" stroke-width="2.2" stroke-dasharray="7 5" stroke-linecap="round"/>`)
  parts.push(mech3BRing(332 + 68, 240, c31.red))
  parts.push(mech3BTxt(400, 200, '4 cuts — need the ringed point', 11, c31.red, 'middle', '700'))
  // mini FBD for rule 3: a body with two arrows pulling away
  parts.push(`<polygon points="600,236 660,216 722,236 700,266 622,266" fill="${c31.panel2}" stroke="${c31.ink}" stroke-width="2.2"/>`)
  parts.push(mech3BArrow(722, 236, 760, 222, c31.orange, 2.6))
  parts.push(mech3BArrow(700, 266, 724, 288, c31.orange, 2.6))
  parts.push(mech3BTxt(612, 200, 'kept body', 12, c31.ink, 'start', '700'))
  parts.push(mech3BTxt(760, 300, 'away', 12, c31.orange, 'middle', '700'))
  return mech3BSvg(800, H, o.aria, parts)
}

/* A note longer than 60 characters (60 × 12 × 0.62 = 446 px of the 520 px canvas) is
   split into two lines at its last "; " or " — " so that neither line clips the viewBox
   (P09h) — the 71-character overhang note of the Illustration was 528 px wide. */
const mech3BNoteLines = (s: string): string[] => {
  if (s.length <= 60) return [s]
  const cut = Math.max(s.lastIndexOf('; ', 60), s.lastIndexOf(' — ', 60))
  if (cut < 0) return [s]
  const sep = s[cut] === ';' ? 2 : 3
  return [s[cut] === ';' ? s.slice(0, cut + 1) : s.slice(0, cut), s.slice(cut + sep).trim()]
}

/* ------------------------------------------------------------------ */
/* SF-a — the left-body section free-body diagram (Pratt)              */
/* ------------------------------------------------------------------ */
const mech3BLeftBody = (o: { aria: string; rA: string; rAdown?: boolean; ef: string; bc: string; bf: string; note: string; loadLabel?: string }): string => {
  const parts: string[] = []
  const A: [number, number] = [120, 260]
  const B: [number, number] = [288, 260]
  const E: [number, number] = [288, 36]
  parts.push(mech3BLine(...A, ...E, c31.green, 3.4))
  parts.push(mech3BLine(...E, ...B, c31.green, 3.4))
  parts.push(mech3BLine(...A, ...B, c31.green, 3.4))
  // cut forces pulling away from the body
  parts.push(mech3BArrow(288, 36, 360, 36, c31.orange, 2.8))
  parts.push(mech3BTxt(374, 40, o.ef, 12.5, c31.orange, 'start', '700'))
  parts.push(mech3BArrow(288, 260, 360, 260, c31.orange, 2.8))
  parts.push(mech3BTxt(374, 264, o.bc, 12.5, c31.orange, 'start', '700'))
  parts.push(mech3BArrow(288, 260, 288 + 0.6 * 62, 260 - 0.8 * 62, c31.orange, 2.8))
  parts.push(mech3BTxt(360, 172, o.bf, 12.5, c31.orange, 'start', '700'))
  // reaction at A
  if (o.rAdown) {
    parts.push(mech3BArrow(120, 260, 120, 322, c31.red, 3))
    parts.push(mech3BTxt(134, 316, o.rA, 12.5, c31.red, 'start', '700'))
  } else {
    parts.push(mech3BArrow(120, 260, 120, 196, c31.amber, 3))
    parts.push(mech3BTxt(106, 212, o.rA, 12.5, c31.amber, 'end', '700'))
  }
  if (!o.rAdown) {
    parts.push(mech3BArrow(288, 260, 288, 310, c31.orange, 2.6))
    parts.push(mech3BTxt(302, 304, o.loadLabel ?? '600 N', 12.5, c31.orange, 'start'))
  }
  parts.push(mech3BNode(...A), mech3BNode(...B), mech3BNode(...E))
  parts.push(mech3BTxt(120, 284, 'A', 13, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(264, 230, 'B', 13, c31.ink, 'end', '700'))
  parts.push(mech3BTxt(288, 22, 'E', 13, c31.ink, 'middle', '700'))
  const note = mech3BNoteLines(o.note)
  note.forEach((s, i) => parts.push(mech3BTxt(260, 338 + i * 20, s, 12, c31.tealInk)))
  return mech3BSvg(520, 352 + (note.length - 1) * 20, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* SF-b — the moment-centre diagram: B kills BF + BC, F kills EF + BF  */
/* ------------------------------------------------------------------ */
const mech3BMoment = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_RING))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N'))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  parts.push(mech3BRing(...px3B('B')), mech3BRing(...px3B('F')))
  /* the two captions are 402-417 px wide (0.62 em/char): side by side at x = 170 and
     560 they overlapped and the first clipped the left edge — stacked on their own rows,
     centred at x = 400, each sits >= 190 px inside the canvas and 22 px from its neighbour */
  parts.push(mech3BTxt(400, 384, 'ΣM about B: BF and BC pass through B — only EF survives', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 406, 'ΣM about F: EF and BF pass through F — only BC survives', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 428, 'ringed joints are the moment centres; the third force then comes from ΣFy', 12, c31.tealInk))
  return mech3BSvg(800, 442, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* SF-c — the four-member cut EF, BF, FC, CD and the concurrency at F  */
/* ------------------------------------------------------------------ */
const mech3BFourCut = (o: { aria: string }): string => {
  const parts: string[] = []
  parts.push(...mech3BMembers(PRATT_C))
  parts.push(mech3BPin(...px3B('A')), mech3BRoller(...px3B('D')))
  parts.push(...mech3BJoints(LBL_RING, new Set(['A', 'B', 'C', 'E'])))
  parts.push(...mech3BReactUp('A', '800 N', 'left'))
  parts.push(...mech3BLoadDown('B', '600 N'))
  parts.push(...mech3BLoadDown('C', '1200 N', 'right', 50))
  parts.push(...mech3BReactUp('D', '1000 N', 'right'))
  const pts = [[316, 30], [316, 60], [316, 150], [366, 170], [400, 176], [438, 240], [452, 330]]
  parts.push(`<polyline points="${pts.map((p) => `${p[0]},${p[1]}`).join(' ')}" fill="none" stroke="${c31.tealInk}" stroke-width="2.4" stroke-dasharray="8 6" stroke-linecap="round"/>`)
  parts.push(mech3BTxt(316, 20, 'the section', 12.5, c31.tealInk, 'middle', '700'))
  parts.push(mech3BRing(...px3B('F')))
  parts.push(mech3BTxt(456, 120, 'EF, BF and FC all pass through F', 12, c31.red, 'start', '700'))
  parts.push(mech3BTxt(400, 384, 'the cut crosses four members — EF, BF, FC and CD — keeping the body A, B, C, E', 12, c31.tealInk))
  parts.push(mech3BTxt(400, 408, 'ΣM about F still gives CD; the remaining equations in EF, BF, FC are rank 2 (indeterminate)', 12, c31.tealInk))
  return mech3BSvg(800, 424, o.aria, parts)
}

/* ------------------------------------------------------------------ */
/* SF-d — the influence coefficients of EF for unit loads              */
/* ------------------------------------------------------------------ */
const mech3BInfluence = (o: { aria: string }): string => {
  const parts: string[] = []
  const y0 = 110
  parts.push(mech3BLine(48, y0, 486, y0, c31.ink, 2))
  parts.push(mech3BTxt(40, y0 + 4, '0', 12, c31.ink, 'end'))
  const stem = (x: number, v: number, top: string, val: string): void => {
    const len = (Math.abs(v) / 0.5) * 100
    parts.push(mech3BLine(x, y0, x, y0 + len, c31.orange, 5))
    parts.push(mech3BTxt(x, y0 - 10, top, 12.5, c31.ink, 'middle', '700'))
    parts.push(mech3BTxt(x, y0 + len + 18, val, 12.5, c31.orange, 'middle', '700'))
  }
  stem(130, -0.5, 'load at B', '−0.5')
  stem(260, -0.25, 'load at C', '−0.25')
  stem(390, -0.5, 'load at E', '−0.5')
  parts.push(mech3BTxt(260, 36, 'influence coefficients for member EF', 13.5, c31.ink, 'middle', '700'))
  parts.push(mech3BTxt(260, 60, 'EF force per newton of downward load (N/N)', 12, c31.tealInk))
  parts.push(mech3BTxt(260, 268, 'linear in the loads: F(EF) = −0.5 P(B) − 0.25 P(C) − 0.5 P(E)', 12.5, c31.tealInk))
  return mech3BSvg(520, 288, o.aria, parts)
}

/* ------------------------------------------------------------------ */
export const lessonMech302: Lesson = {
  id: 'mech-trusses-the-method-of-sections',
  number: '3.2',
  title: 'Trusses: the Method of Sections',
  concepts: [
    'method of sections',
    'section cut',
    'moment centre',
    'three-member rule',
    'compound truss',
    'influence coefficient',
    'hold-down reaction',
    'chord force',
  ],
  objectives: [
    'Cut a truss through at most three members and draw the kept part\u2019s free-body diagram with the cut forces in tension',
    'Choose the moment centre that eliminates two cut members at once and read the third directly',
    'Audit a section answer against the joint-by-joint census and against the other body',
    'Recognise when a four-member cut is saved by concurrency or parallelism — and when it is truly indeterminate',
    'Read a negative support reaction as a hold-down and explain the uplift it demands of the design',
    'Build influence coefficients for a chord member and use them to reconstruct a result or set a load limit',
  ],
  prerequisites: ['mech-trusses-the-method-of-joints'],
  sources: ['beer-johnston-9e-toc', 'hibbeler-14e-statics', 'nptel-noc-engmech'],
  blocks: [
    /* -------------------------------------------------------------- */
    /* 1. opening motivation                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'One cut instead of six joints' },
    {
      kind: 'para',
      text: 'Picture the nine-member bridge truss of Lesson 3.1 — four joints along the deck, two on the top chord, diagonals tying them together — carrying a 600 N load at the first interior floor joint and 1200 N at the second. The question every designer asks first is not about a joint. It is about the middle of the top chord: how hard does that member work? The method of joints answers it, but grudgingly. To reach the top-chord member by joints you must first solve the pin joint, then the loaded joint beside it, then the top-chord joint above that — three joints, six equations, three intermediate members you never wanted — before the wanted force appears in a ΣFx line. Multiply that by the dozen members a real truss carries and the joint method, honest as it is, becomes a march.',
    },
    {
      kind: 'para',
      text: 'The method of sections is the shortcut, and it is not a trick — it is the same equilibrium written once instead of six times. Slice the truss with an imaginary cut that passes through the member you want and no more than two others, throw away one of the two pieces, and write the three rigid-body equilibrium equations for the piece you keep. Three equations, three unknown cut forces: the wanted member is solved together with its two neighbours, directly, with nothing intermediate. For our bridge, the single question about the top chord costs one moment equation and produces $F_{EF} = -600$ N — compression, 600 N — before any other member has been touched.',
    },
    {
      kind: 'para',
      text: 'The two methods are partners, not rivals. Sections go straight to the member you care about; joints sweep the whole truss systematically. In practice an engineer solves the few members the design needs by sections, then — when the whole census is wanted — runs the joints and checks that the two routes agree. This lesson builds the method on the same Pratt bridge and the same overhang truss of the chapter plan, where every force comes out an integer, so that you can see the method working without arithmetic fog: the cut, the kept body, the moment centre that kills two unknowns at once, the receipts that prove the books balance, the four-member cut that fails and the reason it fails, and finally the design reading — influence coefficients — that turns one section into a load rating for the whole bridge.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The Pratt truss',
      text: 'The bridge of this lesson is a Pratt truss — verticals under the top chord, diagonals sloping down toward the centre — the form Thomas Willis Pratt and his father Caleb patented in 1844 in the United States. In iron and then in steel it became one of the most built railway trusses of the nineteenth century, because its diagonals are placed so that under gravity loads the longer diagonals work in tension and only the short verticals in compression — exactly the arrangement that a material like wrought iron, strong in tension and slender in compression, prefers. When the method of sections was formalised in the textbooks, the Pratt bridge was the canonical witness; it remains so today.',
    },
    /* -------------------------------------------------------------- */
    /* 2. the method stated                                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The method stated' },
    {
      kind: 'callout',
      tone: 'definition',
      text: 'The METHOD OF SECTIONS is said to analyse a truss if, instead of isolating a single joint, we imagine the whole truss cut into two parts by a section that passes through the members whose forces are wanted, keep one part as a rigid body in equilibrium, replace every cut member by the force it exerted on the kept part, and write the equations of equilibrium for that part. Thus, for a cut through the members $i$, $j$, $k$ with the kept part $\\mathcal{B}$: $\\sum M_P = 0$, $\\sum F_x = 0$, $\\sum F_y = 0$ on $\\mathcal{B}$ determine $F_i$, $F_j$, $F_k$.',
      title: 'Method of sections',
    },
    {
      kind: 'para',
      text: 'Three moves make up the method, and each has a law of its own. The first move is THE CUT: an imaginary curve, drawn anywhere across the truss, that must pass through the wanted member and should pass through no more than two others. The second move is THE KEPT BODY: one of the two pieces is kept — usually the one with fewer loads and simpler geometry — and drawn as a free-body diagram showing everything that still acts on it: its own applied loads, any support reactions that fall on it, and the forces of the cut members. The third move is THE EQUATIONS: the kept piece is a rigid body in equilibrium, so the three rigid-body equations hold for it exactly as they held for a whole structure in Lesson 2.1 — two force sums and one moment sum — and the moment sum may be taken about any point in the plane.',
    },
    {
      kind: 'para',
      text: 'The cut members appear on the free-body diagram as forces, and the sign convention is the one Lesson 3.1 used for joints: every cut member is drawn as TENSION, pulling the kept body toward the piece that was thrown away. The arrow therefore points away from the kept body along the member\u2019s axis, exactly as a member in tension pulls on a joint. A positive answer confirms the drawing — the member is in tension; a negative answer reverses the arrow — the member is in compression, pushing on the body. Nothing about the algebra changes; only the reading of the sign does. This convention is worth adopting without exception, because it makes the two methods of this chapter speak the same language: a force computed by sections carries the same sign as the same force computed by joints, and the two can be compared member by member without a translation table.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Section cut', def: 'An imaginary curve drawn across a truss, passing through the members whose forces are wanted; the cut members are the ones the curve crosses.' },
        { term: 'Kept body', def: 'One of the two pieces left by the section cut, isolated as a rigid body in equilibrium with its loads, its reactions and the cut-member forces.' },
        { term: 'Moment centre', def: 'The point about which moments are taken on the kept body. Chosen where two cut members intersect, it removes both from the moment equation and leaves the third cut force alone.' },
        { term: 'Three-member rule', def: 'A section should cut no more than three members whose forces are not already known: three equations of equilibrium, three unknowns. A four-member cut needs a concurrency or a parallelism to supply a fourth, independent equation.' },
        { term: 'Compound truss', def: 'A truss built from two or more simple trusses connected by extra members or a common joint; it is analysed by a section through the connecting members, after which each simple truss is solved on its own.' },
        { term: 'Influence coefficient', def: 'The force induced in one member by a unit load at one joint, all other loads absent; because the truss is linear, the member force under any set of loads is the sum of load times coefficient.' },
        { term: 'Hold-down reaction', def: 'A support reaction that comes out negative — pointing away from the structure — so that the support must pull as well as push; a pin or anchor must be designed for the uplift.' },
        { term: 'Chord force', def: 'The axial force in a top- or bottom-chord member of a truss; in a parallel-chord bridge truss it is the moment of the outer forces divided by the panel height.' },
      ],
    },
    {
      kind: 'para',
      text: 'Why three members, and not four? The answer is counting, and it is exact. A rigid body in the plane obeys three independent equations of equilibrium — $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum M_P = 0$ about any one point — and no fourth exists: a fourth moment equation about a different point is a combination of the first three, as Lesson 2.1 proved. If the cut passes through three members whose forces are unknown, the kept body carries three unknown forces and the three equations determine them. If the cut passes through four unknown members, there are four unknowns and still only three equations: one degree of indeterminacy remains, and the method, honestly applied, stops. Later sections show the two honest escapes — three of the four cut members meeting at one point, or all four running parallel — and the degeneracy that results when neither escape is available.',
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'Three is a limit, not a habit',
      text: 'The rule "cut at most three members" is often memorised as a procedure. It is a theorem about counting. Three equations, three unknowns; if a cut crosses four members, no choice of moment centre and no amount of algebra will produce a fourth independent equation from the kept body alone. When you find yourself with four unknowns on a free-body diagram, do not start eliminating — redraw the cut, or look for the concurrency the next section describes.',
    },
    /* -------------------------------------------------------------- */
    /* 3. the moment-centre trick                                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The moment-centre trick' },
    {
      kind: 'para',
      text: 'The whole economy of the method lives in one observation about the moment equation. The moment of a force about a point is its magnitude times the perpendicular distance from the point to its line of action; if the point lies ON the line of action, that distance is zero and the force drops out of the equation, however large it is. Two cut members whose lines of action cross at a point $P$ therefore both vanish from $\\sum M_P$ — the moment centre $P$ kills them simultaneously — and the moment equation, reduced to a single unknown, gives the third cut force directly. One equation, one division, the member solved.',
    },
    {
      kind: 'derivation',
      title: 'The moment-centre elimination',
      statement: 'A section cuts three members with forces $F_1$, $F_2$, $F_3$ acting on the kept body along lines $\\ell_1$, $\\ell_2$, $\\ell_3$. Show that if $P$ is the intersection of $\\ell_1$ and $\\ell_2$, the equation $\\sum M_P = 0$ contains $F_3$ alone, and give the value of $F_3$.',
      steps: [
        { label: 'Write the moment of a cut force about P', formula: 'M_P(F_i) = \\pm F_i \\, d_i, \\quad d_i = \\text{the perpendicular distance from } P \\text{ to } \\ell_i', explanation: 'The sign is set by the sense of the turning (counterclockwise positive); the magnitude is the force times the perpendicular distance from $P$ to its line of action.' },
        { label: 'Let P lie on two lines of action', formula: 'P \\in \\ell_1 \\cap \\ell_2 \\;\\Rightarrow\\; d_1 = d_2 = 0 \\;\\Rightarrow\\; M_P(F_1) = M_P(F_2) = 0', explanation: 'A force whose line of action passes through the moment centre has zero arm, so $F_1$ and $F_2$ contribute nothing to $\\sum M_P$, whatever their values.' },
        { label: 'Reduce the moment equation', formula: '\\sum M_P = M_P(\\text{loads, reactions on the body}) + M_P(F_3) = 0', explanation: 'Only the third cut force survives among the unknowns; everything else in the equation is known from the loads and the support reactions computed beforehand.' },
        { label: 'Solve for the third force', formula: 'F_3 = -\\,\\frac{\\sum M_P(\\text{knowns})}{\\pm d_3}', explanation: 'One division. The sign of the result is read with the tension-positive convention: positive is tension, negative compression.' },
      ],
      result: 'Thus the moment centre is chosen at the intersection of two cut members: $\\sum M_P = 0$ then contains the third cut force alone, $F_3 = -\\sum M_P(\\text{knowns})/(\\pm d_3)$, and the other two follow from a second moment centre or from the force sums.',
    },
    {
      kind: 'para',
      text: 'In a parallel-chord bridge truss the trick has a particularly clean shape, because the cut members meet in pairs at the joints. A section through one panel cuts the top chord, the diagonal and the bottom chord of that panel. The diagonal and the bottom chord meet at the bottom joint of the panel; the diagonal and the top chord meet at the top joint. Take moments about the bottom joint and the top chord is the lone survivor; take moments about the top joint and the bottom chord is the lone survivor. The diagonal, present in both equations, is eliminated twice — and then comes back through the vertical force sum, whose job is to catch it. The two arms are both the panel height, 4 m in our bridge, because the chords are horizontal and 4 m apart; so each chord force is simply "the moment of the outer forces, divided by 4".',
    },
    {
      kind: 'para',
      text: 'The other two equations are not wasted. Once the three cut forces are found, the unused equations become RECEIPTS: substitute the solved values into them and they must return zero. For the bridge, the horizontal force sum is spare after the two moments and the vertical sum have done the work — so it is the natural receipt, and so are the three equations of the OTHER body, the piece that was thrown away. A section solution that passes its receipts is not merely probably right; it is checked by three independent sums, and a slip in a sign or an arm cannot survive all of them. Throughout this lesson, every section is followed by its receipts, and the habit is worth copying into every problem you solve.',
    },
    /* -------------------------------------------------------------- */
    /* 4. the Pratt bridge witness                                    */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The Pratt bridge witness' },
    {
      kind: 'para',
      text: 'The witness is the chapter\u2019s Pratt bridge, drawn true to scale in the first figure: a pin at $A = (0, 0)$, a roller at $D = (9, 0)$, floor joints $B = (3, 0)$ and $C = (6, 0)$, top-chord joints $E = (3, 4)$ and $F = (6, 4)$. The nine members are $AB$, $BC$, $CD$, $EF$, $AE$, $EB$, $BF$, $FC$, $FD$ — nine members and six joints, and $9 + 3 = 12 = 2 \\times 6$, so the truss is statically determinate and the census count of Lesson 3.1 is satisfied. Every member has an integer length: the chords are 3 m, the verticals $EB$ and $FC$ are 4 m, and the three diagonals $AE$, $BF$, $FD$ are 5 m (the 3-4-5 family). A 600 N load acts downward at $B$ and 1200 N at $C$. Before any cut is drawn the reactions must be known, because they act on the kept body and enter its equations.',
    },
    {
      kind: 'figure',
      caption: 'The Pratt bridge truss with its full census. Pin at A, roller at D, 600 N at B and 1200 N at C; the reactions are 800 N at A and 1000 N at D. Every member is coloured by its force — green for tension, red for compression — and the panel lists all nine forces as found by the method of joints: the three members of the first interior panel (EF 600 C, BF 250 C, BC 750 T) are the ones the section will find directly.',
      svg: mech3BCensusFig({ aria: 'A Pratt bridge truss with joints A, B, C, D along the bottom and E, F along the top, supports at A and D, downward loads of 600 newtons at B and 1200 newtons at C, upward reactions of 800 newtons at A and 1000 newtons at D, every member coloured green for tension or red for compression, and a census panel listing the nine member forces.' }),
    },
    {
      kind: 'example',
      title: 'The Pratt bridge carries 600 N at B and 1200 N at C, with a pin at A and a roller at D. Find the reactions, then find the forces in EF, BF and BC by a single section through the first interior panel, keeping the left part.',
      steps: [
        'Sol. Reactions first, from the whole truss: $\\sum M_A = 0$ gives $9 R_D = 600 \\times 3 + 1200 \\times 6 = 1800 + 7200 = 9000$, so $R_D = 1000$ N upward.',
        'Now, $\\sum F_y = 0$: $R_A + 1000 = 1800$, so $R_A = 800$ N upward; and $\\sum F_x = 0$ gives $R_{Ax} = 0$ — all loads are vertical.',
        'Cut through EF, BF and BC and keep the left body A, B, E. On it act $R_A = 800$ N up at A, the 600 N load at B, and the three cut forces drawn in tension: $F_{EF}$ horizontal along the top chord, $F_{BC}$ horizontal along the floor, $F_{BF}$ along the diagonal whose direction cosines are $(3/5, 4/5)$.',
        'Take moments about B, where BF and BC both pass: only EF survives, with arm 4 m — $\\sum M_B = 0$: $-3 \\times 800 - 4 F_{EF} = 0$, hence $F_{EF} = -2400/4 = -600$ N.',
        'Take moments about F, where EF and BF both pass: only BC survives, again with arm 4 m — $\\sum M_F = 0$: $-6 \\times 800 + 3 \\times 600 + 4 F_{BC} = 0$, so $-4800 + 1800 + 4 F_{BC} = 0$ and $F_{BC} = +750$ N.',
        'Now, the vertical sum catches the diagonal: $\\sum F_y = 0$ on the left body: $800 - 600 + F_{BF} \\cdot (4/5) = 0$, so $F_{BF} = -200 \\times 5/4 = -250$ N.',
        'Check the receipts: $\\sum F_x$ on the left body gives $-600 + 750 + (-250)(3/5) = -600 + 750 - 150 = 0$; on the right body $\\sum F_x$ gives $600 + 150 - 750 = 0$ and $\\sum F_y$ gives $1000 - 1200 + 200 = 0$.',
        'Hence $F_{EF} = -600$ N (compression), $F_{BC} = +750$ N (tension), $F_{BF} = -250$ N (compression) — three equations, three integers, six receipts all zero.',
      ],
      answer: '$R_D = 1000$ N, $R_A = 800$ N; $F_{EF} = -600$ N (C), $F_{BC} = +750$ N (T), $F_{BF} = -250$ N (C)',
      figures: [
        {
          caption: 'The left body A, B, E of the section through EF, BF and BC — a free-body diagram. The reaction 800 N and the 600 N load act on it; the three cut members are replaced by forces pulling away from the body (tension positive), and the solved values are written beside them.',
          svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the Pratt truss: an upward reaction of 800 newtons at A, a downward load of 600 newtons at B, and three cut forces pulling away from the body — EF with 600 newtons compression, BC with 750 newtons tension, BF with 250 newtons compression.', rA: 'R_A = 800 N', ef: 'EF force → 600 C', bc: 'BC force → 750 T', bf: 'BF force → 250 C', note: 'kept body A, B, E — cut members replaced by tension-away forces' }),
        },
      ],
    },
    {
      kind: 'figure',
      caption: 'The section that answers the top-chord question. The dashed line crosses exactly three members — EF, BF and BC — and the left body A, B, E is kept (its joints tinted). The orange arrows are the cut members replaced by forces pulling away from the kept body; the ringed joints B and F are the moment centres. Taking moments about B removes BF and BC and leaves EF alone; taking them about F removes EF and BF and leaves BC alone.',
      svg: mech3BSectionFig({ aria: 'The Pratt truss with a vertical dashed section line crossing the members EF, BF and BC; orange arrows along those members pointing away from the kept left body; ringed moment-centre markers at joints B and F; loads of 600 and 1200 newtons and reactions of 800 and 1000 newtons.' }),
    },
    {
      kind: 'figure',
      caption: 'The moment arms. EF lies 4 m above B, so its moment about B is 4 times its force — and the moment of the outer forces about B is $3 \\times 800 = 2400$ N·m. BC lies 4 m below F, so its moment about F is 4 times its force — and the moment of the outer forces about F is $6 \\times 800 - 3 \\times 600 = 3000$ N·m. The two chord forces are those moments divided by the panel height: $-2400/4 = -600$ N and $3000/4 = +750$ N.',
      svg: mech3BArmsFig({ aria: 'The Pratt truss with dimension lines showing that member EF lies 4 metres above joint B and member BC lies 4 metres below joint F; the two members are highlighted, and the moments 2400 and 3000 newton metres about B and F are written below.' }),
    },
    {
      kind: 'para',
      text: 'Read the three equations again as mechanics rather than algebra. The top-chord equation $\\sum M_B = 0$ says: the left reaction, 800 N, pushes up 3 m to the left of B and so turns the body clockwise with moment 2400 N·m; the only cut force with an arm about B is the top chord, 4 m above it, and to balance the turning it must PUSH on the body from the right — that is compression, $F_{EF} = -600$ N. The bottom-chord equation $\\sum M_F = 0$ says: about F the left reaction turns clockwise with 4800 N·m and the load at B turns the other way with 1800 N·m; the net 3000 N·m clockwise must be met by the bottom chord 4 m below F pulling the body to the right — tension, $F_{BC} = +750$ N. The vertical sum then says: of the 200 N by which the reaction exceeds the load at B, the diagonal must carry the rest, and a downward component of 200 N along a direction whose cosine is $4/5$ means a force of 250 N pointing the opposite way to the assumed tension — compression. Every sign has a mechanical reason before it has an algebraic one.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The chord force is a bending moment divided by a depth',
      text: 'Notice what the two chord equations really compute. The moment of the OUTER forces (reactions and loads on the kept side) about a panel joint is exactly the bending moment a beam of the same span would feel at that joint; the chord force is that moment divided by the distance between the chords. Here $M_B = 2400$ N·m and $M_F = 3000$ N·m over a depth of 4 m give chord forces of 600 N and 750 N. A deeper truss carries the same loads in smaller chord forces — the first law of bridge proportion, read straight off a section.',
    },
    /* -------------------------------------------------------------- */
    /* 5. the census by joints — the honest audit                     */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The census by joints: the honest audit' },
    {
      kind: 'para',
      text: 'A section gives three members; a design usually wants all nine. The method of joints supplies the rest, and — more importantly — it supplies an INDEPENDENT audit of the section. Solve the bridge joint by joint, in the order Lesson 3.1 prescribes (start where no more than two unknowns meet: the pin $A$), and every force arrives as an integer. Joint $A$: $\\sum F_y$ gives $F_{AE} \\cdot 4/5 + 800 = 0$, so $F_{AE} = -1000$ N, and $\\sum F_x$ gives $F_{AB} = -F_{AE} \\cdot 3/5 = +600$ N. Joint $E$: $F_{EB} = -F_{AE} \\cdot 4/5 = +800$ N and $F_{EF} = F_{AE} \\cdot 3/5 = -600$ N — the section\u2019s top-chord value, reached by a different road. Joint $B$: $F_{BF} \\cdot 4/5 = 600 - 800 = -200$, so $F_{BF} = -250$ N, and $F_{BC} = 600 + 250 \\cdot 3/5 = +750$ N — the section\u2019s diagonal and bottom chord. Joint $D$ then gives $F_{FD} = -1000 \\cdot 5/4 = -1250$ N and $F_{CD} = +750$ N; joint $C$ closes with $F_{FC} = +1200$ N.',
    },
    {
      kind: 'table',
      caption: 'The Pratt bridge census by joints, with the section\u2019s three values for comparison — the audit passes member for member.',
      head: ['Member', 'Length', 'Force by joints', 'Force by the section', 'Verdict'],
      rows: [
        ['AB', '3 m', '$+600$ N (T)', '—', 'joints only'],
        ['BC', '3 m', '$+750$ N (T)', '$+750$ N (T)', 'agree'],
        ['CD', '3 m', '$+750$ N (T)', '—', 'joints only'],
        ['EF', '3 m', '$-600$ N (C)', '$-600$ N (C)', 'agree'],
        ['AE', '5 m', '$-1000$ N (C)', '—', 'joints only'],
        ['EB', '4 m', '$+800$ N (T)', '—', 'joints only'],
        ['BF', '5 m', '$-250$ N (C)', '$-250$ N (C)', 'agree'],
        ['FC', '4 m', '$+1200$ N (T)', '—', 'joints only'],
        ['FD', '5 m', '$-1250$ N (C)', '—', 'joints only'],
      ],
    },
    {
      kind: 'para',
      text: 'The agreement is not a coincidence to be admired; it is a check to be demanded. The two methods share only the reactions — the section never uses the joint values, and the joints never use the section values — so a member that comes out the same by both routes has survived two independent derivations. Notice also how the census reads as a pattern: the top chord is in compression everywhere, the bottom chord in tension everywhere, the end post $AE$ in heavy compression, the verticals in tension growing toward the centre, and the diagonal $BF$ in light compression. That is the signature of a Pratt truss under gravity — the pattern the historical note promised — and it is visible only when the whole census is in front of you, which is why the design office runs both methods even when only one member was asked for.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the witnesses keep coming out whole',
      text: 'Every force in this lesson is an integer because the geometry was chosen that way: the chords are 3 m, the panel height 4 m, the diagonals 5 m — so every direction cosine is a fraction with a small denominator ($3/5$, $4/5$) and every moment arm is a whole number of metres. Real trusses are rarely so obliging, but the method is identical; the arithmetic just carries more decimals. When you write your own problems, choose the 3-4-5 family first and verify the method on whole numbers before trusting it on messy ones.',
    },
    /* -------------------------------------------------------------- */
    /* 6. the overhang truss — the hold-down reaction                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The overhang truss: the hold-down reaction' },
    {
      kind: 'para',
      text: 'Change two things and the lesson turns honest. Keep the same six joints and nine members, move the roller from $D$ to $C = (6, 0)$, and hang the 1800 N load at $D = (9, 0)$ — now the tip of a 3 m overhang beyond the roller. The truss is still determinate ($9 + 3 = 12 = 2 \\times 6$), the method of sections is unchanged, and yet one number comes out that a beginner is sure is a mistake: the pin reaction is NEGATIVE. Take moments about $A$ for the whole truss: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9 = 16200$, so $R_C = 2700$ N upward — one and a half times the load, because the roller sits only two-thirds of the way out. Then $\\sum F_y = 0$ demands $R_A + 2700 = 1800$, and the only solution is $R_A = -900$ N. The pin does not push up on the truss; it pulls DOWN with 900 N.',
    },
    {
      kind: 'figure',
      caption: 'The overhang truss: the same nine members with the roller moved to C and 1800 N hung at the overhang D. The roller carries 2700 N upward; the pin at A carries −900 N — it must pull DOWN on the truss (the red arrow), the hold-down reaction. The census panel lists all nine forces: compared with the Pratt, the two chords have swapped roles — the top chord EF is now in tension and the bottom chord in compression.',
      svg: mech3BOverhangFig({ aria: 'The overhang truss: pin at A, roller at C, a downward load of 1800 newtons at the overhanging joint D; the roller reaction is 2700 newtons upward and the pin reaction is 900 newtons downward, marked as a hold-down; members coloured green for tension or red for compression with a census panel of the nine forces.' }),
    },
    {
      kind: 'example',
      title: 'The overhang truss (roller at C, pin at A) carries 1800 N at D. Find the reactions, then the forces in EF, BF and BC by the same section as before, keeping the left part, and verify every receipt.',
      steps: [
        'Sol. Reactions for the whole truss: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9$, so $R_C = 2700$ N upward; then $\\sum F_y = 0$ gives $R_A = 1800 - 2700 = -900$ N — the pin pulls DOWN, the hold-down reaction.',
        'Cut through EF, BF and BC and keep the left body A, B, E. Nothing else acts on it: the load at D is on the far side of the cut, so the only knowns are $R_A = -900$ N (downward) and the three cut forces drawn in tension.',
        'Take moments about B: $-3 \\times (-900) - 4 F_{EF} = 0$, so $2700 - 4 F_{EF} = 0$ and $F_{EF} = +675$ N — the top chord is now in TENSION.',
        'Take moments about F: $-6 \\times (-900) + 4 F_{BC} = 0$, so $5400 + 4 F_{BC} = 0$ and $F_{BC} = -1350$ N — the bottom chord is in COMPRESSION.',
        'Now, the vertical sum: $\\sum F_y = 0$: $-900 + F_{BF} \\cdot (4/5) = 0$, so $F_{BF} = +1125$ N — the diagonal is in tension, four and a half times the Pratt value.',
        'Check the receipts: $\\sum F_x$ on the left body gives $675 - 1350 + 1125 \\times 3/5 = 675 - 1350 + 675 = 0$; the two moment equations already returned $2700 - 4 \\times 675 = 0$ and $4 \\times (-1350) + 5400 = 0$; the vertical sum returned $-900 + 0.8 \\times 1125 = 0$.',
        'Hence $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T), under a pin that pulls down with 900 N — the chords have swapped signs because the overhang bends the truss the other way.',
      ],
      answer: '$R_C = 2700$ N, $R_A = -900$ N (hold-down); $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T)',
      figures: [
        {
          caption: 'The overhang section as a free-body diagram: the kept left body A, B, E with the pin pulling DOWN (−900 N), no loads of its own, and the three cut members replaced by tension-away forces — solved as 675 N tension in EF, 1350 N compression in BC and 1125 N tension in BF.',
          svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the overhang truss: the pin reaction at A points downward with 900 newtons, the hold-down; three cut forces pull away from the body — EF with 675 newtons tension, BC with 1350 newtons compression, BF with 1125 newtons tension.', rA: 'R_A = −900 N (pulls down)', rAdown: true, ef: 'EF force → 675 T', bc: 'BC force → 1350 C', bf: 'BF force → 1125 T', note: 'overhang left body — the pin pulls down; cut forces 675 T, 1350 C, 1125 T' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The full census by joints confirms the swap and the whole pattern: $AB$ 675 C, $BC$ 1350 C, $CD$ 1350 C, $EF$ 675 T, $AE$ 1125 T, $EB$ 900 C, $BF$ 1125 T, $FC$ 2700 C, $FD$ 2250 T. Every chord has changed sign relative to the Pratt bridge, the end post $AE$ has gone from 1000 N compression to 1125 N tension, and the roller vertical $FC$ carries the whole 2700 N reaction in compression. The mechanics is plain: the overhang loads the truss like a cantilever beyond the roller, so the truss sags between A and C — top chord stretched, bottom chord squeezed — exactly the opposite of the sagging span between the two supports of the Pratt bridge.',
    },
    {
      kind: 'table',
      caption: 'The overhang census by joints (roller at C, 1800 N at D) — the section\u2019s three values agree member for member.',
      head: ['Member', 'Length', 'Force by joints', 'Force by the section', 'Verdict'],
      rows: [
        ['AB', '3 m', '$-675$ N (C)', '—', 'joints only'],
        ['BC', '3 m', '$-1350$ N (C)', '$-1350$ N (C)', 'agree'],
        ['CD', '3 m', '$-1350$ N (C)', '—', 'joints only'],
        ['EF', '3 m', '$+675$ N (T)', '$+675$ N (T)', 'agree'],
        ['AE', '5 m', '$+1125$ N (T)', '—', 'joints only'],
        ['EB', '4 m', '$-900$ N (C)', '—', 'joints only'],
        ['BF', '5 m', '$+1125$ N (T)', '$+1125$ N (T)', 'agree'],
        ['FC', '4 m', '$-2700$ N (C)', '—', 'joints only'],
        ['FD', '5 m', '$+2250$ N (T)', '—', 'joints only'],
      ],
    },
    {
      kind: 'callout',
      tone: 'warn',
      title: 'A negative reaction is a message about the support, not about the algebra',
      text: 'When a reaction comes out negative, the structure is telling you that the support must act in the opposite sense to the one you assumed. A roller can only push; a pin held down by bolts or weight can pull. The overhang truss therefore cannot stand on a roller at A — it needs an anchor there, designed for an UPLIFT of 900 N. Real structures fail exactly here: a nominally "resting" connection that was never checked for the downward pull of an overhang, a wind uplift, or an unbalanced load. The honest reading of $R_A = -900$ N is not "minus 900 N upward" but "900 N downward — design for it".',
    },
    {
      kind: 'para',
      text: 'There is a second lesson hiding in the receipts. The three cut forces of the overhang section depend only on what lies on the kept side of the cut: $R_A$ and the loads between $A$ and the cut. Loads beyond the cut — the 1800 N at D, or any load added at C or D — change $R_C$ and the right-hand members, but they reach the left body only through $R_A$, and $R_A$ is fixed by the whole-truss moment equation. The Exercises return to this point: a load added on the far side of the cut leaves all three cut forces untouched. That is the section method\u2019s version of Saint-Venant\u2019s idea — what a cut "sees" is only what is on its own side — and it is the reason sections are the natural tool for influence studies, the last topic of this lesson.',
    },
    /* -------------------------------------------------------------- */
    /* 7. compound trusses and the valid cut                           */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Compound trusses and the valid cut' },
    {
      kind: 'para',
      text: 'Not every truss is a simple truss — one triangle extended two members at a time. A COMPOUND TRUSS is built from two or more simple trusses joined by extra members or by a shared joint: a roof truss made of two halves bolted at the ridge and tied by a collar, a bridge made of two Pratt halves connected by a span-length panel. The joint count still decides determinacy — adding a joint with two members keeps $m + 3 = 2j$, so a compound truss built that way is determinate — but the method of joints can stall: no starting joint with only two unknowns may exist, because the connecting members sit between the halves where three or four members meet. The remedy is a section through the CONNECTING members. Once the connectors are known, each half is a simple truss with known boundary forces, and joints finish the job. The rule is the same as before — cut through no more than three unknown members — only now the three are the connectors, and the kept body is one whole half.',
    },
    {
      kind: 'figure',
      caption: 'The three rules of a valid cut, with miniatures. Left: a section crossing three members is the daily case — three equations, three unknowns. Centre: a section crossing four members is saved only when three of them meet at one point (the ringed joint) or run parallel, so that a moment or force equation supplies the missing information. Right: every cut member is drawn pulling AWAY from the kept body; a negative result means the member is in compression.',
      svg: mech3BRulesFig({ aria: 'A three-panel rules diagram: rule one, cut at most three members, with a miniature truss and a dashed line crossing three members; rule two, four cut members need a concurrency or a parallelism, with a dashed line crossing four members and a ringed point where three meet; rule three, cut forces are drawn pulling away from the kept body, with a small body and two arrows pointing outward.' }),
    },
    {
      kind: 'derivation',
      title: 'Why three members is the limit — and how four can be rescued',
      statement: 'A kept body carries $n$ cut members with unknown forces $F_1, \\dots, F_n$ along lines $\\ell_1, \\dots, \\ell_n$. Show that the equilibrium equations determine the forces when $n \\le 3$, that they cannot when $n = 4$ in general, and that they can when three of the four lines are concurrent or all four are parallel.',
      steps: [
        { label: 'Count the independent equations', formula: '\\sum F_x = 0, \\quad \\sum F_y = 0, \\quad \\sum M_P = 0 \\qquad (3 \\text{ equations, any } P)', explanation: 'A rigid body in the plane has exactly three independent equilibrium equations; a moment equation about a second point is a combination of these three (Lesson 2.1), so it adds information only if the first three have not been used.' },
        { label: 'Write them as a linear system', formula: '\\sum_i F_i \\cos\\theta_i = L_x, \\quad \\sum_i F_i \\sin\\theta_i = L_y, \\quad \\sum_i F_i \\, d_i(P) = M_P', explanation: 'Each equation is linear in the unknown forces with known coefficients: direction cosines for the force sums, perpendicular distances to $P$ for the moment sum; the right-hand sides come from the known loads and reactions.' },
        { label: 'Case n = 3', formula: '\\det \\begin{pmatrix} \\cos\\theta_1 & \\cos\\theta_2 & \\cos\\theta_3 \\\\ \\sin\\theta_1 & \\sin\\theta_2 & \\sin\\theta_3 \\\\ d_1 & d_2 & d_3 \\end{pmatrix} \\ne 0 \\;\\Rightarrow\\; \\text{unique solution}', explanation: 'For three non-concurrent, non-parallel cut members the determinant is nonzero and the three equations give a unique solution — the moment-centre trick is just a convenient way of solving this system.' },
        { label: 'Case n = 4', formula: '3 \\text{ equations} < 4 \\text{ unknowns} \\;\\Rightarrow\\; \\text{rank} \\le 3: \\text{a one-parameter family of solutions}', explanation: 'No choice of moment centre changes the count; the kept body alone cannot distinguish the members. Either redraw the cut through three members, or find a geometric condition that hands over an extra equation.' },
        { label: 'Rescue by concurrency', formula: '\\ell_1, \\ell_2, \\ell_3 \\ni P: \\; \\sum M_P = F_4 d_4 \\;\\Rightarrow\\; F_4 \\text{ known}; \\; \\ell_1 \\| \\ell_2 \\| \\ell_3 \\| \\ell_4: \\; \\sum F_{\\perp} = L_\\perp', explanation: 'If three cut members pass through one point, moments about it give the fourth directly — but only the fourth; the other three still need more information. If all four are parallel, the force sum perpendicular to them involves none of them and is a check, while a moment equation about a point on one line leaves three unknowns — again a partial rescue.' },
      ],
      result: 'Thus a section is determinate when it cuts at most three unknown members; a four-member cut is indeterminate for the kept body unless three cut members are concurrent (moments about their meeting point give the fourth alone) or all four are parallel — and even then the rescue is partial, delivering one member, not the whole set.',
    },
    {
      kind: 'para',
      text: 'The bridge shows the failure and the partial rescue concretely. Draw a section that sweeps through the second panel as well as the first — crossing EF, BF, FC and the far bottom chord CD, and keeping the body A, B, C, E. Four unknowns. Three of them — EF, BF and FC — pass through the joint F, so $\\sum M_F$ is still a clean equation: $-6 \\times 800 + 3 \\times 600 + 0 + 4 F_{CD} = 0$, giving $F_{CD} = +750$ N. That is the rescue at work. But the other three equations are now short: $\\sum M_B$ reads $-4 F_{EF} + 3 F_{FC} = 6000$, $\\sum F_x$ reads $F_{EF} + \\tfrac{3}{5} F_{BF} + 750 = 0$ and $\\sum F_y$ reads $\\tfrac{4}{5} F_{BF} + F_{FC} = 1000$ — and the first is exactly the combination $\\sum M_F - 4\\sum F_x + 3\\sum F_y$ of the other three — the $F_{CD}$ and $F_{BF}$ terms cancel and the right-hand side is $3000 - 0 + 3000 = 6000$, the identity $6000 = 6000$. Three independent equations for four unknowns; a one-parameter family of "solutions" satisfies them all, and only the joints can decide which one is real.',
    },
    {
      kind: 'example',
      title: 'A section of the Pratt bridge crosses EF, BF, FC and CD, keeping the body A, B, C, E. Show that ΣM_F still determines CD, and that the remaining equations are dependent — so the cut is indeterminate.',
      steps: [
        'Sol. The kept body carries $R_A = 800$ N, the loads 600 N at B and 1200 N at C, and four unknown cut forces $F_{EF}$, $F_{BF}$, $F_{FC}$, $F_{CD}$.',
        'EF, BF and FC all pass through F, so $\\sum M_F = 0$ contains only CD: $-6 \\times 800 + 3 \\times 600 + 0 \\times 1200 + 4 F_{CD} = 0$, hence $F_{CD} = 3000/4 = +750$ N — the rescue.',
        'Now, write the other three equations: $\\sum M_B$: $-2400 - 3600 - 4 F_{EF} + 3 F_{FC} = 0$, i.e. $-4 F_{EF} + 3 F_{FC} = 6000$; $\\sum F_x$: $F_{EF} + \\tfrac{3}{5} F_{BF} + F_{CD} = 0$; $\\sum F_y$: $800 - 600 - 1200 + \\tfrac{4}{5} F_{BF} + F_{FC} = 0$.',
        'Eliminate $F_{BF}$ between the force sums: $F_{EF} = -750 - \\tfrac{3}{5} F_{BF}$ and $F_{FC} = 1000 - \\tfrac{4}{5} F_{BF}$; substitute into the moment equation: $3000 + \\tfrac{12}{5} F_{BF} + 3000 - \\tfrac{12}{5} F_{BF} = 6000$ — an identity, $6000 = 6000$.',
        'So, the three equations in $F_{EF}$, $F_{BF}$, $F_{FC}$ have rank 2: any value of $F_{BF}$ yields a "solution", and only the joint census ($F_{BF} = -250$ N, $F_{EF} = -600$ N, $F_{FC} = +1200$ N) selects the true one.',
        'Hence the four-member cut determines CD alone; the concurrency rescued one member, not the section. Redraw through three members, or use the joints.',
      ],
      answer: '$F_{CD} = +750$ N from $\\sum M_F$; the remaining equations collapse to the identity $6000 = 6000$ (rank 3 for 4 unknowns) — indeterminate without the joints',
      figures: [
        {
          caption: 'The four-member cut: the dashed section sweeps through EF, BF, FC and CD, keeping the body A, B, C, E. EF, BF and FC all pass through the ringed joint F, so moments about F give CD alone; the remaining equations are dependent.',
          svg: mech3BFourCut({ aria: 'The Pratt truss with a curved dashed section crossing four members EF, BF, FC and CD and keeping the tinted body A, B, C, E; a ringed marker at joint F where three of the cut members meet; the caption notes that the remaining equations are rank 2.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'The left end of the bridge shows a second kind of degeneracy, quieter and more instructive. Cut through the end panel — $AE$, $EB$, $BF$ and $BC$ — and keep the body A, B: four unknowns again. Moments about B kill $EB$, $BF$ and $BC$ (all three pass through it) and leave $AE$ alone: $-\\tfrac{12}{5} F_{AE} = 2400$, so $F_{AE} = -1000$ N. Moments about E kill $AE$ and $EB$ and leave $\\tfrac{12}{5} F_{BF} + 4 F_{BC} = 2400$; the horizontal sum, once $F_{AE}$ is known, says $\\tfrac{3}{5} F_{BF} + F_{BC} = 600$ — which is the moment equation divided by 4. The identity $2400 = 2400$ is the dependency made visible: rank 3 for four unknowns, one member rescued, the rest handed back to the joints. And notice what the rescued equation was: moments about B on the body A, B is precisely the joint-A equation. A section through the end of a panel is a joint in disguise — the degeneracy is not a failure of the method but the method collapsing gracefully into its sibling.',
    },
    /* -------------------------------------------------------------- */
    /* 8. influence coefficients — the design reading                  */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Influence coefficients: the design reading' },
    {
      kind: 'para',
      text: 'The section through EF produces one number for one set of loads. A designer wants more: how does the top chord respond to a load placed ANYWHERE on the bridge, and where is the worst place? The answer falls out of the section by linearity. Solve the same cut for a UNIT load at one joint, with every other load absent; the resulting force in EF is the INFLUENCE COEFFICIENT of EF for that joint — the force per newton of load placed there. Because the truss is linear, the force under any combination of loads is the sum of each load times its coefficient, and the design question becomes a table lookup. The coefficient is computed exactly like the witness: unit reactions from the whole-truss moment equation, then the same $\\sum M_B$ on the same kept body.',
    },
    {
      kind: 'example',
      title: 'Find the influence coefficients of member EF of the Pratt bridge for unit downward loads at B, at C and at E; then reconstruct F_EF for the witness loads 600 N at B and 1200 N at C.',
      steps: [
        'Sol. Unit load at B: the whole-truss moment equation gives $R_A = 2/3$ and $R_D = 1/3$; on the left body $\\sum M_B = 0$ reads $-3 \\times \\tfrac{2}{3} - 4 F_{EF} = 0$, so the coefficient is $F_{EF}/P_B = -\\tfrac{2}{4} = -0.5$.',
        'Unit load at C: $R_A = 1/3$, and the load is on the far side of the cut; $\\sum M_B = 0$ reads $-3 \\times \\tfrac{1}{3} - 4 F_{EF} = 0$, so the coefficient is $-\\tfrac{1}{4} = -0.25$.',
        'Unit load at E: E sits directly above B, so its moment about A is $1 \\times 3$ — the same as a load at B — and $R_A = 2/3$ again; its arm about B is zero, so $\\sum M_B = 0$ reads $-3 \\times \\tfrac{2}{3} - 4 F_{EF} = 0$ and the coefficient is $-0.5$, identical to B.',
        'Now, reconstruct the witness by linearity: $F_{EF} = 600 \\times (-0.5) + 1200 \\times (-0.25) = -300 - 300 = -600$ N — exactly the section\u2019s answer.',
        'Check with a third load: adding 600 N at E contributes $600 \\times (-0.5) = -300$ N, so the top chord would carry $-900$ N — the Exercises confirm this by solving the loaded truss outright.',
        'Hence the coefficient table for EF is $-0.5$ at B, $-0.25$ at C, $-0.5$ at E per newton, and the witness reconstruction returns $-600$ N.',
      ],
      answer: 'coefficients $-0.5$ (B), $-0.25$ (C), $-0.5$ (E) per newton; reconstruction $600(-0.5) + 1200(-0.25) = -600$ N = the witness',
      figures: [
        {
          caption: 'The influence coefficients of member EF for a unit downward load: −0.5 per newton at B, −0.25 at C and −0.5 at E (E lies directly above B, so it behaves like a load at B). The member force under any loads is the sum of load times coefficient.',
          svg: mech3BInfluence({ aria: 'A bar diagram of the influence coefficients of member EF: stems of length proportional to the coefficients minus 0.5 for a load at B, minus 0.25 for a load at C and minus 0.5 for a load at E, with a note that the force is linear in the loads.' }),
        },
      ],
    },
    {
      kind: 'para',
      text: 'Two readings of the table deserve emphasis. First, the coefficients are negative everywhere: a downward load at any of the three joints puts the top chord in compression, and the worst single position is the joint directly under the member\u2019s own panel — B or its twin E — with $-0.5$ per newton, twice the effect of the far joint C. Second, the table is a DESIGN tool, not just a summary: if the top chord is rated at 1200 N, the limit on equal loads $P$ at B and C follows from $|F_{EF}| = 0.75P \\le 1200$, so $P_{\\max} = 1600$ N — one line of algebra, no new truss analysis. The coefficient for E also carries a caution about geometry: it equals B\u2019s coefficient only because E is directly above B. On the overhang truss, where the reactions differ ($R_A = 1/2$ for a unit load at E), the same joint gives $-3 \\times \\tfrac{1}{2} / 4 = -0.375$ — coefficients belong to a truss AND its supports, never to a joint name alone.',
    },
    {
      kind: 'formula',
      name: 'The three section equations (left body of a parallel-chord cut)',
      latex: '\\sum M_B = -3R_A - 4F_{EF} = 0, \\quad \\sum M_F = -6R_A + 3P_B + 4F_{BC} = 0, \\quad \\sum F_y = R_A - P_B + \\tfrac{4}{5}F_{BF} = 0',
      note: 'Moment centres at the two joints of the cut panel; each chord force is the outer moment divided by the panel height 4 m, and the diagonal comes from the vertical sum.',
    },
    {
      kind: 'formula',
      name: 'The moment-centre rule',
      latex: 'F_3 = -\\,\\frac{\\sum M_P(\\text{loads and reactions on the kept body})}{\\pm d_3}, \\qquad P = \\ell_1 \\cap \\ell_2',
      note: 'Take moments where two cut members meet: both vanish, and the third cut force is the outer moment divided by its arm (sign by the tension-positive convention).',
    },
    {
      kind: 'formula',
      name: 'The three-member rule',
      latex: 'n_{\\text{cut}} \\le 3 \\;\\Rightarrow\\; \\text{determinate}; \\qquad n_{\\text{cut}} = 4 \\;\\Rightarrow\\; \\text{indeterminate unless three are concurrent or all parallel}',
      note: 'Three independent equilibrium equations exist for a rigid body in the plane; a fourth cut member needs a geometric rescue, and the rescue delivers only one member.',
    },
    {
      kind: 'formula',
      name: 'The influence coefficient',
      latex: 'F_{EF} = \\sum_k c_k \\, P_k, \\qquad c_B = -\\tfrac{1}{2}, \\; c_C = -\\tfrac{1}{4}, \\; c_E = -\\tfrac{1}{2} \\;\\; (\\text{N per N})',
      note: 'Each coefficient is the member force under a unit load at that joint, found by the same section with the unit reactions; the member force is linear in the loads.',
    },
    /* -------------------------------------------------------------- */
    /* 9. the witness census                                          */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'The witness census' },
    {
      kind: 'para',
      text: 'Every number this lesson has printed, in one place, so that the receipts can be audited at a glance. The Pratt bridge section: reactions 800 N and 1000 N; EF −600 N, BC +750 N, BF −250 N; receipts $-600 + 750 - 150 = 0$, $600 + 150 - 750 = 0$, $1000 - 1200 + 200 = 0$. The overhang section: reactions −900 N and 2700 N; EF +675 N, BC −1350 N, BF +1125 N; receipts $2700 - 4 \\times 675 = 0$, $4 \\times (-1350) + 5400 = 0$, $-900 + 0.8 \\times 1125 = 0$, $675 - 1350 + 675 = 0$. The four-member cut: CD = +750 N rescued by the concurrency at F, the remaining equations rank 2 with the identity $6000 = 6000$; the end-panel cut: AE = −1000 N rescued by moments about B, identity $2400 = 2400$. The influence coefficients: −0.5, −0.25, −0.5 per newton, reconstructing −600 N and rating the chord at $P_{\\max} = 1600$ N.',
    },
    {
      kind: 'list',
      marker: 'roman',
      items: [
        'The Pratt section (EF, BF, BC; left body): $R_D = 1000$ N, $R_A = 800$ N; $F_{EF} = -600$ N, $F_{BC} = +750$ N, $F_{BF} = -250$ N — the joint census agrees member for member.',
        'The overhang section (same cut): $R_C = 2700$ N, $R_A = -900$ N (hold-down); $F_{EF} = +675$ N, $F_{BC} = -1350$ N, $F_{BF} = +1125$ N — every chord has changed sign.',
        'The four-member cuts: rank 3 for 4 unknowns; the concurrency at F rescues CD = +750 N (identity $6000 = 6000$); the end-panel cut rescues AE = −1000 N (identity $2400 = 2400$).',
        'The influence coefficients of EF: $-0.5$ at B, $-0.25$ at C, $-0.5$ at E per newton; reconstruction $-600$ N; with the chord rated 1200 N, equal loads $P_{\\max} = 1600$ N.',
      ],
    },
    /* -------------------------------------------------------------- */
    /* 10. exam corner                                                */
    /* -------------------------------------------------------------- */
    { kind: 'heading', text: 'Exam corner: how section problems are graded' },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner',
      text: 'Section problems are marked in four places, and each is a habit rather than a talent. (1) THE REACTIONS: compute them from the whole truss before any cut, by $\\sum M$ about one support — a section built on wrong reactions fails every later line. (2) THE MOMENT CENTRE: write it down in words ("about B, where BF and BC meet") before writing the equation; examiners award the method mark for the choice, not only the number. (3) THE SIGN CONVENTION: draw every cut member in tension pulling away from the kept body, and state the final sense in words — "600 N compression" — never leave a bare minus sign. (4) THE RIGHT BODY: when time allows, check one equation on the piece you threw away; it costs ten seconds and catches the commonest slip, a mis-signed diagonal component. Two further cautions from the lesson: a section through four members is acceptable only if you SAY which three are concurrent (or that all four are parallel) and show the extra equation; and a negative reaction is read as a hold-down — say what the support must be designed for, since that sentence is often the mark that separates a complete answer from a numerical one.',
    },
    {
      kind: 'para',
      text: 'Exam-style questions on this topic come in three shapes. The first asks for one or two specific members — the top chord of the middle panel, the diagonal next to a support — and rewards the candidate who cuts directly rather than solving six joints. The second asks for "the forces in the members of the panel to the left of X" — a section through three members, then perhaps a second section one panel over. The third is conceptual: explain why a section should not cut more than three members, or why a particular four-member cut is still solvable, or what a negative reaction means for the support. For all three, the structure of the answer is the same and should be visible on the page: reactions, cut, kept body with tension-away arrows, the moment centre named, three equations, three forces with their senses, a receipt.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Sections, joints, and the whole chapter',
      text: 'Chapter 3 so far has two tools and one habit. Joints: two equations per joint, start where two unknowns meet, sweep the truss. Sections: three equations per cut, cut where the wanted member lives, choose the moment centre to kill two unknowns. The habit: audit — joints against sections, the kept body against the discarded one, every receipt to zero. The next lesson carries the same equilibrium onto frames and machines, where members are no longer two-force members and the free-body diagram of a PART of a structure becomes the daily tool. The section cut of this lesson is the first rehearsal of that idea: isolate a piece, keep it rigid, and let three equations speak.',
    },
    /* -------------------------------------------------------------- */
    /* 11. quiz                                                       */
    /* -------------------------------------------------------------- */
    {
      kind: 'quiz',
      title: 'Self-check quiz',
      items: [
        {
          q: 'A section cuts three members whose forces are unknown. How many independent equations does the kept body supply for them?',
          options: [
            'Three — two force sums and one moment sum, one per unknown',
            'Two — the moment sum is not independent of the force sums',
            'Four — one moment sum at each of the two joints of the panel, plus the two force sums',
            'It depends on the loads on the kept body',
          ],
          answer: 0,
          explain: 'A rigid body in the plane has exactly three independent equilibrium equations — $\\sum F_x$, $\\sum F_y$ and one moment sum — so three unknown cut forces are determined: option (a). Option (b) is wrong because the moment equation is independent of the force sums. Option (c) double-counts: a second moment centre gives a combination of the first three, not a fourth equation — that is why a four-member cut fails. Option (d) confuses the number of equations with the values that enter them; the count is fixed by the body, not by the loads.',
        },
        {
          q: 'In the Pratt section through EF, BF and BC (left body kept), taking moments about joint B removes which forces from the equation?',
          options: [
            'EF and BF',
            'BF and BC — both pass through B',
            'EF and BC',
            'None — all three keep their arms about B',
          ],
          answer: 1,
          explain: 'BF and BC both pass through the joint B, so their perpendicular distances to B are zero and both vanish from $\\sum M_B$; only EF, 4 m above B, survives — option (b). Option (a) is the other moment centre: EF and BF pass through F, so they vanish from $\\sum M_F$. Option (c) names the two chords, which are the two members that do NOT share a joint in this panel. Option (d) would be true only for a point lying on none of the three lines of action.',
        },
        {
          q: 'The overhang truss\u2019s pin reaction comes out as R_A = −900 N. What does the negative sign mean?',
          options: [
            'The truss is unstable and the equations are inconsistent',
            'The arithmetic is wrong — a support reaction cannot be negative',
            'The roller at C carries no load',
            'The pin must pull DOWN on the truss with 900 N — it must be designed for uplift',
          ],
          answer: 3,
          explain: 'The reaction was assumed upward; a negative result means it acts downward — the pin holds the truss down with 900 N, and the support must be an anchor designed for that uplift: option (d). Option (a) is wrong: the truss is determinate and every equation is consistent. Option (b) is the beginner\u2019s reading — negative reactions are common whenever loads lie beyond a support. Option (c) contradicts the solution: the roller carries 2700 N, more than the applied load.',
        },
        {
          q: 'A section cuts four members with unknown forces. When can the kept body still determine them, or some of them?',
          options: [
            'Never — four unknowns always exceed three equations, nothing can be done',
            'Always — a second moment centre supplies a fourth independent equation',
            'When three of the cut members are concurrent — they meet at one point, so moments there give the fourth — or all four are parallel: a partial rescue',
            'Only when all the loads on the kept body are vertical',
          ],
          answer: 2,
          explain: 'A rigid body has only three independent equations, so four unknowns are indeterminate in general — but if three cut members are concurrent, moments about their meeting point contain the fourth alone, and if all four are parallel a perpendicular force sum or a well-chosen moment equation helps: option (c). The rescue is partial: it delivers one member, not the section. Option (a) forgets the geometric escapes; option (b) is false because a second moment centre is a combination of the first three equations; option (d) is irrelevant to the counting.',
        },
        {
          q: 'The influence coefficients of EF in the Pratt bridge are −0.5 per newton at B and −0.25 at C. With 600 N at B and 1200 N at C, F_EF is —',
          options: [
            '−600 N — 600(−0.5) + 1200(−0.25)',
            '−750 N — the loads added and multiplied by −0.5',
            '−300 N — only the load at B matters',
            '+600 N — compression is reported positive',
          ],
          answer: 0,
          explain: 'By linearity the member force is the sum of each load times its coefficient: $600 \\times (-0.5) + 1200 \\times (-0.25) = -300 - 300 = -600$ N, matching the section: option (a). Option (b) applies one coefficient to the total load, ignoring that C\u2019s coefficient is half of B\u2019s. Option (c) drops the C load, which contributes an equal −300 N. Option (d) reverses the sign convention of the whole chapter — tension is positive, so the top chord in compression is negative.',
        },
      ],
    },
    /* -------------------------------------------------------------- */
    /* 12. exercises — the pinned register Ex1..Ex15, L1..L6           */
    /* -------------------------------------------------------------- */
    {
      kind: 'exercises',
      title: 'Exercises — trusses and the method of sections',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'The Pratt bridge of the lesson (pin at A, roller at D, 600 N at B and 1200 N at C) has its loads doubled: 1200 N at B and 2400 N at C. Find the reactions, then the forces in EF, BF and BC by the section through the first interior panel, keeping the left body. Compare every result with the lesson’s witness.',
              solution: [
                'Sol. Reactions from the whole truss: $\\sum M_A = 0$ gives $9 R_D = 1200 \\times 3 + 2400 \\times 6 = 3600 + 14400 = 18000$, so $R_D = 2000$ N upward; then $\\sum F_y = 0$ gives $R_A = 3600 - 2000 = 1600$ N upward and $\\sum F_x = 0$ gives $R_{Ax} = 0$.',
                'Cut through EF, BF and BC and keep the left body A, B, E: on it act $R_A = 1600$ N up at A, the 1200 N load at B, and the three cut forces drawn in tension — $F_{EF}$ along the top chord, $F_{BC}$ along the floor, $F_{BF}$ along the diagonal with direction cosines $(3/5, 4/5)$.',
                'Take moments about B, where BF and BC both pass: only EF survives, 4 m above B — $\\sum M_B = 0$: $-3 \\times 1600 - 4 F_{EF} = 0$, so $F_{EF} = -4800/4 = -1200$ N — compression.',
                'Take moments about F, where EF and BF both pass: only BC survives, 4 m below F — $\\sum M_F = 0$: $-6 \\times 1600 + 3 \\times 1200 + 4 F_{BC} = 0$, so $-9600 + 3600 + 4 F_{BC} = 0$ and $F_{BC} = +1500$ N — tension.',
                'Now the vertical sum catches the diagonal: $\\sum F_y = 0$ on the left body gives $1600 - 1200 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = -400 \\times 5/4 = -500$ N — compression.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1200 + 1500 + (-500)(3/5) = -1200 + 1500 - 300 = 0$; on the right body $\\sum F_x$ gives $1200 + 300 - 1500 = 0$ and $\\sum F_y$ gives $2000 - 2400 + 400 = 0$.',
                'Hence every force is exactly twice the witness — reactions 1600 and 2000 N against 800 and 1000, cut forces $-1200$, $+1500$, $-500$ N against $-600$, $+750$, $-250$: equilibrium is linear in the loads, and a proportional load set gives a proportional answer.',
              ],
              answer: '$R_A = 1600$ N, $R_D = 2000$ N; $F_{EF} = -1200$ N (C), $F_{BC} = +1500$ N (T), $F_{BF} = -500$ N (C) — every value twice the witness',
              figures: [
                {
                  caption: 'The left body A, B, E of the doubled-load bridge: the reaction 1600 N and the 1200 N load act on it, and the three cut members pull away with 1200 N compression in EF, 1500 N tension in BC and 500 N compression in BF — every arrow twice the lesson’s witness.',
                  svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the Pratt truss with doubled loads: an upward reaction of 1600 newtons at A, a downward load of 1200 newtons at B, and three cut forces pulling away from the body — EF with 1200 newtons compression, BC with 1500 newtons tension, BF with 500 newtons compression.', rA: 'R_A = 1600 N', loadLabel: '1200 N', ef: 'EF force → 1200 C', bc: 'BC force → 1500 T', bf: 'BF force → 500 C', note: 'kept body A, B, E with the doubled loads; every force is twice the witness' }),
                },
              ],
            },
            {
              q: 'The overhang truss of the lesson (pin at A, roller at C, 1800 N at the overhanging joint D) has its load reduced to 1200 N at D. Find the reactions, then the forces in EF, BF and BC by the section through the first interior panel, keeping the left body, and verify the receipts.',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $6 R_C = 1200 \\times 9 = 10800$, so $R_C = 1800$ N upward; $\\sum F_y = 0$ gives $R_A = 1200 - 1800 = -600$ N — the pin again pulls DOWN, the hold-down reaction.',
                'Cut through EF, BF and BC and keep the left body A, B, E. No load lies on it; the only known is $R_A = -600$ N (downward) at A, and the three cut forces are drawn in tension.',
                'Take moments about B: BF and BC pass through it, so only EF survives — $\\sum M_B = 0$: $-3 \\times (-600) - 4 F_{EF} = 0$, that is $1800 - 4 F_{EF} = 0$, so $F_{EF} = +450$ N — the top chord is in tension.',
                'Take moments about F: EF and BF pass through it, so only BC survives — $\\sum M_F = 0$: $-6 \\times (-600) + 4 F_{BC} = 0$, that is $3600 + 4 F_{BC} = 0$, so $F_{BC} = -900$ N — the bottom chord is in compression.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $-600 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = 600 \\times 5/4 = +750$ N — the diagonal is in tension.',
                'Check the receipts: $\\sum F_x$ on the left body gives $450 - 900 + 750 \\times 3/5 = 450 - 900 + 450 = 0$; on the right body $\\sum F_y$ gives $1800 - 1200 - 600 = 0$ and $\\sum F_x$ gives $-450 + 900 - 450 = 0$.',
                'Hence $F_{EF} = +450$ N (T), $F_{BC} = -900$ N (C), $F_{BF} = +750$ N (T) — two thirds of the lesson’s overhang values, under a pin that pulls down with 600 N.',
              ],
              answer: '$R_C = 1800$ N, $R_A = -600$ N (hold-down); $F_{EF} = +450$ N (T), $F_{BC} = -900$ N (C), $F_{BF} = +750$ N (T)',
              figures: [
                {
                  caption: 'The overhang section with 1200 N at D: the kept left body A, B, E carries only the pin’s downward pull of 600 N, and the three cut members pull away with 450 N tension in EF, 900 N compression in BC and 750 N tension in BF.',
                  svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the overhang truss with 1200 newtons at D: the pin reaction at A points downward with 600 newtons, the hold-down; three cut forces pull away from the body — EF with 450 newtons tension, BC with 900 newtons compression, BF with 750 newtons tension.', rA: 'R_A = −600 N (pulls down)', rAdown: true, ef: 'EF force → 450 T', bc: 'BC force → 900 C', bf: 'BF force → 750 T', note: 'overhang left body with 1200 N at D; the pin pulls down; cut forces 450 T, 900 C, 750 T' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'The overhang truss (pin at A, roller at C) carries 2400 N at the overhanging joint D. Find the reactions and the forces in EF, BF and BC by the usual section, keeping the left body; then check the right body in both directions.',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $6 R_C = 2400 \\times 9 = 21600$, so $R_C = 3600$ N upward — one and a half times the load; $\\sum F_y = 0$ gives $R_A = 2400 - 3600 = -1200$ N: the pin pulls down with 1200 N.',
                'Cut through EF, BF and BC and keep the left body A, B, E. It carries only $R_A = -1200$ N (downward) and the three cut forces in tension.',
                'Take moments about B, which BF and BC pass through: $\\sum M_B = 0$ reads $-3 \\times (-1200) - 4 F_{EF} = 0$, so $3600 = 4 F_{EF}$ and $F_{EF} = +900$ N — tension.',
                'Take moments about F, which EF and BF pass through: $\\sum M_F = 0$ reads $-6 \\times (-1200) + 4 F_{BC} = 0$, so $7200 + 4 F_{BC} = 0$ and $F_{BC} = -1800$ N — compression.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $-1200 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = 1200 \\times 5/4 = +1500$ N — tension.',
                'Check the receipts: on the left body $\\sum F_x$ gives $900 - 1800 + 1500 \\times 3/5 = 900 - 1800 + 900 = 0$; on the right body $\\sum F_y$ gives $3600 - 2400 - 1200 = 0$ and $\\sum F_x$ gives $-900 + 1800 - 900 = 0$.',
                'Hence $F_{EF} = +900$ N (T), $F_{BC} = -1800$ N (C), $F_{BF} = +1500$ N (T) — four thirds of the lesson’s 675, 1350 and 1125 N, as linearity demands for a load scaled by 4/3.',
              ],
              answer: '$R_C = 3600$ N, $R_A = -1200$ N (hold-down); $F_{EF} = +900$ N (T), $F_{BC} = -1800$ N (C), $F_{BF} = +1500$ N (T)',
              figures: [
                {
                  caption: 'The overhang section with 2400 N at D: the kept left body with the pin pulling down with 1200 N, and the cut members 900 N tension in EF, 1800 N compression in BC, 1500 N tension in BF.',
                  svg: mech3BLeftBody({ aria: 'A free-body diagram of the left part A, B, E of the overhang truss with 2400 newtons at D: the pin reaction at A points downward with 1200 newtons; three cut forces pull away from the body — EF with 900 newtons tension, BC with 1800 newtons compression, BF with 1500 newtons tension.', rA: 'R_A = −1200 N (pulls down)', rAdown: true, ef: 'EF force → 900 T', bc: 'BC force → 1800 C', bf: 'BF force → 1500 T', note: 'overhang left body with 2400 N at D; the pin pulls down with 1200 N; cut forces 900 T, 1800 C, 1500 T' }),
                },
              ],
            },
            {
              q: 'For the overhang truss (pin at A, roller at C, 1800 N at D) a section is drawn just to the left of the overhanging joint, keeping only the body D. It crosses FD and CD — two members. Find both forces from the kept body alone, and say what this section really is.',
              solution: [
                'Sol. The kept body is the single joint D with its 1800 N load; the cut forces are FD, pulling along the diagonal toward F with direction cosines $(-3/5, 4/5)$, and CD, pulling along the floor toward C with direction $(-1, 0)$.',
                'Take the vertical sum: $\\sum F_y = 0$ gives $F_{FD} \\cdot 4/5 - 1800 = 0$, so $F_{FD} = 1800 \\times 5/4 = +2250$ N — tension.',
                'Then the horizontal sum: $\\sum F_x = 0$ gives $-F_{FD} \\cdot 3/5 - F_{CD} = 0$, so $F_{CD} = -2250 \\times 3/5 = -1350$ N — compression.',
                'Check against the lesson’s census: FD 2250 T and CD 1350 C — the right-body values of the overhang, reached without touching a single other member.',
                'Notice the count: two cut members, two unknowns, and the moment equation about D is the trivial identity $0 = 0$ — the kept body is a point, so the section has collapsed into the method of joints: a section through the tip of an overhang is a joint in disguise.',
              ],
              answer: '$F_{FD} = +2250$ N (T), $F_{CD} = -1350$ N (C) — two cut members on a one-joint body: the section is joint D',
            },
            {
              q: 'A section is drawn across the left end of the Pratt bridge (600 N at B, 1200 N at C, reactions 800 N at A and 1000 N at D) so that the kept body is the single joint A; the cut crosses AE and AB, while EB lies entirely on the discarded side. Find the two cut forces by the section equations, then explain why the wider section that keeps A and B — crossing AE, EB, BF and BC — cannot deliver more than AE.',
              solution: [
                'Sol. The kept body is joint A: the reaction 800 N up at A, and the cut forces AE pulling toward E with direction $(3/5, 4/5)$ and AB pulling toward B with direction $(1, 0)$.',
                'Take the vertical sum: $\\sum F_y = 0$ gives $F_{AE} \\cdot 4/5 + 800 = 0$, so $F_{AE} = -800 \\times 5/4 = -1000$ N — compression.',
                'Then the horizontal sum: $\\sum F_x = 0$ gives $F_{AB} + F_{AE} \\cdot 3/5 = 0$, so $F_{AB} = -(-1000)(3/5) = +600$ N — tension.',
                'Now widen the section to keep A and B, cutting AE, EB, BF and BC — four unknowns. Take moments about B, which EB, BF and BC pass through: $-3 \\times 800 - F_{AE} \\cdot 12/5 = 0$, so $F_{AE} = -2400 \\times 5/12 = -1000$ N — the same value, rescued by the concurrency.',
                'Take moments about E, which AE and EB pass through: $-3 \\times 800 + F_{BF} \\cdot 12/5 + 4 F_{BC} = 0$, that is $F_{BF} \\cdot 12/5 + 4 F_{BC} = 2400$; the horizontal sum says $F_{BF} \\cdot 3/5 + F_{BC} = 600$ — the moment equation divided by 4. The identity $2400 = 2400$ is the dependency made visible.',
                'Hence the four-member cut is rank 3 for 4 unknowns: it rescues AE alone and hands BF and BC back to the joints — while the one-joint section, with two cut members and two force sums, is simply joint A. A section through the end of a panel is a joint; $F_{AE} = -1000$ N (C), $F_{AB} = +600$ N (T).',
              ],
              answer: '$F_{AE} = -1000$ N (C), $F_{AB} = +600$ N (T); the four-member cut rescues AE alone — its remaining equations collapse to $2400 = 2400$',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'The Pratt bridge (pin at A, roller at D) carries 1800 N at B and 900 N at C — the witness loads swapped and rescaled. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Watch the sign of the diagonal.',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $9 R_D = 1800 \\times 3 + 900 \\times 6 = 5400 + 5400 = 10800$, so $R_D = 1200$ N upward; $\\sum F_y = 0$ gives $R_A = 2700 - 1200 = 1500$ N upward — the reactions are no longer equal, because the heavier load sits nearer A.',
                'Cut through EF, BF and BC and keep the left body A, B, E: $R_A = 1500$ N up at A, the 1800 N load at B, and the three cut forces in tension.',
                'Take moments about B: only EF survives, 4 m above B — $\\sum M_B = 0$: $-3 \\times 1500 - 4 F_{EF} = 0$, so $F_{EF} = -4500/4 = -1125$ N — compression.',
                'Take moments about F: only BC survives, 4 m below F — $\\sum M_F = 0$: $-6 \\times 1500 + 3 \\times 1800 + 4 F_{BC} = 0$, so $-9000 + 5400 + 4 F_{BC} = 0$ and $F_{BC} = +900$ N — tension.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $1500 - 1800 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = +300 \\times 5/4 = +375$ N — POSITIVE: the load at B exceeds the reaction, the diagonal must push its share of the load up through the body, and the member is in tension where the witness had compression.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1125 + 900 + 375 \\times 3/5 = -1125 + 900 + 225 = 0$; on the right body $\\sum F_x$ gives $1125 - 225 - 900 = 0$ and $\\sum F_y$ gives $1200 - 900 - 300 = 0$.',
                'Hence $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T) — the sign of the diagonal is decided by whether the reaction at A exceeds the load at B, which is exactly what $\\sum F_y$ on the left body measures.',
              ],
              answer: '$R_A = 1500$ N, $R_D = 1200$ N; $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T) — the diagonal has changed sign',
            },
            {
              q: 'The Pratt bridge (pin at A, roller at D) carries the witness loads 600 N at B and 1200 N at C plus an extra 600 N at the top-chord joint E. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Which equation does the load at E leave untouched, and which does it change?',
              solution: [
                'Sol. Whole truss: the load at E is 3 m from A, the same arm as the load at B, so $\\sum M_A = 0$ gives $9 R_D = 600 \\times 3 + 1200 \\times 6 + 600 \\times 3 = 1800 + 7200 + 1800 = 10800$, $R_D = 1200$ N upward, and $R_A = 2400 - 1200 = 1200$ N upward — the reactions are equal again.',
                'Cut through EF, BF and BC and keep the left body A, B, E: it now carries $R_A = 1200$ N up at A, 600 N down at B, 600 N down at E — the new load is on the KEPT side — and the three cut forces in tension.',
                'Take moments about B: the load at E acts straight down the vertical EB, so its arm about B is zero — $\\sum M_B = 0$ reads $-3 \\times 1200 - 4 F_{EF} = 0$, so $F_{EF} = -3600/4 = -900$ N — compression, 300 N more than the witness.',
                'Take moments about F: the load at E is 3 m to the left of F and turns the body counterclockwise like the load at B — $\\sum M_F = 0$: $-6 \\times 1200 + 3 \\times 600 + 3 \\times 600 + 4 F_{BC} = 0$, so $-7200 + 1800 + 1800 + 4 F_{BC} = 0$ and $F_{BC} = +900$ N — tension.',
                'Now the vertical sum: $\\sum F_y = 0$ gives $1200 - 600 - 600 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = 0$ — a zero by the section: the reaction exactly balances the two loads on the body, and the diagonal has nothing left to carry.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-900 + 900 + 0 = 0$; on the right body $\\sum F_y$ gives $1200 - 1200 + 0 = 0$ and $\\sum F_x$ gives $900 + 0 - 900 = 0$.',
                'Hence $F_{EF} = -900$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = 0$ — the load at E enters $\\sum M_B$ only through the reaction (zero arm about B), enters $\\sum M_F$ with a 3 m arm, and is caught fully by $\\sum F_y$, which is where the diagonal’s zero is decided.',
              ],
              answer: '$R_A = R_D = 1200$ N; $F_{EF} = -900$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = 0$ — the load at E has zero arm about B and is caught by the vertical sum',
            },
            {
              q: 'Solve the Pratt bridge of the lesson joint by joint (pin at A, roller at D, 600 N at B, 1200 N at C) and tabulate all nine member forces with their senses. Then compare the three members the section found — EF, BF, BC — with the census.',
              solution: [
                'Sol. Reactions first: $\\sum M_A = 0$ gives $9 R_D = 600 \\times 3 + 1200 \\times 6 = 9000$, $R_D = 1000$ N up, and $R_A = 1800 - 1000 = 800$ N up with $R_{Ax} = 0$.',
                'Joint A (two unknowns): $\\sum F_y$ gives $F_{AE} \\cdot 4/5 + 800 = 0$, so $F_{AE} = -1000$ N (C); $\\sum F_x$ gives $F_{AB} = -F_{AE} \\cdot 3/5 = +600$ N (T).',
                'Joint E: $\\sum F_y$ gives $F_{EB} = -F_{AE} \\cdot 4/5 = +800$ N (T); $\\sum F_x$ gives $F_{EF} = F_{AE} \\cdot 3/5 = -600$ N (C) — the section’s top chord, reached by a different road.',
                'Joint B (600 N down): $\\sum F_y$ gives $800 + F_{BF} \\cdot 4/5 - 600 = 0$, so $F_{BF} = -250$ N (C); $\\sum F_x$ gives $F_{BC} = 600 + 250 \\times 3/5 = +750$ N (T) — the section’s diagonal and bottom chord.',
                'Joint D (1000 N up): $\\sum F_y$ gives $F_{FD} \\cdot 4/5 + 1000 = 0$, so $F_{FD} = -1250$ N (C); $\\sum F_x$ gives $F_{CD} = -F_{FD} \\cdot 3/5 = +750$ N (T).',
                'Joint C (1200 N down): $\\sum F_y$ gives $F_{FC} = +1200$ N (T); $\\sum F_x$ checks $-750 + 750 = 0$. Joint F closes the census: $\\sum F_x$ gives $600 + 150 - 750 = 0$ and $\\sum F_y$ gives $200 - 1200 + 1000 = 0$.',
                'Hence the census is AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C — and the three section values $-600$, $+750$, $-250$ N agree member for member: two independent routes, one answer.',
              ],
              answer: 'AB 600 T, BC 750 T, CD 750 T, EF 600 C, AE 1000 C, EB 800 T, BF 250 C, FC 1200 T, FD 1250 C — the section’s EF, BF, BC agree exactly',
              figures: [
                {
                  caption: 'The moment-centre diagram of the section whose three values the census must reproduce: moments about the ringed B leave EF alone, moments about the ringed F leave BC alone, and the vertical sum then catches BF. Joint by joint, the census returns the same three integers.',
                  svg: mech3BMoment({ aria: 'The Pratt truss with ringed moment-centre markers at joints B and F: taking moments about B leaves only member EF in the equation and taking moments about F leaves only BC, the two chord forces that the joint-by-joint census must reproduce.' }),
                },
              ],
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Solve the overhang truss joint by joint (pin at A, roller at C, 1800 N at D) and tabulate all nine member forces with their senses. Compare the three members the section found — EF, BF, BC — with the census, and describe how the pattern differs from the Pratt bridge.',
              solution: [
                'Sol. Reactions: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9 = 16200$, $R_C = 2700$ N up, and $R_A = 1800 - 2700 = -900$ N — the pin pulls down with 900 N (the hold-down).',
                'Joint A (the reaction acts downward): $\\sum F_y$ gives $F_{AE} \\cdot 4/5 - 900 = 0$, so $F_{AE} = +1125$ N (T) — the end post is in tension where the Pratt had 1000 N compression; $\\sum F_x$ gives $F_{AB} = -1125 \\times 3/5 = -675$ N (C).',
                'Joint E: $\\sum F_y$ gives $F_{EB} = -F_{AE} \\cdot 4/5 = -900$ N (C); $\\sum F_x$ gives $F_{EF} = F_{AE} \\cdot 3/5 = +675$ N (T) — the section’s top chord, now in tension.',
                'Joint B (no load): $\\sum F_y$ gives $-900 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = +1125$ N (T); $\\sum F_x$ gives $675 + F_{BC} + 1125 \\times 3/5 = 0$, so $F_{BC} = -1350$ N (C) — the section’s diagonal and bottom chord.',
                'Joint D (1800 N down): $\\sum F_y$ gives $F_{FD} \\cdot 4/5 - 1800 = 0$, so $F_{FD} = +2250$ N (T); $\\sum F_x$ gives $F_{CD} = -2250 \\times 3/5 = -1350$ N (C).',
                'Joint C (2700 N up): $\\sum F_y$ gives $F_{FC} + 2700 = 0$, so $F_{FC} = -2700$ N (C) — the roller vertical carries the whole reaction in compression; $\\sum F_x$ checks $1350 - 1350 = 0$. Joint F closes: $\\sum F_x$ gives $-675 - 675 + 1350 = 0$, $\\sum F_y$ gives $-900 + 2700 - 1800 = 0$.',
                'Hence the census is AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T: every chord has changed sign relative to the Pratt, and the three section values $+675$, $-1350$, $+1125$ N agree member for member.',
              ],
              answer: 'AB 675 C, BC 1350 C, CD 1350 C, EF 675 T, AE 1125 T, EB 900 C, BF 1125 T, FC 2700 C, FD 2250 T — the section’s EF, BF, BC agree; every chord has changed sign',
            },
            {
              q: 'The Pratt bridge (600 N at B, 1200 N at C, pin at A, roller at D) is also loaded by a horizontal force of 300 N in the +x direction at B. Find all three reaction components, then the forces in EF, BF and BC by the section keeping the left body, and explain why they do or do not change.',
              solution: [
                'Sol. Whole truss: $\\sum F_x = 0$ gives $R_{Ax} + 300 = 0$, so $R_{Ax} = -300$ N — the roller cannot take horizontal force, so the pin does. $\\sum M_A = 0$: the 300 N acts along the floor line through A, with zero arm — $9 R_D = 600 \\times 3 + 1200 \\times 6 = 9000$, so $R_D = 1000$ N and $R_A = 800$ N upward, unchanged.',
                'Cut through EF, BF and BC and keep the left body A, B, E: it now carries $R_{Ax} = -300$ N and $R_A = 800$ N at A, 600 N down and 300 N in the +x direction at B, and the three cut forces in tension.',
                'Take moments about B: the 300 N load acts AT B (zero arm) and $R_{Ax}$ acts along the line AB (zero arm about B) — $\\sum M_B = 0$ reads $-3 \\times 800 - 4 F_{EF} = 0$, so $F_{EF} = -600$ N — unchanged.',
                'Take moments about F: the horizontal pair now has arms — $R_{Ax}$ is 4 m below F and turns the body with $-4 \\times 300 = -1200$ N·m, the load at B is 4 m below F and turns it with $+4 \\times 300 = +1200$ N·m — they cancel, and $\\sum M_F = 0$ reads $-4800 - 1200 + 1800 + 1200 + 4 F_{BC} = 0$, so $F_{BC} = +750$ N — unchanged.',
                'Now the vertical sum: no horizontal force enters it — $\\sum F_y = 0$ gives $800 - 600 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = -250$ N — unchanged.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-300 + 300 - 600 + 750 - 150 = 0$; on the right body $\\sum F_x$ gives $600 + 150 - 750 = 0$ and $\\sum F_y$ gives $1000 - 1200 + 200 = 0$.',
                'Hence $F_{EF} = -600$ N (C), $F_{BC} = +750$ N (T), $F_{BF} = -250$ N (C) — all three unchanged. A horizontal load applied on the floor line reaches the left body only as itself and as the pin’s horizontal reaction, a pair of equal and opposite forces on one line with zero moment about every point; the vertical sums and the moments about B and F never see it.',
              ],
              answer: '$R_{Ax} = -300$ N, $R_A = 800$ N, $R_D = 1000$ N; $F_{EF} = -600$ N (C), $F_{BC} = +750$ N (T), $F_{BF} = -250$ N (C) — unchanged',
            },
            {
              q: 'The overhang truss (pin at A, roller at C) carries 1800 N at D as in the lesson, and now an additional 900 N straight down at the roller joint C. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Which of the five numbers change, and why?',
              solution: [
                'Sol. Whole truss: $\\sum M_A = 0$ gives $6 R_C = 1800 \\times 9 + 900 \\times 6 = 16200 + 5400 = 21600$, so $R_C = 3600$ N upward; $\\sum F_y = 0$ gives $R_A = 2700 - 3600 = -900$ N — the pin still pulls down with 900 N, exactly as before.',
                'Why $R_A$ is unchanged: the new load at C sits directly above the roller, 6 m from A, and the extra reaction it calls up is $5400/6 = 900$ N — also at C. Load and extra reaction share the same line and cancel in $\\sum F_y$, leaving $R_A$ untouched.',
                'Cut through EF, BF and BC and keep the left body A, B, E. The 900 N at C is on the far side of the cut; the kept body still carries only $R_A = -900$ N (downward) and the three cut forces in tension — its free-body diagram is identical to the lesson’s.',
                'Take moments about B: $-3 \\times (-900) - 4 F_{EF} = 0$, so $2700 = 4 F_{EF}$ and $F_{EF} = +675$ N (T); take moments about F: $-6 \\times (-900) + 4 F_{BC} = 0$, so $5400 + 4 F_{BC} = 0$ and $F_{BC} = -1350$ N (C).',
                'Now the vertical sum: $-900 + F_{BF} \\cdot 4/5 = 0$, so $F_{BF} = +1125$ N (T) — all three cut forces unchanged.',
                'Check the receipts: on the left body $\\sum F_x$ gives $675 - 1350 + 675 = 0$; on the right body $\\sum F_y$ gives $3600 - 1800 - 900 - 900 = 0$ (the last 900 N is the diagonal’s downward component) and $\\sum F_x$ gives $-675 + 1350 - 675 = 0$. The roller vertical still carries $F_{FC} = -(3600 - 900) = -2700$ N (C), so no member force alters at all.',
                'Hence $R_C = 3600$ N, $R_A = -900$ N; $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T). Only $R_C$ changed: a load placed beyond the cut reaches the kept body solely through $R_A$, and a load on the support’s own line does not even do that.',
              ],
              answer: '$R_C = 3600$ N (was 2700 N), $R_A = -900$ N (unchanged); $F_{EF} = +675$ N (T), $F_{BC} = -1350$ N (C), $F_{BF} = +1125$ N (T) — all three cut forces unchanged',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'Compute the influence coefficients of member EF of the Pratt bridge (pin at A, roller at D) for a unit downward load at B, at C and at E, by the section keeping the left body. Reconstruct F_EF for the witness loads (600 N at B, 1200 N at C) and for the witness plus 600 N at E. Why does the joint E carry the same coefficient as B on this truss, and what would it be on the overhang truss?',
              solution: [
                'Sol. Unit load at B: the whole-truss moment equation gives $R_A = 2/3$ and $R_D = 1/3$; on the left body $\\sum M_B = 0$ reads $-3 \\times 2/3 - 4 F_{EF} = 0$, so the coefficient is $F_{EF}/P_B = -2/4 = -0.5$ per newton.',
                'Unit load at C: $R_A = 1/3$, and the load is on the far side of the cut; $\\sum M_B = 0$ reads $-3 \\times 1/3 - 4 F_{EF} = 0$, so the coefficient is $-1/4 = -0.25$ per newton — half of B’s, because a load at C is twice as far from A and so calls up half the reaction at A.',
                'Unit load at E: E is 3 m from A, the same arm as B, so $R_A = 2/3$ again; and E lies directly above B, so the load’s arm about B is zero — $\\sum M_B = 0$ reads $-3 \\times 2/3 - 4 F_{EF} = 0$ and the coefficient is $-0.5$ per newton, identical to B’s.',
                'Now reconstruct by linearity: for 600 N at B and 1200 N at C, $F_{EF} = 600 \\times (-0.5) + 1200 \\times (-0.25) = -300 - 300 = -600$ N — exactly the section’s and the census’s value.',
                'Add 600 N at E: it contributes $600 \\times (-0.5) = -300$ N, so the top chord would carry $-600 - 300 = -900$ N — which is what the full section on the three-load truss gives.',
                'Check each coefficient through the vertical sum as well: for the unit load at B, $\\sum F_y$ on the left body gives $2/3 - 1 + 0.8 F_{BF} = 0$, so $F_{BF} = +5/12$ per newton, and $\\sum F_x$ then gives $F_{BC} = 0.5 - 0.6 \\times 5/12 = 0.25$ per newton — the chord coefficients are the beam moments at B and at F divided by the depth 4 m.',
                'Hence the coefficient table for EF is $-0.5$ at B, $-0.25$ at C, $-0.5$ at E per newton. E matches B only because it sits on B’s vertical; on the overhang truss, where a unit load at E gives $R_A = 1/2$, the same joint has coefficient $-3 \\times 0.5/4 = -0.375$ — a coefficient belongs to a truss and its supports, never to a joint name alone.',
              ],
              answer: 'coefficients $-0.5$ per newton at B, $-0.25$ at C, $-0.5$ at E; reconstruction $600(-0.5) + 1200(-0.25) = -600$ N; with 600 N at E added, $-900$ N; on the overhang the E coefficient would be $-0.375$',
              figures: [
                {
                  caption: 'The influence coefficients of EF for a unit downward load — −0.5 per newton at B, −0.25 at C, −0.5 at E — drawn as stems. The member force under any loads is the sum of load times coefficient, which is how the −600 N witness and the −900 N three-load case are reconstructed without re-solving the truss.',
                  svg: mech3BInfluence({ aria: 'A bar diagram of the influence coefficients of member EF of the Pratt truss: stems proportional to the coefficients minus 0.5 for a unit load at B, minus 0.25 at C and minus 0.5 at E, with the linear formula for the member force under any loads.' }),
                },
              ],
            },
            {
              q: 'The top-chord member EF of the Pratt bridge is rated at 1200 N (either sense). Use the influence coefficients of EF to find the largest equal loads P that may be placed at B and C simultaneously, and verify the rating by solving the truss at that load. Also state the reactions at the limit.',
              solution: [
                'Sol. By linearity, equal loads P at B and C give $F_{EF} = -0.5P - 0.25P = -0.75P$ — a downward load at either joint compresses the top chord, and B’s coefficient is twice C’s.',
                'Set the magnitude equal to the rating: $0.75P = 1200$, so $P = 1200/0.75 = 1600$ N — the limit is 1600 N at each joint, a total load of 3200 N on the bridge.',
                'Check by solving the truss at $P = 1600$ N: $\\sum M_A = 0$ gives $9 R_D = 1600 \\times 3 + 1600 \\times 6 = 14400$, so $R_D = 1600$ N and $R_A = 3200 - 1600 = 1600$ N — equal reactions, as equal loads at equal distances from the supports must give.',
                'Section through EF, BF and BC, left body: $\\sum M_B = 0$ gives $-3 \\times 1600 - 4 F_{EF} = 0$, so $F_{EF} = -4800/4 = -1200$ N — exactly the rating, in compression.',
                'The companions: $\\sum M_F = 0$ gives $-9600 + 4800 + 4 F_{BC} = 0$, so $F_{BC} = +1200$ N (T); $\\sum F_y = 0$ gives $1600 - 1600 + 0.8 F_{BF} = 0$, so $F_{BF} = 0$ — the diagonal is idle at equal loads.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1200 + 1200 + 0 = 0$; on the right body $\\sum F_y$ gives $1600 - 1600 + 0 = 0$.',
                'Hence the largest equal loads are 1600 N at each of B and C, with reactions of 1600 N at each support; the bottom chord BC reaches +1200 N at the same time, so a designer rating the whole panel would size BC as well as EF for this load case — and would check the diagonal under unequal loads, where it is no longer idle.',
              ],
              answer: '$P_{\\max} = 1600$ N at each joint, with $F_{EF} = -0.75P = -1200$ N at the limit; reactions 1600 N at A and at D',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'On the Pratt bridge (600 N at B, 1200 N at C, reactions 800 N and 1000 N) a section sweeps through the second panel as well as the first, crossing EF, BF, FC and CD and keeping the body A, B, C, E. Write all four equilibrium equations of the kept body, show that one of them is a combination of the others, and exhibit two different "solutions" that satisfy the equations. Which single member does the section determine?',
              solution: [
                'Sol. The kept body A, B, C, E carries $R_A = 800$ N, the loads 600 N at B and 1200 N at C, and four unknown cut forces $F_{EF}$, $F_{BF}$, $F_{FC}$, $F_{CD}$ drawn in tension.',
                'Moments about F, where EF, BF and FC all pass: only CD survives, 4 m below F — $\\sum M_F = 0$: $-6 \\times 800 + 3 \\times 600 + 0 + 4 F_{CD} = 0$, so $F_{CD} = 3000/4 = +750$ N (T) — the concurrency at F rescues the bottom chord.',
                'Moments about B, where BF passes and CD runs along the floor line: only EF (4 m above) and FC (3 m to the right) survive — $\\sum M_B = 0$: $-2400 - 3600 - 4 F_{EF} + 3 F_{FC} = 0$, that is $-4 F_{EF} + 3 F_{FC} = 6000$.',
                'The force sums: $\\sum F_x = 0$ gives $F_{EF} + 0.6 F_{BF} + F_{CD} = 0$, that is $F_{EF} + 0.6 F_{BF} = -750$; $\\sum F_y = 0$ gives $800 - 600 - 1200 + 0.8 F_{BF} + F_{FC} = 0$, that is $0.8 F_{BF} + F_{FC} = 1000$.',
                'Now eliminate $F_{BF}$ between the force sums: $F_{EF} = -750 - 0.6 F_{BF}$ and $F_{FC} = 1000 - 0.8 F_{BF}$; substitute into the moment equation: $-4(-750 - 0.6 F_{BF}) + 3(1000 - 0.8 F_{BF}) = 3000 + 2.4 F_{BF} + 3000 - 2.4 F_{BF} = 6000$ — an identity, $6000 = 6000$: the equation $\\sum M_B$ is exactly $\\sum M_F - 4\\sum F_x + 3\\sum F_y$ and adds nothing.',
                'So any value of $F_{BF}$ yields a "solution": $F_{BF} = 0$ gives $F_{EF} = -750$ N, $F_{FC} = +1000$ N; the true census value $F_{BF} = -250$ N gives $F_{EF} = -600$ N, $F_{FC} = +1200$ N. Both sets satisfy all four equations — three independent equations for four unknowns, rank 3, a one-parameter family.',
                'Hence the four-member cut determines CD alone, $F_{CD} = +750$ N (T); EF, BF and FC are indeterminate for this body and must come from a three-member cut or from the joints. The rule stands: a concurrency rescues one member, never the section.',
              ],
              answer: '$F_{CD} = +750$ N (T) from $\\sum M_F$ alone; $\\sum M_B$ is the identity $6000 = 6000$ (it equals $\\sum M_F - 4\\sum F_x + 3\\sum F_y$), so EF, BF, FC form a one-parameter family — three independent equations for four unknowns',
            },
            {
              q: 'The Pratt bridge (pin at A, roller at D) carries 900 N at each of B, C and the top-chord joint E. Find the reactions and the forces in EF, BF and BC by the section keeping the left body. Before solving, predict whether the reactions will be equal, and check the arm of the load at E about A.',
              solution: [
                'Sol. The arm of the load at E about A is the HORIZONTAL distance from A to the line of action of E’s load — 3 m, not the 4 m height of E. So $\\sum M_A = 0$ gives $9 R_D = 900 \\times 3 + 900 \\times 6 + 900 \\times 3 = 2700 + 5400 + 2700 = 10800$, $R_D = 1200$ N upward, and $R_A = 2700 - 1200 = 1500$ N upward: the reactions are NOT equal — the loads at B and E share one 3 m arm, the load at C has a 6 m arm, and the centroid of the three loads lies right of mid-span.',
                'Cut through EF, BF and BC and keep the left body A, B, E: on it act $R_A = 1500$ N up at A, 900 N down at B and 900 N down at E — two thirds of the load is on the kept side — plus the three cut forces in tension.',
                'Take moments about B: the load at E hangs down the vertical EB and has zero arm — $\\sum M_B = 0$: $-3 \\times 1500 - 4 F_{EF} = 0$, so $F_{EF} = -4500/4 = -1125$ N (C).',
                'Take moments about F: the loads at B and at E are both 3 m to the left of F and turn the body counterclockwise — $\\sum M_F = 0$: $-6 \\times 1500 + 3 \\times 900 + 3 \\times 900 + 4 F_{BC} = 0$, so $-9000 + 2700 + 2700 + 4 F_{BC} = 0$ and $F_{BC} = +900$ N (T).',
                'Now the vertical sum: $\\sum F_y = 0$ gives $1500 - 900 - 900 + 0.8 F_{BF} = 0$, so $0.8 F_{BF} = 300$ and $F_{BF} = +375$ N (T) — the diagonal is in tension because the kept side carries 1800 N against a reaction of 1500 N.',
                'Check the receipts: $\\sum F_x$ on the left body gives $-1125 + 900 + 375 \\times 0.6 = -1125 + 900 + 225 = 0$; on the right body $\\sum F_x$ gives $1125 - 225 - 900 = 0$ and $\\sum F_y$ gives $1200 - 900 - 300 = 0$.',
                'Hence $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T) — identical to the bridge with 1800 N at B and 900 N at C: the left body’s three equations see the same reaction, the same moment about B and the same vertical load, because E’s load is 3 m from A and has zero arm about B. A coefficient belongs to the truss, and the E arm is 3 m here, not 4.',
              ],
              answer: '$R_A = 1500$ N, $R_D = 1200$ N (not equal — E is 3 m from A); $F_{EF} = -1125$ N (C), $F_{BC} = +900$ N (T), $F_{BF} = +375$ N (T)',
            },
          ],
        },
      ],
    },
  ],
}
