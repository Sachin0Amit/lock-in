import type { Block } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const T = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Bar = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`

const svgGlh = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 380" role="img" aria-label="Cumulative guided learning hours to reach each CEFR level, the official Cambridge guideline ranges">${[
  `<rect x="167" y="40" width="5" height="26" fill="${c11.panel}"/>`,
  Bar(130, 40, 40, 26, c11.panel2, c11.orange),
  T(122, 58, 'A1', 13, c11.ink, 'end'),
  T(184, 58, '95 h', 13, c11.ink, 'start'),
  `<rect x="205" y="92" width="8" height="26" fill="${c11.panel}"/>`,
  Bar(130, 92, 79, 26, c11.panel2, c11.orange),
  T(122, 110, 'A2', 13, c11.ink, 'end'),
  T(223, 110, '190 h', 13, c11.ink, 'start'),
  `<rect x="276" y="144" width="21" height="26" fill="${c11.panel}"/>`,
  Bar(130, 144, 156, 26, c11.panel2, c11.orange),
  T(122, 162, 'B1', 13, c11.ink, 'end'),
  T(300, 162, '375 h', 13, c11.ink, 'start'),
  `<rect x="338" y="196" width="42" height="26" fill="${c11.panel}"/>`,
  Bar(130, 196, 229, 26, c11.panel2, c11.orange),
  T(122, 214, 'B2', 13, c11.ink, 'end'),
  T(373, 214, '550 h', 13, c11.ink, 'start'),
  `<rect x="422" y="248" width="41" height="26" fill="${c11.panel}"/>`,
  Bar(130, 248, 313, 26, c11.panel2, c11.orange),
  T(122, 266, 'C1', 13, c11.ink, 'end'),
  T(457, 266, '750 h', 13, c11.ink, 'start'),
  `<rect x="547" y="300" width="83" height="26" fill="${c11.panel}"/>`,
  Bar(130, 300, 458, 26, c11.panel2, c11.orange),
  T(122, 318, 'C2', 13, c11.ink, 'end'),
  T(632, 318, '1,100 h', 13, c11.ink, 'end'),
  `<line x1="130" y1="368" x2="632" y2="368" stroke="${c11.ink}" stroke-width="1.5"/>`,
  T(130, 362, '0'),
  T(213, 362, '200'),
  T(297, 362, '400'),
  T(380, 362, '600'),
  T(463, 362, '800'),
  T(547, 362, '1,000'),
  T(632, 362, '1,200', 11, c11.ink, 'end'),
].join('')}</svg>`

export const blocks10A3: Block[] = [
  { kind: 'heading', text: 'The clock beside the ladder' },
  { kind: 'para', text: 'The clock in this lesson is a table: the cumulative guided-learning-hours count that Cambridge publishes for the CEFR rungs, read from complete beginner upwards. Its hours measure guided learning \u2014 supervised study in a classroom or with a tutor, following a course \u2014 rather than solitary reading or film-watching at home. Cambridge offers the table as a guideline, a way of sizing the journey before anyone commits years or money to it, and not as a promise about how fast any particular learner will move. This lesson now reads that clock against the ladder itself, rung by rung, and asks what the numbers honestly say.' },
  { kind: 'figure', caption: 'cumulative guided learning hours (official guideline ranges, from complete beginner). A clock, not a promise.', svg: svgGlh },
  { kind: 'para', text: 'Read from the bottom, the table is a running total, and its ranges are worth reading aloud. A1 sits at roughly 90 to 100 cumulative hours, A2 at 180 to 200, B1 at 350 to 400, B2 at 500 to 600, C1 at 700 to 800, and C2 at 1,000 to 1,200 from complete beginner. Travelling with the table is the official rule of thumb, repeated in syllabus after syllabus: each step of the ladder takes \u201capproximately 200 guided learning hours\u201d. Set beside the figure above, the slogan looks plausible at a glance \u2014 the midpoints rise in steady-looking increments, and 1,200 hours spread over six rungs comes to almost exactly 200 apiece.' },
  { kind: 'para', text: 'Total up the gaps between rungs, though, and the tidy slogan starts to wobble. The table\u2019s own mean steps run about 95 hours from A1 to A2, about 185 from A2 to B1, about 175 from B1 to B2, and about 200 from B2 to C1 \u2014 and then about 350 from C1 to C2, the largest single jump on the ladder by a wide margin. The early steps are the cheap ones; the final step costs more than double the average of everything before it. Read this way, the \u201c200 guided learning hours\u201d rule is a slogan, and the table \u2014 with its ranges, midpoints and uneven gaps \u2014 is the honest instrument.' },
  { kind: 'callout', tone: 'warn', title: 'Ranges, not points', text: 'Cambridge is explicit that the table is \u201cintended as a guideline only\u201d. A learner\u2019s background, the intensity of study, age, and exposure to the language outside class all move the real number \u2014 sometimes by hundreds of hours in either direction. Two learners can share the same B1 classroom and still need very different totals to stand at the same height on the ladder. So plan with the ranges, not the midpoints: treat every figure as a band to budget around, never a finish line to book.' },
]
