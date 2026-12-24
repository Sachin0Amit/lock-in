import type { Lesson } from '../../../src/data/library/types'

/**
 * Political Science — chapter 6 "The Indian Constitution" (EXAM-GAP LANE RUN 48,
 * RELAUNCH 2). Seat D owns lesson 6.4 'The Amendments’ Census' only.
 *
 * STAGING LAW (this relaunch): the skeleton went to disk FIRST, then the
 * blocks landed tranche by tranche — a compiling partial file beats a
 * crashed write. The orchestrator builds the verify engine; this seat
 * authors the lesson part only. TRANCHE LOG: 1 skeleton + helpers; 2 the
 * theory sections with Figures F1 and F2; 3 Figures F3-F5, the landmark
 * table, the recent register, the 106th and 107th, the formula cards;
 * 4 the quiz, the fifteen exercises with solution figures S1-S3, close.
 *
 * PALETTE LAW (seat D): warm vivid hexes only — structure green #16a34a,
 * primary ink #166534, mid #65a30d, teal strokes #0d9488, teal ink #0f766e,
 * connectors amber #d97706, accent orange #ea580c, refusal red #dc2626,
 * panels #fef3c7/#ffedd5, separators #fcd34d, faint #5eead4, white #ffffff.
 * NO blue, indigo or violet; NONE of the retired muted set. Strokes >= 1.2px.
 * Every <text> carries the white paint-order halo. SVG text is PLAIN (no
 * $...$, no LaTeX, no caret); minus in SVG text is U+2212. Helpers carry the
 * seat-D prefix (c6D, f6D, pol6D*) so the assembler can keep them beside
 * pol5X/pol6A..C without collision.
 *
 * THE CENSUS LAW: the amendment count stands at 107 amendment acts
 * (verified 2026-12-25). No other precise count or date enters the file
 * beyond the pinned register this contract carries.
 */

const c6D = { green: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', panelA: '#fef3c7', panelB: '#ffedd5', sep: '#fcd34d', dots: '#5eead4', white: '#ffffff' }
const f6D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6D = (n: number) => Math.round(n * 100) / 100

const pol6DTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6D.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6D(x)}" y="${r6D(y)}" font-family="${f6D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6DLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6D.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6D(x1)}" y1="${r6D(y1)}" x2="${r6D(x2)}" y2="${r6D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6DDot = (x: number, y: number, color: string = c6D.ink, r = 4.5) =>
  `<circle cx="${r6D(x)}" cy="${r6D(y)}" r="${r}" fill="${color}"/>`

const pol6DRect = (x: number, y: number, w: number, h: number, fill: string = c6D.white, stroke: string = c6D.ink, sw = 1.6, rad = 0) =>
  `<rect x="${r6D(x)}" y="${r6D(y)}" width="${r6D(w)}" height="${r6D(h)}" rx="${r6D(rad)}" ry="${r6D(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6DArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6D.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6DLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6D(x2)},${r6D(y2)} ${r6D(bx + px)},${r6D(by + py)} ${r6D(bx - px)},${r6D(by - py)}" fill="${color}"/>`
}

const pol6DBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r6D(x)}" cy="${r6D(y)}" r="9.5" fill="${c6D.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol6DTxt(x, y + 4, n, 11, c6D.ink, 'middle', '700')

const pol6DSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure F1 — the three routes decision flow
const pol6DFig1 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(400, 26, 'The three routes to constitutional change', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 44, 'the first sorting question: what is being touched?', 10.5, P.mid)
  b += pol6DRect(280, 58, 240, 38, P.panelA, P.amber, 1.8, 8)
  b += pol6DTxt(400, 74, 'a proposal to change', 11.5, P.tealInk, 'middle', '700')
  b += pol6DTxt(400, 90, 'the Constitution', 11.5, P.tealInk, 'middle', '700')
  b += pol6DArrow(400, 96, 400, 112, P.amber, 2.2)
  b += pol6DLine(148, 112, 652, 112, P.mid, 1.6)
  b += pol6DArrow(148, 112, 148, 130, P.teal, 2)
  b += pol6DArrow(400, 112, 400, 130, P.green, 2)
  b += pol6DArrow(652, 112, 652, 130, P.amber, 2)
  const panels = [
    {
      x: 30, ring: P.teal, title: 'outside Article 368', tcol: P.tealInk,
      lines: ['an ordinary bill, a simple', 'majority in each House', 'new states (Articles 2 to 4),', 'citizenship, salaries and', 'allowances: the light track'],
    },
    {
      x: 282, ring: P.green, title: 'the Article 368 body', tcol: P.ink,
      lines: ['the special majority: majority', 'of total membership plus', 'two-thirds present and voting', 'then the President’s assent', 'the general run of amendments'],
    },
    {
      x: 534, ring: P.amber, title: 'the federal items', tcol: P.amber,
      lines: ['the special majority plus', 'ratification by half the', 'state legislatures: the', 'union-state balance cannot', 'move without them'],
    },
  ]
  panels.forEach((p, i) => {
    b += pol6DRect(p.x, 130, 236, 122, P.white, p.ring, 2)
    b += pol6DBadge(p.x + 22, 152, String(i + 1), p.ring)
    b += pol6DTxt(p.x + 118, 157, p.title, 10.5, p.tcol, 'middle', '700')
    p.lines.forEach((l, j) => b += pol6DTxt(p.x + 118, 176 + j * 15, l, 10, j === p.lines.length - 1 ? P.mid : P.ink))
  })
  b += pol6DTxt(400, 270, 'the federal list is short and closed: the President’s election (Articles 54 and 55), the extent of', 10, P.ink)
  b += pol6DTxt(400, 284, 'executive power (Articles 73 and 162), the judiciary chapters, the Seventh Schedule, the states’', 10, P.ink)
  b += pol6DTxt(400, 298, 'representation (Articles 80 and 81 with the Fourth Schedule) and Article 368 itself', 10, P.ink)
  return pol6DSvg(800, 306, aria, b)
}

// Figure F2 — the 107-act century strip with the landmarks seated
const pol6DFig2 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(450, 26, 'One register, 107 acts: the century strip, 1951 to 2026', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(450, 44, 'the amendment acts arrive in waves; the landmark acts are seated on the spine', 10.5, P.mid)
  const legends = [
    { x: 110, label: 'tuning the new text', c: P.panelA, ring: P.teal },
    { x: 310, label: 'the power decade', c: P.panelB, ring: P.amber },
    { x: 490, label: 'representation and the local turn', c: P.panelA, ring: P.teal },
    { x: 730, label: 'the social turn', c: P.panelB, ring: P.amber },
  ]
  legends.forEach((l) => {
    b += pol6DRect(l.x, 56, 14, 14, l.c, l.ring, 1.2, 3)
    b += pol6DTxt(l.x + 20, 67, l.label, 10, P.mid, 'start')
  })
  b += pol6DRect(60, 86, 240, 18, P.panelA, P.sep, 1.2, 4)
  b += pol6DRect(302, 86, 49, 18, P.panelB, P.sep, 1.2, 4)
  b += pol6DRect(414, 86, 176, 18, P.panelA, P.sep, 1.2, 4)
  b += pol6DRect(726, 86, 114, 18, P.panelB, P.sep, 1.2, 4)
  b += pol6DLine(50, 150, 850, 150, P.ink, 2.4)
  const marks = [
    { x: 60, ring: P.teal, act: 'the 1st', yr: '1951', above: true },
    { x: 112, ring: P.teal, act: 'the 7th', yr: '1956', above: false },
    { x: 268, ring: P.amber, act: 'the 24th, 25th, 26th', yr: '1971', above: false },
    { x: 320, ring: P.amber, act: 'the 42nd', yr: '1976', above: true },
    { x: 341, ring: P.amber, act: 'the 44th', yr: '1978', above: false },
    { x: 414, ring: P.teal, act: 'the 52nd', yr: '1985', above: true },
    { x: 455, ring: P.teal, act: 'the 61st', yr: '1989', above: false },
    { x: 486, ring: P.teal, act: 'the 73rd, 74th', yr: '1992', above: true },
    { x: 590, ring: P.teal, act: 'the 86th', yr: '2002', above: false },
    { x: 736, ring: P.amber, act: 'the 101st', yr: '2016', above: true },
    { x: 767, ring: P.amber, act: 'the 103rd', yr: '2019', above: false },
    { x: 809, ring: P.amber, act: 'the 106th', yr: '2023', above: true },
    { x: 840, ring: P.amber, act: 'the 107th', yr: '2026', above: false },
  ]
  marks.forEach((m) => {
    b += pol6DDot(m.x, 150, m.ring, 5)
    if (m.above) {
      b += pol6DLine(m.x, 145, m.x, 132, P.sep, 1.4)
      b += pol6DTxt(m.x, 108, m.yr, 10.5, P.mid)
      b += pol6DTxt(m.x, 124, m.act, 10.5, P.ink, 'middle', '700')
    } else {
      b += pol6DLine(m.x, 155, m.x, 168, P.sep, 1.4)
      b += pol6DTxt(m.x, 182, m.act, 10.5, P.ink, 'middle', '700')
      b += pol6DTxt(m.x, 196, m.yr, 10.5, P.mid)
    }
  })
  b += pol6DTxt(450, 228, 'the register stands at 107 amendment acts (verified 2026-12-25), from the 1st of 1951 to the 107th of 2026', 11, P.tealInk, 'middle', '700')
  b += pol6DTxt(450, 250, 'twenty-three landmarks are seated above; the quiet acts between them keep the text serviced', 10.5, P.mid)
  b += pol6DTxt(450, 270, 'the two ends bracket the story: the 1st’s Ninth Schedule and the 107th’s delimitation freeze', 10.5, P.mid)
  return pol6DSvg(900, 284, aria, b)
}

// Figure F3 — the 42nd-then-44th see-saw
const pol6DFig3 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(400, 26, 'The 42nd pushes, the 44th answers: the see-saw, 1976 to 1978', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 44, 'route two used in both directions — the same special majority as crowbar, then as repair kit', 10.5, P.mid)
  b += pol6DRect(40, 60, 330, 218, P.panelB, P.ink, 1.8, 8)
  b += pol6DTxt(205, 82, 'the 42nd of 1976: four pushes', 11.5, P.amber, 'middle', '700')
  const left = [
    'the Preamble gains socialist,',
    'secular and integrity',
    'Part IVA: the fundamental duties',
    'Article 31C extended far beyond',
    'the 25th’s original ground',
    'Article 368: the no-limitation',
    'clauses bolted in',
  ]
  left.forEach((l, j) => b += pol6DTxt(58, 104 + j * 15, l, 10.2, P.ink, 'start'))
  b += pol6DRect(430, 60, 330, 218, P.panelA, P.ink, 1.8, 8)
  b += pol6DTxt(595, 82, 'the 44th of 1978: the answers', 11.5, P.teal, 'middle', '700')
  const right = [
    'property: a legal right under',
    'Article 300A, no longer fundamental',
    'Articles 20 and 21: never',
    'suspendable in an Emergency',
    'the emergency safeguards: written',
    'Cabinet advice, armed rebellion,',
    'short-fuse parliamentary approval',
  ]
  right.forEach((l, j) => b += pol6DTxt(448, 104 + j * 15, l, 10.2, P.ink, 'start'))
  b += pol6DArrow(372, 170, 428, 170, P.amber, 2.4)
  b += pol6DLine(140, 320, 660, 320, P.ink, 3)
  b += `<polygon points="400,322 378,364 422,364" fill="${P.mid}" stroke="${P.ink}" stroke-width="1.4"/>`
  b += pol6DTxt(240, 342, 'the crowbar: 1976', 10.5, P.amber, 'middle', '700')
  b += pol6DTxt(560, 342, 'the repair kit: 1978', 10.5, P.teal, 'middle', '700')
  b += pol6DTxt(400, 390, 'the Preamble words and the duties stayed; the 31C extension and the no-limitation clauses did not', 10.5, P.mid)
  return pol6DSvg(800, 400, aria, b)
}

// Figure F4 — the 73rd/74th local-government architecture
const pol6DFig4 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(400, 26, 'The local-government architecture of 1992: the 73rd and the 74th', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 44, 'two parts and two schedules give the panchayats and the municipalities a constitutional floor', 10.5, P.mid)
  b += pol6DRect(60, 66, 320, 150, P.white, P.green, 2.2, 8)
  b += pol6DTxt(220, 90, 'Part IX: the panchayats', 11.5, P.ink, 'middle', '700')
  const nine = [
    'the 73rd Amendment, 1992',
    'a constitutional floor for rural',
    'local bodies: the gram sabha,',
    'direct elections, reserved seats,',
    'and devolution by law',
  ]
  nine.forEach((l, j) => b += pol6DTxt(220, 112 + j * 17, l, 10.2, j === 0 ? P.mid : P.ink))
  b += pol6DRect(420, 66, 320, 150, P.white, P.teal, 2.2, 8)
  b += pol6DTxt(580, 90, 'Part IXA: the municipalities', 11.5, P.ink, 'middle', '700')
  const nineA = [
    'the 74th Amendment, 1992',
    'a constitutional floor for urban',
    'local bodies: nagar panchayats,',
    'municipal councils, corporations,',
    'and seats decided by election',
  ]
  nineA.forEach((l, j) => b += pol6DTxt(580, 112 + j * 17, l, 10.2, j === 0 ? P.mid : P.ink))
  b += pol6DRect(90, 240, 260, 60, P.panelA, P.sep, 1.6, 8)
  b += pol6DTxt(220, 262, 'the Eleventh Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(220, 281, '29 subjects for the panchayats', 10.2, P.tealInk)
  b += pol6DRect(450, 240, 260, 60, P.panelB, P.sep, 1.6, 8)
  b += pol6DTxt(580, 262, 'the Twelfth Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(580, 281, '18 subjects for the municipalities', 10.2, P.tealInk)
  b += pol6DArrow(220, 302, 330, 318, P.green, 2)
  b += pol6DArrow(580, 302, 470, 318, P.teal, 2)
  b += pol6DRect(300, 320, 200, 44, P.panelA, P.ink, 1.8, 8)
  b += pol6DTxt(400, 340, '29 + 18 = 47', 12.5, P.ink, 'middle', '700')
  b += pol6DTxt(400, 356, 'the local-subject census', 10, P.mid)
  b += pol6DTxt(400, 390, 'one storey added to the Constitution in 1992, two schedules of subjects under it', 10.5, P.mid)
  return pol6DSvg(800, 400, aria, b)
}

// Figure F5 — the 106th-to-107th relay
const pol6DFig5 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(450, 26, 'The 106th-to-107th relay: from assent to the 2051 horizon', 13.5, P.ink, 'middle', '700')
  b += pol6DTxt(450, 44, 'the reservation is law; the delimitation sets when its one-third seats operate', 10.5, P.mid)
  b += pol6DLine(110, 100, 540, 100, P.teal, 1.4)
  b += pol6DLine(110, 100, 110, 106, P.teal, 1.4)
  b += pol6DLine(540, 100, 540, 106, P.teal, 1.4)
  b += pol6DTxt(325, 92, 'the 106th’s path', 10.5, P.teal, 'middle', '700')
  b += pol6DLine(80, 170, 820, 170, P.ink, 2.4)
  const nodes = [
    { x: 130, ring: P.teal, top: true, date: '20 Sep 2023', event: 'the Lok Sabha passes' },
    { x: 260, ring: P.teal, top: false, date: '21 Sep 2023', event: 'the Rajya Sabha passes' },
    { x: 390, ring: P.teal, top: true, date: '28 Sep 2023', event: 'presidential assent' },
    { x: 520, ring: P.teal, top: false, date: '16 Apr 2026', event: 'the act commences' },
    { x: 680, ring: P.amber, top: true, date: 'the delimitation', event: 'boundaries on the 2011 census' },
    { x: 800, ring: P.amber, top: false, date: '2051', event: 'the freeze horizon' },
  ]
  nodes.forEach((n, i) => {
    b += pol6DDot(n.x, 170, n.ring, 5.5)
    if (i < nodes.length - 1) b += pol6DArrow(n.x + 14, 170, nodes[i + 1].x - 14, 170, P.amber, 2)
    if (n.top) {
      b += pol6DLine(n.x, 164, n.x, 146, P.sep, 1.4)
      b += pol6DTxt(n.x, 136, n.date, 10.5, P.ink, 'middle', '700')
      b += pol6DTxt(n.x, 121, n.event, 9.8, P.mid)
    } else {
      b += pol6DLine(n.x, 176, n.x, 194, P.sep, 1.4)
      b += pol6DTxt(n.x, 208, n.date, 10.5, P.ink, 'middle', '700')
      b += pol6DTxt(n.x, 223, n.event, 9.8, P.mid)
    }
  })
  b += pol6DLine(660, 240, 830, 240, P.amber, 1.4)
  b += pol6DLine(660, 234, 660, 240, P.amber, 1.4)
  b += pol6DLine(830, 234, 830, 240, P.amber, 1.4)
  b += pol6DTxt(745, 256, 'the 107th’s horizon', 10.5, P.amber, 'middle', '700')
  b += pol6DTxt(450, 300, 'the one-third seats become operative after the coming delimitation — the reservation’s operational path', 10.5, P.mid)
  b += pol6DTxt(450, 320, 'the statewise seat-distribution freeze on the 1971 census runs to 2051: the 1971 freeze runs 80 years', 10.5, P.mid)
  return pol6DSvg(900, 336, aria, b)
}

// Solution figure S1 — the two-thirds arithmetic, both limbs on bars
const pol6DSol1 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(280, 24, 'Both limbs on bars: 400 total, 300 present and voting', 12, P.ink, 'middle', '700')
  b += pol6DTxt(280, 42, 'the bill must clear both; the higher limb binds', 10, P.mid)
  b += pol6DTxt(60, 66, 'the total-membership limb: 400 seats', 10, P.ink, 'start')
  b += pol6DRect(60, 72, 440, 28, P.white, P.ink, 2, 4)
  b += pol6DLine(281.1, 64, 281.1, 108, P.orange, 2.4)
  b += pol6DTxt(281.1, 118, '201 ayes needed', 10, P.orange, 'middle', '700')
  b += pol6DTxt(60, 146, 'the present-and-voting limb: 300 members voting', 10, P.ink, 'start')
  b += pol6DRect(60, 152, 330, 28, P.panelA, P.amber, 1.6, 4)
  b += pol6DLine(280, 144, 280, 188, P.teal, 2.4)
  b += pol6DTxt(280, 198, '200 ayes needed', 10, P.teal, 'middle', '700')
  b += pol6DTxt(280, 226, 'both limbs must clear: the effective floor is 201 ayes', 11, P.ink, 'middle', '700')
  b += pol6DTxt(280, 246, 'with 330 present and voting, the two-thirds limb asks for 220 and binds instead', 10, P.mid)
  return pol6DSvg(560, 258, aria, b)
}

// Solution figure S2 — the 29 + 18 = 47 census
const pol6DSol2 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(280, 24, 'The local-subject census', 12, P.ink, 'middle', '700')
  b += pol6DTxt(280, 42, 'the Eleventh Schedule plus the Twelfth Schedule, both 1992', 10, P.mid)
  b += pol6DRect(40, 70, 220, 90, P.panelA, P.green, 2, 8)
  b += pol6DTxt(150, 96, 'the Eleventh Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(150, 114, 'the panchayats — Part IX', 10.2, P.mid)
  b += pol6DTxt(150, 138, '29 subjects', 12, P.green, 'middle', '700')
  b += pol6DTxt(290, 124, '+', 18, P.amber, 'middle', '700')
  b += pol6DRect(320, 70, 220, 90, P.panelB, P.teal, 2, 8)
  b += pol6DTxt(430, 96, 'the Twelfth Schedule', 11, P.ink, 'middle', '700')
  b += pol6DTxt(430, 114, 'the municipalities — Part IXA', 10.2, P.mid)
  b += pol6DTxt(430, 138, '18 subjects', 12, P.teal, 'middle', '700')
  b += pol6DArrow(150, 164, 230, 190, P.green, 2)
  b += pol6DArrow(430, 164, 350, 190, P.teal, 2)
  b += pol6DRect(180, 192, 220, 40, P.white, P.ink, 1.8, 8)
  b += pol6DTxt(290, 217, '29 + 18 = 47', 12.5, P.ink, 'middle', '700')
  return pol6DSvg(560, 240, aria, b)
}

// Solution figure S3 — the 106th date chain
const pol6DSol3 = ({ aria }: { aria: string }): string => {
  const P = c6D
  let b = ''
  b += pol6DTxt(280, 24, 'The 106th’s September chain, 2023', 12, P.ink, 'middle', '700')
  b += pol6DLine(50, 100, 510, 100, P.ink, 2.4)
  const stops = [
    { x: 90, ring: P.teal, date: '20 Sep 2023', event: 'the Lok Sabha' },
    { x: 190, ring: P.teal, date: '21 Sep 2023', event: 'the Rajya Sabha' },
    { x: 290, ring: P.teal, date: '28 Sep 2023', event: 'the assent' },
    { x: 460, ring: P.amber, date: '16 Apr 2026', event: 'commencement' },
  ]
  stops.forEach((s, i) => {
    b += pol6DDot(s.x, 100, s.ring, 5)
    if (i < stops.length - 1) {
      const long = i === stops.length - 2
      b += pol6DLine(s.x + 10, 100, stops[i + 1].x - 10, 100, long ? P.amber : P.teal, 2, long ? '4 4' : undefined)
    }
    b += pol6DTxt(s.x, 74, s.date, 10.5, P.ink, 'middle', '700')
    b += pol6DTxt(s.x, 124, s.event, 9.8, P.mid)
  })
  b += pol6DTxt(280, 156, 'assent to commencement: 2023 into 2026, with the delimitation ahead', 10, P.mid)
  return pol6DSvg(560, 170, aria, b)
}

const pol6DBlocks: Lesson['blocks'] = [
  { kind: 'para', text: 'A constitution that could never be changed would be a museum piece, and a constitution that could be changed by any afternoon’s majority would be no constitution at all. The Indian framers steered between those two rocks in Part XX of the text, where a single article — Article 368 — sets out the power of Parliament to amend the Constitution and the procedure for exercising it. Amendment is therefore not an attack on the constitution but one of its own procedures, written into the document the way the legislature and the courts are. The question this lesson keeps asking is a design question: how heavy did the framers make the door, and what have decades of pushing done to it?' },
  { kind: 'para', text: 'And it keeps a census, because the census is the headline fact. As of the verified register of 2026-12-25, the Constitution has been amended by 107 amendment acts, from the 1st Amendment Act of 1951 to the 107th of 2026. Twenty-three of those acts are landmark enough to earn a name and a one-line story in this lesson, and the rest keep the register running between them. Every number in this lesson is pinned to that verified register; nothing else is counted.' },
  { kind: 'callout', tone: 'insight', title: 'The census as a study tool', text: 'Reading 107 acts one by one would teach little; reading the twenty-three landmarks in order teaches almost everything. The acts cluster into a few plots — the early tuning of a new text, the emergency-era power struggle, the local-government architecture of 1992, and the social turn of the last decade. Learn the plots and the census holds together; learn the two-limb majority and every plot becomes checkable arithmetic.' },
  { kind: 'heading', text: 'Why the amending power is a design question' },
  { kind: 'para', text: 'Every written constitution must decide how tightly to bind its own future. Make the text too rigid and it fossilizes: the polity outgrows the document, and the document becomes an obstacle honoured in the breach. Make it too loose and it stops being higher law: each temporary majority rewrites the rules that were supposed to restrain it, and citizens can no longer rely on any guarantee for longer than one session of parliament. The amending clause is therefore the constitution’s own thermostat — the device that keeps the text neither frozen nor melting.' },
  { kind: 'para', text: 'The Indian design sits deliberately in the middle of the world’s range. It rejects the British extreme, where Parliament may remake any rule by an ordinary statute with no special procedure at all, and it rejects the American extreme, where an amendment routinely needs supermajorities at two levels of government. Article 368 instead asks for a heavier majority inside Parliament for most changes, and adds a federal gate only for the items that touch the union-state balance. The middle position is not an accident; it is the same balance the framers struck between flexibility and supremacy when they wrote the rest of the text — the making and the salient features are that story’s opening, and the basic-structure limit is its courtroom sequel, carried in the prerequisite lessons.' },
  { kind: 'para', text: 'One negative point belongs here, because examinations love it: the amending power under Article 368 is not a fresh constituent power. It is a power created and confined by the Constitution itself, exercised by ordinary institutions through a prescribed procedure. What that confinement amounts to in hard cases — whether the amending body can touch the text’s own foundations — was fought out in the case law your prerequisite lesson carried. This lesson’s census supplies the statutory record on which those cases sat: every act numbered below is a use of the power whose limits the courts were defining.' },
  { kind: 'heading', text: 'Article 368 and the special majority' },
  { kind: 'para', text: 'The engine of the article is a special majority, and it has two limbs that must both be cleared. An amendment bill may be introduced in either House of Parliament; there is no provision for a joint sitting, so each House must carry the bill on its own. To pass, the bill needs a majority of the total membership of each House — counted on the House’s full strength, whoever is absent or vacant — and, at the same division, a majority of not less than two-thirds of the members present and voting. Either limb alone is an ordinary event in parliamentary life; both together are the special majority.' },
  { kind: 'para', text: 'The two limbs pull in different directions, and that is the point of having both. The total-membership limb makes absence expensive: a faction cannot steal an amendment through a thinly attended sitting, because the absent seats still count against it. The present-and-voting limb makes abstention expensive in a different way, since the two-thirds is computed only on those who actually vote, so a party must put its members into the lobbies rather than merely keep them away from the other side. A bill that clears both has carried a real consensus of the House, not a procedural accident.' },
  { kind: 'callout', tone: 'definition', title: 'The special majority (Article 368)', text: 'An amendment bill must be passed in each House of Parliament by a majority of the total membership of that House and by a majority of not less than two-thirds of the members present and voting. Both limbs must be cleared in both Houses; where the thresholds differ, the effective floor is the higher one.' },
  { kind: 'equation', latex: '\\text{effective floor} = \\max\\left(\\left\\lfloor \\tfrac{N}{2} \\right\\rfloor + 1,\\ \\left\\lceil \\tfrac{2P}{3} \\right\\rceil\\right)', note: 'N is the total membership of the House and P the members present and voting; the bill must clear both limbs, so the binding threshold is the larger of the two.' },
  { kind: 'example', title: 'Illustration — the special majority in a hypothetical House', steps: [
    'Split the special majority into its two limbs: the total-membership limb and the present-and-voting limb.',
    'Take a hypothetical House with a total membership of 400, and suppose all 400 are present and voting.',
    'Now the total-membership limb: a majority of 400 is 201, since 200 is a tie and a tie is not a majority.',
    'So the present-and-voting limb: two-thirds of 400 present and voting is 266.67, which rounds up to 267 votes.',
    'Check which limb governs: the bill needs both, so the effective floor is the larger, 267.',
  ], answer: '267 votes in favour — the two-thirds limb governs when the House sits full' },
  { kind: 'para', text: 'Only after both Houses carry the bill does it go to the President; since the 24th Amendment of 1971 restored the amending power against the courts’ earlier narrowing, the President’s assent to a constitutional amendment bill follows the passage as part of the settled procedure rather than standing as a discretionary gate. The bill then becomes an amendment act, and the Constitution stands amended. Notice what the procedure does not contain: there is no referendum, no separate constituent assembly, and — for the general run of amendments — no consultation of the states at all. The weight sits entirely in the two-limb majority, which is why every argument about amendment in India is finally an argument about what that majority may do.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle: the two limbs', text: 'The single most-tested line of this lesson is the two-limb majority: majority of the total membership of each House plus two-thirds of the members present and voting. Write both limbs — a one-limb answer, plain two-thirds or plain half, scores half the point. The second most-tested line: an amendment bill cannot be decided at a joint sitting of the Houses; each House must pass it independently, which is why a hostile second chamber can hold up any amendment.' },
  { kind: 'heading', text: 'The three routes to change' },
  { kind: 'para', text: 'The first habit to build is that not every constitutional change runs through Article 368. The Constitution’s own text sends some changes down a lighter track, because what they alter is territorial or administrative rather than a redistribution of power. Figure F1 sorts any proposal by a single question — what is being touched? — and the answer routes it to one of three tracks. Once the sort is automatic, any act in the census can be filed in seconds.' },
  { kind: 'figure', caption: 'The three amendment routes as a decision flow: the simple-majority track outside Article 368, the special-majority body of the article, and the federal items that add ratification by half the state legislatures', svg: pol6DFig1({ aria: 'Decision flow sorting constitutional changes into three routes: simple majority outside Article 368, special majority, and special majority plus ratification by half the state legislatures' }) },
  { kind: 'list', marker: 'roman', items: [
    'Route one — the simple-majority track, outside Article 368 altogether: changes made by ordinary legislation, such as the creation of new states under Articles 2 to 4, citizenship, and salaries and allowances. These alter the text or its operation, but Article 368 does not govern them.',
    'Route two — the special-majority track of the Article 368 body: the general run of amendments, carried in each House by the two-limb majority and then assented to, with no reference to the states.',
    'Route three — the special majority plus ratification by half the state legislatures: the federal items, where the states must consent because the change would alter the union-state balance itself.',
  ] },
  { kind: 'para', text: 'The federal list of route three is worth memorising as a set, because it is short and closed. An amendment touching the election of the President (Articles 54 and 55), the extent of the executive power of the Union and the states (Articles 73 and 162), the chapters on the judiciary, the distribution of legislative power in the Seventh Schedule, the representation of states in Parliament (Articles 80 and 81, with the Fourth Schedule’s allocation), or Article 368 itself cannot pass without ratification by the legislatures of half the states. The ratification is a resolution of the state legislature, not an election; no time limit is prescribed for it. The logic is purely federal: these are the provisions on which the Union stands on the states or the states stand on the Union, and the partner in that arrangement is entitled to a voice before it is altered.' },
  { kind: 'callout', tone: 'warn', title: 'The classic error', text: 'Candidates routinely answer that every constitutional amendment needs the states’ ratification. That is wrong: the ratification limb of route three attaches only to the closed federal list. The 61st Amendment lowering the voting age, the 86th adding Article 21A and the 103rd’s economic-weakness quota all ran on route two — the special majority alone. Reserve route three for the President’s election, the extent of executive power, the judiciary chapters, the Seventh Schedule, the states’ representation and Article 368 itself.' },
  { kind: 'terms', items: [
    { term: 'special majority', def: 'The two-limb majority of Article 368: a majority of each House’s total membership plus two-thirds of the members present and voting, required in both Houses.' },
    { term: 'ratification', def: 'Route three’s federal gate: resolutions of the legislatures of half the states, required before the listed federal items can be amended.' },
    { term: 'simple-majority track', def: 'Route one: changes made by ordinary statute outside Article 368, such as new states under Articles 2 to 4, citizenship, and salaries and allowances.' },
    { term: 'the federal items', def: 'The short closed list — the President’s election, the extent of executive power, the judiciary chapters, the Seventh Schedule, the states’ representation and Article 368 itself — that cannot be amended without the states.' },
    { term: 'amendment act', def: 'The statute that results when an amendment bill has passed both Houses (and, where required, the states) and received the President’s assent; the census of this lesson counts these acts.' },
    { term: 'total membership', def: 'The full strength of a House, counted without regard to vacancies or absences; the first limb of the special majority runs on it.' },
    { term: 'present and voting', def: 'The members who actually vote on the division; the second limb’s two-thirds runs on this smaller, more honest number.' },
  ] },
  { kind: 'heading', text: 'The 42nd Amendment, 1976: the mini-constitution' },
  { kind: 'para', text: 'One act in the census is so large that commentators renamed it: the 42nd Amendment Act of 1976 is called the mini-constitution because in one stroke it remade parts of nearly every major institution. It came out of the Emergency years, when the executive wanted a text that could not be used to restrain it, and its breadth has never been matched. Reading the 42nd is reading the Constitution’s own list of its tender points, drawn up by the one actor with the votes to touch all of them at once.' },
  { kind: 'para', text: 'Four moves carry the label. The Preamble gained the words socialist, secular and integrity, tilting the text’s self-description toward the directive philosophy. A new Part IVA wrote fundamental duties for citizens into the Constitution, the mirror image of the fundamental rights. Article 31C — the 25th Amendment’s shield for legislation advancing the directive principles — was extended far beyond its original ground. And Article 368 itself was loaded with no-limitation clauses: the amending power was declared unlimited, and the validity of an amendment was withdrawn from judicial question.' },
  { kind: 'para', text: 'The scale was the message. A text that had taken a constituent assembly years of argument to agree was rewritten by a single session’s statute, by a government that could carry any division. The lesson the 42nd teaches is therefore not its content alone but its possibility: that the amendment route can be driven as a second constitution-making moment, with no partner and no gate. What happened next — in the courts and then in the 44th — is the other half of the story, and the reason this pair of acts is examined more than any other in the register.' },
  { kind: 'callout', tone: 'historical', title: 'Why “mini-constitution”', text: 'The name is the commentators’ shorthand for the act’s breadth of 1976: Preamble words, a new part for citizens’ duties, an extended shield for the directive principles, and self-protection clauses inside Article 368 — all in one statute. No other act in the register touches so many parts of the text at once. When a question names the mini-constitution, it means the 42nd.' },
  { kind: 'heading', text: 'The 44th Amendment, 1978: the correction' },
  { kind: 'para', text: 'The 44th Amendment Act of 1978 is the 42nd read backward, though not point for point. The first government after the Emergency used the same route-two majority to unwind the most dangerous of the pushes and to bolt new locks onto the text. Where the 42nd concentrated power, the 44th distributed it back — and the pair together is the strongest single demonstration that the amending power is a constitutional instrument and not a partisan weapon.' },
  { kind: 'para', text: 'The headline correction moves property down a tier. The right to property ceased to be a fundamental right and became a legal right under the new Article 300A, protected by ordinary law; the change closed the era in which property cases drove the amendment cycle. Alongside it, two articles were made non-suspendable: Articles 20 and 21 now stand even while an Emergency is in force, so the protections against conviction without law and against deprivation of life and personal liberty cannot be switched off by proclamation.' },
  { kind: 'para', text: 'The emergency architecture itself was rewired for safety. The safeguards written in 1978 include the written advice of the Cabinet before an Emergency is proclaimed, the replacement of internal disturbance by armed rebellion as the internal ground, and parliamentary approval renewed on a short fuse rather than granted for the long run. Each safeguard answers a specific abuse of the years that produced the 42nd, which is why the pair is best studied as one motion rather than two statutes. The see-saw diagram below lays the pushes against the answers.' },
  { kind: 'callout', tone: 'theorem', title: 'The pair as one motion', text: 'Study the 42nd and the 44th as a single see-saw. The Preamble’s new words and Part IVA’s duties from the 42nd stand to this day; the 31C extension was narrowed back toward the 25th’s original ground; the no-limitation clauses met the courts’ basic-structure line and the 44th’s rewiring. Figure F3 makes the exchange a single picture — a compact answer to any compare-the-two question.' },
  { kind: 'figure', caption: 'The 42nd-to-44th see-saw: the four pushes of 1976 against the corrections of 1978, with the words and duties standing and the extension and no-limitation clauses falling', svg: pol6DFig3({ aria: 'See-saw diagram with the 42nd Amendment pushes of 1976 on the left panel, the 44th Amendment answers of 1978 on the right panel, and a balance beam beneath' }) },
  { kind: 'heading', text: 'A century of amendments: the census at 107' },
  { kind: 'para', text: 'Set the register on one strip and the century becomes legible. From the 1st Amendment Act of 1951 — which added Article 31B and the Ninth Schedule and tightened the reasonable-restrictions clause — to the 107th of 2026, the acts arrive in waves rather than uniformly. The early decades tune a brand-new text; the middle decade fights over the amending power itself; the early 1990s build the local-government storey; the last years legislate social and fiscal design. Figure F2 seats the landmark acts on that spine.' },
  { kind: 'figure', caption: 'The 107-act century strip, 1951 to 2026, with the landmark acts seated on the spine and the register’s verified total of 107 amendment acts as end note', svg: pol6DFig2({ aria: 'Timeline strip of amendment acts from the 1st of 1951 to the 107th of 2026 with landmark acts seated above and below the spine and era bands' }) },
  { kind: 'para', text: 'The waves have a mechanical explanation. Amendments are expensive — a two-limb majority in both Houses, and a federal gate where the union-state balance is touched — so the cost is spent only on problems that ordinary legislation cannot solve. When a problem is constitutional in kind (the age of voting, the status of local bodies, the distribution of tax powers, the reservation of seats), an amendment appears; when it is merely political, ordinary statutes absorb it. The census at 107 is therefore not a score of instability but a record of the questions that, decade by decade, could only be answered by moving the text itself.' },
  { kind: 'para', text: 'Keep the census law in view: the register stands at 107 amendment acts as verified on 2026-12-25, and this lesson introduces no other count. Twenty-three acts earn landmark status in the table below; the remaining acts of the register are the quiet plumbing — extensions of reservation windows and schedule repairs — that keep the text serviced between the landmarks. A reader who can name the waves, the two-limb majority and the landmark twenty-three already carries most of the examinable census.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle: quoting the census', text: 'Quote the census exactly: 107 amendment acts, verified 2026-12-25, running from the 1st of 1951 to the 107th of 2026. Do not quote a different total from an older book — the register moves — and do not invent precision beyond the table’s twenty-three landmarks. If a question asks how many amendments there have been, the answer is 107 amendment acts; if it asks which matter most, answer from the landmark list in order.' },
  { kind: 'heading', text: 'The landmark acts, twenty-three in order' },
  { kind: 'para', text: 'The table below is the census’s backbone, and it rewards a particular way of reading: act, year, verb. Each row carries a number, a year and a single thing the act did, because that triple is what every examination wants and what memory actually holds. Read down the year column and the waves of Figure F2 reappear; read down the third column and the Constitution’s agenda decade by decade reappears. Twenty-three rows carry the whole story.' },
  { kind: 'table', caption: 'The landmark census: 23 amendment acts in order, from the 1st of 1951 to the 107th of 2026', head: ['Act', 'Year', 'What it did'], rows: [
    ['1st', '1951', 'Article 31B and the Ninth Schedule added; the reasonable-restrictions clause tightened'],
    ['7th', '1956', 'the states reorganised; the schedule map redrawn'],
    ['24th', '1971', 'the amending power restored after the courts’ narrowing'],
    ['25th', '1971', 'Article 31C: a shield for legislation advancing the directives'],
    ['26th', '1971', 'the privy purses and the princes’ privileges ended'],
    ['42nd', '1976', 'the mini-constitution: Preamble words, Part IVA duties, 31C extended, no-limitation clauses in Article 368'],
    ['44th', '1978', 'the correction: property a legal right under Article 300A; Articles 20 and 21 non-suspendable; the emergency safeguards'],
    ['52nd', '1985', 'the anti-defection law; the Tenth Schedule added'],
    ['61st', '1989', 'the voting age lowered from 21 to 18'],
    ['73rd', '1992', 'panchayats: Part IX and the Eleventh Schedule’s 29 subjects'],
    ['74th', '1992', 'municipalities: Part IXA and the Twelfth Schedule’s 18 subjects'],
    ['86th', '2002', 'Article 21A: free and compulsory education for ages 6 to 14'],
    ['91st', '2003', 'the Council of Ministers capped at 15% of the House'],
    ['97th', '2011', 'cooperatives: Article 43B and the right to form them'],
    ['99th', '2014', 'the NJAC for judicial appointments — struck down by the Court in 2015'],
    ['100th', '2015', 'the India-Bangladesh boundary treaty given effect'],
    ['101st', '2016', 'the GST: Articles 246A, 269A and 279A; act September 2016, regime live 1 July 2017'],
    ['102nd', '2018', 'the NCBC raised to constitutional status'],
    ['103rd', '2019', 'the 10% EWS quota: Articles 15(6) and 16(6)'],
    ['104th', '2020', 'the SC/ST reservation extended; the Anglo-Indian nominated seats ended'],
    ['105th', '2021', 'the states’ power to identify OBCs restored'],
    ['106th', '2023', 'women’s reservation: Articles 330A and 332A; commenced 16 April 2026'],
    ['107th', '2026', 'the delimitation path: the seat-distribution freeze to 2051, boundaries on the 2011 census'],
  ] },
  { kind: 'para', text: 'Three clusters organize the table for recall. The 1971 trilogy — the 24th, the 25th and the 26th — is one political argument in three statutes: the amending power restored, the directives shielded, the princes’ privileges ended. The 1976-and-1978 pair is the see-saw you have already studied. And the run from the 99th of 2014 to the 107th of 2026 is the modern register: appointments fought to the Court and back, a boundary settled with a neighbour, a nationwide tax, quotas extended and restored, and the representation questions that ended the list so far. Between the clusters sit the service acts — the 52nd’s anti-defection law, the 61st’s voting age, the 91st’s ministerial cap — each one line each, each one route.' },
  { kind: 'example', title: 'Illustration — filing three acts by route', steps: [
    'Split the three acts by what they touch: the 61st and its voting age, the 52nd and its anti-defection law, the 42nd and its sweep.',
    'Take the 61st: the voting age sits in the Article 368 body, away from the federal list, so route two — the special majority alone — carried it.',
    'Take the 52nd: the Tenth Schedule and the articles around defection likewise touch no federal item, so route two again.',
    'Take the 42nd: it amended Article 368 itself and the Seventh Schedule, both on the federal list, so route three — the special majority plus ratification by half the state legislatures — applied.',
    'Check the filing habit: act, year, then route; the route explains why the votes and the states differed.',
  ], answer: 'the 61st and the 52nd travelled route two; the 42nd travelled route three' },
  { kind: 'heading', text: 'Local government: the 73rd and the 74th, 1992' },
  { kind: 'para', text: 'Before 1992, local government in India lived at the mercy of the states. Panchayats and municipalities were created and dissolved by ordinary state statutes; their elections were held or withheld at the state government’s pleasure, and their terms collapsed with the state politics that hosted them. The 73rd and the 74th Amendment Acts of 1992 answered that fragility in the only language the Constitution speaks: they wrote the third tier directly into the text, with its own part, its own schedule and its own election discipline.' },
  { kind: 'figure', caption: 'The 73rd and 74th architecture of 1992: Part IX with the Eleventh Schedule’s 29 subjects for the panchayats, Part IXA with the Twelfth Schedule’s 18 subjects for the municipalities, and the 29 + 18 = 47 census', svg: pol6DFig4({ aria: 'Two-panel architecture of the 73rd and 74th Amendments with Part IX and the Eleventh Schedule, Part IXA and the Twelfth Schedule, and the 47-subject census' }) },
  { kind: 'para', text: 'The architecture is symmetrical, and Figure F4 draws the symmetry deliberately. Part IX gives the panchayats their constitutional floor — the gram sabha, direct elections, reserved seats, devolution by law — and the Eleventh Schedule lists 29 subjects for them. Part IXA gives the municipalities the same treatment for urban bodies, and the Twelfth Schedule lists 18 subjects for them. The local-subject census is therefore 29 + 18 = 47, a number the examination paper asks directly and often. One statute added a storey to the Constitution’s federal building; the other added the urban flat; both were needed before the tier could bear weight.' },
  { kind: 'callout', tone: 'insight', title: 'Why a schedule of subjects', text: 'A schedule, in this architecture, is the promise of work. Listing 29 subjects for the panchayats and 18 for the municipalities tells the state legislatures what the third tier is for, even where the actual transfer of power remains a matter of state law. The amendment created the frame; the schedules named the job — and the 47-subject census is the shortest honest summary of both.' },
  { kind: 'heading', text: 'The recent register: rights, taxes and representation' },
  { kind: 'para', text: 'The modern acts read as one social ledger. The 86th Amendment of 2002 made free and compulsory education for ages 6 to 14 a right under the new Article 21A, moving education from aspiration to enforceable claim. The 91st Amendment of 2003 capped the Council of Ministers at 15% of the House, closing the door on ministries grown for patronage. The 97th Amendment of 2011 wrote cooperatives into the text through Article 43B, giving that economy a constitutional hook. Each is a small statute with a large sentence behind it: what the polity decided it owed, or refused to allow.' },
  { kind: 'para', text: 'The appointments arena shows the register’s drama. The 99th Amendment of 2014 created the NJAC to replace the collegium in judicial appointments — and the Court struck it down in 2015, holding it against the independence of the judiciary. The 102nd Amendment of 2018 gave the NCBC constitutional status, and the 105th Amendment of 2021 restored the states’ power to identify OBCs after the 102nd had briefly centralised it. Amend, review, re-amend: the register here is a conversation between Parliament and the Court, conducted in the grammar your prerequisite lesson calls the basic structure.' },
  { kind: 'para', text: 'The fiscal and social cluster completes the run. The 100th Amendment of 2015 gave effect to the India-Bangladesh boundary treaty, trading enclaves with a neighbour by constitutional text. The 101st Amendment of 2016 wrote the GST into the Constitution — Articles 246A, 269A and 279A — with the act passed in September 2016 and the regime live on 1 July 2017. The 103rd Amendment of 2019 added the 10% EWS quota through Articles 15(6) and 16(6), the first reservation on economic weakness. The 104th Amendment of 2020 extended the SC/ST reservation while ending the Anglo-Indian nominated seats. Each required the special majority; each, in the census’s grammar, moved something that ordinary legislation could not.' },
  { kind: 'callout', tone: 'warn', title: 'Struck, not repealed', text: 'Keep the 99th’s fate precise: the Court struck the NJAC amendment down in 2015, which is different from Parliament repealing it. An amendment repealed by Parliament would be a new act amending the Constitution again; an amendment struck down is judicial review of the amending power itself — the prerequisite lesson’s basic-structure doctrine in action. The 99th is the register’s cleanest exhibit of that review, and the 102nd-to-105th exchange shows Parliament adjusting after the Court’s lines were drawn.' },
  { kind: 'heading', text: 'The 106th Amendment, 2023: women’s reservation' },
  { kind: 'para', text: 'The 106th Amendment Act carries the census’s most-watched dates. The Lok Sabha passed it on 20 September 2023; the Rajya Sabha passed it the next day, on 21 September 2023; the President’s assent came on 28 September 2023. Three dates in one September — and each is examinable separately, because the chain shows a bill moving through both Houses and to assent inside a single week. The special majority was on display: both limbs, in both Houses, without a federal gate.' },
  { kind: 'para', text: 'The machinery is precise. The act inserts Article 330A for seats reserved for women in the Lok Sabha and Article 332A for the state assemblies, and Article 334A gives the arrangement its span: the reservation runs for 15 years from commencement. The act commenced on 16 April 2026, so the span is now running. One third of the seats — including, within that share, seats for the SC/ST communities as the articles arrange them — is the size of the reservation the two new articles carry.' },
  { kind: 'para', text: 'The operational path is where the 107th enters. The one-third seats become operative after the coming delimitation — the redrawing of constituency boundaries and the refilling of the states’ seat shares that had been frozen since 1971. The reservation was therefore enacted in 2023, commenced in 2026, and still awaits the delimitation that turns it into filled seats. The relay is the examinable design: one act creates the right, the next act schedules its operation, and neither alone could have done both jobs.' },
  { kind: 'callout', tone: 'exam', title: 'Exam angle: the date chain, honestly dated', text: 'Chain the dates in order and label each: 20 September 2023, the Lok Sabha; 21 September 2023, the Rajya Sabha; 28 September 2023, presidential assent; 16 April 2026, commencement (all as verified for this census on 2026-12-25). The classic trap swaps assent for commencement — assent makes the act, commencement starts its span under Article 334A. Another trap assigns the act to route three; the 106th rode route two, because seat reservation in the Houses is not on the federal list.' },
  { kind: 'heading', text: 'The 107th Amendment, 2026: the delimitation path' },
  { kind: 'para', text: 'The 107th Amendment Act of 2026 is the delimitation partner the reservation was waiting for. It extends the statewise seat-distribution freeze to 2051 and puts constituency boundaries on the 2011 census; the freeze that began on the 1971 census therefore runs 80 years. The act also shows its federal credentials in its own record: the Lok Sabha passed it by 363 to 166 and the Rajya Sabha by 177 to 65, and it was ratified by half the state assemblies on 10 December 2026 before assent on 12 December 2026. Ratification by the assemblies is the route-three signature — the states’ representation in Parliament is exactly the item the freeze touches.' },
  { kind: 'figure', caption: 'The 106th-to-107th relay: the September 2023 passage and assent, the 16 April 2026 commencement, the coming delimitation on the 2011 census, and the 2051 freeze horizon', svg: pol6DFig5({ aria: 'Relay timeline from the 106th passage dates of September 2023 through the 16 April 2026 commencement to the delimitation and the 2051 freeze horizon' }) },
  { kind: 'para', text: 'Read the relay whole, as Figure F5 draws it. The 106th’s path — passage, assent, commencement — is complete; the 107th’s contribution is the horizon: a delimitation whose boundaries rest on the 2011 census, and a freeze on the states’ seat shares that now runs to 2051. Within that arrangement the one-third seats find their constituencies, and the reservation becomes arithmetic. The design question underneath is delicate — freezing seat shares protects the states from a pure population headcount, while the census’s growth makes constituencies unequal — and the 107th is the register’s answer for the next quarter-century.' },
  { kind: 'para', text: 'The census closes, for now, with the 107th: the register stands at 107 amendment acts as verified on 2026-12-25, and every new act will enter the same count. The two newest statutes together carry the register’s latest lesson — that representation is the hardest thing to amend, because it sits on the federal list, and that the hardest amendments are done by relay, one act to create, one to schedule. Hold the 107 count, the 47 local subjects, the two-limb majority and the relay dates, and this lesson’s census is yours.' },
  { kind: 'formula', name: 'The special majority, both limbs', latex: '\\max\\left(\\left\\lfloor \\tfrac{N}{2} \\right\\rfloor + 1,\\ \\left\\lceil \\tfrac{2P}{3} \\right\\rceil\\right)', note: 'N is the total membership of each House, P the members present and voting; the bill must clear both limbs in both Houses, so the binding threshold is the larger.' },
  { kind: 'formula', name: 'The ratification gate', latex: '\\text{states consenting} \\geq \\tfrac{S}{2}', note: 'Only for the federal items: the President’s election (Articles 54 and 55), executive power (Articles 73 and 162), the judiciary chapters, the Seventh Schedule, the states’ representation (Articles 80 and 81 with the Fourth Schedule) and Article 368 itself.' },
  { kind: 'formula', name: 'The local-subject census', latex: '29 + 18 = 47', note: 'The Eleventh Schedule’s 29 panchayat subjects plus the Twelfth Schedule’s 18 municipality subjects, both added by the 73rd and the 74th of 1992.' },
  { kind: 'formula', name: 'The freeze horizon', latex: '1971 + 80 = 2051', note: 'The 107th extends the statewise seat-distribution freeze on the 1971 census to 2051 — the 1971 freeze runs 80 years — while Article 334A gives the women’s reservation its 15-year span from the 16 April 2026 commencement.' },
  { kind: 'quiz', title: 'Quiz: the census in five questions', items: [
    { q: 'The Article 368 special majority requires an amendment bill to be passed in each House by:', options: [
      'a simple majority of the members present and voting',
      'a majority of the total membership of the House plus two-thirds of the members present and voting',
      'two-thirds of the total membership of the House, whoever attends',
      'a majority in a joint sitting of both Houses',
      'half the state legislatures’ consent in every case',
    ], answer: 1, explain: 'The special majority is the two-limb test: a majority of the total membership — the full strength, with absentees and vacancies still counted — plus not less than two-thirds of those present and voting, in each House separately. Option 0 is the ordinary legislative majority; option 2 mistakes the denominator of the second limb; option 3 is impossible, since no joint sitting sits for amendment bills; option 4 folds the federal gate into every amendment, when ratification attaches only to the closed federal list.' },
    { q: 'Which change must clear the federal gate — the special majority plus ratification by half the state legislatures?', options: [
      'a redistribution of the states’ seats in Parliament under Articles 80 and 81 with the Fourth Schedule',
      'the creation of a new state under Articles 2 to 4',
      'a change to the law of citizenship',
      'an adjustment of salaries and allowances',
      'a new chapter of fundamental duties in Part IVA',
    ], answer: 0, explain: 'The states’ representation in Parliament sits on the short federal list, so any amendment touching it needs resolutions of half the state legislatures — the 107th’s ratification on 10 December 2026 is the pattern. Options 1 to 3 run on route one, outside Article 368, by ordinary statute. Option 4 ran on route two when the 42nd added Part IVA in 1976; duties touch no federal item.' },
    { q: 'Which one of these belongs to the 44th Amendment of 1978 rather than to the 42nd of 1976?', options: [
      'the Preamble’s words socialist, secular and integrity',
      'the fundamental duties of Part IVA',
      'the widening of Article 31C beyond its original ground',
      'the no-limitation clauses bolted into Article 368',
      'property made a legal right under Article 300A',
    ], answer: 4, explain: 'The 44th moved property down from a fundamental right to a legal right under the new Article 300A, and made Articles 20 and 21 non-suspendable in an Emergency. Options 0 to 3 are all pushes of the 42nd’s mini-constitution — the Preamble words and the duties still stand, while the 31C widening and the no-limitation clauses were later narrowed and met the courts’ basic-structure line.' },
    { q: 'The 106th Amendment received the President’s assent on:', options: [
      '28 September 2023, after passage in both Houses on 20 and 21 September',
      '20 September 2023, the Lok Sabha’s day',
      '21 September 2023, the Rajya Sabha’s day',
      '16 April 2026, the day the act commenced',
      '12 December 2026, the 107th’s assent day',
    ], answer: 0, explain: 'The chain runs 20 September 2023 (the Lok Sabha), 21 September 2023 (the Rajya Sabha), 28 September 2023 (assent). Assent made the act; commencement came later, on 16 April 2026, starting the 15-year span of Article 334A. Option 4 is the 107th’s assent date, a different act altogether. All dates verified for this census on 2026-12-25.' },
    { q: 'As verified on 2026-12-25, the census of amendment acts stands at:', options: [
      'the 42nd of 1976, after which the mini-constitution closed the register',
      '101, because the GST was the last structural change',
      '104, because the Anglo-Indian seats ended the list',
      '107 amendment acts, the newest being the 107th delimitation-path act of 2026',
      'no fixed number, since Article 368 forbids counting the register',
    ], answer: 3, explain: 'The verified register runs from the 1st of 1951 to the 107th of 2026 and stands at 107 amendment acts. The 42nd did not close anything — the 44th followed it, and the register continued through the 101st, the 104th, the 106th and the 107th. Nothing in Article 368 forbids counting; the census is this lesson’s headline fact.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the amendments’ census', sets: [
    { level: 'L1', questions: [
      { q: 'State the two limbs of the Article 368 special majority, and say in how many Houses each must be cleared.', solution: [
        'Split the majority into its two limbs: the full-strength limb and the voting limb.',
        'Take the first: a majority of the total membership of each House — the House’s full strength, with absentees and vacancies still counted.',
        'Take the second: not less than two-thirds of the members present and voting, computed only on those who actually vote.',
        'Check the Houses: both limbs must be cleared in each House separately, since no joint sitting sits for amendment bills.',
      ], answer: 'a majority of each House’s total membership plus two-thirds of those present and voting — both limbs, in both Houses' },
      { q: 'Name the three routes a constitutional change may take, with one example on each.', solution: [
        'Split the routes by what is touched: outside Article 368, the article’s body, and the federal items.',
        'Take route one: changes made by ordinary statute — new states under Articles 2 to 4, citizenship, salaries and allowances.',
        'Take route two: the Article 368 body, carried by the special majority — the voting age of the 61st is the clean example.',
        'Take route three: the federal items — the President’s election, executive power, the judiciary chapters, the Seventh Schedule, the states’ representation, Article 368 itself — the special majority plus ratification by half the states.',
      ], answer: 'route one: ordinary statute (new states, citizenship, salaries); route two: the special majority; route three: the special majority plus half the state legislatures' },
    ] },
    { level: 'L2', questions: [
      { q: 'Distinguish the total-membership limb from the present-and-voting limb by the trick each is built to defeat.', solution: [
        'Split the two limbs by their denominators: the House’s full strength against those who actually vote.',
        'Take the first: because the denominator is the total membership, absence cannot help a bill — the absent seats still count against it, so the thin-house trick fails.',
        'Take the second: because the denominator is the members present and voting, supporters must actually divide in the House; the two-thirds asks for breadth of conviction, not mere numbers on the rolls.',
        'Check the pair together: a bill must win over most of the House’s full strength and most of those who argued the day.',
      ], answer: 'the full-strength limb defeats the thin-house trick; the voting limb demands a real division among those present' },
      { q: 'List the federal items that require ratification by half the state legislatures, and give the act in this census whose record shows the gate at work.', solution: [
        'Split the list into its members: the President’s election (Articles 54 and 55), the extent of executive power (Articles 73 and 162), the judiciary chapters, the Seventh Schedule, the states’ representation (Articles 80 and 81 with the Fourth Schedule), and Article 368 itself.',
        'Take the procedure: ratification means resolutions of the legislatures of at least half the states, in addition to the special majority in both Houses.',
        'Take the exhibit: the 107th of 2026, which touches the states’ seat shares, was ratified by half the assemblies on 10 December 2026 before assent on 12 December 2026.',
        'Check the negative: any amendment avoiding all of those items rides route two with no reference to the states at all.',
      ], answer: 'the federal items listed above; the 107th’s ratification by half the assemblies on 10 December 2026 shows the gate at work' },
      { q: 'The 24th, the 25th and the 26th Amendments all carry the year 1971. State what each did and why they read as one argument.', solution: [
        'Split the trilogy by its three verbs: restore, shield, end.',
        'Take the 24th: the amending power was restored after the courts’ narrowing of Article 368.',
        'Take the 25th: Article 31C shielded legislation advancing the directive principles.',
        'Take the 26th: the privy purses and the princes’ privileges were ended.',
        'Check the unity: one programme — power recovered from the courts and the princes and pointed toward the directives — carried out in three statutes of one year.',
      ], answer: 'restore the amending power, shield the directives through 31C, end the privy purses — one programme in three 1971 acts' },
    ] },
    { level: 'L3', questions: [
      { q: 'Arithmetic check (hypothetical House): a House has a total membership of 400 and, at the division, 300 members are present and voting. Find the least number of aye votes that satisfies the special majority, and name the binding limb.', solution: [
        'Split the special majority into its two limbs and compute each.',
        'Take the total-membership limb: a majority of 400 is 201, since 200 ties and a tie is not a majority.',
        'Take the present-and-voting limb: two-thirds of 300 is 200.',
        'Now compare: the bill needs votes sufficient for both, so the floor is the larger, 201.',
        'Check the balance point: had 330 been present and voting, the second limb would have asked for 220 and bound instead — the binding limb is whichever is larger.',
      ], answer: '201 aye votes — the total-membership limb binds at this attendance', figures: [
        { caption: 'Both limbs drawn on bars: 201 ayes on the full-strength bar, 200 ayes on the present-and-voting bar, and the higher limb binding', svg: pol6DSol1({ aria: 'Two bars showing the total-membership limb needing 201 ayes of 400 seats and the present-and-voting limb needing 200 ayes of 300 voting members' }) },
      ] },
      { q: 'Explain the see-saw of the 42nd and the 44th as evidence that the amending power is itself a constitutional instrument.', solution: [
        'Split the pair into push and answer: what the 42nd of 1976 did, and what the 44th of 1978 did with the same special majority.',
        'Take the push: the Preamble’s words, Part IVA’s duties, the widening of Article 31C, and the no-limitation clauses in Article 368.',
        'Take the answer: property made a legal right under Article 300A, Articles 20 and 21 made non-suspendable, and the emergency safeguards rewritten.',
        'Now the evidence: one identical procedure carried both the crowbar and the repair kit, so the instrument can correct its own misuse without any actor stepping outside the text.',
        'Check what stayed: the Preamble words and the duties remain; the extension and the no-limitation clauses did not — the see-saw shows the Constitution regulating itself.',
      ], answer: 'the same route-two majority pushed in 1976 and corrected in 1978 — self-correction by amendment is the proof the power is constitutional' },
      { q: '(Exam-style, honestly dated to the verified census of 2026-12-25.) The register stands at 107 amendment acts from the 1st of 1951 to the 107th of 2026. Find the average number of amendment acts per year over that span, and give one caution about the figure.', solution: [
        'Split the task: a total, a span, and the division between them.',
        'Take the span: from 1951 to 2026 is 2026 − 1951 = 75 years.',
        'Take the division: 107 ÷ 75 ≈ 1.43 amendment acts per year.',
        'So the average is about 1.43 acts per year over the 75-year span.',
        'Check the caution: the average hides the waves — the acts arrive in bursts such as the 1971 trilogy and the 1976-and-1978 pair, and an average says nothing about which acts mattered.',
      ], answer: 'about 1.43 amendment acts per year over the 75-year span, with the wave caution attached' },
    ] },
    { level: 'L4', questions: [
      { q: '(Exam-style, honestly dated.) Chain the 106th Amendment’s dates in order — passage in both Houses, assent, commencement — and state what began at the last of them.', solution: [
        'Split the chain into its four stations: the Lok Sabha, the Rajya Sabha, the assent, the commencement.',
        'Take the first two: the Lok Sabha passed the act on 20 September 2023 and the Rajya Sabha on 21 September 2023.',
        'Take the third: the President’s assent came on 28 September 2023, making the bill an amendment act.',
        'Take the fourth: the act commenced on 16 April 2026, and at that point the 15-year span of Article 334A began to run.',
        'Check the trap: assent makes the act; commencement starts the span — do not swap them. The one-third seats await the coming delimitation, the 107th’s contribution.',
      ], answer: '20 September 2023, 21 September 2023, 28 September 2023, then 16 April 2026 — commencement, when the 334A span began', figures: [
        { caption: 'The September 2023 chain from the Lok Sabha through the Rajya Sabha to assent, then the long gap to the 16 April 2026 commencement', svg: pol6DSol3({ aria: 'Date chain of the 106th Amendment: 20 September 2023, 21 September 2023, 28 September 2023 and the 16 April 2026 commencement' }) },
      ] },
      { q: '(Exam-style.) Name the articles the 101st Amendment wrote into the Constitution, the route it took, and the two dates that separate the act from the regime.', solution: [
        'Split the question: the articles, the route, the two dates.',
        'Take the articles: the 101st wrote Articles 246A, 269A and 279A — the GST’s legislative competence, its inter-state levy and its council.',
        'Take the route: the act reached the federal balance, so it rode the special majority plus the states’ ratification — the federal gate in action.',
        'Take the dates: the act was passed in September 2016; the regime went live on 1 July 2017.',
        'Check the gap: nine months from statute to regime — the time the council and the machinery needed to stand up.',
      ], answer: 'Articles 246A, 269A and 279A; the federal gate; act September 2016, regime live 1 July 2017' },
      { q: 'Why did the 99th Amendment fall in 2015 while the 102nd stood — and what does the difference show about limits on the amending power?', solution: [
        'Split the two acts by what each reorganized: the judiciary’s appointments against a backward-classes commission.',
        'Take the 99th: the NJAC replaced the collegium, and the Court held in 2015 that it breached the independence of the judiciary — an element of the basic structure.',
        'Take the 102nd: giving the NCBC constitutional status reorganized a commission without touching that structure, so it stood.',
        'Now the principle: the amending power is wide but not unlimited; amendments that reach the Constitution’s identity can be struck by judicial review.',
        'Check the register’s pattern: Parliament adjusted afterward — the 105th of 2021 restored the states’ OBC identification, amending within the lines the Court had drawn.',
      ], answer: 'the 99th breached the basic structure’s judicial-independence element and fell; the 102nd stayed within it — the amending power is real but bounded' },
    ] },
    { level: 'L5', questions: [
      { q: 'Evaluate the 42nd’s no-limitation clauses: what did they claim, what met them, and what survives of the claim today?', solution: [
        'Split the clauses into their two claims: the amending power has no limitations, and an amendment’s validity cannot be questioned in any court.',
        'Take what met them: the courts’ basic-structure line — the amending power is wide but cannot destroy the Constitution’s identity — and the 44th’s wider rewiring of the text after the Emergency.',
        'Take the survival test: the Preamble’s words and Part IVA’s duties stand; the 31C extension was narrowed back toward the 25th’s ground; the no-limitation claim did not survive its collision with the basic structure.',
        'Hence the verdict: the clauses are the register’s clearest attempt to make the amendment route superior to the Constitution itself, and the system answered that the procedure and its limits are both constitutional.',
        'Check the exam use: pair this with the prerequisite lesson’s basic-structure material; this lesson supplies the statutory record — the acts on which the doctrine sat.',
      ], answer: 'the clauses claimed unlimited, unreviewable amendment; the basic-structure line and the 44th met them; the claim did not survive' },
      { q: 'Compute the local-subject census: name the two parts, the two schedules and their subject counts, and state the sum.', solution: [
        'Split the architecture by tier: the rural tier and the urban tier, both added in 1992.',
        'Take the rural tier: the 73rd wrote Part IX and added the Eleventh Schedule with 29 subjects for the panchayats.',
        'Take the urban tier: the 74th wrote Part IXA and added the Twelfth Schedule with 18 subjects for the municipalities.',
        'Now the sum: 29 + 18 = 47 subjects across the two schedules.',
        'Check the placement: the schedules are the work-lists of the third tier — the counts are asked directly, and the sum is the census’s smallest memorable number.',
      ], answer: 'Part IX with the Eleventh Schedule’s 29 subjects; Part IXA with the Twelfth Schedule’s 18; 29 + 18 = 47', figures: [
        { caption: 'The two schedules side by side with their subject counts and the 47-subject sum beneath', svg: pol6DSol2({ aria: 'Two schedule boxes, the Eleventh with 29 subjects and the Twelfth with 18, summing to 47' }) },
      ] },
    ] },
    { level: 'L6', questions: [
      { q: 'Design argument: the federal gate needs half the state legislatures, not a convention and not a referendum. Assess the gate as a federal safeguard — what it secures, and what it cannot secure.', solution: [
        'Split the assessment into securing and failing: what resolutions of half the legislatures guarantee, and what they leave open.',
        'Take what is secured: the federal items cannot move without the states’ formal consent, so the Union cannot unilaterally rewrite the President’s election, the executive reach, the courts, the Seventh Schedule, the states’ seats or Article 368 itself.',
        'Take the speed: resolutions are faster and cheaper than conventions or referendums, which fits a Constitution meant to be amendable in ordinary institutional time.',
        'Take what is not secured: half is not all — a bare majority of states can ratify a change the rest resent; party discipline can align state assemblies with the Union government; and no time limit forces a decision.',
        'Hence the balance: the gate is a consent mechanism, not a veto-proof one — strong enough to make unilateral federal rewriting impossible, light enough to have actually been used, as the 107th’s ratification of 10 December 2026 shows.',
      ], answer: 'the gate secures formal state consent at low cost but secures neither unanimity nor deliberation — a workable, used safeguard' },
      { q: '(Exam-style, honestly dated to the verified census of 2026-12-25.) The 106th created the women’s reservation and the 107th scheduled its operation. Trace the relay — passage, assent, commencement, delimitation, horizon — and argue why the design needed two acts rather than one.', solution: [
        'Split the relay into its stations: 20 and 21 September 2023 (the two Houses), 28 September 2023 (assent), 16 April 2026 (commencement), the coming delimitation on the 2011-census boundaries, and the freeze horizon of 2051.',
        'Take the 106th’s work: Articles 330A and 332A reserve one-third of the seats; Article 334A gives the arrangement a 15-year span from commencement; the act rode route two, the special majority alone.',
        'Take the 107th’s work: it extends the statewise seat-distribution freeze to 2051 and puts boundaries on the 2011 census — the states’ representation, so the federal gate applied, with ratification by half the assemblies on 10 December 2026 and assent on 12 December 2026.',
        'Now the argument: one act could not cleanly do both jobs — the reservation needed a route-two act, while the delimitation touches the federal list and demands the states; bundling them would have delayed the reservation behind ratification politics.',
        'Check the horizon: the 1971 freeze runs 80 years, to 2051 — the relay’s second leg is long by design, so the one-third seats arrive with a settled constituency map.',
      ], answer: 'two acts because two jobs: route two created the reservation, route three scheduled its delimitation — assent to horizon, 2023 to 2051' },
    ] },
  ] },
]

// LockIn Library — Political Science, chapter 6, lesson 6.4 (seat D, RUN 48 relaunch 2)
// 'The Amendments’ Census' — Article 368, the three routes, the 107-act register.

export const lessonPol604: Lesson = {
  id: 'pol-amendments-census',
  number: '6.4',
  title: 'The Amendments\u2019 Census',
  concepts: [
    'Article 368 the amendment procedure',
    'the three amendment routes',
    'the mini-constitution 42nd',
    'the 44th correction',
    'the landmark amendments',
    'the 106th women\u2019s reservation',
    'the census stands at 107',
  ],
  objectives: [
    'State the Article 368 special majority — the total-membership majority plus two-thirds of those present and voting — and why it differs from a simple majority.',
    'Sort any amendment into its route: simple majority outside Article 368, special majority, or special majority plus ratification by half the state legislatures.',
    'Recount the 42nd as the mini-constitution and the 44th as its correction, item by item.',
    'Walk the landmark census from the 1st of 1951 to the 107th of 2026 and place each act in one line.',
    'Trace the 106th women\u2019s reservation through its three September 2023 dates, Articles 330A and 332A, the 334A span and the 16 April 2026 commencement.',
    'Connect the 107th delimitation freeze to 2051 and the 2011-census boundaries as the reservation\u2019s operational path.',
  ],
  prerequisites: ['pol-constitution-making-features', 'pol-basic-structure-earned'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:gazette-106th', 'source:amendment-107th'],
  blocks: pol6DBlocks,
}

// CLOSED COMPLETE (seat D, RUN 48 relaunch 2): the skeleton first, then four
// tranches; quiz key [1, 0, 4, 0, 3]; exercise census 2/3/3/3/2/2 with three
// solution figures (S1 the two-thirds arithmetic, S2 the 29 + 18 = 47 census,
// S3 the 106th date chain) and five body figures F1 to F5; the census stands
// at 107 amendment acts, verified 2026-12-25 — no other precise counts or
// dates enter beyond the pinned register this contract carries.
