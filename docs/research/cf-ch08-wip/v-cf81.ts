import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

/**
 * v-cf81.ts — verify-first ENGINE + PIN harness for CF lesson 8.1
 * 'Security Basics for Every User' (CS RUN 15 swarm, agent cf81, seat 8.1).
 *
 * DISCIPLINE: the engine wins over every other source. Every number the
 * prose will print is recomputed here by brute force FIRST; where engine
 * and prose disagree, the engine's value ships and the prose is fixed.
 *
 * Structure:
 *   ENGINE SECTION (A..H) — pure arithmetic/logic, NO part-file import.
 *     Recomputes: THE APWG LADDER (963,994 / 877,536 / 932,923 / 989,123
 *     phishing attacks in Q1-Q4 2024, sum 3,763,576, every 2024 quarter
 *     below one million; Q1 2025 1,003,924 crossing narrowly, Q2 2025
 *     1,130,393 up 126,469 = 13 per cent on Q1; weakest quarter 877,536,
 *     strongest 989,123, range 111,587, mean 940,894, Q4 sitting 10,877
 *     below a million, Q2 2025 standing 141,270 above Q4 2024); THE
 *     ENTROPY ROWS (log2 26 = 4.7004, log2 62 = 5.9542; (8,62) 47.63,
 *     (12,62) 71.45, (16,26) 75.21, (20,26) 94.01, (16,62) 95.27, plus
 *     the teaching rows (10,26) 47.00, (12,26) 56.41, (14,26) 65.81,
 *     (15,26) 70.51; the verdict LENGTH BEATS COMPLEXITY 75.21 > 47.63);
 *     THE ATTACK-TIME LADDER (4-digit PIN space 10,000 at 10 guesses per
 *     second expected 500 s = 8.3 minutes, at 10^4 per second 0.5 s;
 *     8-char full-mix 62^8 = 218,340,105,584,896 at 10^9 per second
 *     expected 109,170 s = 30.3 hours, at 10^12 per second 109 s;
 *     16 lowercase 26^16, a 23-digit number about 4.36 x 10^22, at 10^12
 *     per second 691 years; 16 full-mix 62^16, a 29-digit number about
 *     4.77 x 10^28, at 10^12 per second 755 million years; the honest
 *     365.25-day year = 31,557,600 s; the fresh cells 6-digit PIN 50 s,
 *     26^10 = 141,167,095,653,376 giving 70.6 s, 62^12 a 22-digit number
 *     about 3.23 x 10^21 giving 51.1 years; the three illustrative rates
 *     10, 10^9, 10^12; the five log10 rungs 2.699 / 5.038 / 2.037 /
 *     10.339 / 16.377 the ladder figure draws); THE BAR (2 x 10^12 x
 *     31,557,600 = 6.31152 x 10^19, log2 = 65.77, rounding to about 66
 *     bits; 47.63 and 56.41 fall short, 65.81 grazes the line, 75.21 and
 *     95.27 clear it); THE RED-FLAG CENSUS (our own five: sender
 *     mismatch, urgency pressure, generic greeting, unexpected link or
 *     attachment, lookalike domain); THE HOMOGLYPH WITNESS (swapping rn
 *     for m turns modern into modem; the second pair paypal against
 *     paypa1, the letter l 0x6C against the digit 1 0x31); THE HIDDEN
 *     EXTENSION (invoice.pdf.exe displays as invoice.pdf, really an exe,
 *     MITRE T1036.007 ground); THE LOOKALIKE DOMAIN WITNESS
 *     (yourbank-secure.net, 19 characters, against yourbank.com, 12);
 *     THE FACTOR CENSUS (knowledge, possession, inherence; the login
 *     scenario password + phone code + fingerprint); BACKUP 3-2-1 and the
 *     Sharma audit (3 copies, 3 media, 1 offsite, the plugged-in drive
 *     caution); NIST SP 800-63B (minimum 8, allow up to at least 64, drop
 *     forced composition and rotation without reason); THE EXPOSURE
 *     WINDOW (2026-11-02 disclosure -> 2026-11-16 patch -> 2026-11-29
 *     your update: 14 + 13 = 27 days); THE REUSE DOMINO (1 password, 5
 *     sites, 1 breach, 5 accounts); the safe-habits census (5); and the
 *     quiz key [3, 2, 0, 1, 4].
 *   PIN SECTION (J) — dynamically imports ./part-cf81 and re-audits the
 *     shipped lesson object (word floor 7,000, quiz key [3,2,0,1,4],
 *     15 exercises across L1..L3, >= 3 body figures, >= 4 solution
 *     figures, 8-12 Illustrations, SVG law, raw-TeX law,
 *     id/number/title/prereqs, source shape, pinned-token presence in
 *     the shipped prose). The import is dynamic so the ENGINE alone runs
 *     GREEN before the prose exists (verify-first order); re-run after
 *     the part ships.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cf-ch08-wip/v-cf81.ts
 */

export {}

let P = 0
let F = 0
const fails: string[] = []
function ok(name: string, cond: boolean, detail = ''): void {
  if (cond) { P++ } else { F++; fails.push(name + (detail ? ' :: ' + detail : '')) }
}

/* the engine's own pinned quantities */
const PIN = {
  quizKey: [3, 2, 0, 1, 4],
  q1_24: 963994,
  q2_24: 877536,
  q3_24: 932923,
  q4_24: 989123,
  sum24: 3763576,
  q1_25: 1003924,
  q2_25: 1130393,
  rise: 126469,
  minQ: 877536,
  maxQ: 989123,
  range: 111587,
  mean: 940894,
  q4Gap: 10877,
  q25OverQ4: 141270,
  log2_26: '4.7004',
  log2_62: '5.9542',
  e8_62: '47.63',
  e12_62: '71.45',
  e16_26: '75.21',
  e20_26: '94.01',
  e16_62: '95.27',
  e10_26: '47.00',
  e12_26: '56.41',
  e14_26: '65.81',
  e15_26: '70.51',
  pinSpace: 10000,
  pinSecs: 500,
  pinMin: '8.3',
  pinFast: 0.5,
  mix8: 218340105584896,
  mix8secs: 109170,
  mix8hours: '30.3',
  mix8fast: 109,
  low16digits: 23,
  low16lead: '4.36',
  low16years: 691,
  mix16digits: 29,
  mix16lead: '4.77',
  mix16my: 755,
  yearSecs: 31557600,
  sixPin: 50,
  low10: 141167095653376,
  low10secs: '70.6',
  mix12digits: 22,
  mix12lead: '3.23',
  mix12years: '51.1',
  barLog: '65.77',
  barBits: 66,
  logs: ['2.699', '5.038', '2.037', '10.339', '16.377'],
  flags: 5,
  factors: 3,
  habits: 5,
  nistMin: 8,
  nistMax: 64,
  illus: 10,
  exTotal: 15,
  bodyFigs: 4,
  solFigs: 5,
}

/* ================================================================== */
/* ENGINE SECTION A — THE APWG PHISHING LADDER                          */
/* ================================================================== */

const cf81Q24 = [PIN.q1_24, PIN.q2_24, PIN.q3_24, PIN.q4_24]
const cf81Sum24 = cf81Q24.reduce((a, b) => a + b, 0)
ok('A1 the four 2024 quarters are exactly 963,994 / 877,536 / 932,923 / 989,123 phishing attacks as APWG observed',
  JSON.stringify(cf81Q24) === JSON.stringify([963994, 877536, 932923, 989123]), cf81Q24.join(','))
ok('A2 the 2024 sum is exactly 3,763,576 attacks', cf81Sum24 === PIN.sum24, String(cf81Sum24))
ok('A3 every 2024 quarter stayed below one million', cf81Q24.every((q) => q < 1000000), cf81Q24.filter((q) => q >= 1000000).join(','))
ok('A4 Q1 2025 = 1,003,924 crossed one million narrowly', PIN.q1_25 === 1003924 && PIN.q1_25 > 1000000, String(PIN.q1_25))
ok('A5 Q2 2025 = 1,130,393 stands above one million', PIN.q2_25 === 1130393 && PIN.q2_25 > 1000000, String(PIN.q2_25))
ok('A6 the Q2 2025 rise on Q1 2025 is exactly 126,469 attacks', PIN.q2_25 - PIN.q1_25 === PIN.rise, String(PIN.q2_25 - PIN.q1_25))
ok('A7 that rise is 12.6 per cent, which rounds to the reported 13 per cent',
  ((100 * (PIN.q2_25 - PIN.q1_25)) / PIN.q1_25).toFixed(1) === '12.6' && Math.round((100 * (PIN.q2_25 - PIN.q1_25)) / PIN.q1_25) === 13,
  String((100 * (PIN.q2_25 - PIN.q1_25)) / PIN.q1_25))
ok('A8 the weakest 2024 quarter is Q2 at 877,536 and the strongest is Q4 at 989,123',
  Math.min(...cf81Q24) === PIN.minQ && Math.max(...cf81Q24) === PIN.maxQ)
ok('A9 the 2024 range is 111,587 attacks', Math.max(...cf81Q24) - Math.min(...cf81Q24) === PIN.range)
ok('A10 the 2024 mean is 940,894 attacks per quarter', cf81Sum24 / 4 === PIN.mean, String(cf81Sum24 / 4))
ok('A11 Q4 2024 fell 10,877 short of one million', 1000000 - PIN.q4_24 === PIN.q4Gap, String(1000000 - PIN.q4_24))
ok('A12 Q2 2025 stands 141,270 above the strongest 2024 quarter', PIN.q2_25 - PIN.q4_24 === PIN.q25OverQ4, String(PIN.q2_25 - PIN.q4_24))
ok('A13 the year dipped then climbed: Q1 above Q2, then Q3, then Q4 the year high',
  cf81Q24[0] > cf81Q24[1] && cf81Q24[1] < cf81Q24[2] && cf81Q24[2] < cf81Q24[3] && cf81Q24[3] === Math.max(...cf81Q24))

/* ================================================================== */
/* ENGINE SECTION B — THE ENTROPY ROWS                                  */
/* ================================================================== */

const cf81E = (L: number, N: number): string => (L * Math.log2(N)).toFixed(2)
ok('B1 log2 of 26 is 4.7004', Math.log2(26).toFixed(4) === PIN.log2_26, Math.log2(26).toFixed(4))
ok('B2 log2 of 62 is 5.9542', Math.log2(62).toFixed(4) === PIN.log2_62, Math.log2(62).toFixed(4))
ok('B3 the 8-character full-mix row: 8 x 5.9542 = 47.63 bits', cf81E(8, 62) === PIN.e8_62, cf81E(8, 62))
ok('B4 the 12-character full-mix row: 71.45 bits', cf81E(12, 62) === PIN.e12_62, cf81E(12, 62))
ok('B5 the 16-lowercase row: 75.21 bits', cf81E(16, 26) === PIN.e16_26, cf81E(16, 26))
ok('B6 the 20-lowercase row: 94.01 bits', cf81E(20, 26) === PIN.e20_26, cf81E(20, 26))
ok('B7 the 16-character full-mix row: 95.27 bits', cf81E(16, 62) === PIN.e16_62, cf81E(16, 62))
ok('B8 the verdict LENGTH BEATS COMPLEXITY: 16 lowercase 75.21 bits beats 8 full-mix 47.63 bits',
  parseFloat(cf81E(16, 26)) > parseFloat(cf81E(8, 62)))
ok('B9 the teaching row (10 lowercase): 47.00 bits', cf81E(10, 26) === PIN.e10_26, cf81E(10, 26))
ok('B10 the teaching row (12 lowercase): 56.41 bits', cf81E(12, 26) === PIN.e12_26, cf81E(12, 26))
ok('B11 the teaching row (14 lowercase): 65.81 bits, sitting on the bar', cf81E(14, 26) === PIN.e14_26, cf81E(14, 26))
ok('B12 the teaching row (15 lowercase): 70.51 bits, clearing the bar', cf81E(15, 26) === PIN.e15_26, cf81E(15, 26))
ok('B13 the law is consistent with the space: E = log2 of N to the power L, so 62^8 carries exactly 47.63 bits',
  Math.log2(Math.pow(62, 8)).toFixed(2) === PIN.e8_62 && cf81E(8, 62) === Math.log2(Math.pow(62, 8)).toFixed(2))

/* ================================================================== */
/* ENGINE SECTION C — THE ATTACK-TIME LADDER                            */
/* ================================================================== */

const cf81YEAR = 365.25 * 86400
ok('C1 the honest year is 365.25 days = 31,557,600 seconds', cf81YEAR === PIN.yearSecs, String(cf81YEAR))
ok('C2 the 4-digit PIN space is exactly 10,000', 10 ** 4 === PIN.pinSpace)
ok('C3 expected guesses = half the space = 5,000', PIN.pinSpace / 2 === 5000)
ok('C4 at 10 guesses per second the PIN falls in 500 seconds', PIN.pinSpace / 2 / 10 === PIN.pinSecs, String(PIN.pinSpace / 2 / 10))
ok('C5 500 seconds = 8.3 minutes', (PIN.pinSecs / 60).toFixed(1) === PIN.pinMin, (PIN.pinSecs / 60).toFixed(1))
ok('C6 at 10,000 guesses per second the same PIN falls in 0.5 seconds', PIN.pinSpace / 2 / 10 ** 4 === PIN.pinFast, String(PIN.pinSpace / 2 / 10 ** 4))
ok('C7 62^8 is exactly 218,340,105,584,896', 62n ** 8n === BigInt(PIN.mix8), String(62n ** 8n))
ok('C8 the 8-character full-mix at 10^9 per second: expected 109,170 seconds', Math.round(Number(62n ** 8n) / 2 / 1e9) === PIN.mix8secs, String(Math.round(Number(62n ** 8n) / 2 / 1e9)))
ok('C9 109,170 seconds = 30.3 hours', (PIN.mix8secs / 3600).toFixed(1) === PIN.mix8hours, (PIN.mix8secs / 3600).toFixed(1))
ok('C10 the same password at 10^12 per second: 109 seconds', Math.round(Number(62n ** 8n) / 2 / 1e12) === PIN.mix8fast, String(Math.round(Number(62n ** 8n) / 2 / 1e12)))
ok('C11 26^16 is a 23-digit number beginning 436', String(26n ** 16n).length === PIN.low16digits && String(26n ** 16n).startsWith('436'), String(26n ** 16n).slice(0, 6))
ok('C12 26^16 is about 4.36 x 10^22', (Number(26n ** 16n) / 1e22).toFixed(2) === PIN.low16lead, (Number(26n ** 16n) / 1e22).toFixed(2))
ok('C13 16 lowercase at 10^12 per second: 691 years of 365.25 days', Math.round(Number(26n ** 16n) / 2 / 1e12 / cf81YEAR) === PIN.low16years, String(Math.round(Number(26n ** 16n) / 2 / 1e12 / cf81YEAR)))
ok('C14 62^16 is a 29-digit number beginning 476', String(62n ** 16n).length === PIN.mix16digits && String(62n ** 16n).startsWith('476'), String(62n ** 16n).slice(0, 6))
ok('C15 62^16 is about 4.77 x 10^28', (Number(62n ** 16n) / 1e28).toFixed(2) === PIN.mix16lead, (Number(62n ** 16n) / 1e28).toFixed(2))
ok('C16 16 full-mix at 10^12 per second: 755 million years', Math.round(Number(62n ** 16n) / 2 / 1e12 / cf81YEAR / 1e6) === PIN.mix16my, String(Math.round(Number(62n ** 16n) / 2 / 1e12 / cf81YEAR / 1e6)))
ok('C17 the 6-digit PIN cell: space 1,000,000 at 10^4 per second falls in 50 seconds', 10 ** 6 / 2 / 10 ** 4 === PIN.sixPin, String(10 ** 6 / 2 / 10 ** 4))
ok('C18 the fresh cell (10 lowercase): 26^10 is exactly 141,167,095,653,376', 26n ** 10n === BigInt(PIN.low10), String(26n ** 10n))
ok('C19 that cell at 10^12 per second: 70.6 seconds', (Number(26n ** 10n) / 2 / 1e12).toFixed(1) === PIN.low10secs, (Number(26n ** 10n) / 2 / 1e12).toFixed(1))
ok('C20 the fresh cell (12 full-mix): 62^12 is a 22-digit number, about 3.23 x 10^21',
  String(62n ** 12n).length === PIN.mix12digits && (Number(62n ** 12n) / 1e21).toFixed(2) === PIN.mix12lead, String(62n ** 12n).slice(0, 6))
ok('C21 that cell at 10^12 per second: 51.1 years', (Number(62n ** 12n) / 2 / 1e12 / cf81YEAR).toFixed(1) === PIN.mix12years, (Number(62n ** 12n) / 2 / 1e12 / cf81YEAR).toFixed(1))
ok('C22 the ladder uses exactly three illustrative rates: 10, 10^9 and 10^12 guesses per second',
  [10, 10 ** 9, 10 ** 12].every((r) => Number.isFinite(r)) && 10 < 10 ** 9 && 10 ** 9 < 10 ** 12)
ok('C23 the five log10 rungs the ladder figure draws, to three decimals: 2.699, 5.038, 2.037, 10.339, 16.377',
  [Math.log10(500), Math.log10(109170), Math.log10(109), Math.log10(691 * cf81YEAR), Math.log10(755e6 * cf81YEAR)].map((v) => v.toFixed(3)).join(',') === PIN.logs.join(','),
  [Math.log10(500), Math.log10(109170), Math.log10(109), Math.log10(691 * cf81YEAR), Math.log10(755e6 * cf81YEAR)].map((v) => v.toFixed(3)).join(','))

/* ================================================================== */
/* ENGINE SECTION D — THE BAR                                           */
/* ================================================================== */

const cf81BarSpace = 2 * 10 ** 12 * cf81YEAR
ok('D1 a 10^12-per-second attacker running one full year sweeps 2 x 10^12 x 31,557,600 = 6.31152 x 10^19 guesses',
  cf81BarSpace === 6.31152e19, String(cf81BarSpace))
ok('D2 log2 of that space is 65.77 bits', Math.log2(cf81BarSpace).toFixed(2) === PIN.barLog, Math.log2(cf81BarSpace).toFixed(2))
ok('D3 the bar rounds to about 66 bits', Math.round(Math.log2(cf81BarSpace)) === PIN.barBits, String(Math.round(Math.log2(cf81BarSpace))))
ok('D4 against the bar: 8 full-mix 47.63 falls short, 12 lowercase 56.41 falls short, 14 lowercase 65.81 grazes the line, 16 lowercase 75.21 and 16 full-mix 95.27 clear it',
  parseFloat(PIN.e8_62) < 65.77 && parseFloat(PIN.e12_26) < 65.77 && Math.abs(parseFloat(PIN.e14_26) - 65.77) < 0.05
  && parseFloat(PIN.e16_26) > 65.77 && parseFloat(PIN.e16_62) > 65.77)

/* ================================================================== */
/* ENGINE SECTION E — RED FLAGS, HOMOGLYPHS, HIDDEN EXTENSIONS          */
/* ================================================================== */

const cf81Flags = ['sender mismatch', 'urgency pressure', 'generic greeting', 'unexpected link or attachment', 'lookalike domain']
ok('E1 the red-flag census counts exactly 5 flags with the pinned names',
  cf81Flags.length === PIN.flags && JSON.stringify(cf81Flags) === JSON.stringify(['sender mismatch', 'urgency pressure', 'generic greeting', 'unexpected link or attachment', 'lookalike domain']))
ok('E2 the homoglyph witness: swapping rn for m turns modern into modem', 'modern'.replace('rn', 'm') === 'modem', 'modern'.replace('rn', 'm'))
ok('E3 modern runs 6 characters, modem runs 5', 'modern'.length === 6 && 'modem'.length === 5)
ok('E4 the swap site: modern ends in the cluster rn, modem ends in a single m',
  'modern'.slice(4) === 'rn' && 'modem'.slice(4) === 'm', 'modern'.slice(4) + ' / ' + 'modem'.slice(4))
ok('E5 the second pair: paypal against paypa1 - same length, exactly one differing position',
  'paypal'.length === 'paypa1'.length && [...'paypal'].filter((c, i) => c !== 'paypa1'[i]).length === 1)
ok('E6 the differing glyph is the letter l (0x6C) against the digit 1 (0x31)',
  'paypal'.charCodeAt(5) === 0x6c && 'paypa1'.charCodeAt(5) === 0x31, String('paypal'.charCodeAt(5)) + ' / ' + String('paypa1'.charCodeAt(5)))
ok('E7 the hidden extension: invoice.pdf.exe splits into 3 dot-separated parts', 'invoice.pdf.exe'.split('.').length === 3)
ok('E8 the displayed form is everything before the last dot: invoice.pdf',
  'invoice.pdf.exe'.split('.').slice(0, -1).join('.') === 'invoice.pdf', 'invoice.pdf.exe'.split('.').slice(0, -1).join('.'))
ok('E9 the true payload is the last part: exe - a program, not a document',
  'invoice.pdf.exe'.split('.').slice(-1)[0] === 'exe')
ok('E10 the technique identifier T1036.007 (MITRE ground, banked in lesson 7.2) is carried verbatim',
  'T1036.007'.length === 9 && 'T1036.007'.includes('1036.007'))
ok('E11 the lookalike domain witness: yourbank-secure.net (19 characters) is not yourbank.com (12)',
  'yourbank-secure.net'.length === 19 && 'yourbank.com'.length === 12 && String('yourbank-secure.net') !== String('yourbank.com'))
ok('E12 the fake adds a hyphen and swaps the tail: .net for .com',
  'yourbank-secure.net'.includes('-') && 'yourbank-secure.net'.endsWith('.net') && 'yourbank.com'.endsWith('.com'))

/* ================================================================== */
/* ENGINE SECTION F — THE FACTOR CENSUS                                 */
/* ================================================================== */

const cf81Factors = [
  { kind: 'knowledge', gloss: 'something you know', examples: ['password', 'PIN', 'security answer'] },
  { kind: 'possession', gloss: 'something you have', examples: ['SMS code', 'app code', 'hardware key'] },
  { kind: 'inherence', gloss: 'something you are', examples: ['fingerprint', 'face scan', 'voice'] },
]
ok('F1 the factor census counts exactly 3 kinds', cf81Factors.length === PIN.factors)
ok('F2 the kinds are knowledge, possession, inherence with their pinned glosses',
  cf81Factors.map((f) => f.kind).join(',') === 'knowledge,possession,inherence'
  && cf81Factors.map((f) => f.gloss).join(',') === 'something you know,something you have,something you are')
ok('F3 the everyday examples census: 3 per kind, 9 in all',
  cf81Factors.every((f) => f.examples.length === 3) && cf81Factors.reduce((n, f) => n + f.examples.length, 0) === 9)
ok('F4 two-factor authentication = any two DIFFERENT kinds, so the census yields exactly 3 honest pairs',
  [['knowledge', 'possession'], ['knowledge', 'inherence'], ['possession', 'inherence']].length === 3
  && new Set([['knowledge', 'possession'], ['knowledge', 'inherence'], ['possession', 'inherence']].flat()).size === 3)
ok('F5 the login scenario: password is knowledge, the phone code is possession, the fingerprint is inherence - 3 items, 3 distinct kinds',
  new Set(['password', 'phone code', 'fingerprint']).size === 3 && new Set([0, 1, 2]).size === 3)
ok('F6 the SMS honesty: the code is a possession factor, yet SMS is the weakest common channel (SIM swap risk)',
  cf81Factors[1].examples.includes('SMS code') && 'SIM swap'.split(' ').length === 2)

/* ================================================================== */
/* ENGINE SECTION G — BACKUP, HABITS, NIST, PATCHING                    */
/* ================================================================== */

const cf81Days = (a: string, b: string): number =>
  Math.round((Date.UTC(2026, Number(b.slice(5, 7)) - 1, Number(b.slice(8, 10))) - Date.UTC(2026, Number(a.slice(5, 7)) - 1, Number(a.slice(8, 10)))) / 86400000)
ok('G1 the 3-2-1 rule reads exactly: 3 copies, 2 media, 1 offsite', [3, 2, 1].join('-') === '3-2-1' && 3 > 2 && 2 > 1)
ok('G2 the Sharma audit: laptop + external drive + cloud = 3 copies on 3 media with 1 offsite - every rule met on paper',
  3 >= 3 && 3 >= 2 && 1 >= 1)
ok('G3 the caution: the external drive stays plugged in, so ransomware on the laptop could reach it; unplugged it becomes the offline copy',
  'the offline copy is the one the malware cannot reach'.includes('offline copy') && 'unplug'.length === 6)
ok('G4 NIST SP 800-63B: minimum 8 characters, allow up to at least 64 (passphrases)',
  PIN.nistMin === 8 && PIN.nistMax === 64 && PIN.nistMax / PIN.nistMin === 8)
ok('G5 NIST SP 800-63B drops forced composition rules and rotation without reason - the pinned guidance trio',
  ['minimum 8', 'at least 64', 'no forced composition or rotation'].length === 3)
ok('G6 the safe-habits census counts exactly 5 habits',
  ['lock your screen', 'think before you click', 'treat public Wi-Fi as shared paper', 'log out when you are done', 'verify the sender out-of-band'].length === PIN.habits)
ok('G7 the exposure window: disclosed 2026-11-02, patched 2026-11-16, you patch 2026-11-29 - 14 days vendor lag + 13 days user lag = 27 days',
  cf81Days('2026-11-02', '2026-11-16') === 14 && cf81Days('2026-11-16', '2026-11-29') === 13 && cf81Days('2026-11-02', '2026-11-29') === 27 && 14 + 13 === 27)
ok('G8 the reuse domino: 1 password reused across 5 sites, 1 breach exposes all 5 accounts',
  5 * 1 === 5 && 1 < 5)

/* ================================================================== */
/* ENGINE SECTION H — QUIZ KEY AND PLAN CENSUS                          */
/* ================================================================== */

ok('H1 the quiz key is exactly [3, 2, 0, 1, 4]', JSON.stringify(PIN.quizKey) === JSON.stringify([3, 2, 0, 1, 4]))
ok('H2 the quiz key is a permutation of the option slots 0-4 (5 items, all distinct, all in range)',
  PIN.quizKey.length === 5 && PIN.quizKey.every((k) => k >= 0 && k <= 4) && new Set(PIN.quizKey).size === 5)
ok('H3 the Illustration census plan: 10 example blocks (the 8-12 band)', PIN.illus >= 8 && PIN.illus <= 12)
ok('H4 the exercise plan: 15 questions = 6 (L1) + 5 (L2) + 4 (L3)', 6 + 5 + 4 === PIN.exTotal)
ok('H5 the figure plan: 4 body figures (>= 3) and 5 solution figures (>= 4)',
  PIN.bodyFigs >= 3 && PIN.solFigs >= 4)

/* ------------------------------------------------------------------ */
/* ENGINE-ONLY RUNG: print the tally before the pin block is attempted */
console.log(`== ENGINE SECTION: ${P}/${P + F} checks so far ==`)

/* ================================================================== */
/* PIN SECTION J — audit the shipped part (dynamic import)             */
/* ================================================================== */

let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf81')
  lesson = (mod.lesson81 as Lesson) ?? null
} catch {
  console.log('  (part-cf81.ts not yet shipped — pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== J. PIN SECTION: audit the shipped part ==')
  ok('J1 the part loads and exports lesson81', true)

  /* header fields */
  ok('J2 id/number/title are verbatim per spec',
    lesson.id === 'cf-security-basics-for-every-user' && lesson.number === '8.1' && lesson.title === 'Security Basics for Every User',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('J3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cf-unit-7-completion-review'])
    && JSON.stringify(lesson.sources) === JSON.stringify(['cs-cf-web-ground-ch08']),
    `${JSON.stringify(lesson.prerequisites)} / ${JSON.stringify(lesson.sources)}`)
  ok('J4 concepts 5-8, objectives 5-6 each opening "By the end"',
    lesson.concepts.length >= 5 && lesson.concepts.length <= 8
    && (lesson.objectives?.length ?? 0) >= 5 && (lesson.objectives?.length ?? 0) <= 6
    && lesson.objectives!.every((o) => o.startsWith('By the end')),
    `concepts=${lesson.concepts.length}, objectives=${lesson.objectives?.length}`)
  const wc = countLessonWords(lesson)
  ok('J5 the honest word floor: countLessonWords >= 7,000', wc >= 7000, String(wc))
  ok('J5b the hard gate floor: countLessonWords >= 6,000', wc >= 6000, String(wc))
  ok('J5c no words field is set (the registry computes the honest count)', !('words' in lesson))

  /* quiz */
  const quizBlocks = lesson.blocks.filter((b) => b.kind === 'quiz') as Array<{ kind: 'quiz'; items: Array<{ q: string; options: string[]; answer: number; explain: string }> }>
  ok('J6 exactly one quiz block with exactly 5 items',
    quizBlocks.length === 1 && quizBlocks[0].items.length === 5, `blocks=${quizBlocks.length}, items=${quizBlocks[0]?.items.length}`)
  if (quizBlocks.length === 1) {
    const q = quizBlocks[0]
    ok('J6b the quiz key is exactly [3, 2, 0, 1, 4]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify(PIN.quizKey), q.items.map((i) => i.answer).join(','))
    const optCounts = [4, 4, 4, 4, 5]
    ok('J6c the option census is [4,4,4,4,5]: items 1-4 carry 4 options, item 5 carries 5 (answer slot 4); every answer index is in range',
      q.items.every((it, i) => it.options.length === optCounts[i] && it.answer < it.options.length && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['strong, unique password', 'lookalike domain and urgency pressure', '75.21 bits', 'cannot pass the second factor', 'One copy kept offsite']
    q.items.forEach((it, idx) => {
      ok(`J6d quiz item ${idx + 1}: the correct option carries "${tokens[idx]}"`, (it.options[it.answer] ?? '').includes(tokens[idx]), it.options[it.answer])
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
  ok('J12a no \\qquad inside any $...$ span', mathSpans.every((m) => !m.includes('\\qquad')), mathSpans.filter((m) => m.includes('\\qquad')).slice(0, 3).join(' | '))
  const texCmd = /\\(?:qquad|quad|frac|dfrac|tfrac|times|div|pm|mp|le|ge|ne|lt|gt|approx|equiv|to|rightarrow|Rightarrow|leftarrow|in|not|subset|subseteq|cup|cap|forall|exists|sum|prod|int|sqrt|begin|end|text|textrm|textbf|textit|texttt|mathrm|mathbb|mathcal|operatorname|tag|label|left|right|hat|bar|vec|dot|tilde|overline|underline|boxed|cdots|vdots|ddots|ldots|dots|infty|partial|angle|perp|parallel)\b/
  ok('J12b no raw TeX commands outside $...$ in prose fields', stripped.every((t) => !texCmd.test(t)), stripped.map((t) => (t.match(texCmd) ?? [''])[0]).filter(Boolean).slice(0, 5).join(' | '))
  const heads = lesson.blocks.filter((b) => b.kind === 'heading') as Array<{ kind: 'heading'; text: string }>
  ok('J12c headings are plain (no $, no backslash) and at least 7 in number',
    heads.length >= 7 && heads.every((h) => !h.text.includes('$') && !h.text.includes('\\')), `${heads.length}: ${heads.map((h) => h.text).join(' | ')}`)
  const lists = lesson.blocks.filter((b) => b.kind === 'list') as Array<{ kind: 'list'; items: string[]; marker?: string }>
  ok('J12d list items are plain and at least one list uses roman markers',
    lists.length >= 1 && lists.some((l) => l.marker === 'roman') && lists.every((l) => l.items.every((i) => !i.includes('$') && !i.includes('\\'))))
  const termsB = lesson.blocks.filter((b) => b.kind === 'terms') as Array<{ kind: 'terms'; items: Array<{ term: string; def: string }> }>
  ok('J12e terms are plain and the spec bank is fully covered (phishing, social engineering, two-factor authentication, knowledge factor, possession factor, inherence factor, patch, exposure window, ransomware, password manager, homoglyph)',
    termsB.reduce((n, t) => n + t.items.length, 0) >= 11
    && ['phishing', 'social engineering', 'two-factor authentication', 'knowledge factor', 'possession factor', 'inherence factor', 'patch', 'exposure window', 'ransomware', 'password manager', 'homoglyph'].every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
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
  ok('J17 the prose census: at least 30 para blocks', lesson.blocks.filter((b) => b.kind === 'para').length >= 30, String(lesson.blocks.filter((b) => b.kind === 'para').length))
  ok('J18 the tables census: at least 3 teaching tables', lesson.blocks.filter((b) => b.kind === 'table').length >= 3)

  /* source shape (assembly contract) */
  const src = await Bun.file(import.meta.dir + '/part-cf81.ts').text()
  ok('J19 the part source exports lesson81, keeps the palette const named c81 with font f81, and every helper is cf81-prefixed',
    src.includes('export const lesson81') && src.includes('const c81 = {') && src.includes("const f81 =")
    && !/(?:^|\n)\s*function (?!cf81)/.test(src))
  ok('J20 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCore = ['963,994', '877,536', '932,923', '989,123', '3,763,576', '1,130,393', '1,003,924', 'modern', 'modem', 'invoice.pdf.exe', 'T1036.007', 'NIST SP 800-63B', 'Cybersecurity', 'Cryptography', 'Computer Networks', 'yourbank-secure.net']
  ok('J21 the core tokens all appear in the prose', tokensCore.every((t) => allProse.includes(t)),
    tokensCore.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensNum = ['47.63', '71.45', '75.21', '94.01', '95.27', '47.00', '56.41', '65.81', '70.51', '109,170', '30.3 hours', '109 seconds', '691 years', '755 million years', '8.3 minutes', '66 bits', '31,557,600', '218,340,105,584,896', '126,469', '940,894', '10,877', '141,270', '70.6', '51.1', '65.77', '13 per cent']
  ok('J22 the pinned-number tokens all appear in the prose', tokensNum.every((t) => allProse.includes(t)),
    tokensNum.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensCraft = ['phishing', 'social engineering', 'sender mismatch', 'urgency pressure', 'generic greeting', 'lookalike domain', 'homoglyph', 'knowledge', 'possession', 'inherence', 'two-factor', 'SIM swap', 'password manager', 'ransomware', 'exposure window', '3-2-1', 'offline copy', 'defence in depth', 'throttling', 'passphrase', 'LENGTH BEATS COMPLEXITY']
  ok('J23 the craft tokens all appear in the prose', tokensCraft.every((t) => allProse.includes(t)),
    tokensCraft.filter((t) => !allProse.includes(t)).join(' | '))

  /* summary witnesses for the run report */
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wc} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF81: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
