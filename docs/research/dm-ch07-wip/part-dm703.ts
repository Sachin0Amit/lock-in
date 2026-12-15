import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm703.ts — DM RUN 7 seat stub.
 * The authored body rides the staged-saves protocol per spec-dm703.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm703: Lesson = {
  id: 'dm-spanning-trees-prim-and-kruskal',
  number: '7.3',
  title: 'Spanning Trees: Prim and Kruskal',
  concepts: [
    'the spanning tree',
    'minimum spanning trees',
    'the cut property',
    'the cycle property',
    "Prim's algorithm",
    "Kruskal's algorithm and union-find",
    'the uniqueness theorem (distinct weights)',
  ],
  prerequisites: ['dm-rooted-and-binary-trees', 'dm-connectivity-euler-and-hamilton', 'dm-shortest-paths-dijkstra-met'],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
