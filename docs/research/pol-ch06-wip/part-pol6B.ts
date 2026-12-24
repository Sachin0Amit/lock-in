import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat B — lesson 6.2 'Rights, Duties and the Directive Principles'
 * POLITICAL SCIENCE ch.6 'The Indian Constitution'
 * (EXAM-GAP LANE RUN 48, Job 555249; the chapter's four quiz keys were
 * probed FREE against the live census before the pin — this seat's key
 * is [0,2,3,0,4], library-fresh, DO NOT change).
 *
 * The pin register: docs/research/pol-ch06-wip/pin_check_pol601.py —
 * run GREEN before any prose. This part's engine is v-pol6B.ts: it
 * recomputes every pinned number in code, then text-sweeps the compiled
 * lesson (the staged-write law: engine first, prose after, run until
 * 0 failures). Sources: the run-48 ground file, the Laxmikanth scan and
 * the NCERT democratic-politics scan (source keys on the lesson).
 * STUDY-NEVER-REPRODUCE: every figure, example, quiz item and exercise
 * below is OUR OWN.
 *
 * Palette: warm vivid only — structure #16a34a, primary ink #166534,
 * mid #65a30d, teal strokes #0d9488, teal ink #0f766e, connectors
 * #d97706, accent #ea580c, refusal #dc2626, panels #fef3c7/#ffedd5,
 * separators #fcd34d, faint #5eead4, white #ffffff. No blue, no indigo,
 * no violet, no retired muted set. Every text element carries the white
 * halo; strokes stay at 1.2px or heavier; minus is U+2212 in SVG text.
 * ================================================================== */

const c6B = { struct: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', red: '#dc2626', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff' }
const f6B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6B = (n: number) => Math.round(n * 100) / 100

const pol6BTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6B.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6B(x)}" y="${r6B(y)}" font-family="${f6B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6BLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6B.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6B(x1)}" y1="${r6B(y1)}" x2="${r6B(x2)}" y2="${r6B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6BDot = (x: number, y: number, color: string = c6B.ink, r = 4) =>
  `<circle cx="${r6B(x)}" cy="${r6B(y)}" r="${r}" fill="${color}"/>`

const pol6BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c6B.white, stroke: string = c6B.ink, sw = 1.8) =>
  `<rect x="${r6B(x)}" y="${r6B(y)}" width="${r6B(w)}" height="${r6B(h)}" rx="${r6B(rad)}" ry="${r6B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6BRect = (x: number, y: number, w: number, h: number, fill: string = c6B.white, stroke: string = c6B.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r6B(x)}" y="${r6B(y)}" width="${r6B(w)}" height="${r6B(h)}" rx="${r6B(rad)}" ry="${r6B(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6BArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6B.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6BLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6B(x2)},${r6B(y2)} ${r6B(bx + px)},${r6B(by + py)} ${r6B(bx - px)},${r6B(by - py)}" fill="${color}"/>`
}

const pol6BBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r6B(x)}" cy="${r6B(y)}" r="9.5" fill="${c6B.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol6BTxt(x, y + 4, n, 11, c6B.ink, 'middle', '700')

const pol6BSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the six-rights ranges ladder: articles per right
const pol6BFig1 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The six fundamental rights: the ladder of named rights in Part III', 13.5, P.ink, 'middle', '700')
  b += pol6BRrect(40, 38, 700, 30, 6, P.panel, P.struct, 1.8)
  b += pol6BTxt(390, 58, 'Part III — Articles 12-35: the range every rung occupies', 11.5, P.ink, 'middle', '700')
  const rows: [string, string, number][] = [
    ['right to equality', 'Articles 14-18', 5],
    ['right to freedom', 'Articles 19-22', 4],
    ['right against exploitation', 'Articles 23-24', 2],
    ['right to freedom of religion', 'Articles 25-28', 4],
    ['cultural and educational rights', 'Articles 29-30', 2],
    ['right to constitutional remedies', 'Article 32', 1],
  ]
  rows.forEach((row, i) => {
    const y = 84 + i * 38
    const w = row[2] * 62 + 30
    b += pol6BTxt(292, y + 19, row[0], 11, P.ink, 'end', '600')
    b += pol6BRrect(300, y, w, 30, 6, i % 2 === 0 ? P.panel : P.panel2, P.teal, 1.8)
    b += pol6BTxt(310, y + 19, row[1], 10.5, P.tealInk, 'start', '700')
    b += `<circle cx="${r6B(300 + w + 14)}" cy="${r6B(y + 15)}" r="12" fill="${P.white}" stroke="${P.struct}" stroke-width="2"/>`
    b += pol6BTxt(300 + w + 14, y + 19, String(row[2]), 11.5, P.ink, 'middle', '700')
  })
  b += pol6BTxt(390, 326, 'the rung widths are the article counts: the six named rights hold 18 of the 24 articles of Part III', 10.5, P.mid)
  return pol6BSvg(780, 340, aria, b)
}

// Figure 2 — the five writs flow: what each writ orders
const pol6BFig2 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(400, 24, 'Article 32: the citizen, the Supreme Court and the five writs', 13.5, P.ink, 'middle', '700')
  b += pol6BRrect(16, 44, 170, 46, 8, P.white, P.conn, 2)
  b += pol6BTxt(101, 62, 'the citizen whose', 10.5, P.ink)
  b += pol6BTxt(101, 78, 'right is breached', 10.5, P.ink)
  b += pol6BArrow(190, 67, 214, 67, P.conn, 2.2)
  b += pol6BRrect(218, 44, 300, 46, 8, P.panel, P.struct, 2.2)
  b += pol6BTxt(368, 62, 'Article 32: move the Supreme Court', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(368, 78, 'the right to constitutional remedies', 10.5, P.tealInk)
  const panels: { ring: string; name: string; l1: string; l2: string; l3: string; tag: string }[] = [
    { ring: P.struct, name: 'habeas corpus', l1: 'produce the body,', l2: 'then let the court test', l3: 'the detention itself', tag: 'the freedom check' },
    { ring: P.struct, name: 'mandamus', l1: 'a written order: do', l2: 'the public duty your', l3: 'office owes', tag: 'the refusal check' },
    { ring: P.teal, name: 'prohibition', l1: 'halt a lower body', l2: 'before it finishes what', l3: 'it has no power to try', tag: 'the prevention check' },
    { ring: P.teal, name: 'certiorari', l1: 'quash the order a', l2: 'body made beyond', l3: 'its jurisdiction', tag: 'the correction check' },
    { ring: P.accent, name: 'quo warranto', l1: 'by what warrant is', l2: 'this public office', l3: 'occupied?', tag: 'the title check' },
  ]
  panels.forEach((p, i) => {
    const x = 16 + i * 158
    b += pol6BArrow(368, 92, x + 74, 128, P.mid, 2)
    b += pol6BRrect(x, 132, 148, 118, 8, P.white, p.ring, 2)
    b += pol6BBadge(x + 16, 132, String(i + 1), p.ring)
    b += pol6BTxt(x + 80, 158, p.name, 12, P.tealInk, 'middle', '700')
    b += pol6BTxt(x + 74, 180, p.l1, 10, P.ink)
    b += pol6BTxt(x + 74, 196, p.l2, 10, P.ink)
    b += pol6BTxt(x + 74, 212, p.l3, 10, P.ink)
    b += pol6BTxt(x + 74, 234, p.tag, 10, P.conn, 'middle', '700')
  })
  b += pol6BTxt(400, 272, 'the five writs of Article 32: produce, do, stop, quash, explain — the Latin names are verbs of control', 10.5, P.ink)
  b += pol6BTxt(400, 290, 'the high courts hold a parallel writ power over the same guarantees', 10.5, P.mid)
  return pol6BSvg(800, 302, aria, b)
}

// Figure 3 — the FR/DPSP balance scale with Article 37 as the bridge
const pol6BFig3 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The balance: Part III against Part IV, held even by Article 37', 13.5, P.ink, 'middle', '700')
  b += pol6BRrect(300, 40, 180, 40, 8, P.panel2, P.accent, 2)
  b += pol6BTxt(390, 57, 'Article 37: the bridge', 12, P.ink, 'middle', '700')
  b += pol6BTxt(390, 73, 'non-justiciable, yet fundamental', 10, P.mid)
  b += pol6BLine(390, 80, 390, 104, P.ink, 2)
  b += pol6BLine(150, 104, 630, 104, P.struct, 3)
  b += pol6BDot(390, 104, P.ink, 6)
  b += pol6BLine(150, 104, 150, 150, P.mid, 1.8)
  b += pol6BLine(630, 104, 630, 150, P.mid, 1.8)
  b += pol6BRrect(30, 150, 240, 118, 8, P.white, P.teal, 2.2)
  b += pol6BTxt(150, 172, 'Part III — the fundamental rights', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(150, 192, 'justiciable: the courts enforce', 10.5, P.ink)
  b += pol6BTxt(150, 208, 'them through Article 32;', 10.5, P.ink)
  b += pol6BTxt(150, 224, 'the five writs are the tools', 10.5, P.ink)
  b += pol6BTxt(150, 244, 'the guarantees you can litigate', 10.5, P.tealInk, 'middle', '700')
  b += pol6BRrect(510, 150, 240, 118, 8, P.white, P.mid, 2.2)
  b += pol6BTxt(630, 172, 'Part IV — the directive principles', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(630, 192, 'non-justiciable: no court enforces', 10.5, P.ink)
  b += pol6BTxt(630, 208, 'them, yet Article 37 keeps them', 10.5, P.ink)
  b += pol6BTxt(630, 224, 'fundamental in the governance', 10.5, P.ink)
  b += pol6BTxt(630, 244, 'the directions the state must weigh', 10.5, P.conn, 'middle', '700')
  b += pol6BRrect(170, 282, 440, 40, 8, P.panel, P.struct, 2)
  b += pol6BTxt(390, 300, 'the harmony doctrine', 12, P.ink, 'middle', '700')
  b += pol6BTxt(390, 314, 'the two parts are complementary: neither defeats the other', 10.5, P.mid)
  return pol6BSvg(780, 332, aria, b)
}

// Figure 4 — the Article 51A duties: growth from ten to eleven
const pol6BFig4 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The fundamental duties: the census grows from ten to eleven', 13.5, P.ink, 'middle', '700')
  b += pol6BTxt(390, 48, 'the 42nd Amendment, 1976, wrote the Swaran Singh Committee report into Part IVA, Article 51A', 11, P.ink)
  for (let i = 0; i < 10; i++) {
    const x = 60 + i * 42
    b += pol6BRrect(x, 70, 34, 34, 5, P.panel, P.teal, 1.8)
    b += pol6BTxt(x + 17, 92, String(i + 1), 12, P.ink, 'middle', '700')
  }
  b += pol6BTxt(496, 93, '+', 17, P.ink, 'middle', '700')
  b += pol6BRrect(514, 70, 34, 34, 5, P.panel2, P.accent, 2.4)
  b += pol6BTxt(531, 92, '11', 12, P.accent, 'middle', '700')
  b += pol6BTxt(531, 122, 'the 86th', 10, P.accent, 'middle', '700')
  b += pol6BTxt(531, 137, 'Amendment, 2002', 10, P.mid)
  b += pol6BTxt(390, 166, 'the eleventh duty: parents or guardians provide opportunities for education', 11, P.ink)
  b += pol6BTxt(390, 184, 'to their child or ward between the ages 6 to 14', 11, P.ink)
  b += pol6BRrect(60, 200, 660, 46, 8, P.panel, P.struct, 1.8)
  b += pol6BTxt(390, 220, 'the duties sit in Part IVA, Article 51A — one article, one part', 11, P.ink)
  b += pol6BTxt(390, 238, 'the census runs 10 + 1 = 11 duties', 12, P.tealInk, 'middle', '700')
  b += pol6BTxt(390, 272, 'inspired by the 1946 constitution of Japan; the Verma Committee, 1999, mapped the statutes that carry the duties', 10.5, P.mid)
  return pol6BSvg(780, 290, aria, b)
}

// Figure 5 — the conflict-arc timeline, 1951 to 1980
const pol6BFig5 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(440, 24, 'The conflict arc: the rights against the directives, 1951 to 1980', 13.5, P.ink, 'middle', '700')
  b += pol6BLine(70, 210, 790, 210, P.ink, 2.4)
  const X = (yr: number) => 70 + (yr - 1951) * (720 / 29)
  for (const yr of [1951, 1967, 1976, 1980]) {
    b += pol6BLine(X(yr), 206, X(yr), 214, P.mid, 1.6)
    b += pol6BTxt(X(yr), 230, String(yr), 10.5, P.mid)
  }
  // above stations: Champakam 1951; the 25th; the 42nd 1976
  b += pol6BDot(X(1951), 210, P.teal, 5)
  b += pol6BLine(X(1951), 205, X(1951), 168, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1951), 168, 130, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(130, 168, 130, 150, P.sep, 1.4, '3 3')
  b += pol6BRrect(30, 96, 200, 52, 8, P.white, P.teal, 2)
  b += pol6BTxt(130, 116, 'Champakam Dorairajan, 1951', 11, P.ink, 'middle', '700')
  b += pol6BTxt(130, 134, 'the rights prevail over the directives', 10, P.mid)
  const x25 = X(1971)
  b += pol6BDot(x25, 210, P.conn, 5)
  b += pol6BLine(x25, 205, x25, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(x25, 168, 480, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(480, 168, 480, 150, P.sep, 1.4, '3 3')
  b += pol6BRrect(380, 96, 200, 52, 8, P.panel, P.conn, 2)
  b += pol6BTxt(480, 116, 'the 25th Amendment', 11, P.ink, 'middle', '700')
  b += pol6BTxt(480, 134, 'inserts Article 31C for the directives', 10, P.mid)
  b += pol6BDot(X(1976), 210, P.accent, 5)
  b += pol6BLine(X(1976), 205, X(1976), 168, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1976), 168, 700, 168, P.sep, 1.4, '3 3')
  b += pol6BLine(700, 168, 700, 150, P.sep, 1.4, '3 3')
  b += pol6BRrect(600, 96, 200, 52, 8, P.panel2, P.accent, 2)
  b += pol6BTxt(700, 116, 'the 42nd Amendment, 1976', 11, P.ink, 'middle', '700')
  b += pol6BTxt(700, 134, 'tries primacy: every directive first', 10, P.mid)
  // below stations: Golaknath 1967; Kesavananda; Minerva 1980
  b += pol6BDot(X(1967), 210, P.teal, 5)
  b += pol6BLine(X(1967), 215, X(1967), 240, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1967), 240, 350, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(350, 240, 350, 256, P.sep, 1.4, '3 3')
  b += pol6BRrect(250, 258, 200, 52, 8, P.white, P.teal, 2)
  b += pol6BTxt(350, 278, 'Golaknath, 1967', 11, P.ink, 'middle', '700')
  b += pol6BTxt(350, 296, 'parliament cannot amend the rights', 10, P.mid)
  const xKes = X(1973)
  b += pol6BDot(xKes, 210, P.conn, 5)
  b += pol6BLine(xKes, 215, xKes, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(xKes, 240, 600, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(600, 240, 600, 256, P.sep, 1.4, '3 3')
  b += pol6BRrect(496, 258, 208, 52, 8, P.white, P.conn, 2)
  b += pol6BTxt(600, 278, 'Kesavananda narrows Article 31C', 11, P.ink, 'middle', '700')
  b += pol6BTxt(600, 296, 'the article survives, the width shrinks', 10, P.mid)
  b += pol6BDot(X(1980), 210, P.struct, 6)
  b += pol6BLine(X(1980), 216, X(1980), 240, P.sep, 1.4, '3 3')
  b += pol6BLine(X(1980), 240, 785, 240, P.sep, 1.4, '3 3')
  b += pol6BLine(785, 240, 785, 256, P.sep, 1.4, '3 3')
  b += pol6BRrect(690, 258, 190, 52, 8, P.panel, P.struct, 2.4)
  b += pol6BTxt(785, 278, 'Minerva Mills, 1980', 11, P.ink, 'middle', '700')
  b += pol6BTxt(785, 296, 'strikes the primacy clause', 10, P.mid)
  b += pol6BTxt(450, 330, 'each round tightened the balance; Minerva ends the arc in complement, not conquest — the harmony doctrine', 10.5, P.ink)
  return pol6BSvg(900, 344, aria, b)
}

// Solution figure 1 — the 24-article span arithmetic of Part III
const pol6BSol1 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(380, 24, 'The span arithmetic of Part III, Articles 12-35', 13, P.ink, 'middle', '700')
  b += pol6BTxt(310, 116, 'Articles 12-35: both endpoint articles sit inside the count', 11, P.ink)
  b += pol6BLine(60, 150, 560, 150, P.ink, 2.4)
  const X = (a: number) => 60 + (a - 12) * (500 / 23)
  for (let a = 12; a <= 35; a++) b += pol6BLine(X(a), 146, X(a), 154, P.mid, 1.6)
  for (const a of [12, 14, 19, 23, 25, 29, 32, 35]) b += pol6BTxt(X(a), 172, String(a), 10.5, P.ink)
  b += pol6BLine(X(14), 138, X(18), 138, P.teal, 5)
  b += pol6BLine(X(19), 130, X(22), 130, P.struct, 5)
  b += pol6BLine(X(23), 138, X(24), 138, P.accent, 5)
  b += pol6BLine(X(25), 130, X(28), 130, P.teal, 5)
  b += pol6BLine(X(29), 138, X(30), 138, P.struct, 5)
  b += pol6BDot(X(32), 134, P.accent, 5)
  b += pol6BRrect(596, 70, 150, 92, 8, P.panel, P.struct, 2)
  b += pol6BTxt(671, 94, '(35 − 12) + 1', 12.5, P.ink, 'middle', '700')
  b += pol6BTxt(671, 116, '= 23 + 1', 12.5, P.ink)
  b += pol6BTxt(671, 142, '= 24 articles', 13, P.tealInk, 'middle', '700')
  b += pol6BTxt(380, 240, 'the inclusive-count rule: a run from a to b holds b − a + 1 items', 11, P.mid)
  return pol6BSvg(760, 258, aria, b)
}

// Solution figure 2 — the six-rights article sum chain
const pol6BSol2 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(390, 24, 'The six-rights article sum chain', 13, P.ink, 'middle', '700')
  const boxes: [string, number, string][] = [
    ['equality', 5, '14-18'],
    ['freedom', 4, '19-22'],
    ['exploitation', 2, '23-24'],
    ['religion', 4, '25-28'],
    ['cultural', 2, '29-30'],
    ['remedies', 1, '32'],
  ]
  boxes.forEach((bx, i) => {
    const x = 40 + i * 116
    if (i > 0) b += pol6BTxt(x - 14, 108, '+', 15, P.ink, 'middle', '700')
    b += pol6BRrect(x, 66, 88, 76, 8, i % 2 === 0 ? P.panel : P.panel2, P.teal, 1.8)
    b += pol6BTxt(x + 44, 88, bx[0], 10.5, P.ink, 'middle', '700')
    b += pol6BTxt(x + 44, 110, String(bx[1]), 17, P.ink, 'middle', '700')
    b += pol6BTxt(x + 44, 130, bx[2], 9.5, P.mid)
  })
  b += pol6BTxt(722, 108, '=', 15, P.ink, 'middle', '700')
  b += `<circle cx="${r6B(756)}" cy="${r6B(103)}" r="24" fill="${P.white}" stroke="${P.accent}" stroke-width="2.4"/>`
  b += pol6BTxt(756, 109, '18', 16, P.accent, 'middle', '700')
  b += pol6BRrect(40, 168, 700, 46, 8, P.panel, P.struct, 1.8)
  b += pol6BTxt(390, 188, 'the named rights hold 18 of the 24 articles of Part III', 11.5, P.ink, 'middle', '700')
  b += pol6BTxt(390, 205, 'the rest is scaffolding: the definitions at the door, the machinery at the far end', 10.5, P.mid)
  b += pol6BTxt(390, 244, '5 + 4 + 2 + 4 + 2 + 1 = 18 — the chain the sum keeps', 12, P.tealInk, 'middle', '700')
  return pol6BSvg(780, 258, aria, b)
}

// Solution figure 3 — the duties 10 + 1 census strip
const pol6BSol3 = ({ aria }: { aria: string }): string => {
  const P = c6B
  let b = ''
  b += pol6BTxt(380, 24, 'The duties census strip: ten plus one', 13, P.ink, 'middle', '700')
  b += pol6BTxt(286, 48, 'the 42nd Amendment, 1976: ten duties', 11, P.ink)
  b += pol6BTxt(571, 48, 'the 86th, 2002', 10, P.accent, 'middle', '700')
  for (let i = 0; i < 10; i++) {
    const x = 60 + i * 46
    b += pol6BRrect(x, 60, 38, 38, 5, P.panel, P.teal, 1.8)
    b += pol6BTxt(x + 19, 84, String(i + 1), 12, P.ink, 'middle', '700')
  }
  b += pol6BTxt(534, 85, '+', 17, P.ink, 'middle', '700')
  b += pol6BRrect(552, 60, 38, 38, 5, P.panel2, P.accent, 2.4)
  b += pol6BTxt(571, 84, '11', 12, P.accent, 'middle', '700')
  b += pol6BTxt(380, 128, 'the eleventh duty: parents or guardians provide opportunities for education', 11, P.ink)
  b += pol6BTxt(380, 146, 'to their child or ward between the ages 6 to 14', 11, P.ink)
  b += pol6BRrect(60, 170, 640, 44, 8, P.panel, P.struct, 1.8)
  b += pol6BTxt(380, 190, 'Article 51A, Part IVA: the census runs 10 + 1 = 11 duties', 12, P.ink, 'middle', '700')
  b += pol6BTxt(380, 206, 'ten from the Swaran Singh Committee report, one added by the 86th Amendment', 10.5, P.mid)
  return pol6BSvg(760, 230, aria, b)
}

const pol6BBlocks: any[] = [
  { kind: 'heading', text: 'Three Registers: Rights, Duties and Directions' },
  { kind: 'para', text: 'Every modern constitution must answer three questions about the person who lives under it. What may the citizen never be denied? What does the citizen owe the community in return? And what should the state aim to become for both? The Indian constitution keeps the three answers in three separate registers, and the genius of the design is that the registers do not pretend to be the same kind of thing. Part III holds the fundamental rights across Articles 12-35, the guarantees a citizen can carry into a courtroom. Part IVA holds Article 51A, the fundamental duties, the obligations a citizen is expected to honour. Part IV holds the directive principles across Articles 36-51, the directions telling the state what to build once the machinery of government starts to move.' },
  { kind: 'para', text: 'The three registers differ in exactly the respect that examinations test and citizens feel: enforceability. The rights are justiciable — a breach can be argued, judged and remedied, because Article 32 opens the Supreme Court to enforce them. The duties and the directives are not justiciable — no court will compel a citizen to perform a duty or a government to deliver a directive, yet Article 37 insists the directives are fundamental in the governance of the country and it is the duty of the state to apply them in making laws. Justiciable, non-justiciable, and non-justiciable-but-fundamental: hold those three labels firmly and half of this lesson organises itself.' },
  { kind: 'callout', tone: 'definition', title: 'Three registers, one citizen', text: 'Fundamental rights (Part III, Articles 12-35): justiciable guarantees against the state, enforceable through Article 32. Fundamental duties (Part IVA, Article 51A): the civic obligations of every citizen, non-enforceable by court but standing beside the rights they balance. Directive principles (Part IV, Articles 36-51): non-justiciable directions to the state that Article 37 still calls fundamental in the governance of the country. The three parts were placed apart so that each could do its own work — one guards, one obliges, one aims.' },
  { kind: 'para', text: 'This lesson walks the three registers in the order the constitution itself prints them, then ends where they meet: the long dispute about which register outranks which. Along the way it keeps one small discipline the reader should copy — whenever an article range appears, count what the span holds. Part III is the practice case: its endpoints, its six named rights and its arithmetic are all derivable from the text, and the derivation below makes the counting automatic.' },

  { kind: 'heading', text: 'Part III: The Six Fundamental Rights and Their Ranges' },
  { kind: 'para', text: 'Part III spans Articles 12-35, and inside that span the constitution names six fundamental rights, each with its own rung of articles. The right to equality runs Articles 14-18. The right to freedom runs Articles 19-22. The right against exploitation runs Articles 23-24. The right to freedom of religion runs Articles 25-28. The cultural and educational rights of minorities run Articles 29-30. And the right to constitutional remedies stands alone at Article 32, the article that arms all the others. Learn the six ranges as a ladder and the rest of Part III becomes a map you can redraw from memory.' },
  { kind: 'para', text: 'What makes these rights fundamental is not their subject matter but their remedy. An ordinary legal right exists because a statute says so and dies when the statute is repealed; a fundamental right exists because the constitution says so, ranks above ordinary statute, and carries its own enforcement article. The word fundamental is therefore a jurisdictional claim: where an ordinary law or executive act breaches the guarantee, the courts may void the breach, and the citizen moves the Supreme Court directly under Article 32. The figure and the table below fix the six ranges; the equation beneath them makes the span arithmetic explicit.' },
  { kind: 'figure', caption: 'The six-rights ladder of Part III: each rung is a named right, its article range and its article count', svg: pol6BFig1({ aria: 'Ladder of the six fundamental rights with article ranges 14-18, 19-22, 23-24, 25-28, 29-30 and 32 and per-right article counts' }) },
  { kind: 'equation', latex: '\\text{Part III} = 35 - 12 + 1 = 24 \\text{ articles}', note: 'The inclusive count, endpoint to endpoint: both the opening and the closing article sit inside the span.' },
  { kind: 'table', caption: 'The six fundamental rights: article range, core guarantee and the one-line exam hook', head: ['The right', 'Articles', 'The core guarantee', 'The exam hook'], rows: [
    ['Right to equality', '14-18', 'equality before the law and equal protection; no discrimination; equal opportunity; untouchability and titles abolished', 'the range every answer opens with'],
    ['Right to freedom', '19-22', 'six freedoms under reasonable restrictions; the three protections of Article 20; life and personal liberty; arrest safeguards; education ages 6 to 14', 'the busiest range after the 86th'],
    ['Right against exploitation', '23-24', 'trafficking and forced labour banned; no child below 14 in hazardous work', 'two articles, two prohibitions'],
    ['Right to freedom of religion', '25-28', 'conscience and free profession, practice and propagation; managed religious affairs; no taxes for religion; no forced instruction', 'the secular working articles'],
    ['Cultural and educational rights', '29-30', 'sections keep language, script and culture; minorities establish and run institutions', 'the minority-protection pair'],
    ['Right to constitutional remedies', '32', 'the Supreme Court opens with the five writs', 'the heart and soul itself'],
  ] },
  { kind: 'para', text: 'Read the table as a defence manual rather than a list. Each row names a weapon the citizen holds, and the final row names the workshop where every weapon is forged: without Article 32 the other five rights would be promises with no court attached. That is why the remedies article gets its own section below, and why Ambedkar gave it a phrase this lesson will quote more than once.' },

  { kind: 'heading', text: 'The Equality Code: Articles 14 to 18' },
  { kind: 'para', text: 'Article 14 carries a double promise that students routinely compress into one. Equality before the law is the negative half: no person stands above or below the ordinary law, whatever rank, office or wealth the person holds. Equal protection of the laws is the positive half: likes must be treated alike, and the state may not pick favourites among people similarly situated. The two halves work together — the first forbids special privilege, the second forbids arbitrary classification — and together they make Article 14 the clause every other equality article leans on.' },
  { kind: 'para', text: 'Article 15 builds the next wall: the state shall not discriminate against any citizen on grounds only of religion, race, caste, sex or place of birth. Article 16 extends the same logic to public employment, guaranteeing equality of opportunity in matters of state jobs — the provision an ambitious, diverse republic needs if public office is to look like the public it serves. The pairing matters: 14 speaks to the law in general, 15 to the state against the citizen, 16 to the state as employer.' },
  { kind: 'para', text: 'Articles 17 and 18 then abolish what no republic should tolerate. Article 17 abolishes untouchability and forbids its practice in any form — a declaration so blunt that the constitution makes its enforcement a penal matter. Article 18 abolishes titles, the inherited decorations of rank that marked some subjects above others. The two provisions show the equality code doing something unusual: not merely requiring equal treatment going forward, but striking down two entire social institutions of the past.' },
  { kind: 'callout', tone: 'warn', title: 'Do not read Article 14 alone', text: 'The commonest examination error is to recite Article 14 and stop, as if equality were a single clause. The code runs Articles 14-18: 14 states the principle, 15 and 16 apply it against discrimination and in public employment, and 17 and 18 abolish untouchability and titles. A question that names any one of the five articles is really testing whether you can place it inside the code — and a question that asks which article abolished untouchability wants 17, not 14.' },

  { kind: 'heading', text: 'The Freedoms Code: Articles 19 to 22' },
  { kind: 'para', text: 'Article 19 is the working heart of the freedom rung: it lists six freedoms every citizen holds — speech and expression, assembly, association, movement, residence, and the freedom to practise any profession, occupation, trade or business. The list was originally seven, and the seventh is the lesson inside the history: the freedom to acquire, hold and dispose of property stood in the list until the 44th Amendment removed it, rehousing property where the framers\u2019 own experience suggested it belonged — as an ordinary legal right under Article 300A rather than a fundamental right. Each of the surviving six freedoms is immediately qualified by reasonable restrictions, the clause language that lets the state limit a freedom for public order, sovereignty, decency or the like, and examiners test the pairing again and again: the freedom and its restriction clause are one provision, not two.' },
  { kind: 'para', text: 'Article 20 arms the citizen against the criminal process itself, with three protections worth memorising as a set. The first bars conviction under ex post facto criminal law: no punishment except for a breach of law in force when the deed was done, and no penalty heavier than the one then prescribed. The second bars double jeopardy: no one prosecuted and punished twice for the same offence. The third bars compelling an accused to be a witness against himself. All three are protections of process rather than of outcome — they do not say what may be criminal, they say how the state may proceed, which is why even an emergency finds them hard to displace.' },
  { kind: 'para', text: 'Article 21 holds the shortest and strongest sentence in the rung: no person shall be deprived of life or personal liberty except according to procedure established by law, and the courts have made those few words carry the dignity of the whole Part III. Article 21A then adds the newest guarantee: free and compulsory education for children of the ages 6 to 14, inserted by the 86th Amendment in 2002 — the amendment this lesson meets twice more, once rewriting a directive and once adding a duty. Article 22 completes the rung with arrest safeguards: the arrested person must be told the grounds of arrest, must be produced before the nearest magistrate without avoidable delay, must be free to consult and be defended by a lawyer of choice, and cannot be held beyond the magistrate\u2019s authority.' },
  { kind: 'callout', tone: 'insight', title: 'One window, three doors', text: 'The education promise for children of ages 6 to 14 enters the constitution through three separate registers at once. As a right, it is Article 21A, added by the 86th Amendment in 2002. As a duty, it becomes the eleventh entry of Article 51A, obliging parents and guardians to provide opportunities for education. As a directive, it survives in the rewritten Article 45, which the same 86th recast to direct early-childhood care before the school window opens. The same idea, three registers: that is the whole architecture of this lesson in one example.' },

  { kind: 'heading', text: 'The Middle Rights: Exploitation, Religion and Culture' },
  { kind: 'para', text: 'The right against exploitation holds two articles and two prohibitions. Article 23 forbids traffic in human beings and forced labour — begar and other similar forms of unpaid, compelled work — in any form; the provision attacks the bondage that survived centuries of reform because it hid inside custom and debt. Article 24 then protects the young: no child below 14 years shall be employed to work in any factory or mine or engaged in other hazardous employment. Read together, the pair draws a line around the person: the adult may not be owned or compelled, and the child may not be spent in dangerous work at all.' },
  { kind: 'para', text: 'The freedom-of-religion rung, Articles 25-28, is where a republic of many faiths does its daily housekeeping. Article 25 grants freedom of conscience and the right freely to profess, practise and propagate religion, subject to public order, morality and health. Article 26 lets every religious denomination manage its own affairs in matters of religion. Article 27 forbids compelling any person to pay taxes whose proceeds are specifically appropriated to promote any particular religion. Article 28 regulates religious instruction in state institutions, barring it where the institution is wholly maintained by state funds. The four articles read as one design: belief stays free, institutions stay self-governing, the treasury stays neutral, and the classroom stays uncoerced.' },
  { kind: 'para', text: 'The cultural and educational pair, Articles 29-30, closes the middle of the rung. Article 29 protects the right of any section of citizens to conserve its distinct language, script or culture. Article 30 gives all minorities the right to establish and administer educational institutions of their choice, with the assurance that state aid cannot be withheld for exercising it. The pair matters to the examination most often through its framing: these are rights of groups — sections and minorities — which is what makes them unlike every individual guarantee that precedes them.' },

  { kind: 'heading', text: 'Article 32: The Remedies and the Five Writs' },
  { kind: 'para', text: 'The right to constitutional remedies, Article 32, is the article that makes the other five rights worth reciting. It guarantees the right to move the Supreme Court directly for the enforcement of fundamental rights, and it empowers the court to issue directions or writs for that enforcement. The power is itself a fundamental right, not a discretionary favour: where a guarantee is breached, the citizen does not petition for access to justice but claims it. During the drafting debates Ambedkar called the provision the heart and soul of the constitution, and the date on which he said it — 9 December 1948 — matters, because the phrase was offered while the text was still wet, as an argument about design rather than a tribute to a finished document.' },
  { kind: 'para', text: 'The enforcement runs on the five writs, and each writ is a different verb of control. Habeas corpus orders the body of a detained person produced so the court can test the detention itself. Mandamus commands a public authority to perform the duty its office owes. Prohibition halts a lower body before it finishes what it has no power to try. Certiorari quashes what such a body has already done beyond its jurisdiction. Quo warranto asks by what warrant a person occupies a public office. The figure below lays the five out as a flow from the citizen through Article 32; the list after it turns the same five into an examination walk.' },
  { kind: 'figure', caption: 'The five writs of Article 32 as a flow: the citizen moves the Supreme Court, and the court answers with produce, do, stop, quash or explain', svg: pol6BFig2({ aria: 'Flow from the citizen to the Supreme Court under Article 32 fanning into the five writs habeas corpus, mandamus, prohibition, certiorari and quo warranto' }) },
  { kind: 'callout', tone: 'historical', title: 'Ambedkar, 9 December 1948', text: 'Speaking in the Constituent Assembly on 9 December 1948, Ambedkar defended the remedies article against those who thought rights could stand without a door to the courts. If he was asked to name the most important article, he said, he would without hesitation call Article 32 the heart and soul of the constitution — the very soul and the very heart. The rhetoric was precise: the rights are the body, the remedy is the circulation, and an article that guarantees the remedy is guaranteeing the life of the rest.' },
  { kind: 'list', marker: 'roman', items: [
    'Ask which right is breached: the writ follows the right, not the mood of the complainant.',
    'For detention, move habeas corpus: the body must be produced and the detention tested.',
    'For refusal, move mandamus: the public duty the office owes must be performed.',
    'For a case running beyond jurisdiction, move prohibition before judgment and certiorari after it.',
    'For an office held without lawful title, move quo warranto.',
    'Then check the door: the writs are the tools, and Article 32 is the right to reach for them.',
  ] },
  { kind: 'para', text: 'Notice the timing that separates the writs, because examiners love the pair prohibition and certiorari. Prohibition acts before judgment: it stops a body mid-course while the excess of power is still happening. Certiorari acts after: it supervenes and quashes what has already been done. One prevents, the other corrects, and between them the two writs cover the whole life of an unlawful proceeding. The other three writs answer personal situations — detention, refusal, usurpation — which is why the five together read as a complete defence manual.' },

  { kind: 'heading', text: 'Property and the Emergency: The Rights at Their Edges' },
  { kind: 'para', text: 'Property tells the cleanest story of a right changing its constitutional address. The founding text made the freedom to acquire, hold and dispose of property one of the freedoms of Article 19 — the list was originally seven, as the freedoms section above records. The 44th Amendment of 1978 removed that freedom from the list and created Article 300A instead: no person shall be deprived of property save by authority of law. The guarantee survived but changed class — property is now a legal right, protected by the ordinary courts against the executive, but no longer a fundamental right carrying the five writs of Article 32. The demotion was deliberate: a state rebuilding land reform needed property protected, not weaponised against reform.' },
  { kind: 'para', text: 'The emergency chapters test the rights from the other side. Articles 358 and 359 govern what happens to enforcement when an Emergency is proclaimed: Article 358 suspends the enforcement of the Article 19 freedoms while the emergency lasts, and Article 359 lets enforcement of specified rights be suspended for the duration. The 44th Amendment drew a line under both: however grave the emergency, the protections of Articles 20 and 21 can never be suspended — the criminal-process safeguards and the life-and-liberty guarantee stand outside the suspension power altogether. The lesson of the design is exact: an emergency may throttle speech and assembly, but it may not jail without process or take life without law.' },
  { kind: 'callout', tone: 'warn', title: 'Suspension is not surrender', text: 'Two errors repeat in examination halls. First, that an Emergency suspends Part III altogether — it does not: Article 358 touches the Article 19 freedoms, Article 359 touches whatever the order names, and Articles 20 and 21 are immune whatever happens. Second, that suspension erases the rights — it suspends their enforcement, not their existence, and the 44th Amendment fixed the immune core precisely so the darkest chapter would not repeat. Quote the pair — Articles 20 and 21 — whenever an emergency question appears.' },

  { kind: 'heading', text: 'Part IVA: The Fundamental Duties, Article 51A' },
  { kind: 'para', text: 'The duties are the constitution\u2019s youngest register, and they arrived in one article. The 42nd Amendment of 1976 wrote the report of the Swaran Singh Committee into the text as Part IVA, with Article 51A listing ten duties for every citizen — to respect the constitution and its ideals, to cherish the freedom struggle\u2019s ideals, to protect the sovereignty and integrity of the country, to defend it, to build harmony beyond religious and sectional difference, to value the composite culture, to protect the environment, to develop scientific temper, to safeguard public property and abjure violence, and to strive for excellence. None of the ten is enforceable by court; the register obliges without coercing, which is exactly the design decision the Swaran Singh Committee made when it chose a new part rather than an addition to Part III.' },
  { kind: 'para', text: 'The census then grew by exactly one. The 86th Amendment of 2002 appended the eleventh duty: parents or guardians shall provide opportunities for education to their child or ward between the ages 6 to 14 — the duty that mirrors the new Article 21A on the rights side. Behind the register stand two footnotes examiners collect. The inspiration for a duties chapter came from the 1946 constitution of Japan, which had shown that a rights charter could carry obligations in the same breath. And the Verma Committee of 1999 did the mapping exercise that made the duties usable: it traced which existing statutes already carry each duty into enforceable law, from the untouchability statute to the child-labour prohibition, so that a non-justiciable register still has a justiciable shadow.' },
  { kind: 'figure', caption: 'The duties census: ten squares from the 42nd Amendment of 1976, one accent square from the 86th of 2002', svg: pol6BFig4({ aria: 'Ten duty squares plus an eleventh accent square showing the census growth from ten to eleven duties' }) },
  { kind: 'example', title: 'The duties census by the numbers', steps: [
    'Take the founding register: the 42nd Amendment, 1976, adds Part IVA and Article 51A with ten duties from the Swaran Singh Committee report.',
    'Now, take the growth: the 86th Amendment, 2002, appends the eleventh duty — education provided at home for the school window, ages 6 to 14.',
    'Check the census arithmetic: 10 + 1 = 11 duties in one article of one part.',
    'Hence the register grew by exactly one, and the growth carried a school-age obligation into Part IVA — the duties census is the shortest arithmetic in the constitution.',
  ], answer: 'ten duties from the 42nd Amendment of 1976; the eleventh from the 86th of 2002; 10 + 1 = 11 in Article 51A' },
  { kind: 'callout', tone: 'historical', title: 'From Tokyo, by way of a committee', text: 'The route of the duties is worth one sentence of memory: a 1946 constitution in Japan showed the instrument; the Swaran Singh Committee recommended it for India; the 42nd Amendment of 1976 enacted the recommendation as Part IVA; and the Verma Committee of 1999 mapped the statutes that give each duty its enforceable shadow. Four stations, one register — and the eleventh duty in 2002 closed the loop by tying the register back to the rights side through the same school window, ages 6 to 14.' },
  { kind: 'para', text: 'Why does a non-enforceable register deserve a part of its own? Because constitutions do two jobs at once: they restrain the state and they form the citizen. The rights restrain; the duties form. A charter of rights without a charter of duties would teach that citizenship is a list of claims; the framers who resisted the duties in the founding years feared the opposite — that a duties chapter would become an excuse for the state to demand before it delivered. The compromise that emerged is the honest one: the duties stand in their own part, short, non-justiciable, and read by every court as the background against which the rights are balanced.' },

  { kind: 'heading', text: 'Part IV: The Directive Principles and Article 37' },
  { kind: 'para', text: 'Part IV runs from Article 36 to Article 51 and carries 16 articles of directions to the state: goals for policy rather than claims for the courtroom. Article 37 is the hinge, and it does two things in one breath that no other article manages. It declares that the provisions of Part IV shall not be enforceable by any court — the non-justiciable half. And it declares in the same article that the directives are nevertheless fundamental in the governance of the country and it shall be the duty of the state to apply these principles in making laws — the fundamental half. Two clauses, one article: no court compels, yet the constitution still ranks the compulsion-worthy.' },
  { kind: 'para', text: 'The instrument itself is a borrowing: the sister republic of Ireland had written the device first, and the drafters adapted it for a state that expected to spend decades on welfare construction. Read the two halves of Article 37 against each other and the design stops looking timid. A directive that the courts could order into force would transfer the whole welfare budget to the benches, and a directive with no constitutional weight at all would leave the state free to drift. What Article 37 builds instead is a standing obligation with a political forum: every ministry that drafts a law must ask what the directives require of it, every opposition can test a bill against them, and every voter can ask a government what became of the promises that Part IV renews each year. The balance figure below shows the two pans the article holds level.' },
  { kind: 'figure', caption: 'The balance: justiciable rights on one pan, non-justiciable directives on the other, Article 37 holding the beam', svg: pol6BFig3({ aria: 'Balance scale with Part III rights and Part IV directives on the pans and Article 37 as the pivot' }) },
  { kind: 'para', text: 'One cluster of the directives carries the Gandhian signature, because each names a concrete social object the freedom movement had organised around. Article 39 directs the state to secure adequate means of livelihood for all. Article 40 directs the organisation of village panchayats. Article 43 directs a living wage and decent conditions of work. Article 46 directs the educational and economic interests of the weaker sections, with protection from social injustice. Article 47 directs the raising of the level of nutrition and the standard of living. And Article 48 directs the prohibition of the slaughter of cows and calves and other milch and draught cattle. Six directives, six objects — work, village, wage, section, food, cattle — and the cluster shows the movement\u2019s economics written into the constitution as aims rather than commands.' },
  { kind: 'para', text: 'The register also records its own amendments, and three stations cover the story. The 42nd Amendment was again the great contributor, inserting Article 39A on equal justice and free legal aid, Article 43A on the participation of workers in the management of undertakings, and Article 48A on the protection of the environment — each a whole new policy frontier written into Part IV. The 97th Amendment of 2011 added Article 43B, directing the promotion of cooperative societies. And the 86th Amendment of 2002 rewrote Article 45, retiring the old schooling directive for the school-age window and directing instead early-childhood care and education for the years before that window opens — the directive that now backs Article 21A at the door.' },
  { kind: 'para', text: 'One directive generates more heat than the rest combined. Article 44 directs the state to endeavour to secure for the citizens a uniform civil code — one law of personal status across communities for marriage, inheritance and the family. It sits in Part IV precisely because the question is political rather than judicial: a court cannot be asked to deliver the code, but no government can ignore the demand indefinitely. The placement is the constitutional compromise, and the debate it continues — uniformity against pluralism, reform against consent — is the standing proof that a non-justiciable article can still set the terms of national argument.' },
  { kind: 'callout', tone: 'insight', title: 'The bridge reads both ways', text: 'Article 37 is usually taught as a one-way valve — weight without force. Read it the other way and it becomes the most stabilising clause in the constitution: because the directives are fundamental, courts interpreting the rights may take their light from Part IV; because they are non-justiciable, legislatures may experiment toward them without a veto hanging over each experiment. The bridge between Part III and Part IV carries traffic in both directions — the directives illuminate the rights, and the rights discipline how the directives are pursued.' },

  { kind: 'heading', text: 'The Conflict Arc: From Champakam Dorairajan to Minerva Mills' },
  { kind: 'para', text: 'If the three registers were always harmonious, this lesson would end at Article 37. They were not, and the dispute between the first and the fourth register is the longest-running argument in Indian constitutional law. The opening round came in Champakam Dorairajan in 1951: the court held that a directive could not override a fundamental right — in case of conflict, the rights prevail, and the classification the state had built on a directive fell. Parliament answered with the constitution\u2019s very first amendment, amending the rights themselves to protect the policy. The lesson of the round was structural: as long as the courts enforced the rights literally, the directives would always lose, and every welfare measure would live under a constitutional cloud.' },
  { kind: 'para', text: 'The rounds then tightened. In Golaknath in 1967 the court barred parliament from amending the fundamental rights at all — a wall around Part III. The 25th Amendment answered by inserting Article 31C, shielding laws carrying the directive principles of social policy from challenge on rights grounds. Kesavananda Bharati let Article 31C survive but cut its width to a sliver — the article remained, the shield narrowed. The 42nd Amendment then made the maximal claim: it widened Article 31C to give every directive primacy over fundamental rights. And in Minerva Mills in 1980 the court struck the primacy clause down and, in the same breath, stated the doctrine this lesson ends with: the fundamental rights and the directive principles are complementary, neither intended to defeat the other, and the balance between them is itself part of the constitution\u2019s basic structure.' },
  { kind: 'figure', caption: 'The conflict arc, 1951 to 1980: rights prevail, amendment barred, Article 31C inserted and narrowed, primacy attempted, the clause struck and the harmony doctrine affirmed', svg: pol6BFig5({ aria: 'Timeline from 1951 to 1980 with stations at Champakam Dorairajan, Golaknath, the 25th Amendment, Kesavananda, the 42nd Amendment and Minerva Mills' }) },
  { kind: 'callout', tone: 'theorem', title: 'The harmony doctrine, stated once', text: 'The theorem of Minerva Mills: Part III and Part IV are complementary and not opposed — the rights secure the freedom in which welfare is pursued, the directives name the welfare toward which freedom is used, and neither part may be given primacy over the other. A constitution that let directives override rights would risk liberty; one that let rights block every directive would freeze the state. The balance is the holding, and the court made the balance itself beyond the amending power.' },
  { kind: 'derivation', title: 'Deriving the Part III span from Articles 12-35', statement: 'The rights part opens at Article 12 and closes at Article 35. Derive how many articles the span holds, counted the way constitutions count: inclusively.', steps: [
    { label: 'State the rule', explanation: 'Take the inclusive-count convention: a run from a to b contains both endpoint items, so the count is (b − a) + 1.' },
    { label: 'Subtract the endpoints', explanation: 'Now, take the gap first: 35 − 12 = 23, the number of steps between the opening and the closing article.' },
    { label: 'Close the span', explanation: 'Check the rule\u2019s point: (35 − 12) + 1 = 24 — the closing article joins the count, so 24 articles carry Part III.' },
    { label: 'Reconcile with the rights', explanation: 'So the six named rights hold 5 + 4 + 2 + 4 + 2 + 1 = 18 of them, and the remaining scaffolding — the definitions at the door and the machinery at the far end — fills the span out.' },
  ], result: '24 articles in the span, of which the six named rights hold 18.' },
  { kind: 'example', title: 'The writ chooser in action', steps: [
    'Take the fact pattern: a worker is detained without being told why, and the office holding the worker refuses to say on what authority it acts.',
    'Now, sort the wrongs: detention without grounds is a liberty question; refusal to explain authority is a usurpation question.',
    'Check the writs against the wrongs: habeas corpus orders the body produced and the detention tested; quo warranto demands the warrant by which the office acts.',
    'Apply the door: both writs move in the Supreme Court under Article 32, because the wrongs touch the liberty and safeguards the rights register protects.',
    'Hence the chooser\u2019s shape: name the right first, match the verb — produce, do, stop, quash, explain — and the writ selects itself.',
  ], answer: 'habeas corpus against the detention, quo warranto against the office, both through Article 32' },
  { kind: 'para', text: 'What does the arc teach beyond the case names? Three things. First, that constitutional conflict is worked out in amendments as often as in judgments — the first amendment, the 25th and the 42nd are as much characters as the courts. Second, that maximal claims lose: primacy for either register was refused, and what survived was the balance. Third, that the harmony doctrine is not a slogan but an operative rule — courts now read Part III and Part IV together, letting each illuminate the other, which is precisely the two-way bridge Article 37 built.' },

  { kind: 'heading', text: 'The Lesson in One Walk' },
  { kind: 'para', text: 'Walk the whole lesson in one breath. Part III spans Articles 12-35 and holds six fundamental rights: equality Articles 14-18, freedom Articles 19-22, against exploitation Articles 23-24, religion Articles 25-28, cultural and educational Articles 29-30, and constitutional remedies at Article 32 — the heart and soul, whose five writs are habeas corpus, mandamus, prohibition, certiorari and quo warranto. Property left the freedom list for Article 300A by the 44th Amendment of 1978, and the same amendment made Articles 20 and 21 immune to emergency suspension under Articles 358 and 359. Part IVA holds Article 51A, the fundamental duties: ten from the Swaran Singh Committee by the 42nd Amendment of 1976, an eleventh on education ages 6 to 14 by the 86th of 2002, the register inspired by the 1946 constitution of Japan and mapped to statute by the Verma Committee of 1999. Part IV spans Articles 36-51, 16 articles of directives that Article 37 keeps non-justiciable yet fundamental in the governance of the country, with the Gandhian cluster at Articles 39, 40, 43, 46, 47 and 48, the uniform civil code at Article 44, and the additions of 39A, 43A, 48A, 43B and the rewritten 45. And the conflict arc from Champakam Dorairajan in 1951 to Minerva Mills in 1980 ends in the harmony doctrine: complement, not conquest.' },
  { kind: 'para', text: 'Examine the lesson the way examiners do. The objective papers want the ladder — ranges, writs, duties census — recited fast and without drift, and the equation and formula cards below are built for exactly that recall. The written papers want the register logic: which guarantee is justiciable and why, what Article 37\u2019s two halves do, where the uniform civil code sits and why it sits there. The essay papers want the arc — Champakam, Golaknath, Article 31C, Kesavananda, the primacy attempt, Minerva — told as a design argument about balance rather than a list of cases. One caution runs under all three: quote only the numbers the text pins, and let the ranges, not the anecdotes, carry the precision.' },
  { kind: 'terms', items: [
    { term: 'Fundamental rights', def: 'The justiciable guarantees of Part III, Articles 12-35, enforceable by the courts through Article 32.' },
    { term: 'Directive principles', def: 'The directions to the state in Part IV, Articles 36-51 — non-justiciable, yet fundamental in the governance of the country under Article 37.' },
    { term: 'Fundamental duties', def: 'The civic obligations of Part IVA, Article 51A: ten duties from the 42nd Amendment of 1976, an eleventh from the 86th of 2002.' },
    { term: 'Writ', def: 'A court\u2019s written command; Article 32 makes five available — habeas corpus, mandamus, prohibition, certiorari and quo warranto.' },
    { term: 'Reasonable restrictions', def: 'The clause logic of Article 19, by which each freedom carries its own lawful limits for public order, sovereignty, decency and the like.' },
    { term: 'Article 300A', def: 'The legal right to property created by the 44th Amendment of 1978, after the property freedom left Article 19.' },
    { term: 'Uniform civil code', def: 'The Article 44 directive that the state shall endeavour to secure one law of personal status for all citizens.' },
    { term: 'Harmony doctrine', def: 'The Minerva Mills settlement of 1980: the fundamental rights and the directive principles are complementary, and neither defeats the other.' },
    { term: 'Non-justiciable', def: 'Beyond court enforcement — the standing condition of the duties and the directives, and the reason Article 37 must carry their weight.' },
  ] },
  { kind: 'formula', name: 'The inclusive span rule', latex: 'N = b - a + 1', note: 'From a to b inclusive: Part III runs (35 − 12) + 1 = 24 articles; Part IV runs Articles 36-51 and holds 16 articles.' },
  { kind: 'formula', name: 'The six-rights article sum', latex: '5 + 4 + 2 + 4 + 2 + 1 = 18', note: 'The named rights hold 18 of the 24 articles of Part III; the rest is definitions and machinery.' },
  { kind: 'formula', name: 'The duties census', latex: 'D = 10 + 1 = 11', note: 'Ten duties from the 42nd Amendment of 1976; the eleventh from the 86th of 2002, on education at ages 6 to 14.' },
  { kind: 'callout', tone: 'exam', title: 'Where this appears in examinations', text: 'Objective papers (UPSC prelims, CUET political science, state services) run the ladder on repeat: six rights with ranges, five writs by verb, the duties census 10 + 1 = 11, the amendment lattice 42nd-44th-86th-97th. UPSC GS2 essay work wants the register logic and the conflict arc told as a design argument, with Article 37 and Minerva Mills as the anchor pair. Law entrances test the writ chooser on fact patterns — prohibition against certiorari is the classic trap. In every format, the discipline is the same: ranges exact, register labels exact, and no claim about primacy that Minerva did not make.' },
  { kind: 'quiz', title: 'Quiz: rights, duties and directions in five questions', items: [
    { q: 'Which listing of the six fundamental rights and their article ranges is correct?', options: [
      'Equality 14-18; freedom 19-22; against exploitation 23-24; religion 25-28; cultural and educational 29-30; constitutional remedies 32',
      'Equality 12-35; freedom 14-18; against exploitation 19-22; religion 23-24; cultural and educational 25-28; constitutional remedies 29-30',
      'Equality 14-18; freedom 19-22; against exploitation 25-28; religion 23-24; cultural and educational 32; constitutional remedies 29-30',
      'Equality 19-22; freedom 14-18; against exploitation 23-24; religion 25-28; cultural and educational 29-30; constitutional remedies 32',
      'Equality 14-18; freedom 19-22; against exploitation 23-24; religion 29-30; cultural and educational 25-28; constitutional remedies 32',
    ], answer: 0, explain: 'Option (0) is the ladder exactly as Part III prints it. Option (1) recites the whole span Articles 12-35 as if equality owned it and shuffles the rest; option (2) swaps exploitation with religion and strands remedies at 29-30; option (3) swaps equality with freedom; option (4) swaps the religion and cultural ranges. Only (0) keeps every right on its own rung.' },
    { q: 'A public official refuses to perform a duty that the law has clearly imposed on the office. Which writ fits the wrong?', options: [
      'habeas corpus, to test whether the official is lawfully detained',
      'prohibition, to halt the official mid-act',
      'mandamus, to command the public duty to be performed',
      'certiorari, to quash the official\u2019s past orders',
      'quo warranto, to ask by what title the office is held',
    ], answer: 2, explain: 'Mandamus is the command writ: it orders a public authority to do the duty the law makes it do, and refusal is precisely its target. Option (0) answers detention, which nobody alleges here; option (1) halts proceedings beyond jurisdiction before they finish; option (3) quashes an order already made; option (4) challenges the title to an office nobody disputes. The fit is (2) because the failure is a duty undone.' },
    { q: 'The fundamental duties entered the constitution how?', options: [
      'as Part III at commencement, enforceable like the rights',
      'as Part IV directives, non-justiciable from the beginning',
      'as Part IVA by the 86th Amendment, eleven duties at once',
      'as Part IVA added by the 42nd Amendment on the Swaran Singh Committee\u2019s advice, ten duties first',
      'as Article 300A, converted from a right by the 44th Amendment',
    ], answer: 3, explain: 'The duties are the constitution\u2019s youngest register: the 42nd Amendment, 1976, created Part IVA on the Swaran Singh Committee\u2019s report with ten duties, and the eleventh came later by the 86th. Option (0) confuses duties with rights; option (1) confuses them with the directives of Part IV; option (2) reverses the amendment order and inflates the first census; option (4) belongs to property, not duties. Hence (3).' },
    { q: 'Which sentence states Article 37\u2019s double character correctly?', options: [
      'the directives are non-justiciable, yet fundamental in the governance of the country, and the state must apply them in making laws',
      'the directives are enforceable through Article 32 like the rights',
      'the directives are mere pieties with no constitutional status at all',
      'the directives override the fundamental rights whenever they conflict',
      'the directives bind the courts alone, not the legislature or the executive',
    ], answer: 0, explain: 'Article 37 does two things in one breath: it bars courts from enforcing the directives and still calls them fundamental in governance, with a duty on the state to apply them in law-making. Option (1) erases the bar; option (2) erases the weight; option (3) is the primacy claim Minerva Mills struck down; option (4) invents an audience the article never names. The double character is exactly (0).' },
    { q: 'Which sequence traces the rights-versus-directives conflict arc in the right order?', options: [
      'Minerva Mills struck the primacy clause first, then the 42nd inserted Article 31C, then Golaknath barred amendment',
      'Golaknath put the directives first, Minerva put the rights first, the 42nd balanced them',
      'Champakam Dorairajan put the directives first; Golaknath reversed it; Minerva inserted Article 31C',
      'the 42nd inserted Article 31C; Champakam narrowed it; Kesavananda restored primacy',
      'Champakam put the rights first; the 25th Amendment inserted Article 31C; Kesavananda narrowed it; the 42nd tried primacy; Minerva struck the primacy clause and affirmed the harmony doctrine',
    ], answer: 4, explain: 'The arc opens with rights prevailing in Champakam Dorairajan, 1951, and closes with balance in Minerva Mills, 1980. Option (0) reverses the whole order; option (1) misassigns both verdicts and invents a 42nd balance; option (2) flips the Champakam result and credits Article 31C to the wrong station; option (3) scrambles authorship and outcome alike. Only (4) keeps every station in sequence.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on rights, duties and directives', sets: [
    { level: 'L1', questions: [
      { q: 'Name the three Parts of the constitution this lesson visits, and give the article span of each.', solution: [
        'Split the question by register: the rights register, the duties register and the directions register.',
        'Take the rights register first: Part III spans Articles 12-35 and holds the six fundamental rights.',
        'Now, the duties register: Part IVA holds Article 51A, the single article of the fundamental duties.',
        'Check the directions register: Part IV spans Articles 36-51 and carries the directive principles.',
        'Hence the map reads Part III Articles 12-35, Part IVA Article 51A, Part IV Articles 36-51.',
      ], answer: 'Part III Articles 12-35; Part IVA Article 51A; Part IV Articles 36-51' },
      { q: 'List the five writs of Article 32 and say in one line what each orders.', solution: [
        'State the workshop first: Article 32 opens the Supreme Court to a citizen whose fundamental right is breached.',
        'Take the writs one at a time: habeas corpus orders the detained body produced so the court can test the detention itself.',
        'Now, the order-side writs: mandamus commands a public duty to be performed, and prohibition halts a lower body before it finishes what it has no power to try.',
        'Check the remaining pair: certiorari quashes an order made without jurisdiction, and quo warranto asks by what authority a public office is occupied.',
        'Hence the five writs run habeas corpus, mandamus, prohibition, certiorari and quo warranto — produce, do, stop, quash, explain.',
      ], answer: 'habeas corpus, mandamus, prohibition, certiorari, quo warranto' },
    ] },
    { level: 'L2', questions: [
      { q: 'Compute how many articles Part III holds from Articles 12-35.', solution: [
        'State the rule: a span counted inclusively from a to b holds (b − a) + 1 items, because both endpoint items sit inside.',
        'Take the gap first: 35 − 12 = 23, the number of steps between the first and the last article.',
        'Now, close the span: (35 − 12) + 1 = 24 — the closing article joins the count.',
        'Hence Part III holds 24 articles, and the six named rights occupy 18 of them.',
      ], answer: '24 articles in the span of Part III',
        figures: [{ caption: 'The span arithmetic of Part III: the inclusive count from 12 to 35', svg: pol6BSol1({ aria: 'Number line of articles 12 to 35 with the computation 35 minus 12 plus 1 equals 24 articles' }) }] },
      { q: 'State the three protections of Article 20 and name the abuse each blocks.', solution: [
        'Split the article by abuse: the three protections answer retroactive law, repeat prosecution and forced confession.',
        'Take the first: no conviction under ex post facto criminal law — no punishment for a deed that was innocent when done, and no heavier penalty than the one then prescribed.',
        'Now, the second: no double jeopardy — the state may not prosecute and punish a person twice for the same offence.',
        'Check the third: no compelled self-incrimination — an accused cannot be made a witness against himself.',
        'Hence Article 20 protects process rather than outcome: it fixes how the state may proceed even against the guilty.',
      ], answer: 'no ex post facto conviction; no double jeopardy; no compelled self-incrimination' },
      { q: 'Recount the fundamental duties census from 1976 to 2002.', solution: [
        'State the start: the 42nd Amendment, 1976, wrote the Swaran Singh Committee report into Part IVA as Article 51A, with ten duties.',
        'Now, the addition: the 86th Amendment, 2002, appended the eleventh duty — parents or guardians provide opportunities for education to their child or ward between the ages 6 to 14.',
        'Check the census arithmetic: 10 + 1 = 11 duties in one article of one part.',
        'Hence the register grew by exactly one, and the growth carried a school-age obligation into the constitution.',
      ], answer: 'ten duties from the 42nd Amendment of 1976; the eleventh from the 86th of 2002; 11 in all',
        figures: [{ caption: 'The duties census strip: the ten squares of 1976 and the eleventh square of 2002', svg: pol6BSol3({ aria: 'Strip of ten duty squares plus an eleventh accent square showing 10 plus 1 equals 11 duties' }) }] },
    ] },
    { level: 'L3', questions: [
      { q: 'Add the articles the six named rights occupy and reconcile the total with the Part III span.', solution: [
        'Split the span into rungs and count each: equality holds 5 articles from Articles 14-18, freedom holds 4 from Articles 19-22, exploitation holds 2 from Articles 23-24.',
        'Now, the remaining rungs: religion holds 4 from Articles 25-28, the cultural and educational pair holds 2 from Articles 29-30, and remedies is the single Article 32.',
        'Check the chain: 5 + 4 + 2 + 4 + 2 + 1 = 18 articles under the six named rights.',
        'Reconcile with the span: Part III holds 24 articles, so the named rights leave the scaffolding — the definitions at the door and the machinery at the far end.',
        'Hence the sum is 18 within a span of 24, and the difference is the constitution\u2019s framing, not a shortfall.',
      ], answer: '5 + 4 + 2 + 4 + 2 + 1 = 18 of the 24 articles of Part III',
        figures: [{ caption: 'The six-rights sum chain: five, four, two, four, two and one article per right, totalling 18', svg: pol6BSol2({ aria: 'Six boxes with article counts 5, 4, 2, 4, 2 and 1 chained by plus signs to a sum of 18' }) }] },
      { q: 'Exam-style (CUET): Match each directive of the Gandhian cluster to its article: livelihood, village panchayats, living wage, weaker sections, nutrition, cow protection.', solution: [
        'Sort the cluster by its subject: each Gandhian directive names a concrete social object the freedom movement organised around.',
        'Take the first pairs: livelihood belongs to Article 39, village panchayats to Article 40, and the living wage to Article 43.',
        'Now, the remaining pairs: weaker sections to Article 46, nutrition and the standard of living to Article 47, cow protection to Article 48.',
        'Check the logic of the sort: the object comes first in each directive — work, village, wage, section, food, cattle — and the article follows the object.',
        'Hence the mapping runs Article 39 livelihood, Article 40 panchayats, Article 43 living wage, Article 46 weaker sections, Article 47 nutrition, Article 48 cow protection.',
      ], answer: 'Article 39 livelihood; Article 40 village panchayats; Article 43 living wage; Article 46 weaker sections; Article 47 nutrition; Article 48 cow protection' },
      { q: 'Reconstruct the arrest safeguards of Article 22 that protect a person taken into custody.', solution: [
        'Split the protection into what must be told, what must happen and what must be available.',
        'Take the telling: the arrested person must be informed of the grounds of arrest as soon as may be.',
        'Now, the happening: the person must be produced before the nearest magistrate without avoidable delay and cannot be detained beyond the magistrate\u2019s authority.',
        'Check the availability: consultation with, and defence by, a legal practitioner of choice must be permitted.',
        'Hence Article 22 guards the first hours of custody — the stage at which liberty is most easily lost.',
      ], answer: 'grounds told; produced before the nearest magistrate without avoidable delay; counsel of choice; no detention beyond the magistrate\u2019s authority' },
    ] },
    { level: 'L4', questions: [
      { q: 'Exam-style (UPSC GS2): The directive principles are "fundamental in the governance of the country" yet no court can enforce them. Discuss with reference to Article 37.', solution: [
        'State the paradox plainly: Article 37 gives the directives constitutional weight without judicial teeth.',
        'Take the weight: fundamental in governance makes the directives a standing test of state policy — a government that ignores them must answer politically.',
        'Now, the limit: non-justiciability means no court can order a directive into force, so the citizen cannot sue the state into building what a directive asks.',
        'Check both halves together: the rights pan of the balance can be litigated, the directives pan cannot, yet the same Article 37 bridge holds the state to account in the political arena.',
        'Hence the correct reading is complement, not hierarchy: the directives steer where the rights do not reach, and the courts police the rights, not the directives.',
      ], answer: 'Article 37 makes the directives fundamental in governance and a duty of the state, while keeping them non-justiciable — political force without judicial force' },
      { q: 'Exam-style (CUET): Place each amendment with what it did: the 42nd and the duties, the 86th and the eleventh duty, the 44th and property.', solution: [
        'Sort the three amendments by register: duties, duties again, and property.',
        'Take the first: the 42nd Amendment, 1976, created Part IVA and Article 51A with ten duties from the Swaran Singh Committee report.',
        'Now, the second: the 86th Amendment, 2002, added the eleventh duty on education between the ages 6 to 14 — and inserted Article 21A on the rights side.',
        'Check the third: the 44th Amendment, 1978, removed property from the freedoms of Article 19 and rehoused it as a legal right in Article 300A.',
        'Hence 1976 builds the duties, 2002 extends them, and 1978 demotes property — three amendments, three registers.',
      ], answer: '42nd of 1976: ten duties; 86th of 2002: the eleventh duty and Article 21A; 44th of 1978: property to Article 300A' },
      { q: 'Exam-style (UPSC GS2): Trace the conflict arc between the fundamental rights and the directive principles from Champakam Dorairajan to Minerva Mills, and state the doctrine at which it ends.', solution: [
        'Place the start: Champakam Dorairajan, 1951, put the rights first — a directive could not override a fundamental right.',
        'Now, the counter-move: Golaknath, 1967, barred parliament from amending the rights, and the 25th Amendment answered by inserting Article 31C to shield laws carrying the directives.',
        'Check the narrowing: Kesavananda let Article 31C survive but cut its width, and the 42nd Amendment tried primacy for every directive — a claim too wide to stand.',
        'Take the end: Minerva Mills, 1980, struck the primacy clause and affirmed the harmony doctrine — the rights and the directives are complementary, neither defeating the other.',
        'Hence the arc runs rights-first, amendment barred, shield inserted, shield narrowed, primacy attempted, balance affirmed.',
      ], answer: 'Champakam 1951 rights-first; Golaknath 1967; Article 31C by the 25th; Kesavananda narrowed it; the 42nd tried primacy; Minerva 1980 struck the clause and affirmed the harmony doctrine' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate the placement of the uniform civil code as a directive under Article 44 rather than a right under Part III.', solution: [
        'Split the evaluation into what the placement buys and what it costs.',
        'Take the purchase: placing the uniform civil code in Part IV lets the state pursue legal uniformity by persuasion and legislation, without a court ordering any community\u2019s personal law to change overnight.',
        'Now, the cost: non-justiciability means no citizen can sue for the code\u2019s arrival, so Article 44 waits on legislative will — Article 37\u2019s political force is the only force it has.',
        'Check the counterfactual: as a fundamental right the code would be litigable at once, but it would convert every personal-law dispute into a constitutional confrontation.',
        'Hence the placement is a deliberate price: Article 44 keeps the goal alive and the transition political.',
      ], answer: 'Article 44 in Part IV keeps the code a goal the state must move toward politically, not a claim a court can enforce today' },
      { q: 'Exam-style (CUET): Defend Ambedkar\u2019s description of Article 32 as the heart and soul of the constitution, using the five writs as your evidence.', solution: [
        'State the claim: a right without a remedy is a promise, so the enforcement article is the constitution\u2019s beating organ.',
        'Take the evidence writ by writ: habeas corpus makes liberty testable, mandamus makes refusal answerable, and prohibition with certiorari keeps subordinate bodies inside their powers.',
        'Now, the fifth: quo warranto keeps public office from being occupied without title — the writs police the state, not only the citizen\u2019s enemies.',
        'Check the date: Ambedkar said it on 9 December 1948, while the drafting was live, so the phrase was a design argument rather than a retrospective flourish.',
        'Hence the five writs are the mechanism and Article 32 is the door; without the door the rest of Part III is decoration.',
      ], answer: 'the five writs make every other right enforceable, which is why Article 32 is the heart and soul' },
    ] },
    { level: 'L6', questions: [
      { q: 'Design a one-glance revision card for this lesson: the six rights with ranges, the six freedoms, the three protections, the five writs and the duties census.', solution: [
        'Set the card in five rows, one fact family per row.',
        'Take row one: the six rights with ranges — equality Articles 14-18, freedom Articles 19-22, exploitation Articles 23-24, religion Articles 25-28, cultural and educational Articles 29-30, remedies Article 32.',
        'Now, rows two and three: the six freedoms of Article 19 under reasonable restrictions, and the three protections of Article 20 — no ex post facto conviction, no double jeopardy, no compelled self-incrimination.',
        'Check rows four and five: the five writs of Article 32 — habeas corpus, mandamus, prohibition, certiorari, quo warranto — and the duties census 10 + 1 = 11 under Article 51A.',
        'Hence the card carries the lesson\u2019s whole skeleton in five rows, and each row can be rebuilt from the one above it.',
      ], answer: 'six ranges, six freedoms, three protections, five writs, 10 + 1 = 11 duties' },
      { q: 'Reconstruct the harmony doctrine as a theorem: state it, derive it from Article 37 and Minerva Mills, and defend it against a rights-first reading.', solution: [
        'State the theorem: the fundamental rights and the directive principles are complementary — together they form the standard the courts and legislatures must both honour, and neither part is meant to defeat the other.',
        'Derive the first half from Article 37: non-justiciable yet fundamental in the governance of the country means the directives carry constitutional weight that courts must respect when reading the rights.',
        'Now, derive the second half from the case law: Minerva Mills, 1980, struck the primacy clause that would have made every directive override the rights, and affirmed the balance as the design.',
        'Defend against the rights-first reading: Champakam Dorairajan, 1951, did hold that a directive cannot override a right, but supremacy for the rights is not the converse — a state ignoring every directive would starve the very liberties it claims to protect.',
        'Hence the doctrine survives because both halves fail alone: rights without directions protect only the present, directions without rights promise only the future, and the constitution wants both.',
      ], answer: 'the harmony doctrine: the rights and the directives are complementary, and neither defeats the other' },
    ] },
  ] },
]

export const lessonPol602: Lesson = {
  id: 'pol-rights-duties-directives',
  number: '6.2',
  title: 'Rights, Duties and the Directive Principles',
  concepts: [
    'Part III the fundamental rights',
    'the six rights and their articles',
    'the writs of Article 32',
    'Part IVA the fundamental duties',
    'Part IV the directive principles',
    'Article 44 the uniform civil code',
    'the harmony doctrine',
  ],
  objectives: [
    'Recite the six fundamental rights with their article ranges and the guarantee each carries.',
    'Run the five writs of Article 32 to fact patterns and say why Ambedkar called the article the heart and soul.',
    'Track property out of the freedom list to Article 300A and the emergency exceptions of Articles 358 and 359.',
    'Recount the fundamental duties census: the 42nd Amendment ten, the 86th Amendment eleventh, the 1946 inspiration and the 1999 map.',
    'Sort the directive clusters, hold Article 37\u2019s double character, and place the uniform civil code debate.',
    'Reconstruct the conflict arc from Champakam Dorairajan to Minerva Mills and state the harmony doctrine.',
  ],
  prerequisites: ['pol-rights-and-citizenship', 'pol-constitution-making-features'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:ncert-caw'],
  blocks: pol6BBlocks,
}
