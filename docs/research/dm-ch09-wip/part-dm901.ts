import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm901.ts — DM RUN 9 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm901.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm901: Lesson = {
  id: 'dm-languages-and-grammars',
  number: '9.1',
  title: 'Languages and Grammars',
  concepts: [
    'the alphabet, string, and language',
    'the phrase-structure grammar',
    'derivations and parse trees',
    'the Chomsky hierarchy (types 0-3)',
    'the balanced world as the pinned register',
    'ambiguity named'
  ],
  prerequisites: ['dm-sets-functions-and-sequences-at-work', 'dm-boolean-expressions-and-their-algebra'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
