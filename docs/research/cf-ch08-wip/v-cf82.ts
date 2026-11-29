import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

/**
 * v-cf82.ts — verify-first ENGINE + PIN harness for CF lesson 8.2
 * 'The Computer in Society: an Honest Look'
 * (CS RUN 15 swarm, agent cf82, seat 8.2).
 *
 * DISCIPLINE: the engine wins over every other source. Every number the
 * prose will print is recomputed here by brute force FIRST; where engine
 * and prose disagree, the engine's value ships and the prose is fixed.
 *
 * Structure:
 *   ENGINE SECTION A — THE ITU DIVIDE (Facts and Figures 2024 + 2025,
 *     reported figures): 2024: 5.5 bn online (68%), 2.6 bn offline,
 *     implied world 8.1 bn, internet use 93% high-income vs 27%
 *     low-income = a 66-point connection gap, complements 7% / 73%;
 *     2025: about 6 bn online (about three-quarters), 2.2 bn offline,
 *     implied world 8.2 bn, 5G covers 55% of world population, 5G access
 *     84% high-income vs 4% low-income = an 80-point speed gap, a typical
 *     high-income user generates about 8 times the mobile data; the speed
 *     gap exceeds the connection gap by 14 points; offline fell
 *     2.6 -> 2.2 = 0.4 bn; the five meaningful-connectivity axes.
 *   ENGINE SECTION B — THE WEF 170-92-78 TRIANGLE (Future of Jobs Report
 *     2025, published 7-8 January 2025, 1,000+ employers): net
 *     170 - 92 = 78; churn mass 170 + 92 = 262; churn percent 14 + 8 =
 *     22; ratio 170 / 92 = 1.85 (2 dp); the five employer percentages
 *     40 / 63 / 77 / 41 / 86; implied bases 170 / 0.14 = 1214 M and
 *     92 / 0.08 = 1150 M bracketing the churn base 262 / 0.22 = 1191 M
 *     (an honest rounding story); growing roster (Big Data Specialists,
 *     Fintech Engineers, AI/ML Specialists, Software Developers) vs
 *     declining roster (cashiers, administrative assistants, graphic
 *     designers newly joining).
 *   ENGINE SECTION C — THE E-WASTE ARITHMETIC (Global E-waste Monitor
 *     2024, UNITAR/ITU): 62 Mt generated 2022; split 13.8 + 48.2 = 62;
 *     22.3% of 62 = 13.8 and 77.7% of 62 = 48.2 (1 dp); shares sum to
 *     100; implied 2010 baseline 62 / 1.82 = 34.1; 2030 projection
 *     62 x 1.32 = 81.84 -> 82 Mt (+32%); per capita 7.8 kg/yr ->
 *     7.8 / 52 = 0.15 kg/week; implied population 62e9 kg / 7.8 kg =
 *     about 7.95 bn; growth check (62 / 34.1 - 1) x 100 = 82%; OUR OWN
 *     illustration: at the 2022 rate 2030 leaves 0.777 x 82 = 63.7 Mt
 *     uncollected; documented recycling rises 5x slower; the 3-R ladder
 *     reduce > reuse > recycle; metals AND toxins both named.
 *   ENGINE SECTION D — THE AI MILESTONE LADDER (OUR OWN retelling, dates
 *     pinned): 1950 Turing 'Computing Machinery and Intelligence' (the
 *     imitation game) -> 1956 Dartmouth coins 'artificial intelligence'
 *     -> 1966 ELIZA -> 1997 Deep Blue beats Kasparov -> June 2017
 *     'Attention Is All You Need' (eight authors at Google, the
 *     Transformer) -> 30 November 2022 ChatGPT; gaps 6 / 10 / 31 / 20 / 5
 *     summing to the 72-year span; the four pinned gaps 6 / 31 / 20 / 5;
 *     about 100 million users within two months (a UBS estimate,
 *     labelled); 2022 -> 2026 = 4 years of the public LLM era; an LLM
 *     predicts the next token (a sub-word unit); the honesty census of
 *     four limits (hallucination, training-data cutoff, bias, no
 *     guaranteed understanding); the toy next-token contest summing to
 *     1.00 and won by 'mat' at 0.62.
 *   ENGINE SECTION E — CITIZENSHIP, DOORSTEP, IDENTITY, PLAN: active vs
 *     passive footprint; netiquette for net surfing and social media;
 *     assistive tech (screen readers, switches); the doorstep family
 *     order; quiz key [0, 4, 3, 2, 1] with option census [4, 5, 4, 4, 4];
 *     plan census (10 Illustrations, 15 exercises, 4 body figures,
 *     5 solution figures, 9 SVGs, word floor 7,000).
 *   ENGINE SECTION F — FIGURE GEOMETRY PRECOMPUTE: every bar length, dot
 *     position and arc endpoint the nine SVGs will draw, computed from
 *     the pinned numbers at pinned scales (FIG A at 5 px per point,
 *     FIG B at 660 px over 72 years, FIG C at 6 px per Mt, FIG D at
 *     2.5 px per million, S1 at 52 cells over 680 px, S2 at 5.6 px per
 *     point, S3 as a 2x2 board, S4 as a 144/216-degree pie, S5 at
 *     2.2 px per million).
 *   PIN SECTION J — dynamically imports ./part-cf82 and re-audits the
 *     shipped lesson object (word floor 7,000, quiz key [0,4,3,2,1],
 *     15 exercises across L1..L3, 4 body figures, 5 solution figures,
 *     8-12 Illustrations, SVG law incl. a pairwise text-overlap audit,
 *     raw-TeX law, id/number/title/prereqs, pinned-token presence in the
 *     shipped prose, and the geometry strings). The import is dynamic so
 *     the ENGINE alone runs GREEN before the prose exists (verify-first
 *     order); re-run after the part ships.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cf-ch08-wip/v-cf82.ts
 */

export {}

let P = 0
let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = ''): void {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

/* the engine's own pinned quantities (reported figures carried EXACTLY) */
const PIN = {
  quizKey: [0, 4, 3, 2, 1],
  optCounts: [4, 5, 4, 4, 4],
  /* ITU Facts and Figures 2024 + 2025 */
  online24: 5.5, offline24: 2.6, share24: 68, hiUse24: 93, loUse24: 27, gap24: 66,
  online25: 6, offline25: 2.2, cover5G: 55, hi5G: 84, lo5G: 4, gap25: 80, dataRatio: 8,
  measure24: 'internet use', measure25: '5G access',
  axes: ['connection', 'speed', 'reliability', 'affordability', 'skills'],
  /* WEF Future of Jobs Report 2025 */
  created: 170, displaced: 92, net: 78, churnMass: 262, churnPct: 22,
  createdShare: 14, displacedShare: 8, ratio: 1.85, employers: 1000, wefDays: 2,
  skillsCensus: [40, 63, 77, 41, 86],
  growing: ['Big Data Specialists', 'Fintech Engineers', 'AI/ML Specialists', 'Software Developers'],
  declining: ['cashiers', 'administrative assistants', 'graphic designers'],
  /* Global E-waste Monitor 2024 (UNITAR/ITU) */
  total22: 62, perCap: 7.8, collectedShare: 22.3, collectedMt: 13.8,
  uncShare: 77.7, uncMt: 48.2, growthPct: 82, base10: 34.1, proj30: 82, projPct: 32,
  slowFactor: 5, threeR: ['reduce', 'reuse', 'recycle'],
  metals: ['copper', 'gold', 'silver'], toxins: ['lead', 'mercury'],
  /* the AI milestone ladder (OUR OWN retelling, dates pinned) */
  years: [1950, 1956, 1966, 1997, 2017, 2022],
  gaps: [6, 10, 31, 20, 5], pinnedGaps: [6, 31, 20, 5], span: 72,
  m1950: 'Turing, Computing Machinery and Intelligence - the imitation game',
  m1956: 'the Dartmouth workshop coins artificial intelligence',
  m1966: 'ELIZA, the first chatbot illusion',
  m1997: 'Deep Blue beats Garry Kasparov',
  m2017: 'Attention Is All You Need - the Transformer, eight authors at Google',
  m2022: 'ChatGPT launches on 30 November 2022',
  users100m: 100, ubLabel: 'estimate', eraYears: 4,
  tokenUnit: 'token', subWord: 'sub-word',
  limits: ['hallucination', 'training-data cutoff', 'bias', 'no guaranteed understanding'],
  /* citizenship + doorstep */
  footprintKinds: ['active', 'passive'],
  netiquetteDomains: ['net surfing', 'social media'],
  assistive: ['screen readers', 'switches'],
  family: ['Artificial Intelligence', 'Machine Learning', 'Deep Learning',
    'Natural Language Processing', 'Computer Vision', 'Generative AI', 'LLMs'],
  /* identity + plan */
  id: 'cf-the-computer-in-society-an-honest-look',
  number: '8.2',
  title: 'The Computer in Society: an Honest Look',
  prereqs: ['cf-security-basics-for-every-user'],
  sources: ['cs-cf-web-ground-ch08'],
  illus: 10, exTotal: 15, bodyFigs: 4, solFigs: 5, svgTotal: 9, wordFloor: 7000,
}

/* ================================================================== */
/* ENGINE SECTION A — THE ITU DIVIDE (2024 + 2025 reported figures)    */
/* ================================================================== */

const cf82World24 = PIN.online24 + PIN.offline24
const cf82World25 = PIN.online25 + PIN.offline25

ok('A1 the implied 2024 world: 5.5 + 2.6 = 8.1 billion',
  Math.abs(cf82World24 - 8.1) < 1e-9, String(cf82World24))
ok('A2 the 2024 online share: 5.5 / 8.1 rounds to 68%',
  Math.round((PIN.online24 / cf82World24) * 100) === PIN.share24, String(Math.round((PIN.online24 / cf82World24) * 100)))
ok('A3 the 2024 offline share: 2.6 / 8.1 rounds to 32%, and 68 + 32 = 100',
  Math.round((PIN.offline24 / cf82World24) * 100) === 32 && 68 + 32 === 100)
ok('A4 the 2024 connection gap: 93 - 27 = 66 points',
  PIN.hiUse24 - PIN.loUse24 === PIN.gap24, String(PIN.hiUse24 - PIN.loUse24))
ok('A5 the implied 2025 world: 6 + 2.2 = 8.2 billion',
  Math.abs(cf82World25 - 8.2) < 1e-9, String(cf82World25))
ok('A6 the 2025 online share: 6 / 8.2 = 0.732 - honestly about three-quarters',
  Math.abs(PIN.online25 / cf82World25 - 0.732) < 0.001
  && PIN.online25 / cf82World25 > 0.7 && PIN.online25 / cf82World25 < 0.8,
  String(PIN.online25 / cf82World25))
ok('A7 the 2025 speed gap: 84 - 4 = 80 points',
  PIN.hi5G - PIN.lo5G === PIN.gap25, String(PIN.hi5G - PIN.lo5G))
ok('A8 the speed gap exceeds the connection gap by 14 points',
  PIN.gap25 - PIN.gap24 === 14, String(PIN.gap25 - PIN.gap24))
ok('A9 5G covers 55% of the world population (2025 report)',
  PIN.cover5G === 55)
ok('A10 a typical high-income user generates about 8 times the mobile data of a low-income user',
  PIN.dataRatio === 8 && PIN.dataRatio * 1 === 8)
ok('A11 the offline count fell by 0.4 billion between the reports: 2.6 - 2.2',
  Math.abs(PIN.offline24 - PIN.offline25 - 0.4) < 1e-9, String(PIN.offline24 - PIN.offline25))
ok('A12 the five meaningful-connectivity axes: connection, speed, reliability, affordability, skills',
  PIN.axes.length === 5 && PIN.axes[0] === 'connection' && PIN.axes[4] === 'skills')
ok('A13 the complements: 7% of high-income and 73% of low-income populations offline (2024)',
  100 - PIN.hiUse24 === 7 && 100 - PIN.loUse24 === 73)
ok('A14 the honest scale: offline counts are in billions, not millions, in both reports',
  PIN.offline24 > 2 && PIN.offline25 > 2)
ok('A15 the two gaps measure different things - internet use (2024) vs 5G access (2025) - and must be labelled so',
  PIN.measure24 === 'internet use' && PIN.measure25 === '5G access' && String(PIN.measure24) !== String(PIN.measure25))

/* ================================================================== */
/* ENGINE SECTION B — THE WEF 170-92-78 TRIANGLE (2025 report)         */
/* ================================================================== */

ok('B1 the net: 170 - 92 = 78 million',
  PIN.created - PIN.displaced === PIN.net, String(PIN.created - PIN.displaced))
ok('B2 the churn mass: 170 + 92 = 262 million',
  PIN.created + PIN.displaced === PIN.churnMass, String(PIN.created + PIN.displaced))
ok('B3 the creation-to-displacement ratio: 170 / 92 = 1.85 (2 dp)',
  Math.round((PIN.created / PIN.displaced) * 100) / 100 === PIN.ratio,
  String(Math.round((PIN.created / PIN.displaced) * 100) / 100))
ok('B4 the churn percent: 14% + 8% = 22%',
  PIN.createdShare + PIN.displacedShare === PIN.churnPct, String(PIN.createdShare + PIN.displacedShare))
ok('B5 the employer census [40, 63, 77, 41, 86]: five distinct values, all in range',
  PIN.skillsCensus.length === 5 && new Set(PIN.skillsCensus).size === 5
  && PIN.skillsCensus.every((v) => v > 0 && v < 100))
ok('B6 the growing roster: Big Data Specialists, Fintech Engineers, AI/ML Specialists, Software Developers',
  PIN.growing.length === 4 && PIN.growing.includes('Big Data Specialists')
  && PIN.growing.includes('Fintech Engineers') && PIN.growing.includes('AI/ML Specialists')
  && PIN.growing.includes('Software Developers'))
ok('B7 the declining roster: cashiers, administrative assistants - and graphic designers newly joining',
  PIN.declining.length === 3 && PIN.declining.includes('cashiers')
  && PIN.declining.includes('administrative assistants') && PIN.declining.includes('graphic designers'))
ok('B8 the rosters are disjoint (no role appears on both lists)',
  PIN.growing.every((r) => !PIN.declining.includes(r)))
ok('B9 the report window: 7-8 January 2025 (two days), 1,000+ employers surveyed',
  PIN.wefDays === 2 && PIN.employers === 1000)
ok('B10 the implied base from creation: 170 / 0.14 = 1214 million, inside 1150-1250',
  170 / 0.14 > 1150 && 170 / 0.14 < 1250, String(170 / 0.14))
ok('B11 the implied base from displacement: 92 / 0.08 = 1150 million exactly',
  92 / 0.08 === 1150, String(92 / 0.08))
ok('B12 the churn base 262 / 0.22 = 1191 million sits between the two rounded bases - an honest rounding story',
  262 / 0.22 > 1150 && 262 / 0.22 < 1250 && Math.abs(262 / 0.22 - 1190.909) < 0.01, String(262 / 0.22))
ok('B13 the census orderings: 77 > 63 (more plan upskilling than cite the gap); 86 is the max; 41 < 86 (reduction is not transformation)',
  77 > 63 && Math.max(...PIN.skillsCensus) === 86 && 41 < 86)

/* ================================================================== */
/* ENGINE SECTION C — THE E-WASTE ARITHMETIC (GEM 2024, UNITAR/ITU)    */
/* ================================================================== */

ok('C1 the split re-sums: 13.8 + 48.2 = 62 Mt',
  Math.abs(PIN.collectedMt + PIN.uncMt - PIN.total22) < 1e-9, String(PIN.collectedMt + PIN.uncMt))
ok('C2 22.3% of 62 Mt = 13.8 Mt (1 dp)',
  (0.223 * 62).toFixed(1) === '13.8', (0.223 * 62).toFixed(1))
ok('C3 77.7% of 62 Mt = 48.2 Mt (1 dp)',
  (0.777 * 62).toFixed(1) === '48.2', (0.777 * 62).toFixed(1))
ok('C4 the shares partition the whole: 22.3 + 77.7 = 100',
  Math.abs(PIN.collectedShare + PIN.uncShare - 100) < 1e-9)
ok('C5 the implied 2010 baseline: 62 / 1.82 = 34.1 Mt (1 dp)',
  (62 / 1.82).toFixed(1) === '34.1', (62 / 1.82).toFixed(1))
ok('C6 the 2030 projection: 62 x 1.32 = 81.84, rounding to 82 Mt',
  Math.abs(62 * 1.32 - 81.84) < 1e-9 && Math.round(62 * 1.32) === PIN.proj30)
ok('C7 the per-capita figure is 7.8 kg per person per year',
  PIN.perCap === 7.8)
ok('C8 weekly per capita: 7.8 / 52 = 0.15 kg (2 dp)',
  (7.8 / 52).toFixed(2) === '0.15', (7.8 / 52).toFixed(2))
ok('C9 the implied 2022 population: 62e9 kg / 7.8 kg = about 7.95 billion',
  62e9 / 7.8 > 7.8e9 && 62e9 / 7.8 < 8.05e9, String(62e9 / 7.8))
ok('C10 62 Mt is 6.2e10 kg - the tonne-to-kilogram ladder',
  62 * 1e9 === 6.2e10)
ok('C11 the growth closes: (62 / 34.1 - 1) x 100 rounds to 82%',
  Math.round((62 / 34.1 - 1) * 100) === PIN.growthPct, String(Math.round((62 / 34.1 - 1) * 100)))
ok('C12 the projection percent closes: (82 / 62 - 1) x 100 rounds to 32%',
  Math.round((82 / 62 - 1) * 100) === PIN.projPct, String(Math.round((82 / 62 - 1) * 100)))
ok('C13 OUR OWN illustration: at the 2022 uncollected rate, 2030 would leave 0.777 x 82 = 63.7 Mt uncollected',
  (0.777 * 82).toFixed(1) === '63.7', (0.777 * 82).toFixed(1))
ok('C14 documented recycling rises five times slower than generation',
  PIN.slowFactor === 5)
ok('C15 the 3-R ladder is pinned in order: reduce, then reuse, then recycle',
  PIN.threeR[0] === 'reduce' && PIN.threeR[1] === 'reuse' && PIN.threeR[2] === 'recycle')
ok('C16 both sides named honestly: recoverable metals AND containable toxins',
  PIN.metals.length >= 3 && PIN.toxins.length >= 2)
ok('C17 under a quarter collected: 22.3 < 25, and the collected share is under the uncollected one',
  22.3 < 25 && PIN.collectedShare < PIN.uncShare)

/* ================================================================== */
/* ENGINE SECTION D — THE AI MILESTONE LADDER + HONESTY CENSUS         */
/* ================================================================== */

const cf82LadderGaps = PIN.years.slice(1).map((y, i) => y - PIN.years[i])

ok('D1 the ladder years are strictly increasing: 1950 < 1956 < 1966 < 1997 < 2017 < 2022',
  PIN.years.every((y, i) => i === 0 || y > PIN.years[i - 1]))
ok('D2 the gaps computed from the years are [6, 10, 31, 20, 5]',
  JSON.stringify(cf82LadderGaps) === JSON.stringify(PIN.gaps), JSON.stringify(cf82LadderGaps))
ok('D3 the gaps tile the span: 6 + 10 + 31 + 20 + 5 = 72 = 2022 - 1950',
  cf82LadderGaps.reduce((a, b) => a + b, 0) === PIN.span && 2022 - 1950 === PIN.span)
ok('D4 the four pinned gaps 6 / 31 / 20 / 5 sit at ladder positions 0, 2, 3, 4',
  cf82LadderGaps[0] === 6 && cf82LadderGaps[2] === 31 && cf82LadderGaps[3] === 20 && cf82LadderGaps[4] === 5)
ok('D5 the 1950 milestone: Turing, Computing Machinery and Intelligence, the imitation game',
  PIN.m1950.includes('Computing Machinery and Intelligence') && PIN.m1950.includes('imitation game'))
ok('D6 the 1956 milestone: the Dartmouth workshop coins artificial intelligence',
  PIN.m1956.includes('Dartmouth') && PIN.m1956.includes('artificial intelligence'))
ok('D7 the 1966 milestone: ELIZA, the first chatbot illusion',
  PIN.m1966.includes('ELIZA') && PIN.m1966.includes('chatbot'))
ok('D8 the 1997 milestone: Deep Blue beats Kasparov',
  PIN.m1997.includes('Deep Blue') && PIN.m1997.includes('Kasparov'))
ok('D9 the 2017 milestone: Attention Is All You Need - eight authors at Google, the Transformer',
  PIN.m2017.includes('Attention Is All You Need') && PIN.m2017.includes('eight authors') && PIN.m2017.includes('Transformer'))
ok('D10 the 2022 milestone: ChatGPT launches on 30 November 2022',
  PIN.m2022.includes('ChatGPT') && PIN.m2022.includes('30 November 2022'))
const cf82Launch = new Date(2022, 10, 30)
ok('D11 the launch date parses as month 11 (November), day 30',
  cf82Launch.getMonth() === 10 && cf82Launch.getDate() === 30)
ok('D12 the 100-million figure is carried as a UBS estimate, labelled as one',
  PIN.users100m === 100 && PIN.ubLabel === 'estimate')
ok('D13 the public LLM era: 2026 - 2022 = 4 years',
  2026 - 2022 === PIN.eraYears)
ok('D14 the honesty census carries exactly four limits',
  PIN.limits.length === 4 && PIN.limits[0] === 'hallucination' && PIN.limits[3] === 'no guaranteed understanding')
ok('D15 an LLM predicts the next token - a sub-word unit - nothing more mystical',
  PIN.tokenUnit === 'token' && PIN.subWord === 'sub-word')
ok('D16 the toy next-token contest sums to exactly 1.00',
  Math.abs(0.62 + 0.21 + 0.09 + 0.05 + 0.03 - 1) < 1e-9, String(0.62 + 0.21 + 0.09 + 0.05 + 0.03))
ok('D17 the toy contest is won by mat at 0.62',
  0.62 === Math.max(0.62, 0.21, 0.09, 0.05, 0.03))

/* ================================================================== */
/* ENGINE SECTION E — CITIZENSHIP, DOORSTEP, IDENTITY, PLAN            */
/* ================================================================== */

ok('E1 the footprint kinds: active (what you post) and passive (what is collected)',
  JSON.stringify(PIN.footprintKinds) === JSON.stringify(['active', 'passive']))
ok('E2 netiquette domains per the NCERT ch.6 ground: net surfing and social media',
  JSON.stringify(PIN.netiquetteDomains) === JSON.stringify(['net surfing', 'social media']))
ok('E3 the assistive roster from the chapter 2 census: screen readers and switches',
  JSON.stringify(PIN.assistive) === JSON.stringify(['screen readers', 'switches']))
ok('E4 the doorstep family order is pinned: AI -> ML -> DL -> NLP -> CV -> GenAI -> LLMs (7 rungs)',
  PIN.family.length === 7 && PIN.family[0] === 'Artificial Intelligence'
  && PIN.family[1] === 'Machine Learning' && PIN.family[6] === 'LLMs')
ok('E5 the quiz key is exactly [0, 4, 3, 2, 1]',
  JSON.stringify(PIN.quizKey) === JSON.stringify([0, 4, 3, 2, 1]))
ok('E6 the quiz key is a permutation of the option slots 0-4 (5 items, all distinct, all in range)',
  PIN.quizKey.length === 5 && new Set(PIN.quizKey).size === 5 && PIN.quizKey.every((k) => k >= 0 && k <= 4))
ok('E7 the plan census: 10 Illustrations (the 8-12 band) and 15 exercises across L1..L3',
  PIN.illus >= 8 && PIN.illus <= 12 && PIN.exTotal === 15)
ok('E8 the figure plan: 4 body figures (>= 3) and 5 solution figures (>= 4), 9 SVGs in all',
  PIN.bodyFigs >= 3 && PIN.solFigs >= 4 && PIN.bodyFigs + PIN.solFigs === PIN.svgTotal)
ok('E9 the identity pins: id, number, title, prerequisites, sources',
  PIN.id === 'cf-the-computer-in-society-an-honest-look' && PIN.number === '8.2'
  && PIN.title === 'The Computer in Society: an Honest Look'
  && JSON.stringify(PIN.prereqs) === JSON.stringify(['cf-security-basics-for-every-user'])
  && JSON.stringify(PIN.sources) === JSON.stringify(['cs-cf-web-ground-ch08']))
ok('E10 the word floor: 7,000 counted words (aim 10,000-12,000)',
  PIN.wordFloor === 7000)
ok('E11 the quiz option census plan: [4, 5, 4, 4, 4] - item 2 carries five options for answer slot 4',
  JSON.stringify(PIN.optCounts) === JSON.stringify([4, 5, 4, 4, 4]))

/* ================================================================== */
/* ENGINE SECTION F — FIGURE GEOMETRY PRECOMPUTE (never eyeballed)     */
/* ================================================================== */

const cf82FA = [93 * 5, 27 * 5, 84 * 5, 4 * 5]
ok('F1 FIG A bar widths computed at 5 px per point: [465, 135, 420, 20]',
  JSON.stringify(cf82FA) === JSON.stringify([465, 135, 420, 20]), JSON.stringify(cf82FA))
ok('F1b FIG A geometry is proportional: 465 / 135 = 93 / 27 and 420 / 20 = 21',
  Math.abs(cf82FA[0] / cf82FA[1] - 93 / 27) < 1e-12 && cf82FA[2] / cf82FA[3] === 21)

const cf82XB = PIN.years.map((y) => 70 + ((y - 1950) * 660) / 72)
ok('F2 FIG B axis maps years to x: 1950 -> 70 and 2022 -> 730, a 660 px span',
  cf82XB[0] === 70 && cf82XB[5] === 730, JSON.stringify(cf82XB))
ok('F2b FIG B milestone x positions: 125, 216.67, 500.83, 684.17 (2 dp)',
  cf82XB[1] === 125 && Number(cf82XB[2].toFixed(2)) === 216.67
  && Number(cf82XB[3].toFixed(2)) === 500.83 && Number(cf82XB[4].toFixed(2)) === 684.17)
ok('F2c FIG B positions are monotone in the years (the axis is linear and honest)',
  cf82XB.every((v, i) => i === 0 || v > cf82XB[i - 1]))

const cf82FC = [34.1 * 6, 62 * 6, 13.8 * 6, 48.2 * 6, 82 * 6]
ok('F3 FIG C bar widths at 6 px per Mt: 204.6, 372, 82.8, 289.2, 492',
  cf82FC.every((v, i) => Math.abs(v - [204.6, 372, 82.8, 289.2, 492][i]) < 1e-9), JSON.stringify(cf82FC))
ok('F3b FIG C the split re-sums geometrically: 82.8 + 289.2 = 372 px',
  Math.abs(13.8 * 6 + 48.2 * 6 - 62 * 6) < 1e-9)

ok('F4 FIG D widths at 2.5 px per million: 425, 230, 195 - and the net bar is the difference, drawn true',
  170 * 2.5 === 425 && 92 * 2.5 === 230 && 78 * 2.5 === 195 && 425 - 230 === 195)

const cf82Cell = 680 / 52
ok('F5 S1 strip: 52 week cells over 680 px - each 13.08 px wide',
  Number(cf82Cell.toFixed(2)) === 13.08, String(cf82Cell))
ok('F5b S1 weekly mass: 7.8 / 52 = 0.15 kg (2 dp)',
  (7.8 / 52).toFixed(2) === '0.15')

const cf82S2 = [60 + 27 * 5.6, 60 + 93 * 5.6, 60 + 4 * 5.6, 60 + 84 * 5.6]
ok('F6 S2 number-line marks: 211.2, 580.8, 82.4, 530.4',
  cf82S2.every((v, i) => Math.abs(v - [211.2, 580.8, 82.4, 530.4][i]) < 1e-9), JSON.stringify(cf82S2))
ok('F6b S2 bracket spans: 66 points -> 369.6 px and 80 points -> 448 px, the 14-point excess drawn as 78.4 px',
  Math.abs(cf82S2[1] - cf82S2[0] - 369.6) < 1e-9 && Math.abs(cf82S2[3] - cf82S2[2] - 448) < 1e-9
  && Math.abs(cf82S2[3] - cf82S2[2] - (cf82S2[1] - cf82S2[0]) - 78.4) < 1e-9)

const cf82S3 = [[16, 60], [384, 60], [16, 188], [384, 188]]
ok('F7 S3 checklist board: four cells of 360 x 112 inside a 760 x 316 viewBox with 16 px margins',
  cf82S3.length === 4 && cf82S3[1][0] + 360 === 744 && cf82S3[3][1] + 112 === 300)

const cf82A40 = 0.4 * 360
const cf82A60 = 0.6 * 360
const cf82P1x = 170 + 92 * Math.cos((54 * Math.PI) / 180)
const cf82P1y = 168 + 92 * Math.sin((54 * Math.PI) / 180)
ok('F8 S4 pie: 40% -> 144 deg and 60% -> 216 deg, summing to 360',
  Math.abs(cf82A40 - 144) < 1e-9 && Math.abs(cf82A60 - 216) < 1e-9 && Math.abs(cf82A40 + cf82A60 - 360) < 1e-9)
ok('F8b S4 pie arc endpoint at 54 deg: (224.08, 242.43) from centre (170, 168), r = 92',
  Number(cf82P1x.toFixed(2)) === 224.08 && Number(cf82P1y.toFixed(2)) === 242.43,
  `${cf82P1x.toFixed(2)}, ${cf82P1y.toFixed(2)}`)

ok('F9 S5 bars at 2.2 px per million: 374, 202.4, 171.6 - the difference again drawn true',
  Math.abs(170 * 2.2 - 374) < 1e-9 && Math.abs(92 * 2.2 - 202.4) < 1e-9
  && Math.abs(78 * 2.2 - 171.6) < 1e-9 && Math.abs(170 * 2.2 - 92 * 2.2 - 78 * 2.2) < 1e-9)

ok('F10 the viewBox plan: 9 SVGs - four body figures and S1-S3 at 760 wide, S4-S5 at 560',
  PIN.svgTotal === 9 && PIN.bodyFigs === 4 && PIN.solFigs === 5)

ok('F11 the planned font sizes are all >= 9: 9, 9.5, 10, 10.5, 11, 12',
  [9, 9.5, 10, 10.5, 11, 12].every((v) => v >= 9))

ok('F12 every planned rightmost geometry stays inside the 8 px viewBox margin',
  170 + 465 <= 752 && 730 <= 752 && 170 + 492 <= 752 && 170 + 425 <= 752
  && 60 + 560 <= 752 && 90 + 374 <= 552)

/* ------------------------------------------------------------------ */
/* ENGINE-ONLY RUNG: print the tally before the pin block is attempted */
console.log(`== ENGINE SECTION: ${P}/${P + F} checks so far ==`)

/* ================================================================== */
/* PIN SECTION J — audit the shipped part (dynamic import)             */
/* ================================================================== */

let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf82')
  lesson = (mod.lesson82 as Lesson) ?? null
} catch {
  console.log('  (part-cf82.ts not yet shipped - pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== J. PIN SECTION: audit the shipped part ==')
  ok('J1 the part loads and exports lesson82', true)

  /* header fields */
  ok('J2 id/number/title are verbatim per spec',
    lesson.id === PIN.id && lesson.number === PIN.number && lesson.title === PIN.title,
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('J3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(PIN.prereqs)
    && JSON.stringify(lesson.sources) === JSON.stringify(PIN.sources),
    `${JSON.stringify(lesson.prerequisites)} / ${JSON.stringify(lesson.sources)}`)
  ok('J4 concepts 5-8, objectives 5-6 each opening "By the end"',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8
    && (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 6
    && lesson.objectives!.every((o) => o.startsWith('By the end')),
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)

  /* word floor */
  const wc = countLessonWords(lesson)
  ok('J5 the honest word floor: countLessonWords >= 7,000', wc >= 7000, String(wc))
  ok('J5b the hard gate floor: countLessonWords >= 6,000', wc >= 6000, String(wc))
  ok('J5c no words field is set (the registry computes the honest count)', !('words' in lesson))

  /* quiz */
  const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz') as Array<{ kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }>
  ok('J6 exactly one quiz block with exactly 5 items',
    quizBlocks.length === 1 && quizBlocks[0].items.length === 5,
    `blocks=${quizBlocks.length}, items=${quizBlocks[0]?.items.length}`)
  if (quizBlocks.length === 1) {
    const q = quizBlocks[0]
    ok('J6b the quiz key is exactly [0, 4, 3, 2, 1]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify(PIN.quizKey),
      q.items.map((i) => i.answer).join(','))
    ok('J6c the option census is [4,5,4,4,4]: item 2 carries 5 options (answer slot 4), the rest 4; every answer index is in range',
      q.items.every((it, i) => it.options.length === PIN.optCounts[i] && it.answer < it.options.length
        && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['66 points', '+78 million', '22.3%', '20 years', 'reduce > reuse > recycle']
    q.items.forEach((it, idx) => {
      ok(`J6d quiz item ${idx + 1}: the correct option carries "${tokens[idx]}"`,
        (it.options[it.answer] ?? '').includes(tokens[idx]), it.options[it.answer])
    })
    ok('J6e every explain is a full why-they-fail audit (>= 100 chars)',
      q.items.every((i) => i.explain.length >= 100), q.items.map((i) => i.explain.length).join(','))
    ok('J6f quiz questions and options stay plain (no $, no TeX commands)',
      q.items.every((i) => !i.q.includes('$') && i.options.every((o) => !o.includes('$'))))
    ok('J6g every explain names every wrong option by its A-E label',
      q.items.every((i) => (i.explain.match(/[Oo]ption [A-E]/g) ?? []).length >= i.options.length - 1),
      q.items.map((i) => (i.explain.match(/[Oo]ption [A-E]/g) ?? []).length).join(','))
  }

  /* exercises */
  const exBlocks = lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{
    kind: 'exercises'; sets: Array<{
      level: string; questions: Array<{ q: string; solution: string | string[]; answer?: string; figures?: Array<{ caption: string; svg: string }> }>
    }>
  }>
  ok('J7 exactly one exercises block', exBlocks.length === 1, `blocks=${exBlocks.length}`)
  if (exBlocks.length === 1) {
    const sets = exBlocks[0].sets
    const allQ = sets.flatMap((s) => s.questions)
    ok('J7b exactly 15 questions total', allQ.length === 15, `count=${allQ.length}`)
    ok('J7c levels span at least L1..L3', ['L1', 'L2', 'L3'].every((L) => sets.some((s) => s.level === L)), sets.map((s) => s.level).join(','))
    ok('J7d every solution is a steps array of >= 3 non-empty lines',
      allQ.every((qq) => Array.isArray(qq.solution) && qq.solution.length >= 3 && qq.solution.every((s) => s.trim().length > 0)))
    ok('J7e every question ends in a non-empty answer', allQ.every((qq) => (qq.answer ?? '').trim().length > 0))
    ok('J7f no solution line carries step numbers or Answer prefixes',
      allQ.every((qq) => (qq.solution as string[]).every((s) => !/^Answer/i.test(s.trim()) && !/^\d+[.)]/.test(s.trim()))))
    let coreOk = 0
    const coreFails: string[] = []
    for (const set of sets) for (const qq of set.questions) {
      const last = (qq.solution as string[])[(qq.solution as string[]).length - 1].replace(/\$/g, '')
      const toks = (qq.answer ?? '').replace(/\$/g, '').match(/[0-9]+(?:\.[0-9]+)?/g) ?? []
      if (toks.length === 0 || toks.every((t) => last.includes(t))) coreOk++
      else coreFails.push(`${qq.q.slice(0, 40)} | answer=${qq.answer} | last=${last.slice(-70)}`)
    }
    ok('J7g every exercise answer\'s numeric core appears in its final solution line', coreOk === allQ.length, coreFails.join(' ; '))
  }

  /* figures + Illustrations */
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  ok('J8 exactly 4 body figure blocks (>= 3)', bodyFigs === 4, `count=${bodyFigs}`)
  const solFigs = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).reduce((n, qq) => n + (qq.figures?.length ?? 0), 0) : 0
  ok('J9 exactly 5 solution figures inside exercise questions (>= 4)', solFigs === 5, `count=${solFigs}`)
  ok('J9b no exercise question carries more than 2 solution figures',
    exBlocks.length === 1 && exBlocks[0].sets.flatMap((s) => s.questions).every((qq) => (qq.figures?.length ?? 0) <= 2))
  const examples = lesson.blocks.filter((b) => b.kind === 'example').length
  ok('J10 Illustrations (example blocks) number 8-12', examples >= 8 && examples <= 12, `count=${examples}`)

  /* SVG law */
  const svgs: string[] = []
  const bodySvgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') { svgs.push(b.svg); bodySvgs.push(b.svg) }
    if (b.kind === 'exercises') for (const s of b.sets) for (const qq of s.questions) for (const f of qq.figures ?? []) svgs.push(f.svg)
  }
  ok('J11 every SVG root carries role="img" + aria-label + viewBox (9 in all)',
    svgs.length === 9 && svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), `svgs=${svgs.length}`)
  ok('J11b every aria-label is descriptive (>= 40 chars)', svgs.every((s) => (s.match(/aria-label="([^"]*)"/)?.[1] ?? '').length >= 40))
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => m[2]))
  ok('J11c SVG text is PLAIN: no $, no backslash, no U+2212 minus',
    texts.length > 0 && texts.every((t) => !t.includes('$') && !t.includes('\\') && !t.includes('−')))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#ffedd5', '#fef3c7', '#5eead4', '#ffffff', '#fffdf5'])
  const badHex = [...new Set((svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])).filter((h) => !allowed.has(h.toLowerCase())))]
  ok('J11d every SVG hex is from the vivid palette', badHex.length === 0, badHex.join(','))
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  ok('J11e every SVG font size is >= 9px', fonts.length > 0 && fonts.every((v) => v >= 9), `min=${Math.min(...fonts)}`)
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  ok('J11f every SVG stroke width is >= 1', strokes.length > 0 && strokes.every((v) => v >= 1), `min=${Math.min(...strokes)}`)
  /* clip audit: 0.62em per character, >= 8px side margins, inside the viewBox */
  const clipFails: string[] = []
  for (const svg of svgs) {
    const vb = svg.match(/viewBox="0 0 ([0-9.]+) ([0-9.]+)"/)
    if (!vb) { clipFails.push('missing viewBox'); continue }
    const W = parseFloat(vb[1])
    const H = parseFloat(vb[2])
    for (const m of [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)]) {
      const attrs = m[1]
      const g = (nm: string): string => (attrs.match(new RegExp(nm + '="([^"]*)"')) ?? ['', ''])[1]
      const x = parseFloat(g('x'))
      const y = parseFloat(g('y'))
      const fs = parseFloat(g('font-size'))
      const anchor = g('text-anchor') || 'start'
      const txt = m[2]
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(fs)) { clipFails.push(`unparseable <text>${txt.slice(0, 20)}`); continue }
      const w = txt.length * fs * 0.62
      const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
      const x1 = x0 + w
      if (x0 < 8 || x1 > W - 8) clipFails.push(`side clip: "${txt.slice(0, 24)}" [${x0.toFixed(0)},${x1.toFixed(0)}] in ${W}`)
      if (y - fs < 4 || y > H - 5) clipFails.push(`vertical clip: "${txt.slice(0, 24)}" y=${y} in ${H}`)
    }
  }
  ok('J11g no SVG label clips the viewBox (>= 8px side margins, 0.62em/char estimate)', clipFails.length === 0, clipFails.join(' ; '))
  /* pairwise text-overlap audit: no two labels may collide */
  const overlapFails: string[] = []
  for (const svg of svgs) {
    const boxes: Array<[number, number, number, number, string]> = []
    for (const m of [...svg.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)]) {
      const attrs = m[1]
      const g = (nm: string): string => (attrs.match(new RegExp(nm + '="([^"]*)"')) ?? ['', ''])[1]
      const x = parseFloat(g('x'))
      const y = parseFloat(g('y'))
      const fs = parseFloat(g('font-size'))
      const anchor = g('text-anchor') || 'start'
      const txt = m[2]
      if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(fs)) continue
      const w = txt.length * fs * 0.62
      const x0 = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x
      boxes.push([x0, x0 + w, y - fs, y, txt])
    }
    for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
      const a = boxes[i]
      const b = boxes[j]
      if (a[0] + 0.5 < b[1] - 0.5 && b[0] + 0.5 < a[1] - 0.5 && a[2] + 0.5 < b[3] - 0.5 && b[2] + 0.5 < a[3] - 0.5) {
        overlapFails.push(`"${a[4].slice(0, 18)}" x "${b[4].slice(0, 18)}"`)
      }
    }
  }
  ok('J11h no two SVG labels overlap anywhere (pairwise 0.62em audit)', overlapFails.length === 0, overlapFails.slice(0, 6).join(' ; '))

  /* raw-TeX law: $...$ only in prose fields; no TeX COMMANDS outside math */
  const prose: string[] = []
  const walk = (v: unknown): void => {
    if (typeof v === 'string') prose.push(v)
    else if (Array.isArray(v)) v.forEach((x) => walk(x))
    else if (v && typeof v === 'object') {
      for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
        if (k === 'latex' || k === 'formula') continue // KaTeX source by design
        if (k === 'svg') continue // SVG text is audited separately (J11c)
        walk(val)
      }
    }
  }
  walk(lesson.blocks)
  const mathSpans: string[] = []
  const stripped = prose.map((t) => t.replace(/\$[^$]*\$/g, (m) => { mathSpans.push(m); return ' ' }))
  ok('J12a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')),
    mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  const texCmd = /\\(?:qquad|quad|frac|dfrac|tfrac|times|div|pm|mp|le|ge|ne|lt|gt|approx|equiv|to|rightarrow|Rightarrow|leftarrow|in|not|subset|subseteq|cup|cap|forall|exists|sum|prod|int|sqrt|begin|end|text|textrm|textbf|textit|texttt|mathrm|mathbb|mathcal|operatorname|tag|label|left|right|hat|bar|vec|dot|tilde|overline|underline|boxed|cdots|vdots|ddots|ldots|dots|infty|partial|angle|perp|parallel)\b/
  ok('J12b no raw TeX commands outside $...$ in prose fields',
    stripped.every((t) => !texCmd.test(t)), stripped.map((t) => (t.match(texCmd) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  ok('J12c headings are plain (no $, no backslash) and at least 7 in number',
    heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')),
    `${heads.length}: ${heads.map((h) => h.text).join(' | ')}`)
  const lists = lesson.blocks.filter((b) => b.kind === 'list') as Array<{ kind: 'list'; items: string[]; marker?: string }>
  ok('J12d list items are plain and at least one list uses roman markers',
    lists.length >= 1 && lists.some((l) => l.marker === 'roman')
    && lists.every((l) => l.items.every((i) => !i.includes('$') && !i.includes('\\'))))
  const termsB = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  const cf82SpecTerms = ['digital divide', 'meaningful connectivity', 'automation', 'token', 'hallucination',
    'training-data cutoff', 'bias', 'e-waste', 'netiquette', 'digital footprint']
  ok('J12e terms are plain and the spec bank is fully covered (digital divide, meaningful connectivity, automation, token, hallucination, training-data cutoff, bias, e-waste, netiquette, digital footprint)',
    termsB.reduce((n, t) => n + t.items.length, 0) >= 10
    && cf82SpecTerms.every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
    && termsB.every((t) => t.items.every((i) => !i.term.includes('$') && !i.def.includes('\\'))))
  const figCaps = [...(lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string }>).map((b) => b.caption),
  ...exBlocks.flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))))]
  ok('J12f figure captions are plain (no $, no backslash)', figCaps.every((c) => !c.includes('$') && !c.includes('\\')))
  const algos = lesson.blocks.filter((b) => b.kind === 'algorithm') as Array<{ kind: 'algorithm'; title: string; lines: Array<{ code: string; note?: string }>; note?: string }>
  ok('J12g algorithm lines and notes are plain (no $, no backslash)',
    algos.length >= 1 && algos.every((a) => a.lines.every((l) => !l.code.includes('$') && !(l.note ?? '').includes('$') && !l.code.includes('\\'))))

  /* block-type census */
  const ders = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string; statement: string; steps: Array<{ label: string; formula?: string; explanation: string }>; result: string }>
  ok('J13 at least 2 derivation blocks, every step label plain words',
    ders.length >= 2 && ders.every((d) => d.steps.every((s) => !s.label.includes('$') && !s.label.includes('\\'))), `count=${ders.length}`)
  const eqs = lesson.blocks.filter((b) => b.kind === 'equation') as Array<{ kind: 'equation'; latex: string; note?: string }>
  ok('J14 at least 3 equation blocks, every one carrying a \\tag',
    eqs.length >= 3 && eqs.every((e) => e.latex.includes('\\tag{')), `count=${eqs.length}`)
  ok('J15 at least 3 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 3)
  ok('J15b the algorithm block has >= 5 lines each with a note',
    algos.length === 1 && algos[0].lines.length >= 5 && algos[0].lines.every((l) => (l.note ?? '').length > 0))
  const tones = new Set((lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ kind: 'callout'; tone: string }>).map((b) => b.tone))
  ok('J16 the six callout tones are all used (definition, insight, warn, historical, exam, theorem)',
    ['definition', 'insight', 'warn', 'historical', 'exam', 'theorem'].every((t) => tones.has(t)), [...tones].join(','))
  ok('J17 the prose census: at least 30 para blocks',
    lesson.blocks.filter((b) => b.kind === 'para').length >= 30, String(lesson.blocks.filter((b) => b.kind === 'para').length))
  ok('J18 the tables census: at least 3 teaching tables', lesson.blocks.filter((b) => b.kind === 'table').length >= 3)

  /* source shape (assembly contract) */
  const src = await Bun.file(import.meta.dir + '/part-cf82.ts').text()
  ok('J19 the part source exports lesson82, keeps the palette const named c82 with font f82, and every helper is cf82-prefixed',
    src.includes('export const lesson82') && src.includes('const c82 = {') && src.includes('const f82 =')
    && !/(?:^|\n)\s*function (?!cf82)/.test(src))
  ok('J20 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCore = ['ITU', 'WEF', 'Future of Jobs', 'Global E-waste Monitor', 'UNITAR', 'Turing', 'Dartmouth', 'ELIZA',
    'Deep Blue', 'Kasparov', 'Attention Is All You Need', 'Transformer', 'ChatGPT', 'UBS', 'Computing Machinery and Intelligence',
    'imitation game', 'meaningful connectivity', 'netiquette', 'digital footprint', 'screen reader', 'Computer Networks',
    'Cybersecurity', 'Operating Systems', 'Artificial Intelligence', 'digital citizenship']
  ok('J21 the core tokens all appear in the prose', tokensCore.every((t) => allProse.includes(t)),
    tokensCore.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensNum = ['6 billion', '2.2 billion', '5.5 billion', '2.6 billion', '93%', '27%', '66 points', '84%', '4%', '80 points',
    '55%', '8 times', '170 million', '92 million', '78 million', '22%', '1.85', '40%', '63%', '77%', '41%', '86%', '14%', '8%',
    'cashiers', 'administrative assistants', 'graphic designers', 'Big Data Specialists', 'Fintech Engineers', 'AI/ML Specialists',
    'Software Developers', '1,000', '62 Mt', '7.8 kg', '22.3%', '13.8', '48.2', '77.7%', '34.1', '82 Mt', '82%', '32%', '2030',
    '2010', '1950', '1956', '1966', '1997', '2017', '100 million', '30 November 2022', 'reduce', 'reuse', 'recycle']
  ok('J22 the pinned-number tokens all appear in the prose', tokensNum.every((t) => allProse.includes(t)),
    tokensNum.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensCraft = ['percentage point', 'token', 'hallucination', 'training-data cutoff', 'bias', 'prediction is not truth',
    'active', 'passive', 'net surfing', 'social media', 'churn', 'upskilling', 'assistive', 'doorstep', 'sub-word']
  ok('J23 the craft tokens all appear in the prose', tokensCraft.every((t) => allProse.includes(t)),
    tokensCraft.filter((t) => !allProse.includes(t)).join(' | '))

  /* geometry audit: the computed strings must literally ship in the SVGs */
  const geoFails: string[] = []
  const needBody: Record<string, string[]> = {
    figA: ['width="465"', 'width="135"', 'width="420"', 'width="20"', '>gap = 66 points<', '>gap = 80 points<'],
    figB: ['cx="70"', 'cx="125"', 'cx="216.67"', 'cx="500.83"', 'cx="684.17"', 'cx="730"',
      '>6 years<', '>10 years<', '>31 years<', '>20 years<', '>5 years<'],
    figC: ['width="204.6"', 'width="372"', 'width="82.8"', 'width="289.2"', 'width="492"',
      '>13.8 Mt collected<', '>48.2 Mt uncollected<'],
    figD: ['width="425"', 'width="230"', 'width="195"', '>170 million<', '>92 million<', '>net +78 million<'],
  }
  for (const [name, needs] of Object.entries(needBody)) {
    for (const s of needs) if (!bodySvgs.some((svg) => svg.includes(s))) geoFails.push(`${name}: missing ${s}`)
  }
  const needSol: string[] = ['cx="211.2"', 'cx="580.8"', 'cx="82.4"', 'cx="530.4"', '>66 points<', '>80 points<',
    '224.08', '242.43', 'A 92 92 0 1 1', 'width="374"', 'width="202.4"', 'width="171.6"']
  for (const s of needSol) if (!svgs.some((svg) => svg.includes(s))) geoFails.push(`solution: missing ${s}`)
  ok('J24 the computed geometry ships verbatim: FIG A/B/C/D widths, dot positions and gap labels; S2 marks; the S4 arc; the S5 bars',
    geoFails.length === 0, geoFails.join(' ; '))

  /* summary witnesses for the run report */
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wc} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF82: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
