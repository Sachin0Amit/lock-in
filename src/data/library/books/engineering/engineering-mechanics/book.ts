import type { Book, Chapter } from '../../../types'

/**
 * Engineering Mechanics — the first book of the Engineering shelf (Mechanical branch, the shelf’s foundation).
 *
 * STATUS: COMPLETE (ENG RUN 19, 2026-12-16/17 — ALL TEN CHAPTERS:
 * ch.1 'The Statics Frame' 3/3 (28,410 words); ch.2 'Moments and
 * Rigid-Body Equilibrium' 2/2 (20,068 words); ch.3 'Structural
 * Analysis' 3/3 (31,752 words); ch.4 'Friction and Its Applications'
 * 4/4; ch.5 'Centroids, Centre of Gravity and Moments of Inertia'
 * 4/4 (RUNS 8-9); ch.6 'Virtual Work' 3/3 (21,334 words, RUN 11 +
 * the RUN 12/13 figure/VLM riders); ch.7 'Kinematics of Particles
 * and Rigid Bodies' 2/2 (RUNS 13-14, 13,484 words); ch.8 'Kinetics:
 * Force and Acceleration' 2/2 (RUN 15, 7,633 + 6,387 words);
 * ch.9 'Work, Energy and Impulse-Momentum' 2/2 (RUN 16, 6,183 +
 * 6,059 words); ch.10 'Lagrange's Equations and the Doorstep'
 * CLOSED COMPLETE 4 of 4 THIS RUN — 10.1 'Generalised Coordinates
 * and Constraints' (6,094 counted words), 10.2 'Lagrange's
 * Equations, Derived and Worked' (6,003), 10.3 'The
 * Synthesis: Four Formulations, One Mechanics' (6,055),
 * 10.4 'The Doorstep: from Rigid to Deformable' (7,345) —
 * chapter total 25,497 counted words; the pin engine
 * pin_check_mech10 78/78 GREEN pre-prose; the assembly normalized
 * the banked 1001/1004 schema drift per the pointer, corrected the
 * 1001 stale prereqs to the live ch.6 ids and seated the 1004
 * prereqs on its chapter siblings; THE BOOK IS COMPLETE — 10
 * chapters, 29 lessons).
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
import { chapter10 } from './ch-10'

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
]

export const engineeringMechanics: Book = {
  id: 'engineering-mechanics',
  title: 'Engineering Mechanics',
  subtitle: 'Statics to Lagrange — the equilibrium and motion of engineered bodies, honestly priced',
  discipline: 'engineering',
  level: 'First-year engineering mechanics → second-year strength of materials readiness',
  description: 'The shelf\u2019s foundation stone: everything mechanical, electrical and civil that follows assumes this book\u2019s discipline. Force vectors and the free-body diagram as the engineer\u2019s first instrument; equilibrium of particles and rigid bodies; moments, couples and force system resultants; structural analysis by trusses (joints and sections), frames and machines; friction with its honest applications — rolling resistance, belt-pulley, brakes, clutches, the screw jack and wedges; centroids, centres of gravity and area moments of inertia; virtual work as the elegant end of statics; then the dynamics arc — plane kinematics of particles and rigid bodies, force and acceleration, work-energy and impulse-momentum (linear and angular), and Lagrange\u2019s equations as the gateway to analytical mechanics. Cross-references Mathematical Methods for Engineering (the vector calculus) and hands off to Strength of Materials (Statics earns its stress) and Theory of Machines (the dynamics of engineered links).',
  status: 'complete',
  accent: ['#b45309', '#7c2d12'],
  chapters,
}
