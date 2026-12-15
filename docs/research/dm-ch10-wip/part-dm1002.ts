import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm1002.ts — DM RUN 10 seat stub (the book's closing chapter).
 * The authored body rides the staged-saves protocol per spec-dm1002.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm1002: Lesson = {
  id: 'dm-the-book-in-one-page',
  number: '10.2',
  title: 'The Book in One Page: from Toolkit to Circuits',
  concepts: [
    'the ten-chapter spine census',
    'the register map',
    'the counting census',
    'the algorithm census with the complexity families',
    'the machine census — algebra to computation',
    'the no-duplication ledger'
  ],
  prerequisites: ['dm-the-craft-census'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
