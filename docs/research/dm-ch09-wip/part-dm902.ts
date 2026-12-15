import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm902.ts — DM RUN 9 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm902.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm902: Lesson = {
  id: 'dm-finite-state-machines-with-output',
  number: '9.2',
  title: 'Finite-State Machines with Output',
  concepts: [
    'the finite-state machine as a transducer',
    'Mealy machines — output on transitions',
    'Moore machines — output on states',
    'the state diagram',
    'the unit-delay register',
    'the vending-machine register'
  ],
  prerequisites: ['dm-languages-and-grammars', 'dm-gates-and-combinational-circuits'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
