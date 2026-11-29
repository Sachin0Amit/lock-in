import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'

/**
 * Geometry — the fifth book of the Mathematics shelf.
 *
 * STATUS: IN-PROGRESS (run 137, 2026-11-30 — chapters 1-8 CLOSED
 * COMPLETE: ch.8 'Ruler-and-Compass Constructions' shipped all four
 * lessons by the run-137 whole-chapter swarm — 8.1 'The
 * Compass-and-Straightedge Discipline' (geo801 73/73), 8.2
 * 'Bisectors, Perpendiculars and Standard Triangles' (geo802 80/80,
 * banked whole by a deadline-dying seat), 8.3 'Tangents and Similar
 * Figures by Construction' (geo803 98/98 via the completion retry),
 * 8.4 'Inscribed, Circumscribed and the Regular Polygons' (geo804
 * 78/78) — every seat engine-green on the run-137 master pin set
 * (scripts/pin_check_geo137.py 73/73); ch.9 'Areas: Heron's Formula
 * and the Plane Region' rides the next fire).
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
  {
    number: 9,
    slug: 'areas-in-geometry',
    title: 'Areas: Heron\u2019s Formula and the Plane Region',
    summary:
      'Area as a proved quantity: rectangles and parallelograms from the axioms, triangles, and Heron\u2019s formula derived (the algebra of AL and the surd craft it banked doing the work). Then the circle\u2019s regions — sector, segment — with the area and circumference limits met honestly (the first limit in the shelf since Advanced Algebra\u2019s infinite tail, and a doorstep Calculus will formalise). Combinations of plane figures complete the aptitude-exam scope.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Areas of Rectangles, Parallelograms and Triangles',
      'Heron\u2019s Formula, Derived',
      'Sectors, Segments and Combinations of Figures',
    ],
  },
  {
    number: 10,
    slug: 'solids-and-volumes',
    title: 'Surface Areas and Volumes',
    summary:
      'The third dimension: prisms and cylinders, pyramids and cones, spheres and hemispheres — each formula either proved by dissection (Cavalieri\u2019s principle stated honestly) or flagged as a fact whose proof belongs to calculus. Frustums and combinations of solids complete the aptitude and board scope; the cone/sphere limit arguments open the door Integral Calculus will walk through.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Cross-Sections and Solids of Revolution',
      'Prisms and Cylinders',
      'Pyramids, Cones and Frustums',
      'Spheres, Hemispheres and Combinations of Solids',
      'Relation in Half Angle of Cone and Solid Angle at Vertex',
    ],
  },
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
