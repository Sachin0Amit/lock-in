import type { Block } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const T = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

const svgStaircase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" role="img" aria-label="The six CEFR rungs from A1 to C2 grouped into three broad bands">${[
  Box(40, 40, 120, 340, 'none', c11.teal, 10),
  T(100, 88, 'PROFICIENT', 12, c11.tealInk),
  T(100, 106, 'USER', 12, c11.tealInk),
  Box(170, 40, 120, 340, 'none', c11.teal, 10),
  T(230, 88, 'INDEPENDENT', 12, c11.tealInk),
  T(230, 106, 'USER', 12, c11.tealInk),
  Box(300, 40, 120, 340, 'none', c11.teal, 10),
  T(360, 88, 'BASIC', 12, c11.tealInk),
  T(360, 106, 'USER', 12, c11.tealInk),
  Box(444, 292, 160, 64, c11.panel, c11.amber, 6),
  T(524, 320, 'A1', 20, c11.ink, 'middle', '700'),
  T(524, 340, 'simple needs', 11, c11.mid),
  Box(444, 222, 160, 64, c11.panel, c11.amber, 6),
  T(524, 250, 'A2', 20, c11.ink, 'middle', '700'),
  T(524, 270, 'routine tasks', 11, c11.mid),
  Box(438, 152, 172, 64, c11.panel2, c11.orange, 6),
  T(524, 180, 'B1', 20, c11.ink, 'middle', '700'),
  T(524, 200, 'travel + opinions', 11, c11.orange),
  Box(438, 82, 172, 64, c11.panel2, c11.orange, 6),
  T(524, 110, 'B2', 20, c11.ink, 'middle', '700'),
  T(524, 130, 'complex text', 11, c11.orange),
  Box(432, 12, 184, 64, c11.panel2, c11.orange, 6),
  T(524, 40, 'C1', 20, c11.ink, 'middle', '700'),
  T(524, 60, 'flexible + implicit', 11, c11.orange),
  T(524, -8, 'C2', 20, c11.ink, 'middle', '700'),
  T(524, 8, 'ease + nuance', 11, c11.orange),
].join('')}</svg>`

export const blocks10A1: Block[] = [
  { kind: 'heading', text: 'The map before the territory' },
  { kind: 'para', text: 'Before you climb, it helps to see the whole staircase. This book teaches English as a complete course, and this chapter is its map: everything that follows, from verb tenses to essay structure, hangs somewhere on the frame you are about to meet. That frame is the Common European Framework of Reference for Languages, published by the Council of Europe in 2001 and known everywhere by its short name, the CEFR. Its central promise is simple and quietly radical \u2014 it describes what you can actually do with a language, rather than how long you have studied one.' },
  { kind: 'para', text: 'The ladder has six rungs, named A1, A2, B1, B2, C1 and C2, and the letters are not decoration: A marks basic use, B marks independent use and C marks proficient use. The framework gathers these into three broad bands \u2014 \u2018Basic User\u2019 for A1 and A2, \u2018Independent User\u2019 for B1 and B2, and \u2018Proficient User\u2019 for C1 and C2 \u2014 and you will meet those headings again and again throughout this course. Each level is defined by can-do descriptors, short claims such as being able to introduce yourself, to handle the routine transactions of daily life, or to read a complex text and follow its argument. Notice what those claims measure: performance, not attendance. The descriptors never ask how many hours you have logged; they ask only what you can do, here and now.' },
  { kind: 'callout', tone: 'insight', title: 'Why a ladder, not a line', text: 'It is tempting to imagine progress as one straight road, so that reaching B1 feels like arriving at \u201chalfway to fluent\u201d. The CEFR refuses that picture, and its designers had a reason. The framework describes layers of ability rather than distance travelled: a B1 user is not a weakened C1 user but a different kind of speaker, one who manages ordinary life in the language while the C1 user bends it to new and subtle purposes. That layered design is also why the 2020 Companion Volume could extend the framework with fresh descriptors for mediation, online communication and plurilingual or pluricultural competence without moving a single rung. The scale stayed where it was; the map simply grew more honest about what real language users do.' },
  { kind: 'para', text: 'Figure 1 lays the whole structure out in one picture, and it rewards a slow look. The three tall outlined columns are the broad bands, Basic, Independent and Proficient, and the six rungs stacked beside them are the individual levels, from A1 at the bottom to C2 at the top. Watch how the rungs rise like a staircase: each one rests on the last, because nobody sheds their A2 abilities on the way to B1, they simply add new ones on top. The short labels beside each level are handy shorthand, nothing more. When you want the true definition of any rung, you go back to the descriptors themselves, which is exactly what the rest of this chapter sets out to do.' },
  { kind: 'figure', caption: 'Figure 1 \u2014 the six CEFR rungs (A1 to C2), grouped into the three broad bands. The labels are keywords, not definitions; the descriptors are the definitions.', svg: svgStaircase },
  { kind: 'para', text: 'So how should a self-learner put this map to work? First, place yourself honestly on one rung, guided by the descriptors rather than by memories of past courses, because the ladder records only what you can do today. Second, read one rung up and note what it asks of you: every chapter in this course serves particular rungs of the ladder, so knowing your level tells you which lessons will move you forward, and none of them are filler. Third, expect the climb to steepen as you rise, since the descriptors deliberately shift from concrete, familiar situations toward abstract and nuanced ones. Wherever you begin, the promise of this chapter stays the same: the CEFR gives you a shared, stable vocabulary for progress, so you always know where you stand and what to reach for next.' },
]
