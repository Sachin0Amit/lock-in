import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm1003.ts — DM RUN 10 seat stub (the book's closing chapter).
 * The authored body rides the staged-saves protocol per spec-dm1003.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm1003: Lesson = {
  id: 'dm-the-doorsteps',
  number: '10.3',
  title: 'The Doorsteps: Computation and Deeper Counting',
  concepts: [
    'the Chomsky chain and the Turing doorstep',
    'the halting problem named',
    'P vs NP named honestly',
    'generating functions named (Combinatorics)',
    'Polya named (counting up to symmetry)',
    'the reading list census — the library as syllabus'
  ],
  prerequisites: ['dm-the-book-in-one-page'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
