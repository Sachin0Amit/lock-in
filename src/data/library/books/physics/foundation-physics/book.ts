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

/**
 * Foundation Physics — the first book of the Physics shelf.
 *
 * STATUS: IN-PROGRESS (PHYSICS RUN 12, 2026-12-09 — ch.1 'What Physics
 * Measures' CLOSED COMPLETE 6 of 6 by RUN 3 (~35,300 chapter words);
 * ch.2 'Dimensions and Errors' CLOSED COMPLETE 6 of 6 by RUN 4
 * (37,291 chapter words); ch.3 'Motion in One Dimension' CLOSED
 * COMPLETE 6 of 6 by RUN 5 (39,097 chapter words); ch.4 'Force and
 * Newton's Laws' CLOSED COMPLETE 6 of 6 by RUN 6; ch.5 'Gravitation
 * at First Pass' CLOSED COMPLETE 6 of 6 by RUN 7 (44,308 chapter
 * words); ch.6 'Work, Energy and Power' CLOSED COMPLETE 6 of 6 by
 * RUN 8 (42,842 chapter words); ch.7 'Heat at First Pass' CLOSED
 * COMPLETE 6 of 6 by RUN 10 (50,853 chapter words); ch.8 'Waves and
 * Sound at First Pass' CLOSED COMPLETE 6 of 6 by RUN 11 (50,827
 * chapter words); ch.9 'Light at First Pass' CLOSED COMPLETE 6 of 6
 * by RUN 12 (60,393 chapter words, the book's largest — the first
 * chapter authored in the DLD slate palette from the start: 9.1
 * Reflection and Plane Mirrors, 9.2 Images in Spherical Mirrors,
 * 9.3 Refraction and the Refractive Index, 9.4 Lenses and the Lens
 * Formula, 9.5 Prisms, Dispersion and the Human Eye, 9.R The Light
 * Register — the 7 pointer-named planned titles folded into the
 * honest 6-lesson spine, the advanced Drive-TOC lines (cutting the
 * lens, silvered lens, polarization) folded out to the deep optics
 * book); the book stands 9 of 10 chapters complete — one chapter
 * remains, ch.10 'Electricity at First Pass').
 *
 * POSITIONING (no-duplication contract): Foundation Physics owns the school first-pass (the class 9-10 register: motion, force, gravitation, work, sound, light, heat, electricity at the descriptive level). The mechanics book owns the calculus-based deepening; heat-and-thermodynamics, optics and electricity-and-magnetism own the class 11-12 arcs; foundation-physics never re-derives them, it previews them honestly.
 *
 * RESEARCH PHASE (2026-11-16):
 * - The NCERT class 9-10 physics register (the syllabus pages read this pass alongside the NEET 2026 syllabus PDF at nta.ac.in — the school units: physics and measurement, motion, force and laws of motion, gravitation, work and energy, sound, light, electricity) as the first-pass spine.
 * - The JEE Main 2026 syllabus (jeemain.nta.nic.in + the s3waas syllabus PDF, read this pass — Physics and Measurement as Unit 1) as the competitive ladder this first pass feeds.
 * - Halliday, Resnick & Walker, Fundamentals of Physics (contents read this pass — Measurement as the opening chapter) as the canonical university arc priced for the door ahead.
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

  {
    number: 10,
    slug: 'electricity-first-pass',
    title: 'Electricity at First Pass',
    summary:
      'The circuit\u2019s first map: charge, current, potential difference and Ohm\u2019s law; resistance with its series-parallel arithmetic; heating effects and the household\u2019s power arithmetic; and the magnetic-effects taster that the deep book inherits.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Charge, Current and Voltage',
      'Resistance Arithmetic',
      'Heating and Power in Circuits',
      'The Magnetic Taster',
      'Induced Magnetism, Electromagnets and Induced Current',
      'Heating Curve',
      'Effect of Humidity',
      'Series Grouping',
      'Parallel Grouping',
      'Expression for Induced EMF in AC Dynamo',
      '\u201cPumping\u201d Charges',
      'Conductors, Insulators, and Induced Charges',
      'Resistance and Reactance',
      'Voltage Sources',
      'A Detailed Look at Op-Amp Behavior and Selected Circuits',
      'Generators',
      'Strength of Bar Magnet',
      'Bar Magnet',
      'Inductive Reactance',
      'Capacitive Reactance',
      'Electroscope',
      'Rheostat',
      'Charging of a Body',
    ],
  },
]

export const foundationPhysics: Book = {
  id: 'foundation-physics',
  title: 'Foundation Physics',
  subtitle: 'Physics from its first principles: measurement, motion, force, energy, heat, light and electricity at first pass',
  discipline: 'physics',
  level: 'Absolute beginner → Class 10 (first pass)',
  description: 'The school-ladder opening of the physics course: what physics is, how anything is measured, and the first-pass form of every major pillar of the subject, so that the deep books of the shelf can be climbed with confidence later. Cross-references the whole physics shelf: mechanics owns the motion register, electricity-and-magnetism the field register — this book hands off to each honestly.',
  status: 'in-progress',
  accent: ['#38bdf8', '#075985'],
  chapters,
}
