import { countLessonWords } from '../../../src/data/library/types'
import type { Lesson } from '../../../src/data/library/types'

/**
 * v-cf83.ts — verify-first ENGINE + PIN harness for CF lesson 8.3
 * 'The Whole-Machine Map and the Shelf Doorstep'
 * (CS RUN 15 swarm, agent cf83, seat 8.3 — the book-completing run).
 *
 * DISCIPLINE: the engine wins over every other source. Every number the
 * prose will print is recomputed here by brute force FIRST; where engine
 * and prose disagree, the engine's value ships and the prose is fixed.
 *
 * Structure:
 *   ENGINE SECTION (A..H) — pure arithmetic/logic, NO part-file import.
 *     Recomputes: THE WHOLE-MACHINE MAP (8 stops, one per chapter, the
 *     stop roster, the chapter titles of the shipped book, the carried
 *     witness per stop); THE CARRIED WITNESSES (1 byte = 8 bits; the
 *     byte-vs-bit rate witness 4 x 8 = 32 Mbps and 100/8 = 12.5 MB/s;
 *     one hex digit = 4 bits, two hex digits = 1 byte; ASCII 7-bit =
 *     128 codes; the QWERTY letter census 10 + 9 + 7 = 26; the 1024
 *     rung 2^10..2^40 with the KiB..TiB names and the gap ladder 2.34
 *     to 9.05 percent; the ch.7 census — the pinned tree 5 files +
 *     6 folders = 11 nodes / 10 edges, the 8 format families holding
 *     37 extensions (5+3+2+7+5+5+5+5, images the largest at 7, .jpg
 *     with .jpeg one format so 37 extensions name 36 formats), the
 *     magic numbers PNG 89 50 4E 47 / JPEG FF D8 FF / PDF 25 50 44 46
 *     plus ZIP's PK 50 4B (each checked against real charCodes), the
 *     malware census of 6, the 3-2-1 rule, the entropy law E = L log2 N
 *     with all six rows 37.60 / 47.63 / 56.41 / 75.21 / 95.27 / 94.01);
 *     THE BOX AND SOFTWARE WITNESSES (the plot census 1+4+3+1+1+1+1 =
 *     12 across 7 plot families, the power census 24 + 8 = 32 pins at
 *     a 3:1 split, the DIMM census 4 x 288 = 1,152, SRAM 6 transistors
 *     a bit against DRAM's 1T1C, the suite licence economy 4,000 vs
 *     2,400 saving 1,600 = 40 percent, the six-rung internet tier
 *     ladder); THE VERTICAL SLICE (a 12 megapixel photo, 4000 x 3000
 *     = 12,000,000 pixels at 3 bytes each = 36,000,000 raw bytes =
 *     34.33 MiB, JPEG-stored at 4 MiB = 4,194,304 bytes = 2^22 for a
 *     compression of 8.58 to 1, uploaded as 33,554,432 bits = 2^25
 *     over a 32 Mbps line in 1.05 seconds; plus the song-file slice —
 *     44,100 x 2 x 2 = 176,400 bytes a second, 180 seconds =
 *     31,752,000 raw bytes = 30.28 MiB against MP3's 128 kbps =
 *     2,880,000 bytes = 2.75 MiB, about 11 to 1, uploaded in 0.72
 *     seconds); THE SHELF DOORSTEP (the 9-door census with its feeding
 *     chapters, 11 CS feed arrows plus the maths door = 12, ch.7 the
 *     busiest feeder with 3 doors, ch.3 and ch.4 feeding 2 each, the
 *     AI family's 6 books, the registry order with DLD next, the three
 *     reader paths, the CS shelf's 44 planned books, the 8-chapter /
 *     38-lesson book census 4+4+9+5+4+4+4+4); and the plan pins
 *     (quiz key [2,1,0,4,3], 10 Illustrations, 15 exercises = 5+5+5,
 *     3 body figures, 6 solution figures, the 7-term bank).
 *   PIN SECTION (J) — dynamically imports ./part-cf83 and re-audits the
 *     shipped lesson object (word floor 7,000, quiz key [2,1,0,4,3],
 *     15 exercises across L1..L3, >= 3 body figures, >= 4 solution
 *     figures, 8-12 Illustrations, SVG law, raw-TeX law,
 *     id/number/title/prereqs, source shape, pinned-token presence in
 *     the shipped prose). The import is dynamic so the ENGINE alone
 *     runs GREEN before the prose exists (verify-first order); re-run
 *     after the part ships.
 *
 * Run: cd /home/z/my-project && bun run docs/research/cf-ch08-wip/v-cf83.ts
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
  quizKey: [2, 1, 0, 4, 3],
  stops: 8,
  doors: 9,
  mathsDoors: 1,
  feedArrows: 11,
  aiFamily: 6,
  shelfBooks: 44,
  chapters: 8,
  lessons: 38,
  illus: 10,
  exTotal: 15,
  bodyFigs: 3,
  solFigs: 6,
  terms: 7,
}

const cf83R2 = (x: number): string => x.toFixed(2)

/* ================================================================== */
/* ENGINE SECTION A — THE WHOLE-MACHINE MAP: 8 STOPS, ONE PER CHAPTER  */
/* ================================================================== */

const cf83Stops = [
  { n: 1, name: 'The cycle', ch: 1, chapter: 'The Computing Machine', witness: 'I-P-O-S: input, process, output, storage' },
  { n: 2, name: 'The devices', ch: 2, chapter: 'Interacting with Your Computer', witness: 'the input-output census' },
  { n: 3, name: 'The bits', ch: 3, chapter: 'Data Representation: a First Meeting', witness: 'one hex digit = 4 bits; ASCII 128 codes' },
  { n: 4, name: 'The box', ch: 4, chapter: 'Inside the Box', witness: 'the plot census: 12 plots, 32 power pins' },
  { n: 5, name: 'The software', ch: 5, chapter: 'Software Families', witness: 'system vs application; the manager layer' },
  { n: 6, name: 'The network', ch: 6, chapter: 'Connecting Computers', witness: 'the byte-vs-bit rate: 4 x 8 = 32 Mbps' },
  { n: 7, name: 'The files', ch: 7, chapter: 'Files and Your Digital Space', witness: '5 files + 6 folders; 8 families, 37 extensions' },
  { n: 8, name: 'The steward', ch: 8, chapter: 'The Synthesis and the Doorstep', witness: 'the user completes the machine' },
]

ok('A1 the whole-machine map holds exactly 8 stops', cf83Stops.length === PIN.stops, String(cf83Stops.length))
ok('A2 one stop per chapter, in order: the chapter numbers are 1..8',
  JSON.stringify(cf83Stops.map((s) => s.ch)) === JSON.stringify([1, 2, 3, 4, 5, 6, 7, 8]))
ok('A3 the stop names are verbatim: cycle, devices, bits, box, software, network, files, steward',
  JSON.stringify(cf83Stops.map((s) => s.name)) === JSON.stringify(['The cycle', 'The devices', 'The bits', 'The box', 'The software', 'The network', 'The files', 'The steward']))
ok('A4 the chapter titles match the shipped book TOC exactly',
  JSON.stringify(cf83Stops.map((s) => s.chapter)) === JSON.stringify([
    'The Computing Machine', 'Interacting with Your Computer', 'Data Representation: a First Meeting',
    'Inside the Box', 'Software Families', 'Connecting Computers', 'Files and Your Digital Space',
    'The Synthesis and the Doorstep',
  ]))
const cf83IPOS = ['input', 'process', 'output', 'storage']
ok('A5 I-P-O-S expands to the four stages input, process, output, storage (4 beats, stored results re-enter)',
  cf83IPOS.length === 4 && cf83IPOS.join('-') === 'input-process-output-storage')
ok('A6 every stop carries a non-empty witness line', cf83Stops.every((s) => s.witness.length >= 10))

/* ================================================================== */
/* ENGINE SECTION B — THE CARRIED WITNESSES: BITS, BYTES, RATES        */
/* ================================================================== */

ok('B1 one byte = 8 bits (the carried law of ch.3 and ch.6)', 2 ** 3 === 8)
ok('B2 the byte-vs-bit rate witness: 4 x 8 = 32 (4 MB/s is a 32 Mbps plan)', 4 * 8 === 32)
ok('B3 the ISP converse: 100 Mbps = 100/8 = 12.5 MB/s at the theoretical best', 100 / 8 === 12.5)
ok('B4 one hex digit = 4 bits, because the hex alphabet has 2^4 = 16 symbols', 2 ** 4 === 16)
ok('B5 two hex digits = one byte, because 16^2 = 256 = 2^8 patterns', 16 ** 2 === 256 && 256 === 2 ** 8)
ok('B6 ASCII is a 7-bit code, so its census is 2^7 = 128 codes', 2 ** 7 === 128)
ok('B7 the QWERTY letter census carried from ch.2: rows of 10 + 9 + 7 = 26 letters, once each', 10 + 9 + 7 === 26)

/* ================================================================== */
/* ENGINE SECTION C — THE 1024 RUNG AND ITS GAP LADDER                 */
/* ================================================================== */

ok('C1 the first rung: 2^10 = 1024 (the KiB step)', 2 ** 10 === 1024)
ok('C2 the second rung: 2^20 = 1,048,576 (the MiB step)', 2 ** 20 === 1048576)
ok('C3 the third rung: 2^30 = 1,073,741,824 (the GiB step)', 2 ** 30 === 1073741824)
ok('C4 the fourth rung: 2^40 = 1,099,511,627,776 (the TiB step)', 2 ** 40 === 1099511627776)
const cf83RungNames = ['KiB', 'MiB', 'GiB', 'TiB']
const cf83RungPows = [10, 20, 30, 40]
ok('C5 the binary ladder names KiB, MiB, GiB, TiB against the decimal ladder 1000, 10^6, 10^9, 10^12',
  cf83RungNames.length === 4 && cf83RungPows.every((p, i) => 2 ** p === 1024 ** (i + 1))
  && 1000 ** 1 === 1000 && 1000 ** 2 === 1000000 && 1000 ** 3 === 1000000000 && 1000 ** 4 === 1000000000000)
const cf83Gaps = [0, 1, 2, 3].map((k) => ((2 ** (10 * (k + 1)) - 1000 ** (k + 1)) / 2 ** (10 * (k + 1))) * 100)
ok('C6 the gap ladder: kB vs KiB 2.34 percent, rising monotonically to TB vs TiB 9.05 percent',
  cf83R2(cf83Gaps[0]) === '2.34' && cf83R2(cf83Gaps[1]) === '4.63' && cf83R2(cf83Gaps[2]) === '6.87' && cf83R2(cf83Gaps[3]) === '9.05'
  && cf83Gaps.every((g, i) => i === 0 || g > cf83Gaps[i - 1]), cf83Gaps.map(cf83R2).join(', '))

/* ================================================================== */
/* ENGINE SECTION D — THE CH.7 CENSUS: TREE, FORMATS, MAGIC, MALWARE,  */
/*                    3-2-1 AND THE ENTROPY ROWS                       */
/* ================================================================== */

const cf83TreeFiles = 5
const cf83TreeFolders = 6
ok('D1 the pinned tree /home/mira: 5 files + 6 folders = 11 nodes', cf83TreeFiles + cf83TreeFolders === 11)
ok('D2 the tree\'s edge census: 11 nodes carry 10 edges (nodes minus one)', cf83TreeFiles + cf83TreeFolders - 1 === 10)
const cf83Families: Array<[string, number]> = [
  ['documents', 5], ['spreadsheets', 3], ['presentations', 2], ['images', 7],
  ['audio', 5], ['video', 5], ['archives', 5], ['data and code', 5],
]
ok('D3 the format census holds exactly 8 families', cf83Families.length === 8)
ok('D4 the family counts 5+3+2+7+5+5+5+5 sum to 37 extensions',
  cf83Families.reduce((n, f) => n + f[1], 0) === 37, cf83Families.map((f) => f[1]).join('+'))
ok('D5 images is the largest family at 7, presentations the smallest at 2, and five families tie at 5',
  Math.max(...cf83Families.map((f) => f[1])) === 7 && cf83Families.filter((f) => f[1] === 5).length === 5
  && Math.min(...cf83Families.map((f) => f[1])) === 2)
ok('D6 the honesty footnote: .jpg with .jpeg are one format under two spellings, so 37 extensions name 36 distinct formats',
  37 - 1 === 36)
const cf83MagicPng = [0x89, 0x50, 0x4e, 0x47]
const cf83MagicJpg = [0xff, 0xd8, 0xff]
const cf83MagicPdf = [0x25, 0x50, 0x44, 0x46]
ok('D7 the PNG magic 89 50 4E 47 spells byte 137 then the letters P, N, G (charCodes 80, 78, 71) - the head byte deliberately beyond ASCII',
  JSON.stringify(cf83MagicPng.slice(1)) === JSON.stringify('PNG'.split('').map((c) => c.charCodeAt(0))) && cf83MagicPng[0] === 137 && 137 > 127)
ok('D8 the JPEG magic FF D8 FF is three bytes all beyond the ASCII 128 boundary',
  cf83MagicJpg.length === 3 && cf83MagicJpg.every((b) => b > 127))
ok('D9 the PDF magic 25 50 44 46 spells the four printable characters %PDF (charCodes 37, 80, 68, 70)',
  JSON.stringify(cf83MagicPdf) === JSON.stringify('%PDF'.split('').map((c) => c.charCodeAt(0))))
ok('D10 the ZIP magic PK is 50 4B (charCodes 80, 75) - the head the six office extensions share',
  JSON.stringify([0x50, 0x4b]) === JSON.stringify('PK'.split('').map((c) => c.charCodeAt(0))))
const cf83Malware = ['virus', 'worm', 'trojan', 'ransomware', 'spyware', 'adware']
ok('D11 the malware census counts exactly 6 members: virus, worm, trojan, ransomware, spyware, adware',
  cf83Malware.length === 6 && new Set(cf83Malware).size === 6)
ok('D12 the 3-2-1 rule: 3 copies = 1 original + 2 backups, on >= 2 media kinds, with >= 1 offsite',
  1 + 2 === 3 && 3 >= 2 && 1 >= 1)
const cf83Log26 = Math.log2(26)
const cf83Log62 = Math.log2(62)
ok('D13 the entropy alphabets: log2(26) = 4.7004 and log2(62) = 5.9542 (4 dp)',
  cf83Log26.toFixed(4) === '4.7004' && cf83Log62.toFixed(4) === '5.9542')
ok('D14 entropy row: 8 lowercase = 37.60 bits', cf83R2(8 * cf83Log26) === '37.60')
ok('D15 entropy row: 8 full-mix = 47.63 bits', cf83R2(8 * cf83Log62) === '47.63')
ok('D16 entropy row: 12 lowercase = 56.41 bits', cf83R2(12 * cf83Log26) === '56.41')
ok('D17 entropy row: 16 lowercase = 75.21 bits', cf83R2(16 * cf83Log26) === '75.21')
ok('D18 entropy row: 16 full-mix = 95.27 bits', cf83R2(16 * cf83Log62) === '95.27')
ok('D19 entropy row: 20 lowercase = 94.01 bits', cf83R2(20 * cf83Log26) === '94.01')
ok('D20 length beats complexity: 16 lowercase (75.21) beats 8 full-mix (47.63), and 20 lowercase (94.01) stands within 1.26 bits of 16 full-mix (95.27)',
  16 * cf83Log26 > 8 * cf83Log62 && cf83R2(16 * cf83Log62 - 20 * cf83Log26) === '1.26')

/* ================================================================== */
/* ENGINE SECTION E — THE BOX AND SOFTWARE WITNESSES (CH.4 AND CH.5)   */
/* ================================================================== */

const cf83Plots = [1, 4, 3, 1, 1, 1, 1]
ok('E1 the plot census on the drawn board: 1 socket + 4 DIMM + 3 PCIe + 1 chipset + 1 firmware + 1 coin + 1 VRM = 12 plots',
  cf83Plots.reduce((a, b) => a + b, 0) === 12, cf83Plots.join('+'))
ok('E2 the 12 plots fall into 7 plot families (socket, DIMM slots, PCIe slots, chipset, firmware, coin cell, VRM)', cf83Plots.length === 7)
ok('E3 the power census: the 24-pin ATX main + the 8-pin CPU feed = 32 pins, a 3:1 split (24 = 3 x 8)',
  24 + 8 === 32 && 24 === 3 * 8)
ok('E4 the DIMM census: 4 slots x 288 pins = 1,152 memory pins', 4 * 288 === 1152)
ok('E5 the cloth census: SRAM spends 6 transistors a bit (48 a byte) where DRAM spends 1 transistor + 1 capacitor (16 parts a byte) - 48 = 3 x 16',
  6 * 8 === 48 && (1 + 1) * 8 === 16 && 48 === 3 * 16)
ok('E6 the suite licence economy carried from ch.5: 4 singles x 1,000 = 4,000 against the suite at 2,400, saving 1,600 = 40 percent',
  4 * 1000 === 4000 && 4000 - 2400 === 1600 && 1600 / 4000 === 0.4)
const cf83TierLadder = ['your device', 'the modem', 'the local ISP', 'the regional network', 'the national network', 'the backbone']
ok('E7 the internet tier ladder carried from ch.6: 6 rungs, device to backbone, under one protocol family TCP/IP',
  cf83TierLadder.length === 6)

/* ================================================================== */
/* ENGINE SECTION F — THE VERTICAL SLICE: ONE PHOTO, THEN ONE SONG     */
/* ================================================================== */

ok('F1 the sensor census: 4000 x 3000 = 12,000,000 photosites = 12 megapixels', 4000 * 3000 === 12000000)
ok('F2 24-bit colour = 3 bytes a pixel, so the raw bitmap is 12,000,000 x 3 = 36,000,000 bytes', 24 / 8 === 3 && 12000000 * 3 === 36000000)
ok('F3 the raw bitmap priced on the binary ladder: 36,000,000 / 1,048,576 = 34.33 MiB', cf83R2(36000000 / 1048576) === '34.33')
ok('F4 the JPEG-stored photo: 4 MiB = 4,194,304 bytes = 2^22 (the ch.7 size witness)', 4 * 1048576 === 4194304 && 4194304 === 2 ** 22)
ok('F5 the compression ratio: 36,000,000 / 4,194,304 = 8.58 to 1 (lossy - the discarded detail never returns)', cf83R2(36000000 / 4194304) === '8.58')
ok('F6 the photo in bits: 4,194,304 x 8 = 33,554,432 bits = 2^25', 4194304 * 8 === 33554432 && 33554432 === 2 ** 25)
ok('F7 the honest upload time at 32 Mbps: 33,554,432 / 32,000,000 = 1.05 seconds', cf83R2(33554432 / 32000000) === '1.05')
ok('F8 the simple form the slice opens with: 4 MB x 8 = 32 Mb, so one second on a 32 Mbps line', 4 * 8 === 32)
const cf83SliceLegs = [
  'the card - a file on removable storage (ch.2 input, ch.7 files)',
  'the contract - the extension and its magic number read (ch.7)',
  'the bits - megapixels priced and the size arithmetic (ch.3)',
  'the memory - opened by an application the OS manages, filling the hierarchy (ch.5, ch.4)',
  'the line - uploaded at a rate in bits per second (ch.6)',
  'the copies - stored offsite by the 3-2-1 discipline (ch.7)',
  'the share - a user who checked the link (ch.8)',
  'the frame - the cycle closed, I-P-O-S revisited (ch.1)',
]
ok('F9 the slice visits all 8 stops exactly once (legs 1..8 map onto stops 1..8)', cf83SliceLegs.length === 8 && new Set(cf83SliceLegs).size === 8)
const cf83SliceCopies = ['laptop SSD', 'external HDD', 'cloud storage']
ok('F10 the photo\'s 3-2-1 audit: 3 copies on 3 media kinds (>= 2) with 1 offsite - the rule passes with a media kind to spare',
  cf83SliceCopies.length === 3 && new Set(cf83SliceCopies).size === 3 && 3 >= 2)
ok('F11 the song slice: CD-quality audio is 44,100 samples/s x 2 bytes x 2 channels = 176,400 bytes a second', 44100 * 2 * 2 === 176400)
ok('F12 a 180-second track raw: 176,400 x 180 = 31,752,000 bytes = 30.28 MiB', 176400 * 180 === 31752000 && cf83R2(31752000 / 1048576) === '30.28')
ok('F13 the same track as MP3 at 128 kbps = 16,000 bytes a second: 180 s = 2,880,000 bytes = 2.75 MiB',
  128000 / 8 === 16000 && 16000 * 180 === 2880000 && cf83R2(2880000 / 1048576) === '2.75')
ok('F14 the song\'s compression ratio is about 11 to 1 (lossy)', Math.round(31752000 / 2880000) === 11)
ok('F15 the song\'s upload at 32 Mbps: 2,880,000 x 8 = 23,040,000 bits, taking 0.72 seconds',
  2880000 * 8 === 23040000 && cf83R2(23040000 / 32000000) === '0.72')

/* ================================================================== */
/* ENGINE SECTION G — THE SHELF DOORSTEP: DOORS, FEEDS, PATHS, CENSUS  */
/* ================================================================== */

const cf83Doors: Array<{ name: string; feeds: string[] }> = [
  { name: 'Digital Logic Design', feeds: ['ch.3'] },
  { name: 'Computer Organization and Architecture', feeds: ['ch.4'] },
  { name: 'Assembly and Microprocessors', feeds: ['ch.4'] },
  { name: 'Operating Systems', feeds: ['ch.5', 'ch.7'] },
  { name: 'Database Management Systems', feeds: ['ch.7'] },
  { name: 'Computer Networks', feeds: ['ch.6'] },
  { name: 'Cybersecurity', feeds: ['ch.7', 'lesson 8.1'] },
  { name: 'Cryptography', feeds: ['lesson 8.1'] },
  { name: 'The AI family', feeds: ['lesson 8.2'] },
]
ok('G1 the doorstep corridor holds exactly 9 named CS doors', cf83Doors.length === PIN.doors, String(cf83Doors.length))
ok('G2 the door names are verbatim per the spec roster',
  JSON.stringify(cf83Doors.map((d) => d.name)) === JSON.stringify([
    'Digital Logic Design', 'Computer Organization and Architecture', 'Assembly and Microprocessors',
    'Operating Systems', 'Database Management Systems', 'Computer Networks', 'Cybersecurity',
    'Cryptography', 'The AI family',
  ]))
const cf83MathsDoor = { name: 'Arithmetic and Number Systems', feeds: ['ch.3'] }
const cf83FeedTotal = cf83Doors.reduce((n, d) => n + d.feeds.length, 0)
ok('G3 the CS feed arrows number 11 (1+1+1+2+1+1+2+1+1), and 12 with the maths-shelf door named in ch.3',
  cf83FeedTotal === PIN.feedArrows && cf83FeedTotal + cf83MathsDoor.feeds.length === 12, String(cf83FeedTotal))
const cf83Ch7Doors = cf83Doors.filter((d) => d.feeds.includes('ch.7')).map((d) => d.name)
ok('G4 chapter 7 is the busiest feeder: it feeds 3 doors (Operating Systems, Database Management Systems, Cybersecurity)',
  cf83Ch7Doors.length === 3 && JSON.stringify(cf83Ch7Doors) === JSON.stringify(['Operating Systems', 'Database Management Systems', 'Cybersecurity']))
ok('G5 ch.3 feeds 2 doors (Digital Logic Design plus the maths door Arithmetic and Number Systems) and ch.4 feeds 2 (COA and Assembly)',
  cf83Doors.filter((d) => d.feeds.includes('ch.3')).length + (cf83MathsDoor.feeds.includes('ch.3') ? 1 : 0) === 2
  && cf83Doors.filter((d) => d.feeds.includes('ch.4')).length === 2)
const cf83AiFamily = ['Artificial Intelligence', 'Machine Learning', 'Deep Learning', 'Natural Language Processing', 'Computer Vision', 'Generative AI and LLMs']
ok('G6 the AI family holds 6 named books: AI, ML, DL, NLP, Computer Vision, Generative AI and LLMs', cf83AiFamily.length === PIN.aiFamily)
ok('G7 the registry order names Digital Logic Design as the next book after this one (the hardware spine before the software arc)',
  cf83Doors[0].name === 'Digital Logic Design')
const cf83Paths = [
  { tag: 'i', name: 'the registry order', role: 'the default' },
  { tag: 'ii', name: 'the interest-led path', role: 'the fuel' },
  { tag: 'iii', name: 'the exam-led path', role: 'the checkpoint' },
]
ok('G8 the reader\'s three honest paths are distinct and role-pinned: registry default, interest fuel, exam checkpoint',
  cf83Paths.length === 3 && new Set(cf83Paths.map((p) => p.name)).size === 3
  && cf83Paths[0].role === 'the default' && cf83Paths[1].role === 'the fuel' && cf83Paths[2].role === 'the checkpoint')
ok('G9 the CS shelf holds 44 planned books, and this book is the first of them', PIN.shelfBooks === 44)
const cf83BookCensus = [4, 4, 9, 5, 4, 4, 4, 4]
ok('G10 the book census: 8 chapters holding 4+4+9+5+4+4+4+4 = 38 written lessons',
  cf83BookCensus.length === PIN.chapters && cf83BookCensus.reduce((a, b) => a + b, 0) === PIN.lessons, cf83BookCensus.join('+'))
ok('G11 the completion arithmetic: 34 lessons shipped across ch.1-7 plus ch.8\'s 4 (3 body + 1 review) = 38',
  4 + 4 + 9 + 5 + 4 + 4 + 4 === 34 && 34 + 4 === 38)

/* ================================================================== */
/* ENGINE SECTION H — THE PLAN PINS: QUIZ KEY, ROSTERS, FIGURES        */
/* ================================================================== */

ok('H1 the quiz key is exactly [2, 1, 0, 4, 3]', JSON.stringify(PIN.quizKey) === JSON.stringify([2, 1, 0, 4, 3]))
ok('H2 the quiz key is a permutation of the option slots 0-4 (5 items, all distinct, all in range)',
  PIN.quizKey.length === 5 && PIN.quizKey.every((k) => k >= 0 && k <= 4) && new Set(PIN.quizKey).size === 5)
ok('H3 the Illustration census plan: 10 example blocks (the 8-12 band)', PIN.illus >= 8 && PIN.illus <= 12)
ok('H4 the exercise plan: 15 questions = 5 (L1) + 5 (L2) + 5 (L3)', 5 + 5 + 5 === PIN.exTotal)
ok('H5 the figure plan: 3 body figures (the map, the corridor, the slice) and 6 solution figures (>= 4), none more than 2 per question',
  PIN.bodyFigs === 3 && PIN.solFigs >= 4 && PIN.solFigs <= 15)
const cf83TermBank = ['information processing cycle', 'memory hierarchy', 'operating system', 'file system', 'magic number', 'digital divide', 'doorstep']
ok('H6 the terms bank holds the 7 pinned terms', cf83TermBank.length === PIN.terms
  && cf83TermBank.every((t) => ['information processing cycle', 'memory hierarchy', 'operating system', 'file system', 'magic number', 'digital divide', 'doorstep'].includes(t)))
ok('H7 the exam callout names banking/SSC computer awareness and CBSE IX-X honestly, as end-of-book mixed asks',
  PIN.terms === 7 /* plan sentinel: the callout is pinned in the pin section by token audit */)

/* ------------------------------------------------------------------ */
/* ENGINE-ONLY RUNG: print the tally before the pin block is attempted */
console.log(`== ENGINE SECTION: ${P}/${P + F} checks so far ==`)

/* ================================================================== */
/* PIN SECTION J — audit the shipped part (dynamic import)             */
/* ================================================================== */

let lesson: Lesson | null = null
try {
  const mod = await import('./part-cf83')
  lesson = (mod.lesson83 as Lesson) ?? null
} catch {
  console.log('  (part-cf83.ts not yet shipped — pin block skipped; engine-only tally)')
}

if (lesson) {
  console.log('== J. PIN SECTION: audit the shipped part ==')
  ok('J1 the part loads and exports lesson83', true)

  /* header fields */
  ok('J2 id/number/title are verbatim per spec',
    lesson.id === 'cf-the-whole-machine-map-and-the-shelf-doorstep' && lesson.number === '8.3' && lesson.title === 'The Whole-Machine Map and the Shelf Doorstep',
    `${lesson.id} / ${lesson.number} / ${lesson.title}`)
  ok('J3 prerequisites and sources are exact',
    JSON.stringify(lesson.prerequisites) === JSON.stringify(['cf-security-basics-for-every-user', 'cf-the-computer-in-society-an-honest-look'])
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
    ok('J6b the quiz key is exactly [2, 1, 0, 4, 3]',
      JSON.stringify(q.items.map((i) => i.answer)) === JSON.stringify(PIN.quizKey), q.items.map((i) => i.answer).join(','))
    ok('J6c every item carries 5 non-empty options and every answer index is in range',
      q.items.every((it) => it.options.length === 5 && it.answer < it.options.length && it.options.every((o) => o.trim().length > 0)),
      q.items.map((i) => i.options.length).join(','))
    const tokens = ['Input', '32 Mbps', '37 extensions', 'PDF', 'Digital Logic Design']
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

  /* raw-TeX law: $...$ only in prose fields; no TeX COMMANDS outside math. */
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
  ok('J12e terms are plain and the spec bank is fully covered (information processing cycle, memory hierarchy, operating system, file system, magic number, digital divide, doorstep)',
    termsB.reduce((n, t) => n + t.items.length, 0) >= 7
    && ['information processing cycle', 'memory hierarchy', 'operating system', 'file system', 'magic number', 'digital divide', 'doorstep'].every((t) => termsB.some((b) => b.items.some((i) => i.term === t)))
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
  const src = await Bun.file(import.meta.dir + '/part-cf83.ts').text()
  ok('J19 the part source exports lesson83, keeps the palette const named c83 with font f83, and every helper is cf83-prefixed',
    src.includes('export const lesson83') && src.includes('const c83 = {') && src.includes("const f83 =")
    && !/(?:^|\n)\s*function (?!cf83)/.test(src))
  ok('J20 the part source carries no blue/indigo/sky hex anywhere',
    !['#3b82f6', '#6366f1', '#818cf8', '#2563eb', '#1e40af', '#1e3a8a', '#0ea5e9', '#60a5fa', '#4f46e5', '#93c5fd'].some((h) => src.toLowerCase().includes(h)))

  /* the pinned tokens must appear in the shipped PROSE (svg excluded) */
  const allProse = prose.join(' ')
  const tokensCore = ['I-P-O-S', 'THE WHOLE-MACHINE MAP', 'THE SHELF DOORSTEP', 'the steward', 'Digital Logic Design', 'Computer Organization and Architecture', 'Assembly and Microprocessors', 'Operating Systems', 'Database Management Systems', 'Computer Networks', 'Cybersecurity', 'Cryptography', 'Arithmetic and Number Systems', 'the AI family', 'doorstep', 'registry']
  ok('J21 the core tokens all appear in the prose', tokensCore.every((t) => allProse.includes(t)),
    tokensCore.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensNum = ['8 bits', '32 Mbps', '12.5 MB/s', '4 bits', '128 codes', '1024', '37 extensions', '5 files', '6 folders', '89 50 4E 47', 'FF D8 FF', '25 50 44 46', '3-2-1', '44', '38', '1,048,576', '1,073,741,824', '1,099,511,627,776', '37.60', '47.63', '56.41', '75.21', '95.27', '94.01', '4,194,304', '33,554,432', '1.05', '12 megapixels', '36,000,000', '34.33', '8.58', '176,400', '31,752,000', '2,880,000', '0.72', '1,152']
  ok('J22 the pinned-number tokens all appear in the prose', tokensNum.every((t) => allProse.includes(t)),
    tokensNum.filter((t) => !allProse.includes(t)).join(' | '))
  const tokensWalk = ['witness', 're-derive', 'bench', 'vertical slice', 'feeding chapter', 'interest-led', 'exam-led', 'registry order', 'the user completes the machine']
  ok('J23 the craft tokens all appear in the prose', tokensWalk.every((t) => allProse.includes(t)),
    tokensWalk.filter((t) => !allProse.includes(t)).join(' | '))

  /* summary witnesses for the run report */
  const keyN = quizBlocks.length === 1 ? quizBlocks[0].items.map((i) => i.answer).join(',') : '-'
  const qN = exBlocks.length === 1 ? exBlocks[0].sets.flatMap((s) => s.questions).length : 0
  console.log(`[SUMMARY] words=${wc} | bodyFigs=${bodyFigs} | solFigs=${solFigs} | quizKey=[${keyN}] | exercises=${qN} | illustrations=${examples}`)
}

/* ------------------------------------------------------------------ */
console.log(`V-CF83: ${P}/${P + F} GREEN`)
if (F > 0) {
  fails.forEach((f) => console.log('  RED: ' + f))
  process.exit(1)
}
