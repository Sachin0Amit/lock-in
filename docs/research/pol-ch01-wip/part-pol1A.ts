import type { Lesson } from '../../../src/data/library/types'

/* ------------------------------------------------------------------ */
/* seat A palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1A = {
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
const f1A = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1A = (v: number): number => Math.round(v * 10) / 10

const pol1ATxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1A.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1A(x)}" y="${r1A(y)}" font-family="${f1A}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1ALine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1A.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1A(x1)}" y1="${r1A(y1)}" x2="${r1A(x2)}" y2="${r1A(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1ADot = (x: number, y: number, color = c1A.ink, r = 4): string =>
  `<circle cx="${r1A(x)}" cy="${r1A(y)}" r="${r}" fill="${color}"/>`

const pol1ARrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1ARect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1A(x)}" y="${r1A(y)}" width="${r1A(w)}" height="${r1A(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1ABar = pol1ARect

const pol1AArrow = (x1: number, y1: number, x2: number, y2: number, color = c1A.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol1ALine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1A(x2)},${r1A(y2)} ${r1A(bx + px * 4.5)},${r1A(by + py * 4.5)} ${r1A(bx - px * 4.5)},${r1A(by - py * 4.5)}" fill="${color}"/>`
}

const pol1ASvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the three faces of power, one diagram */
const pol1AFig1 = (o: { aria: string }): string => {
  const W = 880, H = 460
  const p: string[] = []
  p.push(pol1ATxt(440, 30, 'the three faces of power: Dahl 1957 \u2192 Bachrach & Baratz 1962 \u2192 Lukes 1974', 13.5, c1A.ink, 'middle', '700'))
  const panels: Array<[number, string, string, string, string, string]> = [
    [60, 'FIRST FACE', 'decision-making', 'A gets B to do what B\nwould not otherwise do', c1A.panel, c1A.green],
    [330, 'SECOND FACE', 'nondecision-making', 'the mobilisation of bias:\nissues kept off the agenda', c1A.panel2, c1A.amber],
    [600, 'THIRD FACE', 'preference-shaping', 'wants themselves reshaped:\nservitude accepted as natural', c1A.panel, c1A.orange],
  ]
  for (const [x, big, mid, small, fill, stroke] of panels) {
    p.push(pol1ARrect(x, 70, 220, 150, 12, fill, stroke, 2))
    const lines = small.split('\n')
    p.push(pol1ATxt(x + 110, 100, big, 13, c1A.ink, 'middle', '700'))
    p.push(pol1ATxt(x + 110, 122, mid, 12, c1A.tealInk, 'middle', '700'))
    lines.forEach((l, k) => p.push(pol1ATxt(x + 110, 148 + k * 18, l, 11, c1A.teal, 'middle')))
    p.push(pol1ATxt(x + 110, 198, panels.indexOf(panels.find((q) => q[0] === x)) === 0 ? 'Dahl (1957)' : panels.indexOf(panels.find((q) => q[0] === x)) === 1 ? 'Bachrach & Baratz (1962)' : 'Lukes (1974)', 11, c1A.orange, 'middle', '700'))
  }
  p.push(pol1AArrow(285, 145, 325, 145, c1A.amber, 2.2))
  p.push(pol1AArrow(555, 145, 595, 145, c1A.amber, 2.2))
  p.push(pol1ATxt(305, 132, 'widens', 10, c1A.amber, 'middle', '700'))
  p.push(pol1ATxt(575, 132, 'deepens', 10, c1A.amber, 'middle', '700'))
  p.push(pol1ATxt(440, 260, 'each face enlarges the previous one: the observable fight, then the closed door,', 12, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(440, 280, 'then the room designed so nobody wants to open the door', 12, c1A.tealInk, 'middle'))
  /* the depth ladder */
  const base = 400, scale = 1.6
  p.push(pol1ALine(90, base, 790, base, c1A.ink, 1.8))
  const depths: Array<[number, number, string, string]> = [
    [150, 40, 'decision', c1A.green],
    [400, 75, 'agenda', c1A.amber],
    [650, 110, 'preference', c1A.orange],
  ]
  for (const [x, h, name, col] of depths) {
    p.push(pol1ABar(x, base - h, 90, h, col, c1A.amber, 1.8))
    p.push(pol1ATxt(x + 45, base + 22, name, 11.5, c1A.tealInk, 'middle'))
  }
  p.push(pol1ATxt(440, 440, 'the deeper the face, the less observable the power \u2014 and the harder the evidence', 12.5, c1A.orange, 'middle', '700'))
  return pol1ASvg(W, H, o.aria, p)
}

/* B2 — the island council agenda funnel */
const pol1AFig2 = (o: { aria: string }): string => {
  const W = 800, H = 470
  const p: string[] = []
  p.push(pol1ATxt(400, 30, 'the island council: one motion, three faces at work', 13.5, c1A.ink, 'middle', '700'))
  /* funnel stages */
  p.push(pol1ARect(100, 70, 600, 56, c1A.panel, c1A.green, 1.8))
  p.push(pol1ATxt(400, 92, '14 concerns raised in the island\u2019s assemblies this year', 12, c1A.ink, 'middle', '700'))
  p.push(pol1ATxt(400, 112, 'the third face: 7 never become motions \u2014 \u201cthat\u2019s just how things are\u201d', 11, c1A.orange, 'middle'))
  p.push(pol1AArrow(400, 126, 400, 158, c1A.amber, 2))
  p.push(pol1ARect(150, 160, 500, 56, c1A.panel2, c1A.amber, 1.8))
  p.push(pol1ATxt(400, 182, '7 motions drafted \u2192 5 reach the agenda', 12, c1A.ink, 'middle', '700'))
  p.push(pol1ATxt(400, 202, 'the second face: 2 sit in the rules committee \u2014 \u201cnot this session\u201d, indefinitely', 11, c1A.orange, 'middle'))
  p.push(pol1AArrow(400, 216, 400, 248, c1A.amber, 2))
  p.push(pol1ARect(200, 250, 400, 56, c1A.paper, c1A.tealInk, 1.8))
  p.push(pol1ATxt(400, 272, 'the vote: 9 members, a majority needs 5', 12, c1A.ink, 'middle', '700'))
  p.push(pol1ATxt(400, 292, 'the first face: the observable fight, won 5\u20134 or lost', 11, c1A.tealInk, 'middle'))
  p.push(pol1AArrow(400, 306, 400, 338, c1A.amber, 2))
  p.push(pol1ARect(250, 340, 300, 50, c1A.paper, c1A.green, 2))
  p.push(pol1ATxt(400, 370, 'the decision \u2014 the only thing the', 12, c1A.green, 'middle', '700'))
  p.push(pol1ATxt(400, 384, 'first face ever sees', 12, c1A.green, 'middle', '700'))
  p.push(pol1ATxt(400, 440, 'the funnel reads upward as well: every observed vote presumes an agenda that', 12, c1A.orange, 'middle', '700'))
  p.push(pol1ATxt(400, 456, 'survived a bias \u2014 and an agenda-setter the room never voted on', 12, c1A.orange, 'middle', '700'))
  return pol1ASvg(W, H, o.aria, p)
}

/* B3 — power against its neighbours (force / influence / authority) */
const pol1AFig3 = (o: { aria: string }): string => {
  const W = 840, H = 420
  const p: string[] = []
  p.push(pol1ATxt(420, 30, 'power and its neighbours: the compliance spectrum', 13.5, c1A.ink, 'middle', '700'))
  const base = 300
  p.push(pol1ALine(70, base, 770, base, c1A.ink, 1.8))
  const stops: Array<[number, string, string, string]> = [
    [130, 'FORCE', 'comply or be hurt', c1A.red],
    [320, 'INFLUENCE', 'comply or lose something', c1A.amber],
    [520, 'AUTHORITY', 'comply because it is due', c1A.green],
    [710, 'PERSUASION', 'comply because convinced', c1A.teal],
  ]
  for (const [x, big, small, col] of stops) {
    p.push(pol1ADot(x, base, col, 9))
    p.push(pol1ATxt(x, base - 30, big, 13, col, 'middle', '700'))
    const words = small.split(' ')
    p.push(pol1ATxt(x, base + 26, words[0] + ' ' + (words[1] || ''), 10.5, c1A.tealInk, 'middle'))
    p.push(pol1ATxt(x, base + 44, (words.slice(2).join(' ') || ''), 10.5, c1A.tealInk, 'middle'))
  }
  p.push(pol1AArrow(70, 180, 770, 180, c1A.ink, 1.6, '7 5'))
  p.push(pol1ATxt(420, 164, 'the threatened stick \u2192 the exchanged carrot \u2192 the claimed right \u2192 the settled mind', 12, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(420, 370, 'power spans the whole line; AUTHORITY is the segment where compliance costs nothing', 12.5, c1A.orange, 'middle', '700'))
  p.push(pol1ATxt(420, 396, '\u2014 which is why authority, not force, is the state\u2019s cheapest currency (seat B)', 11.5, c1A.tealInk, 'middle'))
  return pol1ASvg(W, H, o.aria, p)
}

/* B4 — the zero-sum question */
const pol1AFig4 = (o: { aria: string }): string => {
  const W = 800, H = 430
  const p: string[] = []
  p.push(pol1ATxt(400, 30, 'is power a pie? the zero-sum question', 13.5, c1A.ink, 'middle', '700'))
  /* left: zero-sum pie */
  p.push(pol1ARect(70, 80, 300, 200, c1A.panel, c1A.red, 1.8))
  p.push(pol1ATxt(220, 108, 'THE ZERO-SUM READING', 12.5, c1A.red, 'middle', '700'))
  p.push(pol1ABar(110, 140, 220, 36, c1A.orange, c1A.amber, 1.6))
  p.push(pol1ATxt(220, 164, 'A\u2019s power', 11, c1A.ink, 'middle'))
  p.push(pol1ABar(110, 186, 90, 36, c1A.teal, c1A.amber, 1.6))
  p.push(pol1ATxt(155, 210, 'B\u2019s', 11, c1A.ink, 'middle'))
  p.push(pol1ATxt(220, 250, 'A gains what B loses \u2014 power over', 11, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(220, 266, 'the resource side: command of things', 11, c1A.tealInk, 'middle'))
  /* right: positive-sum */
  p.push(pol1ARect(430, 80, 300, 200, c1A.panel2, c1A.green, 1.8))
  p.push(pol1ATxt(580, 108, 'THE POSITIVE-SUM READING', 12.5, c1A.green, 'middle', '700'))
  p.push(pol1ABar(470, 140, 110, 36, c1A.green, c1A.amber, 1.6))
  p.push(pol1ABar(590, 140, 110, 36, c1A.mid, c1A.amber, 1.6))
  p.push(pol1ATxt(580, 164, 'both grow \u2014 power WITH', 11, c1A.ink, 'middle'))
  p.push(pol1ATxt(580, 210, 'collective capability: a bridge,', 11, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(580, 226, 'an army, a constitution \u2014 each', 11, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(580, 242, 'makes both partners stronger', 11, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(400, 330, 'the exam answer names BOTH readings and the hinge between them: power OVER is rival;', 12.5, c1A.orange, 'middle', '700'))
  p.push(pol1ATxt(400, 352, 'power WITH (co-power) is additive \u2014 and federal democracy is its institutional form', 12.5, c1A.orange, 'middle', '700'))
  p.push(pol1ATxt(400, 400, 'the second and third faces complicate the pie further: agenda control and preference-', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(400, 416, 'shaping need no transferable resource at all \u2014 they are relations, not pies', 11.5, c1A.tealInk, 'middle'))
  return pol1ASvg(W, H, o.aria, p)
}

/* S1 — the island-council three-face census */
const pol1ASol1 = (o: { aria: string }): string => {
  const W = 780, H = 380
  const p: string[] = []
  p.push(pol1ATxt(390, 30, 'the island census: 14 concerns \u2192 7 motions \u2192 5 agenda \u2192 1 decision', 13.5, c1A.ink, 'middle', '700'))
  const base = 290, scale = 9
  p.push(pol1ALine(80, base, 700, base, c1A.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [120, 14, 'concerns', c1A.orange],
    [280, 7, 'motions', c1A.amber],
    [440, 5, 'on the agenda', c1A.teal],
    [600, 1, 'decisions', c1A.green],
  ]
  for (const [x, v, name, col] of bars) {
    const h = v * scale
    p.push(pol1ABar(x, base - h, 100, h, col, c1A.amber, 1.8))
    p.push(pol1ATxt(x + 50, base - h - 10, String(v), 12.5, c1A.ink, 'middle', '700'))
    const words = name.split(' ')
    p.push(pol1ATxt(x + 50, base + 20, words[0], 11, c1A.tealInk, 'middle'))
    if (words[1]) p.push(pol1ATxt(x + 50, base + 36, words[1], 11, c1A.tealInk, 'middle'))
  }
  p.push(pol1ATxt(390, 356, 'the second face\u2019s visible share: 2 of 7 motions shelved = 28.6% of the drafted agenda', 12.5, c1A.orange, 'middle', '700'))
  return pol1ASvg(W, H, o.aria, p)
}

/* S2 — the compliance-cost ladder */
const pol1ASol2 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(pol1ATxt(390, 30, 'the compliance-cost ledger: what each face spends', 13.5, c1A.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['FIRST FACE', 'votes, orders, vetoes \u2014 spent per decision', c1A.green],
    ['SECOND FACE', 'rules, gatekeeping, timing \u2014 spent per agenda', c1A.amber],
    ['THIRD FACE', 'culture, schooling, narrative \u2014 spent once, yields always', c1A.orange],
  ]
  let y = 80
  for (const [big, small, col] of rows) {
    p.push(pol1ARrect(70, y, 640, 64, 12, c1A.paper, col, 1.8))
    p.push(pol1ATxt(100, y + 27, big, 12.5, col, 'start', '700'))
    p.push(pol1ATxt(100, y + 48, small, 11.5, c1A.tealInk, 'start'))
    y += 80
  }
  p.push(pol1ATxt(390, 314, 'the cheapest face wins in the long run \u2014 the third face never calls a vote', 12.5, c1A.orange, 'middle', '700'))
  return pol1ASvg(W, H, o.aria, p)
}

/* S3 — the faces mapped on one case */
const pol1ASol3 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1ATxt(400, 30, 'one harbour fee, three readings of the same decision', 13.5, c1A.ink, 'middle', '700'))
  p.push(pol1ARrect(60, 70, 200, 190, 12, c1A.panel, c1A.green, 1.8))
  p.push(pol1ATxt(160, 100, 'FIRST FACE', 12.5, c1A.ink, 'middle', '700'))
  p.push(pol1ATxt(160, 128, 'the council votes 5\u22124', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(160, 148, 'the fee rises', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(160, 186, 'observable,', 11, c1A.teal, 'middle'))
  p.push(pol1ATxt(160, 204, 'countable, contestable', 11, c1A.teal, 'middle'))
  p.push(pol1ARrect(300, 70, 200, 190, 12, c1A.panel2, c1A.amber, 1.8))
  p.push(pol1ATxt(400, 100, 'SECOND FACE', 12.5, c1A.ink, 'middle', '700'))
  p.push(pol1ATxt(400, 128, 'the exemption motion', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(400, 148, 'never reaches the vote', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(400, 186, 'invisible to the', 11, c1A.teal, 'middle'))
  p.push(pol1ATxt(400, 204, 'vote-counting eye', 11, c1A.teal, 'middle'))
  p.push(pol1ARrect(540, 70, 200, 190, 12, c1A.panel2, c1A.orange, 1.8))
  p.push(pol1ATxt(640, 100, 'THIRD FACE', 12.5, c1A.ink, 'middle', '700'))
  p.push(pol1ATxt(640, 128, 'the traders\u2019 meeting', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(640, 148, 'asks for no exemption', 11.5, c1A.tealInk, 'middle'))
  p.push(pol1ATxt(640, 186, 'invisible to', 11, c1A.teal, 'middle'))
  p.push(pol1ATxt(640, 204, 'every agenda', 11, c1A.teal, 'middle'))
  p.push(pol1ATxt(400, 310, 'an examiner can ask for the vote (first), the shelved motion (second), or the', 12.5, c1A.orange, 'middle', '700'))
  p.push(pol1ATxt(400, 332, 'unraised demand (third) \u2014 the case is the same; the EVIDENCE differs', 12.5, c1A.orange, 'middle', '700'))
  p.push(pol1ATxt(400, 362, 'that is why the faces are a METHODS dispute as much as a theory dispute (seat E)', 11.5, c1A.tealInk, 'middle'))
  return pol1ASvg(W, H, o.aria, p)
}

export const lessonPol1A: Lesson = {
  id: 'pol-power-and-its-faces',
  number: '1.1',
  title: 'Power and Its Faces',
  concepts: [
    'power as a relation',
    'Dahl\u2019s behavioural definition',
    'the second face: nondecision-making',
    'Lukes\u2019 third face: preference-shaping',
    'power over versus power with',
    'force, influence, authority, persuasion',
    'the mobilisation of bias',
  ],
  objectives: [
    'State the behavioural definition of power (Dahl 1957) and apply it to any named A-B pair',
    'Distinguish the three faces of power \u2014 decision-making, nondecision-making, preference-shaping \u2014 with their dates and evidentiary demands',
    'Locate force, influence, authority and persuasion on the compliance-cost spectrum',
    'Argue both the zero-sum and positive-sum readings of power and name the hinge between them',
    'Diagnose which face of power an exam case exhibits, and name the evidence each face would demand',
  ],
  prerequisites: [],
  sources: ['heywood-politics', 'faces-of-power-dates', 'ncert-political-theory'],
  blocks: [
    { kind: 'heading', text: 'The first question is a relationship, not a thing' },
    {
      kind: 'para',
      text: 'Every political-science course opens on the same word \u2014 POWER \u2014 and the honest first move is to refuse the obvious reading. Power is not a possession, not a substance, not a treasure vault the strong hold and the weak lack. It is a RELATION between two parties: it exists only when one party affects another\u2019s behaviour. A warden has power over an inmate only while the inmate can be moved; a treasury has power over a ministry only while the grants flow. Take the relation away \u2014 the inmate released, the grants ended \u2014 and the power evaporates with it. This relational reading is the discipline\u2019s shared floor, and every dispute this chapter walks lives above it.',
    },
    {
      kind: 'para',
      text: 'The classic behavioural definition sharpens the floor into a measurable claim. Robert Dahl, writing in 1957, proposed: A has power over B to the extent that A can get B to do something that B would not otherwise do. Three features make the definition powerful for a young science. It is OBSERVATIONAL \u2014 the analyst watches an A, a B, and a divergence between B\u2019s actual act and B\u2019s un-pressured tendency. It is GRADUATED \u2014 power comes in extents, not absolutes. And it is ASYMMETRIC \u2014 A affects B, not the reverse, in the measured instance. Our own island census gives the definition its cleanest use: the warden\u2019s order, the inmate\u2019s compliance, the counterfactual escape \u2014 three observable terms, one measured relation.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Power (the behavioural reading)',
      text: 'A is said to have power over B to the extent that A can get B to do something that B would not otherwise do (Dahl, 1957). Thus, $\\text{power} \\equiv \\text{the observed divergence}$ \u2014 B\u2019s conduct under A\u2019s pressure against what B would have done otherwise. The definition prices power in OBSERVED BEHAVIOUR, which is simultaneously its strength (measurability) and, as the second and third faces will show, its blind spot.',
    },
    {
      kind: 'figure',
      caption: 'The three faces of power in one frame. Dahl\u2019s first face observes the decision; Bachrach and Baratz\u2019s second face observes the agenda\u2019s closed doors; Lukes\u2019s third face observes the shaping of wants themselves. Each arrow widens, then deepens, the inquiry.',
      svg: pol1AFig1({ aria: 'Three panels labelled first face decision-making, second face nondecision-making and third face preference-shaping, joined by widening and deepening arrows, with a depth ladder beneath reading decision, agenda, preference; footnote: the deeper the face, the less observable the power.' }),
    },
    { kind: 'heading', text: 'The first face: the observable fight' },
    {
      kind: 'para',
      text: 'The first face of power is the face Dahl\u2019s definition was built for: the observable contest over DECISIONS. A council debates; a motion falls 5\u20134; the majority\u2019s power is the counted divergence it imposed. The study of this face produces the discipline\u2019s most concrete records \u2014 roll-calls, budgets, court orders, treaties \u2014 and its classic method: identify the key decisions in a domain, identify who prevailed, and map the winners\u2019 side. The empirical studies built on this face gave political science its first real databases of community power, and the method\u2019s honesty is real: what it counts, it counts exactly.',
    },
    {
      kind: 'para',
      text: 'The first face\u2019s limits appear the moment the analyst asks what the fight was ABOUT. In our island council, a harbour-fee motion passes 5\u20134 \u2014 the first face records a clean win. But two exemption motions never reached the agenda at all: they sat in the rules committee \u2014 \u201cnot this session\u201d, indefinitely. The first face saw none of it. The observable fight, it turns out, is fought INSIDE an arena whose walls somebody built, and the walls\u2019 architect never appears in the roll-call.',
    },
    { kind: 'heading', text: 'The second face: the closed door' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Nondecision-making (the second face)',
      text: 'Bachrach and Baratz (1962) name the SECOND face of power: nondecision-making \u2014 \u201cthe mobilisation of bias\u201d that keeps issues from ever reaching the decision point. Power here is exercised by the SILENT elision: the shelved motion, the unscheduled hearing, the study that is never commissioned. Thus, $\\text{second-face power} \\equiv \\text{the issues kept undecidable}$ \u2014 the set of issues a system prevents from ever being decided. The evidence is absence \u2014 which makes it harder, and more contested, to measure.',
    },
    {
      kind: 'para',
      text: 'The second face\u2019s insight is institutional: every decision system embodies a bias about WHICH issues get processed. Rules committees, filing deadlines, jurisdictional limits \u2014 none of them decides anything, yet each of them decides what CAN be decided. Bachrach and Baratz\u2019s own studies examined a city\u2019s renewal politics and found the poorest districts\u2019 demands never entering the pipeline at all. The powerful, on this face, are not those who win votes but those whose preferences never need one.',
    },
    {
      kind: 'figure',
      caption: 'The island council\u2019s agenda funnel. Fourteen concerns rise in the assemblies; seven become motions; two sit indefinitely in the rules committee; five reach the vote. The first face lives entirely in the bottom box \u2014 the only stage where power is observable as a counted win.',
      svg: pol1AFig2({ aria: 'A funnel: 14 concerns reduced to 7 motions, 2 shelved by the rules committee, 5 reaching the vote of 9 members where a majority needs 5, ending in the single decision; footnote: every observed vote presumes an agenda that survived a bias.' }),
    },
    { kind: 'heading', text: 'The third face: the shaped want' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Preference-shaping (the third face)',
      text: 'Steven Lukes (1974) names the THIRD face: power as the shaping of perceptions and preferences themselves \u2014 so that B never FORMULATES the grievance, never drafts the motion, never imagines the alternative. The dominated accept the order as natural, legitimate, or simply the way things are. Thus, $\\text{third-face power} \\equiv \\text{compliance by shaping wants}$ \u2014 the capacity to secure obedience by shaping what B wants. The evidence is a counterfactual want \u2014 the hardest evidence in the discipline.',
    },
    {
      kind: 'para',
      text: 'Lukes\u2019s third face subsumes the second: the shelved motion is the visible residue of a bias that often works invisibly upstream \u2014 in schooling, in narrative, in the ordinary vocabularies through which a society describes itself. The third face explains a puzzle the first face cannot touch: durable unequal orders that produce no observable conflict at all. If the room has been taught that certain motions are unthinkable, the council records years of harmony, and harmony is exactly what the third face can read as evidence of power\u2019s deepest exercise. The moral chill of the claim is real \u2014 and so is its methodological danger, which seat E\u2019s methods census takes up honestly: the analyst who claims to see reshaped preferences claims to know what wants would have been.',
    },
    {
      kind: 'example',
      title: 'One harbour fee, three readings',
      statement: 'The island council raises a harbour fee 5\u20134, after shelving the traders\u2019 exemption motion in committee, in an island whose schools have taught for a generation that harbour fees fund the sacred lighthouse. Exhibit all three faces.',
      steps: [
        'First face: the counted win \u2014 5\u20134, observable and contestable.',
        'Second face: the exemption motion shelved indefinitely \u2014 the agenda\u2019s closed door.',
        'Third face: the traders never DRAFTING an exemption demand \u2014 the want itself shaped.',
        'The evidence demands differ: a roll-call, a committee calendar, and a counterfactual want \u2014 one case, three methods.',
      ],
    },
    { kind: 'heading', text: 'Power against its neighbours' },
    {
      kind: 'para',
      text: 'Power sits on a spectrum with its neighbours, and the exam papers test the boundaries. FORCE secures compliance through the threatened body \u2014 comply or be hurt; it is costly, brittle, and self-liquidating (each exercise of force spends legitimacy). INFLUENCE secures compliance through the threatened interest \u2014 comply or lose something valued; the carrot-and-stick register. PERSUASION secures compliance by argument \u2014 the mind is changed, and no compliance remains to enforce. AUTHORITY, the middle jewel, secures compliance because compliance is DUE \u2014 the commanded act is owed, not bargained or coerced. Figure 3 lays the four on one spectrum; the deeper lesson is economic: authority is the cheapest currency of compliance, which is why institutions compete to convert their power INTO authority (seat B\u2019s whole subject).',
    },
    {
      kind: 'figure',
      caption: 'The compliance spectrum. Force threatens the body, influence the interest, authority the obligation, persuasion the mind. Power spans the entire line; authority is the segment where compliance costs nothing \u2014 the state\u2019s cheapest currency.',
      svg: pol1AFig3({ aria: 'A spectrum line with four stops: force, influence, authority and persuasion, each with its compliance condition beneath; footnote: authority is the segment where compliance costs nothing.' }),
    },
    { kind: 'heading', text: 'Is power a pie? The zero-sum question' },
    {
      kind: 'para',
      text: 'A standing exam dispute: is one actor\u2019s power gain another\u2019s loss? The ZERO-SUM reading treats power as command over scarce resources \u2014 offices, armed men, rupees \u2014 where A\u2019s enlargement necessarily narrows B\u2019s. The POSITIVE-SUM reading treats power as collective capability \u2014 power WITH \u2014 where institutions make both partners stronger: a bridge, a constitution, a federal union creates capacities neither party held alone. The hinge between the readings is the OBJECT of the relation: over THINGS, power behaves like a pie; over PEOPLE (the faces of this lesson), power is a relation that can be restructured so both sides\u2019 autonomy grows \u2014 which is precisely what federal democracy institutionalises. The exam-safe answer carries both readings and names the hinge.',
    },
    {
      kind: 'figure',
      caption: 'The zero-sum question in one frame. Left: power over scarce resources \u2014 A\u2019s gain is B\u2019s loss. Right: power with \u2014 collective capability grows for both. The hinge: resources are rival, relations are restructurable.',
      svg: pol1AFig4({ aria: 'Two panels: the zero-sum reading with A\u2019s power bar dwarfing B\u2019s, and the positive-sum reading with two equal growing bars; footnote: power over is rival, power with is additive, and federal democracy is its institutional form.' }),
    },
    { kind: 'heading', text: 'The faces as a methods dispute' },
    {
      kind: 'para',
      text: 'The three faces are not merely three opinions; they are three RESEARCH PROGRAMMES with different evidence standards, and the exam papers increasingly test that meta-level. The first face demands decisions and roll-calls. The second demands institutional process-tracing \u2014 the shelved motion, the unspent mandate. The third demands a counterfactual psychology that its critics call unfalsifiable and its defenders call the only honest reading of durable quiet. Seat E\u2019s methods lesson returns to this dispute as its live worked example: the faces show WHY methodology is not a technical annex to political science but its central honest craft.',
    },
    {
      kind: 'derivation',
      title: 'The faces compose into one research question',
      statement: 'Claim: the three faces answer one question at three depths \u2014 who prevails, who sets the table, and who formed the appetites.',
      steps: [
        { label: 'First face', explanation: 'Observe decisions: the recorded divergence A imposes on B (Dahl\u2019s measurable relation).' },
        { label: 'Second face', explanation: 'Observe the agenda: which potential decisions never occur (Bachrach and Baratz\u2019s mobilisation of bias).' },
        { label: 'Third face', explanation: 'Observe the wants: which potential agenda items are never even formulated (Lukes\u2019s shaped preferences).' },
        { label: 'Composition', explanation: 'Each face PRESUPPOSES the previous: a vote presupposes an agenda; an agenda presupposes a political vocabulary. The three faces are therefore LAYERS of one causal story, not rivals.' },
      ],
      result: 'Hence the full question: who prevails, who sets the table, and who formed the appetites. For example, an exam case that names a counted win AND a shelved motion AND a never-raised demand is asking the solver to price all three layers at once.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the faces in the papers',
      text: 'UGC NET Political Science unit 1 and the CUET-UG political-science domain both test the faces triad with its dates (1957 / 1962 / 1974), the second face\u2019s \u201cmobilisation of bias\u201d phrase, and the third face\u2019s real-vs-false-interests controversy. UPSC GS papers ask the triad as an analytical frame for governance cases; Heywood\u2019s chapter 1 is the verbatim school ground.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) power is a relation, not a possession \u2014 the floor beneath every dispute. (ii) Dahl\u2019s 1957 definition prices power in observed divergences: measurable, graduated, asymmetric. (iii) Bachrach and Baratz\u2019s 1962 second face moves the inquiry to the closed agenda \u2014 the mobilisation of bias. (iv) Lukes\u2019s 1974 third face moves it deeper still, to the shaping of wants \u2014 powerful, chilling, methodologically contested. (v) Force, influence, authority and persuasion price compliance differently; authority is the cheapest. (vi) Power over is zero-sum; power with is positive-sum; the hinge is the object of the relation. (vii) The three faces are layers of one causal story \u2014 and a methods dispute that seat E will price. The next lesson asks what turns power into authority \u2014 the legitimacy question.',
    },
    {
      kind: 'example',
      title: 'The island census, priced in one table',
      statement: 'From the island council\u2019s ledger \u2014 14 concerns, 7 motions, 5 agenda seats, 1 decision \u2014 compute the visible share of each face and state which face the numbers under-price most.',
      steps: [
        'First face: 1 decision from 5 agenda seats \u2014 the observable layer.',
        'Second face: 2 of 7 drafted motions shelved \u2014 $2 \\div 7 = 28.6\\%$ of the drafted agenda invisible to the vote.',
        'Third face: 7 of 14 concerns never became motions \u2014 HALF the assembly\u2019s concerns died before drafting.',
        'The under-priced face is the third: the census counts what was said, never what was unthinkable \u2014 the funnel\u2019s widest gate is its least observable one.',
      ],
    },
    {
      kind: 'para',
      text: 'The definition\u2019s power is best seen against what it EXCLUDES. It does not count A\u2019s intentions \u2014 only B\u2019s changed conduct; a benevolent despot whose subjects never move differently has no measured power at all. It does not count A\u2019s resources \u2014 a bankrupt general commands nothing the morning the treasury empties. And it does not count legitimacy \u2014 the prisoner who obeys from fear and the citizen who obeys from duty produce the same measured divergence, though their relations could not be more different. Those exclusions are not defects; they are the definition\u2019s discipline \u2014 and the rest of this chapter is the story of what the exclusions hide.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'Why the counterfactual is doing the heavy lifting',
      text: 'The phrase \u201cwould not otherwise do\u201d quietly imports a counterfactual: B\u2019s UNTUTORED tendency. The measured divergence is real, but its denominator is a world that never happened. Every later dispute about the faces \u2014 and every methods war in seat E \u2014 is a dispute about how to price that unobserved world honestly.',
    },
    {
      kind: 'para',
      text: 'The second face\u2019s discovery reshaped the discipline\u2019s map of WHERE power lives. If agendas are gates, then the important officials are not only those who sign decisions but those who control the calendar: the rules committee chair, the agenda secretary, the filing clerk whose deadline is absolute. Political science acquired a new object of study \u2014 the gatekeeper \u2014 and a new diagnostic question for every institution: what does this gate admit, and who holds its key? The exam papers love that question because it converts institutional description into power analysis with a single move.',
    },
    {
      kind: 'para',
      text: 'The island\u2019s numbers make the second face countable in principle: of the 7 motions drafted, 2 sit indefinitely in committee \u2014 a visible share of 28.6% of the drafted agenda. But the count has a floor it cannot break: motions never DRAFTED leave no committee record at all. The second face\u2019s evidence is richer than the first face\u2019s and poorer than the third\u2019s \u2014 a middle layer of absences, some of which keep records and some of which do not.',
    },
    {
      kind: 'example',
      title: 'Gatekeepers in one ministry',
      statement: 'Name the three gatekeepers whose routine acts shape a ministry\u2019s agenda before any minister decides anything.',
      steps: [
        'The calendar-setter: what reaches the weekly meeting at all \u2014 the private secretary\u2019s agenda order is policy.',
        'The drafter: the option memo\u2019s framing \u2014 which alternatives are costed and which are left uncosted.',
        'The filer: the deadline rule \u2014 petitions arriving one day late are non-issues by construction.',
        'Hence the ministry\u2019s real agenda lives in three job descriptions, none of which says \u201cpower\u201d.',
      ],
    },
    {
      kind: 'para',
      text: 'The third face also RESCUES the first two from a misreading they invite. Read shallowly, the faces suggest a gallery of villains \u2014 winners, gatekeepers, brainwashers. Read through Lukes\u2019s lens, the deepest face is often NOBODY\u2019s intention at all: structures reproduce themselves through ordinary schooling, ordinary storytelling, ordinary career ladders, with no hand on the tiller. The concept that names this \u2014 structural power \u2014 is the bridge to the ideologies chapter\u2019s registered debates, and the honest exam answer keeps the agent-based and structural readings distinct rather than merging them into one mood.',
    },
    {
      kind: 'para',
      text: 'The third face\u2019s controversy also has a NORMATIVE half worth naming for the essay papers. If B\u2019s wants are shaped, Lukes argues B\u2019s REAL interests may differ from B\u2019s felt ones \u2014 and the analyst claims authority to say which is which. Critics answer that this licenses paternalism: the observer overrides what people say they want. The standing resolution: the real-interests claim is a HYPOTHESIS the analyst owes evidence for \u2014 the converging-indications standard seat E formalises \u2014 never a licence.',
    },
    {
      kind: 'para',
      text: 'The spectrum also explains the OBSERVABLE sequencing of political crises. A regime that loses legitimacy does not immediately collapse \u2014 it substitutes: authority\u2019s free compliance is replaced by influence\u2019s purchased compliance, then by force\u2019s compelled compliance, each substitution costing more and lasting less. The crisis\u2019s fiscal signature \u2014 more police, more subsidies, more prisons \u2014 is the spectrum read backwards: the regime buying back, rupee by rupee, the obedience it once received gratis. Exam questions that hand you a regime\u2019s budget mix and ask for the diagnosis are asking exactly this.',
    },
    {
      kind: 'para',
      text: 'One more boundary-drawing move, because the papers test the FORCE-POWER line directly. Force is power\u2019s most visible instrument and its most perishable: it works only while applied, and each application teaches the target to evade it. Power that ENDURES is almost always power that has been CONVERTED \u2014 into authority (seat B), into institutions (seat C), into habitual compliance (the third face). The conversion story is the chapter\u2019s hidden spine: raw power is weather; converted power is climate.',
    },
    {
      kind: 'para',
      text: 'The faces also carry a TEACHING order worth memorising, because the papers ask them in sequence. Face one answers \u201cwho won?\u201d \u2014 an arithmetic of decisions. Face two answers \u201cwhat was never decided?\u201d \u2014 an archaeology of agendas. Face three answers \u201cwhy did nobody ask?\u201d \u2014 a history of wants. The three questions nest, and an examiner can move from the first to the third inside one case study \u2014 which is why the one-case exhibit (the harbour fee) is the single most rehearsed answer-form in this unit.',
    },
    {
      kind: 'para',
      text: 'The island census deserves its final honesty note before the summary: every number in the funnel \u2014 14, 7, 5, 1 \u2014 is OUR OWN constructed instance, built to make the three faces countable at teaching scale. The real empirical studies behind each face \u2014 Dahl\u2019s community roll-calls, Bachrach and Baratz\u2019s renewal files, Lukes\u2019s synthetic cases \u2014 price the same layers at city scale with the same logic. The census is a MODEL of the method, not a report from the field \u2014 and knowing which it is, is itself part of the methods honesty seat E drills.',
    },
    {
      kind: 'para',
      text: 'A last word on the faces’ COMBINED lesson for the citizen, not only the analyst. Knowing the first face tells you how to contest a decision; knowing the second tells you where to aim BEFORE the decision \u2014 the committee, the calendar, the consultation draft; knowing the third tells you the longest game \u2014 the narratives that decide what a community asks for. Political literacy is the ability to see all three layers at once, and this lesson\u2019s funnel is that literacy drawn in one picture.',
    },
    {
      kind: 'para',
      text: 'The Dahl definition also yields the discipline\u2019s first RESEARCH DESIGN, and the exam papers ask for it. To measure A\u2019s power over B: identify the decision domain, establish B\u2019s baseline tendency (what B would do un-pressured), observe A\u2019s intervention, and measure the divergence. Each step is a methodological landmine \u2014 baselines are counterfactuals, interventions are entangled with other causes \u2014 and the studies that handled the landmines best became the discipline\u2019s classics. The design is worth memorising because every later method in seat E is a refinement of one of its four steps.',
    },
    {
      kind: 'para',
      text: 'Consider the definition\u2019s GRADUATED character once more, because exam numerics exploit it. Power is not a boolean but a dial: A can move B a little or a lot, at low or high cost to A, over narrow or wide domains. The three-dimensions vocabulary \u2014 scope, cost, domain \u2014 prices the dial: the warden\u2019s power is deep in scope (every hour of the inmate\u2019s day), cheap in cost (a spoken order), and narrow in domain (the cell block). The treasurer\u2019s power is the reverse profile. Comparing powers therefore requires all three dimensions, never one.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Scope, cost and domain',
      text: 'The three dimensions of A\u2019s power over B are said to be: SCOPE \u2014 how many of B\u2019s actions A can move; COST \u2014 what A spends per moved action; DOMAIN \u2014 the range of B\u2019s life the relation covers. Two powers with equal scope can differ entirely in cost or domain, which is why single-number power rankings mislead.',
    },
    {
      kind: 'para',
      text: 'The COMPLIANCE spectrum also deserves its institutional reading, because it explains why history moves along it. Revolutions begin with force (the barricade), consolidate through influence (the confiscated estate redistributed), and stabilise only when authority arrives (the new constitution\u2019s commands obeyed as due). The sequence is not automatic \u2014 many regimes freeze at the force stage and spend forever \u2014 but the successful ones all travel it, and the travel-time is a decent index of institutional craft.',
    },
    {
      kind: 'para',
      text: 'The ZERO-SUM dispute also has a formulation the exam boards like: the distinction between POWER OVER and POWER WITH is attributed to the cooperative-movement tradition and sharpened by the feminist political theory of the last century \u2014 the claim that durable hierarchies masquerade as zero-sum even where cooperative restructuring would grow both sides\u2019 capacity. The exam answer names the distinction, the hinge (rival resources versus restructurable relations), and one institutional instance (federalism) \u2014 three sentences, full marks.',
    },
    {
      kind: 'para',
      text: 'Finally, the faces’ dates deserve their one-paragraph history, because examiners ask for them as evidence of the discipline’s development. The behavioural definition (1957) belongs to the behavioral revolution’s high confidence that politics could be measured like any science. The second face (1962) is the same decade\u2019s internal dissent \u2014 two scholars noticing that their own measurement program had a systematic blind spot. The third face (1974) belongs to the post-behavioural turn (seat D’s 1969 story) \u2014 the admission that the deepest questions are exactly the ones the instruments cannot touch. Three dates, three moods of a discipline, one dialogue still running.',
    },
    {
      kind: 'para',
      text: 'The three faces also map onto the INSTITUTIONS a polity builds, and the map is worth one paragraph before the exercises. Face-one power is institutionalised as representative assemblies \u2014 designed to make decisions visible and countable. Face-two power institutionalises itself as committees, rules of procedure and jurisdictional limits \u2014 designed (or drifting) to gate what reaches those assemblies. Face-three power resists institutionalisation altogether: it lives in curricula, media ecologies and inherited vocabularies, which is precisely why the third face\u2019s analysts study schools and screens while the first face\u2019s study hansards. The three-layer map is a syllabus in miniature: seats B and C build the authority and state layers; the ideologies chapter builds the third.',
    },
    {
      kind: 'para',
      text: 'One persistent exam confusion deserves a dedicated disambiguation: POWER versus STRENGTH versus CAPACITY. A state\u2019s strength (its armies, its treasury) is a RESOURCE profile; its power is what that resource profile CONVERTS INTO over living subjects. The conversion can fail at every link \u2014 rich states that cannot tax, large armies that cannot hold cities \u2014 and the failure is the point: power is always the relational endpoint, never the resource inventory. When an exam question hands you a resource table and asks \u201cis this state powerful?\u201d, the honest answer routes through the conversion question: over WHOM, at WHAT cost, in WHAT domain.',
    },
    {
      kind: 'para',
      text: 'The island funnel’s arithmetic also rewards a second reading it has not yet received: the RATIOS between layers are themselves institutional facts. A council whose 14 concerns produce 7 motions has a formulation culture at 50% efficiency; one whose 14 produce 13 has either a livelier public or a weaker gate. Comparing the island to a neighbour council with the same population therefore compares FORMULATION and GATING regimes, not just outcomes \u2014 the comparative method (seat E) applied to the faces. An examiner who hands you two funnels and asks which regime is more open is asking you to read the ratios, not the totals.',
    },
    {
      kind: 'para',
      text: 'And a closing observation that ties this lesson to the democratic register seat D will price: the faces explain WHY procedurally perfect elections can coexist with deep unfreedom. Elections instrument the first face \u2014 the visible layer \u2014 while the agenda (second) and the wants (third) sit upstream, untouched by the ballot\u2019s arithmetic. The full-freedom claim therefore requires open gatekeeping and unshaped preferences, not merely counted votes \u2014 a sentence worth memorising for every competitive paper this book serves.',
    },
    {
      kind: 'example',
      title: 'The budget-mix diagnosis, worked',
      statement: 'A regime’s budget shows: police spending up 40%, food subsidies up 25%, the judiciary’s pay frozen. Read the compliance mix on this lesson’s spectrum and state the diagnosis.',
      steps: [
        'Rising police spending: force’s share grows \u2014 the regime is buying obedience it no longer receives as due.',
        'Rising subsidies: influence’s share grows \u2014 the carrot expensively replacing the claimed right.',
        'The frozen judiciary: authority’s instrument starved \u2014 the cheapest currency left unmined.',
        'Hence the diagnosis: an authority deficit financed by force and influence \u2014 the spectrum’s read-backwards signature.',
      ],
    },
    {
      kind: 'para',
      text: 'The same reading applies to the faces’ EVIDENCE hierarchy, which the exam’s case-study questions implicitly grade. Roll-call evidence is A-grade (recorded, contestable); committee-calendar evidence is B-grade (reconstructable); counterfactual-want evidence is C-grade (inferential). A complete answer grades its own exhibits \u2014 a habit the examiners reward in the essay papers and that seat E turns into a formal standard.',
    },
    {
      kind: 'para',
      text: 'The chapter’s opening definition, revisited one last time with the faces in hand: power is the RELATION whose observable layer Dahl priced in 1957, whose agenda layer Bachrach and Baratz uncovered in 1962, and whose want-layer Lukes named in 1974. Everything else this book studies \u2014 authority, the state, democracy, the constitution \u2014 is the story of how societies convert, constrain and legitimate this relation. The definition is the book\u2019s first brick because every later wall rests on it.',
    },
    {
      kind: 'para',
      text: 'A last methodological word for the transition to seat E, because the faces are the chapter’s standing worked example of a methods dispute. The first face’s measurements are REPLICABLE \u2014 two analysts counting the same roll-call agree. The second face’s are RELIABLE-at-best \u2014 the tracing depends on the archives that survive. The third face’s are INTERPRETIVE \u2014 the inference stands or falls on the converging design. The ladder of certainty descends exactly as the faces deepen, and the discipline’s honesty consists in stating the grade of every claim one makes. That grading habit \u2014 born in this lesson \u2014 is the method chapter’s first principle.',
    },
    {
      kind: 'heading',
      text: 'Check yourself before moving on',
    },
    {
      kind: 'quiz',
      title: 'Power and Its Faces \u2014 five questions',
      items: [

    {
      q: 'Robert Dahl\u2019s 1957 behavioural definition prices power in',
      options: [
        'the resources A commands over B',
        'B\u2019s subjective acceptance of A\u2019s right',
        'the institutions A controls',
        'the legitimacy A enjoys',
        'the observed divergence: A getting B to do what B would not otherwise do',
      ],
      answer: 4,
      explain: 'The first face is behavioural and observational \u2014 the measured divergence of B\u2019s conduct. Resources (0) belong to the zero-sum resource reading; acceptance (2) is Weber\u2019s legitimacy ground (seat B); institutions (3) and legitimacy (4) are the conversions this chapter studies later.',
    },
    {
      q: 'Bachrach and Baratz\u2019s second face of power is',
      options: [
        'the shaping of preferences through culture',
        'nondecision-making \u2014 the mobilisation of bias that keeps issues off the agenda',
        'the use of force against the body',
        'the counted victory in a roll-call',
        'the exchange of benefits for compliance',
      ],
      answer: 1,
      explain: 'The second face (1962) names the closed door: issues kept from ever being decided. Preference-shaping (0) is Lukes\u2019s THIRD face; force (1) and benefit-exchange (4) sit on the compliance spectrum; the counted victory (3) is the first face itself.',
    },
    {
      q: 'Lukes\u2019s third face (1974) explains durable unequal orders that show no observable conflict because',
      options: [
        'the dominated are physically restrained',
        'the dominated lack resources to act',
        'the agenda is published too late',
        'the dominated\u2019s wants have been shaped to accept the order as natural',
        'the courts have barred the claims',
      ],
      answer: 3,
      explain: 'The third face works upstream of conflict: wants themselves are reshaped, so no grievance is ever formulated. Physical restraint (0) is force; resource lack (1) is a first-face obstacle; a late agenda (3) is second-face timing; courts (4) are institutional gatekeeping.',
    },
    {
      q: 'On the compliance-cost spectrum, the segment where compliance costs the ENFORCER least is',
      options: [
        'force',
        'influence',
        'authority',
        'persuasion',
        'bribery',
      ],
      answer: 2,
      explain: 'Authority secures compliance because compliance is DUE \u2014 no enforcement spending at all. Force (0) is the most expensive and self-liquidating; influence (1) spends benefits; persuasion (3) spends arguments and produces conviction, not obligation; bribery (4) is influence\u2019s corrupt variant.',
    },
    {
      q: 'In the island census (14 concerns, 7 motions, 5 agenda seats, 1 decision), the face that the numbers UNDER-PRICE most is',
      options: [
        'the third face \u2014 the unthinkable concerns leave no record',
        'the first face \u2014 the vote is over-counted',
        'the second face \u2014 shelved motions are fully visible',
        'none \u2014 the census prices all three faces equally',
        'the compliance spectrum \u2014 it is not a face at all',
      ],
      answer: 0,
      explain: 'The census counts utterances: 7 concerns never became motions, and NOTHING records the concerns that were never voiced \u2014 the third face\u2019s evidence is precisely the absence the ledger cannot show. Option (0) inverts; (1) is false (the shelved 2 of 7 are visible only to process-tracing); (3) is false; (4) evades the question.',
    },
      ],
    },
    {
      kind: 'exercises',
      title: 'Power and Its Faces \u2014 exercise set',
      sets: [
        {
          level: 'L1',
          questions: [
            {
              q: 'State Dahl\u2019s 1957 definition of power in one sentence, naming its three measurable features.',
              solution: [
                'Sol. The definition is behavioural and relational.',
                'A has power over B to the extent that A can get B to do something B would not otherwise do.',
                'The three features: OBSERVATIONAL (behaviour watched), GRADUATED (extents, not absolutes), ASYMMETRIC (A affects B in the measured instance).',
              ],
              answer: 'A over B = the observed divergence; observational, graduated, asymmetric.',
            },
            {
              q: 'Match each to its face: (a) the roll-call win; (b) the shelved motion; (c) the never-drafted demand.',
              solution: [
                'Sol. The faces deepen by where the evidence sits.',
                '(a) First face \u2014 the observable decision (Dahl 1957).',
                '(b) Second face \u2014 nondecision-making, the closed agenda (Bachrach and Baratz 1962).',
                '(c) Third face \u2014 the shaped want that never formulates the grievance (Lukes 1974).',
              ],
              answer: '(a) first; (b) second; (c) third.',
            },
          ],
        },
        {
          level: 'L2',
          questions: [
            {
              q: 'In the island council (9 members), a motion needs a majority. Compute the winning threshold and state which face it belongs to.',
              solution: [
                'Sol. Majority arithmetic, then the face label.',
                'Threshold: $\\lfloor 9/2 \\rfloor + 1 = 5$ votes.',
                'The counted vote is the FIRST face \u2014 the observable fight.',
                'The threshold is institutional: the same 5 votes cannot touch the motions that never reach the floor.',
              ],
              answer: '5 of 9; the first face.',
              figures: [
                {
                  caption: 'The island census funnel: 14 concerns, 7 motions, 5 agenda seats, 1 decision \u2014 the second face\u2019s visible share is 2 of 7 shelved = 28.6%.',
                  svg: pol1ASol1({ aria: 'Four bars: 14 concerns, 7 motions, 5 on the agenda, 1 decision; footnote: the second face\u2019s visible share is 2 of 7 motions shelved, 28.6 percent of the drafted agenda.' }),
                },
              ],
            },
            {
              q: 'Place each on the compliance spectrum: (a) a fine; (b) a tax rebate for early filing; (c) obeying a traffic constable\u2019s signal; (d) recycling after reading the science.',
              solution: [
                'Sol. The spectrum prices WHAT the non-complier loses.',
                '(a) Fine \u2014 influence by threatened interest; (b) rebate \u2014 influence by offered benefit;',
                '(c) the constable \u2014 AUTHORITY: compliance is due to the uniform;',
                '(d) recycling \u2014 persuasion: the mind is changed; nothing remains to enforce.',
              ],
              answer: '(a) influence (stick); (b) influence (carrot); (c) authority; (d) persuasion.',
            },
            {
              q: 'Give one piece of EVIDENCE each face would demand in a town\u2019s parking-policy case.',
              solution: [
                'Sol. The faces are a methods dispute.',
                'First face: the council minutes \u2014 who voted for the parking rule.',
                'Second face: the committee calendar \u2014 the resident-petition hearing never scheduled.',
                'Third face: the counterfactual want \u2014 residents who never formulate a parking claim at all.',
              ],
              answer: 'Minutes; the unscheduled hearing; the unformulated claim.',
            },
          ],
        },
        {
          level: 'L3',
          questions: [
            {
              q: 'Compute the island census\u2019s shares: the second face\u2019s visible share (shelved over drafted) and the third face\u2019s visible share (undrafted over concerns). Which face does the ledger still under-price?',
              solution: [
                'Sol. Two divisions, then the honest caveat.',
                'Second face: $2 \\div 7 = 28.6\\%$ of drafted motions shelved.',
                'Third face: $7 \\div 14 = 50\\%$ of concerns never drafted \u2014 and even this under-prices, because concerns never VOICED leave no record.',
                'The under-priced face is the third: the funnel\u2019s widest gate is its least observable one.',
              ],
              answer: '28.6% shelved; 50% undrafted; the third face remains under-priced.',
              figures: [
                {
                  caption: 'The compliance-cost ledger: what each face spends \u2014 votes per decision, rules per agenda, culture once for always.',
                  svg: pol1ASol2({ aria: 'Three ledger rows: the first face spends votes per decision, the second face spends rules per agenda, the third face spends culture once and yields always; footnote: the cheapest face wins in the long run.' }),
                },
              ],
            },
            {
              q: 'A ministry publishes every decision openly, yet two advocacy groups\u2019 issues never appear on any agenda. Which face is at work, and what would prove it beyond the pattern?',
              solution: [
                'Sol. Transparency does not touch the agenda\u2019s gates.',
                'The face at work is the SECOND \u2014 nondecision-making behind an open-decision facade.',
                'Proof beyond pattern: process-tracing the gates \u2014 who sets the calendar, who drafts the agenda, what filings die in committee \u2014 plus a comparative jurisdiction where the same issues DO reach decisions.',
              ],
              answer: 'The second face; prove it by gate-tracing plus a comparative jurisdiction.',
            },
            {
              q: 'A school teaches that the harbour fee funds the sacred lighthouse; traders never draft exemption motions. Distinguish a first-face and a third-face reading of the quiet.',
              solution: [
                'Sol. The same quiet, two readings.',
                'First-face reading: the traders simply lack the votes \u2014 quiet because futile (a resource story); the demand exists but is abandoned.',
                'Third-face reading: the traders do not WANT an exemption \u2014 the want itself was shaped; the demand never exists.',
                'The empirical difference is the third face\u2019s whole claim \u2014 interview the unfiled grievance.',
              ],
              answer: 'Futile demand versus no demand \u2014 the difference is the third face\u2019s whole claim.',
            },
          ],
        },
        {
          level: 'L4',
          questions: [
            {
              q: 'Construct the one-case exhibit (a harbour fee) showing all three faces with the EVIDENCE each demands, and state which face\u2019s evidence is weakest and why.',
              solution: [
                'Sol. The exhibit is the exam\u2019s favourite form.',
                'First face: the 5\u20134 vote \u2014 evidence: the roll-call (strong).',
                'Second face: the shelved exemption motion \u2014 evidence: the committee calendar (middle).',
                'Third face: the never-drafted demand \u2014 evidence: the counterfactual want (weakest: it claims knowledge of what wants WOULD have been).',
                'The weakness is Lukes\u2019s own honesty: real-vs-false interests cannot be settled by observation alone.',
              ],
              answer: 'Roll-call, calendar, counterfactual \u2014 the third is weakest by its own construction.',
              figures: [
                {
                  caption: 'The harbour-fee case read three ways: the vote, the shelved motion, the unraised demand \u2014 one case, three evidence standards.',
                  svg: pol1ASol3({ aria: 'Three panels: the first face votes 5-4, the second face shelves the exemption motion, the third face shows traders who never draft a demand; footnote: the case is the same, the evidence differs.' }),
                },
              ],
            },
            {
              q: 'A federation doubles the road budget and BOTH constituent states gain capacity. Which zero-sum claim does this refute, and which reading of power does it instantiate?',
              solution: [
                'Sol. The pie metaphor fails for power WITH.',
                'It refutes the universal zero-sum claim \u2014 that A\u2019s gain must be B\u2019s loss.',
                'It instantiates the positive-sum reading: power WITH \u2014 collective capability built by institutions.',
                'The hinge: over rival RESOURCES power is zero-sum; over RELATIONS power is restructurable \u2014 and federal democracy is the institutional form.',
              ],
              answer: 'Refutes universal zero-sum; instantiates power with (co-power).',
            },
            {
              q: 'Explain why the second face\u2019s evidence is \u201cabsence\u201d, and design the three-step process-trace that makes absence citable.',
              solution: [
                'Sol. Absence becomes evidence through tracing.',
                'The second face\u2019s evidence is the NON-event: the hearing never held, the study never commissioned.',
                'Step one \u2014 inventory the gatekeepers: calendar-setters, agenda-drafters, filers.',
                'Step two \u2014 trace each gate\u2019s rule: what must a claim do to survive it.',
                'Step three \u2014 exhibit the claims that died at each gate against claims that passed \u2014 the differential is the bias, citable.',
              ],
              answer: 'Gatekeeper inventory, rule trace, differential exhibits \u2014 absence made citable.',
            },
          ],
        },
        {
          level: 'L5',
          questions: [
            {
              q: 'A critic says Lukes\u2019s third face is unfalsifiable: no observation can settle what B \u201cwould have wanted\u201d. Write the two-paragraph defence that grants the criticism and still saves the face\u2019s scientific standing.',
              solution: [
                'Sol. Grant the epistemic point, relocate the standard.',
                'Granted: no single observation identifies a counterfactual want \u2014 the third face cannot be priced like a roll-call.',
                'But science prices unobservables indirectly: preferences are inferred from revealed choices under varied regimes.',
                'The standing test: hold institutions fixed, vary the narrative regime \u2014 if formulated demands shift with the narrative while interests stay constant, shaping is the best available explanation.',
                'The face stands as an inference to the best explanation over converging evidence \u2014 weaker than a roll-call, stronger than silence, honest about the gap.',
              ],
              answer: 'Unfalsifiable single-observation, but testable as converging inference \u2014 the face stands, honestly priced.',
            },
            {
              q: 'Assemble the chapter\u2019s census into one integrated claim: from 14 concerns to 1 decision, show where each face\u2019s power is exercised and why the full accounting makes the council\u2019s \u201copen\u201d procedure a partial truth.',
              solution: [
                'Sol. The funnel is the integrated exhibit.',
                '14 concerns to 7 motions: the third face works first \u2014 half the assembly\u2019s concerns never take propositional form.',
                '7 motions to 5 agenda seats: the second face works second \u2014 28.6% of the drafted agenda shelved.',
                '5 seats to 1 decision: the first face works last \u2014 the only observable layer.',
                'The \u201copen\u201d procedure is a partial truth: openness at the vote layer coexists with two unmeasured gates upstream.',
              ],
              answer: 'Three faces, three gates, one decision \u2014 openness priced honestly at one of three layers.',
            },
          ],
        },
        {
          level: 'L6',
          questions: [
            {
              q: 'A regime shows: no observable protest, high reported satisfaction, an agenda with no contested items for a decade. Build the two rival explanations (contentment versus third-face power) and design the evidence that discriminates between them.',
              solution: [
                'Sol. The quiet has two readings; the design must split them.',
                'Reading one (contentment): preferences are as reported \u2014 predict stability under liberalisation.',
                'Reading two (third face): preferences are shaped \u2014 predict demand-suppression as controls loosen.',
                'Discriminating evidence: natural experiments in narrative regimes \u2014 if formulated demands surge when the narrative loosens while interests stay fixed, the third-face reading wins.',
                'The honest verdict: the discriminating evidence is real but rare \u2014 hence the third face remains the most contested layer.',
              ],
              answer: 'Contentment predicts stability; shaping predicts a demand surge \u2014 the natural experiment splits them.',
            },
            {
              q: 'Prove that the three faces are LAYERS of one causal story rather than rival theories, and state the one additional layer a fourth face would have to add.',
              solution: [
                'Sol. The composition argument is the proof.',
                'A decision (face one) presupposes an agenda (face two): nothing is decided that was never tabled.',
                'An agenda presupposes a political vocabulary (face three): nothing is tabled that cannot be formulated.',
                'Hence each layer\u2019s existence implies the previous \u2014 nested causal stages, not competitors.',
                'A FOURTH face would add a stage upstream of preference-shaping \u2014 the formation of the shaping apparatus \u2014 named in the ideologies chapter.',
              ],
              answer: 'Nested stages by presupposition; a fourth face must shape the shapers.',
            },
          ],
        },
      ],
    },

  ],
}
