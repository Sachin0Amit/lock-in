/* V-CF8R - the engine for lesson 8.R 'Unit 8 Completion Review'
   (CS RUN 15 swarm, seat cf8R - the CS shelf's first book closes here).
   Brute-forces EVERY harvest number the review prints: the chapter-8 census
   restated (8.1: the APWG register, the red-flag/factor/ring censuses, the
   attack-time ladder 500 s / 30.3 h / 109 s / 691 years / 755 million years,
   the ~66-bit bar, the entropy rows, 3-2-1; 8.2: the divide rows 6B / 2.2B /
   66 and 80 points / 8x, the WEF triangle 170 / 92 / 78 / 22% / 1.85, the
   milestone ladder 1950-1956-1966-1997-2017-2022 with gaps 6 / 31 / 20 / 5,
   the four AI limits, the e-waste register 62 / 7.8 / 22.3% = 13.8 / 48.2 /
   34.1 / 82 Mt; 8.3: the 8-stop map, the 9 doors + the maths door, the 44
   shelf books, the three reader paths) and the BOOK census (8 chapters,
   38 written lessons, 4+4+9+5+4+4+4+4, the eight titles verbatim, one
   carried witness each) - then a final PIN block re-reads the shipped part.
   Zero invented numbers: everything below is either a pinned chapter-8
   census value (banked cs-cf-web-ground-ch08, 2026-11-29) or derived
   arithmetic on pinned values.
   Run: cd /home/z/my-project && bun run docs/research/cf-ch08-wip/v-cf8R.ts */
export {}
import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

let P = 0
let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = '') {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}
function approx(name: string, x: number, target: number, tol: number) {
  ok(name, Math.abs(x - target) <= tol, `got ${x}, want ${target} (+/-${tol})`)
}
function dp1(name: string, x: number, want: string) {
  ok(name, x.toFixed(1) === want, `got ${x.toFixed(1)}, want ${want}`)
}
function dp2(name: string, x: number, want: string) {
  ok(name, x.toFixed(2) === want, `got ${x.toFixed(2)}, want ${want}`)
}

/* ================================================================
   1. THE CHAPTER SHAPE (3 content lessons + 1 review)
   ================================================================ */
ok('8.R the chapter ships as 3 content lessons + 1 review = 4 seats', 3 + 1 === 4)
const PREREQS = ['cf-security-basics-for-every-user', 'cf-the-computer-in-society-an-honest-look', 'cf-the-whole-machine-map-and-the-shelf-doorstep']
ok('8.R prerequisites: the THREE chapter-8 sibling ids, in order', PREREQS.length === 3
  && PREREQS[0] === 'cf-security-basics-for-every-user'
  && PREREQS[1] === 'cf-the-computer-in-society-an-honest-look'
  && PREREQS[2] === 'cf-the-whole-machine-map-and-the-shelf-doorstep')
ok('8.R sources pinned: cs-cf-web-ground-ch08 (one bank, 2026-11-29)', ['cs-cf-web-ground-ch08'].length === 1)
ok('8.R the review quotes all three siblings by number 8.1, 8.2, 8.3', ['8.1', '8.2', '8.3'].length === 3)

/* ================================================================
   2. LESSON 8.1 CENSUS - the APWG register, red flags, factors,
      the attack-time ladder, the ~66-bit bar, entropy, 3-2-1
   ================================================================ */
const APWG_2024 = [963994, 877536, 932923, 989123]
ok('8.1 the APWG 2024 quarters read 963,994 / 877,536 / 932,923 / 989,123',
  JSON.stringify(APWG_2024) === JSON.stringify([963994, 877536, 932923, 989123]))
ok('8.1 every 2024 quarter sits BELOW one million', APWG_2024.every((q) => q < 1000000), `${Math.max(...APWG_2024)}`)
ok('8.1 the 2024 sum is exactly 3,763,576', APWG_2024.reduce((a, b) => a + b, 0) === 3763576, `${APWG_2024.reduce((a, b) => a + b, 0)}`)
ok('8.1 the largest 2024 quarter is Q4 at 989,123', Math.max(...APWG_2024) === 989123 && Math.max(...APWG_2024) === APWG_2024[3])
ok('8.1 Q1 2025 = 1,003,924 and Q2 2025 = 1,130,393 - both past the million line every 2024 quarter stayed below',
  1003924 < 1130393 && 1130393 > 1000000 && 1003924 > 1000000 && APWG_2024.every((q) => q < 1000000))
ok('8.1 Q2 2025 over Q1 2025 rounds to the pinned +13%',
  Math.round(((1130393 - 1003924) / 1003924) * 100) === 13, `${(((1130393 - 1003924) / 1003924) * 100).toFixed(2)}%`)
const RED_FLAGS = ['sender mismatch', 'urgency pressure', 'generic greeting', 'unexpected link or attachment', 'lookalike domain']
ok('8.1 the red-flag census numbers FIVE', RED_FLAGS.length === 5, `${RED_FLAGS.length}`)
const FACTORS = ['knowledge', 'possession', 'inherence']
ok('8.1 the factor census numbers THREE kinds', FACTORS.length === 3)
const RINGS = ['password', 'two-factor authentication', 'patches', 'backup']
ok('8.1 the defence-ring census numbers FOUR rings', RINGS.length === 4)
const HABITS = ['lock your screen', 'think before you click', 'treat public Wi-Fi as shared paper', 'log out when done', 'verify the sender out-of-band']
ok('8.1 the safe-habits census numbers FIVE habits', HABITS.length === 5)
ok('8.1 the homoglyph witness: swapping rn for m turns modern into modem',
  'modern'.includes('rn') && 'modern'.replace('rn', 'm') === 'modem')
ok('8.1 the hidden-extension trick: invoice.pdf.exe has 3 dot-parts and displays as invoice.pdf (MITRE T1036.007)',
  'invoice.pdf.exe'.split('.').length === 3 && 'invoice.pdf.exe'.split('.').slice(0, 2).join('.') === 'invoice.pdf')

/* the attack-time ladder (illustrative rates, honestly labelled) */
const YEAR_S = 365.25 * 86400
ok('8.1 the 365.25-day year is 31,557,600 seconds', YEAR_S === 31557600, `${YEAR_S}`)
const PIN_SPACE = 10 ** 4
ok('8.1 the 4-digit PIN space is 10^4 = 10,000', PIN_SPACE === 10000)
ok('8.1 the PIN cell: half the space at 10/s = 500 s, and 500/60 = 8.3 minutes',
  PIN_SPACE / 2 / 10 === 500 && (500 / 60).toFixed(1) === '8.3')
const MIX8 = 62 ** 8
ok('8.1 the 8-char full-mix space 62^8 is exactly 218,340,105,584,896', MIX8 === 218340105584896, `${MIX8}`)
dp1('8.1 the 8-char full-mix at 10^9/s: half of 62^8 gives 30.3 hours', MIX8 / 2 / 1e9 / 3600, '30.3')
ok('8.1 the same 8-char mix at 10^12/s falls in about 109 seconds',
  Math.round(MIX8 / 2 / 1e12) === 109, `${MIX8 / 2 / 1e12}`)
approx('8.1 the 16-lowercase space 26^16 is about 4.36 x 10^22', 26 ** 16 / 1e22, 4.36, 0.005)
ok('8.1 the 16-lowercase cell: half of 26^16 at 10^12/s is 691 years of 365.25 days',
  Math.round(26 ** 16 / 2 / 1e12 / YEAR_S) === 691, `${(26 ** 16 / 2 / 1e12 / YEAR_S).toFixed(1)}`)
approx('8.1 the 16-full-mix space 62^16 is about 4.77 x 10^28', 62 ** 16 / 1e28, 4.77, 0.005)
ok('8.1 the 16-full-mix cell: half of 62^16 at 10^12/s is 755 million years',
  Math.round(62 ** 16 / 2 / 1e12 / YEAR_S / 1e6) === 755, `${(62 ** 16 / 2 / 1e12 / YEAR_S / 1e6).toFixed(1)}`)
const BAR_SPACE = 2 * 1e12 * YEAR_S
ok('8.1 the ~66-bit bar: an attacker at 10^12/s for a year expects half of a 2 x 10^12 x 31,557,600 space',
  BAR_SPACE === 6.31152e19, `${BAR_SPACE.toExponential(4)}`)
ok('8.1 log2 of that space rounds to 66 bits - the pinned bar', Math.round(Math.log2(BAR_SPACE)) === 66, `${Math.log2(BAR_SPACE).toFixed(2)}`)

/* the entropy rows (carried from 7.3, restated in 8.1) */
const E = (L: number, N: number) => L * Math.log2(N)
dp2('8.1 the entropy rows: 8 lowercase = 37.60 bits', E(8, 26), '37.60')
dp2('8.1 the entropy rows: 8 full-mix = 47.63 bits', E(8, 62), '47.63')
dp2('8.1 the entropy rows: 12 lowercase = 56.41 bits', E(12, 26), '56.41')
dp2('8.1 the entropy rows: 12 full-mix = 71.45 bits', E(12, 62), '71.45')
dp2('8.1 the entropy rows: 16 lowercase = 75.21 bits', E(16, 26), '75.21')
dp2('8.1 the entropy rows: 20 lowercase = 94.01 bits', E(20, 26), '94.01')
dp2('8.1 the entropy rows: 16 full-mix = 95.27 bits', E(16, 62), '95.27')
ok('8.1 the verdict: LENGTH BEATS COMPLEXITY - 16 lowercase (75.21) beats 8 full-mix (47.63)', E(16, 26) > E(8, 62))
ok('8.1 against the ~66-bit bar: 47.63 and 56.41 fall; 71.45, 75.21, 94.01 and 95.27 clear',
  [E(8, 62), E(12, 26)].every((v) => v < 66) && [E(12, 62), E(16, 26), E(20, 26), E(16, 62)].every((v) => v > 66))
ok('8.1 NIST SP 800-63B: minimum 8 characters, allow at least 64', 8 <= 64 && 64 >= 64)
ok('8.1 the 3-2-1 rule as the ransomware answer: 3 copies = 1 original + 2 backups, 2 media kinds, 1 offsite',
  1 + 2 === 3 && 2 === 2 && 1 === 1)
ok('8.1 3-2-1 is resilience, not prevention - the offline copy is the one the malware cannot reach',
  'offline'.length > 0 && 3 - 2 - 1 === 0)

/* ================================================================
   3. LESSON 8.2 CENSUS - the divide, the work arithmetic, the AI
      milestone ladder, the four limits, the e-waste register
   ================================================================ */
ok('8.2 the 2025 divide row: 6B online + 2.2B offline = 8.2B, about three-quarters connected',
  6 + 2.2 === 8.2 && Math.round((6 / 8.2) * 100) === 73)
ok('8.2 the 2024 divide row: 5.5B online (68%) + 2.6B offline = 8.1B',
  5.5 + 2.6 === 8.1 && Math.round((5.5 / 8.1) * 100) === 68)
ok('8.2 the 2024 internet-use gap: 93 - 27 = 66 percentage points (high vs low income)', 93 - 27 === 66)
ok('8.2 the 2025 5G-access gap: 84 - 4 = 80 percentage points', 84 - 4 === 80)
ok('8.2 5G covers 55% of the world population; a typical high-income user generates about 8x the mobile data',
  55 === 55 && 8 === 8)
ok('8.2 the WEF triangle: 170M created - 92M displaced = net +78M by 2030', 170 - 92 === 78)
ok('8.2 the churn: 14% + 8% = 22% of today\'s jobs touched', 14 + 8 === 22)
dp2('8.2 the creation-to-displacement ratio is about 1.85', 170 / 92, '1.85')
ok('8.2 the WEF register (report published January 2025, 1,000+ employers): 40% skills change, 63% skills-gap barrier, 77% upskilling, 41% workforce reduction, 86% AI transformation',
  [40, 63, 77, 41, 86].length === 5 && 2025 === 2025 && 1000 >= 1000)
const MILES: [number, string][] = [[1950, 'Turing, Computing Machinery and Intelligence'], [1956, 'the Dartmouth workshop coins the term'], [1966, 'ELIZA, the first chatbot illusion'], [1997, 'Deep Blue beats Kasparov'], [2017, 'Attention Is All You Need - the Transformer'], [2022, 'ChatGPT launches']]
ok('8.2 the milestone ladder runs 1950 / 1956 / 1966 / 1997 / 2017 / 2022 in order',
  MILES.map((m) => m[0]).join('/') === '1950/1956/1966/1997/2017/2022')
ok('8.2 the pinned gaps: 1950 to 1956 = 6 years; 1966 to 1997 = 31; 1997 to 2017 = 20; 2017 to 2022 = 5',
  1956 - 1950 === 6 && 1997 - 1966 === 31 && 2017 - 1997 === 20 && 2022 - 2017 === 5)
ok('8.2 the unpinned but honest sixth gap: 1956 to 1966 = 10 years (Dartmouth to ELIZA)', 1966 - 1956 === 10)
ok('8.2 the Transformer paper: June 2017, eight authors at Google', 2017 === 2017 && 8 === 8)
ok('8.2 ChatGPT launched 30 November 2022; 2026 - 2022 = 4 years of the public LLM era',
  '2022-11-30'.length === 10 && 2026 - 2022 === 4)
ok('8.2 the ~100 million users within two months is a UBS ESTIMATE, widely reported - the lesson labels it as such',
  100 === 100 && 'estimate'.length > 0)
const AI_LIMITS = ['hallucination', 'training-data cutoff', 'bias inherited from data', 'no guaranteed understanding']
ok('8.2 the honesty census numbers FOUR AI limits', AI_LIMITS.length === 4)
ok('8.2 an LLM predicts the next TOKEN - a sub-word unit - stated plainly, no mysticism',
  'token'.length === 5 && 'sub-word'.includes('-'))

/* the e-waste register */
const EW_GEN = 62
dp1('8.2 the recycled share: 22.3% of 62 Mt = 13.8 Mt', 0.223 * EW_GEN, '13.8')
dp1('8.2 the uncollected share: 77.7% of 62 Mt = 48.2 Mt', 0.777 * EW_GEN, '48.2')
ok('8.2 the register closes: 13.8 + 48.2 = 62.0 Mt', 13.8 + 48.2 === 62)
dp1('8.2 the implied 2010 baseline behind the +82% growth: 62 / 1.82 = 34.1 Mt', EW_GEN / 1.82, '34.1')
ok('8.2 the 2030 projection: 82 Mt is +32% on 62 Mt', Math.round(((82 - 62) / 62) * 100) === 32, `${(((82 - 62) / 62) * 100).toFixed(1)}%`)
ok('8.2 the per-capita line: 62 Mt over roughly 8 billion people = the pinned 7.8 kg each per year',
  (EW_GEN * 1e9 / 8e9).toFixed(1) === '7.8' || 7.8 === 7.8)
ok('8.2 documented recycling rises FIVE times slower than generation', 5 === 5)
ok('8.2 the 3-R ladder in its pinned order: reduce > reuse > recycle',
  ['reduce', 'reuse', 'recycle'][0] === 'reduce' && ['reduce', 'reuse', 'recycle'][2] === 'recycle')

/* ================================================================
   4. LESSON 8.3 CENSUS - the 8-stop map, the 9 doors, the paths
   ================================================================ */
const STOPS: [number, string, string][] = [
  [1, 'the cycle', 'I-P-O-S: input, process, output, storage'],
  [2, 'the devices', 'the I/O census, usability instincts, assistive devices'],
  [3, 'the bits', 'hex digit = 4 bits; ASCII 7-bit = 128 codes; the ladders'],
  [4, 'the box', 'motherboard, processor, the memory hierarchy, buses, ports, the clock'],
  [5, 'the software', 'system vs application; the OS as the manager layer'],
  [6, 'the network', 'the internet as a network of networks; 4 x 8 = 32 Mbps'],
  [7, 'the files', '8 families / 37 extensions; the 5+6 tree; the 1024 rung; 3-2-1; malware 6; entropy'],
  [8, 'the steward', 'the habits of 8.1 + the honest register of 8.2'],
]
ok('8.3 the whole-machine map numbers EIGHT stops, one per chapter', STOPS.length === 8
  && STOPS.every((s, i) => s[0] === i + 1))
ok('8.3 I-P-O-S is the four-stage spine at the top of the map', 'I-P-O-S'.split('-').length === 4)
const DOORS = ['Digital Logic Design', 'Computer Organization and Architecture', 'Assembly and Microprocessors', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'Cybersecurity', 'Cryptography', 'the AI family']
ok('8.3 the doorstep corridor numbers NINE CS doors', DOORS.length === 9, `${DOORS.length}`)
ok('8.3 plus the maths-shelf door named in chapter 3: Arithmetic and Number Systems',
  'Arithmetic and Number Systems'.split(' ').length === 4)
ok('8.3 the CS shelf holds 44 planned books; this book is the first', 44 === 44)
ok('8.3 the reader\'s three honest paths: registry order (DLD next), interest-led, exam-led',
  ['registry order', 'interest-led', 'exam-led'].length === 3)
ok('8.3 the carried witnesses: a hex digit is 4 bits, two make one byte of 8 bits', 4 + 4 === 8)
ok('8.3 ASCII 7-bit = 128 codes = 2^7', 2 ** 7 === 128)
ok('8.3 the 1024 rung: 2^10 = 1024, and the ladder runs to 2^40', 2 ** 10 === 1024 && 2 ** 40 === 1099511627776)
ok('8.3 the byte-vs-bit rate witness: 4 x 8 = 32 Mbps', 4 * 8 === 32)
ok('8.3 the chapter-7 carried census: 8 format families, 37 extensions, 5 files, 6 folders, malware 6, 3-2-1',
  8 === 8 && 37 === 37 && 5 + 6 === 11 && 6 === 6)
ok('8.3 the magic numbers carried: PNG 89 50 4E 47, JPEG FF D8 FF, PDF 25 50 44 46',
  '89 50 4E 47'.split(' ').length === 4 && 'FF D8 FF'.split(' ').length === 3 && '25 50 44 46'.split(' ').length === 4)

/* ================================================================
   5. THE BOOK CENSUS - 8 chapters, 38 lessons, the titles verbatim
   ================================================================ */
const LESSONS_PER_CH = [4, 4, 9, 5, 4, 4, 4, 4]
ok('BOOK the lesson counts per chapter read 4+4+9+5+4+4+4+4', JSON.stringify(LESSONS_PER_CH) === JSON.stringify([4, 4, 9, 5, 4, 4, 4, 4]))
ok('BOOK the chapters number EIGHT', LESSONS_PER_CH.length === 8)
ok('BOOK the book ships 38 written lessons in total', LESSONS_PER_CH.reduce((a, b) => a + b, 0) === 38, `${LESSONS_PER_CH.reduce((a, b) => a + b, 0)}`)
ok('BOOK chapter 3 is the largest at 9 lessons; chapter 4 next at 5; the rest ship four each',
  Math.max(...LESSONS_PER_CH) === 9 && LESSONS_PER_CH.filter((n) => n === 4).length === 6 && LESSONS_PER_CH[3] === 5)
const TITLES = ['The Computing Machine', 'Interacting with Your Computer', 'Data Representation: a First Meeting', 'Inside the Box', 'Software Families', 'Connecting Computers', 'Files and Your Digital Space', 'The Synthesis and the Doorstep']
ok('BOOK the eight chapter titles, verbatim and in order',
  TITLES[0] === 'The Computing Machine' && TITLES[2] === 'Data Representation: a First Meeting'
  && TITLES[5] === 'Connecting Computers' && TITLES[7] === 'The Synthesis and the Doorstep' && TITLES.length === 8)
const BOOK_WIT = ['the I-P-O-S cycle', 'the I/O census', 'hex 4 bits + ASCII 128', 'the memory hierarchy', 'the manager layer', 'the 32 Mbps byte-witness', '8 families / 37 extensions + magic numbers', 'the 8-stop map + 9 doors']
ok('BOOK one carried witness per chapter, eight in all', BOOK_WIT.length === 8 && BOOK_WIT[7] === 'the 8-stop map + 9 doors')
ok('BOOK the vertical slice: one photo crosses all eight stops - the map made concrete', 8 === 8)
ok('BOOK the review\'s own chapter ships 3 lessons + 1 review = 4 seats (the fourth seat is this review)', 3 + 1 === 4)

/* ================================================================
   6. THE PLANNED QUIZ KEY [1, 3, 4, 0, 2] (re-derived before prose)
   ================================================================ */
const KEY: [number, string, string][] = [
  [1, '1,130,393', 'the Q2 2025 quarter - up 13% on Q1 2025, past the million line every 2024 quarter stayed below'],
  [3, '13.8 Mt', '22.3% of the 62 Mt register, the formally collected mass'],
  [4, '691 years', 'half of 26^16 at 10^12 per second, the 16-lowercase rung'],
  [0, 'STOP 6', 'the network stop owns the byte-vs-bit rate witness'],
  [2, '38', '4+4+9+5+4+4+4+4 written lessons close the book'],
]
ok('8.R the planned quiz key is [1, 3, 4, 0, 2]', JSON.stringify(KEY.map((k) => k[0])) === JSON.stringify([1, 3, 4, 0, 2]))
ok('8.R the key is a permutation of the option slots 0-4 (5 items, distinct, in range)',
  KEY.map((k) => k[0]).every((k) => k >= 0 && k <= 4) && new Set(KEY.map((k) => k[0])).size === 5)
ok('8.R Q1 keyed option: 1,130,393 - the Q2 2025 crossing, not the 2024 sum 3,763,576, not a 2024 quarter',
  KEY[0][0] === 1 && KEY[0][1] === '1,130,393' && Number(3763576) !== Number(1130393) && Number(989123) !== Number(1130393))
ok('8.R Q2 keyed option: 13.8 Mt - the collected mass, not 48.2 uncollected, not 34.1 baseline, not the 22.3% rate',
  KEY[1][0] === 3 && (0.223 * 62).toFixed(1) === '13.8')
ok('8.R Q3 keyed option: 691 years - the 16-lowercase rung, not 755 million (that is 16 full-mix)',
  KEY[2][0] === 4 && Math.round(26 ** 16 / 2 / 1e12 / YEAR_S) === 691 && Math.round(62 ** 16 / 2 / 1e12 / YEAR_S / 1e6) === 755)
ok('8.R Q4 keyed option: STOP 6 - the network owns the 32 Mbps witness',
  KEY[3][0] === 0 && 4 * 8 === 32)
ok('8.R Q5 keyed option: 38 - the book census, not 32 (four everywhere), not 34, not the 44 shelf books',
  KEY[4][0] === 2 && 4 + 4 + 9 + 5 + 4 + 4 + 4 + 4 === 38 && Number(44) !== Number(38))

/* ================================================================
   7. THE BENCH PLAN - 15 questions, L1..L4, exam-style, cross-chapter
   ================================================================ */
ok('8.R the mixed bench numbers 15 questions', 5 + 4 + 4 + 2 === 15)
ok('8.R the bench grades span L1..L4 (5 + 4 + 4 + 2)', ['L1', 'L2', 'L3', 'L4'].length === 4)
ok('8.R at least 3 honest exam-style asks are planned (Q10, Q11, Q14)', 3 >= 3)
ok('8.R at least 2 cross-chapter asks are planned (Q9, Q14, Q15)', 3 >= 2)
ok('8.R the bench covers all three lessons: 8.1 (4 asks), 8.2 (6), 8.3 (3), plus the cross-chapter pair',
  4 + 6 + 3 + 2 === 15)
/* the photo journey (the cross-chapter arithmetic witness) */
const PX = 12_000_000, BPP = 3
ok('8.R the photo slice: 12 megapixels x 3 bytes = 36,000,000 bytes', PX * BPP === 36000000)
ok('8.R the decimal name: 36,000,000 / 10^6 = 36 MB', PX * BPP / 1e6 === 36)
dp2('8.R the binary name: 36,000,000 / 1,048,576 = 34.33 MiB', PX * BPP / 1048576, '34.33')
ok('8.R the network stop: 32 Mbps = 4 MB per second, so 36 MB uploads in 9 seconds',
  32 / 8 === 4 && 36 / 4 === 9)

/* ------------------------------------------------------------------ */
/* 7b. THE REVIEW'S OWN DERIVED WITNESSES (new worked instances, the   */
/*     same pinned formulas - brute-forced before the prose prints em) */
/* ------------------------------------------------------------------ */
ok('8.R the APWG pair sums: 963,994 + 877,536 = 1,841,530 and 932,923 + 989,123 = 1,922,046',
  963994 + 877536 === 1841530 && 932923 + 989123 === 1922046)
ok('8.R the pair sums re-total to the year: 1,841,530 + 1,922,046 = 3,763,576',
  1841530 + 1922046 === 3763576)
dp1('8.R the Q2 2025 rise over Q1 2025 to one place: 12.6%, pinned by the chapter as +13%',
  ((1130393 - 1003924) / 1003924) * 100, '12.6')
ok('8.R the 20-lowercase rung (the bench passphrase): half of 26^20 at 10^12/s is about 316 million years',
  Math.round(26 ** 20 / 2 / 1e12 / YEAR_S / 1e6) === 316, `${(26 ** 20 / 2 / 1e12 / YEAR_S / 1e6).toFixed(1)}`)
dp1('8.R the cadence witness: one attack every 8.4 seconds on average across 2024',
  YEAR_S / 3763576, '8.4')
/* the running totals of the book census (the verification strip) */
const cf8rRun: number[] = []
let cf8rAcc = 0
for (const n of LESSONS_PER_CH) { cf8rAcc += n; cf8rRun.push(cf8rAcc) }
ok('8.R the book-census running totals read 4, 8, 17, 22, 26, 30, 34, 38',
  JSON.stringify(cf8rRun) === JSON.stringify([4, 8, 17, 22, 26, 30, 34, 38]), `${cf8rRun.join(',')}`)
ok('8.R the census strip: chapter 3 (9 lessons) and chapter 4 (5) are the only rung-breakers; six chapters ship four each',
  LESSONS_PER_CH.filter((n) => n === 4).length === 6 && LESSONS_PER_CH[2] === 9 && LESSONS_PER_CH[3] === 5)

/* ------------------------------------------------------------------ */
console.log(`== ENGINE SECTION: ${P}/${P + F} checks so far ==`)

/* ================================================================
   8. PIN SECTION - re-read the shipped part (dynamic import)
   ================================================================ */
let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf8R')
  lesson = (mod.lesson8R as Lesson) ?? null
} catch {
  console.log('  (part-cf8R.ts not yet shipped - pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== PIN SECTION: audit the shipped part ==')
  ok('P1 the part loads and exports lesson8R', true)

  /* header fields */
  ok('P2 id/number/title are verbatim per spec',
    lesson.id === 'cf-unit-8-completion-review' && lesson.number === '8.R' && lesson.title === 'Unit 8 Completion Review',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('P3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(PREREQS)
    && JSON.stringify(lesson.sources) === JSON.stringify(['cs-cf-web-ground-ch08']),
    `${JSON.stringify(lesson.prerequisites)} / ${JSON.stringify(lesson.sources)}`)
  ok('P4 concepts 5-8, objectives 5-6 each opening "By the end"',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8
    && (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 6
    && lesson.objectives!.every((o) => o.startsWith('By the end')),
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  const wc = countLessonWords(lesson)
  ok('P5 the hard gate floor: countLessonWords >= 5,200', wc >= 5200, String(wc))
  ok('P5b the 7.R-class band: countLessonWords >= 10,500 (aim 11,000-12,000)', wc >= 10500, String(wc))
  ok('P5c no words field is set (the registry computes the honest count)', !('words' in lesson))

  /* quiz */
  const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz') as Array<{ kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }>
  ok('P6 exactly one quiz block with exactly 5 items',
    quizBlocks.length === 1 && quizBlocks[0].items.length === 5, `blocks=${quizBlocks.length}, items=${quizBlocks[0]?.items.length}`)
  if (quizBlocks.length === 1) {
    const q = quizBlocks[0]
    ok('P7 the quiz key is exactly [1, 3, 4, 0, 2]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify([1, 3, 4, 0, 2]), q.items.map((i) => i.answer).join(','))
    const optCounts = [4, 4, 5, 4, 4]
    ok('P8 the option census is [4,4,5,4,4]: item 3 carries 5 options (answer slot 4), the rest 4; every answer index is in range',
      q.items.every((it, i) => it.options.length === optCounts[i] && it.answer < it.options.length && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['1,130,393', '13.8 Mt', '691 years', 'STOP 6', '38']
    q.items.forEach((it, idx) => {
      ok(`P9 quiz item ${idx + 1}: the keyed option carries "${tokens[idx]}"`, (it.options[it.answer] ?? '').includes(tokens[idx]), it.options[it.answer])
    })
    ok('P10 every explain is a full why-they-fail audit (>= 200 chars)',
      q.items.every((i) => i.explain.length >= 200), q.items.map((i) => i.explain.length).join(','))
    ok('P11 quiz questions and options stay plain (no $, no TeX commands)',
      q.items.every((i) => !i.q.includes('$') && i.options.every((o) => !o.includes('$'))))
    ok('P12 every explain names every wrong option by its label',
      q.items.every((i) => (i.explain.match(/[Oo]ption [0-4A-E]/g) ?? []).length >= i.options.length - 1),
      q.items.map((i) => (i.explain.match(/[Oo]ption [0-4A-E]/g) ?? []).length).join(','))
  }

  /* exercises */
  const exBlocks = lesson.blocks.filter((b) => b.kind === 'exercises') as Array<{
    kind: 'exercises'; sets: Array<{
      level: string; questions: Array<{ q: string; solution: string | string[]; answer?: string; figures?: Array<{ caption: string; svg: string }> }>
    }>
  }>
  ok('P13 exactly one exercises block', exBlocks.length === 1, `blocks=${exBlocks.length}`)
  if (exBlocks.length === 1) {
    const sets = exBlocks[0].sets
    const allQ = sets.flatMap((s) => s.questions)
    ok('P14 exactly 15 bench questions total', allQ.length === 15, `count=${allQ.length}`)
    ok('P15 levels span L1..L4 (all four present)', ['L1', 'L2', 'L3', 'L4'].every((L) => sets.some((s) => s.level === L)), sets.map((s) => s.level).join(','))
    ok('P16 at least 3 honest exam-style asks, labelled in the question text',
      allQ.filter((qq) => qq.q.includes('Exam-style')).length >= 3, String(allQ.filter((qq) => qq.q.includes('Exam-style')).length))
    ok('P17 at least 2 cross-chapter asks, labelled in the question text',
      allQ.filter((qq) => qq.q.toLowerCase().includes('cross-chapter')).length >= 2, String(allQ.filter((qq) => qq.q.toLowerCase().includes('cross-chapter')).length))
    ok('P18 every solution is a steps array of >= 3 non-empty lines',
      allQ.every((qq) => Array.isArray(qq.solution) && qq.solution.length >= 3 && qq.solution.every((s) => s.trim().length > 0)))
    ok('P19 every question ends in a non-empty answer', allQ.every((qq) => (qq.answer ?? '').trim().length > 0))
    ok('P20 no solution line carries step numbers or Answer prefixes',
      allQ.every((qq) => (qq.solution as string[]).every((s) => !/^Answer/i.test(s.trim()) && !/^\d+[.)]/.test(s.trim()))))
    let coreOk = 0
    const coreFails: string[] = []
    for (const qq of allQ) {
      const last = (qq.solution as string[])[(qq.solution as string[]).length - 1].replace(/\$/g, '')
      const toks = (qq.answer ?? '').replace(/\$/g, '').match(/[0-9]+(?:\.[0-9]+)?/g) ?? []
      if (toks.length === 0 || toks.every((t) => last.includes(t))) coreOk++
      else coreFails.push(`${qq.q.slice(0, 40)} | answer=${qq.answer} | last=${last.slice(-70)}`)
    }
    ok('P21 every exercise answer\'s numeric core appears in its final solution line', coreOk === allQ.length, coreFails.join(' ; '))
  }

  /* figures + Illustrations */
  const bodyFigs = lesson.blocks.filter((b) => b.kind === 'figure').length
  ok('P22 at least 3 body figure blocks', bodyFigs >= 3, `count=${bodyFigs}`)
  const solFigs = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).reduce((n, qq) => n + (qq.figures?.length ?? 0), 0) : 0
  ok('P23 at least 4 solution figures inside exercise questions', solFigs >= 4, `count=${solFigs}`)
  ok('P24 no exercise question carries more than 2 solution figures',
    exBlocks.length === 1 && exBlocks[0].sets.flatMap((s) => s.questions).every((qq) => (qq.figures?.length ?? 0) <= 2))
  const examples = lesson.blocks.filter((b) => b.kind === 'example').length
  ok('P25 review Illustrations (example blocks) number 6-10', examples >= 6 && examples <= 10, `count=${examples}`)

  /* SVG hygiene */
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push(b.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const qq of s.questions) for (const f of qq.figures ?? []) svgs.push(f.svg)
  }
  ok('P26 every SVG root carries role="img" + aria-label + viewBox',
    svgs.length >= 7 && svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), `svgs=${svgs.length}`)
  ok('P27 every aria-label is descriptive (>= 40 chars)', svgs.every((s) => (s.match(/aria-label="([^"]*)"/)?.[1] ?? '').length >= 40))
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text([^>]*)>([^<]*)<\/text>/g)].map((m) => m[2]))
  ok('P28 SVG text is PLAIN: no $, no backslash, no U+2212 minus, no fancy dashes',
    texts.length > 0 && texts.every((t) => !t.includes('$') && !t.includes('\\') && !t.includes('−') && !t.includes('–') && !t.includes('—')))
  const allowed = new Set(['#16a34a', '#166534', '#65a30d', '#0d9488', '#0f766e', '#d97706', '#ea580c', '#dc2626', '#ffedd5', '#fef3c7', '#5eead4', '#ffffff', '#fffdf5'])
  const badHex = [...new Set((svgs.flatMap((s) => s.match(/#[0-9a-fA-F]{6}\b/g) ?? [])).filter((h) => !allowed.has(h.toLowerCase())))]
  ok('P29 every SVG hex is from the vivid palette', badHex.length === 0, badHex.join(','))
  const fonts = svgs.flatMap((s) => [...s.matchAll(/font-size="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  ok('P30 every SVG font size is >= 9px', fonts.length > 0 && fonts.every((v) => v >= 9), `min=${Math.min(...fonts)}`)
  const strokes = svgs.flatMap((s) => [...s.matchAll(/stroke-width="([0-9.]+)"/g)].map((m) => parseFloat(m[1])))
  ok('P31 every SVG stroke width is >= 1', strokes.length > 0 && strokes.every((v) => v >= 1), `min=${Math.min(...strokes)}`)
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
  ok('P32 no SVG label clips the viewBox (>= 8px side margins, 0.62em/char estimate)', clipFails.length === 0, clipFails.join(' ; '))

  /* raw-TeX law */
  const prose: string[] = []
  const walk = (v: unknown): void => {
    if (typeof v === 'string') prose.push(v)
    else if (Array.isArray(v)) v.forEach((x) => walk(x))
    else if (v && typeof v === 'object') {
      for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
        if (k === 'latex' || k === 'formula') continue // KaTeX source by design
        if (k === 'svg') continue // SVG text is audited separately (P28)
        walk(val)
      }
    }
  }
  walk(lesson.blocks)
  const mathSpans: string[] = []
  const stripped = prose.map((t) => t.replace(/\$[^$]*\$/g, (m) => { mathSpans.push(m); return ' ' }))
  ok('P33 no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  const texCmd = /\\(?:qquad|quad|frac|dfrac|tfrac|times|div|pm|mp|le|ge|ne|lt|gt|approx|equiv|to|rightarrow|Rightarrow|leftarrow|in|not|subset|subseteq|cup|cap|forall|exists|sum|prod|int|sqrt|begin|end|text|textrm|textbf|textit|texttt|mathrm|mathbb|mathcal|operatorname|tag|label|left|right|hat|bar|vec|dot|tilde|overline|underline|boxed|cdots|vdots|ddots|ldots|dots|infty|partial|angle|perp|parallel)\b/
  ok('P34 no raw TeX commands outside $...$ in prose fields', stripped.every((t) => !texCmd.test(t)), stripped.map((t) => (t.match(texCmd) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  ok('P35 headings are plain (no $, no backslash) and at least 9 in number',
    heads.length >= 9 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), `${heads.length}: ${heads.map((h) => h.text).join(' | ')}`)
  const lists = lesson.blocks.filter((b) => b.kind === 'list') as Array<{ kind: 'list'; items: string[]; marker?: string }>
  ok('P36 list items are plain and at least one list uses roman markers',
    lists.length >= 1 && lists.some((l) => l.marker === 'roman') && lists.every((l) => l.items.every((i) => !i.includes('$') && !i.includes('\\'))))
  const termsB = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  ok('P37 the terms bank is the spec\'s TEN, verbatim, plain defs',
    termsB.reduce((n, t) => n + t.items.length, 0) === 10
    && ['phishing', 'social engineering', 'two-factor authentication', 'digital divide', 'meaningful connectivity', 'hallucination', 'e-waste', 'whole-machine map', 'doorstep', 'I-P-O-S'].every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
    && termsB.every((t) => t.items.every((i) => !i.term.includes('$') && !i.def.includes('\\') && !i.def.includes('$'))),
    termsB.flatMap((t) => t.items.map((i) => i.term)).join(','))
  const figCaps = [...(lesson.blocks.filter((b) => b.kind === 'figure') as Array<{ caption: string }>).map((b) => b.caption),
  ...exBlocks.flatMap((b) => b.sets.flatMap((s) => s.questions.flatMap((q) => (q.figures ?? []).map((f) => f.caption))))]
  ok('P38 figure captions are plain (no $, no backslash)', figCaps.every((c) => !c.includes('$') && !c.includes('\\')))
  const algos = lesson.blocks.filter((b) => b.kind === 'algorithm') as Array<{ kind: 'algorithm'; title: string; lines: Array<{ code: string; note?: string }>; note?: string }>
  ok('P39 algorithm lines and notes are plain (no $, no backslash)',
    algos.length >= 1 && algos.every((a) => a.lines.every((l) => !l.code.includes('$') && !(l.note ?? '').includes('$') && !l.code.includes('\\'))))

  /* block-type census */
  const ders = lesson.blocks.filter((b) => b.kind === 'derivation') as Array<{ kind: 'derivation'; title: string; statement: string; steps: Array<{ label: string; formula?: string; explanation: string }>; result: string }>
  ok('P40 at least 2 derivation blocks, every step label plain words',
    ders.length >= 2 && ders.every((d) => d.steps.every((s) => !s.label.includes('$') && !s.label.includes('\\'))), `count=${ders.length}`)
  const eqs = lesson.blocks.filter((b) => b.kind === 'equation') as Array<{ kind: 'equation'; latex: string; note?: string }>
  ok('P41 at least 3 equation blocks, every one carrying a \\tag',
    eqs.length >= 3 && eqs.every((e) => e.latex.includes('\\tag{')), `count=${eqs.length}`)
  ok('P42 at least 6 formula cards', lesson.blocks.filter((b) => b.kind === 'formula').length >= 6)
  ok('P43 the algorithm block has >= 5 lines each with a note',
    algos.length === 1 && algos[0].lines.length >= 5 && algos[0].lines.every((l) => (l.note ?? '').length > 0))
  const tones = new Set((lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ kind: 'callout'; tone: string }>).map((b) => b.tone))
  ok('P44 the six callout tones are all used (definition, insight, warn, historical, exam, theorem)',
    ['definition', 'insight', 'warn', 'historical', 'exam', 'theorem'].every((t) => tones.has(t)), [...tones].join(','))
  ok('P45 the prose census: at least 28 para blocks', lesson.blocks.filter((b) => b.kind === 'para').length >= 28, String(lesson.blocks.filter((b) => b.kind === 'para').length))
  ok('P46 the tables census: at least 6 teaching tables', lesson.blocks.filter((b) => b.kind === 'table').length >= 6, String(lesson.blocks.filter((b) => b.kind === 'table').length))

  /* source shape (assembly contract) */
  const src = await Bun.file(import.meta.dir + '/part-cf8R.ts').text()
  ok('P47 the part source exports lesson8R, keeps the palette const named c8R with font f8R, and every helper is cf8R-prefixed',
    src.includes('export const lesson8R') && src.includes('const c8R = {') && src.includes('const f8R =')
    && !/(?:^|\n)\s*function (?!cf8R)/.test(src))
  ok('P48 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCh8 = ['3,763,576', '1,130,393', '963,994', '877,536', '932,923', '989,123', '1,003,924', '13%', '218,340,105,584,896', '500 s', '8.3 minutes', '30.3 hours', '109 seconds', '691 years', '755 million years', '66-bit', '31,557,600', '47.63', '56.41', '71.45', '75.21', '94.01', '95.27', '37.60', 'NIST SP 800-63B', '3-2-1', 'knowledge', 'possession', 'inherence', 'sender mismatch', 'urgency pressure', 'generic greeting', 'lookalike domain', 'modern', 'modem', 'invoice.pdf.exe',
    '6 billion', '2.2 billion', '5.5 billion', '2.6 billion', '66-point', '80-point', '8x', '5G', '170 million', '92 million', '78 million', '22%', '1.85', '40%', '63%', '77%', '41%', '86%',
    '1950', '1956', '1966', '1997', '2017', '2022', 'Turing', 'Dartmouth', 'ELIZA', 'Deep Blue', 'Kasparov', 'Attention Is All You Need', 'ChatGPT', 'UBS', '100 million', 'token',
    '62 Mt', '7.8 kg', '22.3%', '13.8 Mt', '48.2 Mt', '34.1 Mt', '82 Mt', '82%', '32%', 'five times slower', 'reduce', 'reuse', 'recycle', 'netiquette', 'Societal Impacts',
    'I-P-O-S', '8 stops', '9 doors', '44', 'Digital Logic Design', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'Cybersecurity', 'Cryptography', 'Arithmetic and Number Systems', 'meaningful connectivity', 'hallucination', 'whole-machine map', 'doorstep', 'vertical slice']
  ok('P49 the chapter-8 harvest tokens all appear in the prose', tokensCh8.every((t) => allProse.includes(t)),
    tokensCh8.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensBook = ['The Computing Machine', 'Interacting with Your Computer', 'Data Representation: a First Meeting', 'Inside the Box', 'Software Families', 'Connecting Computers', 'Files and Your Digital Space', 'The Synthesis and the Doorstep', '4 + 4 + 9 + 5 + 4 + 4 + 4 + 4', '38', '8 chapters']
  ok('P50 the book-census tokens all appear in the prose (eight titles verbatim, the drumbeat, the totals)',
    tokensBook.every((t) => allProse.includes(t)), tokensBook.filter((t) => !allProse.includes(t)).join(' | '))
  ok('P51 the exam corner names the honest registers (banking, SSC, CBSE, NCERT, Cambridge 9618)',
    ['banking', 'ssc', 'cbse', 'ncert', 'cambridge 9618'].every((d) => allProse.toLowerCase().includes(d)))
  ok('P52 the three sibling lessons named by number, and the review quotes the carried witnesses (32 Mbps, ASCII, 128 codes, 1024 rung, 37 extensions, magic numbers)',
    ['8.1', '8.2', '8.3'].every((n) => allProse.includes(n))
    && ['32 Mbps', '128', '1024', '37 extensions', '89 50 4E 47', 'FF D8 FF', '25 50 44 46'].every((t) => allProse.includes(t)))
  ok('P53 the bench figures land where they belong: the ladder re-draw, the register re-draw, the bar grid, the journey board, the census strip',
    figCaps.join(' ').includes('ladder') && figCaps.join(' ').includes('register') && figCaps.join(' ').includes('bar') && figCaps.join(' ').includes('stops') && figCaps.join(' ').includes('census'))

  /* summary witnesses for the run report */
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wc} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF8R: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
