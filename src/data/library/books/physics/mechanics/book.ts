import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'

/**
 * Mechanics — the second book of the Physics shelf.
 *
 * STATUS: IN-PROGRESS (PHYSICS RUN 25, 2027-01-01 — ch.6 'Momentum and
 * Collisions' CLOSED COMPLETE 6 of 6 (~44k chapter words, six gated seats
 * after the honest ten-title fold to the six-seat spine, two gated rasters,
 * the honest-model law shipped everywhere — a momentum chapter: g never
 * enters a walk, the drop-rebound gauge divides heights and g cancels,
 * asserted not assumed) by the RUN 24 verify-first ground + the RUN 25 wave
 * under the owner's whole-book cadence directive 2027-01-01. ch.5 'Work and
 * Energy in Full' CLOSED COMPLETE 7 of 7 (~46k chapter words, two gated
 * rasters) by PHYSICS RUN 23 (2026-12-20); ch.4 'Circular Motion and
 * Non-Inertial Frames' CLOSED COMPLETE 6 of 6 by PHYSICS RUN 21
 * (2026-12-18); ch.3 'Newton's Laws in Full' CLOSED COMPLETE 7 of 7 by
 * PHYSICS RUN 19 (2026-12-16); ch.2 'Kinematics in Two Dimensions' CLOSED
 * COMPLETE 6 of 6 by PHYSICS RUN 16 (2026-12-13); ch.1 'Kinematics in One
 * Dimension' CLOSED COMPLETE 6 of 6 by PHYSICS RUN 15 (2026-12-12). Six
 * chapters planned remain.
 * POSITIONING (no-duplication contract): Mechanics owns the calculus-based classical register (the JEE units Kinematics, Laws of Motion, Work Power Energy, Rotational Motion, Gravitation; the GATE PH Classical Mechanics section incl. the Lagrangian/Hamiltonian formulations read this pass). The fluid-mechanics backlog line is FOLDED here (fluid statics + dynamics chapters) with the engineering shelf’s fluid-mechanics book cross-referenced for the thermo-fluids applied side; properties-of-matter owns the matter-side (viscosity and surface tension deep).
 *
 * RESEARCH PHASE (2026-11-16):
 * - The GATE PH 2026 syllabus PDF (gate2026.iitg.ac.in, read this pass — Classical Mechanics: Newton's laws, variational principle, Lagrangian and Hamiltonian formulations, central-force problem, rotating frames, scattering) as the university spine for the closing chapters.
 * - Halliday, Resnick & Walker (contents read this pass — Parts 1-3: motion, force, energy, momentum, rotation, gravitation, fluids) as the shelf's main arc.
 * - The JEE Main 2026 syllabus (read this pass) and Taylor, Classical Mechanics (the canonical analytical arc, named for the closing chapters) as the competitive and university poles.
 */
const chapters: Chapter[] = [
  chapter1,

  chapter2,

  chapter3,

  chapter4,

  chapter5,

  chapter6,

  {
    number: 7,
    slug: 'rotational-dynamics',
    title: 'Rotational Dynamics',
    summary:
      'Torque and moment of inertia with the parallel and perpendicular axis theorems; the rolling register with slipping and rolling friction honestly told; angular momentum conserved — the ice-skater ledger — and the gyroscope named.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Constraints on a Rod Having Combined Translational and Rotational Motion',
      'Torque and Inertia',
      'The Axis Theorems',
      'Rolling Craft',
      'Angular Momentum',
      'Rigid-Body Equilibrium and the Torque Balance',
      'Rolling without Slipping: Rings, Cylinders and Spheres',
      'Finding Instantaneous Axis of Rotation in Different Situations',
      'Rolling as Pure Rotation About Point of Contact',
      'Calculation of Torque',
      'Dynamics of Combination of Translation and Rotation',
      'Conditions for Equilibrium',
      'Couple',
      'The Eigenvalues of the Inertia Tensor and the Principal Axis Transformation',
      'Finite Rotations',
      'The Eigenvalue Equation and the Principal Axis Transformation',
      'MI of a Square Lamina About Its Diagonal',
      'MI of a Triangular Lamina About Its Base',
      'Toppling and Shifting of Normal Reaction',
      'Radius of Gyration',
      'The Heavy Symmetrical Top with One Point Fixed',
      'Infinitesimal Rotations',
      'Representing Normal Reaction in Different Situations',
    ],
  },
  {
    number: 8,
    slug: 'gravitation-and-orbits',
    title: 'Gravitation and Orbits',
    summary:
      'The gravitational field and potential built for shells and spheres; Kepler\u2019s laws derived from the inverse-square law; escape and orbital velocities; geo-stationary and polar satellite registers; and the two-body reduction to the central-force form.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Field and Potential',
      'Kepler Derived',
      'Escape and Orbit',
      'Satellite Registers',
      'Expression for Gravitational Potential at a Point',
      'Artificial Satellite',
      'Precession of the Equinoxes and of Satellite Orbits',
      'Gravitational Field Due to a Uniform Disc at a Point on Its Axis',
      'Gravitational Field Intensity Due to Continuous Mass Distribution',
      'Outside the Sphere',
      'Motion of a Ball in a Tunnel Through the Earth',
    ],
  },
  {
    number: 9,
    slug: 'fluid-statics',
    title: 'Fluid Statics (the folded line)',
    summary:
      'The folded fluid-mechanics line, static side: pressure\u2019s depth law, Pascal\u2019s law and hydraulic machines, Archimedes\u2019 principle with floating and immersed bodies, the metacentre named gently, and barometers and manometers read.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Pressure at Depth',
      'Pascal\u2019s Machines',
      'Buoyancy Craft',
      'Barometers and Manometers',
      'Compound Machines',
      'Liquid Subjected to Constant Horizontal Acceleration',
      'Pressure Distribution in a Closed Accelerated Container',
      'Modified Manometric Equation',
    ],
  },
  {
    number: 10,
    slug: 'fluid-dynamics',
    title: 'Fluid Dynamics',
    summary:
      'The folded line, moving side: streamline against turbulent flow, the continuity equation, Bernoulli\u2019s principle derived and applied — Torricelli, Venturi, aircraft lift told honestly — with viscosity\u2019s first meeting and Stokes\u2019 terminal register.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Horizontal Range of the Escaping Liquid',
      'Streamlines and Continuity',
      'Bernoulli Derived and Applied',
      'Torricelli and Venturi',
      'Visualization of Flow',
      'Pitot Tube',
    ],
  },
  {
    number: 11,
    slug: 'lagrangian-mechanics',
    title: 'The Lagrangian Doorstep',
    summary:
      'The analytical doorway: d\u2019Alembert\u2019s principle to the Euler-Lagrange equations, generalised coordinates chosen well, constraints honest; the simplest solved cases the GATE register names — the pendulum and the Atwood machine re-derived free of constraint forces.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Generalised Coordinates',
      'The Euler-Lagrange Equations',
      'Pendulum Re-derived',
      'Atwood Again',
      'Lagrangian Formulation',
      'Simple Applications of the Lagrangian Formulation',
      'Variational Principles and the Calculus of Constraints',
    ],
  },
  {
    number: 12,
    slug: 'hamiltonian-and-central-forces',
    title: 'The Hamiltonian and Central Forces',
    summary:
      'Legendre transforms to the Hamiltonian and Hamilton\u2019s equations; conserved quantities read off symmetries — Noether named gently; the central-force problem reduced to the effective potential with scattering angles previewed for the particle book.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Legendre to Hamilton',
      'Symmetries and Conserved Quantities',
      'The Effective Potential',
      'Scattering Previewed',
      'Central Force Motion and Kepler\'s Problem',
      'Scattering Cross-Sections and Rutherford',
      'Oscillations about Equilibrium and Normal Coordinates',
      'The Hamilton\u2013Jacobi Equation for Hamilton\'s Principal Function',
      'Action-angle Variables in Systems of One Degree of Freedom',
      'Equations of Motion, Infinitesimal Canonical Transformations, and Conservation Theorems in the Poisson Bracket Formulation',
      'Poisson Brackets and Other Canonical Invariants',
      'Examples of Canonical Transformations',
      'Action-Angle Variables for Completely Separable Systems',
      'The Harmonic Oscillator Problem as an Example of the Hamilton\u2013Jacobi Method',
      'The Symplectic Approach to Canonical Transformations',
      'Impact Parameter',
      'The Laplace\u2013Runge\u2013Lenz Vector',
      'Conditions for Closed Orbits (Bertrand\'s Theorem)',
      'Perturbations and the Kolmogorov\u2013Arnold\u2013Moser Theorem',
    ],
  },
]

export const mechanics: Book = {
  id: 'mechanics',
  title: 'Mechanics',
  subtitle: 'The calculus-based mechanics course: kinematics to Hamiltonian, with the fluid-mechanics line folded in',
  discipline: 'physics',
  level: 'Class 11-12 + competitive → university doorway',
  description: 'The heart of the shelf: motion described with calculus, forces resolved with the full free-body craft, energy and momentum as the solvers\u2019 twin engines, rotation and gravitation at orbit depth, the folded fluid register, and the Lagrangian-Hamiltonian doorstep.',
  status: 'planned',
  accent: ['#6366f1', '#312e81'],
  chapters,
}
