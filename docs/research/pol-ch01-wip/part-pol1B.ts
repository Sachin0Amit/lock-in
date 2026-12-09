import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat B palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1B = {
  ink: '#166534',
  mid: '#65a30d',
  teal: '#0d9488',
  tealInk: '#0f766e',
  amber: '#d97706',
  orange: '#ea580c',
  red: '#dc2626',
  green: '#16a34a',
  panel: '#fef3c7',
  panel2: '#ffedd5',
  sep: '#fcd34d',
  faint: '#5eead4',
  white: '#ffffff',
  paper: '#fffdf5',
}
const f1B = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1B = (v: number): number => Math.round(v * 10) / 10

const pol1BTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1B.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1B(x)}" y="${r1B(y)}" font-family="${f1B}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1BLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1B.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1B(x1)}" y1="${r1B(y1)}" x2="${r1B(x2)}" y2="${r1B(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1BRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1B(x)}" y="${r1B(y)}" width="${r1B(w)}" height="${r1B(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1BBar = pol1BRect

const pol1BDot = (x: number, y: number, color = c1B.ink, r = 4): string =>
  `<circle cx="${r1B(x)}" cy="${r1B(y)}" r="${r}" fill="${color}"/>`

const pol1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c1B.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol1BLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1B(x2)},${r1B(y2)} ${r1B(bx + px * 4.5)},${r1B(by + py * 4.5)} ${r1B(bx - px * 4.5)},${r1B(by - py * 4.5)}" fill="${color}"/>`
}

const pol1BSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — Weber's three pure types */
const pol1BFig1 = (o: { aria: string }): string => {
  const W = 880, H = 444
  const p: string[] = []
  p.push(pol1BTxt(440, 30, 'Weber\u2019s three pure types of legitimate rule (Economy and Society, 1922)', 13.5, c1B.ink, 'middle', '700'))
  const panels: Array<[number, string, string, string, string, string]> = [
    [60, 'TRADITIONAL', 'obedience is owed to', 'the sanctity of age-old rules\nand powers \u2014 patriarch, priest,\nthe elders\u2019 council', c1B.panel, c1B.green],
    [330, 'CHARISMATIC', 'obedience is owed to', 'the exceptional leader\u2019s\npersonal gift \u2014 the prophet,\nthe hero, the founder', c1B.panel2, c1B.amber],
    [600, 'LEGAL-RATIONAL', 'obedience is owed to', 'the impersonal legal order\nand the office, not the person\n\u2014 the modern state', c1B.panel, c1B.orange],
  ]
  for (const [x, big, mid, small, fill, stroke] of panels) {
    p.push(pol1BRrect(x, 70, 220, 160, 12, fill, stroke, 2))
    const lines = small.split('\n')
    p.push(pol1BTxt(x + 110, 100, big, 13, c1B.ink, 'middle', '700'))
    p.push(pol1BTxt(x + 110, 122, mid, 11.5, c1B.tealInk, 'middle'))
    lines.forEach((l, k) => p.push(pol1BTxt(x + 110, 146 + k * 17, l, 10.5, c1B.teal, 'middle')))
  }
  p.push(pol1BTxt(440, 262, 'PURE types: real regimes MIX the three \u2014 the exam answer names the dominant ground', 12, c1B.tealInk, 'middle'))
  /* the stability ladder */
  const base = 380, scale = 1.5
  p.push(pol1BLine(90, base, 790, base, c1B.ink, 1.8))
  const stabs: Array<[number, number, string, string]> = [
    [150, 55, 'charismatic', c1B.amber],
    [400, 90, 'traditional', c1B.green],
    [650, 110, 'legal-rational', c1B.orange],
  ]
  for (const [x, h, name, col] of stabs) {
    p.push(pol1BBar(x, base - h, 110, h, col, c1B.amber, 1.8))
    p.push(pol1BTxt(x + 55, base + 22, name, 11.5, c1B.tealInk, 'middle'))
  }
  p.push(pol1BTxt(440, 430, 'institutionalised legitimacy outlives persons: the ladder is Weber\u2019s own succession problem solved', 12.5, c1B.orange, 'middle', '700'))
  return pol1BSvg(W, H, o.aria, p)
}

/* B2 — authority vs power vs legitimacy chain */
const pol1BFig2 = (o: { aria: string }): string => {
  const W = 800, H = 330
  const p: string[] = []
  p.push(pol1BTxt(400, 30, 'the conversion chain: power \u2192 authority \u2192 legitimacy', 13.5, c1B.ink, 'middle', '700'))
  p.push(pol1BRrect(60, 100, 200, 90, 12, c1B.panel, c1B.amber, 1.8))
  p.push(pol1BTxt(160, 132, 'POWER', 13, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(160, 156, 'A can move B', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(160, 174, '(seat A\u2019s relation)', 10.5, c1B.teal, 'middle'))
  p.push(pol1BArrow(265, 145, 300, 145, c1B.amber, 2.2))
  p.push(pol1BTxt(283, 92, 'claimed', 10, c1B.amber, 'middle', '700'))
  p.push(pol1BRrect(305, 100, 200, 90, 12, c1B.panel2, c1B.green, 1.8))
  p.push(pol1BTxt(405, 132, 'AUTHORITY', 13, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(405, 156, 'A may command B', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(405, 174, '(the right to rule)', 10.5, c1B.teal, 'middle'))
  p.push(pol1BArrow(510, 145, 545, 145, c1B.amber, 2.2))
  p.push(pol1BTxt(528, 92, 'recognised', 10, c1B.amber, 'middle', '700'))
  p.push(pol1BRrect(550, 100, 200, 90, 12, c1B.paper, c1B.orange, 1.8))
  p.push(pol1BTxt(650, 132, 'LEGITIMACY', 13, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(650, 156, 'B believes A\u2019s rule', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(650, 174, 'is right (the belief)', 10.5, c1B.teal, 'middle'))
  p.push(pol1BTxt(400, 240, 'each arrow is a CONVERSION the institutions must earn and keep \u2014 and each can', 12.5, c1B.orange, 'middle', '700'))
  p.push(pol1BTxt(400, 262, 'fail separately: power without authority (the usurper), authority without', 12, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(400, 280, 'legitimacy (the foreign-backed regime), legitimacy without power (the exile)', 12, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(400, 310, 'the three failures are the exam\u2019s favourite case grid', 11.5, c1B.teal, 'middle'))
  return pol1BSvg(W, H, o.aria, p)
}

/* B3 — Lipset's two keys */
const pol1BFig3 = (o: { aria: string }): string => {
  const W = 820, H = 460
  const p: string[] = []
  p.push(pol1BTxt(410, 30, 'Lipset\u2019s two keys: effectiveness and legitimacy are distinct scales', 13.5, c1B.ink, 'middle', '700'))
  /* quadrant */
  const ox = 140, oy = 90, wq = 300, hq = 300
  p.push(pol1BLine(ox, oy, ox, oy + hq, c1B.ink, 1.8))
  p.push(pol1BLine(ox, oy + hq, ox + wq, oy + hq, c1B.ink, 1.8))
  p.push(pol1BTxt(ox - 16, oy + hq / 2, 'LEGITIMACY', 11, c1B.tealInk, 'middle', '700'))
  p.push(pol1BTxt(ox + wq / 2, oy + hq + 26, 'EFFECTIVENESS', 11, c1B.tealInk, 'middle', '700'))
  const quads: Array<[number, number, string, string]> = [
    [ox + wq * 0.25, oy + hq * 0.25, 'LEGITIMATE\nLOW-EFFECTIVE', 'the loved but failing\n(the exile government)'],
    [ox + wq * 0.75, oy + hq * 0.25, 'LEGITIMATE\nEFFECTIVE', 'the stable regime\n(the exam\u2019s ideal type)'],
    [ox + wq * 0.25, oy + hq * 0.75, 'ILLEGITIMATE\nLOW-EFFECTIVE', 'the collapsing\n(the failed state)'],
    [ox + wq * 0.75, oy + hq * 0.75, 'ILLEGITIMATE\nEFFECTIVE', 'the efficient usurper\n(delivers, but not owed)'],
  ]
  for (const [qx, qy, big, small] of quads) {
    const lines = big.split('\n')
    lines.forEach((l, k) => p.push(pol1BTxt(qx, qy + k * 15, l, 10.5, c1B.ink, 'middle', '700')))
    const sl = small.split('\n')
    sl.forEach((l, k) => p.push(pol1BTxt(qx, qy + 34 + k * 14, l, 9.5, c1B.tealInk, 'middle')))
  }
  /* the danger zones annotated */
  p.push(pol1BRrect(520, 90, 250, 130, 12, c1B.panel2, c1B.amber, 1.8))
  p.push(pol1BTxt(645, 118, 'THE USURPER\u2019S DILEMMA', 12, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(645, 142, 'effectiveness can EARN legitimacy', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(645, 160, '(Lipset\u2019s own hedge) \u2014 but slowly,', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(645, 178, 'and only if the delivery is', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(645, 196, 'converted into owed-ness', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BRrect(520, 250, 250, 130, 12, c1B.panel, c1B.red, 1.8))
  p.push(pol1BTxt(645, 278, 'THE EXILE\u2019S DILEMMA', 12, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(645, 302, 'legitimacy without effectiveness', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(645, 320, 'decays: owed-ness cannot', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(645, 338, 'survive endless failure \u2014', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(645, 356, 'both keys must turn', 10.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(410, 440, 'the exam form: place a named regime in the quadrant, then state which key is failing', 12.5, c1B.orange, 'middle', '700'))
  return pol1BSvg(W, H, o.aria, p)
}

/* B4 — de facto vs de jure */
const pol1BFig4 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(pol1BTxt(400, 30, 'de facto against de jure: the two ledgers of rule', 13.5, c1B.ink, 'middle', '700'))
  p.push(pol1BRrect(60, 80, 320, 220, 12, c1B.panel, c1B.amber, 1.8))
  p.push(pol1BTxt(220, 110, 'DE FACTO (the fact of power)', 12.5, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(220, 138, 'controls the territory today', 11.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(220, 158, 'collects the taxes, holds the guns', 11.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(220, 196, 'measured by SEAT A\u2019s faces:', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(220, 214, 'decisions, agendas, wants', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(220, 248, 'recognised by no one\u2019s belief \u2014', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(220, 266, 'mere capability', 11, c1B.teal, 'middle'))
  p.push(pol1BRrect(420, 80, 320, 220, 12, c1B.panel2, c1B.green, 1.8))
  p.push(pol1BTxt(580, 110, 'DE JURE (the right to rule)', 12.5, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(580, 138, 'recognised as owed \u2014 by law,', 11.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(580, 158, 'by other states, by one\u2019s own people', 11.5, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(580, 196, 'measured by BELIEF:', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(580, 214, 'the legitimacy census (seat B\u2019s own)', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(580, 248, 'can exist in exile \u2014 a government', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(580, 266, 'with no territory but the claim', 11, c1B.teal, 'middle'))
  p.push(pol1BTxt(400, 340, 'the failed conversions: power − authority, authority − legitimacy; the exam grid:', 12.5, c1B.orange, 'middle', '700'))
  p.push(pol1BTxt(400, 362, 'de jure only (the exile) \u2014 and each cell has a named historical family', 12.5, c1B.orange, 'middle', '700'))
  p.push(pol1BTxt(400, 388, 'seat C\u2019s sovereignty question is exactly this grid drawn on a map', 11.5, c1B.tealInk, 'middle'))
  return pol1BSvg(W, H, o.aria, p)
}

/* S1 — the three failures grid */
const pol1BSol1 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1BTxt(400, 30, 'the three conversion failures: the case grid', 13.5, c1B.ink, 'middle', '700'))
  const cells: Array<[number, number, string, string, string]> = [
    [70, 70, 'POWER, NO AUTHORITY', 'the usurper: commands the streets, owed nothing', c1B.red],
    [300, 70, 'AUTHORITY, NO LEGITIMACY', 'the imposed client: the papers are signed, the belief is absent', c1B.amber],
    [530, 70, 'LEGITIMACY, NO POWER', 'the exile: the belief survives, the territory does not', c1B.teal],
  ]
  for (const [x, y, big, small, col] of cells) {
    p.push(pol1BRrect(x, y, 220, 150, 12, c1B.paper, col, 1.8))
    p.push(pol1BTxt(x + 110, y + 32, big, 11.5, col, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 30) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.forEach((l, k) => p.push(pol1BTxt(x + 110, y + 62 + k * 16, l, 10, c1B.tealInk, 'middle')))
  }
  p.push(pol1BTxt(400, 262, 'each cell names a historical family: the coup, the client regime, the government-in-exile', 12.5, c1B.orange, 'middle', '700'))
  p.push(pol1BTxt(400, 300, 'the exam task: name the cell a case occupies, then state WHICH conversion failed', 12.5, c1B.orange, 'middle', '700'))
  p.push(pol1BTxt(400, 340, 'the settled state occupies none of the cells \u2014 all three conversions complete', 11.5, c1B.tealInk, 'middle'))
  return pol1BSvg(W, H, o.aria, p)
}

/* S2 — the succession ladder */
const pol1BSol2 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(pol1BTxt(390, 30, 'the succession problem: why legal-rational wins the long game', 13.5, c1B.ink, 'middle', '700'))
  const base = 260, scale = 1.4
  p.push(pol1BLine(80, base, 700, base, c1B.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [130, 100, 'charismatic:\nends with the person', c1B.amber],
    [360, 150, 'traditional:\nends with the dynasty', c1B.green],
    [590, 190, 'legal-rational:\nends never \u2014 the office continues', c1B.orange],
  ]
  for (const [x, h, label, col] of bars) {
    p.push(pol1BBar(x, base - h, 120, h, col, c1B.amber, 1.8))
    const lines = label.split('\n')
    lines.forEach((l, k) => p.push(pol1BTxt(x + 60, base + 22 + k * 15, l, 10, c1B.tealInk, 'middle')))
  }
  p.push(pol1BTxt(390, 330, 'the founder\u2019s gift cannot be willed \u2014 routinisation (the office) is the only succession', 12.5, c1B.orange, 'middle', '700'))
  return pol1BSvg(W, H, o.aria, p)
}

/* S3 — the effectiveness-legitimacy quadrant worked */
const pol1BSol3 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(pol1BTxt(390, 30, 'the quadrant worked: two regimes, two failing keys', 13.5, c1B.ink, 'middle', '700'))
  p.push(pol1BRrect(60, 70, 320, 190, 12, c1B.panel2, c1B.amber, 1.8))
  p.push(pol1BTxt(220, 100, 'REGIME X (the efficient usurper)', 12, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(220, 128, 'delivers growth, order, services', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(220, 148, 'owed-ness: near zero', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(220, 186, 'the failing key: LEGITIMACY', 11.5, c1B.orange, 'middle', '700'))
  p.push(pol1BTxt(220, 206, 'risk: everything, the day delivery slips', 10.5, c1B.teal, 'middle'))
  p.push(pol1BRrect(430, 70, 320, 190, 12, c1B.panel, c1B.red, 1.8))
  p.push(pol1BTxt(590, 100, 'REGIME Y (the loved failure)', 12, c1B.ink, 'middle', '700'))
  p.push(pol1BTxt(590, 128, 'deeply owed, delivers chaos', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(590, 148, 'owed-ness: high', 11, c1B.tealInk, 'middle'))
  p.push(pol1BTxt(590, 186, 'the failing key: EFFECTIVENESS', 11.5, c1B.red, 'middle', '700'))
  p.push(pol1BTxt(590, 206, 'risk: the belief decays with each failure', 10.5, c1B.teal, 'middle'))
  p.push(pol1BTxt(390, 300, 'both keys must turn \u2014 the quadrant is a DIAGNOSTIC, not a census', 12.5, c1B.orange, 'middle', '700'))
  return pol1BSvg(W, H, o.aria, p)
}

export const lessonPol1B: Lesson = {
  id: 'pol-authority-and-legitimacy',
  number: '1.2',
  title: 'Authority and Legitimacy',
  concepts: [
    'authority as the right to rule',
    'Weber\u2019s three pure types',
    'traditional, charismatic, legal-rational',
    'legitimacy as belief',
    'Lipset\u2019s effectiveness and legitimacy',
    'de facto versus de jure rule',
    'the succession problem',
    'routinisation of charisma',
  ],
  objectives: [
    'Define authority as the right to rule and distinguish it from seat A\u2019s raw power',
    'State Weber\u2019s three pure types with their grounds of obedience and their succession prospects',
    'Define legitimacy as belief and connect it to the de facto/de jure ledger distinction',
    'Apply Lipset\u2019s two keys \u2014 effectiveness and legitimacy \u2014 as a diagnostic quadrant',
    'Diagnose the three conversion failures (power without authority, authority without legitimacy, legitimacy without power) in named cases',
  ],
  prerequisites: ['pol-power-and-its-faces'],
  sources: ['heywood-politics', 'ncert-political-theory'],
  blocks: [
    { kind: 'heading', text: 'From being able to being owed' },
    {
      kind: 'para',
      text: 'Seat A ended on the compliance spectrum\u2019s cheapest currency: authority, the segment where compliance costs the enforcer nothing. This lesson buys that currency \u2014 by naming what it is and how it is minted. POWER is the relation: A can move B. AUTHORITY is the relation\u2019s conversion: A may command B \u2014 the command is a RIGHT, owed before any particular order is given. The conversion is the most consequential transaction in political life, because authority\u2019s compliance is free while power\u2019s must be bought with force or benefits every single time. The exam papers test the conversion\u2019s grammar in every paper: define the right to rule, name its grounds, and diagnose the regimes where the mint has failed.',
    },
    {
      kind: 'para',
      text: 'The conversion\u2019s product is a BELIEF in the commanded \u2014 which brings the second keyword: LEGITIMACY. Legitimacy is not a document and not a feeling of contentment; it is the settled conviction among the ruled that this rule is RIGHT \u2014 that its commands are owed. The chain runs: power claimed \u2192 authority exercised \u2192 legitimacy believed. Each arrow is a conversion the institutions must earn and keep, and each can fail separately \u2014 the failure grid that ends this lesson is the exam\u2019s favourite case taxonomy.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Authority and legitimacy, formally',
      text: 'Authority is said to be the INSTITUTIONALISED RIGHT to rule \u2014 the claim that commands are owed, held by an office or a person. Legitimacy is said to be the BELIEF, on the ruled\u2019s side, that this right is genuine. Thus, $\\text{authority} \\equiv \\text{the claimed right} \\quad \\text{and} \\quad \\text{legitimacy} \\equiv \\text{the believed right}$. Authority is the claim; legitimacy is the claim\u2019s acceptance. The two travel together in settled regimes and divorce in crises.',
    },
    {
      kind: 'figure',
      caption: 'The conversion chain: power (A can move B) claimed into authority (A may command B), recognised into legitimacy (B believes the rule is right). Each arrow can fail separately \u2014 the usurper, the client regime, the exile.',
      svg: pol1BFig2({ aria: 'Three boxes joined by arrows: POWER can move B, AUTHORITY may command B, LEGITIMACY believes the rule is right; footnote: each conversion can fail separately and the three failures are the exam\u2019s favourite case grid.' }),
    },
    { kind: 'heading', text: 'Weber\u2019s three pure types' },
    {
      kind: 'para',
      text: 'The century\u2019s definitive answer to HOW the conversion succeeds came from Max Weber (1864-1920), whose sociology of domination classifies legitimate rule into THREE PURE TYPES by the GROUND of the ruled\u2019s belief. TRADITIONAL authority: obedience is owed to the sanctity of age-old rules and powers \u2014 the patriarch\u2019s house, the priest\u2019s office, the elders\u2019 council; the commanded act is owed because it has ALWAYS been owed. CHARISMATIC authority: obedience is owed to the exceptional leader\u2019s personal gift \u2014 the prophet\u2019s revelation, the hero\u2019s victory, the founder\u2019s vision; the command is owed because of WHO commands. LEGAL-RATIONAL authority: obedience is owed to the impersonal legal order \u2014 the office, not its occupant; the command is owed because it issues from the rules themselves. Figure 1 draws the triad.',
    },
    {
      kind: 'figure',
      caption: 'Weber\u2019s three pure types with their grounds of obedience, and the stability ladder beneath: charismatic rule ends with the person, traditional with the dynasty, legal-rational never \u2014 the office continues. Pure types are analytic poles; real regimes mix them.',
      svg: pol1BFig1({ aria: 'Three panels: traditional, charismatic and legal-rational authority with their grounds of obedience, above a stability ladder of three bars; footnote: institutionalised legitimacy outlives persons.' }),
    },
    {
      kind: 'para',
      text: 'Two cautions make the triad exam-safe. FIRST: the types are PURE \u2014 analytic poles, not descriptions; real regimes mix grounds (a modern democracy carries legal-rational machinery, traditional reverence for its founding documents, and charismatic leaderships at every election). The exam answer names the DOMINANT ground, never a pure specimen. SECOND: the types are grounds of BELIEF, not merits \u2014 Weber\u2019s is a sociology, not an endorsement; a traditional despotism and a legal-rational one are equally legitimate ON THEIR OWN GROUNDS if the belief holds.',
    },
    { kind: 'heading', text: 'The succession problem and routinisation' },
    {
      kind: 'para',
      text: 'The triad\u2019s deepest consequence is the SUCCESSION problem, and Weber named it precisely. Charismatic authority is personal: the prophet\u2019s gift cannot be willed to a successor, so the movement faces a crisis at the founder\u2019s death \u2014 and resolves it by ROUTINISATION: the charisma is deposited into an office, a text, a lineage, or an institution, converting the personal gift into one of the other two types. Traditional authority succeeds by dynasty \u2014 the rule passes to the heir, and the belief transfers with the blood or the office. Legal-rational authority solves succession completely: the OFFICE continues, whoever occupies it \u2014 the modern state\u2019s great invention, and the reason the stability ladder in Figure 1 rises toward legal-rational.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Routinisation, the exam\u2019s one-word essay',
      text: 'Routinisation of charisma (Verallt\u00e4glichung) is the process by which a founder\u2019s personal authority is converted into durable institutional form \u2014 a party, a scripture, a bureaucracy, a dynasty. Every revolutionary movement\u2019s second decade is a routinisation case study, and the exam answer names the mechanism, the deposit-instrument (office, text, lineage), and the residual charisma the institution still spends.',
    },
    { kind: 'heading', text: 'Legitimacy\u2019s two keys: Lipset\u2019s quadrant' },
    {
      kind: 'para',
      text: 'Legitimacy lives on its own scale, and Martin Lipset\u2019s classic formulation pairs it with a second scale the two-key diagnostics require: EFFECTIVENESS \u2014 the regime\u2019s actual delivery of what it promises (order, growth, services). The two scales are INDEPENDENT: a regime can be effective and illegitimate (the efficient usurper), legitimate and ineffective (the loved failure), both, or neither. Lipset\u2019s quadrant is political diagnosis\u2019s basic instrument: place the regime, name the failing key, predict the risk. Figure 3 draws it.',
    },
    {
      kind: 'figure',
      caption: 'Lipset\u2019s two keys as a quadrant: legitimacy on one axis, effectiveness on the other, with the four regime cells and their named dilemmas. The usurper\u2019s dilemma: delivery can slowly EARN owed-ness. The exile\u2019s: owed-ness decays under endless failure.',
      svg: pol1BFig3({ aria: 'A quadrant with legitimacy and effectiveness axes and four labelled cells, beside two panels: the usurper\u2019s dilemma and the exile\u2019s dilemma; footnote: both keys must turn.' }),
    },
    {
      kind: 'para',
      text: 'The quadrant\u2019s dynamic reading is the exam\u2019s deepest ask. The USURPER\u2019S DILEMMA: effectiveness can slowly EARN legitimacy \u2014 delivery converted into owed-ness across years of good rule \u2014 but the conversion is slow, contingent, and reversible at the first crisis. The EXILE\u2019S DILEMMA: legitimacy without effectiveness DECAYS \u2014 owed-ness cannot survive endless failure, which is why beloved governments fall faster than hated ones once delivery collapses. Both keys must turn, and the order in which they fail determines which crisis the regime faces first.',
    },
    { kind: 'heading', text: 'De facto against de jure' },
    {
      kind: 'para',
      text: 'The legal register records the same distinction in two Latin tags the exam papers use verbatim. DE FACTO rule is the FACT of power: the territory controlled today, the taxes collected, the guns held \u2014 measured by seat A\u2019s three faces, believed by nobody. DE JURE rule is the RIGHT to rule: recognised as owed \u2014 by law, by other states, by one\u2019s own people \u2014 and capable of existing in EXILE, a government with no territory but its claim. Figure 4 draws the two ledgers, and seat C\u2019s sovereignty lesson is precisely this grid drawn on a map.',
    },
    {
      kind: 'figure',
      caption: 'De facto against de jure: the fact of power (capability, measured by the faces) against the right to rule (recognition, measured by belief). A regime can hold both, either, or neither \u2014 the usurper, the client, the exile.',
      svg: pol1BFig4({ aria: 'Two panels: de facto rule controlling territory and taxes, de jure rule recognised as owed even in exile; footnote: the exam grid and the sovereignty bridge.' }),
    },
    { kind: 'heading', text: 'The three conversion failures' },
    {
      kind: 'para',
      text: 'The chapter\u2019s case taxonomy assembles the conversions\u2019 three failure modes, and the exam papers test them as a grid. POWER WITHOUT AUTHORITY: the usurper \u2014 commands the streets, owed nothing; every act of compliance is purchased, and the regime\u2019s budget (seat A\u2019s diagnosis) never stops growing its force line. AUTHORITY WITHOUT LEGITIMACY: the imposed client \u2014 the papers are signed and the offices filled, but the belief is absent; authority\u2019s forms persist while its substance is hollow. LEGITIMACY WITHOUT POWER: the exile \u2014 the belief survives, the territory does not; a government-in-exile holds the de jure ledger while the de facto ledger belongs to another. Figure S1 draws the grid; the settled state occupies none of its cells.',
    },
    {
      kind: 'derivation',
      title: 'Why legal-rational authority solves succession completely',
      statement: 'Claim: of Weber\u2019s three pure types, only legal-rational authority survives succession without transformation.',
      steps: [
        { label: 'Charismatic case', explanation: 'The belief attaches to the PERSON and their exceptional gift. The successor is, by definition, not the founder \u2014 so the belief\u2019s ground vanishes at succession. The type is self-liquidating across generations.' },
        { label: 'Traditional case', explanation: 'The belief attaches to the age-old order and passes through the lineage. Succession works within the dynasty \u2014 but the type cannot SURVIVE the dynasty\u2019s fall, and it cannot absorb novelty the tradition did not encode.' },
        { label: 'Legal-rational case', explanation: 'The belief attaches to the IMPERSONAL ORDER: the office, the procedure, the constitution. Succession is just the office\u2019s next occupant \u2014 the belief\u2019s ground is untouched by who fills it.' },
        { label: 'Composition', explanation: 'Hence the stability ladder: charisma ends with the person, tradition with the dynasty, legal-rational with neither \u2014 the modern state\u2019s succession machine is the type\u2019s institutional dividend.' },
      ],
      result: 'Hence only legal-rational authority survives succession without transformation, which is why every durable modern regime routinises its founders into offices. For example, the exam\u2019s one-word answer to \u201chow do revolutionary movements survive their founders?\u201d is routinisation.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the legitimacy register',
      text: 'UGC NET Political Science unit 1 tests Weber\u2019s triad verbatim (types, grounds, succession) and Lipset\u2019s two keys as a diagnostic; CUET-UG asks the types as one-liners; UPSC GS-II asks legitimacy crises as governance-case frames. The recurring traps: calling charisma \u201cpopularity\u201d (it is a GROUND of belief, not a poll number), treating legitimacy as legal validity (a regime can be legal and illegitimate), and reading the pure types as descriptions rather than analytic poles.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) authority is the institutionalised right to rule; legitimacy is the belief that the right is genuine. (ii) The conversion chain power \u2192 authority \u2192 legitimacy can fail at each arrow \u2014 the usurper, the client, the exile. (iii) Weber\u2019s three pure types ground the belief in tradition, charisma, or the impersonal legal order. (iv) The types are poles, mixed in every real regime; the exam names the dominant ground. (v) Charismatic authority faces the succession crisis and survives only by routinisation; legal-rational solves succession structurally. (vi) Lipset\u2019s two keys \u2014 effectiveness and legitimacy \u2014 are independent scales; both must turn. (vii) The de facto and de jure ledgers record fact and right; seat C draws them on a map. The next lesson asks what it is that all these beliefs and claims are ABOUT \u2014 the state.',
    },
    {
      kind: 'example',
      title: 'The quadrant worked, one line per regime',
      statement: 'Regime X delivers growth and order but is owed nothing; regime Y is deeply owed and delivers chaos. Diagnose both with Lipset\u2019s keys.',
      steps: [
        'Regime X: effectiveness high, legitimacy near zero \u2014 the efficient usurper\u2019s cell.',
        'Its failing key is LEGITIMACY: every crisis threatens, because compliance is purchased, not owed.',
        'Regime Y: legitimacy high, effectiveness failing \u2014 the loved failure\u2019s cell.',
        'Its failing key is EFFECTIVENESS: owed-ness decays with each failure \u2014 the belief\u2019s decay is the collapse\u2019s leading indicator.',
      ],
    },
    { kind: 'heading', text: 'Weber\u2019s triad, case by case' },
    {
      kind: 'para',
      text: 'The triad earns its exam weight case by case, ground first, so take each pure type at its texture. TRADITIONAL authority grounds obedience in the sanctity of age-old rules, and Weber\u2019s own subtypes give it three named costumes the papers quote. GERONTOCRATIC: the elders\u2019 council rules \u2014 obedience flows to age itself, the eldest deciding because the eldest have always decided. PATRIARCHAL: the household head\u2019s authority extended to the estate \u2014 the father\u2019s command inside the house scaled outward until the whole manor, and everyone on it, counts as family. PATRIMONIAL: the ruler\u2019s personal household staffed the state \u2014 servants become ministers, and the office is a personal grant, revocable at will, held at the master\u2019s pleasure. All three share one logic: obedience is owed to the person clothed in tradition, never to a rule standing above him.',
    },
    {
      kind: 'para',
      text: 'CHARISMATIC authority is the triad\u2019s storm. Its bearer may be the prophet with a revelation, the war leader with victories, the revolutionary founder with a vision \u2014 in every case obedience is owed to the PERSON and the gift, never to any office the person happens to occupy. The gift is held to be extraordinary, quasi-transcendent; followers do not comply because a procedure says so but because the leader\u2019s mission compels belief. That ground gives charisma its unmatched mobilising power and its two standing perils, which Weber named and the papers examine year after year. The first is SUCCESSION: the gift dies with its bearer, because a gift cannot be inherited, elected or appointed into another body. The second is THE EVERYDAY: charisma is a permanent emergency \u2014 it feeds on fresh miracles, founding energy and war, and starves in the ordinary administration of taxes, schools and drains.',
    },
    {
      kind: 'para',
      text: 'LEGAL-RATIONAL authority is the triad\u2019s settled answer to both perils. Obedience here is owed to the IMPERSONAL ORDER \u2014 to the office, not its holder: a minister\u2019s signature carries weight because the statute authorises the signature, and the signature outlives the minister. Weber read the modern BUREAUCRACY as legal-rational authority\u2019s carrier, and its salient marks are a standard exam list. THE WRITTEN FILE records every act; the JURISDICTIONAL SPHERE bounds each office to a defined competence; MERIT ENTRY fills offices by examination and qualification rather than birth or purchase; the SALARY detaches office-holding from personal profit; the HIERARCHY subordinates each lower office to a higher one in a fixed ladder. Together the marks build an authority that keeps working through succession, scandal and death \u2014 the machine-like quality Weber saw beneath every modern state.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'Weber\u2019s two texts, pinned for the papers',
      text: 'The triad\u2019s home texts are exam-grade citations. \u201cPolitics as a Vocation\u201d, Weber\u2019s lecture of 1919, supplies two quotable anchors: the state\u2019s claim to the MONOPOLY OF LEGITIMATE PHYSICAL VIOLENCE within a territory, and the politician\u2019s ETHIC OF RESPONSIBILITY \u2014 answering for the foreseeable consequences of one\u2019s actions \u2014 set against the rival ethic of conviction. Economy and Society, published posthumously in 1922, carries the full typology of legitimate rule. Weber lived 1864-1920; the sociology outlived the sociologist by exactly the margin his own theory predicts \u2014 the deposit survived the person.',
    },
    { kind: 'heading', text: 'Routinisation\u2019s three deposits' },
    {
      kind: 'para',
      text: 'The succession problem now gets its full mechanics. Charisma\u2019s ground is personal, so at the founder\u2019s death the belief\u2019s anchor is gone \u2014 and a movement that cannot answer \u201cwho commands now?\u201d dissolves at the graveside. The escape is ROUTINISATION: the personal gift must be DEPOSITED into a carrier the movement can obey after the person. Weber\u2019s own category is the clue \u2014 charisma is unstable precisely because it is not everyday; routinisation is charisma\u2019s conversion into an everyday, durable form. The exam\u2019s sharp question is not whether a movement routinises \u2014 every surviving one does \u2014 but WHICH DEPOSIT it chooses, because each deposit buys a different stability at a different price.',
    },
    {
      kind: 'para',
      text: 'Three deposits do the work. Deposit into OFFICE: a succession rule selects the next holder, and the papal conclave is the clean case \u2014 the office survives every occupant, and the successor\u2019s claim is regenerated by the rule itself rather than inherited from the man. Deposit into TEXT: the founder\u2019s words become canon, and the movement obeys the book \u2014 party programmes, founding scriptures and constitutions all travel this route, and the Interpreter (the congress, the clergy, the judiciary) inherits real power as the text\u2019s authorised reader. Deposit into LINEAGE: hereditary transfer, the dynastic route \u2014 the heir carries the founder\u2019s aura in the blood, which is charisma\u2019s deposit closest to traditional authority. Every deposit converts the personal into the durable; none reproduces the gift itself \u2014 the residual always decays, which is why routinised movements live partly on memory.',
    },
    {
      kind: 'para',
      text: 'For the exam, price each deposit\u2019s stability. The OFFICE deposit buys the cleanest succession \u2014 a rule that fires every time \u2014 at the price of permanent contest over who counts the rule\u2019s votes. The TEXT deposit buys doctrinal permanence \u2014 the founder\u2019s voice is quotable forever \u2014 at the price of interpretation wars, since the book cannot answer back and its authorised readers gain a veto. The LINEAGE deposit buys immediate, automatic transfer \u2014 the heir already exists at the founder\u2019s death \u2014 at the price of heir quality: the blood carries the claim whether or not it carries the capacity, and a weak heir spends the deposit fast. The standard paper asks you to name the deposit AND the price; the answer that names only the deposit is half an answer.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'One movement, three futures',
      text: 'The same founder\u2019s death can route three ways: the conclave\u2019s office, where a rule picks the successor; the canon\u2019s text, where the book outlives the prophet; or the dynasty\u2019s lineage, where the heir inherits the claim. Real movements mix deposits \u2014 a party programme (text) read by a permanent chairmanship (office) passed down a ruling family (lineage) \u2014 and the exam answer identifies which deposit is doing the stabilising work in the case at hand, and what that choice costs.',
    },
    { kind: 'heading', text: 'The quadrant\u2019s dynamics' },
    {
      kind: 'para',
      text: 'The quadrant\u2019s axes turn at different speeds, and that asymmetry is the dynamics the papers examine. EFFECTIVENESS is delivery \u2014 order on the streets, growth in the accounts, services at the counter \u2014 and it can collapse in a quarter: a recession, a war loss or a fuel shock shows in the ledger almost at once. LEGITIMACY is the settled belief that the institutions are the RIGHT ones, and it erodes over years, not quarters. Seymour Martin Lipset\u2019s formulation in Political Man (1960) is the pinned definition: legitimacy involves the capacity of the system to engender and maintain the belief that the existing political institutions are the most appropriate ones for society. Note the two verbs \u2014 ENGENDER and MAINTAIN: the belief must be created and then kept, a stock that leakage drains slowly but continuously, and no quarter\u2019s numbers repair it.',
    },
    {
      kind: 'para',
      text: 'The speed asymmetry produces the PERFORMANCE-LEGITIMACY TRAP. A regime that rules on delivery alone has mortgaged its survival to every recession: its owed-ness is rented, not owned, and when delivery stops nothing remains owed \u2014 the belief stock was never built, so there is nothing to draw down. The trap\u2019s cruelty is sequencing: performance is spent daily while legitimacy accumulates across decades, and the regime that treats the first as a substitute for the second discovers at the first downturn that gratitude, interest and even fear are perishable currencies. Booms, growth miracles and reconstruction surges are the classic stage-setting; the exam vignette shows the boom ending and asks what remains beneath the delivery line. The correct answer is whatever legitimacy was banked \u2014 possibly nothing \u2014 and the essay mark turns on saying WHY nothing: delivery bought gratitude, never owed-ness.',
    },
    {
      kind: 'para',
      text: 'The dynamics also separate two diagnoses the papers keep adjacent. An EFFECTIVENESS CRISIS is a delivery failure the regime can survive IF it is owed: the loved failure weathering a depression still commands queues, sacrifices and patience, because the belief that the institutions are right funds a loan of time. A LEGITIMACY CRISIS is the owed-ness itself contested: obedience evaporates even where delivery continues, because the ruled no longer believe the institutions are the most appropriate ones \u2014 the regime\u2019s clock runs out regardless of the quarter\u2019s numbers. The diagnostic question is always the same: is the crowd angry at the OUTPUT or at the ORDER? Anger at output is survivable; anger at the order converts any accident \u2014 a crash, a scandal, a lost war \u2014 into a general crisis, because the belief that filtered bad news is already gone.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Effectiveness crisis versus legitimacy crisis',
      text: 'An EFFECTIVENESS CRISIS is a failure of delivery \u2014 output collapses while owed-ness holds \u2014 and is survivable wherever legitimacy is banked, because the belief lends the regime time to repair. A LEGITIMACY CRISIS is the failure of the belief itself: the institutions\u2019 rightness is contested, compliance is withdrawn even where output continues, and no quarterly recovery repairs it. The first is an accounting problem the regime can ride out; the second is a conversion failure \u2014 and only the second is named a legitimacy crisis in the exam register.',
    },
    { kind: 'heading', text: 'Recognition politics: the de jure ledger' },
    {
      kind: 'para',
      text: 'De jure recognition enters the papers as two distinct acts the exam keeps deliberately adjacent, and conflating them is the standard trap. RECOGNITION OF STATES admits a new member into the family of states \u2014 declaring that an entity with territory, population and a government IS a state; this is the act seat C studies as external sovereignty\u2019s gate. RECOGNITION OF GOVERNMENTS admits that a particular regime speaks for a state that already exists \u2014 the state\u2019s membership is not in question, only who holds its voice. A coup or a revolution raises the second question while the first stays closed: the state does not become a new state because its government changed. Seat B\u2019s ledger records both acts, and the doctrine question \u2014 the papers\u2019 favourite here \u2014 is what each act SHOULD say when it is made.',
    },
    {
      kind: 'para',
      text: 'Three named doctrines answer the same question \u2014 what does recognition say? \u2014 differently, and the exam\u2019s standard item asks you to pair each doctrine with its answer. The TOBAR DOCTRINE (1907), from the Ecuadorian jurist Carlos Tobar, makes recognition judge LEGITIMACY OF ORIGIN: governments that seized power unconstitutionally should be withheld recognition \u2014 recognition becomes a certificate of legal descent. The STIMSON DOCTRINE (1932), named for US Secretary of State Henry Stimson and Japan\u2019s Manchukuo, makes recognition REFUSE CONQUEST: territorial changes achieved by force earn no recognition \u2014 non-recognition as the protest that conquest confers no title. The ESTRADA DOCTRINE (1930), from Mexico\u2019s foreign secretary Genaro Estrada, makes recognition judge NOTHING: keep or withdraw envoys without announcing recognition or its denial \u2014 the non-intervention reading, declining to grade other peoples\u2019 governments at all.',
    },
    {
      kind: 'para',
      text: 'The three doctrines share one grammar and differ in verdict. Each asks what recognition\u2019s utterance DOES: Tobar turns it into a certificate of constitutional birth; Stimson turns its refusal into a veto on armed annexation; Estrada turns the whole utterance into an intervention to be avoided. Notice the direction of travel across the trio \u2014 from judging how a government arose, to judging what it took, to judging nothing at all and merely staffing or recalling an embassy: the de jure ledger shrinking from a moral register into a protocol. For the exam, drill the pairing \u2014 doctrine, year, author, one-line answer \u2014 and then practise the vignette form: a government recognised, withheld or merely received, and the question of which doctrine the handling exemplifies. The pairings are pure recall once drilled, and the recall is the whole mark.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the doctrine pairing table',
      text: 'The recognition item is a matching exercise. TOBAR (1907): withhold recognition from unconstitutional seizures. STIMSON (1932): non-recognition of conquest \u2014 Manchukuo is the name-case. ESTRADA (1930): no recognition pronouncements at all; envoys are kept or withdrawn without ceremony. The recurring trap is reading Tobar as non-recognition of conquest (that is Stimson) or Estrada as a rule about unconstitutional seizures (that is Tobar). Pair the doctrine with WHAT RECOGNITION SAYS and the item converts every time.',
    },
    { kind: 'heading', text: 'The failures\u2019 case grid, filled' },
    {
      kind: 'para',
      text: 'The three conversion failures now receive their diagnostic protocols, one per cell of the grid. THE USURPER \u2014 power without authority: he holds the guns and is owed nothing; the CLAIM exists, the RIGHT does not. The protocol reads seat A\u2019s registers: compliance is purchased every day, so the force and subsidy lines never shrink; obedience evaporates at the first guard defection; and the vocabulary of right is borrowed \u2014 the usurper votes himself a presidency because the presidency\u2019s costume is the only one the stage owns. Watch for the PLEBISCITE-AFTER-COUP, the mint\u2019s counterfeit: a counted affirmation staged after the seizure, trying to backdate a right onto a fact. The counterfeit fails the diagnostic precisely because authority cannot be minted retrospectively \u2014 belief in owed-ness is grown, not printed, and a ballot held under the guns measures the guns.',
    },
    {
      kind: 'para',
      text: 'THE PAPER OFFICE \u2014 authority without legitimacy: the legal form is intact and the belief is gone. This is the imposed client of the earlier grid at its fullest development: the constitution stands, the decrees are gazetted, the judges sign \u2014 and none of it moves the street, because commands that are PUBLISHED are not thereby OBEYED. The protocol measures the widening gap between the GAZETTE and the STREET: the formal register of what is decreed diverges from the behavioural register of what is actually done, paid and queued for. When the two registers separate, the offices still issue authority\u2019s paper while the society no longer supplies legitimacy\u2019s belief \u2014 a regime legal everywhere and owed nowhere, which is the exact case that breaks any identification of legitimacy with legality.',
    },
    {
      kind: 'para',
      text: 'THE EXILE \u2014 legitimacy without power: owed everywhere, commanding nothing. The government-in-exile keeps the DE JURE ledger while another holds the DE FACTO: embassies may still receive its envoys, its claim may still be taught in schools abroad, and yet it collects no taxes and commands no police. The protocol reads the two ledgers separately and finds them held by different hands \u2014 which is why seat C\u2019s sovereignty questions stay alive exactly here: is the state extinct, occupied, or merely voiceless? The exile\u2019s danger is decay, the exile\u2019s dilemma of the quadrant \u2014 owed-ness cannot survive endless failure; its asset is time bought on banked belief. The decisive diagnostic question: does any constituency still treat the exile\u2019s word as the state\u2019s word? While one classroom, one chancellery or one court does, the claim lives.',
    },
    {
      kind: 'example',
      title: 'Worked case: the two-ledger diagnostic',
      statement: 'One hypothetical country, Marovia: the capital falls, a general rules from the palace, the constitutional cabinet operates from a hotel abroad, and the decrees of both sides are printed daily. Run all three failure diagnostics in order.',
      steps: [
        'Step one \u2014 the usurper test on the palace: the general holds the guns and the treasury and is owed nothing, and his staged plebiscite-after-coup is the mint\u2019s counterfeit \u2014 the cell reads POWER WITHOUT AUTHORITY.',
        'Step two \u2014 the paper-office test on the palace\u2019s ministries: the Gazette prints decrees the street ignores; the form is legal, the belief is absent \u2014 the cell reads AUTHORITY WITHOUT LEGITIMACY, with the widening Gazette-street gap as the leading indicator.',
        'Step three \u2014 the exile test on the hotel cabinet: it collects no taxes and commands no police, yet embassies still receive it and schools abroad still teach its claim \u2014 the cell reads LEGITIMACY WITHOUT POWER, the de jure ledger held while the de facto belongs to another.',
        'Step four \u2014 the verdict: three cells of one grid occupied at once, by three different hands; the failures are separable, and naming WHICH cell a vignette occupies is the exam\u2019s standard ask.',
      ],
    },
    {
      kind: 'para',
      text: 'What the grid means for the exams is best stated as a reading protocol. The question\u2019s standard form hands you a case vignette \u2014 a seizure, a hollowed client, a rump cabinet abroad \u2014 and asks you to NAME THE FAILURE. The mark scheme wants the cell\u2019s name in conversion-chain terms (which ledger is missing, which conversion broke), one line of evidence quoted from the vignette, and the consequence (what the regime must now do: earn belief, repair delivery, or live on the banked stock). Answers that merely retell the story earn nothing; the diagnosis is the answer, and the grid is its marking scheme. Rehearse the chain phrasing until it is reflexive \u2014 power without authority, authority without legitimacy, legitimacy without power \u2014 because the phrase itself carries most of the mark.',
    },
    {
      kind: 'para',
      text: 'Practise the vignettes as a trio, because the papers deliberately blur them. The usurper case is diagnosed by what he LACKS \u2014 the right; the paper-office case by the GAP between form and belief; the exile case by what he RETAINS \u2014 the claim \u2014 against what he lost, the fact. If the vignette shows force without belief, name the first cell; legal form without belief, the second; belief without force, the third. Note also the grid\u2019s quiet essay lesson: the three failures are separable, which is why a regime can repair one layer (an election restores the paper office\u2019s legality) while the real wound \u2014 owed-ness \u2014 stays open. Seat E\u2019s worked standards build on exactly this protocol, and the recognition doctrines of the last section are its de jure appendix.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'patrimonialism', def: 'The traditional subtype in which the ruler\u2019s personal household staffs the state: offices are the master\u2019s personal grants, revocable at will, and administration follows the household\u2019s logic of favour, proximity and loyalty rather than any rule standing above the ruler.' },
        { term: 'charisma', def: 'Weber\u2019s ground of obedience located in belief in a leader\u2019s exceptional, quasi-transcendent gift: commands are owed to the person and the mission, not to any office \u2014 a ground that mobilises completely, succeeds badly, and starves in the everyday.' },
        { term: 'routinisation of charisma', def: 'The conversion of a founder\u2019s personal authority into durable institutional form \u2014 deposited into an office with a succession rule, a canonical text, or a hereditary lineage \u2014 so that the movement survives the person; charisma\u2019s only exit into the everyday.' },
        { term: 'performance legitimacy', def: 'The condition of a regime whose owed-ness rests on delivery alone \u2014 growth, order, services \u2014 rather than settled belief: survival is mortgaged to every recession, since when delivery stops nothing remains owed. Lipset\u2019s quadrant names the trap.' },
        { term: 'de jure recognition', def: 'The formal acknowledgement that a state exists in the family of states, or that a government speaks for an existing state \u2014 the right-side ledger seat C studies: the doctrines of Tobar, Stimson and Estrada name what the acknowledgement may say.' },
        { term: 'legitimacy crisis', def: 'The crisis in which the settled belief that existing institutions are the most appropriate ones is itself contested \u2014 owed-ness withdrawn even where delivery continues. Distinct from an effectiveness crisis, a delivery failure a legitimate regime can survive.' },
      ],
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'Authority and Legitimacy \u2014 five questions',
    items: [
{
        q: 'Authority differs from seat A\u2019s raw power in that authority is',
        options: [
'the ability to move B at all',
'the resources A commands',
'the institutionalised RIGHT to rule \u2014 commands owed before any particular order',
'the threat that backs the command',
'the belief B has in A\u2019s honesty',
      ],
        answer: 2,
        explain: 'Authority is the claimed right \u2014 the institutionalised may-command. Raw power (0) is seat A\u2019s relation; resources (2) are the zero-sum register; threats (3) are force; honesty-belief (4) confuses legitimacy with personal trust.',
      },
{
        q: 'Weber\u2019s THREE pure types ground the ruled\u2019s belief, respectively, in',
        options: [
'law, markets, religion',
'force, wealth, popularity',
'elections, dynasties, coups',
'constitutions, armies, customs',
'tradition, charisma, the impersonal legal order',
      ],
        answer: 4,
        explain: 'The triad: traditional (age-old rules), charismatic (the personal gift), legal-rational (the impersonal order). Every other triple mixes grounds with instruments or institutions.',
      },
{
        q: 'Routinisation of charisma is',
        options: [
'the conversion of personal authority into durable office, text or lineage \u2014 the succession\u2019s only path',
'the founder\u2019s speech style',
'the crowd\u2019s enthusiasm at rallies',
'the leader\u2019s daily routine',
'the party\u2019s membership drive',
      ],
        answer: 0,
        explain: 'Routinisation deposits the founder\u2019s gift into institutional form so the movement survives the person. The other options are either atmospherics (0, 2, 3) or ordinary organisation (4).',
      },
{
        q: 'A regime delivers growth and order but is owed nothing. On Lipset\u2019s quadrant this is',
        options: [
'legitimate and effective',
'illegitimate and effective \u2014 the efficient usurper\u2019s cell',
'legitimate and ineffective',
'illegitimate and ineffective',
'off the quadrant \u2014 delivery implies legitimacy',
      ],
        answer: 1,
        explain: 'The two keys are independent: delivery (effectiveness high) does not purchase owed-ness (legitimacy low). Option (4) is precisely the hedge Lipset\u2019s quadrant denies as automatic.',
      },
{
        q: 'A government-in-exile holds no territory but keeps its claim. In the two-ledger register this is',
        options: [
'de facto without de jure',
'both ledgers held',
'neither ledger held',
'de jure without de facto \u2014 the right recognised, the fact absent',
'a sovereignty already extinguished',
      ],
        answer: 3,
        explain: 'The exile holds the de jure ledger (recognition, the claim) while the de facto ledger (territory, taxes, guns) belongs to another. Option (4) is false \u2014 sovereignty questions are exactly what the exile keeps alive (seat C).',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'Authority and Legitimacy \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'State the difference between power, authority and legitimacy in one sentence each.',
            solution: [
              'Sol. The conversion chain in three lines.',
              'Power: A can move B (the relation, seat A).',
              'Authority: A may command B (the institutionalised right).',
              'Legitimacy: B believes A\u2019s rule is right (the belief that accepts the claim).',
            ],
            answer: 'Can-move; may-command; believed-right.',
          },
          {
            q: 'Name Weber\u2019s three pure types and give one example-ground of obedience for each.',
            solution: [
              'Sol. The triad with its grounds.',
              'Traditional \u2014 obedience owed to age-old rules: the patriarch\u2019s house.',
              'Charismatic \u2014 obedience owed to the personal gift: the prophet\u2019s following.',
              'Legal-rational \u2014 obedience owed to the impersonal order: the civil service office.',
            ],
            answer: 'Traditional, charismatic, legal-rational.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Classify each claim\u2019s dominant ground: (a) \u201cthe eldest son of the sacred line rules\u201d; (b) \u201cthe statute vests the office\u201d; (c) \u201cthe founder\u2019s vision commands\u201d.',
            solution: [
              'Sol. Name the GROUND each claim appeals to.',
              '(a) Traditional \u2014 the sacred lineage\u2019s age-old order.',
              '(b) Legal-rational \u2014 the statute\u2019s impersonal provision.',
              '(c) Charismatic \u2014 the founder\u2019s personal gift.',
            ],
            answer: '(a) traditional; (b) legal-rational; (c) charismatic.',
          },
          {
            q: 'A movement\u2019s founder dies; the party converts his personal authority into a written doctrine and a permanent chairmanship. Name the process and its deposit-instruments.',
            solution: [
              'Sol. The succession\u2019s only path.',
              'The process: routinisation of charisma.',
              'The deposit-instruments: the doctrine (text), the permanent chairmanship (office).',
              'The residual: the institution still spends the founder\u2019s charisma without holding his gift \u2014 the decay the papers ask about.',
            ],
            answer: 'Routinisation; text and office.',
          },
          {
            q: 'Distinguish de facto and de jure rule in one line each, and name the cell a government-in-exile occupies.',
            solution: [
              'Sol. The two ledgers.',
              'De facto: the fact of power \u2014 territory, taxes, guns today.',
              'De jure: the right to rule \u2014 recognised, claimed, believed.',
              'The exile occupies: de jure without de facto.',
            ],
            answer: 'Fact versus right; the exile = de jure only.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A client regime signs every required treaty and fills every constitutional office, yet its commands are obeyed only when foreign advisors are present. Name the failure and the missing conversion.',
            solution: [
              'Sol. The forms are present; the substance is hollow.',
              'The cell: authority without legitimacy \u2014 the imposed client.',
              'The missing conversion: recognition of the office\u2019s commands as OWED by the ruled themselves.',
              'The diagnosis in Lipset\u2019s keys: legitimacy near zero regardless of the papers.',
            ],
            answer: 'Authority without legitimacy; the owed-ness belief never formed.',
            figures: [
              {
                caption: 'The conversion failures\u2019 case grid: the client regime sits in the middle cell \u2014 authority\u2019s papers signed, legitimacy\u2019s belief absent \u2014 between the usurper (power without authority) and the exile (legitimacy without power).',
                svg: pol1BSol1({ aria: 'A three-cell case grid: power no authority the usurper who commands the streets and is owed nothing; authority no legitimacy the imposed client whose papers are signed while the belief is absent; legitimacy no power the exile whose belief survives while the territory does not; footnote: name the cell then state which conversion failed.' }),
              },
            ],
          },
          {
            q: 'Compute the succession ladder\u2019s logic: why does charismatic authority face a crisis at the founder\u2019s death while legal-rational does not?',
            solution: [
              'Sol. The ground decides.',
              'Charisma\u2019s ground is the PERSON\u2019s exceptional gift \u2014 the successor cannot inherit it by definition.',
              'Legal-rational\u2019s ground is the IMPERSONAL ORDER \u2014 the office continues, the belief\u2019s ground untouched.',
              'Hence the crisis is structural, not personal: only routinisation (deposit into office, text or lineage) bridges it.',
              ],
            answer: 'Personal ground versus impersonal ground; routinisation bridges.',
            figures: [
              {
                caption: 'The succession ladder: charisma ends with the person, tradition with the dynasty, legal-rational never.',
                svg: pol1BSol2({ aria: 'Three bars: charismatic ends with the person, traditional ends with the dynasty, legal-rational ends never because the office continues; footnote: routinisation is the only succession.' }),
              },
            ],
          },
          {
            q: 'Why is charisma NOT the same as popularity? State the ground distinction.',
            solution: [
              'Sol. The recurring trap.',
              'Popularity is a POLL \u2014 a level of approval that rises and falls with delivery.',
              'Charisma is a GROUND OF BELIEF: the ruled attribute an exceptional, quasi-transcendent gift to the leader.',
              'Hence a charismatic leader can be unpopular in a hard year while the belief in the gift persists; and a popular politician may command no charismatic belief at all.',
            ],
            answer: 'Poll number versus ground of belief.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Place two regimes on Lipset\u2019s quadrant \u2014 the efficient usurper and the loved failure \u2014 and state each one\u2019s failing key and its characteristic risk.',
            solution: [
              'Sol. The quadrant as a diagnostic.',
              'The efficient usurper: effectiveness high, legitimacy near zero; the failing key is LEGITIMACY; the risk is total, the day delivery slips.',
              'The loved failure: legitimacy high, effectiveness failing; the failing key is EFFECTIVENESS; the risk is the belief\u2019s decay with each failure.',
              'Both keys must turn \u2014 the quadrant is a diagnostic, not a census.',
            ],
            answer: 'Usurper fails legitimacy; the loved failure fails effectiveness.',
            figures: [
              {
                caption: 'The quadrant worked: two regimes, two failing keys \u2014 delivery cannot buy owed-ness quickly, and owed-ness cannot survive endless failure.',
                svg: pol1BSol3({ aria: 'Two panels: regime X the efficient usurper failing legitimacy, regime Y the loved failure failing effectiveness; footnote: both keys must turn.' }),
              },
            ],
          },
          {
            q: 'A dynasty falls; its officials continue administering under a new republic\u2019s statutes. Which Weberian type survived the fall, and what does that tell you about where its legitimacy lived?',
            solution: [
              'Sol. The officials\u2019 continuity is the tell.',
              'What survived: the LEGAL-RATIONAL layer \u2014 the offices, the procedure, the statute-guided obedience.',
              'What fell: the traditional layer \u2014 the dynasty\u2019s age-old claim.',
              'The lesson: the regime\u2019s legitimacy lived partly in the impersonal order, which is why the machine kept running when the bloodline stopped.',
            ],
            answer: 'The legal-rational layer survived; legitimacy partly lived in the offices.',
          },
          {
            q: 'Explain why the usurper\u2019s effectiveness cannot QUICKLY purchase legitimacy, in the conversion-chain\u2019s terms.',
            solution: [
              'Sol. Belief is earned slowly, spent instantly.',
              'Legitimacy is a BELIEF about owed-ness \u2014 beliefs about what is due change at cultural speed, not quarterly speed.',
              'Delivery purchases GRATITUDE and INTEREST \u2014 influence\u2019s currencies, not authority\u2019s.',
              'The conversion from \u201che delivers, so I comply\u201d to \u201cthis rule is owed\u201d requires the belief\u2019s social embedding \u2014 schooling, ritual, ordinary expectation \u2014 which takes years and survives no shortcuts.',
            ],
            answer: 'Delivery buys influence\u2019s currencies; owed-ness is a slow cultural conversion.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Design the evidence battery that would show a client regime\u2019s authority is hollow: name three indicators and the conversion each tests.',
            solution: [
              'Sol. Three indicators, three tested conversions.',
              'Indicator one: compliance time-lag \u2014 commands obeyed only under foreign supervision (tests the authority\u2192legitimacy acceptance).',
              'Indicator two: successor stress \u2014 the same offices obeyed differently when the patron\u2019s backing wavers (tests whether the right lives in the office or the patron).',
              'Indicator three: the budget mix \u2014 force and subsidy lines growing (seat A\u2019s spectrum read backwards: authority\u2019s cheap compliance absent).',
              'Together the battery separates the signed papers from the believed right.',
            ],
            answer: 'Compliance lag, successor stress, budget mix \u2014 the hollow-authority battery.',
          },
          {
            q: 'A state\u2019s founding generation routinised its charismatic founder into a presidency and a scripture. Two generations later the party claims the scripture\u2019s authority for novel policies the founder never imagined. Diagnose the Weberian move \u2014 and its risk.',
            solution: [
              'Sol. The deposit is being spent beyond its deposit.',
              'The move: the routinised charisma (text + office) is being treated as legal-rational authority while actually trading on residual charisma.',
              'The risk: the scripture\u2019s authority was a DEPOSIT of personal belief; extending it to unforeseen policies spends the deposit without regenerating it \u2014 the decay the papers call legitimacy erosion.',
              'The stable alternative: the novel policies earn legal-rational authority on their own procedural ground, using the scripture as tradition\u2019s frame rather than charisma\u2019s cheque.',
            ],
            answer: 'Residual-charisma spending \u2014 the deposit decays unless the procedural ground carries the load.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Prove from the conversion chain that a regime can be fully legal and still illegitimate, and explain why this possibility breaks any identification of legitimacy with legality.',
            solution: [
              'Sol. The chain\u2019s two ends are independent.',
              'Legality is a property of the PROCEDURE: the statute\u2019s forms were followed \u2014 the de jure ledger is clean.',
              'Legitimacy is the BELIEF on the ruled\u2019s side: it tracks owed-ness, not procedure.',
              'A law can clear every procedural gate and still be owed by nobody \u2014 the imposed client\u2019s statutes are the case.',
              'Hence legitimacy \u2260 legality: the two ledgers record different facts, and conflating them is the register\u2019s classic error.',
            ],
            answer: 'Procedure\u2019s cleanness does not mint belief \u2014 legitimacy and legality are distinct ledgers.',
          },
          {
            q: 'Assemble the chapter\u2019s two lessons into one diagnostic protocol: given any named regime, list the four measurements (three faces, the conversion chain, the Weberian ground, Lipset\u2019s keys) in the order an analyst would run them, with each measurement\u2019s evidence grade.',
            solution: [
              'Sol. The protocol is the chapter\u2019s spine, ordered by evidence grade.',
              'Step one \u2014 the three faces (seat A): the roll-call, the calendar, the counterfactual want; grades A, B, C.',
              'Step two \u2014 the conversion chain: where does compliance come from \u2014 force, benefit, or owed-ness; grade A (budget mix is recorded).',
              'Step three \u2014 the Weberian ground: which belief grounds the owed-ness; grade B (mixed regimes require dominance-judgements).',
              'Step four \u2014 Lipset\u2019s keys: effectiveness against legitimacy, the quadrant cell; grade B (delivery data strong, belief data sampled).',
              'The order runs from the strongest evidence outward \u2014 the protocol is seat E\u2019s first worked standard.',
            ],
            answer: 'Faces, chain, ground, keys \u2014 graded A, A, B, B; the strongest evidence first.',
          },
        ],
      },
    ],
    },
  ],
}
