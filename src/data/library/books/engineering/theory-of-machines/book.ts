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
 * Theory of Machines — the third book of the Engineering shelf (Mechanical branch).
 *
 * STATUS: COMPLETE (ENG RUN 53, 2026-12-30 — all ten chapters closed,
 * engineering-mechanics → strength-of-materials → theory-of-machines: the
 * shelf's first three books whole; the registry advances to machine-design) — ch.1 'Mechanisms and Inversion'
 * COMPLETE (4 of 4), ch.2 'Velocity Analysis' COMPLETE (3 of 3) and ch.3 'Acceleration Analysis' COMPLETE (4 of 4) and
 * ch.4 'Cams and Followers' COMPLETE (3 of 3) and
 * ch.5 'Toothed Gearing' COMPLETE (3 of 3) and
 * ch.6 'Gear Trains' COMPLETE (2 of 2 — closed ENG RUN 46) and
 * ch.7 'Flywheels, Turning Moments and Governors' COMPLETE
 * (3 of 3 — closed ENG RUN 49, seat 7.3 BORN ELI5) and ch.8
 * 'Balancing of Rotating and Reciprocating Masses' COMPLETE
 * (3 of 3 — closed ENG RUN 51, all three seats BORN ELI5);
 * and ch.9 'The Gyroscopic Couple' COMPLETE
 * (3 of 3 — closed ENG RUN 52, all three seats BORN ELI5) and ch.10
 * 'Vibrations' COMPLETE (4 of 4 — closed ENG RUN 53, all four seats
 * BORN ELI5 — the book's last chapter).
 * Lesson ids use the `tom-` prefix (verified unused across all existing ids).
 *
 * POSITIONING (no-duplication contract): Theory of Machines owns mechanism kinematics, gearing, governors, balancing, gyroscopics and vibrations. Machine Design grows the element design (gear tooth as a loaded member, brake capacity); Engineering Mechanics owns the bare kinetics theorems; Robotics and Automation inherits the kinematic machinery for manipulators; the vibrations arc serves every branch that spins or oscillates.
 *
 * RESEARCH PHASE (2026-11-16):
 * - GATE 2026 ME Section 2, the 'Theory of Machines' + 'Vibrations' lines
 *   (ME_2026_Syllabus.pdf, extracted this pass): displacement, velocity and acceleration
 *   analysis of plane mechanisms; dynamic analysis of linkages; cams; gears and gear
 *   trains; flywheels and governors; balancing of reciprocating and rotating masses;
 *   gyroscope; then free and forced vibration of SDOF systems, damping, vibration
 *   isolation, resonance, critical speeds of shafts — both lines are this book's
 *   register, vibrations hosted as its own chapter-pair.
 * - Khurmi & Gupta, Theory of Machines (Google Books contents read this pass:
 *   kinematics/kinesis of motion, SHM, simple mechanisms, velocity in mechanisms by
 *   instantaneous centres, cams, toothed gearing, gear trains, gyroscopic couple,
 *   inertia forces, turning moment diagrams, flywheels, governors, brakes) — the Indian
 *   canonical arc; Rattan's Theory of Machines named as the second pole.
 * - CE Section 2's 'Free Vibrations of undamped SDOF system' line cross-referenced (the
 *   civil register leans on the same chapter-pair).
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
]

export const theoryOfMachines: Book = {
  id: 'theory-of-machines',
  title: 'Theory of Machines',
  subtitle: 'Machines as mechanisms — velocity, acceleration, gears, governors, balance and vibration',
  discipline: 'engineering',
  level: 'Second-year theory of machines and vibrations → machine design readiness',
  description: 'The dynamics of engineered links: kinematic pairs, chains and inversions with degrees of freedom; velocity analysis by the instantaneous-centre and relative-velocity methods; acceleration analysis including the Coriolis engine; cams and followers designed against displacement diagrams; toothed gearing from the law of gearing to tooth interference; gear trains — simple, compound and the epicyclic craft; flywheels against turning-moment diagrams and the governor family; balancing of rotating and reciprocating masses; the gyroscopic couple priced on vehicles; and the vibrations arc — free and forced vibration of single-degree-of-freedom systems, damping and resonance, vibration isolation, whirling and critical speeds of shafts. Cross-references Engineering Mechanics (the kinetics engine), Machine Design (gears and brakes at design level) and hands off to Machine Design and Robotics and Automation.',
  status: 'complete',
  accent: ['#d97706', '#92400e'],
  chapters,
}
