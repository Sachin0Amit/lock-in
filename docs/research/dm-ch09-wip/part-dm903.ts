import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm903.ts — DM RUN 9 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm903.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm903: Lesson = {
  id: 'dm-finite-state-machines-without-output',
  number: '9.3',
  title: 'Finite-State Machines without Output and Language Recognition',
  concepts: [
    'the deterministic finite automaton',
    'acceptance and rejection',
    'Kleene’s theorem named',
    'the pumping lemma named',
    'the non-regular witness 0^n 1^n',
    'the Turing doorstep'
  ],
  prerequisites: ['dm-languages-and-grammars', 'dm-finite-state-machines-with-output'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
