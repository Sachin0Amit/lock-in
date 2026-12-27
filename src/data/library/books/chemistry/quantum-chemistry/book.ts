import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'

/**
 * Quantum Chemistry — the eighth book of the Chemistry shelf.
 *
 * STATUS: ch.1 'The Chemical Origins of Quantum' COMPLETE (5/5,
 * RUN 9), ch.2 'Postulates and Operators' COMPLETE (4/4, RUN 28),
 * ch.3 'The Schrodinger Craft and the Model Systems' COMPLETE (6/6,
 * RUN 40) and ch.4 'The Hydrogen Atom\u2019s Orbitals' COMPLETE (6/6,
 * RUN 54 — the RUN 53 staged 4-of-6 debt paid in full: seats B
 * 'The Orbital Census' 6,901 words and C 'The Node Arithmetic'
 * 8,091 words landed green, engines 1324/0 and 79/0, prereqs
 * restored). Chapters 5-8 planned. Lesson ids use the `qchem-`
 * prefix (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): Quantum Chemistry owns the chemist’s quantum register (the GATE CY Physical Chemistry section’s structure-and-quantum half, read this pass — postulates, operators, the Schrodinger equations). The physics shelf’s quantum-mechanics book owns the formalism deep side; the computational book owns the applied machinery — cross-referenced honestly both ways.
 *
 * RESEARCH PHASE (2026-11-16):
 * - Levine's Quantum Chemistry (the canonical arc, named) and Atkins' Molecular Quantum Mechanics as the two poles priced.
 * - The GATE CY 2026 syllabus PDF (read this pass — the quantum register within Section 1: postulates, operators, time-dependent-and-independent equations, group theory) as the university spine.
 * - The CSIR NET Chemical Sciences syllabus PDF (read this pass — the quantum-and-computational registers) as the research expectation.
 */
const chapters: Chapter[] = [
  chapter1,
  {
    number: 2,
    slug: 'postulates-and-operators',
    title: 'Postulates and Operators',
    summary:
      'The quantum grammar stated for the chemist: the operator craft with the eigenvalue ledger; the postulates read honestly; the uncertainty register applied to the measurement craft; and the commutator arithmetic told through the position-momentum pair.',
    status: 'complete',
    lessons: chapter2.lessons,
  },
  {
    number: 3,
    slug: 'schrodinger-and-models',
    title: 'The Schrodinger Craft and the Model Systems',
    summary:
      'The time-independent equation solved for the model census: the particle-in-a-box with the conjugation application — the dye spectra\u2019s honesty; the harmonic oscillator\u2019s level arithmetic; the rigid rotor\u2019s rotational register; and the tunnelling craft with the alpha-honesty told.',
    status: 'complete',
    lessons: chapter3.lessons,
  },
  {
    number: 4,
    slug: 'hydrogen-orbitals',
    title: 'The Hydrogen Atom’s Orbitals',
    summary:
      'The spherical separation solved for the atom and read whole: the orbital census (the three quantum numbers, the n\u00b2 and 2n\u00b2 state counts, the reduced ladder, the photon lines, the Z\u00b2 hydrogen-like scaling, the selection rule priced); the node arithmetic (the ten-row census, the 3s roots, the \u27e8r\u27e9 ladder, the virial split, the spherical-cap witnesses); the spin register; the radial functions; and the angular plots.',
    status: 'complete',
    lessons: chapter4.lessons,
  },
  {
    number: 5,
    slug: 'many-electron-register',
    title: 'The Many-Electron Register',
    summary:
      'The approximation honesty: the orbital-and-spin quantum-number census with the aufbau-and-exclusion rules; the term-symbol craft read gently — the Russell-Saunders coupling; the Hund\u2019s rules applied to the ground states; and the selection-rule preview for the spectroscopy chapter.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Approximation Honesty',
      'The Term Craft',
      'Hund Applied',
      'The Selection Preview',
      'Hund\'s Rule of Maximum Multiplicity',
      'Build-up of the elements, Hund\'s rule',
    ],
  },
  {
    number: 6,
    slug: 'molecular-orbital-theory',
    title: 'The Molecular-Orbital Machinery',
    summary:
      'The LCAO craft for the diatomic census — the bonding-antibonding pair with the bond-order arithmetic; the homonuclear-and-heteronuclear registers; the polyatomic extension — the delocalised register for the conjugated honesty; and the MO-vs-VB honesty told.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The LCAO Craft',
      'The Diatomic Census',
      'The Delocalised Register',
      'MO against VB',
      'Conditions for the Combination of Atomic Orbitals',
      'Orbital descriptions of [3,3]-sigmatropic',
      'Gerade and Ungerade s, p and d Orbitals',
    ],
  },
  {
    number: 7,
    slug: 'group-theory-taster',
    title: 'The Group-Theory Taster',
    summary:
      'The symmetry register read gently: the point-group census with the character-table craft; the symmetry-adapted idea named; the application registers — the IR-and-Raman activity told by selection rules; and the GATE register\u2019s demand priced honestly.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Point-Group Census',
      'The Character Craft',
      'The Activity Registers',
      'The GATE Demand',
      'Plane of Symmetry or Mirror Plane or \u03c3-plane',
      'Centre of Symmetry (or Centre of Inversion)',
      'Alternating Axis of Symmetry',
    ],
  },
  {
    number: 8,
    slug: 'spectroscopy-and-dft-doorway',
    title: 'The Spectroscopy-and-DFT Doorway',
    summary:
      'The chemical spectroscopy register consolidated — the rotational-vibrational-and-electronic families with the Frank-Condon idea named; the photoelectron register told briefly; the DFT doorway named honestly — the functional idea without the full mathematics; and the research map marked.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Spectral Families',
      'The Frank-Condon Idea',
      'The DFT Doorway',
      'The Research Map',
    ],
  },
]

export const quantumChemistry: Book = {
  id: 'quantum-chemistry',
  title: 'Quantum Chemistry',
  subtitle: 'The quantum register for the chemist: orbitals, bonds and spectra from the Schrodinger craft to the DFT doorway',
  discipline: 'chemistry',
  level: 'University + GATE CY / CSIR NET register',
  description: 'The quantum register priced for chemistry: the postulates-and-operators craft, the model systems solved — the box applied to conjugation and the rotor to rotation, the hydrogen atom\u2019s orbital census, the many-electron approximation register, the molecular-orbital machinery with the LCAO craft, and the spectroscopy-and-DFT doorway.',
  status: 'in-progress',
  accent: ['#818cf8', '#1e1b4b'],
  chapters,
}
