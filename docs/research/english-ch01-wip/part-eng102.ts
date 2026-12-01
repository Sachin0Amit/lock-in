import type { Lesson } from '../../../src/data/library/types'
import type { Block } from '../../../src/data/library/types'

/* ==================================================================
 * English \u2014 chapter 1 "The Ladder and the Basics" \u2014 seat 1.2.
 *
 * Lesson 1.2 'Where the Reader Starts' \u2014 the placement lesson: the
 * can-do self-test against the CEFR descriptors, the two placement
 * traps (the false ceiling and the false floor), the placement
 * instruments (the self-test, the IELTS overall band as evidence, the
 * Cambridge ladder), the borderline honesty of 6.5 on the B2/C1
 * border, and the guided-learning-hours clock that promises nothing.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass \u2014 the CEFR
 * can-do descriptors (coe.int), the IELTS scoring page and the
 * IELTS-and-the-CEFR reference mapping (ielts.org), the Cambridge
 * guided-learning-hours table and the A2 Key / B1 Preliminary /
 * B2 First / C1 Advanced / C2 Proficiency ladder
 * (cambridgeenglish.org), Murphy's English Grammar in Use 5e
 * ('for intermediate learners'). Every number printed below comes
 * from the lesson spec's PINNED NUMBERS list; nothing is invented.
 * STUDY-NEVER-REPRODUCE absolute: every descriptor paraphrase,
 * figure, quiz item and exercise below is OUR OWN wording.
 *
 * Self-contained seat file: own palette (c11b \u2014 the same 14 hexes as
 * seat 1.1), own font constant (f11b), own SVG helpers (eng1B*),
 * own figure functions. One export: lessonEng102.
 * ================================================================== */

/* ------------------------------------------------------------------ */
/* palette + font \u2014 the exact 14-hex house palette of seat 1.1         */
/* ------------------------------------------------------------------ */
const c11b = {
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
const f11b = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ------------------------------------------------------------------ */
/* SVG helpers \u2014 same shapes as seat 1.1's header, eng1B-prefixed      */
/* ------------------------------------------------------------------ */
const eng1BTxt = (x: number, y: number, s: string, size = 13, color = c11b.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11b}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

const eng1BBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

const eng1BRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

const eng1BLine = (x1: number, y1: number, x2: number, y2: number, color = c11b.ink, w = 1.5): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>`

const eng1BDot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`

const eng1BArrow = (x1: number, y1: number, x2: number, y2: number, color = c11b.amber, w = 2): string => {
  const ang = Math.atan2(y2 - y1, x2 - x1)
  const h = 9
  const a = 0.46
  const p1x = x2 - h * Math.cos(ang - a)
  const p1y = y2 - h * Math.sin(ang - a)
  const p2x = x2 - h * Math.cos(ang + a)
  const p2y = y2 - h * Math.sin(ang + a)
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1x.toFixed(1)},${p1y.toFixed(1)} ${p2x.toFixed(1)},${p2y.toFixed(1)}" fill="${color}"/>`
}

const eng1BSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* ------------------------------------------------------------------ */
/* figure functions \u2014 four body figures + four solution figures        */
/* ------------------------------------------------------------------ */

/* F1 \u2014 the self-test decision tree: six paraphrased can-do rows, C2 to
 * A1, the downward scan arrow, and the arrow law: stop at the first
 * fully owned row \u2014 that row is the placement. */
const selfTestTreeSvg = (): string => {
  const rows: Array<[string, string, string, string, string]> = [
    ['C2', 'nearly everything heard or read comes with ease;', 'arguments rebuilt; finer shades kept in play', c11b.panel2, c11b.orange],
    ['C1', 'long, demanding texts; meaning under the surface;', 'the language flexed for study, work, social life', c11b.panel2, c11b.orange],
    ['B2', 'complex arguments, concrete or abstract, held;', 'talk with fluent users, strain on neither side', c11b.panel, c11b.amber],
    ['B1', 'the main points of clear, everyday input;', 'travel handled; opinions given with reasons', c11b.panel, c11b.amber],
    ['A2', 'routine exchanges on familiar matters;', 'background and immediate needs described simply', c11b.panel, c11b.teal],
    ['A1', 'self-introduction and simple personal questions,', 'while the other side speaks slowly and helps', c11b.panel, c11b.teal],
  ]
  const parts: string[] = []
  rows.forEach((r, i) => {
    const y = 16 + i * 64
    parts.push(eng1BBox(20, y, 400, 56, r[3], r[4], 8))
    parts.push(eng1BTxt(52, y + 35, r[0], 14.5, c11b.ink, 'middle', '700'))
    parts.push(eng1BTxt(88, y + 23, r[1], 11.5, c11b.ink, 'start'))
    parts.push(eng1BTxt(88, y + 43, r[2], 11.5, c11b.mid, 'start'))
  })
  parts.push(eng1BArrow(440, 24, 440, 380, c11b.teal, 2.5))
  parts.push(eng1BBox(470, 40, 150, 64, c11b.paper, c11b.teal, 8))
  parts.push(eng1BTxt(545, 62, 'THE SCAN', 12, c11b.tealInk, 'middle', '700'))
  parts.push(eng1BTxt(545, 80, 'read the rows', 11, c11b.ink))
  parts.push(eng1BTxt(545, 95, 'top to bottom', 11, c11b.ink))
  parts.push(eng1BBox(470, 140, 150, 64, c11b.paper, c11b.teal, 8))
  parts.push(eng1BTxt(545, 162, 'THE TICK', 12, c11b.tealInk, 'middle', '700'))
  parts.push(eng1BTxt(545, 180, 'tick only what you', 11, c11b.ink))
  parts.push(eng1BTxt(545, 195, 'can do today, fully', 11, c11b.ink))
  parts.push(eng1BBox(470, 240, 150, 64, c11b.panel, c11b.amber, 8))
  parts.push(eng1BTxt(545, 262, 'THE STOP', 12, c11b.amber, 'middle', '700'))
  parts.push(eng1BTxt(545, 280, 'the first row you', 11, c11b.ink))
  parts.push(eng1BTxt(545, 295, 'fully own is your rung', 11, c11b.ink))
  parts.push(eng1BBox(470, 340, 150, 64, c11b.paper, c11b.teal, 8))
  parts.push(eng1BTxt(545, 362, 'NO FULL ROW?', 12, c11b.tealInk, 'middle', '700'))
  parts.push(eng1BTxt(545, 380, 'begin at A1', 11, c11b.ink))
  parts.push(eng1BTxt(545, 395, 'and climb', 11, c11b.ink))
  return eng1BSvg(640, 430, 'The can-do self-test decision tree: six paraphrased can-do rows from C2 down to A1, a downward scan arrow, and the stop law \u2014 the first fully owned row is your rung', parts)
}

/* F3 \u2014 the instruments comparison: self-test vs exam score vs
 * Cambridge exam, across cost, scorer, measure, yield and limit. */
const instrumentsSvg = (): string => {
  const cols = [221, 379, 537]
  const head = [
    ['the can-do', 'self-test'],
    ['an exam score', '(IELTS overall)'],
    ['a Cambridge', 'exam'],
  ]
  const rows: Array<[string[], string[][]]> = [
    [['cost'], [['\u2713 free'], ['a fee, paid', 'per sitting'], ['a fee plus', 'months of prep']]],
    [['who scores'], [['you \u2014 honestly'], ['trained', 'examiners'], ['trained', 'examiners']]],
    [['what it measures'], [['\u2713 today\u2019s can-dos,', 'row by row'], ['one morning\u2019s', 'overall band'], ['performance against', 'a named rung']]],
    [['what it gives'], [['\u2713 a starting rung', 'for this book'], ['evidence: the overall', 'band maps to a rung'], ['\u2713 a certificate that', 'names its level']]],
    [['its honest limit'], [['self-scored \u2014 pride', 'inflates ticks'], ['valid two years,', 'then re-test'], ['one rung per', 'sitting, by design']]],
  ]
  const parts: string[] = []
  head.forEach((h, i) => {
    parts.push(eng1BBox(146 + i * 158, 20, 150, 42, c11b.panel2, c11b.orange, 6))
    parts.push(eng1BTxt(cols[i], 37, h[0], 11.5, c11b.ink))
    parts.push(eng1BTxt(cols[i], 53, h[1], 11.5, c11b.orange))
  })
  rows.forEach((r, ri) => {
    const y = 70 + ri * 48
    parts.push(eng1BBox(20, y, 118, 42, c11b.panel, c11b.amber, 6))
    parts.push(eng1BTxt(79, y + 26, r[0][0], 11, c11b.tealInk, 'middle', '700'))
    r[1].forEach((cell, ci) => {
      parts.push(eng1BBox(146 + ci * 158, y, 150, 42, c11b.paper, c11b.sep, 6))
      if (cell.length === 1) parts.push(eng1BTxt(cols[ci], y + 26, cell[0], 11, c11b.ink))
      else {
        parts.push(eng1BTxt(cols[ci], y + 17, cell[0], 11, c11b.ink))
        parts.push(eng1BTxt(cols[ci], y + 33, cell[1], 11, c11b.mid))
      }
    })
  })
  return eng1BSvg(640, 318, 'Three placement instruments compared: the can-do self-test, an IELTS overall score and a Cambridge exam, across cost, scorer, what each measures, what each gives and each one\u2019s honest limit', parts)
}

/* F2 \u2014 the borderline-zones chart: the IELTS overall axis 4.0-9.0,
 * mapped spans as bands, the gaps shaded as borderlands, 6.5-7.0
 * flagged as the B2/C1 border. */
const borderZonesSvg = (): string => {
  const x = (s: number): number => 40 + (s - 3.5) * 98
  const zones: Array<[number, number, string, string]> = [
    [3.5, 4.0, 'paper', 'teal'],
    [4.0, 5.0, 'panel2', 'orange'],
    [5.0, 5.5, 'sep', 'amber'],
    [5.5, 6.5, 'panel2', 'orange'],
    [6.5, 7.0, 'sep', 'amber'],
    [7.0, 8.0, 'panel2', 'orange'],
    [8.0, 8.5, 'sep', 'amber'],
    [8.5, 9.0, 'panel2', 'orange'],
  ]
  const parts: string[] = []
  zones.forEach((z) => {
    parts.push(eng1BRect(x(z[0]), 90, x(z[1]) - x(z[0]), 44, c11b[z[2] as keyof typeof c11b] as string, c11b[z[3] as keyof typeof c11b] as string))
  })
  parts.push(eng1BTxt(138.5, 118, 'B1', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(285, 118, 'B2', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(432, 118, 'C1', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(554.5, 118, 'C2', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(358.5, 28, 'the B2/C1 border', 13, c11b.red, 'middle', '700'))
  parts.push(eng1BTxt(358.5, 46, 'many 6.5s are at C1, some fall just below \u2014', 11.5, c11b.ink))
  parts.push(eng1BTxt(358.5, 62, 'so institutions wanting C1 ask for 7.0', 11.5, c11b.ink))
  parts.push(eng1BDot(358.5, 112, 6, c11b.red))
  parts.push(eng1BTxt(64, 152, 'no mapping below B1', 11, c11b.tealInk))
  parts.push(eng1BTxt(358.5, 152, 'the honest borderland', 11, c11b.amber, 'middle', '700'))
  parts.push(eng1BLine(36, 170, 590, 170, c11b.ink, 1.5))
  const ticks = [4.0, 5.0, 5.5, 6.5, 7.0, 8.0, 8.5, 9.0]
  ticks.forEach((t) => {
    parts.push(eng1BLine(x(t), 166, x(t), 174, c11b.ink, 1.5))
    parts.push(eng1BTxt(x(t), 192, t.toFixed(1), 11, c11b.ink))
  })
  parts.push(eng1BTxt(320, 224, 'IELTS OVERALL BAND \u2014 the axis the official mapping reads', 12, c11b.tealInk))
  parts.push(eng1BTxt(320, 248, 'mapped spans stand in orange; the gaps are shaded amber: a reference, not an equating (ielts.org)', 11, c11b.ink))
  return eng1BSvg(640, 272, 'The borderline-zones chart: the IELTS overall axis from 4.0 to 9.0 with the mapped CEFR spans as bands, the gaps shaded as borderlands, and 6.5 to 7.0 flagged as the B2/C1 border', parts)
}

/* F4 \u2014 the clock-not-promise chart: the Cambridge cumulative GLH
 * guideline ranges as floating bars, midpoint deltas and the four
 * moving factors. */
const glhClockSvg = (): string => {
  const x = (h: number): number => 110 + h * 0.42
  const rows: Array<[string, number, number, string]> = [
    ['A1', 90, 100, '90-100'],
    ['A2', 180, 200, '180-200'],
    ['B1', 350, 400, '350-400'],
    ['B2', 500, 600, '500-600'],
    ['C1', 700, 800, '700-800'],
    ['C2', 1000, 1200, '1,000-1,200'],
  ]
  const parts: string[] = []
  rows.forEach((r, i) => {
    const y = 40 + i * 44
    parts.push(eng1BLine(110, y + 13, x(r[1]) - 2, y + 13, c11b.sep, 1))
    parts.push(eng1BRect(x(r[1]), y, x(r[2]) - x(r[1]), 26, c11b.panel2, c11b.orange))
    parts.push(eng1BTxt(95, y + 18, r[0], 13, c11b.ink, 'end', '700'))
    if (i === 5) parts.push(eng1BTxt(x(r[1]) + 42, y + 18, r[3] + ' h', 11, c11b.ink))
    else parts.push(eng1BTxt(x(r[2]) + 8, y + 18, r[3] + ' h', 11, c11b.orange, 'start', '700'))
  })
  parts.push(eng1BLine(110, 306, 620, 306, c11b.ink, 1.5))
  const ticks = [0, 200, 400, 600, 800, 1000, 1200]
  ticks.forEach((t) => {
    parts.push(eng1BLine(x(t), 302, x(t), 310, c11b.ink, 1.5))
    parts.push(eng1BTxt(x(t), 326, t === 1000 ? '1,000' : String(t), 11, c11b.ink))
  })
  parts.push(eng1BTxt(360, 352, 'steps between the guideline midpoints: about 95, 185, 175, 200 and 350 hours \u2014', 11.5, c11b.tealInk))
  parts.push(eng1BTxt(360, 368, 'the last step (C1 to C2) costs the most; plan with the ranges, not the midpoints', 11.5, c11b.tealInk))
  parts.push(eng1BTxt(320, 388, 'background, intensity, age, exposure \u2014 a guideline only (cambridgeenglish.org)', 11, c11b.ink))
  return eng1BSvg(640, 400, 'The guided-learning-hours clock: cumulative guideline ranges from A1 at 90-100 hours to C2 at 1,000-1,200 hours drawn as floating bars, with the midpoint deltas and the four factors that move the clock', parts)
}

/* S1 \u2014 three mini-profiles placed by the self-test method (L1). */
const profilesSvg = (): string => {
  const parts: string[] = []
  const profs: Array<[string, string[], string, string]> = [
    ['Reader P', ['introduces self and', 'asks simple personal', 'questions, helped'], 'A1', c11b.teal],
    ['Reader Q', ['routine exchanges;', 'background and needs', 'described simply'], 'A2', c11b.amber],
    ['Reader R', ['clear everyday input;', 'travel handled;', 'opinions with reasons'], 'B1', c11b.orange],
  ]
  profs.forEach((p, i) => {
    const x = 20 + i * 150
    parts.push(eng1BBox(x, 16, 130, 110, c11b.panel, p[3], 8))
    parts.push(eng1BTxt(x + 65, 38, p[0], 12, c11b.tealInk, 'middle', '700'))
    p[1].forEach((line, li) => parts.push(eng1BTxt(x + 65, 56 + li * 16, line, 11, c11b.ink)))
    parts.push(eng1BTxt(x + 65, 116, p[2], 14.5, c11b.ink, 'middle', '700'))
  })
  parts.push(eng1BBox(468, 16, 132, 110, c11b.paper, c11b.teal, 8))
  parts.push(eng1BTxt(534, 40, 'THE VERDICT', 12, c11b.tealInk, 'middle', '700'))
  parts.push(eng1BTxt(534, 62, 'the first fully', 11, c11b.ink))
  parts.push(eng1BTxt(534, 78, 'owned row names', 11, c11b.ink))
  parts.push(eng1BTxt(534, 94, 'the rung', 11, c11b.ink))
  return eng1BSvg(620, 150, 'Three reader mini-profiles placed by the self-test: the first fully owned can-do row names each rung \u2014 A1, A2 and B1', parts)
}

/* S2 \u2014 the borderline chart re-drawn with markers at 6.0, 6.5 and
 * 7.0 (L2). */
const borderMarkersSvg = (): string => {
  const x = (s: number): number => 40 + (s - 3.5) * 98
  const parts: string[] = []
  const zones: Array<[number, number, string, string]> = [
    [3.5, 4.0, 'paper', 'teal'],
    [4.0, 5.0, 'panel2', 'orange'],
    [5.0, 5.5, 'sep', 'amber'],
    [5.5, 6.5, 'panel2', 'orange'],
    [6.5, 7.0, 'sep', 'amber'],
    [7.0, 8.0, 'panel2', 'orange'],
    [8.0, 8.5, 'sep', 'amber'],
    [8.5, 9.0, 'panel2', 'orange'],
  ]
  zones.forEach((z) => {
    parts.push(eng1BRect(x(z[0]), 96, x(z[1]) - x(z[0]), 40, c11b[z[2] as keyof typeof c11b] as string, c11b[z[3] as keyof typeof c11b] as string))
  })
  parts.push(eng1BTxt(138.5, 121, 'B1', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(285, 121, 'B2', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(432, 121, 'C1', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(554.5, 121, 'C2', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(290, 32, '6.0 reads B2', 12, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(390, 32, '7.0 reads C1', 12, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(334, 48, '6.5 sits on', 11.5, c11b.amber, 'middle', '700'))
  parts.push(eng1BTxt(334, 63, 'the B2/C1 border', 11.5, c11b.amber, 'middle', '700'))
  parts.push(eng1BDot(290, 116, 7, c11b.green))
  parts.push(eng1BDot(334, 116, 7, c11b.red))
  parts.push(eng1BDot(383, 116, 7, c11b.green))
  parts.push(eng1BLine(36, 160, 590, 160, c11b.ink, 1.5))
  const ticks = [4.0, 5.0, 5.5, 6.5, 7.0, 8.0, 8.5, 9.0]
  ticks.forEach((t) => {
    parts.push(eng1BLine(x(t), 156, x(t), 164, c11b.ink, 1.5))
    parts.push(eng1BTxt(x(t), 182, t.toFixed(1), 11, c11b.ink))
  })
  parts.push(eng1BTxt(320, 214, 'the mapping is a reference, not an equating \u2014 the can-do rows settle the border (ielts.org)', 11, c11b.tealInk))
  return eng1BSvg(640, 236, 'The borderline chart re-drawn with markers: an overall of 6.0 inside B2, 6.5 on the B2/C1 border, and 7.0 inside C1', parts)
}

/* S3 \u2014 the hours timeline: the B1-to-C1 budget at 30 minutes a day
 * (L4). */
const hoursTimelineSvg = (): string => {
  const x = (h: number): number => 60 + (h - 350) * 1.2
  const parts: string[] = []
  parts.push(eng1BTxt(90, 38, 'B1 stands here', 11.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(540, 38, 'C1 is the target', 11.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BRect(x(375), 70, x(750) - x(375), 30, c11b.panel2, c11b.orange))
  parts.push(eng1BTxt(315, 90, 'about 375 guided hours', 12.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BLine(90, 150, 540, 150, c11b.ink, 1.5))
  const marks: Array<[number, string]> = [[90, 'day one'], [309, '182.5 h banked'], [540, 'about 2 years']]
  marks.forEach((m) => {
    parts.push(eng1BLine(m[0], 146, m[0], 154, c11b.amber, 2))
    parts.push(eng1BTxt(m[0], 172, m[1], 11, c11b.ink))
  })
  parts.push(eng1BTxt(320, 198, 'at 30 minutes a day: 182.5 hours a year \u2014 the pace that prices the climb', 11.5, c11b.tealInk))
  parts.push(eng1BTxt(320, 216, 'midpoints of the cumulative guideline ranges (cambridgeenglish.org); a guideline, not a promise', 11, c11b.ink))
  return eng1BSvg(640, 230, 'The hours timeline: the B1-to-C1 climb of about 375 guideline hours drawn from day one to about two years at the pace of 182.5 hours a year', parts)
}

/* S4 \u2014 the false-floor diagnosis: story vs test, verdict below (L3). */
const falseFloorSvg = (): string => {
  const parts: string[] = []
  parts.push(eng1BBox(30, 20, 230, 72, c11b.panel, c11b.amber, 8))
  parts.push(eng1BTxt(145, 42, 'the story', 12, c11b.amber, 'middle', '700'))
  parts.push(eng1BTxt(145, 62, 'years of classes; a shelf of grammars;', 11, c11b.ink))
  parts.push(eng1BTxt(145, 78, 'an advanced label nobody tested', 11, c11b.ink))
  parts.push(eng1BBox(300, 20, 230, 72, c11b.panel2, c11b.orange, 8))
  parts.push(eng1BTxt(415, 42, 'the test', 12, c11b.orange, 'middle', '700'))
  parts.push(eng1BTxt(415, 62, 'the B1 travel can-do slips;', 11, c11b.ink))
  parts.push(eng1BTxt(415, 78, 'the A2 row holds, fully', 11, c11b.ink))
  parts.push(eng1BArrow(145, 96, 245, 134, c11b.amber, 2))
  parts.push(eng1BArrow(415, 96, 315, 134, c11b.orange, 2))
  parts.push(eng1BBox(120, 138, 320, 48, c11b.panel, c11b.green, 8))
  parts.push(eng1BTxt(280, 160, 'the verdict: start below B1 \u2014', 12, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(280, 176, 'A2 stands; B1 is the first target', 11, c11b.mid))
  return eng1BSvg(560, 200, 'The false-floor diagnosis: the story of years of study set against the failing B1 travel can-do, with the verdict to start below B1', parts)
}

/* ------------------------------------------------------------------ */
/* opening \u2014 the question this lesson asks                             */
/* ------------------------------------------------------------------ */
const b12Open: Block[] = [
  { kind: 'heading', text: 'The question this lesson asks' },
  { kind: 'para', text: 'Lesson 1.1 built the ladder: six rungs from A1 to C2 under the three bands of Basic, Independent and Proficient User, every rung defined by can-do descriptors, and a clock of guided-learning hours standing quietly beside it. This lesson turns that finished ladder on its most important subject \u2014 you. Before a single grammar point of this course is worth studying, one question has to be answered, and answered honestly: where does the reader start? The question sounds soft, but it is the hardest measurement in the whole book, because the person taking it has a prideful interest in the answer. Every instrument this lesson introduces exists to keep that interest from corrupting the reading.' },
  { kind: 'para', text: 'The stakes are concrete, not ceremonial. This book parks its chapters on the rungs: the grammar core of Chapters 2 and 3 serves B1 to B2, the vocabulary craft of Chapter 4 helps from A2 upward, and the exam door of Chapter 10 opens at B2 and beyond \u2014 the same territory Raymond Murphy\u2019s English Grammar in Use, 5th edition, claims for itself by aiming at intermediate learners. A reader who mis-places themselves pays in months. Sit a chapter written for B2 when the can-dos of B1 do not yet hold, and the pages turn without sticking \u2014 comprehension fakes its way forward while production starves. Sit a chapter written for B1 when the can-dos of B2 already hold, and the same pages teach nothing new, only slowly, expensively, at beginner speed.' },
  { kind: 'para', text: 'So the lesson runs a fixed route. First, the can-do self-test: the six rung-summaries from the previous lesson become a checklist, and you tick only what you can actually do \u2014 the first fully owned row names your rung. Second, the placement instruments: the self-test, an exam score read as evidence, and the Cambridge ladder, each with its honest price and its honest limits. Third, borderline honesty: what an overall band of 6.5 really certifies when it sits on the border between two rungs, and why institutions ask for 7.0. Fourth, the clock: the guided-learning-hours table, read as a guideline and never as a promise. By the end, the starting rung is chosen by evidence, and the climb has a budget.' },
  { kind: 'para', text: 'One law governs every step of that route, and it is worth printing in capital letters of the mind: a descriptor is a claim about performance, not about study history. The Council of Europe\u2019s framework does not ask how many years you sat in classrooms, which apps you subscribed to, or how many grammars own space on your shelf. It asks one question \u2014 can you do this, here and now? \u2014 and accepts only performance as payment. Every trap, every instrument, every borderline judgement in this lesson is that single law applied with increasing force to the reader\u2019s own story. Hold onto it; the whole lesson is its consequences.' },
]

/* ------------------------------------------------------------------ */
/* section 2 \u2014 the can-do self-test (F1 decision tree)                 */
/* ------------------------------------------------------------------ */
const b12SelfTest: Block[] = [
  { kind: 'heading', text: 'The can-do self-test' },
  { kind: 'para', text: 'The instrument costs nothing and takes fifteen minutes, and it is the same instrument the framework itself implies: the six rung-summaries met in lesson 1.1, read not as information but as questions. Take the C2 summary first \u2014 can you really follow nearly everything you hear or read, and hold finer shades of meaning in play? Then C1, then B2, and downward, row by row, until you reach A1. At each row, the only honest response is a small experiment: try the thing the row describes. Can you actually cope with the travel situation unaided? Did you just produce a connected paragraph, or only recognise one? Tick nothing on recognition and nothing on memory; tick only performance, performed today.' },
  { kind: 'figure', caption: 'The self-test decision tree \u2014 six paraphrased can-do rows read from C2 down to A1, the downward scan, and the stop law: the first fully owned row names the rung.', svg: selfTestTreeSvg() },
  { kind: 'para', text: 'The tree above carries one rule that does all the work, so read it twice: stop at the first row you can fully do. The scan starts at the top on purpose \u2014 C2 is where wishful tickers begin \u2014 and descends only through owned rows. The first row that survives complete ownership is the placement; every row below it is yours by right, and every row above it is the climb, mapped, priced and waiting. Partial ownership breaks the scan: if three of the B1 claims hold but travel situations still defeat you, the row is not yours, and the scan keeps descending. The rule is strict because the ladder itself is strict \u2014 a rung is a floor you stand on, not a corridor you once walked through.' },
  { kind: 'para', text: 'What does \u201cfully\u201d mean, operationally? It means the whole row, not its easiest claim: the B1 row owns you only when clear everyday input, travel, connected text and reasoned opinion all answer to you without rescue. It means unprompted performance \u2014 the can-do happens because the situation asked for it, not because a teacher arranged it. And it means today: a row ticked on the strength of an exam passed three years ago is a memory, not a skill, until this evening\u2019s experiment confirms it. The self-test is ruthless on purpose. Its kindness is downstream \u2014 the right first chapter, the right first month \u2014 and that kindness only reaches readers who refused to flatter themselves at the gate.' },
  { kind: 'example', title: 'Worked example \u2014 one evening, six rows, one verdict', steps: [
    'Set the scene \u2014 a reader with two years of evening classes and a shelf of coursebooks wants to know where to start this book; the last class was called upper-intermediate, and the label is suspicious enough to be worth testing rather than trusting.',
    'Run the top \u2014 the C2 row (nearly everything heard or read, finer shades kept in play) fails on the first experiment: a podcast summary collapses after ninety seconds. No tick.',
    'Run C1 \u2014 long, demanding texts go better than expected, but implicit meaning slips and the language will not yet flex to a formal complaint. No tick.',
    'Run B2 \u2014 a complex opinion article is followed and summarised, but the conversation with a fluent user still strains both sides; the row is partial, and partial never places. No tick.',
    'Run B1 \u2014 the main points of clear everyday input hold; a simulated travel mishap is handled unaided; a connected paragraph on a familiar topic is written without rescue; an opinion arrives with its reasons attached. Every claim holds, unprompted, today. Tick.',
    'Stop \u2014 the scan stops at B1: the rung is B1, every row below it is owned by right, and the first door of the grammar core (Chapters 2-3, the B1-B2 span) is the right door.',
    'Price it \u2014 the clock adds the budget: from B1 toward B2 the guideline midpoints run 375 to 550, about 175 hours, roughly a school year at half an hour a day; the climb now has a rung and a price.',
  ], answer: 'the scan stops at B1 \u2014 the first fully owned row; the class name said upper-intermediate, the rows said B1, and the rows win' },
  { kind: 'callout', tone: 'warn', title: 'The two placement traps', text: 'Two traps eat self-testers, and both are failures of the one law. The false ceiling: a learner sits in \u201cadvanced\u201d classes term after term while the B1 can-dos quietly slip \u2014 the class name keeps rising, the performance stays still, and the honest test is the descriptor, never the class name. The false floor: an experienced reader who never tests at all assumes beginner, buys a beginner course, and wastes a year of climbing on rungs already owned. The ceiling inflates the placement; the floor deflates it; the descriptor settles both. When in doubt, run the experiment the row describes \u2014 the can-do does not care what the transcript or the timetable says.' },
  { kind: 'para', text: 'The self-test also rewards repetition, and the calendar is its friend. Run it once at the start of the climb, then again at each season\u2019s turn, and watch the rows change under honest pressure. A row that was partial in spring may be fully owned by autumn \u2014 not by magic, but by the hours banked between sittings \u2014 and the moment the next row completes, the next band of chapters unlocks, so the book keeps pace with the reader instead of lecturing ahead of them. The re-run catches decay early, too: a summer without the language shows up in the rows before it shows up anywhere else, and the remedy \u2014 a fortnight of re-reading at the owned rung \u2014 is cheap precisely because the relapse was caught small. Keep the dated ticks somewhere honest; six rows long, they are the cheapest progress report a self-learner can own, and they stay honest for the best reason available: nobody else ever reads them.' },
  { kind: 'para', text: 'Sit the test the way an examiner would watch it. Choose a quiet hour, not a tired ten minutes at the end of a scrolling day. Give each row a real attempt with real material: a travel conversation enacted with a patient friend or a language partner, a connected paragraph written without a dictionary open, a news item summarised aloud. Keep evidence \u2014 the paragraph you wrote is evidence; the friend\u2019s wince or nod is evidence. Tick conservatively: between two rows, take the lower one, because a chapter aimed slightly low costs a pleasant fortnight of consolidation, while a chapter aimed slightly high costs a stalled book. The self-test\u2019s verdict deserves the same seriousness as any official score, precisely because its examiner and its examinee share one body.' },
  { kind: 'para', text: 'And what the self-test is not. It is not official: no certificate exists, no institution will read it, and it proves nothing to anyone but you. It is not fine-grained: six rows cover the whole ladder, so it names a rung, not a profile \u2014 the four skills can and do sit on different rungs, a fact the next section takes up. But it is free, it is immediate, it is repeatable every few months as the climb proceeds, and it is honest in the one direction that matters: it cannot be bribed by fee payments or flattered by course names. For a self-learner choosing where to begin this book, it is the first instrument, and the other instruments exist to check its work.' },
]

/* ------------------------------------------------------------------ */
/* section 3 \u2014 the placement instruments (F3 comparison)               */
/* ------------------------------------------------------------------ */
const b12Instruments: Block[] = [
  { kind: 'heading', text: 'The placement instruments' },
  { kind: 'para', text: 'The self-test answers where you start, but it is self-scored, and a self-scored verdict deserves a second opinion. Three instruments do this work, and they differ in price, authority and honesty. The can-do self-test costs nothing and measures today\u2019s performance, row by row \u2014 but its examiner has an interest in the result. An exam score, read through the official IELTS-to-CEFR mapping, turns one morning\u2019s performance into placement evidence. A Cambridge exam \u2014 A2 Key, B1 Preliminary, B2 First, C1 Advanced, C2 Proficiency \u2014 bakes the rung into the certificate\u2019s very name, so passing the exam is passing the level it anchors. The chart below prices all three side by side, and its last row is the one to memorise: every instrument has an honest limit, and knowing the limit is what separates a measurement from a superstition.' },
  { kind: 'figure', caption: 'The instruments compared \u2014 cost, scorer, what each measures, what each gives, and the honest limit of each; the ticks mark where an instrument earns its keep.', svg: instrumentsSvg() },
  { kind: 'para', text: 'The exam score deserves its own paragraph, because it is the instrument most readers already own. IELTS reports an overall band on a 0-9 scale in half bands, and the official reference mapping (ielts.org) reads those OVERALL bands against the rungs like this: 4.0-5.0 covers B1, 5.5-6.5 covers B2, 7.0-8.0 covers C1, and 8.5-9.0 covers C2. Below B1 there is no official mapping at all \u2014 bands under 4.0 have no printed parking space, so a self-test is the only instrument the lowest rungs have. Notice also what the mapping does not do: it never reads the four skill bands individually. A candidate with Listening 7.5 and Writing 5.5 is not two rungs at once; the mapping reads the single overall figure, and the profile behind it is a different conversation.' },
  { kind: 'para', text: 'The Cambridge ladder works differently, and the difference is worth savouring. Where IELTS prints a number and lets a reference mapping interpret it, each Cambridge qualification is level-anchored by design: the exam called B2 First certifies B2, the exam called C1 Advanced certifies C1, and the name does the mapping\u2019s work before any score is printed. A2 Key and B1 Preliminary anchor the two Basic and lower-Independent rungs, C2 Proficiency crowns the ladder. The cost is real money and real preparation months, and the yield is a certificate an institution reads without a decoder ring. For placement inside this book, the Cambridge ladder is the heavyweight option \u2014 buy it when a door needs opening, not when a chapter needs choosing.' },
  { kind: 'para', text: 'Which instrument leads? For the decision this book actually serves \u2014 which chapter to open first \u2014 the self-test leads: it is free, it runs tonight, and it measures the exact thing the choice depends on, today\u2019s performance row by row. The exam score confirms at the next sitting, and the Cambridge certificate crowns the climb when a door genuinely needs opening; instruments differ in price because they differ in audience, and the self-test\u2019s audience is you, tonight. Lead with the instrument you can afford to be wrong with \u2014 and re-run it as often as honesty demands.' },
  { kind: 'para', text: 'Scores also expire, and the expiry is not bureaucracy but linguistics. IELTS recommends that its scores be treated as valid for two years, and the reasoning reaches back to second-language-loss research: languages live in use, skills fade when unused, and a band earned three years ago may no longer describe its owner. For placement, the implication is blunt \u2014 an old score is a rumour about your rung, not a measurement of it. Run the self-test against the old certificate and trust whichever verdict is lower; the climb can only start from where you actually stand. And one morning\u2019s performance carries its own weather: illness, nerves and a cruel topic can shave half a band off a true level, which is one more reason instruments are triangulated rather than trusted singly.' },
  { kind: 'callout', tone: 'insight', title: 'Triangulate, do not worship', text: 'No single instrument is the placement. The self-test is honest but self-scored; the exam score is official but expensive, two-year-stamped and a snapshot of one morning; the Cambridge certificate is authoritative but heavyweight. Run at least two and let them argue. When the self-test and the score agree, start climbing with confidence. When they disagree, the lower verdict wins the starting rung \u2014 you can always accelerate upward once the can-dos prove otherwise, but a rung skipped at the start is paid for twice, once in confusion and once in re-reading.' },
]

/* ------------------------------------------------------------------ */
/* section 4 \u2014 borderline honesty: the 6.5 question (F2 zones chart)   */
/* ------------------------------------------------------------------ */
const b12Borderline: Block[] = [
  { kind: 'heading', text: 'Borderline honesty: the 6.5 question' },
  { kind: 'para', text: 'Somewhere in this lesson a number is waiting to be caught, and it is 6.5. IELTS\u2019s own mapping page is careful with its words, and the care is the lesson: the mapping is a reference for interpretation, not an equating \u2014 the two scales were built by different bodies for different purposes, and IELTS is explicitly not a level-based test. It is a continuum running from band 0 to band 9, sampling one morning\u2019s performance; the CEFR is a set of can-do claims about everyday performance across situations. Welding them together with an equals sign would be a lie about precision, and neither organisation tells it. The mapping says where a score tends to sit, and the chart below draws exactly that \u2014 with the places where it cannot decide left honestly visible.' },
  { kind: 'figure', caption: 'The borderline zones \u2014 mapped spans stand in orange, the gaps between them shaded amber; the 6.5-7.0 gap is the B2/C1 border, where most borderline verdicts live.', svg: borderZonesSvg() },
  { kind: 'para', text: 'Read the chart the way its designer drew it. The orange spans are the mapped territory: 4.0-5.0 reads as B1, 5.5-6.5 as B2, 7.0-8.0 as C1, 8.5-9.0 as C2. The amber gaps \u2014 5.0-5.5, 6.5-7.0, 8.0-8.5 \u2014 are the honest borderlands, scores the reference declines to promise about, because the research behind the mapping grows thin exactly where two rungs meet. A 5.25 does not exist on a certificate anyway, but a 5.5 at the edge of the B2 span and a 6.5 at the edge of the B2 span do, and both sit close enough to a border that the mapping\u2019s verdict carries an asterisk the printed page never shows.' },
  { kind: 'para', text: 'The 6.5-7.0 gap is the famous one, because it is where the stakes concentrate: the C1 rung is the level most universities and employers actually demand, and 6.5 sits directly on its border. What does a 6.5 honestly mean? According to the reference\u2019s own borderland, many candidates at 6.5 do perform at C1, and some fall just below \u2014 the score alone cannot tell which kind its owner is. This is precisely why institutions that want C1 do not ask for 6.5 or for the word C1; they ask for overall 7.0, the first band safely inside the mapped C1 span. The requirement number is the mapping\u2019s honesty converted into policy.' },
  { kind: 'para', text: 'For the self-placer, the border converts into a procedure. Hold an overall 6.5? You are evidence-fully B2 and candidate-C1, and only the can-do rows can settle which: run the B2 row first \u2014 complex arguments, unstrained conversation \u2014 then the C1 row, demanding texts and meaning under the surface. The row you fully own is your rung, whatever the certificate suggests; the score narrows the search to two rows, and the descriptors make the final call. Hold a 5.5 or an 8.0? The same procedure applies at the other borders, with the same rule: when the evidence straddles, the placement starts at the lower rung and the climb proves the higher one.' },
  { kind: 'para', text: 'The border also explains the familiar personnel file of the scattered candidate. A strong Reading band beside a weak Writing band drags the mean toward the lower span, and the profile says what the overall hides: an ear trained by years of listening and a hand untrained by years of avoiding the pen. For placement, the scatter is information, not noise. The overall band chooses the starting rung, and the weakest skill band chooses the first drills within it \u2014 a reader pulled to the B2 rung by an overall of 6.0 but writing at 5.0 spends the first weeks of the climb on written production, where the deficit actually lives. The framework reads whole-language performance, and the self-placer who knows their scatter aims their hours at the gap the mean was hiding.' },
  { kind: 'callout', tone: 'warn', title: 'The border is not a verdict', text: 'A borderline score is a question mark, not an identity. 6.5 does not mean C1-minus or B2-plus; it means the mapping\u2019s reference has reached the edge of what a number can settle. The trap is letting the score do the descriptor\u2019s job \u2014 calling yourself C1 because a rounded number leans that way, or surrendering to B2 because an admissions office flinched. The can-do rows are cheaper than either mistake: one evening of honest experiments settles what no score can. Number first, descriptor second, rung last \u2014 that order is the whole discipline of this section.' },
]

/* ------------------------------------------------------------------ */
/* section 5 \u2014 the clock, not the promise (F4 GLH chart)               */
/* ------------------------------------------------------------------ */
const b12Clock: Block[] = [
  { kind: 'heading', text: 'The clock, not the promise' },
  { kind: 'para', text: 'Placement names the rung; the next question is what the climb costs, and the only public answer is a table: the guided-learning-hours guideline that Cambridge publishes for the CEFR rungs, read from complete beginner upwards. Its figures are cumulative \u2014 A1 sits at roughly 90 to 100 guided hours, A2 at 180 to 200, B1 at 350 to 400, B2 at 500 to 600, C1 at 700 to 800, and C2 at 1,000 to 1,200 \u2014 and the hours count guided learning: supervised study in a classroom or with a tutor following a course, not solo reading or film nights. Cambridge prints the disclaimer on the table\u2019s own doorstep: the figures are intended as a guideline only. This lesson reads the table as a clock \u2014 an instrument for budgeting time \u2014 and refuses, on the publisher\u2019s own authority, to read it as a promise.' },
  { kind: 'figure', caption: 'The GLH clock \u2014 cumulative guideline ranges drawn as floating bars on one axis, the midpoint deltas printed beneath, and the four movers listed; a clock, not a promise.', svg: glhClockSvg() },
  { kind: 'para', text: 'The chart\u2019s floating bars carry the cumulative logic: each bar spans its guideline range where it actually sits on the hours axis, from zero hours upward, so the height of the climb is visible at a glance. Read the gaps between the bars and the tidy story of a level costing a fixed number of hours dissolves. Between the guideline midpoints, the steps run about 95 hours from A1 to A2, about 185 from A2 to B1, about 175 from B1 to B2, about 200 from B2 to C1 \u2014 and then about 350 from C1 to C2, the largest single jump on the ladder by a wide margin. The early rungs are the cheap ones; the top rung costs almost double everything around it. Budget with the ranges, not the midpoints, and let the top of the ladder be priced honestly before anyone promises it.' },
  { kind: 'para', text: 'Why can a table not promise? Because four movers bend every figure in it, and none of them is on the publisher\u2019s side of the deal. Background \u2014 a learner whose first language already lends vocabulary and a second script climbs faster than one starting from silence. Intensity \u2014 fifty hours spread over a year evaporate between lessons, while fifty hours in a fortnight compound. Age reshapes both speed and strategy, and exposure outside class \u2014 the series watched, the colleagues chatted with, the menus decoded \u2014 quietly doubles or halves the guided total. Two learners can share one B1 classroom and still owe the ladder very different sums, which is exactly why the publisher says guideline and the honest planner hears budget, not deadline.' },
  { kind: 'para', text: 'Used as a clock, the table converts ambition into arithmetic. Pick the rung you hold and the rung you want; subtract their cumulative midpoints; divide by the hours you can honestly promise each week. A reader at B1 aiming at C1 faces about 375 guideline hours by the midpoints; half an hour a day accumulates about 182.5 hours a year, so the climb is a two-year guideline at that pace \u2014 longer at a slower drip, shorter under an intensive course. The worked exercises run this budget in full, and the discipline it teaches is larger than the sum: the clock lets you price patience before you spend it, and priced patience is what keeps a climb alive past the third week.' },
  { kind: 'para', text: 'The weekly view turns the budget into a schedule. The B1-to-C1 delta of about 375 guideline hours divides differently at every pace: at five honest hours a week the climb runs about seventy-five weeks \u2014 call it a year and a half of steady evenings; at ten hours a week it halves; at fifteen it compresses toward a single academic year. But compression has a price of its own, because hours squeezed together squeeze consolidation with them, and the can-do rows \u2014 not the calendar \u2014 decide when the rung is truly owned. So the schedule serves the rows, never the reverse: set a weekly pace you can keep on your worst week, not your best, because a budget built on enthusiasm collapses on the first busy month, and a budget built on ordinary weeks survives them all.' },
  { kind: 'para', text: 'And the clock connects back to the book in your hands, because the hours are only useful once they are aimed at the right chapters. Raymond Murphy\u2019s English Grammar in Use, 5th edition \u2014 the classic this course\u2019s grammar core keeps faith with \u2014 announces itself as a book for intermediate learners, which is to say B1 and B2: the grammar core of Chapters 2 and 3 here serves exactly that span. The vocabulary craft of Chapter 4 pays from A2 upward, because collecting and keeping words is profitable from the second rung on. The exam door of Chapter 10 opens at B2 and beyond, when the certificate becomes the goal. Match the chapter to the rung the self-test named, aim the hours you budgeted at that chapter, and the clock and the ladder finally pull together.' },
  { kind: 'callout', tone: 'insight', title: 'What the clock is for', text: 'The guideline table answers one question \u2014 is this ambition affordable in the time I actually have? \u2014 and it answers it in ranges, honestly. It cannot tell you your speed, because your background, intensity, age and exposure are not in its spreadsheet. So use it the way a builder uses an estimate: to plan, to budget, to know whether the project is a summer or a decade. Then let the can-do rows do the reporting \u2014 the only progress statement the framework accepts is performance, and the clock\u2019s honest job ends where the descriptors begin.' },
]

/* ------------------------------------------------------------------ */
/* terms, formula cards and the quiz                                   */
/* ------------------------------------------------------------------ */
const b12Kit: Block[] = [
  { kind: 'terms', items: [
    { term: 'placement', def: 'The act of naming the rung a learner actually stands on before study begins. Done by evidence \u2014 can-dos and scores \u2014 never by ambition or course names.' },
    { term: 'can-do self-test', def: 'The free, self-scored instrument of this lesson: the six rung summaries read as questions, ticked only for performance performed today. The first fully owned row names the rung.' },
    { term: 'false ceiling', def: 'The placement trap of inflated labels: sitting in advanced classes while the lower-rung can-dos slip. The descriptor, not the class name, is the honest test.' },
    { term: 'false floor', def: 'The opposite trap: an experienced reader who never tests assumes beginner, buys a beginner course, and wastes a year of climbing on rungs already owned. Test first.' },
    { term: 'overall band', def: 'The single IELTS score, the mean of the four skill bands rounded to the nearest half band. The one currency the official CEFR mapping reads.' },
    { term: 'skill band', def: 'One of the four per-skill scores \u2014 Listening, Reading, Writing, Speaking. Useful as a profile, but the CEFR mapping never reads the skill bands individually.' },
    { term: 'reference mapping', def: 'The IELTS-to-CEFR table linking overall bands to rungs: 4.0-5.0 B1, 5.5-6.5 B2, 7.0-8.0 C1, 8.5-9.0 C2, nothing below B1. A reference for interpretation, not an equating.' },
    { term: 'borderline score', def: 'An overall band sitting in the gaps between mapped spans \u2014 5.0-5.5, 6.5-7.0, 8.0-8.5 \u2014 where the reference declines to promise a single rung. 6.5 is the famous case.' },
    { term: 'guided learning hours', def: 'Hours of supervised study following a course \u2014 the unit of the Cambridge guideline table, cumulative from beginner: about 90-100 at A1 up to 1,000-1,200 at C2.' },
    { term: 'starting rung', def: 'The rung chosen for the first chapters of study, set by the lowest honest verdict among the instruments, and revisable upward the moment the can-dos prove more.' },
    { term: 'two-year validity', def: 'The horizon IELTS recommends for treating a score as current, grounded in second-language-loss research. An older score is a rumour about the rung, not a measurement of it.' },
  ] },
  { kind: 'formula', name: 'The scan order', latex: 'C2 \\rightarrow C1 \\rightarrow B2 \\rightarrow B1 \\rightarrow A2 \\rightarrow A1', note: 'the self-test reads the rows top to bottom \u2014 the first row fully owned stops the scan and names the rung' },
  { kind: 'formula', name: 'The overall band', latex: '(L + R + W + S) / 4', note: 'the IELTS overall as the mean of the four skill bands, rounded to the nearest half band \u2014 and only the overall, never the skills, is mapped to the CEFR' },
  { kind: 'formula', name: 'The borderline delta', latex: '7.0 - 6.5 = 0.5', note: 'from the 6.5 border to the first band safely inside the C1 span \u2014 the half-band an institution converts into its admission bar' },
  { kind: 'formula', name: 'The GLH budget', latex: '750 - 375 = 375', note: 'cumulative guideline midpoints for C1 and B1 \u2014 the B1-to-C1 climb costs about 375 guided hours, a guideline to budget around' },
  { kind: 'formula', name: 'The minutes habit', latex: '30 \\times 365 / 60 = 182.5', note: 'half an hour a day accumulates about 182.5 hours a year \u2014 the pace that turns the clock into a two-year schedule' },
  { kind: 'formula', name: 'The validity window', latex: '365 + 365 = 730', note: 'the two-year horizon IELTS recommends for score validity, grounded in second-language-loss research \u2014 after which the self-test re-runs' },
  { kind: 'quiz', title: 'The placement, checked', items: [
    {
      q: 'A reader ticks the can-do self-test honestly: they can follow the main points of clear everyday input, cope with most travel situations, and give opinions with reasons \u2014 but complex arguments still defeat them. Which rung does the method place them on, and why?',
      options: [
        'A2 \u2014 routine exchanges are all this reader can claim',
        'B2 \u2014 travel and opinions prove independent use of complex text',
        'B1 \u2014 the first fully owned can-do row is the reader\u2019s placement',
        'C1 \u2014 demanding texts are within reach after a B1 tick',
      ],
      answer: 2,
      explain: 'The B1 row is the highest row the reader fully owns: everyday input, travel and reasoned opinion are B1 can-dos, and the scan stops at the first complete row. \u2018A2\u2019 under-places the reader \u2014 routine exchanges sit a full rung below the owned evidence, and the scan only ever stops too low by timidity, not by method. \u2018B2\u2019 is wrong because complex argument, the core B2 can-do, is exactly what still defeats this reader, and partial rows do not count. \u2018C1\u2019 invents ownership of demanding, implicit texts the reader has not tested at all \u2014 a wish, never a can-do.',
    },
    {
      q: 'A learner has sat in \u201cadvanced\u201d classes for three years, yet an honest evening of experiments shows the B1 travel can-do slipping. What does the descriptor method call this trap, and what settles it?',
      options: [
        'a false ceiling \u2014 the honest test is the descriptor, not the class name',
        'a false floor \u2014 the learner should start the whole ladder again at A1',
        'a placement success \u2014 three years of classes certify advanced standing',
        'a borderline score \u2014 the class average must be mapped to the CEFR',
      ],
      answer: 0,
      explain: 'A false ceiling is class-name inflation: the label kept rising while the performance stood still, and the honest test is the descriptor, never the class name \u2014 the slipping B1 travel can-do is the verdict. \u2018A false floor\u2019 inverts the trap: the false floor deflates placement, with an able reader never testing and wasting a year at beginner level, which is not this learner\u2019s disease. \u2018A placement success\u2019 obeys the transcript, the one currency the can-do method refuses to accept. \u2018A borderline score\u2019 misimports exam vocabulary \u2014 no score exists here to map, only a can-do set against a class name.',
    },
    {
      q: 'A university wants students performing at C1. Its admissions page asks for IELTS overall 7.0 rather than accepting 6.5. Why is 6.5 refused?',
      options: [
        '6.5 is a B1 score, two rungs below the demand',
        '6.5 sits on the B2/C1 border \u2014 many 6.5s are at C1, some fall just below, so 7.0 is the first band safely inside C1',
        '6.5 measures only the speaking skill, never the overall',
        '6.5 is invalid after one year, so it cannot carry an admission',
      ],
      answer: 1,
      explain: 'The reference mapping places 6.5 at the very edge of the B2 span, directly on the B2/C1 border: many candidates at 6.5 do perform at C1 and some fall just below, so an institution wanting confident C1 asks for overall 7.0, the first band inside the mapped C1 span of 7.0-8.0. \u2018A B1 score\u2019 misreads the mapping \u2014 B1 belongs to 4.0-5.0, far below 6.5. \u2018Only the speaking skill\u2019 confuses the overall band with the four skill bands, and the mapping reads overall bands only. \u2018Invalid after one year\u2019 invents a horizon shorter than the recommended two years, and validity is not why the border is refused.',
    },
    {
      q: 'The official IELTS-to-CEFR reference mapping: which scores does it actually read?',
      options: [
        'the four skill bands, averaged in pairs',
        'the strongest skill band, since production matters most',
        'the speaking band only, because the framework tests speech',
        'overall bands only \u2014 the skill bands never map to the CEFR',
      ],
      answer: 3,
      explain: 'The mapping is built on OVERALL bands only: 4.0-5.0 reads B1, 5.5-6.5 reads B2, 7.0-8.0 reads C1 and 8.5-9.0 reads C2, and the four skill bands take no part in it. \u2018Averaged in pairs\u2019 invents an arithmetic the mapping never performs \u2014 the overall is already one computed mean, and no pairs are re-averaged. \u2018The strongest skill band\u2019 has no standing: a 7.5 in listening cannot carry an overall the mean has not earned. \u2018Speaking only\u2019 reverses the framework\u2019s design, which describes whole-language performance across all four skills, never a single skill\u2019s band.',
    },
    {
      q: 'What does the guided-learning-hours table actually promise the planner?',
      options: [
        'a guideline, not a promise \u2014 background, intensity, age and exposure move the real total',
        'a promise \u2014 every A2 learner reaches the rung at exactly 200 hours',
        'a fixed rate \u2014 each rung always costs the same 350 hours to gain',
        'a certificate \u2014 the hours logged convert directly into a CEFR level',
      ],
      answer: 0,
      explain: 'Cambridge publishes the cumulative hour ranges intended as a guideline only \u2014 about 90-100 hours at A1 rising to 1,000-1,200 at C2 \u2014 moved by the learner\u2019s background, the intensity of study, age and exposure outside class. \u2018Exactly 200 hours\u2019 misquotes both the range (A2 spans 180-200 cumulative) and the publisher\u2019s own disclaimer. \u2018The same 350 hours per rung\u2019 contradicts the table\u2019s own steps \u2014 roughly 95, 185, 175, 200 and 350 hours between midpoints, with only the last step that large. \u2018Hours convert into a level\u2019 is the promise the table explicitly refuses: the can-dos, not the clock, certify the rung.',
    },
  ] },
]

/* ------------------------------------------------------------------ */
/* exercises \u2014 L1 to L6, worked solutions, then the closing hand-off   */
/* ------------------------------------------------------------------ */
const b12Exercises: Block[] = [
  {
    kind: 'exercises',
    title: 'Practice \u2014 placing the reader',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Tick-the-can-do placement: run the self-test method on three mini-profiles. Reader P introduces themselves and asks simple personal questions, but only while the other side speaks slowly and helps. Reader Q handles routine exchanges on familiar matters and describes their background and immediate needs in simple terms, but travel still defeats them. Reader R follows clear everyday input, copes with travel, and gives opinions with reasons \u2014 yet complex arguments strain them. Name each reader\u2019s rung and state the law that places them.',
            solution: [
              'Profile P \u2014 the A1 row holds (introductions and helped personal questions); the A2 row does not (no routine exchanges yet). The scan stops at A1.',
              'Profile Q \u2014 the A2 row holds (routine exchanges, background and needs); the B1 row does not (travel not handled). The scan stops at A2.',
              'Profile R \u2014 the B1 row holds (everyday input, travel, reasoned opinion); the B2 row does not (complex arguments strain). The scan stops at B1.',
              'The law \u2014 the scan descends from C2 and stops at the first FULLY owned row; partial ownership never places, and the rung is named by the row, not by the reader\u2019s hopes.',
            ],
            figures: [
              {
                caption: 'The three mini-profiles placed: the first fully owned can-do row names each rung \u2014 A1, A2, B1.',
                svg: profilesSvg(),
              },
            ],
            answer: 'P: A1 \u00b7 Q: A2 \u00b7 R: B1 \u2014 the first fully owned row names each rung',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'The borderline reading: three certificates arrive on one desk \u2014 overall 7.0, overall 6.5 and overall 6.0. Place each on the ladder, name the border case, and state the reason the border case cannot simply be waved through as C1.',
            solution: [
              'Take \u2014 the reference mapping: 5.5-6.5 reads B2 and 7.0-8.0 reads C1, so 6.0 sits inside the B2 span and 7.0 sits inside the C1 span.',
              'Split \u2014 6.5 sits at the very edge of the B2 span, directly on the B2/C1 border: ielts.org\u2019s borderland says many 6.5s are at C1 and some fall just below.',
              'Hence \u2014 7.0: C1 with confidence. 6.0: B2 with confidence. 6.5: the border \u2014 evidence of B2, candidate C1, undecided by the number alone.',
              'Check \u2014 the can-do rows settle the border case: run the B2 row (complex arguments, unstrained conversation) and the C1 row (demanding texts, meaning under the surface); the first fully owned row is the rung.',
            ],
            figures: [
              {
                caption: 'The borderline chart re-drawn with markers: 6.0 inside B2, 6.5 on the B2/C1 border, 7.0 inside C1.',
                svg: borderMarkersSvg(),
              },
            ],
            answer: '7.0: C1 \u00b7 6.0: B2 \u00b7 6.5: the B2/C1 border \u2014 the can-do rows settle the border case',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'The false-floor diagnosis: a reader writes, \u201cI studied English for years at school, so I am certainly not a beginner \u2014 I will skip the placement test and start with the advanced chapters.\u201d One honest evening of experiments later, the B1 travel can-do fails. Where does this reader actually start, which trap almost caught them, and why does the method refuse the transcript?',
            solution: [
              'Name the trap \u2014 the false floor: experienced readers who never test assume beginner-level humility about money and a year of climbing on owned rungs is wasted; here the mirror-image, an assumed advanced start on unowned rungs, rides the same failure \u2014 the transcript was never tested.',
              'Run the law \u2014 a descriptor is a claim about performance, not about study history; the failing B1 travel can-do removes B1 as a placement, whatever the school years suggest.',
              'Hence \u2014 the scan descends: the A2 row holds (routine exchanges, simple background and needs), so the reader starts below B1 \u2014 at A2, with B1 as the first target and the advanced chapters left on the shelf until the rows say otherwise.',
              'Check \u2014 the evening of experiments cost nothing; the wrong start would have cost a stalled book, a bruised season and the same test run anyway, later and angrier.',
            ],
            figures: [
              {
                caption: 'The false-floor diagnosis: the story of years set against the failing B1 travel can-do \u2014 the verdict is to start below B1.',
                svg: falseFloorSvg(),
              },
            ],
            answer: 'the descriptor wins \u2014 start at A2 (below B1), B1 the first target; the trap was the false floor',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'The GLH budget: a reader the self-test places at B1 wants C1. Using the cumulative guideline midpoints, price the climb in hours; then budget it at 30 minutes a day and state the guideline horizon \u2014 remembering what kind of statement a horizon like this is allowed to be.',
            solution: [
              'Take \u2014 the cumulative guideline midpoints: B1 375 hours (range 350-400), C1 750 hours (range 700-800).',
              'Split \u2014 750 - 375 = 375: the B1-to-C1 climb costs about 375 guided hours by the midpoints.',
              'Take \u2014 the pace: 30 minutes a day accumulates 30 \u00d7 365 / 60 = 182.5 hours a year.',
              'Hence \u2014 375 / 182.5 is about two years: a guideline horizon, not a promise \u2014 background, intensity, age and exposure all move it.',
              'Check \u2014 budget with the ranges, not just the midpoints: the delta spans from 700 - 400 = 300 to 800 - 350 = 450 hours, so the honest horizon is a band around two years, wider at slower paces.',
            ],
            figures: [
              {
                caption: 'The hours timeline: about 375 guideline hours from B1 to C1, drawn from day one to about two years at 182.5 hours a year.',
                svg: hoursTimelineSvg(),
              },
            ],
            answer: 'about 375 guideline hours; at 182.5 hours a year, a two-year guideline horizon \u2014 a clock, not a promise',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'The institution\u2019s demand: a university\u2019s admission page asks for \u201cIELTS overall 7.0\u201d and never once prints the letters C1. Explain the page\u2019s arithmetic \u2014 why a number instead of the level name, why 6.5 cannot substitute, and why a candidate\u2019s 7.5 skill band in speaking does not soften the demand.',
            solution: [
              'Match \u2014 the institution wants C1 performance: demanding texts, meaning under the surface, flexible academic use; the page must convert that wish into evidence it can check.',
              'Take \u2014 the mapping is a reference, not an equating, and IELTS is not a level-based test; a number names a measurement, while the word C1 would only name a claim \u2014 the page buys the measurement.',
              'Split \u2014 6.5 sits on the B2/C1 border (many 6.5s at C1, some just below), so it cannot carry the demand; 7.0 is the first overall band safely inside the mapped C1 span of 7.0-8.0.',
              'Refuse the profile \u2014 the mapping reads OVERALL bands only; a 7.5 skill band in speaking is a profile note, not an overall, and no skill band maps to the CEFR.',
              'Hence \u2014 overall 7.0 is the honesty of the border converted into policy: the number cannot be argued with, and the border cannot be faked by it.',
            ],
            answer: 'the page asks 7.0 because the mapping is a reference: 6.5 is the B2/C1 border, 7.0 is the first safely-C1 overall band, and only overall bands map',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'The placement essay: \u201cTest the can-do, not the transcript.\u201d Write the defence \u2014 deploy the two traps, the borderline honesty of 6.5, and the two-year validity of scores, and close on what the ladder\u2019s currency actually is.',
            solution: [
              'Thesis \u2014 placement is a measurement problem, and measurements need instruments; a transcript is a story about hours, a can-do is a performance, and the ladder accepts only the second as payment.',
              'Trap one, the false ceiling \u2014 class names inflate while performance stands still: three years in \u201cadvanced\u201d classes do not move the B1 travel can-do one inch; the descriptor settles it, because the can-do either happens today or it does not.',
              'Trap two, the false floor \u2014 the untested veteran assumes beginner, buys the beginner course, and wastes a year on owned rungs; the self-test costs one quiet evening and finds the true floor before the wallet pays.',
              'The border \u2014 scores are evidence with edges: an overall 6.5 sits on the B2/C1 border, many of its holders at C1 and some just below, so the number narrows the search to two rows and the can-dos finish the job the score cannot.',
              'The clock \u2014 even scores expire: IELTS recommends two years of validity, grounded in second-language-loss research, so the transcript ages twice \u2014 once in hours since the sitting, once in skills faded since the use.',
              'Hence \u2014 test the can-do: the ladder\u2019s only currency is performance performed today, and every instrument in this lesson \u2014 the rows, the mapping, the clock \u2014 exists to keep the reader\u2019s pride from counterfeiting it.',
            ],
            answer: 'the can-do is the only admissible evidence; the transcript is a story about hours, and the ladder does not trade in hours',
          },
        ],
      },
    ],
  },
  { kind: 'para', text: 'The lesson closes by taking its own inventory. The self-test has been run \u2014 six paraphrased rows read from C2 down to A1, ticked only for performance performed today, and the first fully owned row has named your rung. The two traps have been named \u2014 the false ceiling that inflates a class name past its can-dos, and the false floor that buries an able reader under a beginner\u2019s assumption \u2014 and the one law defeats both: the descriptor is a claim about performance, not study history. The instruments have been weighed \u2014 the free self-test, the exam score read as evidence through an overall-band mapping that covers B1 and above and nothing below, and the Cambridge ladder whose certificates name their rungs. The border has been crossed honestly \u2014 6.5 sits between B2 and C1, which is why institutions wanting confident C1 ask for overall 7.0. And the clock has been wound \u2014 a guideline of roughly 90-100 cumulative hours at A1 rising to 1,000-1,200 at C2, moved by background, intensity, age and exposure, promising nothing. Lesson 1.3 begins the climb itself: the sentence\u2019s first anatomy \u2014 the subject-verb-object core, the capital letter\u2019s duty, and the full stop\u2019s covenant \u2014 the first chapter of craft aimed at the rung you have just, finally, honestly named.' },
]

/* lesson shell \u2014 assembled from the section arrays above */

export const lessonEng102: Lesson = {
  id: 'eng-where-the-reader-starts',
  number: '1.2',
  title: 'Where the Reader Starts',
  concepts: [
    'placement',
    'can-do self-test',
    'false ceiling',
    'false floor',
    'overall band',
    'borderline scores',
    'guided learning hours',
    'starting rung',
  ],
  objectives: [
    'Run an honest can-do self-test against the CEFR descriptors and name the rung it places you on',
    'Recognise the two placement traps \u2014 the false ceiling and the false floor \u2014 and refuse both',
    'Read an exam score as placement evidence, with its caveats: the overall band, the two-year validity, the borderline honesty of 6.5',
    'Choose a starting rung for this book from the can-dos, not from a transcript',
    'Explain why the guided-learning-hours table is a clock, not a promise',
  ],
  sources: ['cefr-coe-table1', 'ielts-scoring', 'ielts-cefr', 'cambridge-glh', 'murphy-egu-5e'],
  blocks: [...b12Open, ...b12SelfTest, ...b12Instruments, ...b12Borderline, ...b12Clock, ...b12Kit, ...b12Exercises],
}
