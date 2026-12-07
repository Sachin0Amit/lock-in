import type { Book, Chapter } from '../../../types'
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'
import { chapter9 } from './ch-09'
import { chapter10 } from './ch-10'

/**
 * Foundation Economics — the first book of the Economics, Commerce & Finance shelf.
 *
 * STATUS: BOOK COMPLETE (Economics, Commerce & Finance authoring pass, 2026-12-07) — 10 chapters, all lessons written.
 * (verified unused across all existing lesson ids).
 *
 * POSITIONING (no-duplication contract): Foundation Economics owns the school first-pass (the NCERT class 9-12 introduction register and Mankiw’s principles arc). Microeconomics and macroeconomics own the intermediate deepening; business-studies owns the enterprise-side first pass; every deep book’s register is previewed here, never re-derived.
 *
 * RESEARCH PHASE (2026-11-16):
 * - Mankiw, Principles of Economics (the chapter list read this pass via the World Education Association mirror — Thinking Like an Economist through the markets, the macro arc and the international register) as the spine the first-pass follows.
 * - The NCERT economics register (class 9-12 intro arc — development, sectors, money, the introductory micro and macro books) priced as the school ladder this book opens.
 * - The UGC NET Economics syllabus page (ugcnetonline.in, read this pass) cross-referenced as the university register the shelf climbs toward.
 */
const chapters: Chapter[] = [
  chapter1,
  chapter2,
  chapter3,
  chapter4,
  chapter5,
  chapter6,
  chapter7,
  chapter8,
  chapter9,
  chapter10,
]

export const foundationEconomics: Book = {
  id: 'foundation-economics',
  title: 'Foundation Economics',
  subtitle: 'The economic way of thinking from scarcity to markets: the first pass of every core idea',
  discipline: 'economics-commerce',
  level: 'Absolute beginner → Class 12 first pass',
  description: 'The ladder\u2019s opening: the economic problem and its cost vocabulary, the economist\u2019s model craft with production possibilities, demand and supply\u2019s first equilibrium, elasticities and their everyday registers, welfare and market failure at first pass, and the macro economy\u2019s first map. Cross-references microeconomics and macroeconomics (the two deepening poles); hands off to each honestly.',
  status: 'complete',
  accent: ['#34d399', '#064e3b'],
  chapters,
}
