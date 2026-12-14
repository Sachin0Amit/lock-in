import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm606.ts — DM RUN 6 seat F stub.
 * The authored body rides the staged-saves protocol per spec-dm606.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm606: Lesson = {
  id: 'dm-shortest-paths-dijkstra-met',
  number: '6.6',
  title: "Shortest Paths: Dijkstra Met",
  objectives: [
    "Define weighted graphs and the shortest-path question they carry.",
    "State the Dijkstra greedy principle and prove its correctness induction.",
    "Trace the register settled by hand, table row by row.",
    "Name the no-negative-weights law and build its counterexample.",
    "Price the complexity census and meet the BFS and DFS cousins.",
    "Name the Operations Research and CS shelf homes honestly.",
  ],
  concepts: [
    "weighted graph",
    "Dijkstra's algorithm",
    "the settling order",
    "the no-negative-weights law",
    "BFS and DFS named",
    "the greedy certificate",
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "dm-representation-and-isomorphism",
    "dm-topological-sorting",
    "dm-the-complexity-census",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
