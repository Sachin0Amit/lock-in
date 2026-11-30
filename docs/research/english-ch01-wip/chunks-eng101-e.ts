import type { Block } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const T = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const A = (x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>${`<polygon points="${x2},${y2} ${x2 - 8},${y2 - 4} ${x2 - 8},${y2 + 4}" fill="${color}"/>`}`

const svgRound = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" role="img" aria-label="The IELTS overall-band rounding law with three official worked examples">${[
  Box(170, 20, 300, 52, c11.panel, c11.amber),
  T(320, 42, 'mean of the four skills', 13, c11.ink),
  T(320, 60, 'nearest half band', 13, c11.ink, 'middle', '700'),
  A(270, 72, 170, 120),
  A(370, 72, 470, 120),
  Box(60, 120, 220, 52, c11.panel2, c11.orange),
  T(170, 142, 'exact .25 tie', 13),
  T(170, 160, 'round UP to half band', 13),
  Box(360, 120, 220, 52, c11.panel2, c11.orange),
  T(470, 142, 'exact .75 tie', 13),
  T(470, 160, 'round UP to whole band', 13),
  Box(40, 220, 180, 110, c11.panel, c11.amber),
  T(130, 248, '(6.5, 6.5, 5.0, 7.0)', 11),
  T(130, 268, 'mean 6.25', 12),
  T(130, 296, 'overall 6.5', 15, c11.green, 'middle', '700'),
  Box(230, 220, 180, 110, c11.panel, c11.amber),
  T(320, 248, '(4.0, 3.5, 4.0, 4.0)', 11),
  T(320, 268, 'mean 3.875', 12),
  T(320, 296, 'overall 4.0', 15, c11.green, 'middle', '700'),
  Box(420, 220, 180, 110, c11.panel, c11.amber),
  T(510, 248, '(6.5, 6.5, 5.5, 6.0)', 11),
  T(510, 268, 'mean 6.125', 12),
  T(510, 296, 'overall 6.0', 15, c11.green, 'middle', '700'),
  T(320, 350, 'nearest half band; ties (.25 / .75) round UP', 12, c11.tealInk),
].join('')}</svg>`

export const blocks10A5: Block[] = [
  { kind: 'heading', text: 'The overall band, computed honestly' },
  { kind: 'para', text: 'Every IELTS certificate reports one OVERALL band beside the four skill bands \u2014 Listening, Reading, Writing and Speaking \u2014 and it is the overall that institutions quote back at applicants. The official law that produces it is deliberately short: the overall band is the mean of the four skills, rounded to the NEAREST half band. Two tie rules then pin down every edge case the mean can land on. An exact .25 tie rounds UP to the next half band, and an exact .75 tie rounds UP to the next whole band. That is the entire arithmetic \u2014 no truncation, no weighting, no favouritism toward the strongest skill.' },
  { kind: 'figure', caption: 'Figure 4 \u2014 the IELTS overall-band rounding law, with the three official worked examples computed beneath it.', svg: svgRound },
  { kind: 'para', text: 'Walk the three official worked examples and the law turns mechanical. The quadruple (6.5, 6.5, 5.0, 7.0) has mean 6.25 \u2014 an exact tie \u2014 so it rounds UP to an overall of 6.5. The quadruple (4.0, 3.5, 4.0, 4.0) has mean 3.875, which is nearer 4.0 than 3.5, so the overall lands on 4.0 without invoking any tie rule at all. The quadruple (6.5, 6.5, 5.5, 6.0) has mean 6.125, nearer 6.0 than 6.5, so the overall settles on 6.0 by the same nearest-neighbour route. Notice the balance the officials chose to print: two of the three examples are ties resolved upward, and only one rounds by distance alone.' },
  { kind: 'para', text: 'Honesty about the overall begins with what reads it: the official IELTS\u2013CEFR mapping uses OVERALL bands only, never the four skill bands \u2014 institutions read the single overall figure, not the profile behind it. IELTS itself is deliberately not a level-based test; it is a continuum running from band 0 to band 9 in half bands, and the CEFR mapping printed beside it is a reference for interpretation, not an equating that welds two different instruments together. The certificate is dated, too: scores are recommended to be treated as valid for two years, a horizon grounded in second-language-loss research \u2014 the observation that unused skills fade, so an old band may no longer describe its owner. One number, then: precisely computed, honestly labelled, honestly dated.' },
  { kind: 'callout', tone: 'warn', title: 'The half band is the atom', text: 'The scale moves in half bands and in nothing smaller \u2014 a mean of 6.25 does not exist on any certificate, because 6.25 is not a band, it is an input to the rounding law. That law is the only arithmetic anywhere on the ladder. Every quadruple of skill bands runs the same three moves \u2014 take the mean, go to the nearest half band, break ties upward \u2014 and out comes exactly one overall band. Learn it once and it transfers to every mock test, every practice quadruple, every real sitting; if a practice book ever prints 6.25 as a final overall, the book made the error, not the candidate.' },
]
