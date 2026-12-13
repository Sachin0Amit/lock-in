import type { Book, Chapter } from '../../../types'

/**
 * Engineering Mechanics — the first book of the Engineering shelf (Mechanical branch, the shelf’s foundation).
 *
 * STATUS: IN-PROGRESS (ENG RUN 11, 2026-12-14 — chs 1-6 COMPLETE:
 * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and
 * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural
 * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'
 * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'
 * 4/4 (RUNS 8-9); ch.6 'Virtual Work' CLOSED COMPLETE 3 of 3 THIS
 * RUN — 6.1 'The Principle Stated and First Applied' (mech601,
 * 7,877 words, agent seat), 6.2 'Machines and Linked Bodies by
 * Virtual Work' (mech602, 7,305 words, agent seat), 6.3 'The
 * Potential-Energy Reading' (mech603, 6,152 words, orchestrator-
 * writes after the wave seat died empty twice); pin_check_mech6
 * 39/39 (extended pre-prose this run); verify-eng-mech-ch06 3-seat
 * + CLOSED-Z census green; 4 chapters remain planned).
 *
 * POSITIONING (no-duplication contract): Engineering Mechanics owns the pure mechanics of rigid bodies — equilibrium and plane motion. Strength of Materials grows the deformable body from its statics; Theory of Machines applies its dynamics to links and gears; Lagrange’s equation hands off to the mathematics shelf’s variational arc (Mathematical Methods for Engineering). Physics mechanics belongs to the future Physics shelf (cross-reference when planned).
 *
 * RESEARCH PHASE (2026-11-16):
 * - GATE 2026 ME Section 2 (ME_2026_Syllabus.pdf, downloaded + extracted this pass):
 *   'Engineering Mechanics: Free-body diagrams and equilibrium; friction and its
 *   applications including rolling friction, belt-pulley, brakes, clutches, screw jack,
 *   wedge, vehicles; trusses and frames; virtual work; kinematics and dynamics of rigid
 *   bodies in plane motion; impulse and momentum (linear and angular) and energy
 *   formulations; Lagrange's equation' — the whole line is this book's register.
 * - Hibbeler, Engineering Mechanics: Statics + Dynamics (the Pearson SI-edition TOC read
 *   this pass — force vectors, particle/rigid-body equilibrium, structural analysis,
 *   friction, centroids, virtual work, then the kinematics/kinetics arc).
 * - Beer & Johnston's Vector Mechanics for Engineers (both halves) web-checked as the
 *   second pole; the plane-mechanism dynamics wording follows the GATE register.
 */
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'

const chapters: Chapter[] = [
  chapter1,

  chapter2,

  chapter3,

  chapter4,

  chapter5,

  chapter6,

  {
    number: 7,
    slug: 'kinematics-of-motion',
    title: 'Kinematics of Particles and Rigid Bodies',
    summary:
      'Rectilinear and curvilinear motion in the plane, the n-t and r-theta components, relative motion, and then rigid-body plane motion decomposed into translation, rotation about a fixed axis and general plane motion — the absolute/relative-velocity construction. The mathematics shelf\u2019s calculus and vectors are presupposed and cross-referenced.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Curvilinear Motion and Its Components',
      'General Plane Motion: the Velocity Construction',
    ],
  },
  {
    number: 8,
    slug: 'kinetics-force-and-acceleration',
    title: 'Kinetics: Force and Acceleration',
    summary:
      'Newton\u2019s second law for particles and for rigid bodies in plane motion (translation, fixed-axis rotation, general plane motion with the kinetic diagram drawn beside the free-body diagram), angular momentum of a rigid body, and the gyroscopic effect named here and priced fully in Theory of Machines.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Kinetic Diagram Beside the Free-Body',
      'Angular Momentum and the Gyroscopic Glimpse',
    ],
  },
  {
    number: 9,
    slug: 'work-energy-and-impulse',
    title: 'Work, Energy and Impulse-Momentum',
    summary:
      'The energy formulation — work of a force and a couple, kinetic energy of bodies in plane motion, conservative forces and potential energy, conservation of energy and the work-energy relation — and the impulse-momentum formulation, linear and angular, impact of rigid bodies included. The formulation census the GATE register names: when each engine is the honest tool.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Work-Energy Engine',
      'Linear and Angular Impulse-Momentum',
    ],
  },
  {
    number: 10,
    slug: 'lagrange-and-the-doorstep',
    title: 'Lagrange\u2019s Equations and the Doorstep',
    summary:
      'Generalised coordinates, degrees of freedom and constraints; Lagrange\u2019s equations of motion for holonomic systems derived from the virtual-work principle and worked on particles, pendulums and simple linkages — the analytical-mechanics doorway the register requires. The synthesis maps the whole book and the doorsteps: Strength of Materials (deformable statics), Theory of Machines (mechanism dynamics), Vibrations in Theory of Machines, and the mathematics shelf\u2019s variational arc.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Generalised Coordinates and Constraints',
      'Lagrange\u2019s Equations, Derived and Worked',
      'The Synthesis: Four Formulations, One Mechanics',
      'The Doorstep: from Rigid to Deformable',
    ],
  },
]

export const engineeringMechanics: Book = {
  id: 'engineering-mechanics',
  title: 'Engineering Mechanics',
  subtitle: 'Statics to Lagrange — the equilibrium and motion of engineered bodies, honestly priced',
  discipline: 'engineering',
  level: 'First-year engineering mechanics → second-year strength of materials readiness',
  description: 'The shelf\u2019s foundation stone: everything mechanical, electrical and civil that follows assumes this book\u2019s discipline. Force vectors and the free-body diagram as the engineer\u2019s first instrument; equilibrium of particles and rigid bodies; moments, couples and force system resultants; structural analysis by trusses (joints and sections), frames and machines; friction with its honest applications — rolling resistance, belt-pulley, brakes, clutches, the screw jack and wedges; centroids, centres of gravity and area moments of inertia; virtual work as the elegant end of statics; then the dynamics arc — plane kinematics of particles and rigid bodies, force and acceleration, work-energy and impulse-momentum (linear and angular), and Lagrange\u2019s equations as the gateway to analytical mechanics. Cross-references Mathematical Methods for Engineering (the vector calculus) and hands off to Strength of Materials (Statics earns its stress) and Theory of Machines (the dynamics of engineered links).',
  status: 'in-progress',
  accent: ['#b45309', '#7c2d12'],
  chapters,
}
