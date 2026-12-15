import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm803.ts — DM RUN 8 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm803.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm803: Lesson = {
  id: 'dm-boolean-algebra-minimization',
  number: '8.3',
  title: 'Boolean Algebra: Minimization and the Karnaugh Map',
  concepts: [
    'the consensus theorem',
    'the minterm canonical form',
    'Karnaugh maps and the grouping law',
    'prime implicants and the minimal cover',
    'the majority function as the pinned register',
    'the abstract Boolean algebra and Stone’s theorem named',
  ],
  prerequisites: ['dm-boolean-expressions-and-their-algebra', 'dm-gates-and-combinational-circuits'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
