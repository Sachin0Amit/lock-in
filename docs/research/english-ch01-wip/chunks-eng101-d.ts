import type { Block } from '../../../src/data/library/types'

const c11 = { ink: '#166534', mid: '#65a30d', teal: '#0d9488', tealInk: '#0f766e', amber: '#d97706', orange: '#ea580c', red: '#dc2626', green: '#16a34a', panel: '#fef3c7', panel2: '#ffedd5', sep: '#fcd34d', faint: '#5eead4', white: '#ffffff', paper: '#fffdf5' }
const f11 = "'Segoe UI', 'Helvetica Neue', Arial, sans-serif"
const T = (x: number, y: number, s: string, size = 13, color = c11.ink, anchor = 'middle', weight = '600'): string =>
  `<text x="${x}" y="${y}" font-family="${f11}" font-size="${size}" fill="${color}" text-anchor="${anchor}" font-weight="${weight}">${s}</text>`
const Box = (x: number, y: number, w: number, h: number, fill: string, stroke: string, r = 8): string =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`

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

export const blocks10A4: Block[] = [
  { kind: 'heading', text: 'The exams parked on the rungs' },
  { kind: 'para', text: 'The exam bodies publish ladders of their own, and each claims to clip neatly onto the same six CEFR rungs. The Cambridge ladder runs A2 Key, B1 Preliminary, B2 First, C1 Advanced and C2 Proficiency, with the Young Learners tests Starters and Movers parked below the bottom rung as a pre-A1 warm-up for children. Every Cambridge certificate also carries a scale score, and the C1 Advanced pass band sits at scale score 180-199, which is precisely how a certificate names its rung. Figure 3 parks the ladders side by side on the rungs, and the first thing to notice is that they do not all climb to the same height.' },
  { kind: 'figure', caption: 'Figure 3 \u2014 where the exams park on the six rungs: the Cambridge qualifications, the IELTS overall-band ranges, and the TOEFL iBT half-band steps.', svg: svgMap },
  { kind: 'para', text: 'IELTS prints a 0-9 band scale in half bands, and every whole band carries a skill label: 9 Expert, 8 Very good, 7 Good, 6 Competent, 5 Modest, 4 Limited, 3 Extremely limited, 2 Intermittent, 1 Non-user and 0 Did not attempt. The number admissions actually ask for, however, is the overall band, and that is the one IELTS maps to the CEFR: 4.0-5.0 covers B1, 5.5-6.5 covers B2, 7.0-8.0 covers C1 and 8.5-9.0 covers C2. Nothing below B1 is officially mapped, which is why the A1 and A2 rows of the chart carry no IELTS range at all. The skill labels travel on the four per-skill scores; the offer letter almost always quotes the overall instead.' },
  { kind: 'para', text: 'The TOEFL iBT moved in January 2026 to a 1-6 scale in half-band steps aligned directly to the CEFR: 1-1.5 sits at A1, 2-2.5 at A2, 3-3.5 at B1, 4-4.5 at B2, 5-5.5 at C1 and 6 at C2. Where IELTS leaves the bottom rungs unmapped, the new TOEFL scale reaches every rung of the chart, A1 included. For two years the legacy 0-120 total \u2014 the sum of the four 0-30 section scores \u2014 keeps riding along on score reports, so admissions offices can read old and new results side by side. One exam, two scales, and a two-year overlap to stitch them together.' },
  { kind: 'callout', tone: 'exam', title: 'C1 is the workhorse rung', text: 'ielts.org calls C1 the most widely accepted level for university admission in English-speaking countries, and hangs that claim on an overall band of 7.0-8.0. Read most admission pages closely and the demand is for the OVERALL band, not the skill bands: a candidate strong in reading but lighter in writing can still miss an offer set at overall 7.0. That is why C1 is the workhorse rung of the chart \u2014 it is where the exam industry makes its sales and where university gates are set. Learn the ladder, but watch the overall band.' },
]
