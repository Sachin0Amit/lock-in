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

/**
 * Geometry — the fifth book of the Mathematics shelf.
 *
 * STATUS: IN-PROGRESS (run 145, 2026-12-04 — chapters 1-11 CLOSED
 * COMPLETE: ch.11 'Proof, the Postulates and the Non-Euclidean
 * Door' shipped all three seats across the run-143/144/145 arc —
 * 11.1 'Equivalent Forms of the Parallel Postulate' (geo111,
 * validated v-geo111 117/0, 14,538 words, quiz 40213), 11.2
 * "Hilbert's Axioms: the Full Rulebook" (geo112, v-geo112 120/0,
 * quiz 12043, the Townsend-1902 census byte-pinned against the
 * book's own CONTENTS), 11.3 'The Non-Euclidean Door: when
 * Parallel Lines Misbehave' (geo113, v-geo113 114/0, 13,782
 * words, quiz 34102) — the RUN 143 strays validated at RUN 144,
 * the reference ground re-verified per the v9.2 law at RUN 145
 * (docs/research/GEO_CH11_MASTER_PLAN.md + SOURCE_LOG);
 * ch.12 'The Synthesis and the Doorstep' rides the next fire).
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
  {
    number: 12,
    slug: 'the-synthesis-and-the-doorstep',
    title: 'The Synthesis and the Doorstep',
    summary:
      'The closing synthesis in the house manner: competition geometry craft (the auxiliary line, the construction you add, the diagram census — olympiad-style worked problems at graded levels), the book in one page (the theorem map from postulates to volumes), and the doorstep itself: figures acquire addresses — Descartes\u2019s idea — handing off to Coordinate Geometry, with Trigonometry named as the triangle\u2019s measuring instrument.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Competition Geometry: the Craft',
      'The Book in One Page: the Theorem Map',
      'The Doorstep: Figures Acquire Addresses',
    ],
  },
]

export const geometry: Book = {
  id: 'geometry',
  title: 'Geometry',
  subtitle: 'Shapes with reasons — the proof-driven classical course',
  discipline: 'mathematics',
  level: 'Class 6\u201310 geometry \u2192 the olympiad doorstep',
  description:
    'The book where mathematics becomes proof. Foundation Mathematics banked the shapes and their measures; this book rebuilds geometry the way Euclid did — undefined words, postulates, and theorems earned one argument at a time. Congruence and the triangle criteria, similarity and a Pythagoras that is finally proved, the parallelogram family, the circle theorems olympiad problems run on, the ruler-and-compass discipline the rationalized syllabus dropped, Heron\u2019s formula and the solids — every formula either proved or honestly flagged. The book closes on the ideas that broke and rebuilt the subject: equivalents of the parallel postulate, Hilbert\u2019s rigour repair, and the non-Euclidean geometries born from denying Euclid\u2019s fifth. Cross-references Foundation Mathematics throughout; hands off to Coordinate Geometry, Trigonometry and the olympiad ladder.',
  status: 'in-progress',
  accent: ['#d97706', '#b45309'],
  chapters,
}
