import type { Block } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const T = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const Arow = (x1: number, y1: number, x2: number, y2: number, color = c11.amber, w = 2): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/>${`<polygon points="${x2},${y2} ${x2 - 8},${y2 - 4} ${x2 - 8},${y2 + 4}" fill="${color}"/>`}`

const svgRoundFlow = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 180" role="img" aria-label="The rounding walk for the mean 6.5">${[
  Box(20, 30, 180, 40, c11.panel, c11.amber),
  T(110, 55, 'four skills: 7.0 6.5 6.0 6.5', 12),
  Arow(200, 50, 240, 50),
  Box(240, 30, 140, 40, c11.panel, c11.amber),
  T(310, 55, 'mean = 6.5', 12),
  Arow(380, 50, 420, 50),
  Box(420, 30, 120, 40, c11.panel2, c11.orange),
  T(480, 55, 'overall 6.5', 13, c11.ink, 'middle', '700'),
  T(280, 120, 'mean sits ON a half band \u2014 no rounding needed', 12, c11.tealInk),
  T(280, 145, '6.25 would be the tie that rounds UP to 6.5', 12, c11.tealInk),
].join('')}</svg>`

const svgPlacement = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 150" role="img" aria-label="Three reader profiles placed on the rung ladder">${[
  Box(20, 20, 100, 100, c11.panel, c11.amber, 6),
  T(70, 45, 'Reader P', 12, c11.tealInk),
  T(70, 68, 'routine', 11, c11.ink),
  T(70, 84, 'exchanges', 11, c11.ink),
  T(70, 110, 'A2', 16, c11.orange, 'middle', '700'),
  Box(150, 20, 100, 100, c11.panel, c11.amber, 6),
  T(200, 45, 'Reader Q', 12, c11.tealInk),
  T(200, 68, 'travel +', 11, c11.ink),
  T(200, 84, 'opinions', 11, c11.ink),
  T(200, 110, 'B1', 16, c11.orange, 'middle', '700'),
  Box(280, 20, 100, 100, c11.panel, c11.amber, 6),
  T(330, 45, 'Reader R', 12, c11.tealInk),
  T(330, 68, 'introduces', 11, c11.ink),
  T(330, 84, 'self only', 11, c11.ink),
  T(330, 110, 'A1', 16, c11.orange, 'middle', '700'),
  T(460, 60, 'the first fully', 11, c11.tealInk),
  T(460, 78, 'owned can-do row', 11, c11.tealInk),
  T(460, 96, 'names the rung', 11, c11.tealInk),
].join('')}</svg>`

const svgHoursSpan = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 560 170" role="img" aria-label="The two guideline-hour spans compared: A1 to B1 and B2 to C2">${[
  T(60, 40, 'A1', 13, c11.ink),
  Arow(80, 36, 190, 36, c11.amber, 3),
  T(135, 24, '280 h', 12, c11.ink),
  T(210, 40, 'A2', 13, c11.ink),
  Arow(230, 36, 330, 36, c11.amber, 3),
  T(280, 24, '185 h', 12, c11.ink),
  T(350, 40, 'B1', 13, c11.ink),
  T(420, 70, 'span 1: 95 to 375 = 280 hours across three steps', 12, c11.tealInk, 'start'),
  T(60, 120, 'B2', 13, c11.ink),
  Arow(80, 116, 300, 116, c11.orange, 3),
  T(190, 104, '550 h', 12, c11.ink),
  T(320, 120, 'C1', 13, c11.ink),
  Arow(340, 116, 460, 116, c11.orange, 3),
  T(400, 104, '350 h', 12, c11.ink),
  T(480, 120, 'C2', 13, c11.ink),
  T(420, 150, 'span 2: 550 to 1,100 = 550 hours across two steps', 12, c11.tealInk, 'start'),
].join('')}</svg>`

export const blocks10A8: Block[] = [
  {
    kind: 'exercises',
    title: 'Practice \u2014 pricing the ladder',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'The CEFR arranges its six levels under three broad bands. Match each band \u2014 Basic User, Independent User, Proficient User \u2014 to the level letters it contains, and state how the six rungs divide.',
            solution: [
              'Split \u2014 the letters A/B/C name the bands.',
              'Take \u2014 Basic User = A1 + A2; Independent User = B1 + B2; Proficient User = C1 + C2.',
              'Check \u2014 six levels, three bands, two rungs per band.',
            ],
            answer: 'Basic = A1-A2, Independent = B1-B2, Proficient = C1-C2',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A reader writes: \u201cI can describe my background and immediate needs in simple terms, and I handle routine exchanges.\u201d Which rung of the ladder does this reader stand on?',
            solution: [
              'Match \u2014 routine exchanges and simple descriptions of background are the A2 can-dos.',
              'Check \u2014 A1 is simpler (introductions and personal questions); B1 adds travel situations and opinions.',
            ],
            figures: [
              {
                caption: 'Three mini-profiles placed: the owned can-dos name each rung.',
                svg: svgPlacement,
              },
            ],
            answer: 'A2',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'Using the official cumulative guideline midpoints of the GLH table, how many hours does the climb from A1 to B1 hold \u2014 and how many does the climb from B2 to C2 hold?',
            solution: [
              'Take \u2014 cumulative midpoints: A1 95, A2 190, B1 375, B2 550, C1 750, C2 1,100.',
              'Split \u2014 A1\u2192B1 span: 95 to 375 = 280 hours of climb across three steps.',
              'Take \u2014 B2\u2192C2 span: 550 to 1,100 = 550 hours across two steps.',
              'Check \u2014 the later steps cost more per rung, the table is a guideline.',
            ],
            figures: [
              {
                caption: 'The two spans drawn: the early ladder is cheaper per rung than the late ladder.',
                svg: svgHoursSpan,
              },
            ],
            answer: 'A1\u2192B1 spans 280 guideline-hours; B2\u2192C2 spans 550',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'A candidate\u2019s four skill bands are 7.0, 6.5, 6.0 and 6.5. Walk the rounding law step by step and name the overall band.',
            figures: [
              {
                caption: 'The rounding walk for the mean 6.5',
                svg: svgRoundFlow,
              },
            ],
            solution: [
              'Split \u2014 add the four skills: 7.0 + 6.5 + 6.0 + 6.5 = 26.0.',
              'Take \u2014 divide by four: 26.0 / 4 = 6.5.',
              'Check \u2014 6.5 IS a half band; the overall is 6.5.',
            ],
            answer: 'overall 6.5',
          },
          {
            q: 'A second candidate scores 5.5, 5.5, 6.0 and 5.0 across the four skills. Run the same law \u2014 which overall band lands on the certificate?',
            solution: [
              'Split \u2014 add the four skills: 5.5 + 5.5 + 6.0 + 5.0 = 22.0.',
              'Take \u2014 divide by four: 22.0 / 4 = 5.5.',
              'Check \u2014 5.5 IS a half band; no tie rule is needed; the overall is 5.5.',
            ],
            answer: 'overall 5.5',
          },
          {
            q: 'A third candidate scores 6.5, 6.0, 6.0 and 6.5. The mean lands on an exact tie \u2014 which overall band does the law print, and why?',
            solution: [
              'Split \u2014 6.5 + 6.0 + 6.0 + 6.5 = 25.0.',
              'Take \u2014 25.0 / 4 = 6.25, an exact tie.',
              'Hence \u2014 the .25 tie rounds UP to the next half band: 6.5.',
            ],
            answer: 'overall 6.5 (the tie rounds up)',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'A candidate\u2019s certificate shows an overall band of 6.5 and a speaking skill of 7.5. A university demanding C1 asks for overall 7.0 \u2014 why does the strong speaking band not satisfy the page?',
            solution: [
              'Match \u2014 the official mapping uses OVERALL bands only; 6.5 sits on the B2/C1 border.',
              'Take \u2014 the 7.5 skill band does not move the overall; the mean of the four decides.',
              'Hence \u2014 institutions wanting confident C1 ask for overall 7.0 (7.0-8.0 maps to C1).',
            ],
            answer: 'the mapping reads overall bands; 6.5 is the borderline, 7.0 is confident C1',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: '\u201cLevels are can-do claims, not hours served.\u201d Defend this with the uneven guideline deltas and the honesty that IELTS is not a level-based test.',
            solution: [
              'Split \u2014 the claim separates two currencies: what a level certifies and what the clock measures. The GLH table itself wobbles \u2014 its own deltas run about 95, 185, 175, 200 and 350 hours between rungs \u2014 so hours cannot be the currency the ladder trades in.',
              'Take \u2014 the exam evidence agrees: IELTS is a continuum from band 0 to band 9, not a level-based test, and its mapping to the CEFR is a reading aid, not an equating; a single overall band can even sit on the border between two rungs.',
              'Hence \u2014 a level is certified by performance against descriptors, the can-do statements a candidate can actually enact, never by hours logged in a register or by one score on one morning.',
            ],
            answer: 'a level is certified by performance against descriptors, never by hours logged or a single score',
          },
        ],
      },
    ],
  },
  { kind: 'para', text: 'The lesson closes by taking its own inventory. The ladder is built \u2014 six rungs from A1 to C2 under the three bands of Basic, Independent and Proficient User, every rung a can-do claim and none of them a serving of hours. The clock has been read \u2014 Cambridge\u2019s guideline table climbs unevenly from about 95 cumulative hours at A1 to about 1,100 at C2, and the \u201capproximately 200 guided learning hours\u201d rule survives only as a slogan. The exams are parked on their rungs \u2014 the Cambridge qualifications, the IELTS overall-band mapping and the new TOEFL 1-6 scale \u2014 and the one law they carry, the overall-band mean with its upward ties, is now yours to compute. Lesson 1.2 turns the ladder on its most important subject yet \u2014 you: the placement question, and the honest hunt for where YOU start. Bring the same honesty to yourself that this lesson brought to the scale: tick what you own, test what you only recognise, and let the rung you truly stand on — not the one you wish for — choose your first chapter.' },
]
