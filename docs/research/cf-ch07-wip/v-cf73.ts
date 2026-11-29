import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

/**
 * v-cf73.ts — verify-first ENGINE + PIN harness for CF lesson 7.3
 * 'Managing and Protecting Your Digital Space' (CS RUN 14 swarm, seat cf73).
 *
 * DISCIPLINE: the engine wins over every other source. Every number the
 * prose will print is recomputed here by brute force FIRST; where engine
 * and prose disagree, the engine's value ships and the prose is fixed.
 *
 * Structure:
 *   ENGINE SECTION (A..I) — pure arithmetic/logic, NO part-file import.
 *     Recomputes: the workspace craft (zero-padded v01..v10 sorting, ISO
 *     date 2026-11-29 string-sorting, the day-first trap, lowercase-hyphen
 *     naming, the report-final-FINAL-v2 anti-pattern); THE BINARY LADDER
 *     (2^10 = 1,024, 2^20 = 1,048,576, 2^30 = 1,073,741,824, 2^40 =
 *     1,099,511,627,776, every rung x 1,024, 1 GB = 1,048,576 KB,
 *     PB = 1024 TB = 2^50); THE DECIMAL LADDER (10^3..10^12, rungs
 *     x 1,000); THE MARKETING WITNESS (1 TB = 10^12/2^30 = 931.32 GiB,
 *     gap 1024 - 931.32 = 92.68 GiB, 500 GB = 465.66 GiB, gap 34.34,
 *     2 TB = 1,862.65 GiB gap 185.35, the gap ladder 2.34/4.63/6.87/9.05
 *     percent); THE 3-2-1 ARITHMETIC (3 copies = 1 original + 2 backups,
 *     2 media kinds, 1 offsite, media census 6, optical ladder 700/4.7/25,
 *     2.1 GB = 3 CDs, DVD = 6.71 CDs, the 3-2-1-1-0 and 4-3-2
 *     extensions); THE ENTROPY LADDER (E = L x log2 N: 8/26 = 37.60,
 *     8/62 = 47.63, 12/26 = 56.41, 16/26 = 75.21, 12/62 = 71.45,
 *     16/62 = 95.27, 20/26 = 94.01, exercise rows 10/26 = 47.00 and
 *     20/62 = 119.08, linearity 2 x 37.60 = 75.21); THE SEARCH SPACES
 *     (10^4 = 10,000, 62^8 = 218,340,105,584,896 = 2.18 x 10^14,
 *     26^16 = 4.36 x 10^22, 62^16 = 4.77 x 10^28, 26^6 = 308,915,776,
 *     ratio 62^8/10^4 = 2.18 x 10^10); NIST 8/64 and the censuses
 *     (malware 6, hygiene 4, encryption roles 3, footprint kinds 2,
 *     quiz key [2,3,0,4,1]).
 *   PIN SECTION (J) — dynamically imports ./part-cf73 and re-audits the
 *     shipped lesson object (word floor 7,000, quiz key [2,3,0,4,1],
 *     15 exercises across L1..L3, >= 3 body figures, >= 4 solution
 *     figures, 8-12 Illustrations, SVG law, raw-TeX law,
 *     id/number/title/prereqs, source shape, pinned-token presence in
 *     the shipped prose). The import is dynamic so the ENGINE alone
 *     runs GREEN before the prose exists (verify-first order); re-run
 *     after the part ships.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cf-ch07-wip/v-cf73.ts
 */

export {}

let P = 0
let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = ''): void {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}
const r2 = (v: number): number => Math.round(v * 100) / 100

/* the engine's own pinned quantities */
const PIN = {
  kib: 1024,
  mib: 1048576,
  gib: 1073741824,
  tib: 1099511627776,
  pib: 1125899906842624,
  gbInKB: 1048576,
  kb: 1000,
  mb: 1000000,
  gb: 1000000000,
  tb: 1000000000000,
  tbInGiB: 931.32,
  tbGap: 92.68,
  gb500InGiB: 465.66,
  gb500Gap: 34.34,
  tb2InGiB: 1862.65,
  tb2Gap: 185.35,
  gapKB: 2.34,
  gapMB: 4.63,
  gapGB: 6.87,
  gapTB: 9.05,
  copies: 3,
  originals: 1,
  backups: 2,
  mediaRule: 2,
  offsiteRule: 1,
  mediaCensus: 6,
  cdMB: 700,
  dvdGB: 4.7,
  bdGB: 25,
  cdsFor21GB: 3,
  dvdInCDs: 6.71,
  e8l: 37.6,
  e8m: 47.63,
  e12l: 56.41,
  e16l: 75.21,
  e12m: 71.45,
  e16m: 95.27,
  e20l: 94.01,
  e10l: 47.0,
  e20m: 119.08,
  log2_26: 4.7004,
  log2_62: 5.9542,
  pinSpace: 10000,
  mix8: 218340105584896,
  lower6: 308915776,
  nistMin: 8,
  nistMax: 64,
  malwareCensus: 6,
  hygieneCensus: 4,
  quizKey: [2, 3, 0, 4, 1],
}

/* ================================================================== */
console.log('== A. THE WORKSPACE CRAFT (naming, versions, dates) ==')
{
  const padded = Array.from({ length: 10 }, (_, i) => `v${String(i + 1).padStart(2, '0')}`)
  ok('A1 zero-padded versions v01..v10: 10 tokens, string sort keeps numeric order, v10 last',
    padded.length === 10 && padded[0] === 'v01' && padded[9] === 'v10'
    && JSON.stringify([...padded].sort()) === JSON.stringify(padded), padded.join(','))
  const naive = ['v1', 'v2', 'v10'].sort()
  ok('A2 the unpadded trap: [v1, v2, v10].sort() wedges v10 BEFORE v2',
    naive[1] === 'v10' && naive[2] === 'v2', naive.join(','))
  const iso = ['2026-03-15', '2026-11-29', '2025-12-31'].sort()
  ok('A3 ISO dates sort chronologically as strings; the pinned date 2026-11-29 is ISO-shaped',
    JSON.stringify(iso) === JSON.stringify(['2025-12-31', '2026-03-15', '2026-11-29'])
    && /^\d{4}-\d{2}-\d{2}$/.test('2026-11-29'), iso.join(','))
  const dayFirst = ['09-11-2026', '15-03-2026'].sort()
  ok('A4 the day-first trap: string sort puts 09-11 (9 November) before 15-03 (15 March) - chronologically wrong',
    dayFirst[0] === '09-11-2026' && Date.parse('2026-11-09') > Date.parse('2026-03-15'), dayFirst.join(','))
  ok('A5 the naming convention: lowercase + hyphens, no spaces, no capitals',
    /^[a-z0-9-]+$/.test('biology-field-notes-october') && !'biology-field-notes-october'.includes(' '))
  ok('A6 the anti-pattern report-final-FINAL-v2 carries final twice in different cases; the honest fix is report-v03',
    'report-final-FINAL-v2'.includes('final') && 'report-final-FINAL-v2'.includes('FINAL')
    && /^report-v\d{2}$/.test('report-v03'))
  ok('A7 one tree, one year: the pinned example root school-2026 sorts after school-2025 forever',
    'school-2026' > 'school-2025')
}

/* ================================================================== */
console.log('== B. THE BINARY LADDER (what software reports) ==')
{
  ok('B1 2^10 = 1,024: 1 KiB = 1,024 B', Math.pow(2, 10) === PIN.kib)
  ok('B2 2^20 = 1,048,576: 1 MiB = 1,048,576 B', Math.pow(2, 20) === PIN.mib)
  ok('B3 2^30 = 1,073,741,824: 1 GiB = 1,073,741,824 B', Math.pow(2, 30) === PIN.gib)
  ok('B4 2^40 = 1,099,511,627,776: 1 TiB = 1,099,511,627,776 B', Math.pow(2, 40) === PIN.tib)
  ok('B5 every rung of the binary ladder is x 1,024',
    PIN.mib / PIN.kib === 1024 && PIN.gib / PIN.mib === 1024 && PIN.tib / PIN.gib === 1024)
  ok('B6 the exam line 1 GB = 1,048,576 KB in the binary reading: 1,024 x 1,024',
    1024 * 1024 === PIN.gbInKB)
  ok('B7 the petabyte rung: 1 PB = 1,024 TB = 2^50 = 1,125,899,906,842,624 bytes',
    Math.pow(2, 50) === PIN.pib && PIN.tib * 1024 === PIN.pib)
  ok('B8 1 TiB = 1,024 GiB and 1 GiB = 1,024 MiB (the older books write 1 TB = 1,024 GB)',
    PIN.tib === 1024 * PIN.gib && PIN.gib === 1024 * PIN.mib)
}

/* ================================================================== */
console.log('== C. THE DECIMAL LADDER (what drive makers print) ==')
{
  ok('C1 the SI kilo: 1 kB = 10^3 = 1,000 B', Math.pow(10, 3) === PIN.kb)
  ok('C2 1 MB = 10^6 = 1,000,000 B', Math.pow(10, 6) === PIN.mb)
  ok('C3 1 GB = 10^9 = 1,000,000,000 B', Math.pow(10, 9) === PIN.gb)
  ok('C4 1 TB = 10^12 = 1,000,000,000,000 B', Math.pow(10, 12) === PIN.tb)
  ok('C5 every decimal rung is x 1,000, and 1 kB (1,000) sits BELOW 1 KiB (1,024)',
    PIN.mb / PIN.kb === 1000 && PIN.gb / PIN.mb === 1000 && PIN.tb / PIN.gb === 1000 && PIN.kb < PIN.kib)
}

/* ================================================================== */
console.log('== D. THE MARKETING WITNESS (1000 vs 1024) ==')
{
  const gibOf = (bytes: number): number => bytes / Math.pow(2, 30)
  ok('D1 a drive sold as 1 TB holds 10^12 / 2^30 = 931.32 GiB (2 dp)',
    r2(gibOf(1e12)) === PIN.tbInGiB, String(r2(gibOf(1e12))))
  ok('D2 the gap: 1,024 - 931.32 = 92.68 GiB (2 dp both readings)',
    r2(1024 - gibOf(1e12)) === PIN.tbGap && Math.abs((1024 - 931.32) - 92.68) < 1e-9, String(r2(1024 - gibOf(1e12))))
  ok('D3 a drive sold as 500 GB shows 5 x 10^11 / 2^30 = 465.66 GiB (2 dp)',
    r2(gibOf(5e11)) === PIN.gb500InGiB, String(r2(gibOf(5e11))))
  ok('D4 the 500 GB shortfall against 500 GiB: 500 - 465.66 = 34.34 GiB (2 dp both readings)',
    r2(500 - gibOf(5e11)) === PIN.gb500Gap && Math.abs((500 - 465.66) - 34.34) < 1e-9)
  ok('D5 the gap ladder at the k-rung: (1,024 - 1,000)/1,024 = 2.34%',
    r2(((Math.pow(2, 10) - 1e3) / Math.pow(2, 10)) * 100) === PIN.gapKB)
  ok('D6 at the M-rung: (1,048,576 - 1,000,000)/1,048,576 = 4.63%',
    r2(((Math.pow(2, 20) - 1e6) / Math.pow(2, 20)) * 100) === PIN.gapMB)
  ok('D7 at the G-rung: (1,073,741,824 - 10^9)/1,073,741,824 = 6.87%',
    r2(((Math.pow(2, 30) - 1e9) / Math.pow(2, 30)) * 100) === PIN.gapGB)
  ok('D8 at the T-rung: (1,099,511,627,776 - 10^12)/1,099,511,627,776 = 9.05%',
    r2(((Math.pow(2, 40) - 1e12) / Math.pow(2, 40)) * 100) === PIN.gapTB)
  ok('D9 the gap ladder strictly grows: 2.34 < 4.63 < 6.87 < 9.05 percent',
    PIN.gapKB < PIN.gapMB && PIN.gapMB < PIN.gapGB && PIN.gapGB < PIN.gapTB)
  ok('D10 exercise re-run, the 2 TB drive: 2 x 10^12 / 2^30 = 1,862.65 GiB, gap 2,048 - 1,862.65 = 185.35 GiB',
    r2(gibOf(2e12)) === PIN.tb2InGiB && r2(2048 - gibOf(2e12)) === PIN.tb2Gap, `${r2(gibOf(2e12))} / ${r2(2048 - gibOf(2e12))}`)
  ok('D11 nobody stole anything: the round trip 931.32... GiB x 2^30 / 10^12 returns 1 TB exactly',
    r2((gibOf(1e12) * Math.pow(2, 30)) / 1e12) === 1)
}

/* ================================================================== */
console.log('== E. THE 3-2-1 RULE AND THE MEDIA CENSUS ==')
{
  ok('E1 the copy arithmetic: 3 copies = 1 original + 2 backups',
    PIN.originals + PIN.backups === PIN.copies && 1 + 2 === 3)
  const media = ['internal SSD or HDD', 'external HDD', 'USB flash drive', 'optical disc', 'NAS', 'cloud']
  ok('E2 the media census has 6 kinds: internal SSD/HDD, external HDD, USB flash, optical, NAS, cloud',
    media.length === PIN.mediaCensus && new Set(media).size === 6, media.join(','))
  ok('E3 the worked audit (laptop SSD + external HDD + cloud): 3 copies, 3 >= 2 media kinds, exactly 1 offsite',
    3 === PIN.copies && 3 >= PIN.mediaRule && 1 === PIN.offsiteRule)
  ok('E4 the optical ladder: CD 700 MB, DVD 4.7 GB, Blu-ray 25 GB single layer - each rung grows',
    PIN.cdMB === 700 && PIN.dvdGB === 4.7 && PIN.bdGB === 25 && 700 < 4700 && 4700 < 25000)
  ok('E5 2.1 GB across 700 MB CDs: 2,100/700 = 3 CDs exactly',
    2100 / PIN.cdMB === PIN.cdsFor21GB)
  ok('E6 a 4.7 GB DVD in 700 MB CDs: 4,700/700 = 6.71 (2 dp)',
    r2((PIN.dvdGB * 1000) / PIN.cdMB) === PIN.dvdInCDs, String(r2(4700 / 700)))
  ok('E7 the honest extensions: 3-2-1-1-0 parses to [3,2,1,1,0] (one immutable copy, zero restore errors); 4-3-2 to [4,3,2]',
    JSON.stringify('3-2-1-1-0'.split('-').map(Number)) === JSON.stringify([3, 2, 1, 1, 0])
    && JSON.stringify('4-3-2'.split('-').map(Number)) === JSON.stringify([4, 3, 2]))
  ok('E8 why offsite: ransomware and fire reach every drive in the room - 2 in-room copies fall, the 1 offsite copy survives',
    3 - 1 === PIN.backups && 2 - PIN.offsiteRule === 1)
}

/* ================================================================== */
console.log('== F. THE ENTROPY LADDER (E = L x log2 N) ==')
{
  const E = (L: number, N: number): number => r2(L * Math.log2(N))
  ok('F1 the alphabet census: 26 lowercase letters; 26 + 26 + 10 = 62 full-mix symbols (a-z A-Z 0-9)',
    26 + 26 + 10 === 62)
  ok('F2 E(8, 26) = 8 x log2(26) = 37.60 bits (2 dp)', E(8, 26) === PIN.e8l, String(E(8, 26)))
  ok('F3 E(8, 62) = 8 x log2(62) = 47.63 bits (2 dp)', E(8, 62) === PIN.e8m, String(E(8, 62)))
  ok('F4 E(12, 26) = 12 x log2(26) = 56.41 bits (2 dp)', E(12, 26) === PIN.e12l, String(E(12, 26)))
  ok('F5 E(16, 26) = 16 x log2(26) = 75.21 bits (2 dp)', E(16, 26) === PIN.e16l, String(E(16, 26)))
  ok('F6 E(12, 62) = 12 x log2(62) = 71.45 bits (2 dp)', E(12, 62) === PIN.e12m, String(E(12, 62)))
  ok('F7 E(16, 62) = 16 x log2(62) = 95.27 bits (2 dp)', E(16, 62) === PIN.e16m, String(E(16, 62)))
  ok('F8 E(20, 26) = 20 x log2(26) = 94.01 bits (2 dp)', E(20, 26) === PIN.e20l, String(E(20, 26)))
  ok('F9 THE HEADLINE: length beats complexity - 16 lowercase (75.21) beats 8 full-mix (47.63)',
    PIN.e16l > PIN.e8m && 75.21 > 47.63)
  ok('F10 the near-match: 20 lowercase (94.01) sits just 1.26 bits under 16 full-mix (95.27)',
    r2(PIN.e16m - PIN.e20l) === 1.26)
  ok('F11 exercise re-runs: E(10, 26) = 47.00 bits; E(20, 62) = 119.08 bits (2 dp each)',
    E(10, 26) === PIN.e10l && E(20, 62) === PIN.e20m, `${E(10, 26)} / ${E(20, 62)}`)
  ok('F12 the law is linear in L: E(16, 26) = 2 x E(8, 26) exactly (75.207... = 2 x 37.603...)',
    Math.abs(16 * Math.log2(26) - 2 * (8 * Math.log2(26))) < 1e-9 && r2(2 * PIN.e8l) === 75.2)
  ok('F13 the worked constants: log2(26) = 4.7004 and log2(62) = 5.9542 (4 dp each)',
    Math.round(Math.log2(26) * 10000) / 10000 === PIN.log2_26 && Math.round(Math.log2(62) * 10000) / 10000 === PIN.log2_62)
}

/* ================================================================== */
console.log('== G. THE SEARCH SPACES ==')
{
  ok('G1 the 4-digit PIN space: 10^4 = 10,000 secrets', Math.pow(10, 4) === PIN.pinSpace)
  ok('G2 the 8-character full-mix space: 62^8 = 218,340,105,584,896 exactly',
    Math.pow(62, 8) === PIN.mix8, String(Math.pow(62, 8)))
  ok('G3 62^8 is about 2.18 x 10^14 - twenty-one million million',
    r2(Math.pow(62, 8) / 1e14) === 2.18)
  ok('G4 26^16 is about 4.36 x 10^22 - twenty-two digits of lowercase power',
    r2(Math.pow(26, 16) / 1e22) === 4.36)
  ok('G5 62^16 is about 4.77 x 10^28 - the full-mix giant',
    r2(Math.pow(62, 16) / 1e28) === 4.77)
  ok('G6 the exercise space: 26^6 = 308,915,776 six-letter lowercase secrets',
    Math.pow(26, 6) === PIN.lower6)
  ok('G7 the ratio: 62^8 / 10^4 = 2.18 x 10^10 - the full-mix secret is about 21.8 billion times harder',
    r2(Math.pow(62, 8) / PIN.pinSpace / 1e10) === 2.18)
}

/* ================================================================== */
console.log('== H. NIST GUIDANCE AND THE CENSUSES ==')
{
  ok('H1 NIST SP 800-63B: user-chosen passwords must be at least 8 characters',
    PIN.nistMin === 8)
  ok('H2 NIST SP 800-63B: the field must ALLOW at least 64 characters, so passphrases work',
    PIN.nistMax === 64)
  const hygiene = ['strong unique passwords', 'think before posting', 'review privacy settings', 'log out of shared machines']
  ok('H3 the privacy hygiene census has 4 members',
    hygiene.length === PIN.hygieneCensus && new Set(hygiene).size === 4, hygiene.join(','))
  const malware = ['virus', 'worm', 'trojan', 'ransomware', 'spyware', 'adware']
  ok('H4 the malware census has 6 members: virus, worm, trojan, ransomware, spyware, adware',
    malware.length === PIN.malwareCensus && new Set(malware).size === 6, malware.join(','))
  ok('H5 the encryption census names 3 roles: plaintext, ciphertext, key',
    ['plaintext', 'ciphertext', 'key'].length === 3)
  ok('H6 the digital footprint has 2 kinds: active (what you deliberately post) and passive (data collected about you)',
    ['active', 'passive'].length === 2)
  ok('H7 the quiz key is pinned as [2, 3, 0, 4, 1]',
    JSON.stringify(PIN.quizKey) === JSON.stringify([2, 3, 0, 4, 1]))
}

/* ================================================================== */
/* PIN SECTION — re-reads the shipped part (skipped until it exists)   */
/* ================================================================== */
let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf73')
  lesson = (mod.lesson73 as Lesson) ?? null
} catch {
  console.log('  (part-cf73.ts not yet shipped - pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== J. PIN SECTION: audit the shipped part ==')
  ok('J1 the part loads and exports lesson73', true)

  /* header fields */
  ok('J2 id/number/title are verbatim per spec',
    lesson.id === 'cf-managing-and-protecting-your-digital-space' && lesson.number === '7.3' && lesson.title === 'Managing and Protecting Your Digital Space',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('J3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cf-file-management-files-folders-and-the-desktop-metaphor', 'cf-file-formats-the-extension-contracts'])
    && JSON.stringify(lesson.sources) === JSON.stringify(['cs-cf-web-ground-ch07']),
    `${JSON.stringify(lesson.prerequisites)} / ${JSON.stringify(lesson.sources)}`)
  ok('J4 concepts 5-8, objectives 5-6 each opening "By the end"',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8
    && (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 6
    && lesson.objectives!.every((o) => o.startsWith('By the end')),
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  ok('J5 the honest word floor: countLessonWords >= 7,000', countLessonWords(lesson) >= 7000, String(countLessonWords(lesson)))
  ok('J5b no words field is set (the registry computes the honest count)', !('words' in lesson))

  /* quiz */
  const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz') as Array<{ kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }>
  ok('J6 exactly one quiz block with exactly 5 items',
    quizBlocks.length === 1 && quizBlocks[0].items.length === 5, `blocks=${quizBlocks.length}, items=${quizBlocks[0]?.items.length}`)
  if (quizBlocks.length === 1) {
    const q = quizBlocks[0]
    ok('J6b the quiz key is exactly [2, 3, 0, 4, 1]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify(PIN.quizKey), q.items.map((i) => i.answer).join(','))
    const optCounts = [4, 4, 4, 5, 5]
    ok('J6c the option census is [4,4,4,5,5], every answer index is in range, every option non-empty',
      q.items.every((it, i) => it.options.length === optCounts[i] && it.answer < it.options.length && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['931.32', 'offsite', '16 lowercase', 'ansomware', '1,048,576']
    q.items.forEach((it, idx) => {
      ok(`J6d quiz item ${idx + 1}: the correct option carries "${tokens[idx]}"`, (it.options[it.answer] ?? '').includes(tokens[idx]), it.options[it.answer])
    })
    ok('J6e every explain is a full why-they-fail audit (>= 100 chars)',
      q.items.every((i) => i.explain.length >= 100), q.items.map((i) => i.explain.length).join(','))
    ok('J6f quiz questions and options stay plain (no $, no backslash)',
      q.items.every((i) => !i.q.includes('$') && !i.q.includes('\\') && i.options.every((o) => !o.includes('$') && !o.includes('\\'))))
    ok('J6g every explain names every wrong option by its A-E label',
      q.items.every((i, idx) => (i.explain.match(/[Oo]ption [A-E]/g) ?? []).length >= i.options.length - 1),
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
  ok('J8 at least 3 body figure blocks', bodyFigs >= 3, `count=${bodyFigs}`)
  const solFigs = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).reduce((n, qq) => n + (qq.figures?.length ?? 0), 0) : 0
  ok('J9 at least 4 solution figures inside exercise questions', solFigs >= 4, `count=${solFigs}`)
  ok('J9b no exercise question carries more than 2 solution figures',
    exBlocks.length === 1 && exBlocks[0].sets.flatMap((s) => s.questions).every((qq) => (qq.figures?.length ?? 0) <= 2))
  const examples = lesson.blocks.filter((b) => b.kind === 'example').length
  ok('J10 Illustrations (example blocks) number 8-12', examples >= 8 && examples <= 12, `count=${examples}`)

  /* SVG law */
  const svgs: string[] = []
  for (const b of lesson.blocks) {
    if (b.kind === 'figure') svgs.push(b.svg)
    if (b.kind === 'exercises') for (const s of b.sets) for (const qq of s.questions) for (const f of qq.figures ?? []) svgs.push(f.svg)
  }
  ok('J11 every SVG root carries role="img" + aria-label + viewBox',
    svgs.length >= 7 && svgs.every((s) => s.includes('role="img"') && s.includes('aria-label') && s.includes('viewBox=')), `svgs=${svgs.length}`)
  ok('J11b every aria-label is descriptive (>= 40 chars)', svgs.every((s) => (s.match(/aria-label="([^"]*)"/)?.[1] ?? '').length >= 40))
  const texts = svgs.flatMap((s) => [...s.matchAll(/<text[^>]*>([^<]*)<\/text>/g)].map((m) => m[1]))
  ok('J11c SVG text is PLAIN: no $, no backslash TeX, no U+2212 minus',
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

  /* raw-TeX law */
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
  ok('J12a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  ok('J12b no raw TeX commands outside $...$ in prose fields', stripped.every((t) => !/\\[a-zA-Z]+/.test(t)), stripped.map((t) => (t.match(/\\[a-zA-Z]+/) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  ok('J12c headings are plain (no $, no backslash) and at least 7 in number',
    heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), `${heads.length}: ${heads.map((h) => h.text).join(' | ')}`)
  const lists = lesson.blocks.filter((b) => b.kind === 'list') as Array<{ kind: 'list'; items: string[]; marker?: string }>
  ok('J12d list items are plain and at least one list uses roman markers',
    lists.length >= 1 && lists.some((l) => l.marker === 'roman') && lists.every((l) => l.items.every((i) => !i.includes('$') && !i.includes('\\'))))
  const termsB = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  ok('J12e terms are plain and total >= 8 items, and the spec bank is fully covered',
    termsB.reduce((n, t) => n + t.items.length, 0) >= 8
    && ['backup', '3-2-1 rule', 'offsite', 'storage unit', 'kibibyte', 'gigabyte', 'entropy', 'passphrase', 'two-factor authentication', 'encryption', 'ciphertext', 'malware', 'ransomware', 'digital footprint'].every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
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
  ok('J15b the algorithm blocks have >= 5 lines each with a note',
    algos.length >= 1 && algos.every((a) => a.lines.length >= 5 && a.lines.every((l) => (l.note ?? '').length > 0)))
  const tones = new Set((lesson.blocks.filter((b) => b.kind === 'callout') as Array<{ kind: 'callout'; tone: string }>).map((b) => b.tone))
  ok('J16 the six callout tones are all used (definition, insight, warn, historical, exam, theorem)',
    ['definition', 'insight', 'warn', 'historical', 'exam', 'theorem'].every((t) => tones.has(t)), [...tones].join(','))
  ok('J17 the prose census: at least 30 para blocks', lesson.blocks.filter((b) => b.kind === 'para').length >= 30, String(lesson.blocks.filter((b) => b.kind === 'para').length))
  ok('J18 the tables census: at least 3 teaching tables', lesson.blocks.filter((b) => b.kind === 'table').length >= 3)

  /* source shape (assembly contract) */
  const src = await Bun.file(import.meta.dir + '/part-cf73.ts').text()
  ok('J19 the part source exports lesson73, keeps the palette const named c73 with font f73, and every top-level function/const is cf73/c73/f73-prefixed',
    src.includes('export const lesson73') && src.includes('const c73 = {') && src.includes("const f73 =")
    && !/(?:^|\n)\s*function (?!cf73)/.test(src)
    && !/(?:^|\n)const (?!cf73|c73|f73|lesson73)/.test(src))
  ok('J20 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCensus = ['3-2-1', 'offsite', 'kibibyte', 'mebibyte', 'gibibyte', 'tebibyte', 'IEC', 'plaintext', 'ciphertext', 'ransomware', 'trojan', 'worm', 'spyware', 'adware', 'virus', 'digital footprint', 'active', 'passive', 'passphrase', 'two-factor', 'Blu-ray', 'NAS', 'cloud']
  ok('J21 the census tokens all appear in the prose', tokensCensus.every((t) => allProse.includes(t)),
    tokensCensus.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensNum = ['1,024', '1,048,576', '1,073,741,824', '1,099,511,627,776', '931.32', '92.68', '465.66', '34.34', '1,862.65', '185.35', '2.34', '4.63', '6.87', '9.05', '37.60', '47.63', '56.41', '75.21', '71.45', '95.27', '94.01', '47.00', '119.08', '218,340,105,584,896', '10,000', '308,915,776', '700 MB', '4.7 GB', '25 GB', '2026-11-29', 'invoice.pdf.exe', '4,194,304', '4,096', '6.71', '2.18 x 10^14', '4.36 x 10^22', '4.77 x 10^28']
  ok('J22 the pinned-number tokens all appear in the prose', tokensNum.every((t) => allProse.includes(t)),
    tokensNum.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensDoors = ['Cybersecurity', 'Cryptography', 'Computer Networks', 'Operating Systems']
  ok('J23 the doorstep books are named in the prose',
    tokensDoors.every((t) => allProse.includes(t)),
    tokensDoors.filter((t) => !allProse.includes(t)).join(' | '))

  /* summary witnesses for the run report */
  const wcN = countLessonWords(lesson)
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wcN} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF73: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
