import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm802.ts — DM RUN 8 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm802.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm802: Lesson = {
  id: 'dm-gates-and-combinational-circuits',
  number: '8.2',
  title: 'Gates and Combinational Circuits',
  concepts: [
    'the gate census — AND, OR, NOT, XOR, NAND, NOR',
    'the half and full adders',
    'the ripple carry',
    'NAND completeness (the universal gate)',
    'the multiplexer',
    'combinational versus sequential (the honest door)',
  ],
  prerequisites: ['dm-boolean-expressions-and-their-algebra', 'dm-algorithms-as-objects'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
