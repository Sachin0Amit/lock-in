import type { Lesson } from '../../../src/data/library/types'
import type { Block } from '../../../src/data/library/types'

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
  `<text x="${x}" y="${y}" font-family="${f11c}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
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
  eng1CTxt(70, 152, 'Hindi-style gloss', 12, c11c.tealInk, 'start', '700'),
  eng1CBox(160, 132, 72, 44, c11c.panel, c11c.amber),
  eng1CTxt(196, 159, 'Meera', 13, c11c.ink),
  eng1CBox(248, 132, 84, 44, c11c.white, c11c.teal),
  eng1CTxt(290, 159, 'upanyaas', 13, c11c.ink),
  eng1CBox(348, 132, 100, 44, c11c.panel2, c11c.orange),
  eng1CTxt(398, 159, 'padhtee hai', 13, c11c.ink),
  eng1CTxt(196, 192, 'S', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(290, 192, 'O', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(398, 192, 'V', 11, c11c.tealInk, 'middle', '700'),
  eng1CTxt(70, 242, 'Japanese-style gloss', 12, c11c.tealInk, 'start', '700'),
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
