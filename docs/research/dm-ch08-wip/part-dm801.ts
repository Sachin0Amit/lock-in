import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm801.ts — DM RUN 8 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm801.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm801: Lesson = {
  id: 'dm-boolean-expressions-and-their-algebra',
  number: '8.1',
  title: 'Boolean Expressions and Their Algebra',
  concepts: [
    'Boolean variables and the two-valued world',
    'the Boolean operations AND, OR, NOT',
    'the law census — identity, domination, idempotent, complement',
    'the distributive pair (BOTH laws)',
    'De Morgan and involution',
    'the duality principle',
  ],
  prerequisites: ['dm-the-logic-toolkit-assembled', 'dm-properties-and-closures'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
