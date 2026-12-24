import type { Lesson } from '../../../src/data/library/types'

/* ==================================================================
 * seat C — lesson 6.3 'The Basic Structure Earned'
 * POLITICAL SCIENCE ch.6 'The Indian Constitution'
 * (EXAM-GAP LANE RUN 48, RELAUNCH — part-only contract: this seat
 * authors ONLY this lesson part; the orchestrator builds the verify
 * engine. The first launch of seat C died empty; the relaunch is
 * smaller by design and staged in tranches.)
 *
 * The pin register: docs/research/pol-ch06-wip/pin_check_pol601.py.
 * Prerequisites are the two parallel-authored lessons, ids fixed:
 * pol-constitutions-rule-of-law and pol-rights-duties-directives.
 * This seat's quiz key is [0,4,1,1,2] — library-pinned, DO NOT change.
 * Sources: the run-48 ground file, the Laxmikanth scan and the Indian
 * Kanoon verdict texts (source keys on the lesson).
 * STUDY-NEVER-REPRODUCE: every figure, example, quiz item and exercise
 * below is OUR OWN.
 *
 * PINNED NUMBERS (each appears exactly; no other precise counts or
 * dates are introduced — qualitative references carry the rest):
 * the ten-case chain (Shankari Prasad 1951; Sajjan Singh 1965;
 * Golaknath 1967, 11 judges 6-5; Kesavananda Bharati 1973, 13 judges
 * 7-6, 24 April 1973; Indira Nehru Gandhi v. Raj Narain 1975; Minerva
 * Mills 1980, 31 July 1980, sections 4 and 55 struck; Waman Rao 1981,
 * the 24 April 1973 cut-off; S.R. Bommai 1994, 9 judges; IR Coelho
 * 2007, 9 judges; NJAC 2015, 16 October 2015, struck 4-1); the
 * Parliament response chain (24th 1971, 25th 1971-72, 26th 1971,
 * 42nd 1976, Minerva's strike 1980); Maneka Gandhi 1978; and the
 * fifteen named basic features.
 *
 * Palette: warm vivid only — structure #16a34a, primary ink #166534,
 * mid #65a30d, teal strokes #0d9488, teal ink #0f766e, connectors
 * #d97706, accent #ea580c, refusal #dc2626, panels #fef3c7/#ffedd5,
 * separators #fcd34d, faint #5eead4, white #ffffff. No blue, no indigo,
 * no violet, no retired muted set. Every SVG text element carries the
 * white halo; strokes stay at 1.2px or heavier; minus is U+2212 in SVG
 * text; no caret, no raw dollar signs, no LaTeX inside SVG.
 * ================================================================== */

const c6C = { struct: '#16a34a', ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', conn: '#d97706', accent: '#ea580c', red: '#dc2626', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff' }
const f6C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r6C = (n: number) => Math.round(n * 100) / 100

const pol6CTxt = (x: number, y: number, s: string, size = 12.5, color: string = c6C.ink, anchor = 'middle', weight = '600') =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r6C(x)}" y="${r6C(y)}" font-family="${f6C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol6CLine = (x1: number, y1: number, x2: number, y2: number, color: string = c6C.ink, w = 2.4, dash?: string) =>
  `<line x1="${r6C(x1)}" y1="${r6C(y1)}" x2="${r6C(x2)}" y2="${r6C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol6CDot = (x: number, y: number, color: string = c6C.ink, r = 4) =>
  `<circle cx="${r6C(x)}" cy="${r6C(y)}" r="${r}" fill="${color}"/>`

const pol6CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string = c6C.white, stroke: string = c6C.ink, sw = 1.8) =>
  `<rect x="${r6C(x)}" y="${r6C(y)}" width="${r6C(w)}" height="${r6C(h)}" rx="${r6C(rad)}" ry="${r6C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6CRect = (x: number, y: number, w: number, h: number, fill: string = c6C.white, stroke: string = c6C.ink, sw = 1.8, rad = 0) =>
  `<rect x="${r6C(x)}" y="${r6C(y)}" width="${r6C(w)}" height="${r6C(h)}" rx="${r6C(rad)}" ry="${r6C(rad)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol6CArrow = (x1: number, y1: number, x2: number, y2: number, color: string = c6C.ink, w = 2.4) => {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const bx = x2 - ux * 10
  const by = y2 - uy * 10
  const px = -uy * 4.6
  const py = ux * 4.6
  return pol6CLine(x1, y1, bx, by, color, w) +
    `<polygon points="${r6C(x2)},${r6C(y2)} ${r6C(bx + px)},${r6C(by + py)} ${r6C(bx - px)},${r6C(by - py)}" fill="${color}"/>`
}

const pol6CBadge = (x: number, y: number, n: string, ring: string) =>
  `<circle cx="${r6C(x)}" cy="${r6C(y)}" r="9.5" fill="${c6C.white}" stroke="${ring}" stroke-width="2.2"/>` +
  pol6CTxt(x, y + 4, n, 11, c6C.ink, 'middle', '700')

const pol6CSvg = (w: number, h: number, label: string, body: string) =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`

// Figure 1 — the ten-case chain on one spine, 1951 to 2015
const pol6CFig1 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 26, 'The basic-structure arc: the ten-case chain, 1951 to 2015', 13.5, P.ink, 'middle', '700')
  b += pol6CLine(40, 180, 760, 180, P.ink, 2.4)
  const nodes: { yr: string, name: string, extra?: string, above: boolean, ring: string, big?: boolean }[] = [
    { yr: '1951', name: 'Shankari Prasad', above: true, ring: P.conn },
    { yr: '1965', name: 'Sajjan Singh', above: false, ring: P.conn },
    { yr: '1967', name: 'Golaknath', above: true, ring: P.conn },
    { yr: '1973', name: 'Kesavananda Bharati', extra: 'decided 24 April 1973', above: false, ring: P.accent, big: true },
    { yr: '1975', name: 'Indira Nehru Gandhi', extra: 'v. Raj Narain', above: true, ring: P.conn },
    { yr: '1980', name: 'Minerva Mills', above: false, ring: P.teal },
    { yr: '1981', name: 'Waman Rao', above: true, ring: P.teal },
    { yr: '1994', name: 'S.R. Bommai', above: false, ring: P.teal },
    { yr: '2007', name: 'IR Coelho', above: true, ring: P.teal },
    { yr: '2015', name: 'NJAC verdict', above: false, ring: P.teal },
  ]
  nodes.forEach((n, i) => {
    const x = 55 + i * 76
    b += pol6CDot(x, 180, n.ring, n.big ? 6.5 : 4.5)
    if (n.above) {
      const nameYs = n.extra ? [96, 112, 126] : [110, 126]
      b += pol6CLine(x, 134, x, 175, P.sep, 1.4)
      if (n.extra) {
        b += pol6CTxt(x, nameYs[0], n.yr, 11.5, n.ring, 'middle', '700')
        b += pol6CTxt(x, nameYs[1], n.name, 10.5, P.ink)
        b += pol6CTxt(x, nameYs[2], n.extra, 10, P.mid)
      } else {
        b += pol6CTxt(x, nameYs[0], n.yr, 11.5, n.ring, 'middle', '700')
        b += pol6CTxt(x, nameYs[1], n.name, 10.5, P.ink)
      }
    } else {
      b += pol6CLine(x, 185, x, 232, P.sep, 1.4)
      b += pol6CTxt(x, 246, n.yr, 11.5, n.ring, 'middle', '700')
      b += pol6CTxt(x, 262, n.name, 10.5, P.ink)
      if (n.extra) b += pol6CTxt(x, 278, n.extra, 10, P.mid)
    }
  })
  b += pol6CRrect(60, 292, 680, 26, 6, P.panel, P.struct, 1.6)
  b += pol6CTxt(400, 310, 'off the chain but on the arc: Maneka Gandhi 1978 widened Article 21 to the fair-just-reasonable reading', 11, P.ink, 'middle', '600')
  return pol6CSvg(800, 330, aria, b)
}

// Figure 2 — the Kesavananda bench: thirteen judges, the 7-6 line
const pol6CFig2 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 26, 'Kesavananda Bharati: thirteen judges and the 7-6 line', 13.5, P.ink, 'middle', '700')
  b += pol6CTxt(400, 46, 'decided 24 April 1973 — the largest bench the Supreme Court has ever empanelled', 10.5, P.mid)
  b += pol6CTxt(287, 88, 'the majority: seven — the basic structure bounds the amending power', 10.5, P.struct, 'middle', '700')
  b += pol6CTxt(663, 88, 'the minority: six — the amending power without limit', 10.5, P.accent, 'middle', '700')
  for (let i = 0; i < 13; i++) {
    const x = 100 + i * 50
    const ring = i < 7 ? P.struct : P.accent
    const fill = i < 7 ? P.panel : P.panel2
    b += `<circle cx="${r6C(x)}" cy="140" r="17" fill="${fill}" stroke="${ring}" stroke-width="2.2"/>`
    b += pol6CTxt(x, 145, String(i + 1), 10.5, P.ink, 'middle', '600')
  }
  b += pol6CLine(475, 104, 475, 176, P.mid, 1.6, '4 4')
  b += pol6CLine(100, 180, 350, 180, P.struct, 2)
  b += pol6CLine(100, 174, 100, 186, P.struct, 2)
  b += pol6CLine(350, 174, 350, 186, P.struct, 2)
  b += pol6CTxt(225, 202, '7', 13, P.struct, 'middle', '700')
  b += pol6CLine(450, 180, 700, 180, P.accent, 2)
  b += pol6CLine(450, 174, 450, 186, P.accent, 2)
  b += pol6CLine(700, 174, 700, 186, P.accent, 2)
  b += pol6CTxt(575, 202, '6', 13, P.accent, 'middle', '700')
  b += pol6CRrect(60, 226, 680, 54, 8, P.panel, P.struct, 1.8)
  b += pol6CTxt(400, 246, 'the margin is one vote: a single appointment could have moved the line', 11.5, P.ink, 'middle', '700')
  b += pol6CTxt(400, 264, 'and the line held: the basic structure has stood under every bench since', 10.5, P.mid)
  b += pol6CTxt(400, 296, 'upheld: the Twenty-fourth Amendment\u2019s restored amending power — bounded by the structure it serves', 10.5, P.tealInk, 'middle', '600')
  return pol6CSvg(800, 310, aria, b)
}

// Figure 3 — the amendment pendulum, Parliament against the Court, 1967 to 1980
const pol6CFig3 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 24, 'The amendment pendulum: Parliament pushes, the Court answers, 1967 to 1980', 13, P.ink, 'middle', '700')
  b += `<circle cx="400" cy="56" r="14" fill="${P.white}" stroke="${P.ink}" stroke-width="2.2"/>`
  b += pol6CTxt(400, 61, '368', 11, P.ink, 'middle', '700')
  b += pol6CTxt(400, 84, 'Article 368, the pivot the whole swing hangs on', 10.5, P.mid)
  b += pol6CTxt(139, 108, 'the Court answers', 10.5, P.teal, 'middle', '700')
  b += pol6CTxt(661, 108, 'Parliament pushes', 10.5, P.conn, 'middle', '700')
  const box = (x: number, y: number, head: string, headColor: string, lines: string[]) => {
    let s = pol6CRrect(x, y, 218, 58, 7, P.white, headColor, 2)
    s += pol6CTxt(x + 109, y + 18, head, 10.5, headColor, 'middle', '700')
    lines.forEach((t, i) => { s += pol6CTxt(x + 109, y + 32 + i * 13, t, 9.5, P.ink) })
    return s
  }
  b += box(30, 120, 'Golaknath 1967', P.teal, ['amendments are law under Article 13;', 'the fundamental rights beyond abridgement'])
  b += box(552, 120, 'the 24th, 25th and 26th (1971-72)', P.conn, ['the amending power restored; Article 31C', 'inserted; the privy purses ended'])
  b += box(30, 206, 'Kesavananda 1973', P.teal, ['amend, but do not destroy:', 'the basic structure is born'])
  b += box(552, 206, 'the Forty-second (1976)', P.conn, ['Article 368(4) and (5): no limitation, no', 'court may question an amendment'])
  b += box(291, 288, 'Minerva 1980', P.accent, ['sections 4 and 55 struck; the limited', 'amending power and the balance are basic'])
  b += pol6CArrow(250, 150, 546, 150, P.conn, 2)
  b += pol6CArrow(546, 178, 254, 224, P.teal, 2)
  b += pol6CArrow(250, 238, 546, 238, P.conn, 2)
  b += pol6CArrow(546, 254, 516, 306, P.teal, 2)
  b += pol6CTxt(400, 354, 'the pendulum rests: the amending power is wide, and it stays bounded', 10.5, P.mid, 'middle', '600')
  return pol6CSvg(800, 360, aria, b)
}

// Figure 4 — the fifteen basic features as a census grid in three families
const pol6CFig4 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 24, 'The basic-feature census: fifteen named elements', 13.5, P.ink, 'middle', '700')
  b += pol6CTxt(400, 42, 'the study map this lesson works with — judicial, cumulative, not a schedule in the text', 10.5, P.mid)
  const items: { n: string, l1: string, l2?: string, fam: string }[] = [
    { n: '1', l1: 'supremacy of the', l2: 'Constitution', fam: P.struct },
    { n: '2', l1: 'sovereign', l2: 'democratic republic', fam: P.accent },
    { n: '3', l1: 'secularism', fam: P.accent },
    { n: '4', l1: 'separation', l2: 'of powers', fam: P.struct },
    { n: '5', l1: 'federalism', fam: P.struct },
    { n: '6', l1: 'unity and', l2: 'integrity', fam: P.struct },
    { n: '7', l1: 'welfare state', fam: P.accent },
    { n: '8', l1: 'judicial review', fam: P.teal },
    { n: '9', l1: 'the FR/DPSP', l2: 'harmony', fam: P.accent },
    { n: '10', l1: 'free and fair', l2: 'elections', fam: P.accent },
    { n: '11', l1: 'independence of', l2: 'the judiciary', fam: P.teal },
    { n: '12', l1: 'rule of law', fam: P.teal },
    { n: '13', l1: 'the parliamentary', l2: 'system', fam: P.struct },
    { n: '14', l1: 'limited', l2: 'amending power', fam: P.teal },
    { n: '15', l1: 'effective access', l2: 'to justice', fam: P.teal },
  ]
  items.forEach((it, i) => {
    const col = i % 5
    const row = Math.floor(i / 5)
    const x = 36 + col * 146
    const y = 60 + row * 86
    b += pol6CRrect(x, y, 136, 70, 8, P.white, it.fam, 1.8)
    b += pol6CBadge(x + 18, y + 18, it.n, it.fam)
    if (it.l2) {
      b += pol6CTxt(x + 72, y + 32, it.l1, 10, P.ink, 'middle', '600')
      b += pol6CTxt(x + 72, y + 48, it.l2, 10, P.ink, 'middle', '600')
    } else {
      b += pol6CTxt(x + 72, y + 40, it.l1, 10, P.ink, 'middle', '600')
    }
  })
  b += `<circle cx="74" cy="326" r="7" fill="${P.white}" stroke="${P.struct}" stroke-width="2"/>`
  b += pol6CTxt(88, 330, 'the frame the text builds', 10.5, P.ink, 'start', '600')
  b += `<circle cx="320" cy="326" r="7" fill="${P.white}" stroke="${P.teal}" stroke-width="2"/>`
  b += pol6CTxt(334, 330, 'the guards the courts run', 10.5, P.ink, 'start', '600')
  b += `<circle cx="580" cy="326" r="7" fill="${P.white}" stroke="${P.accent}" stroke-width="2"/>`
  b += pol6CTxt(594, 330, 'the promises the polity keeps', 10.5, P.ink, 'start', '600')
  b += pol6CTxt(400, 356, 'no article numbers them: the census is the Court\u2019s own accumulation — open at the edges, patrolled always', 10.5, P.mid, 'middle', '600')
  return pol6CSvg(800, 370, aria, b)
}

// Figure 5 — the Waman Rao cut-off on a calendar ruler
const pol6CFig5 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(400, 24, 'The Waman Rao cut-off: the calendar ruler at 24 April 1973', 13.5, P.ink, 'middle', '700')
  b += pol6CRect(60, 64, 680, 96, P.white, P.sep, 1.2)
  b += pol6CRect(60, 64, 240, 96, P.panel, P.panel, 0, 0)
  b += pol6CTxt(180, 88, 'before 24 April 1973', 11, P.ink, 'middle', '700')
  b += pol6CTxt(180, 106, 'Ninth Schedule entries: sheltered', 10, P.mid)
  b += pol6CTxt(520, 88, 'after the cut-off', 11, P.ink, 'middle', '700')
  b += pol6CTxt(520, 106, 'entries: open to basic-structure review', 10, P.mid)
  b += pol6CLine(60, 200, 740, 200, P.ink, 2.4)
  const ticks: { yr: string, x: number, label: string, side: string, tier: number }[] = [
    { yr: '1951', x: 80, label: 'Shankari Prasad 1951', side: 'above', tier: 1 },
    { yr: '1967', x: 240, label: 'Golaknath 1967', side: 'below', tier: 1 },
    { yr: '1973', x: 300, label: 'Kesavananda 1973', side: 'above', tier: 1 },
    { yr: '1980', x: 370, label: 'Minerva 1980', side: 'above', tier: 2 },
    { yr: '1981', x: 380, label: 'Waman Rao 1981', side: 'below', tier: 1 },
    { yr: '1994', x: 630, label: 'S.R. Bommai 1994', side: 'above', tier: 2 },
    { yr: '2007', x: 640, label: 'IR Coelho 2007', side: 'below', tier: 2 },
    { yr: '2015', x: 730, label: 'NJAC 2015', side: 'above', tier: 1 },
  ]
  ticks.forEach((t) => {
    b += pol6CLine(t.x, 192, t.x, 208, P.ink, 1.6)
    const y = t.side === 'above' ? (t.tier === 1 ? 178 : 164) : (t.tier === 1 ? 222 : 238)
    const anchor = t.x >= 700 ? 'end' : (t.x <= 90 ? 'start' : 'middle')
    b += pol6CTxt(t.x, y, t.label, 10, P.tealInk, anchor, '600')
  })
  b += pol6CLine(300, 150, 300, 240, P.accent, 3)
  b += pol6CRrect(245, 252, 110, 26, 6, P.panel2, P.accent, 2)
  b += pol6CTxt(300, 270, '24 April 1973', 11, P.accent, 'middle', '700')
  b += pol6CRrect(60, 284, 680, 26, 6, P.panel, P.struct, 1.6)
  b += pol6CTxt(400, 302, 'the entry date decides the door: Waman Rao fixed the cut-off; IR Coelho made the audit real', 10.5, P.ink, 'middle', '600')
  return pol6CSvg(800, 320, aria, b)
}

// Solution figure 1 — the 6-5 and 7-6 split arithmetic side by side
const pol6CSol1 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(390, 24, 'The bench arithmetic: eleven judges split 6 \u2212 5, thirteen split 7 \u2212 6', 13, P.ink, 'middle', '700')
  b += pol6CTxt(60, 56, 'Golaknath 1967', 11, P.ink, 'start', '700')
  for (let i = 0; i < 11; i++) {
    const x = 80 + i * 26
    const ring = i < 6 ? P.teal : P.accent
    const fill = i < 6 ? P.panel : P.panel2
    b += `<circle cx="${r6C(x)}" cy="76" r="10" fill="${fill}" stroke="${ring}" stroke-width="2"/>`
  }
  b += pol6CTxt(390, 81, '11 = 6 + 5', 12, P.tealInk, 'start', '700')
  b += pol6CTxt(60, 140, 'Kesavananda 1973', 11, P.ink, 'start', '700')
  for (let i = 0; i < 13; i++) {
    const x = 80 + i * 26
    const ring = i < 7 ? P.struct : P.accent
    const fill = i < 7 ? P.panel : P.panel2
    b += `<circle cx="${r6C(x)}" cy="160" r="10" fill="${fill}" stroke="${ring}" stroke-width="2"/>`
  }
  b += pol6CTxt(430, 165, '13 = 7 + 6', 12, P.struct, 'start', '700')
  b += pol6CLine(80, 178, 210, 178, P.struct, 2)
  b += pol6CLine(80, 172, 80, 184, P.struct, 2)
  b += pol6CLine(210, 172, 210, 184, P.struct, 2)
  b += pol6CTxt(145, 198, 'the seven', 10, P.struct, 'middle', '700')
  b += pol6CLine(262, 178, 400, 178, P.accent, 2)
  b += pol6CLine(262, 172, 262, 184, P.accent, 2)
  b += pol6CLine(400, 172, 400, 184, P.accent, 2)
  b += pol6CTxt(331, 198, 'the six', 10, P.accent, 'middle', '700')
  b += pol6CRrect(60, 214, 660, 40, 8, P.panel, P.struct, 1.6)
  b += pol6CTxt(390, 232, 'both margins are a single vote: the rights bar of 1967 fell by one appointment,', 10.5, P.ink)
  b += pol6CTxt(390, 246, 'and the basic-structure limit of 1973 was carried by one \u2014 on the largest bench ever empanelled', 10.5, P.ink)
  return pol6CSvg(780, 270, aria, b)
}

// Solution figure 2 — the Forty-second writes, Minerva strikes
const pol6CSol2 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(390, 24, 'The Forty-second writes no limitation; Minerva strikes both clauses', 13, P.ink, 'middle', '700')
  b += pol6CRrect(40, 60, 330, 130, 8, P.panel, P.conn, 2)
  b += pol6CTxt(205, 82, 'the Forty-second Amendment, 1976', 11, P.conn, 'middle', '700')
  b += pol6CTxt(205, 102, 'section 4: Article 31C widened \u2014 any law', 9.5, P.ink)
  b += pol6CTxt(205, 116, 'implementing any directive, beyond', 9.5, P.ink)
  b += pol6CTxt(205, 130, 'Articles 14 and 19', 9.5, P.ink)
  b += pol6CTxt(205, 150, 'section 55: Article 368(4) and (5) \u2014 no', 9.5, P.ink)
  b += pol6CTxt(205, 164, 'amendment questioned in any court, no', 9.5, P.ink)
  b += pol6CTxt(205, 178, 'limitation on the constituent power', 9.5, P.ink)
  b += pol6CArrow(374, 125, 420, 125, P.conn, 2.4)
  b += pol6CLine(378, 92, 406, 110, P.red, 2.4)
  b += pol6CLine(378, 110, 406, 92, P.red, 2.4)
  b += pol6CRrect(430, 60, 310, 130, 8, P.white, P.red, 2.2)
  b += pol6CTxt(585, 82, 'Minerva Mills \u2014 31 July 1980', 11, P.red, 'middle', '700')
  b += pol6CTxt(585, 102, 'both sections struck as destructive', 9.5, P.ink)
  b += pol6CTxt(585, 116, 'of the basic structure', 9.5, P.ink)
  b += pol6CTxt(585, 138, 'what stands: the limited amending power,', 9.5, P.ink)
  b += pol6CTxt(585, 152, 'judicial review, the FR and DPSP harmony', 9.5, P.ink)
  b += pol6CTxt(585, 166, 'what fell: no court, no limitation', 9.5, P.ink)
  b += pol6CRrect(40, 214, 700, 60, 8, P.panel, P.struct, 1.6)
  b += pol6CTxt(390, 236, 'the shield and the gag were one move: an amendment that forbids its own audit', 10.5, P.ink, 'middle', '700')
  b += pol6CTxt(390, 254, 'falls with the structure it denies \u2014 the doctrine reads deeds, not titles', 10.5, P.mid)
  return pol6CSvg(780, 290, aria, b)
}

// Solution figure 3 — the cut-off ruler: what the entry date decides
const pol6CSol3 = ({ aria }: { aria: string }): string => {
  const P = c6C
  let b = ''
  b += pol6CTxt(380, 24, 'The cut-off ruler: what the entry date decides', 13, P.ink, 'middle', '700')
  b += pol6CRect(60, 56, 640, 84, P.white, P.sep, 1.2)
  b += pol6CRect(60, 56, 320, 84, P.panel, P.panel, 0, 0)
  b += pol6CTxt(220, 82, 'entries before 24 April 1973', 11, P.ink, 'middle', '700')
  b += pol6CTxt(220, 100, 'sheltered by Waman Rao', 10, P.mid)
  b += pol6CTxt(540, 82, 'entries after the cut-off', 11, P.ink, 'middle', '700')
  b += pol6CTxt(540, 100, 'open to review under IR Coelho', 10, P.mid)
  b += pol6CLine(60, 170, 700, 170, P.ink, 2.4)
  for (const x of [150, 230, 300]) b += pol6CDot(x, 170, P.teal, 5)
  for (const x of [480, 560, 640]) b += `<circle cx="${r6C(x)}" cy="170" r="5" fill="${P.white}" stroke="${P.accent}" stroke-width="2.2"/>`
  b += pol6CLine(380, 140, 380, 198, P.accent, 3)
  b += pol6CRrect(325, 206, 110, 22, 5, P.panel2, P.accent, 2)
  b += pol6CTxt(380, 221, '24 April 1973', 10.5, P.accent, 'middle', '700')
  b += pol6CTxt(380, 248, 'the law\u2019s own date, not its subject, chooses its door', 10.5, P.tealInk, 'middle', '600')
  return pol6CSvg(760, 260, aria, b)
}

const pol6CBlocks: any[] = [
  { kind: 'heading', text: 'A Constitution That Refuses to Be Unmade' },
  { kind: 'para', text: 'Every constitution can be changed; what separates constitutional democracies is who decides where change must stop. The Indian constitution gave Parliament an explicit amending power in Article 368, and in the constitution’s first two decades that power read as though it had no ceiling short of the text itself. Then, across two decades of litigation and one Emergency\u2019s aftermath, the Supreme Court and Parliament fought a running duel over a single question: does the power to amend include the power to unmake? The answer the Court gave in 1973 — that Parliament may amend the constitution but may not destroy its basic structure — became the most consequential judicial invention in the republic\u2019s history, and every amendment passed since has lived under it.' },
  { kind: 'para', text: 'This lesson follows that duel case by case, because the doctrine was not announced in the abstract; it was quarried out of real amendments with real political stakes. Land reform pushed the First Amendment into existence and produced Shankari Prasad. A property dispute brought by the head of a Kerala monastery produced Kesavananda Bharati, the largest bench the Supreme Court has ever empanelled. An internal Emergency produced Minerva Mills, which completed the structure Golaknath and Kesavananda had only sketched. Read in order, the ten decisions of this lesson form a single argument, and the argument has a shape a reader should be able to reproduce from memory.' },
  { kind: 'para', text: 'Keep one distinction pinned from the start: the difference between the constituent power and ordinary legislative power. A legislature makes law under the constitution; a constituent body makes the constitution itself. Article 368 lends Parliament a measured piece of the constituent power — the power to amend — and the entire doctrine of this lesson is a judicial ruling about what that borrowed power does not include. Where an earlier lesson studied how the rule of law disciplines ordinary law, this one studies how the constitution disciplines the very power that would rewrite the constitution.' },
  { kind: 'callout', tone: 'insight', title: 'Why the basic structure matters beyond this chapter', text: 'The doctrine is the hinge between the two lessons that precede this one. The rights lesson (6.2) catalogued the promises; the basic structure is the mechanism that stops the promiser from quietly taking the promises back. If an examination asks what keeps the Indian amending power constitutional in spirit and not merely in form, the answer is not a clause of the text — it is this doctrine: judge-found, amendment-tested, and still expanding. Hold the doctrine and half of Indian constitutional politics organises itself.' },
  { kind: 'para', text: 'A word on method before the chain begins. This lesson pins a small set of numbers — the bench sizes, the dates, the sections — and treats everything else qualitatively, because precision elsewhere invites false confidence. When you revise, revise the pinned numbers cold and the reasoning warmly: know that Golaknath was eleven judges split 6-5, that Kesavananda was thirteen split 7-6 on 24 April 1973, that Minerva struck sections 4 and 55 on 31 July 1980 — and then be able to explain each in a paragraph of ordinary English. That combination of exact anchors and fluent reasoning is what every format of examination rewards.' },
  { kind: 'heading', text: 'The Amending Power Meets Its First Tests, 1951 to 1967' },
  { kind: 'para', text: 'Article 368 sets out the procedure for amendment: a bill passed by a special majority in each House of Parliament and, where the federal fabric is touched, ratification by the states. What the article does not say is equally important: it names no subject matter that Parliament may not touch. That silence is the whole drama. If the amending power reaches everything, then any majority that clears the procedure can repeal a right or abolish a court; if it reaches less than everything, someone must say where the line sits — and the text does not say who. The first three cases of this chain are the fight over who says.' },
  { kind: 'para', text: 'The first test came almost at once. The First Amendment of 1951 curtailed aspects of the right to property and, to protect land-reform laws from judicial scrutiny, added Article 31B and the Ninth Schedule — a list of laws that Article 31B shields from challenge on fundamental-rights grounds even if they violate those rights. In Shankari Prasad (1951) the Supreme Court upheld the device, and it did so by reading the word law in Article 13 narrowly: the constitutional bar on laws inconsistent with the fundamental rights, the Court held, does not reach constitutional amendments, because an amendment is an exercise of constituent power, not ordinary lawmaking. The phrase that matters for the years that follow is exactly that: law in Article 13 excludes amendments.' },
  { kind: 'para', text: 'Sajjan Singh (1965) reaffirmed the Shankari Prasad reading when an amendment widening the Ninth Schedule\u2019s protection for land reform came before the Court, and the bench let the narrow reading of law stand. But the reaffirmation carried visible unease: the judges noticed that a reading which lets amendments reach the fundamental rights sits oddly with the constitution\u2019s own rhetoric about those rights. The unease was a forecast. Within two years the same question returned, the bench was larger, and the answer flipped.' },
  { kind: 'para', text: 'What made a single word worth so much litigation is the work Article 13 does. The article is the fundamental rights\u2019 enforcement clause: it declares that any law inconsistent with the rights is void, and it defines law expansively, reaching ordinances, orders, bye-laws, rules, regulations, notifications, customs and usages. If amendments count as law within that definition, then the amending power is bounded by the rights; if they do not, the amending power stands above the rights. Shankari Prasad chose the second reading; Golaknath chose the first; Kesavananda chose a third. Every examination question on this chain is really asking which reading a case took, and why.' },
  { kind: 'callout', tone: 'historical', title: 'Why property forced the doctrine into being', text: 'The rights-versus-reform tension that built this entire doctrine began with land. Abolishing large estates and redistributing them to tillers meant taking property held under titles the constitution protects, so every reform parliament passed invited a fundamental-rights challenge. The amendments of the 1950s and 1960s that reached the courts all traced to that one agrarian need, and so did the doctrine: the basic structure was quarried from the politics of land, not from abstract constitutional theory. Remember that origin story — it explains why property cases carry so much doctrine.' },
  { kind: 'para', text: 'In Golaknath (1967) an eleven-judge bench split 6-5 and reversed course. Amendments, the majority held, are law under Article 13 after all; and because Article 13 forbids the state from making any law that abridges the fundamental rights, Parliament cannot amend the constitution so as to abridge or take those rights away. The rights were placed beyond the amending power entirely. The Court softened the blow with prospective overruling — the amendments already enacted would stand, and the bar would operate only on future attempts — but the doctrine announced was absolute: the fundamental rights are beyond abridgement by any law, including a constitutional amendment.' },
  { kind: 'para', text: 'The decision put Parliament in a position that the politics of the late 1960s made combustible: a court had just frozen a whole field of social legislation. The response came quickly and in a chain — first restore the amending power, then shield the social laws, then, after one more confrontation, declare that no court may look at an amendment at all. Each move of that chain is pinned in the next section. What to notice here is the causal order, because the basic-structure doctrine was born as a reply to the first two moves and matured against the last.' },
  { kind: 'para', text: 'Two features of Golaknath deserve a second look, because Kesavananda will reverse both. First, the absolute character of the bar: the majority did not balance the rights against social need but removed the field from amendment altogether, which is why the political reaction was so violent. Second, the prospective device: by refusing to unsettle amendments already made, the Court signalled that it wanted a rule the republic could live with, not a constitutional crisis. That instinct — announce the limit, manage the transition — is exactly the instinct Kesavananda will refine into the basic structure.' },
  { kind: 'figure', caption: 'The ten-case chain of this lesson on one spine, 1951 to 2015, with the Kesavananda Bharati turn marked at 24 April 1973 and the Maneka Gandhi widening annotated off the chain.', svg: pol6CFig1({ aria: 'Timeline spine of ten Supreme Court cases from Shankari Prasad 1951 to the NJAC verdict 2015 with the Kesavananda node enlarged and a Maneka Gandhi annotation' }) },
  { kind: 'para', text: 'Read the spine as three acts. In the first, running to 1967, the Court protects Parliament\u2019s amending power against the fundamental rights, then overprotects the rights against the power. In the second, centred on 1973, the power is restored and then bounded in the same breath. In the third, from the election case to the appointments verdict, the boundary is applied, completed, and patrolled. The three-act shape is the honest answer to the examination question that asks what the basic-structure doctrine is: it is the third act, built on the debris of the first two.' },
  { kind: 'heading', text: 'Kesavananda Bharati, 1973: Thirteen Judges Draw the Line' },
  { kind: 'para', text: 'Kesavananda Bharati reached the Court as a property case — the head of a Kerala monastery challenged the state\u2019s land reforms — but the bench of thirteen judges used it to re-decide the entire question Golaknath had answered. The hearing was the largest the Court had ever empanelled, and on 24 April 1973 it delivered a verdict so finely balanced that its shorthand is famous: seven judges to six. The Court upheld the Twenty-fourth Amendment — the amending power stands restored, and Article 13 does not reach amendments — so it formally departed from Golaknath. Yet the same verdict took back with one hand what it gave with the other.' },
  { kind: 'para', text: 'The majority agreed on a proposition narrow enough to command seven votes: Article 368 gives Parliament the power to amend, but not the power to destroy the constitution\u2019s basic structure. An amendment that damages a basic feature is not an amendment at all — it is an act of constitutional abrogation wearing the amendment\u2019s clothing, and courts may refuse it. Golaknath\u2019s absolute bar on rights-amendment was gone; in its place stood a limit that reaches further than the rights alone, because the basic structure includes arrangements — judicial review, federalism, the rule of law — that Golaknath never touched. Parliament had won the battle over the word law and lost the war over the word destroy.' },
  { kind: 'para', text: 'The margin mattered immediately. A one-vote line that any future appointment could move is a fragile fence, and everyone in 1973 knew it: the six-judge minority had read Article 368 without limit, and a single retirement would have made their reading the law. That fragility is the engine of everything that follows in this lesson — the amendment chain of the next section, the election case, the Minerva completion. When you are asked why the doctrine needed decades to settle, the honest answer begins here: it was born by the thinnest possible majority, and it had to be re-carried by later benches before it became constitutional common sense.' },
  { kind: 'para', text: 'Notice, too, what the majority did not agree on: the list. The seven judges reached the limit by different routes — some from the preamble, some from the constitution\u2019s scheme, some from the rights themselves — so the verdict bounded the power without enumerating the boundary. That open texture is not a flaw to apologise for; it is the mechanism by which the doctrine grew. Had the majority drawn a closed list, every later dispute would have turned on whether a new feature could be squeezed in. Because they drew a principle instead, the later cases of this lesson could name features — elections, secularism, federalism, judicial primacy — as the republic needed them named.' },
  { kind: 'callout', tone: 'definition', title: 'The basic-structure doctrine', text: 'An amendment under Article 368 is valid only if it preserves the constitution\u2019s basic structure. Parliament may amend any provision — add, vary, repeal — but if the effect is to damage or destroy a basic feature of the constitution, the amendment exceeds the amending power and is void. The doctrine is judge-found: the text of Article 368 names no such limit. Its content is worked out case by case against the features the Court has come to name, and the census of fifteen elements later in this lesson is the working map.' },
  { kind: 'figure', caption: 'The Kesavananda Bharati bench as thirteen seats split seven to six — the largest bench the Supreme Court has empanelled and the narrowest margin the doctrine has ever rested on.', svg: pol6CFig2({ aria: 'Row of thirteen judge circles split seven in green panel and six in orange panel with a dashed divider and bracket labels' }) },
  { kind: 'para', text: 'Note carefully what the doctrine did not do. It did not strike the Twenty-fourth Amendment; it upheld it. It did not freeze the text; amendments continued and continue today. It did not even protect everything Golaknath had tried to protect by different means. It bounded a power. The distinction between amend and destroy is the load-bearing distinction of this whole lesson, and the exercises at the end will make you run it on amendments of your own invention until the distinction is automatic.' },
  { kind: 'heading', text: 'Parliament Pushes Back: The Amendment Chain of 1971 to 1976' },
  { kind: 'para', text: 'Parliament answered Golaknath with a legislative chain while the frustration was still fresh, and the chain is the cleanest example in Indian constitutional history of each branch answering the other in kind. The Twenty-fourth Amendment (1971) restored the amending power in terms: Article 368 was recast so that Parliament, in exercise of its constituent power, may add to, vary or repeal any provision, and Article 13 was amended to say expressly that nothing in it applies to an amendment under Article 368. The Twenty-fifth Amendment (carried 1971, operative from 1972) inserted Article 31C, shielding laws that implement the directive principles from challenge under Articles 14 and 19. The Twenty-sixth Amendment (1971) ended the privy purses — the guaranteed payments and the rulers\u2019 recognition that the constitution had inherited from the merger of the princely states.' },
  { kind: 'para', text: 'The Emergency then produced the heaviest amendment of all. The Forty-second Amendment (1976) wrote the no-limitation doctrine into the text itself. Its section 55 inserted new clauses in Article 368 — clause (4) barring any amendment from being called in question in any court, and clause (5) declaring that Parliament\u2019s constituent power to amend shall suffer no limitation whatever. Its section 4 widened Article 31C\u2019s shield so that any law implementing any directive principle would stand beyond Articles 14 and 19. For two years the text of the constitution itself said, in effect, that the constitution could not protect itself. The reply to that sentence is the next section, and it is the most quoted reply in Indian constitutional law.' },
  { kind: 'para', text: 'The Forty-second\u2019s move deserves a moment of wonder, because it amended the article that authorises amendment. Article 368 was no longer just the doorway; it became a doorway asserting that no one may inspect what passes through it. That reflexivity is why Minerva\u2019s reply is so elegant: the Court did not strike the amendment from outside the constitution but from inside it, using features the amendment itself presupposed. A power that exists only because the constitution grants it cannot be used to announce that the grant has no conditions — the announcement assumes what it denies. Readers who hold this reflexivity never misstate Minerva.' },
  { kind: 'para', text: 'Set the chain beside the Court\u2019s answers and the decade reads as a pendulum. Golaknath restricts; Parliament restores with the Twenty-fourth. Kesavananda restricts again, more cleverly. The Forty-second abolishes the referee altogether. Minerva restores the referee and disciplines the players. The pendulum figure below fixes the sequence in one image; the table after it gives the legislative chain in one view. Together they should let you reconstruct the entire 1967-to-1980 exchange without notes — which is exactly what an examination demands of it.' },
  { kind: 'figure', caption: 'The amendment pendulum, 1967 to 1980: each parliamentary move answered by a judicial counter-move, until Minerva Mills brought the swing to rest.', svg: pol6CFig3({ aria: 'Pendulum diagram with Article 368 at the pivot and five alternating boxes from Golaknath to Minerva connected by arrows' }) },
  { kind: 'table', caption: 'The Parliament response chain in one view, ending with the judicial answer that undid it', head: ['Move', 'When', 'What it changed'], rows: [
    ['the Twenty-fourth Amendment', '1971', 'the amending power restored — Article 368 recast for constituent power, Article 13 exempting amendments'],
    ['the Twenty-fifth Amendment', '1971-72', 'Article 31C inserted — directive-implementing laws shielded from Articles 14 and 19'],
    ['the Twenty-sixth Amendment', '1971', 'the privy purses and the rulers\u2019 recognition ended'],
    ['the Forty-second Amendment', '1976', 'sections 4 and 55 — the 31C shield widened; Article 368(4) and (5) write no limitation and no court into the text'],
    ['Minerva Mills', '1980', 'both surviving clauses struck; the pendulum rests'],
  ] },
  { kind: 'para', text: 'Notice the grammar of the chain: each parliamentary move is textual — an amendment, passed by the procedure, printed in the statute book — while each judicial answer is interpretive, a claim about what the amendment power means. That asymmetry is why the fight was never really about land or purses. It was about whether the words of Article 368 are a licence or a loan. The Court\u2019s eventual answer — a loan, repayable in the coin of the constitution\u2019s own identity — is the doctrine you now carry into the rest of this lesson.' },
  { kind: 'heading', text: 'The Doctrine Applied and Completed, 1975 to 1981' },
  { kind: 'para', text: 'The doctrine\u2019s first working day arrived within two years of its birth, in a case the Emergency itself created. Indira Nehru Gandhi v. Raj Narain (1975) tested an amendment passed while the Prime Minister\u2019s own election petition was pending — an amendment that lifted disputes touching that election beyond judicial review and validated it against the challenge in progress. The Court struck the shield. Free and fair elections, the rule of law and judicial review were named as basic features that no amending majority can bar the courts from guarding; the doctrine born abstract in Kesavananda drew blood for the first time. The election case also taught the doctrine\u2019s most useful habit: it reads an amendment not just for what it says but for what it does to the system.' },
  { kind: 'para', text: 'The election case changed the doctrine\u2019s public standing overnight. Before it, the basic structure was a clever answer to a property dispute; after it, the doctrine had stopped a sitting government\u2019s most sensitive amendment, and every constitutional actor had to decide what that meant. The Emergency then answered the question in the worst possible way, and the aftermath — the Forty-second\u2019s no-limitation clauses, then Minerva\u2019s strike — completed the argument in public view. When an examination asks why the doctrine is called earned rather than granted, this sequence is the answer: each application cost the doctrine political capital and repaid it in constitutional trust.' },
  { kind: 'para', text: 'Maneka Gandhi (1978) sits beside the doctrine rather than inside it, but no account of the period is honest without it. Reading the right to life and personal liberty in Article 21, the Court held that the procedure the state establishes must be fair, just and reasonable — not merely enacted. The ruling widened Article 21 from a letter of protection into a source of substantive rights, and it knitted Articles 14, 19 and 21 into a single field that statutes and amendments must respect together. The basic structure guards the frame; Maneka made the frame\u2019s contents worth guarding. Keep the two lines distinct in answers: one is about the amending power, the other about what the rights themselves demand.' },
  { kind: 'para', text: 'Minerva Mills (decided 31 July 1980) then completed the structure. The case tested the Forty-second\u2019s no-limitation clauses — sections 4 and 55 — and struck them both. The clause barring any court from questioning an amendment fell, because judicial review is itself a basic feature the amendment would have destroyed; the clause claiming no limitation whatever on the constituent power fell beside it, for the reason the verdict made famous: a limited amending power is itself a basic feature, and an amendment that abolishes the limit destroys the constitution\u2019s identity by its own hand. The Court also read the balance between the fundamental rights and the directive principles as itself basic — neither part may be used to annihilate the other. With that, the doctrine had both ends of its argument: the power is bounded, and the boundary is not erasable.' },
  { kind: 'callout', tone: 'exam', title: 'The three clauses examiners quote', text: 'Objective papers return to the Minerva passage constantly: which sections of the Forty-second Amendment were struck (sections 4 and 55); what Article 368(4) and Article 368(5) had claimed (no amendment questioned in any court; no limitation whatever on the constituent power); and which features the verdict named basic (the limited amending power, judicial review, and the harmony of fundamental rights and directive principles). Quote the date as 31 July 1980 and the case as Minerva Mills, and keep the two struck clauses attached to the two basic features that killed them.' },
  { kind: 'example', title: 'The largest bench by the numbers', steps: [
    'Now, lay the two founding benches side by side: Golaknath sat eleven judges, and Kesavananda sat thirteen — the largest bench the Supreme Court has ever empanelled.',
    'So, split Golaknath first: 6 + 5 = 11, a majority of six against five — the fundamental rights placed beyond amendment by one vote.',
    'Next, split Kesavananda: 7 + 6 = 13, the basic-structure limit carried by one vote over the largest bench in the Court\u2019s history.',
    'Check what the margins share: both are single votes, so each holding hung on a single appointment, and either could have flipped with one retirement.',
    'Hence the arithmetic explains the decade that followed: a doctrine carried by the thinnest possible majority had to be re-carried by later benches, and was — which is why the 1975-to-1981 cases matter as much as the two founding splits.',
  ], answer: 'Golaknath: 11 judges, 6-5; Kesavananda: 13 judges, 7-6 — both margins a single vote.' },
  { kind: 'para', text: 'One question Kesavananda left open — what about the laws already sheltered in the Ninth Schedule? — was answered in Waman Rao (1981). The Court fixed a cut-off: laws placed in the Ninth Schedule before 24 April 1973, the day Kesavananda was decided, enjoy the schedule\u2019s protection from fundamental-rights challenge; laws placed there after that date stand exposed to the basic-structure test. The cut-off converted a courtroom question into a calendar question — the date an entry was made decides the fate of the law — and it drew the line so cleanly that the figure below can carry it alone.' },
  { kind: 'figure', caption: 'The Waman Rao cut-off on a calendar ruler: Ninth Schedule entries before 24 April 1973 sheltered, entries after open to basic-structure review.', svg: pol6CFig5({ aria: 'Calendar ruler from 1951 to 2015 with a shaded era before 24 April 1973 and tick marks for the chain cases with the cut-off flagged' }) },
  { kind: 'heading', text: 'The Doctrine at Work Since the 1980s' },
  { kind: 'para', text: 'S.R. Bommai (1994) took the doctrine out of property and amendment text and into the machinery of daily power. A nine-judge bench held that secularism and federalism are basic features, and that a proclamation under Article 356 — President\u2019s rule in a state — is reviewable by the courts. The proclamation is not a political free pass: a state government dismissed without constitutional warrant can be revived, and a claim of lost majority is tested on the floor of the assembly rather than in the reporting of it. Federalism received a working guarantee instead of a preamble greeting, and secularism received teeth that bite whenever religion is made the ground of state action.' },
  { kind: 'para', text: 'IR Coelho (2007) closed the last gap in the schedule story. Another nine-judge bench held that laws placed in the Ninth Schedule after the 24 April 1973 cut-off are open to basic-structure review after all: the schedule shelters a law from ordinary fundamental-rights scrutiny, but if the law\u2019s effects destroy or damage a basic feature, the shelter does not save it. Waman Rao had tied protection to the entry date; Coelho made the tie meaningful by patrolling it. Together the two cases give the cut-off its modern reading — the date decides, and the doctrine audits — and they explain why the schedule keeps generating litigation whenever a contested law is slipped into it.' },
  { kind: 'para', text: 'The most recent nail came from the appointments crisis. The Ninety-ninth Amendment and the law creating the National Judicial Appointments Commission sought to move judicial appointments to a commission in which the judiciary\u2019s primacy was diluted, and on 16 October 2015 a bench struck the amendment down 4-1. The primacy of the judiciary in appointments, the Court held, is not a policy choice but a component of the independence of the judiciary itself — and independence is basic. Whatever its merits as a reform, the scheme asked the amending power for something the amending power does not carry; the appointments system that the verdict protected therefore continued as it stood before the amendment.' },
  { kind: 'para', text: 'What unites the three post-1980 cases is how ordinary they feel. Bommai arose from the routine machinery of President\u2019s rule; Coelho from the unglamorous question of when a schedule entry was made; the NJAC verdict from the administrative business of appointing judges. None arrived wrapped in a crisis, and none needed one. A doctrine that once justified itself by catastrophe now justifies itself in the routine work of the courts — the surest sign that it has stopped being an innovation and become part of the constitution\u2019s grammar. Watch for that shift in essay answers: it is the difference between describing a doctrine and explaining one.' },
  { kind: 'table', caption: 'The ten-case chain: a dash marks a bench size this lesson leaves unstated; every number shown belongs to the pinned census', head: ['Case', 'Year', 'Bench', 'What it held'], rows: [
    ['Shankari Prasad', '1951', '—', 'the First Amendment\u2019s Article 31B upheld; law in Article 13 excludes amendments'],
    ['Sajjan Singh', '1965', '—', 'the Shankari Prasad reading reaffirmed'],
    ['Golaknath', '1967', '11, 6-5', 'amendments are law under Article 13; the fundamental rights beyond abridgement'],
    ['Kesavananda Bharati', '1973', '13, 7-6', 'the Twenty-fourth upheld; Parliament amends but does not destroy the basic structure'],
    ['Indira Nehru Gandhi v. Raj Narain', '1975', '—', 'the election-case shield struck; the doctrine applied for the first time'],
    ['Minerva Mills', '1980', '—', 'sections 4 and 55 struck; the balance and the limited amending power themselves basic'],
    ['Waman Rao', '1981', '—', '24 April 1973 fixed as the Ninth Schedule cut-off'],
    ['S.R. Bommai', '1994', '9', 'secularism and federalism basic; Article 356 proclamations reviewable'],
    ['IR Coelho', '2007', '9', 'post-1973 Ninth Schedule laws open to basic-structure review'],
    ['NJAC verdict', '2015', '4-1', 'the Ninety-ninth Amendment struck; judicial primacy basic to appointments'],
  ] },
  { kind: 'para', text: 'Run your eye down the bench column: eleven and thirteen in the founding fights, nine in the two maturing benches, and a 4-1 split at the most recent strike. No pattern is provable from four numbers, but the reading is honest: the doctrine stopped needing giant benches once its holdings hardened into premises. A nine-judge court can name two features basic in an afternoon precisely because Kesavananda already did the heavy lifting; that is what it means for a doctrine to be earned.' },
  { kind: 'heading', text: 'The Fifteen Basic Features: A Census and a Caution' },
  { kind: 'para', text: 'Ask what the doctrine actually protects and the honest answer is a list the Court has added to case by case. Secularism entered through President\u2019s rule, limited amending power through an amendment that claimed infinity, judicial primacy through an appointments commission. This lesson\u2019s working census names fifteen elements the courts have identified as basic features, sorted here into three families: the frame the text builds, the guards the courts run, and the promises the polity keeps. Treat the census as a study map, not a statute \u2014 the doctrine\u2019s content is the Court\u2019s own accumulation, the list is open-ended at the edges, and no judgment pretends the fifteen exhaust the idea.' },
  { kind: 'para', text: 'The grid below places all fifteen in one view, and the roman list beside it in prose order. Both carry the same names, and the names are worth memorising precisely because they are the doctrine\u2019s working vocabulary: an answer that says the basic structure protects the constitution without naming a single feature protects nothing. Notice, too, how the families interlock \u2014 the guards exist to keep the frame standing, and the promises are what the frame exists to keep.' },
  { kind: 'figure', caption: 'The fifteen basic features as this lesson\u2019s census, sorted into the frame the text builds, the guards the courts run and the promises the polity keeps.', svg: pol6CFig4({ aria: 'Grid of fifteen numbered feature boxes in three colour families with a legend of frame, guards and promises' }) },
  { kind: 'list', marker: 'roman', items: [
    'supremacy of the Constitution',
    'sovereign democratic republic',
    'secularism',
    'separation of powers',
    'federalism',
    'unity and integrity',
    'welfare state',
    'judicial review',
    'the FR/DPSP harmony \u2014 the fundamental rights and the directive principles held in balance',
    'free and fair elections',
    'independence of the judiciary',
    'rule of law',
    'the parliamentary system',
    'limited amending power',
    'effective access to justice',
  ] },
  { kind: 'para', text: 'Treat the census with two cautions. First, the list is descriptive, not deductive: the Court named features as the cases presented them \u2014 secularism arrived through the misuse of Article 356, the limited amending power through a clause claiming none \u2014 so the map grows with the docket rather than from a master definition. Second, the features do not sit in isolation. Minerva\u2019s balance is a relation, not a clause; Bommai\u2019s federalism is a working arrangement with a floor test in it; the NJAC verdict made even the mode of appointing judges basic because appointments guard independence. The census is fifteen doors into one structure, and the reasoning that opens each door matters more than the numbering.' },
  { kind: 'para', text: 'The three-family sorting in the figure is a memory device, not a doctrine of the law. Frame features answer how the polity is built; guard features answer who keeps the builders honest; promise features answer what the building is for. Any feature can be placed by asking the question it answers: separation of powers is frame, judicial review is guard, secularism is promise. Examiners rarely ask for the sorting itself, but they constantly ask for three features with their cases — and the family trick produces them on demand, each with the decision that made it basic.' },
  { kind: 'callout', tone: 'warn', title: 'The inventory fallacy', text: 'The commonest examination error is to treat the fifteen features as a closed schedule \u2014 as if some article of the constitution numbered them and any dispute could be settled by lookup. Nothing in the text lists basic features; the list is judicial, cumulative, and contestable at its edges. The reverse error is just as costly: assuming any attractive principle can be added at will. New candidates earn the name through a court\u2019s reasoned holding, not a commentator\u2019s preference \u2014 which is why the census has grown slowly and why the fifteen here are the safe core.' },
  { kind: 'example', title: 'Running the cut-off on two entries', steps: [
    'Take two hypothetical laws, each enacted to redistribute land and each placed in the Ninth Schedule to shield it from fundamental-rights challenge.',
    'Now, read the entry dates against the cut-off: the first entered the schedule before 24 April 1973; the second was placed there after the Kesavananda verdict.',
    'So, under Waman Rao the first entry rides its date into shelter: the schedule\u2019s Article 31B protection holds against an ordinary fundamental-rights attack.',
    'Next, run IR Coelho on the second: placed after the cut-off, its shelter does not close the basic-structure door, so a court may ask what the law\u2019s effects do to the structure \u2014 and if the effects damage a basic feature, the law falls.',
    'Hence the test is calendar-first and doctrine-second: the entry date chooses the door, and only then does the court ask what the law destroys.',
  ], answer: 'before the cut-off: sheltered (Waman Rao); after: open to basic-structure review (IR Coelho).' },
  { kind: 'heading', text: 'What the Doctrine Means for the Amending Power' },
  { kind: 'para', text: 'Collect the whole arc and the amending power emerges changed in kind, not merely in degree. Before 1973 the question was whether the power reaches the fundamental rights; after, the question is whether any amendment preserves the structure that makes the constitution a constitution. The power remains wide \u2014 Parliament may still touch any provision, including the rights themselves \u2014 provided the touch preserves rather than destroys. The one-sentence summary that serves every examination: the amending power is plenary but bounded; plenary over every provision, bounded by the structure that makes the provisions a constitution.' },
  { kind: 'para', text: 'A second, quieter consequence deserves its own paragraph: the doctrine moved constitutional conflict from the streets into the courtroom. Because every amendment now carries a predictable litigation risk, drafting itself changed \u2014 governments write amendments to preserve while changing, and preambles and saving clauses do work they never had to do before 1973. The Court, meanwhile, gained a last word it never wrote for itself. That is the doctrine\u2019s paradox: it is unwritten law guarding a written constitution, and the republic has lived with the paradox so long that the paradox now is the constitutional order.' },
  { kind: 'para', text: 'Set the Indian solution beside the comparative field in one qualitative stroke. Some constitutions answer the identity question by writing it into the text — an eternity clause naming the provisions no majority may touch. India’s constitution writes no such clause, and the doctrine is the answer to that absence: the identity lives in judicial holdings instead of in an enumerated list. The comparison explains both the doctrine’s strength and its exposure. A text-bound eternity clause can be read literally, while a judge-found boundary must be re-argued, and the republic has accepted that bargain because the alternative proved worse in practice.' },
  { kind: 'equation', latex: '\\text{amendment valid} \\; \\iff \\; \\text{the basic structure survives it}', note: 'The working test in one line \u2014 a judicial rule, not a clause of Article 368. The constitution guards its identity through its interpreters precisely because its amending clause names no guard at all; every case in this lesson is an instance of that line being run.' },
  { kind: 'terms', items: [
    { term: 'constituent power', def: 'The power to make or remake the constitution itself, as distinct from ordinary legislative power exercised under it. Article 368 lends Parliament a measure of it, and the basic-structure doctrine defines what the loan does not include.' },
    { term: 'abridge', def: 'To weaken or curtail a right without abolishing it. Golaknath read the constitutional ban on abridgement as barring any amendment that touches the fundamental rights; Kesavananda replaced the absolute bar with the bounded one.' },
    { term: 'Ninth Schedule', def: 'The schedule the First Amendment added, listing laws that Article 31B places beyond fundamental-rights challenge. Waman Rao attaches its protection to the 24 April 1973 cut-off; IR Coelho audits everything placed after.' },
    { term: 'Article 31C', def: 'The shield inserted by the Twenty-fifth Amendment for laws implementing the directive principles, saving them from Articles 14 and 19. Kesavananda struck its widened second limb and Minerva struck the Forty-second\u2019s expansion, leaving the original core standing.' },
    { term: 'prospective overruling', def: 'Golaknath\u2019s softening device: the new bar on rights-amendment was declared to operate only on future amendments, leaving the ones already enacted in place. It is how a bench reversed course without unravelling the past.' },
    { term: 'basic structure', def: 'The ensemble of features \u2014 supremacy of the constitution, judicial review, federalism, secularism, the limited amending power and the rest of this lesson\u2019s census \u2014 that an amendment may not destroy. Judge-found, open-textured, and the limit on Article 368.' },
    { term: 'the cut-off date', def: '24 April 1973, the day Kesavananda Bharati was decided, fixed by Waman Rao as the divide for Ninth Schedule protection and used by IR Coelho as the door to basic-structure review.' },
    { term: 'judicial primacy', def: 'The principle that the judiciary leads judicial appointments. The NJAC verdict of 16 October 2015 struck the amendment that displaced it, holding primacy a component of the independence of the judiciary \u2014 itself a basic feature.' },
  ] },
  { kind: 'formula', name: 'The Kesavananda limit', latex: '\\text{amend} \\neq \\text{destroy}', note: 'The doctrine in two words: every Article 368 majority may add, vary or repeal, and none may damage a basic feature. Kesavananda upheld the Twenty-fourth Amendment and bounded the power it restored.' },
  { kind: 'formula', name: 'The Minerva doubling', latex: '\\text{limited amending power} + \\text{the FR/DPSP balance} \\subseteq \\text{basic structure}', note: 'The two features Minerva named basic on 31 July 1980, while striking sections 4 and 55 of the Forty-second Amendment \u2014 the clauses that claimed no limitation and no court.' },
  { kind: 'formula', name: 'The Waman Rao rule', latex: 't_0 = \\text{24 April 1973}', note: 'The cut-off: Ninth Schedule entries before the date stand sheltered; entries after stand open to basic-structure review under IR Coelho.' },
  { kind: 'formula', name: 'The bench arithmetic', latex: '\\text{Golaknath } 6 + 5 = 11, \\; \\text{Kesavananda } 7 + 6 = 13', note: 'The two splits every objective paper quotes. Both margins are a single vote, and the second was carried by the largest bench the Supreme Court has ever empanelled.' },
  { kind: 'callout', tone: 'insight', title: 'A doctrine that disciplines its own guardians', text: 'The paradox deserves the last word before the quiz: the basic structure is unwritten law guarding a written constitution, enforced by the very judges whose appointments it protects from politics. That circularity was the strongest argument against the doctrine in 1973, and it remains the right reason to read the doctrine\u2019s record before judging it \u2014 an election shield struck, a no-limitation clause struck, an appointments commission struck, and otherwise decades of restraint. The record, not the rhetoric, is why the republic kept it.' },
  { kind: 'quiz', title: 'Quiz: the basic structure in five questions', items: [
    { q: 'Which case first read the word law in Article 13 so as to exclude constitutional amendments, upholding the First Amendment\u2019s Article 31B device?', options: [
      'Shankari Prasad, 1951',
      'Golaknath, 1967',
      'Kesavananda Bharati, 1973',
      'Minerva Mills, 1980',
      'S.R. Bommai, 1994',
    ], answer: 0, explain: 'Shankari Prasad in 1951 upheld the Ninth Schedule and Article 31B by holding that the word law in Article 13 does not include amendments made under Article 368, since amendment is constituent power rather than ordinary lawmaking. Golaknath later reversed the reading and made the rights immune; Kesavananda replaced both readings with the basic-structure limit; Bommai belongs to President\u2019s rule, not to Article 13.' },
    { q: 'The Kesavananda Bharati bench of 24 April 1973 was:', options: [
      'eleven judges, splitting 6-5',
      'nine judges, splitting 5-4',
      'thirteen judges, splitting 6-7',
      'seven judges, splitting 4-3',
      'thirteen judges, splitting 7-6',
    ], answer: 4, explain: 'Thirteen judges sat \u2014 still the largest bench the Supreme Court has ever empanelled \u2014 and the basic-structure holding carried 7-6. The eleven-judge 6-5 bench belongs to Golaknath of 1967, whose absolute bar on rights-amendment Kesavananda displaced; reversing the ratio reverses the doctrine, since the six were the unlimited-power minority.' },
    { q: 'What did Minerva Mills do to the Forty-second Amendment\u2019s no-limitation clauses?', options: [
      'Upheld them as valid exercises of the constituent power',
      'Struck sections 4 and 55, holding the limited amending power itself basic',
      'Read them as applying only to the Ninth Schedule',
      'Referred them onward without deciding the question',
      'Held them valid but operating prospectively only',
    ], answer: 1, explain: 'Decided 31 July 1980, Minerva struck both surviving clauses \u2014 section 4\u2019s widened shield and section 55\u2019s Article 368(4) and (5) \u2014 because judicial review and the limited amending power are themselves basic features an amendment cannot destroy. The verdict also named the harmony between fundamental rights and directive principles as basic. The other options reverse or defer what the Court plainly did.' },
    { q: 'Waman Rao fixed the cut-off for Ninth Schedule protection at:', options: [
      'the date the constitution commenced, before any amendment',
      '24 April 1973, the day Kesavananda Bharati was decided',
      '31 July 1980, the day Minerva Mills was decided',
      '16 October 2015, the day the NJAC verdict came',
      'the date of each law\u2019s own enactment',
    ], answer: 1, explain: 'The cut-off is the Kesavananda decision date, 24 April 1973: entries made before that date stand sheltered under Waman Rao, and entries after it stand open to basic-structure review under IR Coelho. The commencement date belongs to no rule of protection, and a law\u2019s own enactment date matters only through its entry into the schedule.' },
    { q: 'The NJAC verdict of 16 October 2015 held that:', options: [
      'the basic-structure doctrine itself was invalid',
      'the NJAC law fell but the constitutional amendment stood',
      'the Ninety-ninth Amendment fell 4-1, judicial primacy being basic to independence',
      'judicial primacy was a mere convention, not enforceable',
      'appointments must pass entirely to the executive',
    ], answer: 2, explain: 'A bench struck the Ninety-ninth Amendment and the NJAC law together, 4-1, holding that the primacy of the judiciary in appointments is a component of the independence of the judiciary, itself a basic feature. Splitting the law from the amendment misreads the strike \u2014 both fell \u2014 and the convention option understates a holding the Court grounded in the basic structure.' },
  ] },
  { kind: 'exercises', title: 'Fifteen questions on the doctrine that bounds the amending power', sets: [
    { level: 'L1', questions: [
      { q: 'State the basic-structure doctrine in one sentence, and name the case and date that announced it.', solution: [
        'Split the sentence into a grant and a boundary: Article 368 lets Parliament add to, vary or repeal any provision of the constitution.',
        'Now, attach the boundary the same verdict drew: an amendment that damages or destroys a basic feature of the constitution exceeds the amending power.',
        'Hence one sentence does the work: Parliament may amend the constitution but may not destroy its basic structure.',
        'Pin the announcement to Kesavananda Bharati, decided 24 April 1973 by a bench of thirteen, splitting 7-6.',
      ], answer: 'Parliament may amend but not destroy the basic structure \u2014 Kesavananda Bharati, 24 April 1973, 13 judges, 7-6.' },
      { q: 'Which amendment wrote the no-limitation clauses into Article 368, which sections carried them, and which case removed them?', solution: [
        'Take the source: the Forty-second Amendment of 1976, the Emergency\u2019s constitutional overhaul.',
        'Now, name the carriers: section 55 added Article 368(4) and (5) \u2014 no amendment questioned in any court, no limitation whatever on the constituent power \u2014 and section 4 widened Article 31C\u2019s shield beside them.',
        'So, the removal: Minerva Mills, decided 31 July 1980, struck both sections as destructive of the basic structure.',
        'Hence the pair to quote in any answer: the Forty-second wrote them, Minerva unwrote them.',
      ], answer: 'the Forty-second Amendment of 1976 wrote them (sections 4 and 55); Minerva Mills, 31 July 1980, struck them.' },
    ] },
    { level: 'L2', questions: [
      { q: 'Distinguish the constituent power from ordinary legislative power, and say why the distinction decided Kesavananda Bharati.', solution: [
        'Split the two powers by their objects: ordinary legislative power makes law under the constitution; constituent power makes or remakes the constitution itself.',
        'Now, place Article 368: it lends Parliament a measured piece of constituent power \u2014 the power to amend \u2014 under a special-majority procedure.',
        'So, Shankari Prasad could say amendments are not law under Article 13 because amendment is constituent, not legislative, work; the reading shielded the amending power from the fundamental-rights bar.',
        'Hence Kesavananda turned on the same distinction: it accepted the constituent character of amendment but held that constituent power, too, is lent for amendment, not for destruction \u2014 the loan does not include the principal.',
      ], answer: 'constituent power remakes the constitution, legislative power works under it; Article 368 lends the first for amendment only, and Kesavananda held the loan excludes destruction.' },
      { q: 'Reconstruct Shankari Prasad\u2019s narrow reading of the word law in Article 13, and connect it to the First Amendment\u2019s Ninth Schedule device.', solution: [
        'Take the device first: the First Amendment of 1951 added Article 31B and the Ninth Schedule, placing listed laws \u2014 land reform above all \u2014 beyond fundamental-rights challenge.',
        'Now, the obstacle: Article 13 voids laws inconsistent with the fundamental rights, and a curtailment of property rights looks exactly like a law inconsistent with a right.',
        'So, the Court read the word law in Article 13 to cover ordinary lawmaking \u2014 ordinances, orders, rules, customs \u2014 but not constitutional amendments, which are constituent acts under Article 368.',
        'Hence the device stood: the amendment that created the shield was itself beyond the shield\u2019s reach, and land reform rode through.',
      ], answer: 'law in Article 13 excludes amendments, so the amendment creating Article 31B and the Ninth Schedule is not itself voidable under Article 13.' },
      { q: 'List the three moves of the Twenty-fourth Amendment and match each to the holding it answered.', solution: [
        'Take move one: Article 368 was recast to declare that Parliament, in exercise of its constituent power, may add to, vary or repeal any provision \u2014 a direct answer to Golaknath\u2019s constriction of the amending power.',
        'Now, move two: Article 13 was amended so that nothing in it applies to an amendment under Article 368 \u2014 reversing Golaknath\u2019s characterisation of amendments as law.',
        'So, move three: the amendment presented itself for validation \u2014 and Kesavananda upheld it, accepting the restored power while attaching the basic-structure boundary.',
        'Hence each move answered a specific Golaknath holding: the power restored, the law-tag removed, and the whole package carried to the Court for its seal.',
      ], answer: 'restore the power in Article 368; exempt amendments from Article 13; and have the package upheld \u2014 which Kesavananda did, with its boundary attached.' },
    ] },
    { level: 'L3', questions: [
      { q: '(exam-style) Trace the doctrinal reversal: what Golaknath held in 1967, what Kesavananda displaced in 1973, and what each did to the fundamental rights.', solution: [
        'Take Golaknath first: an eleven-judge bench, 6-5, held that amendments are law under Article 13, so Parliament cannot abridge or take away the fundamental rights \u2014 an absolute bar, softened only by prospective overruling.',
        'Now, take Kesavananda: the thirteen-judge bench, 7-6, formally departed \u2014 the Twenty-fourth Amendment stood, and amendments are not law within Article 13.',
        'So, the rights changed guardians: Golaknath shielded them by freezing amendment; Kesavananda released amendment and shielded them instead inside the basic structure, together with judicial review, federalism and the rule of law.',
        'Hence the reversal is real but the protection migrated: the rights lost an absolute shield and gained a bounded guardian with a wider reach.',
      ], answer: 'Golaknath: rights beyond amendment absolutely; Kesavananda: amendment restored, rights protected through the basic structure instead.' },
      { q: 'Compute the two founding splits side by side and state what the shared margin implies about the doctrine\u2019s early fragility.', solution: [
        'Now, write the two sums: Golaknath 6 + 5 = 11; Kesavananda 7 + 6 = 13.',
        'So, reduce each: the Golaknath majority carries five against, the Kesavananda majority six against \u2014 each holding carries its minority plus one.',
        'Check the shared structure: both margins are single votes, so each holding hung on one appointment \u2014 and Kesavananda\u2019s margin sat on the largest bench ever empanelled.',
        'Hence the early doctrine was a one-vote fence around the constitution, which is why the decade after 1973 is a story of appointments, amendments and the fight to move or hold the line.',
      ], answer: '11 = 6 + 5 and 13 = 7 + 6; both margins one vote, so the doctrine\u2019s survival rested on single appointments.', figures: [{ caption: 'The bench arithmetic: eleven dots split 6 \u2212 5 and thirteen dots split 7 \u2212 6, with the majority brackets marked', svg: pol6CSol1({ aria: 'Two rows of judge dots showing eleven split six and five and thirteen split seven and six with bracket labels' }) }] },
      { q: 'Explain the harmony of fundamental rights and directive principles as Minerva Mills framed it, and why the Court called the balance itself basic.', solution: [
        'Take the two parts: Part III rights are justiciable guarantees; Part IV directives are non-justiciable directions the state must keep in view when making law.',
        'Now, the Forty-second had tried to arm the directives with an unlimited shield \u2014 any law implementing any directive, standing beyond Articles 14 and 19.',
        'So, Minerva refused the hierarchy: neither part may annihilate the other, because the constitution was designed to walk on both \u2014 rights without directives starve the promise, directives without rights devour the citizen.',
        'Hence the balance itself is basic: destroying the equilibrium destroys a feature the whole design rests on, which is how a relation, not a clause, entered the census.',
      ], answer: 'the harmony is itself a basic feature: neither the rights nor the directives may be used to annihilate the other.' },
    ] },
    { level: 'L4', questions: [
      { q: '(exam-style) A clause declares that no amendment shall be called in question in any court and that the constituent power shall have no limitation. Reconstruct the Minerva reasoning that destroys such a clause.', solution: [
        'Split the clause into its two claims: the courts are shut out, and the power is declared infinite.',
        'Now, run the first claim against the census: judicial review is a basic feature, so an amendment shutting the courts attacks the structure in its own words \u2014 the shield is the offence.',
        'So, run the second: a limited amending power is itself basic, therefore a clause declaring the power unlimited claims, in one sentence, the right to destroy a basic feature \u2014 and destroys itself.',
        'Check the mechanism: the amendment is judged by the very structure it denies, so the no-limitation claim is self-referring and self-defeating rather than merely unwise.',
        'Hence both clauses fall together \u2014 which is what Minerva did to sections 4 and 55 of the Forty-second on 31 July 1980.',
      ], answer: 'the clauses fall because judicial review and the limited amending power are themselves basic: the no-limitation claim is self-referring and self-destroying.', figures: [{ caption: 'The Forty-second\u2019s two struck sections set against Minerva\u2019s holdings, with the strike marked between them', svg: pol6CSol2({ aria: 'Left panel listing sections 4 and 55 of the Forty-second Amendment, a struck arrow to a Minerva Mills panel listing what stood and what fell' }) }] },
      { q: '(exam-style) State what the amendment in Indira Nehru Gandhi v. Raj Narain had done to the election dispute, and name the basic features the Court invoked against it.', solution: [
        'Take the situation: a petition challenging the Prime Minister\u2019s election was pending, and an amendment was passed lifting disputes over that election beyond judicial review and validating it against the challenge in progress.',
        'Now, run the doctrine on the deed: free and fair elections are basic, and the amendment wrote the referee out of the one contest that produces every other office.',
        'So, the rule of law and judicial review stand beside it: a system that removes one election from all scrutiny removes the guarantee for every other.',
        'Hence the Court struck the shield \u2014 the doctrine\u2019s first application, and the proof that it reads what an amendment does, not only what it says.',
      ], answer: 'the amendment lifted the pending election dispute beyond review; free and fair elections, the rule of law and judicial review brought it down.' },
      { q: 'Bommai and IR Coelho each sat a bench of nine. State what each fixed, and what the pair closed together.', solution: [
        'Take Bommai (1994): secularism and federalism are basic features, and a proclamation under Article 356 is reviewable \u2014 President\u2019s rule becomes a constitutional act, tested in court and on the floor of the assembly.',
        'Now, take Coelho (2007): laws placed in the Ninth Schedule after the 24 April 1973 cut-off stand open to basic-structure review \u2014 the schedule shelters, the doctrine audits.',
        'So, pair them: Bommai patrols the vertical axis, the centre against the states; Coelho patrols the schedule, legislation against the structure.',
        'Hence the pair closed the two remaining gaps \u2014 the doctrine now watches both the dismissal of governments and the hiding of laws.',
      ], answer: 'Bommai made Article 356 reviewable and named secularism and federalism basic; Coelho opened post-cut-off Ninth Schedule laws to review; together, no gap in either direction.' },
    ] },
    { level: 'L5', questions: [
      { q: '(exam-style) Run the Waman Rao cut-off on a Ninth Schedule entry: state how the entry date decides the law\u2019s fate, and where IR Coelho\u2019s review enters.', solution: [
        'Split the test into its two stages: first the calendar, then the doctrine.',
        'Now, the calendar: an entry made before 24 April 1973 rides Waman Rao into shelter \u2014 the schedule\u2019s Article 31B protection holds against an ordinary fundamental-rights attack.',
        'So, an entry made after the cut-off stands on the other side of the ruler: the shelter does not close the basic-structure door.',
        'Next, the doctrine: for post-cut-off entries, a court asks whether the law\u2019s effects damage a basic feature; if they do, IR Coelho lets the shelter fall.',
        'Hence the date chooses the door and the doctrine audits the room \u2014 calendar first, structure second.',
      ], answer: 'before 24 April 1973: sheltered; after: open to basic-structure review \u2014 the entry date decides, IR Coelho audits.', figures: [{ caption: 'The cut-off ruler: sheltered entries before 24 April 1973, exposed entries after, with the cut-off flagged', svg: pol6CSol3({ aria: 'Ruler with shaded era before the cut-off, filled dots before it, open circles after, and the cut-off date flagged' }) }] },
      { q: 'Assemble the NJAC chain: from the independence of the judiciary to judicial primacy to the strike of 16 October 2015, and say what system survived.', solution: [
        'Take the premise: independence of the judiciary is a basic feature \u2014 no bench disputes it.',
        'Now, add the structural link: judicial appointments determine the judiciary\u2019s independence, so who appoints is not machinery but guard-rail.',
        'So, the Ninety-ninth Amendment and the NJAC law, which moved appointments to a commission where the judiciary\u2019s primacy was diluted, attacked the guard-rail itself.',
        'Next, the verdict: on 16 October 2015 the amendment and the law fell together, 4-1, judicial primacy held basic.',
        'Hence what survived was the system the verdict protected \u2014 appointments through the collegium \u2014 not because it is perfect, but because the alternative asked the amending power for more than it carries.',
      ], answer: 'independence is basic; primacy guards independence; the Ninety-ninth Amendment fell 4-1 on 16 October 2015; the collegium survived.' },
    ] },
    { level: 'L6', questions: [
      { q: 'The text of Article 368 names no limit on the amending power, yet the doctrine bounds it. Argue the textualist case against the doctrine, the structural case for it, and state the settled middle position.', solution: [
        'Take the textualist case: Article 368 prescribes procedure and declares the power of amendment without subject-matter limits; a judge-found boundary amends the constitution without Article 368 \u2014 unelected interpreters rewriting the amending clause.',
        'Now, the structural case: a constitution that could be amended into its own negation would not be higher law at all, and the amending power, being itself constitutional, must stay within the constitution\u2019s identity \u2014 self-preservation is the condition of every written constitution.',
        'So, weigh them: the textualist worry is real \u2014 the doctrine is unenumerated and open-textured \u2014 but the structural answer explains the practice, and no amendment has ever needed the doctrine more than the republic needed it during the Emergency.',
        'Hence the settled middle: the doctrine stands, but its content is disciplined case by case \u2014 the census of features grows only through reasoned judgments, which keeps the unwritten limit auditable even though it is unwritten.',
      ], answer: 'the doctrine is textually unanchored yet structurally necessary; the settled position bounds it through case-by-case reasoned development.' },
      { q: '(exam-style) Evaluate the claim: the basic structure doctrine replaced the constitution\u2019s written text with judicial judgment. Give the strongest support, the strongest reply, and your own reasoned position.', solution: [
        'Now, state the claim at full strength: after 1973 the operative constitution includes features no text lists, so the final arbiter of what the constitution means is a majority of judges, not the document or the amending majority.',
        'So, give the strongest support: the doctrine struck down amendments that satisfied every formal requirement of Article 368 \u2014 texts passed by supermajorities that vanish from the operative constitution exactly as if a third chamber had vetoed them.',
        'Next, the strongest reply: the doctrine has struck few instruments and guarded the one thing every written constitution presupposes \u2014 that the amending power cannot be turned against the constitution\u2019s own existence; a written text without that guard is a lease, not a law.',
        'Check the balance against the record: the Emergency\u2019s no-limitation clauses and the election-case shield were the doctrine\u2019s actual targets \u2014 both aimed at the constitution\u2019s identity, not at policy.',
        'Hence a defensible position: the claim overstates substitution \u2014 the doctrine reads the text against its own structure rather than replacing it \u2014 but it rightly warns that the guard depends on judicial discipline, which is why every later verdict in this lesson reasons so carefully.',
      ], answer: 'the doctrine reads the text against its structure rather than replacing it; the true cost is dependence on judicial restraint, and the record of its use supports keeping it.' },
    ] },
  ] },
] as any[]

export const lessonPol603: Lesson = {
  id: 'pol-basic-structure-earned',
  number: '6.3',
  title: 'The Basic Structure Earned',
  concepts: [
    'Shankari Prasad to Golaknath',
    'Kesavananda Bharati 1973',
    'the basic-structure doctrine',
    'Minerva Mills and the balance',
    'Waman Rao cut-off',
    'the doctrine in the courts',
    'the amending power bounded',
  ],
  objectives: [
    'Recite the ten-case chain from Shankari Prasad 1951 to the NJAC verdict of 16 October 2015 and state what each decision did to the amending power.',
    'Run the word-law argument: how Article 13 read narrow in 1951, absolute in 1967, and bounded in 1973.',
    'Place the Parliament response chain — the Twenty-fourth, Twenty-fifth, Twenty-sixth and Forty-second Amendments — against the judicial answers that met them.',
    'State the Minerva doubling — the limited amending power and the FR/DPSP harmony as themselves basic — and the strike of sections 4 and 55.',
    'Apply the Waman Rao cut-off of 24 April 1973 to Ninth Schedule entries and connect it to IR Coelho\u2019s review.',
    'Work with the fifteen-feature census honestly: as a judicial, cumulative map, not a schedule in the text.',
  ],
  prerequisites: ['pol-constitutions-rule-of-law', 'pol-rights-duties-directives'],
  sources: ['source:pol-run48-ground', 'source:laxmikanth-scan', 'source:indian-kanoon'],
  blocks: pol6CBlocks as any,
}
