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

/**
 * Geometry — the fifth book of the Mathematics shelf.
 *
 * STATUS: IN-PROGRESS (run 142, 2026-12-02 — chapters 1-10 CLOSED
 * COMPLETE: ch.10 'Surface Areas and Volumes' shipped all five
 * lessons across the run-141/142 arc — 10.1 'Cross-Sections and
 * Solids of Revolution' (geo101, banked v-geo101 99/99), 10.2
 * 'Prisms and Cylinders' (geo102, authored whole at RUN 142 by the
 * staged B-body + B-tail agents, v-geo102 94/94, 10,224 words),
 * 10.3 'Pyramids, Cones and Frustums' (geo103, the staged partial
 * completed by the C-tail agent, v-geo103 122/122, 12,386 words),
 * 10.4 'Spheres, Hemispheres and Combinations of Solids' (geo104,
 * banked v-geo104 104/104), 10.5 'Relation in Half Angle of Cone
 * and Solid Angle at Vertex' (geo105, the RUN 141 body completed
 * by the E-tail agent, v-geo105 108/108, 10,153 words) — every
 * seat engine-green on the run-141 master pin set
 * (scripts/pin_check_geo140.py 83/83);
 * ch.11 'Proof, the Postulates and the Non-Euclidean Door' rides
 * the next fire).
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
  {
    number: 11,
    slug: 'proof-and-the-postulates',
    title: 'Proof, the Postulates and the Non-Euclidean Door',
    summary:
      'The chapter the shelf owes its most curious readers: equivalents of the parallel postulate (Playfair\u2019s form, the angle-sum statement), Hilbert\u2019s repair of Euclid\u2019s gaps, the discovery that the fifth postulate cannot be proved — and that denying it builds honest geometries (spherical/elliptic and hyperbolic, with Gauss, Lobachevsky and B\u00f3lyai named). History verified, not folklore; the door to differential geometry named.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Equivalent Forms of the Parallel Postulate',
      'Hilbert\u2019s Axioms: the Full Rulebook',
      'The Non-Euclidean Door: when Parallel Lines Misbehave',
    ],
  },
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
