/* ==================================================================
 * English — chapter 1 "The Ladder and the Basics" — COMPLETE (4 of 4).
 *
 * OPENED by LANG RUN 1 (2026-12-01, the language lane's first fire) with
 * lesson 1.1 (the micro-chunk doctrine: nine chunk modules landed whole
 * under the gateway's empty-response wall), and CLOSED by LANG RUN 2
 * (2026-12-02, the 0/6/12/18 :35 IST lane's fire): seats 1.2-1.4 authored
 * whole from the banked specs on the fast tier, first-try, one-at-a-time
 * per the pointer's two-seat law.
 *
 * The seats: 1.1 'The CEFR's Six Rungs' (the framework, the ladder, the
 * hours clock, the exam doors); 1.2 'Where the Reader Starts' (the can-do
 * self-test, the two placement traps, the borderline honesty, the GLH
 * clock); 1.3 'The Sentence's First Anatomy' (the SVO core, the WALS
 * word-order census, the five clause patterns, the boundary covenant);
 * 1.4 'The Learning Method's Register' (Krashen's input hypothesis, the
 * forgetting curve read honestly, SM-2, the hours arithmetic, the three
 * book-poles).
 *
 * PROVENANCE: ground = the RUN 1 reference-scan-first pass (v9.2 amendment
 * 9): the CEFR global scale + level descriptions (coe.int), the IELTS
 * scoring page + the IELTS-and-the-CEFR mapping (ielts.org), the TOEFL
 * Jan-2026 score-scale update (ets.org), the Cambridge guided-learning-hours
 * table (support.cambridgeenglish.org), WALS feature 81A, Krashen's
 * Principles and Practice (1982), Murre & Dros 2015, SM-2, Murphy's English
 * Grammar in Use 5e, Norman Lewis's Word Power Made Easy, Swan's Practical
 * English Usage — every URL in docs/project/SOURCE_LOG.md under the
 * LANG RUN 1 block. Every ARITHMETIC fact is brute-force pinned in
 * docs/research/english-ch01-wip/pin_check_eng101.py (57/57 GREEN) and
 * re-checked by scripts/verify-english-ch01.ts against THIS file.
 * STUDY-NEVER-REPRODUCE absolute: every descriptor paraphrase, figure,
 * quiz item and exercise below is OUR OWN.
 *
 * The chapter's planned census is the HONEST 4-lesson shape: the ten
 * TOC-leak lines (six Murphy-unit leaks, the phonetic alphabet, and the
 * Drive artifacts 'Points' / 'Describing Where Things Are') were trimmed
 * with dispositions recorded in ENG_CH01_MASTER_PLAN.md §1 and are GONE
 * from book.ts.
 *
 * Assembled by scripts/assemble_eng1_close.py from the nine chunk modules
 * docs/research/english-ch01-wip/chunks-eng101-{a,b,c,d,e,i,f,g,h}.ts
 * (helper dedup: first definition wins) plus the three whole-seat part
 * files part-eng102.ts / part-eng103.ts / part-eng104.ts.
 * ================================================================== */
import type { Block, Chapter, Lesson } from '../../../types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const T = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const svgStaircase = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 -66 640 466" role="img" aria-label="The six CEFR rungs from A1 to C2 grouped into three broad bands">${[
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
  Box(432, -58, 184, 64, c11.panel2, c11.orange, 6),
  T(524, -30, 'C2', 20, c11.ink, 'middle', '700'),
  T(524, -10, 'ease + nuance', 11, c11.orange),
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
const svgHoursSpan = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 170" role="img" aria-label="The two guideline-hour spans compared: A1 to B1 and B2 to C2">${[
  T(60, 40, 'A1', 13, c11.ink),
  Arow(80, 36, 190, 36, c11.amber, 2),
  T(135, 24, '280 h', 12, c11.ink),
  T(210, 40, 'A2', 13, c11.ink),
  Arow(230, 36, 330, 36, c11.amber, 2),
  T(280, 24, '185 h', 12, c11.ink),
  T(350, 40, 'B1', 13, c11.ink),
  T(420, 70, 'span 1: 95 to 375 = 280 hours across three steps', 12, c11.tealInk, 'start'),
  T(60, 120, 'B2', 13, c11.ink),
  Arow(80, 116, 300, 116, c11.orange, 2),
  T(190, 104, '550 h', 12, c11.ink),
  T(320, 120, 'C1', 13, c11.ink),
  Arow(340, 116, 460, 116, c11.orange, 2),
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
  { kind: 'figure', caption: 'the six CEFR rungs (A1 to C2), grouped into the three broad bands. The labels are keywords, not definitions; the descriptors are the definitions.', svg: svgStaircase },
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
  { kind: 'figure', caption: 'cumulative guided learning hours (official guideline ranges, from complete beginner). A clock, not a promise.', svg: svgGlh },
  { kind: 'para', text: 'Read from the bottom, the table is a running total, and its ranges are worth reading aloud. A1 sits at roughly 90 to 100 cumulative hours, A2 at 180 to 200, B1 at 350 to 400, B2 at 500 to 600, C1 at 700 to 800, and C2 at 1,000 to 1,200 from complete beginner. Travelling with the table is the official rule of thumb, repeated in syllabus after syllabus: each step of the ladder takes \u201capproximately 200 guided learning hours\u201d. Set beside the figure above, the slogan looks plausible at a glance \u2014 the midpoints rise in steady-looking increments, and 1,200 hours spread over six rungs comes to almost exactly 200 apiece.' },
  { kind: 'para', text: 'Total up the gaps between rungs, though, and the tidy slogan starts to wobble. The table\u2019s own mean steps run about 95 hours from A1 to A2, about 185 from A2 to B1, about 175 from B1 to B2, and about 200 from B2 to C1 \u2014 and then about 350 from C1 to C2, the largest single jump on the ladder by a wide margin. The early steps are the cheap ones; the final step costs more than double the average of everything before it. Read this way, the \u201c200 guided learning hours\u201d rule is a slogan, and the table \u2014 with its ranges, midpoints and uneven gaps \u2014 is the honest instrument.' },
  { kind: 'callout', tone: 'warn', title: 'Ranges, not points', text: 'Cambridge is explicit that the table is \u201cintended as a guideline only\u201d. A learner\u2019s background, the intensity of study, age, and exposure to the language outside class all move the real number \u2014 sometimes by hundreds of hours in either direction. Two learners can share the same B1 classroom and still need very different totals to stand at the same height on the ladder. So plan with the ranges, not the midpoints: treat every figure as a band to budget around, never a finish line to book.' },
]

const blocks10A4: Block[] = [
  { kind: 'heading', text: 'The exams parked on the rungs' },
  { kind: 'para', text: 'The exam bodies publish ladders of their own, and each claims to clip neatly onto the same six CEFR rungs. The Cambridge ladder runs A2 Key, B1 Preliminary, B2 First, C1 Advanced and C2 Proficiency, with the Young Learners tests Starters and Movers parked below the bottom rung as a pre-A1 warm-up for children. Every Cambridge certificate also carries a scale score, and the C1 Advanced pass band sits at scale score 180-199, which is precisely how a certificate names its rung. Figure 3 parks the ladders side by side on the rungs, and the first thing to notice is that they do not all climb to the same height.' },
  { kind: 'figure', caption: 'where the exams park on the six rungs: the Cambridge qualifications, the IELTS overall-band ranges, and the TOEFL iBT half-band steps.', svg: svgMap },
  { kind: 'para', text: 'IELTS prints a 0-9 band scale in half bands, and every whole band carries a skill label: 9 Expert, 8 Very good, 7 Good, 6 Competent, 5 Modest, 4 Limited, 3 Extremely limited, 2 Intermittent, 1 Non-user and 0 Did not attempt. The number admissions actually ask for, however, is the overall band, and that is the one IELTS maps to the CEFR: 4.0-5.0 covers B1, 5.5-6.5 covers B2, 7.0-8.0 covers C1 and 8.5-9.0 covers C2. Nothing below B1 is officially mapped, which is why the A1 and A2 rows of the chart carry no IELTS range at all. The skill labels travel on the four per-skill scores; the offer letter almost always quotes the overall instead.' },
  { kind: 'para', text: 'The TOEFL iBT moved in January 2026 to a 1-6 scale in half-band steps aligned directly to the CEFR: 1-1.5 sits at A1, 2-2.5 at A2, 3-3.5 at B1, 4-4.5 at B2, 5-5.5 at C1 and 6 at C2. Where IELTS leaves the bottom rungs unmapped, the new TOEFL scale reaches every rung of the chart, A1 included. For two years the legacy 0-120 total \u2014 the sum of the four 0-30 section scores \u2014 keeps riding along on score reports, so admissions offices can read old and new results side by side. One exam, two scales, and a two-year overlap to stitch them together.' },
  { kind: 'callout', tone: 'exam', title: 'C1 is the workhorse rung', text: 'ielts.org calls C1 the most widely accepted level for university admission in English-speaking countries, and hangs that claim on an overall band of 7.0-8.0. Read most admission pages closely and the demand is for the OVERALL band, not the skill bands: a candidate strong in reading but lighter in writing can still miss an offer set at overall 7.0. That is why C1 is the workhorse rung of the chart \u2014 it is where the exam industry makes its sales and where university gates are set. Learn the ladder, but watch the overall band.' },
]

const blocks10A5: Block[] = [
  { kind: 'heading', text: 'The overall band, computed honestly' },
  { kind: 'para', text: 'Every IELTS certificate reports one OVERALL band beside the four skill bands \u2014 Listening, Reading, Writing and Speaking \u2014 and it is the overall that institutions quote back at applicants. The official law that produces it is deliberately short: the overall band is the mean of the four skills, rounded to the NEAREST half band. Two tie rules then pin down every edge case the mean can land on. An exact .25 tie rounds UP to the next half band, and an exact .75 tie rounds UP to the next whole band. That is the entire arithmetic \u2014 no truncation, no weighting, no favouritism toward the strongest skill.' },
  { kind: 'figure', caption: 'the IELTS overall-band rounding law, with the three official worked examples computed beneath it.', svg: svgRound },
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
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11b}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`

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
  parts.push(eng1BArrow(440, 24, 440, 380, c11b.teal, 1.8))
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
  parts.push(eng1BDot(290, 116, 7, c11b.green))
  parts.push(eng1BDot(334, 116, 7, c11b.red))
  parts.push(eng1BDot(383, 116, 7, c11b.green))
  parts.push(eng1BTxt(138.5, 121, 'B1', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(285, 121, 'B2', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(432, 121, 'C1', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(554.5, 121, 'C2', 14.5, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(290, 32, '6.0 reads B2', 12, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(390, 32, '7.0 reads C1', 12, c11b.ink, 'middle', '700'))
  parts.push(eng1BTxt(334, 48, '6.5 sits on', 11.5, c11b.amber, 'middle', '700'))
  parts.push(eng1BTxt(334, 63, 'the B2/C1 border', 11.5, c11b.amber, 'middle', '700'))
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

/* ==================================================================
 * LOCKIN LIBRARY - English, ch. 1 - seat 1.3 / eng103 (LANG RUN 2)
 * Lesson 'The Sentence's First Anatomy': the SVO core, the WALS 81A
 * word-order census, the five clause patterns, the capital-and-
 * full-stop covenant, and the parts-of-speech cast preview.
 * Sources: WALS feature 81A 'Order of Subject, Object and Verb'.
 * STUDY-NEVER-REPRODUCE: all example sentences below are OUR OWN.
 * ================================================================== */

/* house palette + font (same 14 hexes as seat 1.1) */
const c11c = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11c = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

const eng1CTxt = (x: number, y: number, s: string, size = 13, color = c11c.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11c}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng1CRect = (x: number, y: number, w: number, h: number, fill: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
const eng1CBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1CLine = (x1: number, y1: number, x2: number, y2: number, stroke: string, w = 2): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round"/>`
const eng1CDot = (cx: number, cy: number, r: number, fill: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}"/>`
const eng1CArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, w = 2): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const px = Math.cos(a)
  const py = Math.sin(a)
  const bx = x2 - 9 * px
  const by = y2 - 9 * py
  const ox = -py * 4
  const oy = px * 4
  return `${eng1CLine(x1, y1, x2 - 4 * px, y2 - 4 * py, stroke, w)}<polygon points="${x2},${y2} ${bx + ox},${by + oy} ${bx - ox},${by - oy}" fill="${stroke}"/>`
}
const eng1CSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`

/* F1 - the SVO anatomy figure */
const svgSvo = eng1CSvg(640, 310, 'The sentence Meera reads novels segmented into subject, verb and object slots with the role of each slot beneath', [
  eng1CTxt(320, 40, 'The English core: one sentence, three slots', 14, c11c.ink, 'middle', '700'),
  eng1CTxt(320, 64, 'Meera reads novels.', 14, c11c.tealInk, 'middle', '600'),
  eng1CBox(40, 120, 160, 64, c11c.panel, c11c.amber),
  eng1CTxt(120, 152, 'Meera', 14, c11c.ink, 'middle', '700'),
  eng1CBox(240, 120, 160, 64, c11c.panel2, c11c.orange),
  eng1CTxt(320, 152, 'reads', 14, c11c.ink, 'middle', '700'),
  eng1CBox(440, 120, 160, 64, c11c.panel, c11c.teal),
  eng1CTxt(520, 152, 'novels.', 14, c11c.ink, 'middle', '700'),
  eng1CTxt(120, 216, 'SUBJECT', 13, c11c.amber, 'middle', '700'),
  eng1CTxt(120, 240, 'names who acts', 12, c11c.ink),
  eng1CTxt(120, 260, 'first address of the core', 11, c11c.tealInk),
  eng1CTxt(320, 216, 'VERB', 13, c11c.orange, 'middle', '700'),
  eng1CTxt(320, 240, 'states the action', 12, c11c.ink),
  eng1CTxt(320, 260, 'the one slot no clause can drop', 11, c11c.tealInk),
  eng1CTxt(520, 216, 'OBJECT', 13, c11c.teal, 'middle', '700'),
  eng1CTxt(520, 240, 'receives the action', 12, c11c.ink),
  eng1CTxt(520, 260, 'last address of the core', 11, c11c.tealInk),
  eng1CLine(40, 286, 600, 286, c11c.sep, 2),
  eng1CTxt(320, 304, 'Same words, other order, other event: the line-up is the law.', 12, c11c.tealInk),
])

/* F2 - the WALS word-order bar chart */
const svgWals = eng1CSvg(640, 420, 'Bar chart of WALS feature 81A word orders over 1,376 languages: SOV 564, SVO 488, no dominant order 189, VSO 95, VOS 25, OVS 11, OSV 4', [
  eng1CTxt(320, 26, 'Order of Subject, Object and Verb: the world census', 14, c11c.ink, 'middle', '700'),
  eng1CTxt(142, 62, 'SOV', 13, c11c.ink, 'end', '700'),
  eng1CRect(150, 44, 338, 26, c11c.panel2),
  eng1CTxt(496, 62, '564 (40.99%)', 12, c11c.ink, 'start'),
  eng1CTxt(142, 106, 'SVO', 13, c11c.ink, 'end', '700'),
  eng1CRect(150, 88, 293, 26, c11c.panel2),
  eng1CTxt(451, 106, '488 (35.47%)', 12, c11c.ink, 'start'),
  eng1CTxt(142, 150, 'no dominant order', 12, c11c.ink, 'end'),
  eng1CRect(150, 132, 113, 26, c11c.panel),
  eng1CTxt(271, 150, '189 (13.74%)', 12, c11c.ink, 'start'),
  eng1CTxt(142, 194, 'VSO', 13, c11c.ink, 'end', '700'),
  eng1CRect(150, 176, 57, 26, c11c.panel),
  eng1CTxt(215, 194, '95 (6.90%)', 12, c11c.ink, 'start'),
  eng1CTxt(142, 238, 'VOS', 13, c11c.ink, 'end', '700'),
  eng1CRect(150, 220, 15, 26, c11c.panel),
  eng1CTxt(173, 238, '25 (1.82%)', 12, c11c.ink, 'start'),
  eng1CTxt(142, 282, 'OVS', 13, c11c.ink, 'end', '700'),
  eng1CRect(150, 264, 7, 26, c11c.panel),
  eng1CTxt(165, 282, '11 (0.80%)', 12, c11c.ink, 'start'),
  eng1CTxt(142, 326, 'OSV', 13, c11c.red, 'end', '700'),
  eng1CRect(150, 308, 3, 26, c11c.panel),
  eng1CTxt(161, 326, '4 (0.29%)', 12, c11c.red, 'start'),
  eng1CTxt(161, 346, 'rarest attested order', 11, c11c.red, 'start'),
  eng1CLine(150, 362, 610, 362, c11c.ink, 1.5),
  eng1CTxt(150, 380, '0', 12, c11c.ink),
  eng1CTxt(270, 380, '200', 12, c11c.ink),
  eng1CTxt(390, 380, '400', 12, c11c.ink),
  eng1CTxt(510, 380, '600', 12, c11c.ink),
  eng1CTxt(320, 404, 'Sample: 1,376 languages. SOV + SVO together: 1,052 = 76.46%.', 12, c11c.tealInk),
])

/* F3 - the five-pattern gallery */
const svgGallery = eng1CSvg(640, 470, 'Five basic clause patterns shown as slotted sentences: SV, SVO, SVC, SVA and SVOO with slot letters beneath each word', [
  eng1CTxt(320, 22, 'Five basic clause patterns, slots in the house colours', 14, c11c.ink, 'middle', '700'),
  eng1CBox(20, 56, 52, 44, c11c.panel, c11c.mid),
  eng1CTxt(46, 83, 'SV', 13, c11c.tealInk, 'middle', '700'),
  eng1CBox(92, 56, 64, 44, c11c.panel, c11c.amber),
  eng1CTxt(124, 83, 'Birds', 13, c11c.ink),
  eng1CBox(172, 56, 64, 44, c11c.panel2, c11c.orange),
  eng1CTxt(204, 83, 'sing.', 13, c11c.ink),
  eng1CTxt(124, 118, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(204, 118, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 140, 52, 44, c11c.panel, c11c.mid),
  eng1CTxt(46, 167, 'SVO', 13, c11c.tealInk, 'middle', '700'),
  eng1CBox(92, 140, 68, 44, c11c.panel, c11c.amber),
  eng1CTxt(126, 167, 'Meera', 13, c11c.ink),
  eng1CBox(176, 140, 64, 44, c11c.panel2, c11c.orange),
  eng1CTxt(208, 167, 'reads', 13, c11c.ink),
  eng1CBox(256, 140, 76, 44, c11c.white, c11c.teal),
  eng1CTxt(294, 167, 'novels.', 13, c11c.ink),
  eng1CTxt(126, 202, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(208, 202, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(294, 202, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 224, 52, 44, c11c.panel, c11c.mid),
  eng1CTxt(46, 251, 'SVC', 13, c11c.tealInk, 'middle', '700'),
  eng1CBox(92, 224, 88, 44, c11c.panel, c11c.amber),
  eng1CTxt(136, 251, 'The soup', 13, c11c.ink),
  eng1CBox(196, 224, 40, 44, c11c.panel2, c11c.orange),
  eng1CTxt(216, 251, 'is', 13, c11c.ink),
  eng1CBox(252, 224, 56, 44, c11c.white, c11c.teal),
  eng1CTxt(280, 251, 'hot.', 13, c11c.ink),
  eng1CTxt(136, 286, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(216, 286, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(280, 286, 'C', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 308, 52, 44, c11c.panel, c11c.mid),
  eng1CTxt(46, 335, 'SVA', 13, c11c.tealInk, 'middle', '700'),
  eng1CBox(92, 308, 104, 44, c11c.panel, c11c.amber),
  eng1CTxt(144, 335, 'The concert', 13, c11c.ink),
  eng1CBox(212, 308, 68, 44, c11c.panel2, c11c.orange),
  eng1CTxt(246, 335, 'starts', 13, c11c.ink),
  eng1CBox(296, 308, 88, 44, c11c.white, c11c.tealInk),
  eng1CTxt(340, 335, 'tomorrow.', 13, c11c.ink),
  eng1CTxt(144, 370, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(246, 370, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(340, 370, 'A', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 392, 52, 44, c11c.panel, c11c.mid),
  eng1CTxt(46, 419, 'SVOO', 13, c11c.tealInk, 'middle', '700'),
  eng1CBox(92, 392, 68, 44, c11c.panel, c11c.amber),
  eng1CTxt(126, 419, 'Vikram', 13, c11c.ink),
  eng1CBox(176, 392, 52, 44, c11c.panel2, c11c.orange),
  eng1CTxt(202, 419, 'gave', 13, c11c.ink),
  eng1CBox(244, 392, 68, 44, c11c.white, c11c.teal),
  eng1CTxt(278, 419, 'Meera', 13, c11c.ink),
  eng1CBox(328, 392, 76, 44, c11c.white, c11c.teal),
  eng1CTxt(366, 419, 'a book.', 13, c11c.ink),
  eng1CTxt(126, 454, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(202, 454, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(278, 454, 'O ind.', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(366, 454, 'O dir.', 11, c11c.tealInk, 'middle', '700'),
])

/* F4 - the boundary covenant panel */
const svgCovenant = eng1CSvg(640, 330, 'A comma splice repaired into two sentences, with the three legal end marks: full stop, question mark, exclamation mark', [
  eng1CTxt(320, 26, 'The capital-and-full-stop covenant at work', 14, c11c.ink, 'middle', '700'),
  eng1CBox(30, 50, 580, 64, c11c.panel2, c11c.red),
  eng1CTxt(320, 76, 'BEFORE: two sentences welded by one comma', 11, c11c.red, 'middle', '700'),
  eng1CTxt(320, 98, 'The sky darkened, the first drops fell.', 13, c11c.ink),
  eng1CArrow(320, 120, 320, 140, c11c.amber, 2),
  eng1CBox(30, 146, 580, 84, c11c.panel, c11c.green),
  eng1CTxt(320, 172, 'AFTER: each sentence carries its own capital and its own end mark', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(320, 196, 'The sky darkened. The first drops fell.', 13, c11c.ink),
  eng1CTxt(320, 218, 'two capitals inserted, two full stops inserted', 11, c11c.tealInk),
  eng1CTxt(320, 246, 'The three legal end marks', 12, c11c.tealInk, 'middle', '700'),
  eng1CBox(60, 258, 170, 52, c11c.white, c11c.amber),
  eng1CTxt(145, 280, '.', 14, c11c.ink, 'middle', '700'),
  eng1CTxt(145, 298, 'ends a statement', 11, c11c.ink),
  eng1CBox(235, 258, 170, 52, c11c.white, c11c.amber),
  eng1CTxt(320, 280, '?', 14, c11c.ink, 'middle', '700'),
  eng1CTxt(320, 298, 'ends a question', 11, c11c.ink),
  eng1CBox(410, 258, 170, 52, c11c.white, c11c.amber),
  eng1CTxt(495, 280, '!', 14, c11c.ink, 'middle', '700'),
  eng1CTxt(495, 298, 'ends an exclamation', 11, c11c.ink),
  eng1CTxt(320, 322, 'The paragraph is the covenant\u2019s larger unit.', 11, c11c.tealInk),
])

/* solution figures for the exercises */
const svgSolSlots = eng1CSvg(560, 250, 'Three sentences slotted into subject, verb and object chips', [
  eng1CTxt(280, 22, 'Reading the slots: subject, verb, object', 13, c11c.ink, 'middle', '700'),
  eng1CBox(140, 40, 72, 40, c11c.panel, c11c.amber),
  eng1CTxt(176, 65, 'The cat', 12, c11c.ink),
  eng1CBox(228, 40, 62, 40, c11c.panel2, c11c.orange),
  eng1CTxt(259, 65, 'drinks', 12, c11c.ink),
  eng1CBox(306, 40, 56, 40, c11c.white, c11c.teal),
  eng1CTxt(334, 65, 'milk.', 12, c11c.ink),
  eng1CTxt(176, 96, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(259, 96, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(334, 96, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(140, 110, 92, 40, c11c.panel, c11c.amber),
  eng1CTxt(186, 135, 'My brother', 12, c11c.ink),
  eng1CBox(248, 110, 58, 40, c11c.panel2, c11c.orange),
  eng1CTxt(277, 135, 'plays', 12, c11c.ink),
  eng1CBox(322, 110, 78, 40, c11c.white, c11c.teal),
  eng1CTxt(361, 135, 'cricket.', 12, c11c.ink),
  eng1CTxt(186, 166, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(277, 166, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(361, 166, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(140, 180, 52, 40, c11c.panel, c11c.amber),
  eng1CTxt(166, 205, 'Ravi', 12, c11c.ink),
  eng1CBox(208, 180, 78, 40, c11c.panel2, c11c.orange),
  eng1CTxt(247, 205, 'borrowed', 12, c11c.ink),
  eng1CBox(302, 180, 72, 40, c11c.white, c11c.teal),
  eng1CTxt(338, 205, 'my pen.', 12, c11c.ink),
  eng1CTxt(166, 236, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(247, 236, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(338, 236, 'O', 11, c11c.tealInk, 'middle', '700'),
])

const svgSolGallery = eng1CSvg(600, 380, 'Five fresh sentences slotted into the five clause patterns', [
  eng1CTxt(300, 22, 'The new sentences, slotted', 13, c11c.ink, 'middle', '700'),
  eng1CBox(20, 40, 46, 36, c11c.panel, c11c.mid),
  eng1CTxt(43, 63, 'SV', 12, c11c.tealInk, 'middle', '700'),
  eng1CBox(80, 40, 48, 36, c11c.panel, c11c.amber),
  eng1CTxt(104, 63, 'Rain', 12, c11c.ink),
  eng1CBox(144, 40, 50, 36, c11c.panel2, c11c.orange),
  eng1CTxt(169, 63, 'falls.', 12, c11c.ink),
  eng1CTxt(104, 92, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(169, 92, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 104, 46, 36, c11c.panel, c11c.mid),
  eng1CTxt(43, 127, 'SVO', 12, c11c.tealInk, 'middle', '700'),
  eng1CBox(80, 104, 50, 36, c11c.panel, c11c.amber),
  eng1CTxt(105, 127, 'The chef', 12, c11c.ink),
  eng1CBox(146, 104, 66, 36, c11c.panel2, c11c.orange),
  eng1CTxt(179, 127, 'cooked', 12, c11c.ink),
  eng1CBox(228, 104, 66, 36, c11c.white, c11c.teal),
  eng1CTxt(261, 127, 'dinner.', 12, c11c.ink),
  eng1CTxt(105, 156, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(179, 156, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(261, 156, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 168, 46, 36, c11c.panel, c11c.mid),
  eng1CTxt(43, 191, 'SVC', 12, c11c.tealInk, 'middle', '700'),
  eng1CBox(80, 168, 66, 36, c11c.panel, c11c.amber),
  eng1CTxt(113, 191, 'The night', 12, c11c.ink),
  eng1CBox(162, 168, 58, 36, c11c.panel2, c11c.orange),
  eng1CTxt(191, 191, 'grew', 12, c11c.ink),
  eng1CBox(236, 168, 50, 36, c11c.white, c11c.teal),
  eng1CTxt(261, 191, 'cold.', 12, c11c.ink),
  eng1CTxt(113, 220, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(191, 220, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(261, 220, 'C', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 232, 46, 36, c11c.panel, c11c.mid),
  eng1CTxt(43, 255, 'SVA', 12, c11c.tealInk, 'middle', '700'),
  eng1CBox(80, 232, 66, 36, c11c.panel, c11c.amber),
  eng1CTxt(113, 255, 'The ferry', 12, c11c.ink),
  eng1CBox(162, 232, 58, 36, c11c.panel2, c11c.orange),
  eng1CTxt(191, 255, 'leaves', 12, c11c.ink),
  eng1CBox(236, 232, 66, 36, c11c.white, c11c.tealInk),
  eng1CTxt(269, 255, 'tonight.', 12, c11c.ink),
  eng1CTxt(113, 284, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(191, 284, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(269, 284, 'A', 11, c11c.tealInk, 'middle', '700'),
  eng1CBox(20, 296, 46, 36, c11c.panel, c11c.mid),
  eng1CTxt(43, 319, 'SVOO', 12, c11c.tealInk, 'middle', '700'),
  eng1CBox(80, 296, 72, 36, c11c.panel, c11c.amber),
  eng1CTxt(116, 319, 'Grandma', 12, c11c.ink),
  eng1CBox(168, 296, 44, 36, c11c.panel2, c11c.orange),
  eng1CTxt(190, 319, 'told', 12, c11c.ink),
  eng1CBox(228, 296, 34, 36, c11c.white, c11c.teal),
  eng1CTxt(245, 319, 'us', 12, c11c.ink),
  eng1CBox(278, 296, 62, 36, c11c.white, c11c.teal),
  eng1CTxt(309, 319, 'a story.', 12, c11c.ink),
  eng1CTxt(116, 348, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(190, 348, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(245, 348, 'O ind.', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(309, 348, 'O dir.', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(300, 372, 'Same five recipes, five fresh sentences.', 11, c11c.tealInk),
])

const svgSolTrees = eng1CSvg(640, 300, 'English SVO sentence and its Hindi-style and Japanese-style SOV re-slotting, glossed in Latin script', [
  eng1CTxt(320, 22, 'One event, three line-ups: the verb changes address', 13, c11c.ink, 'middle', '700'),
  eng1CTxt(70, 62, 'English', 12, c11c.tealInk, 'start', '700'),
  eng1CBox(160, 42, 72, 44, c11c.panel, c11c.amber),
  eng1CTxt(196, 69, 'Meera', 13, c11c.ink),
  eng1CBox(248, 42, 72, 44, c11c.panel2, c11c.orange),
  eng1CTxt(284, 69, 'reads', 13, c11c.ink),
  eng1CBox(336, 42, 84, 44, c11c.white, c11c.teal),
  eng1CTxt(378, 69, 'novels.', 13, c11c.ink),
  eng1CTxt(196, 102, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(284, 102, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(378, 102, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(70, 124, 'Hindi-style gloss', 12, c11c.tealInk, 'start', '700'),
  eng1CBox(160, 132, 72, 44, c11c.panel, c11c.amber),
  eng1CTxt(196, 159, 'Meera', 13, c11c.ink),
  eng1CBox(248, 132, 84, 44, c11c.white, c11c.teal),
  eng1CTxt(290, 159, 'upanyaas', 13, c11c.ink),
  eng1CBox(348, 132, 100, 44, c11c.panel2, c11c.orange),
  eng1CTxt(398, 159, 'padhtee hai', 13, c11c.ink),
  eng1CTxt(196, 192, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(290, 192, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(398, 192, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(70, 214, 'Japanese-style gloss', 12, c11c.tealInk, 'start', '700'),
  eng1CBox(160, 222, 96, 44, c11c.panel, c11c.amber),
  eng1CTxt(208, 249, 'Meera wa', 13, c11c.ink),
  eng1CBox(272, 222, 116, 44, c11c.white, c11c.teal),
  eng1CTxt(330, 249, 'shousetsu o', 13, c11c.ink),
  eng1CBox(404, 222, 90, 44, c11c.panel2, c11c.orange),
  eng1CTxt(449, 249, 'yomimasu', 13, c11c.ink),
  eng1CTxt(208, 282, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(330, 282, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(449, 282, 'V', 11, c11c.tealInk, 'middle', '700'),
])

const svgSolRepair = eng1CSvg(560, 220, 'A comma splice repaired into two covenant sentences', [
  eng1CTxt(280, 22, 'The repair, end mark by end mark', 13, c11c.ink, 'middle', '700'),
  eng1CBox(30, 40, 500, 60, c11c.panel2, c11c.red),
  eng1CTxt(280, 65, 'BEFORE: a comma splice', 11, c11c.red, 'middle', '700'),
  eng1CTxt(280, 86, 'The bell rang, class began.', 13, c11c.ink),
  eng1CArrow(280, 106, 280, 124, c11c.amber, 2),
  eng1CBox(30, 130, 500, 60, c11c.panel, c11c.green),
  eng1CTxt(280, 155, 'AFTER: two sentences, two end marks', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(280, 176, 'The bell rang. Class began.', 13, c11c.ink),
  eng1CTxt(280, 206, 'Each statement now opens with a capital and closes with a full stop.', 11, c11c.tealInk),
])

const blocksEng103: Block[] = [
  { kind: 'heading', text: 'The sentence: where the climb actually starts' },
  { kind: 'para', text: 'A language is learned in units, and the unit this book climbs with is the sentence. Lesson 1.1 gave you the ladder of levels, lesson 1.2 found your rung on it, and from here the climb itself begins \u2014 with the smallest string of words that can stand alone and still mean something complete. Word lists are luggage and grammar rules are tools, but the sentence is the vehicle that actually moves: every conversation turn, every exam answer, every paragraph of every essay is built from sentences stacked and stitched together. Learn to see one sentence honestly \u2014 its slots, its order and its boundary \u2014 and you have learned the unit every later chapter will multiply, divide and decorate.' },
  { kind: 'para', text: 'The sentence earns its title honestly: it is the smallest complete unit of English grammar. A single word can stand as a sentence only by borrowing the machinery \u2014 \u201cStop.\u201d works because an understood subject rides silently in front of the verb, and the capital and full stop certify the claim. A phrase such as \u201cin the morning\u201d cannot stand alone, because it names a time without asserting anything about it. A sentence asserts: it picks a subject, says something about that subject, and packages the whole thought between one capital letter and one certified end mark. That packaging \u2014 slots, order and boundary \u2014 is the entire content of this lesson, and each of the three will get its own working.' },
  { kind: 'para', text: 'English rewards this study with a surprise. Its grammar is famously light on endings and famously strict about sequence. Languages such as Russian attach endings to their nouns that announce who acts and who receives, and those endings let the words line up in almost any order without confusion \u2014 Russian is our standing example of SVO with flexible order, because inflection carries the load. English lost most of that machinery centuries ago, so it spends its grammar budget somewhere else: on position. The slot a word occupies does the work an ending does elsewhere, and the fixed sequence subject, verb, object is where that work gets done. This lesson names the slots, audits the order against the world\u2019s census, and closes with the covenant that makes written sentences countable.' },
  { kind: 'callout', tone: 'insight', title: 'Why the sentence is the first anatomy', text: 'Every later craft in this course assumes the sentence as its raw material. The vocabulary chapters collect words to fill slots; the reading chapters parse sentences faster; the writing chapters join sentences into paragraphs and essays; the exam chapters price answers in sentences. The sentence is also where form and meaning meet in public: choose a slot and you have committed to a role, choose an order and you have committed to an event, choose an end mark and you have committed to a tone. Own this anatomy and every later chapter becomes arithmetic; skip it and every later chapter becomes magic.' },
  { kind: 'para', text: 'Before the anatomy begins, one warning about what slots are not. A slot is an address, not a word class: many kinds of word can stand in the subject slot, from a noun (\u2018Meera\u2019) to a pronoun (\u2018She reads novels.\u2019) to a whole clause doing the work of one, and the slot\u2019s job stays the same whatever fills it. This is the best news in the whole lesson, because it means you do not have to memorise a rule per word \u2014 you have to learn a handful of positions and trust them. Chapter 2 will name the word classes properly; this lesson only asks you to watch the chairs, not the guests who sit in them. Watch the chairs well and the cast will introduce itself when it arrives.' },
  { kind: 'heading', text: 'Anatomy of the core: subject, verb, object' },
  { kind: 'para', text: 'Start with the shortest sentence that shows all three core slots: \u201cMeera reads novels.\u201d Three words, three jobs, three addresses. \u2018Meera\u2019 sits in the subject slot \u2014 it names who performs the action. \u2018reads\u2019 sits in the verb slot \u2014 it states the action itself, and it is the only slot no sentence can do without. \u2018novels\u2019 sits in the object slot \u2014 it names what receives the action. The names matter less than the addresses: a slot is a position in the line-up, and English reads the line-up left to right, assigning roles as it goes. That is the whole machine; the rest of this section merely oils it.' },
  { kind: 'para', text: 'The subject deserves the closest look, because it is the slot everything else leans on. It names the doer of the action in an ordinary active sentence, and it is the part the verb must agree with \u2014 change \u2018Meera\u2019 to \u2018Meera and Vikram\u2019 and the verb\u2019s shape has to follow. In the unmarked English core the subject comes first, before the verb, which is why an English listener can usually identify the actor almost before the sentence finishes. First position is a privilege as well as a duty: the sentence hands its stage to whoever stands in the slot, and everything that follows is staged relative to them. Watch any courtroom transcript or news headline and you will see writers fighting for control of exactly this slot.' },
  { kind: 'para', text: 'The verb is the engine of the sentence and the one slot with no substitute. Objects, complements and adverbials can come and go, but remove the verb and the sentence stalls into a fragment \u2014 \u2018Meera novels.\u2019 is not a sentence at all; it is a luggage tag with two nouns on it. The verb states the action (\u2018reads\u2019, \u2018paints\u2019, \u2018flies\u2019) or the state (\u2018is\u2019, \u2018seems\u2019, \u2018grew cold\u2019), and its shape carries the time of the event, which is why the tense system gets a whole later chapter of its own. When you hunt for the core of any English sentence, hunt the verb first; the slots arrange themselves around it like iron filings around a magnet.' },
  { kind: 'para', text: 'The object completes the handover. In \u201cMeera reads novels.\u201d the action leaves the subject and lands on \u2018novels\u2019, and the sentence feels unfinished if the verb demands a receiver and none appears \u2014 \u2018Meera reads\u2019 is grammatical, but a listener is left waiting for the what. Some verbs refuse an object altogether (\u2018Birds sing.\u2019), some take exactly one, and a special few take two, as in \u2018Vikram gave Meera a book.\u2019 where \u2018Meera\u2019 is the indirect object and \u2018a book\u2019 the direct one. The patterns section returns to that two-object recipe; for now hold the single insight: the object is the slot the action lands on, and in English it sits immediately after the verb when there is one receiver.' },
  { kind: 'para', text: 'One habit should be flagged before the figure: hunt the verb first, always. Beginners usually hunt for the subject, and the hunt goes wrong whenever a long phrase opens the sentence \u2014 in \u2018On the shelf beside the window sits a small green vase.\u2019 the true subject arrives three words after the verb. Find the verb first, and the subject is whatever the verb agrees with; find the subject next, and the object (if there is one) is what completes the handover after the verb. The order of operations matters because English lets writers delay the subject but almost never lets them bury the verb. Figure 1 freezes the finished anatomy; real reading finds it in motion.' },
  { kind: 'figure', caption: 'the SVO anatomy: \u201cMeera reads novels.\u201d segmented into its three slots, each slot\u2019s role printed beneath the box.', svg: svgSvo },
  { kind: 'para', text: 'Figure 1 is worth a slow look, because it is the map for the whole lesson. The three boxes are the three addresses every ordinary English statement offers: subject first, verb second, object third. Beneath each box the figure prints the slot\u2019s job \u2014 names who acts, states the action, receives the action \u2014 and the bottom line is the lesson\u2019s first law: the order is fixed. English does not tag its words with endings that announce their roles, so the line-up itself must announce them, and an English reader trusts the line-up absolutely. Every pattern you will meet in the fourth section is this figure with one extra box; every contrastive note in the next section is another language reshuffling these same three boxes.' },
  { kind: 'para', text: 'The fastest proof that the order does real work is the swap test. Take a three-word sentence and exchange the first and last: \u201cDog bites man.\u201d becomes \u201cMan bites dog.\u201d \u2014 and the event changes, because the creature in the subject slot is now the one doing the biting. No word was added, none was altered, none was misspelled; the roles moved because the addresses moved. This illustrative pair is a classic of the grammar classroom, and it earns its fame by showing position carrying meaning all by itself. An English sentence is not a bag of words \u2014 it is a line-up, and the line-up is the law. The next section shows what the world\u2019s languages do with that law.' },
  { kind: 'callout', tone: 'warn', title: 'The swap is not a paraphrase', text: 'Learners sometimes treat \u201cMan bites dog.\u201d as a quirky rewording of \u201cDog bites man.\u201d It is not: the two sentences report two different events, and a reader who swaps slots casually will reverse who did what to whom. In languages with rich endings the same swap would be mere stylistic variation, because the endings would still announce the roles. English offers no such safety net in its core: subject before verb, object after. Misplace the slots and you misreport the world \u2014 which is precisely why editors, lawyers and journalists treat word order as a matter of substance, not style.' },
  { kind: 'para', text: 'Notice what the swap test quietly proves about inflection. In the swapped pair neither noun changes shape: \u2018dog\u2019 stays \u2018dog\u2019 whether it bites or is bitten, and \u2018man\u2019 stays \u2018man\u2019. English nouns keep almost no endings that mark them as doer or receiver \u2014 the pronouns \u2018I\u2019 and \u2018me\u2019 are nearly the last survivors of an older, richer system. That is why this lesson calls English meaning-order-poor in inflection and meaning-order-rich in position: the endings that once carried the roles have mostly gone, and the slots took over the job. Grammar never leaves the work undone; it only relocates it. Hold that sentence \u2014 it is the hinge between the anatomy you have just learned and the census you are about to read.' },
  { kind: 'heading', text: 'The world\u2019s census of word orders' },
  { kind: 'para', text: 'English\u2019s fixed line-up is one solution among several, and the survey that maps them all deserves introduction by name. The World Atlas of Language Structures \u2014 a large public database of cross-linguistic grammar maintained by linguists \u2014 devotes one of its features, numbered 81A and titled \u201cOrder of Subject, Object and Verb\u201d, to exactly the question this lesson has been asking: in what order do S, O and V normally stand? The sample for that feature is 1,376 languages, each classified by its dominant order of the three elements. Everything that follows in this section is that feature\u2019s data, cited here as data with the atlas as the source, and every count you will meet \u2014 564, 488, 95, 25, 11, 4, 189 \u2014 comes straight from its table.' },
  { kind: 'para', text: 'The headline is easy to state: the world\u2019s languages overwhelmingly prefer to keep the subject and the object on the same side of the verb. SOV \u2014 subject, object, verb \u2014 leads the census with 564 languages, 40.99% of the sample. SVO \u2014 the English order \u2014 follows with 488 languages, 35.47%. Together they hold 1,052 of the 1,376 languages: 76.46% of the sample, very nearly three quarters of the world\u2019s attested line-ups. The remaining orders scatter into small fractions: VSO with 95 languages (6.90%), VOS with 25 (1.82%), OVS with 11 (0.80%), and OSV with just 4 (0.29%) \u2014 the rarest attested order in the census. A seventh bucket, 189 languages with no dominant order (13.74%), catches the languages that refuse to pick a favourite line-up at all.' },
  { kind: 'figure', caption: 'the WALS 81A word-order census: seven bars over the 1,376-language sample, counts and percentages printed, OSV flagged as the rarest attested order.', svg: svgWals },
  { kind: 'para', text: 'Figure 2 lays the census out as bars, and the shape of the chart teaches before any number is read. Two bars dominate \u2014 SOV and SVO \u2014 and everything else clings close to the axis. Read the printed counts against the sample size: 564 and 488 out of 1,376, then a cliff down to 95, 25, 11 and 4. The seventh bar, the 189 no-dominant-order languages, is the atlas being honest rather than tidy: some languages, typically ones whose nouns carry heavy case marking, genuinely permit all six orders without confusion. But even granting that whole bucket, the two giant orders still hold 76.46% of the sample \u2014 which means keeping the subject and object together, on one side of the verb, is the planet\u2019s default move.' },
  { kind: 'para', text: 'The census earns its place in an English course because it frames English honestly. English is SVO \u2014 the second-largest order, a club it shares with Mandarin, French, Spanish, Portuguese and Italian. The largest order, SOV, belongs among many others to Hindi, Japanese and Korean, which is why learners from those backgrounds carry a different default line-up into English and must consciously relocate the verb. Modern Standard Arabic is canonically VSO, a third arrangement entirely, with the verb stepping in front of both the subject and the object. German is SVO at the core but adds the verb-second (V2) wrinkle in main clauses, and Russian is SVO with flexible order because its inflection carries the load that English assigns to position. Six languages you may already speak or study; six different relationships to the same three slots.' },
  { kind: 'para', text: 'The contrastive placements deserve a table of their own, because a learner\u2019s mistakes cluster exactly where two line-ups disagree. Read the table row by row against your own first language, if it appears in it, and against any language you are studying: the placement column is the WALS 81A classification, and the third column is the practical inheritance \u2014 the single habit each arrangement plants in its speakers. The table is the whole contrastive apparatus of this lesson in one screen.' },
  { kind: 'table', caption: 'The contrastive placements of WALS feature 81A, with the habit each arrangement plants in its speakers.', head: ['Language or family', 'Census placement (81A)', 'What the learner inherits'], rows: [
    ['English', 'SVO \u2014 488 of 1,376 languages (35.47%)', 'a fixed line-up: subject before verb, object after'],
    ['Hindi, Japanese, Korean', 'SOV \u2014 564 of 1,376 (40.99%)', 'a verb-final habit: the object must step in front of the verb in English'],
    ['Mandarin, French, Spanish, Portuguese, Italian', 'SVO \u2014 the same camp as English', 'a familiar line-up wearing different clothes'],
    ['Modern Standard Arabic', 'VSO \u2014 95 of 1,376 (6.90%)', 'a verb-first habit to unhook in ordinary English statements'],
    ['German', 'SVO with the verb-second (V2) wrinkle in main clauses', 'the verb still claims the second position in English main clauses too'],
    ['Russian', 'SVO with flexible order', 'endings carry the roles, so position feels optional \u2014 in English it is not'],
    ['No dominant order', '189 of 1,376 languages (13.74%)', 'every order permitted at home; English will still insist on its line-up'],
    ['OSV', '4 of 1,376 (0.29%), the rarest attested order', 'almost nobody carries this habit \u2014 the extreme corner of the census'],
  ] },
  { kind: 'para', text: 'Read that paragraph again as a learner, because it is a diagnosis, not trivia. A Hindi-speaking beginner whose English comes out as \u201cMeera novels reads.\u201d is not being careless \u2014 she is running her first language\u2019s SOV line-up on English vocabulary, and the repair is precise: move the verb behind the object. A German speaker navigating English main clauses is shuttling between two verb-second-flavoured systems, and an Arabic speaker is switching between verb-first and verb-second habits. The census says none of these defaults is strange \u2014 SOV is the world\u2019s biggest order \u2014 and it says equally clearly that English will not bend to meet them. The slots are fixed in this language; the craft is knowing where your own line-up differs, and practising the one move that closes the gap.' },
  { kind: 'callout', tone: 'insight', title: 'The census is a mirror, not a ranking', text: 'Nothing in Figure 2 says SOV languages are older, better or simpler than SVO languages, and the atlas\u2019s own no-dominant-order bucket of 189 languages is a warning against tidy stories. Use the census the way a mirror is used: to see your own grammar as one arrangement among several, and to predict exactly where your bilingual fog will gather. English\u2019s 488-language club is crowded and respectable; its rules are not universal laws, they are the house rules of one large neighbourhood. And the rarest corner of the chart, OSV with just 4 languages, is a reminder that even the strangest line-up has been built and used by somebody, somewhere.' },
  { kind: 'para', text: 'One more consequence belongs here, because it explains why English grammar feels both strict and simple at the same time. Since position carries the roles, English can afford to be generous elsewhere: it needs almost no noun endings, it tolerates placeholder subjects such as the \u2018it\u2019 of \u201cIt is raining.\u201d, and it borrows words from other languages without asking them for case papers. The price is the rigidity you have just audited: the line-up cannot be scrambled for effect the way a Russian sentence can. Every later chapter \u2014 questions, negation, passives, clauses \u2014 is an arrangement of these same three slots, so the census is not background trivia; it is the reason the rest of English grammar looks the way it does.' },
  { kind: 'para', text: 'Turn the census into a study instrument with one weekly move. Pick any sentence you got wrong this week \u2014 in a translation, an exam answer, a conversation you remember \u2014 and audit it against the census: which order did you run, which order does English demand, and which single word needs to move? Nine times in ten the repair is the verb relocation of the SOV row or the boundary repair of the covenant section, and the audit takes two minutes. The atlas\u2019s numbers are not for memorising; they are for convincing yourself that the move you are drilling is worth drilling \u2014 that behind your small daily repair stands the largest pattern in the world\u2019s grammar.' },
  { kind: 'heading', text: 'Five patterns: the core grows' },
  { kind: 'para', text: 'The three-slot core is the trunk, but English sentences grow limbs, and grammarians count the limbs in patterns. This book\u2019s teaching census recognises five basic clause patterns: SV, SVO, SVC, SVA and SVOO. The letters are the three you already know plus two more. C is a subject complement \u2014 a slot that completes a linking verb by describing or renaming the subject. A is an adverbial \u2014 a slot that tells when, where or how, the freest rider in the language. The O remains the direct object, the receiver of the action, and the doubled OO in SVOO means the verb hands over two objects at once: an indirect object naming the recipient, then a direct object naming the thing that moves.' },
  { kind: 'para', text: 'Walk the gallery in Figure 3 and each pattern is one sentence long. SV: \u201cBirds sing.\u201d \u2014 a subject and a verb, nothing more, because some verbs need no receiver at all. SVO: \u201cMeera reads novels.\u201d \u2014 the core you already own. SVC: \u201cThe soup is hot.\u201d \u2014 the verb \u2018is\u2019 links \u2018The soup\u2019 to \u2018hot\u2019, and \u2018hot\u2019 describes the subject rather than receiving an action; that describing slot is the complement. SVA: \u201cThe concert starts tomorrow.\u201d \u2014 \u2018tomorrow\u2019 is the adverbial, telling when the starting happens. SVOO: \u201cVikram gave Meera a book.\u201d \u2014 \u2018Meera\u2019 receives the giving as the recipient and \u2018a book\u2019 is what moves; two objects, one verb, one pattern code that spells both.' },
  { kind: 'figure', caption: 'the five basic clause patterns as a slotted gallery, SV through SVOO; the slot colours match Figure 1, with complement (C), adverbial (A) and the two objects (OO) added.', svg: svgGallery },
  { kind: 'para', text: 'Two frequent extensions grow the gallery by one slot each, and the worked example below builds both from the same core sentence. SVOC adds a complement after the object: in \u201cThe class elected Meera captain.\u201d the word \u2018captain\u2019 completes the object, describing what Meera became. SVOA appends an adverbial to a full core: in \u201cMeera reads novels every evening.\u201d the adverbial \u2018every evening\u2019 tells when, and it is mobile enough to open the sentence \u2014 \u201cEvery evening, Meera reads novels.\u201d \u2014 without breaking the core. Notice what never moves in any of these rearrangements: the subject stays before the verb, and whatever the verb governs stays in its own lane. Flexibility in English belongs almost entirely to the adverbial slot.' },
  { kind: 'example', title: 'Worked example \u2014 growing one core into four patterns', steps: [
    'Start \u2014 \u201cMeera reads novels.\u201d is SVO: one subject, one verb, one direct object receiving the reading.',
    'Grow \u2014 hand the verb two objects: \u201cVikram gave Meera a book.\u201d is SVOO \u2014 Meera is the recipient, the book is the thing given.',
    'Grow \u2014 swap in a linking verb: \u201cThe soup is hot.\u201d is SVC \u2014 \u2018hot\u2019 describes the subject, it does not receive anything.',
    'Grow \u2014 keep the core and add when: \u201cMeera reads novels every evening.\u201d is SVOA \u2014 the adverbial rides last, and may equally ride first.',
    'Check \u2014 in every version the spine holds: subject before verb, verb\u2019s completion after it, adverbial wherever it fits.',
  ], answer: 'The five recipes differ only in what follows the verb: nothing (SV), one receiver (SVO), a describer (SVC), a time-or-place rider (SVA), or two receivers (SVOO)' },
  { kind: 'list', items: [
    'SV \u2014 \u201cBirds sing.\u201d: a subject and a verb, complete and closed.',
    'SVO \u2014 \u201cMeera reads novels.\u201d: the core, with one receiver after the verb.',
    'SVC \u2014 \u201cThe soup is hot.\u201d: the verb links, and the complement describes the subject.',
    'SVA \u2014 \u201cThe concert starts tomorrow.\u201d: the adverbial tells when, where or how.',
    'SVOO \u2014 \u201cVikram gave Meera a book.\u201d: two objects \u2014 the recipient, then the thing that moves.',
  ] },
  { kind: 'para', text: 'A practical habit follows from the gallery, and it is the habit of the pattern hunt. When a sentence resists you, find the verb first, then ask three questions in order: who or what stands before it (the subject); what completes it immediately after it (an object, a complement, or nothing); and what optional adverbial rides along (the A slot). Five minutes of that routine will classify most sentences you ever meet, and the classification pays immediately. The classic beginner error is misreading a complement as an object \u2014 treating \u2018hot\u2019 in \u201cThe soup is hot.\u201d as a receiver \u2014 and the pattern code exposes it, because SVC and SVOO are different animals. The quiz at the end of this lesson tests exactly that distinction.' },
  { kind: 'para', text: 'Treat SVOC and SVOA as the workhorse extensions of the upper rungs, because that is what they are in practice. Examination writing lives on SVOA \u2014 every dated, located, reasoned claim you make rides an adverbial \u2014 and precise description lives on SVOC, where the complement pins down what something became: \u201cThe council elected her chair.\u201d, \u201cThe milk turned sour.\u201d The pattern codes earn their keep on these longer sentences: when a sentence sprawls past three slots, the code tells you which slot every phrase belongs to, and the wrong-slot errors \u2014 an adverbial promoted to object, a complement demoted to rider \u2014 become visible on sight. Name the pattern of every long sentence you write this week, and the sprawl organises itself.' },
  { kind: 'heading', text: 'The covenant of the capital and the full stop' },
  { kind: 'para', text: 'Slots and patterns describe what happens inside a sentence; the covenant describes where sentences begin and end. This book\u2019s name for it is the capital-and-full-stop covenant, and its terms are short: a written English sentence opens with a capital letter and closes with a full stop (.), a question mark (?) or an exclamation mark (!). Nothing else closes a sentence. The comma cannot, the dash cannot, and silence cannot \u2014 a line of text that simply stops has not ended a sentence; it has abandoned one. One legal opening, three legal closings, and the whole contract fits on a postcard, which is why it can be enforced everywhere from school essays to legal drafting.' },
  { kind: 'para', text: 'The covenant is what makes written English countable. Because every sentence closes with a certified mark, a reader can split any page into unambiguous units, a teacher can assign one paragraph of five sentences, and an examiner can flag a run-on as what it is \u2014 a breach. The paragraph is the covenant\u2019s larger unit: sentences gathered into a block under one opening capital and one final full stop, indented or spaced according to whichever style guide you follow. Inside the paragraph each sentence\u2019s boundary is invisible to the ear and visible on the page, which is exactly why the covenant must be learned as its own written skill rather than absorbed from listening. Speech runs clauses together with pauses and rhythm; writing divides them with marks.' },
  { kind: 'figure', caption: 'the boundary covenant at work: a comma-spliced sentence repaired into two covenant sentences, with the three legal end marks displayed beneath.', svg: svgCovenant },
  { kind: 'para', text: 'Figure 4 shows the covenant doing its job on a real breach. The top line welds two complete statements with one comma \u2014 the classic comma splice \u2014 and the repair below gives each statement its own covenant: \u201cThe sky darkened.\u201d and \u201cThe first drops fell.\u201d, each opened with a capital and closed with a full stop. The milder version of the same breach is the run-on, where no mark at all separates the statements; the identical repair fixes it. Chapter 6 will teach the fancier repairs \u2014 the semicolon and the joining conjunction \u2014 but the plain covenant repair is always available and always correct, and learning to fire it automatically is one of the cheapest grade-point improvements in the whole course.' },
  { kind: 'para', text: 'Train the eye on the boundary itself, because that is what editors do. Read any paragraph in this book and put a mental slash after every end mark, then ask of each slash which of the three legal marks earned it. Within a week the slashes appear on their own, and the breaches start to itch: a comma holding two statements together will feel like a button holding a coat closed with one thread. The itch is the skill. When your own drafting itches, stop and repair \u2014 full stop plus capital, the cheapest fix in the language \u2014 and hand the fancier joins to the conjunctions that chapter 2 will name.' },
  { kind: 'callout', tone: 'warn', title: 'The comma splice is the quiet breach', text: 'The comma splice rarely sounds wrong when spoken \u2014 speech runs clauses together with pauses all the time \u2014 which is exactly why it survives into so much written work. Listen for it in your own drafts with the verb test: if each side of the comma could stand alone as a sentence, the comma is splicing and the covenant is breached. Repair by full stop, or hand the joining job to a genuine joiner such as \u2018and\u2019, \u2018but\u2019 or \u2018so\u2019. The dash is a pause mark, not a boundary mark, and no amount of comma decoration converts one sentence into two.' },
  { kind: 'para', text: 'One final door opens at the end of this lesson. Every slot you have met \u2014 subject, verb, object, complement, adverbial \u2014 is filled by a word or phrase belonging to a class, and the classes have names: noun, verb, adjective, adverb, pronoun, preposition, conjunction, determiner (the little class that contains the articles), and interjection. Chapter 2 surveys that full cast, one part of speech at a time, and it will keep referring back to the slots of this lesson: nouns and pronouns mostly staff the subject and object seats, adjectives feed the complement, adverbs feed the adverbial, and conjunctions do the joining that the comma only pretends to do. The anatomy you have built is the stage; the parts of speech are the cast that walk onto it.' },
  { kind: 'terms', items: [
    { term: 'sentence', def: 'The smallest complete unit of English grammar: a string of words built around a verb, asserting something about a subject, opening with a capital letter and closing with a full stop, question mark or exclamation mark.' },
    { term: 'clause', def: 'A string of words organised around one verb and its slots; a simple sentence is one clause standing alone, and the five basic patterns below are clause recipes.' },
    { term: 'subject', def: 'The slot that names who or what acts, or what is being described; in the unmarked English core it stands before the verb, and the verb agrees with it.' },
    { term: 'verb', def: 'The slot that states the action or the state; the one slot no clause can do without, and the one whose shape carries the time of the event.' },
    { term: 'object', def: 'The slot after the verb that receives the action; the direct object names what the action lands on, and a second, indirect object can name the recipient (SVOO).' },
    { term: 'complement', def: 'The slot (C) that completes a linking verb by describing or renaming the subject, as \u2018hot\u2019 completes \u201cThe soup is hot.\u201d; it describes, it does not receive.' },
    { term: 'adverbial', def: 'The slot (A) that tells when, where or how \u2014 the freest slot in English, mobile enough to open or close the sentence without breaking the core.' },
    { term: 'clause pattern', def: 'The slot recipe a sentence follows. The five basic patterns are SV, SVO, SVC, SVA and SVOO; the two frequent extensions are SVOC and SVOA.' },
    { term: 'SVO word order', def: 'The English core order \u2014 subject, verb, object, fixed in that sequence in an ordinary statement; one of the two dominant orders of the world\u2019s languages.' },
    { term: 'word-order typology', def: 'The branch of linguistics that classifies languages by their dominant order of subject, object and verb; WALS feature 81A is its reference census, with a 1,376-language sample.' },
    { term: 'full-stop covenant', def: 'The writing contract of English: every sentence opens with a capital letter and closes with ., ? or !; the paragraph is the covenant\u2019s larger unit.' },
    { term: 'run-on sentence', def: 'A breach of the covenant in which two complete statements run together with no boundary mark; repaired by giving each statement its own capital and end mark.' },
    { term: 'comma splice', def: 'A breach of the covenant in which a comma is asked to do a full stop\u2019s job between two complete statements; repaired the same way, or by handing the join to a conjunction.' },
    { term: 'swap test', def: 'This lesson\u2019s proof that order carries meaning: \u201cDog bites man.\u201d versus \u201cMan bites dog.\u201d \u2014 same three words, different event, because the slots changed.' },
  ] },
  { kind: 'heading', text: 'The laws in one card stack' },
  { kind: 'formula', name: 'The English core', latex: 'S + V + O', note: 'Subject acts, verb names the action, object receives it \u2014 the unmarked English clause, fixed in that order.' },
  { kind: 'formula', name: 'The five basic patterns', latex: 'SV, SVO, SVC, SVA, SVOO', note: 'This book\u2019s teaching census of clause recipes; C = subject complement, A = adverbial, OO = indirect plus direct object.' },
  { kind: 'formula', name: 'The two frequent extensions', latex: 'SVOC, SVOA', note: 'The core grown by one slot: an object plus its complement, or the freest adverbial rider.' },
  { kind: 'formula', name: 'The two dominant world orders', latex: 'SOV + SVO = 1052 of 1376 = 76.46\\%', note: 'WALS feature 81A sample of 1,376 languages: SOV 564 (40.99%), SVO 488 (35.47%).' },
  { kind: 'formula', name: 'The SOV lead over SVO', latex: '564 - 488 = 76 languages', note: 'How far the world\u2019s most common order leads the English order in the census \u2014 a small gap between two giants.' },
  { kind: 'formula', name: 'The rarest attested order', latex: 'OSV = 4 of 1376 = 0.29\\%', note: 'The extreme corner of the census: only four of the sample\u2019s 1,376 languages take Object, Subject, Verb as their dominant order.' },
  { kind: 'formula', name: 'The capital-and-full-stop covenant', latex: 'capital letter + statement + one of ( . ? ! )', note: 'Every English sentence opens with a capital and closes with a full stop, question mark or exclamation mark; run-ons and comma splices are its breaches.' },
  { kind: 'quiz', title: 'The anatomy, checked', items: [
    {
      q: 'In the English core sentence \u201cMeera reads novels.\u201d, what does each of the three slots do?',
      options: [
        'the subject receives the action, the verb names the receiver, the object performs the action',
        'all three slots are interchangeable, because English marks roles with word endings',
        'the verb names who acts, the subject states the action, the object receives nothing',
        'the subject names who acts, the verb states the action, the object receives the action',
      ],
      answer: 3,
      explain: 'The English core assigns roles by position: the subject in first slot names the doer, the verb in second slot states the action, and the object in third slot receives it. \u2018The subject receives and the object acts\u2019 reverses the two noun roles \u2014 exactly the confusion the swap test warns against. \u2018All three slots are interchangeable\u2019 describes a language with heavy endings such as Russian, not English, whose core is order-fixed. And the third option scrambles the roles entirely: the verb never names the doer, and an object by definition receives.',
    },
    {
      q: 'Which order does the WALS 81A census record as the most common among its 1,376 sampled languages, and with what share?',
      options: [
        'SVO, with 488 languages (35.47%)',
        'SOV, with 564 languages (40.99%)',
        'VSO, with 95 languages (6.90%)',
        'no dominant order, with 189 languages (13.74%)',
      ],
      answer: 1,
      explain: 'SOV is the world\u2019s most common dominant order: 564 of the 1,376 languages, or 40.99% of the sample \u2014 the order of Hindi, Japanese and Korean among many others. \u2018SVO, 488 (35.47%)\u2019 is the runner-up and the order English itself uses, close behind but not the leader. \u2018VSO, 95 (6.90%)\u2019 is the canonical order of Modern Standard Arabic, far down the table. And \u2018no dominant order, 189 (13.74%)\u2019 is the census\u2019s honest catch-all bucket \u2014 larger than VSO, but it is not a word order at all, so it cannot be the most common one.',
    },
    {
      q: 'What basic clause pattern does \u201cThe soup is hot.\u201d realise?',
      options: [
        'SVO, because \u2018hot\u2019 receives the action of \u2018is\u2019',
        'SVA, because \u2018hot\u2019 tells where the soup is',
        'SVC, because \u2018hot\u2019 is a subject complement describing the soup',
        'SV, because the sentence has no third slot',
      ],
      answer: 2,
      explain: 'The pattern is SVC: the linking verb \u2018is\u2019 connects the subject \u2018The soup\u2019 to the complement \u2018hot\u2019, and the complement\u2019s job is to describe or rename the subject, not to receive an action. \u2018SVO\u2019 misreads \u2018hot\u2019 as a receiver \u2014 but \u2018is\u2019 hands nothing over, so there is no object to receive it. \u2018SVA\u2019 would need an adverbial telling when or where, and \u2018hot\u2019 describes the soup rather than locating it. And \u2018SV\u2019 ignores the third slot altogether, when the whole point of the pattern is that \u2018hot\u2019 completes the verb.',
    },
    {
      q: 'Which of the six dominant-order categories of the WALS census sits at the rarest extreme?',
      options: [
        'OSV, with just 4 of the 1,376 languages (0.29%)',
        'OVS, with 11 languages (0.80%)',
        'VOS, with 25 languages (1.82%)',
        'no dominant order, with 189 languages (13.74%)',
      ],
      answer: 0,
      explain: 'OSV is the rarest attested order in the census: 4 of the sample\u2019s 1,376 languages, 0.29% \u2014 the flagged corner of Figure 2. \u2018OVS, 11 (0.80%)\u2019 is rare too, but nearly three times as frequent as OSV. \u2018VOS, 25 (1.82%)\u2019 sits higher still. And \u2018no dominant order, 189 (13.74%)\u2019 is not an order category at all \u2014 it is the atlas\u2019s bucket for languages that permit every order \u2014 so it can be neither a dominant order nor the rarest one.',
    },
    {
      q: 'What does the capital-and-full-stop covenant require of every written English sentence?',
      options: [
        'a capital letter at the start and a comma at every natural pause',
        'a semicolon between any two complete thoughts, with no end mark required',
        'a capital letter to open and a full stop, question mark or exclamation mark to close',
        'a full stop only after statements that ask a question',
      ],
      answer: 2,
      explain: 'The covenant has two halves: every sentence opens with a capital letter and closes with one of exactly three legal end marks \u2014 the full stop, the question mark or the exclamation mark. \u2018A comma at every pause\u2019 confuses breathing rhythm with sentence boundaries \u2014 the comma can never close a sentence. \u2018A semicolon with no end mark\u2019 is a breach in disguise: the semicolon joins sentences inside a larger unit, it does not close one. And \u2018a full stop only after questions\u2019 inverts the three marks\u2019 jobs \u2014 a question ends with ?, and the full stop ends ordinary statements.',
    },
  ] },
  { kind: 'exercises', title: 'Practice \u2014 the anatomy at work', sets: [
    {
      level: 'L1',
      questions: [
        {
          q: 'Slot the core of each sentence into subject, verb and object: (a) \u201cThe cat drinks milk.\u201d (b) \u201cMy brother plays cricket.\u201d (c) \u201cRavi borrowed my pen.\u201d',
          solution: [
            'Split \u2014 in each sentence, hunt the verb first, then read the line-up around it: the word before the verb is the subject, the word after it is the object.',
            'Take \u2014 (a) The cat (S) + drinks (V) + milk (O): the drinking is done by the cat and lands on the milk.',
            'Take \u2014 (b) My brother (S) + plays (V) + cricket (O): the playing is done by the brother and lands on the game.',
            'Take \u2014 (c) Ravi (S) + borrowed (V) + my pen (O): the borrowing is done by Ravi and lands on the pen.',
            'Check \u2014 each subject sits before its verb and each object after it, exactly the fixed line-up of Figure 1; no ending marks any of the words as doer or receiver.',
          ],
          figures: [
            {
              caption: 'The three sentences slotted: subject, verb, object, in the house colours.',
              svg: svgSolSlots,
            },
          ],
          answer: 'S + V + O: The cat + drinks + milk; My brother + plays + cricket; Ravi + borrowed + my pen',
        },
      ],
    },
    {
      level: 'L2',
      questions: [
        {
          q: 'Name the basic clause pattern of each sentence: (a) \u201cRain falls.\u201d (b) \u201cThe chef cooked dinner.\u201d (c) \u201cThe night grew cold.\u201d (d) \u201cThe ferry leaves tonight.\u201d (e) \u201cGrandma told us a story.\u201d',
          solution: [
            'Split \u2014 find the verb in each sentence, then ask what follows it: nothing, a receiver, a describer, a time-or-place rider, or two receivers.',
            'Take \u2014 (a) Rain (S) + falls (V), nothing after: SV.',
            'Take \u2014 (b) The chef (S) + cooked (V) + dinner (O), a true receiver: SVO.',
            'Take \u2014 (c) The night (S) + grew (V) + cold (C), a describer of the subject: SVC \u2014 \u2018cold\u2019 receives nothing, it renames the night\u2019s state.',
            'Take \u2014 (d) The ferry (S) + leaves (V) + tonight (A), a rider telling when: SVA.',
            'Take \u2014 (e) Grandma (S) + told (V) + us (O indirect) + a story (O direct): SVOO.',
            'Check \u2014 the five answers match the gallery of Figure 3 slot for slot; the SVC trap in (c) is the same distinction the quiz tested on \u201cThe soup is hot.\u201d',
          ],
          figures: [
            {
              caption: 'The five fresh sentences slotted into the five basic patterns.',
              svg: svgSolGallery,
            },
          ],
          answer: '(a) SV (b) SVO (c) SVC (d) SVA (e) SVOO',
        },
      ],
    },
    {
      level: 'L3',
      questions: [
        {
          q: 'From the WALS 81A census: what share of the 1,376-language sample do SOV and SVO hold together, and how many more SOV than SVO languages does the sample count?',
          solution: [
            'Split \u2014 take the two giant counts from Figure 2: SOV 564 and SVO 488.',
            'Take \u2014 add them: 564 + 488 = 1,052 languages.',
            'Take \u2014 divide by the sample: 1,052 / 1,376 = 0.7646, which is 76.46% \u2014 just under three quarters of the census.',
            'Take \u2014 for the lead, subtract: 564 - 488 = 76 languages.',
            'Check \u2014 both results are pure arithmetic on the pinned counts, and 76 is small next to 564 and 488, which is why the chart reads as two giants and a cliff.',
          ],
          answer: 'SOV + SVO = 1,052 of 1,376 = 76.46% of the sample; SOV leads SVO by 76 languages',
        },
      ],
    },
    {
      level: 'L4',
      questions: [
        {
          q: 'Render \u201cMeera reads novels.\u201d as a word-by-word Hindi-style SOV gloss and a Japanese-style SOV gloss (Latin script), and explain why the verb moves.',
          solution: [
            'Split \u2014 English runs S-V-O; Hindi and Japanese run S-O-V, so only the verb changes address: the object must step in front of it.',
            'Take \u2014 Hindi-style gloss: Meera upanyaas padhtee hai \u2014 subject, then object \u2018upanyaas\u2019 (novel), then the verb \u2018padhtee hai\u2019 (reads) closing the line.',
            'Take \u2014 Japanese-style gloss: Meera wa shousetsu o yomimasu \u2014 the little words \u2018wa\u2019 and \u2018o\u2019 are the gloss\u2019s tags for the particles Japanese hangs on its subject and object, and the verb \u2018yomimasu\u2019 still closes the sentence.',
            'Check \u2014 nothing was translated away: all three meanings survive in every line-up; only the verb\u2019s slot moved, because in SOV languages the verb is the sentence\u2019s closing gate.',
            'Hence \u2014 the verb\u2019s position is a fact of each language\u2019s grammar, not a rule of logic, and the learner\u2019s whole repair is to re-slot one word.',
          ],
          figures: [
            {
              caption: 'The two SOV re-slotting trees: the same event, the verb relocated to the final slot.',
              svg: svgSolTrees,
            },
          ],
          answer: 'Meera upanyaas padhtee hai and Meera wa shousetsu o yomimasu \u2014 the verb moves to the end because both languages are SOV: object before verb',
        },
      ],
    },
    {
      level: 'L5',
      questions: [
        {
          q: 'Repair the comma splice with the covenant: \u201cThe bell rang, class began.\u201d',
          solution: [
            'Split \u2014 run the verb test: \u2018The bell rang\u2019 could stand alone, and \u2018class began\u2019 could stand alone, so the comma is splicing two complete statements.',
            'Take \u2014 give each statement its own covenant: a capital to open, a full stop to close.',
            'Take \u2014 The bell rang. + Class began.',
            'Check \u2014 each new sentence now has one capital and one legal end mark; the breach is gone, and the same repair would fix the mark-free run-on version too.',
          ],
          figures: [
            {
              caption: 'The comma splice and its covenant repair, end mark by end mark.',
              svg: svgSolRepair,
            },
          ],
          answer: 'The bell rang. Class began.',
        },
      ],
    },
    {
      level: 'L6',
      questions: [
        {
          q: 'Essay. \u201cWord order is grammar\u2019s silent engine in English.\u201d Defend the claim using the swap test, the WALS census and the inflection contrast.',
          solution: 'Defend \u2014 open with the swap test, where three unchanging words change the event when their slots change: \u201cDog bites man.\u201d and \u201cMan bites dog.\u201d share every word and share nothing in meaning, so the meaning must live in the order itself. Continue with the inflection contrast: Russian is SVO with flexible order because its endings announce who acts and who receives, while English nouns carry almost no such endings \u2014 so when English fixes the line-up as subject, verb, object, position is doing full-time work that endings do elsewhere. Bring the WALS census as the global evidence: across the 1,376 sampled languages of feature 81A, SOV (40.99%) and SVO (35.47%) together hold 76.46%, which shows order-based role marking is the world\u2019s dominant solution, with English in the second-largest camp, Modern Standard Arabic\u2019s VSO (6.90%) and German\u2019s verb-second wrinkle as honest rivals, and OSV (4 languages, 0.29%) the rarest experiment of all. Close on the covenant: because written English fixes both the slots and the boundaries \u2014 capital to open, . ? or ! to close \u2014 a reader can rebuild the event from the line-up alone. The engine never announces itself; it simply runs the whole machine.',
          answer: 'The verdict: English carries meaning by POSITION, not by endings \u2014 the swap test (\u201cDog bites man.\u201d vs \u201cMan bites dog.\u201d) shows the slots decide the event; the WALS census (SOV 564, SVO 488 of 1,376) shows both dominant orders keep the subject before the object while the verb moves; and English\u2019s thin inflection loads word order with the work other languages give to case endings.',
        },
      ],
    },
  ] },
  { kind: 'para', text: 'The lesson closes by taking its own inventory. The core has been named \u2014 subject, verb, object, fixed in that order \u2014 and the swap test showed position doing the work that endings do elsewhere. The world\u2019s census has been read \u2014 WALS feature 81A\u2019s 1,376 languages, with SOV at 40.99% and SVO at 35.47% holding 76.46% together, OSV rarest at 4 \u2014 and English\u2019s neighbours on the chart have been introduced, from the SOV of Hindi, Japanese and Korean to the canonical VSO of Modern Standard Arabic and the verb-second wrinkle of German. The five patterns have grown the core from SV to SVOO, the covenant has fenced it \u2014 capital to open, . ? or ! to close, the paragraph as the larger unit \u2014 and the parts-of-speech cast has been named in advance. Lesson 1.4 opens the door this lesson ended on: the cast itself, noun by noun and verb by verb. Bring the slot-hunting habit there \u2014 every part of speech is about to be defined by the seat it takes in the anatomy you now own.' },
]

export const lessonEng103: Lesson = {
  id: 'eng-sentence-first-anatomy',
  number: '1.3',
  title: 'The Sentence\u2019s First Anatomy',
  concepts: [
    'sentence',
    'subject',
    'verb',
    'object',
    'SVO word order',
    'clause patterns',
    'word-order typology',
    'full stop covenant',
  ],
  objectives: [
    'Name the SVO core and say what each slot \u2014 subject, verb, object \u2014 contributes',
    'State the capital-and-full-stop covenant and its three legal end marks',
    'Explain why word order carries meaning in English, using the swap test',
    'Place English in the world\u2019s word-order census with the contrastive notes: Hindi, Japanese and Korean SOV; Mandarin, French, Spanish, Portuguese and Italian SVO; Modern Standard Arabic VSO; German V2; Russian flexible SVO',
    'Expand the core into the five basic clause patterns and the two frequent extensions, and preview the parts-of-speech cast for chapter 2',
  ],
  sources: ['wals-81a'],
  blocks: blocksEng103,
}

/* ==================================================================
 * English \u2014 chapter 1 "The Ladder and the Basics" \u2014 WIP part file.
 *
 * Seat 1.4 'The Learning Method's Register' (LANG RUN 2, L2-c / eng104).
 *
 * PROVENANCE (pinned, attributed in the prose): Krashen, Principles and
 * Practice in Second Language Acquisition (1982) \u2014 the acquisition-learning
 * distinction, the input hypothesis (i+1), the affective filter; the
 * Ebbinghaus savings table as replicated by Murre & Dros, PLOS ONE (2015)
 * \u2014 one subject, 70 hours, intervals 20 minutes to 31 days, observed
 * points only, "not completely smooth" (the one quoted phrase); SM-2
 * (Wozniak 1987, the Anki default) \u2014 intervals 1, 6, 15, 38, 95 days at
 * ease factor 2.5; Cambridge guided-learning-hours guideline (~200 hours
 * per rung); Murphy, English Grammar in Use 5e (145 units, one point per
 * unit, the diagnostic study guide); Norman Lewis, Word Power Made Easy
 * (session-based teach-test-retest); Swan, Practical English Usage (the
 * A-Z reference register). Every ARITHMETIC fact is brute-force pinned.
 * STUDY-NEVER-REPRODUCE absolute: every paraphrase, figure, quiz item and
 * exercise below is OUR OWN.
 * ================================================================== */

/* ---- house palette + font (same 14 hexes as seat 1.1) ---- */
const c11d = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11d = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"

/* ---- svg helpers (house shapes, seat-1.4 suffix) ---- */
const r1 = (n: number): number => Math.round(n * 10) / 10
const eng1DSvg = (w: number, h: number, label: string, parts: string[]): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}">${parts.join('')}</svg>`
const eng1DTxt = (x: number, y: number, s: string, size = 13, color = c11d.ink, anchor = 'middle', weight = '600'): string =>
  `<text stroke="#ffffff" stroke-width="3" paint-order="stroke" stroke-linejoin="round" x="${x}" y="${y}" font-family="${f11d}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const eng1DBox = (x: number, y: number, w: number, h: number, fill: string, stroke: string, rr = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rr}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1DRect = (x: number, y: number, w: number, h: number, fill: string, stroke: string): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`
const eng1DLine = (x1: number, y1: number, x2: number, y2: number, stroke: string, width = 1.5, dash = ''): string =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}"${dash ? ` stroke-dasharray="${dash}"` : ''} stroke-linecap="round"/>`
const eng1DDot = (cx: number, cy: number, r: number, fill: string, stroke: string): string =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
const eng1DArrow = (x1: number, y1: number, x2: number, y2: number, stroke: string, width = 2): string => {
  const a = Math.atan2(y2 - y1, x2 - x1)
  const s = 8
  const p = `${x2},${y2} ${r1(x2 - s * Math.cos(a - 0.42))},${r1(y2 - s * Math.sin(a - 0.42))} ${r1(x2 - s * Math.cos(a + 0.42))},${r1(y2 - s * Math.sin(a + 0.42))}`
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round"/><polygon points="${p}" fill="${stroke}"/>`
}

/* ---- F3: the i+1 input diagram ---- */
const svgInput = eng1DSvg(660, 340, 'The i+1 input diagram: the current level i as a platform, the acquisition band i+1 highlighted, the too-high band i+3 dashed red as noise and the too-low band i-1 faded as stale', [
  eng1DArrow(56, 312, 56, 46, c11d.tealInk),
  eng1DTxt(56, 32, 'challenge', 11, c11d.tealInk),
  `<rect x="96" y="44" width="464" height="52" rx="8" fill="none" stroke="${c11d.red}" stroke-width="2" stroke-dasharray="7 5"/>`,
  eng1DTxt(328, 76, 'i+3 \u2014 far beyond today: this is noise', 13, c11d.red),
  eng1DBox(96, 126, 464, 62, c11d.panel, c11d.green),
  eng1DTxt(328, 152, 'i+1 \u2014 understandable, one notch up', 13.5, c11d.ink, 'middle', '700'),
  eng1DTxt(328, 172, 'acquisition happens here', 11.5, c11d.green),
  eng1DBox(96, 218, 464, 52, c11d.panel2, c11d.teal),
  eng1DTxt(328, 249, 'i \u2014 your current competence: solid ground', 12.5, c11d.tealInk),
  `<rect x="96" y="288" width="464" height="44" rx="8" fill="none" stroke="${c11d.faint}" stroke-width="2" stroke-dasharray="5 4"/>`,
  eng1DTxt(328, 315, 'i-1 \u2014 all of it already owned: stale', 12, c11d.mid),
  eng1DArrow(600, 70, 600, 122, c11d.teal),
  eng1DTxt(600, 56, 'input', 11.5, c11d.teal),
  eng1DArrow(584, 246, 584, 194, c11d.orange),
  eng1DTxt(592, 220, 'acquire', 11.5, c11d.orange, 'start'),
])

/* ---- opening + section 2: acquisition vs learning, the input hypothesis ---- */
const bOpen: Block[] = [
  { kind: 'heading', text: 'The method behind the climb' },
  { kind: 'para', text: 'This is the last lesson of chapter 1, and it answers the question the first three lessons have been circling without quite asking: what exactly does a learner do each day? Lesson 1.1 drew the ladder \u2014 six rungs from A1 to C2, three broad bands, and a guided-hours clock standing beside it. Lesson 1.2 turned the ladder inward and hunted for the honest rung you actually stand on. Lesson 1.3 opened the sentence itself and showed the subject-verb-object core, the capital letter and the full stop\u2019s covenant. What remains is the engine that moves you up the ladder one rung at a time: the learning method. A ladder without a climbing method is scenery. The rungs are real, the hours are real, but nothing moves until somebody puts a daily practice underneath the map \u2014 and that practice, unlike the map, must survive contact with a tired evening, a short memory and a crowded week.' },
  { kind: 'para', text: 'The method this course follows can be said in one long breath: feed yourself language you can understand, a little above where you stand; expect to forget, and schedule the fight-back before the forgetting wins; train all four skills \u2014 listening and reading, then speaking and writing \u2014 rather than the one or two that feel comfortable; and keep three reference books within arm\u2019s reach, one for grammar, one for vocabulary, one for usage. Each clause of that breath is a section of this lesson. None of it is decoration, and none of it is new-age: every clause traces back to a documented source, from Stephen Krashen\u2019s Principles and Practice in Second Language Acquisition (1982) to Hermann Ebbinghaus\u2019s savings table as re-tested in a 2015 replication, to the spaced-repetition algorithm that ships as the default in the flashcard program Anki.' },
  { kind: 'para', text: 'A word about the numbers before they arrive. Every printed figure in this lesson comes from a named source \u2014 the savings percentages from the classic table re-checked by Murre and Dros in PLOS ONE in 2015, the interval ladder from Wozniak\u2019s SM-2 algorithm of 1987, the hour estimates from Cambridge\u2019s guideline table, the book counts from Murphy\u2019s fifth edition, Norman Lewis\u2019s sessions and Swan\u2019s A-Z reference. Where the evidence is thin, the lesson says so and plots only what was observed. Where the arithmetic is brute arithmetic \u2014 minutes times days divided by sixty \u2014 the lesson shows the working. That discipline is the same one the earlier lessons practised on the CEFR ladder, and it exists for a reason: a learner who trusts the numbers will keep the habit when motivation dips, and a learner who spots one inflated claim tends to discard the whole shelf.' },
  { kind: 'para', text: 'How to read the lesson, then. Section 2 separates the two engines that drive language growth \u2014 acquisition and learning \u2014 and states Krashen\u2019s input hypothesis with its famous notch, i+1. Section 3 looks directly at forgetting, plots the observed savings points, and refuses the comfort of a fitted curve. Section 4 turns the curve into a schedule with SM-2 and walks each rounding step by hand. Section 5 prices the daily hours, splits the work into four skills, and parks three reference books \u2014 the three poles \u2014 at the edge of the desk. The quiz checks the load-bearing facts; the exercises compute, classify and defend. By the end, chapter 1 closes with its whole method on the table and the grammar core of chapter 2 waiting on the next shelf.' },
  { kind: 'callout', tone: 'insight', title: 'A method, not a mood', text: 'Motivation is weather; a method is architecture. The method in this lesson asks nothing of your enthusiasm except that you show up: each of its parts \u2014 a page of comprehensible input, a scheduled review, a few spoken minutes \u2014 is small enough to complete on a flat day. That is deliberate. The sources this lesson cites agree on remarkably little else, but they agree that frequency beats intensity: language grows through many ordinary exposures rather than occasional heroic ones. Build the parts small, repeat them daily, and let the calendar do the pushing.' },
]

const bAcq: Block[] = [
  { kind: 'heading', text: 'Two engines: acquisition and learning' },
  { kind: 'para', text: 'The founding distinction of this lesson comes from the linguist Stephen Krashen, whose 1982 book Principles and Practice in Second Language Acquisition set out a way of thinking that has organised classrooms, self-study guides and app design ever since. Krashen separates two processes that ordinary speech blurs into one word, \u2018learning\u2019. The first process he calls acquisition: language picked up unconsciously, through meaningful communication \u2014 by understanding messages, not by studying their grammar. The second he calls learning: the conscious study of rules, definitions and exceptions, the kind of work that happens with a textbook open and a pencil moving. Both are real. They are not the same thing, and \u2014 the claim that matters for a daily plan \u2014 they do not do the same work.' },
  { kind: 'para', text: 'Acquisition is how you own your first language, and Krashen\u2019s claim is that a second language grows the same way. Nobody hands a toddler a rule sheet for the past tense; the toddler hears thousands of meaningful sentences, matches them to the world, and the pattern sinks in below the level of notice. In a second language the same machinery runs whenever you understand a story, follow a conversation, or read a page whose message reaches you \u2014 the grammar and vocabulary ride in on the meaning. The test for whether acquisition is happening is not how hard you worked but whether you understood: a half-hour lost in a story you could follow beats an hour of decoding exercises you merely endured, because only the story delivered messages for the machinery to absorb.' },
  { kind: 'para', text: 'Learning, in Krashen\u2019s sense, is the second engine: deliberate, conscious, rule-first. It is the engine that runs when you read that English uses the present perfect for a past action with a present result, do the exercises, and get them marked. Its products are facts you can state \u2014 and its natural job, in this picture of the method, is to act as an editor. Conscious knowledge of rules works on output after the fact: it polishes sentences the acquiring engine produced, catches the error you know to look for, and gives names to patterns you already half-own. What it cannot do, in Krashen\u2019s account, is substitute for exposure. You can memorise the entire conjugation of a tense you have never heard used in a message you understood, and still reach for it wrongly and slowly, because the fast, fluent, automatic layer is built by acquisition \u2014 and acquisition takes input.' },
  { kind: 'callout', tone: 'definition', title: 'Two engines, one caution', text: 'Acquisition: language grown unconsciously, through understanding meaningful input \u2014 the engine that builds fluency. Learning: language studied consciously, rule by rule \u2014 the engine that edits and polishes. The caution is the order of operations: the course feeds the acquisition engine first and keeps the learning engine for second place, because rules studied before the underlying exposure are rules memorised about territory never visited. You will feel this order everywhere in the chapters ahead: meet the language, then name it.' },
  { kind: 'para', text: 'Practically, the distinction reorganises a study plan that most learners inherit in reverse. The inherited plan leads with the textbook: rules first, then mechanical practice, then \u2014 if time remains \u2014 a dialogue or a reading, which is to say the meaningful input arrives last and least. The order this course defends puts the meaningful input first because the acquisition engine only runs on understood messages, keeps conscious rule study second because editing is genuinely useful, and places exams last because a test measures the accumulated work and can never perform it. That ranking \u2014 input first, drills second, exams last \u2014 is the chapter\u2019s own slogan, and the final exercise asks you to defend it with everything the chapter has gathered. What makes the ranking operational rather than merely rhetorical is the next idea: a way of choosing input that is neither too easy nor impossibly far over your head.' },
  { kind: 'heading', text: 'The input hypothesis: i+1' },
  { kind: 'para', text: 'Krashen\u2019s input hypothesis, stated in the same 1982 book, is the selection rule the whole method turns on. In his formulation, we acquire language by understanding input that is slightly beyond our current competence \u2014 input a small notch above where we stand, made understandable by context, by pictures, by familiar words around the new ones. He writes the notch as i+1, where i is the language you already command and the +1 is the single new increment riding on it. The formula\u2019s power is in what it forbids as much as what it permits: input far above i is not stretched growth but noise \u2014 you cannot extract the message, so nothing is acquired; input below i is stale \u2014 understood, yes, but containing nothing new to absorb. Growth lives in the narrow band between those two failures, and the band is narrow by design: one notch, not three.' },
  { kind: 'para', text: 'The daily consequence is a reading and listening diet chosen with care. Comprehensible input \u2014 the phrase that names the diet \u2014 means messages you mostly understand: the plot follows, the sentences resolve, and a handful of items are new. When you finish such a page you have not merely practised reading; you have fed the acquisition engine, because understanding the message is the event that lets the +1 sink in. The figure below draws the whole selection problem as bands stacked above your current level i, and it is worth a slow look before you choose your next text: most self-study failures this course has seen are band errors \u2014 an ambitious learner drinking from the i+3 stream and concluding that they lack talent, or a timid one rereading i-1 comfortingly and concluding that practice no longer works.' },
  { kind: 'figure', caption: 'The i+1 band \u2014 input one notch above the current level i feeds acquisition; the dashed band above (i+3) arrives as noise, the faded band below (i-1) drifts by as stale air.', svg: svgInput },
  { kind: 'para', text: 'Read the figure from the bottom. Your current competence i is solid ground: the level you can actually operate in, the rung you placed yourself on in lesson 1.2. The faded band just below is comfortable and useless as growth \u2014 every message in it is already owned, so understanding it adds nothing new; it is the reading equivalent of treading water, pleasant and flat. The dashed band far above is the noise stream: an unedited newspaper editorial, a film with rapid native slang, a grammar explanation written for people three rungs higher \u2014 the stream from which you can extract almost no message, and therefore almost no language. The highlighted band in the middle is the target: input you understand with one new notch riding on it. A graded reader written for your rung is exactly this \u2014 a book engineered so that its vocabulary and structures sit a controlled step beyond the reader it is sold to, which is why this method treats graded readers as machines for manufacturing i+1 rather than as childish toys to be skipped.' },
  { kind: 'para', text: 'One more Krashen idea completes the section, and it explains a failure mode that has nothing to do with difficulty. The affective filter \u2014 his name for the gate of anxiety, self-consciousness and low confidence that stands between input and the acquiring machinery \u2014 can block acquisition even when the input itself is perfect. A tense learner in a hostile classroom may understand every word and retain none of it, because the gate was shut; the same learner, relaxed with the same material at home, absorbs it easily. For a self-study plan the lesson is direct: schedule short, calm, low-stakes sessions. Ten unhurried minutes of listening you enjoy beats an hour of grinding dread, not merely because you will sustain the ten minutes but because the ten minutes actually pass the filter. The method\u2019s kindness is not decoration; it is engineering.' },
  { kind: 'callout', tone: 'warn', title: 'Noise above, stale below', text: 'The two comfortable self-deceptions sit just off the target band. The first: choosing hard input because it feels serious, then understanding too little of it \u2014 that is the i+3 stream, and effort spent there is noise processed, not language acquired. The second: choosing easy input because it feels pleasant, then understanding all of it \u2014 that is i-1, real reading and zero growth. The honest test takes one minute: read a page, then ask what you did NOT already know. If the answer is almost nothing, move up; if the answer is almost everything, move down; if the answer is a short list of items you met in context, you have found your band.' },
]

/* ---- F1: the forgetting curve \u2014 observed savings points only ---- */
const svgForget = eng1DSvg(640, 376, 'The forgetting curve: seven observed savings points at 20 minutes, 1 hour, 9 hours, 1 day, 2 days, 6 days and 31 days, falling from 58 percent to 21 percent, with dotted connectors and no fitted curve', [
  eng1DTxt(340, 26, 'retention after one pass \u2014 observed savings, percent', 13, c11d.ink, 'middle', '700'),
  eng1DTxt(70, 22, 'percent kept', 11, c11d.tealInk, 'end'),
  eng1DLine(70, 110, 610, 110, c11d.sep, 1, '2 6'),
  eng1DLine(70, 180, 610, 180, c11d.sep, 1, '2 6'),
  eng1DLine(70, 250, 610, 250, c11d.sep, 1, '2 6'),
  eng1DLine(70, 40, 70, 320, c11d.ink, 1.5),
  eng1DLine(70, 320, 610, 320, c11d.ink, 1.5),
  eng1DTxt(62, 44, '100', 11, c11d.ink, 'end'),
  eng1DTxt(62, 114, '75', 11, c11d.ink, 'end'),
  eng1DTxt(62, 184, '50', 11, c11d.ink, 'end'),
  eng1DTxt(62, 254, '25', 11, c11d.ink, 'end'),
  eng1DTxt(62, 324, '0', 11, c11d.ink, 'end'),
  eng1DLine(110, 158, 173, 197, c11d.faint, 1.5, '2 5'),
  eng1DLine(173, 197, 300, 219, c11d.faint, 1.5, '2 5'),
  eng1DLine(300, 219, 356, 225, c11d.faint, 1.5, '2 5'),
  eng1DLine(356, 225, 396, 242, c11d.faint, 1.5, '2 5'),
  eng1DLine(396, 242, 459, 250, c11d.faint, 1.5, '2 5'),
  eng1DLine(459, 250, 554, 261, c11d.faint, 1.5, '2 5'),
  eng1DDot(110, 158, 5, c11d.panel2, c11d.orange),
  eng1DDot(173, 197, 5, c11d.panel2, c11d.orange),
  eng1DDot(300, 219, 5, c11d.panel2, c11d.orange),
  eng1DDot(356, 225, 5, c11d.panel2, c11d.orange),
  eng1DDot(396, 242, 5, c11d.panel2, c11d.orange),
  eng1DDot(459, 250, 5, c11d.panel2, c11d.orange),
  eng1DDot(554, 261, 5, c11d.panel2, c11d.orange),
  eng1DTxt(110, 143, '58%', 11, c11d.orange),
  eng1DTxt(173, 183, '44%', 11, c11d.orange),
  eng1DTxt(300, 205, '36%', 11, c11d.orange),
  eng1DTxt(356, 211, '34%', 11, c11d.orange, 'middle', '700'),
  eng1DTxt(396, 228, '28%', 11, c11d.orange),
  eng1DTxt(459, 236, '25%', 11, c11d.orange),
  eng1DTxt(554, 247, '21%', 11, c11d.orange),
  eng1DTxt(110, 338, '20 min', 11, c11d.ink),
  eng1DTxt(173, 352, '1 h', 11, c11d.ink),
  eng1DTxt(300, 338, '9 h', 11, c11d.ink),
  eng1DTxt(356, 352, '1 day', 11, c11d.ink),
  eng1DTxt(396, 338, '2 days', 11, c11d.ink),
  eng1DTxt(459, 352, '6 days', 11, c11d.ink),
  eng1DTxt(554, 338, '31 days', 11, c11d.ink),
  eng1DTxt(610, 368, 'time since first learning (log spacing)', 11, c11d.tealInk, 'end'),
])

/* ---- section 3: the forgetting curve ---- */
const bCurve: Block[] = [
  { kind: 'heading', text: 'The forgetting curve, read honestly' },
  { kind: 'para', text: 'The second load-bearing fact of the method is not about learning at all: it is about losing. In the 1880s the German psychologist Hermann Ebbinghaus ran one of the first rigorous studies of memory, on a single and very patient subject \u2014 himself \u2014 learning lists of nonsense syllables and measuring, at intervals from twenty minutes to thirty-one days, how much work a relearning session saved. The logic of his method of savings is elegant: if the original learning took a hundred repetitions and the relearning a week later needed only a third as many, then two-thirds of the trace had faded and a third had survived. The surviving fraction he called savings, and the series of savings values across time became the first quantitative picture of forgetting \u2014 the curve that every study plan since has either respected or pretended not to notice.' },
  { kind: 'para', text: 'The numbers themselves are stark, and this lesson prints them exactly as the classic table gives them, re-verified in the 2015 replication by Murre and Dros in PLOS ONE. After twenty minutes, 58 percent of the original work is saved. After one hour, 44 percent. After nine hours, 36 percent. After one day, 34 percent \u2014 which is to say that roughly two-thirds of what was learned has already drained away within twenty-four hours. The decline continues but it flattens: 28 percent after two days, 25 percent after six days, and 21 percent after thirty-one days. The first hours are the expensive ones; the long tail is slow, but it is not zero, and a learner who never reviews walks all the way down the slope to the 21-percent floor and starts over.' },
  { kind: 'figure', caption: 'The forgetting curve \u2014 the seven observed savings points, from 58 percent at twenty minutes to 21 percent at thirty-one days. Dotted connectors are reading aids, not a fitted model; the 2015 replication confirms the overall shape but finds a wobble in the decline, so no smooth curve is claimed here.', svg: svgForget },
  { kind: 'para', text: 'Read the figure the way its caption instructs: points, not destiny. The steep early descent \u2014 from 58 percent to 34 percent inside a single day \u2014 is the region where every review decision matters most, because that is where the memory is bleeding fastest. The long flat tail after that is the region where the surviving 30-odd percent stabilises toward 21 percent, and it is the region that rewards a well-timed second exposure: refreshing a memory at 30 percent costs far less work than rebuilding it from zero. The dotted lines between the points connect observations; they do not assert that forgetting follows that exact path between measurements. Honesty about what a figure claims is a habit this chapter has practised on the ladder\u2019s hour estimates, and it applies with equal force here.' },
  { kind: 'para', text: 'The honesty matters because this famous curve has been stretched by more than a century of poster makers. What the 2015 replication actually established is narrower and more interesting. Murre and Dros repeated Ebbinghaus\u2019s experiment with the original design \u2014 one trained subject, seventy hours of sessions, savings measured at the same seven intervals \u2014 and found that the shape of the classic table held up: steep early loss, flattening tail, the same ordering of the savings values. They also found wobble in it: in their words the decline is \u201cnot completely smooth\u201d, with a visible jump in the series, which is precisely why this lesson plots the observed points and declines to draw a fitted exponential curve over them. A single-subject study is a lantern, not a law; the method this course builds uses the curve\u2019s clear message \u2014 early loss is fast, early review is cheap \u2014 without pretending the data is smoother than it is.' },
  { kind: 'table', caption: 'The savings table \u2014 percent of the original learning work still saved at each interval (classic values, re-tested by Murre & Dros, PLOS ONE 2015).', head: ['Interval since first learning', 'Savings \u2014 percent of the original work kept'], rows: [
    ['20 minutes', '58%'],
    ['1 hour', '44%'],
    ['9 hours', '36%'],
    ['1 day', '34%'],
    ['2 days', '28%'],
    ['6 days', '25%'],
    ['31 days', '21%'],
  ] },
  { kind: 'para', text: 'Now translate the table into behaviour, because a curve you cannot act on is trivia. The expensive region is the first day: nearly two-thirds of the work evaporates there, so the highest-value review a learner can schedule is the one that lands within that first day \u2014 ideally within the first hours, when the drain is steepest. A crammer\u2019s calendar, which packs learning into a single evening before a test and never revisits, throws exactly that expensive region away: the material is fresh for the exam, then collapses to a third of itself and keeps sliding. The spaced plan in the next section is nothing more than the curve read as a schedule \u2014 put each review where the table says the memory is about to need it, and let the flattening tail do the rest.' },
  { kind: 'para', text: 'Notice, too, what the curve does NOT say, because the misreadings are popular. It does not say forgetting is instant or total: even after a month, a fifth of the original work persists, and relearning on that residue is measurably cheaper than starting fresh \u2014 the whole savings idea rests on that residue being real. It does not say every learner forgets at the same rate: the measurements come from one subject and one kind of material, and the replication\u2019s honest wobble warns against over-precision. And it does not say review is hopeless against the slope \u2014 quite the opposite: each successful review flattens the learner\u2019s personal curve, which is exactly the effect the next section schedules. The curve is the opponent\u2019s play-book; spaced repetition is the counter-strategy built directly on top of it.' },
  { kind: 'callout', tone: 'historical', title: 'One subject, seventy hours, one lantern', text: 'Ebbinghaus published his memory work in 1885, using lists of nonsense syllables precisely because they carried no meaning to hook onto \u2014 a clean, if artificial, measure of raw retention. The 2015 replication by Murre and Dros honoured the original design: one subject, seventy hours of sessions, the same seven measurement intervals from twenty minutes to thirty-one days, the same method of savings. Its verdict was double \u2014 the classic shape is real, and the real shape has a bump in it. That combination, confirmation plus imperfection, is what honest replication looks like, and it is why this lesson trusts the trend and stays suspicious of any poster-perfect curve.' },
]

/* ---- F2: the SM-2 interval timeline ---- */
const svgSm2 = eng1DSvg(640, 240, 'The SM-2 interval timeline at ease factor 2.5: five review flags at 1, 6, 15, 38 and 95 days, each gap growing by the factor 2.5', [
  eng1DTxt(320, 28, 'the SM-2 ladder at EF = 2.5', 12, c11d.tealInk, 'middle', '700'),
  eng1DArrow(55, 170, 606, 170, c11d.ink),
  eng1DLine(60, 162, 60, 178, c11d.ink, 1.5),
  eng1DLine(87, 162, 87, 178, c11d.ink, 1.5),
  eng1DLine(135, 162, 135, 178, c11d.ink, 1.5),
  eng1DLine(256, 162, 256, 178, c11d.ink, 1.5),
  eng1DLine(559, 162, 559, 178, c11d.ink, 1.5),
  eng1DTxt(60, 192, '1', 11, c11d.ink),
  eng1DTxt(87, 192, '6', 11, c11d.ink),
  eng1DTxt(135, 192, '15', 11, c11d.ink),
  eng1DTxt(256, 192, '38', 11, c11d.ink),
  eng1DTxt(559, 192, '95', 11, c11d.ink),
  eng1DTxt(606, 208, 'days from the first review', 11, c11d.tealInk, 'end'),
  eng1DLine(60, 126, 60, 168, c11d.sep, 1.5),
  eng1DLine(87, 84, 87, 168, c11d.sep, 1.5),
  eng1DLine(135, 126, 135, 168, c11d.sep, 1.5),
  eng1DLine(256, 84, 256, 168, c11d.sep, 1.5),
  eng1DLine(559, 126, 559, 168, c11d.sep, 1.5),
  eng1DBox(24, 96, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(60, 107, 'review 1', 11, c11d.tealInk),
  eng1DTxt(60, 119, '1 day', 11, c11d.ink, 'middle', '700'),
  eng1DBox(51, 54, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(87, 65, 'review 2', 11, c11d.tealInk),
  eng1DTxt(87, 77, '6 days', 11, c11d.ink, 'middle', '700'),
  eng1DBox(99, 96, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(135, 107, 'review 3', 11, c11d.tealInk),
  eng1DTxt(135, 119, '15 days', 11, c11d.ink, 'middle', '700'),
  eng1DBox(220, 54, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(256, 65, 'review 4', 11, c11d.tealInk),
  eng1DTxt(256, 77, '38 days', 11, c11d.ink, 'middle', '700'),
  eng1DBox(523, 96, 72, 30, c11d.panel, c11d.teal, 6),
  eng1DTxt(559, 107, 'review 5', 11, c11d.tealInk),
  eng1DTxt(559, 119, '95 days', 11, c11d.ink, 'middle', '700'),
  eng1DArrow(262, 148, 553, 148, c11d.orange),
  eng1DTxt(408, 118, 'each interval = round(previous \u00d7 2.5)', 12, c11d.orange, 'middle', '700'),
])

/* ---- F4: the four-skills wheel + the daily loop ---- */
const svgWheel = eng1DSvg(640, 320, 'The four-skills wheel: listening and reading on the teal input half, speaking and writing on the orange output half, ringed by the daily loop of one topic, input first then output, with a scheduled review', [
  `<circle cx="200" cy="160" r="108" fill="none" stroke="${c11d.sep}" stroke-width="1.5" stroke-dasharray="4 6"/>`,
  `<path d="M 200 72 A 88 88 0 0 0 200 248 Z" fill="${c11d.teal}" fill-opacity="0.18" stroke="${c11d.teal}" stroke-width="2"/>`,
  `<path d="M 200 72 A 88 88 0 0 1 200 248 Z" fill="${c11d.orange}" fill-opacity="0.15" stroke="${c11d.orange}" stroke-width="2"/>`,
  eng1DLine(200, 72, 200, 248, c11d.ink, 1.5),
  eng1DTxt(156, 152, 'INPUT', 13, c11d.tealInk, 'middle', '700'),
  eng1DTxt(246, 152, 'OUTPUT', 13, c11d.orange, 'middle', '700'),
  eng1DTxt(156, 118, 'Listening', 12, c11d.tealInk),
  eng1DTxt(156, 200, 'Reading', 12, c11d.tealInk),
  eng1DTxt(246, 118, 'Speaking', 12, c11d.orange),
  eng1DTxt(246, 200, 'Writing', 12, c11d.orange),
  eng1DDot(156, 176, 10, c11d.panel, c11d.tealInk),
  eng1DTxt(156, 180, '1', 11, c11d.tealInk, 'middle', '700'),
  eng1DDot(246, 176, 10, c11d.panel2, c11d.orange),
  eng1DTxt(246, 180, '2', 11, c11d.orange, 'middle', '700'),
  eng1DDot(92, 160, 11, c11d.panel, c11d.tealInk),
  eng1DTxt(92, 164, '1', 11, c11d.tealInk, 'middle', '700'),
  eng1DDot(308, 160, 11, c11d.panel2, c11d.orange),
  eng1DTxt(308, 164, '2', 11, c11d.orange, 'middle', '700'),
  eng1DTxt(320, 300, 'the daily loop: one topic \u2014 input first, then output, then a scheduled review', 11.5, c11d.tealInk),
  eng1DTxt(500, 50, 'the daily plan', 13, c11d.tealInk, 'middle', '700'),
  eng1DBox(400, 70, 200, 44, c11d.panel, c11d.teal),
  eng1DTxt(500, 96, '1 \u2014 listen or read', 12.5, c11d.tealInk),
  eng1DArrow(500, 118, 500, 146, c11d.mid),
  eng1DBox(400, 150, 200, 44, c11d.panel2, c11d.orange),
  eng1DTxt(500, 176, '2 \u2014 speak or write', 12.5, c11d.orange),
  eng1DArrow(500, 198, 500, 226, c11d.mid),
  eng1DBox(400, 230, 200, 44, c11d.panel, c11d.amber),
  eng1DTxt(500, 256, '3 \u2014 review it tomorrow', 12.5, c11d.amber),
])

/* ---- section 4: spaced repetition ---- */
const bSrs: Block[] = [
  { kind: 'heading', text: 'Spaced repetition: scheduling the fight-back' },
  { kind: 'para', text: 'The forgetting curve names the enemy; spaced repetition is the counter-strategy, and it has been running the world\u2019s flashcards for decades. The idea is to schedule each review at the moment the memory is about to need rescuing, and \u2014 this is the clever part \u2014 to stretch the gaps as the memory strengthens: review after a day, then after several days, then after weeks, then after months. Every successful review flattens the learner\u2019s personal forgetting slope, so each successive gap can safely grow longer. The best-known formal version is SM-2, an algorithm published by Piotr Wozniak in 1987, and it is not a museum piece: the flashcard program Anki ships SM-2 as its default scheduler, which makes its arithmetic part of millions of learners\u2019 daily routines whether they know its name or not.' },
  { kind: 'figure', caption: 'The SM-2 interval timeline \u2014 five reviews at 1, 6, 15, 38 and 95 days from the first review, each new interval computed as the previous one times the ease factor 2.5, rounded.', svg: svgSm2 },
  { kind: 'para', text: 'Read the timeline one flag at a time, because every number on it is computable by hand, and the exercises will make you compute them. The first review comes one day after first learning \u2014 which lands it squarely in the expensive region of the savings table, before the two-thirds drain completes. The second comes six days later. From there each new interval is the previous one multiplied by the ease factor, rounded to a whole day: six days times 2.5 gives fifteen; fifteen times 2.5 gives thirty-seven and a half, which rounds to thirty-eight; thirty-eight times 2.5 gives ninety-five. The orange annotation on the figure states the growth law plainly \u2014 each interval is round(previous \u00d7 2.5) \u2014 and the spacing between the last two flags shows visually what the arithmetic says: five reviews carry a piece of knowledge across three months of calendar for perhaps ten minutes of total review work.' },
  { kind: 'para', text: 'The ease factor is the algorithm\u2019s bookkeeping for difficulty. It starts at 2.5 for every card, and a card you recall easily keeps growing its intervals quickly, while a card you fumble gets its ease factor nudged downward, so its gaps stretch more slowly and it returns sooner. The learner\u2019s honesty during reviews is therefore part of the machinery: claiming a card was easy when you half-guessed it buys a longer holiday for a memory that has not earned one, and the schedule quietly rots. Used honestly, the algorithm does exactly what the savings table asks: it spends review effort where the curve is steepest and withdraws it where the tail has flattened, so the work concentrates on what is genuinely about to be lost.' },
  { kind: 'para', text: 'In a daily plan, spaced repetition is the smallest of the method\u2019s parts and the one with the best return per minute. The practice this course recommends is modest: a small deck of words, phrases and sentence patterns gathered from your reading and listening; reviews before new cards each day; few enough new cards that the reviews stay tractable. The deck is not the learning itself \u2014 the input feeds the deck, and the deck keeps the input\u2019s harvest from draining down the curve. That division of labour is worth stating exactly, because flashcard culture often inflates the deck into the whole method: the SRS guards memory, the graded reader and the podcast do the acquiring, and the two together are the anti-cramming device that the last section promised.' },
  { kind: 'callout', tone: 'insight', title: 'The cheapest minutes in learning', text: 'Compare two calendars for the same word learned on Monday evening. The crammer never reviews: by Tuesday evening 34 percent remains, by the next month 21 percent, and relearning costs nearly the whole original price again. The spaced learner spends one minute on Tuesday, another around the six-day mark, another near day fifteen \u2014 minutes that land where the curve is steepest and keep the trace above the drain. Same word, wildly different price. Spaced repetition is not about loving flashcards; it is about refusing to repurchase what you already bought.' },
]

/* ---- section 5: daily hours, the four skills, the three poles ---- */
const bDaily: Block[] = [
  { kind: 'heading', text: 'Daily hours, priced against the rungs' },
  { kind: 'para', text: 'The method has parts; now price the tank that runs them. Lesson 1.1 borrowed Cambridge\u2019s guideline clock for the ladder \u2014 roughly 90 to 100 cumulative guided hours to A1, 180 to 200 to A2, 350 to 400 to B1, 500 to 600 to B2, 700 to 800 to C1, and 1,000 to 1,200 to C2 \u2014 with about 200 guided learning hours as the rule-of-thumb price of one rung. Those hours are guided, meaning supervised study following a course, and Cambridge offers the table as a guideline rather than a promise; a self-learner\u2019s solo hours will not translate one-for-one. Still, the rule of 200 hours per rung is the honest yardstick for a plan, and it converts a vague ambition (\u201cfluent someday\u201d) into a budget question: how many hours does your ordinary week actually contain?' },
  { kind: 'para', text: 'The arithmetic of the budget is refreshingly brute, and it is worth watching each step land. Thirty minutes a day, held for a year, comes to 30 \u00d7 365 = 10,950 minutes; divided by 60, that is 182.5 hours \u2014 just under one rung\u2019s guideline price. Forty-five minutes a day gives 45 \u00d7 365 = 16,425 minutes, or 273.75 hours \u2014 one rung plus a margin of about 73.75 hours. Sixty minutes a day gives 60 \u00d7 365 = 21,900 minutes, or 365 hours \u2014 well over a rung and a half\u2019s worth. The lesson\u2019s recommendation is the middle row: a daily 45 minutes is large enough to feed input, reviews and a little output, yet small enough to survive a bad week, and its yearly total clears the guideline with room to spare. The exercises ask you to run all three computations yourself, with every step shown.' },
  { kind: 'heading', text: 'The four skills from day one' },
  { kind: 'para', text: 'Whatever the hour budget, the method splits it across all four skills from the first day, and the split follows the input-output line this chapter has already met. Listening and reading are INPUT: the skills that feed the acquisition engine with comprehensible material. Speaking and writing are OUTPUT: the skills that force retrieved language out into the open, where the learning engine can edit it. The course\u2019s ordering is deliberate on every topic: the input comes first \u2014 hear the dialogue, read the passage \u2014 and the output second, because speaking and writing draw on what the input laid down. A learner who never produces anything builds a silent understanding; a learner who never feeds the input produces from an empty pantry; the daily loop in the figure below is the compromise that keeps both halves turning.' },
  { kind: 'figure', caption: 'The four-skills wheel \u2014 listening and reading fill the teal input half, speaking and writing the orange output half; the outer ring is the daily loop over one topic: input first (1), output second (2), then a scheduled review (3).', svg: svgWheel },
  { kind: 'para', text: 'The figure\u2019s right-hand column is the plan in miniature, and each of its steps has a toolkit. For input, the graded reader is the reading tool \u2014 the i+1 machine from section 2 \u2014 and for listening the equivalents are graded audio, slow podcasts and rewatchable episodes at your band. For output, two tools carry most of the weight: shadowing, speaking along with audio you understand until the mouth learns the music, and short daily writing \u2014 three sentences about your day \u2014 where the conscious engine gets its editing work. The dictionary serves every quadrant, and the SRS deck \u2014 the spaced-repetition scheduler from the last section \u2014 is the reservoir that keeps the words each skill touches from sliding back down the curve. None of these tools needs more than a slice of the 45 minutes; the wheel asks only that no quadrant starve for weeks.' },
  { kind: 'heading', text: 'The three poles' },
  { kind: 'para', text: 'One piece of furniture remains: the reference shelf. This course keeps exactly three books at the edge of the desk \u2014 three poles the method leans on \u2014 and each pole answers a different kind of question. The GRAMMAR pole is Raymond Murphy\u2019s English Grammar in Use, fifth edition: 145 units, each unit teaching one point on the left page and exercising it on the right, written for intermediate learners and famous for a diagnostic study guide that tells you which units you personally need. That study guide is why the book fits this method so well: it turns the learning engine loose on precisely the grammar your own output revealed as shaky, rather than marching you through all 145 units on faith.' },
  { kind: 'para', text: 'The VOCABULARY pole is Norman Lewis\u2019s Word Power Made Easy, and its architecture is the opposite of a word list: the book runs in sessions that teach a cluster of ideas, test you on them, and then re-test the same material a few sessions later \u2014 a built-in, paper-era spaced-repetition loop that anticipates the schedule of section 4. Used in short sessions, it gives the input diet a deliberate spine: the word clusters it teaches keep resurfacing in your reading, where the acquisition engine can seat them properly. The USAGE pole is Michael Swan\u2019s Practical English Usage, an A-Z reference of the language\u2019s trouble spots, arranged so that a question about since or used to can be answered in one lookup. It is a book to be consulted, never marched through \u2014 the register of answers, not of lessons.' },
  { kind: 'para', text: 'Watch how the three poles slot into the daily loop without ever taking it over. The input hour hands you a genuine question \u2014 why did the writer use the past perfect there? \u2014 and Swan answers it in ninety seconds; Murphy\u2019s study guide turns three such questions into one targeted unit with exercises; Lewis\u2019s session adds the week\u2019s word cluster and schedules its re-test. The reference shelf never leads, because reference books cannot acquire language for you \u2014 but it makes the learning engine efficient exactly where acquisition leaves rough edges. That is the full method now on the table: comprehensible input at i+1, reviews scheduled against the forgetting curve, four skills turning on the wheel, a 45-minute budget clearing a rung a year, and three poles holding the desk steady. The next section compresses it into cards you can keep.' },
  { kind: 'callout', tone: 'insight', title: 'Three books, one desk', text: 'The three poles earn their shelf space by answering three different questions. Murphy answers \u201cwhich rule explains my mistake, and how do I drill it?\u201d \u2014 the grammar pole, aimed at intermediate learners, with the diagnostic study guide pointing at the units you need. Lewis answers \u201cwhich words should I be collecting this week, and have I actually kept them?\u201d \u2014 the vocabulary pole, in teach-test-retest sessions. Swan answers \u201cwhat is the honest usage here?\u201d \u2014 the A-Z pole of quick lookups. If a study plan ever needs a fourth book, it needs more input hours first.' },
]

/* ---- terms + formula cards ---- */
const bTerms: Block[] = [
  { kind: 'terms', items: [
    { term: 'comprehensible input', def: 'Language a learner mostly understands \u2014 the plot follows, the sentences resolve, a handful of items are new. In Krashen\u2019s account it is the diet the acquisition engine runs on: understanding messages is the event that lets new language sink in.' },
    { term: 'i+1', def: 'The input hypothesis\u2019s notch: input one small increment beyond the learner\u2019s current competence i, understandable thanks to context. Input far above (i+3) arrives as noise; input below (i-1) is stale. Growth lives in the narrow band.' },
    { term: 'acquisition', def: 'Language grown unconsciously, through meaningful communication \u2014 by understanding, not by studying. The fast, fluent layer of a language is built here, which is why the course feeds this engine first.' },
    { term: 'learning', def: 'Conscious study of rules and exceptions, book and pencil in hand. In Krashen\u2019s picture it edits rather than builds: it polishes output the acquiring engine has produced and names patterns already half-owned.' },
    { term: 'the affective filter', def: 'Krashen\u2019s name for the gate of anxiety and low confidence between input and the acquiring machinery. A tense learner can understand everything and retain none of it; short, calm sessions keep the gate open.' },
    { term: 'savings', def: 'Ebbinghaus\u2019s measure of retention: the fraction of original learning work a relearning session does not need. After one day the classic table shows 34 percent saved; after thirty-one days, 21 percent.' },
    { term: 'spaced repetition', def: 'Scheduling reviews at expanding intervals so each lands where the forgetting curve is steepest for that memory. The counter-strategy to cramming, and the cheapest minutes in a study plan.' },
    { term: 'ease factor', def: 'SM-2\u2019s number for how stretchy a card\u2019s intervals are. It starts at 2.5; each new interval is the previous one times the ease factor, rounded \u2014 at 2.5 the ladder runs 1, 6, 15, 38, 95 days.' },
    { term: 'graded reader', def: 'A book engineered to a CEFR rung: its vocabulary and structures sit a controlled step beyond the reader it is sold to. The i+1 machine of the reading diet \u2014 not a childish toy to skip.' },
    { term: 'the three poles', def: 'The course\u2019s three reference books: the grammar pole (Murphy\u2019s English Grammar in Use, fifth edition), the vocabulary pole (Lewis\u2019s Word Power Made Easy) and the usage pole (Swan\u2019s Practical English Usage).' },
  ] },
  { kind: 'formula', name: 'The i+1 input rule', latex: 'input that acquires = i + 1', note: 'i is the language you already command; the +1 is one notch of new, made understandable by context. Far above is noise; below is stale.' },
  { kind: 'formula', name: 'The SM-2 interval rule', latex: 'next interval = round(previous interval \u00d7 EF)', note: 'Ease factor EF starts at 2.5; the first two intervals are pinned at 1 and 6 days, so the ladder runs 1, 6, 15, 38, 95 days \u2014 round(6 \u00d7 2.5) = 15, round(15 \u00d7 2.5) = round(37.5) = 38, round(38 \u00d7 2.5) = 95.' },
  { kind: 'formula', name: 'Daily hours per year', latex: 'hours per year = minutes per day \u00d7 365 / 60', note: '30 min a day gives 182.5 h; 45 min gives 273.75 h; 60 min gives 365 h. Against Cambridge\u2019s guideline of about 200 guided hours per rung: the half-hour just misses, the 45 clears it with margin, the hour doubles it.' },
  { kind: 'formula', name: 'The method of savings', latex: 'savings = work saved on relearning / work of original learning', note: 'Ebbinghaus\u2019s retention measure. The classic seven-interval series: 58% at 20 min, 44% at 1 h, 36% at 9 h, 34% at 1 day, 28% at 2 days, 25% at 6 days, 21% at 31 days.' },
  { kind: 'formula', name: 'One rung\u2019s guideline price', latex: 'about 200 guided learning hours per CEFR rung', note: 'Cambridge\u2019s rule of thumb, cumulative ladder from 90-100 hours (A1) to 1,000-1,200 (C2). A guideline to budget around \u2014 not a promise about any particular learner.' },
]

/* ---- quiz ---- */
const bQuiz: Block[] = [
  { kind: 'quiz', title: 'The method, checked', items: [
    {
      q: 'Krashen\u2019s input hypothesis says we acquire when we meet input at i+1. What does the notation i+1 actually name?',
      options: [
        'input you can understand that sits one small notch above your current competence',
        'input delivered by a tutor one-to-one rather than to a whole class',
        'any difficult input at all, since struggling through noise is what builds strength',
        'input you already understood once, replayed a second time for practice',
      ],
      answer: 0,
      explain: 'The i is the language you already command and the +1 is a single new increment riding on it: understandable input, slightly beyond current competence, which is exactly the condition under which acquisition happens. \u2018One-to-one tuition\u2019 confuses the notch with a teaching arrangement the hypothesis never mentions \u2014 i+1 is a property of the material, not of the seating plan. \u2018Any difficult input\u2019 is the i+3 error from the band diagram: far-above input is noise, and effort spent on noise produces strain without acquisition. \u2018Replayed input\u2019 is i-1 \u2014 fully understood and therefore stale, carrying no new notch to absorb.',
    },
    {
      q: 'In Krashen\u2019s 1982 distinction, what separates ACQUISITION from LEARNING?',
      options: [
        'acquisition happens in classrooms; learning happens outside them',
        'acquisition is for children; learning is for adults',
        'acquisition is unconscious pickup through meaningful communication; learning is conscious study of rules',
        'acquisition stores words; learning stores grammar',
      ],
      answer: 2,
      explain: 'Krashen splits the two processes by consciousness and channel: acquisition grows below awareness out of understood messages, while learning is deliberate rule study with a book and a pencil. \u2018Classrooms versus outside\u2019 is wrong on both sides \u2014 a classroom full of comprehensible conversation runs acquisition, and a workbook at home runs learning; the location does not decide the engine. \u2018Children versus adults\u2019 invents an age split the distinction never makes; both engines run at every age. And \u2018words versus grammar\u2019 misplaces the divide entirely: the distinction is about HOW language enters the mind, not about which part of the language it carries.',
    },
    {
      q: 'In the savings table, how much of the original learning work remains after ONE day?',
      options: ['58%', '44%', '28%', '34%'],
      answer: 3,
      explain: 'One day after first learning, 34 percent of the original work is saved \u2014 the point at which roughly two-thirds has drained away inside twenty-four hours. \u201858%\u2019 is the twenty-minute reading, the steepest early moment of the curve, not the one-day one. \u201844%\u2019 belongs to the one-hour interval, an hour into the drain rather than a day. \u201828%\u2019 is the two-day value, one step past the day the question asks about \u2014 close on a flattening curve, but the day-one point itself is 34 percent.',
    },
    {
      q: 'A fresh card runs through SM-2 at the default ease factor of 2.5. After intervals of 1 day and 6 days, what is the THIRD interval?',
      options: ['6 days', '15 days', '38 days', '95 days'],
      answer: 1,
      explain: 'The third interval is round(6 \u00d7 2.5) = round(15) = 15 days \u2014 the first computed gap, since 1 day and 6 days are the pinned opening pair. \u20186 days\u2019 merely repeats the second interval, which would ignore the growth law that makes spaced repetition work. \u201838 days\u2019 is the FOURTH interval, round(15 \u00d7 2.5) = round(37.5) = 38 \u2014 one step too far along the ladder. \u201895 days\u2019 is the fifth, round(38 \u00d7 2.5), and it arrives only after the 38-day gap has been served.',
    },
    {
      q: 'On the four-skills wheel, which pair of skills counts as INPUT?',
      options: ['speaking and writing', 'listening and reading', 'listening and speaking', 'reading and writing'],
      answer: 1,
      explain: 'Input is the language that arrives: listening and reading, the two skills that carry comprehensible messages into the acquiring machinery \u2014 which is why the daily loop serves them first on every topic. \u2018Speaking and writing\u2019 is exactly the OUTPUT half, language forced out rather than taken in. \u2018Listening and speaking\u2019 mixes one input skill with one output skill across the wheel\u2019s divide, and \u2018reading and writing\u2019 makes the same mixed mistake on the other side; each pairing smuggles in a skill that belongs to the other half.',
    },
  ] },
]

/* ---- exercise solution figures ---- */
const svgSort = eng1DSvg(640, 190, 'The six method moves sorted: acquisition moves on the teal side, learning moves on the orange side', [
  eng1DBox(30, 40, 285, 126, c11d.panel, c11d.teal),
  eng1DTxt(172, 62, 'ACQUISITION', 13, c11d.tealInk, 'middle', '700'),
  eng1DTxt(172, 88, 'chatting with a pen-pal', 11, c11d.tealInk),
  eng1DTxt(172, 110, 'watching a show you mostly follow', 11, c11d.tealInk),
  eng1DTxt(172, 132, 'reading a graded reader', 11, c11d.tealInk),
  eng1DTxt(172, 154, 'meeting the message first', 11, c11d.tealInk),
  eng1DBox(325, 40, 285, 126, c11d.panel2, c11d.orange),
  eng1DTxt(467, 62, 'LEARNING', 13, c11d.orange, 'middle', '700'),
  eng1DTxt(467, 88, 'memorising irregular verbs', 11, c11d.orange),
  eng1DTxt(467, 110, 'studying a Murphy unit', 11, c11d.orange),
  eng1DTxt(467, 132, 'checking a rule in Swan', 11, c11d.orange),
  eng1DTxt(467, 154, 'naming the pattern after', 11, c11d.orange),
])

const svgHoursBars = eng1DSvg(640, 260, 'Hours arithmetic bars: 30, 45 and 60 minutes a day convert to 182.5, 273.75 and 365 hours a year, against the dashed guideline of one 200-hour rung', [
  eng1DLine(60, 130, 610, 130, c11d.red, 1.5, '6 4'),
  eng1DTxt(66, 100, 'one rung: about 200 guided hours', 11.5, c11d.red, 'start'),
  eng1DLine(60, 210, 610, 210, c11d.ink, 1.5),
  eng1DRect(110, 137, 90, 73, c11d.panel, c11d.teal),
  eng1DRect(280, 100, 90, 110, c11d.panel2, c11d.orange),
  eng1DRect(450, 64, 90, 146, c11d.panel, c11d.teal),
  eng1DTxt(155, 125, '182.5 h', 12, c11d.tealInk, 'middle', '700'),
  eng1DTxt(325, 88, '273.75 h', 12, c11d.orange, 'middle', '700'),
  eng1DTxt(495, 52, '365 h', 12, c11d.tealInk, 'middle', '700'),
  eng1DTxt(155, 232, '30 min/day', 11.5, c11d.ink),
  eng1DTxt(325, 232, '45 min/day', 11.5, c11d.ink),
  eng1DTxt(495, 232, '60 min/day', 11.5, c11d.ink),
])

const svgSm2Walk = eng1DSvg(680, 210, 'The SM-2 computation walk at ease factor 2.5: each interval step from the pinned 1 and 6 day openings through every rounding to 95 days', [
  eng1DBox(40, 22, 420, 26, c11d.panel, c11d.teal, 6),
  eng1DTxt(56, 39, 'I1 = 1 day (the pinned first review)', 11.5, c11d.ink, 'start'),
  eng1DBox(40, 58, 420, 26, c11d.panel, c11d.teal, 6),
  eng1DTxt(56, 75, 'I2 = 6 days (the pinned second gap)', 11.5, c11d.ink, 'start'),
  eng1DBox(40, 94, 420, 26, c11d.panel2, c11d.orange, 6),
  eng1DTxt(56, 111, 'I3 = round(6 \u00d7 2.5) = round(15) = 15 days', 11.5, c11d.ink, 'start', '700'),
  eng1DBox(40, 130, 420, 26, c11d.panel2, c11d.orange, 6),
  eng1DTxt(56, 147, 'I4 = round(15 \u00d7 2.5) = round(37.5) = 38 days', 11.5, c11d.ink, 'start', '700'),
  eng1DBox(40, 166, 420, 26, c11d.panel2, c11d.orange, 6),
  eng1DTxt(56, 183, 'I5 = round(38 \u00d7 2.5) = round(95) = 95 days', 11.5, c11d.ink, 'start', '700'),
  eng1DBox(480, 60, 190, 96, c11d.panel, c11d.amber),
  eng1DTxt(575, 84, 'the pattern', 12, c11d.amber, 'middle', '700'),
  eng1DTxt(575, 104, 'each gap \u00d7 2.5,', 11, c11d.ink),
  eng1DTxt(575, 120, 'rounded to a day', 11, c11d.ink),
  eng1DTxt(575, 142, '1, 6, 15, 38, 95', 11.5, c11d.ink, 'middle', '700'),
])

const svgChooser = eng1DSvg(640, 230, 'The i+1 chooser: three candidate texts judged by band, with the middle graded reader feeding acquisition while the others are stale and noise', [
  `<rect x="150" y="36" width="360" height="46" rx="8" fill="none" stroke="${c11d.faint}" stroke-width="2" stroke-dasharray="5 4"/>`,
  eng1DTxt(120, 64, 'Text A', 12, c11d.ink, 'end'),
  eng1DTxt(330, 64, 'a dialogue you could retell already', 11.5, c11d.mid),
  eng1DTxt(578, 64, 'stale', 12.5, c11d.mid, 'middle', '700'),
  eng1DBox(150, 100, 360, 46, c11d.panel, c11d.green),
  eng1DTxt(120, 128, 'Text B', 12, c11d.ink, 'end'),
  eng1DTxt(330, 128, 'a graded reader one rung up', 11.5, c11d.ink, 'middle', '700'),
  eng1DTxt(578, 128, 'acquire', 12.5, c11d.green, 'middle', '700'),
  `<rect x="150" y="164" width="360" height="46" rx="8" fill="none" stroke="${c11d.red}" stroke-width="2" stroke-dasharray="7 5"/>`,
  eng1DTxt(120, 192, 'Text C', 12, c11d.ink, 'end'),
  eng1DTxt(330, 192, 'an unedited native editorial', 11.5, c11d.red),
  eng1DTxt(578, 192, 'noise', 12.5, c11d.red, 'middle', '700'),
])

/* ---- exercises + chapter closing ---- */
const bEx: Block[] = [
  {
    kind: 'exercises',
    title: 'Practice \u2014 assembling the method',
    sets: [
      {
        level: 'L1',
        questions: [
          {
            q: 'Classify each move of a study evening as ACQUISITION or LEARNING, and say in one line why: (a) watching a sitcom episode you mostly follow; (b) memorising twenty irregular past-tense forms with a flashcard deck; (c) reading chapter three of a graded reader for pleasure; (d) working Murphy\u2019s unit on the present perfect and its exercises; (e) chatting with a language partner about your weekend; (f) checking Swan for since versus for, then writing five sentences to try the rule.',
            solution: [
              'Split \u2014 the test from section 2: was language absorbed unconsciously from understood messages (acquisition), or studied consciously as rules (learning)?',
              'Take \u2014 (a) acquisition: understood messages from a show at your band. (b) learning: conscious memorisation of forms. (c) acquisition: a graded reader is an i+1 machine running on understood pages. (d) learning: rule-first study with exercises \u2014 the editing engine at work. (e) acquisition: meaningful communication, exactly Krashen\u2019s channel. (f) learning: a conscious rule lookup, then deliberate practice of it.',
              'Check \u2014 four acquisitions and two learnings is a healthy evening; the figure sorts the same six moves by engine.',
            ],
            figures: [
              {
                caption: 'The six moves sorted: understanding-driven moves land in the acquisition column, rule-study moves in the learning column.',
                svg: svgSort,
              },
            ],
            answer: 'a, c, e acquisition; b, d, f learning',
          },
        ],
      },
      {
        level: 'L2',
        questions: [
          {
            q: 'A learner finishes a new vocabulary list on Sunday evening and never looks at it again. Using the savings table: how much of the original work remains on Monday evening, and a month later? What does that cost a crammer who re-tests only on exam day?',
            solution: [
              'Take \u2014 the table reads 34 percent saved after 1 day: by Monday evening two-thirds of the work has drained away.',
              'Take \u2014 after 31 days the table reads 21 percent: even the flat tail has taken its share, leaving about a fifth.',
              'Hence \u2014 the crammer who re-tests on exam day walks in holding a fifth of the list and pays nearly the whole original price again, because relearning on a 21-percent residue costs almost as much as first learning did.',
              'Check \u2014 the cheap fixes land early: a one-day review (34 percent still standing) and a six-day review (25 percent) spend minutes where the curve is steepest.',
            ],
            answer: '34% after 1 day; 21% after 31 days \u2014 the crammer repurchases at near-full price',
          },
        ],
      },
      {
        level: 'L3',
        questions: [
          {
            q: 'You commit to 45 minutes a day for a year. Compute the yearly hours with every step shown, and set the total against Cambridge\u2019s guideline of about 200 guided hours per rung. Where do 30 and 60 minutes a day land for comparison?',
            solution: [
              'Split \u2014 convert minutes to hours: hours = minutes per day \u00d7 365 / 60.',
              'Take \u2014 45 \u00d7 365 = 16,425 minutes; 16,425 / 60 = 273.75 hours a year.',
              'Take \u2014 against the rung: 273.75 \u2212 200 = 73.75 hours of margin \u2014 one full rung plus a third of another.',
              'Check \u2014 30 \u00d7 365 = 10,950 minutes / 60 = 182.5 h, just under the rung; 60 \u00d7 365 = 21,900 / 60 = 365 h, well over one and a half rungs. The bars below put all three against the dashed guideline.',
              'Hence \u2014 the 45-minute day clears the guideline with room for bad weeks, which is why the course recommends it.',
            ],
            figures: [
              {
                caption: 'The three daily budgets in hours per year, with the roughly 200-hour rung drawn as the dashed line.',
                svg: svgHoursBars,
              },
            ],
            answer: '273.75 h a year \u2014 one rung plus a margin of 73.75 h',
          },
        ],
      },
      {
        level: 'L4',
        questions: [
          {
            q: 'A fresh card enters an SM-2 deck with the ease factor at its default 2.5. Compute every interval from the first review to the fifth, showing each rounding step, and name the five review days.',
            solution: [
              'Split \u2014 the first two intervals are pinned; from the third on, each interval = round(previous \u00d7 2.5).',
              'Take \u2014 I1 = 1 day and I2 = 6 days, the algorithm\u2019s fixed opening pair.',
              'Now \u2014 I3 = round(6 \u00d7 2.5) = round(15) = 15 days.',
              'Now \u2014 I4 = round(15 \u00d7 2.5) = round(37.5) = 38 days; the .5 tie rounds up to the next whole day.',
              'Now \u2014 I5 = round(38 \u00d7 2.5) = round(95) = 95 days, already three months of calendar from the first review.',
              'Check \u2014 five reviews, ten-ish minutes of total work, and the walk below shows every step landing on a whole day.',
            ],
            figures: [
              {
                caption: 'The computation walk: the pinned 1 and 6 day openings, then each multiply-and-round step to the 95-day fifth interval.',
                svg: svgSm2Walk,
              },
            ],
            answer: '1, 6, 15, 38, 95 days',
          },
        ],
      },
      {
        level: 'L5',
        questions: [
          {
            q: 'Three texts sit on a learner\u2019s desk at the B1 rung: Text A is a dialogue the learner could retell almost word for word; Text B is a graded reader written one rung up; Text C is an unedited native newspaper editorial. Which text feeds acquisition, and what are the other two doing instead?',
            solution: [
              'Match \u2014 Text A sits at i-1: everything in it is already owned, so understanding it adds nothing new; it is stale, pleasant and flat.',
              'Take \u2014 Text C sits near i+3: the learner extracts almost no message from it, so almost no language arrives; effort spent there is noise processed.',
              'Hence \u2014 Text B sits at i+1: understandable with one new notch riding on it, which is precisely the condition Krashen\u2019s input hypothesis names as the trigger of acquisition.',
              'Check \u2014 the chooser below stacks the three verdicts; the honest one-minute test from section 2 (what did I NOT already know?) separates the bands in real time.',
            ],
            figures: [
              {
                caption: 'The i+1 chooser: the stale, the acquiring and the noisy text, judged by what each one still has left to teach.',
                svg: svgChooser,
              },
            ],
            answer: 'Text B \u2014 the graded reader one rung up; A is stale, C is noise',
          },
        ],
      },
      {
        level: 'L6',
        questions: [
          {
            q: 'Essay \u2014 \u201cInput first, drills second, exams last.\u201d Defend the ranking with Krashen\u2019s two engines, the savings table, and the hours arithmetic; then concede one honest limitation of the argument.',
            solution: [
              'Split \u2014 the ranking is an order of engines, not a dismissal of any: acquisition builds, learning edits, exams measure \u2014 and only the first builds fluency, because only acquisition runs on understood input at i+1.',
              'Take \u2014 the savings table prices the plan: whatever is learned must be rescheduled against the curve (34 percent after a day, 21 percent after a month), which is why reviews ride along with the input instead of waiting for exam season.',
              'Take \u2014 the hours arithmetic makes the plan affordable rather than heroic: 45 minutes a day compounds to 273.75 hours a year, clearing the roughly 200-hour guideline for one rung with margin to spare.',
              'Hence \u2014 input first feeds the acquisition engine, drills second let the learning engine edit what the input laid down (a Murphy unit, a Lewis session, a Swan lookup), and exams last cash in the accumulated work on the day it is due.',
              'Concede \u2014 the argument\u2019s honest limit: the curve\u2019s numbers come chiefly from one subject and one kind of material, and the guideline hours are guided, not solo; the ranking survives as the best-supported default, not as a law of nature.',
            ],
            answer: 'input first, drills second, exams last \u2014 because acquisition builds, learning edits, and exams only measure',
          },
        ],
      },
    ],
  },
  { kind: 'para', text: 'The chapter closes by taking its whole inventory. Lesson 1.1, The CEFR\u2019s Six Rungs, drew the ladder \u2014 six rungs from A1 to C2 under three broad bands, priced with a guideline clock of roughly 200 guided hours per rung. Lesson 1.2, Where the Reader Starts, turned the ladder inward and found the honest rung you stand on. Lesson 1.3, The Sentence\u2019s First Anatomy, opened the subject-verb-object core and the covenant of the capital letter and the full stop. Lesson 1.4 \u2014 this one \u2014 put the engine underneath: comprehensible input at i+1 feeding acquisition, conscious learning editing behind it, the forgetting curve read honestly from its observed points, SM-2 scheduling the reviews at 1, 6, 15, 38 and 95 days, four skills turning on the wheel with input before output, a 45-minute day compounding past a rung a year, and three poles \u2014 Murphy, Lewis, Swan \u2014 holding the desk. The map, the mirror, the sentence and the method are all in hand. Chapter 2, The Grammar Core I, now steps onto the ladder proper: the parts of speech, taught the way this chapter taught everything \u2014 met first in language you understand, then named, then kept against the curve.' },
]

/* ==== assembly ==== */
export const lessonEng104: Lesson = {
  id: 'eng-learning-method-register',
  number: '1.4',
  title: 'The Learning Method\u2019s Register',
  concepts: [
    'comprehensible input',
    'acquisition versus learning',
    'i+1',
    'forgetting curve',
    'spaced repetition',
    'four skills',
    'graded readers',
    'the three poles',
  ],
  objectives: [
    'State Krashen\u2019s acquisition-learning distinction and the input hypothesis (i+1) with attribution',
    'Read the Ebbinghaus savings table and the 2015 replication honestly \u2014 observed points, no fitted model',
    'Build a spaced-repetition schedule (SM-2) and compute its intervals 1, 6, 15, 38, 95 at ease factor 2.5',
    'Plan daily hours against the roughly 200-hour rung (30 min = 182.5 h; 45 min = 273.75 h; 60 min = 365 h a year)',
    'Choose tools (graded readers, SRS, shadowing, dictionaries) for each of the four skills',
    'Name the three book-poles this course uses \u2014 the grammar pole, the vocabulary pole, the usage pole',
  ],
  sources: ['krashen-principles-practice', 'ebbinghaus-murre-dros-2015', 'sm2-wozniak', 'cambridge-glh', 'murphy-egu-5e', 'norman-lewis-wpme'],
  blocks: [...bOpen, ...bAcq, ...bCurve, ...bSrs, ...bDaily, ...bTerms, ...bQuiz, ...bEx],
}

export const chapter1: Chapter = {
  number: 1,
  slug: 'the-ladder-and-the-basics',
  title: 'The Ladder and the Basics',
  summary:
    'The engine room\u2019s first shift: the parts of speech\u2019s census (the noun and its kinds, the pronoun\u2019s cases, the adjective-adverb axis, the preposition\u2019s map, the conjunction\u2019s joins); the verb\u2019s full tense engine (the simple and continuous of the past, present and future, the perfect\u2019s logic as the two-time trick, the twelve-cell grid built and drilled); the voice\u2019s turn (the active and passive\u2019s swap craft); and the subject-verb agreement\u2019s traps (the either-or, the collective noun, the Indian English\u2019s own slips named with affection).',
  status: 'complete',
  lessons: [lessonEng101, lessonEng102, lessonEng103, lessonEng104],
  plannedLessons: [],
}
