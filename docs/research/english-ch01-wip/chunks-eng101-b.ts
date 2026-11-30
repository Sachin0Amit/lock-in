import type { Block } from '../../../src/data/library/types'

export const blocks10A2: Block[] = [
  { kind: 'heading', text: 'Six rungs, three bands' },
  { kind: 'para', text: 'The six rungs carry two-part names: the letter names the broad band, the number counts the rung inside it. A1 and A2 belong to the Basic User band, B1 and B2 to the Independent User band, and C1 and C2 to the Proficient User band. A change of number climbs within a band; a change of letter crosses into a new one, as when A2 gives way to B1. Bands are the ladder\u2019s regions; rungs are where you actually stand.' },
  { kind: 'para', text: 'Each rung\u2019s official summary lives in one document: the global scale, published by the Council of Europe, which every level of the framework borrows rather than rewrites. The CEFR\u2019s finer grids elaborate the same claims skill by skill, so a descriptor met anywhere is a window onto a summary you can read in one breath. The summaries climb like the ladder itself \u2014 from the concrete and personal toward the abstract and nuanced.' },
  { kind: 'table', head: ['Rung', 'Band', 'What the descriptor certifies (keywords)'], rows: [
    ['A1', 'Basic User', 'introductions; simple personal questions; slow, helped interaction'],
    ['A2', 'Basic User', 'routine exchanges; background and immediate needs'],
    ['B1', 'Independent User', 'clear standard input; travel; connected text; reasons'],
    ['B2', 'Independent User', 'complex concrete and abstract text; unstrained interaction; defended viewpoint'],
    ['C1', 'Proficient User', 'demanding texts; implicit meaning; flexible social, academic, professional use'],
    ['C2', 'Proficient User', 'everything heard or read; coherent summaries; finer shades'],
  ] },
  { kind: 'para', text: 'Climb from the bottom, where the claims are small and concrete. At A1 the learner can present themselves and introduce other people, put and answer simple questions of a personal kind, and keep an exchange alive only while the other side speaks slowly and helps. A2 widens the reach: routine exchanges on familiar matters, plus simple descriptions of the learner\u2019s background and immediate needs. B1, the first independent rung, follows the main points of clear, standard input on familiar matters, copes with most situations a journey raises, writes connected text on familiar topics, and gives reasons for opinions and plans.' },
  { kind: 'para', text: 'Past the middle, concrete gives way to abstract. A B2 learner grasps the main ideas of complex text, concrete or abstract alike, talks with native speakers without strain for either party, and writes detailed text that defends a viewpoint, weighing its advantages and disadvantages. A C1 learner handles long, demanding texts and catches implicit meaning, flexes the language across social, academic and professional purposes, and produces well-structured, detailed text on complex subjects. At the top, the Council of Europe\u2019s global scale credits a learner with comfort in almost everything heard or read, coherent summaries and rebuilt arguments, and what it calls \u201cfiner shades of meaning\u201d even in complex situations.' },
  { kind: 'terms', items: [
    { term: 'can-do descriptor', def: 'A short claim about what a learner can do with the language, such as introducing themselves or following an argument. Each claim is settled by watching actual performance.' },
    { term: 'global scale', def: 'The Council of Europe\u2019s single summary ladder: one compact statement per level from A1 to C2. Every rung of the framework borrows its summary from this source.' },
    { term: 'Companion Volume 2020', def: 'The Council of Europe\u2019s 2020 update of the 2001 framework, adding mediation, online communication and plurilingual/pluricultural competence. The six rungs stayed exactly where they were.' },
    { term: 'basic / independent / proficient user', def: 'The three broad bands: Basic User for A1 and A2, Independent User for B1 and B2, Proficient User for C1 and C2. The level letters come from these band names.' },
    { term: 'CEFR', def: 'The Common European Framework of Reference for Languages, published by the Council of Europe in 2001. It defines the six rungs through can-do descriptors.' },
  ] },
  { kind: 'para', text: 'Read every descriptor as a claim about performance, not a record of study history. The ladder certifies what you can do today, so a learner who cannot yet handle B1 travel situations is not B1, whatever years of classes sit behind them. Evidence of doing is the only currency the ladder accepts.' },
  { kind: 'callout', tone: 'definition', title: 'The descriptor is the unit', text: 'The can-do descriptor is the atomic unit of the ladder. Levels are not counted in hours or chapters; a learner is placed by checking which claims hold, one by one. Even the Companion Volume could grow the framework in 2020 only by writing new descriptors, while the rungs stayed still.' },
]
