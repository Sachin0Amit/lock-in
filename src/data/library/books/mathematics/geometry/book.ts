import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'
import { chapter9 } from './ch-09'
import { chapter10 } from './ch-10'
import { chapter11 } from './ch-11'
import { chapter12 } from './ch-12'

/**
 * Geometry — the fifth book of the Mathematics shelf.
 *
 * STATUS: COMPLETE (run 147, 2026-12-06 — the book closes 12/12:
 * ch.12 'The Synthesis and the Doorstep' shipped all three seats
 * banked by the RUN 146 swarm — 12.1 'Competition Geometry: the
 * Craft' (geo121, v-geo121 80/0, 17,075 words, quiz 31024), 12.2
 * 'The Book in One Page: the Theorem Map' (geo122, v-geo122 80/0,
 * 10,885 words, quiz 24130, the 48/504,127/523/259/240/720/126
 * census recomputed live), 12.3 'The Doorstep: Figures Acquire
 * Addresses' (geo123, v-geo123 74/0, 18,580 words, quiz 04321,
 * the Descartes address machine) — the reference ground banked in
 * docs/research/GEO_CH12_MASTER_PLAN.md + SOURCE_LOG (EGMO /
 * Euclid Book I / La Géométrie 1637 + Fermat); 51 lessons,
 * 550,667 words, the whole-book key census disjoint. The next
 * maths book rides the pointer: coordinate-geometry ch.1 'The
 * Coordinate System and the Locus Idea').
 */
const chapters: Chapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
  chapter11,
  chapter12,
]

export const geometry: Book = {
  id: 'geometry',
  title: 'Geometry',
  subtitle: 'Shapes with reasons — the proof-driven classical course',
  discipline: 'mathematics',
  level: 'Class 6\u201310 geometry \u2192 the olympiad doorstep',
  description:
    'The book where mathematics becomes proof. Foundation Mathematics banked the shapes and their measures; this book rebuilds geometry the way Euclid did — undefined words, postulates, and theorems earned one argument at a time. Congruence and the triangle criteria, similarity and a Pythagoras that is finally proved, the parallelogram family, the circle theorems olympiad problems run on, the ruler-and-compass discipline the rationalized syllabus dropped, Heron\u2019s formula and the solids — every formula either proved or honestly flagged. The book closes on the ideas that broke and rebuilt the subject: equivalents of the parallel postulate, Hilbert\u2019s rigour repair, and the non-Euclidean geometries born from denying Euclid\u2019s fifth. Cross-references Foundation Mathematics throughout; hands off to Coordinate Geometry, Trigonometry and the olympiad ladder.',
  status: 'complete',
  accent: ['#d97706', '#b45309'],
  chapters,
}
