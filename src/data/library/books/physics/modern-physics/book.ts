import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D } from './ch-02'
import { lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D } from './ch-03'
import { lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F } from './ch-04'
import { lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D } from './ch-05'
import { lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E } from './ch-06'
import { lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G } from './ch-07'

/**
 * Modern Physics — the ninth book of the Physics shelf.
 *
 * STATUS: IN-PROGRESS (exam-gap lane RUN 67, 2027-01-02) — ch.1 'The Quantum
 * Crisis' COMPLETE (4/4, RUN 8), ch.2 'Photons and the Photoelectric Effect'
 * COMPLETE (4/4, RUN 27), ch.3 'Atomic Models and Hydrogen's Spectra'
 * COMPLETE (4/4, RUN 39), ch.4 'X-Rays and the Compton Craft' COMPLETE
 * (6/6, RUN 52), ch.5 'Matter Waves and Uncertainty' COMPLETE (4/4,
 * RUN 65), ch.6 'The Nucleus at First Pass' COMPLETE (5/5, RUN 66) and
 * ch.7 'Semiconductor Devices' COMPLETE (7/7, RUN 67 — the slot-9 physics
 * visit continued under the v9.11 whole-book cadence: the doping ledgers,
 * the junction barrier and width registers, the diode equation priced,
 * the rectifier craft, the logic-gate census with the digital-logic
 * cross-reference, the three configurations and the current-gain ledgers,
 * and the special-diode family, 51,000+ chapter words on the pinned
 * register). Chapter 8 planned. Lesson ids use the `mod-` prefix
 * (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): Modern Physics owns the modern survey register (JEE/NEET Dual Nature, Atoms and Nuclei, Electronic Devices units). The quantum-mechanics book owns the formalism; atomic-physics owns the spectra craft deep; nuclear-physics owns the nucleus deep; solid-state-physics owns the band theory — each cross-referenced as the next rung the survey names.
 *
 * RESEARCH PHASE (2026-11-16):
 * - The JEE Main 2026 and NEET 2026 syllabi (read this pass — the Dual Nature, Atoms and Nuclei, and Electronic Devices units) as the school-competitive spine.
 * - Beiser, Concepts of Modern Physics (the canonical survey arc named) and Krane's Modern Physics as the university first-pass poles.
 * - The CSIR NET syllabus (read this pass) pricing where the deep registers begin and this survey honestly stops.
 */
const chapters: Chapter[] = [
  chapter1,
  {
    number: 2,
    slug: 'photons-and-photoelectric',
    title: 'Photons and the Photoelectric Effect',
    summary:
      'Einstein\u2019s photon hypothesis and the photoelectric equation; the stopping-potential and threshold-frequency registers; work function as the metal\u2019s fingerprint; the Compton shift named; and the dual-nature evidence the exam register demands.',
    status: 'complete',
    lessons: [lessonMod2A, lessonMod2B, lessonMod2C, lessonMod2D],
  },
  {
    number: 3,
    slug: 'atomic-models-and-spectra',
    title: 'Atomic Models and Hydrogen\u2019s Spectra',
    summary:
      'The Rutherford failure and Bohr\u2019s quantised rescue; the energy-level arithmetic with the series \u2014 Lyman to Brackett; the correspondence principle named gently; the Franck-Hertz register; and the spectra\u2019s honesty about the model\u2019s limits.',
    status: 'complete',
    lessons: [lessonMod3A, lessonMod3B, lessonMod3C, lessonMod3D],
  },
  {
    number: 4,
    slug: 'x-rays-and-compton',
    title: 'X-Rays and the Compton Craft',
    summary:
      'X-ray production by electron deceleration; the continuous spectrum\u2019s Duane-Hunt limit derived from the photon energy ledger; characteristic lines named from the shell register; and the Compton effect\u2019s kinematics worked as the photon\u2019s particle-side proof.',
    status: 'complete',
    lessons: [lessonMod4A, lessonMod4B, lessonMod4C, lessonMod4D, lessonMod4E, lessonMod4F],
  },
  {
    number: 5,
    slug: 'matter-waves-and-uncertainty',
    title: 'Matter Waves and Uncertainty',
    summary:
      'de Broglie\u2019s hypothesis and the wavelength arithmetic; Davisson-Germer as the electron-diffraction vindication; the Heisenberg pair of uncertainty relations read honestly \u2014 not as measurement noise but as nature\u2019s grammar; and the thought-experiments priced.',
    status: 'complete',
    lessons: [lessonMod5A, lessonMod5B, lessonMod5C, lessonMod5D],
  },
  {
    number: 6,
    slug: 'nucleus-first-pass',
    title: 'The Nucleus at First Pass',
    summary:
      'The nuclear size, density and binding-energy arithmetic; the mass defect ledger; radioactivity\u2019s law with the half-life craft and the dating register; and fission and fusion previewed with their energy honesty \u2014 the nuclear book\u2019s doorway.',
    status: 'complete',
    lessons: [lessonMod6A, lessonMod6B, lessonMod6C, lessonMod6D, lessonMod6E],
  },
  {
    number: 7,
    slug: 'semiconductor-devices',
    title: 'Semiconductor Devices',
    summary:
      'Intrinsic and extrinsic semiconductors by doping; the p-n junction\u2019s barrier and bias arithmetic; the diode as rectifier; the transistor\u2019s action and characteristic curves at school depth; and the logic-gate register previewed for the CS shelf\u2019s digital-logic book.',
    status: 'complete',
    lessons: [lessonMod7A, lessonMod7B, lessonMod7C, lessonMod7D, lessonMod7E, lessonMod7F, lessonMod7G],
  },
  {
    number: 8,
    slug: 'the-modern-synthesis',
    title: 'The Modern Synthesis',
    summary:
      'The survey\u2019s consolidation chapter: the wave-particle duality ledger read as the double experiment register — photoelectric beside interference; the complementarity reading; and the map of the deep books — quantum mechanics, atomic, nuclear, solid-state — with their registers named as doors ahead.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Duality Ledger',
      'Complementarity Read',
      'The Deep Map',
      'The Doors Named',
    ],
  },
]

export const modernPhysics: Book = {
  id: 'modern-physics',
  title: 'Modern Physics',
  subtitle: 'The quantum doorway: blackbody to the nucleus, matter waves to the semiconductor — the survey before the deep books',
  discipline: 'physics',
  level: 'Class 12 + competitive → university first pass',
  description: 'The survey book of the modern register: the classical crisis from blackbody radiation, the photon and photoelectric craft, atomic models and hydrogen\u2019s spectra, X-rays, matter waves and the uncertainty discipline, the nucleus at first pass, and the semiconductor device register. Cross-references quantum-mechanics (the duality register), atomic-physics and nuclear-physics — this book hands off to each honestly.',
  status: 'in-progress',
  accent: ['#fb7185', '#881337'],
  chapters,
}
