import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'

/**
 * Microeconomics — the second book of the Economics, Commerce & Finance shelf.
 *
 * STATUS: IN PROGRESS (Economics, Commerce & Finance authoring pass, 2026-12-07) — 1 of 11 chapters written. Lesson ids will use the `micro-` prefix
 * (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): Microeconomics owns the intermediate theory register (UGC NET Economics unit 1 read this pass: consumer and producer behaviour, demand analysis, elasticity, market structures, general equilibrium, factor pricing, market failure). Foundation-economics owns the first pass; behavioural-economics owns the bounded-rationality critique; business-economics belongs to the commerce shelf’s business-studies register — cross-referenced honestly.
 *
 * RESEARCH PHASE (2026-11-16):
 * - The UGC NET Economics syllabus (ugcnetonline.in + the unit lists read this pass — Unit 1 Micro Economics: General Equilibrium Analysis, Theory of Production and Costs, Factor Pricing) as the register spine.
 * - Varian, Intermediate Microeconomics (the canonical arc named — the consumer-to-general-equilibrium movement) and Nicholson & Snyder named as the mathematics-heavier pole.
 * - Mankiw's Principles (contents read this pass) cross-referenced as the first-pass ladder beneath this book.
 */
const chapters: Chapter[] = [
  chapter1,
]

export const microeconomics: Book = {
  id: 'microeconomics',
  title: 'Microeconomics',
  subtitle: 'The intermediate theory course: consumers, producers and markets read through the marginal lens',
  discipline: 'economics-commerce',
  level: 'University intermediate + UGC NET unit 1 + competitive',
  description: 'The intermediate micro course: consumer theory from preferences to demand\u2019s Slutsky decomposition, production and cost theory, the four market structures solved to the shut-down and markup registers, factor markets and general equilibrium, and the market-failure-and-information register that ends the standard arc.',
  status: 'in-progress',
  accent: ['#10b981', '#065f46'],
  chapters,
}
