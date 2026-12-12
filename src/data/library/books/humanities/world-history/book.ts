import type { Book, Chapter } from '../../../types'

/**
 * World History — the first book of the Humanities & Social Sciences shelf (History branch).
 *
 * STATUS: IN-PROGRESS (HSS RUN 13, 2026-12-11/12 — ch.8 'Nationalism and
 * Imperialism' OPENED AND CLOSED COMPLETE 4 of 4 in one run: 8.1 'The
 * Nation-State and Its Engines' (wh801, quiz [3,0,1,3,0]), 8.2 'Unifications:
 * Italy and Germany' (wh802, quiz [1,2,0,1,2]), 8.3 'The Scramble and the Age
 * of Imperialism' (wh803, quiz [0,3,3,1,0]) and 8.4 'The Colonised World
 * Responds' (wh804, quiz [2,1,0,0,1]); pin_check_wh8.py 73/73 before prose,
 * v-wh80 223/223 on the parts, verify-wh-ch08 green on the shipped file;
 * all four parts authored DIRECTLY on the DLD slate census (the 2284c81f
 * directive); chs 1-8 complete, chs 9-11 planned — RUN 14 opens ch.9 'The
 * World Wars' whole (4 planned lines).
 * - AP World History: Modern (apstudents.collegeboard.org — the nine-unit register read this pass: The Global Tapestry; Networks of Exchange; Land-Based Empires; Transoceanic Interconnections; Revolutions; Consequences of Industrialization; Global Conflict; Cold War and Decolonization; Globalization) supplies the modern spine.
 */
import { chapter1 } from './ch-01'
import { chapter2 } from './ch-02'
import { chapter3 } from './ch-03'
import { chapter4 } from './ch-04'
import { chapter5 } from './ch-05'
import { chapter6 } from './ch-06'
import { chapter7 } from './ch-07'
import { chapter8 } from './ch-08'

const chapters: Chapter[] = [
  chapter1,
  chapter2,

  chapter3,

  chapter4,

  chapter5,

  chapter6,
  chapter7,
  chapter8,
  {
    number: 9,
    slug: 'the-world-wars',
    title: 'The World Wars',
    summary:
      'The thirty years\u2019 crisis: the Great War\u2019s causes, course and peace treaties with Wilson\u2019s hope against the mandates; the Russian Revolution from February to October, the civil war and the Soviet experiment; the interwar world — the Depression, fascism and Nazism explained honestly, the League\u2019s failure; the Second World War\u2019s theatres, the Holocaust as its own chapter of grief, the resistance movements, and the war\u2019s end at Hiroshima — the UPSC register\u2019s \u2019world wars\u2019 line carried in full.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The Great War and Its Peace',
      'The Russian Revolution',
      'Fascism, Nazism and the Interwar World',
      'The Second World War: Theatres and the Holocaust',
    ],
  },
  {
    number: 10,
    slug: 'cold-war-and-decolonisation',
    title: 'The Cold War and Decolonisation',
    summary:
      'The post-1945 order: the UN\u2019s founding and the Security Council\u2019s arithmetic; the Cold War\u2019s logic, its crises (Berlin, Korea, Cuba, Vietnam) and its arms race; decolonisation across Asia and Africa with the partition\u2019s price, the Bandung spirit and the non-aligned; the redrawal of national boundaries as empires dissolved; the Middle East\u2019s wars and oil; and the Soviet collapse ending the bipolar era — GS1\u2019s decolonisation register in full.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'The UN and the Postwar Order',
      'The Cold War\u2019s Crises and Races',
      'Decolonisation and the New Boundaries',
      'The Soviet Collapse',
    ],
  },
  {
    number: 11,
    slug: 'globalisation-and-doorstep',
    title: 'Globalisation and the Doorstep',
    summary:
      'The world since 1991: globalisation\u2019s dimensions (trade, capital, people, data) and its discontents; the political philosophies\u2019 final accounting — communism\u2019s variants, capitalism\u2019s forms, social democracy\u2019s third way, their forms and effects on society (the GS1 line closed); the climate agenda and the global institutions; the multipolar present with its rising powers; and the doorstep — to Indian History\u2019s post-independence arc (the two books meet at 1947\u2019s bridge), and to International Relations and Political Science for the order\u2019s theory.',
    status: 'planned',
    lessons: [],
    plannedLessons: [
      'Globalisation and Its Discontents',
      'The Political Philosophies Accounted',
      'The Multipolar Present',
      'The Doorstep: India\u2019s Arc and the Order\u2019s Theory',
    ],
  },
]

export const worldHistory: Book = {
  id: 'world-history',
  title: 'World History',
  subtitle: 'From the first farmers to the global age — the human story taught as one connected arc',
  discipline: 'humanities',
  level: 'Secondary school world history → university survey + UPSC/AP exam readiness',
  description: 'The world\u2019s story told as one arc rather than a parade of nations. The historian\u2019s craft first — sources, periodisation, the BC/CE convention, the difference between a document and a ruin; then the pre-1200 world (the Neolithic revolution, the first cities of Mesopotamia, Egypt, the Indus and China, the classical Mediterranean, the Silk Roads); the early-modern crossings (the Ottoman-Safavid-Mughal-Ming-Qing land empires, the Indian Ocean and trans-Saharan exchange networks, the European voyages and the Columbian exchange); the Atlantic revolutions (the Enlightenment, America, France, Haiti, Latin America); the industrial revolution and capitalism\u2019s forms; nationalism and the age of imperialism 1870-1914; the world wars with the Russian Revolution, fascism and the Holocaust; the Cold War, decolonisation and the redrawal of national boundaries; and globalisation with the political philosophies — communism, capitalism, socialism — the UPSC register prices. Cross-references Indian History (the colonial and imperial bridge where the two arcs meet) and hands off to Political Science (the nation-state\u2019s ideas) and to the reader\u2019s own present.',
  status: 'in-progress',
  accent: ['#b45309', '#78350f'],
  chapters,
}
