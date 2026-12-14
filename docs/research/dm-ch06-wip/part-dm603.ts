import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm603.ts — DM RUN 6 seat C stub.
 * The authored body rides the staged-saves protocol per spec-dm603.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm603: Lesson = {
  id: 'dm-bipartite-graphs-matchings-hall',
  number: '6.3',
  title: "Bipartite Graphs, Matchings and Hall's Theorem",
  objectives: [
    "Define bipartite graphs and certify them by the two-coloring test and the no-odd-cycle law.",
    "Count complete bipartite families with the mn law.",
    "Define matchings, and distinguish maximal from maximum and perfect.",
    "State Hall's marriage theorem and verify the condition subset by subset.",
    "Explain the augmenting-path flip law that grows a matching.",
    "Name the CS shelf and Operations Research homes for the algorithms.",
  ],
  concepts: [
    "bipartite graph",
    "the two-coloring test",
    "complete bipartite graph",
    "matching and maximum matching",
    "Hall's marriage theorem",
    "the augmenting path",
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "dm-representation-and-isomorphism",
    "dm-equivalence-relations-and-partitions",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
