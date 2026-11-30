/* ==================================================================
 * English — chapter 1 "The Ladder and the Basics" — IN PROGRESS (1 of 4).
 *
 * OPENED by LANG RUN 1 (2026-12-01, the language lane's first fire) with
 * lesson 1.1; seats 1.2-1.4 ride the next fire per the banked specs.
 *
 * The seat: 1.1 'The CEFR's Six Rungs' — the framework (2001, the 2020
 * Companion Volume), the six rungs and three broad bands, the global-scale
 * can-dos, the guided-learning-hours clock, the exam ladder (Cambridge,
 * IELTS with the rounding law, the TOEFL Jan-2026 1-6 scale), and this
 * book's own chapters parked on the rungs.
 *
 * PROVENANCE: ground = the run's reference-scan-first pass (v9.2 amendment
 * 9): the CEFR global scale + level descriptions (coe.int), the IELTS
 * scoring page + the IELTS-and-the-CEFR mapping (ielts.org), the TOEFL
 * Jan-2026 score-scale update (ets.org), the Cambridge guided-learning-hours
 * table (support.cambridgeenglish.org), WALS feature 81A, Krashen's
 * Principles and Practice (1982), Murre & Dros 2015, SM-2, Murphy's English
 * Grammar in Use 5e — every URL in docs/project/SOURCE_LOG.md under the
 * LANG RUN 1 block. Every ARITHMETIC fact is brute-force pinned in
 * docs/research/english-ch01-wip/pin_check_eng101.py (57/57 GREEN) and
 * re-checked by scripts/verify-english-ch01.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every descriptor paraphrase, figure,
 * quiz item and exercise below is OUR OWN.
 *
 * The chapter's planned census is the HONEST 4-lesson shape: the ten
 * TOC-leak lines (six Murphy-unit leaks, the phonetic alphabet, and the
 * Drive artifacts 'Points' / 'Describing Where Things Are') were trimmed
 * with dispositions recorded in ENG_CH01_MASTER_PLAN.md §1 — the census
 * below carries the three remaining titles only.
 *
 * Assembled by scripts/assemble_eng1.py from the nine chunk modules
 * docs/research/english-ch01-wip/chunks-eng101-{a,b,c,d,e,i,f,g,h}.ts
 * (helper dedup: first definition wins; the redefinitions were
 * byte-identical by construction).
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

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
  T(602, 318, '1,100 h', 13, c11.ink, 'start'),
  `<line x1="130" y1="368" x2="632" y2="368" stroke="${c11.ink}" stroke-width="1.5"/>`,
  T(130, 362, '0'),
  T(213, 362, '200'),
  T(297, 362, '400'),
  T(380, 362, '600'),
  T(463, 362, '800'),
  T(547, 362, '1,000'),
  T(630, 362, '1,200'),
].join('')}</svg>`
const svgMap = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 420" role="img" aria-label="Exam ladder mapped to the CEFR rungs">${[
  T(205, 24, 'CAMBRIDGE', 12, c11.tealInk),
  T(395, 24, 'IELTS OVERALL', 12, c11.tealInk),
  T(555, 24, 'TOEFL iBT', 12, c11.tealInk),
  // A1
  Box(20, 40, 64, 44, c11.panel, c11.amber),
  T(52, 67, 'A1', 15, c11.ink, 'middle', '700'),
  Box(110, 40, 190, 44, c11.panel2, c11.orange),
  T(205, 67, 'pre-A1: YLE Starters/Movers', 12, c11.orange),
  Box(320, 40, 150, 44, c11.panel, c11.teal),
  T(395, 67, 'no official mapping', 12, c11.tealInk),
  Box(490, 40, 130, 44, c11.panel2, c11.amber),
  T(555, 67, '1-1.5', 13, c11.amber),
  // A2
  Box(20, 100, 64, 44, c11.panel, c11.amber),
  T(52, 127, 'A2', 15, c11.ink, 'middle', '700'),
  Box(110, 100, 190, 44, c11.panel2, c11.orange),
  T(205, 127, 'A2 Key (KET)', 13, c11.orange),
  Box(320, 100, 150, 44, c11.panel, c11.teal),
  T(395, 127, 'no official mapping', 12, c11.tealInk),
  Box(490, 100, 130, 44, c11.panel2, c11.amber),
  T(555, 127, '2-2.5', 13, c11.amber),
  // B1
  Box(20, 160, 64, 44, c11.panel, c11.amber),
  T(52, 187, 'B1', 15, c11.ink, 'middle', '700'),
  Box(110, 160, 190, 44, c11.panel2, c11.orange),
  T(205, 187, 'B1 Preliminary (PET)', 13, c11.orange),
  Box(320, 160, 150, 44, c11.panel, c11.teal),
  T(395, 187, '4.0-5.0', 13, c11.tealInk),
  Box(490, 160, 130, 44, c11.panel2, c11.amber),
  T(555, 187, '3-3.5', 13, c11.amber),
  // B2
  Box(20, 220, 64, 44, c11.panel, c11.amber),
  T(52, 247, 'B2', 15, c11.ink, 'middle', '700'),
  Box(110, 220, 190, 44, c11.panel2, c11.orange),
  T(205, 247, 'B2 First (FCE)', 13, c11.orange),
  Box(320, 220, 150, 44, c11.panel, c11.teal),
  T(395, 247, '5.5-6.5', 13, c11.tealInk),
  Box(490, 220, 130, 44, c11.panel2, c11.amber),
  T(555, 247, '4-4.5', 13, c11.amber),
  // C1
  Box(20, 280, 64, 44, c11.panel, c11.amber),
  T(52, 307, 'C1', 15, c11.ink, 'middle', '700'),
  Box(110, 280, 190, 44, c11.panel2, c11.orange),
  T(205, 307, 'C1 Advanced (CAE)', 13, c11.orange),
  Box(320, 280, 150, 44, c11.panel, c11.teal),
  T(395, 307, '7.0-8.0', 13, c11.tealInk),
  Box(490, 280, 130, 44, c11.panel2, c11.amber),
  T(555, 307, '5-5.5', 13, c11.amber),
  // C2
  Box(20, 340, 64, 44, c11.panel, c11.amber),
  T(52, 367, 'C2', 15, c11.ink, 'middle', '700'),
  Box(110, 340, 190, 44, c11.panel2, c11.orange),
  T(205, 367, 'C2 Proficiency (CPE)', 13, c11.orange),
  Box(320, 340, 150, 44, c11.panel, c11.teal),
  T(395, 367, '8.5-9.0', 13, c11.tealInk),
  Box(490, 340, 130, 44, c11.panel2, c11.amber),
  T(555, 367, '6', 13, c11.amber),
].join('')}</svg>`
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
const blocks10A1: Block[] = [
  { kind: 'heading', text: 'The map before the territory' },
  { kind: 'para', text: 'Before you climb, it helps to see the whole staircase. This book teaches English as a complete course, and this chapter is its map: everything that follows, from verb tenses to essay structure, hangs somewhere on the frame you are about to meet. That frame is the Common European Framework of Reference for Languages, published by the Council of Europe in 2001 and known everywhere by its short name, the CEFR. Its central promise is simple and quietly radical \u2014 it describes what you can actually do with a language, rather than how long you have studied one.' },
  { kind: 'para', text: 'The ladder has six rungs, named A1, A2, B1, B2, C1 and C2, and the letters are not decoration: A marks basic use, B marks independent use and C marks proficient use. The framework gathers these into three broad bands \u2014 \u2018Basic User\u2019 for A1 and A2, \u2018Independent User\u2019 for B1 and B2, and \u2018Proficient User\u2019 for C1 and C2 \u2014 and you will meet those headings again and again throughout this course. Each level is defined by can-do descriptors, short claims such as being able to introduce yourself, to handle the routine transactions of daily life, or to read a complex text and follow its argument. Notice what those claims measure: performance, not attendance. The descriptors never ask how many hours you have logged; they ask only what you can do, here and now.' },
  { kind: 'callout', tone: 'insight', title: 'Why a ladder, not a line', text: 'It is tempting to imagine progress as one straight road, so that reaching B1 feels like arriving at \u201chalfway to fluent\u201d. The CEFR refuses that picture, and its designers had a reason. The framework describes layers of ability rather than distance travelled: a B1 user is not a weakened C1 user but a different kind of speaker, one who manages ordinary life in the language while the C1 user bends it to new and subtle purposes. That layered design is also why the 2020 Companion Volume could extend the framework with fresh descriptors for mediation, online communication and plurilingual or pluricultural competence without moving a single rung. The scale stayed where it was; the map simply grew more honest about what real language users do.' },
  { kind: 'para', text: 'Figure 1 lays the whole structure out in one picture, and it rewards a slow look. The three tall outlined columns are the broad bands, Basic, Independent and Proficient, and the six rungs stacked beside them are the individual levels, from A1 at the bottom to C2 at the top. Watch how the rungs rise like a staircase: each one rests on the last, because nobody sheds their A2 abilities on the way to B1, they simply add new ones on top. The short labels beside each level are handy shorthand, nothing more. When you want the true definition of any rung, you go back to the descriptors themselves, which is exactly what the rest of this chapter sets out to do.' },
  { kind: 'figure', caption: 'Figure 1 \u2014 the six CEFR rungs (A1 to C2), grouped into the three broad bands. The labels are keywords, not definitions; the descriptors are the definitions.', svg: svgStaircase },
  { kind: 'para', text: 'So how should a self-learner put this map to work? First, place yourself honestly on one rung, guided by the descriptors rather than by memories of past courses, because the ladder records only what you can do today. Second, read one rung up and note what it asks of you: every chapter in this course serves particular rungs of the ladder, so knowing your level tells you which lessons will move you forward, and none of them are filler. Third, expect the climb to steepen as you rise, since the descriptors deliberately shift from concrete, familiar situations toward abstract and nuanced ones. Wherever you begin, the promise of this chapter stays the same: the CEFR gives you a shared, stable vocabulary for progress, so you always know where you stand and what to reach for next.' },
]

const blocks10A2: Block[] = [
  { kind: 'heading', text: 'Six rungs, three bands' },
  { kind: 'para', text: 'The six rungs carry two-part names: the letter names the broad band, the number counts the rung inside it. A1 and A2 belong to the Basic User band, B1 and B2 to the Independent User band, and C1 and C2 to the Proficient User band. A change of number climbs within a band; a change of letter crosses into a new one, as when A2 gives way to B1. Bands are the ladder\u2019s regions; rungs are where you actually stand.' },
  { kind: 'para', text: 'Each rung\u2019s official summary lives in one document: the global scale, published by the Council of Europe, which every level of the framework borrows rather than rewrites. The CEFR\u2019s finer grids elaborate the same claims skill by skill, so a descriptor met anywhere is a window onto a summary you can read in one breath. The summaries climb like the ladder itself \u2014 from the concrete and personal toward the abstract and nuanced.' },
  { kind: 'table', head: ['Rung', 'Band', 'What the descriptor certifies (keywords)'], rows: [
    ['A1', 'Basic User', 'introductions; simple personal questions; slow, helped interaction'],
    ['A2', 'Basic User', 'routine exchanges; background and immediate needs'],
    ['B1', 'Independent User', 'clear standard input; travel; connected text; reasons'],
    ['B2', 'Independent User', 'complex concrete and abstract text; unstrained interaction; defended viewpoint'],
    ['C1', 'Proficient User', 'demanding texts; implicit meaning; flexible social, academic, professional use'],
    ['C2', 'Proficient User', 'everything heard or read; coherent summaries; finer shades'],
  ] },
  { kind: 'para', text: 'Climb from the bottom, where the claims are small and concrete. At A1 the learner can present themselves and introduce other people, put and answer simple questions of a personal kind, and keep an exchange alive only while the other side speaks slowly and helps. A2 widens the reach: routine exchanges on familiar matters, plus simple descriptions of the learner\u2019s background and immediate needs. B1, the first independent rung, follows the main points of clear, standard input on familiar matters, copes with most situations a journey raises, writes connected text on familiar topics, and gives reasons for opinions and plans.' },
  { kind: 'para', text: 'Past the middle, concrete gives way to abstract. A B2 learner grasps the main ideas of complex text, concrete or abstract alike, talks with native speakers without strain for either party, and writes detailed text that defends a viewpoint, weighing its advantages and disadvantages. A C1 learner handles long, demanding texts and catches implicit meaning, flexes the language across social, academic and professional purposes, and produces well-structured, detailed text on complex subjects. At the top, the Council of Europe\u2019s global scale credits a learner with comfort in almost everything heard or read, coherent summaries and rebuilt arguments, and what it calls \u201cfiner shades of meaning\u201d even in complex situations.' },
  { kind: 'terms', items: [
    { term: 'can-do descriptor', def: 'A short claim about what a learner can do with the language, such as introducing themselves or following an argument. Each claim is settled by watching actual performance.' },
    { term: 'global scale', def: 'The Council of Europe\u2019s single summary ladder: one compact statement per level from A1 to C2. Every rung of the framework borrows its summary from this source.' },
    { term: 'Companion Volume 2020', def: 'The Council of Europe\u2019s 2020 update of the 2001 framework, adding mediation, online communication and plurilingual/pluricultural competence. The six rungs stayed exactly where they were.' },
    { term: 'basic / independent / proficient user', def: 'The three broad bands: Basic User for A1 and A2, Independent User for B1 and B2, Proficient User for C1 and C2. The level letters come from these band names.' },
    { term: 'CEFR', def: 'The Common European Framework of Reference for Languages, published by the Council of Europe in 2001. It defines the six rungs through can-do descriptors.' },
  ] },
  { kind: 'para', text: 'Read every descriptor as a claim about performance, not a record of study history. The ladder certifies what you can do today, so a learner who cannot yet handle B1 travel situations is not B1, whatever years of classes sit behind them. Evidence of doing is the only currency the ladder accepts.' },
  { kind: 'callout', tone: 'definition', title: 'The descriptor is the unit', text: 'The can-do descriptor is the atomic unit of the ladder. Levels are not counted in hours or chapters; a learner is placed by checking which claims hold, one by one. Even the Companion Volume could grow the framework in 2020 only by writing new descriptors, while the rungs stayed still.' },
]

const blocks10A3: Block[] = [
  { kind: 'heading', text: 'The clock beside the ladder' },
  { kind: 'para', text: 'The clock in this lesson is a table: the cumulative guided-learning-hours count that Cambridge publishes for the CEFR rungs, read from complete beginner upwards. Its hours measure guided learning \u2014 supervised study in a classroom or with a tutor, following a course \u2014 rather than solitary reading or film-watching at home. Cambridge offers the table as a guideline, a way of sizing the journey before anyone commits years or money to it, and not as a promise about how fast any particular learner will move. This lesson now reads that clock against the ladder itself, rung by rung, and asks what the numbers honestly say.' },
  { kind: 'figure', caption: 'Figure 2 \u2014 cumulative guided learning hours (official guideline ranges, from complete beginner). A clock, not a promise.', svg: svgGlh },
  { kind: 'para', text: 'Read from the bottom, the table is a running total, and its ranges are worth reading aloud. A1 sits at roughly 90 to 100 cumulative hours, A2 at 180 to 200, B1 at 350 to 400, B2 at 500 to 600, C1 at 700 to 800, and C2 at 1,000 to 1,200 from complete beginner. Travelling with the table is the official rule of thumb, repeated in syllabus after syllabus: each step of the ladder takes \u201capproximately 200 guided learning hours\u201d. Set beside the figure above, the slogan looks plausible at a glance \u2014 the midpoints rise in steady-looking increments, and 1,200 hours spread over six rungs comes to almost exactly 200 apiece.' },
  { kind: 'para', text: 'Total up the gaps between rungs, though, and the tidy slogan starts to wobble. The table\u2019s own mean steps run about 95 hours from A1 to A2, about 185 from A2 to B1, about 175 from B1 to B2, and about 200 from B2 to C1 \u2014 and then about 350 from C1 to C2, the largest single jump on the ladder by a wide margin. The early steps are the cheap ones; the final step costs more than double the average of everything before it. Read this way, the \u201c200 guided learning hours\u201d rule is a slogan, and the table \u2014 with its ranges, midpoints and uneven gaps \u2014 is the honest instrument.' },
  { kind: 'callout', tone: 'warn', title: 'Ranges, not points', text: 'Cambridge is explicit that the table is \u201cintended as a guideline only\u201d. A learner\u2019s background, the intensity of study, age, and exposure to the language outside class all move the real number \u2014 sometimes by hundreds of hours in either direction. Two learners can share the same B1 classroom and still need very different totals to stand at the same height on the ladder. So plan with the ranges, not the midpoints: treat every figure as a band to budget around, never a finish line to book.' },
]

const blocks10A4: Block[] = [
  { kind: 'heading', text: 'The exams parked on the rungs' },
  { kind: 'para', text: 'The exam bodies publish ladders of their own, and each claims to clip neatly onto the same six CEFR rungs. The Cambridge ladder runs A2 Key, B1 Preliminary, B2 First, C1 Advanced and C2 Proficiency, with the Young Learners tests Starters and Movers parked below the bottom rung as a pre-A1 warm-up for children. Every Cambridge certificate also carries a scale score, and the C1 Advanced pass band sits at scale score 180-199, which is precisely how a certificate names its rung. Figure 3 parks the ladders side by side on the rungs, and the first thing to notice is that they do not all climb to the same height.' },
  { kind: 'figure', caption: 'Figure 3 \u2014 where the exams park on the six rungs: the Cambridge qualifications, the IELTS overall-band ranges, and the TOEFL iBT half-band steps.', svg: svgMap },
  { kind: 'para', text: 'IELTS prints a 0-9 band scale in half bands, and every whole band carries a skill label: 9 Expert, 8 Very good, 7 Good, 6 Competent, 5 Modest, 4 Limited, 3 Extremely limited, 2 Intermittent, 1 Non-user and 0 Did not attempt. The number admissions actually ask for, however, is the overall band, and that is the one IELTS maps to the CEFR: 4.0-5.0 covers B1, 5.5-6.5 covers B2, 7.0-8.0 covers C1 and 8.5-9.0 covers C2. Nothing below B1 is officially mapped, which is why the A1 and A2 rows of the chart carry no IELTS range at all. The skill labels travel on the four per-skill scores; the offer letter almost always quotes the overall instead.' },
  { kind: 'para', text: 'The TOEFL iBT moved in January 2026 to a 1-6 scale in half-band steps aligned directly to the CEFR: 1-1.5 sits at A1, 2-2.5 at A2, 3-3.5 at B1, 4-4.5 at B2, 5-5.5 at C1 and 6 at C2. Where IELTS leaves the bottom rungs unmapped, the new TOEFL scale reaches every rung of the chart, A1 included. For two years the legacy 0-120 total \u2014 the sum of the four 0-30 section scores \u2014 keeps riding along on score reports, so admissions offices can read old and new results side by side. One exam, two scales, and a two-year overlap to stitch them together.' },
  { kind: 'callout', tone: 'exam', title: 'C1 is the workhorse rung', text: 'ielts.org calls C1 the most widely accepted level for university admission in English-speaking countries, and hangs that claim on an overall band of 7.0-8.0. Read most admission pages closely and the demand is for the OVERALL band, not the skill bands: a candidate strong in reading but lighter in writing can still miss an offer set at overall 7.0. That is why C1 is the workhorse rung of the chart \u2014 it is where the exam industry makes its sales and where university gates are set. Learn the ladder, but watch the overall band.' },
]

const blocks10A5: Block[] = [
  { kind: 'heading', text: 'The overall band, computed honestly' },
  { kind: 'para', text: 'Every IELTS certificate reports one OVERALL band beside the four skill bands \u2014 Listening, Reading, Writing and Speaking \u2014 and it is the overall that institutions quote back at applicants. The official law that produces it is deliberately short: the overall band is the mean of the four skills, rounded to the NEAREST half band. Two tie rules then pin down every edge case the mean can land on. An exact .25 tie rounds UP to the next half band, and an exact .75 tie rounds UP to the next whole band. That is the entire arithmetic \u2014 no truncation, no weighting, no favouritism toward the strongest skill.' },
  { kind: 'figure', caption: 'Figure 4 \u2014 the IELTS overall-band rounding law, with the three official worked examples computed beneath it.', svg: svgRound },
  { kind: 'para', text: 'Walk the three official worked examples and the law turns mechanical. The quadruple (6.5, 6.5, 5.0, 7.0) has mean 6.25 \u2014 an exact tie \u2014 so it rounds UP to an overall of 6.5. The quadruple (4.0, 3.5, 4.0, 4.0) has mean 3.875, which is nearer 4.0 than 3.5, so the overall lands on 4.0 without invoking any tie rule at all. The quadruple (6.5, 6.5, 5.5, 6.0) has mean 6.125, nearer 6.0 than 6.5, so the overall settles on 6.0 by the same nearest-neighbour route. Notice the balance the officials chose to print: two of the three examples are ties resolved upward, and only one rounds by distance alone.' },
  { kind: 'para', text: 'Honesty about the overall begins with what reads it: the official IELTS\u2013CEFR mapping uses OVERALL bands only, never the four skill bands \u2014 institutions read the single overall figure, not the profile behind it. IELTS itself is deliberately not a level-based test; it is a continuum running from band 0 to band 9 in half bands, and the CEFR mapping printed beside it is a reference for interpretation, not an equating that welds two different instruments together. The certificate is dated, too: scores are recommended to be treated as valid for two years, a horizon grounded in second-language-loss research \u2014 the observation that unused skills fade, so an old band may no longer describe its owner. One number, then: precisely computed, honestly labelled, honestly dated.' },
  { kind: 'callout', tone: 'warn', title: 'The half band is the atom', text: 'The scale moves in half bands and in nothing smaller \u2014 a mean of 6.25 does not exist on any certificate, because 6.25 is not a band, it is an input to the rounding law. That law is the only arithmetic anywhere on the ladder. Every quadruple of skill bands runs the same three moves \u2014 take the mean, go to the nearest half band, break ties upward \u2014 and out comes exactly one overall band. Learn it once and it transfers to every mock test, every practice quadruple, every real sitting; if a practice book ever prints 6.25 as a final overall, the book made the error, not the candidate.' },
]

const blocks10A5b: Block[] = [
  { kind: 'heading', text: 'Reading the scale in practice' },
  { kind: 'para', text: 'A framework earns its keep when a real decision leans on it, so watch one being made. An institution in an English-speaking country sets an admission bar: it wants students who can follow demanding lectures, read long assignments and write structured essays without strain. That wish is a can-do description, and the CEFR gives it a name \u2014 C1. The institution then asks each applicant\u2019s test for evidence, and the tests answer in their own currencies: IELTS speaks in overall bands and points at 7.0 to 8.0, TOEFL speaks in its half-band steps and points at 5.0 to 5.5, and a Cambridge certificate arrives with its name printed on it \u2014 C1 Advanced. Three currencies, one rung. That is the whole trick of the framework: it does not test anybody; it gives the testers a shared dictionary so their claims can be compared without being equated.' },
  { kind: 'para', text: 'The dictionary\u2019s history matters to how you read it. The framework was published in 2001 after a decade of Council of Europe work, and for twenty years it did its job so well that its descriptors became the world\u2019s default proficiency vocabulary. The 2020 Companion Volume did not tear the ladder down: it kept the six rungs and the three bands exactly where they were and widened the descriptor set \u2014 adding mediation (using one language to carry meaning into another: summarising, translating, relaying), online interaction (the video call and the forum are now first-class situations), and plurilingual and pluricultural competence (the honest recognition that a real learner\u2019s languages and cultures do not live in sealed compartments). When you read a modern coursebook or a test report, you are reading the 2020 widened dictionary, whether the cover says so or not.' },
  { kind: 'example', title: 'Worked example \u2014 three applicants, one rung', steps: [
    'Read the bar \u2014 the institution wants C1, the most widely accepted admission level in English-speaking countries.',
    'Applicant one presents IELTS: Listening 7.0, Reading 6.5, Writing 6.0, Speaking 7.5.',
    'Take \u2014 add the four skills: 7.0 + 6.5 + 6.0 + 7.5 = 27.0; divide by four: 27.0 / 4 = 6.75.',
    'Hence \u2014 6.75 is an exact .75 tie, and .75 ties round UP to the whole band: the overall is 7.0.',
    'Check the mapping \u2014 7.0 sits inside 7.0-8.0, and the mapping reads 7.0-8.0 as C1: applicant one meets the bar.',
    'Applicant two presents TOEFL under the January 2026 scale: section scores of 5.5, 5.0, 5.0, 4.5 \u2014 the mean is 20.0 / 4 = 5.0, a half band, so the total is 5.0.',
    'Check the mapping \u2014 5.0 reads as C1 on the 1-6 scale: applicant two meets the bar too, in a different currency.',
    'Applicant three presents a Cambridge certificate: C1 Advanced, scale score 184 \u2014 inside the 180-199 band the certificate itself names.',
    'Hence \u2014 three currencies, one rung: the framework let the institution compare all three without pretending any two scores are equal.',
  ], answer: 'IELTS overall 7.0, TOEFL total 5.0 and C1 Advanced (180-199) all read as C1 \u2014 the rung, not the score, is the shared claim' },
  { kind: 'para', text: 'Now price what the framework deliberately refuses to do. It refuses to equate: the IELTS page says so in plain words \u2014 the test was not built to be level-based, it spans a continuum, and the mapping is a reference drawn from research, not a conversion machine. It refuses to certify below B1 on the IELTS side: bands 0.0 to 3.5 have no official CEFR parking space, because the research base for that range is thin and the framework\u2019s authors would rather leave a gap than print a guess. And it refuses to promise speed: the guided-learning-hours table carries its own disclaimer, and the honest planner holds it loosely. A framework that only connected claims and refused to fake precision \u2014 that restraint is why every serious institution on earth adopted it.' },
  { kind: 'table', caption: 'The IELTS band scale and its skill labels, as the scoring page prints them.', head: ['Band', 'Skill label', 'The honest summary'], rows: [
    ['9', 'Expert', 'fully operational command; appropriate, accurate, fluent; complete understanding'],
    ['8', 'Very good', 'fully operational with occasional unsystematic inaccuracies; handles complex argumentation well'],
    ['7', 'Good', 'operational command with occasional inaccuracies; generally handles complex language well'],
    ['6', 'Competent', 'effective command despite some inaccuracies; reasonably complex language in familiar situations'],
    ['5', 'Modest', 'partial command; overall meaning in most situations, many mistakes'],
    ['4', 'Limited', 'basic competence limited to familiar situations; frequent problems'],
    ['3', 'Extremely limited', 'general meaning only in very familiar situations; frequent breakdowns'],
    ['2', 'Intermittent', 'great difficulty understanding spoken and written English'],
    ['1', 'Non-user', 'no ability beyond a few isolated words'],
    ['0', 'Did not attempt', 'no answers given'],
  ] },
  { kind: 'para', text: 'Keep one eye on the labels and one on the arithmetic beneath them. The scale is printed in whole and half bands, the overall is the mean of the four skills rounded to the nearest half band, and the rounding law\u2019s two ties point up: an exact .25 mean rises to the half band, an exact .75 mean rises to the whole band. Nothing else on the ladder moves in fractions \u2014 there is no band 6.25 on any certificate, and no institution\u2019s requirement lands between half bands. The ladder\u2019s arithmetic is deliberately small: one mean, one rounding law, and a mapping table that is honest about being a reference. Learn that whole apparatus in one sitting and every mock test you ever take speaks to you in plain terms.' },
  { kind: 'para', text: 'One more discipline belongs in the kit: read the ladder\u2019s labels as instruments, not as verdicts. When a syllabus says B1, ask which B1 \u2014 the rung\u2019s can-dos are a family of claims spanning vocabulary size, listening speed, reading stamina and the courage to produce; a learner can own some of that family and rent the rest. When a coursebook says A2, ask what it certifies: the descriptor\u2019s routine exchanges, or merely the book\u2019s chapter count. And when a score says 5.5, ask the mapping\u2019s honest question \u2014 overall or skill band? The framework\u2019s restraint is its strength: every label is an invitation to check the claim beneath it, and the reader who keeps that habit will never be bullied by a number again. That habit \u2014 claims checked against descriptors \u2014 is the same habit lesson 1.2 turns inward: place yourself the way you would place any stranger, by what you can actually do.' },
  { kind: 'callout', tone: 'historical', title: 'Why Europe built the ladder', text: 'The Council of Europe\u2019s project was political before it was pedagogical: dozens of education systems, each with its own certificates and traditions, needed a common way to talk about language ability so that a qualification earned in one country could be understood in another. The framework\u2019s authors chose can-do descriptors over hour counts precisely because a can-do claim travels \u2014 it describes the person, not the schooling. The 2001 launch made the six rungs a public vocabulary; two decades of adoption made them the default; the 2020 Companion Volume widened the vocabulary to the situations modern learners actually face. The ladder you are climbing in this book is that public instrument, borrowed for one course\u2019s map.' },
]

const blocks10A6: Block[] = [
  { kind: 'heading', text: 'This book on the ladder' },
  { kind: 'para', text: 'Zoom out from this book and look at the shelf it stands on: English is one of THIRTEEN language courses parked side by side, with Hindi, Sanskrit, Japanese, German, French, Spanish, Mandarin, Korean, Arabic, Russian, Portuguese and Italian as its neighbours. Twelve tongues, each with its own grammar and sound \u2014 and one thing none of them invents for itself: the idea of a level. Every language book on the shelf prices its levels against the same six rungs \u2014 the CEFR ladder this chapter has just built is the shelf\u2019s shared spine, and no tongue on the shelf is exempt from it. A B2 claim in Japanese and a B2 claim in Portuguese describe the same kind of climb, made in two different grammars. This chapter, then, is the map of the English volume: where its own ten chapters sit on that shared spine, what each one serves, and how the reader is meant to work it.' },
  { kind: 'para', text: 'The English volume runs ten chapters, and the arc is deliberate. Chapter 1 \u2014 this one \u2014 is the map; Chapters 2 and 3 raise the grammar core; Chapter 4 teaches the vocabulary craft; Chapter 5 the reading craft; Chapter 6 the writing craft; Chapter 7 the listening and speaking craft. Chapter 8 gathers the usage traps, Chapter 9 climbs to the academic and professional register, and Chapter 10 arrives at the exam doorstep. Read the arc as a staircase of crafts rather than a heap of topics: each chapter is an instrument with a job, and each serves the rungs differently. The list below is the map\u2019s legend: chapter by chapter, the territory each one works and the rungs each one answers to.' },
  { kind: 'para', text: 'The parking places are honest about difficulty, and the honesty is the point. The grammar core, Chapters 2 and 3, serves B1-B2 \u2014 the same territory Raymond Murphy\u2019s English Grammar in Use, 5th edition, claims for itself: the book is \u2018for intermediate learners\u2019, and it carries 145 units. The vocabulary craft, Chapter 4, helps from A2 up, because collecting and keeping words pays from the second rung onward. The reading craft, Chapter 5, spans the whole ladder, since graded practice \u2014 texts cut to the rung you actually stand on \u2014 exists at every level of it. And the exam door, Chapter 10, opens at B2+ \u2014 the last stop on the map, where everything the earlier chapters built is cashed in for a band on a certificate.' },
  { kind: 'list', items: [
    'Chapters 2-3 \u2014 The Grammar Core I and The Grammar Core II: the parts of speech and the tense engine, served in two instalments (B1-B2)',
    'Chapter 4 \u2014 The Vocabulary Craft: the working word stock, useful from A2 up',
    'Chapter 5 \u2014 The Reading Craft: graded practice across the whole ladder',
    'Chapters 6-7 \u2014 The Writing Craft and The Listening and Speaking Craft: language made on the page, then taken by the ear and sent out by the voice',
    'Chapters 8-9 \u2014 The Usage Traps and The Academic and Professional Register: the traps that betray a learner, then the formal dress of study and work',
    'Chapter 10 \u2014 The Exam Doorstep: the door opens at B2+',
  ], marker: 'decimal' },
  { kind: 'para', text: 'Using the map is a two-move procedure. Move one: find your rung honestly \u2014 the next lesson teaches exactly that, with the can-do self-test and the placement instruments, so refuse the guess and take the measurement. Move two: read the chapters that serve that rung, and let the other chapters wait on the shelf until the ladder calls for them. That waiting is the point: this book is a course, not a museum \u2014 nothing on its pages hangs for admiration, everything hangs for use. And if you have climbed ladders in other subjects, recognise the terrain: the ladder you climbed there is the same climb, and English is simply the wall it is bolted to.' },
]

const blocks10A7: Block[] = [
  {
    kind: 'quiz',
    title: 'The rungs, checked',
    items: [
      {
        q: 'The CEFR groups its six levels into three broad bands. Which pair of levels forms the Basic User band?',
        options: ['A2 and B1', 'A1 and A2', 'B1 and B2', 'C1 and C2'],
        answer: 1,
        explain: 'The letter at the front of each code names its band: A marks Basic User, B Independent User and C Proficient User, so the Basic band is exactly A1 and A2. \u2018A2 and B1\u2019 straddles two bands \u2014 A2 closes the Basic band and B1 opens the Independent one \u2014 so it is not a band at all. \u2018B1 and B2\u2019 is the whole Independent User band, and \u2018C1 and C2\u2019 is the whole Proficient User band; each is a real pair, just not the Basic one.',
      },
      {
        q: 'What did the Companion Volume of 2020 add to the CEFR?',
        options: ['a seventh level D1', 'the removal of the A-levels', 'a new scoring scale 0-20', 'mediation, online communication, plurilingual and pluricultural competence'],
        answer: 3,
        explain: 'The Companion Volume, published in 2020, left the six-level ladder untouched and extended the 2001 framework\u2019s descriptor set instead, adding scales for mediation, online communication and plurilingual and pluricultural competence. \u2018A seventh level D1\u2019 invents a rung the update never created \u2014 the ladder still ends at C2. \u2018The removal of the A-levels\u2019 contradicts the document itself, which reaffirms the full A1 to C2 scale, and \u2018a new scoring scale 0-20\u2019 confuses the CEFR, which defines descriptors rather than marks, with the rating scales of individual examinations.',
      },
      {
        q: 'A candidate\u2019s four IELTS skill scores average exactly 6.25. Which overall band score goes on the certificate?',
        options: ['6.5', '6.0', '6.25', '7.0'],
        answer: 0,
        explain: 'IELTS computes the overall band as the mean of the four skills, rounded to the nearest half band, and its published rule breaks exact ties upward: a mean ending in .25 rounds up to the next half band, and one ending in .75 up to the next whole band. A mean of exactly 6.25 is therefore a tie between 6.0 and 6.5, and the tie breaks upward to 6.5. \u20186.0\u2019 would round the tie down, which the rule forbids, and \u20186.25\u2019 is never printed at all, because certificates report only whole and half bands. \u20187.0\u2019 would need a mean of at least 6.75, well above what 6.25 earns.',
      },
      {
        q: 'Under the official IELTS-to-CEFR mapping, which CEFR level does an overall band score between 7.0 and 8.0 correspond to?',
        options: ['B2', 'C2', 'C1', 'B1'],
        answer: 2,
        explain: 'IELTS\u2019s official mapping places overall band scores from 7.0 to 8.0 at C1, the lower of the two Proficient User rungs. \u2018C2\u2019 belongs to the range 8.5 to 9.0, which sits above the band in the question. \u2018B2\u2019 corresponds to 5.5 to 6.5 and \u2018B1\u2019 to 4.0 to 5.0, so both fall entirely below the 7.0-8.0 range.',
      },
      {
        q: 'From January 2026 the TOEFL iBT total is reported on a 1-6 band scale. On that scale, how is the total score calculated?',
        options: ['the sum of the four sections', 'the best section score', 'the sum divided by two', 'the average of the four section scores rounded to the nearest half band'],
        answer: 3,
        explain: 'On the new 1-6 scale, ETS derives the total by averaging the four section scores and rounding to the nearest half band, so the highest possible total is 6 rather than 24. \u2018The sum of the four sections\u2019 is the arithmetic of the legacy 0-120 scale \u2014 four sections out of 30 each \u2014 which the January 2026 update retired. \u2018The best section score\u2019 is a single skill, not a total across all four, and \u2018the sum divided by two\u2019 is a division the published scoring procedure never performs.',
      },
    ],
  },
]

const blocks10A8: Block[] = [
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

/* ================================================================== */
/* lesson 1.1 — assembled from the nine chunk modules above            */
/* ================================================================== */
export const lessonEng101: Lesson = {
  id: 'eng-cefr-six-rungs',
  number: '1.1',
  title: 'The CEFR\u2019s Six Rungs',
  concepts: [
    'CEFR',
    'can-do descriptors',
    'Basic User',
    'Independent User',
    'Proficient User',
    'Companion Volume 2020',
    'IELTS band scale',
    'guided learning hours',
  ],
  objectives: [
    'State what the CEFR is, when it was published (2001) and extended (Companion Volume 2020)',
    'Name the six levels A1-C2 and the three broad bands they group into',
    'Read a can-do descriptor as a claim about what a learner can DO, not what they have studied',
    'Place IELTS, TOEFL and the Cambridge exams on the ladder, and compute an IELTS overall band from four skill scores',
    'Use the guided-learning-hours table as a clock, honestly',
  ],
  sources: ['cefr-coe-table1', 'cefr-companion-2020', 'ielts-scoring', 'ielts-cefr', 'toefl-2026-scale', 'cambridge-glh', 'murphy-egu-5e'],
  blocks: [...blocks10A1, ...blocks10A2, ...blocks10A3, ...blocks10A4, ...blocks10A5, ...blocks10A5b, ...blocks10A6, ...blocks10A7, ...blocks10A8],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-ladder-and-the-basics',
  title: 'The Ladder and the Basics',
  summary:
    'The course\u2019s own map: the CEFR\u2019s six levels as the book\u2019s staircase (what a reader can actually DO at A1, A2, B1, B2, C1 — the can-do sentences read and priced); the placement question (where the reader starts — the honest self-test); the sentence\u2019s first anatomy (the subject-verb-object core, the capital letter and the full stop\u2019s covenant); and the learning method\u2019s register (the comprehensible input\u2019s craft, the spaced repetition\u2019s honesty, the four-skill habit from day one).',
  status: 'in-progress',
  lessons: [lessonEng101],
    plannedLessons: [
      'Where the Reader Starts',
      'The Sentence\u2019s First Anatomy',
      'The Learning Method\u2019s Register',
    ],
}
