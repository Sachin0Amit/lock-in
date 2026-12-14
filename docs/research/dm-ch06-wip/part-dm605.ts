import type { Lesson } from '../../../src/data/library/types'

/**
 * part-dm605.ts — DM RUN 6 seat E stub.
 * The authored body rides the staged-saves protocol per spec-dm605.md.
 * STUB STATE: identity pinned; body, quiz, exercises, terms and figures
 * to be authored on this scaffold.
 */
export const lessonDm605: Lesson = {
  id: 'dm-planarity-and-coloring',
  number: '6.5',
  title: "Planarity and Coloring: Euler's Formula at Work",
  objectives: [
    "Define planar graphs and faces, counting the outer region honestly.",
    "State and prove Euler formula V minus E plus F equals 2 by induction on edges.",
    "Derive the sparsity bounds and price the K5 and K3,3 obstructions.",
    "Compute chromatic numbers with the engine census and the greedy bound.",
    "Prove the six-color theorem and tell the four-color story honestly.",
    "Read the Platonic census as the complete duality register.",
  ],
  concepts: [
    "planar graph",
    "Euler formula V \u2212 E + F = 2",
    "the sparsity bounds",
    "K5 and K3,3 the obstructions",
    "Kuratowski's theorem",
    "the chromatic number and the four-color theorem",
  ],
  prerequisites: [
    "dm-graphs-and-their-vocabulary",
    "dm-connectivity-euler-and-hamilton",
    "dm-topological-sorting",
  ],
  sources: ['dm-ch01-rosen-8e-scope', 'dm-ch01-web-ground'],
  blocks: [],
}
