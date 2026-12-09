import type { Chapter, Lesson } from '../../../types'

/**
 * Political Science — chapter 1 "What Is Politics?" (OPENED + CLOSED
 * COMPLETE by the EXAM-GAP LANE RUN 6 + its resume fire, the owner's
 * internet-research gap directive, the ALL-SUBJECTS rotation slot 6:
 * humanities/political-science — the shelf's first written chapters; the
 * slot-5 english visit skipped one cycle on the lang-lane collision).
 *
 * The five seats: 1.1 'Power and Its Faces' (pol1A — 31/31, Dahl 1957's
 * behavioural definition, the island-council three-face ledger 14-7-5-1
 * with the second face's 28.6% share, Bachrach-Baratz 1962's nondecision
 * register, Lukes 1974's preference-shaping third face, key [4,1,3,2,0]);
 * 1.2 'Authority and Legitimacy' (pol1B — 26/26, Weber's triad with the
 * three routinisation deposits, Lipset's two-key quadrant and the
 * performance-legitimacy trap, the Tobar 1907 / Stimson 1932 / Estrada
 * 1930 recognition doctrines, the usurper-paper-office-exile failure
 * grid, key [2,4,0,1,3]); 1.3 'The State and Sovereignty' (pol1C — 26/26,
 * the Montevideo quartet signed 26 Dec 1933 in force 26 Dec 1934 with the
 * US signed-never-ratified footnote, the scale spans 10,000-to-1,408
 * million and 0.44 km²-to-17.1 million km², the UN ladder 51-to-193 with
 * South Sudan admitted 14 July 2011 as the 193rd, Austin 1832 against the
 * pluralists, the Kosovo 17 Feb 2008 recognition split with the five EU
 * non-recognisers, the Constituent Assembly's census 9 Dec 1946 /
 * 389-299 / 2y 11m 18d / 167 sitting days / 26 Nov 1949 / 26 Jan 1950 /
 * 395-22-8 with the partition's seat waterfall −90, key [1,0,3,4,2]);
 * 1.4 'The Approaches' Census' (pol1D — 26/26, the four moods with the
 * relevance-rigor seesaw, Lasswell 1936, Easton 1965 + the September 1969
 * APSA Credo relevance-and-action, the Rawls 1971 / Nozick 1974 revival,
 * the shelf census 40 = 22+13+5, key [3,2,0,1,4]); 1.5 'Unit 2: Research
 * Methodology and Methods' (pol1E — 26/26, the UGC-NET unit-2 fold hosted
 * verbatim: the five-move cycle, the variables census, the survey census
 * 800/100 = 12.5% fraction and 85 usable = 85% response, the Literary
 * Digest 1936 catastrophe ~10 million ballots ~2.4 million returned with
 * Roosevelt 46 of 48 states and 523 of 531 electoral votes, reliability
 * against validity with the 0.9-agreement-invalid instance, Cronbach's
 * alpha 1951, the archer's four targets, key [0,1,2,3,4]).
 *
 * THE PIN REGISTER: docs/research/pol-ch01-wip/pin_check_pol1.py
 * (36/36 GREEN, run BEFORE any prose — it caught an anatomy-key collision
 * and forced the 1.1 re-key to [4,1,3,2,0]). Engine law held: verify-first,
 * all five engines green before assembly (A 31/31; B-E 26/26 each with the
 * 6,000-word floors cleared on the resume fire: 6,010 / 6,498 / 6,049 /
 * 6,067 / 6,540). The assembler keeps each seat's prefixed helpers
 * (pol1A..pol1E) and its own palette consts (c1A..c1E); the shipped lesson
 * objects are byte-pass-through from the parts. The official ground:
 * the Montevideo treaty text (jus.uio.no mirror), constitutionofindia.net's
 * Assembly census, UN.org's membership register (South Sudan 14 July 2011),
 * apsanet.org's 1969 Easton address, the 1936 Literary Digest census
 * (Lusinchi 2012's corroboration), the Kosovo EU recognition register
 * (SOURCE_LOG run-6 + resume-fire blocks).
 */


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


/* ------------------------------------------------------------------ */
/* seat C palette + font (BOOK_FORMAT vivid table — warm hues only)    */
/* ------------------------------------------------------------------ */
const c1C = {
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
const f1C = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1C = (v: number): number => Math.round(v * 10) / 10

const pol1CTxt = (
  x: number, y: number, s: string,
  size = 12.5, color = c1C.ink, anchor = 'middle', weight = '600',
): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1C(x)}" y="${r1C(y)}" font-family="${f1C}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1CLine = (
  x1: number, y1: number, x2: number, y2: number,
  color = c1C.ink, w = 2.4, dash = '',
): string =>
  `<line x1="${r1C(x1)}" y1="${r1C(y1)}" x2="${r1C(x2)}" y2="${r1C(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1CRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1CRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1C(x)}" y="${r1C(y)}" width="${r1C(w)}" height="${r1C(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1CBar = pol1CRect

const pol1CDot = (x: number, y: number, color = c1C.ink, r = 4): string =>
  `<circle cx="${r1C(x)}" cy="${r1C(y)}" r="${r}" fill="${color}"/>`

const pol1CArrow = (x1: number, y1: number, x2: number, y2: number, color = c1C.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol1CLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1C(x2)},${r1C(y2)} ${r1C(bx + px * 4.5)},${r1C(by + py * 4.5)} ${r1C(bx - px * 4.5)},${r1C(by - py * 4.5)}" fill="${color}"/>`
}

const pol1CSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — Montevideo Article 1: the four qualifications */
const pol1CFig1 = (o: { aria: string }): string => {
  const W = 920, H = 400
  const p: string[] = []
  p.push(pol1CTxt(440, 30, 'Montevideo Convention Article 1 (signed 26 Dec 1933; in force 26 Dec 1934)', 13.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(440, 54, 'the state as a person of international law should possess:', 12, c1C.tealInk, 'middle'))
  const quals: Array<[number, string, string]> = [
    [80, 'A. PERMANENT POPULATION', 'people who live there,\nnot visitors'],
    [300, 'B. DEFINED TERRITORY', 'a piece of the map\nthe state calls its own'],
    [520, 'C. GOVERNMENT', 'an authority that\ncan command and deliver'],
    [720, 'D. CAPACITY FOR RELATIONS', 'the ability to hold\nforeign relations'],
  ]
  for (const [x, big, small] of quals) {
    p.push(pol1CRrect(x, 90, 190, 120, 12, c1C.panel, c1C.green, 1.8))
    const words = big.split(' ')
    p.push(pol1CTxt(x + 95, 118, words[0] + ' ' + (words[1] || ''), 11.5, c1C.ink, 'middle', '700'))
    p.push(pol1CTxt(x + 95, 134, (words.slice(2).join(' ') || ''), 11.5, c1C.ink, 'middle', '700'))
    const lines = small.split('\n')
    lines.forEach((l, k) => p.push(pol1CTxt(x + 95, 162 + k * 16, l, 10, c1C.tealInk, 'middle')))
  }
  p.push(pol1CTxt(440, 250, 'the FOURTH qualification is the political one: capacity for relations presumes', 12, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(440, 270, 'recognition \u2014 the de jure ledger of seat B drawn into international law', 12, c1C.orange, 'middle', '700'))
  /* scale bars: population + territory spans (labels ride BESIDE their bars, never on them) */
  const base = 340, scaleP = 0.00008, scaleT = 0.0000018
  p.push(pol1CLine(80, base, 840, base, c1C.ink, 1.8))
  p.push(pol1CBar(110, base - 1, 90, 12, c1C.teal, c1C.amber, 1.6))
  p.push(pol1CTxt(210, base + 9, 'microstate ~10,000 people', 9.5, c1C.tealInk, 'start'))
  p.push(pol1CBar(110, base - 24, 90, 12, c1C.orange, c1C.amber, 1.6))
  p.push(pol1CTxt(210, base - 15, 'India 1,408 million', 9.5, c1C.orange, 'start'))
  p.push(pol1CBar(560, base - 1, 60, 12, c1C.teal, c1C.amber, 1.6))
  p.push(pol1CTxt(630, base + 9, 'Vatican 0.44 km\u00b2', 9.5, c1C.tealInk, 'start'))
  p.push(pol1CBar(560, base - 24, 110, 12, c1C.orange, c1C.amber, 1.6))
  p.push(pol1CTxt(680, base - 15, 'Russia 17.1 million km\u00b2', 9.5, c1C.orange, 'start'))
  p.push(pol1CTxt(440, 380, 'the qualifications set NO minimum size \u2014 the state is a legal form, not a size class', 12.5, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* B2 — sovereignty's internal and external faces */
const pol1CFig2 = (o: { aria: string }): string => {
  const W = 800, H = 420
  const p: string[] = []
  p.push(pol1CTxt(400, 30, 'sovereignty\u2019s two faces: supremacy inside, independence outside', 13.5, c1C.ink, 'middle', '700'))
  p.push(pol1CRrect(60, 80, 320, 220, 12, c1C.panel, c1C.green, 1.8))
  p.push(pol1CTxt(220, 110, 'INTERNAL SOVEREIGNTY', 12.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(220, 138, 'supreme within the territory:', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(220, 156, 'no internal rival is above it', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(220, 196, 'the state\u2019s commands bind', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(220, 214, 'every person and group inside', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(220, 250, 'challenged by: rebellion,', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(220, 268, 'secession, captured institutions', 11, c1C.teal, 'middle'))
  p.push(pol1CRrect(420, 80, 320, 220, 12, c1C.panel2, c1C.amber, 1.8))
  p.push(pol1CTxt(580, 110, 'EXTERNAL SOVEREIGNTY', 12.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(580, 138, 'independent outside the territory:', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(580, 156, 'no external master above it', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(580, 196, 'the state answers to no', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(580, 214, 'higher authority abroad', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(580, 250, 'challenged by: conquest,', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(580, 268, 'puppetry, treaty-supervision', 11, c1C.teal, 'middle'))
  p.push(pol1CTxt(400, 340, 'the two faces travel together in the settled case \u2014 and divorce precisely in the', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(400, 364, 'hard cases: the puppet state (internal yes, external no), the sanctuary regime', 12, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(400, 388, '(external forms, internal fragmented)', 12, c1C.tealInk, 'middle'))
  return pol1CSvg(W, H, o.aria, p)
}

/* B3 — the state against its neighbours (nation, country, government) */
const pol1CFig3 = (o: { aria: string }): string => {
  const W = 860, H = 430
  const p: string[] = []
  p.push(pol1CTxt(430, 30, 'four words, one map point: state \u2260 nation \u2260 country \u2260 government', 13.5, c1C.ink, 'middle', '700'))
  const cards: Array<[number, string, string, string, string, string]> = [
    [40, 'THE STATE', 'the legal-political form:', 'population + territory + government + capacity (Montevideo)', c1C.panel, c1C.green, 'sovereign inside and out'],
    [250, 'THE NATION', 'the community of belonging:', 'a people imagining itself common \u2014 psychological, not legal', c1C.panel2, c1C.amber, 'may lack a state (the stateless nation)'],
    [460, 'THE COUNTRY', 'the geographical unit:', 'the territory itself \u2014 the map\u2019s shading', c1C.panel, c1C.orange, 'can host many states or none'],
    [650, 'THE GOVERNMENT', 'the operating crew:', 'the institutions and persons exercising the state\u2019s power now', c1C.panel2, c1C.red, 'changes hands; the state continues'],
  ]
  for (const [x, big, mid, small, fill, stroke, foot] of cards) {
    p.push(pol1CRrect(x, 80, 180, 210, 12, fill, stroke, 1.8))
    p.push(pol1CTxt(x + 90, 108, big, 12, c1C.ink, 'middle', '700'))
    p.push(pol1CTxt(x + 90, 130, mid, 10, c1C.tealInk, 'middle'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 26) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 5).forEach((l, k) => p.push(pol1CTxt(x + 90, 154 + k * 15, l, 9.5, c1C.teal, 'middle')))
    p.push(pol1CTxt(x + 90, 254, foot.slice(0, 28), 9, c1C.orange, 'middle'))
    p.push(pol1CTxt(x + 90, 268, foot.slice(28), 9, c1C.orange, 'middle'))
  }
  p.push(pol1CTxt(430, 330, 'the exam\u2019s classic pair: the NATION-STATE \u2014 the case where the state\u2019s borders and', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(430, 352, 'the nation\u2019s imagined community coincide \u2014 the EXCEPTION the map must explain,', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(430, 374, 'not the rule (most states host many nations; most nations span many states)', 12, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(430, 406, 'the government is the state\u2019s crew; the state is the SHIP \u2014 crews change, ships persist', 12, c1C.tealInk, 'middle'))
  return pol1CSvg(W, H, o.aria, p)
}

/* B4 — the Indian state-making witness */
const pol1CFig4 = (o: { aria: string }): string => {
  const W = 880, H = 440
  const p: string[] = []
  p.push(pol1CTxt(440, 30, 'the Indian state-making witness: the Constituent Assembly\u2019s verified census', 13.5, c1C.ink, 'middle', '700'))
  const marks: Array<[number, string, string]> = [
    [110, '9 Dec 1946', 'the Assembly first sits;'],
    [300, 'Aug 1947', 'seats 389 \u2192 299 as'],
    [500, '26 Nov 1949', 'the Constitution adopted'],
    [700, '26 Jan 1950', 'it takes effect'],
  ]
  const y = 150
  p.push(pol1CLine(50, y, 830, y, c1C.ink, 2))
  for (const [x, yr, note] of marks) {
    p.push(pol1CDot(x, y, c1C.green, 7))
    p.push(pol1CTxt(x, y - 34, yr, 12.5, c1C.ink, 'middle', '700'))
    const words = note.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 24) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 2).forEach((l, k) => p.push(pol1CTxt(x, y + 24 + k * 15, l, 9.5, c1C.tealInk, 'middle')))
  }
  p.push(pol1CTxt(440, 220, '2 years 11 months 18 days \u00b7 167 sitting days \u00b7 395 articles \u00b7 22 parts \u00b7 8 schedules', 12.5, c1C.orange, 'middle', '700'))
  const roles: Array<[string, string]> = [
    ['Sachchidananda Sinha', 'temporary president'],
    ['Dr. Rajendra Prasad', 'permanent president'],
    ['B.N. Rau', 'constitutional advisor'],
    ['B.R. Ambedkar', 'drafting committee chairman'],
  ]
  let ry = 260
  for (const [name, role] of roles) {
    p.push(pol1CRrect(140, ry, 600, 30, 8, c1C.paper, c1C.sep, 1.4))
    p.push(pol1CTxt(170, ry + 20, name, 11, c1C.ink, 'start', '700'))
    p.push(pol1CTxt(700, ry + 20, role, 10.5, c1C.tealInk, 'end'))
    ry += 36
  }
  p.push(pol1CTxt(440, 420, 'the state-making craft is the sovereignty lesson made concrete: a legal form built, populated,', 12, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* S1 — the Montevideo checklist worked */
const pol1CSol1 = (o: { aria: string }): string => {
  const W = 780, H = 360
  const p: string[] = []
  p.push(pol1CTxt(390, 30, 'the checklist worked: three entities against Article 1', 13.5, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(390, 58, '\u2713 = possessed \u00b7 ? = contested \u00b7 \u2715 = absent', 11, c1C.tealInk, 'middle'))
  const rows: Array<[string, string, string, string, string]> = [
    ['the settled state', '\u2713', '\u2713', '\u2713', '\u2713'],
    ['the failed-state territory', '\u2713', '\u2713', '\u2715', '?'],
    ['the exile government', '?', '\u2715', '\u2713', '\u2713'],
  ]
  p.push(pol1CTxt(150, 92, 'entity', 11, c1C.ink, 'start', '700'))
  p.push(pol1CTxt(430, 92, 'pop.', 11, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(510, 92, 'terr.', 11, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(590, 92, 'govt.', 11, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(680, 92, 'capacity', 11, c1C.ink, 'middle', '700'))
  let ry = 110
  for (const [name, a, b, c, d] of rows) {
    p.push(pol1CRrect(60, ry, 700, 44, 8, c1C.paper, c1C.sep, 1.4))
    p.push(pol1CTxt(80, ry + 28, name, 11.5, c1C.ink, 'start', '700'))
    p.push(pol1CTxt(430, ry + 28, a, 13, a === '\u2713' ? c1C.green : c1C.red, 'middle', '700'))
    p.push(pol1CTxt(510, ry + 28, b, 13, b === '\u2713' ? c1C.green : c1C.red, 'middle', '700'))
    p.push(pol1CTxt(590, ry + 28, c, 13, c === '\u2713' ? c1C.green : c1C.red, 'middle', '700'))
    p.push(pol1CTxt(680, ry + 28, d, 13, d === '?' ? c1C.amber : c1C.green, 'middle', '700'))
    ry += 52
  }
  p.push(pol1CTxt(390, 330, 'the exile\u2019s \u201c?\u201d on population is the contested cell \u2014 its population is its diaspora\u2019s claim', 12.5, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* S2 — the state/nation mismatch map */
const pol1CSol2 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1CTxt(400, 30, 'state and nation: the three mismatch families', 13.5, c1C.ink, 'middle', '700'))
  const cards: Array<[number, string, string]> = [
    [70, 'ONE STATE, MANY NATIONS', 'the multinational state \u2014 the common case'],
    [300, 'ONE NATION, MANY STATES', 'the divided nation \u2014 the irredentist\u2019s map'],
    [530, 'A NATION, NO STATE', 'the stateless nation \u2014 the secessionist\u2019s claim'],
  ]
  for (const [x, big, small] of cards) {
    p.push(pol1CRrect(x, 80, 210, 170, 12, c1C.panel, c1C.amber, 1.8))
    p.push(pol1CTxt(x + 105, 110, big, 11, c1C.ink, 'middle', '700'))
    p.push(pol1CTxt(x + 105, 134, small, 9.5, c1C.tealInk, 'middle'))
    p.push(pol1CTxt(x + 105, 170, 'the nation-state', 10.5, c1C.orange, 'middle', '700'))
    p.push(pol1CTxt(x + 105, 188, '(perfect overlap) is', 10.5, c1C.orange, 'middle', '700'))
    p.push(pol1CTxt(x + 105, 206, 'the rare exception', 10.5, c1C.orange, 'middle', '700'))
  }
  p.push(pol1CTxt(400, 290, 'nationalism\u2019s politics (chapter 2\u2019s register) live exactly in these mismatches \u2014', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(400, 314, 'the state\u2019s borders and the nation\u2019s imagination are drawn by different hands', 12.5, c1C.orange, 'middle', '700'))
  p.push(pol1CTxt(400, 350, 'the exam answer: name the family, then name the political claim it generates', 11.5, c1C.tealInk, 'middle'))
  return pol1CSvg(W, H, o.aria, p)
}

/* S3 — sovereignty's gradual erosion ladder */
const pol1CSol3 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(pol1CTxt(400, 30, 'sovereignty in practice: the supervision ladder', 13.5, c1C.ink, 'middle', '700'))
  const base = 260, scale = 2.2
  p.push(pol1CLine(80, base, 720, base, c1C.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [120, 100, 'full sovereignty:\nthe textbook case', c1C.green],
    [320, 75, 'treaty-bound:\nvoluntary commitments', c1C.teal],
    [540, 50, 'supervised:\nconditions attached', c1C.amber],
  ]
  for (const [x, h, label, col] of bars) {
    p.push(pol1CBar(x, base - h, 140, h, col, c1C.amber, 1.8))
    const lines = label.split('\n')
    lines.forEach((l, k) => p.push(pol1CTxt(x + 70, base + 22 + k * 15, l, 10, c1C.tealInk, 'middle')))
  }
  p.push(pol1CTxt(400, 320, 'each rung is VOLUNTARY in form \u2014 and the exam\u2019s honesty question asks who can afford to refuse', 12.5, c1C.orange, 'middle', '700'))
  return pol1CSvg(W, H, o.aria, p)
}

/* D2 — the Assembly's seat ledger: the partition waterfall (389, minus 90, 299) */
const pol1CFig5 = (o: { aria: string }): string => {
  const W = 900, H = 322
  const p: string[] = []
  const base = 245, unit = 0.485
  p.push(pol1CTxt(450, 30, 'the Constituent Assembly\u2019s seat ledger, 1946-1950', 13.5, c1C.ink, 'middle', '700'))
  // start bar: Dec 1946, 389 seats
  const hStart = Math.round(389 * unit)
  p.push(pol1CBar(140, base - hStart, 180, hStart, c1C.green, c1C.amber, 1.8))
  p.push(pol1CTxt(230, base - hStart - 12, '389 seats', 13, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(230, base + 20, 'Dec 1946', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(230, base + 38, 'the Assembly first sits', 10, c1C.teal, 'middle'))
  // the drop: minus 90 (the partition, Aug 1947)
  const hEnd = Math.round(299 * unit)
  const yEnd = base - hEnd
  const dropTop = base - hStart
  p.push(pol1CRect(340, dropTop, 110, yEnd - dropTop, c1C.red, c1C.amber, 1.4))
  p.push(pol1CArrow(320, dropTop + (yEnd - dropTop) / 2, 452, yEnd + 10, c1C.red, 2.2))
  p.push(pol1CTxt(395, 52, '\u221290 seats', 13, c1C.red, 'middle', '700'))
  p.push(pol1CTxt(395, base + 20, 'Aug 1947', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(395, base + 38, 'the partition lapse', 10, c1C.teal, 'middle'))
  // end bar: Jan 1950, 299 seats
  p.push(pol1CBar(560, yEnd, 180, hEnd, c1C.teal, c1C.amber, 1.8))
  p.push(pol1CTxt(650, yEnd - 12, '299 seats', 13, c1C.ink, 'middle', '700'))
  p.push(pol1CTxt(650, base + 20, 'Jan 1950', 11.5, c1C.tealInk, 'middle'))
  p.push(pol1CTxt(650, base + 38, 'the Assembly winds up', 10, c1C.teal, 'middle'))
  // the ledger frame
  p.push(pol1CLine(100, base, 800, base, c1C.ink, 1.8))
  p.push(pol1CTxt(450, 308, 'the partition lapsed the provincial seats allotted away \u2014 the drop is real, not a rounding step', 11.5, c1C.orange, 'middle', '600'))
  return pol1CSvg(W, H, o.aria, p)
}


const c1D = {
  ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706',
  orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5',
  sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5',
}
const f1D = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1D = (v: number): number => Math.round(v * 10) / 10

const pol1DTxt = (x: number, y: number, s: string, size = 12.5, color = c1D.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1D(x)}" y="${r1D(y)}" font-family="${f1D}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1DLine = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string =>
  `<line x1="${r1D(x1)}" y1="${r1D(y1)}" x2="${r1D(x2)}" y2="${r1D(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1DDot = (x: number, y: number, color = c1D.ink, r = 4): string =>
  `<circle cx="${r1D(x)}" cy="${r1D(y)}" r="${r}" fill="${color}"/>`

const pol1DRrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1D(x)}" y="${r1D(y)}" width="${r1D(w)}" height="${r1D(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1DBar = pol1DRect

const pol1DArrow = (x1: number, y1: number, x2: number, y2: number, color = c1D.ink, w = 2.4, dash = ''): string => {
  const dx = x2 - x1, dy = y2 - y1
  const len = Math.sqrt(dx * dx + dy * dy) || 1
  const ux = dx / len, uy = dy / len
  const bx = x2 - ux * 11, by = y2 - uy * 11
  const px = -uy, py = ux
  return pol1DLine(x1, y1, bx, by, color, w, dash) +
    `<polygon points="${r1D(x2)},${r1D(y2)} ${r1D(bx + px * 4.5)},${r1D(by + py * 4.5)} ${r1D(bx - px * 4.5)},${r1D(by - py * 4.5)}" fill="${color}"/>`
}

const pol1DSvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the approaches timeline */
const pol1DFig1 = (o: { aria: string }): string => {
  const W = 880, H = 400
  const p: string[] = []
  p.push(pol1DTxt(440, 30, 'the approaches\u2019 census on one line: philosophy \u2192 institutions \u2192 behaviour \u2192 the post-behavioural turn', 13.5, c1D.ink, 'middle', '700'))
  const y = 170
  p.push(pol1DLine(50, y, 830, y, c1D.ink, 2))
  const marks: Array<[number, string, string, string]> = [
    [130, 'classical', 'normative philosophy:', 'what OUGHT the state be?', c1D.green],
    [330, 'institutional', 'structures and constitutions:', 'how IS the machinery built?', c1D.teal],
    [530, 'behavioural', 'the individual\u2019s measured act:', 'what DO political actors do?', c1D.amber],
    [730, 'post-behavioural', 'the 1969 turn:', 'what should we ASK, and for whom?', c1D.orange],
  ]
  for (const [x, big, mid, small, col] of marks) {
    p.push(pol1DDot(x, y, col, 8))
    p.push(pol1DTxt(x, y - 56, big, 12.5, col, 'middle', '700'))
    p.push(pol1DTxt(x, y - 36, mid, 10, c1D.tealInk, 'middle'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 20) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 3).forEach((l, k) => p.push(pol1DTxt(x, y + 26 + k * 15, l, 9.5, c1D.tealInk, 'middle')))
  }
  p.push(pol1DTxt(440, 260, 'Lasswell\u2019s 1936 formula \u2014 who gets what, when, how \u2014 is the behavioural era\u2019s charter question', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(440, 292, 'Easton\u2019s 1965 systems frame \u2014 \u201cthe authoritative allocation of values\u201d \u2014 prices what the', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(440, 312, 'discipline measures; Easton\u2019s 1969 post-behavioural address prices what it is FOR', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(440, 366, 'the approaches are CUMULATIVE: each keeps the previous layer\u2019s tools and adds a question', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* B2 — the four-approach grid */
const pol1DFig2 = (o: { aria: string }): string => {
  const W = 880, H = 480
  const p: string[] = []
  p.push(pol1DTxt(440, 30, 'the four-approach grid: object, method, and the question each asks', 13.5, c1D.ink, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['NORMATIVE', 'values and ideals', 'conceptual argument', 'what SHOULD the state be?'],
    ['INSTITUTIONAL', 'constitutions and structures', 'description and comparison', 'how IS the machinery arranged?'],
    ['BEHAVIOURAL', 'measured individual acts', 'survey, statistics, sampling', 'what DO actors actually do?'],
    ['POST-BEHAVIOURAL', 'acts AND their stakes', 'everything, plus the purpose question', 'what is the work FOR?'],
  ]
  let ry = 70
  for (const [big, obj, method, question] of rows) {
    p.push(pol1DRrect(50, ry, 780, 74, 12, c1D.paper, c1D.green, 1.6))
    p.push(pol1DTxt(90, ry + 30, big, 12, c1D.ink, 'start', '700'))
    p.push(pol1DTxt(300, ry + 30, obj, 11, c1D.tealInk, 'start'))
    p.push(pol1DTxt(560, ry + 30, method, 11, c1D.tealInk, 'start'))
    p.push(pol1DTxt(110, ry + 56, question, 10.5, c1D.orange, 'start', '700'))
    ry += 86
  }
  p.push(pol1DTxt(440, 440, 'the grid\u2019s reading rule: an approach is defined by the QUESTION it licenses \u2014 and', 12.5, c1D.orange, 'middle', '700'))
  p.push(pol1DTxt(440, 462, 'each later approach inherits the earlier ones\u2019 tools rather than replacing them', 12, c1D.tealInk, 'middle'))
  return pol1DSvg(W, H, o.aria, p)
}

/* B3 — Easton's systems frame */
const pol1DFig3 = (o: { aria: string }): string => {
  const W = 860, H = 420
  const p: string[] = []
  p.push(pol1DTxt(430, 30, 'Easton\u2019s systems frame (1965): the political system as the allocation machine', 13.5, c1D.ink, 'middle', '700'))
  p.push(pol1DRrect(300, 90, 260, 90, 12, c1D.panel2, c1D.amber, 2))
  p.push(pol1DTxt(430, 128, 'THE POLITICAL SYSTEM', 12.5, c1D.ink, 'middle', '700'))
  p.push(pol1DTxt(430, 150, 'allocates values AUTHORITATIVELY', 11, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(160, 135, 295, 135, c1D.green, 2.4))
  p.push(pol1DTxt(215, 120, 'inputs', 11.5, c1D.green, 'middle', '700'))
  p.push(pol1DTxt(215, 152, 'demands + supports', 10.5, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(565, 135, 700, 135, c1D.orange, 2.4))
  p.push(pol1DTxt(640, 120, 'outputs', 11.5, c1D.orange, 'middle', '700'))
  p.push(pol1DTxt(640, 152, 'decisions, policies, rules', 10.5, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(700, 170, 700, 320, c1D.amber, 2))
  p.push(pol1DArrow(160, 320, 160, 170, c1D.amber, 2))
  p.push(pol1DLine(160, 320, 700, 320, c1D.faint, 1.6, '8 5'))
  p.push(pol1DTxt(430, 340, 'the feedback loop: outputs become tomorrow\u2019s environment,', 11.5, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(430, 360, 'and tomorrow\u2019s inputs judge today\u2019s allocation', 11.5, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(430, 400, 'the frame\u2019s exam value: any policy case can be placed on one of the four arrows', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* B4 — the shelf census */
const pol1DFig4 = (o: { aria: string }): string => {
  const W = 800, H = 400
  const p: string[] = []
  p.push(pol1DTxt(400, 30, 'the shelf census: 40 studies = 22 quantitative + 13 qualitative + 5 formal', 13.5, c1D.ink, 'middle', '700'))
  const base = 290, scale = 5.5
  p.push(pol1DLine(90, base, 710, base, c1D.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [140, 22, 'quantitative', c1D.orange],
    [370, 13, 'qualitative', c1D.teal],
    [580, 5, 'formal', c1D.green],
  ]
  for (const [x, v, name, col] of bars) {
    const h = v * scale
    p.push(pol1DBar(x, base - h, 130, h, col, c1D.amber, 1.8))
    p.push(pol1DTxt(x + 65, base - h - 10, String(v), 12.5, c1D.ink, 'middle', '700'))
    p.push(pol1DTxt(x + 65, base + 22, name, 11.5, c1D.tealInk, 'middle'))
  }
  p.push(pol1DTxt(400, 348, 'the quantitative share = 22/40 = 55% \u2014 the behavioural turn\u2019s long shadow on methods', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* S1 — the allocation case */
const pol1DSol1 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(pol1DTxt(400, 30, 'the allocation case: a metro fare hike on Easton\u2019s four arrows', 13.5, c1D.ink, 'middle', '700'))
  p.push(pol1DRrect(60, 70, 160, 100, 12, c1D.paper, c1D.green, 1.8))
  p.push(pol1DTxt(140, 100, 'INPUT', 11.5, c1D.green, 'middle', '700'))
  p.push(pol1DTxt(140, 124, 'commuters demand', 10, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(140, 140, 'no fare rise', 10, c1D.tealInk, 'middle'))
  p.push(pol1DRrect(320, 70, 160, 100, 12, c1D.panel2, c1D.amber, 1.8))
  p.push(pol1DTxt(400, 100, 'SYSTEM', 11.5, c1D.amber, 'middle', '700'))
  p.push(pol1DTxt(400, 124, 'the transit authority', 10, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(400, 140, 'weighs and allocates', 10, c1D.tealInk, 'middle'))
  p.push(pol1DRrect(580, 70, 160, 100, 12, c1D.paper, c1D.orange, 1.8))
  p.push(pol1DTxt(660, 100, 'OUTPUT', 11.5, c1D.orange, 'middle', '700'))
  p.push(pol1DTxt(660, 124, 'the revised fare', 10, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(660, 140, 'notified as a rule', 10, c1D.tealInk, 'middle'))
  p.push(pol1DArrow(225, 120, 315, 120, c1D.amber, 2))
  p.push(pol1DArrow(485, 120, 575, 120, c1D.amber, 2))
  p.push(pol1DArrow(660, 180, 660, 300, c1D.faint, 1.8, '7 5'))
  p.push(pol1DArrow(140, 300, 140, 180, c1D.faint, 1.8, '7 5'))
  p.push(pol1DLine(140, 300, 660, 300, c1D.faint, 1.6, '8 5'))
  p.push(pol1DTxt(400, 322, 'feedback: the rise feeds the next quarter\u2019s demands \u2014 the loop closes', 12, c1D.tealInk, 'middle'))
  p.push(pol1DTxt(400, 348, 'the exam\u2019s placement question: WHICH arrow does a protest, a budget, or a court order live on?', 11.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* S2 — the approach-identification drill */
const pol1DSol2 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1DTxt(400, 30, 'the approach-identification drill: four studies, four approaches', 13.5, c1D.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['\u201cJustice requires the veil of ignorance\u201d', 'NORMATIVE', 'conceptual argument from premises'],
    ['\u201cThe 1976 statute\u2019s section 3 vests the board\u201d', 'INSTITUTIONAL', 'structural reading of the text'],
    ['\u201c62% of surveyed voters split their tickets\u201d', 'BEHAVIOURAL', 'a measured sample statistic'],
    ['\u201cPolling\u2019s narrowness warps what politics asks\u201d', 'POST-BEHAVIOURAL', 'the purpose question posed at the method'],
  ]
  let ry = 70
  for (const [study, approach, why] of rows) {
    p.push(pol1DRrect(50, ry, 700, 64, 10, c1D.paper, c1D.sep, 1.6))
    p.push(pol1DTxt(80, ry + 26, study, 11, c1D.ink, 'start'))
    p.push(pol1DTxt(80, ry + 48, approach + ' \u2014 ' + why, 10.5, c1D.orange, 'start', '700'))
    ry += 74
  }
  p.push(pol1DTxt(400, 356, 'the drill\u2019s rule: the APPROACH is named by the question asked, not by the data used', 12.5, c1D.orange, 'middle', '700'))
  return pol1DSvg(W, H, o.aria, p)
}

/* D6 — the relevance-rigor seesaw, 1930-1975 (stylized units, our own census) */
const pol1DFig5 = (o: { aria: string }): string => {
  const W = 900, H = 330
  const p: string[] = []
  const x0 = 110, xPerYr = 16, yTop = 62, yPerUnit = 18, yZero = yTop + 6 * yPerUnit, yBot = yTop + 11 * yPerUnit
  const yr2x = (yr: number): number => x0 + (yr - 1930) * xPerYr
  const u2y = (u: number): number => yZero - u * yPerUnit
  p.push(pol1DTxt(450, 28, 'the relevance-rigor seesaw, 1930-1975', 13.5, c1D.ink, 'middle', '700'))
  // the deficit region below zero (shaded lightly)
  p.push(`<rect x="${r1D(x0)}" y="${r1D(yZero)}" width="${r1D(yr2x(1975) - x0)}" height="${r1D(yBot - yZero)}" fill="${c1D.panel}" opacity="0.55"/>`)
  // axes
  p.push(pol1DLine(x0, yTop - 14, x0, yBot, c1D.ink, 1.8))
  p.push(pol1DLine(x0, yZero, yr2x(1975) + 24, yZero, c1D.ink, 1.8))
  // ticks: +6 at top, zero, minus 5 at bottom (minus sign is U+2212)
  p.push(pol1DTxt(x0 - 10, yTop - 10, '+6', 10.5, c1D.tealInk, 'end'))
  p.push(pol1DTxt(x0 - 10, yZero + 4, '0', 10.5, c1D.tealInk, 'end'))
  p.push(pol1DTxt(x0 - 10, yBot + 4, '−5', 10.5, c1D.tealInk, 'end'))
  // year ticks
  for (const yr of [1930, 1936, 1956, 1969, 1975]) p.push(pol1DTxt(yr2x(yr), yBot + 18, String(yr), 10.5, c1D.tealInk, 'middle'))
  // the rigor line (technique's stock): +1, +2, +4, +6, +6 — flat-tops after 1969
  const rigor: Array<[number, number]> = [[1930, 1], [1936, 2], [1956, 4], [1969, 6], [1975, 6]]
  for (let i = 0; i < rigor.length - 1; i++) {
    p.push(pol1DLine(yr2x(rigor[i][0]), u2y(rigor[i][1]), yr2x(rigor[i + 1][0]), u2y(rigor[i + 1][1]), c1D.teal, 2.6))
  }
  for (const [yr, u] of rigor) p.push(pol1DDot(yr2x(yr), u2y(u), c1D.teal, 4.5))
  // the relevance line: +4, +3, 0, minus 4, +2 (the post-behavioural correction)
  const relevance: Array<[number, number]> = [[1930, 4], [1936, 3], [1956, 0], [1969, -4], [1975, 2]]
  for (let i = 0; i < relevance.length - 1; i++) {
    p.push(pol1DLine(yr2x(relevance[i][0]), u2y(relevance[i][1]), yr2x(relevance[i + 1][0]), u2y(relevance[i + 1][1]), c1D.red, 2.6, '7 4'))
  }
  for (const [yr, u] of relevance) p.push(pol1DDot(yr2x(yr), u2y(u), c1D.red, 4.5))
  // labels on the ends + the deficit read-out (U+2212 minus)
  p.push(pol1DTxt(yr2x(1930) + 6, u2y(4) - 10, 'relevance', 11, c1D.red, 'start', '700'))
  p.push(pol1DTxt(yr2x(1930) + 6, u2y(1) - 12, 'rigor', 11, c1D.tealInk, 'start', '700'))
  p.push(pol1DTxt(yr2x(1969) - 8, u2y(-4) + 14, '−4: the relevance deficit', 11, c1D.red, 'end', '700'))
  p.push(pol1DTxt(yr2x(1975) - 6, u2y(2) - 12, '+2: the correction', 11, c1D.red, 'end', '700'))
  // the 1969 marker
  p.push(pol1DLine(yr2x(1969), yTop - 14, yr2x(1969), yBot, c1D.orange, 2, '3 3'))
  p.push(pol1DTxt(yr2x(1975) - 8, yTop - 4, '1969: the Credo — relevance and action', 11, c1D.orange, 'end', '700'))
  // legend + footnote
  p.push(pol1DTxt(450, H - 14, 'stylized units, our own census — the deficit is Easton\u2019s complaint, drawn; rigor holds, relevance is re-armed', 11.5, c1D.tealInk, 'middle'))
  return pol1DSvg(W, H, o.aria, p)
}


const c1E = {
  ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706',
  orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5',
  sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5',
}
const f1E = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const r1E = (v: number): number => Math.round(v * 10) / 10

const pol1ETxt = (x: number, y: number, s: string, size = 12.5, color = c1E.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${r1E(x)}" y="${r1E(y)}" font-family="${f1E}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const pol1ELine = (x1: number, y1: number, x2: number, y2: number, color = c1E.ink, w = 2.4, dash = ''): string =>
  `<line x1="${r1E(x1)}" y1="${r1E(y1)}" x2="${r1E(x2)}" y2="${r1E(y2)}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`

const pol1ERrect = (x: number, y: number, w: number, h: number, rad: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1E(x)}" y="${r1E(y)}" width="${r1E(w)}" height="${r1E(h)}" rx="${rad}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1ERect = (x: number, y: number, w: number, h: number, fill: string, stroke: string, sw = 1.8): string =>
  `<rect x="${r1E(x)}" y="${r1E(y)}" width="${r1E(w)}" height="${r1E(h)}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`

const pol1EBar = pol1ERect

const pol1EDot = (x: number, y: number, color = c1E.ink, r = 4): string =>
  `<circle cx="${r1E(x)}" cy="${r1E(y)}" r="${r}" fill="${color}"/>`

const pol1ESvg = (w: number, h: number, label: string, body: string | string[]): string =>
  `<svg viewBox="0 0 ${w} ${h}" width="100%" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${Array.isArray(body) ? body.join('') : body}</svg>`

/* B1 — the research cycle */
const pol1EFig1 = (o: { aria: string }): string => {
  const W = 860, H = 380
  const p: string[] = []
  p.push(pol1ETxt(430, 30, 'the research cycle: five moves, one loop', 13.5, c1E.ink, 'middle', '700'))
  const stages: Array<[number, string, string]> = [
    [110, '1. QUESTION', 'from puzzle to answerable form'],
    [290, '2. FRAME', 'concepts defined, hypotheses stated'],
    [470, '3. DESIGN', 'cases, sample, instruments'],
    [650, '4. EVIDENCE', 'collection and analysis'],
    [430, '5. VERDICT', 'claim graded, limits named'],
  ]
  for (const [x, big, small] of stages.slice(0, 4)) {
    p.push(pol1ERrect(x - 75, 80, 150, 80, 12, c1E.panel, c1E.green, 1.8))
    p.push(pol1ETxt(x, 108, big, 11.5, c1E.ink, 'middle', '700'))
    p.push(pol1ETxt(x, 130, small.slice(0, 26), 9, c1E.tealInk, 'middle'))
    p.push(pol1ETxt(x, 146, small.slice(26, 52), 9, c1E.tealInk, 'middle'))
  }
  p.push(pol1ERrect(295, 220, 270, 70, 12, c1E.panel2, c1E.orange, 1.8))
  p.push(pol1ETxt(430, 250, '5. VERDICT', 11.5, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(430, 272, 'claim graded, limits named', 9.5, c1E.tealInk, 'middle'))
  p.push(pol1ELine(185, 160, 185, 200, c1E.faint, 1.6, '6 4'))
  p.push(pol1ELine(185, 200, 675, 200, c1E.faint, 1.6, '6 4'))
  p.push(pol1ELine(675, 200, 675, 160, c1E.faint, 1.6, '6 4'))
  p.push(pol1ELine(545, 200, 430, 218, c1E.amber, 1.8))
  p.push(pol1ETxt(430, 330, 'the loop\u2019s law: the verdict\u2019s grade is fixed by the WEAKEST of the five moves', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(430, 356, '\u2014 which is why design, not statistics, is where research wins or loses', 12, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B2 — the survey census worked */
const pol1EFig2 = (o: { aria: string }): string => {
  const W = 820, H = 420
  const p: string[] = []
  p.push(pol1ETxt(410, 30, 'the survey census: 800 population, 100 sampled, 85 usable', 13.5, c1E.ink, 'middle', '700'))
  const base = 280, scale = 0.26
  p.push(pol1ELine(90, base, 730, base, c1E.ink, 1.8))
  const bars: Array<[number, number, string, string]> = [
    [130, 800, 'population', c1E.panel, c1E.green],
    [360, 100, 'sample', c1E.teal],
    [560, 85, 'usable', c1E.orange],
  ]
  for (const [x, v, name, col, stroke] of bars) {
    const h = Math.max(v * scale, 8)
    p.push(pol1EBar(x, base - h, 120, h, col, stroke, 1.8))
    p.push(pol1ETxt(x + 60, base - h - 10, String(v), 12.5, c1E.ink, 'middle', '700'))
    p.push(pol1ETxt(x + 60, base + 22, name, 11.5, c1E.tealInk, 'middle'))
  }
  p.push(pol1ETxt(410, 340, 'sampling fraction = 100/800 = 12.5% \u00b7 response rate = 85/100 = 85%', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(410, 372, '100 − 85 = 15 non-respondents: the two numbers price DIFFERENT risks — coverage and silence', 12, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(410, 396, '\u2014 and the exam\u2019s honesty question asks which risk the claim forgot', 11.5, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B3 — reliability vs validity */
const pol1EFig3 = (o: { aria: string }): string => {
  const W = 820, H = 412
  const p: string[] = []
  p.push(pol1ETxt(410, 30, 'reliability against validity: the target diagram', 13.5, c1E.ink, 'middle', '700'))
  const targets: Array<[number, string, string, string]> = [
    [180, 'RELIABLE, VALID', 'tight cluster on the bull', c1E.green],
    [410, 'RELIABLE, INVALID', 'tight cluster off the bull \u2014 agreement 0.9, wrong construct', c1E.amber],
    [640, 'NEITHER', 'scattered \u2014 noise as data', c1E.red],
  ]
  for (const [cx, big, small, col] of targets) {
    p.push(`<circle cx="${r1E(cx)}" cy="150" r="52" fill="none" stroke="${c1E.sep}" stroke-width="2"/>`)
    p.push(`<circle cx="${r1E(cx)}" cy="150" r="30" fill="none" stroke="${c1E.teal}" stroke-width="2"/>`)
    p.push(`<circle cx="${r1E(cx)}" cy="150" r="9" fill="${c1E.orange}"/>`)
    p.push(pol1ETxt(cx, 228, big, 11.5, col, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 26) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 3).forEach((l, k) => p.push(pol1ETxt(cx, 250 + k * 15, l, 9.5, c1E.tealInk, 'middle')))
  }
  p.push(pol1ETxt(410, 330, 'the exam\u2019s one-line law: reliability is CONSISTENCY; validity is TRUTH \u2014 and consistency', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(410, 354, 'toward the wrong target is precisely how bad measures look good', 12, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(410, 384, 'seat A\u2019s third face is the standing example: a consistent measure of reported', 11.5, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(410, 402, 'satisfaction may be reliably measuring the shaped want, not the real one', 11.5, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B4 — the methods portfolio */
const pol1EFig4 = (o: { aria: string }): string => {
  const W = 860, H = 450
  const p: string[] = []
  p.push(pol1ETxt(430, 30, 'the methods portfolio: four instruments, four questions they answer', 13.5, c1E.ink, 'middle', '700'))
  const rows: Array<[string, string, string]> = [
    ['SURVEY', 'what do many people say and do?', 'coverage; costs depth'],
    ['CASE STUDY', 'how does it work in THIS instance?', 'depth; costs breadth'],
    ['COMPARATIVE', 'what varies ACROSS cases?', 'pattern-finding; costs control'],
    ['FORMAL MODEL', 'what follows from the premises?', 'clarity; costs realism'],
  ]
  let ry = 70
  for (const [big, q, trade] of rows) {
    p.push(pol1ERrect(50, ry, 760, 70, 12, c1E.paper, c1E.green, 1.6))
    p.push(pol1ETxt(95, ry + 28, big, 12, c1E.ink, 'start', '700'))
    p.push(pol1ETxt(260, ry + 28, q, 11, c1E.tealInk, 'start'))
    p.push(pol1ETxt(620, ry + 28, trade, 10.5, c1E.orange, 'start', '700'))
    ry += 82
  }
  p.push(pol1ETxt(430, 420, 'the portfolio\u2019s law: no instrument answers every question \u2014 the design names which', 12.5, c1E.orange, 'middle', '700'))
  return pol1ESvg(W, H, o.aria, p)
}

/* B5 — the archer diagram: four targets for reliability and validity */
const pol1EFig5 = (o: { aria: string }): string => {
  const W = 900, H = 320
  const p: string[] = []
  p.push(pol1ETxt(450, 26, 'the archer\u2019s four targets: reliability \u00d7 validity', 13.5, c1E.ink, 'middle', '700'))
  const cy = 130
  const cells: Array<[number, string, string, string, Array<[number, number]>]> = [
    [125, 'RELIABLE + VALID', 'the instrument works \u2014 agreement AND aim', c1E.green, [[0, -5], [5, -2], [-5, -1], [2, 4], [-3, 5], [6, 1]]],
    [345, 'RELIABLE, INVALID', 'agreement 0.9, wrong construct \u2014 the pinned case', c1E.amber, [[30, -20], [35, -24], [26, -16], [33, -14], [28, -27], [37, -18]]],
    [565, 'UNRELIABLE, VALID', 'aim true, hands shaking', c1E.ink, [[-22, -14], [18, -20], [-8, 12], [12, 7], [-26, 8], [24, 15], [-14, -27], [7, -31]]],
    [785, 'UNRELIABLE + INVALID', 'the worst cell \u2014 noise plus bias', c1E.red, [[-26, 20], [-40, 11], [-14, 34], [-34, 30], [-15, 7], [-42, 27], [-23, 38], [-8, 13]]],
  ]
  for (const [cx, big, small, col, dots] of cells) {
    p.push(`<circle cx="${r1E(cx)}" cy="${cy}" r="55" fill="none" stroke="${c1E.sep}" stroke-width="2"/>`)
    p.push(`<circle cx="${r1E(cx)}" cy="${cy}" r="32" fill="none" stroke="${c1E.teal}" stroke-width="2"/>`)
    p.push(`<circle cx="${r1E(cx)}" cy="${cy}" r="9" fill="${c1E.orange}"/>`)
    for (const [dx, dy] of dots) p.push(pol1EDot(cx + dx, cy + dy, col, 4.5))
    p.push(pol1ETxt(cx, 208, big, 11, col, 'middle', '700'))
    const words = small.split(' ')
    const lines = ['']
    for (const w of words) {
      if ((lines[lines.length - 1] + ' ' + w).trim().length > 24) lines.push(w)
      else lines[lines.length - 1] = (lines[lines.length - 1] + ' ' + w).trim()
    }
    lines.slice(0, 3).forEach((l, k) => p.push(pol1ETxt(cx, 228 + k * 14, l, 9.5, c1E.tealInk, 'middle')))
  }
  p.push(pol1ETxt(450, 284, 'the four cells: agreement and aim are independent audits \u2014 BOTH must be green', 12, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(450, 306, 'the pinned instance sits in the second target: re-test agreement 0.9, wrong construct \u2014 consistent, still aimed wrong', 11, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* S1 — the survey census arithmetic */
const pol1ESol1 = (o: { aria: string }): string => {
  const W = 780, H = 340
  const p: string[] = []
  p.push(pol1ETxt(390, 30, 'the survey census, priced: two fractions, two risks', 13.5, c1E.ink, 'middle', '700'))
  p.push(pol1ERrect(70, 70, 300, 170, 12, c1E.panel, c1E.green, 1.8))
  p.push(pol1ETxt(220, 100, 'COVERAGE', 12, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(220, 128, 'fraction = 100/800 = 12.5%', 11.5, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(220, 150, 'the risk: sampling bias \u2014', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(220, 168, 'WHO was left out of the 100?', 10.5, c1E.orange, 'middle'))
  p.push(pol1ERrect(410, 70, 300, 170, 12, c1E.panel2, c1E.amber, 1.8))
  p.push(pol1ETxt(560, 100, 'NON-RESPONSE', 12, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(560, 128, 'response rate = 85/100 = 85%', 11.5, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(560, 150, 'the risk: response bias \u2014', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(560, 168, 'WHO among the 100 stayed silent?', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(390, 290, 'the two biases compose: the claim\u2019s grade is the WORSE of the two \u2014', 12.5, c1E.orange, 'middle', '700'))
  p.push(pol1ETxt(390, 314, 'and only the design memo can name which one bit', 12, c1E.tealInk, 'middle'))
  return pol1ESvg(W, H, o.aria, p)
}

/* S3 — the 1936 catastrophe, composed: frame bias + non-response bias */
const pol1ESol3 = (o: { aria: string }): string => {
  const W = 800, H = 380
  const p: string[] = []
  p.push(pol1ETxt(400, 30, 'the 1936 catastrophe, composed: two biases, one landslide forecast', 13.5, c1E.ink, 'middle', '700'))
  p.push(pol1ERrect(70, 62, 320, 130, 12, c1E.panel, c1E.red, 1.8))
  p.push(pol1ETxt(230, 92, 'FRAME BIAS', 12, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(230, 118, 'the list: automobiles + telephones', 11, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(230, 140, 'depression-era owners skewed rich', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(230, 162, 'the reachable population was wrong', 10.5, c1E.orange, 'middle'))
  p.push(pol1ERrect(410, 62, 320, 130, 12, c1E.panel2, c1E.amber, 1.8))
  p.push(pol1ETxt(570, 92, 'NON-RESPONSE BIAS', 12, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(570, 118, '~10 million sent, ~2.4 million back', 11, c1E.tealInk, 'middle'))
  p.push(pol1ETxt(570, 140, 'the answering minority selected itself', 10.5, c1E.orange, 'middle'))
  p.push(pol1ETxt(570, 162, 'the silent differed from the speakers', 10.5, c1E.orange, 'middle'))
  p.push(pol1ELine(230, 196, 360, 240, c1E.red, 2.2))
  p.push(pol1ELine(570, 196, 440, 240, c1E.amber, 2.2))
  p.push(pol1ERrect(300, 246, 200, 56, 10, c1E.paper, c1E.red, 1.8))
  p.push(pol1ETxt(400, 270, 'composed: a Landon landslide', 11.5, c1E.red, 'middle', '700'))
  p.push(pol1ETxt(400, 290, 'predicted by almost 20 points', 11.5, c1E.red, 'middle', '700'))
  p.push(pol1ERrect(540, 246, 200, 56, 10, c1E.panel, c1E.green, 1.8))
  p.push(pol1ETxt(640, 270, 'the actual: Roosevelt 46 of 48', 11.5, c1E.tealInk, 'middle', '700'))
  p.push(pol1ETxt(640, 290, 'states; 523 of 531 electoral votes', 11.5, c1E.tealInk, 'middle', '700'))
  p.push(pol1ETxt(400, 340, 'size multiplies bias rather than dividing it \u2014 audit the frame, then audit the silence', 12, c1E.orange, 'middle', '700'))
  return pol1ESvg(W, H, o.aria, p)
}

/* S2 — the reliability/validity grid */
const pol1ESol2 = (o: { aria: string }): string => {
  const W = 800, H = 360
  const p: string[] = []
  p.push(pol1ETxt(400, 30, 'the measure audit: three instruments against the two keys', 13.5, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(180, 64, 'reliable?', 11, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(360, 64, 'valid?', 11, c1E.ink, 'middle', '700'))
  p.push(pol1ETxt(560, 64, 'verdict', 11, c1E.ink, 'middle', '700'))
  const rows: Array<[string, string, string, string]> = [
    ['re-test agreement 0.9, measures the intended construct', 'yes', 'yes', 'the good measure'],
    ['re-test agreement 0.9, measures the shaped want', 'yes', 'no', 'seat A\u2019s third-face trap'],
    ['interviewer\u2019s free-form notes, re-read differently', 'no', '?', 'no audit trail \u2014 unusable'],
  ]
  let ry = 90
  for (const [name, a, b, verdict] of rows) {
    p.push(pol1ERrect(50, ry, 700, 62, 10, c1E.paper, c1E.sep, 1.6))
    p.push(pol1ETxt(75, ry + 26, name, 10.5, c1E.ink, 'start'))
    p.push(pol1ETxt(180, ry + 48, a, 11.5, a === 'yes' ? c1E.green : c1E.red, 'middle', '700'))
    p.push(pol1ETxt(360, ry + 48, b, 11.5, b === 'yes' ? c1E.green : c1E.red, 'middle', '700'))
    p.push(pol1ETxt(560, ry + 40, verdict, 10.5, c1E.orange, 'middle', '700'))
    ry += 70
  }
  p.push(pol1ETxt(400, 330, 'the audit\u2019s law: the two keys are independent, and BOTH must be green', 12.5, c1E.orange, 'middle', '700'))
  return pol1ESvg(W, H, o.aria, p)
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

export const lessonPol1C: Lesson = {
  id: 'pol-state-and-sovereignty',
  number: '1.3',
  title: 'The State and Sovereignty',
  concepts: [
    'the state\u2019s four qualifications',
    'Montevideo Convention 1933',
    'sovereignty: internal and external',
    'state versus nation versus country',
    'the nation-state as exception',
    'de jure recognition',
    'the Constituent Assembly\u2019s census',
    'failed-state and exile cases',
  ],
  objectives: [
    'State the Montevideo Convention\u2019s four qualifications of statehood with the treaty\u2019s dates',
    'Distinguish sovereignty\u2019s internal face (supremacy) from its external face (independence)',
    'Disambiguate state, nation, country and government, and name the three mismatch families',
    'Apply the Article 1 checklist to contested entities and locate each failure cell',
    'Read the Indian Constituent Assembly\u2019s verified census as the state-making witness',
  ],
  prerequisites: ['pol-authority-and-legitimacy'],
  sources: ['montevideo-1933', 'constituent-assembly-census', 'heywood-politics'],
  blocks: [
    { kind: 'heading', text: 'The word the whole discipline orbits' },
    {
      kind: 'para',
      text: 'Seats A and B built the two poles of political life: power as relation, authority as right. The STATE is the institution where the two are fused at scale \u2014 the entity that claims the right to rule a territory and a population, and usually commands the means to make the claim effective. It is the discipline\u2019s central noun, and the exam papers test it twice over: once as a DEFINITION (what makes an entity a state in law) and once as a PRACTICE (what sovereignty means when it is exercised, shared, supervised or lost). This lesson walks both.',
    },
    {
      kind: 'para',
      text: 'The legal definition is the century\u2019s settled convention. The Montevideo Convention on Rights and Duties of States \u2014 signed at Montevideo, Uruguay on 26 December 1933 at the Seventh International Conference of American States, and in force from 26 December 1934 \u2014 states in its Article 1 the four qualifications every exam answer quotes: a permanent population; a defined territory; a government; and a capacity to enter into relations with the other states.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The state (the Montevideo definition)',
      text: 'The state as a person of international law should possess the following qualifications: (a) a permanent population; (b) a defined territory; (c) a government; and (d) capacity to enter into relations with the other states (Montevideo Convention, Article 1, 1933; in force 1934). Thus, $\\text{statehood} \\equiv \\text{population} + \\text{territory} + \\text{government} + \\text{capacity}$. The four are a CHECKLIST, not a size test \u2014 the form has no minimum population or area.',
    },
    {
      kind: 'figure',
      caption: 'Article 1\u2019s four qualifications in one frame, with the scale bars beneath: a microstate of ~10,000 people beside India\u2019s 1,408 million (the FY25 vintage), Vatican City\u2019s 0.44 km\u00b2 beside Russia\u2019s 17.1 million km\u00b2. The form sets no minimum size.',
      svg: pol1CFig1({ aria: 'Four qualification panels: permanent population, defined territory, government and capacity for relations, with scale bars for populations and territories; footnote: the state is a legal form, not a size class.' }),
    },
    {
      kind: 'para',
      text: 'The checklist\u2019s FOURTH qualification carries the chapter\u2019s whole politics: capacity to enter into relations presumes someone willing to have them \u2014 RECOGNITION, seat B\u2019s de jure ledger drawn into international law. The first three qualifications are facts about a territory and its people; the fourth is a fact about OTHERS\u2019 acceptance. That is why the exam\u2019s hard cases live in the fourth cell: an entity can hold population, territory and government and still be a state-in-waiting, because the recognition is contested.',
    },
    { kind: 'heading', text: 'Sovereignty: the two faces' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Sovereignty',
      text: 'Sovereignty is said to be the state\u2019s SUPREME authority within its territory (the internal face) and its INDEPENDENCE of any external master (the external face). Thus, $\\text{sovereignty} \\equiv \\text{internal supremacy} + \\text{external independence}$. The two faces travel together in the settled case and divorce in the hard ones.',
    },
    {
      kind: 'para',
      text: 'The internal face answers to seat A\u2019s vocabulary: within the territory, the state\u2019s commands bind every person and group \u2014 no rival is above it. Its challengers are rebellion (the second face\u2019s politics aimed at the state itself), secession (the territorial claim to exit), and capture (the institutions serving a faction). The external face answers to seat B\u2019s: abroad, the state answers to no higher authority \u2014 its independence. Its challengers are conquest, puppetry (the internal forms intact, the external will elsewhere), and supervision (treaties with conditions attached). Figure 2 draws the pair with their named challengers.',
    },
    {
      kind: 'figure',
      caption: 'Sovereignty\u2019s two faces: internal supremacy (no rival above the state inside) and external independence (no master above it outside) \u2014 with the challengers each face actually faces. The divorce cases \u2014 the puppet state, the fragmented sanctuary \u2014 are the exam\u2019s hard cells.',
      svg: pol1CFig2({ aria: 'Two panels: internal sovereignty supreme within the territory, external sovereignty independent outside, each with its challengers listed; footnote: the two faces divorce in the hard cases.' }),
    },
    { kind: 'heading', text: 'State, nation, country, government' },
    {
      kind: 'para',
      text: 'Four words crowd the same map point, and the papers test their borders as hard as any treaty\u2019s. The STATE is the legal-political form: the Montevideo quartet held together. The NATION is a community of BELONGING \u2014 a people imagining itself common; a psychological and cultural fact, not a legal one, and it may possess no state at all. The COUNTRY is the geographical unit \u2014 the map\u2019s shading, which can host many states or none. The GOVERNMENT is the operating crew \u2014 the institutions and persons exercising the state\u2019s power now; crews change, the ship persists. Figure 3 sets the four cards side by side.',
    },
    {
      kind: 'figure',
      caption: 'The four cards: state (the legal form), nation (the imagined community), country (the geography), government (the operating crew). The nation-state \u2014 perfect overlap of the first two \u2014 is the rare exception the map must explain, not the rule.',
      svg: pol1CFig3({ aria: 'Four definition cards: the state, the nation, the country and the government, each with its nature and its edge case; footnote: crews change, ships persist.' }),
    },
    {
      kind: 'para',
      text: 'The mismatch families between state and nation organise an entire chapter of world politics, and the exam answers name them precisely. ONE STATE, MANY NATIONS: the multinational state \u2014 the common case across the world map. ONE NATION, MANY STATES: the divided nation \u2014 the irredentist\u2019s claim that the map has split a people. A NATION, NO STATE: the stateless nation \u2014 the secessionist\u2019s claim to a seat on the Montevideo checklist. The NATION-STATE \u2014 the perfect overlap \u2014 is the exception the political world aspires to and rarely achieves; chapter 2\u2019s nationalism register prices the aspirations.',
    },
    { kind: 'heading', text: 'The Indian state-making witness' },
    {
      kind: 'para',
      text: 'The Indian Constituent Assembly is this book\u2019s standing witness for how a state\u2019s legal form is deliberately BUILT, and its verified census is exam-live. The Assembly first sat on 9 December 1946 with 389 seats; from August 1947 it carried 299 seats after partition\u2019s reconfiguration; over 2 years, 11 months and 18 days it sat for 167 days; it adopted the Constitution on 26 November 1949 and the text took effect on 26 January 1950. The people: Sachchidananda Sinha as temporary president, Dr. Rajendra Prasad as permanent president, B.N. Rau as constitutional advisor, Dr. B.R. Ambedkar as chairman of the drafting committee. The original text carried 395 articles in 22 parts with 8 schedules.',
    },
    {
      kind: 'figure',
      caption: 'The Assembly\u2019s timeline and verified census: first sitting 9 December 1946; 389 seats becoming 299; adoption 26 November 1949; effect 26 January 1950; 2 years 11 months 18 days and 167 sitting days; the four named officers; the original 395 articles, 22 parts, 8 schedules.',
      svg: pol1CFig4({ aria: 'A timeline from 9 December 1946 to 26 January 1950 with the Assembly census: 2 years 11 months 18 days, 167 sitting days, 395 articles, 22 parts, 8 schedules, and the four named officers.' }),
    },
    {
      kind: 'para',
      text: 'Read the Assembly THROUGH this lesson\u2019s concepts and it becomes the sovereignty story made concrete. The Montevideo quartet: the population and territory were inherited and reconfigured (partition); the GOVERNMENT was built article by article; the CAPACITY was exercised in the Assembly\u2019s own relations and the dominion\u2019s settlement. Seat B\u2019s ledgers: the de jure claim was drafted from scratch while the de facto administration ran. The Assembly is also the exam\u2019s standing exhibit that sovereignty\u2019s legal form is CRAFTED \u2014 negotiated, scheduled, adopted, dated \u2014 not found in nature.',
    },
    { kind: 'heading', text: 'The hard cases: the checklist under stress' },
    {
      kind: 'para',
      text: 'The Montevideo quartet earns its exam keep on the entities that fail parts of it. The FAILED-STATE territory: population and territory present, the government absent \u2014 the third qualification\u2019s collapse, and the reason failed states remain STATES in law (their de jure seat survives their de facto collapse). The EXILE government (seat B\u2019s case): government and capacity present, the territory gone, the population\u2019s claim contested. The DEFACTO authority: population, territory, government \u2014 and capacity disputed because recognition is withheld. Figure S1 runs three entities through the checklist, and the exam answer states WHICH cell fails before arguing the politics.',
    },
    {
      kind: 'example',
      title: 'Three entities against Article 1',
      statement: 'Run the settled state, the failed-state territory and the exile government through the four qualifications, marking each cell.',
      steps: [
        'The settled state: four cells held \u2014 the textbook case.',
        'The failed-state territory: population \u2713, territory \u2713, government \u2715, capacity contested \u2014 the state\u2019s de jure seat survives its de facto collapse.',
        'The exile government: government \u2713 and capacity \u2713 held in the claim; the territory \u2715; the population ? \u2014 its people are the diaspora\u2019s assertion.',
        'The lesson: the checklist\u2019s cells FAIL separately, and the politics lives exactly in the failed cell.',
      ],
    },
    { kind: 'heading', text: 'Sovereignty in practice: the supervision ladder' },
    {
      kind: 'para',
      text: 'The textbook\u2019s sovereignty is absolute; the practice is a LADDER. Full sovereignty: the textbook case, no conditions. Treaty-bound sovereignty: voluntary commitments \u2014 trade rules, alliance obligations, human-rights covenants \u2014 that constrain without supervising. Supervised sovereignty: conditions with enforcement \u2014 structural-adjustment conditionality, sanctions regimes, international supervision of specific domains. Each rung is VOLUNTARY in form; the exam\u2019s honesty question asks who can afford to refuse \u2014 the answer converts a legal ladder into a power analysis and closes the circle with seat A.',
    },
    {
      kind: 'derivation',
      title: 'Why the failed state remains a state in law',
      statement: 'Claim: a state whose government collapses retains its de jure statehood.',
      steps: [
        { label: 'The de jure seat', explanation: 'Statehood\u2019s legal seat \u2014 the recognised capacity and the treaty standing \u2014 does not evaporate when the government\u2019s effectiveness collapses.' },
        { label: 'The continuity principle', explanation: 'International practice treats the state as CONTINUING through governmental failure: its treaties persist, its territory\u2019s legal identity persists, its obligations persist.' },
        { label: 'The practical consequence', explanation: 'The seat is held until a successor arrangement takes it \u2014 which is why interventions \u201crestore\u201d rather than \u201ccreate\u201d the state, and why the exile\u2019s claim remains arguable.' },
      ],
      result: 'Hence the failed state remains a state in law: the de jure ledger survives the de facto collapse. For example, the exam answer distinguishes the LEGAL continuity from the PRACTICAL ruin in one sentence each.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the statehood register',
      text: 'UGC NET Political Science unit 1 asks the Montevideo quartet with dates; UPSC GS-II asks sovereignty\u2019s internal and external challenges as governance frames; CUET-UG asks the state-nation-country disambiguation as one-liners. The recurring traps: quoting only three qualifications (the capacity clause is the political one), conflating nation with state, and treating sovereignty as indivisible in practice when the supervision ladder prices its gradations.',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the state is the Montevideo quartet \u2014 population, territory, government, capacity \u2014 signed 26 December 1933, in force 1934. (ii) The fourth qualification imports recognition: seat B\u2019s de jure ledger in international law. (iii) Sovereignty has two faces \u2014 internal supremacy, external independence \u2014 and they divorce in the hard cases. (iv) State \u2260 nation \u2260 country \u2260 government; the nation-state\u2019s perfect overlap is the exception. (v) The mismatch families organise nationalist politics. (vi) The Constituent Assembly\u2019s verified census is the state-making witness. (vii) The checklist fails by cells, and the failed state\u2019s de jure seat survives. (viii) Sovereignty in practice is a ladder of voluntary-but-priced commitments. The next lesson turns from the state to those who study it \u2014 the approaches\u2019 census.',
    },
    {
      kind: 'example',
      title: 'The supervision ladder, priced honestly',
      statement: 'Rank three commitments \u2014 a trade treaty, a structural-adjustment program, a military basing agreement \u2014 on the supervision ladder, and state for each who could afford to refuse.',
      steps: [
        'The trade treaty: treaty-bound \u2014 reciprocal, rule-governed, refusable at economic cost.',
        'The structural-adjustment program: supervised \u2014 conditions with enforcement; refusable only by states with alternatives.',
        'The basing agreement: between the rungs \u2014 sovereign in form, priced in the patron\u2019s protection.',
        'The honest answer names the rung AND the refuser\u2019s alternatives \u2014 the ladder is a power analysis, not a legal taxonomy alone.',
      ],
    },
    { kind: 'heading', text: 'The four qualifications, room by room' },
    {
      kind: 'para',
      text: 'The quartet deserves the room-by-room reading the exam\u2019s definition questions actually demand. (a) The PERMANENT population: a people settled enough to be governed \u2014 permanence, not size, is the test. The scale span is the discipline\u2019s widest: a microstate of about 10,000 people qualifies beside India\u2019s 1,408 million (the FY25 official vintage), a factor of more than 140,000, and the checklist prices them identically. (b) The DEFINED territory: a border the map can carry \u2014 settled in treaty or disputed in politics, the definition survives the dispute; Vatican City\u2019s 0.44 km\u00b2 sits beside Russia\u2019s roughly 17.1 million km\u00b2, a ratio of about 3.9 crore to one. The form has no minimum area, which is why the microstate register exists at all.',
    },
    {
      kind: 'para',
      text: '(c) The GOVERNMENT: an authority that actually issues and executes commands \u2014 the qualification the failed-state case collapses, and the one whose collapse does NOT end the state\u2019s legal life (the continuity derivation above). (d) The CAPACITY to enter into relations with the other states: the political qualification. It is a capacity, not a behaviour \u2014 an entity need not win recognition from everyone, only be able to conduct relations \u2014 but it presumes an international system willing to have relations, which is where the politics enters the definition. The first three qualifications are facts on the ground; the fourth is a fact in other capitals. The exam\u2019s trap options list three qualifications and swap the fourth for a flag, an anthem or a currency \u2014 the checklist knows none of those.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'The convention\u2019s own dates \u2014 and its dissenting signature',
      text: 'The Montevideo Convention on Rights and Duties of States was signed 26 December 1933 at the Seventh International Conference of American States, Montevideo, and entered into force 26 December 1934. The United States SIGNED but never ratified \u2014 the reservation policy kept Washington from committing to the convention\u2019s non-intervention clauses even while its Article 1 definition became the world\u2019s working standard. The exam\u2019s dates item wants both years and the ratification footnote.',
    },
    { kind: 'heading', text: 'The membership ladder: 1945 to today' },
    {
      kind: 'para',
      text: 'The register the quartet feeds is the United Nations\u2019 membership roll. The organisation opened in 1945 with 51 founding members; today\u2019s register holds 193. The ladder\u2019s most recent rung is also its cleanest teaching case: South Sudan was admitted 14 July 2011 as the 193rd member \u2014 state-creation live on the floor of the General Assembly. The new state walked in holding the checklist\u2019s four cells: a population voting in the referendum, a territory the border had just defined, a government seated in Juba, and the capacity the admission vote itself demonstrated. Membership did not CREATE the state; it registered a statehood the quartet and the recognition politics had already assembled.',
    },
    {
      kind: 'para',
      text: 'The ladder rewards one more reading: membership is NOT the definition of statehood. The Montevideo quartet defines; the register counts. Some entities the quartet would qualify sit outside the register (the contested cases of the hard-cells section), and the register\u2019s own history \u2014 51 to 193 across the decades of decolonisation \u2014 maps the political wave that turned the checklist\u2019s form into the world\u2019s default. The exam\u2019s standard item pairs the two numbers: how many founding members, how many today \u2014 and asks what happened between (the answer is decolonisation, and the figures make the point arithmetically: the register nearly quadrupled).',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Statehood in law against membership in the register',
      text: 'Statehood is a LEGAL status earned against the Montevideo quartet; UN membership is a REGISTER entry granted by the General Assembly\u2019s vote on the Security Council\u2019s recommendation. The two usually travel together and sometimes part: the register is a club with a door policy, statehood is a form with four cells. Thus, membership evidences statehood but does not exhaust it \u2014 the exam answer keeps the two claims in separate sentences.',
    },
    { kind: 'heading', text: 'Sovereignty\u2019s legal and political readings' },
    {
      kind: 'para',
      text: 'The two faces of sovereignty (supremacy inside, independence outside) each carry a further split the exam\u2019s essay items are built on: the LEGAL and the POLITICAL reading. Legal sovereignty is where the LAW itself locates the supreme authority. The classic statement is John Austin\u2019s command theory (The Province of Jurisprudence Determined, 1832): the sovereign is the determinate superior who receives habitual obedience from the bulk of a given society and who is NOT in the habit of obedience to anyone else \u2014 a positive, identifiable seat of legal supremacy.',
    },
    {
      kind: 'para',
      text: 'The POLITICAL reading asks where the effective weight actually lies \u2014 which office, electorate, party or movement can in practice move the state\u2019s decisions. The two readings can point at the same seat and still disagree in hard cases: a constitution may seat legal sovereignty in parliament while political sovereignty has migrated to the electorate\u2019s referendum veto or the party machine. The pluralist reply sharpens the split: Laski and the pluralists (following Maitland\u2019s early formulation) argued law is one association\u2019s command among many \u2014 churches, unions, clubs also command allegiance, and the state does not monopolise it. Austin\u2019s determinate superior versus the pluralists\u2019 distributed allegiance is the exam\u2019s standing essay pair; the answer names Austin\u2019s two conditions (habitual obedience, not obeying in turn), then the pluralist objection, then the modern federal settlement.',
    },
    {
      kind: 'para',
      text: 'The federal settlement is where the readings meet the constitution. A unitary constitution centres sovereignty \u2014 one legal seat, the centre\u2019s law supreme everywhere. A federal constitution distributes governmental power BY LAW between centre and units \u2014 and the exam\u2019s careful phrasing matters here: federation distributes the GOVERNMENT\u2019S exercise of power while the sovereignty question (where the final authority sits, who may amend the amending power) remains the constitution\u2019s own deepest choice. India\u2019s Article 1 names the country a Union of States \u2014 the federation\u2019s reading of one sovereignty: the Union is not the mere aggregate of its units, and the units are not sovereign against it. The exam\u2019s one-liner: federalism is a DISTRIBUTION of power by law; sovereignty is the QUESTION the distribution presupposes.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Austin versus the pluralists, in one frame',
      text: 'Austin (1832): sovereignty is ONE, indivisible, seated \u2014 the determinate superior receiving habitual obedience and owing none back. The pluralists (Laski\u2019s generation): allegiance is PLURAL \u2014 the state is one association among several, and the law\u2019s supremacy is a claim to be weighed, not a fact to be stated. The modern answer keeps both: the legal seat is real and identifiable, and its exercise is bargained across the associations the pluralists named.',
    },
    { kind: 'heading', text: 'Secession and recognition: the Kosovo ledger' },
    {
      kind: 'para',
      text: 'Secession stresses every quartet cell at once \u2014 it is the hard-cells section\u2019s live wire, and the discipline\u2019s most quotable contemporary ledger is Kosovo. The province declared independence from Serbia on 17 February 2008. The recognition register split exactly as the theory predicts: the United States, the United Kingdom, France and Germany recognised within days; Russia and China declined; and within the European Union itself \u2014 the club Kosovo seeks \u2014 FIVE members never recognised: Spain, Slovakia, Romania, Greece and Cyprus, each guarding its own territorial question (the separatist analogy each government refuses to fund). One entity, one declaration, one continent \u2014 and four different registers running.',
    },
    {
      kind: 'para',
      text: 'The ledger\u2019s lesson is the checklist\u2019s fourth cell in motion: recognition is a POLITICAL act, not an arithmetic stamp. Kosovo holds population, territory and (contested) government \u2014 what it holds only partly is the capacity, because capacity is exercised through other states\u2019 willingness, and five EU members plus several others keep their door shut. The exam\u2019s essay form: state the quartet\u2019s reading of the entity (which cells held, which contested), then read the recognition register as the political act it is \u2014 never as a verdict the checklist forces. The statehood claim stands or falls on the register OTHER states keep; the checklist tells you what is being claimed, the register tells you what has been granted.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the recognition register\u2019s five names',
      text: 'The five EU non-recognisers of Kosovo \u2014 Spain, Slovakia, Romania, Greece, Cyprus \u2014 are the register\u2019s quotable set: the exam item names the declaration (17 February 2008) and asks for the split, or names one non-recogniser and asks what the register shows. The pattern behind the five: each manages a territorial question of its own, and recognition is never cost-free for the recogniser. The general law of the register: recognition politics follows the recogniser\u2019s interests as much as the entity\u2019s qualifications.',
    },
    { kind: 'heading', text: 'The state-making witness, deepened' },
    {
      kind: 'para',
      text: 'The Constituent Assembly carries this lesson\u2019s Indian register, and its census rewards the close reading the exam gives it. The Assembly first sat 9 December 1946, with Dr. Sachchidananda Sinha as temporary president; Dr. Rajendra Prasad was elected permanent president; B.N. Rau served as constitutional advisor; Dr. B.R. Ambedkar chaired the drafting committee. The membership ledger moved with the country\u2019s: 389 seats in December 1946 (the provinces\u2019 allotment under the Cabinet Mission plan), 299 after August 1947 \u2014 the partition lapsed the seats of the provinces allotted away, a drop of \u221290 that Figure 5 draws as the ledger\u2019s one real step. The Assembly sat 167 days over 2 years, 11 months and 18 days; it adopted the Constitution 26 November 1949; the Constitution came into force 26 January 1950 \u2014 the date the Republic, and the state the chapter has been defining, took its legal seat.',
    },
    {
      kind: 'figure',
      caption: 'The Assembly\u2019s seat ledger as a waterfall: 389 seats in December 1946, the partition\u2019s lapse of \u221290 in August 1947, 299 seats in January 1950. The drop is the one real step \u2014 the provinces allotted away took their seats with them, and the state-making census moved with the map.',
      svg: pol1CFig5({ aria: 'A waterfall ledger: a tall bar labelled Dec 1946 with 389 seats, a red drop step labelled Aug 1947 with minus 90 seats for the partition lapse, and a shorter bar labelled Jan 1950 with 299 seats; footnote: the drop is real, not a rounding step.' }),
    },
    {
      kind: 'para',
      text: 'The witness\u2019s output census closes the file: the original text carried 395 articles in 22 parts with 8 schedules \u2014 the numbers every polity exam quotes, and the numbers that make the Assembly\u2019s 167 sitting days the discipline\u2019s most productive state-making sitting on record. Read the census the way this lesson reads the state: the population and territory were the country\u2019s; the GOVERNMENT the Assembly drafted; the CAPACITY it drafted for \u2014 the quartet\u2019s four cells, made in committee. The exam\u2019s dating chain (9 December 1946 first sitting; 29 August 1947 the drafting committee\u2019s report assigned; 26 November 1949 adopted; 26 January 1950 in force) is the answer\u2019s spine \u2014 the Assembly\u2019s length of stay (2 years, 11 months, 18 days) is the item that converts the chain into arithmetic.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Permanent population', def: 'Montevideo\u2019s first qualification: a people settled on the territory \u2014 the test is permanence, not size; a microstate of about 10,000 qualifies beside a state of 1,408 million.' },
        { term: 'Capacity to enter into relations', def: 'The quartet\u2019s fourth and political qualification: the ability to conduct relations with other states \u2014 exercised through the recognition register other capitals keep.' },
        { term: 'Legal sovereignty', def: 'Where the LAW locates supreme authority \u2014 Austin\u2019s determinate superior receiving habitual obedience and owing none back; identifiable, seated, stated by the constitution.' },
        { term: 'Political sovereignty', def: 'Where the effective weight actually lies \u2014 the electorate, party or movement that can in practice move the state\u2019s decisions; it may migrate while the legal seat stands still.' },
        { term: 'Pluralism (the state\u2019s)', def: 'The Laski-generation reply to Austin: law is one association\u2019s command among many; churches, unions and clubs also hold allegiance, and the state does not monopolise it.' },
        { term: 'Secession', def: 'The territorial claim to exit a state and form another \u2014 the checklist\u2019s live stress test, decided in the recognition register rather than in the quartet\u2019s cells.' },
        { term: 'Recognition register', def: 'The set of states that treat an entity as a state \u2014 a political act by each recogniser, split exactly along the recogniser\u2019s interests; Kosovo\u2019s ledger is the quotable case.' },
        { term: 'Union of States', def: 'India\u2019s Article 1 name for its federation: the Union is not the aggregate of its units and the units are not sovereign against it \u2014 one sovereignty, distributed government.' },
      ],
    },
    {
      kind: 'example',
      title: 'Worked case: reading a recognition register',
      statement: 'An entity holds population, territory and government, and five neighbouring states recognise it while its region\u2019s major powers do not. Run the full diagnostic.',
      steps: [
        'The quartet\u2019s reading: three cells held outright; the fourth (capacity) contested \u2014 capacity is exercised through other states, and the major powers\u2019 doors are shut.',
        'The register\u2019s reading: recognition is a political act \u2014 five grants prove the claim is live, the great powers\u2019 refusals prove it is not settled.',
        'The theory\u2019s reading: the entity is a state-in-waiting on the de jure ledger \u2014 the checklist says what is claimed, the register says what is granted.',
        'The exam answer states all three readings in order, then names the trap: treating recognition arithmetic as the definition \u2014 the definition is the quartet; the register is the politics.',
      ],
    },
    { kind: 'heading', text: 'The definition\u2019s rivals: three more doors into the state' },
    {
      kind: 'para',
      text: 'Montevideo\u2019s quartet is the LEGAL definition, and the exam pairs it against three rivals the theory register keeps ready. Max Weber\u2019s definition (the 1919 lecture seat B already hosted) reads the state sociologically: that human community which claims the MONOPOLY of legitimate physical violence within a given territory \u2014 the stress on the means of coercion and on legitimacy\u2019s imprimatur, not on the checklist\u2019s four cells. The two definitions answer different questions: Montevideo\u2019s answers WHEN IS AN ENTITY A STATE IN LAW; Weber\u2019s answers WHAT DOES THE STATE DO THAT NO OTHER INSTITUTION MAY. The exam\u2019s comparison item wants both quoted and the difference named \u2014 the legal form versus the coercive function.',
    },
    {
      kind: 'para',
      text: 'The Marxist reading opens the second rival door: the state as the executive committee of the ruling class \u2014 Engels\u2019 famous line, elaborated in the classical texts \u2014 the institution through which the economically dominant class manages its dominance. The reading\u2019s test is the state\u2019s CLASS character: whose interests do the laws serve, whose property does the police protect. The pluralist reading (the Austin debate above) opens the third door: the state as one association among many, its supremacy a claim rather than a fact. Three doors, three registers: law (the quartet), function (Weber\u2019s monopoly), and interest (the Marxist and pluralist readings). The exam\u2019s essay asks the candidate to walk all three and name what each EXPLAINS BETTER \u2014 the quartet explains inclusion in the register, Weber explains the state\u2019s distinct instrument, the rival-interest readings explain whose orders the instrument serves.',
    },
    {
      kind: 'para',
      text: 'The synthesis the modern textbook reaches is also the exam\u2019s safest conclusion: the state is the legal form (the quartet) exercising a distinctive function (the coercive monopoly Weber named) whose actual direction is contested (the Marxist and pluralist registers\u2019 question). Every later chapter of this book \u2014 the ideologies of chapter 3, the policy machinery, the comparative registers \u2014 presumes this three-layer reading: form, function, contest. The candidate who keeps the layers separate writes answers the examiner can mark; the candidate who merges them writes paragraphs the examiner must untangle.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The three-layer reading, in one frame',
      text: 'FORM: the Montevideo quartet \u2014 population, territory, government, capacity (1933; in force 1934). FUNCTION: Weber\u2019s monopoly of legitimate physical violence over a territory (1919). CONTEST: whose interests the form and function serve \u2014 the Marxist and pluralist registers\u2019 standing question. The exam answer quotes one line for each layer and never lets a definition from one layer answer a question from another.',
    },
    {
      kind: 'example',
      title: 'Worked case: three definitions, one entity',
      statement: 'A microstate of 12,000 people holds a recognized government, a defined territory and treaties with four neighbours; its constitution vests command in an elected council. Apply all three definitional doors.',
      steps: [
        'The legal door: the quartet\u2019s four cells all held \u2014 the entity is a state in law regardless of its 12,000 people; the form has no size floor.',
        'The functional door: Weber\u2019s test asks whether the council\u2019s coercion is the territory\u2019s only legitimate force \u2014 a small state passes the monopoly test as cleanly as a large one.',
        'The interest door: the Marxist and pluralist readings ask whose orders the council executes \u2014 the same tiny state serves as the full laboratory for the question.',
        'The exam answer runs the three doors in order and closes with the layer rule: form for the register, function for the instrument, contest for the politics \u2014 three sentences, three marks.',
      ],
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'The State and Sovereignty \u2014 five questions',
    items: [
{
        q: 'Montevideo Convention Article 1 (1933; in force 1934) lists the state\u2019s qualifications as',
        options: [
          'population, army, borders, flag',
          'permanent population, defined territory, government, capacity to enter into relations with other states',
          'people, land, currency, anthem',
          'government, opposition, courts, police',
          'territory, history, culture, language',
        ],
        answer: 1,
        explain: 'The four qualifications verbatim: permanent population, defined territory, government, capacity for relations. The distractors mix material symbols (0, 2) and internal institutions (3) and cultural claims (4) \u2014 none is the treaty\u2019s list.',
      },
{
        q: 'Sovereignty\u2019s TWO faces are',
        options: [
'internal supremacy and external independence',
'legal and moral',
'formal and informal',
'civil and military',
'unitary and federal',
      ],
        answer: 0,
        explain: 'Internal supremacy (no rival above the state inside) and external independence (no master above it outside). The distractors name other distinctions \u2014 de jure/de facto (seat B\u2019s ledgers), unitary/federal (a structure question) \u2014 that are real but not THIS pair.',
      },
{
        q: 'The NATION, as distinct from the state, is',
        options: [
'the legal form holding the four qualifications',
'the territory on the map',
'the government in office',
'a community of belonging \u2014 a people imagining itself common \u2014 which may lack a state',
'the constitution\u2019s text',
      ],
        answer: 3,
        explain: 'The nation is psychological/cultural \u2014 the imagined community \u2014 and stateless nations exist. Option (0) is the state; (1) the country; (3) the government; (4) a document, not a people.',
      },
{
        q: 'A state\u2019s government has collapsed but its de jure seat persists. The legal principle that keeps it a state is',
        options: [
'the succession principle \u2014 dynasties continue',
'the recognition principle \u2014 all states recognise each other',
'the sovereignty principle \u2014 power cannot be divided',
'the uti possidetis principle \u2014 borders freeze',
'the continuity principle \u2014 the state survives governmental failure until a successor arrangement',
      ],
        answer: 4,
        explain: 'The continuity principle: the de jure ledger survives the de facto collapse \u2014 which is why interventions restore rather than create the state. The other principles are real doctrines of other questions.',
      },
{
        q: 'The Constituent Assembly\u2019s verified census includes',
        options: [
'first sitting 15 August 1947; 299 seats throughout; 1 year of work',
'first sitting 26 January 1950; elected by universal adult franchise',
'first sitting 9 December 1946; 389 seats becoming 299; 2 years 11 months 18 days; adopted 26 November 1949, effective 26 January 1950',
'only the Congress party\u2019s members throughout',
'drafting completed by B.N. Rau in his personal capacity',
      ],
        answer: 2,
        explain: 'The verified census: 9 December 1946 first sitting; 389 \u2192 299 seats; 2 years 11 months 18 days; adopted 26 November 1949; effective 26 January 1950. Option (2) inverts the dates; (3) misstates the composition; (4) misstates Rau\u2019s role (constitutional advisor, not drafter-in-chief \u2014 Ambedkar chaired the drafting committee).',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'The State and Sovereignty \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'List the Montevideo Convention\u2019s four qualifications in order, with the treaty\u2019s signature and entry-into-force dates.',
            solution: [
              'Sol. The checklist verbatim.',
              '(a) a permanent population; (b) a defined territory; (c) a government; (d) capacity to enter into relations with other states.',
              'Signed 26 December 1933; in force 26 December 1934.',
            ],
            answer: 'Population, territory, government, capacity; 1933 and 1934.',
          },
          {
            q: 'Define sovereignty\u2019s two faces in one line each.',
            solution: [
              'Sol. The two faces.',
              'Internal: supremacy within the territory \u2014 no rival above the state.',
              'External: independence \u2014 no master above the state outside.',
            ],
            answer: 'Internal supremacy; external independence.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Classify each as state, nation, country or government: (a) the map\u2019s shaded landmass; (b) the Montevideo quartet held together; (c) a people imagining itself common; (d) the ministers in office this year.',
            solution: [
              'Sol. The four cards.',
              '(a) the country \u2014 the geography. (b) the state \u2014 the legal form.',
              '(c) the nation \u2014 the imagined community. (d) the government \u2014 the operating crew.',
            ],
            answer: '(a) country; (b) state; (c) nation; (d) government.',
          },
          {
            q: 'Name the three state-nation mismatch families and the political claim each generates.',
            solution: [
              'Sol. The mismatch families.',
              'One state, many nations \u2014 the multinational state (accommodation or control claims).',
              'One nation, many states \u2014 the divided nation (irredentist claims).',
              'A nation, no state \u2014 the stateless nation (secessionist claims).',
            ],
            answer: 'Multinational, divided, stateless \u2014 with their claims.',
          },
          {
            q: 'Give the Assembly\u2019s four named officers and their roles, and the original text\u2019s three counts.',
            solution: [
              'Sol. The census.',
              'Sachchidananda Sinha \u2014 temporary president; Dr. Rajendra Prasad \u2014 permanent president; B.N. Rau \u2014 constitutional advisor; Dr. B.R. Ambedkar \u2014 drafting committee chairman.',
              'The original text: 395 articles, 22 parts, 8 schedules.',
            ],
            answer: 'Sinha, Prasad, Rau, Ambedkar; 395/22/8.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Run the failed-state territory through the Montevideo checklist, marking each cell, and state why it remains a state in law.',
            solution: [
              'Sol. The checklist under stress.',
              'Population \u2713, territory \u2713, government \u2715, capacity contested \u2014 the third cell collapsed.',
              'It remains a state by the CONTINUITY principle: the de jure seat survives the de facto collapse until a successor arrangement takes it.',
              'Hence interventions restore rather than create the state.',
            ],
            answer: 'Government cell failed; continuity keeps the de jure seat.',
            figures: [
              {
                caption: 'The checklist worked: three entities against Article 1 \u2014 the settled state, the failed-state territory, the exile government.',
                svg: pol1CSol1({ aria: 'A checklist table: three entities against population, territory, government and capacity, with ticks and crosses; footnote: the exile\u2019s population cell is the contested one.' }),
              },
            ],
          },
          {
            q: 'Distinguish the puppet state from the sanctuary regime on sovereignty\u2019s two faces.',
            solution: [
              'Sol. The divorce cases.',
              'The puppet state: internal forms intact (supremacy performed), external will elsewhere \u2014 external sovereignty absent.',
              'The sanctuary regime: external forms asserted, internal authority fragmented \u2014 internal sovereignty absent.',
              'The two faces divorce exactly here, and the exam answer names which face fails first.',
            ],
            answer: 'Puppet: external fails; sanctuary: internal fails.',
          },
          {
            q: 'A treaty imposes binding conditions with an enforcement body. Rank it on the supervision ladder and state what makes the rung \u201cvoluntary in form\u201d.',
            solution: [
              'Sol. The ladder\u2019s middle rung.',
              'It is SUPERVISED sovereignty: conditions with enforcement, above treaty-bound and below full sovereignty.',
              'Voluntary in form: the state SIGNED the instrument \u2014 consent recorded.',
              'The honesty question: who can afford to refuse \u2014 the rung converts to a power analysis.',
            ],
            answer: 'Supervised sovereignty; consent signed under price.',
            figures: [
              {
                caption: 'The supervision ladder priced: full sovereignty, treaty-bound, supervised \u2014 the conditional treaty sits on the top rung\u2019s step-down, and each rung\u2019s refusal price is the power analysis.',
                svg: pol1CSol3({ aria: 'Three bars descending: full sovereignty the textbook case; treaty-bound voluntary commitments; supervised conditions attached; footnote: each rung is voluntary in form and the honesty question asks who can afford to refuse.' }),
              },
            ],
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'A de facto authority controls a territory for a decade without recognition. Argue BOTH readings \u2014 the effectiveness-for-statehood reading and the recognition-required reading \u2014 and state which Montevideo cell each leans on.',
            solution: [
              'Sol. The recognition dispute.',
              'The effectiveness reading: three of four cells are held long-term \u2014 capacity follows fact; the cell leaned on is GOVERNMENT (effective control).',
              'The recognition-required reading: the fourth qualification \u2014 capacity for relations \u2014 is precisely what recognition grants; without it the entity is state-like, not a state.',
              'The exam answer states the lean AND the cell: the dispute is about the FOURTH cell, never the first three.',
            ],
            answer: 'The dispute lives in the capacity cell; effectiveness versus recognition.',
          },
          {
            q: 'Explain why the nation-state\u2019s perfect overlap is the exception, using the three mismatch families.',
            solution: [
              'Sol. The map\u2019s arithmetic.',
              'One state, many nations is the world\u2019s common case \u2014 borders rarely match communities.',
              'One nation, many states survives as divided-nation politics; a nation with no state survives as stateless-nation politics.',
              'Perfect overlap requires all three families resolved \u2014 historically rare and politically expensive; hence the exception.',
            ],
            answer: 'Three mismatch families; perfect overlap must resolve all three.',
            figures: [
              {
                caption: 'The three mismatch families: one state many nations, one nation many states, a nation with no state \u2014 the nation-state is the rare exception.',
                svg: pol1CSol2({ aria: 'Three cards: one state many nations, one nation many states, a nation no state; footnote: the perfect overlap is rare and politically expensive.' }),
              },
            ],
          },
          {
            q: 'The Assembly\u2019s census as a sovereignty exhibit: name two facts from the verified record and connect each to a concept of this lesson.',
            solution: [
              'Sol. Two facts, two concepts.',
              'Fact one: 389 seats became 299 in August 1947 \u2014 the territory and population cells RECONFIGURED (Montevideo\u2019s first two qualifications are historical, not fixed).',
              'Fact two: adoption 26 November 1949, effect 26 January 1950 \u2014 the de jure claim drafted while the de facto administration ran (seat B\u2019s two ledgers, separated then merged).',
              'The exhibit shows the legal form is crafted, not found.',
            ],
            answer: 'Seat reconfiguration and the two-ledger adoption \u2014 the form is crafted.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Design the three-measurement battery for an entity\u2019s statehood claim: name the measurement, the Montevideo cell it tests, and the evidence each demands.',
            solution: [
              'Sol. The battery.',
              'Measurement one \u2014 effectiveness census: does a government actually command and deliver (tests the GOVERNMENT cell; evidence: administration records).',
              'Measurement two \u2014 recognition census: how many states and institutions treat it as a relation-holder (tests CAPACITY; evidence: treaties, memberships, missions).',
              'Measurement three \u2014 continuity census: does the de jure seat survive shocks (tests the whole form; evidence: the historical record across crises).',
              'The battery separates the legal form\u2019s cells before any politics is argued.',
            ],
            answer: 'Effectiveness, recognition, continuity \u2014 government, capacity, the whole form.',
          },
          {
            q: 'A critic says the supervision ladder proves sovereignty is a myth. Write the two-paragraph correction that concedes the gradations and saves the concept\u2019s work.',
            solution: [
              'Sol. Concede the ladder, keep the concept.',
              'Conceded: sovereignty in practice is graded \u2014 treaty-bound and supervised rungs are real, and the refuser\u2019s alternatives price each rung.',
              'But the concept\u2019s work is EXACTLY to name the default position from which the gradations depart: without the internal-supremacy and external-independence baseline, \u201cconditionality\u201d, \u201cinterference\u201d and \u201cintervention\u201d would have no contrast to define them.',
              'The correction: sovereignty is the LEGAL DEFAULT and the political ASPIRATION whose erosion is measurable \u2014 a variable, not a myth; the exam answer keeps the default and measures the departure.',
            ],
            answer: 'A graded variable with a legal default \u2014 the concept survives as the baseline.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Prove from the two-ledger register that the failed state\u2019s de jure continuity and the exile government\u2019s claim are THE SAME structure pointed in opposite directions, and state what each structure waits for.',
            solution: [
              'Sol. One structure, two directions.',
              'The failed state: de jure held, de facto collapsed \u2014 the ledger waits for EFFECTIVE government to re-occupy the claim.',
              'The exile: de jure held, de facto absent \u2014 the ledger waits for EFFECTIVE control to re-occupy the territory.',
              'Both are the continuity principle pointed opposite ways: the legal form outliving its factual carrier.',
              'Hence the same principle answers both cases, and the exam answer names the awaited filling: government in one, territory in the other.',
            ],
            answer: 'Continuity pointed two ways; each waits for its missing carrier.',
          },
          {
            q: 'Assemble seats A through C into one integrated model of the state: state where each lesson\u2019s instrument measures the state, and state the single sentence that binds the three.',
            solution: [
              'Sol. The integrated model.',
              'Seat A\u2019s faces measure the state\u2019s POWER: what it moves, gates and shapes inside its territory.',
              'Seat B\u2019s chain measures the state\u2019s AUTHORITY and LEGITIMACY: whether its commands are owed and believed.',
              'This lesson\u2019s quartet measures the state\u2019s FORM: whether the Montevideo cells are held, at home and abroad.',
              'The binding sentence: the state is the legal FORM (this lesson) whose POWER (seat A) must be CONVERTED into owed authority (seat B) \u2014 three instruments, one object, graded by the evidence each demands.',
            ],
            answer: 'Form, power, conversion \u2014 three instruments, one object.',
          },
        ],
      },
    ],
    },
  ],
}

export const lessonPol1D: Lesson = {
  id: 'pol-approaches-census',
  number: '1.4',
  title: 'The Approaches\u2019 Census',
  concepts: [
    'normative approach',
    'institutional approach',
    'behavioural approach',
    'post-behavioural turn 1969',
    'Lasswell\u2019s formula',
    'Easton\u2019s systems frame',
    'authoritative allocation of values',
    'approaches as cumulative',
  ],
  objectives: [
    'Census the discipline\u2019s four approaches with the object and method each licenses',
    'State Lasswell\u2019s 1936 formula and Easton\u2019s 1965 allocation frame as the behavioural era\u2019s charter questions',
    'Explain the 1969 post-behavioural turn as a question about purpose, not a rejection of method',
    'Place any policy case on Easton\u2019s inputs-system-outputs-feedback frame',
    'Identify which approach a given study exhibits from its question, not its data',
  ],
  prerequisites: ['pol-state-and-sovereignty'],
  sources: ['heywood-politics', 'ncert-political-theory'],
  blocks: [
    { kind: 'heading', text: 'The discipline\u2019s four moods' },
    {
      kind: 'para',
      text: 'Seats A through C priced power, authority and the state. This lesson steps back and asks the meta-question every exam paper on the discipline\u2019s foundations asks: HOW have political scientists gone about studying all this? The answer is a CENSUS of approaches \u2014 four broad moods, each defined by the QUESTION it licenses and the METHOD it trusts. The census is not a museum: every approach is alive, the papers test the sequence and its dates, and the post-behavioural turn is this discipline\u2019s standing lesson in methodological honesty.',
    },
    {
      kind: 'para',
      text: 'The census\u2019s historical spine runs: NORMATIVE political philosophy (the oldest mood \u2014 Plato to Rawls, asking what OUGHT the state be); the INSTITUTIONAL approach (the late-nineteenth and early-twentieth century\u2019s descriptive science of constitutions, legislatures and legal structures); the BEHAVIOURAL approach (the 1950s-60s high tide \u2014 measure the individual\u2019s actual political act); and the POST-BEHAVIOURAL turn (Easton\u2019s 1969 address \u2014 keep the instruments, re-ask the purpose). Figure 1 draws the line.',
    },
    {
      kind: 'figure',
      caption: 'The approaches\u2019 census on one line: philosophy asks what ought to be, the institutional approach asks how the machinery is built, the behavioural approach asks what actors actually do, and the 1969 turn asks what the work is for. Cumulative, not successive.',
      svg: pol1DFig1({ aria: 'A timeline with four marks: classical normative, institutional, behavioural and post-behavioural, each with its question; footnote: the approaches are cumulative.' }),
    },
    { kind: 'heading', text: 'The normative approach: the question of ought' },
    {
      kind: 'para',
      text: 'The oldest approach asks the question that refuses to die: what SHOULD the state be? From Plato\u2019s republic through the social contract\u2019s three answers to the modern theory of justice, normative political theory reasons about VALUES \u2014 justice, freedom, equality, rights \u2014 with the methods of conceptual argument: define the concept, expose its ambiguities, derive what follows. The approach produces no datasets; it produces clarifications and arguments, and the exam papers test it as exactly that: the definition-craft and the argument-craft that the concepts chapter (the book\u2019s chapter 2) carries forward.',
    },
    {
      kind: 'para',
      text: 'The normative mood\u2019s exam form is the CONCEPT DISTINCTION: negative versus positive freedom, formal versus substantive equality, the state versus the nation. These distinctions are not pedantry \u2014 they are the discipline\u2019s instruments for keeping arguments honest, and this chapter has already used them (seat B\u2019s legitimacy versus legality, seat C\u2019s state versus nation). The approach\u2019s honest limit: it argues about what ought to be with little direct evidence about what is \u2014 which is precisely the gap the next two approaches filled.',
    },
    { kind: 'heading', text: 'The institutional approach: the machinery described' },
    {
      kind: 'para',
      text: 'The nineteenth century\u2019s universities built political science as the study of CONSTITUTIONS \u2014 the comparative description of legislatures, executives, judiciaries and their legal powers. The institutional approach\u2019s method is descriptive and legal: read the text, compare the structures, classify the forms (unitary against federal, parliamentary against presidential). Its legacy is the entire comparative-government register \u2014 and this book\u2019s own constitutional chapters live in its tradition.',
    },
    {
      kind: 'para',
      text: 'Its honest limits drove the next turn: the approach described the FORMAL machinery while missing the informal forces that moved it \u2014 the party machine behind the parliament, the interest group behind the statute, the psychology behind the vote. A constitution\u2019s text, the institutionalists learned, tells you what the machine LOOKS like, not what it DOES. That gap \u2014 between the formal and the actual \u2014 is exactly where the behavioural approach drove its wedge.',
    },
    { kind: 'heading', text: 'The behavioural approach: the measured act' },
    {
      kind: 'para',
      text: 'The behavioural approach (the 1950s-60s high tide) declared that political science\u2019s object is the OBSERVABLE POLITICAL BEHAVIOUR of individuals \u2014 votes, attitudes, memberships, communications \u2014 measured with the era\u2019s new instruments: the sample survey, the statistical analysis, the quantitative archive. Harold Lasswell\u2019s 1936 formula \u2014 politics as \u201cwho gets what, when, how\u201d \u2014 supplied the charter question, and the survey supplied the instrument. The approach industrialised the discipline: datasets, journals, and the comparative study of actual political conduct at scale.',
    },
    {
      kind: 'para',
      text: 'David Easton\u2019s systems frame (A Framework for Political Analysis, 1965) gave the approach its grandest schematic: the political system as the machinery that takes INPUTS (demands and supports from society), converts them into OUTPUTS (authoritative decisions \u2014 the \u201callocation of values\u201d), and sits in a FEEDBACK loop where today\u2019s outputs become tomorrow\u2019s environment and tomorrow\u2019s inputs. Figure 3 draws the frame. Its exam value is placement: any policy case \u2014 a fare hike, a budget, a court order \u2014 lives on one of the four arrows, and naming the arrow is the analysis.',
    },
    {
      kind: 'figure',
      caption: 'Easton\u2019s systems frame: demands and supports flow in, authoritative allocations flow out, and the feedback loop closes the circle. The frame\u2019s exam value: any policy case can be placed on one of the four arrows.',
      svg: pol1DFig3({ aria: 'The systems frame: inputs of demands and supports entering the political system, outputs of decisions leaving it, and a feedback loop returning outputs to the environment; footnote: the loop closes.' }),
    },
    { kind: 'heading', text: 'The post-behavioural turn: the purpose question' },
    {
      kind: 'para',
      text: 'In 1969, David Easton \u2014 the same theorist who had systematised the behavioural frame \u2014 stood before the American Political Science Association and called for a POST-BEHAVIOURAL turn: the discipline\u2019s future work should be driven by the URGENCE of the problems of the day, and relevance to human purposes should weigh alongside methodological rigour. The turn\u2019s slogan \u2014 relevance \u2014 was not a rejection of the survey or the statistic; it was a demand that the instruments serve the big questions rather than the tractable ones.',
    },
    {
      kind: 'para',
      text: 'The exam\u2019s honest reading of the turn: it is a QUESTION about purpose, not a method. The post-behavioural political scientist uses the same surveys, archives and statistics \u2014 but chooses problems for their human stakes and states the stakes openly. The turn also reopened the normative mood\u2019s questions inside empirical work: values re-entered the discipline\u2019s front door. That is why the census\u2019s correct reading is CUMULATIVE: each approach keeps the previous ones\u2019 tools and adds a question. Figure 2\u2019s grid is the exam\u2019s one-glance form.',
    },
    {
      kind: 'figure',
      caption: 'The four-approach grid: object, method and the question each approach licenses. The reading rule: an approach is defined by its question \u2014 and each later approach inherits the earlier ones\u2019 tools.',
      svg: pol1DFig2({ aria: 'A four-row grid: normative, institutional, behavioural and post-behavioural, each with its object, method and question; footnote: the approaches are cumulative.' }),
    },
    {
      kind: 'example',
      title: 'The approach-identification drill',
      statement: 'Name the approach each study exhibits: (a) \u201cjustice requires the veil of ignorance\u201d; (b) \u201cthe 1976 statute\u2019s section 3 vests the board\u201d; (c) \u201c62% of surveyed voters split their tickets\u201d; (d) \u201cpolling\u2019s narrowness warps what politics asks\u201d.',
      steps: [
        '(a) NORMATIVE \u2014 a conceptual argument from premises.',
        '(b) INSTITUTIONAL \u2014 a structural reading of the legal text.',
        '(c) BEHAVIOURAL \u2014 a measured sample statistic.',
        '(d) POST-BEHAVIOURAL \u2014 the purpose question posed at the method itself.',
        'The drill\u2019s rule: the approach is named by the QUESTION, not by the data.',
      ],
    },
    { kind: 'heading', text: 'The shelf census: what the mix looks like' },
    {
      kind: 'para',
      text: 'The census\u2019s arithmetic on OUR OWN constructed shelf of 40 studies: 22 quantitative, 13 qualitative, 5 formal \u2014 a 55% quantitative share that the behavioural turn\u2019s instruments still command. The exam\u2019s interpretation question: does the majority share mean the OTHER approaches died? The answer is the census\u2019s cumulative law: the qualitative studies price the normative and institutional questions the statistics cannot; the formal studies price the logic the samples cannot. The mix is the discipline\u2019s portfolio \u2014 and the honest analyst knows which question each instrument can and cannot answer.',
    },
    {
      kind: 'figure',
      caption: 'The shelf census: 40 studies split 22 quantitative, 13 qualitative, 5 formal \u2014 a 55% quantitative share, the behavioural turn\u2019s long shadow on methods.',
      svg: pol1DFig4({ aria: 'Three bars: 22 quantitative, 13 qualitative, 5 formal studies; footnote: the quantitative share is 55 percent.' }),
    },
    {
      kind: 'derivation',
      title: 'Why the approaches are cumulative rather than successive',
      statement: 'Claim: each approach inherits the previous ones\u2019 tools and adds a question.',
      steps: [
        { label: 'The normative base', explanation: 'Conceptual distinctions (legitimacy, authority, the state) remain the vocabulary EVERY later approach uses \u2014 measurement presupposes definition.' },
        { label: 'The institutional addition', explanation: 'The behavioural survey asks about individuals, but its sampling frames are the institutional structures the earlier approach described \u2014 the machinery defines where behaviour happens.' },
        { label: 'The behavioural addition', explanation: 'The post-behavioural purpose question presupposes the behavioural instruments \\u2014 relevance needs method to be relevant WITH.' },
        { label: 'Composition', explanation: 'No approach\u2019s questions are answerable without the previous layers\u2019 tools \\u2014 hence cumulative: a stack of questions, not a queue of fashions.' },
      ],
      result: 'Hence the approaches are cumulative: a stack of questions, each answered with all the layers beneath it. For example, the exam\u2019s one-line refutation of \u201cthe behavioural approach replaced the institutional\u201d is that the survey\u2019s frames ARE institutions.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the foundations register',
      text: 'UGC NET Political Science unit 1 names the approaches (traditional, behavioural, post-behavioural) with Lasswell\u2019s formula and Easton\u2019s frame as standard questions; CUET-UG asks the approaches as match-the-following; UPSC essays use the 1969 turn as the relevance-versus-rigour frame. The traps: dating the institutional approach\u2019s END (it persists in the comparative register), calling the post-behavioural turn anti-science (it is a purpose question), and confusing Lasswell\u2019s formula (1936) with Easton\u2019s frame (1965).',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) four approaches \u2014 normative, institutional, behavioural, post-behavioural \u2014 each defined by its question. (ii) The normative mood argues ought with conceptual craft. (iii) The institutional mood describes machinery and misses the informal. (iv) The behavioural mood measures the act \u2014 Lasswell 1936\u2019s formula as charter, the survey as instrument. (v) Easton\u2019s 1965 frame allocates values authoritatively and closes the loop. (vi) The 1969 post-behavioural turn asks what the work is FOR. (vii) The approaches are cumulative \u2014 a stack of questions, not a queue of fashions. (viii) The shelf\u2019s 55% quantitative share is the behavioural turn\u2019s long shadow. The next lesson (the unit\u2019s last) prices the methods themselves \u2014 the research craft the UGC-NET unit 2 registers.',
    },
    {
      kind: 'example',
      title: 'The allocation case, placed',
      statement: 'A metro fare hike is notified. Place the protest, the authority\u2019s weighing, the notification, and the next quarter\u2019s ridership on Easton\u2019s four arrows.',
      steps: [
        'The protest: an INPUT \u2014 a demand (with its supports: the commuters\u2019 continuing ridership).',
        'The authority\u2019s weighing: the SYSTEM \u2014 the transit authority\u2019s conversion.',
        'The notification: the OUTPUT \u2014 the authoritative allocation (a binding fare rule).',
        'The next quarter\u2019s ridership: FEEDBACK \u2014 the output becomes tomorrow\u2019s environment and inputs.',
      ],
    },
    { kind: 'heading', text: 'The normative revival: Rawls and after' },
    {
      kind: 'para',
      text: 'The normative mood\u2019s twentieth-century story is an eclipse and a return. The behavioural tide pushed the ought-question to the discipline\u2019s margins \u2014 value-talk seemed unscientific next to the survey\u2019s tables \u2014 and then 1971 reopened the door from philosophy\u2019s side: John Rawls\u2019s A Theory of Justice argued justice as fairness through the original position and the veil of ignorance \u2014 the principles you would choose for a society before knowing which person in it you would be. The book\u2019s method was pure normative craft \u2014 conceptual derivation, reflective equilibrium \u2014 and it became the century\u2019s most-quoted work of political theory, in the behavioural era\u2019s own heyday of methods.',
    },
    {
      kind: 'para',
      text: 'The reply came three years later from the right: Robert Nozick\u2019s Anarchy, State, and Utopia (1974) defended the minimal state against Rawls\u2019s distributive machinery \u2014 the entitlement reading of justice, where holdings matter only if their history is clean, not where they land on a measured distribution. The pair matters to the census because of what it demonstrates: the normative approach was never succeeded by the empirical moods \u2014 it revived, on its own methods, at the discipline\u2019s centre, and the exam\u2019s standard item (name the 1971 book that reopened the question) prices the revival\u2019s date. The census\u2019s cumulative law holds in the revival too: Rawls\u2019s derivations quote the empirical findings where they matter, and the behavioural era\u2019s craft sharpened the questions the normative mood asks.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The revival\u2019s pair, in one frame',
      text: 'Rawls (1971): justice as fairness \u2014 the veil of ignorance selects principles the disinterested chooser would accept; distributive patterns are the state\u2019s business. Nozick (1974): the entitlement theory \u2014 a just holding is one acquired and transferred justly; the minimal state is the ceiling. Thus the revival\u2019s two poles: the patterned reading against the historical reading of justice \u2014 the exam\u2019s favourite contrast for the normative register\u2019s own internal politics.',
    },
    { kind: 'heading', text: 'The institutional approach\u2019s afterlife' },
    {
      kind: 'para',
      text: 'The institutional mood is the census\u2019s most often misdated: the exam\u2019s trap declares it DEAD after the behavioural turn, and the honest answer is that it persisted \u2014 not as the discipline\u2019s frontier but as its load-bearing floor. The comparative-government textbooks kept the constitutional register; the public-administration branch grew out of it; and the behavioural survey\u2019s own sampling frames were built from the institutional structures the older approach had described \u2014 the legislature\u2019s membership lists, the party\u2019s organisation charts, the electorate\u2019s polling-station geography. The machinery description did not die; it became the vocabulary in which the measured act takes place.',
    },
    {
      kind: 'para',
      text: 'The afterlife\u2019s modern form is the new-institutionalism \u2014 the late-century return of structure into the behavioural frame: rules, routines and organisations re-entered the explanations of political outcomes the survey data alone could not close. The census\u2019s reading: the institutional approach\u2019s question (how is the machinery built?) never lapsed; only its monopoly did. The exam\u2019s trap item again: the approach is dated by its DECLINE FROM PRE-EMINENCE, not by its disappearance \u2014 the distinction the cumulative derivation prices.',
    },
    { kind: 'heading', text: 'The behavioural ascendancy, school by school' },
    {
      kind: 'para',
      text: 'The behavioural tide has named landmarks the exam quotes, and they organise into a generation. The laboratory: the Chicago school of the 1920s-30s, where Charles Merriam\u2019s program turned the study of voters into a measurable science \u2014 the first systematic voting studies, the first training of the empirical generation. The charter: Harold Lasswell\u2019s 1936 formula \u2014 politics as who gets what, when, how \u2014 which named the discipline\u2019s subject as DISTRIBUTION, and gave the survey its question. The instruments: the sample survey and the statistical archive, industrialised in the post-war decades.',
    },
    {
      kind: 'para',
      text: 'The generation\u2019s landmark studies carry the tide\u2019s diversity. David Truman\u2019s The Governmental Process (1951) built the group register: politics as the interaction of organised interests, each with its access and its counter-move \u2014 the pluralist theory of the American process. Robert Dahl\u2019s Who Governs? (1961) ran the pluralist census on one city: New Haven\u2019s mayoral elections, nomination patterns and the issue-by-issue distributions of influence, concluding that different actors lead on different issues \u2014 the polyarchy reading of power that seat A\u2019s faces-of-power debate contested. The exam\u2019s match-the-following pairs each study with its year and its register: 1951 the groups, 1961 the city.',
    },
    {
      kind: 'para',
      text: 'The ascendancy\u2019s creed, as the discipline\u2019s own statements of the era declare it: measure the observable; separate facts from values (the value-free posture); seek verifiable generalisation; welcome quantification; and let the political system be studied with the social system\u2019s tools. The creed\u2019s honest reading prices its achievements AND its costs: the discipline gained datasets, replication and comparability \u2014 and lost, for a generation, the habit of asking what the measurements were FOR. That loss is the next section\u2019s subject.',
    },
    {
      kind: 'figure',
      caption: 'The relevance-rigor seesaw, 1930-1975 (stylized units, our own census): the rigor line rises from +1 to +6 and flat-tops after 1969; the relevance line falls from +4 through zero to its \u22124 deficit at the 1969 Credo, then recovers to +2 \u2014 the post-behavioural correction that re-arms relevance while rigor holds.',
      svg: pol1DFig5({ aria: 'A two-line chart from 1930 to 1975: a teal rigor line rising from plus 1 to plus 6 and flat-topping, a dashed red relevance line falling from plus 4 to minus 4 at the 1969 marker labelled the Credo relevance and action, then recovering to plus 2; the region below zero is shaded and labelled minus 4 the relevance deficit; footnote: stylized units, our own census.' }),
    },
    { kind: 'heading', text: 'Easton 1969: the new revolution, credo by credo' },
    {
      kind: 'para',
      text: 'September 1969, the American Political Science Association\u2019s annual meeting: David Easton \u2014 the frame-builder of 1965 \u2014 used the presidential address to declare the post-behavioural revolution in \u201cThe New Revolution in Political Science.\u201d The address\u2019s battle cries are the exam\u2019s quotable pair: RELEVANCE and ACTION. The complaint behind them: a discipline that had industrialised its methods was drifting from the big problems of the time \u2014 war, poverty, injustice, the cities \u2014 and the drift was not a method\u2019s fault but a purpose\u2019s. Figure 5 draws the complaint: the rigor stock at its height, the relevance line in its deficit.',
    },
    {
      kind: 'para',
      text: 'The Credo\u2019s substance organises into five commitments the exam paraphrases: (i) substance comes FIRST \u2014 the discipline\u2019s questions should come from the large problems, not from the instruments\u2019 convenience; (ii) the behavioural research\u2019s meaning must be examined \u2014 technique without purpose is idle, purpose without technique is empty; (iii) the discipline\u2019s work has STAKES \u2014 the researcher is part of the political process and cannot be a bystander to it; (iv) the VALUE-FREE posture is abandoned as a claim of innocence \u2014 knowledge is not neutral in its uses, and knowing one\u2019s values beats disowning them; (v) the discipline should be POLITICIZED in this precise sense \u2014 engaged with the great social issues \u2014 without abandoning its tools.',
    },
    {
      kind: 'para',
      text: 'The nuance the exam\u2019s honest answer keeps: the revolution is a CORRECTION, not an abolition. Easton built the behavioural era\u2019s grandest frame and then asked it what it was for \u2014 the post-behavioural turn keeps the survey, the sample and the systems language, and re-points them at the problems. The exam\u2019s trap item calls 1969 anti-science; the register\u2019s answer is the address\u2019s own: rigor must be joined to relevance, and the seesaw\u2019s correction (the relevance line\u2019s recovery to +2 while rigor holds) is the discipline\u2019s standing shape after it.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two battle cries, defined',
      text: 'RELEVANCE: the discipline\u2019s questions are chosen by the significance of the problems \u2014 the work answers to the society that bears the outcomes. ACTION: the researcher\u2019s knowledge carries into the process \u2014 the study of politics is part of politics\u2019s life, not an observation post outside it. Thus the Credo\u2019s shape: purpose re-admitted at the front door, method retained in the workshop \u2014 the pair the exam quotes as the post-behavioural turn\u2019s charter.',
    },
    { kind: 'heading', text: 'The traditional-modern pairing, tabled' },
    {
      kind: 'para',
      text: 'The exam\u2019s compare-and-contrast item on the approaches rewards a table the candidate can rebuild from memory, and the census\u2019s honest version prices each mood\u2019s question, method and classic limit side by side. The table\u2019s reading is the cumulative law again: no row is a grave \u2014 each is a register still in use, and the modern discipline\u2019s work is the mix the shelf census priced (22 quantitative, 13 qualitative, 5 formal on our own 40-study shelf, a 55% quantitative share). Read the table DOWN for the approaches and ACROSS for the exam\u2019s dimensions \u2014 question, method, landmark, limit.',
    },
    {
      kind: 'table',
      caption: 'The approaches\u2019 pairing table: question, method, landmark and limit for each mood of the census.',
      head: ['Approach', 'The question it licenses', 'The method it trusts', 'The landmark to quote', 'The limit it must own'],
      rows: [
        ['Normative', 'What OUGHT the state be?', 'Conceptual argument, derivation', 'Rawls 1971; Nozick 1974', 'Thin direct evidence about what IS'],
        ['Institutional', 'How is the machinery built?', 'Formal-legal description, comparison', 'The comparative-government register', 'Misses the informal forces'],
        ['Behavioural', 'What do actors actually DO?', 'Survey, sampling, statistics', 'Truman 1951; Dahl 1961', 'Purpose drifts from the problems'],
        ['Post-behavioural', 'What is the work FOR?', 'All instruments, re-pointed', 'Easton\u2019s 1969 address', 'The engagement it demands is costly'],
      ],
    },
    {
      kind: 'para',
      text: 'The table\u2019s exam use is the one-line distinguish: any two approaches, one difference each on question and method. The normative-institutional pair splits on ought versus is-described; the institutional-behavioural pair splits on the formal text versus the measured act; the behavioural-post-behavioural pair splits on purpose admitted versus purpose refused. The candidate who carries the table can answer the foundations register\u2019s full battery \u2014 and the table\u2019s fourth row is the discipline\u2019s own reminder that the census is still open: the approaches\u2019 next mood is priced by the problems the era names.',
    },
    { kind: 'heading', text: 'The census\u2019s bridge to seat E' },
    {
      kind: 'para',
      text: 'The approaches choose the QUESTIONS; the methods choose the TOOLS \u2014 and the unit\u2019s last lesson prices the tools. Seat E walks the five-move cycle (question, hypothesis, design, evidence, inference), the variable and hypothesis census, the designs\u2019 portfolio, the sampling frame and its 1936 catastrophe, and the reliability-validity pairing \u2014 the craft every approach in this census borrows when it goes to work. The behavioural mood is seat E\u2019s heaviest customer (the survey and the sample are its instruments); the post-behavioural mood is its conscience (the tools serve the problems); the normative and institutional moods are its suppliers (the concepts and the structures the craft measures).',
    },
    {
      kind: 'para',
      text: 'The bridge\u2019s exam form is the method-identification item: a study\u2019s abstract is quoted, and the candidate names the approach (by its question) AND the method (by its tool) in one line each. The drill\u2019s rule \u2014 the approach is named by the question asked, not by the data used \u2014 extends here: the method is named by the tool used, not by the topic studied. A survey of attitudes is behavioural method; the question it answers (who gets what? what ought to be?) decides the approach. The two answers together are the discipline\u2019s full self-description, and this unit\u2019s last lesson earns them their craft.',
    },
    {
      kind: 'terms',
      items: [
        { term: 'Normative approach', def: 'The discipline\u2019s oldest mood: argues what the state OUGHT to be with conceptual craft \u2014 definitions, derivations, distinctions; revived at the centre by Rawls\u2019s 1971 theory of justice.' },
        { term: 'Rawls\u2019s veil of ignorance', def: 'The original position\u2019s device: choose society\u2019s principles before knowing which person in it you would be \u2014 the disinterested chooser\u2019s test for justice as fairness (1971).' },
        { term: 'Entitlement theory', def: 'Nozick\u2019s 1974 reply: a holding is just if its acquisition and transfer history is just \u2014 the historical reading of justice against Rawls\u2019s patterned reading; the minimal state as ceiling.' },
        { term: 'Chicago school', def: 'Merriam\u2019s 1920s-30s laboratory: the first systematic voting studies and the training of the empirical generation \u2014 the behavioural tide\u2019s founding program.' },
        { term: 'Value-free posture', def: 'The behavioural creed\u2019s claim that facts and values separate cleanly in research \u2014 abandoned as a claim of innocence by the 1969 Credo, which asks the researcher to know and own the values in use.' },
        { term: 'Polyarchy', def: 'Dahl\u2019s New Haven reading (Who Governs?, 1961): different actors lead on different issues \u2014 the pluralist distribution of influence the faces-of-power debate contested.' },
        { term: 'Post-behavioural revolution', def: 'Easton\u2019s 1969 presidential address \u201cThe New Revolution in Political Science\u201d: the battle cries relevance and action \u2014 purpose re-admitted, method retained; a correction, not an abolition.' },
        { term: 'New institutionalism', def: 'The late-century return of rules, routines and organisations into behavioural explanation \u2014 the institutional approach\u2019s afterlife inside the modern frame.' },
      ],
    },
    {
      kind: 'example',
      title: 'Worked case: naming the approach from the abstract',
      statement: 'Three study abstracts, one line each: name the approach by its question and the method by its tool. (i) A survey of 2,000 voters on redistribution attitudes. (ii) A comparison of two constitutions\u2019 emergency clauses. (iii) A derivation of what a just war requires.',
      steps: [
        '(i) The tool is the sample survey \u2014 behavioural method; the question (who gets what?) is Lasswell\u2019s distribution charter \u2014 the behavioural approach.',
        '(ii) The tool is formal-legal comparison \u2014 the institutional method; the question (how is the machinery built?) \u2014 the institutional approach.',
        '(iii) The tool is conceptual derivation \u2014 the normative method; the question (what ought to be?) \u2014 the normative approach.',
        'The double rule holds in all three: approach by question, method by tool \u2014 and the abstract that mixes a survey with a justice derivation is the census\u2019s own cumulative form, not a confusion.',
      ],
    },
    { kind: 'heading', text: 'The systems frame, arrow by arrow' },
    {
      kind: 'para',
      text: 'Easton\u2019s 1965 schematic earns the arrow-by-arrow reading the exam\u2019s placement items demand. The INPUT arrow carries two families the exam pairs: DEMANDS \u2014 the claims society presses on the system (for goods, services, rights, remedies, reductions) \u2014 and SUPPORTS \u2014 the resources the system lives on (compliance, taxes, participation, legitimacy\u2019s belief, the flag\u2019s salutes). A system\u2019s health is read off both at once: a demand overload with thinning supports is the classic crisis signature \u2014 the machinery converts claims faster than the society renews its loyalty. The conversion box is the system\u2019s itself: the legislatures, courts, ministries and councils that turn inputs into decisions \u2014 the institutional machinery the census\u2019s second mood described, now embedded as the frame\u2019s workshop.',
    },
    {
      kind: 'para',
      text: 'The OUTPUT arrow carries the authoritative allocations \u2014 decisions that BIND because the system issues them: statutes, rulings, budgets, orders, treaties. The frame\u2019s genius is the fourth arrow: FEEDBACK, where today\u2019s outputs reshape tomorrow\u2019s environment (a fare hike changes commuting; a subsidy changes planting) and return as tomorrow\u2019s inputs (the riders\u2019 new demands, the farmers\u2019 new claims). The loop converts politics from a one-way pipeline into a regulated circuit \u2014 and the exam\u2019s placement item works because every policy case touches all four arrows in turn: the demand, the conversion, the allocation, the consequence coming back.',
    },
    {
      kind: 'para',
      text: 'The frame\u2019s honest limits are the exam\u2019s critical items: it describes the machine\u2019s FORM without pricing the machine\u2019s HANDS (who controls the conversion is the power question seat A opened); its \u201callocation of values\u201d formula is broad enough to need the normative mood\u2019s distinctions to say what SHOULD be allocated; and the systems language\u2019s neutrality (input, output, feedback) can mask the conflict the behavioural data itself records. The census\u2019s cumulative reading absorbs each limit: the frame is the behavioural era\u2019s grand MAP, and the map\u2019s blank spaces are exactly the rooms the other moods furnish.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Demands against supports, in one frame',
      text: 'Demands are claims ON the system \u2014 what society asks it to do. Supports are the system\u2019s INCOME \u2014 compliance, taxes, participation and the belief that the machinery is owed obedience (seat B\u2019s legitimacy, drawn as an input). Thus the frame\u2019s health rule: outputs must answer demands fast enough, and demands must be pressed gently enough, for supports to renew \u2014 the exam\u2019s one-line reading of any system\u2019s crisis.',
    },
    {
      kind: 'example',
      title: 'Worked case: the drought year on the four arrows',
      statement: 'A monsoon fails; farmers demand relief; the ministry notifies a loan waiver; opposition parties question the waiver\u2019s cost; the next season\u2019s sowing recovers. Place every event on Easton\u2019s arrows.',
      steps: [
        'The farmers\u2019 relief demand: INPUT \u2014 a demand (pressed with supports: the votes and compliance the community withholds or grants).',
        'The ministry\u2019s weighing and notification: the SYSTEM\u2019s conversion, then the OUTPUT \u2014 the authoritative allocation (a binding waiver rule).',
        'The opposition\u2019s cost question: a new INPUT \u2014 a demand about the allocation itself (the frame\u2019s politics lives in this recursion).',
        'The next season\u2019s sowing: FEEDBACK \u2014 the output becomes the environment (recovered planting) and returns as inputs (the next year\u2019s claims). Four arrows, one case, full marks.',
      ],
    },
    { kind: 'heading', text: 'The dates\u2019 chain: the census as exam arithmetic' },
    {
      kind: 'para',
      text: 'The census\u2019s dates assemble into the chain the exam\u2019s sequencing items price: 1936 \u2014 Lasswell\u2019s formula names the subject as distribution; 1951 \u2014 Truman\u2019s groups register the organised interests; 1961 \u2014 Dahl\u2019s New Haven census pluralises power; 1965 \u2014 Easton\u2019s frame boxes the system; 1969 \u2014 Easton\u2019s address re-points it; 1971 and 1974 \u2014 Rawls and Nozick revive the normative register in parallel. Two chains in fact: the EMPIRICAL chain (1936-1969, the methods\u2013instruments line) and the NORMATIVE revival (1971-1974, running at the same time as the post-behavioural correction). The exam\u2019s trick item interleaves the two chains and asks for order \u2014 the candidate who holds them SEPARATE never falls for it.',
    },
    {
      kind: 'para',
      text: 'The chain\u2019s reading also fixes the census\u2019s most misquoted pair: Lasswell\u2019s 1936 formula is the behavioural mood\u2019s CHARTER question (asked decades before the survey instrument matured), while Easton\u2019s 1965 frame is its LATE-CAREER schematic (built when the tide was already cresting). The formula precedes the frame by 29 years; the exam\u2019s match-the-following respects the gap. The same reading prices the 1969 address: post-behaviouralism is dated to September 1969 (the APSA meeting), not to the 1965 book \u2014 the address and the frame are five years apart and belong to different moods.',
    },
    {
      kind: 'para',
      text: 'The census\u2019s arithmetic closes the unit\u2019s second-last lesson with the shelf\u2019s own numbers restated: 40 studies, 22 quantitative, 13 qualitative, 5 formal, the 55% quantitative share \u2014 and the reading rule the whole lesson defends: the approaches are named by their QUESTIONS, the methods by their TOOLS, the dates by their REGISTERS (empirical or normative). The candidate who carries the chain, the table and the rule walks into the foundations register\u2019s full battery with every answer\u2019s spine already built.',
    },
    {
      kind: 'para',
      text: 'One closing habit seals the lesson\u2019s craft: when an exam question names an approach, answer in the approach\u2019s OWN register before criticising in any other. A normative question answered with survey tables, a behavioural question answered with conceptual derivation, an institutional question answered with movement history \u2014 each is the register-mismatch the examiner marks as confusion. The discipline\u2019s four moods are four ROOMS with four doors; the candidate enters through the right one, furnishes the room with its own tools, and only then borrows from the neighbours \u2014 the habit that converts the census from a memory list into a working discipline.',
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'The Approaches\u2019 Census \u2014 five questions',
    items: [
{
        q: 'The behavioural approach\u2019s charter question is Lasswell\u2019s (1936)',
        options: [
'\u201cwhat ought the state be?\u201d',
'\u201chow is the machinery arranged?\u201d',
'\u201cwhat is the work for?\u201d',
'\u201cwho gets what, when, how?\u201d',
'\u201cwhy do institutions persist?\u201d',
      ],
        answer: 3,
        explain: 'Lasswell\u2019s 1936 formula is the behavioural era\u2019s charter \u2014 the distribution question measured at scale. Option (0) is the normative mood; (2) the institutional; (3) the 1969 post-behavioural turn.',
      },
{
        q: 'Easton\u2019s systems frame (1965) defines the political system as the machinery that',
        options: [
'administers justice through courts',
'counts votes accurately',
'makes the authoritative allocation of values',
'enforces contracts between firms',
'balances budgets across years',
      ],
        answer: 2,
        explain: 'Easton\u2019s phrase verbatim: the political system allocates values AUTHORITATIVELY for society \u2014 inputs, outputs, feedback. The distractors name other institutions\u2019 jobs.',
      },
{
        q: 'The 1969 post-behavioural turn, announced by Easton himself, demanded',
        options: [
'that relevance to the urgent problems of the day weigh alongside methodological rigour',
'the abandonment of statistics for philosophy',
'the end of survey research',
'a return to constitutional description only',
'that political science merge with economics',
      ],
        answer: 0,
        explain: 'The turn is a PURPOSE question, not a method ban: keep the instruments, re-ask what the work is for. Option (0) misreads it as anti-science; (2) and (3) misread it as a retreat.',
      },
{
        q: 'The approaches\u2019 correct relationship is',
        options: [
'strictly successive \u2014 each replaced the last',
'cumulative \u2014 each inherits the previous layers\u2019 tools and adds a question',
'strictly parallel \u2014 they never share tools',
'hierarchical \u2014 the normative approach governs the rest',
'arbitrary \u2014 the labels have no content',
      ],
        answer: 1,
        explain: 'The census\u2019s cumulative law: definitions remain the vocabulary, institutions define where behaviour happens, methods serve the purpose question. The evidence: the survey\u2019s sampling frames ARE institutions.',
      },
{
        q: 'A study reports \u201c62% of surveyed voters split their tickets\u201d. The approach it exhibits is',
        options: [
'normative',
'institutional',
'post-behavioural',
'formal-deductive',
'behavioural',
      ],
        answer: 4,
        explain: 'A measured sample statistic of individual political behaviour \u2014 the behavioural approach\u2019s signature. The rule: name the approach by the QUESTION, not by guessing from the topic.',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'The Approaches\u2019 Census \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Name the four approaches in historical order, with the question each licenses.',
            solution: [
              'Sol. The census\u2019s spine.',
              'Normative \u2014 what ought the state be?',
              'Institutional \u2014 how is the machinery arranged?',
              'Behavioural \u2014 what do actors actually do?',
              'Post-behavioural \u2014 what is the work for?',
            ],
            answer: 'Normative, institutional, behavioural, post-behavioural.',
          },
          {
            q: 'Quote Lasswell\u2019s 1936 formula and Easton\u2019s 1965 definition of the political system.',
            solution: [
              'Sol. The two charter texts.',
              'Lasswell 1936: \u201cwho gets what, when, how?\u201d',
              'Easton 1965: the political system makes \u201cthe authoritative allocation of values\u201d for a society.',
            ],
            answer: '\u201cWho gets what, when, how\u201d; \u201cthe authoritative allocation of values\u201d.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'Match each study to its approach: (a) a conceptual argument about equality; (b) a comparative table of 40 constitutions\u2019 amendment rules; (c) a survey of 1,000 voters\u2019 attitudes; (d) an essay on what political science owes the displaced.',
            solution: [
              'Sol. The question decides.',
              '(a) Normative \u2014 conceptual argument.',
              '(b) Institutional \u2014 structural comparison.',
              '(c) Behavioural \u2014 the measured sample.',
              '(d) Post-behavioural \u2014 the purpose question.',
            ],
            answer: '(a) normative; (b) institutional; (c) behavioural; (d) post-behavioural.',
          },
          {
            q: 'Name the institutional approach\u2019s one honest limit and the gap the behavioural approach drove through it.',
            solution: [
              'Sol. The limit and the wedge.',
              'The limit: it described the FORMAL machinery \u2014 the text of the machine.',
              'The gap: the informal forces \u2014 parties, groups, psychology \u2014 that moved the machinery.',
              'The wedge: measure the ACTUAL behaviour, not the formal arrangement.',
            ],
            answer: 'Formal description; the informal forces missing \u2014 behaviour filled the gap.',
          },
          {
            q: 'State Easton\u2019s four arrows and place ONE policy case on each.',
            solution: [
              'Sol. The frame\u2019s placement drill.',
              'Inputs: demands and supports. System: the authoritative conversion. Outputs: decisions and rules. Feedback: outputs return as tomorrow\u2019s environment.',
              'Case (a metro fare hike): the protest is the input; the authority\u2019s weighing the system; the notification the output; the next quarter\u2019s ridership the feedback.',
            ],
            answer: 'Inputs, system, outputs, feedback \u2014 placed.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Explain why the approaches are CUMULATIVE with one concrete inheritance for each transition.',
            solution: [
              'Sol. Three inheritances.',
              'Normative \u2192 institutional: the concepts (authority, legitimacy) remain the vocabulary the structures are described with.',
              'Institutional \u2192 behavioural: the sampling frames ARE the institutional structures \u2014 the machinery defines where behaviour happens.',
              'Behavioural \u2192 post-behavioural: relevance needs the instruments to be relevant WITH \u2014 the purpose question presupposes the method.',
            ],
            answer: 'Vocabulary, frames, instruments \u2014 three inheritances.',
          },
          {
            q: 'Compute the shelf census\u2019s shares (40 studies: 22 quantitative, 13 qualitative, 5 formal) and state what the majority share does NOT imply.',
            solution: [
              'Sol. The arithmetic and its honest limit.',
              'Quantitative share: $22 \\div 40 = 55\\%$; qualitative 32.5%; formal 12.5%.',
              'The majority does NOT imply the others are obsolete: the census\u2019s cumulative law means each instrument answers the questions IT can \u2014 the mix is a portfolio.',
              'The exam answer: shares describe the mix, never the validity of the questions.',
            ],
            answer: '55% / 32.5% / 12.5%; the majority licenses nothing about the others.',
            figures: [
              {
                caption: 'The shelf census: 40 studies split 22, 13 and 5 \u2014 the quantitative share 55% is the behavioural turn\u2019s long shadow.',
                svg: pol1DFig4({ aria: 'Three bars: 22 quantitative, 13 qualitative, 5 formal; footnote: the quantitative share is 55 percent.' }),
              },
            ],
          },
          {
            q: 'A dissertation measures split-ticket voting AND argues polling\u2019s narrowness warps democratic theory. Name the two approaches cohabiting and the sentence that reconciles them.',
            solution: [
              'Sol. The cohabitation.',
              'The measurement chapter is BEHAVIOURAL; the theory critique is POST-BEHAVIOURAL.',
              'The reconciling sentence: the post-behavioural turn keeps the instruments and re-asks their purpose \u2014 so one work can measure (behaviourally) and interrogate the measurement\u2019s purpose (post-behaviourally).',
            ],
            answer: 'Behavioural + post-behavioural; measure and interrogate the measuring.',
            figures: [
              {
                caption: 'The approach-identification drill, filled: four quoted studies, four approaches \u2014 the dissertation\u2019s two chapters are the drill\u2019s third and fourth rows cohabiting one work.',
                svg: pol1DSol2({ aria: 'Four drill rows: justice requires the veil of ignorance mapped to normative by conceptual argument; the statute vests the board mapped to institutional by structural reading; 62 percent split tickets mapped to behavioural by measured sample statistic; polling narrowness warps politics mapped to post-behavioural by the purpose question; footnote: name the approach by the question asked.' }),
              },
            ],
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Build the four-approach grid\u2019s filled row for the study of vote-buying in an island election: object, method, question, and the approach\u2019s honest limit.',
            solution: [
              'Sol. The grid\u2019s row, filled.',
              'Object: the island\u2019s voters\u2019 actual exchange behaviour.',
              'Method: the survey plus the observed transaction record.',
              'Question: what do actors actually do (the behavioural charter).',
              'The limit: the measured exchange prices the ACT, not the norm the voters would endorse \u2014 the normative question survives outside the survey.',
            ],
            answer: 'Voters\u2019 exchanges; survey + record; the behavioural charter; the norm survives.',
          },
          {
            q: 'Easton\u2019s frame: place a SUPREME COURT ruling striking down a statute on the four arrows, and name the arrow most exam answers miss.',
            solution: [
              'Sol. The placement with the trap.',
              'The petition and the litigation pressure: INPUTS (demands).',
              'The court\u2019s adjudication: the SYSTEM\u2019S conversion.',
              'The striking-down order: the OUTPUT \u2014 an authoritative allocation.',
              'The TRAP arrow: the feedback \u2014 the ruling reshapes the statute-book environment and the legislature\u2019s next drafting demands. Most answers stop at the output.',
            ],
            answer: 'Petition, adjudication, order, feedback \u2014 the feedback arrow is the miss.',
            figures: [
              {
                caption: 'The allocation case on Easton\u2019s four arrows: the fare hike\u2019s demand, conversion, notification and feedback.',
                svg: pol1DSol1({ aria: 'Three boxes joined by arrows: input demand, system weighing, output rule, with the feedback loop beneath; footnote: which arrow does each event live on.' }),
              },
            ],
          },
          {
            q: 'State the 1969 turn\u2019s one-sentence charter and explain why it is NOT a rejection of the behavioural programme.',
            solution: [
              'Sol. The charter and the non-rejection.',
              'The charter: relevance to the urgent problems of the day weighs alongside rigour \u2014 the discipline\u2019s work should serve human purposes.',
              'The non-rejection: the turn keeps every behavioural instrument; what changes is the SELECTION of problems and the openness about stakes.',
              'Hence post-behavioural work still measures \u2014 it measures what MATTERS and says why.',
            ],
            answer: 'Relevance alongside rigour; the instruments stay, the problem-choice turns.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'A minister dismisses a survey finding with \u201cthat\u2019s just the behavioural approach \u2014 it cannot say what we SHOULD do\u201d. Write the two-sentence reply that grants the limit and defends the finding\u2019s use.',
            solution: [
              'Sol. Grant the limit, defend the use.',
              'Granted: the survey cannot settle the SHOULD \u2014 that is the normative approach\u2019s territory.',
              'But the finding prices the IS: what voters actually do constrains which SHOULD is achievable \u2014 every ought-answer that ignores the measured is a wish, and the census\u2019s cumulative law makes the two approaches colleagues, not rivals.',
            ],
            answer: 'The survey prices the is; the ought needs it as a constraint, not a rival.',
          },
          {
            q: 'Reconstruct the discipline\u2019s development as three questions added to one another, dating each addition and naming its charter text.',
            solution: [
              'Sol. The stack, dated.',
              'Question one (the oldest): what ought the state be? \u2014 the normative base, from Plato onward, no single charter.',
              'Question two (the late 1800s onward): how is the machinery arranged? \u2014 the institutional comparative register.',
              'Question three (1936/1950s): who gets what, when, how? \u2014 Lasswell\u2019s formula, the survey\u2019s instrument.',
              'Question four (1969): what is the work for? \u2014 Easton\u2019s post-behavioural address, the purpose question.',
              'The stack\u2019s law: each question is answered WITH the layers beneath.',
            ],
            answer: 'Four questions, dated and chartered; answered together.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'A critic claims the post-behavioural turn failed because the discipline\u2019s journals grew more quantitative after 1969. Write the assessment that uses the shelf census (55% quantitative) honestly.',
            solution: [
              'Sol. The census is the assessment\u2019s data.',
              'Concede the observation: the quantitative share (55% on our census) shows the instruments did not retreat.',
              'Reframe the criterion: the turn never promised fewer statistics \u2014 it promised problem-selection and stakes-openness.',
              'The honest test: whether the discipline\u2019s AGENDA since 1969 prices displacement, legitimacy crises and welfare questions as first-class problems \u2014 and it does.',
              'Hence the turn\u2019s success is measured in the QUESTION mix, not the METHOD mix \u2014 and the two mixes are different ledgers.',
            ],
            answer: 'Method mix and question mix are different ledgers; the turn succeeded in the latter.',
          },
          {
            q: 'Prove from the allocation case that Easton\u2019s frame is approach-NEUTRAL: the same four arrows carry a normative study, an institutional study and a behavioural study of the same fare hike.',
            solution: [
              'Sol. The frame is a map, not a method.',
              'The normative study lives on the arrows\u2019 VALUES: which allocation is just, and what the authority owes.',
              'The institutional study lives on the SYSTEM box: the transit authority\u2019s statutory powers and procedure.',
              'The behavioural study lives on the INPUTS and FEEDBACK: the measured demands, the measured ridership response.',
              'Hence the frame carries all three \u2014 it is the discipline\u2019s shared map, which is exactly why the 1965 text became the census\u2019s common furniture.',
            ],
            answer: 'Values, structure, behaviour \u2014 the arrows carry all three; the frame is the shared map.',
          },
        ],
      },
    ],
    },
  ],
}

export const lessonPol1E: Lesson = {
  id: 'pol-research-methods',
  number: '1.5',
  title: 'Unit 2: Research Methodology and Methods',
  concepts: [
    'the research cycle',
    'hypothesis and variable',
    'survey method',
    'case study and comparative method',
    'reliability and validity',
    'sampling fraction and response rate',
    'quantitative-qualitative portfolio',
    'the design-first law',
  ],
  objectives: [
    'Walk the five-move research cycle and state the design-first law\u2019s reason',
    'Define hypothesis and variable, and build a 2\u00d72\u00d72 contingency frame',
    'Compute sampling fractions and response rates, and name the bias each prices',
    'Distinguish reliability from validity on the target diagram and audit instruments against both keys',
    'Match the survey, case study, comparative and formal methods to the questions each answers',
  ],
  prerequisites: ['pol-approaches-census', 'stat-populations-samples-data-types'],
  sources: ['ugc-net-ps-unit2', 'heywood-politics'],
  blocks: [
    { kind: 'heading', text: 'Why the methods lesson closes this chapter' },
    {
      kind: 'para',
      text: 'The chapter\u2019s four lessons have run the discipline\u2019s content \u2014 power\u2019s faces, authority\u2019s ground, the state\u2019s form, the approaches\u2019 census \u2014 and every one of them ended at the same door: the evidence question. Which face does a case exhibit? Which conversion failed? Which approach licenses the claim? The UGC-NET Political Science unit 2 answers by naming the craft itself: research methodology and methods \u2014 the design discipline that turns political questions into answerable ones. This lesson carries that unit\u2019s register as the chapter\u2019s closing instrument.',
    },
    {
      kind: 'para',
      text: 'The lesson\u2019s standing worked example is the chapter\u2019s own: the three faces of power are at bottom a METHODS dispute (the evidence each face demands), and the methods taught here price that dispute formally. The lesson also honours the shelf cross-reference: the statistical craft\u2019s deeper ground lives in the Mathematics shelf\u2019s statistics book \u2014 the prerequisite chip above names its first lesson \u2014 and this lesson stays at the political-method level: design, instruments, and the honesty standards.',
    },
    { kind: 'heading', text: 'The research cycle\u2019s five moves' },
    {
      kind: 'para',
      text: 'Every empirical study, however sophisticated, walks the same five moves. MOVE ONE \u2014 the question: a puzzle converted into an ANSWERABLE form (not \u201cis power bad?\u201d but \u201cdoes agency X shift council agendas?\u201d). MOVE TWO \u2014 the frame: concepts defined (what counts as \u201cshift\u201d?), hypotheses stated, variables named. MOVE THREE \u2014 the design: which cases, which sample, which instruments, measured how. MOVE FOUR \u2014 the evidence: collection and analysis. MOVE FIVE \u2014 the verdict: the claim stated with its GRADE and its limits. Figure 1 draws the cycle; its law is the lesson\u2019s spine.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The design-first law',
      text: 'The verdict\u2019s grade is fixed by the WEAKEST of the five moves. Thus, $\\text{claim grade} = \\min(\\text{all five moves})$ \u2014 the minimum over question, frame, design, evidence and verdict honesty. No volume of statistics repairs a broken design \u2014 which is why design, not analysis, is where research wins or loses.',
    },
    {
      kind: 'figure',
      caption: 'The research cycle\u2019s five moves: question, frame, design, evidence, verdict \u2014 a loop, not a line. The cycle\u2019s law: the verdict\u2019s grade is the weakest move\u2019s.',
      svg: pol1EFig1({ aria: 'Five stage boxes in a loop: question, frame, design, evidence, verdict; footnote: the verdict\u2019s grade is fixed by the weakest of the five moves.' }),
    },
    { kind: 'heading', text: 'Hypotheses and variables' },
    {
      kind: 'para',
      text: 'The frame move\u2019s grammar is the hypothesis-and-variable pair, and the exam papers test both. A HYPOTHESIS is a stated, testable expectation \u2014 \u201ccouncils with open calendar rules table more motions\u201d \u2014 never a vibe. A VARIABLE is the concept made measurable: the calendar rule\u2019s openness (coded by the rule\u2019s published criteria), the motion count (the year\u2019s tabled motions). The variables\u2019 GRAMMAR: the independent variable is the presumed cause, the dependent the presumed effect, and the control variables are the rivals held constant or measured out.',
    },
    {
      kind: 'para',
      text: 'The contingency frame is the grammar\u2019s simplest instrument: variables crossed, cells counted. Our own instance: three binary variables \u2014 calendar openness (open/closed), committee gatekeeping (strong/weak), motion rate (high/low) \u2014 cross into a 2\u00d72\u00d72 design of EIGHT cells. Each cell is a COMBINATION the design must either observe or explain the absence of. The exam\u2019s favourite error: reading cell counts as causal proof without the frame\u2019s controls.',
    },
    { kind: 'heading', text: 'The survey census: two fractions, two risks' },
    {
      kind: 'para',
      text: 'The survey is the behavioural era\u2019s workhorse, and its arithmetic prices its two characteristic risks. The SAMPLING FRACTION \u2014 the sample over the population \u2014 prices COVERAGE: our census samples 100 from 800, a fraction of 12.5%; the risk is sampling BIAS (who was left out of the frame?). The RESPONSE RATE \u2014 the usable responses over the sample \u2014 prices NON-RESPONSE: our 85 usable from 100 is an 85% rate; the risk is response BIAS (who among the sampled stayed silent, and do they differ from those who answered?). Figure 2 draws both bars; the two fractions price DIFFERENT risks, and a claim that quotes one fraction while ignoring the other has skipped its own audit.',
    },
    {
      kind: 'figure',
      caption: 'The survey census: 800 population, 100 sampled, 85 usable \u2014 the fraction (12.5%) prices coverage, the rate (85%) prices non-response. The two numbers price DIFFERENT risks.',
      svg: pol1EFig2({ aria: 'Three bars: population 800, sample 100, usable 85; footnote: the fraction prices coverage and the rate prices non-response.' }),
    },
    { kind: 'heading', text: 'Reliability against validity' },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'The two measure keys',
      text: 'A measure is RELIABLE when repeated applications agree (the consistency key) and VALID when it measures the construct it CLAIMS to measure (the truth key). Thus, $\\text{reliability} \\equiv \\text{consistency across repetitions} \\quad \\text{and} \\quad \\text{validity} \\equiv \\text{measuring the intended construct}$. The keys are independent: agreement can be perfect and the target wrong.',
    },
    {
      kind: 'para',
      text: 'The target diagram makes the distinction visible in one glance: a tight cluster on the bull is both; a tight cluster OFF the bull is reliable and invalid \u2014 agreement 0.9 aimed at the wrong construct; a scattered spray is neither. The lesson\u2019s standing example closes here: seat A\u2019s third face warned that a consistent measure of REPORTED satisfaction may reliably measure the shaped want rather than the real one \u2014 reliable, possibly invalid, exactly as the diagram\u2019s middle target shows. The instrument audit (Figure S2) runs three instruments against both keys.',
    },
    {
      kind: 'figure',
      caption: 'Reliability against validity on three targets: tight-on-bull (both keys green), tight-off-bull (reliable, invalid \u2014 the dangerous middle), and scattered (neither). Consistency toward the wrong target is how bad measures look good.',
      svg: pol1EFig3({ aria: 'Three target diagrams: a tight cluster on the bull, a tight cluster off the bull, and a scattered spray, with their verdicts beneath; footnote: reliability is consistency, validity is truth.' }),
    },
    { kind: 'heading', text: 'The methods portfolio' },
    {
      kind: 'para',
      text: 'The survey is one instrument among four the unit\u2019s register names. The SURVEY answers what many people say and do \u2014 coverage bought at depth\u2019s expense. The CASE STUDY answers how a thing works in THIS instance \u2014 depth bought at breadth\u2019s expense. The COMPARATIVE METHOD answers what varies ACROSS cases \u2014 pattern-finding bought at control\u2019s expense (comparing is not experimenting). The FORMAL MODEL answers what follows from stated premises \u2014 clarity bought at realism\u2019s expense. Figure 4 lays the portfolio; the design-first law applies to every row.',
    },
    {
      kind: 'para',
      text: 'The portfolio\u2019s law explains why the discipline\u2019s best work MIXES instruments by question, never by fashion. Seat A\u2019s three faces are the demonstration: the first face\u2019s roll-calls are survey-and-archive work; the second face\u2019s gate-tracing is case-study and comparative work; the third face\u2019s counterfactual wants need the converging-inference design that mixes all three. One instrument cannot price three layers \u2014 the design names which layer each instrument will price, and the verdict\u2019s grade is the weakest link\u2019s.',
    },
    {
      kind: 'derivation',
      title: 'Why design beats statistics in the grade race',
      statement: 'Claim: no analysis repairs a design\u2019s defect; the claim\u2019s grade is capped at the design\u2019s.',
      steps: [
        { label: 'The bias enters early', explanation: 'A sampling or measurement bias enters at the DESIGN move \u2014 before any data exist \u2014 and the collected numbers carry it invisibly.' },
        { label: 'Analysis cannot subtract bias', explanation: 'Statistical technique assumes the design\u2019s inputs are what they claim; no re-analysis un-biases a sample that missed the population.' },
        { label: 'The grade rule', explanation: 'Hence the claim\u2019s grade is capped at the weakest move: $\\text{grade} = \\min(\\text{all five})$ \\u2014 and the design is the move most biases enter.' },
      ],
      result: 'Hence design beats statistics in the grade race: the analysis multiplies the design\u2019s quality, never divides its defects. For example, the exam\u2019s one-line answer to \u201ccan a bigger sample fix a biased frame?\u201d is no \u2014 the bias scales with the sample.',
    },
    {
      kind: 'callout',
      tone: 'exam',
      title: 'Exam corner: the unit-2 register',
      text: 'UGC NET Political Science unit 2 (Research Methodology and Methods) asks the survey/case-study/comparative trio, hypothesis-variable grammar, the reliability-validity pair, and sampling arithmetic as standard numerics; CUET-UG asks the instruments as one-liners; UPSC case questions implicitly test the design-first law. The traps: treating reliability as sufficient (the middle target\u2019s trap), reading high response rates as bias immunity, and calling the comparative method experimental (comparing is not controlling).',
    },
    {
      kind: 'para',
      text: 'Summary, roman-wise: (i) the research cycle\u2019s five moves \u2014 question, frame, design, evidence, verdict \u2014 loop, and the verdict\u2019s grade is the weakest move\u2019s. (ii) Hypotheses are stated, testable expectations; variables are the concepts made measurable; the 2\u00d72\u00d72 frame holds eight cells. (iii) The sampling fraction prices coverage; the response rate prices non-response \u2014 two fractions, two different biases. (iv) Reliability is consistency, validity is truth, and the keys are independent. (v) The portfolio: survey, case study, comparative method, formal model \u2014 each answering its own question at its own cost. (vi) Design beats statistics in the grade race. (vii) The faces\u2019 dispute was the methods dispute \u2014 the chapter\u2019s first lesson is its last lesson\u2019s standing example.',
    },
    {
      kind: 'example',
      title: 'The instrument audit, one line per row',
      statement: 'Audit three instruments against the two keys: (a) a re-test agreement of 0.9 measuring the intended construct; (b) the same agreement measuring the shaped want; (c) free-form interview notes re-read differently each time.',
      steps: [
        '(a) Reliable \u2713, valid \u2713 \u2014 the good measure.',
        '(b) Reliable \u2713, valid \u2715 \u2014 seat A\u2019s third-face trap: consistently measuring the wrong thing.',
        '(c) Neither \u2014 no audit trail: the free-form read cannot be repeated, so the keys cannot even be tested.',
        'The audit\u2019s law: both keys green, or the measure\u2019s verdict is downgraded.',
      ],
    },
    { kind: 'heading', text: 'The five-move cycle, walked again' },
    {
      kind: 'para',
      text: 'The five-move cycle earns its keep only when one question is carried through all five moves, so the lesson walks it again with a political instance and holds the same question on the table from the first move to the last. The question: does turnout fall when polling day is a working day? Notice how much labour the first move already performs. The vague worry \u201cit is hard for working people to vote\u201d has been converted into an answerable form \u2014 a specified relation between a nameable cause (where polling day sits in the working week) and a nameable outcome (turnout). A vague question cannot carry a sharp design; the conversion is the move\u2019s whole labour, and the design-first law begins operating here, before a single datum exists.',
    },
    {
      kind: 'para',
      text: 'MOVE TWO states the frame: the hypothesis reads \u201cjurisdictions that hold polling on a working day record lower turnout than matched jurisdictions that hold it on a rest day\u201d \u2014 stated, testable, directional. The variables enter by name: the independent variable is the polling-day arrangement, the dependent variable is turnout, and the controls are the rivals (competitiveness of the race, compulsory-voting rules, urban density) that could mimic the effect. MOVE THREE chooses the design, and the choice is forced: no research ethics assigns polling days to jurisdictions, so the clean experiment is unavailable and the design turns comparative \u2014 jurisdictions matched on the control traits and compared on turnout, seat D\u2019s census logic applied to a single question. The weakest-move ledger already carries its first entry: matching will be imperfect, and the verdict must say so.',
    },
    {
      kind: 'para',
      text: 'MOVE FOUR gathers the evidence: turnout series across the matched set, the comparison run, the difference estimated with its uncertainty. MOVE FIVE states the verdict with its bounds, and the bounds are the honesty: \u201cturnout is plausibly lower where polling falls on a working day; the design cannot fully exclude the rival that jurisdictions choosing rest-day voting differ in civic culture; grade the association B and the causal claim C.\u201d The inference then feeds the next question \u2014 why does the gap persist: convenience alone, weaker mobilisation, or the information environment around a working-day poll? The cycle is iterative: the verdict is not a stop sign but the next question\u2019s raw material, and each pass around the loop tightens a variable, adds a control, or upgrades a design.',
    },
    {
      kind: 'para',
      text: 'The moves constrain each other in one direction only, and reading that constraint is the methods skill the exam tests. A vague question cannot carry a sharp design: \u201cis power bad?\u201d licenses no cases, no variables, no instruments \u2014 the design move inherits exactly the sharpness the question move supplies, and nothing more. An unoperationalised concept cannot enter a frame: until turnout becomes ballots cast over registered voters, no design can hold it steady. A design fixes what the evidence can show: a comparison matched on three traits licenses that comparison and no wider one, and no later cleverness widens it. And the evidence bounds the verdict: the claim may say no more than the design\u2019s warrant supports. The chain is unforgiving by construction \u2014 which is why the moves are taught as forward commitments, not a menu.',
    },
    {
      kind: 'callout',
      tone: 'insight',
      title: 'The spiral, not the circle',
      text: 'The moves are sequential but the cycle is a spiral: every verdict hands the next round a sharper question, a better-operationalised variable, or a design repaired at its weakest move. One pass rarely settles a political question; the discipline accumulates by the spiral\u2019s radius growing, not by single studies being final. The exam rewards answers that show the spiral \u2014 what THIS verdict makes the NEXT question answerable \u2014 over answers that recite the five moves as a memorised list.',
    },
    { kind: 'heading', text: 'Variables and hypotheses' },
    {
      kind: 'para',
      text: 'The frame move opens with a variable census, and the exam\u2019s grammar questions live here, so the census deserves its full statement. The INDEPENDENT variable is the presumed cause \u2014 the thing the design manipulates or, where manipulation is impossible, the thing cases are compared on. The DEPENDENT variable is the measured outcome, the thing the design records. CONTROL variables are the honest third parties: traits held fixed, matched, or measured out so they cannot masquerade as effects. The CONFOUNDING variable is the census\u2019s villain \u2014 the hidden third that corrupts both ends at once, causing the apparent cause and the apparent effect and thereby manufacturing an association along which no causal path runs. A wealthy council both publishes open calendars and produces more motions: openness and motion count ride together on resources, the confound, unless the design prices it.',
    },
    {
      kind: 'para',
      text: 'Operationalisation is the census\u2019s hinge: the rule that turns a concept into a measurable. Turnout as a concept is a disposition \u2014 the propensity of a polity\u2019s members to vote; as a measure it is ballots cast over registered voters, a ratio the official register supports. The operationalisation inherits every choice its denominator makes: registered voters excludes the unregistered, so the measure prices participation among the enrolled, not among the adult population \u2014 and a claim that says \u201cvoter participation\u201d while measuring registered-voter turnout has quietly narrowed its concept. Operationalisation is therefore not clerical work; it is where validity is first won or lost, because the measure\u2019s target is fixed at the moment the denominator is chosen. The exam\u2019s operationalisation items ask exactly this: name the measure, then name what the measure does NOT cover.',
    },
    {
      kind: 'callout',
      tone: 'definition',
      title: 'Operationalisation',
      text: 'Operationalisation is the conversion rule that turns a concept into a measurable: the concept states what to look for, the operationalisation states how to count it. Thus $\\text{operationalisation} = \\text{the counting rule a concept licenses}$. A concept without an operationalisation cannot enter a design; an operationalisation without a concept behind it counts something, but counts nothing political. The exam asks for the pair \u2014 concept and measure together \u2014 never the word alone.',
    },
    {
      kind: 'para',
      text: 'A hypothesis earns its place in the frame only if it carries three properties. It is STATED \u2014 written before the evidence is gathered, so confirmation cannot be arranged after the fact. It is TESTABLE \u2014 tied to observables through operationalisations, so the world can speak against it. It is DIRECTIONAL or honestly symmetric: it either predicts the direction (turnout lower under working-day polling) or declares a two-sided alternative, and the analysis matches the declaration. The exam\u2019s classic item hands out pseudo-hypotheses to reject: \u201cdemocracy is good for growth\u201d (unoperationalised as written), \u201cpolitics is everywhere and always about power\u201d (unfalsifiable \u2014 what observation could speak against it?), \u201cwe expect to find something interesting\u201d (stated nowhere, testable as nothing). The failures repeat the lesson\u2019s law: the frame\u2019s quality caps the verdict\u2019s grade.',
    },
    {
      kind: 'para',
      text: 'The hypothesis grammar runs on a pair. The NULL hypothesis states no difference and no association \u2014 in symbols, $H_0$: turnout does not differ between working-day and rest-day polling; the ALTERNATIVE, $H_A$, states the expected relation \u2014 turnout is lower under working-day polling. The design\u2019s evidence speaks against the null and never proves the alternative outright: empirical inference is organised as refutation, and that organisation is Karl Popper\u2019s demarcation line made method. A claim that no observation could refute \u2014 a theory that absorbs every possible result as confirmation \u2014 is not an empirical claim at all, and no quantity of data can promote it into one. Falsifiability is the line between the empirical and the dogmatic, and the exam phrases it as a demand: state what observation WOULD count against the claim. A hypothesis with no answer is not a hypothesis; it is a creed.',
    },
    {
      kind: 'example',
      title: 'Worked instance: from concept to measure',
      steps: [
        'Concept: \u201cpolitical participation\u201d \u2014 too broad to count; it spans voting, campaigning, contacting officials, protesting and membership.',
        'Narrow the concept: electoral participation in one council election \u2014 a slice the design can actually hold still.',
        'Operationalise: turnout = ballots cast over registered voters, read from the official register \u2014 and name what the denominator excludes (the unregistered).',
        'State the pair: the null \u2014 no turnout difference between working-day and rest-day polling; the alternative \u2014 turnout is lower under working-day polling.',
        'Audit the pair: does the measure span the concept it claims? That question is validity \u2014 previewed here, priced in the closing section.',
      ],
    },
    { kind: 'heading', text: 'The designs\u2019 portfolio' },
    {
      kind: 'para',
      text: 'The portfolio\u2019s cleanest causal instrument is the EXPERIMENTAL design: cases randomly assigned to treatment and comparison, everything else balanced by the randomisation itself. What it buys is the strongest causal warrant in the portfolio \u2014 the only design where rival explanations are broken by assignment rather than argued away \u2014 and what it costs is scope: political science rarely gets to assign presidencies, constitutions or polling days, and the laboratory\u2019s smallness travels badly to the system level. The QUASI-EXPERIMENTAL design is the honest compromise: assignment by circumstance \u2014 a boundary redrawn, a rule adopted in one province and not its neighbour, a natural experiment nobody designed. The circumstance does part of the randomisation\u2019s work; the warrant is real but must be argued case by case, and the verdict grades it a notch below the experiment\u2019s.',
    },
    {
      kind: 'para',
      text: 'The COMPARATIVE design compares systems on matched traits \u2014 seat D\u2019s census logic made operational: hold the context constant by selection, vary the factor of interest, read the difference. It buys pattern-finding across real systems at a scale no experiment reaches; it costs control, because matched systems are never twins and the unmatched residue travels with the comparison. The CASE STUDY goes the other way: depth on one unit \u2014 the gates traced, the sequence reconstructed, the mechanism shown working in THIS instance. It buys the mechanism and the narrative texture that averages dissolve; it costs breadth, because the single case cannot say how often the mechanism fires elsewhere. The two are complements, not rivals: the case study finds the mechanism, the comparison tests its reach, and the design names which layer each will price.',
    },
    {
      kind: 'para',
      text: 'The SURVEY buys breadth: questions put to a sample standing for a population, and the pinned census rides here in full \u2014 population 800, sample 100 drawn, a sampling fraction of 12.5%; 85 usable responses returned, a response rate of 85%. Two fractions, two risks \u2014 priced in the survey\u2019s own section above. What the survey buys is coverage: what many people say and do. What it costs is depth: a questionnaire records that an attitude exists and how strongly, but not how it was assembled. ETHNOGRAPHY buys the depth back \u2014 immersion in the setting, participation observed from inside, the meaning of acts recovered where questionnaires only mark them \u2014 at the cost of breadth and standardisation alike. CONTENT ANALYSIS sits between: texts coded and counted, qualitative material made countable, at the price of a coding manual \u2014 without which two coders count different things.',
    },
    {
      kind: 'para',
      text: 'The ledger discipline is the section\u2019s exam yield: for every design, state what it buys and what it costs, because the verdict\u2019s grade inherits the trade. The experiment buys causal warrant at scope\u2019s expense; the quasi-experiment buys argued warrant at elegance\u2019s expense; the comparison buys pattern at control\u2019s expense; the case study buys mechanism at breadth\u2019s expense; the survey buys coverage at depth\u2019s expense; ethnography buys meaning at standardisation\u2019s expense; content analysis buys countability at the manual\u2019s expense. No row dominates another: the design-first law does not rank the instruments, it MATCHES them to questions. Figure 4 lays the portfolio the earlier section introduced; the designs added here extend the rows without changing the law.',
    },
    {
      kind: 'figure',
      caption: 'The methods portfolio: survey, case study, comparative method and formal model \u2014 the question each answers and the trade each accepts. The portfolio\u2019s law: no instrument answers every question; the design names which instrument prices which layer.',
      svg: pol1EFig4({ aria: 'Four rows of the methods portfolio: survey, case study, comparative method and formal model, each with the question it answers and the cost it accepts.' }),
    },
    {
      kind: 'para',
      text: 'The portfolio also closes the chapter\u2019s cross-references, and the seams now show as design choices. Seat A\u2019s faces posed evidence demands no single design could meet \u2014 the first face countable, the second face traceable, the third face inferential \u2014 and the portfolio answers with a pairing, not an instrument. Seat B\u2019s authority beliefs are survey material; seat C\u2019s state forms are comparative and case-study material; seat D\u2019s approaches census is a content analysis of the discipline\u2019s own texts. The designs\u2019 portfolio is therefore not a list to memorise but a matcher to run: question first, then the design whose buys and costs fit it. The exam\u2019s matching items are this section compressed \u2014 and the honest answer names the cost as well as the fit.',
    },
    { kind: 'heading', text: 'Sampling and the catastrophe of 1936' },
    {
      kind: 'para',
      text: 'Probability sampling is the frame\u2019s honest branch: every unit\u2019s chance of entering the sample is known, so the sample\u2019s relation to the population is arithmetic rather than hope. SIMPLE RANDOM sampling gives every unit an equal chance \u2014 the purest protocol, and rarely the cheapest. SYSTEMATIC sampling takes every k-th unit down the frame \u2014 near-equal chances with one caution: a frame ordered with a hidden cycle can synchronise with k and warp the sample. STRATIFIED sampling splits the population into strata that matter \u2014 regions, sizes, types \u2014 and samples within each: the frame\u2019s insurance, guaranteeing small groups a seat the raw draw might deny them. CLUSTER sampling draws the clusters first \u2014 districts, precincts \u2014 and then units within them: cheap where unit lists do not exist, at the price of clustered error. Each protocol answers one question differently: what does the frame promise the inference?',
    },
    {
      kind: 'para',
      text: 'Non-probability sampling abandons the known-chance guarantee, and each of its forms imports a nameable bias. CONVENIENCE sampling takes whoever is easiest to reach: the bias of accessibility \u2014 the sample mirrors the reachable, not the population. SNOWBALL sampling recruits through referrals, each respondent naming the next: indispensable where the population hides, and biased toward the connected, because the lonely and the peripheral are never reached to refer anyone. QUOTA sampling fills preset categories with whatever bodies arrive: it fixes the sample\u2019s shape but not the selection inside each cell, so the bias rides within the quota. PURPOSIVE sampling hand-picks cases for their knowledge: right for case-study depth, wrong for any claim about prevalence. None of these is illegitimate; each changes what the sample can support, and the honest design states which bias it has accepted.',
    },
    {
      kind: 'para',
      text: 'All of this runs on an object the discussion has used but not yet named: the SAMPLING FRAME, the list from which the sample is actually drawn \u2014 the electoral register, the telephone directory, the council\u2019s roll of households. The frame stands between the population and the sample, and every probability promise is a promise about the frame: equal chances of selection are equal only among the listed. The frame\u2019s failure mode is coverage error \u2014 members of the true population absent from the list, or non-members present on it \u2014 and no protocol inside the frame can repair a frame that misses the population. Hence the audit order the coming catastrophe fixed: name the frame first, price its coverage, and only then read the sampling arithmetic \u2014 the fraction\u2019s honesty depends on the list\u2019s honesty.',
    },
    {
      kind: 'para',
      text: 'The catastrophe that founded modern polling is the Literary Digest\u2019s 1936 straw vote, and the exam owns its facts exactly. The Digest polled the 1936 US presidential election with about 10 million ballots sent out and about 2.4 million returned \u2014 the largest poll ever run to that date \u2014 and on that mountain of returns it predicted a Landon landslide by almost 20 points. The actual result ran the other way: Roosevelt carried 46 of 48 states and took 523 of 531 electoral votes. Size did not save the poll, because size multiplies bias rather than dividing it \u2014 the design-first law\u2019s oldest public demonstration. The Digest\u2019s frame leaned on automobile registrations and telephone directories, and depression-era ownership of both skewed rich: the sample was drawn from a population the economy had already sorted.',
    },
    {
      kind: 'para',
      text: 'The frame was only the first half of the failure. The 2.4 million who chose to answer skewed further: response was voluntary, the disaffected answered more readily than the contented, and so the returns piled a self-selection bias on top of the coverage bias. Two biases, both invisible from inside the dataset \u2014 the returns looked like the country to any analysis that trusted them. The lesson founded modern polling: probability frames with known chances, and non-response treated as a bias in its own right rather than a footnote. The pinned census runs the same audit in miniature \u2014 the 12.5% fraction prices the frame, the 85% response rate prices the silence \u2014 and the exam\u2019s sampling questions are this history compressed into arithmetic.',
    },
    {
      kind: 'callout',
      tone: 'historical',
      title: 'The two biases of 1936: frame and non-response',
      text: 'The Digest\u2019s failure was two biases composed, and naming each is the exam\u2019s task. FRAME BIAS: the list \u2014 automobile registrations and telephone directories \u2014 over-represented the affluent in a depression year, so the population the frame could reach was wrong before any ballot was answered. NON-RESPONSE BIAS: of the about 10 million ballots sent and about 2.4 million returned, the answering minority selected itself \u2014 the volunteers differed from the silent. Either bias alone would have bent the prediction; composed, they produced a landslide forecast for a candidate who carried 46 of 48 states. Modern polling\u2019s founding rule follows: audit the frame, then audit the silence \u2014 the pinned census\u2019s two fractions, writ large.',
    },
    { kind: 'heading', text: 'Reliability, validity, ethics' },
    {
      kind: 'para',
      text: 'Reliability\u2019s kinds answer the consistency question at three levels. TEST-RETEST reliability applies the same instrument to the same unit across time and asks for close agreement \u2014 the pinned instance\u2019s 0.9 re-test agreement lives here. INTER-RATER reliability puts two coders on the same material and asks whether they agree \u2014 the coding manual\u2019s dividend, and the reason content analysis without a manual cannot even be tested for reliability. INTERNAL CONSISTENCY asks whether the instrument\u2019s items hang together \u2014 whether the several questions meant to tap one construct move as one, a property summarised since Cronbach\u2019s 1951 alpha. The kinds are siblings, not substitutes: an instrument can pass one level and fail another, and the audit names WHICH reliability is claimed before any agreement figure is quoted.',
    },
    {
      kind: 'para',
      text: 'Validity\u2019s kinds answer the truth question at several doors, and the exam expects the doors named separately. FACE validity: the measure looks right on its face \u2014 the weakest warrant, worth exactly what it says. CONTENT validity: the measure spans the concept \u2014 the items cover the construct\u2019s breadth, not one corner of it. CRITERION validity: the measure tracks the outcome it should track. CONSTRUCT validity: the measure behaves as the theory says it should \u2014 rising and falling where the theory predicts. INTERNAL validity: the causal warrant inside the design \u2014 did the effect run through the claimed channel, or did a confound drive it? EXTERNAL validity: the finding travels beyond the sample. The doors are cumulative checkpoints, not alternatives: a study can pass several and fail the next, and the verdict grades the weakest door.',
    },
    {
      kind: 'para',
      text: 'The pinned instance shows why the two audits cannot substitute for one another: an instrument with 0.9 re-test agreement can still target the wrong construct \u2014 reliable AND invalid at once, consistency aimed at the wrong bull. The archer\u2019s four targets lay the whole grid out: a tight cluster on the bull (agreement and aim together \u2014 the instrument works), a tight cluster off the bull (agreement 0.9, wrong construct \u2014 the pinned case), a wide cluster centred on the bull (aim true, hands shaking \u2014 validity\u2019s hope ruined by noise), and a wide cluster off the bull (noise plus bias, the worst cell). Reliability without validity is precise error; validity without reliability is a truth the instrument cannot repeat; and the four cells, not two, are the audit\u2019s full map.',
    },
    {
      kind: 'figure',
      caption: 'The archer\u2019s four targets: reliability and validity as the archer\u2019s cluster pattern \u2014 tight or wide (consistency) crossed with on or off the bull (truth). The pinned instance, re-test agreement 0.9 aimed at the wrong construct, sits in the second target: reliable, still invalid. All four cells exist, and both audits must pass.',
      svg: pol1EFig5({ aria: 'Four archery targets showing the reliability and validity cells: a tight cluster on the bullseye, a tight cluster off-centre, a wide cluster centred on the bullseye, and a wide cluster off-centre, each with its verdict beneath.' }),
    },
    {
      kind: 'para',
      text: 'Ethics closes the lesson because method without consent is not method but extraction. INFORMED CONSENT: respondents know what the study asks, that participation is voluntary, and what their answers will be used for \u2014 consent obtained under pressure is not consent. ANONYMITY and the CONFIDENTIALITY REGISTER: either identities are never recorded, or they are held in a register bound to confidentiality \u2014 and the design states which, because the two promises differ. The DUTY TO PUBLISH ENOUGH METHOD FOR REPLICATION: instruments, coding manuals, sampling frames and response handling enter the public record, so another team can re-run the study and audit both keys. The PUBLIC-DATA REGISTER\u2019S obligations extend the same duty to the archive: data deposited with documentation, or the replication promise fails at the shelf. Ethics here is not decoration; it is the replication economy\u2019s operating condition.',
    },
    {
      kind: 'para',
      text: 'The three registers \u2014 reliability\u2019s kinds, validity\u2019s kinds, the ethics duties \u2014 are the lesson\u2019s closing audit, and the exam draws its hardest items from the boundaries between them. The recurring confusions: inter-rater agreement quoted as validity (two coders can agree precisely on the wrong construct \u2014 the manual\u2019s precision is not its truth); internal consistency quoted as test-retest (items hanging together says nothing about stability across time); consent quoted as anonymity (a respondent can consent to a study and still be exposed by a careless register). Every confusion is the same error \u2014 one key\u2019s evidence offered for another\u2019s audit \u2014 and the audit\u2019s law stands over the whole closing section: both keys green, or the verdict is downgraded.',
    },
    {
      kind: 'quiz',
      
    kind: 'quiz',
    title: 'Unit 2: Research Methodology and Methods \u2014 five questions',
    items: [
{
        q: 'The design-first law states that the verdict\u2019s grade is',
        options: [
'fixed by the WEAKEST of the five moves \u2014 question, frame, design, evidence, verdict honesty',
'raised by larger samples',
'the maximum of the five moves\u2019 grades',
'determined by the statistical software used',
'set by the funder\u2019s requirements',
      ],
        answer: 0,
        explain: 'The weakest-move rule: no analysis repairs a broken design, so the claim\u2019s grade is the minimum across the moves. Bigger samples (0) scale the design\u2019s bias, never divide it.',
      },
{
        q: 'A survey samples 100 from a population of 800 and obtains 85 usable responses. The sampling fraction and the response rate are, respectively',
        options: [
'8% and 85%',
'12.5% and 85%',
'12.5% and 15%',
'85% and 12.5%',
'100% and 85%',
      ],
        answer: 1,
        explain: 'Fraction = 100/800 = 12.5% (coverage); rate = 85/100 = 85% (non-response). Option (2) mistakes the non-response share (15%) for the rate; (3) swaps the two; (1) divides wrongly.',
      },
{
        q: 'An instrument whose repeated applications agree perfectly but measure the WRONG construct is',
        options: [
'both reliable and valid',
'valid but unreliable',
'reliable but invalid \u2014 the dangerous middle target',
'neither reliable nor valid',
'automatically valid by agreement',
      ],
        answer: 2,
        explain: 'Reliability is consistency; validity is truth \u2014 and the keys are independent. The tight-cluster-off-the-bull is exactly the case: agreement 0.9, wrong construct.',
      },
{
        q: 'The comparative method\u2019s honest trade-off is',
        options: [
'breadth at depth\u2019s expense',
'clarity at realism\u2019s expense',
'depth at breadth\u2019s expense',
'pattern-finding at control\u2019s expense \u2014 comparing is not experimenting',
'consistency at truth\u2019s expense',
      ],
        answer: 3,
        explain: 'Comparing cases finds patterns but cannot hold conditions fixed the way an experiment does. Breadth-at-depth (0) is the survey\u2019s trade; clarity-at-realism (2) is the formal model\u2019s; depth-at-breadth (3) is the case study\u2019s.',
      },
{
        q: 'In the 2\u00d72\u00d72 contingency frame (calendar openness \u00d7 gatekeeping \u00d7 motion rate), the number of cells is',
        options: [
'6 (the three variables added)',
'2 (the frame\u2019s two sides)',
'12 \u2014 three variables at four levels',
'undefined until the data arrive',
'8 \u2014 each variable\u2019s two levels multiply',
      ],
        answer: 4,
        explain: 'Binary variables MULTIPLY: 2 \u00d7 2 \u00d7 2 = 8 cells, each a combination the design must observe or explain the absence of. Adding (0) confuses the frame\u2019s grammar.',
      }
  ],
    },
    {
      kind: 'exercises',
    title: 'Unit 2: Research Methodology and Methods \u2014 exercise set',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Name the research cycle\u2019s five moves in order.',
            solution: [
              'Sol. The cycle\u2019s spine.',
              'Question \u2192 frame \u2192 design \u2192 evidence \u2192 verdict \u2014 a loop, not a line.',
              'The verdict feeds the next cycle\u2019s question.',
            ],
            answer: 'Question, frame, design, evidence, verdict.',
          },
          {
            q: 'Define reliability and validity in one line each, and state whether they are independent.',
            solution: [
              'Sol. The two measure keys.',
              'Reliability: repeated applications agree (consistency).',
              'Validity: the measure captures the construct it claims (truth).',
              'They are independent \u2014 agreement can aim at the wrong target.',
            ],
            answer: 'Consistency; truth; independent.',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A hypothesis says \u201copen calendar rules raise motion counts\u201d. Name the independent variable, the dependent variable, and one control variable worth measuring.',
            solution: [
              'Sol. The frame\u2019s grammar.',
              'Independent: the calendar rule\u2019s openness (the presumed cause).',
              'Dependent: the year\u2019s tabled motion count (the presumed effect).',
              'Control candidates: council size, issue salience, committee resources \u2014 the rivals that could mimic the effect.',
            ],
            answer: 'Openness (IV); motion count (DV); size/salience as controls.',
          },
          {
            q: 'Compute the sampling fraction for a survey of 120 drawn from 960, and the response rate if 102 respond.',
            solution: [
              'Sol. Two fractions.',
              'Fraction: $120 \\div 960 = 12.5\\%$.',
              'Response rate: $102 \\div 120 = 85\\%$.',
              'Same numbers as the chapter\u2019s census \u2014 the fractions, not the totals, price the risks.',
            ],
            answer: '12.5%; 85%.',
            figures: [
              {
                caption: 'The 1936 catastrophe composed: frame bias and non-response bias multiply into a 20-point wrong forecast \u2014 size (about 10 million ballots, about 2.4 million back) saved nothing, because the fractions\u2019 risks compose.',
                svg: pol1ESol3({ aria: 'Two bias panels composing: frame bias from the automobile and telephone lists skewing rich, non-response bias from 2.4 million self-selected returns out of 10 million ballots; arrows compose into a Landon landslide predicted by almost 20 points beside the actual result Roosevelt 46 of 48 states and 523 of 531 electoral votes; footnote: size multiplies bias rather than dividing it.' }),
              },
            ],
          },
          {
            q: 'Match each to its instrument: (a) \u201chow does this committee actually gatekeep?\u201d; (b) \u201cwhat follows from the premises of rational choice?\u201d; (c) \u201cwhat do 1,200 respondents report?\u201d; (d) \u201cwhat varies across four councils?\u201d',
            solution: [
              'Sol. The portfolio\u2019s four rows.',
              '(a) Case study \u2014 depth in one instance.',
              '(b) Formal model \u2014 consequences of premises.',
              '(c) Survey \u2014 what many report.',
              '(d) Comparative method \u2014 variation across cases.',
            ],
            answer: '(a) case study; (b) formal model; (c) survey; (d) comparative.',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'A claim rests on an 85% response rate, but the 15% non-respondents were disproportionately from one district. Name the risk, the fraction that did NOT price it, and the repair.',
            solution: [
              'Sol. The response-bias diagnosis.',
              'The risk: RESPONSE BIAS \u2014 the silent district\u2019s voice is missing.',
              'The fraction that did not price it: the SAMPLING fraction (12.5% coverage) \u2014 coverage was fine; the silence came later.',
              'The repair: compare respondent and non-respondent profiles; re-weight or re-collect in the silent district.',
            ],
            answer: 'Response bias; the sampling fraction did not price it; profile-compare and re-collect.',
            figures: [
              {
                caption: 'The survey census priced as two risks: the 12.5% fraction guards coverage, the 85% rate guards non-response \u2014 the claim\u2019s audit needs BOTH fractions, and only the design memo can name which bias bit.',
                svg: pol1ESol1({ aria: 'Two census cards: coverage with fraction 100 over 800 at 12.5 percent and the risk sampling bias asking who was left out; non-response with rate 85 over 100 at 85 percent and the risk response bias asking who stayed silent; footnote: the two biases compose and the claim grade is the worse of the two.' }),
              },
            ],
          },
          {
            q: 'Build the 2\u00d72\u00d72 frame\u2019s eight cells by naming one combination per cell (openness \u00d7 gatekeeping \u00d7 rate) for at least four cells.',
            solution: [
              'Sol. The grammar\u2019s cells.',
              'Cell (open, weak, high): the design\u2019s predicted high-rate cell.',
              'Cell (open, strong, low): the puzzle cell \u2014 openness defeated by gatekeeping.',
              'Cell (closed, weak, low): the no-demand cell \u2014 neither gate ever opened.',
              'Cell (closed, strong, high): the anomaly cell \u2014 motions arriving despite both gates.',
              'Each cell is a combination to observe or explain \u2014 the frame\u2019s full grammar.',
            ],
            answer: 'Eight cells; at least the predicted, puzzle, no-demand and anomaly cells named.',
          },
          {
            q: 'Why does the comparative method NOT establish causation the way an experiment does? State the missing element.',
            solution: [
              'Sol. The control gap.',
              'An experiment HOLDS everything constant except the manipulated variable.',
              'The comparative method observes cases that differ in many ways at once \u2014 the variation is found, not imposed.',
              'The missing element is CONTROL: rival explanations travel with the comparison unless the design explicitly prices them.',
            ],
            answer: 'Control \u2014 comparing is not controlling.',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'Audit three instruments against both keys (as in the chapter\u2019s table) and state the verdict for each.',
            solution: [
              'Sol. The audit table.',
              'Agreement 0.9 on the intended construct: reliable \u2713, valid \u2713 \u2014 the good measure.',
              'Agreement 0.9 on the shaped want: reliable \u2713, valid \u2715 \u2014 seat A\u2019s trap; downgrade.',
              'Free-form notes re-read differently: neither test possible \u2014 no audit trail; unusable.',
              'Both keys green, or the verdict is downgraded \u2014 the audit\u2019s law.',
            ],
            answer: 'Green/green; green/cross; untestable \u2014 downgraded accordingly.',
            figures: [
              {
                caption: 'The measure audit: three instruments against reliability and validity, with the third-face trap in the middle row.',
                svg: pol1ESol2({ aria: 'An audit table: three instruments against the two keys with verdicts; footnote: both keys must be green.' }),
              },
            ],
          },
          {
            q: 'The chapter\u2019s three faces as a design problem: which INSTRUMENT from the portfolio would you pair with each face, and why is one instrument insufficient?',
            solution: [
              'Sol. The portfolio against the layers.',
              'First face: the survey and the archive \u2014 the decisions are countable.',
              'Second face: the case study and the comparative trace \u2014 the gates are institutional narratives.',
              'Third face: no single instrument \u2014 the counterfactual want needs converging inference (surveys, texts, natural experiments).',
              'One instrument is insufficient because the faces\u2019 evidence sits on three different layers \u2014 the portfolio\u2019s law.',
            ],
            answer: 'Survey-archive, case-comparative, converging mix \u2014 one instrument cannot price three layers.',
          },
          {
            q: 'A colleague says \u201cthe sample was random, so the finding is valid\u201d. Name the two keys the sentence conflates and the missing third question.',
            solution: [
              'Sol. The conflation.',
              'Randomness supports RELIABILITY\u2019s cousin (representative sampling) \u2014 not VALIDITY (measuring the right construct).',
              'The two keys conflated: consistency-of-selection versus truth-of-measurement.',
              'The missing third question: does the INSTRUMENT (the question wording, the coding) capture the construct? Random selection cannot fix a bad instrument.',
            ],
            answer: 'Sampling randomness is not validity; the instrument\u2019s truth is a separate audit.',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Design the mixed-instrument study of council agenda bias: name two instruments, the layer each prices, and the design\u2019s weakest link.',
            solution: [
              'Sol. The design and its honest cap.',
              'Instrument one: the committee-calendar archive (a second-face case trace \u2014 which filings died).',
              'Instrument two: the resident survey with the unprompted-agenda question (pricing what concerns are ever FORMULATED \u2014 the third face\u2019s converging probe).',
              'The layers priced: the second face directly, the third face inferentially.',
              'The weakest link: the third face\u2019s inference \u2014 so the verdict\u2019s grade is C-grade on the third-face claim, honestly stated.',
            ],
            answer: 'Archive + survey; the third-face inference caps the grade \u2014 stated honestly.',
          },
          {
            q: 'Reconstruct how the chapter\u2019s five lessons each CONTRIBUTED a move to the research cycle \u2014 one sentence per lesson.',
            solution: [
              'Sol. The chapter as a methods course.',
              'Seat A\u2019s faces supplied the QUESTION grammar: what evidence each layer demands.',
              'Seat B\u2019s chain supplied the FRAME: authority and legitimacy as measurable beliefs.',
              'Seat C\u2019s quartet supplied the CASE definition: the state as the unit of analysis.',
              'Seat D\u2019s census supplied the PORTFOLIO: which approach licenses which question.',
              'This lesson supplies the DESIGN discipline that binds all four \u2014 the cycle\u2019s grammar, now owned.',
            ],
            answer: 'Question, frame, case, portfolio, design \u2014 five lessons, five moves.',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'A team reports: \u201cour 90%-response survey of a random sample proves citizens are satisfied.\u201d Write the full audit: the two keys, the third-face caveat, and the verdict\u2019s grade with its reason.',
            solution: [
              'Sol. The full audit.',
              'Key one (reliability/coverage): a random sample with 90% response prices coverage and non-response well \u2014 the sampling ledger is green.',
              'Key two (validity): what INSTRUMENT measured \u201csatisfaction\u201d? If the instrument records reported satisfaction, it may reliably measure the SHAPED want \u2014 seat A\u2019s third-face caveat \u2014 so validity is unproven, not disproven.',
              'The caveat: the third face makes \u201creported satisfaction\u201d a contested proxy for the real want.',
              'The verdict\u2019s grade: B on the coverage claim, C on the satisfaction claim \u2014 the weakest link governs, and the honest report states both grades.',
            ],
            answer: 'Coverage green; satisfaction C-grade pending the validity audit \u2014 both grades stated.',
          },
          {
            q: 'Prove that the design-first law and seat A\u2019s three faces are the same principle at two levels, and state the principle\u2019s one-sentence name.',
            solution: [
              'Sol. The same principle, two levels.',
              'Seat A\u2019s lesson: each face\u2019s claim is only as strong as its evidence \u2014 the roll-call, the calendar, the counterfactual.',
              'This lesson\u2019s law: the verdict is only as strong as the weakest move.',
              'Both are the same rule \u2014 CLAIMS INHERIT THE GRADE OF THEIR WEAKEST EVIDENCE \u2014 applied to layers of theory (faces) and stages of method (moves).',
              'The name: the weakest-evidence principle \u2014 the discipline\u2019s honesty in one sentence.',
            ],
            answer: 'The weakest-evidence principle \u2014 one rule over faces and moves alike.',
          },
        ],
      },
    ],
    },
  ],
}


export const chapter1: Chapter = {
  number: 1,
  slug: 'what-is-politics',
  title: 'What Is Politics?',
  summary:
    'The discipline’s first question answered in five lessons: power’s three faces (Dahl 1957, Bachrach-Baratz 1962, Lukes 1974, the island-council ledger); authority and legitimacy (Weber’s triad with the routinisation deposits, Lipset’s two-key quadrant, the Tobar/Stimson/Estrada recognition doctrines, the three conversion failures); the state and sovereignty (the Montevideo quartet 1933/1934, the UN membership ladder 51-to-193 with South Sudan the 193rd on 14 July 2011, Austin 1832 against the pluralists, the Kosovo recognition ledger, the Constituent Assembly’s census with the partition’s seat waterfall 389-−90-299); the approaches’ census (normative-institutional-behavioural-post-behavioural; Lasswell 1936, Easton 1965 and the 1969 Credo, Rawls 1971 and Nozick 1974); and the research craft the UGC-NET unit-2 register hosts verbatim (the five-move cycle, the 800/100/12.5%/85% survey census, the Literary Digest 1936 catastrophe, reliability against validity, Cronbach’s alpha 1951).',
  status: 'complete',
  lessons: [lessonPol1A, lessonPol1B, lessonPol1C, lessonPol1D, lessonPol1E],
}
