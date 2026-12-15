import type { Book, Chapter } from '../../../types'

/**
 * Engineering Mechanics — the first book of the Engineering shelf (Mechanical branch, the shelf’s foundation).
 *
 * STATUS: IN-PROGRESS (ENG RUN 16, 2026-12-15 — chs 1-9 COMPLETE:
 * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and
 * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural
 * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'
 * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'
 * 4/4 (RUNS 8-9); ch.6 'Virtual Work' 3/3 (21,334 words, RUN 11 +
 * the RUN 12/13 figure/VLM riders); ch.7 'Kinematics of Particles
 * and Rigid Bodies' 2/2 (RUNS 13-14, 13,484 words); ch.8 'Kinetics:
 * Force and Acceleration' 2/2 (RUN 15, 7,633 + 6,387 words);
 * ch.9 'Work, Energy and Impulse-Momentum' CLOSED COMPLETE 2 of 2
 * THIS RUN — 9.1 'The Work-Energy Engine' (mech901, 6,183 counted
 * words), 9.2 'Linear and Angular Impulse-Momentum' (mech902, 6,059
 * counted words), both orchestrator-writes after the 9th+10th empty
 * swarm deaths, staged saves commit+pushed per stage; the ground
 * recovered after the tenth sandbox recycle; pin_check_mech9 148/148
 * (extended pre-prose); 1 chapter remains planned).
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
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'
import { chapter9 } from './ch-09'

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
